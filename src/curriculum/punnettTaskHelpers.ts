import type { Task, TaskGrade, UserInput } from './types'
import {
  PUNNETT_MODES,
  punnettBuildModel,
  punnettEvaluate,
  punnettSampleAnswer,
  type PunnettMode,
  type PunnettModel,
} from '../lib/punnettLogic'

export type { PunnettMode } from '../lib/punnettLogic'
export {
  punnettBuildModel,
  punnettGenotypeCounts,
  punnettPhenotypeCounts,
  punnettDefaultPhenotype,
  punnettRatio,
} from '../lib/punnettLogic'

export interface PunnettTaskInput {
  /** Do not give away gametes or offspring genotypes; screen-only hints belong in `instruction`. The parents' genotypes are shown by the widget. */
  question: string
  /**
   * Genotype of parent 1 (gives the COLUMNS, top axis). Autosomal: one pair per locus, order and case-sensitive letters: "Aa", "AaBb"
   * (dihybrid, two different letters), multiple alleles "AB", "Ao". X-linked (`xLinked: true`): "XAXa" (woman) or "XaY" (man).
   */
  parent1: string
  /** Genotype of parent 2 (gives the ROWS, left axis); same notation and the same loci as `parent1`. */
  parent2: string
  /** X-linked cross: one parent a woman (two X), the other a man (X and Y); notation "XAXa" / "XaY" (typed "X^A", "XA" or "X^A X^a" all work). */
  xLinked?: boolean
  /**
   * What the learner fills in (default `full`): `gametes` = only the gametes on the axes, `grid` = the axes are given and the cells are
   * filled, `full` = axes and cells (cells are graded against the learner's own axes, so swapped columns are fine).
   */
  mode?: PunnettMode
  /** Cells (row-major index, 0..size*size-1) that are shown filled and not graded, e.g. to shorten a 4 x 4 square. Only with `grid` / `full`. */
  givenCells?: number[]
  /** Names of the parents shown at the axes (default "Elter 1" / "Elter 2", X-linked "Mutter" / "Vater"), at most 12 characters. */
  parentLabels?: [string, string]
  /** Optional figure above the widget (e.g. a family picture). */
  visualContent?: string
  solution: string
  explanation: string
  instruction?: string
  dedupeKey?: string
}

const MAX_LABEL = 12

/**
 * Punnett square / Kreuzungsschema: the learner fills the gametes on the two axes and/or the offspring genotypes in the grid.
 *
 * UserInput `{ kind: 'punnett', cols, rows, cells }` with raw typed text per slot ('' = empty, so an untouched widget is not attempted and
 * always fails the check). The start state is empty whatever the cross is. Parent 1 is on top (columns), parent 2 on the left (rows),
 * cells row-major: `cells[r * size + c]` = offspring of `cols[c]` and `rows[r]`. Monohybrid and X-linked 2 x 2, dihybrid 4 x 4.
 *
 * Check: gametes of an axis are compared as a multiset (order free, duplicates must be written: AA gives A and A); genotypes are compared
 * order independently (Aa = aA, AaBb = BbAa, XaY = YXa) but case-sensitive (A is not a). `grade` gives the share of correct slots
 * (axes + non-given cells) so a partly filled square earns partial points; `check` needs every slot right.
 *
 * Phenotype ratios are asked in a follow-up `valueTask` (typed like "3 : 1" or two numbers); use `punnettPhenotypeCounts` / `punnettRatio`
 * to compute the expected value so it can never drift from the square.
 *
 * @example Monohybrid, Aa x Aa, full square
 * ```ts
 * punnettTask({
 *   question: 'Zwei heterozygote Erbsenpflanzen (Aa) werden gekreuzt. Erstelle das Kreuzungsschema.',
 *   parent1: 'Aa',
 *   parent2: 'Aa',
 *   solution: 'AA, Aa, Aa, aa',
 *   explanation: 'Jede Pflanze bildet A- und a-Keimzellen; die Kombinationen ergeben AA : Aa : aa = 1 : 2 : 1.',
 * })
 * ```
 *
 * @example Dihybrid, AaBb x AaBb, axes given, 6 cells shown (only the rest is graded)
 * ```ts
 * punnettTask({
 *   question: 'Kreuze zwei Pflanzen (AaBb). Ergänze die Genotypen der Nachkommen.',
 *   parent1: 'AaBb',
 *   parent2: 'AaBb',
 *   mode: 'grid',
 *   givenCells: [0, 5, 10, 15, 3, 12],
 *   solution: '9 : 3 : 3 : 1',
 *   explanation: 'Vier Keimzelltypen je Elter ergeben 16 gleich wahrscheinliche Kombinationen.',
 * })
 * ```
 *
 * @example X-linked, XAXa (mother) x XaY (father), only the gametes
 * ```ts
 * punnettTask({
 *   question: 'Die Mutter ist Überträgerin einer X-chromosomal rezessiven Erkrankung. Welche Keimzellen bilden die Eltern?',
 *   parent1: 'XAXa',
 *   parent2: 'XaY',
 *   xLinked: true,
 *   mode: 'gametes',
 *   solution: 'Mutter: XA, Xa; Vater: Xa, Y',
 *   explanation: 'Die Mutter vererbt je eines ihrer beiden X, der Vater entweder sein X oder das Y.',
 * })
 * ```
 *
 * @example Follow-up phenotype ratio with the same cross
 * ```ts
 * const m = punnettBuildModel('Aa', 'Aa')
 * punnettRatio(punnettPhenotypeCounts(m).map((p) => p.count)) // "3 : 1"
 * ```
 */
