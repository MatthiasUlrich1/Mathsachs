/**
 * Physik Gymnasium Sachsen, JGS 11 Leistungskurs, Wahlbereiche.
 * Neu-Aufgabenbanken für bisher leere Themen (händisch formuliert; neu: true / released: false,
 * nur für Prüfer und Entwickler sichtbar).
 *
 * Diese Datei liefert Generatoren für alle IDs in PHYSIK_J11LK_LBW_NEU_TOPIC_IDS:
 *
 *   - ph-j11lk-lbw-bremsen      Bremsweg (Reaktions- und Bremsweg, ABS, Gefälle, Energie, Ableitung)
 *   - ph-j11lk-lbw-diode        pn-Übergang (Raumladungszone, Diffusionsspannung, Kennlinie)
 *   - ph-j11lk-lbw-kalibrierung Kalibrierung (Thermometer, Waage, Spannungsmesser, Kalibrierkurve)
 *
 * Handgeschriebene Geschwister (physik11lk.ts, laut Gliederung im selben Lernbereich):
 * ph-j11lk-lbw-fahren (Physik des Fahrens), ph-j11lk-lbw-halbleiter (Leitungsvorgänge in Halbleitern),
 * ph-j11lk-lbw-messen (Messen und Modellieren). Diese Fragen kommen hier nicht vor.
 *
 * Abgrenzung (nur gelesen, nichts geändert):
 * - Grundkurs-Gegenstück: physikJ11gkLbwNeuTopics.ts (ph-j11gk-lbw-e, -sicherheit, -filter,
 *   -halbleiter „Leitungsvorgänge in Halbleitern“, -messen-modell „Messen und Modellieren“).
 *   Gleiche Titel liegen nur bei den handgeschriebenen LK-Geschwistern (halbleiter, messen), die
 *   hier nicht gefüllt werden; ph-j11lk-lbw-diode (pn-Übergang) liegt thematisch neben
 *   ph-j11gk-lbw-halbleiter. Keine gleichen Szenarien, Zahlen oder Fragestämme; Leistungskurs:
 *   Diffusionsspannung mit Dotierungen und Boltzmann-Faktor, Breite der Raumladungszone, Shockley-Kennlinie
 *   (Gleichung gegeben), Ersatzmodell mit Schwellspannung; Bremsweg mit quadratischer Gleichung,
 *   Gefälle, ABS, Wärmebilanz und Ableitung; Kalibrierung mit Nullpunkt- und Steigungskorrektur.
 * - Innerhalb der Oberstufe: physikJ11lkLb3NeuTopics.ts und physikJ11lkLb11NeuTopics.ts
 *   (Praktikum, Messunsicherheit) sowie physikJ11lkLb2NeuTopics.ts (Bewegungsgleichungen) getrennt halten.
 *   Die Kalibrierung des Federkraftmessers liegt in physikJ11lkLb3NeuTopics.ts, hier nicht.
 * - Sek I: physikK8LbwNeuTopics.ts, physikK9LbwNeuTopics.ts, physikK10LbwNeuTopics.ts
 *   (Wahlbereiche; K9 Bremsweg-/Verkehrsszenarien in physikK9Lb3NeuTopics.ts, K10 Verkehr in
 *   physikK10Lb1nNeuTopics.ts) und physikK9Lb1NeuTopics.ts (Sperrschicht, LED mit Vorwiderstand):
 *   andere Szenarien und höhere Tiefe.
 *
 * Konventionen:
 * - g = 9,81 m/s² steht in jeder Aufgabe, die ihn braucht. Konstanten (e = 1,602·10⁻¹⁹ C,
 *   ε₀ = 8,85·10⁻¹² As/(Vm), Temperaturspannung U_T = 25,9 mV bei 300 K) stehen in der Aufgabe.
 * - Niveau Leistungskurs 11: s = v²/(2a), v = ds/dt (Ableitung eines Polynoms), Exponential- und
 *   Logarithmusfunktion nur einsetzen, die Shockley-Gleichung I = I_S·(e^(U/U_T) − 1) und die
 *   Diffusionsspannung U_D = U_T·ln(N_A·N_D/n_i²) stehen im Fachwissen; keine Herleitung.
 * - Eingabe ohne Exponenten (m, km/h, K, mA, V, µm, g, °C); Toleranz etwa 1 %.
 * - Diodenkennlinien und Schaltungen: Die LED im Schaltungsbau steht stellvertretend für eine Diode in
 *   Durchlassrichtung (ihre Durchlassspannung ist höher als die einer Siliziumdiode); das steht in der Aufgabe.
 * - Fachwissen vor dem Prüfen nennt nie die Antwort (nur Formeln, Begriffe, Denkhilfen); die Erklärung
 *   nach dem Prüfen darf alles nennen.
 * - Szenario-Gruppen (SCENARIO_GROUPS, Regel 0c): Aufgaben zum selben Szenario teilen eine
 *   Content-Identität; jedes Thema behält mindestens 12 unabhängige Identitäten.
 *
 * Regeln (docs/PHYSIK-GYM-AUSBAU-PLAN.md, physik-agent-regeln, physik-content-auftrag-p6.md):
 * - Alles bleibt neu: true / released: false; freigegebene Generatoren werden nicht angefasst.
 *   HAND_WRITTEN gewinnt bei Überschneidung.
 * - Mindestens 12 unabhängige Identitäten je Thema, eigener dedupeKey je Aufgabe (Präfix ph:j11lkn:),
 *   Einfachauswahl höchstens 35 %, Rechnen höchstens 50 %.
 * - Prüfen: npx vitest run physikNeuQuality -t "J11LK LBW:"
 */
import type { Rng } from '../lib/rng'
import { generateCoordinateSceneSvg, type CoordinateScene } from '../lib/coordinateScene'
import { CIRCUIT_DEFAULT_INSTRUCTION } from './circuitTaskHelpers'
import {
  barChartTask,
  causeEffectTask,
  choicePickTask,
  circuitBuildTask,
  coordinateClickTask,
  coordinateDrawTask,
  dragDropSortTask,
  meterReadTask,
  mixedVariants,
  multiSelectTask,
  numberLineMultiTask,
  pairMatchTask,
  valueTask,
} from './taskHelpers'
import type { Fachwissen, Task, Topic } from './types'

export const PHYSIK_J11LK_LBW_NEU_TOPIC_IDS: readonly string[] = [
  'ph-j11lk-lbw-bremsen',
  'ph-j11lk-lbw-diode',
  'ph-j11lk-lbw-kalibrierung',
]

// ─── Hilfsfunktionen (nur in dieser Datei) ───────────────────────────────────

const K = 'ph:j11lkn:lbw-'

const fw = (text: string): Fachwissen => ({ text })

const shuf = <T>(rng: Rng, items: readonly T[]): T[] => {
  const out = [...items]
  for (let i = out.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1))
    ;[out[i], out[j]] = [out[j]!, out[i]!]
  }
  return out
}

type Gen = (rng: Rng) => Task

/** Dezimalkomma und Tausendergruppen für Lösungstexte. */
const de = (n: number): string => {
  const [int, dec] = String(n).split('.')
  const grouped = int!.replace(/\B(?=(\d{3})+(?!\d))/g, ' ')
  return dec ? `${grouped},${dec}` : grouped
}

/** Widget-Aufgaben nehmen kein Fachwissen im Input: hier anhängen. */
const withFw = (t: Task, f: Fachwissen): Task => ({ ...t, fachwissen: f })

interface McInput {
  key: string
  q: string
  correct: string
  wrong: string[]
  explanation: string
  fachwissen: Fachwissen
  instruction?: string
}

const mc =
  (o: McInput): Gen =>
  (rng) =>
    choicePickTask({
      question: o.q,
      choices: shuf(rng, [o.correct, ...o.wrong]),
      correct: o.correct,
      solution: o.correct,
      explanation: o.explanation,
      instruction: o.instruction ?? 'Tippe die richtige Antwort:',
      fachwissen: o.fachwissen,
      dedupeKey: `${K}${o.key}`,
    })

interface MultiInput {
  key: string
  q: string
  correct: string[]
  wrong: string[]
  explanation: string
  fachwissen: Fachwissen
}

const multi =
  (o: MultiInput): Gen =>
  (rng) =>
    multiSelectTask({
      question: o.q,
      choices: shuf(rng, [...o.correct, ...o.wrong]),
      correct: o.correct,
      solution: o.correct.join('; '),
      explanation: o.explanation,
      instruction: 'Tippe alle zutreffenden Aussagen an:',
      fachwissen: o.fachwissen,
      dedupeKey: `${K}${o.key}`,
    })

interface PairsInput {
  key: string
  q: string
  pairs: ReadonlyArray<readonly [string, string]>
  extra: string
  explanation: string
  fachwissen: Fachwissen
}

const pairs =
  (o: PairsInput): Gen =>
  (rng) => {
    const left = o.pairs.map(([l], i) => ({ id: `l${i}`, label: l }))
    const rightCore = o.pairs.map(([, r], i) => ({ id: `r${i}`, label: r }))
    const right = shuf(rng, [...rightCore, { id: 'rx', label: o.extra }])
    const correctLinks: Record<string, string> = {}
    o.pairs.forEach((_, i) => {
      correctLinks[`l${i}`] = `r${i}`
    })
    return pairMatchTask({
      question: o.q,
      left,
      right,
      correctLinks,
      solution: o.pairs.map(([l, r]) => `${l} → ${r}`).join('; '),
      explanation: o.explanation,
      instruction:
        'Tippe links einen Eintrag, dann rechts die passende Angabe. Eine Angabe rechts bleibt übrig.',
      fachwissen: o.fachwissen,
      dedupeKey: `${K}${o.key}`,
    })
  }

interface CauseInput {
  key: string
  q: string
  pairs: ReadonlyArray<readonly [string, string]>
  extra: string
  leftTitle: string
  rightTitle: string
  explanation: string
  fachwissen: Fachwissen
}

const cause =
  (o: CauseInput): Gen =>
  (rng) => {
    const left = o.pairs.map(([l], i) => ({ id: `c${i}`, label: l }))
    const rightCore = o.pairs.map(([, r], i) => ({ id: `e${i}`, label: r }))
    const right = shuf(rng, [...rightCore, { id: 'ex', label: o.extra }])
    const correctLinks: Record<string, string> = {}
    o.pairs.forEach((_, i) => {
      correctLinks[`c${i}`] = `e${i}`
    })
    return causeEffectTask({
      question: o.q,
      left,
      right,
      correctLinks,
      leftTitle: o.leftTitle,
      rightTitle: o.rightTitle,
      solution: o.pairs.map(([l, r]) => `${l} → ${r}`).join('; '),
      explanation: o.explanation,
      instruction:
        'Tippe links einen Eintrag, dann rechts die passende Angabe. Eine Angabe rechts bleibt übrig.',
      fachwissen: o.fachwissen,
      dedupeKey: `${K}${o.key}`,
    })
  }

interface SortInput {
  key: string
  q: string
  /** Etiketten in der richtigen Reihenfolge. */
  labels: string[]
  explanation: string
  fachwissen: Fachwissen
}

const sort =
  (o: SortInput): Gen =>
  (rng) =>
    dragDropSortTask({
      question: o.q,
      items: o.labels.map((label, value) => ({ label, value })),
      correctOrder: o.labels.map((_, i) => i),
      solution: o.labels.join(' → '),
      explanation: o.explanation,
      fachwissen: o.fachwissen,
      dedupeKey: `${K}${o.key}`,
      rng,
    })

interface ValueInput {
  key: string
  q: string
  value: number
  unit: string
  explanation: string
  fachwissen: Fachwissen
  /** Absolute Toleranz (Standard: 1 % des Sollwerts). */
  eps?: number
  /** Ganzzahlige Antwort (z. B. Anzahl). */
  integer?: boolean
}

const val =
  (o: ValueInput): Gen =>
  () =>
    valueTask({
      question: o.q,
      answerKind: o.integer ? 'integer' : 'decimal',
      unit: o.unit,
      value: o.value,
      solution: `${de(o.value)} ${o.unit}`,
      explanation: o.explanation,
      fachwissen: o.fachwissen,
      dedupeKey: `${K}${o.key}`,
      eps: o.eps ?? Math.max(Math.abs(o.value) * 0.01, 1e-6),
    })

interface BarInput {
  key: string
  q: string
  categories: string[]
  data: number[]
  yMax: number
  step: number
  yLabel: string
  explanation: string
  fachwissen: Fachwissen
  instruction?: string
}

