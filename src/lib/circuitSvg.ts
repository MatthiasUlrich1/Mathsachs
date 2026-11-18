/**
 * Static SVG string of the breadboard for the worksheet print: the empty grid and the tray with
 * the available parts as Schaltzeichen, to be drawn into. Same layout as the on-screen widget
 * (circuitGeometry), black and white, never the solution.
 */
import {
  CIRCUIT_BOARD_TITLE,
  CIRCUIT_KIND_NAMES,
  CIRCUIT_LABEL_SIZE,
  CIRCUIT_TILE,
  CIRCUIT_TILE_LABEL_SIZE,
  CIRCUIT_TRAY_TITLE,
  circuitCellOrigin,
  circuitLayout,
  circuitPolyPath,
  circuitTileLabelPos,
  circuitTilePrims,
  circuitTrayOrigin,
  type CircuitPrim,
  type CircuitRole,
} from './circuitGeometry'
import type { CircuitStockItem } from './circuitLogic'

const STYLE: Record<CircuitRole, string> = {
  lead: 'fill="none" stroke="#111" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"',
  body: 'fill="none" stroke="#111" stroke-width="2.5" stroke-linejoin="round"',
  cross: 'stroke="#111" stroke-width="2.2"',
  blade: 'stroke="#111" stroke-width="2.5" stroke-linecap="round"',
  dot: 'fill="#111"',
  text: 'fill="#111"',
  light: 'fill="none" stroke="#111" stroke-width="1.6"',
}

const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')

const primSvg = (p: CircuitPrim): string => {
  const s = STYLE[p.role]
  switch (p.t) {
    case 'line':
      return `<line x1="${p.x1}" y1="${p.y1}" x2="${p.x2}" y2="${p.y2}" ${s}/>`
    case 'poly':
      return `<path d="${circuitPolyPath(p.pts, p.closed)}" ${s}/>`
    case 'circle':
      return `<circle cx="${p.cx}" cy="${p.cy}" r="${p.r}" ${s}${p.role === 'body' ? ' fill="#fff"' : ''}/>`
    case 'text':
      return `<text x="${p.x}" y="${p.y}" font-size="${p.size}" text-anchor="${p.anchor}" dominant-baseline="central" font-family="sans-serif" ${s}>${esc(p.text)}</text>`
  }
}

export interface CircuitPrintSpec {
  cols: number
  rows: number
  stock: CircuitStockItem[]
}

/** Empty breadboard plus the tray with every available part. */
export function circuitSvgStatic(spec: CircuitPrintSpec): string {
  const l = circuitLayout(spec.cols, spec.rows, spec.stock.length)
  const T = CIRCUIT_TILE
  const cells: string[] = []
  for (let r = 0; r < spec.rows; r++) {
    for (let c = 0; c < spec.cols; c++) {
      const o = circuitCellOrigin(l, c, r)
      cells.push(`<rect x="${o.x}" y="${o.y}" width="${T}" height="${T}" fill="none" stroke="#999" stroke-width="1" stroke-dasharray="4 3"/>`)
    }
  }
  const tray = spec.stock.map((s, i) => {
    const o = circuitTrayOrigin(l, i)
    const lp = circuitTileLabelPos()
    const label = s.label
      ? `<text x="${lp.x}" y="${lp.y}" font-size="${CIRCUIT_TILE_LABEL_SIZE}" font-family="sans-serif" font-weight="700" dominant-baseline="central" fill="#111">${esc(s.label)}</text>`
      : ''
    return `<g transform="translate(${o.x} ${o.y})"><title>${esc(CIRCUIT_KIND_NAMES[s.kind])}</title><rect width="${T}" height="${T}" fill="none" stroke="#111" stroke-width="1"/>${circuitTilePrims(s.kind, 0, false).map(primSvg).join('')}${label}</g>`
  })
  const titles = [
    `<text x="12" y="${l.boardTitleY}" font-size="${CIRCUIT_LABEL_SIZE}" font-family="sans-serif" dominant-baseline="central" fill="#111">${CIRCUIT_BOARD_TITLE}</text>`,
    `<text x="12" y="${l.trayTitleY}" font-size="${CIRCUIT_LABEL_SIZE}" font-family="sans-serif" dominant-baseline="central" fill="#111">${CIRCUIT_TRAY_TITLE}</text>`,
  ]
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${l.w} ${l.h}" width="100%" style="max-width:${Math.round(l.w * 0.95)}px" role="img" aria-label="Steckbrett mit Bauteilvorrat">${titles.join('')}${cells.join('')}${tray.join('')}</svg>`
}
