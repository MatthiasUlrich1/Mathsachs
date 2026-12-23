/**
 * Pure logic of the constitution scheme widget (ConstitutionScheme): build and validate a task, lay out boxes, route
 * and label arrows, evaluate answers, feedback, protocol summary and the print picture.
 *
 * Modes: 'place' (put organs / groups into empty boxes), 'arrows' (draw missing relations), 'classify' (assign boxes to
 * a branch of power or group) and 'compare' (two schemes, mark or assign differences).
 *
 * Geometry is in SVG units of a canvas CS_W wide (about screen px on a 375 px phone). Rows count from the top (0),
 * columns 0..3 from the left (fractions allowed), `span` is the width of a box in columns.
 *
 * The view (what the component gets before checking) uses neutral box ids `b1..` (reading order) and chip ids `c1..`
 * (alphabetical), so nothing in it names the solution. The learner input is `{ placed, arrows, classes, marked }`.
 */
import { fwSegmentHitsBox, type FwBox } from './foodWebLogic'

export type CsMode = 'place' | 'arrows' | 'classify' | 'compare'
export type CsAsk = 'place' | 'arrows' | 'classify' | 'mark'

export type CsKind = 'waehlt' | 'ernennt' | 'kontrolliert' | 'loest' | 'beruft' | 'weist' | 'beraet' | 'leistet' | 'gewaehrt' | 'ueberwacht' | 'entsendet' | 'bildet'
export const CS_KINDS: Record<CsKind, { word: string; code: string }> = {
  waehlt: { word: 'wählt', code: 'W' },
  ernennt: { word: 'ernennt', code: 'E' },
  kontrolliert: { word: 'kontrolliert', code: 'K' },
  loest: { word: 'löst auf', code: 'L' },
  beruft: { word: 'beruft ein', code: 'B' },
  weist: { word: 'weist an', code: 'A' },
  beraet: { word: 'berät', code: 'R' },
  leistet: { word: 'leistet', code: 'T' },
  gewaehrt: { word: 'gewährt', code: 'G' },
  ueberwacht: { word: 'überwacht', code: 'Ü' },
  entsendet: { word: 'entsendet', code: 'S' },
  bildet: { word: 'bildet', code: 'I' },
}
export const csIsKind = (v: unknown): v is CsKind => typeof v === 'string' && Object.prototype.hasOwnProperty.call(CS_KINDS, v)

/** Line styles; a scheme assigns them by first appearance, the word / letter is always shown as well. */
export const CS_DASHES = ['', '7 4', '2 3', '9 3 2 3', '14 4'] as const

export const CS_W = 360
export const CS_PAD = 14
export const CS_GAP_X = 26
export const CS_GAP_Y = 46
export const CS_FONT = 11
export const CS_LABEL_FONT = 9.5
export const CS_CHAR_W = 0.6
export const CS_LINE_H = 13
/** Extra line of a box in 'classify' / 'compare' for the chosen letter or mark. */
export const CS_STATUS_H = 12
export const CS_MIN_H = 36
export const CS_MAX_LINES = 3
export const CS_MIN_BOXES = 3
export const CS_MAX_BOXES = 8
export const CS_MAX_COLS = 3
export const CS_MAX_ROWS = 6
export const CS_MAX_RELATIONS = 12
export const CS_MAX_MISSING = 6
export const CS_MAX_ASK_KINDS = 4
export const CS_MAX_CATEGORIES = 4
export const CS_CODES = ['A', 'B', 'C', 'D'] as const
/** Category name / id for "belongs to none of them". */
export const CS_NONE = 'keine'

export interface CsBoxInput {
  id: string
  /** Organ or group. "|" marks a line break inside a long word: "Volks-|versammlung". */
  label: string
  row: number
  col: number
  span?: number
  /** A group of people instead of an organ (rounded box). */
  group?: boolean
}
export interface CsRelationInput {
  from: string
  to: string
  kind: CsKind
  /** 'arrows': this relation has to be drawn by the learner. */
  missing?: boolean
}
export interface CsSchemeInput {
  title: string
  /** Year or period, e.g. "1919" or "um 440 v. Chr.". */
  year: string
  boxes: CsBoxInput[]
  relations?: CsRelationInput[]
  /** Alternative text; must not contain a solution. */
  alt?: string
}
export interface CsBuildInput {
  mode: CsMode
  scheme: CsSchemeInput
  /** 'compare': the earlier scheme. */
  before?: CsSchemeInput
  /** 'place': ids of the empty boxes (default: all). */
  blanks?: string[]
  /** 'place': wrong extra chips. */
  distractors?: string[]
  /** 'arrows': offered arrow kinds (default: the kinds of the missing relations). */
  kinds?: CsKind[]
  /** 'classify' / 'compare': 2 to 4 category names. */
  categories?: string[]
  /** Box id -> category name ('keine' for none). */
  answers?: Record<string, string>
  /** 'compare' without categories: box ids, or relations "from>to:kind", of the second scheme that differ. */
  targets?: string[]
}

export interface CsBox {
  id: string
  /** Lines of the label; empty for a box to fill. */
  lines: string[]
  nr: number
  group: boolean
  blank: boolean
  x: number
  y: number
  w: number
  h: number
}
export interface CsRelation {
  from: string
  to: string
  kind: CsKind
}
export interface CsPicture {
  title: string
  year: string
  alt: string
  height: number
  boxes: CsBox[]
  /** Arrows drawn from the start. */
  relations: CsRelation[]
}
export interface CsChip {
  id: string
  text: string
  lines: string[]
}
export interface CsCategory {
  id: string
  label: string
  code: string
}
/** Everything the learner may see: no solution in here. */
export interface CsView {
  mode: CsMode
  ask: CsAsk
  picture: CsPicture
  before?: CsPicture
  chips: CsChip[]
  kinds: CsKind[]
  /** Kinds in the order that decides their line style. */
  styles: CsKind[]
  categories: CsCategory[]
  /** 'mark': what can be marked. 'classify' / 'compare' with categories: the box ids to assign. */
  items: string[]
}

