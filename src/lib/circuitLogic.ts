/**
 * Logic of the circuit builder: the net topology of the placed tiles, a small DC simulation
 * (modified nodal analysis, ideal sources and meters), the declarative check rules and the
 * author validation. Everything is decided on the topology (which ports touch which), never on
 * exact positions. Switch states are tried exhaustively (at most 2^6 combinations).
 */
import {
  CIRCUIT_KINDS,
  CIRCUIT_MAX_COLS,
  CIRCUIT_MAX_LABEL,
  CIRCUIT_MAX_ROWS,
  CIRCUIT_MAX_STOCK,
  CIRCUIT_MAX_SWITCHES,
  CIRCUIT_MIN_COLS,
  CIRCUIT_MIN_ROWS,
  CIRCUIT_PORTS,
  CIRCUIT_TILE,
  CIRCUIT_CHAR_WIDTH,
  CIRCUIT_TILE_LABEL_SIZE,
  CIRCUIT_LABEL_PAD,
  SIDE_DELTA,
  circuitPortSide,
  isLoadKind,
  isSwitchKind,
  isWireKind,
  type CircuitKind,
} from './circuitGeometry'

export interface CircuitStockItem {
  id: string
  kind: CircuitKind
  /** Short label shown on the tile (e.g. "L1"); needed to tell equal parts apart. */
  label?: string
}

export interface CircuitPlacement {
  id: string
  col: number
  row: number
  /** Quarter turns clockwise (0..3). */
  rot: number
  /** Switch position: switch closed, button pressed, changeover on throw B. */
  on?: boolean
}

export type CircuitStockInput = CircuitKind | { kind: CircuitKind; id?: string; label?: string }

export type CircuitLogicTable = 'AND' | 'OR' | 'XOR' | 'NAND' | 'NOR' | 'XNOR' | boolean[]

export type CircuitRule =
  /** In some switch position current flows through every listed part at the same time. */
  | { type: 'closedLoop'; through: string[] }
  /** The two parts always carry the same current (one branch, no junction between them). */
  | { type: 'series'; a: string; b: string }
  /** The two parts share both end nets (and are connected to a source); a voltmeter across a lamp. */
  | { type: 'parallel'; a: string; b: string }
  /** Output part is active exactly as the table says for all positions of the input switches (index: first input = highest bit). */
  | { type: 'logic'; inputs: string[]; output: string; table: CircuitLogicTable }
  /** The source is never bridged directly (in no switch position). Always enforced, may also be listed. */
  | { type: 'noShortCircuit' }
  /** Toggling `switch` changes `target`; with `only` no other consumer reacts to it. */
  | { type: 'switchControls'; switch: string; target: string; only?: boolean }
  /** All listed parts are placed on the board. */
  | { type: 'uses'; ids: string[] }

// ---------------------------------------------------------------- stock

export const normalizeCircuitStock = (stock: CircuitStockInput[]): CircuitStockItem[] =>
  stock.map((s) => {
    const item = typeof s === 'string' ? { kind: s } : s
    const id = 'id' in item && item.id ? item.id : item.kind
    return { id, kind: item.kind, ...('label' in item && item.label ? { label: item.label } : {}) }
  })

// ---------------------------------------------------------------- structure

class UnionFind {
  private p: number[]
  constructor(n: number | number[]) {
    this.p = typeof n === 'number' ? Array.from({ length: n }, (_, i) => i) : n.slice()
  }
  find(x: number): number {
    let r = x
    while (this.p[r] !== r) r = this.p[r]!
    let c = x
    while (this.p[c] !== r) {
      const nx = this.p[c]!
      this.p[c] = r
      c = nx
    }
    return r
  }
  union(a: number, b: number): void {
    const ra = this.find(a)
    const rb = this.find(b)
    if (ra !== rb) this.p[ra] = rb
  }
  clone(): UnionFind {
    return new UnionFind(this.p)
  }
}

interface Structure {
  stock: CircuitStockItem[]
  byId: Map<string, CircuitStockItem>
  stockIndex: Map<string, number>
  placed: CircuitPlacement[]
  nodeBase: Map<string, number>
  nodes: number
  uf: UnionFind
}

type ElemType = 'src' | 'res' | 'zero' | 'diode' | 'volt'
interface Elem {
  id: string
  type: ElemType
  a: number
  b: number
  stockIndex: number
}

