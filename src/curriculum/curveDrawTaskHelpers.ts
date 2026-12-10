import type { Task, UserInput } from './types'
import {
  cdBuildSpec,
  cdEvaluate,
  cdValidateBackground,
  cdValidateSpec,
  type CdAxis,
  type CdBackground,
  type CdFeature,
  type CdPoint,
  type CdTolerance,
} from '../lib/curveDrawLogic'

export { cdSamplesFromFunction } from '../lib/curveDrawLogic'
export type { CdAxis, CdBackground, CdFeature, CdPoint, CdTolerance } from '../lib/curveDrawLogic'

export interface CurveDrawTaskInput {
  /** Do not give away the shape (say what is plotted, not how the graph looks). Screen-only hints belong in `instruction`. */
  question: string
  /** Axes with title, unit and ticks as the task shows them, e.g. `{ min: 0, max: 30, step: 5, label: 'Zeit t in min' }`. */
  xAxis: CdAxis
  yAxis: CdAxis
  /** x range the curve has to cover (default: the whole x axis). */
  domain?: [number, number]
  /**
   * Quantitative target `f(x)` as JSON: `{ type: 'samples', points: [[x, y], ...] }`, x strictly increasing over the domain,
   * linearly interpolated. Build the points from a JS function with `cdSamplesFromFunction(f, x0, x1, n)`.
   */
  target?: { type: 'samples'; points: CdPoint[] }
  /** Reference curve for qualitative tasks (answer key, feedback overlay, tests); it has to pass the features. Not needed with a `target`. */
  sample?: CdPoint[]
  /** Allowed deviation in y: `abs` (y-units) and/or `rel` (share of the y-axis range); the larger counts. Default `rel: 0.06`. */
  tolerance?: CdTolerance
  /** Horizontal tolerance as share of the domain width (default 0.02): a checkpoint passes if the curve is in the band within x ± this. */
  xTolerance?: number
  /** Number of evenly spaced checkpoints (default 12), only with a `target`. */
  checkpoints?: number
  /** Extra checkpoints at these x values (key points of the target, e.g. the start of a plateau). */
  keyXs?: number[]
  /** Share of the domain the curve has to cover (default 0.9). */
  coverage?: number
  /** Allowed step backwards in x as share of the domain width (default 0.02); more is rejected ("a graph is a function of x"). */
  backTolerance?: number
  /** Qualitative checks: monotonic, maximum / minimum near x, number of peaks, passes through a point, starts / ends at, approaches a value, flat. */
  features?: CdFeature[]
  /** Given background: grid is always shown; `curves` / `points` are help for the learner (never the solution). */
  background?: CdBackground
  /** Input styles offered (default both): 'draw' = freehand, 'points' = support points with a smooth spline. */
  modes?: Array<'draw' | 'points'>
  /** Optional figure (e.g. the table of measured values). */
  visualContent?: string
  solution: string
  explanation: string
  instruction?: string
  dedupeKey?: string
}

