import type { CSSProperties } from "react";
import { MessageCircle, Phone } from "lucide-react";
import { channelByKind, channelHref } from "@/data/contact";
import { generalMessage, whatsappLink } from "@/lib/whatsapp";
import { BuildWall } from "./BuildWall";
import { HeroSearch, TodayHours } from "./HeroControls";
import { btn } from "./ui";

const step = (i: number) => ({ "--i": i }) as CSSProperties;
const phone = channelByKind.phone;

const lines = [["For", "all", "your"], ["building", "needs."]];

export function Hero() {
  return (
    <section id="home" aria-labelledby="hero-title" className="relative isolate z-10 overflow-x-clip bg-ink">
      {/* Backdrop: a soft green glow behind the wall and a faint blueprint grid. */}
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-[radial-gradient(55%_60%_at_78%_55%,rgb(47_158_74/0.28),transparent_70%),radial-gradient(40%_50%_at_10%_0%,rgb(247_195_49/0.08),transparent_70%)]"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 [background-image:linear-gradient(rgb(246_243_230/0.04)_1px,transparent_1px),linear-gradient(90deg,rgb(246_243_230/0.04)_1px,transparent_1px)] [background-size:44px_44px] [mask-image:radial-gradient(70%_80%_at_70%_50%,#000,transparent)]"
      />

      <div className="relative z-10 mx-auto grid max-w-[1240px] items-center gap-6 px-5 pb-10 pt-9 md:px-8 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] lg:gap-8 lg:pb-12 lg:pt-10">
        <div className="max-w-[680px]">
          <p className="enter flex items-center gap-3 text-xs font-bold uppercase tracking-[0.24em] text-gold" style={step(0)}>
            <span aria-hidden="true" className="h-[3px] w-8 bg-gold" />
            San Juan · Trinidad &amp; Tobago
          </p>

          <h1
            id="hero-title"
            className="mt-4 font-display text-[clamp(3.1rem,12vw,5.4rem)] font-extrabold uppercase leading-[0.88] tracking-[0.005em]"
          >
            {lines.map((line, index) => (
              <span key={index} className={`block ${index === 1 ? "text-gold" : ""}`}>
                {line.map((w, wi) => (
                  <span key={w}>
                    <span className="hero-word" style={step(index === 0 ? wi : lines[0].length + wi)}>
                      {w}
                    </span>{" "}
                  </span>
                ))}
              </span>
            ))}
          </h1>

          <p className="enter mt-4 max-w-[34rem] leading-relaxed text-dust sm:text-lg" style={step(2)}>
            PVC marble boards, doors, paint, cement, blocks, plumbing, electrical and tools. Corner Goose
            Lane and El Socorro Road, San Juan.
          </p>

          <div className="enter mt-6 grid grid-cols-2 gap-2.5 sm:flex sm:gap-3" style={step(3)}>
            {phone.value ? (
              <a href={channelHref("phone", phone.value)} className={`${btn.call} sm:px-7`}>
                <Phone aria-hidden="true" className="size-5" />
                Call
                <span className="max-sm:hidden">{phone.display}</span>
              </a>
            ) : null}
            <a
              href={whatsappLink(generalMessage)}
              target="_blank"
              rel="noopener noreferrer"
              className={`${btn.wa} sm:px-7`}
            >
              <MessageCircle aria-hidden="true" className="size-5" />
              WhatsApp
            </a>
          </div>

          <div className="enter relative z-20 mt-5 max-w-[34rem]" style={step(4)}>
            <HeroSearch />
          </div>

          <div className="enter mt-4" style={step(5)}>
            <TodayHours />
          </div>
        </div>

        <BuildWall className="mx-auto block h-auto w-full max-w-[380px] sm:max-w-[460px] lg:max-h-[min(72vh,560px)] lg:max-w-none" />
      </div>
    </section>
  );
}
