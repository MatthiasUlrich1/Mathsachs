/**
 * Pure logic for the food web widget (FoodWeb): draw the arrows of a food chain / food web between organism cards and
 * optionally assign trophic roles (Produzent, Konsument 1. bis 3. Ordnung, Destruent).
 *
 * Conventions:
 * - An arrow is the pair `[eaten, eater]` (`from` = Gefressener, `to` = Fresser). It points in the direction of the
 *   flow of matter and energy: Gras -> Heuschrecke means "Gras wird von der Heuschrecke gefressen". The instruction
 *   of every task says so explicitly.
 * - Nodes sit in rows (`level`, 0 = lowest row = bottom of the picture) and on a 5-column grid (`col` 0..4, fractions
 *   allowed). A chain without explicit positions gets a convex arrangement filled in alphabetical order (the picture never shows the order of the flow).
 * - Geometry is in SVG units (viewBox), never screen pixels. All sizes / font sizes are exported and shared by the
 *   component, the print SVG and the fit tests.
 * - The learner input is `{ edges, roles }`; both empty = untouched (never an answer).
 */

export type FwRole = 'producer' | 'consumer1' | 'consumer2' | 'consumer3' | 'decomposer'
export type FwEdge = [string, string]
export type FwAsk = 'edges' | 'roles' | 'both'

export const FW_ROLES: readonly FwRole[] = ['producer', 'consumer1', 'consumer2', 'consumer3', 'decomposer']
export const FW_ROLE_LABEL: Record<FwRole, string> = {
  producer: 'Produzent',
  consumer1: 'Konsument 1. Ordnung',
  consumer2: 'Konsument 2. Ordnung',
  consumer3: 'Konsument 3. Ordnung',
  decomposer: 'Destruent (Zersetzer)',
}
/** Short names for the second line of a card (fit into the card at FW_ROLE_FONT). */
export const FW_ROLE_SHORT: Record<FwRole, string> = {
  producer: 'Produzent',
  consumer1: 'Konsument 1',
  consumer2: 'Konsument 2',
  consumer3: 'Konsument 3',
  decomposer: 'Destruent',
}

export const FW_MIN_NODES = 2
export const FW_MAX_NODES = 12
export const FW_MAX_CHAIN = 5
export const FW_MAX_ROWS = 6
export const FW_MAX_PER_ROW = 5
export const FW_MAX_LABEL = 16
export const FW_MAX_EDGES = 40

/** Layout constants (viewBox units). */
export const FW_W = 720
export const FW_PAD = 16
export const FW_COLS = 5
export const FW_SLOT = (FW_W - 2 * FW_PAD) / FW_COLS
export const FW_CARD_W = 124
export const FW_CARD_H = 44
export const FW_ROW_PITCH = 72
export const FW_TOP = 8
export const FW_BOTTOM = 24
/** Free space between two cards of one row (and to the viewBox edge) that is kept at least. */
export const FW_CARD_GAP = 12
export const FW_LABEL_FONT = 12
export const FW_ROLE_FONT = 10
export const FW_NOTE_FONT = 11
/** Estimated glyph width as share of the font size (the fit tests use the same factor). */
export const FW_CHAR_W = 0.6
/** Width of the invisible hit line of an arrow (>= 22). */
export const FW_ARROW_HIT = 24
export const FW_ARROW_STROKE = 2.5
export const FW_HEAD_LEN = 11
export const FW_HEAD_HALF = 5.5
/** Gap between a card edge and the arrow. */
export const FW_EDGE_GAP = 2
/** Parallel offset of an arrow whose reverse arrow exists too. */
export const FW_PAIR_OFFSET = 7
/** A pointer movement beyond this (viewBox units) turns a press on a card into a drag. */
export const FW_DRAG_THRESHOLD = 8
export const FW_MIN_ARROW = 24

export interface FwNodeInput {
  id: string
  label: string
  level?: number
  col?: number
}
export interface FwNode {
  id: string
  label: string
  level: number
  col: number
}
export interface FwBox {
  id: string
  cx: number
  cy: number
  x: number
  y: number
  w: number
  h: number
}
export interface FwLayout {
  width: number
  height: number
  boxes: Record<string, FwBox>
}

/** Complete, validated description of a task (also the evaluation spec). */
export interface FwSpec {
  nodes: FwNode[]
  /** Arrows that have to exist (given ones included). */
  required: FwEdge[]
  /** Arrows that are allowed but not required. */
  optional: FwEdge[]
  /** Arrows that are drawn from the start and cannot be removed (subset of required / optional). */
  given: FwEdge[]
  /** Solution roles per node id (empty = no role question). */
  roles: Record<string, FwRole>
  /** Role chips offered. */
  roleOptions: FwRole[]
  ask: FwAsk
}

export interface FwInput {
  edges: FwEdge[]
  roles: Record<string, string>
}

export interface FwBuildInput {
  variant?: 'chain' | 'web'
  nodes: FwNodeInput[]
  edges?: FwEdge[]
  optionalEdges?: FwEdge[]
  givenEdges?: FwEdge[]
  roles?: Record<string, FwRole>
  roleOptions?: FwRole[]
}