export interface CsSpec {
  ask: CsAsk
  /** Full text per box id of the second (or only) scheme. */
  names: Record<string, string>
  chips: CsChip[]
  categories: CsCategory[]
  /** 'place': chip id per blank box. 'classify': category id per asked box. */
  answers: Record<string, string>
  /** 'arrows': relations to draw. */
  missing: CsRelation[]
  given: CsRelation[]
  items: string[]
  /** 'mark': item ids that differ. */
  targets: string[]
}

export interface CsInputValue {
  placed: Record<string, string>
  arrows: Array<[string, string, string]>
  classes: Record<string, string>
  marked: string[]
}

export const csEmptyInput = (): CsInputValue => ({ placed: {}, arrows: [], classes: {}, marked: [] })
export const csTouched = (v: Partial<CsInputValue>): boolean =>
  !!(Object.keys(v.placed ?? {}).length || v.arrows?.length || Object.keys(v.classes ?? {}).length || v.marked?.length)

export const csKey = (r: { from: string; to: string; kind: string }): string => `${r.from}>${r.to}:${r.kind}`

const fail = (msg: string): never => {
  throw new Error(`constitutionTask: ${msg}`)
}
const norm = (s: string) => s.toLocaleLowerCase('de').replace(/\s+/g, ' ').trim()
/** Label without the break marks. */
export const csPlain = (label: string): string => label.replace(/-\|/g, '').replace(/\|/g, ' ').replace(/\s+/g, ' ').trim()

/** Characters that fit into one line of a box of width `w`. */
export const csLineChars = (w: number): number => Math.floor((w - 6) / (CS_FONT * CS_CHAR_W))

/** Wrap a label at "|" and spaces; throws when a part is longer than a line or more than three lines are needed. */
export const csWrap = (label: string, w: number): string[] => {
  const max = csLineChars(w)
  const lines: string[] = []
  for (const piece of label.trim().split('|')) {
    let line = ''
    for (const word of piece.trim().split(/\s+/)) {
      if (word.length > max) fail(`Beschriftung zu lang: "${csPlain(label)}" (Wort "${word}" hat mehr als ${max} Zeichen; mit "|" trennen)`)
      const next = line ? `${line} ${word}` : word
      if (next.length > max) {
        lines.push(line)
        line = word
      } else line = next
    }
    if (line) lines.push(line)
  }
  if (!lines.length) fail('leere Beschriftung')
  if (lines.length > CS_MAX_LINES) fail(`Beschriftung zu lang: "${csPlain(label)}" braucht mehr als ${CS_MAX_LINES} Zeilen`)
  return lines
}

// ---------------------------------------------------------------------------
// Routing and labels
// ---------------------------------------------------------------------------

export type CsPoint = [number, number]
export interface CsRoute {
  points: CsPoint[]
  head: string
  label: { x: number; y: number; w: number; h: number; text: string }
  /** False: no way or no free place for the label (only possible for arrows the learner draws). */
  ok: boolean
}

const asFw = (b: CsBox): FwBox => ({ id: b.id, x: b.x, y: b.y, w: b.w, h: b.h, cx: b.x + b.w / 2, cy: b.y + b.h / 2 })
const point = (x: number, y: number): FwBox => ({ id: '', x, y, w: 0, h: 0, cx: x, cy: y })
const r1 = (v: number) => Math.round(v * 10) / 10

/** Do two segments run on top of each other (nearly parallel, close and overlapping)? */
const onTop = (a: CsPoint, b: CsPoint, c: CsPoint, d: CsPoint): boolean => {
  const len = Math.hypot(b[0] - a[0], b[1] - a[1])
  if (len === 0) return false
  const ux = (b[0] - a[0]) / len
  const uy = (b[1] - a[1]) / len
  const dist = (p: CsPoint) => Math.abs((p[0] - a[0]) * uy - (p[1] - a[1]) * ux)
  if (dist(c) > 6 || dist(d) > 6) return false
  const at = (p: CsPoint) => (p[0] - a[0]) * ux + (p[1] - a[1]) * uy
  const lo = Math.max(0, Math.min(at(c), at(d)))
  const hi = Math.min(len, Math.max(at(c), at(d)))
  return hi - lo > 8
}

const segments = (points: readonly CsPoint[]): Array<[CsPoint, CsPoint]> => points.slice(1).map((p, i) => [points[i]!, p])

