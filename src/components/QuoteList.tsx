"use client";

import Image from "next/image";
import { useState } from "react";
import { ClipboardList, MessageCircle, Minus, Plus, Trash2 } from "lucide-react";
import { productById } from "@/data/products";
import { addToList, clearList, useQuoteList } from "@/lib/quote-list";
import { listLine, listMessage, whatsappLink } from "@/lib/whatsapp";
import { SectionHeading, btn } from "./ui";

/** The quote list: a cart without prices or payments, sent to WhatsApp in one tap. */
export function QuoteList() {
  const list = useQuoteList();
  const [notes, setNotes] = useState("");

  const items = Object.entries(list)
    .map(([id, qty]) => ({ product: productById[id], qty }))
    .filter((item) => item.product);
  const canSend = items.length > 0 || notes.trim() !== "";
  const message = listMessage(
    items.map(({ product, qty }) => listLine(product, qty)),
    notes,
  );

  return (
    <section id="quote" aria-labelledby="quote-title" className="bg-ink">
      <div className="mx-auto grid max-w-[1240px] gap-10 px-5 py-12 md:px-8 md:py-20 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:items-start lg:gap-14">
        <SectionHeading eyebrow="No payment needed" title="Your quote list" id="quote-title">
          <p className="mt-4 max-w-md text-dust">
            Tap <span className="font-semibold text-bone">Add to list</span> on any product, or use the
            calculator, then send the whole list to the store on WhatsApp in one tap. They reply with prices and
            availability.
          </p>
        </SectionHeading>

        <div className="reveal rounded-xl border border-edge bg-panel p-5 shadow-[0_30px_60px_-30px_rgb(0_0_0/0.9)] sm:p-7">
          <div className="flex items-center justify-between gap-3">
            <h3 className="flex items-center gap-2 font-display text-2xl font-extrabold uppercase">
              <ClipboardList aria-hidden="true" className="size-5 text-gold" />
              {items.length} {items.length === 1 ? "item" : "items"}
            </h3>
            {items.length > 0 ? (
              <button
                type="button"
                onClick={clearList}
                className="inline-flex min-h-10 items-center gap-1.5 rounded-md px-2 text-sm font-semibold text-muted hover:text-bone"
              >
                <Trash2 aria-hidden="true" className="size-4" />
                Clear list
              </button>
            ) : null}
          </div>

          {items.length > 0 ? (
            <ul className="mt-4 divide-y divide-edge border-y border-edge">
              {items.map(({ product, qty }) => (
                <li key={product.id} className="flex items-center gap-3 py-3">
                  <span className="relative size-12 shrink-0 overflow-hidden rounded bg-[#e4e7ea]">
                    <Image
                      src={product.image}
                      alt=""
                      fill
                      sizes="48px"
                      unoptimized={product.image.endsWith(".svg")}
                      className="object-cover"
                    />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block truncate font-semibold">{product.name}</span>
                    {product.size ? <span className="block text-[13px] text-muted">{product.size}</span> : null}
                  </span>
                  <span role="group" aria-label={`Quantity of ${product.name}`} className="flex items-center rounded-md border border-edge">
                    <button
                      type="button"
                      onClick={() => addToList(product.id, -1)}
                      className="grid size-10 place-items-center text-dust hover:text-gold"
                    >
                      <Minus aria-hidden="true" className="size-4" />
                      <span className="sr-only">One less</span>
                    </button>
                    <span className="min-w-8 text-center font-bold tabular-nums">{qty}</span>
                    <button
                      type="button"
                      onClick={() => addToList(product.id, 1)}
                      className="grid size-10 place-items-center text-dust hover:text-gold"
                    >
                      <Plus aria-hidden="true" className="size-4" />
                      <span className="sr-only">One more</span>
                    </button>
                  </span>
                </li>
              ))}
            </ul>
          ) : (
            <p className="mt-4 rounded-lg border border-dashed border-edge px-4 py-6 text-center text-sm text-dust">
              Your list is empty.{" "}
              <a href="#products" className="font-semibold text-gold underline underline-offset-4">
                Browse products
              </a>{" "}
              or type what you need below.
            </p>
          )}

          <label htmlFor="quote-notes" className="mt-5 block text-sm font-semibold">
            Anything else? Items, sizes, quantities
          </label>
          <textarea
            id="quote-notes"
            value={notes}
            onChange={(event) => setNotes(event.target.value)}
            rows={3}
            placeholder="e.g. 2 lengths of 4 in PVC pipe, 1 gallon white emulsion"
            className="mt-1.5 w-full resize-y rounded-md border border-edge bg-ink p-3.5 text-[15px] leading-relaxed text-bone placeholder:text-muted focus:border-gold focus:outline-none"
          />

          <div className="mt-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-[13px] text-muted">Nothing is sent until you press send in WhatsApp.</p>
            {canSend ? (
              <a href={whatsappLink(message)} target="_blank" rel="noopener noreferrer" className={`${btn.wa} shrink-0`}>
                <MessageCircle aria-hidden="true" className="size-5" />
                Send list on WhatsApp
              </a>
            ) : (
              <span aria-disabled="true" className={`${btn.wa} shrink-0 cursor-not-allowed opacity-40`}>
                <MessageCircle aria-hidden="true" className="size-5" />
                Send list on WhatsApp
              </span>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
