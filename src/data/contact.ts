import type { BusinessDetails } from "./types";

/**
 * Business details as published on the business's own Facebook page
 * (About / Intro, checked 5 December 2026). Opening hours are not listed there,
 * so `hours` stays null until the business confirms them.
 *
 * phone / whatsapp `value`: international digits, used to build tel: and wa.me links
 * directions `value`: a Google Maps search string
 */
export const business: BusinessDetails = {
  name: "Chotoo & Sons General Hardware Ltd.",
  shortName: "Chotoo & Sons",
  tagline: "For all your building needs",
  location: "Corner Goose Lane and El Socorro Road, San Juan, Trinidad and Tobago",
  hours: null,
  website: "chotoohardware.com",
  source: "facebook.com/profile.php?id=100068734180314",
  channels: [
    { kind: "phone", label: "Call Us", value: "18686751412", display: "(868) 675-1412" },
    { kind: "whatsapp", label: "WhatsApp Us", value: "18687171155", display: "(868) 717-1155" },
    {
      kind: "directions",
      label: "Get Directions",
      value: "Chotoo and Sons General Hardware, Goose Lane and El Socorro Road, San Juan, Trinidad and Tobago",
      display: "Goose Lane & El Socorro Rd, San Juan",
    },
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
