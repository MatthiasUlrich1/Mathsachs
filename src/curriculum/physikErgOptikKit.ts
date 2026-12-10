/**
 * Physik-Ergaenzungspool, Gruppe Optik: gemeinsame Verpackung (Helfer ohne Inhalte).
 * Die Aufgaben selbst stehen handgeschrieben in physikErgOptikPart1..4.ts.
 * Jede Aufgabe: eigener dedupeKey `ph:erg:optik:<slug>:<fakt>`, aufgabenspezifisches Fachwissen.
 */
import type { Rng } from '../lib/rng'
import {
  angleProtractorTask,
  barChartTask,
  causeEffectTask,
  choicePickTask,
  clozeMultiTask,
  coordinateClickTask,
  dragDropSortTask,
  mixedVariants,
  multiSelectTask,
  numberLineMultiTask,
  pairMatchTask,
  paramSliderTask,
  rayDiagramTask,
  rulerMeasureTask,
  textTask,
  valueTask,
} from './taskHelpers'
import type { BarChartTaskInput, NumberLineMultiTaskInput } from './taskHelpers'
import type { RayDiagramTaskInput } from './measureTaskHelpers'
import type { Task, Topic } from './types'

const shuffled = <T>(rng: Rng, items: readonly T[]): T[] => {
  const out = [...items]
  for (let i = out.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1))
    ;[out[i], out[j]] = [out[j]!, out[i]!]
  }
  return out
}

const de = (n: number): string => String(n).replace('.', ',')

type Gen = (rng: Rng) => Task

const withFw = (t: Task, text: string): Task => ({ ...t, fachwissen: { text } })

