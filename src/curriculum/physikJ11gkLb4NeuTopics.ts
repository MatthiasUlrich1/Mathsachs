/**
 * Physik Gymnasium Sachsen, JGS 11 Grundkurs, Lernbereich 4: Geladene Teilchen in elektrischen und
 * magnetischen Feldern.
 * Neu-Aufgabenbanken für bisher leere Themen (händisch formuliert; neu: true / released: false,
 * nur für Prüfer und Entwickler sichtbar).
 *
 * Diese Datei liefert Generatoren für alle IDs in PHYSIK_J11GK_LB4_NEU_TOPIC_IDS:
 *
 *   - ph-j11gk-lb4-kraft      F = q·E
 *   - ph-j11gk-lb4-ev         Energie im elektrischen Feld und Elektronenvolt
 *   - ph-j11gk-lb4-lorentz    Lorentzkraft (Einblick)
 *   - ph-j11gk-lb4-bahn       Bahnformen
 *   - ph-j11gk-lb4-millikan   Millikan-Versuch
 *   - ph-j11gk-lb4-ablenkung  Ablenkung im Querfeld und Beschleuniger
 *   - ph-j11gk-lb4-anwendung  Technische Anwendungen
 *
 * Handgeschriebene Geschwister (physik11gk.ts): ph-j11gk-lb4-felder und ph-j11gk-lb4-efeld (beide
 * auf denselben Generator "felder"). Dessen Szenarien (F = q·E mit q in ganzen Coulomb und E in
 * N/C, Lorentzkraft auf ein Proton bei v nach rechts und B in die Zeichenebene, "Lorentzkraft ist
 * null bei v parallel B", "senkrecht zu v und B", allgemeine Feldlinien-Aussagen) kommen hier nicht
 * vor; die Aufgaben dieser Datei arbeiten mit realistischen Größenordnungen (nC, kV/m, mT, fN) und
 * anderen Konstellationen.
 *
 * Abgrenzung (nur gelesen, nichts geändert):
 * - 11 LBW e (Elementarladung) und das handgeschriebene lbw-anwendungen (Kondensator/Spule) kommen
 *   nicht vor. Millikan wird hier nur als Versuch (Schwebemethode, Quantelung) behandelt.
 * - 11 LB2 faraday (Induktion) und K7 LB1 (Feldlinien in der Sek I) bleiben außen vor; Feldlinien
 *   erscheinen hier nur, soweit sie die Kraftrichtung auf Ladungen festlegen.
 * - Der Leistungskurs (11 LK/12 LK) behandelt dieselben Titel tiefer (relativistische Massen,
 *   Differentialgleichungen, Hall-Effekt quantitativ). Das wird nicht vorweggenommen: Rechnungen
 *   sind nichtrelativistisch (v höchstens ca. 7 % von c).
 *
 * Konventionen:
 * - Konstanten stehen in jeder Aufgabe: e = 1,602·10⁻¹⁹ C, m_e = 9,11·10⁻³¹ kg,
 *   m_p = 1,673·10⁻²⁷ kg, u = 1,661·10⁻²⁷ kg, g = 9,81 m/s² (physik11gk.ts rechnet in LB1 mit
 *   g = 10 m/s²; hier gilt wie im Auftrag g = 9,81 m/s²).
 * - Eingaben ohne Exponenten: Einheitenvorsätze (fN, mN, kV/m, MHz, keV) oder "10⁻¹⁹ C" als Teil der
 *   Einheit. Toleranz etwa 1,5 % des Sollwerts (gerundete Konstanten).
 * - Richtungsfragen: Blick von vorn auf die Zeichenebene, x nach rechts, y nach oben, "heraus" =
 *   auf den Betrachter zu, "hinein" = vom Betrachter weg. Lorentzkraft nach der Rechte-Hand-Regel
 *   (Daumen: Bewegung einer positiven Ladung bzw. technische Stromrichtung, Zeigefinger: B,
 *   Mittelfinger: Kraft); bei negativer Ladung kehrt sich die Kraft um.
 * - Das Koordinatengitter beschriftet die Achsen nur mit x und y: Größen und Einheiten stehen in
 *   der Frage.
 *
 * Regeln (docs/PHYSIK-GYM-AUSBAU-PLAN.md, physik-agent-regeln, physik-content-auftrag-p5):
 * - Alles bleibt neu: true / released: false (kein Thema der Oberstufe ist freigegeben); freigegebene
 *   Generatoren werden nicht angefasst. HAND_WRITTEN gewinnt bei Überschneidung.
 * - Grundkurs-Niveau (Formelsammlung Sek II); Leistungskurs-Tiefe (Integrale, Differentialgleichungen)
 *   nicht vorwegnehmen.
 * - Mindestens 12 unabhängige Identitäten je Thema (SCENARIO_GROUPS), eigener dedupeKey je Aufgabe
 *   (Präfix ph:j11gkn:), Einfachauswahl höchstens 35 %, Rechnen höchstens 50 %.
 * - Das vor dem Prüfen sichtbare Fachwissen nennt nie die konkrete Antwort.
 * Prüfen: npx vitest run physikNeuQuality -t "J11GK LB4"
 */
import type { Rng } from '../lib/rng'
import type { CoordinateScene } from '../lib/coordinateScene'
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

export const PHYSIK_J11GK_LB4_NEU_TOPIC_IDS: readonly string[] = [
  'ph-j11gk-lb4-kraft',
  'ph-j11gk-lb4-ev',
  'ph-j11gk-lb4-lorentz',
  'ph-j11gk-lb4-bahn',
  'ph-j11gk-lb4-millikan',
  'ph-j11gk-lb4-ablenkung',
  'ph-j11gk-lb4-anwendung',
]

// ─── lokale Helfer (nur in dieser Datei) ──────────────────────────────────────

/** dedupeKey-Präfix dieser Datei (Oberstufe, Grundkurs 11, Neu-Bank). */
const K = 'ph:j11gkn:'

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
  acceptForwardRay?: { from: { x: number; y: number }; through: { x: number; y: number } }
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
      ...(s.acceptForwardRay ? { acceptForwardRay: s.acceptForwardRay } : {}),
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
  tools: Array<'select' | 'point' | 'segment' | 'ray' | 'line' | 'delete'>
  solution: string
  why: string
  fw: string
  instruction: string
}

/** Strecke bzw. Gerade zeichnen (coordinateDrawTask). */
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

/** Strecke von (x1|y1) nach (x2|y2) als Lösungsszene. */
const segmentScene = (
  xRange: [number, number],
  yRange: [number, number],
  seg: { x1: number; y1: number; x2: number; y2: number },
): CoordinateScene => ({
  xRange,
  yRange,
  cellSize: 32,
  snap: 'integer',
  objects: [{ id: 'sol-1', kind: 'segment', ...seg }],
})

// ─── ph-j11gk-lb4-kraft: F = q·E ──────────────────────────────────────────────

const kraft: Topic['generate'] = mixedVariants(
  val({
    key: 'kraft-e-aus-u-d',
    q: 'Ein Plattenkondensator mit dem Plattenabstand 4,0 cm liegt an der Spannung 600 V. Das Feld zwischen den Platten wird als homogen angenommen. Wie groß ist seine Feldstärke? Gib das Ergebnis in kV/m an.',
    value: 15,
    unit: 'kV/m',
    why: 'Die Feldstärke ist E = U/d = 600 V / 0,040 m = 15 000 V/m = 15 kV/m.',
    fw: 'In einem homogenen Feld hat die elektrische Feldstärke überall denselben Betrag. Zwischen zwei Platten im Abstand d mit der Spannung U gilt E = U/d; die Einheit ist 1 V/m = 1 N/C.',
  }),
  val({
    key: 'kraft-elektron-fn',
    q: 'Zwischen zwei Platten herrscht ein homogenes elektrisches Feld der Stärke 12 kV/m. Wie groß ist der Betrag der Kraft auf ein Elektron? Gib das Ergebnis in fN an (1 fN = 10⁻¹⁵ N; e = 1,602·10⁻¹⁹ C).',
    value: 1.92,
    unit: 'fN',
    eps: 0.03,
    why: 'F = e · E = 1,602·10⁻¹⁹ C · 12 000 V/m = 1,92·10⁻¹⁵ N = 1,92 fN.',
    fw: 'Auf eine Ladung q wirkt im elektrischen Feld der Stärke E die Kraft F = q·E. Bei einem Elektron setzt man für q den Betrag der Elementarladung e ein.',
  }),
  val({
    key: 'kraft-kuegelchen-mn',
    q: 'Ein winziges Kügelchen trägt die Ladung 8,0 nC (1 nC = 10⁻⁹ C) und befindet sich in einem homogenen Feld der Stärke 25 kV/m. Wie groß ist der Betrag der elektrischen Kraft? Gib das Ergebnis in mN an.',
    value: 0.2,
    unit: 'mN',
    eps: 0.003,
    why: 'F = q · E = 8,0·10⁻⁹ C · 25 000 V/m = 2,0·10⁻⁴ N = 0,20 mN.',
    fw: 'Die Kraft auf eine Ladung im elektrischen Feld ist das Produkt aus Ladung und Feldstärke: F = q·E. Vorsätze müssen vor dem Einsetzen in Zehnerpotenzen umgerechnet werden (n = 10⁻⁹, k = 10³).',
  }),
  val({
    key: 'kraft-probeladung-e',
    q: 'Eine Probeladung von 2,0 nC (1 nC = 10⁻⁹ C) erfährt in einem homogenen Feld die Kraft 3,0 µN (1 µN = 10⁻⁶ N). Wie groß ist die Feldstärke an dieser Stelle? Gib das Ergebnis in kV/m an.',
    value: 1.5,
    unit: 'kV/m',
    eps: 0.02,
    why: 'E = F/q = 3,0·10⁻⁶ N / 2,0·10⁻⁹ C = 1500 N/C = 1500 V/m = 1,5 kV/m.',
    fw: 'Die Feldstärke ist über die Kraft auf eine Probeladung definiert: E = F/q. Sie hat die Einheit 1 N/C und ist ein Maß für die Stärke des Feldes an einem Ort.',
  }),
  meter({
    key: 'kraft-voltmeter-ablesen',
    q: 'Ein Netzgerät versorgt einen Plattenkondensator, dessen Platten 6,0 cm Abstand haben. Ein Voltmeter misst die Spannung zwischen den Platten. Lies die Spannung ab.',
    mode: 'read',
    min: 0,
    max: 500,
    majorStep: 100,
    minorStep: 10,
    unit: 'V',
    value: 340,
    range: 'Messbereich 0 … 500 V',
    solution: '340 V',
    why: 'Zwischen zwei Zahlenmarken (Abstand 100 V) liegen zehn Abschnitte, ein Teilstrich steht also für 10 V. Der Zeiger steht vier Teilstriche hinter der 300: 340 V. Daraus folgt die Feldstärke E = U/d = 340 V / 0,060 m ≈ 5,7 kV/m.',
    fw: 'Beim Ablesen eines Zeigerinstruments bestimmt man zuerst, wofür ein Teilstrich steht, und zählt dann ab der nächsten Zahlenmarke. Aus der abgelesenen Spannung und dem Plattenabstand folgt im homogenen Feld die Feldstärke mit E = U/d.',
  }),
  click({
    key: 'kraft-punkte-f-e',
    q: 'Ein Körper trägt die Ladung 3,0 nC. In einem Diagramm soll die Kraft F auf diesen Körper über der Feldstärke E dargestellt werden. Trage die Punkte für E = 1, 2 und 4 kV/m ein. Waagerechte Achse x: E in kV/m, senkrechte Achse y: F in µN.',
    points: [
      { x: 1, y: 3 },
      { x: 2, y: 6 },
      { x: 4, y: 12 },
    ],
    xRange: [0, 5],
    yRange: [0, 14],
    solution: 'Punkte (1 | 3), (2 | 6) und (4 | 12)',
    why: 'F = q · E: Bei E = 1 kV/m ist F = 3,0·10⁻⁹ C · 1000 V/m = 3,0 µN. Die Kraft ist proportional zur Feldstärke, deshalb ergeben sich 3 µN, 6 µN und 12 µN. Die Punkte liegen auf einer Ursprungsgeraden.',
    fw: 'Die Kraft auf eine feste Ladung hängt über F = q·E von der Feldstärke ab. Trägt man F über E auf, ergibt sich eine bestimmte Kurvenform, deren Steigung durch die Ladung festgelegt ist.',
    instruction: 'Tippe nacheinander die drei gesuchten Punkte im Koordinatensystem an:',
  }),
  draw({
    key: 'kraft-draw-e-x',
    q: 'Zwischen zwei Platten im Abstand 4 cm liegt die Spannung 200 V. Zeichne als Strecke, wie die Feldstärke E zwischen den Platten vom Ort x abhängt: von der linken Platte bei x = 0 bis zur rechten Platte bei x = 4. Waagerechte Achse x: Abstand von der linken Platte in cm, senkrechte Achse y: E in kV/m. Randeffekte werden vernachlässigt.',
    scene: segmentScene([0, 6], [0, 8], { x1: 0, y1: 5, x2: 4, y2: 5 }),
    tools: ['select', 'segment', 'delete'],
    solution: 'Waagerechte Strecke von (0 | 5) nach (4 | 5)',
    why: 'Die Feldstärke ist E = U/d = 200 V / 0,04 m = 5000 V/m = 5 kV/m. Im homogenen Feld ist sie an jedem Ort gleich, deshalb ist das E-x-Diagramm eine waagerechte Strecke in der Höhe 5 von x = 0 bis x = 4.',
    fw: 'Ein homogenes Feld hat an jedem Ort denselben Betrag und dieselbe Richtung der Feldstärke. Im Plattenkondensator berechnet man den Betrag aus Spannung und Plattenabstand.',
    instruction: 'Wähle das Werkzeug „Strecke“ und setze Anfangs- und Endpunkt der Strecke:',
  }),
  mc({
    key: 'kraft-gewichtskraft-elektron',
    q: 'Ein Elektron (Masse 9,11·10⁻³¹ kg, g = 9,81 m/s²) fliegt durch ein homogenes elektrisches Feld der Stärke 12 kV/m. Seine Gewichtskraft beträgt nur etwa 8,9·10⁻³⁰ N. Warum darf man sie bei der Berechnung der Bahn vernachlässigen?',
    right: 'Die elektrische Kraft ist um viele Größenordnungen größer und bestimmt die Bahn praktisch allein.',
    wrong: [
      'Die Gewichtskraft wirkt nur auf neutrale Teilchen und deshalb nicht auf ein geladenes Elektron.',
      'Im elektrischen Feld ist die Schwerkraft ausgeschaltet, solange eine Spannung anliegt.',
      'Die Gewichtskraft zeigt immer in Feldrichtung und hebt sich deshalb mit der Feldkraft heraus.',
    ],
    why: 'Die elektrische Kraft beträgt hier etwa 1,9·10⁻¹⁵ N und ist damit rund 2·10¹⁴-mal so groß wie die Gewichtskraft. Die Schwerkraft wirkt auch auf geladene Teilchen, spielt bei Elementarteilchen im Feld aber keine messbare Rolle.',
    fw: 'Auf jedes Teilchen mit der Masse m wirkt die Gewichtskraft F_G = m·g, auf ein geladenes Teilchen im elektrischen Feld zusätzlich die Kraft F = q·E. Welche Kraft die Bahn bestimmt, entscheidet man durch den Vergleich der Beträge.',
  }),
  mc({
    key: 'kraft-probeladung-unabhaengig',
    q: 'Eine Feldstärke wird mit einer Probeladung gemessen. Danach ersetzt man die Probeladung durch eine mit doppelt so großer Ladung; das Feld selbst bleibt unverändert. Wie ändern sich die Kraft auf die Probeladung und die gemessene Feldstärke?',
    right: 'Die Kraft verdoppelt sich, die ermittelte Feldstärke bleibt gleich.',
    wrong: [
      'Kraft und gemessene Feldstärke verdoppeln sich beide.',
      'Die Kraft bleibt gleich, die gemessene Feldstärke halbiert sich.',
      'Die Kraft verdoppelt sich, die gemessene Feldstärke halbiert sich.',
    ],
    why: 'Die Kraft F = q·E wächst mit der Ladung. Die Feldstärke E = F/q ist der Quotient aus Kraft und Ladung und ändert sich dadurch nicht: Sie beschreibt das Feld, nicht die Probeladung.',
    fw: 'Die Feldstärke ist über E = F/q als Quotient definiert; die Kraft auf eine Ladung q ergibt sich umgekehrt aus F = q·E. Die Einheit der Feldstärke ist 1 N/C.',
  }),
  mc({
    key: 'kraft-einheit-feldstaerke',
    q: 'Die Feldstärke E wird in V/m angegeben. Welche Einheit ist dazu gleichwertig?',
    right: 'N/C, also Newton pro Coulomb',
    wrong: [
      'J/C, also Joule pro Coulomb',
      'C/N, also Coulomb pro Newton',
      'N·m/C, also Newtonmeter pro Coulomb',
    ],
    why: 'Aus E = F/q folgt die Einheit N/C. Dasselbe liefert E = U/d mit 1 V = 1 J/C und 1 J = 1 N·m: (N·m/C)/m = N/C. J/C ist dagegen die Einheit der Spannung.',
    fw: 'Eine Größe kann in verschiedenen Einheiten angegeben werden, die sich ineinander umrechnen lassen. Für die Feldstärke folgt das aus den beiden Formeln E = F/q und E = U/d.',
  }),
  mc({
    key: 'kraft-randfeld',
    q: 'Zwei große, parallele Platten stehen sich in kleinem Abstand gegenüber. Wie verlaufen die Feldlinien in der Nähe des Plattenrandes?',
    right: 'Sie wölben sich nach außen; dort ist das Feld nicht mehr homogen.',
    wrong: [
      'Sie verlaufen auch am Rand genau parallel; das Feld bleibt dort homogen.',
      'Sie rücken am Rand enger zusammen, das Feld wird dort besonders stark.',
      'Sie enden alle am Rand, außerhalb der Platten gibt es kein Feld.',
    ],
    why: 'Am Rand biegen die Feldlinien nach außen aus; das Feld wird dort schwächer und ist nicht mehr homogen. Man rechnet deshalb mit F = q·U/d nur für Orte im Innern, weit genug vom Rand entfernt.',
    fw: 'Feldlinien beschreiben die Richtung der Kraft auf eine positive Ladung, ihre Dichte den Betrag der Feldstärke. Ein ideales homogenes Feld hat parallele Feldlinien mit überall gleichem Abstand.',
  }),
  pm({
    key: 'kraft-richtungen-pm',
    q: 'Die obere von zwei waagerechten Platten ist positiv, die untere negativ geladen; zwischen den Platten herrscht ein homogenes Feld. Ordne jedem Teilchen zu, welche Kraft zwischen den Platten auf es wirkt.',
    pairs: [
      ['Proton (Ladung +e)', 'Kraft nach unten, zur negativen Platte'],
      ['Elektron (Ladung −e)', 'Kraft nach oben, zur positiven Platte'],
      ['α-Teilchen (Ladung +2e)', 'Kraft nach unten, doppelt so groß wie beim Proton'],
      ['Neutron (ungeladen)', 'keine elektrische Kraft'],
    ],
    why: 'Die Feldlinien zeigen von der positiven zur negativen Platte, also nach unten. Positive Teilchen erfahren die Kraft in Feldrichtung, negative entgegengesetzt. Der Betrag ist F = |q|·E: beim Elektron so groß wie beim Proton, beim α-Teilchen doppelt so groß; das Neutron trägt keine Ladung.',
    fw: 'Die Feldlinien zeigen von der positiven zur negativen Platte und geben die Kraftrichtung auf eine positive Ladung an. Der Betrag der Kraft folgt aus F = |q|·E.',
  }),
  ce({
    key: 'kraft-ce-aenderungen',
    q: 'Ein geladenes Teilchen befindet sich in einem Plattenkondensator. Ordne jeder Änderung (alle anderen Größen bleiben gleich) die Wirkung auf den Betrag der Kraft zu.',
    pairs: [
      ['Die Spannung U wird verdoppelt.', 'Die Kraft wird doppelt so groß.'],
      ['Der Plattenabstand d wird verdoppelt.', 'Die Kraft halbiert sich.'],
      ['Die Ladung q wird auf ein Drittel verringert.', 'Die Kraft sinkt auf ein Drittel.'],
      ['Spannung und Plattenabstand werden beide verdoppelt.', 'Die Kraft bleibt unverändert.'],
    ],
    why: 'Mit F = q·U/d ist die Kraft proportional zu U und zu q und umgekehrt proportional zu d. Werden U und d gleichzeitig verdoppelt, bleibt der Quotient U/d und damit E und F gleich.',
    fw: 'Im Plattenkondensator ist E = U/d, und auf eine Ladung q wirkt die Kraft F = q·E. Damit lässt sich jede Änderung auf den Betrag der Kraft zurückführen.',
    leftTitle: 'Änderung',
    rightTitle: 'Wirkung auf die Kraft',
  }),
  ms({
    key: 'kraft-ms-homogen',
    q: 'Welche Aussagen über das homogene Feld zwischen zwei großen, parallelen Platten sind richtig?',
    right: [
      'Die Feldlinien verlaufen parallel und mit gleichem Abstand zueinander.',
      'Die Feldstärke hat im Innern an jedem Ort denselben Betrag.',
      'Eine Ladung erfährt an jedem Ort zwischen den Platten dieselbe Kraft.',
    ],
    wrong: [
      'Die Feldstärke wächst zur positiven Platte hin an.',
      'Auf eine doppelt so große Ladung wirkt dieselbe Kraft.',
      'Negative Ladungen werden in Richtung der Feldlinien beschleunigt.',
    ],
    why: 'Im homogenen Feld sind Betrag und Richtung der Feldstärke überall gleich, die Kraft F = q·E hängt deshalb nicht vom Ort ab. Sie wächst aber mit der Ladung, und negative Ladungen erfahren die Kraft entgegen den Feldlinien.',
    fw: 'Feldlinien beschreiben ein Feld: Ihre Dichte zeigt den Betrag der Feldstärke, ihre Richtung die Kraft auf eine positive Ladung. Die Kraft auf eine Ladung q ist F = q·E.',
  }),
  srt({
    key: 'kraft-sort-ionen',
    q: 'Die Ionen befinden sich nacheinander im selben homogenen elektrischen Feld. Ordne sie nach dem Betrag der Kraft, die auf sie wirkt. Beginne mit der kleinsten Kraft.',
    inOrder: [
      'Na⁺-Ion (Masse 23 u)',
      'Ca²⁺-Ion (Masse 40 u)',
      'Al³⁺-Ion (Masse 27 u)',
      'Ti⁴⁺-Ion (Masse 48 u)',
    ],
    why: 'Der Kraftbetrag ist F = |q|·E und hängt nur von der Ladung ab, nicht von der Masse. Na⁺ trägt +1e, Ca²⁺ +2e, Al³⁺ +3e und Ti⁴⁺ +4e; die Reihenfolge nach der Masse (Na, Al, Ca, Ti) ist eine andere.',
    fw: 'Auf ein Teilchen im elektrischen Feld wirkt die Kraft F = |q|·E. Die Masse des Teilchens bestimmt erst seine Beschleunigung a = F/m.',
  }),
)

