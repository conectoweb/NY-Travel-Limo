import { fleetOptions } from "@/lib/site-content";
import { reservationUrl } from "@/lib/site-links";

export type NavigationSubItem = {
  label: string;
  href: string;
};

export type NavigationItem = {
  label: string;
  href: string;
  emphasized?: boolean;
  menu?: NavigationSubItem[];
};

const servicesMenu: NavigationSubItem[] = [
  {
    label: "Airport Transportation",
    href: "/airport-transportation-services-in-nyc-with-professional-chauffeurs",
  },
  {
    label: "Sprinter Van Rental with Driver",
    href: "/sprinter-van-rental-with-driver-new-york-nyc",
  },
  {
    label: "Corporate Transportation",
    href: "/corporate-transportation-service-with-driver-in-new-york",
  },
  {
    label: "Group Transportation",
    href: "/group-transportation-in-new-york-near-me",
  },
  {
    label: "Hourly Transportation",
    href: "/transportation-by-hours-in-new-york",
  },
  {
    label: "Point-to-Point Transportation",
    href: "/point-to-point-transportation-service-in-new-york",
  },
  {
    label: "MetLife Stadium Transportation",
    href: "/metlife-stadium-transportation-from-nyc",
  },
];

const fleetMenu: NavigationSubItem[] = fleetOptions.map((vehicle) => ({
  label: vehicle.title,
  href: vehicle.href,
}));

export const primaryNavigation: NavigationItem[] = [
  { label: "Home", href: "/" },
  { label: "Services", href: "/services", menu: servicesMenu },
  { label: "Fleet", href: "/fleet", menu: fleetMenu },
  { label: "Rates", href: "/rates" },
  { label: "Contact Us", href: "/contact-us" },
  { label: "Blog", href: "/blog" },
];

export const mobileNavigation: NavigationItem[] = [
  ...primaryNavigation,
  { label: "Reservation Now", href: reservationUrl, emphasized: true },
];