/** Bindet alle Helfer an einen Themen-Slug (dedupeKey-Praefix `ph:erg:optik:<slug>:`). */
export const optikKit = (slug: string) => {
  const key = (fact: string) => `ph:erg:optik:${slug}:${fact}`

  const mc =
    (f: string, q: string, right: string, wrong: string[], why: string, fw: string): Gen =>
    (rng) =>
      choicePickTask({
        question: q,
        choices: shuffled(rng, [right, ...wrong]),
        correct: right,
        solution: right,
        explanation: why,
        fachwissen: { text: fw },
        dedupeKey: key(f),
        instruction: 'Wähle die zutreffende Antwort:',
      })

  const ms =
    (f: string, q: string, right: string[], wrong: string[], why: string, fw: string): Gen =>
    () =>
      multiSelectTask({
        question: q,
        choices: [...right, ...wrong],
        correct: right,
        solution: right.join('; '),
        explanation: why,
        fachwissen: { text: fw },
        dedupeKey: key(f),
        instruction: 'Tippe alle zutreffenden Aussagen an:',
      })

  const pm =
    (f: string, q: string, pairs: Array<[string, string]>, why: string, fw: string, cause?: [string, string]): Gen =>
    (rng) => {
      const left = pairs.map(([l], i) => ({ id: `l${i}`, label: l }))
      const rightAll = pairs.map(([, r], i) => ({ id: `r${i}`, label: r }))
      const correctLinks: Record<string, string> = {}
      pairs.forEach((_, i) => {
        correctLinks[`l${i}`] = `r${i}`
      })
      const base = {
        question: q,
        left,
        right: shuffled(rng, rightAll),
        correctLinks,
        solution: pairs.map(([l, r]) => `${l} → ${r}`).join('; '),
        explanation: why,
        fachwissen: { text: fw },
        dedupeKey: key(f),
      }
      return cause
        ? causeEffectTask({ ...base, leftTitle: cause[0], rightTitle: cause[1] })
        : pairMatchTask({ ...base, instruction: 'Tippe links einen Begriff, dann rechts die passende Zuordnung.' })
    }

  const val =
    (f: string, q: string, value: number, unit: string, kind: 'integer' | 'decimal', why: string, fw: string, eps = 1e-6): Gen =>
    () =>
      valueTask({
        question: q,
        answerKind: kind,
        unit,
        value,
        solution: `${de(value)} ${unit}`.trim(),
        explanation: why,
        fachwissen: { text: fw },
        dedupeKey: key(f),
        eps,
      })

  /** Echte Reihenfolge (Ablauf, Groesse, Zeit); Anzeige wird gemischt. */
  const srt =
    (f: string, q: string, inOrder: string[], why: string, fw: string): Gen =>
    () =>
      dragDropSortTask({
        question: q,
        items: inOrder.map((label, i) => ({ label, value: i })),
        correctOrder: inOrder.map((_, i) => i),
        solution: inOrder.join(' → '),
        explanation: why,
        fachwissen: { text: fw },
        dedupeKey: key(f),
      })

  const txt =
    (f: string, q: string, accepted: string[], why: string, fw: string): Gen =>
    () =>
      textTask({
        question: q,
        accepted,
        solution: accepted[0]!,
        explanation: why,
        fachwissen: { text: fw },
        dedupeKey: key(f),
      })

  const cl =
    (f: string, q: string, segments: string[], accepted: string[][], why: string, fw: string): Gen =>
    () => {
      const solution = segments.map((s, i) => (i < accepted.length ? `${s}${accepted[i]![0]}` : s)).join('')
      return clozeMultiTask({
        question: q,
        segments,
        accepted,
        solution,
        explanation: why,
        fachwissen: { text: fw },
        dedupeKey: key(f),
      })
    }

  const nlm =
    (f: string, input: Omit<NumberLineMultiTaskInput, 'dedupeKey'>, fw: string): Gen =>
    () =>
      withFw(numberLineMultiTask({ ...input, dedupeKey: key(f) }), fw)

  const bar =
    (f: string, input: Omit<BarChartTaskInput, 'dedupeKey'>, fw: string): Gen =>
    () =>
      withFw(barChartTask({ ...input, dedupeKey: key(f) }), fw)

  const ray =
    (f: string, input: Omit<RayDiagramTaskInput, 'dedupeKey'>, fw: string): Gen =>
    () =>
      withFw(rayDiagramTask({ ...input, dedupeKey: key(f) }), fw)

  const prot =
    (f: string, q: string, mode: 'measure' | 'draw', angle: number, startAngle: number, why: string, fw: string, solution: string): Gen =>
    () =>
      withFw(
        angleProtractorTask({ question: q, mode, angle, startAngle, tolerance: 2, solution, explanation: why, dedupeKey: key(f) }),
        fw,
      )

  const click =
    (f: string, input: Parameters<typeof coordinateClickTask>[0], fw: string): Gen =>
    () =>
      coordinateClickTask({ ...input, dedupeKey: key(f), fachwissen: { text: fw } })

  /** Szenario-Gruppen (Regel 0c): Aufgaben mit gleichem Szenario teilen eine contentId (hoechstens eine je Runde). */
  const finish = (groups: Record<string, string>, ...gens: Gen[]): Topic['generate'] => {
    const full: Record<string, string> = {}
    for (const [fact, group] of Object.entries(groups)) full[key(fact)] = `ph:erg:optik:${slug}:szenario-${group}`
    const mixed = mixedVariants(...gens)
    return (rng) => {
      const task = mixed(rng)
      const group = task.dedupeKey ? full[task.dedupeKey] : undefined
      return group ? { ...task, contentIds: [...(task.contentIds ?? []), group] } : task
    }
  }

  const slider =
    (f: string, q: string, label: string, min: number, max: number, step: number, correct: number, solution: string, why: string, fw: string): Gen =>
    () => ({
      ...withFw(
        paramSliderTask({
          question: q,
          params: [{ id: 'w', label, min, max, step, start: min }],
          correct: { w: correct },
          solution,
          explanation: why,
        }),
        fw,
      ),
      dedupeKey: key(f),
    })

  const ruler =
    (f: string, q: string, lengthCm: number, solution: string, why: string, fw: string): Gen =>
    () =>
      withFw(rulerMeasureTask({ question: q, mode: 'measure', lengthCm, solution, explanation: why, dedupeKey: key(f) }), fw)

  return { key, slider, ruler, mc, ms, pm, val, srt, txt, cl, nlm, bar, ray, prot, click, finish }
}
