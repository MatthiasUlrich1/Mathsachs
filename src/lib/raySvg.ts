/**
 * Static SVG string of the optical bench for the worksheet print.
 * Same layout as the on-screen widget (rayGeometry), black and white, without the solution.
 */
import { RAY_ELEMENT_NAMES, RAY_VIEWBOX, rayBodyPrims, type RayPrim, type RayRole, type RaySpec } from './rayGeometry'

const STYLE: Record<RayRole, string> = {
  grid: 'fill="none" stroke="#bbb" stroke-width="0.6"',
  axis: 'stroke="#111" stroke-width="1.4"',
  element: 'fill="#111" stroke="#111" stroke-width="2.5"',
  hatch: 'fill="none" stroke="#111" stroke-width="1.2"',
  focus: 'fill="#111"',
  object: 'fill="#111" stroke="#111" stroke-width="3"',
  incident: 'fill="#111" stroke="#111" stroke-width="1.8"',
  normal: 'stroke="#111" stroke-width="1" stroke-dasharray="5 4"',
  label: 'fill="#111"',
  student: 'stroke="#111" stroke-width="2"',
  solution: 'stroke="#111" stroke-width="2" stroke-dasharray="6 4"',
  image: 'fill="none" stroke="#111" stroke-width="2"',
}

const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')

const primSvg = (p: RayPrim): string => {
  const s = STYLE[p.role]
  switch (p.t) {
    case 'line':
      return `<line x1="${p.x1}" y1="${p.y1}" x2="${p.x2}" y2="${p.y2}" ${s}/>`
    case 'path':
      return `<path d="${p.d}" ${p.fill ? s : s.replace(/fill="[^"]*"/, 'fill="none"')}/>`
    case 'circle':
      return `<circle cx="${p.cx}" cy="${p.cy}" r="${p.r}" ${s}/>`
    case 'text':
      return `<text x="${p.x}" y="${p.y}" font-size="${p.size}" text-anchor="${p.anchor}" dominant-baseline="central" font-family="sans-serif" ${s}>${esc(p.text)}</text>`
  }
}

/** Bench with element, object, focal points and the incident parts of the requested rays; no solution. */
export function raySvgStatic(spec: RaySpec): string {
  const body = rayBodyPrims(spec).map(primSvg).join('')
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${RAY_VIEWBOX.w} ${RAY_VIEWBOX.h}" width="100%" style="max-width:${Math.round(RAY_VIEWBOX.w * 0.95)}px" role="img" aria-label="Optische Bank: ${RAY_ELEMENT_NAMES[spec.element]}">${body}</svg>`
}
