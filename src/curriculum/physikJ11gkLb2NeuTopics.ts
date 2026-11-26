/**
 * Physik Gymnasium Sachsen, JGS 11 Grundkurs, Lernbereich 2: Anwendung der Kinematik und Dynamik.
 * Neu-Aufgabenbanken für bisher leere Themen (händisch formuliert; neu: true / released: false,
 * nur für Prüfer und Entwickler sichtbar).
 *
 * Diese Datei liefert Generatoren für alle IDs in PHYSIK_J11GK_LB2_NEU_TOPIC_IDS:
 *
 *   - ph-j11gk-lb2-gleichfoermig   Gleichförmige Bewegung (Überlagerung, Relativgeschwindigkeit,
 *                                  Bewegungsgleichung mit Anfangsort)
 *   - ph-j11gk-lb2-beschleunigung  Beschleunigte Bewegung (mit Anfangsgeschwindigkeit und Anfangsort)
 *   - ph-j11gk-lb2-kraft           F = m·a (mehrere Kräfte, schiefe Ebene mit Reibung, gekoppelte Körper)
 *   - ph-j11gk-lb2-diagramme       Bewegungsdiagramme (s-t, v-t, a-t ineinander überführen)
 *   - ph-j11gk-lb2-wurf            Senkrechter Wurf (Einblick: Steigzeit, Wurfhöhe, Symmetrie)
 *   - ph-j11gk-lb2-faraday         Faraday-Käfig und Dipolfeld (Elektrostatik, qualitativ)
 *
 * Handgeschriebenes Geschwister (physik11gk.ts): ph-j11gk-lb2-mechanik (Kinematik und Dynamik,
 * Standardrechnungen: a aus v₀, v, t; F = m·a mit ganzen Zahlen; freier Fall qualitativ). Diese
 * Fragen kommen hier nicht vor.
 *
 * Konventionen:
 * - Ortsfaktor g = 9,81 m/s² (= 9,81 N/kg) steht in jeder Aufgabe, die ihn braucht. Nur dort, wo ein
 *   Diagramm ganzzahlige Gitterpunkte braucht, wird die Aufgabe mit einem ausdrücklich genannten
 *   Modellwert (z. B. g = 10 m/s² oder ein Himmelskörper mit 2,0 bzw. 4,0 m/s²) gestellt.
 * - Niveau Grundkurs 11 (Formelsammlung Sek II): s = s₀ + v₀·t + ½·a·t², v = v₀ + a·t,
 *   v² = v₀² + 2·a·(s − s₀); Steigung als Änderungsrate, Fläche im v-t- bzw. a-t-Diagramm; Sinus und
 *   Kosinus mit Taschenrechner (Werte stehen in der Aufgabe). Keine Integrale, keine
 *   Differentialgleichungen.
 * - Eingabe ohne Exponenten: Ergebnisse in m, s, m/s, m/s², N, kN, km, h, nC, ° bzw. „in 10¹⁰“.
 *   Toleranzen ca. 1–2 % bei gerundeten Zwischenwerten.
 * - Fachwissen vor dem Prüfen nennt nie die Antwort (nur Formeln, Begriffe, Denkhilfen); die
 *   Erklärung nach dem Prüfen darf alles nennen.
 * - Szenario-Gruppen (SCENARIO_GROUPS, Regel 0c): Aufgaben zum selben Szenario teilen eine
 *   Content-Identität; jedes Thema behält mindestens 12 unabhängige Identitäten.
 *
 * Abgrenzung (nur gelesen, nichts geändert):
 * - K9 LB3 (physikK9Lb3NeuTopics.ts): dort Radtour, Lager hin/zurück, Echolot, Züge, Radfahrer
 *   einholen, ICE, Läufer an der Marke, Kleinwagen, Straßenbahn bremst, Rakete, Sprinter, freier Fall
 *   (Stein, Brunnen, Turmspringer), Bus bremst, Handwagen, Experimentierwagen, s-t- und v-t-Diagramme
 *   (zwei Läufer, Aufzug, Rückweg). Hier andere Szenarien und mehr Tiefe: Überlagerung senkrechter
 *   Bewegungen, Relativgeschwindigkeit, Anfangsort und Zeitversatz, Gleichungen mit v₀ und s₀,
 *   mehrstufige Fahrten, Umwandlung zwischen s-t-, v-t- und a-t-Diagramm.
 * - K10 LB1n (physikK10Lb1nNeuTopics.ts): dort Newton-Überblick, Aufzug 600 kg, Motorboot, Schrank,
 *   Kiste 50 kg, Fass, Gepäckwagen, Holzklotz, Kasten 30°, Bremsweg, Kräfteparallelogramm. Hier
 *   gekoppelte Körper (Faden, Rolle, Anhänger), schiefe Ebene MIT Gleitreibung und Haftreibung
 *   (F_N = m·g·cos α), mehrere Kräfte gleichzeitig.
 * - ph-j11gk-lb2-faraday steht in der Gliederung im Lernbereich Kinematik/Dynamik, gehört fachlich
 *   aber zur Elektrostatik. Gliederung nicht geändert; die Aufgaben behandeln Influenz, Abschirmung
 *   und Dipolfeld qualitativ. Feldstärke-Rechnungen und Bahnen geladener Teilchen gehören in
 *   11 LB4; der Faradaysche Käfig bei Funkwellen (Auto, Aufzug, Mikrowellenherd, Handy) in K10 LB4.
 *
 * Regeln (docs/PHYSIK-GYM-AUSBAU-PLAN.md, physik-agent-regeln, physik-content-auftrag-p5):
 * - Alles bleibt neu: true / released: false (kein Thema der Oberstufe ist freigegeben); freigegebene
 *   Generatoren werden nicht angefasst. HAND_WRITTEN gewinnt bei Überschneidung.
 * - Mindestens 12 unabhängige Identitäten je Thema (SCENARIO_GROUPS), eigener dedupeKey je Aufgabe
 *   (Präfix ph:j11gkn:), Einfachauswahl höchstens 35 %, Rechnen höchstens 50 %.
 * - Prüfen: npx vitest run physikNeuQuality -t "J11GK LB2"
 */
import type { Rng } from '../lib/rng'
import { generateCoordinateSceneSvg, type CoordinateScene } from '../lib/coordinateScene'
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

export const PHYSIK_J11GK_LB2_NEU_TOPIC_IDS: readonly string[] = [
  'ph-j11gk-lb2-gleichfoermig',
  'ph-j11gk-lb2-beschleunigung',
  'ph-j11gk-lb2-kraft',
  'ph-j11gk-lb2-diagramme',
  'ph-j11gk-lb2-wurf',
  'ph-j11gk-lb2-faraday',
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
      dedupeKey: `ph:j11gkn:${o.key}`,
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
      dedupeKey: `ph:j11gkn:${o.key}`,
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
      dedupeKey: `ph:j11gkn:${o.key}`,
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
      dedupeKey: `ph:j11gkn:${o.key}`,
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
      dedupeKey: `ph:j11gkn:${o.key}`,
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
  /** Toleranz (Standard: exakt bei ganzen Zahlen, sonst 0,01). */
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
      dedupeKey: `ph:j11gkn:${o.key}`,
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
      dedupeKey: `ph:j11gkn:${o.key}`,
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
        dedupeKey: `ph:j11gkn:${o.key}`,
      }),
      o.fachwissen,
    )

interface ClickInput {
  key: string
  q: string
  x: number
  y: number
  xMin?: number
  yMin?: number
  xMax: number
  yMax: number
  explanation: string
  fachwissen: Fachwissen
  instruction?: string
  /** Feste Markierungen im Gitter (z. B. Ladungen). */
  markers?: Array<{ x: number; y: number; label?: string; color?: string }>
}

const click =
  (o: ClickInput): Gen =>
  () => ({
    ...coordinateClickTask({
      question: o.q,
      x: o.x,
      y: o.y,
      xRange: [o.xMin ?? 0, o.xMax],
      yRange: [o.yMin ?? 0, o.yMax],
      solution: `(${o.x}|${o.y})`,
      explanation: o.explanation,
      instruction: o.instruction ?? 'Tippe auf den passenden Punkt im Gitter:',
      ...(o.markers ? { markers: o.markers } : {}),
    }),
    fachwissen: o.fachwissen,
    dedupeKey: `ph:j11gkn:${o.key}`,
  })

type Pt = readonly [number, number]

const seg = (id: string, a: Pt, b: Pt) => ({
  id,
  kind: 'segment' as const,
  x1: a[0],
  y1: a[1],
  x2: b[0],
  y2: b[1],
})

interface DrawInput {
  key: string
  q: string
  xMax: number
  yMax: number
  /** Zellgröße in Pixeln (Standard 34). */
  cellSize?: number
  /** Untere Grenze der y-Achse (Standard 0). */
  yMin?: number
  segments: ReadonlyArray<readonly [Pt, Pt]>
  solution: string
  explanation: string
  fachwissen: Fachwissen
  instruction: string
}

const draw =
  (o: DrawInput): Gen =>
  () => {
    const yRange: [number, number] = [o.yMin ?? 0, o.yMax]
    const solutionScene: CoordinateScene = {
      xRange: [0, o.xMax],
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
        xRange: [0, o.xMax],
        yRange,
        snap: 'integer',
      }),
      fachwissen: o.fachwissen,
      dedupeKey: `ph:j11gkn:${o.key}`,
    }
  }

/**
 * Ablese-Diagramm: Strecken im Gitter mit ganzzahligen Marken; die Achsengrößen nennt die Aufgabe.
 * Jede Polylinie ist ein zusammenhängender Linienzug, mehrere Polylinien zeichnen getrennte Abschnitte.
 */
const diagramScene = (
  xMax: number,
  yMax: number,
  lines: ReadonlyArray<ReadonlyArray<Pt>>,
  cellSize = 28,
  yMin = 0,
): string =>
  generateCoordinateSceneSvg({
    xRange: [0, xMax],
    yRange: [yMin, yMax],
    cellSize,
    snap: 'integer',
    objects: lines.flatMap((pts, li) =>
      pts.slice(1).map((p, i) => seg(`d${li}-${i + 1}`, pts[i]!, p)),
    ),
  })

// ─── 1) Gleichförmige Bewegung: Überlagerung, Relativgeschwindigkeit, Anfangsort ──

const FW_GF = {
  ueberlagerung: fw(
    'Bei der Überlagerung ungestörter Bewegungen laufen die Teilbewegungen unabhängig voneinander ab. Stehen die Geschwindigkeiten senkrecht aufeinander, gilt für den Betrag der Gesamtgeschwindigkeit v = √(v₁² + v₂²).',
  ),
  relativ: fw(
    'Die Geschwindigkeit eines Körpers relativ zu einem bewegten Bezugssystem ist die Differenz v_rel = v_Körper − v_System. Bewegen sich zwei Körper in entgegengesetzte Richtungen, addieren sich die Beträge ihrer Geschwindigkeiten.',
  ),
  ort: fw(
    'Für die gleichförmige Bewegung gilt die Bewegungsgleichung s(t) = s₀ + v · t mit dem Anfangsort s₀ zur Zeit t = 0. Das Vorzeichen von v gibt an, ob sich der Körper in die positive oder die negative Richtung bewegt.',
  ),
  treffen: fw(
    'Zwei Körper treffen sich, wenn sie zur selben Zeit am selben Ort sind: s_A(t) = s_B(t). Aus dieser Gleichung folgt der Zeitpunkt, durch Einsetzen in eine der Bewegungsgleichungen der Ort.',
  ),
  diagramm: fw(
    'Im s-t-Diagramm ist die gleichförmige Bewegung eine Gerade. Ihre Steigung ist die Geschwindigkeit, ihr Schnittpunkt mit der s-Achse der Anfangsort s₀.',
  ),
  bezug: fw(
    'Relativgeschwindigkeiten beziehen sich immer auf ein gewähltes Bezugssystem. Man bestimmt sie, indem man die Geschwindigkeiten beider Körper bezüglich desselben Bezugssystems als gerichtete Größen vergleicht.',
  ),
  mittel: fw(
    'Bewegt sich ein Körper in beiden Richtungen, rechnet man mit Vorzeichen: Die Zeit für eine Strecke s bei der Geschwindigkeit v ist t = s / v. Die Gesamtzeit ergibt sich aus der Summe der Zeiten der Abschnitte.',
  ),
} as const