/** Candidate ways from box a to box b: straight (shifted sideways), then one bend, then a lane beside the boxes. */
function* ways(a: CsBox, b: CsBox, boxes: readonly CsBox[], height: number): Generator<CsPoint[]> {
  const A = asFw(a)
  const B = asFw(b)
  const dx = B.cx - A.cx
  const dy = B.cy - A.cy
  const dist = Math.hypot(dx, dy) || 1
  const nx = -dy / dist
  const ny = dx / dist
  /** Line from p to q, cut at the borders of the boxes it starts and ends in (a point box cuts nothing). */
  const tip = (from: FwBox, to: FwBox, offset = 0): [CsPoint, CsPoint] | null => {
    const p: CsPoint = [from.cx + nx * offset, from.cy + ny * offset]
    const q: CsPoint = [to.cx + nx * offset, to.cy + ny * offset]
    const vx = q[0] - p[0]
    const vy = q[1] - p[1]
    /** Share of the line until it leaves the box around its start; null when the start is not inside. */
    const exit = (box: FwBox, o: CsPoint, ux: number, uy: number): number | null => {
      if (!box.w) return 0
      const hw = box.w / 2 + 2
      const hh = box.h / 2 + 2
      const rx = o[0] - box.cx
      const ry = o[1] - box.cy
      if (Math.abs(rx) > hw - 6 || Math.abs(ry) > hh - 6) return null
      const tx = ux === 0 ? Infinity : ((ux > 0 ? hw : -hw) - rx) / ux
      const ty = uy === 0 ? Infinity : ((uy > 0 ? hh : -hh) - ry) / uy
      return Math.min(tx, ty)
    }
    const s = exit(from, p, vx, vy)
    const t = exit(to, q, -vx, -vy)
    if (s === null || t === null || s + t >= 1) return null
    return [
      [p[0] + vx * s, p[1] + vy * s],
      [q[0] - vx * t, q[1] - vy * t],
    ]
  }
  for (const offset of [0, 9, -9, 18, -18, 27, -27]) {
    const s = tip(A, B, offset)
    if (s) yield s
  }
  // straight vertical or horizontal between overlapping boxes
  const x0 = Math.max(a.x, b.x) + 8
  const x1 = Math.min(a.x + a.w, b.x + b.w) - 8
  if (x1 >= x0 && Math.abs(dy) > (a.h + b.h) / 2) {
    const mid = (x0 + x1) / 2
    for (const o of [0, -14, 14, -28, 28, -42, 42]) {
      const x = mid + o
      if (x >= x0 && x <= x1) yield [[x, dy > 0 ? a.y + a.h + 2 : a.y - 2], [x, dy > 0 ? b.y - 2 : b.y + b.h + 2]]
    }
  }
  for (const bend of [30, -30, 45, -45, 62, -62, 80, -80, 110, -110]) {
    const m: CsPoint = [(A.cx + B.cx) / 2 + nx * bend, (A.cy + B.cy) / 2 + ny * bend]
    if (m[0] < 3 || m[0] > CS_W - 3 || m[1] < 3 || m[1] > height - 3) continue
    if (boxes.some((c) => m[0] > c.x - 3 && m[0] < c.x + c.w + 3 && m[1] > c.y - 3 && m[1] < c.y + c.h + 3)) continue
    const s = tip(A, point(...m))
    const t = tip(point(...m), B)
    if (s && t) yield [s[0], m, t[1]]
  }
  // side lanes: leftmost / rightmost margin and the gaps between boxes
  const lanes = [...new Set([5, CS_W - 5, ...boxes.flatMap((c) => [c.x - 9, c.x + c.w + 9])])]
    .filter((x) => x >= 4 && x <= CS_W - 4)
    .sort((p, q) => Math.abs(p - (A.cx + B.cx) / 2) - Math.abs(q - (A.cx + B.cx) / 2))
  for (const lx of lanes) {
    for (const [fa, fb] of [[0.5, 0.5], [0.25, 0.75], [0.75, 0.25]] as const) {
      const ya = a.y + a.h * fa
      const yb = b.y + b.h * fb
      if ((lx > a.x - 4 && lx < a.x + a.w + 4) || (lx > b.x - 4 && lx < b.x + b.w + 4)) continue
      yield [[lx < A.cx ? a.x - 2 : a.x + a.w + 2, ya], [lx, ya], [lx, yb], [lx < B.cx ? b.x - 2 : b.x + b.w + 2, yb]]
    }
  }
  // lanes in the gaps between rows
  const rows = [...new Set([6, height - 6, ...boxes.flatMap((c) => [c.y - 12, c.y + c.h + 12])])]
    .filter((y) => y >= 4 && y <= height - 4)
    .sort((p, q) => Math.abs(p - (A.cy + B.cy) / 2) - Math.abs(q - (A.cy + B.cy) / 2))
  for (const ly of rows) {
    for (const f of [0.5, 0.25, 0.75]) {
      if ((ly > a.y - 4 && ly < a.y + a.h + 4) || (ly > b.y - 4 && ly < b.y + b.h + 4)) continue
      const xa = a.x + a.w * f
      const xb = b.x + b.w * f
      yield [[xa, ly < A.cy ? a.y - 2 : a.y + a.h + 2], [xa, ly], [xb, ly], [xb, ly < B.cy ? b.y - 2 : b.y + b.h + 2]]
    }
  }
}

const headOf = (points: CsPoint[]): string => {
  const e = points[points.length - 1]!
  const s = points[points.length - 2]!
  const len = Math.hypot(e[0] - s[0], e[1] - s[1]) || 1
  const ux = (e[0] - s[0]) / len
  const uy = (e[1] - s[1]) / len
  const bx = e[0] - ux * 9
  const by = e[1] - uy * 9
  return [e, [bx - uy * 4.5, by + ux * 4.5], [bx + uy * 4.5, by - ux * 4.5]].map(([x, y]) => `${r1(x!)},${r1(y!)}`).join(' ')
}

const rectsMeet = (a: { x: number; y: number; w: number; h: number }, b: { x: number; y: number; w: number; h: number }) =>
  a.x < b.x + b.w && a.x + a.w > b.x && a.y < b.y + b.h && a.y + a.h > b.y

const segmentHitsRect = (s: [CsPoint, CsPoint], r: { x: number; y: number; w: number; h: number }) =>
  fwSegmentHitsBox(s[0][0], s[0][1], s[1][0], s[1][1], { id: '', cx: 0, cy: 0, ...r })

/**
 * Routes and labels all relations, one after the other (earlier ones keep their place). Lines never run through a box,
 * labels never meet a box, another label or another line.
 */
