import Image from "next/image";
import type { CSSProperties } from "react";
import { ArrowDown, ArrowRight } from "lucide-react";

const step = (i: number) => ({ "--i": i }) as CSSProperties;

const departments = ["Power tools", "Hand tools", "Building materials", "Plumbing", "Electrical", "Paint"];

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
              Tools · Materials · Hardware
            </p>
            <h1
              id="hero-title"
              className="enter mt-6 font-display text-[clamp(2.6rem,7.4vw,4.4rem)] font-extrabold leading-[0.98] tracking-[-0.025em] text-cream"
              style={step(1)}
            >
              Everything you need to get the job done.
            </h1>
            <p
              className="enter mt-6 max-w-[34rem] text-lg leading-relaxed text-on-dark-soft"
              style={step(2)}
            >
              Explore tools, building materials and hardware essentials for your next project, from
              the first block to the final coat of paint.
            </p>
            <div
              className="enter mt-9 flex flex-col gap-3 sm:flex-row"
              style={step(3)}
            >
              <a
                href="#products"
                className="group inline-flex min-h-12 items-center justify-center gap-2 rounded-sm bg-yellow px-6 text-[15px] font-bold text-charcoal transition-colors hover:bg-yellow-deep"
              >
                Explore Products
                <ArrowRight
                  aria-hidden="true"
                  className="size-4 transition-transform group-hover:translate-x-0.5"
                />
              </a>
              <a
                href="#categories"
                className="inline-flex min-h-12 items-center justify-center gap-2 rounded-sm border border-white/25 px-6 text-[15px] font-semibold text-cream transition-colors hover:border-cream hover:bg-white/5"
              >
                Browse Categories
                <ArrowDown aria-hidden="true" className="size-4" />
              </a>
            </div>
            <ul
              className="enter mt-10 hidden flex-wrap gap-x-4 gap-y-2 border-t lg:[@media(max-height:820px)]:!hidden border-white/10 pt-6 text-sm text-on-dark-soft sm:flex"
              style={step(4)}
              aria-label="Departments"
            >
              {departments.map((name) => (
                <li key={name} className="flex items-center gap-2">
                  <span aria-hidden="true" className="size-1.5 rounded-full bg-yellow/80" />
                  {name}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="enter-image relative aspect-[4/3] sm:aspect-[16/9] lg:aspect-auto lg:h-full">
          <Image
            src="/images/workshop.webp"
            alt="Organised workshop bench with a cordless drill, claw hammer and safety glasses in front of a pegboard of hand tools"
            fill
            preload
            sizes="(min-width: 1024px) 50vw, 100vw"
            className="object-cover object-[62%_50%]"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 left-0 hidden w-24 bg-gradient-to-r from-charcoal/60 to-transparent lg:block"
          />
          <p className="absolute bottom-3 right-3 rounded-sm bg-charcoal/80 px-2.5 py-1 text-[11px] font-medium text-on-dark-soft">
            Illustrative image
          </p>
        </div>
      </div>
    </section>
  );
}