const gleichfoermig: Topic['generate'] = mixedVariants(
  val({
    key: 'gf-faehre-abdrift',
    q: 'Eine Fähre quert einen 240 m breiten Fluss. Der Kapitän hält den Bug stets senkrecht zum Ufer; relativ zum Wasser fährt die Fähre mit 3,0 m/s. Der Fluss strömt mit 1,2 m/s parallel zum Ufer. Wie weit wird die Fähre auf dem Weg zum gegenüberliegenden Ufer flussabwärts abgetrieben?',
    value: 96,
    unit: 'm',
    explanation:
      'Quer zum Ufer ist die Geschwindigkeit 3,0 m/s, die Überfahrt dauert t = 240 m : 3,0 m/s = 80 s. In dieser Zeit treibt die Strömung die Fähre um 1,2 m/s · 80 s = 96 m flussabwärts. Die Querbewegung wird von der Strömung nicht beeinflusst.',
    fachwissen: FW_GF.ueberlagerung,
  }),
  cause({
    key: 'gf-faehre-folgen',
    q: 'Eine Fähre fährt mit dem Bug senkrecht zum Ufer über einen Fluss (Eigengeschwindigkeit 3,0 m/s, Strömung 1,2 m/s, Flussbreite 240 m). Ordne jeder einzelnen Änderung die Folge für die Überfahrt zu.',
    pairs: [
      [
        'Die Strömung nimmt auf 2,4 m/s zu.',
        'Die Abdrift verdoppelt sich, die Fahrzeit bleibt gleich.',
      ],
      [
        'Die Fähre fährt mit 6,0 m/s relativ zum Wasser.',
        'Die Fahrzeit und die Abdrift halbieren sich.',
      ],
      ['Der Fluss ist 480 m breit.', 'Die Fahrzeit und die Abdrift verdoppeln sich.'],
    ],
    extra: 'Die Fahrzeit wird länger, weil die Strömung die Fähre bremst.',
    leftTitle: 'Änderung',
    rightTitle: 'Folge',
    explanation:
      'Die Fahrzeit hängt nur von der Querkomponente ab: t = Breite / Eigengeschwindigkeit. Die Abdrift ist Strömungsgeschwindigkeit mal Fahrzeit. Doppelte Strömung ändert t nicht, verdoppelt aber die Abdrift. Doppelte Eigengeschwindigkeit halbiert t und damit die Abdrift. Doppelte Breite verdoppelt t und die Abdrift. Die Strömung steht senkrecht zur Fahrtrichtung und bremst die Querbewegung nicht.',
    fachwissen: FW_GF.ueberlagerung,
  }),
  val({
    key: 'gf-flugzeug-gesamtzeit',
    q: 'Ein Flugzeug fliegt mit 240 km/h relativ zur Luft und soll 900 km weit fliegen und wieder zurück. Ein Wind mit 60 km/h weht in der Richtung des Hinflugs (Rückenwind), auf dem Rückflug also von vorn (Gegenwind). Wie lange dauern Hin- und Rückflug zusammen? Gib die Zeit in Stunden an.',
    value: 8,
    unit: 'h',
    explanation:
      'Hinflug: 240 km/h + 60 km/h = 300 km/h über Grund, also 900 km : 300 km/h = 3 h. Rückflug: 240 km/h − 60 km/h = 180 km/h, also 900 km : 180 km/h = 5 h. Zusammen 8 h. Ohne Wind wären es 2 · 900 km : 240 km/h = 7,5 h.',
    fachwissen: FW_GF.mittel,
  }),
  mc({
    key: 'gf-flugzeug-warum',
    q: 'Ein Flugzeug fliegt eine Strecke hin und zurück. Beim Hinflug weht Rückenwind, beim Rückflug gleich starker Gegenwind. Warum dauert der Flug insgesamt länger als bei Windstille?',
    correct:
      'Der Zeitverlust gegen den Wind ist größer als der Zeitgewinn mit dem Wind (t ~ 1/v).',
    wrong: [
      'Rückenwind und Gegenwind gleichen sich genau aus; die Verlängerung kommt von Start und Landung.',
      'Gegenwind verlängert die Strecke, die das Flugzeug über Grund zurücklegen muss.',
      'Der Wind verbraucht Treibstoff, deshalb muss das Flugzeug insgesamt langsamer fliegen.',
    ],
    explanation:
      'Mit Rückenwind ist die Geschwindigkeit über Grund v + w, mit Gegenwind v − w. Die Gesamtzeit s / (v + w) + s / (v − w) ist größer als 2 · s / v, denn der kleinere Nenner v − w wirkt stärker als der größere Nenner v + w. Die Strecke bleibt gleich.',
    fachwissen: FW_GF.mittel,
  }),
  val({
    key: 'gf-kanal-kilometer',
    q: 'Ein Lastkahn fährt auf einem Kanal, dessen Ufer Kilometermarken tragen. Zur Zeit t = 0 befindet er sich bei Kilometer 42,0 und fährt mit konstant 6,0 km/h in Richtung kleiner werdender Kilometerzahlen. Bei welcher Kilometermarke befindet er sich nach 4,5 h?',
    value: 15,
    unit: 'km',
    eps: 0.05,
    explanation:
      'Die Geschwindigkeit hat in der Richtung kleiner werdender Marken ein negatives Vorzeichen: s(t) = 42,0 km − 6,0 km/h · t. Nach 4,5 h ist s = 42,0 km − 27,0 km = 15,0 km.',
    fachwissen: FW_GF.ort,
  }),
  val({
    key: 'gf-rettungsboot-ort',
    q: 'Ein Frachter fährt mit konstant 6,0 m/s auf geradem Kurs. 1,0 km hinter ihm startet gleichzeitig ein Rettungsboot und fährt mit konstant 14 m/s auf demselben Kurs hinterher. In welcher Entfernung von seinem Startort holt das Rettungsboot den Frachter ein?',
    value: 1750,
    unit: 'm',
    explanation:
      'Mit dem Startort des Bootes als Nullpunkt gilt s_B = 14 m/s · t und s_F = 1 000 m + 6,0 m/s · t. Gleichsetzen: 14 · t = 1 000 + 6 · t, also t = 125 s. Das Boot hat dann 14 m/s · 125 s = 1 750 m zurückgelegt.',
    fachwissen: FW_GF.treffen,
  }),
  val({
    key: 'gf-regen-zugfenster',
    q: 'Bei Windstille fallen Regentropfen senkrecht mit 8,0 m/s. Ein Zug fährt mit 15 m/s waagerecht durch den Regen. Mit welcher Geschwindigkeit bewegen sich die Tropfen relativ zum Zug (Betrag)?',
    value: 17,
    unit: 'm/s',
    explanation:
      'Im Bezugssystem des Zuges kommt zur Fallbewegung 8,0 m/s nach unten die Bewegung 15 m/s entgegen der Fahrtrichtung hinzu; beide stehen senkrecht aufeinander. Es gilt v = √((8,0 m/s)² + (15 m/s)²) = √289 m/s = 17 m/s. Die Tropfen laufen als schräge Streifen an der Fensterscheibe entlang.',
    fachwissen: FW_GF.ueberlagerung,
  }),
  val({
    key: 'gf-st-lesen-modellfahrzeuge',
    q: 'Das Diagramm zeigt die Orte zweier Modellfahrzeuge A und B auf einer geraden Bahn (t in s waagerecht, s in m senkrecht). A ist die Linie, die bei t = 0 bei s = 8 m beginnt. Mit welcher Geschwindigkeit nähert sich B dem Fahrzeug A?',
    visual: diagramScene(
      8,
      24,
      [
        [
          [0, 8],
          [8, 24],
        ],
        [
          [0, 0],
          [8, 24],
        ],
      ],
      20,
    ),
    value: 1,
    unit: 'm/s',
    explanation:
      'A legt in 8 s die Strecke 24 m − 8 m = 16 m zurück, also v_A = 2,0 m/s. B legt 24 m zurück, also v_B = 3,0 m/s. Beide Fahrzeuge fahren in dieselbe Richtung, die Relativgeschwindigkeit ist 3,0 m/s − 2,0 m/s = 1,0 m/s. Nach 8 s treffen sich beide bei s = 24 m.',
    fachwissen: FW_GF.diagramm,
  }),
  draw({
    key: 'gf-draw-begegnung',
    q: 'Zwei Radfahrer fahren auf einer geraden Straße aufeinander zu: A startet bei s = 0 m mit 3,0 m/s in die positive Richtung, B startet gleichzeitig bei s = 20 m mit 2,0 m/s in die negative Richtung. Zeichne beide Bewegungen für 0 ≤ t ≤ 6 s in ein s-t-Diagramm (t in s waagerecht, s in m senkrecht).',
    xMax: 6,
    yMax: 20,
    segments: [
      [
        [0, 0],
        [6, 18],
      ],
      [
        [0, 20],
        [6, 8],
      ],
    ],
    solution: 'A: Strecke von (0|0) nach (6|18); B: Strecke von (0|20) nach (6|8)',
    explanation:
      'A: s_A = 3,0 m/s · t, nach 6 s also 18 m, Strecke von (0|0) nach (6|18). B: s_B = 20 m − 2,0 m/s · t, nach 6 s also 8 m, Strecke von (0|20) nach (6|8). Die Geraden schneiden sich bei t = 4 s und s = 12 m: Dort begegnen sich die Radfahrer.',
    fachwissen: FW_GF.diagramm,
    instruction: 'Zeichne zwei Strecken, jeweils vom Start bei t = 0 bis t = 6 s:',
  }),
  click({
    key: 'gf-click-zeitversatz',
    q: 'Radfahrer A fährt mit konstant 2,0 m/s los. Ein Kurier B startet 3,0 s später am selben Ort und fährt mit konstant 4,0 m/s hinterher (t = 0 ist der Start von A). Tippe im s-t-Diagramm (t in s waagerecht, s in m senkrecht) auf den Punkt, an dem B den Radfahrer A einholt.',
    x: 6,
    y: 12,
    xMax: 8,
    yMax: 16,
    explanation:
      'Für A gilt s_A = 2,0 m/s · t, für B s_B = 4,0 m/s · (t − 3,0 s), weil B erst bei t = 3 s startet. Gleichsetzen: 2t = 4t − 12, also t = 6 s. Dann ist s = 12 m. Der Schnittpunkt der beiden Geraden liegt bei (6|12).',
    fachwissen: FW_GF.treffen,
  }),
  pairs({
    key: 'gf-pairs-relativ',
    q: 'Ordne jeder Situation die Relativgeschwindigkeit der beiden Fahrzeuge zu.',
    pairs: [
      ['Zwei Pkw fahren in gleicher Richtung mit 25 m/s und 35 m/s.', '10 m/s'],
      ['Zwei Züge fahren auf getrennten Gleisen aufeinander zu, mit 30 m/s und 20 m/s.', '50 m/s'],
      ['Zwei Pkw fahren nebeneinander in gleicher Richtung, beide mit 30 m/s.', '0 m/s'],
      ['Ein Boot fährt mit 4,0 m/s nach Norden, ein zweites mit 3,0 m/s nach Osten.', '5,0 m/s'],
    ],
    extra: '7,0 m/s',
    explanation:
      'Gleiche Richtung: 35 m/s − 25 m/s = 10 m/s. Entgegengesetzte Richtung: 30 m/s + 20 m/s = 50 m/s. Gleich schnell nebeneinander: 0 m/s, die Fahrzeuge ruhen relativ zueinander. Senkrecht zueinander: √(4,0² + 3,0²) m/s = 5,0 m/s. Die Summe 7,0 m/s gilt nur bei entgegengesetzter Richtung.',
    fachwissen: FW_GF.bezug,
  }),
  multi({
    key: 'gf-multi-zug-gang',
    q: 'Ein Zug fährt mit konstant 25 m/s auf gerader Strecke. Ein Fahrgast geht im Gang mit 1,5 m/s (relativ zum Zug) nach vorn. Welche Aussagen sind richtig?',
    correct: [
      'Relativ zu den Gleisen bewegt sich der Fahrgast mit 26,5 m/s.',
      'Relativ zum Zug beträgt seine Geschwindigkeit 1,5 m/s.',
      'Ginge er mit 25 m/s nach hinten, ruhte er relativ zu den Gleisen.',
    ],
    wrong: [
      'Relativ zu den Gleisen bewegt er sich nur mit 1,5 m/s, weil der Zug den Fahrgast nicht mitnimmt.',
      'Ein Beobachter am Bahnsteig misst dieselbe Geschwindigkeit wie ein Mitreisender im Wagen.',
    ],
    explanation:
      'Die Geschwindigkeit hängt vom Bezugssystem ab. Gegenüber den Gleisen addieren sich Zuggeschwindigkeit und Gehgeschwindigkeit: 25 m/s + 1,5 m/s = 26,5 m/s. Gegenüber dem Zug misst man nur die Gehgeschwindigkeit. Geht er mit 25 m/s nach hinten, heben sich beide Beiträge auf: 25 m/s − 25 m/s = 0.',
    fachwissen: FW_GF.bezug,
  }),
  pairs({
    key: 'gf-pairs-bewegungsgleichung',
    q: 'Ordne jeder Bewegung die passende Bewegungsgleichung zu (positive Richtung nach rechts, s in m, t in s).',
    pairs: [
      ['Start bei 30 m, 5 m/s nach rechts', 's(t) = 30 m + 5 m/s · t'],
      ['Start bei 30 m, 5 m/s nach links', 's(t) = 30 m − 5 m/s · t'],
      ['Start bei −30 m, 5 m/s nach rechts', 's(t) = −30 m + 5 m/s · t'],
      ['Start im Ursprung, 5 m/s nach links', 's(t) = −5 m/s · t'],
    ],
    extra: 's(t) = 30 m + 5 m/s · t²',
    explanation:
      'Der Anfangsort s₀ steht mit Vorzeichen als erster Summand, die Geschwindigkeit v mit Vorzeichen vor t. Eine Bewegung nach links hat ein negatives v. Der Term mit t² gehört nicht zur gleichförmigen Bewegung, sondern zu einer Bewegung mit konstanter Beschleunigung.',
    fachwissen: FW_GF.ort,
  }),
  sort({
    key: 'gf-sort-motorboot-ufer',
    q: 'Ein Motorboot fährt mit 4,0 m/s relativ zum Wasser, die Strömung beträgt 3,0 m/s. Ordne die vier Fahrten nach dem Betrag der Geschwindigkeit relativ zum Ufer, beginne mit der größten.',
    labels: [
      'Das Boot fährt mit der Strömung (flussabwärts).',
      'Das Boot hält den Bug senkrecht zum Ufer.',
      'Der Motor ist aus, das Boot treibt mit dem Wasser.',
      'Das Boot fährt gegen die Strömung (flussaufwärts).',
    ],
    explanation:
      'Mit der Strömung addieren sich die Beträge: 4,0 m/s + 3,0 m/s = 7,0 m/s. Bei Querfahrt stehen die Geschwindigkeiten senkrecht aufeinander: √(4,0² + 3,0²) m/s = 5,0 m/s. Treibt das Boot ohne Motor, hat es die Strömungsgeschwindigkeit 3,0 m/s. Gegen die Strömung bleiben 4,0 m/s − 3,0 m/s = 1,0 m/s.',
    fachwissen: FW_GF.ueberlagerung,
  }),
  mc({
    key: 'gf-mc-ball-im-zug',
    q: 'Ein Zug fährt mit konstant 20 m/s auf gerader Strecke. Ein Fahrgast wirft einen Ball senkrecht nach oben und fängt ihn wieder auf; der Ball landet genau in seiner Hand. Wie lässt sich das erklären?',
    correct:
      'Der Ball behält seine waagerechte Geschwindigkeit von 20 m/s und fliegt mit dem Zug mit.',
    wrong: [
      'Der Zug übt während des Fluges eine Kraft nach vorn auf den Ball aus und beschleunigt ihn.',
      'Die Luft im Wagen fährt mit und nimmt den Ball mit; im Vakuum bliebe der Ball zurück.',
      'Aus Sicht des Bahnsteigs fliegt der Ball nur auf und ab, der Zug fährt darunter her.',
    ],
    explanation:
      'Beim Abwurf hat der Ball die Zuggeschwindigkeit und behält sie, weil keine waagerechte Kraft wirkt. Relativ zum Zug fliegt er senkrecht auf und ab, relativ zum Bahnsteig auf einer Parabel. Die Luft spielt dafür keine Rolle, das Ergebnis wäre auch im Vakuum gleich.',
    fachwissen: FW_GF.ueberlagerung,
  }),
  mc({
    key: 'gf-mc-st-gerade-anfangsort',
    q: 'Ein Körper bewegt sich gleichförmig mit der Geschwindigkeit 5 m/s in die positive Richtung. Zur Zeit t = 0 befindet er sich bei s₀ = 40 m. Wie sieht sein s-t-Diagramm aus?',
    correct: 'Eine Gerade, die die s-Achse bei 40 m schneidet und die Steigung 5 m/s hat.',
    wrong: [
      'Eine Gerade durch den Ursprung mit der Steigung 40 m/s.',
      'Eine waagerechte Gerade bei 40 m, denn der Körper hat nur einen Ort.',
      'Eine Gerade, die die s-Achse bei 5 m schneidet und die Steigung 40 m/s hat.',
    ],
    explanation:
      'Aus s(t) = s₀ + v · t folgt eine Gerade mit dem Achsenabschnitt s₀ = 40 m und der Steigung v = 5 m/s. Eine waagerechte Gerade würde einen ruhenden Körper beschreiben.',
    fachwissen: fw(
      'Im s-t-Diagramm steht waagerecht die Zeit t und senkrecht der Ort s. Zu jedem Zeitpunkt gehört genau ein Ort, den die Bewegungsgleichung aus den Anfangswerten liefert.',
    ),
  }),
)

// ─── 2) Beschleunigte Bewegung mit Anfangsgeschwindigkeit und Anfangsort ─────

const FW_BE = {
  gleichungen: fw(
    'Bei konstanter Beschleunigung a gelten v(t) = v₀ + a · t und s(t) = s₀ + v₀ · t + ½ · a · t². Dabei sind s₀ der Anfangsort und v₀ die Anfangsgeschwindigkeit zur Zeit t = 0.',
  ),
  zeitlos: fw(
    'Eliminiert man die Zeit aus beiden Bewegungsgleichungen, erhält man v² = v₀² + 2 · a · (s − s₀). Diese Gleichung eignet sich, wenn weder die Zeit gegeben noch gesucht ist.',
  ),
  achsenrichtung: fw(
    'Beschleunigung und Geschwindigkeit sind gerichtete Größen. Bei geradliniger Bewegung gibt man ihre Richtung durch das Vorzeichen an, bezogen auf eine zuvor gewählte positive Richtung.',
  ),
  vorzeichen: fw(
    'Das Vorzeichen von a hängt von der gewählten positiven Richtung ab. Ein Körper wird schneller, wenn Geschwindigkeit und Beschleunigung dasselbe Vorzeichen haben, und langsamer, wenn sie verschiedene Vorzeichen haben.',
  ),
  aufholen: fw(
    'Zwei Körper treffen sich, wenn ihre Orte zur selben Zeit übereinstimmen: s₁(t) = s₂(t). Bei einer beschleunigten und einer gleichförmigen Bewegung führt das auf eine quadratische Gleichung, die sich vereinfacht, wenn beide Körper am selben Ort starten.',
  ),
  mehrstufig: fw(
    'Besteht eine Fahrt aus mehreren Abschnitten, rechnet man jeden Abschnitt mit seinen eigenen Anfangswerten. Die Endgeschwindigkeit eines Abschnitts ist die Anfangsgeschwindigkeit des nächsten.',
  ),
} as const