// ─── ph-j11gk-lb4-ev: Energie im elektrischen Feld und Elektronenvolt ─────────

const ev: Topic['generate'] = mixedVariants(
  val({
    key: 'ev-ev-in-joule',
    q: 'Ein Ion besitzt die kinetische Energie 3,5 eV. Rechne diese Energie in Joule um (e = 1,602·10⁻¹⁹ C). Gib das Ergebnis in 10⁻¹⁹ J an.',
    value: 5.61,
    unit: '10⁻¹⁹ J',
    eps: 0.08,
    why: 'Es gilt 1 eV = 1,602·10⁻¹⁹ J. Also sind 3,5 eV = 3,5 · 1,602·10⁻¹⁹ J = 5,607·10⁻¹⁹ J ≈ 5,61·10⁻¹⁹ J.',
    fw: 'Das Elektronenvolt ist die Energie, die ein Teilchen mit der Elementarladung e beim Durchlaufen der Spannung 1 V gewinnt: 1 eV = e · 1 V. Um in Joule umzurechnen, multipliziert man mit dem Zahlenwert von e in Coulomb.',
  }),
  val({
    key: 'ev-elektron-v-100v',
    q: 'Ein Elektron startet in Ruhe und durchläuft im Vakuum die Beschleunigungsspannung 100 V. Mit welcher Geschwindigkeit verlässt es das Feld? Gib das Ergebnis in 10⁶ m/s an (e = 1,602·10⁻¹⁹ C, m_e = 9,11·10⁻³¹ kg).',
    value: 5.93,
    unit: '10⁶ m/s',
    eps: 0.09,
    why: 'Die gewonnene Energie e·U wird zu kinetischer Energie: e·U = ½·m·v². Also v = √(2·e·U/m) = √(2 · 1,602·10⁻¹⁹ C · 100 V / 9,11·10⁻³¹ kg) ≈ 5,93·10⁶ m/s. Das sind knapp 2 % der Lichtgeschwindigkeit, die nichtrelativistische Rechnung ist deshalb zulässig.',
    fw: 'Beim Durchlaufen der Spannung U nimmt ein Teilchen der Ladung q die Energie W = q·U auf. Startet es in Ruhe und bleibt seine Geschwindigkeit klein gegenüber der Lichtgeschwindigkeit, gilt q·U = ½·m·v².',
  }),
  val({
    key: 'ev-spannung-fuer-v',
    q: 'Ein Elektron soll aus der Ruhe auf die Geschwindigkeit 2,0·10⁷ m/s beschleunigt werden. Welche Beschleunigungsspannung ist dazu nötig? Gib das Ergebnis in kV an (e = 1,602·10⁻¹⁹ C, m_e = 9,11·10⁻³¹ kg).',
    value: 1.14,
    unit: 'kV',
    eps: 0.02,
    why: 'Aus e·U = ½·m·v² folgt U = m·v²/(2e) = 9,11·10⁻³¹ kg · (2,0·10⁷ m/s)² / (2 · 1,602·10⁻¹⁹ C) ≈ 1137 V ≈ 1,14 kV. Die Geschwindigkeit beträgt erst etwa 7 % von c, die nichtrelativistische Rechnung genügt.',
    fw: 'Die Beschleunigungsspannung legt die kinetische Energie fest, die ein Teilchen der Ladung q gewinnt. Man stellt die Gleichung q·U = ½·m·v² nach der gesuchten Größe um.',
  }),
  val({
    key: 'ev-gegenfeld',
    q: 'Elektronen mit der kinetischen Energie 85 eV laufen gegen ein elektrisches Gegenfeld an, dessen Spannung 60 V beträgt, und durchqueren es. Welche kinetische Energie hat jedes Elektron danach? Gib das Ergebnis in eV an.',
    value: 25,
    unit: 'eV',
    eps: 0.4,
    why: 'Gegen das Feld verliert jedes Elektron die Energie e · 60 V = 60 eV. Es bleiben 85 eV − 60 eV = 25 eV. Das Elektron kommt durch, weil seine Anfangsenergie größer als 60 eV ist.',
    fw: 'Läuft ein Teilchen gegen die Kraft eines elektrischen Feldes an, verliert es kinetische Energie, die als potenzielle Energie im Feld gespeichert wird. Die Energieänderung beim Durchlaufen der Spannung U beträgt q·U.',
  }),
  nl({
    key: 'ev-numberline-kev',
    q: 'Vier Teilchen starten jeweils aus der Ruhe und werden durch die genannte Spannung beschleunigt: Elektron (3,0 kV), Proton (1,5 kV), He²⁺-Ion (2,0 kV) und Li³⁺-Ion (2,5 kV). Wie viel kinetische Energie in keV gewinnt jedes Teilchen?',
    min: 0,
    max: 10,
    step: 1,
    labelEvery: 5,
    snap: 0.5,
    items: [
      { id: 'e', label: 'e⁻', value: 3 },
      { id: 'p', label: 'p⁺', value: 1.5 },
      { id: 'he', label: 'He²⁺', value: 4 },
      { id: 'li', label: 'Li³⁺', value: 7.5 },
    ],
    solution: 'Elektron 3 keV, Proton 1,5 keV, He²⁺ 4 keV, Li³⁺ 7,5 keV',
    why: 'Die Energie ist W = q·U. Das Elektron (q = e) gewinnt 3,0 keV, das Proton (q = e) 1,5 keV, das He²⁺-Ion (q = 2e) 2 · 2,0 = 4,0 keV und das Li³⁺-Ion (q = 3e) 3 · 2,5 = 7,5 keV. Die Masse der Teilchen spielt dafür keine Rolle.',
    fw: 'Ein Teilchen mit der Ladung q = z·e gewinnt beim Durchlaufen der Spannung U die Energie W = z·e·U, in eV also z mal den Zahlenwert der Spannung in V. Ein Vorsatz k bedeutet Tausend: 1 keV = 1000 eV.',
    instruction: 'Ziehe jede Teilchenmarke auf die passende Stelle der Zahlengeraden (Energie in keV).',
  }),
  bar({
    key: 'ev-bar-stufen',
    q: 'Ein zweifach positiv geladenes Ion startet in Ruhe und durchläuft nacheinander drei Beschleunigungsstrecken mit den Spannungen 50 V, 100 V und 150 V. Baue das Säulendiagramm: Wie groß ist seine kinetische Energie am Ende jeder Stufe?',
    categories: ['Stufe 1', 'Stufe 2', 'Stufe 3'],
    data: [100, 300, 600],
    yMax: 600,
    step: 100,
    yLabel: 'E_kin in eV',
    solution: '100 eV, 300 eV und 600 eV',
    why: 'Mit q = 2e gewinnt das Ion in jeder Stufe 2 eV pro Volt: 100 eV in Stufe 1, weitere 200 eV in Stufe 2 und weitere 300 eV in Stufe 3. Die Energien addieren sich, am Ende von Stufe 2 sind es 300 eV, am Ende von Stufe 3 sind es 600 eV.',
    fw: 'Durchläuft ein Teilchen mehrere Spannungen nacheinander, addieren sich die gewonnenen Energien. Für jede Stufe gilt ΔW = q·U.',
  }),
  draw({
    key: 'ev-draw-e-u',
    q: 'Ein He²⁺-Ion (Ladung +2e) startet in Ruhe und wird mit Beschleunigungsspannungen von 0 bis 5 kV beschleunigt. Zeichne als Strecke die gewonnene kinetische Energie in Abhängigkeit von der Spannung. Waagerechte Achse x: Spannung U in kV, senkrechte Achse y: kinetische Energie in keV.',
    scene: segmentScene([0, 6], [0, 12], { x1: 0, y1: 0, x2: 5, y2: 10 }),
    tools: ['select', 'segment', 'delete'],
    solution: 'Strecke von (0 | 0) nach (5 | 10)',
    why: 'Für das He²⁺-Ion ist W = 2e·U, also in keV das Doppelte der Spannung in kV. Bei U = 0 ist W = 0, bei U = 5 kV ist W = 10 keV. Die Punkte liegen auf einer Ursprungsgeraden.',
    fw: 'Die gewonnene Energie W = q·U ist proportional zur Spannung. Die Ladungszahl des Teilchens legt fest, um welchen Faktor die Energie in eV größer ist als die Spannung in V.',
    instruction: 'Wähle das Werkzeug „Strecke“ und setze Anfangs- und Endpunkt der Strecke:',
  }),
  mc({
    key: 'ev-definition',
    q: 'Was beschreibt die Einheit 1 eV?',
    right: 'die Energie, die ein Teilchen mit Elementarladung beim Durchlaufen von 1 V gewinnt',
    wrong: [
      'die Spannung, die ein Elektron aufbaut, wenn es die Energie 1 J an ein Gerät abgibt',
      'die Ladung, die bei der Spannung 1 V in einer Sekunde durch einen Leiter fließt',
      'die Kraft, die ein Elektron im homogenen Feld der Stärke 1 V/m erfährt',
    ],
    why: 'Das Elektronenvolt ist eine Energieeinheit: 1 eV = e · 1 V ≈ 1,602·10⁻¹⁹ J. Sie ist ein Maß für Energien einzelner Teilchen, die in Joule unhandlich klein wären.',
    fw: 'Atomare Energien sind in Joule sehr klein. Deshalb verwendet die Atom- und Teilchenphysik die angepasste Einheit Elektronenvolt (eV) mit den üblichen Vorsätzen k (10³), M (10⁶) und G (10⁹).',
  }),
  mc({
    key: 'ev-masse-unabhaengig',
    q: 'Ein Proton und ein Deuteron (gleiche Ladung, etwa doppelte Masse) werden aus der Ruhe durch dieselbe Spannung beschleunigt. Was gilt am Ende der Beschleunigungsstrecke?',
    right: 'Beide haben dieselbe kinetische Energie, das Proton ist schneller.',
    wrong: [
      'Das Deuteron hat die größere kinetische Energie, weil es mehr Masse besitzt.',
      'Beide haben dieselbe Geschwindigkeit, weil die Spannung gleich ist.',
      'Das Proton hat die doppelte kinetische Energie, weil es leichter ist.',
    ],
    why: 'Beide Teilchen gewinnen die Energie W = e·U, unabhängig von der Masse. Aus ½·m·v² = e·U folgt v ∝ 1/√m: Das leichtere Proton erreicht eine um den Faktor √2 größere Geschwindigkeit.',
    fw: 'Beim Durchlaufen der Spannung U nimmt ein Teilchen der Ladung q die Energie W = q·U auf. Aus der Energie bestimmt sich die Geschwindigkeit mit E_kin = ½·m·v².',
  }),
  mc({
    key: 'ev-arbeit-vorzeichen',
    q: 'Ein Proton wird von außen langsam gegen die Kraft des Feldes von der negativen zur positiven Platte eines Kondensators geschoben. Wie ändert sich seine potenzielle Energie im Feld?',
    right: 'Sie nimmt zu, die Arbeit dafür verrichtet die äußere Kraft.',
    wrong: [
      'Sie nimmt ab, weil das Feld dabei Arbeit am Proton verrichtet.',
      'Sie bleibt gleich, weil sich die Ladung des Protons nicht ändert.',
      'Sie nimmt ab, weil sich das Proton der positiven Platte nähert.',
    ],
    why: 'Das Feld drängt das Proton zur negativen Platte. Wer es zur positiven Platte schiebt, muss Arbeit gegen die Feldkraft verrichten; sie erhöht die potenzielle Energie des Protons um q·U.',
    fw: 'Die Arbeit einer Kraft ist das Produkt aus Kraft und Weg in Kraftrichtung. Beim Verschieben einer Ladung im elektrischen Feld ändert sich je nach Richtung ihre potenzielle Energie im Feld.',
  }),
  pm({
    key: 'ev-energieumwandlung',
    q: 'Ordne jedem Vorgang die zutreffende Energieumwandlung zu.',
    pairs: [
      [
        'Ein Elektron fliegt im Vakuum von der negativen zur positiven Platte.',
        'Potenzielle Energie im Feld wird in kinetische Energie umgewandelt.',
      ],
      [
        'Ein Elektron läuft gegen ein Gegenfeld an und wird langsamer.',
        'Kinetische Energie wird in potenzielle Energie im Feld umgewandelt.',
      ],
      [
        'Ein Elektronenstrahl trifft auf den Leuchtschirm.',
        'Kinetische Energie wird in Licht und thermische Energie umgewandelt.',
      ],
      [
        'Ein Elektron fliegt im Vakuum durch ein Rohr ohne elektrisches Feld.',
        'Die kinetische Energie bleibt erhalten, es findet keine Umwandlung statt.',
      ],
    ],
    why: 'Die Gesamtenergie bleibt erhalten. Beim Beschleunigen in Kraftrichtung nimmt die kinetische Energie auf Kosten der potenziellen zu, im Gegenfeld ist es umgekehrt. Beim Aufprall wird die Strahlenergie zu Licht und thermischer Energie, und ohne Feld und ohne Stöße bleibt die kinetische Energie unverändert.',
    fw: 'Energie geht bei keinem Vorgang verloren, sie wird umgewandelt oder übertragen. Im elektrischen Feld können potenzielle und kinetische Energie eines Teilchens ineinander übergehen.',
  }),
  ce({
    key: 'ev-ce-faktoren',
    q: 'Ein Teilchen wird aus der Ruhe durch eine Spannung beschleunigt. Ordne jeder Änderung die Wirkung auf die Endgröße zu (alle anderen Größen bleiben gleich).',
    pairs: [
      ['Die Beschleunigungsspannung wird vervierfacht.', 'Die Endgeschwindigkeit wird doppelt so groß.'],
      ['Die Beschleunigungsspannung wird halbiert.', 'Die kinetische Energie halbiert sich.'],
      [
        'Statt eines einfach positiven wird ein zweifach positives Ion gleicher Masse verwendet.',
        'Die kinetische Energie verdoppelt sich.',
      ],
      [
        'Statt eines Teilchens wird eines mit vierfacher Masse und gleicher Ladung verwendet.',
        'Die Endgeschwindigkeit halbiert sich.',
      ],
    ],
    why: 'Die Energie ist W = q·U und wächst mit Ladung und Spannung. Wegen v = √(2·q·U/m) geht die Spannung nur mit ihrer Wurzel in die Geschwindigkeit ein (√4 = 2), die Masse im Nenner ebenfalls (1/√4 = 1/2).',
    fw: 'Beim Beschleunigen aus der Ruhe gilt W = q·U = ½·m·v². Zum Vergleich setzt man die geänderte Größe in diese Beziehung ein und bildet das Verhältnis.',
    leftTitle: 'Änderung',
    rightTitle: 'Wirkung',
  }),
  ms({
    key: 'ev-ms-aussagen',
    q: 'Welche Aussagen über das Elektronenvolt (eV) sind richtig?',
    right: [
      'Es ist eine Einheit der Energie.',
      'Ein Proton, das die Spannung 1 V durchläuft, gewinnt ebenfalls 1 eV.',
      'Ein α-Teilchen (Ladung +2e) gewinnt beim Durchlaufen von 1 V die Energie 2 eV.',
    ],
    wrong: [
      'Es ist eine Einheit der Spannung.',
      'Ein Elektronenvolt ist so groß wie ein Joule.',
      'Ein Teilchen mit größerer Masse gewinnt bei gleicher Spannung mehr eV.',
    ],
    why: 'Das Elektronenvolt ist eine Energieeinheit (1 eV ≈ 1,6·10⁻¹⁹ J, nicht 1 J). Die gewonnene Energie in eV ist die Ladungszahl mal die Spannung in V; die Masse spielt keine Rolle.',
    fw: 'Die Energie eines Teilchens der Ladung q beim Durchlaufen der Spannung U ist W = q·U. Sie kann in Joule oder in Elektronenvolt angegeben werden.',
  }),
  srt({
    key: 'ev-sort-geschwindigkeit',
    q: 'Alle Teilchen starten in Ruhe und durchlaufen dieselbe Beschleunigungsspannung. Ordne sie nach der Endgeschwindigkeit, beginnend mit der kleinsten.',
    inOrder: [
      'Tritium-Kern (Ladung +e, Masse etwa 3 m_p)',
      'Deuteron (Ladung +e, Masse etwa 2 m_p)',
      'Proton (Ladung +e, Masse m_p)',
      'Elektron (Ladung −e, Masse etwa m_p/1836)',
    ],
    why: 'Alle Teilchen gewinnen die gleiche Energie e·U. Aus ½·m·v² = e·U folgt v = √(2·e·U/m): je kleiner die Masse, desto größer die Endgeschwindigkeit. Das Elektron ist etwa 43-mal so schnell wie das Proton, der Tritium-Kern ist am langsamsten.',
    fw: 'Die kinetische Energie ½·m·v² ist bei gleicher Ladung und gleicher Spannung für alle Teilchen gleich. Die Geschwindigkeit hängt dann von der Masse ab.',
  }),
  srt({
    key: 'ev-sort-groessenordnungen',
    q: 'Ordne die Energien von Teilchen und Photonen nach ihrer Größe, beginnend mit der kleinsten.',
    inOrder: [
      'Moleküle der Luft bei Raumtemperatur (etwa 0,025 eV)',
      'Photonen sichtbaren Lichts (etwa 2 eV)',
      'Elektronen einer Fernsehbildröhre (etwa 25 keV)',
      'Protonen im Large Hadron Collider (mehrere TeV)',
    ],
    why: 'Die Vorsätze legen die Reihenfolge fest: 0,025 eV < 2 eV < 25 keV = 25 000 eV < mehrere TeV = mehrere 10¹² eV. Zwischen dem ersten und dem letzten Eintrag liegen etwa 14 Größenordnungen.',
    fw: 'Mit den Vorsätzen k (10³), M (10⁶), G (10⁹) und T (10¹²) lassen sich Energien über viele Größenordnungen in eV angeben. Zum Vergleichen rechnet man alle Werte auf dieselbe Einheit um.',
  }),
)

