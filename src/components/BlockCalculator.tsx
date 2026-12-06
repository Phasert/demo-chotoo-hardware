"use client";

import { useState } from "react";
import { Calculator, Check, ListPlus, MessageCircle } from "lucide-react";
import { BLOCKS_PER_BAG, WASTAGE, estimateWall, type BlockSize } from "@/lib/block-estimate";
import { addToList } from "@/lib/quote-list";
import { whatsappLink } from "@/lib/whatsapp";
import { SectionHeading, btn } from "./ui";

const sizes: BlockSize[] = [4, 6, 8];
const num = (value: string) => (value.trim() === "" ? NaN : Number(value));

function Field({
  id,
  label,
  unit,
  value,
  onChange,
  optional = false,
}: {
  id: string;
  label: string;
  unit: string;
  value: string;
  onChange: (value: string) => void;
  optional?: boolean;
}) {
  return (
    <div>
      <label htmlFor={id} className="block text-sm font-semibold text-bone">
        {label}
        {optional ? <span className="font-normal text-muted"> (optional)</span> : null}
      </label>
      <div className="mt-1.5 flex items-center rounded-md border border-edge bg-ink focus-within:border-gold">
        <input
          id={id}
          type="number"
          inputMode="decimal"
          min={0}
          step="0.5"
          value={value}
          onChange={(event) => onChange(event.target.value)}
          className="no-spin min-h-12 w-full min-w-0 bg-transparent px-3.5 text-lg font-semibold text-bone focus:outline-none"
        />
        <span className="whitespace-nowrap pr-3.5 text-sm font-semibold text-muted">{unit}</span>
      </div>
    </div>
  );
}

/** Block & cement calculator: wall size in, rough block and bag counts out, then straight to WhatsApp. */
export function BlockCalculator() {
  const [length, setLength] = useState("20");
  const [height, setHeight] = useState("8");
  const [openings, setOpenings] = useState("");
  const [size, setSize] = useState<BlockSize>(6);
  const [added, setAdded] = useState(false);

  const estimate = estimateWall(num(length), num(height), num(openings) || 0, size);

  const message = estimate
    ? `Hi Chotoo & Sons, I'm building a wall about ${length} ft long and ${height} ft high${
        num(openings) > 0 ? ` (less ${openings} sq ft of openings)` : ""
      } with ${size} in blocks. Your website estimates about ${estimate.blocks} blocks and ${estimate.bags} bags of cement. Please can I get prices and availability?`
    : "";

  return (
    <section id="calculator" aria-labelledby="calculator-title" className="bg-ink">
      <div className="mx-auto grid max-w-[1240px] gap-10 px-5 py-12 md:px-8 md:py-20 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:items-start lg:gap-14">
        <SectionHeading eyebrow="Plan your wall" title={<>Block &amp; cement calculator</>} id="calculator-title">
          <p className="mt-4 max-w-md text-dust">
            Enter the wall size and get a rough count of blocks and bags of cement, then send it to the
            store on WhatsApp for prices.
          </p>
          <p className="mt-4 max-w-md text-[13px] leading-relaxed text-muted">
            Estimate only: 16 × 8 in blocks, {Math.round(WASTAGE * 100)}% extra for breakage, and cement for
            laying mortar only (about {BLOCKS_PER_BAG[size]} {size} in blocks per bag). It leaves out plastering,
            footings and core fill. The store will confirm what you need.
          </p>
        </SectionHeading>

        <div className="reveal rounded-xl border border-edge bg-panel p-5 shadow-[0_30px_60px_-30px_rgb(0_0_0/0.9)] sm:p-7">
          <div className="grid grid-cols-2 gap-3 sm:gap-4">
            <Field id="calc-length" label="Wall length" unit="ft" value={length} onChange={(v) => { setLength(v); setAdded(false); }} />
            <Field id="calc-height" label="Wall height" unit="ft" value={height} onChange={(v) => { setHeight(v); setAdded(false); }} />
            <div className="col-span-2 sm:col-span-1">
              <Field
                id="calc-openings"
                label="Doors & windows"
                unit="sq ft"
                value={openings}
                onChange={(v) => { setOpenings(v); setAdded(false); }}
                optional
              />
            </div>
            <fieldset className="col-span-2 sm:col-span-1">
              <legend className="text-sm font-semibold text-bone">Block thickness</legend>
              <div className="mt-1.5 grid grid-cols-3 gap-1.5">
                {sizes.map((option) => (
                  <label
                    key={option}
                    className="relative flex min-h-12 cursor-pointer items-center justify-center rounded-md border border-edge text-sm font-bold text-dust transition-colors has-checked:border-gold has-checked:bg-gold has-checked:text-ink has-focus-visible:outline-3 has-focus-visible:outline-gold"
                  >
                    <input
                      type="radio"
                      name="block-size"
                      value={option}
                      checked={size === option}
                      onChange={() => { setSize(option); setAdded(false); }}
                      className="sr-only"
                    />
                    {option} in
                  </label>
                ))}
              </div>
            </fieldset>
          </div>

          <div aria-live="polite" className="mt-6 grid grid-cols-2 gap-3">
            <div className="rounded-lg bg-ink p-4">
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-muted">Blocks</p>
              <p className="mt-1 font-display text-5xl font-extrabold leading-none text-gold tabular-nums">
                {estimate ? estimate.blocks : "–"}
              </p>
            </div>
            <div className="rounded-lg bg-ink p-4">
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-muted">Cement bags</p>
              <p className="mt-1 font-display text-5xl font-extrabold leading-none text-gold tabular-nums">
                {estimate ? estimate.bags : "–"}
              </p>
            </div>
            <p className="col-span-2 flex items-center gap-2 text-sm text-dust">
              <Calculator aria-hidden="true" className="size-4 text-gold" />
              {estimate ? `About ${estimate.area} sq ft of wall` : "Enter a length and height to see the estimate."}
            </p>
          </div>

          <div className="mt-6 grid gap-2.5 sm:grid-cols-2">
            {estimate ? (
              <a href={whatsappLink(message)} target="_blank" rel="noopener noreferrer" className={btn.wa}>
                <MessageCircle aria-hidden="true" className="size-5" />
                Send this list on WhatsApp
              </a>
            ) : (
              <span aria-disabled="true" className={`${btn.wa} cursor-not-allowed opacity-40`}>
                <MessageCircle aria-hidden="true" className="size-5" />
                Send this list on WhatsApp
              </span>
            )}
            <button
              type="button"
              disabled={!estimate}
              onClick={() => {
                if (!estimate) return;
                addToList("concrete-blocks", estimate.blocks);
                addToList("cement", estimate.bags);
                setAdded(true);
              }}
              className={`${btn.ghost} disabled:cursor-not-allowed disabled:opacity-40`}
            >
              {added ? <Check aria-hidden="true" className="size-5 text-gold" /> : <ListPlus aria-hidden="true" className="size-5" />}
              {added ? "Added to your list" : "Add to quote list"}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
