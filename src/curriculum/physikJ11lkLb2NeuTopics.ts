/**
 * Physik Gymnasium Sachsen, JGS 11 Leistungskurs, Lernbereich 2: Kräfte.
 * Neu-Aufgabenbanken für bisher leere Themen (händisch formuliert; neu: true / released: false,
 * nur für Prüfer und Entwickler sichtbar).
 *
 * Achtung ID-Präfix: Der Lernbereich lb2 „Kräfte“ enthält laut Gliederung auch IDs `ph-j11lk-lb3-…`
 * (traegheit, kraft, wechselwirkung, anwendung). Sie gehören inhaltlich zu „Kräfte“ und stehen hier.
 * Das Praktikum (Lernbereich lb3) hat die IDs `ph-j11lk-lb3p-…` und liegt in physikJ11lkLb3NeuTopics.ts.
 *
 * Diese Datei liefert Generatoren für alle IDs in PHYSIK_J11LK_LB2_NEU_TOPIC_IDS:
 *
 *   - ph-j11lk-lb2-ort              Ort und Zeit (Ort-Zeit-Funktion, Bezugssystem, Ortsvektor)
 *   - ph-j11lk-lb2-geschwindigkeit  Geschwindigkeit (v = ds/dt, Tangente, Durchschnitt und Moment)
 *   - ph-j11lk-lb2-beschleunigung   Beschleunigung (a = dv/dt, Fläche unter dem a-t-Diagramm)
 *   - ph-j11lk-lb2-gleichungen      Bewegungsgleichungen (Herleitung, Zeitelimination, Anfangsbedingungen)
 *   - ph-j11lk-lb3-traegheit        Trägheitsgesetz (Inertialsystem, beschleunigtes System)
 *   - ph-j11lk-lb3-kraft            F = m·a (vektoriell, Komponenten, schiefe Ebene mit Reibung)
 *   - ph-j11lk-lb3-wechselwirkung   Wechselwirkungsgesetz (Kraftpaare, Freikörperbild)
 *   - ph-j11lk-lb3-anwendung        Anwendungen im Alltag (Aufzug mit Waage, Fahrbahnkurve, Rolle/Atwood)
 *
 * Handgeschriebene Geschwister (physik11lk.ts, laut Gliederung im selben Lernbereich):
 * ph-j11lk-lb2-kinematik (Kräfte und Bewegung, Überblick: v, s aus v₀, a, t mit ganzen Zahlen) und
 * ph-j11lk-lb3-newton (Newtonsche Gesetze: F = m·a mit ganzen Zahlen, Newton 3 als Einfachauswahl).
 * Diese Fragen kommen hier nicht vor.
 *
 * Konventionen:
 * - Ortsfaktor g = 9,81 m/s² (= 9,81 N/kg) steht in jeder Aufgabe, die ihn braucht. Nur dort, wo ein
 *   Diagramm ganzzahlige Werte braucht, steht ausdrücklich ein Modellwert (g = 10 m/s²).
 * - Niveau Leistungskurs 11 (Formelsammlung Sek II): Ableitung v = ds/dt, a = dv/dt bei Polynomen und e-Funktion,
 *   Integral als Fläche und Stammfunktion bei einfachen Funktionen, Vektorzerlegung in Komponenten
 *   (Sinus/Kosinus: Werte stehen in der Aufgabe). Keine Differentialgleichungen lösen, keine Herleitung
 *   der e-Funktion. Grenzfälle: (1) Ableitung der e-Funktion v(t) = v₀·e^(−t/τ) (nur Anwendung von
 *   a = −v/τ, in der Aufgabe als Zusammenhang genannt); (2) die Zentripetalbeschleunigung a = v²/r steht
 *   in der Fahrbahnkurve als gegebene Beziehung im Fachwissen (die Kreisbewegung gehört zu 11 LB5).
 * - Eingabe ohne Exponenten: Ergebnisse in m, s, m/s, m/s², N, kg, km/h bzw. „in 10⁻²⁵ m/s²“.
 *   Toleranzen ca. 1–2 % bei gerundeten Zwischenwerten. Sinus-/Kosinuswerte und tan stehen in den Aufgaben.
 * - Fachwissen vor dem Prüfen nennt nie die Antwort (nur Formeln, Begriffe, Denkhilfen); die
 *   Erklärung nach dem Prüfen darf alles nennen.
 * - Szenario-Gruppen (SCENARIO_GROUPS, Regel 0c): Aufgaben zum selben Szenario teilen eine
 *   Content-Identität; jedes Thema behält mindestens 12 unabhängige Identitäten.
 * - Diagramm-Aufgaben: Das Gitter beschriftet die Achsen nur mit x/y; die Achsen und Einheiten nennt die
 *   Frage. Tangenten werden als Gerade durch zwei Gitterpunkte gezeichnet (Toleranz 0,03, also nur
 *   die richtige Steigung und Lage); Kraftpfeile sind Strecken vom Angriffspunkt (0|0) zur Spitze.
 *
 * Abgrenzung (nur gelesen, nichts geändert):
 * - Grundkurs (physikJ11gkLb2NeuTopics.ts, gleiche Titel „Beschleunigte Bewegung“, „F = m·a“): dort
 *   Fähre, Flugzeug im Wind, Kanal, Frachter/Rettungsboot, Regen am Zugfenster, Radfahrer/Kurier,
 *   Motorrad/Auto, Messbahnwagen, Seilbahn, Pkw-Auffahrt, Fahrrad bremst, Zwei Wagen am Faden,
 *   Wagen-Rolle-Wägestück, Holzkiste 30°, Haftreibung-Grenzwinkel, Skifahrer, Traktor/Anhänger,
 *   Kanu am Seil, Lokomotive, Straßenbahn, Roboter, Hubwagen, Wurf. Hier andere Szenarien und mehr
 *   Tiefe: Ableitung und Stammfunktion, Vektorkomponenten, Zeitelimination, zwei Unbekannte aus Messwerten.
 * - K9 LB3 (Radtour, Lager, Echolot, ICE, Läufer, Kleinwagen, Rakete, Sprinterin, Bus bremst, Handwagen),
 *   K10 LB1n (Rollschuhläuferin, Mücke, Buch auf Tisch, Mädchen/Mann auf Eis, Federkraftmesser Anna/Ben,
 *   Rakete, Taucher/Boot, Ketchupflasche, Aufzug 600 kg, Motorboot, Schrank, Kiste, Kasten 30°, Fass,
 *   Gepäckwagen, Holzklotz): andere Szenarien, andere Zahlen.
 * - Nicht hier, sondern in den Nachbar-Lernbereichen: schräger Wurf, Kreisbewegung und Zentripetalkraft
 *   (11 LB5), Impuls und Stoß (11 LB1), Bremsweg und Reaktionsweg (11 LBW), Messunsicherheit und
 *   Auswertung (11 LB3 Praktikum). Die Fahrbahnkurve rechnet nur auf flacher Strecke (v_max = √(μ·g·r) bzw.
 *   μ_min = v²/(g·r), Radfahrer statt des Pkw in nasser Kurve aus der GK-Datei 11 LB1).
 *
 * Regeln (docs/PHYSIK-GYM-AUSBAU-PLAN.md, physik-agent-regeln, physik-content-auftrag-p6.md):
 * - Alles bleibt neu: true / released: false; freigegebene Generatoren werden nicht angefasst.
 *   HAND_WRITTEN gewinnt bei Überschneidung.
 * - Mindestens 12 unabhängige Identitäten je Thema, eigener dedupeKey je Aufgabe (Präfix ph:j11lkn:),
 *   Einfachauswahl höchstens 35 %, Rechnen höchstens 50 %, keine Richtig/Falsch-Aufgaben.
 * - Prüfen: npx vitest run physikNeuQuality -t "J11LK LB2:"
 */
import type { Rng } from '../lib/rng'
import {
  emptyCoordinateScene,
  generateCoordinateSceneSvg,
  type CoordinateScene,
  type GraphObject,
} from '../lib/coordinateScene'
import { meterReadTask } from './measureTaskHelpers'
import {
  barChartTask,
  causeEffectTask,
  choicePickTask,
  coordinateClickTask,
  coordinateDrawTask,
  dragDropSortTask,
  mixedVariants,
  multiSelectTask,
  pairMatchTask,
  valueTask,
} from './taskHelpers'
import type { Fachwissen, Task, Topic } from './types'

export const PHYSIK_J11LK_LB2_NEU_TOPIC_IDS: readonly string[] = [
  'ph-j11lk-lb2-ort',
  'ph-j11lk-lb2-geschwindigkeit',
  'ph-j11lk-lb2-beschleunigung',
  'ph-j11lk-lb2-gleichungen',
  'ph-j11lk-lb3-traegheit',
  'ph-j11lk-lb3-kraft',
  'ph-j11lk-lb3-wechselwirkung',
  'ph-j11lk-lb3-anwendung',
]

// ─── Hilfsfunktionen (nur in dieser Datei) ───────────────────────────────────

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

/** Widget-Aufgaben (meterReadTask) nehmen kein Fachwissen im Input: hier anhängen. */
const withFw = (t: Task, f: Fachwissen): Task => ({ ...t, fachwissen: f })

interface McInput {
  key: string
  q: string
  correct: string
  wrong: string[]
  explanation: string
  fachwissen: Fachwissen
  instruction?: string
  visual?: string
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
      dedupeKey: `ph:j11lkn:${o.key}`,
      ...(o.visual ? { visualContent: o.visual } : {}),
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
      dedupeKey: `ph:j11lkn:${o.key}`,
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
      dedupeKey: `ph:j11lkn:${o.key}`,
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
      dedupeKey: `ph:j11lkn:${o.key}`,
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
      dedupeKey: `ph:j11lkn:${o.key}`,
      rng,
    })

/** Standardtoleranz: ganze Zahlen 0,5 % (mindestens 0,01), sonst 0,01. */
const defaultEps = (value: number): number =>
  Number.isInteger(value) ? Math.max(0.01, Math.abs(value) * 0.005) : 0.01

interface ValueInput {
  key: string
  q: string
  value: number
  unit: string
  explanation: string
  fachwissen: Fachwissen
  /** Toleranz (Standard: ganze Zahlen 0,5 %, sonst 0,01). */
  eps?: number
  /** Optionale Grafik (SVG), aus der Werte abgelesen werden. */
  visual?: string
}

const val =
  (o: ValueInput): Gen =>
  () =>
    valueTask({
      question: o.q,
      answerKind: 'decimal',
      unit: o.unit,
      value: o.value,
      solution: `${de(o.value)} ${o.unit}`,
      explanation: o.explanation,
      fachwissen: o.fachwissen,
      dedupeKey: `ph:j11lkn:${o.key}`,
      eps: o.eps ?? defaultEps(o.value),
      ...(o.visual ? { visualContent: o.visual } : {}),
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
}

const bars =
  (o: BarInput): Gen =>
  () => ({
    ...barChartTask({
      question: o.q,
      categories: o.categories,
      data: o.data,
      yMax: o.yMax,
      step: o.step,
      yLabel: o.yLabel,
      solution: o.data.map((d, i) => `${o.categories[i]}: ${de(d)}`).join('; '),
      explanation: o.explanation,
      dedupeKey: `ph:j11lkn:${o.key}`,
    }),
    fachwissen: o.fachwissen,
  })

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

/** Kraftmesser: ablesen oder auf eine berechnete Kraft einstellen. */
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
        dedupeKey: `ph:j11lkn:${o.key}`,
      }),
      o.fachwissen,
    )

interface ClickInput {
  key: string
  q: string
  x: number
  y: number
  /** Mehrere Zielpunkte (Reihenfolge egal); x/y nennt dann den ersten Punkt. */
  points?: Array<{ x: number; y: number }>
  xMin?: number
  yMin?: number
  xMax: number
  yMax: number
  cellSize?: number
  explanation: string
  fachwissen: Fachwissen
  instruction?: string
  /** Feste Markierungen im Gitter. */
  markers?: Array<{ x: number; y: number; label?: string; color?: string }>
}

const click =
  (o: ClickInput): Gen =>
  () => ({
    ...coordinateClickTask({
      question: o.q,
      x: o.x,
      y: o.y,
      ...(o.points ? { points: o.points } : {}),
      xRange: [o.xMin ?? 0, o.xMax],
      yRange: [o.yMin ?? 0, o.yMax],
      ...(o.cellSize ? { cellSize: o.cellSize } : {}),
      solution: (o.points ?? [{ x: o.x, y: o.y }]).map((p) => `(${p.x}|${p.y})`).join(', '),
      explanation: o.explanation,
      instruction: o.instruction ?? 'Tippe auf den passenden Punkt im Gitter:',
      ...(o.markers ? { markers: o.markers } : {}),
    }),
    fachwissen: o.fachwissen,
    dedupeKey: `ph:j11lkn:${o.key}`,
  })

type Pt = readonly [number, number]

const seg = (id: string, a: Pt, b: Pt, color?: string): GraphObject => ({
  id,
  kind: 'segment',
  x1: a[0],
  y1: a[1],
  x2: b[0],
  y2: b[1],
  ...(color ? { color } : {}),
})

interface DrawInput {
  key: string
  q: string
  xMin?: number
  xMax: number
  yMin?: number
  yMax: number
  /** Zellgröße in Pixeln (Standard 34). */
  cellSize?: number
  segments: ReadonlyArray<readonly [Pt, Pt]>
  solution: string
  explanation: string
  fachwissen: Fachwissen
  instruction: string
  /** Optionale Grafik (SVG) mit den gegebenen Werten. */
  visual?: string
}

/** Strecken zeichnen (Diagramme, Kraftpfeile vom Angriffspunkt aus). */
const draw =
  (o: DrawInput): Gen =>
  () => {
    const xRange: [number, number] = [o.xMin ?? 0, o.xMax]
    const yRange: [number, number] = [o.yMin ?? 0, o.yMax]
    const solutionScene: CoordinateScene = {
      xRange,
      yRange,
      cellSize: o.cellSize ?? 34,
      snap: 'integer',
      objects: o.segments.map(([a, b], i) => seg(`s${i + 1}`, a, b)),
    }
    return {
      ...coordinateDrawTask({
        question: o.q,
        solutionScene,
        solution: o.solution,
        explanation: o.explanation,
        allowedTools: ['select', 'segment', 'delete'],
        instruction: o.instruction,
        xRange,
        yRange,
        snap: 'integer',
        ...(o.visual ? { visualContent: o.visual } : {}),
      }),
      fachwissen: o.fachwissen,
      dedupeKey: `ph:j11lkn:${o.key}`,
    }
  }

interface LineDrawInput {
  key: string
  q: string
  xMax: number
  yMax: number
  cellSize?: number
  /** Vorgegebene, feste Punkte (z. B. Punkte der Ort-Zeit-Kurve). */
  fixed: ReadonlyArray<Pt>
  /** Zwei Gitterpunkte der gesuchten Geraden. */
  line: readonly [Pt, Pt]
  solution: string
  explanation: string
  fachwissen: Fachwissen
  instruction: string
}

