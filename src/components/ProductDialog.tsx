"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import { Check, X } from "lucide-react";
import { categoryById } from "@/data/categories";
import type { Product } from "@/data/types";

interface ProductDialogProps {
  product: Product | null;
  onClose: () => void;
}

/**
 * Native <dialog> opened with showModal(): the browser makes the rest of the
 * page inert, keeps focus inside and closes on Escape. Focus is restored to the
 * triggering button by the parent's onClose handler.
 */
export function ProductDialog({ product, onClose }: ProductDialogProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (product && !dialog.open) dialog.showModal();
    if (!product && dialog.open) dialog.close();
  }, [product]);

  const category = product ? categoryById[product.categoryId] : null;

  return (
    <dialog
      ref={dialogRef}
      className="product-dialog on-light"
      aria-labelledby="product-dialog-title"
      aria-describedby="product-dialog-desc"
      onClose={onClose}
      onClick={(event) => {
        // Clicks on the ::backdrop target the dialog element itself.
        if (event.target === event.currentTarget) event.currentTarget.close();
      }}
    >
      {product && category ? (
        <>
          {/* Zero-height sticky row: Close stays pinned to the top of the dialog while it scrolls. */}
          <div className="sticky top-0 z-10 flex h-0 justify-end">
            <button
              type="button"
              onClick={() => dialogRef.current?.close()}
              className="mr-3 mt-3 grid size-11 shrink-0 place-items-center rounded-full bg-white/95 text-charcoal shadow-sm ring-1 ring-line transition-colors hover:bg-charcoal hover:text-cream"
            >
              <X aria-hidden="true" className="size-5" />
              <span className="sr-only">Close product details</span>
            </button>
          </div>

        <div className="grid md:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
          <div className="relative aspect-square bg-[#e4e7ea] md:aspect-auto md:min-h-[440px]">
            <Image
              src={product.image}
              alt={product.imageAlt}
              fill
              sizes="(min-width: 768px) 440px, 100vw"
              className="object-contain p-4"
            />
          </div>

          <div className="flex flex-col p-6 sm:p-8 md:py-10">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-ink-soft">
              {category.name}
            </p>
            <h2
              id="product-dialog-title"
              className="mt-3 pr-10 font-display text-[1.75rem] font-extrabold leading-tight tracking-[-0.015em] md:pr-6"
            >
              {product.name}
            </h2>
            {product.brand ? (
              <p className="mt-1 text-sm font-semibold text-steel">{product.brand}</p>
            ) : null}
            <span aria-hidden="true" className="mt-5 block h-[3px] w-10 bg-yellow" />
            <p id="product-dialog-desc" className="mt-5 leading-relaxed text-steel">
              {product.description}
            </p>
            <ul className="mt-6 space-y-2.5 text-[15px]">
              {product.highlights.map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  <Check aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-yellow-deep" strokeWidth={3} />
                  {item}
                </li>
              ))}
            </ul>
            <p className="mt-auto border-t border-line pt-5 text-[13px] leading-relaxed text-ink-soft max-md:mt-8">
              Illustrative product for this website concept. Availability, brands and pricing would
              come from Chotoo &amp; Sons.
            </p>
          </div>
        </div>
        </>
      ) : null}
    </dialog>
  );
}
