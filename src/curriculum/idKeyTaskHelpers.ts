import type { Task, UserInput } from './types'
import {
  idkBuildSpec,
  idkEmptyInput,
  idkEvaluate,
  idkKeyCtx,
  type IdkBuildInput,
  type IdkCoupletInput,
  type IdkInput,
  type IdkLead,
  type IdkMode,
  type IdkSpec,
} from '../lib/idKeyLogic'

export type { IdkCoupletInput, IdkLead, IdkMode, IdkTaxonInput } from '../lib/idKeyLogic'

export interface IdKeyTaskInput extends IdkBuildInput {
  /** Say what is to be identified, do not name the result. Spoiler-free. */
  question: string
  solution: string
  explanation: string
  /** Replaces the default instruction. */
  instruction?: string
  /** Optional figure (a habitat picture etc.). */
  visualContent?: string
  dedupeKey?: string
}

const defaultInstruction = (spec: IdkSpec): string => {
  if (spec.mode === 'walk') {
    return 'Lies das Fundstück und arbeite den Schlüssel von Nummer 1 an durch: Wähle bei jeder Schlüsselnummer die Aussage, die zum Fundstück passt (a oder b). Mit „Einen Schritt zurück“ nimmst du die letzte Entscheidung zurück.'
  }
  if (spec.mode === 'result') return 'Lies das Fundstück, arbeite den Schlüssel in Gedanken durch und wähle die Art, bei der du ankommst.'
  return 'Bestimme jedes Lebewesen mit dem Schlüssel und lege es auf das passende Ende: erst das Lebewesen antippen, dann den Platz.'
}

const answerOf = (spec: IdkSpec): IdkInput => {
  const base = idkEmptyInput()
  if (spec.mode === 'walk') return { ...base, path: [...spec.solutionPath] }
  if (spec.mode === 'result') return { ...base, taxon: spec.solutionTaxon }
  return { ...base, slots: { ...spec.slotSolution } }
}

/**
 * Dichotomous identification key (Bestimmungsschlüssel). A key is a list of couplets (Schlüsselnummern) with two leads each (a / b);
 * a lead continues at another couplet (`goto`) or ends at a taxon (`taxon`). Every couplet tests one `feature`; each lead has the
 * `value` that makes it apply. A specimen is a taxon with `traits` (`{ feature: value }`) and a `description` (and optionally an image from
 * /anatomy/): its traits determine exactly one path. The builder throws when the key is not a proper tree (cycle, unreachable couplet,
 * couplet or taxon used twice), a taxon sits at no end, or the traits of the specimen are missing / ambiguous / lead to another taxon.
 *
 * Modes:
 * - 'walk' (default): the learner walks the key step by step choosing a or b; the path is recorded. "Einen Schritt zurück" undoes the
 *   last decision, "Neu beginnen" resets. Nothing is marked while walking.
 * - 'result' (fallback, discouraged): the whole key is shown, the learner picks the final taxon.
 * - 'build': the key is shown with empty end slots, the learner places the described organisms (tap organism, tap slot).
 *
 * UserInput `{ kind: 'idKey', path: ('a'|'b')[], taxon: string | null, slots: { [slot]: taxonId } }` (slot = couplet + side, e.g. '3b');
 * all empty = untouched (never an answer). The start state is the same for every solution.
 *
 * Check: walk = the path equals the correct path (so it ends at the right taxon); result = the right taxon; build = every organism in its
 * slot. `grade` is partial: walk = correct decisions from the root / path length (after the first wrong decision nothing counts),
 * result = 0 or 1, build = organisms in the right slot / slots. After checking (disabled + showSolution) wrong decisions are marked and the
 * correct path is shown; never before.
 *
 * @example Laubbäume nach Blattmerkmalen (walk), Fundstück Spitzahorn: Weg 1a → 2a → 3b
 * ```ts
 * idKeyTask({
 *   question: 'Bestimme das Blatt eines Straßenbaums.',
 *   specimen: 'ahorn',
 *   couplets: [
 *     { id: '1', feature: 'Blattaufbau',
 *       a: { text: 'Blattspreite ungeteilt', value: 'einfach', goto: '2' },
 *       b: { text: 'Blatt aus mehreren Teilblättchen', value: 'gefiedert', taxon: 'esche' } },
 *     { id: '2', feature: 'Blattrand',
 *       a: { text: 'Rand tief eingeschnitten (gelappt)', value: 'gelappt', goto: '3' },
 *       b: { text: 'Rand nicht gelappt', value: 'ungelappt', goto: '4' } },
 *     { id: '3', feature: 'Lappenform',
 *       a: { text: 'Lappen abgerundet', value: 'rund', taxon: 'eiche' },
 *       b: { text: 'Lappen zugespitzt', value: 'spitz', taxon: 'ahorn' } },
 *     { id: '4', feature: 'Blattgrund',
 *       a: { text: 'Blattgrund herzförmig', value: 'herzförmig', taxon: 'linde' },
 *       b: { text: 'Blattgrund keilförmig', value: 'keilförmig', taxon: 'hainbuche' } },
 *   ],
 *   taxa: [
 *     { id: 'ahorn', label: 'Spitzahorn', description: 'Ein handtellergroßes, ungeteiltes Blatt, tief eingeschnitten, die Lappen laufen in feine Spitzen aus.',
 *       traits: { Blattaufbau: 'einfach', Blattrand: 'gelappt', Lappenform: 'spitz' } },
 *     { id: 'esche', label: 'Esche' }, { id: 'eiche', label: 'Stieleiche' }, { id: 'linde', label: 'Winterlinde' }, { id: 'hainbuche', label: 'Hainbuche' },
 *   ],
 *   solution: 'Weg 1a → 2a → 3b: Spitzahorn',
 *   explanation: 'Ungeteilt (1a), tief gelappt (2a), Lappen zugespitzt (3b).',
 * })
 * ```
 * @example Wirbellose Bodentiere (result): `mode: 'result'`, same shape; the specimen (Schnurfüßer) is described by its traits
 * `{ Beine: 'Beine', Beinzahl: 'mehr als sechs', Beinpaare: 'zwei Paare' }`, the learner picks one of the five taxa.
 * @example Blütenpflanzenfamilien (build): `mode: 'build'`, no `specimen`; every taxon (Kreuzblütler, Doldenblütler, Korbblütler,
 * Schmetterlingsblütler, Lippenblütler) has `description` and `traits`; the learner drops each into its end slot (1a, 3a, 3b, 4a, 4b).
 */
