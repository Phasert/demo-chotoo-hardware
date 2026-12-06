/**
 * Text wordmark with a simple house mark that nods to the store's logo
 * (green ring, yellow sun, house). Swap for the official logo file once supplied.
 */
export function HouseMark({ className = "size-9" }: { className?: string }) {
  return (
    <svg viewBox="0 0 40 40" aria-hidden="true" className={className}>
      <circle cx="20" cy="20" r="19" fill="#2f9e4a" />
      <circle cx="20" cy="20" r="15" fill="#f7c331" />
      <path d="M8.5 22.5 20 12.5l11.5 10" fill="none" stroke="#12341f" strokeWidth="3" strokeLinejoin="round" />
      <path d="M12 21.5V30h16v-8.5L20 14.8z" fill="#12341f" />
      <rect x="17.8" y="23.5" width="4.4" height="6.5" fill="#f7c331" />
    </svg>
  );
}

export function Wordmark({ className = "" }: { className?: string }) {
  return (
    <span className={`inline-flex items-center gap-2.5 ${className}`}>
      <HouseMark />
      <span className="flex flex-col leading-none">
        <span className="font-display text-[21px] font-extrabold uppercase leading-none tracking-[0.03em] text-bone">
          CHOTOO <span className="text-gold">&amp;</span> SONS
        </span>{" "}
        <span className="mt-1 text-[9.5px] font-semibold tracking-[0.26em] text-dust">
          GENERAL HARDWARE
        </span>
      </span>
    </span>
  );
}
