/**
 * Slim seasonal strip at the very top of the page. To swap it out, change the
 * text and dates, or set `enabled: false` to hide it. It never lists prices or
 * offers on its own: it invites customers to ask.
 */
export const seasonal = {
  enabled: true,
  id: "christmas-2026",
  message: "Merry Christmas from Chotoo & Sons",
  cta: "Ask about Christmas specials",
  whatsappMessage: "Hi Chotoo & Sons, do you have any Christmas specials right now?",
  /** Inclusive, Trinidad time (YYYY-MM-DD). Outside these dates the strip is hidden. */
  showFrom: "2026-12-01",
  showUntil: "2026-12-31",
};
