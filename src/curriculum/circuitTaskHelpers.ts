import {
  CIRCUIT_DEFAULT_COLS,
  CIRCUIT_DEFAULT_ROWS,
} from '../lib/circuitGeometry'
import {
  evaluateCircuit,
  normalizeCircuitStock,
  validateCircuitSpec,
  type CircuitPlacement,
  type CircuitRule,
  type CircuitStockInput,
} from '../lib/circuitLogic'
import type { Task, UserInput } from './types'

export interface CircuitBuildTaskInput {
  question: string
  /** Breadboard size (default 4 columns x 3 rows; 2..6 x 2..5). */
  cols?: number
  rows?: number
  /**
   * Parts the learner may use, distractors included. A kind alone ("lamp") gets the id "lamp";
   * equal parts need their own `id`, and a `label` ("L1") so they can be told apart on screen.
   * Wires, corners and T-junctions are parts too (limited supply).
   */
  stock: CircuitStockInput[]
  /** Declarative check rules on the net topology (not on positions); a short circuit always fails. */
  requires: CircuitRule[]
  /** One working solution (cell, quarter turns, switch position); verified against the rules. */
  reference: Array<{ id: string; col: number; row: number; rot?: number; on?: boolean }>
  /** Lamps light / motors turn while building (default true). The rules are never shown. */
  liveSim?: boolean
  solution: string
  explanation: string
  instruction?: string
  dedupeKey?: string
}

export const CIRCUIT_DEFAULT_INSTRUCTION =
  'Ziehe die Bauteile aus dem Vorrat auf das Steckbrett oder tippe ein Bauteil und dann einen freien Platz an. Drehen: R oder „Drehen“. Schalter legst du durch Antippen um. Entfernen: zurück in den Vorrat ziehen oder Entf.'

/**
 * Build a circuit from parts on a breadboard (Schaltung aufbauen). Checked on the net topology:
 * series / parallel connection, closed loop, logic of the switches, switch effects. The reference
 * solution must satisfy every rule, an empty board must not, and the start state is an empty board.
 */
export const circuitBuildTask = (input: CircuitBuildTaskInput): Task => {
  const cols = input.cols ?? CIRCUIT_DEFAULT_COLS
  const rows = input.rows ?? CIRCUIT_DEFAULT_ROWS
  const stock = normalizeCircuitStock(input.stock)
  const reference: CircuitPlacement[] = input.reference.map((p) => ({
    id: p.id,
    col: p.col,
    row: p.row,
    rot: p.rot ?? 0,
    ...(p.on ? { on: true } : {}),
  }))
  const errors = validateCircuitSpec({
    cols,
    rows,
    stock,
    rules: input.requires,
    reference,
    texts: [input.question, input.solution, input.explanation],
  })
  if (!input.question.trim()) errors.push('Die Frage fehlt.')
  if (!input.solution.trim() || !input.explanation.trim()) errors.push('Lösung und Erklärung dürfen nicht leer sein.')
  if (errors.length) throw new Error(`circuitBuildTask: ${errors.join(' ')}`)
  const rules = input.requires.map((r) => structuredClone(r))
  return {
    question: input.question,
    answerKind: 'text',
    solution: input.solution,
    explanation: input.explanation,
    ...(input.dedupeKey?.trim() ? { dedupeKey: input.dedupeKey.trim() } : {}),
    sampleAnswer: { kind: 'circuitBuild', tiles: reference },
    interactive: {
      type: 'circuitBuild',
      props: {
        cols,
        rows,
        stock,
        liveSim: input.liveSim ?? true,
        instruction: input.instruction ?? CIRCUIT_DEFAULT_INSTRUCTION,
      },
    },
    check: (answer: UserInput) => answer.kind === 'circuitBuild' && evaluateCircuit(stock, rules, answer.tiles, cols, rows).ok,
  }
}
