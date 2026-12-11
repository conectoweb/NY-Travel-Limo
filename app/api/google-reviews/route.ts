export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const requestLimit = 30;
const requestWindowMs = 15 * 60 * 1000;
const requestCounts = new Map<string, { count: number; resetAt: number }>();
const noStore = { "Cache-Control": "no-store" };

type GoogleReview = {
  authorAttribution?: { displayName?: string; uri?: string; photoUri?: string };
  text?: { text?: string };
  rating?: number;
  relativePublishTimeDescription?: string;
};

type GooglePlace = {
  rating?: number;
  userRatingCount?: number;
  googleMapsUri?: string;
  reviews?: GoogleReview[];
};

function rateLimit(request: Request): Response | null {
  const address = request.headers.get("x-real-ip")?.trim() ||
    request.headers.get("x-forwarded-for")?.split(",").at(-1)?.trim() ||
    "unknown";
  const now = Date.now();
  let entry = requestCounts.get(address);

  if (!entry || entry.resetAt <= now) {
    if (requestCounts.size >= 10_000) {
      for (const [key, value] of requestCounts) {
        if (value.resetAt <= now) requestCounts.delete(key);
      }
    }
    if (requestCounts.size >= 10_000) {
      return Response.json(
        { message: "Too many requests. Please try again later." },
        { status: 429, headers: { ...noStore, "Retry-After": "900" } },
      );
    }
    entry = { count: 0, resetAt: now + requestWindowMs };
    requestCounts.set(address, entry);
  }

  entry.count += 1;
  if (entry.count > requestLimit) {
    return Response.json(
      { message: "Too many requests. Please try again later." },
      {
        status: 429,
        headers: { ...noStore, "Retry-After": String(Math.max(1, Math.ceil((entry.resetAt - now) / 1000))) },
      },
    );
  }
  return null;
}

function isHttpsUrl(value: unknown): value is string {
  if (typeof value !== "string") return false;
  try {
    return new URL(value).protocol === "https:";
  } catch {
    return false;
  }
}

export async function GET(request: Request): Promise<Response> {
  const limited = rateLimit(request);
  if (limited) return limited;

  const apiKey = process.env.GOOGLE_PLACES_API_KEY;
  const placeId = process.env.GOOGLE_PLACE_ID;
  if (!apiKey || !placeId) {
    console.error("Google reviews are unavailable: server configuration is missing.");
    return Response.json({ message: "Google reviews are temporarily unavailable." }, { status: 503, headers: noStore });
  }

  try {
    const response = await fetch(`https://places.googleapis.com/v1/places/${encodeURIComponent(placeId)}`, {
      headers: {
        "X-Goog-Api-Key": apiKey,
        "X-Goog-FieldMask": "displayName,rating,userRatingCount,reviews,googleMapsUri",
      },
      cache: "no-store",
      signal: AbortSignal.timeout(10_000),
    });
    if (!response.ok) {
      console.error(`Google reviews request failed with status ${response.status}.`);
      return Response.json({ message: "Google reviews are temporarily unavailable." }, { status: 503, headers: noStore });
    }

    const place: GooglePlace = await response.json();
    if (
      typeof place.rating !== "number" ||
      typeof place.userRatingCount !== "number" ||
      !isHttpsUrl(place.googleMapsUri) ||
      (place.reviews !== undefined && !Array.isArray(place.reviews))
    ) {
      console.error("Google reviews response was invalid.");
      return Response.json({ message: "Google reviews are temporarily unavailable." }, { status: 503, headers: noStore });
    }

    const reviews = (place.reviews ?? []).flatMap((review) => {
      const author = review?.authorAttribution;
      if (
        !author || typeof author.displayName !== "string" ||
        !isHttpsUrl(author.uri) || !isHttpsUrl(author.photoUri) ||
        typeof review.rating !== "number" ||
        typeof review.relativePublishTimeDescription !== "string"
      ) return [];

      return [{
        authorName: author.displayName,
        authorProfileUrl: author.uri,
        authorPhotoUrl: author.photoUri,
        text: typeof review.text?.text === "string" ? review.text.text : "",
        stars: review.rating,
        relativePublishDate: review.relativePublishTimeDescription,
      }];
    }).slice(0, 3);

    return Response.json({
      rating: place.rating,
      userRatingCount: place.userRatingCount,
      googleMapsUri: place.googleMapsUri,
      reviews,
    }, { headers: noStore });
  } catch {
    console.error("Google reviews request failed or returned invalid data.");
    return Response.json({ message: "Google reviews are temporarily unavailable." }, { status: 503, headers: noStore });
  }
}
