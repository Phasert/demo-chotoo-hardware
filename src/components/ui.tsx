import type { ReactNode } from "react";

/** Button looks shared across sections. */
const base =
  "inline-flex min-h-12 items-center justify-center gap-2 rounded-md px-5 text-[15px] font-bold transition-[background-color,border-color,color,transform] duration-200 active:scale-[0.98]";

export const btn = {
  call: `${base} bg-gold text-ink hover:bg-gold-deep`,
  wa: `${base} bg-wa text-ink hover:bg-wa-deep`,
  ghost: `${base} border border-edge bg-panel/60 text-bone hover:border-gold hover:text-gold`,
};

/** Thin hazard-stripe divider between sections. */
export function HazardDivider() {
  return <div aria-hidden="true" className="hazard h-1.5" />;
}

export function SectionHeading({
  eyebrow,
  title,
  id,
  children,
  focusTarget = false,
}: {
  eyebrow: string;
  title: ReactNode;
  id: string;
  children?: ReactNode;
  focusTarget?: boolean;
}) {
  return (
    <div className="reveal max-w-2xl">
      <p className="flex items-center gap-2.5 text-xs font-bold uppercase tracking-[0.22em] text-gold">
        <span aria-hidden="true" className="h-[3px] w-6 bg-gold" />
        {eyebrow}
      </p>
      <h2
        id={id}
        tabIndex={focusTarget ? -1 : undefined}
        data-focus-target={focusTarget ? "" : undefined}
        className="mt-2.5 font-display text-[clamp(2.2rem,5.4vw,3.6rem)] font-extrabold uppercase leading-[0.95] tracking-[0.005em] focus:outline-none"
      >
        {title}
      </h2>
      {children}
    </div>
  );
}
