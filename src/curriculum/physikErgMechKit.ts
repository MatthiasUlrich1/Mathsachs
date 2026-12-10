/**
 * Physik-Ergaenzungspool, Gruppe Mechanik: gemeinsame Hilfsfunktionen der Part-Dateien
 * (nur Verpackung: dedupeKey `ph:erg:mech:<slug>:<fakt>`, Mischen, Formatieren; keine Inhalte).
 */
import type { Rng } from '../lib/rng'
import type { CoordinateScene } from '../lib/coordinateScene'
import { emptyCoordinateScene } from '../lib/coordinateScene'
import {
  barChartTask,
  causeEffectTask,
  choicePickTask,
  clozeMultiTask,
  coordinateClickTask,
  coordinateDrawTask,
  dragDropSlotsTask,
  dragDropSortTask,
  meterReadTask,
  multiSelectTask,
  numberLineMultiTask,
  pairMatchTask,
  textTask,
  valueTask,
} from './taskHelpers'
import type { Task, Topic } from './types'

export const shuffled = <T>(rng: Rng, list: readonly T[]): T[] => {
  const out = [...list]
  for (let i = out.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1))
    ;[out[i], out[j]] = [out[j]!, out[i]!]
  }
  return out
}

/** Zahl mit Dezimalkomma; Tausender mit Leerzeichen (z. B. 12 500 oder 2,5). */
export const fmt = (v: number): string =>
  v.toLocaleString('de-DE', { maximumFractionDigits: 6 }).replace(/\./g, ' ')

interface Base {
  /** Faktschluessel (Teil des dedupeKey). */
  f: string
  /** Erklaerung mit Rechenweg. */
  e: string
  /** Fachwissen (aufgabenspezifisch). */
  fw: string
}

