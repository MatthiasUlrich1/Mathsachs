/**
 * Physik-Ergaenzungspool, Gruppe Elektrik: gemeinsame Verpackungs-Helfer (keine Inhalte).
 * Jede Aufgabe bekommt den dedupeKey `ph:erg:elek:<slug>:<fakt>`; Szenario-Gruppen teilen eine
 * Content-Identitaet (hoechstens eine Aufgabe je Gruppe in einer Runde).
 */
import type { Rng } from '../lib/rng'
import { emptyCoordinateScene, type CoordinateScene } from '../lib/coordinateScene'
import { classifySlotsTask } from './biologieHelpers'
import {
  barChartTask,
  causeEffectTask,
  choicePickTask,
  circuitBuildTask,
  clozeMultiTask,
  coordinateClickTask,
  coordinateDrawTask,
  dragDropSlotsTask,
  dragDropSortTask,
  meterReadTask,
  multiSelectTask,
  pairMatchTask,
  valueTask,
} from './taskHelpers'
import type { CircuitBuildTaskInput } from './taskHelpers'
import type { PhysikErgLevel, PhysikErgTopic } from './physikErgaenzung'
import type { Task, Topic } from './types'

export const shuffled = <T>(rng: Rng, list: readonly T[]): T[] => {
  const out = [...list]
  for (let i = out.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1))
    ;[out[i], out[j]] = [out[j]!, out[i]!]
  }
  return out
}

/** Zahl mit Dezimalkomma und Leerzeichen als Tausendertrenner. */
export const fmt = (v: number): string => v.toLocaleString('de-DE', { maximumFractionDigits: 6 }).replace(/\./g, ' ')

export const sceneLine = (x1: number, y1: number, x2: number, y2: number, xMax: number, yMax: number): CoordinateScene =>
  emptyCoordinateScene({
    xRange: [0, xMax],
    yRange: [0, yMax],
    snap: 'integer',
    objects: [{ id: 'g', kind: 'line', x1, y1, x2, y2 }],
  })

export type { Rng, Task, Topic }