export const punnettTask = (input: PunnettTaskInput): Task => {
  const mode: PunnettMode = input.mode ?? 'full'
  if (!PUNNETT_MODES.includes(mode)) throw new Error(`punnettTask: mode "${String(input.mode)}" unbekannt (gametes | grid | full)`)
  const model: PunnettModel = punnettBuildModel(input.parent1, input.parent2, input.xLinked ?? false)
  const given = [...new Set(input.givenCells ?? [])].sort((a, b) => a - b)
  const cellCount = model.size * model.size
  if (given.length > 0 && mode === 'gametes') throw new Error('punnettTask: givenCells passen nicht zu mode "gametes" (kein Raster)')
  if (given.some((i) => !Number.isInteger(i) || i < 0 || i >= cellCount)) throw new Error(`punnettTask: givenCells müssen Zellen 0..${cellCount - 1} sein`)
  if (mode !== 'gametes' && given.length >= cellCount) throw new Error('punnettTask: nicht alle Zellen dürfen vorgegeben sein')
  const labels = input.parentLabels
  if (labels && (labels.length !== 2 || labels.some((l) => !l.trim() || l.trim().length > MAX_LABEL))) {
    throw new Error(`punnettTask: parentLabels sind zwei Namen mit höchstens ${MAX_LABEL} Zeichen`)
  }
  const sample = punnettSampleAnswer(model)
  const asAnswer = (a: UserInput) =>
    a.kind === 'punnett' ? { cols: a.cols ?? [], rows: a.rows ?? [], cells: a.cells ?? [] } : { cols: [], rows: [], cells: [] }
  const grade = (answer: UserInput): TaskGrade => {
    if (answer.kind !== 'punnett') return { fraction: 0 }
    const e = punnettEvaluate(model, mode, asAnswer(answer), given)
    return { fraction: e.fraction, parts: e.parts }
  }
  const check = (answer: UserInput): boolean => answer.kind === 'punnett' && punnettEvaluate(model, mode, asAnswer(answer), given).complete

  const task: Task = {
    question: input.question,
    answerKind: 'text',
    solution: input.solution,
    explanation: input.explanation,
    ...(input.dedupeKey?.trim() ? { dedupeKey: input.dedupeKey.trim() } : {}),
    ...(input.visualContent?.trim() ? { visualContent: input.visualContent } : {}),
    sampleAnswer: { kind: 'punnett', cols: sample.cols, rows: sample.rows, cells: sample.cells },
    interactive: {
      type: 'punnett',
      props: {
        // Only the cross itself (the parents are shown anyway); gametes and offspring are computed on demand, never stored as a solution.
        parent1: input.parent1.trim(),
        parent2: input.parent2.trim(),
        ...(input.xLinked ? { xLinked: true } : {}),
        mode,
        ...(given.length ? { givenCells: given } : {}),
        ...(labels ? { parentLabels: [labels[0].trim(), labels[1].trim()] } : {}),
        ...(input.instruction?.trim() ? { instruction: input.instruction.trim() } : {}),
      },
    },
    check,
    grade,
  }
  // Authoring guards: the right answer passes, the neutral (empty) start state never does.
  if (!check(task.sampleAnswer)) throw new Error('punnettTask: die Musterlösung besteht die eigene Prüfung nicht')
  if (check({ kind: 'punnett', cols: [], rows: [], cells: [] })) throw new Error('punnettTask: der leere Startzustand darf nicht richtig sein')
  return task
}
