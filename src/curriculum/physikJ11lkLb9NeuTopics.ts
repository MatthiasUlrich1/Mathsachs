/**
 * Physik Gymnasium Sachsen, JGS 11 Leistungskurs, Lernbereich 9: Geladene Teilchen in Feldern.
 * Neu-Aufgabenbanken für bisher leere Themen (händisch formuliert; neu: true / released: false,
 * nur für Prüfer und Entwickler sichtbar).
 *
 * Diese Datei liefert Generatoren für alle IDs in PHYSIK_J11LK_LB9_NEU_TOPIC_IDS:
 *
 *   - ph-j11lk-lb9-efeld        Teilchen im E-Feld (Beschleunigung, Querfeld, Bahngleichung y(x), Austrittswinkel)
 *   - ph-j11lk-lb9-lorentz      Lorentzkraft (F = q·v×B vektoriell, Leiter F = I·l·B, Hall-Effekt quantitativ)
 *   - ph-j11lk-lb9-bahn         Kreisbahn im B-Feld (r = m·v/(q·B), Umlaufzeit, Schraubenbahn, Impuls aus der Spur)
 *   - ph-j11lk-lb9-anwendung    Massenspektrometer mit Wien-Filter, Isotope, Zyklotron
 *
 * Handgeschriebenes Geschwister (physik11lk.ts, laut Gliederung im selben Lernbereich):
 * ph-j11lk-lb9-teilchen (zwei allgemeine Aufgaben: Richtung der Lorentzkraft als Einfachauswahl und
 * F = q·v·B mit ganzzahligen Werten). Diese Fragen kommen hier nicht vor.
 *
 * Abgrenzung (nur gelesen, nichts geändert):
 * - Grundkurs-Gegenstück: physikJ11gkLb4NeuTopics.ts (ph-j11gk-lb4-kraft, -ev, -lorentz „Lorentzkraft
 *   (Einblick)“, -bahn „Bahnformen“, -millikan, -ablenkung, -anwendung „Technische Anwendungen“) und das
 *   handgeschriebene ph-j11gk-lb4-efeld (physik11gk.ts); außerdem physikJ11gkLbwNeuTopics.ts. Dort
 *   vorkommende Szenarien und Zahlen werden hier nicht verwendet, u. a. Elektron mit 3,0·10⁶ m/s und
 *   0,20 T, Leiterstück 8,0 cm / 5,0 A / 0,30 T, Fadenstrahlrohr 1,0·10⁷ m/s und 1,0 mT, Proton
 *   5,0·10⁶ m/s und 0,50 T, Kondensator 500 V / 100 V / 5,0 cm / 2,0 cm, Wien-Filter 600 V / 3,0 cm /
 *   40 mT, Neon-Ionen mit 2,0 kV und 0,20 T, Chlor-Isotope, Zyklotron-Proton mit 1,5 T, Hall-Sensor
 *   20 mT / 50 mT. Leistungskurs: Herleitungen, Vektoren (Kreuzprodukt), Winkel zwischen v und B,
 *   Bahngleichung y(x) mit Austrittswinkel, Hall-Spannung mit n, e und d,
 *   Isotopentrennung mit Wien-Filter, Zyklotron-Endenergie.
 * - LB11 (physikJ11lkLb11NeuTopics.ts, Thema auswertung) behandelt das Fadenstrahlrohr (r² über U,
 *   e/m aus der Steigung). Hier kommt weder das Fadenstrahlrohr noch eine e/m-Bestimmung vor; das
 *   Thema bahn bleibt bei der reinen Bahnphysik (Radius, Umlaufzeit, Schraubenbahn, Spuren).
 * - Innerhalb der Oberstufe: physikJ11lkLb5NeuTopics.ts (Kreisbewegung allgemein),
 *   physikJ11lkLb7NeuTopics.ts (E-Feld selbst: Coulomb, Potential, Kondensator) und
 *   physikJ11lkLb8NeuTopics.ts (Magnetfeld selbst, Hallsonde nur als Messgerät für B).
 * - Sek I: physikK9Lb1NeuTopics.ts (Elektronik, Elektronenstrahl), physikK10Lb2NeuTopics.ts.
 *
 * Konventionen:
 * - Konstanten stehen in jeder Rechenaufgabe: e = 1,602·10⁻¹⁹ C, m_e = 9,11·10⁻³¹ kg,
 *   m_p = 1,673·10⁻²⁷ kg, 1 u = 1,661·10⁻²⁷ kg. Eingaben ohne Exponenten: Einheitenvorsätze (km/s, fN,
 *   µV, mN, MHz, cm, mm) oder „in 10¹¹ C/kg“ als Teil der Einheit. Toleranz etwa 1,5 % des Sollwerts.
 * - Nichtrelativistisch gerechnet (Geschwindigkeiten höchstens einige Prozent der Lichtgeschwindigkeit).
 * - Richtungsfragen: Blick von vorn auf die Zeichenebene, x nach rechts, y nach oben, z auf den
 *   Betrachter zu („heraus“, ⊙), „hinein“ = vom Betrachter weg (⊗). Rechtssystem x × y = z. Die
 *   Lorentzkraft ist F = q·(v × B); jede Richtungsaufgabe wurde unabhängig mit dieser Gleichung geprüft.
 *   Stromrichtung ist stets die technische (von Plus nach Minus).
 * - Vektoraufgaben liegen auf ganzzahligem Gitter („1 Kästchen entspricht …“ in der Aufgabe); das
 *   Gitter beschriftet die Achsen nur mit x/y, Größen und Einheiten stehen in der Frage.
 * - Rechenanteil: Rechnen zählt valueTask, Voltmeter (meterReadTask) und Zahlengeraden/Säulen mit
 *   Rechenwerten; Konstruktionsaufgaben (Pfeile, Mittelpunkte, Kreise) zählen nicht dazu.
 * - Niveau-Grenzfälle (im Bericht genannt): Steigung der Parabel als Ableitung (Tangente am Plattenende),
 *   Hall-Spannung mit Ladungsträgerdichte, Zyklotron-Endenergie E = (q·B·R)²/(2m).
 *
 * Regeln (docs/PHYSIK-GYM-AUSBAU-PLAN.md, physik-agent-regeln, physik-content-auftrag-p6.md):
 * - Alles bleibt neu: true / released: false; freigegebene Generatoren werden nicht angefasst.
 *   HAND_WRITTEN gewinnt bei Überschneidung.
 * - Mindestens 12 unabhängige Identitäten je Thema (SCENARIO_GROUPS), eigener dedupeKey je Aufgabe
 *   (Präfix ph:j11lkn:), Einfachauswahl höchstens 35 %, Rechnen höchstens 50 %.
 * - Das vor dem Prüfen sichtbare Fachwissen nennt nie die konkrete Antwort.
 * Prüfen: npx vitest run physikNeuQuality -t "J11LK LB9:"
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

export const PHYSIK_J11LK_LB9_NEU_TOPIC_IDS: readonly string[] = [
  'ph-j11lk-lb9-efeld',
  'ph-j11lk-lb9-lorentz',
  'ph-j11lk-lb9-bahn',
  'ph-j11lk-lb9-anwendung',
]

// ─── lokale Helfer (nur in dieser Datei) ──────────────────────────────────────

/** dedupeKey-Präfix dieser Datei (Oberstufe, Leistungskurs 11, Lernbereich 9, Neu-Bank). */
const K = 'ph:j11lkn:lb9-'

/** Einheitlicher Blickhinweis für alle Richtungsaufgaben. */
const BLICK =
  'Du blickst von vorn auf die Zeichenebene (x nach rechts, y nach oben); „heraus“ zeigt auf dich zu, „hinein“ von dir weg.'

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

