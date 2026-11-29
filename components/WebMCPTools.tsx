"use client";

import { useWebMCP } from "use-webmcp-tool";

type WebMCPDocument = Document & {
  modelContext?: {
    registerTool?: unknown;
  };
};

const CONTACT_INFO = {
  company: "NY Travel Limo",
  phonePrimary: "+1 516-256-2892",
  phoneSecondary: "+1 718-397-1333",
  contactPage: "https://www.nytravellimo.com/contact-us",
  quotePage: "https://www.nytravellimo.com/contact-us",
} as const;

const SERVICE_OPTIONS = [
  {
    name: "Airport transportation",
    url: "https://www.nytravellimo.com/airport-transportation-services-in-nyc-with-professional-chauffeurs",
  },
  {
    name: "Corporate transportation",
    url: "https://www.nytravellimo.com/corporate-transportation-service-with-driver-in-new-york",
  },
  {
    name: "Group transportation",
    url: "https://www.nytravellimo.com/group-transportation-in-new-york-near-me",
  },
  {
    name: "Mercedes-Benz Sprinter van rental with driver",
    url: "https://www.nytravellimo.com/sprinter-van-rental-with-driver-new-york-nyc",
  },
  {
    name: "Luxury SUV service",
    url: "https://www.nytravellimo.com/luxury-suv-rental-nyc",
  },
  {
    name: "Lincoln stretch limousine service",
    url: "https://www.nytravellimo.com/lincoln-stretch-limo-rental-nyc",
  },
  {
    name: "Wedding transportation",
    url: "https://www.nytravellimo.com/luxury-wedding-transportation-in-nyc-with-chauffeur-driven-sprinter-vans",
  },
  {
    name: "Hourly chauffeur transportation",
    url: "https://www.nytravellimo.com/transportation-by-hours-in-new-york",
  },
  {
    name: "Point-to-point transportation",
    url: "https://www.nytravellimo.com/point-to-point-transportation-service-in-new-york",
  },
  {
    name: "Cruise terminal transportation",
    url: "https://www.nytravellimo.com/cruise-terminal-transportation-services-in-new-york-with-driver",
  },
  {
    name: "Corporate roadshow transportation",
    url: "https://www.nytravellimo.com/roadshow-transportation-nyc",
  },
] as const;

function supportsWebMCP() {
  if (typeof window === "undefined") return false;

  const modelContext = (document as WebMCPDocument).modelContext;

  return typeof modelContext?.registerTool === "function";
}

export default function WebMCPTools() {
  const enabled = supportsWebMCP();

  useWebMCP({
    name: "get_ny_travel_limo_contact_info",
    description: "Returns NY Travel Limo public contact details and contact page URL.",
    inputSchema: {
      type: "object",
      properties: {},
    },
    execute: () => CONTACT_INFO,
    annotations: {
      readOnlyHint: true,
    },
    enabled,
  });

  useWebMCP({
    name: "get_transportation_service_options",
    description:
      "Returns the public New York private transportation service categories available from NY Travel Limo.",
    inputSchema: {
      type: "object",
      properties: {},
    },
    execute: () => SERVICE_OPTIONS,
    annotations: {
      readOnlyHint: true,
    },
    enabled,
  });

  useWebMCP({
    name: "go_to_contact_us",
    description:
      "Navigates the visitor to the NY Travel Limo contact page to request a transportation quote.",
    inputSchema: {
      type: "object",
      properties: {},
    },
    execute: () => {
      window.location.assign("/contact-us");

      return {
        navigatedTo: "https://www.nytravellimo.com/contact-us",
      };
    },
    enabled,
  });

  return null;
}