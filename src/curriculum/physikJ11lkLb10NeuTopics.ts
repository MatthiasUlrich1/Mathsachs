/**
 * Physik Gymnasium Sachsen, JGS 11 Leistungskurs, Lernbereich 10: Elektromagnetische Felder.
 * Neu-Aufgabenbanken für bisher leere Themen (händisch formuliert; neu: true / released: false,
 * nur für Prüfer und Entwickler sichtbar).
 *
 * Diese Datei liefert Generatoren für alle IDs in PHYSIK_J11LK_LB10_NEU_TOPIC_IDS:
 *
 *   - ph-j11lk-lb10-fluss               Magnetischer Fluss
 *   - ph-j11lk-lb10-lenz                Lenzsche Regel
 *   - ph-j11lk-lb10-generator           Generator
 *   - ph-j11lk-lb10-transformator       Transformator (Einblick)
 *   - ph-j11lk-lb10-em-feld             Zeitlich veränderliche EM-Felder
 *   - ph-j11lk-lb10-induktionsspannung  Induktionsspannung berechnen
 *   - ph-j11lk-lb10-wirbelstrom         Wirbelströme und Anwendungen
 *
 * Handgeschriebenes Geschwister (physik11lk.ts, laut Gliederung im selben Lernbereich):
 * ph-j11lk-lb10-induktion (Elektromagnetische Induktion). Dessen Fragen (ΔΦ in Wb und Δt in s
 * einsetzen, qualitative Auswahl zu „schnellere Flussänderung“ und „Ursache der Induktion“) kommen
 * hier nicht vor.
 *
 * Abgrenzung (nur gelesen, nichts geändert):
 * - Grundkurs-Gegenstück: physikJ11gkLb5NeuTopics.ts (ph-j11gk-lb5-fluss, -induktion,
 *   -selbstinduktion, -generator „Generator- und Transformatorprinzip“, -lenz „Lenz’sches Gesetz und
 *   Wirbelströme“). Dort stehen u. a. quadratische Schleife 8 cm / 0,25 T, Drahtring 5 cm / 60°,
 *   Dachfenster, Spule mit 500 Windungen und 1,2 mVs in 0,20 s, Metallstab 0,40 m / 2,5 m/s,
 *   Flugzeug, Bügel auf Schienen, Generatorspule mit 200 Windungen, Schweißtransformator,
 *   Leuchtreklame-Transformator, Thomsonscher Ring, Arago-Scheibe, Waltenhofen-Kamm,
 *   Pendel mit 0,20 kg und Bremskraft 4,0 N bei 2,0 m/s. Hier gibt es keine gleichen Szenarien,
 *   Zahlen oder Fragestämme. Leistungskurs: Φ(t) und U(t) als Ableitung (abschnittsweise, quadratisch,
 *   sinusförmig), Herleitungen (U = B·l·v über Fläche und Lorentzkraft, U(t) = n·B·A·ω·sin(ωt)),
 *   Flussverkettung n·Φ, Vektorzerlegung des Flusses, Faraday-Scheibe, Ladungsstoß n·ΔΦ/R,
 *   elektrisches Wirbelfeld, Verschiebungsstrom und Ausbreitung (Einblick), Leitungsverluste.
 * - Sek I: physikK9Lb2NeuTopics.ts (Energieversorgung: Generator, Transformator qualitativ,
 *   Transformatorgleichungen mit 1 200:60, 230 V → 12 V, 600:150, 500:350 und Wirkungsgrad
 *   50 kW → 49,5 kW). Diese Szenarien und Zahlen werden hier nicht verwendet.
 * - Innerhalb der Oberstufe: physikJ11lkLb8NeuTopics.ts (Felder selbst: Leiter, Spule, Erdfeld,
 *   Hallsonde), physikJ11lkLb9NeuTopics.ts (Lorentzkraft) und physikJ12lkLb1NeuTopics.ts
 *   (Schwingkreis, LC) sind getrennt zu halten. Abgrenzung innerhalb dieser Datei: „lenz“ behandelt
 *   die Richtungsregel und die Energieerhaltung bei Leiterschleifen und Spulen, „wirbelstrom“
 *   Wirbelströme in ausgedehnten Leitern und ihre Anwendungen.
 *
 * Konventionen:
 * - Ortsfaktor g = 9,81 m/s² (steht in jeder Aufgabe, die ihn braucht), c = 3,00·10⁸ m/s,
 *   ε₀ = 8,85·10⁻¹² As/(Vm), μ₀ = 4π·10⁻⁷ Vs/(Am) (stehen jeweils in der Aufgabe). Eingaben ohne
 *   Exponenten: Einheitenvorsätze (mVs, µVs, mT, mV/m, GV/(m·s) usw.). Toleranz etwa 1,5 % des
 *   Sollwerts (gerundete Konstanten).
 * - Richtungen: technische Stromrichtung; „Uhrzeigersinn“ immer mit Blick von vorn auf die
 *   Zeichenebene; Feldrichtungen als „aus der Zeichenebene heraus (zum Betrachter hin)“ bzw. „in die
 *   Zeichenebene hinein“. Der Fluss durch eine Fläche wird mit der Flächennormalen bestimmt; α ist
 *   der Winkel zwischen Flächennormale und Feldlinien, soweit nicht ausdrücklich anders genannt.
 * - Das Gitter beschriftet die Achsen nur mit x/y: Größen, Einheiten und Maßstab stehen in der Frage.
 *   Diagrammpunkte liegen auf ganzzahligem Gitter (günstige Winkel 0°, 30°, 60°, 90° …).
 * - Niveau-Grenzfälle (im Bericht genannt): elektrisches Wirbelfeld E = (r/2)·dB/dt aus der
 *   Ringspannung, Verschiebungsstrom I_V = ε₀·A·dE/dt als Zahlenwert, Faraday-Scheibe U = ½·B·ω·r²
 *   (überstrichene Fläche je Zeit), P ∝ f²·B²·d² der Wirbelstromverluste (vorgegeben, nicht
 *   hergeleitet).
 *
 * Regeln (docs/PHYSIK-GYM-AUSBAU-PLAN.md, physik-agent-regeln, physik-content-auftrag-p6.md):
 * - Alles bleibt neu: true / released: false; freigegebene Generatoren werden nicht angefasst.
 *   HAND_WRITTEN gewinnt bei Überschneidung.
 * - Mindestens 12 unabhängige Identitäten je Thema (SCENARIO_GROUPS), eigener dedupeKey je Aufgabe
 *   (Präfix ph:j11lkn:), Einfachauswahl höchstens 35 %, Rechnen höchstens 50 %.
 * - Das vor dem Prüfen sichtbare Fachwissen nennt nie die konkrete Antwort.
 * Prüfen: npx vitest run physikNeuQuality -t "J11LK LB10:"
 */
import type { Rng } from '../lib/rng'
import type { CoordinateScene, GraphObject } from '../lib/coordinateScene'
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
import type { Task, Topic } from './types'

export const PHYSIK_J11LK_LB10_NEU_TOPIC_IDS: readonly string[] = [
  'ph-j11lk-lb10-fluss',
  'ph-j11lk-lb10-lenz',
  'ph-j11lk-lb10-generator',
  'ph-j11lk-lb10-transformator',
  'ph-j11lk-lb10-em-feld',
  'ph-j11lk-lb10-induktionsspannung',
  'ph-j11lk-lb10-wirbelstrom',
]

// ─── lokale Helfer (nur in dieser Datei) ──────────────────────────────────────

/** dedupeKey-Präfix dieser Datei (Oberstufe, Leistungskurs 11, Lernbereich 10, Neu-Bank). */
const K = 'ph:j11lkn:lb10-'

const shuffled = <T>(rng: Rng, items: readonly T[]): T[] => {
  const out = [...items]
  for (let i = out.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1))
    ;[out[i], out[j]] = [out[j]!, out[i]!]
  }
  return out
}

/** Dezimalkomma für Lösungstexte. */
const de = (n: number): string => String(n).replace('.', ',')

interface McSpec {
  key: string
  q: string
  right: string
  wrong: string[]
  why: string
  fw: string
  hint?: string
}

/** Einfachauswahl; Antwortreihenfolge wird je Seed gemischt. */
const mc =
  (s: McSpec) =>
  (rng: Rng): Task =>
    choicePickTask({
      question: s.q,
      choices: shuffled(rng, [s.right, ...s.wrong]),
      correct: s.right,
      solution: s.right,
      explanation: s.why,
      fachwissen: { text: s.fw },
      dedupeKey: K + s.key,
      instruction: s.hint ?? 'Wähle die zutreffende Aussage:',
    })

interface MsSpec {
  key: string
  q: string
  right: string[]
  wrong: string[]
  why: string
  fw: string
}

const ms =
  (s: MsSpec) =>
  (): Task =>
    multiSelectTask({
      question: s.q,
      choices: [...s.right, ...s.wrong],
      correct: s.right,
      solution: s.right.join('; '),
      explanation: s.why,
      fachwissen: { text: s.fw },
      dedupeKey: K + s.key,
      instruction: 'Tippe alle zutreffenden Aussagen an:',
    })

interface PairSpec {
  key: string
  q: string
  pairs: Array<[string, string]>
  why: string
  fw: string
}

const pm =
  (s: PairSpec) =>
  (rng: Rng): Task => {
    const left = s.pairs.map(([l], i) => ({ id: `l${i}`, label: l }))
    const rightAll = s.pairs.map(([, r], i) => ({ id: `r${i}`, label: r }))
    const correctLinks: Record<string, string> = {}
    s.pairs.forEach((_, i) => {
      correctLinks[`l${i}`] = `r${i}`
    })
    return pairMatchTask({
      question: s.q,
      left,
      right: shuffled(rng, rightAll),
      correctLinks,
      solution: s.pairs.map(([l, r]) => `${l} → ${r}`).join('; '),
      explanation: s.why,
      fachwissen: { text: s.fw },
      dedupeKey: K + s.key,
      instruction: 'Tippe links einen Begriff, dann rechts die passende Zuordnung.',
    })
  }

interface CeSpec {
  key: string
  q: string
  /** [Ursache, Wirkung] */
  pairs: Array<[string, string]>
  why: string
  fw: string
  leftTitle?: string
  rightTitle?: string
}

/** Ursache-Wirkung-Zuordnung; die Wirkungen werden je Seed gemischt. */
const ce =
  (s: CeSpec) =>
  (rng: Rng): Task => {
    const left = s.pairs.map(([l], i) => ({ id: `l${i}`, label: l }))
    const rightAll = s.pairs.map(([, r], i) => ({ id: `r${i}`, label: r }))
    const correctLinks: Record<string, string> = {}
    s.pairs.forEach((_, i) => {
      correctLinks[`l${i}`] = `r${i}`
    })
    return causeEffectTask({
      question: s.q,
      left,
      right: shuffled(rng, rightAll),
      correctLinks,
      solution: s.pairs.map(([l, r]) => `${l} → ${r}`).join('; '),
      explanation: s.why,
      fachwissen: { text: s.fw },
      dedupeKey: K + s.key,
      ...(s.leftTitle ? { leftTitle: s.leftTitle } : {}),
      ...(s.rightTitle ? { rightTitle: s.rightTitle } : {}),
    })
  }

interface ValSpec {
  key: string
  q: string
  value: number
  unit: string
  why: string
  fw: string
  /** Absolute Toleranz; Standard 1,5 % des Sollwerts (gerundete Konstanten). */
  eps?: number
}

const val =
  (s: ValSpec) =>
  (): Task =>
    valueTask({
      question: s.q,
      answerKind: 'decimal',
      ...(s.unit ? { unit: s.unit } : {}),
      value: s.value,
      solution: s.unit ? `${de(s.value)} ${s.unit}` : de(s.value),
      explanation: s.why,
      fachwissen: { text: s.fw },
      dedupeKey: K + s.key,
      eps: s.eps ?? Math.abs(s.value) * 0.015,
    })

interface SortSpec {
  key: string
  q: string
  /** Bereits in der richtigen Reihenfolge; die Anzeige wird gemischt. */
  inOrder: string[]
  why: string
  fw: string
}

const srt =
  (s: SortSpec) =>
  (): Task =>
    dragDropSortTask({
      question: s.q,
      items: s.inOrder.map((label, i) => ({ label, value: i })),
      correctOrder: s.inOrder.map((_, i) => i),
      solution: s.inOrder.join(' → '),
      explanation: s.why,
      fachwissen: { text: s.fw },
      dedupeKey: K + s.key,
    })

/** Widget-Aufgaben nehmen teils kein Fachwissen im Input: hier anhängen. */
const withFw = (t: Task, text: string): Task => ({ ...t, fachwissen: { text } })

interface NlSpec {
  key: string
  q: string
  min: number
  max: number
  step: number
  labelEvery: number
  snap?: number
  items: Array<{ id: string; label: string; value: number }>
  solution: string
  why: string
  fw: string
  instruction: string
}

/** Zahlengerade mit mehreren Marken (numberLineMultiTask). */
const nl =
  (s: NlSpec) =>
  (): Task =>
    withFw(
      numberLineMultiTask({
        question: s.q,
        min: s.min,
        max: s.max,
        step: s.step,
        labelEvery: s.labelEvery,
        ...(s.snap !== undefined ? { snap: s.snap } : {}),
        items: s.items,
        solution: s.solution,
        explanation: s.why,
        instruction: s.instruction,
        dedupeKey: K + s.key,
      }),
      s.fw,
    )

interface BarSpec {
  key: string
  q: string
  categories: string[]
  data: number[]
  yMax: number
  step: number
  yLabel: string
  solution: string
  why: string
  fw: string
}

/** Säulendiagramm bauen (barChartTask). */
const bar =
  (s: BarSpec) =>
  (): Task =>
    withFw(
      barChartTask({
        question: s.q,
        categories: s.categories,
        data: s.data,
        yMax: s.yMax,
        step: s.step,
        yLabel: s.yLabel,
        solution: s.solution,
        explanation: s.why,
        dedupeKey: K + s.key,
      }),
      s.fw,
    )

interface ClickSpec {
  key: string
  q: string
  points: Array<{ x: number; y: number }>
  xRange: [number, number]
  yRange: [number, number]
  markers?: Array<{ x: number; y: number; label?: string }>
  solution: string
  why: string
  fw: string
  instruction?: string
}

/** Punkte im Koordinatensystem antippen (coordinateClickTask). */
const click =
  (s: ClickSpec) =>
  (): Task =>
    coordinateClickTask({
      question: s.q,
      x: s.points[0]!.x,
      y: s.points[0]!.y,
      ...(s.points.length > 1 ? { points: s.points } : {}),
      xRange: s.xRange,
      yRange: s.yRange,
      ...(s.markers ? { markers: s.markers } : {}),
      solution: s.solution,
      explanation: s.why,
      fachwissen: { text: s.fw },
      dedupeKey: K + s.key,
      ...(s.instruction ? { instruction: s.instruction } : {}),
    })

interface DrawSpec {
  key: string
  q: string
  scene: CoordinateScene
  tools: Array<'select' | 'point' | 'segment' | 'ray' | 'line' | 'circle' | 'delete'>
  solution: string
  why: string
  fw: string
  instruction: string
}

/** Strecken zeichnen (coordinateDrawTask). */
const draw =
  (s: DrawSpec) =>
  (): Task => ({
    ...coordinateDrawTask({
      question: s.q,
      solutionScene: s.scene,
      solution: s.solution,
      explanation: s.why,
      allowedTools: s.tools,
      instruction: s.instruction,
    }),
    dedupeKey: K + s.key,
    fachwissen: { text: s.fw },
  })

interface MeterSpec {
  key: string
  q: string
  mode: 'read' | 'set'
  min: number
  max: number
  majorStep: number
  minorStep: number
  unit: string
  value: number
  range: string
  solution: string
  why: string
  fw: string
}

/** Voltmeter ablesen bzw. einstellen (meterReadTask). */
const meter =
  (s: MeterSpec) =>
  (): Task =>
    withFw(
      meterReadTask({
        question: s.q,
        instrument: 'voltmeter',
        mode: s.mode,
        min: s.min,
        max: s.max,
        majorStep: s.majorStep,
        minorStep: s.minorStep,
        unit: s.unit,
        value: s.value,
        range: s.range,
        solution: s.solution,
        explanation: s.why,
        dedupeKey: K + s.key,
      }),
      s.fw,
    )

/** Koordinatenszene mit ganzzahligem Gitter als Lösungsszene. */
const sceneOf = (
  xRange: [number, number],
  yRange: [number, number],
  objects: GraphObject[],
): CoordinateScene => ({ xRange, yRange, cellSize: 32, snap: 'integer', objects })

// ─── ph-j11lk-lb10-fluss: Φ = B·A·cos α, Vektor, Flussverkettung, Φ(t) ───────────

