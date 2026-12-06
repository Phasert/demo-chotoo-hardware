"use client";

import { useState, type CSSProperties } from "react";
import { Pause, Play } from "lucide-react";
import { brands, type TextBrand } from "@/data/brands";

const styles: Record<TextBrand["style"], string> = {
  block: "font-sans text-[2.6rem] font-black tracking-[0.12em] md:text-5xl",
  condensed: "font-display text-[2.7rem] font-extrabold uppercase italic tracking-[0.02em] md:text-[3.2rem]",
  script: "font-serif text-[2.6rem] font-bold italic tracking-[-0.01em] md:text-5xl",
};

function Group({ hidden = false }: { hidden?: boolean }) {
  return (
    <ul className="marquee-group gap-16 px-8 md:gap-24" aria-hidden={hidden || undefined}>
      {brands.map((brand) => (
        <li
          key={brand.id}
          className={`brand-logo shrink-0 select-none whitespace-nowrap leading-none ${styles[brand.style]}`}
          style={{ "--hover": brand.hover } as CSSProperties}
        >
          {brand.name}
        </li>
      ))}
    </ul>
  );
}

/**
 * Brands from the store's own posts, as text until real logo files arrive.
 * Two identical groups; the copy is aria-hidden so screen readers hear each name once.
 */
export function BrandStrip() {
  const [paused, setPaused] = useState(false);
  return (
    <section aria-labelledby="brands-title" className="bg-charcoal py-10 md:py-14">
      <div className="mx-auto flex max-w-[1240px] items-center justify-between gap-4 px-5 md:px-8">
        <h2 id="brands-title" className="text-xs font-bold uppercase tracking-[0.22em] text-muted">
          Brands on the shelves
        </h2>
        <button
          type="button"
          onClick={() => setPaused((value) => !value)}
          className="marquee-toggle inline-flex min-h-9 items-center gap-1.5 rounded-full border border-edge px-3 text-xs font-semibold text-dust hover:border-dust hover:text-bone"
        >
          {paused ? <Play aria-hidden="true" className="size-3.5" /> : <Pause aria-hidden="true" className="size-3.5" />}
          {paused ? "Play" : "Pause"}
          <span className="sr-only"> brand strip</span>
        </button>
      </div>
      <div className="marquee mt-6" data-paused={paused}>
        <div className="marquee-track">
          <Group />
          <Group hidden />
        </div>
      </div>
    </section>
  );
}
