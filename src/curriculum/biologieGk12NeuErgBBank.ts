/**
 * Werkzeugkasten für die GK12-Ergänzungen (Erg B / Erg B2): Aufgaben-Identitäten `bio:gk12:<ns>:<code>:<key>`.
 * `key` = Identität; Teil vor `~` = Fakt-Gruppe (contentIds), damit verwandte Aufgaben nicht in derselben Runde landen.
 */
import { bioFw, classifySlotsTask, clozeBlanksTask, matchTermsTask, mcTask, multiPickTask, shuffle, sortChronologyTask } from './biologieHelpers'
import { causeEffectTask, mixedVariants, textTask, valueTask } from './taskHelpers'
import { curveDrawTask, type CurveDrawTaskInput } from './curveDrawTaskHelpers'
import { sequenceTask, type SequenceTaskInput } from './sequenceTaskHelpers'
import type { Rng } from '../lib/rng'
import type { Task, Topic } from './types'

export type Gen = (rng: Rng) => Task

export const gen = (...g: Gen[]): Topic['generate'] => mixedVariants(...g)

export const samples = (f: (x: number) => number, x0: number, x1: number, n: number): Array<[number, number]> =>
  Array.from({ length: n + 1 }, (_, i) => {
    const x = x0 + ((x1 - x0) * i) / n
    return [x, Math.round(f(x) * 1000) / 1000] as [number, number]
  })

export function bank12(ns: string, code: string, quelle: string, url: string) {
  const id = (k: string) => `bio:gk12:${ns}:${code}:${k}`
  const fact = (k: string) => id(k.split('~')[0]!)
  const fw = (t: string) => bioFw(t, quelle, url)
  const ids = (k: string) => ({ dedupeKey: id(k), contentIds: [fact(k)] })
  const withIds = (t: Task, k: string): Task => ({ ...t, ...ids(k) })
  return {
    mc:
      (k: string, q: string, correct: string, wrong: string[], e: string, w: string): Gen =>
      (rng) =>
        mcTask(rng, { question: q, correct, wrong, explanation: e, fachwissen: fw(w), ...ids(k) }),
    multi:
      (k: string, q: string, correct: string[], wrong: string[], e: string, w: string): Gen =>
      (rng) =>
        multiPickTask(rng, { question: q, correct, wrong, explanation: e, fachwissen: fw(w), ...ids(k) }),
    match:
      (k: string, q: string, terms: string[], meanings: string[], distractor: string, e: string, w: string): Gen =>
      (rng) =>
        matchTermsTask(rng, {
          question: q,
          terms,
          meanings,
          distractor,
          solution: terms.map((t, i) => `${t} → ${meanings[i]}`).join('; '),
          explanation: e,
          fachwissen: fw(w),
          ...ids(k),
        }),
    classify:
      (k: string, q: string, slotLabels: string[], items: Array<[string, number]>, e: string, w: string): Gen =>
      (rng) =>
        withIds(
          classifySlotsTask(rng, {
            question: q,
            slotLabels,
            itemLabels: items.map((i) => i[0]),
            correctSlots: items.map((i) => i[1]),
            solution: items.map((i) => `${i[0]} → ${slotLabels[i[1]]}`).join('; '),
            explanation: e,
            fachwissen: fw(w),
          }),
          k,
        ),
    cause:
      (k: string, q: string, pairs: Array<[string, string]>, distractorEffects: string[], e: string, w: string): Gen =>
      (rng) => {
        const left = pairs.map((p, i) => ({ id: `c${i}`, label: p[0] }))
        const core = pairs.map((p, i) => ({ id: `e${i}`, label: p[1] }))
        const dis = distractorEffects.map((label, i) => ({ id: `x${i}`, label }))
        const links: Record<string, string> = {}
        pairs.forEach((_, i) => {
          links[`c${i}`] = `e${i}`
        })
        return causeEffectTask({
          question: q,
          left,
          right: shuffle(rng, [...core, ...dis]),
          correctLinks: links,
          solution: pairs.map((p) => `${p[0]} → ${p[1]}`).join('; '),
          explanation: e,
          fachwissen: fw(w),
          ...ids(k),
        })
      },
    sort:
      (k: string, q: string, labels: string[], e: string, w: string): Gen =>
      (rng) =>
        sortChronologyTask(rng, { question: q, labels, solution: labels.join(' → '), explanation: e, fachwissen: fw(w), ...ids(k) }),
    cloze:
      (k: string, q: string, template: string, accepted: string[][], e: string, w: string): Gen =>
      () =>
        clozeBlanksTask({
          question: q,
          template,
          accepted,
          solution: accepted.map((a) => a[0]).join(', '),
          explanation: e,
          fachwissen: fw(w),
          ...ids(k),
        }),
    curve:
      (k: string, w: string, input: Omit<CurveDrawTaskInput, 'dedupeKey'>): Gen =>
      () => ({ ...curveDrawTask({ ...input, dedupeKey: id(k) }), fachwissen: fw(w), contentIds: [fact(k)] }),
    seq:
      (k: string, w: string, input: Omit<SequenceTaskInput, 'dedupeKey'>): Gen =>
      () => ({ ...sequenceTask({ ...input, dedupeKey: id(k) }), fachwissen: fw(w), contentIds: [fact(k)] }),
    text:
      (k: string, q: string, accepted: string[], solution: string, e: string, w: string): Gen =>
      () =>
        textTask({ question: q, accepted, solution, explanation: e, fachwissen: fw(w), ...ids(k) }),
    calc:
      (k: string, q: string, value: number, unit: string, solution: string, e: string, w: string, eps?: number): Gen =>
      () =>
        ({
          ...valueTask({
            question: q,
            answerKind: Number.isInteger(value) ? 'integer' : 'decimal',
            value,
            unit,
            solution,
            explanation: e,
            fachwissen: fw(w),
            dedupeKey: id(k),
            ...(eps ? { eps } : {}),
          }),
          contentIds: [fact(k)],
        }) as Task,
  }
}
