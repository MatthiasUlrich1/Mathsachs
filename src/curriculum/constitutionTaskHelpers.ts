import type { Task, UserInput } from './types'
import { csBuild, csEmptyInput, csEvaluate, type CsBuildInput, type CsInputValue, type CsSpec, type CsView } from '../lib/constitutionLogic'

export type { CsBoxInput, CsBuildInput, CsKind, CsMode, CsRelationInput, CsSchemeInput } from '../lib/constitutionLogic'

export type ConstitutionTaskInput = CsBuildInput & {
  question: string
  visualContent?: string
  solution: string
  explanation: string
  instruction?: string
  dedupeKey?: string
}

const defaultInstruction = (view: CsView): string => {
  if (view.ask === 'place') return 'Wähle einen Begriff und tippe dann auf den passenden Kasten (im Schema oder in der Liste).'
  if (view.ask === 'arrows') return 'Wähle die Pfeilart, dann den Startkasten und danach den Zielkasten.'
  if (view.ask === 'classify') return 'Wähle eine Kategorie und tippe dann die passenden Kästen an.'
  return view.items.some((i) => i.includes('>'))
    ? 'Tippe in der Liste alle Beziehungen an, die sich im zweiten Schema unterscheiden.'
    : 'Tippe im zweiten Schema alle Kästen an, die sich unterscheiden.'
}

const sample = (spec: CsSpec): CsInputValue => ({
  ...csEmptyInput(),
  ...(spec.ask === 'place'
    ? { placed: { ...spec.answers } }
    : spec.ask === 'arrows'
      ? { arrows: spec.missing.map((r) => [r.from, r.to, r.kind] as [string, string, string]) }
      : spec.ask === 'classify'
        ? { classes: { ...spec.answers } }
        : { marked: [...spec.targets] }),
})

/**
 * Constitution scheme (also social pyramid, feudal order, party apparatus): boxes on rows (0 = top) and columns 0..2
 * (`span` = width in columns), arrows with a kind (waehlt, ernennt, kontrolliert, loest, beruft, weist, beraet, leistet,
 * gewaehrt, ueberwacht, entsendet, bildet). The builder throws when an arrow or its label would cover something.
 * 'place': blank boxes must be told apart by their arrows or a meaningful position (pyramid); the builder cannot judge that.
 *
 * - `mode: 'place'`: fill the empty boxes (`blanks`, default all) with chips; `distractors` are wrong extra chips.
 * - `mode: 'arrows'`: draw the relations marked `missing: true`; `kinds` = offered kinds (1 to 4).
 * - `mode: 'classify'`: `categories` (2 to 4) and `answers` `{ boxId: category | 'keine' }`.
 * - `mode: 'compare'`: `before` and `scheme`; `targets` (box ids or "from>to:kind" of `scheme`) or `categories` + `answers`.
 *
 * UserInput `{ kind: 'constitution', placed, arrows, classes, marked }`; all empty = untouched. Ids in the input are the
 * neutral ids of the view (b1.. / c1.. / k1..). Partial credit: right minus wrong.
 *
 * @example
 * ```ts
 * const scheme = { title: 'Römische Republik', year: 'um 200 v. Chr.',
 *   boxes: [{ id: 'volk', label: 'Volks-|versammlungen', row: 2, col: 1, group: true },
 *     { id: 'konsuln', label: '2 Konsuln', row: 1, col: 0 }, { id: 'senat', label: 'Senat', row: 0, col: 1 }],
 *   relations: [{ from: 'volk', to: 'konsuln', kind: 'waehlt', missing: true }, { from: 'senat', to: 'konsuln', kind: 'beraet' }] }
 * constitutionTask({ mode: 'arrows', scheme, kinds: ['waehlt', 'ernennt'], question: 'Wer wählt die Konsuln?', solution: '…', explanation: '…' })
 * constitutionTask({ mode: 'place', scheme, distractors: ['König'], question: '…', solution: '…', explanation: '…' })
 * ```
 */
export const constitutionTask = (input: ConstitutionTaskInput): Task => {
  const { view, spec } = csBuild(input)
  return {
    question: input.question,
    answerKind: 'text',
    solution: input.solution,
    explanation: input.explanation,
    ...(input.dedupeKey?.trim() ? { dedupeKey: input.dedupeKey.trim() } : {}),
    ...(input.visualContent?.trim() ? { visualContent: input.visualContent } : {}),
    sampleAnswer: { kind: 'constitution', ...sample(spec) },
    interactive: {
      type: 'constitution',
      props: {
        ...view,
        // Needed on screen only for the feedback after checking; TaskMedia passes it on only then.
        evalSpec: spec,
        instruction: input.instruction ?? defaultInstruction(view),
      },
    },
    check: (a: UserInput) => a.kind === 'constitution' && csEvaluate(spec, a).ok,
    grade: (a: UserInput) => {
      if (a.kind !== 'constitution') return { fraction: 0 }
      const ev = csEvaluate(spec, a)
      return { fraction: ev.fraction, parts: ev.parts }
    },
  }
}
