"use client";

import { useRef, useState, type CSSProperties } from "react";
import { Check, MessageCircle, Pipette } from "lucide-react";
import { whatsappLink } from "@/lib/whatsapp";
import { SectionHeading, btn } from "./ui";

/**
 * Plain descriptive shade names only: these are preview colours, not the
 * Kaleidoscope colour chart, which the store has in person.
 */
const swatches = [
  { id: "white", name: "Soft white", hex: "#efece4" },
  { id: "sky", name: "Sky blue", hex: "#8fbfe0" },
  { id: "sage", name: "Sage green", hex: "#9fb79a" },
  { id: "sun", name: "Sunshine yellow", hex: "#f2cf63" },
  { id: "coral", name: "Coral", hex: "#ec8c74" },
  { id: "grey", name: "Warm grey", hex: "#a69e94" },
];

type Shade = { id: string; name: string; hex: string };

const BANDS = 5; // the wall is 600 units wide, painted in 120-unit strokes

/** Paint roller drawn around its own centre, so the path animation only moves it. */
function Roller({ colour }: { colour: string }) {
  return (
    <g className="paint-roller">
      <g transform="rotate(-4)">
        <path d="M58 0 H70 V30 L30 66" fill="none" stroke="#c7ccd1" strokeWidth="5" strokeLinejoin="round" />
        <line x1="30" y1="66" x2="12" y2="112" stroke="#15181b" strokeWidth="14" strokeLinecap="round" />
        <line x1="27" y1="72" x2="24" y2="80" stroke="#f7c331" strokeWidth="14" />
        <rect x="-58" y="-16" width="116" height="32" rx="14" fill={colour} />
        <rect x="-58" y="-16" width="116" height="32" rx="14" fill="url(#sleeve)" />
        <rect x="-60" y="-12" width="6" height="24" rx="3" fill="#9aa0a6" />
        <rect x="54" y="-12" width="6" height="24" rx="3" fill="#9aa0a6" />
      </g>
    </g>
  );
}

