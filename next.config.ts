import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  poweredByHeader: false,
  outputFileTracingRoot: process.cwd(),
  transpilePackages: ["use-webmcp-tool"],
  images: {
    formats: ["image/avif", "image/webp"],
    minimumCacheTTL: 31536000,
  },
  async redirects() {
    return [
      {
        // Canonical host: permanently redirect the apex domain to www,
        // preserving the path and query string. The host condition only
        // matches the bare apex, so www requests never loop.
        source: "/:path*",
        has: [{ type: "host", value: "nytravellimo.com" }],
        destination: "https://www.nytravellimo.com/:path*",
        statusCode: 301,
      },
      {
        source: "/hourly-transportation-nyc",
        destination: "/transportation-by-hours-in-new-york",
        statusCode: 301,
      },
      {
        // Direct root request for Sprinter van rental cost guide → canonical blog URL
        source: "/how-much-does-it-cost-to-rent-a-sprinter-van-in-new-york",
        destination: "/blog/how-much-does-it-cost-to-rent-a-sprinter-van-in-new-york",
        statusCode: 301,
      },
      {
        // Direct root request for Sprinter van everything you need to know guide → canonical blog URL
        source: "/rent-mercedes-benz-sprinter-van-in-new-york-everything-you-need-to-know",
        destination: "/blog/rent-mercedes-benz-sprinter-van-in-new-york-everything-you-need-to-know",
        statusCode: 301,
      },
      {
        // Typo redirect for corporate transportation
        source: "/corporate-transportation-service-whit-driver-in-new-york",
        destination: "/corporate-transportation-service-with-driver-in-new-york",
        statusCode: 301,
      },
      {
        // Old WordPress URL (with /nylimo/ prefix) → equivalent fleet page.
        // Query strings are preserved automatically by Next.js.
        source: "/nylimo/sprinter-van-rental-with-driver-new-york-nyc",
        destination: "/sprinter-van-rental-with-driver-new-york-nyc",
        statusCode: 301,
      },
      {
        // Brooklyn Sprinter page → main Sprinter van page.
        source: "/sprinter-van-rental-brooklyn-nyc-with-driver",
        destination: "/sprinter-van-rental-with-driver-new-york-nyc",
        statusCode: 301,
      },
      {
        // Old 14-passenger van page → current Sprinter van service page.
        source: "/14-passenger-van-rental-with-driver-in-new-york-nyc",
        destination: "/sprinter-van-rental-with-driver-new-york-nyc",
        statusCode: 301,
      },
      {
        // Old party van rental page → current group transportation page.
        source: "/party-vans-for-rent-with-driver-in-new-york",
        destination: "/group-transportation-in-new-york-near-me",
        statusCode: 301,
      },
      {
        // Brewery Tours → página de transporte grupal.
        source: "/brewery-tours-transportation-service-from-new-york",
        destination: "/group-transportation-in-new-york-near-me",
        statusCode: 301,
      },
      {
        // Sweet Sixteen → página de transporte grupal.
        source: "/sweet-sixteen-transportation-in-new-york",
        destination: "/group-transportation-in-new-york-near-me",
        statusCode: 301,
      },
      {
        // Old limousine transportation page → current Lincoln Stretch Limo page.
        source: "/nylimo/limousine-services-new-york",
        destination: "/lincoln-stretch-limo-rental-nyc",
        statusCode: 301,
      },
      {
        // Old brooklyn Sprinter van transportation page → current Sprinter van service page.
        source: "/sprinter-van-rental-with-driver-in-brooklyn-new-york",
        destination: "/sprinter-van-rental-with-driver-new-york-nyc",
        statusCode: 301,
      },
      {
        // Old NYLimo homepage → current homepage.
        source: "/nylimo",
        destination: "/",
        statusCode: 301,
      },
      {
        // Old /nytravellimo path → current homepage.
        source: "/nytravellimo",
        destination: "/",
        statusCode: 301,
      },
      {
        // Old Mercedes-Benz Sprinter van page → current Sprinter van service page.
        source: "/mercedes-benz-sprinter-van-rental-in-new-york",
        destination: "/sprinter-van-rental-with-driver-new-york-nyc",
        statusCode: 301,
      },
      {
        // Old NYLimo fleet page → current fleet page.
        source: "/nylimo/fleet",
        destination: "/fleet",
        statusCode: 301,
      },
      {
        // Old fleet.htm page → current fleet page.
        source: "/fleet.htm",
        destination: "/fleet",
        statusCode: 301,
      },
      {
        // Old Sprinter van page → current Sprinter van service page.
        source: "/vehicles/sprinter",
        destination: "/sprinter-van-rental-with-driver-new-york-nyc",
        statusCode: 301,
      },
      {
        // Old chauffeured limousine rental service page → current Lincoln Stretch Limo page.
        source: "/chauffeured-limousine-rental-service-ny",
        destination: "/lincoln-stretch-limo-rental-nyc",
        statusCode: 301,
      },
      {
        // Old rates page.
        source: "/package-rate",
        destination: "/rates",
        statusCode: 301,
      },
      {
        // Old quote page.
        source: "/quote",
        destination: "/contact-us",
        statusCode: 301,
      },
      {
        // Old wine tour package rate page.
        source: "/packages/wine-tour---10-hours",
        destination: "/wine-tours-transportation-service-from-new-york",
        statusCode: 301,
      },
      {
        source: "/packages/wine-tour-–-10-hours",
        destination: "/wine-tours-transportation-service-from-new-york",
        statusCode: 301,
      },
      {
        source: "/packages/wine-tour-%E2%80%93-10-hours",
        destination: "/wine-tours-transportation-service-from-new-york",
        statusCode: 301,
      },
      {
        source: "/wine-tours-from-new-york",
        destination: "/wine-tours-transportation-service-from-new-york",
        statusCode: 301,
      },
      {
        // Old six-passenger SUV page.
        source: "/luxury-6-passenger-suv-rental-nyc",
        destination: "/luxury-suv-rental-nyc",
        statusCode: 301,
      },
      {
        // Old Atlantic City limousine page.
        source: "/nylimo/limousine-service-atlantic-city",
        destination: "/group-transportation-in-new-york-near-me",
        statusCode: 301,
      },
      {
        source: "/luxury-casino-transportation-service-to-atlantic-city",
        destination: "/group-transportation-in-new-york-near-me",
        statusCode: 301,
      },
      {
        // Old funeral page → current funeral landing page.
        source: "/funeral-transportation-services-nyc",
        destination: "/funeral-transportation-services-nyc-dignified-professional",
        statusCode: 301,
      },
      {

        source: "/funeral-transport-solutions-in-queens-nyc",
        destination: "/funeral-transportation-services-nyc-dignified-professional",
        statusCode: 301,
      },
      {
        // Old family transportation for funeral services page.
        source: "/family-transportation-funeral-services-manhattan",
        destination: "/funeral-transportation-services-nyc-dignified-professional",
        statusCode: 301,
      },
      {
        // Old funeral transfer services page in Bronx.
        source: "/funeral-transfer-services-bronx",
        destination: "/funeral-transportation-services-nyc-dignified-professional",
        statusCode: 301,
      },
      {
        // Old memorial transportation services page in Brooklyn.
        source: "/memorial-transportation-services-brooklyn",
        destination: "/funeral-transportation-services-nyc-dignified-professional",
        statusCode: 301,
      },
      {
        // Old night out transportation page in NYC using Mercedes Sprinter vans.
        source: "/night-out-transportation-in-nyc-mercedes-sprinter-vans",
        destination: "/group-transportation-in-new-york-near-me",
        statusCode: 301,
      },
      // Legacy event, group and transportation pages
      {
        source: "/sports-events-nyc-transportation",
        destination: "/group-transportation-in-new-york-near-me",
        statusCode: 301,
      },
      {
        source: "/luxury-prom-transportation-in-new-york",
        destination: "/group-transportation-in-new-york-near-me",
        statusCode: 301,
      },
      {
        source: "/concert-transportation-nyc-nj-pa",
        destination: "/blog/concert-transportation-services-in-nyc-group-amp-vip-event-travel",
        statusCode: 301,
      },
      {
        source: "/concert-transportation-in-nyc-group-vip-event-travel",
        destination: "/blog/concert-transportation-services-in-nyc-group-amp-vip-event-travel",
        statusCode: 301,
      },
      {
        source: "/private-luxury-special-events-transportation-nyc",
        destination: "/group-transportation-in-new-york-near-me",
        statusCode: 301,
      },
      {
        source: "/christmas-lights-tour-in-new-york-city",
        destination: "/blog/christmas-lights-tour-in-new-york-city",
        statusCode: 301,
      },
      {
        source: "/blog/christmas-lights-tour-in-new-york-city-see-the-magic-from-a-sprinter-van",
        destination: "/blog/christmas-lights-tour-in-new-york-city",
        statusCode: 301,
      },
      {
        source: "/thanksgiving-parade-transportation-guide-2025",
        destination: "/blog/thanksgiving-parade-transportation-nyc",
        statusCode: 301,
      },
      {
        source: "/thanksgiving-parade-transportation-nyc",
        destination: "/blog/thanksgiving-parade-transportation-nyc",
        statusCode: 301,
      },
      {
        source: "/nylimo/thanksgiving-parade-transportation-nyc",
        destination: "/blog/thanksgiving-parade-transportation-nyc",
        statusCode: 301,
      },
      {
        source: "/bus-rental-service-new-york-city",
        destination: "/group-transportation-in-new-york-near-me",
        statusCode: 301,
      },
      {
        source: "/36-passenger-bus-rental-new-york-ny-near-me",
        destination: "/group-transportation-in-new-york-near-me",
        statusCode: 301,
      },
      {
        source: "/36-passenger-bus-rental-nyc",
        destination: "/group-transportation-in-new-york-near-me",
        statusCode: 301,
      },
      {
        source: "/washington-dc-transportation-service-in-new-york",
        destination: "/group-transportation-in-new-york-near-me",
        statusCode: 301,
      },

      // Legacy airport pages
      {
        source: "/airport-transportation-ny",
        destination: "/airport-transportation-services-in-nyc-with-professional-chauffeurs",
        statusCode: 301,
      },
      {
        source: "/airport-transportation-nyc",
        destination: "/airport-transportation-services-in-nyc-with-professional-chauffeurs",
        statusCode: 301,
      },
      {
        source: "/airport-transportation-resources.html",
        destination: "/airport-transportation-services-in-nyc-with-professional-chauffeurs",
        statusCode: 301,
      },

      // Legacy Sprinter pages
      {
        source: "/sprinter-van-service-nyc",
        destination: "/sprinter-van-rental-with-driver-new-york-nyc",
        statusCode: 301,
      },
      {
        source: "/group-adventures-discover-our-sprinter-van-rental-service-in-new-york",
        destination: "/sprinter-van-rental-with-driver-new-york-nyc",
        statusCode: 301,
      },
      {
        source: "/sprinter-van-rental-service-for-funeral-transportation-by-ny-travel-limo",
        destination: "/funeral-transportation-services-nyc-dignified-professional",
        statusCode: 301,
      },

      // Legacy limousine, SUV and funeral pages
      {
        source: "/premium-car-service-rentals-new-york",
        destination: "/luxury-suv-rental-nyc",
        statusCode: 301,
      },
      {
        source: "/limousine-in-new-york.html",
        destination: "/lincoln-stretch-limo-rental-nyc",
        statusCode: 301,
      },
      {
        source: "/new-york-limousines.html",
        destination: "/lincoln-stretch-limo-rental-nyc",
        statusCode: 301,
      },
      {
        source: "/hummer-limousine-new-york.html",
        destination: "/lincoln-stretch-limo-rental-nyc",
        statusCode: 301,
      },
      {
        source: "/funeral-transportation-brooklyn",
        destination: "/funeral-transportation-services-nyc-dignified-professional",
        statusCode: 301,
      },
      {
        source: "/funeral-transportation-in-nyc-dignified-professional-services",
        destination: "/funeral-transportation-services-nyc-dignified-professional",
        statusCode: 301,
      },

      // Old NY Limo routes
      {
        source: "/nylimo/services",
        destination: "/services",
        statusCode: 301,
      },
      {
        source: "/nylimo/rates",
        destination: "/rates",
        statusCode: 301,
      },
      {
        source: "/nylimo/36-passenger-bus-rental-new-york-ny-near-me",
        destination: "/group-transportation-in-new-york-near-me",
        statusCode: 301,
      },
      {
        source: "/nylimo/book-sprinter-vans",
        destination: "/sprinter-van-rental-with-driver-new-york-nyc",
        statusCode: 301,
      },
      {
        source: "/nylimo/sprinter-van-rental-in-new-york-near-me",
        destination: "/sprinter-van-rental-with-driver-new-york-nyc",
        statusCode: 301,
      },
      {
        source: "/nylimo/mini-bus-rentals",
        destination: "/group-transportation-in-new-york-near-me",
        statusCode: 301,
      },
      {
        source: "/nylimo/best-plans-for-groups-in-new-york-and-how-to-get-there-easily",
        destination: "/blog/best-plans-for-groups-in-new-york-and-how-to-get-there-easily",
        statusCode: 301,
      },
      {
        source: "/nylimo/top-destinations-to-visit-in-a-sprinter-van-in-new-york",
        destination: "/sprinter-van-rental-with-driver-new-york-nyc",
        statusCode: 301,
      },
      {
        source: "/nylimo/what-are-the-best-wine-tours-from-new-york",
        destination: "/blog/the-10-best-wine-tasting-tours-in-new-york",
        statusCode: 301,
      },
      {
        source: "/nylimo/cheap-and-expensive-hotels-to-stay-in-new-york-according-to-your-budget",
        destination: "/blog",
        statusCode: 301,
      },
      {
        source: "/nylimo/exploring-art-and-culture-the-best-museums-to-visit-as-a-group-in-new-york",
        destination: "/blog/best-museums-in-new-york-for-groups",
        statusCode: 301,
      },
      {
        source: "/exploring-art-and-culture-the-best-museums-to-visit-as-a-group-in-new-york",
        destination: "/blog/best-museums-in-new-york-for-groups",
        statusCode: 301,
      },

      // Previous site prefix
      {
        source: "/ny-travel-limo",
        destination: "/",
        statusCode: 301,
      },
      {
        source: "/ny-travel-limo/14-passenger-van-rental-with-driver-in-new-york-nyc",
        destination: "/sprinter-van-rental-with-driver-new-york-nyc",
        statusCode: 301,
      },
      {
        source: "/ny-travel-limo/blog",
        destination: "/blog",
        statusCode: 301,
      },
      {
        source: "/ny-travel-limo/contact-us",
        destination: "/contact-us",
        statusCode: 301,
      },
      {
        source: "/ny-travel-limo/group-transportation-in-new-york-near-me",
        destination: "/group-transportation-in-new-york-near-me",
        statusCode: 301,
      },
      {
        source: "/ny-travel-limo/quote",
        destination: "/contact-us",
        statusCode: 301,
      },
      {
        source: "/ny-travel-limo/rates",
        destination: "/rates",
        statusCode: 301,
      },
      {
        source: "/ny-travel-limo/services",
        destination: "/services",
        statusCode: 301,
      },
      {
        source: "/ny-travel-limo/sprinter-van-rental-with-driver-new-york-nyc",
        destination: "/sprinter-van-rental-with-driver-new-york-nyc",
        statusCode: 301,
      },
      {
        source: "/ny-travel-limo/terms",
        destination: "/terms-and-conditions",
        statusCode: 301,
      },

      // Old blog URLs redirected to their current canonical destinations
      {
        source: "/blog/discovering-what-to-do-in-new-york-in-a-unique-way-enhance-your-adventure-with-a-sprinter-van",
        destination: "/blog/unique-things-to-do-in-new-york",
        statusCode: 301,
      },
      {
        source: "/discovering-what-to-do-in-new-york-in-a-unique-way-enhance-your-adventure-with-a-sprinter-van",
        destination: "/blog/unique-things-to-do-in-new-york",
        statusCode: 301,
      },
      {
        source: "/nylimo/discovering-what-to-do-in-new-york-in-a-unique-way-enhance-your-adventure-with-a-sprinter-van",
        destination: "/blog/unique-things-to-do-in-new-york",
        statusCode: 301,
      },
      {
        source: "/ny-travel-limo/discovering-what-to-do-in-new-york-in-a-unique-way-enhance-your-adventure-with-a-sprinter-van",
        destination: "/blog/unique-things-to-do-in-new-york",
        statusCode: 301,
      },
      {
        source: "/nytravellimo/discovering-what-to-do-in-new-york-in-a-unique-way-enhance-your-adventure-with-a-sprinter-van",
        destination: "/blog/unique-things-to-do-in-new-york",
        statusCode: 301,
      },
      {
        source: "/how-to-plan-corporate-roadshow-new-york-city",
        destination: "/blog/how-to-plan-corporate-roadshow-new-york-city",
        statusCode: 301,
      },
      {
        source: "/blog/how-wine-tour-month-unfolded-in-new-york-with-ny-travel-limo",
        destination: "/wine-tours-transportation-service-from-new-york",
        statusCode: 301,
      },
      {
        source: "/blog/september-2026-united-nations-new-york-key-global-events-luxury-transportation",
        destination: "/blog/september-united-nations-new-york-key-global-events-luxury-transportation",
        statusCode: 301,
      },
      {
        source: "/september-2026-united-nations-new-york-key-global-events-luxury-transportation",
        destination: "/blog/september-united-nations-new-york-key-global-events-luxury-transportation",
        statusCode: 301,
      },
      {
        source: "/nylimo/september-2026-united-nations-new-york-key-global-events-luxury-transportation",
        destination: "/blog/september-united-nations-new-york-key-global-events-luxury-transportation",
        statusCode: 301,
      },
      {
        source: "/september-united-nations-new-york-key-global-events-luxury-transportation",
        destination: "/blog/september-united-nations-new-york-key-global-events-luxury-transportation",
        statusCode: 301,
      },
      {
        source: "/blog/the-ultimate-guide-to-business-travel-in-new-york",
        destination: "/corporate-transportation-service-with-driver-in-new-york",
        statusCode: 301,
      },
      {
        source: "/blog/top-destinations-to-visit-in-a-sprinter-van-in-new-york",
        destination: "/sprinter-van-rental-with-driver-new-york-nyc",
        statusCode: 301,
      },
      {
        source: "/what-are-the-best-wine-tours-from-new-york-2",
        destination: "/blog/the-10-best-wine-tasting-tours-in-new-york",
        statusCode: 301,
      },

      // Explicit /post/* redirects to verified 200 destinations (no blind /post/:slug -> 404 wildcard)
      {
        source: "/how-to-arrange-transportation-for-funeral-guests-in-new-york",
        destination: "/blog/how-to-arrange-transportation-for-funeral-guests-in-new-york",
        statusCode: 301,
      },
      {
        source: "/post/corporate-and-hotel-transfers-in-nyc-professional-airport-transportation-for-business-travelers-and",
        destination: "/corporate-transportation-service-with-driver-in-new-york",
        statusCode: 301,
      },
      {
        source: "/post/how-wine-tour-month-unfolded-in-new-york-with-ny-travel-limo",
        destination: "/wine-tours-transportation-service-from-new-york",
        statusCode: 301,
      },
      {
        source: "/post/the-ultimate-guide-to-business-travel-in-new-york",
        destination: "/corporate-transportation-service-with-driver-in-new-york",
        statusCode: 301,
      },
      {
        source: "/post/the-best-gastronomic-route-in-new-york-exploring-the-flavors-of-the-big-apple",
        destination: "/new-york-city-tour-with-professional-chauffeurs",
        statusCode: 301,
      },
      {
        source: "/post/cheap-and-expensive-hotels-to-stay-in-new-york-according-to-your-budget",
        destination: "/blog",
        statusCode: 301,
      },
      {
        source: "/post/september-2025-at-the-united-nations-in-new-york-key-global-events-and-luxury-transportation-option",
        destination: "/blog/september-united-nations-new-york-key-global-events-luxury-transportation",
        statusCode: 301,
      },
      {
        source: "/post/september-2026-united-nations-new-york-key-global-events-luxury-transportation",
        destination: "/blog/september-united-nations-new-york-key-global-events-luxury-transportation",
        statusCode: 301,
      },
      {
        source: "/post/the-best-sprinter-van-service-in-new-york-whit-driver",
        destination: "/sprinter-van-rental-with-driver-new-york-nyc",
        statusCode: 301,
      },
      {
        source: "/post/christmas-lights-tour-in-new-york-city-see-the-magic-from-a-sprinter-van",
        destination: "/blog/christmas-lights-tour-in-new-york-city",
        statusCode: 301,
      },
      {
        source: "/post/exploring-art-and-culture-the-best-museums-to-visit-as-a-group-in-new-york",
        destination: "/blog/best-museums-in-new-york-for-groups",
        statusCode: 301,
      },
      {
        source: "/post/best-october-events-in-nyc-amp-how-to-get-there-in-a-mercedes-benz-sprinter-van",
        destination: "/blog/best-october-events-in-new-york-city",
        statusCode: 301,
      },
      {
        source: "/post/what-are-the-best-wine-tours-from-new-york",
        destination: "/blog/the-10-best-wine-tasting-tours-in-new-york",
        statusCode: 301,
      },
      {
        source: "/post/the-best-wine-tours-in-long-island",
        destination: "/wine-tours-transportation-service-from-new-york",
        statusCode: 301,
      },
      {
        source: "/post/10-reasons-why-you-should-choose-a-sprinter-van-for-your-next-trip-to-new-york",
        destination: "/sprinter-van-rental-with-driver-new-york-nyc",
        statusCode: 301,
      },
      {
        source: "/post/top-destinations-to-visit-in-a-sprinter-van-in-new-york",
        destination: "/sprinter-van-rental-with-driver-new-york-nyc",
        statusCode: 301,
      },
      {
        source: "/post/discovering-what-to-do-in-new-york-in-a-unique-way-enhance-your-adventure-with-a-sprinter-van",
        destination: "/blog/unique-things-to-do-in-new-york",
        statusCode: 301,
      },
      {
        source: "/post/group-adventures-discover-our-sprinter-van-rental-service-in-new-york",
        destination: "/sprinter-van-rental-with-driver-new-york-nyc",
        statusCode: 301,
      },
      {
        source: "/post/sprinter-van-rental-service-for-funeral-transportation-by-ny-travel-limo",
        destination: "/funeral-transportation-services-nyc-dignified-professional",
        statusCode: 301,
      },
      {
        source: "/post/brewery-tours-transportation-from-new-york",
        destination: "/group-transportation-in-new-york-near-me",
        statusCode: 301,
      },
      {
        source: "/post/airport-transportation-services-in-new-york-what-are-your-options",
        destination: "/airport-transportation-services-in-nyc-with-professional-chauffeurs",
        statusCode: 301,
      },
      {
        source: "/post/transportation-to-cruise-terminals-from-nyc-airports-your-guide-for-group-transfers",
        destination: "/cruise-terminal-transportation-services-in-new-york-with-driver",
        statusCode: 301,
      },
      {
        source: "/post/the-best-van-transportation-companies-in-new-york-find-the-one-that-suits-your-needs-best",
        destination: "/sprinter-van-rental-with-driver-new-york-nyc",
        statusCode: 301,
      },
      {
        source: "/post/group-adventures-route-from-new-york-to-atlantic-city-rent-a-sprinter-van-and-enjoy-the-journey",
        destination: "/group-transportation-in-new-york-near-me",
        statusCode: 301,
      },
      {
        source: "/post/exploring-the-heights-of-new-york-the-best-rooftops-and-stylish-arrivals",
        destination: "/blog/best-rooftops-in-new-york-for-groups",
        statusCode: 301,
      },
      {
        source: "/post/ryder-cup-2025-at-bethpage-black-everything-you-need-to-know-about-the-most-anticipated-golf-tourna",
        destination: "/blog",
        statusCode: 301,
      },
      {
        source: "/blog/exploring-the-heights-of-new-york-the-best-rooftops-and-stylish-arrivals",
        destination: "/blog/best-rooftops-in-new-york-for-groups",
        statusCode: 301,
      },
      // Legacy /post/<slug> -> /blog/<slug> restricted strictly to existing 200 blog articles
      ...(
        [
          "choosing-between-a-sprinter-van-suv-and-limousine",
          "planning-an-airport-transfer-in-new-york",
          "planning-group-transportation-in-nyc",
          "the-10-best-wine-tasting-tours-in-new-york",
          "how-much-does-it-cost-to-rent-a-sprinter-van-in-new-york",
          "rent-mercedes-benz-sprinter-van-in-new-york-everything-you-need-to-know",
          "best-plans-for-groups-in-new-york-and-how-to-get-there-easily",
          "christmas-lights-tour-in-new-york-city",
          "best-museums-in-new-york-for-groups",
          "best-rooftops-in-new-york-for-groups",
          "best-october-events-in-new-york-city",
          "how-to-plan-corporate-roadshow-new-york-city",
          "how-to-arrange-transportation-for-funeral-guests-in-new-york",
          "nyc-world-cup-transportation-guide",
          "concert-transportation-services-in-nyc-group-amp-vip-event-travel",
          "september-united-nations-new-york-key-global-events-luxury-transportation",
          "thanksgiving-parade-transportation-nyc",
          "sprinter-van-transportation-service-in-new-york-at-the-best-price",
          "celebrate-your-wedding-with-a-sprinter-van-rental-the-ultimate-transportation-experience",
          "unique-things-to-do-in-new-york",
        ] as const
      ).map((slug) => ({
        source: `/post/${slug}`,
        destination: `/blog/${slug}`,
        statusCode: 301,
      })),

      // Legacy language and malformed internal link
      {
        source: "/servicios",
        destination: "/services",
        statusCode: 301,
      },
      {
        source: "/faqsvg",
        destination: "/frequently-asked-questions",
        statusCode: 301,
      },
      {
        // Old airport limousine service page with .html extension.
        source: "/airport-limousine-service-new-york.html",
        destination: "/lincoln-stretch-limo-rental-nyc",
        statusCode: 301,
      },
      {
        // Old pick-up and drop-off service page in NYC using Mercedes Sprinter vans.
        source: "/pick-up-drop-off-service-in-nyc-mercedes-sprinter-vans",
        destination: "/sprinter-van-rental-with-driver-new-york-nyc",
        statusCode: 301 
      },
      {
        // Old bachelorette transportation page in NYC using luxury Sprinter vans and party buses.
        source: "/bachelorette-transportation-in-nyc-luxury-sprinter-vans-party-buses",
        destination: "/group-transportation-in-new-york-near-me",
        statusCode: 301 
      },
      {
        // Old bachelorette transportation page in NYC using luxury Sprinter vans and party buses.
        source: "/faq",
        destination: "/frequently-asked-questions",
        statusCode: 301 
      },
      {
        // Old JFK airporter shuttle page in NYC.
        source: "/jfk-airporter-shuttle-nyc",
        destination: "/airport-transportation-services-in-nyc-with-professional-chauffeurs",
        statusCode: 301 
      },
      {
        // Old terms page.
        source: "/terms",
        destination: "/terms-and-conditions",
        statusCode: 301 
      },
      {
        // Old airport limousine service page in New York.
        source: "/airport-limousine-service-new-york",
        destination: "/lincoln-stretch-limo-rental-nyc",
        statusCode: 301 
      },
      {
        // Legacy wine tours guide URL → current canonical wine tours article
        source: "/blog/what-are-the-best-wine-tours-from-new-york",
        destination: "/blog/the-10-best-wine-tasting-tours-in-new-york",
        statusCode: 301,
      },
      {
        // Legacy airport transfer NYC landing → current airport service landing
        source: "/airport-transfer-nyc",
        destination: "/airport-transportation-services-in-nyc-with-professional-chauffeurs",
        statusCode: 301,
      },
      {
        // Legacy JFK airport transportation service landing → current airport service landing
        source: "/jfk-airport-transportation-service",
        destination: "/airport-transportation-services-in-nyc-with-professional-chauffeurs",
        statusCode: 301,
      },
      {
        // Legacy sprinter van rental in Brooklin → current sprinter van rental in NYC
        source: "/sprinter-van-rental-with-driver-in-brooklin-new-york",
        destination: "/sprinter-van-rental-with-driver-new-york-nyc",
        statusCode: 301,
      }, 
      {
        // Legacy reservation page → current reservation page
        source: "/reservation",
        destination: "https://reservation.nytravellimo.com/",
        statusCode: 301,
      },
      {
        // Legacy reservation page → current reservation page
        source: "/thank-you",
        destination: "/contact-us",
        statusCode: 301,
      },
      {
        // Legacy blog post → current blog page
        source: "/2025/04/27",
        destination: "/blog",
        statusCode: 301,
      },
      {
        // Legacy blog category → airport transportation service page
        source: "/blog/categories/airport-limos",
        destination: "/airport-transportation-services-in-nyc-with-professional-chauffeurs",
        statusCode: 301,
      },
      {
        // Legacy business travel guide → corporate transportation service page
        source: "/the-ultimate-guide-to-business-travel-in-new-york",
        destination: "/corporate-transportation-service-with-driver-in-new-york",
        statusCode: 301,
      },
      {
        source: "/exploring-the-heights-of-new-york-the-best-rooftops-and-stylish-arrivals",
        destination: "/blog/best-rooftops-in-new-york-for-groups",
        statusCode: 301,
      },
      {
        source: "/nylimo/exploring-the-heights-of-new-york-the-best-rooftops-and-stylish-arrivals",
        destination: "/blog/best-rooftops-in-new-york-for-groups",
        statusCode: 301,
      },
      {
        source: "/best-october-events-sprinter-vans-new-york-city",
        destination: "/blog/best-october-events-in-new-york-city",
        statusCode: 301,
      },
      {
        source: "/nylimo/best-october-events-sprinter-vans-new-york-city",
        destination: "/blog/best-october-events-in-new-york-city",
        statusCode: 301,
      },
      {
        source: "/nyc-world-cup-transportation-guide",
        destination: "/blog/nyc-world-cup-transportation-guide",
        statusCode: 301,
      },
      {
        source: "/concert-transportation-services-in-nyc-group-amp-vip-event-travel",
        destination: "/blog/concert-transportation-services-in-nyc-group-amp-vip-event-travel",
        statusCode: 301,
      },
      {
        source: "/nylimo/concert-transportation-services-in-nyc-group-amp-vip-event-travel",
        destination: "/blog/concert-transportation-services-in-nyc-group-amp-vip-event-travel",
        statusCode: 301,
      },
      {
        source: "/sprinter-van-transportation-service-in-new-york-at-the-best-price",
        destination: "/blog/sprinter-van-transportation-service-in-new-york-at-the-best-price",
        statusCode: 301,
      },
      {
        source: "/nylimo/sprinter-van-transportation-service-in-new-york-at-the-best-price",
        destination: "/blog/sprinter-van-transportation-service-in-new-york-at-the-best-price",
        statusCode: 301,
      },
      {
        source: "/celebrate-your-wedding-with-a-sprinter-van-rental-the-ultimate-transportation-experience",
        destination: "/blog/celebrate-your-wedding-with-a-sprinter-van-rental-the-ultimate-transportation-experience",
        statusCode: 301,
      },
      {
        source: "/nylimo/celebrate-your-wedding-with-a-sprinter-van-rental-the-ultimate-transportation-experience",
        destination: "/blog/celebrate-your-wedding-with-a-sprinter-van-rental-the-ultimate-transportation-experience",
        statusCode: 301,
      },
      {
        source: "/blog/10-reasons-why-you-should-choose-a-sprinter-van-for-your-next-trip-to-new-york",
        destination: "/sprinter-van-rental-with-driver-new-york-nyc",
        statusCode: 301,
      },
      {
        source: "/blog/brewery-tours-transportation-from-new-york",
        destination: "/blog",
        statusCode: 301,
      },
      {
        source: "/blog/best-october-events-in-nyc-amp-how-to-get-there-in-a-mercedes-benz-sprinter-van",
        destination: "/blog/best-october-events-in-new-york-city",
        statusCode: 301,
      },
      {
        source: "/nylimo/airport-transportation-services-in-new-york-what-are-your-options",
        destination: "/airport-transportation-services-in-nyc-with-professional-chauffeurs",
        statusCode: 301,
      },
      {
        source: "/blog/categories/funeral-transportation-guides",
        destination: "/blog/how-to-arrange-transportation-for-funeral-guests-in-new-york",
        statusCode: 301,
      },
      {
        source: "/blog/exploring-art-and-culture-the-best-museums-to-visit-as-a-group-in-new-york",
        destination: "/blog/best-museums-in-new-york-for-groups",
        statusCode: 301,
      },
      {
        source: "/nylimo/the-best-wine-tours-in-long-island",
        destination: "/wine-tours-transportation-service-from-new-york",
        statusCode: 301,
      },
      {
        source: "/reservations-:num(\\d+)",
        destination: "https://reservation.nytravellimo.com/",
        statusCode: 301,
      },
      ...(
        [
          "sprinter-van-rental-with-driver-new-york-nyc",
          "new-york-city-tour-with-professional-chauffeurs",
          "airport-transportation-services-in-nyc-with-professional-chauffeurs",
          "luxury-wedding-transportation-in-nyc-with-chauffeur-driven-sprinter-vans",
          "transportation-by-hours-in-new-york",
          "corporate-transportation-service-with-driver-in-new-york",
          "contact-us",
          "cruise-terminal-transportation-services-in-new-york-with-driver",
          "blog/the-10-best-wine-tasting-tours-in-new-york",
          "luxury-suv-rental-nyc",
          "group-transportation-in-new-york-near-me",
          "lincoln-stretch-limo-rental-nyc",
          "point-to-point-transportation-service-in-new-york",
          "wine-tours-transportation-service-from-new-york",
          "fleet",
          "rates",
        ] as const
      ).map((baseSlug) => ({
        source: `/${baseSlug}-:num(\\d+)`,
        destination: `/${baseSlug}`,
        statusCode: 301,
      })),
    ];
  },
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          {
            key: "Strict-Transport-Security",
            value: "max-age=31536000",
          },
          {
            key: "X-Content-Type-Options",
            value: "nosniff",
          },
          {
            key: "Content-Security-Policy",
            value: "img-src 'self' data: blob: http: https: https://*.googleusercontent.com https://maps.gstatic.com https://maps.googleapis.com",
          },
          {
            key: "X-Frame-Options",
            value: "SAMEORIGIN",
          },
          {
            key: "Referrer-Policy",
            value: "strict-origin-when-cross-origin",
          },
          {
            key: "Permissions-Policy",
            value: "camera=(), microphone=(), geolocation=()",
          },
        ],
      },
      {
        // Enforce noindex on preview/staging hosts without forcing dynamic SSR on public pages.
        source: "/:path*",
        missing: [
          { type: "host", value: "(?:www\\.)?nytravellimo\\.com" },
        ],
        headers: [
          {
            key: "X-Robots-Tag",
            value: "noindex, nofollow",
          },
        ],
      },
      {
        source: "/_next/static/:path*",
        headers: [
          {
            key: "Cache-Control",
            value: "public, max-age=31536000, immutable",
          },
        ],
      },
      {
        source: "/images/:path*",
        headers: [
          {
            key: "Cache-Control",
            value: "public, max-age=31536000, immutable",
          },
        ],
      },
      {
        // Safe public HTML caching for homepage (CDN and shared edge caches)
        // Does not apply to /api/*, /contact-us, /reservations, or preview hosts.
        source: "/",
        has: [
          { type: "host", value: "(?:www\\.)?nytravellimo\\.com" },
        ],
        headers: [
          {
            key: "Cache-Control",
            value: "public, max-age=0, s-maxage=86400, stale-while-revalidate=86400",
          },
          {
            key: "CDN-Cache-Control",
            value: "max-age=86400, stale-while-revalidate=86400",
          },
        ],
      },
    ];
  },
};

export default nextConfig;