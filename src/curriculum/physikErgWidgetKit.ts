/**
 * Physik-Ergaenzungspool: gemeinsame Huellen fuer die Widgets `stopwatchTask` (Zeit messen/ablesen) und
 * `curveDrawTask` (Kurve zeichnen). Haengt Fachwissen und dedupeKey an; Inhalte stehen in den Gruppen-Dateien.
 */
import { cdSamplesFromFunction, curveDrawTask, stopwatchTask } from './taskHelpers'
import type { CurveDrawTaskInput } from './curveDrawTaskHelpers'
import type { StopwatchTaskInput } from './measureTaskHelpers'
import type { Task } from './types'

export { cdSamplesFromFunction }

/** Stoppuhr-Aufgabe mit Fachwissen (nennt nie die Antwort). */
export const swVariant =
  (spec: StopwatchTaskInput & { key: string; fw: string }) =>
  (): Task => {
    const { key, fw, ...rest } = spec
    return { ...stopwatchTask({ ...rest, dedupeKey: key }), fachwissen: { text: fw } }
  }

/** Kurvenzeichnen-Aufgabe mit Fachwissen (nennt nie die Antwort). */
export const cdVariant =
  (spec: CurveDrawTaskInput & { key: string; fw: string }) =>
  (): Task => {
    const { key, fw, ...rest } = spec
    return { ...curveDrawTask({ ...rest, dedupeKey: key }), fachwissen: { text: fw } }
  }
