"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import { ArrowUpRight, Info } from "lucide-react";
import { categories, categoryById } from "@/data/categories";
import { products } from "@/data/products";
import type { CategoryId, Product } from "@/data/types";
import { ProductDialog } from "./ProductDialog";

type Filter = CategoryId | "all";

export function Catalogue() {
  const [filter, setFilter] = useState<Filter>("all");
  const [activeProduct, setActiveProduct] = useState<Product | null>(null);
  const productsRef = useRef<HTMLElement>(null);
  const triggerRef = useRef<HTMLButtonElement | null>(null);
  const allChipRef = useRef<HTMLButtonElement>(null);

  const visible = filter === "all" ? products : products.filter((p) => p.categoryId === filter);
  const filterLabel = filter === "all" ? "All products" : categoryById[filter].name;

  function chooseCategory(id: CategoryId) {
    setFilter(id);
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    productsRef.current?.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
    // Move focus to the products heading so keyboard and screen reader users land there too.
    productsRef.current?.querySelector<HTMLElement>("[data-focus-target]")?.focus({ preventScroll: true });
  }

  function showAll() {
    setFilter("all");
    // The "Show all" control unmounts after this click; move focus to the "All"
    // filter chip, which remains in place and now reads as selected.
    allChipRef.current?.focus();
  }

  function openProduct(product: Product, trigger: HTMLButtonElement) {
    triggerRef.current = trigger;
    setActiveProduct(product);
  }

  function closeProduct() {
    setActiveProduct(null);
    triggerRef.current?.focus();
  }

  return (
    <>
      {/* ---------- Categories ---------- */}
      <section id="categories" aria-labelledby="categories-title" className="on-light bg-white">
        <div className="mx-auto max-w-[1240px] px-5 pb-16 pt-12 md:px-8 md:pb-20">
          <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-ink-soft">Departments</p>
              <h2
                id="categories-title"
                className="mt-2 font-display text-[clamp(1.9rem,3.6vw,2.6rem)] font-extrabold tracking-[-0.02em]"
              >
                Shop by Category
              </h2>
            </div>
            <p className="max-w-md text-ink-soft md:text-right">
              Choose a department to see matching products below.
            </p>
          </div>

          <ul className="mt-8 grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-3 lg:grid-cols-6">
            {categories.map((category) => (
              <li key={category.id} className="flex">
                <button
                  type="button"
                  onClick={() => chooseCategory(category.id)}
                  className="group flex w-full flex-col overflow-hidden rounded-[4px] border border-line bg-white text-left transition-[border-color,box-shadow] hover:border-charcoal/40 hover:shadow-[0_10px_24px_-14px_rgb(32_37_43/0.45)]"
                >
                  <span className="relative block aspect-[5/4] overflow-hidden bg-mist lg:aspect-square">
                    <Image
                      src={category.image}
                      alt=""
                      fill
                      sizes="(min-width: 1024px) 200px, (min-width: 768px) 33vw, 50vw"
                      className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.045] motion-reduce:transition-none"
                    />
                  </span>
                  <span className="flex flex-1 items-start justify-between gap-2 px-3.5 py-3">
                    <span>
                      <span className="block text-[15px] font-bold leading-snug">{category.name}</span>
                      <span className="mt-0.5 block text-[13px] leading-snug text-ink-soft">
                        {category.blurb}
                      </span>
                    </span>
                    <ArrowUpRight
                      aria-hidden="true"
                      className="mt-0.5 size-4 shrink-0 text-ink-soft transition-colors group-hover:text-charcoal"
                    />
                  </span>
                </button>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ---------- Featured products ---------- */}
      <section
        id="products"
        ref={productsRef}
        aria-labelledby="products-title"
        className="on-light border-t border-line bg-mist"
      >
        <div className="mx-auto max-w-[1240px] px-5 py-16 md:px-8 md:py-20">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-xl">
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-ink-soft">Catalogue</p>
              <h2
                id="products-title"
                tabIndex={-1}
                data-focus-target
                className="mt-2 font-display text-[clamp(1.9rem,3.6vw,2.6rem)] font-extrabold tracking-[-0.02em] focus:outline-none"
              >
                Featured Products
              </h2>
              <p className="mt-3 text-ink-soft">
                Take a look at how our hardware selection could be showcased online.
              </p>
            </div>
            <p className="inline-flex items-center gap-2 self-start rounded-sm border border-line bg-white px-3 py-2 text-[13px] text-ink-soft lg:self-auto">
              <Info aria-hidden="true" className="size-4 shrink-0" />
              Illustrative selection, not live stock
            </p>
          </div>

          <div
            role="group"
            aria-label="Filter products by category"
            className="-mx-5 mt-8 flex gap-2 overflow-x-auto px-5 pb-1 [scrollbar-width:none] md:mx-0 md:flex-wrap md:px-0"
          >
            {(["all", ...categories.map((c) => c.id)] as Filter[]).map((id) => {
              const selected = filter === id;
              return (
                <button
                  key={id}
                  ref={id === "all" ? allChipRef : undefined}
                  type="button"
                  aria-pressed={selected}
                  onClick={() => setFilter(id)}
                  className={`min-h-10 shrink-0 whitespace-nowrap rounded-full border px-4 text-sm font-semibold transition-colors ${
                    selected
                      ? "border-charcoal bg-charcoal text-cream"
                      : "border-line bg-white text-steel hover:border-charcoal/50"
                  }`}
                >
                  {id === "all" ? "All" : categoryById[id].name}
                </button>
              );
            })}
          </div>

          <p aria-live="polite" className="mt-5 text-sm text-ink-soft">
            Showing {visible.length} {visible.length === 1 ? "product" : "products"}
            {filter === "all" ? "" : ` in ${filterLabel}`}
          </p>

          <ul className="mt-4 grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-4">
            {visible.map((product) => (
              <li key={product.id} className="flex">
                <article className="group flex w-full flex-col overflow-hidden rounded-[4px] border border-line bg-white transition-[border-color,box-shadow,transform] duration-300 hover:-translate-y-0.5 hover:border-charcoal/30 hover:shadow-[0_16px_32px_-20px_rgb(32_37_43/0.5)] motion-reduce:transition-none motion-reduce:hover:translate-y-0">
                  <div className="relative aspect-square overflow-hidden bg-[#e4e7ea]">
                    <Image
                      src={product.image}
                      alt={product.imageAlt}
                      fill
                      sizes="(min-width: 1024px) 290px, 50vw"
                      className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.035] motion-reduce:transition-none"
                    />
                  </div>
                  <div className="flex flex-1 flex-col p-3.5 sm:p-5">
                    <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-ink-soft sm:text-xs">
                      {categoryById[product.categoryId].name}
                    </p>
                    <h3 className="mt-1.5 text-[15px] font-bold leading-snug sm:text-[17px]">
                      {product.name}
                    </h3>
                    {product.brand ? (
                      <p className="mt-1 text-sm text-ink-soft">{product.brand}</p>
                    ) : null}
                    <div className="mt-auto pt-4 sm:pt-5">
                      <button
                        type="button"
                        onClick={(event) => openProduct(product, event.currentTarget)}
                        className="inline-flex min-h-11 w-full items-center justify-center rounded-sm border border-charcoal/80 text-sm font-semibold text-charcoal transition-colors hover:bg-charcoal hover:text-cream"
                        aria-label={`View details: ${product.name}`}
                      >
                        View Details
                      </button>
                    </div>
                  </div>
                </article>
              </li>
            ))}
          </ul>

          {filter !== "all" ? (
            <div className="mt-8 text-center">
              <button
                type="button"
                onClick={showAll}
                className="min-h-11 rounded-sm px-4 text-sm font-semibold text-charcoal underline decoration-yellow decoration-2 underline-offset-4 hover:decoration-charcoal"
              >
                Show all {products.length} products
              </button>
            </div>
          ) : null}
        </div>
      </section>

      <ProductDialog product={activeProduct} onClose={closeProduct} />
    </>
  );
}
