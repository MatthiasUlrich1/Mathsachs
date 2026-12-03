/**
 * Physik Gymnasium Sachsen, JGS 11 Leistungskurs, Lernbereich 8: Magnetisches Feld.
 * Neu-Aufgabenbanken für bisher leere Themen (händisch formuliert; neu: true / released: false,
 * nur für Prüfer und Entwickler sichtbar).
 *
 * Diese Datei liefert Generatoren für alle IDs in PHYSIK_J11LK_LB8_NEU_TOPIC_IDS:
 *
 *   - ph-j11lk-lb8-magnet  Magnetfeldquellen (Dauermagnet, Strom, Erdfeld, Elementarmagnete)
 *   - ph-j11lk-lb8-linien  Feldlinien Magnet (Feldlinienbilder, Überlagerung, B als Vektor, Hallsonde)
 *   - ph-j11lk-lb8-strom   Magnetfeld um Leiter (B = μ₀·I/(2π·r), parallele Leiter, Ampere)
 *   - ph-j11lk-lb8-spule   Spulenfeld (B = μ₀·N·I/l, Permeabilitätszahl, Eisenkern)
 *
 * Handgeschriebenes Geschwister (physik11lk.ts, laut Gliederung im selben Lernbereich):
 * ph-j11lk-lb8-mfeld (Magnetisches Feld; drei allgemeine Einfachauswahl-Fragen zur Rechten-Hand-Regel,
 * zu geschlossenen Feldlinien und zum Nordpol). Diese Fragen kommen hier nicht vor.
 *
 * Abgrenzung (nur gelesen, nichts geändert):
 * - Grundkurs: ph-j11gk-lb3-spule „Spule und Induktion (Einblick)“ (physikJ11gkLb3NeuTopics.ts) rechnet
 *   mit 600 Windungen auf 0,30 m, 20 cm / 3,77 mT, 400 Windungen Kupferdraht und 300 Windungen im
 *   Erdfeldvergleich und fragt Eisenkern und Polung in Standardlage ab. Hier: andere Zahlen und
 *   Szenarien (Drahtdicke als Windungsdichte, Eisenkern mit μr und Sättigung, Spulenquerschnitt mit
 *   Punkt/Kreuz), nichts zu Induktion. ph-j11gk-lb4-* (Lorentzkraft, Bahnformen, Hall-Sensor-Spannung)
 *   kommt nicht vor; die Hallsonde erscheint nur als Messgerät für B (qualitativ).
 * - Sek I: K7 LB1 (Magnet, Feldlinienfotos mit Eisenfeilspänen, Kompass am Pol, Stabmagnet teilen,
 *   Elementarmagneten-Modell, Magnetisieren/Entmagnetisieren) und K6 LB4 (Magnetwirkung des Stroms).
 *   Hier: Vektor, Zerlegung, Betragsformeln, Curie-Temperaturen, Stoffklassen, μr.
 * - Innerhalb der Oberstufe: ph-j11lk-lb9-* (Lorentzkraft, Teilchen im Feld) und ph-j11lk-lb10-*
 *   (Fluss, Induktion) kommen später; hier nur die Felder selbst. Die Kraft zwischen zwei parallelen
 *   Leitern wird ohne Lorentzkraft-Herleitung als Folge des Feldes des anderen Leiters behandelt.
 *
 * Konventionen:
 * - Konstanten stehen in der Aufgabe: μ₀ = 4π·10⁻⁷ Vs/(Am) (≈ 1,2566·10⁻⁶ Vs/(Am)), e = 1,602·10⁻¹⁹ C.
 *   Für den geraden Leiter gilt B = μ₀·I/(2π·r) = 2·10⁻⁷ Vs/(Am) · I/r.
 * - Eingaben ohne Exponenten: Einheitenvorsätze (µT, mT, mN, mA) oder Einheit in der Frage. Toleranz
 *   etwa 1,5 % des Sollwerts (gerundete Konstanten).
 * - Richtungsfragen: Blick von vorn auf die Zeichenebene, x nach rechts, y nach oben, „heraus“ = auf
 *   den Betrachter zu (⊙), „hinein“ = vom Betrachter weg (⊗). Stromrichtung ist stets die technische
 *   (von Plus nach Minus). Rechte-Hand-Regel: Daumen = Stromrichtung, gekrümmte Finger = Umlaufsinn
 *   der Feldlinien; bei der Spule: Finger = Stromumlauf, Daumen = Feldrichtung im Inneren (= Nordpol).
 * - Erdfeld: Modellwerte (Gesamtfeld knapp 50 µT, Inklination in Mitteleuropa rund 66°); in Aufgaben
 *   stehen die verwendeten Werte jeweils dabei. Deklination östlich positiv.
 * - Das Koordinatengitter beschriftet die Achsen nur mit x und y: Größen und Einheiten stehen in der
 *   Frage. Vektoren als Pfeile: Fuß im Ursprung, Spitze wird angetippt (coordinateClickTask).
 *
 * Regeln (docs/PHYSIK-GYM-AUSBAU-PLAN.md, physik-agent-regeln, physik-content-auftrag-p6.md):
 * - Alles bleibt neu: true / released: false; freigegebene Generatoren werden nicht angefasst.
 *   HAND_WRITTEN gewinnt bei Überschneidung.
 * - Leistungskurs-Niveau (Vektorzerlegung, Betragsformeln, Winkelfunktionen); kein Hochschulstoff
 *   (kein Biot-Savart-Integral, kein Durchflutungssatz als Integral).
 * - Mindestens 12 unabhängige Identitäten je Thema (SCENARIO_GROUPS), eigener dedupeKey je Aufgabe
 *   (Präfix ph:j11lkn:), Einfachauswahl höchstens 35 %, Rechnen höchstens 50 %.
 * - Das vor dem Prüfen sichtbare Fachwissen nennt nie die konkrete Antwort.
 * Prüfen: npx vitest run physikNeuQuality -t "J11LK LB8:"
 */
import type { Rng } from '../lib/rng'
import type { CoordinateScene } from '../lib/coordinateScene'
import {
  barChartTask,
  causeEffectTask,
  choicePickTask,
  coordinateClickTask,
  coordinateDrawTask,
  meterReadTask,
  mixedVariants,
  multiSelectTask,
  numberLineMultiTask,
  pairMatchTask,
  valueTask,
} from './taskHelpers'
import type { Task, Topic } from './types'

export const PHYSIK_J11LK_LB8_NEU_TOPIC_IDS: readonly string[] = [
  'ph-j11lk-lb8-magnet',
  'ph-j11lk-lb8-linien',
  'ph-j11lk-lb8-strom',
  'ph-j11lk-lb8-spule',
]

// ─── lokale Helfer (nur in dieser Datei) ──────────────────────────────────────

/** dedupeKey-Präfix dieser Datei (Oberstufe, Leistungskurs 11, Neu-Bank). */
const K = 'ph:j11lkn:'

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
  tolerance?: number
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
        ...(s.tolerance !== undefined ? { tolerance: s.tolerance } : {}),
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
  instrument: 'amperemeter' | 'voltmeter'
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

/** Zeigermessgerät ablesen bzw. einstellen (meterReadTask). */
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

// ─── ph-j11lk-lb8-magnet: Magnetfeldquellen ───────────────────────────────────