const buildStructure = (stock: CircuitStockItem[], placed: CircuitPlacement[]): Structure => {
  const byId = new Map(stock.map((s) => [s.id, s]))
  const stockIndex = new Map(stock.map((s, i) => [s.id, i]))
  const nodeBase = new Map<string, number>()
  let nodes = 0
  for (const p of placed) {
    nodeBase.set(p.id, nodes)
    nodes += CIRCUIT_PORTS[byId.get(p.id)!.kind].length
  }
  const uf = new UnionFind(nodes)
  const at = new Map(placed.map((p) => [`${p.col},${p.row}`, p]))
  for (const p of placed) {
    const kind = byId.get(p.id)!.kind
    const base = nodeBase.get(p.id)!
    const n = CIRCUIT_PORTS[kind].length
    if (isWireKind(kind)) for (let i = 1; i < n; i++) uf.union(base, base + i)
    for (let i = 0; i < n; i++) {
      const side = circuitPortSide(kind, i, p.rot)
      const d = SIDE_DELTA[side]!
      const q = at.get(`${p.col + d.dc},${p.row + d.dr}`)
      if (!q) continue
      const qKind = byId.get(q.id)!.kind
      const need = (side + 2) % 4
      for (let j = 0; j < CIRCUIT_PORTS[qKind].length; j++) {
        if (circuitPortSide(qKind, j, q.rot) === need) uf.union(base + i, nodeBase.get(q.id)! + j)
      }
    }
  }
  return { stock, byId, stockIndex, placed, nodeBase, nodes, uf }
}

const elementsFor = (s: Structure, stateOf: (id: string) => boolean): Elem[] => {
  const out: Elem[] = []
  for (const p of s.placed) {
    const kind = s.byId.get(p.id)!.kind
    const b = s.nodeBase.get(p.id)!
    const si = s.stockIndex.get(p.id)!
    const on = stateOf(p.id)
    const add = (type: ElemType, a: number, c: number) => out.push({ id: p.id, type, a: b + a, b: b + c, stockIndex: si })
    switch (kind) {
      case 'battery':
        add('src', 0, 1)
        break
      case 'lamp':
      case 'buzzer':
      case 'motor':
      case 'resistor':
        add('res', 0, 1)
        break
      case 'led':
        add('diode', 0, 1)
        break
      case 'switch':
      case 'button':
        if (on) add('zero', 0, 1)
        break
      case 'changeover':
        add('zero', 0, on ? 2 : 1)
        break
      case 'ammeter':
      case 'fuse':
        add('zero', 0, 1)
        break
      case 'voltmeter':
        add('volt', 0, 1)
        break
      default:
        break
    }
  }
  return out
}

// ---------------------------------------------------------------- simulation

const EPS = 1e-3
const LEAK = 1e-7
const ZERO_G = 1000
const SHORT_CURRENT = 200

export interface CircuitSim {
  /** A source is bridged by a path without any consumer. */
  short: boolean
  /** |current| through each part with a branch (A, arbitrary units). */
  current: Record<string, number>
  /** |voltage| across each voltmeter. */
  volt: Record<string, number>
  /** Consumer works / meter deflects / switch carries current. */
  active: Record<string, boolean>
}

const fract = (x: number): number => x - Math.floor(x)
/** Deterministic, distinct conductance per part; `variant` gives a second independent assignment. */
const conductance = (stockIndex: number, variant: number): number => 1 + 2 * fract(Math.sin((stockIndex + 1) * 12.9898 + variant * 78.233) * 43758.5453)

const gaussSolve = (A: number[][], b: number[]): number[] | null => {
  const n = b.length
  for (let c = 0; c < n; c++) {
    let piv = c
    for (let r = c + 1; r < n; r++) if (Math.abs(A[r]![c]!) > Math.abs(A[piv]![c]!)) piv = r
    if (Math.abs(A[piv]![c]!) < 1e-14) return null
    if (piv !== c) {
      ;[A[piv], A[c]] = [A[c]!, A[piv]!]
      ;[b[piv], b[c]] = [b[c]!, b[piv]!]
    }
    for (let r = c + 1; r < n; r++) {
      const f = A[r]![c]! / A[c]![c]!
      if (f === 0) continue
      for (let k = c; k < n; k++) A[r]![k]! -= f * A[c]![k]!
      b[r]! -= f * b[c]!
    }
  }
  const x = new Array<number>(n).fill(0)
  for (let r = n - 1; r >= 0; r--) {
    let sum = b[r]!
    for (let k = r + 1; k < n; k++) sum -= A[r]![k]! * x[k]!
    x[r] = sum / A[r]![r]!
  }
  return x
}

const emptySim = (short: boolean): CircuitSim => ({ short, current: {}, volt: {}, active: {} })