// ─── ph-j11gk-lb4-lorentz: Lorentzkraft (Einblick) ────────────────────────────

/** Gemeinsame Blickvereinbarung für alle Richtungsaufgaben dieses Themas. */
const BLICK =
  'Du blickst von vorn auf die Zeichenebene: „rechts“ und „oben“ liegen in der Zeichenebene, „hinein“ zeigt von dir weg, „heraus“ auf dich zu.'

const lorentz: Topic['generate'] = mixedVariants(
  val({
    key: 'lorentz-f-elektron',
    q: 'Ein Elektron fliegt mit der Geschwindigkeit 3,0·10⁶ m/s senkrecht zu den Feldlinien eines homogenen Magnetfeldes der Flussdichte 0,20 T. Wie groß ist der Betrag der Lorentzkraft? Gib das Ergebnis in fN an (1 fN = 10⁻¹⁵ N; e = 1,602·10⁻¹⁹ C).',
    value: 96.1,
    unit: 'fN',
    eps: 1.4,
    why: 'F = e · v · B = 1,602·10⁻¹⁹ C · 3,0·10⁶ m/s · 0,20 T = 9,61·10⁻¹⁴ N = 96,1 fN.',
    fw: 'Bewegt sich ein Teilchen der Ladung q mit der Geschwindigkeit v senkrecht zu einem homogenen Magnetfeld der Flussdichte B, wirkt die Lorentzkraft F = q·v·B. Die Einheit der Flussdichte ist 1 T = 1 N/(A·m) = 1 V·s/m².',
  }),
  val({
    key: 'lorentz-f-fadenstrahl',
    q: 'In einem Fadenstrahlrohr fliegt ein Elektronenstrahl mit v = 1,2·10⁷ m/s senkrecht zu einem Magnetfeld der Flussdichte 4,0 mT (1 mT = 10⁻³ T). Wie groß ist die Lorentzkraft auf ein Elektron? Gib das Ergebnis in fN an (1 fN = 10⁻¹⁵ N; e = 1,602·10⁻¹⁹ C).',
    value: 7.69,
    unit: 'fN',
    eps: 0.12,
    why: 'F = e · v · B = 1,602·10⁻¹⁹ C · 1,2·10⁷ m/s · 4,0·10⁻³ T = 7,69·10⁻¹⁵ N ≈ 7,69 fN.',
    fw: 'Die Lorentzkraft auf ein Teilchen, das sich senkrecht zu den Feldlinien bewegt, hat den Betrag F = q·v·B. Vorsätze wie m (10⁻³) rechnet man vor dem Einsetzen in Zehnerpotenzen um.',
  }),
  val({
    key: 'lorentz-b-aus-f',
    q: 'Ein Proton fliegt mit v = 4,0·10⁵ m/s senkrecht zu den Feldlinien eines homogenen Magnetfeldes. Die Lorentzkraft beträgt 32 fN (1 fN = 10⁻¹⁵ N). Wie groß ist die magnetische Flussdichte B? Gib das Ergebnis in T an (e = 1,602·10⁻¹⁹ C).',
    value: 0.5,
    unit: 'T',
    eps: 0.01,
    why: 'Aus F = q·v·B folgt B = F/(q·v) = 3,2·10⁻¹⁴ N / (1,602·10⁻¹⁹ C · 4,0·10⁵ m/s) ≈ 0,50 T.',
    fw: 'Die Beziehung F = q·v·B lässt sich nach jeder der drei Größen auflösen. Dabei müssen alle Werte in Grundeinheiten (N, C, m/s) eingesetzt werden.',
  }),
  val({
    key: 'lorentz-v-aus-f',
    q: 'Ein α-Teilchen (Ladung +2e) bewegt sich senkrecht zu einem Magnetfeld der Flussdichte 0,80 T und erfährt die Lorentzkraft 1,0 pN (1 pN = 10⁻¹² N). Wie groß ist seine Geschwindigkeit? Gib das Ergebnis in 10⁶ m/s an (e = 1,602·10⁻¹⁹ C).',
    value: 3.9,
    unit: '10⁶ m/s',
    eps: 0.06,
    why: 'Aus F = q·v·B folgt v = F/(q·B) mit q = 2e = 3,204·10⁻¹⁹ C: v = 1,0·10⁻¹² N / (3,204·10⁻¹⁹ C · 0,80 T) ≈ 3,90·10⁶ m/s.',
    fw: 'Die Ladung eines α-Teilchens ist doppelt so groß wie die Elementarladung. Löst man F = q·v·B nach der Geschwindigkeit auf, steht die Ladung im Nenner.',
  }),
  val({
    key: 'lorentz-leiter',
    q: 'Ein gerades Leiterstück der Länge 8,0 cm, durch das die Stromstärke 5,0 A fließt, steht senkrecht zu den Feldlinien eines homogenen Magnetfeldes der Flussdichte 0,30 T. Wie groß ist die Kraft auf das Leiterstück? Gib das Ergebnis in N an.',
    value: 0.12,
    unit: 'N',
    eps: 0.002,
    why: 'F = I · l · B = 5,0 A · 0,080 m · 0,30 T = 0,12 N.',
    fw: 'In einem Leiter bewegen sich sehr viele Ladungsträger gleichzeitig; die Lorentzkräfte auf alle zusammen ergeben auf ein Leiterstück der Länge l (senkrecht zu B) die Kraft F = I·l·B. Ihre Richtung folgt aus der Rechte-Hand-Regel mit der technischen Stromrichtung.',
  }),
  pm({
    key: 'lorentz-richtungen-pm',
    q: `${BLICK} Ordne jeder Situation die Richtung der Lorentzkraft zu.`,
    pairs: [
      ['Elektron fliegt nach oben; B zeigt aus der Zeichenebene heraus.', 'nach links'],
      ['Elektron fliegt in die Zeichenebene hinein; B zeigt nach rechts.', 'nach oben'],
      ['Proton fliegt nach links; B zeigt nach oben.', 'in die Zeichenebene hinein'],
      ['α-Teilchen fliegt nach unten; B zeigt nach rechts.', 'aus der Zeichenebene heraus'],
    ],
    why: 'Mit der Rechte-Hand-Regel (Daumen: Bewegungsrichtung einer positiven Ladung, Zeigefinger: B, Mittelfinger: Kraft) ergibt sich für Proton und α-Teilchen die Kraftrichtung direkt; beim Elektron kehrt sich die Kraft um. Beispiel Elektron nach oben mit B heraus: Für eine positive Ladung zeigte die Kraft nach rechts, für das Elektron deshalb nach links.',
    fw: 'Die Lorentzkraft steht senkrecht auf der Bewegungsrichtung und senkrecht auf dem Magnetfeld. Für positive Ladungen gilt die Rechte-Hand-Regel; bei negativen Ladungen zeigt die Kraft in die entgegengesetzte Richtung.',
  }),
  pm({
    key: 'lorentz-finger-pm',
    q: 'Die Rechte-Hand-Regel (Dreifingerregel) liefert die Richtung der Lorentzkraft auf eine positive Ladung. Ordne jedem Finger der rechten Hand die zugehörige Größe zu.',
    pairs: [
      ['Daumen', 'Bewegungsrichtung der positiven Ladung (technische Stromrichtung)'],
      ['Zeigefinger', 'Richtung des Magnetfeldes (von Nord nach Süd)'],
      ['Mittelfinger', 'Richtung der Lorentzkraft'],
    ],
    why: 'Daumen, Zeigefinger und Mittelfinger stehen senkrecht aufeinander: Der Daumen zeigt die Ursache (Bewegung der positiven Ladung), der Zeigefinger das Magnetfeld, der Mittelfinger die Wirkung (Kraft). Bei einer negativen Ladung zeigt die Kraft entgegengesetzt zum Mittelfinger.',
    fw: 'Die Lorentzkraft ist senkrecht zu v und zu B gerichtet. Mit den drei gespreizten Fingern der rechten Hand lässt sich diese Anordnung für positive Ladungen merken.',
  }),
  ce({
    key: 'lorentz-ce',
    q: 'Ein geladenes Teilchen bewegt sich in einem homogenen Magnetfeld. Ordne jeder Änderung die Wirkung auf die Lorentzkraft zu (alle anderen Größen bleiben gleich; v steht senkrecht zu B).',
    pairs: [
      ['Die Geschwindigkeit des Teilchens wird verdoppelt.', 'Die Kraft wird doppelt so groß.'],
      ['Die Flussdichte B wird halbiert.', 'Die Kraft halbiert sich.'],
      [
        'Das Vorzeichen der Ladung wird umgekehrt (gleicher Betrag).',
        'Die Kraft hat denselben Betrag, aber die entgegengesetzte Richtung.',
      ],
      ['Das Teilchen kommt im Magnetfeld zur Ruhe.', 'Es wirkt keine Lorentzkraft mehr.'],
    ],
    why: 'Wegen F = q·v·B ist der Betrag der Lorentzkraft proportional zu v und B. Das Vorzeichen von q legt die Richtung fest, und ein ruhendes Teilchen (v = 0) erfährt im Magnetfeld keine Kraft.',
    fw: 'Die Lorentzkraft F = q·v·B (v senkrecht zu B) wächst mit Ladung, Geschwindigkeit und Flussdichte. Ihre Richtung ergibt sich aus der Rechte-Hand-Regel für positive Ladungen.',
    leftTitle: 'Änderung',
    rightTitle: 'Wirkung',
  }),
  ms({
    key: 'lorentz-ms',
    q: 'Welche Aussagen über die Lorentzkraft auf ein bewegtes geladenes Teilchen im Magnetfeld sind richtig?',
    right: [
      'Sie steht stets senkrecht zur Bewegungsrichtung des Teilchens.',
      'Sie ändert die Richtung der Geschwindigkeit, nicht deren Betrag.',
      'Sie verrichtet am Teilchen keine Arbeit.',
    ],
    wrong: [
      'Sie erhöht die kinetische Energie des Teilchens im Magnetfeld.',
      'Sie wirkt auch auf ruhende geladene Teilchen.',
      'Sie zeigt in Richtung der Magnetfeldlinien.',
    ],
    why: 'Weil die Kraft senkrecht zur Bewegung steht, hat sie keine Komponente in Bewegungsrichtung: Sie lenkt nur ab. Die Arbeit W = F·s·cos 90° ist null, die kinetische Energie bleibt konstant. Auf ruhende Ladungen wirkt sie nicht, und ihre Richtung steht senkrecht auf B.',
    fw: 'Die Arbeit einer Kraft ist das Produkt aus Kraft, Weg und dem Kosinus des Winkels zwischen Kraft und Weg. Bei senkrechtem Einflug hat die Lorentzkraft den Betrag F = q·v·B.',
  }),
  mc({
    key: 'lorentz-cl-ion',
    q: `${BLICK} Ein Cl⁻-Ion fliegt in der Zeichenebene nach rechts. Das Magnetfeld zeigt in die Zeichenebene hinein. In welche Richtung wirkt die Lorentzkraft?`,
    right: 'nach unten, in der Zeichenebene',
    wrong: [
      'nach oben, in der Zeichenebene',
      'aus der Zeichenebene heraus, auf dich zu',
      'nach links, gegen die Flugrichtung',
    ],
    why: 'Für eine positive Ladung mit v nach rechts und B hinein zeigte die Kraft nach oben (Rechte-Hand-Regel). Das Cl⁻-Ion ist negativ geladen, deshalb kehrt sich die Kraft um und zeigt nach unten.',
    fw: 'Die Rechte-Hand-Regel gibt die Kraftrichtung für positive Ladungen an: Daumen v, Zeigefinger B, Mittelfinger F. Bei negativen Ladungen zeigt die Kraft in die entgegengesetzte Richtung.',
  }),
  mc({
    key: 'lorentz-elektronendrift',
    q: `${BLICK} In einem waagerechten Kupferdraht driften die Elektronen nach links. Der Draht steht in einem Magnetfeld, das in die Zeichenebene hinein zeigt. In welche Richtung wirkt die Kraft auf den Draht? Die technische Stromrichtung ist die Richtung, in der sich positive Ladungsträger bewegen würden.`,
    right: 'nach oben, in der Zeichenebene',
    wrong: [
      'nach unten, in der Zeichenebene',
      'nach links, in Driftrichtung der Elektronen',
      'in die Zeichenebene hinein, in Richtung des Magnetfeldes',
    ],
    why: 'Die technische Stromrichtung ist der Driftrichtung der Elektronen entgegengesetzt, also nach rechts. Mit der Rechte-Hand-Regel (Daumen nach rechts, Zeigefinger in die Zeichenebene hinein) zeigt der Mittelfinger nach oben. Dieselbe Kraft erhält man, wenn man die Elektronen mit negativer Ladung und der Driftrichtung nach links betrachtet.',
    fw: 'Die Kraft auf einen stromdurchflossenen Leiter ist die Summe der Lorentzkräfte auf alle bewegten Ladungsträger. Für die Rechte-Hand-Regel verwendet man die technische Stromrichtung vom Pluspol zum Minuspol.',
  }),
  mc({
    key: 'lorentz-proton-elektron',
    q: 'Ein Proton und ein Elektron fliegen mit gleicher Geschwindigkeit senkrecht in dasselbe homogene Magnetfeld. Was gilt für die Lorentzkräfte auf die beiden Teilchen?',
    right: 'Sie haben gleichen Betrag, aber entgegengesetzte Richtung.',
    wrong: [
      'Auf das Elektron wirkt die größere Kraft, weil es leichter ist.',
      'Auf das Proton wirkt die größere Kraft, weil es schwerer ist.',
      'Sie haben gleichen Betrag und gleiche Richtung, weil die Ladungsbeträge gleich sind.',
    ],
    why: 'Der Kraftbetrag F = |q|·v·B hängt nur von der Ladung, der Geschwindigkeit und der Flussdichte ab, nicht von der Masse. Proton und Elektron haben gleich große, aber entgegengesetzte Ladungen; deshalb zeigen die Kräfte in entgegengesetzte Richtungen.',
    fw: 'Bei senkrechtem Einflug hat die Lorentzkraft den Betrag F = |q|·v·B. Ihre Richtung folgt aus der Rechte-Hand-Regel und dem Vorzeichen der Ladung.',
  }),
  click({
    key: 'lorentz-pfeil-click',
    q: `${BLICK} Ein Proton fliegt im Punkt P (4 | 4) in der Zeichenebene nach oben. Das Magnetfeld zeigt aus der Zeichenebene heraus. Tippe einen Punkt an, zu dem hin die Lorentzkraft von P aus zeigt (mindestens 2 Kästchen von P entfernt, 1 Einheit = 1 Kästchen).`,
    points: [{ x: 6, y: 4 }],
    xRange: [0, 10],
    yRange: [0, 8],
    markers: [{ x: 4, y: 4, label: 'P' }],
    acceptForwardRay: { from: { x: 4, y: 4 }, through: { x: 6, y: 4 } },
    solution: 'z. B. (6 | 4): die Kraft zeigt von P aus nach rechts',
    why: 'Rechte-Hand-Regel für die positive Ladung: Daumen nach oben (v), Zeigefinger auf dich zu (B heraus); der Mittelfinger zeigt nach rechts. Jeder Punkt rechts von P auf der Zeile y = 4 liegt in Kraftrichtung.',
    fw: 'Die Lorentzkraft ist senkrecht zu v und zu B gerichtet; für positive Ladungen gilt die Rechte-Hand-Regel (Daumen v, Zeigefinger B, Mittelfinger F). Bei negativer Ladung kehrt sich die Kraft um.',
    instruction: 'Tippe auf einen Punkt im Koordinatensystem, der in Richtung der Kraft von P liegt:',
  }),
  bar({
    key: 'lorentz-bar-kraftbetraege',
    q: 'Vier Teilchen fliegen mit derselben Geschwindigkeit senkrecht in dasselbe Magnetfeld. Als Einheit gilt der Kraftbetrag auf ein Proton. Baue das Säulendiagramm der Kraftbeträge für Elektron, Neutron, He²⁺-Ion und Al³⁺-Ion.',
    categories: ['Elektron', 'Neutron', 'He²⁺', 'Al³⁺'],
    data: [1, 0, 2, 3],
    yMax: 3,
    step: 1,
    yLabel: 'Kraft (Einheit: Proton)',
    solution: 'Elektron 1, Neutron 0, He²⁺ 2, Al³⁺ 3',
    why: 'Der Kraftbetrag F = |q|·v·B ist proportional zur Ladungszahl: Das Elektron trägt wie das Proton eine Elementarladung (1), das Neutron ist ungeladen (0), He²⁺ trägt zwei (2) und Al³⁺ drei Elementarladungen (3).',
    fw: 'Bei senkrechtem Einflug hat die Lorentzkraft den Betrag F = |q|·v·B. Die Ladung eines Teilchens ist ein ganzzahliges Vielfaches der Elementarladung e.',
  }),
)