const beschleunigung: Topic['generate'] = mixedVariants(
  val({
    key: 'be-gueterzug-weg',
    q: 'Ein Güterzug fährt mit 15 m/s und beschleunigt auf gerader Strecke 25 s lang gleichmäßig mit 0,40 m/s². Welche Strecke legt er in diesen 25 s zurück?',
    value: 500,
    unit: 'm',
    explanation:
      'Mit s = v₀ · t + ½ · a · t² erhält man s = 15 m/s · 25 s + ½ · 0,40 m/s² · (25 s)² = 375 m + 125 m = 500 m. Ohne Beschleunigung wären es nur 375 m.',
    fachwissen: FW_BE.gleichungen,
  }),
  val({
    key: 'be-aufholen-motorrad',
    q: 'An einer Ampel fährt ein Auto mit konstant 15 m/s an einem wartenden Motorrad vorbei. Im selben Moment fährt das Motorrad aus der Ruhe mit 3,0 m/s² los. Nach welcher Zeit holt es das Auto ein?',
    value: 10,
    unit: 's',
    explanation:
      'Beide starten am selben Ort: s_Auto = 15 m/s · t und s_Motorrad = ½ · 3,0 m/s² · t². Gleichsetzen: 15 · t = 1,5 · t², also t = 10 s (die Lösung t = 0 ist der Start). Dann sind beide 150 m von der Ampel entfernt.',
    fachwissen: FW_BE.aufholen,
  }),
  mc({
    key: 'be-aufholen-geschwindigkeit',
    q: 'Ein Motorrad fährt aus der Ruhe mit konstanter Beschleunigung an und holt ein Auto ein, das im Moment des Anfahrens mit konstant 15 m/s an ihm vorbeifuhr. Wie groß ist die Geschwindigkeit des Motorrads im Augenblick des Einholens im Vergleich zu der des Autos?',
    correct: 'Doppelt so groß wie die des Autos.',
    wrong: [
      'Genauso groß wie die des Autos, denn sonst wären sie nicht am selben Ort.',
      'Halb so groß wie die des Autos, weil das Motorrad erst anfahren musste.',
      'Das lässt sich ohne die Beschleunigung nicht sagen.',
    ],
    explanation:
      'Beide haben in derselben Zeit denselben Weg zurückgelegt, also dieselbe mittlere Geschwindigkeit 15 m/s. Beim Motorrad ist die mittlere Geschwindigkeit der Mittelwert aus Anfangs- und Endgeschwindigkeit: (0 + v) / 2 = 15 m/s, also v = 30 m/s. Das ist das Doppelte der Autogeschwindigkeit, unabhängig von der Beschleunigung.',
    fachwissen: FW_BE.aufholen,
  }),
  val({
    key: 'be-anfangsort-messbahn',
    q: 'Ein Wagen rollt auf einer Messbahn. Zur Zeit t = 0 befindet er sich bei der Marke s₀ = 2,0 m und hat die Geschwindigkeit 1,5 m/s in die positive Richtung. Er wird mit 0,50 m/s² beschleunigt (ebenfalls positive Richtung). Bei welcher Marke befindet er sich nach 4,0 s?',
    value: 12,
    unit: 'm',
    explanation:
      'Es gilt s = s₀ + v₀ · t + ½ · a · t² = 2,0 m + 1,5 m/s · 4,0 s + ½ · 0,50 m/s² · (4,0 s)² = 2,0 m + 6,0 m + 4,0 m = 12 m. Zurückgelegt hat er davon nur 10 m, der Anfangsort zählt zur Position, nicht zur Strecke.',
    fachwissen: FW_BE.gleichungen,
  }),
  val({
    key: 'be-seilbahn-gesamtstrecke',
    q: 'Eine Seilbahngondel fährt aus dem Stand mit 0,80 m/s² an, bis sie 4,0 m/s erreicht hat, fährt dann 60 s lang mit dieser Geschwindigkeit und bremst anschließend mit 0,80 m/s² bis zum Stillstand. Welche Strecke legt sie insgesamt zurück?',
    value: 260,
    unit: 'm',
    explanation:
      'Anfahren: t = 4,0 m/s : 0,80 m/s² = 5,0 s, s = ½ · 0,80 m/s² · (5,0 s)² = 10 m. Konstante Fahrt: 4,0 m/s · 60 s = 240 m. Bremsen: ebenfalls 5,0 s und 10 m. Zusammen 10 m + 240 m + 10 m = 260 m.',
    fachwissen: FW_BE.mehrstufig,
  }),
  val({
    key: 'be-autobahn-auffahrt',
    q: 'Auf einem 250 m langen Beschleunigungsstreifen soll ein Pkw gleichmäßig von 60 km/h auf 100 km/h beschleunigen. Wie groß ist dafür die Beschleunigung? Gib sie in m/s² an.',
    value: 0.99,
    unit: 'm/s²',
    eps: 0.02,
    explanation:
      'Umrechnung: 60 km/h = 16,67 m/s und 100 km/h = 27,78 m/s. Aus v² = v₀² + 2 · a · s folgt a = (v² − v₀²) / (2 · s) = ((27,78 m/s)² − (16,67 m/s)²) / (2 · 250 m) = (771,6 − 277,8) m²/s² : 500 m ≈ 0,99 m/s².',
    fachwissen: FW_BE.zeitlos,
  }),
  val({
    key: 'be-fahrrad-bremst-ort',
    q: 'Ein Radfahrer rollt an einer Markierung bei s₀ = 10 m mit 8,0 m/s in die positive Richtung. Er bremst gleichmäßig mit der Beschleunigung a = −2,0 m/s². An welcher Stelle befindet er sich 3,0 s nach dem Passieren der Markierung?',
    value: 25,
    unit: 'm',
    explanation:
      'Mit s = s₀ + v₀ · t + ½ · a · t² ist s = 10 m + 8,0 m/s · 3,0 s + ½ · (−2,0 m/s²) · (3,0 s)² = 10 m + 24 m − 9 m = 25 m. Er steht nach 4,0 s still, die 3,0 s liegen also noch im Bremsvorgang.',
    fachwissen: FW_BE.vorzeichen,
  }),
  bars({
    key: 'be-balken-weg-je-sekunde',
    q: 'Ein Wagen hat zur Zeit t = 0 die Geschwindigkeit 2 m/s und wird mit konstant 2 m/s² in Bewegungsrichtung beschleunigt. Zeichne ein Säulendiagramm der Wege, die er in der 1., 2., 3. und 4. Sekunde zurücklegt.',
    categories: ['1. Sekunde', '2. Sekunde', '3. Sekunde', '4. Sekunde'],
    data: [3, 5, 7, 9],
    yMax: 10,
    step: 1,
    yLabel: 'Weg in m',
    explanation:
      'Mit s(t) = 2 m/s · t + 1 m/s² · t² ist s(1) = 3 m, s(2) = 8 m, s(3) = 15 m und s(4) = 24 m. Die Wege je Sekunde sind die Differenzen: 3 m, 5 m, 7 m und 9 m. Sie wachsen jede Sekunde um a · (1 s)² = 2 m.',
    fachwissen: FW_BE.gleichungen,
  }),
  pairs({
    key: 'be-pairs-gleichung-waehlen',
    q: 'Ordne jeder Fragestellung die Gleichung zu, mit der man sie am direktesten beantwortet (konstante Beschleunigung a).',
    pairs: [
      ['Ort nach der Zeit t, bekannt sind s₀, v₀, a und t', 's = s₀ + v₀ · t + ½ · a · t²'],
      ['Geschwindigkeit nach der Zeit t, bekannt sind v₀, a und t', 'v = v₀ + a · t'],
      [
        'Endgeschwindigkeit nach dem Weg Δs, die Zeit ist unbekannt',
        'v² = v₀² + 2 · a · Δs',
      ],
      ['Beschleunigung aus Anfangs- und Endgeschwindigkeit und der Zeit t', 'a = (v − v₀) / t'],
    ],
    extra: 's = v · t',
    explanation:
      'Für den Ort braucht man die quadratische Ortsgleichung, für die Geschwindigkeit nach einer Zeit die lineare Geschwindigkeitsgleichung. Ist die Zeit weder gegeben noch gesucht, hilft die zeitlose Gleichung. Die Beschleunigung folgt aus a = Δv / Δt. Die Gleichung s = v · t gilt nur für konstante Geschwindigkeit.',
    fachwissen: FW_BE.zeitlos,
  }),
  sort({
    key: 'be-sort-endgeschwindigkeit',
    q: 'Vier Wagen werden 5,0 s lang gleichmäßig beschleunigt. Ordne sie nach ihrer Geschwindigkeit am Ende dieser 5,0 s, beginne mit der größten.',
    labels: [
      'Wagen D: v₀ = 2,0 m/s, a = 3,5 m/s²',
      'Wagen A: v₀ = 0 m/s, a = 3,0 m/s²',
      'Wagen B: v₀ = 4,0 m/s, a = 2,0 m/s²',
      'Wagen C: v₀ = 10 m/s, a = 0,50 m/s²',
    ],
    explanation:
      'Mit v = v₀ + a · t ergibt sich nach 5,0 s: Wagen D 2,0 + 17,5 = 19,5 m/s, Wagen A 15 m/s, Wagen B 4,0 + 10 = 14 m/s und Wagen C 10 + 2,5 = 12,5 m/s. Die größte Anfangsgeschwindigkeit führt hier nicht zur größten Endgeschwindigkeit.',
    fachwissen: FW_BE.gleichungen,
  }),
  multi({
    key: 'be-multi-konstante-beschleunigung',
    q: 'Ein Körper bewegt sich entlang einer Geraden mit der konstanten Beschleunigung 2,0 m/s² in seiner Bewegungsrichtung. Welche Aussagen sind richtig?',
    correct: [
      'Die Geschwindigkeit wächst in jeder Sekunde um 2,0 m/s.',
      'In gleich langen aufeinanderfolgenden Zeitabschnitten legt er immer mehr Weg zurück.',
      'Im v-t-Diagramm ergibt sich eine Gerade, im s-t-Diagramm ein gekrümmter Graph.',
    ],
    wrong: [
      'Der zurückgelegte Weg ist proportional zur Zeit t.',
      'Nach doppelter Zeit ist der zurückgelegte Weg immer genau viermal so groß, auch wenn v₀ größer als null ist.',
    ],
    explanation:
      'Die Beschleunigung 2,0 m/s² bedeutet 2,0 m/s mehr Geschwindigkeit pro Sekunde. Weil die Geschwindigkeit wächst, wächst auch der Weg pro Zeitabschnitt, und das s-t-Diagramm krümmt sich. Proportional zu t wäre der Weg nur bei konstanter Geschwindigkeit; die Vervierfachung gilt nur bei v₀ = 0, denn bei v₀ > 0 kommt der Term v₀ · t hinzu.',
    fachwissen: FW_BE.gleichungen,
  }),
  mc({
    key: 'be-mc-vorzeichen-bremsen',
    q: 'Ein Zug fährt in die positive Richtung der Ortsachse und hat die Beschleunigung a = −0,5 m/s². Was bedeutet das für seine Bewegung?',
    correct: 'Seine Geschwindigkeit nimmt ab, solange er sich in positive Richtung bewegt.',
    wrong: [
      'Er fährt rückwärts, weil die Beschleunigung ein negatives Vorzeichen hat.',
      'Seine Geschwindigkeit nimmt zu, denn eine negative Beschleunigung vergrößert den Betrag.',
      'Seine Geschwindigkeit bleibt gleich, nur die Fahrtrichtung wechselt ständig.',
    ],
    explanation:
      'Geschwindigkeit und Beschleunigung haben verschiedene Vorzeichen: Der Zug wird langsamer. Das negative Vorzeichen von a sagt etwas über die Richtung der Beschleunigung, nicht über die Richtung der Bewegung. Würde man die Beschleunigung weiterlaufen lassen, käme er zum Stillstand und fiele danach in die Gegenrichtung.',
    fachwissen: FW_BE.achsenrichtung,
  }),
  cause({
    key: 'be-cause-weg-aenderungen',
    q: 'Ein Körper beschleunigt aus der Ruhe mit konstanter Beschleunigung a. Ordne jeder einzelnen Änderung die Folge für den zurückgelegten Weg zu.',
    pairs: [
      [
        'Die Beschleunigungszeit wird verdoppelt (gleiches a).',
        'Der Weg wächst auf das Vierfache.',
      ],
      [
        'Die Beschleunigung wird verdoppelt (gleiche Zeit).',
        'Der Weg wächst auf das Doppelte.',
      ],
      [
        'Der Körper hat zusätzlich die Anfangsgeschwindigkeit v₀ (gleiche a und t).',
        'Der Weg ist um v₀ · t größer.',
      ],
    ],
    extra: 'Der Weg halbiert sich.',
    leftTitle: 'Änderung',
    rightTitle: 'Folge',
    explanation:
      'Aus s = ½ · a · t² folgt: Doppelte Zeit gibt wegen t² den vierfachen Weg, doppeltes a nur den doppelten Weg. Mit Anfangsgeschwindigkeit kommt der Term v₀ · t hinzu, die Beschleunigung wirkt unabhängig davon. Eine Halbierung des Weges ergäbe sich bei keiner dieser Änderungen.',
    fachwissen: FW_BE.gleichungen,
  }),
  mc({
    key: 'be-mc-geschwindigkeit-weg',
    q: 'Eine Kugel rollt auf einer Rampe aus der Ruhe mit konstanter Beschleunigung. Nach 4,0 m hat sie die Geschwindigkeit 6,0 m/s. Welche Geschwindigkeit hat sie nach 16 m?',
    correct: '12 m/s',
    wrong: ['24 m/s', '18 m/s', '36 m/s'],
    explanation:
      'Aus v² = 2 · a · s folgt v² ∝ s, also v ∝ √s. Vierfacher Weg ergibt die doppelte Geschwindigkeit: 2 · 6,0 m/s = 12 m/s. Die Geschwindigkeit wächst also nicht proportional zum Weg.',
    fachwissen: FW_BE.zeitlos,
  }),
  mc({
    key: 'be-mc-weg-nach-dreifacher-zeit',
    q: 'Ein Schlitten startet aus der Ruhe und wird konstant beschleunigt. In den ersten 2,0 s legt er 3,0 m zurück. Welche Strecke hat er nach insgesamt 6,0 s zurückgelegt?',
    correct: '27 m',
    wrong: ['9,0 m', '18 m', '81 m'],
    explanation:
      'Aus der Ruhe gilt s = ½ · a · t², also s ∝ t². Dreifache Zeit ergibt den neunfachen Weg: 9 · 3,0 m = 27 m. In den letzten 4,0 s kommen dabei 24 m hinzu. Eine einfache Verdreifachung des Weges gilt nur bei konstanter Geschwindigkeit.',
    fachwissen: FW_BE.gleichungen,
  }),
)

// ─── 3) F = m · a: mehrere Kräfte, schiefe Ebene mit Reibung, gekoppelte Körper ─

const FW_KR = {
  fma: fw(
    'Das Grundgesetz F_res = m · a gilt für den ganzen Körper; F_res ist die Summe aller angreifenden Kräfte. Bei geradliniger Bewegung legt man eine Achse in Bewegungsrichtung fest und zählt Kräfte in dieser Richtung positiv, Kräfte dagegen negativ.',
  ),
  gekoppelt: fw(
    'Bei gekoppelten Körpern, die sich gemeinsam bewegen, haben alle dieselbe Beschleunigung. Man wendet F_res = m · a zuerst auf das Gesamtsystem an und dann auf einen einzelnen Körper, um die Kraft zwischen den Körpern zu bestimmen.',
  ),
  ebene: fw(
    'Auf der schiefen Ebene mit dem Neigungswinkel α gilt für die Gewichtskraft F_G = m · g die Zerlegung F_H = m · g · sin α (parallel zur Ebene) und F_N = m · g · cos α (senkrecht zur Ebene). Die Gleitreibungskraft ist F_R = μ · F_N und wirkt der Bewegung entgegen.',
  ),
  rolle: fw(
    'Ein masseloser Faden über eine reibungsfreie Rolle überträgt eine Kraft unverändert und lenkt sie um. Die Gewichtskraft des hängenden Körpers beschleunigt das gesamte System aus allen verbundenen Körpern.',
  ),
  haft: fw(
    'Die Haftreibungskraft passt sich der angreifenden Kraft an, kann aber höchstens F_H,max = μ_H · F_N betragen. Ein Körper beginnt zu rutschen, sobald die Hangabtriebskraft diesen Grenzwert überschreitet.',
  ),
  haftkraft: fw(
    'Für die Haftreibungskraft gilt die Ungleichung F_Haft ≤ μ_H · F_N. Ein ruhender Körper befindet sich im Kräftegleichgewicht: Die Summe aller Kräfte auf ihn ist null.',
  ),
  vorgehen: fw(
    'Gekoppelte Körper untersucht man, indem man zuerst das Gesamtsystem betrachtet und dann jeden Körper einzeln. Jedes Mal setzt man F_res = m · a an und achtet darauf, welche Kräfte am gewählten Körper angreifen.',
  ),
  systeme: fw(
    'Für jede Anordnung stellt man zuerst die Kräfte in Bewegungsrichtung auf und teilt die Summe durch die gesamte bewegte Masse. Kräfte, die nur zwischen den Körpern des Systems wirken, treten in dieser Summe nicht auf.',
  ),
} as const