const simulate = (s: Structure, stateOf: (id: string) => boolean, variant: number): CircuitSim => {
  const els = elementsFor(s, stateOf)
  const contracted = s.uf.clone()
  for (const e of els) if (e.type === 'zero') contracted.union(e.a, e.b)
  const sources = els.filter((e) => e.type === 'src')
  if (sources.some((e) => contracted.find(e.a) === contracted.find(e.b))) return emptySim(true)

  const netIndex = new Map<number, number>()
  const net = (node: number): number => {
    const r = s.uf.find(node)
    let i = netIndex.get(r)
    if (i === undefined) {
      i = netIndex.size
      netIndex.set(r, i)
    }
    return i
  }
  for (const e of els) {
    net(e.a)
    net(e.b)
  }
  const N = netIndex.size
  const M = N + sources.length
  if (N === 0) return emptySim(false)
  const g = (e: Elem) => (e.type === 'zero' ? ZERO_G : conductance(e.stockIndex, variant))
  const leds = els.filter((e) => e.type === 'diode')
  const ledOn = new Map<string, boolean>(leds.map((e) => [e.id, true]))
  let x: number[] | null = null
  for (let iter = 0; iter < 20; iter++) {
    const A = Array.from({ length: M }, () => new Array<number>(M).fill(0))
    const rhs = new Array<number>(M).fill(0)
    for (let i = 0; i < N; i++) A[i]![i]! += LEAK
    const stamp = (a: number, b: number, gg: number) => {
      A[a]![a]! += gg
      A[b]![b]! += gg
      A[a]![b]! -= gg
      A[b]![a]! -= gg
    }
    sources.forEach((e, k) => {
      const p = net(e.a)
      const m = net(e.b)
      A[p]![N + k]! += 1
      A[m]![N + k]! -= 1
      A[N + k]![p]! += 1
      A[N + k]![m]! -= 1
      rhs[N + k] = 1
    })
    for (const e of els) {
      if (e.type === 'res' || e.type === 'zero') stamp(net(e.a), net(e.b), g(e))
      else if (e.type === 'diode' && ledOn.get(e.id)) stamp(net(e.a), net(e.b), g(e))
    }
    x = gaussSolve(A, rhs)
    if (!x) return emptySim(false)
    let changed = false
    for (const e of leds) {
      const v = x[net(e.a)]! - x[net(e.b)]!
      const on = ledOn.get(e.id)!
      if (on && v < -1e-9) {
        ledOn.set(e.id, false)
        changed = true
      } else if (!on && v > 1e-9) {
        ledOn.set(e.id, true)
        changed = true
      }
    }
    if (!changed) break
  }
  const sim = emptySim(false)
  const xs = x!
  sources.forEach((e, k) => {
    sim.current[e.id] = Math.abs(xs[N + k]!)
  })
  if (Object.values(sim.current).some((c) => c > SHORT_CURRENT)) return emptySim(true)
  for (const e of els) {
    const v = xs[net(e.a)]! - xs[net(e.b)]!
    if (e.type === 'res' || e.type === 'zero') sim.current[e.id] = Math.abs(g(e) * v)
    else if (e.type === 'diode') sim.current[e.id] = ledOn.get(e.id) ? Math.abs(g(e) * v) : 0
    else if (e.type === 'volt') sim.volt[e.id] = Math.abs(v)
  }
  // a part with two branches (none today) would overwrite; changeover has exactly one active branch
  for (const e of els) {
    sim.active[e.id] = e.type === 'volt' ? (sim.volt[e.id] ?? 0) > EPS : (sim.current[e.id] ?? 0) > EPS
  }
  return sim
}

/** Behaviour of a circuit with the switch positions the learner left (for the live display). */
export const simulateCircuit = (stock: CircuitStockItem[], placed: CircuitPlacement[]): CircuitSim => {
  if (validatePlacements(stock, placed, Infinity, Infinity) !== null) return emptySim(false)
  if (placed.length === 0) return emptySim(false)
  const s = buildStructure(stock, placed)
  const on = new Map(placed.map((p) => [p.id, Boolean(p.on)]))
  return simulate(s, (id) => on.get(id) ?? false, 0)
}

// ---------------------------------------------------------------- analysis over all switch positions

interface Analysis {
  s: Structure
  switches: string[]
  masks: number
  sim: (mask: number, variant?: number) => CircuitSim
  contractedAt: (mask: number) => UnionFind
  stateAt: (mask: number) => (id: string) => boolean
}

const analyse = (stock: CircuitStockItem[], placed: CircuitPlacement[]): Analysis => {
  const s = buildStructure(stock, placed)
  const switches = placed.filter((p) => isSwitchKind(s.byId.get(p.id)!.kind)).map((p) => p.id).sort()
  const cache = new Map<string, CircuitSim>()
  const stateAt = (mask: number) => (id: string) => {
    const i = switches.indexOf(id)
    return i >= 0 && (mask & (1 << i)) !== 0
  }
  return {
    s,
    switches,
    masks: 1 << switches.length,
    stateAt,
    sim: (mask, variant = 0) => {
      const key = `${mask}|${variant}`
      let v = cache.get(key)
      if (!v) {
        v = simulate(s, stateAt(mask), variant)
        cache.set(key, v)
      }
      return v
    },
    contractedAt: (mask) => {
      const uf = s.uf.clone()
      for (const e of elementsFor(s, stateAt(mask))) if (e.type === 'zero') uf.union(e.a, e.b)
      return uf
    },
  }
}

