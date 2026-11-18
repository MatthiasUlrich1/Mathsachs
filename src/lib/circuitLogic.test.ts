import { describe, expect, it } from 'vitest'
import {
  AND_EXAMPLE,
  BYPASS_EXAMPLE,
  CHANGEOVER_EXAMPLE,
  METER_EXAMPLE,
  OR_EXAMPLE,
  PARALLEL_EXAMPLE,
  SERIES_EXAMPLE,
  type CircuitExample,
} from './circuitExamples'
import {
  circuitShortInAnyPosition,
  evaluateCircuit,
  formatCircuitRules,
  normalizeCircuitStock,
  parseCircuitReference,
  parseCircuitRules,
  parseCircuitStock,
  simulateCircuit,
  validateCircuitSpec,
  type CircuitRule,
} from './circuitLogic'

const stockOf = (e: CircuitExample) => normalizeCircuitStock(e.stock)
const ev = (e: CircuitExample, rules: CircuitRule[], tiles = e.reference) => evaluateCircuit(stockOf(e), rules, tiles, e.cols, e.rows)
const withOn = (e: CircuitExample, on: Record<string, boolean>) => e.reference.map((p) => ({ ...p, on: on[p.id] ?? p.on }))
const swapKind = (e: CircuitExample, id: string, kind: 'led' | 'voltmeter', label: string): CircuitExample => ({
  ...e,
  stock: e.stock.map((s) => (typeof s !== 'string' && s.id === id ? { kind, id, label } : s)),
})