const bars =
  (o: BarInput): Gen =>
  () =>
    withFw(
      barChartTask({
        question: o.q,
        categories: o.categories,
        data: o.data,
        yMax: o.yMax,
        step: o.step,
        yLabel: o.yLabel,
        solution: o.data.map((d, i) => `${o.categories[i]}: ${de(d)}`).join('; '),
        explanation: o.explanation,
        dedupeKey: `${K}${o.key}`,
        ...(o.instruction ? { instruction: o.instruction } : {}),
      }),
      o.fachwissen,
    )

interface NlInput {
  key: string
  q: string
  min: number
  max: number
  step: number
  labelEvery: number
  snap?: number
  items: Array<{ id: string; label: string; value: number }>
  solution: string
  explanation: string
  fachwissen: Fachwissen
  instruction: string
}

/** Zahlengerade mit mehreren Marken (numberLineMultiTask). */
const nl =
  (o: NlInput): Gen =>
  () =>
    withFw(
      numberLineMultiTask({
        question: o.q,
        min: o.min,
        max: o.max,
        step: o.step,
        labelEvery: o.labelEvery,
        ...(o.snap !== undefined ? { snap: o.snap } : {}),
        items: o.items,
        solution: o.solution,
        explanation: o.explanation,
        instruction: o.instruction,
        dedupeKey: `${K}${o.key}`,
      }),
      o.fachwissen,
    )

interface ClickInput {
  key: string
  q: string
  x: number
  y: number
  xMax: number
  yMax: number
  explanation: string
  fachwissen: Fachwissen
  instruction?: string
  /** Feste Markierungen im Gitter (z. B. Messpunkte). */
  markers?: Array<{ x: number; y: number; label?: string; color?: string }>
}

const click =
  (o: ClickInput): Gen =>
  () => ({
    ...coordinateClickTask({
      question: o.q,
      x: o.x,
      y: o.y,
      xRange: [0, o.xMax],
      yRange: [0, o.yMax],
      solution: `(${o.x}|${o.y})`,
      explanation: o.explanation,
      instruction: o.instruction ?? 'Tippe auf den passenden Punkt im Gitter:',
      ...(o.markers ? { markers: o.markers } : {}),
    }),
    fachwissen: o.fachwissen,
    dedupeKey: `${K}${o.key}`,
  })

type Pt = readonly [number, number]

/** Bild der Messpunkte (ohne Lösungsgerade) für Zeichenaufgaben. */
const dataPointsSvg = (xMax: number, yMax: number, pts: ReadonlyArray<Pt>, cell = 32): string =>
  generateCoordinateSceneSvg({
    xRange: [0, xMax],
    yRange: [0, yMax],
    cellSize: cell,
    snap: 'integer',
    objects: pts.map((p, i) => ({
      id: `d${i}`,
      kind: 'point' as const,
      x: p[0],
      y: p[1],
      color: '#c62828',
    })),
  })

interface DrawLineInput {
  key: string
  q: string
  xMax: number
  yMax: number
  /** Messpunkte, die als Bild über dem Zeichenfeld stehen. */
  data: ReadonlyArray<Pt>
  /** Zwei Gitterpunkte der Ausgleichsgeraden. */
  line: readonly [Pt, Pt]
  solution: string
  explanation: string
  fachwissen: Fachwissen
}

/** Ausgleichsgerade zeichnen: Gerade durch zwei Gitterpunkte (beliebige Gitterpunkte auf der Geraden gelten). */
const drawLine =
  (o: DrawLineInput): Gen =>
  () => {
    const solutionScene: CoordinateScene = {
      xRange: [0, o.xMax],
      yRange: [0, o.yMax],
      cellSize: 32,
      snap: 'integer',
      objects: [
        {
          id: 'g1',
          kind: 'line',
          x1: o.line[0][0],
          y1: o.line[0][1],
          x2: o.line[1][0],
          y2: o.line[1][1],
        },
      ],
    }
    return {
      ...coordinateDrawTask({
        question: o.q,
        solutionScene,
        solution: o.solution,
        explanation: o.explanation,
        allowedTools: ['select', 'line', 'delete'],
        instruction: 'Zeichne die Gerade mit dem Linienwerkzeug durch zwei Gitterpunkte:',
        visualContent: dataPointsSvg(o.xMax, o.yMax, o.data),
        xRange: [0, o.xMax],
        yRange: [0, o.yMax],
        snap: 'integer',
        tol: 0.06,
      }),
      fachwissen: o.fachwissen,
      dedupeKey: `${K}${o.key}`,
    }
  }

// ─── Zusätzliche Widget-Helfer ───────────────────────────────────────────────

interface MeterGenInput {
  key: string
  mode: 'read' | 'set'
  instrument: 'amperemeter' | 'voltmeter' | 'thermometer'
  q: string
  min: number
  max: number
  majorStep: number
  minorStep: number
  unit: string
  value: number
  startValue?: number
  range?: string
  solution: string
  explanation: string
  fachwissen: Fachwissen
}

/** Zeigerinstrument oder Thermometer: ablesen oder einstellen. */
const meter =
  (o: MeterGenInput): Gen =>
  () =>
    withFw(
      meterReadTask({
        question: o.q,
        instrument: o.instrument,
        mode: o.mode,
        min: o.min,
        max: o.max,
        majorStep: o.majorStep,
        minorStep: o.minorStep,
        unit: o.unit,
        value: o.value,
        ...(o.startValue !== undefined ? { startValue: o.startValue } : {}),
        ...(o.range ? { range: o.range } : {}),
        solution: o.solution,
        explanation: o.explanation,
        dedupeKey: `${K}${o.key}`,
      }),
      o.fachwissen,
    )

interface CircuitGenInput {
  key: string
  q: string
  cols: number
  rows: number
  stock: Parameters<typeof circuitBuildTask>[0]['stock']
  requires: Parameters<typeof circuitBuildTask>[0]['requires']
  reference: Parameters<typeof circuitBuildTask>[0]['reference']
  solution: string
  explanation: string
  fachwissen: Fachwissen
  instruction?: string
}

/** Schaltung aufbauen (circuitBuildTask) mit Fachwissen. */
const circuit =
  (o: CircuitGenInput): Gen =>
  () =>
    withFw(
      circuitBuildTask({
        question: o.q,
        cols: o.cols,
        rows: o.rows,
        stock: o.stock,
        requires: o.requires,
        reference: o.reference,
        solution: o.solution,
        explanation: o.explanation,
        instruction: o.instruction ?? CIRCUIT_DEFAULT_INSTRUCTION,
        dedupeKey: `${K}${o.key}`,
      }),
      o.fachwissen,
    )

interface DrawRInput {
  key: string
  q: string
  xRange: [number, number]
  yRange: [number, number]
  /** Strecken (Endpunkte auf Gitterpunkten) oder Punkte. */
  segments?: ReadonlyArray<readonly [Pt, Pt]>
  points?: ReadonlyArray<Pt>
  solution: string
  explanation: string
  fachwissen: Fachwissen
  instruction: string
  cell?: number
}

/** Zeichenaufgabe mit frei wählbarem Koordinatenbereich (auch negative Werte). */
const drawR =
  (o: DrawRInput): Gen =>
  () => {
    const objects: CoordinateScene['objects'] = [
      ...(o.segments ?? []).map(([a, b], i) => ({
        id: `s${i + 1}`,
        kind: 'segment' as const,
        x1: a[0],
        y1: a[1],
        x2: b[0],
        y2: b[1],
      })),
      ...(o.points ?? []).map((p, i) => ({
        id: `p${i + 1}`,
        kind: 'point' as const,
        x: p[0],
        y: p[1],
      })),
    ]
    const solutionScene: CoordinateScene = {
      xRange: o.xRange,
      yRange: o.yRange,
      cellSize: o.cell ?? 32,
      snap: 'integer',
      objects,
    }
    return {
      ...coordinateDrawTask({
        question: o.q,
        solutionScene,
        solution: o.solution,
        explanation: o.explanation,
        allowedTools: [
          'select',
          ...(o.segments ? (['segment'] as const) : []),
          ...(o.points ? (['point'] as const) : []),
          'delete',
        ],
        instruction: o.instruction,
        xRange: o.xRange,
        yRange: o.yRange,
        snap: 'integer',
      }),
      fachwissen: o.fachwissen,
      dedupeKey: `${K}${o.key}`,
    }
  }


// ─── 1) Bremsweg ─────────────────────────────────────────────────────────────