export const csRoute = (picture: Pick<CsPicture, 'boxes' | 'height'>, relations: readonly CsRelation[]): CsRoute[] => {
  const { boxes, height } = picture
  const done: CsRoute[] = []
  for (const rel of relations) {
    const a = boxes.find((b) => b.id === rel.from)!
    const b = boxes.find((c) => c.id === rel.to)!
    const others = boxes.filter((c) => c.id !== a.id && c.id !== b.id)
    const lines = done.flatMap((d) => segments(d.points))
    const labels = done.map((d) => d.label)
    let route: CsRoute | null = null
    let fallback: CsPoint[] | null = null
    for (const points of ways(a, b, boxes, height)) {
      fallback ??= points
      const segs = segments(points)
      const free = segs.every(([p, q], i) => {
        // the end pieces may touch their own box, never run through it
        const own = [i > 0 ? a : null, i < segs.length - 1 ? b : null]
        if (own.some((o) => o && fwSegmentHitsBox(p[0], p[1], q[0], q[1], asFw(o), -2))) return false
        if (others.some((o) => fwSegmentHitsBox(p[0], p[1], q[0], q[1], asFw(o), 2))) return false
        if (lines.some(([c, d]) => onTop(p, q, c, d))) return false
        return !labels.some((l) => segmentHitsRect([p, q], l))
      })
      if (!free) continue
      const total = segs.reduce((n, [p, q]) => n + Math.hypot(q[0] - p[0], q[1] - p[1]), 0)
      if (total < 16) continue
      const { word, code } = CS_KINDS[rel.kind]
      const sizes = [
        { text: word, w: word.length * CS_LABEL_FONT * CS_CHAR_W + 4, h: 12 },
        { text: code, w: 13, h: 13 },
      ]
      for (const size of sizes) {
        for (const [p, q] of [...segs].sort((m, n) => Math.hypot(n[1][0] - n[0][0], n[1][1] - n[0][1]) - Math.hypot(m[1][0] - m[0][0], m[1][1] - m[0][1]))) {
          const len = Math.hypot(q[0] - p[0], q[1] - p[1]) || 1
          for (const t of [0.5, 0.35, 0.65, 0.22, 0.78]) {
            for (const side of [0, 1, -1]) {
              const nx = -(q[1] - p[1]) / len
              const ny = (q[0] - p[0]) / len
              const shift = side * (Math.abs(nx) * (size.w / 2 + 2) + Math.abs(ny) * (size.h / 2 + 2))
              const cx = p[0] + (q[0] - p[0]) * t + nx * shift
              const cy = p[1] + (q[1] - p[1]) * t + ny * shift
              const rect = { x: r1(cx - size.w / 2), y: r1(cy - size.h / 2), w: r1(size.w), h: size.h, text: size.text }
              if (rect.x < 1 || rect.y < 1 || rect.x + rect.w > CS_W - 1 || rect.y + rect.h > height - 1) continue
              if (boxes.some((c) => rectsMeet(rect, c))) continue
              if (labels.some((l) => rectsMeet(rect, l))) continue
              if (lines.some((s) => segmentHitsRect(s, rect))) continue
              // the label must not hide the arrow head
              const e = points[points.length - 1]!
              if (rectsMeet(rect, { x: e[0] - 6, y: e[1] - 6, w: 12, h: 12 })) continue
              route = { points: points.map(([x, y]) => [r1(x), r1(y)] as CsPoint), head: headOf(points), label: rect, ok: true }
              break
            }
            if (route) break
          }
          if (route) break
        }
        if (route) break
      }
      if (route) break
    }
    if (!route) {
      const points = fallback ?? [[asFw(a).cx, asFw(a).cy], [asFw(b).cx, asFw(b).cy]]
      const m = points[Math.floor((points.length - 1) / 2)]!
      const n = points[Math.floor((points.length - 1) / 2) + 1]!
      route = {
        points,
        head: headOf(points),
        label: { x: (m[0] + n[0]) / 2 - 6.5, y: (m[1] + n[1]) / 2 - 6.5, w: 13, h: 13, text: CS_KINDS[rel.kind].code },
        ok: false,
      }
    }
    done.push(route)
  }
  return done
}

// ---------------------------------------------------------------------------
// Build and validation
// ---------------------------------------------------------------------------

interface Laid {
  picture: CsPicture
  /** Author id -> neutral id. */
  idOf: Record<string, string>
  names: Record<string, string>
  relations: CsRelationInput[]
}

