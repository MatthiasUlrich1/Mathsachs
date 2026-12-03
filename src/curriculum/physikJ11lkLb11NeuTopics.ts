/**
 * Physik Gymnasium Sachsen, JGS 11 Leistungskurs, Lernbereich 11: Physikalisches Praktikum.
 * Neu-Aufgabenbanken für bisher leere Themen (händisch formuliert; neu: true / released: false,
 * nur für Prüfer und Entwickler sichtbar).
 *
 * Diese Datei liefert Generatoren für alle IDs in PHYSIK_J11LK_LB11_NEU_TOPIC_IDS:
 *
 *   - ph-j11lk-lb11-planung       Versuch planen (Messschaltung, Messbereiche, Störgrößen, Messplan)
 *   - ph-j11lk-lb11-messung       Messen (Zeigerinstrumente, Oszilloskop, Rückwirkung des Messgeräts)
 *   - ph-j11lk-lb11-auswertung    Auswertung (Ausgleichsgerade, Linearisieren, Achsenabschnitt, Steigung)
 *   - ph-j11lk-lb11-unsicherheit  Messunsicherheit (Fehlerfortpflanzung, Größtfehler, Verträglichkeit)
 *   - ph-j11lk-lb11-bericht       Praktikumsbericht und Fehlerdiskussion
 *
 * Handgeschriebenes Geschwister (physik11lk.ts, laut Gliederung im selben Lernbereich):
 * ph-j11lk-lb11-praktikum (Physikalisches Praktikum). Diese Fragen kommen hier nicht vor.
 *
 * Abgrenzung (nur gelesen, nichts geändert):
 * - Grundkurs-Gegenstück: physikJ11gkLb3NeuTopics.ts (Kondensator und Spule – Praktikum:
 *   ph-j11gk-lb3-kondensator, -laden, -spule, -messung „Messung am Kondensator“). Ähnliche Titel:
 *   ph-j11lk-lb11-messung „Messen“ ↔ ph-j11gk-lb3-messung. Das GK-Thema ph-j11gk-lb3-praktikum ist
 *   handgeschrieben (physik11gk.ts). Hier keine Kondensator-/Spulen-Versuche, keine gleichen Szenarien,
 *   Zahlen oder Fragestämme; Leistungskurs: Fehlerfortpflanzung, Ausgleichsgerade, Linearisierung,
 *   Unsicherheitsbudget, Versuche mit Widerstandsdraht, Batterie, Oszilloskop, Kugelpendel im Plattenfeld
 *   und Fadenstrahlrohr-Auswertung (r² über U).
 * - Innerhalb der Oberstufe: physikJ11lkLb3NeuTopics.ts (Mechanik-Praktikum: Luftkissenbahn, Stroboskop,
 *   Federkraftmesser, Luftreibung, Größtfehler bei a = 2·s/t²): hier nur Elektrik/Felder, nie Mechanik.
 *   physikJ11lkLbwNeuTopics.ts (ph-j11lk-lbw-kalibrierung) beschränkt sich auf die Kalibrierung.
 *   physikJ11lkLb8NeuTopics.ts (Hallsonden-Eichung, Spulenfeld B über I) und physikJ11lkLb7NeuTopics.ts
 *   (Feld, Potential, Plattenkondensator rechnerisch): dort Fachinhalt, hier Versuchsplanung und -auswertung
 *   mit anderen Messreihen.
 * - Sek I: physikK9Lb4NeuTopics.ts (Trafo, Federwaage, Ausgleichsgerade), physikK10Lb5NeuTopics.ts
 *   (Pendel, Linse, Schall) und physikK8Lb4NeuTopics.ts (Forschungsfrage): andere Versuche und höhere
 *   Tiefe (Größtfehler mit Exponenten, Grenzgeraden, Verträglichkeitskriterium, Linearisieren r² über U).
 *
 * Konventionen:
 * - Konstanten stehen in der Aufgabe, die sie braucht: e = 1,602·10⁻¹⁹ C, m_e = 9,11·10⁻³¹ kg,
 *   g = 9,81 m/s². Eingabe ohne Exponenten (Einheit enthält den Zehnerfaktor, z. B. 10¹¹ C/kg); Toleranz
 *   etwa 1 %.
 * - Niveau Leistungskurs 11: Größtfehlerregel (bei Produkten und Quotienten addieren sich die relativen
 *   Unsicherheiten, ein Exponent n gewichtet mit |n|, bei Summen und Differenzen addieren sich die absoluten
 *   Unsicherheiten), Unsicherheit des Mittelwerts s/√n, Ableitung als Steigung (d tan α/dα = 1/cos² α),
 *   Ausgleichsgeraden und Grenzgeraden. Kein statistisches Hochschulniveau (keine Fehlerellipsen, kein χ²).
 * - Ausgleichsgeraden werden als Gerade durch zwei Gitterpunkte gezeichnet; jede Diagramm-Aufgabe nennt,
 *   welche Größe waagerecht und welche senkrecht aufgetragen ist (das Gitter beschriftet die Achsen nur
 *   mit x und y).
 * - Fachwissen vor dem Prüfen nennt nie die Antwort (nur Formeln, Begriffe, Denkhilfen); die Erklärung
 *   nach dem Prüfen darf alles nennen.
 * - Szenario-Gruppen (SCENARIO_GROUPS, Regel 0c): Aufgaben zum selben Versuch teilen eine
 *   Content-Identität; jedes Thema behält mindestens 12 unabhängige Identitäten.
 *
 * Regeln (docs/PHYSIK-GYM-AUSBAU-PLAN.md, physik-agent-regeln, physik-content-auftrag-p6.md):
 * - Alles bleibt neu: true / released: false; freigegebene Generatoren werden nicht angefasst.
 *   HAND_WRITTEN gewinnt bei Überschneidung.
 * - Mindestens 12 unabhängige Identitäten je Thema, eigener dedupeKey je Aufgabe (Präfix ph:j11lkn:),
 *   Einfachauswahl höchstens 35 %, Rechnen höchstens 50 %.
 * - Prüfen: npx vitest run physikNeuQuality -t "J11LK LB11:"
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

export const PHYSIK_J11LK_LB11_NEU_TOPIC_IDS: readonly string[] = [
  'ph-j11lk-lb11-planung',
  'ph-j11lk-lb11-messung',
  'ph-j11lk-lb11-auswertung',
  'ph-j11lk-lb11-unsicherheit',
  'ph-j11lk-lb11-bericht',
]

// ─── Hilfsfunktionen (nur in dieser Datei) ───────────────────────────────────

const K = 'ph:j11lkn:lb11-'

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

interface DrawPointsInput {
  key: string
  q: string
  xMax: number
  yMax: number
  points: ReadonlyArray<Pt>
  solution: string
  explanation: string
  fachwissen: Fachwissen
  instruction: string
  /** Zellgröße in Pixeln (Standard 32). */
  cell?: number
}