describe('circuit topology', () => {
  it('series: closed loop lights the lamp, open switch does not, battery/switch/lamp share one current', () => {
    const s = stockOf(SERIES_EXAMPLE)
    expect(simulateCircuit(s, SERIES_EXAMPLE.reference).active.L1).toBe(true)
    expect(simulateCircuit(s, withOn(SERIES_EXAMPLE, { S1: false })).active.L1).toBe(false)
    const rules: CircuitRule[] = [
      { type: 'closedLoop', through: ['L1'] },
      { type: 'series', a: 'S1', b: 'L1' },
      { type: 'series', a: 'B', b: 'L1' },
      { type: 'switchControls', switch: 'S1', target: 'L1', only: true },
    ]
    expect(ev(SERIES_EXAMPLE, rules)).toMatchObject({ ok: true, short: false, results: [true, true, true, true] })
  })

  it('parallel lamps: parallel yes, series no, each lamp lights', () => {
    const sim = simulateCircuit(stockOf(PARALLEL_EXAMPLE), PARALLEL_EXAMPLE.reference)
    expect(sim.active.L1 && sim.active.L2).toBe(true)
    const r = ev(PARALLEL_EXAMPLE, [
      { type: 'parallel', a: 'L1', b: 'L2' },
      { type: 'series', a: 'L1', b: 'L2' },
      { type: 'closedLoop', through: ['L1', 'L2'] },
    ])
    expect(r.results).toEqual([true, false, true])
    expect(r.ok).toBe(false)
  })

  it('two lamps in one loop are in series, not parallel', () => {
    const e: CircuitExample = {
      ...SERIES_EXAMPLE,
      reference: SERIES_EXAMPLE.reference.map((p) => (p.id === 'w1' ? { ...p, id: 'L2' } : p)),
    }
    const r = ev(e, [{ type: 'series', a: 'L1', b: 'L2' }, { type: 'parallel', a: 'L1', b: 'L2' }])
    expect(r.results).toEqual([true, false])
  })

  it('ammeter in series with the lamp, voltmeter parallel to it', () => {
    const rules: CircuitRule[] = [
      { type: 'series', a: 'A1', b: 'L1' },
      { type: 'parallel', a: 'V1', b: 'L1' },
      { type: 'series', a: 'A1', b: 'B' },
      { type: 'closedLoop', through: ['L1', 'A1'] },
    ]
    expect(ev(METER_EXAMPLE, rules)).toMatchObject({ ok: true, results: [true, true, true, true] })
    const sim = simulateCircuit(stockOf(METER_EXAMPLE), METER_EXAMPLE.reference)
    expect(sim.active.V1).toBe(true)
    expect(sim.active.A1).toBe(true)
  })

  it('voltmeter in the main loop: lamp dark, not parallel', () => {
    const e = swapKind(SERIES_EXAMPLE, 'S1', 'voltmeter', 'V')
    expect(simulateCircuit(stockOf(e), e.reference).active.L1).toBe(false)
    expect(ev(e, [{ type: 'parallel', a: 'S1', b: 'L1' }]).results).toEqual([false])
  })

  it('short circuit: battery bridged is always wrong, even with no other rule', () => {
    const e = SERIES_EXAMPLE
    const shorted = e.reference.filter((p) => p.id !== 'L1').concat([{ id: 'w2', col: 2, row: 1, rot: 0 }])
    const stock = normalizeCircuitStock([...e.stock, { kind: 'wire', id: 'w2' }])
    const r = evaluateCircuit(stock, [], shorted, e.cols, e.rows)
    expect(r.short).toBe(true)
    expect(r.ok).toBe(false)
    expect(simulateCircuit(stock, shorted).short).toBe(true)
  })

  it('a closed switch in parallel to the only lamp is a short circuit; open it is not (but can be closed)', () => {
    const s = stockOf(BYPASS_EXAMPLE)
    expect(simulateCircuit(s, BYPASS_EXAMPLE.reference).short).toBe(true)
    const open = withOn(BYPASS_EXAMPLE, { V1: false })
    expect(simulateCircuit(s, open).short).toBe(false)
    expect(circuitShortInAnyPosition(s, open)).toBe(true)
    expect(ev(BYPASS_EXAMPLE, [{ type: 'closedLoop', through: ['L1'] }], open).ok).toBe(false)
  })

  it('logic AND: switches in series', () => {
    expect(ev(AND_EXAMPLE, [{ type: 'logic', inputs: ['S1', 'S2'], output: 'L1', table: 'AND' }]).ok).toBe(true)
    expect(ev(AND_EXAMPLE, [{ type: 'logic', inputs: ['S1', 'S2'], output: 'L1', table: 'OR' }]).ok).toBe(false)
    expect(ev(AND_EXAMPLE, [{ type: 'logic', inputs: ['S1', 'S2'], output: 'L1', table: [false, false, false, true] }]).ok).toBe(true)
    expect(ev(AND_EXAMPLE, [{ type: 'switchControls', switch: 'S1', target: 'L1' }]).ok).toBe(true)
  })

  it('logic OR: switches in parallel', () => {
    expect(ev(OR_EXAMPLE, [{ type: 'logic', inputs: ['S1', 'S2'], output: 'L1', table: 'OR' }]).ok).toBe(true)
    expect(ev(OR_EXAMPLE, [{ type: 'logic', inputs: ['S1', 'S2'], output: 'L1', table: 'AND' }]).ok).toBe(false)
    expect(ev(OR_EXAMPLE, [{ type: 'parallel', a: 'S1', b: 'S2' }]).ok).toBe(true)
  })

  it('Wechselschaltung: lit when the two changeovers differ (XOR)', () => {
    const rules: CircuitRule[] = [
      { type: 'logic', inputs: ['U1', 'U2'], output: 'L1', table: 'XOR' },
      { type: 'switchControls', switch: 'U1', target: 'L1' },
      { type: 'switchControls', switch: 'U2', target: 'L1' },
    ]
    expect(ev(CHANGEOVER_EXAMPLE, rules)).toMatchObject({ ok: true, short: false })
    expect(ev(CHANGEOVER_EXAMPLE, [{ type: 'logic', inputs: ['U1', 'U2'], output: 'L1', table: 'XNOR' }]).ok).toBe(false)
  })

  it('only: a switch that also switches another lamp fails "only"', () => {
    const rules: CircuitRule[] = [{ type: 'switchControls', switch: 'S1', target: 'L1', only: true }]
    expect(ev(SERIES_EXAMPLE, rules).ok).toBe(true)
    const two: CircuitExample = {
      ...SERIES_EXAMPLE,
      reference: SERIES_EXAMPLE.reference.map((p) => (p.id === 'w1' ? { ...p, id: 'L2' } : p)),
    }
    expect(ev(two, rules).ok).toBe(false)
  })

  it('empty or illegal placements never pass', () => {
    expect(ev(SERIES_EXAMPLE, [{ type: 'noShortCircuit' }], []).ok).toBe(false)
    expect(ev(SERIES_EXAMPLE, [], [{ id: 'nope', col: 0, row: 0, rot: 0 }]).invalid).toContain('Vorrat')
    expect(ev(SERIES_EXAMPLE, [], [{ id: 'B', col: 9, row: 0, rot: 0 }]).invalid).toContain('Steckbrett')
    expect(ev(SERIES_EXAMPLE, [], [{ id: 'B', col: 0, row: 0, rot: 0 }, { id: 'L1', col: 0, row: 0, rot: 0 }]).invalid).toContain('selben')
  })

  it('position independent: shifting the whole circuit by a cell still passes', () => {
    const rules: CircuitRule[] = [{ type: 'closedLoop', through: ['L1'] }, { type: 'series', a: 'S1', b: 'L1' }]
    const shifted = SERIES_EXAMPLE.reference.map((p) => ({ ...p, row: p.row + 1 }))
    expect(ev({ ...SERIES_EXAMPLE, rows: 4 }, rules, shifted).ok).toBe(true)
  })

  it('a corner turned the wrong way is not connected', () => {
    const broken = SERIES_EXAMPLE.reference.map((p) => (p.id === 'c3' ? { ...p, rot: 1 } : p))
    expect(ev(SERIES_EXAMPLE, [{ type: 'closedLoop', through: ['L1'] }], broken).ok).toBe(false)
  })

  it('LED conducts in one direction only', () => {
    const e = swapKind(SERIES_EXAMPLE, 'L1', 'led', 'D1')
    const s = stockOf(e)
    const lit = (rot: number) => simulateCircuit(s, e.reference.map((p) => (p.id === 'L1' ? { ...p, rot } : p))).active.L1
    expect([lit(0), lit(2)].sort()).toEqual([false, true])
  })
})

