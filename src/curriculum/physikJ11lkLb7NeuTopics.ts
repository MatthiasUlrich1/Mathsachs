/**
 * Physik Gymnasium Sachsen, JGS 11 Leistungskurs, Lernbereich 7: Elektrisches Feld.
 * Neu-Aufgabenbanken für bisher leere Themen (händisch formuliert; neu: true / released: false,
 * nur für Prüfer und Entwickler sichtbar).
 *
 * Diese Datei liefert Generatoren für alle IDs in PHYSIK_J11LK_LB7_NEU_TOPIC_IDS:
 *
 *   - ph-j11lk-lb7-ladung       Ladung und Feld
 *   - ph-j11lk-lb7-feldstaerke  Feldstärke E = F/q
 *   - ph-j11lk-lb7-linien       Feldlinien
 *   - ph-j11lk-lb7-potential    Potential und Spannung
 *   - ph-j11lk-lb7-platten      Homogenes Feld am Plattenkondensator
 *
 * Handgeschriebenes Geschwister (physik11lk.ts, laut Gliederung im selben Lernbereich):
 * ph-j11lk-lb7-efeld (Elektrisches Feld). Dessen Szenarien (F = q·E und E = F/q mit ganzzahligen
 * Werten in C, N und N/C, die Konvention „Feldlinien von Plus nach Minus“) kommen hier nicht vor.
 *
 * Abgrenzung (nur gelesen, nichts geändert):
 * - Grundkurs-Gegenstück: physikJ11gkLb4NeuTopics.ts (ph-j11gk-lb4-kraft „F = q·E“, -ev, -lorentz,
 *   -bahn, -millikan, -ablenkung, -anwendung) und physikJ11gkLb3NeuTopics.ts (Kondensator: C = Q/U,
 *   Laden/Entladen, Reihen-/Parallelschaltung, Dielektrikum, Spule). Das GK-Thema
 *   ph-j11gk-lb4-efeld ist handgeschrieben (physik11gk.ts). Hier keine gleichen Szenarien, Zahlen
 *   oder Fragestämme; Leistungskurs: Coulomb-Gesetz mit ε₀, Feldstärke als Vektor und Superposition
 *   in Komponenten, Potential φ der Punktladung, Potentialgefälle, Kapazität/Energiedichte mit ε₀,
 *   Abstandsänderung mit und ohne Quelle (Energiebilanz). Der GK-Kondensator rechnet mit quadratischen
 *   Platten (20 cm, 1 mm) und Elektrolytkondensatoren; hier gibt es Kreisplatten (Radius 6,0 cm) und
 *   Platten mit 100 cm². Das GK-Thema „kraft“ (E = U/d mit 600 V/4,0 cm, 200 V/4 cm, Voltmeter 340 V)
 *   bleibt unberührt.
 * - Innerhalb der Oberstufe: physikJ11lkLb9NeuTopics.ts (Teilchen im E-Feld) behandelt Bahnen
 *   geladener Teilchen, nicht hier. Ebenso keine Kondensatorschaltungen, keine Auf-/Entladekurven.
 * - Sek I: physikK7Lb2NeuTopics.ts, physikK8Lb3NeuTopics.ts, physikK9Lb1NeuTopics.ts
 *   (Spannung, Bauelemente, Elektronik; kein Feldbegriff).
 *
 * Konventionen:
 * - Konstanten stehen in jeder Rechenaufgabe: ε₀ = 8,85·10⁻¹² As/(Vm), e = 1,602·10⁻¹⁹ C
 *   (1/(4π·ε₀) ≈ 8,99·10⁹ Nm²/C²). Eingaben ohne Exponenten: Einheitenvorsätze (nN, µN, mN, kV/m,
 *   nC, µC, pF, µJ, MeV). Toleranz etwa 1,5 % des Sollwerts (gerundete Konstanten).
 * - Feldstärke und Kraft sind Vektoren: Komponentenaufgaben liegen auf ganzzahligem Gitter,
 *   „1 Kästchen entspricht …“ steht in der Aufgabe; das Gitter beschriftet die Achsen nur mit x/y,
 *   Größen und Einheiten stehen deshalb in der Frage.
 * - Richtungskonvention: Feldrichtung = Richtung der Kraft auf eine positive Probeladung. Potential
 *   im Unendlichen null (Punktladung); beim Plattenkondensator gilt die linke Platte als φ = 0.
 * - Niveau-Grenzfälle (im Bericht genannt): Energiedichte w = ½ε₀E² und Kraft zwischen den Platten
 *   über ΔW/Δd (Ableitung als Steigung); Potentialenergie zweier Protonen im Kernabstand.
 *
 * Regeln (docs/PHYSIK-GYM-AUSBAU-PLAN.md, physik-agent-regeln, physik-content-auftrag-p6.md):
 * - Alles bleibt neu: true / released: false; freigegebene Generatoren werden nicht angefasst.
 *   HAND_WRITTEN gewinnt bei Überschneidung.
 * - Mindestens 12 unabhängige Identitäten je Thema (SCENARIO_GROUPS), eigener dedupeKey je Aufgabe
 *   (Präfix ph:j11lkn:), Einfachauswahl höchstens 35 %, Rechnen höchstens 50 %.
 * - Das vor dem Prüfen sichtbare Fachwissen nennt nie die konkrete Antwort.
 * Prüfen: npx vitest run physikNeuQuality -t "J11LK LB7:"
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

export const PHYSIK_J11LK_LB7_NEU_TOPIC_IDS: readonly string[] = [
  'ph-j11lk-lb7-ladung',
  'ph-j11lk-lb7-feldstaerke',
  'ph-j11lk-lb7-linien',
  'ph-j11lk-lb7-potential',
  'ph-j11lk-lb7-platten',
]

// ─── lokale Helfer (nur in dieser Datei) ──────────────────────────────────────

/** dedupeKey-Präfix dieser Datei (Oberstufe, Leistungskurs 11, Lernbereich 7, Neu-Bank). */
const K = 'ph:j11lkn:lb7-'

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

/** Strecke, Gerade oder Kreis zeichnen (coordinateDrawTask). */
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

// ─── ph-j11lk-lb7-ladung: Ladung, Coulomb-Gesetz, Superposition in Komponenten ──

