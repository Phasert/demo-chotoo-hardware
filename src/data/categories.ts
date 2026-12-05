import type { Category } from "./types";

/** Illustrative departments. Replace with Chotoo Hardware's verified departments. */
export const categories: Category[] = [
  {
    id: "power-tools",
    name: "Power Tools",
    blurb: "Drills, grinders and saws",
    image: "/images/category-power-tools.webp",
    imageAlt: "Cordless drill, angle grinder, circular saw, sander and reciprocating saw on a workbench",
  },
  {
    id: "hand-tools",
    name: "Hand Tools",
    blurb: "Hammers, drivers and wrenches",
    image: "/images/category-hand-tools.webp",
    imageAlt: "Wrenches, hammer, pliers, screwdrivers, tape measure and plane on a pegboard",
  },
  {
    id: "building-materials",
    name: "Building Materials",
    blurb: "Blocks, timber and more",
    image: "/images/category-building-materials.webp",
    imageAlt: "Stacked hollow concrete blocks beside lengths of timber",
  },
  {
    id: "plumbing",
    name: "Plumbing Supplies",
    blurb: "Pipe, fittings and valves",
    image: "/images/category-plumbing.webp",
    imageAlt: "PVC fittings, copper pipe and brass valves",
  },
  {
    id: "electrical",
    name: "Electrical Supplies",
    blurb: "Cable, outlets and breakers",
    image: "/images/category-electrical.webp",
    imageAlt: "Wall outlet, switch, breakers, cable reels, wire connectors and electrical tape",
  },
  {
    id: "paint",
    name: "Paint & Accessories",
    blurb: "Paint, brushes and sundries",
    image: "/images/category-paint.webp",
    imageAlt: "Open paint tins and brushes on a paint-splattered drop cloth",
  },
];

export const categoryById = Object.fromEntries(
  categories.map((category) => [category.id, category]),
) as Record<Category["id"], Category>;
