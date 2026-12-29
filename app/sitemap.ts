import type { MetadataRoute } from "next";
import { isPublicSiteRequest, siteUrl } from "@/lib/seo";
import { blogArticles, fleetPages, servicePages } from "@/lib/site-content";

const SITE_LAST_MODIFIED = new Date("2026-12-28T00:00:00.000Z");

const staticCommercialPages = [
  "/",
  "/services",
  "/fleet",
  "/rates",
  "/about-us",
  "/frequently-asked-questions",
  "/gallery",
  "/contact-us",
  "/metlife-stadium-transportation-from-nyc",
];

function toIsoDate(dateString: string): Date {
  const parsed = new Date(`${dateString}T00:00:00.000Z`);
  return Number.isNaN(parsed.getTime()) ? SITE_LAST_MODIFIED : parsed;
}

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  if (!(await isPublicSiteRequest())) {
    return [];
  }

  const latestBlogDate = blogArticles.reduce<Date>((latest, article) => {
    const candidate = toIsoDate(article.updated);
    return candidate > latest ? candidate : latest;
  }, SITE_LAST_MODIFIED);

  const entries = new Map<string, Date>();

  for (const path of staticCommercialPages) {
    entries.set(path, SITE_LAST_MODIFIED);
  }

  entries.set("/blog", latestBlogDate);

  for (const page of fleetPages) {
    entries.set(`/${page.slug}`, SITE_LAST_MODIFIED);
  }

  for (const page of servicePages) {
    entries.set(`/${page.slug}`, SITE_LAST_MODIFIED);
  }

  for (const article of blogArticles) {
    entries.set(`/blog/${article.slug}`, toIsoDate(article.updated));
  }

  return Array.from(entries.entries()).map(([path, lastModified]) => ({
    url: `${siteUrl}${path}`,
    lastModified,
  }));
}
