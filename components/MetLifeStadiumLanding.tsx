import Image from "next/image";
import { QuoteLink } from "@/components/Header";

const heroImage = {
  src: "/images/services/metlife-stadium-transportation-hero.webp",
  alt: "Black Mercedes-Benz Sprinter Van for private group transportation to a stadium near New York City",
};

const benefits = [
  {
    title: "Travel Together",
    description: "Keep your family, friends, clients or colleagues in one coordinated vehicle.",
  },
  {
    title: "Planned Pickup and Return",
    description: "Share your preferred pickup time, event schedule and return plans with our team.",
  },
  {
    title: "Room for Your Group",
    description: "Choose from luxury SUVs and Mercedes-Benz Sprinter Vans for private group travel.",
  },
  {
    title: "Chauffeur-Driven Service",
    description: "Relax while a professional driver handles the route and event-day traffic.",
  },
];

const routes = [
  "Manhattan Hotels to MetLife Stadium",
  "JFK Airport to MetLife Stadium",
  "LaGuardia Airport to MetLife Stadium",
  "Newark Airport to MetLife Stadium",
  "Brooklyn to MetLife Stadium",
  "Queens to MetLife Stadium",
];

const vehicles = [
  {
    title: "Luxury SUV",
    capacity: "Up to 6 passengers",
    description: "Best for smaller private groups, executives and families.",
    image: "/images/services/suv-transportation.png",
    alt: "Luxury SUV for private chauffeur transportation in New York",
  },
  {
    title: "10-Passenger Mercedes-Benz Sprinter Van",
    description: "A comfortable private option for groups travelling together to an event.",
    image: "/images/services/sprinter-vans-rental.webp",
    alt: "Mercedes-Benz Sprinter van for private group transportation",
  },
  {
    title: "14-Passenger Mercedes-Benz Sprinter Van",
    description: "Designed for larger groups, luggage and coordinated event transportation.",
    image: "/images/services/mercedes-sprinter-jet-van-nyc-rental.avif",
    alt: "Black Mercedes-Benz Sprinter van for larger private groups",
  },
];

const useCases = [
  "Football game transportation",
  "Concert transportation",
  "Corporate hospitality and client outings",
  "Family and friend groups",
  "Team and supporter group travel",
  "Private celebrations before or after an event",
];

const steps = [
  {
    title: "Share Your Itinerary",
    description: "Tell us your date, pickup location, passenger count and event schedule.",
  },
  {
    title: "Receive a Vehicle Recommendation",
    description: "Our team will help match your group with the right private vehicle.",
  },
  {
    title: "Travel Together",
    description: "Your chauffeur follows the agreed itinerary so your group can focus on the event.",
  },
];

const faqs = [
  {
    question: "Can NY Travel Limo pick up our group in Manhattan for MetLife Stadium?",
    answer:
      "Yes. NY Travel Limo can coordinate private group pickup from Manhattan and other NYC areas based on your itinerary and vehicle needs.",
  },
  {
    question: "Can we book a Sprinter Van for a group event at MetLife Stadium?",
    answer:
      "Yes. Mercedes-Benz Sprinter Vans are available for groups that want to travel together with a private chauffeur.",
  },
  {
    question: "Can we arrange return transportation after the event?",
    answer:
      "Yes. Include your expected return time and pickup preferences when requesting a quote so the trip can be planned around your event itinerary.",
  },
  {
    question: "Can airport arrivals be coordinated with transportation to MetLife Stadium?",
    answer:
      "Yes. Share your arrival airport, flight details, passenger count and destination plans when requesting a quote.",
  },
  {
    question: "How far in advance should we request transportation?",
    answer:
      "Request transportation as early as possible, especially for major events, weekends and holiday periods.",
  },
];

const relatedLinks = [
  { href: "/services", label: "All transportation services" },
  { href: "/fleet", label: "Fleet options" },
  { href: "/contact-us", label: "Request a quote" },
  { href: "/group-transportation-in-new-york-near-me", label: "Group transportation" },
  { href: "/sprinter-van-rental-with-driver-new-york-nyc", label: "Sprinter van with driver" },
  { href: "/luxury-suv-rental-nyc", label: "Luxury SUV service" },
  { href: "/airport-transportation-services-in-nyc-with-professional-chauffeurs", label: "Airport transportation" },
  { href: "/blog/planning-group-transportation-in-nyc", label: "Planning group transportation" },
];

