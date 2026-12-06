"use client";

import { useState } from "react";
import { Sparkles, X } from "lucide-react";
import { seasonal } from "@/data/seasonal";
import { useTodayDate } from "@/lib/today";
import { whatsappLink } from "@/lib/whatsapp";

/** Slim animated strip at the very top. Content and dates live in data/seasonal.ts. */
export function SeasonalStrip() {
  const today = useTodayDate();
  const [closed, setClosed] = useState(false);

  if (!seasonal.enabled || closed) return null;
  // The server renders it (no layout shift); the browser hides it outside the dates.
  if (today && (today < seasonal.showFrom || today > seasonal.showUntil)) return null;

  return (
    <div className="relative bg-gold text-ink">
      <div className="sheen absolute inset-0" aria-hidden="true" />
      <p className="relative mx-auto flex min-h-9 max-w-[1240px] items-center justify-center gap-2 px-11 py-1.5 text-center text-[13px] font-semibold leading-snug">
        <Sparkles aria-hidden="true" className="size-4 shrink-0 max-[360px]:hidden" />
        <span>
          {seasonal.message}
          <span className="max-sm:hidden"> ·</span>{" "}
          <a
            href={whatsappLink(seasonal.whatsappMessage)}
            target="_blank"
            rel="noopener noreferrer"
            className="font-bold underline decoration-ink/40 decoration-2 underline-offset-2 hover:decoration-ink"
          >
            {seasonal.cta}
          </a>
        </span>
      </p>
      <button
        type="button"
        onClick={() => setClosed(true)}
        className="absolute right-1.5 top-1/2 grid size-8 -translate-y-1/2 place-items-center rounded-full hover:bg-ink/10"
      >
        <X aria-hidden="true" className="size-4" />
        <span className="sr-only">Hide this message</span>
      </button>
    </div>
  );
}
