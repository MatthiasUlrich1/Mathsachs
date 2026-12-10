/**
 * Physik-Ergaenzungspool, Gruppe OstMw (Gym ST Qualifikationsphase Mechanik, Wellen, Licht): gemeinsame Bausteine fuer die Themen-Dateien
 * (`physikErgOstMwPart1.ts` usw.). Nur Helfer, keine Aufgaben.
 * dedupeKey-Schema: `ph:erg:ostmw:<slug>:<fakt>` (Praefix `ph:erg:` ist Pflicht).
 */
import type { Rng } from '../lib/rng'
import { emptyCoordinateScene, type CoordinateScene } from '../lib/coordinateScene'
import type { EqOp, LinEq } from '../lib/equationSteps'
import {
  barChartTask,
  causeEffectTask,
  choicePickTask,
  clozeMultiTask,
  coordinateDrawTask,
  equationStepsTask,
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

/** Schluessel-Baukasten: `K(slug)(fakt)` ergibt `ph:erg:ostmw:atommodell:kern`. */
export const K =
  (slug: string) =>
  (fact: string): string =>
    `ph:erg:ostmw:${slug}:${fact}`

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
      eps: s.eps ?? (s.kind === 'decimal' ? Math.max(1e-6, Math.abs(s.value) * 0.005) : 1e-6),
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

// ─── Erweiterungen Ost10: Zeichnen im Koordinatensystem, Gleichungsumformung ───

export const seg = (id: string, x1: number, y1: number, x2: number, y2: number) => ({
  id,
  kind: 'segment' as const,
  x1,
  y1,
  x2,
  y2,
})

export const pt = (id: string, x: number, y: number) => ({ id, kind: 'point' as const, x, y })

export const sceneOf = (xMax: number, yMax: number, objects: CoordinateScene['objects']): CoordinateScene =>
  emptyCoordinateScene({ xRange: [0, xMax], yRange: [0, yMax], snap: 'integer', objects })

interface DrawSpec {
  key: string
  q: string
  xMax: number
  yMax: number
  objects: CoordinateScene['objects']
  tools?: Array<'select' | 'point' | 'segment' | 'ray' | 'line' | 'delete'>
  instruction: string
  visual?: string
  solution: string
  why: string
  fw: string
}

/** Strecken bzw. Punkte im Diagramm einzeichnen (Kurven als Streckenzug mit ganzzahligen Eckpunkten). */
export const draw =
  (s: DrawSpec) =>
  (): Task => ({
    ...coordinateDrawTask({
      question: s.q,
      solutionScene: sceneOf(s.xMax, s.yMax, s.objects),
      solution: s.solution,
      explanation: s.why,
      allowedTools: s.tools ?? ['select', 'segment', 'delete'],
      instruction: s.instruction,
      ...(s.visual ? { visualContent: s.visual } : {}),
      xRange: [0, s.xMax],
      yRange: [0, s.yMax],
      snap: 'integer',
    }),
    dedupeKey: s.key,
    fachwissen: { text: s.fw },
  })

interface EqSpec {
  key: string
  q: string
  start: LinEq
  buttons: EqOp[]
  ops: EqOp[]
  x: number
  why: string
  fw: string
  instruction?: string
}

/** Gleichung durch Aequivalenzumformungen loesen (x = Ergebnis). */
export const eqs =
  (s: EqSpec) =>
  (): Task => ({
    ...equationStepsTask({
      question: s.q,
      start: s.start,
      buttons: s.buttons,
      solutionOps: s.ops,
      solution: s.x,
      explanation: s.why,
      ...(s.instruction ? { instruction: s.instruction } : {}),
    }),
    dedupeKey: s.key,
    fachwissen: { text: s.fw },
  })
