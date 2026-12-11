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
    const reviews = (place.reviews ?? []).slice(0, 3);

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

          <div className="mt-8 grid gap-5 md:grid-cols-3">
            {reviews.map((review, index) => {
              const stars = Math.max(
                0,
                Math.min(5, Math.round(review.rating ?? 0)),
              );

              return (
                <article
                  key={`${review.authorAttribution?.uri ?? "review"}-${index}`}
                  className="rounded-2xl border border-[#dcbb5c]/40 bg-white p-6 text-brand-dark shadow-sm"
                >
                  <div className="flex items-center gap-3">
                    {review.authorAttribution?.photoUri ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img
                        src={review.authorAttribution.photoUri}
                        alt=""
                        width={48}
                        height={48}
                        className="h-12 w-12 rounded-full object-cover"
                        referrerPolicy="no-referrer"
                      />
                    ) : null}

                    <div>
                      {review.authorAttribution?.uri ? (
                        <a
                          href={review.authorAttribution.uri}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="font-bold underline decoration-[#dcbb5c] underline-offset-4"
                        >
                          {review.authorAttribution.displayName ?? "Google user"}
                        </a>
                      ) : (
                        <p className="font-bold">
                          {review.authorAttribution?.displayName ?? "Google user"}
                        </p>
                      )}

                      <p className="text-sm text-brand-muted">
                        {review.relativePublishTimeDescription ?? ""}
                      </p>
                    </div>
                  </div>

                  <p
                    className="mt-4 text-[#b58a22]"
                    aria-label={`${stars} out of 5 stars`}
                  >
                    {"★".repeat(stars)}
                    {"☆".repeat(5 - stars)}
                  </p>

                  {review.text?.text ? (
                    <p className="mt-3 whitespace-pre-line leading-7 text-brand-dark">
                      {review.text.text}
                    </p>
                  ) : null}
                </article>
              );
            })}
          </div>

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