const ladung: Topic['generate'] = mixedVariants(
  val({
    key: 'ladung-kugeln',
    q: 'Zwei kleine Metallkugeln tragen die Ladungen +6,0 nC und −4,0 nC (1 nC = 10⁻⁹ C). Ihre Mittelpunkte sind 3,0 cm voneinander entfernt. Wie groß ist der Betrag der Coulomb-Kraft zwischen den Kugeln? Gib das Ergebnis in mN an (ε₀ = 8,85·10⁻¹² As/(Vm)).',
    value: 0.24,
    unit: 'mN',
    eps: 0.004,
    why: 'F = |Q₁·Q₂| / (4π·ε₀·r²) = 6,0·10⁻⁹ C · 4,0·10⁻⁹ C / (4π · 8,85·10⁻¹² As/(Vm) · (0,030 m)²) ≈ 2,4·10⁻⁴ N = 0,24 mN. Die Ladungen haben verschiedene Vorzeichen, die Kraft ist also anziehend.',
    fw: 'Zwischen zwei punktförmigen Ladungen Q₁ und Q₂ im Abstand r wirkt die Coulomb-Kraft mit dem Betrag F = |Q₁·Q₂| / (4π·ε₀·r²). Kleine Kugeln behandelt man als Punktladungen, r ist dann der Abstand der Mittelpunkte.',
  }),
  val({
    key: 'ladung-q-aus-f',
    q: 'Zwei gleich große, gleichnamige Ladungen stoßen sich im Abstand 12 cm mit der Kraft 0,50 N ab. Wie groß ist jede der beiden Ladungen? Gib das Ergebnis in µC an (1 µC = 10⁻⁶ C; ε₀ = 8,85·10⁻¹² As/(Vm)).',
    value: 0.895,
    unit: 'µC',
    eps: 0.013,
    why: 'Aus F = Q² / (4π·ε₀·r²) folgt Q = r · √(4π·ε₀·F) = 0,12 m · √(4π · 8,85·10⁻¹² As/(Vm) · 0,50 N) ≈ 8,95·10⁻⁷ C = 0,895 µC.',
    fw: 'Bei gleich großen Ladungen Q vereinfacht sich das Coulomb-Gesetz zu F = Q² / (4π·ε₀·r²). Man löst die Gleichung nach Q auf, indem man mit 4π·ε₀·r² multipliziert und die Wurzel zieht.',
  }),
  val({
    key: 'ladung-wasserstoff-f',
    q: 'Im einfachsten Bild des Wasserstoffatoms ist das Elektron etwa 53 pm vom Proton entfernt (1 pm = 10⁻¹² m). Wie groß ist der Betrag der Coulomb-Kraft zwischen den beiden? Gib das Ergebnis in nN an (1 nN = 10⁻⁹ N; e = 1,602·10⁻¹⁹ C, ε₀ = 8,85·10⁻¹² As/(Vm)).',
    value: 82.2,
    unit: 'nN',
    eps: 1.3,
    why: 'F = e² / (4π·ε₀·r²) = (1,602·10⁻¹⁹ C)² / (4π · 8,85·10⁻¹² As/(Vm) · (53·10⁻¹² m)²) ≈ 8,2·10⁻⁸ N = 82 nN. Die Kraft ist anziehend.',
    fw: 'Proton und Elektron tragen Ladungen vom Betrag der Elementarladung e. Damit gilt für ihre Anziehung F = e² / (4π·ε₀·r²), und es kommt auf den Abstand zwischen den beiden an.',
  }),
  mc({
    key: 'ladung-wasserstoff-grav',
    q: 'Elektron und Proton im Wasserstoffatom ziehen sich sowohl durch die Coulomb-Kraft als auch durch die Gravitation an. Wie verhalten sich die Beträge der beiden Kräfte zueinander (Massen: 9,11·10⁻³¹ kg und 1,673·10⁻²⁷ kg, G = 6,674·10⁻¹¹ N·m²/kg²)?',
    right: 'Die Coulomb-Kraft ist etwa 10³⁹-mal so groß wie die Gravitationskraft.',
    wrong: [
      'Beide Kräfte sind etwa gleich groß, denn beide nehmen mit 1/r² ab.',
      'Die Gravitationskraft ist etwa 10³⁹-mal so groß, denn die Massen überwiegen.',
      'Die Coulomb-Kraft ist nur etwa 1000-mal so groß wie die Gravitationskraft.',
    ],
    why: 'Das Verhältnis F_C / F_G = e² / (4π·ε₀ · G · m_e · m_p) ist vom Abstand unabhängig und beträgt etwa 2,3·10³⁹. Deshalb spielt die Gravitation in Atomen und Molekülen keine Rolle, obwohl beide Kräfte mit 1/r² abnehmen.',
    fw: 'Die Gravitationskraft zwischen zwei Massen ist F = G·m₁·m₂/r², die Coulomb-Kraft zwischen zwei Ladungen F = Q₁·Q₂/(4π·ε₀·r²). Beide haben dieselbe Abstandsabhängigkeit, das Verhältnis hängt deshalb nur von den Teilchenkonstanten ab.',
  }),
  ce({
    key: 'ladung-ce-faktoren',
    q: 'Zwei kleine geladene Körper ziehen sich mit der Kraft F an. Ordne jeder Änderung die neue Kraft zu (alle anderen Größen bleiben gleich).',
    pairs: [
      ['Die Ladung Q₁ wird verdreifacht.', 'Die Kraft wird dreimal so groß.'],
      ['Der Abstand wird halbiert.', 'Die Kraft wird viermal so groß.'],
      ['Der Abstand wird verdreifacht.', 'Die Kraft sinkt auf ein Neuntel.'],
      ['Q₁ wird halbiert und Q₂ verdoppelt.', 'Die Kraft bleibt unverändert.'],
    ],
    why: 'F ist proportional zu Q₁·Q₂ und umgekehrt proportional zu r². Dreifaches Q₁ ergibt den Faktor 3, halber Abstand den Faktor 2² = 4, dreifacher Abstand den Faktor 1/3² = 1/9. Bei halbem Q₁ und doppeltem Q₂ ist das Produkt Q₁·Q₂ unverändert.',
    fw: 'Die Coulomb-Kraft ist proportional zum Produkt der beiden Ladungen und umgekehrt proportional zum Quadrat des Abstands. Ändern sich mehrere Größen gleichzeitig, multipliziert man die Einzelfaktoren.',
    leftTitle: 'Änderung',
    rightTitle: 'Neue Kraft',
  }),
  mc({
    key: 'ladung-wechselwirkung',
    q: 'Eine kleine Kugel trägt +8 nC, eine zweite kleine Kugel −2 nC. Was gilt für die Beträge der Kräfte, die die beiden Kugeln aufeinander ausüben?',
    right: 'Beide Kräfte sind gleich groß und einander entgegengerichtet.',
    wrong: [
      'Die Kugel mit der größeren Ladung erfährt die vierfache Kraft.',
      'Die Kugel mit der kleineren Ladung erfährt die größere Kraft.',
      'Die Kräfte sind gleich groß und zeigen beide in dieselbe Richtung.',
    ],
    why: 'Im Betrag F = |Q₁·Q₂| / (4π·ε₀·r²) kommen beide Ladungen symmetrisch vor. Nach dem dritten newtonschen Gesetz sind die beiden Kräfte außerdem entgegengesetzt gerichtet: Hier ziehen sich die Kugeln an.',
    fw: 'Das Coulomb-Gesetz F = |Q₁·Q₂| / (4π·ε₀·r²) beschreibt die Wechselwirkung zweier Punktladungen. Auch für Kräfte zwischen elektrisch geladenen Körpern gelten die newtonschen Gesetze.',
  }),
  mc({
    key: 'ladung-kontakt',
    q: 'Eine Metallkugel trägt +6 nC. Sie wird kurz mit einer völlig gleichen Metallkugel berührt, die −2 nC trägt, und danach wieder getrennt. Welche Ladung trägt jede der beiden Kugeln danach?',
    right: 'Je +2 nC, denn die Gesamtladung +4 nC teilt sich gleichmäßig auf.',
    wrong: [
      'Je +3 nC, denn die erste Kugel gibt die Hälfte ihrer Ladung ab.',
      'Je 0 nC, denn positive und negative Ladung heben sich auf.',
      'Eine Kugel +4 nC, die andere 0 nC, denn die Differenz bleibt.',
    ],
    why: 'Die Ladung bleibt insgesamt erhalten: +6 nC + (−2 nC) = +4 nC. Weil die Kugeln gleich sind, verteilt sich die Gesamtladung beim Berühren zu gleichen Teilen, jede trägt danach +2 nC.',
    fw: 'Ladung kann weder erzeugt noch vernichtet werden (Ladungserhaltung). Zwei sich berührende Metallkugeln bilden einen gemeinsamen Leiter, in dem sich Ladungsträger frei bewegen können.',
  }),
  ms({
    key: 'ladung-ms-coulomb',
    q: 'Welche Aussagen zum Coulomb-Gesetz für zwei kleine geladene Kugeln sind richtig?',
    right: [
      'Die Kraft wirkt entlang der Verbindungslinie der beiden Kugelmittelpunkte.',
      'Gleichnamige Ladungen stoßen sich ab, ungleichnamige ziehen sich an.',
      'Verdoppelt man den Abstand, sinkt der Betrag der Kraft auf ein Viertel.',
    ],
    wrong: [
      'Die Kraft nimmt linear mit dem Abstand ab.',
      'Die Kraft hängt nur vom Betrag der größeren der beiden Ladungen ab.',
      'Taucht man beide Kugeln in Wasser, wird die Kraft größer.',
    ],
    why: 'Die Coulomb-Kraft ist eine Zentralkraft entlang der Verbindungslinie, ihr Betrag fällt mit 1/r² und ist proportional zum Produkt beider Ladungen. In einem Medium wie Wasser schwächt die Polarisation des Mediums die Kraft ab, sie wird also kleiner.',
    fw: 'Das Coulomb-Gesetz beschreibt die Kraft zwischen ruhenden Punktladungen mit F = |Q₁·Q₂| / (4π·ε₀·r²). Die Formel legt fest, wie der Betrag von den Ladungen und vom Abstand abhängt.',
  }),
  click({
    key: 'ladung-click-spitze',
    q: 'Eine positive Probeladung q sitzt im Punkt P (0 | 0). Im Punkt A (3 | 0) liegt eine negative Ladung, die auf q die Kraft F₁ vom Betrag 3 mN ausübt. Im Punkt B (0 | −4) liegt eine positive Ladung, die auf q die Kraft F₂ vom Betrag 4 mN ausübt. Tippe die Spitze des Pfeils der Gesamtkraft an, der in P beginnt (1 Kästchen entspricht 1 mN).',
    points: [{ x: 3, y: 4 }],
    xRange: [-2, 6],
    yRange: [-6, 6],
    markers: [
      { x: 0, y: 0, label: 'P (q+)' },
      { x: 3, y: 0, label: 'A (−)' },
      { x: 0, y: -4, label: 'B (+)' },
    ],
    solution: 'Spitze bei (3 | 4)',
    why: 'Die negative Ladung A zieht q an, F₁ zeigt von P nach A und hat die Komponenten (3 | 0). Die positive Ladung B stößt q ab, F₂ zeigt von B weg, also von P aus nach oben: (0 | 4). Die Gesamtkraft ist die Summe der Komponenten: (3 | 4), ihr Betrag ist 5 mN.',
    fw: 'Wirken mehrere Ladungen auf eine Probeladung, addieren sich die Einzelkräfte vektoriell (Superposition), am einfachsten komponentenweise. Anziehung zeigt zur anderen Ladung hin, Abstoßung von ihr weg.',
    instruction: 'Tippe die Pfeilspitze der Gesamtkraft im Koordinatensystem an:',
  }),
  val({
    key: 'ladung-superposition-betrag',
    q: 'Auf eine Probeladung q = +3,0 nC im Ursprung wirken zwei Ladungen: Q₁ = −6,0 nC liegt 5,0 cm rechts davon auf der x-Achse, Q₂ = +8,0 nC liegt 6,0 cm darüber auf der y-Achse. Berechne beide Einzelkräfte und daraus den Betrag der Gesamtkraft auf q. Gib ihn in µN an (1 µN = 10⁻⁶ N; ε₀ = 8,85·10⁻¹² As/(Vm)).',
    value: 88.2,
    unit: 'µN',
    eps: 1.3,
    why: 'F₁ = q·|Q₁| / (4π·ε₀·r₁²) ≈ 64,7 µN; Q₁ ist negativ, die Kraft zieht q nach rechts, also F₁ = (64,7 | 0) µN. F₂ ≈ 59,9 µN; Q₂ ist positiv und stößt q nach unten ab: F₂ = (0 | −59,9) µN. Die Komponenten stehen senkrecht aufeinander, daher F = √(64,7² + 59,9²) µN ≈ 88,2 µN.',
    fw: 'Die Gesamtkraft ist die vektorielle Summe der Einzelkräfte. Stehen die beiden Teilkräfte senkrecht aufeinander, ergibt sich ihr Betrag mit dem Satz des Pythagoras aus den Komponenten.',
  }),
  val({
    key: 'ladung-gleichgewicht',
    q: 'Zwei positive Punktladungen, +4,0 nC und +1,0 nC, liegen 9,0 cm voneinander entfernt. Auf der Verbindungslinie liegt ein Punkt, in dem sich die Kräfte beider Ladungen auf eine kleine positive Probeladung aufheben. Wie weit ist dieser Punkt von der größeren Ladung entfernt? Gib das Ergebnis in cm an.',
    value: 6,
    unit: 'cm',
    eps: 0.1,
    why: 'Im gesuchten Punkt müssen die Beträge der Kräfte gleich sein: 4,0 / x² = 1,0 / (9,0 − x)². Wurzelziehen liefert 2/x = 1/(9,0 − x), also 18 − 2x = x und x = 6,0 cm. Der Punkt liegt 6,0 cm von der größeren und 3,0 cm von der kleineren Ladung entfernt.',
    fw: 'Zwischen zwei gleichnamigen Ladungen zeigen die beiden Teilkräfte auf eine Probeladung in entgegengesetzte Richtungen. Der Betrag jeder Teilkraft ist F = q·Q / (4π·ε₀·r²) mit dem jeweiligen Abstand r.',
  }),
  pm({
    key: 'ladung-pm-richtung',
    q: 'Eine positive Probeladung q liegt im Ursprung. Ordne jeder Lage einer zweiten Ladung die Richtung der Kraft auf q zu.',
    pairs: [
      ['Negative Ladung rechts von q', 'Die Kraft zeigt nach rechts.'],
      ['Positive Ladung rechts von q', 'Die Kraft zeigt nach links.'],
      ['Positive Ladung oberhalb von q', 'Die Kraft zeigt nach unten.'],
      ['Negative Ladung links unterhalb von q', 'Die Kraft zeigt nach links unten.'],
    ],
    why: 'Eine ungleichnamige Ladung zieht q an, die Kraft zeigt zu ihr hin; eine gleichnamige stößt q ab, die Kraft zeigt von ihr weg. Die Richtung ergibt sich aus dem Vorzeichen und der Lage der zweiten Ladung.',
    fw: 'Die Kraft zwischen zwei Punktladungen hängt von den Vorzeichen der Ladungen ab. Zusammen mit der Lage der Ladungen legt sie die Richtung der Kraft fest.',
  }),
  nl({
    key: 'ladung-nl-kraft',
    q: 'Zwei kleine Kugeln tragen beide die Ladung +1,0 nC. Sie werden in vier verschiedenen Abständen voneinander gehalten. Welchen Betrag hat die Coulomb-Kraft jeweils (in µN)? Hinweis: ε₀ = 8,85·10⁻¹² As/(Vm), 1 nC = 10⁻⁹ C.',
    min: 0,
    max: 100,
    step: 10,
    labelEvery: 2,
    snap: 2.5,
    items: [
      { id: 'a', label: '1 cm', value: 90 },
      { id: 'b', label: '2 cm', value: 22.5 },
      { id: 'c', label: '3 cm', value: 10 },
      { id: 'd', label: '6 cm', value: 2.5 },
    ],
    solution: '1 cm: 90 µN, 2 cm: 22,5 µN, 3 cm: 10 µN, 6 cm: 2,5 µN',
    why: 'Bei 1,0 cm ist F = Q² / (4π·ε₀·r²) ≈ 8,99·10⁹ Nm²/C² · (1,0·10⁻⁹ C)² / (0,010 m)² ≈ 9,0·10⁻⁵ N = 90 µN. Weil F mit 1/r² abnimmt, ergeben sich bei doppeltem Abstand 22,5 µN, bei dreifachem 10 µN und bei sechsfachem 2,5 µN.',
    fw: 'Die Coulomb-Kraft zwischen zwei Punktladungen nimmt mit dem Quadrat des Abstands ab. Hat man die Kraft bei einem Abstand bestimmt, lassen sich die übrigen Werte mit dem Faktor (r₁/r₂)² gewinnen.',
    instruction: 'Ziehe jede Abstandsmarke an die Stelle der Zahlengeraden, die der Kraft in µN entspricht.',
  }),
  ms({
    key: 'ladung-ms-drei-ladungen',
    q: 'Drei kleine Kugeln liegen im gleichen Abstand d hintereinander auf einer Geraden: links A mit +Q, in der Mitte B mit −Q, rechts C mit +Q. Welche Aussagen sind richtig?',
    right: [
      'Die Kraft von A auf B zeigt nach links, zu A hin.',
      'Die beiden Kräfte, die A und C auf B ausüben, sind gleich groß.',
      'Die Gesamtkraft auf B ist null.',
    ],
    wrong: [
      'Die Gesamtkraft auf B ist doppelt so groß wie die Kraft von A allein.',
      'Die Kraft von C auf B zeigt von C weg, weil C positiv geladen ist.',
      'Auf A wirkt keine Gesamtkraft, weil A außen liegt.',
    ],
    why: 'A und C ziehen B mit gleich großen, entgegengerichteten Kräften an, die sich aufheben. Auf A wirkt dagegen die Anziehung durch B (Betrag k·Q²/d²) und die Abstoßung durch C (Betrag k·Q²/(2d)²): Sie sind verschieden groß, die Gesamtkraft auf A ist nicht null.',
    fw: 'Bei mehreren Ladungen bestimmt man die Gesamtkraft auf eine Ladung, indem man die Einzelkräfte der übrigen Ladungen vektoriell addiert. Dabei zählt für jede Einzelkraft ihr eigener Abstand.',
  }),
  pm({
    key: 'ladung-pm-konstanten',
    q: 'Ordne jeder Größe bzw. Einheit den passenden Wert oder Ausdruck zu.',
    pairs: [
      ['Elementarladung e', '1,602·10⁻¹⁹ C'],
      ['Elektrische Feldkonstante ε₀', '8,85·10⁻¹² As/(Vm)'],
      ['Einheit 1 Coulomb', '1 A·s'],
      ['Faktor 1/(4π·ε₀)', 'etwa 9·10⁹ Nm²/C²'],
    ],
    why: 'Die Elementarladung ist die kleinste frei vorkommende Ladung. Die Feldkonstante ε₀ hat die Einheit As/(Vm) und der Vorfaktor 1/(4π·ε₀) im Coulomb-Gesetz ist etwa 9·10⁹ Nm²/C². Ein Coulomb ist die Ladung, die bei 1 A in 1 s fließt.',
    fw: 'Im Coulomb-Gesetz stehen die Feldkonstante ε₀ und Ladungen in Coulomb. Die Einheiten der Konstanten sind so gewählt, dass die Kraft in Newton herauskommt.',
  }),
)

// ─── ph-j11lk-lb7-feldstaerke: E = F/q, Punktladungsfeld, Vektor, Superposition ──