/**
 * The learner draws a graph y = f(x) into a coordinate system, freehand (pointer / pen / finger) or through support points
 * (tap to set, drag to move; a smooth monotone-preserving spline is drawn through them). Keyboard: arrow keys move a selected
 * support point, "Punkt hinzufügen" adds one.
 *
 * UserInput `{ kind: 'curveDraw', mode, curve, anchors? }`: `curve` is the drawn polyline in data coordinates; an empty curve is untouched
 * (and always fails). The start state is empty and never depends on the solution.
 *
 * Check (all must hold): (1) covers >= `coverage` of the domain, (2) function of x (no step backwards beyond `backTolerance`),
 * (3) with a `target`: at `checkpoints` evenly spaced x (plus `keyXs`) the drawn curve gets within the tolerance of the target
 * (searched within x ± xTolerance), (4) every feature passes. After checking the reference curve is overlaid and the places
 * outside the tolerance are marked.
 *
 * @example Abkühlkurve with plateau (quantitative + feature): wax cools from 80 °C, solidifies at 55 °C, cools on to 25 °C
 * ```ts
 * const cooling = (t: number) =>
 *   t < 6 ? 80 - (25 / 6) * t : t < 14 ? 55 - (1 / 8) * (t - 6) : 54 - (29 / 12) * (t - 14)
 * curveDrawTask({
 *   question: 'Flüssiges Wachs kühlt von 80 °C ab und erstarrt bei 55 °C. Zeichne die Abkühlkurve.',
 *   xAxis: { min: 0, max: 26, step: 2, label: 'Zeit t in min' },
 *   yAxis: { min: 20, max: 90, step: 10, label: 'Temperatur in °C' },
 *   target: { type: 'samples', points: cdSamplesFromFunction(cooling, 0, 26, 53) },
 *   keyXs: [6, 14],
 *   features: [{ type: 'monotonic', dir: 'decreasing', from: 0, to: 26 }, { type: 'flat', from: 7, to: 13, tol: 3 }],
 *   solution: 'Fallende Kurve mit Plateau bei etwa 55 °C zwischen 6 und 14 min.',
 *   explanation: 'Beim Erstarren bleibt die Temperatur gleich, weil die Energie für den Zustandswechsel abgegeben wird.',
 * })
 * ```
 * @example Resonanzkurve (qualitative: features only, with a sample curve for the answer key)
 * ```ts
 * curveDrawTask({
 *   question: 'Zeichne die Resonanzkurve eines Pendels, dessen Eigenfrequenz 50 Hz beträgt (Amplitude in Abhängigkeit von der Erregerfrequenz).',
 *   xAxis: { min: 0, max: 100, step: 10, label: 'Erregerfrequenz f in Hz' },
 *   yAxis: { min: 0, max: 10, step: 2, label: 'Amplitude in cm' },
 *   sample: cdSamplesFromFunction((f) => 0.5 + 9 / (1 + ((f - 50) / 9) ** 2), 0, 100, 51),
 *   features: [
 *     { type: 'extremaCount', kind: 'max', count: 1 },
 *     { type: 'maximum', x: 50, tol: 6 },
 *     { type: 'monotonic', dir: 'increasing', from: 0, to: 45 },
 *     { type: 'monotonic', dir: 'decreasing', from: 55, to: 100 },
 *   ],
 *   solution: 'Glockenförmige Kurve mit einem Maximum bei 50 Hz.',
 *   explanation: 'Bei Erregung mit der Eigenfrequenz schaukelt sich das System am stärksten auf (Resonanz).',
 * })
 * ```
 * @example s-t-Parabel (quantitative): freier Fall s = 5 m/s² · t²
 * ```ts
 * curveDrawTask({
 *   question: 'Ein Stein fällt aus der Ruhe. Zeichne das s-t-Diagramm (Fallstrecke s = 5 m/s² · t²).',
 *   xAxis: { min: 0, max: 4, step: 1, label: 'Zeit t in s' },
 *   yAxis: { min: 0, max: 80, step: 10, label: 'Strecke s in m' },
 *   target: { type: 'samples', points: cdSamplesFromFunction((t) => 5 * t * t, 0, 4, 33) },
 *   features: [{ type: 'passesThrough', x: 0, y: 0 }],
 *   solution: 'Parabel durch den Ursprung; bei 2 s sind es 20 m, bei 4 s 80 m.',
 *   explanation: 'Die Strecke wächst quadratisch mit der Zeit, die Kurve wird immer steiler.',
 * })
 * ```
 */
export const curveDrawTask = (input: CurveDrawTaskInput): Task => {
  const spec = cdBuildSpec(input)
  const sample: CdPoint[] = input.target ? input.target.points : (input.sample ?? [])
  if (!input.target && !input.sample) throw new Error('curveDrawTask: qualitative tasks need a `sample` curve')
  cdValidateSpec(spec, sample)
  cdValidateBackground(input.background, spec.x, spec.y)
  const modes = input.modes && input.modes.length > 0 ? [...new Set(input.modes)] : (['draw', 'points'] as const)
  const defaultDraw = modes.includes('draw')
  const defaultInstruction =
    modes.length === 2
      ? 'Zeichne die Kurve mit dem Finger, dem Stift oder der Maus (Zeichnen) oder setze Punkte, durch die eine glatte Kurve läuft (Punkte). Mit „Rückgängig“ nimmst du den letzten Schritt zurück.'
      : defaultDraw
        ? 'Zeichne die Kurve mit dem Finger, dem Stift oder der Maus. Mit „Rückgängig“ nimmst du den letzten Strich zurück.'
        : 'Setze Punkte, durch die eine glatte Kurve läuft. Ziehe einen Punkt, um ihn zu verschieben, oder wähle ihn aus und nutze die Pfeiltasten.'
  return {
    question: input.question,
    answerKind: 'text',
    solution: input.solution,
    explanation: input.explanation,
    ...(input.dedupeKey?.trim() ? { dedupeKey: input.dedupeKey.trim() } : {}),
    ...(input.visualContent?.trim() ? { visualContent: input.visualContent } : {}),
    sampleAnswer: { kind: 'curveDraw', mode: defaultDraw ? 'draw' : 'points', curve: sample.map((p) => [p[0], p[1]] as [number, number]) },
    interactive: {
      type: 'curveDraw',
      props: {
        xAxis: { ...spec.x },
        yAxis: { ...spec.y },
        ...(input.domain ? { domain: [...input.domain] } : {}),
        // Only the tolerance band (not the target) is needed on screen: for the marks after checking.
        ...(input.target ? { tolerance: { ...spec.tolerance }, xTolerance: spec.xTolerance } : {}),
        ...(input.background ? { background: input.background } : {}),
        ...(input.modes && input.modes.length > 0 ? { modes: [...modes] } : {}),
        // Needed on screen only for the feedback after checking (list of unmet requirements); never shown before.
        evalSpec: spec,
        instruction: input.instruction ?? defaultInstruction,
      },
    },
    check: (answer: UserInput) => answer.kind === 'curveDraw' && cdEvaluate(spec, answer.curve).ok,
  }
}