const tableValue = (table: CircuitLogicTable, bits: boolean[]): boolean => {
  const count = bits.filter(Boolean).length
  if (typeof table === 'string') {
    switch (table) {
      case 'AND':
        return count === bits.length
      case 'OR':
        return count > 0
      case 'XOR':
        return count % 2 === 1
      case 'NAND':
        return count !== bits.length
      case 'NOR':
        return count === 0
      case 'XNOR':
        return count % 2 === 0
    }
  }
  const index = bits.reduce((acc, b) => acc * 2 + (b ? 1 : 0), 0)
  return table[index] === true
}

export const CIRCUIT_TABLE_NAMES = ['AND', 'OR', 'XOR', 'NAND', 'NOR', 'XNOR'] as const

const ruleHolds = (a: Analysis, rule: CircuitRule, anyShort: boolean): boolean => {
  const placedIds = new Set(a.s.placed.map((p) => p.id))
  const has = (...ids: string[]) => ids.every((id) => placedIds.has(id))
  const bit = (mask: number, id: string) => (mask & (1 << a.switches.indexOf(id))) !== 0
  switch (rule.type) {
    case 'noShortCircuit':
      return !anyShort
    case 'uses':
      return has(...rule.ids)
    case 'closedLoop': {
      if (!has(...rule.through)) return false
      for (let m = 0; m < a.masks; m++) {
        const sim = a.sim(m)
        if (!sim.short && rule.through.every((id) => sim.active[id])) return true
      }
      return false
    }
    case 'series': {
      if (!has(rule.a, rule.b)) return false
      let together = false
      for (let m = 0; m < a.masks; m++) {
        for (const variant of [0, 1]) {
          const sim = a.sim(m, variant)
          if (sim.short) continue
          if (Math.abs((sim.current[rule.a] ?? 0) - (sim.current[rule.b] ?? 0)) > 1e-4) return false
        }
        const sim0 = a.sim(m)
        if (!sim0.short && sim0.active[rule.a] && sim0.active[rule.b]) together = true
      }
      return together
    }
    case 'parallel': {
      if (!has(rule.a, rule.b)) return false
      const base = (id: string) => a.s.nodeBase.get(id)!
      for (let m = 0; m < a.masks; m++) {
        const c = a.contractedAt(m)
        const pa = c.find(base(rule.a))
        const na = c.find(base(rule.a) + 1)
        const pb = c.find(base(rule.b))
        const nb = c.find(base(rule.b) + 1)
        if (pa === na || pb === nb) continue
        if (!((pa === pb && na === nb) || (pa === nb && na === pb))) continue
        // both end nets must be fed from a source through the rest of the circuit
        const feed = c.clone()
        for (const e of elementsFor(a.s, a.stateAt(m))) {
          if (e.id === rule.a || e.id === rule.b || e.type === 'volt') continue
          feed.union(e.a, e.b)
        }
        const sources = elementsFor(a.s, a.stateAt(m)).filter((e) => e.type === 'src')
        if (sources.some((e) => feed.find(e.a) === feed.find(pa) && feed.find(e.a) === feed.find(na))) return true
      }
      return false
    }
    case 'logic': {
      if (!has(rule.output, ...rule.inputs)) return false
      for (let m = 0; m < a.masks; m++) {
        const sim = a.sim(m)
        if (sim.short) return false
        const expected = tableValue(rule.table, rule.inputs.map((id) => bit(m, id)))
        if ((sim.active[rule.output] ?? false) !== expected) return false
      }
      return true
    }
    case 'switchControls': {
      if (!has(rule.switch, rule.target)) return false
      const i = a.switches.indexOf(rule.switch)
      if (i < 0) return false
      const others = a.s.placed.map((p) => p.id).filter((id) => id !== rule.target && isLoadKind(a.s.byId.get(id)!.kind))
      let controls = false
      for (let m = 0; m < a.masks; m++) {
        if (m & (1 << i)) continue
        const s0 = a.sim(m)
        const s1 = a.sim(m | (1 << i))
        if (s0.short || s1.short) continue
        if ((s0.active[rule.target] ?? false) !== (s1.active[rule.target] ?? false)) controls = true
        if (rule.only && others.some((id) => (s0.active[id] ?? false) !== (s1.active[id] ?? false))) return false
      }
      return controls
    }
  }
}