const kraft: Topic['generate'] = mixedVariants(
  val({
    key: 'kr-faden-zwei-wagen',
    q: 'Zwei Rollwagen (m₁ = 2,0 kg vorn, m₂ = 3,0 kg hinten) sind durch einen Faden verbunden und stehen auf einer waagerechten, reibungsfreien Bahn. Am vorderen Wagen zieht eine konstante waagerechte Kraft von 10 N in Fahrtrichtung. Wie groß ist die Kraft im Faden?',
    value: 6,
    unit: 'N',
    explanation:
      'Beide Wagen bewegen sich gemeinsam: a = F / (m₁ + m₂) = 10 N : 5,0 kg = 2,0 m/s². Der Faden muss nur den hinteren Wagen beschleunigen: F_Faden = m₂ · a = 3,0 kg · 2,0 m/s² = 6,0 N. Kontrolle am vorderen Wagen: 10 N − 6,0 N = 4,0 N = m₁ · a.',
    fachwissen: FW_KR.gekoppelt,
  }),
  mc({
    key: 'kr-faden-warum-kleiner',
    q: 'Zwei Wagen sind durch einen Faden verbunden und stehen auf einer reibungsfreien Bahn. Am vorderen Wagen zieht eine Kraft von 10 N. Warum ist die Kraft im Faden kleiner als 10 N?',
    correct:
      'Der Faden beschleunigt nur den hinteren Wagen; der Rest der Kraft den vorderen.',
    wrong: [
      'Der Faden dehnt sich und verbraucht dabei einen Teil der Kraft.',
      'Die Kraft nimmt mit jedem Zentimeter Faden ab, weil der Faden Reibung erzeugt.',
      'Der hintere Wagen zieht mit einer eigenen Kraft zurück und hebt einen Teil der Zugkraft auf.',
    ],
    explanation:
      'Die äußere Kraft muss die Masse beider Wagen beschleunigen, die Fadenkraft nur die Masse des hinteren Wagens. Deshalb ist die Fadenkraft nur ein Teil der äußeren Kraft, nämlich der Massenanteil m₂ / (m₁ + m₂). Ein masseloser Faden verbraucht keine Kraft.',
    fachwissen: FW_KR.gekoppelt,
  }),
  val({
    key: 'kr-atwood-wagen-gewicht',
    q: 'Ein Wagen (Masse 0,80 kg) steht auf einem waagerechten Tisch und ist über einen Faden und eine reibungsfreie Rolle mit einem Wägestück (Masse 0,20 kg) verbunden, das senkrecht herabhängt. Der Wagen rollt ohne Reibung (g = 9,81 m/s²). Wie groß ist die Beschleunigung des Wagens?',
    value: 1.96,
    unit: 'm/s²',
    eps: 0.03,
    explanation:
      'Die Gewichtskraft des Wägestücks 0,20 kg · 9,81 m/s² = 1,962 N beschleunigt beide Körper: a = F / (m₁ + m₂) = 1,962 N : 1,00 kg ≈ 1,96 m/s². Die Beschleunigung ist deutlich kleiner als g, weil auch der Wagen mitbeschleunigt wird.',
    fachwissen: FW_KR.rolle,
  }),
  cause({
    key: 'kr-cause-rolle-aenderungen',
    q: 'Ein Wagen wird über eine Rolle von einem herabhängenden Wägestück gezogen (reibungsfrei). Ordne jeder einzelnen Änderung die Folge für die Beschleunigung zu.',
    pairs: [
      [
        'Das hängende Wägestück wird schwerer.',
        'Die Beschleunigung wird größer, bleibt aber kleiner als g.',
      ],
      [
        'Die Masse des Wagens wird verdoppelt.',
        'Die Beschleunigung nimmt ab, sinkt aber nicht auf die Hälfte.',
      ],
      [
        'Die maximale Haftreibungskraft des Wagens ist größer als die Gewichtskraft des Wägestücks.',
        'Das System bleibt in Ruhe.',
      ],
    ],
    extra: 'Die Beschleunigung wird größer als g.',
    leftTitle: 'Änderung',
    rightTitle: 'Folge',
    explanation:
      'Es gilt a = m₂ · g / (m₁ + m₂). Ein größeres m₂ vergrößert den Bruch, er bleibt aber unter 1, also a < g. Bei doppeltem m₁ wächst der Nenner weniger als auf das Doppelte, a sinkt also weniger als auf die Hälfte. Ist die Haftreibung größer als die ziehende Kraft, entsteht keine Bewegung. a > g wäre nur bei einer zusätzlichen Kraft nach unten möglich.',
    fachwissen: FW_KR.rolle,
  }),
  val({
    key: 'kr-ebene-reibung-kiste',
    q: 'Eine Holzkiste (Masse 20 kg) rutscht eine Rampe mit der Neigung 30° hinab. Die Gleitreibungszahl beträgt 0,20 (sin 30° = 0,500; cos 30° = 0,866; g = 9,81 m/s²). Wie groß ist ihre Beschleunigung?',
    value: 3.21,
    unit: 'm/s²',
    eps: 0.03,
    explanation:
      'Hangabtriebskraft: F_H = m · g · sin α = 20 kg · 9,81 m/s² · 0,500 = 98,1 N. Normalkraft: F_N = m · g · cos α = 169,9 N. Gleitreibung: F_R = 0,20 · 169,9 N = 34,0 N. Die resultierende Kraft ist 98,1 N − 34,0 N = 64,1 N, also a = 64,1 N : 20 kg ≈ 3,21 m/s². Die Masse kürzt sich: a = g · (sin α − μ · cos α).',
    fachwissen: FW_KR.ebene,
  }),
  mc({
    key: 'kr-mc-ebene-masse-unabhaengig',
    q: 'Zwei Kisten aus demselben Material (Masse 5 kg bzw. 20 kg) rutschen gleichzeitig von der Oberkante derselben rauen Rampe los. Welche Aussage über die Ankunft an der Unterkante stimmt?',
    correct: 'Beide kommen gleichzeitig an, denn die Masse kürzt sich aus der Beschleunigung heraus.',
    wrong: [
      'Die schwerere Kiste kommt zuerst an, weil ihre Hangabtriebskraft größer ist.',
      'Die leichtere Kiste kommt zuerst an, weil auf sie weniger Reibung wirkt.',
      'Die schwerere Kiste kommt zuerst an, weil sie mehr Schwung bekommt.',
    ],
    explanation:
      'Hangabtriebskraft und Gleitreibungskraft sind beide proportional zur Masse: m · g · sin α − μ · m · g · cos α = m · a. Die Masse kürzt sich, a = g · (sin α − μ · cos α) ist für beide gleich. Bei gleicher Beschleunigung und gleichem Weg ist auch die Zeit gleich.',
    fachwissen: FW_KR.ebene,
  }),
  multi({
    key: 'kr-multi-rauhe-ebene',
    q: 'Eine Kiste rutscht eine raue schiefe Ebene (Neigung α, Gleitreibungszahl μ) hinab. Welche Aussagen sind richtig?',
    correct: [
      'Die Normalkraft ist kleiner als die Gewichtskraft.',
      'Die Gleitreibungskraft ist proportional zur Normalkraft.',
      'Die Beschleunigung hängt nicht von der Masse der Kiste ab.',
    ],
    wrong: [
      'Die Gleitreibungskraft ist proportional zur Auflagefläche der Kiste.',
      'Die Hangabtriebskraft kommt als zusätzliche Kraft zur Gewichtskraft hinzu.',
    ],
    explanation:
      'Die Normalkraft ist F_N = m · g · cos α und damit kleiner als m · g. Die Gleitreibung beträgt μ · F_N und hängt nicht von der Auflagefläche ab. Die Hangabtriebskraft ist kein zusätzlicher Anteil, sondern der Anteil der Gewichtskraft parallel zur Ebene. Die Masse kürzt sich aus a = g · (sin α − μ · cos α).',
    fachwissen: FW_KR.ebene,
  }),
  val({
    key: 'kr-grenzwinkel-haftreibung',
    q: 'Ein Brett wird langsam angehoben. Eine Kiste auf dem Brett beginnt zu rutschen, sobald die Hangabtriebskraft die maximale Haftreibungskraft überschreitet. Die Haftreibungszahl zwischen Kiste und Brett beträgt 0,70. Bei welchem Neigungswinkel beginnt die Kiste zu rutschen? Gib den Winkel in Grad an.',
    value: 35,
    unit: '°',
    eps: 0.5,
    explanation:
      'Die Grenze ist erreicht, wenn m · g · sin α = μ_H · m · g · cos α gilt. Daraus folgt tan α = μ_H = 0,70 und α = tan⁻¹(0,70) ≈ 35°. Die Masse der Kiste spielt keine Rolle.',
    fachwissen: FW_KR.haft,
  }),
  mc({
    key: 'kr-mc-haftkraft-waehrend-anheben',
    q: 'Eine Kiste ruht auf einem Brett, dessen Neigung langsam vergrößert wird. Solange die Kiste noch ruht: Wie verhält sich die Haftreibungskraft?',
    correct: 'Sie wächst mit dem Winkel und ist immer genauso groß wie die Hangabtriebskraft.',
    wrong: [
      'Sie bleibt konstant bei μ_H · m · g, solange die Kiste ruht.',
      'Sie nimmt ab, weil die Normalkraft mit wachsendem Winkel kleiner wird.',
      'Sie ist null, solange die Kiste ruht, und tritt erst beim Rutschen auf.',
    ],
    explanation:
      'Im Ruhezustand ist die resultierende Kraft null: Die Haftreibungskraft hält der Hangabtriebskraft m · g · sin α das Gleichgewicht und wächst daher mit dem Winkel. Der Maximalwert μ_H · F_N sinkt zwar mit cos α, wird aber erst beim Grenzwinkel erreicht.',
    fachwissen: FW_KR.haftkraft,
  }),
  val({
    key: 'kr-skifahrer-mehrere-kraefte',
    q: 'Ein Skifahrer (75 kg) fährt einen Hang mit 15° Neigung hinab (sin 15° = 0,259; cos 15° = 0,966; g = 9,81 m/s²). Die Gleitreibungszahl der Skier beträgt 0,05, der Luftwiderstand zusätzlich 30 N. Wie groß ist seine Beschleunigung?',
    value: 1.67,
    unit: 'm/s²',
    eps: 0.03,
    explanation:
      'Gewichtskraft: 75 kg · 9,81 m/s² = 735,75 N. Hangabtriebskraft: 735,75 N · 0,259 = 190,6 N. Gleitreibung: 0,05 · 735,75 N · 0,966 = 35,5 N. Die resultierende Kraft ist 190,6 N − 35,5 N − 30 N = 125,1 N, also a = 125,1 N : 75 kg ≈ 1,67 m/s².',
    fachwissen: FW_KR.fma,
  }),
  val({
    key: 'kr-traktor-deichsel',
    q: 'Ein Traktor (3 000 kg) zieht einen Anhänger (2 000 kg) auf waagerechter Straße. Die Antriebskraft der Räder beträgt 12,5 kN, die Rollreibung am Traktor 1,5 kN und am Anhänger 1,0 kN. Welche Kraft übt die Zugdeichsel auf den Anhänger aus? Gib sie in kN an.',
    value: 5,
    unit: 'kN',
    explanation:
      'Gesamtsystem: F_res = 12,5 kN − 1,5 kN − 1,0 kN = 10,0 kN, also a = 10 000 N : 5 000 kg = 2,0 m/s². Am Anhänger gilt F_Deichsel − 1,0 kN = m_A · a = 2 000 kg · 2,0 m/s² = 4,0 kN. Also ist F_Deichsel = 5,0 kN.',
    fachwissen: FW_KR.gekoppelt,
    eps: 0.05,
  }),
  kraftmesser({
    key: 'kr-kraftmesser-kanu-seil',
    mode: 'set',
    q: 'Ein Schlepper zieht ein Kanu (Gesamtmasse mit Besatzung 90 kg) an einem Seil, in das ein Kraftmesser eingebaut ist. Das Kanu soll gleichmäßig mit 0,50 m/s² beschleunigt werden; der Wasserwiderstand beträgt 25 N. Stelle am Kraftmesser die dafür nötige Seilkraft ein.',
    max: 100,
    majorStep: 10,
    minorStep: 2,
    value: 70,
    explanation:
      'Die resultierende Kraft auf das Kanu ist F_res = m · a = 90 kg · 0,50 m/s² = 45 N. Die Seilkraft muss zusätzlich den Wasserwiderstand ausgleichen: F_Seil = 45 N + 25 N = 70 N. Die Markierung gehört auf die Zahlenmarke 70 N.',
    fachwissen: FW_KR.fma,
  }),
  draw({
    key: 'kr-draw-a-f-reibung',
    q: 'Ein Körper der Masse 4,0 kg wird auf einer rauen Fläche von einer waagerechten Kraft F gezogen; die Gleitreibungskraft beträgt konstant 6,0 N. Zeichne die Beschleunigung a in Abhängigkeit von F für Zugkräfte von 6 N bis 18 N als Strecke in ein a-F-Diagramm (F in N waagerecht, a in m/s² senkrecht).',
    xMax: 20,
    yMax: 4,
    segments: [
      [
        [6, 0],
        [18, 3],
      ],
    ],
    solution: 'Strecke von (6|0) nach (18|3)',
    explanation:
      'Es gilt a = (F − 6,0 N) / 4,0 kg. Bei F = 6 N ist a = 0, bei F = 18 N ist a = 12 N : 4,0 kg = 3,0 m/s². Die Gerade beginnt auf der F-Achse bei der Reibungskraft (6|0) und steigt mit 1/m = 0,25 (m/s²)/N bis (18|3). Kleinere Kräfte als 6 N bewegen den Körper nicht.',
    fachwissen: FW_KR.fma,
    instruction: 'Zeichne eine Strecke von F = 6 N bis F = 18 N:',
  }),
  multi({
    key: 'kr-multi-gekoppelte-wagen',
    q: 'Zwei Wagen sind durch einen masselosen Faden verbunden und stehen auf einer reibungsfreien Bahn. Am vorderen Wagen zieht eine äußere Kraft. Welche Aussagen sind richtig?',
    correct: [
      'Beide Wagen haben dieselbe Beschleunigung, solange der Faden gespannt bleibt.',
      'Der Faden übt auf beide Wagen Kräfte mit gleichem Betrag aus.',
      'Die Kraft im Faden ist kleiner als die äußere Zugkraft.',
    ],
    wrong: [
      'Der Wagen, an dem direkt gezogen wird, hat die größere Beschleunigung.',
      'Die Kraft im Faden ist größer als die äußere Zugkraft, weil der Faden die Kraft verstärkt.',
    ],
    explanation:
      'Bleibt der Faden gespannt, bewegen sich beide Wagen gemeinsam und haben dieselbe Beschleunigung. Nach dem Wechselwirkungsprinzip sind die Fadenkräfte auf beide Wagen gleich groß. Der Faden beschleunigt nur den hinteren Wagen, deshalb ist die Fadenkraft kleiner als die äußere Kraft, die beide beschleunigt.',
    fachwissen: FW_KR.vorgehen,
  }),
  mc({
    key: 'kr-mc-lok-kupplungen',
    q: 'Eine Lokomotive zieht zwei gleich schwere Wagen auf waagerechter Strecke, die Reibung wird vernachlässigt. Welche Kupplung trägt die größere Kraft?',
    correct: 'Die zwischen Lok und erstem Wagen, weil sie beide Wagen beschleunigen muss.',
    wrong: [
      'Die zwischen den beiden Wagen, weil dort zwei Wagen miteinander verbunden werden.',
      'Beide Kupplungen tragen gleich viel, denn jede zieht einen Wagen.',
      'Die zwischen den Wagen, weil sich die Kraft auf dem Weg nach hinten verstärkt.',
    ],
    explanation:
      'Die vordere Kupplung beschleunigt beide Wagen, trägt also F = 2 · m · a. Die hintere Kupplung beschleunigt nur den letzten Wagen, trägt also F = m · a, die Hälfte davon. Die Kupplungskräfte nehmen von vorn nach hinten ab.',
    fachwissen: FW_KR.systeme,
  }),
  pairs({
    key: 'kr-pairs-systeme-formel',
    q: 'Ordne jeder Anordnung die Gleichung für die Beschleunigung a zu.',
    pairs: [
      [
        'Zwei Wagen m₁ und m₂ sind gekoppelt, an m₁ zieht die Kraft F (ohne Reibung).',
        'a = F / (m₁ + m₂)',
      ],
      [
        'Wagen m₁ auf dem Tisch, über eine Rolle zieht das hängende Wägestück m₂ (ohne Reibung).',
        'a = m₂ · g / (m₁ + m₂)',
      ],
      ['Körper rutscht ohne Reibung eine Ebene mit dem Winkel α hinab.', 'a = g · sin α'],
      [
        'Körper rutscht mit Gleitreibungszahl μ eine Ebene mit dem Winkel α hinab.',
        'a = g · (sin α − μ · cos α)',
      ],
    ],
    extra: 'a = g · cos α',
    explanation:
      'Bei den gekoppelten Wagen beschleunigt die Kraft F beide Massen. Beim Wägestück an der Rolle zieht nur dessen Gewichtskraft m₂ · g, bewegt wird die Masse m₁ + m₂. Auf der reibungsfreien Ebene kürzt sich m aus m · g · sin α = m · a. Mit Reibung kommt −μ · m · g · cos α hinzu. Der Kosinus gehört zur Normalkraft, nicht zur Beschleunigung ohne Reibung.',
    fachwissen: FW_KR.systeme,
  }),
)