const fluss: Topic['generate'] = mixedVariants(
  val({
    key: 'fluss-val-schleifenebene',
    q: 'Eine rechteckige Leiterschleife (12 cm × 7,5 cm) liegt in einem homogenen Magnetfeld der Flussdichte 0,18 T. Die Feldlinien schließen mit der Schleifenebene (nicht mit der Flächennormalen) den Winkel 25° ein. Berechne den magnetischen Fluss durch die Schleife. Gib ihn in mVs an.',
    value: 0.685,
    unit: 'mVs',
    eps: 0.01,
    why: 'Die Flächennormale steht senkrecht auf der Schleifenebene, der Winkel zwischen ihr und den Feldlinien ist deshalb α = 90° − 25° = 65°. Mit A = 0,12 m · 0,075 m = 9,0·10⁻³ m² gilt Φ = B·A·cos 65° = 0,18 T · 9,0·10⁻³ m² · 0,4226 ≈ 6,85·10⁻⁴ Vs = 0,685 mVs. Gleichwertig ist Φ = B·A·sin 25°.',
    fw: 'Für eine ebene Fläche A im homogenen Feld ist Φ = B·A·cos α, wobei α der Winkel zwischen der Flächennormalen und den Feldlinien ist. Wird der Winkel zur Fläche selbst angegeben, muss man zuerst auf die Flächennormale umrechnen.',
  }),
  val({
    key: 'fluss-val-flussverkettung',
    q: 'Eine lange Zylinderspule mit 240 Windungen hat einen kreisförmigen Querschnitt vom Durchmesser 4,0 cm. Im Inneren herrscht ein homogenes Feld der Flussdichte 35 mT parallel zur Spulenachse. Berechne den Gesamtfluss n·Φ durch alle Windungen der Spule. Gib ihn in mVs an.',
    value: 10.56,
    unit: 'mVs',
    eps: 0.16,
    why: 'Der Querschnitt ist A = π·r² = π · (0,020 m)² ≈ 1,257·10⁻³ m². Durch jede Windung tritt Φ = B·A ≈ 4,40·10⁻⁵ Vs. Der Gesamtfluss durch alle 240 Windungen ist n·Φ ≈ 1,056·10⁻² Vs = 10,56 mVs.',
    fw: 'Wird jede Windung einer Spule vom gleichen Fluss Φ durchsetzt, so verkettet die Spule insgesamt den Fluss n·Φ. Genau diese Größe geht in das Induktionsgesetz einer Spule ein.',
  }),
  val({
    key: 'fluss-val-vektor',
    q: 'In einem homogenen Feld hat die Flussdichte die Komponenten B_x = 50 mT und B_y = 20 mT (Zeichenebene x-y). Eine ebene Leiterschleife mit der Fläche 40 cm² steht so, dass ihre Flächennormale als Einheitsvektor die Komponenten n_x = 0,6 und n_y = 0,8 besitzt. Berechne den Fluss durch die Schleife. Gib ihn in µVs an.',
    value: 184,
    unit: 'µVs',
    eps: 2.8,
    why: 'Der Fluss ist das Skalarprodukt aus Flussdichte-Vektor und Flächenvektor: Φ = (B_x·n_x + B_y·n_y)·A = (50 mT · 0,6 + 20 mT · 0,8) · 4,0·10⁻³ m² = 46 mT · 4,0·10⁻³ m² = 1,84·10⁻⁴ Vs = 184 µVs.',
    fw: 'Bei beliebiger Orientierung schreibt man den Fluss als Skalarprodukt Φ = B·n·A mit dem Einheitsvektor n der Flächennormalen. In Komponenten addiert man die Produkte gleichnamiger Komponenten.',
  }),
  click({
    key: 'fluss-click-phi-t',
    q: 'Eine Leiterschleife rotiert in einem homogenen Magnetfeld gleichmäßig mit der Periodendauer 12 ms. Zur Zeit t = 0 steht ihre Flächennormale parallel zu den Feldlinien, der Fluss hat dort den Höchstwert 2,0 mVs. Trage die Punkte des Φ(t)-Diagramms für t = 0, 2 ms, 3 ms, 4 ms und 6 ms ein. Waagerechte Achse x: Zeit t in ms, senkrechte Achse y: Fluss Φ in 0,1 mVs (y = 10 bedeutet 1,0 mVs).',
    points: [
      { x: 0, y: 20 },
      { x: 2, y: 10 },
      { x: 3, y: 0 },
      { x: 4, y: -10 },
      { x: 6, y: -20 },
    ],
    xRange: [0, 8],
    yRange: [-24, 24],
    solution: 'Punkte (0 | 20), (2 | 10), (3 | 0), (4 | −10) und (6 | −20)',
    why: 'Der Winkel zwischen Flächennormale und Feldlinien wächst gleichmäßig: α = 360° · t/12 ms = 30° pro ms. Es gilt Φ(t) = Φ_max·cos(ω·t): bei 0 ms ist cos 0° = 1 (Φ = 2,0 mVs), bei 2 ms cos 60° = 0,5 (1,0 mVs), bei 3 ms cos 90° = 0, bei 4 ms cos 120° = −0,5 (−1,0 mVs) und bei 6 ms cos 180° = −1 (−2,0 mVs).',
    fw: 'Bei gleichmäßiger Drehung wächst der Winkel α = ω·t mit der Winkelgeschwindigkeit ω = 2π/T. Der Fluss folgt dann Φ(t) = Φ_max·cos(ω·t) und kann auch negative Werte annehmen.',
    instruction: 'Tippe nacheinander die fünf gesuchten Punkte im Koordinatensystem an:',
  }),
  draw({
    key: 'fluss-draw-b-aenderung',
    q: 'Eine Leiterschleife mit der Fläche 25 cm² steht senkrecht zu den Feldlinien eines Magnetfeldes. Von t = 0 bis 4 s wächst die Flussdichte gleichmäßig von 0 auf 0,40 T, von 4 s bis 8 s bleibt sie konstant, von 8 s bis 10 s sinkt sie gleichmäßig auf 0. Zeichne das Φ(t)-Diagramm als drei Strecken. Waagerechte Achse x: Zeit t in s, senkrechte Achse y: Fluss Φ in 0,1 mVs.',
    scene: sceneOf([0, 10], [0, 12], [
      { id: 'sol-1', kind: 'segment', x1: 0, y1: 0, x2: 4, y2: 10 },
      { id: 'sol-2', kind: 'segment', x1: 4, y1: 10, x2: 8, y2: 10 },
      { id: 'sol-3', kind: 'segment', x1: 8, y1: 10, x2: 10, y2: 0 },
    ]),
    tools: ['select', 'segment', 'delete'],
    solution: 'Strecken (0 | 0) → (4 | 10), (4 | 10) → (8 | 10) und (8 | 10) → (10 | 0)',
    why: 'Der Höchstfluss ist Φ = B·A = 0,40 T · 2,5·10⁻³ m² = 1,0·10⁻³ Vs = 1,0 mVs, im Diagramm y = 10. Bei linear wachsendem B wächst Φ linear: Strecke von (0 | 0) nach (4 | 10). Bei konstantem B bleibt Φ gleich: waagerechte Strecke bis (8 | 10). Beim Absinken fällt Φ in 2 s auf null und damit steiler als es vorher gewachsen ist.',
    fw: 'Bei fester Fläche und fester Orientierung ist Φ(t) = B(t)·A, der Verlauf von Φ entspricht also dem von B. Lineare Änderungen ergeben Geradenstücke, konstante Werte waagerechte Strecken.',
    instruction: 'Wähle das Werkzeug „Strecke“ und zeichne nacheinander die drei Abschnitte:',
  }),
  bar({
    key: 'fluss-bar-lagen',
    q: 'Eine quadratische Leiterschleife (Kantenlänge 10 cm) befindet sich in einem homogenen Feld der Flussdichte 0,40 T. Baue das Säulendiagramm für den Betrag des Flusses in vier Fällen. Fall 1: Die Schleifenebene steht senkrecht zu den Feldlinien. Fall 2: Die Schleifenebene schließt mit den Feldlinien 30° ein. Fall 3: Die Schleifenebene liegt parallel zu den Feldlinien. Fall 4: Die Schleife wird auf die halbe Fläche zusammengedrückt und steht wieder senkrecht zu den Feldlinien.',
    categories: ['Fall 1', 'Fall 2', 'Fall 3', 'Fall 4'],
    data: [4, 2, 0, 2],
    yMax: 5,
    step: 1,
    yLabel: 'Fluss in mVs',
    solution: 'Fall 1: 4,0 mVs; Fall 2: 2,0 mVs; Fall 3: 0; Fall 4: 2,0 mVs',
    why: 'Mit A = 0,010 m² ist Φ_max = B·A = 4,0 mVs. Fall 2: Der Winkel zur Ebene ist 30°, daher Φ = B·A·sin 30° = 2,0 mVs. Fall 3: Die Feldlinien liegen in der Ebene, kein Feldlinienanteil durchsetzt die Fläche, Φ = 0. Fall 4: Die halbe Fläche gibt den halben Fluss, 2,0 mVs.',
    fw: 'Der Fluss hängt von der Fläche und von deren Orientierung zum Feld ab. Wird der Winkel zwischen Feldlinien und Fläche selbst angegeben, ist der Sinus der passende Faktor.',
  }),
  srt({
    key: 'fluss-sort-alpha',
    q: 'Eine ebene Leiterschleife liegt in einem homogenen Feld; α ist der Winkel zwischen ihrer Flächennormalen und den Feldlinien. Ordne die fünf Lagen nach dem Fluss Φ (mit Vorzeichen) und beginne mit dem kleinsten Wert.',
    inOrder: ['α = 180°', 'α = 100°', 'α = 60°', 'α = 30°', 'α = 0°'],
    why: 'Es gilt Φ = Φ_max·cos α. Die Kosinuswerte sind −1 (180°), etwa −0,17 (100°), 0,5 (60°), etwa 0,87 (30°) und 1 (0°). Der Fluss ist bei 100° bereits schwach negativ, weil die Feldlinien die Fläche dort von der Rückseite durchsetzen.',
    fw: 'Der Fluss ist eine vorzeichenbehaftete Größe: Sein Vorzeichen zeigt, ob die Feldlinien die Fläche entlang oder entgegen der gewählten Flächennormalen durchsetzen. Die Kosinusfunktion beschreibt die Abhängigkeit vom Winkel.',
  }),
  ce({
    key: 'fluss-ce-aenderung',
    q: 'Eine ebene Leiterschleife liegt in einem homogenen Magnetfeld, α ist der Winkel zwischen Flächennormale und Feldlinien. Ordne jeder Änderung die Folge für den Fluss zu.',
    pairs: [
      ['Die Fläche wird verdoppelt, die Flussdichte gleichzeitig halbiert.', 'Der Fluss bleibt unverändert.'],
      ['Der Winkel α wird aus der Lage 0° auf 90° vergrößert.', 'Der Fluss sinkt auf null.'],
      ['Der Winkel α wird aus der Lage 0° auf 60° vergrößert.', 'Der Fluss halbiert sich.'],
      ['Der Winkel α wird aus der Lage 60° auf 0° verkleinert.', 'Der Fluss verdoppelt sich.'],
    ],
    why: 'Φ = B·A·cos α. Das Produkt B·A ändert sich bei doppelter Fläche und halber Flussdichte nicht. Bei α = 90° ist cos α = 0. Von 0° auf 60° sinkt cos α von 1 auf 0,5, von 60° auf 0° steigt es von 0,5 auf 1.',
    fw: 'Der Fluss ist das Produkt aus Flussdichte, Fläche und dem Kosinus des Winkels zur Flächennormalen. Ändern sich mehrere Faktoren zugleich, bildet man das Produkt der Einzelfaktoren.',
    leftTitle: 'Änderung',
    rightTitle: 'Folge',
  }),
  ms({
    key: 'fluss-ms-spule',
    q: 'Welche Aussagen zum magnetischen Fluss durch Flächen und Spulen sind richtig?',
    right: [
      'Wird jede von n Windungen vom Fluss Φ durchsetzt, beträgt der Gesamtfluss der Spule n·Φ.',
      'Der Fluss ist ein Skalar; sein Vorzeichen hängt von der gewählten Richtung der Flächennormalen ab.',
      'Der Fluss durch eine Fläche kann null sein, obwohl dort ein Magnetfeld herrscht.',
    ],
    wrong: [
      'Der Fluss ist ein Vektor, der stets in Richtung der Feldlinien zeigt und dort die Feldstärke angibt.',
      'Die Einheit 1 Wb ist gleichwertig zu 1 A·m², denn sie verknüpft Strom und Fläche.',
      'Bei gleicher Flussdichte und gleicher Orientierung hängt der Fluss nicht von der Größe der Fläche ab.',
    ],
    why: 'Der Fluss ist skalar, 1 Wb = 1 V·s = 1 T·m². Er ist null, wenn die Feldlinien die Fläche nur streifen (α = 90°), und proportional zur Fläche. Eine Spule verkettet bei gleichem Fluss je Windung den Fluss n·Φ.',
    fw: 'Der magnetische Fluss Φ = B·A·cos α verbindet Feldgröße, Fläche und Orientierung zu einer einzigen skalaren Größe. Die SI-Einheit Weber lässt sich aus Tesla und Quadratmeter ableiten.',
  }),
  ms({
    key: 'fluss-ms-diagramm',
    q: 'Das Φ(t)-Diagramm einer Spule besteht aus einem linearen Anstieg, danach einem waagerechten Abschnitt und danach einem steileren linearen Abfall. Welche Aussagen treffen zu?',
    right: [
      'Im waagerechten Abschnitt ändert sich der Fluss nicht.',
      'Die Steigung der Kurve gibt die Änderungsrate dΦ/dt an.',
      'Je steiler ein Abschnitt, desto größer ist dort der Betrag von dΦ/dt.',
    ],
    wrong: [
      'Im waagerechten Abschnitt ist der Fluss gleich null.',
      'Der Flächeninhalt unter der Kurve ist die Änderungsrate des Flusses.',
      'Ein fallender Abschnitt bedeutet, dass die Spule das Magnetfeld verlassen hat.',
    ],
    why: 'Waagerecht heißt konstant, nicht null. Die Steigung ist dΦ/dt, ein steilerer Verlauf bedeutet eine größere Änderungsrate. Ein fallender Fluss kann auch durch ein schwächer werdendes Feld oder eine Drehung der Spule entstehen.',
    fw: 'Das Φ(t)-Diagramm zeigt den Fluss durch eine Spule in Abhängigkeit von der Zeit. Bei jeder Aussage prüft man, was ein waagerechter, ein ansteigender und ein abfallender Abschnitt der Kurve bedeutet.',
  }),
  mc({
    key: 'fluss-mc-huelle',
    q: 'Eine geschlossene Kugelfläche umschließt den Nordpol eines langen Stabmagneten und schneidet den Stab dabei quer durch; die Feldlinien im Inneren des Magneten zählen mit. Wie groß ist der gesamte magnetische Fluss durch die Kugelfläche (nach außen gerechnet)?',
    right: 'Null: Die Feldlinien sind geschlossen, was außen austritt, tritt im Magneten wieder ein.',
    wrong: [
      'Positiv: Am Nordpol entspringen die Feldlinien und treten durch die Kugelfläche nach außen aus.',
      'Negativ: Die Feldlinien im Magneten laufen entgegen der Richtung, in der sie außen austreten.',
      'So groß wie der Fluss durch den Stabquerschnitt, an dem die Kugelfläche den Magneten durchtrennt.',
    ],
    why: 'Magnetische Feldlinien haben weder Anfang noch Ende, es gibt keine magnetischen Einzelladungen. Durch jede geschlossene Fläche tritt daher insgesamt so viel Fluss ein wie aus. Die Feldlinien im Magneten laufen vom Süd- zum Nordpol und schließen die Außenlinien.',
    fw: 'Beim elektrischen Feld ist der Fluss durch eine geschlossene Fläche ein Maß für die eingeschlossene Ladung. Für das Magnetfeld betrachtet man ebenfalls den Fluss durch geschlossene Hüllflächen und fragt, welche Quellen es dort gibt.',
  }),
  mc({
    key: 'fluss-mc-keine-aenderung',
    q: 'Eine Leiterschleife steht senkrecht zu den Feldlinien eines homogenen Magnetfeldes. Welche Bewegung ändert den Fluss durch die Schleife nicht?',
    right: 'Drehung um die Achse durch die Schleifenmitte, die parallel zu den Feldlinien liegt.',
    wrong: [
      'Drehung um einen Durchmesser der Schleife, der senkrecht zu den Feldlinien liegt.',
      'Zusammendrücken der Schleife auf die Hälfte ihrer Fläche, wobei sie senkrecht steht.',
      'Kippen der Schleife um 20° gegen die ursprüngliche Feldrichtung, um eine Kante.',
    ],
    why: 'Bei der Drehung um eine Achse parallel zu den Feldlinien bleibt die Flächennormale parallel zum Feld, Fläche und Winkel ändern sich nicht. Jede der anderen Bewegungen ändert entweder die Fläche oder den Winkel α und damit Φ = B·A·cos α.',
    fw: 'Der Fluss ändert sich nur, wenn sich Flussdichte, Fläche oder der Winkel zwischen Flächennormale und Feldlinien ändern. Es kommt darauf an, welche dieser drei Größen eine Bewegung verändert.',
  }),
  pm({
    key: 'fluss-pm-verlauf',
    q: 'Ordne jedem Vorgang den Verlauf des Flusses Φ(t) durch eine Leiterschleife zu.',
    pairs: [
      ['Die Schleife rotiert gleichmäßig im konstanten Feld, Start in der Lage α = 0°.', 'Φ(t) = Φ_max·cos(ω·t)'],
      ['Die Schleife ruht, das senkrecht stehende Feld nimmt gleichmäßig zu.', 'Φ(t) steigt linear an'],
      ['Die Schleife ruht, die Flussdichte schwingt nach B(t) = B₀·sin(ω·t).', 'Φ(t) ist sinusförmig und beginnt bei null'],
      ['Die Schleife ruht in einem konstanten homogenen Feld.', 'Φ(t) ist konstant'],
    ],
    why: 'Bei Drehung ändert sich der Winkel, Φ = B·A·cos(ω·t) mit Start bei Φ_max. Bei wachsendem B und fester Fläche steigt Φ proportional zu B. Eine sinusförmige Flussdichte ergibt einen sinusförmigen Fluss, der bei t = 0 den Wert null hat. Ohne Änderung bleibt der Fluss konstant.',
    fw: 'Der zeitliche Verlauf des Flusses hängt davon ab, welche der Größen B, A und α sich mit der Zeit ändert. Daraus ergeben sich später die Verläufe der Induktionsspannung.',
  }),
)

// ─── ph-j11lk-lb10-induktionsspannung: U = −n·dΦ/dt, bewegter Leiter ───────────────