export interface CircuitEvaluation {
  ok: boolean
  /** A source is bridged in some switch position (always wrong). */
  short: boolean
  /** One entry per rule. */
  results: boolean[]
  /** The answer is not a legal placement (unknown part, two parts in one cell, off the board). */
  invalid: string | null
}

/** Why an answer is not a legal placement, or null. */
export const validatePlacements = (stock: CircuitStockItem[], placed: CircuitPlacement[], cols: number, rows: number): string | null => {
  const ids = new Set(stock.map((s) => s.id))
  const seen = new Set<string>()
  const cells = new Set<string>()
  for (const p of placed) {
    if (!ids.has(p.id)) return `Bauteil „${p.id}“ ist nicht im Vorrat.`
    if (seen.has(p.id)) return `Bauteil „${p.id}“ ist mehrfach gesetzt.`
    seen.add(p.id)
    if (!Number.isInteger(p.col) || !Number.isInteger(p.row) || p.col < 0 || p.row < 0 || p.col >= cols || p.row >= rows) {
      return `Bauteil „${p.id}“ liegt nicht auf dem Steckbrett.`
    }
    if (!Number.isInteger(p.rot) || p.rot < 0 || p.rot > 3) return `Bauteil „${p.id}“ hat eine ungültige Drehung.`
    const key = `${p.col},${p.row}`
    if (cells.has(key)) return `Zwei Bauteile liegen im selben Feld (${p.col}|${p.row}).`
    cells.add(key)
  }
  return null
}

/**
 * Checks a placement against the rules. A short circuit in any switch position is always wrong;
 * an empty board never passes.
 */
export const evaluateCircuit = (
  stock: CircuitStockItem[],
  rules: CircuitRule[],
  placed: CircuitPlacement[],
  cols = Infinity,
  rows = Infinity,
): CircuitEvaluation => {
  const invalid = validatePlacements(stock, placed, cols, rows)
  if (invalid || placed.length === 0) return { ok: false, short: false, results: rules.map(() => false), invalid }
  const a = analyse(stock, placed)
  let short = false
  for (let m = 0; m < a.masks; m++) if (a.sim(m).short) short = true
  const results = rules.map((r) => ruleHolds(a, r, short))
  return { ok: !short && results.every(Boolean), short, results, invalid: null }
}

/** Does the circuit bridge a source in some switch position? */
export const circuitShortInAnyPosition = (stock: CircuitStockItem[], placed: CircuitPlacement[]): boolean => {
  if (validatePlacements(stock, placed, Infinity, Infinity) !== null || placed.length === 0) return false
  const a = analyse(stock, placed)
  for (let m = 0; m < a.masks; m++) if (a.sim(m).short) return true
  return false
}

export const CIRCUIT_SHORT_MESSAGE = 'Kurzschluss: Die Quelle ist ohne Verbraucher direkt überbrückt. Das ist gefährlich und darf nie so gebaut werden.'

// ---------------------------------------------------------------- author validation

export interface CircuitSpecInput {
  cols: number
  rows: number
  stock: CircuitStockItem[]
  rules: CircuitRule[]
  reference: CircuitPlacement[]
  texts?: string[]
}

const ID_RE = /^[A-Za-z][A-Za-z0-9_-]{0,11}$/
const ruleRefs = (r: CircuitRule): string[] => {
  switch (r.type) {
    case 'closedLoop':
      return r.through
    case 'series':
    case 'parallel':
      return [r.a, r.b]
    case 'logic':
      return [...r.inputs, r.output]
    case 'switchControls':
      return [r.switch, r.target]
    case 'uses':
      return r.ids
    case 'noShortCircuit':
      return []
  }
}