// ─── 4) Bewegungsdiagramme: s-t, v-t und a-t ineinander überführen ───────────

const FW_DI = {
  steigung: fw(
    'Die Steigung im s-t-Diagramm ist die Geschwindigkeit, die Steigung im v-t-Diagramm ist die Beschleunigung. Sie berechnet sich aus der Änderung der Größe auf der senkrechten Achse geteilt durch die Zeitspanne Δt.',
  ),
  flaeche: fw(
    'Die Fläche zwischen Graph und t-Achse im v-t-Diagramm ist die Ortsänderung Δs, im a-t-Diagramm die Geschwindigkeitsänderung Δv. Flächen unterhalb der t-Achse zählen negativ, weil sie eine Bewegung in die Gegenrichtung beschreiben.',
  ),
  mittel: fw(
    'Die mittlere Geschwindigkeit in einem Zeitabschnitt ist v̄ = Δs / Δt. Im s-t-Diagramm ist das die Steigung der Verbindungsstrecke zweier Punkte des Graphen.',
  ),
  achsen: fw(
    'In Bewegungsdiagrammen steht auf der waagerechten Achse die Zeit t. Auf der senkrechten Achse steht je nach Diagramm der Ort s, die Geschwindigkeit v oder die Beschleunigung a.',
  ),
  abschnitte: fw(
    'Besteht ein Diagramm aus geradlinigen Abschnitten, betrachtet man jeden Abschnitt einzeln: Ein waagerechter Abschnitt bedeutet, dass die Größe auf der senkrechten Achse konstant ist. Ein geneigter Abschnitt bedeutet eine konstante Änderungsrate.',
  ),
  umkehr: fw(
    'Ein Vorzeichenwechsel der Geschwindigkeit bedeutet eine Richtungsumkehr der Bewegung. Die Ortsänderung ist die Summe aller Teilflächen mit Vorzeichen, der zurückgelegte Weg die Summe der Beträge der Teilflächen.',
  ),
} as const

const diagramme: Topic['generate'] = mixedVariants(
  draw({
    key: 'di-draw-st-kurier',
    q: 'Ein Fahrradkurier startet bei s = 0 und fährt 4 s lang mit konstant 2,0 m/s, steht dann 2 s lang still und fährt danach 4 s lang mit konstant 3,0 m/s in dieselbe Richtung weiter. Zeichne sein s-t-Diagramm (t in s waagerecht, s in m senkrecht) als Streckenzug.',
    xMax: 10,
    yMax: 20,
    segments: [
      [
        [0, 0],
        [4, 8],
      ],
      [
        [4, 8],
        [6, 8],
      ],
      [
        [6, 8],
        [10, 20],
      ],
    ],
    solution: 'Strecken (0|0)–(4|8), (4|8)–(6|8) und (6|8)–(10|20)',
    explanation:
      'Die erste Fahrt endet bei s = 2,0 m/s · 4 s = 8 m: Strecke von (0|0) nach (4|8). Beim Halt bleibt s = 8 m konstant: waagerechte Strecke von (4|8) nach (6|8). Die letzte Fahrt führt um 3,0 m/s · 4 s = 12 m weiter auf s = 20 m: Strecke von (6|8) nach (10|20). Die Steigungen sind 2 m/s, 0 und 3 m/s.',
    fachwissen: FW_DI.abschnitte,
    instruction: 'Zeichne drei zusammenhängende Strecken:',
  }),
  mc({
    key: 'di-mc-st-nach-vt-roboter',
    q: 'Das s-t-Diagramm zeigt die Fahrt eines Lieferroboters auf einer geraden Strecke (t in s waagerecht, s in m senkrecht). Welche Beschreibung gehört zu seinem v-t-Diagramm?',
    visual: diagramScene(
      8,
      6,
      [
        [
          [0, 0],
          [3, 6],
          [5, 6],
          [8, 0],
        ],
      ],
      34,
    ),
    correct: 'v = +2 m/s von 0 bis 3 s, v = 0 von 3 s bis 5 s, v = −2 m/s von 5 s bis 8 s',
    wrong: [
      'v = +2 m/s von 0 bis 3 s, v = 0 von 3 s bis 5 s, v = +2 m/s von 5 s bis 8 s',
      'v steigt von 0 auf 6 m/s in 3 s, bleibt 2 s lang bei 6 m/s und sinkt in 3 s auf 0',
      'v = +6 m/s von 0 bis 3 s, v = 0 von 3 s bis 5 s, v = −6 m/s von 5 s bis 8 s',
    ],
    explanation:
      'Die Geschwindigkeit ist die Steigung des s-t-Graphen: von 0 bis 3 s sind das 6 m : 3 s = 2 m/s, von 3 s bis 5 s ist der Graph waagerecht (v = 0), von 5 s bis 8 s sinkt s um 6 m in 3 s, also v = −2 m/s. Das negative Vorzeichen bedeutet die Rückfahrt. Die Ortswerte dürfen nicht mit Geschwindigkeiten verwechselt werden.',
    fachwissen: FW_DI.steigung,
  }),
  val({
    key: 'di-vt-flaeche-strassenbahn',
    q: 'Das v-t-Diagramm zeigt die Fahrt einer Straßenbahn zwischen zwei Haltestellen (t in s waagerecht, v in m/s senkrecht). Welche Strecke legt sie in den 20 s zurück?',
    visual: diagramScene(
      20,
      12,
      [
        [
          [0, 0],
          [5, 10],
          [15, 10],
          [20, 0],
        ],
      ],
      24,
    ),
    value: 150,
    unit: 'm',
    explanation:
      'Die Strecke ist die Fläche unter dem Graphen. Anfahren (Dreieck, 0 bis 5 s): ½ · 5 s · 10 m/s = 25 m. Konstante Fahrt (Rechteck, 5 s bis 15 s): 10 s · 10 m/s = 100 m. Bremsen (Dreieck, 15 s bis 20 s): 25 m. Zusammen 150 m. Als Trapez: ½ · (20 s + 10 s) · 10 m/s = 150 m.',
    fachwissen: FW_DI.flaeche,
  }),
  draw({
    key: 'di-draw-at-strassenbahn',
    q: 'Eine Straßenbahn beschleunigt 5 s lang gleichmäßig aus dem Stand auf 10 m/s, fährt dann 10 s lang mit dieser Geschwindigkeit und bremst danach 5 s lang gleichmäßig bis zum Stillstand. Zeichne das a-t-Diagramm dieser Fahrt (t in s waagerecht, a in m/s² senkrecht) aus drei waagerechten Strecken.',
    xMax: 20,
    yMax: 3,
    yMin: -3,
    cellSize: 24,
    segments: [
      [
        [0, 2],
        [5, 2],
      ],
      [
        [5, 0],
        [15, 0],
      ],
      [
        [15, -2],
        [20, -2],
      ],
    ],
    solution: 'Strecken (0|2)–(5|2), (5|0)–(15|0) und (15|−2)–(20|−2)',
    explanation:
      'Beim Anfahren ist a = 10 m/s : 5 s = 2 m/s², von (0|2) bis (5|2). Bei konstanter Geschwindigkeit ist a = 0, die Strecke liegt auf der t-Achse von (5|0) bis (15|0). Beim Bremsen sinkt v um 10 m/s in 5 s, also a = −2 m/s², von (15|−2) bis (20|−2). Die Flächen +10 m/s und −10 m/s ergeben zusammen Δv = 0.',
    fachwissen: FW_DI.steigung,
    instruction: 'Zeichne drei waagerechte Strecken, die zu den drei Fahrabschnitten passen:',
  }),
  val({
    key: 'di-at-vt-motorrad',
    q: 'Das a-t-Diagramm zeigt die Beschleunigung eines Motorrads, das bei t = 0 aus der Ruhe anfährt (t in s waagerecht, a in m/s² senkrecht). Welche Geschwindigkeit hat es bei t = 8 s?',
    visual: diagramScene(
      8,
      4,
      [
        [
          [0, 3],
          [4, 3],
        ],
        [
          [4, 0],
          [6, 0],
        ],
        [
          [6, -2],
          [8, -2],
        ],
      ],
      34,
      -3,
    ),
    value: 8,
    unit: 'm/s',
    explanation:
      'Die Geschwindigkeitsänderung ist die Fläche zwischen Graph und t-Achse. Von 0 bis 4 s: 3 m/s² · 4 s = +12 m/s. Von 4 s bis 6 s ist a = 0, keine Änderung. Von 6 s bis 8 s: −2 m/s² · 2 s = −4 m/s. Mit v₀ = 0 ist v(8 s) = 12 m/s − 4 m/s = 8 m/s.',
    fachwissen: FW_DI.flaeche,
  }),
  click({
    key: 'di-click-st-kugel-rinne',
    q: 'Eine Kugel rollt aus der Ruhe mit der konstanten Beschleunigung 1,5 m/s² eine Rinne hinab (Start bei s = 0). Tippe im s-t-Diagramm (t in s waagerecht, s in m senkrecht) auf den Punkt für t = 4 s.',
    x: 4,
    y: 12,
    xMax: 6,
    yMax: 20,
    explanation:
      'Aus der Ruhe gilt s = ½ · a · t² = ½ · 1,5 m/s² · (4 s)² = 12 m. Der Punkt (4|12) liegt auf einem nach oben geöffneten Parabelast; im s-t-Diagramm wächst die Steigung ständig, weil die Geschwindigkeit zunimmt.',
    fachwissen: FW_DI.steigung,
  }),
  val({
    key: 'di-st-mittlere-geschwindigkeit',
    q: 'Das Diagramm zeigt Messpunkte einer Kugel auf einer Rampe (t in s waagerecht, s in m senkrecht). Die Gitterpunkte sind Messwerte, zwischen ihnen sind sie durch Strecken verbunden. Welche mittlere Geschwindigkeit hat die Kugel zwischen t = 4 s und t = 6 s?',
    visual: diagramScene(
      8,
      32,
      [
        [
          [0, 0],
          [2, 2],
          [4, 8],
          [6, 18],
          [8, 32],
        ],
      ],
      16,
    ),
    value: 5,
    unit: 'm/s',
    explanation:
      'Bei t = 4 s liest man s = 8 m ab, bei t = 6 s s = 18 m. Die mittlere Geschwindigkeit ist v̄ = Δs / Δt = (18 m − 8 m) / (6 s − 4 s) = 5 m/s. Zum Vergleich: Zwischen 0 s und 2 s beträgt sie nur 1 m/s, die Kugel wird also schneller.',
    fachwissen: FW_DI.mittel,
  }),
  val({
    key: 'di-vt-umkehr-hubwagen',
    q: 'Das v-t-Diagramm zeigt die Fahrt eines Hubwagens auf einer geraden Hallenbahn (t in s waagerecht, v in m/s senkrecht, positive Richtung nach rechts; Umkehr idealisiert ohne Übergangszeit). Wie weit ist der Hubwagen nach 6 s von seinem Startpunkt entfernt?',
    visual: diagramScene(
      6,
      4,
      [
        [
          [0, 3],
          [4, 3],
        ],
        [
          [4, -3],
          [6, -3],
        ],
      ],
      30,
      -4,
    ),
    value: 6,
    unit: 'm',
    explanation:
      'Von 0 bis 4 s fährt der Hubwagen mit +3 m/s: Δs = +12 m. Von 4 s bis 6 s fährt er mit −3 m/s zurück: Δs = −6 m. Die Verschiebung ist 12 m − 6 m = 6 m. Der zurückgelegte Weg ist dagegen 12 m + 6 m = 18 m.',
    fachwissen: FW_DI.umkehr,
  }),
  pairs({
    key: 'di-pairs-diagrammform-bewegung',
    q: 'Ordne jeder Diagrammform die passende Bewegung zu.',
    pairs: [
      ['v-t-Diagramm: Gerade mit positiver Steigung', 'Konstante positive Beschleunigung'],
      [
        's-t-Diagramm: nach oben geöffneter Parabelast ab dem Ursprung',
        'Gleichmäßige Beschleunigung aus der Ruhe',
      ],
      ['a-t-Diagramm: Linie auf der t-Achse (a = 0)', 'Konstante Geschwindigkeit'],
      [
        'v-t-Diagramm: fallende Gerade, die bei v > 0 beginnt und die t-Achse erreicht',
        'Gleichmäßiges Abbremsen bis zum Stillstand',
      ],
    ],
    extra: 'Die Geschwindigkeit nimmt gleichmäßig ab, die Beschleunigung ist null.',
    explanation:
      'Eine Gerade im v-t-Diagramm bedeutet konstante Beschleunigung, ihre Steigung ist a. Der Parabelast im s-t-Diagramm entsteht aus s = ½ · a · t². Auf der t-Achse im a-t-Diagramm ist a = 0, die Geschwindigkeit bleibt konstant. Die fallende Gerade im v-t-Diagramm ist ein gleichmäßiges Abbremsen; dabei ist die Beschleunigung negativ, also nicht null.',
    fachwissen: FW_DI.steigung,
  }),
  multi({
    key: 'di-multi-steigung-flaeche',
    q: 'Welche Aussagen über Bewegungsdiagramme gelten allgemein?',
    correct: [
      'Die Steigung im s-t-Diagramm ist die Geschwindigkeit.',
      'Die Steigung im v-t-Diagramm ist die Beschleunigung.',
      'Die Fläche zwischen Graph und t-Achse im v-t-Diagramm ist die Ortsänderung.',
      'Die Fläche zwischen Graph und t-Achse im a-t-Diagramm ist die Geschwindigkeitsänderung.',
    ],
    wrong: [
      'Die Fläche unter dem Graphen im s-t-Diagramm ist die Geschwindigkeit.',
      'Die Steigung im a-t-Diagramm ist die Geschwindigkeit.',
    ],
    explanation:
      'Jede Größe ist die Änderungsrate der vorigen: v = Δs / Δt, a = Δv / Δt. Umgekehrt sind Ortsänderung und Geschwindigkeitsänderung die Flächen unter v-t- bzw. a-t-Graph. Die Fläche im s-t-Diagramm hat keine Bedeutung als Geschwindigkeit, und die Steigung im a-t-Diagramm ist eine Änderungsrate der Beschleunigung, keine Geschwindigkeit.',
    fachwissen: FW_DI.achsen,
  }),
  sort({
    key: 'di-sort-beschleunigungsbetrag',
    q: 'Vier Wagen ändern ihre Geschwindigkeit gleichmäßig. Ordne sie nach dem Betrag ihrer Beschleunigung, beginne mit dem größten.',
    labels: [
      'Wagen C: v sinkt in 3 s von 18 m/s auf 0',
      'Wagen A: v steigt in 4 s von 0 auf 20 m/s',
      'Wagen B: v steigt in 2 s von 10 m/s auf 16 m/s',
      'Wagen D: v steigt in 3 s von 5 m/s auf 8 m/s',
    ],
    explanation:
      'Der Betrag der Beschleunigung ist der Betrag der Steigung im v-t-Diagramm: Wagen C 18 m/s : 3 s = 6 m/s², Wagen A 20 m/s : 4 s = 5 m/s², Wagen B 6 m/s : 2 s = 3 m/s² und Wagen D 3 m/s : 3 s = 1 m/s². Das Bremsen von Wagen C zählt mit dem Betrag.',
    fachwissen: FW_DI.steigung,
  }),
  mc({
    key: 'di-mc-vt-nulldurchgang',
    q: 'Das v-t-Diagramm einer Bewegung ist eine fallende Gerade, die von positiven zu negativen Werten verläuft und die t-Achse schneidet. Was bedeutet der Schnittpunkt mit der t-Achse?',
    correct:
      'Der Körper kehrt dort seine Bewegungsrichtung um; seine Beschleunigung bleibt unverändert.',
    wrong: [
      'Der Körper bleibt ab da in Ruhe, weil seine Geschwindigkeit null ist.',
      'Die Beschleunigung ist dort null, weil die Gerade die Achse schneidet.',
      'Der Körper hat dort seine größte Geschwindigkeit erreicht.',
    ],
    explanation:
      'Bei v = 0 wechselt das Vorzeichen der Geschwindigkeit: Der Körper kommt kurz zum Stillstand und bewegt sich danach in die Gegenrichtung. Die Steigung der Geraden, also die Beschleunigung, ändert sich am Schnittpunkt nicht. Ein dauerhaftes Ruhen würde der waagerechte Verlauf auf der t-Achse zeigen.',
    fachwissen: FW_DI.achsen,
  }),
  cause({
    key: 'di-cause-diagrammaenderung',
    q: 'Ordne jeder Veränderung eines Diagramms die Folge für die Bewegung zu.',
    pairs: [
      [
        'Die Gerade im v-t-Diagramm wird steiler (gleiche Richtung).',
        'Die Beschleunigung nimmt zu.',
      ],
      [
        'Die Gerade im s-t-Diagramm wird steiler.',
        'Die Geschwindigkeit ist größer.',
      ],
      [
        'Die a-t-Linie liegt eine Zeit lang unterhalb der t-Achse.',
        'Die Geschwindigkeit nimmt in dieser Zeit ab.',
      ],
    ],
    extra: 'Der zurückgelegte Weg nimmt ab.',
    leftTitle: 'Veränderung',
    rightTitle: 'Folge',
    explanation:
      'Die Steigung im v-t-Diagramm ist a: je steiler, desto größer die Beschleunigung. Die Steigung im s-t-Diagramm ist v: je steiler, desto schneller. Negative Werte im a-t-Diagramm bedeuten negative Fläche und damit eine Verringerung von v. Der zurückgelegte Weg nimmt dabei nicht ab, solange der Körper nicht umkehrt: Er wächst nur langsamer.',
    fachwissen: FW_DI.achsen,
  }),
  mc({
    key: 'di-mc-flaeche-at-diagramm',
    q: 'Eine Schülerin berechnet im a-t-Diagramm einer Bewegung die Fläche zwischen Graph und t-Achse für ein Zeitintervall. Welche Größe erhält sie?',
    correct: 'Die Änderung der Geschwindigkeit Δv in diesem Zeitintervall.',
    wrong: [
      'Die zurückgelegte Strecke Δs in diesem Zeitintervall.',
      'Die mittlere Beschleunigung in diesem Zeitintervall.',
      'Die resultierende Kraft während dieses Zeitintervalls.',
    ],
    explanation:
      'Die Einheit der Fläche ist m/s² · s = m/s, also die Einheit einer Geschwindigkeit. Die Fläche ist die Geschwindigkeitsänderung Δv. Für die Strecke bräuchte man die Fläche unter dem v-t-Graphen, für die Kraft zusätzlich die Masse.',
    fachwissen: FW_DI.achsen,
  }),
  mc({
    key: 'di-mc-st-immer-steiler',
    q: 'Im s-t-Diagramm einer Bewegung verläuft der Graph als Kurve, die immer steiler nach oben führt. Was folgt für die Bewegung?',
    correct: 'Die Geschwindigkeit nimmt zu, der Körper wird beschleunigt.',
    wrong: [
      'Die Geschwindigkeit ist konstant, nur der Weg wächst.',
      'Die Beschleunigung ist null, weil der Ort ständig zunimmt.',
      'Der Körper wird langsamer, weil sich der Graph krümmt.',
    ],
    explanation:
      'Die Steigung des s-t-Graphen ist die Geschwindigkeit. Wird der Graph steiler, wächst v, die Bewegung ist beschleunigt. Eine Gerade mit gleichbleibender Steigung würde dagegen eine konstante Geschwindigkeit und a = 0 bedeuten.',
    fachwissen: FW_DI.achsen,
  }),
)

