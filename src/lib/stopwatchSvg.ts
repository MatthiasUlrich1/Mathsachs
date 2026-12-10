/**
 * Static SVG strings of the stopwatch widget for the worksheet print / exam paper.
 * Same layout as the on-screen widget (stopwatchGeometry); monochrome via currentColor.
 */
import {
  SW_ANIM_VIEWBOX,
  SW_VIEWBOX,
  swAnimationPrims,
  swDialBodyPrims,
  swDialLayout,
  swHandPrims,
  type StopwatchAnimation,
  type StopwatchResolution,
  type SwPrim,
  type SwRole,
} from './stopwatchGeometry'

const LINE = 'stroke="currentColor" fill="none"'
const FILL = 'fill="currentColor" fill-opacity="0.15" stroke="currentColor"'

const STYLE: Partial<Record<SwRole, string>> = {
  case: `${FILL} stroke-width="2"`,
  face: `fill="none" stroke="currentColor" stroke-width="1.2"`,
  subface: `fill="none" stroke="currentColor" stroke-width="1.2"`,
  crown: `${FILL} stroke-width="1.5"`,
  hand: `${LINE} stroke-width="2.5" stroke-linecap="round"`,
  minuteHand: `${LINE} stroke-width="3.5" stroke-linecap="round"`,
  hub: 'fill="currentColor"',
  ground: `${LINE} stroke-width="2"`,
  string: `${LINE} stroke-width="2"`,
  mark: `${LINE} stroke-width="1.5"`,
  dim: `${LINE} stroke-width="1.5"`,
  ghost: `${LINE} stroke-width="1.2" stroke-dasharray="5 4"`,
  incline: `${FILL} stroke-width="1.5"`,
  body: `${FILL} stroke-width="1.5"`,
  speaker: `${FILL} stroke-width="1.5"`,
  wheel: 'fill="currentColor"',
  pivot: 'fill="currentColor"',
  ball: `fill="currentColor" fill-opacity="0.35" stroke="currentColor" stroke-width="1.5"`,
  spoke: `${LINE} stroke-width="2"`,
  lampOff: `fill="none" stroke="currentColor" stroke-width="2"`,
  lampOn: `fill="currentColor" fill-opacity="0.4" stroke="currentColor" stroke-width="2"`,
  ray: `${LINE} stroke-width="3"`,
  sound: `${LINE} stroke-width="3"`,
}

const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')

const primSvg = (p: SwPrim): string => {
  const s = STYLE[p.role] ?? ''
  switch (p.t) {
    case 'rect':
      return `<rect x="${p.x}" y="${p.y}" width="${p.w}" height="${p.h}" rx="${p.rx}" ${s}/>`
    case 'path':
      return `<path d="${p.d}" ${s}/>`
    case 'line':
      return `<line x1="${p.x1}" y1="${p.y1}" x2="${p.x2}" y2="${p.y2}" ${s}/>`
    case 'circle':
      return `<circle cx="${p.cx}" cy="${p.cy}" r="${p.r}" ${s}/>`
    case 'text':
      return `<text x="${p.x}" y="${p.y}" font-size="${p.size}" text-anchor="${p.anchor}" dominant-baseline="central" font-family="sans-serif" fill="currentColor">${esc(p.text)}</text>`
  }
}

/**
 * Stopwatch face for paper. `total` draws the hands (read mode); `null` prints the empty dial
 * with both hands at zero (set mode: the learner draws them in).
 */
export function stopwatchStaticSvg(resolution: StopwatchResolution, total: number | null): string {
  const layout = swDialLayout(resolution)
  const { w, h } = SW_VIEWBOX
  const body = swDialBodyPrims().map(primSvg).join('')
  const ticks =
    `<path d="${layout.ticksMinor}" stroke="currentColor" stroke-width="0.8" fill="none"/>` +
    `<path d="${layout.ticksSecond}${layout.subTicks}" stroke="currentColor" stroke-width="1.4" fill="none"/>` +
    `<path d="${layout.ticksFive}${layout.subTicksFive}" stroke="currentColor" stroke-width="2.4" fill="none"/>`
  const texts = layout.labels
    .map((l) => primSvg({ t: 'text', role: 'caption', x: l.x, y: l.y, text: l.text, size: l.size, anchor: l.anchor }))
    .join('')
  const hands = swHandPrims(total ?? 0).map(primSvg).join('')
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="100%" style="max-width:${Math.round(w * 0.7)}px" role="img" aria-label="Stoppuhr">${body}${ticks}${texts}${hands}</svg>`
}

/** The process of a measure task as a still picture (start position, nothing playing). */
export function stopwatchAnimationSvg(anim: StopwatchAnimation, duration: number): string {
  const { w, h } = SW_ANIM_VIEWBOX
  const prims = swAnimationPrims(anim, duration, { phase: 'idle', t: 0 }).map(primSvg).join('')
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="100%" style="max-width:${Math.round(w * 0.9)}px" role="img" aria-label="Ablauf">${prims}</svg>`
}
