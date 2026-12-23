import type { Task, UserInput } from './types'
import {
  saBuildImage,
  saBuildText,
  saEmptyInput,
  saEvaluate,
  saSolutionInput,
  type SaImageInput,
  type SaPointInput,
  type SaSegmentInput,
  type SaSource,
  type SaSpec,
  type SaTextSourceInput,
  type SaView,
} from '../lib/sourceAnalysisLogic'

export type { SaImageInput, SaMode, SaPointInput, SaSegmentInput, SaSource, SaSourceKind, SaTextSourceInput } from '../lib/sourceAnalysisLogic'

interface SourceAnalysisBaseInput {
  question: string
  /** Mandatory evidence of the (first) source. */
  source: SaSource
  /** Fixed line above the source (e.g. the classification of a propaganda source). */
  context?: string
  /** Optional figure. It must not show the answer. */
  visualContent?: string
  solution: string
  explanation: string
  instruction?: string
  dedupeKey?: string
}

export type SourceAnalysisTaskInput = SourceAnalysisBaseInput &
  (
    | { mode: 'text'; categories: string[]; segments: SaSegmentInput[]; second?: SaTextSourceInput }
    | { mode: 'evidence'; statement: string; segments: SaSegmentInput[]; second?: SaTextSourceInput }
    | { mode: 'image'; image: SaImageInput; points: SaPointInput[]; distractors?: string[] }
  )

const defaultInstruction = (view: SaView): string => {
  if (view.mode === 'text') {
    return 'Wähle eine Kategorie und tippe die passenden Abschnitte an. Nicht jeder Abschnitt gehört dazu. Ein zweites Antippen entfernt die Markierung.'
  }
  if (view.mode === 'evidence') return 'Tippe die Abschnitte an, die das belegen. Ein zweites Antippen entfernt die Markierung.'
  return 'Tippe einen Punkt im Bild an und dann die passende Deutung (oder umgekehrt).'
}

/**
 * Quellenwerkstatt.
 *
 * - `mode: 'text'`: 2 to 4 `categories`, `segments` with an optional `category` (none = neutral). Every category needs a hit
 *   and may cover at most half of the segments.
 * - `mode: 'evidence'`: `statement` plus segments, 1 to 3 of them with `evidence: true`.
 * - `mode: 'image'`: 2 to 6 `points` (percent) on a picture, each with one `meaning`, optional `distractors`.
 * - `second` adds a second source next to the first one ('text', 'evidence').
 *
 * UserInput `{ kind: 'sourceAnalysis', marks, links }`. Partial credit: right minus wrong marks (not below 0, marking
 * everything gives 0); 'image': right points / points.
 *
 * @example
 * ```ts
 * sourceAnalysisTask({
 *   mode: 'text',
 *   question: 'Ordne die Aussagen ein.',
 *   source: { author: 'TaskTrophy', title: 'Flugblatt', year: 1848, reference: 'erfundener Beispieltext', kind: 'example' },
 *   categories: ['Tatsachenbehauptung', 'Wertung', 'Forderung'],
 *   segments: [
 *     { text: 'Gestern wurden in der Stadt Barrikaden gebaut.', category: 'Tatsachenbehauptung' },
 *     { text: 'Liebe Nachbarn!' },
 *     { text: 'Die Regierung handelt schändlich.', category: 'Wertung' },
 *     { text: 'Gebt uns eine Verfassung!', category: 'Forderung' },
 *   ],
 *   solution: '1 Tatsachenbehauptung, 3 Wertung, 4 Forderung', explanation: '…',
 * })
 * sourceAnalysisTask({ mode: 'evidence', question: 'Belege suchen', statement: 'Der Schreiber fürchtet Hunger.', source, segments: [
 *   { text: '…', evidence: true }, { text: '…' } ], solution: '1', explanation: '…' })
 * sourceAnalysisTask({ mode: 'image', question: 'Deute die Karikatur.', source,
 *   image: { src: '/history/bild.jpg', alt: 'Zwei Männer auf einem Schiff', attribution: 'Urheber, gemeinfrei', width: 800, height: 1000 },
 *   points: [{ x: 30, y: 20, meaning: 'Kaiser' }, { x: 60, y: 70, meaning: 'Kanzler' }], distractors: ['Papst'],
 *   solution: '…', explanation: '…' })
 * ```
 */
export const sourceAnalysisTask = (input: SourceAnalysisTaskInput): Task => {
  let built: { view: SaView; spec: SaSpec }
  if (input.mode === 'image') {
    built = saBuildImage(input)
  } else {
    const sources = [{ source: input.source, segments: input.segments }, ...(input.second ? [input.second] : [])]
    built = saBuildText(input.mode, sources, {
      context: input.context,
      ...(input.mode === 'text' ? { categories: input.categories } : { statement: input.statement }),
    })
  }
  const { view, spec } = built
  return {
    question: input.question,
    answerKind: 'text',
    solution: input.solution,
    explanation: input.explanation,
    ...(input.dedupeKey?.trim() ? { dedupeKey: input.dedupeKey.trim() } : {}),
    ...(input.visualContent?.trim() ? { visualContent: input.visualContent } : {}),
    sampleAnswer: { kind: 'sourceAnalysis', ...saSolutionInput(spec) },
    interactive: {
      type: 'sourceAnalysis',
      props: {
        ...view,
        // The solution is needed on screen only for the feedback after checking; TaskMedia passes it on only then.
        evalSpec: spec,
        instruction: input.instruction ?? defaultInstruction(view),
      },
    },
    check: (a: UserInput) => a.kind === 'sourceAnalysis' && saEvaluate(spec, a).ok,
    grade: (a: UserInput) => {
      if (a.kind !== 'sourceAnalysis') return { fraction: 0 }
      const ev = saEvaluate(spec, a)
      return { fraction: ev.fraction, parts: ev.parts }
    },
  }
}

export { saEmptyInput as emptySourceAnalysis }