const bremsen: Topic['generate'] = mixedVariants(
  val({
    key: 'br-abs-bremsweg',
    q: 'Ein Pkw bremst auf trockener Fahrbahn mit ABS aus 108 km/h (30 m/s) bis zum Stillstand. Die Räder rollen dabei ohne zu blockieren; die Haftreibungszahl zwischen Reifen und Fahrbahn beträgt 0,80. Wie lang ist der Bremsweg (ohne Reaktionsweg)? Rechne mit g = 9,81 m/s² und gib das Ergebnis in m an.',
    value: 57.3,
    unit: 'm',
    eps: 0.6,
    explanation:
      'Die größte Bremskraft ist die Haftreibungskraft μ_H · m · g, die Verzögerung also a = μ_H · g = 0,80 · 9,81 m/s² = 7,85 m/s². Aus v² = 2 · a · s folgt s = v² / (2 · a) = (30 m/s)² / (2 · 7,85 m/s²) ≈ 57,3 m. Die Masse des Wagens kürzt sich heraus.',
    fachwissen: fw(
      'Beim Bremsen ohne Blockieren ist die größte übertragbare Kraft die Haftreibungskraft F = μ_H · F_N, auf ebener Fahrbahn mit F_N = m · g. Aus der Verzögerung folgt der Bremsweg über v² = 2 · a · s.',
    ),
  }),
  mc({
    key: 'br-mc-abs-warum',
    q: 'Warum ist der Bremsweg mit ABS auf trockener Fahrbahn kürzer als bei blockierenden Rädern?',
    correct:
      'Rollende Räder übertragen die größere Haftreibungskraft, blockierende rutschen und erreichen nur die kleinere Gleitreibungskraft.',
    wrong: [
      'ABS presst die Beläge stärker an, wodurch die Gleitreibungszahl zwischen Reifen und Fahrbahn größer wird.',
      'ABS erhöht das Gewicht des Fahrzeugs, deshalb steigt die Normalkraft auf die Fahrbahn und die Reibung mit.',
      'Bei blockierenden Rädern wirkt keine Reibungskraft auf das Fahrzeug, nur der Luftwiderstand bremst.',
    ],
    explanation:
      'Die Reibungszahl der Haftreibung ist größer als die der Gleitreibung. Rollt das Rad ab, haftet der Reifenabschnitt, der die Fahrbahn berührt, und die größere Haftreibungskraft wirkt. Blockiert das Rad, rutscht der Reifen und es wirkt nur die Gleitreibungskraft. Reibungszahlen hängen vom Reifen-Fahrbahn-Paar ab und nicht von der Bremsanlage; die Normalkraft bleibt gleich.',
    fachwissen: fw(
      'Man unterscheidet Haftreibung (Flächen ruhen relativ zueinander) und Gleitreibung (Flächen gleiten). Für beide gilt F_R = μ · F_N mit je einer eigenen Reibungszahl.',
    ),
  }),
  val({
    key: 'br-hoechstgeschwindigkeit-sicht',
    q: 'Auf einer Landstraße beträgt die Sichtweite auf ein mögliches Hindernis 60 m. Ein Fahrer hat die Reaktionszeit 1,0 s, danach bremst er mit der konstanten Verzögerung 6,0 m/s². Mit welcher Höchstgeschwindigkeit darf er fahren, damit der Anhalteweg (Reaktionsweg plus Bremsweg) die Sichtweite nicht überschreitet? Gib sie in km/h an.',
    value: 77.4,
    unit: 'km/h',
    eps: 0.4,
    explanation:
      'Der Anhalteweg ist s = v · t_R + v² / (2a) = v · 1,0 s + v² / (12 m/s²). Die Bedingung s = 60 m führt auf v² + 12 · v − 720 = 0 (v in m/s). Die positive Lösung ist v = −6 + √(36 + 720) ≈ 21,5 m/s. Das sind 21,5 · 3,6 ≈ 77,4 km/h.',
    fachwissen: fw(
      'Der Anhalteweg setzt sich aus dem Reaktionsweg v · t_R und dem Bremsweg v² / (2a) zusammen. Als Gleichung für v ist er quadratisch; man löst sie mit der Lösungsformel und verwirft die negative Lösung.',
    ),
  }),
  val({
    key: 'br-gefaelle-bremsweg',
    q: 'Derselbe Pkw bremst mit ABS aus 30 m/s auf einer Gefällestrecke von 12 % (tan α = 0,12 mit α als Neigungswinkel) bis zum Stillstand. Die Haftreibungszahl beträgt 0,80. Wie lang ist der Bremsweg? Rechne mit g = 9,81 m/s² und gib das Ergebnis in m an.',
    value: 67.9,
    unit: 'm',
    eps: 0.7,
    explanation:
      'Aus tan α = 0,12 folgen sin α = 0,1191 und cos α = 0,9929. Die Normalkraft ist m · g · cos α, die maximale Reibungskraft also 0,80 · m · g · 0,9929. Die Hangabtriebskraft m · g · 0,1191 wirkt bergab und verkleinert die Verzögerung: a = g · (μ · cos α − sin α) = 9,81 m/s² · (0,7943 − 0,1191) ≈ 6,62 m/s². Der Bremsweg ist s = v² / (2a) = 900 m²/s² / 13,25 m/s² ≈ 67,9 m, also länger als auf ebener Fahrbahn (57,3 m).',
    fachwissen: fw(
      'Auf einer geneigten Fahrbahn ist die Normalkraft F_N = m · g · cos α, die Hangabtriebskraft m · g · sin α. Beide Anteile bestimmen gemeinsam, wie stark ein Fahrzeug bremsen kann.',
    ),
  }),
  multi({
    key: 'br-multi-gefaelle',
    q: 'Ein Fahrzeug bremst mit ABS bergab. Welche Aussagen sind richtig?',
    correct: [
      'Die Hangabtriebskraft wirkt der Bremswirkung entgegen und verlängert den Bremsweg.',
      'Die Normalkraft ist kleiner als m · g, die größte Reibungskraft sinkt deshalb geringfügig.',
      'Die Verzögerung ist von der Fahrzeugmasse unabhängig, solange die Reifen die Haftgrenze nutzen.',
    ],
    wrong: [
      'Bergab ist die Normalkraft größer als m · g, deshalb verkürzt sich der Bremsweg.',
      'Die Hangabtriebskraft unterstützt das Bremsen, weil sie parallel zur Fahrbahn wirkt.',
      'Der Bremsweg hängt nur vom Neigungswinkel ab, nicht von der Anfangsgeschwindigkeit.',
    ],
    explanation:
      'Die Gewichtskraft zerlegt sich in die Normalkraft m · g · cos α und die Hangabtriebskraft m · g · sin α. Bergab zeigt die Hangabtriebskraft in Fahrtrichtung, sie treibt das Fahrzeug an und der Bremsweg wird länger. Wegen cos α < 1 ist die Normalkraft kleiner als m · g. Die Masse kürzt sich in der Bewegungsgleichung heraus, und der Bremsweg wächst mit v².',
    fachwissen: fw(
      'Bei der Zerlegung der Gewichtskraft auf einer geneigten Fahrbahn bestimmt die Komponente senkrecht zur Fahrbahn die Normalkraft, die Komponente parallel dazu liegt in der Fahrbahnebene. Die Masse tritt in beiden Anteilen als Faktor auf.',
    ),
  }),
  val({
    key: 'br-bremsscheibe-erwaermung',
    q: 'Ein Pkw (1500 kg) bremst aus 25 m/s bis zum Stillstand. 90 % der Bewegungsenergie nehmen die vier Bremsscheiben auf (je 4,0 kg Stahl mit der spezifischen Wärmekapazität 460 J/(kg·K)), sie erwärmen sich gleichmäßig. Um wie viel Kelvin steigt die Temperatur der Scheiben? Gib das Ergebnis in K an.',
    value: 57.3,
    unit: 'K',
    eps: 0.6,
    explanation:
      'Die Bewegungsenergie ist E = ½ · m · v² = ½ · 1500 kg · (25 m/s)² = 468 750 J. Davon gehen 90 % in die Scheiben: 421 875 J. Die Wärmekapazität aller Scheiben ist 16 kg · 460 J/(kg·K) = 7360 J/K. Daraus folgt ΔT = 421 875 J / 7360 J/K ≈ 57,3 K. Bei wiederholten starken Bremsungen summiert sich diese Erwärmung.',
    fachwissen: fw(
      'Beim Abbremsen wird kinetische Energie durch Reibung in innere Energie der Bremsen umgewandelt. Die Temperaturerhöhung eines Körpers der Masse m folgt aus Q = c · m · ΔT.',
    ),
  }),
  val({
    key: 'br-ableitung-bremsweg',
    q: 'Der Ort eines bremsenden Fahrzeugs wird durch s(t) = 20 m/s · t − 2,5 m/s² · t² beschrieben (t in s, s in m, Bremsbeginn bei t = 0). Bestimme mithilfe der Ableitung v = ds/dt den Zeitpunkt des Stillstands und berechne damit den Bremsweg. Gib den Bremsweg in m an.',
    value: 40,
    unit: 'm',
    eps: 0.4,
    explanation:
      'Die Geschwindigkeit ist die Ableitung: v(t) = 20 m/s − 5 m/s² · t. Stillstand bedeutet v = 0, also t = 4 s. Dann ist s(4 s) = 20 m/s · 4 s − 2,5 m/s² · (4 s)² = 80 m − 40 m = 40 m. Die Beschleunigung a = dv/dt = −5 m/s² ist konstant.',
    fachwissen: fw(
      'Die Geschwindigkeit ist die Ableitung des Ortes nach der Zeit, die Beschleunigung die Ableitung der Geschwindigkeit. Für ein Polynom s(t) = a · t + b · t² gilt v(t) = a + 2 · b · t.',
    ),
  }),
  drawR({
    key: 'br-draw-vt-abs-blockiert',
    q: 'Ein Pkw hat zu Beginn der Bremsung die Geschwindigkeit 16 m/s. Mit ABS verzögert er mit 8,0 m/s², bei blockierten Rädern nur mit 4,0 m/s². Zeichne beide Bremsungen als Strecken in ein v-t-Diagramm (t in s waagerecht, v in m/s senkrecht), jede vom Startpunkt bis zum Stillstand.',
    xRange: [0, 5],
    yRange: [0, 17],
    cell: 22,
    segments: [
      [
        [0, 16],
        [2, 0],
      ],
      [
        [0, 16],
        [4, 0],
      ],
    ],
    solution: 'Strecken (0|16) → (2|0) mit ABS und (0|16) → (4|0) bei blockierten Rädern',
    explanation:
      'Bei gleichmäßiger Verzögerung ist das v-t-Diagramm eine fallende Gerade, die Steigung ist −a. Mit 8,0 m/s² erreicht die Geschwindigkeit nach 16 / 8 = 2 s den Wert null, mit 4,0 m/s² nach 16 / 4 = 4 s. Die Fläche unter der Geraden ist der Bremsweg: 16 m mit ABS, 32 m bei blockierten Rädern.',
    fachwissen: fw(
      'Im v-t-Diagramm einer gleichmäßig verzögerten Bewegung ist die Kurve eine Gerade mit der Steigung −a. Der zurückgelegte Weg ist die Fläche zwischen der Kurve und der Zeitachse.',
    ),
    instruction: 'Zeichne die beiden Strecken mit dem Streckenwerkzeug zwischen Gitterpunkten:',
  }),
  nl({
    key: 'br-nl-aufprallgeschwindigkeit',
    q: 'Ein Fahrzeug fährt mit 20 m/s auf ein Hindernis zu und bremst mit der konstanten Verzögerung 4,0 m/s². Ordne jeder Entfernung, in der die Bremsung beginnt, die Geschwindigkeit zu, mit der es am Hindernis ankommt (Zahlengerade in m/s).',
    min: 0,
    max: 20,
    step: 1,
    labelEvery: 5,
    snap: 1,
    items: [
      { id: 'a', label: '18 m', value: 16 },
      { id: 'b', label: '32 m', value: 12 },
      { id: 'c', label: '42 m', value: 8 },
    ],
    solution: '18 m: 16 m/s; 32 m: 12 m/s; 42 m: 8 m/s',
    explanation:
      'Aus v² = v₀² − 2 · a · s folgt v = √(400 m²/s² − 8 m/s² · s). Bei 18 m ist v² = 256 und v = 16 m/s, bei 32 m ist v² = 144 und v = 12 m/s, bei 42 m ist v² = 64 und v = 8 m/s. Die Geschwindigkeit nimmt nicht gleichmäßig mit der Strecke ab, weil sie mit der Wurzel zusammenhängt.',
    fachwissen: fw(
      'Für eine gleichmäßig verzögerte Bewegung gilt der zeitfreie Zusammenhang v² = v₀² − 2 · a · s. Er verknüpft Geschwindigkeit und Weg, ohne dass man die Zeit kennen muss.',
    ),
    instruction: 'Ziehe jede Entfernung auf die passende Aufprallgeschwindigkeit:',
  }),
  cause({
    key: 'br-cause-aenderungen',
    q: 'Der Anhalteweg setzt sich aus Reaktionsweg und Bremsweg zusammen. Ordne jeder Veränderung ihre Folge zu.',
    pairs: [
      [
        'Die Fahrbahn wird nass, die Haftreibungszahl sinkt von 0,80 auf 0,50.',
        'Der Bremsweg wird 1,6-mal so lang, der Reaktionsweg bleibt gleich.',
      ],
      [
        'Die Reaktionszeit wächst durch Ablenkung um 0,5 s.',
        'Der Reaktionsweg wächst um v · 0,5 s, der Bremsweg bleibt gleich.',
      ],
      [
        'Die Anfangsgeschwindigkeit verdoppelt sich.',
        'Der Bremsweg wird viermal, der Reaktionsweg doppelt so lang.',
      ],
    ],
    extra: 'Die Fahrzeugmasse verdoppelt sich, der Bremsweg wird doppelt so lang.',
    leftTitle: 'Veränderung',
    rightTitle: 'Folge für den Anhalteweg',
    explanation:
      'Der Bremsweg s = v² / (2 · μ · g) ist umgekehrt proportional zur Reibungszahl: 0,80 / 0,50 = 1,6. Der Reaktionsweg v · t_R ändert sich nur mit der Geschwindigkeit und der Reaktionszeit. Verdoppelt man v, verdoppelt sich der Reaktionsweg, der Bremsweg wächst mit v² auf das Vierfache. Die Masse kürzt sich aus der Bewegungsgleichung heraus und beeinflusst den Bremsweg nicht.',
    fachwissen: fw(
      'Reaktionsweg und Bremsweg hängen auf verschiedene Weise von den Größen der Fahrsituation ab. Der Reaktionsweg ist das Produkt aus Geschwindigkeit und Reaktionszeit, beim Bremsweg treten Geschwindigkeit und Reibungszahl auf.',
    ),
  }),
  sort({
    key: 'br-sort-anhalteweg',
    q: 'Vier Fahrsituationen werden verglichen (Reaktionszeit 1,0 s, g = 9,81 m/s², Bremsung mit ABS an der Haftgrenze). Ordne sie nach der Länge des Anhaltewegs, beginne mit dem kürzesten.',
    labels: [
      'v = 14 m/s, μ_H = 0,80',
      'v = 14 m/s, μ_H = 0,40',
      'v = 20 m/s, μ_H = 0,80',
      'v = 20 m/s, μ_H = 0,40',
    ],
    explanation:
      'Der Anhalteweg ist s = v · 1,0 s + v² / (2 · μ_H · g). Für 14 m/s und 0,80 ergibt sich 14 m + 12,5 m ≈ 26,5 m, für 14 m/s und 0,40 ergibt sich 14 m + 25,0 m ≈ 39,0 m. Bei 20 m/s und 0,80 sind es 20 m + 25,5 m ≈ 45,5 m, bei 20 m/s und 0,40 sind es 20 m + 51,0 m ≈ 71,0 m. Eine niedrigere Reibungszahl und eine höhere Geschwindigkeit verlängern den Weg.',
    fachwissen: fw(
      'Der Anhalteweg besteht aus dem Reaktionsweg v · t_R und dem Bremsweg v² / (2 · a). Bei einer Bremsung an der Haftgrenze ist a = μ_H · g.',
    ),
  }),
  sort({
    key: 'br-sort-fahrbahnzustand',
    q: 'Ein Pkw bremst mit ABS an der Haftgrenze auf vier verschiedenen ebenen Fahrbahnen (gleiche Reifen, gleiche Anfangsgeschwindigkeit). Ordne die Fahrbahnen nach der größtmöglichen Verzögerung, beginne mit der größten.',
    labels: ['Trockener Asphalt', 'Nasser Asphalt', 'Festgefahrener Schnee', 'Glatteis'],
    explanation:
      'Die größtmögliche Verzögerung ist a = μ_H · g, sie wächst also mit der Haftreibungszahl. Typische Größenordnungen sind etwa 0,8 für trockenen Asphalt, 0,5 für nassen Asphalt, 0,2 für festgefahrenen Schnee und höchstens 0,1 für Glatteis. Die Reihenfolge der Bremswege ist die umgekehrte.',
    fachwissen: fw(
      'Die Haftreibungszahl hängt vom Paar Reifen und Fahrbahn und von der Oberfläche ab, etwa von Wasser oder Eis als Zwischenschicht. Auf ebener Fahrbahn bestimmt sie zusammen mit g die größtmögliche Bremskraft je Masse.',
    ),
  }),
  pairs({
    key: 'br-pairs-begriffe',
    q: 'Ordne jedem Begriff die passende Bedeutung zu.',
    pairs: [
      [
        'Haftreibungszahl μ_H',
        'Grenzwert des Verhältnisses von Reibungskraft zu Normalkraft, solange die Flächen aufeinander haften',
      ],
      [
        'Gleitreibungszahl μ_G',
        'Verhältnis von Reibungskraft zu Normalkraft bei Flächen, die aufeinander gleiten',
      ],
      [
        'Reaktionsweg',
        'Strecke, die das Fahrzeug während der Reaktionszeit mit unveränderter Geschwindigkeit zurücklegt',
      ],
      [
        'Bremsweg',
        'Strecke vom Beginn der Bremswirkung bis zum Stillstand des Fahrzeugs',
      ],
    ],
    extra: 'Strecke vom Erkennen der Gefahr bis zum Stillstand des Fahrzeugs',
    explanation:
      'Die Haftreibungszahl legt fest, wie groß die Reibungskraft höchstens werden kann, solange nichts rutscht. Die Gleitreibungszahl gilt bei rutschenden Flächen und ist kleiner. Der Reaktionsweg entsteht, bevor die Bremse wirkt, der Bremsweg danach. Die Strecke vom Erkennen der Gefahr bis zum Stillstand ist der Anhalteweg, also die Summe beider.',
    fachwissen: fw(
      'Beim Anhalten eines Fahrzeugs unterscheidet man die Phase vor Beginn der Bremswirkung von der Phase mit Bremswirkung. Für die Reibung zwischen Reifen und Fahrbahn verwendet man je nach Bewegungszustand verschiedene Reibungszahlen.',
    ),
  }),
  mc({
    key: 'br-mc-masse-unabhaengig',
    q: 'Ein Transporter fährt einmal leer und einmal voll beladen (doppelte Masse) mit ABS an der Haftgrenze aus derselben Geschwindigkeit auf trockener Fahrbahn. Wie unterscheiden sich die Bremswege?',
    correct:
      'Sie sind gleich, denn Masse und Reibungskraft wachsen im selben Verhältnis und die Verzögerung bleibt unverändert.',
    wrong: [
      'Der beladene Transporter braucht den doppelten Bremsweg, weil seine Bewegungsenergie doppelt so groß ist.',
      'Der beladene Transporter braucht den halben Bremsweg, weil er mit größerer Normalkraft auf die Fahrbahn drückt.',
      'Der beladene Transporter braucht den vierfachen Bremsweg, weil Bewegungsenergie und Masse quadratisch eingehen.',
    ],
    explanation:
      'Die größte Reibungskraft ist μ · m · g und wächst wie die Masse. Die Verzögerung a = F / m = μ · g hängt deshalb nicht von der Masse ab, und damit ist der Bremsweg v² / (2 · μ · g) derselbe. In der Praxis muss die Bremsanlage die größere Energie aufnehmen können; sie überhitzt beim beladenen Fahrzeug eher, aber der Bremsweg an der Haftgrenze bleibt gleich.',
    fachwissen: fw(
      'Die größte Haftreibungskraft ist proportional zur Normalkraft und damit zur Masse. Nach dem Grundgesetz der Mechanik teilt man die Kraft durch die Masse, um die Beschleunigung zu erhalten.',
    ),
  }),
  mc({
    key: 'br-mc-energie-quadrat',
    q: 'Bei doppelter Anfangsgeschwindigkeit und gleicher Reibungskraft wird der Bremsweg viermal so lang. Wie lässt sich das mit der Energie begründen?',
    correct:
      'Die Bewegungsenergie wächst mit v² und wird durch die Reibungsarbeit F · s abgebaut, daher ist s proportional zu v².',
    wrong: [
      'Bei doppelter Geschwindigkeit halbiert sich die Reibungskraft, deshalb muss der Weg viermal so lang sein.',
      'Der Luftwiderstand wächst quadratisch mit v und übernimmt dann den größten Teil der gesamten Bremswirkung.',
      'Die Reaktionszeit verdoppelt sich bei doppeltem Tempo, und der Bremsweg wächst deshalb quadratisch mit ihr.',
    ],
    explanation:
      'Die Reibungsarbeit F · s muss die Bewegungsenergie ½ · m · v² aufbrauchen. Setzt man beide gleich, folgt s = m · v² / (2 · F). Bei gleicher Kraft F ist s proportional zu v²: Doppelte Geschwindigkeit bedeutet vierfache Energie und damit vierfachen Weg.',
    fachwissen: fw(
      'Die kinetische Energie eines Körpers ist E = ½ · m · v². Wird sie vollständig durch die Arbeit W = F · s einer konstanten Kraft abgebaut, ergibt sich der Weg aus der Gleichheit beider Größen.',
    ),
  }),
  mc({
    key: 'br-mc-fading',
    q: 'Auf einer langen Gefällestrecke (Passstraße) bremst ein Fahrer wiederholt stark. Später wird der Bremsweg länger, obwohl er das Pedal gleich stark tritt. Was ist die wahrscheinlichste Ursache?',
    correct:
      'Überhitzte Beläge und Scheiben verlieren Reibwert (Fading), die Bremskraft sinkt trotz gleicher Pedalkraft.',
    wrong: [
      'Die Reifen verlieren durch Erwärmung ihre Haftreibung auf der Fahrbahn, die Bremsanlage ist unbeteiligt.',
      'Die Fahrzeugmasse nimmt durch aufgenommene Wärme merklich zu, deshalb verlängert sich der Bremsweg.',
      'Durch die entstehende Wärme steigt die Bewegungsenergie des Fahrzeugs, deshalb muss mehr Energie abgebaut werden.',
    ],
    explanation:
      'Beim Bremsen entsteht Reibungswärme. Werden Beläge und Scheiben zu heiß, sinkt der Reibwert zwischen ihnen: Die Bremskraft fällt trotz gleicher Pedalkraft ab. Diese Erscheinung heißt Fading. Die Wärme entsteht aus der Bewegungsenergie und erhöht sie nicht, und die Reifen werden von den Bremsscheiben kaum erwärmt.',
    fachwissen: fw(
      'Beim Bremsen wird Bewegungsenergie durch Reibung zwischen Belag und Scheibe in innere Energie umgewandelt. Die Bremskraft am Rad entsteht an dieser Reibstelle.',
    ),
  }),
  multi({
    key: 'br-multi-reaktionsweg',
    q: 'Welche Aussagen zum Reaktionsweg sind richtig?',
    correct: [
      'Er ist das Produkt aus Geschwindigkeit und Reaktionszeit und hängt nicht von der Fahrbahn ab.',
      'Er wächst linear mit der Geschwindigkeit, solange die Reaktionszeit gleich bleibt.',
      'Ablenkung oder Müdigkeit verlängern die Reaktionszeit und damit den Reaktionsweg.',
    ],
    wrong: [
      'Er wächst mit dem Quadrat der Geschwindigkeit, weil das Fahrzeug währenddessen beschleunigt.',
      'ABS verkürzt den Reaktionsweg, weil die Bremse schneller anspricht.',
      'Er ist auf nasser Fahrbahn länger, weil die Haftreibung dort kleiner ist.',
    ],
    explanation:
      'Während der Reaktionszeit bewegt sich das Fahrzeug unverändert weiter, der Weg ist v · t_R. Er hängt weder von der Reibung noch von der Bremsanlage ab, wohl aber von der Reaktionszeit des Fahrers. ABS wirkt erst nach Beginn der Bremsung, und die Reibungszahl bestimmt nur den Bremsweg.',
    fachwissen: fw(
      'Beim Anhalten unterscheidet man die Phase vor dem Beginn der Bremswirkung von der Phase mit Bremswirkung. Der Reaktionsweg gehört zur ersten Phase.',
    ),
  }),
)

