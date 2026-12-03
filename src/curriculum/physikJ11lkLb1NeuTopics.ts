/**
 * Physik Gymnasium Sachsen, JGS 11 Leistungskurs, Lernbereich 1: Erhaltungssätze und ihre Anwendungen.
 * Neu-Aufgabenbanken für bisher leere Themen (händisch formuliert; neu: true / released: false,
 * nur für Prüfer und Entwickler sichtbar).
 *
 * Diese Datei liefert Generatoren für alle IDs in PHYSIK_J11LK_LB1_NEU_TOPIC_IDS:
 *
 *   - ph-j11lk-lb1-impuls          Impuls (Vektor, Kraftstoß F·Δt, Impulserhaltung)
 *   - ph-j11lk-lb1-energie         Energieerhaltung (alle Formen, Feder, Rotation, innere Energie)
 *   - ph-j11lk-lb1-stoss           Stoßprozesse (elastisch/unelastisch, Ballistisches Pendel, 2D-Stoß)
 *   - ph-j11lk-lb1-drehimpuls      Drehimpuls (Einblick: L = J·ω)
 *   - ph-j11lk-lb1-schwerpunkt     Schwerpunktsatz (Schwerpunktgeschwindigkeit, Rückstoß)
 *   - ph-j11lk-lb1-arbeit-energie  Arbeit-Energie-Satz (W = ∫F ds, W = ΔE_kin, Federarbeit)
 *   - ph-j11lk-lb1-dreh-erhaltung  Drehimpulserhaltung (Pirouette, Drehstuhl, Planetenbahn)
 *
 * Handgeschriebenes Geschwister (physik11lk.ts, im selben Lernbereich): ph-j11lk-lb1-erhaltung
 * (Erhaltungssätze, Überblick). Es bringt nur p = m·v mit ganzzahligen Werten, einen unelastischen Stoß
 * zweier Körper mit Zahlenwerten und eine Einfachauswahl zur Energieerhaltung. Diese Fragen kommen hier nicht vor.
 *
 * Abgrenzung (nur gelesen, nichts geändert):
 * - Grundkurs-Gegenstück physikJ11gkLb1NeuTopics.ts (ekin, epot, bilanz, reibung, kreis; Gleichname:
 *   ph-j11gk-lb1-energie, handgeschrieben): keine gleichen Szenarien, Zahlen oder Fragestämme. Dort ICE, Tennisaufschlag,
 *   Bergsteiger, Seilbahn, Bungee, Flipper, Achterbahn, E-Scooter, Wasserkocher, Curling, Rodler, Flummi, Looping,
 *   Zentrifuge, Karussell, ISS u. a. Hier bewusst andere Kontexte und mehr Tiefe (Vektor-Impuls, Ableitung/Integral,
 *   Rotation, Verallgemeinerung auf zeitlich oder örtlich veränderliche Kräfte).
 * - Sek I: K10 LB1n (Newtonsche Gesetze, Bremsweg, Airbag, Gurt) und K9 LB3 (Bewegungsgesetze) werden nicht wiederholt;
 *   K10 LB2 (Gravitation: Erde-Mond-Schwerpunkt, Sonne-Jupiter) und K10 LB1 (Federpendel, T = 2π·√(m/D)) nur dort,
 *   wo hier die Energie bzw. der Schwerpunktsatz im Vordergrund steht, mit anderen Zahlen und Szenarien.
 * - Geschwister dieser Datei: impuls (Impuls, Kraftstoß, Erhaltung), stoss (Stoßarten und Energiebilanz),
 *   schwerpunkt (Schwerpunkt, Rückstoß), drehimpuls (Größe L = J·ω) und dreh-erhaltung (Erhaltung, Kopplung, Kepler)
 *   haben jeweils eigene Szenarien; auch Aufgaben desselben Kerns stehen nie in zwei Themen.
 *
 * Konventionen:
 * - g = 9,81 m/s² (= 9,81 N/kg) steht in jeder Aufgabe, die es braucht (physik11lk.ts rechnet mit glatten Werten).
 * - Ergebnisse werden mit passender Einheit (J, kJ, MWh, km/h, kg·m/s, 1/s, mal) erfragt, nie als Zehnerpotenz.
 *   Toleranz etwa 0,3–1 % bei gerundeten Zwischenwerten.
 * - Leistungskurs-Niveau: Vektorkomponenten auf dem ganzzahligen Gitter, F = dp/dt und W = ∫F ds als Fläche
 *   unter dem Graphen (Rechteck, Dreieck, Trapez), Kosinus für schräge Kräfte, Trägheitsmomente einfacher Körper aus
 *   der Formelsammlung. Keine Differentialgleichungen, keine Vektorprodukte (L = r × p wird nur über die
 *   Betragsformel L = m·v·r bei senkrechten Größen bzw. L = J·ω benutzt).
 *   Grenzfälle: (1) „Rollender Vollzylinder: Rotationsanteil“ (J gegeben, einfache Rechnung); (2) Drehstuhl mit gekipptem
 *   Rad: nur die senkrechte Komponente von L ist erhalten (Komponentenzerlegung am Gitter); (3) Neutronenmoderation:
 *   Energieübertrag 4·m₁·m₂/(m₁+m₂)² wird aus Impuls- und Energieerhaltung nicht hergeleitet, sondern ist in
 *   der Aufgabe bzw. im Fachwissen angegeben.
 * - Diagramm-Widgets: Das Gitter beschriftet die Achsen nur mit x/y; die Frage nennt Größe und Einheit der Achsen.
 *   Impuls- und Drehimpulspfeile werden über die Pfeilspitze angetippt (coordinateClickTask), nie als Strecke gezeichnet,
 *   weil Strecken richtungslos geprüft werden. Zeichen- und Klickaufgaben stehen auf ganzzahligen Gitterpunkten.
 *
 * Regeln (docs/PHYSIK-GYM-AUSBAU-PLAN.md, physik-agent-regeln, physik-content-auftrag-p6):
 * - Alles bleibt neu: true / released: false; freigegebene Generatoren werden nicht angefasst.
 *   HAND_WRITTEN gewinnt bei Überschneidung.
 * - Mindestens 12 unabhängige Identitäten je Thema (SCENARIO_GROUPS, Regel 0c), eigener dedupeKey je Aufgabe
 *   (Präfix ph:j11lkn:), Einfachauswahl höchstens 35 %, Rechnen (inkl. Rechen-Widgets) höchstens 50 %.
 * - Das vor dem Prüfen sichtbare Fachwissen nennt nie die konkrete Antwort (Wert, Option, Reihenfolge, Faktor);
 *   nur Formeln, Definitionen und allgemeine Zusammenhänge.
 * - Prüfen: npx vitest run physikNeuQuality -t "J11LK LB1:"
 *   (mit Doppelpunkt, sonst werden J11LK LB10 und LB11 mitgefiltert)
 */
import type { Rng } from '../lib/rng'
import type { CoordinateScene } from '../lib/coordinateScene'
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

export const PHYSIK_J11LK_LB1_NEU_TOPIC_IDS: readonly string[] = [
  'ph-j11lk-lb1-impuls',
  'ph-j11lk-lb1-energie',
  'ph-j11lk-lb1-stoss',
  'ph-j11lk-lb1-drehimpuls',
  'ph-j11lk-lb1-schwerpunkt',
  'ph-j11lk-lb1-arbeit-energie',
  'ph-j11lk-lb1-dreh-erhaltung',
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

const KEY = 'ph:j11lkn:'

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
      dedupeKey: `${KEY}${o.key}`,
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
      dedupeKey: `${KEY}${o.key}`,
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
      dedupeKey: `${KEY}${o.key}`,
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
      instruction: 'Tippe links einen Eintrag, dann rechts die passende Angabe. Eine Angabe rechts bleibt übrig.',
      fachwissen: o.fachwissen,
      dedupeKey: `${KEY}${o.key}`,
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
      dedupeKey: `${KEY}${o.key}`,
      rng,
    })

interface ValueInput {
  key: string
  q: string
  value: number
  unit: string
  explanation: string
  fachwissen: Fachwissen
  /** Absolute Toleranz (Standard: ganze Zahlen exakt, sonst 0,01). */
  eps?: number
}

const val =
  (o: ValueInput): Gen =>
  () =>
    valueTask({
      question: o.q,
      answerKind: Number.isInteger(o.value) && o.eps === undefined ? 'integer' : 'decimal',
      unit: o.unit,
      value: o.value,
      solution: `${de(o.value)} ${o.unit}`.trim(),
      explanation: o.explanation,
      fachwissen: o.fachwissen,
      dedupeKey: `${KEY}${o.key}`,
      eps: o.eps ?? 0.01,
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
        dedupeKey: `${KEY}${o.key}`,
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
        dedupeKey: `${KEY}${o.key}`,
      }),
      o.fachwissen,
    )

interface ClickInput {
  key: string
  q: string
  x: number
  y: number
  xRange: [number, number]
  yRange: [number, number]
  explanation: string
  fachwissen: Fachwissen
  instruction?: string
}

const click =
  (o: ClickInput): Gen =>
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
    }),
    fachwissen: o.fachwissen,
    dedupeKey: `${KEY}${o.key}`,
  })

type Pt = readonly [number, number]

interface DrawInput {
  key: string
  q: string
  xMax: number
  yMax: number
  /** Zu zeichnende Strecken als Endpunktpaare. */
  segments: ReadonlyArray<readonly [Pt, Pt]>
  solution: string
  explanation: string
  fachwissen: Fachwissen
}

const draw =
  (o: DrawInput): Gen =>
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
        instruction:
          o.segments.length === 1
            ? 'Zeichne die Strecke mit dem Streckenwerkzeug: erst den Anfangspunkt, dann den Endpunkt antippen.'
            : 'Zeichne die Strecken mit dem Streckenwerkzeug: jeweils erst den Anfangspunkt, dann den Endpunkt antippen.',
        xRange: [0, o.xMax],
        yRange: [0, o.yMax],
        snap: 'integer',
      }),
      fachwissen: o.fachwissen,
      dedupeKey: `${KEY}${o.key}`,
    }
  }

// ─── 1) ph-j11lk-lb1-impuls: Impuls, Kraftstoß, Erhaltung ────────────────────

const FW_IMPULS = {
  formel: fw(
    'Der Impuls eines Körpers ist das Produkt aus seiner Masse und seiner Geschwindigkeit, p = m·v. Er ist wie die Geschwindigkeit ein Vektor und hat die Einheit kg·m/s, die gleich N·s ist.',
  ),
  kraftstoss: fw(
    'Wirkt auf einen Körper während der Zeitspanne Δt die mittlere Kraft F, so ändert sich sein Impuls um Δp = F·Δt; dieses Produkt heißt Kraftstoß. Umgestellt ist F = Δp/Δt, und bei zeitlich veränderlicher Kraft gilt F = dp/dt.',
  ),
  diagramm: fw(
    'Trägt man die Kraft über der Zeit auf, so ist die Fläche zwischen Graph und Zeitachse der Kraftstoß ∫F dt. Bei geradlinig begrenzten Verläufen setzt man sie aus Rechtecken, Dreiecken und Trapezen zusammen.',
  ),
  flaechenEinheit: fw(
    'Die Fläche unter einem Graphen hat als Einheit das Produkt der Einheiten beider Achsen. Welche Größe sie darstellt, erkennt man daran, welche physikalische Größe dieses Einheitenprodukt hat.',
  ),
  erhaltung: fw(
    'In einem abgeschlossenen System, auf das keine äußeren Kräfte wirken, bleibt der Gesamtimpuls konstant: Σp vorher = Σp nachher. Impulse werden dabei vektoriell addiert, bei Bewegungen auf einer Geraden mit Vorzeichen für die Richtung.',
  ),
  vektor: fw(
    'Impulse addiert man komponentenweise: p_x = Σ m·v_x und p_y = Σ m·v_y. Der Betrag des Gesamtimpulses folgt aus dem Satz des Pythagoras, |p| = √(p_x² + p_y²).',
  ),
  aenderung: fw(
    'Die Impulsänderung ist die vektorielle Differenz Δp = p_nachher − p_vorher. Kehrt ein Körper seine Bewegungsrichtung um, so haben Anfangs- und Endimpuls bei Bewegung auf einer Geraden verschiedene Vorzeichen.',
  ),
  strahl: fw(
    'Ein kontinuierlicher Strahl überträgt in der Zeit Δt den Impuls Δp = Δm·v. Die Kraft auf ein Hindernis ist daher das Produkt aus dem Massenstrom Δm/Δt und der Geschwindigkeit, die am Hindernis verloren geht.',
  ),
  ranking: fw(
    'Für den Betrag des Impulses zählt das Produkt m·v, bei der kinetischen Energie dagegen ½·m·v². Eine große Masse kann also eine kleine Geschwindigkeit ausgleichen, und umgekehrt.',
  ),
  aussagen: fw(
    'Der Impuls eines Körpers wird aus seiner Masse und seiner Geschwindigkeit gebildet. Beim Prüfen von Aussagen helfen Zahlenbeispiele sowie die Frage, wie sich Bezugssystem und Bewegungsrichtung auswirken.',
  ),
  begriffe: fw(
    'Die Mechanik arbeitet mit Größen, die durch Definitionsgleichungen verknüpft sind. Eine Zuordnung gelingt, wenn man jede Beschreibung in eine Formel übersetzt und deren Einheit bestimmt.',
  ),
} as const

