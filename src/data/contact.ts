import type { BusinessDetails } from "./types";

/**
 * Business details are intentionally empty: none have been verified.
 * Fill in `value`, `location` and `hours` once Chotoo Hardware supplies them;
 * the contact section and header button switch to live links automatically.
 *
 * phone / whatsapp: international digits, e.g. "18681234567"
 * directions: a street address or Google Maps search string
 */
export const business: BusinessDetails = {
  name: "Chotoo Hardware",
  location: null,
  hours: null,
  channels: [
    { kind: "phone", label: "Call Us", value: null },
    { kind: "whatsapp", label: "WhatsApp Us", value: null },
    { kind: "directions", label: "Get Directions", value: null },
  ],
};

export function channelHref(kind: BusinessDetails["channels"][number]["kind"], value: string) {
  switch (kind) {
    case "phone":
      return `tel:+${value.replace(/\D/g, "")}`;
    case "whatsapp":
      return `https://wa.me/${value.replace(/\D/g, "")}`;
    case "directions":
      return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(value)}`;
  }
}

export const primaryContact = business.channels.find((channel) => channel.value !== null) ?? null;

export const navLinks = [
  { href: "#home", label: "Home" },
  { href: "#categories", label: "Categories" },
  { href: "#products", label: "Products" },
  { href: "#brands", label: "Brands" },
  { href: "#contact", label: "Contact" },
] as const;
