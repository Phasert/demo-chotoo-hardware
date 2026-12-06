import type { Promotion } from "./types";

/**
 * Specials shown above the catalogue. The section only appears when at least one
 * offer here is `approved: true` and today (Trinidad time) is within its dates.
 *
 * Example, once the owner signs off the wording and price:
 * {
 *   id: "marble-board-dec",
 *   title: "PVC UV Marble Board",
 *   detail: "4 × 8 ft sheets while stocks last.",
 *   productId: "pvc-marble-board",
 *   price: "$000 each",
 *   approved: true,
 *   validFrom: "2026-12-01",
 *   validUntil: "2026-12-31",
 * }
 */
export const promotions: Promotion[] = [];