const impuls: Topic['generate'] = mixedVariants(
  val({
    key: 'im-golf-abschlag',
    q: 'Ein Golfball (Masse 45,9 g) ruht auf dem Abschlag und verlässt den Schläger nach einer Kontaktzeit von 0,50 ms mit 62 m/s. Wie groß ist die mittlere Kraft, die der Schläger auf den Ball ausübt? Gib das Ergebnis in kN an.',
    value: 5.69,
    unit: 'kN',
    eps: 0.05,
    explanation:
      'Der Ball erhält den Impuls Δp = 0,0459 kg · 62 m/s ≈ 2,85 kg·m/s. Mit der Kontaktzeit Δt = 0,50 ms = 5,0 · 10⁻⁴ s folgt F = Δp/Δt ≈ 2,85 kg·m/s / 5,0 · 10⁻⁴ s ≈ 5 690 N, also rund 5,69 kN. Die Gewichtskraft des Balls beträgt nur etwa 0,45 N, die Schlägerkraft ist also rund das 12 600-Fache davon.',
    fachwissen: FW_IMPULS.kraftstoss,
  }),
  val({
    key: 'im-ball-platte-dreieck',
    q: 'Ein Ball (Masse 0,40 kg) trifft mit 2,0 m/s senkrecht von oben auf eine harte Platte. Die Kraft der Platte auf den Ball steigt in 4,0 ms linear von null auf 600 N und sinkt in weiteren 4,0 ms linear auf null. Die Gewichtskraft darf während des kurzen Stoßes vernachlässigt werden. Mit welcher Geschwindigkeit verlässt der Ball die Platte nach oben? Gib das Ergebnis in m/s an.',
    value: 4,
    unit: 'm/s',
    eps: 0.05,
    explanation:
      'Das Kraft-Zeit-Diagramm ist ein Dreieck mit der Grundseite 8,0 ms und der Höhe 600 N. Der Kraftstoß ist ½ · 8,0 · 10⁻³ s · 600 N = 2,4 N·s. Damit ändert sich die Geschwindigkeit um Δv = 2,4 N·s / 0,40 kg = 6,0 m/s. Weil der Ball vorher mit 2,0 m/s nach unten flog, verlässt er die Platte mit −2,0 m/s + 6,0 m/s = 4,0 m/s nach oben.',
    fachwissen: FW_IMPULS.diagramm,
  }),
  mc({
    key: 'im-ft-flaeche',
    q: 'Man trägt die Kraft, die bei einem kurzen Stoß auf einen Körper wirkt, über der Zeit auf. Was stellt die Fläche zwischen dem Graphen und der Zeitachse dar?',
    correct: 'Die Impulsänderung des Körpers (der Kraftstoß).',
    wrong: [
      'Die Energie, die der Körper beim Stoß aufnimmt.',
      'Die größte Kraft, die während des Stoßes wirkt.',
      'Die Beschleunigung des Körpers am Ende des Stoßes.',
    ],
    explanation:
      'Das Produkt aus Kraft und Zeit hat die Einheit N·s = kg·m/s, und das ist die Einheit des Impulses. Weil F = dp/dt gilt, ist die Fläche ∫F dt genau die Änderung Δp des Impulses. Die Energie hätte die Einheit N·m, die größte Kraft läse man an der Hochachse ab.',
    fachwissen: FW_IMPULS.flaechenEinheit,
  }),
  val({
    key: 'im-ionentriebwerk',
    q: 'Das Ionentriebwerk einer Raumsonde (Masse 1 200 kg) liefert 5 Tage lang ununterbrochen die konstante Schubkraft 90 mN. Die Massenabnahme durch den Treibstoffverbrauch darf hier vernachlässigt werden. Um wie viel nimmt die Geschwindigkeit der Sonde zu? Gib das Ergebnis in m/s an.',
    value: 32.4,
    unit: 'm/s',
    eps: 0.1,
    explanation:
      'Die Schubdauer beträgt 5 · 86 400 s = 432 000 s. Der Kraftstoß ist F·Δt = 0,090 N · 432 000 s = 38 880 N·s. Daraus folgt Δv = Δp/m = 38 880 kg·m/s / 1 200 kg = 32,4 m/s. Eine sehr kleine Kraft bewirkt über sehr lange Zeit eine merkliche Impulsänderung.',
    fachwissen: FW_IMPULS.kraftstoss,
  }),
  val({
    key: 'im-schlitten-trapez',
    q: 'Ein Schlitten mit Kind (zusammen 30 kg) ruht auf glattem Eis und wird angeschoben. Die Schubkraft steigt in 0,50 s linear von null auf 80 N, bleibt dann 1,0 s konstant und sinkt in weiteren 0,50 s linear auf null. Reibung wird vernachlässigt. Mit welcher Geschwindigkeit gleitet der Schlitten danach? Gib das Ergebnis in m/s an.',
    value: 4,
    unit: 'm/s',
    eps: 0.05,
    explanation:
      'Das Kraft-Zeit-Diagramm besteht aus zwei Dreiecken und einem Rechteck: ½ · 0,50 s · 80 N = 20 N·s, 1,0 s · 80 N = 80 N·s und noch einmal 20 N·s. Der Kraftstoß beträgt 120 N·s. Damit ist v = Δp/m = 120 kg·m/s / 30 kg = 4,0 m/s.',
    fachwissen: FW_IMPULS.diagramm,
  }),
  val({
    key: 'im-wasserstrahl-wand',
    q: 'Ein Feuerwehrstrahlrohr spritzt in jeder Sekunde 12 kg Wasser mit 25 m/s senkrecht gegen eine Wand. Das Wasser fließt an der Wand seitlich ab und hat danach in Richtung auf die Wand keine Geschwindigkeit mehr. Mit welcher mittleren Kraft drückt der Strahl auf die Wand? Gib das Ergebnis in N an.',
    value: 300,
    unit: 'N',
    explanation:
      'In jeder Sekunde verliert das Wasser den Impuls Δp = 12 kg · 25 m/s = 300 kg·m/s in Richtung der Wand. Nach F = Δp/Δt beträgt die Kraft 300 kg·m/s / 1 s = 300 N. Dieselbe Kraft, nur in entgegengesetzter Richtung, spürt die Feuerwehr am Strahlrohr als Rückstoß.',
    fachwissen: FW_IMPULS.strahl,
  }),
  click({
    key: 'im-luftkissen-summe',
    q: 'Zwei Luftkissenscheiben gleiten auf einem Tisch (Draufsicht, x nach rechts, y nach oben). Scheibe A hat den Impuls p_A = (4|1), Scheibe B den Impuls p_B = (−1|3), beide Angaben in kg·m/s. Der Pfeil des Gesamtimpulses beider Scheiben beginnt im Ursprung. Tippe auf seine Spitze.',
    x: 3,
    y: 4,
    xRange: [-3, 6],
    yRange: [-1, 6],
    instruction: 'Tippe auf die Spitze des Pfeils im Gitter (eine Einheit = 1 kg·m/s):',
    explanation:
      'Die Komponenten addieren sich getrennt: p_x = 4 + (−1) = 3 kg·m/s und p_y = 1 + 3 = 4 kg·m/s. Die Pfeilspitze liegt bei (3|4), der Betrag des Gesamtimpulses ist √(3² + 4²) = 5 kg·m/s. Die Beträge der Einzelimpulse (√17 und √10) lassen sich nicht einfach addieren.',
    fachwissen: FW_IMPULS.vektor,
  }),
  click({
    key: 'im-schraege-wand-delta-p',
    q: 'Ein Ball prallt in einer Draufsicht schräg auf eine Wand, die entlang der x-Achse (bei y = 0) verläuft; er kommt von oben (y > 0). Vor dem Aufprall hat er den Impuls (2|−3), danach (2|3), beide Angaben in kg·m/s. Der Pfeil der Impulsänderung des Balls beginnt im Ursprung. Tippe auf seine Spitze.',
    x: 0,
    y: 6,
    xRange: [-3, 4],
    yRange: [-4, 8],
    instruction: 'Tippe auf die Spitze des Pfeils im Gitter (eine Einheit = 1 kg·m/s):',
    explanation:
      'Die Impulsänderung ist Δp = p_nachher − p_vorher = (2 − 2 | 3 − (−3)) = (0|6) kg·m/s. Die x-Komponente bleibt unverändert, weil die Wand keine Kraft parallel zu ihrer Fläche ausübt. Die ganze Änderung steckt in der y-Komponente, also senkrecht zur Wand.',
    fachwissen: FW_IMPULS.aenderung,
  }),
  mc({
    key: 'im-gegenlaeufige-wagen',
    q: 'Zwei gleiche Wagen (je 1,0 kg) bewegen sich auf einer Schiene mit je 2,0 m/s aufeinander zu. Welche Aussage über das System aus beiden Wagen ist richtig?',
    correct: 'Der Gesamtimpuls ist null, die gesamte kinetische Energie beträgt 4,0 J.',
    wrong: [
      'Gesamtimpuls und kinetische Energie sind beide null, weil sich die Bewegungen aufheben.',
      'Der Gesamtimpuls beträgt 4,0 kg·m/s, die gesamte kinetische Energie 4,0 J.',
      'Der Gesamtimpuls beträgt 4,0 kg·m/s, die gesamte kinetische Energie ist null.',
    ],
    explanation:
      'Die Impulse p = ±2,0 kg·m/s haben entgegengesetzte Richtungen und heben sich auf: Σp = 0. Die kinetische Energie ist dagegen ein Skalar, die beiden Anteile ½ · 1,0 kg · (2,0 m/s)² = 2,0 J addieren sich zu 4,0 J.',
    fachwissen: FW_IMPULS.formel,
  }),
  mc({
    key: 'im-stein-erde-erhaltung',
    q: 'Ein Stein fällt aus der Ruhe zu Boden und gewinnt dabei Impuls nach unten. Stein und Erde bilden zusammen ein abgeschlossenes System. Wie ist das mit der Impulserhaltung vereinbar?',
    correct: 'Die Erde erhält den gleich großen Impuls nach oben, der Gesamtimpuls bleibt null.',
    wrong: [
      'Die Impulserhaltung gilt nur für waagerechte Bewegungen, nicht für den freien Fall.',
      'Die Gewichtskraft ist eine äußere Kraft, deshalb gilt hier kein Erhaltungssatz.',
      'Der Stein verliert beim Fallen Energie und gewinnt dafür Impuls.',
    ],
    explanation:
      'Die Gravitationskraft ist hier eine innere Kraft zwischen Stein und Erde, beide ziehen sich mit gleich großen, entgegengesetzten Kräften an. Die Impulse sind daher entgegengesetzt gleich groß. Die Erde bekommt wegen ihrer riesigen Masse nur eine unmessbar kleine Geschwindigkeit.',
    fachwissen: FW_IMPULS.erhaltung,
  }),
  mc({
    key: 'im-torwart-haende',
    q: 'Ein Torwart fängt einen schnellen Fußball und zieht dabei die Hände ein Stück mit nach hinten. Welchen Vorteil hat das?',
    correct: 'Der Ball wird länger abgebremst, deshalb ist die mittlere Kraft auf die Hände kleiner.',
    wrong: [
      'Der Ball überträgt dann weniger Impuls auf die Hände des Torwarts, weil er langsamer ist.',
      'Der Ball trifft dann mit weniger kinetischer Energie auf die Hände des Torwarts auf.',
      'Die Hände üben dann eine größere Kraft aus und stoppen den Ball dadurch sicherer.',
    ],
    explanation:
      'Der Ball verliert in jedem Fall seinen ganzen Impuls. Wegen F = Δp/Δt wird die mittlere Kraft umso kleiner, je länger der Bremsvorgang dauert. Der übertragene Impuls bleibt gleich, nur die Spitzenbelastung sinkt.',
    fachwissen: FW_IMPULS.kraftstoss,
  }),
  multi({
    key: 'im-aussagen-impuls',
    q: 'Welche Aussagen über den Impuls eines Körpers treffen zu?',
    correct: [
      'Der Impuls hat die Richtung der Geschwindigkeit des Körpers.',
      'Bei konstanter Masse ist die Impulsänderung gleich m·Δv.',
      'Die Einheit des Impulses lässt sich auch als N·s schreiben.',
    ],
    wrong: [
      'Verdoppelt man die Geschwindigkeit, wird der Impuls viermal so groß.',
      'Der Impuls eines Körpers hängt nicht vom gewählten Bezugssystem ab.',
      'Ein Körper mit der kinetischen Energie null kann einen Impuls ungleich null haben.',
    ],
    explanation:
      'Aus p = m·v folgt, dass der Impuls die Richtung von v hat und bei konstantem m die Änderung m·Δv beträgt; zudem ist 1 N·s = 1 kg·m/s. Der Impuls wächst proportional zur Geschwindigkeit, erst die kinetische Energie wächst quadratisch. Wer das Bezugssystem wechselt, ändert v und damit p. Ohne Geschwindigkeit gibt es weder kinetische Energie noch Impuls.',
    fachwissen: FW_IMPULS.aussagen,
  }),
  pairs({
    key: 'im-begriffe-zuordnung',
    q: 'Ordne jeder Beschreibung den passenden Begriff zu.',
    pairs: [
      ['Produkt aus Masse und Geschwindigkeit', 'Impuls'],
      ['Produkt aus mittlerer Kraft und Wirkdauer', 'Kraftstoß'],
      ['Impulsänderung je Zeitspanne', 'Mittlere Kraft'],
      ['Gesamtimpuls eines abgeschlossenen Systems bleibt konstant', 'Impulserhaltungssatz'],
    ],
    extra: 'Kinetische Energie',
    explanation:
      'Der Impuls ist p = m·v, der Kraftstoß ist F·Δt und ändert den Impuls. Die Impulsänderung je Zeitspanne Δp/Δt ist die mittlere Kraft. Die Aussage Σp = konstant ist der Impulserhaltungssatz. Die kinetische Energie ½·m·v² gehört zu keiner der vier Beschreibungen.',
    fachwissen: FW_IMPULS.begriffe,
  }),
  cause({
    key: 'im-aenderung-wirkung',
    q: 'Eine Größe ändert sich, alle anderen bleiben gleich. Ordne jeder Änderung die Wirkung zu.',
    pairs: [
      ['Bei gleichem Impulsübertrag wird die Stoßdauer verdoppelt.', 'Die mittlere Kraft halbiert sich.'],
      ['Bei gleicher Masse wird die Geschwindigkeit verdreifacht.', 'Der Impuls wird dreimal so groß.'],
      [
        'Bei gleicher Masse kehrt sich die Bewegungsrichtung um, der Betrag bleibt.',
        'Der Impuls behält seinen Betrag, wechselt aber das Vorzeichen.',
      ],
      ['Bei gleicher Geschwindigkeit wird die Masse halbiert.', 'Der Impuls halbiert sich.'],
    ],
    extra: 'Der Impuls bleibt gleich.',
    leftTitle: 'Änderung',
    rightTitle: 'Wirkung',
    explanation:
      'Aus F = Δp/Δt folgt bei festem Δp: doppelte Zeit, halbe Kraft. Der Impuls p = m·v ist proportional zu m und zu v, und die Richtung steckt im Vorzeichen von v. Damit ergeben sich die drei weiteren Zuordnungen; der Impuls bleibt bei keiner der Änderungen gleich.',
    fachwissen: FW_IMPULS.formel,
  }),
  sort({
    key: 'im-ranking-betrag',
    q: 'Ordne die vier Körper nach dem Betrag ihres Impulses, beginnend mit dem kleinsten.',
    labels: [
      'Gewehrkugel (10 g mit 800 m/s)',
      'Bowlingkugel (7,0 kg mit 6,0 m/s)',
      'Radfahrer mit Rad (90 kg mit 6,0 m/s)',
      'Güterwagen (20 t mit 0,50 m/s)',
    ],
    explanation:
      'Gewehrkugel: 0,010 kg · 800 m/s = 8,0 kg·m/s. Bowlingkugel: 7,0 kg · 6,0 m/s = 42 kg·m/s. Radfahrer: 90 kg · 6,0 m/s = 540 kg·m/s. Güterwagen: 20 000 kg · 0,50 m/s = 10 000 kg·m/s. Nach der kinetischen Energie wäre die Reihenfolge eine andere: 126 J, 1 620 J, 2 500 J und 3 200 J.',
    fachwissen: FW_IMPULS.ranking,
  }),
)

// ─── 2) ph-j11lk-lb1-energie: Energieerhaltung ───────────────────────────────

const FW_ENERGIE = {
  erhaltung: fw(
    'In einem abgeschlossenen System bleibt die Gesamtenergie konstant: Sie wird nur von einer Form in eine andere umgewandelt oder zwischen Körpern übertragen. Die mechanische Energie E_kin + E_pot + E_Spann bleibt nur dann erhalten, wenn keine Reibung oder andere dissipative Kräfte wirken.',
  ),
  formen: fw(
    'Wichtige Energieformen sind E_kin = ½·m·v², E_pot = m·g·h, E_Spann = ½·D·s² und E_rot = ½·J·ω². Dazu kommt die innere Energie, deren Änderung bei Erwärmung ΔE = c·m·ΔT beträgt.',
  ),
  feder: fw(
    'Eine Feder mit der Federkonstanten D speichert bei der Dehnung oder Stauchung s die Spannenergie ½·D·s². Gibt sie die Energie ab, wandelt sie sich in andere Formen um, etwa in kinetische Energie oder Lageenergie.',
  ),
  pendel: fw(
    'Bei einem Fadenpendel der Länge L liegt der Pendelkörper bei dem Auslenkwinkel α um h = L·(1 − cos α) über seinem tiefsten Punkt. Die Fadenkraft steht stets senkrecht zur Bewegungsrichtung und verrichtet keine Arbeit.',
  ),
  rollen: fw(
    'Ein rollender Körper besitzt Translationsenergie ½·m·v² und Rotationsenergie ½·J·ω². Beim Rollen ohne Gleiten gilt zwischen Bahngeschwindigkeit und Winkelgeschwindigkeit die Beziehung v = ω·r.',
  ),
  traegheit: fw(
    'Das Trägheitsmoment J gibt an, wie schwer sich ein Körper in Drehung versetzen lässt; es hängt von der Massenverteilung bezüglich der Drehachse ab. Die Gesamtenergie eines rollenden Körpers ist E = ½·m·v² + ½·J·ω² mit ω = v/r.',
  ),
  waerme: fw(
    'Dissipierte Energie ist nicht verschwunden, sondern liegt als innere Energie vor und erhöht die Temperatur. Für Wasser gilt ΔE = c·m·ΔT mit c = 4 190 J/(kg·K).',
  ),
  lage: fw(
    'Die Lageenergie eines Körpers der Masse m in der Höhe h ist m·g·h. Wird ein Wasservolumen V mit der Dichte ρ gehoben, so ist die Masse m = ρ·V, und 1 kWh entspricht 3,6 MJ.',
  ),
  wurf: fw(
    'Bei der Energiebilanz vergleicht man Anfangs- und Endzustand: Wirkt nur die Gewichtskraft, gehört zu E_kin,Anfang + E_pot,Anfang am Ende die gleiche Summe. Die kinetische Energie ist ½·m·v² und die Lageenergie m·g·h.',
  ),
  uhr: fw(
    'Ein schwingender Körper verliert durch Reibung laufend mechanische Energie. Soll er dauerhaft schwingen, muss ihm von außen Energie aus einer Quelle zugeführt werden.',
  ),
  schwinger: fw(
    'Bei einem reibungsfreien Federschwinger wandelt sich die Energie ständig zwischen Spannenergie ½·D·s² und kinetischer Energie ½·m·v² um. Die Summe beider Anteile entspricht in jedem Moment der Gesamtenergie ½·D·A² mit der Amplitude A.',
  ),
  aussagen: fw(
    'Energieerhaltung ist ein universelles Prinzip, mechanische Energieerhaltung gilt nur unter bestimmten Bedingungen. Beim Prüfen einer Aussage fragt man, welche Energieformen im betrachteten System vorkommen und ob Energie nach außen abfließt.',
  ),
  formeln: fw(
    'Für jede Energieform gibt es eine eigene Formel, die den Zustand des Körpers beschreibt: Bewegung, Lage, Verformung, Rotation. Beim Zuordnen helfen die Einheiten, die in allen Fällen Joule ergeben müssen.',
  ),
  umwandlung: fw(
    'Bei einer Energieumwandlung nimmt eine Energieform ab und eine andere zu; die Summe bleibt gleich, sofern das System abgeschlossen ist. Typische Umwandlungen sind Spannenergie in kinetische Energie, kinetische Energie in innere Energie oder Lageenergie in Rotationsenergie.',
  ),
  kette: fw(
    'Energieketten beschreiben, in welcher Reihenfolge Energie von einer Form in die nächste übergeht. Jedes Glied der Kette ist ein Zustand, in dem die Energie überwiegend in einer bestimmten Form vorliegt.',
  ),
} as const