const induktionsspannung: Topic['generate'] = mixedVariants(
  val({
    key: 'ind-val-quadratisch',
    q: 'Der magnetische Fluss durch jede Windung einer Spule mit 120 Windungen ändert sich nach Φ(t) = k·t² mit k = 0,50 mVs/s². Berechne den Betrag der Induktionsspannung zur Zeit t = 3,0 s. Gib ihn in V an.',
    value: 0.36,
    unit: 'V',
    eps: 0.006,
    why: 'Die Ableitung ist dΦ/dt = 2·k·t = 2 · 0,50 mVs/s² · 3,0 s = 3,0 mVs/s = 3,0 mV. Damit ist |U| = n·|dΦ/dt| = 120 · 3,0 mV = 360 mV = 0,36 V. Zu früheren Zeiten wäre die Spannung kleiner, denn die Steigung von Φ(t) nimmt zu.',
    fw: 'Die momentane Induktionsspannung ist U(t) = −n·dΦ/dt mit der Ableitung des Flusses nach der Zeit. Für Potenzfunktionen gilt d(k·tᵐ)/dt = m·k·tᵐ⁻¹.',
  }),
  val({
    key: 'ind-val-sinus',
    q: 'Eine ruhende Spule mit 400 Windungen liegt in einem Wechselfeld. Der Fluss durch jede Windung ist Φ(t) = Φ₀·sin(ω·t) mit Φ₀ = 0,35 mVs und der Frequenz 50 Hz. Wie groß ist der Scheitelwert der Induktionsspannung? Gib ihn in V an.',
    value: 44,
    unit: 'V',
    eps: 0.66,
    why: 'Mit ω = 2π·50 Hz ≈ 314,2 s⁻¹ ist dΦ/dt = Φ₀·ω·cos(ω·t). Die induzierte Spannung ist U(t) = −n·Φ₀·ω·cos(ω·t) mit dem Scheitelwert U₀ = n·Φ₀·ω = 400 · 0,35·10⁻³ Vs · 314,2 s⁻¹ ≈ 44,0 V.',
    fw: 'Die Ableitung der Sinusfunktion ist die mit ω multiplizierte Kosinusfunktion. Bei sinusförmigem Fluss ist die Induktionsspannung deshalb ebenfalls sinusförmig, aber um eine Viertelperiode verschoben.',
  }),
  val({
    key: 'ind-val-scheibe',
    q: 'Eine Kupferscheibe mit dem Radius 12 cm rotiert in einem homogenen Magnetfeld der Flussdichte 0,50 T, das senkrecht auf der Scheibe steht, mit 25 Umdrehungen pro Sekunde. Zwischen Achse und Scheibenrand wird die Spannung abgegriffen. Wie groß ist sie? Gib sie in V an.',
    value: 0.565,
    unit: 'V',
    eps: 0.0085,
    why: 'Mit ω = 2π · 25 s⁻¹ ≈ 157,1 s⁻¹ überstreicht der Radiusstrahl in der Zeit Δt die Fläche ΔA = ½·r²·ω·Δt. Damit ändert sich der Fluss mit ΔΦ/Δt = B·½·r²·ω, also U = ½·B·ω·r² = 0,5 · 0,50 T · 157,1 s⁻¹ · (0,12 m)² ≈ 0,565 V.',
    fw: 'Zwischen Achse und Rand der Scheibe bildet man gedanklich einen Leiter, der sich im Magnetfeld bewegt. Die induzierte Spannung folgt aus der Flussänderung durch die Fläche, die dieser Leiter in einer kleinen Zeit überstreicht.',
  }),
  val({
    key: 'ind-val-ladungsstoss',
    q: 'Eine geschlossene Spule mit 300 Windungen hat einschließlich Messgerät den Gesamtwiderstand 24 Ω. Der Fluss durch jede Windung ändert sich dabei insgesamt um 0,40 mVs; wie schnell, ist unbekannt. Welche Ladung fließt insgesamt durch den Stromkreis? Gib sie in mC an.',
    value: 5,
    unit: 'mC',
    eps: 0.075,
    why: 'Der Strom ist I = U/R = −n·(dΦ/dt)/R. Die Ladung ist das Integral I·dt, bei dem sich die Zeit herauskürzt: Q = n·ΔΦ/R = 300 · 0,40·10⁻³ Vs / 24 Ω = 5,0·10⁻³ C = 5,0 mC. Sie hängt nicht davon ab, ob der Vorgang schnell oder langsam abläuft; nur Strom und Dauer ändern sich.',
    fw: 'Die durch einen Stromkreis fließende Ladung ist Q = ∫I dt. Der Strom folgt aus der Induktionsspannung und dem ohmschen Gesetz.',
  }),
  draw({
    key: 'ind-draw-abschnitte',
    q: 'Der Fluss durch jede Windung einer Spule mit 50 Windungen wächst von 0 bis t = 2,0 s gleichmäßig von 0 auf 8,0 mVs, bleibt bis t = 5,0 s konstant und sinkt dann bis t = 8,0 s gleichmäßig auf 2,0 mVs. Zeichne das U(t)-Diagramm der Induktionsspannung als drei waagerechte Strecken (Vorzeichen nach U = −n·dΦ/dt). Waagerechte Achse x: Zeit t in s, senkrechte Achse y: Spannung U in 50 mV (y = 2 bedeutet 100 mV).',
    scene: sceneOf([0, 9], [-5, 4], [
      { id: 'sol-1', kind: 'segment', x1: 0, y1: -4, x2: 2, y2: -4 },
      { id: 'sol-2', kind: 'segment', x1: 2, y1: 0, x2: 5, y2: 0 },
      { id: 'sol-3', kind: 'segment', x1: 5, y1: 2, x2: 8, y2: 2 },
    ]),
    tools: ['select', 'segment', 'delete'],
    solution: 'Strecken (0 | −4) → (2 | −4), (2 | 0) → (5 | 0) und (5 | 2) → (8 | 2)',
    why: 'Abschnitt 1: dΦ/dt = 8,0 mVs / 2,0 s = 4,0 mVs/s, also U = −50 · 4,0 mV = −200 mV (y = −4). Abschnitt 2: Der Fluss ist konstant, U = 0. Abschnitt 3: dΦ/dt = −6,0 mVs / 3,0 s = −2,0 mVs/s, also U = +100 mV (y = 2). Die Spannung ist abschnittsweise konstant und springt an den Knickstellen von Φ(t).',
    fw: 'Bei einem abschnittsweise linearen Flussverlauf ist die Spannung abschnittsweise konstant, ihr Wert ist n mal der Steigung des Abschnitts mit umgekehrtem Vorzeichen. An den Knickstellen springt U(t).',
    instruction: 'Wähle das Werkzeug „Strecke“ und zeichne die drei waagerechten Abschnitte:',
  }),
  click({
    key: 'ind-click-sinus',
    q: 'Der Fluss durch jede Windung einer ruhenden Spule im Wechselfeld ist Φ(t) = Φ₀·cos(ω·t) mit der Periodendauer 24 ms. Der Scheitelwert der Induktionsspannung beträgt 30 V. Trage die Punkte des U(t)-Diagramms (U = −n·dΦ/dt) für t = 2 ms, 6 ms, 10 ms, 12 ms und 18 ms ein. Waagerechte Achse x: Zeit t in ms, senkrechte Achse y: Spannung U in 3 V (y = 5 bedeutet 15 V).',
    points: [
      { x: 2, y: 5 },
      { x: 6, y: 10 },
      { x: 10, y: 5 },
      { x: 12, y: 0 },
      { x: 18, y: -10 },
    ],
    xRange: [0, 24],
    yRange: [-12, 12],
    solution: 'Punkte (2 | 5), (6 | 10), (10 | 5), (12 | 0) und (18 | −10)',
    why: 'Aus Φ = Φ₀·cos(ω·t) folgt U = −n·dΦ/dt = n·Φ₀·ω·sin(ω·t) = 30 V · sin(15° · t/ms). Bei 2 ms ist sin 30° = 0,5 (15 V, y = 5), bei 6 ms sin 90° = 1 (30 V, y = 10), bei 10 ms sin 150° = 0,5 (y = 5), bei 12 ms sin 180° = 0 und bei 18 ms sin 270° = −1 (y = −10). Die Spannung ist gegenüber dem Fluss um eine Viertelperiode verschoben.',
    fw: 'Die Induktionsspannung ist U = −n·dΦ/dt. Für die gesuchten Zeiten bestimmt man den Winkel ω·t und wertet die Ableitung des Flusses mit dem Scheitelwert der Spannung aus.',
    instruction: 'Tippe nacheinander die fünf gesuchten Punkte im Koordinatensystem an:',
  }),
  mc({
    key: 'ind-mc-abklingen',
    q: 'Der Fluss durch eine ruhende Spule klingt nach dem Abschalten eines Feldes exponentiell ab: Φ(t) = Φ₀·e^(−t/τ) mit der Zeitkonstanten τ. Wie verläuft der Betrag der Induktionsspannung?',
    right: 'Er klingt mit derselben Zeitkonstanten τ exponentiell ab und ist zu Beginn des Vorgangs am größten.',
    wrong: [
      'Er bleibt konstant, weil der Fluss während des ganzen Vorgangs gleichmäßig in Richtung null abnimmt.',
      'Er ist zu Beginn null und wächst dann an, weil der Fluss zu Beginn des Vorgangs am größten ist.',
      'Er klingt ebenfalls exponentiell ab, aber mit der Zeitkonstanten 2τ, weil beim Ableiten ein Faktor entsteht.',
    ],
    why: 'Die Ableitung von Φ₀·e^(−t/τ) ist −(Φ₀/τ)·e^(−t/τ). Damit ist U = −n·dΦ/dt = n·(Φ₀/τ)·e^(−t/τ): Die Spannung ist proportional zum Fluss, hat also dieselbe Zeitkonstante und ist bei t = 0 am größten. Die Exponentialfunktion behält beim Ableiten ihre Form, nur der Faktor 1/τ kommt hinzu; die Steigung des Flusses nimmt mit der Zeit ab.',
    fw: 'Die Induktionsspannung ist U = −n·dΦ/dt. Wie sich die Ableitung einer Exponentialfunktion verhält, entscheidet über den Verlauf von U(t).',
  }),
  mc({
    key: 'ind-mc-stab-laengs',
    q: 'Ein gerader Metallstab bewegt sich in einem homogenen Magnetfeld mit konstanter Geschwindigkeit in Richtung seiner eigenen Längsachse; das Feld steht senkrecht zum Stab. Welche Spannung herrscht zwischen den Stabenden?',
    right: 'Null, denn die Lorentzkraft wirkt quer zum Stab und verschiebt die Elektronen nicht entlang des Stabs.',
    wrong: [
      'Sie beträgt B·l·v, denn der Stab bewegt sich durch das Magnetfeld und schneidet dabei Feldlinien.',
      'Sie beträgt B·l·v/2, denn nur die Hälfte der Elektronen im Stab wird durch die Lorentzkraft verschoben.',
      'Sie ist groß, weil sich die Elektronen am vorderen Stabende sammeln und dort eine Ladung bilden.',
    ],
    why: 'Die Lorentzkraft F = e·v·B steht senkrecht auf v und auf B. Bei Bewegung entlang des Stabs wirkt sie quer zum Stab, es werden keine Ladungen zu den Enden verschoben, und es gibt keine Spannung. Auch die überstrichene Fläche ist null: Der Stab überstreicht nichts Neues.',
    fw: 'Die Spannung am bewegten Leiter entsteht durch Ladungsverschiebung infolge der Lorentzkraft F = q·v×B. Man muss prüfen, in welche Richtung diese Kraft relativ zum Leiter zeigt.',
  }),
  ms({
    key: 'ind-ms-lorentz',
    q: 'Ein gerader Leiter der Länge l wird mit der Geschwindigkeit v senkrecht zu seiner Länge und senkrecht zu den Feldlinien eines homogenen Feldes B bewegt. Welche Aussagen zur Herleitung von U = B·l·v über die Lorentzkraft sind richtig?',
    right: [
      'Auf die freien Elektronen im Leiter wirkt die Lorentzkraft vom Betrag e·v·B längs des Leiters.',
      'Die Ladungsverschiebung endet, wenn die elektrische Kraft e·E die Lorentzkraft ausgleicht, also E = v·B gilt.',
      'Aus U = E·l folgt mit E = v·B die Spannung U = B·l·v.',
    ],
    wrong: [
      'Die Lorentzkraft wirkt in Bewegungsrichtung des Leiters und beschleunigt die Elektronen dauerhaft.',
      'Im Gleichgewicht ist die elektrische Feldstärke im Leiter null.',
      'Die Spannung hängt vom Material des Leiters ab, weil nur Kupfer freie Elektronen besitzt.',
    ],
    why: 'Im bewegten Leiter wirkt auf jede freie Ladung die Lorentzkraft, die sie zu einem Leiterende verschiebt. Dadurch baut sich ein elektrisches Feld auf, das schließlich die Kraft kompensiert (e·E = e·v·B). Aus der Feldstärke folgt U = E·l = B·l·v unabhängig vom Material.',
    fw: 'Auf bewegte Ladungsträger im Magnetfeld wirkt die Lorentzkraft F = q·v×B. Eine Ladungstrennung im Leiter erzeugt ihrerseits ein elektrisches Feld, das auf die Ladungen die Kraft F = q·E ausübt.',
  }),
  ms({
    key: 'ind-ms-gesetz',
    q: 'Welche Aussagen zum Induktionsgesetz U_ind(t) = −n·dΦ/dt sind richtig?',
    right: [
      'dΦ/dt ist die Steigung der Tangente an die Φ(t)-Kurve zur Zeit t.',
      'Der Quotient ΔΦ/Δt liefert die mittlere Spannung im Zeitintervall Δt, nicht den Momentanwert.',
      'Das Minuszeichen drückt aus, dass die induzierte Spannung der Flussänderung entgegenwirkt.',
    ],
    wrong: [
      'Der Betrag der Spannung hängt vom Wert des Flusses ab, nicht von dessen Änderung.',
      'Wächst der Fluss gleichmäßig, steigt die Induktionsspannung ebenfalls gleichmäßig an.',
      'Verdoppelt man n, bleibt U_ind gleich, weil Φ nur von B und A abhängt.',
    ],
    why: 'Die Spannung ist proportional zur momentanen Änderungsrate des Flusses und zu n. Bei gleichmäßig wachsendem Fluss ist dΦ/dt konstant und damit auch U. Die Differenz ΔΦ/Δt ersetzt die Ableitung nur im Mittel über das Intervall.',
    fw: 'Das Induktionsgesetz verknüpft die Spannung einer Spule mit n Windungen mit der zeitlichen Änderung des Flusses. Diese Änderungsrate kann man grafisch oder rechnerisch bestimmen, je nachdem, was gegeben ist.',
  }),
  srt({
    key: 'ind-sort-herleitung',
    q: 'Ein gerader Leiter der Länge l wird mit der Geschwindigkeit v senkrecht zu seiner Länge und zu den Feldlinien eines homogenen Feldes B bewegt. Man deutet ihn als Teil einer geschlossenen Leiterschleife, deren Fläche dabei wächst. Ordne die Schritte der Herleitung der Spannung in der richtigen Reihenfolge.',
    inOrder: [
      'In der Zeit Δt bewegt sich der Leiter um die Strecke v·Δt.',
      'Dabei überstreicht er die Fläche ΔA = l·v·Δt.',
      'Der Fluss durch die Schleife wächst um ΔΦ = B·ΔA = B·l·v·Δt.',
      'Das Induktionsgesetz liefert den Betrag U = ΔΦ/Δt.',
      'Ergebnis: U = B·l·v.',
    ],
    why: 'Zuerst bestimmt man, welche Fläche der Leiter in der Zeit Δt überstreicht. Daraus folgt die Flussänderung ΔΦ = B·ΔA. Das Induktionsgesetz teilt sie durch Δt, die Zeit kürzt sich heraus, und es bleibt U = B·l·v.',
    fw: 'Man deutet den bewegten Leiter als Teil einer Schleife, deren Fläche sich ändert. Beim Aufbau der Herleitung fragt man jeweils, welche Größe bekannt sein muss, bevor die nächste bestimmt werden kann.',
  }),
  pm({
    key: 'ind-pm-formeln',
    q: 'Ordne jeder Anordnung den passenden Ausdruck für die Spannung oder die Ladung zu.',
    pairs: [
      ['Spule im zeitlich veränderlichen Fluss', 'U = −n·dΦ/dt'],
      ['Gerader Leiter senkrecht zu v und B', 'U = B·l·v'],
      ['Radiusstrahl einer rotierenden Scheibe im Feld', 'U = ½·B·ω·r²'],
      ['Ladung durch einen geschlossenen Kreis mit dem Widerstand R', 'Q = n·ΔΦ/R'],
    ],
    why: 'Das allgemeine Induktionsgesetz gilt für Spulen. Für den bewegten Leiter und die Scheibe folgen die Ausdrücke aus der überstrichenen Fläche je Zeit. Die Ladung ergibt sich durch Integration des Stroms, wobei die Zeit herausfällt.',
    fw: 'Alle Formeln der Induktion folgen aus dem Induktionsgesetz. Je nach Anordnung ändert sich der Fluss durch Änderung von B, A oder des Winkels.',
  }),
  ce({
    key: 'ind-ce-faktoren',
    q: 'Ein gerader Leiter bewegt sich senkrecht zu seiner Länge durch ein homogenes Feld; zwischen seinen Enden liegt die Spannung U. Der Leiter steht dabei stets senkrecht zu der Ebene, die von Bewegungsrichtung und Feldlinien aufgespannt wird. Ordne jeder Änderung die neue Spannung zu (alle anderen Größen bleiben gleich).',
    pairs: [
      ['Die Geschwindigkeit wird verdreifacht.', 'Die Spannung wird dreimal so groß.'],
      ['Die im Feld liegende Leiterlänge wird auf ein Viertel verkürzt.', 'Die Spannung sinkt auf 25 %.'],
      ['Die Bewegungsrichtung schließt 30° mit den Feldlinien ein (statt 90°).', 'Die Spannung halbiert sich.'],
      ['Der Leiter bewegt sich parallel zu den Feldlinien.', 'Die Spannung ist null.'],
    ],
    why: 'U = B·l·v ist proportional zu l und zu v. Nur die Geschwindigkeitskomponente senkrecht zu den Feldlinien zählt: v·sin 30° = v/2, bei Bewegung entlang der Feldlinien ist sie null.',
    fw: 'Die Spannung am bewegten Leiter ist proportional zur Länge im Feld und zur Geschwindigkeitskomponente senkrecht zu den Feldlinien. Bewegt sich der Leiter schräg zu den Feldlinien, zerlegt man die Geschwindigkeit in Komponenten.',
    leftTitle: 'Änderung',
    rightTitle: 'Neue Spannung',
  }),
)

// ─── ph-j11lk-lb10-lenz: Richtungsregel und Energieerhaltung bei Schleifen und Spulen ──

