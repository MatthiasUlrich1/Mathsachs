import type { Task, UserInput } from './types'
import {
  micBlurFn,
  micBuildSpec,
  micEmptyInput,
  micEvaluate,
  micNormalize,
  type MicBuildInput,
  type MicInput,
  type MicSpec,
} from '../lib/microscopeLogic'

export type { MicAsk as MicroscopeAsk, MicMode as MicroscopeMode } from '../lib/microscopeLogic'
export type { MicPartId as MicroscopePartId, MicSpecimen as MicroscopeSpecimen } from '../lib/microscopeLogic'

export interface MicroscopeTaskInput extends MicBuildInput {
  /** What is asked, without naming the result (no names of the parts, no sharp position). */
  question: string
  solution: string
  explanation: string
  /** Replaces the default instruction. */
  instruction?: string
  /** Optional figure. */
  visualContent?: string
  dedupeKey?: string
}

const defaultInstruction = (spec: MicSpec): string => {
  if (spec.mode === 'parts') {
    return 'Tippe eine Nummer an der Zeichnung (oder in der Liste) und dann den passenden Namen, oder erst den Namen und dann die Nummer. Ein angetippter Name wandert dabei von seinem alten Platz weg.'
  }
  if (spec.mode === 'magnify') {
    return spec.ask === 'compute'
      ? 'Berechne die Gesamtvergrößerung aus Okular und Objektiv und trage sie ein.'
      : 'Stelle Okular und Objektiv (Revolver drehen) so ein, dass die gesuchte Gesamtvergrößerung erreicht wird.'
  }
  return 'Stelle das Bild mit dem Grob- und dem Feintrieb scharf. Nähere dich zuerst mit dem Grobtrieb und stelle bei starker Vergrößerung nur mit dem Feintrieb nach.'
}

const answerOf = (spec: MicSpec): MicInput => {
  const base = micEmptyInput()
  if (spec.mode === 'parts') return { ...base, parts: Object.fromEntries(spec.partIds.map((id) => [id, id])) }
  if (spec.mode === 'magnify') {
    if (spec.ask === 'compute') return { ...base, total: String(spec.eyepiece! * spec.objective!) }
    const [e, o] = spec.combos[0]!
    return { ...base, eyepiece: spec.eyepieces.length > 1 ? e : null, objective: o }
  }
  return { ...base, coarse: Math.round(spec.focusAt / 5) * 5, fine: spec.focusAt - Math.round(spec.focusAt / 5) * 5 }
}