// ─── ph-j11gk-lb4-bahn: Bahnformen (Gerade, Parabel, Kreis) ───────────────────

const bahn: Topic['generate'] = mixedVariants(
  mc({
    key: 'bahn-parallel-e',
    q: 'Ein Proton fliegt mit der Geschwindigkeit v₀ in Richtung der Feldlinien in ein homogenes elektrisches Feld zwischen zwei Platten hinein. Welche Bahn beschreibt es dort?',
    right: 'Eine Gerade; es wird gleichmäßig schneller.',
    wrong: [
      'Eine Parabel, weil jede Kraft die Bahn krümmt.',
      'Eine Gerade mit konstanter Geschwindigkeit, weil das Feld nur quer wirkt.',
      'Eine Kreisbahn um die negative Platte.',
    ],
    why: 'Die Kraft F = q·E zeigt in Feldrichtung, also in Richtung der Geschwindigkeit. Eine Kraft in Bewegungsrichtung ändert die Richtung nicht, sondern nur den Betrag: Die Bahn bleibt eine Gerade, die Bewegung ist gleichmäßig beschleunigt.',
    fw: 'Die Bahnform eines Teilchens hängt von der Richtung der Kraft relativ zur Anfangsgeschwindigkeit ab. Im elektrischen Feld zeigt die Kraft auf eine positive Ladung in Feldrichtung.',
  }),
  pm({
    key: 'bahn-situationen-pm',
    q: 'Ordne jeder Anfangsbedingung die Bahnform des geladenen Teilchens zu. Das Feld ist jeweils homogen, die Bewegung erfolgt im Vakuum, die Schwerkraft wird vernachlässigt.',
    pairs: [
      ['Das Teilchen fliegt in Richtung der elektrischen Feldlinien.', 'Gerade, die Geschwindigkeit ändert sich'],
      ['Das Teilchen fliegt senkrecht zu den elektrischen Feldlinien.', 'Parabel'],
      ['Das Teilchen fliegt senkrecht zu den magnetischen Feldlinien.', 'Kreis'],
      ['Das Teilchen fliegt in Richtung der magnetischen Feldlinien.', 'Gerade, die Geschwindigkeit bleibt konstant'],
    ],
    why: 'Im elektrischen Feld wirkt immer F = q·E in Feldrichtung: längs der Feldlinien ändert sich nur der Betrag von v, quer dazu überlagern sich gleichförmige und gleichmäßig beschleunigte Bewegung zur Parabel. Im Magnetfeld steht die Lorentzkraft senkrecht auf v: Das ergibt einen Kreis, und in Feldrichtung wirkt gar keine Kraft.',
    fw: 'Im elektrischen Feld wirkt auf das Teilchen eine Kraft F = q·E in Feldrichtung, im Magnetfeld die Lorentzkraft F = q·v·B senkrecht zu v und B. Die Bahnform ergibt sich aus der Richtung dieser Kraft gegenüber der Anfangsgeschwindigkeit.',
  }),
  val({
    key: 'bahn-radius-elektron',
    q: 'Elektronen fliegen in einem Fadenstrahlrohr mit v = 1,0·10⁷ m/s senkrecht zu einem Magnetfeld der Flussdichte 1,0 mT (1 mT = 10⁻³ T). Berechne den Radius ihrer Kreisbahn. Gib das Ergebnis in cm an (e = 1,602·10⁻¹⁹ C, m_e = 9,11·10⁻³¹ kg).',
    value: 5.69,
    unit: 'cm',
    eps: 0.09,
    why: 'Die Lorentzkraft wirkt als Zentripetalkraft: e·v·B = m·v²/r. Daraus folgt r = m·v/(e·B) = 9,11·10⁻³¹ kg · 1,0·10⁷ m/s / (1,602·10⁻¹⁹ C · 1,0·10⁻³ T) ≈ 0,0569 m = 5,69 cm.',
    fw: 'Auf der Kreisbahn liefert die Lorentzkraft F = q·v·B die Zentripetalkraft F_z = m·v²/r. Setzt man beide gleich und löst nach dem Radius auf, erhält man die Radiusformel.',
  }),
  val({
    key: 'bahn-radius-proton',
    q: 'Ein Proton fliegt mit v = 5,0·10⁶ m/s senkrecht zu einem homogenen Magnetfeld der Flussdichte 0,50 T. Berechne den Radius seiner Kreisbahn. Gib das Ergebnis in cm an (e = 1,602·10⁻¹⁹ C, m_p = 1,673·10⁻²⁷ kg).',
    value: 10.4,
    unit: 'cm',
    eps: 0.15,
    why: 'Aus q·v·B = m·v²/r folgt r = m·v/(q·B) = 1,673·10⁻²⁷ kg · 5,0·10⁶ m/s / (1,602·10⁻¹⁹ C · 0,50 T) ≈ 0,104 m = 10,4 cm.',
    fw: 'Die Lorentzkraft wirkt auf der Kreisbahn als Zentripetalkraft. Der Bahnradius wächst mit Masse und Geschwindigkeit und sinkt mit Ladung und Flussdichte.',
  }),
  val({
    key: 'bahn-umlaufdauer',
    q: 'Ein Elektron läuft auf einer Kreisbahn in einem homogenen Magnetfeld der Flussdichte 2,0 mT (1 mT = 10⁻³ T). Seine Geschwindigkeit ist nicht angegeben. Wie lange dauert ein Umlauf? Gib das Ergebnis in ns an (1 ns = 10⁻⁹ s; e = 1,602·10⁻¹⁹ C, m_e = 9,11·10⁻³¹ kg).',
    value: 17.9,
    unit: 'ns',
    eps: 0.3,
    why: 'Mit r = m·v/(e·B) und T = 2π·r/v erhält man T = 2π·m/(e·B) = 2π · 9,11·10⁻³¹ kg / (1,602·10⁻¹⁹ C · 2,0·10⁻³ T) ≈ 1,79·10⁻⁸ s = 17,9 ns. Die Geschwindigkeit kürzt sich heraus.',
    fw: 'Für einen Umlauf auf der Kreisbahn gilt T = 2π·r/v. Setzt man den Radius aus der Gleichsetzung von Lorentzkraft und Zentripetalkraft ein, bleibt zu prüfen, welche Größen in T übrig bleiben.',
  }),
  val({
    key: 'bahn-beschleunigung',
    q: 'Ein Elektron fliegt durch ein homogenes elektrisches Feld der Stärke 10 kV/m. Nur die elektrische Kraft soll berücksichtigt werden. Wie groß ist seine Beschleunigung? Gib das Ergebnis in 10¹⁵ m/s² an (e = 1,602·10⁻¹⁹ C, m_e = 9,11·10⁻³¹ kg).',
    value: 1.76,
    unit: '10¹⁵ m/s²',
    eps: 0.03,
    why: 'F = e·E = 1,602·10⁻¹⁹ C · 10 000 V/m = 1,602·10⁻¹⁵ N. Mit dem zweiten newtonschen Gesetz gilt a = F/m = 1,602·10⁻¹⁵ N / 9,11·10⁻³¹ kg ≈ 1,76·10¹⁵ m/s².',
    fw: 'Die Beschleunigung eines Teilchens folgt aus dem zweiten newtonschen Gesetz a = F/m. Im elektrischen Feld ist die Kraft F = q·E.',
  }),
  click({
    key: 'bahn-parabel-punkte',
    q: 'Ein Elektron fliegt bei (0 | 10) waagerecht nach rechts in ein homogenes elektrisches Feld, dessen Kraft auf das Elektron nach unten zeigt. In gleichen Zeitabständen legt es in waagerechter Richtung gleiche Strecken von 2 Einheiten zurück. Nach dem ersten Zeitschritt befindet es sich bei (2 | 9), ist also um 1 Einheit abgesunken. Tippe die Positionen nach dem zweiten und dem dritten Zeitschritt an (1 Einheit = 1 Kästchen).',
    points: [
      { x: 4, y: 6 },
      { x: 6, y: 1 },
    ],
    xRange: [0, 8],
    yRange: [0, 10],
    markers: [
      { x: 0, y: 10, label: 'Start' },
      { x: 2, y: 9, label: '1' },
    ],
    solution: 'Punkte (4 | 6) und (6 | 1)',
    why: 'In waagerechter Richtung bewegt sich das Elektron gleichförmig (je Zeitschritt 2 Einheiten), in senkrechter gleichmäßig beschleunigt aus der Ruhe: Die Fallstrecke wächst mit dem Quadrat der Zeit, also 1, 4 und 9 Einheiten. Nach dem 2. Schritt ist es bei (4 | 10 − 4) = (4 | 6), nach dem 3. Schritt bei (6 | 10 − 9) = (6 | 1). Die Punkte liegen auf einer Parabel.',
    fw: 'Im Querfeld überlagern sich zwei Bewegungen: gleichförmig in Einflugrichtung und gleichmäßig beschleunigt quer dazu. Für die beschleunigte Bewegung aus der Ruhe gilt s = ½·a·t².',
    instruction: 'Tippe nacheinander die zwei gesuchten Punkte im Koordinatensystem an:',
  }),
  click({
    key: 'bahn-kreis-mittelpunkt',
    q: `Du blickst von vorn auf die Zeichenebene. Ein Elektron fliegt im Punkt P (4 | 2) nach rechts. Das homogene Magnetfeld zeigt aus der Zeichenebene heraus, auf dich zu. Die Kreisbahn des Elektrons hat den Radius 3 Einheiten (1 Einheit = 1 Kästchen). Tippe den Mittelpunkt der Kreisbahn an.`,
    points: [{ x: 4, y: 5 }],
    xRange: [0, 8],
    yRange: [0, 8],
    markers: [{ x: 4, y: 2, label: 'P' }],
    solution: 'Mittelpunkt (4 | 5), 3 Einheiten über P',
    why: 'Für eine positive Ladung mit v nach rechts und B heraus zeigte die Kraft nach unten. Das Elektron ist negativ, deshalb zeigt die Kraft nach oben. Die Lorentzkraft zeigt zum Mittelpunkt der Kreisbahn: Er liegt 3 Einheiten über P bei (4 | 5).',
    fw: 'Die Lorentzkraft wirkt auf der Kreisbahn als Zentripetalkraft und zeigt deshalb stets zum Mittelpunkt des Kreises. Ihre Richtung folgt aus der Rechte-Hand-Regel; bei negativer Ladung kehrt sie sich um.',
    instruction: 'Tippe auf den Mittelpunkt der Kreisbahn:',
  }),
  mc({
    key: 'bahn-radius-formel',
    q: 'Ein Teilchen mit der Masse m, der Ladung q und der Geschwindigkeit v bewegt sich senkrecht zu einem homogenen Magnetfeld B auf einer Kreisbahn. Setzt man Lorentzkraft und Zentripetalkraft gleich, welche Gleichung ergibt sich für den Radius r?',
    right: 'r = m·v / (q·B)',
    wrong: ['r = q·B / (m·v)', 'r = m·v² / (q·B)', 'r = q·v / (m·B)'],
    why: 'Aus q·v·B = m·v²/r folgt nach Kürzen eines Faktors v und Auflösen nach r: r = m·v/(q·B). Der Radius wächst mit Masse und Geschwindigkeit und sinkt mit Ladung und Flussdichte.',
    fw: 'Die Lorentzkraft ist F_L = q·v·B, die Zentripetalkraft F_z = m·v²/r. Auf einer Kreisbahn stellt die Lorentzkraft die Zentripetalkraft bereit.',
  }),
  ce({
    key: 'bahn-ce-radius',
    q: 'Ein geladenes Teilchen bewegt sich senkrecht zu einem homogenen Magnetfeld auf einer Kreisbahn. Ordne jeder Änderung (alles andere bleibt gleich) die Wirkung auf den Bahnradius zu.',
    pairs: [
      ['Die Geschwindigkeit wird verdoppelt.', 'Der Radius wird doppelt so groß.'],
      ['Die Flussdichte B wird verdoppelt.', 'Der Radius halbiert sich.'],
      ['Die Masse wird vervierfacht.', 'Der Radius wird viermal so groß.'],
      ['Die Ladung wird verdreifacht.', 'Der Radius sinkt auf ein Drittel.'],
    ],
    why: 'Der Radius r = m·v/(q·B) ist proportional zu Masse und Geschwindigkeit und umgekehrt proportional zu Ladung und Flussdichte. Jede Änderung wirkt deshalb direkt oder mit dem Kehrwert auf r.',
    fw: 'Der Bahnradius im Magnetfeld ergibt sich aus der Gleichsetzung von Lorentzkraft und Zentripetalkraft. Man setzt die geänderte Größe in diese Formel ein und vergleicht mit dem Ausgangswert.',
    leftTitle: 'Änderung',
    rightTitle: 'Wirkung auf den Radius',
  }),
  ms({
    key: 'bahn-ms-aussagen',
    q: 'Welche Aussagen über die Bahnen geladener Teilchen in homogenen Feldern sind richtig?',
    right: [
      'Fliegt ein Teilchen senkrecht zu einem homogenen elektrischen Feld ein, beschreibt es eine Parabel.',
      'Fliegt ein Teilchen senkrecht zu einem homogenen Magnetfeld ein, beschreibt es einen Kreis.',
      'Hat die Geschwindigkeit auch einen Anteil in Richtung der Magnetfeldlinien, entsteht eine Schraubenbahn.',
    ],
    wrong: [
      'Auf der Kreisbahn im Magnetfeld nimmt die kinetische Energie des Teilchens ständig zu.',
      'Im Querfeld zwischen Kondensatorplatten bleibt der Betrag der Geschwindigkeit konstant.',
      'Ein im Magnetfeld ruhendes geladenes Teilchen wird auf eine Kreisbahn gelenkt.',
    ],
    why: 'Die Kraft im elektrischen Feld beschleunigt quer zur Einflugrichtung und ergibt eine Parabel; die Lorentzkraft steht senkrecht auf v und lenkt nur ab (Kreis, mit Längsanteil eine Schraubenbahn). Auf der Kreisbahn bleibt die kinetische Energie konstant, im Querfeld wächst die Geschwindigkeit, und ein ruhendes Teilchen erfährt im Magnetfeld keine Kraft.',
    fw: 'Die Bahn eines Teilchens folgt aus der Kraft, die auf es wirkt: im elektrischen Feld F = q·E, im Magnetfeld F = q·v·B. Wie sich Energie und Geschwindigkeit ändern, hängt davon ab, ob die Kraft eine Komponente in Bewegungsrichtung hat.',
  }),
  mc({
    key: 'bahn-polarlicht',
    q: 'Geladene Teilchen des Sonnenwindes treffen auf das Erdmagnetfeld. Wie bewegen sich diese Teilchen dort überwiegend?',
    right: 'Auf Schraubenbahnen um die Feldlinien; sie wandern an den Feldlinien entlang zu den Polen.',
    wrong: [
      'Auf Parabelbahnen, die sie geradlinig zum Erdmittelpunkt führen und dort ankommen lassen.',
      'Geradlinig durch das Magnetfeld, weil Magnetfelder nur auf Eisen und nicht auf Ladungen wirken.',
      'Sie werden im Magnetfeld laufend beschleunigt, bis sie die Lichtgeschwindigkeit erreichen.',
    ],
    why: 'Die Lorentzkraft lenkt die Teilchen quer zu den Feldlinien auf Kreise ab, längs der Feldlinien bewegen sie sich weiter: Es entstehen Schraubenbahnen, die zu den Polen führen. Dort treffen sie auf die Atmosphäre und regen Polarlichter an.',
    fw: 'Die Lorentzkraft hängt von der Geschwindigkeitskomponente senkrecht zu den Feldlinien ab und ändert die Energie des Teilchens nicht. Die Feldlinien des Erdmagnetfeldes verlaufen von einem Pol zum anderen.',
  }),
  mc({
    key: 'bahn-umlaufdauer-gemeinsam',
    q: 'Zwei Elektronen mit den Geschwindigkeiten v und 2·v laufen senkrecht zum selben homogenen Magnetfeld jeweils auf einer Kreisbahn. Was haben beide Bahnen gemeinsam?',
    right: 'Beide Elektronen brauchen für einen Umlauf gleich lange.',
    wrong: [
      'Beide Bahnen haben denselben Radius.',
      'Beide Elektronen haben dieselbe Zentripetalbeschleunigung.',
      'Beide Elektronen legen pro Sekunde dieselbe Strecke zurück.',
    ],
    why: 'Der Radius r = m·v/(e·B) wächst mit v, doch die Umlaufdauer T = 2π·r/v = 2π·m/(e·B) enthält v nicht: Das schnellere Elektron läuft auf einem doppelt so großen Kreis und braucht trotzdem gleich lange. Strecke pro Sekunde und Beschleunigung unterscheiden sich.',
    fw: 'Für die Umlaufdauer auf einer Kreisbahn gilt T = 2π·r/v. Der Radius der Bahn im Magnetfeld hängt von der Geschwindigkeit ab.',
  }),
  srt({
    key: 'bahn-sort-radius',
    q: 'Die Teilchen fliegen mit gleicher Geschwindigkeit senkrecht in dasselbe homogene Magnetfeld. Ordne sie nach dem Radius ihrer Kreisbahn, beginnend mit dem kleinsten.',
    inOrder: [
      'Elektron (−e, Masse etwa m_p/1836)',
      'Proton (+e, Masse m_p)',
      'Deuteron (+e, Masse etwa 2 m_p)',
      'He⁺-Ion (+e, Masse etwa 4 m_p)',
    ],
    why: 'Der Radius r = m·v/(|q|·B) ist bei gleichem v, B und gleichem Ladungsbetrag proportional zur Masse. Das Elektron hat die kleinste Masse und damit den kleinsten Radius; es folgen Proton, Deuteron und He⁺-Ion mit dem vierfachen Radius des Protons.',
    fw: 'Der Bahnradius im Magnetfeld ist r = m·v/(|q|·B). Bei gleicher Geschwindigkeit und gleicher Flussdichte kommt es auf das Verhältnis von Masse und Ladungsbetrag an.',
  }),
)

