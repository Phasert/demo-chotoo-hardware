export function Wordmark({ className = "" }: { className?: string }) {
  return (
    <span className={`inline-flex items-center gap-2.5 ${className}`}>
      <span
        aria-hidden="true"
        className="grid size-8 place-items-center rounded-[3px] bg-yellow font-display text-[17px] font-black leading-none text-charcoal"
      >
        C
      </span>
      <span className="flex flex-col leading-none">
        <span className="font-display text-[17px] font-extrabold tracking-[0.06em] text-cream">
          CHOTOO
        </span>
        <span className="mt-1 text-[10px] font-semibold tracking-[0.32em] text-on-dark-soft">
          HARDWARE
        </span>
      </span>
    </span>
  );
}
