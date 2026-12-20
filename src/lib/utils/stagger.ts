/** Delay in ms for the nth item of a group: one shared step, capped so long lists stay snappy. */
export function staggerDelay(index: number): number {
  return Math.min(index, 4) * 90;
}