const feldstaerke: Topic['generate'] = mixedVariants(
  val({
    key: 'feld-q-aus-e',
    q: 'Im Abstand 40 cm von einer kleinen geladenen Kugel misst eine Sonde die Feldstärke 2,5 kV/m. Welche Ladung trägt die Kugel? Gib das Ergebnis in nC an (1 nC = 10⁻⁹ C; ε₀ = 8,85·10⁻¹² As/(Vm)).',
    value: 44.5,
    unit: 'nC',
    eps: 0.7,
    why: 'Aus E = Q / (4π·ε₀·r²) folgt Q = 4π·ε₀·r²·E = 4π · 8,85·10⁻¹² As/(Vm) · (0,40 m)² · 2500 V/m ≈ 4,45·10⁻⁸ C = 44,5 nC.',
    fw: 'Eine Punktladung Q erzeugt im Abstand r die Feldstärke mit dem Betrag E = Q / (4π·ε₀·r²). Der Zusammenhang lässt sich nach der Ladung auflösen, wenn Feldstärke und Abstand bekannt sind.',
  }),
  val({
    key: 'feld-kugel-durchschlag',
    q: 'Die Kugelelektrode eines Bandgenerators hat den Radius 15 cm; ihr Feld außerhalb entspricht dem einer Punktladung im Kugelmittelpunkt. In trockener Luft kommt es zum Funkenüberschlag, wenn die Feldstärke an der Oberfläche etwa 3,0 MV/m erreicht (1 MV/m = 10⁶ V/m). Welche Ladung kann die Kugel höchstens tragen? Gib das Ergebnis in µC an (ε₀ = 8,85·10⁻¹² As/(Vm)).',
    value: 7.51,
    unit: 'µC',
    eps: 0.11,
    why: 'Die Feldstärke an der Oberfläche (r = 0,15 m) ist E = Q / (4π·ε₀·r²). Also Q = 4π·ε₀·r²·E = 4π · 8,85·10⁻¹² As/(Vm) · (0,15 m)² · 3,0·10⁶ V/m ≈ 7,5·10⁻⁶ C = 7,5 µC.',
    fw: 'Das Feld einer gleichmäßig geladenen Kugel ist außerhalb so groß wie das einer Punktladung im Mittelpunkt. An der Oberfläche setzt man deshalb den Kugelradius als Abstand r ein.',
  }),
  ms({
    key: 'feld-ms-mittelsenkrechte',
    q: 'Zwei kleine Kugeln tragen betragsgleiche Ladungen und liegen auf der x-Achse symmetrisch zum Ursprung. Betrachtet wird die Feldstärke in Punkten der y-Achse (Mittelsenkrechte der Verbindungsstrecke, ohne den Ursprung). Welche Aussagen sind richtig?',
    right: [
      'Bei +Q und −Q zeigt die Feldstärke dort überall parallel zur x-Achse, zur negativen Kugel hin.',
      'Bei +Q und +Q zeigt die Feldstärke dort senkrecht zur x-Achse, von der Verbindungslinie weg.',
      'Bei +Q und +Q heben sich die x-Komponenten der beiden Teilfelder dort auf.',
    ],
    wrong: [
      'Bei +Q und −Q ist die Feldstärke dort überall null, weil die Ladungen betragsgleich sind.',
      'Bei +Q und −Q heben sich die x-Komponenten der Teilfelder dort auf.',
      'Bei +Q und +Q zeigt die Feldstärke dort parallel zur x-Achse nach rechts.',
    ],
    why: 'Jeder Punkt der y-Achse ist von beiden Kugeln gleich weit entfernt, die Teilfelder haben also gleiche Beträge. Bei gleichen Ladungen sind die x-Komponenten entgegengesetzt und heben sich auf, die y-Komponenten addieren sich. Bei entgegengesetzten Ladungen heben sich dagegen die y-Komponenten auf, und die x-Komponenten addieren sich.',
    fw: 'Die Felder mehrerer Ladungen addieren sich vektoriell zum Gesamtfeld; man zerlegt dazu jedes Teilfeld in Komponenten. Das Teilfeld einer positiven Ladung zeigt von ihr weg, das einer negativen zu ihr hin.',
  }),
  val({
    key: 'feld-dipol-senkrecht',
    q: 'Zwei kleine Kugeln mit den Ladungen +5,0 nC und −5,0 nC liegen auf der x-Achse bei x = −3,0 cm und x = +3,0 cm. Berechne den Betrag der Feldstärke im Punkt P (0 | 4,0 cm), indem du die Teilfelder in Komponenten zerlegst und addierst. Gib das Ergebnis in kV/m an (ε₀ = 8,85·10⁻¹² As/(Vm)).',
    value: 21.6,
    unit: 'kV/m',
    eps: 0.33,
    why: 'Jede Kugel ist 5,0 cm von P entfernt (3-4-5-Dreieck), jedes Teilfeld hat den Betrag E₁ = Q / (4π·ε₀·r²) ≈ 18,0 kV/m. Die y-Komponenten haben entgegengesetzte Vorzeichen und heben sich auf. Die x-Komponenten zeigen beide nach rechts und betragen je E₁ · 3/5, zusammen 2 · 18,0 · 0,6 kV/m ≈ 21,6 kV/m.',
    fw: 'Bei der Superposition zerlegt man jedes Teilfeld in Komponenten und addiert gleiche Komponenten getrennt. Ihre Anteile ergeben sich aus dem Verhältnis der Seiten im Dreieck zwischen Ladung, Aufpunkt und Achse.',
  }),
  click({
    key: 'feld-click-vektor',
    q: 'Im Punkt P (0 | 0) soll die Feldstärke bestimmt werden. Im Punkt A (0 | 2) sitzt eine positive Ladung, die allein in P die Feldstärke 8 kV/m erzeugen würde. Im Punkt B (4 | 0) sitzt eine negative Ladung vom gleichen Betrag. Tippe die Spitze des Feldstärke-Pfeils an, der in P beginnt (1 Kästchen entspricht 1 kV/m).',
    points: [{ x: 2, y: -8 }],
    xRange: [-2, 6],
    yRange: [-10, 4],
    markers: [
      { x: 0, y: 0, label: 'P' },
      { x: 0, y: 2, label: 'A (+)' },
      { x: 4, y: 0, label: 'B (−)' },
    ],
    solution: 'Spitze bei (2 | −8)',
    why: 'Das Feld der positiven Ladung A zeigt von A weg, also nach unten, und hat den Betrag 8 kV/m: (0 | −8). B liegt doppelt so weit entfernt, sein Feld hat deshalb nur ein Viertel des Betrags, 2 kV/m, und zeigt zur negativen Ladung hin, also nach rechts: (2 | 0). Die Summe ist (2 | −8).',
    fw: 'Das Feld einer Punktladung nimmt mit dem Quadrat des Abstands ab. Die Gesamtfeldstärke ist die Vektorsumme der Teilfelder, die man komponentenweise addiert.',
    instruction: 'Tippe die Pfeilspitze des Gesamtfeldes im Koordinatensystem an:',
  }),
  click({
    key: 'feld-click-er',
    q: 'Im Abstand 1,0 m von einer kleinen geladenen Kugel misst man die Feldstärke 16 N/C. Die Kugel wirkt wie eine Punktladung. Trage die Punkte des E(r)-Diagramms für r = 1 m, 2 m und 4 m ein. Waagerechte Achse x: Abstand r in m, senkrechte Achse y: Feldstärke E in N/C.',
    points: [
      { x: 1, y: 16 },
      { x: 2, y: 4 },
      { x: 4, y: 1 },
    ],
    xRange: [0, 5],
    yRange: [0, 18],
    solution: 'Punkte (1 | 16), (2 | 4) und (4 | 1)',
    why: 'Die Feldstärke einer Punktladung nimmt mit 1/r² ab. Beim doppelten Abstand beträgt sie ein Viertel (4 N/C), beim vierfachen Abstand ein Sechzehntel (1 N/C). Die Punkte liegen deshalb nicht auf einer Geraden, sondern auf einer abfallenden Kurve.',
    fw: 'Im Feld einer Punktladung hängt der Betrag der Feldstärke nur vom Abstand zur Ladung ab. Der Zusammenhang E(r) folgt aus E = Q / (4π·ε₀·r²).',
    instruction: 'Tippe nacheinander die drei gesuchten Punkte im Koordinatensystem an:',
  }),
  ce({
    key: 'feld-ce-faktoren',
    q: 'Eine Punktladung erzeugt an einem Ort die Feldstärke E. Ordne jeder Änderung die neue Feldstärke an diesem Ort zu (alle anderen Größen bleiben gleich).',
    pairs: [
      ['Ladung und Abstand werden beide verdoppelt.', 'Die Feldstärke halbiert sich.'],
      ['Der Abstand wird auf ein Drittel verkleinert.', 'Die Feldstärke wird neunmal so groß.'],
      ['Ladung und Abstand werden beide verdreifacht.', 'Die Feldstärke sinkt auf ein Drittel.'],
      ['Die Ladung wird durch eine gleich große Ladung mit umgekehrtem Vorzeichen ersetzt.', 'Der Betrag bleibt gleich, die Richtung kehrt sich um.'],
    ],
    why: 'E ist proportional zu Q und umgekehrt proportional zu r². Q und r verdoppelt: 2/2² = 1/2. Der Abstand auf ein Drittel: (1/(1/3))² = 9. Q und r verdreifacht: 3/3² = 1/3. Das Vorzeichen der Ladung legt nur die Richtung fest: Positive Ladungen erzeugen ein Feld nach außen, negative nach innen.',
    fw: 'Der Betrag der Feldstärke einer Punktladung wächst proportional zur Ladung und nimmt mit dem Quadrat des Abstands ab. Das Vorzeichen der Ladung bestimmt die Richtung des Feldstärke-Vektors.',
    leftTitle: 'Änderung',
    rightTitle: 'Neue Feldstärke',
  }),
  mc({
    key: 'feld-mc-negative-probe',
    q: 'In einem Punkt eines elektrischen Feldes wirkt auf eine positive Probeladung die Kraft nach rechts. Man setzt dort stattdessen eine negative Probeladung vom gleichen Betrag ein. Was gilt jetzt für die Kraft und den Feldstärke-Vektor an diesem Punkt?',
    right: 'Die Kraft zeigt nach links, der Feldstärke-Vektor zeigt weiter nach rechts.',
    wrong: [
      'Kraft und Feldstärke-Vektor zeigen jetzt beide nach links.',
      'Die Kraft zeigt weiter nach rechts, nur der Feldstärke-Vektor kehrt sich um.',
      'Die Kraft zeigt nach links, der Feldstärke-Vektor ist nun null.',
    ],
    why: 'Der Feldstärke-Vektor ist als Kraft pro positiver Probeladung festgelegt und gehört zum Ort, nicht zur Probeladung. Auf eine negative Ladung wirkt F = q·E in die entgegengesetzte Richtung zu E; das Feld selbst bleibt unverändert.',
    fw: 'Die elektrische Feldstärke wird über E = F/q mithilfe einer positiven Probeladung q definiert. Für die Kraft auf eine beliebige Ladung q im Feld der Stärke E gilt F = q·E.',
  }),
  mc({
    key: 'feld-mc-nullstelle',
    q: 'Zwei kleine Kugeln tragen die Ladungen +Q und −Q mit gleichem Betrag. Wo liegt auf der Geraden durch beide Kugeln (außerhalb der Kugeln selbst) der Punkt, in dem die Gesamtfeldstärke null ist?',
    right: 'Es gibt keinen: Zwischen den Kugeln addieren sich die Felder, außerhalb überwiegt die nähere Ladung.',
    wrong: [
      'Genau in der Mitte zwischen den Kugeln, weil sich dort die Felder beider Ladungen aufheben.',
      'Außerhalb auf der Seite der positiven Ladung, weil sich dort die Felder beider Ladungen aufheben.',
      'Außerhalb auf der Seite der negativen Ladung, weil sich dort die Felder beider Ladungen aufheben.',
    ],
    why: 'Zwischen den Kugeln zeigen beide Teilfelder zur negativen Ladung hin und addieren sich. Außerhalb sind die Teilfelder entgegengerichtet, aber die nähere Ladung erzeugt das stärkere Feld, so dass nie ein Ausgleich eintritt. Nullstellen gibt es nur bei ungleichen Beträgen oder gleichnamigen Ladungen.',
    fw: 'Das Gesamtfeld mehrerer Ladungen ist die Vektorsumme der Teilfelder. Es verschwindet nur dort, wo die Teilfelder gleich groß und entgegengerichtet sind.',
  }),
  ms({
    key: 'feld-ms-eigenschaften',
    q: 'Welche Aussagen zur elektrischen Feldstärke sind richtig?',
    right: [
      'Die Feldstärke ist ein Vektor; ihre Richtung ist die Kraftrichtung auf eine positive Probeladung.',
      'Die Felder mehrerer Ladungen werden vektoriell zum Gesamtfeld addiert.',
      'Bei einer festen Punktladung hängt der Betrag der Feldstärke nur vom Abstand ab.',
    ],
    wrong: [
      'Die Feldstärke eines Punktes wird größer, wenn man mit einer größeren Probeladung misst.',
      'Die Beträge der Feldstärken mehrerer Ladungen werden einfach addiert.',
      'Das Feld einer Punktladung nimmt linear mit dem Abstand ab.',
    ],
    why: 'Die Feldstärke ist eine Eigenschaft des Ortes, unabhängig von der Probeladung. Teilfelder addiert man als Vektoren, nicht als Beträge. Bei einer Punktladung fällt E mit 1/r², nicht linear.',
    fw: 'Mit E = F/q ordnet man jedem Punkt des Raumes eine Größe zu. Wie sich Betrag und Richtung dieser Größe verhalten, ergibt sich aus der Definition und aus dem Feld der Punktladung.',
  }),
  pm({
    key: 'feld-pm-anordnungen',
    q: 'Zwei kleine Kugeln liegen im gleichen Abstand links und rechts vom Mittelpunkt M ihrer Verbindungsstrecke. Ordne jeder Ladungsanordnung die Feldstärke in M zu.',
    pairs: [
      ['+Q links und −Q rechts', 'E ist nicht null und zeigt nach rechts.'],
      ['−Q links und +Q rechts', 'E ist nicht null und zeigt nach links.'],
      ['+Q links und +Q rechts', 'E ist null.'],
      ['+Q links und +3Q rechts', 'E zeigt nach links und ist doppelt so groß wie das Feld von +Q allein.'],
    ],
    why: 'Zwischen +Q und −Q zeigen die Teilfelder zur negativen Ladung hin und addieren sich. Bei zwei gleichen positiven Ladungen heben sich die Teilfelder auf. Bei +Q und +3Q überwiegt das Feld der größeren Ladung (3E gegenüber E nach links): Es bleibt 3E − E = 2E.',
    fw: 'Im Mittelpunkt zwischen zwei gleich weit entfernten Ladungen hat jedes Teilfeld den Betrag, der zu seiner Ladung gehört. Die Richtungen folgen aus den Vorzeichen: weg von positiven, hin zu negativen Ladungen.',
  }),
  srt({
    key: 'feld-sort-orte',
    q: 'Fünf Orte befinden sich jeweils in der Nähe einer einzelnen kleinen Kugel (Ladung der Kugel und Abstand des Ortes vom Kugelmittelpunkt). Ordne die Orte nach dem Betrag der Feldstärke, beginne mit der kleinsten.',
    inOrder: [
      'B: Kugel mit 8 nC, Abstand 10 cm',
      'A: Kugel mit 2 nC, Abstand 3 cm',
      'E: Kugel mit 4 nC, Abstand 4 cm',
      'D: Kugel mit 5 nC, Abstand 4 cm',
      'C: Kugel mit 1 nC, Abstand 1 cm',
    ],
    why: 'Der Betrag E ist proportional zu Q/r². Mit Q in nC und r in cm ergibt sich: B 8/100 = 0,08; A 2/9 ≈ 0,22; E 4/16 = 0,25; D 5/16 ≈ 0,31; C 1/1 = 1,0. Die kleine Ladung im kleinen Abstand liefert hier die größte Feldstärke.',
    fw: 'Der Betrag der Feldstärke einer Punktladung ist proportional zu Q/r². Um Orte zu vergleichen, genügt es, diesen Quotienten für jeden Ort zu bestimmen.',
  }),
  mc({
    key: 'feld-mc-kleine-probe',
    q: 'Warum soll die Probeladung, mit der man die Feldstärke an einem Ort misst, möglichst klein sein?',
    right: 'Sie würde Ladungen auf den felderzeugenden Körpern verschieben und so das Feld verändern.',
    wrong: [
      'Nach E = F/q würde die gemessene Feldstärke sonst mit der Probeladung wachsen.',
      'Auf eine große Probeladung wäre die Kraft nicht mehr proportional zu ihrer Ladung.',
      'Eine große Probeladung würde sich im Feld sofort von selbst entladen.',
    ],
    why: 'Die Probeladung darf das zu messende Feld nicht verändern. Eine große Probeladung kann Ladungen auf leitenden Körpern verschieben oder deren Ladung beeinflussen. Rechnerisch gilt F ~ q für jede Ladung im gegebenen Feld, E = F/q bleibt unabhängig von q.',
    fw: 'Die Feldstärke wird über E = F/q mithilfe einer positiven Probeladung definiert. Welche Eigenschaften die Probeladung haben muss, hängt davon ab, was sie bei der Messung bewirkt.',
  }),
  mc({
    key: 'feld-mc-nahe-ladung',
    q: 'Man nähert sich einer einzelnen positiven Punktladung immer weiter. Wie verhält sich die Feldstärke nach der Formel E = Q/(4π·ε₀·r²) für r → 0?',
    right: 'Sie wächst über alle Grenzen; bei einer echten Kugel gilt das Gesetz nur außerhalb der Kugel.',
    wrong: [
      'Sie nähert sich einem festen Höchstwert, der nur von der Größe der Ladung abhängt.',
      'Sie nimmt ab einem kleinen Abstand wieder ab, weil sich die Felder der Ladungsteile aufheben.',
      'Sie bleibt konstant, weil die Feldstärke nur von der Ladung und nicht vom Abstand abhängt.',
    ],
    why: 'Wegen 1/r² wächst E für r → 0 über alle Grenzen. Die Punktladung ist aber eine Idealisierung: Eine reale geladene Kugel hat einen Radius, und das Punktladungsfeld gilt nur außerhalb davon.',
    fw: 'Das Feld einer Punktladung hat die Form E = Q / (4π·ε₀·r²). Eine Punktladung ist eine Idealisierung für Körper, deren Ausdehnung klein gegen den betrachteten Abstand ist.',
  }),
  pm({
    key: 'feld-pm-formeln',
    q: 'Ordne jeder Gleichung zu, was sie beschreibt.',
    pairs: [
      ['E = F/q', 'Definition der Feldstärke über eine Probeladung'],
      ['E = Q / (4π·ε₀·r²)', 'Betrag der Feldstärke einer Punktladung im Abstand r'],
      ['F = q·E', 'Kraft auf eine Ladung q im Feld der Stärke E'],
      ['E = E₁ + E₂ + …', 'Superposition der Feldstärke-Vektoren'],
    ],
    why: 'E = F/q legt die Feldstärke fest, F = q·E ist die Umkehrung für die Kraft. Die Formel mit 4π·ε₀·r² gilt für das Feld einer Punktladung. Die Summe der Vektoren beschreibt das Feld mehrerer Ladungen.',
    fw: 'Zum elektrischen Feld gehören eine Definition, ein Gesetz für das Feld einer Punktladung und das Superpositionsprinzip. Jede Gleichung beantwortet eine eigene Frage.',
  }),
)

