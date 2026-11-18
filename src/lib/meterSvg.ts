/**
 * Static SVG string of a pointer instrument for the worksheet print.
 * Same layout as the on-screen widget (meterGeometry), black and white.
 */
import {
  METER_NAMES,
  meterBodyPrims,
  meterLayout,
  meterPointerPrims,
  meterTickPath,
  type MeterPrim,
  type MeterRole,
  type MeterSpec,
} from './meterGeometry'

const STYLE: Record<MeterRole, string> = {
  face: 'fill="none" stroke="#111" stroke-width="1.5"',
  arc: 'fill="none" stroke="#111" stroke-width="1.2"',
  housing: 'fill="#eee" stroke="#111" stroke-width="1.5"',
  stem: 'stroke="#111" stroke-width="2"',
  hook: 'fill="none" stroke="#111" stroke-width="2"',
  tube: 'fill="#fff" stroke="#111" stroke-width="1.5"',
  bulb: 'fill="#fff" stroke="#111" stroke-width="1.5"',
  column: 'fill="#444"',
  bulbFill: 'fill="#444"',
  pointer: 'stroke="#111" stroke-width="3" stroke-linecap="round"',
  leader: 'stroke="#111" stroke-width="1" stroke-dasharray="4 3"',
  hub: 'fill="#111"',
}

const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')

const primSvg = (p: MeterPrim): string => {
  const s = STYLE[p.role]
  switch (p.t) {
    case 'rect':
      return `<rect x="${p.x}" y="${p.y}" width="${p.w}" height="${p.h}" rx="${p.rx}" ${s}/>`
    case 'path':
      return `<path d="${p.d}" ${s}/>`
    case 'line':
      return `<line x1="${p.x1}" y1="${p.y1}" x2="${p.x2}" y2="${p.y2}" ${s}/>`
    case 'circle':
      return `<circle cx="${p.cx}" cy="${p.cy}" r="${p.r}" ${s}/>`
  }
}

/**
 * Instrument face for paper. `pointerValue` draws the pointer (read mode);
 * `null` prints the empty scale (set mode: the learner draws the pointer in).
 */
export function meterStaticSvg(spec: MeterSpec, pointerValue: number | null): string {
  const layout = meterLayout(spec)
  const { w, h } = layout.viewBox
  const body = meterBodyPrims(spec).map(primSvg).join('')
  const ticks =
    `<path d="${meterTickPath(layout, false)}" stroke="#111" stroke-width="1" fill="none"/>` +
    `<path d="${meterTickPath(layout, true)}" stroke="#111" stroke-width="2" fill="none"/>`
  const texts = layout.labels
    .map(
      (l) =>
        `<text x="${l.x}" y="${l.y}" font-size="${l.size}" text-anchor="${l.anchor}" dominant-baseline="central" font-family="sans-serif" fill="#111">${esc(l.text)}</text>`,
    )
    .join('')
  const pointer = pointerValue === null ? '' : meterPointerPrims(spec, pointerValue, false).map(primSvg).join('')
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="100%" style="max-width:${Math.round(w * 0.9)}px" role="img" aria-label="${METER_NAMES[spec.instrument]}">${body}${ticks}${texts}${pointer}</svg>`
}
