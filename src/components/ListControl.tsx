"use client";

import { Minus, Plus } from "lucide-react";
import type { Product } from "@/data/types";
import { addToList, useQuoteList } from "@/lib/quote-list";

/** "Add to list" that turns into a − qty + stepper once the item is on the quote list. */
export function ListControl({ product, compact = false }: { product: Product; compact?: boolean }) {
  const list = useQuoteList();
  const qty = list[product.id] ?? 0;
  const height = compact ? "min-h-10" : "min-h-12";

  if (qty === 0) {
    return (
      <button
        type="button"
        onClick={() => addToList(product.id)}
        className={`inline-flex ${height} w-full items-center justify-center gap-1.5 rounded-md border border-edge text-[13px] font-semibold text-bone transition-colors hover:border-gold hover:text-gold sm:text-sm`}
      >
        <Plus aria-hidden="true" className="size-4" />
        Add to list
        <span className="sr-only">: {product.name}</span>
      </button>
    );
  }

  return (
    <div
      role="group"
      aria-label={`${product.name} on your quote list`}
      className={`flex ${height} w-full items-center justify-between rounded-md border border-gold/60 bg-gold/10`}
    >
      <button
        type="button"
        onClick={() => addToList(product.id, -1)}
        className="grid h-full min-h-10 w-10 place-items-center text-gold hover:text-bone"
      >
        <Minus aria-hidden="true" className="size-4" />
        <span className="sr-only">One less</span>
      </button>
      <span aria-live="polite" className="text-[13px] font-bold text-bone sm:text-sm">
        {qty} <span className="font-medium text-dust">in list</span>
      </span>
      <button
        type="button"
        onClick={() => addToList(product.id, 1)}
        className="grid h-full min-h-10 w-10 place-items-center text-gold hover:text-bone"
      >
        <Plus aria-hidden="true" className="size-4" />
        <span className="sr-only">One more</span>
      </button>
    </div>
  );
}