const energie: Topic['generate'] = mixedVariants(
  val({
    key: 'en-federpistole-hoehe',
    q: 'Eine Spielzeugpistole schießt eine Kugel (5,0 g) senkrecht nach oben. Ihre Feder (D = 800 N/m) ist vor dem Abschuss um 4,0 cm zusammengedrückt und entspannt sich vollständig. Die Höhenänderung während der Entspannung sowie Reibung und Luftwiderstand werden vernachlässigt (g = 9,81 m/s²). Wie hoch über der Abschussstelle steigt die Kugel? Gib das Ergebnis in m an.',
    value: 13.05,
    unit: 'm',
    eps: 0.1,
    explanation:
      'Die Spannenergie der Feder beträgt E = ½ · 800 N/m · (0,040 m)² = 0,64 J. Sie wird vollständig zu Lageenergie der Kugel: m·g·h = 0,64 J. Damit ist h = 0,64 J / (0,0050 kg · 9,81 m/s²) ≈ 13,05 m. In Wirklichkeit fliegt die Kugel wegen der Reibung der Luft nicht so hoch.',
    fachwissen: FW_ENERGIE.feder,
  }),
  val({
    key: 'en-faden-pendel-60grad',
    q: 'Eine Kugel hängt an einem 1,20 m langen Faden. Sie wird um 60° aus der Ruhelage ausgelenkt und aus der Ruhe losgelassen. Mit welcher Geschwindigkeit durchläuft sie den tiefsten Punkt? Reibung wird vernachlässigt, g = 9,81 m/s². Gib das Ergebnis in m/s an.',
    value: 3.43,
    unit: 'm/s',
    eps: 0.02,
    explanation:
      'Die Höhe über dem tiefsten Punkt ist h = L·(1 − cos 60°) = 1,20 m · 0,50 = 0,60 m. Aus m·g·h = ½·m·v² folgt v = √(2·g·h) = √(2 · 9,81 m/s² · 0,60 m) ≈ 3,43 m/s. Die Masse und die Fadenkraft spielen keine Rolle, die Fadenkraft verrichtet keine Arbeit.',
    fachwissen: FW_ENERGIE.pendel,
  }),
  val({
    key: 'en-zylinder-rotationsanteil',
    q: 'Ein Vollzylinder (Trägheitsmoment J = ½·m·r²) rollt ohne Gleiten über eine waagerechte Fläche. Welchen Anteil seiner gesamten kinetischen Energie macht die Rotationsenergie aus? Gib das Ergebnis in Prozent an.',
    value: 33.3,
    unit: '%',
    eps: 0.2,
    explanation:
      'Mit ω = v/r ist E_rot = ½ · ½·m·r² · (v/r)² = ¼·m·v². Die Translationsenergie ist ½·m·v². Die gesamte Energie beträgt also ¾·m·v², und der Rotationsanteil ist (¼)/(¾) = ⅓ ≈ 33,3 %. Der Anteil hängt nicht von Masse, Radius oder Tempo ab.',
    fachwissen: FW_ENERGIE.rollen,
  }),
  mc({
    key: 'en-voll-hohl-zylinder',
    q: 'Ein Vollzylinder und ein dünnwandiges Rohr (Hohlzylinder) haben gleiche Masse und gleichen Radius. Sie rollen ohne Gleiten aus derselben Höhe eine schiefe Ebene hinab. Welcher Körper hat unten die größere Geschwindigkeit?',
    correct: 'Der Vollzylinder, weil bei ihm ein kleinerer Teil der Energie in die Rotation geht.',
    wrong: [
      'Der Hohlzylinder, weil er seine Masse weiter außen hat und deshalb mehr Schwung besitzt.',
      'Beide gleich, weil die Lageenergie m·g·h bei beiden gleich groß ist.',
      'Das hängt vom Neigungswinkel der Ebene ab, die Bauart spielt keine Rolle.',
    ],
    explanation:
      'Die Lageenergie m·g·h ist bei beiden gleich, wird aber auf Translation und Rotation verteilt. Das Rohr mit J = m·r² nimmt die Hälfte der Energie als Rotationsenergie auf, der Vollzylinder mit J = ½·m·r² nur ein Drittel. Deshalb bleibt beim Vollzylinder mehr für die Translation übrig, und er ist unten schneller (v² = 4/3·g·h gegenüber v² = g·h). Der Neigungswinkel ändert daran nichts.',
    fachwissen: FW_ENERGIE.traegheit,
  }),
  mc({
    key: 'en-maxwell-rad',
    q: 'Ein Jo-Jo-artiges Rad (Maxwellsches Rad) rollt an seinem Faden ab und sinkt dabei viel langsamer als ein frei fallender Körper. Wie erklärt man das mit der Energie?',
    correct: 'Ein Teil der frei werdenden Lageenergie wird zu Rotationsenergie, nur der Rest bewegt das Rad nach unten.',
    wrong: [
      'Die Fadenspannung wandelt einen Teil der Lageenergie in Wärme um und vernichtet sie dabei.',
      'Die Rotationsenergie wird beim Abrollen sofort wieder in Lageenergie zurückverwandelt und bremst das Rad.',
      'Die Rotation verbraucht keine Energie, sie wird nur durch die Luftreibung etwas gebremst.',
    ],
    explanation:
      'Beim Abrollen dreht sich das Rad zunehmend schneller, und seine Rotationsenergie ½·J·ω² wächst auf Kosten der Lageenergie. Für die Abwärtsbewegung bleibt weniger Energie übrig, deshalb sinkt das Rad langsamer. Die Gewichtskraft ist unverändert, und der Faden verrichtet keine Arbeit, er überträgt nur die Rotation.',
    fachwissen: FW_ENERGIE.rollen,
  }),
  val({
    key: 'en-joule-ruehrwerk',
    q: 'In einem Versuch nach Joule sinkt ein Gewicht (8,0 kg) 50-mal um jeweils 1,5 m und treibt dabei ein Rührwerk in 0,25 kg Wasser an. Die gesamte Lageenergie wird als innere Energie des Wassers wirksam. Um wie viel Kelvin steigt die Wassertemperatur? Rechne mit c = 4 190 J/(kg·K) und g = 9,81 m/s². Gib das Ergebnis in K an.',
    value: 5.62,
    unit: 'K',
    eps: 0.05,
    explanation:
      'Pro Absenkung gibt das Gewicht 8,0 kg · 9,81 m/s² · 1,5 m = 117,72 J ab, in 50 Wiederholungen also 5 886 J. Diese Energie erwärmt das Wasser: ΔT = 5 886 J / (0,25 kg · 4 190 J/(kg·K)) ≈ 5,62 K. Joule zeigte damit, dass mechanische Arbeit und Wärme äquivalent sind.',
    fachwissen: FW_ENERGIE.waerme,
  }),
  val({
    key: 'en-pumpspeicher-kapazitaet',
    q: 'Ein Pumpspeicherwerk pumpt Wasser in ein Oberbecken, dessen Wasserspiegel im Mittel 400 m höher liegt als das Unterbecken. Das Oberbecken fasst 300 000 m³ Wasser (1 m³ hat die Masse 1 000 kg). Wie viel Lageenergie ist im gefüllten Oberbecken gespeichert, gemessen gegen das Unterbecken? Rechne mit g = 9,81 m/s² und 1 MWh = 3 600 MJ. Gib das Ergebnis in MWh an.',
    value: 327,
    unit: 'MWh',
    eps: 1,
    explanation:
      'Die Wassermasse ist m = 1 000 kg/m³ · 300 000 m³ = 3,0 · 10⁸ kg. Die Lageenergie beträgt m·g·h = 3,0 · 10⁸ kg · 9,81 m/s² · 400 m ≈ 1,177 · 10¹² J = 1 177 200 MJ. Geteilt durch 3 600 MJ/MWh ergibt das rund 327 MWh. Verluste beim Pumpen und Turbinieren sind hierbei nicht berücksichtigt.',
    fachwissen: FW_ENERGIE.lage,
  }),
  val({
    key: 'en-federschwinger-vmax',
    q: 'Ein Körper (0,50 kg) liegt auf einer reibungsfreien Luftkissenbahn an einer waagerechten Feder (D = 20 N/m). Er wird um 15 cm aus der Ruhelage ausgelenkt und losgelassen. Mit welcher Höchstgeschwindigkeit schwingt er? Gib das Ergebnis in m/s an.',
    value: 0.95,
    unit: 'm/s',
    eps: 0.01,
    explanation:
      'Die Gesamtenergie ist die Spannenergie am Umkehrpunkt: ½ · 20 N/m · (0,15 m)² = 0,225 J. In der Ruhelage ist sie vollständig kinetisch: ½ · 0,50 kg · v² = 0,225 J, also v = √(0,90 m²/s²) ≈ 0,95 m/s. Gleichwertig ist v_max = A·√(D/m).',
    fachwissen: FW_ENERGIE.schwinger,
  }),
  mc({
    key: 'en-federschwinger-orte',
    q: 'Ein Körper schwingt reibungsfrei an einer Feder zwischen zwei Umkehrpunkten hin und her. Welche Aussage über die Energien ist richtig?',
    correct: 'Im Umkehrpunkt liegt nur Spannenergie vor, in der Ruhelage nur kinetische Energie.',
    wrong: [
      'Im Umkehrpunkt liegt nur kinetische Energie vor, in der Ruhelage nur Spannenergie.',
      'Spannenergie und kinetische Energie sind in jedem Punkt der Bahn gleich groß.',
      'Die Gesamtenergie ist im Umkehrpunkt am größten und in der Ruhelage am kleinsten.',
    ],
    explanation:
      'Im Umkehrpunkt ist die Dehnung maximal und der Körper für einen Moment in Ruhe, also nur Spannenergie. In der Ruhelage ist die Feder entspannt und die Geschwindigkeit am größten, also nur kinetische Energie. Die Summe beider Anteile bleibt ohne Reibung überall gleich.',
    fachwissen: FW_ENERGIE.schwinger,
  }),
  val({
    key: 'en-bruecke-aufprall',
    q: 'Von einer 20 m hohen Brücke werfen drei Kinder je einen Stein mit 15 m/s ab: einer wirft waagerecht, einer schräg nach oben, einer senkrecht nach unten. Luftwiderstand wird vernachlässigt (g = 9,81 m/s²). Wie groß ist bei allen drei Steinen der Betrag der Geschwindigkeit beim Aufprall auf dem Wasser? Gib das Ergebnis in m/s an.',
    value: 24.85,
    unit: 'm/s',
    eps: 0.1,
    explanation:
      'Nur Anfangs- und Endzustand zählen: ½·m·v² = ½·m·(15 m/s)² + m·g·20 m. Damit ist v² = 225 m²/s² + 2 · 9,81 m/s² · 20 m = 617,4 m²/s², also v ≈ 24,85 m/s. Die Richtung des Abwurfs ändert die Flugdauer und den Aufprallwinkel, aber nicht den Betrag der Geschwindigkeit.',
    fachwissen: FW_ENERGIE.wurf,
  }),
  mc({
    key: 'en-standuhr-gewicht',
    q: 'Eine Standuhr mit Pendel läuft eine Woche, bevor man sie aufziehen muss. Woher stammt die Energie, die die Reibungsverluste des Pendels ausgleicht?',
    correct: 'Aus der Lageenergie des Antriebsgewichts, das langsam absinkt.',
    wrong: [
      'Aus dem Pendel selbst, dessen Energie bei jedem Hin- und Herschwingen neu entsteht.',
      'Aus der Wärme der Umgebung, die das Pendel ständig aufnimmt.',
      'Aus der Gewichtskraft des Pendelkörpers selbst, die bei jedem Ausschlag Energie nachliefert.',
    ],
    explanation:
      'Das Aufziehen hebt ein Gewicht und erhöht dessen Lageenergie. Beim langsamen Absinken gibt es diese Energie über das Räderwerk an das Pendel ab und gleicht so die Verluste durch Reibung aus. Ohne diese Energiequelle käme die Uhr nach kurzer Zeit zum Stillstand.',
    fachwissen: FW_ENERGIE.uhr,
  }),
  multi({
    key: 'en-aussagen-erhaltungssatz',
    q: 'Welche Aussagen zur Energieerhaltung treffen zu?',
    correct: [
      'In einem abgeschlossenen System ist die Summe aller Energieformen konstant.',
      'Die mechanische Energie kann abnehmen, wenn Reibung innere Energie erzeugt.',
      'Ein ruhender Körper kann Energie speichern, etwa als Spannenergie einer gespannten Feder.',
    ],
    wrong: [
      'Durch Reibung geht Energie endgültig verloren und ist nirgends mehr vorhanden.',
      'Die mechanische Energie ist in jedem System konstant, solange sich der Körper bewegt.',
      'Bei der Umwandlung von Rotationsenergie in andere Formen kann Energie neu entstehen.',
    ],
    explanation:
      'Die Gesamtenergie bleibt in einem abgeschlossenen System konstant; Reibung wandelt mechanische Energie in innere Energie um, sie vernichtet sie nicht. Ein ruhender Körper kann Spannenergie oder Lageenergie speichern. Die Aussage, dass die mechanische Energie in jedem System erhalten bleibt, gilt nur bei Abwesenheit von Reibung und anderen dissipativen Kräften.',
    fachwissen: FW_ENERGIE.aussagen,
  }),
  pairs({
    key: 'en-formeln-zuordnung',
    q: 'Ordne jeder Energieform die zugehörige Formel zu.',
    pairs: [
      ['Spannenergie einer Feder', '½·D·s²'],
      ['Translationsenergie eines Körpers', '½·m·v²'],
      ['Rotationsenergie eines Körpers', '½·J·ω²'],
      ['Lageenergie im homogenen Schwerefeld', 'm·g·h'],
    ],
    extra: 'c·m·ΔT',
    explanation:
      'Die Spannenergie wächst mit dem Quadrat der Dehnung, ½·D·s². Translation und Rotation haben dieselbe Struktur: ½·m·v² und ½·J·ω². Die Lageenergie ist m·g·h. Der Ausdruck c·m·ΔT beschreibt die Änderung der inneren Energie bei Erwärmung und gehört zu keiner der vier Formen.',
    fachwissen: FW_ENERGIE.formeln,
  }),
  cause({
    key: 'en-vorgang-energieform',
    q: 'Ordne jedem Vorgang die Energieform zu, die dabei hauptsächlich zunimmt.',
    pairs: [
      ['Ein Schwungrad wird von einem Motor auf höhere Drehzahl gebracht.', 'Rotationsenergie'],
      ['Die Feder eines Kugelschreibers wird zusammengedrückt.', 'Spannenergie'],
      ['Eine Bremsscheibe wird beim Bremsen heiß.', 'Innere Energie'],
      ['Ein Stein fällt im Vakuum und wird immer schneller.', 'Kinetische Energie'],
    ],
    extra: 'Strahlungsenergie',
    leftTitle: 'Vorgang',
    rightTitle: 'Zunehmende Energieform',
    explanation:
      'Beim Hochfahren des Schwungrads wächst ½·J·ω², beim Zusammendrücken der Feder ½·D·s². Die Bremsscheibe erwärmt sich, ihre innere Energie nimmt zu. Der fallende Stein gewinnt Geschwindigkeit und damit kinetische Energie (auf Kosten der Lageenergie). Strahlungsenergie nimmt in keinem der vier Vorgänge merklich zu.',
    fachwissen: FW_ENERGIE.umwandlung,
  }),
  sort({
    key: 'en-bogenschuetzin-kette',
    q: 'Eine Bogenschützin spannt den Bogen, schießt einen Pfeil ab und trifft das Ziel. Ordne die Energieformen in der zeitlichen Reihenfolge, in der die Energie sie durchläuft, beginnend bei der Schützin.',
    labels: [
      'Chemische Energie in den Muskeln der Schützin',
      'Spannenergie des gespannten Bogens',
      'Kinetische Energie des fliegenden Pfeils',
      'Innere Energie von Pfeil und Zielscheibe nach dem Einschlag',
    ],
    explanation:
      'Die Muskeln wandeln chemische Energie in Arbeit um und spannen den Bogen: Spannenergie. Beim Loslassen beschleunigt der Bogen den Pfeil: kinetische Energie. Beim Einschlag bremst die Scheibe den Pfeil ab, und die Energie erhöht die innere Energie von Pfeil und Scheibe, sie erwärmen sich minimal.',
    fachwissen: FW_ENERGIE.kette,
  }),
)

// ─── 3) ph-j11lk-lb1-stoss: Stoßprozesse ─────────────────────────────────────

const FW_STOSS = {
  erhaltung: fw(
    'Bei einem Stoß wirken zwischen den Körpern für sehr kurze Zeit große Kräfte. Wie sich Geschwindigkeiten, Impulse und Energien dabei ändern, hängt von der Stoßart, den Massen und den Anfangsgeschwindigkeiten ab.',
  ),
  ballEnergie: fw(
    'Beim ballistischen Pendel vergleicht man die kinetische Energie des Geschosses vor dem Stoß, ½·m·v², mit der Lageenergie des Pendels im höchsten Punkt, (m + M)·g·h. Beide Energien lassen sich aus den Messwerten berechnen.',
  ),
  unelastisch: fw(
    'Beim vollkommen unelastischen Stoß bewegen sich beide Körper danach mit gemeinsamer Geschwindigkeit v = (m₁·v₁ + m₂·v₂)/(m₁ + m₂). Die in innere Energie umgewandelte Energie ist die Differenz der kinetischen Energien vor und nach dem Stoß.',
  ),
  elastisch: fw(
    'Beim zentralen elastischen Stoß gelten Impuls- und Energieerhaltung zugleich. Trifft Körper 1 (m₁, v₁) auf den ruhenden Körper 2 (m₂), so gilt v₁′ = (m₁ − m₂)/(m₁ + m₂)·v₁ und v₂′ = 2·m₁/(m₁ + m₂)·v₁.',
  ),
  ballistisch: fw(
    'Beim ballistischen Pendel bleibt das Geschoss im Pendelkörper stecken; dieser Vorgang ist ein vollkommen unelastischer Stoß mit Impulserhaltung. Danach schwingt das Pendel hoch, und die kinetische Energie unmittelbar nach dem Stoß wird zu Lageenergie: ½·(m + M)·v′² = (m + M)·g·h.',
  ),
  stosszahl: fw(
    'Die Stoßzahl k = |v₂′ − v₁′| / |v₁ − v₂| vergleicht die Relativgeschwindigkeit der Körper nach dem Stoß mit der vor dem Stoß. Es gilt k = 1 für den elastischen und k = 0 für den vollkommen unelastischen Stoß.',
  ),
  moderator: fw(
    'Beim zentralen elastischen Stoß eines Teilchens der Masse m₁ auf ein ruhendes Teilchen der Masse m₂ beträgt der übertragene Anteil der kinetischen Energie 4·m₁·m₂/(m₁ + m₂)². Dieser Anteil ist am größten, wenn beide Massen gleich sind.',
  ),
  zweiD: fw(
    'Beim zweidimensionalen Stoß bleibt der Impuls in beiden Komponenten getrennt erhalten, Σp_x und Σp_y sind je konstant. Bei gleich schweren Körpern ist der Impuls proportional zur Geschwindigkeit, sodass man Geschwindigkeitspfeile addieren darf.',
  ),
  winkel: fw(
    'Bei einem nicht zentralen Stoß fliegen die Körper in verschiedenen Richtungen auseinander. Aus Impulserhaltung (vektoriell) und Energieerhaltung folgen Beziehungen zwischen den Beträgen und den Winkeln der Geschwindigkeiten.',
  ),
  bilanz: fw(
    'Für eine Energiebilanz vergleicht man die kinetische Energie ½·m·v² vor dem Stoß mit der danach; die Differenz wird zu innerer Energie. Die Geschwindigkeit nach dem Stoß liefert zuvor die Impulserhaltung.',
  ),
  pendel: fw(
    'Beim Stoß mehrerer gleicher Kugeln, die sich zentral berühren, müssen Impuls und Energie nach dem Stoß denselben Wert wie vorher haben. Beide Erhaltungssätze zusammen schränken die möglichen Bewegungen stark ein.',
  ),
  gleiche: fw(
    'Beim zentralen elastischen Stoß auf einen ruhenden Körper folgen die Geschwindigkeiten nach dem Stoß aus Impuls- und Energieerhaltung. Es gilt v₁′ = (m₁ − m₂)/(m₁ + m₂)·v₁ und v₂′ = 2·m₁/(m₁ + m₂)·v₁.',
  ),
  aussagen: fw(
    'Ein Stoß ist ein kurzer Vorgang, bei dem die inneren Kräfte so groß sind, dass äußere Kräfte vernachlässigt werden können. Welche Größen dabei erhalten bleiben, hängt von der Stoßart ab.',
  ),
  arten: fw(
    'Man unterscheidet elastische Stöße (k = 1, die kinetische Energie bleibt erhalten), teilelastische Stöße (0 < k < 1) und vollkommen unelastische Stöße (k = 0, die Körper bewegen sich danach gemeinsam). Die Stoßzahl ist nie größer als 1.',
  ),
  schritte: fw(
    'Bei der Auswertung des ballistischen Pendels werden zwei Erhaltungssätze nacheinander angewendet. Welcher Satz zu welchem Abschnitt gehört, hängt davon ab, ob der Vorgang kurz und unelastisch oder reibungsfrei abläuft.',
  ),
} as const

