import { MapPin, MessageCircle, Phone } from "lucide-react";
import { channelByKind, channelHref } from "@/data/contact";
import { generalMessage, whatsappLink } from "@/lib/whatsapp";

const { phone, directions } = channelByKind;

/** Call / WhatsApp / Directions fixed to the bottom of the screen on phones. */
export function PhoneActionBar() {
  return (
    <nav
      aria-label="Quick contact"
      className="fixed inset-x-0 bottom-0 z-40 border-t border-edge bg-ink/90 px-3 pb-[max(0.5rem,env(safe-area-inset-bottom))] pt-2 backdrop-blur-md md:hidden"
    >
      <ul className="grid grid-cols-3 gap-2">
        {phone.value ? (
          <li>
            <a
              href={channelHref("phone", phone.value)}
              className="flex min-h-12 flex-col items-center justify-center rounded-md bg-gold text-[12px] font-bold text-ink"
            >
              <Phone aria-hidden="true" className="size-5" />
              Call
            </a>
          </li>
        ) : null}
        <li>
          <a
            href={whatsappLink(generalMessage)}
            target="_blank"
            rel="noopener noreferrer"
            className="flex min-h-12 flex-col items-center justify-center rounded-md bg-wa text-[12px] font-bold text-ink"
          >
            <MessageCircle aria-hidden="true" className="size-5" />
            WhatsApp
          </a>
        </li>
        {directions.value ? (
          <li>
            <a
              href={channelHref("directions", directions.value)}
              target="_blank"
              rel="noopener noreferrer"
              className="flex min-h-12 flex-col items-center justify-center rounded-md border border-edge bg-panel text-[12px] font-bold text-bone"
            >
              <MapPin aria-hidden="true" className="size-5" />
              Directions
            </a>
          </li>
        ) : null}
      </ul>
    </nav>
  );
}

/** Round WhatsApp button with a gentle pulse, from tablet width up (phones have the action bar). */
export function FloatingWhatsApp() {
  return (
    <a
      href={whatsappLink(generalMessage)}
      target="_blank"
      rel="noopener noreferrer"
      className="wa-pulse fixed bottom-6 right-6 z-40 hidden size-14 place-items-center rounded-full bg-wa text-ink shadow-[0_12px_30px_-8px_rgb(0_0_0/0.6)] transition-transform hover:scale-105 md:grid"
    >
      <MessageCircle aria-hidden="true" className="size-7" />
      <span className="sr-only">Chat with Chotoo &amp; Sons on WhatsApp</span>
    </a>
  );
}