const magnet: Topic['generate'] = mixedVariants(
  val({
    key: 'magnet-erdfeld-horizontal',
    q: 'An einem Ort hat das Erdmagnetfeld die Flussdichte 48 µT. Die Feldlinien sind dort um die Inklination 66° gegen die Waagerechte geneigt. Wie groß ist die waagerechte Komponente der Flussdichte, die auf eine Kompassnadel wirkt? Gib sie in µT an.',
    value: 19.5,
    unit: 'µT',
    eps: 0.3,
    why: 'Die waagerechte Komponente liegt in der Ebene der Erdoberfläche: B_h = B · cos(I) = 48 µT · cos 66° = 48 µT · 0,407 ≈ 19,5 µT. Die senkrechte Komponente wäre B · sin 66° ≈ 43,9 µT.',
    fw: 'Der Vektor B des Erdfelds lässt sich in eine waagerechte und eine senkrechte Komponente zerlegen. Die Inklination I ist der Winkel zwischen B und der Waagerechten; die Komponenten ergeben sich über Kosinus und Sinus dieses Winkels.',
  }),
  val({
    key: 'magnet-inklination-winkel',
    q: 'Eine Messstation bestimmt am Erdfeld die waagerechte Komponente 18 µT und die senkrechte Komponente 42 µT (nach unten gerichtet). Wie groß ist die Inklination, also der Winkel zwischen der Feldrichtung und der Waagerechten? Gib das Ergebnis in Grad an.',
    value: 66.8,
    unit: '°',
    eps: 0.5,
    why: 'Der Tangens der Inklination ist das Verhältnis der Komponenten: tan I = B_senkrecht / B_waagerecht = 42 µT / 18 µT ≈ 2,33. Daraus folgt I = arctan(2,33) ≈ 66,8°.',
    fw: 'Aus den beiden Komponenten eines Vektors in einer Ebene bestimmt man den Winkel zur Waagerechten über den Tangens. Der Betrag des Gesamtfelds folgt dagegen aus dem Satz des Pythagoras für die Komponenten.',
  }),
  val({
    key: 'magnet-deklination-peilung',
    q: 'Die Kompassnadel zeigt an einem Ort 4° östlich der geografischen Nordrichtung (östliche Deklination). Eine Wanderin folgt der Richtung, die auf dem Kompass 40° anzeigt; die Winkel zählen im Uhrzeigersinn von der Nadelrichtung „Nord“ aus. In welche geografische Richtung geht sie, gemessen im Uhrzeigersinn von geografisch Nord? Gib den Winkel in Grad an.',
    value: 44,
    unit: '°',
    eps: 0.5,
    why: 'Die Nadel zeigt auf magnetisch Nord, das 4° im Uhrzeigersinn von geografisch Nord liegt. Die Kompasspeilung wird von magnetisch Nord aus gezählt, die geografische Richtung ist daher um die Deklination größer: 40° + 4° = 44°.',
    fw: 'Die Deklination ist der Winkel zwischen der geografischen Nordrichtung und der Richtung, in die eine waagerechte Kompassnadel zeigt. Sie hängt vom Ort und von der Zeit ab.',
  }),
  val({
    key: 'magnet-bahnstrom',
    q: 'Im Bohrschen Modell (ein stark vereinfachtes Atommodell) umkreist das Elektron des Wasserstoffatoms den Kern auf der Bahn mit dem Radius 52,9 pm und 6,58·10¹⁵-mal pro Sekunde. Man fasst den Umlauf als Kreisstrom auf. Eine Stromschleife mit der Stromstärke I und der Fläche A hat das magnetische Moment m = I·A. Wie groß ist m? Gib es in der Einheit 10⁻²⁴ A·m² an (e = 1,602·10⁻¹⁹ C).',
    value: 9.27,
    unit: '10⁻²⁴ A·m²',
    eps: 0.14,
    why: 'Pro Sekunde fließt die Ladung e·f an einer Stelle der Bahn vorbei: I = e·f = 1,602·10⁻¹⁹ C · 6,58·10¹⁵ s⁻¹ ≈ 1,054 mA. Die Bahnfläche ist A = π·r² = π · (52,9·10⁻¹² m)² ≈ 8,79·10⁻²¹ m². Damit gilt m = I·A ≈ 1,054·10⁻³ A · 8,79·10⁻²¹ m² ≈ 9,27·10⁻²⁴ A·m². Das ist das Bohrsche Magneton, die natürliche Einheit atomarer magnetischer Momente.',
    fw: 'Eine umlaufende Ladung wirkt wie ein Kreisstrom, die Stromstärke ist die pro Zeit durch einen Querschnitt tretende Ladung. Das magnetische Moment einer Stromschleife legt fest, wie stark sie ein Magnetfeld erzeugt und wie sie sich in einem äußeren Feld ausrichtet; Bahnbewegung der Elektronen ist eine Ursache atomarer Momente.',
  }),
  bar({
    key: 'magnet-bar-erdfeld-orte',
    q: 'Das Erdfeld hat an drei Orten (Modellwerte) diese Gesamtflussdichten und Inklinationen: Ort A (Äquatornähe) 32 µT bei 0°, Ort B 48 µT bei 60°, Ort C (nahe einem magnetischen Pol) 60 µT bei 90°. Baue das Säulendiagramm der waagerechten Komponente an den drei Orten.',
    categories: ['Ort A', 'Ort B', 'Ort C'],
    data: [32, 24, 0],
    yMax: 40,
    step: 4,
    yLabel: 'B_waagerecht in µT',
    solution: 'Ort A: 32 µT, Ort B: 24 µT, Ort C: 0 µT',
    why: 'Die waagerechte Komponente ist B · cos(I). Ort A: 32 µT · cos 0° = 32 µT. Ort B: 48 µT · cos 60° = 24 µT. Ort C: 60 µT · cos 90° = 0 µT, dort steht das Feld senkrecht zur Erdoberfläche und eine Kompassnadel hätte keine Vorzugsrichtung.',
    fw: 'Die waagerechte Komponente des Erdfelds ergibt sich aus Gesamtbetrag und Inklination. Sie legt fest, wie gut ein normaler Kompass an einem Ort funktioniert.',
  }),
  nl({
    key: 'magnet-numberline-curie',
    q: 'Die Curie-Temperaturen betragen in Kelvin: Eisen 1043 K, Nickel 631 K, Kobalt 1388 K. Ab dieser Temperatur sind die Stoffe nicht mehr ferromagnetisch. Rechne sie in °C um (0 °C = 273 K) und setze jeden Stoff auf die Celsius-Skala.',
    min: 0,
    max: 1200,
    step: 100,
    labelEvery: 2,
    snap: 1,
    tolerance: 20,
    items: [
      { id: 'ni', label: 'Ni', value: 358 },
      { id: 'fe', label: 'Fe', value: 770 },
      { id: 'co', label: 'Co', value: 1115 },
    ],
    solution: 'Nickel 358 °C, Eisen 770 °C, Kobalt 1115 °C',
    why: 'Celsius-Temperatur = Kelvin-Temperatur − 273: Nickel 631 − 273 = 358 °C, Eisen 1043 − 273 = 770 °C, Kobalt 1388 − 273 = 1115 °C. Oberhalb dieser Temperatur verliert der jeweilige Stoff seine spontane Magnetisierung.',
    fw: 'Die Curie-Temperatur ist stoffspezifisch: Oberhalb davon überwiegt die thermische Bewegung, die Ordnung der atomaren magnetischen Momente bricht zusammen und der Stoff verhält sich paramagnetisch. Zwischen Kelvin und Celsius besteht ein fester Unterschied von etwa 273.',
    instruction: 'Ziehe jedes Elementsymbol auf die zugehörige Temperatur in °C.',
  }),
  click({
    key: 'magnet-click-erdfeld-vektor',
    q: 'Eine Zeichnung zeigt die Nord-Süd-Ebene an einem Ort der Nordhalbkugel. Die x-Achse zeigt nach Norden, die y-Achse nach oben (1 Einheit entspricht 10 µT). Das Erdfeld hat dort die waagerechte Komponente 20 µT nach Norden und die senkrechte Komponente 40 µT nach unten. Der Fuß des Feldpfeils liegt im Ursprung O. Tippe auf die Spitze des B-Vektors.',
    points: [{ x: 2, y: -4 }],
    xRange: [-1, 5],
    yRange: [-6, 2],
    markers: [{ x: 0, y: 0, label: 'O' }],
    solution: 'Pfeilspitze bei (2 | −4)',
    why: 'Die Spitze ergibt sich aus der Summe der Komponenten: 2 Einheiten nach Norden (x = 2) und 4 Einheiten nach unten (y = −4). Der Pfeil steht damit steil nach unten geneigt, tan I = 4/2, die Inklination beträgt etwa 63°.',
    fw: 'Ein Vektor wird durch seine Komponenten festgelegt: Die Spitze liegt vom Fuß aus um die Komponenten in x- und y-Richtung versetzt. Das Vorzeichen gibt die Richtung relativ zur Achse an.',
    instruction: 'Tippe auf den Punkt, an dem die Pfeilspitze liegt:',
  }),
  pm({
    key: 'magnet-pm-erdfeld-begriffe',
    q: 'Ordne jedem Begriff zum Erdmagnetfeld die passende Beschreibung zu.',
    pairs: [
      ['Inklination', 'Winkel zwischen der Feldrichtung und der Waagerechten'],
      ['Deklination', 'Winkel zwischen magnetischer und geografischer Nordrichtung'],
      ['Horizontalkomponente', 'Anteil des Felds in der Waagerechten, der den Kompass ausrichtet'],
      ['Vertikalkomponente', 'Anteil des Felds senkrecht zur Erdoberfläche'],
    ],
    why: 'Inklination und Deklination sind Winkel (Neigung gegen die Waagerechte bzw. Abweichung der Nadel von geografisch Nord). Horizontal- und Vertikalkomponente sind die Beträge der beiden Teile des Vektors.',
    fw: 'Das Erdfeld wird an jedem Ort durch den Vektor B beschrieben. Man gibt ihn durch Betrag, Neigungswinkel und Abweichung vom geografischen Norden an oder durch seine Komponenten.',
  }),
  pm({
    key: 'magnet-pm-stoffklassen',
    q: 'Ordne jedem Stoff sein Verhalten in einem äußeren Magnetfeld zu.',
    pairs: [
      ['Eisen (ferromagnetisch)', 'wird stark magnetisiert und stark ins Feld gezogen'],
      ['Aluminium (paramagnetisch)', 'wird nur sehr schwach ins Feld gezogen'],
      ['Kupfer (diamagnetisch)', 'wird sehr schwach aus dem Feld gedrängt'],
    ],
    why: 'Bei Ferromagneten richten sich ganze Bereiche atomarer Momente aus. Paramagnetische Stoffe haben ungeordnete Momente, die sich im Feld nur wenig ausrichten. Diamagnetische Stoffe bilden im Feld ein schwaches Gegenfeld und werden abgestoßen.',
    fw: 'Stoffe verhalten sich im Magnetfeld sehr unterschiedlich. Entscheidend ist, ob atomare magnetische Momente vorhanden sind und ob sie sich gegenseitig ausrichten.',
  }),
  ms({
    key: 'magnet-ms-quellen',
    q: 'Welche Aussagen zu den Quellen von Magnetfeldern sind richtig?',
    right: [
      'Ein Strom im Draht ist von einem Magnetfeld umgeben.',
      'Atomare magnetische Momente gehen auf Spin und Bahnbewegung der Elektronen zurück.',
      'In einem Dauermagneten sind sehr viele atomare Momente gleich ausgerichtet.',
    ],
    wrong: [
      'Eine ruhende elektrische Ladung ist von einem Magnetfeld umgeben.',
      'Ein Magnetfeld kann nur von Eisen ausgehen, nie von einem Strom.',
    ],
    why: 'Magnetfelder haben bewegte Ladungen zur Ursache: Ströme in Leitern oder, bei Dauermagneten, die Momente der Elektronen in den Atomen. Eine ruhende Ladung erzeugt nur ein elektrisches Feld, und auch ein Strom ohne Eisen hat ein Magnetfeld.',
    fw: 'Jedes Magnetfeld lässt sich auf bewegte elektrische Ladungen zurückführen. In Materie tragen Bahnbewegung und Spin der Elektronen zu magnetischen Momenten bei.',
  }),
  ms({
    key: 'magnet-ms-erdfeld-ursache',
    q: 'Welche Aussagen zum Erdmagnetfeld sind richtig?',
    right: [
      'Es wird vor allem durch Strömungen leitfähiger Eisenschmelze im äußeren Erdkern erzeugt.',
      'Die Lage der magnetischen Pole ändert sich im Lauf der Zeit.',
      'Die Polarität des Erdfelds hat sich in der Erdgeschichte mehrfach umgekehrt.',
    ],
    wrong: [
      'Der Erdkern ist ein dauermagnetisierter Eisenblock unterhalb seiner Curie-Temperatur.',
      'Die Deklination ist an jedem Ort der Erde gleich null.',
    ],
    why: 'Im Erdinneren herrschen weit über 770 °C, deshalb kann der Kern kein Dauermagnet sein; das Feld entsteht durch bewegte, elektrisch leitfähige Schmelze (Geodynamo). Dessen Strömungen verändern sich, daher wandern die Pole und kehren sich gelegentlich um. Die Deklination hängt vom Ort ab.',
    fw: 'Über das Erdfeld weiß man aus Messreihen von Observatorien und aus der Magnetisierung alter Gesteine. Beide Datenquellen reichen unterschiedlich weit in die Vergangenheit zurück.',
  }),
  mc({
    key: 'magnet-mc-bewegte-ladung',
    q: 'Ein Elektron bewegt sich im Vakuum mit konstanter Geschwindigkeit geradlinig durch einen Raum ohne äußere Felder. Welche Aussage zu den Feldern, die das Elektron selbst erzeugt, ist richtig?',
    right: 'Es erzeugt ein elektrisches Feld und wegen seiner Bewegung zusätzlich ein Magnetfeld.',
    wrong: [
      'Es erzeugt nur ein elektrisches Feld; ein Magnetfeld entsteht erst bei Beschleunigung.',
      'Es erzeugt kein elektrisches Feld, solange es sich gleichförmig bewegt.',
      'Es erzeugt nur ein Magnetfeld, weil Elektronen negativ geladen sind.',
    ],
    why: 'Jede Ladung ist von einem elektrischen Feld umgeben. Bewegt sie sich, bildet sie zusätzlich ein Magnetfeld aus, dessen Feldlinien die Bahn umkreisen; dafür ist keine Beschleunigung nötig.',
    fw: 'Ein Strom ist die Bewegung von Ladungsträgern. Das elektrische Feld einer Ladung weist man mit der Kraft auf eine Probeladung nach, ein Magnetfeld mit einer Magnetnadel.',
  }),
  mc({
    key: 'magnet-mc-weich-hart',
    q: 'Ein Transformatorkern soll sich im Wechselfeld leicht und ständig ummagnetisieren lassen, ein Lautsprechermagnet dagegen dauerhaft magnetisiert bleiben. Welche Materialwahl passt?',
    right: 'Kern aus Weicheisen, Lautsprechermagnet aus hartmagnetischem Material',
    wrong: [
      'Kern aus hartmagnetischem Stahl, Lautsprechermagnet aus Weicheisen',
      'Kern aus Kupfer, Lautsprechermagnet aus hartmagnetischem Material',
      'Kern aus Aluminium, Lautsprechermagnet aus Weicheisen',
    ],
    why: 'Bei Weicheisen lassen sich die Bereiche gleicher Magnetisierung schon durch kleine Felder umklappen, es behält fast keine Magnetisierung. Hartmagnetische Werkstoffe halten ihre Ausrichtung und eignen sich als Dauermagnete. Kupfer und Aluminium sind nicht ferromagnetisch.',
    fw: 'Ferromagnetische Stoffe unterscheiden sich darin, wie viel Magnetisierung nach dem Abschalten eines äußeren Feldes zurückbleibt (Remanenz) und wie stark ein Gegenfeld sein muss, um sie zu löschen (Koerzitivfeldstärke). Beide Eigenschaften bestimmen, wofür ein Werkstoff technisch taugt.',
  }),
  mc({
    key: 'magnet-mc-inklination-pol',
    q: 'Eine Magnetnadel, die sich in jeder Richtung frei einstellen kann, steht an einem Ort senkrecht; ihr Nordpol zeigt nach unten. Wo kann sich der Beobachter befinden?',
    right: 'in der Nähe des magnetischen Pols in der Nordpolregion',
    wrong: [
      'in der Nähe des Äquators, weil dort das Feld senkrecht steht',
      'in der Nähe des magnetischen Pols in der Südpolregion',
      'in Mitteleuropa, weil dort die Inklination 90° beträgt',
    ],
    why: 'Die Feldlinien des Erdfelds treten in der Nordpolregion senkrecht in die Erde ein (Inklination 90°), und der Nordpol der Nadel folgt der Feldrichtung nach unten. Am Äquator verlaufen sie waagerecht, in der Südpolregion zeigt der Nordpol der Nadel nach oben.',
    fw: 'Die Inklination des Erdfelds nimmt vom Äquator zu den Polen zu: Am Äquator liegt die Nadel waagerecht, an den Polen steht sie senkrecht. Ob der Nordpol der Nadel dabei nach unten oder oben zeigt, hängt von der Halbkugel ab.',
  }),
  ce({
    key: 'magnet-ce-vorgang-folge',
    q: 'Ordne jedem Vorgang die zugehörige Folge zu.',
    pairs: [
      ['Ein Eisenstab wird in ein starkes äußeres Feld gebracht', 'Bereiche mit passender Magnetisierung wachsen auf Kosten der übrigen'],
      ['Ein Magnet wird über seine Curie-Temperatur erhitzt', 'Die Ordnung der atomaren Momente bricht zusammen'],
      ['Ein Ferromagnet wird in einem Wechselfeld mit langsam abnehmender Amplitude ummagnetisiert', 'Die Magnetisierung geht schrittweise gegen null'],
    ],
    leftTitle: 'Vorgang',
    rightTitle: 'Folge',
    why: 'Im äußeren Feld vergrößern sich die Bereiche, deren Momente zum Feld passen (Weißsche Bezirke). Oberhalb der Curie-Temperatur zerstört die Wärmebewegung die Ordnung. Im abklingenden Wechselfeld richten sich die Bereiche immer schwächer aus und bleiben am Ende ungeordnet; so entmagnetisiert man Werkstoffe.',
    fw: 'Ferromagnetismus beruht auf der Ordnung atomarer Momente in kleinen Bereichen. Äußere Felder und Temperatur beeinflussen diese Ordnung.',
  }),
)