// ─── ph-j11lk-lb7-linien: Feldlinienbilder, Äquipotentiallinien, Deutung ───────

const linien: Topic['generate'] = mixedVariants(
  draw({
    key: 'linien-draw-kreis',
    q: 'Im Ursprung O (0 | 0) liegt eine einzelne positive Punktladung (1 Kästchen entspricht 1 cm). Zeichne die Äquipotentiallinie, die durch den Punkt P (3 | 0) verläuft.',
    scene: sceneOf([-5, 5], [-5, 5], [{ id: 'sol-1', kind: 'circle', cx: 0, cy: 0, r: 3 }]),
    tools: ['select', 'circle', 'delete'],
    solution: 'Kreis um den Ursprung mit dem Radius 3',
    why: 'Das Feld einer Punktladung ist kugelsymmetrisch, das Potential hängt nur vom Abstand zur Ladung ab. Alle Punkte mit demselben Abstand 3 cm liegen auf demselben Potential: Die Äquipotentiallinie ist ein Kreis um die Ladung durch P.',
    fw: 'Eine Äquipotentiallinie verbindet Punkte gleichen Potentials. Welche Form sie hat, ergibt sich daraus, wovon das Potential in der betrachteten Anordnung abhängt.',
    instruction: 'Wähle das Werkzeug „Zirkel“, setze den Mittelpunkt und ziehe den Kreis durch den Punkt P:',
  }),
  draw({
    key: 'linien-draw-homogen',
    q: 'Zwischen zwei großen senkrechten Platten ist das Feld homogen; die Feldlinien verlaufen waagerecht von links nach rechts (1 Kästchen entspricht 1 cm). Zeichne die Äquipotentiallinie durch den Punkt P (4 | 3) als Gerade.',
    scene: sceneOf([0, 8], [0, 6], [{ id: 'sol-1', kind: 'line', x1: 4, y1: 0, x2: 4, y2: 6 }]),
    tools: ['select', 'line', 'delete'],
    solution: 'Senkrechte Gerade durch (4 | 3), also x = 4',
    why: 'Äquipotentiallinien stehen senkrecht auf den Feldlinien. Die Feldlinien laufen waagerecht, die Äquipotentiallinie durch P ist daher die senkrechte Gerade x = 4. Längs dieser Geraden ändert sich das Potential nicht.',
    fw: 'Zwischen Feldlinien und Äquipotentiallinien besteht ein fester geometrischer Zusammenhang. Wo die Feldlinien parallel verlaufen, haben auch die Äquipotentiallinien eine einfache Form.',
    instruction: 'Wähle das Werkzeug „Gerade“ und setze zwei Punkte der gesuchten Linie:',
  }),
  draw({
    key: 'linien-draw-feldlinie',
    q: 'Zwei große waagerechte Platten liegen bei y = 6 (oben, positiv) und y = 0 (unten, negativ); das Feld dazwischen ist homogen (1 Kästchen entspricht 1 cm, Randeffekte bleiben unberücksichtigt). Zeichne die Feldlinie durch den Punkt P (2 | 3) als Strecke von einer Platte zur anderen.',
    scene: sceneOf([0, 5], [0, 6], [{ id: 'sol-1', kind: 'segment', x1: 2, y1: 6, x2: 2, y2: 0 }]),
    tools: ['select', 'segment', 'delete'],
    solution: 'Senkrechte Strecke von (2 | 6) nach (2 | 0)',
    why: 'Im homogenen Feld verlaufen die Feldlinien parallel und senkrecht zu den Platten, von der positiven zur negativen Platte. Die Feldlinie durch P ist also die senkrechte Strecke bei x = 2 zwischen y = 6 und y = 0.',
    fw: 'Eine Feldlinie beginnt auf einer positiven und endet auf einer negativen Ladung. Ihre Tangente gibt an jedem Punkt die Richtung der Kraft auf eine positive Probeladung an.',
    instruction: 'Wähle das Werkzeug „Strecke“ und setze Anfangs- und Endpunkt der Strecke:',
  }),
  click({
    key: 'linien-click-nullpunkt',
    q: 'Auf der x-Achse liegen eine positive Punktladung +Q im Punkt A (0 | 0) und eine negative Punktladung −4Q im Punkt B (4 | 0) (1 Kästchen entspricht 1 cm). Es gibt genau einen Punkt N auf der x-Achse, an dem das Gesamtfeld verschwindet. Tippe den Punkt N an.',
    points: [{ x: -4, y: 0 }],
    xRange: [-8, 8],
    yRange: [-3, 3],
    markers: [
      { x: 0, y: 0, label: 'A (+Q)' },
      { x: 4, y: 0, label: 'B (−4Q)' },
    ],
    solution: 'Punkt N (−4 | 0)',
    why: 'Zwischen den Ladungen zeigen beide Teilfelder zu B hin und addieren sich; hinter B überwiegt die größere, nähere Ladung. Nur auf der Seite der kleineren Ladung können sich die Felder aufheben: Dort muss Q/a² = 4Q/(a + 4 cm)² gelten, also a + 4 cm = 2a und a = 4 cm. N liegt 4 cm links von A, bei x = −4. Dort zeigt das Feld von A nach links, das von B nach rechts.',
    fw: 'Das Gesamtfeld verschwindet nur dort, wo die Teilfelder entgegengesetzt gerichtet und gleich groß sind. Der Betrag jedes Teilfeldes ist E = |Q| / (4π·ε₀·r²) mit dem eigenen Abstand r.',
    instruction: 'Tippe den feldfreien Punkt im Koordinatensystem an:',
  }),
  click({
    key: 'linien-click-aequi',
    q: 'Im Ursprung O liegt eine positive Punktladung. Der Punkt A (4 | 3) liegt auf einer Äquipotentiallinie. Tippe die drei weiteren Punkte mit ganzzahligen Koordinaten im ersten Quadranten (x ≥ 0 und y ≥ 0) an, die auf derselben Äquipotentiallinie liegen.',
    points: [
      { x: 5, y: 0 },
      { x: 3, y: 4 },
      { x: 0, y: 5 },
    ],
    xRange: [0, 6],
    yRange: [0, 6],
    markers: [
      { x: 0, y: 0, label: 'O (+)' },
      { x: 4, y: 3, label: 'A' },
    ],
    solution: 'Punkte (5 | 0), (3 | 4) und (0 | 5)',
    why: 'Die Äquipotentiallinie ist ein Kreis um O. A hat den Abstand √(4² + 3²) = 5 von O. Gitterpunkte im ersten Quadranten mit demselben Abstand sind (5 | 0), (3 | 4) und (0 | 5).',
    fw: 'Die Äquipotentiallinie einer Punktladung besteht aus allen Punkten mit demselben Abstand zur Ladung. Den Abstand eines Gitterpunkts zum Ursprung liefert der Satz des Pythagoras.',
    instruction: 'Tippe nacheinander die drei gesuchten Punkte im Koordinatensystem an:',
  }),
  val({
    key: 'linien-val-aequi-abstand',
    q: 'Im homogenen Feld zwischen zwei Platten sind Äquipotentiallinien im Potentialunterschied von je 50 V gezeichnet. Benachbarte Linien liegen in Wirklichkeit 1,25 cm auseinander. Wie groß ist die Feldstärke? Gib das Ergebnis in kV/m an.',
    value: 4,
    unit: 'kV/m',
    eps: 0.06,
    why: 'Im homogenen Feld gilt E = ΔU/Δs = 50 V / 0,0125 m = 4000 V/m = 4,0 kV/m. Eng liegende Äquipotentiallinien bedeuten ein starkes Feld, weil das Potential auf kurzer Strecke stark abfällt.',
    fw: 'Zwischen zwei Äquipotentiallinien mit dem Potentialunterschied ΔU und dem senkrechten Abstand Δs hat das homogene Feld den Betrag E = ΔU/Δs. Die Feldlinien stehen senkrecht auf den Äquipotentiallinien.',
  }),
  val({
    key: 'linien-val-linienzahl',
    q: 'In einem Feldlinienbild gehen von der positiven Kugel A (+8,0 nC) 12 Feldlinien aus. Die Linienzahl ist proportional zur Ladung. Eine zweite Kugel B trägt −6,0 nC und ist im selben Maßstab gezeichnet. Wie viele der von A ausgehenden Linien laufen ins Unendliche, ohne an B zu enden? Gib die Anzahl an.',
    value: 3,
    unit: 'Linien',
    eps: 0.01,
    why: '12 Linien für 8,0 nC ergeben 1,5 Linien je nC. An B (−6,0 nC) enden 9 Linien, sie stammen alle von A. Die restlichen 12 − 9 = 3 Linien von A laufen ins Unendliche, weil die Gesamtladung positiv bleibt (+2,0 nC).',
    fw: 'In einem Feldlinienbild ist die Zahl der Linien, die an einer Ladung beginnen oder enden, proportional zum Betrag der Ladung. Linien, die an keiner Ladung enden, laufen ins Unendliche.',
  }),
  mc({
    key: 'linien-mc-dichte',
    q: 'Im Feldlinienbild eines elektrischen Feldes liegen die Linien an der Stelle A dichter beieinander als an der Stelle B. Was folgt daraus?',
    right: 'Die Feldstärke ist bei A größer als bei B, weil dort mehr Linien je Fläche liegen.',
    wrong: [
      'Das Potential ist bei A höher als bei B, weil dort mehr Linien liegen.',
      'Bei A liegt eine größere Probeladung als bei B, weil mehr Linien enden.',
      'Die Feldlinien zeigen bei A in die entgegengesetzte Richtung wie bei B.',
    ],
    why: 'Die Liniendichte ist ein Maß für den Betrag der Feldstärke. Über das Potential oder die Richtung sagt sie nichts aus, und eine Probeladung ist im Feldlinienbild gar nicht eingezeichnet.',
    fw: 'Ein Feldlinienbild zeigt mit den Pfeilen die Richtung des Feldes. Welche weitere Größe man aus dem Abstand der Linien ablesen kann, hängt von der Zeichenkonvention ab.',
  }),
  mc({
    key: 'linien-mc-kreuzen',
    q: 'Warum dürfen sich zwei elektrische Feldlinien nicht kreuzen?',
    right: 'Im Kreuzungspunkt gäbe es zwei Kraftrichtungen auf eine Probeladung, das Feld hat aber nur eine.',
    wrong: [
      'Gleichgerichtete Feldlinien stoßen sich gegenseitig ab, so wie gleichnamige Ladungen es tun.',
      'Feldlinien sind Teilchenbahnen, und zwei Teilchen können nicht zugleich am selben Ort sein.',
      'Im Kreuzungspunkt wäre die Feldstärke unendlich groß, was in der Natur nicht vorkommt.',
    ],
    why: 'Die Tangente an die Feldlinie gibt die Kraftrichtung auf eine positive Probeladung an. An jedem Punkt gibt es nur eine Feldrichtung, also verläuft dort nur eine Linie. An Stellen mit E = 0 enden die Linien nicht, sondern laufen auseinander.',
    fw: 'Die Tangente an eine Feldlinie gibt in jedem Punkt die Richtung der Kraft auf eine positive Probeladung an. Feldlinien sind ein Hilfsmittel zur Darstellung des Feldes.',
  }),
  mc({
    key: 'linien-mc-spitze',
    q: 'Ein geladener Metallkörper hat eine scharfe Spitze und sonst flach gewölbte Bereiche. Wo ist die Feldstärke unmittelbar an der Oberfläche am größten, und warum?',
    right: 'An der Spitze, denn dort ist die Flächenladungsdichte am größten.',
    wrong: [
      'In den flachen Bereichen, denn dort sitzt die meiste Ladung je Fläche.',
      'Überall gleich, denn die Oberfläche ist eine Äquipotentialfläche.',
      'An der Spitze am kleinsten, denn dort ist die Oberfläche am kleinsten.',
    ],
    why: 'Die Oberfläche ist zwar eine Äquipotentialfläche, aber gleiches Potential bedeutet nicht gleiche Feldstärke. An stark gekrümmten Stellen sammelt sich die Ladung dichter, und die Feldstärke an der Oberfläche ist E = σ/ε₀. Deshalb sprühen Spitzen zuerst Ladung in die Luft ab.',
    fw: 'Die Oberfläche eines Leiters im elektrostatischen Gleichgewicht ist eine Äquipotentialfläche. Unmittelbar an der Oberfläche hängt die Feldstärke mit der Flächenladungsdichte σ über E = σ/ε₀ zusammen.',
  }),
  mc({
    key: 'linien-mc-leiterpotential',
    q: 'Eine massive Metallkugel wird so aufgeladen, dass ihre Oberfläche das Potential +2,0 kV hat (Potential im Unendlichen null). Welches Potential hat der Mittelpunkt der Kugel?',
    right: 'Ebenfalls +2,0 kV, denn im Inneren ist E = 0 und das Potential ändert sich dort nicht.',
    wrong: [
      '0 V, denn im Inneren des Leiters ist das Feld null und damit auch das Potential.',
      'Mehr als +2,0 kV, denn im Zentrum liegt die Ladung am dichtesten beisammen.',
      'Es fällt zum Mittelpunkt hin gleichmäßig auf 0 V ab, wie zwischen Kondensatorplatten.',
    ],
    why: 'Die Feldstärke ist das Potentialgefälle. Weil im Inneren des Metalls E = 0 gilt, ändert sich das Potential dort nirgends: Das ganze Metall liegt auf demselben Potential wie die Oberfläche. Feld null heißt nicht Potential null.',
    fw: 'Zwischen Feldstärke und Potential besteht der Zusammenhang E = −Δφ/Δx (Feldstärke als Potentialgefälle). In einem Leiter im elektrostatischen Gleichgewicht ruhen die Ladungsträger.',
  }),
  ms({
    key: 'linien-ms-aussagen',
    q: 'Welche Aussagen zu elektrischen Feldlinien und Äquipotentiallinien sind richtig?',
    right: [
      'Feldlinien beginnen an positiven Ladungen und enden an negativen Ladungen oder im Unendlichen.',
      'Die Tangente an einer Feldlinie zeigt die Kraftrichtung auf eine positive Probeladung an.',
      'Äquipotentiallinien schneiden Feldlinien stets senkrecht.',
    ],
    wrong: [
      'Ein aus der Ruhe losgelassenes geladenes Teilchen folgt in jedem Feld genau einer Feldlinie.',
      'Feldlinien verlaufen immer geradlinig von einer Ladung zur nächsten.',
      'Je weiter zwei Feldlinien auseinanderliegen, desto stärker ist das Feld.',
    ],
    why: 'Feldlinien sind ein Hilfsmittel zur Darstellung der Feldrichtung und -stärke, keine Teilchenbahnen. Ein losgelassenes Teilchen startet zwar entlang der Feldlinie, verlässt sie aber in gekrümmten Feldern. Dichte Linien bedeuten ein starkes Feld.',
    fw: 'Feldlinienbilder machen Richtung und Stärke eines Feldes anschaulich. Für Äquipotentiallinien gilt eine feste Beziehung zu den Feldlinien.',
  }),
  pm({
    key: 'linien-pm-bilder',
    q: 'Ordne jeder Anordnung die Beschreibung ihres Feldlinienbildes zu.',
    pairs: [
      ['Einzelne positive Punktladung', 'Gerade Linien, die radial von der Ladung nach außen laufen'],
      ['Einzelne negative Punktladung', 'Gerade Linien, die von außen radial auf die Ladung zulaufen'],
      ['Zwei entgegengesetzt geladene große Platten, Mitte', 'Parallele Linien im gleichen Abstand, senkrecht zu den Platten'],
      ['Zwei gleich große positive Punktladungen', 'Linien weichen einander aus, in der Mitte liegt ein feldfreier Punkt'],
      ['Eine positive und eine gleich große negative Punktladung', 'Gekrümmte Linien von der positiven zur negativen Ladung'],
    ],
    why: 'Bei einer Punktladung ist das Feld kugelsymmetrisch und zeigt weg von positiven, hin zu negativen Ladungen. Im Plattenkondensator ist das Feld homogen. Zwei gleichnamige Ladungen drängen ihre Linien auseinander, ungleichnamige verbinden sie.',
    fw: 'Aus den Vorzeichen und der Lage der Ladungen lässt sich das Feldlinienbild einer Anordnung ableiten. Es folgt aus der Überlagerung der Felder der einzelnen Ladungen.',
  }),
  ce({
    key: 'linien-ce-deutung',
    q: 'Ordne jeder Beobachtung an einem Feldlinienbild den passenden Schluss zu.',
    pairs: [
      ['Die Linien verlaufen überall parallel im gleichen Abstand.', 'Das Feld ist in diesem Bereich homogen.'],
      ['Die Linien laufen zu einer Stelle hin dichter zusammen.', 'Die Feldstärke nimmt zu dieser Stelle hin zu.'],
      ['Alle Linien enden an einem Körper.', 'Der Körper trägt eine negative Ladung.'],
      ['Die Linien treten senkrecht aus einer Fläche aus.', 'Die Fläche ist eine Äquipotentialfläche.'],
    ],
    why: 'Parallele, gleich weit entfernte Linien bedeuten gleiche Richtung und gleichen Betrag. Dichter werdende Linien zeigen ein stärkeres Feld an. Linien enden an negativen Ladungen, und senkrecht austretende Linien gehören zu einer Fläche gleichen Potentials.',
    fw: 'Aus der Gestalt eines Feldlinienbildes liest man Eigenschaften des Feldes ab. Jede Beobachtung führt zu einem eigenen Schluss.',
    leftTitle: 'Beobachtung',
    rightTitle: 'Schluss',
  }),
  srt({
    key: 'linien-sort-konstruktion',
    q: 'Mit einer kleinen Probeladung soll Punkt für Punkt eine Feldlinie konstruiert werden. Ordne die Schritte in sinnvoller Reihenfolge.',
    inOrder: [
      'Eine kleine positive Probeladung an den Startpunkt setzen',
      'Die Richtung der Kraft auf die Probeladung bestimmen',
      'Ein kleines Stück in Kraftrichtung zum nächsten Punkt gehen',
      'Am neuen Punkt erneut die Kraftrichtung bestimmen und weitergehen',
      'Die gefundenen Punkte zu einer glatten Linie mit Pfeilspitze verbinden',
    ],
    why: 'Man beginnt mit der Probeladung am Startpunkt, bestimmt die Kraftrichtung und geht ein kleines Stück in diese Richtung. Dieser Vorgang wird wiederholt. Erst zum Schluss verbindet man die gefundenen Punkte zu einer Feldlinie und zeichnet die Pfeilspitze.',
    fw: 'Eine Feldlinie ist eine Kurve, deren Tangente an jedem Punkt die Feldrichtung angibt. Sie lässt sich näherungsweise aus vielen kleinen Schritten konstruieren.',
  }),
)

