import type { DetailPage as DetailPageContent } from "@/lib/site-content";
import Image from "next/image";
import { QuoteLink } from "@/components/Header";
import FleetOptions from "@/components/FleetOptions";
import ServiceAreas from "@/components/ServiceAreas";
import { fleetPages, servicePages } from "@/lib/site-content";
import ContactForm from "@/components/ContactForm";
import FinalCTA from "@/components/FinalCTA";
import ServiceLanding from "@/components/ServiceLanding";
import { serviceLandingContent } from "@/lib/service-landing-content";
import FormattedText from "@/components/FormattedText";
import { buildFaqPageSchema, organizationSchema } from "@/lib/schema";
import YouTubeFacade from "@/components/YouTubeFacade";

function Phone({ className = "h-5 w-5", ...props }: React.ComponentProps<"svg">) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      {...props}
    >
      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
    </svg>
  );
}

const relatedServiceSlugs: Record<string, string[]> = {
  "sprinter-van-rental-with-driver-new-york-nyc": [
    "airport-transportation-services-in-nyc-with-professional-chauffeurs",
    "corporate-transportation-service-with-driver-in-new-york",
    "group-transportation-in-new-york-near-me",
  ],
  "airport-transportation-services-in-nyc-with-professional-chauffeurs": [
    "cruise-terminal-transportation-services-in-new-york-with-driver",
    "point-to-point-transportation-service-in-new-york",
    "group-transportation-in-new-york-near-me",
  ],
  "corporate-transportation-service-with-driver-in-new-york": [
    "roadshow-transportation-nyc",
    "airport-transportation-services-in-nyc-with-professional-chauffeurs",
    "transportation-by-hours-in-new-york",
  ],
  "roadshow-transportation-nyc": [
    "corporate-transportation-service-with-driver-in-new-york",
    "transportation-by-hours-in-new-york",
    "point-to-point-transportation-service-in-new-york",
  ],
  "cruise-terminal-transportation-services-in-new-york-with-driver": [
    "airport-transportation-services-in-nyc-with-professional-chauffeurs",
    "group-transportation-in-new-york-near-me",
    "point-to-point-transportation-service-in-new-york",
  ],
  "luxury-wedding-transportation-in-nyc-with-chauffeur-driven-sprinter-vans": [
    "group-transportation-in-new-york-near-me",
    "transportation-by-hours-in-new-york",
    "point-to-point-transportation-service-in-new-york",
  ],
  "transportation-by-hours-in-new-york": [
    "new-york-city-tour-with-professional-chauffeurs",
    "roadshow-transportation-nyc",
    "wine-tours-transportation-service-from-new-york",
  ],
  "new-york-city-tour-with-professional-chauffeurs": [
    "airport-transportation-services-in-nyc-with-professional-chauffeurs",
    "group-transportation-in-new-york-near-me",
    "transportation-by-hours-in-new-york",
  ],
  "point-to-point-transportation-service-in-new-york": [
    "airport-transportation-services-in-nyc-with-professional-chauffeurs",
    "transportation-by-hours-in-new-york",
    "corporate-transportation-service-with-driver-in-new-york",
  ],
  "wine-tours-transportation-service-from-new-york": [
    "new-york-city-tour-with-professional-chauffeurs",
    "group-transportation-in-new-york-near-me",
    "transportation-by-hours-in-new-york",
  ],
  "group-transportation-in-new-york-near-me": [
    "funeral-transportation-services-nyc-dignified-professional",
    "airport-transportation-services-in-nyc-with-professional-chauffeurs",
    "luxury-wedding-transportation-in-nyc-with-chauffeur-driven-sprinter-vans",
  ],
  "funeral-transportation-services-nyc-dignified-professional": [
    "group-transportation-in-new-york-near-me",
    "transportation-by-hours-in-new-york",
    "point-to-point-transportation-service-in-new-york",
  ],
};

const sprinterVideoSlug = "sprinter-van-rental-with-driver-new-york-nyc";

const fleetHeroImages: Record<string, { src: string; alt: string }> = {
  "sprinter-van-rental-with-driver-new-york-nyc": {
    src: "/images/services/Sprinter-Van-Rental-Rates.png",
    alt: "Sprinter van for group transportation in New York",
  },
  "luxury-suv-rental-nyc": {
    src: "/images/services/suv-transportation-6-passanger.png",
    alt: "Private SUV transportation in New York",
  },
  "lincoln-stretch-limo-rental-nyc": {
    src: "/images/services/limousines-transportation-7-passanger.webp",
    alt: "Limousine transportation for a New York occasion",
  },
};

