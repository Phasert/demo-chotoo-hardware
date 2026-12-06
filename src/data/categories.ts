import type { Category } from "./types";

/**
 * Departments. Blurbs only name what the catalogue actually shows, so the copy
 * never promises more than the products below. Widen them as products are added.
 */
const departments: Category[] = [
  {
    id: "building-materials",
    name: "Building Materials",
    blurb: "Cement and concrete blocks",
    image: "/images/category-building-materials.webp",
    imageAlt: "Stacked hollow concrete blocks beside lengths of timber",
  },
  {
    id: "doors-finishes",
    name: "Doors & Finishes",
    blurb: "Interior doors and PVC marble boards",
    image: "/images/category-doors.svg",
    imageAlt: "Illustration of a panelled interior door beside a white PVC marble wall board",
  },
  {
    id: "paint",
    name: "Paint",
    blurb: "Latex emulsion by the gallon",
    image: "/images/category-paint.webp",
    imageAlt: "Open paint tins and brushes on a paint-splattered drop cloth",
  },
  {
    id: "plumbing",
    name: "Plumbing",
    blurb: "PVC pipe fittings",
    image: "/images/category-plumbing.webp",
    imageAlt: "PVC fittings, copper pipe and brass valves",
  },
  {
    id: "power-tools",
    name: "Power Tools",
    blurb: "Drills and grinders",
    image: "/images/category-power-tools.webp",
    imageAlt: "Cordless drill, angle grinder, circular saw, sander and reciprocating saw on a workbench",
  },
  {
    id: "hand-tools",
    name: "Hand Tools",
    blurb: "Hammers and screwdrivers",
    image: "/images/category-hand-tools.webp",
    imageAlt: "Wrenches, hammer, pliers, screwdrivers, tape measure and plane on a pegboard",
  },
  {
    id: "electrical",
    name: "Electrical",
    blurb: "Extension cords",
    image: "/images/category-electrical.webp",
    imageAlt: "Wall outlet, switch, breakers, cable reels, wire connectors and electrical tape",
  },
];

/** Display order: what the store promotes most on Facebook comes first. */
export const categoryOrder: Category["id"][] = departments.map((d) => d.id);

export const categories: Category[] = departments;

export const categoryById = Object.fromEntries(
  categories.map((category) => [category.id, category]),
) as Record<Category["id"], Category>;
