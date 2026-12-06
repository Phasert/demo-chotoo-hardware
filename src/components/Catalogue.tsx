"use client";

import Image from "next/image";
import {
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  type CSSProperties,
  type PointerEvent as ReactPointerEvent,
} from "react";
import {
  ArrowUpRight,
  BrickWall,
  DoorOpen,
  Drill,
  Droplets,
  Hammer,
  Info,
  MessageCircle,
  PaintRoller,
  PlugZap,
  RotateCcw,
  Search,
  X,
  type LucideIcon,
} from "lucide-react";
import { categories, categoryById } from "@/data/categories";
import { products } from "@/data/products";
import type { CategoryId, Product } from "@/data/types";
import { PRODUCT_EVENT, SEARCH_EVENT, type ProductRequest } from "@/lib/catalogue-events";
import { matchesQuery } from "@/lib/search";
import { productMessage, whatsappLink } from "@/lib/whatsapp";
import { ListControl } from "./ListControl";
import { ProductDialog } from "./ProductDialog";
import { HazardDivider, SectionHeading, btn } from "./ui";

type Filter = CategoryId | "all";

const step = (i: number) => ({ "--i": i }) as CSSProperties;
const isSvg = (src: string) => src.endsWith(".svg");

const icons: Record<CategoryId, LucideIcon> = {
  "building-materials": BrickWall,
  "doors-finishes": DoorOpen,
  paint: PaintRoller,
  plumbing: Droplets,
  "power-tools": Drill,
  "hand-tools": Hammer,
  electrical: PlugZap,
};

/**
 * Mixed-size department grid.
 * Phones (2 columns):   [ 0  0 ] [1][2] [3][4] [5][6]
 * md and up (4 x 3):    [ 0  0 ][ 1  1 ]
 *                       [ 0  0 ][2 ][3 ]
 *                       [4 ][5 ][ 6  6 ]
 */
const tileLayout = [
  "col-span-2 h-40 md:row-span-2 md:h-auto",
  "h-28 md:col-span-2 md:h-auto",
  "h-28 md:h-auto",
  "h-28 md:h-auto",
  "h-28 md:h-auto",
  "h-28 md:h-auto",
  "h-28 md:col-span-2 md:h-auto",
];

let tiltQuery: MediaQueryList | null = null;
function canTilt() {
  tiltQuery ??= window.matchMedia("(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)");
  return tiltQuery.matches;
}

