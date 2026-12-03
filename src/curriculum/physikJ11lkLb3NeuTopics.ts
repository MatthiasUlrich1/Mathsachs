/**
 * Physik Gymnasium Sachsen, JGS 11 Leistungskurs, Lernbereich 3: Kinematik und Dynamik – Praktikum.
 * Neu-Aufgabenbanken für bisher leere Themen (händisch formuliert; neu: true / released: false,
 * nur für Prüfer und Entwickler sichtbar).
 *
 * Die IDs dieses Lernbereichs heißen `ph-j11lk-lb3p-…` (Praktikum). Die IDs `ph-j11lk-lb3-…`
 * (traegheit, kraft, wechselwirkung, anwendung) gehören zum Lernbereich lb2 „Kräfte“
 * (physikJ11lkLb2NeuTopics.ts).
 *
 * Diese Datei liefert Generatoren für alle IDs in PHYSIK_J11LK_LB3_NEU_TOPIC_IDS:
 *
 *   - ph-j11lk-lb3p-planen       Bewegungsexperiment planen (Luftkissenbahn, Lichtschranken, Störgrößen)
 *   - ph-j11lk-lb3p-messen       Beschleunigung und Kraft messen (Zeit-Weg-Messung, Kraftsensor)
 *   - ph-j11lk-lb3p-auswerten    Diagramme auswerten (Linearisieren, Steigung, Achsenabschnitt)
 *   - ph-j11lk-lb3p-fehler       Messunsicherheit Mechanik (Größtfehler bei a = 2·s/t², relative Unsicherheiten)
 *   - ph-j11lk-lb3p-modell       Modell und Messung vergleichen (reibungsfrei gegen mit Reibung)
 *   - ph-j11lk-lb3p-foto         Bewegung fotografisch auswerten (Stroboskop, Videoanalyse)
 *   - ph-j11lk-lb3p-kraftmesser  Kraftmesser und Federkonstante (Messreihe, Kalibrierung)
 *   - ph-j11lk-lb3p-luftreibung  Luftreibung im Fallversuch (Endgeschwindigkeit, F = k·v² nur mit Angabe)
 *
 * Handgeschriebene Geschwister (laut Gliederung im selben Lernbereich): keine.
 * (ph-j11lk-lb11-praktikum liegt im Lernbereich 11, nicht hier.)
 *
 * Abgrenzung (nur gelesen, nichts geändert):
 * - Grundkurs-Gegenstücke: physikJ11gkLb3NeuTopics.ts gehört zum Kondensator-/Spule-Praktikum;
 *   fachlich nah ist physikJ11gkLb2NeuTopics.ts (Beschleunigung, Kraft, Diagramme, Wurf) und
 *   physikJ11gkLb1NeuTopics.ts (Feder-Spannenergie) sowie physikJ11gkLbwNeuTopics.ts
 *   (Fallschirmspringer mit Luftwiderstand). Hier keine gleichen Szenarien, Zahlen oder Fragestämme;
 *   Leistungskurs: Fehlerfortpflanzung, Linearisieren, Modellvergleich, Ableitung, Exponentialfunktion.
 * - physikJ12gkLb2NeuTopics.ts (fehler, Optik-Praktikum): hier nur Mechanikversuche.
 * - physikJ11lkLb11NeuTopics.ts (allgemeines Praktikum): dort Elektrik/Felder/Optik, Bericht,
 *   Unsicherheitsbudget; hier nur Mechanikversuche (Luftkissenbahn, Feder, Fall). physikJ11lkLbwNeuTopics.ts
 *   (Kalibrierung) bleibt dort; hier nur die Kalibrierung des Federkraftmessers.
 * - Sek I: physikK8Lb4NeuTopics.ts (Forschungsfrage, Messreihe), physikK9Lb4NeuTopics.ts (Wagen, Fallzeit,
 *   Ausgleichsgerade, Lichtschranke gegen Handstoppuhr) und physikK10Lb5NeuTopics.ts (Pendel, Federschwinger,
 *   Wagen mit Zugkraft 30 g und 1,00 m, a-F-Diagramm mit Reibung, Linearisieren T² gegen l): andere
 *   Szenarien (Luftkissenbahn, Stroboskop, Kaffeefilter, Tischtennisball, Federkombinationen) und höhere
 *   Tiefe (Differenz der Quadrate, v² gegen s, Größtfehler mit Exponent, Modellkritik, k·v²).
 *
 * Konventionen:
 * - Ortsfaktor g = 9,81 m/s² (= 9,81 N/kg) steht in jeder Aufgabe, die ihn braucht.
 * - Niveau Leistungskurs 11: s = s₀ + v₀·t + ½·a·t², v² = v₀² + 2·a·Δs, v = ds/dt, a = dv/dt als
 *   Steigung der Tangente, ln und e-Funktion (nur einsetzen), Größtfehlerregel: bei Produkten und
 *   Quotienten addieren sich die relativen Unsicherheiten, ein Exponent n gewichtet mit |n|, bei Summen
 *   und Differenzen addieren sich die absoluten Unsicherheiten. Die Luftreibung F = k·v² steht nur dort,
 *   wo die Aufgabe sie als Modell angibt.
 * - Eingabe ohne Exponenten (m/s², mm/s², N, mN, g, %, cm); Toleranz etwa 1 %.
 * - Ausgleichsgeraden werden als Gerade durch zwei Gitterpunkte gezeichnet (Toleranz klein); jede
 *   Diagramm-Aufgabe nennt, welche Größe waagerecht und welche senkrecht aufgetragen ist (das Gitter
 *   beschriftet die Achsen nur mit x und y).
 * - Fachwissen vor dem Prüfen nennt nie die Antwort (nur Formeln, Begriffe, Denkhilfen); die Erklärung
 *   nach dem Prüfen darf alles nennen.
 * - Szenario-Gruppen (SCENARIO_GROUPS, Regel 0c): Aufgaben zum selben Szenario teilen eine
 *   Content-Identität; jedes Thema behält mindestens 12 unabhängige Identitäten.
 *
 * Regeln (docs/PHYSIK-GYM-AUSBAU-PLAN.md, physik-agent-regeln, physik-content-auftrag-p6.md):
 * - Alles bleibt neu: true / released: false; freigegebene Generatoren werden nicht angefasst.
 * - Mindestens 12 unabhängige Identitäten je Thema, eigener dedupeKey je Aufgabe (Präfix ph:j11lkn:),
 *   Einfachauswahl höchstens 35 %, Rechnen höchstens 50 %.
 * - Prüfen: npx vitest run physikNeuQuality -t "J11LK LB3:"
 */
