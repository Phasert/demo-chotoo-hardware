"use client";

import Image from "next/image";
import { useState } from "react";
import { Pause, Play } from "lucide-react";
import { brandShowcase } from "@/data/brands";
import type { Brand } from "@/data/types";

/**
 * Each group repeats the brand set enough times to be wider than very large
 * screens (about 4,300px here), and the track holds two identical groups. The
 * track moves by exactly -50%, one group's width, so the loop never shows a seam.
 */
const COPIES_PER_GROUP = 3;

function Logo({ brand, hidden }: { brand: Brand; hidden: boolean }) {
  return (
    <li className="flex h-24 w-[200px] shrink-0 items-center justify-center px-6 sm:h-28 sm:w-[240px] sm:px-9">
      <Image
        src={brand.logo}
        alt={hidden ? "" : brand.name}
        width={brand.width}
        height={brand.height}
        loading="eager"
        sizes="170px"
        className="h-auto max-h-12 w-auto max-w-full object-contain sm:max-h-14"
      />
    </li>
  );
}

export function BrandMarquee() {
  const [paused, setPaused] = useState(false);
  const { brands, verified } = brandShowcase;

  const group = (groupIndex: number) =>
    Array.from({ length: COPIES_PER_GROUP }, (_, copy) => {
      const isPrimary = groupIndex === 0 && copy === 0;
      return (
        <ul
          key={`${groupIndex}-${copy}`}
          className="marquee-group"
          aria-hidden={isPrimary ? undefined : true}
          aria-label={isPrimary ? "Brands" : undefined}
          data-marquee-copy={isPrimary ? undefined : ""}
        >
          {brands.map((brand) => (
            <Logo key={brand.id} brand={brand} hidden={!isPrimary} />
          ))}
        </ul>
      );
    });

  return (
    <section id="brands" aria-labelledby="brands-title" className="on-light border-y border-line bg-white">
      <div className="mx-auto max-w-[1240px] px-5 pt-14 md:px-8 md:pt-16">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div className="reveal max-w-2xl">
            <p className="flex items-center gap-2.5 text-xs font-bold uppercase tracking-[0.2em] text-ink-soft">
              <span aria-hidden="true" className="h-[3px] w-6 bg-yellow" />
              Suppliers
            </p>
            <h2
              id="brands-title"
              className="mt-3 font-display text-[clamp(1.9rem,3.6vw,2.75rem)] font-extrabold leading-[1.05] tracking-[-0.025em]"
            >
              {verified ? "Brands We Carry" : "Featured Brand Showcase — Demo"}
            </h2>
            <p className="mt-3 text-ink-soft">
              {verified
                ? "Trusted names across tools, hardware and building supplies."
                : "Example supplier marks showing how a brand bar would look; these are not confirmed Chotoo & Sons suppliers. Brands from the store's own promotions, such as TCL, Rockhard and Supreme, would replace them once logos are supplied."}
            </p>
          </div>
          <button
            type="button"
            onClick={() => setPaused((value) => !value)}
            className="marquee-toggle inline-flex min-h-11 shrink-0 items-center gap-2 self-start rounded-full border border-line px-4 text-sm font-semibold text-steel transition-colors hover:border-charcoal/50 sm:self-auto"
          >
            {paused ? (
              <Play aria-hidden="true" className="size-4" />
            ) : (
              <Pause aria-hidden="true" className="size-4" />
            )}
            {paused ? "Play brand scroll" : "Pause brand scroll"}
          </button>
        </div>
      </div>

      <div className="marquee mt-8 pb-10 md:mt-10 md:pb-12" data-paused={paused}>
        <div className="marquee-track">
          <div className="flex">{group(0)}</div>
          <div className="flex" aria-hidden="true" data-marquee-copy="">
            {group(1)}
          </div>
        </div>
      </div>
    </section>
  );
}