export const idKeyTask = (input: IdKeyTaskInput): Task => {
  const spec = idkBuildSpec(input)
  const ctx = idkKeyCtx(spec)
  const specimen = spec.taxa.find((t) => t.id === spec.specimen)
  const answer = answerOf(spec)
  return {
    question: input.question,
    answerKind: 'text',
    solution: input.solution,
    explanation: input.explanation,
    ...(input.dedupeKey?.trim() ? { dedupeKey: input.dedupeKey.trim() } : {}),
    ...(input.visualContent?.trim() ? { visualContent: input.visualContent } : {}),
    sampleAnswer: { kind: 'idKey', path: answer.path, taxon: answer.taxon, slots: answer.slots },
    interactive: {
      type: 'idKey',
      props: {
        mode: spec.mode,
        couplets: spec.couplets.map((c) => ({ id: c.id, feature: c.feature, a: { ...c.a } as IdkLead, b: { ...c.b } as IdkLead })),
        taxa: ctx.taxa.map((t) => ({ ...t })),
        ...(specimen?.description ? { specimenText: specimen.description } : {}),
        ...(spec.imageSrc ? { imageSrc: spec.imageSrc, imageAlt: spec.imageAlt, imageCredit: spec.imageCredit } : {}),
        // The solution (traits, correct path) is needed on screen only for the feedback after checking; TaskMedia passes it on only then.
        evalSpec: spec,
        instruction: input.instruction ?? defaultInstruction(spec),
      },
    },
    check: (a: UserInput) => a.kind === 'idKey' && idkEvaluate(spec, a).ok,
    grade: (a: UserInput) => {
      if (a.kind !== 'idKey') return { fraction: 0 }
      const ev = idkEvaluate(spec, a)
      return { fraction: ev.fraction, parts: ev.parts }
    },
  }
}

export { idkEmptyInput as idKeyEmptyInput }
export type IdKeyMode = IdkMode
export type { IdkCoupletInput as IdKeyCouplet }