export const fwEdgeKey = (e: readonly [string, string]): string => `${e[0]}>${e[1]}`
const sameEdge = (a: readonly [string, string], b: readonly [string, string]): boolean => a[0] === b[0] && a[1] === b[1]
const hasEdge = (list: readonly FwEdge[], e: readonly [string, string]): boolean => list.some((x) => sameEdge(x, e))
export const fwIsRole = (v: unknown): v is FwRole => typeof v === 'string' && (FW_ROLES as readonly string[]).includes(v)

const dedupe = (edges: readonly FwEdge[]): FwEdge[] => {
  const out: FwEdge[] = []
  for (const e of edges) if (!hasEdge(out, e)) out.push([e[0], e[1]])
  return out
}

/** Escape for text inside the print SVG. */
const esc = (s: string): string => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')

// ---------------------------------------------------------------------------
// Layout
// ---------------------------------------------------------------------------

/**
 * Card slots [col, level] of a chain without explicit positions, per number of cards. Convex arrangements: no arrow between any two
 * slots runs over a third card, so every order of a chain fits. The slots are filled in alphabetical order (not in the order of the flow).
 */
export const FW_CHAIN_SLOTS: Record<number, Array<[number, number]>> = {
  2: [[0.75, 0], [3.25, 0]],
  3: [[0.5, 0], [3.5, 0], [2, 1]],
  4: [[2, 0], [0.5, 1], [3.5, 1], [2, 2]],
  5: [[1, 0], [3, 0], [0, 1], [4, 1], [2, 2]],
}

/** Column spread of `n` nodes of one row without explicit columns. */
const spreadCols = (n: number): number[] => Array.from({ length: n }, (_, i) => (n === 1 ? 2 : (i + 0.5) * (FW_COLS / n) - 0.5))

/** Resolves levels / columns of the nodes: chain staircase and automatic spreading. Throws on an unusable input. */
export const fwResolveNodes = (nodes: readonly FwNodeInput[], variant: 'chain' | 'web'): FwNode[] => {
  const n = nodes.length
  const noPos = nodes.every((x) => x.level === undefined && x.col === undefined)
  if (variant === 'chain' && noPos) {
    // The arrangement must not show the order of the chain: the cards are placed by alphabet, never by the flow.
    const slots = FW_CHAIN_SLOTS[n]
    if (!slots) throw new Error(`Eine Kette hat ${FW_MIN_NODES} bis ${FW_MAX_CHAIN} Lebewesen`)
    const sorted = [...nodes].sort((a, b) => a.label.trim().localeCompare(b.label.trim(), 'de'))
    return nodes.map((x) => {
      const [col, level] = slots[sorted.indexOf(x)]!
      return { id: x.id, label: x.label.trim(), level, col }
    })
  }
  if (nodes.some((x) => x.level === undefined)) throw new Error('Jedes Lebewesen braucht eine Zeile (level), außer bei einer Kette ohne Positionen')
  const out: FwNode[] = nodes.map((x) => ({ id: x.id, label: x.label.trim(), level: x.level!, col: x.col ?? Number.NaN }))
  const byLevel = new Map<number, FwNode[]>()
  for (const node of out) byLevel.set(node.level, [...(byLevel.get(node.level) ?? []), node])
  for (const row of byLevel.values()) {
    const given = row.filter((r) => !Number.isNaN(r.col)).length
    if (given !== 0 && given !== row.length) throw new Error('In einer Zeile entweder allen oder keinem Lebewesen eine Spalte (col) geben')
    if (given === 0) spreadCols(row.length).forEach((c, i) => (row[i]!.col = c))
  }
  return out
}

/** Card boxes. Row 0 (lowest level) is at the bottom. */
export const fwLayout = (nodes: readonly FwNode[]): FwLayout => {
  const levels = [...new Set(nodes.map((x) => x.level))].sort((a, b) => a - b)
  const rows = Math.max(1, levels.length)
  const height = FW_TOP + rows * FW_ROW_PITCH + FW_BOTTOM
  const boxes: Record<string, FwBox> = {}
  for (const node of nodes) {
    const rank = levels.indexOf(node.level)
    const cx = FW_PAD + (node.col + 0.5) * FW_SLOT
    const cy = height - FW_BOTTOM - (rank + 0.5) * FW_ROW_PITCH
    boxes[node.id] = { id: node.id, cx, cy, x: cx - FW_CARD_W / 2, y: cy - FW_CARD_H / 2, w: FW_CARD_W, h: FW_CARD_H }
  }
  return { width: FW_W, height, boxes }
}

/** Topmost card at a point (viewBox units), `pad` widens the cards. */
export const fwNodeAt = (layout: FwLayout, x: number, y: number, pad = 4): string | null => {
  for (const b of Object.values(layout.boxes)) {
    if (x >= b.x - pad && x <= b.x + b.w + pad && y >= b.y - pad && y <= b.y + b.h + pad) return b.id
  }
  return null
}