const lenz: Topic['generate'] = mixedVariants(
  mc({
    key: 'lenz-mc-magnet-spule',
    q: 'Ein Stabmagnet wird mit dem Nordpol voran von rechts in eine Spule geschoben, deren Enden über ein Messgerät verbunden sind. Du blickst von rechts auf die rechte Stirnseite der Spule. In welcher Richtung fließt der Induktionsstrom (technische Stromrichtung) in den Windungen, wie du sie siehst, solange der Magnet eindringt?',
    right: 'Gegen den Uhrzeigersinn, denn das rechte Spulenende wird zum Nordpol und stößt ihn ab.',
    wrong: [
      'Im Uhrzeigersinn, denn das rechte Spulenende wird zum Südpol und zieht den Magneten an.',
      'Gegen den Uhrzeigersinn, denn das rechte Spulenende wird zum Südpol und zieht den Magneten an.',
      'Im Uhrzeigersinn, denn so verstärkt der Strom das zunehmende Feld des Magneten.',
    ],
    why: 'Der Fluss durch die Spule nimmt in Richtung des Magnetfelds des Nordpols zu. Nach der Lenzschen Regel muss das Feld des Induktionsstroms dieser Zunahme entgegenwirken. Das gelingt, wenn das rechte Spulenende ebenfalls ein Nordpol wird. Von diesem Ende aus gesehen, fließt der Strom dann gegen den Uhrzeigersinn. Die Spule stößt den Magneten ab und bremst ihn.',
    fw: 'Nach der Lenzschen Regel wirkt der Induktionsstrom seiner Ursache entgegen: Sein Magnetfeld schwächt die Änderung des Flusses ab. Mit der Rechte-Hand-Regel für Spulen lässt sich aus der Feldrichtung im Spuleninneren die Stromrichtung bestimmen.',
  }),
  mc({
    key: 'lenz-mc-zwei-spulen',
    q: 'Zwei Spulen mit gleichem Wicklungssinn sitzen auf demselben Eisenkern. Die Sekundärspule ist über einen Widerstand geschlossen. Beim Einschalten wächst der Gleichstrom in der Primärspule von null auf seinen Endwert. Wie fließt währenddessen der Strom in der Sekundärspule im Vergleich zum Primärstrom (gleiche Blickrichtung auf beide Spulen)?',
    right: 'In entgegengesetzter Umlaufrichtung; sein Feld schwächt den Anstieg des Flusses im Kern.',
    wrong: [
      'In gleicher Umlaufrichtung; sein Feld verstärkt den Anstieg des Flusses im Kern.',
      'Es fließt kein Strom, weil der Strom in der Primärspule ein Gleichstrom ist und nichts ändert.',
      'In gleicher Umlaufrichtung, damit der Kern möglichst schnell magnetisiert wird.',
    ],
    why: 'Solange der Primärstrom wächst, wächst der Fluss im Kern. Die Sekundärspule antwortet mit einem Strom, dessen Feld dieser Zunahme entgegenwirkt, er läuft bei gleichem Wicklungssinn also entgegengesetzt zum Primärstrom. Nach dem Einschaltvorgang ändert sich der Fluss nicht mehr, und der Sekundärstrom erlischt.',
    fw: 'Eine Flussänderung im Kern induziert in jeder angeschlossenen Spule eine Spannung. Welche Richtung der daraus folgende Strom hat, legt die Lenzsche Regel fest, und zwar so, dass die Flussänderung abgeschwächt wird.',
  }),
  mc({
    key: 'lenz-mc-offene-spule',
    q: 'Ein Stabmagnet wird in eine Spule geschoben, deren beide Enden nicht miteinander verbunden sind. Was gilt?',
    right: 'An den Enden liegt eine Induktionsspannung an, es fließt aber kein Strom und es wirkt keine bremsende Kraft.',
    wrong: [
      'Auch hier fließt ein Strom, der den Magneten nach der Lenzschen Regel abbremst, nur etwas schwächer.',
      'Es entsteht keine Spannung, solange der Stromkreis nicht geschlossen ist, denn ohne Strom gibt es keine Induktion.',
      'Die Spannung entsteht erst, wenn der Magnet die Spule vollständig durchquert hat und wieder austritt.',
    ],
    why: 'Die Spannung wird durch die Flussänderung erzeugt, sie ist unabhängig davon, ob ein Strom fließen kann. Ohne geschlossenen Stromkreis gibt es keinen Induktionsstrom und damit kein Gegenfeld und keine bremsende Kraft. Die Lenzsche Regel bestimmt die Richtung des Stroms, wenn einer fließt.',
    fw: 'Eine Flussänderung wirkt auf die Ladungsträger in der Spule. Ob daraus ein Strom, ein Gegenfeld und eine Kraft auf den Magneten folgen, hängt davon ab, wie der Stromkreis beschaffen ist.',
  }),
  mc({
    key: 'lenz-mc-verstaerken',
    q: 'Angenommen, der Induktionsstrom würde die Flussänderung, die ihn verursacht, nicht abschwächen, sondern verstärken. Was würde daraus folgen?',
    right: 'Fluss und Strom würden sich aufschaukeln, Energie entstünde ohne Aufwand; das widerspricht dem Energiesatz.',
    wrong: [
      'Der Strom würde sich nach kurzer Zeit umkehren, weil das Vorzeichen des Flusses dann wechselt.',
      'Es würde nichts geschehen, denn das Feld des Induktionsstroms ist viel zu schwach, um den Fluss zu beeinflussen.',
      'Die Induktionsspannung wäre dann zwar größer, aber die Energiebilanz des Vorgangs bliebe trotzdem ausgeglichen.',
    ],
    why: 'Verstärkte der Induktionsstrom die Flussänderung, würde die Spannung weiter wachsen, der Strom ebenfalls, und so fort. Es könnte ohne Arbeitsaufwand elektrische Energie entstehen. Weil das dem Energieerhaltungssatz widerspricht, muss die Induktion ihrer Ursache entgegenwirken (Lenzsche Regel).',
    fw: 'Das Minuszeichen im Induktionsgesetz legt fest, in welchem Sinn der Induktionsstrom auf die Flussänderung zurückwirkt. Die beiden denkbaren Richtungen führen zu unterschiedlichen Folgen, die man gedanklich durchspielen kann.',
  }),
  pm({
    key: 'lenz-pm-bewegung',
    q: 'Eine biegsame Leiterschleife liegt in der Zeichenebene, du blickst von vorn darauf. Ein homogenes, zeitlich konstantes Feld zeigt senkrecht in die Zeichenebene hinein und erfasst die ganze Schleife samt Umgebung. Ordne jedem Vorgang die Folge für den Induktionsstrom (technische Stromrichtung) zu.',
    pairs: [
      ['Die Schleife wird zusammengedrückt, ihre Fläche nimmt ab.', 'Der Strom fließt im Uhrzeigersinn.'],
      ['Die Schleife wird aufgeweitet, ihre Fläche nimmt zu.', 'Der Strom fließt gegen den Uhrzeigersinn.'],
      ['Die Schleife wird in der Zeichenebene verschoben, bleibt aber im Feldgebiet.', 'Es fließt kein Induktionsstrom.'],
      ['Die Schleife rotiert dauernd um einen Durchmesser, der in der Zeichenebene liegt.', 'Die Stromrichtung wechselt periodisch.'],
    ],
    why: 'Das Feld zeigt in die Zeichenebene hinein. Beim Zusammendrücken nimmt der Fluss in dieser Richtung ab: Das Gegenfeld soll die Abnahme ausgleichen, zeigt also ebenfalls in die Zeichenebene hinein, und der Strom fließt im Uhrzeigersinn. Beim Aufweiten nimmt der Fluss zu, das Gegenfeld zeigt zum Betrachter hin, der Strom läuft gegen den Uhrzeigersinn. Im homogenen Feld ändert sich beim Verschieben der Fluss nicht. Bei dauernder Drehung nimmt der Fluss abwechselnd zu und ab, die Stromrichtung wechselt.',
    fw: 'Nimmt der Fluss durch die Schleife zu, erzeugt der Induktionsstrom ein Gegenfeld, nimmt er ab, ein gleichgerichtetes Feld. Fließt der Strom im Uhrzeigersinn, zeigt das von ihm erzeugte Feld im Inneren der Schleife in die Zeichenebene hinein.',
  }),
  ce({
    key: 'lenz-ce-pole',
    q: 'Ein Stabmagnet bewegt sich an einem Ende einer Spule, deren Enden über einen Widerstand verbunden sind. Ordne jedem Vorgang das Verhalten des Spulenendes und die Wirkung auf den Magneten zu.',
    pairs: [
      ['Der Nordpol nähert sich dem Spulenende.', 'Das Spulenende wird zum Nordpol und stößt den Magneten ab.'],
      ['Der Nordpol entfernt sich vom Spulenende.', 'Das Spulenende wird zum Südpol und hält den Magneten zurück.'],
      ['Der Südpol nähert sich dem Spulenende.', 'Das Spulenende wird zum Südpol und stößt den Magneten ab.'],
      ['Der Südpol entfernt sich vom Spulenende.', 'Das Spulenende wird zum Nordpol und hält den Magneten zurück.'],
    ],
    why: 'Beim Annähern wächst der Fluss, das Gegenfeld ist gleichnamig zum nahenden Pol und stößt ihn ab. Beim Entfernen nimmt der Fluss ab, das Feld des Induktionsstroms hält ihn aufrecht und ist deshalb ungleichnamig zum fliehenden Pol: Die Spule zieht den Magneten zurück. In beiden Fällen wirkt die Kraft der Bewegung entgegen.',
    fw: 'Nach der Lenzschen Regel wirkt der Induktionsstrom seiner Ursache entgegen. Wie sich das auf die Polung des Spulenendes auswirkt, muss man für das Annähern und das Entfernen getrennt überlegen.',
    leftTitle: 'Vorgang',
    rightTitle: 'Polung und Wirkung',
  }),
  srt({
    key: 'lenz-sort-kette',
    q: 'Ein Magnet wird auf eine geschlossene Spule zubewegt. Ordne die Schritte der Ursache-Wirkungs-Kette in der richtigen Reihenfolge.',
    inOrder: [
      'Der Magnet wird auf die geschlossene Spule zubewegt.',
      'Der Fluss durch die Windungen ändert sich.',
      'In der Spule wird eine Spannung induziert.',
      'Es fließt ein Induktionsstrom, der ein eigenes Magnetfeld aufbaut.',
      'Dieses Feld wirkt der Flussänderung entgegen und bremst den Magneten.',
    ],
    why: 'Die Bewegung ändert den Fluss, die Flussänderung induziert eine Spannung, bei geschlossenem Kreis folgt ein Strom, und dessen Magnetfeld wirkt der Flussänderung entgegen. Die Bremskraft ist die letzte Folge, nicht die Ursache.',
    fw: 'Die Schritte eines Induktionsvorgangs bauen aufeinander auf. Man fragt jeweils, was vorliegen muss, damit der nächste Schritt eintreten kann, und wo die Lenzsche Regel ins Spiel kommt.',
  }),
  ms({
    key: 'lenz-ms-energie',
    q: 'Welche Aussagen zur Energie beim Induktionsvorgang in einer geschlossenen Leiterschleife sind richtig?',
    right: [
      'Die elektrische Energie des Induktionsstroms stammt aus der mechanischen Arbeit gegen die bremsende Kraft.',
      'Wäre die Kraft auf den Magneten beschleunigend, ließe sich Energie ohne Aufwand gewinnen.',
      'Je größer der Induktionsstrom, desto stärker ist die Kraft, die der Bewegung entgegenwirkt.',
    ],
    wrong: [
      'Der Betrag der Induktionsspannung folgt aus der Lenzschen Regel, die Richtung aus dem Induktionsgesetz.',
      'Bei geschlossenem Stromkreis wird die Bewegung leichter, weil der Strom den Magneten mitführt und antreibt.',
      'Die Wärme im Draht stammt aus dem Magnetfeld des Magneten, das dabei allmählich schwächer wird.',
    ],
    why: 'Die Lenzsche Regel legt die Richtung der Induktion fest, den Betrag liefert das Induktionsgesetz. Die Gegenkraft ist proportional zum Strom, und die aufgewendete Arbeit wird im Stromkreis in Wärme umgesetzt. Ein Magnet verliert dabei nichts von seiner Magnetisierung.',
    fw: 'Bei Induktionsvorgängen sind mechanische, elektrische und thermische Energie beteiligt. Für die Bilanz zählt, woher die Energie stammt und wohin sie gelangt.',
  }),
  ms({
    key: 'lenz-ms-rueck',
    q: 'Eine Leiterschleife liegt in der Zeichenebene (Blick von vorn). Das homogene Magnetfeld zeigt aus der Zeichenebene heraus, auf dich zu, und seine Flussdichte nimmt gleichmäßig ab. Welche Aussagen zum Induktionsvorgang sind richtig?',
    right: [
      'Der Induktionsstrom fließt gegen den Uhrzeigersinn (technische Stromrichtung).',
      'Das Magnetfeld des Induktionsstroms zeigt im Inneren der Schleife in dieselbe Richtung wie das äußere Feld.',
      'Die Stromstärke bleibt konstant, solange die Flussdichte gleichmäßig abnimmt.',
    ],
    wrong: [
      'Der Induktionsstrom fließt im Uhrzeigersinn, weil das äußere Feld schwächer wird.',
      'Das Magnetfeld des Induktionsstroms zeigt in die Zeichenebene hinein, weil es das äußere Feld auslöschen soll.',
      'Ohne Änderung der Schleifenfläche wird in der Schleife keine Spannung induziert.',
    ],
    why: 'Der Fluss aus der Zeichenebene heraus nimmt ab. Nach der Lenzschen Regel soll das Feld des Induktionsstroms diese Abnahme ausgleichen, es zeigt also ebenfalls zum Betrachter hin. Ein solches Feld im Inneren der Schleife gehört zu einem Strom gegen den Uhrzeigersinn. Bei gleichmäßig abnehmender Flussdichte ist dΦ/dt konstant, damit auch Spannung und Stromstärke. Die Schleifenfläche muss sich nicht ändern: Auch eine zeitlich veränderliche Flussdichte ändert den Fluss.',
    fw: 'Der Induktionsstrom wirkt der Änderung des Flusses entgegen. Fließt der Strom gegen den Uhrzeigersinn, zeigt das von ihm erzeugte Feld im Inneren der Schleife aus der Zeichenebene heraus.',
  }),
  val({
    key: 'lenz-val-schleife-waerme',
    q: 'Eine quadratische Leiterschleife (Kantenlänge 10 cm, Gesamtwiderstand 0,020 Ω) wird mit der konstanten Geschwindigkeit 0,50 m/s senkrecht zu einer ihrer Kanten aus einem homogenen Magnetfeld der Flussdichte 0,80 T herausgezogen; das Feld steht senkrecht zur Schleifenebene und endet scharf an einer Kante. Zu Beginn liegt die Schleife ganz im Feld, am Ende ganz außerhalb. Wie viel Wärme entsteht dabei insgesamt in der Schleife? Gib sie in mJ an.',
    value: 16,
    unit: 'mJ',
    eps: 0.24,
    why: 'Während des Herausziehens beträgt die induzierte Spannung U = B·a·v = 0,80 T · 0,10 m · 0,50 m/s = 0,040 V, der Strom I = U/R = 2,0 A. Die Leistung ist P = U·I = 0,080 W. Das Herausziehen dauert t = a/v = 0,20 s, die Wärme ist Q = P·t = 0,016 J = 16 mJ. Gleichwertig ist die Arbeit der bremsenden Kraft F = B·I·a = 0,16 N über den Weg 0,10 m.',
    fw: 'Die mechanische Arbeit gegen die Lenzsche Gegenkraft wird vollständig in Wärme im Widerstand der Schleife umgesetzt. Man kann sie als W = F·s oder als elektrische Energie Q = U·I·t berechnen.',
  }),
  click({
    key: 'lenz-click-kraft',
    q: 'Eine quadratische Leiterschleife (Kantenlänge 10 cm, Gesamtwiderstand 0,020 Ω) wird mit der konstanten Geschwindigkeit 0,50 m/s in +x-Richtung aus einem homogenen Feld der Flussdichte 0,80 T herausgezogen; das Feld steht senkrecht zur Schleifenebene. Tippe die Spitze des Pfeils der magnetischen Kraft auf die Schleife an, der im Ursprung beginnt (1 Kästchen entspricht 0,04 N).',
    points: [{ x: -4, y: 0 }],
    xRange: [-6, 6],
    yRange: [-3, 3],
    markers: [{ x: 0, y: 0, label: 'Fuß des Pfeils' }],
    solution: 'Spitze bei (−4 | 0)',
    why: 'Die induzierte Spannung ist U = B·a·v = 0,040 V, der Strom I = U/R = 2,0 A. Auf die Kante im Feld wirkt die Kraft F = B·I·a = 0,80 T · 2,0 A · 0,10 m = 0,16 N, also 4 Kästchen. Nach der Lenzschen Regel wirkt sie der Bewegung entgegen und zeigt in −x-Richtung.',
    fw: 'Auf die vom Induktionsstrom durchflossene Leiterkante im Feld wirkt eine Kraft vom Betrag F = B·I·l mit der Länge l der Kante im Feld. Ihre Richtung ergibt sich aus der Lenzschen Regel.',
    instruction: 'Tippe die Pfeilspitze der Kraft im Koordinatensystem an:',
  }),
  val({
    key: 'lenz-val-strom',
    q: 'Der Fluss durch jede Windung einer Spule mit 200 Windungen sinkt innerhalb von 50 ms gleichmäßig von 3,0 mVs auf 1,0 mVs. Die Spule ist mit einem Widerstand zu einem Stromkreis mit dem Gesamtwiderstand 40 Ω geschlossen. Wie groß ist die Stromstärke während des Vorgangs? Gib sie in A an.',
    value: 0.2,
    unit: 'A',
    eps: 0.003,
    why: 'Die Spannung hat den Betrag U = n·|ΔΦ|/Δt = 200 · 2,0·10⁻³ Vs / 0,050 s = 8,0 V. Damit ist I = U/R = 8,0 V / 40 Ω = 0,20 A. Weil der Fluss abnimmt, erzeugt der Strom nach der Lenzschen Regel ein Feld in der ursprünglichen Feldrichtung.',
    fw: 'Die Lenzsche Regel legt die Richtung des Induktionsstroms fest, die Stromstärke folgt aus Induktionsgesetz und ohmschem Gesetz. Man bestimmt zuerst den Betrag der Spannung und teilt dann durch den Gesamtwiderstand.',
  }),
  val({
    key: 'lenz-val-fallmagnet',
    q: 'Ein Stabmagnet (Masse 50 g) fällt aus der Ruhe 0,80 m tief durch eine Spule, die mit einem Widerstand zu einem Stromkreis geschlossen ist. Beim Verlassen der Spule hat er die Geschwindigkeit 2,2 m/s. Luftreibung bleibt unberücksichtigt (g = 9,81 m/s²). Wie viel Energie wurde in Spule und Widerstand in Wärme umgewandelt? Gib sie in mJ an.',
    value: 271,
    unit: 'mJ',
    eps: 4,
    why: 'Die frei werdende potenzielle Energie ist m·g·h = 0,050 kg · 9,81 m/s² · 0,80 m = 0,3924 J. Davon steckt ½·m·v² = 0,5 · 0,050 kg · (2,2 m/s)² = 0,121 J in der Bewegung des Magneten. Der Rest, etwa 0,271 J = 271 mJ, wird durch die Induktion in Wärme umgewandelt.',
    fw: 'Nach der Lenzschen Regel bremst die Spule den fallenden Magneten. Der Energiesatz verbindet die Abnahme der potenziellen Energie mit der kinetischen Energie und der Wärme.',
  }),
  draw({
    key: 'lenz-draw-durchlauf',
    q: 'Eine quadratische Leiterschleife (Kantenlänge 4 cm) wird mit 2 cm/s in +x-Richtung durch ein 8 cm breites homogenes Feld geführt, das aus der Zeichenebene heraus, zum Betrachter hin zeigt; außerhalb ist das Feld null. Die vordere Kante erreicht das Feld zur Zeit t = 0. Beim Ein- und Austritt beträgt der Betrag des Stroms jeweils 6 mA. Zeichne das I(t)-Diagramm von t = 0 bis 6 s als drei waagerechte Strecken; positiv gilt ein Strom im Uhrzeigersinn (Blick von vorn auf die Zeichenebene). Waagerechte Achse x: Zeit t in s, senkrechte Achse y: Stromstärke I in 2 mA (y = 3 bedeutet 6 mA).',
    scene: sceneOf([0, 7], [-4, 4], [
      { id: 'sol-1', kind: 'segment', x1: 0, y1: 3, x2: 2, y2: 3 },
      { id: 'sol-2', kind: 'segment', x1: 2, y1: 0, x2: 4, y2: 0 },
      { id: 'sol-3', kind: 'segment', x1: 4, y1: -3, x2: 6, y2: -3 },
    ]),
    tools: ['select', 'segment', 'delete'],
    solution: 'Strecken (0 | 3) → (2 | 3), (2 | 0) → (4 | 0) und (4 | −3) → (6 | −3)',
    why: 'Eintritt (0 bis 2 s): Der Fluss aus der Zeichenebene heraus nimmt zu, das Gegenfeld zeigt hinein, der Strom fließt im Uhrzeigersinn (y = +3). Von 2 s bis 4 s liegt die Schleife ganz im Feld, der Fluss ist konstant und der Strom null. Austritt (4 bis 6 s): Der Fluss nimmt ab, der Strom fließt gegen den Uhrzeigersinn (y = −3).',
    fw: 'Der Induktionsstrom hängt von der Änderungsrate des Flusses durch die Schleife ab. Für jeden Abschnitt der Bewegung prüft man, ob der Fluss zunimmt, abnimmt oder konstant bleibt.',
    instruction: 'Wähle das Werkzeug „Strecke“ und zeichne die drei waagerechten Abschnitte:',
  }),
)

// ─── ph-j11lk-lb10-wirbelstrom: Waltenhofen, Bremse, Induktionsherd, Trafokern ───────

