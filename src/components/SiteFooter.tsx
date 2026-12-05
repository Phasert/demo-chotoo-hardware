import { business, channelHref, navLinks } from "@/data/contact";
import { Wordmark } from "./Wordmark";

export function SiteFooter() {
  const phone = business.channels.find((c) => c.kind === "phone" && c.value);
  const whatsapp = business.channels.find((c) => c.kind === "whatsapp" && c.value);

  return (
    <footer className="border-t border-white/10 bg-charcoal-deep text-on-dark-soft">
      <div className="mx-auto max-w-[1240px] px-5 py-10 md:px-8">
        <div className="flex flex-col gap-6 md:flex-row md:items-start md:justify-between">
          <div>
            <Wordmark />
            <p className="mt-4 text-sm font-semibold uppercase tracking-[0.14em] text-yellow">
              {business.tagline}
            </p>
            <p className="mt-2 max-w-sm text-sm leading-relaxed">
              {business.location}
              {phone || whatsapp ? <br /> : null}
              {phone ? (
                <a href={channelHref(phone.kind, phone.value!)} className="hover:text-cream">
                  Tel {phone.display}
                </a>
              ) : null}
              {phone && whatsapp ? " · " : null}
              {whatsapp ? (
                <a
                  href={channelHref(whatsapp.kind, whatsapp.value!)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-cream"
                >
                  WhatsApp {whatsapp.display}
                </a>
              ) : null}
            </p>
          </div>
          <nav aria-label="Footer">
            <ul className="flex flex-wrap gap-x-6 gap-y-1">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="inline-flex min-h-10 items-center text-sm transition-colors hover:text-cream"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        <div className="mt-8 flex flex-col gap-3 border-t border-white/10 pt-6 text-[13px] leading-relaxed md:flex-row md:items-start md:justify-between md:gap-10">
          <p className="max-w-3xl">
            Concept demonstration prepared for discussion. This is not an official {business.name}{" "}
            website and has not been approved or launched by the business. Contact details are taken
            from the business&apos;s public Facebook page. Products, departments and brands are
            illustrative; photography is illustrative and does not show the store&apos;s premises or
            stock. Brand marks belong to their respective owners.
          </p>
          <p className="shrink-0 text-white/45">Website concept by RS Technology Group.</p>
        </div>
      </div>
    </footer>
  );
}