export interface FwArrow {
  x1: number
  y1: number
  x2: number
  y2: number
  /** Polygon points of the arrow head. */
  head: string
  /** Middle of the visible arrow (for marks). */
  mx: number
  my: number
  length: number
}

const clipT = (dx: number, dy: number, hw: number, hh: number): number => {
  const tx = dx === 0 ? Number.POSITIVE_INFINITY : hw / Math.abs(dx)
  const ty = dy === 0 ? Number.POSITIVE_INFINITY : hh / Math.abs(dy)
  return Math.min(tx, ty)
}

const r1 = (v: number): number => Math.round(v * 10) / 10

/** Arrow between two cards, clipped to the card borders; `offset` shifts it sideways (pair of opposite arrows). */
export const fwArrow = (layout: FwLayout, from: string, to: string, offset = 0): FwArrow | null => {
  const a = layout.boxes[from]
  const b = layout.boxes[to]
  if (!a || !b || from === to) return null
  const dx = b.cx - a.cx
  const dy = b.cy - a.cy
  const dist = Math.hypot(dx, dy)
  if (dist === 0) return null
  const ux = dx / dist
  const uy = dy / dist
  const nx = -uy
  const ny = ux
  const ta = clipT(dx, dy, a.w / 2 + FW_EDGE_GAP, a.h / 2 + FW_EDGE_GAP)
  const tb = clipT(dx, dy, b.w / 2 + FW_EDGE_GAP, b.h / 2 + FW_EDGE_GAP)
  const sx = a.cx + dx * ta + nx * offset
  const sy = a.cy + dy * ta + ny * offset
  const ex = b.cx - dx * tb + nx * offset
  const ey = b.cy - dy * tb + ny * offset
  const length = Math.hypot(ex - sx, ey - sy)
  if (ta + tb >= 1) return { x1: r1(sx), y1: r1(sy), x2: r1(sx), y2: r1(sy), head: '', mx: r1(sx), my: r1(sy), length: 0 }
  const bx = ex - ux * FW_HEAD_LEN
  const by = ey - uy * FW_HEAD_LEN
  const head = [
    [ex, ey],
    [bx + nx * FW_HEAD_HALF, by + ny * FW_HEAD_HALF],
    [bx - nx * FW_HEAD_HALF, by - ny * FW_HEAD_HALF],
  ]
    .map(([px, py]) => `${r1(px!)},${r1(py!)}`)
    .join(' ')
  return { x1: r1(sx), y1: r1(sy), x2: r1(bx + ux), y2: r1(by + uy), head, mx: r1((sx + ex) / 2), my: r1((sy + ey) / 2), length }
}

/** Offset of an arrow: sideways when the opposite arrow exists as well. */
export const fwPairOffset = (edges: readonly FwEdge[], e: readonly [string, string]): number => (hasEdge(edges, [e[1], e[0]]) ? FW_PAIR_OFFSET : 0)

/** Does the segment cross the rectangle widened by `pad`? (Liang-Barsky) */
export const fwSegmentHitsBox = (x1: number, y1: number, x2: number, y2: number, b: FwBox, pad = 0): boolean => {
  const xmin = b.x - pad
  const xmax = b.x + b.w + pad
  const ymin = b.y - pad
  const ymax = b.y + b.h + pad
  const dx = x2 - x1
  const dy = y2 - y1
  let t0 = 0
  let t1 = 1
  const p = [-dx, dx, -dy, dy]
  const q = [x1 - xmin, xmax - x1, y1 - ymin, ymax - y1]
  for (let i = 0; i < 4; i++) {
    if (p[i] === 0) {
      if (q[i]! < 0) return false
    } else {
      const t = q[i]! / p[i]!
      if (p[i]! < 0) t0 = Math.max(t0, t)
      else t1 = Math.min(t1, t)
      if (t0 > t1) return false
    }
  }
  return true
}

/** Boxes (other than the two ends) that the centre line of an arrow runs through. */
export const fwBlockingNodes = (layout: FwLayout, from: string, to: string): string[] => {
  const a = layout.boxes[from]
  const b = layout.boxes[to]
  if (!a || !b) return []
  return Object.values(layout.boxes)
    .filter((c) => c.id !== from && c.id !== to && fwSegmentHitsBox(a.cx, a.cy, b.cx, b.cy, c, 2))
    .map((c) => c.id)
}