const layScheme = (scheme: CsSchemeInput, blanks: ReadonlySet<string>, chipLabels: readonly string[], status: boolean, prefix = 'b'): Laid => {
  if (!scheme.title?.trim()) fail('Schema ohne Titel')
  if (!scheme.year?.trim()) fail('Schema ohne Jahr')
  const boxes = scheme.boxes ?? []
  if (boxes.length < CS_MIN_BOXES || boxes.length > CS_MAX_BOXES) fail(`${CS_MIN_BOXES} bis ${CS_MAX_BOXES} Kästen angeben`)
  if (new Set(boxes.map((b) => b.id)).size !== boxes.length) fail('doppelte Kasten-ID')
  if (new Set(boxes.map((b) => norm(csPlain(b.label)))).size !== boxes.length) fail('gleichnamige Kästen machen die Lösung mehrdeutig')
  for (const b of boxes) {
    const span = b.span ?? 1
    if (!Number.isInteger(b.row) || b.row < 0 || b.row >= CS_MAX_ROWS) fail(`Kasten "${b.id}": Reihe 0 bis ${CS_MAX_ROWS - 1}`)
    if (!(b.col >= 0) || !(span >= 0.8) || b.col + span > CS_MAX_COLS + 1e-9) fail(`Kasten "${b.id}": Spalte 0 bis ${CS_MAX_COLS - 1} (col + span höchstens ${CS_MAX_COLS})`)
  }
  const cols = Math.max(2, Math.ceil(Math.max(...boxes.map((b) => b.col + (b.span ?? 1))) - 1e-9))
  const slot = (CS_W - 2 * CS_PAD + CS_GAP_X) / cols
  const widths = boxes.map((b) => r1((b.span ?? 1) * slot - CS_GAP_X))
  const narrow = Math.min(...widths.filter((_, i) => blanks.has(boxes[i]!.id)), CS_W)
  const chipLines = blanks.size ? Math.max(...chipLabels.map((l) => csWrap(l, narrow).length)) : 0
  const wrapped = boxes.map((b, i) => csWrap(b.label, widths[i]!))
  const heightOf = (i: number) =>
    Math.max(CS_MIN_H, (blanks.has(boxes[i]!.id) ? chipLines : wrapped[i]!.length) * CS_LINE_H + 10) + (status ? CS_STATUS_H : 0)
  const rows = [...new Set(boxes.map((b) => b.row))].sort((a, b) => a - b)
  const rowH = rows.map((r) => Math.max(...boxes.map((b, i) => (b.row === r ? heightOf(i) : 0))))
  const rowY: number[] = []
  let y = 18
  for (const h of rowH) {
    rowY.push(y)
    y += h + CS_GAP_Y
  }
  const height = y - CS_GAP_Y + 18
  const order = boxes.map((b, i) => ({ b, i })).sort((p, q) => p.b.row - q.b.row || p.b.col - q.b.col)
  const idOf: Record<string, string> = {}
  const names: Record<string, string> = {}
  const laid: CsBox[] = order.map(({ b, i }, n) => {
    const id = `${prefix}${n + 1}`
    idOf[b.id] = id
    names[id] = csPlain(b.label)
    const r = rows.indexOf(b.row)
    const blank = blanks.has(b.id)
    return {
      id,
      lines: blank ? [] : wrapped[i]!,
      nr: n + 1,
      group: blank ? false : !!b.group,
      blank,
      x: r1(CS_PAD + b.col * slot),
      y: rowY[r]!,
      w: widths[i]!,
      h: rowH[r]!,
    }
  })
  laid.forEach((p, i) =>
    laid.slice(i + 1).forEach((q) => {
      if (rectsMeet({ x: p.x - 4, y: p.y, w: p.w + 8, h: p.h }, q)) fail(`Kästen "${names[p.id]}" und "${names[q.id]}" überlappen`)
    }),
  )

  const relations = scheme.relations ?? []
  if (relations.length > CS_MAX_RELATIONS) fail(`höchstens ${CS_MAX_RELATIONS} Beziehungen`)
  const seen = new Set<string>()
  for (const r of relations) {
    if (!(r.from in idOf)) fail(`Beziehung mit unbekanntem Kasten "${r.from}"`)
    if (!(r.to in idOf)) fail(`Beziehung mit unbekanntem Kasten "${r.to}"`)
    if (r.from === r.to) fail('Beziehung eines Kastens mit sich selbst')
    if (!csIsKind(r.kind)) fail(`unbekannte Pfeilart "${String(r.kind)}" (bekannt: ${Object.keys(CS_KINDS).join(', ')})`)
    if (seen.has(csKey(r))) fail(`doppelte Beziehung "${csKey(r)}"`)
    seen.add(csKey(r))
  }
  const year = scheme.year.trim()
  const alt = scheme.alt?.trim() || `Vereinfachtes Schema: ${scheme.title.trim()}, ${year}`
  return {
    picture: { title: scheme.title.trim(), year, alt, height, boxes: laid, relations: [] },
    idOf,
    names,
    relations,
  }
}

const mapRel = (laid: Laid, r: CsRelationInput): CsRelation => ({ from: laid.idOf[r.from]!, to: laid.idOf[r.to]!, kind: r.kind })

/** Every relation of a scheme must be drawable without covering anything. */
const checkRoutes = (laid: Laid, relations: readonly CsRelation[]) => {
  csRoute(laid.picture, relations).forEach((route, i) => {
    const r = relations[i]!
    if (!route.ok)
      fail(`Pfeil "${laid.names[r.from]} ${CS_KINDS[r.kind].word} ${laid.names[r.to]}" passt nicht ins Bild, ohne etwas zu überdecken (Reihen/Spalten ändern)`)
  })
}

