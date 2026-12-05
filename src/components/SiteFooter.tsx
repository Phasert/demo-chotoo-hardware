import { navLinks } from "@/data/contact";
import { Wordmark } from "./Wordmark";

export function SiteFooter() {
  return (
    <footer className="border-t border-white/10 bg-charcoal-deep text-on-dark-soft">
      <div className="mx-auto max-w-[1240px] px-5 py-10 md:px-8">
        <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
          <Wordmark />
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
            Concept demonstration prepared for discussion. This is not an official Chotoo Hardware
            website and has not been approved or launched by the business. Products, departments and
            brands are illustrative; photography is illustrative and does not show Chotoo Hardware
            premises or stock. Brand marks belong to their respective owners.
          </p>
          <p className="shrink-0 text-white/45">Website concept by RS Technology Group.</p>
        </div>
      </div>
    </footer>
  );
}