/** Every text of the picture fits into the viewBox: returns the offending texts (empty = fine). */
export const fwTextOverflows = (layout: FwLayout, labels: Record<string, string>, withRoles: boolean): string[] => {
  const bad: string[] = []
  const fit = (text: string, font: number, cx: number, anchorWidthLimit: number, what: string) => {
    const w = text.length * font * FW_CHAR_W
    if (w > anchorWidthLimit || cx - w / 2 < 0 || cx + w / 2 > layout.width) bad.push(what)
  }
  for (const b of Object.values(layout.boxes)) {
    fit(labels[b.id] ?? '', FW_LABEL_FONT, b.cx, FW_CARD_W - 8, `Name „${labels[b.id] ?? ''}“`)
    if (withRoles) {
      fit('Rolle wählen', FW_ROLE_FONT, b.cx, FW_CARD_W - 8, 'Rollenzeile')
      for (const r of FW_ROLES) fit(FW_ROLE_SHORT[r], FW_ROLE_FONT, b.cx, FW_CARD_W - 8, `Rolle ${r}`)
      for (const r of FW_ROLES) fit(`richtig: ${FW_ROLE_SHORT[r]}`, FW_NOTE_FONT, b.cx, FW_SLOT - 4, `Hinweis ${r}`)
    }
    if (b.x < 0 || b.y < 0 || b.x + b.w > layout.width || b.y + b.h > layout.height) bad.push(`Karte „${labels[b.id] ?? b.id}“ außerhalb`)
  }
  return bad
}

/** True when two cards (plus the gap) overlap. */
export const fwOverlappingNodes = (layout: FwLayout): Array<[string, string]> => {
  const list = Object.values(layout.boxes)
  const out: Array<[string, string]> = []
  for (let i = 0; i < list.length; i++) {
    for (let j = i + 1; j < list.length; j++) {
      const a = list[i]!
      const b = list[j]!
      const sepX = Math.abs(a.cx - b.cx) >= FW_CARD_W + FW_CARD_GAP
      const sepY = Math.abs(a.cy - b.cy) >= FW_CARD_H + 8
      if (!sepX && !sepY) out.push([a.id, b.id])
    }
  }
  return out
}

// ---------------------------------------------------------------------------
// Graph helpers
// ---------------------------------------------------------------------------

/** A directed cycle (list of node ids, first = last) or null. */
export const fwFindCycle = (edges: readonly FwEdge[]): string[] | null => {
  const next = new Map<string, string[]>()
  for (const [a, b] of edges) next.set(a, [...(next.get(a) ?? []), b])
  const state = new Map<string, 1 | 2>()
  const stack: string[] = []
  const visit = (n: string): string[] | null => {
    state.set(n, 1)
    stack.push(n)
    for (const m of next.get(n) ?? []) {
      if (state.get(m) === 1) return [...stack.slice(stack.indexOf(m)), m]
      if (!state.has(m)) {
        const found = visit(m)
        if (found) return found
      }
    }
    stack.pop()
    state.set(n, 2)
    return null
  }
  for (const n of next.keys()) {
    if (!state.has(n)) {
      const found = visit(n)
      if (found) return found
    }
  }
  return null
}

/** Is the set of arrows a single linear chain (every node at most one in / one out, connected path)? */
export const fwIsLinearChain = (edges: readonly FwEdge[]): boolean => {
  if (edges.length === 0) return false
  const outs = new Map<string, number>()
  const ins = new Map<string, number>()
  for (const [a, b] of edges) {
    outs.set(a, (outs.get(a) ?? 0) + 1)
    ins.set(b, (ins.get(b) ?? 0) + 1)
  }
  if ([...outs.values(), ...ins.values()].some((v) => v > 1)) return false
  const starts = [...outs.keys()].filter((k) => !ins.has(k))
  return starts.length === 1 && !fwFindCycle(edges)
}

// ---------------------------------------------------------------------------
// Spec
// ---------------------------------------------------------------------------