/** Errors of an authored circuit task (stock, rules, reference solution); empty = valid. */
export const validateCircuitSpec = (spec: CircuitSpecInput): string[] => {
  const errors: string[] = []
  const { cols, rows, stock, rules, reference } = spec
  if (!Number.isInteger(cols) || cols < CIRCUIT_MIN_COLS || cols > CIRCUIT_MAX_COLS) errors.push(`Spalten müssen eine ganze Zahl von ${CIRCUIT_MIN_COLS} bis ${CIRCUIT_MAX_COLS} sein.`)
  if (!Number.isInteger(rows) || rows < CIRCUIT_MIN_ROWS || rows > CIRCUIT_MAX_ROWS) errors.push(`Zeilen müssen eine ganze Zahl von ${CIRCUIT_MIN_ROWS} bis ${CIRCUIT_MAX_ROWS} sein.`)
  if (stock.length < 2 || stock.length > CIRCUIT_MAX_STOCK) errors.push(`Der Vorrat braucht 2 bis ${CIRCUIT_MAX_STOCK} Bauteile.`)
  const ids = new Set<string>()
  for (const s of stock) {
    if (!CIRCUIT_KINDS.includes(s.kind)) errors.push(`Unbekannte Bauteilart „${String(s.kind)}“.`)
    if (!ID_RE.test(s.id)) errors.push(`Ungültige Bauteil-Kennung „${s.id}“ (Buchstabe, dann Buchstaben, Ziffern, _ oder -; höchstens 12 Zeichen).`)
    if (ids.has(s.id)) errors.push(`Kennung „${s.id}“ kommt doppelt im Vorrat vor (bei gleichen Bauteilen eigene Kennungen vergeben).`)
    ids.add(s.id)
    if (s.label !== undefined && (s.label.length === 0 || s.label.length > CIRCUIT_MAX_LABEL)) errors.push(`Das Label von „${s.id}“ muss 1 bis ${CIRCUIT_MAX_LABEL} Zeichen haben.`)
  }
  if (errors.length) return errors
  const byId = new Map(stock.map((s) => [s.id, s]))
  const kindOf = (id: string) => byId.get(id)!.kind
  const switches = stock.filter((s) => isSwitchKind(s.kind)).length
  if (switches > CIRCUIT_MAX_SWITCHES) errors.push(`Höchstens ${CIRCUIT_MAX_SWITCHES} Schalter, Taster und Umschalter im Vorrat.`)
  if (!stock.some((s) => s.kind === 'battery')) errors.push('Der Vorrat braucht mindestens eine Batterie.')
  if (!rules.length) errors.push('Mindestens eine Prüfregel ist nötig.')
  const real = (id: string, what: string, allowed: (k: CircuitKind) => boolean, nameAllowed: string) => {
    if (!byId.has(id)) errors.push(`${what}: „${id}“ ist nicht im Vorrat.`)
    else if (!allowed(kindOf(id))) errors.push(`${what}: „${id}“ muss ${nameAllowed} sein.`)
  }
  const part = (k: CircuitKind) => !isWireKind(k)
  const currentPart = (k: CircuitKind) => !isWireKind(k) && k !== 'voltmeter' && k !== 'changeover'
  rules.forEach((r, i) => {
    const w = `Regel ${i + 1} (${r.type})`
    switch (r.type) {
      case 'closedLoop':
        if (!r.through.length) errors.push(`${w}: through darf nicht leer sein.`)
        r.through.forEach((id) => real(id, w, currentPart, 'ein stromdurchflossenes Bauteil (kein Voltmeter, keine Leitung)'))
        break
      case 'series':
        if (r.a === r.b) errors.push(`${w}: a und b müssen verschieden sein.`)
        for (const id of [r.a, r.b]) real(id, w, currentPart, 'ein stromdurchflossenes Bauteil (kein Voltmeter, keine Leitung)')
        break
      case 'parallel':
        if (r.a === r.b) errors.push(`${w}: a und b müssen verschieden sein.`)
        for (const id of [r.a, r.b]) real(id, w, (k) => part(k) && k !== 'changeover' && k !== 'battery', 'ein Zweipol (keine Quelle, Leitung oder Umschalter)')
        break
      case 'logic': {
        if (r.inputs.length < 1 || r.inputs.length > 3) errors.push(`${w}: 1 bis 3 Eingänge.`)
        if (new Set(r.inputs).size !== r.inputs.length) errors.push(`${w}: Eingänge doppelt.`)
        r.inputs.forEach((id) => real(id, w, isSwitchKind, 'ein Schalter, Taster oder Umschalter'))
        real(r.output, w, isLoadKind, 'ein Verbraucher')
        if (Array.isArray(r.table)) {
          if (r.table.length !== 2 ** r.inputs.length) errors.push(`${w}: Tabelle braucht ${2 ** r.inputs.length} Werte.`)
        } else if (!CIRCUIT_TABLE_NAMES.includes(r.table)) errors.push(`${w}: Tabelle „${String(r.table)}“ unbekannt.`)
        else if (r.inputs.length < 2 && r.table !== 'OR' && r.table !== 'AND') errors.push(`${w}: ${r.table} braucht mindestens 2 Eingänge.`)
        break
      }
      case 'switchControls':
        real(r.switch, w, isSwitchKind, 'ein Schalter, Taster oder Umschalter')
        real(r.target, w, isLoadKind, 'ein Verbraucher')
        break
      case 'uses':
        if (!r.ids.length) errors.push(`${w}: ids darf nicht leer sein.`)
        r.ids.forEach((id) => real(id, w, part, 'ein Bauteil (keine Leitung)'))
        break
      case 'noShortCircuit':
        break
      default:
        errors.push(`Regel ${i + 1}: unbekannter Typ.`)
    }
  })
  if (errors.length) return errors

  // equal parts that rules refer to must be distinguishable on screen
  const referenced = new Set(rules.flatMap(ruleRefs))
  for (const kind of new Set(stock.map((s) => s.kind))) {
    if (isWireKind(kind)) continue
    const same = stock.filter((s) => s.kind === kind)
    if (same.length > 1 && same.some((s) => referenced.has(s.id)) && same.some((s) => !s.label)) {
      errors.push(`Mehrere ${CIRCUIT_KIND_PLURAL(kind)} im Vorrat: alle brauchen ein Label (z. B. „${labelPrefix(kind)}1“), sonst sind sie nicht unterscheidbar.`)
    }
  }
  const labels = stock.map((s) => s.label).filter((l): l is string => Boolean(l))
  if (new Set(labels).size !== labels.length) errors.push('Labels müssen eindeutig sein.')
  // text fits the tile corner
  for (const l of labels) {
    if (CIRCUIT_PAD_WIDTH(l) > CIRCUIT_TILE) errors.push(`Label „${l}“ passt nicht auf die Kachel.`)
  }
  // texts must not mention labels that do not exist (L3 when only L1, L2 are built)
  const prefixes = new Set(labels.filter((l) => /^[A-Za-z]+\d+$/.test(l)).map((l) => l.replace(/\d+$/, '')))
  for (const text of spec.texts ?? []) {
    for (const m of text.matchAll(/\b([A-Za-z]{1,2})(\d+)\b/g)) {
      if (prefixes.has(m[1]!) && !labels.includes(m[0])) errors.push(`Der Text nennt „${m[0]}“, das es im Vorrat nicht gibt.`)
    }
  }

  const placeErr = validatePlacements(stock, reference, cols, rows)
  if (placeErr) errors.push(`Referenzlösung: ${placeErr}`)
  if (errors.length) return errors

  const contra = contradictions(rules)
  errors.push(...contra)

  const ref = evaluateCircuit(stock, rules, reference, cols, rows)
  if (ref.short) errors.push('Referenzlösung: Kurzschluss in einer Schalterstellung.')
  ref.results.forEach((ok, i) => {
    if (!ok) errors.push(`Referenzlösung erfüllt Regel ${i + 1} (${rules[i]!.type}) nicht.`)
  })
  if (evaluateCircuit(stock, rules, [], cols, rows).ok || rules.every((r) => r.type === 'noShortCircuit')) errors.push('Eine leere Schaltung würde die Aufgabe bestehen (Regeln zu schwach: mindestens eine Regel muss etwas fordern).')
  return errors
}