const wirbelstrom: Topic['generate'] = mixedVariants(
  val({
    key: 'wirbel-val-endgeschwindigkeit',
    q: 'Ein Stabmagnet (Masse 40 g) fällt durch ein langes senkrechtes Kupferrohr. Wegen der Wirbelströme im Rohr wirkt auf ihn die bremsende Kraft F = k·v mit k = 1,5 N·s/m. Nach kurzer Zeit fällt er mit konstanter Geschwindigkeit. Wie groß ist diese Geschwindigkeit? Gib sie in cm/s an (g = 9,81 m/s²).',
    value: 26.2,
    unit: 'cm/s',
    eps: 0.4,
    why: 'Bei konstanter Geschwindigkeit sind Gewichtskraft und Bremskraft gleich groß: m·g = k·v. Damit ist v = m·g/k = 0,040 kg · 9,81 m/s² / 1,5 N·s/m ≈ 0,262 m/s = 26,2 cm/s. Die Leistung m·g·v ≈ 0,10 W wird dauernd in Wärme umgesetzt.',
    fw: 'Eine geschwindigkeitsproportionale Bremskraft wächst mit dem Tempo des Magneten. Was bei konstanter Geschwindigkeit über die wirkenden Kräfte gilt, folgt aus dem Trägheitsgesetz.',
  }),
  val({
    key: 'wirbel-val-lamellen',
    q: 'Ein massiver Eisenkern erzeugt in einem Wechselfeld bei fester Frequenz und fester Flussdichte-Amplitude die Wirbelstromverlustleistung 480 W. Man ersetzt ihn durch einen Kern gleichen Volumens aus 20 gleich dicken, gegeneinander isolierten Blechen, die parallel zu den Feldlinien liegen. Die Verlustleistung wächst mit dem Quadrat der Dicke d der leitenden Teile (P ∝ d²). Wie groß ist sie nun? Gib sie in W an.',
    value: 1.2,
    unit: 'W',
    eps: 0.02,
    why: 'Bei gleichem Gesamtvolumen ist jedes Blech 20-mal dünner als der massive Kern: d′ = d/20. Wegen P ∝ d² sinkt die Verlustleistung um den Faktor 20² = 400: P′ = 480 W / 400 = 1,2 W.',
    fw: 'In einem Blechpaket sind die Strombahnen der Wirbelströme durch die Isolierschichten unterbrochen. Für dünne Bleche wächst die Verlustleistung mit dem Quadrat der Blechdicke.',
  }),
  nl({
    key: 'wirbel-nl-blechdicke',
    q: 'Die Wirbelstromverluste eines Transformatorblechs sind proportional zum Quadrat seiner Dicke d. Bei d = 1,0 mm (Frequenz und Flussdichte unverändert) betragen sie 100 %. Wie groß sind die Verluste in Prozent bei den angegebenen Dicken?',
    min: 0,
    max: 100,
    step: 10,
    labelEvery: 2,
    snap: 1,
    items: [
      { id: 'a', label: '0,2 mm', value: 4 },
      { id: 'b', label: '0,5 mm', value: 25 },
      { id: 'c', label: '0,7 mm', value: 49 },
      { id: 'd', label: '0,9 mm', value: 81 },
    ],
    solution: '0,2 mm: 4 %, 0,5 mm: 25 %, 0,7 mm: 49 %, 0,9 mm: 81 %',
    why: 'Der Verlustanteil ist (d/1,0 mm)² · 100 %: bei 0,2 mm sind es 0,04 · 100 % = 4 %, bei 0,5 mm 25 %, bei 0,7 mm 49 % und bei 0,9 mm 81 %. Schon eine kleine Verringerung der Dicke senkt die Verluste deutlich, weil die Dicke quadratisch eingeht.',
    fw: 'Die Wirbelstromverluste hängen quadratisch von der Dicke der Bleche ab. Zum Vergleich bildet man das Verhältnis der Dicken und quadriert es.',
    instruction: 'Ziehe jede Dickenmarke an die Stelle der Zahlengeraden, die den Verlusten in Prozent entspricht.',
  }),
  val({
    key: 'wirbel-val-induktionsherd',
    q: 'Beim Induktionskochen wird im Boden eines Topfes ein Wirbelstrom induziert. Die in der Strombahn induzierte Spannung beträgt (Effektivwert) 0,90 V, der Widerstand der Strombahn 2,7 mΩ. Welche Leistung wird in der Strombahn in Wärme umgesetzt? Gib sie in W an.',
    value: 300,
    unit: 'W',
    eps: 4.5,
    why: 'Die Leistung im ohmschen Widerstand der Strombahn ist P = U²/R = (0,90 V)² / 0,0027 Ω = 0,81 V² / 0,0027 Ω = 300 W. Der Widerstand der Strombahn ist sehr klein, deshalb genügt schon eine kleine induzierte Spannung für eine hohe Heizleistung.',
    fw: 'Wirbelströme erwärmen den Leiter nach dem gleichen Gesetz wie jeder andere Strom: Die Leistung ist P = U²/R. Bei kleinem Widerstand der Strombahn entsteht schon bei kleiner induzierter Spannung eine große Leistung.',
  }),
  click({
    key: 'wirbel-click-abbremsen',
    q: 'Ein reibungsfrei rollender Wagen wird nur durch eine Wirbelstrombremse mit der Kraft F = k·v gebremst. Zu Beginn hat er die Geschwindigkeit 8 m/s; seine Geschwindigkeit halbiert sich in jeweils 2,0 s. Trage die Punkte des v(t)-Diagramms für t = 0, 2 s, 4 s und 6 s ein. Waagerechte Achse x: Zeit t in s, senkrechte Achse y: Geschwindigkeit v in m/s.',
    points: [
      { x: 0, y: 8 },
      { x: 2, y: 4 },
      { x: 4, y: 2 },
      { x: 6, y: 1 },
    ],
    xRange: [0, 8],
    yRange: [0, 9],
    solution: 'Punkte (0 | 8), (2 | 4), (4 | 2) und (6 | 1)',
    why: 'Weil die Bremskraft proportional zu v ist, ist die Verzögerung a = −(k/m)·v proportional zur momentanen Geschwindigkeit: v nimmt exponentiell ab, v(t) = v₀·e^(−k·t/m). Nach jeweils 2,0 s ist v auf die Hälfte gesunken: 8 m/s, 4 m/s, 2 m/s, 1 m/s. Die Kurve nähert sich der Zeitachse, ohne sie zu erreichen.',
    fw: 'Ist die Bremskraft proportional zur Geschwindigkeit, wird bei kleiner Geschwindigkeit auch die Bremskraft klein. Es entsteht ein exponentieller Abfall, bei dem sich die Geschwindigkeit in gleichen Zeitabständen um denselben Faktor verringert.',
    instruction: 'Tippe nacheinander die vier gesuchten Punkte im Koordinatensystem an:',
  }),
  bar({
    key: 'wirbel-bar-bremskraft',
    q: 'Die Bremskraft einer Wirbelstrombremse ist proportional zu v·B² (Geschwindigkeit v der Platte, Flussdichte B). Bei v = 1 und B = 1 (beliebige Einheiten) beträgt sie 1 Einheit. Baue das Säulendiagramm der Bremskraft in Einheiten für die vier Fälle.',
    categories: ['v=1, B=1', 'v=2, B=1', 'v=1, B=2', 'v=3, B=2'],
    data: [1, 2, 4, 12],
    yMax: 12,
    step: 1,
    yLabel: 'Bremskraft in Einheiten',
    solution: 'v=1, B=1: 1; v=2, B=1: 2; v=1, B=2: 4; v=3, B=2: 12',
    why: 'Die Spannung ist proportional zu B·v, der Strom ebenfalls, die Kraft auf den Strom zusätzlich zu B: F ∝ B²·v. Verdoppeltes v verdoppelt die Kraft (2), verdoppeltes B vervierfacht sie (4), v = 3 mit B = 2 ergibt 3 · 4 = 12.',
    fw: 'In einer Wirbelstrombremse erzeugt die Bewegung eine Spannung proportional zu B·v. Der dadurch fließende Strom erfährt im Feld eine Kraft proportional zu B und zu seiner Stärke.',
  }),
  mc({
    key: 'wirbel-mc-waage',
    q: 'Bei einer Analysenwaage dämpft eine Aluminiumfahne, die zwischen den Polen eines Magneten schwingt, das Pendeln der Waage. Warum bremst diese Dämpfung die Bewegung, hält die Fahne in der Ruhelage aber nicht fest?',
    right: 'Wirbelströme entstehen nur bei Bewegung der Fahne; ruht sie, fließen keine Ströme und es wirkt keine Kraft.',
    wrong: [
      'Die wirbelnden Ströme klingen auch bei gleichbleibender Bewegung nach kurzer Zeit von selbst ab, daher bremst die Fahne nur kurz.',
      'Aluminium wird im Feld magnetisiert und von den Polen angezogen; in der Mitte zwischen den Polen heben sich die Kräfte auf.',
      'Die Dämpfung beruht auf Luftreibung an der Fahne; das Magnetfeld dient nur dazu, die Bewegung zu messen.',
    ],
    why: 'Die Bremskraft beruht auf Wirbelströmen, die durch die Bewegung der Fahne im inhomogenen Feld induziert werden. Ihre Stärke wächst mit der Geschwindigkeit. Ruht die Fahne, ändert sich der Fluss durch ihre Strombahnen nicht, es werden keine Ströme induziert und es wirkt keine Kraft. Deshalb dämpft die Anordnung nur und hält nicht fest. Bei gleichbleibender Bewegung bleiben die Wirbelströme bestehen.',
    fw: 'Eine Dämpfung wandelt Bewegungsenergie in Wärme um. Zu überlegen ist, welche Größen die Wirbelströme im Leiter bestimmen und wovon die Kraft des Magneten auf den Leiter abhängt.',
  }),
  mc({
    key: 'wirbel-mc-detektor',
    q: 'Ein Metalldetektor sendet mit einer Spule ein magnetisches Wechselfeld aus. Nähert man sich einer vergrabenen Metallmünze, verändert sich das Signal der Spule. Wie entsteht dieser Effekt?',
    right: 'Im Metall induziert das Wechselfeld Wirbelströme, deren Gegenfeld auf die Spule zurückwirkt.',
    wrong: [
      'Das Metall wird vom Wechselfeld magnetisiert und zieht die Spule an wie ein Dauermagnet, das ändert das Signal.',
      'Die Münze reflektiert das Wechselfeld wie ein Spiegel, ohne dass in ihr Ströme fließen oder Wärme entsteht.',
      'Das Metall erwärmt sich stark, dadurch wird der Spulendraht heißer und sein ohmscher Widerstand größer.',
    ],
    why: 'Das Wechselfeld der Sendespule induziert im Metall Wirbelströme. Nach der Lenzschen Regel erzeugen sie ein Gegenfeld, das auf die Spule zurückwirkt und deren Induktivität und Verluste verändert. Das lässt sich elektronisch auswerten, auch bei unmagnetischen Metallen wie Kupfer.',
    fw: 'Ein zeitlich veränderliches Magnetfeld wirkt auf jeden Leiter in seiner Nähe. Welche Rückwirkung das auf die felderzeugende Spule hat, lässt sich mit der Lenzschen Regel überlegen.',
  }),
  mc({
    key: 'wirbel-mc-energie',
    q: 'Ein Aluminiumblock wird mit konstanter Geschwindigkeit durch den Spalt eines starken Magneten gezogen und erwärmt sich dabei. Woher stammt die Wärmeenergie?',
    right: 'Aus der Arbeit, die man gegen die bremsende Kraft der Wirbelströme verrichtet.',
    wrong: [
      'Aus dem Magnetfeld, das dabei schwächer wird und Energie abgibt.',
      'Aus der Reibung zwischen Block und Polschuhen, die sich dabei erwärmen.',
      'Aus der Wärme der Umgebung, die der Block dabei aufnimmt und im Inneren speichert.',
    ],
    why: 'Die Wirbelströme erzeugen eine Kraft, die der Bewegung entgegenwirkt. Die Zugkraft verrichtet Arbeit gegen diese Kraft, und die Energie wird im Widerstand des Blocks in Wärme umgesetzt. Ein Dauermagnet verliert dabei keine Energie.',
    fw: 'Der Energiesatz verlangt für jede Wärmeentwicklung eine Energiequelle. Zu prüfen ist, welche Energieform vor und nach dem Vorgang vorliegt und wer Arbeit verrichtet.',
  }),
  mc({
    key: 'wirbel-mc-gleichfeld',
    q: 'Ein Kupferblock bewegt sich mit konstanter Geschwindigkeit durch ein zeitlich konstantes, homogenes Magnetfeld, das den ganzen Block und seine Umgebung durchsetzt. Was gilt für Wirbelströme im Block?',
    right: 'Es fließen keine Wirbelströme, denn der Fluss durch jede geschlossene Bahn im Block bleibt konstant.',
    wrong: [
      'Es fließen Wirbelströme, die den Block abbremsen, denn er bewegt sich durch ein Magnetfeld hindurch.',
      'Es fließen Wirbelströme nur an der Vorderseite des Blocks, die zuerst auf die Feldlinien trifft und sie schneidet.',
      'Es fließen kleine Wirbelströme, die den Block durch Joulesche Wärme dauerhaft und merklich erhitzen.',
    ],
    why: 'Wirbelströme brauchen eine Flussänderung durch geschlossene Bahnen im Leiter. Verschiebt man den Block in einem homogenen, zeitlich konstanten Feld, bleibt der Fluss durch jede Bahn gleich. Die Lorentzkraft verschiebt zwar kurz Ladungen, es baut sich aber ein elektrisches Feld auf, das sie ausgleicht, und ein dauernder Strom fließt nicht. Bremsende Wirbelströme gibt es erst, wenn das Feld inhomogen ist oder der Block ein Feldgebiet betritt oder verlässt.',
    fw: 'Das Induktionsgesetz knüpft jede Induktionswirkung an eine Änderung des Flusses. Zu prüfen ist, durch welche geschlossenen Bahnen im Block sich der Fluss in dieser Anordnung ändert.',
  }),
  val({
    key: 'wirbel-val-scheibenbremse',
    q: 'Eine Aluminiumscheibe auf einem Motorprüfstand wird nur durch eine Wirbelstrombremse gebremst. Das bremsende Drehmoment beträgt M = c·ω mit c = 0,0040 N·m·s. Die Scheibe dreht sich mit 600 Umdrehungen pro Minute. Welche Wärmeleistung entsteht dabei in der Scheibe? Gib sie in W an.',
    value: 15.8,
    unit: 'W',
    eps: 0.24,
    why: 'Die Winkelgeschwindigkeit ist ω = 2π · 600/60 s⁻¹ ≈ 62,83 s⁻¹. Das Drehmoment ist M = c·ω ≈ 0,251 N·m. Die Leistung einer Drehbewegung ist P = M·ω = c·ω² = 0,0040 N·m·s · (62,83 s⁻¹)² ≈ 15,8 W; sie wird vollständig in Wärme umgesetzt.',
    fw: 'Bei einer Drehbewegung ist die mechanische Leistung das Produkt aus Drehmoment und Winkelgeschwindigkeit. Die Winkelgeschwindigkeit folgt aus der Drehzahl über ω = 2π·f.',
  }),
  ms({
    key: 'wirbel-ms-induktionsherd',
    q: 'Welche Aussagen zur physikalischen Funktionsweise eines Induktionskochfeldes sind richtig?',
    right: [
      'Die Spule unter der Platte erzeugt ein magnetisches Wechselfeld, das im Topfboden Spannungen induziert.',
      'Die Wärme entsteht als Joulesche Wärme im Topfboden, nicht in der Platte.',
      'Bei höherer Frequenz ist die induzierte Spannung größer, weil sich der Fluss schneller ändert.',
    ],
    wrong: [
      'Ein Gleichstrom in der Spule würde den Topfboden ebenso stark erwärmen.',
      'Die Wärme entsteht in der Spule und wird durch Strahlung auf den Topf übertragen.',
      'Die Wirbelströme fließen nur, wenn der Topf magnetisch ist; unmagnetische Metalle bleiben vollkommen unbeeinflusst.',
    ],
    why: 'Nur ein magnetisches Wechselfeld erzeugt wegen der Flussänderung eine Induktionsspannung; bei Gleichstrom ist der Fluss zeitlich konstant. Die Wärme entsteht dort, wo die Wirbelströme fließen, also im leitenden Topfboden. Auch in unmagnetischen Metallen werden Wirbelströme induziert.',
    fw: 'Der Induktionsherd besteht aus einer Spule unter der Glaskeramikplatte, der Topfboden dient als Leiter. Die Heizleistung eines Wirbelstroms folgt aus der induzierten Spannung und dem Widerstand der Strombahn.',
  }),
  ms({
    key: 'wirbel-ms-bleche',
    q: 'Welche Aussagen zu Wirbelströmen und zu Blechpaketen in Eisenkernen sind richtig?',
    right: [
      'Die Bleche liegen parallel zu den Feldlinien: Der Fluss bleibt im Blech, die Wirbelstrombahnen werden unterbrochen.',
      'Ein geschlitzter Metallblock wird beim Bewegen im Feld schwächer gebremst, weil die Strombahnen unterbrochen sind.',
      'Siliziumzusatz erhöht den spezifischen Widerstand des Kernblechs und verringert die Wirbelstromverluste.',
    ],
    wrong: [
      'Die Isolierschicht zwischen den Blechen verringert den magnetischen Fluss im Kern stark, deshalb ist sie sehr dünn.',
      'Ein massiver Kern hat kleinere Verluste als ein Blechpaket, weil die Wirbelströme dort ungestört fließen können.',
      'Die Wirbelstromverluste sinken mit steigender Frequenz des Wechselfeldes, weil sich die Spannung ausgleicht.',
    ],
    why: 'Im Blechpaket werden die Strombahnen durch Isolierschichten unterbrochen, der magnetische Fluss wird davon kaum beeinflusst. Auch ein Schlitz im Block unterbricht die Strombahnen und verkleinert die Bremskraft. Ein höherer spezifischer Widerstand verringert die Stromstärke bei gleicher Spannung. Mit der Frequenz wachsen induzierte Spannung und Verluste. Ein massiver Kern hat die größten Wirbelstromverluste.',
    fw: 'Wirbelströme sind unerwünscht, wenn sie nur Wärme erzeugen, etwa im Kern eines Transformators. Wie groß sie werden, hängt vom Material und von der Bauform des Kerns ab.',
  }),
  pm({
    key: 'wirbel-pm-massnahmen',
    q: 'Ordne jeder Aufgabe die passende technische Maßnahme zu.',
    pairs: [
      ['Wirbelstromverluste im Transformatorkern klein halten', 'Kern aus dünnen, gegeneinander isolierten Blechen'],
      ['Spulenkern bei Frequenzen im Kilohertzbereich', 'Ferrit, ein Material mit sehr hohem spezifischem Widerstand'],
      ['Wirbelstromstärke bei gleicher induzierter Spannung verringern', 'Legierung mit höherem spezifischem Widerstand (z. B. Siliziumeisen)'],
      ['Bremswirkung einer Wirbelstrombremse erhöhen', 'Stärkeres Magnetfeld und gut leitende, massive Scheibe'],
    ],
    why: 'Durch Blechung werden die Strombahnen unterbrochen. Bei hohen Frequenzen werden die Verluste so groß, dass man Ferrite einsetzt, die kaum leiten. Ein höherer spezifischer Widerstand verringert den Wirbelstrom bei gleicher induzierter Spannung. Bei der Bremse will man dagegen große Wirbelströme: starkes Feld und gute Leitfähigkeit.',
    fw: 'Je nach Anwendung sind Wirbelströme unerwünscht (Verluste) oder gewollt (Bremsen, Heizen). Entsprechend wählt man Material und Bauform so, dass die Wirbelströme klein oder groß werden.',
  }),
  srt({
    key: 'wirbel-sort-induktionsherd',
    q: 'Ein Topf steht auf einem eingeschalteten Induktionskochfeld. Ordne die Vorgänge in der richtigen Reihenfolge, beginne mit der Ursache.',
    inOrder: [
      'Ein Wechselstrom in der Flachspule erzeugt ein zeitlich veränderliches Magnetfeld.',
      'Das Feld durchsetzt den leitenden Topfboden, der Fluss durch den Boden ändert sich.',
      'Im Topfboden wird eine Spannung induziert.',
      'Es fließen in sich geschlossene Wirbelströme.',
      'Joulesche Wärme erhitzt den Topfboden.',
    ],
    why: 'Die Ursache ist das Wechselfeld der Spule. Der sich ändernde Fluss im Topfboden induziert eine Spannung, die in der geschlossenen Leiterfläche Wirbelströme treibt. Deren Joulesche Wärme erhitzt den Boden und damit das Kochgut.',
    fw: 'Die Heizwirkung des Induktionsherds beruht auf mehreren aufeinanderfolgenden Vorgängen. Man fragt jeweils, was gegeben sein muss, damit der nächste Schritt möglich ist.',
  }),
  ce({
    key: 'wirbel-ce-verlust',
    q: 'Die Wirbelstromverlustleistung P in einem Kernblech ist proportional zu f²·B̂²·d²/ρ (Frequenz f, Amplitude B̂ der Flussdichte, Blechdicke d, spezifischer Widerstand ρ). Ordne jeder Änderung die Folge für P zu (alle anderen Größen bleiben gleich).',
    pairs: [
      ['Die Frequenz wird verdoppelt.', 'Die Verlustleistung wird viermal so groß.'],
      ['Die Blechdicke wird halbiert.', 'Die Verlustleistung sinkt auf ein Viertel.'],
      ['Die Amplitude der Flussdichte wird verdreifacht.', 'Die Verlustleistung wird neunmal so groß.'],
      ['Der spezifische Widerstand wird verdoppelt.', 'Die Verlustleistung halbiert sich.'],
    ],
    why: 'Frequenz, Flussdichte-Amplitude und Blechdicke gehen quadratisch ein, der Widerstand im Nenner: Verdoppeltes f ergibt 2² = 4, halbes d ergibt (1/2)² = 1/4, dreifaches B̂ ergibt 3² = 9, doppeltes ρ ergibt 1/2.',
    fw: 'Die Verlustleistung hängt von mehreren Größen in unterschiedlicher Potenz ab. Ändert man eine davon, multipliziert man die Verlustleistung mit dem entsprechenden Faktor.',
    leftTitle: 'Änderung',
    rightTitle: 'Folge',
  }),
)

// ─── ph-j11lk-lb10-generator: U(t) = n·B·A·ω·sin(ωt), Effektivwert, Leistung ────────