function BenefitIcon({ index }: { index: number }) {
  const common = {
    "aria-hidden": true as const,
    className: "h-6 w-6",
    fill: "none",
    viewBox: "0 0 24 24",
    stroke: "currentColor",
    strokeWidth: 1.7,
  };

  if (index === 0) {
    return (
      <svg {...common}>
        <path d="M16 20v-1.2a3.2 3.2 0 0 0-3.2-3.2H7.2A3.2 3.2 0 0 0 4 18.8V20" strokeLinecap="round" />
        <circle cx="10" cy="8.2" r="2.7" />
        <path d="M20 20v-1.1a2.8 2.8 0 0 0-2.1-2.7M16.2 5.6a2.7 2.7 0 0 1 0 5.1" strokeLinecap="round" />
      </svg>
    );
  }

  if (index === 1) {
    return (
      <svg {...common}>
        <rect x="4" y="5" width="16" height="15" rx="2" />
        <path d="M8 3.5V7M16 3.5V7M4 10h16" strokeLinecap="round" />
      </svg>
    );
  }

  if (index === 2) {
    return (
      <svg {...common}>
        <path d="M3 14h18l-1.6-5.1A2 2 0 0 0 17.5 7.4H6.5a2 2 0 0 0-1.9 1.5L3 14Z" />
        <path d="M5 14v3.2h14V14M7.2 17.2v1.6M16.8 17.2v1.6" strokeLinecap="round" />
      </svg>
    );
  }

  return (
    <svg {...common}>
      <circle cx="12" cy="12" r="8.2" />
      <circle cx="12" cy="12" r="2.2" />
      <path d="M12 3.8v2.2M12 18v2.2M3.8 12H6M18 12h2.2" strokeLinecap="round" />
    </svg>
  );
}

function ContactCta({
  className = "",
  label = "Contact Us",
}: {
  className?: string;
  label?: string;
}) {
  return (
    <a
      className={`inline-flex min-h-12 items-center justify-center rounded-full border border-white/25 bg-white/10 px-6 text-sm font-bold text-white transition hover:bg-white hover:text-brand-dark focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-secondary ${className}`}
      href="/contact-us"
    >
      {label}
    </a>
  );
}

export const metLifeFaqs = faqs;

