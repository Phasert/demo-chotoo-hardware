import type { Category } from "./types";

/** Illustrative departments. Ordered to lead with building materials. Replace with the store's verified departments. */
const departments: Category[] = [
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

/** Display order: building materials first, matching the store's own promotions. */
export const categoryOrder: Category["id"][] = [
  "building-materials",
  "paint",
  "plumbing",
  "power-tools",
  "hand-tools",
  "electrical",
];

export const categories: Category[] = categoryOrder.map(
  (id) => departments.find((category) => category.id === id)!,
);

export const categoryById = Object.fromEntries(
  categories.map((category) => [category.id, category]),
) as Record<Category["id"], Category>;