const stoss: Topic['generate'] = mixedVariants(
  val({
    key: 'st-wagen-kupplung',
    q: 'Ein Güterwagen (20 t) rollt mit 1,5 m/s auf einen ruhenden Wagen (30 t) auf; die Kupplung rastet ein, und beide rollen gemeinsam weiter. Wie schnell rollen sie? Gib das Ergebnis in m/s an.',
    value: 0.6,
    unit: 'm/s',
    eps: 0.01,
    explanation:
      'Der Impuls bleibt erhalten: 20 000 kg · 1,5 m/s = 50 000 kg · v, also v = 30 000 kg·m/s / 50 000 kg = 0,60 m/s. Dabei verschwinden 60 % der kinetischen Energie: Sie sinkt von 22,5 kJ auf 9,0 kJ, die Differenz 13,5 kJ wird zu innerer Energie.',
    fachwissen: FW_STOSS.unelastisch,
  }),
  val({
    key: 'st-gleiter-elastisch',
    q: 'Ein Gleiter (2,0 kg) fährt mit 6,0 m/s auf einer Luftkissenbahn gegen einen ruhenden Gleiter (3,0 kg). Der Stoß ist zentral und elastisch. Wie schnell ist der zuvor ruhende Gleiter nach dem Stoß? Gib das Ergebnis in m/s an.',
    value: 4.8,
    unit: 'm/s',
    eps: 0.02,
    explanation:
      'Mit den Formeln für den zentralen elastischen Stoß gilt v₂′ = 2 · 2,0 kg / (2,0 kg + 3,0 kg) · 6,0 m/s = 0,80 · 6,0 m/s = 4,8 m/s. Der stoßende Gleiter hat danach v₁′ = (2,0 − 3,0)/5,0 · 6,0 m/s = −1,2 m/s und prallt zurück. Kontrolle: Die kinetische Energie ist vorher 36 J und nachher 1,44 J + 34,56 J = 36 J.',
    fachwissen: FW_STOSS.elastisch,
  }),
  mc({
    key: 'st-gleiter-richtung',
    q: 'Ein leichter Gleiter stößt auf der Luftkissenbahn zentral und elastisch auf einen ruhenden, schwereren Gleiter. Was geschieht mit dem stoßenden Gleiter?',
    correct: 'Er prallt zurück, weil seine Masse kleiner ist als die des ruhenden Gleiters.',
    wrong: [
      'Er bleibt stehen, weil er seinen gesamten Impuls an den anderen abgibt.',
      'Er fährt langsamer in dieselbe Richtung weiter, weil er Energie verliert.',
      'Seine Richtung hängt nur von seiner Geschwindigkeit ab, die Massen spielen keine Rolle.',
    ],
    explanation:
      'Für den stoßenden Körper gilt v₁′ = (m₁ − m₂)/(m₁ + m₂)·v₁. Ist m₁ < m₂, so ist der Zähler negativ: Der Gleiter kehrt seine Richtung um. Er bleibt nur bei gleichen Massen stehen. Die Energie bleibt beim elastischen Stoß erhalten und geht nicht verloren.',
    fachwissen: FW_STOSS.gleiche,
  }),
  val({
    key: 'st-ballistisches-pendel-v',
    q: 'Ein Geschoss (10 g) bleibt in einem ruhend aufgehängten Pendelkörper (2,00 kg) stecken. Das Pendel schwingt dadurch um 5,0 cm nach oben. Mit welcher Geschwindigkeit traf das Geschoss auf den Pendelkörper? Rechne mit g = 9,81 m/s² und gib das Ergebnis in m/s an.',
    value: 199,
    unit: 'm/s',
    eps: 1,
    explanation:
      'Nach dem Stoß bewegt sich der Verbund mit v′ = √(2·g·h) = √(2 · 9,81 m/s² · 0,050 m) ≈ 0,990 m/s. Aus der Impulserhaltung m·v = (m + M)·v′ folgt v = 2,01 kg / 0,010 kg · 0,990 m/s ≈ 199 m/s.',
    fachwissen: FW_STOSS.ballistisch,
  }),
  mc({
    key: 'st-ballistisches-pendel-energie',
    q: 'Beim ballistischen Pendel (Geschoss 10 g, Pendelkörper 2,00 kg) beträgt die Lageenergie des Pendels im höchsten Punkt nur etwa ein halbes Prozent der kinetischen Energie des Geschosses vor dem Stoß. Wo bleibt der Rest?',
    correct: 'Er wird beim Eindringen des Geschosses in innere Energie von Geschoss und Pendelkörper umgewandelt.',
    wrong: [
      'Er geht verloren, weil beim Stoß Energie vernichtet wird und nur der Rest erhalten bleibt.',
      'Er bleibt als kinetische Energie im Pendelkörper erhalten und wirkt erst später.',
      'Er steckt in der Schwungkraft des Pendels und zeigt sich erst bei der nächsten Schwingung.',
    ],
    explanation:
      'Der Stoß ist vollkommen unelastisch. Der Anteil der kinetischen Energie, der danach noch zur Verfügung steht, beträgt m/(m + M) = 10 g / 2 010 g ≈ 0,5 %. Der Rest von etwa 99,5 % wird beim Eindringen zu innerer Energie; Energie wird nicht vernichtet, sondern umgewandelt.',
    fachwissen: FW_STOSS.ballEnergie,
  }),
  sort({
    key: 'st-ballistisches-pendel-schritte',
    q: 'Beim ballistischen Pendel wertet man den Versuch in mehreren Schritten aus. Ordne die Schritte in der zeitlichen Reihenfolge des Vorgangs.',
    labels: [
      'Das Geschoss trifft den ruhenden Pendelkörper und bleibt stecken; der Impuls bleibt erhalten.',
      'Geschoss und Pendelkörper bewegen sich gemeinsam mit der Geschwindigkeit v′.',
      'Die kinetische Energie des Verbunds wird in Lageenergie umgewandelt.',
      'Das Pendel erreicht den Umkehrpunkt in der Höhe h und ruht kurz.',
    ],
    explanation:
      'Zuerst gilt die Impulserhaltung für den kurzen Stoß, dann bewegen sich beide mit v′. In der anschließenden Schwingung gilt die Energieerhaltung: ½·(m + M)·v′² wird zu (m + M)·g·h. Im Umkehrpunkt ist die Geschwindigkeit null, und aus der gemessenen Höhe h lässt sich v′ und damit v berechnen.',
    fachwissen: FW_STOSS.schritte,
  }),
  val({
    key: 'st-stosszahl-gleiter-verlust',
    q: 'Zwei gleiche Gleiter (je 1,0 kg) bewegen sich auf einer Luftkissenbahn aufeinander zu, der eine mit 3,0 m/s, der andere mit 1,0 m/s. Der zentrale Stoß ist teilelastisch mit der Stoßzahl 0,50: Die Relativgeschwindigkeit nach dem Stoß ist halb so groß wie vorher. Wie viel kinetische Energie wird dabei in innere Energie umgewandelt? Gib das Ergebnis in J an.',
    value: 3,
    unit: 'J',
    eps: 0.05,
    explanation:
      'Mit der Richtung des ersten Gleiters positiv ist der Gesamtimpuls 1,0 · 3,0 − 1,0 · 1,0 = 2,0 kg·m/s. Die Relativgeschwindigkeit vorher ist 4,0 m/s, nachher 2,0 m/s. Mit v₁′ + v₂′ = 2,0 m/s und v₂′ − v₁′ = 2,0 m/s folgt v₁′ = 0 und v₂′ = 2,0 m/s. Die kinetische Energie sinkt von ½·1,0·(9,0 + 1,0) J = 5,0 J auf ½·1,0·4,0 J = 2,0 J; die Differenz von 3,0 J wird zu innerer Energie.',
    fachwissen: FW_STOSS.stosszahl,
  }),
  val({
    key: 'st-neutron-kohlenstoff',
    q: 'Ein schnelles Neutron (Masse 1 u) soll in einem Reaktor abgebremst werden. Es stößt zentral und elastisch auf einen ruhenden Kohlenstoff-12-Kern (Masse 12 u). Welchen Anteil seiner kinetischen Energie überträgt es dabei auf den Kern? Gib das Ergebnis in Prozent an.',
    value: 28.4,
    unit: '%',
    eps: 0.2,
    explanation:
      'Der übertragene Anteil beträgt 4·m₁·m₂/(m₁ + m₂)² = 4 · 1 · 12/13² = 48/169 ≈ 0,284, also 28,4 %. Zum Vergleich: Bei einem Stoß auf einen Wasserstoffkern (Masse 1 u) würden 100 % übertragen. Deshalb sind wasserstoffreiche Stoffe wie Wasser gute Moderatoren, die Neutronen schon in wenigen Stößen abbremsen.',
    fachwissen: FW_STOSS.moderator,
  }),
  click({
    key: 'st-puck-2d-click',
    q: 'Zwei gleiche Eishockey-Pucks stoßen in der Draufsicht elastisch und nicht zentral zusammen. Puck A fliegt mit der Geschwindigkeit (4|0) m/s auf den ruhenden Puck B zu und hat nach dem Stoß die Geschwindigkeit (2|2) m/s. Die Geschwindigkeitspfeile beginnen im Ursprung. Tippe auf die Spitze des Pfeils von Puck B nach dem Stoß.',
    x: 2,
    y: -2,
    xRange: [-1, 5],
    yRange: [-4, 4],
    instruction: 'Tippe auf die Spitze des Pfeils im Gitter (eine Einheit = 1 m/s):',
    explanation:
      'Bei gleichen Massen ist der Impuls proportional zur Geschwindigkeit. Impulserhaltung in beiden Komponenten ergibt v_B′ = v_A − v_A′ = (4 − 2 | 0 − 2) = (2|−2) m/s. Kontrolle: Die Betragsquadrate 8 + 8 = 16 sind gleich dem Quadrat der Anfangsgeschwindigkeit, die kinetische Energie bleibt erhalten, und die beiden Pfeile stehen senkrecht aufeinander.',
    fachwissen: FW_STOSS.zweiD,
  }),
  mc({
    key: 'st-gleiche-massen-90grad',
    q: 'Ein Körper trifft nicht zentral und elastisch auf einen gleich schweren, ruhenden Körper. Welchen Winkel schließen die Bahnen der beiden Körper nach dem Stoß ein?',
    correct: '90°, nur so sind Impuls- und Energieerhaltung zugleich erfüllt.',
    wrong: [
      '180°, die beiden Körper fliegen in genau entgegengesetzte Richtungen auseinander.',
      '0°, beide Körper fliegen nach dem Stoß in dieselbe Richtung weiter wie vorher.',
      'Der Winkel kann beliebig sein, er hängt nur vom Auftreffpunkt der Körper ab.',
    ],
    explanation:
      'Bei gleichen Massen gilt v⃗ = v⃗₁′ + v⃗₂′ (Impuls) und v² = v₁′² + v₂′² (Energie). Die zweite Gleichung ist der Satz des Pythagoras, die Geschwindigkeitsvektoren bilden also ein rechtwinkliges Dreieck: Der Winkel beträgt 90°. Er kann auch nicht beliebig sein, weil beide Bedingungen zugleich gelten.',
    fachwissen: FW_STOSS.winkel,
  }),
  bars({
    key: 'st-knet-gleiter-balken',
    q: 'Ein Gleiter A (0,50 kg) fährt mit 4,0 m/s auf einen ruhenden Gleiter B (1,5 kg). Beide haften beim Stoß aneinander und gleiten gemeinsam weiter. Trage drei Energien als Säulen ein: die kinetische Energie vor dem Stoß, die kinetische Energie nach dem Stoß und die beim Stoß in innere Energie umgewandelte Energie.',
    categories: ['vorher', 'nachher', 'Verlust'],
    data: [4, 1, 3],
    yMax: 5,
    step: 0.5,
    yLabel: 'Energie in J',
    explanation:
      'Vor dem Stoß hat nur A kinetische Energie: ½ · 0,50 kg · (4,0 m/s)² = 4,0 J. Die gemeinsame Geschwindigkeit ist v = 0,50 · 4,0 / 2,0 m/s = 1,0 m/s, danach beträgt die Energie ½ · 2,0 kg · (1,0 m/s)² = 1,0 J. Die Differenz von 3,0 J wird zu innerer Energie, das sind drei Viertel.',
    fachwissen: FW_STOSS.bilanz,
  }),
  mc({
    key: 'st-newtonpendel-zwei-kugeln',
    q: 'Beim Kugelstoßpendel lässt man zwei gleiche Stahlkugeln gegen eine ruhende Reihe aus gleichen Kugeln schwingen. Auf der anderen Seite lösen sich zwei Kugeln. Warum fliegt nicht eine einzelne Kugel mit doppelter Geschwindigkeit weg?',
    correct: 'Der Impuls wäre zwar erhalten, die kinetische Energie aber doppelt so groß wie vorher.',
    wrong: [
      'Die Energie wäre zwar erhalten, aber der Impuls wäre doppelt so groß wie vorher.',
      'Eine einzelne Kugel führte mehr Impuls mit als vorher, was gegen die Impulserhaltung verstößt.',
      'Die Fäden übertragen Impuls auf die Aufhängung, daher kann eine einzelne Kugel nicht schneller werden.',
    ],
    explanation:
      'Zwei Kugeln mit v haben p = 2·m·v und E = m·v². Eine Kugel mit 2v hätte p = 2·m·v, aber E = ½·m·(2v)² = 2·m·v², also das Doppelte. Nur wenn wieder zwei Kugeln mit v wegfliegen, sind Impuls und Energie zugleich erhalten.',
    fachwissen: FW_STOSS.pendel,
  }),
  val({
    key: 'st-lehmkugeln-gegenlaeufig',
    q: 'Zwei Lehmkugeln fliegen aufeinander zu: die eine (0,30 kg) mit 4,0 m/s, die andere (0,20 kg) mit 6,0 m/s. Beim zentralen Stoß bleiben sie aneinander haften. Wie viel kinetische Energie geht dabei in innere Energie über? Gib das Ergebnis in J an.',
    value: 6,
    unit: 'J',
    eps: 0.05,
    explanation:
      'Der Gesamtimpuls ist 0,30 kg · 4,0 m/s − 0,20 kg · 6,0 m/s = 1,2 − 1,2 = 0 kg·m/s. Nach dem Stoß ruht der Klumpen. Die gesamte kinetische Energie von ½ · 0,30 · 16 J + ½ · 0,20 · 36 J = 2,4 J + 3,6 J = 6,0 J wird zu innerer Energie.',
    fachwissen: FW_STOSS.unelastisch,
  }),
  mc({
    key: 'st-gleiche-massen-austausch',
    q: 'Eine Stahlkugel trifft zentral und elastisch auf eine gleich schwere, ruhende Stahlkugel. Was geschieht?',
    correct: 'Die stoßende Kugel bleibt stehen, die andere übernimmt ihre Geschwindigkeit vollständig.',
    wrong: [
      'Beide Kugeln bleiben aneinander und fliegen mit der halben Geschwindigkeit weiter.',
      'Die stoßende Kugel prallt mit derselben Geschwindigkeit zurück, die andere bleibt in Ruhe.',
      'Die stoßende Kugel fliegt langsamer weiter, die andere nimmt den Rest der Geschwindigkeit auf.',
    ],
    explanation:
      'Für m₁ = m₂ liefern die Stoßformeln v₁′ = 0 und v₂′ = v₁: Die Kugeln tauschen ihre Geschwindigkeiten. Dabei ist der Impuls m·v₁ erhalten, und die kinetische Energie ½·m·v₁² wandert vollständig auf die zweite Kugel. Gemeinsame halbe Geschwindigkeit wäre ein vollkommen unelastischer Stoß.',
    fachwissen: FW_STOSS.gleiche,
  }),
  multi({
    key: 'st-aussagen-stossarten',
    q: 'Welche Aussagen über Stoßvorgänge in einem abgeschlossenen System treffen zu?',
    correct: [
      'Der Gesamtimpuls ist bei jedem Stoß vorher und nachher gleich.',
      'Beim vollkommen unelastischen Stoß wird der größtmögliche Teil der kinetischen Energie zu innerer Energie.',
      'Beim elastischen Stoß ist die Summe der kinetischen Energien vorher und nachher gleich.',
    ],
    wrong: [
      'Bei einem unelastischen Stoß ist der Gesamtimpuls nachher kleiner als vorher.',
      'Nach einem vollkommen unelastischen Stoß ruhen beide Körper immer.',
      'Die kinetische Energie bleibt bei jedem Stoß erhalten, solange sich die Körper berühren.',
    ],
    explanation:
      'Die Impulserhaltung gilt wegen der Kleinheit äußerer Kräfte bei jedem Stoß, die Energieerhaltung der kinetischen Energie nur beim elastischen. Beim vollkommen unelastischen Stoß bewegen sich die Körper mit gemeinsamer Geschwindigkeit weiter, die nur bei Gesamtimpuls null ebenfalls null ist.',
    fachwissen: FW_STOSS.aussagen,
  }),
  pairs({
    key: 'st-stossart-zuordnung',
    q: 'Ordne jedem Vorgang die passende Stoßart zu.',
    pairs: [
      ['Zwei Wagen mit Klettband bleiben nach dem Zusammenstoß aneinander haften.', 'Vollkommen unelastisch (k = 0)'],
      ['Zwei Magnetgleiter stoßen sich berührungslos voneinander ab.', 'Elastisch (k = 1)'],
      ['Ein Squashball trifft die Wand und kommt mit etwa 60 % seiner Geschwindigkeit zurück.', 'Teilelastisch (0 < k < 1)'],
    ],
    extra: 'Überelastisch (k > 1)',
    explanation:
      'Die Klettbandwagen bewegen sich danach gemeinsam, das ist der vollkommen unelastische Stoß mit k = 0. Bei den Magnetgleitern wird beim Abstoßen kaum Energie umgewandelt, k ≈ 1. Der Squashball kommt mit 60 % der Geschwindigkeit zurück, also k ≈ 0,6. Eine Stoßzahl größer als 1 würde bedeuten, dass bei einem Stoß kinetische Energie entsteht; das gibt es ohne Energiequelle nicht.',
    fachwissen: FW_STOSS.arten,
  }),
  cause({
    key: 'st-aenderung-wirkung',
    q: 'Zwei Körper stoßen zentral zusammen. Eine Größe ändert sich, die übrigen bleiben gleich. Ordne jeder Änderung die Wirkung zu.',
    pairs: [
      ['Die Stoßzahl wird kleiner.', 'Mehr kinetische Energie wird in innere Energie umgewandelt.'],
      [
        'Beim vollkommen unelastischen Stoß wird die Masse des ruhenden Körpers vergrößert.',
        'Die gemeinsame Geschwindigkeit nach dem Stoß sinkt.',
      ],
      [
        'Beim elastischen Stoß auf einen ruhenden Körper gleicher Masse wird die Geschwindigkeit des stoßenden verdoppelt.',
        'Auch die Geschwindigkeit des getroffenen Körpers verdoppelt sich.',
      ],
      [
        'Zwei Körper mit gleich großen, entgegengesetzten Impulsen stoßen vollkommen unelastisch zusammen.',
        'Beide ruhen nach dem Stoß.',
      ],
    ],
    extra: 'Der Gesamtimpuls sinkt.',
    leftTitle: 'Änderung',
    rightTitle: 'Wirkung',
    explanation:
      'Eine kleinere Stoßzahl bedeutet einen größeren Energieverlust. Aus v = m₁·v₁/(m₁ + m₂) folgt: größeres m₂, kleineres v. Beim elastischen Stoß gleicher Massen übernimmt der getroffene Körper die Geschwindigkeit des stoßenden. Bei Gesamtimpuls null ruht der Verbund. Der Gesamtimpuls sinkt bei keinem Stoß.',
    fachwissen: FW_STOSS.erhaltung,
  }),
)

// ─── 4) ph-j11lk-lb1-drehimpuls: Drehimpuls (Einblick) ──────────────────────

const FW_DREHIMPULS = {
  definition: fw(
    'Der Drehimpuls eines starr rotierenden Körpers ist L = J·ω mit dem Trägheitsmoment J bezüglich der Drehachse und der Winkelgeschwindigkeit ω. Seine Einheit ist kg·m²/s; er ist wie ω ein Vektor und liegt in Richtung der Drehachse.',
  ),
  punkt: fw(
    'Für eine Punktmasse m, die sich mit der Bahngeschwindigkeit v senkrecht zum Abstand r um eine Achse bewegt, gilt L = m·v·r = m·r²·ω. Das Trägheitsmoment einer Punktmasse im Abstand r ist J = m·r².',
  ),
  traegheit: fw(
    'Das Trägheitsmoment mehrerer Massenpunkte ist J = Σ m·r², wobei r den Abstand zur Drehachse bezeichnet. Aus der Formelsammlung: Vollzylinder ½·m·r², dünnwandiger Hohlzylinder m·r², Vollkugel 2/5·m·r².',
  ),
  scheibe: fw(
    'Aus der Drehzahl n in Umdrehungen je Sekunde folgt ω = 2π·n; bei Angabe pro Minute teilt man zuerst durch 60 s. Das Trägheitsmoment eines Vollzylinders um seine Achse beträgt J = ½·m·r².',
  ),
  moment: fw(
    'Das Drehmoment M = F·r (Kraft senkrecht zum Hebelarm r) ändert den Drehimpuls: M = ΔL/Δt, bei veränderlichem Moment M = dL/dt. Es ist für Drehungen das, was die Kraft für den Impuls ist.',
  ),
  rechteHand: fw(
    'Die Richtung des Drehimpulsvektors legt die Rechte-Hand-Regel fest: Krümmt man die Finger der rechten Hand in Drehrichtung, so zeigt der Daumen in Richtung von L. Der Vektor liegt also auf der Drehachse und nicht in der Bahnebene.',
  ),
  vorbei: fw(
    'Der Drehimpuls einer Punktmasse hängt vom gewählten Bezugspunkt ab. Bei Bewegung senkrecht zum Abstand gilt L = r·p, wobei r der Abstand vom Bezugspunkt und p der Impuls ist.',
  ),
  ring: fw(
    'Bei gleicher Winkelgeschwindigkeit hängt der Drehimpuls von Masse, Radius und Massenverteilung nur über das Trägheitsmoment J ab, L = J·ω. Trägheitsmomente einfacher Körper stehen in der Formelsammlung.',
  ),
  stab: fw(
    'Das Trägheitsmoment hängt von der Massenverteilung und von der Lage der Drehachse ab, L = J·ω. Die Formelsammlung nennt Werte für verschiedene Achsen; sie sind in der Aufgabe angegeben.',
  ),
  hantel: fw(
    'Das Trägheitsmoment einer Anordnung von Massenpunkten ist J = Σ m·r². Der Abstand geht quadratisch ein, die Masse nur linear.',
  ),
  einheiten: fw(
    'Jede physikalische Größe hat eine Einheit, die sich aus ihrer Definition ergibt. Aus L = J·ω, J = m·r², M = F·r und ω = Δφ/Δt erhält man die Einheiten der Drehgrößen.',
  ),
  diagramm: fw(
    'Ein Drehmoment M ändert den Drehimpuls: M = ΔL/Δt. Aus den gegebenen Werten lassen sich einzelne Punkte des L-t-Diagramms berechnen.',
  ),
  aenderung: fw(
    'Für starre Körper ist L = J·ω, und für Punktmassen gilt J = m·r². Ein Drehmoment M, das die Zeit Δt wirkt, ändert den Drehimpuls um ΔL = M·Δt.',
  ),
  aussagen: fw(
    'Der Drehimpuls beschreibt den Schwung einer Drehbewegung und ist wie der Impuls eine Vektorgröße. Er hängt von der Massenverteilung bezüglich der Achse und von der Winkelgeschwindigkeit ab.',
  ),
} as const