const generator: Topic['generate'] = mixedVariants(
  val({
    key: 'gen-val-scheitel',
    q: 'Eine rechteckige Generatorspule mit 350 Windungen (12 cm × 8,0 cm) rotiert in einem homogenen Magnetfeld der Flussdichte 0,25 T mit 1500 Umdrehungen pro Minute um eine Achse senkrecht zu den Feldlinien. Wie groß ist der Scheitelwert der induzierten Spannung? Gib ihn in V an.',
    value: 132,
    unit: 'V',
    eps: 2,
    why: 'Die Frequenz ist f = 1500/60 s = 25 Hz, die Winkelgeschwindigkeit ω = 2π·f ≈ 157,1 s⁻¹. Mit A = 0,12 m · 0,080 m = 9,6·10⁻³ m² folgt U₀ = n·B·A·ω = 350 · 0,25 T · 9,6·10⁻³ m² · 157,1 s⁻¹ ≈ 132 V.',
    fw: 'Rotiert eine Spule mit n Windungen gleichmäßig mit der Winkelgeschwindigkeit ω, so ist U(t) = n·B·A·ω·sin(ω·t), der Scheitelwert also U₀ = n·B·A·ω. Die Winkelgeschwindigkeit ergibt sich aus der Drehzahl über ω = 2π·f.',
  }),
  val({
    key: 'gen-val-drehzahl',
    q: 'Ein Handgenerator hat eine Spule mit 500 Windungen und der Fläche 40 cm²; das Magnetfeld hat die Flussdichte 60 mT. Die Spule soll eine sinusförmige Wechselspannung mit dem Effektivwert 4,0 V liefern. Mit wie vielen Umdrehungen pro Minute muss sie gedreht werden?',
    value: 450,
    unit: 'min⁻¹',
    eps: 7,
    why: 'Der Scheitelwert ist U₀ = √2 · 4,0 V ≈ 5,66 V. Aus U₀ = n·B·A·ω folgt ω = U₀/(n·B·A) = 5,66 V / (500 · 0,060 T · 4,0·10⁻³ m²) ≈ 47,1 s⁻¹. Die Drehfrequenz ist f = ω/2π ≈ 7,50 s⁻¹, also 7,50 · 60 ≈ 450 Umdrehungen pro Minute.',
    fw: 'Zwischen Effektivwert und Scheitelwert einer sinusförmigen Spannung besteht der Zusammenhang U_eff = U₀/√2. Aus dem Scheitelwert erhält man über U₀ = n·B·A·ω die erforderliche Winkelgeschwindigkeit.',
  }),
  val({
    key: 'gen-val-zeitpunkt',
    q: 'Ein Generator liefert die Spannung U(t) = 340 V · sin(2π · 50 Hz · t); die Spule steht bei t = 0 in der Neutralstellung (Ebene senkrecht zu den Feldlinien). Zu welchem Zeitpunkt nach t = 0 erreicht die Spannung erstmals 170 V? Gib die Zeit in ms an.',
    value: 1.67,
    unit: 'ms',
    eps: 0.03,
    why: 'Gesucht ist sin(ω·t) = 170 V / 340 V = 0,5, also ω·t = 30° = π/6. Mit der Periodendauer T = 20 ms ist t = T · 30°/360° = T/12 ≈ 1,67 ms. Danach steigt die Spannung bis zum Scheitelwert bei t = 5 ms weiter an.',
    fw: 'Bei sinusförmiger Spannung gehört zu jedem Momentanwert ein Phasenwinkel ω·t. Aus dem Winkel erhält man die Zeit über den Bruchteil der Periodendauer T = 1/f.',
  }),
  val({
    key: 'gen-val-leistung',
    q: 'Ein Generator mit sinusförmiger Spannung vom Scheitelwert 48 V ist an einen ohmschen Widerstand von 12 Ω angeschlossen. Wie groß ist die mittlere Leistung am Widerstand? Gib sie in W an.',
    value: 96,
    unit: 'W',
    eps: 1.5,
    why: 'Die Momentanleistung P(t) = U(t)²/R = (U₀²/R)·sin²(ω·t) schwankt zwischen 0 und U₀²/R = 192 W. Der Mittelwert von sin² ist ½, daher gilt P = U₀²/(2·R) = (48 V)²/(2 · 12 Ω) = 96 W. Gleichwertig ist U_eff ≈ 33,9 V und P = U_eff²/R.',
    fw: 'Die Leistung an einem ohmschen Widerstand ist P(t) = U(t)²/R und ändert sich mit der doppelten Frequenz der Spannung. Der zeitliche Mittelwert von sin²(ω·t) beträgt ½.',
  }),
  click({
    key: 'gen-click-u-t',
    q: 'Eine Generatorspule rotiert gleichmäßig mit der Periodendauer 36 ms. Zur Zeit t = 0 steht ihre Ebene senkrecht zu den Feldlinien. Der Scheitelwert der Spannung beträgt 40 V. Trage die Punkte des U(t)-Diagramms für t = 3 ms, 9 ms, 18 ms, 21 ms und 27 ms ein. Waagerechte Achse x: Zeit t in ms, senkrechte Achse y: Spannung U in 4 V (y = 5 bedeutet 20 V).',
    points: [
      { x: 3, y: 5 },
      { x: 9, y: 10 },
      { x: 18, y: 0 },
      { x: 21, y: -5 },
      { x: 27, y: -10 },
    ],
    xRange: [0, 36],
    yRange: [-12, 12],
    solution: 'Punkte (3 | 5), (9 | 10), (18 | 0), (21 | −5) und (27 | −10)',
    why: 'Der Drehwinkel wächst um 10° je ms. In der Anfangslage ist der Fluss maximal und U = 0, es gilt U(t) = U₀·sin(ω·t). Bei 3 ms (30°) ist U = 20 V (y = 5), bei 9 ms (90°) 40 V (y = 10), bei 18 ms (180°) null, bei 21 ms (210°) −20 V (y = −5) und bei 27 ms (270°) −40 V (y = −10).',
    fw: 'Beginnt die Spule in der Neutralstellung, folgt die Spannung der Sinusfunktion des Drehwinkels. Der Drehwinkel ergibt sich aus der Zeit und der Periodendauer.',
    instruction: 'Tippe nacheinander die fünf gesuchten Punkte im Koordinatensystem an:',
  }),
  meter({
    key: 'gen-meter-effektiv',
    q: 'Ein Generator liefert eine sinusförmige Wechselspannung mit dem Scheitelwert 17 V. Das angeschlossene Wechselspannungs-Messgerät zeigt Effektivwerte an. Stelle das Messgerät auf die Anzeige ein, die zu erwarten ist.',
    mode: 'set',
    min: 0,
    max: 20,
    majorStep: 5,
    minorStep: 0.5,
    unit: 'V',
    value: 12,
    range: 'Messbereich 0 … 20 V',
    solution: '12 V',
    why: 'Der Effektivwert einer sinusförmigen Spannung ist U_eff = U₀/√2 = 17 V / 1,414 ≈ 12,0 V. Zwischen den Zahlenmarken liegen je zehn Abschnitte zu 0,5 V: Man stellt den Zeiger zwei Abschnitte hinter der Marke 10 V ein, also bei etwa 12 V.',
    fw: 'Wechselspannungs-Messgeräte zeigen üblicherweise den Effektivwert an, also den Wert der Gleichspannung mit gleicher Heizwirkung. Zwischen Effektiv- und Scheitelwert besteht bei sinusförmiger Spannung ein fester Faktor.',
  }),
  mc({
    key: 'gen-mc-lage-maximum',
    q: 'Eine Spule rotiert im homogenen Magnetfeld. In welcher Lage ist der Betrag der induzierten Spannung am größten, und wie groß ist der Fluss durch die Spule in diesem Augenblick?',
    right: 'Die Spulenebene liegt parallel zu den Feldlinien; der Fluss ist null, ändert sich aber am schnellsten.',
    wrong: [
      'Die Spulenebene steht senkrecht zu den Feldlinien; der Fluss ist am größten, daher auch die Spannung.',
      'Die Spulenebene liegt parallel zu den Feldlinien; der Fluss ist am größten, die Spannung dort ebenfalls.',
      'Die Spulenebene steht senkrecht zu den Feldlinien; der Fluss ist null, die Spannung am größten.',
    ],
    why: 'Die Spannung ist proportional zur Änderungsrate dΦ/dt. Liegt die Spulenebene parallel zu den Feldlinien, ist Φ = B·A·cos 90° = 0, die Kosinuskurve verläuft dort aber am steilsten. In der Neutralstellung ist der Fluss maximal, die Kurve waagerecht und die Spannung null.',
    fw: 'Die Induktionsspannung eines Generators folgt aus U = −n·dΦ/dt. Man vergleicht für beide Lagen der Spule den Wert des Flusses mit dem Verlauf der Φ(t)-Kurve in diesem Augenblick.',
  }),
  mc({
    key: 'gen-mc-drehachse',
    q: 'Eine starre Generatorspule dreht sich in einem homogenen Magnetfeld. Bei welcher Lage der Drehachse entsteht keine Wechselspannung?',
    right: 'Wenn die Drehachse parallel zu den Feldlinien liegt, denn dann bleibt der Winkel zur Flächennormalen konstant.',
    wrong: [
      'Wenn die Drehachse senkrecht zu den Feldlinien liegt, denn dann heben sich die Spannungen beider Spulenseiten auf.',
      'Wenn die Drehachse durch die Spulenmitte verläuft, denn dann haben die Spulenseiten keine Geschwindigkeit.',
      'Wenn die Spule sehr schnell rotiert, denn dann mittelt sich die induzierte Spannung zu null.',
    ],
    why: 'Bei einer Drehachse parallel zu den Feldlinien ändern sich weder Fläche noch Winkel zwischen Flächennormale und Feld. Der Fluss bleibt konstant, es wird nichts induziert. Eine Drehachse senkrecht zu den Feldlinien ist gerade der Fall des Wechselspannungsgenerators.',
    fw: 'Eine Spannung wird nur induziert, wenn sich der Fluss durch die Spule ändert. Bei einer Drehung kommt es darauf an, ob sich dabei der Winkel zwischen Flächennormale und Feldlinien ändert.',
  }),
  ms({
    key: 'gen-ms-kommutator',
    q: 'Bei einem Generator mit Kommutator (Polwender) werden die Anschlüsse der Spule bei jedem Nulldurchgang der induzierten Spannung vertauscht. Welche Aussagen sind richtig?',
    right: [
      'Die abgegebene Spannung hat immer dasselbe Vorzeichen und pulsiert zwischen null und dem Scheitelwert.',
      'Der zeitliche Mittelwert der abgegebenen Spannung ist größer als null, aber kleiner als der Scheitelwert.',
      'In der Spule selbst wird weiterhin eine Wechselspannung induziert.',
    ],
    wrong: [
      'Die abgegebene Spannung ist konstant und genau gleich dem Scheitelwert der Spule.',
      'Der Kommutator verdoppelt den Scheitelwert der abgegebenen Spannung gegenüber der Spule.',
      'In der Spule wird keine Spannung mehr induziert, weil sich der Fluss nicht mehr ändert.',
    ],
    why: 'Die Spule rotiert weiter und induziert eine sinusförmige Wechselspannung. Der Kommutator kehrt bei jedem Nulldurchgang die Polung um, sodass außen ein Verlauf wie |U₀·sin(ω·t)| entsteht: pulsierende Gleichspannung mit einem Mittelwert zwischen null und U₀. Der Scheitelwert ändert sich nicht.',
    fw: 'Der Kommutator ändert nicht die Induktion in der Spule, sondern nur die Zuordnung der Spulenenden zu den äußeren Anschlüssen. Das wirkt sich auf Vorzeichen und Mittelwert der abgegebenen Spannung aus.',
  }),
  ms({
    key: 'gen-ms-kurven',
    q: 'Der Fluss Φ(t) durch eine Windung und die Spannung U(t) einer gleichmäßig rotierenden Generatorspule werden im selben Diagramm dargestellt. Nun wird die Drehzahl verdoppelt, alle anderen Größen bleiben gleich. Welche Aussagen sind richtig?',
    right: [
      'Die Periodendauer von Fluss und Spannung halbiert sich.',
      'Der Scheitelwert der Spannung verdoppelt sich, weil er proportional zu ω ist.',
      'Der Scheitelwert des Flusses bleibt unverändert, denn er hängt nur von B und A ab.',
    ],
    wrong: [
      'Der Scheitelwert des Flusses verdoppelt sich ebenfalls, weil die Spule sich doppelt so oft dreht.',
      'Der Scheitelwert der Spannung vervierfacht sich, weil ω und die Frequenz sich verdoppeln.',
      'Die Periodendauer beider Kurven bleibt gleich, nur der Scheitelwert der Spannung wächst.',
    ],
    why: 'Mit doppelter Drehzahl ist ω doppelt so groß, die Periodendauer T = 2π/ω halbiert sich. Der Fluss durch eine Windung hat den Scheitelwert B·A, unabhängig von der Drehzahl. Die Spannung U(t) = −n·dΦ/dt hat den Scheitelwert n·B·A·ω; der Faktor ω entsteht beim Ableiten, die Frequenz geht nicht zusätzlich ein. Er verdoppelt sich, vervierfacht sich also nicht.',
    fw: 'Der Fluss durch die Spule folgt Φ(t) = Φ_max·cos(ω·t), die Spannung ergibt sich aus der Ableitung nach der Zeit. Für jede Aussage prüft man, in welche der beiden Kurven die Drehzahl eingeht.',
  }),
  ce({
    key: 'gen-ce-leistung',
    q: 'Ein Generator mit rotierender Spule speist einen festen ohmschen Widerstand (ideale Spannungsquelle ohne Innenwiderstand). Ordne jeder Änderung die Folge für die mittlere Leistung am Widerstand zu (alle anderen Größen bleiben gleich).',
    pairs: [
      ['Die Drehzahl wird verdoppelt.', 'Die Leistung wird viermal so groß.'],
      ['Die Windungszahl wird verdreifacht.', 'Die Leistung wird neunmal so groß.'],
      ['Die Spulenfläche wird halbiert.', 'Die Leistung sinkt auf ein Viertel.'],
      ['Der Widerstand wird verdoppelt.', 'Die Leistung halbiert sich.'],
    ],
    why: 'Der Scheitelwert U₀ = n·B·A·ω wächst mit n, A und der Drehzahl, die Leistung P = U₀²/(2·R) mit dem Quadrat von U₀. Verdoppeltes ω ergibt 4, verdreifachtes n ergibt 9, halbes A ergibt 1/4. Der Widerstand steht im Nenner, die Spannung bleibt gleich.',
    fw: 'Die mittlere Leistung am festen Widerstand ist proportional zum Quadrat des Scheitelwerts der Spannung. Wie sich der Scheitelwert ändert, folgt aus U₀ = n·B·A·ω.',
    leftTitle: 'Änderung',
    rightTitle: 'Folge',
  }),
  srt({
    key: 'gen-sort-herleitung',
    q: 'Eine Spule mit n Windungen und der Fläche A rotiert mit der Winkelgeschwindigkeit ω in einem homogenen Feld B. Zur Zeit t = 0 steht die Flächennormale parallel zu den Feldlinien. Ordne die Schritte der Herleitung von U(t) in der richtigen Reihenfolge.',
    inOrder: [
      'Der Winkel zwischen Flächennormale und Feld wächst gleichmäßig: α(t) = ω·t.',
      'Damit gilt für den Fluss durch eine Windung Φ(t) = B·A·cos(ω·t).',
      'Man setzt Φ(t) in das Induktionsgesetz für n Windungen U = −n·dΦ/dt ein.',
      'Das Ableiten liefert dΦ/dt = −B·A·ω·sin(ω·t).',
      'Ergebnis: U(t) = n·B·A·ω·sin(ω·t) mit dem Scheitelwert U₀ = n·B·A·ω.',
    ],
    why: 'Die Herleitung geht vom Drehwinkel über den Fluss, das Einsetzen in das Induktionsgesetz und die Ableitung zur Spannung. Die Ableitung der Kosinusfunktion liefert den Faktor ω und die Sinusfunktion; das Minuszeichen des Induktionsgesetzes hebt das Minuszeichen der Ableitung auf.',
    fw: 'Die Spannung eines Generators folgt aus dem Induktionsgesetz, wenn man den Fluss als Funktion der Zeit kennt. Bei gleichmäßiger Drehung wächst der Winkel linear mit der Zeit.',
  }),
  pm({
    key: 'gen-pm-groessen',
    q: 'Ordne jeder Größe beim Generator ihren Ausdruck zu (n_rot: Drehzahl in Umdrehungen pro Sekunde).',
    pairs: [
      ['Scheitelspannung bei Rotation', 'U₀ = n·B·A·ω'],
      ['Frequenz der Wechselspannung', 'f = n_rot'],
      ['Effektivwert der sinusförmigen Spannung', 'U_eff = U₀/√2'],
      ['Mittlere Leistung am Widerstand R', 'P = U₀²/(2·R)'],
    ],
    why: 'Die Spannung wechselt bei jeder Umdrehung einmal ihren Verlauf, daher gilt f = n_rot. Der Scheitelwert folgt aus dem Induktionsgesetz, der Effektivwert als U₀/√2. Die mittlere Leistung am Widerstand ist U_eff²/R = U₀²/(2·R).',
    fw: 'Die Größen des Wechselspannungsgenerators hängen über wenige Formeln zusammen. Jede Formel gehört zu einer eigenen Frage nach Spannung, Frequenz oder Leistung.',
  }),
)

// ─── ph-j11lk-lb10-transformator: Leerlauf, Last, Übersetzung, Verluste, Fernleitung ──

