import { categoryOrder } from "./categories";
import type { Product } from "./types";

/**
 * Illustrative product examples. They show how inventory could be presented;
 * they are not a statement of current stock. No prices are shown by design.
 */
const items: Product[] = [
  {
    id: "cordless-drill",
    name: "Cordless Drill / Driver",
    categoryId: "power-tools",
    brand: null,
    description:
      "A compact battery drill/driver for drilling and fastening into timber, metal and masonry with the right bit. A practical first power tool for homeowners and a daily workhorse on site.",
    highlights: ["Keyless chuck", "Variable speed trigger", "Forward and reverse"],
    image: "/images/product-cordless-drill.webp",
    imageAlt: "Yellow and black cordless drill with battery pack",
  },
  {
    id: "angle-grinder",
    name: "Angle Grinder",
    categoryId: "power-tools",
    brand: null,
    description:
      "A handheld grinder for cutting, grinding and finishing metal, tile and masonry. Swap discs to move from rough cuts to clean edges.",
    highlights: ["Side handle", "Disc guard", "Accepts cutting and grinding discs"],
    image: "/images/product-angle-grinder.webp",
    imageAlt: "Teal corded angle grinder with side handle and disc guard",
  },
  {
    id: "claw-hammer",
    name: "Claw Hammer",
    categoryId: "hand-tools",
    brand: null,
    description:
      "A balanced claw hammer for framing, general carpentry and pulling nails. A rubber grip helps reduce slip and fatigue on longer jobs.",
    highlights: ["Curved claw", "Cushioned grip", "Steel head and shaft"],
    image: "/images/product-claw-hammer.webp",
    imageAlt: "Steel claw hammer with a black rubber grip",
  },
  {
    id: "screwdriver-set",
    name: "Screwdriver Set",
    categoryId: "hand-tools",
    brand: null,
    description:
      "A set of flat and Phillips screwdrivers in common sizes for assembly, repairs and electrical work around the home or workshop.",
    highlights: ["Flat and Phillips tips", "Multiple sizes", "Comfort handles"],
    image: "/images/product-screwdriver-set.webp",
    imageAlt: "Four screwdrivers, Phillips and flat, with red and black handles",
  },
  {
    id: "concrete-blocks",
    name: "Concrete Blocks",
    categoryId: "building-materials",
    brand: null,
    description:
      "Hollow concrete blocks for walls, boundary fences and extensions. Sizes and quantities depend on the job and the wall design.",
    highlights: ["Hollow-core design", "For walls and boundary fences", "Sold by quantity"],
    image: "/images/product-concrete-blocks.webp",
    imageAlt: "Two stacked grey hollow concrete blocks",
  },
  {
    id: "pvc-fittings",
    name: "PVC Pipe Fittings",
    categoryId: "plumbing",
    brand: null,
    description:
      "Elbows and tees for joining PVC pipe on water supply and drainage runs. Match the fitting size to the pipe diameter.",
    highlights: ["Elbows and tees", "Solvent-weld joints", "Multiple diameters"],
    image: "/images/product-pvc-fittings.webp",
    imageAlt: "Grey PVC elbow and tee fittings in two sizes",
  },
  {
    id: "extension-cord",
    name: "Electrical Extension Cord",
    categoryId: "electrical",
    brand: null,
    description:
      "A heavy-duty extension cord for running tools and equipment away from the nearest outlet. Check the rating against the tool before use.",
    highlights: ["Heavy-duty outer jacket", "Grounded plug and socket", "Coils for storage"],
    image: "/images/product-extension-cord.webp",
    imageAlt: "Coiled orange and black extension cord with plug and socket ends",
  },
  {
    id: "paint-pail",
    name: "Paint Pail",
    categoryId: "paint",
    brand: null,
    description:
      "A sealed pail of interior or exterior paint for walls and trim. Choose colour, finish and coverage to suit the surface and the job.",
    highlights: ["Interior or exterior formulas", "Resealable lid", "Pairs with rollers and brushes"],
    image: "/images/product-paint-pail.webp",
    imageAlt: "White paint pail with a yellow label and metal handle",
  },
];

/** Grouped in department display order (stable within a department). */
export const products: Product[] = [...items].sort(
  (a, b) => categoryOrder.indexOf(a.categoryId) - categoryOrder.indexOf(b.categoryId),
);