// ─── ph-j11gk-lb4-millikan: Millikan-Versuch (Schwebemethode, Quantelung) ──────

const millikan: Topic['generate'] = mixedVariants(
  val({
    key: 'millikan-ladung-aus-u',
    q: 'Ein Öltröpfchen der Masse 2,5·10⁻¹⁵ kg schwebt bei der Spannung 459 V zwischen zwei waagerechten Platten im Abstand 6,0 mm; die obere Platte ist die positive. Berechne den Betrag seiner Ladung. Gib das Ergebnis in 10⁻¹⁹ C an (g = 9,81 m/s²; der Auftrieb in Luft wird vernachlässigt).',
    value: 3.21,
    unit: '10⁻¹⁹ C',
    eps: 0.05,
    why: 'Beim Schweben ist q·E = m·g mit E = U/d. Also q = m·g·d/U = 2,5·10⁻¹⁵ kg · 9,81 m/s² · 0,0060 m / 459 V ≈ 3,21·10⁻¹⁹ C. Das sind etwa zwei Elementarladungen. Weil die obere Platte positiv ist, zeigt das Feld nach unten; die elektrische Kraft muss nach oben zeigen, das Tröpfchen ist also negativ geladen.',
    fw: 'Schwebt ein Tröpfchen, sind die Gewichtskraft m·g und die elektrische Kraft q·E betragsgleich und entgegengesetzt gerichtet. Im Plattenkondensator ist E = U/d.',
  }),
  val({
    key: 'millikan-e-differenz',
    q: 'Zwei Öltröpfchen A und B tragen 3 bzw. 7 Elementarladungen. Gemessen wurden die Ladungen q_A = 4,80·10⁻¹⁹ C und q_B = 11,2·10⁻¹⁹ C. Bestimme die Elementarladung aus der Differenz der beiden Messwerte. Gib das Ergebnis in 10⁻¹⁹ C an.',
    value: 1.6,
    unit: '10⁻¹⁹ C',
    eps: 0.03,
    why: 'Der Unterschied der Ladungen beträgt (7 − 3) · e = 4 · e. Also 4 · e = 11,2·10⁻¹⁹ C − 4,80·10⁻¹⁹ C = 6,4·10⁻¹⁹ C und damit e = 1,60·10⁻¹⁹ C.',
    fw: 'Ist die Ladung gequantelt, gilt q = n·e mit einer ganzen Zahl n. Die Differenz zweier Ladungen ist dann ebenfalls ein ganzzahliges Vielfaches von e.',
  }),
  val({
    key: 'millikan-masse-aus-r',
    q: 'Ein kugelförmiges Öltröpfchen hat den Radius 1,0 µm (1 µm = 10⁻⁶ m) und die Dichte 880 kg/m³. Berechne seine Masse. Gib das Ergebnis in 10⁻¹⁵ kg an.',
    value: 3.69,
    unit: '10⁻¹⁵ kg',
    eps: 0.05,
    why: 'Das Volumen ist V = 4/3 · π · r³ = 4/3 · π · (1,0·10⁻⁶ m)³ ≈ 4,19·10⁻¹⁸ m³. Die Masse ist m = ρ · V = 880 kg/m³ · 4,19·10⁻¹⁸ m³ ≈ 3,69·10⁻¹⁵ kg.',
    fw: 'Das Volumen einer Kugel mit dem Radius r ist V = 4/3·π·r³, die Masse folgt aus m = ρ·V. Vor dem Einsetzen rechnet man den Radius in Meter um.',
  }),
  meter({
    key: 'millikan-voltmeter-einstellen',
    q: 'Ein Öltröpfchen der Masse 1,6·10⁻¹⁵ kg trägt genau eine Elementarladung (e = 1,602·10⁻¹⁹ C). Die Platten haben den Abstand 5,0 mm (g = 9,81 m/s²; der Auftrieb in Luft wird vernachlässigt). Berechne die Schwebespannung und stelle sie am Voltmeter ein.',
    mode: 'set',
    min: 0,
    max: 600,
    majorStep: 100,
    minorStep: 10,
    unit: 'V',
    value: 490,
    range: 'Messbereich 0 … 600 V',
    solution: '490 V',
    why: 'Beim Schweben gilt e·U/d = m·g, also U = m·g·d/e = 1,6·10⁻¹⁵ kg · 9,81 m/s² · 0,0050 m / 1,602·10⁻¹⁹ C ≈ 490 V. Zwischen zwei Zahlenmarken liegen zehn Abschnitte zu je 10 V.',
    fw: 'Das Tröpfchen schwebt, wenn die elektrische Kraft q·E = q·U/d der Gewichtskraft m·g entgegengesetzt gleich ist. Die Spannung ergibt sich durch Umstellen dieser Gleichgewichtsbedingung.',
  }),
  nl({
    key: 'millikan-numberline-vielfache',
    q: 'Bei vier Öltröpfchen wurden die Ladungen 3,2; 4,8; 9,6 und 12,8 gemessen (jeweils in 10⁻¹⁹ C). Wie viele Elementarladungen e = 1,602·10⁻¹⁹ C trägt jedes Tröpfchen?',
    min: 0,
    max: 10,
    step: 1,
    labelEvery: 5,
    snap: 1,
    items: [
      { id: 'a', label: '3,2', value: 2 },
      { id: 'b', label: '4,8', value: 3 },
      { id: 'c', label: '9,6', value: 6 },
      { id: 'd', label: '12,8', value: 8 },
    ],
    solution: '3,2 → 2e, 4,8 → 3e, 9,6 → 6e, 12,8 → 8e',
    why: 'Man teilt jede Ladung durch e: 3,2 / 1,602 ≈ 2, 4,8 / 1,602 ≈ 3, 9,6 / 1,602 ≈ 6 und 12,8 / 1,602 ≈ 8. Alle Messwerte sind (im Rahmen der Messgenauigkeit) ganzzahlige Vielfache der Elementarladung.',
    fw: 'Gemessene Ladungen werden als q = n·e gedeutet, wobei n die Anzahl der überschüssigen oder fehlenden Elementarladungen ist. Man bestimmt n, indem man q durch e teilt und auf eine ganze Zahl rundet.',
    instruction: 'Die Zahlengerade zeigt die Anzahl n der Elementarladungen. Ziehe jede Ladung an die passende Stelle.',
  }),
  bar({
    key: 'millikan-bar-haeufigkeit',
    q: 'Bei einer Messreihe wurden zehn Tröpfchen mit diesen Ladungen gemessen (in 10⁻¹⁹ C): 4,8; 3,2; 8,0; 3,2; 4,8; 6,4; 3,2; 4,8; 6,4; 3,2. Ordne jede Ladung der Anzahl n der Elementarladungen zu (e ≈ 1,6·10⁻¹⁹ C) und baue das Säulendiagramm: Wie viele Tröpfchen gibt es für jedes n?',
    categories: ['n = 2', 'n = 3', 'n = 4', 'n = 5'],
    data: [4, 3, 2, 1],
    yMax: 4,
    step: 1,
    yLabel: 'Anzahl Tröpfchen',
    solution: 'n = 2: 4 Tröpfchen, n = 3: 3, n = 4: 2, n = 5: 1',
    why: 'Es gilt 3,2 = 2e (viermal), 4,8 = 3e (dreimal), 6,4 = 4e (zweimal) und 8,0 = 5e (einmal). Die Messwerte häufen sich bei ganzzahligen Vielfachen von e; Werte dazwischen kommen nicht vor.',
    fw: 'Trägt man die gemessenen Ladungen über der Anzahl der Elementarladungen auf, zeigt sich, ob die Ladung nur bestimmte Werte annimmt. Die Zuordnung gelingt durch Teilen durch den Wert der Elementarladung.',
  }),
  mc({
    key: 'millikan-schweben',
    q: 'Zwischen zwei waagerechten Platten schwebt ein Öltröpfchen ruhig. Die obere Platte ist positiv, die untere negativ geladen. Welche Aussage über Ladung und Kräfte ist richtig?',
    right: 'Das Tröpfchen ist negativ geladen; die elektrische Kraft zeigt nach oben und gleicht die Gewichtskraft aus.',
    wrong: [
      'Das Tröpfchen ist positiv geladen; die elektrische Kraft zeigt nach oben und gleicht die Gewichtskraft aus.',
      'Das Tröpfchen ist negativ geladen; die elektrische Kraft zeigt nach unten und verstärkt die Gewichtskraft.',
      'Das Tröpfchen ist positiv geladen; die elektrische Kraft zeigt nach unten und gleicht die Gewichtskraft aus.',
    ],
    why: 'Ein ruhendes Tröpfchen ist im Kräftegleichgewicht: Die Gewichtskraft nach unten wird durch die gleich große elektrische Kraft nach oben ausgeglichen. Das Feld zeigt von der positiven oberen zur negativen unteren Platte, also nach unten. Die Kraft nach oben zeigt entgegen dem Feld, das Tröpfchen muss deshalb negativ geladen sein.',
    fw: 'Ein Körper bleibt in Ruhe, wenn sich alle auf ihn wirkenden Kräfte ausgleichen. Die Gewichtskraft zeigt stets nach unten; die Feldlinien zeigen von der positiven zur negativen Platte und geben die Kraftrichtung auf eine positive Ladung an.',
  }),
  mc({
    key: 'millikan-ladungsverlust',
    q: 'Ein Öltröpfchen schwebt. Durch Röntgenstrahlung verliert es eine seiner Elementarladungen (es trägt danach weniger Überschussladungen), Spannung und Plattenabstand bleiben gleich. Was geschieht?',
    right: 'Es sinkt, weil die elektrische Kraft nach oben kleiner wird als die Gewichtskraft.',
    wrong: [
      'Es steigt, weil die Gewichtskraft kleiner wird als die elektrische Kraft.',
      'Es schwebt weiter, weil die Gewichtskraft von der Ladung unabhängig bleibt.',
      'Es schwebt weiter, weil die angelegte Spannung unverändert bleibt.',
    ],
    why: 'Die elektrische Kraft F = q·E nimmt mit der Ladung ab, die Gewichtskraft m·g bleibt gleich. Damit überwiegt die Gewichtskraft, das Tröpfchen sinkt. Um es wieder zum Schweben zu bringen, müsste man die Spannung erhöhen.',
    fw: 'Die elektrische Kraft auf ein Teilchen ist proportional zu seiner Ladung. Das Kräftegleichgewicht gilt nur, solange Ladung, Masse und Feldstärke zusammenpassen.',
  }),
  mc({
    key: 'millikan-quantelung',
    q: 'Millikan stellte bei vielen Tröpfchen fest, dass sich alle gemessenen Ladungen als ganzzahlige Vielfache eines kleinsten Wertes darstellen ließen. Welche Folgerung ist daraus zu ziehen?',
    right: 'Ladung tritt nur in Portionen auf; es gibt eine kleinste Ladung, die Elementarladung.',
    wrong: [
      'Die Ladung eines Körpers kann jeden beliebigen Wert annehmen, die Häufung war Zufall.',
      'Die Masse eines Tröpfchens ist immer ein ganzzahliges Vielfaches der Elektronenmasse.',
      'Die Tröpfchen laden sich nur durch Aufnahme ganzer Protonen aus der Luft auf.',
    ],
    why: 'Wäre die Ladung kontinuierlich veränderbar, wären auch Werte zwischen den Vielfachen zu erwarten. Die Messungen zeigen stattdessen Häufungen bei q = n·e: Die Ladung ist gequantelt, die kleinste vorkommende Portion ist e ≈ 1,602·10⁻¹⁹ C.',
    fw: 'Manche Größen können jeden beliebigen Wert annehmen, andere nur bestimmte Werte. Welche Art vorliegt, entscheidet man anhand vieler Messwerte.',
  }),
  mc({
    key: 'millikan-warum-oel',
    q: 'Warum beobachtet man im Millikan-Versuch winzige geladene Öltröpfchen und nicht einzelne Elektronen direkt?',
    right: 'Ein Elektron ist unsichtbar; ein Tröpfchen mit wenigen Überschussladungen sieht man im Mikroskop und kann es schweben lassen.',
    wrong: [
      'Öl leitet den Strom besonders gut und gibt die Ladung deshalb gleichmäßig an die Platten ab.',
      'Öltröpfchen sind immer elektrisch neutral und lassen sich nur deshalb sehr genau wiegen.',
      'Jedes Öltröpfchen trägt genau eine Elementarladung, deshalb genügt es, die Tröpfchen zu zählen.',
    ],
    why: 'Die Kräfte auf ein einzelnes Elektron kann man nicht direkt beobachten. Ein Öltröpfchen ist im Mikroskop sichtbar, trägt aber nur wenige Überschussladungen, sodass man durch Einstellen der Spannung sein Kräftegleichgewicht sichtbar machen und daraus die Ladung berechnen kann.',
    fw: 'Mikroskopisch kleine Ladungsmengen lassen sich indirekt über ihre Kraftwirkung auf makroskopisch beobachtbare Körper untersuchen. Entscheidend ist, dass Masse und Feldstärke bekannt sind.',
  }),
  srt({
    key: 'millikan-sort-ablauf',
    q: 'Ordne die Schritte des Millikan-Versuchs in der richtigen zeitlichen Reihenfolge.',
    inOrder: [
      'Öl wird mit einem Zerstäuber fein zerstäubt; die Tröpfchen laden sich dabei durch Reibung auf.',
      'Ein Tröpfchen gelangt durch ein kleines Loch in den Raum zwischen den Kondensatorplatten.',
      'Man legt eine Spannung an und regelt sie, bis das beobachtete Tröpfchen im Mikroskop schwebt.',
      'Man liest die Schwebespannung am Voltmeter ab.',
      'Aus Masse, Plattenabstand und Schwebespannung berechnet man die Ladung des Tröpfchens.',
    ],
    why: 'Zuerst entstehen die geladenen Tröpfchen, dann gelangt eines zwischen die Platten. Erst danach kann man die Spannung bis zum Schweben regeln, ablesen und aus den Messwerten die Ladung berechnen.',
    fw: 'Im Millikan-Versuch beobachtet man ein einzelnes Öltröpfchen im Kondensator. Seine Ladung folgt aus der Gleichgewichtsbedingung q·E = m·g mit E = U/d.',
  }),
  ms({
    key: 'millikan-ms-auswertung',
    q: 'Welche Aussagen zur Schwebemethode im Millikan-Versuch sind richtig?',
    right: [
      'Die elektrische Kraft muss der Gewichtskraft entgegengesetzt gleich sein.',
      'Bei gleicher Ladung braucht ein schwereres Tröpfchen eine größere Schwebespannung.',
      'Trägt das Tröpfchen mehr Überschussladungen, genügt bei gleicher Masse eine kleinere Spannung.',
    ],
    wrong: [
      'Die Schwebespannung ist von der Masse des Tröpfchens unabhängig.',
      'Die Ladung eines Tröpfchens kann jeden beliebigen Wert annehmen.',
      'Beim Schweben wirken keinerlei Kräfte auf das Tröpfchen.',
    ],
    why: 'Aus q·U/d = m·g folgt U = m·g·d/q: Die Spannung wächst mit der Masse und sinkt mit der Ladung. Beim Schweben wirken zwei gleich große, entgegengesetzte Kräfte, und die gemessenen Ladungen sind ganzzahlige Vielfache von e.',
    fw: 'Die Gleichgewichtsbedingung beim Schweben lautet q·E = m·g, im Plattenkondensator ist E = U/d. Aus ihr lässt sich ablesen, wie die Schwebespannung von Masse, Ladung und Plattenabstand abhängt.',
  }),
  ce({
    key: 'millikan-ce-spannung',
    q: 'Ein bestimmtes Tröpfchen schwebt bei der Spannung 400 V. Ordne jeder Änderung die neue Schwebespannung zu (jeweils nur die genannte Änderung).',
    pairs: [
      ['Das Tröpfchen trägt doppelt so viele Elementarladungen.', '200 V'],
      ['Das Tröpfchen hat die doppelte Masse.', '800 V'],
      ['Der Plattenabstand wird verdreifacht.', '1200 V'],
      ['Ladung und Masse des Tröpfchens werden beide verdreifacht.', '400 V (unverändert)'],
    ],
    why: 'Mit U = m·g·d/q verdoppelt doppelte Masse die Spannung, doppelte Ladung halbiert sie, ein dreifacher Plattenabstand verdreifacht sie. Werden Masse und Ladung beide verdreifacht, kürzt sich der Faktor 3 heraus.',
    fw: 'Aus der Gleichgewichtsbedingung q·U/d = m·g folgt U = m·g·d/q. Die Spannung ist proportional zu Masse und Plattenabstand und umgekehrt proportional zur Ladung.',
    leftTitle: 'Änderung',
    rightTitle: 'Neue Schwebespannung',
  }),
  pm({
    key: 'millikan-bauteile-pm',
    q: 'Ordne jedem Bauteil des Millikan-Versuchs seine Aufgabe zu.',
    pairs: [
      ['Zerstäuber', 'erzeugt feine Öltröpfchen, die sich durch Reibung aufladen'],
      ['Plattenkondensator mit einstellbarer Spannung', 'erzeugt das homogene elektrische Feld, das das Tröpfchen trägt'],
      ['Mikroskop mit Beleuchtung', 'macht das Tröpfchen sichtbar, sodass man sein Schweben beurteilen kann'],
      ['Voltmeter', 'liefert die Schwebespannung für die Auswertung'],
    ],
    why: 'Der Zerstäuber liefert die Tröpfchen, der Kondensator das Feld, das Mikroskop die Beobachtung des einzelnen Tröpfchens und das Voltmeter die Messgröße U. Aus U, d und der Masse des Tröpfchens ergibt sich die Ladung.',
    fw: 'Ein Versuchsaufbau besteht aus Teilen, die jeweils eine feste Aufgabe haben. Die Auswertung kombiniert die Messwerte aller Teile.',
  }),
  mc({
    key: 'millikan-ergebnis',
    q: 'Welche Größe konnte Millikan mit seinen Schwebemessungen unmittelbar bestimmen?',
    right: 'die Elementarladung e, den Betrag der kleinsten Ladung',
    wrong: [
      'die Masse des Elektrons, ohne weitere Messung',
      'das Verhältnis aus Ladung und Masse des Elektrons',
      'die Lichtgeschwindigkeit im Vakuum',
    ],
    why: 'Die Schwebemethode liefert die Ladung einzelner Tröpfchen. Weil alle Werte ganzzahlige Vielfache eines Grundwertes sind, ergibt sich daraus die Elementarladung e ≈ 1,602·10⁻¹⁹ C. Das Verhältnis e/m folgt aus anderen Experimenten, erst mit beiden Werten ergibt sich die Elektronenmasse.',
    fw: 'Kennt man die Masse eines Tröpfchens und die Bedingung, unter der es schwebt, lässt sich seine Ladung berechnen. Welche weiteren Größen man daraus ableiten kann, hängt davon ab, welche Werte zusätzlich bekannt sind.',
  }),
)