const drehimpuls: Topic['generate'] = mixedVariants(
  val({
    key: 'dl-schleifscheibe',
    q: 'Eine Schleifscheibe (Vollzylinder, Masse 3,0 kg, Radius 10 cm) dreht sich mit 1 200 Umdrehungen pro Minute. Wie groß ist ihr Drehimpuls bezüglich der Drehachse? Gib das Ergebnis in kg·m²/s an.',
    value: 1.89,
    unit: 'kg·m²/s',
    eps: 0.02,
    explanation:
      'Das Trägheitsmoment ist J = ½ · 3,0 kg · (0,10 m)² = 0,015 kg·m². Die Drehzahl beträgt 1 200/60 = 20 Umdrehungen je Sekunde, also ω = 2π · 20 1/s ≈ 125,7 1/s. Damit ist L = J·ω ≈ 0,015 · 125,7 kg·m²/s ≈ 1,89 kg·m²/s.',
    fachwissen: FW_DREHIMPULS.scheibe,
  }),
  val({
    key: 'dl-schwungrad-anlauf',
    q: 'Ein ruhendes Schwungrad (Trägheitsmoment 0,50 kg·m²) wird von einem Motor 5,0 s lang mit dem konstanten Drehmoment 2,0 N·m beschleunigt. Wie groß ist danach seine Winkelgeschwindigkeit? Gib das Ergebnis in 1/s an.',
    value: 20,
    unit: '1/s',
    explanation:
      'Das konstante Drehmoment ändert den Drehimpuls gleichmäßig: ΔL = M·Δt = 2,0 N·m · 5,0 s = 10 kg·m²/s. Weil das Rad aus der Ruhe startet, ist L = 10 kg·m²/s, und es folgt ω = L/J = 10 kg·m²/s / 0,50 kg·m² = 20 1/s. Das entspricht etwa 190 Umdrehungen pro Minute.',
    fachwissen: FW_DREHIMPULS.moment,
  }),
  draw({
    key: 'dl-zentrifugenrotor-diagramm',
    q: 'Der ruhende Rotor einer Laborzentrifuge wird von einem Motor mit dem konstanten Drehmoment 3,0 N·m angetrieben. Zeichne in das Diagramm den Drehimpuls des Rotors für die ersten 4 s (x-Achse: Zeit t in s, y-Achse: Drehimpuls L in kg·m²/s).',
    xMax: 5,
    yMax: 14,
    segments: [[[0, 0], [4, 12]]],
    solution: 'Strecke von (0|0) nach (4|12)',
    explanation:
      'Aus M = ΔL/Δt folgt L = M·t = 3,0 kg·m²/s² · t. Bei t = 0 ist L = 0, bei t = 4 s ist L = 12 kg·m²/s. Der Graph ist eine Ursprungsgerade durch (0|0) und (4|12), ihre Steigung entspricht dem Drehmoment 3,0 N·m.',
    fachwissen: FW_DREHIMPULS.diagramm,
  }),
  val({
    key: 'dl-kugel-an-faden',
    q: 'Eine Kugel (0,40 kg) wird an einem 0,80 m langen Faden auf einer waagerechten Kreisbahn mit 3,0 m/s um den Aufhängepunkt geführt (Draufsicht; die Bahngeschwindigkeit steht senkrecht zum Faden). Wie groß ist ihr Drehimpuls bezüglich des Kreismittelpunkts? Gib das Ergebnis in kg·m²/s an.',
    value: 0.96,
    unit: 'kg·m²/s',
    eps: 0.01,
    explanation:
      'Für eine Punktmasse auf einer Kreisbahn gilt L = m·v·r = 0,40 kg · 3,0 m/s · 0,80 m = 0,96 kg·m²/s. Gleichwertig ist L = J·ω mit J = m·r² = 0,256 kg·m² und ω = v/r = 3,75 1/s.',
    fachwissen: FW_DREHIMPULS.punkt,
  }),
  val({
    key: 'dl-schwungscheibe-bremse',
    q: 'Eine Schwungscheibe (Trägheitsmoment 0,80 kg·m²) dreht sich mit 300 Umdrehungen pro Minute. Eine Bremsbacke drückt am Rand (Radius 0,25 m) tangential mit der Reibungskraft 20 N auf die Scheibe. Das Reibungsmoment ist konstant, andere Momente werden vernachlässigt. Nach welcher Zeit steht die Scheibe still? Gib das Ergebnis in s an.',
    value: 5.03,
    unit: 's',
    eps: 0.05,
    explanation:
      'Die Drehzahl 300/60 = 5 Umdrehungen je Sekunde entspricht ω = 2π · 5 1/s ≈ 31,4 1/s, der Drehimpuls ist L = J·ω ≈ 0,80 kg·m² · 31,4 1/s ≈ 25,1 kg·m²/s. Das Bremsmoment beträgt M = F·r = 20 N · 0,25 m = 5,0 N·m. Aus M = ΔL/Δt folgt Δt = ΔL/M ≈ 25,1 kg·m²/s / 5,0 N·m ≈ 5,03 s.',
    fachwissen: FW_DREHIMPULS.moment,
  }),
  mc({
    key: 'dl-gegenlaeufige-raeder',
    q: 'Zwei gleiche Schwungräder sitzen auf derselben Achse und rotieren mit gleicher Drehzahl in entgegengesetztem Sinn. Welche Aussage über das System aus beiden Rädern ist richtig?',
    correct: 'Der Gesamtdrehimpuls ist null, die gesamte Rotationsenergie ist nicht null.',
    wrong: [
      'Gesamtdrehimpuls und Rotationsenergie sind beide null, weil sich die Drehungen aufheben.',
      'Der Gesamtdrehimpuls ist doppelt so groß wie der eines Rades, die Rotationsenergie ist null.',
      'Der Gesamtdrehimpuls ist doppelt so groß wie der eines Rades, die Energie ebenfalls.',
    ],
    explanation:
      'Die Drehimpulse L = J·ω haben als Vektoren entgegengesetzte Richtungen entlang der Achse und gleichen Betrag, sie addieren sich zu null. Die Rotationsenergie ½·J·ω² ist ein Skalar und hängt nicht vom Drehsinn ab, beide Anteile sind positiv und addieren sich.',
    fachwissen: FW_DREHIMPULS.definition,
  }),
  bars({
    key: 'dl-traegheitsmomente-balken',
    q: 'Drei Körper haben dieselbe Masse 1,0 kg und denselben Radius 0,20 m: eine Vollkugel, ein Vollzylinder und ein dünnwandiger Hohlzylinder, jeweils um ihre Symmetrieachse bzw. eine Achse durch den Mittelpunkt. Trage ihre Trägheitsmomente in Einheiten von 10⁻³ kg·m² als Säulen ein.',
    categories: ['Vollkugel', 'Vollzylinder', 'Hohlzylinder'],
    data: [16, 20, 40],
    yMax: 40,
    step: 2,
    yLabel: 'J in 10⁻³ kg·m²',
    explanation:
      'Vollkugel: J = 2/5 · 1,0 kg · (0,20 m)² = 0,016 kg·m². Vollzylinder: J = ½ · 1,0 kg · (0,20 m)² = 0,020 kg·m². Hohlzylinder: J = 1,0 kg · (0,20 m)² = 0,040 kg·m². In Einheiten von 10⁻³ kg·m² sind das 16, 20 und 40. Je weiter die Masse außen sitzt, desto größer ist J.',
    fachwissen: FW_DREHIMPULS.traegheit,
  }),
  mc({
    key: 'dl-ring-scheibe',
    q: 'Ein dünner Ring (J = m·r²) und eine Vollscheibe (J = ½·m·r²) haben dieselbe Masse und denselben Radius. Sie drehen sich mit derselben Winkelgeschwindigkeit um ihre Mittelachse. Wie verhalten sich ihre Drehimpulse?',
    correct: 'Der Ring hat den doppelten Drehimpuls, weil seine Masse weiter von der Achse entfernt sitzt.',
    wrong: [
      'Beide Drehimpulse sind gleich, weil Masse, Radius und Winkelgeschwindigkeit übereinstimmen.',
      'Die Vollscheibe hat den doppelten Drehimpuls, weil ihre Masse gleichmäßig über die Fläche verteilt ist.',
      'Der Ring hat den kleineren Drehimpuls, weil in seiner Mitte überhaupt kein Material sitzt.',
    ],
    explanation:
      'Bei gleichem ω ist L proportional zu J. Für den Ring ist J = m·r², für die Scheibe nur ½·m·r². Der Ring hat daher den doppelten Drehimpuls. Es kommt nicht auf die Gesamtmasse allein an, sondern darauf, wie weit sie von der Drehachse entfernt ist.',
    fachwissen: FW_DREHIMPULS.ring,
  }),
  mc({
    key: 'dl-richtung-rechte-hand',
    q: 'Ein Rad dreht sich, von oben betrachtet, gegen den Uhrzeigersinn um seine senkrechte Achse. Welche Richtung hat sein Drehimpulsvektor?',
    correct: 'Senkrecht nach oben, entlang der Drehachse.',
    wrong: [
      'Senkrecht nach unten, entlang der Drehachse.',
      'Waagerecht, in Richtung der Bahngeschwindigkeit am Radrand.',
      'Waagerecht, radial vom Mittelpunkt nach außen.',
    ],
    explanation:
      'Krümmt man die Finger der rechten Hand gegen den Uhrzeigersinn (von oben gesehen), zeigt der Daumen nach oben. Der Drehimpulsvektor liegt auf der Drehachse und steht senkrecht zur Bahnebene, nicht in Richtung der Geschwindigkeit. Dreht sich das Rad im Uhrzeigersinn, zeigt er nach unten.',
    fachwissen: FW_DREHIMPULS.rechteHand,
  }),
  mc({
    key: 'dl-stab-achsenlage',
    q: 'Ein dünner homogener Stab (Masse m, Länge l) dreht sich einmal um eine Achse senkrecht durch seinen Mittelpunkt und einmal um eine parallele Achse an seinem Ende, jeweils mit derselben Winkelgeschwindigkeit. Laut Formelsammlung gilt J = m·l²/12 für die Achse durch die Mitte und J = m·l²/3 für die Achse am Ende. Wie verhalten sich die Drehimpulse?',
    correct: 'Am Stabende ist der Drehimpuls viermal so groß wie bei der Achse durch die Mitte.',
    wrong: [
      'Beide sind gleich, weil Masse, Länge und Winkelgeschwindigkeit gleich sind.',
      'Bei der Achse am Stabende ist der Drehimpuls doppelt so groß wie in der Mitte.',
      'Bei der Achse durch die Mitte ist der Drehimpuls größer, weil dort der Schwerpunkt liegt.',
    ],
    explanation:
      'Mit J_Mitte = m·l²/12 und J_Ende = m·l²/3 ist J_Ende/J_Mitte = (1/3)/(1/12) = 4. Bei gleichem ω hat der Stab am Ende also den vierfachen Drehimpuls. Das Trägheitsmoment hängt von der Lage der Achse ab: Am Ende liegt die Masse im Mittel weiter von ihr entfernt.',
    fachwissen: FW_DREHIMPULS.stab,
  }),
  mc({
    key: 'dl-vorbeifahrender-wagen',
    q: 'Ein Wagen der Masse m fährt mit konstanter Geschwindigkeit v geradlinig an einer Beobachterin vorbei, die im Abstand d von seiner Bahn steht. Wie verhält sich sein Drehimpuls bezüglich des Standorts der Beobachterin?',
    correct: 'Er bleibt konstant und beträgt m·v·d, obwohl sich die Richtung zum Wagen ändert.',
    wrong: [
      'Er ist null, weil sich der Wagen geradlinig bewegt und deshalb nicht dreht.',
      'Er wächst, solange der Wagen näherkommt, und nimmt danach wieder kontinuierlich ab.',
      'Er ist am größten, wenn der Wagen der Beobachterin am nächsten kommt.',
    ],
    explanation:
      'Für den Betrag gilt L = p·d_senkrecht, mit d als Abstand der Bahngeraden vom Bezugspunkt. Dieser Abstand bleibt konstant, ebenso der Impuls m·v, also ändert sich L nicht. Mit zunehmender Entfernung wächst zwar der Abstand zum Wagen, aber der Winkel zur Bahn schrumpft genau so, dass das Produkt konstant bleibt.',
    fachwissen: FW_DREHIMPULS.vorbei,
  }),
  multi({
    key: 'dl-aussagen-drehimpuls',
    q: 'Welche Aussagen über den Drehimpuls treffen zu?',
    correct: [
      'Der Drehimpuls eines starren Körpers ist das Produkt aus Trägheitsmoment und Winkelgeschwindigkeit.',
      'Das Trägheitsmoment eines Körpers hängt von der Lage der Drehachse ab.',
      'Ein konstantes Drehmoment ändert den Drehimpuls in gleichen Zeiten um gleich große Beträge.',
    ],
    wrong: [
      'Der Drehimpuls ist eine skalare Größe und besitzt keine Richtung.',
      'Verdoppelt man bei gleicher Winkelgeschwindigkeit den Abstand einer Punktmasse zur Achse, verdoppelt sich ihr Drehimpuls.',
      'Das Trägheitsmoment ist eine feste Eigenschaft des Körpers und unabhängig von der Drehachse.',
    ],
    explanation:
      'L = J·ω ist ein Vektor entlang der Drehachse, und J hängt von der Achsenlage ab. Aus M = ΔL/Δt folgt bei konstantem Drehmoment ein gleichmäßiger Anstieg von L. Weil J = m·r² gilt, vervierfacht sich der Drehimpuls einer Punktmasse bei doppeltem Abstand und gleichem ω.',
    fachwissen: FW_DREHIMPULS.aussagen,
  }),
  pairs({
    key: 'dl-groessen-einheiten',
    q: 'Ordne jeder Größe ihre SI-Einheit zu.',
    pairs: [
      ['Drehimpuls L', 'kg·m²/s'],
      ['Trägheitsmoment J', 'kg·m²'],
      ['Drehmoment M', 'N·m'],
      ['Winkelgeschwindigkeit ω', '1/s'],
    ],
    extra: 'kg·m/s',
    explanation:
      'Aus L = J·ω folgt kg·m² · 1/s = kg·m²/s. Das Trägheitsmoment hat nach J = m·r² die Einheit kg·m², das Drehmoment nach M = F·r die Einheit N·m, und die Winkelgeschwindigkeit wird in 1/s (rad/s) angegeben. Die Einheit kg·m/s gehört zum Impuls.',
    fachwissen: FW_DREHIMPULS.einheiten,
  }),
  cause({
    key: 'dl-aenderung-wirkung',
    q: 'Eine Größe ändert sich, alle anderen bleiben gleich. Ordne jeder Änderung die Wirkung auf den Drehimpuls zu.',
    pairs: [
      ['Das Trägheitsmoment wird bei gleicher Winkelgeschwindigkeit verdoppelt.', 'Der Drehimpuls verdoppelt sich.'],
      [
        'Der Abstand einer Punktmasse zur Achse wird bei gleicher Masse und gleicher Winkelgeschwindigkeit verdoppelt.',
        'Der Drehimpuls wird viermal so groß.',
      ],
      [
        'Die Drehrichtung wird umgekehrt, die Drehzahl bleibt gleich.',
        'Der Drehimpuls kehrt seine Richtung um, sein Betrag bleibt.',
      ],
      [
        'Ein konstantes Drehmoment wirkt auf ein ruhendes Rad doppelt so lange.',
        'Der Drehimpuls am Ende wird doppelt so groß.',
      ],
    ],
    extra: 'Der Drehimpuls bleibt gleich.',
    leftTitle: 'Änderung',
    rightTitle: 'Wirkung auf L',
    explanation:
      'L = J·ω ist proportional zu J und zu ω. Bei einer Punktmasse gilt J = m·r², daher der Faktor 4 bei doppeltem Abstand. Die Richtung des Drehimpulsvektors folgt dem Drehsinn nach der Rechte-Hand-Regel. Aus ΔL = M·Δt folgt bei doppelter Wirkdauer der doppelte Drehimpuls. Bei keiner der Änderungen bleibt L gleich.',
    fachwissen: FW_DREHIMPULS.aenderung,
  }),
  sort({
    key: 'dl-ranking-hanteln',
    q: 'Vier Hanteln bestehen aus je zwei gleichen Massen an den Enden eines masselosen Stabes; die Drehachse verläuft senkrecht durch die Stabmitte. Ordne die Hanteln nach ihrem Trägheitsmoment, beginnend mit dem kleinsten.',
    labels: [
      'Hantel B: 2 · 2,0 kg, jede im Abstand 0,10 m von der Achse',
      'Hantel D: 2 · 0,20 kg, jede im Abstand 0,50 m von der Achse',
      'Hantel A: 2 · 0,50 kg, jede im Abstand 0,40 m von der Achse',
      'Hantel C: 2 · 1,0 kg, jede im Abstand 0,30 m von der Achse',
    ],
    explanation:
      'Mit J = Σ m·r²: B = 2 · 2,0 kg · (0,10 m)² = 0,040 kg·m². D = 2 · 0,20 kg · (0,50 m)² = 0,10 kg·m². A = 2 · 0,50 kg · (0,40 m)² = 0,16 kg·m². C = 2 · 1,0 kg · (0,30 m)² = 0,18 kg·m². Die schwerste Hantel B hat das kleinste Trägheitsmoment, weil ihre Massen so nah an der Achse sitzen.',
    fachwissen: FW_DREHIMPULS.hantel,
  }),
)

// ─── 5) ph-j11lk-lb1-schwerpunkt: Schwerpunktsatz ────────────────────────────

const FW_SCHWERPUNKT = {
  lage: fw(
    'Der Schwerpunkt eines Systems von Massenpunkten hat den Ortsvektor r⃗_S = Σ mᵢ·r⃗ᵢ / Σ mᵢ; in einer Dimension ist x_S = Σ mᵢ·xᵢ / M. Er liegt näher bei den schweren Massen.',
  ),
  satz: fw(
    'Der Schwerpunktsatz besagt: Der Schwerpunkt eines Systems bewegt sich so, als wäre die gesamte Masse M dort vereint und als griffen alle äußeren Kräfte dort an. Innere Kräfte, auch bei Explosionen oder Zerfällen, ändern die Bewegung des Schwerpunkts nicht.',
  ),
  geschwindigkeit: fw(
    'Die Geschwindigkeit des Schwerpunkts ist v_S = Σ mᵢ·vᵢ / Σ mᵢ, und der Gesamtimpuls des Systems ist p = M·v_S. In einem abgeschlossenen System ist v_S konstant.',
  ),
  rueckstoss: fw(
    'Wird aus einem zunächst ruhenden System ein Teil mit dem Impuls p abgestoßen, so erhält der Rest den Impuls −p. Die Beträge der Geschwindigkeiten verhalten sich dann umgekehrt wie die Massen.',
  ),
  kanu: fw(
    'Wirken in Bewegungsrichtung keine äußeren Kräfte, so ruht der Schwerpunkt eines anfangs ruhenden Systems weiter. Verschieben sich Teile gegeneinander, verschiebt sich der Rest entgegengesetzt, und zwar so, dass der Schwerpunkt am Ort bleibt.',
  ),
  doppel: fw(
    'Zwei Körper umkreisen ihren gemeinsamen Schwerpunkt, der auf der Verbindungslinie ihrer Mittelpunkte liegt. Sein Abstand vom Mittelpunkt des Körpers 1 beträgt d·m₂/(m₁ + m₂), wenn d der Abstand der Mittelpunkte ist.',
  ),
  wurf: fw(
    'Kräfte zwischen Teilen eines Systems heißen innere Kräfte, Kräfte von außen heißen äußere Kräfte. Der Schwerpunkt mehrerer Körper liegt bei x_S = Σ mᵢ·xᵢ / Σ mᵢ.',
  ),
  ort: fw(
    'Der Schwerpunkt ist ein Rechenpunkt, der sich aus der Massenverteilung ergibt, x_S = Σ mᵢ·xᵢ / Σ mᵢ. Man kann sich in ihm die gesamte Masse des Körpers vereint denken.',
  ),
  stabil: fw(
    'Ein Körper steht stabil, wenn das Lot vom Schwerpunkt durch die Standfläche geht. Wie sich die Lage des Schwerpunkts beim Auslenken ändert, entscheidet darüber, ob der Körper kippt oder in die Ruhelage zurückkehrt.',
  ),
  rakete: fw(
    'Für die Beschleunigung eines Körpers ist stets ein Impulsaustausch nötig. Welche Kräfte innere und welche äußere Kräfte sind, hängt davon ab, welche Körper man zum System zählt.',
  ),
  aussagen: fw(
    'Beim Schwerpunktsatz unterscheidet man innere Kräfte (zwischen den Teilen des Systems) und äußere Kräfte (von außerhalb). Der Schwerpunkt ist der Punkt, in dem man sich die Gesamtmasse vereint denken kann.',
  ),
  vorgang: fw(
    'Der Schwerpunktsatz erklärt viele Alltagsvorgänge: Abstoßen, Zerplatzen, Gehen im Boot. Entscheidend ist stets, ob auf das System äußere Kräfte in der betrachteten Richtung wirken.',
  ),
  proportional: fw(
    'Beim Rückstoß gilt m₁·v₁ = m₂·v₂, solange das System zu Beginn ruht und keine äußeren Kräfte wirken. Daraus lässt sich ablesen, wie sich Geschwindigkeit und Masse zueinander verhalten.',
  ),
  schritte: fw(
    'Hängt eine flache Figur frei drehbar an einem Punkt, so stellt sie sich im Gleichgewicht so ein, dass ihr Schwerpunkt senkrecht unter dem Aufhängepunkt liegt. Ein Lot zeigt diese Senkrechte an.',
  ),
} as const

