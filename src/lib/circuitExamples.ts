/**
 * Worked example circuits for circuitBuildTask: stock (with labels) and a reference placement
 * each. They double as templates for authors and as fixtures for the tests. Cells are (col, row)
 * from the top left; rot = quarter turns clockwise; battery plus pole is west at rot 0.
 * Port sides at rot 0: corner = north + east, tee = east + south + west, changeover = common west,
 * throw A north, throw B south; every two-pole part = west / east.
 */
import type { CircuitPlacement, CircuitStockInput } from './circuitLogic'

export interface CircuitExample {
  cols: number
  rows: number
  stock: CircuitStockInput[]
  reference: CircuitPlacement[]
}

const at = (id: string, col: number, row: number, rot = 0, on = false): CircuitPlacement => ({ id, col, row, rot, ...(on ? { on: true } : {}) })

/** Battery, closed switch S1 and lamp L1 in one loop (switch and lamp in series). */
export const SERIES_EXAMPLE: CircuitExample = {
  cols: 4,
  rows: 3,
  stock: [
    { kind: 'battery', id: 'B' },
    { kind: 'switch', id: 'S1', label: 'S1' },
    { kind: 'lamp', id: 'L1', label: 'L1' },
    { kind: 'lamp', id: 'L2', label: 'L2' },
    { kind: 'wire', id: 'w1' },
    { kind: 'corner', id: 'c1' },
    { kind: 'corner', id: 'c2' },
    { kind: 'corner', id: 'c3' },
    { kind: 'corner', id: 'c4' },
  ],
  reference: [at('c1', 0, 0, 1), at('B', 1, 0), at('S1', 2, 0, 0, true), at('c2', 3, 0, 2), at('c3', 3, 1, 3), at('L1', 2, 1), at('w1', 1, 1), at('c4', 0, 1)],
}

/** Two lamps side by side (parallel) on one battery. */
export const PARALLEL_EXAMPLE: CircuitExample = {
  cols: 4,
  rows: 3,
  stock: [
    { kind: 'battery', id: 'B' },
    { kind: 'lamp', id: 'L1', label: 'L1' },
    { kind: 'lamp', id: 'L2', label: 'L2' },
    { kind: 'tee', id: 't1' },
    { kind: 'tee', id: 't2' },
    { kind: 'wire', id: 'w1' },
    { kind: 'wire', id: 'w2' },
    { kind: 'corner', id: 'c1' },
    { kind: 'corner', id: 'c2' },
    { kind: 'corner', id: 'c3' },
    { kind: 'corner', id: 'c4' },
  ],
  reference: [
    at('c1', 0, 0, 1),
    at('B', 0, 1, 1),
    at('c2', 0, 2),
    at('t1', 1, 0),
    at('L1', 1, 1, 1),
    at('t2', 1, 2, 2),
    at('w1', 2, 0),
    at('w2', 2, 2),
    at('c3', 3, 0, 2),
    at('L2', 3, 1, 1),
    at('c4', 3, 2, 3),
  ],
}

/** Ammeter in the main line, voltmeter across the lamp. */
export const METER_EXAMPLE: CircuitExample = {
  cols: 4,
  rows: 3,
  stock: [
    { kind: 'battery', id: 'B' },
    { kind: 'lamp', id: 'L1', label: 'L1' },
    { kind: 'ammeter', id: 'A1', label: 'A' },
    { kind: 'voltmeter', id: 'V1', label: 'V' },
    { kind: 'tee', id: 't1' },
    { kind: 'tee', id: 't2' },
    { kind: 'wire', id: 'w1' },
    { kind: 'corner', id: 'c1' },
    { kind: 'corner', id: 'c2' },
    { kind: 'corner', id: 'c3' },
    { kind: 'corner', id: 'c4' },
  ],
  reference: [
    at('c1', 0, 0, 1),
    at('B', 0, 1, 1),
    at('c2', 0, 2),
    at('w1', 1, 0),
    at('t1', 2, 0),
    at('c3', 3, 0, 2),
    at('V1', 2, 1, 1),
    at('L1', 3, 1, 1),
    at('A1', 1, 2),
    at('t2', 2, 2, 2),
    at('c4', 3, 2, 3),
  ],
}

