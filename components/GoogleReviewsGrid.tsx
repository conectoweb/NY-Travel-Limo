"use client";

import { useCallback, useEffect, useId, useRef, useState } from "react";

export type SerializedGoogleReview = {
  id: string;
  rating: number;
  text: string;
  relativePublishTimeDescription: string;
  authorName: string;
  authorUri: string | null;
  authorPhotoUri: string | null;
};

type ActiveReview = {
  review: SerializedGoogleReview;
  stars: number;
};

function getAuthorInitial(name: string): string {
  const trimmed = name.trim();
  if (!trimmed) return "G";
  return trimmed.charAt(0).toUpperCase();
}

function ReviewAvatar({
  photoUri,
  displayName,
}: {
  photoUri: string | null;
  displayName: string;
}) {
  if (photoUri) {
    return (
      // eslint-disable-next-line @next/next/no-img-element
      <img
        src={photoUri}
        alt=""
        width={48}
        height={48}
        className="h-12 w-12 shrink-0 rounded-full object-cover"
        referrerPolicy="no-referrer"
      />
    );
  }

  return (
    <span
      aria-hidden="true"
      className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-[#dcbb5c]/50 bg-brand-soft text-base font-bold text-brand-dark"
    >
      {getAuthorInitial(displayName)}
    </span>
  );
}

function ReviewCard({
  review,
  onOpenModal,
}: {
  review: SerializedGoogleReview;
  onOpenModal: (active: ActiveReview, trigger: HTMLButtonElement) => void;
}) {
  const textRef = useRef<HTMLParagraphElement>(null);
  const [isTruncated, setIsTruncated] = useState(false);

  const stars = Math.max(0, Math.min(5, Math.round(review.rating)));
  const authorName = review.authorName;
  const reviewText = review.text;

  useEffect(() => {
    const el = textRef.current;
    if (!el || !reviewText) {
      setIsTruncated(false);
      return;
    }

    const measure = () => {
      // With line-clamp-5, scrollHeight reflects full text height while clientHeight is the 5-line box.
      setIsTruncated(el.scrollHeight > el.clientHeight + 1);
    };

    measure();

    let observer: ResizeObserver | undefined;
    if (typeof ResizeObserver !== "undefined") {
      observer = new ResizeObserver(measure);
      observer.observe(el);
    }

    window.addEventListener("resize", measure);
    if (typeof document !== "undefined" && document.fonts?.ready) {
      document.fonts.ready.then(measure).catch(() => {});
    }

    return () => {
      observer?.disconnect();
      window.removeEventListener("resize", measure);
    };
  }, [reviewText]);

  return (
    <article className="flex flex-col rounded-2xl border border-[#dcbb5c]/40 bg-white p-6 text-brand-dark shadow-sm">
      <div className="flex items-center gap-3">
        <ReviewAvatar
          photoUri={review.authorPhotoUri}
          displayName={authorName}
        />

        <div className="min-w-0">
          {review.authorUri ? (
            <a
              href={review.authorUri}
              target="_blank"
              rel="noopener noreferrer"
              className="font-bold underline decoration-[#dcbb5c] underline-offset-4 break-words"
            >
              {authorName}
            </a>
          ) : (
            <p className="font-bold break-words">{authorName}</p>
          )}

          <p className="text-sm text-brand-muted">
            {review.relativePublishTimeDescription}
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

      {reviewText ? (
        <div className="mt-3 flex flex-1 flex-col items-start">
          <p
            ref={textRef}
            className="line-clamp-5 w-full whitespace-pre-line leading-7 text-brand-dark"
          >
            {reviewText}
          </p>

          {isTruncated ? (
            <button
              type="button"
              onClick={(event) =>
                onOpenModal({ review, stars }, event.currentTarget)
              }
              aria-haspopup="dialog"
              aria-label={`Read more of ${authorName}'s review`}
              className="mt-3 inline-flex min-h-10 items-center text-sm font-bold text-brand-accent underline decoration-[#dcbb5c] decoration-2 underline-offset-4 transition-colors hover:text-brand-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#dcbb5c] focus-visible:ring-offset-2 rounded-xs"
            >
              Read more
            </button>
          ) : null}
        </div>
      ) : null}
    </article>
  );
}

export default function GoogleReviewsGrid({
  reviews,
  googleMapsUri,
}: {
  reviews: SerializedGoogleReview[];
  googleMapsUri: string | null;
}) {
  const [activeReview, setActiveReview] = useState<ActiveReview | null>(null);
  const triggerRef = useRef<HTMLButtonElement | null>(null);
  const dialogRef = useRef<HTMLDivElement | null>(null);
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);

  const titleId = useId();
  const bodyId = useId();

  const handleOpenModal = useCallback(
    (active: ActiveReview, trigger: HTMLButtonElement) => {
      triggerRef.current = trigger;
      setActiveReview(active);
    },
    [],
  );

  const handleCloseModal = useCallback(() => {
    setActiveReview(null);
    requestAnimationFrame(() => {
      triggerRef.current?.focus();
    });
  }, []);

  useEffect(() => {
    if (!activeReview) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    closeButtonRef.current?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        handleCloseModal();
        return;
      }

      if (event.key === "Tab" && dialogRef.current) {
        const focusable = dialogRef.current.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), textarea, input, select, [tabindex]:not([tabindex="-1"])',
        );
        if (focusable.length === 0) return;

        const first = focusable[0];
        const last = focusable[focusable.length - 1];

        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = previousOverflow;
    };
  }, [activeReview, handleCloseModal]);

  return (
    <>
      <div className="mt-8 grid items-stretch gap-5 md:grid-cols-3">
        {reviews.map((review) => (
          <ReviewCard
            key={review.id}
            review={review}
            onOpenModal={handleOpenModal}
          />
        ))}
      </div>

      {activeReview ? (
        <div
          className="fixed inset-0 z-[70] flex items-center justify-center bg-black/60 p-4 backdrop-blur-[2px] sm:p-6"
          onClick={(event) => {
            if (event.target === event.currentTarget) {
              handleCloseModal();
            }
          }}
        >
          <div
            ref={dialogRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby={titleId}
            aria-describedby={bodyId}
            className="flex max-h-[85vh] w-full max-w-2xl flex-col overflow-hidden rounded-2xl border border-[#dcbb5c]/50 bg-white text-brand-dark shadow-2xl"
          >
            <div className="flex items-start justify-between gap-4 border-b border-brand-text/10 px-6 py-5">
              <div className="flex items-center gap-3 min-w-0">
                <ReviewAvatar
                  photoUri={activeReview.review.authorPhotoUri}
                  displayName={activeReview.review.authorName}
                />
                <div className="min-w-0">
                  <h3 id={titleId} className="text-lg font-bold text-brand-dark break-words">
                    {activeReview.review.authorUri ? (
                      <a
                        href={activeReview.review.authorUri}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="underline decoration-[#dcbb5c] underline-offset-4 hover:text-brand-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#dcbb5c] focus-visible:ring-offset-2 rounded-xs"
                      >
                        {activeReview.review.authorName}
                      </a>
                    ) : (
                      activeReview.review.authorName
                    )}
                  </h3>
                  <p className="text-sm text-brand-muted">
                    {activeReview.review.relativePublishTimeDescription}
                  </p>
                </div>
              </div>

              <button
                ref={closeButtonRef}
                type="button"
                onClick={handleCloseModal}
                aria-label="Close review modal"
                className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-brand-text/15 text-brand-dark transition hover:bg-brand-soft focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#dcbb5c] focus-visible:ring-offset-2"
              >
                <span aria-hidden="true" className="text-xl leading-none">
                  ×
                </span>
              </button>
            </div>

            <div className="overflow-y-auto px-6 py-5">
              <p
                className="text-[#b58a22]"
                aria-label={`${activeReview.stars} out of 5 stars`}
              >
                {"★".repeat(activeReview.stars)}
                {"☆".repeat(5 - activeReview.stars)}
              </p>

              <p
                id={bodyId}
                className="mt-4 whitespace-pre-line leading-7 text-brand-dark"
              >
                {activeReview.review.text}
              </p>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-brand-text/10 bg-brand-soft/40 px-6 py-4">
              <p className="text-xs font-medium text-brand-muted">
                Google review
                {googleMapsUri ? (
                  <>
                    {" · "}
                    <a
                      href={googleMapsUri}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-semibold text-brand-accent underline decoration-[#dcbb5c] underline-offset-4 hover:text-brand-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#dcbb5c] focus-visible:ring-offset-2 rounded-xs"
                    >
                      View on Google Maps ↗
                    </a>
                  </>
                ) : null}
              </p>

              <button
                type="button"
                onClick={handleCloseModal}
                className="inline-flex min-h-11 items-center justify-center rounded-full bg-brand-accent px-6 py-2 text-sm font-bold text-white transition hover:bg-brand-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#dcbb5c] focus-visible:ring-offset-2"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      ) : null}
    </>
  );
}