const schwerpunkt: Topic['generate'] = mixedVariants(
  val({
    key: 'sp-schwerpunktgeschwindigkeit',
    q: 'Zwei Kugeln bewegen sich geradlinig auf einem reibungsfreien Luftkissentisch: Kugel 1 (2,0 kg) mit +4,0 m/s, Kugel 2 (3,0 kg) mit −1,0 m/s, also in Gegenrichtung. Mit welcher Geschwindigkeit bewegt sich ihr gemeinsamer Schwerpunkt? Gib das Ergebnis in m/s an.',
    value: 1,
    unit: 'm/s',
    eps: 0.01,
    explanation:
      'Der Gesamtimpuls ist 2,0 kg · 4,0 m/s + 3,0 kg · (−1,0 m/s) = 8,0 − 3,0 = 5,0 kg·m/s. Die Gesamtmasse beträgt 5,0 kg, also ist v_S = 5,0 kg·m/s / 5,0 kg = 1,0 m/s in Richtung der ersten Kugel. Diese Geschwindigkeit ändert sich auch bei einem Stoß der Kugeln nicht.',
    fachwissen: FW_SCHWERPUNKT.geschwindigkeit,
  }),
  val({
    key: 'sp-kanonenwagen-rueckstoss',
    q: 'Ein Spielzeugwagen (ohne Kugel 1,20 kg) steht ruhig auf einer glatten Bahn und schießt eine Stahlkugel (30 g) waagerecht nach vorn ab. Die Kugel verlässt ihn mit 4,0 m/s (bezogen auf die Bahn). Mit welcher Geschwindigkeit rollt der Wagen rückwärts? Gib das Ergebnis in m/s an.',
    value: 0.1,
    unit: 'm/s',
    eps: 0.005,
    explanation:
      'Der Gesamtimpuls bleibt null: 0 = 0,030 kg · 4,0 m/s − 1,20 kg · v. Daraus folgt v = 0,12 kg·m/s / 1,20 kg = 0,10 m/s. Die Beträge der Geschwindigkeiten verhalten sich umgekehrt wie die Massen (1 : 40).',
    fachwissen: FW_SCHWERPUNKT.rueckstoss,
  }),
  val({
    key: 'sp-kanu-schwerpunkt',
    q: 'Ein Kanu (30 kg) liegt ruhig im Wasser. Ein Mann (70 kg) geht vom hinteren zum vorderen Ende des Kanus und legt dabei relativ zum Kanu 3,0 m zurück. Der Wasserwiderstand wird vernachlässigt. Um welche Strecke verschiebt sich das Kanu gegenüber dem Wasser? Gib das Ergebnis in m an.',
    value: 2.1,
    unit: 'm',
    eps: 0.02,
    explanation:
      'Der gemeinsame Schwerpunkt bleibt am Ort. Verschiebt sich das Kanu um Δ nach hinten, so legt der Mann gegenüber dem Wasser 3,0 m − Δ nach vorn zurück. Aus 70 kg · (3,0 m − Δ) = 30 kg · Δ folgt 210 = 100 · Δ, also Δ = 2,1 m. Der Mann bewegt sich gegenüber dem Wasser nur um 0,9 m nach vorn.',
    fachwissen: FW_SCHWERPUNKT.kanu,
  }),
  val({
    key: 'sp-wasserrakete-start',
    q: 'Eine Wasserrakete (Masse ohne Wasser 1,00 kg) hängt waagerecht an dünnen Fäden und kann sich reibungsfrei in Längsrichtung bewegen. Sie enthält 0,50 kg Wasser, das beim Start in kurzer Zeit mit 12 m/s (bezogen auf den Boden) nach hinten ausgestoßen wird. Wie schnell ist die Rakete danach? Gib das Ergebnis in m/s an.',
    value: 6,
    unit: 'm/s',
    eps: 0.05,
    explanation:
      'Vor dem Start ruht das System, der Gesamtimpuls ist null. Nach dem Ausstoßen gilt 0 = 1,00 kg · v − 0,50 kg · 12 m/s, also v = 6,0 m/s nach vorn. Der Schwerpunkt aus Rakete und Wasser bleibt dabei in Ruhe.',
    fachwissen: FW_SCHWERPUNKT.proportional,
  }),
  val({
    key: 'sp-pluto-charon',
    q: 'Pluto und sein Mond Charon umkreisen einen gemeinsamen Schwerpunkt. Die Masse von Pluto ist etwa 8,0-mal so groß wie die von Charon, der Abstand der beiden Mittelpunkte beträgt 19 600 km. Wie weit liegt der gemeinsame Schwerpunkt vom Mittelpunkt des Pluto entfernt? Gib das Ergebnis in km an.',
    value: 2178,
    unit: 'km',
    eps: 5,
    explanation:
      'Mit m_Pluto = 8,0·m_Charon liegt der Schwerpunkt im Abstand d·m_Charon/(m_Pluto + m_Charon) = 19 600 km / 9,0 ≈ 2 178 km vom Plutomittelpunkt. Das ist mehr als der Radius von Pluto (etwa 1 190 km): Der Schwerpunkt liegt außerhalb von Pluto, beide Körper kreisen um einen Punkt im leeren Raum.',
    fachwissen: FW_SCHWERPUNKT.doppel,
  }),
  val({
    key: 'sp-feuerwerk-landung',
    q: 'Ein Feuerwerkskörper würde ungestört (ebenes Gelände, ohne Luftwiderstand) 80 m weit fliegen. Im höchsten Punkt zerplatzt er durch eine innere Ladung in zwei gleich schwere Teile. Teil 1 fällt danach senkrecht nach unten. In welcher Entfernung vom Abschuss schlägt Teil 2 auf? Gib das Ergebnis in m an.',
    value: 120,
    unit: 'm',
    explanation:
      'Im höchsten Punkt ist der Feuerwerkskörper 40 m vom Start entfernt, dort schlägt Teil 1 auf. Der gemeinsame Schwerpunkt landet, wie der ungestörte Körper, bei 80 m. Mit gleichen Massen gilt 80 m = (40 m + x)/2, also x = 120 m. Teil 2 fliegt also weiter als der ungestörte Körper.',
    fachwissen: FW_SCHWERPUNKT.wurf,
  }),
  mc({
    key: 'sp-feuerwerk-schwerpunktbahn',
    q: 'Ein Feuerwerkskörper fliegt auf einer Wurfparabel und zerplatzt im höchsten Punkt in viele Teile, die in alle Richtungen auseinanderfliegen. Welche Aussage über den gemeinsamen Schwerpunkt aller Teile ist richtig (ohne Luftwiderstand)?',
    correct: 'Er fliegt weiter auf der ursprünglichen Wurfparabel, bis das erste Teil den Boden erreicht.',
    wrong: [
      'Er bleibt im höchsten Punkt in Ruhe, weil die Explosion alle Teile nach außen schleudert.',
      'Er steigt senkrecht nach oben, weil der Sprengimpuls nach allen Seiten gleich groß ist.',
      'Er folgt einer neuen Bahn, die vom Impuls der schwersten Teile bestimmt wird.',
    ],
    explanation:
      'Die Sprengkräfte sind innere Kräfte und ändern den Gesamtimpuls des Systems nicht. Als einzige äußere Kraft wirkt die Gewichtskraft, daher folgt der Schwerpunkt weiter der ursprünglichen Parabel. Erst wenn das erste Teil den Boden berührt, kommt mit der Kraft des Bodens eine weitere äußere Kraft hinzu.',
    fachwissen: FW_SCHWERPUNKT.wurf,
  }),
  click({
    key: 'sp-drei-massen-click',
    q: 'Drei Massenpunkte liegen in einer Ebene: 1,0 kg bei (0|0), 1,0 kg bei (6|0) und 4,0 kg bei (3|6), alle Längenangaben in m. Tippe auf den gemeinsamen Schwerpunkt.',
    x: 3,
    y: 4,
    xRange: [-1, 7],
    yRange: [-1, 7],
    instruction: 'Tippe auf den Schwerpunkt im Gitter (eine Einheit = 1 m):',
    explanation:
      'Es gilt x_S = (1·0 + 1·6 + 4·3)/6 = 18/6 = 3 und y_S = (1·0 + 1·0 + 4·6)/6 = 24/6 = 4 (Längen in m). Der Schwerpunkt (3|4) liegt auf der Symmetrielinie x = 3 und näher an der schweren Masse bei (3|6) als an den beiden leichten.',
    fachwissen: FW_SCHWERPUNKT.lage,
  }),
  mc({
    key: 'sp-fosbury-flop',
    q: 'Beim Hochsprung mit der Fosbury-Flop-Technik biegt sich der Körper rückwärts über die Latte. Welche Aussage über den Körperschwerpunkt der Springerin ist richtig?',
    correct: 'Er kann unter der Latte hindurchlaufen, obwohl ihr Körper die Latte überquert.',
    wrong: [
      'Er muss die Latte immer überqueren, sonst ist der Sprung ungültig.',
      'Er folgt nach dem Absprung keiner Wurfparabel, weil sich der Körper verformt.',
      'Er liegt bei jeder Körperhaltung an derselben Stelle im Körper.',
    ],
    explanation:
      'Nach dem Absprung wirkt nur die Gewichtskraft, der Schwerpunkt folgt einer Parabel. Der Schwerpunkt ist ein Rechenpunkt, dessen Lage von der Körperhaltung abhängt. Biegt die Springerin sich um die Latte, liegt er außerhalb des Körpers unterhalb des Rückens. Der Schwerpunkt muss deshalb weniger hoch steigen, als die Latte liegt.',
    fachwissen: FW_SCHWERPUNKT.ort,
  }),
  mc({
    key: 'sp-stehaufmaennchen',
    q: 'Ein Stehaufmännchen richtet sich nach dem Umkippen von selbst wieder auf. Wie lässt sich das erklären?',
    correct: 'Sein Schwerpunkt liegt tief und steigt beim Kippen, die Gewichtskraft richtet es auf.',
    wrong: [
      'Sein Schwerpunkt liegt im Kopf, und beim Kippen hebt die Gewichtskraft ihn wieder an.',
      'Seine Masse ist gleichmäßig verteilt, nur die Rundung der Unterseite richtet es auf.',
      'Sein Schwerpunkt sinkt beim Kippen, und die Unterlage drückt die Figur dann hoch.',
    ],
    explanation:
      'Die Masse sitzt im Kugelsegment am Boden, der Schwerpunkt liegt tief. Beim Kippen auf der runden Unterseite wandert der Schwerpunkt nach oben und seitlich über die Auflagestelle hinaus. Das Drehmoment der Gewichtskraft dreht die Figur dann zurück in die aufrechte Lage, in der der Schwerpunkt am tiefsten ist.',
    fachwissen: FW_SCHWERPUNKT.stabil,
  }),
  mc({
    key: 'sp-rakete-leerer-raum',
    q: 'Eine Rakete beschleunigt im leeren Weltraum, wo es keine Luft zum Abstützen gibt. Wie ist das mit dem Schwerpunktsatz vereinbar?',
    correct: 'Rakete und Gas bilden ein System mit ruhendem Schwerpunkt, sie fliegen in Gegenrichtung auseinander.',
    wrong: [
      'Im Vakuum gilt der Schwerpunktsatz nicht, daher kann die Rakete von selbst beschleunigen.',
      'Der Schwerpunkt der Rakete allein bewegt sich nach vorn, eine äußere Kraft ist dafür nicht nötig.',
      'Das Gas stützt sich am umgebenden Raum ab und schiebt die Rakete dadurch nach vorn.',
    ],
    explanation:
      'Die Antriebskräfte zwischen Rakete und Gas sind innere Kräfte des Systems aus Rakete und ausgestoßenem Gas. Der gemeinsame Schwerpunkt bewegt sich daher nicht, während Rakete und Gas auseinanderfliegen. Die Rakete benötigt kein Medium zum Abstützen, sie tauscht Impuls mit dem Gas aus.',
    fachwissen: FW_SCHWERPUNKT.rakete,
  }),
  multi({
    key: 'sp-aussagen-schwerpunktsatz',
    q: 'Welche Aussagen zum Schwerpunkt und zum Schwerpunktsatz treffen zu?',
    correct: [
      'Innere Kräfte eines Systems können die Bewegung seines Schwerpunkts nicht ändern.',
      'Der Schwerpunkt eines Körpers kann außerhalb des Körpers liegen, etwa bei einem Ring.',
      'Der Gesamtimpuls eines Systems ist das Produkt aus Gesamtmasse und Schwerpunktgeschwindigkeit.',
    ],
    wrong: [
      'Der Schwerpunkt liegt stets in der geometrischen Mitte des Körpers.',
      'Bei einer Explosion in der Luft ändert sich die Bahn des Schwerpunkts, weil die Sprengkraft groß ist.',
      'Der Schwerpunkt zweier Körper liegt stets genau in der Mitte zwischen ihnen.',
    ],
    explanation:
      'Nur äußere Kräfte ändern die Bewegung des Schwerpunkts, und p = M·v_S. Bei ungleich verteilter Masse liegt der Schwerpunkt nicht in der geometrischen Mitte, bei zwei Körpern liegt er näher am schwereren. Wie groß die inneren Kräfte sind, spielt keine Rolle.',
    fachwissen: FW_SCHWERPUNKT.aussagen,
  }),
  pairs({
    key: 'sp-vorgang-schwerpunkt',
    q: 'Ordne jedem Vorgang die richtige Aussage über den Schwerpunkt zu.',
    pairs: [
      [
        'Zwei Eisläufer auf glattem Eis stoßen sich voneinander ab.',
        'Der gemeinsame Schwerpunkt bleibt in Ruhe, sie entfernen sich voneinander.',
      ],
      [
        'Zwei zunächst ruhende Magnetwagen auf glatter Bahn ziehen sich an.',
        'Der gemeinsame Schwerpunkt bleibt in Ruhe, sie treffen sich dort.',
      ],
      [
        'Ein Mensch geht in einem ruhenden Boot von hinten nach vorn.',
        'Das Boot verschiebt sich, der gemeinsame Schwerpunkt bleibt am Ort.',
      ],
      [
        'Ein Feuerwerkskörper zerplatzt in der Luft.',
        'Der Schwerpunkt aller Teile fliegt auf der ursprünglichen Parabel weiter.',
      ],
    ],
    extra: 'Der Schwerpunkt wandert zum schwereren Körper.',
    explanation:
      'In den ersten drei Fällen wirken nur innere Kräfte und keine äußeren in Bewegungsrichtung: Der Schwerpunkt ruht, und die Teile bewegen sich gegeneinander. Beim Feuerwerkskörper wirkt als äußere Kraft nur die Gewichtskraft, der Schwerpunkt folgt weiter der Parabel. Ein Wandern des Schwerpunkts zum schwereren Körper gäbe es nur bei äußeren Kräften.',
    fachwissen: FW_SCHWERPUNKT.vorgang,
  }),
  cause({
    key: 'sp-aenderung-wirkung',
    q: 'Ein ruhendes System stößt einen Teil ab. Eine Größe ändert sich, die übrigen bleiben gleich. Ordne jeder Änderung die Wirkung zu.',
    pairs: [
      [
        'Die Masse des abgestoßenen Teils verdoppelt sich (gleiche Geschwindigkeit des Teils).',
        'Der Rest bekommt die doppelte Rückstoßgeschwindigkeit.',
      ],
      [
        'Die Masse des zurückbleibenden Rests verdoppelt sich (gleicher abgestoßener Impuls).',
        'Die Rückstoßgeschwindigkeit des Rests halbiert sich.',
      ],
      [
        'Der Mensch im ruhenden Kanu geht nur die halbe Strecke relativ zum Kanu.',
        'Das Kanu verschiebt sich nur halb so weit.',
      ],
      [
        'Der abgestoßene Teil ist so schwer wie der Rest.',
        'Beide Teile bewegen sich mit gleich großer Geschwindigkeit in entgegengesetzte Richtungen.',
      ],
    ],
    extra: 'Der Schwerpunkt bewegt sich mit dem Teil.',
    leftTitle: 'Änderung',
    rightTitle: 'Wirkung',
    explanation:
      'Aus m₁·v₁ = m₂·v₂ folgt v₂ = m₁·v₁/m₂: doppeltes m₁ gibt doppeltes v₂, doppeltes m₂ gibt halbes v₂. Beim Kanu ist die Verschiebung proportional zur Gehstrecke. Bei gleichen Massen sind die Beträge gleich, aber die Richtungen entgegengesetzt. Der Schwerpunkt ruht, er bewegt sich weder mit dem Teil noch mit dem Rest.',
    fachwissen: FW_SCHWERPUNKT.proportional,
  }),
  sort({
    key: 'sp-aufhaengen-schritte',
    q: 'Man bestimmt den Schwerpunkt einer flachen, unregelmäßig geformten Pappfigur durch Aufhängen. Ordne die Arbeitsschritte in sinnvoller Reihenfolge.',
    labels: [
      'Die Figur an einem Punkt nahe dem Rand frei drehbar aufhängen.',
      'Ein Lot am Aufhängepunkt befestigen und warten, bis es ruhig hängt.',
      'Die Lotlinie auf der Figur nachzeichnen.',
      'Die Figur an einem anderen Randpunkt aufhängen und die zweite Lotlinie zeichnen; ihr Schnittpunkt mit der ersten ist der Schwerpunkt.',
    ],
    explanation:
      'Im Gleichgewicht liegt der Schwerpunkt senkrecht unter dem Aufhängepunkt, also auf der Lotlinie. Man hängt die Figur auf, lässt das Lot zur Ruhe kommen, zeichnet die Linie nach und wiederholt dies an einem zweiten Punkt. Der Schnittpunkt beider Linien ist der Schwerpunkt, eine dritte Linie dient zur Kontrolle.',
    fachwissen: FW_SCHWERPUNKT.schritte,
  }),
)

// ─── 6) ph-j11lk-lb1-arbeit-energie: Arbeit-Energie-Satz ─────────────────────

const FW_AE = {
  flaeche: fw(
    'Wirkt längs des Weges eine Kraft F(s), so ist die Arbeit W = ∫F ds die Fläche unter dem Graphen im F-s-Diagramm. Bei konstanter Kraft ist die Fläche ein Rechteck mit W = F·s, bei linear veränderlicher Kraft setzt man sie aus Rechteck, Dreieck oder Trapez zusammen.',
  ),
  satz: fw(
    'Der Arbeit-Energie-Satz besagt: Die Arbeit der resultierenden Kraft ist gleich der Änderung der kinetischen Energie, W = ΔE_kin = ½·m·v₂² − ½·m·v₁². Er gilt auch, wenn sich die Kraft längs des Weges ändert.',
  ),
  feder: fw(
    'Beim Spannen einer Feder wächst die Kraft linear, F = D·s. Die Arbeit zwischen den Dehnungen s₁ und s₂ ist die Fläche unter der Kennlinie, W = ½·D·(s₂² − s₁²).',
  ),
  winkel: fw(
    'Schließt die Kraft mit dem Weg den Winkel φ ein, verrichtet nur die Komponente in Wegrichtung Arbeit: W = F·s·cos φ. Eine Kraft senkrecht zum Weg (φ = 90°) verrichtet keine Arbeit.',
  ),
  hub: fw(
    'Beim Anheben einer Last kann sich die Zugkraft längs des Weges ändern, etwa wenn ein Teil der Last schon oben ist. Dann bestimmt man die Arbeit als Fläche unter dem F-s-Graphen oder über den Schwerpunkt: W = m·g·Δh_S.',
  ),
  steigung: fw(
    'Die Arbeit einer Kraft längs eines kleinen Wegstücks Δs ist ΔW = F·Δs. Die Steigung eines Graphen ist der Quotient aus der Änderung der Größe auf der y-Achse und der Änderung der Größe auf der x-Achse.',
  ),
  weg: fw(
    'Die Arbeit einer Kraft längs eines Weges ist die Summe der Beiträge F·cos φ·Δs aller Wegstücke. Ob das Ergebnis vom gewählten Weg abhängt, hängt von der Art der Kraft ab.',
  ),
  satellit: fw(
    'Die Arbeit einer Kraft längs eines Wegelements ist F·cos φ·ds, wobei φ der Winkel zwischen Kraft und Bewegungsrichtung ist. Die Gravitationskraft der Erde zeigt stets zum Erdmittelpunkt.',
  ),
  halte: fw(
    'Die mechanische Arbeit einer Kraft ergibt sich aus der Kraft und dem Weg, längs dem sie wirkt. Für eine konstante Kraft gilt W = F·s·cos φ.',
  ),
  kraftmesser: fw(
    'Ein Kraftmesser enthält eine Feder und zeigt die Kraft in Newton an; man liest den Zeiger senkrecht von vorn ab. Zwischen zwei beschrifteten Marken liegen mehrere gleich große Abschnitte.',
  ),
  eindringen: fw(
    'Wenn ein bewegter Körper in ein Material eindringt und dort von einer ortsabhängigen Kraft abgebremst wird, gibt er seine kinetische Energie als Arbeit ab. Die Arbeit ist die Fläche unter dem F-s-Graphen des Bremsvorgangs.',
  ),
  aussagen: fw(
    'Der Arbeit-Energie-Satz verknüpft Kräfte, Wege und Geschwindigkeiten, ohne die Zeit zu benötigen. Beim Prüfen von Aussagen helfen die Einheiten, Grenzfälle wie φ = 0° und φ = 90° sowie Zahlenbeispiele.',
  ),
  diagramm: fw(
    'Jede Fläche und jede Steigung in einem Diagramm hat eine physikalische Bedeutung. Beim Zuordnen hilft die Einheit: Eine Fläche hat das Produkt der Einheiten beider Achsen, eine Steigung deren Quotienten.',
  ),
  aenderung: fw(
    'Für die Arbeit gilt W = F·s·cos φ, für die Federarbeit W = ½·D·s² und für die kinetische Energie E_kin = ½·m·v². Die Arbeit zwischen zwei Geschwindigkeiten ist die Differenz der kinetischen Energien.',
  ),
  ranking: fw(
    'Für jeden Fall bestimmt man die Fläche unter dem F-s-Graphen: Rechteck F·s, Dreieck ½·F·s, bei Federn ½·D·s². Verglichen werden die Arbeiten in Joule.',
  ),
} as const

