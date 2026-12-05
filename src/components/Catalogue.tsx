"use client";

import Image from "next/image";
import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
import { ArrowRight, ArrowUpRight, Info } from "lucide-react";
import { categories, categoryById } from "@/data/categories";
import { products } from "@/data/products";
import type { CategoryId, Product } from "@/data/types";
import {
  CATEGORY_EVENT,
  PRODUCT_EVENT,
  type ProductRequest,
} from "@/lib/catalogue-events";
import { ProductDialog } from "./ProductDialog";

type Filter = CategoryId | "all";

const step = (i: number) => ({ "--i": i }) as CSSProperties;

const countByCategory = products.reduce<Record<string, number>>((acc, product) => {
  acc[product.categoryId] = (acc[product.categoryId] ?? 0) + 1;
  return acc;
}, {});

/**
 * Bento placement on large screens (4 columns x 2 rows):
 *   [ 0 ][  1  1  ][ 2 ]
 *   [ 0 ][ 3 ][ 4 ][ 5 ]
 */
const bento = [
  "lg:row-span-2",
  "lg:col-span-2",
  "",
  "",
  "",
  "",
];

function SectionIntro({
  eyebrow,
  title,
  id,
  children,
  focusTarget = false,
}: {
  eyebrow: string;
  title: string;
  id: string;
  children?: ReactNode;
  focusTarget?: boolean;
}) {
  return (
    <div className="reveal max-w-xl">
      <p className="flex items-center gap-2.5 text-xs font-bold uppercase tracking-[0.2em] text-ink-soft">
        <span aria-hidden="true" className="h-[3px] w-6 bg-yellow" />
        {eyebrow}
      </p>
      <h2
        id={id}
        tabIndex={focusTarget ? -1 : undefined}
        data-focus-target={focusTarget ? "" : undefined}
        className="mt-3 font-display text-[clamp(1.9rem,3.6vw,2.75rem)] font-extrabold leading-[1.05] tracking-[-0.025em] focus:outline-none"
      >
        {title}
      </h2>
      {children}
    </div>
  );
}