/** Builds and validates the spec of a task. Throws a German message on an unusable input. */
export const fwBuildSpec = (input: FwBuildInput): FwSpec => {
  const variant = input.variant ?? 'web'
  const n = input.nodes.length
  if (n < FW_MIN_NODES || n > (variant === 'chain' ? FW_MAX_CHAIN : FW_MAX_NODES)) {
    throw new Error(`${variant === 'chain' ? 'Eine Kette hat' : 'Ein Netz hat'} ${FW_MIN_NODES} bis ${variant === 'chain' ? FW_MAX_CHAIN : FW_MAX_NODES} Lebewesen`)
  }
  const ids = new Set<string>()
  const labels = new Set<string>()
  for (const node of input.nodes) {
    if (!/^[A-Za-z0-9_-]+$/.test(node.id)) throw new Error(`Ungültige Kennung „${node.id}“`)
    if (ids.has(node.id)) throw new Error(`Kennung „${node.id}“ doppelt`)
    ids.add(node.id)
    const label = node.label.trim()
    if (label === '' || label.length > FW_MAX_LABEL) throw new Error(`Name „${label}“ muss 1 bis ${FW_MAX_LABEL} Zeichen haben`)
    if (labels.has(label.toLowerCase())) throw new Error(`Name „${label}“ doppelt`)
    labels.add(label.toLowerCase())
    for (const v of [node.level, node.col]) if (v !== undefined && !Number.isFinite(v)) throw new Error('level / col müssen Zahlen sein')
    if (node.level !== undefined && (!Number.isInteger(node.level) || node.level < 0)) throw new Error('level ist eine ganze Zahl ab 0')
    if (node.col !== undefined && (node.col < 0 || node.col > FW_COLS - 1)) throw new Error(`col liegt zwischen 0 und ${FW_COLS - 1}`)
  }
  const nodes = fwResolveNodes(input.nodes, variant)
  const rowSizes = new Map<number, number>()
  for (const node of nodes) rowSizes.set(node.level, (rowSizes.get(node.level) ?? 0) + 1)
  if (rowSizes.size > FW_MAX_ROWS) throw new Error(`Höchstens ${FW_MAX_ROWS} Zeilen`)
  if ([...rowSizes.values()].some((v) => v > FW_MAX_PER_ROW)) throw new Error(`Höchstens ${FW_MAX_PER_ROW} Lebewesen pro Zeile`)

  const checkEdges = (list: readonly FwEdge[] | undefined, what: string): FwEdge[] => {
    const out = dedupe(list ?? [])
    for (const [a, b] of out) {
      if (!ids.has(a) || !ids.has(b)) throw new Error(`${what}: unbekanntes Lebewesen in ${a} > ${b}`)
      if (a === b) throw new Error(`${what}: Pfeil von ${a} zu sich selbst`)
    }
    return out
  }
  let required = checkEdges(input.edges, 'Pfeile')
  if (input.edges === undefined && variant === 'chain') required = nodes.slice(1).map((x, i) => [nodes[i]!.id, x.id] as FwEdge)
  const optional = checkEdges(input.optionalEdges, 'Zusatzpfeile')
  const given = checkEdges(input.givenEdges, 'Vorgegebene Pfeile')
  for (const e of optional) if (hasEdge(required, e)) throw new Error(`Pfeil ${fwEdgeKey(e)} steht in Pfeilen und Zusatzpfeilen`)
  for (const e of given) if (!hasEdge(required, e) && !hasEdge(optional, e)) throw new Error(`Vorgegebener Pfeil ${fwEdgeKey(e)} ist nicht Teil der Lösung`)
  const all = [...required, ...optional]
  if (required.length + optional.length > FW_MAX_EDGES) throw new Error(`Höchstens ${FW_MAX_EDGES} Pfeile`)
  if (required.length > 0 && required.every((e) => hasEdge(given, e))) throw new Error('Alle Pfeile sind vorgegeben: nichts zu zeichnen')

  const roles = { ...(input.roles ?? {}) }
  const roleIds = Object.keys(roles)
  for (const id of roleIds) {
    if (!ids.has(id)) throw new Error(`Rolle für unbekanntes Lebewesen ${id}`)
    if (!fwIsRole(roles[id])) throw new Error(`Unbekannte Rolle bei ${id}`)
  }
  if (roleIds.length > 0 && roleIds.length !== nodes.length) throw new Error('Rollen: jedes Lebewesen braucht eine Rolle')
  const roleOptions = input.roleOptions && input.roleOptions.length > 0 ? [...new Set(input.roleOptions)] : [...FW_ROLES]
  for (const id of roleIds) if (!roleOptions.includes(roles[id]!)) throw new Error(`Rolle von ${id} fehlt unter den angebotenen Rollen`)
  if (roleIds.length > 0 && new Set(Object.values(roles)).size < 2) throw new Error('Rollen: mindestens zwei verschiedene Rollen verwenden')

  const askEdges = required.length > 0
  const askRoles = roleIds.length > 0
  if (!askEdges && !askRoles) throw new Error('Weder Pfeile noch Rollen als Lösung')
  if (!askEdges && (optional.length > 0 || given.length > 0)) throw new Error('Zusatz- oder vorgegebene Pfeile ohne Pfeile als Lösung')

  const spec: FwSpec = { nodes, required, optional, given, roles, roleOptions, ask: askEdges && askRoles ? 'both' : askEdges ? 'edges' : 'roles' }

  const layout = fwLayout(nodes)
  const labelOf: Record<string, string> = Object.fromEntries(nodes.map((x) => [x.id, x.label]))
  const overlaps = fwOverlappingNodes(layout)
  if (overlaps.length > 0) throw new Error(`Karten überlappen: ${overlaps.map(([a, b]) => `${labelOf[a]}/${labelOf[b]}`).join(', ')}`)
  const overflow = fwTextOverflows(layout, labelOf, askRoles)
  if (overflow.length > 0) throw new Error(`Text passt nicht: ${overflow.join(', ')}`)
  for (const [a, b] of all) {
    const arrow = fwArrow(layout, a, b)
    if (!arrow || arrow.length < FW_MIN_ARROW) throw new Error(`Pfeil ${labelOf[a]} > ${labelOf[b]} ist zu kurz (Karten weiter auseinander setzen)`)
    const blocked = fwBlockingNodes(layout, a, b)
    if (blocked.length > 0) throw new Error(`Pfeil ${labelOf[a]} > ${labelOf[b]} läuft über „${labelOf[blocked[0]!]}“ (col ändern)`)
  }
  return spec
}

// ---------------------------------------------------------------------------
// Input, evaluation
// ---------------------------------------------------------------------------

export const fwEmptyInput = (): FwInput => ({ edges: [], roles: {} })

export const fwTouched = (input: { edges?: readonly unknown[]; roles?: Record<string, unknown> }): boolean =>
  (input.edges?.length ?? 0) > 0 || Object.keys(input.roles ?? {}).length > 0