const arbeitEnergie: Topic['generate'] = mixedVariants(
  draw({
    key: 'ae-rollwagen-fs-zeichnen',
    q: 'Ein Rollwagen wird 5 m weit geschoben. Die Schiebekraft beträgt auf den ersten 3 m konstant 4 N und nimmt auf den restlichen 2 m gleichmäßig auf null ab. Zeichne den Kraftverlauf als zwei Strecken in das F-s-Diagramm (x-Achse: Weg s in m, y-Achse: Kraft F in N).',
    xMax: 6,
    yMax: 6,
    segments: [
      [[0, 4], [3, 4]],
      [[3, 4], [5, 0]],
    ],
    solution: 'Strecken von (0|4) nach (3|4) und von (3|4) nach (5|0)',
    explanation:
      'Auf den ersten 3 m ist F = 4 N konstant, der Graph ist waagerecht bis (3|4). Danach fällt die Kraft auf den restlichen 2 m geradlinig auf null und erreicht bei s = 5 m den Wert 0. Die Fläche unter dem Graphen, ein Rechteck (4 N · 3 m = 12 J) plus ein Dreieck (½ · 4 N · 2 m = 4 J), ergibt die verrichtete Arbeit von 16 J.',
    fachwissen: FW_AE.flaeche,
  }),
  val({
    key: 'ae-nagel-hammerkopf',
    q: 'Ein Nagel wird in ein Brett getrieben. Die Kraft des Holzes auf den Nagel wächst beim Eindringen linear von 200 N auf 1 000 N bei der Eindringtiefe 4,0 cm. Der Hammerkopf (0,80 kg) gibt beim Schlag seine gesamte kinetische Energie ab. Mit welcher Mindestgeschwindigkeit muss er auftreffen, um den Nagel ganz einzutreiben? Gib das Ergebnis in m/s an.',
    value: 7.75,
    unit: 'm/s',
    eps: 0.05,
    explanation:
      'Die Arbeit ist die Fläche des Trapezes unter dem F-s-Graphen: W = ½ · (200 N + 1 000 N) · 0,040 m = 24 J. Diese Energie muss der Hammerkopf mitbringen: ½ · 0,80 kg · v² = 24 J, also v = √(60 m²/s²) ≈ 7,75 m/s.',
    fachwissen: FW_AE.eindringen,
  }),
  val({
    key: 'ae-feder-zwischen-dehnungen',
    q: 'Eine Feder (D = 120 N/m) ist bereits um 10 cm gedehnt und wird anschließend bis zu einer Dehnung von 30 cm weiter gezogen. Welche Arbeit wird dabei verrichtet? Gib das Ergebnis in J an.',
    value: 4.8,
    unit: 'J',
    eps: 0.05,
    explanation:
      'Die Arbeit ist die Fläche zwischen s₁ = 0,10 m und s₂ = 0,30 m unter der Kennlinie F = D·s: W = ½ · 120 N/m · ((0,30 m)² − (0,10 m)²) = 60 N/m · 0,080 m² = 4,8 J. Hätte man vom entspannten Zustand an gezogen, wären es 5,4 J.',
    fachwissen: FW_AE.feder,
  }),
  val({
    key: 'ae-kette-im-schacht',
    q: 'Eine 20 m lange Kette hängt senkrecht in einem Schacht und hat die Masse 4,0 kg je Meter. Sie wird vollständig bis zur Oberkante hochgezogen. Wie viel Arbeit ist insgesamt nötig? Rechne mit g = 9,81 m/s² und gib das Ergebnis in kJ an.',
    value: 7.85,
    unit: 'kJ',
    eps: 0.02,
    explanation:
      'Zu Beginn trägt die Zugkraft die ganze Kette: F = 80 kg · 9,81 m/s² = 784,8 N. Sie sinkt linear auf null, weil immer weniger Kette hängt. Die Fläche des Dreiecks ist W = ½ · 784,8 N · 20 m = 7 848 J ≈ 7,85 kJ. Kontrolle über den Schwerpunkt: Er steigt um 10 m, also W = 80 kg · 9,81 m/s² · 10 m = 7 848 J.',
    fachwissen: FW_AE.hub,
  }),
  val({
    key: 'ae-rasenmaeher-schiebekraft',
    q: 'Ein Rasenmäher wird auf einer 25 m langen, ebenen Bahn mit der konstanten Kraft 80 N geschoben. Die Kraft zeigt schräg nach unten und schließt mit der Waagerechten den Winkel 40° ein. Wie viel Arbeit verrichtet diese Kraft? Gib das Ergebnis in kJ an.',
    value: 1.53,
    unit: 'kJ',
    eps: 0.02,
    explanation:
      'Nur die waagerechte Komponente F·cos 40° ≈ 61,3 N wirkt in Wegrichtung. Damit ist W = 80 N · 25 m · cos 40° ≈ 2 000 J · 0,766 ≈ 1 532 J, also etwa 1,53 kJ. Die senkrechte Komponente drückt den Rasenmäher nur auf den Boden und verrichtet keine Arbeit.',
    fachwissen: FW_AE.winkel,
  }),
  kraftmesser({
    key: 'ae-expander-kraftmesser-lesen',
    mode: 'read',
    q: 'Ein Expander (Gummiseil) wird mit einem Kraftmesser um 0,40 m gedehnt und in dieser Stellung festgehalten. Lies die Kraft ab, mit der das Seil bei dieser Dehnung zieht.',
    max: 100,
    majorStep: 20,
    minorStep: 5,
    value: 65,
    explanation:
      'Der Zeiger steht bei 65 N. Nimmt man die Kraft wie bei einer Feder linear mit der Dehnung zu, ist die Spannarbeit die Dreiecksfläche ½ · 65 N · 0,40 m = 13 J. Der Quotient 65 N / 0,40 m ≈ 162 N/m entspricht der Federkonstanten des Seils.',
    fachwissen: FW_AE.kraftmesser,
  }),
  mc({
    key: 'ae-steigung-ekin-weg',
    q: 'Auf einen Körper wirkt in Wegrichtung eine Kraft, die mit zunehmendem Weg kleiner wird. Man trägt seine kinetische Energie über dem Weg auf. Wie sieht der Graph aus, und was bedeutet seine Steigung?',
    correct: 'Er steigt flacher werdend an; die Steigung an jeder Stelle ist die dort wirkende Kraft.',
    wrong: [
      'Er steigt immer steiler an, weil die Geschwindigkeit des Körpers ständig weiter zunimmt.',
      'Er verläuft waagerecht, weil die kinetische Energie des Körpers über dem Weg erhalten bleibt.',
      'Er steigt gerade an, und die Steigung des Graphen entspricht der Masse des Körpers.',
    ],
    explanation:
      'Die Arbeit der Kraft je Wegstück ist ΔE_kin = F·Δs. Die Steigung ΔE_kin/Δs ist damit die momentane Kraft. Nimmt die Kraft ab, wird die Kurve flacher; die Energie wächst weiter, solange die Kraft in Wegrichtung wirkt. Ein steiler werdender Graph gehörte zu einer zunehmenden Kraft.',
    fachwissen: FW_AE.steigung,
  }),
  mc({
    key: 'ae-gewichtskraft-treppe-rampe',
    q: 'Eine Kiste wird mit konstanter Geschwindigkeit um 3,0 m angehoben: einmal über eine steile Treppe, einmal über eine lange, reibungsfreie Rampe. Was gilt für die Arbeit der Gewichtskraft auf der Kiste?',
    correct: 'Sie ist bei beiden Wegen gleich groß, weil sie nur vom Höhenunterschied abhängt.',
    wrong: [
      'Sie ist auf der langen Rampe größer, weil die Kiste dort einen längeren Weg zurücklegt.',
      'Sie ist auf der Treppe größer, weil die Gewichtskraft dort stärker gegen die Bewegung wirkt.',
      'Sie ist null, weil die Kiste sich mit konstanter Geschwindigkeit bewegt und nicht beschleunigt.',
    ],
    explanation:
      'Die Gewichtskraft ist konservativ: Ihre Arbeit ist −m·g·h, abhängig nur vom Höhenunterschied, nicht vom Weg. Auf der Rampe wirkt die Gewichtskraft zwar nur mit einer kleineren Komponente längs des Weges, aber auf einem proportional längeren Weg. Bei konstanter Geschwindigkeit ist die Arbeit der resultierenden Kraft null, die der Gewichtskraft allein aber nicht.',
    fachwissen: FW_AE.weg,
  }),
  mc({
    key: 'ae-satellit-ellipse',
    q: 'Ein Satellit bewegt sich auf einer Ellipsenbahn um die Erde. Welche Aussage über die Arbeit der Gravitationskraft auf dem Weg vom erdnächsten zum erdfernsten Bahnpunkt ist richtig?',
    correct: 'Sie ist negativ, denn die Kraft bremst ihn; über einen ganzen Umlauf ist die Arbeit null.',
    wrong: [
      'Sie ist null, denn die Gravitationskraft steht auf der ganzen Bahn senkrecht zur Bewegung.',
      'Sie ist positiv, denn die Gravitationskraft zieht den Satelliten ständig zur Erde hin.',
      'Sie ist negativ, und über einen ganzen Umlauf summiert sie sich zu einem negativen Wert.',
    ],
    explanation:
      'Auf dem Weg nach außen hat die Gravitationskraft eine Komponente entgegen der Bewegung (cos φ < 0), ihre Arbeit ist negativ, und nach dem Arbeit-Energie-Satz sinkt die kinetische Energie. Auf dem Rückweg ist die Arbeit gleich groß und positiv. Nur auf einer Kreisbahn steht die Kraft immer senkrecht zur Bewegung. Ein ganzer Umlauf führt zum Ausgangspunkt zurück, die Gesamtarbeit ist null.',
    fachwissen: FW_AE.satellit,
  }),
  multi({
    key: 'ae-aussagen-arbeit-energie',
    q: 'Welche Aussagen zu Arbeit und kinetischer Energie treffen zu?',
    correct: [
      'Die Arbeit der resultierenden Kraft ist gleich der Änderung der kinetischen Energie.',
      'Eine Kraft senkrecht zur Bewegungsrichtung verrichtet keine Arbeit.',
      'Die Fläche unter dem F-s-Graphen entspricht der verrichteten Arbeit, auch bei veränderlicher Kraft.',
    ],
    wrong: [
      'Bei einer Kraft, die schräg zum Weg wirkt, ist die Arbeit immer F·s.',
      'Die Arbeit einer Reibungskraft, die der Bewegung entgegenwirkt, ist positiv.',
      'Wird ein Körper mit gleicher Kraft über den doppelten Weg beschleunigt, bleibt seine kinetische Energie gleich.',
    ],
    explanation:
      'Aus W_ges = ΔE_kin und W = ∫F ds folgt, dass die Fläche unter dem Graphen die Arbeit ist. Kräfte senkrecht zum Weg tragen wegen cos 90° = 0 nichts bei. Bei schräger Kraft zählt nur die Komponente in Wegrichtung, und Reibung entgegen der Bewegung verrichtet negative Arbeit. Über den doppelten Weg wächst die kinetische Energie auf das Doppelte.',
    fachwissen: FW_AE.aussagen,
  }),
  pairs({
    key: 'ae-diagramm-bedeutung',
    q: 'Ordne jedem Merkmal eines Diagramms seine physikalische Bedeutung zu.',
    pairs: [
      ['Rechteck unter dem F-s-Graphen', 'Arbeit einer konstanten Kraft, W = F·s'],
      ['Dreieck unter der Kennlinie einer Feder', 'Spannarbeit, W = ½·D·s²'],
      ['Steigung des E_kin-s-Graphen', 'Resultierende Kraft in Wegrichtung'],
      ['Fläche unter einem gekrümmten F-s-Graphen', 'Arbeit als Integral, W = ∫F ds'],
    ],
    extra: 'Kraftstoß F·Δt',
    explanation:
      'Im F-s-Diagramm ist jede Fläche eine Arbeit: ein Rechteck gehört zu konstanter Kraft, ein Dreieck zur Feder, ein gekrümmter Graph zum Integral ∫F ds (Näherung durch viele schmale Streifen). Die Steigung von E_kin über dem Weg ist die Kraft. Der Kraftstoß F·Δt gehört dagegen in ein F-t-Diagramm.',
    fachwissen: FW_AE.diagramm,
  }),
  cause({
    key: 'ae-aenderung-wirkung',
    q: 'Eine Größe ändert sich, die übrigen bleiben gleich. Ordne jeder Änderung die Wirkung auf die Arbeit bzw. die Energie zu.',
    pairs: [
      [
        'Eine Feder wird bei gleicher Federkonstante dreimal so weit gedehnt (ab der Ruhelage).',
        'Die Spannarbeit wird neunmal so groß.',
      ],
      [
        'Die Kraft schließt mit dem Weg statt 0° den Winkel 60° ein (gleiche Kraft, gleicher Weg).',
        'Die Arbeit halbiert sich.',
      ],
      [
        'Ein Körper wird aus der Ruhe mit gleicher Kraft über den doppelten Weg beschleunigt.',
        'Die kinetische Energie verdoppelt sich.',
      ],
      [
        'Ein Körper wird von v auf 2v statt von 0 auf v beschleunigt.',
        'Die dafür nötige Arbeit wird dreimal so groß.',
      ],
    ],
    extra: 'Die Arbeit bleibt gleich.',
    leftTitle: 'Änderung',
    rightTitle: 'Wirkung',
    explanation:
      'Die Federarbeit ½·D·s² wächst quadratisch mit s: 3² = 9. Wegen cos 60° = 0,5 halbiert sich W = F·s·cos φ. Aus W = F·s folgt bei doppeltem Weg doppelte Energie. Für die Beschleunigung von v auf 2v ist ΔE_kin = ½·m·(4v² − v²) = 3·(½·m·v²) und damit das Dreifache der Arbeit von 0 auf v. Bei keiner Änderung bleibt die Arbeit gleich.',
    fachwissen: FW_AE.aenderung,
  }),
  sort({
    key: 'ae-ranking-arbeit',
    q: 'Ordne die vier Vorgänge nach der dabei verrichteten Arbeit, beginnend mit der kleinsten.',
    labels: [
      'Feder (D = 100 N/m) wird aus der Ruhelage um 0,50 m gedehnt',
      'Konstante Kraft 10 N über 2,0 m',
      'Konstante Kraft 6,0 N über 4,0 m',
      'Kraft steigt gleichmäßig von 0 auf 30 N über 2,0 m',
    ],
    explanation:
      'Feder: ½ · 100 N/m · (0,50 m)² = 12,5 J. Konstante Kraft 10 N: 10 N · 2,0 m = 20 J. Konstante Kraft 6,0 N: 6,0 N · 4,0 m = 24 J. Linear ansteigende Kraft: ½ · 30 N · 2,0 m = 30 J (Dreiecksfläche). Die größte Kraft führt nicht zur größten Arbeit, es kommt auf die Fläche an.',
    fachwissen: FW_AE.ranking,
  }),
)

// ─── 7) ph-j11lk-lb1-dreh-erhaltung: Drehimpulserhaltung ─────────────────────

const FW_DE = {
  satz: fw(
    'Ist die Summe der äußeren Drehmomente null, bleibt der Gesamtdrehimpuls eines Systems konstant: ΣL vorher = ΣL nachher. Für einen Körper, dessen Trägheitsmoment sich ändert, bedeutet das J₁·ω₁ = J₂·ω₂.',
  ),
  energie: fw(
    'Die Rotationsenergie eines starren Körpers ist E = ½·J·ω², bei erhaltenem Drehimpuls auch E = L²/(2·J). Die Gesamtenergie eines abgeschlossenen Systems bleibt bei allen Vorgängen konstant.',
  ),
  kopplung: fw(
    'Werden zwei Drehkörper um dieselbe Achse gekoppelt, bleibt der Gesamtdrehimpuls erhalten: J₁·ω₁ + J₂·ω₂ = (J₁ + J₂)·ω. Dabei geht Rotationsenergie in innere Energie über, ähnlich wie beim vollkommen unelastischen Stoß.',
  ),
  kepler: fw(
    'Auf einen Planeten wirkt nur die Gravitationskraft der Sonne, die zum Zentrum zeigt und bezüglich der Sonne kein Drehmoment erzeugt. Deshalb ist L = m·r·v_⊥ konstant, und an den Punkten größter und kleinster Entfernung (v senkrecht zum Radius) gilt r₁·v₁ = r₂·v₂.',
  ),
  komponenten: fw(
    'Der Drehimpuls ist ein Vektor, der Erhaltungssatz gilt für jede Komponente einzeln. Nimmt ein Lager nur Drehmomente um waagerechte Achsen auf, bleibt die Komponente des Drehimpulses entlang der senkrechten Drehachse erhalten.',
  ),
  austausch: fw(
    'Der Gesamtdrehimpuls eines Systems ohne äußeres Drehmoment ist konstant. Drehimpulse sind Vektoren; entgegengesetzt gerichtete Drehimpulse gleichen Betrags heben sich in der Summe auf.',
  ),
  stern: fw(
    'Für eine gleichmäßig rotierende Kugel der Masse m und des Radius R gilt J = 2/5·m·R². Schrumpft der Radius bei konstanter Masse, ändert sich J mit dem Quadrat des Radius, und die Periodendauer ist T = 2π/ω.',
  ),
  turmspringer: fw(
    'Ein Drehmoment erfordert eine Kraft mit Hebelarm bezüglich des gewählten Bezugspunkts. Für einen frei fliegenden Körper wählt man als Bezugspunkt meist den Schwerpunkt; es gilt L = J·ω.',
  ),
  hanteln: fw(
    'Bei konstantem Drehimpuls L = J·ω hängen Trägheitsmoment und Winkelgeschwindigkeit über L zusammen. Für Massenpunkte gilt J = Σ m·r², und der Mensch mit seinem Stuhl hat zusätzlich ein festes Trägheitsmoment.',
  ),
  bedingung: fw(
    'Das Drehmoment einer Kraft bezüglich eines Punktes ist M = F·(senkrechter Abstand der Wirkungslinie vom Punkt). Es bestimmt, wie sich der Drehimpuls bezüglich dieses Punktes zeitlich ändert, M = dL/dt.',
  ),
  erhaltungsSatz: fw(
    'Beim Impuls bestimmt die resultierende äußere Kraft die zeitliche Änderung, F = dp/dt. Beim Drehimpuls übernimmt eine andere Größe diese Rolle; sie hängt nicht nur vom Betrag einer Kraft ab, sondern auch von deren Wirkungslinie.',
  ),
  aussagen: fw(
    'Die Drehimpulserhaltung ist ein Erhaltungssatz für den Vektor L. Ob ein Erhaltungssatz anwendbar ist, prüft man an den Bedingungen, unter denen er hergeleitet wurde.',
  ),
  vorgang: fw(
    'In vielen Alltagsvorgängen ändert sich das Trägheitsmoment, während der Drehimpuls erhalten bleibt. Betrachtet man das System aus beiden Teilen, so verteilt sich der Drehimpuls neu.',
  ),
  aenderung: fw(
    'Der Drehimpuls ist L = J·ω, und für eine gleichmäßig rotierende Kugel gilt J = 2/5·m·R². Die Rotationsenergie lässt sich auch als E = L²/(2·J) schreiben.',
  ),
} as const

