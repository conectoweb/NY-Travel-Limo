const googleMapsProfileUrl = "https://maps.app.goo.gl/yFFMx1awMuuGbpQK6";

export default function GoogleReviewsQuoteBadge() {
  return (
    <div className="mb-6 rounded-xl border border-slate-200 bg-slate-50 px-4 py-3">
      <a
        href={googleMapsProfileUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="flex flex-col items-center justify-center gap-1 text-center sm:flex-row sm:gap-3"
      >
        <span className="text-base tracking-wide text-[#fbbc04]">
          ★★★★★
        </span>

        <span className="text-sm font-semibold text-slate-800">
          Rated 5.0 on Google
        </span>

        <span className="text-sm text-slate-600">
          Read verified customer reviews
        </span>

        <span className="text-sm font-semibold text-brand-primary">
          ↗
        </span>
      </a>
    </div>
  );
}