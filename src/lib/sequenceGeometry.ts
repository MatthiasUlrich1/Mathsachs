/**
 * Geometry of the code sun (Codesonne) of the sequence editor: four rings (1st, 2nd, 3rd base, amino acid) with 64 sectors.
 * Pure data, shared by the component (SequenceEditor) and the tests. All font sizes and radii are exported constants.
 */
import { SEQ_CODE, SEQ_CODE_ORDER, SEQ_START_CODON, SEQ_STOP, type SeqAlphabet } from './sequenceLogic'

export const SUN_VIEW = 400
export const SUN_C = SUN_VIEW / 2
/** Ring radii: [inner, outer] of the 1st, 2nd, 3rd base and the amino acid ring. */
export const SUN_RINGS: ReadonlyArray<readonly [number, number]> = [
  [26, 58],
  [58, 90],
  [90, 126],
  [126, 190],
]
export const SUN_FONT = [22, 18, 10.5, 12] as const
/** Average glyph width in em for the fit test. */
export const SUN_GLYPH_W = 0.62
export const SUN_SECTOR_DEG = 360 / 64

const rad = (deg: number): number => (deg * Math.PI) / 180
/** Point at the angle (degrees, 0 = top, clockwise) and radius. */
export const sunPoint = (deg: number, r: number): [number, number] => [SUN_C + r * Math.sin(rad(deg)), SUN_C - r * Math.cos(rad(deg))]
const f = (n: number): string => String(Math.round(n * 100) / 100)

/** SVG path of a ring segment between two angles. */
export const sunSegmentPath = (a0: number, a1: number, r0: number, r1: number): string => {
  const [x0, y0] = sunPoint(a0, r1)
  const [x1, y1] = sunPoint(a1, r1)
  const [x2, y2] = sunPoint(a1, r0)
  const [x3, y3] = sunPoint(a0, r0)
  const large = a1 - a0 > 180 ? 1 : 0
  return `M${f(x0)} ${f(y0)}A${r1} ${r1} 0 ${large} 1 ${f(x1)} ${f(y1)}L${f(x2)} ${f(y2)}A${r0} ${r0} 0 ${large} 0 ${f(x3)} ${f(y3)}Z`
}

export type SunKind = 'plain' | 'start' | 'stop'

export interface SunSector {
  ring: 0 | 1 | 2 | 3
  path: string
  /** Label text and position (centre), rotation in degrees (radial for the amino acid ring, upright for the base rings). */
  text: string
  x: number
  y: number
  rotate: number
  font: number
  kind: SunKind
  /** Codon the sector belongs to (ring 3: its own codon). */
  codon: string
}

/** All sectors: 4 + 16 + 64 + 64 = 148. Codons are written in the letters of the alphabet. */
export const sunSectors = (alphabet: SeqAlphabet): SunSector[] => {
  const L = (c: string) => (alphabet === 'dna' ? c.replace(/U/g, 'T') : c)
  const out: SunSector[] = []
  const order = SEQ_CODE_ORDER
  // Rings 0..2: groups of 16, 4, 1 codons
  for (let ring = 0 as 0 | 1 | 2; ring <= 2; ring++) {
    const span = ring === 0 ? 16 : ring === 1 ? 4 : 1
    for (let start = 0; start < 64; start += span) {
      const a0 = start * SUN_SECTOR_DEG
      const a1 = (start + span) * SUN_SECTOR_DEG
      const mid = (a0 + a1) / 2
      const [r0, r1] = SUN_RINGS[ring]!
      const [x, y] = sunPoint(mid, (r0 + r1) / 2)
      const letter = order[ring === 0 ? start >> 4 : ring === 1 ? (start >> 2) & 3 : start & 3]!
      // The third base ring has narrow sectors: its letters stand radially, like the amino acids.
      const rotate = ring === 2 ? (mid <= 180 ? mid - 90 : mid + 90) : 0
      out.push({ ring, path: sunSegmentPath(a0, a1, r0, r1), text: L(letter), x, y, rotate, font: SUN_FONT[ring]!, kind: 'plain', codon: L(order[start >> 4]! + order[(start >> 2) & 3]! + order[start & 3]!) })
    }
  }
  // Amino acid ring
  for (let i = 0; i < 64; i++) {
    const codonRna = order[i >> 4]! + order[(i >> 2) & 3]! + order[i & 3]!
    const aa = SEQ_CODE[codonRna]!
    const a0 = i * SUN_SECTOR_DEG
    const mid = a0 + SUN_SECTOR_DEG / 2
    const [r0, r1] = SUN_RINGS[3]!
    const [x, y] = sunPoint(mid, (r0 + r1) / 2)
    // Radial text, flipped on the left half so that it is never upside down.
    const rotate = mid <= 180 ? mid - 90 : mid + 90
    out.push({
      ring: 3,
      path: sunSegmentPath(a0, a0 + SUN_SECTOR_DEG, r0, r1),
      text: aa,
      x,
      y,
      rotate,
      font: SUN_FONT[3]!,
      kind: aa === SEQ_STOP ? 'stop' : codonRna === SEQ_START_CODON ? 'start' : 'plain',
      codon: L(codonRna),
    })
  }
  return out
}

/** Half extent (width, height) of a label in SVG units. */
export const sunTextBox = (s: Pick<SunSector, 'text' | 'font'>): { w: number; h: number } => ({ w: s.text.length * s.font * SUN_GLYPH_W, h: s.font })
