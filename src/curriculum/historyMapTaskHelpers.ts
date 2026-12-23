import type { Task, UserInput } from './types'
import { hmBuild, hmEmptyInput, hmEvaluate, type HmBuildInput, type HmSpec } from '../lib/historyMapLogic'

export type { HmBuildInput, HmMode, HmPlaceInput } from '../lib/historyMapLogic'

export type HistoryMapTaskInput = HmBuildInput & {
  /** Say what has to be done and for which time. */
  question: string
  visualContent?: string
  solution: string
  explanation: string
  instruction?: string
  dedupeKey?: string
}

const defaultInstruction = (spec: HmSpec, place: boolean): string => {
  const what = place ? 'Orte' : 'Gebiete'
  if (spec.ask === 'route') return 'Tippe die Orte in der richtigen Reihenfolge an (auf der Karte oder in der Liste). Nochmals antippen entfernt einen Ort.'
  if (spec.ask === 'color') return 'Wähle eine Kategorie und tippe dann die passenden Gebiete an (auf der Karte oder in der Liste).'
  return `Tippe alle passenden ${what} an (auf der Karte oder in der Liste).`
}

const sample = (spec: HmSpec): UserInput => ({
  kind: 'historyMap',
  ...hmEmptyInput(),
  ...(spec.ask === 'select' ? { selected: [...spec.targets] } : spec.ask === 'color' ? { colors: { ...spec.answers } } : { route: [...spec.route] }),
})

/**
 * History map on simplified, licensed base maps (see `historyMaps/README.md`).
 *
 * - `mode: 'select'`: mark all areas (`regions`, default all) or places that fit (`targets`, at most half of the candidates).
 * - `mode: 'color'`: give areas one of 2 to 5 `categories`; `answers` = area ids per category name, others stay empty.
 * - `mode: 'route'`: lay a way through `places` (distractors allowed) in the order of `route` (3 to 8 stops).
 * - `mode: 'compare'`: `before` and `map` are two states; with `targets` mark the changed areas of `map`, with
 *   `categories` + `answers` assign the kind of change.
 *
 * UserInput `{ kind: 'historyMap', selected, colors, route }`; all empty = untouched. Partial credit: right minus wrong.
 *
 * @example
 * ```ts
 * historyMapTask({ mode: 'color', map: 'europa-1914', question: 'Bündnisse 1914: Färbe die Staaten ein.',
 *   categories: ['Mittelmächte', 'Entente'],
 *   answers: { Mittelmächte: ['deutschland', 'oesterreich-ungarn'], Entente: ['frankreich', 'grossbritannien', 'russland'] },
 *   solution: '…', explanation: '…' })
 * historyMapTask({ mode: 'select', map: 'sachsen', question: 'Welche Orte liegen an der Elbe?',
 *   places: ['dresden', 'leipzig', 'meissen', 'chemnitz', 'torgau', 'zwickau'], targets: ['dresden', 'meissen', 'torgau'],
 *   solution: '…', explanation: '…' })
 * historyMapTask({ mode: 'route', map: 'mittelmeer', question: 'Hannibals Zug: in welcher Reihenfolge?',
 *   places: ['carthagonova', 'sagunt', 'massilia', 'cannae', 'syrakus'], route: ['carthagonova', 'massilia', 'cannae'],
 *   solution: '…', explanation: '…' })
 * historyMapTask({ mode: 'compare', before: 'europa-1914', map: 'europa-1929', question: 'Welche Staaten sind neu?',
 *   targets: ['polen', 'tschechoslowakei', 'estland', 'lettland', 'litauen'], solution: '…', explanation: '…' })
 * ```
 */
export const historyMapTask = (input: HistoryMapTaskInput): Task => {
  const { view, spec } = hmBuild(input)
  return {
    question: input.question,
    answerKind: 'text',
    solution: input.solution,
    explanation: input.explanation,
    ...(input.dedupeKey?.trim() ? { dedupeKey: input.dedupeKey.trim() } : {}),
    ...(input.visualContent?.trim() ? { visualContent: input.visualContent } : {}),
    sampleAnswer: sample(spec),
    interactive: {
      type: 'historyMap',
      props: {
        ...view,
        // The solution is needed on screen only for the feedback after checking; TaskMedia passes it on only then.
        evalSpec: spec,
        instruction: input.instruction ?? defaultInstruction(spec, view.kind === 'place'),
      },
    },
    check: (a: UserInput) => a.kind === 'historyMap' && hmEvaluate(spec, a).ok,
    grade: (a: UserInput) => {
      if (a.kind !== 'historyMap') return { fraction: 0 }
      const ev = hmEvaluate(spec, a)
      return { fraction: ev.fraction, parts: ev.parts.map((p) => p.ok) }
    },
  }
}
