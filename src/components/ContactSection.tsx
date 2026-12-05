import { ArrowUpRight, Clock, Globe, MapPin, MessageCircle, Phone, type LucideIcon } from "lucide-react";
import { business, channelHref } from "@/data/contact";
import type { ContactKind } from "@/data/types";

const icons: Record<ContactKind, LucideIcon> = {
  phone: Phone,
  whatsapp: MessageCircle,
  directions: MapPin,
};

export function ContactSection() {
  return (
    <section id="contact" aria-labelledby="contact-title" className="relative bg-charcoal text-cream">
      <div aria-hidden="true" className="hazard-stripe h-2" />
      <div className="mx-auto grid max-w-[1240px] gap-10 px-5 py-14 md:px-8 md:py-20 lg:grid-cols-[minmax(0,0.95fr)_minmax(0,1.2fr)] lg:items-center">
        <div className="reveal">
          <span aria-hidden="true" className="block h-[3px] w-10 bg-yellow" />
          <h2
            id="contact-title"
            className="mt-5 font-display text-[clamp(2.1rem,4.4vw,3.25rem)] font-extrabold leading-[1.02] tracking-[-0.03em]"
          >
            Ready for your <span className="text-yellow">next project?</span>
          </h2>
          <p className="mt-4 max-w-md text-lg text-on-dark-soft">
            Call, WhatsApp or drop in to {business.shortName} in San Juan for the tools and
            materials you need for the job.
          </p>

          <dl className="mt-7 space-y-3 text-[15px]">
            {business.location ? (
              <div className="flex items-start gap-3">
                <dt>
                  <MapPin aria-hidden="true" className="mt-0.5 size-5 text-yellow" />
                  <span className="sr-only">Address</span>
                </dt>
                <dd>{business.location}</dd>
              </div>
            ) : null}
            <div className="flex items-start gap-3">
              <dt>
                <Clock aria-hidden="true" className="mt-0.5 size-5 text-yellow" />
                <span className="sr-only">Opening hours</span>
              </dt>
              <dd className="text-on-dark-soft">
                {business.hours ?? "Opening hours to be confirmed. Please call ahead."}
              </dd>
            </div>
            {business.website ? (
              <div className="flex items-start gap-3">
                <dt>
                  <Globe aria-hidden="true" className="mt-0.5 size-5 text-yellow" />
                  <span className="sr-only">Website</span>
                </dt>
                <dd>{business.website}</dd>
              </div>
            ) : null}
          </dl>
        </div>

        <ul className="reveal grid gap-3 sm:grid-cols-3">
          {business.channels.map((channel, index) => {
            const Icon = icons[channel.kind];
            const featured = index === 0;
            const body = (
              <>
                <span className="flex items-start justify-between">
                  <span
                    className={`grid size-11 place-items-center rounded-full ${
                      featured ? "bg-charcoal text-yellow" : "bg-white/10 text-yellow"
                    }`}
                  >
                    <Icon aria-hidden="true" className="size-5" />
                  </span>
                  <ArrowUpRight
                    aria-hidden="true"
                    className="size-5 opacity-60 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:opacity-100"
                  />
                </span>
                <span className="mt-6 block text-base font-bold">{channel.label}</span>
                <span className={`mt-1 block text-sm ${featured ? "text-charcoal/80" : "text-on-dark-soft"}`}>
                  {channel.display ?? channel.value ?? "Details to be confirmed"}
                </span>
              </>
            );
            return (
              <li key={channel.kind}>
                {channel.value ? (
                  <a
                    href={channelHref(channel.kind, channel.value)}
                    className={`group block h-full rounded-[6px] p-5 transition-[border-color,transform,background-color] duration-300 hover:-translate-y-1 ${
                      featured
                        ? "bg-yellow text-charcoal hover:bg-yellow-deep"
                        : "border border-white/15 bg-white/[0.04] hover:border-yellow"
                    }`}
                    {...(channel.kind === "phone" ? {} : { target: "_blank", rel: "noopener noreferrer" })}
                  >
                    {body}
                  </a>
                ) : (
                  <div
                    className="h-full rounded-[6px] border border-dashed border-white/20 bg-white/[0.02] p-5"
                    aria-label={`${channel.label}: details to be confirmed`}
                    role="group"
                  >
                    {body}
                  </div>
                )}
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