export default function MetLifeStadiumLanding() {
  return (
    <main className="pb-20 md:pb-0" id="main-content">
      <section
        aria-labelledby="metlife-title"
        className="services-hero-enter relative isolate flex min-h-[39rem] overflow-hidden bg-brand-dark text-white sm:min-h-[43rem]"
      >
        <Image
          alt={heroImage.alt}
          className="absolute inset-0 z-0 object-cover object-[72%_center]"
          fill
          priority
          sizes="100vw"
          src={heroImage.src}
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 z-10 bg-[linear-gradient(90deg,rgba(9,79,89,0.82)_0%,rgba(9,79,89,0.58)_42%,rgba(41,37,33,0.34)_100%)]"
        />
        <div className="relative z-20 mx-auto flex w-full max-w-content items-center px-5 py-14 sm:px-8 sm:py-20">
          <div className="max-w-3xl">
            <nav aria-label="Breadcrumb" className="mb-8 text-sm text-white/70">
              <ol className="flex flex-wrap gap-2">
                <li>
                  <a className="underline underline-offset-4 hover:text-white" href="/">
                    Home
                  </a>
                </li>
                <li aria-hidden="true">/</li>
                <li>
                  <a className="underline underline-offset-4 hover:text-white" href="/services">
                    Services
                  </a>
                </li>
                <li aria-hidden="true">/</li>
                <li aria-current="page">MetLife Stadium transportation</li>
              </ol>
            </nav>
            <p className="mb-5 text-xs font-bold uppercase tracking-[0.2em] text-brand-secondary sm:text-sm">
              Private event transportation
            </p>
            <h1
              className="max-w-3xl text-4xl font-extrabold leading-[1.02] tracking-[-0.045em] sm:text-6xl"
              id="metlife-title"
            >
              Private Group Transportation to MetLife Stadium From NYC
            </h1>
            <p className="mt-6 max-w-2xl text-base leading-7 text-white/85 sm:text-lg sm:leading-8">
              Travel together from Manhattan, Brooklyn, Queens, NYC hotels or nearby airports to
              MetLife Stadium in East Rutherford. NY Travel Limo provides private chauffeur-driven
              SUVs and Mercedes-Benz Sprinter Vans for game days, concerts, corporate outings and
              group events.
            </p>
            <div className="mt-8 flex flex-col gap-3.5 sm:flex-row sm:items-center">
              <QuoteLink className="min-h-14 px-8 text-base" label="Request Game-Day Transportation" />
              <ContactCta className="min-h-14 px-8 text-base" />
            </div>
            <p className="mt-6 text-xs font-medium tracking-wide text-white/75">
              Private chauffeur service • Group-friendly vehicles • Pickup and return planning
            </p>
          </div>
        </div>
      </section>

      <section aria-labelledby="metlife-intro-title" className="section-pad bg-white">
        <div className="mx-auto grid max-w-content gap-8 lg:grid-cols-[1.15fr_0.85fr] lg:items-start lg:gap-16">
          <div>
            <p className="eyebrow mb-4">Private group travel, planned around your event.</p>
            <h2 className="section-heading text-3xl sm:text-5xl" id="metlife-intro-title">
              A Better Way to Travel From NYC to MetLife Stadium
            </h2>
            <p className="mt-6 max-w-2xl text-base leading-7 text-brand-muted">
              Getting a group to a major event should not mean coordinating multiple rides, managing
              luggage, finding parking or separating after the event. NY Travel Limo helps groups
              travel together with a professional chauffeur and a vehicle selected for their
              passenger count, itinerary and pickup location.
            </p>
            <p className="mt-5 max-w-2xl text-sm leading-6 text-brand-muted">
              NY Travel Limo is an independent transportation company. This service is not affiliated
              with MetLife Stadium, the New York Giants, the New York Jets, Army–Navy, the NFL or
              any event organizer.
            </p>
          </div>
          <div className="rounded-2xl border border-brand-text/10 bg-brand-soft p-6 sm:p-8">
            <h3 className="text-xl font-bold text-brand-dark">What to include in your request</h3>
            <ul className="mt-4 space-y-3 text-sm leading-6 text-brand-dark">
              <li>Date, pickup location and passenger count</li>
              <li>Event schedule and preferred return time</li>
              <li>Airport or hotel details, if your group is arriving first</li>
              <li>Luggage or equipment that may affect the vehicle choice</li>
            </ul>
            <a
              className="mt-6 inline-flex min-h-11 items-center text-sm font-bold text-brand-accent underline decoration-brand-secondary decoration-2 underline-offset-4 hover:text-brand-primary"
              href="/contact-us"
            >
              Request Game-Day Transportation
            </a>
          </div>
        </div>
      </section>

      <section aria-labelledby="metlife-benefits-title" className="section-pad bg-brand-soft">
        <div className="mx-auto max-w-content">
          <p className="eyebrow mb-4">Why groups book private transportation</p>
          <h2 className="section-heading text-3xl sm:text-5xl" id="metlife-benefits-title">
            Keep the ride as organized as the event.
          </h2>
          <ul className="mt-9 grid gap-4 sm:grid-cols-2">
            {benefits.map((item, index) => (
              <li
                className="service-card rounded-xl border border-brand-primary/10 bg-white p-6 shadow-[0_12px_35px_rgba(41,37,33,0.055)] sm:p-7"
                key={item.title}
              >
                <span className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-brand-soft text-brand-accent">
                  <BenefitIcon index={index} />
                </span>
                <h3 className="mt-5 text-xl font-bold text-brand-dark">{item.title}</h3>
                <p className="mt-3 text-sm leading-6 text-brand-muted">{item.description}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section aria-labelledby="metlife-routes-title" className="section-pad bg-white">
        <div className="mx-auto max-w-content">
          <div className="max-w-2xl">
            <p className="eyebrow mb-4">Pickup planning</p>
            <h2 className="section-heading text-3xl sm:text-5xl" id="metlife-routes-title">
              Popular Pickup Routes to MetLife Stadium
            </h2>
          </div>
          <ul className="mt-10 grid gap-4 sm:grid-cols-2">
            {routes.map((route) => (
              <li
                className="rounded-xl border border-brand-text/10 bg-brand-soft px-5 py-5 text-base font-bold text-brand-dark"
                key={route}
              >
                {route}
              </li>
            ))}
          </ul>
          <p className="mt-6 max-w-3xl text-sm leading-6 text-brand-muted">
            Travel times vary with traffic, weather, pickup location and event-day conditions.
            Request a quote with your itinerary for the most accurate planning.
          </p>
        </div>
      </section>

      <section aria-labelledby="metlife-vehicles-title" className="section-pad bg-brand-soft">
        <div className="mx-auto max-w-content">
          <div className="max-w-2xl">
            <p className="eyebrow mb-4">Fleet for event groups</p>
            <h2 className="section-heading text-3xl sm:text-5xl" id="metlife-vehicles-title">
              Choose the Right Vehicle for Your Event Group
            </h2>
            <p className="mt-5 text-base leading-7 text-brand-muted">
              Compare the{" "}
              <a className="font-semibold text-brand-accent underline decoration-brand-secondary underline-offset-4" href="/fleet">
                current fleet
              </a>{" "}
              and tell us your passenger count so the reservation team can recommend a fit. Quotes
              are prepared for each itinerary.
            </p>
          </div>
          <ul className="mt-10 grid gap-5 lg:grid-cols-3">
            {vehicles.map((vehicle) => (
              <li
                className="service-card flex flex-col overflow-hidden rounded-2xl border border-brand-text/10 bg-white shadow-[0_12px_35px_rgba(41,37,33,0.06)]"
                key={vehicle.title}
              >
                <div className="relative h-52 bg-brand-dark">
                  <Image
                    alt={vehicle.alt}
                    className="object-cover"
                    fill
                    sizes="(max-width: 1023px) 100vw, 33vw"
                    src={vehicle.image}
                  />
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <h3 className="text-xl font-bold leading-snug text-brand-dark">{vehicle.title}</h3>
                  {"capacity" in vehicle && vehicle.capacity ? (
                    <p className="mt-3 text-sm font-semibold text-brand-accent">{vehicle.capacity}</p>
                  ) : null}
                  <p className="mt-3 flex-1 text-sm leading-6 text-brand-muted">{vehicle.description}</p>
                  <a
                    className="mt-5 inline-flex min-h-11 items-center text-sm font-bold text-brand-accent underline decoration-brand-secondary decoration-2 underline-offset-4 hover:text-brand-primary"
                    href="/contact-us"
                  >
                    Request a Quote
                  </a>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section aria-labelledby="metlife-uses-title" className="section-pad bg-white">
        <div className="mx-auto max-w-content">
          <div className="max-w-2xl">
            <p className="eyebrow mb-4">Event travel</p>
            <h2 className="section-heading text-3xl sm:text-5xl" id="metlife-uses-title">
              Transportation for Sports, Concerts and Special Events
            </h2>
          </div>
          <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {useCases.map((item) => (
              <li
                className="flex gap-3 rounded-xl border border-brand-text/10 bg-brand-soft px-5 py-5 text-sm font-semibold leading-6 text-brand-dark"
                key={item}
              >
                <span aria-hidden="true" className="font-bold text-brand-primary">
                  ✓
                </span>
                {item}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section aria-labelledby="metlife-steps-title" className="section-pad bg-brand-soft">
        <div className="mx-auto max-w-content">
          <div className="max-w-2xl">
            <p className="eyebrow mb-4">How booking works</p>
            <h2 className="section-heading text-3xl sm:text-5xl" id="metlife-steps-title">
              Plan Your MetLife Stadium Transportation
            </h2>
          </div>
          <ol className="mt-10 grid gap-0 border-y border-brand-text/15 md:grid-cols-3 md:divide-x md:divide-brand-text/15">
            {steps.map((step, index) => (
              <li className="py-6 first:md:pl-0 last:md:pr-0 md:px-7 md:py-8" key={step.title}>
                <span className="font-display text-4xl font-bold text-brand-primary/60">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <h3 className="mt-4 text-xl font-bold text-brand-dark">{step.title}</h3>
                <p className="mt-3 text-sm leading-6 text-brand-muted">{step.description}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section aria-labelledby="metlife-faq-title" className="section-pad bg-white">
        <div className="mx-auto grid max-w-content gap-9 lg:grid-cols-[0.7fr_1.3fr]">
          <div>
            <p className="eyebrow mb-4">Before you request a quote</p>
            <h2 className="section-heading text-3xl sm:text-4xl" id="metlife-faq-title">
              MetLife Stadium transportation questions
            </h2>
          </div>
          <div className="border-t border-brand-text/15">
            {faqs.map((item) => (
              <details className="group border-b border-brand-text/15 py-5" key={item.question} open>
                <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between gap-5 font-semibold text-brand-dark [&::-webkit-details-marker]:hidden">
                  {item.question}
                  <span aria-hidden="true" className="text-xl text-brand-primary transition-transform group-open:rotate-45">
                    +
                  </span>
                </summary>
                <p className="mt-3 max-w-2xl text-sm leading-6 text-brand-muted">{item.answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section aria-labelledby="metlife-related-title" className="bg-brand-soft px-5 py-14 sm:px-8">
        <div className="mx-auto max-w-content">
          <h2 className="text-2xl font-bold text-brand-dark" id="metlife-related-title">
            Related transportation pages
          </h2>
          <ul className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {relatedLinks.map((link) => (
              <li key={link.href}>
                <a
                  className="inline-flex min-h-11 items-center text-sm font-bold text-brand-accent underline decoration-brand-secondary decoration-2 underline-offset-4 hover:text-brand-primary"
                  href={link.href}
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section aria-labelledby="metlife-final-title" className="bg-[#e8f1ed] text-black">
        <div className="mx-auto flex max-w-content flex-col gap-8 px-5 py-16 sm:px-8 sm:py-20 md:flex-row md:items-center md:justify-between">
          <div className="max-w-2xl">
            <p className="eyebrow mb-3 text-brand-secondary">Private group transportation</p>
            <h2 className="text-3xl font-bold leading-tight sm:text-5xl" id="metlife-final-title">
              Make Your Event Travel Easier
            </h2>
            <p className="mt-4 text-sm leading-6 text-black/80 sm:text-base">
              Request private transportation for your group and let NY Travel Limo help coordinate
              the ride from NYC to MetLife Stadium.
            </p>
          </div>
          <div className="flex shrink-0 flex-col gap-3 sm:flex-row">
            <QuoteLink className="min-h-12" label="Request Game-Day Transportation" />
          </div>
        </div>
      </section>

      <div
        className="fixed inset-x-0 bottom-0 z-40 border-t border-white/10 bg-brand-accent px-3 py-2.5 shadow-[0_-8px_24px_rgba(41,37,33,0.18)] md:hidden"
        style={{ paddingBottom: "max(0.625rem, env(safe-area-inset-bottom))" }}
      >
        <div className="mx-auto grid max-w-lg grid-cols-2 gap-2">
          <a
            className="inline-flex min-h-11 items-center justify-center rounded-full bg-brand-secondary px-3 text-sm font-bold text-brand-accent"
            href="/contact-us"
          >
            Request a Quote
          </a>
          <a
            className="inline-flex min-h-11 items-center justify-center rounded-full border border-white/30 px-3 text-sm font-bold text-white"
            href="/contact-us"
          >
            Contact Us
          </a>
        </div>
      </div>
    </main>
  );
}