// ─── ph-j11gk-lb4-ablenkung: Ablenkung im Querfeld und Beschleuniger ───────────

const ablenkung: Topic['generate'] = mixedVariants(
  val({
    key: 'abl-ablenkung-y',
    q: 'Elektronen werden aus der Ruhe durch 500 V beschleunigt und fliegen dann mittig und senkrecht zu den Feldlinien in einen Plattenkondensator (Plattenlänge 5,0 cm, Plattenabstand 2,0 cm, Spannung 100 V). Wie weit sind sie beim Verlassen des Kondensators von ihrer ursprünglichen Flugachse abgelenkt? Gib das Ergebnis in mm an (e = 1,602·10⁻¹⁹ C, m_e = 9,11·10⁻³¹ kg).',
    value: 6.25,
    unit: 'mm',
    eps: 0.1,
    why: 'Eintrittsgeschwindigkeit: v₀ = √(2·e·U_B/m) = √(2 · 1,602·10⁻¹⁹ C · 500 V / 9,11·10⁻³¹ kg) ≈ 1,33·10⁷ m/s. Durchflugzeit: t = l/v₀ = 0,050 m / 1,33·10⁷ m/s ≈ 3,77·10⁻⁹ s. Querbeschleunigung: a = e·U/(m·d) ≈ 8,79·10¹⁴ m/s². Ablenkung: y = ½·a·t² ≈ 6,25·10⁻³ m = 6,25 mm. Das ist weniger als der halbe Plattenabstand (10 mm), das Elektron verlässt den Kondensator also.',
    fw: 'Im Kondensator bewegt sich das Elektron in Flugrichtung gleichförmig mit v₀ und quer dazu gleichmäßig beschleunigt mit a = q·E/m. Die Durchflugzeit ist t = l/v₀, die Ablenkung am Plattenende y = ½·a·t².',
  }),
  val({
    key: 'abl-querbeschleunigung',
    q: 'Zwischen den Platten eines Ablenkkondensators (Abstand 2,0 cm) liegt die Spannung 80 V. Wie groß ist die Beschleunigung eines Elektrons quer zur Flugrichtung? Gib das Ergebnis in 10¹⁴ m/s² an (e = 1,602·10⁻¹⁹ C, m_e = 9,11·10⁻³¹ kg).',
    value: 7.03,
    unit: '10¹⁴ m/s²',
    eps: 0.11,
    why: 'Die Feldstärke ist E = U/d = 80 V / 0,020 m = 4000 V/m. Die Kraft beträgt F = e·E = 6,41·10⁻¹⁶ N, die Beschleunigung a = F/m = 6,41·10⁻¹⁶ N / 9,11·10⁻³¹ kg ≈ 7,03·10¹⁴ m/s².',
    fw: 'Die Querbeschleunigung folgt aus dem zweiten newtonschen Gesetz a = F/m mit der elektrischen Kraft F = q·E. Die Feldstärke im Plattenkondensator ist E = U/d.',
  }),
  val({
    key: 'abl-winkel',
    q: 'Ein Elektron tritt mit v₀ = 2,0·10⁷ m/s senkrecht in ein homogenes Feld der Stärke 4,0 kV/m ein; der Kondensator ist 4,0 cm lang. Unter welchem Winkel zur ursprünglichen Flugrichtung verlässt es das Feld? Gib das Ergebnis in ° an (e = 1,602·10⁻¹⁹ C, m_e = 9,11·10⁻³¹ kg).',
    value: 4,
    unit: '°',
    eps: 0.1,
    why: 'Beschleunigung: a = e·E/m ≈ 7,03·10¹⁴ m/s². Durchflugzeit: t = l/v₀ = 0,040 m / 2,0·10⁷ m/s = 2,0·10⁻⁹ s. Quergeschwindigkeit: v_y = a·t ≈ 1,41·10⁶ m/s. Winkel: tan α = v_y/v₀ ≈ 0,0703, also α ≈ 4,0°.',
    fw: 'Beim Verlassen des Feldes setzt sich die Geschwindigkeit aus v₀ in Flugrichtung und v_y = a·t quer dazu zusammen. Der Winkel zur ursprünglichen Richtung folgt aus tan α = v_y/v₀.',
  }),
  val({
    key: 'abl-zyklotron-frequenz',
    q: 'In einem Zyklotron laufen Protonen in einem Magnetfeld der Flussdichte 1,5 T um. Mit welcher Frequenz muss die Spannung zwischen den beiden D-förmigen Hälften wechseln, damit die Protonen bei jedem Spaltdurchgang beschleunigt werden? Gib das Ergebnis in MHz an (e = 1,602·10⁻¹⁹ C, m_p = 1,673·10⁻²⁷ kg).',
    value: 22.9,
    unit: 'MHz',
    eps: 0.35,
    why: 'Die Umlaufdauer ist T = 2π·m/(e·B); die Spannung muss mit der Frequenz f = 1/T = e·B/(2π·m) = 1,602·10⁻¹⁹ C · 1,5 T / (2π · 1,673·10⁻²⁷ kg) ≈ 2,29·10⁷ Hz = 22,9 MHz wechseln.',
    fw: 'Das Wechselfeld im Spalt muss mit der Umlaufdauer der Teilchen im Magnetfeld im Takt sein. Die Umlaufdauer folgt aus T = 2π·r/v mit dem Radius aus der Gleichsetzung von Lorentzkraft und Zentripetalkraft.',
  }),
  val({
    key: 'abl-zyklotron-energie',
    q: 'Ein Zyklotron hat am äußeren Rand den Bahnradius 10 cm und die Flussdichte 1,0 T. Welche kinetische Energie haben die Protonen beim Verlassen? Rechne nichtrelativistisch und gib das Ergebnis in keV an (e = 1,602·10⁻¹⁹ C, m_p = 1,673·10⁻²⁷ kg).',
    value: 479,
    unit: 'keV',
    eps: 7,
    why: 'Aus r = m·v/(e·B) folgt v = e·B·r/m = 1,602·10⁻¹⁹ C · 1,0 T · 0,10 m / 1,673·10⁻²⁷ kg ≈ 9,58·10⁶ m/s. Die kinetische Energie ist E = ½·m·v² ≈ 7,67·10⁻¹⁴ J ≈ 4,79·10⁵ eV = 479 keV.',
    fw: 'Die Endgeschwindigkeit der Teilchen ergibt sich aus dem Radius der äußersten Bahn: Er legt zusammen mit B die Geschwindigkeit fest. Mit E_kin = ½·m·v² erhält man daraus die Energie, die man auch in eV angeben kann.',
  }),
  bar({
    key: 'abl-bar-zyklotron',
    q: 'Ein Proton im Zyklotron gewinnt bei jedem Spaltdurchgang dieselbe Energie. Nach dem ersten Spaltdurchgang läuft es auf einer Kreisbahn mit dem Radius r₁. Baue das Säulendiagramm: Welchen Radius (in Einheiten von r₁) hat die Bahn nach N = 1, 4, 9 und 16 Spaltdurchgängen?',
    categories: ['N = 1', 'N = 4', 'N = 9', 'N = 16'],
    data: [1, 2, 3, 4],
    yMax: 4,
    step: 1,
    yLabel: 'Radius in Einheiten r₁',
    solution: 'N = 1: 1, N = 4: 2, N = 9: 3, N = 16: 4',
    why: 'Die kinetische Energie wächst proportional zu N, die Geschwindigkeit damit proportional zu √N. Weil der Radius r = m·v/(q·B) proportional zu v ist, gilt r ∝ √N: Für N = 4, 9 und 16 ergibt sich der 2-, 3- und 4-fache Radius.',
    fw: 'Die Energie eines Teilchens im Zyklotron wächst mit jedem Spaltdurchgang um denselben Betrag. Der Radius der Bahn hängt über r = m·v/(q·B) von der Geschwindigkeit ab, diese über E_kin = ½·m·v² von der Energie.',
  }),
  draw({
    key: 'abl-draw-vy-t',
    q: 'Ein Elektron wird in einem Plattenkondensator quer zur Flugrichtung mit a = 2,0·10¹⁵ m/s² beschleunigt und startet mit der Quergeschwindigkeit null. Zeichne als Strecke die Quergeschwindigkeit v_y in Abhängigkeit von der Zeit t für 0 bis 4 ns. Waagerechte Achse x: Zeit t in ns, senkrechte Achse y: v_y in 10⁶ m/s (1 ns = 10⁻⁹ s).',
    scene: segmentScene([0, 5], [0, 10], { x1: 0, y1: 0, x2: 4, y2: 8 }),
    tools: ['select', 'segment', 'delete'],
    solution: 'Strecke von (0 | 0) nach (4 | 8)',
    why: 'Bei gleichmäßiger Beschleunigung aus der Ruhe gilt v_y = a·t. Nach 4 ns ist v_y = 2,0·10¹⁵ m/s² · 4·10⁻⁹ s = 8,0·10⁶ m/s. Das v_y-t-Diagramm ist eine Ursprungsgerade von (0 | 0) bis (4 | 8).',
    fw: 'Bei konstanter Beschleunigung a wächst die Geschwindigkeit gleichmäßig mit der Zeit, wenn die Bewegung aus der Ruhe beginnt. Die Steigung im v-t-Diagramm entspricht der Beschleunigung.',
    instruction: 'Wähle das Werkzeug „Strecke“ und setze Anfangs- und Endpunkt der Strecke:',
  }),
  click({
    key: 'abl-rueckverlaengerung',
    q: 'Ein Elektron fliegt bei E (0 | 4) waagerecht in einen Ablenkkondensator ein, der sich von x = 0 bis x = 6 erstreckt (die Platten sind nicht eingezeichnet). Es verlässt den Kondensator bei A (6 | 2) und fliegt dann geradlinig durch den Punkt S (9 | 0) weiter. Verlängert man die Gerade durch S und A rückwärts, schneidet sie die ursprüngliche Flugachse y = 4 in einem Punkt. Tippe diesen Schnittpunkt an (1 Einheit = 1 Kästchen).',
    points: [{ x: 3, y: 4 }],
    xRange: [0, 10],
    yRange: [0, 6],
    markers: [
      { x: 0, y: 4, label: 'E' },
      { x: 6, y: 2, label: 'A' },
      { x: 9, y: 0, label: 'S' },
    ],
    solution: 'Schnittpunkt (3 | 4), die Mitte des Kondensators',
    why: 'Die Gerade durch S (9 | 0) und A (6 | 2) steigt nach links je 3 Einheiten um 2 Einheiten an. Von A (y = 2) bis zur Flugachse y = 4 sind es 2 Einheiten Höhenunterschied, also 3 Einheiten nach links: x = 6 − 3 = 3. Der Schnittpunkt liegt in der Mitte des Kondensators; das Elektron scheint aus der Plattenmitte zu kommen.',
    fw: 'Außerhalb des Kondensators wirkt keine Kraft mehr, das Elektron fliegt gleichförmig geradeaus. Im Feld selbst ist die Bahn eine Parabel.',
    instruction: 'Tippe auf den gesuchten Schnittpunkt im Koordinatensystem:',
  }),
  mc({
    key: 'abl-linearbeschleuniger',
    q: 'Warum werden die Driftröhren eines Linearbeschleunigers in Flugrichtung immer länger?',
    right: 'Die Teilchen werden schneller und legen in einer halben Periode eine immer längere Strecke zurück.',
    wrong: [
      'Die Teilchen werden langsamer und brauchen deshalb längere Röhren zum Abbremsen.',
      'Mit der Energie wächst auch die Ladung der Teilchen, deshalb braucht man mehr Platz.',
      'Längere Röhren schirmen das Feld besser ab, wenn die Teilchen schwerer werden.',
    ],
    why: 'Die Wechselspannung schaltet in gleichen Zeitabständen um. Damit die Teilchen bei jedem Spalt im richtigen Moment ankommen, muss die Röhrenlänge zur wachsenden Geschwindigkeit passen: Länge = Geschwindigkeit · halbe Periodendauer.',
    fw: 'Im Linearbeschleuniger werden die Teilchen in den Spalten zwischen Driftröhren beschleunigt; in den Röhren selbst wirkt kein Feld. Die Teilchen müssen jeweils dann im Spalt sein, wenn die Spannung die passende Polung hat.',
  }),
  ms({
    key: 'abl-ms-zyklotron',
    q: 'Welche Aussagen über ein Zyklotron sind richtig?',
    right: [
      'Das Magnetfeld hält die Teilchen auf Kreisbahnen.',
      'Das elektrische Wechselfeld im Spalt erhöht die Energie der Teilchen.',
      'Mit wachsender Geschwindigkeit nimmt der Bahnradius zu.',
    ],
    wrong: [
      'Das Magnetfeld erhöht bei jedem Umlauf die Energie der Teilchen.',
      'Die Polung der Spaltspannung bleibt während des Betriebs konstant.',
      'Schnellere Teilchen brauchen für einen Umlauf deutlich länger als langsamere.',
    ],
    why: 'Die Lorentzkraft hält die Teilchen auf Kreisbahnen, ändert aber ihre Energie nicht. Die Energie gewinnen sie im Spalt zwischen den D-Hälften, wo die Spannung bei jedem Durchgang passend umgepolt wird. Mit der Geschwindigkeit wächst der Radius, die Umlaufdauer bleibt nahezu gleich.',
    fw: 'Im Zyklotron wirken ein Magnetfeld und ein elektrisches Wechselfeld zusammen. Welches Feld die Energie ändert, folgt daraus, ob die Kraft eine Komponente in Bewegungsrichtung hat.',
  }),
  mc({
    key: 'abl-proton-elektron',
    q: 'Ein Elektron und ein Proton werden nacheinander durch dieselbe Spannung U_B aus der Ruhe beschleunigt und treten dann mittig und senkrecht in denselben Ablenkkondensator ein. Wie unterscheiden sich ihre Ablenkungen am Ende des Kondensators?',
    right: 'Beide werden gleich weit abgelenkt, aber in entgegengesetzte Richtungen.',
    wrong: [
      'Das Elektron wird weiter abgelenkt, weil es leichter ist.',
      'Das Proton wird weiter abgelenkt, weil es mehr Masse besitzt.',
      'Das Proton wird gar nicht abgelenkt, weil es zu schwer ist.',
    ],
    why: 'Die Ablenkung ergibt sich zu y = U·l²/(4·d·U_B): Ladung und Masse kürzen sich heraus. Das leichte Elektron hat zwar die größere Querbeschleunigung, aber auch die kürzere Flugzeit; beide Effekte heben sich auf. Wegen der entgegengesetzten Vorzeichen der Ladungen zeigen die Ablenkungen in entgegengesetzte Richtungen.',
    fw: 'Die Ablenkung ergibt sich aus y = ½·a·t² mit a = q·E/m und t = l/v₀. Dabei hängt v₀ über q·U_B = ½·m·v₀² von der Teilchensorte ab.',
  }),
  ce({
    key: 'abl-ce-ablenkung',
    q: 'Ein Teilchenstrahl wird in einem Plattenkondensator abgelenkt. Ordne jeder Änderung (alles andere bleibt gleich) die Wirkung auf die Ablenkung am Plattenende zu.',
    pairs: [
      ['Die Spannung am Ablenkkondensator wird verdreifacht.', 'Die Ablenkung wird dreimal so groß.'],
      ['Die Beschleunigungsspannung der Teilchen wird verdoppelt.', 'Die Ablenkung halbiert sich.'],
      ['Die Länge der Kondensatorplatten wird verdoppelt.', 'Die Ablenkung wird viermal so groß.'],
      ['Der Plattenabstand wird vervierfacht.', 'Die Ablenkung sinkt auf ein Viertel.'],
    ],
    why: 'Die Ablenkung y = U·l²/(4·d·U_B) ist proportional zur Ablenkspannung U und zum Quadrat der Plattenlänge l, aber umgekehrt proportional zu Plattenabstand d und Beschleunigungsspannung U_B. Daraus ergeben sich die Faktoren 3, 1/2, 4 und 1/4.',
    fw: 'Für Elektronen, die zuerst durch die Spannung U_B beschleunigt werden, gilt am Ende eines Ablenkkondensators y = U·l²/(4·d·U_B). Jede Änderung setzt man in diese Beziehung ein und bildet das Verhältnis.',
    leftTitle: 'Änderung',
    rightTitle: 'Wirkung auf die Ablenkung',
  }),
  pm({
    key: 'abl-pm-geraete',
    q: 'Ordne jedem Gerät bzw. Bauteil sein Prinzip zu.',
    pairs: [
      ['Elektronenkanone', 'geheizte Kathode setzt Elektronen frei, eine Beschleunigungsspannung gibt ihnen Energie'],
      ['Ablenkkondensator', 'ein elektrisches Querfeld ändert die Flugrichtung der Teilchen'],
      ['Linearbeschleuniger', 'Teilchen werden in den Spalten zwischen Driftröhren durch Wechselspannung beschleunigt'],
      ['Zyklotron', 'Teilchen laufen im Magnetfeld auf Kreisbahnen und werden bei jedem Spaltdurchgang beschleunigt'],
    ],
    why: 'Die Elektronenkanone erzeugt und beschleunigt Elektronen, der Ablenkkondensator lenkt sie mit einem Querfeld ab. Der Linearbeschleuniger erreicht hohe Energien durch viele Spalte hintereinander, das Zyklotron nutzt dieselbe Beschleunigungsstrecke mehrfach auf einer Spiralbahn.',
    fw: 'Beschleuniger erhöhen die Energie geladener Teilchen mit elektrischen Feldern, Magnetfelder dienen zum Ablenken und Führen. Die einzelnen Bauformen unterscheiden sich darin, wie sie beide Felder kombinieren.',
  }),
  ms({
    key: 'abl-ms-ablenkrichtung',
    q: `Du blickst von vorn auf die Zeichenebene. Teilchen fliegen mittig nach rechts durch einen Plattenkondensator mit waagerechten Platten; die obere Platte ist positiv, die untere negativ geladen. Die Schwerkraft wird vernachlässigt. Welche Aussagen über die Ablenkung sind richtig?`,
    right: [
      'Ein Elektron wird nach oben abgelenkt.',
      'Ein Proton wird nach unten abgelenkt.',
      'Ein Neutron fliegt geradlinig weiter.',
    ],
    wrong: [
      'Ein Elektron wird nach unten abgelenkt.',
      'Ein Proton wird nach oben abgelenkt.',
      'Alle Teilchen werden unabhängig von ihrer Ladung nach unten abgelenkt.',
    ],
    why: 'Die Feldlinien zeigen von der oberen positiven zur unteren negativen Platte, also nach unten. Das Proton (positiv) erfährt die Kraft in Feldrichtung und wird nach unten abgelenkt, das Elektron (negativ) entgegen dem Feld nach oben. Das Neutron trägt keine Ladung und erfährt keine elektrische Kraft.',
    fw: 'Die Feldlinien zeigen von der positiven zur negativen Platte und geben die Kraftrichtung auf eine positive Ladung an. Auf eine negative Ladung wirkt die Kraft entgegengesetzt, auf ungeladene Teilchen keine.',
  }),
  mc({
    key: 'abl-vakuum',
    q: 'Warum bewegen sich die Teilchen in Beschleunigern und Elektronenstrahlröhren im Vakuum?',
    right: 'Sonst stoßen sie mit Luftmolekülen zusammen, werden gestreut und verlieren Energie.',
    wrong: [
      'Luft ist ein elektrischer Leiter und würde die Spannung zwischen den Platten sofort ausgleichen.',
      'Teilchen können sich nur im Vakuum bewegen, in Luft werden sie festgehalten.',
      'Im Vakuum gibt es kein Magnetfeld, das die Teilchen stören könnte.',
    ],
    why: 'In Luft würden die Teilchen schon nach sehr kurzer Strecke auf Gasmoleküle treffen, ihre Richtung ändern und ihre Energie abgeben. Im Hochvakuum sind die freien Weglängen so groß, dass sie den Beschleuniger ungestört durchlaufen können.',
    fw: 'Teilchen in einem Gas treffen auf Gasmoleküle. Wie weit ein Teilchen im Mittel ungestört fliegt, nennt man mittlere freie Weglänge; sie hängt von der Dichte des Gases ab.',
  }),
  mc({
    key: 'abl-zyklotron-takt',
    q: 'Im Zyklotron wird die Spannung zwischen den D-Hälften mit konstanter Frequenz umgepolt, obwohl die Protonen immer schneller werden. Warum funktioniert das (bei nicht zu hohen Energien)?',
    right: 'Die Umlaufdauer ist von der Geschwindigkeit unabhängig: Schnellere Teilchen laufen auf größeren Kreisen.',
    wrong: [
      'Die Teilchen werden im Magnetfeld abgebremst, bis ihre Geschwindigkeit wieder konstant ist.',
      'Die Umlaufdauer nimmt mit wachsender Geschwindigkeit im gleichen Maß ab, wie die Frequenz steigt.',
      'Das Magnetfeld wird bei steigender Geschwindigkeit automatisch stärker und hält den Radius gleich.',
    ],
    why: 'Mit T = 2π·m/(q·B) enthält die Umlaufdauer nur Masse, Ladung und Flussdichte. Die wachsende Geschwindigkeit wird durch den wachsenden Radius genau ausgeglichen. Erst bei sehr hohen Geschwindigkeiten (relativistische Massenzunahme) gilt das nicht mehr.',
    fw: 'Die Umlaufdauer auf einer Kreisbahn ist T = 2π·r/v. Der Radius der Bahn im Magnetfeld folgt aus der Gleichsetzung von Lorentzkraft und Zentripetalkraft.',
  }),
)

