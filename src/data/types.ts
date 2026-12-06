/**
 * Content types for the Chotoo & Sons General Hardware demo.
 * Replace the data files in this folder when verified business content is supplied.
 */

export type CategoryId =
  | "building-materials"
  | "doors-finishes"
  | "paint"
  | "plumbing"
  | "power-tools"
  | "hand-tools"
  | "electrical";

export interface Category {
  id: CategoryId;
  name: string;
  /** One short line shown under the category name. */
  blurb: string;
  image: string;
  imageAlt: string;
}

export interface Product {
  id: string;
  name: string;
  categoryId: CategoryId;
  /** Only set when the brand is confirmed for this exact product. */
  brand: string | null;
  /** Only set when the size is known, e.g. "4 × 8 ft". Used on the card and in the WhatsApp message. */
  size: string | null;
  /** Only set when the owner confirms a current price. Otherwise the site says "Ask for current price". */
  price: string | null;
  /** Extra words customers search with ("pvc", "wall panel", "emulsion"). */
  keywords: string[];
  /**
   * How the item reads in "Hi Chotoo & Sons, do you have ___ available?".
   * Defaults to "the {size} {name}".
   */
  askAs?: string;
  description: string;
  /** Short spec-style highlights shown in the details dialog. */
  highlights: string[];
  image: string;
  imageAlt: string;
}

export type ContactKind = "phone" | "whatsapp" | "directions" | "facebook";

export interface ContactChannel {
  kind: ContactKind;
  label: string;
  /** Value used to build the link (digits for phone/WhatsApp, an address for directions, a URL for Facebook). */
  value: string | null;
  /** How the value is shown on the page. */
  display?: string;
}

export interface OpeningHours {
  day: "Monday" | "Tuesday" | "Wednesday" | "Thursday" | "Friday" | "Saturday" | "Sunday";
  /** Shown exactly as written. */
  hours: string;
}

export interface BusinessDetails {
  name: string;
  /** Short name for tight spaces such as the header. */
  shortName: string;
  tagline: string;
  /** Where these details were checked, for the record. */
  source: string;
  location: string | null;
  hours: OpeningHours[];
  channels: ContactChannel[];
}

export interface Promotion {
  id: string;
  title: string;
  detail: string;
  /** Optional product this offer applies to; links the special to its details. */
  productId?: string;
  /** Shown as written, e.g. "$60 per bag". Leave out if the owner prefers "Ask for price". */
  price?: string;
  /** Must be true before the offer is shown. Set only after the owner approves the wording. */
  approved: boolean;
  /** Inclusive dates in Trinidad time, YYYY-MM-DD. */
  validFrom: string;
  validUntil: string;
}
