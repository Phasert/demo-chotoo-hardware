import { channelByKind } from "@/data/contact";
import type { Product } from "@/data/types";

const number = (channelByKind.whatsapp.value ?? "").replace(/\D/g, "");

/** wa.me link that opens WhatsApp with the message typed in. Nothing is sent until the customer presses send. */
export function whatsappLink(message?: string) {
  const base = `https://wa.me/${number}`;
  return message ? `${base}?text=${encodeURIComponent(message)}` : base;
}

/** "Hi Chotoo & Sons, do you have the 4 × 8 ft PVC UV Marble Board available? What's the current price?" */
export function productMessage(product: Product) {
  const item = product.askAs ?? `the ${product.size ? `${product.size} ` : ""}${product.name}`;
  return `Hi Chotoo & Sons, do you have ${item} available? What's the current price?`;
}

/** One line per item: "• PVC UV Marble Board (4 × 8 ft) – qty 2". */
export function listLine(product: Product, qty: number) {
  return `• ${product.name}${product.size ? ` (${product.size})` : ""} – qty ${qty}`;
}

export function listMessage(lines: string[], notes = "") {
  const extra = notes.trim() ? `\n\nNotes: ${notes.trim()}` : "";
  return `Hi Chotoo & Sons, please can I get prices and availability for:\n${lines.join("\n")}${extra}\n\nThank you!`;
}

export const generalMessage = "Hi Chotoo & Sons, I'd like to ask about a product.";