// ─── ph-j11lk-lb8-linien: Feldlinien Magnet ───────────────────────────────────

const linien: Topic['generate'] = mixedVariants(
  val({
    key: 'linien-betrag-senkrecht',
    q: 'Am Punkt P überlagern sich zwei Magnetfelder, deren Flussdichten senkrecht aufeinander stehen: B₁ hat den Betrag 36 µT, B₂ den Betrag 48 µT. Wie groß ist der Betrag der resultierenden Flussdichte? Gib ihn in µT an.',
    value: 60,
    unit: 'µT',
    eps: 0.5,
    why: 'Die Flussdichten addieren sich als Vektoren. Stehen sie senkrecht aufeinander, gilt der Satz des Pythagoras: B = √(36² + 48²) µT = √(1296 + 2304) µT = √3600 µT = 60 µT.',
    fw: 'Die magnetische Flussdichte B ist ein Vektor, sie hat Betrag und Richtung. Zwei Felder am selben Ort überlagern sich ungestört: B = B₁ + B₂ als Vektorsumme, nicht als Summe der Beträge.',
  }),
  val({
    key: 'linien-tangentenbussole',
    q: 'Eine Kompassnadel zeigt zunächst nach Norden; die waagerechte Erdfeldkomponente beträgt dort 18 µT. Dann wird quer dazu, in Ost-West-Richtung, ein zusätzliches waagerechtes Feld der Stärke 24 µT eingeschaltet. Um welchen Winkel dreht sich die Nadel aus der Nordrichtung? Gib ihn in Grad an.',
    value: 53.1,
    unit: '°',
    eps: 0.5,
    why: 'Die Nadel stellt sich in Richtung der Vektorsumme beider Felder ein. Die Komponenten stehen senkrecht aufeinander, daher gilt tan α = 24 µT / 18 µT ≈ 1,33 und α = arctan(1,33) ≈ 53,1°.',
    fw: 'Eine drehbare Magnetnadel richtet sich nach dem resultierenden Feld am Ort der Nadel. Der Winkel gegen eine der beiden senkrechten Feldrichtungen folgt aus dem Verhältnis der Beträge über den Tangens.',
  }),
  val({
    key: 'linien-hall-kalibrierung',
    q: 'Eine Hallsonde, deren Plättchen senkrecht zu den Feldlinien steht, zeigt in einem bekannten Feld der Flussdichte 0,50 T die Spannung 25 mV an. In einem zweiten Magnetfeld, ebenfalls senkrecht zum Plättchen, zeigt sie 7,2 mV. Wie groß ist dort die Flussdichte? Gib sie in mT an. Die Hallspannung ist zur Flussdichte proportional.',
    value: 144,
    unit: 'mT',
    eps: 2,
    why: 'Wegen der Proportionalität gilt B₂/B₁ = U₂/U₁. Also B₂ = 0,50 T · 7,2 mV / 25 mV = 0,144 T = 144 mT.',
    fw: 'Eine Hallsonde liefert eine Spannung, die zur Flussdichte senkrecht zum Plättchen proportional ist. Mit einem Magnetfeld bekannter Stärke lässt sich die Sonde daher eichen und danach unbekannte Felder messen.',
  }),
  meter({
    key: 'linien-meter-hallspannung',
    q: 'Eine Hallsonde steht senkrecht zu den Feldlinien im Spalt eines Magneten. Ein Millivoltmeter zeigt ihre Hallspannung. Lies die Spannung ab.',
    instrument: 'voltmeter',
    mode: 'read',
    min: 0,
    max: 50,
    majorStep: 10,
    minorStep: 1,
    unit: 'mV',
    value: 37,
    range: 'Messbereich 0 … 50 mV',
    solution: '37 mV',
    why: 'Zwischen zwei Zahlenmarken (Abstand 10 mV) liegen zehn Abschnitte, ein Abschnitt steht also für 1 mV. Der Zeiger steht sieben Abschnitte hinter der 30: 37 mV. Diese Spannung ist ein Maß für die Flussdichte im Spalt.',
    fw: 'Bei Zeigerinstrumenten bestimmt man zuerst, wofür ein Abschnitt der Skala steht, und zählt dann ab der nächsten Zahlenmarke. Die Hallspannung ist bei fester Sonde und festem Strom ein Maß für die Flussdichte senkrecht zum Plättchen.',
  }),
  bar({
    key: 'linien-bar-hallprofil',
    q: 'Eine Hallsonde wird entlang der Achse eines Stabmagneten vom Nordpol weg bewegt. Die Eichung der Sonde lautet 1 mV ↔ 5 µT. Die Hallspannungen in 1 cm, 2 cm und 4 cm Abstand vom Pol sind 16 mV, 4 mV und 1 mV. Baue das Säulendiagramm der Flussdichte.',
    categories: ['1 cm', '2 cm', '4 cm'],
    data: [80, 20, 5],
    yMax: 80,
    step: 5,
    yLabel: 'B in µT',
    solution: '80 µT, 20 µT und 5 µT',
    why: 'Jede Spannung wird mit der Eichung multipliziert: 16 mV · 5 µT/mV = 80 µT, 4 mV → 20 µT, 1 mV → 5 µT. Das Feld nimmt vom Pol aus schnell ab, nicht linear: Bei doppeltem Abstand sinkt B hier auf ein Viertel.',
    fw: 'Mit einer geeichten Hallsonde lässt sich die Flussdichte an verschiedenen Orten messen und als Profil darstellen. Die Eichung legt fest, welche Flussdichte zu einem Spannungswert gehört.',
  }),
  click({
    key: 'linien-click-addition',
    q: 'Am Punkt O (Ursprung) erzeugen zwei Quellen die Flussdichten B₁ und B₂. Beide Pfeile haben ihren Fuß in O; ihre Spitzen sind markiert (1 Einheit entspricht 1 mT). Tippe auf die Spitze des resultierenden Vektors B = B₁ + B₂, ebenfalls mit Fuß in O.',
    points: [{ x: 3, y: 4 }],
    xRange: [-3, 6],
    yRange: [-1, 6],
    markers: [
      { x: 0, y: 0, label: 'O' },
      { x: 4, y: 1, label: 'B1' },
      { x: -1, y: 3, label: 'B2' },
    ],
    solution: 'Spitze bei (3 | 4)',
    why: 'Die Vektoren werden komponentenweise addiert: B₁ = (4 | 1) und B₂ = (−1 | 3) ergeben B = (4 − 1 | 1 + 3) = (3 | 4). Der Betrag ist √(3² + 4²) mT = 5 mT.',
    fw: 'Vektoren addiert man komponentenweise oder zeichnerisch im Parallelogramm. Die Spitze des Summenvektors liegt, wenn alle Pfeile im selben Punkt beginnen, an der Summe der Koordinaten der Spitzen.',
    instruction: 'Tippe auf den Punkt, an dem die Spitze des Summenvektors liegt:',
  }),
  click({
    key: 'linien-click-kompensation',
    q: 'Am Punkt O wirken die Flussdichten B₁ und B₂ (1 Einheit entspricht 1 µT; die Spitzen der Pfeile mit Fuß in O sind markiert). Ein Zusatzfeld B₃ soll das Gesamtfeld an dieser Stelle zu null machen. Tippe auf die Spitze von B₃ (Fuß ebenfalls in O).',
    points: [{ x: -2, y: -2 }],
    xRange: [-4, 4],
    yRange: [-4, 5],
    markers: [
      { x: 0, y: 0, label: 'O' },
      { x: 3, y: -2, label: 'B1' },
      { x: -1, y: 4, label: 'B2' },
    ],
    solution: 'Spitze bei (−2 | −2)',
    why: 'Für B₁ + B₂ + B₃ = 0 muss B₃ = −(B₁ + B₂) sein. B₁ + B₂ = (3 − 1 | −2 + 4) = (2 | 2), also B₃ = (−2 | −2). Das Zusatzfeld hat denselben Betrag wie die Summe der beiden anderen und zeigt entgegengesetzt.',
    fw: 'Soll sich ein Störfeld aufheben, braucht man ein Zusatzfeld mit entgegengesetzter Richtung und gleichem Betrag wie die Vektorsumme der vorhandenen Felder. Solche Kompensation nutzt man etwa, um das Erdfeld aus Messaufbauten herauszuhalten.',
    instruction: 'Tippe auf den Punkt, an dem die Spitze von B₃ liegt:',
  }),
  click({
    key: 'linien-click-nadel',
    q: 'Ein Stabmagnet liegt waagerecht in der Zeichenebene, sein Nordpol N rechts bei (2 | 0), sein Südpol S links bei (−2 | 0). Über der Mitte liegt am Punkt P (0 | 3) der Mittelpunkt einer kleinen Kompassnadel der Länge 2 Einheiten. Die Nadel kann sich in der Zeichenebene frei drehen. Tippe auf den Punkt, auf den ihr Nordpol zeigt.',
    points: [{ x: -1, y: 3 }],
    xRange: [-4, 4],
    yRange: [-1, 5],
    markers: [
      { x: 2, y: 0, label: 'N' },
      { x: -2, y: 0, label: 'S' },
      { x: 0, y: 3, label: 'P' },
    ],
    solution: 'Nadelspitze bei (−1 | 3)',
    why: 'Außerhalb des Magneten verlaufen die Feldlinien vom Nordpol zum Südpol. Über der Mitte weist das Feld daher von der N-Seite (rechts) zur S-Seite (links), der Nordpol der Nadel folgt dieser Richtung und zeigt nach links. Mittelpunkt P(0 | 3) und Länge 2 ergeben die Spitze (−1 | 3).',
    fw: 'Die Feldrichtung ist als die Richtung festgelegt, in die der Nordpol einer Magnetnadel zeigt. Außerhalb eines Magneten verlaufen die Feldlinien vom Nordpol zum Südpol, innerhalb zurück.',
    instruction: 'Tippe auf den Punkt, auf den der Nordpol der Nadel zeigt:',
  }),
  pm({
    key: 'linien-pm-feldbilder',
    q: 'Ordne jeder Anordnung das passende Feldlinienbild zu.',
    pairs: [
      ['Langer Stabmagnet (Außenraum)', 'Linien laufen vom Nordpol zum Südpol und schließen sich im Inneren'],
      ['Innenraum einer langen Spule', 'parallele Linien gleicher Dichte entlang der Achse'],
      ['Gerader stromdurchflossener Draht', 'konzentrische Kreise um den Draht'],
      ['Hufeisenmagnet (Spalt)', 'dicht gedrängte, fast parallele Linien zwischen den Schenkeln'],
    ],
    why: 'Der Stabmagnet hat ein Dipolfeld mit geschlossenen Linien. In einer langen Spule bilden die Linien innen ein homogenes Feld. Um einen geraden Draht liegen die Feldlinien als Kreise in Ebenen senkrecht zum Draht. Im Spalt eines Hufeisenmagneten ist das Feld dicht und fast homogen.',
    fw: 'Die Form des Feldlinienbilds wird von der Quelle bestimmt. Die Dichte der Linien zeigt, wo das Feld stark ist, und die Richtung der Tangente gibt die Richtung von B an.',
  }),
  ce({
    key: 'linien-ce-bild-folge',
    q: 'Ordne jedem Merkmal eines Feldlinienbilds die richtige Folgerung zu.',
    pairs: [
      ['Die Linien liegen dicht gedrängt', 'Die Flussdichte ist dort groß'],
      ['Die Linien laufen auseinander', 'Die Flussdichte nimmt dort ab'],
      ['Alle Linien sind in sich geschlossen', 'Es gibt keine einzelnen magnetischen Ladungen (Monopole)'],
      ['Ein Weicheisenstück liegt in einem zuvor gleichmäßigen Feld', 'Die Linien verlaufen bevorzugt durch das Eisen und werden dort gebündelt'],
    ],
    leftTitle: 'Merkmal',
    rightTitle: 'Folgerung',
    why: 'Die Liniendichte ist ein Maß für den Betrag von B. Magnetische Feldlinien haben weder Anfang noch Ende, weil es keine einzelnen magnetischen Ladungen gibt. Ein Stoff mit großer Permeabilitätszahl zieht die Linien in sich hinein, das Feld ist im Eisen deutlich stärker als in der Umgebung.',
    fw: 'Feldlinien sind ein anschauliches Hilfsmittel: Ihre Dichte steht für den Betrag der Flussdichte, ihre Tangente für die Richtung. Aus dem Gesamtbild liest man Aussagen über das Feld ab.',
  }),
  ms({
    key: 'linien-ms-eigenschaften',
    q: 'Welche Aussagen zu magnetischen Feldlinien sind richtig?',
    right: [
      'Magnetische Feldlinien sind in sich geschlossen.',
      'Die Tangente an eine Feldlinie gibt die Richtung von B an.',
      'Je dichter die Feldlinien liegen, desto größer ist B.',
    ],
    wrong: [
      'Außerhalb eines Magneten beginnen die Feldlinien am Südpol und enden am Nordpol.',
      'Feldlinien verbinden positive und negative magnetische Ladungen.',
    ],
    why: 'Die Flussdichte B ist an jedem Ort eindeutig, Feldlinien bilden geschlossene Kurven. Außerhalb des Magneten laufen sie vom Nord- zum Südpol und innen zurück. Positive und negative magnetische Ladungen gibt es nicht, deshalb beginnen oder enden die Linien nirgends.',
    fw: 'Feldlinien sind ein anschauliches Modell, mit dem man Felder zeichnerisch darstellt. Für ihren Verlauf und ihre Dichte gelten feste Zeichenregeln.',
  }),
  ms({
    key: 'linien-ms-hallsonde',
    q: 'Welche Aussagen zur Messung eines Magnetfelds mit einer Hallsonde sind richtig?',
    right: [
      'Die Anzeige ist am größten, wenn das Plättchen senkrecht zu den Feldlinien steht.',
      'Liegt das Plättchen parallel zu den Feldlinien, zeigt die Sonde keine Hallspannung.',
      'Dreht man die Sonde um 180°, kehrt sich das Vorzeichen der Spannung um.',
    ],
    wrong: [
      'Die Hallsonde misst die Stromstärke im Magneten.',
      'Die Hallspannung tritt unabhängig vom Magnetfeld bei jedem Strom im Plättchen auf.',
    ],
    why: 'Die Hallspannung hängt von der Komponente von B senkrecht zum Plättchen ab. Parallel zum Plättchen liefert das Feld keinen Beitrag, und beim Umdrehen wechselt diese Komponente das Vorzeichen. Ohne Magnetfeld entsteht keine Hallspannung.',
    fw: 'Eine Hallsonde ist ein dünnes Plättchen, durch das ein Strom fließt; im Magnetfeld entsteht quer zum Strom eine Spannung, die man misst. Die Ausrichtung des Plättchens im Feld beeinflusst die Anzeige.',
  }),
  mc({
    key: 'linien-mc-winkel-summe',
    q: 'Am Punkt Q überlagern sich die Felder zweier Quellen. Beide haben den Betrag B₀, ihre Richtungen schließen den Winkel 120° ein. Welchen Betrag hat die resultierende Flussdichte?',
    right: 'B = B₀, die Summe hat denselben Betrag wie jedes Einzelfeld.',
    wrong: [
      'B = 2·B₀, weil sich die Beträge stets addieren.',
      'B = 0, weil die Felder nicht in dieselbe Richtung zeigen.',
      'B = √2·B₀, weil die Felder wie bei 90° zusammengesetzt werden.',
    ],
    why: 'Mit |B|² = B₁² + B₂² + 2·B₁·B₂·cos φ und φ = 120° folgt |B|² = B₀² + B₀² + 2·B₀²·(−0,5) = B₀². Der Betrag ist B₀. Die Vektoren bilden mit der Summe ein gleichseitiges Dreieck.',
    fw: 'Zwei Felder unter dem Winkel φ zwischen ihren Richtungen ergeben den Betrag |B|² = B₁² + B₂² + 2·B₁·B₂·cos φ. Gleiche Richtung (φ = 0°) und entgegengesetzte Richtung (φ = 180°) sind Sonderfälle.',
  }),
  mc({
    key: 'linien-mc-kreuzen',
    q: 'Warum dürfen sich zwei Feldlinien desselben Magnetfelds nirgends schneiden?',
    right: 'Am Schnittpunkt hätte B zwei Richtungen, obwohl B an jedem Ort eindeutig ist.',
    wrong: [
      'Feldlinien sind starre Fäden, die einander nicht durchdringen können.',
      'Am Schnittpunkt wäre B unendlich groß, was Feldlinien nicht erreichen dürfen.',
      'Sich schneidende Feldlinien würden zwei Nordpole verbinden, die es nicht gibt.',
    ],
    why: 'Die Richtung von B an einem Ort ist die Tangentenrichtung der Feldlinie. Gäbe es einen Schnittpunkt, hätte B dort zwei Richtungen, obwohl es an jedem Ort nur einen Wert hat.',
    fw: 'Die Feldlinie eines Magnetfelds wird so gezeichnet, dass ihre Tangente an jedem Punkt die Richtung von B angibt. B ist ein Vektor und hat an jedem Ort einen bestimmten Wert.',
  }),
  mc({
    key: 'linien-mc-homogen',
    q: 'Zwischen den ebenen, parallelen Polflächen eines großen Magneten zeigt das Feldlinienbild gerade, parallele Linien mit überall gleichem Abstand. Was folgt daraus für das Feld in diesem Bereich?',
    right: 'Es ist homogen: B hat überall gleichen Betrag und gleiche Richtung.',
    wrong: [
      'Es ist null, weil sich die parallelen Linien nirgends berühren.',
      'Es nimmt in Richtung der Linien stetig zu, weil sie gerade sind.',
      'Es ist inhomogen, weil Feldlinien normalerweise gekrümmt sind.',
    ],
    why: 'Gleicher Linienabstand bedeutet gleichen Betrag von B, parallele Linien bedeuten gleiche Richtung. Ein solches Feld nennt man homogen; am Rand der Polflächen wölben sich die Linien nach außen und die Homogenität endet.',
    fw: 'Der Abstand benachbarter Feldlinien ist ein Maß für den Betrag von B, die Tangente gibt die Richtung an. Ein Feld nennt man homogen oder inhomogen, je nachdem, ob B in einem Bereich überall gleich ist.',
  }),
  mc({
    key: 'linien-mc-gleichnamige-pole',
    q: 'Zwei gleiche Stabmagnete liegen auf derselben Geraden, ihre Nordpole stehen sich im Abstand von einigen Zentimetern gegenüber. Was gilt für die Flussdichte im Mittelpunkt zwischen den Nordpolen?',
    right: 'B ist dort null, weil sich die gleich großen, entgegengesetzten Felder aufheben.',
    wrong: [
      'B ist dort am größten, weil alle Feldlinien beider Pole dort zusammenlaufen.',
      'B ist dort nur halb so groß wie am einzelnen Pol, aber nicht null.',
      'Feldlinien verbinden dort die beiden Nordpole miteinander.',
    ],
    why: 'Im Mittelpunkt erzeugt jeder Nordpol ein Feld, das von ihm wegzeigt. Beide Beiträge sind gleich groß und entgegengesetzt gerichtet, die Vektorsumme verschwindet. Die Feldlinien weichen seitlich aus.',
    fw: 'Bei der Überlagerung von Feldern addiert man am betrachteten Ort die Vektoren der einzelnen Quellen, nicht ihre Feldlinienbilder. Dabei kommt es auf die Richtung jedes Beitrags am Messpunkt an.',
  }),
)