const CIRCUIT_KIND_PLURAL = (k: CircuitKind): string => ({ battery: 'Batterien', lamp: 'Lampen', switch: 'Schalter', button: 'Taster', changeover: 'Umschalter', resistor: 'Widerstände', ammeter: 'Amperemeter', voltmeter: 'Voltmeter', buzzer: 'Klingeln', motor: 'Motoren', led: 'LEDs', fuse: 'Sicherungen', wire: 'Leitungen', corner: 'Ecken', tee: 'T-Abzweige' })[k]
const labelPrefix = (k: CircuitKind): string => ({ battery: 'B', lamp: 'L', switch: 'S', button: 'T', changeover: 'U', resistor: 'R', ammeter: 'A', voltmeter: 'V', buzzer: 'K', motor: 'M', led: 'D', fuse: 'F', wire: 'W', corner: 'E', tee: 'T' })[k]
const CIRCUIT_PAD_WIDTH = (label: string): number => CIRCUIT_LABEL_PAD + label.length * CIRCUIT_TILE_LABEL_SIZE * CIRCUIT_CHAR_WIDTH

const sameSet = (a: string[], b: string[]): boolean => a.length === b.length && [...a].sort().join('|') === [...b].sort().join('|')

const contradictions = (rules: CircuitRule[]): string[] => {
  const errors: string[] = []
  const pair = (r: { a: string; b: string }) => [r.a, r.b]
  rules.forEach((r, i) => {
    rules.forEach((q, j) => {
      if (j <= i) return
      if ((r.type === 'series' && q.type === 'parallel') || (r.type === 'parallel' && q.type === 'series')) {
        if (sameSet(pair(r), pair(q))) errors.push(`Regeln ${i + 1} und ${j + 1} widersprechen sich (${r.a} und ${r.b} können nicht zugleich in Reihe und parallel liegen).`)
      }
      if (r.type === 'logic' && q.type === 'logic' && r.output === q.output && sameSet(r.inputs, q.inputs)) {
        const bits = (x: Extract<CircuitRule, { type: 'logic' }>) => {
          const n = x.inputs.length
          return Array.from({ length: 2 ** n }, (_, k) => tableValue(x.table, r.inputs.map((_, idx) => ((k >> (n - 1 - idx)) & 1) === 1)))
        }
        if (bits(r).join() !== bits(q).join()) errors.push(`Regeln ${i + 1} und ${j + 1} widersprechen sich (verschiedene Tabellen für ${r.output}).`)
      }
    })
  })
  return errors
}

