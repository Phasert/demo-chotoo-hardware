"use client";

import { useEffect, useRef, useState } from "react";
import { Menu, MessageCircle, Phone, X } from "lucide-react";
import { business, channelHref, navLinks, primaryContact } from "@/data/contact";
import { Wordmark } from "./Wordmark";

const quickContacts = business.channels.filter(
  (channel) => (channel.kind === "phone" || channel.kind === "whatsapp") && channel.value,
);

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState<string>("#home");
  const [scrolled, setScrolled] = useState(false);
  const toggleRef = useRef<HTMLButtonElement>(null);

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
    const onScroll = () => setScrolled(window.scrollY > 8);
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
      className={`sticky top-0 z-40 border-b bg-charcoal/95 backdrop-blur-sm transition-[box-shadow,border-color] duration-300 supports-[backdrop-filter]:bg-charcoal/90 ${
        scrolled ? "border-white/5 shadow-[0_10px_30px_-12px_rgb(0_0_0/0.5)]" : "border-white/10"
      }`}
    >
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-3 focus:z-50 focus:rounded focus:bg-yellow focus:px-4 focus:py-2 focus:font-semibold focus:text-charcoal"
      >
        Skip to content
      </a>
      <div className="mx-auto flex h-[68px] max-w-[1240px] items-center justify-between px-5 md:px-8">
        <a href="#home" aria-label="Chotoo & Sons General Hardware, back to top" className="rounded-sm">
          <Wordmark />
        </a>

        <nav aria-label="Primary" className="hidden md:block">
          <ul className="flex items-center gap-1">
            {navLinks.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  aria-current={active === link.href ? "location" : undefined}
                  className="nav-link relative rounded-sm px-3 py-2 text-[15px] font-medium text-on-dark-soft transition-colors hover:text-cream aria-[current=location]:text-cream"
                >
                  {link.label}
                </a>
              </li>
            ))}
            {primaryContact?.value ? (
              <li className="ml-3 hidden lg:list-item">
                <a
                  href={channelHref(primaryContact.kind, primaryContact.value)}
                  className="inline-flex items-center gap-2 rounded-sm bg-yellow px-4 py-2.5 text-sm font-bold text-charcoal transition-colors hover:bg-yellow-deep"
                >
                  <Phone aria-hidden="true" className="size-4" />
                  {primaryContact.display ?? primaryContact.label}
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
        {quickContacts.length ? (
          <div className="mx-auto grid max-w-[1240px] grid-cols-2 gap-2 px-5 pb-4">
            {quickContacts.map((channel) => (
              <a
                key={channel.kind}
                href={channelHref(channel.kind, channel.value!)}
                className={`inline-flex min-h-12 items-center justify-center gap-2 rounded-sm text-sm font-bold ${
                  channel.kind === "phone" ? "bg-yellow text-charcoal" : "border border-white/20 text-cream"
                }`}
                {...(channel.kind === "phone" ? {} : { target: "_blank", rel: "noopener noreferrer" })}
              >
                {channel.kind === "phone" ? (
                  <Phone aria-hidden="true" className="size-4" />
                ) : (
                  <MessageCircle aria-hidden="true" className="size-4" />
                )}
                {channel.label}
              </a>
            ))}
          </div>
        ) : null}
      </nav>
    </header>
  );
}