// ─── 5) Senkrechter Wurf (Einblick): Steigzeit, Wurfhöhe, Symmetrie ──────────

const FW_WU = {
  allg: fw(
    'Beim senkrechten Wurf nach oben wirkt ohne Luftwiderstand nur die Gewichtskraft, die Beschleunigung ist konstant a = −g mit g = 9,81 m/s² (nach oben positiv gezählt). Es gelten v(t) = v₀ − g · t und h(t) = v₀ · t − ½ · g · t² mit der Höhe h über dem Abwurfort.',
  ),
  gipfel: fw(
    'Im höchsten Punkt ist die Geschwindigkeit momentan null. Aus v(t) = 0 folgt die Steigzeit t_S = v₀ / g, durch Einsetzen in h(t) die Wurfhöhe h_max = v₀² / (2 · g).',
  ),
  symmetrie: fw(
    'Ohne Luftwiderstand ist der Wurf symmetrisch: Aufstieg und Abstieg zwischen zwei gleichen Höhen dauern gleich lang, und in jeder Höhe hat der Körper beim Aufstieg und beim Abstieg den gleichen Geschwindigkeitsbetrag. Die Flugdauer bis zur Abwurfhöhe ist daher 2 · t_S.',
  ),
  diagramm: fw(
    'Im v-t-Diagramm ist der Wurf nach oben eine fallende Gerade mit der Steigung −g. Ihre Nullstelle liegt bei der Steigzeit, die Fläche zwischen Graph und t-Achse oberhalb der Achse ist die Steighöhe.',
  ),
  zeitlos: fw(
    'Ohne Zeitangabe verknüpft v² = v₀² − 2 · g · h die Geschwindigkeit v mit der Höhe h über dem Abwurfort. Die Gleichung gilt für den Aufstieg und für den Abstieg, denn v steht darin nur im Quadrat.',
  ),
  treffen: fw(
    'Zwei Körper treffen sich, wenn ihre Höhen zur selben Zeit übereinstimmen: h₁(t) = h₂(t). Setzt man die Bewegungsgleichungen beider Körper gleich, kann man prüfen, welche Terme sich aufheben.',
  ),
  luft: fw(
    'Beim Wurf in der Luft wirken die Gewichtskraft und der Luftwiderstand auf den Körper. Der Luftwiderstand hängt von der Geschwindigkeit und der Form des Körpers ab.',
  ),
  formeln: fw(
    'Beim senkrechten Wurf nach oben gelten (nach oben positiv gezählt, ohne Luftwiderstand) die Gleichungen v(t) = v₀ − g · t und h(t) = v₀ · t − ½ · g · t². Aus ihnen lassen sich Zeiten, Höhen und Geschwindigkeiten für beliebige Zeitpunkte bestimmen.',
  ),
  begriffe: fw(
    'Beim senkrechten Wurf nach oben unterscheidet man Steigzeit, Wurfhöhe und Flugdauer. Alle diese Größen hängen nur von der Abwurfgeschwindigkeit v₀ und dem Ortsfaktor g ab.',
  ),
  kraefte: fw(
    'Die Beschleunigung eines Körpers folgt aus der resultierenden Kraft nach a = F_res / m. Beim Wurf sind die Gewichtskraft m · g und gegebenenfalls der Luftwiderstand die Kräfte, die man berücksichtigen muss.',
  ),
} as const

const wurf: Topic['generate'] = mixedVariants(
  val({
    key: 'wu-steigzeit-tennisball',
    q: 'Ein Tennisball wird mit 15 m/s senkrecht nach oben abgeworfen (g = 9,81 m/s², Luftwiderstand vernachlässigt). Nach welcher Zeit erreicht er seinen höchsten Punkt?',
    value: 1.53,
    unit: 's',
    eps: 0.02,
    explanation:
      'Im höchsten Punkt ist v = 0. Aus v = v₀ − g · t folgt t_S = v₀ / g = 15 m/s : 9,81 m/s² ≈ 1,53 s. Die Höhe dort beträgt v₀² / (2 · g) = 225 m²/s² : 19,62 m/s² ≈ 11,5 m.',
    fachwissen: FW_WU.gipfel,
  }),
  val({
    key: 'wu-lichtschranke-gipfel',
    q: 'Eine Kugel wird senkrecht nach oben geworfen und passiert eine Lichtschranke zweimal: beim Aufstieg und beim Abstieg. Zwischen beiden Durchgängen vergehen 1,2 s. Wie viel Meter über der Lichtschranke liegt der höchste Punkt der Bahn (g = 9,81 m/s², Luftwiderstand vernachlässigt)?',
    value: 1.77,
    unit: 'm',
    eps: 0.02,
    explanation:
      'Wegen der Symmetrie dauert der Weg von der Lichtschranke zum höchsten Punkt halb so lang wie 1,2 s, also 0,60 s. Vom höchsten Punkt fällt die Kugel aus der Ruhe: h = ½ · g · t² = ½ · 9,81 m/s² · (0,60 s)² ≈ 1,77 m. Die Abwurfgeschwindigkeit muss man dafür nicht kennen.',
    fachwissen: FW_WU.symmetrie,
  }),
  val({
    key: 'wu-balkon-aufprall',
    q: 'Von einem 20 m hohen Balkon wird ein Ball mit 10 m/s senkrecht nach oben geworfen. Auf dem Rückweg fliegt er am Balkon vorbei und schlägt auf dem Boden auf (g = 9,81 m/s², Luftwiderstand vernachlässigt). Mit welcher Geschwindigkeit (Betrag) schlägt er auf?',
    value: 22.2,
    unit: 'm/s',
    eps: 0.1,
    explanation:
      'Aus der Symmetrie folgt: Auf Balkonhöhe hat der Ball beim Abstieg wieder den Betrag 10 m/s, jetzt nach unten. Danach fällt er 20 m. Es gilt v² = v₀² + 2 · g · h = (10 m/s)² + 2 · 9,81 m/s² · 20 m = 100 m²/s² + 392,4 m²/s² = 492,4 m²/s², also v ≈ 22,2 m/s.',
    fachwissen: FW_WU.zeitlos,
  }),
  val({
    key: 'wu-absprung-basketball',
    q: 'Eine Basketballspielerin springt senkrecht ab, ihr Schwerpunkt steigt dabei 0,80 m an (g = 9,81 m/s², Luftwiderstand vernachlässigt). Mit welcher Geschwindigkeit hat sie den Boden verlassen?',
    value: 3.96,
    unit: 'm/s',
    eps: 0.03,
    explanation:
      'Mit h_max = v₀² / (2 · g) folgt v₀ = √(2 · g · h_max) = √(2 · 9,81 m/s² · 0,80 m) = √15,7 m²/s² ≈ 3,96 m/s, das sind etwa 14 km/h. Die Flugzeit bis zum Gipfel ist t_S = v₀ / g ≈ 0,40 s.',
    fachwissen: FW_WU.gipfel,
  }),
  val({
    key: 'wu-treffen-fallender-ball',
    q: 'Aus 20 m Höhe wird ein Ball losgelassen. Im selben Moment wird vom Boden direkt darunter ein zweiter Ball mit 20 m/s senkrecht nach oben geworfen (Luftwiderstand vernachlässigt). Nach welcher Zeit begegnen sich die Bälle?',
    value: 1,
    unit: 's',
    explanation:
      'Mit nach oben positiver Höhe gilt h₁ = 20 m − ½ · g · t² für den fallenden Ball und h₂ = 20 m/s · t − ½ · g · t² für den geworfenen Ball. Der Term ½ · g · t² ist bei beiden gleich und fällt beim Gleichsetzen weg: 20 m = 20 m/s · t, also t = 1,0 s. Beide Bälle sind dann auf etwa 15,1 m Höhe.',
    fachwissen: FW_WU.treffen,
  }),
  val({
    key: 'wu-vt-lesen-steighoehe',
    q: 'Ein Körper wird auf der Erde senkrecht nach oben geworfen (Modellwert g = 10 m/s², kein Luftwiderstand). Das v-t-Diagramm zeigt die Bewegung bis zur Rückkehr zum Abwurfort (nach oben positiv; t in s waagerecht, v in m/s senkrecht). Wie hoch steigt der Körper über den Abwurfort?',
    visual: diagramScene(
      4,
      10,
      [
        [
          [0, 10],
          [4, -10],
        ],
      ],
      24,
      -10,
    ),
    value: 10,
    unit: 'm',
    explanation:
      'Die Gerade schneidet die t-Achse bei t = 2 s: Dort ist der höchste Punkt. Die Steighöhe ist die Fläche des Dreiecks oberhalb der t-Achse: ½ · 2 s · 10 m/s = 10 m. Das Dreieck unterhalb der Achse hat dieselbe Fläche, der Körper kehrt also nach 4 s zum Abwurfort zurück.',
    fachwissen: FW_WU.diagramm,
  }),
  draw({
    key: 'wu-draw-vt-planet',
    q: 'Auf einem Himmelskörper mit der Fallbeschleunigung 4,0 m/s² wird ein Stein mit 8,0 m/s senkrecht nach oben geworfen (nach oben positiv, kein Luftwiderstand). Zeichne sein v-t-Diagramm von t = 0 bis t = 4 s (t in s waagerecht, v in m/s senkrecht) als Strecke.',
    xMax: 4,
    yMax: 8,
    yMin: -8,
    segments: [
      [
        [0, 8],
        [4, -8],
      ],
    ],
    solution: 'Strecke von (0|8) nach (4|−8)',
    explanation:
      'Es gilt v = v₀ − g · t = 8,0 m/s − 4,0 m/s² · t. Bei t = 0 ist v = 8 m/s, bei t = 4 s ist v = −8 m/s. Die Gerade fällt gleichmäßig und schneidet die t-Achse bei t = 2 s, dem höchsten Punkt. Der Betrag der Endgeschwindigkeit ist gleich der Abwurfgeschwindigkeit.',
    fachwissen: FW_WU.formeln,
    instruction: 'Zeichne eine Strecke vom Anfangs- bis zum Endpunkt:',
  }),
  mc({
    key: 'wu-mc-hoehe-dreifaches-v0',
    q: 'Ein Ball steigt bei einem senkrechten Wurf mit 10 m/s Abwurfgeschwindigkeit 5 m hoch (Modellwert g = 10 m/s², kein Luftwiderstand). Wie hoch steigt er bei 30 m/s Abwurfgeschwindigkeit?',
    correct: '45 m',
    wrong: ['15 m', '30 m', '90 m'],
    explanation:
      'Aus h = v₀² / (2 · g) folgt h ∝ v₀². Dreifache Abwurfgeschwindigkeit ergibt die neunfache Höhe: 9 · 5 m = 45 m. Kontrolle: 900 m²/s² : 20 m/s² = 45 m. Die Steighöhe wächst nicht proportional zu v₀.',
    fachwissen: FW_WU.gipfel,
  }),
  mc({
    key: 'wu-mc-gipfel-beschleunigung',
    q: 'Ein Stein wird senkrecht nach oben geworfen und befindet sich im höchsten Punkt seiner Bahn (kein Luftwiderstand). Welche Aussage stimmt?',
    correct:
      'Seine Geschwindigkeit ist null, die Beschleunigung hat weiterhin den Betrag g und zeigt nach unten.',
    wrong: [
      'Geschwindigkeit und Beschleunigung sind beide null, deshalb verharrt er kurz an der Stelle.',
      'Seine Geschwindigkeit ist null, die Beschleunigung kehrt ihr Vorzeichen um und zeigt nach oben.',
      'Seine Geschwindigkeit ist null, die Gewichtskraft wird durch eine Aufwärtskraft ausgeglichen.',
    ],
    explanation:
      'Auf den Stein wirkt in jedem Moment nur die Gewichtskraft, die Beschleunigung ist daher überall −g. Im höchsten Punkt ist nur die Geschwindigkeit momentan null. Wäre auch a null, bliebe der Stein dauerhaft dort schweben. Beim Wechsel von v > 0 zu v < 0 ändert sich a nicht.',
    fachwissen: FW_WU.kraefte,
  }),
  mc({
    key: 'wu-mc-luftwiderstand-abstieg',
    q: 'Ein Ball wird senkrecht nach oben geworfen, diesmal mit Luftwiderstand. Warum dauert der Abstieg bis zur Abwurfhöhe länger als der Aufstieg?',
    correct:
      'Beim Aufstieg wirkt der Luftwiderstand nach unten, beim Abstieg nach oben; dann ist die Beschleunigung kleiner.',
    wrong: [
      'Die Gewichtskraft nimmt mit der Höhe ab, deshalb wird der Ball beim Abstieg weniger stark beschleunigt.',
      'Der Luftwiderstand wirkt nur beim Abstieg, weil der Ball dann schneller ist als beim Aufstieg.',
      'Beim Aufstieg wird der Ball von der Erde stärker angezogen als beim Abstieg.',
    ],
    explanation:
      'Der Luftwiderstand ist stets der Bewegung entgegengerichtet. Beim Aufstieg addiert er sich zur Gewichtskraft, a ist dann größer als g, der Ball wird schneller langsamer. Beim Abstieg zeigt er nach oben, a ist kleiner als g. Die Strecke ist gleich, die Abstiegsgeschwindigkeiten sind kleiner, also dauert der Abstieg länger. Die Symmetrie des Wurfs gilt nur ohne Luftwiderstand.',
    fachwissen: FW_WU.luft,
  }),
  multi({
    key: 'wu-multi-symmetrie-aussagen',
    q: 'Ein Ball wird senkrecht nach oben geworfen und fliegt ohne Luftwiderstand bis zur Abwurfhöhe zurück. Welche Aussagen sind richtig?',
    correct: [
      'Aufstieg und Abstieg dauern gleich lang.',
      'In jeder Höhe hat der Ball beim Aufstieg und beim Abstieg denselben Geschwindigkeitsbetrag.',
      'Beim Zurückkehren zur Abwurfhöhe hat der Ball den Betrag der Abwurfgeschwindigkeit.',
      'Bei doppelter Abwurfgeschwindigkeit wird die Steighöhe vervierfacht.',
    ],
    wrong: [
      'Im höchsten Punkt kehrt die Beschleunigung ihr Vorzeichen um.',
      'Der Abstieg dauert länger, weil die Gewichtskraft beim Abstieg zunimmt.',
    ],
    explanation:
      'Der Wurf ist zeitlich symmetrisch, weil a konstant ist. Daraus folgen gleiche Auf- und Abstiegszeit sowie gleiche Geschwindigkeitsbeträge in gleichen Höhen. Wegen h = v₀² / (2 · g) wird bei doppeltem v₀ die Höhe vervierfacht. Die Beschleunigung ändert ihr Vorzeichen nie, und die Gewichtskraft bleibt konstant.',
    fachwissen: FW_WU.formeln,
  }),
  cause({
    key: 'wu-cause-wurf-aenderungen',
    q: 'Ein Ball wird senkrecht nach oben geworfen (ohne Luftwiderstand). Ordne jeder einzelnen Änderung die Folge zu.',
    pairs: [
      [
        'Die Abwurfgeschwindigkeit wird verdoppelt.',
        'Die Steigzeit verdoppelt sich, die Wurfhöhe vervierfacht sich.',
      ],
      [
        'Derselbe Wurf findet auf dem Mond statt, wo g sechsmal kleiner ist.',
        'Steigzeit und Wurfhöhe sind jeweils sechsmal so groß.',
      ],
      [
        'Der Ball wird mit gleicher Geschwindigkeit aus einer um 1,5 m höheren Position abgeworfen.',
        'Die Steigzeit ist gleich, der höchste Punkt liegt 1,5 m höher.',
      ],
    ],
    extra: 'Die Steigzeit vervierfacht sich, die Wurfhöhe verdoppelt sich.',
    leftTitle: 'Änderung',
    rightTitle: 'Folge',
    explanation:
      'Aus t_S = v₀ / g und h_max = v₀² / (2 · g) folgt: Doppeltes v₀ verdoppelt t_S und vervierfacht h_max. Ein sechsmal kleineres g macht beide Größen sechsmal so groß. Eine höhere Abwurfposition verschiebt die ganze Bahn nach oben, ändert aber nichts an der Bewegung relativ zum Abwurfort.',
    fachwissen: FW_WU.gipfel,
  }),
  pairs({
    key: 'wu-pairs-formeln',
    q: 'Ordne jeder Größe beim senkrechten Wurf nach oben die passende Gleichung zu (Abwurfgeschwindigkeit v₀, Ortsfaktor g).',
    pairs: [
      ['Steigzeit bis zum höchsten Punkt', 't_S = v₀ / g'],
      ['Wurfhöhe über dem Abwurfort', 'h_max = v₀² / (2 · g)'],
      ['Flugdauer bis zur Rückkehr auf Abwurfhöhe', 't = 2 · v₀ / g'],
      ['Geschwindigkeit nach der Zeit t (nach oben positiv)', 'v = v₀ − g · t'],
    ],
    extra: 'h_max = v₀ · g / 2',
    explanation:
      'Aus v = 0 folgt t_S = v₀ / g. Einsetzen in h(t) = v₀ · t − ½ · g · t² ergibt h_max = v₀² / (2 · g). Die Flugdauer bis zur Rückkehr ist wegen der Symmetrie das Doppelte der Steigzeit. Die Gleichung h_max = v₀ · g / 2 stimmt dimensional nicht: m²/s³ statt m.',
    fachwissen: FW_WU.begriffe,
  }),
  sort({
    key: 'wu-sort-wurfhoehe-erde-mond',
    q: 'Vier Körper werden senkrecht nach oben geworfen. Auf dem Mond beträgt der Ortsfaktor 1,62 m/s², auf der Erde 9,81 m/s². Ordne die Würfe nach der erreichten Höhe über dem Abwurfort, beginne mit der größten.',
    labels: [
      'Erde, Abwurfgeschwindigkeit 10 m/s',
      'Mond, Abwurfgeschwindigkeit 4,0 m/s',
      'Erde, Abwurfgeschwindigkeit 8,0 m/s',
      'Mond, Abwurfgeschwindigkeit 3,0 m/s',
    ],
    explanation:
      'Mit h = v₀² / (2 · g): Erde, 10 m/s: 100 : 19,62 ≈ 5,10 m. Mond, 4,0 m/s: 16 : 3,24 ≈ 4,94 m. Erde, 8,0 m/s: 64 : 19,62 ≈ 3,26 m. Mond, 3,0 m/s: 9 : 3,24 ≈ 2,78 m. Der kleine Ortsfaktor des Mondes gleicht die kleinere Abwurfgeschwindigkeit fast aus.',
    fachwissen: FW_WU.gipfel,
  }),
  mc({
    key: 'wu-mc-flugdauer-symmetrie',
    q: 'Ein Handball steigt nach dem senkrechten Abwurf 1,8 s lang und wird dann auf Abwurfhöhe wieder aufgefangen (kein Luftwiderstand). Wie lange war er insgesamt unterwegs?',
    correct: '3,6 s',
    wrong: ['1,8 s', '2,5 s', '5,4 s'],
    explanation:
      'Auf- und Abstieg zwischen denselben Höhen dauern gleich lang: Der Abstieg dauert ebenfalls 1,8 s, insgesamt also 3,6 s. Man kann nebenbei die Abwurfgeschwindigkeit bestimmen: v₀ = g · t_S = 9,81 m/s² · 1,8 s ≈ 17,7 m/s.',
    fachwissen: FW_WU.formeln,
  }),
  multi({
    key: 'wu-multi-diagramme-wurf',
    q: 'Ein Stein wird senkrecht nach oben geworfen (nach oben positiv, kein Luftwiderstand). Welche Aussagen über seine Bewegungsdiagramme sind richtig?',
    correct: [
      'Das v-t-Diagramm ist eine fallende Gerade mit der Steigung −g.',
      'Das a-t-Diagramm ist eine waagerechte Linie bei a = −g.',
      'Das s-t-Diagramm ist ein nach unten geöffneter Parabelbogen mit dem Maximum bei der Steigzeit.',
    ],
    wrong: [
      'Das v-t-Diagramm hat im höchsten Punkt einen Knick.',
      'Das a-t-Diagramm springt im höchsten Punkt auf null.',
    ],
    explanation:
      'Die Beschleunigung ist die ganze Zeit −g, das a-t-Diagramm also eine waagerechte Linie unterhalb der t-Achse. Daraus folgt eine Gerade mit der Steigung −g im v-t-Diagramm, ohne Knick. Der Ort ist ein quadratischer Ausdruck in t: ein nach unten geöffneter Parabelbogen, dessen Scheitel bei v = 0 liegt.',
    fachwissen: FW_WU.formeln,
  }),
)

