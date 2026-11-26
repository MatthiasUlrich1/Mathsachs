/**
 * Physik Gymnasium Sachsen, JGS 11 Grundkurs, Wahlbereiche.
 * Neu-Aufgabenbanken für bisher leere Themen (händisch formuliert; neu: true / released: false,
 * nur für Prüfer und Entwickler sichtbar).
 *
 * Diese Datei liefert Generatoren für alle IDs in PHYSIK_J11GK_LBW_NEU_TOPIC_IDS:
 *
 *   - ph-j11gk-lbw-e              Elementarladung
 *   - ph-j11gk-lbw-sicherheit     Sicherheit bei Exkursionen
 *   - ph-j11gk-lbw-filter         Filter und Schwingkreise (Einblick)
 *   - ph-j11gk-lbw-halbleiter     Leitungsvorgänge in Halbleitern
 *   - ph-j11gk-lbw-messen-modell  Messen und Modellieren
 *
 * Handgeschriebene Geschwister (physik11gk.ts): ph-j11gk-lbw-konstanten, -exkursion, -anwendungen,
 * -relativitaet und -lichtgeschwindigkeit (die letzten beiden auf denselben Generator). Diese Fragen
 * kommen hier nicht vor.
 *
 * Abgrenzung (nur gelesen, nichts geändert):
 * - halbleiter gegen K9 LB1 (Dotierung mit P/B, pn-Übergang, Diode auf Sek-I-Niveau): hier Bändermodell,
 *   Bandlücke und Photonenenergie, Eigenleitung und Temperatur, Solarzelle, pn-Übergang in Sperrrichtung.
 * - e: Der Millikan-Versuch und die Kreisbahn im Fadenstrahlrohr (Radius, Umlaufdauer) gehören zu
 *   11 LB4; hier nur die Bestimmung von e/m (aus U, B, r), Elektrolyse/Faraday-Konstante und Historie.
 * - filter: keine Wechselstromrechnung (Blindwiderstände); Schwingkreis qualitativ, f = 1/(2π√(LC)) nur
 *   angewandt. Kondensator/Spule als Bauteile gehören zu 11 LB3.
 * - sicherheit: sachlich, ohne Gesundheits- oder Meinungsfragen. Es werden keine gesetzlichen Grenzwerte
 *   genannt; Zahlenwerte sind Annahmen innerhalb der Aufgabe (z. B. Durchschlagfeldstärke 3 kV/mm).
 * - messen-modell: schrittweises Verfahren (Euler) nur mit einer Rechenvorschrift, keine
 *   Differentialgleichungen.
 *
 * Konventionen: Dezimalkomma; g = 9,81 m/s²; Konstanten in der Aufgabe (e = 1,602·10⁻¹⁹ C,
 * h = 6,63·10⁻³⁴ J·s, c = 3,00·10⁸ m/s, m_e = 9,11·10⁻³¹ kg). Ergebnisse mit Einheitenvorsatz oder
 * Zehnerpotenz als Teil der Einheit; Toleranz etwa 1–1,5 %.
 *
 * Regeln (docs/PHYSIK-GYM-AUSBAU-PLAN.md, physik-agent-regeln, physik-content-auftrag-p5):
 * - Alles bleibt neu: true / released: false (kein Thema der Oberstufe ist freigegeben); freigegebene
 *   Generatoren werden nicht angefasst. HAND_WRITTEN gewinnt bei Überschneidung.
 * - Grundkurs-Niveau (Formelsammlung Sek II); Leistungskurs-Tiefe nicht vorwegnehmen.
 * - Mindestens 12 unabhängige Identitäten je Thema (SCENARIO_GROUPS), eigener dedupeKey je Aufgabe
 *   (Präfix ph:j11gkn:), Einfachauswahl höchstens 35 %, Rechnen höchstens 50 %.
 * - Das vor dem Prüfen sichtbare Fachwissen nennt nie die konkrete Antwort.
 * - Prüfen: npx vitest run physikNeuQuality -t "J11GK LBW"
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

export const PHYSIK_J11GK_LBW_NEU_TOPIC_IDS: readonly string[] = [
  'ph-j11gk-lbw-e',
  'ph-j11gk-lbw-sicherheit',
  'ph-j11gk-lbw-filter',
  'ph-j11gk-lbw-halbleiter',
  'ph-j11gk-lbw-messen-modell',
]

// ─── lokale Helfer (nur in dieser Datei) ──────────────────────────────────────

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
  /** Absolute Toleranz; Standard 1,5 % des Sollwerts. */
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
  solution: string
  why: string
  fw: string
  instruction?: string
}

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
  instrument: 'voltmeter' | 'amperemeter' | 'thermometer'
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

