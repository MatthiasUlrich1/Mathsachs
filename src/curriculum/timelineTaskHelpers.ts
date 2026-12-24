import type { Task, UserInput } from './types'
import {
  tlBuildDuration,
  tlBuildPlace,
  tlBuildSpan,
  tlEvaluate,
  tlFormat,
  tlFormatYear,
  tlUnitWord,
  tlSnap,
  tlBetween,
  tlYearsBetween,
  tlEmptyInput,
  type TlAxisInput,
  type TlEventInput,
  type TlSpec,
} from '../lib/timelineLogic'

export type { TlAxisInput, TlEventInput, TlMode } from '../lib/timelineLogic'

interface TimelineBaseInput {
  /** Say what has to be done; do not give the years that are asked for. */
  question: string
  /**
   * Years: signed (-800 = 800 v. Chr.), there is no year 0, 2 to 8 multiples of `tickStep` must lie in between.
   * Days / months: `{ unit: 'date', min: '1914-06-01', max: '1914-08-31', step: 'day' | 'month' }` (ISO dates, UTC).
   */
  axis: TlAxisInput
  /** Optional figure. It must not show the answer. */
  visualContent?: string
  solution: string
  explanation: string
  instruction?: string
  dedupeKey?: string
}

export type TimelineTaskInput = TimelineBaseInput &
  (
    | { mode: 'place'; events: TlEventInput[] }
    /** `from` / `to`: signed years, on a date axis ISO dates. `tolerance` in raster units. */
    | { mode: 'span'; from: number | string; to: number | string; tolerance?: number }
    | { mode: 'duration'; from: number | string; to: number | string; tolerance?: number; label?: string }
  )

const defaultInstruction = (spec: TlSpec): string => {
  if (spec.mode === 'place') {
    return 'Tippe eine Karte an und dann die Stelle auf dem Zeitstrahl, oder ziehe die Karte dorthin. Feinjustieren: „früher“ / „später“ oder die Pfeiltasten (mit Umschalt in großen Schritten).'
  }
  if (spec.mode === 'span') {
    return 'Ziehe auf dem Zeitstrahl vom Anfang bis zum Ende des Zeitraums, oder tippe erst den Anfang und dann das Ende an. Feinjustieren: „früher“ / „später“ oder die Pfeiltasten (mit Umschalt in großen Schritten).'
  }
  return (spec.axis.unit ?? 'year') === 'year'
    ? `Bestimme, wie viele Jahre der markierte Zeitraum dauert.${spec.axis.min < 0 ? ' Denke daran: Ein Jahr 0 gibt es nicht.' : ''}`
    : `Bestimme, wie viele ${tlUnitWord(spec.axis)} zwischen Anfang und Ende liegen (Ende minus Anfang).`
}

const sample = (spec: TlSpec): UserInput => {
  const base = tlEmptyInput()
  if (spec.mode === 'place') {
    return { kind: 'timeline', ...base, positions: Object.fromEntries(spec.events.map((e) => [e.id, tlSnap(spec.axis, e.at)])) }
  }
  if (spec.mode === 'span') return { kind: 'timeline', ...base, span: [tlSnap(spec.axis, spec.from), tlSnap(spec.axis, spec.to)] }
  return { kind: 'timeline', ...base, duration: String(tlBetween(spec.axis, spec.from, spec.to)) }
}

/**
 * Timeline with a true-to-scale axis in years (v. Chr. / n. Chr., no year 0) or in days / months (`axis.unit: 'date'`).
 *
 * - `mode: 'place'`: 3 to 7 event cards are put on the axis. Tolerance per event in years. Card texts must not contain dates;
 *   the supply order is never the chronological one.
 * - `mode: 'span'`: a period is pulled open with its two ends.
 * - `mode: 'duration'`: the marked period is given, its length in years is typed ("a v. Chr. to b n. Chr." = a + b - 1).
 *
 * UserInput `{ kind: 'timeline', positions, span, duration }`; all empty = untouched. Partial credit per card / per end.
 * The builder throws for events outside the axis, a tolerance larger than half the distance to the neighbour and years that
 * cannot be hit on the raster.
 *
 * @example
 * ```ts
 * timelineTask({
 *   mode: 'place',
 *   question: 'Lege die Ereignisse auf den Zeitstrahl.',
 *   axis: { min: 1400, max: 1600, step: 1, tickStep: 50 },
 *   events: [
 *     { label: 'Kolumbus erreicht Amerika', year: 1492, tolerance: 5 },
 *     { label: 'Luthers Thesen', year: 1517, tolerance: 5 },
 *     { label: 'Eroberung Konstantinopels', year: 1453, tolerance: 5 },
 *   ],
 *   solution: '1453 Konstantinopel, 1492 Amerika, 1517 Thesen',
 *   explanation: '…',
 * })
 * timelineTask({ mode: 'place', question: 'Julikrise', axis: { unit: 'date', min: '1914-06-20', max: '1914-08-10' },
 *   events: [{ label: 'Attentat von Sarajevo', date: '1914-06-28', tolerance: 2 }, …], solution: '…', explanation: '…' })
 * timelineTask({ mode: 'duration', question: 'Wie lange …?', axis: { min: -800, max: 600 }, from: -753, to: 476, solution: '1228 Jahre', explanation: '753 + 476 − 1' })
 * ```
 */
export const timelineTask = (input: TimelineTaskInput): Task => {
  const spec: TlSpec =
    input.mode === 'place'
      ? tlBuildPlace(input.axis, input.events)
      : input.mode === 'span'
        ? tlBuildSpan(input.axis, input.from, input.to, input.tolerance)
        : tlBuildDuration(input.axis, input.from, input.to, input.tolerance, input.label)
  return {
    question: input.question,
    answerKind: 'text',
    solution: input.solution,
    explanation: input.explanation,
    ...(input.dedupeKey?.trim() ? { dedupeKey: input.dedupeKey.trim() } : {}),
    ...(input.visualContent?.trim() ? { visualContent: input.visualContent } : {}),
    sampleAnswer: sample(spec),
    interactive: {
      type: 'timeline',
      props: {
        mode: spec.mode,
        axis: { ...spec.axis },
        // Cards carry no years; the marked period of 'duration' is the given of the task.
        ...(spec.mode === 'place' ? { cards: spec.events.map((e) => ({ id: e.id, label: e.label })) } : {}),
        ...(spec.mode === 'duration'
          ? { given: { from: spec.from, to: spec.to, ...(spec.label ? { label: spec.label } : {}) } }
          : {}),
        // The solution is needed on screen only for the feedback after checking; TaskMedia passes it on only then.
        evalSpec: spec,
        instruction: input.instruction ?? defaultInstruction(spec),
      },
    },
    check: (a: UserInput) => a.kind === 'timeline' && tlEvaluate(spec, a).ok,
    grade: (a: UserInput) => {
      if (a.kind !== 'timeline') return { fraction: 0 }
      const ev = tlEvaluate(spec, a)
      return { fraction: ev.fraction, parts: ev.parts }
    },
  }
}

export { tlFormat as formatTimelineValue, tlFormatYear as formatTimelineYear, tlYearsBetween as timelineYearsBetween }