export const makeKit = (slug: string) => {
  const dk = (k: string): string => `ph:erg:elek:${slug}:${k}`
  const tag = (t: Task, k: string, fw: string): Task => ({ ...t, dedupeKey: dk(k), fachwissen: { text: fw } })

  const mc = (rng: Rng, k: string, q: string, correct: string, wrong: string[], expl: string, fw: string, instr?: string): Task =>
    choicePickTask({
      question: q,
      choices: shuffled(rng, [correct, ...wrong]),
      correct,
      solution: correct,
      explanation: expl,
      instruction: instr ?? 'Wähle die richtige Antwort:',
      fachwissen: { text: fw },
      dedupeKey: dk(k),
    })

  const ms = (k: string, q: string, correct: string[], wrong: string[], expl: string, fw: string): Task =>
    multiSelectTask({
      question: q,
      choices: [...correct, ...wrong],
      correct,
      solution: correct.join('; '),
      explanation: expl,
      instruction: 'Tippe alle zutreffenden Aussagen:',
      fachwissen: { text: fw },
      dedupeKey: dk(k),
    })

  /** pairs: [links, rechts]; cause = Spaltenueberschriften fuer Ursache-Wirkung. */
  const pair = (
    rng: Rng,
    k: string,
    q: string,
    pairs: Array<[string, string]>,
    expl: string,
    fw: string,
    cause?: [string, string],
    instr?: string,
  ): Task => {
    const left = pairs.map(([label], i) => ({ id: `l${i}`, label }))
    const rightAll = pairs.map(([, label], i) => ({ id: `r${i}`, label }))
    const correctLinks: Record<string, string> = {}
    left.forEach((l, i) => {
      correctLinks[l.id] = `r${i}`
    })
    const base = {
      question: q,
      left,
      right: shuffled(rng, rightAll),
      correctLinks,
      solution: pairs.map(([a, b]) => `${a} → ${b}`).join('; '),
      explanation: expl,
      fachwissen: { text: fw },
      dedupeKey: dk(k),
      ...(instr ? { instruction: instr } : {}),
    }
    return cause ? causeEffectTask({ ...base, leftTitle: cause[0], rightTitle: cause[1] }) : pairMatchTask(base)
  }

  interface NumOpts {
    unit?: string
    eps?: number
    kind?: 'integer' | 'decimal'
    /** Anzeige der Loesung (Standard: Zahl + Einheit). */
    sol?: string
  }
  const num = (k: string, q: string, value: number, expl: string, fw: string, o: NumOpts = {}): Task => {
    const kind = o.kind ?? (Number.isInteger(value) ? 'integer' : 'decimal')
    return valueTask({
      question: q,
      answerKind: kind,
      ...(o.unit ? { unit: o.unit } : {}),
      value,
      ...(kind === 'decimal' ? { eps: o.eps ?? 1e-6 } : {}),
      solution: o.sol ?? `${fmt(value)}${o.unit ? ` ${o.unit}` : ''}`,
      explanation: expl,
      fachwissen: { text: fw },
      dedupeKey: dk(k),
    })
  }

  /** Echte Reihenfolge: labels bereits in korrekter Reihenfolge. */
  const sort = (k: string, q: string, labels: string[], expl: string, fw: string, sol?: string): Task =>
    dragDropSortTask({
      question: q,
      items: labels.map((label, value) => ({ label, value })),
      correctOrder: labels.map((_, i) => i),
      solution: sol ?? labels.join(' < '),
      explanation: expl,
      fachwissen: { text: fw },
      dedupeKey: dk(k),
    })

  /** Aussagen/Beispiele auf wenige Kategorien verteilen (items: [Beispiel, Kategorie-Index]). */
  const classify = (
    rng: Rng,
    k: string,
    q: string,
    categories: string[],
    items: Array<[string, number]>,
    expl: string,
    fw: string,
  ): Task =>
    tag(
      classifySlotsTask(rng, {
        question: q,
        slotLabels: categories,
        itemLabels: items.map(([l]) => l),
        correctSlots: items.map(([, c]) => c),
        solution: items.map(([l, c]) => `${l}: ${categories[c]}`).join('; '),
        explanation: expl,
        fachwissen: { text: fw },
      }),
      k,
      fw,
    )

  /** Formel aus Bausteinen legen; parts = Loesung von links nach rechts, distractor = ein ueberfluessiger Baustein. */
  const formula = (rng: Rng, k: string, q: string, parts: string[], distractors: string[], sol: string, expl: string, fw: string): Task => {
    const shuf = shuffled(rng, [...parts, ...distractors].map((label, i) => ({ label, value: i + 1 })))
    return tag(
      dragDropSlotsTask({
        question: q,
        items: shuf,
        correctSlots: parts.map((label) => shuf.findIndex((it) => it.label === label)),
        solution: sol,
        explanation: expl,
        instruction: 'Ziehe die Bausteine in die Felder. Nicht jeder Baustein wird gebraucht.',
        rng,
      }),
      k,
      fw,
    )
  }

  /** Begriffe/Beispiele links, Kategorie wird gezogen (jede Zeile ein Chip). */
  const slots = (rng: Rng, k: string, q: string, rows: Array<[string, string]>, expl: string, fw: string, instr?: string): Task => {
    const items = rows.map(([, label], value) => ({ label, value }))
    return tag(
      dragDropSlotsTask({
        question: q,
        items,
        correctSlots: rows.map((_, i) => i),
        slotLabels: rows.map(([l]) => l),
        solution: rows.map(([l, r]) => `${l}: ${r}`).join('; '),
        explanation: expl,
        instruction: instr ?? 'Ziehe zu jeder Zeile die passende Angabe.',
        checkMode: 'strict',
        rng,
      }),
      k,
      fw,
    )
  }

  interface MeterOpts {
    instrument: 'amperemeter' | 'voltmeter' | 'kraftmesser' | 'thermometer'
    mode?: 'read' | 'set'
    min: number
    max: number
    major: number
    minor: number
    unit: string
    value: number
    tol?: number
  }
  const meter = (k: string, q: string, o: MeterOpts, expl: string, fw: string): Task => {
    const mode = o.mode ?? 'read'
    return tag(
      meterReadTask({
        question: q,
        instrument: o.instrument,
        mode,
        min: o.min,
        max: o.max,
        majorStep: o.major,
        minorStep: o.minor,
        unit: o.unit,
        value: o.value,
        ...(o.tol !== undefined ? { tolerance: o.tol } : {}),
        range: `Messbereich ${fmt(o.min)} … ${fmt(o.max)} ${o.unit}`,
        solution: mode === 'read' ? `${fmt(o.value)} ${o.unit}` : `Zeiger bei ${fmt(o.value)} ${o.unit}`,
        explanation: expl,
      }),
      k,
      fw,
    )
  }

  const cloze = (k: string, q: string, segments: string[], accepted: string[][], sol: string, expl: string, fw: string): Task =>
    clozeMultiTask({
      question: q,
      segments,
      accepted,
      solution: sol,
      explanation: expl,
      fachwissen: { text: fw },
      dedupeKey: dk(k),
    })

  const circuit = (k: string, input: CircuitBuildTaskInput, fw: string): Task => tag(circuitBuildTask(input), k, fw)

  const bars = (
    k: string,
    o: { q: string; categories: string[]; data: number[]; yMax: number; step: number; yLabel: string; table: string; sol: string; expl: string },
    fw: string,
  ): Task =>
    tag(
      barChartTask({
        question: o.q,
        categories: o.categories,
        data: o.data,
        yMax: o.yMax,
        step: o.step,
        yLabel: o.yLabel,
        visualContent: o.table,
        solution: o.sol,
        explanation: o.expl,
      }),
      k,
      fw,
    )

  const click = (
    k: string,
    o: {
      q: string
      x: number
      y: number
      xRange: [number, number]
      yRange: [number, number]
      markers?: Array<{ x: number; y: number; label?: string }>
      sol: string
      expl: string
      cell?: number
    },
    fw: string,
  ): Task =>
    tag(
      coordinateClickTask({
        question: o.q,
        x: o.x,
        y: o.y,
        xRange: o.xRange,
        yRange: o.yRange,
        cellSize: o.cell ?? 28,
        ...(o.markers ? { markers: o.markers } : {}),
        instruction: 'Tippe auf den gesuchten Punkt im Diagramm:',
        solution: o.sol,
        explanation: o.expl,
      }),
      k,
      fw,
    )

  const draw = (
    k: string,
    o: { q: string; x1: number; y1: number; x2: number; y2: number; xMax: number; yMax: number; sol: string; expl: string },
    fw: string,
  ): Task =>
    tag(
      coordinateDrawTask({
        question: o.q,
        solutionScene: sceneLine(o.x1, o.y1, o.x2, o.y2, o.xMax, o.yMax),
        allowedTools: ['select', 'line', 'delete'],
        instruction: 'Werkzeug Gerade: tippe zwei Punkte, die auf der Geraden liegen.',
        snap: 'integer',
        solution: o.sol,
        explanation: o.expl,
      }),
      k,
      fw,
    )

  return { dk, tag, mc, ms, pair, num, sort, classify, formula, slots, meter, cloze, circuit, bars, click, draw }
}

/**
 * Szenario-Gruppen: Aufgaben derselben Gruppe teilen eine Content-Identitaet; die dedupeKeys bleiben
 * verschieden. `groups`: Gruppenname -> Liste von Fakt-Schluesseln (wie im Aufruf der Kit-Helfer).
 */
export const withScenarioGroups = (
  slug: string,
  groups: Record<string, string[]>,
  gen: Topic['generate'],
): Topic['generate'] => {
  const map = new Map<string, string>()
  for (const [name, keys] of Object.entries(groups))
    for (const k of keys) map.set(`ph:erg:elek:${slug}:${k}`, `ph:erg:elek:${slug}:szenario-${name}`)
  return (rng) => {
    const task = gen(rng)
    const group = task.dedupeKey ? map.get(task.dedupeKey) : undefined
    return group ? { ...task, contentIds: [...(task.contentIds ?? []), group] } : task
  }
}

export const ergTopic = (id: string, title: string, level: PhysikErgLevel, generate: Topic['generate']): PhysikErgTopic => ({
  id,
  title,
  level,
  generate,
})
