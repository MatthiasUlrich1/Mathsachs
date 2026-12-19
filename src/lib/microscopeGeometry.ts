/**
 * Geometry of the schematic light microscope (widget Microscope): the parts with their anchors and marker positions, the drawing as
 * data (rendered as JSX on screen, as an SVG string for the worksheet print, both from the same shapes), the revolver sketch and the
 * specimen views (onion skin, Elodea, mucosa cells). No colours here: shapes carry a fill role, the renderers map it to a token
 * (screen) or to `currentColor` (print).
 */

export type MicPartId = 'okular' | 'tubus' | 'revolver' | 'objektiv' | 'tisch' | 'blende' | 'licht' | 'stativ' | 'feintrieb' | 'grobtrieb'

export interface MicPart {
  id: MicPartId
  name: string
  /** Point on the part where the leader line ends. */
  anchor: readonly [number, number]
  /** Centre of the numbered marker (left or right column). */
  marker: readonly [number, number]
}

export const MIC_VIEW = { w: 400, h: 440 } as const
/** Font size of the marker numbers (shared between drawing and tests). */
export const MIC_FONT = 14
export const MIC_MARKER_R = 15
/** Invisible hit area of a marker (SVG units; >= 22 per the widget rules, about 44 px on a 375 px wide phone). */
export const MIC_HIT_R = 26

const LEFT = 44
const RIGHT = 356

/** Canonical order = numbering order: left column top to bottom, then right column top to bottom. */
export const MIC_PARTS: readonly MicPart[] = [
  { id: 'okular', name: 'Okular', anchor: [158, 54], marker: [LEFT, 36] },
  { id: 'tubus', name: 'Tubus', anchor: [150, 125], marker: [LEFT, 90] },
  { id: 'revolver', name: 'Objektivrevolver', anchor: [138, 183], marker: [LEFT, 144] },
  { id: 'objektiv', name: 'Objektiv', anchor: [134, 214], marker: [LEFT, 198] },
  { id: 'tisch', name: 'Objekttisch', anchor: [98, 262], marker: [LEFT, 252] },
  { id: 'blende', name: 'Blende', anchor: [148, 290], marker: [LEFT, 306] },
  { id: 'licht', name: 'Lichtquelle', anchor: [154, 331], marker: [LEFT, 360] },
  { id: 'stativ', name: 'Stativ', anchor: [262, 190], marker: [RIGHT, 170] },
  { id: 'feintrieb', name: 'Feintrieb', anchor: [261, 262], marker: [RIGHT, 250] },
  { id: 'grobtrieb', name: 'Grobtrieb', anchor: [268, 322], marker: [RIGHT, 330] },
]

export const MIC_PART_IDS: readonly MicPartId[] = MIC_PARTS.map((p) => p.id)
export const micPart = (id: string): MicPart | undefined => MIC_PARTS.find((p) => p.id === id)

/** Name -> part id (case-insensitive; a few common synonyms), `null` when unknown. */
export const micPartByName = (name: string): MicPartId | null => {
  const n = name.trim().toLowerCase()
  if (n === '') return null
  const alias: Record<string, MicPartId> = {
    revolver: 'revolver',
    spiegel: 'licht',
    'lichtquelle (spiegel)': 'licht',
    lampe: 'licht',
    'grob-trieb': 'grobtrieb',
    'fein-trieb': 'feintrieb',
    tubusrohr: 'tubus',
    objekttischplatte: 'tisch',
    fuß: 'stativ',
    stativfuß: 'stativ',
  }
  return MIC_PARTS.find((p) => p.name.toLowerCase() === n)?.id ?? alias[n] ?? null
}

export type MicFill = 'none' | 'surface' | 'a' | 'b' | 'tick' | 'highlight' | 'ink'

export interface MicShape {
  /** Part the shape belongs to (highlighted while the part is selected), `null` = decoration. */
  part: MicPartId | null
  tag: 'rect' | 'circle' | 'ellipse' | 'path'
  attrs: Record<string, number | string>
  fill: MicFill
  /** Stroke the outline (default true). */
  stroke?: boolean
}

const rect = (part: MicPartId | null, x: number, y: number, width: number, height: number, fill: MicFill, rx = 0, extra: Record<string, number | string> = {}): MicShape => ({
  part,
  tag: 'rect',
  attrs: { x, y, width, height, ...(rx ? { rx } : {}), ...extra },
  fill,
})