export function Catalogue() {
  const [filter, setFilter] = useState<Filter>("all");
  const [activeProduct, setActiveProduct] = useState<Product | null>(null);
  const productsRef = useRef<HTMLElement>(null);
  const triggerRef = useRef<HTMLElement | null>(null);
  const allChipRef = useRef<HTMLButtonElement>(null);

  const visible = filter === "all" ? products : products.filter((p) => p.categoryId === filter);
  const filterLabel = filter === "all" ? "All products" : categoryById[filter].name;

  function chooseCategory(id: CategoryId) {
    setFilter(id);
    const section = productsRef.current;
    if (!section) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    section.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
    // Keyboard and screen reader users land on the products heading too.
    section.querySelector<HTMLElement>("[data-focus-target]")?.focus({ preventScroll: true });
  }

  function showAll() {
    setFilter("all");
    // "Show all" unmounts after this click; the "All" chip stays and reads as selected.
    allChipRef.current?.focus();
  }

  function openProduct(product: Product, trigger: HTMLElement) {
    triggerRef.current = trigger;
    setActiveProduct(product);
  }

  function closeProduct() {
    setActiveProduct(null);
    triggerRef.current?.focus();
  }

  // Requests from the hero (department shortcuts, spotlight card).
  const chooseRef = useRef(chooseCategory);
  const openRef = useRef(openProduct);
  useEffect(() => {
    chooseRef.current = chooseCategory;
    openRef.current = openProduct;
  });
  useEffect(() => {
    const onCategory = (event: Event) =>
      chooseRef.current((event as CustomEvent<CategoryId>).detail);
    const onProduct = (event: Event) => {
      const { productId, trigger } = (event as CustomEvent<ProductRequest>).detail;
      const product = products.find((p) => p.id === productId);
      if (product) openRef.current(product, trigger);
    };
    window.addEventListener(CATEGORY_EVENT, onCategory);
    window.addEventListener(PRODUCT_EVENT, onProduct);
    return () => {
      window.removeEventListener(CATEGORY_EVENT, onCategory);
      window.removeEventListener(PRODUCT_EVENT, onProduct);
    };
  }, []);

  return (
    <>
      {/* ---------- Categories ---------- */}
      <section id="categories" aria-labelledby="categories-title" className="on-light bg-white">
        <div className="mx-auto max-w-[1240px] px-5 pb-16 pt-12 md:px-8 md:pb-24">
          <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
            <SectionIntro eyebrow="Departments" title="Shop by Category" id="categories-title" />
            <p className="reveal max-w-md text-ink-soft md:text-right">
              Pick a department to filter the featured products below.
            </p>
          </div>

          <ul className="mt-8 grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-3 lg:grid-cols-4 lg:grid-rows-[230px_230px]">
            {categories.map((category, index) => {
              const large = index === 0;
              return (
                <li key={category.id} className={`reveal flex ${bento[index]}`}>
                  <button
                    type="button"
                    onClick={() => chooseCategory(category.id)}
                    className="group relative isolate flex aspect-square w-full flex-col justify-between overflow-hidden rounded-[6px] bg-charcoal p-3.5 text-left text-cream sm:aspect-[4/3] sm:p-5 lg:aspect-auto"
                  >
                    <Image
                      src={category.image}
                      alt=""
                      fill
                      sizes={
                        large || index === 1
                          ? "(min-width: 1024px) 560px, (min-width: 768px) 33vw, 50vw"
                          : "(min-width: 1024px) 290px, (min-width: 768px) 33vw, 50vw"
                      }
                      className="-z-10 object-cover transition-transform duration-700 ease-out group-hover:scale-[1.06] motion-reduce:transition-none"
                    />
                    <span
                      aria-hidden="true"
                      className="absolute inset-0 -z-10 bg-[linear-gradient(to_top,rgb(10_35_20/0.92)_0%,rgb(10_35_20/0.55)_38%,rgb(10_35_20/0.05)_70%)] transition-opacity duration-500 group-hover:opacity-90"
                    />
                    <span className="flex items-start justify-between">
                      <span className="rounded-sm bg-charcoal/70 px-2 py-1 font-mono text-[11px] font-semibold tracking-wider text-cream/85">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      <span className="rounded-full bg-white/15 px-2.5 py-1 text-[11px] font-semibold text-cream/90 max-sm:hidden">
                        {countByCategory[category.id] ?? 0} featured
                      </span>
                    </span>
                    <span className="flex items-end justify-between gap-3">
                      <span>
                        <span
                          className={`block font-display font-extrabold leading-tight tracking-[-0.01em] ${
                            large ? "text-base sm:text-[1.75rem]" : "text-base sm:text-xl"
                          }`}
                        >
                          {category.name}
                        </span>
                        <span className="mt-1 block text-[13px] leading-snug text-cream/75 max-sm:hidden sm:text-sm">
                          {category.blurb}
                        </span>
                      </span>
                      <span
                        aria-hidden="true"
                        className="grid size-9 shrink-0 place-items-center rounded-full bg-yellow text-charcoal transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:rotate-45 motion-reduce:transition-none max-sm:size-8"
                      >
                        <ArrowUpRight className="size-4 -rotate-45 transition-transform group-hover:rotate-0" />
                      </span>
                    </span>
                  </button>
                </li>
              );
            })}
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
        <div className="mx-auto max-w-[1240px] px-5 py-16 md:px-8 md:py-24">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
            <SectionIntro eyebrow="Catalogue" title="Featured Products" id="products-title" focusTarget>
              <p className="mt-3 text-ink-soft">
                Take a look at how our hardware selection could be showcased online.
              </p>
            </SectionIntro>
            <p className="reveal inline-flex items-center gap-2 self-start rounded-full border border-line bg-white px-3.5 py-2 text-[13px] text-ink-soft lg:self-auto">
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
              const count = id === "all" ? products.length : (countByCategory[id] ?? 0);
              return (
                <button
                  key={id}
                  ref={id === "all" ? allChipRef : undefined}
                  type="button"
                  aria-pressed={selected}
                  onClick={() => setFilter(id)}
                  className={`inline-flex min-h-10 shrink-0 items-center gap-2 whitespace-nowrap rounded-full border pl-4 pr-2 text-sm font-semibold transition-colors duration-200 ${
                    selected
                      ? "border-charcoal bg-charcoal text-cream"
                      : "border-line bg-white text-steel hover:border-charcoal/50"
                  }`}
                >
                  {id === "all" ? "All" : categoryById[id].name}
                  <span
                    className={`grid min-w-6 place-items-center rounded-full px-1.5 text-[11px] font-bold leading-6 ${
                      selected ? "bg-yellow text-charcoal" : "bg-mist text-ink-soft"
                    }`}
                  >
                    {count}
                  </span>
                </button>
              );
            })}
          </div>

          <p aria-live="polite" className="mt-5 text-sm text-ink-soft">
            Showing {visible.length} {visible.length === 1 ? "product" : "products"}
            {filter === "all" ? "" : ` in ${filterLabel}`}
          </p>

          {/* Keyed by filter so cards replay a short staggered entrance on each change. */}
          <ul key={filter} className="mt-4 grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-4">
            {visible.map((product, index) => (
              <li key={product.id} className="card-in flex" style={step(index)}>
                <article className="group flex w-full flex-col overflow-hidden rounded-[6px] border border-line bg-white transition-[border-color,box-shadow,transform] duration-300 hover:-translate-y-1 hover:border-charcoal/25 hover:shadow-[0_22px_40px_-24px_rgb(18_52_31/0.55)] motion-reduce:transition-none motion-reduce:hover:translate-y-0">
                  <div className="relative aspect-square overflow-hidden bg-[#e4e7ea]">
                    <Image
                      src={product.image}
                      alt={product.imageAlt}
                      fill
                      sizes="(min-width: 1024px) 290px, 50vw"
                      className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.05] motion-reduce:transition-none"
                    />
                    <span className="absolute left-2.5 top-2.5 rounded-full bg-white/90 px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.12em] text-steel shadow-sm sm:left-3 sm:top-3 sm:text-[11px]">
                      {categoryById[product.categoryId].name}
                    </span>
                  </div>
                  <div className="flex flex-1 flex-col p-3.5 sm:p-5">
                    <h3 className="text-[15px] font-bold leading-snug sm:text-[17px]">{product.name}</h3>
                    {product.brand ? (
                      <p className="mt-1 text-sm text-ink-soft">{product.brand}</p>
                    ) : null}
                    <div className="mt-auto pt-4 sm:pt-5">
                      <button
                        type="button"
                        onClick={(event) => openProduct(product, event.currentTarget)}
                        className="group/btn inline-flex min-h-11 w-full items-center justify-center gap-1.5 rounded-sm border border-charcoal/80 text-sm font-semibold text-charcoal transition-colors hover:bg-charcoal hover:text-cream"
                        aria-label={`View details: ${product.name}`}
                      >
                        View Details
                        <ArrowRight
                          aria-hidden="true"
                          className="size-3.5 transition-transform group-hover/btn:translate-x-0.5 max-sm:hidden"
                        />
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