const drehErhaltung: Topic['generate'] = mixedVariants(
  val({
    key: 'de-pirouette-drehzahl',
    q: 'Eine Eiskunstläuferin dreht sich mit ausgestreckten Armen mit 1,5 Umdrehungen pro Sekunde; ihr Trägheitsmoment beträgt dabei 3,6 kg·m². Sie zieht die Arme an, ihr Trägheitsmoment sinkt auf 1,2 kg·m². Reibung wird vernachlässigt. Mit welcher Drehzahl dreht sie sich danach? Gib das Ergebnis in Umdrehungen pro Sekunde an.',
    value: 4.5,
    unit: 'Umdrehungen/s',
    eps: 0.05,
    explanation:
      'Der Drehimpuls bleibt erhalten, J₁·ω₁ = J₂·ω₂, und ω ist proportional zur Drehzahl n. Also n₂ = n₁ · J₁/J₂ = 1,5 Umdrehungen/s · 3,6/1,2 = 4,5 Umdrehungen/s. Ein Drittel des Trägheitsmoments bedeutet dreimal so schnelle Drehung.',
    fachwissen: FW_DE.satz,
  }),
  mc({
    key: 'de-pirouette-energiequelle',
    q: 'Zieht eine Eiskunstläuferin bei der Pirouette die Arme an, so wächst ihre Rotationsenergie, obwohl kein äußeres Drehmoment wirkt. Woher stammt die zusätzliche Energie?',
    correct: 'Aus der Arbeit der Muskeln, die die Arme zum Körper hin ziehen.',
    wrong: [
      'Aus dem Drehimpuls, der beim Anziehen der Arme teilweise in Energie umgewandelt wird.',
      'Aus der Eisfläche, die die Läuferin beim Anziehen der Arme zusätzlich antreibt.',
      'Sie entsteht von selbst, weil die Drehimpulserhaltung die Energieerhaltung außer Kraft setzt.',
    ],
    explanation:
      'Die Muskeln üben auf die Arme die nach innen gerichtete Radialkraft aus, die sie auf der Kreisbahn hält. Beim Heranziehen verschieben sich die Arme in Richtung dieser Kraft, die Muskeln verrichten also positive Arbeit, und diese Arbeit erhöht die Rotationsenergie (E = L²/(2·J) wächst bei sinkendem J). Der Drehimpuls selbst ändert sich dabei nicht, und die Energieerhaltung bleibt gültig.',
    fachwissen: FW_DE.energie,
  }),
  val({
    key: 'de-drehstuhl-fahrradrad',
    q: 'Eine Person sitzt auf einem Drehstuhl (Trägheitsmoment von Person und Stuhl zusammen 2,0 kg·m²) und hält ein Fahrradrad mit senkrechter Achse. Das Rad hat den Drehimpuls 6,0 kg·m²/s nach oben, die Person ruht zunächst. Dann dreht sie das Rad um, sodass sein Drehimpuls 6,0 kg·m²/s nach unten zeigt. Mit welcher Winkelgeschwindigkeit dreht sich die Person anschließend? Reibung wird vernachlässigt. Gib das Ergebnis in 1/s an.',
    value: 6,
    unit: '1/s',
    explanation:
      'Der Gesamtdrehimpuls ist vorher 6,0 kg·m²/s (nach oben) und bleibt es. Danach hat das Rad −6,0 kg·m²/s, also muss die Person +12 kg·m²/s tragen: ω = L/J = 12 kg·m²/s / 2,0 kg·m² = 6,0 1/s, im ursprünglichen Drehsinn des Rades. Der Drehimpuls des Rades hat sich um 12 kg·m²/s geändert, und genau diese Änderung erhält die Person.',
    fachwissen: FW_DE.satz,
  }),
  click({
    key: 'de-drehstuhl-gekippt-click',
    q: 'Eine Person auf einem Drehstuhl hält ein Rad mit dem Drehimpuls (0|5) kg·m²/s (Seitenansicht: x waagerecht, y senkrecht); die Person ruht. Dann kippt sie das Rad so, dass sein Drehimpuls (4|3) kg·m²/s beträgt. Das Lager nimmt waagerechte Drehmomente auf, nur um die senkrechte Achse dreht sich die Person frei. Der Pfeil des Drehimpulses von Person und Stuhl beginnt im Ursprung. Tippe auf seine Spitze.',
    x: 0,
    y: 2,
    xRange: [-2, 5],
    yRange: [-1, 6],
    instruction: 'Tippe auf die Spitze des Pfeils im Gitter (eine Einheit = 1 kg·m²/s):',
    explanation:
      'Nur die senkrechte (y-)Komponente des Drehimpulses ist erhalten, weil nur um die senkrechte Achse kein äußeres Drehmoment wirkt. Vorher gilt 5 = 0 + 0, nachher 5 = 3 + L_y, also L_y = 2 kg·m²/s. Die x-Komponente von Person und Stuhl ist null, das Lager gleicht die x-Komponente 4 des Rades aus. Der Pfeil der Person zeigt nach (0|2).',
    fachwissen: FW_DE.komponenten,
  }),
  val({
    key: 'de-komet-aphel',
    q: 'Ein Komet bewegt sich auf einer Ellipse um die Sonne. Im Perihel (kleinster Abstand 0,50 AE) hat er die Geschwindigkeit 56 km/s. Im Aphel (größter Abstand 4,0 AE) steht seine Geschwindigkeit ebenfalls senkrecht zur Verbindungslinie zur Sonne. Wie schnell ist er dort? Gib das Ergebnis in km/s an.',
    value: 7,
    unit: 'km/s',
    eps: 0.05,
    explanation:
      'Der Drehimpuls bezüglich der Sonne ist konstant. In beiden Punkten steht v senkrecht zum Radius, also gilt m·r_P·v_P = m·r_A·v_A. Damit ist v_A = v_P · r_P/r_A = 56 km/s · 0,50 AE / 4,0 AE = 7,0 km/s. Im Aphel ist der Komet also achtmal langsamer als im Perihel.',
    fachwissen: FW_DE.kepler,
  }),
  mc({
    key: 'de-kepler-zentralkraft',
    q: 'Welche Eigenschaft der Gravitationskraft der Sonne bewirkt, dass der Drehimpuls eines Planeten bezüglich der Sonne konstant bleibt?',
    correct: 'Sie zeigt stets zur Sonne und erzeugt deshalb bezüglich der Sonne kein Drehmoment.',
    wrong: [
      'Sie ist auf der ganzen Bahn gleich groß und ändert die Geschwindigkeit deshalb nicht.',
      'Sie nimmt mit dem Abstand zu und gleicht dadurch die Bahngeschwindigkeit aus.',
      'Sie wirkt nur im Perihel, wo der Planet am schnellsten ist, und sonst nicht.',
    ],
    explanation:
      'Das Drehmoment einer Kraft bezüglich eines Punktes ist M = r × F, und bei einer Zentralkraft sind r und F parallel, also ist M = 0. Aus M = dL/dt = 0 folgt konstantes L. Die Kraft ist weder konstant noch nur im Perihel wirksam, die Richtung zum Zentrum ist entscheidend.',
    fachwissen: FW_DE.bedingung,
  }),
  val({
    key: 'de-stern-schrumpft',
    q: 'Ein kugelförmiger Stern rotiert gleichmäßig mit der Periodendauer 30 Tage. Er schrumpft bei gleichbleibender Masse auf ein Zehntel seines Radius. Äußere Drehmomente und Masseverlust werden vernachlässigt. Wie lang ist die Periodendauer danach? Gib das Ergebnis in Stunden an.',
    value: 7.2,
    unit: 'h',
    eps: 0.05,
    explanation:
      'Für die Kugel gilt J = 2/5·m·R². Bei R/10 sinkt J auf ein Hundertstel, und wegen J·ω = konstant steigt ω auf das Hundertfache. Die Periodendauer T = 2π/ω sinkt damit auf ein Hundertstel: 30 d / 100 = 0,30 d = 7,2 h. Dieser Effekt erklärt die rasche Rotation von Neutronensternen.',
    fachwissen: FW_DE.stern,
  }),
  val({
    key: 'de-drehscheibe-kind',
    q: 'Ein Kind (30 kg, als Punktmasse behandelt) steht am Rand (r = 2,0 m) einer Drehscheibe (Trägheitsmoment 250 kg·m²), die sich mit der Winkelgeschwindigkeit 1,2 1/s dreht. Das Kind geht zur Achse (r ≈ 0). Reibung wird vernachlässigt. Wie groß ist die Winkelgeschwindigkeit danach? Gib das Ergebnis in 1/s an.',
    value: 1.78,
    unit: '1/s',
    eps: 0.01,
    explanation:
      'Vorher ist J₁ = 250 kg·m² + 30 kg · (2,0 m)² = 370 kg·m². Nachher ist J₂ ≈ 250 kg·m². Aus J₁·ω₁ = J₂·ω₂ folgt ω₂ = 370/250 · 1,2 1/s ≈ 1,78 1/s. Die Scheibe dreht sich merklich schneller, weil das Trägheitsmoment des Systems sinkt.',
    fachwissen: FW_DE.satz,
  }),
  val({
    key: 'de-schwungrad-kopplung',
    q: 'Ein Schwungrad A (Trägheitsmoment 2,0 kg·m²) dreht sich mit 30 1/s und wird über eine Kupplung auf ein ruhendes Schwungrad B (3,0 kg·m²) auf derselben Achse gekoppelt. Reibungsmomente nach außen werden vernachlässigt. Wie groß ist danach die gemeinsame Winkelgeschwindigkeit? Gib das Ergebnis in 1/s an.',
    value: 12,
    unit: '1/s',
    explanation:
      'Der Drehimpuls bleibt erhalten: 2,0 kg·m² · 30 1/s = (2,0 + 3,0) kg·m² · ω, also ω = 60/5,0 1/s = 12 1/s. Die Rotationsenergie sinkt dabei von 900 J auf 360 J, die Differenz von 540 J wird in der Kupplung zu innerer Energie.',
    fachwissen: FW_DE.kopplung,
  }),
  mc({
    key: 'de-hubschrauber-rotor',
    q: 'Ein Hubschrauber schwebt. Wie reagiert der Rumpf, wenn der Pilot die Drehzahl des Hauptrotors erhöht und kein Heckrotor wirkt (Luftreibung vernachlässigt)?',
    correct: 'Der Rumpf dreht sich gegen den Drehsinn des Rotors, da der Gesamtdrehimpuls erhalten bleibt.',
    wrong: [
      'Der Rumpf dreht sich im Drehsinn des Rotors, weil der Rotor ihn über die Welle mitnimmt.',
      'Der Rumpf bleibt unbeeinflusst, weil der Rotor frei in der Luft dreht und nichts überträgt.',
      'Der Rumpf kippt nach vorn, weil der Rotor seinen Drehimpuls waagerecht überträgt.',
    ],
    explanation:
      'Der Rotor erhält durch das Motormoment zusätzlichen Drehimpuls, den Rumpf und Rotor von innen gegeneinander austauschen. Weil der Gesamtdrehimpuls ohne äußeres Moment konstant bleibt, erhält der Rumpf den entgegengesetzten Drehimpuls. Dagegen helfen ein Heckrotor oder zwei gegenläufige Hauptrotoren.',
    fachwissen: FW_DE.austausch,
  }),
  mc({
    key: 'de-turmspringer-salto',
    q: 'Ein Turmspringer löst sich mit einer leichten Drehung vom Brett und rotiert danach in der Luft viel schneller. Wie gelingt ihm das?',
    correct: 'Er rollt sich zusammen, sein Trägheitsmoment sinkt, und ω steigt bei konstantem Drehimpuls.',
    wrong: [
      'Er stößt sich in der Luft von der Luft ab und erzeugt so zusätzlichen Drehimpuls.',
      'Die Gewichtskraft erzeugt ein Drehmoment um seinen Schwerpunkt und beschleunigt die Drehung.',
      'Er spannt die Muskeln an, dadurch wächst sein Drehimpuls bei gleichem Trägheitsmoment.',
    ],
    explanation:
      'In der Luft wirkt bezüglich des Schwerpunkts kein äußeres Drehmoment, der Drehimpuls bleibt konstant. Durch Zusammenrollen verkleinert der Springer J, und ω = L/J wächst. Vor dem Eintauchen streckt er sich wieder, J steigt, und die Drehung wird langsamer.',
    fachwissen: FW_DE.turmspringer,
  }),
  mc({
    key: 'de-erhaltungsbedingung',
    q: 'Unter welcher Bedingung bleibt der Drehimpuls eines Systems erhalten?',
    correct: 'Wenn die Summe der äußeren Drehmomente null ist, auch wenn äußere Kräfte wirken.',
    wrong: [
      'Nur wenn überhaupt keine äußeren Kräfte auf das System einwirken, auch nicht die Schwerkraft.',
      'Wenn die Rotationsenergie des Systems während des gesamten Vorgangs konstant bleibt.',
      'Wenn die Winkelgeschwindigkeit des Systems während des gesamten Vorgangs konstant bleibt.',
    ],
    explanation:
      'Entscheidend ist M_ext = dL/dt = 0, nicht das Fehlen von Kräften. Zentralkräfte wie die Gravitation der Sonne erzeugen bezüglich des Zentrums kein Drehmoment, obwohl sie wirken. Die Winkelgeschwindigkeit und die Rotationsenergie dürfen sich ändern, solange J·ω konstant bleibt.',
    fachwissen: FW_DE.erhaltungsSatz,
  }),
  multi({
    key: 'de-aussagen-erhaltung',
    q: 'Welche Aussagen zur Drehimpulserhaltung treffen zu?',
    correct: [
      'Zieht eine Läuferin die Arme an, nimmt ihre Winkelgeschwindigkeit zu, ihr Drehimpuls bleibt gleich.',
      'Teile eines Systems können Drehimpuls austauschen, solange der Gesamtdrehimpuls gleich bleibt.',
      'Die Gravitationskraft der Sonne ändert den Drehimpuls eines Planeten bezüglich der Sonne nicht.',
    ],
    wrong: [
      'Bei Drehimpulserhaltung bleibt auch die Rotationsenergie des Systems erhalten.',
      'Ein System kann Drehimpuls gewinnen, wenn sich sein Trägheitsmoment verkleinert.',
      'Der Erhaltungssatz gilt nur für Drehungen um eine feste Achse, nicht für Planetenbahnen.',
    ],
    explanation:
      'Bei konstantem L steigt ω, wenn J sinkt; die Rotationsenergie L²/(2·J) steigt dabei, sie ist also nicht erhalten. Drehimpuls kann innerhalb des Systems ausgetauscht, aber nicht erzeugt werden. Die Gravitationskraft ist eine Zentralkraft und erzeugt bezüglich der Sonne kein Drehmoment; der Satz gilt daher auch für Planetenbahnen.',
    fachwissen: FW_DE.aussagen,
  }),
  pairs({
    key: 'de-vorgang-folge',
    q: 'Ordne jedem Vorgang die Folge zu, die sich aus der Drehimpulserhaltung ergibt.',
    pairs: [
      ['Eine Läuferin zieht bei der Pirouette die Arme an.', 'Das Trägheitsmoment sinkt, die Drehzahl steigt.'],
      ['Ein Planet nähert sich auf seiner Bahn der Sonne.', 'Seine Bahngeschwindigkeit nimmt zu.'],
      ['Ein Rad auf dem Drehstuhl wird umgedreht.', 'Die Person beginnt, sich zu drehen.'],
      ['Zwei Schwungräder werden gekoppelt.', 'Beide drehen anschließend mit gemeinsamer Winkelgeschwindigkeit.'],
    ],
    extra: 'Die Rotationsenergie bleibt immer erhalten.',
    explanation:
      'Aus J·ω = konstant folgt höhere Drehzahl bei kleinerem J. Ein sonnennäherer Planet läuft schneller, weil m·r·v konstant ist. Beim Umdrehen des Rades überträgt sich die Drehimpulsänderung auf die Person, und gekoppelte Räder drehen mit gleichem ω. Die Rotationsenergie bleibt in keinem der Fälle erhalten.',
    fachwissen: FW_DE.vorgang,
  }),
  cause({
    key: 'de-aenderung-wirkung',
    q: 'Der Drehimpuls bleibt erhalten. Eine Größe ändert sich, die übrigen bleiben gleich. Ordne jeder Änderung die Wirkung zu.',
    pairs: [
      ['Das Trägheitsmoment wird auf ein Drittel verkleinert.', 'Die Winkelgeschwindigkeit wird dreimal so groß.'],
      [
        'Der Radius eines gleichmäßig rotierenden Sterns halbiert sich (Masse gleich).',
        'Die Winkelgeschwindigkeit vervierfacht sich.',
      ],
      [
        'Ein Planet hat im Aphel den doppelten Abstand zur Sonne wie im Perihel.',
        'Seine Bahngeschwindigkeit ist im Aphel halb so groß.',
      ],
      ['Das Trägheitsmoment einer Läuferin wird halbiert.', 'Ihre Rotationsenergie verdoppelt sich.'],
    ],
    extra: 'Der Drehimpuls verdoppelt sich.',
    leftTitle: 'Änderung',
    rightTitle: 'Wirkung',
    explanation:
      'Aus J·ω = konstant folgt für ein Drittel J das Dreifache von ω. Beim Stern ist J ∝ R², also bei halbem Radius ein Viertel von J und das Vierfache von ω. Im Aphel gilt r·v = konstant, also halbe Geschwindigkeit bei doppeltem Abstand. Mit E = L²/(2·J) verdoppelt sich die Energie bei halbem J. Der Drehimpuls selbst ändert sich nicht.',
    fachwissen: FW_DE.aenderung,
  }),
  sort({
    key: 'de-ranking-armhaltung-hanteln',
    q: 'Ein Mensch dreht sich auf einem reibungsarmen Drehstuhl und hält in jeder Hand eine Hantel. In vier Armhaltungen hat er denselben Drehimpuls; die Hanteln haben dabei die angegebenen Abstände von der Drehachse. Ordne die Haltungen nach seiner Winkelgeschwindigkeit, beginnend mit der kleinsten.',
    labels: [
      'Arme waagerecht ausgestreckt, Hanteln 0,70 m von der Achse',
      'Arme schräg nach unten gestreckt, Hanteln 0,50 m von der Achse',
      'Arme angewinkelt, Hanteln 0,30 m von der Achse',
      'Hanteln eng an die Brust gedrückt, 0,10 m von der Achse',
    ],
    explanation:
      'Bei konstantem Drehimpuls gilt ω = L/J, und das Trägheitsmoment J = J_Körper + Σ m·r² wächst mit dem Abstand der Hanteln von der Achse. Das größte J und damit das kleinste ω gehört zu den Hanteln im Abstand 0,70 m, dann folgen 0,50 m und 0,30 m. Das kleinste J und das größte ω hat die Haltung mit den Hanteln an der Brust.',
    fachwissen: FW_DE.hanteln,
  }),
)

// ─── Szenario-Gruppen und Export ──────────────────────────────────────────────

/**
 * Szenario-Gruppen (Regel 0c): Aufgaben desselben Szenarios teilen eine Content-Identität
 * (contentIds), damit höchstens eine davon in einer Runde vorkommt (uniqueRound.taskContentIds).
 * Die dedupeKeys bleiben verschieden. Jedes Thema behält danach mindestens 12 unabhängige Identitäten.
 */
const SCENARIO_GROUPS: Record<string, string> = {
  // impuls: Ball auf Platte, Kraft-Zeit-Dreieck und Deutung der Fläche
  'im-ball-platte-dreieck': 'szenario-im-kraftstoss-flaeche',
  'im-ft-flaeche': 'szenario-im-kraftstoss-flaeche',
  // energie: rollende Zylinder (Vollzylinder, Hohlzylinder)
  'en-zylinder-rotationsanteil': 'szenario-en-rollende-zylinder',
  'en-voll-hohl-zylinder': 'szenario-en-rollende-zylinder',
  // energie: reibungsfreier Federschwinger
  'en-federschwinger-vmax': 'szenario-en-federschwinger',
  'en-federschwinger-orte': 'szenario-en-federschwinger',
  // stoss: elastischer Stoß auf der Luftkissenbahn
  'st-gleiter-elastisch': 'szenario-st-elastisch-gleiter',
  'st-gleiter-richtung': 'szenario-st-elastisch-gleiter',
  // stoss: ballistisches Pendel
  'st-ballistisches-pendel-v': 'szenario-st-ballistisch',
  'st-ballistisches-pendel-energie': 'szenario-st-ballistisch',
  'st-ballistisches-pendel-schritte': 'szenario-st-ballistisch',
  // stoss: Stoß gleicher Pucks (2D)
  'st-puck-2d-click': 'szenario-st-puck-2d',
  'st-gleiche-massen-90grad': 'szenario-st-puck-2d',
  // drehimpuls: konstantes Drehmoment über eine Zeitspanne (Anlauf eines Schwungrads, Abbremsen einer Scheibe)
  'dl-schwungrad-anlauf': 'szenario-dl-drehmoment-zeit',
  'dl-schwungscheibe-bremse': 'szenario-dl-drehmoment-zeit',
  // drehimpuls: Vergleich von Trägheitsmomenten (Kugel, Zylinder, Hohlzylinder; Ring und Scheibe)
  'dl-traegheitsmomente-balken': 'szenario-dl-traegheit',
  'dl-ring-scheibe': 'szenario-dl-traegheit',
  // schwerpunkt: zerplatzender Feuerwerkskörper
  'sp-feuerwerk-landung': 'szenario-sp-feuerwerk',
  'sp-feuerwerk-schwerpunktbahn': 'szenario-sp-feuerwerk',
  // dreh-erhaltung: Pirouette
  'de-pirouette-drehzahl': 'szenario-de-pirouette',
  'de-pirouette-energiequelle': 'szenario-de-pirouette',
  // dreh-erhaltung: Drehstuhl mit Rad
  'de-drehstuhl-fahrradrad': 'szenario-de-drehstuhl-rad',
  'de-drehstuhl-gekippt-click': 'szenario-de-drehstuhl-rad',
  // dreh-erhaltung: Planetenbahn (Komet, Zentralkraft)
  'de-komet-aphel': 'szenario-de-kepler',
  'de-kepler-zentralkraft': 'szenario-de-kepler',
}

const withScenarioGroups =
  (gen: Topic['generate']): Topic['generate'] =>
  (rng) => {
    const task = gen(rng)
    const short = task.dedupeKey?.startsWith(KEY) ? task.dedupeKey.slice(KEY.length) : undefined
    const group = short ? SCENARIO_GROUPS[short] : undefined
    return group ? { ...task, contentIds: [...(task.contentIds ?? []), `${KEY}${group}`] } : task
  }

export const PHYSIK_J11LK_LB1_NEU_GENERATORS: Record<string, Topic['generate']> = {
  'ph-j11lk-lb1-impuls': withScenarioGroups(impuls),
  'ph-j11lk-lb1-energie': withScenarioGroups(energie),
  'ph-j11lk-lb1-stoss': withScenarioGroups(stoss),
  'ph-j11lk-lb1-drehimpuls': withScenarioGroups(drehimpuls),
  'ph-j11lk-lb1-schwerpunkt': withScenarioGroups(schwerpunkt),
  'ph-j11lk-lb1-arbeit-energie': withScenarioGroups(arbeitEnergie),
  'ph-j11lk-lb1-dreh-erhaltung': withScenarioGroups(drehErhaltung),
}
