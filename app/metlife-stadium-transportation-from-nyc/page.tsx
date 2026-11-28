import type { Metadata } from "next";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import MetLifeStadiumLanding, { metLifeFaqs } from "@/components/MetLifeStadiumLanding";
import { buildFaqPageSchema, organizationSchema, SITE_URL } from "@/lib/schema";
import { isPublicSiteRequest } from "@/lib/seo";

export const revalidate = 86400;

const path = "/metlife-stadium-transportation-from-nyc";
const title = "MetLife Stadium Transportation From NYC | Private Sprinter Vans";
const description =
  "Book private group transportation from NYC to MetLife Stadium. Chauffeur-driven SUVs and Mercedes-Benz Sprinter Vans for game days, concerts and special events.";
const openGraphTitle = "Private Group Transportation to MetLife Stadium From NYC";
const openGraphDescription =
  "Travel from Manhattan, NYC hotels or airports to MetLife Stadium in a private chauffeur-driven SUV or Sprinter Van.";

export async function generateMetadata(): Promise<Metadata> {
  const isPublicSite = await isPublicSiteRequest();

  return {
    title,
    description,
    alternates: {
      canonical: path,
    },
    openGraph: {
      title: openGraphTitle,
      description: openGraphDescription,
      type: "website",
      url: isPublicSite ? `${SITE_URL}${path}` : undefined,
      images: [
        {
          url: "/images/services/metlife-stadium-transportation-hero.webp",
          alt: "Black Mercedes-Benz Sprinter Van for private group transportation to a stadium near New York City",
        },
      ],
    },
  };
}

export default function MetLifeStadiumPage() {
  const serviceSchema = {
    "@type": "Service",
    "@id": `${SITE_URL}${path}#service`,
    name: "Private Group Transportation to MetLife Stadium From NYC",
    serviceType: "Private chauffeur-driven group transportation",
    url: `${SITE_URL}${path}`,
    description,
    provider: {
      "@id": organizationSchema["@id"],
    },
    areaServed: [
      ...organizationSchema.areaServed,
      {
        "@type": "Place",
        name: "MetLife Stadium, East Rutherford, New Jersey",
      },
    ],
  };

  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      serviceSchema,
      Object.fromEntries(Object.entries(buildFaqPageSchema(metLifeFaqs)).filter(([key]) => key !== "@context")),
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(structuredData).replace(/</g, "\\u003c"),
        }}
      />
      <Header />
      <MetLifeStadiumLanding />
      <Footer />
    </>
  );
}