export default function DetailPage({ page }: { page: DetailPageContent }) {
  const isContactPage = page.slug === "contact-us";
  const isFleetPage = fleetPages.some((fleetPage) => fleetPage.slug === page.slug);
  const fleetHeroImage = fleetHeroImages[page.slug];
  const sectionHref = isContactPage ? "/contact-us" : isFleetPage ? "/#fleet" : "/services";
  const sectionLabel = isContactPage ? "Contact" : isFleetPage ? "Our Fleet" : "Services";

  const serviceLanding = serviceLandingContent[page.slug];

  const baseStructuredData = isContactPage
    ? {
        "@context": "https://schema.org",
        "@type": "ContactPage",
        "@id": "https://www.nytravellimo.com/contact-us#webpage",
        url: "https://www.nytravellimo.com/contact-us",
        name: page.title,
        description: page.description,
        publisher: { "@id": "https://www.nytravellimo.com/#organization" },
      }
    : {
        "@context": "https://schema.org",
        "@type": "Service",
        "@id": `https://www.nytravellimo.com/${page.slug}#service`,
        name: page.title,
        description: page.description,
        provider: {
          "@id": "https://www.nytravellimo.com/#organization",
        },
        areaServed: organizationSchema.areaServed,
      };

  const faqSchema =
    serviceLanding && serviceLanding.faqs.length > 0
      ? buildFaqPageSchema(serviceLanding.faqs)
      : null;

  const structuredData = faqSchema
    ? {
        "@context": "https://schema.org",
        "@graph": [
          Object.fromEntries(Object.entries(baseStructuredData).filter(([k]) => k !== "@context")),
          Object.fromEntries(Object.entries(faqSchema).filter(([k]) => k !== "@context")),
        ],
      }
    : baseStructuredData;

  if (serviceLanding) {
    return (
      <>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(structuredData).replace(/</g, "\\u003c"),
          }}
        />
        <ServiceLanding
          page={page}
          content={serviceLanding}
          relatedSlugs={relatedServiceSlugs[page.slug]}
        />
      </>
    );
  }

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(structuredData).replace(/</g, "\\u003c"),
        }}
      />
      <main id="main-content">
        <section
          aria-labelledby="detail-title"
          className={`services-hero-enter relative isolate overflow-hidden bg-brand-dark px-5 text-white sm:px-8 ${
            isContactPage
              ? "py-16 md:py-20 lg:py-24"
              : `py-16 sm:py-24 ${fleetHeroImage ? "min-h-[34rem]" : ""}`
          }`}
        >
          {fleetHeroImage && (
            <>
              <Image
                alt={fleetHeroImage.alt}
                className="absolute inset-0 z-0 object-cover object-center"
                fill
                priority
                sizes="100vw"
                src={fleetHeroImage.src}
              />
              <div aria-hidden="true" className="absolute inset-0 z-10 bg-[linear-gradient(90deg,rgba(9,79,89,0.72)_0%,rgba(9,79,89,0.48)_55%,rgba(41,37,33,0.2)_100%)]" />
            </>
          )}
          <div className="relative z-20 mx-auto max-w-content">
            <nav aria-label="Breadcrumb" className="mb-8 text-sm text-white/65">
              <ol className="flex flex-wrap gap-2">
                <li><a className="underline underline-offset-4 hover:text-white" href="/">Home</a></li>
                <li aria-hidden="true">/</li>
                <li>
                  <a className="underline underline-offset-4 hover:text-white" href={sectionHref}>
                    {sectionLabel}
                  </a>
                </li>
                <li aria-hidden="true">/</li>
                <li aria-current="page">{page.title}</li>
              </ol>
            </nav>
            <p className="eyebrow mb-5 text-brand-secondary">{page.eyebrow}</p>
            <h1
              className="max-w-4xl text-4xl font-extrabold leading-[1.05] tracking-[-0.045em] sm:text-6xl"
              id="detail-title"
            >
              {page.title}
            </h1>
            <p className="mt-6 max-w-3xl text-base leading-7 text-white/80 sm:text-lg sm:leading-8">
              <FormattedText
                text={page.intro}
                className="font-semibold text-brand-secondary underline decoration-brand-secondary decoration-2 underline-offset-4 transition-colors hover:text-white hover:decoration-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-secondary focus-visible:ring-offset-2 focus-visible:ring-offset-brand-dark rounded-xs"
                strongClassName="font-semibold text-white"
              />
            </p>
            {!isContactPage && (
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <QuoteLink className="min-h-14 px-8 text-base" label="Request a Quote" />
              </div>
            )}
          </div>
        </section>

        {page.slug === sprinterVideoSlug && (
          <section aria-label="Sprinter van video" className="bg-white px-5 pt-10 sm:px-8 sm:pt-14">
            <div className="mx-auto max-w-4xl">
              <div className="aspect-video w-full overflow-hidden rounded-2xl bg-brand-dark shadow-lg">
                <YouTubeFacade
                  embedUrl="https://www.youtube-nocookie.com/embed/bvVhjvuMQyk?rel=0&modestbranding=1&start=0"
                  posterAlt="Mercedes-Benz Sprinter van interior and exterior tour in New York City"
                  posterSrc="/images/gallery/sprinter-van-rental-with-driver-in-new-york-nyc-video-poster.jpg"
                  title="Mercedes-Benz Sprinter Van Rental with Driver in New York City | NY Travel Limo"
                />
              </div>
            </div>
          </section>
        )}

        <article className="section-pad bg-white">
          <div className="mx-auto max-w-4xl">
            <div className="services-card-enter mt-12 space-y-12">
              {page.sections.map((section, index) => (
                <section
                  aria-labelledby={`detail-section-${index + 1}`}
                  key={section.heading}
                >
                  <h2
                    className="text-2xl font-bold leading-tight text-brand-dark sm:text-3xl"
                    id={`detail-section-${index + 1}`}
                  >
                    {section.heading}
                  </h2>
                  <div className="mt-4 space-y-4 text-base leading-7 text-brand-muted">
                    {section.paragraphs.map((paragraph) => (
                      <p key={paragraph}>
                        <FormattedText text={paragraph} />
                      </p>
                    ))}
                  </div>
                  {isContactPage && section.heading === "Request a transportation quote" ? (
                    <div className="mt-6 grid gap-5 sm:grid-cols-2">
                      <a
                        href="tel:+15162562892"
                        className="group inline-flex items-center gap-3 text-lg font-medium text-stone-900 transition-colors hover:text-brand-secondary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-secondary focus-visible:ring-offset-4"
                        aria-label="Call NY Travel Limo at 516-256-2892"
                      >
                        <Phone className="h-5 w-5 text-teal-700 transition-colors group-hover:text-brand-secondary" aria-hidden="true" />
                        <span>+1516-256-2892</span>
                      </a>

                      <a
                        href="tel:+17183971333"
                        className="group inline-flex items-center gap-3 text-lg font-medium text-stone-900 transition-colors hover:text-brand-secondary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-secondary focus-visible:ring-offset-4"
                        aria-label="Call NY Travel Limo at 718-397-1333"
                      >
                        <Phone className="h-5 w-5 text-teal-700 transition-colors group-hover:text-brand-secondary" aria-hidden="true" />
                        <span>+1718-397-1333</span>
                      </a>
                    </div>
                  ) : section.bullets ? (
                    <ul className="mt-5 grid gap-3 sm:grid-cols-2">
                      {section.bullets.map((item) => (
                        <li className="flex gap-3 text-sm leading-6 text-brand-dark" key={item}>
                          <span aria-hidden="true" className="font-bold text-brand-primary">✓</span>
                          <span>
                            <FormattedText text={item} />
                          </span>
                        </li>
                      ))}
                    </ul>
                  ) : null}
                </section>
              ))}
            </div>
            {isContactPage && <ContactForm />}
          </div>
        </article>

        {!isContactPage && !isFleetPage && (
          <section aria-labelledby="related-services-title" className="section-pad bg-white">
            <div className="mx-auto max-w-4xl">
              <h2 className="text-2xl font-bold text-brand-dark" id="related-services-title">Related transportation services</h2>
              <ul className="mt-5 flex flex-wrap gap-x-6 gap-y-3">
                {(relatedServiceSlugs[page.slug] ?? [])
                  .map((slug) => servicePages.find((service) => service.slug === slug))
                  .filter((service): service is (typeof servicePages)[number] => service !== undefined)
                  .map((service) => (
                    <li key={service.slug}>
                      <a className="text-link" href={`/${service.slug}`}>{service.title}</a>
                    </li>
                  ))}
              </ul>
            </div>
          </section>
        )}
        <FleetOptions
          keys={page.recommendedFleet}
          heading="A vehicle that fits the way you travel"
          description="NY Travel Limo offers chauffeur-driven Mercedes-Benz Sprinter vans, SUVs and limousines. Share your passenger count, luggage and itinerary to discuss the best fit."
        />
        <ServiceAreas />
        <FinalCTA />
      </main>
    </>
  );
}
