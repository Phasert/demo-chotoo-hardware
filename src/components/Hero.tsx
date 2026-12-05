import Image from "next/image";
import type { CSSProperties } from "react";
import { ArrowDown, ArrowRight } from "lucide-react";
import { business, channelHref } from "@/data/contact";
import { DepartmentShortcuts, SpotlightCard } from "./HeroControls";

const step = (i: number) => ({ "--i": i }) as CSSProperties;

const headline = ["For all your"];
const primary = business.channels.find((channel) => channel.kind === "phone" && channel.value);

export function Hero() {
  return (
    <section
      id="home"
      aria-labelledby="hero-title"
      className="relative overflow-hidden bg-charcoal text-cream"
    >
      <div className="grid lg:h-[clamp(480px,calc(100svh-260px),640px)] lg:grid-cols-[minmax(0,1.04fr)_minmax(0,1fr)]">
        <div className="flex items-center">
          <div className="w-full px-5 pb-12 pt-12 sm:pt-16 md:px-8 lg:ml-auto lg:max-w-[640px] lg:py-10 lg:pr-12">
            <p
              className="enter flex items-center gap-3 text-xs font-bold uppercase tracking-[0.22em] text-yellow"
              style={step(0)}
            >
              <span aria-hidden="true" className="h-[3px] w-8 bg-yellow" />
              San Juan · Trinidad &amp; Tobago
            </p>

            <h1
              id="hero-title"
              className="mt-6 font-display text-[clamp(2.6rem,7.4vw,4.4rem)] font-extrabold leading-[1.0] tracking-[-0.03em] text-cream"
            >
              {headline.map((line, index) => (
                <span key={line} className="hero-line">
                  <span style={step(index)}>{line}</span>{" "}
                </span>
              ))}
              <span className="hero-line">
                <span style={step(1)} className="relative inline-block">
                  building needs.
                  <span aria-hidden="true" className="hero-underline" />
                </span>
              </span>
            </h1>

            <p
              className="enter mt-6 max-w-[34rem] text-lg leading-relaxed text-on-dark-soft"
              style={step(3)}
            >
              Cement, blocks, paint, plumbing, electrical and tools, from the first block to the final
              coat of paint. Find {business.shortName} at Corner Goose Lane and El Socorro Road, San Juan.
            </p>

            <div className="enter mt-8 flex flex-col gap-3 sm:flex-row" style={step(4)}>
              <a
                href="#products"
                className="group inline-flex min-h-12 items-center justify-center gap-2 rounded-sm bg-yellow px-6 text-[15px] font-bold text-charcoal transition-[background-color,box-shadow] hover:bg-yellow-deep hover:shadow-[0_10px_30px_-10px_rgb(247_195_49/0.6)]"
              >
                Explore Products
                <ArrowRight
                  aria-hidden="true"
                  className="size-4 transition-transform group-hover:translate-x-0.5"
                />
              </a>
              <a
                href="#categories"
                className="group inline-flex min-h-12 items-center justify-center gap-2 rounded-sm border border-white/25 px-6 text-[15px] font-semibold text-cream transition-colors hover:border-cream hover:bg-white/5"
              >
                Browse Categories
                <ArrowDown
                  aria-hidden="true"
                  className="size-4 transition-transform group-hover:translate-y-0.5"
                />
              </a>
            </div>

            {primary ? (
              <p className="enter mt-5 text-sm text-on-dark-soft" style={step(4)}>
                Prefer to talk?{" "}
                <a
                  href={channelHref(primary.kind, primary.value!)}
                  className="font-semibold text-cream underline decoration-yellow decoration-2 underline-offset-4 hover:text-yellow"
                >
                  Call {primary.display}
                </a>
              </p>
            ) : null}

            <div
              className="enter mt-8 hidden border-t border-white/10 pt-6 sm:block lg:[@media(max-height:820px)]:!hidden"
              style={step(5)}
            >
              <DepartmentShortcuts />
            </div>
          </div>
        </div>

        <div className="relative aspect-[4/3] overflow-hidden sm:aspect-[16/9] lg:aspect-auto lg:h-full">
          <div className="hero-photo absolute inset-0">
            <Image
              src="/images/workshop.webp"
              alt="Organised workshop bench with a cordless drill, claw hammer and safety glasses in front of a pegboard of hand tools"
              fill
              preload
              sizes="(min-width: 1024px) 50vw, 100vw"
              className="object-cover object-[62%_50%]"
            />
          </div>
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_top,rgb(10_35_20/0.55),transparent_45%)] lg:bg-[linear-gradient(to_right,rgb(18_52_31/0.55),transparent_22%),linear-gradient(to_top,rgb(10_35_20/0.5),transparent_40%)]"
          />
          <span aria-hidden="true" className="hero-seam absolute inset-y-0 left-0 hidden w-1 bg-yellow lg:block" />
          <p className="absolute right-3 top-3 rounded-sm bg-charcoal/80 px-2.5 py-1 text-[11px] font-medium text-on-dark-soft">
            Illustrative image
          </p>
          <div className="absolute bottom-4 left-4 right-4 sm:bottom-6 sm:left-6 sm:right-auto lg:bottom-8 lg:left-8">
            <SpotlightCard />
          </div>
        </div>
      </div>
    </section>
  );
}
