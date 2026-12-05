"use client";

import { useEffect, useRef, useState } from "react";
import { Menu, Phone, X } from "lucide-react";
import { channelHref, navLinks, primaryContact } from "@/data/contact";
import { Wordmark } from "./Wordmark";

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const toggleRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        toggleRef.current?.focus();
      }
    };
    const onResize = () => {
      if (window.matchMedia("(min-width: 768px)").matches) setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    window.addEventListener("resize", onResize);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("resize", onResize);
    };
  }, [open]);

  return (
    <header className="sticky top-0 z-40 border-b border-white/10 bg-charcoal/95 backdrop-blur-sm supports-[backdrop-filter]:bg-charcoal/90">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-3 focus:z-50 focus:rounded focus:bg-yellow focus:px-4 focus:py-2 focus:font-semibold focus:text-charcoal"
      >
        Skip to content
      </a>
      <div className="mx-auto flex h-[68px] max-w-[1240px] items-center justify-between px-5 md:px-8">
        <a href="#home" aria-label="Chotoo Hardware, back to top" className="rounded-sm">
          <Wordmark />
        </a>

        <nav aria-label="Primary" className="hidden md:block">
          <ul className="flex items-center gap-1">
            {navLinks.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="rounded-sm px-3 py-2 text-[15px] font-medium text-on-dark-soft transition-colors hover:text-cream"
                >
                  {link.label}
                </a>
              </li>
            ))}
            {primaryContact?.value ? (
              <li className="ml-3">
                <a
                  href={channelHref(primaryContact.kind, primaryContact.value)}
                  className="inline-flex items-center gap-2 rounded-sm bg-yellow px-4 py-2.5 text-sm font-bold text-charcoal hover:bg-yellow-deep"
                >
                  <Phone aria-hidden="true" className="size-4" />
                  {primaryContact.label}
                </a>
              </li>
            ) : null}
          </ul>
        </nav>

        <button
          ref={toggleRef}
          type="button"
          className="-mr-2 grid size-11 place-items-center rounded-sm text-cream md:hidden"
          aria-expanded={open}
          aria-controls="mobile-nav"
          onClick={() => setOpen((value) => !value)}
        >
          <span className="sr-only">{open ? "Close menu" : "Open menu"}</span>
          {open ? <X aria-hidden="true" className="size-6" /> : <Menu aria-hidden="true" className="size-6" />}
        </button>
      </div>

      <nav
        id="mobile-nav"
        aria-label="Mobile"
        hidden={!open}
        className="border-t border-white/10 bg-charcoal md:hidden"
      >
        <ul className="mx-auto max-w-[1240px] px-5 py-3">
          {navLinks.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                onClick={() => setOpen(false)}
                className="flex min-h-12 items-center border-b border-white/5 text-base font-medium text-cream last:border-0"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
