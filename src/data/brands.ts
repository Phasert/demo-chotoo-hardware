import type { BrandShowcase } from "./types";

/**
 * Example supplier marks for the demo. These are NOT verified Chotoo Hardware
 * suppliers. Swap in the confirmed list (and set `verified: true`) when supplied.
 * Logo sources are listed in README.md. Marks belong to their respective owners.
 */
export const brandShowcase: BrandShowcase = {
  verified: false,
  brands: [
    { id: "dewalt", name: "DeWalt", logo: "/brands/dewalt.webp", width: 520, height: 186 },
    { id: "stanley", name: "Stanley", logo: "/brands/stanley.webp", width: 453, height: 220 },
    { id: "bosch", name: "Bosch", logo: "/brands/bosch.webp", width: 520, height: 119 },
    { id: "makita", name: "Makita", logo: "/brands/makita.webp", width: 520, height: 183 },
    { id: "milwaukee", name: "Milwaukee", logo: "/brands/milwaukee.webp", width: 451, height: 220 },
    { id: "metabo", name: "Metabo", logo: "/brands/metabo.webp", width: 520, height: 112 },
  ],
};