export const csBuild = (input: CsBuildInput): { view: CsView; spec: CsSpec } => {
  const { mode, scheme } = input
  if (!['place', 'arrows', 'classify', 'compare'].includes(mode)) fail(`unbekannter Modus "${mode}"`)
  if (mode === 'compare' && !input.before) fail('compare braucht "before" (früheres Schema)')
  const authorIds = new Set((scheme.boxes ?? []).map((b) => b.id))
  const known = (id: string) => authorIds.has(id) || fail(`unbekannter Kasten "${id}"`)
  const ask: CsAsk = mode === 'compare' ? (input.categories?.length ? 'classify' : 'mark') : mode

  // place: empty boxes and chips
  let blanks = new Set<string>()
  let chipLabels: string[] = []
  if (mode === 'place') {
    const list = input.blanks ?? (scheme.boxes ?? []).map((b) => b.id)
    if (new Set(list).size !== list.length) fail('Kasten doppelt in "blanks"')
    list.forEach(known)
    if (list.length < 2) fail('mindestens 2 leere Kästen')
    blanks = new Set(list)
    const distractors = input.distractors ?? []
    chipLabels = [...scheme.boxes.filter((b) => blanks.has(b.id)).map((b) => b.label), ...distractors]
    const taken = [...scheme.boxes.map((b) => norm(csPlain(b.label))), ...distractors.map((d) => norm(csPlain(d)))]
    if (new Set(taken).size !== taken.length) fail('gleichnamige Kästen oder Ablenker machen die Lösung mehrdeutig')
  }

  const status = ask === 'classify' || ask === 'mark'
  const laid = layScheme(scheme, blanks, chipLabels, status)
  const earlier = mode === 'compare' ? layScheme(input.before!, new Set(), [], false, 'a') : undefined

  const chips: CsChip[] = [...chipLabels]
    .sort((a, b) => csPlain(a).localeCompare(csPlain(b), 'de'))
    .map((label, i) => ({ id: `c${i + 1}`, text: csPlain(label), lines: [] }))
  if (chips.length) {
    const narrow = Math.min(...laid.picture.boxes.filter((b) => b.blank).map((b) => b.w))
    const sorted = [...chipLabels].sort((a, b) => csPlain(a).localeCompare(csPlain(b), 'de'))
    chips.forEach((c, i) => (c.lines = csWrap(sorted[i]!, narrow)))
  }

  const all = laid.relations.map((r) => mapRel(laid, r))
  checkRoutes(laid, all)
  if (earlier) checkRoutes(earlier, earlier.relations.map((r) => mapRel(earlier, r)))

  const answers: Record<string, string> = {}
  let given = all
  let missing: CsRelation[] = []
  let kinds: CsKind[] = []
  let categories: CsCategory[] = []
  let items: string[] = []
  let targets: string[] = []

  if (ask === 'place') {
    for (const b of scheme.boxes) if (blanks.has(b.id)) answers[laid.idOf[b.id]!] = chips.find((c) => c.text === csPlain(b.label))!.id
    items = laid.picture.boxes.filter((b) => b.blank).map((b) => b.id)
  } else if (ask === 'arrows') {
    given = laid.relations.filter((r) => !r.missing).map((r) => mapRel(laid, r))
    missing = laid.relations.filter((r) => r.missing).map((r) => mapRel(laid, r))
    if (!missing.length || missing.length > CS_MAX_MISSING) fail(`1 bis ${CS_MAX_MISSING} Beziehungen mit "missing: true" angeben`)
    kinds = [...new Set(input.kinds ?? missing.map((r) => r.kind))]
    if (kinds.length < 1 || kinds.length > CS_MAX_ASK_KINDS) fail(`1 bis ${CS_MAX_ASK_KINDS} Pfeilarten anbieten`)
    for (const k of kinds) if (!csIsKind(k)) fail(`unbekannte Pfeilart "${String(k)}"`)
    for (const r of missing) if (!kinds.includes(r.kind)) fail(`Pfeilart "${CS_KINDS[r.kind].word}" wird gebraucht, aber nicht angeboten`)
    // given arrows are routed first on screen: check the order the learner sees
    checkRoutes(laid, [...given, ...missing])
    items = laid.picture.boxes.map((b) => b.id)
  } else if (ask === 'classify') {
    const labels = (input.categories ?? []).map((c) => c.trim())
    if (labels.length < 2 || labels.length > CS_MAX_CATEGORIES || labels.some((l) => !l || norm(l) === CS_NONE)) fail(`2 bis ${CS_MAX_CATEGORIES} Kategorien angeben ("keine" wird selbst ergänzt)`)
    if (new Set(labels.map(norm)).size !== labels.length) fail('doppelte Kategorie')
    categories = labels.map((label, i) => ({ id: `k${i + 1}`, label, code: CS_CODES[i]! }))
    const entries = Object.entries(input.answers ?? {})
    if (entries.length < 2) fail('mindestens 2 Kästen in "answers"')
    const byAuthor: Record<string, string> = {}
    for (const [box, name] of entries) {
      known(box)
      const cat = name === CS_NONE ? CS_NONE : categories.find((c) => c.label === name.trim())?.id
      if (!cat) fail(`Lösung nennt unbekannte Kategorie "${name}"`)
      byAuthor[box] = cat!
    }
    if (entries.some(([, n]) => n === CS_NONE)) categories.push({ id: CS_NONE, label: CS_NONE, code: '–' })
    if (new Set(Object.values(byAuthor)).size < 2) fail('die Lösung braucht mindestens 2 verschiedene Kategorien')
    for (const b of laid.picture.boxes) {
      const author = Object.keys(laid.idOf).find((k) => laid.idOf[k] === b.id)!
      if (byAuthor[author]) {
        answers[b.id] = byAuthor[author]!
        items.push(b.id)
      }
    }
  } else {
    const list = input.targets ?? []
    if (!list.length) fail('"targets" fehlt')
    if (new Set(list).size !== list.length) fail('Lösung enthält doppelte Einträge')
    const arrows = list.every((t) => t.includes('>'))
    if (!arrows && list.some((t) => t.includes('>'))) fail('"targets" entweder nur Kästen oder nur Beziehungen')
    items = arrows ? all.map(csKey) : laid.picture.boxes.map((b) => b.id)
    targets = list.map((t) => {
      if (!arrows) {
        known(t)
        return laid.idOf[t]!
      }
      const found = laid.relations.find((r) => csKey(r) === t) ?? fail(`unbekannte Beziehung "${t}" (Form "von>nach:art")`)
      return csKey(mapRel(laid, found!))
    })
    if (targets.length * 2 > items.length) fail('höchstens die Hälfte darf sich unterscheiden')
  }

  const styles = [...new Set([...(earlier ? earlier.relations.map((r) => r.kind) : []), ...all.map((r) => r.kind), ...kinds])]
  if (styles.length > CS_DASHES.length) fail(`höchstens ${CS_DASHES.length} Pfeilarten in einer Aufgabe`)

  // Alternative texts must not give the solution away.
  const secret =
    ask === 'place'
      ? Object.keys(answers).map((id) => laid.names[id]!)
      : ask === 'arrows'
        ? missing.map((r) => CS_KINDS[r.kind].word)
        : ask === 'classify'
          ? categories.filter((c) => c.id !== CS_NONE).map((c) => c.label)
          : targets.map((t) => laid.names[t.split('>')[0]!]!)
  for (const [own, alt] of [
    [scheme.alt, laid.picture.alt],
    [input.before?.alt, earlier?.picture.alt],
  ] as const) {
    if (!own) continue
    for (const s of secret) if (norm(alt!).includes(norm(s))) fail(`Alternativtext verrät die Lösung ("${s}")`)
  }

  return {
    view: {
      mode,
      ask,
      picture: { ...laid.picture, relations: given },
      ...(earlier ? { before: { ...earlier.picture, relations: earlier.relations.map((r) => mapRel(earlier, r)) } } : {}),
      chips,
      kinds,
      styles,
      categories,
      items,
    },
    spec: { ask, names: laid.names, chips, categories, answers, missing, given, items: [...items], targets },
  }
}