// ---------------------------------------------------------------- text formats for the authoring panel

const RULE_WORDS = ['closedLoop', 'series', 'parallel', 'logic', 'noShortCircuit', 'switchControls', 'uses'] as const

/**
 * Rules, one per line:
 *   closedLoop L1 L2        series A1 L1        parallel V1 L1        uses S1 S2
 *   logic AND S1 S2 -> L1   (table name or 0/1 digits, e.g. logic 0001 S1 S2 -> L1)
 *   switchControls S1 L2 [only]        noShortCircuit
 */
export const parseCircuitRules = (text: string): CircuitRule[] => {
  const rules: CircuitRule[] = []
  for (const raw of text.split(/\r?\n/)) {
    const line = raw.trim()
    if (!line || line.startsWith('#')) continue
    const t = line.split(/[\s,]+/).filter(Boolean)
    const head = t[0]!
    const rest = t.slice(1)
    switch (head) {
      case 'closedLoop':
        rules.push({ type: 'closedLoop', through: rest })
        break
      case 'uses':
        rules.push({ type: 'uses', ids: rest })
        break
      case 'series':
      case 'parallel':
        if (rest.length !== 2) throw new Error(`„${line}“: zwei Bauteile nötig.`)
        rules.push({ type: head, a: rest[0]!, b: rest[1]! })
        break
      case 'noShortCircuit':
        rules.push({ type: 'noShortCircuit' })
        break
      case 'switchControls': {
        if (rest.length < 2 || rest.length > 3 || (rest[2] && rest[2] !== 'only')) throw new Error(`„${line}“: switchControls Schalter Ziel [only].`)
        rules.push({ type: 'switchControls', switch: rest[0]!, target: rest[1]!, ...(rest[2] === 'only' ? { only: true } : {}) })
        break
      }
      case 'logic': {
        const arrow = rest.indexOf('->')
        if (arrow < 2 || arrow !== rest.length - 2) throw new Error(`„${line}“: logic TABELLE Eingänge -> Ausgang.`)
        const tab = rest[0]!
        const table: CircuitLogicTable = /^[01]+$/.test(tab) ? [...tab].map((c) => c === '1') : (tab as CircuitLogicTable)
        rules.push({ type: 'logic', table, inputs: rest.slice(1, arrow), output: rest[arrow + 1]! })
        break
      }
      default:
        throw new Error(`Unbekannte Regel „${head}“ (erlaubt: ${RULE_WORDS.join(', ')}).`)
    }
  }
  return rules
}

/** Inverse of parseCircuitRules (used when a draft is loaded back). */
export const formatCircuitRules = (rules: CircuitRule[]): string =>
  rules
    .map((r) => {
      switch (r.type) {
        case 'closedLoop':
          return `closedLoop ${r.through.join(' ')}`
        case 'uses':
          return `uses ${r.ids.join(' ')}`
        case 'series':
        case 'parallel':
          return `${r.type} ${r.a} ${r.b}`
        case 'noShortCircuit':
          return 'noShortCircuit'
        case 'switchControls':
          return `switchControls ${r.switch} ${r.target}${r.only ? ' only' : ''}`
        case 'logic':
          return `logic ${typeof r.table === 'string' ? r.table : r.table.map((b) => (b ? 1 : 0)).join('')} ${r.inputs.join(' ')} -> ${r.output}`
      }
    })
    .join('\n')

/** Stock, one part per line: `kind id [label]`; a line with only a kind uses it as id. */
export const parseCircuitStock = (text: string): CircuitStockItem[] =>
  text
    .split(/\r?\n/)
    .map((l) => l.trim())
    .filter((l) => l && !l.startsWith('#'))
    .map((l) => {
      const [kind, id, label] = l.split(/[\s,]+/)
      return { kind: kind as CircuitKind, id: id ?? kind!, ...(label ? { label } : {}) }
    })

/** Reference placement, one tile per line: `id col row [rot] [on]` (rot 0..3, `on` = switch closed). */
export const parseCircuitReference = (text: string): CircuitPlacement[] =>
  text
    .split(/\r?\n/)
    .map((l) => l.trim())
    .filter((l) => l && !l.startsWith('#'))
    .map((l) => {
      const t = l.split(/[\s,]+/)
      const nums = t.slice(1).filter((x) => x !== 'on')
      return {
        id: t[0]!,
        col: Number(nums[0]),
        row: Number(nums[1]),
        rot: nums[2] === undefined ? 0 : Number(nums[2]),
        ...(t.includes('on') ? { on: true } : {}),
      }
    })
