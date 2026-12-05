import { Clock, MapPin, MessageCircle, Phone, type LucideIcon } from "lucide-react";
import { business, channelHref } from "@/data/contact";
import type { ContactKind } from "@/data/types";

const icons: Record<ContactKind, LucideIcon> = {
  phone: Phone,
  whatsapp: MessageCircle,
  directions: MapPin,
};

export function ContactSection() {
  const hasAnyDetails = business.channels.some((channel) => channel.value !== null);

  return (
    <section id="contact" aria-labelledby="contact-title" className="bg-charcoal text-cream">
      <div className="mx-auto grid max-w-[1240px] gap-10 px-5 py-14 md:px-8 md:py-16 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)] lg:items-center">
        <div>
          <span aria-hidden="true" className="block h-[3px] w-10 bg-yellow" />
          <h2
            id="contact-title"
            className="mt-5 font-display text-[clamp(2rem,4vw,2.9rem)] font-extrabold leading-[1.05] tracking-[-0.02em]"
          >
            Ready for your next project?
          </h2>
          <p className="mt-4 max-w-md text-lg text-on-dark-soft">
            Find the tools and materials you need for the job.
          </p>
          {!hasAnyDetails ? (
            <p className="mt-6 inline-flex items-center gap-2 rounded-sm border border-yellow/40 bg-yellow/10 px-3 py-2 text-sm font-medium text-cream">
              <Clock aria-hidden="true" className="size-4 text-yellow" />
              Awaiting verified business details
            </p>
          ) : null}
        </div>

        <ul className="grid gap-3 sm:grid-cols-3">
          {business.channels.map((channel) => {
            const Icon = icons[channel.kind];
            const body = (
              <>
                <Icon aria-hidden="true" className="size-5 text-yellow" />
                <span className="mt-4 block text-[15px] font-bold">{channel.label}</span>
                <span className="mt-1 block text-[13px] text-on-dark-soft">
                  {channel.value ?? "Details to be confirmed"}
                </span>
              </>
            );
            return (
              <li key={channel.kind}>
                {channel.value ? (
                  <a
                    href={channelHref(channel.kind, channel.value)}
                    className="block h-full rounded-[4px] border border-white/15 bg-white/[0.04] p-5 transition-colors hover:border-yellow"
                    {...(channel.kind === "phone" ? {} : { target: "_blank", rel: "noopener noreferrer" })}
                  >
                    {body}
                  </a>
                ) : (
                  <div
                    className="h-full rounded-[4px] border border-dashed border-white/20 p-5"
                    aria-label={`${channel.label}: details to be confirmed`}
                    role="group"
                  >
                    {body}
                  </div>
                )}
              </li>
            );
          })}
          {business.location || business.hours ? (
            <li className="text-sm text-on-dark-soft sm:col-span-3">
              {[business.location, business.hours].filter(Boolean).join(" · ")}
            </li>
          ) : null}
        </ul>
      </div>
    </section>
  );
}