// ─── 2) pn-Übergang ──────────────────────────────────────────────────────────

const LED_POLUNG_HINWEIS =
  ' Polung: Das Dreieck im Symbol der Diode zeigt in ihre Durchlassrichtung. Die technische Stromrichtung verläuft außerhalb der Batterie vom Pluspol zum Minuspol. Eine falsch gepolte Diode sperrt.'

const diode: Topic['generate'] = mixedVariants(
  val({
    key: 'di-diffusionsspannung',
    q: 'Ein Siliziumkristall ist auf der p-Seite mit N_A = 10¹⁶ cm⁻³ und auf der n-Seite mit N_D = 10¹⁷ cm⁻³ dotiert. Die Eigenleitungsdichte beträgt n_i = 10¹⁰ cm⁻³, die Temperaturspannung U_T = 25,9 mV. Berechne die Diffusionsspannung des pn-Übergangs. Gib sie in V an.',
    value: 0.775,
    unit: 'V',
    eps: 0.005,
    explanation:
      'Es ist N_A · N_D / n_i² = 10¹⁶ · 10¹⁷ / 10²⁰ = 10¹³ und ln(10¹³) = 13 · 2,3026 ≈ 29,93. Damit ergibt sich U_D = 25,9 mV · 29,93 ≈ 775 mV = 0,775 V. Die Diffusionsspannung hängt nur logarithmisch von den Dotierungen ab und liegt bei Silizium im Bereich von etwa 0,6 V bis 0,9 V.',
    fachwissen: fw(
      'Die Diffusionsspannung eines pn-Übergangs im Gleichgewicht ist U_D = U_T · ln(N_A · N_D / n_i²). Dabei sind N_A und N_D die Dichten der Akzeptoren und Donatoren und n_i die Eigenleitungsdichte.',
    ),
  }),
  mc({
    key: 'di-mc-dotierung-verdoppelt',
    q: 'Die Donatordichte N_D auf der n-Seite eines Siliziumübergangs wird verdoppelt, alles andere bleibt gleich. Wie ändert sich die Diffusionsspannung?',
    correct:
      'Sie steigt nur um U_T · ln 2 ≈ 18 mV, weil sie logarithmisch von der Dotierung abhängt.',
    wrong: [
      'Sie verdoppelt sich, weil die Diffusionsspannung proportional zur Donatordichte ist.',
      'Sie bleibt unverändert, weil allein die Akzeptordichte die Diffusionsspannung bestimmt.',
      'Sie halbiert sich, weil mehr Donatoren die Potentialbarriere am Übergang abbauen.',
    ],
    explanation:
      'Aus U_D = U_T · ln(N_A · N_D / n_i²) folgt: Eine Verdopplung von N_D addiert U_T · ln 2 = 25,9 mV · 0,693 ≈ 18 mV zur Diffusionsspannung. Weil der Logarithmus langsam wächst, ändert selbst eine zehnfache Dotierung die Spannung nur um U_T · ln 10 ≈ 60 mV.',
    fachwissen: fw(
      'Die Diffusionsspannung eines pn-Übergangs im Gleichgewicht ist U_D = U_T · ln(N_A · N_D / n_i²) mit der Temperaturspannung U_T = 25,9 mV bei 300 K. Dabei sind N_A und N_D die Dotierdichten und n_i die Eigenleitungsdichte.',
    ),
  }),
  val({
    key: 'di-breite-sperrspannung',
    q: 'Die Raumladungszone einer Diode (Diffusionsspannung 0,65 V) ist ohne äußere Spannung 0,50 µm breit. Nun wird eine Sperrspannung von 3,3 V angelegt. Wie breit ist die Zone dann? Gib die Breite in µm an.',
    value: 1.23,
    unit: 'µm',
    eps: 0.02,
    explanation:
      'Die Breite wächst mit der Wurzel aus der Gesamtspannung über dem Übergang: w = w₀ · √((U_D + U_R) / U_D) = 0,50 µm · √(3,95 V / 0,65 V) = 0,50 µm · √6,077 ≈ 0,50 µm · 2,465 ≈ 1,23 µm. Die Zone ist mehr als doppelt so breit wie im Gleichgewicht.',
    fachwissen: fw(
      'Bei einem einseitig oder beidseitig dotierten pn-Übergang wächst die Breite der Raumladungszone proportional zur Wurzel aus der Summe von Diffusionsspannung und angelegter Sperrspannung. Ohne äußere Spannung hat sie die Breite w₀.',
    ),
  }),
  val({
    key: 'di-shockley-strom',
    q: 'Für eine Siliziumdiode gilt die Kennlinie I = I_S · (e^(U / U_T) − 1) mit dem Sättigungsstrom I_S = 1,0 pA = 10⁻¹² A und U_T = 25,9 mV. Welche Stromstärke fließt bei der Durchlassspannung 0,600 V? Gib sie in mA an.',
    value: 11.5,
    unit: 'mA',
    eps: 0.2,
    explanation:
      'Der Exponent ist U / U_T = 0,600 V / 0,0259 V ≈ 23,17. Damit ist e^23,17 ≈ 1,15·10¹⁰; die „−1“ spielt hier keine Rolle. Es folgt I ≈ 10⁻¹² A · 1,15·10¹⁰ ≈ 1,15·10⁻² A = 11,5 mA. Schon 0,1 V mehr würden den Strom auf das etwa 47-Fache erhöhen.',
    fachwissen: fw(
      'Die Shockley-Gleichung I = I_S · (e^(U / U_T) − 1) beschreibt den Strom durch einen pn-Übergang. Bei Sperrspannung strebt der Strom gegen −I_S, in Durchlassrichtung wächst er exponentiell mit der Spannung.',
    ),
  }),
  val({
    key: 'di-spannung-pro-dekade',
    q: 'Im Durchlassbereich folgt der Strom einer Siliziumdiode der Beziehung I ∼ e^(U / U_T) mit U_T = 25,9 mV. Um welche Spannung muss man die Durchlassspannung erhöhen, damit der Strom auf das Zehnfache steigt? Gib sie in mV an.',
    value: 59.6,
    unit: 'mV',
    eps: 0.6,
    explanation:
      'Aus I₂ / I₁ = e^(ΔU / U_T) = 10 folgt ΔU = U_T · ln 10 = 25,9 mV · 2,3026 ≈ 59,6 mV. Etwa 60 mV mehr Spannung bedeuten also zehnmal so viel Strom; deshalb wirkt die Durchlassspannung einer Diode über viele Größenordnungen des Stroms nahezu konstant.',
    fachwissen: fw(
      'Bei exponentiellem Zusammenhang führt dieselbe Spannungsänderung immer zum selben Stromfaktor. Der Faktor e^(ΔU / U_T) hängt nur von der Änderung ΔU ab, nicht vom Ausgangswert.',
    ),
  }),
  val({
    key: 'di-ersatzmodell-strom',
    q: 'Eine Diode wird durch das Ersatzmodell beschrieben: Unterhalb der Schwellspannung 0,60 V fließt kein Strom, darüber verhält sich die Diode wie ein Widerstand von 10 Ω (Durchlasswiderstand) in Reihe zur Schwellspannung. Die Diode liegt mit einem Vorwiderstand von 90 Ω an 5,0 V in Durchlassrichtung. Wie groß ist die Stromstärke? Gib sie in mA an.',
    value: 44,
    unit: 'mA',
    eps: 0.5,
    explanation:
      'Die Spannung über dem Übergang beträgt 0,60 V plus den Spannungsabfall am Durchlasswiderstand. Für die Reihenschaltung gilt 5,0 V − 0,60 V = (90 Ω + 10 Ω) · I, also I = 4,4 V / 100 Ω = 0,044 A = 44 mA. Die Diode selbst liegt dann bei 0,60 V + 10 Ω · 44 mA = 1,04 V.',
    fachwissen: fw(
      'Das Ersatzmodell mit Schwellspannung U_S und Durchlasswiderstand r_D ersetzt die gekrümmte Kennlinie durch zwei Geradenstücke: null Strom unterhalb von U_S und eine Gerade mit der Steigung 1 / r_D darüber. Mit ihm lässt sich eine Reihenschaltung wie ein ohmscher Kreis berechnen.',
    ),
  }),
  drawR({
    key: 'di-draw-ersatzkennlinie',
    q: 'Zeichne die Kennlinie des Ersatzmodells einer Diode mit der Schwellspannung 0,60 V und dem Durchlasswiderstand 10 Ω als Streckenzug. Waagerecht ist die Spannung in Vielfachen von 0,1 V aufgetragen, senkrecht der Strom in Vielfachen von 10 mA. Der Streckenzug soll von der Spannung 0 bis 1,0 V reichen.',
    xRange: [0, 10],
    yRange: [0, 5],
    cell: 28,
    segments: [
      [
        [0, 0],
        [6, 0],
      ],
      [
        [6, 0],
        [10, 4],
      ],
    ],
    solution: 'Strecken (0|0) → (6|0) und (6|0) → (10|4)',
    explanation:
      'Bis zur Schwellspannung 0,60 V (6 Kästchen) fließt kein Strom: Die Kennlinie verläuft waagerecht auf der Spannungsachse. Danach steigt sie linear mit der Steigung 1 / 10 Ω: Bei 1,0 V ist der Strom (1,0 V − 0,60 V) / 10 Ω = 40 mA, das sind 4 Kästchen senkrecht.',
    fachwissen: fw(
      'Die Steigung einer Strom-Spannungs-Kennlinie ist der Kehrwert eines Widerstands. Beim Zeichnen muss man Einheiten der Achsen in Kästchen umrechnen.',
    ),
    instruction: 'Zeichne die beiden Strecken mit dem Streckenwerkzeug zwischen Gitterpunkten:',
  }),
  pairs({
    key: 'di-pairs-raumladung',
    q: 'Am pn-Übergang bildet sich eine Raumladungszone. Ordne jedem Bereich bzw. jeder Eigenschaft die passende Beschreibung zu.',
    pairs: [
      [
        'p-seitiger Teil der Zone',
        'Negativ geladene, ortsfeste Akzeptorionen ohne bewegliche Löcher',
      ],
      [
        'n-seitiger Teil der Zone',
        'Positiv geladene, ortsfeste Donatorionen ohne bewegliche Elektronen',
      ],
      [
        'Elektrisches Feld in der Zone',
        'Zeigt von der n-Seite zur p-Seite und bremst die Diffusion',
      ],
    ],
    extra: 'Bewegliche Elektronen, die sich ungehindert zur p-Seite bewegen',
    explanation:
      'Löcher diffundieren von der p- zur n-Seite und Elektronen umgekehrt; sie rekombinieren, und es bleiben ortsfeste Ionen zurück: negative Akzeptorionen auf der p-Seite, positive Donatorionen auf der n-Seite. Das Feld dieser Ladungen zeigt von Plus (n) nach Minus (p) und wirkt der Diffusion der Majoritätsträger entgegen. Bewegliche Ladungsträger fehlen in der Zone weitgehend.',
    fachwissen: fw(
      'Beim Zusammenfügen von p- und n-Gebiet diffundieren Ladungsträger über die Grenze und rekombinieren. Zurück bleiben die ortsfesten Ionen des Gitters, die ein elektrisches Feld aufbauen.',
    ),
  }),
  cause({
    key: 'di-cause-aenderungen',
    q: 'Ein Siliziumübergang wird in jeweils einer Größe verändert, alles andere bleibt gleich. Ordne jeder Änderung ihre Folge zu.',
    pairs: [
      [
        'Beide Dotierungen N_A und N_D werden verzehnfacht.',
        'Die Diffusionsspannung steigt um etwa 0,12 V, die Raumladungszone wird schmaler.',
      ],
      [
        'Die Temperatur steigt bei gleichen Dotierungen.',
        'Die Eigenleitungsdichte n_i wächst stark, die Diffusionsspannung sinkt.',
      ],
      [
        'Die Fläche des Übergangs wird verdoppelt.',
        'Diffusionsspannung und Breite bleiben gleich, Sättigungsstrom und Kapazität verdoppeln sich.',
      ],
      [
        'Die Durchlassspannung nähert sich der Diffusionsspannung.',
        'Die Potentialbarriere U_D − U wird klein, die Zone wird schmal und der Strom steigt stark an.',
      ],
    ],
    extra: 'Die Diffusionsspannung wächst proportional zu den Dotierungen, die Zone wird breiter.',
    leftTitle: 'Änderung',
    rightTitle: 'Folge',
    explanation:
      'Bei verzehnfachten Dotierungen steigt das Produkt N_A · N_D auf das Hundertfache, die Diffusionsspannung wächst um U_T · ln 100 ≈ 0,12 V, und die höhere Ionendichte macht die Zone schmaler. Eine höhere Temperatur vergrößert n_i² im Nenner des Logarithmus stark, deshalb sinkt U_D. Eine doppelte Fläche verdoppelt alle Größen, die proportional zu A sind (Sättigungsstrom, Kapazität), ändert aber nichts an Spannung und Breite. Nähert sich die Durchlassspannung der Diffusionsspannung, bleibt von der Barriere wenig übrig. Die Abhängigkeit von den Dotierungen ist logarithmisch, nicht proportional.',
    fachwissen: fw(
      'Diffusionsspannung, Breite der Raumladungszone, Sättigungsstrom und Kapazität hängen von unterschiedlichen Größen des Übergangs ab: von Dotierungen, Temperatur, Fläche und angelegter Spannung. Jede dieser Größen wirkt auf andere Eigenschaften.',
    ),
  }),
  multi({
    key: 'di-multi-sperrschichtkapazitaet',
    q: 'Eine Diode wird in Sperrrichtung betrieben und die Raumladungszone mit ihren ortsfesten Ionen als Plattenkondensator betrachtet. Welche Aussagen zu dieser Sperrschichtkapazität sind richtig?',
    correct: [
      'Der Plattenabstand ist die Breite w der Zone, die Kapazität ist C = ε₀ · ε_r · A / w.',
      'Mit wachsender Sperrspannung wird die Zone breiter und die Kapazität kleiner.',
      'Eine Kapazitätsdiode nutzt diese Spannungsabhängigkeit, um einen Schwingkreis abzustimmen.',
    ],
    wrong: [
      'Mit wachsender Sperrspannung wird die Zone schmaler und die Kapazität größer, weil mehr Ladung gespeichert wird.',
      'Die Kapazität hängt nicht von der Sperrspannung ab, weil allein die Fläche A sie festlegt.',
      'In Durchlassrichtung ist die Zone breiter als in Sperrrichtung, deshalb ist dort die Kapazität kleiner.',
    ],
    explanation:
      'Die ortsfesten Ionen beider Seiten tragen entgegengesetzte Ladung und bilden mit der Breite w der Zone einen Plattenkondensator ohne bewegliche Ladungsträger dazwischen. Weil w mit der Sperrspannung wie √(U_D + U_R) wächst, sinkt C = ε₀ · ε_r · A / w. Genau das nutzt eine Kapazitätsdiode zum Abstimmen eines Schwingkreises. In Durchlassrichtung ist die Zone dagegen schmaler.',
    fachwissen: fw(
      'Für einen Plattenkondensator gilt C = ε₀ · ε_r · A / d mit der Fläche A und dem Plattenabstand d. Die Breite der Raumladungszone eines pn-Übergangs hängt von der angelegten Spannung ab.',
    ),
  }),
  multi({
    key: 'di-multi-gleichgewicht',
    q: 'Welche Aussagen zum pn-Übergang ohne äußere Spannung (Gleichgewicht) sind richtig?',
    correct: [
      'Die Raumladungszone enthält kaum bewegliche Ladungsträger, ihre ortsfesten Ionen erzeugen ein Feld von der n- zur p-Seite.',
      'Diffusionsstrom und Feldstrom sind gleich groß, deshalb fließt insgesamt kein Strom.',
      'Je höher die Dotierung, desto schmaler ist die Raumladungszone.',
    ],
    wrong: [
      'Das Feld der Zone treibt Löcher zur n-Seite und verstärkt damit die Diffusion.',
      'Die Zone wird mit der Zeit immer breiter, bis die Diode vollständig sperrt.',
      'Im Gleichgewicht fließt ein dauernder Strom, der die Diode erwärmt.',
    ],
    explanation:
      'Im Gleichgewicht bremst das Feld der ortsfesten Ionen die weitere Diffusion, bis Diffusions- und Feldstrom sich aufheben und die Breite konstant bleibt. Bei höherer Dotierung genügt eine dünnere Schicht, um dieselbe Ladung zu enthalten, die Zone ist also schmaler. Ein dauernder Strom würde Energie liefern, ohne dass sie zugeführt wird, und tritt nicht auf.',
    fachwissen: fw(
      'Ein Gleichgewicht ist ein Zustand, in dem sich gegenläufige Vorgänge genau aufheben. Am pn-Übergang treten die Diffusion der Majoritätsträger und der Feldstrom der Minoritätsträger auf.',
    ),
  }),
  mc({
    key: 'di-mc-durchlassspannung-konstant',
    q: 'Eine Siliziumdiode liegt in Reihe mit einem Widerstand in Durchlassrichtung an einer Spannungsquelle. Die Quellenspannung wird von 5 V auf 10 V erhöht. Wie verhält sich die Spannung an der Diode?',
    correct:
      'Sie steigt nur um wenige Hundertstel Volt; fast die gesamte Erhöhung fällt am Vorwiderstand ab.',
    wrong: [
      'Sie verdoppelt sich, weil Spannung und Strom an der Diode zueinander proportional sind.',
      'Sie bleibt exakt gleich, weil eine Diode stets eine feste, vom Strom unabhängige Spannung hat.',
      'Sie sinkt, weil mehr Strom die Raumladungszone verbreitert und die Diode hochohmiger macht.',
    ],
    explanation:
      'Der Strom hängt exponentiell von der Diodenspannung ab. Verdoppelt sich der Strom etwa, steigt die Diodenspannung nur um U_T · ln 2 ≈ 18 mV. Die Diodenspannung bleibt also nahe bei 0,6 bis 0,7 V, und die zusätzliche Quellenspannung fällt am Widerstand ab. Eine absolut feste Spannung wäre ein Idealisierungsfall.',
    fachwissen: fw(
      'In Durchlassrichtung wächst der Strom einer Diode exponentiell mit der Spannung. In einer Reihenschaltung teilt sich die Quellenspannung auf Diode und Vorwiderstand auf.',
    ),
  }),
  sort({
    key: 'di-sort-entstehung',
    q: 'Beim Zusammenfügen eines p- und eines n-dotierten Kristalls entsteht die Raumladungszone. Ordne die Vorgänge in ihrer zeitlichen Abfolge, beginne mit dem ersten.',
    labels: [
      'An der Grenzfläche besteht ein Gefälle der Elektronen- und der Löcherdichte',
      'Elektronen diffundieren zur p-Seite, Löcher zur n-Seite',
      'Die Ladungsträger rekombinieren; ortsfeste Donator- und Akzeptorionen bleiben zurück',
      'Die Raumladung dieser Ionen baut ein elektrisches Feld in der Zone auf',
      'Diffusion und Feldstrom gleichen sich aus, die Breite bleibt konstant',
    ],
    explanation:
      'Das Dichtegefälle treibt die Ladungsträger über die Grenze (Diffusion). Dort rekombinieren sie, und es bleiben die Ionen zurück, die nicht mehr durch bewegliche Ladungen neutralisiert sind. Deren Raumladung erzeugt das Feld, das die Diffusion bremst. Zum Schluss herrscht Gleichgewicht, und die Zone wächst nicht weiter.',
    fachwissen: fw(
      'Die Entstehung der Raumladungszone ist eine Ursache-Wirkung-Kette, in der jeder Vorgang den nächsten auslöst. Dichteunterschiede wirken dabei als Antrieb der Ladungsträgerbewegung.',
    ),
  }),
  circuit({
    key: 'di-bau-kennlinienmessung',
    q: 'Baue die Schaltung zur Messung einer Durchlasskennlinie: Die Diode D1 (hier als LED dargestellt; sie wird wie eine Siliziumdiode in Durchlassrichtung betrieben, hat aber eine höhere Durchlassspannung) liegt in Reihe mit dem Vorwiderstand R1 und dem Amperemeter A1. Das Voltmeter V1 misst die Spannung unmittelbar an der Diode.',
    cols: 4,
    rows: 3,
    stock: [
      { kind: 'battery', id: 'B' },
      { kind: 'resistor', id: 'R1', label: 'R1' },
      { kind: 'led', id: 'D1', label: 'D1' },
      { kind: 'ammeter', id: 'A1', label: 'A' },
      { kind: 'voltmeter', id: 'V1', label: 'V' },
      { kind: 'tee', id: 't1' },
      { kind: 'tee', id: 't2' },
      { kind: 'corner', id: 'c1' },
      { kind: 'corner', id: 'c2' },
      { kind: 'corner', id: 'c3' },
      { kind: 'corner', id: 'c4' },
    ],
    requires: [
      { type: 'closedLoop', through: ['D1', 'R1', 'A1'] },
      { type: 'series', a: 'R1', b: 'A1' },
      { type: 'parallel', a: 'V1', b: 'D1' },
      { type: 'noShortCircuit' },
    ],
    reference: [
      { id: 'c1', col: 0, row: 0, rot: 1 },
      { id: 'B', col: 0, row: 1, rot: 1 },
      { id: 'c2', col: 0, row: 2 },
      { id: 'R1', col: 1, row: 0 },
      { id: 't1', col: 2, row: 0 },
      { id: 'c3', col: 3, row: 0, rot: 2 },
      { id: 'V1', col: 2, row: 1, rot: 1 },
      { id: 'D1', col: 3, row: 1, rot: 1 },
      { id: 'A1', col: 1, row: 2 },
      { id: 't2', col: 2, row: 2, rot: 2 },
      { id: 'c4', col: 3, row: 2, rot: 3 },
    ],
    solution:
      'Batterie, Vorwiderstand R1, Diode D1 (in Durchlassrichtung) und Amperemeter A1 bilden einen Kreis; das Voltmeter V1 liegt parallel zur Diode.',
    explanation:
      'Der Strom durch die Diode wird mit dem Amperemeter im Kreis gemessen, die Spannung an der Diode mit dem parallel geschalteten Voltmeter. Der Vorwiderstand begrenzt den Strom. Die Diode muss in Durchlassrichtung liegen, also mit der Anode zur Pluspol-Seite der Batterie, sonst sperrt sie und es fließt praktisch kein Strom.',
    fachwissen: fw(
      'Für eine Kennlinie misst man gleichzeitig die Spannung am Bauteil und den Strom durch das Bauteil. Ein Vorwiderstand begrenzt den Strom, damit die Diode nicht überlastet wird.',
    ),
    instruction: CIRCUIT_DEFAULT_INSTRUCTION + LED_POLUNG_HINWEIS,
  }),
  meter({
    key: 'di-meter-durchlassspannung',
    mode: 'read',
    instrument: 'voltmeter',
    q: 'Bei der Messung der Durchlasskennlinie einer Siliziumdiode zeigt das Voltmeter die Spannung zwischen Anode und Kathode. Lies den Messwert ab.',
    min: 0,
    max: 1,
    majorStep: 0.2,
    minorStep: 0.02,
    unit: 'V',
    value: 0.62,
    range: 'Messbereich 0 … 1 V',
    solution: '0,62 V',
    explanation:
      'Zwischen zwei Zahlenmarken (Abstand 0,2 V) liegen zehn Abschnitte, ein Abschnitt steht also für 0,02 V. Der Zeiger steht einen Abschnitt hinter der Marke 0,6: 0,60 V + 0,02 V = 0,62 V. Das ist ein typischer Wert für eine Siliziumdiode im Durchlassbereich.',
    fachwissen: fw(
      'Beim Ablesen eines Zeigerinstruments bestimmt man zuerst, wofür ein Abschnitt zwischen zwei Zahlenmarken steht. Dann zählt man die Abschnitte ab der nächsten Marke.',
    ),
  }),
  pairs({
    key: 'di-pairs-diodentypen',
    q: 'Dioden nutzen verschiedene Eigenschaften des pn-Übergangs. Ordne jedem Bauelement sein Funktionsprinzip zu.',
    pairs: [
      [
        'Z-Diode',
        'Wird in Sperrrichtung im Durchbruch betrieben und hält dort die Spannung nahezu konstant.',
      ],
      [
        'Leuchtdiode',
        'In Durchlassrichtung rekombinieren Elektronen und Löcher und geben die Energie als Photon ab.',
      ],
      [
        'Fotodiode in Sperrrichtung',
        'Licht erzeugt Paare in der Raumladungszone, der Sperrstrom wächst mit der Beleuchtung.',
      ],
    ],
    extra: 'Ein kleiner Basisstrom steuert einen großen Strom zwischen Emitter und Kollektor.',
    explanation:
      'Die Z-Diode nutzt den Durchbruch gezielt: Über einen weiten Strombereich ändert sich die Spannung kaum. Bei der Leuchtdiode setzt die Rekombination Energie in Form von Licht frei. Bei der Fotodiode trennt das Feld der Raumladungszone die durch Licht erzeugten Paare, der Strom wächst mit der Lichtstärke. Die Steuerung eines großen Stroms durch einen kleinen Basisstrom ist das Prinzip des Transistors, nicht einer Diode.',
    fachwissen: fw(
      'Ein pn-Übergang kann in Durchlassrichtung, in Sperrrichtung und im Durchbruch betrieben werden. Je nach Bauform nutzt man unterschiedliche Vorgänge an diesem Übergang.',
    ),
  }),
  val({
    key: 'di-temperaturkoeffizient',
    q: 'Eine Siliziumdiode zeigt bei konstantem Durchlassstrom und 20 °C die Durchlassspannung 0,70 V. Die Durchlassspannung sinkt mit der Temperatur um 2,0 mV je Kelvin. Welche Durchlassspannung ergibt sich bei 80 °C und gleichem Strom? Gib sie in V an.',
    value: 0.58,
    unit: 'V',
    eps: 0.005,
    explanation:
      'Die Temperaturerhöhung beträgt 80 °C − 20 °C = 60 K. Die Spannung sinkt um 60 K · 2,0 mV/K = 120 mV = 0,12 V und beträgt dann 0,70 V − 0,12 V = 0,58 V. Diese Temperaturabhängigkeit wird in Temperatursensoren aus Dioden genutzt.',
    fachwissen: fw(
      'Bei konstantem Strom nimmt die Durchlassspannung einer Siliziumdiode mit steigender Temperatur nahezu linear ab. Die Änderung je Kelvin heißt Temperaturkoeffizient.',
    ),
  }),
)