function Room({ from, to, coat }: { from: string; to: string; coat: number }) {
  return (
    <svg viewBox="0 0 600 400" role="img" aria-label="Living room with the walls painted in the chosen colour" className="block h-auto w-full">
      <defs>
        <radialGradient id="sun" cx="0.72" cy="0.3" r="0.75">
          <stop offset="0" stopColor="#fff8e6" stopOpacity="0.32" />
          <stop offset="0.55" stopColor="#fff8e6" stopOpacity="0" />
          <stop offset="1" stopColor="#000" stopOpacity="0.22" />
        </radialGradient>
        <linearGradient id="beam" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#fff6d8" stopOpacity="0.34" />
          <stop offset="1" stopColor="#fff6d8" stopOpacity="0" />
        </linearGradient>
        <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#9fd0f0" />
          <stop offset="1" stopColor="#e3f3fb" />
        </linearGradient>
        <linearGradient id="floor" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#7a5a3e" />
          <stop offset="1" stopColor="#9b7652" />
        </linearGradient>
        <linearGradient id="sleeve" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#fff" stopOpacity="0.45" />
          <stop offset="0.4" stopColor="#fff" stopOpacity="0" />
          <stop offset="1" stopColor="#000" stopOpacity="0.3" />
        </linearGradient>
        <radialGradient id="lampGlow" cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" stopColor="#ffe7a8" stopOpacity="0.55" />
          <stop offset="1" stopColor="#ffe7a8" stopOpacity="0" />
        </radialGradient>
        <pattern id="boards" width="150" height="25" patternUnits="userSpaceOnUse">
          <path d="M0 24.5 H150 M60 0 V25" stroke="#3d2a1a" strokeOpacity="0.35" strokeWidth="1" />
        </pattern>
        <filter id="texture" x="0" y="0" width="100%" height="100%">
          <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" stitchTiles="stitch" />
          <feColorMatrix values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 0.9 -0.38" />
        </filter>
        <filter id="soft" x="-30%" y="-30%" width="160%" height="160%">
          <feGaussianBlur stdDeviation="9" />
        </filter>
      </defs>

      {/* Wall: the old colour, then the new coat rolled on in vertical strokes. */}
      <rect x="0" y="0" width="600" height="300" fill={from} />
      {coat > 0 ? (
        <g key={coat}>
          {Array.from({ length: BANDS }, (_, b) => (
            <rect
              key={b}
              className="paint-band"
              data-up={b % 2 === 1 || undefined}
              style={{ "--b": b } as CSSProperties}
              x={b * 120 - 0.5}
              y="0"
              width="121"
              height="300"
              fill={to}
            />
          ))}
          <rect className="paint-wet" x="0" y="0" width="600" height="300" fill="#fff" />
        </g>
      ) : null}
      <rect x="0" y="0" width="600" height="300" filter="url(#texture)" opacity="0.3" />
      <rect x="0" y="0" width="600" height="300" fill="url(#sun)" />
      <polygon points="0,0 64,26 64,290 0,300" fill="#000" opacity="0.14" />
      <polygon points="600,0 536,26 536,290 600,300" fill="#000" opacity="0.1" />

      {/* Cornice */}
      <rect x="0" y="0" width="600" height="12" fill="#f4f1e8" />
      <rect x="0" y="12" width="600" height="4" fill="#000" opacity="0.08" />

      {/* Window and the light it throws */}
      <rect x="356" y="52" width="138" height="128" rx="3" fill="#f7f5f0" />
      <rect x="364" y="60" width="122" height="112" fill="url(#sky)" />
      <line x1="425" y1="60" x2="425" y2="172" stroke="#f7f5f0" strokeWidth="6" />
      <line x1="364" y1="116" x2="486" y2="116" stroke="#f7f5f0" strokeWidth="6" />
      <rect x="348" y="178" width="154" height="8" rx="2" fill="#f4f1e8" />
      <polygon points="364,186 486,186 430,400 230,400" fill="url(#beam)" />

      {/* Picture in the store's colours */}
      <rect x="124" y="64" width="122" height="88" rx="3" fill="#1b1e21" />
      <rect x="131" y="71" width="108" height="74" fill="#f6f3e6" />
      <rect x="131" y="113" width="108" height="32" fill="#2f9e4a" />
      <circle cx="205" cy="96" r="13" fill="#f7c331" />
      <path d="M131 125 L160 102 L186 125 Z" fill="#12341f" />

      {/* Floor lamp, glowing */}
      <circle cx="58" cy="150" r="70" fill="url(#lampGlow)" />
      <line x1="58" y1="150" x2="58" y2="292" stroke="#2a2e32" strokeWidth="4" />
      <ellipse cx="58" cy="294" rx="18" ry="4" fill="#2a2e32" />
      <path d="M36 150 L44 116 H72 L80 150 Z" fill="#f1e2bd" />
      <path d="M36 150 H80" stroke="#d9c697" strokeWidth="2" />

      {/* Skirting and floor */}
      <rect x="0" y="288" width="600" height="12" fill="#f4f1e8" />
      <rect x="0" y="298" width="600" height="2" fill="#000" opacity="0.12" />
      <rect x="0" y="300" width="600" height="100" fill="url(#floor)" />
      <rect x="0" y="300" width="600" height="100" fill="url(#boards)" />

      {/* Rug and sofa shadow */}
      <path d="M92 318 H392 L420 372 H64 Z" fill="#efe9d8" opacity="0.9" />
      <path d="M92 318 H392 L420 372 H64 Z" fill="none" stroke="#2f9e4a" strokeWidth="3" strokeDasharray="2 6" opacity="0.6" />
      <ellipse cx="240" cy="300" rx="150" ry="14" fill="#000" opacity="0.45" filter="url(#soft)" />

      {/* Sofa */}
      <rect x="118" y="190" width="244" height="58" rx="14" fill="#2f353b" />
      <rect x="112" y="236" width="256" height="50" rx="10" fill="#3a4047" />
      <rect x="126" y="232" width="112" height="30" rx="9" fill="#444b53" />
      <rect x="242" y="232" width="112" height="30" rx="9" fill="#444b53" />
      <rect x="96" y="222" width="38" height="70" rx="12" fill="#353b42" />
      <rect x="346" y="222" width="38" height="70" rx="12" fill="#353b42" />
      <rect x="146" y="200" width="46" height="38" rx="9" fill="#f7c331" transform="rotate(-8 169 219)" />
      <rect x="294" y="200" width="46" height="38" rx="9" fill="#2f9e4a" transform="rotate(7 317 219)" />
      <rect x="132" y="286" width="9" height="14" rx="2" fill="#1d1f22" />
      <rect x="339" y="286" width="9" height="14" rx="2" fill="#1d1f22" />

      {/* Plant */}
      <ellipse cx="478" cy="298" rx="30" ry="5" fill="#000" opacity="0.35" filter="url(#soft)" />
      <path d="M456 246 H500 L494 296 H462 Z" fill="#d8d2c2" />
      <rect x="454" y="242" width="48" height="8" rx="3" fill="#e9e4d6" />
      <path d="M478 244 C470 210 440 200 432 176 C458 182 474 200 478 222 C480 196 492 172 516 164 C510 192 492 214 478 244 Z" fill="#3f8a4a" />
      <path d="M478 244 C462 228 452 214 446 196 C466 204 476 222 478 244 Z" fill="#5fae5f" />
      <path d="M478 244 C496 226 510 214 524 206 C516 228 500 238 478 244 Z" fill="#2f7a3c" />

      {coat > 0 ? <Roller key={`r${coat}`} colour={to} /> : null}
    </svg>
  );
}

