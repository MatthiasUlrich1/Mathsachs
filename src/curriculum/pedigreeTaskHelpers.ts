import type { Task, TaskGrade, UserInput } from './types'
import {
  pedigreeBuildModel,
  pedigreeEmptyAnswer,
  pedigreeEvaluate,
  pedigreeSampleAnswer,
  type InheritanceMode,
  type PedigreeAnswer,
  type PedigreeAsk,
  type PedigreePerson,
} from '../lib/pedigreeLogic'

export type { InheritanceMode, PedigreeAsk, PedigreePerson } from '../lib/pedigreeLogic'
export {
  pedigreeChildAffectedProbability,
  pedigreeConsistentModes,
  pedigreeGenotypeProbabilities,
  pedigreePossibleGenotypes,
  PEDIGREE_MODE_LABEL,
} from '../lib/pedigreeLogic'

export interface PedigreeTaskInput {
  /** Name the trait, do not name the mode when `ask` contains "mode" (spoiler). Persons are referred to by id ("II-3"). */
  question: string
  /**
   * The family. `id` "II-3" = generation II, number 3 from the left (numbers 1..k per generation without gaps). `father` / `mother`
   * (both or none; none = founder). Partners and siblings need consecutive numbers, a sibship stands in the order of its parents.
   * `heterozygous` (drawn half filled when healthy = carrier) / `homozygous` (not drawn, say it in the text) fix a genotype and are what
   * makes an otherwise ambiguous pedigree unique. Each person is in at most one couple.
   */
  persons: PedigreePerson[]
  /** Couples without children (couples with children follow from the parents). */
  partners?: Array<[string, string]>
  /** The true mode: 'ad' autosomal-dominant, 'ar' autosomal-recessive, 'xr' X-linked recessive, 'xd' X-linked dominant. */
  inheritance: InheritanceMode
  /** 'mode' = choose the mode (it must be uniquely determined, the builder throws otherwise), 'genotypes' = genotypes of `askPersons`. */
  ask: PedigreeAsk[]
  /** Persons whose genotype is asked. Every genotype consistent with the pedigree must be selected (e.g. "AA oder Aa"), nothing more. */
  askPersons?: string[]
  /** Also ask which persons decide the mode (tap them); any set that already rules out the wrong modes is accepted. Needs 'mode'. */
  reason?: boolean
  /** Modes offered (default all four). */
  modeOptions?: InheritanceMode[]
  /** Largest accepted number of marked persons (default minimal evidence + 2). */
  maxEvidence?: number
  /** Name of the trait for the legend ("Albinismus"); default "Merkmal". */
  trait?: string
  visualContent?: string
  solution: string
  explanation: string
  instruction?: string
  dedupeKey?: string
}

