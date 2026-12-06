"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { ArrowRight, Clock, MessageCircle, Search, X } from "lucide-react";
import { categoryById } from "@/data/categories";
import { business } from "@/data/contact";
import { products } from "@/data/products";
import { requestProduct, requestSearch } from "@/lib/catalogue-events";
import { matchesQuery } from "@/lib/search";
import { useTodayName } from "@/lib/today";
import { whatsappLink } from "@/lib/whatsapp";

const MAX_RESULTS = 5;

/** Instant search: results appear under the field as you type. */
export function HeroSearch() {
  const [query, setQuery] = useState("");
  const [open, setOpen] = useState(false);
  const boxRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const trimmed = query.trim();
  const results = trimmed ? products.filter((p) => matchesQuery(p, trimmed)) : [];
  const showPanel = open && trimmed.length > 0;

  useEffect(() => {
    if (!showPanel) return;
    const onPointer = (event: PointerEvent) => {
      if (!boxRef.current?.contains(event.target as Node)) setOpen(false);
    };
    document.addEventListener("pointerdown", onPointer);
    return () => document.removeEventListener("pointerdown", onPointer);
  }, [showPanel]);

  return (
    <div ref={boxRef} className="relative">
      <form
        role="search"
        onSubmit={(event) => {
          event.preventDefault();
          setOpen(false);
          requestSearch(trimmed);
        }}
        className="flex rounded-md border border-white/10 bg-bone p-1.5 shadow-[0_18px_40px_-20px_rgb(0_0_0/0.8)] focus-within:ring-3 focus-within:ring-gold"
      >
        <label htmlFor="hero-search" className="sr-only">
          Search hardware products
        </label>
        <Search aria-hidden="true" className="ml-2.5 size-5 shrink-0 self-center text-muted" />
        <input
          ref={inputRef}
          id="hero-search"
          type="search"
          value={query}
          onChange={(event) => {
            setQuery(event.target.value);
            setOpen(true);
          }}
          onFocus={() => setOpen(true)}
          onKeyDown={(event) => {
            if (event.key === "Escape") setOpen(false);
          }}
          placeholder="Search: marble board, PVC, drill…"
          autoComplete="off"
          enterKeyHint="search"
          aria-controls="hero-results"
          className="min-h-11 min-w-0 flex-1 bg-transparent px-2.5 text-base text-ink placeholder:text-muted focus:outline-none [&::-webkit-search-cancel-button]:hidden"
        />
        {query ? (
          <button
            type="button"
            onClick={() => {
              setQuery("");
              inputRef.current?.focus();
            }}
            className="grid size-11 shrink-0 place-items-center rounded text-muted hover:text-ink"
          >
            <X aria-hidden="true" className="size-4" />
            <span className="sr-only">Clear search</span>
          </button>
        ) : null}
      </form>

      <div
        id="hero-results"
        hidden={!showPanel}
        className="absolute inset-x-0 top-full z-30 mt-2 overflow-hidden rounded-md border border-edge bg-panel shadow-[0_24px_50px_-18px_rgb(0_0_0/0.85)]"
      >
        <p aria-live="polite" className="border-b border-edge px-4 py-2 text-[12px] font-semibold uppercase tracking-wider text-muted">
          {results.length} {results.length === 1 ? "result" : "results"}
        </p>
        {results.length > 0 ? (
          <ul>
            {results.slice(0, MAX_RESULTS).map((product) => (
              <li key={product.id}>
                <button
                  type="button"
                  onClick={(event) => {
                    setOpen(false);
                    requestProduct({ productId: product.id, trigger: event.currentTarget });
                  }}
                  className="flex w-full items-center gap-3 px-3 py-2 text-left transition-colors hover:bg-panel-hi"
                >
                  <span className="relative size-11 shrink-0 overflow-hidden rounded bg-[#e4e7ea]">
                    <Image
                      src={product.image}
                      alt=""
                      fill
                      sizes="44px"
                      unoptimized={product.image.endsWith(".svg")}
                      className="object-cover"
                    />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block truncate text-[15px] font-semibold text-bone">{product.name}</span>
                    <span className="block truncate text-[12px] text-muted">
                      {[categoryById[product.categoryId].name, product.size].filter(Boolean).join(" · ")}
                    </span>
                  </span>
                  <ArrowRight aria-hidden="true" className="size-4 text-gold" />
                </button>
              </li>
            ))}
          </ul>
        ) : (
          <div className="px-4 py-4 text-sm text-dust">
            Not listed here, but the store may have it.
            <a
              href={whatsappLink(`Hi Chotoo & Sons, do you have ${trimmed}? What's the current price?`)}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-2 flex items-center gap-2 font-bold text-wa"
            >
              <MessageCircle aria-hidden="true" className="size-4" />
              Ask about “{trimmed}” on WhatsApp
            </a>
          </div>
        )}
        {results.length > 0 ? (
          <button
            type="button"
            onClick={() => {
              setOpen(false);
              requestSearch(trimmed);
            }}
            className="w-full border-t border-edge px-4 py-2.5 text-left text-sm font-bold text-gold hover:bg-panel-hi"
          >
            See all {results.length} in the catalogue
          </button>
        ) : null}
      </div>
    </div>
  );
}

/** "Open 7 days a week" on the server; today's hours once the browser knows the day. */
export function TodayHours() {
  const today = useTodayName();
  const entry = business.hours.find((row) => row.day === today);
  return (
    <p className="flex items-center gap-2 text-sm text-dust">
      <Clock aria-hidden="true" className="size-4 shrink-0 text-gold" />
      {entry ? (
        <span>
          Today ({entry.day}) <span className="font-semibold text-bone">{entry.hours}</span>
        </span>
      ) : (
        <span>Open 7 days a week</span>
      )}
      <a href="#hours" className="underline decoration-white/30 underline-offset-4 hover:text-bone">
        All hours
      </a>
    </p>
  );
}