// ─── ph-j11lk-lb7-potential: Potential φ, Spannung, Arbeit, Punktladung ───────

const potential: Topic['generate'] = mixedVariants(
  val({
    key: 'pot-val-phi',
    q: 'Eine kleine Kugel trägt die Ladung +20 nC (1 nC = 10⁻⁹ C). Welches Potential hat ein Punkt im Abstand 15 cm vom Kugelmittelpunkt, wenn das Potential im Unendlichen null gesetzt wird? Gib das Ergebnis in kV an (ε₀ = 8,85·10⁻¹² As/(Vm)).',
    value: 1.2,
    unit: 'kV',
    eps: 0.02,
    why: 'φ = Q / (4π·ε₀·r) = 20·10⁻⁹ C / (4π · 8,85·10⁻¹² As/(Vm) · 0,15 m) ≈ 1,20·10³ V = 1,20 kV.',
    fw: 'Das Potential einer Punktladung Q im Abstand r ist φ = Q / (4π·ε₀·r), wenn man es im Unendlichen null setzt. Es ist eine skalare Größe und hat das Vorzeichen der Ladung.',
  }),
  val({
    key: 'pot-val-spannung-kugel',
    q: 'Eine kleine Kugel trägt +5,0 nC (1 nC = 10⁻⁹ C). Punkt A liegt 10 cm, Punkt B 40 cm vom Kugelmittelpunkt entfernt. Wie groß ist die Spannung U_AB = φ_A − φ_B zwischen den beiden Punkten? Gib das Ergebnis in V an (ε₀ = 8,85·10⁻¹² As/(Vm)).',
    value: 337,
    unit: 'V',
    eps: 5,
    why: 'φ_A = Q/(4π·ε₀·r_A) ≈ 450 V und φ_B ≈ 112 V, also U_AB = φ_A − φ_B ≈ 337 V. Gleichwertig: U_AB = Q/(4π·ε₀) · (1/r_A − 1/r_B).',
    fw: 'Die Spannung zwischen zwei Punkten ist die Differenz ihrer Potentiale, U_AB = φ_A − φ_B. Für eine Punktladung berechnet man jedes Potential mit φ = Q / (4π·ε₀·r).',
  }),
  val({
    key: 'pot-val-arbeit-kugel',
    q: 'Eine kleine Kugel trägt +5,0 nC. Eine Probeladung von +1,5 nC wird von einem Punkt im Abstand 40 cm zu einem Punkt im Abstand 10 cm vom Kugelmittelpunkt gebracht. Welche Arbeit muss dazu gegen das Feld der Kugel verrichtet werden? Gib das Ergebnis in nJ an (1 nJ = 10⁻⁹ J; ε₀ = 8,85·10⁻¹² As/(Vm)).',
    value: 506,
    unit: 'nJ',
    eps: 8,
    why: 'Der Potentialunterschied zwischen den beiden Punkten ist 337 V (Zielpunkt höher). Die nötige Arbeit ist W = q·ΔU = 1,5·10⁻⁹ C · 337 V ≈ 5,06·10⁻⁷ J = 506 nJ. Sie ist positiv, weil die gleichnamigen Ladungen sich abstoßen.',
    fw: 'Bewegt man eine Ladung q zwischen zwei Punkten mit dem Potentialunterschied ΔU, so ändert sich ihre potenzielle Energie um q·ΔU. Dieselbe Größe gibt die aufzuwendende Arbeit gegen das Feld an.',
  }),
  val({
    key: 'pot-val-protonen',
    q: 'Zwei Protonen werden bis auf den Abstand 2,0·10⁻¹⁵ m aneinander herangebracht. Wie groß ist ihre elektrische potenzielle Energie dann, bezogen auf unendlichen Abstand? Gib das Ergebnis in MeV an (1 MeV = 10⁶ eV; e = 1,602·10⁻¹⁹ C, ε₀ = 8,85·10⁻¹² As/(Vm)).',
    value: 0.72,
    unit: 'MeV',
    eps: 0.011,
    why: 'E_pot = e·φ mit φ = e/(4π·ε₀·r) ≈ 7,2·10⁵ V. Damit ist E_pot ≈ 7,2·10⁵ eV = 0,72 MeV. Diese Energie müssen die Protonen bei Kernreaktionen gegen die Abstoßung aufbringen.',
    fw: 'Die potenzielle Energie einer Ladung q im Potential φ ist E_pot = q·φ. Das Potential, das ein Proton in einem bestimmten Abstand erzeugt, folgt aus dem Potential einer Punktladung.',
  }),
  click({
    key: 'pot-click-phi-r',
    q: 'Eine kleine Kugel trägt die Ladung +4,0 nC; ihr Potential beträgt im Abstand 1,0 m etwa 36 V (Potential im Unendlichen null). Trage die Punkte des φ(r)-Diagramms für r = 2 m, 3 m und 6 m ein. Waagerechte Achse x: Abstand r in m, senkrechte Achse y: Potential φ in V.',
    points: [
      { x: 2, y: 18 },
      { x: 3, y: 12 },
      { x: 6, y: 6 },
    ],
    xRange: [0, 8],
    yRange: [0, 20],
    solution: 'Punkte (2 | 18), (3 | 12) und (6 | 6)',
    why: 'Das Potential einer Punktladung nimmt mit 1/r ab, nicht mit 1/r². Bei doppeltem Abstand ist φ halb so groß (18 V), bei dreifachem ein Drittel (12 V), bei sechsfachem ein Sechstel (6 V).',
    fw: 'Im Feld einer Punktladung hängt das Potential nur vom Abstand ab. Wie φ von r abhängt, folgt aus φ = Q / (4π·ε₀·r).',
    instruction: 'Tippe nacheinander die drei gesuchten Punkte im Koordinatensystem an:',
  }),
  draw({
    key: 'pot-draw-phi-x',
    q: 'Die linke Platte eines Plattenkondensators liegt bei x = 0 auf dem Potential 0 V, die rechte Platte bei x = 6 cm liegt 9 V höher. Das Feld dazwischen ist homogen. Zeichne den Potentialverlauf φ(x) zwischen den Platten als Strecke. Waagerechte Achse x: Ort in cm, senkrechte Achse y: Potential φ in V.',
    scene: sceneOf([0, 7], [0, 10], [{ id: 'sol-1', kind: 'segment', x1: 0, y1: 0, x2: 6, y2: 9 }]),
    tools: ['select', 'segment', 'delete'],
    solution: 'Strecke von (0 | 0) nach (6 | 9)',
    why: 'In einem homogenen Feld ändert sich das Potential gleichmäßig mit dem Ort: Die Steigung ist 9 V / 6 cm = 1,5 V/cm. Das φ(x)-Diagramm ist eine Strecke von (0 | 0) nach (6 | 9). Das Feld zeigt zur Seite abnehmenden Potentials, also nach links; sein Betrag ist gleich der Steigung, 150 V/m.',
    fw: 'Die Feldstärke ist das Gefälle des Potentials: Ihr Betrag ist die Steigung des φ(x)-Diagramms. Konstante Feldstärke führt deshalb zu einem Diagramm mit besonders einfacher Form.',
    instruction: 'Wähle das Werkzeug „Strecke“ und setze Anfangs- und Endpunkt der Strecke:',
  }),
  nl({
    key: 'pot-nl-spannungen',
    q: 'In einem elektrischen Feld haben drei Punkte die Potentiale φ_A = +40 V, φ_B = −25 V und φ_C = +10 V. Welche Spannungen U_XY = φ_X − φ_Y ergeben sich zwischen ihnen (in V)?',
    min: -40,
    max: 80,
    step: 10,
    labelEvery: 2,
    snap: 5,
    items: [
      { id: 'ab', label: 'U_AB', value: 65 },
      { id: 'bc', label: 'U_BC', value: -35 },
      { id: 'ac', label: 'U_AC', value: 30 },
    ],
    solution: 'U_AB = 65 V, U_BC = −35 V, U_AC = 30 V',
    why: 'U_AB = 40 V − (−25 V) = 65 V. U_BC = −25 V − 10 V = −35 V, das Vorzeichen zeigt, dass C auf höherem Potential liegt als B. U_AC = 40 V − 10 V = 30 V. Nebenbei gilt U_AB = U_AC + U_CB.',
    fw: 'Die Spannung zwischen zwei Punkten ist die Differenz ihrer Potentiale: U_XY = φ_X − φ_Y. Das Vorzeichen hängt davon ab, in welcher Reihenfolge man die Punkte nennt.',
    instruction: 'Ziehe jede Marke an die Stelle der Zahlengeraden, die der Spannung in V entspricht.',
  }),
  mc({
    key: 'pot-mc-elektron',
    q: 'Ein Elektron wird von einem Punkt A mit dem Potential +120 V zu einem Punkt B mit dem Potential −35 V gebracht. Wie ändert sich seine potenzielle Energie dabei?',
    right: 'Sie nimmt um 155 eV zu, denn für ein Elektron gilt E_pot = −e·φ.',
    wrong: [
      'Sie nimmt um 155 eV ab, denn das Potential sinkt von A nach B.',
      'Sie nimmt um 85 eV zu, denn man subtrahiert die Beträge der Potentiale.',
      'Sie nimmt um 35 eV zu, denn nur das Potential am Zielpunkt zählt.',
    ],
    why: 'Die Änderung ist ΔE_pot = q·(φ_B − φ_A) mit q = −e: (−e)·(−35 V − 120 V) = +155 eV. Eine negative Ladung hat bei hohem Potential niedrige und bei niedrigem Potential hohe potenzielle Energie.',
    fw: 'Die potenzielle Energie einer Ladung q im Potential φ ist E_pot = q·φ. Die Änderung hängt nur von der Potentialdifferenz und dem Vorzeichen der Ladung ab.',
  }),
  mc({
    key: 'pot-mc-nullpunkt',
    q: 'Eine Schülerin setzt den Potentialnullpunkt ins Unendliche, ein Schüler legt ihn auf die Erde. Welche Größe ist bei beiden Wahlen gleich?',
    right: 'Die Spannung zwischen zwei bestimmten Punkten des Feldes.',
    wrong: [
      'Das Potential an einem bestimmten Punkt des Feldes.',
      'Die potenzielle Energie einer Probeladung an einem bestimmten Punkt.',
      'Das Potential im Unendlichen.',
    ],
    why: 'Verschiebt man den Nullpunkt, ändern sich alle Potentiale um denselben Betrag, und mit ihnen die potenziellen Energien. Die Differenz zweier Potentiale, also die Spannung, bleibt gleich. Messbar sind deshalb nur Spannungen und Energieänderungen.',
    fw: 'Das Potential wird mithilfe eines frei wählbaren Bezugspunktes angegeben. Welche Größen von dieser Wahl abhängen und welche nicht, ergibt sich aus ihrer Definition.',
  }),
  mc({
    key: 'pot-mc-weg',
    q: 'Eine Probeladung wird im statischen elektrischen Feld von A nach B gebracht, einmal auf einem geraden Weg und einmal auf einem langen Umweg. Was gilt für die vom Feld verrichtete Arbeit?',
    right: 'Sie ist auf beiden Wegen gleich, denn sie hängt nur von Anfangs- und Endpunkt ab.',
    wrong: [
      'Sie ist auf dem Umweg größer, denn der zurückgelegte Weg ist länger.',
      'Sie ist auf dem Umweg kleiner, denn das Feld nimmt mit der Entfernung ab.',
      'Sie ist nur auf dem geraden Weg ungleich null, auf dem Umweg null.',
    ],
    why: 'Das statische elektrische Feld ist wirbelfrei: Die Arbeit hängt nur vom Potentialunterschied zwischen A und B ab, W = q·(φ_A − φ_B). Das ist der Grund, warum man überhaupt ein Potential einführen kann.',
    fw: 'Bei manchen Kräften, etwa der Reibung, hängt die verrichtete Arbeit vom gewählten Weg ab. Beim elektrischen Feld ruhender Ladungen entscheidet die Art der Kraft darüber, ob das auch gilt.',
  }),
  mc({
    key: 'pot-mc-negativ',
    q: 'Welche Aussage über das Potential im Feld einer einzelnen negativen Punktladung (Potential im Unendlichen null) ist richtig?',
    right: 'Es ist überall negativ und steigt mit wachsendem Abstand auf null zu.',
    wrong: [
      'Es ist überall negativ und sinkt mit wachsendem Abstand immer weiter.',
      'Es wechselt bei einem bestimmten Abstand das Vorzeichen.',
      'Es ist überall positiv, weil Potentiale als Beträge angegeben werden.',
    ],
    why: 'φ = Q/(4π·ε₀·r) hat das Vorzeichen von Q. Für Q < 0 ist φ negativ, der Betrag nimmt mit 1/r ab: Das Potential nähert sich von unten dem Wert null im Unendlichen.',
    fw: 'Das Potential einer Punktladung hat das Vorzeichen ihrer Ladung. Wie es sich mit dem Abstand verändert, folgt aus der Formel φ = Q / (4π·ε₀·r).',
  }),
  mc({
    key: 'pot-mc-aequipotential',
    q: 'Eine Probeladung wird im elektrischen Feld entlang einer Äquipotentialfläche von einem Punkt zu einem anderen verschoben. Welche Arbeit verrichtet das Feld dabei?',
    right: 'Keine, denn Anfangs- und Endpunkt haben dasselbe Potential.',
    wrong: [
      'Die Arbeit W = q·E·s mit der Weglänge s, denn das Feld wirkt immer.',
      'Eine Arbeit, die vom Betrag der Probeladung unabhängig ist.',
      'Keine, aber nur dann, wenn die Probeladung negativ ist.',
    ],
    why: 'Die Arbeit des Feldes ist W = q·(φ_A − φ_B). Sind beide Potentiale gleich, ist W = 0 für jede Ladung und jeden Weg zwischen den Punkten. Die Kraft steht dabei senkrecht zur Verschiebung.',
    fw: 'Das Feld verrichtet Arbeit an einer Ladung, wenn sich deren potenzielle Energie ändert. Maßgebend dafür sind die Potentiale der beteiligten Punkte und die Größe der Ladung.',
  }),
  ms({
    key: 'pot-ms-aussagen',
    q: 'Welche Aussagen zu Potential und Spannung sind richtig?',
    right: [
      'Das Potential ist ein Skalar; die Potentiale mehrerer Ladungen addiert man als Zahlen.',
      'Die Spannung zwischen zwei Punkten ist die Differenz ihrer Potentiale.',
      'Die Feldlinien zeigen in Richtung abnehmenden Potentials.',
    ],
    wrong: [
      'Die Spannungen U_AB und U_BA zwischen denselben zwei Punkten haben stets denselben Wert.',
      'Bewegt man eine Ladung längs einer Äquipotentiallinie, nimmt ihre potenzielle Energie zu.',
      'Die Einheit 1 V entspricht 1 N/C.',
    ],
    why: 'Potentiale sind Skalare und werden einfach addiert. Die Spannung ist eine Differenz; vertauscht man die Punkte, wechselt sie das Vorzeichen (U_BA = −U_AB). Längs einer Äquipotentiallinie bleibt die potenzielle Energie konstant. 1 V ist 1 J/C, während 1 N/C die Einheit der Feldstärke ist (gleichwertig 1 V/m).',
    fw: 'Das Potential ordnet jedem Punkt eine Zahl zu und ist über die potenzielle Energie pro Ladung definiert. Wichtige Eigenschaften folgen aus dieser Definition und aus dem Zusammenhang mit der Feldstärke.',
  }),
  pm({
    key: 'pot-pm-groessen',
    q: 'Ordne jeder Größe die passende Beschreibung zu.',
    pairs: [
      ['Potential φ eines Punktes', 'potenzielle Energie pro Ladung, Einheit 1 V = 1 J/C'],
      ['Spannung U_AB', 'Differenz der Potentiale φ_A − φ_B'],
      ['Arbeit des Feldes von A nach B', 'W = q·(φ_A − φ_B)'],
      ['Betrag der Feldstärke im homogenen Feld', 'Betrag des Potentialgefälles Δφ/Δx'],
    ],
    why: 'Das Potential ist die potenzielle Energie je Ladung. Die Spannung ist eine Potentialdifferenz. Die Arbeit des Feldes ergibt sich aus Ladung und Potentialdifferenz. Im homogenen Feld ist die Feldstärke das Potentialgefälle, die Steigung des φ(x)-Diagramms.',
    fw: 'Potential, Spannung, Arbeit und Feldstärke hängen eng zusammen. Jede dieser Größen lässt sich aus den anderen gewinnen.',
  }),
  ce({
    key: 'pot-ce-aenderungen',
    q: 'Eine Punktladung erzeugt an einem Ort das Potential φ. Ordne jeder Änderung die Wirkung zu (alle anderen Größen bleiben gleich).',
    pairs: [
      ['Die Ladung wird verdoppelt.', 'Das Potential wird doppelt so groß.'],
      ['Der Abstand wird verdreifacht.', 'Das Potential sinkt auf ein Drittel.'],
      ['Das Vorzeichen der Ladung wird umgekehrt.', 'Das Potential wechselt das Vorzeichen, der Betrag bleibt.'],
      ['Eine Probeladung am Ort wird verdoppelt.', 'Das Potential bleibt, ihre potenzielle Energie verdoppelt sich.'],
    ],
    why: 'φ = Q/(4π·ε₀·r) ist proportional zu Q und zu 1/r, hat das Vorzeichen von Q und hängt nicht von der Probeladung ab. Deren potenzielle Energie E_pot = q·φ ändert sich dagegen mit q.',
    fw: 'Das Potential einer Punktladung ist φ = Q / (4π·ε₀·r). Die potenzielle Energie einer Ladung q an einem Ort mit dem Potential φ ist E_pot = q·φ.',
    leftTitle: 'Änderung',
    rightTitle: 'Wirkung',
  }),
)