// ─── 6) Faraday-Käfig und Dipolfeld (Elektrostatik, qualitativ) ──────────────

const FW_FA = {
  leiter: fw(
    'In Metallen sind die Elektronen frei beweglich, die positiven Atomrümpfe sitzen fest im Gitter. Befindet sich ein Leiter im Gleichgewicht, bewegen sich die Ladungen nicht mehr.',
  ),
  influenz: fw(
    'Befindet sich ein Leiter in einem äußeren elektrischen Feld, wirkt auf seine beweglichen Elektronen eine Kraft. Die dadurch entstehende Ladungstrennung nennt man Influenz; die Gesamtladung des Leiters ändert sich dabei nicht, solange er isoliert ist.',
  ),
  erdung: fw(
    'Eine Verbindung zur Erde ist ein riesiger Ladungsvorrat: Elektronen können bei Bedarf in einen Leiter fließen oder aus ihm abfließen. Gleichnamige Ladungen stoßen sich ab, ungleichnamige ziehen sich an.',
  ),
  dipol: fw(
    'Ein elektrischer Dipol besteht aus zwei betragsgleichen Ladungen mit entgegengesetztem Vorzeichen im Abstand d. Feldlinien sind ein Modell, das Richtung und Stärke des Feldes zeigt; die Richtung der Feldlinie ist die Richtung der Kraft auf eine positive Probeladung.',
  ),
  elektroskop: fw(
    'Ein Elektroskop besteht aus einem Metallstab mit Kopf und einem beweglichen Zeiger. Gleichnamige Ladungen stoßen sich ab, deshalb zeigt der Ausschlag des Zeigers die Ladung auf dem Metallstab an.',
  ),
  ladung: fw(
    'Die Gesamtladung eines abgeschlossenen Systems bleibt erhalten. Berühren sich zwei gleiche Metallkugeln, verteilt sich die Ladung gleichmäßig auf beide. Die Elementarladung beträgt e = 1,602·10⁻¹⁹ C, die Ladung Q = N · e ist ein ganzzahliges Vielfaches davon.',
  ),
  feldlinien: fw(
    'Die Richtung einer Feldlinie ist an jedem Punkt die Richtung des elektrischen Feldes, also der Kraft auf eine positive Probeladung. Je dichter die Feldlinien liegen, desto stärker ist das Feld.',
  ),
} as const

