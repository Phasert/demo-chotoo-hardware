"use client";

import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { categories, categoryById } from "@/data/categories";
import { products } from "@/data/products";
import { requestCategory, requestProduct } from "@/lib/catalogue-events";

/** Department shortcuts: filter the catalogue and jump to it. */
export function DepartmentShortcuts() {
  return (
    <ul className="flex flex-wrap gap-2" aria-label="Jump to a department">
      {categories.map((category) => (
        <li key={category.id}>
          <button
            type="button"
            onClick={() => requestCategory(category.id)}
            className="min-h-9 rounded-full border border-white/15 px-3.5 text-[13px] font-medium text-on-dark-soft transition-colors hover:border-yellow hover:text-cream"
          >
            {category.name}
          </button>
        </li>
      ))}
    </ul>
  );
}

// Building materials lead: cement and blocks feature most in the store's own promotions.
const spotlight = products.find((p) => p.id === "concrete-blocks") ?? products[0];

/** Floating card over the hero photo that opens the featured product. */
export function SpotlightCard() {
  const category = categoryById[spotlight.categoryId];
  return (
    <button
      type="button"
      onClick={(event) => requestProduct({ productId: spotlight.id, trigger: event.currentTarget })}
      aria-label={`View details: ${spotlight.name}`}
      className="spotlight group flex w-[min(100%,370px)] items-center gap-3.5 rounded-[6px] bg-white p-2.5 pr-4 text-left text-charcoal shadow-[0_18px_40px_-18px_rgb(0_0_0/0.55)] ring-1 ring-black/5 transition-transform duration-300 hover:-translate-y-0.5 motion-reduce:transition-none"
    >
      <span className="relative size-16 shrink-0 overflow-hidden rounded-[4px] bg-[#e4e7ea]">
        <Image src={spotlight.image} alt="" fill sizes="64px" className="object-cover" />
      </span>
      <span className="min-w-0 flex-1">
        <span className="flex items-center gap-1.5 whitespace-nowrap text-[11px] font-bold uppercase tracking-[0.14em] text-ink-soft">
          <span aria-hidden="true" className="size-1.5 rounded-full bg-leaf" />
          Spotlight<span className="max-[400px]:hidden"> · {category.name}</span>
        </span>
        <span className="mt-1 block truncate text-[15px] font-bold">{spotlight.name}</span>
      </span>
      <span
        aria-hidden="true"
        className="grid size-9 shrink-0 place-items-center rounded-full bg-yellow text-charcoal transition-transform duration-300 group-hover:translate-x-0.5"
      >
        <ArrowRight className="size-4" />
      </span>
    </button>
  );
}