const meter =
  (s: MeterSpec) =>
  (): Task =>
    withFw(
      meterReadTask({
        question: s.q,
        instrument: s.instrument,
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

/** Streckenzug als Lösungsszene (coordinateDrawTask). */
const polyScene = (
  xRange: [number, number],
  yRange: [number, number],
  segs: Array<{ x1: number; y1: number; x2: number; y2: number }>,
): CoordinateScene => ({
  xRange,
  yRange,
  cellSize: 32,
  snap: 'integer',
  objects: segs.map((s, i) => ({ id: `sol-${i + 1}`, kind: 'segment' as const, ...s })),
})

// ─── ph-j11gk-lbw-e: Elementarladung ──────────────────────────────────────────

const elementarladung: Topic['generate'] = mixedVariants(
  val({
    key: 'e-faraday-konstante',
    q: 'Ein Mol Elektronen besteht aus 6,022·10²³ Elektronen (Avogadro-Konstante N_A = 6,022·10²³ je Mol). Berechne daraus die Faraday-Konstante F, also die Ladung eines Mols Elementarladungen (e = 1,602·10⁻¹⁹ C). Gib F in Kilocoulomb je Mol an.',
    value: 96.47,
    unit: 'kC/mol',
    eps: 1,
    why: 'F = N_A · e = 6,022·10²³ /mol · 1,602·10⁻¹⁹ C = 9,647·10⁴ C/mol = 96,47 kC/mol.',
    fw: 'Die Faraday-Konstante F ist die elektrische Ladung, die zu einem Mol einfach geladener Teilchen gehört: Sie ergibt sich als Produkt aus der Avogadro-Konstante und der Elementarladung. Aus F und N_A kann man umgekehrt die Elementarladung bestimmen.',
  }),
  val({
    key: 'e-kupfer-masse',
    q: 'Bei der Kupfer-Elektrolyse (Cu²⁺-Ionen) fließt 30 min lang der Strom 2,0 A. Wie viel Kupfer scheidet sich an der Kathode ab? Gib die Masse in Gramm an (M(Cu) = 63,5 g/mol, F = 96 500 C/mol).',
    value: 1.18,
    unit: 'g',
    eps: 0.02,
    why: 'Die geflossene Ladung ist Q = I · t = 2,0 A · 1800 s = 3600 C. Je Cu²⁺-Ion werden z = 2 Elementarladungen transportiert: n = Q / (z · F) = 3600 C / (2 · 96 500 C/mol) = 0,01865 mol. Damit ist m = n · M = 0,01865 mol · 63,5 g/mol ≈ 1,18 g.',
    fw: 'Nach den Faradayschen Gesetzen ist die abgeschiedene Stoffmenge proportional zur geflossenen Ladung: n = Q / (z · F). Dabei ist z die Ladungszahl der Ionen, und die Masse folgt mit m = n · M.',
  }),
  val({
    key: 'e-silber-zeit',
    q: 'Für einen Silberüberzug sollen aus einer Silbernitratlösung (Ag⁺-Ionen) 0,500 g Silber abgeschieden werden. Der Strom beträgt konstant 0,50 A. Wie lange muss die Elektrolyse laufen? Gib die Zeit in Minuten an (M(Ag) = 107,9 g/mol, F = 96 500 C/mol).',
    value: 14.9,
    unit: 'min',
    eps: 0.25,
    why: 'Die Stoffmenge ist n = 0,500 g / 107,9 g/mol = 4,634·10⁻³ mol. Bei z = 1 braucht man die Ladung Q = n · z · F = 4,634·10⁻³ mol · 96 500 C/mol ≈ 447 C. Aus Q = I · t folgt t = 447 C / 0,50 A ≈ 894 s ≈ 14,9 min.',
    fw: 'Die für eine bestimmte Masse nötige Ladung ergibt sich aus Q = n · z · F mit n = m / M. Bei konstanter Stromstärke liefert Q = I · t anschließend die Dauer.',
  }),
  bar({
    key: 'e-balken-atome',
    q: 'Durch vier getrennte Elektrolysezellen fließt jeweils die Ladung 1930 C (e = 1,602·10⁻¹⁹ C). Die Zellen enthalten Ionen Ag⁺, Cu²⁺, Al³⁺ und Sn⁴⁺. Stelle dar, wie viele Atome sich jeweils abscheiden. Die Einheit der Säulen ist 10²¹ Atome.',
    categories: ['Ag⁺', 'Cu²⁺', 'Al³⁺', 'Sn⁴⁺'],
    data: [12, 6, 4, 3],
    yMax: 12,
    step: 1,
    yLabel: 'Atome in 10²¹',
    solution: 'etwa 12, 6, 4 und 3 (in 10²¹ Atomen)',
    why: 'Die Ladung 1930 C entspricht N = 1930 C / 1,602·10⁻¹⁹ C = 1,205·10²² Elementarladungen. Jedes Ion nimmt z Elektronen auf: Ag⁺ (z = 1) liefert 12,0·10²¹ Atome, Cu²⁺ (z = 2) 6,0·10²¹, Al³⁺ (z = 3) 4,0·10²¹ und Sn⁴⁺ (z = 4) 3,0·10²¹.',
    fw: 'Die Anzahl der transportierten Elementarladungen ist N = Q / e. Ein Ion mit der Ladungszahl z braucht z Elektronen, damit es zum neutralen Atom wird; die Zahl der Atome ist daher N / z.',
  }),
  mc({
    key: 'e-ionenladung-z',
    q: 'Zwei Elektrolysezellen werden hintereinander von demselben Strom durchflossen. In der einen scheiden sich Ag⁺-Ionen, in der anderen Cu²⁺-Ionen ab. Wie verhalten sich die Atomzahlen, die sich auf den Kathoden niederschlagen?',
    right: 'Es scheiden sich doppelt so viele Silber- wie Kupferatome ab, weil Cu²⁺ zwei Elektronen braucht.',
    wrong: [
      'Es scheiden sich gleich viele Atome ab, weil in beiden Zellen dieselbe Stromstärke fließt.',
      'Es scheiden sich doppelt so viele Kupferatome ab, weil Cu²⁺ die größere Ladung trägt und mehr Ladung transportiert.',
      'Es scheiden sich gleich viele Atome ab, weil beide Ionen positiv geladen sind und dieselbe Kathode haben.',
    ],
    why: 'In Reihe fließt durch beide Zellen dieselbe Ladung. Ein Ag⁺-Ion nimmt ein Elektron auf, ein Cu²⁺-Ion zwei. Mit derselben Elektronenzahl entstehen daher doppelt so viele Silber- wie Kupferatome.',
    fw: 'In einer Reihenschaltung fließt durch alle Bauteile dieselbe Ladung. Wie viele Atome sich abscheiden, hängt davon ab, wie viele Elektronen je Ion benötigt werden.',
  }),
  val({
    key: 'e-elektronen-pro-sekunde',
    q: 'Durch einen Draht fließt der Strom 1,0 mA. Wie viele Elektronen passieren pro Sekunde einen Querschnitt des Drahtes (e = 1,602·10⁻¹⁹ C)? Gib die Anzahl in 10¹⁵ pro Sekunde an.',
    value: 6.24,
    unit: '10¹⁵ /s',
    eps: 0.1,
    why: 'In einer Sekunde fließt die Ladung Q = I · t = 1,0·10⁻³ A · 1 s = 1,0·10⁻³ C. Das entspricht N = Q / e = 1,0·10⁻³ C / 1,602·10⁻¹⁹ C = 6,24·10¹⁵ Elektronen.',
    fw: 'Die Stromstärke gibt die Ladung pro Zeit an, I = Q / t. Weil jede Ladung ein Vielfaches der Elementarladung ist, ergibt sich die Teilchenzahl aus N = Q / e.',
  }),
  val({
    key: 'e-spezifische-ladung-fadenstrahl',
    q: 'Beim Fadenstrahlrohr-Versuch werden Elektronen mit U = 300 V beschleunigt. Im homogenen Magnetfeld der Flussdichte 1,5 mT messen die Schüler den Bahnradius 3,9 cm. Bestimme die spezifische Ladung e/m der Elektronen. Gib sie in 10¹¹ C/kg an.',
    value: 1.75,
    unit: '10¹¹ C/kg',
    eps: 0.03,
    why: 'Aus e·U = ½·m·v² und e·v·B = m·v²/r folgt nach Eliminieren von v: e/m = 2U / (B²·r²) = 2 · 300 V / ((1,5·10⁻³ T)² · (0,039 m)²) = 600 / (2,25·10⁻⁶ · 1,521·10⁻³) ≈ 1,75·10¹¹ C/kg.',
    fw: 'Aus dem Energiesatz für die Beschleunigung und dem Kräftegleichgewicht auf der Kreisbahn lässt sich die Geschwindigkeit eliminieren. Es bleibt eine Beziehung, die nur U, B und r enthält und den Quotienten e/m festlegt.',
  }),
  val({
    key: 'e-masse-aus-thomson',
    q: 'Aus Ablenkversuchen mit Kathodenstrahlen ergab sich die spezifische Ladung 1,76·10¹¹ C/kg. Die Elementarladung beträgt e = 1,602·10⁻¹⁹ C. Welche Masse hat ein Elektron? Gib sie in 10⁻³¹ kg an.',
    value: 9.1,
    unit: '10⁻³¹ kg',
    eps: 0.15,
    why: 'Aus e/m folgt m = e / (e/m) = 1,602·10⁻¹⁹ C / 1,76·10¹¹ C/kg = 9,10·10⁻³¹ kg.',
    fw: 'Ein Experiment zur spezifischen Ladung liefert nur das Verhältnis aus Ladung und Masse. Erst wenn die Ladung durch ein weiteres Verfahren bekannt ist, lässt sich die Masse der Teilchen angeben.',
  }),
  mc({
    key: 'e-thomson-folgerung',
    q: 'Ablenkversuche (J. J. Thomson, 1897) zeigten, dass die Teilchen der Kathodenstrahlen eine sehr große spezifische Ladung haben; der heutige Wert beträgt etwa 1,76·10¹¹ C/kg. Das ist rund 1800-mal so viel wie bei Wasserstoff-Ionen aus der Elektrolyse. Welche Folgerung ist am besten begründet?',
    right: 'Die Teilchen sind, wenn sie dieselbe Ladung tragen, rund 1800-mal leichter als ein Wasserstoff-Ion.',
    wrong: [
      'Die Teilchen sind, wenn sie dieselbe Masse haben, rund 1800-mal stärker geladen als Wasserstoff-Ionen.',
      'Die Kathodenstrahlen sind elektromagnetische Wellen, weil sie im Feld abgelenkt werden und leuchten.',
      'Die Teilchen sind genauso schwer wie Wasserstoff-Ionen, tragen aber die negative Ladung.',
    ],
    why: 'Eine Messung von e/m allein legt nicht fest, ob Ladung oder Masse verantwortlich ist. Weil bei der Elektrolyse die Ladung je Ion in der Größenordnung von e liegt, ist die plausibelste Deutung eine sehr kleine Masse. Spätere Messungen von e bestätigten das.',
    fw: 'Das Verhältnis e/m enthält zwei Unbekannte. Eine Deutung ist erst möglich, wenn man zusätzlich Annahmen oder Messungen zur Ladung heranzieht und die Größenordnung mit bekannten Teilchen vergleicht.',
  }),
  srt({
    key: 'e-sort-spezifische-ladung',
    q: 'Ordne Teilchen nach dem Betrag ihrer spezifischen Ladung |q|/m. Beginne mit der größten. Massen: Elektron etwa 1/1840 u, Proton 1 u, He-Atomkern 4 u, He⁺-Ion 4 u, Ar⁺-Ion 40 u.',
    inOrder: ['Elektron', 'Proton', 'He²⁺-Kern (α-Teilchen)', 'He⁺-Ion', 'Ar⁺-Ion'],
    why: 'Die spezifische Ladung ist Ladung durch Masse: Elektron etwa 1,8·10¹¹ C/kg, Proton 9,6·10⁷ C/kg, α-Teilchen (2 e, 4 u) 4,8·10⁷ C/kg, He⁺ (1 e, 4 u) 2,4·10⁷ C/kg und Ar⁺ (1 e, 40 u) 2,4·10⁶ C/kg.',
    fw: 'Die spezifische Ladung q/m bestimmt, wie stark ein Teilchen im Feld abgelenkt wird. Man vergleicht Teilchen, indem man Ladungszahl und Masse in atomaren Masseneinheiten ins Verhältnis setzt.',
  }),
  pm({
    key: 'e-pm-verfahren',
    q: 'Ordne jedem Verfahren das Ergebnis zu, das man damit gewinnt.',
    pairs: [
      ['Elektrolyse mit Strom- und Massenmessung', 'Ladung eines Mols einfach geladener Ionen (Faraday-Konstante)'],
      ['Ablenkung von Kathodenstrahlen in E- und B-Feld', 'Verhältnis von Ladung zu Masse der Elektronen'],
      ['Faraday-Konstante geteilt durch die Avogadro-Konstante', 'Betrag der Elementarladung'],
      ['Elementarladung geteilt durch die spezifische Ladung', 'Masse des Elektrons'],
    ],
    why: 'Die Elektrolyse liefert F. Das Verhältnis F / N_A ergibt e. Ablenkversuche liefern e/m, und mit bekanntem e folgt die Masse m = e / (e/m).',
    fw: 'Die Naturkonstanten e, m_e, N_A und F sind durch Messverfahren miteinander verknüpft. Aus zwei bekannten Größen lässt sich oft eine dritte berechnen.',
  }),
  ms({
    key: 'e-ms-fadenstrahlrohr',
    q: 'Welche Aussagen zum Aufbau und zur Sichtbarkeit der Elektronenbahn im Fadenstrahlrohr sind richtig?',
    right: [
      'Das Rohr enthält Gas bei sehr geringem Druck; Stöße der Elektronen regen es zum Leuchten an.',
      'Ein Helmholtz-Spulenpaar erzeugt zwischen den Spulen ein nahezu homogenes Magnetfeld.',
      'Die Elektronen müssen senkrecht zu den Feldlinien einfliegen, damit ein Kreis entsteht.',
    ],
    wrong: [
      'Die Elektronen selbst senden beim Durchlaufen der Kreisbahn sichtbares Licht aus.',
      'Fliegen die Elektronen parallel zu den Feldlinien, laufen sie auf einer Parabel.',
    ],
    why: 'Sichtbar wird die Bahn nur durch die Gasatome, die bei Stößen leuchten. Zwischen zwei Helmholtz-Spulen ist das Feld nahezu homogen, und nur bei senkrechtem Einflug ergibt sich ein Kreis. Bei paralleler Bewegung wirkt keine Lorentzkraft, die Bahn bleibt gerade.',
    fw: 'Ein Elektronenstrahl im Vakuum ist unsichtbar. Beim Fadenstrahlrohr wird er durch zusätzliche Maßnahmen im Rohr sichtbar gemacht, und das Magnetfeld muss über den ganzen Bereich der Bahn möglichst gleichmäßig sein.',
  }),
  ce({
    key: 'e-ce-fehlerquellen',
    q: 'Bei der Auswertung von e/m = 2U / (B²·r²) treten Messfehler auf. Ordne jedem Fehler die Wirkung auf das Ergebnis zu.',
    pairs: [
      ['B wird um 5 % zu groß angenommen', 'e/m wird etwa 10 % zu klein'],
      ['r wird um 5 % zu klein abgelesen', 'e/m wird etwa 10 % zu groß'],
      ['U wird um 5 % zu groß angenommen', 'e/m wird etwa 5 % zu groß'],
      ['U wird um 5 % zu klein angenommen', 'e/m wird etwa 5 % zu klein'],
    ],
    why: 'B und r gehen quadratisch im Nenner ein: Ist B um 5 % zu groß, wird B² etwa 10 % zu groß und e/m etwa 10 % zu klein; ein zu kleines r wirkt umgekehrt. U steht linear im Zähler, daher überträgt sich der Fehler 1:1.',
    fw: 'Wie sich ein Messfehler auf das Ergebnis auswirkt, hängt von der Potenz ab, mit der die Größe in der Formel steht. Größen im Nenner wirken umgekehrt, quadratische Größen doppelt so stark.',
    leftTitle: 'Messfehler',
    rightTitle: 'Wirkung auf e/m',
  }),
  nl({
    key: 'e-nl-ionenladungen',
    q: 'Jede Ladung ist ein ganzzahliges Vielfaches der Elementarladung e. Platziere die Ladungen von fünf Teilchen auf der Achse (Ladung in Einheiten von e).',
    min: -3,
    max: 4,
    step: 1,
    labelEvery: 100,
    items: [
      { id: 'el', label: 'e⁻', value: -1 },
      { id: 'o2', label: 'O²⁻', value: -2 },
      { id: 'cu', label: 'Cu²⁺', value: 2 },
      { id: 'al', label: 'Al³⁺', value: 3 },
      { id: 'na', label: 'Na⁺', value: 1 },
    ],
    solution: 'Elektron −1, O²⁻ −2, Cu²⁺ +2, Al³⁺ +3, Na⁺ +1',
    why: 'Die Hochzahl am Ion gibt die Ladungszahl an: O²⁻ trägt zwei Elementarladungen mit negativem Vorzeichen, Cu²⁺ zwei positive, Al³⁺ drei positive und Na⁺ eine positive. Das Elektron trägt genau −1 e. Zwischen den ganzen Zahlen gibt es keine freien Teilchenladungen.',
    fw: 'Ladungen treten nur als ganze Vielfache der Elementarladung auf. Das Vorzeichen zeigt, ob Elektronen fehlen (positiv) oder im Überschuss vorhanden sind (negativ).',
    instruction: 'Ziehe jede Beschriftung an die passende Stelle der Achse (Ladung in e). Die Teilstriche liegen im Abstand 1.',
  }),
  val({
    key: 'e-alu-zeit',
    q: 'Bei der Aluminium-Elektrolyse (Al³⁺-Ionen) sollen 1,00 g Aluminium abgeschieden werden. Der Strom beträgt konstant 5,0 A. Wie lange dauert das? Gib die Zeit in Minuten an (M(Al) = 27,0 g/mol, F = 96 500 C/mol).',
    value: 35.7,
    unit: 'min',
    eps: 0.5,
    why: 'Die Stoffmenge ist n = 1,00 g / 27,0 g/mol = 0,03704 mol. Mit z = 3 folgt die Ladung Q = n · z · F = 0,03704 mol · 3 · 96 500 C/mol ≈ 10 722 C. Aus Q = I · t folgt t = 10 722 C / 5,0 A ≈ 2144 s ≈ 35,7 min.',
    fw: 'Je Ion mit der Ladungszahl z werden z Elektronen benötigt, die Ladung für die Stoffmenge n beträgt also Q = n · z · F. Die Dauer folgt bei konstantem Strom aus Q = I · t.',
  }),
  meter({
    key: 'e-voltmeter-beschleunigung',
    q: 'Am Netzgerät eines Fadenstrahlrohrs zeigt das Voltmeter die Beschleunigungsspannung. Lies den Wert ab.',
    instrument: 'voltmeter',
    mode: 'read',
    min: 0,
    max: 400,
    majorStep: 100,
    minorStep: 10,
    unit: 'V',
    value: 250,
    range: 'Messbereich 0 … 400 V',
    solution: '250 V',
    why: 'Zwischen zwei Zahlenmarken (Abstand 100 V) liegen zehn Abschnitte, ein Abschnitt steht also für 10 V. Der Zeiger steht fünf Abschnitte hinter der 200: 250 V. Die Elektronen erreichen damit die kinetische Energie e · U = 250 eV ≈ 4,0·10⁻¹⁷ J.',
    fw: 'Beim Ablesen eines Zeigerinstruments bestimmt man zuerst, wofür ein Abschnitt der Skala steht, und zählt dann ab der nächsten Zahlenmarke. Die gewonnene kinetische Energie eines Elektrons nach Durchlaufen der Spannung U beträgt e · U.',
  }),
  mc({
    key: 'e-si-2019',
    q: 'Seit der Neufassung des Internationalen Einheitensystems (SI) im Jahr 2019 gilt für die Elementarladung eine besondere Festlegung. Welche?',
    right: 'Ihr Zahlenwert in Coulomb ist als exakter Wert festgelegt; das Coulomb folgt daraus.',
    wrong: [
      'Ihr Zahlenwert wird weiterhin mit dem Millikan-Versuch in jedem Labor neu bestimmt.',
      'Sie ist über die Masse des Elektrons definiert, die selbst exakt festgelegt wurde.',
      'Sie wird jährlich durch internationale Messungen angepasst und neu veröffentlicht.',
    ],
    why: 'Im neuen SI ist e = 1,602 176 634·10⁻¹⁹ C ein fester Zahlenwert. Die Messunsicherheit steckt jetzt nicht mehr in e, sondern in der Realisierung der Einheit Coulomb bzw. Ampere.',
    fw: 'Im SI werden Einheiten heute über feste Zahlenwerte von Naturkonstanten definiert. Für die Elektrizität ist das die Elementarladung als Bezugsgröße.',
  }),
)

// ─── ph-j11gk-lbw-sicherheit: Sicherheit bei Exkursionen ──────────────────────

const sicherheit: Topic['generate'] = mixedVariants(
  pm({
    key: 's-pm-zeichenformen',
    q: 'Sicherheitszeichen folgen einem Farb- und Formcode. Ordne jeder Gestaltung die Zeichengruppe zu.',
    pairs: [
      ['roter Kreis mit rotem Querbalken', 'Verbotszeichen'],
      ['blauer Kreis mit weißem Symbol', 'Gebotszeichen'],
      ['gelbes Dreieck mit schwarzem Rand', 'Warnzeichen'],
      ['grünes Rechteck mit weißem Symbol', 'Rettungszeichen'],
    ],
    why: 'Verbote sind rot und rund mit Querbalken, Gebote blau und rund, Warnungen gelb und dreieckig, Rettungszeichen grün und rechteckig. So erkennt man die Art einer Anweisung schon aus der Entfernung.',
    fw: 'Sicherheitszeichen nach der internationalen Norm ISO 7010 verbinden Farbe und Form, damit sie sprachunabhängig verstanden werden. Das eigentliche Symbol im Zeichen nennt die konkrete Gefahr oder Anweisung.',
  }),
  pm({
    key: 's-pm-symbole-gefahr',
    q: 'Bei einem Betriebsrundgang begegnen dir diese Zeichen. Ordne jedem Zeichen die physikalische Gefahr zu, auf die es hinweist.',
    pairs: [
      ['gelbes Dreieck mit Blitzpfeil', 'Körperstrom und Lichtbogen an spannungsführenden Teilen'],
      ['gelbes Dreieck mit dreiblättrigem Strahlungssymbol', 'ionisierende Strahlung, deren Wirkung von Dauer und Abstand abhängt'],
      ['Gasflaschen-Piktogramm auf rotem Rautenrand', 'Gas unter Druck, das bei Erwärmung oder Beschädigung austreten kann'],
      ['Flammen-Piktogramm auf rotem Rautenrand', 'leicht entzündbare Stoffe, bei denen Zündquellen fernzuhalten sind'],
    ],
    why: 'Der Blitzpfeil warnt vor elektrischer Spannung, das dreiblättrige Symbol vor ionisierender Strahlung. Die Piktogramme auf rotem Rautenrand stammen aus der Gefahrstoffkennzeichnung: Die Gasflasche steht für Gase unter Druck, die Flamme für entzündbare Stoffe.',
    fw: 'Warnzeichen und Gefahrstoff-Piktogramme zeigen die Art der Gefahr, nicht die Stärke. Wie man sich verhält, steht in der Betriebsanweisung und in den Hinweisen des Betriebs vor Ort.',
  }),
  ce({
    key: 's-ce-hochspannung',
    q: 'In Hochspannungsanlagen kann es zu Überschlägen kommen. Ordne jeder Bedingung die zutreffende Folge zu.',
    pairs: [
      ['Die Spannung zwischen zwei Elektroden wird bei festem Abstand erhöht.', 'Die Feldstärke steigt, ab einem kritischen Wert springt ein Funke über.'],
      ['Eine Elektrode ist spitz statt kugelförmig geformt.', 'An der Spitze ist die Feldstärke besonders hoch, der Überschlag setzt früher ein.'],
      ['Ein Isolator ist verschmutzt und feucht.', 'Über die Oberfläche fließt ein Kriechstrom, ein Überschlag wird erleichtert.'],
      ['Ein Netzteil ist abgeschaltet, sein Kondensator aber nicht entladen.', 'An den Anschlüssen liegt weiterhin Spannung an (Restspannung).'],
    ],
    why: 'Ein Überschlag beginnt, wenn die Feldstärke die Durchschlagfestigkeit der Luft erreicht. Spitzen erhöhen die Feldstärke, leitende Schmutzschichten ermöglichen Kriechströme, und geladene Kondensatoren halten ihre Spannung auch ohne Netzanschluss.',
    fw: 'Zwischen zwei Elektroden herrscht die Feldstärke E = U / d, an Spitzen und Kanten ist sie deutlich höher. Kondensatoren speichern Ladung und damit Spannung, bis sie entladen werden.',
    leftTitle: 'Bedingung',
    rightTitle: 'Folge',
  }),
  val({
    key: 's-funkenstrecke',
    q: 'Zwischen zwei Kugelelektroden eines Laborexperiments liegen 24 kV. Für diese Rechnung wird angenommen, dass in trockener Luft ein Funke überspringt, sobald die Feldstärke 3 kV/mm erreicht (homogenes Feld). Bei welchem Abstand wird dieser Wert gerade erreicht? Gib den Abstand in Millimetern an.',
    value: 8,
    unit: 'mm',
    eps: 0.15,
    why: 'Aus E = U / d folgt d = U / E = 24 kV / (3 kV/mm) = 8 mm. Schon bei kleinerem Abstand springt der Funke über. Im Betrieb sind wegen Spitzen, Feuchte und Verschmutzung deutlich größere Abstände nötig als dieser Rechenwert; maßgeblich sind die Vorgaben des Betriebs.',
    fw: 'Im homogenen Feld gilt E = U / d. Der Wert der Durchschlagfeldstärke hängt stark von Luftdruck, Feuchte und Elektrodenform ab, deshalb ist ein berechneter Abstand nie eine Freigabe zum Annähern.',
  }),
  val({
    key: 's-restenergie-kondensator',
    q: 'In einem abgeschalteten Netzgerät bleibt ein Kondensator mit 100 µF auf 400 V geladen. Welche Energie ist darin noch gespeichert? Gib sie in Joule an.',
    value: 8,
    unit: 'J',
    eps: 0.1,
    why: 'W = ½ · C · U² = 0,5 · 100·10⁻⁶ F · (400 V)² = 0,5 · 10⁻⁴ F · 160 000 V² = 8,0 J. Diese Energie kann sich beim Berühren der Anschlüsse in kurzer Zeit entladen.',
    fw: 'Die Energie eines geladenen Kondensators beträgt W = ½ · C · U². Sie steckt im elektrischen Feld und bleibt erhalten, bis der Kondensator über einen Verbraucher oder einen Entladewiderstand entladen wird.',
  }),
  val({
    key: 's-laerm-abstand',
    q: 'Eine Maschine erzeugt im Abstand 1 m den Schallpegel 94 dB. Die Maschine wird als punktförmige Quelle im Freien behandelt. Welcher Pegel ergibt sich im Abstand 4 m? Gib ihn in dB an.',
    value: 82,
    unit: 'dB',
    eps: 1,
    why: 'Die Schallintensität nimmt mit dem Quadrat des Abstands ab. Beim vierfachen Abstand sinkt der Pegel um 20 · lg 4 ≈ 12 dB: 94 dB − 12 dB = 82 dB.',
    fw: 'Der Schallpegel ist L = 10 · lg(I / I₀). Für eine punktförmige Quelle ohne Reflexionen gilt L₂ = L₁ − 20 · lg(r₂ / r₁). Räume mit Wänden und Decken liefern wegen Reflexionen höhere Werte.',
  }),
  mc({
    key: 's-laerm-summe',
    q: 'Eine Maschine erzeugt am Arbeitsplatz den Pegel 90 dB. Eine zweite, gleich laute Maschine wird zusätzlich eingeschaltet. Wie ändert sich der Schallpegel?',
    right: 'Er steigt um etwa 3 dB, weil sich die Schallintensität verdoppelt.',
    wrong: [
      'Er verdoppelt sich auf 180 dB, weil zwei Maschinen laufen und sich die Pegel addieren.',
      'Er steigt um etwa 10 dB, weil jede weitere Quelle die Intensität verzehnfacht.',
      'Er bleibt bei 90 dB, weil gleiche Maschinen sich im Pegel nicht überlagern.',
    ],
    why: 'Intensitäten addieren sich, Pegel nicht. Die doppelte Intensität bedeutet einen um 10 · lg 2 ≈ 3 dB höheren Pegel, also etwa 93 dB.',
    fw: 'Der Schallpegel ist eine logarithmische Größe: L = 10 · lg(I / I₀). Gleiche Änderungen der Intensität um einen Faktor entsprechen immer gleichen Pegelschritten in dB.',
  }),
  val({
    key: 's-strahlung-abstand',
    q: 'Eine kleine, punktförmige Strahlungsquelle in einer Anlage erzeugt im Abstand 0,50 m die Dosisleistung 160 µSv/h. Welche Dosisleistung ergibt sich bei sonst gleichen Bedingungen im Abstand 2,0 m? Gib sie in µSv/h an.',
    value: 10,
    unit: 'µSv/h',
    eps: 0.15,
    why: 'Die Dosisleistung nimmt mit dem Quadrat des Abstands ab. Der Abstand wird vervierfacht, die Dosisleistung sinkt auf ein Sechzehntel: 160 µSv/h / 16 = 10 µSv/h.',
    fw: 'Eine punktförmige Quelle verteilt ihre Strahlung gleichmäßig auf Kugelflächen, deren Fläche mit r² wächst. Daher gilt P₂ = P₁ · (r₁ / r₂)², solange keine Abschirmung oder Streuung hinzukommt.',
  }),
  bar({
    key: 's-balken-abstandsgesetz',
    q: 'Eine punktförmige Strahlungsquelle erzeugt im Abstand 1 m die Dosisleistung 16 µSv/h. Stelle die Dosisleistung für die Abstände 1 m, 2 m und 4 m dar.',
    categories: ['1 m', '2 m', '4 m'],
    data: [16, 4, 1],
    yMax: 16,
    step: 1,
    yLabel: 'Dosisleistung in µSv/h',
    solution: '16 µSv/h, 4 µSv/h und 1 µSv/h',
    why: 'Bei doppeltem Abstand sinkt die Dosisleistung auf ein Viertel (4 µSv/h), bei vierfachem Abstand auf ein Sechzehntel (1 µSv/h). Die Säulen fallen deshalb zuerst steil und dann flacher ab.',
    fw: 'Für eine punktförmige Quelle gilt das Abstandsgesetz: Die Dosisleistung ist proportional zu 1 / r². Das gilt nur, wenn Strahlung weder abgeschirmt noch gestreut wird.',
  }),
  mc({
    key: 's-abstandsgesetz-grund',
    q: 'Warum nimmt die Intensität der Strahlung einer punktförmigen Quelle mit dem Quadrat des Abstands ab?',
    right: 'Dieselbe Strahlungsleistung verteilt sich auf eine Kugeloberfläche, deren Fläche mit r² wächst.',
    wrong: [
      'Die Strahlung wird auf dem Weg durch die Luft gleichmäßig und vollständig aufgebraucht.',
      'Mit dem Abstand sinkt die Energie jedes einzelnen Teilchens proportional zu r².',
      'Die Quelle sendet in großen Abständen weniger Teilchen aus, weil sie sich erschöpft.',
    ],
    why: 'Die von der Quelle ausgehende Leistung bleibt konstant, verteilt sich aber auf die Fläche 4π·r². Die Leistung je Flächeneinheit, also die Intensität, sinkt daher mit 1/r².',
    fw: 'Die Intensität ist die Leistung je Fläche, I = P / A. Entscheidend ist, auf welche Fläche sich die von einer Quelle ausgehende Leistung verteilt.',
  }),
  val({
    key: 's-halbwertsdicke',
    q: 'Ein Abschirmmaterial hat für die betrachtete Strahlung die Halbwertsdicke 2,0 cm: Jede 2,0 cm dicke Schicht halbiert die durchgelassene Intensität. Auf wie viel Prozent der ursprünglichen Intensität sinkt sie hinter einer 6,0 cm dicken Wand? Gib den Wert in Prozent an.',
    value: 12.5,
    unit: '%',
    eps: 0.2,
    why: '6,0 cm entsprechen drei Halbwertsdicken. Die Intensität wird dreimal halbiert: 100 % → 50 % → 25 % → 12,5 %.',
    fw: 'Eine Abschirmung schwächt die Strahlung nach einem Exponentialgesetz. Nach jeder Halbwertsdicke ist nur noch die Hälfte der Intensität vorhanden.',
  }),
  ms({
    key: 's-ms-strahlenschutz',
    q: 'In einem Betrieb wird mit einer Strahlungsquelle gearbeitet. Welche Maßnahmen vermindern grundsätzlich die Strahlenwirkung auf eine Person?',
    right: [
      'Die Aufenthaltsdauer in der Nähe der Quelle verkürzen.',
      'Den Abstand zur Quelle vergrößern.',
      'Geeignetes Material zwischen Quelle und Person bringen.',
    ],
    wrong: [
      'Bei doppeltem Abstand sinkt die Dosisleistung nur auf die Hälfte.',
      'Ein Blatt Papier schirmt auch Gammastrahlung zuverlässig ab.',
    ],
    why: 'Aufenthaltsdauer, Abstand und Abschirmung sind Grundprinzipien des Strahlenschutzes. Beim doppelten Abstand sinkt die Dosisleistung einer Punktquelle auf ein Viertel, und Gammastrahlung durchdringt Papier fast ungehindert.',
    fw: 'Die Dosis ist das Produkt aus Dosisleistung und Dauer. Wovon die Dosisleistung am Ort einer Person abhängt, bestimmt die Anordnung von Quelle, Person und Material dazwischen.',
  }),
  ms({
    key: 's-ms-laser',
    q: 'Bei einer Vorführung wird ein Laser verwendet. Welche Regeln sind physikalisch begründet?',
    right: [
      'Der Strahl endet an einem Absorber und verläuft nicht in Augenhöhe.',
      'Spiegelnde Gegenstände wie Uhren oder Schmuck werden abgelegt.',
      'Eine Schutzbrille muss zur Wellenlänge des Lasers passen.',
    ],
    wrong: [
      'Sichtbares rotes Laserlicht ist bei kurzem Hineinblicken stets ungefährlich.',
      'Eine normale Sonnenbrille ersetzt die Laserschutzbrille immer.',
    ],
    why: 'Ein Laserstrahl bleibt auch nach Reflexion energiereich und stark gebündelt, deshalb sind Strahlende und Reflexionen zu kontrollieren. Eine Schutzbrille filtert nur bestimmte Wellenlängen wirksam, eine Sonnenbrille tut das nicht gezielt.',
    fw: 'Laserlicht ist stark gebündelt, parallel und enthält viel Leistung auf kleiner Fläche. Die Schutzmaßnahmen richten sich nach der Laserklasse und stehen in der Betriebsanweisung.',
  }),
  val({
    key: 's-laser-netzhaut',
    q: 'Ein Laserstrahl mit dem Durchmesser 3,0 mm fällt parallel ins Auge. Die Augenlinse bündelt ihn auf der Netzhaut zu einem Fleck vom Durchmesser 30 µm. Um welchen Faktor steigt die Intensität (Leistung je Fläche) auf der Netzhaut gegenüber dem Strahlquerschnitt vor dem Auge? Absorption im Auge wird vernachlässigt.',
    value: 10000,
    unit: '',
    eps: 150,
    why: 'Die Flächen verhalten sich wie die Quadrate der Durchmesser: (3,0 mm / 0,030 mm)² = 100² = 10 000. Bei gleicher Leistung steigt die Intensität um diesen Faktor.',
    fw: 'Die Intensität ist die Leistung je Fläche. Verkleinert sich der Durchmesser einer Kreisfläche auf einen Bruchteil, so sinkt die Fläche mit dem Quadrat dieses Bruchteils.',
  }),
  mc({
    key: 's-schrittspannung',
    q: 'Bei einem Erdschluss fließt Strom über den Boden ab. Rund um die Stelle liegt das Erdreich auf unterschiedlichen Potenzialen. Warum soll man sich in dieser Zone nur mit sehr kleinen Schritten entfernen?',
    right: 'Die Spannung zwischen beiden Füßen wächst mit deren Abstand; kleine Schritte halten sie klein.',
    wrong: [
      'Der Boden leitet nur unter dem größten Schritt, kleine Schritte umgehen diese Stelle.',
      'Beim Laufen mit großen Schritten entsteht Reibungsladung, die den Überschlag auslöst.',
      'Kleine Schritte halten den Körper länger am Boden, sodass die Ladung abfließen kann.',
    ],
    why: 'Das Potenzial im Boden fällt mit dem Abstand von der Fehlerstelle. Zwischen zwei Punkten im Boden liegt die Differenz der Potenziale, die sogenannte Schrittspannung. Sie ist umso größer, je weiter die Füße auseinanderstehen.',
    fw: 'Fließt Strom durch das Erdreich, entsteht um die Einleitungsstelle ein ungleichmäßiges Potenzialfeld. Die Spannung zwischen zwei Punkten ist die Differenz ihrer Potenziale.',
  }),
  val({
    key: 's-stickstoff-volumen',
    q: 'In einem Labor verdampft 1,0 L flüssiger Stickstoff (Dichte 0,81 kg/L, molare Masse 28 g/mol) vollständig. 1 mol Gas nimmt bei Raumtemperatur etwa 24 L ein. Welches Gasvolumen entsteht? Gib es in Litern an.',
    value: 694,
    unit: 'L',
    eps: 10,
    why: 'Die Masse beträgt 0,81 kg = 810 g. Das sind n = 810 g / 28 g/mol ≈ 28,9 mol. Bei 24 L/mol ergibt das V = 28,9 mol · 24 L/mol ≈ 694 L. Aus einem Liter Flüssigkeit entsteht also fast 0,7 m³ Gas, das in kleinen, schlecht belüfteten Räumen die Luft verdrängt.',
    fw: 'Aus Masse und molarer Masse folgt die Stoffmenge, n = m / M. Bei Raumtemperatur nimmt ein Mol eines Gases unabhängig von der Gasart etwa dasselbe Volumen ein.',
  }),
  srt({
    key: 's-sort-fuenf-regeln',
    q: 'Vor Arbeiten an elektrischen Anlagen gelten die fünf Sicherheitsregeln (DIN VDE 0105-100). Ordne sie in der Reihenfolge, in der sie abgearbeitet werden.',
    inOrder: [
      'Freischalten',
      'Gegen Wiedereinschalten sichern',
      'Spannungsfreiheit allpolig feststellen',
      'Erden und Kurzschließen',
      'Benachbarte, unter Spannung stehende Teile abdecken oder abschranken',
    ],
    why: 'Die Anlage wird zuerst abgeschaltet und gegen versehentliches Einschalten gesichert. Erst dann prüft man, dass keine Spannung mehr anliegt, erdet und kurzschließt sie und schützt zuletzt die Nachbarteile. Die Reihenfolge verhindert, dass man sich auf einen unbestätigten Zustand verlässt.',
    fw: 'Die fünf Sicherheitsregeln der Elektrotechnik sind ein festes Verfahren für Arbeiten an Anlagen mit gefährlicher Spannung. Sie werden von dafür ausgebildeten Fachkräften angewandt, nicht bei einer Exkursion von Besuchern.',
  }),
)

// ─── ph-j11gk-lbw-filter: Filter und Schwingkreise (Einblick) ─────────────────

const filter: Topic['generate'] = mixedVariants(
  pm({
    key: 'f-pm-filtertypen',
    q: 'Ordne jedem Filtertyp die passende Anwendung zu.',
    pairs: [
      ['Tiefpass', 'Weiche für den Subwoofer: nur tiefe Töne gelangen zum Lautsprecher'],
      ['Hochpass', 'Weiche für den Hochtöner: nur hohe Töne gelangen zum Lautsprecher'],
      ['Bandpass', 'Radioabstimmung: nur ein schmaler Frequenzbereich wird durchgelassen'],
      ['Bandsperre', 'Netzbrumm-Unterdrückung: ein schmaler Bereich um 50 Hz wird gesperrt'],
    ],
    why: 'Ein Tiefpass lässt tiefe Frequenzen passieren, ein Hochpass hohe. Ein Bandpass lässt nur einen Bereich durch, eine Bandsperre unterdrückt nur einen Bereich und lässt den Rest passieren.',
    fw: 'Filter sind Schaltungen, die Signale je nach Frequenz unterschiedlich stark schwächen. Man unterscheidet, welche Frequenzen durchgelassen und welche gedämpft werden.',
  }),
  ce({
    key: 'f-ce-schaltungen',
    q: 'Ordne jeder Schaltung den Filtertyp zu. Das Signal läuft vom Eingang zum Ausgang; „nach Masse“ bedeutet: zwischen Ausgang und Masseleitung.',
    pairs: [
      ['Kondensator im Signalweg, Widerstand nach Masse', 'Hochpass: tiefe Frequenzen werden gedämpft'],
      ['Widerstand im Signalweg, Kondensator nach Masse', 'Tiefpass: hohe Frequenzen werden über den Kondensator abgeleitet'],
      ['Spule im Signalweg, Widerstand nach Masse', 'Tiefpass: die Spule bremst schnelle Stromänderungen'],
    ],
    why: 'Ein Kondensator im Signalweg sperrt tiefe Frequenzen und Gleichspannung (Hochpass). Liegt er nach Masse, schließt er hohe Frequenzen kurz (Tiefpass). Eine Spule im Signalweg erschwert schnelle Änderungen und bildet ebenfalls einen Tiefpass.',
    fw: 'Welche Frequenzen ein Bauteil durchlässt, hängt von seiner Wirkung auf Wechselstrom ab. Ein Kondensator reagiert auf Spannungsänderungen, eine Spule auf Stromänderungen.',
    leftTitle: 'Schaltung',
    rightTitle: 'Filtertyp',
  }),
  mc({
    key: 'f-kondensator-frequenz',
    q: 'Ein Kondensator liegt in Reihe mit einem Lautsprecher an einem Tongenerator. Die Spannungsamplitude bleibt konstant, die Frequenz wird langsam erhöht. Was ist zu erwarten?',
    right: 'Die Stromstärke wächst mit der Frequenz, weil der Kondensator pro Sekunde öfter umgeladen wird.',
    wrong: [
      'Die Stromstärke sinkt mit der Frequenz, weil der Kondensator schnelle Wechsel schlechter durchlässt.',
      'Die Stromstärke bleibt gleich, weil die Spannungsamplitude des Generators konstant bleibt.',
      'Es fließt nie Strom, weil zwischen den Kondensatorplatten ein Isolator liegt.',
    ],
    why: 'Bei Wechselspannung wird der Kondensator ständig umgeladen; in den Zuleitungen fließt dabei Strom. Je höher die Frequenz, desto öfter pro Sekunde fließt Ladung, die mittlere Stromstärke steigt. Deshalb leitet ein Kondensator hohe Frequenzen besser als tiefe.',
    fw: 'Ein Kondensator wird bei Wechselspannung abwechselnd geladen und entladen, obwohl zwischen den Platten keine Ladung wandert. Bei Gleichspannung fließt nach dem Aufladen kein Strom mehr.',
  }),
  ms({
    key: 'f-ms-tiefpass',
    q: 'Ein RC-Tiefpass besteht aus einem Widerstand im Signalweg und einem Kondensator zwischen Ausgang und Masse. Welche Aussagen gelten?',
    right: [
      'Tiefe Frequenzen erreichen den Ausgang nahezu ungeschwächt.',
      'Hohe Frequenzen werden stark gedämpft, weil der Kondensator sie nach Masse ableitet.',
      'Eine Gleichspannung am Eingang erscheint (ohne Last) am Ausgang.',
    ],
    wrong: [
      'Gleichspannung wird vollständig gesperrt, weil der Kondensator keinen Gleichstrom durchlässt.',
      'Die Ausgangsspannung steigt mit wachsender Frequenz an.',
    ],
    why: 'Bei tiefen Frequenzen hat der Kondensator kaum Wirkung, bei hohen Frequenzen schließt er das Signal gegen Masse kurz. Gleichspannung lädt den Kondensator auf, am Ausgang liegt dann die Eingangsspannung an. Gesperrt wird sie nur bei einem Hochpass.',
    fw: 'Ein Filter wird durch das Verhältnis von Ausgangs- zu Eingangsspannung bei verschiedenen Frequenzen beschrieben. Die Grenzfrequenz markiert den Übergang vom Durchlass- zum Sperrbereich.',
  }),
  meter({
    key: 'f-voltmeter-tiefpass',
    q: 'Ein Tiefpass wird mit der Wechselspannung 5,0 V (Effektivwert) bei hoher Frequenz betrieben. Das Voltmeter am Ausgang zeigt die Ausgangsspannung. Lies den Messwert ab.',
    instrument: 'voltmeter',
    mode: 'read',
    min: 0,
    max: 5,
    majorStep: 1,
    minorStep: 0.1,
    unit: 'V',
    value: 1.4,
    range: 'Messbereich 0 … 5 V',
    solution: '1,4 V',
    why: 'Zwischen zwei Zahlenmarken (Abstand 1 V) liegen zehn Abschnitte, ein Abschnitt steht also für 0,1 V. Der Zeiger steht vier Abschnitte hinter der 1: 1,4 V. Das sind 28 % der Eingangsspannung; bei dieser Frequenz wird das Signal stark gedämpft.',
    fw: 'Das Verhältnis von Ausgangs- zu Eingangsspannung beschreibt die Wirkung eines Filters bei einer Frequenz. Ein Wert nahe 1 bedeutet Durchlass, ein kleiner Wert Dämpfung.',
  }),
  mc({
    key: 'f-brummfilter',
    q: 'Ein Mikrofonsignal mit Sprache (etwa 300 Hz bis 3 kHz) wird durch Netzbrummen von 50 Hz gestört. Welcher der genannten einfachen Filter dämpft das Brummen, ohne die Sprache wesentlich zu verändern?',
    right: 'Ein Hochpass mit einer Grenzfrequenz zwischen 50 Hz und 300 Hz.',
    wrong: [
      'Ein Tiefpass mit einer Grenzfrequenz zwischen 50 Hz und 300 Hz.',
      'Ein Hochpass mit einer Grenzfrequenz oberhalb von 3 kHz.',
      'Ein Tiefpass mit einer Grenzfrequenz oberhalb von 3 kHz.',
    ],
    why: 'Das Brummen liegt unterhalb des Sprachbereichs. Ein Hochpass dämpft tiefe Frequenzen; seine Grenzfrequenz muss über 50 Hz, aber unter dem Sprachbereich liegen. Ein Tiefpass würde das Brummen durchlassen und die Sprache beschneiden.',
    fw: 'Ein Filter wird so gewählt, dass die störenden Frequenzen im Sperrbereich und die gewünschten im Durchlassbereich liegen. Die Grenzfrequenz trennt beide Bereiche.',
  }),
  srt({
    key: 'f-sort-schwingung',
    q: 'In einem ungedämpften LC-Schwingkreis ist der Kondensator zu Beginn voll geladen. Ordne die Phasen der ersten halben Schwingungsdauer in ihrer zeitlichen Reihenfolge.',
    inOrder: [
      'Der Kondensator ist voll geladen, der Strom ist null; die Energie steckt im elektrischen Feld.',
      'Der Kondensator entlädt sich, der Strom durch die Spule wächst.',
      'Der Kondensator ist leer, der Strom ist am größten; die Energie steckt im Magnetfeld der Spule.',
      'Die Spule treibt den Strom weiter und lädt den Kondensator mit umgekehrter Polung auf.',
      'Der Kondensator ist wieder voll, aber umgekehrt gepolt; der Strom ist null.',
    ],
    why: 'Die Energie pendelt zwischen dem elektrischen Feld des Kondensators und dem Magnetfeld der Spule. Wenn die Ladung am größten ist, ist der Strom null, und umgekehrt. Nach einer halben Periode ist der Kondensator umgekehrt gepolt geladen.',
    fw: 'Im LC-Schwingkreis wird Energie zwischen Kondensator und Spule hin- und hergeschoben. Ohne Verluste bleibt die Gesamtenergie konstant.',
  }),
  click({
    key: 'f-click-maxima',
    q: 'Ein ungedämpfter Schwingkreis schwingt mit der Frequenz 500 Hz. Zum Zeitpunkt t = 0 ist der Kondensator voll geladen, die Spannung hat ihren Höchstwert 4 V. Tippe die Punkte der ersten drei Spannungsmaxima ein (einschließlich t = 0). Waagerechte Achse x: t in ms, senkrechte Achse y: U in V.',
    points: [
      { x: 0, y: 4 },
      { x: 2, y: 4 },
      { x: 4, y: 4 },
    ],
    xRange: [0, 5],
    yRange: [0, 5],
    solution: 'Punkte (0 | 4), (2 | 4) und (4 | 4)',
    why: 'Die Schwingungsdauer ist T = 1 / f = 1 / 500 Hz = 2 ms. Die Spannung erreicht ihr Maximum jeweils nach einer vollen Periode, also bei 0 ms, 2 ms und 4 ms, jeweils mit dem Wert 4 V.',
    fw: 'Die Schwingungsdauer T ist der Kehrwert der Frequenz f. Zwischen zwei aufeinanderfolgenden gleichgerichteten Maxima der Spannung liegt genau eine Periode.',
    instruction: 'Tippe nacheinander die drei gesuchten Punkte im Koordinatensystem an:',
  }),
  val({
    key: 'f-eigenfrequenz',
    q: 'Ein Schwingkreis besteht aus einer Spule mit 2,0 mH und einem Kondensator mit 50 µF. Berechne seine Eigenfrequenz. Gib sie in Hertz an.',
    value: 503,
    unit: 'Hz',
    eps: 8,
    why: 'f = 1 / (2π · √(L · C)) = 1 / (2π · √(2,0·10⁻³ H · 50·10⁻⁶ F)) = 1 / (2π · 3,16·10⁻⁴ s) ≈ 503 Hz.',
    fw: 'Die Eigenfrequenz eines LC-Schwingkreises ist f = 1 / (2π · √(L · C)) mit L in Henry und C in Farad. Je größer L oder C, desto kleiner ist die Frequenz.',
  }),
  ce({
    key: 'f-ce-frequenzfaktor',
    q: 'Ordne jeder Änderung an einem LC-Schwingkreis die Folge für die Eigenfrequenz zu.',
    pairs: [
      ['Induktivität L vervierfachen (C bleibt gleich)', 'Die Eigenfrequenz halbiert sich.'],
      ['Kapazität C auf ein Viertel verkleinern (L bleibt gleich)', 'Die Eigenfrequenz verdoppelt sich.'],
      ['L auf das Neunfache vergrößern (C bleibt gleich)', 'Die Eigenfrequenz sinkt auf ein Drittel.'],
      ['L verdoppeln und gleichzeitig C halbieren', 'Die Eigenfrequenz bleibt unverändert.'],
    ],
    why: 'Die Frequenz hängt über f ∝ 1/√(L·C) von beiden Größen ab. Das Produkt L·C wird vervierfacht → f halbiert sich; C auf ein Viertel → das Produkt wird ein Viertel, f verdoppelt sich; L neunfach → f ein Drittel; 2 · ½ = 1 → f bleibt gleich.',
    fw: 'Die Eigenfrequenz ist umgekehrt proportional zur Wurzel aus dem Produkt L · C. Eine Änderung des Produkts um einen Faktor ändert die Frequenz nur um dessen Wurzel.',
    leftTitle: 'Änderung',
    rightTitle: 'Folge',
  }),
  nl({
    key: 'f-nl-eigenfrequenzen',
    q: 'Drei Schwingkreise haben dieselbe Spule mit 10 mH. Die Kondensatoren haben 100 nF, 25 nF und 6,25 nF. Platziere die Eigenfrequenzen auf der Achse (Frequenz in kHz, auf 5 kHz gerundet).',
    min: 0,
    max: 25,
    step: 5,
    labelEvery: 100,
    items: [
      { id: 'a', label: '100 nF', value: 5 },
      { id: 'b', label: '25 nF', value: 10 },
      { id: 'c', label: '6,25 nF', value: 20 },
    ],
    solution: '100 nF bei etwa 5 kHz, 25 nF bei etwa 10 kHz, 6,25 nF bei etwa 20 kHz',
    why: 'Mit f = 1 / (2π√(LC)) ergibt sich für 100 nF etwa 5,03 kHz, für 25 nF etwa 10,1 kHz und für 6,25 nF etwa 20,1 kHz. Jede Vierteilung von C verdoppelt die Frequenz.',
    fw: 'Die Eigenfrequenz hängt über f = 1 / (2π · √(L · C)) von der Kapazität ab. Kleinere Kapazität bei gleicher Spule bedeutet höhere Frequenz.',
    instruction: 'Ziehe jede Beschriftung an die passende Stelle der Frequenzachse (in kHz). Die Teilstriche liegen im Abstand 5 kHz.',
  }),
  mc({
    key: 'f-daempfung',
    q: 'Ein Schwingkreis wird einmal angestoßen und überlässt sich dann selbst. Die Spannungsamplitude nimmt von Periode zu Periode ab. Was ist die Ursache?',
    right: 'Im ohmschen Widerstand von Spule und Leitungen wird elektrische Energie in Wärme umgewandelt.',
    wrong: [
      'Der Kondensator verliert bei jeder Periode einen Teil seiner Kapazität durch Abnutzung.',
      'Die Frequenz sinkt, weil sich Spule und Kondensator gegenseitig abbremsen.',
      'Die Induktivität der Spule nimmt mit jeder Schwingung ab, weil sich ihr Magnetfeld abnutzt.',
    ],
    why: 'Der Strom durch die Drahtwicklung der Spule erwärmt den Draht. Diese Energie fehlt dem Schwingkreis, die Amplitude nimmt ab: Die Schwingung ist gedämpft. Zum Aufrechterhalten muss man Energie nachliefern.',
    fw: 'Reale Schwingkreise haben einen ohmschen Widerstand, vor allem in der Spulenwicklung. Eine gedämpfte Schwingung klingt ab, wenn keine Energie nachgeliefert wird.',
  }),
  val({
    key: 'f-radio-kapazitaet',
    q: 'Ein Radio-Schwingkreis mit fester Spule wird durch einen Drehkondensator abgestimmt. Der Empfangsbereich reicht von 0,60 MHz bis 1,50 MHz. In welchem Verhältnis C_max / C_min muss sich die Kapazität ändern?',
    value: 6.25,
    unit: '',
    eps: 0.1,
    why: 'Aus f ∝ 1/√C folgt C ∝ 1/f². Das Verhältnis ist C_max / C_min = (f_max / f_min)² = (1,50 / 0,60)² = 2,5² = 6,25.',
    fw: 'Die Eigenfrequenz eines Schwingkreises ist f = 1 / (2π · √(L · C)). Bei fester Spule bestimmt allein die Kapazität, welche Frequenz sich ergibt.',
  }),
  val({
    key: 'f-radio-kondensator',
    q: 'Ein Schwingkreis soll auf 1,0 MHz abgestimmt werden. Die Spule hat 25 µH. Welche Kapazität wird benötigt? Gib sie in Nanofarad an.',
    value: 1.01,
    unit: 'nF',
    eps: 0.02,
    why: 'Aus f = 1 / (2π·√(L·C)) folgt C = 1 / ((2π·f)² · L) = 1 / ((6,283·10⁶ s⁻¹)² · 25·10⁻⁶ H) = 1,01·10⁻⁹ F = 1,01 nF.',
    fw: 'Löst man f = 1 / (2π · √(L · C)) nach C auf, steht f im Quadrat im Nenner. Beim Einsetzen müssen alle Größen in Grundeinheiten (Hz, H, F) stehen.',
  }),
  ms({
    key: 'f-ms-radio',
    q: 'Ein Radio wählt einen Sender mit einem Schwingkreis aus. Welche Aussagen sind richtig?',
    right: [
      'Eine Änderung von C oder L stimmt den Kreis auf die Senderfrequenz ab.',
      'Bei Resonanz ist die Schwingung des Kreises besonders groß.',
      'Sender mit anderen Frequenzen regen den Kreis nur schwach an.',
    ],
    wrong: [
      'Der Schwingkreis erzeugt die benötigte Energie selbst und verstärkt dadurch das Signal.',
      'Alle Sender werden gleich stark empfangen, die Auswahl trifft erst der Lautsprecher.',
    ],
    why: 'Ein Schwingkreis antwortet am stärksten, wenn die Anregung mit seiner Eigenfrequenz erfolgt (Resonanz). Durch Verstellen von C oder L verschiebt man diese Frequenz und wählt so einen Sender aus. Die Energie liefert der Sender, nicht der Schwingkreis.',
    fw: 'Ein Schwingkreis hat eine durch L und C festgelegte Eigenfrequenz. Wird er von außen periodisch angeregt, hängt die Stärke seiner Antwort davon ab, wie die Anregungsfrequenz zur Eigenfrequenz liegt.',
  }),
)

// ─── ph-j11gk-lbw-halbleiter: Leitungsvorgänge in Halbleitern ──────────────────

const halbleiter: Topic['generate'] = mixedVariants(
  srt({
    key: 'h-sort-bandluecke',
    q: 'Ordne die Stoffe nach der Größe ihrer Bandlücke. Beginne mit der kleinsten.',
    inOrder: ['Germanium', 'Silizium', 'Galliumarsenid (GaAs)', 'Siliziumkarbid (SiC)', 'Diamant'],
    why: 'Germanium hat etwa 0,7 eV, Silizium 1,1 eV, Galliumarsenid 1,4 eV, Siliziumkarbid etwa 3 eV und Diamant etwa 5,5 eV. Je größer die Lücke, desto weniger Elektronen gelangen bei Raumtemperatur thermisch ins Leitungsband, und desto energiereicher muss Licht sein, das Elektronen anregen soll.',
    fw: 'Die Bandlücke (verbotene Zone) ist der Energieabstand zwischen dem obersten besetzten Band, dem Valenzband, und dem untersten leeren Band, dem Leitungsband. Man gibt sie meist in Elektronenvolt an.',
  }),
  ce({
    key: 'h-ce-baender',
    q: 'Ordne jedem Stoff und Zustand die Beschreibung im Bändermodell zu.',
    pairs: [
      ['Metall', 'Das Leitungsband ist teilweise besetzt oder überlappt mit dem Valenzband; es gibt stets frei bewegliche Elektronen.'],
      ['Isolator mit großer Bandlücke', 'Bei Raumtemperatur gelangen praktisch keine Elektronen über die Lücke ins Leitungsband.'],
      ['Halbleiter bei der Temperatur 0 K', 'Das Valenzband ist voll besetzt, das Leitungsband leer; es gibt keine beweglichen Ladungsträger.'],
      ['Halbleiter bei Raumtemperatur', 'Einige Elektronen sind ins Leitungsband gehoben und hinterlassen Löcher im Valenzband.'],
    ],
    why: 'Entscheidend ist, ob es besetzte Zustände gibt, in die Elektronen bei einem kleinen Feld wechseln können. Beim Metall ist das immer der Fall. Bei Halbleitern und Isolatoren bestimmt das Verhältnis von Bandlücke zu thermischer Energie, wie viele Elektronen ins Leitungsband gelangen.',
    fw: 'Im Bändermodell sind die Energien der Elektronen in Bänder zusammengefasst, zwischen denen verbotene Zonen liegen. Elektrische Leitung erfordert teilweise besetzte Bänder.',
    leftTitle: 'Stoff / Zustand',
    rightTitle: 'Bändermodell',
  }),
  mc({
    key: 'h-ntc-warum',
    q: 'Ein Heißleiter (NTC) besteht aus Halbleitermaterial. Beim Erwärmen sinkt sein Widerstand deutlich. Welche Erklärung trifft zu?',
    right: 'Thermische Energie hebt mehr Elektronen ins Leitungsband; die Zahl beweglicher Ladungsträger steigt.',
    wrong: [
      'Die Elektronen werden schneller und stoßen daher seltener mit den Gitteratomen zusammen, sodass sie weniger gebremst werden.',
      'Die Atome rücken auseinander und geben den Elektronen dadurch mehr Platz zum Laufen im Gitter.',
      'Die Bandlücke verschwindet beim Erwärmen vollständig, sodass der Stoff zum Metall wird.',
    ],
    why: 'Bei höherer Temperatur werden mehr Elektronen über die Bandlücke angeregt. Dadurch steigt die Zahl der Elektronen im Leitungsband und der Löcher im Valenzband stark an; dieser Effekt überwiegt die stärkeren Gitterschwingungen.',
    fw: 'Die Leitfähigkeit ist umso größer, je mehr bewegliche Ladungsträger vorhanden sind und je beweglicher sie sind. Bei Halbleitern ändert sich die Ladungsträgerzahl mit der Temperatur stark.',
  }),
  pm({
    key: 'h-pm-metall-halbleiter',
    q: 'Ordne jeder Situation die Änderung des Widerstands samt Begründung zu.',
    pairs: [
      ['Ein Metalldraht wird erwärmt.', 'Der Widerstand steigt, weil stärkere Gitterschwingungen die Elektronen behindern.'],
      ['Ein reiner Halbleiter wird erwärmt.', 'Der Widerstand sinkt, weil mehr Elektron-Loch-Paare entstehen.'],
      ['Ein Halbleiter-Photowiderstand (LDR) wird beleuchtet.', 'Der Widerstand sinkt, weil Photonen zusätzliche Elektron-Loch-Paare erzeugen.'],
    ],
    why: 'Im Metall ist die Elektronenzahl fest, nur die Behinderung durch das Gitter nimmt mit der Temperatur zu. Im Halbleiter wächst die Zahl der Ladungsträger mit Temperatur und Beleuchtung, was den Widerstand senkt.',
    fw: 'Der elektrische Widerstand eines Materials hängt davon ab, wie viele bewegliche Ladungsträger es gibt und wie stark sie gebremst werden. Beides kann sich mit Temperatur und Licht ändern.',
  }),
  val({
    key: 'h-grenzwellenlaenge-si',
    q: 'Die Bandlücke von Silizium beträgt 1,12 eV (1 eV = 1,602·10⁻¹⁹ J). Berechne die größte Wellenlänge, bei der ein einzelnes Photon noch ein Elektron ins Leitungsband heben kann. Verwende h = 6,63·10⁻³⁴ J·s und c = 3,00·10⁸ m/s. Gib die Wellenlänge in Nanometern an.',
    value: 1109,
    unit: 'nm',
    eps: 17,
    why: 'Die Photonenenergie muss mindestens E_g sein: h·c/λ ≥ E_g. Es folgt λ_max = h·c / E_g = 6,63·10⁻³⁴ J·s · 3,00·10⁸ m/s / (1,12 · 1,602·10⁻¹⁹ J) = 1,989·10⁻²⁵ J·m / 1,794·10⁻¹⁹ J ≈ 1,11·10⁻⁶ m = 1109 nm.',
    fw: 'Ein Photon der Wellenlänge λ hat die Energie E = h·c/λ. Ein Elektron wird nur angeregt, wenn die Photonenenergie mindestens so groß ist wie die Bandlücke; größere Wellenlängen bedeuten kleinere Energie.',
  }),
  ms({
    key: 'h-ms-photonen-si',
    q: 'In reinem Silizium (Bandlücke 1,12 eV) soll Licht Elektron-Loch-Paare erzeugen (innerer Photoeffekt). Es gilt h·c ≈ 1240 eV·nm. Bei welchen Wellenlängen ist das möglich?',
    right: ['450 nm (blau)', '650 nm (rot)', '900 nm (nahes Infrarot)'],
    wrong: ['1300 nm (Infrarot)', '1550 nm (Infrarot)'],
    why: 'Die Photonenenergie ist E = 1240 eV·nm / λ. Bei 450 nm sind es 2,8 eV, bei 650 nm 1,9 eV und bei 900 nm 1,4 eV, also jeweils mehr als 1,12 eV. Bei 1300 nm (0,95 eV) und 1550 nm (0,80 eV) liegt die Energie darunter.',
    fw: 'Die Energie eines Photons in Elektronenvolt ergibt sich aus E = h·c/λ. Der innere Photoeffekt tritt nur auf, wenn sie mindestens die Bandlücke erreicht.',
  }),
  val({
    key: 'h-led-bandluecke',
    q: 'Eine rote LED sendet Licht der Wellenlänge 630 nm aus. Das Photon entsteht, wenn ein Elektron über die Bandlücke zurückfällt. Welche Bandlücke hat der Halbleiter etwa? Verwende h = 6,63·10⁻³⁴ J·s, c = 3,00·10⁸ m/s und 1 eV = 1,602·10⁻¹⁹ J. Gib sie in Elektronenvolt an.',
    value: 1.97,
    unit: 'eV',
    eps: 0.03,
    why: 'E = h·c/λ = 6,63·10⁻³⁴ J·s · 3,00·10⁸ m/s / 630·10⁻⁹ m = 3,16·10⁻¹⁹ J. Umgerechnet: 3,16·10⁻¹⁹ J / 1,602·10⁻¹⁹ J/eV ≈ 1,97 eV.',
    fw: 'Beim Zurückfallen eines Elektrons über die Bandlücke wird die Energie als Photon frei. Die Photonenenergie und damit die Farbe hängen mit der Wellenlänge über E = h·c/λ zusammen.',
  }),
  mc({
    key: 'h-led-farbe',
    q: 'Warum können LEDs aus verschiedenen Halbleitermaterialien in verschiedenen Farben leuchten?',
    right: 'Die Bandlücke legt die Energie der frei werdenden Photonen und damit die Farbe fest.',
    wrong: [
      'Die Farbe entsteht erst durch das Glas der LED, das das weiße Licht passend einfärbt.',
      'Die Stromstärke legt die Farbe fest: Je größer der Strom, desto kürzer die Wellenlänge.',
      'Die Dotierung bestimmt die Wellenlänge direkt, unabhängig von der Bandlücke des Materials.',
    ],
    why: 'Bei der Rekombination eines Elektrons mit einem Loch wird etwa die Energie der Bandlücke abgestrahlt. Ein größerer Abstand zwischen den Bändern führt zu energiereicheren, also kurzwelligeren Photonen. Mit der Stromstärke ändert sich nur die Helligkeit.',
    fw: 'Eine LED strahlt Licht ab, wenn Elektronen im pn-Übergang mit Löchern rekombinieren. Dabei wird Energie als Licht abgegeben.',
  }),
  mc({
    key: 'h-donatorniveau',
    q: 'Silizium wird mit Arsen (fünf Valenzelektronen) dotiert. Im Bändermodell erscheint dadurch ein zusätzliches Energieniveau in der verbotenen Zone. Wo liegt es, und warum erhöht es die Leitfähigkeit?',
    right: 'Knapp unterhalb des Leitungsbands; wenig Energie hebt das überschüssige Elektron ins Leitungsband.',
    wrong: [
      'Knapp oberhalb des Valenzbands; dort werden Elektronen aufgenommen und bewegliche Löcher erzeugt.',
      'Genau in der Mitte der Bandlücke; von dort springen Elektronen mit gleicher Wahrscheinlichkeit in beide Bänder.',
      'Oberhalb des Leitungsbands; dort liegen die zusätzlichen Elektronen bereits frei beweglich vor.',
    ],
    why: 'Das fünfte Valenzelektron des Arsens ist nur schwach gebunden, sein Niveau (Donatorniveau) liegt wenig unter der Leitungsbandkante. Schon die thermische Energie bei Raumtemperatur genügt, um es ins Leitungsband zu heben. Das Niveau knapp über dem Valenzband gehört zu einem Akzeptor.',
    fw: 'Fremdatome erzeugen Energieniveaus innerhalb der Bandlücke. Je näher ein Niveau an einer Bandkante liegt, desto leichter geben Elektronen ihre Energie dorthin ab oder nehmen sie von dort auf.',
  }),
  nl({
    key: 'h-nl-energieachse',
    q: 'Ein Modellhalbleiter hat die Bandlücke 2,0 eV; die Oberkante des Valenzbands liegt bei 0 eV. Ein Donatorniveau liegt 0,2 eV unter der Leitungsbandkante, ein Akzeptorniveau 0,2 eV über der Valenzbandkante. Platziere die vier Marken auf der Energieachse (in eV).',
    min: -0.4,
    max: 2.4,
    step: 0.2,
    snap: 0.2,
    labelEvery: 100,
    items: [
      { id: 'vb', label: 'Valenz', value: 0 },
      { id: 'ak', label: 'Akzept.', value: 0.2 },
      { id: 'do', label: 'Donator', value: 1.8 },
      { id: 'lb', label: 'Leitung', value: 2 },
    ],
    solution: 'Valenzbandkante 0 eV, Akzeptor 0,2 eV, Donator 1,8 eV, Leitungsbandkante 2,0 eV',
    why: 'Die Valenzbandkante liegt bei 0 eV, die Leitungsbandkante bei 2,0 eV. Das Akzeptorniveau liegt 0,2 eV über der Valenzbandkante, also bei 0,2 eV. Das Donatorniveau liegt 0,2 eV unter der Leitungsbandkante, also bei 1,8 eV. Reale Niveaus liegen meist noch dichter an den Bandkanten.',
    fw: 'Auf einer Energieachse liegt das Leitungsband oberhalb der Lücke und das Valenzband unterhalb. Niveaus von Fremdatomen liegen in der Lücke, Donatoren nahe dem Leitungsband und Akzeptoren nahe dem Valenzband.',
    instruction: 'Ziehe jede Beschriftung an die passende Stelle der Energieachse (in eV). Die Teilstriche liegen im Abstand 0,2 eV.',
  }),
  val({
    key: 'h-dotierfaktor',
    q: 'Reines Silizium hat bei 300 K etwa 1,0·10¹⁰ bewegliche Elektronen je cm³. Es enthält 5,0·10²² Siliziumatome je cm³. Auf 10⁶ Siliziumatome kommt ein Arsenatom, und jedes gibt ein Elektron ab. Um welchen Faktor übersteigt die Elektronendichte des dotierten Siliziums die des reinen? Gib den Faktor in Millionen an.',
    value: 5,
    unit: 'Millionen',
    eps: 0.1,
    why: 'Die Arsendichte beträgt 5,0·10²² cm⁻³ / 10⁶ = 5,0·10¹⁶ cm⁻³; ebenso viele Elektronen kommen hinzu. Der Faktor ist 5,0·10¹⁶ / 1,0·10¹⁰ = 5,0·10⁶, also fünf Millionen. Schon ein sehr kleiner Fremdatomanteil verändert die Leitfähigkeit enorm.',
    fw: 'Die Zahl der beweglichen Ladungsträger bestimmt die Leitfähigkeit. Bei der Dotierung kommt die Dichte der Fremdatome als Ladungsträgerdichte hinzu, wenn jedes Fremdatom ein bewegliches Elektron abgibt.',
  }),
  ms({
    key: 'h-ms-pn-sperr',
    q: 'Welche Aussagen über einen pn-Übergang sind richtig?',
    right: [
      'Bei Sperrpolung wird die Raumladungszone breiter.',
      'In Sperrrichtung fließt ein kleiner Sperrstrom, der von thermisch erzeugten Elektron-Loch-Paaren stammt.',
      'Der Sperrstrom steigt bei Erwärmung deutlich an.',
    ],
    wrong: [
      'Der Sperrstrom ist exakt null, weil in der Raumladungszone keinerlei Ladungsträger entstehen können.',
      'Die Diffusionsspannung lässt sich als Spannung an den Anschlüssen einer unbelasteten Diode messen.',
    ],
    why: 'Eine äußere Spannung in Sperrrichtung zieht die beweglichen Ladungsträger vom Übergang weg und vergrößert die Raumladungszone. Thermisch erzeugte Paare liefern einen kleinen Strom, der mit der Temperatur stark zunimmt. Die Diffusionsspannung kann man nicht direkt messen, da sich die Kontaktspannungen an den Anschlüssen ausgleichen.',
    fw: 'Am pn-Übergang bildet sich eine Raumladungszone, die an beweglichen Ladungsträgern verarmt ist. Eine äußere Spannung verändert ihre Breite und damit den Stromfluss.',
  }),
  srt({
    key: 'h-sort-solarzelle',
    q: 'Ordne die Vorgänge in einer Silizium-Solarzelle in der zeitlichen Reihenfolge.',
    inOrder: [
      'Ein Photon mit genügend Energie wird im Silizium absorbiert.',
      'Es entsteht ein Elektron-Loch-Paar.',
      'Das elektrische Feld der Raumladungszone trennt das Paar: Elektronen wandern zur n-Seite, Löcher zur p-Seite.',
      'Zwischen den Kontakten baut sich eine Spannung auf.',
      'Über einen angeschlossenen Verbraucher fließt ein Strom.',
    ],
    why: 'Zuerst muss ein Photon die Paarbildung auslösen. Ohne Trennung durch das Feld im pn-Übergang würden Elektron und Loch wieder rekombinieren. Erst die getrennten Ladungen erzeugen die Spannung, mit der ein Verbraucher betrieben wird.',
    fw: 'Eine Solarzelle ist ein großflächiger pn-Übergang. Licht erzeugt darin bewegliche Ladungsträger, und das innere Feld des Übergangs sorgt dafür, dass sie sich in verschiedene Richtungen bewegen.',
  }),
  val({
    key: 'h-solarmodul-leistung',
    q: 'Ein Solarmodul mit der Fläche 1,6 m² hat einen Wirkungsgrad von 20 %. Auf die Modulfläche fällt senkrecht Licht mit der Bestrahlungsstärke 1000 W/m². Welche elektrische Leistung gibt das Modul ab? Gib sie in Watt an.',
    value: 320,
    unit: 'W',
    eps: 4,
    why: 'Die eingestrahlte Leistung ist P_ein = 1000 W/m² · 1,6 m² = 1600 W. Mit dem Wirkungsgrad 0,20 folgt P_el = 0,20 · 1600 W = 320 W.',
    fw: 'Der Wirkungsgrad ist das Verhältnis von nutzbarer zu zugeführter Leistung. Die eingestrahlte Leistung ergibt sich aus Bestrahlungsstärke mal bestrahlter Fläche.',
  }),
  draw({
    key: 'h-draw-led-kennlinie',
    q: 'Eine LED wird vereinfacht beschrieben: Bis zur Schwellspannung 2 V fließt kein Strom. Darüber steigt die Stromstärke linear, und zwar um 5 mA je Volt oberhalb der Schwelle. Zeichne die Durchlass-Kennlinie bis 4 V. Waagerechte Achse x: Spannung U in V, senkrechte Achse y: Stromstärke I in mA.',
    scene: polyScene([0, 5], [0, 12], [
      { x1: 0, y1: 0, x2: 2, y2: 0 },
      { x1: 2, y1: 0, x2: 4, y2: 10 },
    ]),
    tools: ['select', 'segment', 'delete'],
    solution: 'Strecke von (0 | 0) nach (2 | 0), dann Strecke von (2 | 0) nach (4 | 10)',
    why: 'Bis 2 V verläuft die Kennlinie auf der U-Achse (I = 0). Bei 4 V liegt U um 2 V über der Schwelle, also ist I = 2 · 5 mA = 10 mA. Die zweite Strecke führt von (2 | 0) nach (4 | 10).',
    fw: 'Die Kennlinie eines Bauteils zeigt die Stromstärke in Abhängigkeit von der Spannung. Dioden und LEDs haben eine Schwellspannung, unterhalb der praktisch kein Strom fließt.',
    instruction: 'Wähle das Werkzeug „Strecke“ und zeichne zwei Strecken. Die Eckpunkte rasten auf dem Gitter ein.',
  }),
  meter({
    key: 'h-voltmeter-solarzelle',
    q: 'Eine beleuchtete Silizium-Solarzelle ist nur an ein Voltmeter angeschlossen (Leerlauf). Lies die Spannung ab.',
    instrument: 'voltmeter',
    mode: 'read',
    min: 0,
    max: 1,
    majorStep: 0.2,
    minorStep: 0.02,
    unit: 'V',
    value: 0.56,
    range: 'Messbereich 0 … 1 V',
    solution: '0,56 V',
    why: 'Zwischen zwei Zahlenmarken (Abstand 0,2 V) liegen zehn Abschnitte, ein Abschnitt steht also für 0,02 V. Der Zeiger steht acht Abschnitte hinter der 0,4: 0,40 V + 0,16 V = 0,56 V. Das ist ein typischer Wert für eine einzelne Siliziumzelle.',
    fw: 'Beim Ablesen eines Zeigerinstruments bestimmt man zuerst, wofür ein Abschnitt der Skala steht. Die Leerlaufspannung einer Solarzelle hängt vom Halbleitermaterial ab und wächst nur schwach mit der Beleuchtung.',
  }),
)

// ─── ph-j11gk-lbw-messen-modell: Messen und Modellieren ────────────────────────

const messenModell: Topic['generate'] = mixedVariants(
  ce({
    key: 'm-ce-annahmen',
    q: 'Jedes Modell beruht auf Annahmen. Ordne jeder Annahme die Folge für die Vorhersagen zu.',
    pairs: [
      ['Der Luftwiderstand wird im Modell weggelassen.', 'Das Modell sagt zu große Geschwindigkeiten voraus, die Abweichung wächst mit v.'],
      ['Die Reibung der Rollen eines Wagens wird vernachlässigt.', 'Die berechnete Beschleunigung ist etwas größer als die gemessene.'],
      ['Die Beschleunigung wird als konstant angenommen.', 'Das Modell versagt, wenn sich die Kraft während der Bewegung merklich ändert.'],
      ['Der Zeitschritt Δt wird sehr groß gewählt.', 'Das schrittweise Verfahren weicht deutlich von der tatsächlichen Bewegung ab.'],
    ],
    why: 'Was ein Modell weglässt, fehlt in seinen Vorhersagen: Ohne Luftwiderstand oder Reibung kommen zu große Geschwindigkeiten heraus. Eine konstante Beschleunigung gilt nur, solange die Kraft konstant bleibt. Beim schrittweisen Rechnen wächst der Verfahrensfehler mit Δt.',
    fw: 'Ein Modell vereinfacht die Wirklichkeit, um sie berechenbar zu machen. Jede Vereinfachung begrenzt den Bereich, in dem das Modell zuverlässige Vorhersagen liefert.',
    leftTitle: 'Annahme',
    rightTitle: 'Folge',
  }),
  val({
    key: 'm-euler-fall',
    q: 'Eine kleine Kugel fällt aus der Ruhe (v = 0). Modell: Beschleunigung a = g − k · v mit g = 9,81 m/s² und k = 0,50 /s. Das Verfahren arbeitet mit dem Zeitschritt Δt = 0,50 s. Berechne die Geschwindigkeit nach zwei Zeitschritten. Gib sie in m/s an.',
    value: 8.58,
    unit: 'm/s',
    eps: 0.1,
    why: 'Schritt 1: a₁ = 9,81 − 0,50 · 0 = 9,81 m/s², v₁ = 0 + 9,81 · 0,50 = 4,905 m/s. Schritt 2: a₂ = 9,81 − 0,50 · 4,905 = 7,358 m/s², v₂ = 4,905 + 7,358 · 0,50 ≈ 8,58 m/s. Ohne Luftwiderstand wären es 9,81 m/s.',
    fw: 'Beim schrittweisen Verfahren berechnet man in jedem Zeitschritt zuerst die Beschleunigung aus den aktuellen Werten und setzt dann v_neu = v_alt + a · Δt. Dieses Vorgehen kommt ohne Lösen einer Gleichung für die ganze Bewegung aus.',
  }),
  click({
    key: 'm-click-rampe',
    q: 'Ein Wagen rollt aus der Ruhe eine Rampe hinab. Das Modell ohne Reibung sagt die konstante Beschleunigung a = 2,0 m/s² voraus. Trage die vom Modell vorhergesagten Wege für die Zeiten 1 s, 2 s, 3 s und 4 s ein. Waagerechte Achse x: t in s, senkrechte Achse y: Weg s in m.',
    points: [
      { x: 1, y: 1 },
      { x: 2, y: 4 },
      { x: 3, y: 9 },
      { x: 4, y: 16 },
    ],
    xRange: [0, 5],
    yRange: [0, 18],
    solution: 'Punkte (1 | 1), (2 | 4), (3 | 9) und (4 | 16)',
    why: 'Für die Bewegung aus der Ruhe gilt s = ½ · a · t² = 1,0 m/s² · t². Das ergibt 1 m, 4 m, 9 m und 16 m. Die Punkte liegen auf einer nach oben gekrümmten Kurve, nicht auf einer Geraden.',
    fw: 'Für eine Bewegung aus der Ruhe mit konstanter Beschleunigung a gilt das Weg-Zeit-Gesetz s = ½ · a · t². Setzt man die Zeiten nacheinander ein, erhält man die Punkte des Diagramms.',
    instruction: 'Tippe nacheinander die vier gesuchten Punkte im Koordinatensystem an:',
  }),
  bar({
    key: 'm-bar-rampe',
    q: 'Ein Wagen rollt aus der Ruhe eine Rampe hinab. Das reibungsfreie Modell sagt für t = 1 s, 2 s, 3 s und 4 s die Wege 10 cm, 40 cm, 90 cm und 160 cm voraus. Gemessen wurden 9 cm, 37 cm, 83 cm und 146 cm. Stelle die Abweichung (Modell minus Messung) für jede Zeit dar.',
    categories: ['t = 1 s', 't = 2 s', 't = 3 s', 't = 4 s'],
    data: [1, 3, 7, 14],
    yMax: 15,
    step: 1,
    yLabel: 'Abweichung in cm',
    solution: '1 cm, 3 cm, 7 cm und 14 cm',
    why: 'Die Abweichungen betragen 10 − 9 = 1 cm, 40 − 37 = 3 cm, 90 − 83 = 7 cm und 160 − 146 = 14 cm. Sie wachsen mit der Zeit überproportional: Je länger der Wagen rollt, desto mehr summiert sich der Einfluss der im Modell vernachlässigten Reibung.',
    fw: 'Zum Vergleich von Modell und Messung bildet man die Differenz zwischen beiden Werten. Wächst die Abweichung systematisch an, fehlt dem Modell vermutlich ein physikalischer Effekt.',
  }),
  val({
    key: 'm-kaffee-euler',
    q: 'Ein Becher Kaffee (80 °C) steht in einem Raum mit der Temperatur 20 °C. Modell: In jedem Zeitschritt Δt = 1,0 min sinkt die Temperatur um k · (T − T_Raum) · Δt mit k = 0,050 je Minute. Berechne die Temperatur nach zwei Zeitschritten. Gib sie in °C an (auf 0,1 °C genau).',
    value: 74.15,
    unit: '°C',
    eps: 0.1,
    why: 'Schritt 1: ΔT = 0,050 · (80 − 20) · 1,0 = 3,0 K, also T₁ = 77,0 °C. Schritt 2: ΔT = 0,050 · (77,0 − 20) · 1,0 = 2,85 K, also T₂ = 74,15 °C. Weil der Temperaturunterschied kleiner wird, nimmt die Abkühlung je Schritt ab.',
    fw: 'Beim schrittweisen Verfahren wird die Änderung in jedem Schritt aus dem aktuellen Zustand berechnet. Das Ergebnis eines Schrittes ist der Ausgangswert für den nächsten.',
  }),
  meter({
    key: 'm-thermometer-kaffee',
    q: 'Zum Test des Abkühlungsmodells wird die Temperatur des Kaffees nach 3 min am Thermometer abgelesen. Lies den Messwert ab.',
    instrument: 'thermometer',
    mode: 'read',
    min: 40,
    max: 100,
    majorStep: 10,
    minorStep: 1,
    unit: '°C',
    value: 71.5,
    range: 'Messbereich 40 … 100 °C',
    solution: '71,5 °C',
    why: 'Zwischen zwei Zahlenmarken (Abstand 10 K) liegen zehn Abschnitte, ein Abschnitt steht also für 1 K. Die Säule endet anderthalb Abschnitte hinter der 70: 71,5 °C. Das schrittweise Modell mit k = 0,050 je Minute liefert nach drei Minuten 71,4 °C; die Abweichung beträgt nur 0,1 K.',
    fw: 'Beim Ablesen eines Thermometers bestimmt man zuerst, wofür ein Abschnitt der Skala steht, und schätzt innerhalb eines Abschnitts auf die Hälfte. Ein Modell prüft man, indem man seine Vorhersage mit solchen Messwerten vergleicht.',
  }),
  srt({
    key: 'm-sort-zyklus',
    q: 'Ordne die Schritte beim Entwickeln und Prüfen eines physikalischen Modells in sinnvoller Reihenfolge.',
    inOrder: [
      'Fragestellung klären und das System vereinfachen (Annahmen festlegen)',
      'Gleichungen oder eine Rechenvorschrift aufstellen',
      'Vorhersagen berechnen oder simulieren',
      'Vorhersagen mit Messwerten vergleichen',
      'Modell verbessern oder seine Gültigkeitsgrenzen angeben',
    ],
    why: 'Man legt zuerst fest, was modelliert wird und welche Größen vernachlässigt werden. Danach folgen Rechnung und Vergleich mit der Messung. Weichen die Ergebnisse ab, überarbeitet man die Annahmen oder benennt, wo das Modell nicht mehr gilt.',
    fw: 'Modellbildung ist ein Kreislauf aus Annahme, Rechnung, Messung und Überarbeitung. Ein Modell gilt als brauchbar, solange seine Vorhersagen im betrachteten Bereich zu den Messungen passen.',
  }),
  mc({
    key: 'm-dt-halbieren',
    q: 'Ein Bewegungsablauf wird schrittweise berechnet. Der Zeitschritt Δt wird auf die Hälfte verkleinert. Was ist in der Regel die Folge?',
    right: 'Die Näherung wird genauer; die Zahl der Schritte für dieselbe Zeitspanne verdoppelt sich.',
    wrong: [
      'Das Ergebnis ändert sich nicht, weil Δt nur die Darstellung der Tabelle betrifft und nichts berechnet.',
      'Die Näherung wird ungenauer, weil das Modell in kleineren Schritten weniger gut gilt.',
      'Das Ergebnis wird exakt, sobald man Δt nur halb so groß wie vorher gewählt hat.',
    ],
    why: 'In einem kleineren Schritt ändern sich die Größen weniger, sodass die Annahme „unverändert während eines Schrittes“ besser stimmt. Ganz exakt wird das Verfahren dadurch nicht, aber der Verfahrensfehler sinkt; der Rechenaufwand wächst.',
    fw: 'Beim schrittweisen Verfahren wird jede Größe während eines Zeitschritts als konstant angenommen. Wie gut diese Annahme zutrifft, hängt von der Größe des Zeitschritts ab.',
  }),
  ms({
    key: 'm-ms-abweichung',
    q: 'Die Vorhersage eines Modells weicht von einer Messreihe ab. Welche Ursachen kommen in Betracht?',
    right: [
      'Eine im Modell vernachlässigte Kraft, zum Beispiel Reibung.',
      'Die begrenzte Genauigkeit der Zeitmessung.',
      'Ein zu großer Zeitschritt im Rechenverfahren.',
    ],
    wrong: [
      'Jede Abweichung beweist, dass die zugrunde liegende Gleichung falsch ist.',
      'Zufällige Messfehler verschwinden, wenn man mit mehr Stellen rechnet.',
    ],
    why: 'Abweichungen können vom Modell (vernachlässigte Effekte, grobes Verfahren) oder von der Messung (Unsicherheit) stammen. Eine Abweichung allein widerlegt das Modell nicht, und zufällige Messfehler lassen sich nicht wegrechnen.',
    fw: 'Modell und Messung haben jeweils eigene Fehlerquellen. Um eine Abweichung zu deuten, vergleicht man sie mit der Messunsicherheit und prüft die Annahmen des Modells.',
  }),
  pm({
    key: 'm-pm-datensaetze',
    q: 'Ordne jedem Datensatz das einfachste passende Modell zu.',
    pairs: [
      ['x = 1, 2, 3, 4 und y = 3, 6, 9, 12', 'y ist proportional zu x'],
      ['x = 1, 2, 3, 4 und y = 2, 8, 18, 32', 'y ist proportional zu x²'],
      ['x = 1, 2, 3, 4 und y = 12, 6, 4, 3', 'y ist umgekehrt proportional zu x'],
      ['x = 0, 1, 2, 3 und y = 80, 40, 20, 10', 'y nimmt je Schritt um denselben Faktor ab (exponentiell)'],
    ],
    why: 'Im ersten Datensatz wächst y mit x gleichmäßig. Im zweiten gilt y = 2 · x². Im dritten ist das Produkt x · y konstant 12. Im vierten halbiert sich y bei jedem Schritt von x.',
    fw: 'Zusammenhänge erkennt man an Verhältnissen und Produkten: Bleibt y/x konstant, liegt Proportionalität vor; bleibt x · y konstant, umgekehrte Proportionalität. Gleiche Faktoren je Schritt deuten auf einen exponentiellen Verlauf.',
  }),
  val({
    key: 'm-g-mittelwert',
    q: 'Eine Stahlkugel fällt aus der Ruhe 2,00 m tief. Gemessene Fallzeiten: 0,64 s; 0,66 s; 0,63 s und 0,65 s. Bilde den Mittelwert der Zeiten und berechne daraus mit dem Modell s = ½ · g · t² die Fallbeschleunigung. Gib sie in m/s² an.',
    value: 9.62,
    unit: 'm/s²',
    eps: 0.1,
    why: 'Der Mittelwert ist t̄ = (0,64 + 0,66 + 0,63 + 0,65) s / 4 = 0,645 s. Aus s = ½ · g · t² folgt g = 2 · s / t̄² = 2 · 2,00 m / (0,645 s)² ≈ 9,62 m/s². Der Wert liegt etwa 2 % unter dem Tabellenwert 9,81 m/s².',
    fw: 'Mehrere Messungen derselben Größe fasst man durch den Mittelwert zusammen. Das Modell der gleichmäßig beschleunigten Bewegung aus der Ruhe liefert dann die gesuchte Größe nach Umstellen der Formel.',
  }),
  mc({
    key: 'm-hooke-grenze',
    q: 'Bei einer Schraubenfeder ist die Verlängerung bis zu einer Kraft von 3 N proportional zur Kraft (Modell F = D · s). Bei größeren Kräften wächst die Verlängerung schneller, als das Modell vorhersagt. Was folgt daraus?',
    right: 'Das Modell gilt nur in einem begrenzten Bereich; darüber hinaus sind seine Vorhersagen falsch.',
    wrong: [
      'Das Modell ist grundsätzlich falsch und muss daher vollständig verworfen werden.',
      'Das Modell gilt weiter, die Abweichungen sind reine Messfehler der Kraftmessung bei großen Kräften.',
      'Für größere Kräfte muss man nur D vergrößern, dann stimmt das Modell wieder.',
    ],
    why: 'Jedes Modell hat einen Gültigkeitsbereich. Das Federgesetz beschreibt die Feder bis zur Elastizitätsgrenze sehr gut. Danach verformt sie sich anders, und die Messwerte weichen systematisch ab.',
    fw: 'Ein Modell, das in einem Bereich gut funktioniert, kann außerhalb davon versagen. Deshalb gibt man zu einem Modell immer auch an, wofür es gelten soll.',
  }),
  val({
    key: 'm-fallschirm-vinf',
    q: 'Ein Fallschirmspringer (m = 80 kg) fällt in Rückenlage. Modell für den Luftwiderstand: F = ½ · ρ · c_w · A · v² mit ρ = 1,2 kg/m³ und c_w · A = 0,50 m². Bei der Endgeschwindigkeit ist der Luftwiderstand so groß wie die Gewichtskraft (g = 9,81 m/s²). Berechne diese Geschwindigkeit. Gib sie in m/s an.',
    value: 51.1,
    unit: 'm/s',
    eps: 0.8,
    why: 'Aus m · g = ½ · ρ · c_w · A · v² folgt v = √(2 · m · g / (ρ · c_w · A)) = √(2 · 80 kg · 9,81 m/s² / (1,2 kg/m³ · 0,50 m²)) = √2616 m²/s² ≈ 51,1 m/s, das sind rund 184 km/h.',
    fw: 'Bei der Endgeschwindigkeit ist die Summe der Kräfte null, die Geschwindigkeit bleibt konstant. Für die Gewichtskraft gilt F_G = m · g, für den Luftwiderstand das angegebene Modell.',
  }),
  mc({
    key: 'm-wann-schrittweise',
    q: 'Wann ist ein schrittweises Rechenverfahren besonders nützlich?',
    right: 'Wenn sich die Kraft während der Bewegung ändert und keine einfache Gesamtformel bekannt ist.',
    wrong: [
      'Wenn die Beschleunigung konstant ist, denn nur dann liefert das Verfahren überhaupt Ergebnisse.',
      'Wenn man Messwerte erzeugen will, die keine Messunsicherheit mehr enthalten, sondern exakt sind.',
      'Wenn die Bewegung gleichförmig verläuft und keinerlei Kräfte auf den Körper wirken.',
    ],
    why: 'Bei konstanter Beschleunigung genügen die bekannten Bewegungsgesetze. Ändert sich die Kraft mit Ort oder Geschwindigkeit, etwa durch Luftwiderstand, hilft das Verfahren, die Bewegung in kleinen Schritten mit je konstant angenommener Kraft zu berechnen.',
    fw: 'Das schrittweise Verfahren ersetzt eine schwierige Gesamtrechnung durch viele einfache Rechnungen. Es liefert Näherungen, keine Messwerte.',
  }),
  mc({
    key: 'm-systematisch',
    q: 'Alle gemessenen Fallzeiten liegen um etwa 3 % über dem Wert des Modells, untereinander streuen sie kaum. Welche Deutung ist am naheliegendsten?',
    right: 'Ein systematischer Fehler oder ein fehlender Effekt, etwa Luftwiderstand oder Auslöseverzögerung.',
    wrong: [
      'Zufällige Streuung, die sich durch Mitteln über mehr Messungen sicher herausmittelt.',
      'Das Modell stimmt exakt, und nur die verwendete Einheit der Zeit ist falsch angegeben.',
      'Die Messreihe ist wertlos und muss deshalb vollständig verworfen werden.',
    ],
    why: 'Eine gleichgerichtete Abweichung bei kleiner Streuung spricht für einen systematischen Effekt. Zufällige Fehler streuen um den wahren Wert und mitteln sich bei vielen Messungen heraus.',
    fw: 'Systematische Fehler verschieben alle Messwerte in dieselbe Richtung, zufällige Fehler streuen. Mehrfachmessungen verringern nur den Einfluss zufälliger Fehler.',
  }),
  srt({
    key: 'm-sort-euler',
    q: 'Ordne die Rechenschritte innerhalb eines Zeitschritts des schrittweisen Verfahrens für eine Bewegung unter Krafteinwirkung.',
    inOrder: [
      'Aus den aktuellen Kräften die Beschleunigung a berechnen',
      'Die neue Geschwindigkeit v_neu = v_alt + a · Δt berechnen',
      'Den neuen Ort s_neu = s_alt + v_neu · Δt berechnen',
      'Die Zeit um Δt erhöhen und t, v und s in die Tabelle eintragen',
      'Mit diesen Werten den nächsten Zeitschritt beginnen',
    ],
    why: 'Die Beschleunigung hängt vom aktuellen Zustand ab und muss deshalb zuerst berechnet werden. Mit ihr ergibt sich die neue Geschwindigkeit, mit dieser (hier in der Variante, die die schon aktualisierte Geschwindigkeit nutzt) der neue Ort. Zuletzt werden Zeit und Tabelle fortgeschrieben.',
    fw: 'Jeder Zeitschritt baut auf den Ergebnissen des vorigen auf. Es gibt Varianten des Verfahrens; hier wird für den Ort die bereits aktualisierte Geschwindigkeit verwendet.',
  }),
)

/**
 * Szenario-Gruppen: Aufgaben derselben Gruppe teilen eine Content-Identität (contentIds), damit
 * höchstens eine davon in einer Runde vorkommt (Regel 0c, uniqueRound.taskContentIds). Die
 * dedupeKeys bleiben verschieden. Jedes Thema behält danach mindestens 12 unabhängige Identitäten.
 */
const SCENARIO_GROUPS: Record<string, string> = {
  // e
  [K + 'e-masse-aus-thomson']: 'j11gkn-lbw-szenario-thomson',
  [K + 'e-thomson-folgerung']: 'j11gkn-lbw-szenario-thomson',
  [K + 'e-spezifische-ladung-fadenstrahl']: 'j11gkn-lbw-szenario-fadenstrahl-messung',
  [K + 'e-ce-fehlerquellen']: 'j11gkn-lbw-szenario-fadenstrahl-messung',
  [K + 'e-ms-fadenstrahlrohr']: 'j11gkn-lbw-szenario-fadenstrahl-aufbau',
  [K + 'e-kupfer-masse']: 'j11gkn-lbw-szenario-elektrolyse-masse',
  [K + 'e-alu-zeit']: 'j11gkn-lbw-szenario-elektrolyse-masse',
  [K + 'e-ionenladung-z']: 'j11gkn-lbw-szenario-ionenzahl',
  [K + 'e-balken-atome']: 'j11gkn-lbw-szenario-ionenzahl',
  // sicherheit
  [K + 's-strahlung-abstand']: 'j11gkn-lbw-szenario-dosis-abstand',
  [K + 's-balken-abstandsgesetz']: 'j11gkn-lbw-szenario-dosis-abstand',
  [K + 's-abstandsgesetz-grund']: 'j11gkn-lbw-szenario-dosis-abstand',
  [K + 's-ms-laser']: 'j11gkn-lbw-szenario-laser',
  [K + 's-laser-netzhaut']: 'j11gkn-lbw-szenario-laser',
  // filter
  [K + 'f-radio-kapazitaet']: 'j11gkn-lbw-szenario-radio',
  [K + 'f-radio-kondensator']: 'j11gkn-lbw-szenario-radio',
  [K + 'f-ms-radio']: 'j11gkn-lbw-szenario-radio',
  // halbleiter
  [K + 'h-grenzwellenlaenge-si']: 'j11gkn-lbw-szenario-si-photonen',
  [K + 'h-ms-photonen-si']: 'j11gkn-lbw-szenario-si-photonen',
  [K + 'h-led-bandluecke']: 'j11gkn-lbw-szenario-led-farbe',
  [K + 'h-led-farbe']: 'j11gkn-lbw-szenario-led-farbe',
  [K + 'h-ntc-warum']: 'j11gkn-lbw-szenario-temperatur',
  [K + 'h-pm-metall-halbleiter']: 'j11gkn-lbw-szenario-temperatur',
  // messen-modell
  [K + 'm-euler-fall']: 'j11gkn-lbw-szenario-luftwiderstand',
  [K + 'm-fallschirm-vinf']: 'j11gkn-lbw-szenario-luftwiderstand',
  [K + 'm-click-rampe']: 'j11gkn-lbw-szenario-rampe',
  [K + 'm-bar-rampe']: 'j11gkn-lbw-szenario-rampe',
  [K + 'm-kaffee-euler']: 'j11gkn-lbw-szenario-kaffee',
  [K + 'm-thermometer-kaffee']: 'j11gkn-lbw-szenario-kaffee',
}

const withScenarioGroups =
  (gen: Topic['generate']): Topic['generate'] =>
  (rng) => {
    const task = gen(rng)
    const group = task.dedupeKey ? SCENARIO_GROUPS[task.dedupeKey] : undefined
    return group ? { ...task, contentIds: [...(task.contentIds ?? []), group] } : task
  }

export const PHYSIK_J11GK_LBW_NEU_GENERATORS: Record<string, Topic['generate']> = {
  'ph-j11gk-lbw-e': withScenarioGroups(elementarladung),
  'ph-j11gk-lbw-sicherheit': withScenarioGroups(sicherheit),
  'ph-j11gk-lbw-filter': withScenarioGroups(filter),
  'ph-j11gk-lbw-halbleiter': withScenarioGroups(halbleiter),
  'ph-j11gk-lbw-messen-modell': withScenarioGroups(messenModell),
}