// ---------------------------------------------------------------------------
// Input, evaluation, feedback
// ---------------------------------------------------------------------------

/** Put a chip into a box (null empties it). A chip sits in one box only. */
export const csPlace = (value: CsInputValue, box: string, chip: string | null): CsInputValue => {
  const placed = Object.fromEntries(Object.entries(value.placed).filter(([b, c]) => b !== box && c !== chip))
  if (chip) placed[box] = chip
  return { ...value, placed }
}

/** Add an arrow, or remove it if it is there already. Self loops change nothing. */
export const csToggleArrow = (value: CsInputValue, from: string, to: string, kind: string): CsInputValue => {
  if (from === to) return value
  const same = (a: readonly string[]) => a[0] === from && a[1] === to && a[2] === kind
  return { ...value, arrows: value.arrows.some(same) ? value.arrows.filter((a) => !same(a)) : [...value.arrows, [from, to, kind]] }
}

export const csAssign = (value: CsInputValue, box: string, category: string): CsInputValue => {
  const classes = { ...value.classes }
  if (classes[box] === category) delete classes[box]
  else classes[box] = category
  return { ...value, classes }
}

export const csToggleMark = (value: CsInputValue, item: string): CsInputValue => ({
  ...value,
  marked: value.marked.includes(item) ? value.marked.filter((m) => m !== item) : [...value.marked, item],
})

export interface CsEvaluation {
  ok: boolean
  fraction: number
  right: number
  wrong: number
  needed: number
  parts: boolean[]
}

/** Partial credit: right minus wrong, never below 0; marking or assigning everything alike gives nothing. */
export const csEvaluate = (spec: CsSpec, value: Partial<CsInputValue>): CsEvaluation => {
  let right = 0
  let wrong = 0
  let parts: boolean[] = []
  let needed = 0
  let everything = false
  if (spec.ask === 'arrows') {
    const got = [...new Set((value.arrows ?? []).map(([from, to, kind]) => csKey({ from, to, kind })))]
    const want = spec.missing.map(csKey)
    needed = want.length
    right = got.filter((k) => want.includes(k)).length
    wrong = got.filter((k) => !want.includes(k) && !spec.given.some((g) => csKey(g) === k)).length
    parts = want.map((k) => got.includes(k))
  } else if (spec.ask === 'mark') {
    const got = [...new Set((value.marked ?? []).filter((m) => spec.items.includes(m)))]
    needed = spec.targets.length
    right = got.filter((m) => spec.targets.includes(m)).length
    wrong = got.length - right
    everything = got.length === spec.items.length
    parts = spec.targets.map((t) => got.includes(t))
  } else {
    const given = (spec.ask === 'place' ? value.placed : value.classes) ?? {}
    const marks = Object.entries(given).filter(([box]) => box in spec.answers)
    needed = Object.keys(spec.answers).length
    right = marks.filter(([box, v]) => spec.answers[box] === v).length
    wrong = marks.length - right
    everything = spec.ask === 'classify' && marks.length === needed && new Set(marks.map(([, v]) => v)).size === 1
    parts = Object.entries(spec.answers).map(([box, v]) => given[box] === v)
  }
  const fraction = everything ? 0 : Math.max(0, right - wrong) / Math.max(1, needed)
  return { ok: right === needed && wrong === 0 && !everything, fraction, right, wrong, needed, parts }
}

export const csSentence = (names: Record<string, string>, r: { from: string; to: string; kind: string }): string =>
  `${names[r.from] ?? r.from} → ${csIsKind(r.kind) ? CS_KINDS[r.kind].word : r.kind} → ${names[r.to] ?? r.to}`

const itemName = (spec: Pick<CsSpec, 'names'>, item: string): string => {
  const [from, rest] = item.split('>')
  if (!rest) return spec.names[item] ?? item
  const [to, kind] = rest.split(':')
  return csSentence(spec.names, { from: from!, to: to!, kind: kind! })
}

export const csFeedback = (spec: CsSpec, value: Partial<CsInputValue>): string[] => {
  const ev = csEvaluate(spec, value)
  if (ev.ok) return ['Alles richtig.']
  const head = `${ev.right} von ${ev.needed} richtig, ${ev.wrong} falsch.`
  if (spec.ask === 'arrows') return [head, ...spec.missing.map((r) => `Richtig: ${csSentence(spec.names, r)}.`)]
  if (spec.ask === 'mark') return [head, `Richtig sind: ${spec.targets.map((t) => itemName(spec, t)).join('; ')}.`]
  if (spec.ask === 'place')
    return [head, ...Object.entries(spec.answers).map(([box, chip]) => `Kasten ${box.slice(1)}: ${spec.chips.find((c) => c.id === chip)?.text}.`)]
  return [
    head,
    ...spec.categories.map((c) => {
      const members = Object.keys(spec.answers).filter((b) => spec.answers[b] === c.id)
      return `${c.label}: ${members.map((b) => spec.names[b]).join(', ') || '—'}.`
    }),
  ]
}

/** Name of a box as far as the learner knows it. */
export const csBoxName = (box: Pick<CsBox, 'lines' | 'nr' | 'blank'>): string =>
  box.blank ? `Kasten ${box.nr}` : box.lines.join(' ').replace(/- /g, '')