// ─── ph-j11lk-lb8-strom: Magnetfeld um Leiter ─────────────────────────────────

const strom: Topic['generate'] = mixedVariants(
  val({
    key: 'strom-b-aus-i-r',
    q: 'Durch einen langen geraden Draht fließt die Stromstärke 15 A. Wie groß ist die Flussdichte im Abstand 3,0 cm vom Draht? Gib sie in µT an (μ₀ = 4π·10⁻⁷ Vs/(Am)).',
    value: 100,
    unit: 'µT',
    eps: 1.5,
    why: 'B = μ₀·I/(2π·r) = 4π·10⁻⁷ Vs/(Am) · 15 A / (2π · 0,030 m) = 2·10⁻⁷ Vs/(Am) · 15 A / 0,030 m = 1,0·10⁻⁴ T = 100 µT.',
    fw: 'Das Feld um einen langen geraden Leiter hat den Betrag B = μ₀·I/(2π·r) mit dem Abstand r von der Leiterachse. Die Einheit der Flussdichte ist 1 T = 1 Vs/m².',
  }),
  val({
    key: 'strom-i-aus-b',
    q: 'Im Abstand 5,0 cm von einem langen geraden Kabel misst eine Hallsonde die Flussdichte 0,25 mT. Welche Stromstärke fließt im Kabel? Gib sie in A an (μ₀ = 4π·10⁻⁷ Vs/(Am)).',
    value: 62.5,
    unit: 'A',
    eps: 1,
    why: 'Aus B = μ₀·I/(2π·r) folgt I = 2π·r·B/μ₀ = B·r/(2·10⁻⁷ Vs/(Am)) = 0,25·10⁻³ T · 0,050 m / (2·10⁻⁷ Vs/(Am)) = 62,5 A.',
    fw: 'Die Formel für das Feld des geraden Leiters lässt sich nach der Stromstärke umstellen, wenn Flussdichte und Abstand bekannt sind. Dabei müssen Vorsätze wie m (10⁻³) und c (10⁻²) vor dem Einsetzen umgerechnet werden.',
  }),
  val({
    key: 'strom-kraft-parallel',
    q: 'Zwei lange, dünne, parallele Leiter im Abstand 4,0 cm führen Ströme von 30 A und 50 A. Wie groß ist der Betrag der Kraft, die auf ein 2,0 m langes Stück eines Leiters wirkt? Gib sie in mN an (μ₀ = 4π·10⁻⁷ Vs/(Am)).',
    value: 15,
    unit: 'mN',
    eps: 0.25,
    why: 'Die Kraft je Länge ist F/l = μ₀·I₁·I₂/(2π·d) = 2·10⁻⁷ Vs/(Am) · 30 A · 50 A / 0,040 m = 7,5·10⁻³ N/m. Für l = 2,0 m folgt F = 7,5 mN/m · 2,0 m = 15 mN.',
    fw: 'Der eine Leiter erzeugt am Ort des anderen die Flussdichte B = μ₀·I₁/(2π·d); auf ein Leiterstück der Länge l mit dem Strom I₂ wirkt dann die Kraft F = B·I₂·l. Daraus ergibt sich die Kraft je Länge F/l = μ₀·I₁·I₂/(2π·d).',
  }),
  val({
    key: 'strom-ampere-kraft-je-meter',
    q: 'Zwei sehr lange, dünne, gerade, parallele Leiter im Vakuum haben den Abstand 1,00 m und führen jeweils die Stromstärke 1,00 A. Wie groß ist die Kraft auf ein 1,00 m langes Stück eines Leiters? Gib sie in der Einheit 10⁻⁷ N an (μ₀ = 4π·10⁻⁷ Vs/(Am)).',
    value: 2,
    unit: '10⁻⁷ N',
    eps: 0.03,
    why: 'F = μ₀·I₁·I₂·l/(2π·d) = 2·10⁻⁷ Vs/(Am) · 1 A · 1 A · 1 m / 1 m = 2·10⁻⁷ N. Genau dieser Wert diente bis 2019 zur Definition des Ampere.',
    fw: 'Die Kraft zwischen parallelen Leitern wurde historisch genutzt, um die Stromstärke 1 A festzulegen. Die Rechnung folgt aus der Kraft je Länge F/l = μ₀·I₁·I₂/(2π·d).',
  }),
  val({
    key: 'strom-mitte-gleichsinnig',
    q: 'Zwei lange, parallele Drähte haben den Abstand 10 cm und werden in gleicher Richtung von 20 A und 30 A durchflossen. Wie groß ist die Flussdichte auf der Mitte der Verbindungslinie (5,0 cm von jedem Draht)? Gib sie in µT an (μ₀ = 4π·10⁻⁷ Vs/(Am)).',
    value: 40,
    unit: 'µT',
    eps: 0.6,
    why: 'Der 30-A-Draht erzeugt in der Mitte 2·10⁻⁷ · 30 / 0,050 T = 120 µT, der 20-A-Draht 80 µT. Bei gleicher Stromrichtung sind die beiden Felder dort entgegengesetzt gerichtet, die Beträge werden subtrahiert: 120 µT − 80 µT = 40 µT.',
    fw: 'Die Felder zweier Leiter überlagern sich vektoriell. Ob sich die Beträge addieren oder subtrahieren, folgt aus den Richtungen, die man mit der Rechten-Hand-Regel für jeden Leiter einzeln bestimmt.',
  }),
  nl({
    key: 'strom-numberline-b-abstaende',
    q: 'Durch einen langen geraden Draht fließen 25 A. Berechne die Flussdichte in µT an Orten mit den Abständen 2 cm, 4 cm, 5 cm und 10 cm vom Draht (μ₀ = 4π·10⁻⁷ Vs/(Am)) und setze jeden Ort auf die passende Stelle der Zahlengeraden.',
    min: 0,
    max: 300,
    step: 50,
    labelEvery: 3,
    snap: 5,
    tolerance: 10,
    items: [
      { id: 'r2', label: '2 cm', value: 250 },
      { id: 'r4', label: '4 cm', value: 125 },
      { id: 'r5', label: '5 cm', value: 100 },
      { id: 'r10', label: '10 cm', value: 50 },
    ],
    solution: '2 cm: 250 µT, 4 cm: 125 µT, 5 cm: 100 µT, 10 cm: 50 µT',
    why: 'B = 2·10⁻⁷ Vs/(Am) · 25 A / r = 5·10⁻⁶ Vs/m / r. Bei 2 cm: 250 µT, bei 4 cm: 125 µT, bei 5 cm: 100 µT, bei 10 cm: 50 µT. Die Flussdichte ist umgekehrt proportional zum Abstand.',
    fw: 'Beim geraden Leiter ist B umgekehrt proportional zum Abstand r. Verdoppelt man den Abstand, halbiert sich die Flussdichte.',
    instruction: 'Ziehe jede Abstandsmarke auf die zugehörige Flussdichte in µT.',
  }),
  click({
    key: 'strom-click-b-ueber-r',
    q: 'Durch einen langen geraden Draht fließen 5,0 A. Trage in das Diagramm die Punkte für die Abstände r = 1 cm, 2 cm und 5 cm ein. Waagerechte Achse x: Abstand r in cm, senkrechte Achse y: Flussdichte B in Einheiten von 10 µT (μ₀ = 4π·10⁻⁷ Vs/(Am)).',
    points: [
      { x: 1, y: 10 },
      { x: 2, y: 5 },
      { x: 5, y: 2 },
    ],
    xRange: [0, 6],
    yRange: [0, 12],
    solution: 'Punkte (1 | 10), (2 | 5) und (5 | 2)',
    why: 'B = 2·10⁻⁷ Vs/(Am) · 5 A / r = 10⁻⁶ Vs/m / r. Bei 1 cm: 100 µT = 10 Einheiten, bei 2 cm: 50 µT = 5 Einheiten, bei 5 cm: 20 µT = 2 Einheiten. Die Punkte liegen auf einer fallenden Hyperbel B ∝ 1/r.',
    fw: 'Trägt man B über dem Abstand r auf, ergibt sich beim geraden Leiter kein linearer Verlauf. Das Produkt aus B und r bleibt bei fester Stromstärke konstant.',
    instruction: 'Tippe nacheinander die drei gesuchten Punkte im Koordinatensystem an:',
  }),
  click({
    key: 'strom-click-richtung-heraus',
    q: 'Ein langer gerader Draht steht im Ursprung O senkrecht zur Zeichenebene (Blick von vorn auf die Zeichenebene). Der technische Strom fließt aus der Zeichenebene heraus, auf dich zu (⊙). Im Punkt P (3 | 0) liegt der Mittelpunkt einer kleinen Kompassnadel der Länge 2 Einheiten, die sich in der Zeichenebene dreht. Tippe auf den Punkt, auf den ihr Nordpol zeigt.',
    points: [{ x: 3, y: 1 }],
    xRange: [-4, 5],
    yRange: [-3, 3],
    markers: [
      { x: 0, y: 0, label: '⊙' },
      { x: 3, y: 0, label: 'P' },
    ],
    solution: 'Nadelspitze bei (3 | 1)',
    why: 'Zeigt der Daumen der rechten Hand in Stromrichtung (auf dich zu), krümmen sich die Finger gegen den Uhrzeigersinn. Rechts vom Draht zeigt das Feld daher nach oben (+y), der Nordpol der Nadel folgt dem Feld: Spitze bei (3 | 1).',
    fw: 'Rechte-Hand-Regel für den geraden Leiter: Der Daumen zeigt in die technische Stromrichtung, die gekrümmten Finger zeigen den Umlaufsinn der Feldlinien. Der Nordpol einer Magnetnadel zeigt in Richtung des Feldes.',
    instruction: 'Tippe auf den Punkt, auf den der Nordpol der Nadel zeigt:',
  }),
  click({
    key: 'strom-click-richtung-hinein',
    q: 'Ein langer gerader Draht steht im Ursprung O senkrecht zur Zeichenebene (Blick von vorn auf die Zeichenebene). Der technische Strom fließt in die Zeichenebene hinein, von dir weg (⊗). Im Punkt P (0 | −2) liegt der Mittelpunkt einer kleinen Kompassnadel der Länge 2 Einheiten, die sich in der Zeichenebene dreht. Tippe auf den Punkt, auf den ihr Nordpol zeigt.',
    points: [{ x: -1, y: -2 }],
    xRange: [-4, 4],
    yRange: [-4, 3],
    markers: [
      { x: 0, y: 0, label: '⊗' },
      { x: 0, y: -2, label: 'P' },
    ],
    solution: 'Nadelspitze bei (−1 | −2)',
    why: 'Zeigt der Daumen vom Betrachter weg, krümmen sich die Finger im Uhrzeigersinn. Unterhalb des Drahts verläuft die Feldlinie im Uhrzeigersinn nach links (−x). Der Nordpol der Nadel zeigt dorthin: Spitze bei (−1 | −2).',
    fw: 'Der Umlaufsinn der Feldlinien hängt von der Stromrichtung ab: Wechselt die Stromrichtung, kehrt sich das Feld um. Ob „im Uhrzeigersinn“ oder „gegen den Uhrzeigersinn“, gilt immer für den Blick von vorn auf die Zeichenebene.',
    instruction: 'Tippe auf den Punkt, auf den der Nordpol der Nadel zeigt:',
  }),
  click({
    key: 'strom-click-gegenlaeufig',
    q: 'Zwei lange gerade Drähte stehen senkrecht zur Zeichenebene, der linke bei (−2 | 0) mit Strom aus der Zeichenebene heraus (⊙), der rechte bei (2 | 0) mit gleich starkem Strom in die Zeichenebene hinein (⊗). Im Punkt P (0 | 0) liegt der Mittelpunkt einer Kompassnadel der Länge 2 Einheiten. Tippe auf den Punkt, auf den ihr Nordpol zeigt (andere Felder bleiben unberücksichtigt).',
    points: [{ x: 0, y: 1 }],
    xRange: [-4, 4],
    yRange: [-3, 3],
    markers: [
      { x: -2, y: 0, label: '⊙' },
      { x: 2, y: 0, label: '⊗' },
      { x: 0, y: 0, label: 'P' },
    ],
    solution: 'Nadelspitze bei (0 | 1)',
    why: 'Der linke Draht (Strom heraus, Feldlinien gegen den Uhrzeigersinn) erzeugt rechts von sich ein Feld nach oben. Der rechte Draht (Strom hinein, Feldlinien im Uhrzeigersinn) erzeugt links von sich ebenfalls ein Feld nach oben. Beide Anteile addieren sich in P zu einem Feld nach oben, die Nadelspitze liegt bei (0 | 1).',
    fw: 'Die Felder mehrerer Leiter überlagern sich vektoriell: Man bestimmt das Feld jedes Leiters am Ort der Nadel einzeln mit der Rechten-Hand-Regel und addiert dann die Vektoren. Die Nadel stellt sich in Richtung der Summe ein.',
    instruction: 'Tippe auf den Punkt, auf den der Nordpol der Nadel zeigt:',
  }),
  ce({
    key: 'strom-ce-kraft-parallele-leiter',
    q: 'Zwei lange parallele Leiter wirken aufeinander. Ordne jeder Bedingung die passende Wirkung zu.',
    pairs: [
      ['Beide Ströme fließen in dieselbe Richtung', 'Die Leiter ziehen einander an'],
      ['Die Ströme fließen in entgegengesetzte Richtungen', 'Die Leiter stoßen einander ab'],
      ['Nur ein Leiter führt Strom, der andere ist stromlos', 'Auf den stromlosen Leiter wirkt keine magnetische Kraft'],
      ['Der Abstand wird bei gleichen Strömen verdoppelt', 'Die Kraft je Länge halbiert sich'],
    ],
    leftTitle: 'Bedingung',
    rightTitle: 'Wirkung',
    why: 'Bei gleichsinnigen Strömen ziehen sich die Leiter an, bei gegensinnigen stoßen sie sich ab. Ein stromloser Leiter erfährt im Feld keine Kraft, weil sie proportional zu seinem Strom ist. Wegen F/l ∝ 1/d halbiert sich die Kraft je Länge bei doppeltem Abstand.',
    fw: 'Jeder Leiter erzeugt am Ort des anderen ein Magnetfeld, und auf einen stromdurchflossenen Leiter im Magnetfeld wirkt eine Kraft. Beide Kräfte sind nach dem Wechselwirkungsprinzip gleich groß und entgegengesetzt gerichtet.',
  }),
  ms({
    key: 'strom-ms-ampere-historisch',
    q: 'Welche Aussagen zur historischen Definition des Ampere (bis 2019) sind richtig?',
    right: [
      'Zwei sehr lange, dünne, parallele Leiter im Vakuum im Abstand 1 m erfahren bei 1 A je Meter Länge die Kraft 2·10⁻⁷ N.',
      'Aus dieser Festlegung folgte für die magnetische Feldkonstante der exakte Wert μ₀ = 4π·10⁻⁷ N/A².',
      'Seit 2019 wird das Ampere über den festgelegten Zahlenwert der Elementarladung definiert.',
    ],
    wrong: [
      'Die Kraft zwischen den Leitern war abstoßend, weil beide Ströme dieselbe Richtung hatten.',
      'Für die Definition wurde eine Kraft von 1 N je Meter Leiterlänge bei 1 A und 1 m Abstand verwendet.',
    ],
    why: 'Gleichgerichtete Ströme ziehen sich an. Die Kraft je Meter betrug 2·10⁻⁷ N, woraus μ₀/(2π) = 2·10⁻⁷ N/A² und damit μ₀ = 4π·10⁻⁷ N/A² folgt. Seit 2019 liegt der Zahlenwert von e fest, μ₀ ist seither eine gemessene Größe.',
    fw: 'Die Kraft zwischen stromdurchflossenen Leitern ist leicht messbar und eignet sich daher zur Festlegung der Einheit der Stromstärke. Einheiten werden seit 2019 über Naturkonstanten definiert.',
  }),
  ms({
    key: 'strom-ms-feld-aussagen',
    q: 'Ein langer gerader Draht steht senkrecht zur Zeichenebene, der technische Strom fließt in die Zeichenebene hinein (Blick von vorn). Welche Aussagen zu seinem Magnetfeld sind richtig?',
    right: [
      'Die Feldlinien sind Kreise um den Draht in Ebenen senkrecht zum Draht.',
      'Die Feldlinien werden im Uhrzeigersinn durchlaufen.',
      'Auf einem Kreis um den Draht hat B überall denselben Betrag.',
    ],
    wrong: [
      'B zeigt vom Draht radial nach außen.',
      'Der Betrag von B nimmt mit wachsendem Abstand vom Draht zu.',
    ],
    why: 'Das Feld hat Kreissymmetrie um den Draht: Die Feldlinien sind Kreise, B ist überall tangential und hängt nur vom Abstand ab. Mit der Rechten-Hand-Regel ergibt sich für Strom in die Zeichenebene hinein der Uhrzeigersinn. Der Betrag nimmt mit 1/r ab.',
    fw: 'Das Feld eines langen geraden Leiters hat dieselbe Symmetrie wie der Leiter selbst: Es ändert sich weder entlang des Leiters noch beim Drehen um seine Achse. Die Rechte-Hand-Regel liefert den Umlaufsinn.',
  }),
  mc({
    key: 'strom-mc-faktor',
    q: 'An einem Ort im Abstand r von einem langen geraden Draht mit der Stromstärke I herrscht die Flussdichte B. Der Draht wird nun mit der doppelten Stromstärke betrieben, und der Beobachtungsort wird auf den dreifachen Abstand verlegt. Welche Flussdichte herrscht dann?',
    right: 'zwei Drittel von B',
    wrong: ['das Sechsfache von B', 'ein Sechstel von B', 'das Anderthalbfache von B'],
    why: 'B ist proportional zu I und umgekehrt proportional zu r. Der Faktor 2 durch den Strom und der Faktor 1/3 durch den Abstand ergeben zusammen 2 · 1/3 = 2/3.',
    fw: 'Für den geraden Leiter gilt B = μ₀·I/(2π·r), also B ∝ I und B ∝ 1/r. Ändern sich mehrere Größen gleichzeitig, multipliziert man die Einzelfaktoren.',
  }),
  mc({
    key: 'strom-mc-abstandsgesetz',
    q: 'Die elektrische Feldstärke einer Punktladung nimmt mit 1/r² ab, die Flussdichte um einen langen geraden Draht dagegen nur mit 1/r. Wie lässt sich dieser Unterschied begründen?',
    right: 'Beim langen Draht tragen alle Leiterstücke bei; ihre 1/r²-Beiträge ergeben zusammen nur einen 1/r-Abfall.',
    wrong: [
      'Magnetische Felder fallen grundsätzlich langsamer ab als elektrische Felder, unabhängig von der Quelle.',
      'Ein Strom erzeugt ein stärkeres Feld als eine ruhende Ladung, deshalb ist der Abfall schwächer.',
      'Die Elektronen im Draht schirmen das Feld in der Nähe teilweise ab und verlangsamen so den Abfall.',
    ],
    why: 'Jedes kleine Leiterstück erzeugt ein Feld, das mit dem Quadrat des Abstands abnimmt. Beim sehr langen Draht tragen aber unendlich viele Stücke bei, auch weit entlang der Achse entfernte; die Summe über alle fällt nur mit 1/r ab. Eine Punktladung hat dagegen nur einen einzigen Beitrag.',
    fw: 'Die Abstandsabhängigkeit eines Feldes hängt von der Geometrie der Quelle ab. Bei ausgedehnten Quellen setzt sich das Feld aus den Beiträgen vieler Teile zusammen.',
  }),
  meter({
    key: 'strom-meter-amperemeter',
    q: 'Ein Amperemeter misst die Stromstärke in einem langen geraden Draht. Lies die Stromstärke am Amperemeter ab.',
    instrument: 'amperemeter',
    mode: 'read',
    min: 0,
    max: 10,
    majorStep: 2,
    minorStep: 0.5,
    unit: 'A',
    value: 7.5,
    range: 'Messbereich 0 … 10 A',
    solution: '7,5 A',
    why: 'Zwischen zwei Zahlenmarken (Abstand 2 A) liegen vier Abschnitte, ein Abschnitt steht also für 0,5 A. Der Zeiger steht einen Abschnitt vor der 8: 7,5 A. Im Abstand 3,0 cm wäre dann B = 2·10⁻⁷ Vs/(Am) · 7,5 A / 0,030 m = 50 µT.',
    fw: 'Die Stromstärke ist die Messgröße, aus der sich mit B = μ₀·I/(2π·r) die Flussdichte im gewählten Abstand ergibt. Beim Ablesen bestimmt man zuerst, wofür ein Abschnitt der Skala steht.',
  }),
)

