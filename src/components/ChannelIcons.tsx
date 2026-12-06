import type { ComponentType, SVGProps } from "react";
import { MapPin, MessageCircle, Phone } from "lucide-react";
import type { ContactKind } from "@/data/types";

/** Simple "f" mark: Lucide no longer ships brand icons. */
function FacebookGlyph(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
      <path d="M14 8.5V6.8c0-.8.5-1.3 1.4-1.3H17V2.2C16.6 2.1 15.4 2 14.1 2 11.3 2 9.5 3.7 9.5 6.6v1.9H6.5V12h3v10H14V12h2.9l.5-3.5H14Z" />
    </svg>
  );
}

export const channelIcons: Record<ContactKind, ComponentType<SVGProps<SVGSVGElement>>> = {
  phone: Phone,
  whatsapp: MessageCircle,
  directions: MapPin,
  facebook: FacebookGlyph,
};