describe('circuit author validation', () => {
  const base = () => ({
    cols: SERIES_EXAMPLE.cols,
    rows: SERIES_EXAMPLE.rows,
    stock: stockOf(SERIES_EXAMPLE),
    rules: [{ type: 'closedLoop', through: ['L1'] }, { type: 'series', a: 'S1', b: 'L1' }] as CircuitRule[],
    reference: SERIES_EXAMPLE.reference,
  })
  it('accepts the example', () => expect(validateCircuitSpec(base())).toEqual([]))
  it('reference must satisfy every rule', () => {
    const b = base()
    expect(validateCircuitSpec({ ...b, rules: [...b.rules, { type: 'parallel', a: 'S1', b: 'L1' }] }).join(' ')).toContain('Regel 3')
  })
  it('unknown ids, parts that cannot be used, bad reference', () => {
    const b = base()
    expect(validateCircuitSpec({ ...b, rules: [{ type: 'closedLoop', through: ['X'] }] }).join(' ')).toContain('nicht im Vorrat')
    expect(validateCircuitSpec({ ...b, rules: [{ type: 'closedLoop', through: ['w1'] }] }).join(' ')).toContain('Leitung')
    expect(validateCircuitSpec({ ...b, reference: [...b.reference, { id: 'zz', col: 0, row: 2, rot: 0 }] }).join(' ')).toContain('Referenzlösung')
  })
  it('contradicting rules', () => {
    const b = base()
    expect(validateCircuitSpec({ ...b, rules: [{ type: 'series', a: 'S1', b: 'L1' }, { type: 'parallel', a: 'L1', b: 'S1' }] }).join(' ')).toContain('widersprechen')
  })
  it('an empty board must not pass', () => {
    expect(validateCircuitSpec({ ...base(), rules: [{ type: 'noShortCircuit' }] }).join(' ')).toContain('leere Schaltung')
  })
  it('stock errors: duplicate ids, equal parts without labels, no battery, too few', () => {
    const b = base()
    expect(validateCircuitSpec({ ...b, stock: [...b.stock, { id: 'L1', kind: 'lamp' }] }).join(' ')).toContain('doppelt')
    const noLabel = b.stock.map((s) => (s.id === 'L2' ? { id: 'L2', kind: s.kind } : s))
    expect(validateCircuitSpec({ ...b, stock: noLabel }).join(' ')).toContain('Label')
    expect(validateCircuitSpec({ ...b, stock: b.stock.filter((s) => s.kind !== 'battery') }).join(' ')).toContain('Batterie')
    expect(validateCircuitSpec({ ...b, stock: [b.stock[0]!] }).join(' ')).toContain('2 bis')
  })
  it('logic rule shape', () => {
    const b = { ...base(), stock: stockOf(AND_EXAMPLE), reference: AND_EXAMPLE.reference }
    expect(validateCircuitSpec({ ...b, rules: [{ type: 'logic', inputs: ['S1', 'S2'], output: 'L1', table: [true] }] }).join(' ')).toContain('4 Werte')
    expect(validateCircuitSpec({ ...b, rules: [{ type: 'logic', inputs: ['L1'], output: 'L1', table: 'AND' }] }).join(' ')).toContain('Schalter')
  })
  it('texts must not name labels that do not exist', () => {
    expect(validateCircuitSpec({ ...base(), texts: ['Die Lampe L3 leuchtet.'] }).join(' ')).toContain('L3')
    expect(validateCircuitSpec({ ...base(), texts: ['Die Lampe L2 leuchtet nicht.'] })).toEqual([])
  })
  it('too many switches', () => {
    const stock = normalizeCircuitStock([
      { kind: 'battery' },
      { kind: 'lamp' },
      ...Array.from({ length: 7 }, (_, i) => ({ kind: 'switch' as const, id: `s${i}`, label: `S${i}` })),
    ])
    expect(validateCircuitSpec({ ...base(), stock, reference: [] }).join(' ')).toContain('Schalter')
  })
})