// ─── ph-j11lk-lb8-spule: Spulenfeld ───────────────────────────────────────────

const spule: Topic['generate'] = mixedVariants(
  val({
    key: 'spule-b-luftspule',
    q: 'Eine lange, schlanke Luftspule hat 800 Windungen auf der Länge 0,50 m und wird von 1,5 A durchflossen. Wie groß ist die Flussdichte im Inneren? Gib sie in mT an (μ₀ = 4π·10⁻⁷ Vs/(Am)).',
    value: 3.02,
    unit: 'mT',
    eps: 0.05,
    why: 'B = μ₀·N·I/l = 4π·10⁻⁷ Vs/(Am) · 800 · 1,5 A / 0,50 m = 4π·10⁻⁷ · 2400 T ≈ 3,02·10⁻³ T = 3,02 mT.',
    fw: 'Im Inneren einer langen Spule ist das Feld nahezu homogen mit B = μ₀·N·I/l. Dabei ist N die Windungszahl, l die Länge der Spule und I die Stromstärke.',
  }),
  val({
    key: 'spule-drahtdicke',
    q: 'Ein Draht (einschließlich Lackschicht) mit dem Durchmesser 0,80 mm wird einlagig und dicht Windung an Windung auf ein langes Rohr gewickelt. Durch die Spule fließen 1,6 A. Wie groß ist die Flussdichte im Inneren? Gib sie in mT an (μ₀ = 4π·10⁻⁷ Vs/(Am)).',
    value: 2.51,
    unit: 'mT',
    eps: 0.04,
    why: 'Bei dichter einlagiger Wicklung kommt auf jede 0,80 mm Länge eine Windung, die Windungsdichte ist n = N/l = 1/0,00080 m = 1250 m⁻¹. Damit gilt B = μ₀·n·I = 4π·10⁻⁷ · 1250 · 1,6 T ≈ 2,51·10⁻³ T = 2,51 mT.',
    fw: 'Die Formel der langen Spule lässt sich mit der Windungsdichte n = N/l schreiben als B = μ₀·n·I. Die Windungsdichte gibt an, wie viele Windungen auf einen Meter Spulenlänge kommen.',
  }),
  val({
    key: 'spule-eisenkern-b',
    q: 'Eine Luftspule erzeugt in ihrem Inneren die Flussdichte 1,5 mT. Ohne die Stromstärke zu ändern, füllt man sie vollständig mit einem Kern der Permeabilitätszahl μr = 400. Wie groß ist die Flussdichte im Kern? Gib sie in mT an (Sättigung unberücksichtigt).',
    value: 600,
    unit: 'mT',
    eps: 9,
    why: 'Mit Kern gilt B = μr · μ₀·N·I/l = μr · B₀ = 400 · 1,5 mT = 600 mT = 0,60 T. In der Praxis begrenzt die Sättigung des Kerns diesen Wert.',
    fw: 'Ein Stoff im Inneren der Spule verändert die Flussdichte um den Faktor der Permeabilitätszahl μr. Bei Ferromagneten ist μr sehr viel größer als 1, bei Luft nahezu 1.',
  }),
  val({
    key: 'spule-strom-mit-kern',
    q: 'Eine Spule mit der Windungsdichte 2000 m⁻¹ ist mit einem Kern der Permeabilitätszahl μr = 800 gefüllt. Im Kern soll die Flussdichte 0,10 T herrschen. Welche Stromstärke ist nötig? Gib sie in mA an (μ₀ = 4π·10⁻⁷ Vs/(Am); Sättigung unberücksichtigt).',
    value: 49.7,
    unit: 'mA',
    eps: 0.8,
    why: 'Aus B = μr·μ₀·n·I folgt I = B/(μr·μ₀·n) = 0,10 T / (800 · 4π·10⁻⁷ Vs/(Am) · 2000 m⁻¹) = 0,10 T / 2,01 T/A ≈ 0,0497 A = 49,7 mA.',
    fw: 'Mit einem Kern der Permeabilitätszahl μr genügt für dieselbe Flussdichte eine um den Faktor μr kleinere Stromstärke. Die Gleichung B = μr·μ₀·n·I lässt sich nach I umstellen.',
  }),
  ce({
    key: 'spule-ce-wicklung',
    q: 'Eine Luftspule wird mit festem Strom betrieben. Ihre Wicklung wird jeweils auf die genannte Weise verändert. Ordne jeder Änderung die Folge für die Flussdichte im Inneren zu.',
    pairs: [
      ['Dickerer Draht, einlagig und dicht gewickelt, gleiche Spulenlänge', 'B sinkt, weil weniger Windungen auf die Länge passen'],
      ['Zweite Lage gleichsinnig über die erste gewickelt, gleiche Spulenlänge', 'B verdoppelt sich'],
      ['Zweite Lage gegensinnig über die erste gewickelt', 'B ist praktisch null, weil sich die Felder der Lagen aufheben'],
    ],
    leftTitle: 'Änderung',
    rightTitle: 'Folge',
    why: 'Die Flussdichte hängt von der Windungsdichte und vom Strom ab. Ein dickerer Draht verringert die Windungen je Meter. Eine zweite gleichsinnige Lage verdoppelt die Windungsdichte. Bei gegensinniger Lage fließt der Strom im selben Bereich einmal im und einmal gegen den Uhrzeigersinn, die Felder beider Lagen sind gleich groß und entgegengesetzt.',
    fw: 'Die Felder aller Windungen überlagern sich vektoriell. Es zählt, wie viele Windungen je Meter Strom in welche Richtung führen.',
  }),
  bar({
    key: 'spule-bar-aenderungen',
    q: 'Eine Spule A erzeugt im Inneren 2 mT. Bei vier abgewandelten Spulen ändert man jeweils nur das Genannte: B: doppelter Strom. C: doppelte Windungszahl bei doppelter Länge. D: doppelte Windungszahl bei halber Länge. E: Windungszahl und Länge halbiert, Strom verdreifacht. Baue das Säulendiagramm der Flussdichten von B bis E.',
    categories: ['B', 'C', 'D', 'E'],
    data: [4, 2, 8, 6],
    yMax: 8,
    step: 2,
    yLabel: 'B in mT',
    solution: 'B: 4 mT, C: 2 mT, D: 8 mT, E: 6 mT',
    why: 'Es gilt B ∝ N·I/l. B: Faktor 2 → 4 mT. C: Doppeltes N bei doppeltem l lässt N/l unverändert, also bleibt B = 2 mT. D: N/l wird 4-fach → 8 mT. E: N/l bleibt gleich, der Strom verdreifacht → 6 mT.',
    fw: 'Die Flussdichte im Inneren einer langen Spule hängt vom Verhältnis N/l, der Windungsdichte, und vom Strom ab. Nur Änderungen dieser Größen verändern B.',
  }),
  meter({
    key: 'spule-meter-amperemeter',
    q: 'Eine Spule mit 1500 Windungen auf 0,30 m Länge liegt an einem Netzgerät. Ein Amperemeter im Stromkreis zeigt die Spulenstromstärke an. Lies sie ab.',
    instrument: 'amperemeter',
    mode: 'read',
    min: 0,
    max: 3,
    majorStep: 1,
    minorStep: 0.2,
    unit: 'A',
    value: 1.8,
    range: 'Messbereich 0 … 3 A',
    solution: '1,8 A',
    why: 'Zwischen zwei Zahlenmarken (Abstand 1 A) liegen fünf Abschnitte, ein Abschnitt steht also für 0,2 A. Der Zeiger steht vier Abschnitte hinter der 1: 1,8 A. Damit ist B = 4π·10⁻⁷ · (1500/0,30 m) · 1,8 A ≈ 11,3 mT.',
    fw: 'Aus der abgelesenen Stromstärke folgt mit der Windungsdichte die Flussdichte im Inneren. Beim Ablesen bestimmt man zuerst, wofür ein Abschnitt der Skala steht.',
  }),
  draw({
    key: 'spule-draw-b-i',
    q: 'Eine lange Luftspule hat die Windungsdichte 3980 m⁻¹ (μ₀ = 4π·10⁻⁷ Vs/(Am)). Zeichne als Strecke die Flussdichte im Inneren in Abhängigkeit von der Stromstärke für 0 bis 4 A. Waagerechte Achse x: Stromstärke I in A, senkrechte Achse y: Flussdichte B in mT.',
    scene: segmentScene([0, 5], [0, 24], { x1: 0, y1: 0, x2: 4, y2: 20 }),
    tools: ['select', 'segment', 'delete'],
    solution: 'Strecke von (0 | 0) nach (4 | 20)',
    why: 'B = μ₀·n·I = 4π·10⁻⁷ · 3980 · I T/A ≈ 5,0 mT/A · I. Bei I = 0 ist B = 0, bei I = 4 A ist B ≈ 20 mT. Die Punkte liegen auf einer Ursprungsgeraden.',
    fw: 'Bei fester Spule ist die Flussdichte im Inneren proportional zur Stromstärke. Die Steigung der Geraden ist durch μ₀ und die Windungsdichte festgelegt.',
    instruction: 'Wähle das Werkzeug „Strecke“ und setze Anfangs- und Endpunkt der Strecke:',
  }),
  click({
    key: 'spule-click-feldrichtung-a',
    q: 'Eine lange Spule liegt waagerecht, ihre Achse ist die x-Achse. Der Schnitt durch die Achse zeigt oben drei Windungsdrähte mit Strom aus der Zeichenebene heraus (⊙) und unten drei mit Strom in die Zeichenebene hinein (⊗); der technische Strom ist gemeint. Im Punkt P (0 | 0) auf der Achse liegt der Mittelpunkt einer Kompassnadel der Länge 2 Einheiten. Tippe auf den Punkt, auf den ihr Nordpol zeigt.',
    points: [{ x: 1, y: 0 }],
    xRange: [-4, 4],
    yRange: [-3, 3],
    markers: [
      { x: -2, y: 1, label: '⊙' },
      { x: 0, y: 1, label: '⊙' },
      { x: 2, y: 1, label: '⊙' },
      { x: -2, y: -1, label: '⊗' },
      { x: 0, y: -1, label: '⊗' },
      { x: 2, y: -1, label: '⊗' },
      { x: 0, y: 0, label: 'P' },
    ],
    solution: 'Nadelspitze bei (1 | 0)',
    why: 'Um jeden oberen Draht (Strom heraus) laufen die Feldlinien gegen den Uhrzeigersinn, unterhalb des Drahts also nach rechts. Dieselbe Richtung ergeben die unteren Drähte (Strom hinein, Uhrzeigersinn) oberhalb von sich. Im Inneren zeigt das Feld nach +x, die Nadelspitze liegt bei (1 | 0).',
    fw: 'Rechte-Hand-Regel für die Spule: Zeigen die gekrümmten Finger in die technische Stromrichtung der Windungen, zeigt der Daumen in die Feldrichtung im Inneren der Spule. Dort, wo die Feldlinien austreten, liegt der Nordpol der Spule.',
    instruction: 'Tippe auf den Punkt, auf den der Nordpol der Nadel zeigt:',
  }),
  click({
    key: 'spule-click-feldrichtung-b',
    q: 'Eine lange Spule liegt waagerecht, ihre Achse ist die x-Achse. Der Schnitt durch die Achse zeigt oben drei Windungsdrähte mit Strom in die Zeichenebene hinein (⊗) und unten drei mit Strom aus der Zeichenebene heraus (⊙); der technische Strom ist gemeint. Im Punkt P (0 | 0) auf der Achse liegt der Mittelpunkt einer Kompassnadel der Länge 2 Einheiten. Tippe auf den Punkt, auf den ihr Nordpol zeigt.',
    points: [{ x: -1, y: 0 }],
    xRange: [-4, 4],
    yRange: [-3, 3],
    markers: [
      { x: -2, y: 1, label: '⊗' },
      { x: 0, y: 1, label: '⊗' },
      { x: 2, y: 1, label: '⊗' },
      { x: -2, y: -1, label: '⊙' },
      { x: 0, y: -1, label: '⊙' },
      { x: 2, y: -1, label: '⊙' },
      { x: 0, y: 0, label: 'P' },
    ],
    solution: 'Nadelspitze bei (−1 | 0)',
    why: 'Gegenüber der Anordnung mit vertauschter Stromrichtung kehrt sich das Feld um: Um die oberen Drähte (Strom hinein) laufen die Feldlinien im Uhrzeigersinn, unterhalb der Drähte also nach links. Im Inneren zeigt das Feld nach −x, die Nadelspitze liegt bei (−1 | 0).',
    fw: 'Kehrt man die Stromrichtung in den Windungen um, kehrt sich auch die Feldrichtung im Inneren der Spule um. Nord- und Südpol der Spule vertauschen dann ihre Lage.',
    instruction: 'Tippe auf den Punkt, auf den der Nordpol der Nadel zeigt:',
  }),
  pm({
    key: 'spule-pm-groessen',
    q: 'Ordne jeder Größe bzw. jedem Ausdruck zur langen Spule die passende Bedeutung zu.',
    pairs: [
      ['n = N/l', 'Anzahl der Windungen pro Meter Spulenlänge'],
      ['μr', 'Faktor, um den ein Kern die Flussdichte gegenüber dem Luftwert ändert'],
      ['μ₀·n·I', 'Flussdichte im Inneren einer langen Spule ohne Kern'],
      ['μr·μ₀·n·I', 'Flussdichte im Inneren einer langen Spule mit Kern, ohne Sättigung'],
    ],
    why: 'Die Windungsdichte n zählt die Windungen je Meter. Die Permeabilitätszahl μr ist das Verhältnis der Flussdichten mit und ohne Kern bei gleichem Strom. Ohne Kern ist B = μ₀·n·I, mit Kern wird dieser Wert mit μr multipliziert.',
    fw: 'Die Flussdichte im Inneren einer langen Spule lässt sich aus Windungsdichte, Stromstärke und der Wirkung eines Kerns zusammensetzen. Jede Größe hat eine eigene Bedeutung und Einheit.',
  }),
  ms({
    key: 'spule-ms-eigenschaften',
    q: 'Welche Aussagen zum Feld einer langen, stromdurchflossenen Luftspule sind richtig?',
    right: [
      'Im Inneren ist das Feld nahezu homogen.',
      'Am Ende der Spule (auf der Achse) ist B etwa halb so groß wie in der Mitte.',
      'Die Feldlinien setzen sich im Außenraum fort und schließen sich dort.',
    ],
    wrong: [
      'Im Außenraum ist B ebenso groß wie im Inneren.',
      'Die Feldlinien im Inneren sind Kreise um die Spulenachse.',
    ],
    why: 'Das Feld der langen Spule konzentriert sich im Inneren, wo es homogen ist und die Feldlinien parallel zur Achse verlaufen; außen verteilen sich die geschlossenen Feldlinien auf einen großen Raum und B ist klein. Am Spulenende fehlt die Hälfte der Windungen als Beitrag, deshalb ist B dort etwa halb so groß.',
    fw: 'Das Feld einer Spule setzt sich aus den Feldern aller Windungen zusammen. Wie es im Inneren, an den Enden und im Außenraum aussieht, folgt aus dieser Überlagerung.',
  }),
  mc({
    key: 'spule-mc-laenge',
    q: 'Eine Spule mit fester Windungszahl wird vom Strom I durchflossen und erzeugt im Inneren die Flussdichte B. Man zieht sie bei unveränderter Windungszahl und unveränderter Stromstärke auf die doppelte Länge auseinander (sie bleibt lang und schlank). Was gilt jetzt?',
    right: 'B halbiert sich.',
    wrong: ['B verdoppelt sich.', 'B bleibt gleich, weil die Windungszahl gleich bleibt.', 'B vervierfacht sich.'],
    why: 'Die Windungsdichte n = N/l halbiert sich, und B = μ₀·n·I ist proportional zu n. Dieselben Windungen verteilen sich auf die doppelte Länge, daher halbiert sich B.',
    fw: 'Für die Flussdichte im Inneren zählt die Windungsdichte N/l, nicht die Windungszahl allein. Sie gibt an, wie dicht die Windungen im Inneren liegen.',
  }),
  mc({
    key: 'spule-mc-durchmesser',
    q: 'Zwei lange Spulen haben dieselbe Windungszahl und dieselbe Länge und werden von demselben Strom durchflossen. Der Durchmesser der zweiten Spule ist doppelt so groß wie der der ersten. Wie verhalten sich die Flussdichten im Inneren?',
    right: 'Sie sind (näherungsweise) gleich groß.',
    wrong: [
      'In der zweiten Spule ist B doppelt so groß.',
      'In der zweiten Spule ist B halb so groß.',
      'In der zweiten Spule ist B viermal so groß.',
    ],
    why: 'In B = μ₀·N·I/l kommt der Durchmesser nicht vor. Solange die Spule lang gegenüber ihrem Durchmesser ist, ist das Feld im Inneren unabhängig davon; nur der magnetische Fluss steigt wegen der größeren Querschnittsfläche.',
    fw: 'Für die Flussdichte im Inneren einer langen Spule treten in B = μ₀·N·I/l nur bestimmte Größen auf. Die Formel ist eine Näherung für Spulen, deren Länge viel größer als der Durchmesser ist.',
  }),
  mc({
    key: 'spule-mc-saettigung',
    q: 'Bei einer Spule mit Eisenkern wird die Stromstärke stark erhöht. Ab einem gewissen Wert wächst B im Kern nicht mehr proportional zum Strom, sondern kaum noch. Wie lässt sich das erklären?',
    right: 'Die Momente im Eisen sind weitgehend ausgerichtet (Sättigung), weitere Ausrichtung ist kaum möglich.',
    wrong: [
      'Der Kern erhitzt sich so stark, dass der Strom in den Windungen von selbst abnimmt.',
      'Das Feld der Spule wird ab einer bestimmten Stärke vom Eisenkern vollständig abgeschirmt.',
      'Bei hohen Strömen entsteht im Eisen ein Gegenfeld, das das äußere Feld nahezu aufhebt.',
    ],
    why: 'Ein Ferromagnet kann nur so stark magnetisiert werden, bis alle Bereiche in Feldrichtung zeigen. Dann trägt der Kern nicht mehr zusätzlich bei, und B wächst nur noch wie in Luft mit dem Strom. Die Permeabilitätszahl ist daher keine Konstante.',
    fw: 'Die Magnetisierung beschreibt, wie stark die atomaren Momente eines Stoffes im Mittel ausgerichtet sind. Die Flussdichte im Kern setzt sich aus dem Feld der Spule und dem Beitrag der Magnetisierung zusammen.',
  }),
)