/** Messpunkte in ein Diagramm eintragen (Punkte auf Gitterpunkten). */
const drawPoints =
  (o: DrawPointsInput): Gen =>
  () => {
    const solutionScene: CoordinateScene = {
      xRange: [0, o.xMax],
      yRange: [0, o.yMax],
      cellSize: o.cell ?? 32,
      snap: 'integer',
      objects: o.points.map((p, i) => ({
        id: `p${i + 1}`,
        kind: 'point' as const,
        x: p[0],
        y: p[1],
      })),
    }
    return {
      ...coordinateDrawTask({
        question: o.q,
        solutionScene,
        solution: o.solution,
        explanation: o.explanation,
        allowedTools: ['select', 'point', 'delete'],
        instruction: o.instruction,
        xRange: [0, o.xMax],
        yRange: [0, o.yMax],
        snap: 'integer',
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


interface ClickRInput {
  key: string
  q: string
  x: number
  y: number
  xRange: [number, number]
  yRange: [number, number]
  explanation: string
  fachwissen: Fachwissen
  instruction?: string
  markers?: Array<{ x: number; y: number; label?: string; color?: string }>
}

/** Punkt antippen in einem Koordinatenbereich mit frei wählbaren Grenzen. */
const clickR =
  (o: ClickRInput): Gen =>
  () => ({
    ...coordinateClickTask({
      question: o.q,
      x: o.x,
      y: o.y,
      xRange: o.xRange,
      yRange: o.yRange,
      solution: `(${o.x}|${o.y})`,
      explanation: o.explanation,
      instruction: o.instruction ?? 'Tippe auf den passenden Punkt im Gitter:',
      ...(o.markers ? { markers: o.markers } : {}),
    }),
    fachwissen: o.fachwissen,
    dedupeKey: `${K}${o.key}`,
  })

// ─── 1) Versuch planen ───────────────────────────────────────────────────────

const planung: Topic['generate'] = mixedVariants(
  val({
    key: 'pl-draht-hoechstspannung',
    q: 'Für einen Versuch zum Ohmschen Gesetz wird ein Konstantandraht verwendet (spezifischer Widerstand 0,49 Ω·mm²/m, Länge 2,00 m, Durchmesser 0,20 mm). Damit er sich kaum erwärmt, soll der Strom höchstens 0,10 A betragen. Welche Spannung darf höchstens angelegt werden? Gib sie in V an.',
    value: 3.12,
    unit: 'V',
    eps: 0.03,
    explanation:
      'Die Querschnittsfläche ist A = π · (0,20 mm)² / 4 ≈ 0,0314 mm². Damit ergibt sich R = ρ · l / A = 0,49 Ω·mm²/m · 2,00 m / 0,0314 mm² ≈ 31,2 Ω. Bei höchstens 0,10 A gilt U = R · I ≈ 31,2 Ω · 0,10 A ≈ 3,12 V. Ein Voltmeter mit dem Endwert 3 V würde dafür knapp nicht reichen; der nächste Messbereich ist zu wählen.',
    fachwissen: fw(
      'Der Widerstand eines homogenen Drahtes ist R = ρ · l / A, die Querschnittsfläche eines runden Drahtes ist A = π · d² / 4. Die elektrische Leistung P = U · I erwärmt den Draht, und mit der Temperatur ändert sich sein Widerstand.',
    ),
  }),
  circuit({
    key: 'pl-draht-messschaltung',
    q: 'Baue die Schaltung zur Messung am Draht R1: Das Amperemeter A1 liegt in der Zuleitung und misst den Strom, das Voltmeter V1 liegt unmittelbar an den beiden Enden des Drahtes. Als Spannungsquelle steht die Batterie zur Verfügung.',
    cols: 4,
    rows: 3,
    stock: [
      { kind: 'battery', id: 'B' },
      { kind: 'resistor', id: 'R1', label: 'R1' },
      { kind: 'ammeter', id: 'A1', label: 'A' },
      { kind: 'voltmeter', id: 'V1', label: 'V' },
      { kind: 'tee', id: 't1' },
      { kind: 'tee', id: 't2' },
      { kind: 'wire', id: 'w1' },
      { kind: 'corner', id: 'c1' },
      { kind: 'corner', id: 'c2' },
      { kind: 'corner', id: 'c3' },
      { kind: 'corner', id: 'c4' },
    ],
    requires: [
      { type: 'closedLoop', through: ['A1', 'R1'] },
      { type: 'parallel', a: 'V1', b: 'R1' },
      { type: 'noShortCircuit' },
    ],
    reference: [
      { id: 'c1', col: 0, row: 0, rot: 1 },
      { id: 'B', col: 0, row: 1, rot: 1 },
      { id: 'c2', col: 0, row: 2 },
      { id: 'w1', col: 1, row: 0 },
      { id: 't1', col: 2, row: 0 },
      { id: 'c3', col: 3, row: 0, rot: 2 },
      { id: 'V1', col: 2, row: 1, rot: 1 },
      { id: 'R1', col: 3, row: 1, rot: 1 },
      { id: 'A1', col: 1, row: 2 },
      { id: 't2', col: 2, row: 2, rot: 2 },
      { id: 'c4', col: 3, row: 2, rot: 3 },
    ],
    solution:
      'Batterie, Draht R1 und Amperemeter A1 bilden einen geschlossenen Kreis; das Voltmeter V1 liegt parallel zum Draht.',
    explanation:
      'Das Amperemeter muss vom Strom durch den Draht durchflossen werden, es liegt deshalb in Reihe zu ihm. Das Voltmeter misst die Spannung zwischen zwei Punkten und wird daher parallel zu dem Bauteil angeschlossen, dessen Spannung gesucht ist. Würde man das Voltmeter in die Leitung einreihen, flösse praktisch kein Strom mehr.',
    fachwissen: fw(
      'Ein Strommesser wird vom zu messenden Strom durchflossen, ein Spannungsmesser wird an die beiden Punkte angeschlossen, zwischen denen die Spannung bestimmt werden soll. Die Reihenfolge der Bauteile im Kreis ändert an den Strömen in einer Reihenschaltung nichts.',
    ),
  }),
  mc({
    key: 'pl-mc-messschaltung-kleiner-widerstand',
    q: 'Ein Widerstand von etwa 2 Ω soll aus Spannung und Stromstärke bestimmt werden. Das Voltmeter hat den Innenwiderstand 10 kΩ, das Amperemeter 0,5 Ω. Welche Anordnung ist für diese Messung günstiger?',
    correct:
      'Das Voltmeter liegt unmittelbar am Widerstand; der Strom durch das Voltmeter ist gegen den Messstrom winzig.',
    wrong: [
      'Das Voltmeter liegt an Widerstand und Amperemeter zusammen; der Spannungsabfall am Amperemeter bleibt unbedeutend.',
      'Voltmeter und Amperemeter liegen beide in Reihe zum Widerstand, weil dann derselbe Strom durch alle Geräte fließt.',
      'Beide Anordnungen sind gleichwertig, weil sich die Innenwiderstände der Geräte gegenseitig aufheben.',
    ],
    explanation:
      'Liegt das Voltmeter an Widerstand und Amperemeter zusammen, zeigt es zusätzlich den Spannungsabfall am Amperemeter: Es ermittelt 2,0 Ω + 0,5 Ω = 2,5 Ω, also einen um 25 % zu großen Wert. Liegt es unmittelbar am Widerstand, fließt durch das Voltmeter nur etwa 2 Ω / 10 kΩ = 0,02 % des Messstroms. Ein Voltmeter in Reihe würde den Strom fast vollständig unterbinden.',
    fachwissen: fw(
      'Reale Messgeräte haben Innenwiderstände: Ein Amperemeter ist niederohmig, ein Voltmeter hochohmig. Bei der Planung vergleicht man diese Innenwiderstände mit dem Widerstand des Prüflings, um die Rückwirkung auf die Messung abzuschätzen.',
    ),
  }),
  cause({
    key: 'pl-cause-stoerungen-eisendraht',
    q: 'Bei der Aufnahme der Kennlinie eines Eisendrahts mit Voltmeter und Amperemeter sind folgende Störungen aufgetreten. Ordne jeder Störung die passende Folge für die Messung zu.',
    pairs: [
      [
        'Der Draht erwärmt sich bei Dauerbetrieb um etwa 20 K.',
        'Sein Widerstand wächst, die Kennlinie krümmt sich zu großen Strömen hin.',
      ],
      [
        'Die Klemmen der Zuleitungen sitzen locker und sind angelaufen.',
        'Ein zusätzlicher Kontaktwiderstand hebt alle Widerstandswerte systematisch an.',
      ],
      [
        'Das Voltmeter hat 10 kΩ Innenwiderstand, der Draht selbst 5 kΩ.',
        'Ein merklicher Strom fließt durch das Voltmeter, der Widerstand wird zu klein bestimmt.',
      ],
      [
        'Die Ausgangsspannung des Netzgeräts schwankt leicht.',
        'Die Messwerte streuen zufällig, obwohl sich der Draht nicht ändert.',
      ],
    ],
    extra: 'Die Drahtlänge ändert sich merklich, sein Widerstand sinkt systematisch.',
    leftTitle: 'Störung',
    rightTitle: 'Folge',
    explanation:
      'Die Erwärmung erhöht den Widerstand von Eisen, ein Kontaktwiderstand liegt in Reihe zum Draht und addiert sich systematisch zu jedem Messwert. Bei einem Voltmeter, dessen Innenwiderstand mit dem Prüfling vergleichbar ist, fließt ein Teil des Stroms am Draht vorbei: Das Amperemeter zeigt einen zu großen Strom, der berechnete Widerstand ist zu klein. Schwankende Spannungen verursachen dagegen zufällige Abweichungen. Eine merkliche Längenänderung des Drahtes tritt nicht auf.',
    fachwissen: fw(
      'Systematische Störungen verschieben alle Messwerte in dieselbe Richtung, zufällige streuen von Messung zu Messung. Bei der Planung ordnet man jeder erwarteten Störung ihre Wirkung auf das Ergebnis zu und überlegt, wie man sie kontrolliert oder berücksichtigt.',
    ),
  }),
  sort({
    key: 'pl-sort-planungsschritte-batterie',
    q: 'Du planst die Bestimmung des Innenwiderstands einer Batterie. Ordne die Planungsschritte in einer sinnvollen Reihenfolge, beginne mit dem ersten.',
    labels: [
      'Fragestellung klären: Wie groß ist der Innenwiderstand der Batterie?',
      'Messidee wählen: Spannung an der Batterie bei verschiedenen Lastströmen messen',
      'Höchststrom und erwartete Spannungen abschätzen',
      'Messgeräte, Messbereiche und Schaltung festlegen',
      'Vorversuch durchführen und den Messplan mit Lastwerten festlegen',
    ],
    explanation:
      'Zuerst steht die Fragestellung, aus ihr folgt die Messidee. Erst mit der Messidee lässt sich abschätzen, welche Ströme und Spannungen auftreten. Diese Abschätzung entscheidet über Geräte, Messbereiche und Schaltung. Ein Vorversuch prüft den Aufbau, bevor der endgültige Messplan mit Lastwerten und Wiederholungen festgelegt wird.',
    fachwissen: fw(
      'Ein Versuchsplan verbindet Fragestellung, Messidee, Abschätzungen, Geräte und einen Vorversuch. Welche Entscheidung welche voraussetzt, ergibt sich daraus, was man für sie bereits wissen muss.',
    ),
  }),
  multi({
    key: 'pl-multi-gluehlampe',
    q: 'Du planst die Aufnahme der Kennlinie einer Glühlampe (6 V, 0,5 A) mit einem regelbaren Netzgerät, einem Voltmeter und einem Amperemeter. Welche Planungsentscheidungen sind sinnvoll?',
    correct: [
      'Die Spannung in kleinen Schritten von null bis zur Nennspannung erhöhen und jeweils kurz warten, bis sich der Faden eingestellt hat.',
      'Bei kleinen Spannungen mit engeren Schritten messen, weil sich dort die Stromstärke relativ am stärksten ändert.',
      'Den Strommessbereich so wählen, dass der erwartete Höchststrom noch erfasst wird, ohne das Gerät zu überlasten.',
    ],
    wrong: [
      'Die Spannung zuerst auf 12 V stellen, damit man möglichst große Messwerte erhält, und dann schrittweise senken.',
      'Nur drei Messpunkte aufnehmen, weil die Kennlinie jeder Lampe eine Gerade durch den Nullpunkt ist.',
      'Den Strommessbereich zunächst auf den kleinsten Wert stellen, damit die Ablesung möglichst genau wird.',
    ],
    explanation:
      'Der Faden braucht einen Moment, um seine Temperatur einzustellen, und die Kennlinie ist im unteren Bereich am stärksten gekrümmt, dort sind engere Schritte nötig. Der Messbereich richtet sich nach dem erwarteten Höchststrom. Die doppelte Nennspannung würde den Faden überlasten, drei Punkte ergäben keine Kennlinie, und ein zu kleiner Strommessbereich kann das Gerät überlasten.',
    fachwissen: fw(
      'Bei einer Glühlampe hängt der Widerstand von der Temperatur des Fadens ab. Beim Planen legt man Spannungsbereich, Schrittweite und Messbereiche fest und beachtet, dass weder Gerät noch Lampe überlastet werden.',
    ),
  }),
  nl({
    key: 'pl-nl-spannungsteiler-messpunkte',
    q: 'Ein Potentiometer (Gesamtwiderstand 100 Ω) liegt als unbelasteter Spannungsteiler an 10,0 V. Du planst drei Messpunkte durch verschiedene Schleiferstellungen, wobei die Stellung als Anteil des Widerstands zwischen Schleifer und dem unteren Ende angegeben ist. Ordne jeder Stellung die Ausgangsspannung zu (Zahlengerade in V).',
    min: 0,
    max: 10,
    step: 0.5,
    labelEvery: 5,
    snap: 0.5,
    items: [
      { id: 'a', label: '20 %', value: 2 },
      { id: 'b', label: '55 %', value: 5.5 },
      { id: 'c', label: '90 %', value: 9 },
    ],
    solution: '20 %: 2,0 V; 55 %: 5,5 V; 90 %: 9,0 V',
    explanation:
      'Im unbelasteten Spannungsteiler ist die Ausgangsspannung der Anteil der Quellenspannung, der dem Widerstandsanteil entspricht: 20 % von 10,0 V sind 2,0 V, 55 % sind 5,5 V und 90 % sind 9,0 V. Die Spannung wächst proportional zur Schleiferstellung.',
    fachwissen: fw(
      'Beim unbelasteten Spannungsteiler verhalten sich die Teilspannungen wie die zugehörigen Teilwiderstände. Das Potentiometer teilt den Gesamtwiderstand in zwei Abschnitte, an denen jeweils ein Teil der Quellenspannung abfällt.',
    ),
    instruction: 'Ziehe jede Schleiferstellung auf die passende Ausgangsspannung:',
  }),
  bars({
    key: 'pl-balken-verlustleistung',
    q: 'Ein Kohleschichtwiderstand von 100 Ω darf mit höchstens 0,25 W belastet werden. Du planst die Spannungen 1,0 V, 2,0 V und 4,0 V. Zeichne ein Säulendiagramm der Verlustleistung in mW für diese drei Spannungen.',
    categories: ['1,0 V', '2,0 V', '4,0 V'],
    data: [10, 40, 160],
    yMax: 200,
    step: 10,
    yLabel: 'Verlustleistung in mW',
    explanation:
      'Aus P = U² / R folgt bei 100 Ω: 10 mW bei 1,0 V, 40 mW bei 2,0 V und 160 mW bei 4,0 V. Die Leistung wächst quadratisch mit der Spannung; bei 5,0 V wäre mit 250 mW die Grenze erreicht. Alle drei geplanten Spannungen bleiben darunter.',
    fachwissen: fw(
      'Die elektrische Leistung eines Widerstands ist P = U · I = U² / R. Vergleicht man mehrere Spannungen, so entscheidet der Exponent von U über das Verhältnis der Leistungen.',
    ),
  }),
  val({
    key: 'pl-rmin-batterie',
    q: 'Der Innenwiderstand einer 9-V-Blockbatterie (Leerlaufspannung 9,0 V, Innenwiderstand etwa 2,0 Ω) soll mit Lastwiderständen bestimmt werden. Der Strom darf dabei 0,50 A nicht überschreiten. Welchen kleinsten Lastwiderstand darfst du verwenden? Gib ihn in Ω an.',
    value: 16,
    unit: 'Ω',
    eps: 0.2,
    explanation:
      'Im Kreis liegen der Innenwiderstand und der Lastwiderstand in Reihe: I = U₀ / (R_i + R). Mit I = 0,50 A folgt R_i + R = 9,0 V / 0,50 A = 18 Ω, also R = 18 Ω − 2,0 Ω = 16 Ω. Kleinere Lastwiderstände würden den zulässigen Strom überschreiten.',
    fachwissen: fw(
      'Eine reale Spannungsquelle verhält sich wie eine ideale Quelle mit der Leerlaufspannung U₀ und einem Innenwiderstand R_i in Reihe. Der Strom im Kreis folgt aus U₀ und der Summe aller Widerstände.',
    ),
  }),
  val({
    key: 'pl-shunt-messbereich',
    q: 'Ein Drehspulinstrument hat den Innenwiderstand 2,0 kΩ und zeigt bei 50 µA Vollausschlag. Es soll mit einem parallel geschalteten Messwiderstand (Shunt) für Ströme bis 5,0 mA verwendet werden. Welchen Widerstand muss der Shunt haben? Gib ihn in Ω an.',
    value: 20.2,
    unit: 'Ω',
    eps: 0.2,
    explanation:
      'Bei Vollausschlag fließen 50 µA durch das Messwerk, an ihm liegt die Spannung 50 µA · 2,0 kΩ = 0,10 V. Durch den Shunt muss der Rest des Stroms fließen: 5,0 mA − 0,05 mA = 4,95 mA. Weil beide Zweige dieselbe Spannung haben, gilt R = 0,10 V / 4,95 mA ≈ 20,2 Ω.',
    fachwissen: fw(
      'Bei einer Parallelschaltung liegt an beiden Zweigen dieselbe Spannung, und der Gesamtstrom ist die Summe der Zweigströme. Ein Drehspulinstrument hat einen festen Innenwiderstand und einen Strom, bei dem der Zeiger voll ausschlägt.',
    ),
  }),
  mc({
    key: 'pl-mc-drift-erkennen',
    q: 'Bei einer Messreihe über mehrere Stunden erwärmt sich ein Bauteil langsam, und seine Werte driften. Welche Planungsmaßnahme macht die Drift sichtbar?',
    correct: 'Den ersten Messpunkt am Ende der Reihe wiederholen und beide Werte vergleichen.',
    wrong: [
      'Die Messwerte der späten Messpunkte weglassen, weil sie sicher fehlerhaft sind.',
      'Die Messreihe ohne Wiederholung durchführen, damit sich das Bauteil möglichst wenig erwärmt.',
      'Die Drift ignorieren, denn sie wirkt zufällig und mittelt sich bei der Ausgleichsgeraden heraus.',
    ],
    explanation:
      'Eine Drift verschiebt die Werte in Abhängigkeit von der Zeit, also systematisch. Stimmen der erste Messpunkt und seine Wiederholung am Ende nicht überein, ist die Drift erkannt und kann abgeschätzt oder durch eine andere Reihenfolge der Messpunkte verringert werden. Späte Werte einfach zu streichen verfälscht die Reihe, und eine zeitliche Drift mittelt sich nicht heraus.',
    fachwissen: fw(
      'Bei längeren Messreihen ändern sich Eigenschaften von Bauteilen und Geräten mit der Zeit, zum Beispiel durch Erwärmung. Der Plan einer Messreihe soll solche Einflüsse berücksichtigen.',
    ),
  }),
  mc({
    key: 'pl-mc-kupferdraht-temperatur',
    q: 'Du willst prüfen, ob der Widerstand eines Kupferdrahts von der Temperatur abhängt. Der Draht wird dazu im Wasserbad auf mehrere Temperaturen gebracht. Was muss im Versuchsplan stehen?',
    correct:
      'Länge und Querschnitt bleiben gleich; nur die Temperatur wird verändert, und der Messstrom bleibt klein.',
    wrong: [
      'Temperatur und Länge des Drahtes werden gleichzeitig verändert, damit man mehr verschiedene Messwerte erhält.',
      'Der Messstrom wird mit steigender Temperatur erhöht, damit der Zeigerausschlag stets gleich groß bleibt.',
      'Die Wassertemperatur genügt als Angabe, die Temperatur des Drahtes selbst muss nicht beachtet werden.',
    ],
    explanation:
      'Um die Abhängigkeit von genau einer Größe zu untersuchen, hält man alle anderen Größen konstant. Ein kleiner Messstrom verhindert, dass die Eigenerwärmung des Drahtes die eingestellte Temperatur verfälscht. Ändert man mehrere Größen zugleich, lässt sich der Einfluss der Temperatur nicht mehr abtrennen.',
    fachwissen: fw(
      'Soll eine Abhängigkeit untersucht werden, unterscheidet man die veränderte Größe, die gemessene Größe und die konstant gehaltenen Größen. Jede Störung, die die gemessene Größe zusätzlich beeinflusst, muss im Plan berücksichtigt werden.',
    ),
  }),
  pairs({
    key: 'pl-pairs-verfahren',
    q: 'Ordne jeder gesuchten Größe das Messverfahren zu, mit dem du sie im Praktikum bestimmen würdest.',
    pairs: [
      [
        'Spezifischer Widerstand eines Drahtes',
        'Spannung und Stromstärke am Draht sowie Länge und Durchmesser messen',
      ],
      [
        'Innenwiderstand einer Batterie',
        'Spannung bei mehreren Lastströmen messen und die Steigung der Geraden auswerten',
      ],
      [
        'Frequenz einer Wechselspannung',
        'Periodendauer am Oszilloskop ablesen und den Kehrwert bilden',
      ],
    ],
    extra: 'Nur die Leerlaufspannung ohne angeschlossene Last einmal messen',
    explanation:
      'Der spezifische Widerstand folgt indirekt aus R = U / I und den Abmessungen des Drahtes. Der Innenwiderstand zeigt sich im Spannungsabfall unter Last: U = U₀ − R_i · I, die Steigung der Geraden liefert R_i. Die Frequenz erhält man aus der Periodendauer, f = 1 / T. Die Leerlaufspannung allein sagt nichts über den Innenwiderstand.',
    fachwissen: fw(
      'Viele Größen lassen sich nicht direkt messen, sondern über einen Zusammenhang aus anderen Messgrößen bestimmen. Bei der Planung muss man deshalb festlegen, welche Größen gemessen werden und wie sie zur gesuchten Größe führen.',
    ),
  }),
  val({
    key: 'pl-zeitbasis-oszilloskop',
    q: 'Auf dem Oszilloskop sollen genau zwei vollständige Perioden einer 50-Hz-Spannung über die gesamte Schirmbreite von 10 Kästchen dargestellt werden. Welche Zeitbasis ist einzustellen? Gib sie in ms pro Kästchen an.',
    value: 4,
    unit: 'ms pro Kästchen',
    eps: 0.04,
    explanation:
      'Eine Periode dauert T = 1 / 50 Hz = 20 ms, zwei Perioden also 40 ms. Verteilt auf 10 Kästchen ergibt das 40 ms / 10 = 4,0 ms pro Kästchen.',
    fachwissen: fw(
      'Die Zeitbasis eines Oszilloskops gibt an, welche Zeit ein Kästchen in waagerechter Richtung entspricht. Die Periodendauer ist der Kehrwert der Frequenz.',
    ),
  }),
  multi({
    key: 'pl-multi-aufbauregeln',
    q: 'Du baust eine Messschaltung an einem regelbaren Netzgerät auf. Welche Regeln gehören in deinen Plan?',
    correct: [
      'Beim Umbauen der Schaltung die Spannung auf null stellen oder das Netzgerät ausschalten.',
      'Die Strombegrenzung des Netzgeräts vor dem Versuch auf den zulässigen Höchststrom einstellen.',
      'Bei unbekannter Größenordnung des Stroms mit dem größten Messbereich des Amperemeters beginnen.',
    ],
    wrong: [
      'Das Voltmeter in Reihe zum Prüfling legen, damit es denselben Strom erfasst wie das Amperemeter.',
      'Die Spannung zunächst voll aufdrehen und dann herunterregeln, bis der Zeiger im Messbereich steht.',
      'Die Messbereiche erst nach der Messreihe festlegen, wenn alle Werte bekannt sind.',
    ],
    explanation:
      'Beim Umbau kann sonst ein unbeabsichtigter Kurzschluss entstehen, und die Strombegrenzung schützt Prüfling und Gerät. Der größte Messbereich schützt das Amperemeter vor Überlastung; man schaltet erst herunter, wenn die Größenordnung bekannt ist. Das Voltmeter gehört parallel zum Prüfling, die Spannung steigert man von null aus, und die Messbereiche müssen vor der Messung gewählt werden.',
    fachwissen: fw(
      'Elektrische Messgeräte haben begrenzte Messbereiche und Innenwiderstände. Beim Aufbau sorgt man dafür, dass die zulässigen Ströme und Spannungen von Prüfling und Geräten zu keinem Zeitpunkt überschritten werden.',
    ),
  }),
)

// ─── 2) Messen ───────────────────────────────────────────────────────────────

const messung: Topic['generate'] = mixedVariants(
  meter({
    key: 'me-voltmeter-ablesen-draht',
    mode: 'read',
    instrument: 'voltmeter',
    q: 'Bei der Messung am Widerstandsdraht zeigt das Voltmeter die Spannung zwischen den Drahtenden. Lies den Messwert ab.',
    min: 0,
    max: 3,
    majorStep: 0.5,
    minorStep: 0.05,
    unit: 'V',
    value: 1.35,
    range: 'Messbereich 0 … 3 V',
    solution: '1,35 V',
    explanation:
      'Zwischen zwei Zahlenmarken (Abstand 0,5 V) liegen zehn Abschnitte, ein Abschnitt steht also für 0,05 V. Der Zeiger steht drei Abschnitte vor der Marke 1,5: 1,5 V − 0,15 V = 1,35 V.',
    fachwissen: fw(
      'Beim Ablesen eines Zeigerinstruments bestimmt man zuerst, wofür ein Abschnitt zwischen zwei Teilstrichen steht, und zählt dann ab der nächsten Zahlenmarke. Blickt man schräg auf den Zeiger, entsteht ein Ablesefehler durch Parallaxe.',
    ),
  }),
  meter({
    key: 'me-amperemeter-ablesen-lampe',
    mode: 'read',
    instrument: 'amperemeter',
    q: 'Das Amperemeter misst den Strom durch eine Glühlampe an einer festen Spannung. Lies die Stromstärke ab.',
    min: 0,
    max: 0.6,
    majorStep: 0.1,
    minorStep: 0.02,
    unit: 'A',
    value: 0.34,
    range: 'Messbereich 0 … 0,6 A',
    solution: '0,34 A',
    explanation:
      'Zwischen zwei Zahlenmarken (Abstand 0,1 A) liegen fünf Abschnitte, ein Abschnitt steht also für 0,02 A. Der Zeiger steht zwei Abschnitte hinter der Marke 0,3: 0,30 A + 0,04 A = 0,34 A.',
    fachwissen: fw(
      'Bei Zeigerinstrumenten richtet sich die Ablesegenauigkeit nach dem Abstand der Teilstriche. Die Zahl der Abschnitte zwischen zwei Zahlenmarken ergibt den Wert eines einzelnen Abschnitts.',
    ),
  }),
  meter({
    key: 'me-amperemeter-einstellen-draht',
    mode: 'set',
    instrument: 'amperemeter',
    q: 'Ein Widerstandsdraht mit 12,0 Ω wird an die Spannung 6,0 V gelegt. Stelle den Zeiger des Amperemeters auf die Stromstärke ein, die du erwartest.',
    min: 0,
    max: 1,
    majorStep: 0.2,
    minorStep: 0.05,
    unit: 'A',
    value: 0.5,
    startValue: 0,
    range: 'Messbereich 0 … 1 A',
    solution: 'Zeiger bei 0,5 A',
    explanation:
      'Nach dem Ohmschen Gesetz ist I = U / R = 6,0 V / 12,0 Ω = 0,5 A. Zwischen zwei Zahlenmarken (Abstand 0,2 A) liegen vier Abschnitte zu je 0,05 A; der Zeiger gehört zwei Abschnitte hinter die Marke 0,4.',
    fachwissen: fw(
      'Das Ohmsche Gesetz verknüpft Spannung, Stromstärke und Widerstand eines Drahtes bei konstanter Temperatur. Beim Einstellen eines Zeigers zählt man, wofür ein Abschnitt zwischen zwei Teilstrichen steht.',
    ),
  }),
  drawR({
    key: 'me-draw-dreieckspannung',
    q: 'Auf dem Oszilloskop steht die Zeitbasis 1 ms pro Kästchen und die Vertikalverstärkung 1 V pro Kästchen. Eine Dreieckspannung steigt in einer Periode in 2 ms linear von 0 V auf +3 V, fällt in 4 ms linear auf −3 V und steigt in 2 ms wieder auf 0 V. Zeichne eine Periode des Schirmbildes (Zeit in Kästchen waagerecht, Spannung in Kästchen senkrecht) als Streckenzug.',
    xRange: [0, 8],
    yRange: [-4, 4],
    segments: [
      [
        [0, 0],
        [2, 3],
      ],
      [
        [2, 3],
        [6, -3],
      ],
      [
        [6, -3],
        [8, 0],
      ],
    ],
    solution: 'Streckenzug (0|0) → (2|3) → (6|−3) → (8|0)',
    explanation:
      'Jedes Kästchen entspricht 1 ms und 1 V. Die Spannung steigt in 2 Kästchen auf +3 Kästchen, fällt dann über 4 Kästchen von +3 auf −3 und kehrt in 2 Kästchen nach 0 zurück. Der Betrag der Steigung ist auf allen Strecken 1,5 V pro ms.',
    fachwissen: fw(
      'Ein Oszilloskop stellt die Spannung über der Zeit dar: waagerecht gilt die Zeitbasis, senkrecht die Vertikalverstärkung. Aus der Kästchenzahl und dem Einstellwert ergibt sich die jeweilige physikalische Größe.',
    ),
    instruction:
      'Zeichne genau drei Strecken mit dem Streckenwerkzeug, jeweils zwischen zwei aufeinanderfolgenden Knickpunkten (Gitterpunkten):',
  }),
  val({
    key: 'me-tastkopf-spannung',
    q: 'Ein Tastkopf mit dem Teilerverhältnis 10 : 1 ist an das Oszilloskop angeschlossen; die Einstellung am Gerät ist 0,2 V pro Kästchen. Das Schirmbild einer Wechselspannung ist von Spitze zu Spitze 4,6 Kästchen hoch. Welche Spannung von Spitze zu Spitze liegt an der Messstelle an? Gib sie in V an.',
    value: 9.2,
    unit: 'V',
    eps: 0.09,
    explanation:
      'Am Eingang des Oszilloskops liegt 4,6 · 0,2 V = 0,92 V. Der Tastkopf hat die Spannung der Messstelle im Verhältnis 10 : 1 verkleinert, an der Messstelle liegt also das Zehnfache an: 10 · 0,92 V = 9,2 V.',
    fachwissen: fw(
      'Ein Tastkopf mit Teiler liegt zwischen Messstelle und Eingang des Oszilloskops. Die Anzeige am Schirm bezieht sich auf die Spannung am Eingang des Geräts, die Höhe in Kästchen ergibt sich aus der Einstellung der Vertikalverstärkung.',
    ),
  }),
  val({
    key: 'me-frequenz-dynamo',
    q: 'Das Oszilloskop zeigt die Spannung eines Fahrraddynamos bei der Zeitbasis 5 ms pro Kästchen. Eine vollständige Periode ist 3,6 Kästchen lang. Welche Frequenz hat die Spannung? Gib sie in Hz an.',
    value: 55.6,
    unit: 'Hz',
    eps: 0.6,
    explanation:
      'Die Periodendauer ist T = 3,6 · 5 ms = 18 ms. Die Frequenz ist der Kehrwert: f = 1 / 0,018 s ≈ 55,6 Hz.',
    fachwissen: fw(
      'Die Periodendauer entspricht der Länge einer Periode auf dem Schirm mal der Zeitbasis. Die Frequenz ist der Kehrwert der Periodendauer.',
    ),
  }),
  val({
    key: 'me-voltmeter-rueckwirkung-teiler',
    q: 'Zwei Widerstände von je 100 kΩ bilden einen Spannungsteiler an 12,0 V. Ein Voltmeter mit dem Innenwiderstand 100 kΩ misst die Spannung am unteren Widerstand. Welche Spannung zeigt es an? Gib sie in V an.',
    value: 4,
    unit: 'V',
    eps: 0.04,
    explanation:
      'Das Voltmeter liegt parallel zum unteren Widerstand: 100 kΩ ∥ 100 kΩ ergibt 50 kΩ. Die Spannung teilt sich nun im Verhältnis 100 kΩ : 50 kΩ auf, am unteren Teil liegen 12,0 V · 50 / 150 = 4,0 V statt der ungestörten 6,0 V. Die Messung verändert die Schaltung.',
    fachwissen: fw(
      'Ein Voltmeter mit endlichem Innenwiderstand liegt parallel zum Bauteil und bildet mit ihm einen gemeinsamen Ersatzwiderstand. Bei hochohmigen Schaltungen kann dadurch die gemessene Spannung merklich von der ursprünglichen abweichen.',
    ),
  }),
  multi({
    key: 'me-multi-messgeraete',
    q: 'Welche Aussagen zu Zeigerinstrumenten und ihrer Verwendung sind richtig?',
    correct: [
      'Ein Amperemeter soll einen möglichst kleinen Innenwiderstand haben, damit es den Strom im Kreis kaum verändert.',
      'Ein Voltmeter soll einen möglichst großen Innenwiderstand haben, damit es die zu messende Spannung kaum verändert.',
      'Der Zeigerausschlag sollte im oberen Teil der Skala liegen, weil dort die relative Unsicherheit kleiner ist.',
    ],
    wrong: [
      'Ein Amperemeter darf parallel zu einem Bauteil geschaltet werden, solange sein Messbereich groß genug ist.',
      'Der Messbereich sollte stets so groß wie möglich gewählt werden, damit der Zeiger niemals anschlägt.',
      'Die Klasse eines Zeigerinstruments gibt die Abweichung in Prozent des jeweiligen Messwerts an.',
    ],
    explanation:
      'Das Amperemeter wird vom Strom durchflossen und soll ihn möglichst wenig verändern, das Voltmeter liegt parallel und soll möglichst wenig Strom abzweigen. Weil die absolute Anzeigeunsicherheit über die Skala konstant ist, wird die relative Unsicherheit bei großem Ausschlag kleiner. Ein parallel geschaltetes Amperemeter überbrückt das Bauteil, ein zu großer Bereich verschenkt Genauigkeit, und die Klasse bezieht sich auf den Endwert des Messbereichs.',
    fachwissen: fw(
      'Innenwiderstand, Messbereich und Klasse bestimmen, wie stark ein Messgerät die Schaltung beeinflusst und wie groß seine Anzeigeunsicherheit ist. Die Klasse wird als Prozentsatz angegeben, dessen Bezugsgröße man kennen muss.',
    ),
  }),
  cause({
    key: 'me-cause-oszilloskop-befunde',
    q: 'Beim Messen einer 1-kHz-Sinusspannung am Oszilloskop fallen drei Befunde auf. Ordne jedem Befund die wahrscheinliche Ursache zu.',
    pairs: [
      [
        'Das Bild wandert ständig über den Schirm und steht nicht still.',
        'Der Triggerpegel liegt außerhalb der Signalhöhe oder die Triggerquelle ist falsch gewählt.',
      ],
      [
        'Die Spur ist nur ein flacher Streifen, der kaum über die Nulllage hinausragt.',
        'Die Vertikalverstärkung ist im Verhältnis zur Signalhöhe zu grob gewählt.',
      ],
      [
        'Vom Signal ist nur ein kleiner Teil einer einzigen Periode zu sehen.',
        'Die Zeitbasis ist im Verhältnis zur Periodendauer zu klein gewählt.',
      ],
    ],
    extra: 'Die Frequenz der Spannung ändert sich beim Anschließen des Tastkopfs.',
    leftTitle: 'Befund',
    rightTitle: 'Ursache',
    explanation:
      'Ohne passenden Trigger startet der Strahl bei jedem Durchlauf an einer anderen Stelle der Schwingung, das Bild wandert. Ist die Verstärkung zu grob, füllt das Signal nur einen kleinen Teil der Schirmhöhe aus. Ist die Zeitbasis zu klein, ist ein Kästchen sehr kurz, und nur ein Bruchteil der Periode passt auf den Schirm. Ein Tastkopf verändert die Frequenz des Signals nicht.',
    fachwissen: fw(
      'Wie ein Signal am Oszilloskop erscheint, hängt von Vertikalverstärkung, Zeitbasis und Trigger ab. Die Einstellungen müssen zur Höhe, zur Periodendauer und zur Form des Signals passen.',
    ),
  }),
  sort({
    key: 'me-sort-oszilloskop-ablauf',
    q: 'Du willst die Scheitelspannung und die Periodendauer einer unbekannten Wechselspannung am Oszilloskop messen. Ordne die Arbeitsschritte in einer sinnvollen Reihenfolge, beginne mit dem ersten.',
    labels: [
      'Eingang erden und die Nulllage des Strahls einstellen',
      'Signal anschließen, Vertikalverstärkung und Zeitbasis so wählen, dass ein bis zwei Perioden das Bild ausfüllen',
      'Triggerpegel einstellen, bis das Bild stillsteht',
      'Scheitelwert und Periodendauer in Kästchen ablesen',
      'Mit Vertikalverstärkung und Zeitbasis in Volt und Millisekunden umrechnen',
    ],
    explanation:
      'Zuerst legt man die Nulllage fest, auf die sich alle Spannungswerte beziehen; sie wird ohne Signal eingestellt. Danach schließt man das Signal an und passt Verstärkung und Zeitbasis an. Mit dem Trigger synchronisiert man, bis das Bild stillsteht. Erst am stehenden Bild liest man die Kästchenzahlen ab, und zuletzt rechnet man sie mit den Einstellwerten in Spannung und Zeit um.',
    fachwissen: fw(
      'Ein Oszilloskop stellt die Spannung über der Zeit dar. Für eine Messung müssen Nulllage, Verstärkung, Zeitbasis und Synchronisation (Trigger) zusammenpassen, und Kästchenzahlen werden mit den Einstellwerten in physikalische Größen umgerechnet.',
    ),
  }),
  mc({
    key: 'me-mc-drehspul-wechselspannung',
    q: 'Ein Drehspul-Voltmeter für Gleichspannung wird an die Netzwechselspannung (50 Hz, Scheitelwert 325 V) angeschlossen; der Messbereich ist 0 … 500 V. Was zeigt der Zeiger ungefähr an?',
    correct:
      'Ungefähr null, weil der träge Zeiger nur dem zeitlichen Mittelwert der Spannung folgt.',
    wrong: [
      'Den Effektivwert von etwa 230 V, denn Drehspulinstrumente messen stets Effektivwerte.',
      'Den Scheitelwert von 325 V, weil der Zeiger bis zum Maximum der Spannung ausschlägt.',
      'Einen Zeiger, der 50-mal je Sekunde zwischen +325 V und −325 V hin- und herschwingt.',
    ],
    explanation:
      'Das Drehmoment auf die Spule ist proportional zur momentanen Stromstärke, aber der Zeiger ist so träge, dass er bei 50 Hz nur dem zeitlichen Mittelwert folgt. Der Mittelwert einer Sinusspannung ist null, der Zeiger bleibt deshalb nahe der Nullmarke. Für Wechselspannungen braucht man Geräte, die den Effektivwert bilden, oder einen Gleichrichter.',
    fachwissen: fw(
      'Der Zeiger eines Drehspulinstruments hat ein Trägheitsmoment und eine Rückstellfeder. Er folgt Änderungen nur, wenn sie langsam gegenüber seiner Eigenschwingungsdauer ablaufen.',
    ),
  }),
  mc({
    key: 'me-mc-aufloesung-genauigkeit',
    q: 'Ein Digitalmultimeter zeigt 1,5003 V an. Folgt daraus, dass die Spannung auf 0,0001 V genau bekannt ist?',
    correct:
      'Nein; die Anzeige löst feiner auf, als das Gerät genau misst. Es gilt die Herstellerangabe.',
    wrong: [
      'Ja; die Genauigkeit eines Digitalgeräts entspricht stets der letzten angezeigten Stelle.',
      'Ja, aber nur, wenn man die Messung mindestens zehnmal wiederholt und den Mittelwert bildet.',
      'Nein; digitale Geräte haben keine Messunsicherheit, nur Rundungsfehler der Anzeige.',
    ],
    explanation:
      'Auflösung und Genauigkeit sind verschiedene Eigenschaften. Die Auflösung gibt an, welche Änderung die Anzeige noch darstellt. Die Herstellerangabe, etwa ±(0,05 % vom Messwert + 3 Digits), beschreibt dagegen die mögliche Abweichung vom wahren Wert, und sie ist meist deutlich größer als eine Einheit der letzten Stelle. Mittelung verringert nur zufällige, nicht systematische Abweichungen.',
    fachwissen: fw(
      'Bei Digitalgeräten gibt der Hersteller die Messunsicherheit meist aus einem relativen Anteil und einer Anzahl letzter Stellen (Digits) an. Die Auflösung ist die kleinste Änderung, die die Anzeige darstellen kann.',
    ),
  }),
  clickR({
    key: 'me-click-scheitel',
    q: 'Das Schirmbild zeigt Messpunkte einer Sinusspannung, auf ganze Kästchen gerundet (Zeit in Kästchen waagerecht, Spannung in Kästchen senkrecht). Tippe den Messpunkt an, bei dem die Spannung nach dem Start zum ersten Mal ihren Scheitelwert erreicht.',
    x: 2,
    y: 3,
    xRange: [0, 8],
    yRange: [-4, 4],
    markers: [
      { x: 0, y: 0 },
      { x: 1, y: 2 },
      { x: 2, y: 3 },
      { x: 3, y: 2 },
      { x: 4, y: 0 },
      { x: 5, y: -2 },
      { x: 6, y: -3 },
      { x: 7, y: -2 },
      { x: 8, y: 0 },
    ],
    explanation:
      'Der Scheitelwert ist die größte Spannung der Schwingung, hier 3 Kästchen. Sie wird nach einer Viertelperiode, also bei 2 Kästchen Zeit, zum ersten Mal erreicht. Bei 6 Kästchen liegt der negative Scheitelwert.',
    fachwissen: fw(
      'Der Scheitelwert ist der Betrag der größten Spannung einer Schwingung. Eine Periode besteht aus einem positiven und einem negativen Scheitel mit Nulldurchgängen dazwischen.',
    ),
    instruction: 'Tippe auf den passenden Messpunkt:',
  }),
  mc({
    key: 'me-mc-ohmmeter-eingebaut',
    q: 'Du willst den Widerstand eines Bauteils mit dem Ohmmeter-Bereich eines Multimeters bestimmen, während es noch in einer Schaltung eingebaut ist. Was ist zu beachten?',
    correct:
      'Die Schaltung muss spannungsfrei sein; parallele Zweige können das Ergebnis verfälschen.',
    wrong: [
      'Die Schaltung bleibt eingeschaltet, damit das Gerät den Strom durch das Bauteil messen kann.',
      'Der Wert ist stets richtig, weil das Gerät die Messung mit seiner eigenen Spannung selbst regelt.',
      'Man wählt den Spannungsbereich, denn der Widerstand folgt dann aus der Quellenspannung.',
    ],
    explanation:
      'Das Multimeter legt im Ohmmeter-Bereich selbst eine kleine Spannung an das Bauteil und misst den Strom. Liegt zusätzlich eine fremde Spannung an, ist das Ergebnis unbrauchbar, und das Gerät kann Schaden nehmen. Parallele Zweige der Schaltung leiten ebenfalls Strom, deshalb zeigt das Gerät einen zu kleinen Widerstand; im Zweifel trennt man das Bauteil an einem Ende ab.',
    fachwissen: fw(
      'Ein Ohmmeter bestimmt den Widerstand aus einer eigenen Messspannung und dem Strom, der dadurch fließt. Das Ergebnis ist der Quotient aus beiden Größen zwischen den Messpunkten.',
    ),
  }),
)

// ─── 3) Auswertung ───────────────────────────────────────────────────────────

const auswertung: Topic['generate'] = mixedVariants(
  drawLine({
    key: 'au-gerade-ersatzquelle',
    q: 'An einer Ersatzspannungsquelle (Netzgerät mit eingebautem Schutzwiderstand) wurde die Klemmenspannung U bei verschiedenen Strömen I gemessen und in das Diagramm eingetragen (I in A waagerecht, U in V senkrecht). Zeichne die Ausgleichsgerade.',
    xMax: 6,
    yMax: 12,
    data: [
      [1, 10],
      [2, 9],
      [3, 6],
      [4, 3],
      [5, 3],
    ],
    line: [
      [0, 12],
      [6, 0],
    ],
    solution: 'Gerade durch (0|12) und (6|0)',
    explanation:
      'Die Messpunkte streuen gleichmäßig um eine fallende Gerade; eine gute Ausgleichsgerade verläuft so, dass etwa gleich viele Punkte oberhalb und unterhalb liegen und die Abweichungen klein bleiben. Sie schneidet die Spannungsachse bei 12 V (Leerlaufspannung) und fällt mit 2 V je Ampere, läuft also durch (0|12) und (6|0).',
    fachwissen: fw(
      'Für eine reale Spannungsquelle gilt U = U₀ − R_i · I: Die Klemmenspannung ist eine fallende Gerade über der Stromstärke. Eine Ausgleichsgerade läuft zwischen den Messpunkten hindurch, ohne dass sie durch einen bestimmten Punkt gezwungen wird.',
    ),
  }),
  val({
    key: 'au-kurzschlussstrom-gerade',
    q: 'Die Ausgleichsgerade U = U₀ − R_i · I für einen Akkupack verläuft durch die Punkte (2,0 A | 5,0 V) und (6,0 A | 3,0 V). Welcher Kurzschlussstrom ergibt sich aus der Geraden? Gib ihn in A an.',
    value: 12,
    unit: 'A',
    eps: 0.12,
    explanation:
      'Die Steigung beträgt (3,0 V − 5,0 V) / (6,0 A − 2,0 A) = −0,50 V/A, also R_i = 0,50 Ω. Bei I = 0 ergibt die Gerade U₀ = 5,0 V + 0,50 V/A · 2,0 A = 6,0 V. Der Kurzschlussstrom ist der Strom bei U = 0: I_K = U₀ / R_i = 6,0 V / 0,50 Ω = 12 A.',
    fachwissen: fw(
      'Aus einer Geraden U = U₀ − R_i · I lesen sich der Betrag der Steigung als Innenwiderstand und der Achsenabschnitt als Leerlaufspannung ab. Der Kurzschlussstrom ist der Strom, bei dem die Klemmenspannung null wird.',
    ),
  }),
  click({
    key: 'au-click-ausreisser',
    q: 'Bei der Vermessung eines Widerstands wurde der Strom I (in Vielfachen von 0,1 A, waagerecht) und die Spannung U (in V, senkrecht) gemessen. Fünf Punkte passen zu einem proportionalen Zusammenhang. Tippe den Messpunkt an, der nicht zu den übrigen passt.',
    x: 4,
    y: 9,
    xMax: 7,
    yMax: 14,
    markers: [
      { x: 1, y: 2 },
      { x: 2, y: 4 },
      { x: 3, y: 6 },
      { x: 4, y: 9 },
      { x: 5, y: 10 },
      { x: 6, y: 12 },
    ],
    explanation:
      'Die anderen Punkte liegen alle auf der Ursprungsgeraden U = 2 V je Kästchen. Bei I = 4 Kästchen würde man 8 V erwarten; der Punkt (4|9) liegt 1 V darüber und fällt aus dem Muster. Vor dem Streichen prüft man, ob ein Ablesefehler vorliegt, und dokumentiert den Befund.',
    fachwissen: fw(
      'Ein Ausreißer ist ein Messpunkt, der deutlich stärker von der erwarteten Gesetzmäßigkeit abweicht als die übrigen. Ob er ein Ablesefehler ist oder auf einen echten Effekt hindeutet, entscheidet erst eine Überprüfung.',
    ),
    instruction: 'Tippe auf den auffälligen Messpunkt:',
  }),
  pairs({
    key: 'au-pairs-linearisieren',
    q: 'Mit welcher Auftragung erhältst du in den folgenden Versuchen jeweils eine Gerade? Ordne zu.',
    pairs: [
      [
        'Coulombkraft zwischen zwei Kugeln im Abstand r, F ∼ 1/r²',
        'Kraft F über 1/r² auftragen',
      ],
      [
        'Bahnradius im Fadenstrahlrohr bei festem B, r ∼ √U',
        'Quadrat des Radius r² über der Spannung U auftragen',
      ],
      [
        'Leistung an einem Widerstand bei steigender Spannung, P ∼ U²',
        'Leistung P über U² auftragen',
      ],
    ],
    extra: 'Spannung U über dem Kehrwert 1/I auftragen',
    explanation:
      'Linearisieren heißt, die Größen so zu wählen, dass der Zusammenhang eine Gerade durch den Ursprung ergibt. Bei F ∼ 1/r² trägt man F über 1/r² auf, bei r ∼ √U ist r² ∼ U, und bei P ∼ U² ist P über U² linear. Eine Auftragung von U über 1/I gehört zu keinem dieser Zusammenhänge.',
    fachwissen: fw(
      'Eine Potenzabhängigkeit y ∼ xⁿ wird zur Geraden, wenn man y über xⁿ aufträgt. Welche Größe man auf welche Achse legt, richtet sich danach, welche Größe in der Rechnung als Steigung erscheinen soll.',
    ),
  }),
  val({
    key: 'au-em-aus-steigung',
    q: 'Im Fadenstrahlrohr wurde für verschiedene Beschleunigungsspannungen U der Bahnradius r der Elektronen gemessen; die Flussdichte beträgt B = 0,75 mT. Trägt man r² über U auf, ergibt die Ausgleichsgerade die Steigung 2,02·10⁻⁵ m²/V. Berechne die spezifische Ladung e/m der Elektronen. Gib sie in der Einheit 10¹¹ C/kg an.',
    value: 1.76,
    unit: '10¹¹ C/kg',
    eps: 0.02,
    explanation:
      'Aus r² = 2 · m · U / (e · B²) folgt die Steigung s = 2 / ((e/m) · B²), also e/m = 2 / (s · B²). Mit B² = (0,75·10⁻³ T)² = 5,625·10⁻⁷ T² ergibt sich e/m = 2 / (2,02·10⁻⁵ m²/V · 5,625·10⁻⁷ T²) ≈ 1,76·10¹¹ C/kg.',
    fachwissen: fw(
      'Elektronen, die durch die Spannung U beschleunigt wurden, durchlaufen in einem homogenen Magnetfeld senkrecht zur Feldrichtung eine Kreisbahn mit r² = 2 · m · U / (e · B²). Die Steigung einer Geraden r² über U enthält deshalb die spezifische Ladung und die Flussdichte.',
    ),
  }),
  drawPoints({
    key: 'au-punkte-draht-r-l',
    q: 'Am Konstantandraht (Durchmesser 0,20 mm) wurde der Widerstand in Abhängigkeit von der Drahtlänge gemessen, auf ganze Ω gerundet: 10 cm → 2 Ω, 20 cm → 3 Ω, 30 cm → 5 Ω, 40 cm → 6 Ω, 50 cm → 8 Ω. Trage die Messpunkte ein (1 Kästchen waagerecht = 10 cm, 1 Kästchen senkrecht = 1 Ω).',
    xMax: 6,
    yMax: 9,
    points: [
      [1, 2],
      [2, 3],
      [3, 5],
      [4, 6],
      [5, 8],
    ],
    solution: 'Punkte (1|2), (2|3), (3|5), (4|6), (5|8)',
    explanation:
      'Die Länge wird in Einheiten von 10 cm aufgetragen, der Widerstand in Ω: 10 cm entspricht 1 Kästchen, 50 cm entsprechen 5 Kästchen. Die Punkte liegen nahe einer Ursprungsgeraden mit etwa 1,6 Ω je Kästchen.',
    fachwissen: fw(
      'Bevor man ausgleicht, trägt man die Messwerte mit passender Achsenteilung auf. Die unabhängige Größe kommt auf die waagerechte, die gemessene Größe auf die senkrechte Achse.',
    ),
    instruction: 'Setze die Messpunkte mit dem Punktwerkzeug auf die Gitterpunkte:',
  }),
  val({
    key: 'au-rho-aus-steigung',
    q: 'Für den Konstantandraht mit dem Durchmesser 0,20 mm liefert die Ausgleichsgerade R über l die Steigung 15,6 Ω/m. Berechne den spezifischen Widerstand des Drahtes. Gib ihn in Ω·mm²/m an.',
    value: 0.49,
    unit: 'Ω·mm²/m',
    eps: 0.005,
    explanation:
      'Aus R = ρ · l / A folgt, dass die Steigung R/l gleich ρ / A ist. Mit A = π · (0,20 mm)² / 4 ≈ 0,0314 mm² ergibt sich ρ = 15,6 Ω/m · 0,0314 mm² ≈ 0,49 Ω·mm²/m.',
    fachwissen: fw(
      'Der Widerstand eines Drahtes wächst proportional zu seiner Länge: R = ρ · l / A. In der Auftragung R über l enthält die Steigung die Größen ρ und A, die Querschnittsfläche eines runden Drahtes ist A = π · d² / 4.',
    ),
  }),
  val({
    key: 'au-steigungsunsicherheit-grenzgeraden',
    q: 'Für die Messreihe R über l am Draht legt man zwei Grenzgeraden, die noch zu den Messpunkten passen: eine steile mit 17,0 Ω/m und eine flache mit 14,2 Ω/m. Als beste Steigung gilt der Mittelwert beider. Wie groß ist die Unsicherheit der Steigung, wenn man sie als halbe Differenz der Grenzsteigungen angibt? Gib sie in Ω/m an.',
    value: 1.4,
    unit: 'Ω/m',
    eps: 0.02,
    explanation:
      'Die halbe Differenz der Grenzsteigungen ist (17,0 − 14,2) Ω/m / 2 = 1,4 Ω/m. Die beste Steigung ist der Mittelwert (17,0 + 14,2) / 2 Ω/m = 15,6 Ω/m, das Ergebnis lautet also (15,6 ± 1,4) Ω/m. Das entspricht einer relativen Unsicherheit von etwa 9 %.',
    fachwissen: fw(
      'Grenzgeraden sind die steilste und die flachste Gerade, die noch im Rahmen der Messunsicherheiten zu den Messpunkten passen. Aus ihren Steigungen schätzt man die Unsicherheit der Steigung der Ausgleichsgeraden ab.',
    ),
  }),
  multi({
    key: 'au-multi-achsenabschnitt',
    q: 'Bei der Messreihe R über l an einem Draht schneidet die Ausgleichsgerade die R-Achse bei +0,4 Ω. Welche Aussagen sind richtig?',
    correct: [
      'Ein konstanter Zusatzwiderstand in Reihe, etwa durch Kontakte und Zuleitungen, ist eine mögliche Ursache.',
      'Die Steigung der Geraden hängt von diesem konstanten Anteil nicht ab und liefert weiterhin ρ / A.',
      'Man dokumentiert den Achsenabschnitt im Bericht und deutet ihn, statt ihn zu verschweigen.',
    ],
    wrong: [
      'Der Draht hätte bei der Länge null einen Widerstand von 0,4 Ω; damit ist das Gesetz R ∼ l widerlegt.',
      'Die Gerade muss nachträglich durch den Ursprung gelegt werden, sonst ist die Auswertung falsch.',
      'Die Steigung muss um 0,4 Ω/m verringert werden, bevor man ρ berechnet.',
    ],
    explanation:
      'Ein Achsenabschnitt ungleich null deutet auf einen konstanten Summanden hin, den die Messanordnung zusätzlich enthält. Er verschiebt die Gerade, ändert aber ihre Steigung nicht. Der Zusammenhang R ∼ l bleibt für den Draht gültig; das Gesetz ist nicht widerlegt. Den Ursprung erzwingt man nicht, und die Einheiten von Achsenabschnitt (Ω) und Steigung (Ω/m) lassen sich nicht gegeneinander verrechnen.',
    fachwissen: fw(
      'Bei einer Geraden y = m · x + b enthält die Steigung m den proportionalen Zusammenhang, der Achsenabschnitt b einen konstanten Anteil. Beide Größen werden getrennt bestimmt und gedeutet.',
    ),
  }),
  cause({
    key: 'au-cause-diagrammbefunde',
    q: 'Beim Auswerten dreier Diagramme fallen dir Befunde auf. Ordne jedem Befund die passende Deutung zu.',
    pairs: [
      [
        'Die Messpunkte der Kennlinie eines Metalldrahtes (U waagerecht, I senkrecht) liegen bei großen Strömen unter der Ursprungsgeraden.',
        'Der Draht erwärmt sich, sein Widerstand steigt, die Kennlinie flacht ab.',
      ],
      [
        'Die Punkte liegen gleichmäßig verteilt auf beiden Seiten der Ausgleichsgeraden.',
        'Die Abweichungen sind zufällig, ein Hinweis auf ein falsches Modell besteht nicht.',
      ],
      [
        'Die Abweichungen von der Geraden sind erst positiv, dann negativ, dann wieder positiv.',
        'Der Zusammenhang ist nicht linear, das gewählte Modell passt nicht.',
      ],
    ],
    extra: 'Das Messgerät hat einen Nullpunktfehler, der alle Punkte verschiebt.',
    leftTitle: 'Befund im Diagramm',
    rightTitle: 'Deutung',
    explanation:
      'Erwärmung vergrößert den Widerstand von Metall, daher sinkt die Stromstärke bei großen Spannungen unter die Proportionalität. Gleichmäßig verteilte Abweichungen ohne Muster sind typisch für zufällige Messabweichungen. Ein Muster aus erst positiven, dann negativen, dann wieder positiven Abweichungen zeigt eine Krümmung, die die Gerade nicht erfasst. Ein Nullpunktfehler würde alle Punkte gemeinsam verschieben.',
    fachwissen: fw(
      'Die Abweichungen der Messpunkte von der Ausgleichsgeraden nennt man Residuen. Sie verraten, ob ein Modell passt: Zufällige Residuen haben kein Muster, systematische folgen einem Verlauf.',
    ),
  }),
  sort({
    key: 'au-sort-auswerteablauf',
    q: 'Du wertest eine Messreihe mit Ausgleichsgerade aus. Ordne die Arbeitsschritte in einer sinnvollen Reihenfolge, beginne mit dem ersten.',
    labels: [
      'Messwerte mit Einheiten und Unsicherheiten in einer Tabelle ordnen',
      'Geeignete Auftragung wählen und die Messpunkte eintragen',
      'Auffällige Punkte im Diagramm auf Ablese- oder Schaltfehler prüfen',
      'Ausgleichsgerade und Grenzgeraden einzeichnen',
      'Steigung und Achsenabschnitt mit Unsicherheit bestimmen',
      'Ergebnis mit Einheit angeben und mit dem Erwartungswert vergleichen',
    ],
    explanation:
      'Die Tabelle ordnet die Rohdaten. Danach wählt man die Auftragung und trägt die Punkte ein, denn auffällige Werte erkennt man im Diagramm. Erst wenn geklärt ist, welche Punkte verwendbar sind, zeichnet man die Geraden ein und liest Steigung und Achsenabschnitt samt Unsicherheit ab. Der Vergleich mit dem Erwartungswert steht am Ende, weil er das Ergebnis voraussetzt.',
    fachwissen: fw(
      'Die Auswertung geht von den Rohdaten zu einer Aussage. Jeder Schritt baut auf einem vorangehenden auf.',
    ),
  }),
  bars({
    key: 'au-balken-leistungsanpassung',
    q: 'Eine Experimentierquelle hat die Leerlaufspannung 6,0 V und den Innenwiderstand 1,0 Ω. Sie wird nacheinander mit den Lastwiderständen 0,5 Ω, 1,0 Ω und 2,0 Ω belastet. Zeichne ein Säulendiagramm der an der Last umgesetzten Leistung in W.',
    categories: ['0,5 Ω', '1,0 Ω', '2,0 Ω'],
    data: [8, 9, 8],
    yMax: 10,
    step: 1,
    yLabel: 'Last-Leistung in W',
    explanation:
      'Der Strom ist I = U₀ / (R_i + R), die Leistung an der Last P = I² · R. Bei 0,5 Ω fließen 4,0 A, P = 8,0 W; bei 1,0 Ω sind es 3,0 A, P = 9,0 W; bei 2,0 Ω sind es 2,0 A, P = 8,0 W. Die Leistung ist am größten, wenn der Lastwiderstand gleich dem Innenwiderstand ist (Leistungsanpassung).',
    fachwissen: fw(
      'Eine reale Quelle mit Leerlaufspannung U₀ und Innenwiderstand R_i liefert an die Last R den Strom I = U₀ / (R_i + R). Die Leistung an der Last ist P = I² · R.',
    ),
  }),
  mc({
    key: 'au-mc-ausreisser-vorgehen',
    q: 'In einer Messreihe weicht ein Punkt deutlich von der Ausgleichsgeraden ab. Wie gehst du vor?',
    correct:
      'Ich suche einen Ablese- oder Schaltfehler, messe nach und dokumentiere meine Entscheidung.',
    wrong: [
      'Ich lasse den Punkt ohne Angabe weg, weil die Gerade ohne ihn überzeugender aussieht.',
      'Ich ersetze den Wert durch einen Wert auf der Geraden, damit die Messreihe in sich stimmig bleibt.',
      'Ich verschiebe die Gerade so, dass sie genau durch den auffälligen Punkt verläuft.',
    ],
    explanation:
      'Ein Ausreißer darf nicht stillschweigend entfernt oder verändert werden. Man sucht zuerst eine Ursache, wiederholt die Messung und dokumentiert die Entscheidung, damit andere sie nachvollziehen können. Verschiebt man die Gerade zu einem einzelnen Punkt, verschlechtert man die Anpassung an alle übrigen.',
    fachwissen: fw(
      'Messdaten sind die Grundlage der Auswertung. Ein auffälliger Punkt ist zunächst ein Befund, dessen Ursache man nicht kennt.',
    ),
  }),
  mc({
    key: 'au-mc-ursprung-erzwingen',
    q: 'Die Theorie erwartet für eine Messreihe eine Proportionalität y ∼ x. Wie legst du die Ausgleichsgerade?',
    correct:
      'Ich lasse die Gerade frei und prüfe, ob der Achsenabschnitt mit null verträglich ist.',
    wrong: [
      'Ich lege sie stets durch den Ursprung, denn proportionale Größen ergeben immer eine Ursprungsgerade.',
      'Ich ignoriere den Achsenabschnitt vollständig, weil er immer nur ein Messfehler ist.',
      'Ich wähle die Gerade mit dem kleinsten Achsenabschnitt, damit sie der Theorie nahekommt.',
    ],
    explanation:
      'Ob die Proportionalität gilt, soll die Messung zeigen und nicht vorausgesetzt werden. Eine freie Gerade liefert einen Achsenabschnitt; ist er mit null verträglich, stützt das die Theorie, andernfalls deutet er auf einen systematischen Anteil hin. Erzwingt man den Ursprung, verschleiert man genau diesen Befund.',
    fachwissen: fw(
      'Eine Ausgleichsgerade y = m · x + b hat zwei freie Parameter, die aus den Messpunkten bestimmt werden. Die Theorie legt fest, welche Werte man für sie erwartet.',
    ),
  }),
  val({
    key: 'au-vertraeglichkeit-widerstand',
    q: 'Ein Widerstand wurde zu 47,8 Ω ± 0,6 Ω bestimmt. Der Hersteller nennt 47,0 Ω ± 0,5 Ω. Berechne den Quotienten aus dem Betrag der Differenz beider Werte und der kombinierten Unsicherheit √(u₁² + u₂²). Gib den Quotienten ohne Einheit an.',
    value: 1.02,
    unit: '',
    eps: 0.02,
    explanation:
      'Die Differenz beträgt 47,8 Ω − 47,0 Ω = 0,8 Ω. Die kombinierte Unsicherheit ist √(0,6² + 0,5²) Ω = √0,61 Ω ≈ 0,78 Ω. Der Quotient ist 0,8 / 0,78 ≈ 1,02. Üblicherweise bezeichnet man Werte als verträglich, wenn der Quotient höchstens etwa 2 beträgt, hier ist das erfüllt.',
    fachwissen: fw(
      'Zwei Messergebnisse mit den Unsicherheiten u₁ und u₂ vergleicht man über das Verhältnis ihrer Differenz zur kombinierten Unsicherheit √(u₁² + u₂²). Je kleiner dieses Verhältnis, desto besser stimmen die Ergebnisse überein.',
    ),
  }),
  nl({
    key: 'au-nl-steigungen-widerstaende',
    q: 'Drei Ausgleichsgeraden der Auftragung U über I (U in V senkrecht, I in A waagerecht) laufen durch den Ursprung. Gerade A geht durch (0,10 A | 2,0 V) und (0,30 A | 6,0 V), Gerade B durch (0,10 A | 3,0 V) und (0,40 A | 12,0 V), Gerade C durch (0,20 A | 3,0 V) und (0,60 A | 9,0 V). Ordne jeder Geraden den Widerstand zu, den ihre Steigung angibt (Zahlengerade in Ω).',
    min: 0,
    max: 40,
    step: 5,
    labelEvery: 5,
    snap: 5,
    items: [
      { id: 'a', label: 'A', value: 20 },
      { id: 'b', label: 'B', value: 30 },
      { id: 'c', label: 'C', value: 15 },
    ],
    solution: 'A: 20 Ω; B: 30 Ω; C: 15 Ω',
    explanation:
      'Die Steigung ist ΔU / ΔI: Für A gilt (6,0 V − 2,0 V) / (0,30 A − 0,10 A) = 20 Ω, für B gilt (12,0 V − 3,0 V) / (0,40 A − 0,10 A) = 30 Ω und für C gilt (9,0 V − 3,0 V) / (0,60 A − 0,20 A) = 15 Ω. Eine steilere Gerade in der U-I-Auftragung gehört zu einem größeren Widerstand.',
    fachwissen: fw(
      'Die Steigung einer Geraden ist der Quotient aus der Änderung der senkrecht aufgetragenen Größe und der Änderung der waagerecht aufgetragenen Größe. Welche Größe auf welcher Achse liegt, bestimmt, was die Steigung physikalisch bedeutet.',
    ),
    instruction: 'Ziehe jede Gerade auf den passenden Widerstand:',
  }),
  pairs({
    key: 'au-pairs-temperatur-gerade',
    q: 'Für einen Kupferdraht wurde der Widerstand R bei verschiedenen Temperaturen ϑ (in °C) gemessen und R über ϑ aufgetragen. Ordne jeder Größe der Geraden ihre physikalische Deutung zu.',
    pairs: [
      [
        'Achsenabschnitt der Geraden auf der R-Achse',
        'Widerstand R₀ des Drahtes bei 0 °C',
      ],
      [
        'Steigung der Geraden',
        'Zunahme des Widerstands je Kelvin Temperaturänderung',
      ],
      [
        'Schnittpunkt der verlängerten Geraden mit der ϑ-Achse',
        'Rechnerische Temperatur für R = 0, weit außerhalb des Messbereichs',
      ],
    ],
    extra: 'Höchste Temperatur, bis zu der der Draht belastet werden darf',
    explanation:
      'Für ϑ = 0 °C liefert die Gerade R₀, das ist der Achsenabschnitt. Die Steigung gibt an, wie viel Widerstand je Kelvin hinzukommt. Der Schnittpunkt mit der ϑ-Achse ist eine Extrapolation weit über den gemessenen Bereich hinaus und besagt nur, wo die Gerade rechnerisch null erreichen würde; die Belastbarkeit des Drahtes folgt daraus nicht.',
    fachwissen: fw(
      'Für viele Metalle ist der Widerstand um Raumtemperatur näherungsweise linear von der Temperatur abhängig. Die Deutung einer Geraden ergibt sich, wenn man sie in der Form y = m · x + b mit dem physikalischen Zusammenhang vergleicht.',
    ),
  }),
  val({
    key: 'au-alpha-aus-gerade',
    q: 'Die Ausgleichsgerade R über ϑ (ϑ in °C) eines Kupferdrahts hat die Steigung 0,0400 Ω/K und schneidet die R-Achse bei 10,2 Ω. Berechne den Temperaturkoeffizienten α aus R(ϑ) = R₀ · (1 + α · ϑ). Gib ihn in der Einheit 10⁻³ je Kelvin an.',
    value: 3.92,
    unit: '10⁻³ /K',
    eps: 0.04,
    explanation:
      'Aus R = R₀ + R₀ · α · ϑ folgt: der Achsenabschnitt ist R₀ = 10,2 Ω, die Steigung ist R₀ · α. Damit ist α = 0,0400 Ω/K / 10,2 Ω ≈ 3,92·10⁻³ je Kelvin.',
    fachwissen: fw(
      'Beim linearen Ansatz R(ϑ) = R₀ · (1 + α · ϑ) enthält die Gerade R über ϑ zwei Informationen. Der Achsenabschnitt und die Steigung hängen auf verschiedene Weise von R₀ und α ab.',
    ),
  }),
)

// ─── 4) Messunsicherheit ─────────────────────────────────────────────────────

const unsicherheit: Topic['generate'] = mixedVariants(
  val({
    key: 'un-innenwiderstand-zweipunkt',
    q: 'Der Innenwiderstand einer Batterie wird aus der Leerlaufspannung U₀ = 6,00 V ± 0,02 V, der Klemmenspannung U = 5,40 V ± 0,02 V unter Last und dem Laststrom I = 0,300 A ± 0,005 A bestimmt: R_i = (U₀ − U) / I. Berechne die absolute Größtunsicherheit ΔR_i. Gib sie in Ω an.',
    value: 0.167,
    unit: 'Ω',
    eps: 0.002,
    explanation:
      'Es ist R_i = 0,60 V / 0,300 A = 2,00 Ω. Die Differenz U₀ − U hat die absolute Unsicherheit 0,02 V + 0,02 V = 0,04 V, relativ 0,04 / 0,60 ≈ 6,67 %. Der Strom trägt 0,005 / 0,300 ≈ 1,67 % bei. Beim Quotienten addieren sich die relativen Unsicherheiten zu 8,33 %, also ΔR_i ≈ 0,0833 · 2,00 Ω ≈ 0,167 Ω.',
    fachwissen: fw(
      'Eine Batterie wird durch die Leerlaufspannung und den Innenwiderstand beschrieben, unter Last sinkt die Klemmenspannung. Bei zusammengesetzten Formeln fasst man zuerst die Differenzen oder Summen zusammen und wendet dann die Regel für den Quotienten an.',
    ),
  }),
  val({
    key: 'un-klasse-widerstand',
    q: 'Zur Bestimmung eines Widerstands zeigt ein Zeigervoltmeter (Klasse 1,0, Bereich 0 … 3 V) die Spannung 2,40 V und ein Zeigeramperemeter (Klasse 1,5, Bereich 0 … 0,6 A) die Stromstärke 0,34 A. Die Klasse bezieht sich auf den Endwert des Bereichs. Berechne die absolute Größtunsicherheit von R = U / I. Gib sie in Ω an.',
    value: 0.275,
    unit: 'Ω',
    eps: 0.003,
    explanation:
      'Die Unsicherheit der Spannung ist 1,0 % von 3 V = 0,030 V, das sind 1,25 % von 2,40 V. Beim Strom sind es 1,5 % von 0,6 A = 0,009 A, das sind 2,65 % von 0,34 A. Beim Quotienten addieren sich die relativen Unsicherheiten zu 3,90 %. Mit R = 2,40 V / 0,34 A ≈ 7,06 Ω folgt ΔR ≈ 0,039 · 7,06 Ω ≈ 0,275 Ω.',
    fachwissen: fw(
      'Bei einem Quotienten addieren sich die relativen Größtunsicherheiten der beteiligten Messgrößen. Die Anzeigeunsicherheit eines Zeigerinstruments folgt aus seiner Klasse und dem Endwert des Messbereichs.',
    ),
  }),
  mc({
    key: 'un-mc-voltmeter-korrektur',
    q: 'Ein Widerstand wird aus Spannung und Stromstärke bestimmt. Das Voltmeter liegt dabei an Widerstand und Amperemeter zusammen; das Amperemeter hat den bekannten Innenwiderstand 1,0 Ω. Der berechnete Wert ist deshalb 5,0 Ω, obwohl der Widerstand selbst kleiner ist. Wie behandelst du diesen Fehler im Bericht?',
    correct:
      'Als systematischen Fehler: Ich rechne ihn aus dem bekannten Innenwiderstand heraus und nenne die Korrektur.',
    wrong: [
      'Als zufälligen Fehler: Ich wiederhole die Messung oft und bilde den Mittelwert, dann verschwindet er.',
      'Gar nicht, denn Messgeräte liefern immer die wahren Werte, wenn sie richtig angeschlossen sind.',
      'Als Ablesefehler: Ich lese die Anzeige genauer ab, dann fällt die Abweichung weg.',
    ],
    explanation:
      'Der Fehler hat eine feste Ursache und wirkt bei jeder Messung in dieselbe Richtung, er ist also systematisch. Weil der Innenwiderstand des Amperemeters bekannt ist, kann man ihn vom gemessenen Wert abziehen: 5,0 Ω − 1,0 Ω = 4,0 Ω. Wiederholen und Mitteln verringert nur zufällige Abweichungen.',
    fachwissen: fw(
      'Rückwirkungen von Messgeräten haben eine feste Ursache und lassen sich oft berechnen. Man unterscheidet Abweichungen, die man korrigieren kann, von solchen, die man nur abschätzen kann.',
    ),
  }),
  val({
    key: 'un-oszilloskop-frequenz',
    q: 'Am Oszilloskop (Zeitbasis 1,0 ms pro Kästchen) wird die Periodendauer einer Wechselspannung zu 4,0 Kästchen gemessen; die Ablesung ist auf ± 0,1 Kästchen genau. Die Frequenz folgt aus f = 1 / T. Wie groß ist die absolute Größtunsicherheit Δf? Gib sie in Hz an.',
    value: 6.25,
    unit: 'Hz',
    eps: 0.07,
    explanation:
      'Die Periodendauer ist T = 4,0 ms mit der Unsicherheit 0,1 ms, relativ 2,5 %. Die Frequenz ist f = 1 / 4,0 ms = 250 Hz. Der Kehrwert hat denselben Betrag der relativen Unsicherheit wie T, also 2,5 %, und damit Δf = 0,025 · 250 Hz = 6,25 Hz.',
    fachwissen: fw(
      'Die Periodendauer ist der Kehrwert der Frequenz. Bei einer Größe mit dem Exponenten n in der Formel geht der Betrag von n als Gewicht in die relative Größtunsicherheit ein.',
    ),
  }),
  val({
    key: 'un-digit-absolut',
    q: 'Ein Digitalmultimeter zeigt im Bereich mit der Auflösung 0,01 V die Spannung 5,00 V an. Die Herstellerangabe lautet ± (0,5 % vom Messwert + 3 Digits); ein Digit ist die letzte angezeigte Stelle. Wie groß ist die absolute Unsicherheit der Messung? Gib sie in V an.',
    value: 0.055,
    unit: 'V',
    eps: 0.001,
    explanation:
      'Der Anteil vom Messwert beträgt 0,5 % von 5,00 V = 0,025 V. Drei Digits entsprechen 3 · 0,01 V = 0,03 V. Zusammen ergibt sich die absolute Unsicherheit 0,025 V + 0,03 V = 0,055 V.',
    fachwissen: fw(
      'Bei Digitalgeräten besteht die Herstellerangabe aus einem Prozentsatz des Messwerts und einer Anzahl von Digits der letzten Stelle. Beide Anteile werden zur absoluten Unsicherheit zusammengefasst.',
    ),
  }),
  pairs({
    key: 'un-pairs-unsicherheitsquellen',
    q: 'Ordne jeder Messsituation zu, wie man daraus eine Angabe für die Unsicherheit gewinnt.',
    pairs: [
      [
        'Länge mit einem Lineal mit Millimeterteilung gemessen, Kante zwischen zwei Strichen',
        'Etwa ein halber Skalenteil, hier 0,5 mm, als Ablesegenauigkeit',
      ],
      [
        'Festwiderstand mit dem Aufdruck „± 5 %“',
        'Die Toleranzgrenzen als Größtunsicherheit des Widerstandswerts übernehmen',
      ],
      [
        'Digitalmultimeter mit der Herstellerangabe „± (1 % + 3 Digits)“',
        'Anteil des Messwerts und Digits der letzten Stelle zur absoluten Unsicherheit addieren',
      ],
    ],
    extra: 'Stets ein Prozent des Messwerts ansetzen, unabhängig vom Gerät',
    explanation:
      'Bei einer Skala schätzt man die Ablesegenauigkeit aus dem Teilstrichabstand, meist als halben Skalenteil. Ein Bauteil mit Toleranzangabe hat laut Hersteller einen Wert innerhalb dieser Grenzen. Bei Digitalgeräten setzt sich die Unsicherheit aus einem Anteil vom Messwert und einer Zahl von Einheiten der letzten Stelle zusammen. Ein fester Prozentsatz für alle Geräte existiert nicht.',
    fachwissen: fw(
      'Die Unsicherheit einer Einzelmessung stammt je nach Messmittel aus verschiedenen Quellen: aus der Ablesbarkeit einer Skala, aus Herstellerangaben oder aus Toleranzen von Bauteilen. Man verwendet die Quelle, die zum Messmittel gehört.',
    ),
  }),
  pairs({
    key: 'un-pairs-praezision-richtigkeit',
    q: 'Ein Voltmeter wird an einer Normalspannungsquelle (Sollwert 5,000 V) geprüft; jedes Gerät liefert fünf Anzeigen. Ordne jeder Beobachtung die passende Aussage über die Messabweichungen zu.',
    pairs: [
      [
        'Die fünf Anzeigen liegen eng beisammen, aber alle um etwa 0,3 V neben dem Sollwert.',
        'Zufällige Abweichung klein, systematische Abweichung groß',
      ],
      [
        'Die Anzeigen streuen von 4,6 V bis 5,4 V, ihr Mittelwert beträgt 5,00 V.',
        'Zufällige Abweichung groß, systematische Abweichung klein',
      ],
      [
        'Die Anzeigen liegen zwischen 4,99 V und 5,01 V.',
        'Beide Abweichungen sind klein',
      ],
    ],
    extra: 'Beide Abweichungen sind groß, lassen sich aber durch Mittelung beseitigen',
    explanation:
      'Eine kleine Streuung bei gleichzeitig verschobenem Mittelwert zeigt eine große systematische, aber kleine zufällige Abweichung. Eine große Streuung um einen richtigen Mittelwert deutet auf zufällige Abweichungen hin, die sich durch Mitteln verringern lassen. Liegen die Anzeigen dicht beim Sollwert, sind beide Abweichungen klein. Eine systematische Abweichung lässt sich durch Mittelung nie beseitigen.',
    fachwissen: fw(
      'Zufällige und systematische Abweichungen zeigen sich an einer Messreihe auf unterschiedliche Weise. Man beurteilt beide getrennt, weil sie sich verschieden verhalten, wenn man die Messung wiederholt.',
    ),
  }),
  val({
    key: 'un-anzahl-messungen-mittelwert',
    q: 'Die Standardabweichung einer einzelnen Spannungsmessung beträgt s = 0,05 V. Die Unsicherheit des Mittelwerts soll höchstens 0,01 V betragen. Wie viele unabhängige Messungen sind dafür mindestens nötig?',
    value: 25,
    integer: true,
    unit: '',
    explanation:
      'Die Unsicherheit des Mittelwerts beträgt s / √n. Aus 0,05 V / √n ≤ 0,01 V folgt √n ≥ 5, also n ≥ 25. Für fünf Mal kleinere Unsicherheit braucht man 25-mal so viele Messungen: Der Aufwand wächst schneller als der Nutzen.',
    fachwissen: fw(
      'Der Mittelwert aus n unabhängigen Messungen mit der Standardabweichung s der Einzelwerte hat die Unsicherheit s / √n. Das gilt nur für zufällige Abweichungen.',
    ),
  }),
  multi({
    key: 'un-multi-zufaellig-systematisch',
    q: 'Welche Aussagen zu zufälligen und systematischen Messabweichungen sind richtig?',
    correct: [
      'Mittelung vieler Messungen verkleinert zufällige Abweichungen, systematische bleiben unverändert.',
      'Ein Nullpunktfehler wirkt systematisch und fällt erst im Vergleich mit einem Normal oder einer Kontrollmessung auf.',
      'Die Unsicherheit des Mittelwerts nimmt mit wachsender Messzahl nur langsam ab, nämlich wie 1/√n.',
    ],
    wrong: [
      'Liefern alle Einzelmessungen denselben Wert, ist die Messunsicherheit null.',
      'Systematische Abweichungen heben sich bei mehr als zehn Messungen von selbst auf.',
      'Die Standardabweichung der Einzelwerte wird kleiner, je mehr Messungen man macht.',
    ],
    explanation:
      'Zufällige Abweichungen verteilen sich um den wahren Wert und mitteln sich heraus, systematische verschieben alle Werte in dieselbe Richtung. Gleiche Anzeigen können durch die Auflösung des Geräts oder eine systematische Abweichung zustande kommen, die Unsicherheit ist dann nicht null. Die Standardabweichung der Einzelwerte kennzeichnet die Streuung des Verfahrens und sinkt durch mehr Messungen nicht; nur die Unsicherheit des Mittelwerts sinkt.',
    fachwissen: fw(
      'Man unterscheidet die Standardabweichung der Einzelwerte von der Unsicherheit des Mittelwerts. Zufällige und systematische Abweichungen haben verschiedene Ursachen und verhalten sich bei Wiederholungen unterschiedlich.',
    ),
  }),
  sort({
    key: 'un-sort-messgeraete',
    q: 'Dieselbe Spannung von 2,00 V wird mit vier Messgeräten gemessen. Ordne die Geräte nach der relativen Unsicherheit der Messung, beginne mit der kleinsten.',
    labels: [
      'Zeigerinstrument, Klasse 1,0, Bereich 0 … 3 V',
      'Zeigerinstrument, Klasse 1,5, Bereich 0 … 3 V',
      'Digitalmultimeter, ± (1 % + 3 Digits), 0,01 V je Digit',
      'Zeigerinstrument, Klasse 1,5, Bereich 0 … 10 V',
    ],
    explanation:
      'Beim Zeigerinstrument gilt die Klasse für den Endwert des Messbereichs: 1,0 % von 3 V = 0,030 V, das sind 1,5 % von 2,00 V. Bei Klasse 1,5 und 3 V sind es 0,045 V, also 2,25 %. Das Digitalgerät hat 1 % von 2,00 V = 0,020 V plus 3 · 0,01 V = 0,030 V, zusammen 0,050 V und 2,5 %. Beim Bereich bis 10 V sind es 0,15 V, also 7,5 %. Ein großer Messbereich verschlechtert die relative Unsicherheit stark.',
    fachwissen: fw(
      'Bei Zeigerinstrumenten bezieht sich die Klasse auf den Endwert des Messbereichs, bei Digitalgeräten setzt sich die Angabe aus einem Anteil des Messwerts und einer Anzahl von Digits zusammen. Die relative Unsicherheit ist die absolute Unsicherheit geteilt durch den Messwert.',
    ),
  }),
  drawR({
    key: 'un-draw-fehlerbalken',
    q: 'Ein Messpunkt der U-I-Kennlinie liegt bei I = 3 A und U = 7 V; die Spannung ist auf ± 1 V genau bekannt. Zeichne den senkrechten Fehlerbalken dieses Punktes als eine Strecke (I in A waagerecht, U in V senkrecht).',
    xRange: [0, 6],
    yRange: [0, 10],
    segments: [
      [
        [3, 6],
        [3, 8],
      ],
    ],
    solution: 'Strecke von (3|6) bis (3|8)',
    explanation:
      'Der Fehlerbalken reicht um die absolute Unsicherheit nach oben und unten vom Messwert: von 7 V − 1 V = 6 V bis 7 V + 1 V = 8 V, bei I = 3 A. Seine Länge von 2 V ist die doppelte Unsicherheit.',
    fachwissen: fw(
      'Ein Fehlerbalken stellt die Messunsicherheit einer aufgetragenen Größe als Strecke dar, deren Mitte der Messwert ist. Er wird in Richtung der Achse gezeichnet, zu der die Unsicherheit gehört.',
    ),
    instruction:
      'Zeichne genau eine Strecke mit dem Streckenwerkzeug zwischen zwei Gitterpunkten (die Reihenfolge der Endpunkte ist gleichgültig):',
  }),
  click({
    key: 'un-click-fehlerbalken-gerade',
    q: 'In einer Messreihe (I in A waagerecht, U in V senkrecht) soll die Ursprungsgerade U = 2 V/A · I zu den Messpunkten passen. Jeder Messpunkt hat in senkrechter Richtung die Unsicherheit ± 2 V. Tippe den Messpunkt an, dessen Fehlerbalken die Gerade nicht erreicht.',
    x: 4,
    y: 5,
    xMax: 7,
    yMax: 14,
    markers: [
      { x: 1, y: 3 },
      { x: 2, y: 3 },
      { x: 3, y: 7 },
      { x: 4, y: 5 },
      { x: 5, y: 10 },
      { x: 6, y: 11 },
    ],
    explanation:
      'Die Gerade liegt bei I = 1, 2, 3, 4, 5, 6 A auf 2, 4, 6, 8, 10, 12 V. Der Fehlerbalken reicht jeweils 2 V nach oben und unten. Bei (4|5) endet er bei 7 V, die Gerade liegt bei 8 V und wird verfehlt. Bei allen anderen Punkten weicht der Messwert um höchstens 1 V von der Geraden ab, ihre Balken schneiden die Gerade.',
    fachwissen: fw(
      'Ein Fehlerbalken deckt den Bereich ab, in dem der wahre Wert der aufgetragenen Größe liegen kann. Ein Modell ist mit einem Messpunkt verträglich, wenn die Modellkurve den Fehlerbalken trifft.',
    ),
    instruction: 'Tippe auf den auffälligen Messpunkt:',
  }),
  mc({
    key: 'un-mc-messpunkte-verteilen',
    q: 'Aus zehn Messungen soll die Steigung einer Ausgleichsgeraden bestimmt werden. Wie verteilst du die Messpunkte sinnvoll auf den zugänglichen Bereich der waagerechten Größe?',
    correct:
      'Über den ganzen Bereich verteilt; so wirken einzelne Abweichungen schwächer auf die Steigung.',
    wrong: [
      'Dicht beieinander in der Mitte, weil die Geräte dort am genauesten arbeiten.',
      'Alle bei dem größten Wert, damit die relative Unsicherheit der Anzeige am kleinsten ist.',
      'Zufällig, denn die Lage der Punkte hat auf die Steigung keinen Einfluss.',
    ],
    explanation:
      'Die Steigung ergibt sich aus dem Verhältnis zweier Änderungen. Ist der Bereich der waagerechten Größe klein, bewirkt jede Abweichung eines Punktes eine große Änderung der Steigung. Verteilt man die Punkte über einen großen Bereich, wirkt dieselbe Abweichung viel schwächer. Punkte bei nur einem Wert würden keine Steigung festlegen.',
    fachwissen: fw(
      'Die Steigung einer Geraden ist der Quotient aus der Änderung der senkrechten und der Änderung der waagerechten Größe. Eine Ausgleichsgerade stützt sich auf alle Messpunkte, ihre Steigung unterliegt den Abweichungen der einzelnen Punkte.',
    ),
  }),
  mc({
    key: 'un-mc-ergebnis-runden',
    q: 'Die Auswertung liefert für den spezifischen Widerstand den Rechenwert 0,4873 Ω·mm²/m mit der Unsicherheit 0,0268 Ω·mm²/m. Welche Angabe ist sachgerecht gerundet?',
    correct: '(0,49 ± 0,03) Ω·mm²/m',
    wrong: [
      '(0,4873 ± 0,0268) Ω·mm²/m',
      '(0,5 ± 0,03) Ω·mm²/m',
      '(0,49 ± 0,0268) Ω·mm²/m',
    ],
    explanation:
      'Die Unsicherheit wird auf eine, höchstens zwei gültige Stellen gerundet: 0,0268 wird zu 0,03. Der Messwert wird dann auf dieselbe Dezimalstelle gerundet: 0,4873 wird zu 0,49. Mehr Stellen täuschen eine Genauigkeit vor, die die Messung nicht hat; ein Wert mit weniger Dezimalstellen als die Unsicherheit wirft Information weg.',
    fachwissen: fw(
      'Beim Angeben eines Ergebnisses rundet man zuerst die Unsicherheit auf eine bis zwei gültige Stellen und dann den Messwert auf dieselbe Dezimalstelle. Messwert und Unsicherheit haben dieselbe Einheit.',
    ),
  }),
  val({
    key: 'un-kugelpendel-tan',
    q: 'Eine geladene Kugel hängt als Pendel im homogenen Feld eines Plattenkondensators; für die Feldstärke gilt E ∼ tan α. Der Auslenkwinkel beträgt α = 4,0° ± 0,5°. Berechne mithilfe der Ableitung die relative Unsicherheit von tan α. Gib sie in Prozent an.',
    value: 12.5,
    unit: '%',
    eps: 0.3,
    explanation:
      'Es ist Δ(tan α) ≈ Δα / cos² α. Mit Δα = 0,5° = 0,00873 rad und cos 4,0° = 0,9976 ergibt sich Δ(tan α) ≈ 0,00873 / 0,9951 = 0,00877. Mit tan 4,0° = 0,0699 folgt die relative Unsicherheit 0,00877 / 0,0699 ≈ 12,5 %. Bei kleinen Winkeln ist die relative Unsicherheit von tan α praktisch gleich der von α, hier 0,5° / 4,0° = 12,5 %.',
    fachwissen: fw(
      'Für eine Funktion f(α) schätzt man die Unsicherheit mit Δf ≈ |f′(α)| · Δα ab, wobei Δα im Bogenmaß einzusetzen ist. Die relative Unsicherheit ist der Quotient aus Δf und dem Funktionswert; die Ableitung des Tangens ist 1/cos² α.',
    ),
  }),
)

// ─── 5) Praktikumsbericht und Fehlerdiskussion ───────────────────────────────

const bericht: Topic['generate'] = mixedVariants(
  sort({
    key: 'be-sort-gliederung',
    q: 'Ordne die Abschnitte eines Praktikumsberichts in der üblichen Reihenfolge, beginne mit dem ersten.',
    labels: [
      'Fragestellung und Ziel des Versuchs',
      'Physikalische Grundlagen und Versuchsidee',
      'Aufbau und Durchführung',
      'Messwerte in Tabellen',
      'Auswertung mit Diagramm und Ergebnis',
      'Fehlerdiskussion',
      'Fazit mit Antwort auf die Fragestellung',
    ],
    explanation:
      'Der Bericht folgt dem Weg des Versuchs: Zuerst stehen Ziel und Grundlagen, dann Aufbau und Durchführung. Die Messwerte werden vor ihrer Auswertung dokumentiert. Die Fehlerdiskussion bewertet das Ergebnis und steht deshalb nach der Auswertung, und das Fazit beantwortet die Fragestellung vom Anfang.',
    fachwissen: fw(
      'Ein Praktikumsbericht muss so geschrieben sein, dass ein Fachkundiger den Versuch ohne Rückfragen wiederholen und das Ergebnis nachvollziehen kann. Die Abschnitte bauen aufeinander auf.',
    ),
  }),
  pairs({
    key: 'be-pairs-abschnitte',
    q: 'Ordne jedem Berichtsabschnitt seinen Inhalt zu.',
    pairs: [
      [
        'Messwerte',
        'Tabellen mit Größen, Einheiten und Unsicherheiten, noch ohne Deutung',
      ],
      [
        'Auswertung',
        'Rechnungen, Diagramme und das Ergebnis mit Unsicherheit',
      ],
      [
        'Fehlerdiskussion',
        'Bewertung der Fehlerquellen und ihrer Wirkung auf das Ergebnis',
      ],
      [
        'Fazit',
        'Antwort auf die Fragestellung und Vergleich mit dem Erwartungswert',
      ],
    ],
    extra: 'Geräteliste mit Foto des Aufbaus und Beschreibung der Schaltung',
    explanation:
      'Die Messwerte werden zunächst unkommentiert dokumentiert. In der Auswertung entstehen aus ihnen Diagramm und Ergebnis mit Unsicherheit. Die Fehlerdiskussion bewertet, wie verlässlich dieses Ergebnis ist, und das Fazit beantwortet die Frage des Versuchs. Gerätelisten und Fotos gehören zum Aufbau, nicht zu diesen vier Abschnitten.',
    fachwissen: fw(
      'Jeder Abschnitt eines Berichts erfüllt eine eigene Aufgabe im Weg vom Versuch zur Antwort. Vermischt man die Abschnitte, wird der Bericht schwer nachvollziehbar.',
    ),
  }),
  multi({
    key: 'be-multi-messwerttabelle',
    q: 'Welche Gestaltungsregeln gelten für eine Messwerttabelle im Praktikumsbericht?',
    correct: [
      'Größe und Einheit stehen einmal in der Kopfzeile, nicht bei jedem einzelnen Wert.',
      'Die Stellenzahl der Werte richtet sich nach der Auflösung oder Unsicherheit des Messgeräts.',
      'Rohwerte werden unverändert übernommen, berechnete Größen stehen in eigenen Spalten.',
    ],
    wrong: [
      'Auffällige Messwerte werden stillschweigend durch plausible Werte ersetzt, damit die Tabelle stimmig wirkt.',
      'Alle Werte werden auf eine Stelle gerundet, damit die Tabelle übersichtlich bleibt.',
      'Unsicherheiten werden weggelassen, weil sie erst in die Auswertung gehören.',
    ],
    explanation:
      'Eine Tabelle dokumentiert die Messung nachvollziehbar: Einheiten in der Kopfzeile, Stellenzahl passend zum Messgerät, Rohwerte getrennt von berechneten Größen. Werte dürfen nicht stillschweigend verändert werden. Zu starkes Runden zerstört Information, und die Unsicherheit der Messgrößen gehört bereits zu den Messwerten.',
    fachwissen: fw(
      'Eine Messwerttabelle ist die Datengrundlage des Berichts. Sie soll vollständig, lesbar und unverändert sein; Größen werden mit Symbol und Einheit angegeben.',
    ),
  }),
  val({
    key: 'be-c-abweichung',
    q: 'Eine Praktikumsgruppe erhitzt Wasser mit einer elektrischen Heizwendel und bestimmt aus c = U · I · t / (m · ΔT) die spezifische Wärmekapazität zu c = 4,52 kJ/(kg·K). Der Literaturwert ist 4,19 kJ/(kg·K). Wie groß ist die relative Abweichung vom Literaturwert (Betrag)? Gib sie in Prozent an.',
    value: 7.9,
    unit: '%',
    eps: 0.1,
    explanation:
      'Die Differenz beträgt 4,52 − 4,19 = 0,33 in Einheiten von kJ/(kg·K). Bezogen auf den Literaturwert ergibt sich 0,33 / 4,19 ≈ 0,079, also 7,9 %. Das Ergebnis liegt über dem Literaturwert.',
    fachwissen: fw(
      'Die relative Abweichung eines Messergebnisses vom Literaturwert ist der Betrag der Differenz geteilt durch den Literaturwert. Sie beschreibt die Abweichung, ohne etwas über ihre Ursache auszusagen.',
    ),
  }),
  mc({
    key: 'be-mc-c-schluss',
    q: 'Die Gruppe gibt für c eine relative Unsicherheit von 3 % an. Ihr Ergebnis weicht um 7,9 % vom Literaturwert ab. Welcher Schluss gehört in die Fehlerdiskussion?',
    correct:
      'Die Abweichung übersteigt die Unsicherheit deutlich; vermutlich fehlt eine systematische Fehlerquelle.',
    wrong: [
      'Die Abweichung zeigt, dass der Literaturwert unter den Bedingungen dieses Versuchs nicht gilt.',
      'Die Unsicherheit wurde falsch berechnet und wird so lange neu bestimmt, bis sie die Abweichung abdeckt.',
      'Eine Abweichung unter 10 % ist stets akzeptabel und bedarf keiner weiteren Diskussion.',
    ],
    explanation:
      'Liegt der Literaturwert deutlich außerhalb des Unsicherheitsbereichs, reichen die berücksichtigten Fehlerquellen nicht aus. Man sucht systematische Ursachen, etwa Wärmeverluste an die Umgebung oder die Wärmeaufnahme des Gefäßes, und prüft ihre Größenordnung. Eine Unsicherheit nachträglich so zu ändern, dass sie passt, wäre unzulässig, und Prozentgrenzen allein ersetzen keine Diskussion.',
    fachwissen: fw(
      'Die Fehlerdiskussion setzt die Abweichung vom Literaturwert ins Verhältnis zur angegebenen Unsicherheit des Ergebnisses. Daraus ergibt sich, was als Nächstes zu untersuchen ist.',
    ),
  }),
  cause({
    key: 'be-cause-kugelpendel-fehlerquellen',
    q: 'Beim Versuch „Kugelpendel im Feld eines Plattenkondensators“ (Auslenkwinkel als Maß für die Kraft) fallen mehrere Fehlerquellen auf. Ordne jeder Beobachtung ihre Wirkung auf die Messung zu.',
    pairs: [
      [
        'Die Kugel verliert durch feuchte Luft im Lauf der Messung Ladung.',
        'Die Kraft sinkt, der gemessene Winkel fällt systematisch zu klein aus.',
      ],
      [
        'Der Winkel wird schräg von der Seite am Winkelmesser abgelesen.',
        'Die Ablesung ist durch Parallaxe in eine feste Richtung verfälscht.',
      ],
      [
        'Der Faden schwingt nach dem Einschalten der Spannung noch nach.',
        'Der Winkel schwankt zufällig um die Gleichgewichtslage.',
      ],
    ],
    extra: 'Die Gewichtskraft der Kugel steigt während des Versuchs.',
    leftTitle: 'Beobachtung',
    rightTitle: 'Wirkung auf die Messung',
    explanation:
      'Ladungsverlust vermindert die elektrische Kraft und damit den Auslenkwinkel, alle späteren Werte sind zu klein: ein systematischer Fehler. Die Parallaxe verfälscht die Ablesung stets in dieselbe Richtung. Nachschwingen führt dagegen zu Werten, die um die Gleichgewichtslage streuen. Die Gewichtskraft der Kugel ändert sich im Versuch nicht.',
    fachwissen: fw(
      'Eine Fehlerquelle lässt sich beschreiben durch ihre Ursache, die Art der Abweichung (systematisch oder zufällig) und ihre Wirkrichtung auf das Ergebnis. Erst dann kann man sie abschätzen und gegebenenfalls korrigieren.',
    ),
  }),
  mc({
    key: 'be-mc-fazit-formulierung',
    q: 'Eine Gruppe erhält für den spezifischen Widerstand von Konstantan ρ = (0,52 ± 0,03) Ω·mm²/m; der Tabellenwert ist 0,50 Ω·mm²/m. Welche Aussage gehört ins Fazit?',
    correct:
      'Der Tabellenwert liegt innerhalb der Unsicherheit; das Ergebnis ist mit ihm verträglich.',
    wrong: [
      'Der Versuch hat den Tabellenwert 0,50 Ω·mm²/m genau bestätigt, die Abweichung ist bedeutungslos.',
      'Das Ergebnis ist falsch, weil 0,52 Ω·mm²/m größer ist als der Tabellenwert.',
      'Der Tabellenwert ist offenbar ungenau, weil die Messung einen größeren Wert ergeben hat.',
    ],
    explanation:
      'Das Unsicherheitsintervall reicht von 0,49 bis 0,55 Ω·mm²/m und enthält den Tabellenwert 0,50. Das Ergebnis widerspricht dem Tabellenwert also nicht. Weder bestätigt es ihn exakt, noch macht es ihn falsch, und eine Abweichung innerhalb der Unsicherheit ist kein Beleg für einen Fehler im Tabellenwert.',
    fachwissen: fw(
      'Im Fazit beantwortet man die Fragestellung und belegt jede Aussage durch das Ergebnis mit seiner Unsicherheit. Ein Messergebnis ist ein Intervall, kein einzelner exakter Wert.',
    ),
  }),
  multi({
    key: 'be-multi-diagramm',
    q: 'Welche Elemente gehören zu einem gelungenen Diagramm im Praktikumsbericht?',
    correct: [
      'Beschriftete Achsen mit Größe und Einheit sowie eine gleichmäßige Teilung.',
      'Die einzelnen Messpunkte, gegebenenfalls mit Fehlerbalken.',
      'Eine Ausgleichsgerade oder -kurve, die den Trend beschreibt, statt jeden Punkt zu verbinden.',
    ],
    wrong: [
      'Ein Linienzug, der alle Messpunkte der Reihe nach verbindet.',
      'Eine ungleichmäßige Achsenteilung, damit alle Punkte möglichst gleichmäßig verteilt erscheinen.',
      'Eine Überschrift oder Bildunterschrift ist entbehrlich, weil die Auswertung im Text steht.',
    ],
    explanation:
      'Ein Diagramm muss ohne Begleittext lesbar sein: Größen und Einheiten an den Achsen, eine gleichmäßige Teilung, die Messpunkte selbst und eine Ausgleichslinie für den Trend. Ein Linienzug von Punkt zu Punkt gibt die Streuung als Struktur aus, eine ungleichmäßige Teilung verzerrt den Zusammenhang, und eine Bildunterschrift erklärt, was gezeigt wird.',
    fachwissen: fw(
      'Ein Diagramm soll einen Zusammenhang erkennbar machen und die Messunsicherheit sichtbar lassen. Es wird so gestaltet, dass man es verstehen kann, ohne den Text zu lesen.',
    ),
  }),
  multi({
    key: 'be-multi-datenintegritaet',
    q: 'Welche Vorgehensweisen sind in einem Praktikumsbericht zulässig?',
    correct: [
      'Einen nachweislich falsch abgelesenen Wert kennzeichnen, begründet verwerfen und die Entscheidung dokumentieren.',
      'Eine fehlgeschlagene Messreihe wiederholen und beide Datensätze im Bericht erwähnen.',
      'Ein unerwartetes Ergebnis berichten und mögliche Ursachen diskutieren, auch wenn sie nicht belegt sind.',
    ],
    wrong: [
      'Einzelne Messwerte so verändern, dass sie besser zum erwarteten Ergebnis passen.',
      'Ein unerwünschtes Ergebnis weglassen und nur den passenden Teil der Messreihen zeigen.',
      'Den Literaturwert als eigenes Ergebnis übernehmen, wenn die eigene Messung ihn verfehlt.',
    ],
    explanation:
      'Zulässig ist alles, was für Leser nachvollziehbar und ehrlich ist: begründetes Verwerfen mit Dokumentation, Wiederholung von Messreihen und die offene Diskussion von Abweichungen. Daten anzupassen, unerwünschte Ergebnisse auszublenden oder fremde Werte als eigene auszugeben, verfälscht die Grundlage jeder Aussage.',
    fachwissen: fw(
      'Wissenschaftliches Arbeiten verlangt Nachvollziehbarkeit: Leser müssen erkennen können, was gemessen und was entschieden wurde. Der Bericht dient der Wahrheit über den Versuch, nicht dem erwarteten Ergebnis.',
    ),
  }),
  click({
    key: 'be-click-anschlag',
    q: 'Bei der Kontrolle eines Voltmeters (Messbereich bis 6 Kästchen) wurde die Anzeige über der angelegten Spannung aufgetragen (Spannung in Kästchen waagerecht, Anzeige in Kästchen senkrecht). Tippe den ersten Messpunkt an, der durch den Anschlag des Zeigers verfälscht ist.',
    x: 7,
    y: 6,
    xMax: 9,
    yMax: 8,
    markers: [
      { x: 1, y: 1 },
      { x: 2, y: 2 },
      { x: 3, y: 3 },
      { x: 4, y: 4 },
      { x: 5, y: 5 },
      { x: 6, y: 6 },
      { x: 7, y: 6 },
      { x: 8, y: 6 },
    ],
    explanation:
      'Bis zum Messpunkt (6|6) entspricht die Anzeige der angelegten Spannung. Danach bleibt der Zeiger am Endanschlag stehen: Bei 7 und 8 Kästchen zeigt das Gerät weiterhin 6. Der erste verfälschte Punkt ist (7|6). In der Fehlerdiskussion wäre zu notieren, dass der Messbereich überschritten wurde und diese Werte nicht verwendet werden dürfen.',
    fachwissen: fw(
      'Außerhalb des Messbereichs eines Geräts ist die Anzeige nicht mehr proportional zur Messgröße. Solche Werte werden im Bericht gekennzeichnet und von der Auswertung ausgenommen.',
    ),
    instruction: 'Tippe auf den auffälligen Messpunkt:',
  }),
  nl({
    key: 'be-nl-abweichung-gruppen',
    q: 'Drei Praktikumsgruppen bestimmen die Elementarladung (Literaturwert 1,602·10⁻¹⁹ C): Gruppe A erhält 1,650·10⁻¹⁹ C, Gruppe B 1,586·10⁻¹⁹ C und Gruppe C 1,562·10⁻¹⁹ C. Ordne jeder Gruppe (A, B, C) die relative Abweichung vom Literaturwert zu (Zahlengerade in Prozent, mit Vorzeichen; positiv heißt über dem Literaturwert).',
    min: -4,
    max: 4,
    step: 0.5,
    labelEvery: 4,
    snap: 0.5,
    items: [
      { id: 'a', label: 'A', value: 3 },
      { id: 'b', label: 'B', value: -1 },
      { id: 'c', label: 'C', value: -2.5 },
    ],
    solution: 'A: +3,0 %; B: −1,0 %; C: −2,5 %',
    explanation:
      'Die relative Abweichung ist (Messwert − Literaturwert) / Literaturwert. Für A gilt 0,048 / 1,602 ≈ +3,0 %, für B −0,016 / 1,602 ≈ −1,0 % und für C −0,040 / 1,602 ≈ −2,5 %. Gruppe B liegt am nächsten am Literaturwert, Gruppe A am weitesten darüber.',
    fachwissen: fw(
      'Das Vorzeichen der relativen Abweichung zeigt, ob ein Ergebnis über oder unter dem Vergleichswert liegt. Für die Bewertung vergleicht man den Betrag der Abweichung mit der Unsicherheit.',
    ),
    instruction: 'Ziehe jede Gruppe auf ihre relative Abweichung:',
  }),
  mc({
    key: 'be-mc-verbesserung-vierleiter',
    q: 'Beim Messen eines kleinen Drahtwiderstands (etwa 0,5 Ω) mit Strom- und Spannungsmessung wurde der Widerstand der Zuleitungen und Klemmen als größte Fehlerquelle erkannt. Welche Verbesserung gehört in die Fehlerdiskussion?',
    correct:
      'Das Voltmeter mit eigenen Leitungen unmittelbar an den Drahtenden anschließen (Vierleitermessung).',
    wrong: [
      'Mehr Messwerte aufnehmen und mitteln, denn dadurch verschwindet auch ein Kontaktwiderstand.',
      'Die Zuleitungen verlängern, damit das Messsignal größer und der Fehler relativ kleiner wird.',
      'Den Messstrom stark erhöhen, damit der Kontaktwiderstand im Verhältnis zum Draht kleiner wird.',
    ],
    explanation:
      'Fließt der Messstrom auch durch die Leitungen, die zur Spannungsmessung dienen, geht deren Spannungsabfall in die Messung ein. Mit eigenen Leitungen für das Voltmeter, die praktisch stromlos sind, wird nur die Spannung am Draht erfasst. Mittelung hilft nicht gegen eine feste Verschiebung, längere Zuleitungen vergrößern den Fehler, und ein höherer Strom erhöht den Spannungsabfall am Kontakt im gleichen Verhältnis wie am Draht.',
    fachwissen: fw(
      'Gute Verbesserungsvorschläge setzen bei der Ursache einer Fehlerquelle an und sind für eine Wiederholung des Versuchs konkret umsetzbar. Gegen systematische Abweichungen helfen andere Maßnahmen als gegen zufällige.',
    ),
  }),
  multi({
    key: 'be-multi-heizversuch-richtung',
    q: 'Beim Heizversuch mit c = U · I · t / (m · ΔT) ergab sich für Wasser ein zu großer Wert. Welche Fehlerquellen können das erklären?',
    correct: [
      'Das Gefäß gibt während des Heizens Wärme an die Umgebung ab.',
      'Gefäß und Rührer erwärmen sich mit, werden aber in der Rechnung nicht berücksichtigt.',
      'Die Spannung am Netzgerät sinkt während des Versuchs, es wird aber der Anfangswert eingesetzt.',
    ],
    wrong: [
      'Das Gefäß wird mitgewogen, die Wassermasse also zu groß angesetzt.',
      'Die Anfangstemperatur wird zu niedrig abgelesen.',
      'Das Amperemeter hat einen Nullpunktfehler und zeigt 0,05 A zu wenig an.',
    ],
    explanation:
      'Der berechnete Wert wird größer, wenn man die zugeführte Energie zu hoch ansetzt oder der gemessene Temperaturanstieg oder die Masse zu klein ausfällt. Wärmeverluste und die Wärmeaufnahme des Gefäßes verkleinern ΔT, und eine sinkende Spannung macht die tatsächlich zugeführte Energie kleiner als berechnet. Eine zu große Masse, eine zu niedrig abgelesene Anfangstemperatur (ΔT zu groß) und ein zu kleiner Strom verkleinern dagegen den berechneten Wert.',
    fachwissen: fw(
      'Bei c = U · I · t / (m · ΔT) steht jede Größe im Zähler oder im Nenner. Ob eine Fehlerquelle das Ergebnis vergrößert oder verkleinert, folgt daraus, in welche Richtung sie die jeweilige Größe verfälscht.',
    ),
  }),
  val({
    key: 'be-relative-unsicherheit-angabe',
    q: 'Im Bericht steht das Ergebnis einer Widerstandsmessung als R = (47,3 ± 0,9) Ω. Wie groß ist die relative Unsicherheit des Ergebnisses? Gib sie in Prozent an.',
    value: 1.9,
    unit: '%',
    eps: 0.03,
    explanation:
      'Die relative Unsicherheit ist die absolute Unsicherheit geteilt durch den Messwert: 0,9 Ω / 47,3 Ω ≈ 0,019, also etwa 1,9 %. Im Bericht gibt man beide Angaben an, damit der Leser die Genauigkeit des Ergebnisses beurteilen kann.',
    fachwissen: fw(
      'Ein Messergebnis wird mit Einheit und Unsicherheit angegeben. Die relative Unsicherheit ist der Quotient aus absoluter Unsicherheit und Messwert und wird oft in Prozent genannt.',
    ),
  }),
  sort({
    key: 'be-sort-fehlerdiskussion',
    q: 'Du schreibst die Fehlerdiskussion zu einer Messreihe. Ordne die Schritte in einer sinnvollen Reihenfolge, beginne mit dem ersten.',
    labels: [
      'Abweichung vom Erwartungswert berechnen',
      'Abweichung mit der Unsicherheit des Ergebnisses vergleichen',
      'Falls die Abweichung nicht erklärt ist: weitere Fehlerquellen sammeln und in systematisch und zufällig einteilen',
      'Wirkrichtung und Größe jeder Quelle abschätzen',
      'Konkrete Verbesserungen für eine Wiederholung vorschlagen',
    ],
    explanation:
      'Zuerst wird die Abweichung quantifiziert und mit der Unsicherheit verglichen; erst daraus ergibt sich, ob die bekannten Fehlerquellen genügen. Dann sammelt und ordnet man mögliche Ursachen und schätzt ihre Wirkung ab. Verbesserungen folgen am Schluss, weil man erst wissen muss, welche Quelle wie stark wirkt.',
    fachwissen: fw(
      'Eine Fehlerdiskussion bewertet ein Ergebnis anhand seiner Abweichung, seiner Unsicherheit und der möglichen Fehlerquellen. Welche Schritte aufeinander aufbauen, hängt davon ab, welche Information man jeweils benötigt.',
    ),
  }),
)

// ─── Export ──────────────────────────────────────────────────────────────────

/** Szenario-Gruppen (Regel 0c): Aufgaben desselben Versuchs teilen eine Content-Identität. */
const SCENARIO_GROUPS: Record<string, string> = {
  // planung
  [`${K}pl-draht-hoechstspannung`]: 'j11lb11-szenario-konstantandraht-planung',
  [`${K}pl-draht-messschaltung`]: 'j11lb11-szenario-konstantandraht-planung',
  [`${K}pl-rmin-batterie`]: 'j11lb11-szenario-batterie-innenwiderstand-planung',
  [`${K}pl-sort-planungsschritte-batterie`]: 'j11lb11-szenario-batterie-innenwiderstand-planung',
  // auswertung
  [`${K}au-gerade-ersatzquelle`]: 'j11lb11-szenario-ersatzquelle-gerade',
  [`${K}au-kurzschlussstrom-gerade`]: 'j11lb11-szenario-ersatzquelle-gerade',
  [`${K}au-pairs-linearisieren`]: 'j11lb11-szenario-fadenstrahl-r2-u',
  [`${K}au-em-aus-steigung`]: 'j11lb11-szenario-fadenstrahl-r2-u',
  [`${K}au-punkte-draht-r-l`]: 'j11lb11-szenario-draht-r-l',
  [`${K}au-rho-aus-steigung`]: 'j11lb11-szenario-draht-r-l',
  [`${K}au-steigungsunsicherheit-grenzgeraden`]: 'j11lb11-szenario-draht-r-l',
  [`${K}au-pairs-temperatur-gerade`]: 'j11lb11-szenario-kupfer-r-theta',
  [`${K}au-alpha-aus-gerade`]: 'j11lb11-szenario-kupfer-r-theta',
  // unsicherheit
  // bericht
  [`${K}be-c-abweichung`]: 'j11lb11-szenario-heizversuch-wasser',
  [`${K}be-mc-c-schluss`]: 'j11lb11-szenario-heizversuch-wasser',
  [`${K}be-multi-heizversuch-richtung`]: 'j11lb11-szenario-heizversuch-wasser',
}

const withScenarioGroups =
  (gen: Topic['generate']): Topic['generate'] =>
  (rng) => {
    const task = gen(rng)
    const group = task.dedupeKey ? SCENARIO_GROUPS[task.dedupeKey] : undefined
    return group ? { ...task, contentIds: [...(task.contentIds ?? []), group] } : task
  }

export const PHYSIK_J11LK_LB11_NEU_GENERATORS: Record<string, Topic['generate']> = {
  'ph-j11lk-lb11-planung': withScenarioGroups(planung),
  'ph-j11lk-lb11-messung': withScenarioGroups(messung),
  'ph-j11lk-lb11-auswertung': withScenarioGroups(auswertung),
  'ph-j11lk-lb11-unsicherheit': withScenarioGroups(unsicherheit),
  'ph-j11lk-lb11-bericht': withScenarioGroups(bericht),
}
