import { navLinks } from "@/data/contact";
import { Wordmark } from "./Wordmark";

/**
 * Slim closing bar. Address, hours and contact links live in the Contact
 * section directly above, so they are not repeated here.
 */
export function SiteFooter() {
  return (
    <footer className="border-t border-edge bg-ink pb-[calc(76px+env(safe-area-inset-bottom))] text-dust md:pb-0">
      <div className="mx-auto flex max-w-[1240px] flex-col gap-5 px-5 py-7 md:flex-row md:items-center md:justify-between md:px-8">
        <Wordmark />
        <nav aria-label="Footer">
          <ul className="flex flex-wrap gap-x-6 gap-y-1">
            {navLinks.map((link) => (
              <li key={link.href}>
                <a href={link.href} className="inline-flex min-h-9 items-center text-sm transition-colors hover:text-bone">
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
      <div className="border-t border-edge">
        <div className="mx-auto flex max-w-[1240px] flex-col gap-1.5 px-5 py-4 text-[12px] leading-relaxed text-muted md:flex-row md:justify-between md:gap-8 md:px-8">
          <p>
            Website concept for Chotoo &amp; Sons, not yet a live site. Contact details from the store&apos;s
            public Facebook page.
          </p>
          <p className="shrink-0">Concept by RS Technology Group</p>
        </div>
      </div>
    </footer>
  );
}