/** The drawing, back to front. */
export const MIC_SHAPES: readonly MicShape[] = [
  // Stativ: base, column, neck
  rect('stativ', 96, 396, 180, 24, 'surface', 6),
  rect('stativ', 236, 130, 26, 270, 'surface'),
  rect('stativ', 190, 98, 46, 42, 'surface'),
  // Lichtquelle on a pillar
  rect('licht', 164, 350, 12, 46, 'surface'),
  rect('licht', 154, 312, 32, 38, 'a', 4),
  { part: 'licht', tag: 'path', attrs: { d: 'M 160 312 L 170 300 L 180 312' }, fill: 'none' },
  // Tubus and Okular
  rect('tubus', 150, 78, 40, 92, 'surface'),
  rect('okular', 154, 28, 32, 12, 'surface', 3),
  rect('okular', 158, 40, 24, 38, 'a'),
  // Objektivrevolver with three objectives
  { part: 'revolver', tag: 'path', attrs: { d: 'M 140 170 L 200 170 L 212 196 L 128 196 Z' }, fill: 'surface' },
  rect('objektiv', -7, 0, 14, 38, 'b', 2, { transform: 'translate(140 196) rotate(18)' }),
  rect('objektiv', -7, 0, 14, 38, 'b', 2, { transform: 'translate(200 196) rotate(-18)' }),
  rect('objektiv', 162, 196, 16, 48, 'b', 2),
  // Objekttisch with a slide
  rect('tisch', 96, 256, 140, 12, 'surface', 2),
  rect(null, 142, 250, 56, 6, 'highlight'),
  // Blende under the stage
  rect('blende', 148, 284, 44, 12, 'surface', 3),
  // Triebe
  { part: 'feintrieb', tag: 'circle', attrs: { cx: 249, cy: 262, r: 12 }, fill: 'a' },
  { part: 'grobtrieb', tag: 'circle', attrs: { cx: 249, cy: 322, r: 19 }, fill: 'a' },
]

/** Number of every asked part: its position in the canonical order among the asked parts. */
export const micNumbers = (partIds: readonly string[]): Record<string, number> => {
  const ordered = MIC_PARTS.filter((p) => partIds.includes(p.id))
  return Object.fromEntries(ordered.map((p, i) => [p.id, i + 1]))
}

/** The asked parts in canonical (numbering) order. */
export const micOrderedParts = (partIds: readonly string[]): MicPart[] => MIC_PARTS.filter((p) => partIds.includes(p.id))

// ---------------------------------------------------------------------------
// Print drawing (blank, numbered)
// ---------------------------------------------------------------------------

const esc = (s: string): string => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')

const attrString = (a: Record<string, number | string>): string =>
  Object.entries(a)
    .map(([k, v]) => `${k}="${esc(String(v))}"`)
    .join(' ')

/** Blank microscope with numbered leader lines for the asked parts (worksheet print; `currentColor` only, never the names). */
export const micPrintSvg = (partIds: readonly string[]): string => {
  const shapes = MIC_SHAPES.map((s) => `<${s.tag} ${attrString(s.attrs)} fill="none" stroke="currentColor" stroke-width="1.6"/>`).join('')
  const marks = micOrderedParts(partIds)
    .map((p, i) => {
      const [mx, my] = p.marker
      const [ax, ay] = p.anchor
      return `<line x1="${mx}" y1="${my}" x2="${ax}" y2="${ay}" stroke="currentColor" stroke-width="1"/><circle cx="${ax}" cy="${ay}" r="3" fill="currentColor"/><circle cx="${mx}" cy="${my}" r="${MIC_MARKER_R}" fill="none" stroke="currentColor" stroke-width="1.6"/><text x="${mx}" y="${my + MIC_FONT * 0.35}" text-anchor="middle" font-size="${MIC_FONT}" fill="currentColor">${i + 1}</text>`
    })
    .join('')
  return `<svg viewBox="0 0 ${MIC_VIEW.w} ${MIC_VIEW.h}" style="width:100%;max-width:320px;height:auto" role="img" aria-label="Lichtmikroskop mit nummerierten Linien">${shapes}${marks}</svg>`
}

// ---------------------------------------------------------------------------
// Revolver / head sketch (magnify mode)
// ---------------------------------------------------------------------------

