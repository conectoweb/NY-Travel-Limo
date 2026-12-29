import { blogArticles } from "@/lib/site-content";
import BlogCard from "@/components/BlogCard";

const FEATURED_BLOG_SLUGS = [
  "choosing-between-a-sprinter-van-suv-and-limousine",
  "planning-an-airport-transfer-in-new-york",
  "how-much-does-it-cost-to-rent-a-sprinter-van-in-new-york",
  "planning-group-transportation-in-nyc",
] as const;

export default function BlogPreview() {
  const featuredArticles = FEATURED_BLOG_SLUGS.map((slug) =>
    blogArticles.find((article) => article.slug === slug),
  ).filter((article): article is (typeof blogArticles)[number] => Boolean(article));

  return (
    <section aria-labelledby="latest-articles-title" className="section-pad bg-brand-light">
      <div className="mx-auto max-w-content">
        <div className="mb-10 flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
          <div>
            <p className="eyebrow mb-4">Travel notes</p>
            <h2 className="section-heading" id="latest-articles-title">
              Helpful guides for getting around New York.
            </h2>
          </div>
          <a className="text-link text-sm" href="/blog">Explore all articles</a>
        </div>
        <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {featuredArticles.map((article) => (
            <li key={article.slug}><BlogCard article={article} /></li>
          ))}
        </ul>
      </div>
    </section>
  );
}
