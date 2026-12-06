/**
 * Brands seen in the store's own Facebook posts (TCL and Rockhard cement,
 * Supreme latex emulsion). Shown as styled text until the real logo files arrive.
 * `style` picks the text treatment in BrandStrip; `hover` is the colour on hover.
 */
export interface TextBrand {
  id: string;
  name: string;
  style: "block" | "condensed" | "script";
  hover: string;
}

export const brands: TextBrand[] = [
  { id: "tcl", name: "TCL", style: "block", hover: "#5aa9ff" },
  { id: "rockhard", name: "Rockhard", style: "condensed", hover: "#f7c331" },
  { id: "supreme", name: "Supreme", style: "script", hover: "#f5c542" },
];