/**
 * Szenario-Gruppen: Aufgaben derselben Gruppe teilen eine Content-Identität (contentIds), damit
 * höchstens eine davon in einer Runde vorkommt (Regel 0c). Die dedupeKeys bleiben verschieden.
 * Jedes Thema behält danach mindestens 12 unabhängige Identitäten.
 */
const SCENARIO_GROUPS: Record<string, string> = {
  // linien: Vektoraddition bzw. Kompensation am Punkt O
  [K + 'linien-click-addition']: 'j11lk-lb8-szenario-linien-vektoren-o',
  [K + 'linien-click-kompensation']: 'j11lk-lb8-szenario-linien-vektoren-o',
  // linien: Hallsonde, Eichung und Zeigerablesung
  [K + 'linien-hall-kalibrierung']: 'j11lk-lb8-szenario-linien-hallsonde-messung',
  [K + 'linien-meter-hallspannung']: 'j11lk-lb8-szenario-linien-hallsonde-messung',
  // linien: allgemeine Zeichenregeln der Feldlinien (Dichte, geschlossen)
  [K + 'linien-ce-bild-folge']: 'j11lk-lb8-szenario-linien-feldlinien-regeln',
  [K + 'linien-ms-eigenschaften']: 'j11lk-lb8-szenario-linien-feldlinien-regeln',
  // strom: historische Ampere-Definition (2·10⁻⁷ N)
  [K + 'strom-ampere-kraft-je-meter']: 'j11lk-lb8-szenario-strom-ampere-definition',
  [K + 'strom-ms-ampere-historisch']: 'j11lk-lb8-szenario-strom-ampere-definition',
  // strom: Kompassnadel neben einem einzelnen Draht (Strom heraus bzw. hinein)
  [K + 'strom-click-richtung-heraus']: 'j11lk-lb8-szenario-strom-nadel-einzeldraht',
  [K + 'strom-click-richtung-hinein']: 'j11lk-lb8-szenario-strom-nadel-einzeldraht',
  // strom: Zahlenwerte B(r) bei festem Strom
  [K + 'strom-numberline-b-abstaende']: 'j11lk-lb8-szenario-strom-b-von-r',
  [K + 'strom-click-b-ueber-r']: 'j11lk-lb8-szenario-strom-b-von-r',
  // spule: Kompassnadel im Spulenquerschnitt (zwei Stromrichtungen)
  [K + 'spule-click-feldrichtung-a']: 'j11lk-lb8-szenario-spule-nadel-querschnitt',
  [K + 'spule-click-feldrichtung-b']: 'j11lk-lb8-szenario-spule-nadel-querschnitt',
}

const withScenarioGroups =
  (gen: Topic['generate']): Topic['generate'] =>
  (rng) => {
    const task = gen(rng)
    const group = task.dedupeKey ? SCENARIO_GROUPS[task.dedupeKey] : undefined
    return group ? { ...task, contentIds: [...(task.contentIds ?? []), group] } : task
  }

export const PHYSIK_J11LK_LB8_NEU_GENERATORS: Record<string, Topic['generate']> = {
  'ph-j11lk-lb8-magnet': withScenarioGroups(magnet),
  'ph-j11lk-lb8-linien': withScenarioGroups(linien),
  'ph-j11lk-lb8-strom': withScenarioGroups(strom),
  'ph-j11lk-lb8-spule': withScenarioGroups(spule),
}