const transformator: Topic['generate'] = mixedVariants(
  val({
    key: 'trafo-val-fernleitung',
    q: 'Ein Kraftwerk überträgt die Leistung 5,0 MW über eine Leitung mit dem Gesamtwiderstand 8,0 Ω bei der Übertragungsspannung 110 kV (vereinfacht einphasig, I = P/U). Wie groß ist die Verlustleistung in der Leitung? Gib sie in kW an.',
    value: 16.5,
    unit: 'kW',
    eps: 0.25,
    why: 'Die Stromstärke ist I = P/U = 5,0·10⁶ W / 110·10³ V ≈ 45,5 A. Die Verlustleistung ist P_V = I²·R = (45,5 A)² · 8,0 Ω ≈ 1,65·10⁴ W ≈ 16,5 kW, etwa 0,33 % der übertragenen Leistung.',
    fw: 'Die Verlustleistung in einer Leitung ist P_V = I²·R_L mit der Stromstärke in der Leitung. Bei vorgegebener Leistung P = U·I hängt die Stromstärke von der Übertragungsspannung ab.',
  }),
  val({
    key: 'trafo-val-last',
    q: 'Ein Transformator (Wirkungsgrad 92 %) liegt primär an 230 V und speist sekundär einen Verbraucher mit dem Widerstand 6,0 Ω bei der Sekundärspannung 24 V. Welche Stromstärke fließt in der Primärspule? Gib sie in A an.',
    value: 0.454,
    unit: 'A',
    eps: 0.007,
    why: 'Die abgegebene Leistung ist P₂ = U₂²/R = (24 V)²/6,0 Ω = 96 W. Mit dem Wirkungsgrad η = P₂/P₁ nimmt der Transformator P₁ = 96 W / 0,92 ≈ 104,3 W auf. Die Primärstromstärke ist I₁ = P₁/U₁ = 104,3 W / 230 V ≈ 0,454 A.',
    fw: 'Der Wirkungsgrad ist das Verhältnis von abgegebener zu aufgenommener Leistung, η = P₂/P₁. Bei Belastung bestimmt die abgegebene Leistung zusammen mit den Verlusten die Stromaufnahme auf der Primärseite.',
  }),
  val({
    key: 'trafo-val-windungen',
    q: 'Der Eisenkern eines Transformators hat den Querschnitt 25 cm². Die Flussdichte im Kern soll sinusförmig mit dem Scheitelwert 1,2 T schwanken, die Netzfrequenz ist 50 Hz. Wie viele Windungen muss die Primärspule für die Effektivspannung 230 V haben (Leerlauf, ohmscher Widerstand der Spule vernachlässigt)?',
    value: 345,
    unit: 'Windungen',
    eps: 3,
    why: 'Im Leerlauf gleicht die induzierte Spannung die angelegte Spannung aus. Der Scheitelwert der Spannung ist U₀ = √2 · 230 V ≈ 325,3 V. Mit Φ̂ = B̂·A = 1,2 T · 2,5·10⁻³ m² = 3,0·10⁻³ Vs gilt U₀ = n·Φ̂·ω, also n = 325,3 V / (3,0·10⁻³ Vs · 314,2 s⁻¹) ≈ 345.',
    fw: 'Die an der Primärspule anliegende Spannung wird durch die im Kern induzierte Gegenspannung ausgeglichen. Deshalb legt die Netzspannung zusammen mit Kernquerschnitt, Flussdichte und Frequenz die Windungszahl fest.',
  }),
  draw({
    key: 'trafo-draw-kennlinie',
    q: 'Die Sekundärseite eines Transformators verhält sich wie eine Spannungsquelle mit der Leerlaufspannung 12,0 V und dem Innenwiderstand 0,50 Ω. Zeichne als Strecke, wie die Klemmenspannung U₂ von der Sekundärstromstärke I₂ im Bereich von 0 bis 6 A abhängt. Waagerechte Achse x: Stromstärke I₂ in A, senkrechte Achse y: Spannung U₂ in V.',
    scene: sceneOf([0, 8], [0, 14], [{ id: 'sol-1', kind: 'segment', x1: 0, y1: 12, x2: 6, y2: 9 }]),
    tools: ['select', 'segment', 'delete'],
    solution: 'Strecke von (0 | 12) nach (6 | 9)',
    why: 'Die Klemmenspannung ist U₂ = U₂₀ − R_i·I₂. Bei I₂ = 0 ist U₂ = 12,0 V, bei I₂ = 6 A beträgt der Spannungsabfall am Innenwiderstand 0,50 Ω · 6 A = 3,0 V und U₂ = 9,0 V. Die Kennlinie ist eine fallende Gerade.',
    fw: 'Ein realer Transformator zeigt unter Last einen Spannungsabfall an den ohmschen Widerständen der Wicklungen und durch Streufluss. Man beschreibt ihn auf der Sekundärseite durch eine Spannungsquelle mit Innenwiderstand.',
    instruction: 'Wähle das Werkzeug „Strecke“ und setze Anfangs- und Endpunkt der Strecke:',
  }),
  meter({
    key: 'trafo-meter-leerlauf',
    q: 'Die Primärspule eines idealen Transformators mit 900 Windungen liegt an 10 V Wechselspannung, die Sekundärspule hat 2520 Windungen und ist unbelastet. Stelle das Voltmeter so ein, dass es die Spannung an der Sekundärspule anzeigt.',
    mode: 'set',
    min: 0,
    max: 40,
    majorStep: 10,
    minorStep: 1,
    unit: 'V',
    value: 28,
    range: 'Messbereich 0 … 40 V',
    solution: '28 V',
    why: 'Im Leerlauf gilt U₂/U₁ = n₂/n₁, also U₂ = 10 V · 2520/900 = 28 V. Zwischen zwei Zahlenmarken (Abstand 10 V) liegen zehn Abschnitte zu je 1 V. Man stellt den Zeiger acht Abschnitte hinter die Marke 20 V ein, also zwei Abschnitte vor die Marke 30 V.',
    fw: 'Bei einem Transformator im Leerlauf verhalten sich die Spannungen wie die Windungszahlen. Die Sekundärspannung ergibt sich aus der Primärspannung und dem Windungsverhältnis.',
  }),
  mc({
    key: 'trafo-mc-leerlauf',
    q: 'Ein Transformator liegt primär an der Netzspannung, die Sekundärseite ist unbelastet (Leerlauf). Warum fließt in der Primärspule nur ein kleiner Strom, obwohl ihr ohmscher Widerstand klein ist?',
    right: 'Das wechselnde Kernfeld induziert in der Primärspule eine Gegenspannung, die der Netzspannung fast gleichkommt.',
    wrong: [
      'Der Eisenkern bildet für das Wechselfeld eine Sperre, die den Strom in der Primärspule auf einen kleinen Wert begrenzt.',
      'Ohne Last wird in der Sekundärspule keine Spannung induziert, deshalb fließt auch primär kaum Strom.',
      'Die Primärspule nimmt im Leerlauf nur einen Gleichstrom auf, der durch ihren ohmschen Widerstand begrenzt wird.',
    ],
    why: 'Der Wechselstrom in der Primärspule erzeugt im Kern einen wechselnden Fluss, der in derselben Spule eine Gegenspannung induziert. Sie ist fast so groß wie die Netzspannung, deshalb bleibt die resultierende Spannung am Widerstand und damit der Strom klein. Sekundär liegt dabei durchaus die Leerlaufspannung an.',
    fw: 'Eine Spule an Wechselspannung verhält sich anders als ein reiner ohmscher Widerstand: Ihr eigener Fluss ändert sich ständig. Der Leerlaufstrom magnetisiert den Kern und deckt die Eisenverluste.',
  }),
  mc({
    key: 'trafo-mc-kern',
    q: 'Welche Aufgabe hat der geschlossene Eisenkern eines Netztransformators?',
    right: 'Er bündelt den Fluss, sodass fast der gesamte Fluss beide Spulen durchsetzt und kaum Streufluss entsteht.',
    wrong: [
      'Er speichert die elektrische Energie, die dann von der Primärseite auf die Sekundärseite übertragen wird.',
      'Er verstärkt die aufgenommene Leistung der Primärspule, sodass sekundär mehr Leistung abgegeben wird.',
      'Er verbindet die beiden Spulen elektrisch, sodass der Strom der Primärspule direkt hinüberfließen kann.',
    ],
    why: 'Der Kern aus weichmagnetischem Eisen führt den Fluss in einem geschlossenen Weg durch beide Spulen. Dadurch ist die Kopplung gut und der Streufluss klein. Elektrisch sind die Spulen voneinander getrennt, und die Leistung wird nicht verstärkt.',
    fw: 'Ein Eisenkern hat eine hohe Permeabilität. Wie sich das auf den Verlauf der Feldlinien auswirkt, bestimmt die Kopplung zwischen den beiden Spulen.',
  }),
  ms({
    key: 'trafo-ms-versuche',
    q: 'Bei einem Transformator führt man zwei Versuche durch: Im Leerlaufversuch ist die Sekundärseite offen und die Primärseite liegt an der Nennspannung. Im Kurzschlussversuch ist die Sekundärseite kurzgeschlossen, die Primärspannung wird so weit verringert, dass der Nennstrom fließt. Welche Aussagen sind richtig?',
    right: [
      'Im Leerlaufversuch entspricht die aufgenommene Leistung etwa den Eisenverlusten.',
      'Im Kurzschlussversuch entspricht die aufgenommene Leistung etwa den Verlusten in den Wicklungen.',
      'Die im Kurzschlussversuch gemessenen Wicklungsverluste gelten auch im Nennbetrieb, weil dort derselbe Strom fließt.',
    ],
    wrong: [
      'Im Leerlaufversuch geht die gesamte aufgenommene Leistung in den Verbraucher auf der Sekundärseite.',
      'Im Kurzschlussversuch würde mit der Nennspannung auf der Primärseite nur ein kleiner Strom fließen.',
      'Die Wicklungsverluste wachsen proportional zur Stromstärke, nicht mit deren Quadrat.',
    ],
    why: 'Im Leerlauf fließt kaum Strom, die Wicklungsverluste sind vernachlässigbar, die aufgenommene Leistung deckt die Eisenverluste. Im Kurzschluss ist der Fluss im Kern wegen der kleinen Spannung gering, die Eisenverluste sind klein, die Leistung entspricht den Wicklungsverlusten. Diese wachsen mit I², nicht mit I. Weil im Kurzschlussversuch der Nennstrom fließt, gelten die gemessenen Wicklungsverluste auch im Nennbetrieb.',
    fw: 'Die Verluste eines Transformators setzen sich aus Eisenverlusten (Kern) und Wicklungsverlusten (Kupfer) zusammen. Je nach Betriebszustand überwiegt der eine oder der andere Anteil.',
  }),
  ce({
    key: 'trafo-ce-last',
    q: 'Ein Netztransformator wird an einer Wechselspannungsquelle betrieben. Ordne jeder Änderung die Folge zu (alle anderen Größen bleiben gleich, soweit nicht genannt).',
    pairs: [
      ['Der Lastwiderstand an der Sekundärseite wird bei gleicher Sekundärspannung halbiert.', 'Die abgegebene Leistung verdoppelt sich.'],
      ['Die Stromstärke in den Wicklungen verdoppelt sich.', 'Die Wicklungsverluste werden etwa viermal so groß.'],
      ['Die Frequenz der Primärspannung wird bei gleicher Spannungsamplitude verdoppelt.', 'Der Scheitelwert des Kernflusses halbiert sich.'],
      ['Die Primärwindungszahl wird bei gleicher Spannung und Frequenz halbiert.', 'Der Scheitelwert des Kernflusses verdoppelt sich.'],
    ],
    why: 'Für die abgegebene Leistung gilt P₂ = U₂²/R: Bei halbem Widerstand und gleicher Spannung verdoppelt sie sich. Die Wicklungsverluste folgen P = I²·R_W, doppelte Stromstärke bedeutet vierfache Verluste. Aus U ≈ n·Φ̂·ω folgt Φ̂ = U/(n·ω): Doppelte Frequenz halbiert den Scheitelwert des Flusses, halbe Windungszahl verdoppelt ihn. Der Kern kann dabei in die Sättigung geraten.',
    fw: 'Die Leistung und die Verluste hängen von den Stromstärken in den Wicklungen ab. Spannung, Windungszahl und Frequenz legen gemeinsam den Scheitelwert des Flusses im Kern fest.',
    leftTitle: 'Änderung',
    rightTitle: 'Folge',
  }),
  val({
    key: 'trafo-val-halblast',
    q: 'Ein Transformator gibt bei Nennbetrieb die Leistung 2,0 kW bei konstanter Sekundärspannung ab. Dabei entstehen Eisenverluste von 40 W, die nicht von der Last abhängen, und Wicklungsverluste von 60 W. Wie groß ist sein Wirkungsgrad, wenn er bei derselben Sekundärspannung nur die halbe Leistung abgibt? Gib ihn in Prozent an.',
    value: 94.8,
    unit: '%',
    eps: 0.3,
    why: 'Bei konstanter Sekundärspannung halbiert sich die Stromstärke, die Wicklungsverluste sinken wegen P = I²·R_W auf ein Viertel, also auf 15 W. Die Eisenverluste bleiben bei 40 W. Die aufgenommene Leistung ist P₁ = 1000 W + 40 W + 15 W = 1055 W. Der Wirkungsgrad beträgt η = 1000 W / 1055 W ≈ 0,948, also 94,8 %.',
    fw: 'Der Wirkungsgrad ist das Verhältnis von abgegebener zu aufgenommener Leistung. Lastabhängige und lastunabhängige Verluste muss man getrennt betrachten.',
  }),
  pm({
    key: 'trafo-pm-verluste',
    q: 'Ordne jeder Verlustursache beim Transformator die passende Gegenmaßnahme zu.',
    pairs: [
      ['Ummagnetisierungsverluste (Hysterese) im Kern', 'Weichmagnetischer Kernwerkstoff mit schmaler Hystereseschleife'],
      ['Streufluss zwischen den Spulen', 'Geschlossener Kern, Spulen ineinander oder übereinander gewickelt'],
      ['Wicklungsverluste bei großer Stromstärke', 'Dickerer Draht mit kleinerem ohmschem Widerstand'],
      ['Sättigung des Kerns bei zu großem Flusswert', 'Größerer Kernquerschnitt oder mehr Windungen'],
    ],
    why: 'Eine schmale Hystereseschleife bedeutet wenig Energieverlust je Ummagnetisierung. Ein geschlossener Kern führt den Fluss durch beide Spulen und verringert den Streufluss. Dickerer Draht verkleinert R_W und damit die Verluste I²·R_W. Weil der Scheitelwert der Flussdichte nach B̂ = U/(n·A·ω) mit größerem Querschnitt A oder größerer Windungszahl n sinkt, vermeidet man die Sättigung.',
    fw: 'Jede Verlustart hat eine eigene Ursache und lässt sich durch eine eigene Bauform oder Materialwahl verringern. Die Maßnahmen gelten nur für die jeweils genannte Ursache.',
  }),
  pm({
    key: 'trafo-pm-formeln',
    q: 'Ordne jeder Größe des Transformators ihren Ausdruck zu.',
    pairs: [
      ['Spannungsübersetzung im Leerlauf', 'U₂/U₁ = n₂/n₁'],
      ['Stromübersetzung beim idealen Transformator', 'I₂/I₁ = n₁/n₂'],
      ['Wirkungsgrad', 'η = P₂/P₁'],
      ['Verlustleistung einer Leitung mit dem Widerstand R_L', 'P_V = I²·R_L'],
    ],
    why: 'Im Leerlauf teilt sich die Spannung wie die Windungszahlen auf. Beim idealen Transformator sind Primär- und Sekundärleistung gleich, daher verhalten sich die Ströme umgekehrt wie die Windungszahlen. Der Wirkungsgrad ist das Verhältnis der Leistungen. Die Leitungsverluste wachsen mit dem Quadrat des Stroms.',
    fw: 'Zum Transformator gehören Gleichungen für Spannung, Strom, Leistung und Verluste. Jede beantwortet eine eigene Frage und gilt unter bestimmten Bedingungen.',
  }),
  ce({
    key: 'trafo-ce-fernleitung',
    q: 'Elektrische Leistung wird über eine Leitung übertragen. Ordne jeder Änderung die Folge für die Verlustleistung in der Leitung zu (alle anderen Größen bleiben gleich).',
    pairs: [
      ['Die Übertragungsspannung wird verdoppelt.', 'Die Verlustleistung sinkt auf ein Viertel.'],
      ['Die übertragene Leistung wird verdoppelt.', 'Die Verlustleistung wird viermal so groß.'],
      ['Die Leitung wird bei gleichem Querschnitt doppelt so lang.', 'Die Verlustleistung verdoppelt sich.'],
      ['Der Leitungsquerschnitt wird verdoppelt.', 'Die Verlustleistung halbiert sich.'],
    ],
    why: 'Mit I = P/U und R_L ∝ l/A gilt P_V = (P/U)²·R_L. Doppelte Spannung halbiert den Strom und viertelt P_V. Doppelte Leistung verdoppelt den Strom und vervierfacht P_V. Doppelte Länge verdoppelt R_L, doppelter Querschnitt halbiert R_L.',
    fw: 'Die Leitungsverluste hängen von Stromstärke und Leitungswiderstand ab. Der Widerstand wächst mit der Länge und sinkt mit dem Querschnitt der Leitung.',
    leftTitle: 'Änderung',
    rightTitle: 'Folge',
  }),
  srt({
    key: 'trafo-sort-netzebenen',
    q: 'Die elektrische Energie gelangt über mehrere Spannungsebenen vom Kraftwerk zum Haushalt. Ordne die Netzebenen nach der Höhe ihrer Spannung, beginne mit der niedrigsten.',
    inOrder: [
      'Haushaltssteckdose',
      'Mittelspannungsnetz (Stadt, Ortsnetzstation)',
      'Hochspannungsnetz (regional)',
      'Höchstspannungsnetz (überregional)',
    ],
    why: 'Die Haushaltsspannung beträgt 230 V, das Mittelspannungsnetz arbeitet im Bereich weniger bis 30 kV, das regionale Hochspannungsnetz bei 110 kV und das überregionale Höchstspannungsnetz bei 220 kV bzw. 380 kV. Zwischen den Ebenen liegen Umspannwerke mit Transformatoren.',
    fw: 'Für weite Strecken wird die Spannung hochtransformiert, damit die Stromstärke und die Leitungsverluste klein bleiben. Vor dem Verbraucher wird sie in mehreren Stufen wieder herabgesetzt.',
  }),
  bar({
    key: 'trafo-bar-strom',
    q: 'Ein Kraftwerk überträgt die Leistung 2,0 MW über eine Leitung (vereinfacht einphasig, I = P/U). Baue das Säulendiagramm der Stromstärke in der Leitung für die Übertragungsspannungen 10 kV, 20 kV, 50 kV und 100 kV.',
    categories: ['10 kV', '20 kV', '50 kV', '100 kV'],
    data: [200, 100, 40, 20],
    yMax: 200,
    step: 20,
    yLabel: 'Stromstärke in A',
    solution: '10 kV: 200 A; 20 kV: 100 A; 50 kV: 40 A; 100 kV: 20 A',
    why: 'Aus P = U·I folgt I = P/U: 2,0·10⁶ W / 10·10³ V = 200 A, bei 20 kV 100 A, bei 50 kV 40 A und bei 100 kV 20 A. Die Stromstärke sinkt umgekehrt proportional zur Spannung, die Verluste I²·R_L sinken sogar quadratisch.',
    fw: 'Bei vorgegebener Leistung ist die Stromstärke in der Leitung umgekehrt proportional zur Übertragungsspannung. Hohe Spannungen ermöglichen deshalb kleine Ströme.',
  }),
)

// ─── ph-j11lk-lb10-em-feld: Wirbelfeld, Verschiebungsstrom, Ausbreitung (Einblick) ───

