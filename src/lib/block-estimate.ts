/**
 * Rough block and cement estimate for a single block wall, for planning only.
 *
 * - Blocks: standard 16 × 8 in face, so 1.125 blocks per square foot, plus 5% for breakage and cuts.
 * - Cement: laying mortar only (no plastering, footing or core fill). Blocks laid per bag are
 *   rule-of-thumb figures for a 1:6 mix and vary with the mason; the store confirms the real numbers.
 */
export type BlockSize = 4 | 6 | 8;

export const BLOCKS_PER_SQ_FT = 1.125;
export const WASTAGE = 0.05;
export const BLOCKS_PER_BAG: Record<BlockSize, number> = { 4: 45, 6: 35, 8: 28 };

export interface Estimate {
  area: number;
  blocks: number;
  bags: number;
}

export function estimateWall(lengthFt: number, heightFt: number, openingsSqFt: number, size: BlockSize): Estimate | null {
  if (!(lengthFt > 0) || !(heightFt > 0)) return null;
  const area = Math.max(0, lengthFt * heightFt - Math.max(0, openingsSqFt || 0));
  if (area === 0) return null;
  const blocks = Math.ceil(area * BLOCKS_PER_SQ_FT * (1 + WASTAGE));
  const bags = Math.ceil(blocks / BLOCKS_PER_BAG[size]);
  return { area: Math.round(area * 10) / 10, blocks, bags };
}
