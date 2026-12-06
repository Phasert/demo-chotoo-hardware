import type { BusinessDetails, ContactKind } from "./types";

/**
 * Business details from the business's own Facebook page (About / Intro, checked
 * 5 December 2026). Opening hours were supplied for this concept and should be
 * confirmed with the owner, including public holidays.
 *
 * phone / whatsapp `value`: international digits, used to build tel: and wa.me links
 * directions `value`: the address used for a Google Maps directions link
 * facebook `value`: the page URL
 */
export const business: BusinessDetails = {
  name: "Chotoo & Sons",
  shortName: "Chotoo & Sons",
  tagline: "For all your building needs",
  location: "Corner Goose Lane and El Socorro Road, San Juan, Trinidad and Tobago",
  hours: [
    { day: "Monday", hours: "7:30 am – 5:00 pm" },
    { day: "Tuesday", hours: "9:00 am – 5:00 pm" },
    { day: "Wednesday", hours: "7:30 am – 5:00 pm" },
    { day: "Thursday", hours: "7:30 am – 5:00 pm" },
    { day: "Friday", hours: "7:30 am – 5:00 pm" },
    { day: "Saturday", hours: "7:30 am – 4:00 pm" },
    { day: "Sunday", hours: "7:30 am – noon" },
  ],
  source: "facebook.com/profile.php?id=100068734180314",
  channels: [
    { kind: "phone", label: "Call Us", value: "18686751412", display: "(868) 675-1412" },
    { kind: "whatsapp", label: "WhatsApp Us", value: "18687171155", display: "(868) 717-1155" },
    {
      kind: "directions",
      label: "Get Directions",
      value: "Chotoo and Sons General Hardware, Goose Lane and El Socorro Road, San Juan, Trinidad and Tobago",
      display: "Corner Goose Lane & El Socorro Rd",
    },
    {
      kind: "facebook",
      label: "Facebook",
      value: "https://www.facebook.com/profile.php?id=100068734180314",
      display: "Photos, news and offers",
    },
  ],
};

export function channelHref(kind: ContactKind, value: string) {
  switch (kind) {
    case "phone":
      return `tel:+${value.replace(/\D/g, "")}`;
    case "whatsapp":
      return `https://wa.me/${value.replace(/\D/g, "")}`;
    case "directions":
      return `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(value)}`;
    case "facebook":
      return value;
  }
}

export const channelByKind = Object.fromEntries(
  business.channels.map((channel) => [channel.kind, channel]),
) as Record<ContactKind, BusinessDetails["channels"][number]>;

export const primaryContact = channelByKind.phone;

export const navLinks = [
  { href: "#home", label: "Home" },
  { href: "#categories", label: "Departments" },
  { href: "#products", label: "Products" },
  { href: "#quote", label: "Quote" },
  { href: "#contact", label: "Contact" },
] as const;