/** Learner arrows / roles reduced to known nodes, no self loops, no duplicates. */
export const fwCleanInput = (spec: Pick<FwSpec, 'nodes'>, input: FwInput): FwInput => {
  const ids = new Set(spec.nodes.map((x) => x.id))
  const edges = dedupe((input.edges ?? []).filter(([a, b]) => ids.has(a) && ids.has(b) && a !== b))
  const roles: Record<string, string> = {}
  for (const [id, r] of Object.entries(input.roles ?? {})) if (ids.has(id) && fwIsRole(r)) roles[id] = r
  return { edges, roles }
}

export interface FwEvaluation {
  ok: boolean
  /** Share in [0, 1]: (hits - wrong arrows) / (required drawn arrows + role questions). */
  fraction: number
  /** One flag per required arrow the learner has to draw (in spec order), then one per node with a role. */
  parts: boolean[]
  /** Required arrows (not given) the learner did not draw. */
  missing: FwEdge[]
  /** Drawn arrows that are neither required nor optional. */
  wrong: FwEdge[]
  /** Subset of `wrong`: the opposite arrow would be right. */
  reversed: FwEdge[]
  /** Nodes with a wrong or missing role. */
  roleWrong: string[]
  /** A cycle in the arrows of the learner (given ones included) that the solution does not have. */
  cycle: string[] | null
}

export const fwEvaluate = (spec: FwSpec, raw: FwInput): FwEvaluation => {
  const input = fwCleanInput(spec, raw)
  const valid = [...spec.required, ...spec.optional]
  const toDraw = spec.required.filter((e) => !hasEdge(spec.given, e))
  const drawn = input.edges.filter((e) => !hasEdge(spec.given, e))
  const hits = toDraw.map((e) => hasEdge(drawn, e))
  const wrong = drawn.filter((e) => !hasEdge(valid, e))
  const reversed = wrong.filter((e) => hasEdge(valid, [e[1], e[0]]))
  const roleIds = spec.nodes.filter((x) => spec.roles[x.id] !== undefined).map((x) => x.id)
  const roleHits = roleIds.map((id) => input.roles[id] === spec.roles[id])
  const total = toDraw.length + roleIds.length
  const good = hits.filter(Boolean).length + roleHits.filter(Boolean).length
  const ok = hits.every(Boolean) && wrong.length === 0 && roleHits.every(Boolean) && total > 0
  const all = dedupe([...spec.given, ...drawn])
  const cycle = fwFindCycle(all) && !fwFindCycle(valid) ? fwFindCycle(all) : null
  return {
    ok,
    fraction: ok ? 1 : total === 0 ? 0 : Math.min(0.99, Math.max(0, (good - wrong.length) / total)),
    parts: [...hits, ...roleHits],
    missing: toDraw.filter((_, i) => !hits[i]),
    wrong,
    reversed,
    roleWrong: roleIds.filter((_, i) => !roleHits[i]),
    cycle,
  }
}

/** Feedback sentences for the feedback state (after checking). */
export const fwFeedback = (spec: FwSpec, raw: FwInput): string[] => {
  const input = fwCleanInput(spec, raw)
  const ev = fwEvaluate(spec, input)
  const name = (id: string) => spec.nodes.find((x) => x.id === id)?.label ?? id
  const out: string[] = []
  for (const [a, b] of ev.reversed) {
    out.push(`Der Pfeil zwischen „${name(a)}“ und „${name(b)}“ zeigt in die falsche Richtung: Er zeigt vom Gefressenen („${name(b)}“) zum Fresser („${name(a)}“), also in Richtung des Energieflusses.`)
  }
  for (const [a, b] of ev.wrong.filter((e) => !hasEdge(ev.reversed, e))) {
    out.push(`„${name(b)}“ frisst „${name(a)}“ nicht: Dieser Pfeil gehört nicht in das Nahrungsnetz.`)
  }
  if (ev.cycle) out.push(`Die Pfeile laufen im Kreis (${ev.cycle.map(name).join(' → ')}). Entlang einer Nahrungskette führt der Weg nie zurück.`)
  if (ev.missing.length > 0) out.push(`${ev.missing.length === 1 ? 'Es fehlt ein Pfeil' : `Es fehlen ${ev.missing.length} Pfeile`} (gestrichelt eingezeichnet).`)
  for (const id of ev.roleWrong) {
    const given = input.roles[id]
    out.push(
      given && fwIsRole(given)
        ? `„${name(id)}“ ist ${FW_ROLE_LABEL[spec.roles[id]!]}, nicht ${FW_ROLE_LABEL[given]}.`
        : `„${name(id)}“ hat noch keine Rolle, richtig ist ${FW_ROLE_LABEL[spec.roles[id]!]}.`,
    )
  }
  return out
}