// ─── ph-j11lk-lb7-platten: homogenes Feld, Kapazität, Energie, Abstandsänderung ──

const platten: Topic['generate'] = mixedVariants(
  val({
    key: 'platten-val-kapazitaet',
    q: 'Ein Plattenkondensator hat kreisförmige Platten mit dem Radius 6,0 cm im Abstand 1,0 cm; zwischen den Platten ist Luft (ε_r ≈ 1). Berechne seine Kapazität. Gib das Ergebnis in pF an (1 pF = 10⁻¹² F; ε₀ = 8,85·10⁻¹² As/(Vm)).',
    value: 10,
    unit: 'pF',
    eps: 0.15,
    why: 'Die Plattenfläche ist A = π·r² = π · (0,060 m)² ≈ 1,131·10⁻² m². Damit ist C = ε₀·A/d = 8,85·10⁻¹² As/(Vm) · 1,131·10⁻² m² / 0,010 m ≈ 1,00·10⁻¹¹ F = 10,0 pF.',
    fw: 'Die Kapazität eines Plattenkondensators im Vakuum oder in Luft ist C = ε₀·A/d mit der Plattenfläche A und dem Plattenabstand d. Bei kreisförmigen Platten berechnet man zuerst die Kreisfläche.',
  }),
  val({
    key: 'platten-val-energiedichte',
    q: 'In Luft herrscht ein homogenes elektrisches Feld der Stärke 200 kV/m. Wie groß ist die im Feld gespeicherte Energie pro Volumen (Energiedichte)? Gib das Ergebnis in J/m³ an (ε₀ = 8,85·10⁻¹² As/(Vm)).',
    value: 0.177,
    unit: 'J/m³',
    eps: 0.003,
    why: 'w = ½·ε₀·E² = 0,5 · 8,85·10⁻¹² As/(Vm) · (2,0·10⁵ V/m)² = 0,177 J/m³. Die Herleitung: ½·C·U² mit C = ε₀·A/d und U = E·d ergibt ½·ε₀·E²·(A·d), geteilt durch das Volumen A·d.',
    fw: 'Die Energie eines geladenen Plattenkondensators ist W = ½·C·U². Teilt man sie durch das Feldvolumen A·d, erhält man die Energiedichte des Feldes, die nur von der Feldstärke abhängt.',
  }),
  val({
    key: 'platten-val-auseinanderziehen',
    q: 'Ein Plattenkondensator mit der Plattenfläche 100 cm² trägt die Ladung 20 nC und ist von der Quelle getrennt. Man zieht die Platten von 1,0 mm auf 3,0 mm Abstand auseinander. Welche Arbeit muss dafür verrichtet werden? Gib das Ergebnis in µJ an (1 nC = 10⁻⁹ C; ε₀ = 8,85·10⁻¹² As/(Vm)).',
    value: 4.52,
    unit: 'µJ',
    eps: 0.07,
    why: 'Bei fester Ladung ist W = Q²/(2C) = Q²·d/(2·ε₀·A). Die Arbeit ist die Änderung ΔW = Q²·Δd / (2·ε₀·A) = (2,0·10⁻⁸ C)² · 2,0·10⁻³ m / (2 · 8,85·10⁻¹² As/(Vm) · 1,0·10⁻² m²) ≈ 4,5·10⁻⁶ J = 4,52 µJ.',
    fw: 'Die Energie eines Kondensators lässt sich mit W = Q²/(2C) angeben, wenn die Ladung bekannt ist. Die Arbeit beim Verändern des Plattenabstands entspricht dem Zuwachs dieser Energie.',
  }),
  val({
    key: 'platten-val-quelle',
    q: 'Ein Plattenkondensator (Plattenfläche 100 cm²) bleibt an eine Spannungsquelle mit 500 V angeschlossen. Man vergrößert den Plattenabstand von 2,0 mm auf 5,0 mm. Wie viel Ladung fließt dabei zur Quelle zurück? Gib das Ergebnis in nC an (1 nC = 10⁻⁹ C; ε₀ = 8,85·10⁻¹² As/(Vm)).',
    value: 13.3,
    unit: 'nC',
    eps: 0.2,
    why: 'Bei konstanter Spannung ist Q = C·U = ε₀·A·U/d. Vorher Q₁ ≈ 22,1 nC, nachher Q₂ ≈ 8,85 nC. Es fließt also ΔQ = ε₀·A·U·(1/d₁ − 1/d₂) ≈ 13,3 nC zur Quelle zurück.',
    fw: 'Bleibt der Kondensator an der Quelle, so hält diese die Spannung konstant. Ändert sich die Kapazität, muss sich die Ladung auf den Platten ändern; die Differenz fließt über die Zuleitungen ab oder zu.',
  }),
  meter({
    key: 'platten-voltmeter-einstellen',
    q: 'Zwischen zwei Platten im Abstand 3,0 cm soll ein homogenes Feld der Stärke 18 kV/m entstehen. Stelle das Voltmeter an der Quelle auf die dafür nötige Spannung ein.',
    mode: 'set',
    min: 0,
    max: 1000,
    majorStep: 200,
    minorStep: 20,
    unit: 'V',
    value: 540,
    range: 'Messbereich 0 … 1000 V',
    solution: '540 V',
    why: 'U = E·d = 18 000 V/m · 0,030 m = 540 V. Zwischen zwei Zahlenmarken (Abstand 200 V) liegen zehn Abschnitte zu je 20 V. Man stellt den Zeiger sieben Abschnitte hinter die Marke 400 V ein, also drei Abschnitte vor die Marke 600 V.',
    fw: 'Im homogenen Feld zwischen zwei Platten sind Spannung U, Plattenabstand d und Feldstärke E über E = U/d verknüpft. Beim Einstellen eines Zeigerinstruments zählt man ab der nächsten Zahlenmarke die Abschnitte.',
  }),
  draw({
    key: 'platten-draw-u-d',
    q: 'Ein Plattenkondensator mit der Plattenfläche 100 cm² trägt die feste Ladung 17,7 nC und ist von der Quelle getrennt. Man vergrößert den Plattenabstand d von 1 mm auf 4 mm. Zeichne als Strecke, wie die Spannung U zwischen den Platten vom Abstand d abhängt (ε₀ = 8,85·10⁻¹² As/(Vm)). Waagerechte Achse x: Abstand d in mm, senkrechte Achse y: Spannung U in 100 V (y = 2 bedeutet 200 V).',
    scene: sceneOf([0, 5], [0, 10], [{ id: 'sol-1', kind: 'segment', x1: 1, y1: 2, x2: 4, y2: 8 }]),
    tools: ['select', 'segment', 'delete'],
    solution: 'Strecke von (1 | 2) nach (4 | 8)',
    why: 'Bei fester Ladung ist U = Q/C = Q·d/(ε₀·A) = 1,77·10⁻⁸ C · d / (8,85·10⁻¹² As/(Vm) · 0,010 m²) = 200 V je mm. Bei d = 1 mm ist U = 200 V (y = 2), bei d = 4 mm ist U = 800 V (y = 8). Die Punkte liegen auf einer Ursprungsgeraden: Die Spannung ist proportional zum Abstand.',
    fw: 'Die Spannung am Kondensator ist U = Q/C. Wie U vom Plattenabstand abhängt, ergibt sich daraus, wie die Kapazität C vom Abstand abhängt, wenn die Ladung festgehalten wird.',
    instruction: 'Wähle das Werkzeug „Strecke“ und setze Anfangs- und Endpunkt der Strecke:',
  }),
  bar({
    key: 'platten-bar-energien',
    q: 'Ein geladener Plattenkondensator hat die Feldenergie W₀. Man verdoppelt seinen Plattenabstand oder halbiert ihn, und zwar entweder nachdem die Quelle getrennt wurde (Ladung Q bleibt fest) oder bei angeschlossener Quelle (Spannung U bleibt fest). Baue das Säulendiagramm für das Verhältnis W/W₀ in den vier Fällen.',
    categories: ['Q fest, 2d', 'Q fest, d/2', 'U fest, 2d', 'U fest, d/2'],
    data: [2, 0.5, 0.5, 2],
    yMax: 2.5,
    step: 0.5,
    yLabel: 'W / W₀',
    solution: 'Q fest, 2d: 2; Q fest, d/2: 0,5; U fest, 2d: 0,5; U fest, d/2: 2',
    why: 'Bei fester Ladung ist W = Q²/(2C) und C ∝ 1/d, also W ∝ d: doppelter Abstand ergibt W₀·2, halber Abstand W₀/2. Bei fester Spannung ist W = ½·C·U² ∝ 1/d: doppelter Abstand ergibt W₀/2, halber Abstand 2·W₀.',
    fw: 'Die Feldenergie eines Kondensators lässt sich als W = Q²/(2C) oder als W = ½·C·U² schreiben. Welche Form zweckmäßig ist, hängt davon ab, ob Ladung oder Spannung festgehalten wird.',
  }),
  ce({
    key: 'platten-ce-mit-quelle',
    q: 'Ein Plattenkondensator bleibt an einer Spannungsquelle angeschlossen. Ordne jeder Änderung die Wirkung auf Feldstärke E und Plattenladung Q zu.',
    pairs: [
      ['Der Plattenabstand wird verdreifacht.', 'E und Q sinken auf ein Drittel.'],
      ['Die Plattenfläche wird verdoppelt.', 'E bleibt gleich, Q wird doppelt so groß.'],
      ['Die Spannung wird halbiert.', 'E und Q werden halbiert.'],
      ['Abstand und Spannung werden beide halbiert.', 'E und Q bleiben unverändert.'],
    ],
    why: 'Mit E = U/d und Q = C·U = ε₀·A·U/d folgt: Dreifacher Abstand teilt E und Q durch 3. Doppelte Fläche verdoppelt nur Q, nicht E. Halbe Spannung halbiert beide. Halbieren von U und d hebt sich in U/d auf.',
    fw: 'Bei angeschlossener Quelle ist die Spannung vorgegeben, Feldstärke und Ladung stellen sich darauf ein. Für sie gelten E = U/d und Q = ε₀·A·U/d.',
    leftTitle: 'Änderung',
    rightTitle: 'Wirkung',
  }),
  mc({
    key: 'platten-mc-q-fest-e-w',
    q: 'Ein geladener Plattenkondensator ist von der Quelle getrennt. Man zieht die Platten auf das Dreifache ihres Abstands auseinander. Wie ändern sich die Feldstärke zwischen den Platten und die im Feld gespeicherte Energie?',
    right: 'Die Feldstärke bleibt gleich, die Energie wird dreimal so groß.',
    wrong: [
      'Die Feldstärke sinkt auf ein Drittel, die Energie bleibt gleich.',
      'Die Feldstärke wird dreimal so groß, die Energie neunmal so groß.',
      'Die Feldstärke und die Energie bleiben beide gleich.',
    ],
    why: 'Die Ladung Q und die Fläche A bleiben fest, daher bleibt die Flächenladungsdichte σ = Q/A und mit ihr E = σ/ε₀ gleich. Das Feld füllt aber ein dreimal so großes Volumen aus, die Energie wird also dreimal so groß; dasselbe folgt aus W = Q²/(2C) mit C ∝ 1/d.',
    fw: 'An einem Kondensator kann man entweder die Ladung Q festhalten (Quelle getrennt) oder die Spannung U (Quelle angeschlossen). Die Kapazität eines Plattenkondensators ist C = ε₀·A/d.',
  }),
  mc({
    key: 'platten-mc-energieort',
    q: 'Wo ist die Energie eines geladenen Plattenkondensators gespeichert?',
    right: 'Im elektrischen Feld zwischen den Platten (Energiedichte ½·ε₀·E²).',
    wrong: [
      'Gar nicht: Ein Kondensator speichert nur Ladung, aber keine Energie.',
      'Im Metall der Platten als thermische Energie der Elektronen.',
      'Im Zuleitungsdraht, der die Platten mit der Quelle verbindet.',
    ],
    why: 'Die Energie steckt im Feld: Sie ist das Produkt der Energiedichte ½·ε₀·E² und des Feldvolumens A·d. Das Feld ist eine physikalische Größe mit eigener Energie; das zeigt sich zum Beispiel bei elektromagnetischen Wellen, die ohne Ladungen Energie transportieren. Ein Kondensator speichert also nicht nur Ladung, sondern auch Energie.',
    fw: 'Ein geladener Kondensator kann Energie speichern und wieder abgeben. Wo diese Energie sitzt, lässt sich aus der Abhängigkeit von Feldstärke und Volumen erschließen.',
  }),
  mc({
    key: 'platten-mc-arbeit',
    q: 'Man zieht die Platten eines von der Quelle getrennten, geladenen Kondensators auseinander. Woher stammt die zusätzliche Feldenergie?',
    right: 'Aus der Arbeit gegen die Anziehung der entgegengesetzt geladenen Platten.',
    wrong: [
      'Aus der Quelle, die auch nach dem Trennen weiter Ladung nachliefert.',
      'Aus der Wärme der Umgebung, die den Kondensator dabei abkühlt.',
      'Aus der Ladung, die sich beim Auseinanderziehen teilweise in Energie umwandelt.',
    ],
    why: 'Die Platten tragen entgegengesetzte Ladungen und ziehen sich an. Beim Auseinanderziehen muss man gegen diese Kraft Arbeit verrichten, und genau diese Arbeit steigert die Feldenergie. Die Ladung bleibt dabei erhalten, die Quelle ist getrennt.',
    fw: 'Energie entsteht nicht aus dem Nichts, sondern wird umgewandelt oder übertragen. Beim Verändern der Plattenanordnung kommt es darauf an, welche Kräfte dabei wirken und ob eine Quelle angeschlossen ist.',
  }),
  mc({
    key: 'platten-mc-potentialverlauf',
    q: 'Zwischen zwei großen parallelen Platten herrscht ein homogenes Feld (Randeffekte vernachlässigt). Wie verläuft das Potential φ entlang einer Feldlinie?',
    right: 'Linear: Je Strecke ändert es sich um denselben Betrag, die Steigung ist E.',
    wrong: [
      'Quadratisch: Zur positiven Platte hin steigt φ immer schneller an.',
      'Konstant: Weil E überall gleich ist, hat auch φ überall denselben Wert.',
      'Wie 1/x: Nahe der positiven Platte ist es am größten und fällt dann ab.',
    ],
    why: 'Im homogenen Feld ist E = −Δφ/Δx konstant, daher ist die Steigung des φ(x)-Diagramms konstant: Das Potential ist eine lineare Funktion des Ortes. Konstant wäre φ nur ohne Feld; ein 1/x-Verlauf gehört zur Punktladung.',
    fw: 'Die Feldstärke ist der Betrag des Potentialgefälles. Aus der Form des Feldes folgt daher die Form des Potentialverlaufs.',
  }),
  ms({
    key: 'platten-ms-aussagen',
    q: 'Welche Aussagen zum Plattenkondensator treffen zu?',
    right: [
      'Die Kapazität wächst proportional zur Plattenfläche und nimmt mit größerem Abstand ab.',
      'Zwischen den Platten ist das Feld, abgesehen vom Rand, homogen mit E = U/d.',
      'Die Feldstärke zwischen den Platten hängt über E = σ/ε₀ mit der Flächenladungsdichte σ = Q/A zusammen.',
    ],
    wrong: [
      'Die Kapazität sinkt, wenn man die Spannung erhöht.',
      'Die gespeicherte Energie beträgt W = Q·U.',
      'Verdoppelt man die Plattenfläche bei gleichem Abstand, halbiert sich die Kapazität.',
    ],
    why: 'C = ε₀·A/d hängt nur von der Geometrie ab, nicht von der Spannung. Die Energie ist W = ½·Q·U, nicht Q·U, weil die Spannung beim Laden von null aus ansteigt. Doppelte Fläche bedeutet doppelte Kapazität.',
    fw: 'Der Plattenkondensator ist die einfachste Anordnung mit einem homogenen Feld. Seine Kenngrößen ergeben sich aus Geometrie und Ladung.',
  }),
  pm({
    key: 'platten-pm-formeln',
    q: 'Ordne jeder Größe des Plattenkondensators ihren Ausdruck zu.',
    pairs: [
      ['Kapazität', 'C = ε₀·A/d'],
      ['Feldstärke aus Spannung und Abstand', 'E = U/d'],
      ['Energiedichte des Feldes', 'w = ½·ε₀·E²'],
      ['Feldstärke aus der Flächenladungsdichte', 'E = σ/ε₀ mit σ = Q/A'],
    ],
    why: 'Die Kapazität hängt nur von Fläche und Abstand ab. Zwischen den Platten gilt E = U/d. Die Energiedichte ½·ε₀·E² gibt die Energie je Volumen an, und E = σ/ε₀ verbindet Feld und Flächenladung.',
    fw: 'Zum Plattenkondensator gehören Gleichungen für Kapazität, Feldstärke und Energie. Jede Gleichung verknüpft bestimmte Größen und enthält teils die Feldkonstante ε₀.',
  }),
  srt({
    key: 'platten-sort-versuch',
    q: 'Mit einem geladenen Plattenkondensator soll untersucht werden, wie die Spannung vom Plattenabstand abhängt, wenn die Ladung festgehalten wird (ein elektrostatisches Voltmeter ist angeschlossen). Ordne die Schritte des Versuchs in sinnvoller Reihenfolge.',
    inOrder: [
      'Den Kondensator an die Quelle anschließen und aufladen',
      'Die Quelle vom Kondensator trennen',
      'Die Spannung des getrennten Kondensators ablesen (Messwert 1)',
      'Den Plattenabstand vergrößern, ohne die Platten zu berühren',
      'Die Spannung erneut ablesen und mit Messwert 1 vergleichen',
    ],
    why: 'Zuerst wird der Kondensator geladen. Erst nach dem Trennen von der Quelle bleibt die Ladung fest, danach liest man Messwert 1 ab. Erst jetzt ändert man den Abstand und liest erneut ab. Würde man die Platten berühren, entlüde sich der Kondensator.',
    fw: 'Wenn man bei einem Versuch eine Größe festhalten will, muss sie vor der Messung festgelegt sein. Gemessen wird immer vor und nach der gezielten Änderung.',
  }),
)