const faraday: Topic['generate'] = mixedVariants(
  mc({
    key: 'fa-mc-influenz-kugel',
    q: 'Ein positiv geladener Glasstab wird einer isolierten, ungeladenen Metallkugel genähert, ohne sie zu berühren. Was geschieht in der Kugel?',
    correct:
      'Elektronen wandern zum Stab hin; die abgewandte Seite verarmt an Elektronen, die Kugel bleibt insgesamt neutral.',
    wrong: [
      'Positive Ladungen gehen vom Stab durch die Luft in die Kugel über und laden die Kugel insgesamt positiv auf.',
      'Die positiven Ladungen der Kugel wandern zum Stab hin, während die Elektronen an ihrem Platz bleiben.',
      'Nichts, denn Metall ist insgesamt neutral und ein Stab ohne Berührung kann keine Ladung in ihm bewegen.',
    ],
    explanation:
      'Der positive Stab zieht die beweglichen Elektronen der Kugel an. Auf der Stabseite entsteht ein Elektronenüberschuss, auf der abgewandten Seite bleiben unkompensierte positive Atomrümpfe zurück. Das ist Influenz. Die Ladung der Kugel insgesamt bleibt null, nach dem Entfernen des Stabs verteilen sich die Elektronen wieder gleichmäßig. Die positiven Atomrümpfe sind im Gitter fest.',
    fachwissen: FW_FA.influenz,
  }),
  sort({
    key: 'fa-sort-aufladen-influenz',
    q: 'Eine isolierte Metallkugel soll mit Hilfe eines positiv geladenen Stabes durch Influenz aufgeladen werden, ohne dass der Stab sie berührt. Bringe die Schritte in die richtige Reihenfolge.',
    labels: [
      'Den positiv geladenen Stab in die Nähe der isolierten Kugel bringen, ohne sie zu berühren.',
      'Die Kugel kurz mit der Erde verbinden, zum Beispiel mit dem Finger berühren.',
      'Die Verbindung zur Erde wieder lösen, während der Stab noch in der Nähe ist.',
      'Den Stab wieder entfernen.',
    ],
    explanation:
      'Der Stab verschiebt die Elektronen der Kugel zu seiner Seite. Bei der Erdung fließen Elektronen aus der Erde nach und gleichen den Mangel auf der abgewandten Seite aus. Löst man danach zuerst die Erdung, bleibt der Elektronenüberschuss auf der Kugel gefangen. Erst dann wird der Stab entfernt, und die Kugel ist insgesamt negativ geladen. Würde man den Stab vor der Erdung entfernen, wäre die Kugel wieder neutral.',
    fachwissen: FW_FA.erdung,
  }),
  pairs({
    key: 'fa-pairs-influenz-ergebnis',
    q: 'Ordne jedem Vorgehen an einer isolierten Metallkugel das Ergebnis zu.',
    pairs: [
      [
        'Ein positiver Stab wird genähert, die Kugel wird geerdet, dann zuerst die Erdung und danach der Stab entfernt.',
        'Die Kugel ist negativ geladen.',
      ],
      [
        'Ein negativer Stab wird genähert, die Kugel wird geerdet, dann zuerst die Erdung und danach der Stab entfernt.',
        'Die Kugel ist positiv geladen.',
      ],
      [
        'Ein positiver Stab wird der Kugel nur genähert und wieder entfernt, ohne Erdung.',
        'Die Kugel ist wieder neutral.',
      ],
      [
        'Ein negativer Stab berührt die Kugel kurz.',
        'Elektronen gehen auf die Kugel über, sie bleibt negativ geladen.',
      ],
    ],
    extra: 'Die Kugel trägt doppelt so viel Ladung wie der Stab.',
    explanation:
      'Beim positiven Stab fließen bei der Erdung Elektronen in die Kugel: Sie wird negativ. Beim negativen Stab werden Elektronen in die Erde abgedrängt: Die Kugel wird positiv. Ohne Erdung bleibt die Gesamtladung null, die Verschiebung geht nach dem Entfernen des Stabs zurück. Bei Berührung geht Ladung vom Stab auf die Kugel über, der Stab entlädt sich dabei teilweise.',
    fachwissen: FW_FA.erdung,
  }),
  mc({
    key: 'fa-mc-kaefig-feld-innen',
    q: 'Ein Käfig aus engmaschigem Metallnetz steht zwischen zwei entgegengesetzt geladenen Platten in einem starken, zeitlich konstanten elektrischen Feld. Wie ist das Feld im Inneren des Käfigs?',
    correct:
      'Es ist praktisch null, weil die verschobenen Ladungen im Netz das äußere Feld innen aufheben.',
    wrong: [
      'Es ist genauso stark wie außen, denn das elektrische Feld geht durch die Maschen des Netzes hindurch.',
      'Es ist doppelt so stark wie außen, weil das Metall das äußere Feld verstärkt.',
      'Es ist nur dann null, wenn der Käfig mit der Erde verbunden ist.',
    ],
    explanation:
      'Im Metall des Käfigs verschieben sich die Elektronen so lange, bis das von ihnen erzeugte Feld das äußere Feld im Inneren aufhebt. Dazu braucht es keine Erdung und keine geschlossene Wand: Bei engen Maschen genügt ein Netz. Das ist das Prinzip des Faradayschen Käfigs.',
    fachwissen: FW_FA.leiter,
  }),
  multi({
    key: 'fa-multi-kaefig-hohlleiter',
    q: 'Welche Aussagen über leere Hohlleiter und Käfige (keine Ladung im Hohlraum) im statischen Fall, geladen oder in einem äußeren Feld, sind richtig?',
    correct: [
      'Die Ladung eines geladenen leeren Hohlleiters sitzt auf der Außenfläche.',
      'An der Außenfläche stehen die Feldlinien senkrecht zur Oberfläche.',
      'Im Inneren eines geschlossenen Metallkäfigs ist das statische Feld praktisch null.',
    ],
    wrong: [
      'Der Käfig schirmt nur dann ab, wenn er mit der Erde verbunden ist.',
      'Im Inneren eines geladenen Hohlleiters ist das Feld stärker als außen.',
    ],
    explanation:
      'Gleichnamige Ladungen stoßen sich ab und weichen so weit wie möglich auseinander: auf die Außenfläche. Die Feldlinien stehen dort senkrecht, denn eine Komponente parallel zur Oberfläche würde die Elektronen weiter verschieben. Im Inneren ist das Feld null; eine Erdung ist für die Abschirmung nicht nötig.',
    fachwissen: FW_FA.leiter,
  }),
  pairs({
    key: 'fa-pairs-abschirmung-anwendungen',
    q: 'Ordne jeder Anwendung die Erklärung für ihre Abschirmung zu.',
    pairs: [
      [
        'Ein Metallnetz um ein empfindliches Elektrometer im Praktikum',
        'Es umschließt das Gerät wie ein Käfig, äußere Felder erreichen es kaum.',
      ],
      [
        'Ein geschlossener Metallbehälter mit leerem Hohlraum steht neben einem geladenen Stab',
        'Die Ladungen im Metall verschieben sich so, dass im Hohlraum das Feld des Stabs verschwindet.',
      ],
      [
        'Die Metallfolie eines Antistatikbeutels für Elektronikbauteile',
        'Die Folie umgibt das Bauteil allseitig, äußere Ladungen können es nicht aufladen.',
      ],
      [
        'Ein Messraum, dessen Wände mit Metallgitter ausgekleidet sind',
        'Das Gitter hält äußere elektrische Felder von den empfindlichen Messgeräten fern.',
      ],
    ],
    extra: 'Der Kunststoffmantel isoliert so gut, dass keine Ladung auf die Außenseite gelangt.',
    explanation:
      'In allen vier Fällen umgibt ein Leiter den zu schützenden Bereich. Seine beweglichen Elektronen verschieben sich so, dass das Feld im Inneren verschwindet, und Ladung bleibt auf der Außenseite. Die Aussage über den Kunststoffmantel stimmt nicht: Isolatoren schirmen elektrische Felder nicht ab, weil sich in ihnen keine Ladung frei verschiebt.',
    fachwissen: FW_FA.leiter,
  }),
  cause({
    key: 'fa-cause-elektroskop-annaehern',
    q: 'Ein ungeladenes Elektroskop wird mit einem geladenen Stab behandelt. Ordne jedem Vorgehen die Beobachtung zu.',
    pairs: [
      [
        'Der geladene Stab wird dem Kopf genähert, ohne ihn zu berühren, und wieder entfernt.',
        'Der Zeiger schlägt aus und fällt nach dem Entfernen des Stabs wieder zurück.',
      ],
      [
        'Der geladene Stab berührt den Kopf und wird dann entfernt.',
        'Der Zeiger bleibt auch nach dem Entfernen des Stabs ausgeschlagen.',
      ],
      [
        'Das Elektroskop steht in einem geschlossenen Drahtkäfig, der Stab wird von außen genähert.',
        'Der Zeiger zeigt keinen merklichen Ausschlag.',
      ],
    ],
    extra: 'Der Zeiger schlägt aus und bleibt danach nur ausgeschlagen, wenn der Stab positiv war.',
    leftTitle: 'Vorgehen',
    rightTitle: 'Beobachtung',
    explanation:
      'Beim Nähern verschiebt der Stab Elektronen im Elektroskop (Influenz): Zeiger und Metallstab werden gleichnamig geladen und stoßen sich ab. Nach dem Entfernen verteilen sich die Ladungen wieder, der Zeiger fällt zurück. Bei Berührung geht Ladung auf das Elektroskop über und bleibt. Im geschlossenen Drahtkäfig ist das Feld des Stabes im Inneren praktisch null, daher gibt es keine Influenz. Das Vorzeichen des Stabs spielt für diese Beobachtungen keine Rolle.',
    fachwissen: FW_FA.elektroskop,
  }),
  mc({
    key: 'fa-mc-elektroskop-negativer-stab',
    q: 'Einem ungeladenen Elektroskop wird ein negativ geladener Kunststoffstab genähert, ohne den Kopf zu berühren. Der Zeiger schlägt aus. Was geschieht im Elektroskop?',
    correct:
      'Elektronen werden vom Kopf weg in Metallstab und Zeiger gedrückt; beide sind gleichnamig geladen und stoßen sich ab.',
    wrong: [
      'Elektronen springen vom Kunststoffstab durch die Luft auf den Zeiger über und laden ihn durch Berührung auf.',
      'Positive Ladungen wandern vom Kopf in den Zeiger und stoßen sich dort gegenseitig von der Stange ab.',
      'Zeiger und Metallstab sind ungleichnamig geladen und ziehen sich an; der Zeiger legt sich an den Metallstab.',
    ],
    explanation:
      'Der negative Stab stößt die Elektronen des Elektroskops ab; sie wandern vom Kopf zum unteren Ende von Metallstab und Zeiger. Dort sind beide nun negativ geladen und stoßen sich ab, der Zeiger schlägt aus. Am Kopf bleibt ein Elektronenmangel zurück. Ladung geht dabei weder durch die Luft über, noch wandern positive Atomrümpfe.',
    fachwissen: FW_FA.elektroskop,
  }),
  val({
    key: 'fa-val-ladungsteilung-kugeln',
    q: 'Eine Metallkugel A trägt die Ladung −9,0 nC. Zwei weitere, gleich große Metallkugeln B und C sind ungeladen und isoliert aufgestellt. A berührt zuerst B und wird von ihr getrennt, danach berührt A die Kugel C und wird auch von ihr getrennt. Welchen Betrag hat die Ladung auf A zuletzt? Gib den Betrag in nC an.',
    value: 2.25,
    unit: 'nC',
    explanation:
      'Bei der Berührung teilen sich die Ladungen gleichmäßig auf zwei gleiche Kugeln auf. Nach der Berührung mit B trägt A noch −9,0 nC : 2 = −4,5 nC, nach der Berührung mit C noch −4,5 nC : 2 = −2,25 nC. Der Betrag ist 2,25 nC. B trägt −4,5 nC, C trägt −2,25 nC, zusammen wieder −9,0 nC.',
    fachwissen: FW_FA.ladung,
  }),
  bars({
    key: 'fa-balken-ladungsteilung-reihe',
    q: 'Eine Metallkugel trägt anfangs die Ladung −16 nC. Sie berührt nacheinander vier weitere, gleich große und zuvor ungeladene Kugeln und wird nach jeder Berührung wieder getrennt. Zeichne ein Säulendiagramm für den Betrag ihrer Ladung nach der 1., 2., 3. und 4. Berührung.',
    categories: ['1. Berührung', '2. Berührung', '3. Berührung', '4. Berührung'],
    data: [8, 4, 2, 1],
    yMax: 8,
    step: 1,
    yLabel: 'Betrag in nC',
    explanation:
      'Bei jeder Berührung mit einer neuen neutralen Kugel halbiert sich die Ladung: −16 nC → −8 nC → −4 nC → −2 nC → −1 nC. Die Beträge nach der 1. bis 4. Berührung sind also 8 nC, 4 nC, 2 nC und 1 nC.',
    fachwissen: FW_FA.ladung,
  }),
  val({
    key: 'fa-val-elektronenzahl',
    q: 'Eine Metallkugel trägt durch einen Elektronenüberschuss die Ladung −3,2 nC (1 nC = 10⁻⁹ C; Elementarladung e = 1,602·10⁻¹⁹ C). Wie viele überschüssige Elektronen sind das? Gib die Anzahl in Einheiten von 10¹⁰ an.',
    value: 2,
    unit: '· 10¹⁰',
    eps: 0.05,
    explanation:
      'Die Ladung ist Q = N · e, also N = Q / e = 3,2·10⁻⁹ C : 1,602·10⁻¹⁹ C ≈ 2,0·10¹⁰. Das sind etwa 20 Milliarden Elektronen, trotzdem ist die Ladung mit 3,2 nC winzig. Die Zahl ist ein Vielfaches der Elementarladung.',
    fachwissen: FW_FA.ladung,
  }),
  click({
    key: 'fa-click-dipol-kraftrichtung',
    q: 'Im Gitter sitzt eine positive Punktladung +Q bei (3|3) und eine gleich große negative Punktladung −Q bei (9|3). Eine kleine positive Probeladung +q befindet sich bei (6|5), genau über der Mitte zwischen den Ladungen. Tippe auf den Gitterpunkt, der ein Kästchen von +q entfernt in der Richtung der Kraft auf +q liegt.',
    x: 7,
    y: 5,
    xMax: 12,
    yMax: 8,
    markers: [
      { x: 3, y: 3, label: '+Q', color: '#d9534f' },
      { x: 9, y: 3, label: '−Q', color: '#0275d8' },
      { x: 6, y: 5, label: '+q' },
    ],
    explanation:
      'Die Ladung +Q stößt +q ab, die Kraft zeigt von (3|3) weg, also nach rechts und nach oben. Die Ladung −Q zieht +q an, die Kraft zeigt zu (9|3), also nach rechts und nach unten. Beide Kräfte sind gleich groß; die senkrechten Anteile heben sich auf, die waagerechten addieren sich. Die Kraft zeigt nach rechts, der Punkt ist (7|5). Auf der Mittelsenkrechten verlaufen die Feldlinien parallel zur Verbindungslinie von + nach −.',
    fachwissen: FW_FA.dipol,
  }),
  multi({
    key: 'fa-multi-dipol-feldlinien',
    q: 'Ein elektrischer Dipol besteht aus einer positiven und einer gleich großen negativen Punktladung. Welche Aussagen über sein Feldlinienbild sind richtig?',
    correct: [
      'Die Feldlinien beginnen auf der positiven und enden auf der negativen Ladung.',
      'In großer Entfernung vom Dipol ist das Feld viel schwächer als dicht an den Ladungen.',
      'Dort, wo die Feldlinien dichter liegen, ist das Feld stärker.',
    ],
    wrong: [
      'Eine Feldlinie ist die Bahn, auf der sich eine losgelassene Probeladung immer bewegt.',
      'In der Mitte zwischen den Ladungen ist das Feld null, weil sich die Wirkungen beider Ladungen aufheben.',
    ],
    explanation:
      'Feldlinien zeigen die Kraftrichtung auf eine positive Probeladung: Sie beginnen bei + und enden bei −. Ihre Dichte ist ein Maß für die Feldstärke; weit entfernt, wo die Linien weit auseinanderliegen, ist das Feld des Dipols schwach. Eine Probeladung folgt wegen ihrer Trägheit bei gekrümmten Feldlinien nicht der Feldlinie. In der Mitte zwischen den Ladungen zeigen beide Beiträge in dieselbe Richtung und addieren sich: Das Feld ist dort stark, nicht null.',
    fachwissen: FW_FA.dipol,
  }),
  sort({
    key: 'fa-sort-dipol-feldstaerke-orte',
    q: 'Ein elektrischer Dipol besteht aus +Q und −Q im Abstand d. Ordne vier Orte nach der Stärke des Feldes (Dichte der Feldlinien), beginne mit dem stärksten.',
    labels: [
      'Unmittelbar neben einer der beiden Ladungen (viel näher als d)',
      'In der Mitte der Verbindungslinie der beiden Ladungen',
      'Auf der Mittelsenkrechten im Abstand d von der Mitte',
      'Sehr weit entfernt vom Dipol (viel weiter als d)',
    ],
    explanation:
      'Dicht an einer Punktladung ist das Feld wegen des kleinen Abstands am stärksten. In der Mitte addieren sich die Felder beider Ladungen, deshalb ist es dort deutlich stärker als seitlich auf der Mittelsenkrechten, wo sie teilweise gegeneinander wirken und der Abstand zu beiden Ladungen größer ist. Sehr weit entfernt heben sich die Felder der beiden entgegengesetzten Ladungen fast auf: Das Feld ist am schwächsten.',
    fachwissen: FW_FA.feldlinien,
  }),
  mc({
    key: 'fa-mc-feldlinien-kreuzen',
    q: 'Warum können sich zwei Feldlinien eines elektrischen Feldes niemals schneiden?',
    correct:
      'Im Schnittpunkt hätte das Feld zwei verschiedene Richtungen; das Feld hat an jedem Ort aber genau eine.',
    wrong: [
      'Gleichnamige Feldlinien stoßen sich ab und halten deshalb immer Abstand zueinander.',
      'Feldlinien sind nur im Raum zwischen den Ladungen definiert und können dort nicht aufeinandertreffen.',
      'Beim Schnittpunkt würde die Feldstärke unendlich groß, was physikalisch nicht möglich ist.',
    ],
    explanation:
      'Eine Feldlinie gibt die Richtung der Kraft auf eine positive Probeladung an. Am Schnittpunkt müsste eine Probeladung gleichzeitig in zwei Richtungen beschleunigt werden, das ist unmöglich. Feldlinien sind ein Modell und stoßen sich nicht ab; die Feldstärke an einem Schnittpunkt wäre auch nicht unendlich, sondern mehrdeutig.',
    fachwissen: FW_FA.feldlinien,
  }),
  mc({
    key: 'fa-mc-leiteroberflaeche-senkrecht',
    q: 'Warum stehen die Feldlinien an der Oberfläche eines Leiters im statischen Fall senkrecht auf der Oberfläche?',
    correct:
      'Eine Feldkomponente entlang der Oberfläche würde Elektronen verschieben, bis sie verschwindet.',
    wrong: [
      'Feldlinien biegen sich an einer Oberfläche immer um, so wie Licht an einer Grenzfläche gebrochen wird.',
      'Im Metall bewegen sich die Elektronen nur senkrecht zur Oberfläche.',
      'Die Oberfläche eines Leiters ist stets positiv geladen und lenkt Feldlinien ab.',
    ],
    explanation:
      'Im Gleichgewicht ruhen die Ladungen. Gäbe es eine Feldkomponente entlang der Oberfläche, würde sie die frei beweglichen Elektronen so lange verschieben, bis die Komponente verschwunden ist. Übrig bleibt nur die Komponente senkrecht zur Oberfläche. Diese Eigenschaft ist die Grundlage der Abschirmung durch Leiter.',
    fachwissen: FW_FA.leiter,
  }),
)

// ─── Export ──────────────────────────────────────────────────────────────────

/**
 * Szenario-Gruppen: Aufgaben derselben Gruppe teilen eine Content-Identität (contentIds), damit
 * höchstens eine davon in einer Runde vorkommt (Regel 0c, uniqueRound.taskContentIds). Die
 * dedupeKeys bleiben verschieden. Jedes Thema behält danach mindestens 12 eindeutige Identitäten.
 */
const SCENARIO_GROUPS: Record<string, string> = {
  // gleichfoermig
  'ph:j11gkn:gf-faehre-abdrift': 'j11lb2-szenario-faehre-fluss',
  'ph:j11gkn:gf-faehre-folgen': 'j11lb2-szenario-faehre-fluss',
  'ph:j11gkn:gf-flugzeug-gesamtzeit': 'j11lb2-szenario-flugzeug-wind',
  'ph:j11gkn:gf-flugzeug-warum': 'j11lb2-szenario-flugzeug-wind',
  // beschleunigung
  'ph:j11gkn:be-aufholen-motorrad': 'j11lb2-szenario-motorrad-auto',
  'ph:j11gkn:be-aufholen-geschwindigkeit': 'j11lb2-szenario-motorrad-auto',
  // kraft
  'ph:j11gkn:kr-faden-zwei-wagen': 'j11lb2-szenario-faden-wagen',
  'ph:j11gkn:kr-faden-warum-kleiner': 'j11lb2-szenario-faden-wagen',
  'ph:j11gkn:kr-grenzwinkel-haftreibung': 'j11lb2-szenario-haftreibung',
  'ph:j11gkn:kr-mc-haftkraft-waehrend-anheben': 'j11lb2-szenario-haftreibung',
  // diagramme
  'ph:j11gkn:di-vt-flaeche-strassenbahn': 'j11lb2-szenario-strassenbahn',
  'ph:j11gkn:di-draw-at-strassenbahn': 'j11lb2-szenario-strassenbahn',
  // wurf
  'ph:j11gkn:wu-vt-lesen-steighoehe': 'j11lb2-szenario-vt-wurf-koerper',
  'ph:j11gkn:wu-draw-vt-planet': 'j11lb2-szenario-vt-wurf-koerper',
  // faraday
  'ph:j11gkn:fa-mc-influenz-kugel': 'j11lb2-szenario-influenz-kugel',
  'ph:j11gkn:fa-sort-aufladen-influenz': 'j11lb2-szenario-influenz-kugel',
  'ph:j11gkn:fa-pairs-influenz-ergebnis': 'j11lb2-szenario-influenz-kugel',
  'ph:j11gkn:fa-cause-elektroskop-annaehern': 'j11lb2-szenario-elektroskop',
  'ph:j11gkn:fa-mc-elektroskop-negativer-stab': 'j11lb2-szenario-elektroskop',
  'ph:j11gkn:fa-val-ladungsteilung-kugeln': 'j11lb2-szenario-ladungsteilung',
  'ph:j11gkn:fa-balken-ladungsteilung-reihe': 'j11lb2-szenario-ladungsteilung',
}

const withScenarioGroups =
  (gen: Topic['generate']): Topic['generate'] =>
  (rng) => {
    const task = gen(rng)
    const group = task.dedupeKey ? SCENARIO_GROUPS[task.dedupeKey] : undefined
    return group ? { ...task, contentIds: [...(task.contentIds ?? []), group] } : task
  }

export const PHYSIK_J11GK_LB2_NEU_GENERATORS: Record<string, Topic['generate']> = {
  'ph-j11gk-lb2-gleichfoermig': withScenarioGroups(gleichfoermig),
  'ph-j11gk-lb2-beschleunigung': withScenarioGroups(beschleunigung),
  'ph-j11gk-lb2-kraft': withScenarioGroups(kraft),
  'ph-j11gk-lb2-diagramme': withScenarioGroups(diagramme),
  'ph-j11gk-lb2-wurf': withScenarioGroups(wurf),
  'ph-j11gk-lb2-faraday': withScenarioGroups(faraday),
}