// ─── ph-j11gk-lb4-anwendung: Technische Anwendungen ───────────────────────────

const anwendung: Topic['generate'] = mixedVariants(
  val({
    key: 'anw-wien-v',
    q: 'Ein Geschwindigkeitsfilter (Wien-Filter) besteht aus einem Plattenkondensator (Spannung 600 V, Plattenabstand 3,0 cm) und einem dazu senkrechten Magnetfeld der Flussdichte 40 mT (1 mT = 10⁻³ T). Mit welcher Geschwindigkeit durchfliegen Teilchen den Filter geradlinig? Gib das Ergebnis in km/s an.',
    value: 500,
    unit: 'km/s',
    eps: 7.5,
    why: 'Die Feldstärke ist E = U/d = 600 V / 0,030 m = 20 000 V/m. Geradeaus fliegen Teilchen, für die q·E = q·v·B gilt, also v = E/B = 20 000 V/m / 0,040 T = 5,0·10⁵ m/s = 500 km/s.',
    fw: 'Im Geschwindigkeitsfilter sind die elektrische Kraft F = q·E und die Lorentzkraft F = q·v·B entgegengerichtet. Geradeaus fliegen nur Teilchen, bei denen sich beide Kräfte aufheben.',
  }),
  val({
    key: 'anw-ms-radius',
    q: 'Einfach positiv geladene Neon-Ionen mit der Masse 20 u (1 u = 1,661·10⁻²⁷ kg) werden aus der Ruhe mit 2,0 kV beschleunigt und treten senkrecht in ein Magnetfeld der Flussdichte 0,20 T ein. Berechne den Radius ihrer Kreisbahn. Gib das Ergebnis in cm an (e = 1,602·10⁻¹⁹ C).',
    value: 14.4,
    unit: 'cm',
    eps: 0.2,
    why: 'Masse: m = 20 · 1,661·10⁻²⁷ kg = 3,32·10⁻²⁶ kg. Geschwindigkeit: v = √(2·e·U/m) = √(2 · 1,602·10⁻¹⁹ C · 2000 V / 3,32·10⁻²⁶ kg) ≈ 1,39·10⁵ m/s. Radius: r = m·v/(e·B) = 3,32·10⁻²⁶ kg · 1,39·10⁵ m/s / (1,602·10⁻¹⁹ C · 0,20 T) ≈ 0,144 m = 14,4 cm.',
    fw: 'Im Massenspektrometer wird das Ion zuerst durch die Spannung U beschleunigt (q·U = ½·m·v²) und läuft dann im Magnetfeld auf einer Kreisbahn mit r = m·v/(q·B). Beide Schritte rechnet man nacheinander.',
  }),
  val({
    key: 'anw-ms-massenverhaeltnis',
    q: 'In einem Massenspektrometer durchlaufen zwei einfach positiv geladene Ionensorten A und B dieselbe Beschleunigungsspannung und fliegen dann in dasselbe Magnetfeld. Ihre Bahnradien betragen r_A = 9,0 cm und r_B = 10,8 cm. Wie groß ist das Verhältnis m_B/m_A der Ionenmassen?',
    value: 1.44,
    unit: '',
    eps: 0.02,
    why: 'Aus q·U = ½·m·v² und r = m·v/(q·B) folgt r = √(2·m·U/q)/B, also r² ∝ m bei gleichem q, U und B. Damit ist m_B/m_A = (r_B/r_A)² = (10,8 / 9,0)² = 1,2² = 1,44.',
    fw: 'Nach der Beschleunigung mit der Spannung U gilt q·U = ½·m·v², im Magnetfeld ist r = m·v/(q·B). Beide Gleichungen zusammen verknüpfen den Bahnradius mit der Masse des Ions.',
  }),
  val({
    key: 'anw-hall-proportional',
    q: 'Ein Hall-Sensor liefert bei konstanter Stromstärke durch das Plättchen und der Flussdichte 20 mT die Hall-Spannung 1,5 mV. Welche Hall-Spannung ergibt sich bei gleicher Stromstärke und der Flussdichte 50 mT? Gib das Ergebnis in mV an.',
    value: 3.75,
    unit: 'mV',
    eps: 0.06,
    why: 'Im Gleichgewicht ist die elektrische Kraft q·E_H gleich der Lorentzkraft q·v·B, also U_H = E_H·b = v·B·b. Bei konstanter Stromstärke ist v konstant, deshalb ist U_H proportional zu B: 1,5 mV · 50/20 = 3,75 mV.',
    fw: 'Im Hall-Sensor lenkt das Magnetfeld die bewegten Ladungsträger quer zur Stromrichtung ab, sodass zwischen den Seiten des Plättchens eine Spannung entsteht. Wie diese Spannung von B abhängt, ergibt sich aus dem Gleichgewicht von elektrischer Kraft und Lorentzkraft.',
  }),
  meter({
    key: 'anw-voltmeter-hall',
    q: 'Ein Hall-Sensor wird in ein Magnetfeld gebracht. Ein Millivoltmeter zeigt die dabei entstehende Hall-Spannung an. Lies die Spannung ab.',
    mode: 'read',
    min: 0,
    max: 5,
    majorStep: 1,
    minorStep: 0.2,
    unit: 'mV',
    value: 3.2,
    range: 'Messbereich 0 … 5 mV',
    solution: '3,2 mV',
    why: 'Zwischen zwei Zahlenmarken (Abstand 1 mV) liegen fünf Abschnitte, ein Teilstrich steht also für 0,2 mV. Der Zeiger steht einen Teilstrich hinter der 3: 3,2 mV. Bei gleicher Stromstärke würde die doppelte Flussdichte die doppelte Hall-Spannung ergeben.',
    fw: 'Beim Ablesen eines Zeigerinstruments bestimmt man zuerst, wofür ein Teilstrich steht, und zählt dann ab der nächsten Zahlenmarke. Die Hall-Spannung ist in der Regel klein und wird deshalb in Millivolt angegeben.',
  }),
  nl({
    key: 'anw-numberline-ms-radien',
    q: 'Einfach positiv geladene Ionen durchlaufen in einem Massenspektrometer dieselbe Beschleunigungsspannung und fliegen dann in dasselbe Magnetfeld. Ein ¹H⁺-Ion (Massenzahl A = 1) trifft nach einem Halbkreis mit dem Radius 1,5 cm auf. Bei welchem Radius in cm treffen Ionen der Massenzahlen 4, 16, 25 und 36 auf?',
    min: 0,
    max: 10,
    step: 1,
    labelEvery: 5,
    snap: 0.5,
    items: [
      { id: 'a4', label: 'A = 4', value: 3 },
      { id: 'a16', label: 'A = 16', value: 6 },
      { id: 'a25', label: 'A = 25', value: 7.5 },
      { id: 'a36', label: 'A = 36', value: 9 },
    ],
    solution: 'A = 4: 3 cm, A = 16: 6 cm, A = 25: 7,5 cm, A = 36: 9 cm',
    why: 'Bei gleicher Ladung, Spannung und Flussdichte ist r proportional zu √m. Damit gilt r = 1,5 cm · √A: Für A = 4 ist √A = 2 (3 cm), für A = 16 ist √A = 4 (6 cm), für A = 25 ist √A = 5 (7,5 cm), für A = 36 ist √A = 6 (9 cm).',
    fw: 'Aus q·U = ½·m·v² und r = m·v/(q·B) folgt, wie der Bahnradius von der Ionenmasse abhängt. Man bildet das Verhältnis zum Bahnradius des Vergleichsions.',
    instruction: 'Ziehe jedes Ion an die passende Stelle der Zahlengeraden (Radius in cm).',
  }),
  mc({
    key: 'anw-hall-prinzip',
    q: 'Ein stromdurchflossenes Halbleiterplättchen befindet sich in einem Magnetfeld senkrecht zur Plättchenebene. Wie entsteht die Hall-Spannung quer zur Stromrichtung?',
    right: 'Ladungsträger werden zu einer Seite gelenkt; dort sammelt sich Ladung, bis das elektrische Feld die Ablenkung ausgleicht.',
    wrong: [
      'Das Magnetfeld erwärmt das Plättchen ungleichmäßig, dadurch entsteht quer eine Thermospannung.',
      'Das Magnetfeld induziert im ruhenden Plättchen eine Spannung, ohne dass Ladungsträger abgelenkt werden.',
      'Das Magnetfeld erhöht den Widerstand des Plättchens, dadurch fällt längs mehr Spannung ab.',
    ],
    why: 'Die bewegten Ladungsträger werden durch die Lorentzkraft zur Seite gelenkt. An den Seiten entsteht ein Ladungsüberschuss, der ein elektrisches Querfeld erzeugt. Im Gleichgewicht kompensiert die elektrische Kraft die Lorentzkraft; die Spannung zwischen den Seiten ist die Hall-Spannung.',
    fw: 'Der Hall-Effekt wird in Sensoren genutzt. Die Hall-Spannung wird quer zur Stromrichtung abgegriffen und hängt vom Magnetfeld ab.',
  }),
  mc({
    key: 'anw-hall-einsatz',
    q: 'Wofür eignet sich ein Hall-Sensor besonders gut?',
    right: 'zur berührungslosen Messung von Magnetfeldern, etwa zur Drehzahlerfassung mit einem Magneten',
    wrong: [
      'zur Messung der Masse geladener Teilchen, die durch ein Magnetfeld laufen',
      'zur direkten Messung der Ladung eines einzelnen Elektrons im Plättchen',
      'zur Beschleunigung geladener Teilchen auf hohe Energien im Beschleunigerring',
    ],
    why: 'Ein Hall-Sensor gibt eine Spannung ab, die vom Magnetfeld am Ort des Plättchens abhängt. Deshalb lässt sich damit die Position oder Drehzahl eines Bauteils messen, das einen kleinen Magneten trägt, ohne es zu berühren.',
    fw: 'Ein Hall-Sensor ist ein kleines Halbleiterplättchen mit Anschlüssen. Ob er zu einer Aufgabe passt, entscheidet man daran, welche Größe er unmittelbar in eine Spannung umsetzt.',
  }),
  mc({
    key: 'anw-kathode',
    q: 'Welche Aufgabe hat die geheizte Kathode einer Elektronenstrahlröhre?',
    right: 'Sie setzt durch Hitze Elektronen frei, die danach beschleunigt werden.',
    wrong: [
      'Sie beschleunigt die Elektronen mit hoher Spannung auf den Schirm zu.',
      'Sie lenkt den Elektronenstrahl in waagerechter Richtung seitlich ab.',
      'Sie macht den Auftreffpunkt der Elektronen als Leuchtpunkt sichtbar.',
    ],
    why: 'In der heißen Kathode erhalten Elektronen genug Energie, um das Metall zu verlassen (Glühemission). Die Beschleunigung übernimmt die Spannung zwischen Kathode und Anode, die Ablenkung ein Plattenpaar bzw. Spulen und die Anzeige der Leuchtschirm.',
    fw: 'In einer Elektronenstrahlröhre haben mehrere Bauteile feste Aufgaben. Sie erzeugen, beschleunigen und lenken die Elektronen ab und machen sie sichtbar.',
  }),
  mc({
    key: 'anw-wien-richtung',
    q: `Du blickst von vorn auf die Zeichenebene. Positiv geladene Teilchen fliegen in einem Geschwindigkeitsfilter nach rechts und passieren ihn geradlinig. Das Magnetfeld zeigt in die Zeichenebene hinein. In welche Richtung muss das elektrische Feld zeigen?`,
    right: 'nach unten, in der Zeichenebene',
    wrong: [
      'nach oben, in der Zeichenebene',
      'nach rechts, in Flugrichtung',
      'aus der Zeichenebene heraus, auf dich zu',
    ],
    why: 'Für positive Teilchen mit v nach rechts und B hinein zeigt die Lorentzkraft nach oben (Rechte-Hand-Regel). Damit die Teilchen geradeaus fliegen, muss die elektrische Kraft nach unten zeigen. Bei positiver Ladung zeigt sie in Feldrichtung, das Feld muss also nach unten gerichtet sein.',
    fw: 'Im Geschwindigkeitsfilter müssen sich Lorentzkraft und elektrische Kraft aufheben und deshalb entgegengerichtet sein. Die Lorentzkraft auf positive Ladungen ergibt sich aus der Rechte-Hand-Regel, die elektrische Kraft zeigt in Richtung des Feldes.',
  }),
  mc({
    key: 'anw-ms-isotope',
    q: 'In einem Massenspektrometer durchlaufen ³⁵Cl⁺- und ³⁷Cl⁺-Ionen dieselbe Beschleunigungsspannung und fliegen dann in dasselbe Magnetfeld. Welche Ionen treffen weiter vom Eintrittsspalt entfernt auf den Detektor?',
    right: 'die ³⁷Cl⁺-Ionen, weil sie die größere Masse und damit den größeren Bahnradius haben',
    wrong: [
      'die ³⁵Cl⁺-Ionen, weil sie leichter sind und deshalb weiter fliegen',
      'beide gleich weit, weil sie dieselbe Ladung tragen und dieselbe Spannung durchlaufen haben',
      'die ³⁵Cl⁺-Ionen, weil auf sie eine kleinere Lorentzkraft wirkt',
    ],
    why: 'Bei gleicher Ladung und Spannung gilt r ∝ √m. Das schwerere ³⁷Cl⁺-Ion läuft auf dem größeren Halbkreis und trifft weiter vom Eintrittsspalt entfernt auf. Auf diese Weise trennt man Isotope.',
    fw: 'Im Massenspektrometer legt der Bahnradius im Magnetfeld die Auftreffstelle fest. Bei gleicher Ladung und Beschleunigungsspannung hängt er von der Masse der Ionen ab.',
  }),
  pm({
    key: 'anw-roehre-pm',
    q: 'Eine Elektronenstrahlröhre besteht aus mehreren Bauteilen. Ordne jedem Bauteil seine Aufgabe zu.',
    pairs: [
      ['geheizte Kathode', 'setzt Elektronen frei (Glühemission)'],
      ['Anode mit Spannung von mehreren Kilovolt', 'beschleunigt die Elektronen'],
      ['Plattenpaar im Strahlweg', 'lenkt den Strahl mit einem elektrischen Querfeld ab'],
      ['Leuchtschirm', 'macht den Auftreffpunkt des Strahls als Leuchtfleck sichtbar'],
    ],
    why: 'Die Elektronen entstehen an der heißen Kathode, werden zur Anode hin beschleunigt, durch ein Plattenpaar quer zur Flugrichtung abgelenkt und leuchten schließlich auf dem Schirm.',
    fw: 'In einer Elektronenstrahlröhre arbeiten mehrere Bauteile zusammen. Alles geschieht im Vakuum, damit die Elektronen nicht mit Luftmolekülen stoßen.',
  }),
  ce({
    key: 'anw-roehre-ce',
    q: 'Ordne jeder Veränderung an einer Elektronenstrahlröhre bzw. einem Oszilloskop die Wirkung auf dem Schirm zu.',
    pairs: [
      ['Die Spannung an den Y-Platten wird erhöht.', 'Der Leuchtfleck wandert weiter nach oben bzw. unten.'],
      [
        'An den Y-Platten liegt eine Wechselspannung, an den X-Platten eine Sägezahnspannung.',
        'Auf dem Schirm erscheint der zeitliche Verlauf der Wechselspannung.',
      ],
      [
        'Ein Magnet wird dicht an eine Elektronenstrahlröhre gehalten.',
        'Das Bild verzerrt sich, weil die Lorentzkraft die Elektronen ablenkt.',
      ],
      ['An keinem Plattenpaar liegt eine Spannung.', 'Der Leuchtfleck bleibt in der Schirmmitte.'],
    ],
    why: 'Das Querfeld der Y-Platten lenkt den Strahl proportional zur Spannung ab. Mit der Sägezahnspannung an den X-Platten läuft der Fleck gleichmäßig über den Schirm, sodass der Verlauf der Y-Spannung sichtbar wird. Ein Magnet lenkt die Elektronen über die Lorentzkraft ab; ohne Spannungen fliegen sie geradeaus.',
    fw: 'Der Leuchtfleck zeigt, wohin die Elektronen am Schirm treffen. Wohin sie fliegen, bestimmen die Kräfte auf die bewegten Ladungen.',
    leftTitle: 'Veränderung',
    rightTitle: 'Wirkung auf dem Schirm',
  }),
  ms({
    key: 'anw-wien-ms',
    q: 'Welche Aussagen über einen Geschwindigkeitsfilter (Wien-Filter) sind richtig?',
    right: [
      'Nur Teilchen mit einer bestimmten Geschwindigkeit fliegen geradlinig hindurch.',
      'Elektrische Kraft und Lorentzkraft sind entgegengerichtet.',
      'Die durchgelassene Geschwindigkeit hängt weder von der Masse noch von der Ladung der Teilchen ab.',
    ],
    wrong: [
      'Alle Teilchen gleicher Masse fliegen unabhängig von ihrer Geschwindigkeit geradeaus.',
      'Der Filter funktioniert nur für negativ geladene Teilchen.',
      'Erhöht man die Flussdichte B, wird eine größere Geschwindigkeit durchgelassen.',
    ],
    why: 'Beide Kräfte sind proportional zur Ladung q, die sich deshalb herauskürzt: q·E = q·v·B ergibt v = E/B. Die Geschwindigkeit hängt nur von E und B ab; erhöht man B, wird eine kleinere Geschwindigkeit durchgelassen. Das Prinzip funktioniert für Teilchen beider Vorzeichen.',
    fw: 'Im Wien-Filter überlagern sich ein elektrisches und ein magnetisches Feld senkrecht zueinander und zur Flugrichtung. Welche Teilchen ungestört passieren, entscheidet das Kräftegleichgewicht der beiden Felder.',
  }),
  srt({
    key: 'anw-ms-ablauf',
    q: 'Ordne die Stationen eines Massenspektrometers in der Reihenfolge, die die Ionen durchlaufen.',
    inOrder: [
      'Ionenquelle: Atome werden ionisiert',
      'Beschleunigungsspannung: Ionen gewinnen kinetische Energie',
      'Geschwindigkeitsfilter: Nur Ionen mit passender Geschwindigkeit laufen geradeaus weiter',
      'Magnetfeld: Ionen laufen auf Halbkreisen, schwerere mit größerem Radius',
      'Detektor: Auftreffort und Anzahl der Ionen werden registriert',
    ],
    why: 'Die Ionen müssen zuerst entstehen und beschleunigt werden. Der Geschwindigkeitsfilter sorgt dafür, dass alle Ionen dieselbe Geschwindigkeit haben, bevor das Magnetfeld sie nach Masse und Ladung auf verschiedene Kreisbahnen aufteilt. Zuletzt registriert der Detektor, wo und wie viele Ionen ankommen.',
    fw: 'Ein Massenspektrometer trennt geladene Teilchen nach ihrem Verhältnis von Masse und Ladung. Der Aufbau besteht aus mehreren Stufen, die jeweils eine eigene Aufgabe erfüllen.',
  }),
  click({
    key: 'anw-ms-auftreffpunkt',
    q: 'Ein einfach positiv geladenes Ion tritt am Punkt E (2 | 0) senkrecht zur Detektorplatte (der x-Achse) in das Magnetfeld ein und läuft auf einem Halbkreis mit dem Radius 3 Einheiten nach rechts (1 Einheit = 1 Kästchen). Tippe den Auftreffpunkt auf der Detektorplatte an.',
    points: [{ x: 8, y: 0 }],
    xRange: [0, 12],
    yRange: [0, 6],
    markers: [{ x: 2, y: 0, label: 'E' }],
    solution: 'Auftreffpunkt (8 | 0)',
    why: 'Der Halbkreis hat den Mittelpunkt (5 | 0) auf der Detektorplatte und den Durchmesser 2 · 3 = 6 Einheiten. Das Ion trifft deshalb 6 Einheiten rechts vom Eintrittspunkt bei (8 | 0) auf.',
    fw: 'Im Massenspektrometer durchläuft ein Ion im Magnetfeld einen Halbkreis, bevor es auf den Detektor trifft. Die Lage des Auftreffpunkts hängt vom Radius der Kreisbahn ab.',
    instruction: 'Tippe auf den Auftreffpunkt auf der Detektorplatte:',
  }),
)