// ─── Szenario-Gruppen und Generatoren ──────────────────────────────────────────

/**
 * Szenario-Gruppen: Aufgaben derselben Gruppe teilen eine Content-Identität (contentIds), damit
 * höchstens eine davon in einer Runde vorkommt (Regel 0c, uniqueRound.taskContentIds). Die
 * dedupeKeys bleiben verschieden. Jedes Thema behält danach mindestens 12 unabhängige Identitäten.
 */
const SCENARIO_GROUPS: Record<string, string> = {
  // ladung: Elektron und Proton im Wasserstoffatom (Coulomb-Kraft und Vergleich mit der Gravitation)
  [K + 'ladung-wasserstoff-f']: 'j11lk-lb7-szenario-ladung-wasserstoff',
  [K + 'ladung-wasserstoff-grav']: 'j11lk-lb7-szenario-ladung-wasserstoff',
  // potential: Kugel mit +5,0 nC, Punkte bei 10 cm und 40 cm (Spannung und Arbeit)
  [K + 'pot-val-spannung-kugel']: 'j11lk-lb7-szenario-pot-kugel-5nc',
  [K + 'pot-val-arbeit-kugel']: 'j11lk-lb7-szenario-pot-kugel-5nc',
  // platten: geladener, von der Quelle getrennter Kondensator, Platten werden auseinandergezogen
  [K + 'platten-val-auseinanderziehen']: 'j11lk-lb7-szenario-platten-q-fest-auseinander',
  [K + 'platten-mc-q-fest-e-w']: 'j11lk-lb7-szenario-platten-q-fest-auseinander',
  [K + 'platten-mc-arbeit']: 'j11lk-lb7-szenario-platten-q-fest-auseinander',
  [K + 'platten-bar-energien']: 'j11lk-lb7-szenario-platten-q-fest-auseinander',
  // feldstaerke: Feld auf der Mittelsenkrechten zweier betragsgleicher Ladungen (Komponentenzerlegung)
  [K + 'feld-dipol-senkrecht']: 'j11lk-lb7-szenario-feld-mittelsenkrechte',
  [K + 'feld-ms-mittelsenkrechte']: 'j11lk-lb7-szenario-feld-mittelsenkrechte',
}

const withScenarioGroups =
  (gen: Topic['generate']): Topic['generate'] =>
  (rng) => {
    const task = gen(rng)
    const group = task.dedupeKey ? SCENARIO_GROUPS[task.dedupeKey] : undefined
    return group ? { ...task, contentIds: [...(task.contentIds ?? []), group] } : task
  }

export const PHYSIK_J11LK_LB7_NEU_GENERATORS: Record<string, Topic['generate']> = {
  'ph-j11lk-lb7-ladung': withScenarioGroups(ladung),
  'ph-j11lk-lb7-feldstaerke': withScenarioGroups(feldstaerke),
  'ph-j11lk-lb7-linien': withScenarioGroups(linien),
  'ph-j11lk-lb7-potential': withScenarioGroups(potential),
  'ph-j11lk-lb7-platten': withScenarioGroups(platten),
}
