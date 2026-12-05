/**
 * Content types for the Chotoo & Sons General Hardware demo.
 * Replace the data files in this folder when verified business content is supplied.
 */

export type CategoryId =
  | "power-tools"
  | "hand-tools"
  | "building-materials"
  | "plumbing"
  | "electrical"
  | "paint";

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
  description: string;
  /** Short spec-style highlights shown in the details dialog. */
  highlights: string[];
  image: string;
  imageAlt: string;
}

export interface Brand {
  id: string;
  name: string;
  logo: string;
  /** Intrinsic logo dimensions, used to reserve space and avoid layout shift. */
  width: number;
  height: number;
}

export interface BrandShowcase {
  /** Set to true only once the retailer confirms it carries every listed brand. */
  verified: boolean;
  brands: Brand[];
}

export type ContactKind = "phone" | "whatsapp" | "directions";

export interface ContactChannel {
  kind: ContactKind;
  label: string;
  /** Verified value used to build the link (digits for phone/WhatsApp, a maps query for directions). */
  value: string | null;
  /** How the value is shown on the page. */
  display?: string;
}

export interface BusinessDetails {
  name: string;
  /** Short name for tight spaces such as the header. */
  shortName: string;
  tagline: string;
  website: string | null;
  /** Where these details were checked, for the record. */
  source: string;
  location: string | null;
  hours: string | null;
  channels: ContactChannel[];
}