/** Lamp lights only if both switches are closed (UND-Schaltung: switches in series). */
export const AND_EXAMPLE: CircuitExample = {
  cols: 4,
  rows: 3,
  stock: [
    { kind: 'battery', id: 'B' },
    { kind: 'switch', id: 'S1', label: 'S1' },
    { kind: 'switch', id: 'S2', label: 'S2' },
    { kind: 'lamp', id: 'L1', label: 'L1' },
    { kind: 'wire', id: 'w1' },
    { kind: 'wire', id: 'w2' },
    { kind: 'corner', id: 'c1' },
    { kind: 'corner', id: 'c2' },
    { kind: 'corner', id: 'c3' },
    { kind: 'corner', id: 'c4' },
  ],
  reference: [at('c1', 0, 0, 1), at('B', 1, 0), at('S1', 2, 0), at('c2', 3, 0, 2), at('S2', 3, 1, 1), at('c3', 3, 2, 3), at('L1', 2, 2), at('w1', 1, 2), at('c4', 0, 2), at('w2', 0, 1, 1)],
}

/** Lamp lights if at least one switch is closed (ODER-Schaltung: switches in parallel). */
export const OR_EXAMPLE: CircuitExample = {
  cols: 4,
  rows: 3,
  stock: [
    { kind: 'battery', id: 'B' },
    { kind: 'switch', id: 'S1', label: 'S1' },
    { kind: 'switch', id: 'S2', label: 'S2' },
    { kind: 'lamp', id: 'L1', label: 'L1' },
    { kind: 'tee', id: 't1' },
    { kind: 'tee', id: 't2' },
    { kind: 'wire', id: 'w1' },
    { kind: 'corner', id: 'c1' },
    { kind: 'corner', id: 'c2' },
    { kind: 'corner', id: 'c3' },
    { kind: 'corner', id: 'c4' },
  ],
  reference: [
    at('c1', 0, 0, 1),
    at('B', 0, 1, 1),
    at('c2', 0, 2),
    at('L1', 1, 0),
    at('t1', 2, 0),
    at('S1', 2, 1, 1),
    at('t2', 2, 2, 2),
    at('c3', 3, 0, 2),
    at('S2', 3, 1, 1),
    at('c4', 3, 2, 3),
    at('w1', 1, 2),
  ],
}

/** Wechselschaltung: lamp is switched from two places; lit when the two changeovers point to different wires. */
export const CHANGEOVER_EXAMPLE: CircuitExample = {
  cols: 4,
  rows: 4,
  stock: [
    { kind: 'battery', id: 'B' },
    { kind: 'changeover', id: 'U1', label: 'U1' },
    { kind: 'changeover', id: 'U2', label: 'U2' },
    { kind: 'lamp', id: 'L1', label: 'L1' },
    { kind: 'wire', id: 'w1' },
    { kind: 'wire', id: 'w2' },
    { kind: 'corner', id: 'c1' },
    { kind: 'corner', id: 'c2' },
    { kind: 'corner', id: 'c3' },
    { kind: 'corner', id: 'c4' },
    { kind: 'corner', id: 'c5' },
    { kind: 'corner', id: 'c6' },
    { kind: 'corner', id: 'c7' },
    { kind: 'corner', id: 'c8' },
  ],
  reference: [
    at('c1', 1, 0, 1),
    at('c2', 2, 0, 2),
    at('U1', 1, 1),
    at('U2', 2, 1, 2),
    at('c3', 1, 2),
    at('c4', 2, 2, 3),
    at('c5', 0, 1, 1),
    at('B', 0, 2, 1),
    at('c6', 0, 3),
    at('w1', 1, 3),
    at('w2', 2, 3),
    at('c7', 3, 3, 3),
    at('L1', 3, 2, 1),
    at('c8', 3, 1, 2),
  ],
}

/** Battery and lamp in one loop with a closed switch in parallel to the lamp (short circuit when closed). */
export const BYPASS_EXAMPLE: CircuitExample = {
  ...METER_EXAMPLE,
  stock: METER_EXAMPLE.stock.map((s) => (typeof s !== 'string' && s.id === 'V1' ? { kind: 'switch' as const, id: 'V1', label: 'S1' } : s)),
  reference: METER_EXAMPLE.reference.map((p) => (p.id === 'V1' ? { ...p, on: true } : p)),
}
