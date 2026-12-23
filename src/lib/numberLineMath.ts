/** Zeichenbreite und Rand des Zahlenstrahls in viewBox-Einheiten. */
export const NUMBER_LINE_WIDTH = 600
export const NUMBER_LINE_PADDING = 40

/**
 * Wert unter einer Bildschirmposition. `rect` ist die tatsächliche Lage der SVG,
 * die auf schmalen Bildschirmen kleiner als ihre viewBox ist.
 */
export function numberLineValueAt(
  screenX: number,
  rect: { left: number; width: number },
  range: { min: number; max: number; step: number },
): number {
  const { min, max, step } = range
  const scale = rect.width > 0 ? NUMBER_LINE_WIDTH / rect.width : 1
  const x = (screenX - rect.left) * scale
  const ratio = (x - NUMBER_LINE_PADDING) / (NUMBER_LINE_WIDTH - 2 * NUMBER_LINE_PADDING)
  const snapped = Math.round((min + ratio * (max - min)) / step) * step
  return Math.max(min, Math.min(max, snapped))
}
