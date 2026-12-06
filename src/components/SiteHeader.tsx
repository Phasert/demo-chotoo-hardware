"use client";

import { useEffect, useRef, useState } from "react";
import { ListChecks, Menu, Phone, X } from "lucide-react";
import { channelHref, navLinks, primaryContact } from "@/data/contact";
import { countItems, useQuoteList } from "@/lib/quote-list";
import { Wordmark } from "./Wordmark";

function ListButton({ count, className = "" }: { count: number; className?: string }) {
  return (
    <a
      href="#quote"
      className={`relative grid size-11 place-items-center rounded-md border border-edge text-bone transition-colors hover:border-gold hover:text-gold ${className}`}
    >
      <ListChecks aria-hidden="true" className="size-5" />
      <span className="sr-only">Quote list, {count} {count === 1 ? "item" : "items"}</span>
      {count > 0 ? (
        <span
          aria-hidden="true"
          className="absolute -right-1.5 -top-1.5 grid min-w-5 place-items-center rounded-full bg-gold px-1 text-[11px] font-extrabold leading-5 text-ink"
        >
          {count}
        </span>
      ) : null}
    </a>
  );
}

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState<string>("#home");
  const [scrolled, setScrolled] = useState(false);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const count = countItems(useQuoteList());

  // Scrollspy: highlight the section crossing the middle band of the viewport.
  useEffect(() => {
    const sections = navLinks
      .map((link) => document.querySelector<HTMLElement>(link.href))
      .filter((el): el is HTMLElement => el !== null);
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActive(`#${entry.target.id}`);
        }
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    sections.forEach((section) => observer.observe(section));
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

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
    <header
      data-scrolled={scrolled || undefined}
      className={`site-header sticky top-0 z-40 border-b ${
        scrolled
          ? "border-white/5 bg-ink/70 shadow-[0_12px_30px_-14px_rgb(0_0_0/0.7)] backdrop-blur-md"
          : "border-edge/60 bg-charcoal"
      }`}
    >
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-3 focus:z-50 focus:rounded focus:bg-gold focus:px-4 focus:py-2 focus:font-semibold focus:text-ink"
      >
        Skip to content
      </a>
      <div
        className={`site-header-bar mx-auto flex max-w-[1240px] items-center justify-between gap-4 px-5 md:px-8 ${
          scrolled ? "h-14" : "h-[68px]"
        }`}
      >
        <a href="#home" aria-label="Chotoo & Sons, back to top" className="rounded-sm">
          <Wordmark />
        </a>

        <nav aria-label="Primary" className="hidden md:block">
          <ul className="flex items-center gap-1">
            {navLinks.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  aria-current={active === link.href ? "location" : undefined}
                  className="nav-link relative rounded-sm px-3 py-2 text-[15px] font-medium text-dust transition-colors hover:text-bone aria-[current=location]:text-bone"
                >
                  {link.label}
                </a>
              </li>
            ))}
            <li className="ml-2">
              <ListButton count={count} />
            </li>
            {primaryContact.value ? (
              <li className="ml-2 hidden lg:list-item">
                <a
                  href={channelHref(primaryContact.kind, primaryContact.value)}
                  className="inline-flex min-h-11 items-center gap-2 rounded-md bg-gold px-4 text-sm font-bold text-ink transition-colors hover:bg-gold-deep"
                >
                  <Phone aria-hidden="true" className="size-4" />
                  {primaryContact.display}
                </a>
              </li>
            ) : null}
          </ul>
        </nav>

        <div className="flex items-center gap-2 md:hidden">
          <ListButton count={count} />
          <button
            ref={toggleRef}
            type="button"
            className="grid size-11 place-items-center rounded-md text-bone"
            aria-expanded={open}
            aria-controls="mobile-nav"
            onClick={() => setOpen((value) => !value)}
          >
            <span className="sr-only">{open ? "Close menu" : "Open menu"}</span>
            {open ? <X aria-hidden="true" className="size-6" /> : <Menu aria-hidden="true" className="size-6" />}
          </button>
        </div>
      </div>

      <nav id="mobile-nav" aria-label="Mobile" hidden={!open} className="border-t border-edge bg-charcoal md:hidden">
        <ul className="mx-auto max-w-[1240px] px-5 py-2">
          {navLinks.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                onClick={() => setOpen(false)}
                className="flex min-h-12 items-center border-b border-edge/60 font-display text-xl font-bold uppercase tracking-wide text-bone last:border-0"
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