import type { Rng } from '../lib/rng'
import { generateCoordinateSceneSvg, type CoordinateScene } from '../lib/coordinateScene'
import {
  barChartTask,
  causeEffectTask,
  choicePickTask,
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

export const PHYSIK_J11LK_LB3_NEU_TOPIC_IDS: readonly string[] = [
  'ph-j11lk-lb3p-planen',
  'ph-j11lk-lb3p-messen',
  'ph-j11lk-lb3p-auswerten',
  'ph-j11lk-lb3p-fehler',
  'ph-j11lk-lb3p-modell',
  'ph-j11lk-lb3p-foto',
  'ph-j11lk-lb3p-kraftmesser',
  'ph-j11lk-lb3p-luftreibung',
]

// ─── Hilfsfunktionen (nur in dieser Datei) ───────────────────────────────────

const K = 'ph:j11lkn:lb3p-'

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

interface MeterInput {
  key: string
  mode: 'read' | 'set'
  q: string
  max: number
  majorStep: number
  minorStep: number
  value: number
  explanation: string
  fachwissen: Fachwissen
}

/** Federkraftmesser (Kraftmesser): ablesen oder auf eine berechnete Kraft einstellen. */
const kraftmesser =
  (o: MeterInput): Gen =>
  () =>
    withFw(
      meterReadTask({
        question: o.q,
        instrument: 'kraftmesser',
        mode: o.mode,
        min: 0,
        max: o.max,
        majorStep: o.majorStep,
        minorStep: o.minorStep,
        unit: 'N',
        value: o.value,
        range: `Messbereich 0 … ${o.max} N`,
        solution: `${de(o.value)} N`,
        explanation: o.explanation,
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

interface DrawSegInput {
  key: string
  q: string
  xMax: number
  yMax: number
  segments: ReadonlyArray<readonly [Pt, Pt]>
  solution: string
  explanation: string
  fachwissen: Fachwissen
  instruction: string
}

/** Strecken in ein Diagramm zeichnen (Endpunkte auf Gitterpunkten). */
const drawSeg =
  (o: DrawSegInput): Gen =>
  () => {
    const solutionScene: CoordinateScene = {
      xRange: [0, o.xMax],
      yRange: [0, o.yMax],
      cellSize: 34,
      snap: 'integer',
      objects: o.segments.map(([a, b], i) => ({
        id: `s${i + 1}`,
        kind: 'segment' as const,
        x1: a[0],
        y1: a[1],
        x2: b[0],
        y2: b[1],
      })),
    }
    return {
      ...coordinateDrawTask({
        question: o.q,
        solutionScene,
        solution: o.solution,
        explanation: o.explanation,
        allowedTools: ['select', 'segment', 'delete'],
        instruction: o.instruction,
        xRange: [0, o.xMax],
        yRange: [0, o.yMax],
        snap: 'integer',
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

// ─── 1) Bewegungsexperiment planen ───────────────────────────────────────────

const FW_PL = {
  dynamik: fw(
    'Hängt ein Körper der Masse m über einen Faden und eine Umlenkrolle am Gleiter der Masse M, bewegen sich beide mit demselben Betrag der Beschleunigung. Man stellt für das Gesamtsystem F = m_ges · a auf und achtet darauf, welche Masse die ziehende Kraft liefert und welche Massen beschleunigt werden.',
  ),
  aufloesung: fw(
    'Aus der Zeit Δt, in der eine Blende der Breite b die Lichtschranke abdunkelt, folgt die mittlere Geschwindigkeit v = b / Δt. Die relative Unsicherheit einer Größe ist ihre absolute Unsicherheit geteilt durch den Messwert.',
  ),
  stoer: fw(
    'Systematische Störgrößen verschieben alle Messwerte in dieselbe Richtung, zufällige streuen von Messung zu Messung. Bei der Planung ordnet man jeder erwarteten Störung ihre Wirkung auf das Ergebnis zu und überlegt, wie man sie kontrolliert oder berücksichtigt.',
  ),
  zeit: fw(
    'Für die Beschleunigung aus Strecke und Zeit gilt a = 2 · s / t². Die Unsicherheit einer Messgröße beurteilt man, indem man sie auf den Messwert bezieht.',
  ),
  fahrzeit: fw(
    'Für die gleichmäßig beschleunigte Bewegung aus der Ruhe gilt s = ½ · a · t². Die Beschleunigung eines Gleiters, der von einem Hängegewicht gezogen wird, folgt aus der ziehenden Kraft und der gesamten bewegten Masse.',
  ),
  neigung: fw(
    'Auf einer geneigten, reibungsfreien Bahn beschleunigt die Hangabtriebskomponente der Gewichtskraft den Gleiter. Höhe des Klötzchens und Abstand der Füße bilden ein rechtwinkliges Dreieck, aus dem der Neigungswinkel folgt.',
  ),
  geschw: fw(
    'Für eine gleichmäßig beschleunigte Bewegung aus der Ruhe gelten v = a · t und s = ½ · a · t². Eliminiert man die Zeit, erhält man einen Zusammenhang zwischen Geschwindigkeit und zurückgelegtem Weg.',
  ),
  fahrzeitBalken: fw(
    'Bei fester Strecke und Start aus der Ruhe gilt t = √(2 · s / a). Verändert man die Beschleunigung um einen Faktor, ändert sich die Zeit um die Wurzel dieses Faktors.',
  ),
  massnahmen: fw(
    'Man unterscheidet zufällige und systematische Fehler. Eine gute Planung legt fest, welche Störungen vor dem eigentlichen Versuch geprüft werden.',
  ),
  mittelwert: fw(
    'Streuen die Einzelmessungen mit der Standardabweichung s, so hat der Mittelwert aus n unabhängigen Messungen die Unsicherheit s / √n. Das gilt nur für zufällige Abweichungen, nicht für systematische.',
  ),
  messmittel: fw(
    'Jede Größe braucht ein Messverfahren, dessen Unsicherheit klein gegen die Unsicherheit des Endergebnisses bleibt. Indirekte Messungen verknüpfen mehrere direkt gemessene Größen über eine Formel.',
  ),
  vorversuch: fw(
    'Ein Vorversuch ohne ziehende Kraft zeigt, ob verbleibende Reibung stört. Für eine konstante Verzögerung gilt der zeitfreie Zusammenhang v² = v₀² + 2 · a · Δs mit negativem a.',
  ),
  gesamtmasse: fw(
    'Beschleunigt wird immer die gesamte gekoppelte Masse, die ziehende Kraft liefert nur der hängende Teil. Beim Untersuchen einer Abhängigkeit darf sich jeweils nur eine Größe ändern.',
  ),
} as const

const planen: Topic['generate'] = mixedVariants(
  val({
    key: 'pl-hangmasse-planen',
    q: 'Auf einer waagerechten Luftkissenbahn soll ein Gleiter (Masse 0,180 kg) über einen masselosen Faden und eine reibungsfreie Umlenkrolle von einem Hängegewicht gezogen werden. Er soll aus der Ruhe eine Messstrecke von 1,20 m in etwa 2,0 s zurücklegen. Welche Hängemasse ist dafür nötig? Rechne mit g = 9,81 m/s² und gib das Ergebnis in g an.',
    value: 11.7,
    unit: 'g',
    eps: 0.15,
    explanation:
      'Aus s = ½ · a · t² folgt a = 2 · s / t² = 2 · 1,20 m / (2,0 s)² = 0,60 m/s². Das Hängegewicht zieht mit m · g, bewegt wird die Masse M + m: m · g = (M + m) · a. Aufgelöst nach m ergibt sich m = M · a / (g − a) = 0,180 kg · 0,60 m/s² / (9,81 − 0,60) m/s² ≈ 0,0117 kg = 11,7 g. Wer die Hängemasse als mitbewegte Masse vergisst, erhält mit m = M · a / g nur 11,0 g.',
    fachwissen: FW_PL.fahrzeit,
  }),
  val({
    key: 'pl-haenger-naeherung',
    q: 'Ein Gleiter (150,0 g) wird auf der waagerechten Luftkissenbahn von einem Hängegewicht (30,0 g) gezogen. Ein Schüler plant, die Beschleunigung nach der Näherung a = m · g / M auszurechnen, also ohne die Hängemasse mitzubewegen. Um wie viel Prozent ist die Näherung größer als der genaue Wert? Rechne mit g = 9,81 m/s².',
    value: 20,
    unit: '%',
    eps: 0.2,
    explanation:
      'Genau gilt a = m · g / (M + m) = 0,0300 kg · 9,81 m/s² / 0,180 kg ≈ 1,635 m/s². Die Näherung ergibt a = 0,0300 kg · 9,81 m/s² / 0,150 kg = 1,962 m/s². Das Verhältnis beider Werte ist (M + m) / M = 180 g / 150 g = 1,20; die Näherung liegt also 20 % zu hoch. Der Fehler wächst mit dem Verhältnis m / M und ist bei der Planung nicht zu vernachlässigen.',
    fachwissen: FW_PL.dynamik,
  }),
  val({
    key: 'pl-aufloesung-blende',
    q: 'Ein Gleiter trägt eine Blende der Breite 25,0 mm und passiert die Lichtschranke mit etwa 0,50 m/s. Das Zeitmessgerät hat eine Anzeigeauflösung von 1 ms; die Blendenzeit ist daher nur auf ±1 ms genau bekannt. Mit welcher relativen Unsicherheit der Blendenzeit ist mindestens zu rechnen? Gib sie in Prozent an.',
    value: 2,
    unit: '%',
    eps: 0.05,
    explanation:
      'Die Blendenzeit beträgt etwa Δt = b / v = 0,0250 m / 0,50 m/s = 0,050 s = 50 ms. Die relative Unsicherheit ist 1 ms / 50 ms = 0,02, also 2 %. Eine breitere Blende oder eine kleinere Geschwindigkeit verlängert Δt und verkleinert die relative Unsicherheit durch die Auflösung.',
    fachwissen: FW_PL.aufloesung,
  }),
  cause({
    key: 'pl-stoergroessen',
    q: 'Beim Versuch „Beschleunigung eines Gleiters auf der Luftkissenbahn“ treten diese Störungen auf. Ordne jeder Störung die zutreffende Folge für die Messung zu.',
    pairs: [
      [
        'Die Bahn ist in Fahrtrichtung um 0,05° geneigt.',
        'Eine zusätzliche Hangabtriebskraft macht a systematisch zu groß.',
      ],
      [
        'Der Luftdruck des Gebläses schwankt von Lauf zu Lauf.',
        'Die Restreibung wechselt, a streut zufällig um einen Mittelwert.',
      ],
      [
        'Masse von Faden und Umlenkrolle fehlen im Ansatz.',
        'Der Messwert von a liegt systematisch unter dem einfachen Ansatz.',
      ],
      [
        'Die Blende steht schräg zum Lichtstrahl.',
        'Die wirksame Blendenbreite ist größer, v wird zu klein berechnet.',
      ],
    ],
    extra: 'Die Gesamtmasse ändert sich von Lauf zu Lauf, a bleibt unverändert.',
    leftTitle: 'Störung',
    rightTitle: 'Folge',
    explanation:
      'Eine Neigung in Fahrtrichtung fügt die Hangabtriebskraft hinzu und verfälscht alle Läufe in dieselbe Richtung. Schwankender Luftdruck verändert die Restreibung von Lauf zu Lauf und führt zu zufälliger Streuung. Faden und Rolle sind zusätzlich zu beschleunigende Massen, die der einfache Ansatz vernachlässigt, deshalb ist das gemessene a kleiner. Eine schräge Blende verlängert die Abdunklungszeit, mit der nominellen Breite b ergibt sich dann ein zu kleines v. Eine veränderte Gesamtmasse bliebe dagegen nicht ohne Wirkung auf a.',
    fachwissen: FW_PL.stoer,
  }),
  mc({
    key: 'pl-mc-fahrzeit-kurz',
    q: 'Bei einer Strecke von 1,00 m wird die Hängemasse so gewählt, dass die Fahrzeit nicht wesentlich unter 1 s liegt. Warum?',
    correct:
      'Eine kurze Zeit hat bei gleicher absoluter Unsicherheit eine große relative Unsicherheit, die in a doppelt eingeht.',
    wrong: [
      'Bei kurzer Fahrzeit löst die Lichtschranke nicht mehr zuverlässig aus, weil der Gleiter zu schnell an ihr vorbeifährt.',
      'Bei kurzer Fahrzeit reicht der Luftstrom des Gebläses nicht mehr aus, um den Gleiter sicher zu tragen.',
      'Bei kurzer Fahrzeit ist a nicht mehr konstant, deshalb gilt das Weg-Zeit-Gesetz s = ½·a·t² nicht mehr.',
    ],
    explanation:
      'Die Zeit geht quadratisch in a = 2 · s / t² ein. Eine feste absolute Unsicherheit von Δt, etwa durch Auslösung und Anzeigeauflösung, macht bei kleinem t einen großen relativen Anteil aus, und dieser wirkt doppelt. Die Lichtschranke arbeitet auch bei hohen Geschwindigkeiten zuverlässig, der Luftstrom trägt den Gleiter unabhängig von der Geschwindigkeit, und die Beschleunigung bleibt bei konstanter Kraft konstant.',
    fachwissen: FW_PL.zeit,
  }),
  sort({
    key: 'pl-sort-fahrzeit',
    q: 'Vier Aufbauten ziehen jeweils einen Gleiter von einem Hängegewicht über eine reibungsfreie Umlenkrolle aus der Ruhe 1,00 m weit (g = 9,81 m/s²). Ordne sie nach der erwarteten Fahrzeit, beginne mit der kürzesten.',
    labels: [
      'Gleiter 0,100 kg, Hängemasse 20 g',
      'Gleiter 0,200 kg, Hängemasse 20 g',
      'Gleiter 0,200 kg, Hängemasse 10 g',
      'Gleiter 0,400 kg, Hängemasse 10 g',
    ],
    explanation:
      'Mit a = m · g / (M + m) und t = √(2 · s / a) ergibt sich: 0,100 kg und 20 g: a ≈ 1,635 m/s², t ≈ 1,11 s. 0,200 kg und 20 g: a ≈ 0,892 m/s², t ≈ 1,50 s. 0,200 kg und 10 g: a ≈ 0,467 m/s², t ≈ 2,07 s. 0,400 kg und 10 g: a ≈ 0,239 m/s², t ≈ 2,89 s. Eine größere ziehende Masse oder eine kleinere Gleitermasse verkürzt die Fahrzeit.',
    fachwissen: FW_PL.fahrzeit,
  }),
  val({
    key: 'pl-neigung-hoehe',
    q: 'Eine Luftkissenbahn (Abstand der beiden Stellfüße 1,20 m) soll zur Untersuchung der Hangabtriebskraft geneigt werden. Der reibungsfreie Gleiter soll abwärts mit a = 0,30 m/s² beschleunigt werden. Wie hoch muss der hintere Fuß mit Klötzchen unterlegt werden? Rechne mit g = 9,81 m/s² und gib die Höhe in cm an.',
    value: 3.67,
    unit: 'cm',
    eps: 0.05,
    explanation:
      'Auf der reibungsfreien schiefen Ebene gilt a = g · sin α, also sin α = 0,30 / 9,81 ≈ 0,0306. Im rechtwinkligen Dreieck mit der Bahnlänge L = 1,20 m als Hypotenuse ist h = L · sin α = 1,20 m · 0,0306 ≈ 0,0367 m = 3,67 cm. Die Neigung ist mit α ≈ 1,75° so klein, dass sich sin α und tan α kaum unterscheiden.',
    fachwissen: FW_PL.neigung,
  }),
  nl({
    key: 'pl-nl-geschwindigkeit',
    q: 'Ein Gleiter wird auf der Luftkissenbahn aus der Ruhe mit a = 0,50 m/s² beschleunigt. Ordne den drei Wegmarken die Geschwindigkeit zu, die der Gleiter dort erreicht (Zahlengerade in m/s).',
    min: 0,
    max: 2,
    step: 0.25,
    labelEvery: 8,
    snap: 0.25,
    items: [
      { id: 'a', label: '0,25 m', value: 0.5 },
      { id: 'b', label: '1,00 m', value: 1 },
      { id: 'c', label: '2,25 m', value: 1.5 },
    ],
    solution: '0,25 m: 0,5 m/s; 1,00 m: 1,0 m/s; 2,25 m: 1,5 m/s',
    explanation:
      'Aus der Ruhe gilt v² = 2 · a · s. Mit a = 0,50 m/s² ist v² = 1,0 m/s² · s, also v = √(s · 1,0 m/s²). Das ergibt bei 0,25 m genau 0,5 m/s, bei 1,00 m genau 1,0 m/s und bei 2,25 m genau 1,5 m/s. Die Geschwindigkeit wächst nur mit der Wurzel des Weges, deshalb liegen die Marken nicht gleichabständig.',
    fachwissen: FW_PL.geschw,
    instruction: 'Ziehe jede Wegmarke auf die passende Geschwindigkeit der Skala:',
  }),
  bars({
    key: 'pl-balken-fahrzeit',
    q: 'Ein Gleiter soll aus der Ruhe 2,00 m weit beschleunigt werden. Plane den Messbereich der Zeitmessung: Zeichne ein Säulendiagramm der erwarteten Fahrzeit für die Beschleunigungen 0,25 m/s², 1,00 m/s² und 4,00 m/s².',
    categories: ['0,25 m/s²', '1,00 m/s²', '4,00 m/s²'],
    data: [4, 2, 1],
    yMax: 5,
    step: 0.5,
    yLabel: 'Fahrzeit in s',
    explanation:
      'Aus s = ½ · a · t² folgt t = √(2 · s / a) = √(4,00 m / a). Für a = 0,25 m/s² ergibt sich t = 4,0 s, für 1,00 m/s² genau 2,0 s und für 4,00 m/s² genau 1,0 s. Vervierfacht man die Beschleunigung, halbiert sich die Fahrzeit. Die Zeitmessung muss für alle geplanten Läufe von etwa 1 s bis 4 s geeignet sein.',
    fachwissen: FW_PL.fahrzeitBalken,
  }),
  multi({
    key: 'pl-multi-massnahmen',
    q: 'Du willst bei der Beschleunigungsmessung mit der Luftkissenbahn systematische Fehler klein halten. Welche Maßnahmen gehören sinnvoll in die Planung?',
    correct: [
      'Den Gleiter auf der eingeschalteten Bahn ablegen und prüfen, ob er in Ruhe bleibt oder wandert.',
      'In einem Vorversuch ohne Hängemasse die Geschwindigkeit am Anfang und Ende der Messstrecke bestimmen.',
      'Die Massen von Gleiter, Wägestücken und Faden mit einer Waage bestimmen und im Ansatz berücksichtigen.',
    ],
    wrong: [
      'Die Hängemasse so groß wählen, dass die Fahrzeit unter 0,3 s liegt, damit die Reibung keine Rolle spielt.',
      'Jeden Aufbau nur einmal messen und den schnellsten Lauf auswerten, weil er am wenigsten gestört ist.',
    ],
    explanation:
      'Ein wandernder Gleiter verrät eine Neigung der Bahn, ein Vorversuch ohne Zug macht die Restreibung messbar, und die Massen gehen in a = F / m_ges ein. Eine extrem kurze Fahrzeit vergrößert dagegen die relative Zeitunsicherheit, und das Aussuchen des schnellsten Laufs verfälscht das Ergebnis absichtlich in eine Richtung.',
    fachwissen: FW_PL.massnahmen,
  }),
  val({
    key: 'pl-mittelwert-anzahl',
    q: 'Bei der Zeitmessung eines Laufs von Hand streuen die Einzelzeiten mit einer Standardabweichung von 0,060 s. Die Unsicherheit des Mittelwerts aus n unabhängigen Messungen beträgt s / √n. Wie viele Messungen sind mindestens nötig, damit sie höchstens 0,015 s beträgt?',
    value: 16,
    unit: 'Messungen',
    integer: true,
    explanation:
      'Aus 0,060 s / √n ≤ 0,015 s folgt √n ≥ 4, also n ≥ 16. Vervierfacht man die Zahl der Messungen, halbiert sich die Unsicherheit des Mittelwerts. Von Hand gestoppte Zeiten haben außerdem einen systematischen Anteil durch die Reaktionszeit, den auch 16 Messungen nicht beseitigen.',
    fachwissen: FW_PL.mittelwert,
  }),
  pairs({
    key: 'pl-pairs-messverfahren',
    q: 'Ordne jeder Größe das Messverfahren zu, mit dem du sie in diesem Versuch am sinnvollsten bestimmst.',
    pairs: [
      [
        'Geschwindigkeit des Gleiters an einem Ort',
        'Blende der Breite b und Lichtschranke: v = b / Δt',
      ],
      [
        'Zeit für eine ausgemessene Strecke aus der Ruhe',
        'Lichtschranken an Start und Ziel mit einem Zeitmessgerät',
      ],
      ['Neigungswinkel der Bahn', 'Höhe h und Fußabstand L messen: sin α = h / L'],
      ['Masse des Gleiters mit Zusatzstücken', 'Wägung mit einer elektronischen Waage'],
    ],
    extra: 'Zeit mit der Handstoppuhr nehmen und durch 10 teilen',
    explanation:
      'Die Blende macht aus einer Zeitmessung eine Geschwindigkeitsmessung, Start- und Ziel-Lichtschranke messen die Fahrzeit ohne Reaktionszeit, die Neigung folgt aus zwei Längen, und die Masse wird gewogen. Die Handstoppuhr hat eine Reaktionszeit von etwa 0,2 s, die sich nicht durch Teilen verkleinern lässt.',
    fachwissen: FW_PL.messmittel,
  }),
  val({
    key: 'pl-vorversuch-restreibung',
    q: 'Im Vorversuch wird der Gleiter ohne Hängemasse angestoßen. An der ersten Lichtschranke misst man 0,600 m/s, 1,00 m weiter 0,580 m/s. Die Verzögerung durch die Restreibung sei konstant. Wie groß ist sie? Gib den Betrag in mm/s² an.',
    value: 11.8,
    unit: 'mm/s²',
    eps: 0.2,
    explanation:
      'Aus v² = v₀² + 2 · a · Δs folgt a = (v² − v₀²) / (2 · Δs) = ((0,580 m/s)² − (0,600 m/s)²) / (2 · 1,00 m) = (0,3364 − 0,3600) m²/s² / 2,00 m = −0,0118 m/s². Der Betrag ist 11,8 mm/s². Gegenüber einer geplanten Beschleunigung von 0,60 m/s² ist das etwa 2 %, der Aufbau ist also brauchbar.',
    fachwissen: FW_PL.vorversuch,
  }),
  mc({
    key: 'pl-mc-kruemmung',
    q: 'Für die Planung wird die Gleitermasse M = 0,300 kg festgehalten und nur die Hängemasse m von 10 g bis 100 g gesteigert (reibungsfreie Bahn, g = 9,81 m/s²). Welchen Verlauf erwartest du für a in Abhängigkeit von m?',
    correct:
      'Eine ansteigende Kurve, die flacher wird und unter der Ursprungsgeraden m · g / M bleibt.',
    wrong: [
      'Eine Ursprungsgerade mit der Steigung g / M, denn die ziehende Kraft m · g wächst proportional zu m.',
      'Eine Parabel a ∼ m², denn die Hängemasse geht über die Gewichtskraft und die Trägheit doppelt ein.',
      'Eine waagerechte Gerade, denn mit der Hängemasse wachsen Kraft und Trägheit im selben Verhältnis.',
    ],
    explanation:
      'Es gilt a = m · g / (M + m): Mit m wächst auch die bewegte Masse. Für 10 g ist a ≈ 0,32 m/s², für 100 g ist a ≈ 2,45 m/s², während die Ursprungsgerade m · g / M schon 3,27 m/s² liefern würde. Die Kurve steigt, wird aber flacher und nähert sich für sehr große m dem Wert g. Eine Gerade ergibt sich erst, wenn man die Gesamtmasse M + m konstant hält.',
    fachwissen: FW_PL.dynamik,
  }),
)

// ─── 2) Beschleunigung und Kraft messen ──────────────────────────────────────

const FW_ME = {
  schranken: fw(
    'Aus der Zeit Δt, in der eine Blende der Breite b die Lichtschranke abdunkelt, folgt die Geschwindigkeit v = b / Δt am jeweiligen Ort. Aus zwei Geschwindigkeiten an zwei Orten im Abstand Δs lässt sich die Beschleunigung über v² = v₁² + 2 · a · Δs bestimmen, ohne dass eine Fahrzeit gemessen wird.',
  ),
  blende: fw(
    'Die Blendenzeit liefert den Quotienten b / Δt, also die mittlere Geschwindigkeit während des Durchgangs. Bei konstanter Beschleunigung ist die Geschwindigkeit eine lineare Funktion der Zeit.',
  ),
  zugkraft: fw(
    'Ein Federkraftmesser zeigt die Kraft an, mit der seine Feder gedehnt wird. Er misst richtig, wenn die Zugrichtung mit seiner Achse übereinstimmt und der Nullpunkt in der benutzten Lage justiert ist.',
  ),
  kraftMasse: fw(
    'Nach dem zweiten Newtonschen Gesetz ist die resultierende Kraft das Produkt aus Masse und Beschleunigung. Wirkt neben der Zugkraft eine Reibungskraft gegen die Bewegung, ist die Differenz beider Kräfte die resultierende Kraft.',
  ),
  verfahren: fw(
    'Jedes Messverfahren hat typische Unsicherheiten, die man bei der Planung kennen muss. Man unterscheidet Fehler durch den Menschen, durch die Messtechnik und durch das Verfahren selbst, etwa die Mittelung über eine Blendenbreite.',
  ),
  tara: fw(
    'Elektronische Kraftsensoren liefern eine Spannung, die über eine Kennlinie in eine Kraft umgerechnet wird. Der Nullpunkt kann sich mit der Temperatur und der Einbaulage verschieben und muss deshalb kontrolliert werden.',
  ),
  histogramm: fw(
    'Ein Histogramm zeigt, wie viele Messwerte in jede Klasse fallen. Bei rein zufälligen Abweichungen häufen sich die Werte um den Mittelwert, ein systematischer Fehler verschiebt dagegen die ganze Verteilung.',
  ),
  punkte: fw(
    'In einem s-t-Diagramm trägt man die Zeit waagerecht und den Ort senkrecht auf. Für die Bewegung aus der Ruhe mit konstanter Beschleunigung gilt s = ½ · a · t².',
  ),
  sensor: fw(
    'Ein Beschleunigungssensor misst die Kontaktkräfte, die auf sein Gehäuse wirken, geteilt durch seine Masse; die Gravitation selbst erzeugt keine Anzeige. Auf einem ruhenden Tisch zeigt er deshalb g an, weil die Tischplatte ihn mit einer Kraft nach oben trägt.',
  ),
  lichtschranke: fw(
    'Mit zwei Lichtschranken und einer Blende erhält man zwei Geschwindigkeiten, deren Orte um den Abstand Δs getrennt sind. Jede Größe, die in das Ergebnis eingeht, trägt mit ihrer Unsicherheit zur Gesamtunsicherheit bei.',
  ),
  anfang: fw(
    'Für eine konstant beschleunigte Bewegung gilt s = v₀ · t + ½ · a · t², wenn der Ort von der Marke bei t = 0 aus gezählt wird. Sind v₀ und a unbekannt, liefern zwei Messungen von Ort und Zeit zwei Gleichungen für die beiden Unbekannten.',
  ),
  korrektur: fw(
    'Ein Nullpunktfehler verschiebt alle Messwerte um denselben Betrag und muss vor der Auswertung abgezogen werden. Der Mittelwert mehrerer Werte im konstanten Abschnitt verringert die zufällige Streuung, nicht aber die Verschiebung.',
  ),
  haft: fw(
    'Reibungskräfte zwischen festen Körpern hängen vom Zustand der Berührung ab. Ruht ein Körper, passt sich die Reibungskraft der äußeren Kraft an, bis ein Grenzwert erreicht ist; gleitet er, wirkt die Gleitreibungskraft.',
  ),
  kraftfehler: fw(
    'Bei elektronischen Sensoren unterscheidet man Fehler des Nullpunkts, der Abtastung und der Montage. Jeder wirkt auf andere Weise auf die Messwerte und muss deshalb gesondert kontrolliert werden.',
  ),
} as const

const messen: Topic['generate'] = mixedVariants(
  val({
    key: 'me-zwei-schranken',
    q: 'Auf einer waagerechten Luftkissenbahn stehen zwei Lichtschranken 0,800 m voneinander entfernt. Ein Gleiter mit einer Blende der Breite 20,0 mm wird beschleunigt. Die erste Lichtschranke misst die Blendenzeit 40,0 ms, die zweite 25,0 ms. Berechne die Beschleunigung des Gleiters in m/s². (Die Fahrzeit zwischen den Lichtschranken wird nicht gemessen.)',
    value: 0.244,
    unit: 'm/s²',
    eps: 0.003,
    explanation:
      'Die Geschwindigkeiten sind v₁ = 0,0200 m / 0,0400 s = 0,500 m/s und v₂ = 0,0200 m / 0,0250 s = 0,800 m/s. Aus v₂² = v₁² + 2 · a · Δs folgt a = (v₂² − v₁²) / (2 · Δs) = (0,640 − 0,250) m²/s² / 1,60 m ≈ 0,244 m/s². Die Fahrzeit zwischen den Schranken wäre t = (v₂ − v₁) / a ≈ 1,23 s und müsste nicht gemessen werden.',
    fachwissen: FW_ME.schranken,
  }),
  mc({
    key: 'me-mc-blende-zeitpunkt',
    q: 'Ein Gleiter mit einer Blende der Breite 20 mm wird beschleunigt und durchläuft eine Lichtschranke; das Zeitmessgerät liefert die Blendenzeit Δt. Zu welchem Zeitpunkt gehört der Wert v = b / Δt bei konstanter Beschleunigung?',
    correct:
      'Zur Mitte des Zeitintervalls Δt, denn dort stimmt die Momentangeschwindigkeit mit dem Mittelwert überein.',
    wrong: [
      'Zum Beginn des Intervalls, denn dann verdunkelt die Blende die Lichtschranke zum ersten Mal.',
      'Zum Ende des Intervalls, denn erst dann ist die Messung abgeschlossen und die Zeit bekannt.',
      'Zu keinem bestimmten Zeitpunkt, denn die mittlere Geschwindigkeit hat bei beschleunigter Bewegung nie eine zugehörige Zeit.',
    ],
    explanation:
      'Bei konstanter Beschleunigung ist v(t) eine Gerade. Der Mittelwert einer linearen Funktion über ein Zeitintervall ist gleich ihrem Wert in der Intervallmitte. Der Quotient b / Δt ist genau dieser Mittelwert, deshalb gehört er zur Zeitmitte des Durchgangs. Die Abweichung zur Geschwindigkeit an der Vorderkante der Blende ist die halbe Geschwindigkeitsänderung während Δt.',
    fachwissen: FW_ME.blende,
  }),
  kraftmesser({
    key: 'me-meter-haltekraft',
    mode: 'read',
    q: 'Ein Gleiter (Masse 0,300 kg) wird auf einer reibungsfrei geneigten Luftkissenbahn von einem Federkraftmesser in Ruhe gehalten; der Kraftmesser zieht parallel zur Bahn aufwärts. Der Zeiger stand vor dem Versuch bei null. Lies die Haltekraft am Kraftmesser ab.',
    max: 2,
    majorStep: 0.5,
    minorStep: 0.1,
    value: 0.9,
    explanation:
      'Zwischen den Marken 0,5 N und 1 N liegen fünf Abschnitte zu je 0,1 N, der Zeiger steht auf dem vierten Strich nach der Marke 0,5 N, also bei 0,9 N. Im Gleichgewicht ist die Haltekraft gleich der Hangabtriebskraft m · g · sin α. Mit m · g = 0,300 kg · 9,81 N/kg ≈ 2,94 N folgt sin α = 0,9 N / 2,94 N ≈ 0,31, also α ≈ 18°.',
    fachwissen: FW_ME.zugkraft,
  }),
  val({
    key: 'me-masse-aus-f-a',
    q: 'Ein elektronischer Kraftsensor misst bei einem Wagenversuch die Zugkraft F = 0,84 N. Aus den Lichtschranken folgt die Beschleunigung a = 1,2 m/s². In einem Vorversuch bei konstanter Geschwindigkeit wurde die Reibungskraft zu 0,06 N bestimmt. Berechne die Masse des Wagens in kg.',
    value: 0.65,
    unit: 'kg',
    explanation:
      'Die resultierende Kraft ist F_res = F − F_R = 0,84 N − 0,06 N = 0,78 N. Aus F_res = m · a folgt m = 0,78 N / 1,2 m/s² = 0,65 kg. Ohne Berücksichtigung der Reibung ergäbe sich 0,70 kg, also 8 % zu viel.',
    fachwissen: FW_ME.kraftMasse,
  }),
  pairs({
    key: 'me-pairs-hauptproblem',
    q: 'Ordne jedem Messverfahren das typische Hauptproblem zu, das du bei der Planung beachten musst.',
    pairs: [
      [
        'Zeit mit der Handstoppuhr',
        'Reaktionszeit von etwa 0,2 s beim Starten und Stoppen',
      ],
      [
        'Lichtschranke mit Blende',
        'Die Blende mittelt über ihre Breite; Breite und Zeitauflösung gehen ein',
      ],
      [
        'Kraftsensor mit Dehnungsmessstreifen',
        'Der Nullpunkt kann driften, deshalb vor und nach dem Versuch tarieren',
      ],
      [
        'Federkraftmesser',
        'Ablesen auf einer groben Skala; Nullpunkt und Lage des Geräts beachten',
      ],
    ],
    extra: 'Die Bildrate der Kamera begrenzt die Zeitauflösung',
    explanation:
      'Beim Stoppen von Hand ist die Reaktionszeit größer als die erwarteten Unterschiede. Die Blende liefert nur einen Mittelwert über ihre Breite, außerdem ist die Zeitauflösung begrenzt. Der Dehnungsmessstreifen driftet im Nullpunkt, der Federkraftmesser wird mit begrenzter Genauigkeit abgelesen und muss in der richtigen Lage justiert sein. Die Bildrate gehört zur Videoanalyse und nicht zu diesen Verfahren.',
    fachwissen: FW_ME.verfahren,
  }),
  sort({
    key: 'me-sort-kraftsensor',
    q: 'Du misst mit einem Kraftsensor die Zugkraft auf einen Wagen. Bringe die Schritte in eine sinnvolle Reihenfolge.',
    labels: [
      'Den unbelasteten Sensor in der späteren Einbaulage ruhen lassen und den Nullpunkt abgleichen',
      'Den Versuch durchführen und die Kraft über der Zeit aufzeichnen',
      'Den Sensor entlasten und an der Anzeige ablesen, ob und wie weit der Nullpunkt gewandert ist',
      'Alle aufgezeichneten Werte um die festgestellte Verschiebung korrigieren',
      'Aus dem konstanten Abschnitt der korrigierten Werte den Mittelwert der Kraft bestimmen',
    ],
    explanation:
      'Zuerst wird der Nullpunkt in der späteren Einbaulage abgeglichen, sonst wären alle Werte verschoben. Dann folgt der Versuch. Erst nach der Messreihe lässt sich feststellen, ob der Nullpunkt gewandert ist, und erst mit dieser Verschiebung können die Werte korrigiert werden. Der Mittelwert wird zuletzt aus den korrigierten Werten gebildet, denn nur dann steckt die Verschiebung nicht mehr darin.',
    fachwissen: FW_ME.tara,
  }),
  bars({
    key: 'me-balken-histogramm',
    q: 'Beim Zeitmessen eines Gleiterlaufs von Hand wurden 20 Zeiten in Sekunden notiert: 1,52; 1,47; 1,55; 1,61; 1,49; 1,58; 1,66; 1,53; 1,45; 1,57; 1,51; 1,63; 1,54; 1,59; 1,38; 1,56; 1,48; 1,72; 1,60; 1,50. Zeichne das Histogramm: Zähle, wie viele Zeiten in jede Klasse fallen. Die untere Klassengrenze gehört jeweils zur Klasse.',
    categories: ['1,3–1,4', '1,4–1,5', '1,5–1,6', '1,6–1,7', '1,7–1,8'],
    data: [1, 4, 10, 4, 1],
    yMax: 12,
    step: 1,
    yLabel: 'Anzahl Messungen',
    explanation:
      'Die Klasse 1,3–1,4 enthält nur 1,38. Zu 1,4–1,5 gehören 1,47; 1,49; 1,45 und 1,48, zu 1,5–1,6 die zehn Werte 1,52; 1,55; 1,58; 1,53; 1,57; 1,51; 1,54; 1,59; 1,56 und 1,50. In 1,6–1,7 liegen 1,61; 1,66; 1,63 und 1,60, in 1,7–1,8 nur 1,72. Die Werte häufen sich um den Mittelwert von etwa 1,55 s und verteilen sich ungefähr symmetrisch, wie es für zufällige Abweichungen typisch ist.',
    fachwissen: FW_ME.histogramm,
  }),
  drawPoints({
    key: 'me-draw-weg-zeit-punkte',
    q: 'Eine Lichtschranken-Messreihe an einem Gleiter, der aus der Ruhe konstant beschleunigt wird, liefert diese Wertepaare (Zeit t in s | Ort s in dm): (0 | 0), (1 | 2), (2 | 8), (3 | 18). Trage die vier Messpunkte in das Diagramm ein (t waagerecht, s senkrecht).',
    xMax: 4,
    yMax: 18,
    cell: 22,
    points: [
      [0, 0],
      [1, 2],
      [2, 8],
      [3, 18],
    ],
    solution: 'Punkte (0|0), (1|2), (2|8), (3|18)',
    explanation:
      'Die Punkte liegen auf einer nach oben gekrümmten Kurve und nicht auf einer Geraden: Von Sekunde zu Sekunde nimmt der Zuwachs von 2 dm über 6 dm auf 10 dm zu. Das ist typisch für s = ½ · a · t² mit a = 0,40 m/s² (4 dm/s²). Eine Gerade entstünde erst, wenn man s über t² aufträgt.',
    fachwissen: FW_ME.punkte,
    instruction: 'Setze mit dem Punktwerkzeug die vier Messpunkte:',
  }),
  mc({
    key: 'me-mc-sensor-schiefe-bahn',
    q: 'Ein Smartphone mit Beschleunigungssensor liegt auf einem reibungsfrei abwärts gleitenden Gleiter einer um den Winkel α geneigten Luftkissenbahn. Was zeigt der Sensor in Richtung der Bahn an?',
    correct:
      'Null, denn in Bahnrichtung wirkt keine Kontaktkraft auf den Sensor, die Gravitation allein erzeugt keine Anzeige.',
    wrong: [
      'g · sin α, denn das ist die Beschleunigung des Gleiters entlang der Bahn, und genau diese Größe misst der Sensor.',
      'g · cos α, denn der Sensor misst immer die Komponente der Gewichtskraft, die senkrecht zur Bahn steht.',
      'g, denn ein Beschleunigungssensor zeigt in jeder Lage und in jeder Achsenrichtung die volle Fallbeschleunigung an.',
    ],
    explanation:
      'Der Sensor misst die Kontaktkräfte pro Masse. Der reibungsfreie Gleiter drückt nur senkrecht auf die Bahn, in Bahnrichtung wirkt keine Kontaktkraft: Die Anzeige ist null, obwohl der Gleiter mit g · sin α beschleunigt. Senkrecht zur Bahn trägt die Normalkraft m · g · cos α den Sensor; dort zeigt er g · cos α an. Um die Bahnbeschleunigung zu messen, braucht man deshalb Lichtschranken oder Videoanalyse.',
    fachwissen: FW_ME.sensor,
  }),
  multi({
    key: 'me-multi-zwei-schranken',
    q: 'Welche Aussagen zur Messung der Gleiterbeschleunigung mit zwei Lichtschranken und einer Blende sind richtig?',
    correct: [
      'Die Unsicherheit des Abstands der Lichtschranken geht direkt in das Ergebnis für a ein.',
      'Die Blendenzeit liefert die mittlere Geschwindigkeit über die Blendenbreite, nicht die Geschwindigkeit an einem Punkt.',
      'Eine schmale Blende kommt der Momentangeschwindigkeit näher, hat aber eine kürzere Zeit mit größerer relativer Unsicherheit.',
    ],
    wrong: [
      'Eine möglichst breite Blende liefert die genaueste Momentangeschwindigkeit, weil die Zeit länger ist.',
      'Die Beschleunigung ergibt sich aus den beiden Blendenzeiten allein, der Abstand der Schranken wird nicht gebraucht.',
    ],
    explanation:
      'In a = (v₂² − v₁²) / (2 · Δs) steht der Abstand im Nenner, seine relative Unsicherheit wirkt voll auf a. Die Blende mittelt über ihre Breite; je schmaler sie ist, desto genauer ist der Wert für den Ort, desto kürzer aber die Blendenzeit mit größerer relativer Unsicherheit durch die Auflösung. Ohne den Abstand der Lichtschranken lässt sich a aus zwei Geschwindigkeiten nicht berechnen.',
    fachwissen: FW_ME.lichtschranke,
  }),
  val({
    key: 'me-anfangsgeschwindigkeit-unbekannt',
    q: 'Ein Gleiter wird nicht aus der Ruhe losgelassen, sondern mit unbekannter Anfangsgeschwindigkeit an einer Marke vorbeigeschoben (t = 0 an der Marke) und dann konstant beschleunigt. Die Lichtschranken melden: Nach 1,0 s ist er 0,70 m von der Marke entfernt, nach 2,0 s sind es 1,80 m. Wie groß ist seine Beschleunigung?',
    value: 0.4,
    unit: 'm/s²',
    eps: 0.004,
    explanation:
      'Es gilt s = v₀ · t + ½ · a · t². Bei t = 1,0 s: 0,70 m = v₀ · 1,0 s + ½ · a · (1,0 s)². Bei t = 2,0 s: 1,80 m = v₀ · 2,0 s + ½ · a · (2,0 s)². Zieht man das Doppelte der ersten Gleichung von der zweiten ab, fällt v₀ weg: 1,80 m − 1,40 m = a · (2 − 1) s², also a = 0,40 m/s². Aus der ersten Gleichung folgt v₀ = 0,50 m/s.',
    fachwissen: FW_ME.anfang,
  }),
  val({
    key: 'me-nullpunkt-korrektur',
    q: 'Ein Kraftsensor zeigt unbelastet +0,030 N an (Nullpunkt verschoben). Beim Beschleunigen eines Wagens der Masse 0,235 kg zeigt er im konstanten Abschnitt acht Werte in N: 0,52; 0,49; 0,51; 0,50; 0,53; 0,49; 0,50; 0,46. Korrigiere den Mittelwert um die Verschiebung und bestimme die Beschleunigung in m/s² (keine Reibung).',
    value: 2,
    unit: 'm/s²',
    eps: 0.02,
    explanation:
      'Die Summe der acht Werte ist 4,00 N, der Mittelwert also 0,500 N. Nach Abzug der Nullpunktverschiebung bleibt F = 0,500 N − 0,030 N = 0,470 N. Daraus folgt a = F / m = 0,470 N / 0,235 kg = 2,00 m/s². Ohne Korrektur ergäbe sich 2,13 m/s², also 6 % zu viel.',
    fachwissen: FW_ME.korrektur,
  }),
  click({
    key: 'me-click-haftreibung',
    q: 'Ein Kraftsensor zieht einen Klotz auf einer Tischplatte langsam an; die Zugkraft F wächst zunächst gleichmäßig mit der Zeit. Die Messpunkte (Zeit in s waagerecht, Kraft in N senkrecht) sind im Gitter markiert. Tippe auf den Messpunkt, bei dem der Klotz gerade losrutscht.',
    x: 4,
    y: 4,
    xMax: 8,
    yMax: 5,
    markers: [
      { x: 1, y: 1, color: '#1565c0' },
      { x: 2, y: 2, color: '#1565c0' },
      { x: 3, y: 3, color: '#1565c0' },
      { x: 4, y: 4, color: '#1565c0' },
      { x: 5, y: 3, color: '#1565c0' },
      { x: 6, y: 3, color: '#1565c0' },
      { x: 7, y: 3, color: '#1565c0' },
    ],
    explanation:
      'Solange der Klotz ruht, hält die Haftreibung der wachsenden Zugkraft das Gleichgewicht. Beim höchsten Messwert, 4 N bei t = 4 s, wird der Grenzwert der Haftreibung überschritten und der Klotz rutscht los. Danach genügt die kleinere Gleitreibungskraft von etwa 3 N. Der Punkt (4|4) markiert daher die maximale Haftreibungskraft.',
    fachwissen: FW_ME.haft,
  }),
  cause({
    key: 'me-cause-sensorprobleme',
    q: 'Beim Messen der Zugkraft mit einem elektronischen Kraftsensor treten diese Probleme auf. Ordne jedem Problem seine Folge zu.',
    pairs: [
      [
        'Der Nullpunkt des Sensors driftet während der Messreihe nach oben.',
        'Spätere Kräfte sind systematisch zu groß.',
      ],
      [
        'Die Abtastrate ist für eine kurze Kraftspitze zu klein.',
        'Das Maximum wird verfehlt und erscheint zu klein.',
      ],
      [
        'Der Sensor ist um den Winkel φ schräg zur Zugrichtung montiert.',
        'Er misst nur F · cos φ, die Kraft erscheint zu klein.',
      ],
    ],
    extra: 'Die Masse des Wagens erscheint beim Wiegen kleiner.',
    leftTitle: 'Problem',
    rightTitle: 'Folge',
    explanation:
      'Ein driftender Nullpunkt addiert zu späteren Werten einen wachsenden Betrag. Wird zwischen zwei Messwerten nicht genügend oft abgetastet, kann eine kurze Spitze zwischen zwei Abtastpunkten verschwinden. Ein schräg montierter Sensor erfasst nur die Komponente der Kraft in seiner Messrichtung, F · cos φ ist kleiner als F. Das Wiegen des Wagens hängt von keinem dieser Probleme ab.',
    fachwissen: FW_ME.kraftfehler,
  }),
)

// ─── 3) Diagramme auswerten: Linearisieren, Steigung, Achsenabschnitt ────────

const FW_AU = {
  nullpunkt: fw(
    'Für die Bewegung aus der Ruhe gilt s = ½ · a · t². Trägt man s über t² auf, ist der erwartete Zusammenhang eine Ursprungsgerade; die Ausgleichsgerade verläuft so, dass die Punkte gleichmäßig oberhalb und unterhalb liegen.',
  ),
  steigung: fw(
    'Die Steigung einer Geraden im Diagramm erhält man aus einem Steigungsdreieck mit zwei weit auseinanderliegenden Punkten der Geraden. Welche physikalische Größe sie darstellt, folgt aus den Einheiten der Achsen und der zugrunde liegenden Formel.',
  ),
  v2s: fw(
    'Für eine konstant beschleunigte Bewegung gilt v² = v₀² + 2 · a · s. Trägt man v² über s auf, entsteht eine Gerade, deren Steigung und Achsenabschnitt bestimmte Größen der Bewegung enthalten.',
  ),
  achsenabschnitt: fw(
    'Aus dem Ansatz s = s₀ + v₀ · t + ½ · a · t² erkennt man, welche Terme Achsenabschnitt und Steigung bilden, wenn man über t² aufträgt. Ein Achsenabschnitt, der nicht verschwindet, hat stets eine physikalische oder messtechnische Ursache.',
  ),
  st: fw(
    'Teilt man s = v₀ · t + ½ · a · t² durch t, entsteht eine Gleichung der Form y = m · x + c mit y = s/t und x = t. Steigung und Achsenabschnitt einer Ausgleichsgeraden entsprechen dann bestimmten Größen der Bewegung.',
  ),
  linearisieren: fw(
    'Linearisieren heißt, die Größen so zu wählen, dass der erwartete Zusammenhang eine Gerade ergibt. Man formt dazu die Formel um, bis sie die Gestalt y = m · x + c hat, und liest dann aus Steigung m und Achsenabschnitt c die gesuchten Größen ab.',
  ),
  vt: fw(
    'Im v-t-Diagramm einer konstant beschleunigten Bewegung liegen die Messpunkte um eine Gerade. Die Ausgleichsgerade muss nicht durch den Ursprung gehen; ihr Schnittpunkt mit der senkrechten Achse und ihre Steigung haben eine physikalische Bedeutung.',
  ),
  ausgleich: fw(
    'Eine Ausgleichsgerade ersetzt die streuenden Messpunkte durch eine einzige Gerade. Wie man mit Abweichungen und Achsenabschnitten umgeht, hängt davon ab, was man vom Zusammenhang erwartet.',
  ),
  ablauf: fw(
    'Bei einer Auswertung hängt jeder Schritt von den Ergebnissen früherer Schritte ab. Überlege für jeden Schritt, was dafür schon vorliegen muss.',
  ),
  folgen: fw(
    'Jede Störung verändert die Ausgleichsgerade auf eine bestimmte Weise, die sich an Steigung und Achsenabschnitt zeigt. Daran erkennt man in der Auswertung, welche Ursache vorliegt.',
  ),
  warumT2: fw(
    'Die Wahl der aufgetragenen Größen bestimmt die Gestalt der Kurve im Diagramm. Welche Auftragung günstig ist, hängt davon ab, wie sich Steigung und Abweichungen erkennen und auswerten lassen.',
  ),
  tangente: fw(
    'Die Momentangeschwindigkeit ist die Ableitung des Ortes nach der Zeit, v = ds/dt, anschaulich die Steigung der Tangente im s-t-Diagramm. Für ein Polynom in t leitet man gliedweise ab: (t²)′ = 2t und (t)′ = 1.',
  ),
  intervalle: fw(
    'Die mittlere Geschwindigkeit in einem Zeitintervall ist der Quotient aus Ortsänderung und Zeitdauer. Bei konstanter Beschleunigung ist sie gleich der Momentangeschwindigkeit in der Mitte des Intervalls.',
  ),
} as const

const auswerten: Topic['generate'] = mixedVariants(
  drawLine({
    key: 'au-draw-s-t2',
    q: 'Ein Gleiter wird aus der Ruhe beschleunigt. Die Messreihe ergab (Quadrat der Zeit t² in s² | Ort s in dm): (1 | 3), (2 | 3), (3 | 6), (4 | 7), (5 | 11). Die Punkte sind im Bild dargestellt. Zeichne die Ausgleichsgerade mit t² waagerecht und s senkrecht; sie soll durch den Ursprung gehen, weil der Gleiter bei s = 0 aus der Ruhe startet.',
    xMax: 6,
    yMax: 12,
    data: [
      [1, 3],
      [2, 3],
      [3, 6],
      [4, 7],
      [5, 11],
    ],
    line: [
      [0, 0],
      [5, 10],
    ],
    solution: 'Gerade durch (0 | 0) und (5 | 10)',
    explanation:
      'Die Punkte streuen um die Ursprungsgerade durch (0 | 0) und (5 | 10): Zwei Punkte liegen darüber, zwei darunter, einer darauf. Die Steigung ist 2 dm/s² = 0,2 m/s². Wegen s = ½ · a · t² ist die Steigung gleich a / 2, also a = 0,40 m/s².',
    fachwissen: FW_AU.nullpunkt,
  }),
  val({
    key: 'au-steigung-a',
    q: 'Die Ausgleichsgerade im s-t²-Diagramm eines aus der Ruhe beschleunigten Wagens (t² in s² waagerecht, s in m senkrecht) verläuft durch die Punkte (5 | 0,80) und (20 | 3,20); beide sind keine Messpunkte. Welche Beschleunigung hat der Wagen?',
    value: 0.32,
    unit: 'm/s²',
    eps: 0.003,
    explanation:
      'Das Steigungsdreieck liefert k = Δs / Δ(t²) = (3,20 − 0,80) m / (20 − 5) s² = 2,40 m / 15 s² = 0,16 m/s². Wegen s = ½ · a · t² ist k = a / 2, also a = 2 · k = 0,32 m/s². Wer die Steigung unverändert als a nimmt, erhält nur die Hälfte.',
    fachwissen: FW_AU.steigung,
  }),
  click({
    key: 'au-click-achsenabschnitt-v2',
    q: 'Ein Gleiter wird nicht aus der Ruhe, sondern mit einem Anfangsstoß beschleunigt. Im Gitter sind die Messpunkte der Auftragung von v² (senkrecht, in m²/s²) über dem Weg s (waagerecht, in m) markiert; die Ausgleichsgerade steigt gleichmäßig. Tippe auf den Gitterpunkt, in dem die Ausgleichsgerade die senkrechte Achse schneidet.',
    x: 0,
    y: 1,
    xMax: 6,
    yMax: 13,
    markers: [
      { x: 1, y: 4, color: '#c62828' },
      { x: 2, y: 4, color: '#c62828' },
      { x: 3, y: 7, color: '#c62828' },
      { x: 4, y: 8, color: '#c62828' },
      { x: 5, y: 12, color: '#c62828' },
    ],
    explanation:
      'Die Punkte streuen um die Gerade durch (1 | 3) und (5 | 11) mit der Steigung 2 m/s². Sie schneidet die senkrechte Achse bei 1 m²/s². Wegen v² = v₀² + 2 · a · s ist der Achsenabschnitt v₀² = 1 m²/s², also v₀ = 1,0 m/s, und die Steigung 2 · a = 2 m/s² ergibt a = 1,0 m/s².',
    fachwissen: FW_AU.v2s,
  }),
  val({
    key: 'au-v0-aus-achsenabschnitt',
    q: 'Die Ausgleichsgerade in einem v²-s-Diagramm (s in m waagerecht, v² in m²/s² senkrecht) hat die Steigung 1,60 m/s² und schneidet die v²-Achse bei 0,36 m²/s². Wie groß ist die Anfangsgeschwindigkeit v₀?',
    value: 0.6,
    unit: 'm/s',
    eps: 0.006,
    explanation:
      'Aus v² = v₀² + 2 · a · s liest man ab: Der Achsenabschnitt ist v₀² = 0,36 m²/s², also v₀ = 0,60 m/s. Die Steigung 1,60 m/s² ist gleich 2 · a, die Beschleunigung beträgt demnach 0,80 m/s². Der Achsenabschnitt ist das Quadrat von v₀ und nicht v₀ selbst.',
    fachwissen: FW_AU.v2s,
  }),
  mc({
    key: 'au-mc-achsenabschnitt-s0',
    q: 'Laut Protokoll startet ein Gleiter aus der Ruhe an der Marke 0. In der Auftragung von s über t² schneidet die Ausgleichsgerade die s-Achse trotzdem bei +0,05 m; ihre Steigung entspricht dem erwarteten Wert. Wie ist der Achsenabschnitt am wahrscheinlichsten zu deuten?',
    correct:
      'Die Wegskala zählt von einem Nullpunkt, der etwa 5 cm neben der Startposition liegt: Der Ort ist um einen festen Betrag verschoben.',
    wrong: [
      'Der Gleiter hat zu Beginn eine Anfangsgeschwindigkeit von 0,05 m/s, und diese Anfangsgeschwindigkeit erzeugt den Achsenabschnitt.',
      'Die Beschleunigung wurde um 0,05 m/s² zu groß gemessen, und dieser Fehler zeigt sich im Diagramm als Achsenabschnitt.',
      'Die Restreibung bremst den Gleiter schon beim Start und erzeugt so den Achsenabschnitt von 0,05 m auf der Ortsachse.',
    ],
    explanation:
      'Aus s = s₀ + ½ · a · t² folgt: Der Achsenabschnitt ist der Ort bei t = 0, hier ein fester Versatz s₀ = 0,05 m der Wegskala. Eine Anfangsgeschwindigkeit würde einen Term v₀ · t liefern, die Punkte lägen dann nicht auf einer Geraden. Ein falsches a oder die Reibung ändern die Steigung, nicht den Achsenabschnitt.',
    fachwissen: FW_AU.achsenabschnitt,
  }),
  val({
    key: 'au-s-durch-t',
    q: 'Ein Wagen mit unbekannter Anfangsgeschwindigkeit wird konstant beschleunigt. Man trägt s/t (in m/s, senkrecht) über t (in s, waagerecht) auf und erhält eine Ausgleichsgerade mit der Steigung 0,30 m/s² und dem Achsenabschnitt 0,40 m/s. Wie groß ist die Beschleunigung des Wagens?',
    value: 0.6,
    unit: 'm/s²',
    eps: 0.006,
    explanation:
      'Aus s = v₀ · t + ½ · a · t² folgt s / t = v₀ + ½ · a · t. Die Steigung ist deshalb a / 2 = 0,30 m/s², also a = 0,60 m/s². Der Achsenabschnitt 0,40 m/s ist die Anfangsgeschwindigkeit. Diese Auftragung liefert auch bei Anfangsgeschwindigkeit eine Gerade, was bei s über t² nicht der Fall ist.',
    fachwissen: FW_AU.st,
  }),
  pairs({
    key: 'au-pairs-auftragung',
    q: 'Ordne jeder Messreihe die Auftragung zu, die eine Gerade ergibt, und gib an, was die Steigung bedeutet.',
    pairs: [
      [
        'Bewegung aus der Ruhe, Weg s und Zeit t gemessen',
        's über t²; Steigung ½ · a',
      ],
      [
        'Beliebige Anfangsgeschwindigkeit, Geschwindigkeit v und Weg s gemessen',
        'v² über s; Steigung 2 · a',
      ],
      [
        'Konstante Masse, Beschleunigung a bei verschiedenen Kräften F gemessen',
        'a über F; Steigung 1 / m',
      ],
      [
        'Konstante Kraft, Beschleunigung a bei verschiedenen Massen m gemessen',
        'a über 1 / m; Steigung F',
      ],
    ],
    extra: 's über t; Steigung ½ · a',
    explanation:
      'Aus s = ½ · a · t² folgt die Gerade s über t² mit der Steigung ½ · a. Aus v² = v₀² + 2 · a · s folgt v² über s mit der Steigung 2 · a. Aus a = F / m folgt bei konstantem m eine Gerade a über F mit der Steigung 1 / m, bei konstantem F eine Gerade a über 1 / m mit der Steigung F. Die Auftragung s über t ergäbe eine Kurve und keine Gerade.',
    fachwissen: FW_AU.linearisieren,
  }),
  nl({
    key: 'au-nl-steigung-beschleunigung',
    q: 'Drei Wagen werden aus der Ruhe beschleunigt. Die Auswertung im s-t²-Diagramm (s in m, t² in s²) liefert Ausgleichsgeraden mit den Steigungen k (in m/s²), die auf den Marken stehen. Ordne jeder Steigung die Beschleunigung a des Wagens zu (Zahlengerade in m/s²).',
    min: 0,
    max: 1,
    step: 0.1,
    labelEvery: 5,
    snap: 0.1,
    items: [
      { id: 'a', label: '0,15', value: 0.3 },
      { id: 'b', label: '0,35', value: 0.7 },
      { id: 'c', label: '0,45', value: 0.9 },
    ],
    solution: 'k = 0,15: a = 0,3 m/s²; k = 0,35: a = 0,7 m/s²; k = 0,45: a = 0,9 m/s²',
    explanation:
      'Wegen s = ½ · a · t² ist die Steigung der s-t²-Geraden k = a / 2, also a = 2 · k. Das ergibt a = 0,30 m/s² für k = 0,15 m/s², a = 0,70 m/s² für k = 0,35 m/s² und a = 0,90 m/s² für k = 0,45 m/s². Die Beschleunigung ist stets doppelt so groß wie die Steigung der Geraden.',
    fachwissen: FW_AU.steigung,
    instruction: 'Ziehe jede Marke auf die zugehörige Beschleunigung:',
  }),
  drawLine({
    key: 'au-draw-v-t-anfang',
    q: 'Ein Wagen mit Anfangsgeschwindigkeit wird beschleunigt. Die Messreihe ergab (Zeit t in s | Geschwindigkeit v in dm/s): (0 | 3), (1 | 4), (2 | 8), (3 | 10), (4 | 15). Die Punkte sind im Bild dargestellt. Zeichne die Ausgleichsgerade im v-t-Diagramm (t waagerecht, v senkrecht); sie muss nicht durch den Ursprung gehen.',
    xMax: 5,
    yMax: 16,
    data: [
      [0, 3],
      [1, 4],
      [2, 8],
      [3, 10],
      [4, 15],
    ],
    line: [
      [0, 2],
      [4, 14],
    ],
    solution: 'Gerade durch (0 | 2) und (4 | 14)',
    explanation:
      'Die Punkte streuen gleichmäßig um die Gerade durch (0 | 2) und (4 | 14): Zwei liegen darüber, zwei darunter, einer darauf. Sie schneidet die v-Achse bei 2 dm/s, das ist v₀ = 0,20 m/s. Ihre Steigung (14 − 2) dm/s : 4 s = 3 dm/s² liefert a = 0,30 m/s².',
    fachwissen: FW_AU.vt,
  }),
  multi({
    key: 'au-multi-ausgleichsgerade',
    q: 'Welche Aussagen zur Auswertung einer s-t²-Messreihe mit einer Ausgleichsgeraden sind richtig?',
    correct: [
      'Die Steigung der Geraden ist ½ · a, nicht a.',
      'Ein Punkt weit neben der Geraden wird zuerst auf einen Ablese- oder Eintragungsfehler geprüft und nicht ohne Begründung gestrichen.',
      'Die Gerade wird nach allen Messpunkten gelegt und nicht nur durch den ersten und den letzten Punkt.',
    ],
    wrong: [
      'Die Gerade muss immer durch den Ursprung gehen, auch wenn die Messpunkte einen deutlich anderen Achsenabschnitt zeigen.',
      'Die Steigung ist gleich a, wenn man s in m und t in s einsetzt, die Einheiten kürzen den Faktor ½.',
    ],
    explanation:
      'Aus s = ½ · a · t² ist die Steigung a / 2. Ein einzelner abweichender Punkt kann auf einem Ablesefehler beruhen; man streicht ihn nur mit Begründung. Die Gerade soll alle Punkte berücksichtigen, die Auswahl zweier Randpunkte würde deren Streuung übernehmen. Ein deutlicher Achsenabschnitt weist auf eine Ursache hin und darf nicht weggelassen werden. Einheiten ändern nichts am Faktor ½.',
    fachwissen: FW_AU.ausgleich,
  }),
  sort({
    key: 'au-sort-ablauf',
    q: 'Du wertest eine Messreihe zu s und t eines aus der Ruhe beschleunigten Gleiters aus. Bringe die Schritte in eine sinnvolle Reihenfolge.',
    labels: [
      'Die Messwerte von t und s in einer Tabelle ordnen',
      'Aus jeder gemessenen Zeit das Quadrat t² berechnen',
      'Die Punkte (t² | s) in ein Diagramm eintragen',
      'Die Ausgleichsgerade zeichnen und ein Steigungsdreieck mit weit auseinanderliegenden Punkten der Geraden wählen',
      'Aus der Steigung k die Beschleunigung a = 2 · k berechnen und auf Plausibilität prüfen',
    ],
    explanation:
      'Ohne geordnete Tabelle lässt sich t² nicht berechnen, ohne t² kein Diagramm mit der linearisierten Auftragung. Erst die Ausgleichsgerade erlaubt ein Steigungsdreieck, und erst aus dessen Steigung folgt a. Die Plausibilitätsprüfung steht am Schluss.',
    fachwissen: FW_AU.ablauf,
  }),
  cause({
    key: 'au-cause-gerade-folgen',
    q: 'Ein Gleiter wird aus der Ruhe beschleunigt; die Auswertung erfolgt im s-t²-Diagramm (t² waagerecht, s senkrecht). Ordne jeder Störung die Folge für die Ausgleichsgerade zu.',
    pairs: [
      [
        'Die Wegskala zeigt am Startpunkt schon 0,10 m an.',
        'Die Gerade ist parallel verschoben: Achsenabschnitt +0,10 m, gleiche Steigung.',
      ],
      [
        'Die Restreibung bremst den Gleiter spürbar.',
        'Es bleibt eine Ursprungsgerade, die Steigung ist kleiner als erwartet.',
      ],
      [
        'Die Bahn ist in Fahrtrichtung leicht geneigt.',
        'Es bleibt eine Ursprungsgerade, die Steigung ist größer als erwartet.',
      ],
    ],
    extra: 'Die Punkte liegen auf einer Kurve, weil t² aufgetragen wurde.',
    leftTitle: 'Störung',
    rightTitle: 'Folge',
    explanation:
      'Ein fester Versatz der Wegskala addiert zu jedem s denselben Betrag und verschiebt die Gerade, ohne ihre Steigung zu ändern. Reibung verkleinert, eine Neigung in Fahrtrichtung vergrößert die Beschleunigung und damit die Steigung a / 2; beide ändern nichts daran, dass bei t = 0 der Ort 0 ist. Die Auftragung über t² ist gerade gewählt, damit eine Gerade entsteht.',
    fachwissen: FW_AU.folgen,
  }),
  mc({
    key: 'au-mc-warum-t-quadrat',
    q: 'Warum trägt man bei der Auswertung einer Bewegung aus der Ruhe den Weg s über t² statt über t auf?',
    correct:
      'Weil s = ½·a·t² dann eine Gerade ergibt, deren Steigung sich mit einem Steigungsdreieck sicher bestimmen lässt.',
    wrong: [
      'Weil die Zeit im Quadrat genauer gemessen wird als die Zeit selbst, so verkleinert sich der Fehler.',
      'Weil t² die Beschleunigung in m/s² unmittelbar auf der waagerechten Achse anzeigt.',
      'Weil s über t eine Gerade ergäbe, die nicht durch den Ursprung geht und sich deshalb nicht auswerten ließe.',
    ],
    explanation:
      'Der Zusammenhang s = ½ · a · t² ist in der Auftragung s über t eine Parabel, über t² dagegen eine Gerade. Auf einer Geraden lässt sich die Steigung zuverlässig mit einem Steigungsdreieck und einem Lineal bestimmen und ein Ausreißer leicht erkennen. Die Genauigkeit der Zeitmessung ändert sich dadurch nicht.',
    fachwissen: FW_AU.warumT2,
  }),
  val({
    key: 'au-tangente-geschwindigkeit',
    q: 'Die Ausgleichskurve eines Wagenversuchs wird durch s(t) = 0,10 m/s · t + 0,25 m/s² · t² beschrieben (s in m, t in s). Wie groß ist die Momentangeschwindigkeit bei t = 3,0 s?',
    value: 1.6,
    unit: 'm/s',
    eps: 0.016,
    explanation:
      'Die Momentangeschwindigkeit ist die Ableitung v(t) = ds/dt = 0,10 m/s + 0,50 m/s² · t. Bei t = 3,0 s ergibt sich v = 0,10 m/s + 1,50 m/s = 1,60 m/s. Die Beschleunigung a = dv/dt = 0,50 m/s² ist konstant. Die mittlere Geschwindigkeit über die ersten 3,0 s wäre nur s / t = 0,85 m/s.',
    fachwissen: FW_AU.tangente,
  }),
  bars({
    key: 'au-balken-intervalle',
    q: 'Ein Wagen wird aus der Ruhe beschleunigt. Die Lichtschranken liefern die Orte 0 m (bei t = 0), 0,5 m (t = 1 s), 2,0 m (t = 2 s), 4,5 m (t = 3 s) und 8,0 m (t = 4 s). Zeichne ein Säulendiagramm der mittleren Geschwindigkeit in jeder der vier Sekunden.',
    categories: ['0–1 s', '1–2 s', '2–3 s', '3–4 s'],
    data: [0.5, 1.5, 2.5, 3.5],
    yMax: 4,
    step: 0.5,
    yLabel: 'Geschwindigkeit in m/s',
    explanation:
      'Die mittlere Geschwindigkeit ist Δs / Δt: (0,5 − 0) m / 1 s = 0,5 m/s, (2,0 − 0,5) m / 1 s = 1,5 m/s, (4,5 − 2,0) m / 1 s = 2,5 m/s und (8,0 − 4,5) m / 1 s = 3,5 m/s. Die Werte wachsen jede Sekunde um 1,0 m/s, die Beschleunigung ist also a = 1,0 m/s². Jeder Wert gehört zur Mitte seines Intervalls (0,5 s; 1,5 s; …).',
    fachwissen: FW_AU.intervalle,
  }),
)

// ─── 4) Messunsicherheit Mechanik: Größtfehler und relative Unsicherheiten ────

const FW_FE = {
  regel: fw(
    'Bei Produkten und Quotienten mit Potenzen addieren sich die relativen Größtunsicherheiten, jede gewichtet mit dem Betrag ihres Exponenten. Bei Summen und Differenzen addieren sich die absoluten Unsicherheiten.',
  ),
  extrem: fw(
    'Eine Größtfehlerabschätzung kann auch durch Einsetzen der Grenzwerte erfolgen: Man wählt jede Messgröße am Rand ihres Unsicherheitsbereichs so, dass das Ergebnis möglichst groß wird. Das Ergebnis liegt dann am Rand des möglichen Bereichs.',
  ),
  beitraege: fw(
    'Bei der Fehlerfortpflanzung trägt jede Messgröße einen eigenen Anteil zur relativen Unsicherheit des Ergebnisses bei; ein Exponent im Zusammenhang gewichtet den Anteil. Der größte Beitrag zeigt, welche Messgröße man zuerst verbessern sollte.',
  ),
  mittel: fw(
    'Als Unsicherheit eines Mittelwerts kann man die halbe Spannweite der Einzelwerte ansetzen. Die relative Unsicherheit einer Größe ist ihre absolute Unsicherheit geteilt durch den Messwert.',
  ),
  differenz: fw(
    'Bei einer Differenz addieren sich die absoluten Unsicherheiten der beiden Größen. Die relative Unsicherheit bezieht man anschließend auf den Wert der Differenz.',
  ),
  faktor: fw(
    'Die relative Unsicherheit eines Ergebnisses hängt davon ab, wie die Messgröße in die Formel eingeht. Man betrachtet dazu den Term, in dem die Größe steht.',
  ),
  regeln: fw(
    'Für die Fehlerrechnung unterscheidet man die Verknüpfung der Messgrößen: Summe, Differenz, Produkt, Quotient und Potenz. Jede Verknüpfung hat ihre eigene Regel für die Größtunsicherheit.',
  ),
  relativ: fw(
    'Die relative Unsicherheit ist die absolute Unsicherheit geteilt durch den Messwert. Sie wird meist in Prozent angegeben.',
  ),
  wirksam: fw(
    'Jede Messgröße trägt mit ihrem Gewicht und ihrer relativen Unsicherheit zum Ergebnis bei. Welche Maßnahme sich lohnt, hängt davon ab, wie sie diese Anteile verändert.',
  ),
  massnahmen: fw(
    'Man verbessert ein Ergebnis am wirksamsten, indem man den größten Beitrag zur Unsicherheit verkleinert. Zufällige Anteile lassen sich durch Wiederholen verringern, systematische nur durch Kontrolle und Korrektur.',
  ),
  systematisch: fw(
    'Man unterscheidet zufällige und systematische Abweichungen nach ihrer Ursache und ihrer Wirkung auf die Messwerte. Welche Maßnahme hilft, hängt von der Art der Abweichung ab.',
  ),
} as const

const fehler: Topic['generate'] = mixedVariants(
  val({
    key: 'fe-rel-groesstfehler-a',
    q: 'Beim Messen der Beschleunigung eines Gleiters aus der Ruhe mit a = 2 · s / t² liefern die Messungen s = (1,200 ± 0,004) m und t = (1,95 ± 0,02) s. Wie groß ist die relative Größtunsicherheit von a? Gib sie in Prozent an.',
    value: 2.38,
    unit: '%',
    eps: 0.03,
    explanation:
      'Die relative Unsicherheit der Strecke ist 0,004 / 1,200 ≈ 0,33 %, die der Zeit 0,02 / 1,95 ≈ 1,03 %. Weil t im Nenner quadriert steht, geht sie doppelt ein: Δa / a = 0,33 % + 2 · 1,03 % ≈ 2,38 %. Mit a = 2 · 1,200 m / (1,95 s)² ≈ 0,631 m/s² ergibt das Δa ≈ 0,015 m/s². Der Faktor 2 ist ein Gewicht, die Zeit wird nicht zweimal gemessen.',
    fachwissen: FW_FE.regel,
  }),
  val({
    key: 'fe-extremwert-a-max',
    q: 'Mit den Messwerten s = (1,200 ± 0,004) m und t = (1,95 ± 0,02) s soll die größtmögliche Beschleunigung a_max = 2 · s / t² bestimmt werden. Setze dazu s und t an die Ränder ihrer Unsicherheitsbereiche. Wie groß ist a_max in m/s²?',
    value: 0.646,
    unit: 'm/s²',
    eps: 0.003,
    explanation:
      'Das Ergebnis wird am größten für die größte Strecke und die kleinste Zeit: s = 1,204 m und t = 1,93 s. Damit gilt a_max = 2 · 1,204 m / (1,93 s)² = 2,408 m / 3,7249 s² ≈ 0,646 m/s². Der Mittelwert ist a ≈ 0,631 m/s², der Abstand von etwa 0,015 m/s² entspricht der Größtunsicherheit aus der Fortpflanzungsregel.',
    fachwissen: FW_FE.extrem,
  }),
  bars({
    key: 'fe-balken-beitraege',
    q: 'Bei einem Versuch wurde a = 2 · s / t² aus s = (2,00 ± 0,01) m und t = (2,00 ± 0,02) s bestimmt. Zeichne ein Säulendiagramm der Beiträge zur relativen Größtunsicherheit von a (in Prozent): Beitrag der Strecke, Beitrag der Zeit (mit seinem Gewicht) und Gesamtunsicherheit.',
    categories: ['Strecke s', 'Zeit t (×2)', 'Gesamt'],
    data: [0.5, 2, 2.5],
    yMax: 3,
    step: 0.5,
    yLabel: 'Unsicherheit in %',
    explanation:
      'Die Strecke trägt 0,01 / 2,00 = 0,5 % bei. Die Zeit hat die relative Unsicherheit 0,02 / 2,00 = 1,0 %, wegen t² geht sie doppelt ein und trägt 2,0 % bei. Die Gesamtunsicherheit ist 0,5 % + 2,0 % = 2,5 %. Obwohl die Zeit mit nur 1 % gemessen ist, bestimmt sie den größten Teil der Unsicherheit.',
    fachwissen: FW_FE.beitraege,
  }),
  val({
    key: 'fe-mittelwert-spannweite-a',
    q: 'Fünf Zeitmessungen einer Fahrt aus der Ruhe ergaben in s: 1,98; 2,02; 2,00; 2,04; 1,96. Als Unsicherheit der Zeit gilt die halbe Spannweite der Einzelwerte. Die Strecke wurde zu s = (1,50 ± 0,01) m bestimmt. Wie groß ist die relative Größtunsicherheit von a = 2 · s / t² in Prozent?',
    value: 4.67,
    unit: '%',
    eps: 0.05,
    explanation:
      'Der Mittelwert ist t = 2,00 s, die halbe Spannweite (2,04 − 1,96) s / 2 = 0,04 s, also Δt / t = 2,0 %. Für die Strecke gilt Δs / s = 0,01 / 1,50 ≈ 0,67 %. Damit ist Δa / a = 0,67 % + 2 · 2,0 % ≈ 4,67 %. Mit a = 2 · 1,50 m / (2,00 s)² = 0,75 m/s² bedeutet das Δa ≈ 0,035 m/s².',
    fachwissen: FW_FE.mittel,
  }),
  multi({
    key: 'fe-multi-verbesserung',
    q: 'Bei a = 2 · s / t² ist die Strecke mit 0,3 % und die Zeit mit 1,0 % relativer Unsicherheit gemessen. Welche Maßnahmen verkleinern die Unsicherheit von a am wirksamsten?',
    correct: [
      'Die Zeitmessung verbessern, denn ihr Beitrag (Faktor 2 mal 1,0 %) ist viel größer als der der Strecke.',
      'Die Zeit mehrfach messen und mitteln, sofern die Abweichungen der Einzelzeiten zufällig sind.',
    ],
    wrong: [
      'Die Strecke noch genauer vermessen, denn bei einem Quotienten trägt jede Größe gleich viel bei.',
      'Die Strecke halbieren, damit der Beitrag der Strecke und damit der Gesamtfehler kleiner wird.',
      'Die Unsicherheit der Zeit übergehen, weil die Zeit nur linear und nicht quadratisch eingeht.',
    ],
    explanation:
      'Der Streckenbeitrag beträgt 0,3 %, der Zeitbeitrag wegen t² dagegen 2 · 1,0 % = 2,0 %. Hier lohnt die Zeitmessung, und zufällige Abweichungen der Zeit verkleinert man durch Mitteln. Eine genauere Strecke ändert kaum etwas; eine halbierte Strecke verdoppelt bei gleicher absoluter Unsicherheit sogar deren relativen Anteil. Die Zeit geht quadratisch ein, nicht linear.',
    fachwissen: FW_FE.wirksam,
  }),
  val({
    key: 'fe-differenz-geschwindigkeit',
    q: 'Die Geschwindigkeiten eines Gleiters an zwei Lichtschranken wurden zu v₁ = (0,60 ± 0,02) m/s und v₂ = (1,80 ± 0,02) m/s gemessen. Berechne die relative Größtunsicherheit der Geschwindigkeitsänderung Δv = v₂ − v₁ in Prozent.',
    value: 3.33,
    unit: '%',
    eps: 0.05,
    explanation:
      'Es ist Δv = 1,80 m/s − 0,60 m/s = 1,20 m/s. Bei einer Differenz addieren sich die absoluten Unsicherheiten: 0,02 m/s + 0,02 m/s = 0,04 m/s. Bezogen auf die Differenz ergibt das 0,04 / 1,20 ≈ 3,33 %. Die Einzelwerte hatten nur 3,3 % und 1,1 % relative Unsicherheit; bei der Differenz zweier verschieden großer Werte addiert sich der absolute Anteil.',
    fachwissen: FW_FE.differenz,
  }),
  mc({
    key: 'fe-mc-differenz-fast-gleich',
    q: 'Die Geschwindigkeiten v₁ = (1,50 ± 0,02) m/s und v₂ = (1,56 ± 0,02) m/s liegen sehr dicht beieinander. Warum ist die daraus berechnete Geschwindigkeitsänderung Δv = v₂ − v₁ besonders unsicher?',
    correct:
      'Die absoluten Unsicherheiten addieren sich, bezogen auf die kleine Differenz ergibt das einen großen relativen Anteil.',
    wrong: [
      'Die relativen Unsicherheiten der Einzelwerte werden bei der Differenz miteinander multipliziert.',
      'Bei zwei dicht beieinander liegenden Werten messen die beiden Lichtschranken nicht mehr unabhängig.',
      'Die Unsicherheit einer Differenz ist stets gleich der Unsicherheit des größeren der beiden Werte.',
    ],
    explanation:
      'Es ist Δv = 0,06 m/s mit der absoluten Unsicherheit 0,02 m/s + 0,02 m/s = 0,04 m/s. Bezogen auf die Differenz sind das etwa 67 %, während die Einzelwerte nur etwa 1,3 % Unsicherheit haben. Die Differenz fast gleich großer Werte ist daher kaum aussagekräftig.',
    fachwissen: FW_FE.relativ,
  }),
  mc({
    key: 'fe-mc-faktor-zwei',
    q: 'In a = 2 · s / t² geht die relative Unsicherheit der Zeit mit dem Faktor 2 in den Größtfehler von a ein. Warum?',
    correct:
      'Weil t quadriert im Nenner steht: Ein relativer Fehler von t verdoppelt sich in t², der Exponent ist das Gewicht.',
    wrong: [
      'Weil die Zeit zweimal gemessen wird, einmal beim Start der Bewegung und einmal beim Stopp der Messung.',
      'Weil Zeitmessungen mit elektronischen Geräten grundsätzlich doppelt so ungenau sind wie Längenmessungen.',
      'Weil im Zähler der Faktor 2 steht, der sich bei der Fehlerfortpflanzung auf die Zeit im Nenner überträgt.',
    ],
    explanation:
      'Für f = c · x^n ist die relative Änderung näherungsweise n · Δx / x. Bei t² (n = 2) wird der relative Fehler der Zeit doppelt gewichtet. Der Faktor 2 im Zähler ist eine exakte Zahl ohne Unsicherheit und verschwindet aus der relativen Unsicherheit. Wie oft oder wie genau eine Größe gemessen wird, ändert das Gewicht nicht.',
    fachwissen: FW_FE.faktor,
  }),
  sort({
    key: 'fe-sort-groesstfehler-a',
    q: 'Vier Messungen von a = 2 · s / t² haben die angegebenen relativen Unsicherheiten der Strecke und der Zeit. Ordne sie nach der relativen Größtunsicherheit von a, beginne mit der größten.',
    labels: [
      'Δs/s = 0,2 %, Δt/t = 1,0 %',
      'Δs/s = 2,0 %, Δt/t = 0 %',
      'Δs/s = 1,0 %, Δt/t = 0,3 %',
      'Δs/s = 0,5 %, Δt/t = 0,5 %',
    ],
    explanation:
      'Die relative Unsicherheit von a ist Δs/s + 2 · Δt/t. Das ergibt 0,2 % + 2,0 % = 2,2 % für die erste, 2,0 % + 0 % = 2,0 % für die zweite, 1,0 % + 0,6 % = 1,6 % für die dritte und 0,5 % + 1,0 % = 1,5 % für die vierte Messung. Die Messung mit dem kleinsten Streckenfehler steht vorn, weil ihre Zeitunsicherheit doppelt zählt.',
    fachwissen: FW_FE.beitraege,
  }),
  multi({
    key: 'fe-multi-regeln',
    q: 'Welche Aussagen zur Größtfehlerrechnung sind richtig?',
    correct: [
      'Der Größtfehler ist eine obere Schranke; die tatsächliche Abweichung ist meist kleiner.',
      'Bei Summen und Differenzen addieren sich die absoluten Unsicherheiten.',
      'Bei Produkten und Quotienten addieren sich die relativen Unsicherheiten.',
      'Ein systematischer Fehler wird durch Mitteln vieler Messungen nicht kleiner.',
    ],
    wrong: [
      'Eine Differenz zweier fast gleich großer Messwerte hat eine kleinere relative Unsicherheit als die Einzelwerte.',
      'Bei einem Quadrat geht die relative Unsicherheit der Basis nur einfach in das Ergebnis ein.',
    ],
    explanation:
      'Die Größtfehlerrechnung rechnet mit dem ungünstigsten Fall und liefert deshalb eine obere Schranke. Bei Summen und Differenzen addieren sich die absoluten, bei Produkten und Quotienten die relativen Unsicherheiten. Mitteln verringert nur zufällige Abweichungen. Subtrahiert man zwei fast gleich große Werte, bleibt eine kleine Differenz mit großer relativer Unsicherheit. Bei einem Quadrat wird die relative Unsicherheit der Basis verdoppelt.',
    fachwissen: FW_FE.regeln,
  }),
  pairs({
    key: 'fe-pairs-fortpflanzung',
    q: 'Ordne jedem Zusammenhang die Regel für die Größtunsicherheit zu.',
    pairs: [
      ['a = 2 · s / t²', 'Δa / a = Δs / s + 2 · Δt / t'],
      ['F = m · a', 'ΔF / F = Δm / m + Δa / a'],
      ['Δv = v₂ − v₁', 'Δ(Δv) = Δv₁ + Δv₂ (absolute Unsicherheiten)'],
      ['E = ½ · m · v²', 'ΔE / E = Δm / m + 2 · Δv / v'],
    ],
    extra: 'ΔF / F = Δm / m · Δa / a',
    explanation:
      'Bei der Strecke im Zähler und der quadrierten Zeit im Nenner addieren sich die relativen Anteile, die Zeit mit dem Faktor 2. Das Produkt F = m · a ergibt die Summe der relativen Unsicherheiten, die Differenz die Summe der absoluten. Bei der kinetischen Energie wird der Beitrag der Geschwindigkeit verdoppelt. Ein Produkt der relativen Unsicherheiten wäre viel zu klein und gehört zu keiner dieser Regeln.',
    fachwissen: FW_FE.regel,
  }),
  nl({
    key: 'fe-nl-relative-unsicherheit',
    q: 'Die Strecke s wird jeweils mit einer absoluten Unsicherheit von 1 mm gemessen. Ordne jeder Messstrecke ihre relative Unsicherheit zu (Zahlengerade in Prozent).',
    min: 0,
    max: 0.5,
    step: 0.05,
    labelEvery: 10,
    snap: 0.05,
    items: [
      { id: 'a', label: '0,25 m', value: 0.4 },
      { id: 'b', label: '0,50 m', value: 0.2 },
      { id: 'c', label: '1,00 m', value: 0.1 },
    ],
    solution: '0,25 m: 0,4 %; 0,50 m: 0,2 %; 1,00 m: 0,1 %',
    explanation:
      'Die relative Unsicherheit ist 1 mm geteilt durch die Strecke: 1 mm / 250 mm = 0,4 %, 1 mm / 500 mm = 0,2 % und 1 mm / 1000 mm = 0,1 %. Bei gleicher absoluter Unsicherheit wird die relative Unsicherheit halbiert, wenn die Strecke verdoppelt wird.',
    fachwissen: FW_FE.relativ,
    instruction: 'Ziehe jede Strecke auf ihre relative Unsicherheit:',
  }),
  cause({
    key: 'fe-cause-massnahmen',
    q: 'Du willst die Unsicherheit der Beschleunigung a = 2 · s / t² verringern. Ordne jeder Maßnahme ihre Wirkung zu.',
    pairs: [
      [
        'Die Zeit wird mit einer Lichtschranke statt mit der Handstoppuhr gemessen (Δt: 0,2 s statt 0,002 s).',
        'Der Beitrag der Zeit sinkt auf ein Hundertstel und wird vernachlässigbar.',
      ],
      [
        'Die Messstrecke wird bei gleicher Unsicherheit des Maßbands verdoppelt.',
        'Die relative Unsicherheit der Strecke halbiert sich.',
      ],
      [
        'Die Zeit wird 25-mal gemessen und gemittelt.',
        'Die zufällige Unsicherheit der Zeit sinkt auf ein Fünftel, eine feste Verschiebung bleibt.',
      ],
    ],
    extra: 'Die systematische Verschiebung der Zeitmessung verschwindet.',
    leftTitle: 'Maßnahme',
    rightTitle: 'Wirkung',
    explanation:
      'Eine Verkleinerung von Δt um den Faktor 100 verkleinert auch den doppelt gewichteten Zeitbeitrag um 100. Der absolute Fehler des Maßbands bleibt gleich, die Strecke ist doppelt so groß, die relative Unsicherheit also halb so groß. Mittelung über n = 25 Messungen verkleinert die zufällige Unsicherheit um den Faktor √25 = 5, aber nicht eine feste Verschiebung.',
    fachwissen: FW_FE.massnahmen,
  }),
  mc({
    key: 'fe-mc-verzoegerung-eliminieren',
    q: 'Die Start-Lichtschranke löst um einen unbekannten, aber stets gleichen Betrag δ verzögert aus, sodass jede gemessene Fahrzeit um δ zu groß ist. Wie lässt sich δ bei der Auswertung eliminieren?',
    correct:
      'Dieselbe Bewegung auf zwei verschieden langen Strecken messen und nur die Zeitdifferenz auswerten, in der sich δ aufhebt.',
    wrong: [
      'Sehr viele Läufe mitteln, denn bei genügend vielen Messungen verschwindet auch eine stets gleiche Verzögerung.',
      'Eine möglichst lange Strecke wählen, denn dann wird die Verzögerung kleiner und verschwindet im Grenzfall ganz.',
      'Die Hängemasse verdoppeln, denn bei kürzerer Fahrzeit wirkt sich eine Verzögerung nicht mehr auf a aus.',
    ],
    explanation:
      'Eine bei jedem Lauf gleiche Verzögerung ist ein systematischer Fehler; Mitteln verkleinert nur die Streuung. Eine lange Strecke verkleinert zwar den relativen Anteil von δ, beseitigt ihn aber nicht, und eine kürzere Fahrzeit macht ihn größer. Misst man dagegen auf zwei Strecken die Zeiten t₁ = T₁ + δ und t₂ = T₂ + δ, so ist t₂ − t₁ = T₂ − T₁: Mit δ = 0,03 s und wahren Zeiten 1,00 s und 2,00 s ergeben sich 1,03 s und 2,03 s, die Differenz bleibt 1,00 s.',
    fachwissen: FW_FE.systematisch,
  }),
)

// ─── 5) Modell und Messung vergleichen ───────────────────────────────────────

const FW_MO = {
  haenger: fw(
    'Im reibungsfreien Modell beschleunigt die Gewichtskraft des Hängegewichts die gesamte gekoppelte Masse: a = m · g / (M + m). Kommt eine konstante Reibungskraft hinzu, wird sie von der ziehenden Kraft abgezogen, bevor man durch die Gesamtmasse teilt.',
  ),
  abweichung: fw(
    'Die relative Abweichung zwischen Modellwert und Messwert bezieht man auf den Modellwert: (a_Modell − a_Messung) / a_Modell. Sie sagt, wie groß der Effekt ist, den das Modell vernachlässigt.',
  ),
  schief: fw(
    'Auf der schiefen Ebene wirkt die Hangabtriebskomponente m · g · sin α, die Reibung wirkt mit μ · m · g · cos α entgegen. Aus a = g · (sin α − μ · cos α) lässt sich μ berechnen, wenn a gemessen ist.',
  ),
  exp: fw(
    'Wirkt eine Reibungskraft F = −k · v, so gilt m · dv/dt = −k · v, und die Lösung ist v(t) = v₀ · e^(−t/τ) mit τ = m / k. Aus zwei Messwerten bestimmt man τ, indem man die Gleichung logarithmiert.',
  ),
  ln: fw(
    'Logarithmieren verwandelt Produkte in Summen und Potenzen in Vielfache. Die Gestalt von v(t) beim Ausrollen hängt davon ab, wie die Reibungskraft von der Geschwindigkeit abhängt.',
  ),
  ausrollen: fw(
    'Bei konstanter Reibungskraft F_R = μ · m · g verzögert der Wagen gleichmäßig mit a = μ · g. Für eine gleichmäßig verzögerte Bewegung bis zum Stillstand gilt v₀² = 2 · a · s.',
  ),
  vt: fw(
    'Im v-t-Diagramm einer gleichmäßig beschleunigten Bewegung aus der Ruhe ist die Steigung der Geraden die Beschleunigung. Die Differenz zweier Geraden zeigt, wie sich die Abweichung zwischen Modell und Messung mit der Zeit entwickelt.',
  ),
  relativ: fw(
    'Eine konstante absolute Abweichung wirkt sich bei großen Modellwerten relativ weniger aus als bei kleinen. Man vergleicht deshalb Modell und Messung sowohl absolut als auch relativ.',
  ),
  deutung: fw(
    'Eine Abweichung zwischen Modell und Messung lässt sich nach ihrem Verlauf deuten: konstant, wachsend oder ohne Trend. Jeder Verlauf spricht für eine andere physikalische Ursache.',
  ),
  kritik: fw(
    'Modell und Messung liefern jeweils einen Wert mit einer Unsicherheit. Wie man eine Abweichung deutet, hängt davon ab, ob sie zufällig oder systematisch ist und in welche Richtung sie zeigt.',
  ),
  rangfolge: fw(
    'Jede zusätzliche Annahme verändert die vorhergesagte Beschleunigung: Reibungskräfte verringern sie, zusätzliche bewegte Massen ebenfalls. Man vergleicht, indem man jede Annahme in den Ansatz F = m_ges · a einsetzt.',
  ),
  annahme: fw(
    'Für ein gekoppeltes System gilt F_res = m_ges · a. Die Modellannahmen unterscheiden sich darin, welche Kräfte und welche Massen in diese Gleichung eingehen.',
  ),
  bestaetigung: fw(
    'Ein Modell gilt im Rahmen der Messung als bestätigt, wenn sich Modellwert und Messwert innerhalb ihrer Unsicherheiten decken. Die Unsicherheitsbereiche werden verglichen, nicht nur die Zahlenwerte.',
  ),
  energie: fw(
    'Die mechanische Energie eines Systems bleibt nur ohne Reibung erhalten. Mit Reibung ist die Abnahme der Lageenergie gleich dem Zuwachs der kinetischen Energie aller bewegten Körper plus der Reibungsarbeit F_R · s.',
  ),
  rolle: fw(
    'Eine Umlenkrolle wird beim Anfahren selbst beschleunigt und wirkt deshalb wie eine zusätzliche bewegte Masse. Ihre Trägheit lässt sich über die gemessene Beschleunigung abschätzen.',
  ),
} as const

const modell: Topic['generate'] = mixedVariants(
  val({
    key: 'mo-reibkraft-aus-abweichung',
    q: 'Auf einer waagerechten Luftkissenbahn zieht ein Hängegewicht (m = 40,0 g) über eine reibungsfreie Rolle einen Gleiter (M = 350 g). Das reibungsfreie Modell liefert a = m · g / (M + m). Gemessen wird a = 0,96 m/s². Welche konstante Reibungskraft erklärt die Abweichung? Rechne mit g = 9,81 m/s² und gib die Kraft in mN an.',
    value: 18,
    unit: 'mN',
    eps: 0.3,
    explanation:
      'Mit Reibung gilt m · g − F_R = (M + m) · a. Es ist m · g = 0,0400 kg · 9,81 m/s² = 0,3924 N und (M + m) · a = 0,390 kg · 0,96 m/s² = 0,3744 N. Daraus folgt F_R = 0,3924 N − 0,3744 N = 0,0180 N = 18 mN. Das reibungsfreie Modell hätte a = 1,006 m/s² vorhergesagt.',
    fachwissen: FW_MO.haenger,
  }),
  val({
    key: 'mo-relative-abweichung',
    q: 'Im Aufbau mit dem Gleiter (350 g) und dem Hängegewicht (40,0 g) liefert das reibungsfreie Modell a_Modell = m · g / (M + m). Gemessen wurde a = 0,96 m/s² (g = 9,81 m/s²). Berechne die relative Abweichung (a_Modell − a_Messung) / a_Modell in Prozent.',
    value: 4.59,
    unit: '%',
    eps: 0.05,
    explanation:
      'Das Modell liefert a_Modell = 0,3924 N / 0,390 kg ≈ 1,006 m/s². Die Abweichung ist 1,006 m/s² − 0,96 m/s² ≈ 0,046 m/s². Bezogen auf den Modellwert ergibt das 0,046 / 1,006 ≈ 4,59 %. Die Messung bleibt also unter dem Modell, wie es bei zusätzlicher Reibung zu erwarten ist.',
    fachwissen: FW_MO.abweichung,
  }),
  val({
    key: 'mo-reibzahl-schiefe-ebene',
    q: 'Ein Wagen rollt auf einer um α = 10,0° geneigten Bahn aus der Ruhe abwärts. Das reibungsfreie Modell liefert a = g · sin α. Gemessen wird a = 1,51 m/s². Wie groß ist die Reibungszahl μ, wenn die Reibung nach a = g · (sin α − μ · cos α) wirkt? Rechne mit g = 9,81 m/s², sin 10,0° = 0,1736 und cos 10,0° = 0,9848.',
    value: 0.02,
    unit: '',
    eps: 0.001,
    explanation:
      'Das reibungsfreie Modell liefert a = 9,81 m/s² · 0,1736 ≈ 1,703 m/s². Aus a = g · sin α − μ · g · cos α folgt μ = (g · sin α − a) / (g · cos α) = (1,703 − 1,51) m/s² / (9,81 m/s² · 0,9848) = 0,193 / 9,661 ≈ 0,020. Die Reibung vermindert die Beschleunigung um etwa 11 %.',
    fachwissen: FW_MO.schief,
  }),
  val({
    key: 'mo-zeitkonstante-exponentiell',
    q: 'Ein Gleiter rollt auf einer Luftkissenbahn mit absichtlich erhöhter Luftreibung aus. Das Modell „Reibungskraft proportional zur Geschwindigkeit“ liefert v(t) = v₀ · e^(−t/τ). Gemessen werden v₀ = 0,80 m/s und nach t = 10 s noch v = 0,60 m/s. Wie groß ist die Zeitkonstante τ? Gib sie in s an.',
    value: 34.8,
    unit: 's',
    eps: 0.4,
    explanation:
      'Aus v = v₀ · e^(−t/τ) folgt v / v₀ = e^(−t/τ) und nach Logarithmieren ln(v / v₀) = −t / τ. Damit ist τ = −t / ln(v / v₀) = −10 s / ln(0,60 / 0,80) = −10 s / (−0,2877) ≈ 34,8 s. In dieser Zeit sinkt die Geschwindigkeit auf den e-ten Teil, nach 34,8 s wäre v ≈ 0,29 m/s.',
    fachwissen: FW_MO.exp,
  }),
  mc({
    key: 'mo-mc-ln-diagramm',
    q: 'Zwei Modelle für das Ausrollen eines Gleiters: (A) konstante Reibungskraft, (B) Reibungskraft proportional zur Geschwindigkeit. Im Experiment liegen die Messpunkte in einem ln v-t-Diagramm (ln v senkrecht, t waagerecht) auf einer Geraden. Welches Modell wird gestützt?',
    correct:
      'Modell B: Aus v = v₀·e^(−t/τ) folgt ln v = ln v₀ − t/τ, also eine Gerade mit der Steigung −1/τ.',
    wrong: [
      'Modell A: Bei konstanter Reibungskraft ist ln v über t linear, denn die Verzögerung ist konstant.',
      'Beide Modelle gleichermaßen, denn jede fallende Funktion wird im ln-Diagramm zur Geraden.',
      'Keines der beiden, denn ein ln-Diagramm eignet sich nur für Wachstumsvorgänge, nicht für Abnahme.',
    ],
    explanation:
      'Bei konstanter Reibungskraft nimmt v linear mit t ab: v = v₀ − a · t. Im ln v-t-Diagramm wäre das eine gekrümmte Kurve. Nur die Abnahme proportional zu v führt auf eine Exponentialfunktion, deren Logarithmus linear in t ist. Das ln-Diagramm funktioniert auch für Abnahme, die Steigung ist dann negativ.',
    fachwissen: FW_MO.ln,
  }),
  val({
    key: 'mo-ausrollen-reibzahl',
    q: 'Ein Wagen rollt auf waagerechter Bahn mit v₀ = 0,90 m/s an und bleibt nach 2,40 m stehen. Das reibungsfreie Modell sagt eine unendlich lange Fahrt voraus. Nimm eine konstante Rollreibungskraft F_R = μ · m · g an und bestimme μ (g = 9,81 m/s²).',
    value: 0.0172,
    unit: '',
    eps: 0.0003,
    explanation:
      'Die konstante Verzögerung folgt aus v₀² = 2 · a · s: a = (0,90 m/s)² / (2 · 2,40 m) = 0,81 / 4,80 m/s² ≈ 0,169 m/s². Die Reibungskraft F_R = μ · m · g erzeugt a = μ · g, also μ = a / g = 0,169 / 9,81 ≈ 0,0172. Die Masse des Wagens kürzt sich heraus.',
    fachwissen: FW_MO.ausrollen,
  }),
  drawSeg({
    key: 'mo-draw-vt-modell-messung',
    q: 'Ein Gleiter wird aus der Ruhe von einem Hängegewicht gezogen. Das reibungsfreie Modell sagt a = 1,0 m/s² voraus, gemessen wurde a = 0,8 m/s² (konstant). Zeichne in ein v-t-Diagramm (t in s waagerecht, v in m/s senkrecht) beide Geraden für 0 ≤ t ≤ 5 s als Strecken vom Ursprung aus.',
    xMax: 5,
    yMax: 5,
    segments: [
      [
        [0, 0],
        [5, 5],
      ],
      [
        [0, 0],
        [5, 4],
      ],
    ],
    solution: 'Modell: (0|0) nach (5|5); Messung: (0|0) nach (5|4)',
    explanation:
      'Das Modell liefert v = 1,0 m/s² · t, nach 5 s also 5 m/s: Strecke von (0|0) nach (5|5). Die Messung liefert v = 0,8 m/s² · t, nach 5 s also 4 m/s: Strecke von (0|0) nach (5|4). Der Abstand der Geraden wächst linear mit t und beträgt nach 5 s 1,0 m/s, das sind 20 % des Modellwerts.',
    fachwissen: FW_MO.vt,
    instruction: 'Zeichne zwei Strecken, jeweils vom Ursprung bis t = 5 s:',
  }),
  bars({
    key: 'mo-balken-relative-abweichung',
    q: 'Ein Gleiter wird mit verschiedenen Hängemassen bei gleicher Gesamtmasse beschleunigt. Das reibungsfreie Modell liefert die Beschleunigungen 1,0; 2,0; 4,0 und 5,0 m/s², gemessen wurden 0,90; 1,90; 3,90 und 4,90 m/s². Zeichne ein Säulendiagramm der relativen Abweichung (Modell − Messung) / Modell in Prozent.',
    categories: ['a = 1,0', 'a = 2,0', 'a = 4,0', 'a = 5,0'],
    data: [10, 5, 2.5, 2],
    yMax: 10,
    step: 0.5,
    yLabel: 'Abweichung in %',
    explanation:
      'Die absolute Abweichung beträgt immer 0,10 m/s². Bezogen auf die Modellwerte ergeben sich 0,10 / 1,0 = 10 %, 0,10 / 2,0 = 5 %, 0,10 / 4,0 = 2,5 % und 0,10 / 5,0 = 2 %. Eine konstante absolute Abweichung bei wechselnder ziehender Kraft spricht für eine konstante Reibungskraft, die bei kleinen Beschleunigungen relativ stärker ins Gewicht fällt.',
    fachwissen: FW_MO.relativ,
  }),
  cause({
    key: 'mo-cause-abweichung-deutung',
    q: 'Bei einem Gleiterversuch mit konstanter Gesamtmasse vergleichst du das reibungsfreie Modell mit der Messung. Ordne jeder Beobachtung die naheliegende Deutung zu.',
    pairs: [
      [
        'Die Messwerte liegen für alle Hängemassen um etwa 0,10 m/s² unter dem Modell.',
        'Eine konstante Reibungskraft wirkt zusätzlich.',
      ],
      [
        'Die Abweichung wächst mit der Geschwindigkeit des Gleiters.',
        'Die Reibung hängt von v ab, etwa Luftwiderstand oder Dämpfung.',
      ],
      [
        'Die Messwerte streuen ohne erkennbaren Trend um das Modell.',
        'Das Modell passt, die Abweichungen sind zufällig.',
      ],
    ],
    extra: 'Das Modell ist grundsätzlich falsch und muss verworfen werden.',
    leftTitle: 'Beobachtung',
    rightTitle: 'Deutung',
    explanation:
      'Bei konstanter Gesamtmasse entspricht eine feste Verminderung von a einer festen Reibungskraft F_R = (M + m) · 0,10 m/s². Wächst die Abweichung mit v, ist die Reibung geschwindigkeitsabhängig. Streuen die Werte nur zufällig, gibt es keinen Hinweis auf vernachlässigte Effekte. Ein Modell verwirft man nicht schon wegen einer Abweichung, sondern verfeinert es, wenn die Abweichung systematisch ist.',
    fachwissen: FW_MO.deutung,
  }),
  multi({
    key: 'mo-multi-modellkritik',
    q: 'Welche Aussagen zum Vergleich von Modell und Messung beim Gleiterversuch sind richtig?',
    correct: [
      'Modell und Messung stimmen überein, wenn ihre Abweichung innerhalb der Messunsicherheit liegt.',
      'Eine Abweichung stets in dieselbe Richtung deutet auf einen im Modell vernachlässigten Effekt hin.',
      'Das reibungsfreie Modell liefert hier eine obere Schranke für die Beschleunigung.',
    ],
    wrong: [
      'Weicht die Messung vom Modell ab, ist die Messung fehlerhaft und wird wiederholt, bis sie passt.',
      'Je mehr Parameter ein Modell hat, desto besser ist es, weil es sich beliebigen Daten anpassen lässt.',
    ],
    explanation:
      'Messung und Modell werden mit ihren Unsicherheiten verglichen. Eine systematische Abweichung zeigt, dass das Modell etwas vernachlässigt, etwa die Reibung; diese kann die Beschleunigung nur verkleinern, deshalb ist der reibungsfreie Wert eine obere Schranke. Messungen wiederholt man nicht, bis sie zum Modell passen, und ein Modell mit vielen frei wählbaren Parametern erklärt zwar vieles, sagt aber wenig voraus.',
    fachwissen: FW_MO.kritik,
  }),
  sort({
    key: 'mo-sort-vorhergesagtes-a',
    q: 'Ein Hängegewicht (50 g) zieht über eine Rolle einen Gleiter (300 g) auf waagerechter Bahn. Ordne die vier Modellannahmen nach der vorhergesagten Beschleunigung, beginne mit der größten (g = 9,81 m/s²).',
    labels: [
      'Reibungsfrei, Rolle masselos',
      'Konstante Reibungskraft 0,020 N',
      'Reibungsfrei, die Rolle wirkt wie eine zusätzliche bewegte Masse von 30 g',
      'Konstante Reibungskraft 0,060 N',
    ],
    explanation:
      'Die ziehende Kraft ist m · g = 0,0500 kg · 9,81 m/s² = 0,4905 N, die Masse M + m = 0,350 kg. Reibungsfrei: a ≈ 1,401 m/s². Mit 0,020 N Reibung: (0,4905 − 0,020) N / 0,350 kg ≈ 1,344 m/s². Mit der Rolle (Masse 0,380 kg): 0,4905 N / 0,380 kg ≈ 1,291 m/s². Mit 0,060 N Reibung: (0,4905 − 0,060) N / 0,350 kg ≈ 1,230 m/s².',
    fachwissen: FW_MO.rangfolge,
  }),
  pairs({
    key: 'mo-pairs-modellannahme',
    q: 'Ordne jeder Modellannahme die Gleichung für die Beschleunigung des Gleiters (Masse M) mit Hängemasse m zu.',
    pairs: [
      ['Reibungsfrei, Faden und Rolle masselos', 'a = m · g / (M + m)'],
      ['Konstante Reibungskraft F_R am Gleiter', 'a = (m · g − F_R) / (M + m)'],
      ['Die Rolle wirkt wie eine zusätzliche bewegte Masse m_R', 'a = m · g / (M + m + m_R)'],
      [
        'Die Bahn ist in Fahrtrichtung um den Winkel α geneigt',
        'a = (m · g + M · g · sin α) / (M + m)',
      ],
    ],
    extra: 'a = m · g / M',
    explanation:
      'Reibung ist eine Kraft gegen die Bewegung und steht im Zähler mit negativem Vorzeichen. Die Rolle vergrößert die träge Masse im Nenner. Eine Neigung in Fahrtrichtung liefert die Hangabtriebskraft M · g · sin α zusätzlich zur ziehenden Kraft. Die Gleichung a = m · g / M vernachlässigt dagegen die bewegte Hängemasse und gehört zu keiner dieser Annahmen.',
    fachwissen: FW_MO.annahme,
  }),
  mc({
    key: 'mo-mc-modell-bestaetigt',
    q: 'Das Modell sagt a = 1,01 m/s² mit einer Unsicherheit von ±0,02 m/s² voraus, die Messung ergibt a = 0,96 m/s² mit ±0,02 m/s². Kann das Modell damit im Rahmen der Messung als bestätigt gelten?',
    correct:
      'Nein: Die Bereiche 0,99 bis 1,03 und 0,94 bis 0,98 m/s² überlappen nicht.',
    wrong: [
      'Ja, denn die Abweichung beträgt nur etwa 5 %, und das ist für einen Schulversuch grundsätzlich ausreichend.',
      'Ja, denn die beiden Unsicherheitsbereiche liegen so dicht beieinander, dass sie praktisch übereinstimmen.',
      'Nein, denn eine Messung muss auf alle angegebenen Stellen genau mit dem Modellwert übereinstimmen.',
    ],
    explanation:
      'Modell und Messung stimmen im Rahmen der Unsicherheiten überein, wenn sich die Bereiche überlappen, das heißt, wenn der Betrag der Differenz höchstens die Summe der Unsicherheiten beträgt. Hier ist die Differenz 0,05 m/s², die Summe nur 0,04 m/s². Die Abweichung ist also nicht allein durch Messunsicherheit erklärbar; es liegt nahe, eine Reibungskraft im Modell zu ergänzen.',
    fachwissen: FW_MO.bestaetigung,
  }),
  val({
    key: 'mo-energiebilanz-reibung',
    q: 'Ein Gleiter (400 g) wird auf waagerechter Bahn aus der Ruhe von einem Hängegewicht (60,0 g) über eine reibungsfreie, masselose Rolle gezogen. Nach genau 0,800 m Fahrstrecke misst eine Lichtschranke 1,40 m/s. Das reibungsfreie Modell sagt eine größere Geschwindigkeit voraus. Welche konstante Reibungskraft folgt aus der Energiebilanz? Rechne mit g = 9,81 m/s² und gib sie in mN an.',
    value: 25.1,
    unit: 'mN',
    eps: 0.3,
    explanation:
      'Die Lageenergie des Hängegewichts nimmt um m · g · s = 0,0600 kg · 9,81 m/s² · 0,800 m ≈ 0,4709 J ab. Die kinetische Energie der gesamten Masse ist ½ · (M + m) · v² = ½ · 0,460 kg · (1,40 m/s)² = 0,4508 J. Die Differenz von etwa 0,0201 J ist die Reibungsarbeit F_R · s, also F_R ≈ 0,0201 J / 0,800 m ≈ 25,1 mN. Das reibungsfreie Modell hätte v = √(2 · 0,4709 / 0,460) ≈ 1,43 m/s vorhergesagt.',
    fachwissen: FW_MO.energie,
  }),
  val({
    key: 'mo-rollenmasse',
    q: 'Ein Gleiter (500 g) wird von einem Hängegewicht (50,0 g) über eine Rolle gezogen. Das Modell mit masseloser Rolle liefert einen zu großen Wert. Gemessen wird a = 0,85 m/s². Reibungsfrei gerechnet, wirkt die Rolle wie eine zusätzliche bewegte Masse m_R. Wie groß ist m_R in g? Rechne mit g = 9,81 m/s².',
    value: 27.1,
    unit: 'g',
    eps: 0.4,
    explanation:
      'Mit der zusätzlichen Masse gilt m · g = (M + m + m_R) · a. Es ist m · g = 0,0500 kg · 9,81 m/s² = 0,4905 N, also M + m + m_R = 0,4905 N / 0,85 m/s² ≈ 0,5771 kg. Mit M + m = 0,550 kg folgt m_R ≈ 0,0271 kg = 27,1 g. Das masselose Modell hätte a = 0,4905 / 0,550 ≈ 0,892 m/s² vorhergesagt.',
    fachwissen: FW_MO.rolle,
  }),
)

// ─── 6) Bewegung fotografisch auswerten: Stroboskop und Videoanalyse ──────────

const FW_FO = {
  strobo: fw(
    'Zwischen zwei Blitzen eines Stroboskops vergeht die Zeit Δt = 1 / f. Bei konstanter Beschleunigung ändert sich der Abstand aufeinanderfolgender Bilder von Intervall zu Intervall um denselben Betrag a · Δt².',
  ),
  zentral: fw(
    'Die mittlere Geschwindigkeit zwischen zwei Bildern gehört zur Mitte des Zeitintervalls. Für die Geschwindigkeit im Augenblick eines Bildes nutzt man den Ortsunterschied der beiden Nachbarbilder und die doppelte Intervalldauer.',
  ),
  pixel: fw(
    'Bei der Videoanalyse rechnet man Pixel mit einem Maßstab in Meter um: Eine bekannte Länge im Bild liefert den Umrechnungsfaktor. Die Zeit zwischen zwei Bildern ist der Kehrwert der Bildrate.',
  ),
  fall: fw(
    'Bei konstanter Beschleunigung ist die zweite Differenz der Orte aufeinanderfolgender Bilder gleich a · Δt². Mittelt man mehrere zweite Differenzen, verringert man den Einfluss einzelner Ablesefehler.',
  ),
  punkte: fw(
    'Aus den Abständen aufeinanderfolgender Bilder erhält man die Orte, indem man vom ersten Bild an aufsummiert. Das Bild mit der Nummer n gehört zur Zeit t = n · Δt.',
  ),
  ablauf: fw(
    'Eine Videoanalyse liefert Orte und Zeiten aus einzelnen Bildern. Jeder Schritt setzt voraus, dass das Ergebnis des vorigen schon vorliegt, und manche Entscheidungen lassen sich nach dem Filmen nicht mehr nachholen.',
  ),
  nl: fw(
    'Die mittlere Geschwindigkeit zwischen zwei Bildern ist der Bildabstand geteilt durch die Zeit zwischen zwei Blitzen. Die Blitzfrequenz legt diese Zeit als Kehrwert fest.',
  ),
  abstaende: fw(
    'Wächst der Abstand aufeinanderfolgender Bilder, bewegt sich der Körper schneller. Aus der Art des Wachstums, gleichbleibend oder nicht, erkennt man, welche Art von Bewegung vorliegt.',
  ),
  geschw: fw(
    'Die Geschwindigkeit eines Körpers kann sich im Lauf der Zeit auf verschiedene Weise ändern. Aus drei Messpunkten erkennt man, welche Art der Bewegung vorliegt, wenn man sie in einem Diagramm vergleicht.',
  ),
  fehler: fw(
    'Jeder Aufnahmefehler wirkt auf eine bestimmte Größe: auf den Abbildungsmaßstab, auf die Zeit zwischen den Bildern oder auf die Schärfe der Ortsbestimmung. Man ordnet jedem Problem die betroffene Größe zu und schließt auf die Richtung der Abweichung.',
  ),
  massnahmen: fw(
    'Gute Videoanalyse verringert systematische Fehler durch den Aufbau und zufällige Fehler durch sorgfältiges, einheitliches Markieren. Welche Maßnahme wirkt, hängt von der Fehlerart ab.',
  ),
  auswertung: fw(
    'Aus der Tabelle der Orte und Zeiten erhält man Geschwindigkeiten über Differenzen und Beschleunigungen über zweite Differenzen. Jede Formel verknüpft eine bestimmte Zahl benachbarter Bilder.',
  ),
  parallaxe: fw(
    'Der Abbildungsmaßstab einer Kamera hängt vom Abstand des Objekts ab. Pixel werden mit einem Maßstab in Meter umgerechnet, der aus einer bekannten Länge im Bild bestimmt wird.',
  ),
  belichtung: fw(
    'Bewegt sich ein Körper während der Belichtungszeit, wird sein Bild entlang der Bewegungsrichtung verschmiert. Die Verschmierung ist das Produkt aus Geschwindigkeit und Belichtungszeit.',
  ),
} as const

const foto: Topic['generate'] = mixedVariants(
  val({
    key: 'fo-a-aus-bildabstaenden',
    q: 'Eine Stroboskopaufnahme zeigt einen Gleiter, der von links nach rechts gleichmäßig beschleunigt wird. Das Stroboskop blitzt mit f = 5,0 Hz. Die Abstände aufeinanderfolgender Bilder betragen 4,0 cm; 6,0 cm; 8,0 cm und 10,0 cm. Berechne die Beschleunigung des Gleiters in m/s².',
    value: 0.5,
    unit: 'm/s²',
    eps: 0.005,
    explanation:
      'Zwischen zwei Blitzen liegt Δt = 1 / 5,0 Hz = 0,20 s. Der Abstand wächst von Intervall zu Intervall um 2,0 cm = 0,020 m. Es gilt a = Δ(Δs) / Δt² = 0,020 m / (0,20 s)² = 0,50 m/s². Die Abstände allein, ohne ihre Zunahme, würden nur eine Geschwindigkeit liefern.',
    fachwissen: FW_FO.strobo,
  }),
  val({
    key: 'fo-v-im-bild',
    q: 'Derselbe Gleiter (Blitzfrequenz 5,0 Hz) wird in fünf Bildern festgehalten; die Abstände aufeinanderfolgender Bilder betragen 4,0 cm; 6,0 cm; 8,0 cm und 10,0 cm. Bestimme seine Geschwindigkeit im Augenblick des dritten Bildes. Gib sie in m/s an.',
    value: 0.35,
    unit: 'm/s',
    eps: 0.004,
    explanation:
      'Die Orte der Bilder sind 0 cm, 4 cm, 10 cm, 18 cm und 28 cm. Für das dritte Bild nutzt man die Nachbarbilder: v = (x₄ − x₂) / (2 · Δt) = (18 − 4) cm / 0,40 s = 35 cm/s = 0,35 m/s. Das ist der Mittelwert der Intervallgeschwindigkeiten 30 cm/s und 40 cm/s links und rechts des dritten Bildes.',
    fachwissen: FW_FO.zentral,
  }),
  val({
    key: 'fo-video-pixel',
    q: 'Ein Video mit 25 Bildern pro Sekunde zeigt einen Wagen der Länge 0,200 m, der im Bild 100 Pixel lang ist. Zwischen zwei aufeinanderfolgenden Bildern verschiebt sich der Wagen um 14 Pixel. Mit welcher Geschwindigkeit fährt er? Gib sie in m/s an.',
    value: 0.7,
    unit: 'm/s',
    eps: 0.007,
    explanation:
      'Der Maßstab ist 0,200 m / 100 Pixel = 0,0020 m pro Pixel. Die Verschiebung beträgt 14 · 0,0020 m = 0,028 m. Die Zeit zwischen zwei Bildern ist 1 / 25 s = 0,040 s. Damit gilt v = 0,028 m / 0,040 s = 0,70 m/s.',
    fachwissen: FW_FO.pixel,
  }),
  val({
    key: 'fo-g-aus-video',
    q: 'Ein Video (Zeit zwischen zwei Bildern Δt = 0,040 s) zeigt eine fallende Kugel. Aus den Einzelbildern ergeben sich die Orte in mm, vom ersten Bild an gerechnet: 0; 8; 31; 71; 126. Bestimme g aus dem Mittelwert der zweiten Differenzen der Orte. Gib g in m/s² an.',
    value: 9.79,
    unit: 'm/s²',
    eps: 0.1,
    explanation:
      'Die Differenzen aufeinanderfolgender Orte sind 8, 23, 40 und 55 mm. Die zweiten Differenzen sind 15, 17 und 15 mm mit dem Mittelwert 15,67 mm. Aus Δ(Δx) = g · Δt² folgt g = 0,01567 m / (0,040 s)² ≈ 9,79 m/s². Die Abweichung vom Tabellenwert 9,81 m/s² liegt im Bereich der Ablesegenauigkeit von etwa 1 mm.',
    fachwissen: FW_FO.fall,
  }),
  drawPoints({
    key: 'fo-draw-orte',
    q: 'Eine Stroboskopaufnahme zeigt einen Gleiter, der aus der Ruhe beschleunigt wird. Die Abstände aufeinanderfolgender Bilder betragen 1 cm; 3 cm; 5 cm und 7 cm; das erste Bild liegt bei x = 0 cm. Trage in das Diagramm den Ort x des Gleiters (in cm, senkrecht) über der Bildnummer n von 0 bis 4 (waagerecht) ein.',
    xMax: 5,
    yMax: 16,
    cell: 24,
    points: [
      [0, 0],
      [1, 1],
      [2, 4],
      [3, 9],
      [4, 16],
    ],
    solution: 'Punkte (0|0), (1|1), (2|4), (3|9), (4|16)',
    explanation:
      'Die Orte folgen aus dem Aufsummieren der Abstände: 0 cm, 1 cm, 4 cm, 9 cm und 16 cm. Es gilt x = n² cm, die Punkte liegen auf einer Parabel. Dass die Abstände um jeweils 2 cm zunehmen, ist das Kennzeichen einer konstanten Beschleunigung aus der Ruhe.',
    fachwissen: FW_FO.punkte,
    instruction: 'Setze mit dem Punktwerkzeug die fünf Punkte:',
  }),
  sort({
    key: 'fo-sort-videoanalyse',
    q: 'Du willst die Bewegung eines Wagens mit einer Videokamera auswerten. Bringe die Schritte in eine sinnvolle Reihenfolge.',
    labels: [
      'Den Aufbau festlegen: Kamera starr auf einem Stativ, Blick senkrecht zur Bewegungsebene',
      'Einen Maßstab in die Bewegungsebene legen und im Kamerabild kontrollieren',
      'Die Bewegung mit bekannter Bildrate filmen',
      'Das Video Bild für Bild auswerten und den Ort des Wagens markieren',
      'Die Orte in Meter umrechnen und Geschwindigkeit und Beschleunigung aus der Tabelle berechnen',
    ],
    explanation:
      'Erst muss feststehen, wo die Kamera steht, dann lässt sich der Maßstab in der Bewegungsebene kontrollieren. Danach wird gefilmt, und erst im Video werden die Orte markiert. Die Umrechnung in Meter und die Berechnung von v und a brauchen die markierten Orte, den Maßstab und die Bildrate.',
    fachwissen: FW_FO.ablauf,
  }),
  nl({
    key: 'fo-nl-bildabstand-geschwindigkeit',
    q: 'Ein Stroboskop blitzt mit 10 Hz. Ordne den Abständen aufeinanderfolgender Bilder die mittlere Geschwindigkeit des Körpers im jeweiligen Intervall zu (Zahlengerade in m/s).',
    min: 0,
    max: 1,
    step: 0.1,
    labelEvery: 5,
    snap: 0.1,
    items: [
      { id: 'a', label: '2,0 cm', value: 0.2 },
      { id: 'b', label: '7,0 cm', value: 0.7 },
      { id: 'c', label: '9,0 cm', value: 0.9 },
    ],
    solution: '2,0 cm: 0,2 m/s; 7,0 cm: 0,7 m/s; 9,0 cm: 0,9 m/s',
    explanation:
      'Bei 10 Hz liegen 0,10 s zwischen zwei Blitzen. Daraus folgt v = Δs / Δt: 0,020 m / 0,10 s = 0,2 m/s, 0,070 m / 0,10 s = 0,7 m/s und 0,090 m / 0,10 s = 0,9 m/s. Ein Zentimeter Bildabstand entspricht bei dieser Frequenz 0,1 m/s.',
    fachwissen: FW_FO.nl,
    instruction: 'Ziehe jeden Bildabstand auf die zugehörige Geschwindigkeit:',
  }),
  bars({
    key: 'fo-balken-bildabstaende',
    q: 'Bei einer Stroboskopaufnahme liegen die Bilder eines aus der Ruhe beschleunigten Gleiters bei 0 cm; 2 cm; 8 cm; 18 cm; 32 cm und 50 cm. Zeichne ein Säulendiagramm der Abstände zwischen aufeinanderfolgenden Bildern.',
    categories: ['1 → 2', '2 → 3', '3 → 4', '4 → 5', '5 → 6'],
    data: [2, 6, 10, 14, 18],
    yMax: 20,
    step: 2,
    yLabel: 'Abstand in cm',
    explanation:
      'Die Abstände sind 2 cm, 6 cm, 10 cm, 14 cm und 18 cm. Sie nehmen von Intervall zu Intervall um 4 cm zu. Eine gleichbleibende Zunahme des Bildabstands bedeutet eine konstante Beschleunigung, und zwar a = 4 cm / Δt².',
    fachwissen: FW_FO.abstaende,
  }),
  click({
    key: 'fo-click-v-bild',
    q: 'Bei einer Stroboskopaufnahme eines gleichmäßig beschleunigten Wagens wurden die Geschwindigkeiten in den Bildern 1, 2 und 4 bestimmt; sie sind im Gitter markiert (Bildnummer n waagerecht, Geschwindigkeit v in dm/s senkrecht). Tippe auf den Punkt, der zu Bild 3 gehört.',
    x: 3,
    y: 6,
    xMax: 6,
    yMax: 10,
    markers: [
      { x: 1, y: 2, color: '#1565c0' },
      { x: 2, y: 4, color: '#1565c0' },
      { x: 4, y: 8, color: '#1565c0' },
    ],
    explanation:
      'Bei konstanter Beschleunigung wächst v linear mit der Zeit und damit linear mit der Bildnummer: Von Bild zu Bild kommen 2 dm/s hinzu. Für Bild 3 ergibt sich 6 dm/s = 0,6 m/s. Der Punkt (3|6) liegt auf der Geraden durch die drei markierten Punkte.',
    fachwissen: FW_FO.geschw,
  }),
  cause({
    key: 'fo-cause-aufnahmefehler',
    q: 'Bei einer Videoanalyse treten diese Aufnahmefehler auf. Ordne jedem Fehler seine Folge für die berechnete Geschwindigkeit zu.',
    pairs: [
      [
        'Die Kamera blickt schräg auf die Bewegungsebene.',
        'Die Strecken im Bild erscheinen verkürzt, v wird zu klein berechnet.',
      ],
      [
        'Die Bildrate beträgt 50 statt der angenommenen 25 Bilder pro Sekunde.',
        'Die Zeit zwischen den Bildern ist nur halb so groß wie angenommen, v wird nur halb so groß berechnet.',
      ],
      [
        'Die Belichtungszeit ist lang, das Bild des Wagens ist verschmiert.',
        'Der Ort lässt sich nur ungenau markieren, die Werte streuen.',
      ],
    ],
    extra: 'Der Maßstab wird zu groß abgelesen, v wird zu groß berechnet.',
    leftTitle: 'Aufnahmefehler',
    rightTitle: 'Folge',
    explanation:
      'Bei Schrägsicht werden Strecken in Richtung des Blickwinkels verkürzt abgebildet, die berechneten Wege sind zu klein. Wer für die Zeit zwischen den Bildern 0,040 s statt 0,020 s einsetzt, erhält die halbe Geschwindigkeit. Eine lange Belichtung verschmiert das Bild und macht die Ortsmarkierung unsicher, ohne sie in eine feste Richtung zu verschieben.',
    fachwissen: FW_FO.fehler,
  }),
  multi({
    key: 'fo-multi-massnahmen',
    q: 'Welche Maßnahmen verbessern die Videoanalyse einer Wagenbewegung?',
    correct: [
      'Den Maßstab in die Bewegungsebene des Wagens legen, nicht davor oder dahinter.',
      'Die Kamera auf ein Stativ stellen und senkrecht zur Bewegungsebene ausrichten.',
      'In jedem Bild denselben Punkt des Wagens markieren, etwa seine Mitte.',
    ],
    wrong: [
      'Die Bildrate möglichst klein wählen, damit die Abstände zwischen den Bildern groß und leicht zu messen sind.',
      'Nur das erste und das letzte Bild auswerten, weil die Zwischenbilder nur zufällige Fehler hinzufügen.',
    ],
    explanation:
      'Ein Maßstab außerhalb der Bewegungsebene hat einen anderen Abbildungsmaßstab als der Wagen. Ein Stativ und ein senkrechter Blick vermeiden Verzerrungen. Wird in jedem Bild derselbe Punkt markiert, verschiebt sich die Markierung nicht von Bild zu Bild. Eine kleine Bildrate liefert wenige Messpunkte, und die Auswertung nur zweier Bilder verschenkt die Information der Zwischenbilder und nimmt jede Kontrolle.',
    fachwissen: FW_FO.massnahmen,
  }),
  pairs({
    key: 'fo-pairs-auswertung',
    q: 'Ordne jeder gesuchten Größe die Formel zu, mit der sie aus den Orten x_n der Bilder berechnet wird (Zeit zwischen zwei Bildern Δt).',
    pairs: [
      ['Mittlere Geschwindigkeit zwischen Bild n und n + 1', 'v = (x_(n+1) − x_n) / Δt'],
      ['Geschwindigkeit im Augenblick des Bildes n', 'v = (x_(n+1) − x_(n−1)) / (2 · Δt)'],
      ['Beschleunigung aus drei aufeinanderfolgenden Bildern', 'a = (x_(n+1) − 2 · x_n + x_(n−1)) / Δt²'],
      ['Zeit zwischen Bild 0 und Bild n', 't = n · Δt'],
    ],
    extra: 'a = (x_(n+1) − x_(n−1)) / Δt²',
    explanation:
      'Die Differenz benachbarter Orte durch Δt ergibt die Intervallgeschwindigkeit. Für ein einzelnes Bild nimmt man die beiden Nachbarn und die doppelte Zeit. Die Beschleunigung folgt aus der zweiten Differenz geteilt durch Δt². Die Zeit seit Bild 0 ist n Intervalle lang. Die letzte Formel mischt Nachbarbilder mit dem falschen Zeitnenner.',
    fachwissen: FW_FO.auswertung,
  }),
  mc({
    key: 'fo-mc-massstab-naeher',
    q: 'Beim Filmen eines Wagens liegt der Maßstab (ein Lineal) etwa 10 cm näher an der Kamera als die Bewegungsebene des Wagens. Wie wirkt sich das auf die berechnete Geschwindigkeit aus?',
    correct:
      'Das Lineal erscheint größer als gleich lange Strecken der Wagenebene; die Wagenwege werden zu klein umgerechnet, v ist zu klein.',
    wrong: [
      'Das Lineal erscheint kleiner als gleich lange Strecken der Wagenebene; die Wagenwege werden zu groß umgerechnet, v ist zu groß.',
      'Es ergibt sich kein Unterschied, weil beim Umrechnen nur Verhältnisse zählen und diese nicht von der Entfernung abhängen.',
      'Nur die Richtung der Geschwindigkeit ändert sich, ihr Betrag bleibt richtig.',
    ],
    explanation:
      'Ein Körper wird umso größer abgebildet, je näher er an der Kamera ist. Das Lineal ist näher, also erscheint es größer als eine gleich lange Strecke in der Wagenebene. Teilt man die Pixelverschiebung des Wagens durch den zu großen Pixelmaßstab des Lineals, erhält man eine zu kleine Strecke und damit eine zu kleine Geschwindigkeit.',
    fachwissen: FW_FO.parallaxe,
  }),
  val({
    key: 'fo-belichtung-verschmierung',
    q: 'Ein Gleiter fährt mit 2,0 m/s durch das Bildfeld einer Kamera, die mit der Belichtungszeit 1/250 s arbeitet. Um welche Strecke verschiebt sich der Gleiter während einer Belichtung? Gib sie in mm an.',
    value: 8,
    unit: 'mm',
    eps: 0.08,
    explanation:
      'Die Verschiebung während der Belichtung ist Δx = v · t_B = 2,0 m/s · (1/250) s = 0,0080 m = 8,0 mm. Das Bild des Gleiters ist also um 8 mm verschmiert, ein Wert, der die Ortsmarkierung deutlich unsicherer macht, wenn die Bildabstände nur wenige Zentimeter betragen.',
    fachwissen: FW_FO.belichtung,
  }),
)

// ─── 7) Kraftmesser und Federkonstante ───────────────────────────────────────

const FW_KR = {
  differenz: fw(
    'Nach dem Hookeschen Gesetz ist die Federkraft proportional zur Dehnung: F = D · Δl mit der Federkonstanten D in N/m. Wenn die Anfangslänge unbekannt ist, bestimmt man D aus dem Quotienten zweier Differenzen, ΔF / Δl.',
  ),
  gerade: fw(
    'Trägt man die Kraft über der Dehnung auf, ist die Steigung der Ausgleichsgeraden die Federkonstante. Die Gerade soll durch den Ursprung gehen, weil ohne Dehnung keine Federkraft wirkt.',
  ),
  ablesen: fw(
    'Ein Federkraftmesser wird mit dem Zeiger am Rand der Skala abgelesen; man liest senkrecht von vorn ab, um Parallaxe zu vermeiden. Die Gewichtskraft eines Körpers ist F = m · g.',
  ),
  einstellen: fw(
    'Die Kraft, die ein Faden auf einen angehängten Körper ausübt, folgt aus dem zweiten Newtonschen Gesetz für diesen einen Körper. Beim Einstellen stellt man die Markierung auf den berechneten Wert in Newton.',
  ),
  kalibrierung: fw(
    'Beim Kalibrieren vergleicht man die Anzeige eines Messgeräts mit bekannten Referenzwerten und bestimmt daraus einen Korrekturfaktor. Gilt der Zusammenhang überall im Messbereich in gleicher Weise, rechnet man jede Anzeige mit demselben Faktor um.',
  ),
  schaltung: fw(
    'Bei der Parallelschaltung von Federn addieren sich die Federkonstanten, bei der Reihenschaltung die Kehrwerte. Die Kraft verteilt sich im ersten Fall auf die Federn, im zweiten wirkt dieselbe Kraft auf jede.',
  ),
  grenze: fw(
    'Die Federkonstante D ist durch den Quotienten F / Δl erklärt. Im F-Δl-Diagramm zeigt die Form der Kurve, wie sich die Dehnung bei wachsender Kraft verhält.',
  ),
  ablauf: fw(
    'Beim Kalibrieren vergleicht man die Anzeige mit bekannten Referenzkräften. Jeder Schritt baut auf den vorherigen auf, und eine Korrektur gilt erst dann als brauchbar, wenn sie sich bewährt hat.',
  ),
  regeln: fw(
    'Ein Federkraftmesser besteht aus einer Feder, einem Haken und einer Skala. Beim Ablesen und Eichen sind Nullpunkt, Lage des Geräts und Ortsfaktor zu beachten.',
  ),
  fehlerquellen: fw(
    'Systematische Fehler bei der Federkonstante entstehen durch falsche Kräfte, falsche Dehnungen oder den Verlust des linearen Bereichs. Jeder Fehler hinterlässt ein eigenes Muster in der Auftragung F über Δl.',
  ),
  proportional: fw(
    'Bei gleicher Kraft ist die Dehnung umgekehrt proportional zur Federkonstanten: Δl = F / D. Härtere Federn dehnen sich weniger, weichere mehr.',
  ),
  halbieren: fw(
    'Die Federkonstante hängt von Material, Drahtdicke, Windungszahl und Länge der Feder ab. Für Kombinationen von Federn braucht man die Regeln für Reihen- und Parallelschaltung.',
  ),
  verteilung: fw(
    'Die Kraft jeder einzelnen Feder folgt aus dem Hookeschen Gesetz F = D · Δl. Im Gleichgewicht halten die Federkräfte zusammen der Last die Waage.',
  ),
} as const

const kraftmesserTopic: Topic['generate'] = mixedVariants(
  val({
    key: 'kr-D-aus-differenz',
    q: 'Eine Schraubenfeder wird mit Wägestücken belastet; ihre Anfangslänge ist nicht bekannt. Bei 100 g misst man die Federlänge 14,9 cm, bei 500 g die Länge 34,5 cm. Berechne die Federkonstante D aus dem Längenunterschied (g = 9,81 N/kg). Gib D in N/m an.',
    value: 20,
    unit: 'N/m',
    eps: 0.2,
    explanation:
      'Die Kraftdifferenz ist ΔF = (0,500 − 0,100) kg · 9,81 N/kg = 3,924 N. Die Längendifferenz ist Δl = 34,5 cm − 14,9 cm = 19,6 cm = 0,196 m. Damit ist D = ΔF / Δl = 3,924 N / 0,196 m ≈ 20,0 N/m. Die unbekannte Anfangslänge fällt bei der Differenz heraus.',
    fachwissen: FW_KR.differenz,
  }),
  drawLine({
    key: 'kr-draw-ausgleichsgerade',
    q: 'Eine Zugfeder wird mit wachsender Kraft gedehnt. Die Messreihe (Dehnung Δl in cm | Kraft F in 0,1 N) lautet: (1 | 2), (2 | 7), (3 | 9), (4 | 13), (5 | 14). Die Punkte sind im Bild dargestellt. Zeichne die Ausgleichsgerade durch den Ursprung (Δl waagerecht, F senkrecht).',
    xMax: 6,
    yMax: 16,
    data: [
      [1, 2],
      [2, 7],
      [3, 9],
      [4, 13],
      [5, 14],
    ],
    line: [
      [0, 0],
      [5, 15],
    ],
    solution: 'Gerade durch (0 | 0) und (5 | 15)',
    explanation:
      'Die Punkte streuen um die Ursprungsgerade durch (0 | 0) und (5 | 15): Zwei Punkte liegen darüber, zwei darunter, einer darauf. Ihre Steigung ist 3 in der Einheit 0,1 N je cm, also 0,3 N/cm = 30 N/m. Das ist die Federkonstante.',
    fachwissen: FW_KR.gerade,
  }),
  kraftmesser({
    key: 'kr-meter-ablesen',
    mode: 'read',
    q: 'An einem Federkraftmesser (Nullpunkt justiert) hängt ein Körper in Ruhe. Lies die Kraft am Kraftmesser ab.',
    max: 10,
    majorStep: 2,
    minorStep: 0.2,
    value: 6.6,
    explanation:
      'Die Skala läuft von 0 bis 10 N, beschriftet sind die Marken 0, 2, 4, 6, 8 und 10 N. Zwischen zwei Marken liegen zehn Abschnitte zu je 0,2 N. Der Zeiger steht drei Abschnitte hinter der Marke 6 N, also bei 6,6 N. Der Körper hat damit die Masse m = 6,6 N / 9,81 N/kg ≈ 0,67 kg.',
    fachwissen: FW_KR.ablesen,
  }),
  kraftmesser({
    key: 'kr-meter-fadenkraft',
    mode: 'set',
    q: 'Ein Gleiter (0,450 kg) liegt auf einer waagerechten, reibungsfreien Luftkissenbahn und wird über einen masselosen Faden und eine Rolle von einem Hängegewicht (0,150 kg) gezogen. In den Faden zwischen Gleiter und Rolle ist ein Federkraftmesser (Messbereich 0 bis 2 N) eingebaut. Stelle die Markierung auf die Kraft ein, die er während der Beschleunigung anzeigen soll (g = 9,81 m/s²).',
    max: 2,
    majorStep: 0.5,
    minorStep: 0.05,
    value: 1.1,
    explanation:
      'Das System aus Gleiter und Hängegewicht beschleunigt mit a = m · g / (M + m) = 0,150 kg · 9,81 m/s² / 0,600 kg ≈ 2,45 m/s². Die Fadenkraft ist die einzige Kraft, die den Gleiter beschleunigt: F = M · a = 0,450 kg · 2,45 m/s² ≈ 1,1 N (auf der Skala die Markierung bei 1,1 N). Gleichwertig gilt für das Hängegewicht m · g − F = m · a. Die Fadenkraft ist kleiner als die Gewichtskraft des Hängegewichts von 1,47 N.',
    fachwissen: FW_KR.einstellen,
  }),
  val({
    key: 'kr-kalibrierfaktor',
    q: 'Ein Federkraftmesser wird mit Wägestücken geprüft: Bei 100 g, 200 g und 300 g zeigt er 0,95 N, 1,90 N und 2,85 N an (g = 9,81 N/kg). Welche wahre Kraft wirkt, wenn derselbe Kraftmesser 4,00 N anzeigt? Gib die Kraft in N an.',
    value: 4.13,
    unit: 'N',
    eps: 0.04,
    explanation:
      'Die wahren Kräfte sind 0,981 N, 1,962 N und 2,943 N. Der Quotient aus wahrer Kraft und Anzeige ist jedes Mal 0,981 / 0,95 ≈ 1,033, der Kraftmesser zeigt also etwa 3,3 % zu wenig an. Bei einer Anzeige von 4,00 N wirkt F = 1,033 · 4,00 N ≈ 4,13 N.',
    fachwissen: FW_KR.kalibrierung,
  }),
  pairs({
    key: 'kr-pairs-federschaltung',
    q: 'Ordne jeder Federanordnung die Gesamt-Federkonstante zu (alle Federn folgen dem Hookeschen Gesetz).',
    pairs: [
      ['Zwei Federn mit je 40 N/m nebeneinander an einer gemeinsamen Last', '80 N/m'],
      ['Zwei Federn mit je 40 N/m hintereinander', '20 N/m'],
      ['Eine Feder mit 20 N/m und eine mit 30 N/m hintereinander', '12 N/m'],
      ['Eine Feder mit 30 N/m und eine mit 60 N/m nebeneinander an einer gemeinsamen Last', '90 N/m'],
    ],
    extra: '40 N/m',
    explanation:
      'Nebeneinander addieren sich die Federkonstanten: 40 + 40 = 80 N/m und 30 + 60 = 90 N/m. Hintereinander addieren sich die Kehrwerte: 1/D = 1/40 + 1/40 = 1/20, also 20 N/m, und 1/D = 1/20 + 1/30 = 5/60, also 12 N/m. Zwei hintereinandergeschaltete Federn sind weicher als jede einzelne.',
    fachwissen: FW_KR.schaltung,
  }),
  bars({
    key: 'kr-balken-federdehnung',
    q: 'Feder A (D = 30 N/m) und Feder B (D = 60 N/m) werden jeweils allein, hintereinander und nebeneinander mit der Kraft 1,8 N belastet. Zeichne ein Säulendiagramm der Dehnung in cm.',
    categories: ['A allein', 'B allein', 'A, B Reihe', 'A, B parallel'],
    data: [6, 3, 9, 2],
    yMax: 10,
    step: 1,
    yLabel: 'Dehnung in cm',
    explanation:
      'Es gilt Δl = F / D. Feder A: 1,8 N / 30 N/m = 0,06 m = 6 cm. Feder B: 1,8 N / 60 N/m = 0,03 m = 3 cm. In Reihe ist D = 20 N/m, die Dehnung also 0,09 m = 9 cm, das ist die Summe der Einzeldehnungen. Nebeneinander ist D = 90 N/m und die Dehnung 0,02 m = 2 cm, kleiner als bei jeder Feder allein.',
    fachwissen: FW_KR.proportional,
  }),
  mc({
    key: 'kr-mc-hooke-grenze',
    q: 'Die Punkte einer Federmessreihe liegen im F-Δl-Diagramm bis 6 N auf einer Ursprungsgeraden und knicken darüber zu größeren Dehnungen ab. Wie bestimmst du die Federkonstante D am sinnvollsten?',
    correct:
      'Aus der Steigung der Geraden durch die Punkte bis 6 N; die Punkte darüber lässt man außer Acht.',
    wrong: [
      'Aus einer Ausgleichsgeraden durch alle Punkte, denn nur so geht keine Messinformation verloren.',
      'Aus der Steigung zwischen den beiden letzten Punkten, weil dort die Dehnung am genauesten gemessen wird.',
      'Aus dem Mittelwert aller Quotienten F / Δl, denn die Quotienten sollen im Mittel D ergeben.',
    ],
    explanation:
      'Der Zusammenhang F = D · Δl gilt nur im geraden Bereich; darüber nimmt die Dehnung stärker zu als die Kraft, die Feder wird scheinbar weicher. Eine Gerade durch alle Punkte oder der Mittelwert aller Quotienten liefert wegen der abknickenden Punkte ein zu kleines D, und zwei Punkte im gekrümmten Bereich erfassen gar nicht die Federkonstante. Man bestimmt D deshalb nur aus dem geraden Teil der Messreihe.',
    fachwissen: FW_KR.grenze,
  }),
  click({
    key: 'kr-click-abknickpunkt',
    q: 'Bei einer Messreihe an einer Zugfeder sind die Messpunkte im Gitter markiert (Dehnung Δl in cm waagerecht, Kraft F in N senkrecht). Bis zu einem Punkt liegen sie auf einer Ursprungsgeraden. Tippe auf den ersten Messpunkt, der nicht mehr auf dieser Geraden liegt.',
    x: 6,
    y: 11,
    xMax: 8,
    yMax: 12,
    markers: [
      { x: 1, y: 2, color: '#1565c0' },
      { x: 2, y: 4, color: '#1565c0' },
      { x: 3, y: 6, color: '#1565c0' },
      { x: 4, y: 8, color: '#1565c0' },
      { x: 5, y: 10, color: '#1565c0' },
      { x: 6, y: 11, color: '#1565c0' },
      { x: 7, y: 11, color: '#1565c0' },
    ],
    explanation:
      'Die ersten fünf Punkte erfüllen F = 2 N/cm · Δl, die Federkonstante ist dort 200 N/m. Beim sechsten Punkt (6|11) würde die Gerade 12 N liefern; gemessen sind aber nur 11 N, die Kurve knickt ab. Ab hier ist die Proportionalitätsgrenze überschritten.',
    fachwissen: FW_KR.grenze,
  }),
  sort({
    key: 'kr-sort-kalibrierung',
    q: 'Du kalibrierst einen Federkraftmesser mit Wägestücken. Bringe die Schritte in eine sinnvolle Reihenfolge.',
    labels: [
      'Den unbelasteten Kraftmesser in der späteren Gebrauchslage aufhängen und den Nullpunkt einstellen',
      'Nacheinander Wägestücke bekannter Masse anhängen und die Anzeige nach dem Beruhigen ablesen',
      'Die wahren Kräfte m · g über den angezeigten Werten auftragen',
      'Eine Ausgleichsgerade zeichnen und daraus den Korrekturfaktor bestimmen',
      'Mit einem weiteren, noch nicht benutzten Wägestück prüfen, ob die Korrektur stimmt',
    ],
    explanation:
      'Ohne Nullpunkt wären alle Anzeigen verschoben. Erst dann liefern die Wägestücke vergleichbare Wertepaare, die man gegeneinander aufträgt. Die Gerade liefert den Korrekturfaktor, und eine unabhängige Kontrolle am Schluss zeigt, ob er auch für neue Werte gilt.',
    fachwissen: FW_KR.ablauf,
  }),
  multi({
    key: 'kr-multi-regeln',
    q: 'Welche Aussagen zum Umgang mit dem Federkraftmesser und mit Wägestücken sind richtig?',
    correct: [
      'Ein senkrecht justierter Federkraftmesser braucht für waagerechten Gebrauch einen neuen Nullabgleich.',
      'Man liest die Anzeige erst ab, wenn sich der Zeiger beruhigt hat.',
      'Die Kraft eines Wägestücks ist m · g; die Masse allein hat die Einheit kg.',
    ],
    wrong: [
      'Der Nullpunkt muss nicht kontrolliert werden, weil die Feder immer bei null beginnt.',
      'Ein Wägestück von 200 g übt auf dem Mond dieselbe Gewichtskraft aus wie auf der Erde, weil seine Masse gleich bleibt.',
    ],
    explanation:
      'Das Eigengewicht von Feder und Haken wirkt nur in senkrechter Lage mit; deshalb muss der Nullpunkt in der Gebrauchslage justiert werden. Ein schwingender Zeiger liefert keinen Messwert. Die Gewichtskraft m · g ist ortsabhängig: Auf dem Mond ist g nur etwa ein Sechstel, die Masse bleibt gleich. Die Feder kann durch Dauerbelastung ihren Nullpunkt verändern.',
    fachwissen: FW_KR.regeln,
  }),
  cause({
    key: 'kr-cause-fehlerbild',
    q: 'Bei der Bestimmung der Federkonstanten aus einer F-Δl-Messreihe treten diese Fehler auf. Ordne jedem Fehler sein Muster im Diagramm oder im Ergebnis zu.',
    pairs: [
      [
        'Die Anfangslänge l₀ wird zu groß gemessen.',
        'Alle Dehnungen sind um denselben Betrag zu klein; die Gerade verfehlt den Ursprung, die Steigung bleibt.',
      ],
      [
        'Die Wägestücke sind tatsächlich 2 % schwerer als angegeben.',
        'Alle Kräfte sind 2 % zu klein angenommen; D wird um 2 % zu klein bestimmt.',
      ],
      [
        'Die Feder wird über die Elastizitätsgrenze belastet.',
        'Die Kennlinie knickt ab; ein D aus dem ganzen Bereich ist zu klein.',
      ],
    ],
    extra: 'Die Federkonstante hängt von der Zahl der Messungen ab.',
    leftTitle: 'Fehler',
    rightTitle: 'Muster',
    explanation:
      'Ist l₀ zu groß, sind alle Dehnungen l − l₀ um einen festen Betrag zu klein, die Messpunkte rücken in der Auftragung nach links und die Gerade schneidet die Kraftachse nicht mehr im Ursprung; ihre Steigung bleibt. Zu schwere Wägestücke bedeuten, dass die wirkliche Kraft größer als die angenommene ist, die Steigung F/Δl wird also um 2 % zu klein bestimmt. Über der Elastizitätsgrenze nimmt die Dehnung stärker zu als die Kraft. Die Federkonstante ist eine Eigenschaft der Feder und nicht der Zahl der Messungen.',
    fachwissen: FW_KR.fehlerquellen,
  }),
  nl({
    key: 'kr-nl-dehnung',
    q: 'Drei Federn mit den angegebenen Federkonstanten werden jeweils mit der Kraft 2,0 N belastet. Ordne jeder Feder ihre Dehnung zu (Zahlengerade in cm).',
    min: 0,
    max: 12,
    step: 1,
    labelEvery: 6,
    snap: 0.5,
    items: [
      { id: 'a', label: '20 N/m', value: 10 },
      { id: 'b', label: '50 N/m', value: 4 },
      { id: 'c', label: '80 N/m', value: 2.5 },
    ],
    solution: '20 N/m: 10 cm; 50 N/m: 4 cm; 80 N/m: 2,5 cm',
    explanation:
      'Es gilt Δl = F / D. Bei 20 N/m ist Δl = 2,0 N / 20 N/m = 0,10 m = 10 cm, bei 50 N/m sind es 0,040 m = 4 cm und bei 80 N/m 0,025 m = 2,5 cm. Die härteste Feder dehnt sich am wenigsten.',
    fachwissen: FW_KR.proportional,
    instruction: 'Ziehe jede Feder auf ihre Dehnung:',
  }),
  mc({
    key: 'kr-mc-feder-halbiert',
    q: 'Eine Schraubenfeder mit der Federkonstanten D wird in der Mitte durchgeschnitten. Welche Federkonstante hat jede der beiden Hälften?',
    correct:
      '2 · D, denn bei gleicher Kraft dehnt sich jede Hälfte nur halb so weit wie die ganze Feder.',
    wrong: [
      'D / 2, denn jede Hälfte hat nur die halbe Länge und damit die halbe Federkonstante.',
      'D, denn die Federkonstante ist eine Materialeigenschaft und hängt nicht von der Länge ab.',
      '4 · D, denn halbe Länge und halbe Windungszahl wirken sich doppelt aus.',
    ],
    explanation:
      'Die ganze Feder lässt sich als Hintereinanderschaltung zweier gleicher Hälften auffassen. Bei Reihenschaltung gilt 1/D = 1/D_h + 1/D_h = 2/D_h, also D_h = 2 · D. Anschaulich: Jede Hälfte dehnt sich bei gleicher Kraft nur halb so weit, ist also doppelt so hart. Die Federkonstante hängt von Länge, Windungszahl und Material ab.',
    fachwissen: FW_KR.halbieren,
  }),
  val({
    key: 'kr-lastverteilung-parallel',
    q: 'Zwei Federn mit D₁ = 24 N/m und D₂ = 36 N/m hängen nebeneinander an einer waagerecht bleibenden Querstange und tragen zusammen die Last 3,0 N. Welche Kraft trägt die weichere Feder 1? Gib sie in N an.',
    value: 1.2,
    unit: 'N',
    eps: 0.012,
    explanation:
      'Da die Stange waagerecht bleibt, werden beide Federn gleich weit gedehnt: Δl = F / (D₁ + D₂) = 3,0 N / 60 N/m = 0,050 m. Feder 1 trägt F₁ = D₁ · Δl = 24 N/m · 0,050 m = 1,2 N, Feder 2 trägt 1,8 N. Die Kräfte verhalten sich wie die Federkonstanten.',
    fachwissen: FW_KR.verteilung,
  }),
)

// ─── 8) Luftreibung im Fallversuch ───────────────────────────────────────────

const FW_LU = {
  kAusFall: fw(
    'Im angegebenen Modell F_L = k · v² folgt aus dem Kräftegleichgewicht bei der Endgeschwindigkeit m · g = k · v∞². Die Endgeschwindigkeit bestimmt man aus Weg und Zeit in der gleichförmigen Phase des Falls.',
  ),
  vEnd: fw(
    'Im angegebenen Modell F_L = k · v² folgt aus dem Kräftegleichgewicht bei der Endgeschwindigkeit m · g = k · v∞². Löst man nach v∞ auf, erhält man eine Wurzel; eine größere Masse oder ein kleineres k ergeben eine größere Endgeschwindigkeit.',
  ),
  verhaeltnis: fw(
    'Im angegebenen Modell F_L = k · v² wächst die Luftreibungskraft mit dem Quadrat der Geschwindigkeit. Bei der Endgeschwindigkeit ist F_L gleich der Gewichtskraft m · g; für andere Geschwindigkeiten genügt das Verhältnis der Geschwindigkeiten.',
  ),
  beschleunigung: fw(
    'Auf den fallenden Körper wirkt die resultierende Kraft m · g − k · v². Nach dem zweiten Newtonschen Gesetz ist die Beschleunigung dieser Kraft geteilt durch die Masse.',
  ),
  messreihe: fw(
    'Aus dem Kräftegleichgewicht m · g = k · v∞² folgt ein bestimmter Zusammenhang zwischen v∞ und der Masse, wenn k gleich bleibt. Man prüft, welche Beziehung die Daten erfüllen, indem man Verhältnisse bildet.',
  ),
  aenderung: fw(
    'Für die Luftreibung wird oft F_L = ½ · c_w · ρ · A · v² angegeben, mit Widerstandszahl c_w, Luftdichte ρ und Querschnittsfläche A. Die Endgeschwindigkeit folgt aus dem Kräftegleichgewicht m · g = F_L, jeweils bei einer geänderten Größe und sonst gleichen Bedingungen.',
  ),
  kraefte: fw(
    'Im angegebenen Modell F_L = k · v² ist die Luftreibungskraft bei der Endgeschwindigkeit so groß wie die Gewichtskraft. Für andere Geschwindigkeiten rechnet man mit dem Quadrat des Verhältnisses der Geschwindigkeiten.',
  ),
  anlauf: fw(
    'Beim Fall mit Luftreibung nähert sich die Geschwindigkeit der Endgeschwindigkeit allmählich. Aus Messpunkten erkennt man, wann ein bestimmter Anteil erreicht ist, indem man die Werte mit dem Sollwert vergleicht.',
  ),
  phasen: fw(
    'Die Bewegung eines Körpers im Fall mit Luftreibung lässt sich in Phasen einteilen, die sich durch das Verhältnis von Luftreibung und Gewichtskraft unterscheiden. Die Beschleunigung folgt aus der Differenz beider Kräfte.',
  ),
  aussagen: fw(
    'Beim Fall mit Luftreibung wirken zwei Kräfte auf den Körper: die Gewichtskraft und die Luftreibung. Die resultierende Kraft bestimmt über F = m · a die Beschleunigung.',
  ),
  auswertung: fw(
    'Ein Fallversuch mit Luftreibung wird so ausgewertet, dass zuerst die Endgeschwindigkeit gemessen und dann aus dem Kräftegleichgewicht die Konstante des Modells bestimmt wird. Jeder Schritt braucht eine Begründung.',
  ),
  stapel: fw(
    'Gleich geformte Körper haben bei gleicher Größe dieselbe Konstante k. Aus dem Kräftegleichgewicht folgt, wie die Endgeschwindigkeit mit der Masse wächst.',
  ),
  gleichgewichtKraft: fw(
    'Das erste Newtonsche Gesetz verknüpft den Bewegungszustand eines Körpers mit der Summe aller auf ihn wirkenden Kräfte. Die Gewichtskraft hängt von der Masse und vom Ortsfaktor ab.',
  ),
  zeitskala: fw(
    'Ist eine Größe a als Funktion einer anderen Größe v gegeben, die selbst von der Zeit abhängt, gilt die Kettenregel da/dt = (da/dv) · (dv/dt). Die Ableitung von v² nach v ist 2v, und dv/dt ist die Beschleunigung a.',
  ),
} as const

const luftreibung: Topic['generate'] = mixedVariants(
  val({
    key: 'lu-k-aus-kaffeefilter',
    q: 'Ein Kaffeefilter (Masse 1,0 g) fällt nach kurzer Beschleunigungsphase gleichförmig; zwischen zwei Marken im Abstand 2,00 m misst man die Zeit 2,20 s. Es gelte F_L = k · v² (angegebenes Modell). Berechne k in g/m. Rechne mit g = 9,81 m/s².',
    value: 11.9,
    unit: 'g/m',
    eps: 0.15,
    explanation:
      'Die Endgeschwindigkeit ist v∞ = 2,00 m / 2,20 s ≈ 0,909 m/s. Aus m · g = k · v∞² folgt k = m · g / v∞² = 0,0010 kg · 9,81 m/s² / (0,909 m/s)² ≈ 0,0119 kg/m = 11,9 g/m. Die Einheit kg/m ergibt sich aus N / (m/s)² = kg / m.',
    fachwissen: FW_LU.kAusFall,
  }),
  val({
    key: 'lu-v-end-spielzeugfallschirm',
    q: 'Ein Spielzeug-Fallschirm (Masse 8,0 g) wird durch die Luftreibung F_L = k · v² mit k = 0,0040 kg/m gebremst (angegebenes Modell). Wie groß ist seine Endgeschwindigkeit? Rechne mit g = 9,81 m/s² und gib sie in m/s an.',
    value: 4.43,
    unit: 'm/s',
    eps: 0.05,
    explanation:
      'Bei der Endgeschwindigkeit ist k · v∞² = m · g. Daraus folgt v∞ = √(m · g / k) = √(0,0080 kg · 9,81 m/s² / 0,0040 kg/m) = √(19,62 m²/s²) ≈ 4,43 m/s. Mit doppelter Masse läge v∞ bei etwa 6,26 m/s, nicht bei 8,86 m/s.',
    fachwissen: FW_LU.vEnd,
  }),
  val({
    key: 'lu-f-bei-halber-geschwindigkeit',
    q: 'Ein Tischtennisball (Masse 2,7 g) fällt mit der Endgeschwindigkeit 9,0 m/s. Es gelte F_L = k · v². Wie groß ist die Luftreibungskraft, wenn der Ball beim Herabfallen erst 4,5 m/s schnell ist? Rechne mit g = 9,81 m/s² und gib die Kraft in mN an.',
    value: 6.62,
    unit: 'mN',
    eps: 0.07,
    explanation:
      'Bei v∞ = 9,0 m/s ist F_L = m · g = 0,0027 kg · 9,81 m/s² ≈ 0,0265 N = 26,5 mN. Die halbe Geschwindigkeit gibt wegen F_L ∼ v² ein Viertel: 26,5 mN / 4 ≈ 6,62 mN. Die Konstante k = 0,0265 N / (9,0 m/s)² ≈ 3,3 · 10⁻⁴ kg/m muss dafür nicht berechnet werden.',
    fachwissen: FW_LU.verhaeltnis,
  }),
  val({
    key: 'lu-a-bei-halber-endgeschwindigkeit',
    q: 'Ein Hagelkorn (Endgeschwindigkeit 14 m/s) fällt in ruhiger Luft; es gelte F_L = k · v². Wie groß ist seine Beschleunigung, wenn es 7,0 m/s schnell ist? Rechne mit g = 9,81 m/s² und gib die Beschleunigung in m/s² an.',
    value: 7.36,
    unit: 'm/s²',
    eps: 0.08,
    explanation:
      'Die resultierende Kraft ist m · g − k · v² mit k = m · g / v∞². Daraus folgt a = g · (1 − v² / v∞²) = 9,81 m/s² · (1 − (7,0 / 14)²) = 9,81 m/s² · 0,75 ≈ 7,36 m/s². Bei halber Endgeschwindigkeit ist die Luftreibung erst ein Viertel der Gewichtskraft.',
    fachwissen: FW_LU.beschleunigung,
  }),
  mc({
    key: 'lu-mc-messreihe-stapel',
    q: 'Gleich geformte Kaffeefilter werden gestapelt. Für 1, 2 und 4 Filter misst man die Endgeschwindigkeiten 0,60 m/s; 0,85 m/s und 1,20 m/s. Welche Beziehung zwischen Endgeschwindigkeit und Masse passt zu den Daten?',
    correct:
      'v∞ ist proportional zur Wurzel aus der Masse; das passt zu F_L = k·v² mit gleichbleibendem k.',
    wrong: [
      'v∞ ist proportional zur Masse; doppelte Masse verdoppelt die Endgeschwindigkeit.',
      'v∞ ist unabhängig von der Masse; alle Körper fallen in Luft gleich schnell.',
      'v∞ ist proportional zum Quadrat der Masse; doppelte Masse vervierfacht die Endgeschwindigkeit.',
    ],
    explanation:
      'Aus m · g = k · v∞² folgt v∞ = √(m · g / k), also v∞ ∼ √m. Für zwei Filter erwartet man 0,60 m/s · √2 ≈ 0,85 m/s, für vier Filter 0,60 m/s · √4 = 1,20 m/s; beides stimmt mit den Daten überein. Eine Proportionalität zu m hätte 1,20 m/s bei zwei und 2,40 m/s bei vier Filtern verlangt.',
    fachwissen: FW_LU.messreihe,
  }),
  cause({
    key: 'lu-cause-aenderung-vend',
    q: 'Für die Luftreibung gelte F_L = ½ · c_w · ρ · A · v² (angegebenes Modell). Ordne jeder Änderung die Folge für die Endgeschwindigkeit v∞ zu; alle übrigen Größen bleiben gleich.',
    pairs: [
      ['Die Masse wird vervierfacht, die Form bleibt gleich.', 'v∞ verdoppelt sich.'],
      ['Die Querschnittsfläche A wird vervierfacht.', 'v∞ halbiert sich.'],
      ['Die Luftdichte ρ wird auf das Neunfache erhöht.', 'v∞ sinkt auf ein Drittel.'],
    ],
    extra: 'v∞ bleibt gleich, nur die Zeit bis zum Erreichen ändert sich.',
    leftTitle: 'Änderung',
    rightTitle: 'Folge',
    explanation:
      'Aus m · g = ½ · c_w · ρ · A · v∞² folgt v∞ = √(2 · m · g / (c_w · ρ · A)). Die Masse steht im Zähler unter der Wurzel: Faktor 4 gibt Faktor 2. Fläche und Dichte stehen im Nenner: Faktor 4 gibt 1/2, Faktor 9 gibt 1/3. Die Endgeschwindigkeit selbst ändert sich mit diesen Größen, nicht nur die Zeit bis zu ihrem Erreichen.',
    fachwissen: FW_LU.aenderung,
  }),
  bars({
    key: 'lu-balken-reibung-gewicht',
    q: 'Ein Körper fällt mit der Endgeschwindigkeit v∞ unter der Luftreibung F_L = k · v². Zeichne ein Säulendiagramm der Luftreibungskraft in Prozent der Gewichtskraft für die Geschwindigkeiten 0, 0,5 · v∞, v∞ und 1,5 · v∞ (der letzte Fall tritt auf, wenn der Körper schneller als v∞ abgeworfen wird).',
    categories: ['v = 0', 'v = 0,5 v∞', 'v = v∞', 'v = 1,5 v∞'],
    data: [0, 25, 100, 225],
    yMax: 250,
    step: 25,
    yLabel: 'F_L in % von F_G',
    explanation:
      'Bei v∞ ist F_L = F_G, also 100 %. Wegen F_L ∼ v² gilt F_L / F_G = (v / v∞)²: bei v = 0 sind es 0 %, bei 0,5 · v∞ genau 25 %, bei 1,5 · v∞ genau 225 %. Bei 225 % überwiegt die Luftreibung die Gewichtskraft, der Körper wird gebremst, bis v∞ erreicht ist.',
    fachwissen: FW_LU.kraefte,
  }),
  click({
    key: 'lu-click-neunzig-prozent',
    q: 'Ein Körper fällt mit Luftreibung. Die Messpunkte der Geschwindigkeit sind im Gitter markiert (Zeit in Schritten von 0,5 s waagerecht, Geschwindigkeit in m/s senkrecht); die Endgeschwindigkeit beträgt 10 m/s. Tippe auf den ersten Messpunkt, an dem der Körper mindestens 90 % der Endgeschwindigkeit erreicht hat.',
    x: 3,
    y: 9,
    xMax: 7,
    yMax: 11,
    markers: [
      { x: 1, y: 5, color: '#1565c0' },
      { x: 2, y: 8, color: '#1565c0' },
      { x: 3, y: 9, color: '#1565c0' },
      { x: 4, y: 10, color: '#1565c0' },
      { x: 5, y: 10, color: '#1565c0' },
      { x: 6, y: 10, color: '#1565c0' },
    ],
    explanation:
      '90 % von 10 m/s sind 9 m/s. Die ersten Punkte liegen bei 5 m/s und 8 m/s, also darunter. Erst der dritte Punkt (3|9), das entspricht 1,5 s nach dem Loslassen, erreicht 9 m/s. Danach nähert sich die Kurve nur noch langsam der Endgeschwindigkeit, weil die Beschleunigung immer kleiner wird.',
    fachwissen: FW_LU.anlauf,
  }),
  sort({
    key: 'lu-sort-fallphasen',
    q: 'Ein Körper wird in ruhiger Luft losgelassen und fällt, bis er die Endgeschwindigkeit erreicht. Bringe die Phasen des Falls in die richtige Reihenfolge.',
    labels: [
      'Loslassen: Die Luftreibung ist null, die Beschleunigung gleich g',
      'Die Geschwindigkeit wächst, die Luftreibung wächst mit, die Beschleunigung nimmt ab',
      'Die Luftreibung ist so groß wie die Gewichtskraft, die Beschleunigung ist null',
      'Der Körper fällt mit konstanter Geschwindigkeit, der Weg wächst gleichmäßig mit der Zeit',
    ],
    explanation:
      'Zu Beginn ist v = 0 und damit F_L = 0, der Körper wird mit g beschleunigt. Mit wachsendem v wächst F_L, die resultierende Kraft und damit a werden kleiner. Wird F_L gleich F_G, verschwindet die Beschleunigung. Danach bleibt v konstant.',
    fachwissen: FW_LU.phasen,
  }),
  multi({
    key: 'lu-multi-fallaussagen',
    q: 'Ein Körper fällt in Luft und nähert sich der Endgeschwindigkeit. Welche Aussagen sind richtig?',
    correct: [
      'Bei der Endgeschwindigkeit ist die Summe aller Kräfte auf den Körper null.',
      'Die Gewichtskraft bleibt während des gesamten Falls gleich groß.',
      'Die Beschleunigung nimmt mit wachsender Geschwindigkeit ab.',
    ],
    wrong: [
      'Bei der Endgeschwindigkeit wirkt keine Gewichtskraft mehr auf den Körper.',
      'Die Luftreibung ist unmittelbar nach dem Loslassen am größten.',
    ],
    explanation:
      'Die Gewichtskraft m · g hängt nicht von der Geschwindigkeit ab und wirkt immer. Die Luftreibung steigt mit der Geschwindigkeit von null auf den Wert der Gewichtskraft; deshalb sinkt die resultierende Kraft und mit ihr die Beschleunigung. Bei der Endgeschwindigkeit heben sich beide Kräfte auf, die Summe ist null, ohne dass eine der Kräfte verschwindet.',
    fachwissen: FW_LU.aussagen,
  }),
  pairs({
    key: 'lu-pairs-auswertung',
    q: 'Ordne jedem Schritt der Auswertung eines Fallversuchs mit F_L = k · v² die Beziehung oder Begründung zu.',
    pairs: [
      ['Fallstrecke Δs und Zeit Δt in der gleichförmigen Phase messen', 'v∞ = Δs / Δt'],
      ['Kräftegleichgewicht bei der Endgeschwindigkeit', 'm · g = k · v∞²'],
      ['Konstante k aus Masse und Endgeschwindigkeit', 'k = m · g / v∞²'],
      [
        'Die Marken weit unterhalb der Starthöhe setzen',
        'Die Beschleunigungsphase ist abgeklungen',
      ],
    ],
    extra: 'v∞ = m · g / k',
    explanation:
      'In der gleichförmigen Phase liefert Weg durch Zeit die Endgeschwindigkeit. Dort heben sich Gewichtskraft und Luftreibung auf: m · g = k · v∞². Daraus folgt k = m · g / v∞². Die Marken müssen weit genug unten liegen, damit die Geschwindigkeit schon nahezu konstant ist. Die Beziehung v∞ = m · g / k würde zu F_L = k · v gehören und nicht zum quadratischen Modell.',
    fachwissen: FW_LU.auswertung,
  }),
  nl({
    key: 'lu-nl-stapel-endgeschwindigkeit',
    q: 'Ein einzelner Kaffeefilter hat die Endgeschwindigkeit 0,80 m/s. Mehrere gleiche Filter werden zu einem Stapel mit unveränderter Querschnittsfläche und Form ineinandergelegt. Ordne dem Stapel aus n Filtern seine Endgeschwindigkeit zu (Zahlengerade in m/s; es gelte F_L = k · v²).',
    min: 0,
    max: 4,
    step: 0.4,
    labelEvery: 5,
    snap: 0.2,
    items: [
      { id: 'a', label: 'n = 4', value: 1.6 },
      { id: 'b', label: 'n = 9', value: 2.4 },
      { id: 'c', label: 'n = 16', value: 3.2 },
    ],
    solution: 'n = 4: 1,6 m/s; n = 9: 2,4 m/s; n = 16: 3,2 m/s',
    explanation:
      'Aus v∞ ∼ √m folgt v∞(n) = 0,80 m/s · √n. Das ergibt 1,6 m/s für n = 4, 2,4 m/s für n = 9 und 3,2 m/s für n = 16. Die Endgeschwindigkeit wächst nur mit der Wurzel der Filterzahl, deshalb liegen die Marken nicht gleichabständig.',
    fachwissen: FW_LU.stapel,
    instruction: 'Ziehe jeden Stapel auf seine Endgeschwindigkeit:',
  }),
  mc({
    key: 'lu-mc-keine-kraft',
    q: 'Ein Körper fällt in Luft mit konstanter Endgeschwindigkeit. Ein Schüler sagt: „Dann wirkt keine Kraft mehr auf den Körper.“ Was ist richtig?',
    correct:
      'Gewichtskraft und Luftreibung wirken weiter, sind aber gleich groß und entgegengesetzt, die resultierende Kraft ist null.',
    wrong: [
      'Die Gewichtskraft ist verschwunden, weil der Körper nicht mehr schneller wird, nur die Luftreibung bleibt zurück.',
      'Die Luftreibung ist größer als die Gewichtskraft und bremst den Körper dauerhaft auf eine konstante Geschwindigkeit.',
      'Es wirkt nur noch die Luftreibung, die den Körper mit gleichbleibender Geschwindigkeit nach unten zieht.',
    ],
    explanation:
      'Nach dem ersten Newtonschen Gesetz bleibt die Geschwindigkeit konstant, wenn die Summe aller Kräfte null ist. Das gilt hier: Die Gewichtskraft nach unten und die gleich große Luftreibung nach oben heben sich auf. Keine der beiden Kräfte verschwindet, die Gewichtskraft hängt nicht von der Geschwindigkeit ab.',
    fachwissen: FW_LU.gleichgewichtKraft,
  }),
  val({
    key: 'lu-ruck',
    q: 'Ein Körper fällt im angegebenen Modell F_L = k · v² mit der Endgeschwindigkeit v∞ = 8,0 m/s. Seine Beschleunigung hängt von der Geschwindigkeit ab: a(v) = g · (1 − v² / v∞²) mit g = 9,81 m/s². Wie schnell nimmt a zeitlich ab, wenn der Körper 4,0 m/s schnell ist? Gib den Betrag von da/dt in m/s³ an.',
    value: 9.02,
    unit: 'm/s³',
    eps: 0.1,
    explanation:
      'Bei v = 4,0 m/s ist a = 9,81 m/s² · (1 − 0,25) ≈ 7,36 m/s². Nach der Kettenregel gilt da/dt = (da/dv) · (dv/dt) = (−2 · g · v / v∞²) · a = (−2 · 9,81 m/s² · 4,0 m/s / 64 m²/s²) · 7,36 m/s² ≈ −1,226 s⁻¹ · 7,36 m/s² ≈ −9,02 m/s³. Der Betrag ist 9,02 m/s³: Die Beschleunigung nimmt in diesem Augenblick pro Sekunde um etwa 9 m/s² ab, sodass sie schnell gegen null geht.',
    fachwissen: FW_LU.zeitskala,
  }),
)

// ─── Export ──────────────────────────────────────────────────────────────────

/** Szenario-Gruppen (Regel 0c): Aufgaben desselben Versuchs teilen eine Content-Identität. */
const SCENARIO_GROUPS: Record<string, string> = {
  // planen
  [`${K}pl-hangmasse-planen`]: 'j11lb3p-szenario-gleiter-haenger',
  [`${K}pl-haenger-naeherung`]: 'j11lb3p-szenario-gleiter-haenger',
  // auswerten
  [`${K}au-steigung-a`]: 'j11lb3p-szenario-steigung-faktor-zwei',
  [`${K}au-nl-steigung-beschleunigung`]: 'j11lb3p-szenario-steigung-faktor-zwei',
  [`${K}au-click-achsenabschnitt-v2`]: 'j11lb3p-szenario-v2-gegen-s',
  [`${K}au-v0-aus-achsenabschnitt`]: 'j11lb3p-szenario-v2-gegen-s',
  // fehler
  [`${K}fe-rel-groesstfehler-a`]: 'j11lb3p-szenario-groesstfehler-gleiter',
  [`${K}fe-extremwert-a-max`]: 'j11lb3p-szenario-groesstfehler-gleiter',
  // modell
  [`${K}mo-reibkraft-aus-abweichung`]: 'j11lb3p-szenario-haenger-reibung',
  [`${K}mo-relative-abweichung`]: 'j11lb3p-szenario-haenger-reibung',
  [`${K}mo-mc-modell-bestaetigt`]: 'j11lb3p-szenario-haenger-reibung',
  // foto
  [`${K}fo-a-aus-bildabstaenden`]: 'j11lb3p-szenario-stroboskop-gleiter',
  [`${K}fo-v-im-bild`]: 'j11lb3p-szenario-stroboskop-gleiter',
  // kraftmesser
  [`${K}kr-pairs-federschaltung`]: 'j11lb3p-szenario-federschaltung',
  [`${K}kr-balken-federdehnung`]: 'j11lb3p-szenario-federschaltung',
  [`${K}kr-mc-hooke-grenze`]: 'j11lb3p-szenario-hooke-grenze',
  [`${K}kr-click-abknickpunkt`]: 'j11lb3p-szenario-hooke-grenze',
  // luftreibung
  [`${K}lu-mc-messreihe-stapel`]: 'j11lb3p-szenario-kaffeefilter-stapel',
  [`${K}lu-nl-stapel-endgeschwindigkeit`]: 'j11lb3p-szenario-kaffeefilter-stapel',
}

const withScenarioGroups =
  (gen: Topic['generate']): Topic['generate'] =>
  (rng) => {
    const task = gen(rng)
    const group = task.dedupeKey ? SCENARIO_GROUPS[task.dedupeKey] : undefined
    return group ? { ...task, contentIds: [...(task.contentIds ?? []), group] } : task
  }

export const PHYSIK_J11LK_LB3_NEU_GENERATORS: Record<string, Topic['generate']> = {
  'ph-j11lk-lb3p-planen': withScenarioGroups(planen),
  'ph-j11lk-lb3p-messen': withScenarioGroups(messen),
  'ph-j11lk-lb3p-auswerten': withScenarioGroups(auswerten),
  'ph-j11lk-lb3p-fehler': withScenarioGroups(fehler),
  'ph-j11lk-lb3p-modell': withScenarioGroups(modell),
  'ph-j11lk-lb3p-foto': withScenarioGroups(foto),
  'ph-j11lk-lb3p-kraftmesser': withScenarioGroups(kraftmesserTopic),
  'ph-j11lk-lb3p-luftreibung': withScenarioGroups(luftreibung),
}
