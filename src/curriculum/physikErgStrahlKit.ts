/**
 * Physik-Ergaenzungspool, Gruppe Strahlung: gemeinsame Bausteine fuer die Themen-Dateien
 * (`physikErgStrahlPart1.ts`, `physikErgStrahlPart2.ts`). Nur Helfer, keine Aufgaben.
 * dedupeKey-Schema: `ph:erg:strahl:<slug>:<fakt>` (Praefix `ph:erg:` ist Pflicht).
 */
import type { Rng } from '../lib/rng'
import {
  barChartTask,
  causeEffectTask,
  choicePickTask,
  clozeMultiTask,
  coordinateClickTask,
  dragDropSlotsTask,
  dragDropSortTask,
  multiSelectTask,
  numberLineMultiTask,
  pairMatchTask,
  paramSliderTask,
  valueTask,
} from './taskHelpers'
import type { Task, Topic } from './types'

export const shuffled = <T>(rng: Rng, items: readonly T[]): T[] => {
  const out = [...items]
  for (let i = out.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1))
    ;[out[i], out[j]] = [out[j]!, out[i]!]
  }
  return out
}

/** Dezimalkomma fuer Loesungstexte. */
export const de = (n: number): string => String(n).replace('.', ',')

/** Schluessel-Baukasten: `K('atommodell')('saite')` ergibt `ph:erg:strahl:atommodell:kern`. */
export const K =
  (slug: string) =>
  (fact: string): string =>
    `ph:erg:strahl:${slug}:${fact}`

interface McSpec {
  key: string
  q: string
  right: string
  wrong: string[]
  why: string
  fw: string
}

/** Einfachauswahl; Antwortreihenfolge wird je Seed gemischt. */
export const mc =
  (s: McSpec) =>
  (rng: Rng): Task =>
    choicePickTask({
      question: s.q,
      choices: shuffled(rng, [s.right, ...s.wrong]),
      correct: s.right,
      solution: s.right,
      explanation: s.why,
      fachwissen: { text: s.fw },
      dedupeKey: s.key,
      instruction: 'Wähle die zutreffende Aussage:',
    })

interface MsSpec {
  key: string
  q: string
  right: string[]
  wrong: string[]
  why: string
  fw: string
}

export const ms =
  (s: MsSpec) =>
  (): Task =>
    multiSelectTask({
      question: s.q,
      choices: [...s.right, ...s.wrong],
      correct: s.right,
      solution: s.right.join('; '),
      explanation: s.why,
      fachwissen: { text: s.fw },
      dedupeKey: s.key,
      instruction: 'Tippe alle zutreffenden Aussagen an:',
    })

interface PairSpec {
  key: string
  q: string
  pairs: Array<[string, string]>
  why: string
  fw: string
  leftTitle?: string
  rightTitle?: string
}

const pairParts = (s: PairSpec, rng: Rng) => {
  const left = s.pairs.map(([l], i) => ({ id: `l${i}`, label: l }))
  const rightAll = s.pairs.map(([, r], i) => ({ id: `r${i}`, label: r }))
  const correctLinks: Record<string, string> = {}
  s.pairs.forEach((_, i) => {
    correctLinks[`l${i}`] = `r${i}`
  })
  return {
    left,
    right: shuffled(rng, rightAll),
    correctLinks,
    solution: s.pairs.map(([l, r]) => `${l} → ${r}`).join('; '),
  }
}

/** Zuordnung (pairMatch); die rechte Spalte wird je Seed gemischt. */
export const pm =
  (s: PairSpec) =>
  (rng: Rng): Task =>
    pairMatchTask({
      question: s.q,
      ...pairParts(s, rng),
      explanation: s.why,
      fachwissen: { text: s.fw },
      dedupeKey: s.key,
      instruction: 'Tippe links einen Begriff, dann rechts die passende Zuordnung.',
      ...(s.leftTitle ? { leftTitle: s.leftTitle } : {}),
      ...(s.rightTitle ? { rightTitle: s.rightTitle } : {}),
    })

/** Ursache-Wirkung-Zuordnung; links Ursache, rechts Wirkung. */
export const ce =
  (s: PairSpec) =>
  (rng: Rng): Task =>
    causeEffectTask({
      question: s.q,
      ...pairParts(s, rng),
      explanation: s.why,
      fachwissen: { text: s.fw },
      dedupeKey: s.key,
      ...(s.leftTitle ? { leftTitle: s.leftTitle } : {}),
      ...(s.rightTitle ? { rightTitle: s.rightTitle } : {}),
    })

interface ValSpec {
  key: string
  q: string
  value: number
  unit: string
  kind: 'integer' | 'decimal'
  why: string
  fw: string
  eps?: number
}

export const val =
  (s: ValSpec) =>
  (): Task =>
    valueTask({
      question: s.q,
      answerKind: s.kind,
      unit: s.unit,
      value: s.value,
      solution: `${de(s.value)} ${s.unit}`.trim(),
      explanation: s.why,
      fachwissen: { text: s.fw },
      dedupeKey: s.key,
      eps: s.eps ?? 1e-6,
    })

interface SortSpec {
  key: string
  q: string
  /** Bereits in der richtigen Reihenfolge; die Anzeige wird gemischt. */
  inOrder: string[]
  why: string
  fw: string
}

export const srt =
  (s: SortSpec) =>
  (rng: Rng): Task =>
    dragDropSortTask({
      question: s.q,
      items: s.inOrder.map((label, i) => ({ label, value: i })),
      correctOrder: s.inOrder.map((_, i) => i),
      solution: s.inOrder.join(' → '),
      explanation: s.why,
      fachwissen: { text: s.fw },
      dedupeKey: s.key,
      rng,
    })