/**
 * Schematic light microscope (Mikroskop), three modes. The drawing is the widget's own SVG, no external image.
 *
 * - `mode: 'parts'` (default): label the parts. `parts` = the asked parts (default all ten: okular, tubus, revolver, objektiv, tisch,
 *   blende, licht, stativ, feintrieb, grobtrieb; at least 3), `extraNames` = up to 3 wrong names as additional chips. The learner taps a
 *   numbered marker (or list row) and a name chip, in either order. Check: every asked part has its own name; grade = correct / asked.
 * - `mode: 'magnify'`: `ask: 'choose'` (default; `target`, `eyepieces` default [10], `objectives` default [4, 10, 40]): pick eyepiece and
 *   objective so that the product equals the target (any combination with this product counts; the builder throws when the target is
 *   not reachable or everything reaches it). `ask: 'compute'` (`eyepiece`, `objective` are shown): type the total magnification
 *   ("400", "400-fach", "400×" and "1.000" are accepted). The product is shown only after checking.
 * - `mode: 'focus'`: `specimen` ('zwiebel' | 'elodea' | 'wangenzellen'), `objective` (default 10), `eyepiece` (caption, default 10) and
 *   `focusAt` (stage distance 10..100 of the sharp picture). Coarse knob 0..100 (steps of 5), fine knob -10..10; D = coarse + fine; sharp when
 *   |D - focusAt| <= 30/objective (rounded, 1..8: 4x = 8, 10x = 3, 40x = 1). The builder throws when the start view (0 / 0) is almost
 *   sharp or when at strong magnification (window < 2.5) the coarse knob alone would hit the window.
 * - The order of operating steps (lowest objective first, coarse before fine) is a chronology: use `sortChronologyTask`, not this widget.
 *
 * UserInput `{ kind: 'microscope', parts: { [partId]: chipId }, eyepiece, objective, total, coarse, fine }`; all empty / null = untouched.
 * The start state never depends on the solution (no part labelled, no lens engaged, knobs at 0 / 0). The names next to the numbers, the
 * product and the sharp position appear only after checking (`disabled && showSolution`).
 *
 * @example Bauteile benennen (nur sieben Teile, ein falscher Name als Ablenker)
 * ```ts
 * microscopeTask({
 *   question: 'Beschrifte die nummerierten Teile des Lichtmikroskops.',
 *   parts: ['okular', 'tubus', 'revolver', 'objektiv', 'tisch', 'licht', 'grobtrieb'],
 *   extraNames: ['Kondensor'],
 *   solution: '1 Okular, 2 Tubus, 3 Objektivrevolver, 4 Objektiv, 5 Objekttisch, 6 Lichtquelle, 7 Grobtrieb',
 *   explanation: 'Das Okular sitzt oben, der Revolver trägt die Objektive, die Probe liegt auf dem Objekttisch.',
 * })
 * ```
 * @example Gesamtvergrößerung einstellen (Okular 10x, Objektive 4x/10x/40x)
 * ```ts
 * microscopeTask({
 *   question: 'Stelle eine 400-fache Gesamtvergrößerung ein.',
 *   mode: 'magnify', target: 400,
 *   solution: 'Okular 10x mit Objektiv 40x', explanation: 'Gesamtvergrößerung = Okular × Objektiv = 10 × 40 = 400.',
 * })
 * ```
 * @example Gesamtvergrößerung berechnen
 * ```ts
 * microscopeTask({ question: 'Wie stark vergrößert dieses Mikroskop?', mode: 'magnify', ask: 'compute', eyepiece: 10, objective: 40,
 *   solution: '400-fach', explanation: '10 × 40 = 400.' })
 * ```
 * @example Scharfstellen (Zwiebelhaut bei 40x: nur mit dem Feintrieb zu treffen, 52 liegt nicht nahe einem Vielfachen von 5)
 * ```ts
 * microscopeTask({ question: 'Stelle das Zwiebelpräparat scharf.', mode: 'focus', specimen: 'zwiebel', objective: 40, focusAt: 52,
 *   solution: 'Grobtrieb 50, Feintrieb +2', explanation: 'Bei starker Vergrößerung ist der scharfe Bereich schmal: fein nachstellen.' })
 * ```
 */
export const microscopeTask = (input: MicroscopeTaskInput): Task => {
  const spec = micBuildSpec(input)
  const answer = answerOf(spec)
  const blurFor = spec.mode === 'focus' ? micBlurFn(spec) : undefined
  return {
    question: input.question,
    answerKind: 'text',
    solution: input.solution,
    explanation: input.explanation,
    ...(input.dedupeKey?.trim() ? { dedupeKey: input.dedupeKey.trim() } : {}),
    ...(input.visualContent?.trim() ? { visualContent: input.visualContent } : {}),
    sampleAnswer: { kind: 'microscope', ...answer },
    interactive: {
      type: 'microscope',
      props: {
        mode: spec.mode,
        ask: spec.ask,
        partIds: spec.partIds,
        chips: spec.chips,
        eyepieces: spec.eyepieces,
        objectives: spec.objectives,
        ...(spec.target !== null ? { target: spec.target } : {}),
        ...(spec.mode === 'magnify' && spec.ask === 'compute' ? { eyepiece: spec.eyepiece, objective: spec.objective } : {}),
        ...(spec.mode === 'focus' ? { eyepiece: spec.eyepiece, objective: spec.objective, specimen: spec.specimen, blurFor } : {}),
        // The sharp position stays out of the props (blurFor is a closure); the full spec is handed to the widget only after checking.
        evalSpec: spec,
        instruction: input.instruction ?? defaultInstruction(spec),
      },
    },
    check: (a: UserInput) => a.kind === 'microscope' && micEvaluate(spec, micNormalize(a)).ok,
    grade: (a: UserInput) => {
      if (a.kind !== 'microscope') return { fraction: 0 }
      const ev = micEvaluate(spec, micNormalize(a))
      return { fraction: ev.fraction, parts: ev.parts }
    },
  }
}

export { micEmptyInput as microscopeEmptyInput }
export type MicroscopeBuildInput = MicBuildInput