// ─── 3) Kalibrierung ─────────────────────────────────────────────────────────

const kalibrierung: Topic['generate'] = mixedVariants(
  val({
    key: 'ka-thermometer-zweipunkt',
    q: 'Ein Laborthermometer wird an zwei Fixpunkten geprüft: Im Eiswasser-Gemisch zeigt es 0,8 °C, in siedendem Wasser bei 1013 hPa (100,0 °C) zeigt es 98,6 °C. Bei einer unbekannten Probe zeigt es 55,0 °C. Welche Temperatur hat die Probe nach einer linearen Zweipunktkorrektur? Gib sie in °C an.',
    value: 55.4,
    unit: '°C',
    eps: 0.1,
    explanation:
      'Die Anzeige läuft von 0,8 °C bis 98,6 °C, also über 97,8 K, während die wahre Temperatur 100 K überstreicht. Die wahre Temperatur ist T = (55,0 − 0,8) · 100 / 97,8 °C = 54,2 · 1,0225 °C ≈ 55,4 °C. Eine bloße Nullpunktkorrektur um −0,8 K hätte 54,2 °C ergeben und den Steigungsfehler übersehen.',
    fachwissen: fw(
      'Bei einer Zweipunktkalibrierung legt man eine Gerade durch die beiden Wertepaare (Anzeige, wahrer Wert) der Fixpunkte. Mit dieser Geraden rechnet man jede Anzeige zwischen den Fixpunkten in den wahren Wert um.',
    ),
  }),
  val({
    key: 'ka-waage-nullpunkt-steigung',
    q: 'Eine Laborwaage zeigt ohne Last 0,30 g. Mit einem Prüfgewicht von genau 200,00 g zeigt sie 200,70 g. Bei einer Probe zeigt sie 150,50 g. Welche Masse hat die Probe nach der Zweipunktkorrektur? Gib sie in g an.',
    value: 149.9,
    unit: 'g',
    eps: 0.1,
    explanation:
      'Der Nullpunktfehler beträgt +0,30 g. Das Prüfgewicht erhöht die Anzeige um 200,70 g − 0,30 g = 200,40 g statt um 200,00 g, der Anzeigefaktor ist also 1,002. Die wahre Masse ist m = (150,50 g − 0,30 g) / 1,002 = 150,20 g / 1,002 ≈ 149,9 g.',
    fachwissen: fw(
      'Eine Waage kann einen Nullpunktfehler (konstanter Zusatz) und einen Steigungsfehler (fester Faktor) haben. Beide bestimmt man mit zwei Messungen, einer ohne Last und einer mit einem Prüfgewicht bekannter Masse.',
    ),
  }),
  val({
    key: 'ka-spannung-korrektur-interpolieren',
    q: 'Ein Voltmeter wurde gegen eine Referenzquelle geprüft. Bei den Anzeigen 1,000 V, 2,000 V, 3,000 V und 4,000 V lag die Anzeige um 10 mV, 20 mV, 35 mV und 40 mV über dem Referenzwert. Zwischen benachbarten Stützstellen soll der Anzeigefehler linear interpoliert werden. Welche wahre Spannung liegt vor, wenn das Voltmeter 2,500 V anzeigt? Gib sie in V an.',
    value: 2.4725,
    unit: 'V',
    eps: 0.002,
    explanation:
      'Die Anzeige 2,500 V liegt in der Mitte zwischen den Stützstellen 2,000 V und 3,000 V. Der Anzeigefehler beträgt dort (20 mV + 35 mV) / 2 = 27,5 mV. Die wahre Spannung ist Anzeige minus Fehler: 2,500 V − 0,0275 V = 2,4725 V.',
    fachwissen: fw(
      'Der Anzeigefehler ist die Anzeige minus der Referenzwert. Zwischen zwei Stützstellen einer Kalibrierung verbindet man die bekannten Fehler durch eine Gerade und liest dort den Fehler für Zwischenwerte ab.',
    ),
  }),
  bars({
    key: 'ka-balken-anzeigefehler',
    q: 'Beim Kalibrieren eines Voltmeters wurden die Anzeigen 1,000 V, 2,000 V, 3,000 V und 4,000 V mit den Referenzwerten 0,990 V, 1,980 V, 2,965 V und 3,960 V verglichen. Zeichne ein Säulendiagramm des Anzeigefehlers (Anzeige minus Referenz) in mV für diese vier Stützstellen.',
    categories: ['1,000 V', '2,000 V', '3,000 V', '4,000 V'],
    data: [10, 20, 35, 40],
    yMax: 50,
    step: 5,
    yLabel: 'Anzeigefehler in mV',
    explanation:
      'Der Anzeigefehler ist die Anzeige minus der Referenz: 1,000 − 0,990 = 10 mV, 2,000 − 1,980 = 20 mV, 3,000 − 2,965 = 35 mV und 4,000 − 3,960 = 40 mV. Der Fehler wächst mit der Anzeige, aber nicht gleichmäßig: Ein reiner Nullpunktfehler wäre überall gleich, ein reiner Steigungsfehler proportional.',
    fachwissen: fw(
      'Das Kalibrierprotokoll eines Messgeräts enthält für mehrere Stützstellen den Anzeigefehler, also die Anzeige minus den Referenzwert. Aus dem Verlauf über den Messbereich erkennt man die Art der Abweichung.',
    ),
  }),
  drawLine({
    key: 'ka-gerade-kalibrierkurve',
    q: 'Ein Temperatursensor liefert eine Ausgangsspannung. Beim Vergleich mit einem Referenzthermometer wurden die Messpunkte in das Diagramm eingetragen (Spannung in Vielfachen von 0,1 V waagerecht, wahre Temperatur in °C senkrecht). Zeichne die Kalibriergerade.',
    xMax: 6,
    yMax: 13,
    data: [
      [1, 3],
      [2, 5],
      [3, 8],
      [4, 9],
      [5, 11],
    ],
    line: [
      [0, 1],
      [5, 11],
    ],
    solution: 'Gerade durch (0|1) und (5|11)',
    explanation:
      'Die Punkte liegen bis auf kleine Abweichungen auf einer Geraden. Die Ausgleichsgerade läuft durch (0|1) und (5|11) und hat die Steigung 2 °C je Kästchen, also 20 °C je Volt. Der Achsenabschnitt von 1 °C ist der Nullpunktfehler des Sensors.',
    fachwissen: fw(
      'Eine Kalibrierkurve ordnet jeder Anzeige oder Ausgangsgröße den wahren Wert zu. Bei einem linearen Sensor ist sie eine Gerade, deren Achsenabschnitt den Nullpunkt und deren Steigung die Empfindlichkeit beschreibt.',
    ),
  }),
  val({
    key: 'ka-temperatur-aus-kalibriergerade',
    q: 'Die Kalibriergerade eines anderen Temperatursensors läuft durch die Punkte (0,20 V | 5,0 °C) und (0,60 V | 13,0 °C). Der Sensor liefert bei einer Messung die Spannung 0,45 V. Welche Temperatur gehört dazu? Gib sie in °C an.',
    value: 10,
    unit: '°C',
    eps: 0.1,
    explanation:
      'Die Steigung der Kalibriergeraden ist (13,0 °C − 5,0 °C) / (0,60 V − 0,20 V) = 20 °C/V. Ausgehend vom Punkt (0,20 V | 5,0 °C) ergibt sich T = 5,0 °C + 20 °C/V · (0,45 V − 0,20 V) = 5,0 °C + 5,0 °C = 10,0 °C.',
    fachwissen: fw(
      'Aus zwei Punkten einer Kalibriergeraden folgt die Steigung als Quotient der Differenzen. Jeden anderen Wert findet man, indem man vom bekannten Punkt aus mit dieser Steigung fortschreitet.',
    ),
  }),
  click({
    key: 'ka-click-kalibrierkurve-ablesen',
    q: 'Die Kalibrierkurve eines Flüssigkeitsthermometers ist als Punktreihe gezeigt (Anzeige in °C waagerecht, wahre Temperatur in °C senkrecht). Das Thermometer zeigt 6 °C. Tippe den Punkt der Kurve an, der zu dieser Anzeige gehört.',
    x: 6,
    y: 7,
    xMax: 10,
    yMax: 11,
    markers: [
      { x: 0, y: 1 },
      { x: 1, y: 2 },
      { x: 2, y: 3 },
      { x: 3, y: 4 },
      { x: 4, y: 5 },
      { x: 5, y: 6 },
      { x: 6, y: 7 },
      { x: 7, y: 8 },
      { x: 8, y: 9 },
      { x: 9, y: 10 },
    ],
    explanation:
      'Zur Anzeige 6 °C gehört der Punkt über der 6 auf der waagerechten Achse: (6|7). Das Thermometer zeigt 1 °C zu wenig an, die wahre Temperatur beträgt 7 °C. Die Kalibrierkurve liegt um 1 °C über der Winkelhalbierenden, es handelt sich um einen reinen Nullpunktfehler.',
    fachwissen: fw(
      'Auf einer Kalibrierkurve liest man zu jeder Anzeige den wahren Wert ab. Fallen Anzeige und wahrer Wert zusammen, läge die Kurve auf der Winkelhalbierenden des Koordinatensystems.',
    ),
    instruction: 'Tippe auf den passenden Punkt der Kurve:',
  }),
  meter({
    key: 'ka-meter-eispunkt',
    mode: 'read',
    instrument: 'thermometer',
    q: 'Beim Prüfen eines Laborthermometers steht die Flüssigkeitssäule im gut gerührten Eiswasser-Gemisch bei der gezeigten Höhe. Lies die Anzeige ab.',
    min: -4,
    max: 6,
    majorStep: 2,
    minorStep: 0.2,
    unit: '°C',
    value: 0.6,
    range: 'Anzeigebereich −4 … 6 °C',
    solution: '0,6 °C',
    explanation:
      'Zwischen zwei Zahlenmarken (Abstand 2 °C) liegen zehn Abschnitte, ein Abschnitt steht also für 0,2 °C. Die Säule endet drei Abschnitte über der Marke 0: 0,6 °C. Der Eispunkt liegt bei 0 °C; das Thermometer zeigt 0,6 K zu viel und braucht eine Nullpunktkorrektur von −0,6 K.',
    fachwissen: fw(
      'Beim Ablesen eines Flüssigkeitsthermometers bestimmt man zuerst den Wert eines Abschnitts zwischen zwei Zahlenmarken. Der Eispunkt eines Gemisches aus Eis und Wasser bei Normaldruck ist ein Fixpunkt der Temperaturskala.',
    ),
  }),
  mc({
    key: 'ka-mc-kalibrieren-justieren',
    q: 'Was unterscheidet das Kalibrieren eines Messgeräts vom Justieren?',
    correct:
      'Kalibrieren stellt die Abweichung gegen eine Referenz fest, Justieren stellt das Gerät so ein, dass sie verschwindet.',
    wrong: [
      'Beim Kalibrieren wird das Gerät so eingestellt, dass es richtig anzeigt, beim Justieren wird nur die Abweichung notiert.',
      'Kalibrieren heißt, das Gerät zu reinigen und zu prüfen, ob die Batterie ausreichend geladen ist.',
      'Beide Begriffe bedeuten dasselbe, nur der Zeitpunkt der Messung in der Versuchsreihe unterscheidet sich.',
    ],
    explanation:
      'Kalibrieren stellt den Zusammenhang zwischen Anzeige und wahrem Wert durch Vergleich mit einer Referenz fest und dokumentiert ihn. Justieren verändert das Gerät, damit seine Anzeige übereinstimmt. Eine Kalibrierung ohne Justierung ist möglich: Man rechnet die Abweichung dann mit einer Korrekturkurve heraus.',
    fachwissen: fw(
      'Messgeräte werden durch Vergleich mit einer Referenz überprüft. Ob man anschließend am Gerät etwas verändert oder die Abweichung rechnerisch berücksichtigt, ist ein eigener Arbeitsschritt.',
    ),
  }),
  mc({
    key: 'ka-mc-zweipunkt-grenze',
    q: 'Ein Thermistor hat eine stark gekrümmte Kennlinie. Er wird nur an zwei Fixpunkten kalibriert und mit einer Geraden zwischen ihnen korrigiert. Was ist das Problem?',
    correct:
      'Zwischen den Fixpunkten weicht die Kennlinie von der Geraden ab; man braucht weitere Stützstellen oder eine nichtlineare Funktion.',
    wrong: [
      'Eine Gerade durch zwei Punkte legt nur die Steigung fest, den Nullpunkt der Anzeige kann sie nicht erfassen.',
      'Die Fixpunkte lassen sich bei Thermistoren nicht erreichen, deshalb kann man dort überhaupt nicht kalibrieren.',
      'Eine lineare Korrektur vergrößert bei jedem Sensor die Unsicherheit, auch bei einer geraden Kennlinie.',
    ],
    explanation:
      'Zwei Punkte bestimmen genau eine Gerade, die an den Fixpunkten stimmt. Liegt die wahre Kennlinie dazwischen gekrümmt, bleibt in der Mitte eine Abweichung. Man fügt weitere Stützstellen hinzu und interpoliert oder legt eine passende Funktion durch die Messpunkte. Bei einer geraden Kennlinie genügt dagegen die Zweipunktkalibrierung.',
    fachwissen: fw(
      'Eine Zweipunktkalibrierung nimmt einen linearen Zusammenhang zwischen Anzeige und wahrem Wert an. An den beiden Fixpunkten selbst stimmt die korrigierte Anzeige per Konstruktion.',
    ),
  }),
  mc({
    key: 'ka-mc-referenz-genauigkeit',
    q: 'Ein Voltmeter mit der Unsicherheit ±0,5 % soll kalibriert werden. Welche Referenz ist dafür geeignet?',
    correct:
      'Eine Referenzspannungsquelle mit deutlich kleinerer Unsicherheit, etwa ±0,05 %, und einem Kalibrierschein.',
    wrong: [
      'Ein zweites Voltmeter derselben Baureihe, denn gleiche Geräte haben gleiche Abweichungen.',
      'Der Mittelwert vieler Messungen mit dem zu kalibrierenden Gerät selbst, denn Mittelung beseitigt die Abweichung.',
      'Eine frische Batterie mit dem aufgedruckten Nennwert, denn dieser ist auf eine Stelle genau genormt.',
    ],
    explanation:
      'Eine Referenz muss deutlich genauer sein als das Gerät, das man prüft, sonst ist ihre eigene Unsicherheit nicht vernachlässigbar. Ein baugleiches Gerät hat vergleichbare Abweichungen, die Mittelung mit dem Prüfling selbst erfasst keine systematische Abweichung, und der Nennwert einer Batterie ist nur grob angegeben.',
    fachwissen: fw(
      'Für das Kalibrieren braucht man ein Normal, dessen Unsicherheit klein gegenüber der des Prüflings ist. Dieses Normal ist selbst an einer übergeordneten Referenz kalibriert.',
    ),
  }),
  multi({
    key: 'ka-multi-thermometer-fixpunkte',
    q: 'Welche Aussagen zur Kalibrierung eines Thermometers mit Fixpunkten sind richtig?',
    correct: [
      'Im kräftig gerührten Gemisch aus Eis und Wasser liegt die Temperatur bei 0 °C.',
      'Der Siedepunkt von Wasser hängt vom Luftdruck ab und wird mit dem aktuellen Druck verglichen.',
      'Das Thermometer muss tief genug eintauchen, ohne den Boden oder die Wand des Gefäßes zu berühren.',
    ],
    wrong: [
      'Der Siedepunkt von Wasser liegt unabhängig vom Luftdruck bei genau 100 °C.',
      'Zum sicheren Erreichen von 0 °C gibt man Salz in das Eiswasser.',
      'Das Thermometer wird am Gefäßboden abgelesen, weil dort die Temperatur am genauesten ist.',
    ],
    explanation:
      'Das Eis-Wasser-Gemisch bleibt bei 0 °C, solange beide Phasen vorhanden sind und gerührt wird. Der Siedepunkt sinkt mit dem Luftdruck (etwa 1 K je 36 hPa), deshalb vergleicht man mit dem herrschenden Druck. Wand oder Boden haben eine andere Temperatur als die Flüssigkeit. Salz senkt den Gefrierpunkt unter 0 °C und verfälscht den Fixpunkt.',
    fachwissen: fw(
      'Fixpunkte sind reproduzierbare Zustände wie der Phasenübergang eines reinen Stoffs. Ihre Temperatur ist festgelegt, kann aber vom Druck oder von Verunreinigungen abhängen.',
    ),
  }),
  pairs({
    key: 'ka-pairs-referenzen',
    q: 'Verschiedene Messgeräte werden kalibriert. Ordne jedem Gerät die geeignete Referenz zu.',
    pairs: [
      [
        'Laborthermometer',
        'Eiswasser-Gemisch und siedendes Wasser bei bekanntem Luftdruck',
      ],
      [
        'Analysenwaage',
        'Prüfgewichte mit bekannter Masse und Kalibrierschein',
      ],
      [
        'Messschieber',
        'Parallelendmaße mit bekannter, genau gefertigter Länge',
      ],
      [
        'Stoppuhr',
        'Zeitsignal einer Funkuhr mit Anschluss an die Atomuhr der PTB',
      ],
    ],
    extra: 'Ein gleichartiges Gerät aus der Sammlung, dessen Anzeige als richtig angenommen wird',
    explanation:
      'Jede Größe braucht ein Normal, das selbst deutlich genauer ist als der Prüfling: Fixpunkte des Wassers für Temperaturen, Prüfgewichte für die Masse, Endmaße für die Länge und ein Zeitzeichen für die Zeit. Ein gleichartiges Gerät der Sammlung hat dieselbe Größenordnung der Abweichung und kein Zertifikat; mit ihm ließe sich nichts feststellen.',
    fachwissen: fw(
      'Ein Normal (Referenz) verkörpert eine Größe mit bekanntem Wert und kleiner Unsicherheit. Es ist über eine Kette von Vergleichen an die Einheiten des internationalen Einheitensystems angeschlossen.',
    ),
  }),
  sort({
    key: 'ka-sort-rueckfuehrung',
    q: 'Ein Handmessgerät in der Werkstatt ist über eine Kette von Kalibrierungen an das nationale Normal angeschlossen. Ordne die Glieder der Kette nach abnehmender Genauigkeit, beginne mit dem genauesten.',
    labels: [
      'Nationales Normal der Physikalisch-Technischen Bundesanstalt',
      'Referenznormal eines akkreditierten Kalibrierlabors',
      'Betriebsnormal im Prüfraum eines Unternehmens',
      'Handmessgerät in der Werkstatt',
    ],
    explanation:
      'Jedes Glied wird an dem darüber stehenden kalibriert und kann deshalb nicht genauer sein als dieses; bei jedem Schritt kommt die Unsicherheit der Kalibrierung hinzu. Die Messunsicherheit wächst also von Stufe zu Stufe, vom nationalen Normal bis zum Gerät im Einsatz.',
    fachwissen: fw(
      'Rückführbarkeit bedeutet, dass sich das Ergebnis einer Messung über eine lückenlose, dokumentierte Kette von Vergleichen auf ein Normal beziehen lässt. Man spricht von Rückführung auf das nationale Normal.',
    ),
  }),
  circuit({
    key: 'ka-bau-voltmeter-vergleich',
    q: 'Das Voltmeter V1 (Prüfling) soll gegen das Referenzvoltmeter V2 kalibriert werden. Baue die Schaltung so, dass beide Voltmeter die Spannung am selben Widerstand R1 messen, der an der Batterie liegt.',
    cols: 4,
    rows: 3,
    stock: [
      { kind: 'battery', id: 'B' },
      { kind: 'resistor', id: 'R1', label: 'R1' },
      { kind: 'voltmeter', id: 'V1', label: 'V1' },
      { kind: 'voltmeter', id: 'V2', label: 'V2' },
      { kind: 'tee', id: 't1' },
      { kind: 'tee', id: 't2' },
      { kind: 'tee', id: 't3' },
      { kind: 'tee', id: 't4' },
      { kind: 'corner', id: 'c1' },
      { kind: 'corner', id: 'c2' },
      { kind: 'corner', id: 'c3' },
      { kind: 'corner', id: 'c4' },
    ],
    requires: [
      { type: 'closedLoop', through: ['R1'] },
      { type: 'parallel', a: 'V1', b: 'R1' },
      { type: 'parallel', a: 'V2', b: 'R1' },
      { type: 'noShortCircuit' },
    ],
    reference: [
      { id: 'c1', col: 0, row: 0, rot: 1 },
      { id: 'B', col: 0, row: 1, rot: 1 },
      { id: 'c2', col: 0, row: 2 },
      { id: 't1', col: 1, row: 0 },
      { id: 'V1', col: 1, row: 1, rot: 1 },
      { id: 't3', col: 1, row: 2, rot: 2 },
      { id: 't2', col: 2, row: 0 },
      { id: 'V2', col: 2, row: 1, rot: 1 },
      { id: 't4', col: 2, row: 2, rot: 2 },
      { id: 'c3', col: 3, row: 0, rot: 2 },
      { id: 'R1', col: 3, row: 1, rot: 1 },
      { id: 'c4', col: 3, row: 2, rot: 3 },
    ],
    solution:
      'Beide Voltmeter liegen parallel zueinander und zum Widerstand R1 an den Anschlüssen der Batterie.',
    explanation:
      'Beim Vergleich muss an beiden Geräten dieselbe Spannung anliegen, also werden sie parallel an dieselben beiden Punkte angeschlossen. Läge ein Voltmeter in Reihe, würde es die Schaltung unterbrechen und den Vergleich unmöglich machen. Der Widerstand R1 ist die Last der Batterie.',
    fachwissen: fw(
      'Voltmeter haben einen hohen Innenwiderstand und belasten die Schaltung kaum. Beim Vergleich zweier Messgeräte müssen beide dieselbe Größe unter denselben Bedingungen messen.',
    ),
  }),
  nl({
    key: 'ka-nl-korrigierte-temperaturen',
    q: 'Ein Thermometer wurde kalibriert; die Kalibriergleichung lautet T_wahr = 1,05 · T_Anzeige − 1,0 °C (beide in °C). Ordne jeder Anzeige die wahre Temperatur zu (Zahlengerade in °C).',
    min: 0,
    max: 80,
    step: 2,
    labelEvery: 4,
    snap: 1,
    items: [
      { id: 'a', label: '20 °C', value: 20 },
      { id: 'b', label: '40 °C', value: 41 },
      { id: 'c', label: '60 °C', value: 62 },
    ],
    solution: 'Anzeige 20 °C: 20 °C; 40 °C: 41 °C; 60 °C: 62 °C',
    explanation:
      'Einsetzen ergibt 1,05 · 20 − 1,0 = 20,0 °C, 1,05 · 40 − 1,0 = 41,0 °C und 1,05 · 60 − 1,0 = 62,0 °C. Bei der Anzeige 20 °C gleichen sich Nullpunkt- und Steigungskorrektur aus; mit wachsender Anzeige wächst die Korrektur, weil der Steigungsfehler überwiegt.',
    fachwissen: fw(
      'Eine lineare Kalibriergleichung T_wahr = a · T_Anzeige + b verbindet Steigungskorrektur a und Nullpunktkorrektur b. Man setzt die Anzeige ein und erhält den wahren Wert.',
    ),
    instruction: 'Ziehe jede Anzeige auf die zugehörige wahre Temperatur:',
  }),
)

