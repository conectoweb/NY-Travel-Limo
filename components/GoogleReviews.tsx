import GoogleReviewsGrid from "@/components/GoogleReviewsGrid";

type GooglePlaceReview = {
  rating?: number;
  text?: { text?: string };
  relativePublishTimeDescription?: string;
  authorAttribution?: {
    displayName?: string;
    uri?: string;
    photoUri?: string;
  };
};

type GooglePlaceResponse = {
  rating?: number;
  userRatingCount?: number;
  googleMapsUri?: string;
  reviews?: GooglePlaceReview[];
};

export default async function GoogleReviews() {
  const apiKey = process.env.GOOGLE_PLACES_API_KEY?.trim();
  const placeId = process.env.GOOGLE_PLACE_ID?.trim();

  if (!apiKey || !placeId) {
    console.log("Google Reviews configuration", {
      hasApiKey: Boolean(apiKey),
      placeId: placeId ?? "MISSING",
    });

    return null;
  }

  try {
    const response = await fetch(
      `https://places.googleapis.com/v1/places/${encodeURIComponent(placeId)}`,
      {
        headers: {
          "X-Goog-Api-Key": apiKey,
          "X-Goog-FieldMask":
            "rating,userRatingCount,reviews,googleMapsUri",
        },
        cache: "no-store",
      },
    );

    if (!response.ok) {
      console.error("Google Places error:", response.status);
      return null;
    }

    const place = (await response.json()) as GooglePlaceResponse;
    const reviews = (place.reviews ?? []).slice(0, 3).map((review, index) => ({
      id: `${review.authorAttribution?.uri ?? "review"}-${index}`,
      rating: typeof review.rating === "number" ? review.rating : 0,
      text: review.text?.text ?? "",
      relativePublishTimeDescription:
        review.relativePublishTimeDescription ?? "",
      authorName: review.authorAttribution?.displayName ?? "Google user",
      authorUri: review.authorAttribution?.uri ?? null,
      authorPhotoUri: review.authorAttribution?.photoUri ?? null,
    }));

    if (
      typeof place.rating !== "number" ||
      typeof place.userRatingCount !== "number" ||
      reviews.length === 0
    ) {
      return null;
    }

    return (
      <section
        aria-labelledby="google-reviews-title"
        className="bg-white py-12 md:py-16"
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <p className="text-sm font-bold uppercase tracking-wide text-[#9b7922]">
              Google Reviews
            </p>

            <h2
              id="google-reviews-title"
              className="mt-2 text-3xl font-bold text-brand-dark"
            >
              What our customers say
            </h2>

            <p className="mt-3 text-brand-dark">
              <strong>{place.rating.toFixed(1)} out of 5</strong>
              {" · "}
              {place.userRatingCount.toLocaleString()} reviews
            </p>
          </div>

          <GoogleReviewsGrid
            reviews={reviews}
            googleMapsUri={place.googleMapsUri ?? null}
          />
          {place.googleMapsUri ? (
            <div className="mt-8 text-center">
              <a
                href={place.googleMapsUri}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-12 items-center justify-center rounded-full bg-[#dcbb5c] px-6 py-3 text-sm font-bold text-stone-950 transition hover:bg-[#cba746]"
              >
                Read all reviews on Google Maps ↗
              </a>
            </div>
          ) : null}
        </div>
      </section>
    );
  } catch (error) {
    console.error("Unable to load Google reviews.", error);
    return null;
  }
}