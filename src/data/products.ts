import type { Product } from "./types";

/**
 * Catalogue items, in display order. The first three are items the store has
 * promoted on its own Facebook page; the rest are core hardware examples.
 *
 * Prices stay null until the owner confirms them: the site then shows
 * "Ask for current price". Photos marked as illustrations are not the store's stock.
 */
export const products: Product[] = [
  {
    id: "pvc-marble-board",
    name: "PVC UV Marble Board",
    categoryId: "doors-finishes",
    brand: null,
    size: "4 × 8 ft",
    price: null,
    keywords: ["marble", "marble board", "marble sheet", "pvc", "uv", "wall panel", "wall board", "4x8", "4 x 8", "sheet"],
    description:
      "A glossy PVC wall board with a marble look, for feature walls, bathrooms, kitchens and shop fronts. Lighter and quicker to put up than stone or tile, and wipes clean.",
    highlights: ["4 × 8 ft sheet", "UV-coated gloss marble finish", "Ask about thickness and patterns in stock"],
    image: "/images/product-pvc-marble-board.svg",
    imageAlt: "Illustration of a white PVC wall board with grey and gold marble veining",
  },
  {
    id: "interior-doors",
    name: "Interior Doors",
    categoryId: "doors-finishes",
    brand: null,
    size: null,
    price: null,
    keywords: ["door", "doors", "interior door", "bedroom door", "bathroom door", "panel door", "slab"],
    askAs: "interior doors",
    description:
      "Panel doors for bedrooms, bathrooms and closets. Send the opening size and style you need and the team will tell you what is in stock.",
    highlights: ["Panelled interior styles", "Ask about sizes and finishes", "Hinges and locksets available separately"],
    image: "/images/product-door.svg",
    imageAlt: "Illustration of a white six-panel interior door with a silver handle",
  },
  {
    id: "kaleidoscope-latex-emulsion",
    name: "Kaleidoscope Supreme Latex Emulsion",
    categoryId: "paint",
    brand: "Kaleidoscope",
    size: "1 gallon",
    price: null,
    keywords: ["paint", "emulsion", "latex", "supreme", "wall paint", "interior paint", "exterior paint", "gallon"],
    description:
      "Kaleidoscope Supreme latex emulsion for walls and ceilings, sold by the gallon. Ask in store for colours and coverage for your job.",
    highlights: ["Water-based latex emulsion", "Sold by the gallon", "Ask about colours in stock"],
    image: "/images/product-paint-pail.webp",
    imageAlt: "White paint pail with a yellow label and metal handle (illustrative, not the Kaleidoscope can)",
  },
  {
    id: "cement",
    name: "Cement",
    categoryId: "building-materials",
    brand: "TCL · Rockhard",
    size: null,
    price: null,
    keywords: ["cement", "tcl", "rockhard", "eco", "bag", "mortar", "concrete", "building"],
    askAs: "TCL or Rockhard cement",
    description:
      "Bagged cement for mortar, concrete and plastering. The store has promoted both TCL and Rockhard cement on its Facebook page; ask which is in stock today.",
    highlights: ["TCL and Rockhard brands", "For mortar, concrete and plaster", "Ask about bulk quantities"],
    image: "/images/product-cement.svg",
    imageAlt: "Illustration of a plain grey cement bag with an orange band",
  },
  {
    id: "concrete-blocks",
    name: "Concrete Blocks",
    categoryId: "building-materials",
    brand: null,
    size: null,
    price: null,
    keywords: ["block", "blocks", "concrete", "hollow block", "wall", "masonry", "building"],
    askAs: "concrete blocks",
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
    size: null,
    price: null,
    keywords: ["pvc", "pipe", "fitting", "elbow", "tee", "plumbing", "drain", "water line"],
    askAs: "PVC pipe fittings",
    description:
      "Elbows and tees for joining PVC pipe on water supply and drainage runs. Match the fitting size to the pipe diameter.",
    highlights: ["Elbows and tees", "Solvent-weld joints", "Multiple diameters"],
    image: "/images/product-pvc-fittings.webp",
    imageAlt: "Grey PVC elbow and tee fittings in two sizes",
  },
  {
    id: "cordless-drill",
    name: "Cordless Drill / Driver",
    categoryId: "power-tools",
    brand: null,
    size: null,
    price: null,
    keywords: ["drill", "driver", "cordless", "battery", "power tool"],
    askAs: "a cordless drill / driver",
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
    size: null,
    price: null,
    keywords: ["grinder", "cutting", "disc", "power tool", "metal"],
    askAs: "an angle grinder",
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
    size: null,
    price: null,
    keywords: ["hammer", "nail", "carpentry", "hand tool"],
    askAs: "a claw hammer",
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
    size: null,
    price: null,
    keywords: ["screwdriver", "phillips", "flat", "hand tool", "set"],
    askAs: "a screwdriver set",
    description:
      "A set of flat and Phillips screwdrivers in common sizes for assembly, repairs and electrical work around the home or workshop.",
    highlights: ["Flat and Phillips tips", "Multiple sizes", "Comfort handles"],
    image: "/images/product-screwdriver-set.webp",
    imageAlt: "Four screwdrivers, Phillips and flat, with red and black handles",
  },
  {
    id: "extension-cord",
    name: "Electrical Extension Cord",
    categoryId: "electrical",
    brand: null,
    size: null,
    price: null,
    keywords: ["extension", "cord", "cable", "plug", "electrical", "wire"],
    askAs: "an electrical extension cord",
    description:
      "A heavy-duty extension cord for running tools and equipment away from the nearest outlet. Check the rating against the tool before use.",
    highlights: ["Heavy-duty outer jacket", "Grounded plug and socket", "Coils for storage"],
    image: "/images/product-extension-cord.webp",
    imageAlt: "Coiled orange and black extension cord with plug and socket ends",
  },
];

export const productById = Object.fromEntries(products.map((p) => [p.id, p])) as Record<string, Product>;
