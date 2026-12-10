/**
 * Werkzeugkasten der Ergaenzungsgruppe Energie (nur Verpackung, keine Inhalte).
 * Jede Aufgabe bekommt dedupeKey `ph:erg:energie:<slug>:<fakt>` und aufgabenspezifisches Fachwissen.
 */
import type { Rng } from '../lib/rng'
import { emptyCoordinateScene, type CoordinateScene } from '../lib/coordinateScene'
import { classifySlotsTask } from './biologieHelpers'
import {
  barChartTask,
  causeEffectTask,
  choicePickTask,
  clozeMultiTask,
  coordinateClickTask,
  coordinateDrawTask,
  dragDropSlotsTask,
  dragDropSortTask,
  mixedVariants,
  multiSelectTask,
  numberLineMultiTask,
  pairMatchTask,
  valueTask,
} from './taskHelpers'
import type { Task, Topic } from './types'

export const fmt = (v: number): string => v.toLocaleString('de-DE', { maximumFractionDigits: 6 }).replace(/\./g, ' ')

export const shuffled = <T>(rng: Rng, list: readonly T[]): T[] => {
  const out = [...list]
  for (let i = out.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1))
    ;[out[i], out[j]] = [out[j]!, out[i]!]
  }
  return out
}

export const seg = (id: string, x1: number, y1: number, x2: number, y2: number) => ({
  id,
  kind: 'segment' as const,
  x1,
  y1,
  x2,
  y2,
})

export const sceneOf = (xMax: number, yMax: number, objects: CoordinateScene['objects']): CoordinateScene =>
  emptyCoordinateScene({ xRange: [0, xMax], yRange: [0, yMax], snap: 'integer', objects })

export interface McOpts {
  k: string
  q: string
  correct: string
  wrong: string[]
  expl: string
  fw: string
  instr?: string
}
export interface MsOpts {
  k: string
  q: string
  correct: string[]
  wrong: string[]
  sol: string
  expl: string
  fw: string
}
export interface PairOpts {
  k: string
  q: string
  /** left[i] gehoert zu right[i]. */
  left: string[]
  right: string[]
  expl: string
  fw: string
  instr?: string
  cause?: [string, string]
}
export interface ValOpts {
  k: string
  q: string
  v: number
  unit?: string
  dec?: boolean
  eps?: number
  sol?: string
  expl: string
  fw: string
}
export interface SortOpts {
  k: string
  q: string
  /** Labels in der richtigen Reihenfolge. */
  items: string[]
  sol?: string
  expl: string
  fw: string
}
export interface SlotsOpts {
  k: string
  q: string
  chips: string[]
  /** Index des Chips je Platz. */
  correct: number[]
  sol: string
  expl: string
  fw: string
  mode?: 'strict' | 'commutativeFactors' | 'anyOrder' | 'endsSwap'
  slotLabels?: string[]
}
export interface ClozeOpts {
  k: string
  q: string
  segments: string[]
  accepted: string[][]
  sol: string
  expl: string
  fw: string
  placeholders?: string[]
}
export interface ClassifyOpts {
  k: string
  q: string
  slotLabels: string[]
  itemLabels: string[]
  correctSlots: number[]
  sol: string
  expl: string
  fw: string
}
export interface BarOpts {
  k: string
  q: string
  categories: string[]
  data: number[]
  yMax: number
  step: number
  yLabel: string
  sol: string
  expl: string
  fw: string
  visual?: string
}
export interface LineOpts {
  k: string
  q: string
  xMax: number
  yMax: number
  segs: Array<[number, number, number, number]>
  sol: string
  expl: string
  fw: string
  instr?: string
}
export interface ClickOpts {
  k: string
  q: string
  x: number
  y: number
  xMax: number
  yMax: number
  markers?: Array<{ x: number; y: number; label?: string }>
  expl: string
  fw: string
}
export interface NumLineOpts {
  k: string
  q: string
  min: number
  max: number
  step: number
  snap?: number
  tol?: number
  labelEvery?: number
  items: Array<{ id: string; label: string; value: number }>
  sol: string
  expl: string
  fw: string
}