/** Short text for the exam protocol / summaries. */
export const fwSummary = (input: FwInput, labels: Record<string, string>): string => {
  if (!fwTouched(input)) return '—'
  const name = (id: string) => labels[id] ?? id
  const parts: string[] = []
  if (input.edges.length > 0) parts.push(`Pfeile: ${input.edges.map(([a, b]) => `${name(a)} → ${name(b)}`).join('; ')}`)
  const roles = Object.entries(input.roles).filter(([, r]) => fwIsRole(r))
  if (roles.length > 0) parts.push(`Rollen: ${roles.map(([id, r]) => `${name(id)} = ${FW_ROLE_LABEL[r as FwRole]}`).join('; ')}`)
  return parts.join(' | ')
}

// ---------------------------------------------------------------------------
// Interaction state machine (pure; the component only forwards events)
// ---------------------------------------------------------------------------

export type FwTool = 'edges' | 'roles'
export interface FwUi {
  tool: FwTool
  /** Card selected as source of an arrow (edges tool) or as target of a role (roles tool). */
  selected: string | null
  /** Role chip armed for the next card tap. */
  pendingRole: FwRole | null
}
export interface FwStep {
  ui: FwUi
  input: FwInput
  message: string
}

export const fwInitialUi = (ask: FwAsk): FwUi => ({ tool: ask === 'roles' ? 'roles' : 'edges', selected: null, pendingRole: null })

const nameOf = (nodes: readonly FwNode[], id: string): string => nodes.find((x) => x.id === id)?.label ?? id

/** Add `[from, to]`; refuses duplicates (also of given arrows), self loops and too many arrows. */
export const fwAddEdge = (spec: Pick<FwSpec, 'nodes' | 'given'>, input: FwInput, from: string, to: string): FwStep & { added: boolean } => {
  const ui = { tool: 'edges' as FwTool, selected: null, pendingRole: null }
  if (from === to) return { ui, input, message: 'Ein Lebewesen frisst sich nicht selbst: wähle zwei verschiedene.', added: false }
  const e: FwEdge = [from, to]
  if (hasEdge(input.edges, e) || hasEdge(spec.given, e)) {
    return { ui, input, message: `Diesen Pfeil gibt es schon (${nameOf(spec.nodes, from)} → ${nameOf(spec.nodes, to)}).`, added: false }
  }
  if (input.edges.length >= FW_MAX_EDGES) return { ui, input, message: 'Es sind schon sehr viele Pfeile da. Entferne zuerst einen.', added: false }
  return {
    ui,
    input: { ...input, edges: [...input.edges, e] },
    message: `Pfeil gezeichnet: ${nameOf(spec.nodes, from)} wird von ${nameOf(spec.nodes, to)} gefressen.`,
    added: true,
  }
}

export const fwRemoveEdge = (spec: Pick<FwSpec, 'nodes'>, input: FwInput, e: readonly [string, string]): FwStep => ({
  ui: { tool: 'edges', selected: null, pendingRole: null },
  input: { ...input, edges: input.edges.filter((x) => !sameEdge(x, e)) },
  message: `Pfeil entfernt: ${nameOf(spec.nodes, e[0])} → ${nameOf(spec.nodes, e[1])}.`,
})

/** Assign `role` to a node (the same role again clears it). */
export const fwAssignRole = (input: FwInput, id: string, role: FwRole): FwInput => {
  const roles = { ...input.roles }
  if (roles[id] === role) delete roles[id]
  else roles[id] = role
  return { ...input, roles }
}

/** A tap (or Enter) on a card. */
export const fwTapNode = (spec: Pick<FwSpec, 'nodes' | 'given'>, ui: FwUi, input: FwInput, id: string): FwStep => {
  const name = nameOf(spec.nodes, id)
  if (ui.tool === 'edges') {
    if (ui.selected === null) {
      return { ui: { ...ui, selected: id }, input, message: `${name} gewählt. Tippe jetzt auf das Lebewesen, das ${name} frisst. Der Pfeil zeigt von ${name} dorthin.` }
    }
    if (ui.selected === id) return { ui: { ...ui, selected: null }, input, message: 'Auswahl aufgehoben.' }
    const step = fwAddEdge(spec, input, ui.selected, id)
    return { ui: { ...ui, selected: null }, input: step.input, message: step.message }
  }
  if (ui.pendingRole) {
    const next = fwAssignRole(input, id, ui.pendingRole)
    const set = next.roles[id] === ui.pendingRole
    return { ui, input: next, message: set ? `${name}: ${FW_ROLE_LABEL[ui.pendingRole]}.` : `${name}: Rolle entfernt.` }
  }
  if (ui.selected === id) return { ui: { ...ui, selected: null }, input, message: 'Auswahl aufgehoben.' }
  return { ui: { ...ui, selected: id }, input, message: `${name} gewählt. Wähle jetzt die Rolle.` }
}