// ─── Export ──────────────────────────────────────────────────────────────────

/** Szenario-Gruppen (Regel 0c): Aufgaben desselben Szenarios teilen eine Content-Identität. */
const SCENARIO_GROUPS: Record<string, string> = {
  // bremsen
  [`${K}br-abs-bremsweg`]: 'j11lbw-szenario-abs-haftgrenze',
  [`${K}br-mc-abs-warum`]: 'j11lbw-szenario-abs-haftgrenze',
  [`${K}br-gefaelle-bremsweg`]: 'j11lbw-szenario-bremsen-gefaelle',
  [`${K}br-multi-gefaelle`]: 'j11lbw-szenario-bremsen-gefaelle',
  // diode
  [`${K}di-diffusionsspannung`]: 'j11lbw-szenario-diffusionsspannung',
  [`${K}di-mc-dotierung-verdoppelt`]: 'j11lbw-szenario-diffusionsspannung',
  [`${K}di-cause-aenderungen`]: 'j11lbw-szenario-diffusionsspannung',
  [`${K}di-shockley-strom`]: 'j11lbw-szenario-shockley-kennlinie',
  [`${K}di-spannung-pro-dekade`]: 'j11lbw-szenario-shockley-kennlinie',
  [`${K}di-ersatzmodell-strom`]: 'j11lbw-szenario-diode-ersatzmodell',
  [`${K}di-draw-ersatzkennlinie`]: 'j11lbw-szenario-diode-ersatzmodell',
  // kalibrierung
  [`${K}ka-spannung-korrektur-interpolieren`]: 'j11lbw-szenario-voltmeter-stuetzstellen',
  [`${K}ka-balken-anzeigefehler`]: 'j11lbw-szenario-voltmeter-stuetzstellen',
  [`${K}ka-gerade-kalibrierkurve`]: 'j11lbw-szenario-temperatursensor-gerade',
  [`${K}ka-temperatur-aus-kalibriergerade`]: 'j11lbw-szenario-temperatursensor-gerade',
  [`${K}ka-pairs-referenzen`]: 'j11lbw-szenario-referenz-normal',
  [`${K}ka-mc-referenz-genauigkeit`]: 'j11lbw-szenario-referenz-normal',
}

const withScenarioGroups =
  (gen: Topic['generate']): Topic['generate'] =>
  (rng) => {
    const task = gen(rng)
    const group = task.dedupeKey ? SCENARIO_GROUPS[task.dedupeKey] : undefined
    return group ? { ...task, contentIds: [...(task.contentIds ?? []), group] } : task
  }

export const PHYSIK_J11LK_LBW_NEU_GENERATORS: Record<string, Topic['generate']> = {
  'ph-j11lk-lbw-bremsen': withScenarioGroups(bremsen),
  'ph-j11lk-lbw-diode': withScenarioGroups(diode),
  'ph-j11lk-lbw-kalibrierung': withScenarioGroups(kalibrierung),
}