/** Gerade (z. B. Tangente) durch zwei Gitterpunkte zeichnen; feste Punkte sind vorgegeben. */
const drawLine =
  (o: LineDrawInput): Gen =>
  () => {
    const fixedObjs: GraphObject[] = o.fixed.map((p, i) => ({
      id: `f${i + 1}`,
      kind: 'point' as const,
      x: p[0],
      y: p[1],
      fixed: true,
    }))
    const solutionScene: CoordinateScene = {
      xRange: [0, o.xMax],
      yRange: [0, o.yMax],
      cellSize: o.cellSize ?? 30,
      snap: 'integer',
      objects: [
        ...fixedObjs,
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
    const task = coordinateDrawTask({
      question: o.q,
      solutionScene,
      solution: o.solution,
      explanation: o.explanation,
      allowedTools: ['select', 'line', 'delete'],
      instruction: o.instruction,
      xRange: [0, o.xMax],
      yRange: [0, o.yMax],
      snap: 'integer',
      tol: 0.03,
    })
    const props = task.interactive!.props as { blankScene: CoordinateScene }
    props.blankScene = emptyCoordinateScene({ ...props.blankScene, objects: fixedObjs })
    return { ...task, fachwissen: o.fachwissen, dedupeKey: `ph:j11lkn:${o.key}` }
  }

interface DiagramLine {
  pts: ReadonlyArray<Pt>
  color?: string
}

/**
 * Ablese-Diagramm: Linienzüge im Gitter. Das Bild zeigt nur Gitter, Achsen und Kurven, nie Lösungswerte;
 * die Achsengrößen nennt die Aufgabe.
 */
const diagramScene = (
  xMax: number,
  yMax: number,
  lines: ReadonlyArray<DiagramLine>,
  cellSize = 28,
  yMin = 0,
): string =>
  generateCoordinateSceneSvg({
    xRange: [0, xMax],
    yRange: [yMin, yMax],
    cellSize,
    snap: 'integer',
    objects: lines.flatMap((l, li) =>
      l.pts.slice(1).map((p, i) => seg(`d${li}-${i + 1}`, l.pts[i]!, p, l.color)),
    ),
  })

/** Kurvenpunkte einer Funktion in gleichen Schritten (für geglättete Linienzüge). */
const curve = (f: (t: number) => number, t0: number, t1: number, n: number): Pt[] =>
  Array.from({ length: n + 1 }, (_, i) => {
    const t = t0 + ((t1 - t0) * i) / n
    return [t, f(t)] as const
  })

const MARK = '#c62828'

// ─── 1) Ort und Zeit: Ort-Zeit-Funktion, Bezugssystem, Ortsvektor ────────────

const FW_OR = {
  bezug: fw(
    'Ort und Zeit werden relativ zu einem Bezugssystem angegeben, das aus Ursprung, Achsenrichtung und Zeitnullpunkt besteht. Diese drei Festlegungen trifft man zu Beginn der Beschreibung; erst mit ihnen haben Ortswerte mit Vorzeichen eine Bedeutung.',
  ),
  bewegung: fw(
    'Eine Bewegung auf einer Geraden beschreibt man durch den Ort in Abhängigkeit von der Zeit. Im Ort-Zeit-Diagramm wird die Zeit waagerecht und der Ort senkrecht aufgetragen.',
  ),
  verschiebung: fw(
    'Verschiebung und zurückgelegter Weg sind verschiedene Größen. Die Verschiebung hängt nur von Anfangs- und Endort ab, der Weg vom gesamten Verlauf der Bewegung.',
  ),
  groessen: fw(
    'Ort, Verschiebung, Weg und Abstand vom Ursprung werden alle in Metern gemessen, sind aber verschiedene Größen. Welche Bedeutung sie haben, legt die jeweilige Definition fest, nicht die Einheit.',
  ),
  funktion: fw(
    'Die Ort-Zeit-Funktion s(t) ordnet jedem Zeitpunkt genau einen Ort zu. Die Verschiebung zwischen t₁ und t₂ ist Δs = s(t₂) − s(t₁) und hat ein Vorzeichen; der zurückgelegte Weg ist die Summe der Beträge aller Teilstrecken.',
  ),
  umkehr: fw(
    'Eine Richtungsumkehr zeigt sich daran, dass die Geschwindigkeit v = ds/dt ihr Vorzeichen wechselt, also an einem Hoch- oder Tiefpunkt des Graphen von s(t). Für den zurückgelegten Weg muss man deshalb am Umkehrpunkt in Teilabschnitte zerlegen und die Beträge addieren.',
  ),
  vektor: fw(
    'In der Ebene beschreibt der Ortsvektor r = (x | y) den Ort. Die Komponenten x(t) und y(t) sind getrennte Funktionen der Zeit; der Abstand vom Ursprung ist |r| = √(x² + y²), die Verschiebung ist der Differenzvektor Δr = r₂ − r₁ (komponentenweise gebildet).',
  ),
  bahn: fw(
    'Die Bahn ist die Kurve, die der Ortsvektor im Raum durchläuft. Man erhält ihre Gleichung, indem man aus den Komponentenfunktionen x(t) und y(t) die Zeit eliminiert, also t aus einer Gleichung berechnet und in die andere einsetzt.',
  ),
  diagramm: fw(
    'Im s-t-Diagramm steht waagerecht die Zeit t und senkrecht der Ort s; jeder Punkt der Kurve gehört zu einem Zeitpunkt und dem zugehörigen Ort. Das Diagramm zeigt den Ort als Funktion der Zeit, nicht die Bahn im Raum.',
  ),
  nullstelle: fw(
    'Zu welcher Zeit ein Körper an einem bestimmten Ort ist, findet man, indem man s(t) mit dem Ortswert gleichsetzt und die Gleichung nach t auflöst. Bei einer quadratischen Funktion können dabei zwei Zeitpunkte herauskommen.',
  ),
} as const

const ort: Topic['generate'] = mixedVariants(
  val({
    key: 'or-val-weg-umkehr',
    q: 'Ein Wagen wird auf einer geraden Bahn angestoßen, rollt eine Rampe hinauf und wieder hinab. Seine Ort-Zeit-Funktion ist s(t) = 6,0 m/s · t − 1,5 m/s² · t² (s in m, t in s, Ursprung am Startpunkt). Welchen Weg legt der Wagen in den ersten 5,0 s insgesamt zurück?',
    value: 19.5,
    unit: 'm',
    explanation:
      'Die Geschwindigkeit v = ds/dt = 6,0 m/s − 3,0 m/s² · t ist bei t = 2,0 s null: Dort kehrt der Wagen um, bei s(2,0 s) = 12 m − 6 m = 6,0 m. Bei t = 5,0 s ist s = 30 m − 37,5 m = −7,5 m. Weg: 6,0 m hinauf plus 6,0 m + 7,5 m = 13,5 m zurück, zusammen 19,5 m. Die Verschiebung beträgt nur −7,5 m.',
    fachwissen: FW_OR.umkehr,
  }),
  val({
    key: 'or-val-ursprung-wechsel',
    q: 'Auf einer Laborschiene wird ein Gleiter beobachtet. Im Bezugssystem A liegt der Ursprung am linken Schienenende, die Achse zeigt nach rechts, der Gleiter hat den Ort s_A = 0,30 m. Das Bezugssystem B hat seinen Ursprung 0,90 m rechts vom linken Schienenende, die Achse zeigt nach links. Welchen Ort s_B hat der Gleiter in System B? Gib den Wert in m an.',
    value: 0.6,
    unit: 'm',
    explanation:
      'Der Gleiter ist 0,30 m vom linken Schienenende entfernt, der Ursprung von B liegt 0,90 m vom Ende entfernt: Der Gleiter ist also 0,60 m links vom Ursprung von B. Da die Achse von B nach links zeigt, ist s_B = +0,60 m. Würde die Achse von B nach rechts zeigen, wäre s_B = −0,60 m.',
    fachwissen: FW_OR.bezug,
  }),
  val({
    key: 'or-val-drohne-abstand',
    q: 'Die Koordinaten einer Drohne über einer Wiese sind x(t) = 1,25 m/s · t und y(t) = 4,0 m + 2,0 m/s · t (x waagerecht, y senkrecht nach oben, Ursprung am Boden). Welchen Abstand vom Ursprung hat die Drohne zur Zeit t = 4,0 s?',
    value: 13,
    unit: 'm',
    explanation:
      'Bei t = 4,0 s ist x = 1,25 m/s · 4,0 s = 5,0 m und y = 4,0 m + 8,0 m = 12,0 m. Der Ortsvektor ist r = (5,0 | 12,0) m, sein Betrag |r| = √(5,0² + 12,0²) m = √169 m = 13 m.',
    fachwissen: FW_OR.vektor,
  }),
  click({
    key: 'or-click-roboter-endort',
    q: 'Ein Messroboter startet im Koordinatensystem einer Halle (1 Kästchen = 1 m) am Ort r₀ = (2 | 1). Er führt nacheinander die Verschiebungen (4 | 2), dann (−3 | 3) und dann (1 | −4) aus. Tippe auf den Ort, an dem er am Ende steht.',
    x: 4,
    y: 2,
    xMax: 8,
    yMax: 8,
    explanation:
      'Verschiebungen addiert man komponentenweise: Δr = (4 − 3 + 1 | 2 + 3 − 4) = (2 | 1). Der Endort ist r = r₀ + Δr = (2 + 2 | 1 + 1) = (4 | 2). Die Zwischenorte sind (6 | 3) und (3 | 6); sie sind für den Endort unwichtig.',
    fachwissen: FW_OR.vektor,
  }),
  click({
    key: 'or-click-parabel-orte',
    q: 'Für einen Körper gilt die Ort-Zeit-Funktion s(t) = 4,0 m/s · t − 1,0 m/s² · t². Trage in das s-t-Diagramm (t in s waagerecht, s in m senkrecht) die drei Punkte für die Zeiten t = 1 s, t = 2 s und t = 3 s ein.',
    x: 1,
    y: 3,
    points: [
      { x: 1, y: 3 },
      { x: 2, y: 4 },
      { x: 3, y: 3 },
    ],
    xMax: 5,
    yMax: 5,
    cellSize: 40,
    instruction: 'Tippe die drei Punkte im Gitter an:',
    explanation:
      'Einsetzen: s(1 s) = 4 m − 1 m = 3 m, s(2 s) = 8 m − 4 m = 4 m, s(3 s) = 12 m − 9 m = 3 m. Die Punkte (1 | 3), (2 | 4) und (3 | 3) liegen auf einer nach unten geöffneten Parabel mit dem Scheitel bei t = 2 s.',
    fachwissen: FW_OR.diagramm,
  }),
  mc({
    key: 'or-mc-eindeutig',
    q: 'Welche Eigenschaft muss eine Funktion s(t) haben, damit sie die Bewegung eines Körpers entlang einer Geraden beschreiben kann?',
    correct: 'Zu jedem Zeitpunkt gehört genau ein Ort; zu einem Ort können mehrere Zeitpunkte gehören.',
    wrong: [
      'Zu jedem Ort gehört genau ein Zeitpunkt, der Körper darf also nie umkehren.',
      'Der Ort muss mit der Zeit ständig zunehmen, weil die Zeit nur vorwärts läuft.',
      'Zu jedem Zeitpunkt können mehrere Orte gehören, wenn der Körper schnell genug ist.',
    ],
    explanation:
      'Ein Körper ist zu einer Zeit nur an einem Ort; deshalb ist s(t) eine Funktion der Zeit. Kehrt er um oder kommt er zurück, ist er zu verschiedenen Zeiten am selben Ort. Der Graph darf daher Hoch- und Tiefpunkte haben, aber keine senkrechten Sprünge in der Zeit.',
    fachwissen: FW_OR.bewegung,
  }),
  mc({
    key: 'or-mc-verschiebung-vorzeichen',
    q: 'Ein Körper ist zur Zeit t₁ am Ort s₁ = +3,0 m und zur späteren Zeit t₂ am Ort s₂ = −2,0 m (Achse nach rechts). Welche Aussage über die Verschiebung Δs = s₂ − s₁ stimmt?',
    correct: 'Δs = −5,0 m: Der Körper wurde um 5,0 m in negative Richtung verschoben.',
    wrong: [
      'Δs = +5,0 m: Verschiebungen sind Beträge und daher nie negativ.',
      'Δs = +1,0 m: Man erhält sie als Summe der beiden Ortswerte.',
      'Δs = −1,0 m: Der Körper ist jetzt näher am Ursprung als vorher.',
    ],
    explanation:
      'Die Verschiebung ist die Differenz Endort minus Anfangsort: −2,0 m − 3,0 m = −5,0 m. Das Vorzeichen gibt die Richtung an. Der zurückgelegte Weg kann größer als 5,0 m sein, wenn der Körper zwischendurch umgekehrt ist; die Verschiebung hängt nur von Anfangs- und Endort ab.',
    fachwissen: FW_OR.verschiebung,
  }),
  multi({
    key: 'or-multi-bezugssystem',
    q: 'Ein Körper bewegt sich auf einer Geraden. Welche Aussagen über Bezugssysteme und Ortsangaben sind richtig?',
    correct: [
      'Verschiebt man den Ursprung, ändern sich alle Ortswerte um denselben Betrag, die Verschiebung Δs zwischen zwei Zeitpunkten bleibt gleich.',
      'Kehrt man die Richtung der Achse um, wechseln alle Ortswerte ihr Vorzeichen.',
      'Der Zeitnullpunkt darf beliebig gewählt werden; er verschiebt nur den Graphen von s(t) entlang der Zeitachse.',
    ],
    wrong: [
      'Der Ort eines Körpers ist eine Eigenschaft des Körpers selbst und hängt nicht davon ab, welches Bezugssystem man wählt.',
      'Der zurückgelegte Weg und der Betrag der Verschiebung sind immer gleich, egal ob der Körper zwischendurch umkehrt.',
    ],
    explanation:
      'Ortskoordinaten gelten nur im gewählten Bezugssystem. Eine Ursprungsverschiebung addiert zu allen Orten dieselbe Konstante, die in der Differenz herausfällt. Eine umgekehrte Achse ändert die Vorzeichen. Der Zeitnullpunkt verschiebt den Graphen waagerecht. Weg und Verschiebungsbetrag sind nur ohne Richtungsumkehr gleich.',
    fachwissen: FW_OR.bezug,
  }),
  pairs({
    key: 'or-pairs-begriffe',
    q: 'Ordne jeder Größe die passende Beschreibung zu.',
    pairs: [
      ['Ort s(t)', 'Lage zur Zeit t, gemessen vom gewählten Ursprung aus (mit Vorzeichen)'],
      ['Verschiebung Δs', 'Differenz s(t₂) − s(t₁), unabhängig vom Weg dazwischen'],
      ['Zurückgelegter Weg', 'Summe der Beträge aller Teilstrecken, nie negativ'],
      ['Betrag |r| des Ortsvektors', 'Entfernung des Körpers vom Ursprung des Bezugssystems'],
    ],
    extra: 'Änderungsrate des Ortes, also seine Ableitung nach der Zeit',
    explanation:
      'Der Ort ist eine Koordinate mit Vorzeichen. Die Verschiebung ist die Differenz zweier Orte. Der Weg addiert alle Teilstrecken als Beträge. |r| = √(x² + y²) ist die Entfernung vom Ursprung. Die Änderungsrate des Ortes ist die Geschwindigkeit, keine der vier Größen.',
    fachwissen: FW_OR.groessen,
  }),
  sort({
    key: 'or-sort-abstand-ursprung',
    q: 'Vier Körper haben zur selben Zeit die angegebenen Ortsvektoren (in m). Ordne sie nach ihrem Abstand vom Ursprung, beginne mit dem größten Abstand.',
    labels: ['r = (−5 | 12) m', 'r = (6 | 8) m', 'r = (−3 | −4) m', 'r = (2 | −1) m'],
    explanation:
      'Der Abstand ist |r| = √(x² + y²): √(25 + 144) m = 13 m, √(36 + 64) m = 10 m, √(9 + 16) m = 5 m und √(4 + 1) m ≈ 2,2 m. Die Vorzeichen der Komponenten spielen für den Abstand keine Rolle.',
    fachwissen: FW_OR.vektor,
  }),
  cause({
    key: 'or-cause-bezug-aenderung',
    q: 'Für die Beschreibung einer Bewegung wird das Bezugssystem geändert. Ordne jeder Änderung die Folge für die Messwerte zu.',
    pairs: [
      [
        'Der Ursprung wird um 2 m in positive Richtung verschoben.',
        'Alle Orte werden um 2 m kleiner; Verschiebungen bleiben gleich.',
      ],
      [
        'Die Richtung der Achse wird umgekehrt.',
        'Alle Orte wechseln ihr Vorzeichen; die Beträge der Verschiebungen bleiben gleich.',
      ],
      [
        'Der Zeitnullpunkt wird auf einen um 5 s späteren Zeitpunkt gelegt.',
        'Der s-t-Graph liegt um 5 s weiter links; alle Orte bleiben gleich.',
      ],
    ],
    extra: 'Die Geschwindigkeit des Körpers ändert sich, weil sich die Orte ändern.',
    leftTitle: 'Änderung',
    rightTitle: 'Folge',
    explanation:
      'Liegt der neue Ursprung 2 m weiter rechts, ist jeder Ort um 2 m kleiner. Eine umgekehrte Achse kehrt alle Vorzeichen um. Bei einem später gelegten Zeitnullpunkt gilt t′ = t − 5 s; derselbe Zustand tritt bei einem um 5 s kleineren t′ auf, der Graph rutscht nach links. Die Geschwindigkeit der Bewegung selbst bleibt (bis auf das Vorzeichen) erhalten.',
    fachwissen: FW_OR.bezug,
  }),
  bars({
    key: 'or-bars-ort-parabel',
    q: 'Ein Körper bewegt sich nach s(t) = 2,0 m + 1,0 m/s² · t². Zeichne ein Säulendiagramm der Orte für t = 0 s, 1 s, 2 s, 3 s und 4 s.',
    categories: ['t = 0 s', 't = 1 s', 't = 2 s', 't = 3 s', 't = 4 s'],
    data: [2, 3, 6, 11, 18],
    yMax: 20,
    step: 1,
    yLabel: 'Ort s in m',
    explanation:
      'Einsetzen ergibt s(0) = 2 m, s(1 s) = 3 m, s(2 s) = 6 m, s(3 s) = 11 m und s(4 s) = 18 m. Die Zuwächse pro Sekunde (1, 3, 5, 7 m) wachsen: Der Körper wird schneller.',
    fachwissen: FW_OR.funktion,
  }),
  val({
    key: 'or-val-nullstelle',
    q: 'Ein Körper bewegt sich nach s(t) = 12 m − 8,0 m/s · t + 1,0 m/s² · t² (s in m, t in s). Zu welcher Zeit passiert er den Ursprung zum ersten Mal? Gib die Zeit in s an.',
    value: 2,
    unit: 's',
    explanation:
      'Aus s(t) = 0 folgt t² − 8t + 12 = 0, also (t − 2)(t − 6) = 0 mit den Lösungen t = 2 s und t = 6 s. Das erste Mal ist er bei t = 2 s am Ursprung. Dazwischen liegt er auf der negativen Seite; bei t = 4 s hat er mit s = −4 m seinen tiefsten Wert.',
    fachwissen: FW_OR.nullstelle,
  }),
  mc({
    key: 'or-mc-ortsvektor-bahn',
    q: 'Der Ortsvektor eines Körpers ist r(t) = (2,0 m/s · t | 5,0 m − 1,0 m/s · t). Welche Aussage über seine Bahn stimmt?',
    correct: 'Die Bahn ist eine Gerade mit der Gleichung y = 5,0 m − 0,5 · x.',
    wrong: [
      'Die Bahn ist eine Parabel, weil x(t) und y(t) beide von der Zeit abhängen.',
      'Die Bahn ist eine Gerade mit der Gleichung y = 5,0 m + 0,5 · x.',
      'Die Bahn ist ein Kreis um den Punkt (0 | 5,0 m).',
    ],
    explanation:
      'Aus x = 2,0 m/s · t folgt t = x / (2,0 m/s). Eingesetzt in y: y = 5,0 m − 1,0 m/s · x / (2,0 m/s) = 5,0 m − 0,5 · x. Beide Komponenten wachsen bzw. fallen linear mit t, deshalb ist die Bahn eine fallende Gerade durch (0 | 5,0 m).',
    fachwissen: FW_OR.bahn,
  }),
  multi({
    key: 'or-multi-parabel-aussagen',
    q: 'Für einen Körper gilt s(t) = 4,0 m/s · t − 1,0 m/s² · t² (s in m, t in s). Welche Aussagen über die ersten 4 s sind richtig?',
    correct: [
      'Bei t = 2,0 s kehrt er um; sein Ort ist dann 4,0 m.',
      'Bei t = 4,0 s ist er wieder am Ursprung.',
      'Seine Verschiebung von t = 0 s bis t = 4,0 s ist null, sein zurückgelegter Weg beträgt 8,0 m.',
    ],
    wrong: [
      'Er bewegt sich die gesamten 4 s in die positive Richtung.',
      'Wegen s(4,0 s) = 0 ist auch sein zurückgelegter Weg in dieser Zeit null.',
    ],
    explanation:
      'v = ds/dt = 4,0 m/s − 2,0 m/s² · t ist bei t = 2,0 s null und wechselt dort das Vorzeichen: Umkehr bei s = 8 m − 4 m = 4,0 m. Bei t = 4,0 s ist s = 16 m − 16 m = 0. Hin 4,0 m, zurück 4,0 m: Weg 8,0 m, Verschiebung 0.',
    fachwissen: FW_OR.umkehr,
  }),
  mc({
    key: 'or-mc-nulldurchgang',
    q: 'Im s-t-Diagramm (t in s waagerecht, s in m senkrecht) schneidet die Kurve die Zeitachse bei t = 4 s von oben nach unten. Was bedeutet das für die Bewegung?',
    correct: 'Bei t = 4 s ist der Körper am Ursprung und bewegt sich in die negative Richtung.',
    wrong: [
      'Bei t = 4 s steht der Körper still, weil sich der Graph nicht mehr nach oben bewegt.',
      'Bei t = 4 s hat der Körper die größte Entfernung vom Ursprung erreicht.',
      'Bei t = 4 s ist die Geschwindigkeit null und die Bewegung endet.',
    ],
    explanation:
      'Ein Schnitt mit der Zeitachse heißt s = 0: Der Körper ist am Ursprung. Verläuft die Kurve dort von oben nach unten, fällt s, die Steigung ist negativ und der Körper bewegt sich in die negative Richtung. Stillstand würde eine waagerechte Tangente bedeuten.',
    fachwissen: FW_OR.diagramm,
  }),
)

// ─── 2) Geschwindigkeit: v = ds/dt, Tangente, Durchschnitt und Moment ────────

const FW_GE = {
  durchschnitt: fw(
    'Die Durchschnittsgeschwindigkeit in einem Zeitintervall ist v̄ = Δs/Δt, im s-t-Diagramm die Steigung der Sekante durch Anfangs- und Endpunkt. Sie sagt nichts darüber aus, wie sich die Geschwindigkeit innerhalb des Intervalls verändert.',
  ),
  ableiten: fw(
    'Für Potenzfunktionen gilt (c · tⁿ)′ = n · c · tⁿ⁻¹; eine Konstante fällt beim Ableiten weg, und eine Summe wird summandenweise abgeleitet. Die Einheit der Ableitung ist die Einheit des Ortes geteilt durch die Einheit der Zeit.',
  ),
  vektor: fw(
    'In der Ebene gilt v = (vₓ | v_y) mit vₓ = dx/dt und v_y = dy/dt. Der Betrag der Geschwindigkeit ist |v| = √(vₓ² + v_y²); die beiden Komponenten werden unabhängig voneinander abgeleitet.',
  ),
  vorzeichen: fw(
    'Die Geschwindigkeit v = ds/dt ist die Steigung des s-t-Graphen. Ihr Vorzeichen gibt die Richtung relativ zur gewählten Achse an, ihr Betrag |v| ist das Tempo.',
  ),
  sekante: fw(
    'Eine Sekante schneidet die Kurve in zwei Punkten; ihre Steigung ist der Quotient der Koordinatendifferenzen Δs und Δt. Wählt man den zweiten Punkt immer näher am ersten, verändert sich die Lage der Geraden.',
  ),
  begriff: fw(
    'Geschwindigkeit beschreibt, wie schnell und in welche Richtung sich der Ort ändert. Man unterscheidet die Geschwindigkeit in einem Zeitintervall von der Geschwindigkeit zu einem einzelnen Zeitpunkt.',
  ),
  vektorAllg: fw(
    'Bei einer Bewegung in der Ebene beschreibt man den Ort durch zwei Komponentenfunktionen. Die Geschwindigkeit ist wie auf der Geraden eine Änderungsrate, aber nun eine vektorielle Größe mit Betrag und Richtung.',
  ),
  steigung: fw(
    'Die Steigung einer Geraden liest man an zwei ihrer Punkte ab: m = Δs/Δt. Im s-t-Diagramm hat sie die Einheit m/s, im Diagramm gemessen in Metern pro Sekunde, nicht in Kästchen.',
  ),
  tangente: fw(
    'Die Tangente berührt die Kurve im gewählten Punkt und hat dort die Steigung v(t₀). Eine Gerade mit der Steigung m durch den Punkt (t₀ | s₀) hat die Gleichung s = s₀ + m · (t − t₀).',
  ),
} as const

const geschwindigkeit: Topic['generate'] = mixedVariants(
  val({
    key: 'ge-val-kubisch',
    q: 'Ein Prototyp einer Magnetbahn fährt auf gerader Strecke an. Sein Ort ist s(t) = 0,10 m/s³ · t³ + 1,5 m/s · t (s in m, t in s). Welche Momentangeschwindigkeit hat er zur Zeit t = 5,0 s?',
    value: 9,
    unit: 'm/s',
    explanation:
      'Ableiten: v(t) = 0,30 m/s³ · t² + 1,5 m/s. Bei t = 5,0 s ist v = 0,30 · 25 m/s + 1,5 m/s = 7,5 m/s + 1,5 m/s = 9,0 m/s. Der konstante Summand 1,5 m/s ist die Anfangsgeschwindigkeit bei t = 0.',
    fachwissen: FW_GE.ableiten,
  }),
  val({
    key: 'ge-val-sekante-moment',
    q: 'Ein Achterbahnwagen fährt im Anfahrabschnitt nach s(t) = 0,40 m/s² · t². Um wie viel ist seine Momentangeschwindigkeit bei t = 5,0 s größer als seine Durchschnittsgeschwindigkeit im Intervall von t = 1,0 s bis t = 5,0 s? Gib die Differenz in m/s an.',
    value: 1.6,
    unit: 'm/s',
    explanation:
      'Momentan: v(t) = 0,80 m/s² · t, also v(5,0 s) = 4,0 m/s. Durchschnitt: s(5,0 s) = 10,0 m, s(1,0 s) = 0,40 m, also v̄ = 9,6 m : 4,0 s = 2,4 m/s. Differenz 4,0 m/s − 2,4 m/s = 1,6 m/s. Die Durchschnittsgeschwindigkeit entspricht hier der Momentangeschwindigkeit in der Mitte des Intervalls (t = 3,0 s: 2,4 m/s).',
    fachwissen: FW_GE.durchschnitt,
  }),
  val({
    key: 'ge-val-tangente-diagramm',
    q: 'Das Diagramm zeigt die Ort-Zeit-Kurve eines Wagens (t in s waagerecht, s in m senkrecht) und in Rot die Tangente an die Kurve im Punkt bei t = 4 s. Welche Momentangeschwindigkeit hat der Wagen bei t = 4 s?',
    visual: diagramScene(
      6,
      18,
      [
        { pts: curve((t) => 0.5 * t * t, 0, 6, 24) },
        {
          pts: [
            [2, 0],
            [6, 16],
          ],
          color: MARK,
        },
      ],
      24,
    ),
    value: 4,
    unit: 'm/s',
    explanation:
      'Die rote Tangente läuft durch die Gitterpunkte (2 s | 0 m) und (6 s | 16 m). Ihre Steigung ist Δs/Δt = 16 m : 4 s = 4,0 m/s. Das ist die Momentangeschwindigkeit bei t = 4 s. Die Sekante vom Ursprung zum Kurvenpunkt bei t = 4 s (8 m : 4 s = 2,0 m/s) wäre dagegen die Durchschnittsgeschwindigkeit seit dem Start.',
    fachwissen: FW_GE.steigung,
  }),
  drawLine({
    key: 'ge-draw-tangente',
    q: 'Der Ort eines Körpers ist s(t) = 1,0 m/s² · t². Die Punkte im Diagramm (t in s waagerecht, s in m senkrecht) liegen auf seiner Ort-Zeit-Kurve. Zeichne die Tangente an die Kurve bei t = 2,0 s als Gerade.',
    xMax: 4,
    yMax: 16,
    cellSize: 28,
    fixed: [
      [0, 0],
      [1, 1],
      [2, 4],
      [3, 9],
      [4, 16],
    ],
    line: [
      [1, 0],
      [3, 8],
    ],
    solution: 'Gerade durch (1|0), (2|4) und (3|8)',
    explanation:
      'Die Geschwindigkeit ist v(t) = 2,0 m/s² · t, bei t = 2,0 s also 4,0 m/s: Die Tangente hat die Steigung 4 und geht durch den Kurvenpunkt (2 | 4). Ihre Gleichung ist s = 4 m + 4,0 m/s · (t − 2 s). Zwei Gitterpunkte darauf sind (1 | 0) und (3 | 8). Die Sekante durch (0 | 0) und (4 | 16) hat zwar ebenfalls die Steigung 4 (bei einer Parabel ist die Tangente in der Intervallmitte parallel zur Sekante), sie ist aber keine Tangente: Bei t = 2 s liegt sie 4 m über dem Kurvenpunkt.',
    fachwissen: FW_GE.tangente,
    instruction: 'Zeichne eine Gerade durch zwei Gitterpunkte:',
  }),
  val({
    key: 'ge-val-vektor-betrag',
    q: 'Die Laufkatze eines Hafenkrans fährt waagerecht nach x(t) = 0,030 m/s² · t², gleichzeitig wird die Last mit y(t) = 0,80 m/s · t abgesenkt (y als Strecke nach unten gemessen). Welchen Betrag hat die Geschwindigkeit der Last relativ zum Kran zur Zeit t = 10 s?',
    value: 1,
    unit: 'm/s',
    explanation:
      'Ableiten: vₓ = 0,060 m/s² · t, bei t = 10 s also 0,60 m/s; v_y = 0,80 m/s (konstant). Betrag |v| = √(0,60² + 0,80²) m/s = √1,00 m/s = 1,0 m/s. Der Betrag ist kleiner als die Summe 1,4 m/s der Komponenten.',
    fachwissen: FW_GE.vektor,
  }),
  val({
    key: 'ge-val-zeit-fuer-v',
    q: 'Ein Raketenschlitten auf einer Teststrecke bewegt sich nach s(t) = 0,25 m/s³ · t³ (s in m, t in s). Zu welcher Zeit erreicht er die Geschwindigkeit 12 m/s? Gib die Zeit in s an.',
    value: 4,
    unit: 's',
    explanation:
      'Ableiten: v(t) = 0,75 m/s³ · t². Aus 12 m/s = 0,75 m/s³ · t² folgt t² = 16 s² und damit t = 4,0 s (die negative Lösung −4 s liegt vor dem Start). Zum Vergleich: Die Durchschnittsgeschwindigkeit bis dahin beträgt s(4 s) : 4 s = 16 m : 4 s = 4,0 m/s.',
    fachwissen: FW_GE.ableiten,
  }),
  mc({
    key: 'ge-mc-sekante-tangente',
    q: 'Man bestimmt die Durchschnittsgeschwindigkeit Δs/Δt in Zeitintervallen, die alle bei demselben Zeitpunkt t₀ beginnen und immer kürzer werden. Wogegen strebt dieser Wert für Δt → 0?',
    correct: 'Gegen die Momentangeschwindigkeit zur Zeit t₀, also die Steigung der Tangente.',
    wrong: [
      'Gegen null, weil in einem sehr kurzen Zeitintervall kaum Weg zurückgelegt wird.',
      'Gegen den Mittelwert aus Anfangs- und Endgeschwindigkeit des gesamten Vorgangs.',
      'Gegen die größte Geschwindigkeit, die der Körper in der ganzen Bewegung erreicht.',
    ],
    explanation:
      'Zähler Δs und Nenner Δt gehen beide gegen null, ihr Quotient aber nicht: Die Sekante durch zwei Kurvenpunkte wird zur Tangente im Punkt bei t₀, und ihre Steigung ist die Momentangeschwindigkeit ds/dt. Genau diese Grenzwertbildung ist die Ableitung.',
    fachwissen: FW_GE.sekante,
  }),
  mc({
    key: 'ge-mc-vorzeichen-fallend',
    q: 'Im s-t-Diagramm eines Körpers verläuft die Kurve bei t = 3 s fallend und wird dabei immer flacher. Was gilt bei t = 3 s?',
    correct: 'Die Geschwindigkeit ist negativ und ihr Betrag nimmt ab: Der Körper wird in negativer Richtung langsamer.',
    wrong: [
      'Die Geschwindigkeit ist positiv, weil die Zeit zunimmt und sich der Körper vorwärts bewegt.',
      'Die Geschwindigkeit ist negativ und ihr Betrag nimmt zu: Der Körper wird in negativer Richtung schneller.',
      'Die Geschwindigkeit ist null, weil die Kurve flacher wird und der Körper deshalb ruht.',
    ],
    explanation:
      'Fällt der Graph, ist die Steigung und damit v negativ. Wird er flacher, wird die Steigung betragsmäßig kleiner: Der Betrag der Geschwindigkeit nimmt ab, der Körper bremst in negativer Richtung ab. Ruhe wäre erst bei einer waagerechten Tangente erreicht.',
    fachwissen: FW_GE.vorzeichen,
  }),
  mc({
    key: 'ge-mc-hochpunkt',
    q: 'Der Graph von s(t) eines Körpers hat bei t = 2,0 s einen Hochpunkt. Was folgt daraus für die Bewegung?',
    correct: 'Bei t = 2,0 s ist v = 0, und v wechselt dort das Vorzeichen: Der Körper kehrt um.',
    wrong: [
      'Bei t = 2,0 s hat der Körper seine größte Geschwindigkeit, weil der Graph dort am höchsten liegt.',
      'Bei t = 2,0 s ist der Körper am Ursprung angekommen, weil die Kurve nicht weiter steigt.',
      'Bei t = 2,0 s ist die Beschleunigung null, weil sich die Geschwindigkeit nicht ändert.',
    ],
    explanation:
      'Am Hochpunkt ist die Tangente waagerecht, also ds/dt = 0. Davor steigt der Graph (v > 0), danach fällt er (v < 0): Die Bewegungsrichtung kehrt sich um. Die Beschleunigung ist dabei im Allgemeinen nicht null, denn v ändert sich beim Vorzeichenwechsel.',
    fachwissen: FW_GE.vorzeichen,
  }),
  mc({
    key: 'ge-mc-runde-mittelwerte',
    q: 'Ein Rennrad fährt auf einer geschlossenen Bahn eine Runde von 400 m Länge in 80 s und kommt wieder am Startpunkt an. Was gilt für die mittlere Geschwindigkeit v̄ = Δr/Δt (Verschiebung durch Zeit) und die mittlere Bahngeschwindigkeit (Weg durch Zeit)?',
    correct: 'v̄ ist null, weil die Verschiebung null ist; die mittlere Bahngeschwindigkeit beträgt 5,0 m/s.',
    wrong: [
      'Beide Werte betragen 5,0 m/s, weil bei Geschwindigkeiten nur der Betrag eine Rolle spielt.',
      'Beide Werte sind null, weil Start und Ziel am selben Ort liegen und sich alles aufhebt.',
      'v̄ beträgt 5,0 m/s, die mittlere Bahngeschwindigkeit ist dagegen null, weil die Bahn zum Startpunkt zurückführt.',
    ],
    explanation:
      'Die Verschiebung Δr = r_Ziel − r_Start ist null, also auch v̄ = Δr/Δt = 0. Der zurückgelegte Weg ist 400 m; die mittlere Bahngeschwindigkeit ist 400 m : 80 s = 5,0 m/s. Beide Größen unterscheiden sich, sobald der Weg nicht geradlinig ist oder der Körper umkehrt.',
    fachwissen: FW_GE.durchschnitt,
  }),
  multi({
    key: 'ge-multi-moment',
    q: 'Welche Aussagen über die Momentangeschwindigkeit eines Körpers auf einer Geraden sind richtig?',
    correct: [
      'Sie ist die Ableitung ds/dt der Ort-Zeit-Funktion nach der Zeit.',
      'Bei einer gleichförmigen Bewegung stimmt sie in jedem Zeitintervall mit der Durchschnittsgeschwindigkeit überein.',
      'Sie kann null sein, obwohl sich der Körper davor und danach bewegt.',
    ],
    wrong: [
      'Man erhält sie, indem man den Gesamtweg durch die Gesamtzeit teilt.',
      'Sie ist immer positiv, weil Geschwindigkeiten Beträge sind.',
    ],
    explanation:
      'v = ds/dt ist die Steigung der Tangente. Bei konstanter Steigung (Gerade) ist sie in jedem Intervall gleich der Sekantensteigung. In einem Umkehrpunkt ist v = 0, auch wenn der Körper vorher und nachher in Bewegung ist. Gesamtweg durch Gesamtzeit ist die mittlere Bahngeschwindigkeit. Als Vektorkomponente auf der Geraden hat v ein Vorzeichen.',
    fachwissen: FW_GE.begriff,
  }),
  multi({
    key: 'ge-multi-vektor-geschwindigkeit',
    q: 'Ein Körper bewegt sich in der Ebene mit dem Ortsvektor r(t) = (x(t) | y(t)). Welche Aussagen über seine Geschwindigkeit sind richtig?',
    correct: [
      'Die Komponenten sind vₓ = dx/dt und v_y = dy/dt.',
      'Der Betrag ist |v| = √(vₓ² + v_y²).',
      'Der Geschwindigkeitsvektor zeigt in Richtung der Tangente an die Bahn.',
    ],
    wrong: [
      'Der Betrag ist die Summe |vₓ| + |v_y| der Beträge der Komponenten.',
      'vₓ und v_y müssen gleich groß sein, sonst bewegt sich der Körper nicht geradlinig.',
    ],
    explanation:
      'Jede Komponente des Ortsvektors wird für sich nach der Zeit abgeleitet. Die Komponenten stehen senkrecht aufeinander, der Betrag folgt aus dem Satz des Pythagoras und ist kleiner als die Summe der Komponentenbeträge. Der Vektor v berührt die Bahn. Für eine gerade Bahn muss nur das Verhältnis vₓ : v_y konstant sein, nicht vₓ = v_y.',
    fachwissen: FW_GE.vektorAllg,
  }),
  pairs({
    key: 'ge-pairs-ableiten',
    q: 'Ordne jeder Ort-Zeit-Funktion s(t) die zugehörige Geschwindigkeit v(t) zu (Zahlenwerte in SI-Einheiten).',
    pairs: [
      ['s(t) = 3t + 2', 'v(t) = 3'],
      ['s(t) = 3t²', 'v(t) = 6t'],
      ['s(t) = 4t³ − t', 'v(t) = 12t² − 1'],
      ['s(t) = 5 − 2t', 'v(t) = −2'],
    ],
    extra: 'v(t) = 3t³',
    explanation:
      'Konstanten fallen beim Ableiten weg: (3t + 2)′ = 3. Potenzregel: (3t²)′ = 6t, (4t³ − t)′ = 12t² − 1. Bei s = 5 − 2t ist die Steigung −2: Der Körper bewegt sich in negative Richtung. Der Term 3t³ ist keine Ableitung einer der vier Funktionen.',
    fachwissen: FW_GE.ableiten,
  }),
  sort({
    key: 'ge-sort-moment-betrag',
    q: 'Ein Körper bewegt sich nach s(t) = 6,0 m/s · t − 1,0 m/s² · t². Ordne die Zeitpunkte nach dem Betrag der Momentangeschwindigkeit, beginne mit dem größten Betrag.',
    labels: ['t = 0 s', 't = 1 s', 't = 4 s', 't = 3 s'],
    explanation:
      'Ableiten: v(t) = 6,0 m/s − 2,0 m/s² · t. Das ergibt v(0) = 6,0 m/s, v(1 s) = 4,0 m/s, v(4 s) = −2,0 m/s und v(3 s) = 0. Die Beträge sind 6, 4, 2 und 0 m/s. Bei t = 3 s kehrt der Körper um; bei t = 4 s bewegt er sich schon in negativer Richtung.',
    fachwissen: FW_GE.ableiten,
  }),
  cause({
    key: 'ge-cause-st-verlauf',
    q: 'Ordne jeder Beobachtung am s-t-Diagramm die Folgerung für die Bewegung zu.',
    pairs: [
      [
        'Die Kurve steigt von links nach rechts immer steiler an.',
        'Die Geschwindigkeit nimmt zu; der Körper bewegt sich in positive Richtung.',
      ],
      [
        'Die Kurve verläuft in einem Zeitabschnitt waagerecht.',
        'Der Körper ruht in diesem Zeitabschnitt.',
      ],
      [
        'Die Kurve ist eine fallende Gerade.',
        'Der Körper bewegt sich gleichförmig in negative Richtung.',
      ],
    ],
    extra: 'Der Körper befindet sich im Ursprung des Bezugssystems.',
    leftTitle: 'Beobachtung',
    rightTitle: 'Folgerung',
    explanation:
      'Die Steigung des s-t-Graphen ist die Geschwindigkeit. Eine immer steilere steigende Kurve bedeutet wachsendes positives v. Eine waagerechte Strecke hat Steigung null: Der Körper ruht. Eine fallende Gerade hat konstante negative Steigung. Wo der Körper ist, liest man an der Höhe des Graphen ab, nicht an seiner Steigung.',
    fachwissen: FW_GE.vorzeichen,
  }),
  bars({
    key: 'ge-bars-v-kubisch',
    q: 'Ein Körper bewegt sich nach s(t) = (1/3) m/s³ · t³ (s in m, t in s). Zeichne ein Säulendiagramm seiner Momentangeschwindigkeit zu den Zeiten t = 1 s, 2 s, 3 s und 4 s.',
    categories: ['t = 1 s', 't = 2 s', 't = 3 s', 't = 4 s'],
    data: [1, 4, 9, 16],
    yMax: 16,
    step: 1,
    yLabel: 'Geschwindigkeit in m/s',
    explanation:
      'Ableiten: v(t) = 1,0 m/s³ · t². Das ergibt 1 m/s, 4 m/s, 9 m/s und 16 m/s. Die Geschwindigkeit wächst quadratisch, der Zuwachs pro Sekunde (3, 5, 7 m/s) steigt: Der Körper wird zunehmend stärker beschleunigt.',
    fachwissen: FW_GE.ableiten,
  }),
)

// ─── 3) Beschleunigung: a = dv/dt, Fläche unter dem a-t-Diagramm ─────────────

const FW_BE = {
  ableitung: fw(
    'Die Momentanbeschleunigung ist die Ableitung der Geschwindigkeit nach der Zeit: a(t) = dv/dt = d²s/dt². Im v-t-Diagramm ist sie die Steigung der Tangente; bei konstantem a ist der v-t-Graph eine Gerade.',
  ),
  flaeche: fw(
    'Die Fläche zwischen dem Graphen im a-t-Diagramm und der Zeitachse ist die Geschwindigkeitsänderung Δv = ∫ a dt. Flächen unterhalb der Achse zählen negativ. Die Geschwindigkeit zu einem späteren Zeitpunkt ist v = v₀ + Δv.',
  ),
  vorzeichen: fw(
    'Das Vorzeichen von a gilt relativ zur gewählten Achsenrichtung: a > 0 bedeutet, dass die Geschwindigkeitsänderung in Richtung der Achse zeigt. Ob ein Körper schneller oder langsamer wird, hängt von v und a gemeinsam ab.',
  ),
  begriff: fw(
    'Beschleunigung beschreibt die Änderung der Geschwindigkeit. Wie bei der Geschwindigkeit unterscheidet man den Mittelwert über ein Intervall vom Wert zu einem einzelnen Zeitpunkt.',
  ),
  vektor: fw(
    'In der Ebene ist a = (aₓ | a_y) mit aₓ = dvₓ/dt und a_y = dv_y/dt. Die mittlere Beschleunigung ist ā = Δv/Δt mit dem Differenzvektor Δv = v₂ − v₁; sein Betrag folgt aus |Δv| = √(Δvₓ² + Δv_y²).',
  ),
  exp: fw(
    'Für v(t) = v₀ · e^(−k·t) gilt a(t) = −k · v(t). Die Beschleunigung ist also proportional zur momentanen Geschwindigkeit, und die e-Funktion bleibt beim Ableiten bis auf den Faktor −k erhalten.',
  ),
  kruemmung: fw(
    'Die Krümmung des s-t-Graphen gehört zur Beschleunigung a = d²s/dt². Sie beschreibt, wie sich die Steigung des Graphen von Punkt zu Punkt ändert.',
  ),
  umwandeln: fw(
    'Aus dem v-t-Diagramm entsteht das a-t-Diagramm über die Steigung. Ein geradliniger Abschnitt mit der Steigung m ergibt im a-t-Diagramm eine waagerechte Strecke bei a = m, ein Knick im v-t-Diagramm einen Sprung im a-t-Diagramm.',
  ),
} as const

const beschleunigung: Topic['generate'] = mixedVariants(
  val({
    key: 'be-val-a-aus-vt',
    q: 'Ein Versuchswagen wird so angetrieben, dass seine Geschwindigkeit nach v(t) = 1,5 m/s + 0,40 m/s³ · t² wächst. Wie groß ist seine Beschleunigung zur Zeit t = 6,0 s?',
    value: 4.8,
    unit: 'm/s²',
    explanation:
      'Ableiten: a(t) = dv/dt = 0,80 m/s³ · t. Bei t = 6,0 s ist a = 0,80 · 6,0 m/s² = 4,8 m/s². Die Beschleunigung ist nicht konstant, sie wächst mit der Zeit; die Anfangsgeschwindigkeit 1,5 m/s fällt beim Ableiten weg.',
    fachwissen: FW_BE.ableitung,
  }),
  val({
    key: 'be-val-a-aus-s',
    q: 'Ein fahrerloses Transportfahrzeug bewegt sich nach s(t) = 0,20 m/s³ · t³ − 1,0 m/s² · t² + 3,0 m/s · t (s in m, t in s). Wie groß ist seine Beschleunigung zur Zeit t = 5,0 s?',
    value: 4,
    unit: 'm/s²',
    explanation:
      'Erste Ableitung: v(t) = 0,60 m/s³ · t² − 2,0 m/s² · t + 3,0 m/s. Zweite Ableitung: a(t) = 1,20 m/s³ · t − 2,0 m/s². Bei t = 5,0 s ist a = 6,0 m/s² − 2,0 m/s² = 4,0 m/s². Zu Beginn (t = 0) ist a = −2,0 m/s²: Das Fahrzeug bremst zuerst ab.',
    fachwissen: FW_BE.ableitung,
  }),
  val({
    key: 'be-val-flaeche-at-schlitten',
    q: 'Ein Linearmotor-Schlitten hat zur Zeit t = 0 die Geschwindigkeit 5,0 m/s in positive Richtung. Das Diagramm zeigt seine Beschleunigung (t in s waagerecht, a in m/s² senkrecht). Welche Geschwindigkeit hat der Schlitten zur Zeit t = 7 s?',
    visual: diagramScene(
      10,
      3,
      [
        {
          pts: [
            [0, 2],
            [2, 2],
          ],
        },
        {
          pts: [
            [2, 1],
            [4, 1],
          ],
        },
        {
          pts: [
            [4, -1],
            [10, -1],
          ],
        },
      ],
      30,
      -2,
    ),
    value: 8,
    unit: 'm/s',
    explanation:
      'Die Geschwindigkeitsänderung ist die Fläche unter dem a-t-Graphen: 2,0 m/s² · 2 s = 4,0 m/s, dann 1,0 m/s² · 2 s = 2,0 m/s, dann −1,0 m/s² · 3 s = −3,0 m/s (von t = 4 s bis t = 7 s). Mit v₀ = 5,0 m/s ergibt sich v(7 s) = 5,0 + 4,0 + 2,0 − 3,0 = 8,0 m/s. Die Fläche unterhalb der Achse verringert die Geschwindigkeit.',
    fachwissen: FW_BE.flaeche,
  }),
  draw({
    key: 'be-draw-at-aus-vt-foerderwagen',
    q: 'Das Diagramm zeigt die Geschwindigkeit eines Förderwagens in einem Bergwerk (t in s waagerecht, v in m/s senkrecht). Zeichne sein a-t-Diagramm für 0 ≤ t ≤ 8 s (t in s waagerecht, a in m/s² senkrecht).',
    visual: diagramScene(
      8,
      8,
      [
        {
          pts: [
            [0, 6],
            [4, 2],
            [6, 2],
            [8, 8],
          ],
        },
      ],
      26,
    ),
    xMax: 8,
    yMin: -2,
    yMax: 4,
    cellSize: 32,
    segments: [
      [
        [0, -1],
        [4, -1],
      ],
      [
        [4, 0],
        [6, 0],
      ],
      [
        [6, 3],
        [8, 3],
      ],
    ],
    solution:
      'Strecken von (0|−1) nach (4|−1), von (4|0) nach (6|0) und von (6|3) nach (8|3)',
    explanation:
      'Von 0 bis 4 s fällt v von 6 auf 2 m/s: a = −4 m/s : 4 s = −1 m/s². Von 4 bis 6 s ist v konstant, also a = 0. Von 6 bis 8 s steigt v von 2 auf 8 m/s: a = 6 m/s : 2 s = 3 m/s². Das a-t-Diagramm besteht aus drei waagerechten Strecken; die Fläche darunter (−4, 0 und +6 m/s) ergibt die Gesamtänderung +2 m/s.',
    fachwissen: FW_BE.umwandeln,
    instruction: 'Zeichne die Strecken des a-t-Graphen, eine je Abschnitt mit gleichbleibender Steigung im v-t-Diagramm:',
  }),
  val({
    key: 'be-val-vektor-mittlere-a',
    q: 'Ein Modellhubschrauber hat zur Zeit t = 0 die Geschwindigkeit v₁ = (4 | 3) m/s und zur Zeit t = 2,0 s die Geschwindigkeit v₂ = (10 | 11) m/s (x waagerecht, y senkrecht). Welchen Betrag hat seine mittlere Beschleunigung in diesem Zeitintervall?',
    value: 5,
    unit: 'm/s²',
    explanation:
      'Der Differenzvektor ist Δv = v₂ − v₁ = (6 | 8) m/s. Die mittlere Beschleunigung ist ā = Δv/Δt = (3,0 | 4,0) m/s². Ihr Betrag ist |ā| = √(3,0² + 4,0²) m/s² = 5,0 m/s². Man darf nicht die Beträge |v₂| und |v₁| subtrahieren: Das gäbe (14,9 − 5,0) m/s : 2,0 s ≈ 4,9 m/s² und ignoriert die Richtungsänderung.',
    fachwissen: FW_BE.vektor,
  }),
  val({
    key: 'be-val-exp-boot',
    q: 'Ein Boot gleitet nach dem Abschalten des Motors; seine Geschwindigkeit nimmt nach v(t) = 5,0 m/s · e^(−0,10/s · t) ab. Für diese Funktion gilt a(t) = −0,10/s · v(t). Welchen Betrag hat die Beschleunigung in dem Augenblick, in dem die Geschwindigkeit auf die Hälfte des Anfangswerts gesunken ist?',
    value: 0.25,
    unit: 'm/s²',
    explanation:
      'Die Hälfte des Anfangswerts ist v = 2,5 m/s. Mit a = −0,10/s · v folgt a = −0,10/s · 2,5 m/s = −0,25 m/s², der Betrag ist 0,25 m/s². Zu Beginn war |a| = 0,10/s · 5,0 m/s = 0,50 m/s²: Die Bremsbeschleunigung nimmt mit der Geschwindigkeit ab, deshalb kommt das Boot nie ganz zum Stillstand.',
    fachwissen: FW_BE.exp,
  }),
  click({
    key: 'be-click-umkehr-vt',
    q: 'Ein Körper startet mit der Geschwindigkeit v₀ = −2 m/s und wird mit der konstanten Beschleunigung a = +1 m/s² beschleunigt. Tippe im v-t-Diagramm (t in s waagerecht, v in m/s senkrecht) auf den Punkt, in dem der Körper seine Bewegungsrichtung umkehrt.',
    x: 2,
    y: 0,
    yMin: -3,
    xMax: 6,
    yMax: 3,
    cellSize: 40,
    explanation:
      'Die Geschwindigkeit ist v(t) = −2 m/s + 1 m/s² · t. Sie wechselt das Vorzeichen, wenn v = 0 ist: t = 2 s. Der Umkehrpunkt im v-t-Diagramm ist (2 | 0), der Schnittpunkt der Geraden mit der t-Achse. Die Beschleunigung ist dort nicht null, sondern weiterhin +1 m/s².',
    fachwissen: FW_BE.vorzeichen,
  }),
  mc({
    key: 'be-mc-vorzeichen-vt-fallend',
    q: 'Im v-t-Diagramm fällt der Graph geradlinig von v = +4 m/s bei t = 0 auf v = −2 m/s bei t = 3 s. Welche Aussage stimmt?',
    correct:
      'Die Beschleunigung ist konstant −2 m/s²; bei t = 2 s kehrt der Körper seine Bewegungsrichtung um.',
    wrong: [
      'Die Beschleunigung ist zuerst positiv und wird bei v = 0 negativ; sie wechselt dort das Vorzeichen.',
      'Bei t = 2 s ist die Beschleunigung null, weil dort die Geschwindigkeit null ist.',
      'Der Körper wird während der gesamten 3 s langsamer, weil die Geschwindigkeit fällt.',
    ],
    explanation:
      'Die Steigung ist (−2 − 4) m/s : 3 s = −2 m/s², und sie ist über die ganze Gerade gleich. Die Geschwindigkeit ist bei t = 2 s null und wechselt dort von positiv nach negativ: Umkehr. Bis t = 2 s nimmt |v| ab (langsamer), danach nimmt |v| zu (schneller in negativer Richtung), a bleibt gleich.',
    fachwissen: FW_BE.vorzeichen,
  }),
  mc({
    key: 'be-mc-kruemmung-st',
    q: 'Der s-t-Graph eines Körpers ist eine nach unten geöffnete Parabel; die Steigung nimmt also ab. Was folgt für die Beschleunigung?',
    correct: 'Die Beschleunigung ist negativ, bei einer Parabel zudem konstant.',
    wrong: [
      'Die Beschleunigung ist positiv, weil der Graph zunächst ansteigt.',
      'Die Beschleunigung ist null, weil die Kurve einen Hochpunkt hat.',
      'Sie hat stets dasselbe Vorzeichen wie die Geschwindigkeit, hier also zuerst positiv.',
    ],
    explanation:
      'a = d²s/dt² misst, wie sich die Steigung ändert. Nimmt sie ab, ist a < 0, unabhängig davon, ob der Graph gerade steigt oder fällt. Bei einer Parabel s = c · t² + … ist a = 2c konstant. Am Hochpunkt ist die Steigung null, die Steigungsänderung nicht.',
    fachwissen: FW_BE.kruemmung,
  }),
  mc({
    key: 'be-mc-vt-parabel',
    q: 'Die Geschwindigkeit eines Körpers wächst nach v(t) = c · t² mit einer Konstante c > 0. Wie verhält sich seine Beschleunigung?',
    correct: 'Sie wächst linear mit der Zeit: a(t) = 2c · t.',
    wrong: [
      'Sie ist konstant und gleich c, weil v nur von c abhängt.',
      'Sie wächst wie die Geschwindigkeit quadratisch mit der Zeit.',
      'Sie nimmt mit der Zeit ab, weil v anfangs besonders schnell steigt.',
    ],
    explanation:
      'Ableiten ergibt a = dv/dt = 2c · t. Die Steigung der Parabel v(t) wird mit wachsendem t immer größer, die Beschleunigung nimmt also zu. Bei konstanter Beschleunigung wäre der v-t-Graph eine Gerade, keine Parabel.',
    fachwissen: FW_BE.ableitung,
  }),
  multi({
    key: 'be-multi-a-aussagen',
    q: 'Welche Aussagen über die Beschleunigung a = dv/dt eines Körpers sind richtig?',
    correct: [
      'a ist die Steigung der Tangente im v-t-Diagramm.',
      'a ist die zweite Ableitung der Ort-Zeit-Funktion nach der Zeit.',
      'Bei einer gleichförmigen Bewegung ist a null, auch wenn v groß ist.',
    ],
    wrong: [
      'a > 0 bedeutet immer, dass der Körper schneller wird.',
      'a ist die Fläche zwischen dem v-t-Graphen und der Zeitachse.',
    ],
    explanation:
      'Die Beschleunigung ist die Änderungsrate der Geschwindigkeit: Steigung im v-t-Diagramm bzw. d²s/dt². Bei konstantem v ändert sich nichts, a = 0. Ein positives a macht den Körper nur dann schneller, wenn auch v positiv ist; bei negativem v bremst es ihn. Die Fläche unter dem v-t-Graphen ist die Verschiebung.',
    fachwissen: FW_BE.begriff,
  }),
  multi({
    key: 'be-multi-bremsen-umkehren',
    q: 'Ein Körper hat zur Zeit t = 0 die Geschwindigkeit v = +3,0 m/s und die konstante Beschleunigung a = −1,0 m/s². Welche Aussagen sind richtig?',
    correct: [
      'Er wird zunächst langsamer.',
      'Bei t = 3,0 s ist seine Geschwindigkeit null.',
      'Nach t = 3,0 s bewegt er sich in negative Richtung und wird schneller.',
    ],
    wrong: [
      'Wegen a < 0 bewegt er sich von Beginn an in negative Richtung.',
      'Bei t = 3,0 s ist auch seine Beschleunigung null.',
    ],
    explanation:
      'v(t) = 3,0 m/s − 1,0 m/s² · t. Anfangs haben v und a verschiedene Vorzeichen: Der Körper wird langsamer. Bei t = 3,0 s ist v = 0, danach negativ, und weil a ebenfalls negativ bleibt, wird er in negativer Richtung schneller. Die Beschleunigung ist die ganze Zeit −1,0 m/s².',
    fachwissen: FW_BE.vorzeichen,
  }),
  pairs({
    key: 'be-pairs-vorzeichen',
    q: 'Die positive Achsenrichtung ist angegeben. Ordne jeder Situation das Vorzeichen der Beschleunigung a zu.',
    pairs: [
      [
        'Ein Gleiter rollt auf der Schiene nach rechts (Achse nach rechts) und wird langsamer.',
        'a < 0: Die Beschleunigung zeigt nach links.',
      ],
      [
        'Ein Gleiter rollt nach links (Achse nach rechts) und wird langsamer.',
        'a > 0: Die Beschleunigung zeigt nach rechts.',
      ],
      [
        'Ein Lastenaufzug fährt abwärts (Achse nach oben) und wird schneller.',
        'a < 0: Die Beschleunigung zeigt nach unten.',
      ],
      ['Ein Gleiter rollt mit konstantem Tempo.', 'a = 0: Die Geschwindigkeit ändert sich nicht.'],
    ],
    extra: 'a > 0: Die Geschwindigkeit ist positiv, also muss a ebenfalls positiv sein.',
    explanation:
      'Die Beschleunigung zeigt in die Richtung der Geschwindigkeitsänderung. Bremst ein Körper, zeigt a entgegen v: Bei v > 0 ist a < 0, bei v < 0 ist a > 0. Wird ein nach unten fahrender Aufzug schneller, zeigt a nach unten, also bei nach oben zeigender Achse negativ. Das Vorzeichen von a hängt nicht allein vom Vorzeichen von v ab.',
    fachwissen: FW_BE.vorzeichen,
  }),
  sort({
    key: 'be-sort-a-zeitpunkte',
    q: 'Die Geschwindigkeit eines Körpers ändert sich nach v(t) = 12 m/s² · t − 1,0 m/s³ · t². Ordne die Zeitpunkte nach der Beschleunigung (mit Vorzeichen), beginne mit der größten.',
    labels: ['t = 1 s', 't = 3 s', 't = 6 s', 't = 8 s'],
    explanation:
      'Ableiten: a(t) = 12 m/s² − 2,0 m/s³ · t. Das ergibt a(1 s) = 10 m/s², a(3 s) = 6 m/s², a(6 s) = 0 und a(8 s) = −4 m/s². Die Beschleunigung nimmt linear ab; bei t = 6 s hat v sein Maximum von 36 m/s, danach nimmt v ab.',
    fachwissen: FW_BE.ableitung,
  }),
  mc({
    key: 'be-mc-mittlere-momentan',
    q: 'Ein Wagen beschleunigt in 10 s aus der Ruhe auf 20 m/s; seine mittlere Beschleunigung beträgt also 2,0 m/s². Welche Aussage über seine Momentanbeschleunigung a(t) ist richtig?',
    correct:
      'Sie kann zeitweise größer oder kleiner als 2,0 m/s² sein; nur bei linear wachsendem v ist sie überall 2,0 m/s².',
    wrong: [
      'Sie beträgt zu jedem Zeitpunkt genau 2,0 m/s², weil die Gesamtänderung der Geschwindigkeit festliegt.',
      'Sie ist am Ende der 10 s stets null, weil die Zielgeschwindigkeit dann erreicht ist und nichts mehr zunimmt.',
      'Sie ist am Anfang immer null, weil der Wagen aus der Ruhe startet und noch keine Geschwindigkeit hat.',
    ],
    explanation:
      'Die mittlere Beschleunigung ā = Δv/Δt ist die Steigung der Sekante im v-t-Diagramm, die Momentanbeschleunigung die Steigung der Tangente. Beide stimmen nur überein, wenn der v-t-Graph eine Gerade ist. Ein Wagen aus der Ruhe kann sofort a > 0 haben, und am Ende ist a nur dann null, wenn v dort sein Maximum erreicht.',
    fachwissen: FW_BE.ableitung,
  }),
  cause({
    key: 'be-cause-at-aenderungen',
    q: 'Ordne jeder Eigenschaft des a-t-Diagramms die Folge für die Geschwindigkeit in diesem Zeitabschnitt zu.',
    pairs: [
      ['Der Graph liegt oberhalb der t-Achse.', 'Die Geschwindigkeit nimmt zu.'],
      ['Der Graph liegt auf der t-Achse (a = 0).', 'Die Geschwindigkeit bleibt konstant.'],
      ['Der Graph liegt unterhalb der t-Achse.', 'Die Geschwindigkeit nimmt ab.'],
      [
        'Die Fläche unter dem Graphen ist doppelt so groß wie in einem anderen Abschnitt.',
        'Die Geschwindigkeitsänderung ist doppelt so groß.',
      ],
    ],
    extra: 'Der Körper bewegt sich in diesem Abschnitt in die positive Richtung.',
    leftTitle: 'Eigenschaft von a(t)',
    rightTitle: 'Folge für v',
    explanation:
      'Die Fläche zwischen a-t-Graph und Zeitachse ist die Änderung Δv der Geschwindigkeit; oberhalb der Achse ist sie positiv, unterhalb negativ. Auf der Achse ändert sich v nicht. Ob der Körper in positive oder negative Richtung fährt, steht im Vorzeichen von v selbst, nicht im Vorzeichen von a.',
    fachwissen: FW_BE.begriff,
  }),
)

// ─── 4) Bewegungsgleichungen: Herleitung, Zeitelimination, Anfangsbedingungen ─

const FW_GL = {
  herleitung: fw(
    'Aus a = konstant folgt durch Integration v(t) = a · t + C₁ und weiter s(t) = ½ · a · t² + C₁ · t + C₂. Die Integrationskonstanten legen die Anfangsbedingungen fest: C₁ = v(0) = v₀ und C₂ = s(0) = s₀. So entstehen v = v₀ + a · t und s = s₀ + v₀ · t + ½ · a · t².',
  ),
  stammfunktion: fw(
    'Die Stammfunktion zu c · tⁿ ist c/(n + 1) · tⁿ⁺¹ plus eine Konstante. Bei veränderlicher Beschleunigung integriert man zweimal nacheinander und bestimmt die beiden Konstanten aus v(0) und s(0).',
  ),
  zeitlos: fw(
    'Löst man v = v₀ + a · t nach t auf und setzt das in s ein, entfällt die Zeit: v² = v₀² + 2 · a · (s − s₀). Außerdem gilt s − s₀ = ½ · (v₀ + v) · t. Diese Beziehungen gelten nur bei konstanter Beschleunigung.',
  ),
  anfangsbedingungen: fw(
    'Eine Bewegung mit konstanter Beschleunigung ist durch a, s₀ und v₀ eindeutig bestimmt. Sind stattdessen Messwerte gegeben, setzt man sie in s(t) ein und löst das entstehende Gleichungssystem für die unbekannten Größen.',
  ),
  treffen: fw(
    'Zwei Körper sind zur Zeit t am selben Ort, wenn s₁(t) = s₂(t) gilt. Bei einer gleichförmigen und einer beschleunigten Bewegung führt das auf eine quadratische Gleichung, die zwei, eine oder keine Lösung haben kann.',
  ),
  gueltig: fw(
    'Die Gleichungen mit konstantem a gelten nur, solange a konstant ist. Ort, Verschiebung und zurückgelegter Weg sind verschiedene Größen und müssen getrennt betrachtet werden.',
  ),
  parameter: fw(
    'Eine Ort-Zeit-Funktion enthält Parameter, deren Werte man aus Angaben bestimmen muss. Zu jedem unbekannten Parameter braucht man eine unabhängige Gleichung.',
  ),
  summanden: fw(
    'Die allgemeine Ortsgleichung s = s₀ + v₀ · t + ½ · a · t² enthält drei Beiträge: den Anfangsort, den Weg durch die Anfangsgeschwindigkeit und den Weg durch die Beschleunigung. Welche davon wegfallen, hängt von den Anfangswerten der jeweiligen Bewegung ab.',
  ),
  graph: fw(
    'Bei konstanter Beschleunigung ist der Graph von s(t) eine Parabel. Man beschreibt Parabeln durch ihre Öffnung und Krümmung, ihre Lage in der Ebene und die Steigung an einer Stelle.',
  ),
  konstante: fw(
    'Jede Integration liefert eine unbestimmte Konstante, die erst durch eine Anfangsbedingung festgelegt wird. Anfangsbedingungen sind bekannte Werte zur Zeit t = 0, etwa aus einer Messung oder aus der Aufgabenstellung.',
  ),
  eliminieren: fw(
    'Aus den beiden Grundgleichungen für v(t) und s(t) lassen sich durch Einsetzen weitere Beziehungen gewinnen, in denen je eine Größe fehlt. Zur Kontrolle prüft man die Einheiten und setzt Grenzfälle wie a = 0 oder t = 0 ein.',
  ),
} as const

const gleichungen: Topic['generate'] = mixedVariants(
  val({
    key: 'gl-val-integral-gondel',
    q: 'Die Beschleunigung eines Prüfwagens auf einer Anlaufstrecke wächst gleichmäßig: a(t) = 0,60 m/s³ · t (t in s). Zur Zeit t = 0 hat er die Geschwindigkeit 2,0 m/s. Welche Geschwindigkeit hat er zur Zeit t = 5,0 s?',
    value: 9.5,
    unit: 'm/s',
    explanation:
      'Integrieren: v(t) = ∫ 0,60 m/s³ · t dt = 0,30 m/s³ · t² + C. Aus v(0) = 2,0 m/s folgt C = 2,0 m/s. Bei t = 5,0 s ist v = 0,30 · 25 m/s + 2,0 m/s = 7,5 m/s + 2,0 m/s = 9,5 m/s. Die Formel v = v₀ + a·t mit konstantem a wäre hier falsch.',
    fachwissen: FW_GL.stammfunktion,
  }),
  val({
    key: 'gl-val-zeitelimination-katapult',
    q: 'Ein Flugzeug wird auf einer 100 m langen Katapultstrecke gleichmäßig von 20 m/s auf 60 m/s beschleunigt. Wie lange dauert der Startvorgang? Gib die Zeit in s an.',
    value: 2.5,
    unit: 's',
    explanation:
      'Mit s − s₀ = ½ · (v₀ + v) · t folgt t = 2 · (s − s₀) / (v₀ + v) = 2 · 100 m / 80 m/s = 2,5 s. Die Beschleunigung ist dabei a = (60 − 20) m/s : 2,5 s = 16 m/s²; sie bestätigt sich aus v² = v₀² + 2·a·(s − s₀): 3 600 = 400 + 200 · a, also a = 16 m/s².',
    fachwissen: FW_GL.zeitlos,
  }),
  val({
    key: 'gl-val-messwerte-a',
    q: 'Ein Messwagen startet zur Zeit t = 0 am Ursprung und bewegt sich mit konstanter Beschleunigung, die Anfangsgeschwindigkeit ist unbekannt. Lichtschranken melden: Nach 2,0 s ist er bei s = 14 m, nach 4,0 s bei s = 40 m. Wie groß ist seine Beschleunigung?',
    value: 3,
    unit: 'm/s²',
    explanation:
      'Aus s = v₀ · t + ½ · a · t² folgt für t = 2,0 s: 14 = 2 · v₀ + 2 · a, also v₀ + a = 7. Für t = 4,0 s: 40 = 4 · v₀ + 8 · a, also v₀ + 2 · a = 10. Subtrahiert man beide Gleichungen, erhält man a = 3,0 m/s²; damit ist v₀ = 4,0 m/s.',
    fachwissen: FW_GL.anfangsbedingungen,
  }),
  val({
    key: 'gl-val-bus-radfahrerin',
    q: 'Eine Radfahrerin fährt mit konstant 8,0 m/s an einer Haltestelle vorbei. Im selben Moment fährt 14 m vor ihr (in Fahrtrichtung) ein Bus aus der Ruhe mit der konstanten Beschleunigung 1,0 m/s² an. Die Radfahrerin überholt den Bus zuerst; später holt der Bus sie wieder ein. Nach welcher Zeit (vom gemeinsamen Zeitnullpunkt an) geschieht das? Gib die Zeit in s an.',
    value: 14,
    unit: 's',
    explanation:
      'Mit der Haltestelle als Ursprung gilt s_R = 8,0 m/s · t und s_B = 14 m + ½ · 1,0 m/s² · t². Gleichsetzen: 8t = 14 + 0,5t², also t² − 16t + 28 = 0 mit den Lösungen t = 2 s und t = 14 s. Bei t = 2 s überholt die Radfahrerin, bei t = 14 s holt der Bus sie ein (beide bei s = 112 m).',
    fachwissen: FW_GL.treffen,
  }),
  click({
    key: 'gl-click-st-schnittpunkt',
    q: 'Der Gleiter A bewegt sich nach s_A(t) = 1,0 m/s² · t², der Gleiter B nach s_B(t) = 4,0 m/s · t (t in s, s in m). Tippe im s-t-Diagramm (t in s waagerecht, s in m senkrecht) auf den Punkt, an dem A den Gleiter B nach dem Start einholt.',
    x: 4,
    y: 16,
    xMax: 6,
    yMax: 24,
    cellSize: 28,
    explanation:
      'Gleichsetzen: t² = 4t, also t = 0 (Start) oder t = 4 s. Dann ist s = 4,0 m/s · 4 s = 16 m, der Treffpunkt ist (4 | 16). Davor war B vorn, danach überholt A, weil die Parabel steiler wird als die Gerade.',
    fachwissen: FW_GL.treffen,
  }),
  draw({
    key: 'gl-draw-vt-negativ-start',
    q: 'Ein Wagen hat zur Zeit t = 0 die Geschwindigkeit v₀ = −4,0 m/s und wird 6 s lang mit der konstanten Beschleunigung a = +2,0 m/s² beschleunigt. Zeichne sein v-t-Diagramm (t in s waagerecht, v in m/s senkrecht) von t = 0 bis t = 6 s als Strecke.',
    xMax: 6,
    yMin: -4,
    yMax: 8,
    cellSize: 30,
    segments: [
      [
        [0, -4],
        [6, 8],
      ],
    ],
    solution: 'Strecke von (0|−4) nach (6|8)',
    explanation:
      'Es gilt v(t) = −4,0 m/s + 2,0 m/s² · t. Bei t = 0 ist v = −4 m/s, bei t = 6 s ist v = 8 m/s. Die Strecke von (0 | −4) nach (6 | 8) schneidet die t-Achse bei t = 2 s: Dort kehrt der Wagen um. Ihre Steigung 12 m/s : 6 s = 2 m/s² ist die Beschleunigung.',
    fachwissen: FW_GL.herleitung,
    instruction: 'Zeichne eine Strecke vom Anfangs- bis zum Endpunkt:',
  }),
  mc({
    key: 'gl-mc-integrationskonstante',
    q: 'Bei der Herleitung von s(t) aus v(t) = v₀ + a · t entsteht beim Integrieren eine Konstante C. Was legt ihren Wert fest?',
    correct: 'Der Anfangsort: C = s(0) = s₀ als zweite Anfangsbedingung.',
    wrong: [
      'Die Beschleunigung a, denn sie ist die einzige weitere Größe in der Gleichung.',
      'Die Anfangsgeschwindigkeit v₀, denn sie steht bereits in der Gleichung für v(t).',
      'Nichts: Sie ist immer null, weil sich Konstanten beim Integrieren aufheben.',
    ],
    explanation:
      'Integriert man v(t), erhält man s(t) = v₀ · t + ½ · a · t² + C. Für t = 0 folgt s(0) = C. Die Konstante ist also der Anfangsort, der aus der Messung oder der Aufgabe kommt und nicht aus der Gleichung selbst. Beim Ableiten fallen Konstanten weg, beim Integrieren kommen sie wieder hinzu.',
    fachwissen: FW_GL.konstante,
  }),
  mc({
    key: 'gl-mc-umkehr-weg-verschiebung',
    q: 'Ein Körper startet bei s₀ = 0 mit der Geschwindigkeit v₀ = +12 m/s und hat die konstante Beschleunigung a = −3,0 m/s². Welche Aussage gilt für t = 6,0 s?',
    correct:
      'Seine Verschiebung beträgt 18 m, der zurückgelegte Weg 30 m, weil er bei t = 4,0 s umgekehrt ist.',
    wrong: [
      'Verschiebung und zurückgelegter Weg betragen beide 18 m, denn s(t) gibt direkt den Weg an.',
      'Seine Verschiebung beträgt 30 m und der Weg 18 m, weil der Weg nie größer als die Verschiebung ist.',
      'Die Formel s = v₀ · t + ½ · a · t² gilt nach der Umkehr bei t = 4,0 s nicht mehr; man muss neu beginnen.',
    ],
    explanation:
      's(6,0 s) = 12 · 6 − 1,5 · 36 = 72 − 54 = 18 m. Die Umkehr liegt bei v = 0, also t = 4,0 s mit s(4,0 s) = 48 − 24 = 24 m. Hin 24 m, zurück 24 m − 18 m = 6 m: Weg 30 m. Die Formel gilt über die ganze Bewegung, weil a konstant bleibt; sie liefert aber den Ort mit Vorzeichen, nicht den Weg.',
    fachwissen: FW_GL.gueltig,
  }),
  mc({
    key: 'gl-mc-sonderfall-parabel',
    q: 'Welche Bewegung wird durch s(t) = ½ · a · t² mit konstantem a beschrieben (s und t vom selben Nullpunkt aus gemessen)?',
    correct: 'Eine Bewegung, die zur Zeit t = 0 aus der Ruhe am Ursprung beginnt.',
    wrong: [
      'Jede Bewegung mit konstanter Beschleunigung, auch mit Anfangsgeschwindigkeit.',
      'Eine Bewegung, die bei t = 0 an einem Ort s₀ ungleich null beginnt.',
      'Eine gleichförmige Bewegung mit der Geschwindigkeit a.',
    ],
    explanation:
      'Die allgemeine Gleichung s = s₀ + v₀ · t + ½ · a · t² geht in s = ½ · a · t² über, wenn s₀ = 0 und v₀ = 0 sind: Start am Ursprung aus der Ruhe. Mit Anfangsgeschwindigkeit oder anderem Anfangsort kommen die weiteren Summanden hinzu. Der t²-Term gehört nie zu einer gleichförmigen Bewegung.',
    fachwissen: FW_GL.summanden,
  }),
  multi({
    key: 'gl-multi-anfangsbedingungen',
    q: 'Ein Körper bewegt sich auf einer Geraden mit konstanter Beschleunigung a. Welche Angaben legen seine Ort-Zeit-Funktion s(t) eindeutig fest?',
    correct: [
      'Die Beschleunigung a, die Anfangsgeschwindigkeit v₀ und der Anfangsort s₀.',
      'Die Beschleunigung a sowie Ort und Geschwindigkeit zu einem beliebigen Zeitpunkt.',
      'Die Beschleunigung a sowie die Orte zu zwei verschiedenen Zeitpunkten.',
    ],
    wrong: [
      'Nur die Beschleunigung a und die Anfangsgeschwindigkeit v₀.',
      'Die Anfangsgeschwindigkeit v₀ und der Anfangsort s₀, ohne die Beschleunigung.',
    ],
    explanation:
      's(t) hat die drei Parameter a, v₀ und s₀. Kennt man a, braucht man noch zwei unabhängige Angaben: s₀ und v₀ oder Ort und Geschwindigkeit zu irgendeinem Zeitpunkt oder zwei Orte zu verschiedenen Zeiten. Ohne s₀ ist die Lage der Kurve unbestimmt, ohne a ihre Krümmung.',
    fachwissen: FW_GL.parameter,
  }),
  multi({
    key: 'gl-multi-beziehungen',
    q: 'Ein Körper bewegt sich mit konstanter Beschleunigung a auf einer Geraden. Welche Beziehungen gelten?',
    correct: [
      'v² = v₀² + 2 · a · (s − s₀)',
      's − s₀ = ½ · (v₀ + v) · t',
      'v − v₀ = a · t',
    ],
    wrong: [
      'v = v₀ + ½ · a · t²',
      's − s₀ = v · t, auch wenn sich die Geschwindigkeit ändert',
    ],
    explanation:
      'Die drei richtigen Gleichungen folgen aus v = v₀ + a · t und s = s₀ + v₀ · t + ½ · a · t² durch Elimination von t bzw. von a. Der Term ½ · a · t² gehört in die Ortsgleichung, nicht in die Geschwindigkeit. Ort mal Geschwindigkeit liefert die Verschiebung nur, wenn v während des ganzen Intervalls konstant bleibt; sonst nimmt man die mittlere Geschwindigkeit ½ · (v₀ + v).',
    fachwissen: FW_GL.eliminieren,
  }),
  pairs({
    key: 'gl-pairs-stammfunktion',
    q: 'Ordne jeder Angabe die Funktion zu, die man durch Integration (mit den genannten Anfangswerten) erhält.',
    pairs: [
      ['a konstant, v(0) = v₀', 'v(t) = v₀ + a · t'],
      ['v(t) = v₀ + a · t, s(0) = s₀', 's(t) = s₀ + v₀ · t + ½ · a · t²'],
      ['a(t) = c · t, v(0) = v₀', 'v(t) = v₀ + ½ · c · t²'],
      ['v(t) = c · t², s(0) = s₀', 's(t) = s₀ + ⅓ · c · t³'],
    ],
    extra: 's(t) = s₀ + c · t³',
    explanation:
      'Stammfunktionen: ∫ a dt = a · t + C, ∫ (v₀ + a · t) dt = v₀ · t + ½ · a · t² + C, ∫ c · t dt = ½ · c · t² + C, ∫ c · t² dt = ⅓ · c · t³ + C. Die Konstante ist jeweils der Anfangswert. Der Ausdruck c · t³ ohne den Faktor ⅓ wäre nach dem Ableiten 3 · c · t², nicht c · t².',
    fachwissen: FW_GL.stammfunktion,
  }),
  sort({
    key: 'gl-sort-herleitung',
    q: 'Ordne die Schritte der Herleitung von s(t) für eine Bewegung mit konstanter Beschleunigung, beginne mit dem ersten Schritt.',
    labels: [
      'Beschleunigung als konstant annehmen: a(t) = a',
      'Integrieren: v(t) = a · t + C₁',
      'Anfangsbedingung v(0) = v₀ einsetzen: C₁ = v₀',
      'Erneut integrieren: s(t) = ½ · a · t² + v₀ · t + C₂',
      'Anfangsbedingung s(0) = s₀ einsetzen: C₂ = s₀',
    ],
    explanation:
      'Man geht von a zu v und dann zu s, indem man jeweils integriert. Nach jedem Integrationsschritt legt eine Anfangsbedingung die Konstante fest, bevor man weiter integriert, weil C₁ in die zweite Integration eingeht. Das Ergebnis ist s(t) = s₀ + v₀ · t + ½ · a · t².',
    fachwissen: FW_GL.konstante,
  }),
  cause({
    key: 'gl-cause-parameter',
    q: 'Für s(t) = s₀ + v₀ · t + ½ · a · t² wird genau ein Parameter vergrößert, die anderen bleiben gleich. Ordne jeder Änderung die Folge für den s-t-Graphen zu.',
    pairs: [
      ['Die Beschleunigung a wird größer.', 'Die Parabel ist stärker gekrümmt.'],
      ['Die Anfangsgeschwindigkeit v₀ wird größer.', 'Die Steigung des Graphen bei t = 0 ist größer.'],
      [
        'Der Anfangsort s₀ wird größer.',
        'Der ganze Graph ist nach oben verschoben, seine Form bleibt gleich.',
      ],
    ],
    extra: 'Der Graph wird entlang der Zeitachse gestreckt.',
    leftTitle: 'Änderung',
    rightTitle: 'Folge für den Graphen',
    explanation:
      'a steht beim t²-Term und bestimmt die Krümmung. v₀ steht beim linearen Term und ist die Steigung bei t = 0 (Ableitung an der Stelle t = 0). s₀ ist ein Summand ohne t und verschiebt den Graphen nach oben. Eine Streckung entlang der Zeitachse gehört zu keiner der drei Änderungen.',
    fachwissen: FW_GL.graph,
  }),
  bars({
    key: 'gl-bars-v-quadrat',
    q: 'Ein Wagen startet aus der Ruhe am Ursprung und wird mit konstant 2,0 m/s² beschleunigt. Zeichne ein Säulendiagramm für das Quadrat seiner Geschwindigkeit (v² in m²/s²) an den Orten s = 1 m, 2 m, 3 m und 4 m.',
    categories: ['s = 1 m', 's = 2 m', 's = 3 m', 's = 4 m'],
    data: [4, 8, 12, 16],
    yMax: 16,
    step: 2,
    yLabel: 'v² in m²/s²',
    explanation:
      'Aus v² = v₀² + 2 · a · (s − s₀) folgt mit v₀ = 0, s₀ = 0 und a = 2,0 m/s²: v² = 4,0 m/s² · s. Das ergibt 4, 8, 12 und 16 m²/s². Das Quadrat der Geschwindigkeit wächst proportional zum Ort: Die Säulen steigen gleichmäßig.',
    fachwissen: FW_GL.zeitlos,
  }),
)

// ─── 5) Trägheitsgesetz: Inertialsystem und beschleunigtes System ─────────────

const FW_TR = {
  erstes: fw(
    'Trägheitsgesetz (1. Newtonsches Gesetz): Ist die Summe aller Kräfte auf einen Körper null, bleibt er in Ruhe oder bewegt sich mit konstanter Geschwindigkeit (nach Betrag und Richtung) geradlinig weiter. Erst eine resultierende Kraft ändert den Bewegungszustand.',
  ),
  inertial: fw(
    'Ein Inertialsystem ist ein Bezugssystem, in dem das Trägheitsgesetz gilt. Ob ein weiteres Bezugssystem ebenfalls ein Inertialsystem ist, entscheidet seine Bewegung relativ zu einem bekannten Inertialsystem.',
  ),
  begriff: fw(
    'Kräfte sind Vektoren: Man addiert sie nach Betrag und Richtung zur resultierenden Kraft. Auch die Geschwindigkeit ist ein Vektor; ihr Betrag ist das Tempo.',
  ),
  schein: fw(
    'In einem Bezugssystem, das gegenüber einem Inertialsystem mit der Beschleunigung a_S beschleunigt ist, braucht man zusätzlich zu den wirklichen Kräften Trägheitskräfte (Scheinkräfte) F = −m · a_S, um die Bewegung mit dem Grundgesetz zu beschreiben. Beim Wechsel in ein Inertialsystem entfallen sie.',
  ),
  beschleunigt: fw(
    'Ein Bezugssystem, das gegenüber einem Inertialsystem beschleunigt ist, heißt beschleunigtes System. Mechanische Vorgänge lassen sich darin nur mit zusätzlichen Annahmen nach dem Grundgesetz F = m · a beschreiben.',
  ),
  galilei: fw(
    'Die Koordinaten zweier Inertialsysteme hängen über die Galilei-Transformation x′ = x − v · t und t′ = t zusammen. Dabei ist v die konstante Relativgeschwindigkeit der Systeme, und die Ursprünge fallen zur Zeit t = 0 zusammen.',
  ),
  massen: fw(
    'Die träge Masse tritt im Grundgesetz F = m · a auf, die schwere Masse in der Gewichtskraft F_G = m · g. Ob beide Größen zusammenhängen, ist eine Frage der Messung.',
  ),
  pendel: fw(
    'Ein Lot, das im beschleunigten Fahrzeug schräg hängt, steht im Inertialsystem unter dem Einfluss von Gewichtskraft und Fadenkraft. Für den Winkel φ zur Senkrechten gilt tan φ = a/g, wobei a die Beschleunigung des Fahrzeugs ist.',
  ),
  ballon: fw(
    'Luft hat Masse und damit Trägheit. Der Auftrieb eines Körpers in Luft ist die Druckkraft der umgebenden Luft auf ihn.',
  ),
  reibung: fw(
    'Bewegt sich ein Körper mit konstanter Geschwindigkeit, ist die Summe aller Kräfte auf ihn null. Die Gleitreibungskraft ist F_R = μ · F_N; auf einer waagerechten Unterlage ist F_N gleich der Gewichtskraft m · g.',
  ),
} as const

const traegheit: Topic['generate'] = mixedVariants(
  mc({
    key: 'tr-mc-ballon-beschleunigen',
    q: 'In einem stehenden Auto schwebt ein heliumgefüllter Ballon an einer Schnur, die am Boden befestigt ist. Alle Fenster sind geschlossen. Das Auto fährt kräftig an. Wie bewegt sich der Ballon relativ zum Auto?',
    correct:
      'Er neigt sich nach vorn, denn die träge Luft staut sich hinten und der Druck ist dort höher.',
    wrong: [
      'Er neigt sich nach hinten wie die Fahrgäste, weil auch er träge ist und deshalb zurückbleibt.',
      'Er bleibt senkrecht stehen, weil Helium leichter als Luft ist und daher keine Trägheit zeigt.',
      'Er steigt nach oben, weil der Auftrieb beim Anfahren zunimmt und dadurch die Schnur strafft.',
    ],
    explanation:
      'Die Luft im Auto ist träge und bleibt zunächst zurück: Sie wird an der Rückwand verdichtet, der Druck steigt nach hinten. Das Druckgefälle zeigt nach hinten, die Druckkraft auf den Ballon (Auftrieb) also nach vorn. Weil der Ballon im Mittel leichter ist als die verdrängte Luft, folgt er dieser Kraft nach vorn, während die schwereren Fahrgäste nach hinten gedrückt werden. Im Bezugssystem des Autos ist der Ballon das „Gegenstück“ der Fahrgäste.',
    fachwissen: FW_TR.ballon,
  }),
  mc({
    key: 'tr-mc-inertialsystem',
    q: 'Welches der folgenden Bezugssysteme ist (näherungsweise) ein Inertialsystem, wenn man ein ruhendes System am Bahnsteig als Inertialsystem annimmt?',
    correct: 'Ein Zug, der mit konstanter Geschwindigkeit auf gerader Strecke fährt.',
    wrong: [
      'Ein Zug, der mit konstantem Tempo durch eine enge Kurve fährt.',
      'Ein Aufzug, der gerade anfährt und beschleunigt.',
      'Ein Karussell, das sich gleichmäßig mit konstanter Drehzahl dreht.',
    ],
    explanation:
      'Ein System, das sich gegenüber einem Inertialsystem mit konstanter Geschwindigkeit geradlinig bewegt, ist wieder ein Inertialsystem. In der Kurve und beim Karussell ändert sich die Richtung der Geschwindigkeit, im Aufzug der Betrag: Diese Systeme sind beschleunigt, in ihnen gilt das Trägheitsgesetz nicht ohne Scheinkräfte.',
    fachwissen: FW_TR.inertial,
  }),
  mc({
    key: 'tr-mc-newton1-eigenstaendig',
    q: 'Warum ist das Trägheitsgesetz mehr als der Sonderfall F = 0 des Grundgesetzes F = m · a?',
    correct: 'Es legt fest, in welchen Bezugssystemen das Grundgesetz gilt, nämlich in Inertialsystemen.',
    wrong: [
      'Es gilt nur für ruhende Körper; bewegte Körper behandelt erst das Grundgesetz.',
      'Es folgt rein mathematisch aus F = m · a und enthält daher keine zusätzliche Aussage.',
      'Es besagt, dass auf ruhende und gleichförmig bewegte Körper dieselbe Kraft wirkt.',
    ],
    explanation:
      'Setzt man in einem beschleunigten System F = 0 ein, folgt a = 0 nicht mehr: Dort bewegen sich kräftefreie Körper beschleunigt. Das Trägheitsgesetz sagt daher, dass es Bezugssysteme gibt (Inertialsysteme), in denen kräftefreie Körper unbeschleunigt bleiben. Nur dort darf man F = m · a ohne Scheinkräfte anwenden.',
    fachwissen: FW_TR.erstes,
  }),
  mc({
    key: 'tr-mc-traege-schwere-masse',
    q: 'Im Vakuum fallen alle Körper unabhängig von ihrer Masse gleich schnell. Welche Folgerung für die Masse lässt sich daraus ziehen?',
    correct:
      'Träge und schwere Masse sind zueinander proportional (bei passender Einheit gleich).',
    wrong: [
      'Die Gewichtskraft ist für alle Körper gleich groß, deshalb fallen alle gleich schnell.',
      'Die schwere Masse hängt vom Fallort ab, die träge nicht; deshalb ist g überall gleich.',
      'Beide Massen sind unabhängig voneinander; das gleiche a ist ein bloßer Zufall.',
    ],
    explanation:
      'Aus m_schwer · g = m_träge · a und a = g für alle Körper folgt m_schwer / m_träge = konstant. Mit passend gewählter Einheit sind beide Massen gleich. Das ist nicht selbstverständlich, denn träge und schwere Masse sind verschiedene Eigenschaften: Widerstand gegen Beschleunigung bzw. Stärke der Anziehung durch die Erde.',
    fachwissen: FW_TR.massen,
  }),
  val({
    key: 'tr-val-pendel-flugzeug',
    q: 'Beim Start eines Flugzeugs hängt ein kleines Lot in der Kabine unter dem Winkel 18° gegen die Senkrechte schräg nach hinten (tan 18° = 0,325; g = 9,81 m/s²). Wie groß ist die Beschleunigung des Flugzeugs?',
    value: 3.19,
    unit: 'm/s²',
    eps: 0.02,
    explanation:
      'Im Inertialsystem der Rollbahn liefern Gewichtskraft m · g (nach unten) und Fadenkraft zusammen die waagerechte Kraft m · a. Daraus folgt tan φ = a/g, also a = g · tan φ = 9,81 m/s² · 0,325 ≈ 3,19 m/s². Das Lot hängt entgegen der Beschleunigung nach hinten.',
    fachwissen: FW_TR.pendel,
  }),
  val({
    key: 'tr-val-galilei-ereignis',
    q: 'Im Bezugssystem S eines Bahnsteigs hat ein Funke die Ortskoordinate x = 148 m zur Zeit t = 6,0 s. Das System S′ eines Zuges bewegt sich mit konstant 18 m/s in positive x-Richtung; die Ursprünge fallen zur Zeit t = 0 zusammen. Welche Ortskoordinate x′ hat der Funke in S′? Gib den Wert in m an.',
    value: 40,
    unit: 'm',
    explanation:
      'Der Ursprung des Zuges ist nach 6,0 s um 18 m/s · 6,0 s = 108 m vorangekommen. Nach der Galilei-Transformation ist x′ = x − v · t = 148 m − 108 m = 40 m. Die Zeit ist in beiden Systemen gleich (t′ = t).',
    fachwissen: FW_TR.galilei,
  }),
  kraftmesser({
    key: 'tr-meter-gleichfoermig-quader',
    mode: 'set',
    q: 'Ein Holzquader (Masse 0,60 kg) wird auf einer waagerechten Platte mit konstanter Geschwindigkeit gezogen; der Kraftmesser hängt waagerecht am Quader. Die Gleitreibungszahl beträgt 0,34 (g = 9,81 N/kg). Stelle am Kraftmesser die Zugkraft ein.',
    max: 3,
    majorStep: 1,
    minorStep: 0.1,
    value: 2,
    explanation:
      'Bei konstanter Geschwindigkeit ist die Summe der Kräfte null: Die Zugkraft ist so groß wie die Gleitreibungskraft F_R = μ · m · g = 0,34 · 0,60 kg · 9,81 N/kg ≈ 2 N. Eine größere Zugkraft würde den Quader beschleunigen.',
    fachwissen: FW_TR.reibung,
  }),
  click({
    key: 'tr-click-puck-ort',
    q: 'Ein Puck gleitet kräftefrei über einen Luftkissentisch. Im Koordinatensystem (1 Kästchen = 1 m) ist er zur Zeit t = 0 am Ort (1 | 2) und hat die Geschwindigkeit (2 | 1) m/s. Tippe auf den Ort, an dem er sich zur Zeit t = 3,0 s befindet.',
    x: 7,
    y: 5,
    xMax: 8,
    yMax: 8,
    explanation:
      'Ohne Kraft bleibt die Geschwindigkeit nach Betrag und Richtung konstant. In 3,0 s legt der Puck (2 · 3 | 1 · 3) m = (6 | 3) m zurück, der Ort ist (1 + 6 | 2 + 3) = (7 | 5). Die Bahn ist eine Gerade durch (1 | 2) und (7 | 5).',
    fachwissen: FW_TR.erstes,
  }),
  draw({
    key: 'tr-draw-bahn-sonde',
    q: 'Eine Raumsonde fliegt nach dem Abschalten der Triebwerke ohne weitere Kräfte. Im Koordinatensystem (1 Kästchen = 1 000 km) ist sie zur Zeit t = 0 am Ort (1 | 1) und zur Zeit t = 2 h am Ort (3 | 2). Zeichne ihre Bahn von t = 0 bis t = 6 h als Strecke.',
    xMax: 8,
    yMax: 5,
    cellSize: 38,
    segments: [
      [
        [1, 1],
        [7, 4],
      ],
    ],
    solution: 'Strecke von (1|1) nach (7|4)',
    explanation:
      'In je 2 h ändert sich der Ort um (2 | 1), solange keine Kraft wirkt. Nach 4 h ist die Sonde bei (5 | 3), nach 6 h bei (7 | 4). Die Bahn ist die Strecke von (1 | 1) nach (7 | 4), gleichmäßig durchflogen.',
    fachwissen: FW_TR.erstes,
    instruction: 'Zeichne eine Strecke vom Ort bei t = 0 bis zum Ort bei t = 6 h:',
  }),
  multi({
    key: 'tr-multi-erstes-gesetz',
    q: 'Auf Körper wirken verschiedene Kräfte. Welche Aussagen sind richtig?',
    correct: [
      'Ist die Summe aller Kräfte null, ändert sich die Geschwindigkeit nicht.',
      'Eine gleichförmige geradlinige Bewegung benötigt keine resultierende Kraft.',
      'Bewegt sich ein Körper mit konstantem Tempo auf einer Kreisbahn, wirkt auf ihn eine resultierende Kraft.',
    ],
    wrong: [
      'Ein bewegter Körper kommt ohne äußere Kraft von selbst zur Ruhe.',
      'Konstantes Tempo genügt für kräftefreie Bewegung, auch in einer Kurve.',
    ],
    explanation:
      'Das Trägheitsgesetz betrifft die Geschwindigkeit als Vektor. Ohne resultierende Kraft bleiben Betrag und Richtung gleich. Auf einer Kreisbahn ändert sich die Richtung, also gibt es eine Beschleunigung und folglich eine resultierende Kraft. Dass Körper „von selbst“ zur Ruhe kommen, liegt an Reibungskräften, die in der Alltagserfahrung stets mitwirken.',
    fachwissen: FW_TR.begriff,
  }),
  multi({
    key: 'tr-multi-scheinkraefte',
    q: 'In einem beschleunigten Bezugssystem treten Trägheitskräfte (Scheinkräfte) auf. Welche Aussagen über sie sind richtig?',
    correct: [
      'Sie treten nur in Bezugssystemen auf, die gegenüber einem Inertialsystem beschleunigt sind.',
      'Zu einer Trägheitskraft gibt es keine Gegenkraft im Sinne des Wechselwirkungsgesetzes.',
      'Sie sind proportional zur Masse des betrachteten Körpers.',
    ],
    wrong: [
      'Sie werden von einem benennbaren Körper ausgeübt, zum Beispiel vom Fahrzeug.',
      'Man muss sie auch im ruhenden Inertialsystem einführen, um die Bewegung zu beschreiben.',
    ],
    explanation:
      'Trägheitskräfte sind eine Folge der Wahl eines beschleunigten Bezugssystems: F = −m · a_S. Sie hängen von der Masse ab, haben aber keinen Wechselwirkungspartner, weil kein Körper sie ausübt. Wechselt man in ein Inertialsystem, verschwinden sie, und die Beobachtung lässt sich allein mit den wirklichen Kräften erklären.',
    fachwissen: FW_TR.beschleunigt,
  }),
  multi({
    key: 'tr-multi-galilei-schiff',
    q: 'Ein Physiker experimentiert in einem fensterlosen Raum auf einem Schiff, das auf ruhigem Wasser mit konstanter Geschwindigkeit geradeaus fährt. Welche Aussagen sind richtig?',
    correct: [
      'Mit mechanischen Experimenten kann er nicht feststellen, ob das Schiff ruht oder gleichförmig fährt.',
      'Ein Pendel schwingt mit derselben Periode wie an einem ruhenden Ufer.',
      'Beschleunigt das Schiff plötzlich, beginnt eine ruhende Kugel auf einem glatten Tisch relativ zum Schiff nach hinten zu rollen.',
    ],
    wrong: [
      'Auch bei konstanter Fahrt rollt eine Kugel auf dem glatten Tisch von selbst nach hinten.',
      'Die Schwingungsdauer des Pendels ist größer als an Land, weil das Schiff fährt.',
    ],
    explanation:
      'Das Schiff ist ein Inertialsystem. In allen Inertialsystemen laufen mechanische Vorgänge gleich ab (Relativitätsprinzip): Das Pendel schwingt wie an Land, die Kugel bleibt auf dem glatten Tisch liegen. Beschleunigung dagegen lässt sich nachweisen: Im beschleunigten Schiff rollt die Kugel relativ zum Schiff entgegen der Beschleunigung nach hinten.',
    fachwissen: FW_TR.inertial,
  }),
  pairs({
    key: 'tr-pairs-bezugssysteme',
    q: 'Ordne jedem Bezugssystem die zutreffende Einordnung zu.',
    pairs: [
      ['Bahnsteig, fest mit dem Erdboden verbunden', 'Inertialsystem (ruhend)'],
      ['Zug, der mit konstantem Tempo geradeaus fährt', 'Inertialsystem (gleichförmig bewegt)'],
      ['Zug während einer Notbremsung', 'beschleunigtes System: Trägheitskräfte treten auf'],
      [
        'Sitz eines sich drehenden Karussells',
        'beschleunigtes System (Drehung): Trägheitskraft nach außen',
      ],
    ],
    extra: 'Inertialsystem, solange die Beschleunigung klein bleibt',
    explanation:
      'Der Bahnsteig gilt hier als Inertialsystem. Ein Zug mit konstanter Geschwindigkeit bewegt sich gleichförmig gegenüber dem Bahnsteig und ist damit ebenfalls ein Inertialsystem. Beim Bremsen ändert sich seine Geschwindigkeit, im Karussell ändert sich die Richtung: Beide sind beschleunigt. „Klein genug“ ist keine Kategorie, entscheidend ist, ob die Beschleunigung null ist.',
    fachwissen: FW_TR.inertial,
  }),
  cause({
    key: 'tr-cause-wasserschale',
    q: 'Eine offene, flache Schale mit Wasser steht auf dem Boden eines Autos. Ordne jeder Fahrsituation die Form der Wasseroberfläche relativ zur Schale zu.',
    pairs: [
      ['Das Auto fährt mit konstantem Tempo geradeaus.', 'Die Oberfläche ist waagerecht.'],
      ['Das Auto fährt kräftig an.', 'Die Oberfläche steigt zur Rückseite des Autos hin an.'],
      ['Das Auto bremst stark.', 'Die Oberfläche steigt zur Vorderseite des Autos hin an.'],
    ],
    extra: 'Die Oberfläche wird in der Mitte der Schale höher als am Rand.',
    leftTitle: 'Fahrsituation',
    rightTitle: 'Wasseroberfläche',
    explanation:
      'Bei konstantem Tempo ist das Auto ein Inertialsystem: Die Oberfläche liegt senkrecht zur Gewichtskraft, also waagerecht. Beim Anfahren bleibt das träge Wasser zunächst zurück und staut sich hinten. Beim Bremsen bewegt es sich weiter und staut sich vorn. Im Bezugssystem des Autos wirkt dabei eine Trägheitskraft entgegen der Beschleunigung des Autos, und die Oberfläche steht senkrecht zur Summe aus ihr und der Gewichtskraft.',
    fachwissen: FW_TR.schein,
  }),
  sort({
    key: 'tr-sort-traegheitskraft',
    q: 'Im Bezugssystem eines beschleunigten Fahrzeugs gilt für die Trägheitskraft F = m · a_S. Ordne die vier Fälle nach dem Betrag dieser Kraft, beginne mit dem größten.',
    labels: [
      'Kind: m = 40 kg, a_S = 4,0 m/s²',
      'Frau: m = 70 kg, a_S = 2,0 m/s²',
      'Gepäckstück: m = 25 kg, a_S = 4,0 m/s²',
      'Mann: m = 90 kg, a_S = 1,0 m/s²',
    ],
    explanation:
      'Aus F = m · a_S folgen 40 · 4,0 N = 160 N, 70 · 2,0 N = 140 N, 25 · 4,0 N = 100 N und 90 · 1,0 N = 90 N. Der schwerste Mensch hat hier die kleinste Trägheitskraft, weil die Beschleunigung nur 1,0 m/s² beträgt: Es kommt auf das Produkt aus Masse und Beschleunigung an.',
    fachwissen: FW_TR.schein,
  }),
)

// ─── 6) F = m·a: vektoriell, Komponenten, schiefe Ebene mit Reibung ───────────

const FW_KR = {
  vektor: fw(
    'Das Grundgesetz lautet vektoriell ΣF = m · a. Die resultierende Kraft ist die Vektorsumme aller Kräfte, die auf den Körper wirken. Es gilt 1 N = 1 kg · m/s².',
  ),
  komponenten: fw(
    'Man zerlegt jede Kraft in Komponenten, F_x = F · cos α und F_y = F · sin α mit dem Winkel α gegen die x-Achse. In einer Zeichnung stellt man Kräfte als Pfeile dar, deren Länge dem Betrag und deren Richtung der Kraftrichtung entspricht.',
  ),
  ebene: fw(
    'Auf der schiefen Ebene mit dem Neigungswinkel α gilt: Die Hangabtriebskraft ist F_H = m · g · sin α (parallel zur Ebene), die Normalkraft F_N = m · g · cos α (senkrecht). Die Gleitreibungskraft ist F_R = μ · F_N.',
  ),
  zugwinkel: fw(
    'Zieht eine Kraft F unter dem Winkel α zur Waagerechten, hat sie die waagerechte Komponente F · cos α und die senkrechte Komponente F · sin α. Auf einer waagerechten Unterlage ist die Normalkraft die Summe der senkrechten Kräfte, und die Gleitreibungskraft ist F_R = μ · F_N.',
  ),
  gleichgewicht: fw(
    'Im Gleichgewicht ist die Vektorsumme aller Kräfte null. Ein Körper im Gleichgewicht ruht oder bewegt sich mit konstanter Geschwindigkeit.',
  ),
  trig: fw(
    'Eine Kraft F unter dem Winkel α gegen die x-Achse hat die Komponenten F_x = F · cos α und F_y = F · sin α. Der Betrag folgt umgekehrt aus F = √(F_x² + F_y²).',
  ),
  einheit: fw(
    'Einheiten folgen aus den definierenden Gleichungen der Größen. Man prüft eine Einheit, indem man sie in Basiseinheiten (kg, m, s) ausdrückt und auf beiden Seiten der Gleichung vergleicht.',
  ),
  aenderung: fw(
    'Aus ΣF = m · a folgt a = ΣF / m. Bei mehreren Kräften zählt zuerst die Vektorsumme, dann teilt man durch die Masse.',
  ),
} as const

const kraft: Topic['generate'] = mixedVariants(
  val({
    key: 'kr-val-eisblock-zwei-taue',
    q: 'Ein Eisblock (Masse 8,0 kg) liegt auf glattem Eis (Reibung vernachlässigt). Zwei Taue ziehen waagerecht an ihm: eines mit 30 N nach Osten, das andere mit 40 N nach Norden. Welchen Betrag hat die Beschleunigung des Blocks?',
    value: 6.25,
    unit: 'm/s²',
    explanation:
      'Die Kräfte stehen senkrecht aufeinander, die resultierende Kraft hat den Betrag F = √((30 N)² + (40 N)²) = 50 N und zeigt nach Nordosten. Damit ist a = F / m = 50 N : 8,0 kg = 6,25 m/s². Man erhält dasselbe, wenn man erst die Komponenten a_x = 3,75 m/s² und a_y = 5,0 m/s² berechnet und √(a_x² + a_y²) bildet.',
    fachwissen: FW_KR.vektor,
  }),
  val({
    key: 'kr-val-bollerwagen-deichsel',
    q: 'Ein Bollerwagen mit Ladung (zusammen 20 kg) wird an der Deichsel mit 100 N unter 37° zur Waagerechten schräg nach oben gezogen. Die Gleitreibungszahl beträgt 0,25 (cos 37° = 0,80; sin 37° = 0,60; g = 9,81 m/s²). Wie groß ist die Beschleunigung des Wagens?',
    value: 2.3,
    unit: 'm/s²',
    eps: 0.02,
    explanation:
      'Waagerecht wirkt F · cos 37° = 80 N, senkrecht nach oben F · sin 37° = 60 N. Die Normalkraft ist F_N = m · g − 60 N = 196,2 N − 60 N = 136,2 N, die Reibungskraft F_R = 0,25 · 136,2 N ≈ 34,1 N. Die resultierende waagerechte Kraft ist 80 N − 34,1 N = 45,9 N, also a = 45,9 N : 20 kg ≈ 2,3 m/s². Beim waagerechten Zug mit 100 N wäre a = (100 N − 49 N) : 20 kg ≈ 2,55 m/s²: Der Zug schräg nach oben verringert zwar die Reibung, verliert aber mehr durch die kleinere waagerechte Komponente.',
    fachwissen: FW_KR.zugwinkel,
  }),
  val({
    key: 'kr-val-rutsche-paket',
    q: 'Ein Paket gleitet auf einer Rutsche mit der Neigung 25° nach unten. Die Gleitreibungszahl beträgt 0,30 (sin 25° = 0,423; cos 25° = 0,906; g = 9,81 m/s²). Wie groß ist seine Beschleunigung?',
    value: 1.48,
    unit: 'm/s²',
    eps: 0.02,
    explanation:
      'Parallel zur Rutsche wirkt die Hangabtriebskraft m · g · sin 25° hangabwärts und die Reibungskraft μ · m · g · cos 25° hangaufwärts. Die Masse kürzt sich: a = g · (sin 25° − μ · cos 25°) = 9,81 m/s² · (0,423 − 0,30 · 0,906) = 9,81 m/s² · 0,151 ≈ 1,48 m/s². Ohne Reibung wären es 4,15 m/s².',
    fachwissen: FW_KR.ebene,
  }),
  val({
    key: 'kr-val-foerderwagen-winde',
    q: 'Eine Seilwinde zieht einen Förderwagen (Masse 250 kg) mit konstanter Geschwindigkeit ein Gleis mit 20° Neigung hinauf (Rollreibungszahl 0,05; sin 20° = 0,342; cos 20° = 0,940; g = 9,81 m/s²). Wie groß ist die Zugkraft des Seils parallel zum Gleis?',
    value: 954,
    unit: 'N',
    eps: 6,
    explanation:
      'Bei konstanter Geschwindigkeit ist die Summe der Kräfte parallel zum Gleis null: F_Seil = F_H + F_R = m · g · (sin 20° + μ · cos 20°) = 250 kg · 9,81 m/s² · (0,342 + 0,05 · 0,940) = 2 452,5 N · 0,389 ≈ 954 N. Die Hangabtriebskraft allein beträgt 839 N, die Rollreibung kommt mit 115 N hinzu.',
    fachwissen: FW_KR.ebene,
  }),
  kraftmesser({
    key: 'kr-meter-quader-haltekraft',
    mode: 'set',
    q: 'Ein Quader (Masse 0,51 kg) soll mit konstanter Geschwindigkeit eine um 30° geneigte Platte hinabgleiten. Damit er nicht schneller wird, hält ihn ein Kraftmesser parallel zur Platte hangaufwärts. Die Gleitreibungszahl beträgt 0,30 (sin 30° = 0,500; cos 30° = 0,866; g = 9,81 N/kg). Stelle am Kraftmesser die Haltekraft ein.',
    max: 2,
    majorStep: 0.5,
    minorStep: 0.1,
    value: 1.2,
    explanation:
      'Bei konstanter Geschwindigkeit ist die Kräftesumme parallel zur Platte null: F_Halt + F_R = F_H, also F_Halt = m · g · (sin 30° − μ · cos 30°) = 0,51 kg · 9,81 N/kg · (0,500 − 0,30 · 0,866) = 5,003 N · 0,2402 ≈ 1,2 N. Die Reibung (1,30 N) trägt hier mehr als die Hälfte des Hangabtriebs von 2,50 N.',
    fachwissen: FW_KR.ebene,
  }),
  click({
    key: 'kr-click-resultierende-modellschiff',
    q: 'An einem Modellschiff im Versuchsbecken ziehen drei Leinen am Ursprung. Die Kräfte sind als Vektoren angegeben (1 Kästchen = 1 N): F₁ = (4 | 1), F₂ = (−1 | 3) und F₃ = (−5 | −2). Tippe auf die Spitze der resultierenden Kraft, die vom Ursprung ausgeht.',
    x: -2,
    y: 2,
    xMin: -6,
    xMax: 6,
    yMin: -4,
    yMax: 4,
    cellSize: 36,
    explanation:
      'Die Komponenten addiert man getrennt: ΣF_x = 4 − 1 − 5 = −2 N und ΣF_y = 1 + 3 − 2 = 2 N. Die resultierende Kraft ist F = (−2 | 2) N mit dem Betrag √8 N ≈ 2,8 N. Sie zeigt nach links oben, das Schiff wird dorthin beschleunigt.',
    fachwissen: FW_KR.komponenten,
  }),
  draw({
    key: 'kr-draw-gleichgewichtskraft',
    q: 'Auf einen Körper im Ursprung wirken F₁ = (5 | 2) N und F₂ = (−1 | −3) N (1 Kästchen = 1 N). Eine dritte Kraft F₃ soll den Körper im Gleichgewicht halten. Zeichne F₃ als Strecke vom Ursprung aus.',
    xMin: -5,
    xMax: 5,
    yMin: -4,
    yMax: 4,
    cellSize: 34,
    segments: [
      [
        [0, 0],
        [-4, 1],
      ],
    ],
    solution: 'Strecke von (0|0) nach (−4|1)',
    explanation:
      'Die Summe der beiden gegebenen Kräfte ist (5 − 1 | 2 − 3) = (4 | −1) N. Im Gleichgewicht muss F₃ die Summe aufheben: F₃ = −(4 | −1) N = (−4 | 1) N. Der Pfeil geht vom Ursprung zum Punkt (−4 | 1), sein Betrag ist √17 N ≈ 4,1 N.',
    fachwissen: FW_KR.gleichgewicht,
    instruction: 'Zeichne eine Strecke vom Ursprung (0 | 0) zur Spitze der Kraft:',
  }),
  mc({
    key: 'kr-mc-kraft-quer-zur-bewegung',
    q: 'Ein Körper gleitet auf glattem Boden mit 3 m/s nach Osten. Nun wirkt auf ihn eine konstante resultierende Kraft nach Norden. Wie bewegt er sich weiter?',
    correct: 'Die Ostgeschwindigkeit bleibt, eine Nordgeschwindigkeit wächst dazu: Die Bahn wird gekrümmt.',
    wrong: [
      'Er ändert sofort seine Richtung nach Norden, weil die Kraft die Bewegungsrichtung vorgibt.',
      'Er wird langsamer, weil die Kraft nicht in Bewegungsrichtung zeigt und deshalb bremst.',
      'Er bewegt sich geradeaus weiter, denn eine Kraft quer zur Geschwindigkeit ändert sie nicht.',
    ],
    explanation:
      'Die Beschleunigung zeigt in Richtung der resultierenden Kraft, also nach Norden. Die Ostkomponente der Geschwindigkeit bleibt 3 m/s, die Nordkomponente wächst linear mit der Zeit. Der Geschwindigkeitsvektor dreht sich nach Norden, sein Betrag √(3² + (a · t)²) m/s nimmt zu. Die Bahn ist eine Parabel.',
    fachwissen: FW_KR.vektor,
  }),
  mc({
    key: 'kr-mc-normalkraft-schraeger-zug',
    q: 'Eine Kiste wird mit der Kraft F unter einem Winkel schräg nach oben über den Boden gezogen. Wie verändert sich dadurch die Normalkraft gegenüber der Kiste ohne Zug?',
    correct:
      'Sie wird kleiner als m · g, weil die Zugkraft eine Komponente nach oben hat.',
    wrong: [
      'Sie bleibt gleich m · g, weil die Gewichtskraft unabhängig von der Zugkraft ist.',
      'Sie wird größer als m · g, weil die Zugkraft zusätzlich auf den Boden drückt.',
      'Sie hängt nur von der Reibungszahl ab und ändert sich nicht mit dem Winkel.',
    ],
    explanation:
      'Senkrecht zum Boden gilt ΣF_y = 0: F_N + F · sin α − m · g = 0, also F_N = m · g − F · sin α. Der Boden trägt weniger Gewicht, und die Gleitreibungskraft μ · F_N wird kleiner. Zieht man schräg nach unten (Schieben), ist die Normalkraft dagegen größer als m · g.',
    fachwissen: FW_KR.komponenten,
  }),
  mc({
    key: 'kr-mc-gleichgewicht-drei-kraefte',
    q: 'Drei Kräfte in der Ebene halten einen Körper im Gleichgewicht. Welche Aussage über die drei Kraftpfeile stimmt?',
    correct:
      'Aneinandergelegt bilden sie ein geschlossenes Dreieck, die Summe ist also null.',
    wrong: [
      'Sie liegen immer auf einer Geraden, sonst entstünde eine Beschleunigung.',
      'Jede Kraft hat denselben Betrag wie die Summe der Beträge der beiden anderen.',
      'Alle drei Kräfte müssen betragsgleich sein, sonst bliebe eine Restkraft.',
    ],
    explanation:
      'Gleichgewicht heißt F₁ + F₂ + F₃ = 0. Legt man die Pfeile nacheinander an, kehrt man zum Startpunkt zurück: ein geschlossenes Dreieck. Jede Kraft hebt die Summe der beiden anderen auf. Die Beträge können verschieden sein; sie müssen nur die Dreiecksungleichung erfüllen. Kräfte auf einer Geraden sind ein Sonderfall.',
    fachwissen: FW_KR.gleichgewicht,
  }),
  multi({
    key: 'kr-multi-hinauf-hinab',
    q: 'Ein Körper gleitet auf einer rauen schiefen Ebene (Neigung α, Gleitreibungszahl μ). Welche Aussagen sind richtig?',
    correct: [
      'Beim Hinaufgleiten (nach einem Anstoß) zeigen Hangabtriebskraft und Reibungskraft hangabwärts; mit der Achse hangaufwärts ist a = −g · (sin α + μ · cos α).',
      'Beim Hinabgleiten ist der Betrag der Beschleunigung kleiner als beim Hinaufgleiten.',
      'Die Masse des Körpers kürzt sich aus der Beschleunigung heraus.',
    ],
    wrong: [
      'Beim Hinaufgleiten zeigt die Reibungskraft hangaufwärts, weil der Körper nach oben gleitet und die Reibung ihn mitnimmt.',
      'Am höchsten Punkt bleibt der Körper unabhängig von Neigungswinkel α und Reibungszahl μ immer liegen.',
    ],
    explanation:
      'Die Reibungskraft ist stets der Bewegung relativ zur Unterlage entgegengerichtet: Beim Hinaufgleiten zeigt sie hangabwärts und addiert sich zum Hangabtrieb, beim Hinabgleiten zeigt sie hangaufwärts und subtrahiert sich. Deshalb ist |a| beim Hinaufgleiten größer. In beiden Fällen sind alle Kräfte proportional zu m, also kürzt sich die Masse. Ob der Körper oben liegen bleibt, hängt davon ab, ob die Haftreibung den Hangabtrieb halten kann.',
    fachwissen: FW_KR.ebene,
  }),
  multi({
    key: 'kr-multi-komponenten-getrennt',
    q: 'Auf einen Körper wirken mehrere Kräfte in der Ebene. Welche Aussagen über die Anwendung von ΣF = m · a sind richtig?',
    correct: [
      'Die Gleichungen ΣF_x = m · a_x und ΣF_y = m · a_y gelten getrennt voneinander.',
      'Ist ΣF_y = 0, kann der Körper trotzdem in x-Richtung beschleunigt werden.',
      'Der Betrag der resultierenden Kraft folgt aus √((ΣF_x)² + (ΣF_y)²).',
    ],
    wrong: [
      'Der Betrag der resultierenden Kraft ist die Summe der Beträge aller einzelnen Kräfte.',
      'Eine Kraft und ihre beiden Komponenten müssen alle in die Kräftesumme eingehen.',
    ],
    explanation:
      'Die Komponenten verschiedener Richtungen sind unabhängig. Die Kräftesumme erhält man komponentenweise, ihr Betrag mit dem Satz des Pythagoras; er ist kleiner als die Summe der Einzelbeträge, wenn die Kräfte nicht in dieselbe Richtung zeigen. Eine Kraft darf entweder als Ganzes oder als Komponenten gezählt werden, nicht beides.',
    fachwissen: FW_KR.komponenten,
  }),
  pairs({
    key: 'kr-pairs-zerlegung',
    q: 'Eine Kraft von 50 N zeigt unter dem Winkel α gegen die x-Achse (cos 30° = 0,866; sin 30° = 0,5). Ordne jedem Winkel die Komponenten (F_x | F_y) zu.',
    pairs: [
      ['α = 0°', '50 N | 0 N'],
      ['α = 90°', '0 N | 50 N'],
      ['α = 30°', '43 N | 25 N'],
      ['α = 60°', '25 N | 43 N'],
    ],
    extra: '35 N | 35 N',
    explanation:
      'Bei 0° liegt die ganze Kraft in x-Richtung, bei 90° in y-Richtung. Für 30° gilt F_x = 50 N · 0,866 ≈ 43 N und F_y = 50 N · 0,5 = 25 N. Für 60° vertauschen sich die Werte, weil cos 60° = sin 30° und sin 60° = cos 30° ist. Zwei gleiche Komponenten von 35 N gehören zu 45°.',
    fachwissen: FW_KR.trig,
  }),
  sort({
    key: 'kr-sort-beschleunigung-ebenen',
    q: 'Vier Körper gleiten eine schiefe Ebene hinab, drei davon mit Gleitreibung (g = 9,81 m/s²; sin 30° = 0,5; cos 30° = sin 60° = 0,866; sin 45° = cos 45° = 0,707; cos 60° = 0,5). Ordne die Fälle nach dem Betrag der Beschleunigung, beginne mit dem größten.',
    labels: [
      'α = 60°, μ = 0,50',
      'α = 30°, μ = 0',
      'α = 45°, μ = 0,50',
      'α = 30°, μ = 0,30',
    ],
    explanation:
      'Mit a = g · (sin α − μ · cos α): 60° und μ = 0,50 gibt 9,81 · (0,866 − 0,25) ≈ 6,0 m/s²; 30° ohne Reibung gibt 4,9 m/s²; 45° und μ = 0,50 gibt 9,81 · (0,707 − 0,354) ≈ 3,5 m/s²; 30° und μ = 0,30 gibt 9,81 · (0,5 − 0,260) ≈ 2,4 m/s². Mehr Reibung oder ein kleinerer Winkel verringern die Beschleunigung.',
    fachwissen: FW_KR.ebene,
  }),
  multi({
    key: 'kr-multi-einheit-newton',
    q: 'Die Einheit Newton ist über das Grundgesetz definiert. Welche Aussagen sind richtig?',
    correct: [
      '1 N ist die Kraft, die einem Körper der Masse 1 kg die Beschleunigung 1 m/s² erteilt.',
      'In Basiseinheiten ist 1 N = 1 kg · m/s².',
      'Ein Körper der Masse 0,10 kg hat bei g = 9,81 N/kg eine Gewichtskraft von etwa 1 N.',
    ],
    wrong: [
      '1 N = 1 kg · m/s, denn Kraft ist Masse mal Geschwindigkeit.',
      '1 N = 1 kg · m²/s², denn Kraft hat dieselbe Einheit wie Energie.',
    ],
    explanation:
      'Aus F = m · a folgt [F] = kg · m/s². Masse mal Geschwindigkeit (kg · m/s) ist der Impuls, nicht die Kraft. Der Ausdruck kg · m²/s² ist die Einheit 1 J der Energie, die man als 1 N · 1 m schreibt. Für 0,10 kg erhält man m · g = 0,10 kg · 9,81 N/kg ≈ 0,98 N, also etwa 1 N.',
    fachwissen: FW_KR.einheit,
  }),
  cause({
    key: 'kr-cause-kraft-aenderung',
    q: 'Ein Körper wird durch mehrere Kräfte beschleunigt. Ordne jeder Änderung die Folge für seine Beschleunigung zu.',
    pairs: [
      [
        'Alle Kräfte werden verdoppelt (Masse gleich).',
        'Die Beschleunigung verdoppelt sich, ihre Richtung bleibt.',
      ],
      [
        'Die Masse wird verdoppelt (Kräfte gleich).',
        'Die Beschleunigung halbiert sich, ihre Richtung bleibt.',
      ],
      [
        'Eine zusätzliche Kraft quer zur bisherigen resultierenden Kraft kommt hinzu.',
        'Die Beschleunigung ändert Betrag und Richtung.',
      ],
    ],
    extra: 'Die Beschleunigung bleibt gleich, weil sich die Wirkungen ausgleichen.',
    leftTitle: 'Änderung',
    rightTitle: 'Folge für a',
    explanation:
      'Aus a = ΣF / m folgt: Doppelte Kräfte geben doppeltes a in derselben Richtung, doppelte Masse halbes a. Eine quer wirkende zusätzliche Kraft verändert die Vektorsumme nach Betrag und Richtung, damit auch a. Nur wenn sich die zusätzliche Kraft mit einer anderen aufhebt, bleibt a gleich; das ist hier nicht gegeben.',
    fachwissen: FW_KR.aenderung,
  }),
)

// ─── 7) Wechselwirkungsgesetz: Kraftpaare und Freikörperbild ──────────────────

const FW_WW = {
  drittes: fw(
    'Wechselwirkungsgesetz (3. Newtonsches Gesetz): Übt ein Körper A auf einen Körper B die Kraft F_AB aus, so übt B auf A die Kraft F_BA = −F_AB aus. Bei zwei Körpern bezeichnet man die Kräfte als Wechselwirkungspaar.',
  ),
  einfuehrung: fw(
    'Das Wechselwirkungsgesetz ist das dritte der Newtonschen Gesetze und beschreibt die Kräfte, die zwei Körper aufeinander ausüben. Eine Kraft kennzeichnet man durch zwei Angaben: welcher Körper sie ausübt und auf welchen sie wirkt.',
  ),
  beschleunigung: fw(
    'Das Grundgesetz a = F/m wird immer auf einen einzelnen Körper angewandt, und zwar mit den Kräften, die auf diesen Körper wirken. Die Beschleunigungen zweier Körper berechnet man deshalb getrennt, auch wenn sie durch dasselbe Kraftpaar zusammenhängen.',
  ),
  bezugskoerper: fw(
    'Das Grundgesetz ΣF = m · a ist stets auf einen einzelnen Körper bezogen. Man muss deshalb festlegen, welcher Körper betrachtet wird, bevor man die Kräfte addiert.',
  ),
  gewicht: fw(
    'Eine Kraft wird durch zwei Angaben gekennzeichnet: welcher Körper sie ausübt und auf welchen Körper sie wirkt. Die Gewichtskraft eines Körpers ist die Anziehungskraft der Erde auf ihn.',
  ),
  gehen: fw(
    'Beim Gehen wirken Kräfte zwischen der Schuhsohle und dem Boden. Die Beschaffenheit der Berührflächen beeinflusst, wie große Kräfte dort übertragen werden können.',
  ),
  grundgesetz: fw(
    'Nach dem Grundgesetz ergibt sich die Beschleunigung eines Körpers aus a = ΣF/m. Zug- und Reibungskräfte gehören ebenso zu den Kräften wie die Gewichtskraft.',
  ),
  erde: fw(
    'Die Beschleunigung eines Körpers ist a = F/m. Die Erde hat die Masse 5,97 · 10²⁴ kg.',
  ),
  gleichgewicht: fw(
    'Zwei Kräfte, die am selben Körper angreifen und sich aufheben, sind im Gleichgewicht, bilden aber kein Wechselwirkungspaar. Bei einem Wechselwirkungspaar sind die Rollen der beiden Körper vertauscht: „A auf B“ und „B auf A“.',
  ),
  freikoerper: fw(
    'Ein Freikörperbild ist eine Skizze, in der man den betrachteten Körper aus seiner Umgebung herauslöst und die auf ihn wirkenden Kräfte als Pfeile mit ihrem Angriffspunkt einzeichnet. Ein Körper im Gleichgewicht hat eine verschwindende Kräftesumme.',
  ),
  freikoerperRegeln: fw(
    'Ein Freikörperbild ist eine Skizze, die man anfertigt, bevor man das Grundgesetz anwendet. Zeichnet man es richtig, kann man aus ihm die Gleichungen ΣF_x = m · a_x und ΣF_y = m · a_y ablesen.',
  ),
} as const

const wechselwirkung: Topic['generate'] = mixedVariants(
  val({
    key: 'ww-val-apfel-erde',
    q: 'Ein Apfel (Masse 0,20 kg) fällt zur Erde (Ortsfaktor 9,81 N/kg). Die Erde hat die Masse 5,97 · 10²⁴ kg. Welche Beschleunigung erfährt die Erde durch die Anziehungskraft des Apfels? Gib den Wert in Einheiten von 10⁻²⁵ m/s² an.',
    value: 3.3,
    unit: '· 10⁻²⁵ m/s²',
    eps: 0.05,
    explanation:
      'Die Kraft der Erde auf den Apfel beträgt F = m · g = 0,20 kg · 9,81 N/kg = 1,96 N. Nach dem Wechselwirkungsgesetz zieht der Apfel die Erde mit derselben Kraft an. Ihre Beschleunigung ist a = F / M = 1,96 N : (5,97 · 10²⁴ kg) ≈ 3,3 · 10⁻²⁵ m/s². Das ist unmessbar klein, weil die Erdmasse so groß ist.',
    fachwissen: FW_WW.beschleunigung,
  }),
  val({
    key: 'ww-val-boote-treffen',
    q: 'Zwei Boote (Boot A mit Fischer: 180 kg, Boot B mit Fischer: 270 kg) liegen 25 m voneinander entfernt auf ruhigem Wasser und sind durch ein lockeres Seil verbunden. Fischer A holt das Seil ein; die Seilkraft beträgt konstant 54 N (Wasserwiderstand vernachlässigt). Wie weit hat sich Boot A bis zum Zusammentreffen der Boote bewegt?',
    value: 15,
    unit: 'm',
    explanation:
      'Das Seil übt auf beide Boote Kräfte gleichen Betrags aus: a_A = 54 N : 180 kg = 0,30 m/s² und a_B = 54 N : 270 kg = 0,20 m/s². Die Boote nähern sich mit der Gesamtbeschleunigung 0,50 m/s²: 25 m = ½ · 0,50 m/s² · t², also t = 10 s. Boot A legt ½ · 0,30 m/s² · (10 s)² = 15 m zurück, Boot B 10 m. Die Strecken verhalten sich umgekehrt wie die Massen.',
    fachwissen: FW_WW.beschleunigung,
  }),
  val({
    key: 'ww-val-kisten-haftkraft',
    q: 'Eine Kiste A (20 kg) liegt auf einer größeren Kiste B (30 kg), die auf glattem Boden steht. Man schiebt B waagerecht mit 100 N; A rutscht dabei nicht auf B (der Boden ist reibungsfrei). Mit welcher Kraft wirkt B (Haftreibung) auf A?',
    value: 40,
    unit: 'N',
    explanation:
      'Beide Kisten bewegen sich mit derselben Beschleunigung a = 100 N : 50 kg = 2,0 m/s². Auf A wirkt in waagerechter Richtung nur die Haftreibungskraft von B: F = m_A · a = 20 kg · 2,0 m/s² = 40 N. A übt auf B die Gegenkraft von 40 N entgegen der Schieberichtung aus; für B gilt 100 N − 40 N = 30 kg · 2,0 m/s².',
    fachwissen: FW_WW.bezugskoerper,
  }),
  click({
    key: 'ww-click-gegenkraft-magnet',
    q: 'Ein Magnet A übt auf einen Magneten B die Kraft F_AB = (−3 | 2) N aus (1 Kästchen = 1 N). Beide Kräfte des Paares werden als Pfeile gezeichnet, die im Ursprung beginnen. Tippe auf die Spitze der Kraft F_BA, die B auf A ausübt.',
    x: 3,
    y: -2,
    xMin: -4,
    xMax: 4,
    yMin: -3,
    yMax: 3,
    cellSize: 38,
    explanation:
      'Die Gegenkraft hat denselben Betrag und die entgegengesetzte Richtung: F_BA = −F_AB = (3 | −2) N. Ihre Spitze liegt im Punkt (3 | −2), auf der anderen Seite des Ursprungs. Beide Kräfte greifen an verschiedenen Körpern an (F_AB an B, F_BA an A); sie heben sich nicht auf.',
    fachwissen: FW_WW.einfuehrung,
  }),
  draw({
    key: 'ww-draw-freikoerper-kiste',
    q: 'Eine Kiste (Masse 3,0 kg) ruht auf einem waagerechten Boden, obwohl eine Person mit 20 N waagerecht nach rechts an ihr zieht. Zeichne das Freikörperbild der Kiste: alle vier Kräfte auf die Kiste als Strecken vom Angriffspunkt (0 | 0) aus (1 Kästchen = 10 N; Modellwert g = 10 N/kg).',
    xMin: -3,
    xMax: 3,
    yMin: -4,
    yMax: 4,
    cellSize: 34,
    segments: [
      [
        [0, 0],
        [2, 0],
      ],
      [
        [0, 0],
        [-2, 0],
      ],
      [
        [0, 0],
        [0, -3],
      ],
      [
        [0, 0],
        [0, 3],
      ],
    ],
    solution:
      'Zugkraft (0|0) nach (2|0); Haftreibungskraft (0|0) nach (−2|0); Gewichtskraft (0|0) nach (0|−3); Normalkraft (0|0) nach (0|3)',
    explanation:
      'Auf die Kiste wirken: die Zugkraft der Person (20 N nach rechts), die Haftreibungskraft des Bodens (20 N nach links, weil die Kiste ruht), die Gewichtskraft (30 N nach unten) und die Normalkraft des Bodens (30 N nach oben). Kräfte, die die Kiste auf die Person oder den Boden ausübt, gehören nicht ins Bild.',
    fachwissen: FW_WW.freikoerper,
    instruction: 'Zeichne vier Strecken, die alle im Ursprung beginnen:',
  }),
  mc({
    key: 'ww-mc-pferd-wagen',
    q: 'Ein Pferd zieht einen Wagen. Nach dem Wechselwirkungsgesetz übt der Wagen auf das Pferd eine gleich große Kraft aus wie das Pferd auf den Wagen. Warum kann der Wagen trotzdem beschleunigt werden?',
    correct:
      'Die Kräfte greifen an verschiedenen Körpern an; für den Wagen zählt nur die Kräftesumme auf ihn.',
    wrong: [
      'Die Kraft des Pferdes auf den Wagen ist etwas größer als die Gegenkraft, weil das Pferd stärker ist.',
      'Die Gegenkraft setzt erst ein, nachdem sich der Wagen bewegt, und kann ihn deshalb nicht aufhalten.',
      'Die Kräfte heben sich auf, aber der Wagen rollt durch seine Trägheit einfach weiter.',
    ],
    explanation:
      'Die Kraft des Pferdes auf den Wagen wirkt auf den Wagen, die Gegenkraft des Wagens auf das Pferd. Zur Beschleunigung des Wagens zählt nur die Kräftesumme auf ihn: Zugkraft minus Reibungskraft. Ist die Zugkraft größer als die Reibung, beschleunigt er. Das Pferd selbst kommt nach vorn, weil der Boden mit einer Reaktionskraft auf seine Hufe wirkt, die größer ist als der Zug des Wagens.',
    fachwissen: FW_WW.grundgesetz,
  }),
  mc({
    key: 'ww-mc-lampe-gegenkraft',
    q: 'Eine Lampe hängt an einem Seil an der Decke. Welche Kraft bildet mit der Gewichtskraft der Lampe (Kraft der Erde auf die Lampe) ein Wechselwirkungspaar?',
    correct: 'Die Anziehungskraft der Lampe auf die Erde, nach oben gerichtet.',
    wrong: [
      'Die Kraft des Seils auf die Lampe, nach oben gerichtet.',
      'Die Kraft der Lampe auf das Seil, nach unten gerichtet.',
      'Die Kraft des Seils auf die Decke, nach unten gerichtet.',
    ],
    explanation:
      'Die Gewichtskraft ist die Kraft „Erde auf Lampe“. Ihr Wechselwirkungspartner ist „Lampe auf Erde“. Die Seilkraft auf die Lampe hat denselben Betrag und die entgegengesetzte Richtung wie die Gewichtskraft, weil die Lampe ruht; beide greifen aber an derselben Lampe an, es ist ein Gleichgewicht, kein Wechselwirkungspaar. Die Seilkraft auf die Lampe bildet ihr Paar mit der Kraft der Lampe auf das Seil.',
    fachwissen: FW_WW.gewicht,
  }),
  mc({
    key: 'ww-mc-eis-gehen',
    q: 'Warum kann man auf völlig glattem Eis nicht normal losgehen?',
    correct:
      'Der Boden kann ohne Haftreibung keine waagerechte Kraft nach vorn auf einen ausüben.',
    wrong: [
      'Auf Eis ist die Gewichtskraft kleiner, deshalb drücken die Füße nicht fest genug.',
      'Auf Eis heben sich Kraft und Gegenkraft auf, weil sie am selben Körper angreifen.',
      'Eis übt keine Normalkraft auf die Füße aus, deshalb kann man sich nicht abdrücken.',
    ],
    explanation:
      'Beim Gehen drückt der Fuß nach hinten auf den Boden; die Gegenkraft des Bodens auf den Fuß zeigt nach vorn und beschleunigt den Menschen. Diese waagerechte Kraft ist Haftreibung. Auf glattem Eis ist sie praktisch null, auch wenn der Fuß nach hinten drückt: Es gibt keine nennenswerte Kraft nach vorn. Die Normalkraft des Eises bleibt vorhanden, und Kraft und Gegenkraft greifen immer an verschiedenen Körpern an.',
    fachwissen: FW_WW.gehen,
  }),
  mc({
    key: 'ww-mc-erde-apfel-beschleunigung',
    q: 'Ein fallender Apfel zieht die Erde mit derselben Kraft an, mit der die Erde ihn anzieht. Warum bemerkt man die Bewegung der Erde nicht?',
    correct:
      'Die Kräfte sind gleich groß, doch wegen der riesigen Erdmasse ist a = F/m winzig.',
    wrong: [
      'Die Kraft des Apfels auf die Erde ist kleiner, weil der Apfel weniger Masse hat.',
      'Die Gegenkraft wirkt nur, solange der Apfel die Erde berührt, und fehlt im freien Fall.',
      'Die Erde bewegt sich nicht, weil sie durch den Boden unter dem Apfel festgehalten wird.',
    ],
    explanation:
      'Das Wechselwirkungsgesetz gilt unabhängig von den Massen: Beide Kräfte haben denselben Betrag. Die Beschleunigungen sind aber verschieden, a = F/m: Die Erde ist etwa 10²⁵-mal schwerer als der Apfel, ihre Beschleunigung ist entsprechend winzig. Eine Berührung ist für die Gravitationskraft nicht nötig.',
    fachwissen: FW_WW.erde,
  }),
  multi({
    key: 'ww-multi-kraftpaare-magnet',
    q: 'Ein Magnet haftet an einer senkrechten Stahltafel, ohne zu rutschen. Welche Kraftpaare sind Wechselwirkungspaare (Kraft und Gegenkraft)?',
    correct: [
      'Magnetkraft des Magneten auf die Tafel und Magnetkraft der Tafel auf den Magneten.',
      'Haftreibungskraft der Tafel auf den Magneten und Haftreibungskraft des Magneten auf die Tafel.',
      'Gewichtskraft des Magneten (Erde auf Magnet) und Anziehungskraft des Magneten auf die Erde.',
    ],
    wrong: [
      'Gewichtskraft des Magneten und Haftreibungskraft der Tafel auf den Magneten.',
      'Magnetkraft der Tafel auf den Magneten und Haftreibungskraft der Tafel auf den Magneten.',
    ],
    explanation:
      'Ein Wechselwirkungspaar besteht aus „A auf B“ und „B auf A“ derselben Art. Gewichtskraft und Haftreibungskraft der Tafel wirken beide auf den Magneten und halten sich im Gleichgewicht, bilden also kein Paar. Magnetkraft und Haftreibung der Tafel auf den Magneten sind verschiedene Kräfte am selben Körper; ihre Gegenkräfte wirken auf die Tafel.',
    fachwissen: FW_WW.einfuehrung,
  }),
  multi({
    key: 'ww-multi-eigenschaften',
    q: 'Welche Aussagen über zwei Kräfte, die ein Wechselwirkungspaar bilden, sind richtig?',
    correct: [
      'Sie sind gleich groß und entgegengesetzt gerichtet.',
      'Sie haben dieselbe Art, zum Beispiel beide Gravitations- oder beide Reibungskräfte.',
      'Sie bestehen gleichzeitig; keine ist früher da als die andere.',
    ],
    wrong: [
      'Sie heben sich gegenseitig auf, weil sie am selben Körper angreifen.',
      'Sie treten nur bei Berührung der Körper auf.',
    ],
    explanation:
      'Kraft und Gegenkraft haben denselben Betrag, entgegengesetzte Richtung, dieselbe Art und treten gleichzeitig auf. Sie greifen aber an verschiedenen Körpern an und können sich deshalb nicht aufheben. Auch ohne Berührung gibt es Paare: Gravitation, elektrische und magnetische Kräfte wirken über Abstand.',
    fachwissen: FW_WW.einfuehrung,
  }),
  multi({
    key: 'ww-multi-freikoerper-regeln',
    q: 'Welche Regeln gelten für ein Freikörperbild eines Körpers K?',
    correct: [
      'Es werden nur Kräfte eingezeichnet, die von anderen Körpern auf K wirken.',
      'Gewichtskraft und Normalkraft auf K bilden kein Wechselwirkungspaar.',
      'Jede Kraft wird als Pfeil mit ihrem Angriffspunkt gezeichnet.',
    ],
    wrong: [
      'Auch Kräfte, die K auf andere Körper ausübt, werden eingezeichnet.',
      'Zu jeder gezeichneten Kraft wird ihre Gegenkraft im selben Bild ergänzt.',
    ],
    explanation:
      'Im Freikörperbild interessiert nur, was K beschleunigt oder im Gleichgewicht hält: Kräfte von außen auf K. Die Gegenkräfte greifen an anderen Körpern an und würden im Bild von K doppelt zählen. Gewichts- und Normalkraft wirken beide auf K; sie sind nur zufällig gleich groß, wenn K ruht.',
    fachwissen: FW_WW.freikoerperRegeln,
  }),
  pairs({
    key: 'ww-pairs-gegenkraft',
    q: 'Ordne jeder Kraft ihre Gegenkraft (das Wechselwirkungspaar) zu.',
    pairs: [
      [
        'Die Reifen eines anfahrenden Autos üben auf die Straße eine Kraft nach hinten aus.',
        'Die Straße übt auf die Reifen eine gleich große Kraft nach vorn aus.',
      ],
      [
        'Die Erde zieht den Mond an.',
        'Der Mond zieht die Erde mit gleich großer Kraft an.',
      ],
      [
        'Das Wasser übt auf einen schwimmenden Korken eine Auftriebskraft nach oben aus.',
        'Der Korken drückt mit gleich großer Kraft nach unten auf das Wasser.',
      ],
      [
        'Ein Seil zieht einen Eimer nach oben.',
        'Der Eimer zieht das Seil mit gleich großer Kraft nach unten.',
      ],
    ],
    extra: 'Die Erde zieht den Eimer mit seiner Gewichtskraft nach unten.',
    explanation:
      'Jede Gegenkraft hat die Rollen vertauscht: „Reifen auf Straße“ ↔ „Straße auf Reifen“, „Erde auf Mond“ ↔ „Mond auf Erde“, „Wasser auf Korken“ ↔ „Korken auf Wasser“, „Seil auf Eimer“ ↔ „Eimer auf Seil“. Die Gewichtskraft des Eimers ist die Kraft „Erde auf Eimer“, ihr Paar ist „Eimer auf Erde“.',
    fachwissen: FW_WW.einfuehrung,
  }),
  sort({
    key: 'ww-sort-wagen-abstossen',
    q: 'Vier Wagen werden auf einer glatten Bahn jeweils von einer Feder abgestoßen; die Federkraft auf jeden Wagen beträgt 6,0 N (Reibung vernachlässigt). Ordne die Wagen nach ihrer Beschleunigung, beginne mit der größten.',
    labels: ['Wagen mit 0,30 kg', 'Wagen mit 0,50 kg', 'Wagen mit 0,75 kg', 'Wagen mit 1,2 kg'],
    explanation:
      'Für jeden Wagen gilt a = F / m mit F = 6,0 N: 20 m/s², 12 m/s², 8,0 m/s² und 5,0 m/s². Auf den Partner (die Feder bzw. den anderen Wagen) wirkt jeweils die gleich große Gegenkraft; die Beschleunigungen unterscheiden sich nur wegen der Massen.',
    fachwissen: FW_WW.beschleunigung,
  }),
  cause({
    key: 'ww-cause-situation-folge',
    q: 'Ordne jeder Situation die Folge nach dem Wechselwirkungsgesetz zu.',
    pairs: [
      [
        'Du drückst mit 50 N gegen eine feste Wand.',
        'Die Wand drückt mit 50 N auf deine Hand.',
      ],
      [
        'Zwei Wagen mit 0,5 kg und 1,5 kg stoßen sich mit einer Feder ab.',
        'Beide erfahren gleich große Kräfte, der leichtere hat die größere Beschleunigung.',
      ],
      [
        'Eine Schwimmerin stößt sich mit den Füßen vom Beckenrand ab.',
        'Der Beckenrand drückt sie nach vorn; diese Kraft beschleunigt sie.',
      ],
    ],
    extra: 'Die Kraft der Wand wächst mit der Masse der Wand.',
    leftTitle: 'Situation',
    rightTitle: 'Folge',
    explanation:
      'Die Kraft der Wand ist stets gleich der Kraft deiner Hand, unabhängig von der Masse der Wand. Bei der Feder sind die Kräfte auf beide Wagen gleich groß, die Beschleunigungen a = F/m verhalten sich umgekehrt wie die Massen. Die Schwimmerin drückt gegen den Rand; beschleunigt wird sie durch die Reaktionskraft, die der Rand auf sie ausübt.',
    fachwissen: FW_WW.einfuehrung,
  }),
)

// ─── 8) Anwendungen im Alltag: Aufzug mit Waage, Fahrbahnkurve, Rolle/Atwood ───

const FW_AN = {
  aufzug: fw(
    'Eine Waage zeigt die Kraft an, mit der sie belastet wird (Normalkraft F_N). Im Aufzug mit der Beschleunigung a (nach oben positiv) gilt F_N − m · g = m · a, also F_N = m · (g + a). Eine Waage in kg zeigt F_N/g an.',
  ),
  kurve: fw(
    'Ändert ein Fahrzeug auf einer Kreisbahn mit dem Radius r seine Richtung, hat es auch bei konstantem Tempo v die Beschleunigung a = v²/r zum Mittelpunkt hin; die dazu nötige Kraft ist F = m · v²/r. Auf flacher Straße liefert sie die Haftreibung der Reifen, die höchstens μ_H · m · g beträgt.',
  ),
  atwood: fw(
    'Zwei Massen an einem Seil über einer reibungsfreien, masselosen Rolle haben beim Loslassen dieselbe Beschleunigung a, solange das Seil gespannt und nicht dehnbar ist. Man wendet das Grundgesetz auf jede Masse einzeln an: Mit m₂ > m₁ gilt m₂ · g − F_S = m₂ · a und F_S − m₁ · g = m₁ · a.',
  ),
  rolleEbene: fw(
    'An einem Körper auf einer reibungsfreien schiefen Ebene wirkt parallel zur Ebene die Hangabtriebskraft m · g · sin α, an einer frei hängenden Masse die Gewichtskraft m · g. Das Seil überträgt auf beide Körper dieselbe Kraft; beide Körper haben dieselbe Beschleunigung.',
  ),
  schwerelos: fw(
    'Eine Waage zeigt die Kraft zwischen Körper und Unterlage an. Die Anziehungskraft der Erde nimmt mit dem Abstand vom Erdmittelpunkt ab.',
  ),
  waageVergleich: fw(
    'Eine Waage zeigt die Kraft an, mit der sie belastet wird, also die Normalkraft F_N und nicht die Gewichtskraft. Welche Anzeige sich ergibt, beantwortet das Grundgesetz ΣF = m · a für die Person auf der Waage.',
  ),
  formel: fw(
    'Formeln aus dem Grundgesetz prüft man durch Grenzfälle, zum Beispiel a = 0 oder gleiche Massen. Außerdem müssen die Einheiten beider Seiten übereinstimmen.',
  ),
  kurveBetrag: fw(
    'Für die gleichförmige Kreisbewegung mit Radius r und Tempo v hat die Beschleunigung den Betrag a = v²/r. Die Kreisbewegung wird in einem späteren Lernbereich genauer behandelt.',
  ),
  rolle: fw(
    'Eine masselose, reibungsfreie Rolle lenkt die Seilkraft nur um und ändert ihren Betrag nicht. Das Grundgesetz wendet man für jeden Körper einzeln an.',
  ),
  kurveKraft: fw(
    'Auf einer Kreisbahn braucht ein Körper eine Kraft, die ihn auf der Bahn hält. Auf einer flachen Straße kann diese Kraft nur von der Berührung zwischen Reifen und Fahrbahn stammen.',
  ),
} as const

const anwendung: Topic['generate'] = mixedVariants(
  val({
    key: 'an-val-waage-anfahren',
    q: 'Ein Fahrgast (Masse 64 kg) steht in einem Aufzug auf einer Waage, die in kg anzeigt (sie rechnet F_N : 9,81 N/kg um). Der Aufzug fährt nach oben an und beschleunigt mit 0,80 m/s² (g = 9,81 m/s²). Welche Masse zeigt die Waage an? Gib den Wert in kg an.',
    value: 69.2,
    unit: 'kg',
    eps: 0.1,
    explanation:
      'Die Waage misst die Normalkraft: F_N = m · (g + a) = 64 kg · (9,81 + 0,80) m/s² ≈ 679 N. Umgerechnet in kg ergibt sich 679 N : 9,81 N/kg ≈ 69,2 kg. Die Anzeige ist größer als die wahre Masse, solange der Aufzug nach oben beschleunigt; bei gleichförmiger Fahrt zeigt sie wieder 64 kg.',
    fachwissen: FW_AN.aufzug,
  }),
  val({
    key: 'an-val-kurve-radweg-kraft',
    q: 'Ein Radfahrer (zusammen mit dem Rad 80 kg) fährt auf einem ebenen Radweg mit 7,0 m/s durch eine Kurve mit dem Radius 25 m. Welche Kraft zum Kurvenmittelpunkt muss die Haftreibung zwischen Reifen und Boden mindestens liefern? Gib die Kraft in N an.',
    value: 156.8,
    unit: 'N',
    eps: 0.5,
    explanation:
      'Die Haftreibung muss die Kraft zum Mittelpunkt liefern: F = m · v²/r = 80 kg · (7,0 m/s)² / 25 m = 156,8 N. Bei der Gewichtskraft 785 N entspricht das einer Haftreibungszahl von mindestens 0,20; auf nassem Laub mit kleinerem Wert rutscht das Rad weg.',
    fachwissen: FW_AN.kurve,
  }),
  val({
    key: 'an-val-atwood-seilkraft',
    q: 'An einer Atwoodschen Fallmaschine hängen die Massen 0,40 kg und 0,60 kg an einem Faden über einer reibungsfreien, masselosen Rolle. Sie werden losgelassen (g = 9,81 m/s²). Wie groß ist die Kraft im Faden während der Bewegung?',
    value: 4.71,
    unit: 'N',
    eps: 0.02,
    explanation:
      'Aus m₂ · g − F_S = m₂ · a und F_S − m₁ · g = m₁ · a folgt durch Addition a = g · (m₂ − m₁) / (m₁ + m₂) = 9,81 m/s² · 0,20 / 1,00 = 1,96 m/s². Die Fadenkraft ist F_S = m₁ · (g + a) = 0,40 kg · 11,77 m/s² ≈ 4,71 N. Sie liegt zwischen den Gewichtskräften 3,92 N und 5,89 N der beiden Massen.',
    fachwissen: FW_AN.atwood,
  }),
  val({
    key: 'an-val-gegengewicht-aufzug',
    q: 'Eine Aufzugkabine (800 kg) ist über ein Seil und eine Umlenkrolle mit einem Gegengewicht (600 kg) verbunden. Der Antrieb ist ausgekuppelt, die Bremse wird gelöst (Reibung sowie Masse von Seil und Rolle vernachlässigt; g = 9,81 m/s²). Mit welcher Beschleunigung setzt sich die Kabine in Bewegung?',
    value: 1.4,
    unit: 'm/s²',
    eps: 0.02,
    explanation:
      'Wie bei der Fallmaschine gilt a = g · (m₂ − m₁) / (m₁ + m₂) = 9,81 m/s² · (800 − 600) kg / 1 400 kg ≈ 1,40 m/s². Die Kabine sinkt, das leichtere Gegengewicht steigt. Ohne Gegengewicht würde die Kabine mit g fallen; das Gegengewicht verringert die zu beschleunigende Nettolast und entlastet den Antrieb.',
    fachwissen: FW_AN.atwood,
  }),
  val({
    key: 'an-val-rolle-schiefe-ebene',
    q: 'Ein Wagen (2,0 kg) steht auf einer reibungsfreien schiefen Ebene (Neigung 30°; sin 30° = 0,5) und ist über ein Seil und eine reibungsfreie Rolle am oberen Ende der Ebene mit einem frei hängenden Gewichtsstück (3,0 kg) verbunden. Wie groß ist die Beschleunigung beim Loslassen (g = 9,81 m/s²)?',
    value: 3.92,
    unit: 'm/s²',
    eps: 0.02,
    explanation:
      'Treibend wirkt die Gewichtskraft des Gewichtsstücks, 3,0 kg · 9,81 N/kg = 29,4 N, gegen die Hangabtriebskraft des Wagens 2,0 kg · 9,81 N/kg · 0,5 = 9,81 N. Bewegt wird die Gesamtmasse 5,0 kg: a = (29,4 N − 9,81 N) / 5,0 kg ≈ 3,92 m/s². Das Gewichtsstück sinkt, der Wagen fährt die Ebene hinauf.',
    fachwissen: FW_AN.rolleEbene,
  }),
  val({
    key: 'an-val-schild-seile',
    q: 'Ein Verkehrsschild (Masse 15 kg) hängt ruhig an zwei gleich langen Seilen, die beide unter 30° gegen die Waagerechte geneigt sind (sin 30° = 0,5; g = 9,81 N/kg). Welche Kraft wirkt in jedem der beiden Seile? Gib die Kraft in N an.',
    value: 147.2,
    unit: 'N',
    eps: 0.2,
    explanation:
      'Das Schild ruht, die Kräftesumme ist null. Senkrecht tragen die senkrechten Komponenten beider Seile die Gewichtskraft: 2 · F · sin 30° = m · g = 147,15 N. Mit sin 30° = 0,5 folgt F = 147,15 N / (2 · 0,5) ≈ 147 N. Waagerecht heben sich die gleich großen Komponenten F · cos 30° der beiden Seile auf.',
    fachwissen: fw(
      'Die Summe aller Kräfte auf ein ruhendes Schild ist null. Seilkräfte zeigen entlang der Seile und lassen sich in Komponenten zerlegen.',
    ),
  }),
  kraftmesser({
    key: 'an-meter-eimer-aufzug',
    mode: 'set',
    q: 'Ein Eimer mit Wasser (zusammen 2,5 kg) hängt an einem Kraftmesser, den eine Person im Aufzug hält. Der Aufzug fährt nach oben an und beschleunigt mit 2,0 m/s² (g = 9,81 m/s²). Stelle den Kraftmesser auf seine Anzeige ein.',
    max: 35,
    majorStep: 5,
    minorStep: 0.5,
    value: 29.5,
    explanation:
      'Der Kraftmesser misst die Kraft auf den Eimer nach oben: F = m · (g + a) = 2,5 kg · (9,81 + 2,0) m/s² = 29,5 N. Im Stand würde er nur 24,5 N anzeigen. Die zusätzlichen 5,0 N liefern die Beschleunigung m · a.',
    fachwissen: FW_AN.aufzug,
  }),
  bars({
    key: 'an-bars-waage-phasen',
    q: 'Eine Person (60 kg) steht in einem Aufzug auf einer Federwaage, die die Kraft in N anzeigt. Zeichne die Anzeige für vier Phasen: Stillstand, Anfahren nach oben (a = 2,0 m/s² nach oben), gleichförmige Fahrt nach oben und Abbremsen der Aufwärtsfahrt (a = 2,0 m/s² nach unten). Modellwert g = 10 m/s².',
    categories: ['Stillstand', 'Anfahren auf', 'Gleichförmig', 'Abbremsen'],
    data: [600, 720, 600, 480],
    yMax: 800,
    step: 40,
    yLabel: 'Anzeige in N',
    explanation:
      'Die Waage zeigt F_N = m · (g + a) mit a nach oben positiv. Stillstand und gleichförmige Fahrt: 60 kg · 10 m/s² = 600 N. Anfahren nach oben: 60 · (10 + 2,0) N = 720 N. Abbremsen der Aufwärtsfahrt: a = −2,0 m/s², also 60 · (10 − 2,0) N = 480 N. Die Anzeige hängt von der Beschleunigung ab, nicht von der Geschwindigkeit.',
    fachwissen: FW_AN.waageVergleich,
  }),
  cause({
    key: 'an-cause-aufzug-phasen',
    q: 'Ein Fahrgast steht in einem Aufzug auf einer Waage. Ordne jeder Phase die Anzeige gegenüber dem Stand zu.',
    pairs: [
      ['Der Aufzug fährt nach oben an.', 'Die Waage zeigt mehr als im Stand.'],
      ['Der Aufzug fährt mit konstanter Geschwindigkeit.', 'Die Waage zeigt dasselbe wie im Stand.'],
      [
        'Der Aufzug bremst beim Hinauffahren vor dem Halt ab.',
        'Die Waage zeigt weniger als im Stand.',
      ],
      [
        'Das Tragseil reißt, die Kabine fällt frei (ohne Luftwiderstand).',
        'Die Waage zeigt null.',
      ],
    ],
    extra: 'Die Waage zeigt doppelt so viel wie im Stand.',
    leftTitle: 'Phase',
    rightTitle: 'Anzeige',
    explanation:
      'Die Anzeige ist F_N = m · (g + a). Beim Anfahren nach oben ist a > 0, also F_N > m · g. Bei konstanter Geschwindigkeit ist a = 0. Beim Abbremsen der Aufwärtsfahrt zeigt a nach unten, F_N ist kleiner. Beim freien Fall ist a = −g und damit F_N = 0. „Doppelt so viel“ ergäbe sich nur bei a = g nach oben.',
    fachwissen: FW_AN.aufzug,
  }),
  mc({
    key: 'an-mc-kurve-masse',
    q: 'Auf flacher Straße hängt die größte Kurvengeschwindigkeit v_max = √(μ · g · r) nicht von der Masse des Fahrzeugs ab. Warum?',
    correct:
      'Nötige Kraft m · v²/r und höchste Haftreibungskraft μ · m · g sind beide proportional zur Masse.',
    wrong: [
      'Schwerere Fahrzeuge haften schlechter; das gleicht ihre größere Trägheit genau aus.',
      'Die Haftreibungskraft hängt nicht von der Masse ab, die nötige Kraft ebenfalls nicht.',
      'Alle Fahrzeuge werden in der Kurve gleich stark nach außen gedrückt, egal welche Masse sie haben.',
    ],
    explanation:
      'Die Haftreibung muss die Kraft zum Kurvenmittelpunkt liefern: m · v²/r ≤ μ · m · g. Die Masse steht auf beiden Seiten und kürzt sich, es bleibt v² ≤ μ · g · r. Schwerere Fahrzeuge brauchen mehr Kraft, bekommen aber auch proportional mehr Haftreibung, weil die Normalkraft größer ist.',
    fachwissen: FW_AN.kurveKraft,
  }),
  mc({
    key: 'an-mc-schwerelosigkeit-station',
    q: 'Astronauten in einer Raumstation, die die Erde in 400 km Höhe umkreist, schweben „schwerelos“. Wie lässt sich das erklären?',
    correct: 'Station und Astronauten fallen gleich schnell um die Erde, es gibt keine Auflagekraft.',
    wrong: [
      'In dieser Höhe gibt es keine Anziehungskraft der Erde mehr, deshalb schweben sie.',
      'Die Anziehungskraft wird durch eine reale, nach außen wirkende Zentrifugalkraft aufgehoben.',
      'Die dünne Restluft in dieser Höhe gleicht die Gewichtskraft der Astronauten aus.',
    ],
    explanation:
      'In 400 km Höhe ist die Anziehungskraft nur wenig kleiner als am Boden (etwa 90 %). Station und Astronauten bewegen sich aber mit gleicher Beschleunigung auf ihrer Bahn, sie befinden sich im freien Fall. Es gibt keine Kraft zwischen Astronaut und Station: Eine Waage würde null anzeigen. Im Inertialsystem wirkt keine reale Zentrifugalkraft.',
    fachwissen: FW_AN.schwerelos,
  }),
  mc({
    key: 'an-mc-tauziehen-kraftmesser',
    q: 'Zwei Teams ziehen beim Tauziehen im Gleichgewicht, das Seil bewegt sich nicht. Jedes Team zieht mit 400 N an seinem Seilende; in der Mitte ist ein masseloser Kraftmesser eingebaut. Was zeigt er an?',
    correct: '400 N, denn das Seil überträgt an jeder Stelle den Betrag der Kraft eines Endes.',
    wrong: [
      '800 N, weil sich die Kräfte der beiden Teams zu einer Gesamtkraft addieren.',
      '0 N, weil sich die beiden entgegengesetzt gerichteten Kräfte gegenseitig aufheben.',
      '200 N, weil sich die Last gleichmäßig auf beide Seilhälften verteilt.',
    ],
    explanation:
      'Am Kraftmesser greifen von beiden Seiten Kräfte vom Betrag 400 N an; er zeigt den Betrag der Zugkraft in seinem Inneren an, also 400 N. Die beiden Kräfte heben sich in der Kräftesumme auf (deshalb ruht das Seil), die Anzeige misst aber die Zugspannung, nicht die Summe. Würde man ein Seilende statt des Teams an einer Wand befestigen, zeigte der Kraftmesser bei gleichem Zug ebenfalls 400 N.',
    fachwissen: fw(
      'Ein Kraftmesser zeigt die Kraft an, mit der an seinem Haken gezogen wird. Zu jeder Kraft, die ein Körper ausübt, gehört eine Gegenkraft.',
    ),
  }),
  multi({
    key: 'an-multi-kurve-aussagen',
    q: 'Ein Pkw fährt mit konstantem Tempo durch eine flache Kurve. Welche Aussagen sind richtig?',
    correct: [
      'Der Pkw wird beschleunigt, weil sich die Richtung seiner Geschwindigkeit ändert.',
      'Die resultierende Kraft zeigt zum Mittelpunkt der Kurve und wird durch die Haftreibung der Reifen geliefert.',
      'Bei doppeltem Tempo ist die nötige Kraft viermal so groß.',
    ],
    wrong: [
      'Bei konstantem Tempo ist die resultierende Kraft null.',
      'Im Inertialsystem der Straße wirkt eine reale Zentrifugalkraft nach außen, die die Haftreibung ausgleicht.',
    ],
    explanation:
      'Beschleunigung bedeutet Änderung des Geschwindigkeitsvektors, auch der Richtung. Auf der flachen Strecke kann nur die Haftreibung die Kraft zum Mittelpunkt liefern, F = m · v²/r. Bei doppeltem v wird sie vierfach. Im Inertialsystem gibt es keine Zentrifugalkraft; sie wäre eine Trägheitskraft in einem mitrotierenden System.',
    fachwissen: FW_AN.kurveBetrag,
  }),
  multi({
    key: 'an-multi-atwood-aussagen',
    q: 'Zwei Massen m₁ < m₂ hängen an einem Faden über einer reibungsfreien, masselosen Rolle und werden losgelassen. Welche Aussagen sind richtig?',
    correct: [
      'Beide Massen haben dem Betrag nach dieselbe Beschleunigung, solange der Faden gespannt bleibt.',
      'Die Fadenkraft liegt zwischen den Gewichtskräften m₁ · g und m₂ · g.',
      'Die schwerere Masse fällt nicht frei: Ihre Beschleunigung ist kleiner als g.',
    ],
    wrong: [
      'Die Fadenkraft ist gleich der Gewichtskraft der schwereren Masse.',
      'Die Beschleunigung hängt nur von der schwereren Masse ab.',
    ],
    explanation:
      'Der Faden zwingt beide Massen zu gleichem Betrag der Beschleunigung. Für m₂ gilt m₂ · g − F_S = m₂ · a mit a > 0, also F_S < m₂ · g; für m₁ gilt F_S − m₁ · g = m₁ · a, also F_S > m₁ · g. Die Beschleunigung a = g · (m₂ − m₁)/(m₁ + m₂) hängt von beiden Massen ab und ist kleiner als g.',
    fachwissen: FW_AN.rolle,
  }),
  multi({
    key: 'an-multi-waescheleine',
    q: 'Eine Wäscheleine hängt unter der Last nasser Wäsche in der Mitte symmetrisch durch; an beiden Seiten bildet sie denselben Winkel α mit der Waagerechten. Welche Aussagen über die Seilkräfte sind richtig?',
    correct: [
      'Die senkrechten Komponenten der beiden Seilkräfte tragen zusammen die Gewichtskraft der Wäsche.',
      'Je kleiner der Winkel α ist, desto größer ist die Seilkraft bei gleicher Last.',
      'Beim symmetrischen Durchhang haben beide Seilkräfte denselben Betrag.',
    ],
    wrong: [
      'Man kann die Leine mit der Wäsche vollständig waagerecht spannen, wenn man nur kräftig genug zieht.',
      'Die Beträge der beiden Seilkräfte addieren sich unabhängig vom Winkel genau zur Gewichtskraft der Wäsche.',
    ],
    explanation:
      'Im Gleichgewicht ist die Kräftesumme null. Senkrecht gilt 2 · F · sin α = m · g, also F = m · g / (2 · sin α): Bei kleinem α wird F sehr groß, bei α → 0 würde sie unendlich. Deshalb hängt eine belastete Leine immer durch. Waagerecht heben sich die Komponenten der beiden gleich großen Seilkräfte auf. Die Beträge addieren sich nicht zur Gewichtskraft; nur die senkrechten Komponenten tun das.',
    fachwissen: fw(
      'Seilkräfte zeigen entlang des Seils. Ein ruhender Körper hat die Kräftesumme null, die man komponentenweise auswertet.',
    ),
  }),
  cause({
    key: 'an-cause-lkw-kiste',
    q: 'Eine unbefestigte Kiste steht auf der Ladefläche eines Lkw. Die Kiste rutscht in keiner der Situationen. Ordne jeder Fahrsituation die Kraft auf die Kiste zu.',
    pairs: [
      ['Der Lkw fährt gleichförmig geradeaus.', 'Auf die Kiste wirkt waagerecht keine resultierende Kraft.'],
      ['Der Lkw fährt an.', 'Die Haftreibungskraft der Ladefläche zeigt in Fahrtrichtung.'],
      ['Der Lkw bremst.', 'Die Haftreibungskraft der Ladefläche zeigt gegen die Fahrtrichtung.'],
    ],
    extra: 'Die Haftreibungskraft der Ladefläche zeigt immer gegen die Fahrtrichtung des Lkw.',
    leftTitle: 'Fahrsituation',
    rightTitle: 'Kraft auf die Kiste',
    explanation:
      'Die Kiste hat dieselbe Beschleunigung wie der Lkw, also muss die waagerechte Kraft auf sie in Richtung dieser Beschleunigung zeigen. Beim Anfahren zeigt a in Fahrtrichtung, beim Bremsen dagegen. Die einzige waagerechte Kraft auf die Kiste ist die Haftreibung der Ladefläche. Bei gleichförmiger Fahrt ist a = 0 und damit die resultierende Kraft null. Eine Haftreibung immer gegen die Fahrtrichtung würde die Kiste beim Anfahren nach hinten beschleunigen.',
    fachwissen: fw(
      'Die Haftreibungskraft verhindert ein Rutschen zwischen zwei aufeinanderliegenden Körpern. Sie wirkt in der Berührfläche und kann höchstens den Wert μ_H · F_N annehmen.',
    ),
  }),
  pairs({
    key: 'an-pairs-formeln',
    q: 'Ordne jeder Situation die passende Gleichung zu.',
    pairs: [
      ['Waage im nach oben anfahrenden Aufzug (a nach oben)', 'F = m · (g + a)'],
      ['Waage im nach unten anfahrenden Aufzug (a nach unten)', 'F = m · (g − a)'],
      [
        'Beschleunigung der Atwoodschen Fallmaschine mit m₂ > m₁',
        'a = g · (m₂ − m₁) / (m₁ + m₂)',
      ],
      ['Größte Geschwindigkeit in einer ebenen Kurve', 'v = √(μ · g · r)'],
    ],
    extra: 'F = m · g · r / μ',
    explanation:
      'Beim Anfahren nach oben addieren sich g und a, beim Anfahren nach unten subtrahiert man a von g. In der Fallmaschine treibt nur der Gewichtsunterschied (m₂ − m₁) · g die Gesamtmasse m₁ + m₂ an. In der Kurve gilt m · v²/r = μ · m · g, also v = √(μ · g · r). Der Ausdruck m · g · r/μ passt weder dimensionsmäßig noch inhaltlich.',
    fachwissen: FW_AN.formel,
  }),
  sort({
    key: 'an-sort-kurvengeschwindigkeit',
    q: 'Vier ebene Kurven haben den Radius r und die Haftreibungszahl μ der Fahrbahn wie angegeben. Ordne sie nach der größten Geschwindigkeit, mit der ein Pkw sie ohne Rutschen durchfahren kann, beginne mit der größten.',
    labels: [
      'r = 100 m, μ = 0,40',
      'r = 40 m, μ = 0,80',
      'r = 25 m, μ = 0,90',
      'r = 60 m, μ = 0,20',
    ],
    explanation:
      'Es gilt v_max = √(μ · g · r); entscheidend ist das Produkt μ · r: 40, 32, 22,5 und 12 m. Daraus folgen v_max ≈ 19,8 m/s, 17,7 m/s, 14,9 m/s und 10,9 m/s. Der größte Radius mit mittlerer Haftung schlägt hier die engere Kurve mit besonders gutem Belag.',
    fachwissen: FW_AN.kurve,
  }),
)

// ─── Export ──────────────────────────────────────────────────────────────────

/**
 * Szenario-Gruppen: Aufgaben derselben Gruppe teilen eine Content-Identität (contentIds), damit
 * höchstens eine davon in einer Runde vorkommt (Regel 0c, uniqueRound.taskContentIds). Die
 * dedupeKeys bleiben verschieden. Jedes Thema behält danach mindestens 12 eindeutige Identitäten.
 */
const SCENARIO_GROUPS: Record<string, string> = {
  // ort
  'ph:j11lkn:or-click-parabel-orte': 'j11lk2-szenario-ort-parabel',
  'ph:j11lkn:or-multi-parabel-aussagen': 'j11lk2-szenario-ort-parabel',
  // kraft
  'ph:j11lkn:kr-val-bollerwagen-deichsel': 'j11lk2-szenario-zugwinkel',
  'ph:j11lkn:kr-mc-normalkraft-schraeger-zug': 'j11lk2-szenario-zugwinkel',
  // wechselwirkung
  'ph:j11lkn:ww-val-apfel-erde': 'j11lk2-szenario-apfel-erde',
  'ph:j11lkn:ww-mc-erde-apfel-beschleunigung': 'j11lk2-szenario-apfel-erde',
  // anwendung
  'ph:j11lkn:an-cause-aufzug-phasen': 'j11lk2-szenario-aufzug-phasen',
  'ph:j11lkn:an-bars-waage-phasen': 'j11lk2-szenario-aufzug-phasen',
  'ph:j11lkn:an-val-atwood-seilkraft': 'j11lk2-szenario-atwood-fallmaschine',
  'ph:j11lkn:an-multi-atwood-aussagen': 'j11lk2-szenario-atwood-fallmaschine',
  'ph:j11lkn:an-val-kurve-radweg-kraft': 'j11lk2-szenario-kurve-flach',
  'ph:j11lkn:an-val-waage-anfahren': 'j11lk2-szenario-aufzug-phasen',
  'ph:j11lkn:an-meter-eimer-aufzug': 'j11lk2-szenario-aufzug-phasen',
  'ph:j11lkn:an-mc-kurve-masse': 'j11lk2-szenario-kurve-flach',
}

const withScenarioGroups =
  (gen: Topic['generate']): Topic['generate'] =>
  (rng) => {
    const task = gen(rng)
    const group = task.dedupeKey ? SCENARIO_GROUPS[task.dedupeKey] : undefined
    return group ? { ...task, contentIds: [...(task.contentIds ?? []), group] } : task
  }

export const PHYSIK_J11LK_LB2_NEU_GENERATORS: Record<string, Topic['generate']> = {
  'ph-j11lk-lb2-ort': withScenarioGroups(ort),
  'ph-j11lk-lb2-geschwindigkeit': withScenarioGroups(geschwindigkeit),
  'ph-j11lk-lb2-beschleunigung': withScenarioGroups(beschleunigung),
  'ph-j11lk-lb2-gleichungen': withScenarioGroups(gleichungen),
  'ph-j11lk-lb3-traegheit': withScenarioGroups(traegheit),
  'ph-j11lk-lb3-kraft': withScenarioGroups(kraft),
  'ph-j11lk-lb3-wechselwirkung': withScenarioGroups(wechselwirkung),
  'ph-j11lk-lb3-anwendung': withScenarioGroups(anwendung),
}
