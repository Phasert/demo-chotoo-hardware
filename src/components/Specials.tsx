"use client";

import { MessageCircle, Tag } from "lucide-react";
import { productById } from "@/data/products";
import { promotions } from "@/data/promotions";
import { useTodayDate } from "@/lib/today";
import { productMessage, whatsappLink } from "@/lib/whatsapp";
import { btn } from "./ui";

const approved = promotions.filter((promo) => promo.approved);

/**
 * Renders only when an approved offer in data/promotions.ts is valid today
 * (Trinidad time). With no approved offer, nothing is rendered at all.
 */
export function Specials() {
  const today = useTodayDate();
  if (approved.length === 0 || !today) return null;
  const active = approved.filter((promo) => promo.validFrom <= today && today <= promo.validUntil);
  if (active.length === 0) return null;

  return (
    <section id="specials" aria-labelledby="specials-title" className="border-b border-edge bg-charcoal">
      <div className="mx-auto max-w-[1240px] px-5 py-8 md:px-8 md:py-10">
        <h2 id="specials-title" className="flex items-center gap-2 font-display text-3xl font-extrabold uppercase">
          <Tag aria-hidden="true" className="size-6 text-gold" />
          Current specials
        </h2>
        <ul className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {active.map((promo) => {
            const product = promo.productId ? productById[promo.productId] : undefined;
            const message = product
              ? productMessage(product)
              : `Hi Chotoo & Sons, I'd like to ask about the ${promo.title} special.`;
            return (
              <li key={promo.id} className="flex flex-col rounded-xl border border-edge bg-panel p-5">
                <p className="font-bold">{promo.title}</p>
                <p className="mt-1 text-sm text-dust">{promo.detail}</p>
                {promo.price ? <p className="mt-2 text-lg font-extrabold text-gold">{promo.price}</p> : null}
                <a href={whatsappLink(message)} target="_blank" rel="noopener noreferrer" className={`${btn.wa} mt-4 self-start`}>
                  <MessageCircle aria-hidden="true" className="size-4" />
                  Ask on WhatsApp
                </a>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