/** Box id -> visible name, for the arrows of a picture. */
export const csNames = (picture: Pick<CsPicture, 'boxes'>, full?: Record<string, string>): Record<string, string> =>
  Object.fromEntries(picture.boxes.map((b) => [b.id, full?.[b.id] ?? csBoxName(b)]))

/** Answer as one line for the exam protocol. */
export const csSummary = (value: Partial<CsInputValue>, view?: CsView): string => {
  if (!csTouched(value)) return '—'
  const names = view ? csNames(view.picture) : {}
  const name = (id: string) => names[id] ?? id
  if (value.arrows?.length) return value.arrows.map(([from, to, kind]) => csSentence(names, { from, to, kind })).join('; ')
  if (value.marked?.length) return value.marked.map((m) => itemName({ names }, m)).join('; ')
  if (Object.keys(value.placed ?? {}).length)
    return Object.entries(value.placed!)
      .map(([b, c]) => `${name(b)}: ${view?.chips.find((x) => x.id === c)?.text ?? c}`)
      .join('; ')
  return Object.entries(value.classes ?? {})
    .map(([b, c]) => `${name(b)}: ${view?.categories.find((x) => x.id === c)?.label ?? c}`)
    .join('; ')
}

// ---------------------------------------------------------------------------
// Print
// ---------------------------------------------------------------------------

const esc = (s: string): string => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')

/** Black and white scheme to solve on paper (never the solution). */
export const csPrintSvg = (view: Pick<CsView, 'styles'>, picture: CsPicture, numbered: boolean): string => {
  const routes = csRoute(picture, picture.relations)
  const lines = routes
    .map((route, i) => {
      const dash = CS_DASHES[view.styles.indexOf(picture.relations[i]!.kind)] ?? ''
      return `<polyline points="${route.points.map((p) => p.join(',')).join(' ')}" style="fill:none;stroke:black;stroke-width:1.3${dash ? `;stroke-dasharray:${dash}` : ''}"/><polygon points="${route.head}" style="fill:black"/>`
    })
    .join('')
  const labels = routes
    .map(
      (r) =>
        `<rect x="${r.label.x}" y="${r.label.y}" width="${r.label.w}" height="${r.label.h}" style="fill:white;stroke:none"/><text x="${r.label.x + r.label.w / 2}" y="${r.label.y + r.label.h - 3}" text-anchor="middle" font-size="${CS_LABEL_FONT}" style="fill:black">${esc(r.label.text)}</text>`,
    )
    .join('')
  const boxes = picture.boxes
    .map((b) => {
      const top = b.y + b.h / 2 - ((b.lines.length - 1) * CS_LINE_H) / 2 + 4
      const text = b.lines
        .map((l, i) => `<text x="${b.x + b.w / 2}" y="${top + i * CS_LINE_H}" text-anchor="middle" font-size="${CS_FONT}" style="fill:black">${esc(l)}</text>`)
        .join('')
      const nr = numbered || b.blank ? `<text x="${b.x + 3}" y="${b.y + 10}" font-size="9" style="fill:black">${b.nr}</text>` : ''
      return `<rect x="${b.x}" y="${b.y}" width="${b.w}" height="${b.h}" rx="${b.group ? 16 : 3}" style="fill:white;stroke:black;stroke-width:1.2"/>${text}${nr}`
    })
    .join('')
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${CS_W} ${picture.height}" width="100%" style="max-width:130mm;display:block;margin:4mm 0" role="img" aria-label="${esc(picture.alt)}">${lines}${boxes}${labels}</svg>`
}

export const csPrintParts = (view: CsView): { html: string; paperHint: string; answerBlank: string } => {
  const caption = (p: CsPicture) => `<div><strong>${esc(p.title)}</strong>, ${esc(p.year)} (vereinfachtes Schema)</div>`
  const numbered = view.ask === 'mark' && view.items.every((i) => !i.includes('>'))
  const names = csNames(view.picture)
  const kindsUsed = view.styles.map((k) => `${CS_KINDS[k].code} = ${CS_KINDS[k].word}`).join('; ')
  const arrowItems = view.ask === 'mark' && view.items.some((i) => i.includes('>'))
  const html =
    (view.before ? caption(view.before) + csPrintSvg(view, view.before, false) : '') +
    caption(view.picture) +
    csPrintSvg(view, view.picture, numbered) +
    (kindsUsed ? `<div>Pfeile: ${esc(kindsUsed)}</div>` : '') +
    (view.chips.length ? `<div>Zur Wahl: ${view.chips.map((c) => esc(c.text)).join(' · ')}</div>` : '') +
    (view.categories.length ? `<div>${view.categories.map((c) => `${c.code} = ${esc(c.label)}`).join('; ')}</div>` : '') +
    (arrowItems ? `<ol>${view.items.map((i) => `<li>${esc(itemName({ names }, i))}</li>`).join('')}</ol>` : '')
  const toFill = view.items.map((i) => names[i]).filter(Boolean)
  const paperHint =
    view.ask === 'place'
      ? 'Schreibe in jeden leeren Kasten den passenden Begriff aus der Auswahl.'
      : view.ask === 'arrows'
        ? `Zeichne die fehlenden Pfeile ein und beschrifte sie (${view.kinds.map((k) => CS_KINDS[k].word).join(', ')}).`
        : view.ask === 'classify'
          ? `Schreibe den Kennbuchstaben (${view.categories.map((c) => c.code).join(', ')}) in diese Kästen: ${toFill.join(', ')}.`
          : arrowItems
            ? 'Kreise in der Liste die Nummern aller Beziehungen des zweiten Schemas ein, die sich unterscheiden.'
            : 'Kreise die Nummern aller Kästen des zweiten Schemas ein, die sich unterscheiden.'
  return { html, paperHint, answerBlank: view.ask === 'mark' ? 'Nummern: ______________' : '' }
}