/** Mehrfachauswahl; die Reihenfolge der Aussagen wird je Seed gemischt. */
const ms =
  (s: MsSpec) =>
  (rng: Rng): Task =>
    multiSelectTask({
      question: s.q,
      choices: shuffled(rng, [...s.right, ...s.wrong]),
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
  /** Lösungstext, falls „Wert Einheit“ ungünstig klingt (z. B. bei „10¹¹ C/kg“). */
  sol?: string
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
      solution: s.sol ?? (s.unit ? `${de(s.value)} ${s.unit}` : de(s.value)),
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

/** Voltmeter auf einen berechneten Wert einstellen (meterReadTask, Modus „set“). */
const meterSet =
  (s: MeterSpec) =>
  (): Task =>
    withFw(
      meterReadTask({
        question: s.q,
        instrument: 'voltmeter',
        mode: 'set',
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

// ─── ph-j11lk-lb9-efeld: Beschleunigung, Querfeld, Bahngleichung y(x), Austrittswinkel ──

const efeld: Topic['generate'] = mixedVariants(
  val({
    key: 'efeld-proton-v',
    q: 'Ein Proton wird im Vakuum aus der Ruhe durch die Spannung 4,5 kV beschleunigt. Welche Geschwindigkeit hat es danach? Rechne nichtrelativistisch und gib das Ergebnis in km/s an (e = 1,602·10⁻¹⁹ C, m_p = 1,673·10⁻²⁷ kg).',
    value: 928.3,
    unit: 'km/s',
    eps: 14,
    why: 'Die Spannung U = 4,5 kV liefert die kinetische Energie e·U. Aus e·U = ½·m_p·v² folgt v = √(2·e·U/m_p) = √(2 · 1,602·10⁻¹⁹ C · 4500 V / 1,673·10⁻²⁷ kg) ≈ 9,28·10⁵ m/s = 928 km/s. Das sind nur etwa 0,3 % der Lichtgeschwindigkeit; die klassische Rechnung genügt.',
    fw: 'Beim Durchlaufen der Spannung U nimmt ein Teilchen der Ladung q die Energie q·U auf, die zur kinetischen Energie ½·m·v² wird. Bei Geschwindigkeiten weit unter der Lichtgeschwindigkeit darf man mit der klassischen Formel rechnen.',
  }),
  srt({
    key: 'efeld-sort-herleitung',
    q: 'Ein Teilchen der Ladung q und der Masse m fliegt mit der Geschwindigkeit v₀ in x-Richtung mittig in einen Plattenkondensator ein (Feldstärke E senkrecht dazu, Randeffekte vernachlässigt). Ordne die Schritte der Herleitung der Bahngleichung y(x) in sinnvoller Reihenfolge.',
    inOrder: [
      'Kräfte festlegen: In x-Richtung wirkt keine Kraft, in y-Richtung F = q·E.',
      'Bewegungsgleichungen aufstellen: x = v₀·t und y = ½·(q·E/m)·t².',
      'Die Zeit aus der x-Gleichung ausdrücken: t = x/v₀.',
      'Diese Zeit in die y-Gleichung einsetzen.',
      'Ergebnis: y = q·E/(2·m·v₀²) · x², eine Parabel.',
    ],
    why: 'Zuerst trennt man die Bewegung in zwei Richtungen: kräftefrei in x, beschleunigt in y. Dann stehen beide Bewegungsgleichungen mit der gemeinsamen Zeit t da. Die Zeit wird aus der x-Gleichung gewonnen und in die y-Gleichung eingesetzt. So entsteht y als Funktion von x: eine Parabel mit dem Scheitel am Eintrittspunkt, die zur Richtung der Feldkraft hin gekrümmt ist.',
    fw: 'Bei einer überlagerten Bewegung betrachtet man die Richtungen getrennt: Längs einer kräftefreien Richtung ist die Bewegung gleichförmig, längs einer wirkenden Kraft gleichmäßig beschleunigt. Die Bahngleichung entsteht, indem man die gemeinsame Zeit aus den beiden Bewegungsgleichungen eliminiert.',
  }),
  mc({
    key: 'efeld-mc-bahngleichung',
    q: 'Elektronen werden zuerst aus der Ruhe mit der Spannung U_B beschleunigt und fliegen dann mittig in einen Plattenkondensator (Plattenabstand d, Spannung U). Welche Gleichung beschreibt ihre Bahn y(x) im Kondensator, wenn x die Strecke seit dem Eintritt ist?',
    right: 'y = U·x² / (4·U_B·d), unabhängig von Masse und Ladung',
    wrong: [
      'y = U·x² / (2·U_B·d), mit dem Faktor 2 im Nenner',
      'y = U·x / (4·U_B·d), also eine Gerade durch den Eintrittspunkt',
      'y = U_B·x² / (4·U·d), mit vertauschten Spannungen',
    ],
    why: 'Mit E = U/d und v₀² = 2·e·U_B/m wird aus y = e·E/(2·m·v₀²) · x² der Ausdruck y = e·(U/d)/(2·m·2·e·U_B/m) · x² = U·x²/(4·U_B·d). Masse und Ladung kürzen sich: Alle Teilchen mit gleicher Beschleunigungsspannung laufen auf derselben Bahn.',
    fw: 'Die Beschleunigungsspannung legt über q·U_B = ½·m·v₀² die Eintrittsgeschwindigkeit fest. Im Kondensator herrscht das homogene Feld E = U/d, und die Bahn folgt aus der Parabelgleichung für ein Querfeld.',
  }),
  val({
    key: 'efeld-ablenkung-austritt',
    q: 'Elektronen werden aus der Ruhe mit 1,20 kV beschleunigt und fliegen mittig in einen Plattenkondensator (Länge 6,0 cm, Plattenabstand 1,5 cm, Spannung 90 V). Wie weit sind sie beim Verlassen des Kondensators von der Mittelachse abgelenkt? Gib das Ergebnis in mm an.',
    value: 4.5,
    unit: 'mm',
    eps: 0.07,
    why: 'Am Plattenende (x = l) gilt y = U·l²/(4·U_B·d) = 90 V · (0,060 m)² / (4 · 1200 V · 0,015 m) = 0,324 / 72 m = 4,5·10⁻³ m = 4,5 mm. Masse und Ladung des Elektrons kürzen sich heraus. Die Platten werden nicht getroffen, denn die Ablenkung ist kleiner als der halbe Plattenabstand von 7,5 mm.',
    fw: 'Nach dem Beschleunigen gilt q·U_B = ½·m·v₀². Im Kondensator herrscht das homogene Feld E = U/d; in Flugrichtung bewegt sich das Teilchen gleichförmig, quer dazu gleichmäßig beschleunigt.',
  }),
  ce({
    key: 'efeld-ce-zeitverlauf',
    q: 'Ein Teilchen fliegt zur Zeit t = 0 mit der Geschwindigkeit v₀ in x-Richtung in ein homogenes Querfeld ein (Kraft in y-Richtung, Schwerkraft vernachlässigt). Ordne jeder Größe ihren zeitlichen Verlauf im Feld zu.',
    pairs: [
      ['Geschwindigkeitskomponente v_x', 'Bleibt konstant.'],
      ['Geschwindigkeitskomponente v_y', 'Wächst proportional zu t.'],
      ['Ablenkung y', 'Wächst proportional zu t².'],
      ['Kinetische Energie', 'Wächst, ist aber nicht proportional zu t².'],
    ],
    why: 'In x-Richtung wirkt keine Kraft, also bleibt v_x = v₀. In y-Richtung ist die Beschleunigung a = q·E/m konstant: v_y = a·t und y = ½·a·t². Die kinetische Energie ½·m·(v₀² + a²·t²) enthält zusätzlich den Anfangsterm ½·m·v₀²; sie ist deshalb nicht proportional zu t², sondern wächst von diesem Anfangswert aus.',
    fw: 'In einem homogenen Feld ist die Kraft nach Betrag und Richtung konstant. Man betrachtet jede Richtung getrennt mit den Gesetzen der Kinematik und setzt für die Energie den Betrag der Gesamtgeschwindigkeit ein.',
    leftTitle: 'Größe',
    rightTitle: 'Verlauf',
  }),
  val({
    key: 'efeld-winkel-protonen',
    q: 'Protonen werden aus der Ruhe mit 3,0 kV beschleunigt und fliegen mittig in einen Plattenkondensator (Länge 8,0 cm, Plattenabstand 2,0 cm, Spannung 150 V). Unter welchem Winkel zur ursprünglichen Flugrichtung verlassen sie den Kondensator? Gib das Ergebnis in ° an.',
    value: 5.71,
    unit: '°',
    eps: 0.09,
    why: 'Es gilt tan α = v_y / v_x = (q·E/m)·(l/v₀) / v₀ = q·U·l / (m·d·v₀²). Mit v₀² = 2·q·U_B/m wird daraus tan α = U·l/(2·U_B·d) = 150 V · 0,080 m / (2 · 3000 V · 0,020 m) = 0,10, also α = arctan 0,10 ≈ 5,71°. Masse und Ladung kürzen sich auch hier.',
    fw: 'Der Austrittswinkel α folgt aus dem Verhältnis der Geschwindigkeitskomponenten: tan α = v_y / v_x. Dabei bleibt v_x = v₀ konstant, während v_y mit der Zeit im Feld wächst.',
  }),
  val({
    key: 'efeld-max-spannung',
    q: 'Elektronen werden mit 1,5 kV beschleunigt und fliegen mittig in einen Plattenkondensator (Länge 5,0 cm, Plattenabstand 2,0 cm). Bis zu welcher Spannung am Kondensator verlassen sie ihn noch, ohne eine Platte zu berühren? Gib das Ergebnis in V an.',
    value: 480,
    unit: 'V',
    eps: 7,
    why: 'Die Elektronen streifen eine Platte, wenn ihre Ablenkung am Plattenende den halben Plattenabstand erreicht: y = U·l²/(4·U_B·d) = d/2. Daraus folgt U = 2·U_B·d²/l² = 2 · 1500 V · (0,020 m)² / (0,050 m)² = 480 V. Bei größerer Spannung treffen sie schon im Kondensator auf eine Platte.',
    fw: 'Ein mittig eintretendes Teilchen kann den Kondensator nur verlassen, wenn seine Ablenkung am Plattenende höchstens den halben Plattenabstand beträgt. Die Ablenkung am Ende erhält man aus der Bahngleichung bei x = l.',
  }),
  meterSet({
    key: 'efeld-meter-ablenkspannung',
    q: 'Elektronen werden mit 900 V beschleunigt und fliegen mittig durch einen Plattenkondensator (Länge 6,0 cm, Plattenabstand 1,0 cm). Sie sollen den Kondensator 2,0 mm neben der Mittelachse verlassen. Stelle das Voltmeter an den Platten auf die dafür nötige Spannung ein.',
    min: 0,
    max: 30,
    majorStep: 5,
    minorStep: 1,
    unit: 'V',
    value: 20,
    range: 'Messbereich 0 … 30 V',
    solution: '20 V',
    why: 'Die Bahngleichung bei x = l lautet y = U·l²/(4·U_B·d). Nach U aufgelöst: U = 4·U_B·d·y/l² = 4 · 900 V · 0,010 m · 0,0020 m / (0,060 m)² = 0,072 / 0,0036 V = 20 V.',
    fw: 'Die Ablenkung am Plattenende wächst proportional zur Ablenkspannung und nimmt mit der Beschleunigungsspannung ab. Aus der Bahngleichung für x = l lässt sich die Spannung bestimmen, die zu einer gewünschten Ablenkung gehört.',
  }),
  nl({
    key: 'efeld-nl-ablenkung',
    q: 'Ein Teilchenstrahl tritt bei x = 0 in einen Ablenkkondensator ein, die Flugachse ist y = 0. Bei x = 2 cm beträgt die Ablenkung 2,0 mm. Auf welchen Wert (in mm) ist der Strahl bei den angegebenen Strecken x seit dem Eintritt abgelenkt?',
    min: 0,
    max: 15,
    step: 3,
    labelEvery: 1,
    snap: 0.5,
    items: [
      { id: 'a', label: '1 cm', value: 0.5 },
      { id: 'b', label: '3 cm', value: 4.5 },
      { id: 'c', label: '4 cm', value: 8 },
      { id: 'd', label: '5 cm', value: 12.5 },
    ],
    solution: '1 cm: 0,5 mm; 3 cm: 4,5 mm; 4 cm: 8,0 mm; 5 cm: 12,5 mm',
    why: 'Die Ablenkung wächst mit dem Quadrat der Strecke: y = k·x². Aus 2,0 mm bei 2 cm folgt k = 0,50 mm/cm². Damit ergeben sich 0,5 mm bei 1 cm, 4,5 mm bei 3 cm, 8,0 mm bei 4 cm und 12,5 mm bei 5 cm. Bei doppelter Strecke ist die Ablenkung viermal so groß, nicht doppelt.',
    fw: 'Im homogenen Querfeld bewegt sich das Teilchen in Flugrichtung gleichförmig und quer dazu gleichmäßig beschleunigt. Aus einem bekannten Bahnpunkt lässt sich die Konstante der Bahngleichung bestimmen und damit jeder andere Punkt der Bahn.',
    instruction: 'Ziehe jede Streckenmarke an die Stelle der Zahlengeraden, die der Ablenkung in mm entspricht.',
  }),
  ce({
    key: 'efeld-ce-aenderungen',
    q: 'Elektronen werden mit der Spannung U_B beschleunigt und fliegen mittig durch einen Ablenkkondensator. Ordne jeder Änderung (alles andere bleibt gleich) die Wirkung auf die Ablenkung am Plattenende zu.',
    pairs: [
      ['Die Spannung U am Kondensator wird verdoppelt.', 'Die Ablenkung wird doppelt so groß.'],
      ['Die Plattenlänge l wird verdoppelt.', 'Die Ablenkung wird viermal so groß.'],
      ['Die Beschleunigungsspannung U_B wird vervierfacht.', 'Die Ablenkung sinkt auf ein Viertel.'],
      ['Der Plattenabstand d wird verdoppelt.', 'Die Ablenkung halbiert sich.'],
    ],
    why: 'Am Plattenende gilt y = U·l²/(4·U_B·d). Die Ablenkung ist proportional zu U und zu l², aber umgekehrt proportional zu U_B und zu d. Verdoppelte Länge ergibt deshalb den Faktor 4, vervierfachte Beschleunigungsspannung den Faktor ¼.',
    fw: 'Man liest die Abhängigkeiten aus der Bahngleichung ab und setzt dazu x = l. Dabei gilt E = U/d, und die Eintrittsgeschwindigkeit wird durch die Beschleunigungsspannung festgelegt.',
    leftTitle: 'Änderung',
    rightTitle: 'Wirkung auf die Ablenkung',
  }),
  ms({
    key: 'efeld-ms-parabelbahn',
    q: 'Ein Teilchen fliegt senkrecht zu den Feldlinien in ein homogenes elektrisches Feld ein (Vakuum, Schwerkraft vernachlässigt). Welche Aussagen über seine Bewegung im Feld sind richtig?',
    right: [
      'Die Geschwindigkeitskomponente in Flugrichtung bleibt konstant.',
      'Die Bahn ist ein Stück einer Parabel und kein Kreisbogen.',
      'Die kinetische Energie nimmt zu, weil das Feld Arbeit verrichtet.',
    ],
    wrong: [
      'Der Betrag der Geschwindigkeit bleibt konstant, nur ihre Richtung ändert sich.',
      'Die Kraft dreht sich mit dem Teilchen und steht immer senkrecht zur Bahn.',
      'Die Bahn hängt nicht vom Vorzeichen der Ladung ab.',
    ],
    why: 'Im homogenen Feld ist die Kraft F = q·E konstant nach Betrag und Richtung: Quer zur Flugrichtung beschleunigt sie gleichmäßig, in Flugrichtung bleibt v₀ erhalten. Das ergibt eine Parabel, und weil die Kraft eine Komponente in Bewegungsrichtung hat, wächst die kinetische Energie. Das Vorzeichen der Ladung bestimmt, zu welcher Platte hin die Bahn gekrümmt ist.',
    fw: 'Im homogenen Feld ist die Kraft F = q·E nach Betrag und Richtung konstant. Daraus ergibt sich dieselbe Art von Bewegung wie beim waagerechten Wurf im Schwerefeld.',
  }),
  pm({
    key: 'efeld-pm-groessen',
    q: 'Ein Teilchen der Ladung q und der Masse m fliegt mit v₀ senkrecht in das Feld eines Plattenkondensators (Spannung U, Abstand d, Länge l). Ordne jeder Größe ihren Ausdruck zu.',
    pairs: [
      ['Querbeschleunigung a', 'a = q·U/(m·d)'],
      ['Flugzeit im Kondensator', 't = l/v₀'],
      ['Ablenkung am Plattenende', 'y = q·U·l²/(2·m·d·v₀²)'],
      ['Tangens des Austrittswinkels', 'tan α = q·U·l/(m·d·v₀²)'],
    ],
    why: 'Die Querbeschleunigung folgt aus F = q·E = q·U/d und dem zweiten newtonschen Gesetz. In Flugrichtung ist die Bewegung gleichförmig, also t = l/v₀. Einsetzen in y = ½·a·t² liefert die Ablenkung, und tan α = v_y/v₀ = a·t/v₀ ergibt den Austrittswinkel.',
    fw: 'Für das Querfeld gelten Beziehungen aus der Kinematik: gleichförmige Bewegung in Flugrichtung, gleichmäßig beschleunigte quer dazu. Man verknüpft beide über die Zeit, die das Teilchen im Feld verbringt.',
  }),
  mc({
    key: 'efeld-mc-energie',
    q: 'Ein positiv geladenes Teilchen fliegt senkrecht zu den Feldlinien durch einen Plattenkondensator und wird zur negativen Platte hin abgelenkt. Was gilt für seine kinetische Energie nach dem Austritt im Vergleich zum Eintritt?',
    right: 'Sie ist größer, denn die Feldkraft verrichtet längs der Ablenkung Arbeit.',
    wrong: [
      'Sie ist unverändert, denn die Feldkraft ändert nur die Richtung der Geschwindigkeit.',
      'Sie ist kleiner, denn die Ablenkung zur Seite kostet das Teilchen Bewegungsenergie.',
      'Sie ist größer, aber nur der Anteil in Flugrichtung ist gewachsen.',
    ],
    why: 'Die Feldkraft zeigt zur negativen Platte, und das Teilchen verschiebt sich in diese Richtung. Deshalb verrichtet sie Arbeit W = q·E·y > 0 und erhöht die kinetische Energie. Die Komponente v_x bleibt dabei konstant; es wächst die Quergeschwindigkeit v_y. Beim Magnetfeld dagegen steht die Kraft senkrecht zur Bahn.',
    fw: 'Eine Kraft verrichtet Arbeit, wenn sich ihr Angriffspunkt in oder gegen die Kraftrichtung verschiebt. Die Arbeit ändert die kinetische Energie des Körpers.',
  }),
  click({
    key: 'efeld-click-parabel',
    q: 'Ein Teilchen tritt bei O (0 | 0) in ein homogenes Querfeld ein. Seine Bahn ist eine Parabel mit dem Scheitel in O; bei x = 3 cm ist das Teilchen um y = 1 cm abgelenkt. Tippe die Bahnpunkte bei x = 6 cm und bei x = 9 cm an (waagerecht: Weg in Flugrichtung, senkrecht: Ablenkung, 1 Kästchen entspricht 1 cm).',
    points: [
      { x: 6, y: 4 },
      { x: 9, y: 9 },
    ],
    xRange: [0, 10],
    yRange: [0, 10],
    markers: [
      { x: 0, y: 0, label: 'O' },
      { x: 3, y: 1, label: 'gegeben' },
    ],
    solution: 'Punkte (6 | 4) und (9 | 9)',
    why: 'Bei einer Parabel y = k·x² folgt aus (3 | 1) die Konstante k = 1/9 cm⁻¹. Bei x = 6 cm ist y = 36/9 = 4 cm, bei x = 9 cm ist y = 81/9 = 9 cm. Doppelte Strecke bedeutet vierfache, dreifache Strecke neunfache Ablenkung.',
    fw: 'Im homogenen Querfeld wächst die Ablenkung mit dem Quadrat der Strecke in Flugrichtung. Die Bahnpunkte liegen deshalb nicht auf einer Geraden, sondern auf einer Parabel.',
    instruction: 'Tippe nacheinander die beiden gesuchten Punkte im Koordinatensystem an:',
  }),
  click({
    key: 'efeld-click-schirm',
    q: 'Elektronen fliegen bei O (0 | 0) in einen Ablenkkondensator ein, dessen Platten von x = 0 bis x = 4 reichen. Am Plattenende A (4 | 1) sind sie um 1 Kästchen von der Flugachse y = 0 abgelenkt. Danach fliegen sie geradlinig weiter zu einem Leuchtschirm bei x = 12. Tippe den Auftreffpunkt auf dem Schirm an (1 Kästchen entspricht 1 cm).',
    points: [{ x: 12, y: 5 }],
    xRange: [0, 13],
    yRange: [0, 7],
    markers: [
      { x: 0, y: 0, label: 'O' },
      { x: 4, y: 1, label: 'A' },
    ],
    solution: 'Auftreffpunkt (12 | 5)',
    why: 'Am Plattenende hat die Bahntangente die Steigung tan α = 2·y(l)/l = 2 · 1/4 = 1/2. Die Gerade nach dem Kondensator geht deshalb scheinbar von der Plattenmitte (2 | 0) aus: Bei x = 12 ist y = (12 − 2) · 1/2 = 5. Die Verbindung O–A mit der Steigung 1/4 würde dagegen nur y = 3 liefern; sie ist nicht die Flugrichtung.',
    fw: 'Nach dem Verlassen des Kondensators wirkt keine Kraft mehr, das Teilchen fliegt geradlinig weiter. Im Feld ist die Bahn eine Parabel y = k·x² mit dem Scheitel am Eintrittspunkt; ihre Steigung lässt sich mit der Ableitung bestimmen.',
    instruction: 'Tippe den Auftreffpunkt auf dem Leuchtschirm im Koordinatensystem an:',
  }),
  ms({
    key: 'efeld-ms-vergleich',
    q: 'Ein Proton und ein α-Teilchen (Ladung +2e, Masse etwa 4·m_p) treten mit derselben Geschwindigkeit v₀ senkrecht in dasselbe Querfeld ein (gleiche Platten, gleiche Spannung). Welche Aussagen sind richtig?',
    right: [
      'Beide Teilchen werden zur negativen Platte hin abgelenkt.',
      'Die Querbeschleunigung des Protons ist doppelt so groß wie die des α-Teilchens.',
      'Beide Teilchen brauchen für die Plattenlänge dieselbe Zeit.',
    ],
    wrong: [
      'Das α-Teilchen wird stärker abgelenkt, weil seine Ladung doppelt so groß ist.',
      'Das α-Teilchen verlässt den Kondensator früher, weil es schwerer ist.',
      'Beide erfahren dieselbe Ablenkung, weil nur die Geschwindigkeit zählt.',
    ],
    why: 'Beide Teilchen sind positiv geladen. Die Querbeschleunigung ist a = q·E/m: Für das Proton e·E/m_p, für das α-Teilchen 2e·E/(4·m_p) = e·E/(2·m_p), also nur die Hälfte. Da v₀ gleich ist, ist auch die Flugzeit l/v₀ gleich; die Ablenkung ½·a·t² ist beim Proton doppelt so groß.',
    fw: 'Die Querbeschleunigung eines Teilchens im Feld folgt aus F = q·E und dem zweiten newtonschen Gesetz. Die Flugzeit im Kondensator ergibt sich aus der Bewegung in Flugrichtung; beides zusammen bestimmt die Ablenkung.',
  }),
)

// ─── ph-j11lk-lb9-lorentz: F = q·v×B, Leiter, Hall-Effekt ───────────────────────

const lorentz: Topic['generate'] = mixedVariants(
  val({
    key: 'lorentz-winkel-proton',
    q: 'Ein Proton fliegt mit v = 2,4·10⁶ m/s unter dem Winkel 30° zu den Feldlinien eines homogenen Magnetfeldes der Flussdichte 0,35 T. Wie groß ist der Betrag der Lorentzkraft? Gib das Ergebnis in fN an (1 fN = 10⁻¹⁵ N; e = 1,602·10⁻¹⁹ C).',
    value: 67.3,
    unit: 'fN',
    eps: 1,
    why: 'F = e·v·B·sin φ = 1,602·10⁻¹⁹ C · 2,4·10⁶ m/s · 0,35 T · sin 30° = 1,602·10⁻¹⁹ · 2,4·10⁶ · 0,35 · 0,5 N ≈ 6,73·10⁻¹⁴ N = 67,3 fN. Nur die Komponente v·sin 30° senkrecht zum Feld trägt bei.',
    fw: 'Nur die Komponente der Geschwindigkeit senkrecht zum Magnetfeld erzeugt eine Lorentzkraft. Im Betrag gilt F = |q|·v·B·sin φ, wobei φ der Winkel zwischen v und B ist.',
  }),
  val({
    key: 'lorentz-vektor-betrag',
    q: 'Ein Elektron hat die Geschwindigkeit v = (3,0 | 4,0 | 0)·10⁶ m/s, das Magnetfeld ist B = (0 | 0 | 0,50 T). Bestimme zuerst das Kreuzprodukt v × B und gib dann den Betrag der Lorentzkraft in fN an (1 fN = 10⁻¹⁵ N; e = 1,602·10⁻¹⁹ C).',
    value: 400.5,
    unit: 'fN',
    eps: 6,
    why: 'v × B = (v_y·B_z − 0 | 0 − v_x·B_z | 0) = (4,0·10⁶ · 0,50 | −3,0·10⁶ · 0,50 | 0) T·m/s = (2,0·10⁶ | −1,5·10⁶ | 0) T·m/s. Der Betrag ist √(2,0² + 1,5²)·10⁶ = 2,5·10⁶ T·m/s. Damit F = e · 2,5·10⁶ T·m/s ≈ 4,0·10⁻¹³ N = 400 fN. Das Vorzeichen der Ladung legt nur die Richtung fest.',
    fw: 'Die Lorentzkraft ist F = q·(v × B). Das Kreuzprodukt hat die Komponenten (v_y·B_z − v_z·B_y | v_z·B_x − v_x·B_z | v_x·B_y − v_y·B_x); sein Betrag ist |v|·|B|·sin φ.',
  }),
  val({
    key: 'lorentz-leiter-winkel',
    q: 'Ein gerader Draht der Länge 25 cm führt den Strom 12 A und liegt unter 30° zu den Feldlinien eines homogenen Magnetfeldes der Flussdichte 40 mT (1 mT = 10⁻³ T). Wie groß ist die Kraft auf den Draht? Gib das Ergebnis in mN an.',
    value: 60,
    unit: 'mN',
    eps: 0.9,
    why: 'F = I·l·B·sin φ = 12 A · 0,25 m · 0,040 T · sin 30° = 12 · 0,25 · 0,040 · 0,5 N = 0,060 N = 60 mN. Würde der Draht senkrecht zum Feld liegen, wäre die Kraft doppelt so groß.',
    fw: 'Auf einen stromdurchflossenen geraden Leiter im Magnetfeld wirkt die Kraft F = I·l·B·sin φ, wobei φ der Winkel zwischen Leiter (Stromrichtung) und Feld ist. Sie steht senkrecht auf Leiter und Feld.',
  }),
  val({
    key: 'lorentz-hall-kupfer',
    q: 'Durch eine Kupferfolie der Dicke 50 µm fließt der Strom 10 A; die Folie steht senkrecht in einem Magnetfeld der Flussdichte 0,50 T. Die Dichte der Leitungselektronen in Kupfer beträgt n = 8,5·10²⁸ m⁻³. Welche Hall-Spannung entsteht quer zur Stromrichtung? Gib das Ergebnis in µV an (1 µV = 10⁻⁶ V; e = 1,602·10⁻¹⁹ C).',
    value: 7.34,
    unit: 'µV',
    eps: 0.11,
    why: 'U_H = B·I/(n·e·d) = 0,50 T · 10 A / (8,5·10²⁸ m⁻³ · 1,602·10⁻¹⁹ C · 50·10⁻⁶ m) = 5 / (6,81·10⁵) V ≈ 7,34·10⁻⁶ V = 7,34 µV. Wegen der riesigen Ladungsträgerdichte ist die Hall-Spannung bei Metallen sehr klein.',
    fw: 'Die Hall-Spannung entsteht, weil die Lorentzkraft die Ladungsträger zur Seite lenkt, bis das aufgebaute elektrische Feld die Lorentzkraft kompensiert. Aus diesem Gleichgewicht folgt U_H = B·I/(n·e·d) mit der Foliendicke d in Feldrichtung.',
  }),
  val({
    key: 'lorentz-hall-dichte',
    q: 'Durch eine Goldfolie der Dicke 40 µm fließt der Strom 15 A; die Folie steht senkrecht in einem Magnetfeld der Flussdichte 0,80 T. Quer zur Stromrichtung misst man die Hall-Spannung 31,7 µV. Wie groß ist die Dichte n der Leitungselektronen? Gib das Ergebnis in 10²⁸ m⁻³ an (1 µV = 10⁻⁶ V; e = 1,602·10⁻¹⁹ C).',
    value: 5.91,
    unit: '10²⁸ m⁻³',
    sol: '5,91·10²⁸ m⁻³',
    eps: 0.09,
    why: 'Aus U_H = B·I/(n·e·d) folgt n = B·I/(e·d·U_H) = 0,80 T · 15 A / (1,602·10⁻¹⁹ C · 40·10⁻⁶ m · 31,7·10⁻⁶ V) = 12 / (2,03·10⁻²⁸) m⁻³ ≈ 5,9·10²⁸ m⁻³. Das entspricht etwa einem Leitungselektron je Goldatom.',
    fw: 'Aus der Hall-Spannung U_H = B·I/(n·e·d) lässt sich bei bekannter Stromstärke, Flussdichte und Foliendicke die Dichte der Ladungsträger bestimmen. Man löst die Gleichung dazu nach n auf.',
  }),
  meterSet({
    key: 'lorentz-meter-hall-silicium',
    q: 'Ein Hall-Plättchen aus dotiertem Silicium (Dicke 0,50 mm, Ladungsträgerdichte n = 2,5·10²¹ m⁻³) wird vom Strom 5,0 mA durchflossen und steht senkrecht in einem Magnetfeld der Flussdichte 80 mT. Stelle das Millivoltmeter auf die zu erwartende Hall-Spannung ein (e = 1,602·10⁻¹⁹ C).',
    min: 0,
    max: 5,
    majorStep: 1,
    minorStep: 0.1,
    unit: 'mV',
    value: 2,
    range: 'Messbereich 0 … 5 mV',
    solution: '2 mV',
    why: 'U_H = B·I/(n·e·d) = 0,080 T · 5,0·10⁻³ A / (2,5·10²¹ m⁻³ · 1,602·10⁻¹⁹ C · 0,50·10⁻³ m) = 4,0·10⁻⁴ / 0,200 V ≈ 2·10⁻³ V = 2 mV. Halbleiter haben viel kleinere Ladungsträgerdichten als Metalle und liefern deshalb eine gut messbare Hall-Spannung.',
    fw: 'Die Hall-Spannung ist U_H = B·I/(n·e·d). Sie wächst mit Flussdichte und Stromstärke und sinkt mit der Ladungsträgerdichte und der Plättchendicke.',
  }),
  click({
    key: 'lorentz-click-kraft-proton',
    q: `${BLICK} Ein Proton fliegt im Ursprung O (0 | 0) mit der Geschwindigkeit v = (3 | 4) (Pfeil in der Zeichenebene, 1 Kästchen entspricht 1 Einheit). Das Magnetfeld zeigt aus der Zeichenebene heraus. Die Lorentzkraft soll als Pfeil gleicher Länge wie der Geschwindigkeitspfeil gezeichnet werden. Tippe die Spitze des Kraftpfeils an.`,
    points: [{ x: 4, y: -3 }],
    xRange: [-6, 6],
    yRange: [-6, 6],
    markers: [
      { x: 0, y: 0, label: 'O' },
      { x: 3, y: 4, label: 'v' },
    ],
    solution: 'Spitze bei (4 | −3)',
    why: 'Für eine positive Ladung gilt F ∝ v × B. Mit v = (3 | 4 | 0) und B = (0 | 0 | B) ist v × B = (v_y·B | −v_x·B | 0) = (4 | −3 | 0)·B. Der Kraftpfeil steht senkrecht auf v und hat dieselbe Länge 5; er ist gegenüber v um 90° im Uhrzeigersinn gedreht.',
    fw: 'Die Lorentzkraft steht senkrecht auf v und senkrecht auf B; für eine positive Ladung bilden v, B und F in dieser Reihenfolge ein Rechtssystem. Bei einer negativen Ladung kehrt sich die Kraftrichtung um.',
    instruction: 'Tippe die Pfeilspitze der Kraft im Koordinatensystem an:',
  }),
  click({
    key: 'lorentz-click-kraft-elektron',
    q: `${BLICK} Ein Elektron fliegt im Ursprung O (0 | 0) mit der Geschwindigkeit v = (−2 | 4) (Pfeil in der Zeichenebene, 1 Kästchen entspricht 1 Einheit). Das Magnetfeld zeigt in die Zeichenebene hinein. Die Lorentzkraft soll als Pfeil gleicher Länge wie der Geschwindigkeitspfeil gezeichnet werden. Tippe die Spitze des Kraftpfeils an.`,
    points: [{ x: 4, y: 2 }],
    xRange: [-6, 6],
    yRange: [-6, 6],
    markers: [
      { x: 0, y: 0, label: 'O' },
      { x: -2, y: 4, label: 'v' },
    ],
    solution: 'Spitze bei (4 | 2)',
    why: 'Für eine positive Ladung und B hinein (B = −B·e_z) ist v × B = (−v_y·B | v_x·B | 0) = (−4 | −2 | 0)·B. Das Elektron ist negativ geladen, die Kraft kehrt sich um und zeigt nach (4 | 2). Zwei Vorzeichenwechsel (Elektron und „hinein“) heben sich auf: Der Pfeil ist gegenüber v um 90° im Uhrzeigersinn gedreht.',
    fw: 'Die Lorentzkraft ist F = q·(v × B). Die Vorzeichen von q und von der Feldrichtung gehen beide ein: Jeder der beiden Umstände kehrt die Kraftrichtung gegenüber dem Referenzfall (positive Ladung, B heraus) um.',
    instruction: 'Tippe die Pfeilspitze der Kraft im Koordinatensystem an:',
  }),
  pm({
    key: 'lorentz-pm-richtung',
    q: `${BLICK} Ordne jeder Situation die Richtung der Lorentzkraft zu.`,
    pairs: [
      ['Ein Proton fliegt nach rechts, B zeigt heraus.', 'Die Kraft zeigt nach unten.'],
      ['Ein Elektron fliegt nach rechts, B zeigt heraus.', 'Die Kraft zeigt nach oben.'],
      ['Ein Proton fliegt nach oben, B zeigt hinein.', 'Die Kraft zeigt nach links.'],
      ['Ein Elektron fliegt nach oben, B zeigt nach rechts.', 'Die Kraft zeigt heraus, auf dich zu.'],
    ],
    why: 'Mit x nach rechts, y nach oben, z heraus und F = q·(v × B): Proton, v = +x, B = +z: x × z = −y (nach unten). Elektron: gleiche Lage, aber q < 0, also +y (nach oben). Proton, v = +y, B = −z: y × (−z) = −x (nach links). Elektron, v = +y, B = +x: y × x = −z, durch q < 0 also +z (heraus).',
    fw: 'Die Lorentzkraft auf eine Ladung ist F = q·(v × B). Beim Kreuzprodukt bilden v, B und v × B in dieser Reihenfolge ein Rechtssystem; negative Ladungen kehren die Kraft um.',
  }),
  mc({
    key: 'lorentz-mc-auf-dich-zu',
    q: `${BLICK} Ein Proton fliegt auf dich zu (senkrecht zur Zeichenebene). Das Magnetfeld zeigt in der Zeichenebene nach oben. In welche Richtung wirkt die Lorentzkraft?`,
    right: 'Nach links, in der Zeichenebene.',
    wrong: [
      'Nach rechts, in der Zeichenebene.',
      'Nach oben, in der Zeichenebene (in Feldrichtung).',
      'Von dir weg, in die Zeichenebene hinein.',
    ],
    why: 'Mit z heraus (auf dich zu) und y nach oben ist F ∝ q·(v × B) = z × y = −(y × z) = −x: Die Kraft zeigt nach links. Sie muss senkrecht auf v und auf B stehen, also weder in Feldrichtung noch in Flugrichtung zeigen.',
    fw: 'Die Kraft steht senkrecht auf v und auf B. Für positive Ladungen bilden v, B und F in dieser Reihenfolge ein Rechtssystem, so wie die Achsen x, y, z.',
  }),
  mc({
    key: 'lorentz-mc-leiter-heraus',
    q: `${BLICK} Ein gerader Leiter steht senkrecht zur Zeichenebene; der technische Strom fließt in ihm auf dich zu. Das Magnetfeld zeigt nach rechts. In welche Richtung wirkt die Kraft auf den Leiter?`,
    right: 'Nach oben, in der Zeichenebene.',
    wrong: [
      'Nach unten, in der Zeichenebene.',
      'Nach rechts, in Richtung des Magnetfeldes.',
      'Nach links, gegen das Magnetfeld.',
    ],
    why: 'Die Kraft auf den Leiter ist F = I·(l × B) mit l in Richtung des technischen Stroms: l = +z, B = +x, also z × x = +y (nach oben). Zur Kontrolle: Die Elektronen driften von dir weg (−z), q = −e, also (−e)·((−z) × x) = (−e)·(−y) = +e·y, ebenfalls nach oben.',
    fw: 'Auf einen stromdurchflossenen Leiter wirkt die Kraft F = I·(l × B), wobei der Vektor l in die technische Stromrichtung zeigt. Sie ist die Summe der Lorentzkräfte auf alle bewegten Ladungsträger im Leiter.',
  }),
  ms({
    key: 'lorentz-ms-vektor',
    q: 'Welche Aussagen über die Lorentzkraft F = q·(v × B) auf ein Teilchen im Magnetfeld sind richtig?',
    right: [
      'Nur die Komponente von v senkrecht zu B trägt zur Kraft bei.',
      'Der Kraftvektor steht senkrecht auf der von v und B aufgespannten Ebene.',
      'Verdoppelt man v und halbiert B (bei v ⊥ B), bleibt der Betrag der Kraft gleich.',
    ],
    wrong: [
      'Die Komponente von v parallel zu B wird durch die Kraft abgebremst.',
      'Die Kraft hängt von der Masse des Teilchens ab, weil schwerere Teilchen mehr Impuls haben.',
      'Die Kraft zeigt stets in Richtung von v × B, auch bei negativen Ladungen.',
    ],
    why: 'Das Kreuzprodukt verschwindet für den Anteil von v parallel zu B und steht senkrecht auf der von v und B aufgespannten Ebene. Der Betrag |q|·v·B ändert sich nicht, wenn v doppelt und B halb so groß wird. Parallel zu B wirkt keine Kraft, die Masse kommt in der Kraft nicht vor, und bei q < 0 zeigt F entgegen v × B.',
    fw: 'Das Kreuzprodukt zweier Vektoren ist über Betrag und Richtung definiert. Aus dieser Definition und aus F = q·(v × B) lassen sich die Eigenschaften der Kraft für verschiedene Lagen von v und B und für verschiedene Teilchen ableiten.',
  }),
  ce({
    key: 'lorentz-ce-winkel',
    q: 'Ein positiv geladenes Teilchen bewegt sich senkrecht zu den Feldlinien (φ = 90°) durch ein homogenes Magnetfeld. Ordne jeder Änderung (alles andere bleibt gleich) die Wirkung auf die Lorentzkraft zu.',
    pairs: [
      ['Der Winkel wird auf φ = 30° verkleinert.', 'Der Betrag der Kraft halbiert sich.'],
      ['Das Teilchen bewegt sich parallel zu den Feldlinien (φ = 0°).', 'Die Kraft ist null.'],
      ['Ein Elektron mit gleichem v tritt an die Stelle des Protons.', 'Gleicher Betrag, entgegengesetzte Richtung.'],
      ['Die Masse des Teilchens wird verdoppelt.', 'Der Betrag der Kraft bleibt gleich.'],
    ],
    why: 'Wegen F = |q|·v·B·sin φ gilt sin 30° = 0,5, also die halbe Kraft. Für φ = 0° ist sin φ = 0. Ein Elektron hat dieselbe Ladungsgröße mit anderem Vorzeichen, die Kraft kehrt sich um. Die Masse kommt in der Lorentzkraft nicht vor; sie beeinflusst nur die Beschleunigung a = F/m.',
    fw: 'Der Betrag der Lorentzkraft ergibt sich aus der Ladung, der Geschwindigkeit, der Flussdichte und dem Winkel zwischen v und B. Man prüft für jede Änderung, welche dieser Größen sich ändert und wie sie in die Kraft eingeht.',
    leftTitle: 'Änderung',
    rightTitle: 'Wirkung auf die Kraft',
  }),
  srt({
    key: 'lorentz-sort-leiter',
    q: 'Die Kraft auf einen stromdurchflossenen Leiter lässt sich aus den Lorentzkräften auf die einzelnen Ladungsträger herleiten (Leiterstück der Länge l senkrecht zum Feld B, Querschnitt A, Ladungsträgerdichte n, Driftgeschwindigkeit v, Ladung e je Träger). Ordne die Schritte der Herleitung.',
    inOrder: [
      'Ladungsträger im Leiterstück zählen: N = n·A·l.',
      'Gesamtkraft als Summe der Einzelkräfte: F = N·e·v·B = n·A·l·e·v·B.',
      'Faktoren umsortieren: F = (n·e·A·v)·l·B.',
      'Die Klammer als Stromstärke erkennen: I = n·e·A·v.',
      'Ergebnis: F = I·l·B.',
    ],
    why: 'Man zählt zuerst die Ladungsträger im Leiterstück und addiert ihre Lorentzkräfte e·v·B. Danach fasst man die Faktoren so zusammen, dass die Stromstärke I = n·e·A·v auftritt. Übrig bleibt F = I·l·B: Die Kraft auf den Leiter ist eine Folge der Lorentzkraft auf die bewegten Ladungen.',
    fw: 'Die Kraft auf einen Leiter ist die Summe der Lorentzkräfte auf alle bewegten Ladungsträger in ihm. Die Stromstärke hängt mit Ladungsträgerdichte, Querschnitt und Driftgeschwindigkeit über I = n·e·A·v zusammen.',
  }),
  mc({
    key: 'lorentz-mc-hall-vorzeichen',
    q: `${BLICK} Ein flaches Plättchen liegt in der Zeichenebene; der technische Strom fließt in ihm nach rechts, das Magnetfeld zeigt heraus. Man misst, dass der obere Rand positiv gegenüber dem unteren ist. Welche Ladungsträger tragen den Strom?`,
    right: 'Elektronen: Sie werden nach unten gelenkt, der untere Rand wird negativ.',
    wrong: [
      'Positive Ladungsträger: Sie werden nach oben gelenkt, der obere Rand wird positiv.',
      'Positive Ladungsträger: Sie werden nach unten gelenkt, der untere Rand wird positiv.',
      'Das Vorzeichen der Hall-Spannung sagt nichts über die Ladungsträger aus.',
    ],
    why: 'Bewegten sich positive Ladungsträger nach rechts, wäre F = q·(x × z) = −y: Sie sammelten sich unten, der untere Rand wäre positiv. Elektronen bewegen sich nach links: (−e)·((−x) × z) = (−e)·(+y) = −e·y; auch sie werden nach unten gelenkt, der untere Rand wird negativ und der obere damit positiv. Das beobachtete Vorzeichen passt also zu Elektronen.',
    fw: 'Das Vorzeichen der Hall-Spannung hängt davon ab, welche Ladungsträger den Strom tragen. Man bestimmt die Ablenkrichtung mit der Lorentzkraft F = q·(v × B) für die tatsächliche Bewegungsrichtung der Träger und das Vorzeichen ihrer Ladung.',
  }),
  bar({
    key: 'lorentz-bar-hall-n',
    q: 'Bei gleicher Stromstärke, gleicher Flussdichte und gleicher Plättchendicke misst man an einem Material mit der Ladungsträgerdichte n = 1·10²⁸ m⁻³ die Hall-Spannung 24 µV. Baue das Säulendiagramm der Hall-Spannung für Materialien mit n = 1, 2, 4 und 6 (jeweils in 10²⁸ m⁻³).',
    categories: ['n = 1', 'n = 2', 'n = 4', 'n = 6'],
    data: [24, 12, 6, 4],
    yMax: 26,
    step: 2,
    yLabel: 'U_H in µV',
    solution: 'n = 1: 24 µV, n = 2: 12 µV, n = 4: 6 µV, n = 6: 4 µV',
    why: 'Die Hall-Spannung ist umgekehrt proportional zur Ladungsträgerdichte, U_H ~ 1/n. Doppeltes n halbiert U_H (12 µV), vierfaches n viertelt sie (6 µV), sechsfaches n ergibt ein Sechstel (4 µV).',
    fw: 'Die Hall-Spannung ist U_H = B·I/(n·e·d). Metalle haben sehr große, Halbleiter deutlich kleinere Ladungsträgerdichten; deshalb werden Hall-Sensoren meist aus Halbleitern gefertigt.',
  }),
  pm({
    key: 'lorentz-pm-formeln',
    q: 'Ordne jeder Gleichung zu, was sie beschreibt.',
    pairs: [
      ['F = q·(v × B)', 'Lorentzkraft auf ein bewegtes Teilchen als Vektor'],
      ['F = I·l·B·sin φ', 'Kraft auf ein gerades Leiterstück im homogenen Feld'],
      ['U_H = B·I/(n·e·d)', 'Hall-Spannung eines stromdurchflossenen Plättchens'],
      ['E_H = v·B', 'Hall-Feldstärke im Gleichgewicht, v ist die Driftgeschwindigkeit'],
    ],
    why: 'Die erste Gleichung gilt für ein einzelnes Teilchen, die zweite folgt für einen Leiter durch Summation über alle Ladungsträger. Die Hall-Spannung entsteht, wenn das Hall-Feld die Lorentzkraft gerade aufhebt: e·E_H = e·v·B, also E_H = v·B. Mit U_H = E_H·b und I = n·e·b·d·v ergibt sich U_H = B·I/(n·e·d).',
    fw: 'Zur Lorentzkraft gehören Gleichungen für ein einzelnes Teilchen, für einen Leiter und für den Hall-Effekt. Jede Gleichung verknüpft bestimmte Größen und beantwortet eine eigene Frage.',
  }),
)

// ─── ph-j11lk-lb9-bahn: Kreisbahn, Umlaufzeit, Schraubenbahn, e/m ─────────────

const bahn: Topic['generate'] = mixedVariants(
  val({
    key: 'bahn-radius-alpha',
    q: 'Ein α-Teilchen (Ladung +2e, Masse 6,645·10⁻²⁷ kg) fliegt mit v = 1,5·10⁷ m/s senkrecht zu einem homogenen Magnetfeld der Flussdichte 1,20 T. Berechne den Radius seiner Kreisbahn. Gib das Ergebnis in cm an (e = 1,602·10⁻¹⁹ C).',
    value: 25.92,
    unit: 'cm',
    eps: 0.39,
    why: 'Aus q·v·B = m·v²/r folgt r = m·v/(q·B) = 6,645·10⁻²⁷ kg · 1,5·10⁷ m/s / (2 · 1,602·10⁻¹⁹ C · 1,20 T) = 9,97·10⁻²⁰ / 3,84·10⁻¹⁹ m ≈ 0,259 m = 25,9 cm. Wichtig ist die doppelte Ladung im Nenner.',
    fw: 'Steht v senkrecht auf B, liefert die Lorentzkraft |q|·v·B die Zentripetalkraft m·v²/r. Aus dieser Gleichsetzung lässt sich der Bahnradius als Funktion von Masse, Ladung, Geschwindigkeit und Flussdichte bestimmen.',
  }),
  val({
    key: 'bahn-val-ablenkmagnet',
    q: 'Ein Protonenstrahl mit der kinetischen Energie 1,5 MeV tritt senkrecht in das homogene Feld eines Ablenkmagneten der Flussdichte 0,60 T ein. Welchen Radius hat die Kreisbahn der Protonen im Magneten? Rechne nichtrelativistisch und gib das Ergebnis in cm an (1 MeV = 1,602·10⁻¹³ J; e = 1,602·10⁻¹⁹ C, m_p = 1,673·10⁻²⁷ kg).',
    value: 29.5,
    unit: 'cm',
    eps: 0.44,
    why: 'Zuerst die Geschwindigkeit: E_kin = ½·m_p·v² gibt v = √(2 · 1,5 · 1,602·10⁻¹³ J / 1,673·10⁻²⁷ kg) ≈ 1,69·10⁷ m/s (etwa 5,6 % der Lichtgeschwindigkeit, die klassische Rechnung genügt). Dann r = m·v/(e·B) = 1,673·10⁻²⁷ kg · 1,69·10⁷ m/s / (1,602·10⁻¹⁹ C · 0,60 T) ≈ 0,295 m = 29,5 cm.',
    fw: 'Die kinetische Energie legt den Betrag der Geschwindigkeit fest, die Lorentzkraft wirkt bei senkrechtem Einschuss als Zentripetalkraft. Beide Bedingungen zusammen bestimmen den Bahnradius im Magnetfeld.',
  }),
  val({
    key: 'bahn-f-heliumion',
    q: 'In einer Ionenfalle kreisen einfach geladene ⁴He⁺-Ionen (Masse 6,646·10⁻²⁷ kg) mit der Geschwindigkeit 2,0·10³ m/s senkrecht zu einem Magnetfeld der Flussdichte 0,90 T. Wie viele Umläufe machen sie pro Sekunde? Gib die Umlauffrequenz in MHz an (e = 1,602·10⁻¹⁹ C).',
    value: 3.453,
    unit: 'MHz',
    eps: 0.052,
    why: 'Die Umlaufzeit ist T = 2π·r/v mit r = m·v/(e·B). Daraus folgt T = 2π·m/(e·B), die Geschwindigkeit kürzt sich. f = e·B/(2π·m) = 1,602·10⁻¹⁹ C · 0,90 T / (2π · 6,646·10⁻²⁷ kg) ≈ 3,45·10⁶ Hz = 3,45 MHz. Die angegebene Geschwindigkeit wird nicht gebraucht (der Radius wäre nur etwa 0,09 mm).',
    fw: 'Die Zeit für einen Umlauf ergibt sich aus Bahnumfang und Geschwindigkeit. Setzt man den Radius aus dem Kräftegleichgewicht ein, kürzt sich ein Teil der Größen heraus.',
  }),
  val({
    key: 'bahn-ganghoehe',
    q: 'Ein Proton tritt mit v = 2,0·10⁶ m/s unter 30° zu den Feldlinien in ein homogenes Magnetfeld der Flussdichte 0,60 T ein und beschreibt eine Schraubenbahn. Wie groß ist die Ganghöhe, also der Abstand zweier aufeinanderfolgender Windungen längs der Feldlinien? Gib das Ergebnis in cm an (e = 1,602·10⁻¹⁹ C, m_p = 1,673·10⁻²⁷ kg).',
    value: 18.94,
    unit: 'cm',
    eps: 0.28,
    why: 'Zerlegung: v_∥ = v·cos 30° ≈ 1,73·10⁶ m/s längs der Feldlinien, v_⊥ = v·sin 30° = 1,0·10⁶ m/s senkrecht dazu. Die Umlaufzeit ist T = 2π·m/(e·B) = 2π · 1,673·10⁻²⁷ / (1,602·10⁻¹⁹ · 0,60) s ≈ 1,09·10⁻⁷ s. In dieser Zeit rückt das Proton um h = v_∥·T ≈ 1,73·10⁶ · 1,09·10⁻⁷ m ≈ 0,189 m = 18,9 cm vor. (Der Schraubenradius wäre r = m·v_⊥/(e·B) ≈ 1,7 cm.)',
    fw: 'Bei schrägem Einschuss zerlegt man v in eine Komponente parallel und eine senkrecht zu B. Parallel zum Feld wirkt keine Lorentzkraft, senkrecht dazu läuft die Kreisbewegung; beide überlagern sich zur Schraubenbahn.',
  }),
  val({
    key: 'bahn-impuls-spur',
    q: 'In einer Blasenkammer mit dem Magnetfeld 1,5 T (senkrecht zur Spurebene) hinterlässt ein einfach geladenes Teilchen eine Kreisspur mit dem Radius 45 cm. Welchen Impuls hat das Teilchen? Gib das Ergebnis in 10⁻¹⁹ kg·m/s an (e = 1,602·10⁻¹⁹ C).',
    value: 1.081,
    unit: '10⁻¹⁹ kg·m/s',
    sol: '1,081·10⁻¹⁹ kg·m/s',
    eps: 0.016,
    why: 'Aus q·v·B = m·v²/r folgt p = m·v = q·B·r = 1,602·10⁻¹⁹ C · 1,5 T · 0,45 m ≈ 1,08·10⁻¹⁹ kg·m/s. Die Masse des Teilchens muss dafür nicht bekannt sein.',
    fw: 'Aus der Kräftegleichung auf der Kreisbahn lässt sich ein Zusammenhang zwischen dem Impuls p = m·v und den übrigen Größen der Bahn herstellen. In Teilchendetektoren nutzt man das, um aus der Krümmung einer Spur auf den Impuls zu schließen.',
  }),
  click({
    key: 'bahn-click-mittelpunkt',
    q: `${BLICK} Ein Proton fliegt im Punkt P (6 | 3) nach oben. Das Magnetfeld zeigt in die Zeichenebene hinein. Die Kreisbahn des Protons hat den Radius 4 Einheiten (1 Einheit = 1 Kästchen). Tippe den Mittelpunkt der Kreisbahn an.`,
    points: [{ x: 2, y: 3 }],
    xRange: [-2, 10],
    yRange: [-2, 8],
    markers: [{ x: 6, y: 3, label: 'P' }],
    solution: 'Mittelpunkt (2 | 3)',
    why: 'Die Kraft im Punkt P ist F ∝ q·(v × B) = y × (−z) = −x: Sie zeigt nach links und ist die Zentripetalkraft. Der Mittelpunkt liegt also 4 Einheiten links von P, bei (2 | 3).',
    fw: 'Die Lorentzkraft wirkt als Zentripetalkraft, sie zeigt vom Teilchen zum Kreismittelpunkt. Der Mittelpunkt liegt daher vom Teilchen aus in Kraftrichtung im Abstand r.',
    instruction: 'Tippe den Mittelpunkt der Kreisbahn im Koordinatensystem an:',
  }),
  draw({
    key: 'bahn-draw-kreisbahn',
    q: `${BLICK} Ein Proton fliegt im Punkt P (−3 | 0) nach unten. Das Magnetfeld zeigt aus der Zeichenebene heraus. Die Kreisbahn des Protons hat den Radius 3 Einheiten (1 Einheit = 1 Kästchen). Zeichne die Kreisbahn.`,
    scene: sceneOf([-10, 2], [-5, 5], [{ id: 'sol-1', kind: 'circle', cx: -6, cy: 0, r: 3 }]),
    tools: ['select', 'circle', 'delete'],
    solution: 'Kreis um (−6 | 0) mit dem Radius 3',
    why: 'Die Kraft in P ist F ∝ q·(v × B) = (−y) × z = −(y × z) = −x: Sie zeigt nach links. Der Mittelpunkt liegt 3 Einheiten links von P bei (−6 | 0); die Kreisbahn geht durch P und hat den Radius 3.',
    fw: 'Der Mittelpunkt einer Kreisbahn im Magnetfeld liegt vom Teilchen aus in Richtung der Lorentzkraft im Abstand r. Die Bahn ist ein Kreis um diesen Punkt durch die Teilchenposition.',
    instruction: 'Wähle das Werkzeug „Kreis“, setze den Mittelpunkt und ziehe den Kreis durch den Punkt P:',
  }),
  nl({
    key: 'bahn-nl-radien-masse',
    q: 'Einfach positiv geladene Ionen mit derselben Geschwindigkeit laufen senkrecht zum selben homogenen Magnetfeld. Das ¹⁶O⁺-Ion beschreibt einen Kreis mit dem Radius 8,0 cm. Welchen Radius (in cm) haben die anderen Ionen? Rechne mit den Massenzahlen als Maß der Masse.',
    min: 0,
    max: 20,
    step: 4,
    labelEvery: 1,
    snap: 0.5,
    items: [
      { id: 'c', label: '¹²C⁺', value: 6 },
      { id: 'n', label: '¹⁴N⁺', value: 7 },
      { id: 'f', label: '¹⁹F⁺', value: 9.5 },
      { id: 's', label: '²⁸Si⁺', value: 14 },
    ],
    solution: '¹²C⁺: 6,0 cm; ¹⁴N⁺: 7,0 cm; ¹⁹F⁺: 9,5 cm; ²⁸Si⁺: 14 cm',
    why: 'Bei gleicher Geschwindigkeit, Ladung und Flussdichte ist r = m·v/(q·B) proportional zur Masse. Mit r(¹⁶O⁺) = 8,0 cm gilt r = 8,0 cm · A/16: für A = 12 sind das 6,0 cm, für 14 sind es 7,0 cm, für 19 sind es 9,5 cm und für 28 sind es 14 cm.',
    fw: 'Der Bahnradius folgt aus dem Gleichgewicht von Lorentzkraft und Zentripetalkraft. Man prüft, welche Größen bei den verglichenen Ionen übereinstimmen und welche sich unterscheiden; ist ein Radius bekannt, lassen sich die anderen daraus bestimmen.',
    instruction: 'Ziehe jedes Ion an die Stelle der Zahlengeraden, die seinem Bahnradius in cm entspricht.',
  }),
  srt({
    key: 'bahn-sort-herleitung',
    q: 'Ein Teilchen (Ladung q, Masse m, Geschwindigkeit v) bewegt sich senkrecht zu einem homogenen Magnetfeld B. Ordne die Schritte der Herleitung von Bahnradius und Umlaufzeit.',
    inOrder: [
      'Die Lorentzkraft steht senkrecht zu v und wirkt als Zentripetalkraft: q·v·B = m·v²/r.',
      'Durch v kürzen und nach r auflösen: r = m·v/(q·B).',
      'Mit diesem Radius die Umlaufzeit aus Umfang und Geschwindigkeit ansetzen: T = 2π·(m·v/(q·B))/v.',
      'Die Geschwindigkeit kürzt sich heraus.',
      'Ergebnis: T = 2π·m/(q·B).',
    ],
    why: 'Zuerst gleicht man die Lorentzkraft mit der benötigten Zentripetalkraft aus und löst nach dem Radius auf. Die Umlaufzeit folgt aus Umfang durch Geschwindigkeit; setzt man r ein, fällt v weg: Die Umlaufzeit hängt nur von m/q und von B ab.',
    fw: 'Bei einer Kreisbewegung muss die resultierende Kraft zum Mittelpunkt zeigen und den Betrag m·v²/r haben. Die Umlaufzeit folgt aus dem Verhältnis von Bahnumfang und Bahngeschwindigkeit.',
  }),
  ce({
    key: 'bahn-ce-radius-zeit',
    q: 'Ein geladenes Teilchen läuft senkrecht zu einem homogenen Magnetfeld auf einer Kreisbahn. Ordne jeder Änderung (alles andere bleibt gleich) die Wirkung auf Bahnradius r und Umlaufzeit T zu.',
    pairs: [
      ['Die Geschwindigkeit wird halbiert.', 'r halbiert sich, T bleibt gleich.'],
      ['Die Flussdichte wird auf ein Drittel verringert.', 'r und T werden dreimal so groß.'],
      ['Die Ladung wird verdoppelt.', 'r und T halbieren sich.'],
      ['Masse und Ladung werden beide verdoppelt.', 'r und T bleiben gleich.'],
    ],
    why: 'Es gilt r = m·v/(q·B) und T = 2π·m/(q·B). Halbe Geschwindigkeit halbiert nur r, denn v steht nicht in T. Ein Drittel der Flussdichte verdreifacht r und T. Doppelte Ladung halbiert beide. Wenn m und q beide doppelt so groß sind, ändert sich der Quotient m/q nicht, damit bleiben r und T gleich.',
    fw: 'Radius und Umlaufzeit lassen sich aus dem Kräftegleichgewicht q·v·B = m·v²/r und aus T = 2π·r/v herleiten. Für jede Änderung prüft man, wie sie in beide Größen eingeht.',
    leftTitle: 'Änderung',
    rightTitle: 'Wirkung',
  }),
  ms({
    key: 'bahn-ms-kreisbahn',
    q: 'Ein geladenes Teilchen läuft senkrecht zu einem homogenen Magnetfeld auf einer Kreisbahn. Welche Aussagen sind richtig?',
    right: [
      'Der Umlaufsinn hängt vom Vorzeichen der Ladung ab.',
      'Die Winkelgeschwindigkeit ω = q·B/m ist unabhängig vom Bahnradius.',
      'Aus dem Radius lässt sich der Impuls des Teilchens als p = q·B·r bestimmen.',
    ],
    wrong: [
      'Der Radius ist proportional zur kinetischen Energie des Teilchens.',
      'Die Umlaufzeit nimmt zu, wenn das Teilchen schneller wird.',
      'Die Bahnebene enthält die Feldlinien des Magnetfeldes.',
    ],
    why: 'Die Lorentzkraft kehrt sich mit dem Vorzeichen der Ladung um, daher kreisen positive und negative Teilchen in entgegengesetztem Sinn. Aus ω = v/r = q·B/m erkennt man, dass ω nicht vom Radius abhängt, und aus r = m·v/(q·B) folgt p = q·B·r. Der Radius wächst nur mit √E_kin, die Umlaufzeit hängt nicht von v ab, und die Bahnebene steht senkrecht auf B.',
    fw: 'Auf der Kreisbahn muss eine Kraft zum Mittelpunkt zeigen, die den Betrag m·v²/r hat. Welche Folgen das für Umlaufsinn, Winkelgeschwindigkeit und Impuls hat, ergibt sich aus der Richtung und der Formel der Lorentzkraft.',
  }),
  mc({
    key: 'bahn-mc-spirale',
    q: 'Ein geladenes Teilchen hinterlässt in einer Blasenkammer (homogenes Magnetfeld senkrecht zur Spurebene) eine Spur, die sich spiralförmig nach innen windet. Wie erklärt man das?',
    right: 'Das Teilchen verliert entlang der Spur Energie; mit kleinerem Impuls nimmt der Radius ab.',
    wrong: [
      'Das Teilchen wird beschleunigt; die wachsende Lorentzkraft zieht die Bahn enger zusammen.',
      'Das Magnetfeld wird zur Mitte hin stärker, deshalb wird der Radius kleiner.',
      'Die Ladung des Teilchens nimmt ab, deshalb wird die Bahn enger.',
    ],
    why: 'Der Radius r = m·v/(q·B) ist proportional zum Impuls. Durch Stöße mit den Atomen der Kammerflüssigkeit verliert das Teilchen Energie und Impuls, bei konstantem Feld und konstanter Ladung wird r kleiner. Die Umlaufzeit bleibt dabei gleich.',
    fw: 'Für den Radius einer Bahn im Magnetfeld gilt r = m·v/(q·B). Ob er sich entlang einer Spur ändern kann, hängt davon ab, welche dieser Größen sich ändern.',
  }),
  mc({
    key: 'bahn-mc-schraube',
    q: 'Ein Proton tritt unter 60° zu den Feldlinien in ein homogenes Magnetfeld ein. Welche Aussage über seine Schraubenbahn ist richtig?',
    right: 'Der Radius wird von der Komponente senkrecht zu B bestimmt, der Vorschub je Umlauf von der Komponente parallel zu B.',
    wrong: [
      'Radius und Vorschub je Umlauf hängen beide nur vom Betrag von v ab, nicht vom Eintrittswinkel zu B.',
      'Die Lorentzkraft bremst die Bewegung längs der Feldlinien ab, bis das Proton schließlich umkehrt.',
      'Der Radius wächst von Windung zu Windung, weil der Vorschub das Proton immer weiter beschleunigt.',
    ],
    why: 'Die Komponente v_∥ parallel zu B erfährt keine Kraft: Sie bleibt konstant und bestimmt den Vorschub h = v_∥·T. Die Komponente v_⊥ senkrecht zu B führt zur Kreisbewegung mit r = m·v_⊥/(q·B). Beide Komponenten hängen vom Winkel ab, und weil beide konstant bleiben, ist die Schraube gleichmäßig.',
    fw: 'Man zerlegt die Geschwindigkeit in eine Komponente parallel und eine senkrecht zu den Feldlinien. Für jede der beiden Komponenten prüft man getrennt, ob dabei eine Kraft entsteht.',
  }),
  pm({
    key: 'bahn-pm-spuren',
    q: 'Teilchenspuren werden in einem homogenen Magnetfeld senkrecht zur Bildebene fotografiert. Ordne jeder beobachteten Spur ihre Deutung zu.',
    pairs: [
      ['Kreisbogen mit großem Radius', 'Teilchen mit großem Impuls'],
      ['Zwei Spuren von einem Punkt aus, entgegengesetzt gekrümmt', 'Zwei Teilchen mit entgegengesetztem Ladungsvorzeichen'],
      ['Gerade Spur', 'Elektrisch neutrales Teilchen'],
      ['Schraubenlinie, die aus der Bildebene herausführt', 'Einschuss schräg zu den Feldlinien'],
    ],
    why: 'Der Radius ist proportional zum Impuls. Entgegengesetzte Krümmung zeigt entgegengesetzte Ladungsvorzeichen, etwa bei einem Elektron-Positron-Paar. Neutrale Teilchen erfahren keine Lorentzkraft und laufen geradlinig. Eine Geschwindigkeitskomponente parallel zu B führt zur Schraubenlinie.',
    fw: 'Aus der Form einer Teilchenspur in einem bekannten Magnetfeld lassen sich Eigenschaften des Teilchens ablesen. Dazu vergleicht man Krümmung, Umlaufsinn und Verlauf der Spur mit den Aussagen der Lorentzkraft-Gleichung.',
  }),
  ms({
    key: 'bahn-ms-ek-vergleich',
    q: 'Ein Elektron und ein Proton laufen senkrecht zu einem homogenen Magnetfeld auf Kreisbahnen. Welche Aussagen sind richtig?',
    right: [
      'Bei gleicher kinetischer Energie hat das Proton den größeren Bahnradius.',
      'Bei gleichem Impuls haben beide Teilchen denselben Bahnradius.',
      'Verdoppelt man die kinetische Energie des Protons, wächst sein Radius auf das √2-fache.',
    ],
    wrong: [
      'Bei gleicher kinetischer Energie haben beide denselben Radius, da ihre Ladungsbeträge gleich sind.',
      'Bei gleicher kinetischer Energie ist das Proton auf seiner Kreisbahn genauso lange unterwegs wie das Elektron.',
      'Bei gleicher kinetischer Energie ist der Radius des Protons etwa 1800-mal so groß wie der des Elektrons.',
    ],
    why: 'Mit p = m·v = √(2·m·E_kin) gilt r = p/(|q|·B) = √(2·m·E_kin)/(|q|·B). Bei gleicher Energie ist r also proportional zu √m: Das Proton ist etwa 1836-mal schwerer, sein Radius aber nur etwa 43-mal so groß (nicht 1800-mal). Bei gleichem Impuls und gleichem Ladungsbetrag ist der Radius gleich. Doppelte Energie ergibt den Faktor √2. Die Umlaufzeit T = 2π·m/(|q|·B) ist beim schwereren Proton deutlich länger; gleiche Radien gäbe es nur bei gleichem Impuls, nicht bei gleicher Energie.',
    fw: 'Der Bahnradius lässt sich statt mit der Geschwindigkeit auch mit dem Impuls oder mit der kinetischen Energie des Teilchens ausdrücken. Beim Vergleich zweier Teilchen prüft man, welche Größe jeweils gleich sein soll und welche sich unterscheidet.',
  }),
)

// ─── ph-j11lk-lb9-anwendung: Wien-Filter, Massenspektrometer, Isotope, Zyklotron ──

const anwendung: Topic['generate'] = mixedVariants(
  val({
    key: 'anw-val-kalium-radius',
    q: 'Einfach positiv geladene ³⁹K⁺-Ionen (Masse 39 u; 1 u = 1,661·10⁻²⁷ kg) durchlaufen einen Wien-Filter mit E = 20 kV/m und B₁ = 0,10 T und treten dann senkrecht in ein zweites Magnetfeld der Flussdichte B₂ = 0,40 T ein. Berechne den Radius ihrer Kreisbahn. Gib das Ergebnis in cm an (e = 1,602·10⁻¹⁹ C).',
    value: 20.22,
    unit: 'cm',
    eps: 0.3,
    why: 'Im Filter gilt q·E = q·v·B₁, also v = E/B₁ = 20 000 V/m / 0,10 T = 2,0·10⁵ m/s. Im zweiten Feld ist r = m·v/(q·B₂) = 39 · 1,661·10⁻²⁷ kg · 2,0·10⁵ m/s / (1,602·10⁻¹⁹ C · 0,40 T) = 1,296·10⁻²⁰ / 6,408·10⁻²⁰ m ≈ 0,202 m = 20,2 cm.',
    fw: 'Im Wien-Filter passiert nur eine Geschwindigkeit ungehindert, weil sich elektrische und magnetische Kraft aufheben. Im anschließenden Magnetfeld bewegen sich die Ionen auf einer Kreisbahn.',
  }),
  val({
    key: 'anw-val-magnesium-abstand',
    q: 'Zwei Magnesium-Isotope, ²⁴Mg⁺ und ²⁶Mg⁺ (Massen 24 u und 26 u; 1 u = 1,661·10⁻²⁷ kg), treten einfach positiv geladen mit v = 2,5·10⁵ m/s senkrecht in ein Magnetfeld der Flussdichte 0,50 T ein und treffen nach einem Halbkreis auf eine Detektorplatte. Wie weit liegen die beiden Auftreffpunkte auseinander? Gib das Ergebnis in mm an (e = 1,602·10⁻¹⁹ C).',
    value: 20.74,
    unit: 'mm',
    eps: 0.31,
    why: 'Der Auftreffpunkt liegt im Abstand 2r vom Eintrittsspalt, mit r = m·v/(e·B). Der Unterschied der Radien ist Δr = Δm·v/(e·B) = 2 · 1,661·10⁻²⁷ kg · 2,5·10⁵ m/s / (1,602·10⁻¹⁹ C · 0,50 T) ≈ 1,04·10⁻² m. Die Auftreffpunkte liegen damit 2·Δr ≈ 2,07·10⁻² m = 20,7 mm auseinander (nicht Δr!).',
    fw: 'Auf der Detektorplatte treffen die Ionen nach einem Halbkreis im Abstand 2r vom Eintrittsspalt auf. Isotope haben gleiche Ladung, aber verschiedene Massen und deshalb verschiedene Radien.',
  }),
  val({
    key: 'anw-val-argon-masse',
    q: 'In einem Massenspektrometer mit Wien-Filter (E = 10 kV/m, B₁ = 0,10 T) und zweitem Magnetfeld B₂ = 0,50 T treffen einfach geladene Ionen eines Edelgases im Abstand 16,6 cm vom Eintrittsspalt auf die Detektorplatte (nach einem Halbkreis). Welche Masse haben die Ionen? Gib das Ergebnis in u an (1 u = 1,661·10⁻²⁷ kg; e = 1,602·10⁻¹⁹ C).',
    value: 40.03,
    unit: 'u',
    eps: 0.6,
    why: 'Aus dem Filter folgt v = E/B₁ = 10 000 V/m / 0,10 T = 1,0·10⁵ m/s. Der Abstand 16,6 cm ist der Durchmesser, also r = 8,3 cm. Aus r = m·v/(e·B₂) folgt m = e·B₂·r/v = 1,602·10⁻¹⁹ · 0,50 · 0,083 / 1,0·10⁵ kg ≈ 6,65·10⁻²⁶ kg ≈ 40,0 u. Das passt zu Argon (⁴⁰Ar⁺).',
    fw: 'Aus dem Gleichgewicht im Wien-Filter ergibt sich die Geschwindigkeit der Ionen, aus der Kreisbahn im zweiten Feld ihre Masse. Der Abstand vom Eintrittsspalt ist bei einem Halbkreis der Durchmesser, nicht der Radius.',
  }),
  val({
    key: 'anw-val-silicium-mittelwert',
    q: 'Ein Massenspektrometer misst für natürliches Silicium die relativen Häufigkeiten der Isotope: ²⁸Si 92,23 %, ²⁹Si 4,68 % und ³⁰Si 3,09 %. Berechne daraus die mittlere Atommasse; rechne mit den Massenzahlen. Gib das Ergebnis in u an.',
    value: 28.11,
    unit: 'u',
    eps: 0.05,
    why: 'Die mittlere Masse ist der nach Häufigkeit gewichtete Mittelwert: 28 · 0,9223 + 29 · 0,0468 + 30 · 0,0309 = 25,824 + 1,357 + 0,927 ≈ 28,11 u. Das liegt dicht bei 28, weil ²⁸Si bei Weitem überwiegt.',
    fw: 'Die mittlere Atommasse ist der nach der Häufigkeit gewichtete Mittelwert der Isotopenmassen. Die Höhe der Signale im Massenspektrum ist ein Maß für die Häufigkeit der jeweiligen Isotope.',
  }),
  val({
    key: 'anw-val-zyklotron-frequenz',
    q: 'Ein Zyklotron beschleunigt Deuteronen (Ladung +e, Masse 3,344·10⁻²⁷ kg) im Magnetfeld der Flussdichte 1,8 T. Mit welcher Frequenz muss die Spannung zwischen den D-Hälften wechseln? Gib das Ergebnis in MHz an (e = 1,602·10⁻¹⁹ C).',
    value: 13.72,
    unit: 'MHz',
    eps: 0.21,
    why: 'Die Wechselfrequenz stimmt mit der Umlauffrequenz der Teilchen überein: f = e·B/(2π·m) = 1,602·10⁻¹⁹ C · 1,8 T / (2π · 3,344·10⁻²⁷ kg) ≈ 1,372·10⁷ Hz = 13,7 MHz. Sie ist unabhängig vom Bahnradius, daher bleibt sie während der Beschleunigung gleich.',
    fw: 'Im Zyklotron wechselt die Spannung genau dann die Polung, wenn das Teilchen einen halben Umlauf vollendet hat. Die Wechselfrequenz stimmt deshalb mit der Umlauffrequenz der Teilchen im Magnetfeld überein.',
  }),
  bar({
    key: 'anw-bar-zyklotron-frequenz',
    q: 'In einem Zyklotron-Magnetfeld beträgt die Umlauffrequenz der Protonen 16 MHz. Baue das Säulendiagramm der Umlauffrequenzen von Deuteron (Masse ≈ 2 m_p, Ladung +e), ⁴He²⁺-Ion (Masse ≈ 4 m_p, Ladung +2e) und ¹⁶O⁴⁺-Ion (Masse ≈ 16 m_p, Ladung +4e) im selben Feld; das Proton ist vorgegeben.',
    categories: ['Proton', 'Deuteron', '⁴He²⁺', '¹⁶O⁴⁺'],
    data: [16, 8, 8, 4],
    yMax: 20,
    step: 4,
    yLabel: 'f in MHz',
    solution: 'Proton 16 MHz, Deuteron 8 MHz, ⁴He²⁺ 8 MHz, ¹⁶O⁴⁺ 4 MHz',
    why: 'Die Umlauffrequenz f = q·B/(2π·m) ist proportional zu q/m. Für das Deuteron ist q/m halb so groß wie beim Proton (8 MHz), beim ⁴He²⁺-Ion ebenfalls 2/4 = ½ (8 MHz), beim ¹⁶O⁴⁺-Ion 4/16 = ¼ (4 MHz). Deshalb lassen sich Deuteronen und α-Teilchen mit derselben Wechselfrequenz beschleunigen.',
    fw: 'Die Umlaufzeit eines Teilchens im Magnetfeld ist T = 2π·m/(q·B), die Frequenz ist ihr Kehrwert. Für Ionen genügt die Massenzahl A als Maß der Masse und die Ladungszahl z als Maß der Ladung.',
  }),
  click({
    key: 'anw-click-zyklotron-hminus',
    q: `${BLICK} Im Zyklotron liegt der Spalt zwischen den beiden D-Hälften auf der y-Achse; rechts davon (x > 0) liegt die rechte Hälfte. Das Magnetfeld zeigt aus der Zeichenebene heraus. Ein negativ geladenes H⁻-Ion fliegt im Ursprung O (0 | 0) nach rechts in die rechte Hälfte und läuft dort auf einem Halbkreis mit dem Radius 2 Einheiten (1 Einheit = 1 Kästchen). Tippe den Mittelpunkt des Halbkreises und den Punkt an, an dem das Ion die Hälfte wieder verlässt.`,
    points: [
      { x: 0, y: 2 },
      { x: 0, y: 4 },
    ],
    xRange: [-3, 4],
    yRange: [-1, 6],
    markers: [{ x: 0, y: 0, label: 'O' }],
    solution: 'Mittelpunkt (0 | 2), Austrittspunkt (0 | 4)',
    why: 'Für das negative Ion ist F = q·(v × B) = (−e)·(x × z) = (−e)·(−y) = +e·y: Die Kraft zeigt nach oben, der Mittelpunkt liegt 2 Einheiten über O bei (0 | 2). Nach dem Halbkreis ist das Ion wieder auf der Spaltlinie, 2 · 2 = 4 Einheiten über O, also bei (0 | 4), und fliegt dort nach links in die andere Hälfte.',
    fw: 'In jeder D-Hälfte wirkt nur das Magnetfeld, die Bahn ist ein Halbkreis. Der Mittelpunkt liegt vom Eintrittspunkt aus in Richtung der Lorentzkraft im Abstand r.',
    instruction: 'Tippe nacheinander den Mittelpunkt und den Austrittspunkt im Koordinatensystem an:',
  }),
  click({
    key: 'anw-click-wien-gesamtkraft',
    q: `${BLICK} Negativ geladene Ionen fliegen im Ursprung O (0 | 0) nach rechts in einen Wien-Filter, in dem das Magnetfeld aus der Zeichenebene heraus zeigt. Für die Filtergeschwindigkeit v₀ ist die elektrische Kraft F_E = (0 | −3) (1 Kästchen entspricht 1 Einheit) und hebt die Magnetkraft genau auf. Ein Ion fliegt mit der dreifachen Geschwindigkeit 3·v₀ ein. Tippe die Spitze des Pfeils der resultierenden Kraft an.`,
    points: [{ x: 0, y: 6 }],
    xRange: [-3, 3],
    yRange: [-8, 8],
    markers: [{ x: 0, y: 0, label: 'O' }],
    solution: 'Spitze bei (0 | 6)',
    why: 'Für das negative Ion und B heraus ist die Magnetkraft F_B = (−e)·(x × z)·v·B = +e·v·B·y: Sie zeigt nach oben. Bei v₀ ist ihr Betrag 3 und hebt F_E = (0 | −3) auf. Bei 3·v₀ ist F_B = (0 | 9), die elektrische Kraft bleibt (0 | −3). Die Summe ist (0 | 6): Das schnelle Ion wird in Richtung der Magnetkraft abgelenkt.',
    fw: 'Im Wien-Filter wirken elektrische und magnetische Kraft gleichzeitig auf das Ion. Für die Richtung der Magnetkraft muss man die Flugrichtung, die Feldrichtung und das Vorzeichen der Ladung berücksichtigen.',
    instruction: 'Tippe die Pfeilspitze der resultierenden Kraft im Koordinatensystem an:',
  }),
  mc({
    key: 'anw-mc-filter-zweck',
    q: 'Warum schickt man die Ionen in einem Massenspektrometer vor dem Eintritt in das ablenkende Magnetfeld durch einen Wien-Filter?',
    right: 'Nur Ionen einheitlicher Geschwindigkeit sollen eintreten, damit der Radius allein von m/q abhängt.',
    wrong: [
      'Er trennt die Ionen nach ihrer Masse, noch bevor sie das ablenkende Magnetfeld erreichen.',
      'Er erhöht die Geschwindigkeit aller Ionen, damit sie den Detektor überhaupt erreichen.',
      'Er macht alle Ionen einfach positiv geladen, damit ihre Radien vergleichbar sind.',
    ],
    why: 'Der Radius r = m·v/(q·B) hängt von der Geschwindigkeit ab. Haben die Ionen eines Stoffs verschiedene Geschwindigkeiten, verschmiert jede Linie zu einem breiten Band. Der Wien-Filter lässt nur Ionen mit v = E/B₁ passieren; dann bestimmt allein das Verhältnis m/q den Radius. Weder Masse noch Ladung noch Betrag der Geschwindigkeit werden im Filter verändert.',
    fw: 'Der Radius einer Kreisbahn im Magnetfeld hängt von mehreren Größen des Ions ab, nämlich von Masse, Ladung und Geschwindigkeit. Ein Wien-Filter nutzt elektrische und magnetische Kraft gleichzeitig.',
  }),
  mc({
    key: 'anw-mc-gleicher-ort',
    q: 'In einem Massenspektrometer treffen ²⁰Ne²⁺-Ionen (Masse 20 u) und ¹⁰B⁺-Ionen (Masse 10 u) mit derselben Geschwindigkeit am selben Ort auf die Detektorplatte. Warum?',
    right: 'Der Radius hängt über m/q ab, und dieses Verhältnis ist für beide Ionen gleich groß.',
    wrong: [
      'Beide Ionen haben dieselbe Masse, nur ihre Ladung unterscheidet sich.',
      'Die Masse spielt im Magnetfeld keine Rolle, nur die Geschwindigkeit zählt.',
      'Ne²⁺ ist doppelt so schwer wie B⁺, deshalb muss sein Radius doppelt so groß sein.',
    ],
    why: 'Es ist r = m·v/(q·B) ~ m/q. Für ²⁰Ne²⁺ ist m/q = 20 u / 2e = 10 u/e, für ¹⁰B⁺ ist m/q = 10 u / e = 10 u/e. Gleiches Verhältnis bedeutet gleichen Radius. Das Massenspektrometer misst deshalb eigentlich das Verhältnis m/q.',
    fw: 'Der Radius einer Kreisbahn im Magnetfeld folgt aus der Gleichung r = m·v/(q·B). Man setzt Masse und Ladung beider Ionen ein und vergleicht, welche Größen sich unterscheiden und welche gleich sind.',
  }),
  srt({
    key: 'anw-sort-massenbestimmung',
    q: 'Ein Massenspektrometer besteht aus einem Wien-Filter (Felder E und B₁) und einem zweiten Magnetfeld B₂, in dem die Ionen auf einem Kreis mit dem Radius r laufen. Ordne die Schritte, mit denen man die Masse m der Ionen aus E, B₁, B₂, r und der Ladung q gewinnt.',
    inOrder: [
      'Wien-Filter: Elektrische und magnetische Kraft heben sich auf, q·E = q·v·B₁.',
      'Geschwindigkeit der durchgelassenen Ionen: v = E/B₁.',
      'Mit dieser Geschwindigkeit im zweiten Feld: Lorentzkraft als Zentripetalkraft, q·v·B₂ = m·v²/r.',
      'Nach der Masse auflösen: m = q·B₂·r/v.',
      'Die Geschwindigkeit einsetzen: m = q·B₁·B₂·r/E.',
    ],
    why: 'Der Filter liefert zuerst die Geschwindigkeit, denn ohne sie lässt sich der Radius nicht auswerten. Danach setzt man im zweiten Feld Lorentzkraft und Zentripetalkraft gleich, löst nach m auf und setzt die Geschwindigkeit ein. So hängt die Masse nur von messbaren Größen ab.',
    fw: 'Ein Massenspektrometer verknüpft zwei Gleichgewichtsbedingungen: im Filter das Gleichgewicht von elektrischer und magnetischer Kraft, im Ablenkfeld das von Lorentzkraft und Zentripetalkraft. Die Reihenfolge ergibt sich daraus, welche Größe wofür gebraucht wird.',
  }),
  ce({
    key: 'anw-ce-zyklotron-endenergie',
    q: 'Ein Zyklotron beschleunigt Teilchen, bis sie auf dem äußersten Bahnkreis mit dem Radius R laufen. Ordne jeder Änderung (alles andere bleibt gleich) die Wirkung auf die Endenergie der Teilchen zu.',
    pairs: [
      ['Die Flussdichte B wird verdoppelt.', 'Die Endenergie wird viermal so groß.'],
      ['Der äußere Radius R wird halbiert.', 'Die Endenergie sinkt auf ein Viertel.'],
      ['Die Wechselspannung zwischen den D-Hälften wird verdoppelt.', 'Die Endenergie bleibt gleich.'],
      ['Die Teilchenmasse wird verdoppelt (gleiche Ladung).', 'Die Endenergie halbiert sich.'],
    ],
    why: 'Am Rand gilt v = q·B·R/m, also E = ½·m·v² = (q·B·R)²/(2·m). Die Endenergie ist proportional zu B² und R² und umgekehrt proportional zu m. Die Wechselspannung kommt nicht vor: Sie bestimmt nur, wie viele Umläufe nötig sind, um den Radius R zu erreichen.',
    fw: 'Beim Verlassen läuft das Teilchen auf dem äußersten Bahnkreis. Seine Geschwindigkeit dort folgt aus der Kreisbahn-Bedingung im Magnetfeld; daraus erhält man seine kinetische Energie.',
    leftTitle: 'Änderung',
    rightTitle: 'Wirkung auf die Endenergie',
  }),
  pm({
    key: 'anw-pm-geraete',
    q: 'Ordne jedem Bauteil seine Aufgabe in Massenspektrometer bzw. Zyklotron zu.',
    pairs: [
      ['Wien-Filter', 'Lässt nur Ionen einer bestimmten Geschwindigkeit geradlinig passieren'],
      ['Magnetfeld des Spektrometers', 'Lenkt die Ionen je nach m/q auf Halbkreise verschiedenen Radius'],
      ['Detektorplatte', 'Registriert Auftreffort und Anzahl der Ionen'],
      ['D-förmige Hohlelektroden des Zyklotrons', 'Innen elektrisch feldfrei; im Spalt zwischen ihnen wird beschleunigt'],
    ],
    why: 'Der Wien-Filter wählt aus, das Magnetfeld sortiert nach m/q, und der Detektor zeigt Ort und Zahl der Ionen an. Im Zyklotron schirmen die Hohlelektroden das elektrische Feld im Inneren ab; das Teilchen läuft dort nur unter dem Einfluss des Magnetfeldes auf einem Halbkreis und wird erst im Spalt beschleunigt.',
    fw: 'Massenspektrometer und Zyklotron kombinieren elektrische und magnetische Felder. Jedes Bauteil übernimmt in dieser Kombination eine feste Teilaufgabe.',
  }),
  ms({
    key: 'anw-ms-spektrum',
    q: 'Ein Massenspektrometer liefert nach dem Wien-Filter Ionen einheitlicher Geschwindigkeit, die in einem festen Magnetfeld Halbkreise beschreiben. Welche Aussagen über das Spektrum sind richtig?',
    right: [
      'Zwei Isotope mit größerem Massenunterschied haben weiter auseinanderliegende Auftreffpunkte.',
      'Zweifach geladene Ionen treffen näher am Eintrittsspalt auf als einfach geladene Ionen gleicher Masse.',
      'Die Höhe eines Signals ist ein Maß für die Häufigkeit des zugehörigen Isotops.',
    ],
    wrong: [
      'Schwerere Ionen treffen näher am Eintrittsspalt auf als leichtere Ionen gleicher Ladung.',
      'Der Detektor misst direkt die Masse der Ionen in u.',
      'Die Auftreffpunkte hängen nicht von der Flussdichte des zweiten Magnetfeldes ab.',
    ],
    why: 'Der Abstand vom Spalt ist 2r mit r = m·v/(q·B), also proportional zu m/q: Größerer Massenunterschied bedeutet größeren Abstand, doppelte Ladung halbiert den Radius. Gemessen werden Auftreffort und Zahl der Ionen; die Masse folgt erst durch Rechnung aus dem Ort, und r hängt umgekehrt proportional von B ab.',
    fw: 'Der Auftreffpunkt eines Ions liegt bei einem Halbkreis im Abstand 2r vom Eintrittsspalt, mit r = m·v/(q·B). Was ein Detektor unmittelbar registriert und was erst durch Rechnung folgt, muss man für jede Aussage getrennt überlegen.',
  }),
)

// ─── Szenario-Gruppen und Generatoren ──────────────────────────────────────────

/**
 * Szenario-Gruppen: Aufgaben derselben Gruppe teilen eine Content-Identität (contentIds), damit
 * höchstens eine davon in einer Runde vorkommt (Regel 0c, uniqueRound.taskContentIds). Die
 * dedupeKeys bleiben verschieden. Jedes Thema behält danach mindestens 12 unabhängige Identitäten.
 */
const SCENARIO_GROUPS: Record<string, string> = {
  // lorentz: Kraftpfeil aus v und B konstruieren (Proton bzw. Elektron im Gitter)
  [K + 'lorentz-click-kraft-proton']: 'j11lk-lb9-szenario-lorentz-kraftpfeil',
  [K + 'lorentz-click-kraft-elektron']: 'j11lk-lb9-szenario-lorentz-kraftpfeil',
  // lorentz: Hall-Spannung aus B, I, n, e, d berechnen (Kupferfolie bzw. Siliciumplättchen)
  [K + 'lorentz-hall-kupfer']: 'j11lk-lb9-szenario-lorentz-hall-vorwaerts',
  [K + 'lorentz-meter-hall-silicium']: 'j11lk-lb9-szenario-lorentz-hall-vorwaerts',
  // bahn: Mittelpunkt der Kreisbahn eines Protons finden (antippen bzw. zeichnen)
  [K + 'bahn-click-mittelpunkt']: 'j11lk-lb9-szenario-bahn-mittelpunkt',
  [K + 'bahn-draw-kreisbahn']: 'j11lk-lb9-szenario-bahn-mittelpunkt',
}

const withScenarioGroups =
  (gen: Topic['generate']): Topic['generate'] =>
  (rng) => {
    const task = gen(rng)
    const group = task.dedupeKey ? SCENARIO_GROUPS[task.dedupeKey] : undefined
    return group ? { ...task, contentIds: [...(task.contentIds ?? []), group] } : task
  }

export const PHYSIK_J11LK_LB9_NEU_GENERATORS: Record<string, Topic['generate']> = {
  'ph-j11lk-lb9-efeld': withScenarioGroups(efeld),
  'ph-j11lk-lb9-lorentz': withScenarioGroups(lorentz),
  'ph-j11lk-lb9-bahn': withScenarioGroups(bahn),
  'ph-j11lk-lb9-anwendung': withScenarioGroups(anwendung),
}