export function Catalogue() {
  const [filter, setFilter] = useState<Filter>("all");
  const [query, setQuery] = useState("");
  const [activeProduct, setActiveProduct] = useState<Product | null>(null);
  const productsRef = useRef<HTMLElement>(null);
  const triggerRef = useRef<HTMLElement | null>(null);
  const searchRef = useRef<HTMLInputElement>(null);
  const tabsRef = useRef<HTMLDivElement>(null);
  const highlightRef = useRef<HTMLSpanElement>(null);

  const trimmed = query.trim();
  const matching = trimmed ? products.filter((p) => matchesQuery(p, trimmed)) : products;
  const visible = filter === "all" ? matching : matching.filter((p) => p.categoryId === filter);
  const narrowed = trimmed !== "" || filter !== "all";

  const countFor = (id: Filter) =>
    id === "all" ? matching.length : matching.filter((p) => p.categoryId === id).length;

  // Sliding highlight behind the selected filter tab.
  useLayoutEffect(() => {
    const tabs = tabsRef.current;
    const highlight = highlightRef.current;
    if (!tabs || !highlight) return;
    const place = () => {
      const selected = tabs.querySelector<HTMLElement>('[aria-pressed="true"]');
      if (!selected) return;
      highlight.style.width = `${selected.offsetWidth}px`;
      highlight.style.height = `${selected.offsetHeight}px`;
      highlight.style.transform = `translate(${selected.offsetLeft}px, ${selected.offsetTop}px)`;
      tabs.dataset.ready = "";
    };
    place();
    window.addEventListener("resize", place);
    return () => window.removeEventListener("resize", place);
  }, [filter]);

  function scrollToProducts() {
    const section = productsRef.current;
    if (!section) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    section.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
    section.querySelector<HTMLElement>("[data-focus-target]")?.focus({ preventScroll: true });
  }

  function chooseDepartment(id: CategoryId) {
    setQuery("");
    setFilter(id);
    scrollToProducts();
  }

  function clearAll() {
    setQuery("");
    setFilter("all");
    searchRef.current?.focus();
  }

  function openProduct(product: Product, trigger: HTMLElement) {
    triggerRef.current = trigger;
    setActiveProduct(product);
  }

  function closeProduct() {
    setActiveProduct(null);
    triggerRef.current?.focus();
  }

  // Requests from the hero (search box and its instant results).
  const searchHandler = useRef((value: string) => {
    setQuery(value);
    setFilter("all");
    scrollToProducts();
  });
  const openRef = useRef(openProduct);
  useEffect(() => {
    openRef.current = openProduct;
  });
  useEffect(() => {
    const onSearch = (event: Event) => searchHandler.current((event as CustomEvent<string>).detail);
    const onProduct = (event: Event) => {
      const { productId, trigger } = (event as CustomEvent<ProductRequest>).detail;
      const product = products.find((p) => p.id === productId);
      if (product) openRef.current(product, trigger);
    };
    window.addEventListener(SEARCH_EVENT, onSearch);
    window.addEventListener(PRODUCT_EVENT, onProduct);
    return () => {
      window.removeEventListener(SEARCH_EVENT, onSearch);
      window.removeEventListener(PRODUCT_EVENT, onProduct);
    };
  }, []);

  const summary = [
    `${visible.length} ${visible.length === 1 ? "product" : "products"}`,
    trimmed ? `for “${trimmed}”` : "",
    filter !== "all" ? `in ${categoryById[filter].name}` : "",
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <>
      {/* ---------- Departments ---------- */}
      <section id="categories" aria-labelledby="categories-title" className="bg-charcoal">
        <div className="mx-auto max-w-[1240px] px-5 py-12 md:px-8 md:py-20">
          <div className="flex items-end justify-between gap-4">
            <SectionHeading eyebrow="Departments" title="Shop by department" id="categories-title" />
            <p className="reveal hidden max-w-xs text-right text-dust md:block">
              Tap a department to see its products.
            </p>
          </div>

          <ul className="mt-7 grid grid-cols-2 gap-3 md:mt-10 md:grid-cols-4 md:grid-rows-[170px_170px_170px] md:gap-4">
            {categories.map((category, index) => {
              const Icon = icons[category.id];
              const large = index === 0;
              return (
                <li key={category.id} className={`reveal flex ${tileLayout[index]}`} style={step(index % 4)}>
                  <button
                    type="button"
                    onClick={() => chooseDepartment(category.id)}
                    aria-label={`${category.name}: ${category.blurb}`}
                    className="group relative isolate flex w-full flex-col justify-between overflow-hidden rounded-lg border border-edge bg-panel p-3.5 text-left shadow-[0_18px_40px_-26px_rgb(0_0_0/0.9)] transition-[border-color] duration-300 hover:border-gold/70 md:p-5"
                  >
                    <Image
                      src={category.image}
                      alt={category.imageAlt}
                      fill
                      unoptimized={isSvg(category.image)}
                      sizes={large ? "(min-width: 768px) 600px, 100vw" : "(min-width: 768px) 600px, 50vw"}
                      className="-z-10 object-cover opacity-70 transition-[transform,opacity] duration-700 ease-out group-hover:scale-[1.06] group-hover:opacity-85 motion-reduce:transition-none"
                    />
                    <span
                      aria-hidden="true"
                      className="absolute inset-0 -z-10 bg-[linear-gradient(to_top,rgb(8_26_16/0.95)_0%,rgb(8_26_16/0.55)_50%,rgb(8_26_16/0.2)_100%)]"
                    />
                    <span className="flex items-start justify-between">
                      <span
                        aria-hidden="true"
                        className={`grid place-items-center rounded-md bg-gold text-ink shadow-[0_8px_20px_-8px_rgb(247_195_49/0.8)] ${
                          large ? "size-11 md:size-14" : "size-9 md:size-11"
                        }`}
                      >
                        <Icon className={large ? "size-6 md:size-7" : "size-5 md:size-6"} />
                      </span>
                      <ArrowUpRight
                        aria-hidden="true"
                        className="size-5 text-bone/70 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-gold"
                      />
                    </span>
                    <span>
                      <span
                        className={`block font-display font-extrabold uppercase leading-[0.95] tracking-[0.01em] text-bone ${
                          large ? "text-3xl md:text-5xl" : "text-xl md:text-[1.7rem]"
                        }`}
                      >
                        {category.name}
                      </span>
                      <span className={`mt-1 block text-[13px] text-dust md:text-sm ${large ? "" : "max-md:hidden"}`}>
                        {category.blurb}
                      </span>
                    </span>
                  </button>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      <HazardDivider />

      {/* ---------- Products ---------- */}
      <section id="products" ref={productsRef} aria-labelledby="products-title" className="bg-ink">
        <div className="mx-auto max-w-[1240px] px-5 py-12 md:px-8 md:py-20">
          <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
            <SectionHeading eyebrow="Catalogue" title="Products" id="products-title" focusTarget>
              <p className="mt-3 flex items-start gap-2 text-sm text-dust">
                <Info aria-hidden="true" className="mt-0.5 size-4 shrink-0" />
                Photos are illustrative. Ask on WhatsApp or call for stock and current prices.
              </p>
            </SectionHeading>

            <div className="relative w-full lg:max-w-sm">
              <label htmlFor="catalogue-search" className="sr-only">
                Search hardware products
              </label>
              <Search
                aria-hidden="true"
                className="pointer-events-none absolute left-3.5 top-1/2 size-5 -translate-y-1/2 text-muted"
              />
              <input
                ref={searchRef}
                id="catalogue-search"
                type="search"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Search hardware products"
                autoComplete="off"
                enterKeyHint="search"
                className="min-h-12 w-full rounded-md border border-edge bg-panel pl-11 pr-11 text-base text-bone placeholder:text-muted focus:border-gold focus:outline-none [&::-webkit-search-cancel-button]:hidden"
              />
              {query ? (
                <button
                  type="button"
                  onClick={() => {
                    setQuery("");
                    searchRef.current?.focus();
                  }}
                  className="absolute right-1.5 top-1/2 grid size-9 -translate-y-1/2 place-items-center rounded-full text-muted hover:bg-panel-hi hover:text-bone"
                >
                  <X aria-hidden="true" className="size-4" />
                  <span className="sr-only">Clear search</span>
                </button>
              ) : null}
            </div>
          </div>

          <div className="-mx-5 mt-7 overflow-x-auto px-5 pb-1 [scrollbar-width:none] md:mx-0 md:px-0">
            <div
              ref={tabsRef}
              role="group"
              aria-label="Filter products by department"
              className="relative flex w-max gap-2 md:w-auto md:flex-wrap"
            >
              <span
                ref={highlightRef}
                aria-hidden="true"
                className="tab-highlight absolute left-0 top-0 rounded-full bg-gold opacity-0 in-data-[ready]:opacity-100"
              />
              {(["all", ...categories.map((c) => c.id)] as Filter[]).map((id) => {
                const selected = filter === id;
                return (
                  <button
                    key={id}
                    type="button"
                    aria-pressed={selected}
                    onClick={() => setFilter(id)}
                    className={`relative inline-flex min-h-10 shrink-0 items-center gap-2 whitespace-nowrap rounded-full border pl-4 pr-2 text-sm font-semibold transition-colors duration-300 ${
                      selected
                        ? "border-transparent bg-gold text-ink in-data-[ready]:bg-transparent"
                        : "border-edge text-dust hover:border-dust hover:text-bone"
                    }`}
                  >
                    {id === "all" ? "All" : categoryById[id].name}
                    <span
                      className={`grid min-w-6 place-items-center rounded-full px-1.5 text-[11px] font-bold leading-6 transition-colors duration-300 ${
                        selected ? "bg-ink/15 text-ink" : "bg-panel-hi text-dust"
                      }`}
                    >
                      {countFor(id)}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="mt-4 flex min-h-10 flex-wrap items-center justify-between gap-x-4 gap-y-1">
            <p aria-live="polite" className="text-sm text-dust">
              Showing {summary}
            </p>
            {narrowed ? (
              <button
                type="button"
                onClick={clearAll}
                className="inline-flex min-h-10 items-center gap-1.5 rounded-sm text-sm font-semibold text-gold underline decoration-gold/40 decoration-2 underline-offset-4 hover:decoration-gold"
              >
                <RotateCcw aria-hidden="true" className="size-3.5" />
                Clear search &amp; filters
              </button>
            ) : null}
          </div>

          {visible.length > 0 ? (
            /* Keyed by the result set so cards replay a short staggered entrance on each change. */
            <ul key={`${filter}|${trimmed}`} className="mt-4 grid grid-cols-2 gap-3.5 sm:gap-6 lg:grid-cols-4">
              {visible.map((product, index) => (
                <li key={product.id} className="card-in flex" style={step(index)}>
                  <ProductCard product={product} onOpen={openProduct} />
                </li>
              ))}
            </ul>
          ) : (
            <div className="mt-4 rounded-lg border border-dashed border-edge bg-panel px-6 py-10 text-center">
              <p className="font-display text-2xl font-extrabold uppercase">
                Nothing here matches “{trimmed}”{filter !== "all" ? ` in ${categoryById[filter].name}` : ""}
              </p>
              <p className="mx-auto mt-2 max-w-md text-dust">
                This page shows a selection only. Ask the store directly: they may well have it.
              </p>
              <div className="mt-6 flex flex-col justify-center gap-2.5 sm:flex-row">
                <a
                  href={whatsappLink(`Hi Chotoo & Sons, do you have ${trimmed || "this item"}? What's the current price?`)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={btn.wa}
                >
                  <MessageCircle aria-hidden="true" className="size-5" />
                  Ask on WhatsApp
                </a>
                <button type="button" onClick={clearAll} className={btn.ghost}>
                  <RotateCcw aria-hidden="true" className="size-4" />
                  Clear search &amp; filters
                </button>
              </div>
            </div>
          )}
        </div>
      </section>

      <ProductDialog product={activeProduct} onClose={closeProduct} />
    </>
  );
}

function ProductCard({
  product,
  onOpen,
}: {
  product: Product;
  onOpen: (product: Product, trigger: HTMLElement) => void;
}) {
  const meta = [product.size, product.brand].filter(Boolean).join(" · ");

  // 3D tilt on desktop mice only; touch and reduced motion keep the card flat.
  function tilt(event: ReactPointerEvent<HTMLElement>) {
    if (event.pointerType !== "mouse" || !canTilt()) return;
    const card = event.currentTarget;
    const rect = card.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width - 0.5;
    const y = (event.clientY - rect.top) / rect.height - 0.5;
    card.style.setProperty("--ry", `${(x * 9).toFixed(2)}deg`);
    card.style.setProperty("--rx", `${(-y * 9).toFixed(2)}deg`);
  }

  function untilt(event: ReactPointerEvent<HTMLElement>) {
    event.currentTarget.style.setProperty("--rx", "0deg");
    event.currentTarget.style.setProperty("--ry", "0deg");
  }

  return (
    <article
      onPointerMove={tilt}
      onPointerLeave={untilt}
      className="product-card group flex w-full flex-col overflow-hidden rounded-lg border border-edge bg-panel shadow-[0_20px_44px_-26px_rgb(0_0_0/0.95)] hover:border-gold/50 hover:shadow-[0_30px_60px_-24px_rgb(0_0_0/0.95)]"
    >
      <button
        type="button"
        onClick={(event) => onOpen(product, event.currentTarget)}
        className="relative block aspect-square overflow-hidden bg-[#e4e7ea]"
      >
        <Image
          src={product.image}
          alt={product.imageAlt}
          fill
          unoptimized={isSvg(product.image)}
          sizes="(min-width: 1024px) 290px, 50vw"
          className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.07] motion-reduce:transition-none"
        />
        <span className="absolute left-2.5 top-2.5 rounded-full bg-ink/80 px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.12em] text-bone backdrop-blur-sm sm:text-[11px]">
          {categoryById[product.categoryId].name}
        </span>
        <span className="sr-only">Details: {product.name}</span>
      </button>
      <div className="flex flex-1 flex-col p-3.5 sm:p-5">
        <h3 className="text-[15px] font-bold leading-snug text-bone sm:text-[17px]">
          <button
            type="button"
            onClick={(event) => onOpen(product, event.currentTarget)}
            className="text-left hover:text-gold"
          >
            {product.name}
          </button>
        </h3>
        {meta ? <p className="mt-1 text-[13px] text-muted sm:text-sm">{meta}</p> : null}
        <p className="mt-2 text-[13px] font-semibold text-gold sm:text-sm">
          {product.price ?? "Ask for current price"}
        </p>
        <div className="mt-auto space-y-2 pt-4">
          <a
            href={whatsappLink(productMessage(product))}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-11 w-full items-center justify-center gap-1.5 rounded-md bg-wa text-[13px] font-bold text-ink transition-colors hover:bg-wa-deep sm:text-sm"
          >
            <MessageCircle aria-hidden="true" className="size-4 max-[380px]:hidden" />
            Ask on WhatsApp
            <span className="sr-only">about {product.name}</span>
          </a>
          <ListControl product={product} compact />
        </div>
      </div>
    </article>
  );
}