/**
 * Szenario-Gruppen: Aufgaben derselben Gruppe teilen eine Content-Identität (contentIds), damit
 * höchstens eine davon in einer Runde vorkommt (Regel 0c, uniqueRound.taskContentIds). Die
 * dedupeKeys bleiben verschieden. Jedes Thema behält danach mindestens 12 unabhängige Identitäten.
 */
const SCENARIO_GROUPS: Record<string, string> = {
  // kraft: Elektron im Feld 12 kV/m (Kraftberechnung und Gewichtskraft-Vergleich)
  [K + 'kraft-elektron-fn']: 'j11gk-lb4-szenario-kraft-elektron-12kv',
  [K + 'kraft-gewichtskraft-elektron']: 'j11gk-lb4-szenario-kraft-elektron-12kv',
  // lorentz: Kraftberechnung auf ein Elektron
  [K + 'lorentz-f-elektron']: 'j11gk-lb4-szenario-lorentz-f-elektron',
  [K + 'lorentz-f-fadenstrahl']: 'j11gk-lb4-szenario-lorentz-f-elektron',
  // bahn: Radius und Umlaufdauer des Elektrons im Magnetfeld
  [K + 'bahn-radius-elektron']: 'j11gk-lb4-szenario-bahn-elektron-b',
  [K + 'bahn-umlaufdauer']: 'j11gk-lb4-szenario-bahn-elektron-b',
  // millikan: Auswertung einer Messreihe als Vielfache von e
  [K + 'millikan-numberline-vielfache']: 'j11gk-lb4-szenario-millikan-messreihe',
  [K + 'millikan-bar-haeufigkeit']: 'j11gk-lb4-szenario-millikan-messreihe',
  // ablenkung: Elektron im Ablenkkondensator (Beschleunigung und Austrittswinkel)
  [K + 'abl-querbeschleunigung']: 'j11gk-lb4-szenario-abl-elektron-querfeld',
  [K + 'abl-winkel']: 'j11gk-lb4-szenario-abl-elektron-querfeld',
  // ablenkung: Umlauffrequenz im Zyklotron und Takt der Spannung
  [K + 'abl-zyklotron-frequenz']: 'j11gk-lb4-szenario-abl-zyklotron-takt',
  [K + 'abl-zyklotron-takt']: 'j11gk-lb4-szenario-abl-zyklotron-takt',
  // anwendung: Massenspektrometer (Rechnung) und Hall-Sensor (Spannung)
  [K + 'anw-ms-radius']: 'j11gk-lb4-szenario-anw-ms-rechnung',
  [K + 'anw-ms-massenverhaeltnis']: 'j11gk-lb4-szenario-anw-ms-rechnung',
  [K + 'anw-ms-isotope']: 'j11gk-lb4-szenario-anw-ms-radien',
  [K + 'anw-numberline-ms-radien']: 'j11gk-lb4-szenario-anw-ms-radien',
  // anwendung: Elektronenstrahlröhre, Bauteile (Kathode)
  [K + 'anw-kathode']: 'j11gk-lb4-szenario-anw-roehre-bauteile',
  [K + 'anw-roehre-pm']: 'j11gk-lb4-szenario-anw-roehre-bauteile',
  [K + 'anw-hall-proportional']: 'j11gk-lb4-szenario-anw-hall-spannung',
  [K + 'anw-voltmeter-hall']: 'j11gk-lb4-szenario-anw-hall-spannung',
}

const withScenarioGroups =
  (gen: Topic['generate']): Topic['generate'] =>
  (rng) => {
    const task = gen(rng)
    const group = task.dedupeKey ? SCENARIO_GROUPS[task.dedupeKey] : undefined
    return group ? { ...task, contentIds: [...(task.contentIds ?? []), group] } : task
  }

export const PHYSIK_J11GK_LB4_NEU_GENERATORS: Record<string, Topic['generate']> = {
  'ph-j11gk-lb4-kraft': withScenarioGroups(kraft),
  'ph-j11gk-lb4-ev': withScenarioGroups(ev),
  'ph-j11gk-lb4-lorentz': withScenarioGroups(lorentz),
  'ph-j11gk-lb4-bahn': withScenarioGroups(bahn),
  'ph-j11gk-lb4-millikan': withScenarioGroups(millikan),
  'ph-j11gk-lb4-ablenkung': withScenarioGroups(ablenkung),
  'ph-j11gk-lb4-anwendung': withScenarioGroups(anwendung),
}