describe('circuit text formats', () => {
  it('rules round-trip', () => {
    const text = 'closedLoop L1 L2\nseries A1 L1\nparallel V1 L1\nlogic AND S1 S2 -> L1\nlogic 0110 S1 S2 -> L1\nswitchControls S1 L2 only\nuses S1\nnoShortCircuit'
    const rules = parseCircuitRules(text)
    expect(rules).toHaveLength(8)
    expect(rules[4]).toEqual({ type: 'logic', table: [false, true, true, false], inputs: ['S1', 'S2'], output: 'L1' })
    expect(parseCircuitRules(formatCircuitRules(rules))).toEqual(rules)
    expect(() => parseCircuitRules('foo a')).toThrow(/Unbekannte/)
    expect(() => parseCircuitRules('series a')).toThrow()
  })
  it('stock and reference', () => {
    expect(parseCircuitStock('battery B\nlamp L L1\nwire')).toEqual([
      { kind: 'battery', id: 'B' },
      { kind: 'lamp', id: 'L', label: 'L1' },
      { kind: 'wire', id: 'wire' },
    ])
    expect(parseCircuitReference('S 2 0 1 on\nB 1 0')).toEqual([
      { id: 'S', col: 2, row: 0, rot: 1, on: true },
      { id: 'B', col: 1, row: 0, rot: 0 },
    ])
  })
})