/** A tap on a role chip. */
export const fwTapRole = (spec: Pick<FwSpec, 'nodes'>, ui: FwUi, input: FwInput, role: FwRole): FwStep => {
  if (ui.selected !== null) {
    const next = fwAssignRole(input, ui.selected, role)
    const set = next.roles[ui.selected] === role
    const name = nameOf(spec.nodes, ui.selected)
    return { ui: { ...ui, selected: null }, input: next, message: set ? `${name}: ${FW_ROLE_LABEL[role]}.` : `${name}: Rolle entfernt.` }
  }
  if (ui.pendingRole === role) return { ui: { ...ui, pendingRole: null }, input, message: 'Rolle abgewählt.' }
  return { ui: { ...ui, pendingRole: role }, input, message: `${FW_ROLE_LABEL[role]} gewählt. Tippe jetzt auf die passenden Lebewesen.` }
}

// ---------------------------------------------------------------------------
// Print
// ---------------------------------------------------------------------------

/** Worksheet print: the cards (and the given arrows) to draw the arrows into with a pencil. Black and white. */
export const foodWebPrintSvg = (nodes: readonly FwNode[], given: readonly FwEdge[] = []): string => {
  const layout = fwLayout(nodes)
  const parts: string[] = [
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${layout.width} ${layout.height}" width="100%" style="max-width:640px" role="img" aria-label="Lebewesen für das Nahrungsnetz" font-family="sans-serif">`,
  ]
  for (const [a, b] of given) {
    const arrow = fwArrow(layout, a, b, fwPairOffset(given, [a, b]))
    if (arrow) parts.push(`<line x1="${arrow.x1}" y1="${arrow.y1}" x2="${arrow.x2}" y2="${arrow.y2}" stroke="black" stroke-width="${FW_ARROW_STROKE}"/><polygon points="${arrow.head}" fill="black"/>`)
  }
  for (const node of nodes) {
    const b = layout.boxes[node.id]!
    parts.push(
      `<rect x="${b.x}" y="${b.y}" width="${b.w}" height="${b.h}" rx="8" fill="white" stroke="black" stroke-width="1.5"/>` +
        `<text x="${b.cx}" y="${b.cy + FW_LABEL_FONT * 0.35}" text-anchor="middle" font-size="${FW_LABEL_FONT}" fill="black">${esc(node.label)}</text>`,
    )
  }
  parts.push('</svg>')
  return parts.join('')
}

// ---------------------------------------------------------------------------
// Authoring text formats (task authoring panel)
// ---------------------------------------------------------------------------

/** One organism per line: "Name", "Name | Zeile" or "Name | Zeile | Spalte" (comma decimal allowed). Ids are n1, n2, ... */
export const fwParseNodeLines = (text: string): FwNodeInput[] =>
  text
    .split('\n')
    .map((l) => l.trim())
    .filter(Boolean)
    .map((line, i) => {
      const [label = '', level, col] = line.split('|').map((s) => s.trim())
      const num = (v: string | undefined): number | undefined => (v === undefined || v === '' ? undefined : Number(v.replace(',', '.')))
      return { id: `n${i + 1}`, label, level: num(level), col: num(col) }
    })

const findNode = (nodes: readonly FwNodeInput[], name: string): string => {
  const hit = nodes.find((x) => x.label.trim().toLowerCase() === name.trim().toLowerCase())
  if (!hit) throw new Error(`Unbekanntes Lebewesen „${name.trim()}“`)
  return hit.id
}

/** One arrow per line as "Gefressener > Fresser" (names as in the organism list; "→" and "->" work too). */
export const fwParseEdgeLines = (text: string, nodes: readonly FwNodeInput[]): FwEdge[] =>
  text
    .split('\n')
    .map((l) => l.trim())
    .filter(Boolean)
    .map((line) => {
      const parts = line.split(/\s*(?:->|→|>)\s*/)
      if (parts.length !== 2) throw new Error(`Pfeil „${line}“: Schreibe „Gefressener > Fresser“`)
      return [findNode(nodes, parts[0]!), findNode(nodes, parts[1]!)] as FwEdge
    })

/** Reads a role word ("Produzent", "Konsument 1", "K2", "Destruent", ...); null when not understood. */
export const fwParseRole = (word: string): FwRole | null => {
  const w = word.trim().toLowerCase().replace(/\./g, '').replace(/\s+/g, ' ')
  if (/^(produzent|p)$/.test(w)) return 'producer'
  if (/^(destruent|zersetzer|d)$/.test(w)) return 'decomposer'
  const m = /^(?:konsument|k)\s*([123])(?:\s*ordnung)?$/.exec(w)
  return m ? (`consumer${m[1]}` as FwRole) : null
}

/** One role per line as "Name = Produzent". */
export const fwParseRoleLines = (text: string, nodes: readonly FwNodeInput[]): Record<string, FwRole> => {
  const out: Record<string, FwRole> = {}
  for (const line of text.split('\n').map((l) => l.trim()).filter(Boolean)) {
    const cut = line.lastIndexOf('=')
    if (cut < 0) throw new Error(`Rolle „${line}“: Schreibe „Name = Produzent“`)
    const role = fwParseRole(line.slice(cut + 1))
    if (!role) throw new Error(`Rolle „${line.slice(cut + 1).trim()}“ unbekannt (Produzent, Konsument 1, Konsument 2, Konsument 3, Destruent)`)
    out[findNode(nodes, line.slice(0, cut))] = role
  }
  return out
}