export const MIC_HEAD_VIEW = { w: 360, h: 220 } as const
export const MIC_HEAD_FONT = 13
/** Horizontal distance of two objectives on the revolver bar. */
export const MIC_LENS_GAP = 78
export const MIC_LENS_W = 28
export const MIC_BAR_Y = 70
export const MIC_BAR_H = 24
export const MIC_SLIDE_Y = 186

/** Length of an objective lens in the sketch (longer = stronger). */
export const micLensLength = (objective: number): number => Math.min(70, Math.round(18 + 8 * Math.log2(Math.max(2, objective))))

/** Centre x of the i-th of n objectives. */
export const micLensX = (i: number, n: number): number => MIC_HEAD_VIEW.w / 2 + (i - (n - 1) / 2) * MIC_LENS_GAP

// ---------------------------------------------------------------------------
// Specimen views
// ---------------------------------------------------------------------------

export type MicSpecimen = 'zwiebel' | 'elodea' | 'wangenzellen'
export const MIC_SPECIMENS: readonly MicSpecimen[] = ['zwiebel', 'elodea', 'wangenzellen']
export const MIC_SPECIMEN_NAMES: Record<MicSpecimen, string> = {
  zwiebel: 'Zwiebelhaut',
  elodea: 'Wasserpest (Elodea)',
  wangenzellen: 'Mundschleimhaut',
}

/** The round field of view (SVG units, centre = half of the box). */
export const MIC_VIEW_BOX = 220
export const MIC_VIEW_R = 100

/** Deterministic pseudo random number 0..1 from three integers. */
const hash01 = (i: number, j: number, k: number): number => (((Math.imul(i + 11, 73856093) ^ Math.imul(j + 17, 19349663) ^ Math.imul(k + 23, 83492791)) >>> 0) % 1000) / 1000

/** Cell size in the view for an objective: grows with the magnification. */
export const micCellSize = (objective: number): number => 8 + Math.max(2, objective) * 1.2

/**
 * Shapes of a specimen as seen through the objective, drawn a little beyond the circular field so the blur does not fade at its edge.
 * Cell sizes follow the magnification (4x: many small cells, 40x: a few large ones).
 */
export const micSpecimenShapes = (specimen: MicSpecimen, objective: number): MicShape[] => {
  const s = micCellSize(objective)
  const out: MicShape[] = []
  const lo = -24
  const hi = MIC_VIEW_BOX + 24
  if (specimen === 'wangenzellen') {
    const gap = s * 1.3
    let row = 0
    for (let y = lo; y < hi; y += gap * 0.9, row++) {
      for (let x = lo + (row % 2) * gap * 0.5; x < hi; x += gap) {
        const cx = x + (hash01(row, Math.round(x), 1) - 0.5) * gap * 0.3
        const cy = y + (hash01(row, Math.round(x), 2) - 0.5) * gap * 0.3
        const r = s * (0.5 + hash01(row, Math.round(x), 3) * 0.15)
        out.push({ part: null, tag: 'circle', attrs: { cx, cy, r }, fill: 'none' })
        out.push({ part: null, tag: 'circle', attrs: { cx: cx + (hash01(row, Math.round(x), 4) - 0.5) * r * 0.3, cy, r: Math.max(1.5, r * 0.3) }, fill: 'b' })
      }
    }
    return out
  }
  const cw = s * (specimen === 'elodea' ? 1.6 : 1.8)
  const ch = s
  let row = 0
  for (let y = lo; y < hi; y += ch, row++) {
    for (let x = lo - (row % 2) * (cw / 2); x < hi; x += cw) {
      out.push({ part: null, tag: 'rect', attrs: { x, y, width: cw, height: ch }, fill: 'none' })
      if (specimen === 'zwiebel') {
        out.push({ part: null, tag: 'circle', attrs: { cx: x + cw * (0.3 + hash01(row, Math.round(x), 5) * 0.2), cy: y + ch / 2, r: Math.max(1.5, ch * 0.14) }, fill: 'b', stroke: false })
      } else {
        for (let k = 0; k < 6; k++) {
          out.push({
            part: null,
            tag: 'circle',
            attrs: { cx: x + cw * (0.12 + 0.76 * hash01(row, Math.round(x), 10 + k)), cy: y + ch * (0.15 + 0.7 * hash01(row, Math.round(x), 30 + k)), r: Math.max(1, ch * 0.09) },
            fill: 'tick',
            stroke: false,
          })
        }
      }
    }
  }
  return out
}