export function ergKit(slug: string) {
  const dk = (fakt: string): string => `ph:erg:energie:${slug}:${fakt}`
  const tag = (t: Task, k: string, fw: string): Task => ({ ...t, dedupeKey: dk(k), fachwissen: { text: fw } })

  const mc = (rng: Rng, o: McOpts): Task =>
    choicePickTask({
      question: o.q,
      choices: shuffled(rng, [o.correct, ...o.wrong]),
      correct: o.correct,
      solution: o.correct,
      explanation: o.expl,
      instruction: o.instr ?? 'Wähle die richtige Antwort:',
      fachwissen: { text: o.fw },
      dedupeKey: dk(o.k),
    })

  const ms = (o: MsOpts): Task =>
    multiSelectTask({
      question: o.q,
      choices: [...o.correct, ...o.wrong],
      correct: o.correct,
      solution: o.sol,
      explanation: o.expl,
      instruction: 'Tippe alle richtigen Aussagen an:',
      fachwissen: { text: o.fw },
      dedupeKey: dk(o.k),
    })

  const pairs = (rng: Rng, o: PairOpts): Task => {
    const left = o.left.map((label, i) => ({ id: `l${i}`, label }))
    const rightAll = o.right.map((label, i) => ({ id: `r${i}`, label }))
    const correctLinks: Record<string, string> = {}
    left.forEach((l, i) => {
      correctLinks[l.id] = `r${i}`
    })
    const base = {
      question: o.q,
      left,
      right: shuffled(rng, rightAll),
      correctLinks,
      solution: o.left.map((l, i) => `${l} → ${o.right[i]}`).join('; '),
      explanation: o.expl,
      fachwissen: { text: o.fw },
      dedupeKey: dk(o.k),
      ...(o.instr ? { instruction: o.instr } : {}),
    }
    return o.cause
      ? causeEffectTask({ ...base, leftTitle: o.cause[0], rightTitle: o.cause[1] })
      : pairMatchTask(base)
  }

  const val = (o: ValOpts): Task =>
    valueTask({
      question: o.q,
      answerKind: o.dec ? 'decimal' : 'integer',
      ...(o.unit ? { unit: o.unit } : {}),
      value: o.v,
      ...(o.dec ? { eps: o.eps ?? 1e-6 } : {}),
      solution: o.sol ?? `${fmt(o.v)}${o.unit ? ' ' + o.unit : ''}`,
      explanation: o.expl,
      fachwissen: { text: o.fw },
      dedupeKey: dk(o.k),
    })

  const sort = (rng: Rng, o: SortOpts): Task =>
    dragDropSortTask({
      question: o.q,
      items: o.items.map((label, value) => ({ label, value })),
      correctOrder: o.items.map((_, i) => i),
      solution: o.sol ?? o.items.join(' < '),
      explanation: o.expl,
      fachwissen: { text: o.fw },
      dedupeKey: dk(o.k),
      rng,
    })

  const slots = (o: SlotsOpts): Task =>
    tag(
      dragDropSlotsTask({
        question: o.q,
        items: o.chips.map((label, value) => ({ label, value })),
        correctSlots: o.correct,
        solution: o.sol,
        explanation: o.expl,
        ...(o.mode ? { checkMode: o.mode } : {}),
        ...(o.slotLabels ? { slotLabels: o.slotLabels } : {}),
      }),
      o.k,
      o.fw,
    )

  const cloze = (o: ClozeOpts): Task =>
    clozeMultiTask({
      question: o.q,
      segments: o.segments,
      accepted: o.accepted,
      solution: o.sol,
      explanation: o.expl,
      fachwissen: { text: o.fw },
      dedupeKey: dk(o.k),
      ...(o.placeholders ? { placeholders: o.placeholders } : {}),
    })

  const classify = (rng: Rng, o: ClassifyOpts): Task =>
    tag(
      classifySlotsTask(rng, {
        question: o.q,
        slotLabels: o.slotLabels,
        itemLabels: o.itemLabels,
        correctSlots: o.correctSlots,
        solution: o.sol,
        explanation: o.expl,
        fachwissen: { text: o.fw },
      }),
      o.k,
      o.fw,
    )

  const bars = (o: BarOpts): Task =>
    barChartTask({
      question: o.q,
      categories: o.categories,
      data: o.data,
      yMax: o.yMax,
      step: o.step,
      yLabel: o.yLabel,
      solution: o.sol,
      explanation: o.expl,
      ...(o.visual ? { visualContent: o.visual } : {}),
      dedupeKey: dk(o.k),
    })

  const line = (o: LineOpts): Task =>
    tag(
      coordinateDrawTask({
        question: o.q,
        solutionScene: sceneOf(
          o.xMax,
          o.yMax,
          o.segs.map(([a, b, c, d], i) => seg(`s${i}`, a, b, c, d)),
        ),
        solution: o.sol,
        explanation: o.expl,
        allowedTools: ['select', 'segment', 'delete'],
        instruction: o.instr ?? 'Zeichne die Strecken in das Diagramm:',
        xRange: [0, o.xMax],
        yRange: [0, o.yMax],
        snap: 'integer',
      }),
      o.k,
      o.fw,
    )

  const click = (o: ClickOpts): Task =>
    tag(
      coordinateClickTask({
        question: o.q,
        x: o.x,
        y: o.y,
        xRange: [0, o.xMax],
        yRange: [0, o.yMax],
        cellSize: 28,
        ...(o.markers ? { markers: o.markers } : {}),
        instruction: 'Tippe auf den gesuchten Punkt im Diagramm:',
        solution: `(${o.x}|${o.y})`,
        explanation: o.expl,
      }),
      o.k,
      o.fw,
    )

  const numLine = (o: NumLineOpts): Task =>
    tag(
      numberLineMultiTask({
        question: o.q,
        min: o.min,
        max: o.max,
        step: o.step,
        ...(o.snap !== undefined ? { snap: o.snap } : {}),
        ...(o.tol !== undefined ? { tolerance: o.tol } : {}),
        ...(o.labelEvery !== undefined ? { labelEvery: o.labelEvery } : {}),
        items: o.items,
        solution: o.sol,
        explanation: o.expl,
        instruction: 'Ziehe jede Beschriftung an die passende Stelle der Skala.',
      }),
      o.k,
      o.fw,
    )

  /** Szenario-Gruppen: Aufgaben derselben Gruppe teilen eine Content-Identitaet (hoechstens eine je Runde). */
  const build = (variants: Array<(rng: Rng) => Task>, groups: Record<string, string> = {}): Topic['generate'] => {
    const byKey: Record<string, string> = {}
    for (const [fakt, g] of Object.entries(groups)) byKey[dk(fakt)] = `ph-erg-energie-${slug}-${g}`
    const gen = mixedVariants(...variants)
    return (rng) => {
      const task = gen(rng)
      const g = task.dedupeKey ? byKey[task.dedupeKey] : undefined
      return g ? { ...task, contentIds: [...(task.contentIds ?? []), g] } : task
    }
  }

  return { dk, tag, mc, ms, pairs, val, sort, slots, cloze, classify, bars, line, click, numLine, build }
}

export type ErgKit = ReturnType<typeof ergKit>