const emFeld: Topic['generate'] = mixedVariants(
  val({
    key: 'em-val-wirbelfeld',
    q: 'In einer langen Zylinderspule (Radius 5,0 cm) nimmt die Flussdichte im Inneren gleichmäßig mit der Rate dB/dt = 0,40 T/s zu; das Feld ist über den Querschnitt homogen und außerhalb der Spule null. Das dabei entstehende elektrische Feld bildet konzentrische Kreise um die Spulenachse. Wie groß ist seine Feldstärke im Abstand 3,0 cm von der Achse (innerhalb der Spule)? Gib sie in mV/m an.',
    value: 6,
    unit: 'mV/m',
    eps: 0.09,
    why: 'Entlang eines Kreises vom Radius r ist die Ringspannung E·2π·r = dΦ/dt = π·r²·dB/dt. Daraus folgt E = (r/2)·dB/dt = 0,015 m · 0,40 T/s = 6,0·10⁻³ V/m = 6,0 mV/m. Das Feld ist ein Wirbelfeld: Seine Feldlinien sind geschlossene Kreise.',
    fw: 'Ein zeitlich veränderliches Magnetfeld ist von einem elektrischen Wirbelfeld umgeben. Die Ringspannung längs einer geschlossenen Feldlinie ist gleich der Flussänderung dΦ/dt durch die umschlossene Fläche.',
  }),
  draw({
    key: 'em-draw-e-t',
    q: 'Die Flussdichte in einer langen Zylinderspule (Radius 6,0 cm) wächst von t = 0 bis 3,0 s gleichmäßig von 0 auf 0,30 T, bleibt bis 6,0 s konstant und sinkt bis 8,0 s gleichmäßig auf 0. Zeichne als drei waagerechte Strecken den Betrag der Feldstärke des induzierten elektrischen Wirbelfeldes im Abstand 4,0 cm von der Achse (innerhalb der Spule). Waagerechte Achse x: Zeit t in s, senkrechte Achse y: Feldstärke E in mV/m.',
    scene: sceneOf([0, 9], [0, 5], [
      { id: 'sol-1', kind: 'segment', x1: 0, y1: 2, x2: 3, y2: 2 },
      { id: 'sol-2', kind: 'segment', x1: 3, y1: 0, x2: 6, y2: 0 },
      { id: 'sol-3', kind: 'segment', x1: 6, y1: 3, x2: 8, y2: 3 },
    ]),
    tools: ['select', 'segment', 'delete'],
    solution: 'Strecken (0 | 2) → (3 | 2), (3 | 0) → (6 | 0) und (6 | 3) → (8 | 3)',
    why: 'Im Abstand r gilt |E| = (r/2)·|dB/dt| mit r/2 = 0,020 m. Von 0 bis 3 s ist dB/dt = 0,10 T/s, also E = 2,0 mV/m. Bei konstanter Flussdichte ist E = 0. Von 6 bis 8 s ist |dB/dt| = 0,15 T/s, also E = 3,0 mV/m. Das Feld existiert nur, solange sich B ändert.',
    fw: 'Das induzierte elektrische Wirbelfeld hängt von der Änderungsrate der Flussdichte und vom Abstand zur Achse ab. Die Ringspannung längs einer Feldlinie ist gleich der Flussänderung durch die umschlossene Fläche.',
    instruction: 'Wähle das Werkzeug „Strecke“ und zeichne die drei waagerechten Abschnitte:',
  }),
  val({
    key: 'em-val-verschiebung',
    q: 'Ein Plattenkondensator mit kreisförmigen Platten (Radius 5,0 cm, Luft dazwischen) wird mit der konstanten Stromstärke 2,0 mA geladen. Wie schnell wächst die elektrische Feldstärke zwischen den Platten? Gib die Änderungsrate dE/dt in GV/(m·s) an (1 GV = 10⁹ V; ε₀ = 8,85·10⁻¹² As/(Vm)).',
    value: 28.8,
    unit: 'GV/(m·s)',
    eps: 0.43,
    why: 'Die Plattenfläche ist A = π·(0,050 m)² ≈ 7,85·10⁻³ m². Aus E = Q/(ε₀·A) folgt dE/dt = I/(ε₀·A) = 2,0·10⁻³ A / (8,85·10⁻¹² As/(Vm) · 7,85·10⁻³ m²) ≈ 2,88·10¹⁰ V/(m·s) ≈ 28,8 GV/(m·s). Der Ausdruck ε₀·A·dE/dt entspricht gerade der Stromstärke I im Zuleitungsdraht.',
    fw: 'Zwischen den Platten eines Kondensators fließt kein Leitungsstrom, aber das elektrische Feld ändert sich. Maxwell fasste diese Änderung als Verschiebungsstrom I_V = ε₀·A·dE/dt zusammen.',
  }),
  val({
    key: 'em-val-lichtgeschwindigkeit',
    q: 'Die Ausbreitungsgeschwindigkeit elektromagnetischer Wellen im Vakuum folgt aus den beiden Feldkonstanten ε₀ = 8,85·10⁻¹² As/(Vm) und μ₀ = 4π·10⁻⁷ Vs/(Am). Berechne sie. Gib das Ergebnis in km/s an.',
    value: 299863,
    unit: 'km/s',
    eps: 4500,
    why: 'Es gilt c = 1/√(ε₀·μ₀) = 1/√(8,85·10⁻¹² As/(Vm) · 1,2566·10⁻⁶ Vs/(Am)) = 1/√(1,112·10⁻¹⁷ s²/m²) ≈ 2,999·10⁸ m/s ≈ 299 900 km/s. Dieser Wert stimmt mit der gemessenen Lichtgeschwindigkeit überein; daraus schloss Maxwell, dass Licht eine elektromagnetische Welle ist.',
    fw: 'Aus den Maxwell-Gleichungen folgt für elektromagnetische Wellen im Vakuum die Ausbreitungsgeschwindigkeit c = 1/√(ε₀·μ₀). Sie hängt nur von den Feldkonstanten ab und nicht von der Frequenz.',
  }),
  val({
    key: 'em-val-b-welle',
    q: 'In einer ebenen elektromagnetischen Welle im Vakuum hat das elektrische Feld die Amplitude 150 V/m. Wie groß ist die Amplitude der magnetischen Flussdichte? Verwende c = 3,00·10⁸ m/s und gib das Ergebnis in µT an.',
    value: 0.5,
    unit: 'µT',
    eps: 0.0075,
    why: 'Im Vakuum gilt E/B = c für die Amplituden. Damit ist B̂ = Ê/c = 150 V/m / (3,00·10⁸ m/s) = 5,0·10⁻⁷ T = 0,50 µT. Die magnetische Komponente ist in technischen Feldern daher sehr klein.',
    fw: 'In einer ebenen Welle im Vakuum sind elektrisches und magnetisches Feld in Phase und ihre Beträge über E = c·B verknüpft. Das Verhältnis der Amplituden ist die Lichtgeschwindigkeit.',
  }),
  nl({
    key: 'em-nl-laufzeit',
    q: 'Ein Funksignal breitet sich im Vakuum (näherungsweise auch in Luft) mit c = 3,00·10⁸ m/s aus. Wie lange braucht es für die angegebenen Strecken? Gib die Laufzeit in ms an.',
    min: 0,
    max: 12,
    step: 1,
    labelEvery: 3,
    snap: 0.5,
    items: [
      { id: 'a', label: '150 km', value: 0.5 },
      { id: 'b', label: '600 km', value: 2 },
      { id: 'c', label: '1200 km', value: 4 },
      { id: 'd', label: '3000 km', value: 10 },
    ],
    solution: '150 km: 0,5 ms, 600 km: 2 ms, 1200 km: 4 ms, 3000 km: 10 ms',
    why: 'Die Laufzeit ist t = s/c. Für 150 km: 1,5·10⁵ m / 3,00·10⁸ m/s = 0,5 ms. Die Laufzeit wächst proportional zur Strecke: 600 km sind das Vierfache (2 ms), 1200 km das Achtfache (4 ms) und 3000 km das Zwanzigfache (10 ms).',
    fw: 'Elektromagnetische Wellen legen im Vakuum in gleichen Zeiten gleiche Strecken zurück. Die Laufzeit ergibt sich aus Strecke und Ausbreitungsgeschwindigkeit.',
    instruction: 'Ziehe jede Streckenmarke an die Stelle der Zahlengeraden, die der Laufzeit in ms entspricht.',
  }),
  mc({
    key: 'em-mc-wirbelfeld',
    q: 'Welche Eigenschaft unterscheidet das durch ein zeitlich veränderliches Magnetfeld induzierte elektrische Feld vom elektrostatischen Feld ruhender Ladungen?',
    right: 'Seine Feldlinien sind in sich geschlossen, sie haben keine Ladungen als Quellen und Senken.',
    wrong: [
      'Seine Feldlinien beginnen und enden auf Ladungen, genau wie im elektrostatischen Feld.',
      'Es übt keine Kraft auf ruhende Ladungen aus, weil sich das Magnetfeld ändert.',
      'Es existiert nur innerhalb von Leitern, im Vakuum ist es stets null, weil dort keine Ladungen sind.',
    ],
    why: 'Das Wirbelfeld entsteht aus der Änderung des Magnetfeldes, nicht aus Ladungen. Seine Feldlinien umschließen die Flussänderung als geschlossene Linien. Es wirkt auch im Vakuum und auf ruhende Ladungen mit der Kraft F = q·E. Deshalb lässt sich ihm kein eindeutiges Potential zuordnen.',
    fw: 'Das elektrostatische Feld wird von ruhenden Ladungen erzeugt. Am Verlauf der Feldlinien erkennt man, ob ein Feld Quellen und Senken besitzt oder ob es in sich geschlossen verläuft.',
  }),
  mc({
    key: 'em-mc-aussen',
    q: 'Durch eine lange Zylinderspule fließt ein zeitlich zunehmender Strom; ihr Magnetfeld ist praktisch nur im Inneren vorhanden. Eine Leiterschleife umschließt die Spule von außen, ohne sie zu berühren. Was geschieht?',
    right: 'Es wird eine Spannung induziert, obwohl am Draht kein Magnetfeld herrscht; das Wirbelfeld reicht nach außen.',
    wrong: [
      'Es wird nichts induziert, denn am Ort der Schleife ist das Magnetfeld null und es gibt keinen Fluss.',
      'Es wird nur dann eine Spannung induziert, wenn die Schleife die Spule direkt berührt und leitend verbunden ist.',
      'Es entsteht nur eine Spannung durch Influenz an den Ladungen der Spule, nicht durch Induktion.',
    ],
    why: 'Maßgeblich ist der Fluss durch die von der Schleife umschlossene Fläche. Er enthält auch den Fluss im Inneren der Spule, der sich ändert. Das zugehörige elektrische Wirbelfeld hat auch außerhalb der Spule einen von null verschiedenen Wert, die Feldlinien sind konzentrische Kreise.',
    fw: 'Die Induktionsspannung in einer Schleife hängt vom Fluss durch die gesamte umschlossene Fläche ab, nicht vom Feld am Ort des Drahtes. Das elektrische Wirbelfeld umgibt jede Flussänderung.',
  }),
  mc({
    key: 'em-mc-transversal',
    q: 'Eine ebene elektromagnetische Welle breitet sich im Vakuum in x-Richtung aus, ihr elektrisches Feld schwingt in y-Richtung. Wie schwingt das magnetische Feld?',
    right: 'In z-Richtung, senkrecht zu E und zur Ausbreitungsrichtung, und in Phase mit dem elektrischen Feld.',
    wrong: [
      'In y-Richtung, also parallel zum elektrischen Feld, aber um eine Viertelperiode dagegen verschoben.',
      'In x-Richtung, also längs der Ausbreitungsrichtung, wie bei Schallwellen in Luft.',
      'In z-Richtung, aber um eine halbe Periode verschoben, sodass sich beide Felder aufheben.',
    ],
    why: 'Elektromagnetische Wellen sind Transversalwellen: E, B und die Ausbreitungsrichtung stehen paarweise senkrecht aufeinander. Im Vakuum sind E und B in Phase und erreichen ihre Höchstwerte gleichzeitig.',
    fw: 'In einer ebenen elektromagnetischen Welle sind das elektrische und das magnetische Feld räumlich und zeitlich miteinander verknüpft: Jedes sich ändernde Feld ruft das andere hervor. Schallwellen in Luft dienen als Gegenbeispiel.',
  }),
  mc({
    key: 'em-mc-verschiebung',
    q: 'Ein Kondensator wird über einen Draht mit konstantem Strom geladen. Zwischen den Platten fließen keine Ladungsträger. Was erzeugt dort trotzdem ein magnetisches Wirbelfeld?',
    right: 'Das wachsende elektrische Feld zwischen den Platten wirkt wie ein Strom, der den Kreis schließt.',
    wrong: [
      'Die Ladungsträger springen von Platte zu Platte, aber so schnell, dass man sie nicht bemerken kann.',
      'Das konstante elektrische Feld zwischen den Platten erzeugt ein Magnetfeld wie ein Dauermagnet.',
      'Es gibt dort kein Magnetfeld, denn ohne fließende Ladungen entsteht grundsätzlich kein Magnetfeld.',
    ],
    why: 'Ein zeitlich veränderliches elektrisches Feld ist von einem magnetischen Wirbelfeld umgeben, so wie ein Leitungsstrom. Maxwell fasste diesen Beitrag als Verschiebungsstrom I_V = ε₀·A·dE/dt zusammen. Ein zeitlich konstantes Feld würde kein Magnetfeld erzeugen.',
    fw: 'Magnetfelder werden von bewegten Ladungen erzeugt. Maxwell stellte fest, dass das Durchflutungsgesetz in einem Stromkreis mit Kondensator an eine Grenze stößt und ergänzt werden muss.',
  }),
  mc({
    key: 'em-mc-wirbelrichtung',
    q: 'Zwischen den Polschuhen eines Elektromagneten zeigt das homogene Magnetfeld senkrecht in die Zeichenebene hinein (Blick von vorn) und nimmt zeitlich zu. Wie verlaufen die Feldlinien des dabei induzierten elektrischen Feldes in der Zeichenebene um das Feldgebiet?',
    right: 'Als geschlossene Kreise gegen den Uhrzeigersinn, so wie ein Induktionsstrom in einer Schleife fließen würde.',
    wrong: [
      'Als geschlossene Kreise im Uhrzeigersinn, weil sie das zunehmende Magnetfeld im Rechtsschraubensinn umlaufen.',
      'Als Linien, die radial vom Zentrum des Feldgebiets nach außen laufen, wie bei einer positiven Ladung.',
      'Als Linien parallel zu den Magnetfeldlinien, senkrecht zur Zeichenebene und in dieselbe Richtung wie B.',
    ],
    why: 'Das induzierte elektrische Feld hat geschlossene Feldlinien. Der Fluss in die Zeichenebene hinein nimmt zu, nach der Lenzschen Regel würde in einer Leiterschleife ein Strom fließen, dessen Feld nach vorn zeigt, also gegen den Uhrzeigersinn. Das elektrische Wirbelfeld treibt eine positive Probeladung in diese Richtung, auch ohne dass ein Leiter vorhanden ist. Radiale oder zum Magnetfeld parallele Linien würden Quellen oder keine Zirkulation bedeuten.',
    fw: 'Das Induktionsgesetz verknüpft die Ringspannung längs einer geschlossenen Feldlinie mit der Flussänderung: U = −dΦ/dt. Das Vorzeichen legt fest, in welchem Umlaufsinn die Feldlinien verlaufen.',
  }),
  ms({
    key: 'em-ms-antenne',
    q: 'Ein gerader Metallstab dient als Empfangsantenne für eine ebene elektromagnetische Welle. Sie läuft in x-Richtung, ihr elektrisches Feld schwingt in y-Richtung, ihr Magnetfeld in z-Richtung. Welche Aussagen zur Spannung zwischen den Stabenden sind richtig?',
    right: [
      'Liegt der Stab in y-Richtung, treibt das elektrische Feld die Elektronen längs des Stabs hin und her.',
      'Liegt der Stab in z-Richtung, hat das elektrische Feld keine Komponente längs des Stabs.',
      'Die Wechselspannung am Stab hat dieselbe Frequenz wie die Welle.',
    ],
    wrong: [
      'Liegt der Stab in x-Richtung, ist die Spannung am größten, weil die Welle längs des Stabs läuft.',
      'Liegt der Stab in z-Richtung, ist die Spannung am größten, weil dort das Magnetfeld schwingt.',
      'Die Spannung am Stab bleibt konstant, weil sich die Felder der Welle im Zeitmittel aufheben.',
    ],
    why: 'Auf die Elektronen im Stab wirkt im elektrischen Feld die Kraft F = −e·E. Es zählt nur die Komponente von E längs des Stabs: Sie ist in y-Richtung maximal und in x- und z-Richtung null. Weil E periodisch schwingt, bewegen sich die Elektronen im Takt der Welle, die Wechselspannung hat deren Frequenz. Die Ausbreitungsrichtung selbst treibt keine Elektronen längs des Stabs.',
    fw: 'Auf Elektronen in einem Leiter wirkt im elektrischen Feld die Kraft F = −e·E. Zwischen den Enden eines Stabs entsteht nur dann eine Spannung, wenn diese Kraft eine Komponente längs des Stabs hat.',
  }),
  ms({
    key: 'em-ms-wellen',
    q: 'Welche Aussagen zu elektromagnetischen Wellen sind richtig?',
    right: [
      'Sie benötigen kein Medium und breiten sich im Vakuum mit c aus.',
      'Sie transportieren Energie, die in den elektrischen und magnetischen Feldern steckt.',
      'E-Feld und B-Feld stehen senkrecht aufeinander und senkrecht zur Ausbreitungsrichtung.',
    ],
    wrong: [
      'Sie breiten sich im Vakuum langsamer aus als in Luft, weil das Vakuum keine Teilchen enthält.',
      'Im Vakuum haben Radiowellen eine andere Geschwindigkeit als sichtbares Licht, weil ihre Wellenlänge größer ist.',
      'Die Welle braucht Ladungen, die sie begleiten, sonst bricht sie nach kurzer Strecke zusammen.',
    ],
    why: 'Elektromagnetische Wellen bestehen aus sich gegenseitig tragenden Feldern und brauchen weder ein Medium noch begleitende Ladungen. Im Vakuum ist die Geschwindigkeit für alle Frequenzen gleich c, in Materie ist sie kleiner. Die Energiedichte steckt in den Feldern.',
    fw: 'Elektromagnetische Wellen sind sich selbst erhaltende Schwingungen elektrischer und magnetischer Felder. Bei jeder Aussage prüft man, ob sie ein Medium, begleitende Ladungen oder bestimmte Frequenzen voraussetzt.',
  }),
  pm({
    key: 'em-pm-gleichungen',
    q: 'Ordne jedem Gesetz der Elektrodynamik seine Aussage zu (Einblick in die Maxwell-Gleichungen).',
    pairs: [
      ['Induktionsgesetz', 'Ein zeitlich veränderliches Magnetfeld erzeugt ein elektrisches Wirbelfeld.'],
      ['Ampère-Maxwell-Gesetz', 'Ströme und zeitlich veränderliche elektrische Felder erzeugen ein magnetisches Wirbelfeld.'],
      ['Gaußsches Gesetz des elektrischen Feldes', 'Elektrische Ladungen sind die Quellen des elektrischen Feldes.'],
      ['Gaußsches Gesetz des magnetischen Feldes', 'Es gibt keine magnetischen Einzelladungen, magnetische Feldlinien sind geschlossen.'],
    ],
    why: 'Die vier Maxwell-Gleichungen beschreiben alle elektrischen und magnetischen Felder. Zwei von ihnen verknüpfen die Felder bei zeitlicher Änderung (Induktion, Verschiebungsstrom), zwei beschreiben die Quellen des E-Feldes und das Fehlen von Quellen des B-Feldes.',
    fw: 'Die Maxwell-Gleichungen fassen Elektrizität und Magnetismus in vier Aussagen zusammen. Im Schulunterricht betrachtet man sie qualitativ als Einblick.',
  }),
  ce({
    key: 'em-ce-ursache',
    q: 'Ordne jedem Vorgang das Feld zu, das dabei entsteht.',
    pairs: [
      ['Der Strom in einer Spule wächst; das Magnetfeld nimmt zu.', 'Um die Feldlinien entsteht ein elektrisches Wirbelfeld.'],
      ['Ein Kondensator wird geladen; das elektrische Feld zwischen den Platten wächst.', 'Um die Feldlinien entsteht ein magnetisches Wirbelfeld.'],
      ['Eine Ladung ruht im Raum.', 'Es gibt nur ein statisches elektrisches Feld, kein Magnetfeld.'],
      ['Ein Draht führt einen konstanten Gleichstrom.', 'Es gibt ein zeitlich konstantes Magnetfeld, kein elektrisches Wirbelfeld.'],
    ],
    why: 'Ein sich änderndes Magnetfeld induziert ein elektrisches Wirbelfeld, ein sich änderndes elektrisches Feld ist von einem magnetischen Wirbelfeld umgeben. Ruhende Ladungen erzeugen nur ein elektrisches, konstante Ströme nur ein zeitlich konstantes magnetisches Feld.',
    fw: 'Wirbelfelder entstehen nur bei zeitlicher Änderung des jeweils anderen Feldes. Ruhende Ladungen und konstante Ströme erzeugen zeitlich konstante Felder.',
    leftTitle: 'Vorgang',
    rightTitle: 'Entstehendes Feld',
  }),
  srt({
    key: 'em-sort-ausbreitung',
    q: 'Eine Ladung in einer Sendeantenne wird beschleunigt. Ordne die Schritte, wie sich daraus eine elektromagnetische Welle entwickelt, in der richtigen Reihenfolge.',
    inOrder: [
      'Die beschleunigte Ladung erzeugt ein sich änderndes elektrisches Feld.',
      'Das sich ändernde elektrische Feld ist von einem magnetischen Wirbelfeld umgeben.',
      'Das sich ändernde Magnetfeld induziert ein neues elektrisches Wirbelfeld.',
      'Dieser Wechsel von E- und B-Feld setzt sich Schritt für Schritt im Raum fort.',
      'Die Feldänderung läuft als Welle mit der Geschwindigkeit c nach außen.',
    ],
    why: 'Am Anfang steht die Beschleunigung der Ladung. Das veränderliche E-Feld erzeugt ein B-Wirbelfeld, dieses wiederum ein neues E-Wirbelfeld. Die Wiederholung dieses Vorgangs an benachbarten Raumpunkten breitet sich als Welle mit c aus.',
    fw: 'Elektromagnetische Wellen entstehen, weil sich ein sich änderndes elektrisches und ein sich änderndes magnetisches Feld gegenseitig hervorrufen. Die Wirkung läuft dabei von Ort zu Ort weiter.',
  }),
)

// ─── Szenario-Gruppen und Generatoren ──────────────────────────────────────────

/**
 * Szenario-Gruppen: Aufgaben derselben Gruppe teilen eine Content-Identität (contentIds), damit
 * höchstens eine davon in einer Runde vorkommt (Regel 0c, uniqueRound.taskContentIds). Die
 * dedupeKeys bleiben verschieden. Jedes Thema behält danach mindestens 12 unabhängige Identitäten.
 */
const SCENARIO_GROUPS: Record<string, string> = {
  // lenz: quadratische Schleife (10 cm, 0,020 Ω, 0,80 T) wird mit 0,50 m/s aus dem Feld gezogen
  [K + 'lenz-val-schleife-waerme']: 'j11lk-lb10-szenario-lenz-schleife-herausziehen',
  [K + 'lenz-click-kraft']: 'j11lk-lb10-szenario-lenz-schleife-herausziehen',
  // wirbelstrom: Verluste im Kernblech und ihre Abhängigkeit von der Dicke (P ∝ d²)
  [K + 'wirbel-val-lamellen']: 'j11lk-lb10-szenario-wirbel-blechdicke',
  [K + 'wirbel-nl-blechdicke']: 'j11lk-lb10-szenario-wirbel-blechdicke',
  // wirbelstrom: Induktionskochfeld (Heizleistung, Funktionsaussagen, Ablauf)
  [K + 'wirbel-val-induktionsherd']: 'j11lk-lb10-szenario-wirbel-induktionsherd',
  [K + 'wirbel-ms-induktionsherd']: 'j11lk-lb10-szenario-wirbel-induktionsherd',
  [K + 'wirbel-sort-induktionsherd']: 'j11lk-lb10-szenario-wirbel-induktionsherd',
  // transformator: Leistungsübertragung über die Leitung, Stromstärke und Verlust
  [K + 'trafo-val-fernleitung']: 'j11lk-lb10-szenario-trafo-fernleitung',
  [K + 'trafo-bar-strom']: 'j11lk-lb10-szenario-trafo-fernleitung',
  [K + 'trafo-ce-fernleitung']: 'j11lk-lb10-szenario-trafo-fernleitung',
  // em-feld: lange Zylinderspule mit zunehmender Flussdichte, E-Wirbelfeld innen und außen
  [K + 'em-val-wirbelfeld']: 'j11lk-lb10-szenario-em-spule-wirbelfeld',
  [K + 'em-draw-e-t']: 'j11lk-lb10-szenario-em-spule-wirbelfeld',
  [K + 'em-mc-aussen']: 'j11lk-lb10-szenario-em-spule-wirbelfeld',
  // em-feld: Plattenkondensator wird geladen, Verschiebungsstrom
  [K + 'em-val-verschiebung']: 'j11lk-lb10-szenario-em-kondensator-verschiebung',
  [K + 'em-mc-verschiebung']: 'j11lk-lb10-szenario-em-kondensator-verschiebung',
}

const withScenarioGroups =
  (gen: Topic['generate']): Topic['generate'] =>
  (rng) => {
    const task = gen(rng)
    const group = task.dedupeKey ? SCENARIO_GROUPS[task.dedupeKey] : undefined
    return group ? { ...task, contentIds: [...(task.contentIds ?? []), group] } : task
  }

export const PHYSIK_J11LK_LB10_NEU_GENERATORS: Record<string, Topic['generate']> = {
  'ph-j11lk-lb10-fluss': withScenarioGroups(fluss),
  'ph-j11lk-lb10-lenz': withScenarioGroups(lenz),
  'ph-j11lk-lb10-generator': withScenarioGroups(generator),
  'ph-j11lk-lb10-transformator': withScenarioGroups(transformator),
  'ph-j11lk-lb10-em-feld': withScenarioGroups(emFeld),
  'ph-j11lk-lb10-induktionsspannung': withScenarioGroups(induktionsspannung),
  'ph-j11lk-lb10-wirbelstrom': withScenarioGroups(wirbelstrom),
}
