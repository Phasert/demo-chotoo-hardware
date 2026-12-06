import type { CSSProperties } from "react";
import { ArrowUpRight, Clock, MapPin } from "lucide-react";
import { business, channelHref } from "@/data/contact";
import { generalMessage, whatsappLink } from "@/lib/whatsapp";
import { channelIcons } from "./ChannelIcons";
import { OpeningHours } from "./OpeningHours";

const cardStyle = {
  phone: "bg-gold text-ink hover:bg-gold-deep",
  whatsapp: "bg-wa text-ink hover:bg-wa-deep",
  directions: "border border-edge bg-panel hover:border-gold",
  facebook: "border border-edge bg-panel hover:border-gold",
} as const;

export function ContactSection() {
  return (
    <section id="contact" aria-labelledby="contact-title" className="bg-charcoal">
      <div className="mx-auto grid max-w-[1240px] gap-10 px-5 py-12 md:px-8 md:py-20 lg:grid-cols-[minmax(0,0.95fr)_minmax(0,1.2fr)] lg:gap-14">
        <div className="reveal">
          <p className="flex items-center gap-2.5 text-xs font-bold uppercase tracking-[0.22em] text-gold">
            <span aria-hidden="true" className="h-[3px] w-6 bg-gold" />
            Visit or get in touch
          </p>
          <h2
            id="contact-title"
            className="mt-2.5 font-display text-[clamp(2.4rem,6vw,4rem)] font-extrabold uppercase leading-[0.92]"
          >
            Ready for your <span className="text-gold">next project?</span>
          </h2>
          <p className="mt-4 max-w-md text-lg text-dust">
            Call, WhatsApp or drop in to {business.name} in San Juan for the tools and materials you need.
          </p>

          {business.location ? (
            <p className="mt-6 flex items-start gap-3 text-[15px]">
              <MapPin aria-hidden="true" className="mt-0.5 size-5 shrink-0 text-gold" />
              <span>
                <span className="sr-only">Address: </span>
                {business.location}
              </span>
            </p>
          ) : null}

          <div id="hours" className="mt-7 scroll-mt-24">
            <h3 className="flex items-center gap-2.5 text-sm font-bold uppercase tracking-[0.16em] text-gold">
              <Clock aria-hidden="true" className="size-4" />
              Opening Hours
            </h3>
            <div className="mt-3">
              <OpeningHours />
            </div>
          </div>
        </div>

        <ul className="reveal grid content-start gap-3 sm:grid-cols-2" style={{ "--i": 1 } as CSSProperties}>
          {business.channels.map((channel) => {
            const Icon = channelIcons[channel.kind];
            if (!channel.value) return null;
            const solid = channel.kind === "phone" || channel.kind === "whatsapp";
            const href =
              channel.kind === "whatsapp" ? whatsappLink(generalMessage) : channelHref(channel.kind, channel.value);
            return (
              <li key={channel.kind}>
                <a
                  href={href}
                  className={`group block h-full rounded-xl p-5 shadow-[0_20px_44px_-28px_rgb(0_0_0/0.9)] transition-[border-color,transform,background-color] duration-300 hover:-translate-y-1 motion-reduce:hover:translate-y-0 sm:p-6 ${cardStyle[channel.kind]}`}
                  {...(channel.kind === "phone" ? {} : { target: "_blank", rel: "noopener noreferrer" })}
                >
                  <span className="flex items-start justify-between">
                    <span
                      className={`grid size-11 place-items-center rounded-full ${
                        solid ? "bg-ink/15" : "bg-gold/15 text-gold"
                      }`}
                    >
                      <Icon aria-hidden="true" className="size-5" />
                    </span>
                    <ArrowUpRight
                      aria-hidden="true"
                      className="size-5 opacity-60 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:opacity-100"
                    />
                  </span>
                  <span className="mt-6 block font-display text-2xl font-extrabold uppercase leading-none">
                    {channel.label}
                  </span>
                  <span className={`mt-1.5 block text-sm ${solid ? "text-ink/75" : "text-dust"}`}>
                    {channel.display ?? channel.value}
                  </span>
                </a>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