interface ClozeSpec {
  key: string
  q: string
  /** Segmente um die Luecken (Anzahl Luecken + 1). */
  segments: string[]
  accepted: string[][]
  solution: string
  why: string
  fw: string
}

export const cloze =
  (s: ClozeSpec) =>
  (): Task =>
    clozeMultiTask({
      question: s.q,
      segments: s.segments,
      accepted: s.accepted,
      solution: s.solution,
      explanation: s.why,
      fachwissen: { text: s.fw },
      dedupeKey: s.key,
    })

interface ClickSpec {
  key: string
  q: string
  points: Array<{ x: number; y: number }>
  markers?: Array<{ x: number; y: number; label?: string }>
  xRange: [number, number]
  yRange: [number, number]
  cell?: number
  instruction?: string
  solution: string
  why: string
  fw: string
}

/** Punkte im Diagramm antippen (Schwingungsbild, Kurven, Weg-Zeit). */
export const click =
  (s: ClickSpec) =>
  (): Task =>
    coordinateClickTask({
      question: s.q,
      x: s.points[0]!.x,
      y: s.points[0]!.y,
      ...(s.points.length > 1 ? { points: s.points } : {}),
      xRange: s.xRange,
      yRange: s.yRange,
      cellSize: s.cell ?? 28,
      ...(s.markers ? { markers: s.markers } : {}),
      ...(s.instruction ? { instruction: s.instruction } : {}),
      solution: s.solution,
      explanation: s.why,
      fachwissen: { text: s.fw },
      dedupeKey: s.key,
    })

interface NlSpec {
  key: string
  q: string
  min: number
  max: number
  step: number
  snap: number
  tolerance: number
  labelEvery?: number
  items: Array<{ id: string; label: string; value: number }>
  instruction: string
  solution: string
  why: string
  fw: string
}

/** Zahlengerade mit mehreren Marken; Fachwissen wird nachtraeglich angehaengt. */
export const nl =
  (s: NlSpec) =>
  (): Task => ({
    ...numberLineMultiTask({
      question: s.q,
      min: s.min,
      max: s.max,
      step: s.step,
      snap: s.snap,
      tolerance: s.tolerance,
      ...(s.labelEvery ? { labelEvery: s.labelEvery } : {}),
      items: s.items,
      solution: s.solution,
      explanation: s.why,
      instruction: s.instruction,
      dedupeKey: s.key,
    }),
    fachwissen: { text: s.fw },
  })

interface SliderSpec {
  key: string
  q: string
  label: string
  min: number
  max: number
  step: number
  start: number
  correct: number
  instruction: string
  solution: string
  why: string
  fw: string
}

/** Ein Schieberegler (z. B. Erregerfrequenz); Fachwissen und Schluessel werden angehaengt. */
export const slider =
  (s: SliderSpec) =>
  (): Task => ({
    ...paramSliderTask({
      question: s.q,
      params: [{ id: 'p', label: s.label, min: s.min, max: s.max, step: s.step, start: s.start }],
      correct: { p: s.correct },
      solution: s.solution,
      explanation: s.why,
      instruction: s.instruction,
    }),
    dedupeKey: s.key,
    fachwissen: { text: s.fw },
  })

/** Szenario-Gruppen: Aufgaben derselben Gruppe teilen eine Content-Identitaet (hoechstens eine pro Runde). */
export const withScenarioGroups =
  (groups: Record<string, string>, gen: Topic['generate']): Topic['generate'] =>
  (rng) => {
    const task = gen(rng)
    const group = task.dedupeKey ? groups[task.dedupeKey] : undefined
    return group ? { ...task, contentIds: [...(task.contentIds ?? []), group] } : task
  }

interface SlotsSpec {
  key: string
  q: string
  /** Chips (inkl. Ablenker); die Anzeige wird gemischt. */
  items: string[]
  /** Index des richtigen Chips je Luecke. */
  correctSlots: number[]
  slotLabels: string[]
  solution: string
  why: string
  fw: string
  instruction?: string
}

/** Chips in Luecken ziehen (z. B. Zerfallsgleichung); Schluessel wird angehaengt. */
export const slots =
  (s: SlotsSpec) =>
  (rng: Rng): Task => ({
    ...dragDropSlotsTask({
      question: s.q,
      items: s.items.map((label, i) => ({ label, value: i })),
      correctSlots: s.correctSlots,
      slotLabels: s.slotLabels,
      solution: s.solution,
      explanation: s.why,
      fachwissen: { text: s.fw },
      ...(s.instruction ? { instruction: s.instruction } : {}),
      rng,
    }),
    dedupeKey: s.key,
  })

interface BarSpec {
  key: string
  q: string
  categories: string[]
  data: number[]
  yMax: number
  step: number
  yLabel?: string
  visual: string
  why: string
  fw: string
  solution: string
}

/** Balkendiagramm aufbauen; Daten stehen in `visual` (Tabelle). */
export const bar =
  (s: BarSpec) =>
  (): Task => ({
    ...barChartTask({
      question: s.q,
      categories: s.categories,
      data: s.data,
      yMax: s.yMax,
      step: s.step,
      ...(s.yLabel ? { yLabel: s.yLabel } : {}),
      visualContent: s.visual,
      solution: s.solution,
      explanation: s.why,
      dedupeKey: s.key,
    }),
    fachwissen: { text: s.fw },
  })