/** Tap a swatch and a roller repaints the room; then ask the store about that shade. */
export function PaintPreview() {
  const [selected, setSelected] = useState<Shade>(swatches[2]);
  const [wall, setWall] = useState({ from: swatches[2].hex, to: swatches[2].hex, coat: 0 });
  const [custom, setCustom] = useState("#3f7fbf");
  const pending = useRef<ReturnType<typeof setTimeout> | null>(null);

  const paint = (shade: Shade) => {
    setSelected(shade);
    setWall((current) => (current.to === shade.hex ? current : { from: current.to, to: shade.hex, coat: current.coat + 1 }));
  };

  const customShade = (hex: string): Shade => ({ id: "custom", name: `Your colour ${hex.toUpperCase()}`, hex });

  const message =
    selected.id === "custom"
      ? `Hi Chotoo & Sons, do you have Kaleidoscope Supreme Latex Emulsion in a shade close to ${selected.hex.toUpperCase()}, or can you suggest the nearest colour? What's the current price per gallon?`
      : `Hi Chotoo & Sons, do you have Kaleidoscope Supreme Latex Emulsion in a ${selected.name.toLowerCase()} shade? What's the current price per gallon?`;

  return (
    <section id="paint" aria-labelledby="paint-title" className="bg-charcoal">
      {/* Phones: heading, room, swatches (so the room is in view when a swatch is tapped).
          Desktop: room on the left, heading and swatches stacked on the right. */}
      <div className="mx-auto grid max-w-[1240px] gap-6 px-5 py-12 md:px-8 md:py-20 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)] lg:gap-x-14 lg:gap-y-0">
        <div className="lg:col-start-2 lg:row-start-1 lg:self-end">
          <SectionHeading eyebrow="Paint" title="Try a colour on the wall" id="paint-title">
            <p className="mt-4 text-dust">
              Tap a swatch and watch the room get a fresh coat, then ask the store about Kaleidoscope Supreme Latex
              Emulsion in that shade. Preview colours are approximate; see the colour chart in store.
            </p>
          </SectionHeading>
        </div>

        <div className="reveal relative overflow-hidden rounded-xl border border-edge shadow-[0_30px_60px_-30px_rgb(0_0_0/0.9)] lg:col-start-1 lg:row-span-2 lg:row-start-1 lg:self-center">
          <Room from={wall.from} to={wall.to} coat={wall.coat} />
          <p
            key={selected.hex}
            aria-live="polite"
            className="paint-chip-label absolute left-3 top-5 flex items-center gap-2 rounded-full bg-ink/80 py-1 pl-1 pr-3 text-[13px] font-semibold text-bone shadow-lg backdrop-blur-sm sm:left-4 sm:top-6"
          >
            <span aria-hidden="true" className="size-5 rounded-full ring-2 ring-white/25" style={{ background: selected.hex }} />
            {selected.name}
          </p>
        </div>

        <div className="lg:col-start-2 lg:row-start-2">
          <fieldset className="reveal lg:mt-6">
            <legend className="sr-only">Wall colour</legend>
            <div className="grid grid-cols-4 gap-2.5 sm:grid-cols-7 lg:grid-cols-4">
              {swatches.map((swatch) => {
                const active = selected.id === swatch.id;
                return (
                  <label
                    key={swatch.id}
                    className="group flex cursor-pointer flex-col overflow-hidden rounded-lg border border-edge bg-panel transition duration-200 hover:-translate-y-0.5 hover:border-dust/60 has-checked:-translate-y-1 has-checked:border-gold has-checked:shadow-[0_12px_24px_-12px_rgb(247_195_49/0.6)] has-focus-visible:outline-3 has-focus-visible:outline-offset-2 has-focus-visible:outline-gold"
                  >
                    <input
                      type="radio"
                      name="paint-colour"
                      value={swatch.id}
                      checked={active}
                      onChange={() => paint(swatch)}
                      className="sr-only"
                    />
                    <span
                      aria-hidden="true"
                      className="relative grid h-12 place-items-center bg-[linear-gradient(160deg,rgb(255_255_255/0.28),transparent_45%,rgb(0_0_0/0.14))]"
                      style={{ backgroundColor: swatch.hex }}
                    >
                      {active ? (
                        <span className="grid size-6 place-items-center rounded-full bg-ink/75">
                          <Check className="size-3.5 text-gold" strokeWidth={3.5} />
                        </span>
                      ) : null}
                    </span>
                    <span className="px-1.5 py-1.5 text-center text-[11px] font-semibold leading-tight text-dust group-has-checked:text-bone">
                      {swatch.name}
                    </span>
                  </label>
                );
              })}

              <label
                className={`group flex cursor-pointer flex-col overflow-hidden rounded-lg border bg-panel transition duration-200 hover:-translate-y-0.5 has-focus-visible:outline-3 has-focus-visible:outline-offset-2 has-focus-visible:outline-gold ${
                  selected.id === "custom"
                    ? "-translate-y-1 border-gold shadow-[0_12px_24px_-12px_rgb(247_195_49/0.6)]"
                    : "border-edge hover:border-dust/60"
                }`}
              >
                <input
                  type="color"
                  value={custom}
                  onChange={(event) => {
                    const hex = event.target.value;
                    setCustom(hex);
                    setSelected(customShade(hex));
                    if (pending.current) clearTimeout(pending.current);
                    pending.current = setTimeout(() => paint(customShade(hex)), 250);
                  }}
                  className="sr-only"
                />
                <span
                  aria-hidden="true"
                  className="grid h-12 place-items-center"
                  style={{
                    background:
                      selected.id === "custom"
                        ? custom
                        : "conic-gradient(from 90deg, #ec8c74, #f2cf63, #9fb79a, #8fbfe0, #b49be0, #ec8c74)",
                  }}
                >
                  <span className="grid size-6 place-items-center rounded-full bg-ink/75">
                    <Pipette className="size-3.5 text-gold" strokeWidth={2.5} />
                  </span>
                </span>
                <span className="px-1.5 py-1.5 text-center text-[11px] font-semibold leading-tight text-dust group-hover:text-bone">
                  Pick your own
                </span>
              </label>
            </div>
          </fieldset>

          <a
            href={whatsappLink(message)}
            target="_blank"
            rel="noopener noreferrer"
            className={`${btn.wa} reveal mt-6 w-full sm:w-auto`}
          >
            <MessageCircle aria-hidden="true" className="size-5" />
            Ask about {selected.id === "custom" ? "this colour" : selected.name.toLowerCase()}
          </a>
        </div>
      </div>
    </section>
  );
}