export const makeKit = (slug: string) => {
  const dk = (f: string) => `ph:erg:mech:${slug}:${f}`
  const withFw = (t: Task, fw: string): Task => ({ ...t, fachwissen: { text: fw } })
  const tag = (t: Task, o: Base): Task => ({ ...t, dedupeKey: dk(o.f), fachwissen: { text: o.fw } })

  return {
    dk,

    mc: (rng: Rng, o: Base & { q: string; ok: string; bad: string[]; instr?: string }): Task =>
      choicePickTask({
        question: o.q,
        choices: shuffled(rng, [o.ok, ...o.bad]),
        correct: o.ok,
        solution: o.ok,
        explanation: o.e,
        instruction: o.instr ?? 'Wähle die richtige Antwort:',
        fachwissen: { text: o.fw },
        dedupeKey: dk(o.f),
      }),

    ms: (o: Base & { q: string; ok: string[]; bad: string[]; sol?: string }): Task =>
      multiSelectTask({
        question: o.q,
        choices: [...o.ok, ...o.bad],
        correct: o.ok,
        solution: o.sol ?? o.ok.join('; '),
        explanation: o.e,
        instruction: 'Tippe alle zutreffenden Aussagen:',
        fachwissen: { text: o.fw },
        dedupeKey: dk(o.f),
      }),

    /** Zuordnung; mit `cause` als Ursache-Wirkung. left[i] gehoert zu right[i]. */
    pair: (
      rng: Rng,
      o: Base & { q: string; left: string[]; right: string[]; instr?: string; cause?: [string, string] },
    ): Task => {
      const left = o.left.map((label, i) => ({ id: `l${i}`, label }))
      const right = shuffled(
        rng,
        o.right.map((label, i) => ({ id: `r${i}`, label })),
      )
      const correctLinks: Record<string, string> = {}
      left.forEach((l, i) => {
        correctLinks[l.id] = `r${i}`
      })
      const base = {
        question: o.q,
        left,
        right,
        correctLinks,
        solution: o.left.map((l, i) => `${l} → ${o.right[i]}`).join('; '),
        explanation: o.e,
        fachwissen: { text: o.fw },
        dedupeKey: dk(o.f),
        ...(o.instr ? { instruction: o.instr } : {}),
      }
      return o.cause
        ? causeEffectTask({ ...base, leftTitle: o.cause[0], rightTitle: o.cause[1] })
        : pairMatchTask(base)
    },

    /** Zahlenaufgabe (integer oder decimal), Einheit getrennt vom Eingabefeld. */
    num: (
      o: Base & { q: string; v: number; u?: string; dec?: boolean; eps?: number; sol?: string },
    ): Task =>
      valueTask({
        question: o.q,
        answerKind: o.dec ? 'decimal' : 'integer',
        unit: o.u,
        value: o.v,
        eps: o.dec ? (o.eps ?? 1e-6) : undefined,
        solution: o.sol ?? `${fmt(o.v)}${o.u ? ` ${o.u}` : ''}`,
        explanation: o.e,
        fachwissen: { text: o.fw },
        dedupeKey: dk(o.f),
      }),

    txt: (o: Base & { q: string; acc: string[]; sol: string }): Task =>
      textTask({
        question: o.q,
        accepted: o.acc,
        solution: o.sol,
        explanation: o.e,
        fachwissen: { text: o.fw },
        dedupeKey: dk(o.f),
      }),

    cloze: (
      o: Base & { q: string; segs: string[]; acc: string[][]; sol: string; ph?: string[] },
    ): Task =>
      clozeMultiTask({
        question: o.q,
        segments: o.segs,
        accepted: o.acc,
        solution: o.sol,
        explanation: o.e,
        placeholders: o.ph,
        fachwissen: { text: o.fw },
        dedupeKey: dk(o.f),
      }),

    /** Reihenfolge; `items` stehen in der KORREKTEN Reihenfolge, die Anzeige wird gemischt. */
    sort: (rng: Rng, o: Base & { q: string; items: string[]; sol: string }): Task =>
      dragDropSortTask({
        question: o.q,
        items: o.items.map((label, i) => ({ label, value: i })),
        correctOrder: o.items.map((_, i) => i),
        solution: o.sol,
        explanation: o.e,
        fachwissen: { text: o.fw },
        dedupeKey: dk(o.f),
        rng,
      }),

    /** Formel bauen: `slots` sind die Indizes der richtigen Bausteine in Platzreihenfolge. */
    slots: (
      o: Base & { q: string; items: string[]; slots: number[]; sol: string; mode?: 'strict' | 'anyOrder' | 'commutativeFactors' },
    ): Task =>
      tag(
        dragDropSlotsTask({
          question: o.q,
          items: o.items.map((label, i) => ({ label, value: i })),
          correctSlots: o.slots,
          solution: o.sol,
          explanation: o.e,
          checkMode: o.mode,
        }),
        o,
      ),

    nl: (
      o: Base & {
        q: string
        min: number
        max: number
        step: number
        items: Array<{ id: string; label: string; value: number }>
        sol: string
        snap?: number
        tol?: number
        labelEvery?: number
        instr?: string
      },
    ): Task =>
      withFw(
        numberLineMultiTask({
          question: o.q,
          min: o.min,
          max: o.max,
          step: o.step,
          items: o.items,
          snap: o.snap,
          tolerance: o.tol,
          labelEvery: o.labelEvery ?? Math.round((o.max - o.min) / o.step),
          solution: o.sol,
          explanation: o.e,
          instruction: o.instr,
          dedupeKey: dk(o.f),
        }),
        o.fw,
      ),

    /** Zeichenaufgabe: Strecken als Endpunktpaare, Punkte als [x,y]. */
    draw: (
      o: Base & {
        q: string
        xMax: number
        yMax: number
        segments?: Array<[number, number, number, number]>
        points?: Array<[number, number]>
        sol: string
        tools?: Array<'select' | 'point' | 'segment' | 'ray' | 'line' | 'circle' | 'angle' | 'label' | 'delete'>
        instr?: string
        xMin?: number
        yMin?: number
      },
    ): Task => {
      const scene: CoordinateScene = emptyCoordinateScene({
        xRange: [o.xMin ?? 0, o.xMax],
        yRange: [o.yMin ?? 0, o.yMax],
        snap: 'integer',
        objects: [
          ...(o.segments ?? []).map(([x1, y1, x2, y2], i) => ({ id: `s${i}`, kind: 'segment' as const, x1, y1, x2, y2 })),
          ...(o.points ?? []).map(([x, y], i) => ({ id: `p${i}`, kind: 'point' as const, x, y })),
        ],
      })
      return tag(
        coordinateDrawTask({
          question: o.q,
          solutionScene: scene,
          solution: o.sol,
          explanation: o.e,
          allowedTools: o.tools ?? ['select', 'point', 'segment', 'delete'],
          instruction: o.instr,
        }),
        o,
      )
    },

    click: (
      o: Base & {
        q: string
        points: Array<[number, number]>
        xMax: number
        yMax: number
        sol: string
        xMin?: number
        yMin?: number
        instr?: string
        markers?: Array<{ x: number; y: number; label?: string }>
      },
    ): Task =>
      coordinateClickTask({
        markers: o.markers,
        question: o.q,
        x: o.points[0]![0],
        y: o.points[0]![1],
        points: o.points.length > 1 ? o.points.map(([x, y]) => ({ x, y })) : undefined,
        xRange: [o.xMin ?? 0, o.xMax],
        yRange: [o.yMin ?? 0, o.yMax],
        solution: o.sol,
        explanation: o.e,
        instruction: o.instr,
        fachwissen: { text: o.fw },
        dedupeKey: dk(o.f),
      }),

    meter: (
      o: Base & {
        q: string
        mode?: 'read' | 'set'
        max: number
        major: number
        minor: number
        v: number
        sol: string
        range?: string
        instrument?: 'kraftmesser' | 'thermometer'
        unit?: string
        min?: number
      },
    ): Task =>
      withFw(
        meterReadTask({
          question: o.q,
          instrument: o.instrument ?? 'kraftmesser',
          mode: o.mode ?? 'read',
          min: o.min ?? 0,
          max: o.max,
          majorStep: o.major,
          minorStep: o.minor,
          unit: o.unit ?? 'N',
          value: o.v,
          range: o.range,
          solution: o.sol,
          explanation: o.e,
          dedupeKey: dk(o.f),
        }),
        o.fw,
      ),

    bar: (
      o: Base & {
        q: string
        cats: string[]
        data: number[]
        yMax: number
        step: number
        yLabel?: string
        table: string
        sol: string
      },
    ): Task =>
      withFw(
        barChartTask({
          question: o.q,
          categories: o.cats,
          data: o.data,
          yMax: o.yMax,
          step: o.step,
          yLabel: o.yLabel,
          visualContent: o.table,
          solution: o.sol,
          explanation: o.e,
          dedupeKey: dk(o.f),
        }),
        o.fw,
      ),
  }
}

/**
 * Szenario-Gruppen: Aufgaben mit demselben Gruppenschluessel teilen eine Content-Identitaet
 * (contentIds), damit hoechstens eine davon in einer Runde vorkommt (Regel 0c). Die dedupeKeys
 * bleiben verschieden. Schluessel der Map = dedupeKey, Wert = Gruppen-Id.
 */
export const withScenarioGroups =
  (groups: Record<string, string>, gen: Topic['generate']): Topic['generate'] =>
  (rng) => {
    const task = gen(rng)
    const group = task.dedupeKey ? groups[task.dedupeKey] : undefined
    return group ? { ...task, contentIds: [...(task.contentIds ?? []), group] } : task
  }