/**
 * Pedigree analysis: SVG family tree (square = male, circle = female, filled = trait, half filled = heterozygous carrier) where the
 * learner chooses the mode of inheritance, optionally marks the decisive persons, and/or selects the genotypes of marked persons.
 *
 * UserInput `{ kind: 'pedigree', mode, marked, genotypes }`; untouched = `mode: null`, nothing marked, no genotype selected (never
 * attempted, never correct). The start state is the same for every task. The pedigree is checked by constraint search over all genotype
 * assignments (`pedigreePossibleGenotypes`): a person's answer is right if the selected set equals the set of every consistent genotype.
 * `pedigreeTask` throws if the pedigree contradicts `inheritance`, or if the mode is asked and another offered mode fits too.
 *
 * `grade` gives the share of right parts (mode, reasoning, each asked person); `check` needs all of them.
 * Probability follow-ups are separate `valueTask`s computed with `pedigreeChildAffectedProbability` / `pedigreeGenotypeProbabilities`.
 *
 * @example Albinismus, autosomal-rezessiv: choose the mode, justify it, genotypes of II-2 (AA or Aa) and II-3 (Aa)
 * ```ts
 * pedigreeTask({
 *   question: 'Die Abbildung zeigt eine Familie mit Albinismus. Bestimme den Erbgang, markiere die entscheidenden Personen und gib die Genotypen an.',
 *   persons: [
 *     { id: 'I-1', sex: 'm', affected: false }, { id: 'I-2', sex: 'f', affected: false },
 *     { id: 'II-1', sex: 'f', affected: true, father: 'I-1', mother: 'I-2' },
 *     { id: 'II-2', sex: 'f', affected: false, father: 'I-1', mother: 'I-2' },
 *     { id: 'II-3', sex: 'm', affected: false, father: 'I-1', mother: 'I-2' },
 *     { id: 'II-4', sex: 'f', affected: false },
 *     { id: 'III-1', sex: 'm', affected: true, father: 'II-3', mother: 'II-4' },
 *   ],
 *   inheritance: 'ar',
 *   ask: ['mode', 'genotypes'],
 *   askPersons: ['II-2', 'II-3'],
 *   reason: true,
 *   trait: 'Albinismus',
 *   solution: 'autosomal-rezessiv; II-2: AA oder Aa; II-3: Aa',
 *   explanation: 'Die gesunden Eltern I-1 und I-2 haben eine betroffene Tochter: Das Merkmal ist rezessiv und nicht X-gebunden, beide Eltern sind Aa.',
 * })
 * ```
 *
 * @example Rot-Grün-Schwäche, X-chromosomal-rezessiv (genotypes only; the mode is given in the text, the father is stated "reinerbig")
 * ```ts
 * pedigreeTask({
 *   question: 'Rot-Grün-Schwäche wird X-chromosomal-rezessiv vererbt. Welche Genotypen sind für II-3 und III-2 möglich?',
 *   persons: [
 *     { id: 'I-1', sex: 'm', affected: false, homozygous: true }, { id: 'I-2', sex: 'f', affected: false },
 *     { id: 'II-1', sex: 'm', affected: true, father: 'I-1', mother: 'I-2' },
 *     { id: 'II-2', sex: 'f', affected: false, father: 'I-1', mother: 'I-2' },
 *     { id: 'II-3', sex: 'm', affected: false, homozygous: true },
 *   ],
 *   inheritance: 'xr',
 *   ask: ['genotypes'],
 *   askPersons: ['II-2'],
 *   solution: 'II-2: XAXA oder XAXa',
 *   explanation: 'Der Bruder II-1 ist XaY, also trägt die Mutter Xa; der Vater gibt der Tochter sein gesundes XA.',
 * })
 * ```
 *
 * @example Autosomal-dominant, mode only (the affected son of an affected father and a healthy, homozygous mother)
 * ```ts
 * pedigreeTask({
 *   question: 'Bestimme den Erbgang des Merkmals.',
 *   persons: [
 *     { id: 'I-1', sex: 'm', affected: true }, { id: 'I-2', sex: 'f', affected: false, homozygous: true },
 *     { id: 'II-1', sex: 'm', affected: true, father: 'I-1', mother: 'I-2' },
 *     { id: 'II-2', sex: 'f', affected: false, father: 'I-1', mother: 'I-2' },
 *   ],
 *   inheritance: 'ad',
 *   ask: ['mode'],
 *   solution: 'autosomal-dominant',
 *   explanation: 'Ein betroffener Sohn, obwohl die Mutter reinerbig gesund ist: nur dominant und nicht X-gebunden möglich.',
 * })
 * ```
 */
export const pedigreeTask = (input: PedigreeTaskInput): Task => {
  const model = pedigreeBuildModel(input)
  const trait = input.trait?.trim()
  if (trait && trait.length > 24) throw new Error('pedigreeTask: trait höchstens 24 Zeichen')
  const sample = pedigreeSampleAnswer(model)
  const asAnswer = (a: UserInput): PedigreeAnswer =>
    a.kind === 'pedigree' ? { mode: a.mode ?? null, marked: a.marked ?? [], genotypes: a.genotypes ?? {} } : pedigreeEmptyAnswer()
  const grade = (answer: UserInput): TaskGrade => {
    if (answer.kind !== 'pedigree') return { fraction: 0 }
    const e = pedigreeEvaluate(model, asAnswer(answer))
    return { fraction: e.fraction, parts: e.parts }
  }
  const check = (answer: UserInput): boolean => answer.kind === 'pedigree' && pedigreeEvaluate(model, asAnswer(answer)).complete

  const task: Task = {
    question: input.question,
    answerKind: 'text',
    solution: input.solution,
    explanation: input.explanation,
    ...(input.dedupeKey?.trim() ? { dedupeKey: input.dedupeKey.trim() } : {}),
    ...(input.visualContent?.trim() ? { visualContent: input.visualContent } : {}),
    sampleAnswer: { kind: 'pedigree', mode: sample.mode, marked: sample.marked, genotypes: sample.genotypes },
    interactive: {
      type: 'pedigree',
      props: {
        persons: input.persons.map((p) => ({ ...p })),
        ...(input.partners?.length ? { partners: input.partners } : {}),
        // The truth: the widget only receives it for the given mode (mode not asked) or after the evaluation, see TaskMedia.
        inheritance: input.inheritance,
        ask: [...input.ask],
        ...(model.askPersons.length ? { askPersons: model.askPersons } : {}),
        ...(model.reason ? { reason: true } : {}),
        ...(input.modeOptions ? { modeOptions: [...input.modeOptions] } : {}),
        ...(model.reason ? { maxEvidence: model.maxEvidence } : {}),
        ...(trait ? { trait } : {}),
        ...(input.instruction?.trim() ? { instruction: input.instruction.trim() } : {}),
      },
    },
    check,
    grade,
  }
  if (!check(task.sampleAnswer)) throw new Error('pedigreeTask: die Musterlösung besteht die eigene Prüfung nicht')
  if (check({ kind: 'pedigree', mode: null, marked: [], genotypes: {} })) throw new Error('pedigreeTask: der leere Startzustand darf nicht richtig sein')
  return task
}
