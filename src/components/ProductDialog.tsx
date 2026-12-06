"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import { Check, MessageCircle, Phone, X } from "lucide-react";
import { categoryById } from "@/data/categories";
import { channelByKind, channelHref } from "@/data/contact";
import type { Product } from "@/data/types";
import { productMessage, whatsappLink } from "@/lib/whatsapp";
import { ListControl } from "./ListControl";
import { btn } from "./ui";

interface ProductDialogProps {
  product: Product | null;
  onClose: () => void;
}

const phone = channelByKind.phone;

/**
 * Native <dialog> opened with showModal(): the rest of the page goes inert, focus
 * stays inside and Escape closes it. The parent restores focus to the trigger.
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
  const message = product ? productMessage(product) : "";

  return (
    <dialog
      ref={dialogRef}
      className="sheet-dialog"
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
          {/* Zero-height sticky row: Close stays pinned while the dialog scrolls. */}
          <div className="sticky top-0 z-10 flex h-0 justify-end">
            <button
              type="button"
              onClick={() => dialogRef.current?.close()}
              className="mr-3 mt-3 grid size-11 shrink-0 place-items-center rounded-full bg-ink/85 text-bone ring-1 ring-edge transition-colors hover:bg-gold hover:text-ink"
            >
              <X aria-hidden="true" className="size-5" />
              <span className="sr-only">Close product details</span>
            </button>
          </div>

          <div className="grid md:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
            <div className="relative aspect-[4/3] bg-[#e4e7ea] md:aspect-auto md:min-h-[480px]">
              <Image
                src={product.image}
                alt={product.imageAlt}
                fill
                unoptimized={product.image.endsWith(".svg")}
                sizes="(min-width: 768px) 440px, 100vw"
                className="object-contain p-4"
              />
            </div>

            <div className="flex flex-col p-6 sm:p-8">
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-gold">{category.name}</p>
              <h2
                id="product-dialog-title"
                className="mt-2 pr-10 font-display text-[2.2rem] font-extrabold uppercase leading-[0.95] md:pr-6"
              >
                {product.name}
              </h2>
              {product.size || product.brand ? (
                <p className="mt-2 text-sm font-semibold text-dust">
                  {[product.size, product.brand].filter(Boolean).join(" · ")}
                </p>
              ) : null}
              <p className="mt-4 inline-flex self-start rounded-full border border-gold/40 bg-gold/10 px-3 py-1 text-sm font-semibold text-gold">
                {product.price ?? "Ask for current price"}
              </p>
              <p id="product-dialog-desc" className="mt-5 leading-relaxed text-dust">
                {product.description}
              </p>
              <ul className="mt-5 space-y-2.5 text-[15px]">
                {product.highlights.map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <Check aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-gold" strokeWidth={3} />
                    {item}
                  </li>
                ))}
              </ul>

              <div className="mt-7 space-y-2.5 border-t border-edge pt-6 md:mt-auto">
                <a href={whatsappLink(message)} target="_blank" rel="noopener noreferrer" className={`${btn.wa} w-full`}>
                  <MessageCircle aria-hidden="true" className="size-5" />
                  Ask on WhatsApp
                </a>
                <div className="grid grid-cols-2 gap-2.5">
                  <ListControl product={product} />
                  {phone.value ? (
                    <a href={channelHref("phone", phone.value)} className={`${btn.ghost} px-3 text-sm`}>
                      <Phone aria-hidden="true" className="size-4" />
                      Call
                    </a>
                  ) : null}
                </div>
                <p className="pt-1 text-[13px] leading-relaxed text-muted">
                  WhatsApp opens with this message ready to send: “{message}”
                </p>
              </div>
            </div>
          </div>
        </>
      ) : null}
    </dialog>
  );
}
