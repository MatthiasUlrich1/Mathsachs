/**
 * Physik Gymnasium Sachsen, JGS 11 Grundkurs, Lernbereich 1: Erhaltung der Energie.
 * Neu-Aufgabenbanken für bisher leere Themen (händisch formuliert; neu: true / released: false,
 * nur für Prüfer und Entwickler sichtbar).
 *
 * Diese Datei liefert Generatoren für alle IDs in PHYSIK_J11GK_LB1_NEU_TOPIC_IDS:
 *
 *   - ph-j11gk-lb1-ekin     Kinetische Energie (E_kin = ½·m·v², Beschleunigungsarbeit, Verhältnisse)
 *   - ph-j11gk-lb1-epot     Potentielle Energie (Lageenergie m·g·h mit Bezugsniveau, Spannenergie ½·D·s²)
 *   - ph-j11gk-lb1-bilanz   Energiebilanz (Umwandlungen, Wirkungsgrad, Leistung)
 *   - ph-j11gk-lb1-reibung  Energie und Reibung (Reibungsarbeit, Auslaufen)
 *   - ph-j11gk-lb1-kreis    Gleichförmige Kreisbewegung und Radialkraft (v, ω, T, F_r = m·v²/r)
 *
 * Handgeschriebenes Geschwister (physik11gk.ts): ph-j11gk-lb1-energie (Erhaltung der Energie). Es bringt
 * nur E_kin = ½·m·v² und E_pot = m·g·h (g = 10 m/s²) mit glatten Zahlen sowie drei Einfachauswahl-
 * Aufgaben (reibungsfreier Schlitten, fallender Ball, Energieerhaltung allgemein). Diese Szenarien
 * kommen hier nicht vor; die Neu-Themen arbeiten mit g = 9,81 m/s², Einheitenumrechnung, Verhältnissen,
 * Diagrammen und mehrstufigen Bilanzen.
 *
 * Abgrenzung (nur gelesen, nichts geändert):
 * - K7 LB3 (Energie qualitativ, Wirkungsgrad einfacher Geräte) und K9 LB2 (Wirkungsgrad von Kraftwerken,
 *   Gesamtwirkungsgrad) werden nicht wiederholt; hier Bilanzen mit Verlusten, Leistung und Wh/kWh.
 * - K9 LB3 / K10 LB1n (F = m·a, Bremsweg, Newton) werden nicht wiederholt: Auslaufen wird hier nur über
 *   die Energie (½·m·v² = F_R·s) behandelt, Bremswege über v²/(2·a) kommen nicht vor.
 * - K10 LB1 (Schwingungen, Pendel, Federschwinger T = 2π·√(m/D)) wird nicht wiederholt; die Feder dient
 *   hier nur als Energiespeicher (Spannenergie).
 * - Leistungskurs (später) behandelt Titel wie „Radialkraft“ tiefer (Winkelgeschwindigkeit als Vektor,
 *   Kreisbewegung im Magnetfeld, Integrale): nicht vorweggenommen.
 *
 * Konventionen:
 * - g = 9,81 m/s² (= 9,81 N/kg) steht in jeder Aufgabe, die es braucht (physik11gk.ts rechnet mit 10 m/s²;
 *   hier bewusst der genauere Wert). Mondfaktor 1,62 m/s² steht in der Aufgabe.
 * - Ergebnisse werden mit passender Einheit (J, kJ, MJ, mJ, km/h, mal g) erfragt, nie als Zehnerpotenz.
 *   Toleranz etwa 0,3–1 % bei gerundeten Zwischenwerten.
 * - Grundkurs-Niveau: Formelsammlung Sek II, ω = 2π/T, F_r = m·v²/r = m·ω²·r; Looping und Kurvenfahrt
 *   mit Energieerhaltung bzw. Haftreibung als Radialkraft. Keine Integrale, keine Differentialgleichungen.
 *   Grenzfall: die Fläche unter der F-s-Kennlinie einer Feder wird als Dreieck gedeutet (kein Integral).
 * - Richtungs- und Vorzeichenkonventionen: nur Beträge; Radialkraft zeigt zum Mittelpunkt.
 * - Diagramm-Widgets: Das Gitter beschriftet die Achsen nur mit x/y; die Frage nennt Größe und Einheit
 *   der Achsen. Ablese- und Zeichenaufgaben stehen auf ganzzahligen Gitterpunkten.
 *
 * Regeln (docs/PHYSIK-GYM-AUSBAU-PLAN.md, physik-agent-regeln, physik-content-auftrag-p5):
 * - Alles bleibt neu: true / released: false (kein Thema der Oberstufe ist freigegeben); freigegebene
 *   Generatoren werden nicht angefasst. HAND_WRITTEN gewinnt bei Überschneidung.
 * - Mindestens 12 unabhängige Identitäten je Thema (SCENARIO_GROUPS, Regel 0c), eigener dedupeKey je
 *   Aufgabe (Präfix ph:j11gkn:), Einfachauswahl höchstens 35 %, Rechnen (inkl. Rechen-Widgets) höchstens 50 %.
 * - Das vor dem Prüfen sichtbare Fachwissen nennt nie die konkrete Antwort (Wert, Option, Reihenfolge,
 *   Faktor); nur Formeln, Definitionen und allgemeine Zusammenhänge.
 * - Prüfen: npx vitest run physikNeuQuality -t "J11GK LB1"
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

export const PHYSIK_J11GK_LB1_NEU_TOPIC_IDS: readonly string[] = [
  'ph-j11gk-lb1-ekin',
  'ph-j11gk-lb1-epot',
  'ph-j11gk-lb1-bilanz',
  'ph-j11gk-lb1-reibung',
  'ph-j11gk-lb1-kreis',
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

const KEY = 'ph:j11gkn:'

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
  visual?: string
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
        ...(o.visual ? { visualContent: o.visual } : {}),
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
  xMax: number
  yMax: number
  explanation: string
  fachwissen: Fachwissen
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
      instruction: 'Tippe auf den passenden Punkt im Gitter:',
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
        instruction: 'Zeichne die Strecke mit dem Streckenwerkzeug: erst den Anfangspunkt, dann den Endpunkt antippen.',
        xRange: [0, o.xMax],
        yRange: [0, o.yMax],
        snap: 'integer',
      }),
      fachwissen: o.fachwissen,
      dedupeKey: `${KEY}${o.key}`,
    }
  }

// ─── 1) ph-j11gk-lb1-ekin: Kinetische Energie ────────────────────────────────

const FW_EKIN = {
  formel: fw(
    'Die kinetische Energie eines Körpers der Masse m mit dem Geschwindigkeitsbetrag v beträgt E_kin = ½·m·v². Rechnet man in Joule, muss die Geschwindigkeit in m/s und die Masse in kg eingesetzt werden.',
  ),
  umrechnen: fw(
    'Geschwindigkeiten in km/h rechnet man durch Teilen durch 3,6 in m/s um; Massen in Tonnen werden mit 1000 zu kg. Die Einheiten kJ und MJ bedeuten 10³ J und 10⁶ J.',
  ),
  umstellen: fw(
    'Aus E_kin = ½·m·v² folgt durch Umstellen v = √(2·E_kin / m). Für den Vergleich zweier Körper bildet man Quotienten, in denen sich gleiche Größen kürzen.',
  ),
  arbeit: fw(
    'Wird ein Körper beschleunigt und gibt es keine Reibungsverluste, so ist die verrichtete Arbeit gleich der Änderung seiner kinetischen Energie. Man berechnet also die Differenz E_kin,Ende − E_kin,Anfang, nicht die Energie einer einzelnen Geschwindigkeit.',
  ),
  verhaeltnis: fw(
    'Für den Vergleich zweier Zustände bildet man den Quotienten der Energien aus E_kin = ½·m·v². Gleiche Größen kürzen sich, und für die übrigen setzt man die Faktoren ein, um die sie sich ändern.',
  ),
  einheit: fw(
    'Die SI-Einheit der Energie ist das Joule, die der Kraft das Newton (1 N = 1 kg·m/s²). Eine Einheit kann man prüfen, indem man sie in die Formel für die jeweilige Energieform einsetzt.',
  ),
  diagramm: fw(
    'Trägt man die kinetische Energie über dem zurückgelegten Weg auf, ergibt sich bei konstanter resultierender Kraft ein Graph, dessen Form man aus dem Zusammenhang Arbeit = Kraft · Weg ableiten kann. Auf der Hochachse steht dann die Energie in Joule, auf der Rechtsachse der Weg in Meter.',
  ),
  groessenordnung: fw(
    'Kinetische Energien im Alltag überspannen viele Größenordnungen, von wenigen Joule bei einem geworfenen Ball bis zu vielen Megajoule bei Zügen. Man rechnet sie mit E_kin = ½·m·v² aus und schreibt das Ergebnis mit einem passenden Vorsatz (J, kJ, MJ).',
  ),
} as const

const ekin: Topic['generate'] = mixedVariants(
  val({
    key: 'ek-ice',
    q: 'Ein ICE mit der Gesamtmasse 450 t fährt mit 250 km/h über eine Neubaustrecke. Wie groß ist seine kinetische Energie? Gib das Ergebnis in Megajoule (MJ) an.',
    value: 1085,
    unit: 'MJ',
    eps: 6,
    explanation:
      'Die Masse beträgt 450 t = 450 000 kg, die Geschwindigkeit 250 km/h : 3,6 ≈ 69,4 m/s. Damit gilt E_kin = ½ · 450 000 kg · (69,4 m/s)² ≈ 1,085 · 10⁹ J. Das sind rund 1085 MJ.',
    fachwissen: FW_EKIN.umrechnen,
  }),
  val({
    key: 'ek-tennisaufschlag',
    q: 'Ein Tennisball (Masse 58 g) verlässt den Schläger bei einem Aufschlag mit 200 km/h. Berechne seine kinetische Energie in Joule.',
    value: 89.5,
    unit: 'J',
    eps: 1,
    explanation:
      'Die Masse ist 0,058 kg, die Geschwindigkeit 200 km/h : 3,6 ≈ 55,6 m/s. Es folgt E_kin = ½ · 0,058 kg · (55,6 m/s)² ≈ 89,5 J. Wer nicht umrechnet und 200 m/s einsetzt, erhält einen viel zu großen Wert.',
    fachwissen: FW_EKIN.formel,
  }),
  val({
    key: 'ek-radfahrer-tempo',
    q: 'Eine Radfahrerin mit Rad hat zusammen die Masse 80 kg. Ihre kinetische Energie beträgt 1,00 kJ. Wie schnell fährt sie? Gib das Ergebnis in km/h an.',
    value: 18,
    unit: 'km/h',
    eps: 0.2,
    explanation:
      'Aus E_kin = ½·m·v² folgt v² = 2·E_kin / m = 2 · 1000 J / 80 kg = 25 m²/s², also v = 5,0 m/s. Mit dem Faktor 3,6 ergibt sich v = 18 km/h.',
    fachwissen: FW_EKIN.umstellen,
  }),
  val({
    key: 'ek-beschleunigung-36-72',
    q: 'Ein Kleintransporter (Masse 1 200 kg) beschleunigt auf gerader Strecke von 36 km/h auf 72 km/h. Reibungsverluste werden vernachlässigt. Welche Arbeit muss der Motor dafür mindestens verrichten? Gib das Ergebnis in kJ an.',
    value: 180,
    unit: 'kJ',
    eps: 1,
    explanation:
      '36 km/h entsprechen 10 m/s, 72 km/h entsprechen 20 m/s. Die Arbeit ist die Zunahme der kinetischen Energie: W = ½ · 1 200 kg · ((20 m/s)² − (10 m/s)²) = 600 kg · 300 m²/s² = 180 kJ. Zum Vergleich: Das Anfahren aus der Ruhe auf 36 km/h kostet nur 60 kJ, die zweite Hälfte des Tempos also dreimal so viel.',
    fachwissen: FW_EKIN.arbeit,
  }),
  val({
    key: 'ek-lkw-pkw-verhaeltnis',
    q: 'Ein Lkw (Masse 30 t) fährt mit 40 km/h, ein Pkw (Masse 1,2 t) mit 100 km/h. Wievielmal so groß wie die kinetische Energie des Pkw ist die des Lkw? Gib die Zahl an.',
    value: 4,
    unit: 'mal',
    eps: 0.05,
    explanation:
      'Für das Verhältnis gilt E_Lkw / E_Pkw = (m_Lkw / m_Pkw) · (v_Lkw / v_Pkw)² = (30 / 1,2) · (40 / 100)² = 25 · 0,16 = 4,0. Der Lkw hat trotz der kleineren Geschwindigkeit die vierfache Bewegungsenergie.',
    fachwissen: FW_EKIN.verhaeltnis,
  }),
  val({
    key: 'ek-doppelte-energie-rad',
    q: 'Ein Rennradfahrer fährt mit 6,0 m/s. Seine Masse bleibt gleich. Mit welcher Geschwindigkeit müsste er fahren, damit seine kinetische Energie doppelt so groß ist? Gib das Ergebnis in m/s an.',
    value: 8.5,
    unit: 'm/s',
    eps: 0.1,
    explanation:
      'Doppelte Energie bei gleicher Masse bedeutet v₂² = 2 · v₁². Also gilt v₂ = √2 · 6,0 m/s ≈ 1,41 · 6,0 m/s ≈ 8,5 m/s. Die Geschwindigkeit muss also nur um etwa 41 % steigen, nicht um 100 %.',
    fachwissen: FW_EKIN.verhaeltnis,
  }),
  draw({
    key: 'ek-diagramm-wagen-zugkraft',
    q: 'Ein Experimentierwagen steht auf einer reibungsarmen Fahrbahn und wird von einer konstanten Zugkraft von 2 N gezogen. Zeichne in das Diagramm die kinetische Energie des Wagens auf den ersten 4 m (x-Achse: Weg s in m, y-Achse: kinetische Energie in J). Reibung und Luftwiderstand werden vernachlässigt.',
    xMax: 6,
    yMax: 10,
    segments: [[[0, 0], [4, 8]]],
    solution: 'Strecke von (0|0) nach (4|8)',
    explanation:
      'Die Zugkraft verrichtet auf dem Weg s die Arbeit W = F · s und diese erhöht die kinetische Energie des Wagens: E_kin = 2 N · s. Bei s = 0 ist die Energie null, bei s = 4 m sind es 8 J. Weil die Energie proportional zum Weg wächst, ist der Graph eine Ursprungsgerade.',
    fachwissen: FW_EKIN.diagramm,
  }),
  mc({
    key: 'ek-diagramm-steigung',
    q: 'Ein Wagen wird aus der Ruhe von einer konstanten resultierenden Kraft über eine Strecke s beschleunigt. Man trägt seine kinetische Energie über dem Weg s auf. Wie sieht der Graph aus und was bedeutet seine Steigung?',
    correct: 'Eine Ursprungsgerade; die Steigung ist die konstante Kraft.',
    wrong: [
      'Eine Parabel; die Steigung ist die Geschwindigkeit.',
      'Eine Ursprungsgerade; die Steigung ist die Masse des Wagens.',
      'Eine waagerechte Gerade; die Energie bleibt konstant, weil die Kraft konstant ist.',
    ],
    explanation:
      'Die Arbeit W = F · s erhöht die kinetische Energie, daher gilt E_kin = F · s. Das ist eine Gerade durch den Ursprung, deren Steigung ΔE / Δs gerade F ist. Eine Parabel ergäbe sich für E_kin über der Zeit oder über v, nicht über dem Weg.',
    fachwissen: FW_EKIN.diagramm,
  }),
  mc({
    key: 'ek-bremsarbeit-50-100',
    q: 'Ein Pkw fährt einmal mit 50 km/h, ein anderes Mal mit 100 km/h. Die Masse ist gleich. Wie verändert sich die Arbeit, die beim Abbremsen bis zum Stillstand verrichtet werden muss?',
    correct: 'Sie wächst auf das Vierfache, weil die Geschwindigkeit quadratisch eingeht.',
    wrong: [
      'Sie verdoppelt sich, weil die Energie proportional zur Geschwindigkeit ist.',
      'Sie wächst auf das Achtfache, weil die Geschwindigkeit in der dritten Potenz eingeht.',
      'Sie bleibt gleich, weil bei jeder Geschwindigkeit dieselbe Bremskraft wirkt.',
    ],
    explanation:
      'Beim Abbremsen bis zum Stillstand wird die gesamte kinetische Energie abgebaut. Weil E_kin = ½·m·v² gilt, ergibt doppelte Geschwindigkeit bei gleicher Masse eine viermal so große Energie. Entsprechend viermal so viel Arbeit muss die Bremse verrichten.',
    fachwissen: FW_EKIN.verhaeltnis,
  }),
  mc({
    key: 'ek-bezugssystem-ice',
    q: 'Eine Reisende sitzt ruhig in einem ICE, der mit 250 km/h über die Strecke fährt. Welche Aussage über ihre kinetische Energie ist richtig?',
    correct: 'Sie hängt vom Bezugssystem ab: Zu den Gleisen groß, zum Zug null.',
    wrong: [
      'Sie ist null, weil die Reisende sich im Sitz nicht bewegt.',
      'Sie ist in jedem Bezugssystem gleich, weil die Masse gleich bleibt.',
      'Sie ist nur vorhanden, wenn die Reisende selbst Kraft aufwendet.',
    ],
    explanation:
      'Die Geschwindigkeit der Reisenden ist relativ zu den Gleisen 250 km/h und relativ zum Zug null. Weil E_kin aus der Geschwindigkeit berechnet wird, ist sie bezogen auf die Gleise sehr groß, bezogen auf den Zug null. Welcher Wert gilt, ist eine Frage der Wahl des Bezugssystems.',
    fachwissen: FW_EKIN.formel,
  }),
  mc({
    key: 'ek-einheit-joule',
    q: 'Welche der folgenden Einheitenkombinationen ist gleich 1 Joule?',
    correct: '1 kg·m²/s²',
    wrong: ['1 kg·m/s²', '1 kg·m/s', '1 kg·m²/s³'],
    explanation:
      'In E_kin = ½·m·v² steht die Einheit kg · (m/s)² = kg·m²/s². Das entspricht der Einheit 1 J. Die Kombination kg·m/s² ist das Newton, kg·m/s gehört zum Impuls, und kg·m²/s³ ist das Watt.',
    fachwissen: FW_EKIN.einheit,
  }),
  multi({
    key: 'ek-aussagen',
    q: 'Welche Aussagen über die kinetische Energie eines Körpers sind richtig?',
    correct: [
      'Sie kann nie negativ sein, weil die Geschwindigkeit nur quadratisch eingeht.',
      'Sie hängt nur vom Betrag der Geschwindigkeit ab, nicht von der Bewegungsrichtung.',
      'Bei gleicher Geschwindigkeit hat ein Körper mit doppelter Masse die doppelte Energie.',
    ],
    wrong: [
      'Sie ist eine vektorielle Größe und zeigt in Richtung der Geschwindigkeit.',
      'Bei halber Geschwindigkeit beträgt sie genau die Hälfte.',
      'Sie ist null, sobald die resultierende Kraft auf den Körper null ist.',
    ],
    explanation:
      'E_kin = ½·m·v² ist skalar und nie negativ; bei gleichem v ist E_kin proportional zu m. Bei halber Geschwindigkeit bleibt nur ein Viertel der Energie. Auch bei verschwindender resultierender Kraft kann sich ein Körper mit konstanter Geschwindigkeit bewegen und hat dann kinetische Energie.',
    fachwissen: FW_EKIN.formel,
  }),
  pairs({
    key: 'ek-zuordnung-groessenordnung',
    q: 'Berechne die kinetische Energie der vier Körper und ordne jeden seiner Energie zu.',
    pairs: [
      ['Fußball: 0,43 kg, 10 m/s', '21,5 J'],
      ['Läufer: 70 kg, 8,0 m/s', '2,24 kJ'],
      ['Pkw: 1 000 kg, 20 m/s', '200 kJ'],
      ['Intercity: 400 t, 40 m/s', '320 MJ'],
    ],
    extra: '3,2 MJ',
    explanation:
      'Fußball: ½ · 0,43 · 10² J = 21,5 J. Läufer: ½ · 70 · 8² J = 2 240 J. Pkw: ½ · 1 000 · 20² J = 200 000 J. Intercity: ½ · 400 000 · 40² J = 320 000 000 J = 320 MJ. Der Wert 3,2 MJ passt zu keinem der vier Körper.',
    fachwissen: FW_EKIN.groessenordnung,
  }),
  sort({
    key: 'ek-ranking-vier-koerper',
    q: 'Vier Körper bewegen sich geradlinig. Ordne sie nach ihrer kinetischen Energie, beginnend mit der kleinsten. Körper A: 2,0 kg mit 3,0 m/s. Körper B: 0,50 kg mit 10 m/s. Körper C: 10 kg mit 2,0 m/s. Körper D: 0,10 kg mit 40 m/s.',
    labels: [
      'Körper A (2,0 kg, 3,0 m/s)',
      'Körper C (10 kg, 2,0 m/s)',
      'Körper B (0,50 kg, 10 m/s)',
      'Körper D (0,10 kg, 40 m/s)',
    ],
    explanation:
      'A: ½ · 2,0 · 3,0² J = 9,0 J. C: ½ · 10 · 2,0² J = 20 J. B: ½ · 0,50 · 10² J = 25 J. D: ½ · 0,10 · 40² J = 80 J. Der leichteste Körper D hat die größte Energie, weil seine Geschwindigkeit quadratisch eingeht.',
    fachwissen: FW_EKIN.formel,
  }),
  cause({
    key: 'ek-aenderung-wirkung',
    q: 'Eine Größe ändert sich, alle anderen bleiben gleich. Ordne jeder Änderung die Wirkung auf die kinetische Energie zu.',
    pairs: [
      ['Die Masse verdoppelt sich.', 'E_kin verdoppelt sich.'],
      ['Die Geschwindigkeit verdoppelt sich.', 'E_kin wird viermal so groß.'],
      ['Die Geschwindigkeit halbiert sich.', 'E_kin sinkt auf ein Viertel.'],
      ['Die Geschwindigkeit verdreifacht sich.', 'E_kin wird neunmal so groß.'],
    ],
    extra: 'E_kin bleibt gleich.',
    leftTitle: 'Änderung',
    rightTitle: 'Wirkung auf E_kin',
    explanation:
      'Die Masse geht linear in E_kin = ½·m·v² ein, die Geschwindigkeit quadratisch. Doppelte Masse bedeutet doppelte Energie. Faktor 2 bei v ergibt 2² = 4, Faktor ½ ergibt (½)² = ¼ und Faktor 3 ergibt 3² = 9. Keine der Änderungen lässt E_kin unverändert.',
    fachwissen: FW_EKIN.verhaeltnis,
  }),
)

// ─── 2) ph-j11gk-lb1-epot: Potentielle Energie (Lage- und Spannenergie) ──────

const FW_EPOT = {
  lage: fw(
    'Hebt man einen Körper der Masse m um die Höhe h, nimmt seine Lageenergie um ΔE_pot = m·g·h zu. Der Ortsfaktor g beträgt auf der Erde 9,81 N/kg (= 9,81 m/s²).',
  ),
  bezug: fw(
    'Ein Wert der Lageenergie gilt immer nur bezogen auf ein frei gewähltes Nullniveau; die Höhe h wird von diesem Niveau aus gemessen. Das Nullniveau darf man nach Zweckmäßigkeit wählen, etwa den Boden, eine Tischplatte oder den Meeresspiegel.',
  ),
  ortsfaktor: fw(
    'Der Ortsfaktor g gibt die Gewichtskraft pro Kilogramm an und hängt vom Himmelskörper ab. Für die Lageenergie gilt auf jedem Himmelskörper ΔE_pot = m·g·h mit dessen eigenem g.',
  ),
  feder: fw(
    'Eine ideale Schraubenfeder folgt dem Hooke’schen Gesetz F = D·s mit der Federkonstanten D in N/m. Die in ihr gespeicherte Spannenergie beträgt E_s = ½·D·s², wobei die Dehnung s in Metern einzusetzen ist.',
  ),
  umstellen: fw(
    'Aus E_s = ½·D·s² lässt sich die Dehnung durch Umstellen berechnen, und mit F = D·s auch die zugehörige Federkraft. Alle Längen müssen dabei in Meter umgerechnet sein.',
  ),
  kraftmesser: fw(
    'Ein Kraftmesser enthält selbst eine Schraubenfeder und zeigt auf einer Skala in Newton die Kraft an, mit der an seinem Haken gezogen wird. Beim Ablesen schaut man senkrecht auf den Zeiger und zählt die Abschnitte ab der letzten beschrifteten Marke.',
  ),
  kennlinie: fw(
    'Die Kennlinie einer Feder zeigt die Federkraft F über der Dehnung s. Bei einer Ursprungsgeraden ist der Quotient F/s für alle Punkte gleich.',
  ),
  kennlinieFlaeche: fw(
    'In einem Diagramm kann man außer Funktionswerten und Steigung auch Flächen unter dem Graphen betrachten. Die Einheit einer Fläche ist das Produkt der Einheiten beider Achsen.',
  ),
  hooke: fw(
    'Eine Formel gilt nur unter den Voraussetzungen, unter denen man sie hergeleitet hat. Die Spannenergie wird wie jede Energie in Joule angegeben.',
  ),
  speicher: fw(
    'Energie kann in verschiedenen Formen gespeichert sein: als kinetische Energie, als potentielle Energie (Lage- oder Spannenergie), als chemische oder als thermische Energie. Welche Form überwiegt, hängt vom Speicher ab.',
  ),
  ablauf: fw(
    'Bei Schwingungen und Sprüngen wandelt sich Energie fortlaufend von einer Form in eine andere um. Hilfreich ist, an jedem Zeitpunkt zu fragen, welche Energieform gerade am größten ist.',
  ),
  vergleich: fw(
    'Für Vergleiche bildet man Quotienten der Energien, etwa ΔE_pot = m·g·h oder E_s = ½·D·s². Gleiche Größen kürzen sich, und für die übrigen setzt man die Änderungsfaktoren ein.',
  ),
} as const

const epot: Topic['generate'] = mixedVariants(
  val({
    key: 'ep-bergsteiger-gipfel',
    q: 'Ein Bergsteiger (75 kg) trägt einen Rucksack von 12 kg. Der Gipfel liegt 1 200 m höher als die Hütte. Wie viel Lageenergie gewinnt er dabei? Rechne mit g = 9,81 m/s² und gib das Ergebnis in kJ an.',
    value: 1024,
    unit: 'kJ',
    eps: 5,
    explanation:
      'Die gehobene Masse beträgt 75 kg + 12 kg = 87 kg. Damit gilt ΔE_pot = m·g·h = 87 kg · 9,81 m/s² · 1 200 m ≈ 1,024 · 10⁶ J, also rund 1 024 kJ. Die Rechnung gilt unabhängig vom Weg, nur der Höhenunterschied zählt.',
    fachwissen: FW_EPOT.lage,
  }),
  val({
    key: 'ep-buch-bezugsniveau',
    q: 'Ein Buch (0,80 kg) liegt auf einem Regalbrett 1,95 m über dem Boden. Eine Tischplatte im Raum liegt 0,75 m über dem Boden. Wie groß ist die Lageenergie des Buchs im Regal, wenn man die Tischplatte als Nullniveau wählt? Rechne mit g = 9,81 m/s² und gib das Ergebnis in J an.',
    value: 9.42,
    unit: 'J',
    eps: 0.05,
    explanation:
      'Bezogen auf die Tischplatte liegt das Buch um h = 1,95 m − 0,75 m = 1,20 m höher. Damit gilt E_pot = 0,80 kg · 9,81 m/s² · 1,20 m ≈ 9,42 J. Bezogen auf den Boden wären es etwa 15,3 J, der Wert hängt also vom Nullniveau ab.',
    fachwissen: FW_EPOT.bezug,
  }),
  val({
    key: 'ep-mond-hubhoehe',
    q: 'Auf dem Mond (Ortsfaktor 1,62 N/kg) hebt ein Astronaut einen Gesteinsbrocken (5,0 kg) um 6,0 m. Um welche Höhe müsste man denselben Brocken auf der Erde (g = 9,81 N/kg) heben, damit seine Lageenergie um denselben Betrag zunimmt? Gib das Ergebnis in m an.',
    value: 0.99,
    unit: 'm',
    eps: 0.02,
    explanation:
      'Auf dem Mond gilt ΔE_pot = 5,0 kg · 1,62 N/kg · 6,0 m = 48,6 J. Auf der Erde ergibt sich dieselbe Energie bei h = ΔE_pot / (m·g) = 48,6 J / (5,0 kg · 9,81 N/kg) ≈ 0,99 m. Wegen des kleineren Ortsfaktors kommt man auf dem Mond mit der Hubarbeit viel weiter.',
    fachwissen: FW_EPOT.ortsfaktor,
  }),
  val({
    key: 'ep-feder-spannenergie',
    q: 'Eine Schraubenfeder mit der Federkonstanten D = 40 N/m wird um 15 cm gedehnt. Dabei bleibt die Feder im elastischen Bereich. Wie viel Spannenergie ist in der Feder gespeichert? Gib das Ergebnis in J an.',
    value: 0.45,
    unit: 'J',
    eps: 0.01,
    explanation:
      'Die Dehnung beträgt s = 15 cm = 0,15 m. Daher gilt E_s = ½·D·s² = ½ · 40 N/m · (0,15 m)² = 20 N/m · 0,0225 m² = 0,45 J. Setzt man die Dehnung in cm ein, erhält man einen um den Faktor 10 000 zu großen Wert.',
    fachwissen: FW_EPOT.feder,
  }),
  kraftmesser({
    key: 'ep-kraftmesser-feder-lesen',
    mode: 'read',
    q: 'Eine Schraubenfeder wird am Haken eines Kraftmessers genau 12 cm weit gedehnt und festgehalten. Lies die Kraft ab, mit der die Feder bei dieser Dehnung zieht.',
    max: 5,
    majorStep: 1,
    minorStep: 0.2,
    value: 3.6,
    explanation:
      'Der Zeiger steht bei 3,6 N. Daraus ergibt sich die Federkonstante D = F / s = 3,6 N / 0,12 m = 30 N/m. Die gespeicherte Spannenergie beträgt E_s = ½ · 3,6 N · 0,12 m ≈ 0,22 J.',
    fachwissen: FW_EPOT.kraftmesser,
  }),
  kraftmesser({
    key: 'ep-kraftmesser-feder-einstellen',
    mode: 'set',
    q: 'Eine Feder mit der Federkonstanten D = 50 N/m soll so weit gedehnt werden, dass sie 0,25 J Spannenergie speichert. Stelle am Kraftmesser die Kraft ein, mit der die Feder dann an ihrem Haken zieht.',
    max: 10,
    majorStep: 2,
    minorStep: 0.5,
    value: 5,
    explanation:
      'Aus E_s = ½·D·s² folgt s = √(2·E_s / D) = √(2 · 0,25 J / 50 N/m) = √0,010 m² = 0,10 m. Die Kraft beträgt dann F = D·s = 50 N/m · 0,10 m = 5,0 N. Die Markierung gehört also auf 5 N.',
    fachwissen: FW_EPOT.umstellen,
  }),
  draw({
    key: 'ep-kennlinie-feder-zeichnen',
    q: 'Eine Feder hat die Federkonstante D = 2,0 N/cm. Zeichne ihre Kennlinie für Dehnungen von 0 bis 5 cm (x-Achse: Dehnung s in cm, y-Achse: Federkraft F in N).',
    xMax: 6,
    yMax: 12,
    segments: [[[0, 0], [5, 10]]],
    solution: 'Strecke von (0|0) nach (5|10)',
    explanation:
      'Nach F = D·s wächst die Kraft je Zentimeter um 2,0 N. Bei s = 0 ist F = 0, bei s = 5 cm ist F = 2,0 N/cm · 5 cm = 10 N. Die Kennlinie ist eine Ursprungsgerade durch (0|0) und (5|10).',
    fachwissen: FW_EPOT.kennlinie,
  }),
  mc({
    key: 'ep-kennlinie-flaeche',
    q: 'Man trägt für eine Feder die Federkraft F über der Dehnung s auf (Kennlinie). Was stellt die Fläche zwischen der Kennlinie und der s-Achse von 0 bis zur Dehnung s dar?',
    correct: 'Die beim Dehnen aufgewendete Arbeit, also die gespeicherte Spannenergie.',
    wrong: [
      'Die Federkonstante D der Feder, die für alle Dehnungen gleich ist.',
      'Die Kraft, die die Feder bei der Dehnung s auf den Haken ausübt.',
      'Die Geschwindigkeit, mit der die Feder beim Loslassen zurückschnellt.',
    ],
    explanation:
      'Beim Dehnen muss die Kraft über den Weg s aufgebracht werden, und weil die Kraft mit s zunimmt, ist die Arbeit die Fläche unter der Kennlinie. Sie hat die Form eines Dreiecks mit der Fläche ½ · F · s, und das ist die Spannenergie ½·D·s². Die Federkonstante entspricht dagegen der Steigung der Geraden.',
    fachwissen: FW_EPOT.kennlinieFlaeche,
  }),
  mc({
    key: 'ep-seilbahn-nullniveau',
    q: 'Eine Seilbahn befördert eine Gondel von der Talstation (560 m über dem Meeresspiegel) zur Bergstation (1 340 m über dem Meeresspiegel). Fiona wählt als Nullniveau der Lageenergie die Talstation, Jonas den Meeresspiegel. Welche Größe ist bei beiden gleich?',
    correct: 'Die Zunahme der Lageenergie der Gondel zwischen Tal- und Bergstation.',
    wrong: [
      'Die Lageenergie der Gondel an der Bergstation.',
      'Die Lageenergie der Gondel an der Talstation.',
      'Die Höhe der Bergstation, die sie in die Formel einsetzen.',
    ],
    explanation:
      'Die Höhenwerte und damit die Lageenergien der einzelnen Stationen unterscheiden sich, weil sie von der Wahl des Nullniveaus abhängen. Der Höhenunterschied von 780 m ist jedoch bei beiden gleich, und damit auch die Zunahme der Lageenergie beim Aufstieg.',
    fachwissen: FW_EPOT.lage,
  }),
  mc({
    key: 'ep-bungee-tiefster-punkt',
    q: 'Eine Bungee-Springerin fällt an einem elastischen Seil nach unten und wird dann wieder abgebremst. An welcher Stelle der Bewegung ist die Spannenergie des Seils am größten?',
    correct: 'Im tiefsten Punkt, wo das Seil am stärksten gedehnt ist.',
    wrong: [
      'Im Moment des Absprungs, wenn das Seil noch locker ist.',
      'Dort, wo die Springerin ihre größte Geschwindigkeit hat.',
      'Sie ist während des ganzen Sprungs gleich groß.',
    ],
    explanation:
      'Die Spannenergie wächst mit dem Quadrat der Dehnung und ist deshalb im tiefsten Punkt am größten, wo die Dehnung maximal ist. Die größte Geschwindigkeit hat die Springerin schon früher, wo die Seilkraft gerade die Gewichtskraft ausgleicht; dort ist das Seil erst teilweise gedehnt.',
    fachwissen: FW_EPOT.feder,
  }),
  mc({
    key: 'ep-hooke-voraussetzung',
    q: 'Unter welcher Voraussetzung gilt für die Spannenergie einer Feder die Formel E_s = ½·D·s²?',
    correct: 'Die Federkraft ist proportional zur Dehnung, die Feder bleibt im elastischen Bereich.',
    wrong: [
      'Die Feder muss senkrecht hängen, damit die Gewichtskraft mitwirkt.',
      'Die Federkonstante D muss mit der Dehnung linear wachsen.',
      'Die Feder muss aus Stahl bestehen, um Energie zu speichern.',
    ],
    explanation:
      'Die Formel folgt aus F = D·s mit konstantem D: Die Arbeit entspricht dann der Dreiecksfläche ½·F·s = ½·D·s². Wird die Feder über die Elastizitätsgrenze hinaus gedehnt, bleibt sie verformt, und die Kennlinie ist keine Gerade mehr. Material und Aufhängung spielen keine Rolle.',
    fachwissen: FW_EPOT.hooke,
  }),
  multi({
    key: 'ep-aussagen-lage-spann',
    q: 'Welche Aussagen über Lageenergie und Spannenergie treffen zu?',
    correct: [
      'Der Wert der Lageenergie hängt vom Nullniveau ab, ihre Zunahme beim Heben nicht.',
      'Wird ein Körper mit konstanter Geschwindigkeit gehoben, ist die Hubarbeit gleich der Zunahme der Lageenergie.',
      'Eine zusammengedrückte Feder speichert wie eine gedehnte Feder Spannenergie.',
    ],
    wrong: [
      'Die Zunahme der Lageenergie hängt davon ab, auf welchem Weg der Körper in die Höhe gelangt.',
      'Die Spannenergie einer Feder ist proportional zur Dehnung.',
      'Beim Heben um 1 m ist die Zunahme der Lageenergie auf dem Mond größer als auf der Erde.',
    ],
    explanation:
      'Die Zunahme ΔE_pot = m·g·h hängt nur vom Höhenunterschied ab, nicht vom Weg, und sie ist bei gleichmäßigem Heben gleich der Hubarbeit. Die Spannenergie wächst mit s², nicht mit s, und gilt für Dehnung wie Stauchung. Der Mond hat den kleineren Ortsfaktor, sodass die Zunahme dort kleiner ist.',
    fachwissen: FW_EPOT.lage,
  }),
  cause({
    key: 'ep-aenderung-wirkung',
    q: 'Eine Größe ändert sich, alle anderen bleiben gleich. Ordne jeder Änderung die Wirkung auf die Energie zu.',
    pairs: [
      ['Ein Körper wird doppelt so hoch gehoben.', 'Die Zunahme der Lageenergie verdoppelt sich.'],
      ['Eine Feder wird doppelt so weit gedehnt.', 'Die Spannenergie wird viermal so groß.'],
      [
        'Statt einer Feder wird bei gleicher Dehnung eine Feder mit doppelter Federkonstante benutzt.',
        'Die Spannenergie verdoppelt sich.',
      ],
      [
        'Derselbe Körper wird auf dem Mond (g ≈ 1,6 N/kg) statt auf der Erde um die gleiche Höhe gehoben.',
        'Die Zunahme der Lageenergie sinkt auf etwa ein Sechstel.',
      ],
    ],
    extra: 'Die Zunahme der Lageenergie bleibt gleich.',
    leftTitle: 'Änderung',
    rightTitle: 'Wirkung',
    explanation:
      'ΔE_pot = m·g·h ist proportional zu h und zu g: doppelte Höhe heißt doppelte Energie, und auf dem Mond sinkt sie mit dem Verhältnis der Ortsfaktoren (1,62 : 9,81 ≈ 1 : 6). E_s = ½·D·s² ist proportional zu D, aber zu s²: doppeltes D verdoppelt die Energie, doppelte Dehnung vervierfacht sie.',
    fachwissen: FW_EPOT.vergleich,
  }),
  sort({
    key: 'ep-flipper-ablauf',
    q: 'Eine Flipperkugel wird mit einem Federstößel auf einem geneigten Spielfeld nach oben geschossen. Ordne die Stationen in der zeitlichen Reihenfolge, beginnend vor dem Loslassen des Stößels.',
    labels: [
      'Der Stößel ist zurückgezogen: Die Energie steckt in der gespannten Feder.',
      'Beim Loslassen wandelt sich Spannenergie in Bewegungsenergie der Kugel um.',
      'Beim Hinaufrollen wird Bewegungsenergie in Lageenergie umgewandelt.',
      'Am höchsten Punkt ist die Bewegungsenergie klein, die Lageenergie am größten.',
      'Beim Hinunterrollen wird Lageenergie wieder in Bewegungsenergie umgewandelt.',
    ],
    explanation:
      'Zuerst ist die Energie als Spannenergie in der Feder gespeichert und wird beim Loslassen zu Bewegungsenergie der Kugel. Beim Hinaufrollen wächst die Lageenergie auf Kosten der Bewegungsenergie, am höchsten Punkt ist sie am größten. Danach kehrt sich die Umwandlung um.',
    fachwissen: FW_EPOT.ablauf,
  }),
  pairs({
    key: 'ep-speicher-zuordnung',
    q: 'Ordne jedem Speicher die Energieform zu, die dort überwiegend gespeichert ist.',
    pairs: [
      ['Gespannter Flitzebogen vor dem Abschuss', 'Spannenergie'],
      ['Wasser im Hochbehälter eines Wasserturms', 'Lageenergie'],
      ['Rotierendes Schwungrad einer Presse', 'kinetische Energie (Drehbewegung)'],
      ['Geladener Akku eines Handys', 'chemische Energie'],
    ],
    extra: 'thermische Energie',
    explanation:
      'Der gespannte Bogen speichert Energie in der Verformung (Spannenergie). Das Wasser im Hochbehälter besitzt wegen seiner Höhe Lageenergie, das Schwungrad Bewegungsenergie der Drehung und der Akku chemische Energie. Thermische Energie bleibt übrig, sie ist hier nicht der überwiegende Speicher.',
    fachwissen: FW_EPOT.speicher,
  }),
)

// ─── 3) ph-j11gk-lb1-bilanz: Energiebilanz (Umwandlungen, Wirkungsgrad, Leistung) ─

const FW_BILANZ = {
  bilanz: fw(
    'Energie wird weder erzeugt noch vernichtet, sondern nur umgewandelt oder übertragen. In einer vollständigen Bilanz ist deshalb die zugeführte Energie so groß wie die Summe aller abgegebenen Energien, also der nutzbaren Energie und der Verlustenergie.',
  ),
  eta: fw(
    'Der Wirkungsgrad ist das Verhältnis η = E_nutz / E_zu (oder P_nutz / P_zu) und liegt zwischen 0 und 1, also zwischen 0 % und 100 %. Sind mehrere Anlagenteile hintereinandergeschaltet, bestimmt man den Gesamtwirkungsgrad aus den Teilwirkungsgraden.',
  ),
  leistung: fw(
    'Die mittlere Leistung ist P = E / t, ihre Einheit ist 1 W = 1 J/s. Für Energiemengen im Alltag verwendet man 1 kWh = 3,6 MJ und 1 Wh = 3 600 J.',
  ),
  hub: fw(
    'Die Hubarbeit beim Anheben einer Last der Masse m um die Höhe h beträgt W = m·g·h, die mechanische Leistung P = W / t. Der Antrieb muss wegen seiner Verluste mehr Leistung aufnehmen, als er abgibt.',
  ),
  erwaermen: fw(
    'Um die Masse m eines Stoffes um ΔT zu erwärmen, wird die Energie Q = c·m·ΔT benötigt, mit der spezifischen Wärmekapazität c des Stoffes. Mit Verlusten muss die zugeführte Energie um den Wirkungsgrad größer sein, als dieser Energiebedarf angibt.',
  ),
  erhaltung: fw(
    'Ohne Reibung und Luftwiderstand bleibt die mechanische Energie erhalten: Die Summe aus kinetischer Energie und Lageenergie ist an jedem Punkt der Bahn gleich. Kinetische Energie und Lageenergie lassen sich daher ineinander umrechnen.',
  ),
  aussagen: fw(
    'Eine Energiebilanz vergleicht die Energien vor und nach einem Vorgang. Der Wirkungsgrad eines Geräts ist das Verhältnis von Nutzenergie zu zugeführter Energie.',
  ),
  saeulen: fw(
    'Ein Säulendiagramm der Energieformen zeigt, wie sich die Energie auf kinetische Energie, Lageenergie und Wärme verteilt. Die Höhe jeder Säule liest man in Joule an der Hochachse ab.',
  ),
  umwandlung: fw(
    'Geräte wandeln Energie von einer Form in eine andere um, zum Beispiel elektrische in Bewegungsenergie. Zu jeder Umwandlung gehört außerdem ein Anteil, der als Wärme an die Umgebung abgegeben wird.',
  ),
  waermepumpe: fw(
    'Eine Energiebilanz bezieht sich immer auf ein festgelegtes System. Energie darf an dessen Grenze zufließen und abfließen; der Energieerhaltungssatz gilt für jedes solche System.',
  ),
  vergleich: fw(
    'Energie und Leistung sind verschiedene Größen: Leistung ist Energie pro Zeit. Der Wirkungsgrad ist dagegen ein Verhältnis zweier Energien (oder Leistungen) und hat keine Einheit.',
  ),
  massnahmen: fw(
    'Energieeffizienz bedeutet, mit weniger zugeführter Energie dieselbe Nutzenergie zu erhalten. Man erreicht das durch Verringerung der Verluste (etwa durch Wärmedämmung oder weniger Reibung) oder durch Rückgewinnung von Energie.',
  ),
  bremsen: fw(
    'Beim Abbremsen oder Bergabrollen kann sich die Lage- oder Bewegungsenergie eines Fahrzeugs verringern, ohne dass die Gesamtenergie abnimmt. Man fragt daher, in welche Energieform die abgegebene Energie übergeht.',
  ),
} as const

const bilanz: Topic['generate'] = mixedVariants(
  bars({
    key: 'bi-saeulen-wagen-halbe-hoehe',
    q: 'Ein Wagen (Masse 0,48 kg) startet in Punkt A aus der Ruhe. Dort besitzt er 60 J Lageenergie (Nullniveau: Boden). Punkt C liegt genau auf halber Höhe, dort misst man die Geschwindigkeit 10 m/s. Stelle die Energieverteilung im Punkt C im Säulendiagramm dar: Lageenergie, kinetische Energie und die bis dahin durch Reibung in Wärme umgewandelte Energie.',
    categories: ['Lageenergie', 'kin. Energie', 'Wärme'],
    data: [30, 24, 6],
    yMax: 40,
    step: 2,
    yLabel: 'Energie in J',
    explanation:
      'Auf halber Höhe ist die Lageenergie halb so groß wie am Start: 30 J. Die kinetische Energie beträgt ½ · 0,48 kg · (10 m/s)² = 24 J. Die Gesamtenergie von 60 J ist erhalten, der Rest von 60 J − 30 J − 24 J = 6 J ist als Wärme durch Reibung abgegeben worden.',
    fachwissen: FW_BILANZ.saeulen,
  }),
  bars({
    key: 'bi-saeulen-elektromotor-hub',
    q: 'Ein Elektromotor nimmt bei einem Hubversuch 500 J elektrische Energie auf. Davon gewinnt die gehobene Last 72 % als Lageenergie. 20 % der aufgenommenen Energie gehen als Wärme in der Motorwicklung verloren. Der Rest der aufgenommenen Energie geht als Reibungswärme der Lager und als Schall an die Umgebung. Stelle die drei Energiemengen im Säulendiagramm dar.',
    categories: ['Lageenergie', 'Wärme Wicklg.', 'Rest'],
    data: [360, 100, 40],
    yMax: 400,
    step: 20,
    yLabel: 'Energie in J',
    explanation:
      'Die Lageenergie der Last beträgt 0,72 · 500 J = 360 J, die Wärme in der Wicklung 0,20 · 500 J = 100 J. Für den Rest bleibt 500 J − 360 J − 100 J = 40 J, das sind 8 % der aufgenommenen Energie. Die drei Säulen ergeben zusammen wieder die aufgenommene Energie.',
    fachwissen: FW_BILANZ.umwandlung,
  }),
  val({
    key: 'bi-elektroauto-antriebsstrang',
    q: 'Im Antriebsstrang eines Elektroautos gibt der Wechselrichter 96 % der Akkuenergie weiter, der Motor wandelt davon 92 % in Bewegungsenergie um, und das Getriebe überträgt davon 97 % auf die Räder. Wie groß ist der Gesamtwirkungsgrad vom Akku bis zu den Rädern? Gib das Ergebnis in Prozent an.',
    value: 85.7,
    unit: '%',
    eps: 0.2,
    explanation:
      'Die Teilwirkungsgrade multiplizieren sich: η = 0,96 · 0,92 · 0,97 ≈ 0,857. Der Gesamtwirkungsgrad beträgt also etwa 85,7 %. Er ist kleiner als der kleinste Teilwirkungsgrad, weil in jeder Stufe Energie verloren geht.',
    fachwissen: FW_BILANZ.eta,
  }),
  val({
    key: 'bi-aufzug-leistung',
    q: 'Ein Lastenaufzug hebt eine Kabine (800 kg) mit Zuladung (400 kg) in 20 s gleichmäßig um 30 m; ein Gegengewicht gibt es nicht. Der Antrieb hat den Wirkungsgrad 85 %. Welche elektrische Leistung nimmt er auf? Rechne mit g = 9,81 m/s² und gib das Ergebnis in kW an.',
    value: 20.8,
    unit: 'kW',
    eps: 0.2,
    explanation:
      'Die mechanische Hubleistung beträgt P_mech = m·g·h / t = 1 200 kg · 9,81 m/s² · 30 m / 20 s ≈ 17,7 kW. Mit η = 0,85 folgt P_el = P_mech / η ≈ 17,66 kW / 0,85 ≈ 20,8 kW. Die Differenz von etwa 3,1 kW wird als Wärme abgegeben.',
    fachwissen: FW_BILANZ.hub,
  }),
  val({
    key: 'bi-wasserkocher-dauer',
    q: 'Ein Wasserkocher (Leistung 2,0 kW, Wirkungsgrad 90 %) erwärmt 1,2 kg Wasser von 12 °C auf 100 °C. Die spezifische Wärmekapazität von Wasser beträgt 4,19 kJ/(kg·K). Wie lange dauert das? Gib das Ergebnis in Sekunden an.',
    value: 246,
    unit: 's',
    eps: 2,
    explanation:
      'Das Wasser nimmt die Energie Q = 4,19 kJ/(kg·K) · 1,2 kg · 88 K ≈ 442 kJ auf. Wegen des Wirkungsgrads muss der Kocher 442 kJ / 0,90 ≈ 492 kJ aus dem Netz beziehen. Bei 2,0 kW ergibt sich t = 492 kJ / 2,0 kW ≈ 246 s, also gut vier Minuten.',
    fachwissen: FW_BILANZ.erwaermen,
  }),
  val({
    key: 'bi-achterbahn-tiefster-punkt',
    q: 'Ein Achterbahnwagen startet aus der Ruhe auf dem höchsten Punkt, 45 m über dem tiefsten Punkt der Bahn. Reibung und Luftwiderstand werden vernachlässigt. Mit welcher Geschwindigkeit durchfährt der Wagen den tiefsten Punkt? Rechne mit g = 9,81 m/s² und gib das Ergebnis in km/h an.',
    value: 107,
    unit: 'km/h',
    eps: 1,
    explanation:
      'Die Lageenergie wird vollständig in Bewegungsenergie umgewandelt: m·g·h = ½·m·v². Die Masse kürzt sich, und es folgt v = √(2·g·h) = √(2 · 9,81 m/s² · 45 m) ≈ 29,7 m/s. Mit dem Faktor 3,6 sind das etwa 107 km/h.',
    fachwissen: FW_BILANZ.erhaltung,
  }),
  val({
    key: 'bi-escooter-reichweite',
    q: 'Der Akku eines E-Scooters speichert 288 Wh (1 Wh = 3 600 J). Vom Akku bis zum Rad gehen 20 % der Energie verloren. Auf ebener Strecke wirkt im Mittel eine Widerstandskraft von 20 N (Roll- und Luftwiderstand), die der Antrieb ausgleicht. Wie weit kommt der Scooter mit einer Akkuladung? Gib das Ergebnis in km an.',
    value: 41.5,
    unit: 'km',
    eps: 0.3,
    explanation:
      'Der Akku enthält 288 Wh · 3 600 J/Wh = 1,037 MJ. Davon kommen 80 %, also etwa 0,829 MJ, am Rad an. Diese Energie gleicht die Widerstandsarbeit W = F·s aus, daher gilt s = W / F = 829 440 J / 20 N ≈ 41 470 m, also etwa 41,5 km.',
    fachwissen: FW_BILANZ.leistung,
  }),
  sort({
    key: 'bi-stabhochsprung-kette',
    q: 'Eine Stabhochspringerin überquert die Latte. Ordne die Stationen der Energieumwandlung in der zeitlichen Reihenfolge.',
    labels: [
      'Beim Anlauf wird chemische Energie der Muskeln in Bewegungsenergie umgewandelt.',
      'Beim Einstechen des Stabs wird Bewegungsenergie in Spannenergie des Stabs umgewandelt.',
      'Der sich aufrichtende Stab gibt Spannenergie ab, die Springerin steigt nach oben.',
      'Über der Latte ist die Lageenergie am größten, die Bewegungsenergie ist klein.',
      'Im Fall auf die Matte wird Lageenergie in Bewegungsenergie und dann in Verformung und Wärme der Matte umgewandelt.',
    ],
    explanation:
      'Die Springerin gibt zuerst chemische Energie ab, die als Bewegungsenergie im Anlauf steckt. Diese wird im Stab zeitweise als Spannenergie gespeichert und beim Aufrichten zu Lage- und Bewegungsenergie. Über der Latte ist die Lageenergie maximal; beim Fall auf die Matte wird sie bis zum Stillstand in Wärme umgesetzt.',
    fachwissen: FW_BILANZ.umwandlung,
  }),
  multi({
    key: 'bi-aussagen-bilanz-wirkungsgrad',
    q: 'Welche Aussagen über Energiebilanzen und Wirkungsgrade sind richtig?',
    correct: [
      'In einer vollständigen Bilanz ist die zugeführte Energie gleich der Summe aus nutzbarer Energie und Verlustenergie.',
      'Die Verlustenergie geht nicht verloren: Sie verteilt sich meist als Wärme in der Umgebung und ist dort kaum noch nutzbar.',
      'Hintereinandergeschaltete Teile mit den Wirkungsgraden 0,9 und 0,8 haben zusammen den Wirkungsgrad 0,72.',
    ],
    wrong: [
      'Mit sehr guten Materialien lässt sich der Wirkungsgrad einer Maschine über 100 % bringen.',
      'Ein Gerät mit dem Wirkungsgrad 0,6 vernichtet 40 % der zugeführten Energie.',
      'Der Gesamtwirkungsgrad hintereinandergeschalteter Teile ist der Mittelwert der Teilwirkungsgrade.',
    ],
    explanation:
      'Die Bilanz ist immer geschlossen: Was nicht nutzbar wird, steckt in der Wärme der Umgebung. Wirkungsgrade über 100 % widersprechen der Energieerhaltung. Der Gesamtwirkungsgrad ist das Produkt der Teilwirkungsgrade (0,9 · 0,8 = 0,72), nicht ihr Mittelwert.',
    fachwissen: FW_BILANZ.aussagen,
  }),
  mc({
    key: 'bi-waermepumpe-bilanz',
    q: 'Eine Wärmepumpe nimmt in einer Stunde 1,0 kWh elektrische Energie auf und gibt im selben Zeitraum 4,0 kWh Wärme an das Haus ab. Wie verträgt sich das mit der Energieerhaltung?',
    correct: 'Die übrigen 3,0 kWh stammen als Umweltwärme aus Luft, Wasser oder Erdreich; die Bilanz geht auf.',
    wrong: [
      'Es handelt sich um ein Perpetuum mobile, die Messwerte müssen falsch sein.',
      'Die Pumpe vervielfacht die elektrische Energie beim Umwandeln in Wärme.',
      'Bei einem Wirkungsgrad von 400 % gilt die Energieerhaltung nicht mehr.',
    ],
    explanation:
      'Die Wärmepumpe pumpt Wärme aus der Umgebung ins Haus; die elektrische Energie dient nur dem Antrieb des Prozesses. In der Bilanz stehen 1,0 kWh elektrische Energie plus 3,0 kWh Umweltwärme auf der einen und 4,0 kWh Heizwärme auf der anderen Seite. Das Verhältnis 4 : 1 heißt Leistungszahl, nicht Wirkungsgrad.',
    fachwissen: FW_BILANZ.waermepumpe,
  }),
  mc({
    key: 'bi-kwh-geraete-vergleich',
    q: 'Gerät A hat die Leistung 2,0 kW und läuft 30 min, Gerät B hat die Leistung 500 W und läuft 2,0 h. Was gilt für die aufgenommene elektrische Energie?',
    correct: 'Beide Geräte nehmen gleich viel Energie auf, nämlich 1,0 kWh.',
    wrong: [
      'Gerät A nimmt mehr Energie auf, weil es die größere Leistung hat.',
      'Gerät B nimmt mehr Energie auf, weil es länger läuft.',
      'Gerät A nimmt viermal so viel Energie auf, weil es viermal so viel Leistung hat.',
    ],
    explanation:
      'Für die Energie gilt E = P · t. Gerät A: 2,0 kW · 0,5 h = 1,0 kWh. Gerät B: 0,50 kW · 2,0 h = 1,0 kWh. Die größere Leistung von A wird durch die kürzere Laufzeit genau ausgeglichen.',
    fachwissen: FW_BILANZ.leistung,
  }),
  mc({
    key: 'bi-motoren-wirkungsgrad-leistung',
    q: 'Motor A hat die Nennleistung 2,0 kW und den Wirkungsgrad 70 %, Motor B hat die Nennleistung 0,50 kW und den Wirkungsgrad 90 %. Welche Aussage ist richtig?',
    correct: 'Motor B nutzt einen größeren Anteil der zugeführten Energie, Motor A gibt mehr Leistung ab.',
    wrong: [
      'Motor A ist wegen der größeren Leistung auch der effizientere von beiden.',
      'Die Wirkungsgrade sind nicht vergleichbar, weil die Leistungen verschieden sind.',
      'Motor B verliert mehr Energie als Wärme, weil seine Leistung kleiner ist.',
    ],
    explanation:
      'Der Wirkungsgrad gibt nur den nutzbaren Anteil an: bei B sind es 90 %, bei A 70 %. Wie viel Leistung ein Motor abgibt, ist eine andere Größe. Beide Größen sind voneinander unabhängig und lassen sich direkt vergleichen.',
    fachwissen: FW_BILANZ.vergleich,
  }),
  mc({
    key: 'bi-bergab-bremsen',
    q: 'Ein Radfahrer rollt einen langen Hang hinab und hält dabei durch Bremsen seine Geschwindigkeit konstant. Was geschieht mit der Lageenergie, die er dabei abgibt?',
    correct: 'Die Bremsreibung wandelt sie in innere Energie (Wärme) von Bremsen und Umgebung um.',
    wrong: [
      'Sie geht verloren, weil bei jeder Bewegung Energie verbraucht wird.',
      'Sie wird in kinetische Energie des Fahrrads umgewandelt, die konstant bleibt.',
      'Sie wird in Spannenergie der Reifen umgewandelt und später zurückgegeben.',
    ],
    explanation:
      'Weil die Geschwindigkeit konstant bleibt, nimmt die kinetische Energie nicht zu. Die abgegebene Lageenergie muss also anderswo auftauchen: Die Bremsen verrichten Reibungsarbeit und erwärmen sich, die Wärme geht an die Luft. Die Gesamtenergie bleibt dabei erhalten.',
    fachwissen: FW_BILANZ.bremsen,
  }),
  pairs({
    key: 'bi-geraete-umwandlung',
    q: 'Ordne jedem Gerät die Energieumwandlung zu, die es hauptsächlich leistet.',
    pairs: [
      ['Elektromotor eines Akkuschraubers', 'elektrische Energie → Bewegungsenergie'],
      ['Lautsprecher', 'elektrische Energie → Schallenergie'],
      ['Solarzelle', 'Strahlungsenergie → elektrische Energie'],
      ['Akku beim Laden', 'elektrische Energie → chemische Energie'],
    ],
    extra: 'chemische Energie → Bewegungsenergie',
    explanation:
      'Der Motor wandelt elektrische Energie in Bewegungsenergie um, der Lautsprecher elektrische Energie in Schall. Die Solarzelle nutzt Strahlungsenergie des Lichts, und beim Laden wird elektrische Energie als chemische Energie im Akku gespeichert. Die Umwandlung chemische → Bewegungsenergie gehört zu Verbrennungsmotoren oder Muskeln.',
    fachwissen: FW_BILANZ.umwandlung,
  }),
  cause({
    key: 'bi-massnahme-wirkung',
    q: 'Ordne jeder Maßnahme die Wirkung auf die Energiebilanz zu.',
    pairs: [
      [
        'Eine Glühlampe wird bei gleicher Helligkeit durch eine LED-Lampe ersetzt.',
        'Weniger zugeführte Energie, weniger Wärme als Verlust.',
      ],
      [
        'Beim Bremsen eines Elektroautos wird der Motor als Generator geschaltet.',
        'Ein Teil der Bewegungsenergie wird als elektrische Energie in den Akku zurückgespeist.',
      ],
      ['Ein Getriebe wird besser geschmiert.', 'Weniger Reibungswärme, der Wirkungsgrad steigt.'],
      [
        'Die Außenwand eines Hauses wird gedämmt.',
        'Weniger Wärme fließt nach außen, es wird weniger Heizenergie benötigt.',
      ],
    ],
    extra: 'Die Gesamtenergie der Anlage nimmt zu.',
    leftTitle: 'Maßnahme',
    rightTitle: 'Wirkung',
    explanation:
      'Alle vier Maßnahmen verringern die Verluste oder gewinnen Energie zurück. Die LED braucht für dieselbe Lichtausbeute weniger elektrische Energie, die Rückspeisung nutzt Bewegungsenergie, die sonst in den Bremsen zu Wärme würde. Bessere Schmierung verringert die Reibungswärme und die Dämmung den Wärmeabfluss. Die Gesamtenergie bleibt in jedem Fall erhalten.',
    fachwissen: FW_BILANZ.massnahmen,
  }),
)

// ─── 4) ph-j11gk-lb1-reibung: Energie und Reibung ────────────────────────────

const FW_REIB = {
  reibung: fw(
    'Die Gleitreibungskraft beträgt F_R = μ·F_N, auf einer waagerechten Fläche ist F_N = m·g. Die Reibungsarbeit auf dem Weg s ist W_R = F_R·s und wird in innere Energie (Wärme) umgewandelt.',
  ),
  auslauf: fw(
    'Gleitet oder rollt ein Körper ohne Antrieb aus, wird seine kinetische Energie durch die Reibungsarbeit abgebaut. Man stellt deshalb eine Energiebilanz vor und nach dem Auslaufen auf.',
  ),
  bahn: fw(
    'Auf einer Bahn mit Reibung verrichtet die Reibungskraft Arbeit, die als Wärme in der Umgebung ankommt. Die mechanische Energie nimmt dabei ab, die Gesamtenergie des abgeschlossenen Systems bleibt jedoch erhalten.',
  ),
  rampe: fw(
    'Auf einer schiefen Ebene muss die Zugkraft sowohl die Hangabtriebskraft F_H = F_G·h/l als auch die Reibungskraft überwinden. Der Wirkungsgrad ist das Verhältnis von Nutzarbeit zu aufgewendeter Arbeit.',
  ),
  kraftmesser: fw(
    'Zieht man einen Körper mit konstanter Geschwindigkeit über eine waagerechte Fläche, so ist die Summe aller Kräfte in Bewegungsrichtung null. Ein Kraftmesser misst die Zugkraft in Newton, die Skala ist in gleiche Teile geteilt.',
  ),
  diagramm: fw(
    'Die Arbeit einer konstanten Kraft auf dem Weg s ist W = F·s. Im Diagramm der kinetischen Energie über dem Weg liest man den Zustand an jedem Ort ab; welche Kräfte Arbeit verrichten, bestimmt, wie sich die Energie auf dem Weg ändert.',
  ),
  mechanisch: fw(
    'Die mechanische Energie ist die Summe aus kinetischer Energie, Lageenergie und Spannenergie. Ob diese Summe konstant bleibt, hängt davon ab, welche Kräfte am Körper Arbeit verrichten.',
  ),
  haft: fw(
    'Die mechanische Arbeit einer Kraft ist W = F·s, wobei s der Weg in Kraftrichtung ist. Man unterscheidet Haftreibung zwischen Flächen, die relativ zueinander ruhen, und Gleitreibung zwischen Flächen, die aufeinander gleiten.',
  ),
  reibungsart: fw(
    'Man unterscheidet Haftreibung (Körper ruht auf der Unterlage), Gleitreibung (Körper gleitet), Rollreibung (Körper rollt) und die Reibung in Flüssigkeiten und Gasen (Strömungswiderstand). Die Reibungskräfte sind jeweils der Bewegung entgegen gerichtet.',
  ),
  rollen: fw(
    'Die Reibungsarbeit ist das Produkt aus Reibungskraft und Weg. Die Reibungskraft hängt von der Normalkraft und von der Art der Reibung ab.',
  ),
  kette: fw(
    'Energie wird beim Weitergeben von einem Speicher zum nächsten umgewandelt. Eine Kette beschreibt, in welcher Reihenfolge Energieformen und Vorgänge aufeinander folgen.',
  ),
} as const

const reibung: Topic['generate'] = mixedVariants(
  val({
    key: 're-curling-auslauf',
    q: 'Ein Curlingstein (Masse 19 kg) gleitet mit 2,2 m/s über das Eis und kommt allmählich zum Stehen. Die Gleitreibungszahl beträgt 0,010. Wie weit gleitet er bis zum Stillstand? Rechne mit g = 9,81 m/s² und gib das Ergebnis in m an.',
    value: 24.7,
    unit: 'm',
    eps: 0.3,
    explanation:
      'Die gesamte kinetische Energie wird durch Reibungsarbeit abgebaut: ½·m·v² = μ·m·g·s. Die Masse kürzt sich, und es folgt s = v² / (2·μ·g) = (2,2 m/s)² / (2 · 0,010 · 9,81 m/s²) ≈ 24,7 m. Die Angabe der Masse wird also nicht gebraucht.',
    fachwissen: FW_REIB.auslauf,
  }),
  val({
    key: 're-rodler-reibungsenergie',
    q: 'Ein Rodler (Gesamtmasse 60 kg) startet aus der Ruhe an einem Hang und hat nach einem Höhenverlust von 12 m die Geschwindigkeit 11 m/s erreicht. Wie viel Energie wurde dabei durch Reibung (Schnee und Luft) in Wärme umgewandelt? Rechne mit g = 9,81 m/s² und gib das Ergebnis in kJ an.',
    value: 3.43,
    unit: 'kJ',
    eps: 0.05,
    explanation:
      'Die abgegebene Lageenergie beträgt m·g·h = 60 kg · 9,81 m/s² · 12 m ≈ 7,06 kJ. Die Bewegungsenergie unten ist ½ · 60 kg · (11 m/s)² = 3,63 kJ. Die Differenz von rund 3,43 kJ ist als Reibungsarbeit in Wärme übergegangen, das sind knapp die Hälfte der Lageenergie.',
    fachwissen: FW_REIB.bahn,
  }),
  val({
    key: 're-rampe-wirkungsgrad',
    q: 'Eine Kiste mit der Gewichtskraft 200 N wird mit einer zur Rampe parallelen Kraft gleichmäßig eine Rampe hinaufgezogen (Länge 4,0 m, Höhe 1,0 m). Die Gleitreibungskraft beträgt 15 N. Wie groß ist der Wirkungsgrad der Rampe, also das Verhältnis der Hubarbeit zur aufgewendeten Zugarbeit? Gib das Ergebnis in Prozent an.',
    value: 76.9,
    unit: '%',
    eps: 0.3,
    explanation:
      'Die Hubarbeit beträgt W_Hub = 200 N · 1,0 m = 200 J. Die Zugkraft ist F_Z = F_G·h/l + F_R = 50 N + 15 N = 65 N, die Zugarbeit damit W_Zug = 65 N · 4,0 m = 260 J. Es folgt η = 200 J / 260 J ≈ 0,769, also etwa 76,9 %. Die fehlenden 60 J sind die Reibungsarbeit.',
    fachwissen: FW_REIB.rampe,
  }),
  kraftmesser({
    key: 're-kraftmesser-rampe-einstellen',
    mode: 'set',
    q: 'Eine Kiste mit der Gewichtskraft 200 N wird mit einer zur Rampe parallelen Kraft gleichmäßig eine Rampe hinaufgezogen (Länge 4,0 m, Höhe 1,0 m). Die Gleitreibungskraft beträgt 15 N. Stelle am Kraftmesser die Zugkraft ein, die dazu nötig ist.',
    max: 100,
    majorStep: 20,
    minorStep: 5,
    value: 65,
    explanation:
      'Die Zugkraft gleicht die Hangabtriebskraft und die Reibungskraft aus: F_Z = F_G · h / l + F_R = 200 N · 1,0 m / 4,0 m + 15 N = 50 N + 15 N = 65 N. Die Markierung gehört also auf 65 N.',
    fachwissen: FW_REIB.rampe,
  }),
  kraftmesser({
    key: 're-kraftmesser-holzklotz-lesen',
    mode: 'read',
    q: 'Ein Holzklotz wird mit gleichbleibender Geschwindigkeit über eine waagerechte Tischplatte gezogen. Der Kraftmesser zeigt die dafür nötige Zugkraft an. Lies sie ab.',
    max: 5,
    majorStep: 1,
    minorStep: 0.2,
    value: 2.6,
    explanation:
      'Der Zeiger steht bei 2,6 N. Bei konstanter Geschwindigkeit ist die Zugkraft gleich der Gleitreibungskraft, also gilt F_R = 2,6 N. Auf einer Strecke von 1,5 m wäre die Reibungsarbeit W_R = 2,6 N · 1,5 m = 3,9 J.',
    fachwissen: FW_REIB.kraftmesser,
  }),
  draw({
    key: 're-diagramm-schlitten-auslauf',
    q: 'Ein Schlitten besitzt auf ebenem Schnee zu Beginn 12 J kinetische Energie und rutscht ohne Antrieb gegen eine konstante Reibungskraft von 2,0 N bis zum Stillstand. Zeichne die kinetische Energie des Schlittens über dem zurückgelegten Weg bis zum Stillstand (x-Achse: Weg s in m, y-Achse: kinetische Energie in J).',
    xMax: 8,
    yMax: 14,
    segments: [[[0, 12], [6, 0]]],
    solution: 'Strecke von (0|12) nach (6|0)',
    explanation:
      'Die Reibungskraft entzieht dem Schlitten auf jedem Meter 2,0 J. Die kinetische Energie fällt daher von 12 J bei s = 0 gleichmäßig ab und erreicht null nach s = 12 J / 2,0 N = 6 m. Der Graph ist eine fallende Gerade von (0|12) nach (6|0).',
    fachwissen: FW_REIB.diagramm,
  }),
  click({
    key: 're-diagramm-wagen-punkt',
    q: 'Ein Wagen hat zu Beginn 9,0 J kinetische Energie und rollt gegen eine konstante Reibungskraft von 1,5 N. Tippe im Diagramm den Punkt an, der seinen Zustand nach 4,0 m Weg beschreibt (x-Achse: Weg s in m, y-Achse: kinetische Energie in J).',
    x: 4,
    y: 3,
    xMax: 8,
    yMax: 10,
    explanation:
      'Nach 4,0 m hat die Reibungskraft die Arbeit W_R = 1,5 N · 4,0 m = 6,0 J verrichtet. Die kinetische Energie ist von 9,0 J auf 9,0 J − 6,0 J = 3,0 J gesunken. Der gesuchte Punkt ist (4|3).',
    fachwissen: FW_REIB.diagramm,
  }),
  mc({
    key: 're-flummi-sprunghoehe',
    q: 'Ein Flummi wird aus 1,00 m Höhe fallen gelassen und springt nach dem ersten Aufprall nur bis etwa 0,80 m hoch. Wie lässt sich das erklären?',
    correct: 'Beim Verformen von Ball und Boden wird ein Teil der mechanischen Energie zu Wärme; die Gesamtenergie bleibt erhalten.',
    wrong: [
      'Beim Aufprall verschwindet ein Teil der Energie, weil sie dort verbraucht wird.',
      'Der Ball wird beim Aufprall leichter, deshalb ist weniger Lageenergie möglich.',
      'Beim Aufsteigen wirkt die Gewichtskraft stärker als beim Fallen, weil er langsamer ist.',
    ],
    explanation:
      'Beim Verformen von Ball und Boden sowie durch den Luftwiderstand wird Arbeit verrichtet, die als Wärme an Ball, Boden und Luft abgegeben wird. Die mechanische Energie sinkt dadurch, die Bewegungsenergie nach dem Aufprall reicht nicht mehr für die volle Ausgangshöhe. Die Gesamtenergie bleibt erhalten, ebenso Masse und Ortsfaktor.',
    fachwissen: FW_REIB.mechanisch,
  }),
  mc({
    key: 're-haftreibung-kiste-ruht',
    q: 'Eine schwere Kiste steht auf einer geneigten Ladefläche und rutscht nicht. Die Haftreibungskraft hält sie fest. Wird dabei Reibungsarbeit verrichtet und Wärme erzeugt?',
    correct: 'Nein, solange die Kiste ruht, ist der Weg null, es entsteht keine Reibungswärme.',
    wrong: [
      'Ja, die Haftreibungskraft verrichtet Arbeit, weil sie dauernd wirkt.',
      'Ja, aber nur halb so viel wie bei Gleitreibung.',
      'Nein, weil die Haftreibung keine Kraft im physikalischen Sinn ist.',
    ],
    explanation:
      'Arbeit wird nur verrichtet, wenn sich der Angriffspunkt der Kraft in Kraftrichtung verschiebt. Bei ruhender Kiste ist der Weg null, daher ist auch die Reibungsarbeit null und es entsteht keine Wärme. Die Haftreibungskraft ist dennoch eine echte Kraft: Sie hält die Kiste fest.',
    fachwissen: FW_REIB.haft,
  }),
  mc({
    key: 're-energiebilanz-rauhe-bahn',
    q: 'Ein Wagen gleitet aus der Ruhe auf einer rauen Bahn um den Höhenunterschied h nach unten und hat unten die Geschwindigkeit v. Auf der Bahn der Länge s wirkt die konstante Reibungskraft F_R. Welche Gleichung beschreibt die Energiebilanz?',
    correct: 'm·g·h = ½·m·v² + F_R·s',
    wrong: ['m·g·h = ½·m·v²', 'm·g·h + F_R·s = ½·m·v²', 'm·g·h = ½·m·v² − F_R·s'],
    explanation:
      'Die Lageenergie, die der Wagen abgibt, wird in kinetische Energie und in Reibungswärme umgewandelt: m·g·h = ½·m·v² + F_R·s. Ohne Reibung entfiele der letzte Summand. Steht die Reibungsarbeit F_R·s auf der falschen Seite oder mit falschem Vorzeichen in der Gleichung, ist die Bilanz nicht erfüllt.',
    fachwissen: FW_REIB.reibung,
  }),
  mc({
    key: 're-koffer-rollen',
    q: 'Ein schwerer Koffer wird auf demselben Boden einmal ohne Rollen über den Boden geschleift und einmal auf Rollen gezogen. Warum ist dabei die aufgewendete Energie auf Rollen deutlich kleiner?',
    correct: 'Die Rollreibungskraft ist viel kleiner als die Gleitreibungskraft, die Reibungsarbeit also kleiner.',
    wrong: [
      'Auf Rollen wird beim Fahren Energie erzeugt, die die Reibung ausgleicht.',
      'Der Koffer wird auf Rollen leichter, weil die Rollen Masse mittragen.',
      'Die Reibungsarbeit hängt nicht von der Art der Bewegung ab, nur vom Weg.',
    ],
    explanation:
      'Beim Rollen verformen sich Rad und Boden nur wenig, die Rollreibungskraft ist dadurch viel kleiner als beim Schleifen. Weil die Reibungsarbeit W_R = F_R·s mit F_R wächst, wird auf demselben Weg weniger Energie in Wärme umgewandelt. Masse und Gewichtskraft des Koffers bleiben unverändert.',
    fachwissen: FW_REIB.rollen,
  }),
  multi({
    key: 're-aussagen-reibung-energie',
    q: 'Welche Aussagen über Reibung und Energie sind richtig?',
    correct: [
      'Die Reibungsarbeit wächst mit dem zurückgelegten Weg.',
      'Die bei Reibung entstandene Wärme wandelt sich nicht von selbst wieder in Bewegungsenergie des Körpers um.',
      'Bei Reibung nimmt die mechanische Energie ab, die Gesamtenergie des abgeschlossenen Systems bleibt erhalten.',
    ],
    wrong: [
      'Bei Gleitreibung hängt die Reibungskraft stark von der Größe der Berührfläche ab.',
      'Die Reibungskraft ist stets größer als die Zugkraft, sonst gäbe es keine Bewegung.',
      'Auf dem Mond ist die Reibungsarbeit beim Schieben einer Kiste größer als auf der Erde, weil es keine Luft gibt.',
    ],
    explanation:
      'Aus W_R = F_R·s folgt, dass die Reibungsarbeit mit dem Weg zunimmt. Wärme ist ungeordnete Bewegung der Teilchen und lässt sich nicht von selbst zurückgewinnen. Die Gleitreibungskraft ist in guter Näherung unabhängig von der Berührfläche, bei gleichmäßigem Ziehen sind Zugkraft und Reibungskraft gleich, und auf dem Mond ist wegen der kleineren Normalkraft auch die Reibungskraft kleiner.',
    fachwissen: FW_REIB.reibung,
  }),
  sort({
    key: 're-energiekette-bremsung',
    q: 'Ein Pkw beschleunigt auf der Autobahn und bremst später bis zum Stillstand ab. Ordne die Stationen der Energie in der Reihenfolge, in der sie vom Tank in die Umgebung gelangt.',
    labels: [
      'Chemische Energie des Treibstoffs im Tank',
      'Bewegungsenergie des fahrenden Pkw',
      'Reibungsarbeit an den Bremsbelägen',
      'Innere Energie (Temperatur) von Belägen und Bremsscheiben',
      'Wärme in der umgebenden Luft',
    ],
    explanation:
      'Die chemische Energie des Treibstoffs wird zunächst im Motor in Bewegungsenergie des Pkw umgewandelt. Beim Bremsen verrichten die Bremsbeläge Reibungsarbeit, die Beläge und Scheiben erhitzt. Die Wärme gelangt schließlich an die Luft.',
    fachwissen: FW_REIB.kette,
  }),
  cause({
    key: 're-aenderung-auslaufstrecke',
    q: 'Ein Körper gleitet auf waagerechtem Boden ohne Antrieb bis zum Stillstand aus. Eine Größe ändert sich, alle anderen bleiben gleich. Ordne jeder Änderung die Wirkung auf die Strecke bis zum Stillstand zu.',
    pairs: [
      ['Die Anfangsgeschwindigkeit verdoppelt sich.', 'Die Strecke wird viermal so lang.'],
      ['Die Reibungszahl verdoppelt sich.', 'Die Strecke halbiert sich.'],
      ['Die Masse des Körpers verdoppelt sich.', 'Die Strecke bleibt gleich.'],
      ['Die Anfangsgeschwindigkeit halbiert sich.', 'Die Strecke sinkt auf ein Viertel.'],
    ],
    extra: 'Die Strecke verdoppelt sich.',
    leftTitle: 'Änderung',
    rightTitle: 'Wirkung auf die Strecke',
    explanation:
      'Aus ½·m·v² = μ·m·g·s folgt s = v² / (2·μ·g). Die Strecke wächst mit v², sinkt mit zunehmendem μ und hängt nicht von der Masse ab, weil sich m in der Bilanz kürzt. Eine einfache Verdopplung der Strecke ergibt sich bei keiner der vier Änderungen.',
    fachwissen: FW_REIB.auslauf,
  }),
  pairs({
    key: 're-reibungsart-zuordnung',
    q: 'Ordne jedem Vorgang die Reibungsart zu.',
    pairs: [
      ['Ein Ski gleitet über den Schnee.', 'Gleitreibung'],
      ['Eine Kugel läuft in einem Kugellager.', 'Rollreibung'],
      ['Ein Auto steht mit angezogener Handbremse am Hang.', 'Haftreibung'],
      ['Ein Fallschirm sinkt langsam durch die Luft.', 'Strömungswiderstand (Luftreibung)'],
    ],
    extra: 'Hangabtriebskraft (keine Reibungsart)',
    explanation:
      'Der Ski gleitet auf dem Schnee (Gleitreibung), die Kugel rollt im Lager (Rollreibung), das Auto ruht am Hang (Haftreibung) und der Fallschirm erfährt Strömungswiderstand in der Luft. Die Hangabtriebskraft bleibt übrig: Sie ist eine Komponente der Gewichtskraft, keine Reibung.',
    fachwissen: FW_REIB.reibungsart,
  }),
)

// ─── 5) ph-j11gk-lb1-kreis: Gleichförmige Kreisbewegung und Radialkraft ──────

const FW_KREIS = {
  groessen: fw(
    'Für eine gleichförmige Kreisbewegung gilt v = 2π·r/T, ω = 2π/T und v = ω·r; die Frequenz ist f = 1/T. Die Winkelgeschwindigkeit ω wird in 1/s (rad/s) angegeben.',
  ),
  radial: fw(
    'Die Radialkraft F_r = m·v²/r = m·ω²·r zeigt zum Mittelpunkt der Kreisbahn und hält den Körper auf der Bahn. Sie ist keine eigene Kraftart, sondern die resultierende Kraft aller zum Mittelpunkt gerichteten Kräfte.',
  ),
  zentrifuge: fw(
    'Die Radialbeschleunigung beträgt a_r = ω²·r = v²/r, und die Winkelgeschwindigkeit ist ω = 2π·f. Drehzahlen in Umdrehungen pro Minute rechnet man durch Teilen durch 60 in Umdrehungen pro Sekunde um.',
  ),
  kurve: fw(
    'In einer ebenen Kurve liefert die Haftreibungskraft zwischen Reifen und Fahrbahn die Radialkraft. Ihr Höchstwert ist μ_H·F_N, und auf waagerechter Fahrbahn gilt F_N = m·g.',
  ),
  looping: fw(
    'Ohne Reibung bleibt die mechanische Energie erhalten. Auf einer Kreisbahn ist die Radialkraft m·v²/r die Summe aller Kräfte, die zum Mittelpunkt gerichtet sind.',
  ),
  kraftmesser: fw(
    'Ein Kraftmesser zeigt die Kraft in Newton, die an ihm zieht, also hier die Zugkraft der Schnur. Auf einer waagerechten, reibungsfreien Ebene liefert die Schnurkraft allein die Radialkraft.',
  ),
  diagramm: fw(
    'Löst man F_r = m·v²/r nach der Größe auf, die im Diagramm auf der x-Achse steht, erkennt man die Form des Graphen. Auf der y-Achse steht die Kraft in Newton, auf der x-Achse das Quadrat der Geschwindigkeit.',
  ),
  traegheit: fw(
    'Das Trägheitsgesetz gilt in Inertialsystemen, zum Beispiel im Bezugssystem der Straße. Jede Richtungsänderung eines Körpers erfordert dort eine resultierende Kraft.',
  ),
  schnur: fw(
    'Das Trägheitsgesetz beschreibt das Verhalten eines Körpers, auf den keine resultierende Kraft wirkt. Die Geschwindigkeit ist eine vektorielle Größe mit Betrag und Richtung.',
  ),
  umlauf: fw(
    'Für einen Körper auf einer Kreisbahn muss eine Radialkraft zum Mittelpunkt wirken. Der Ortsfaktor nimmt mit der Höhe über der Erdoberfläche nur langsam ab.',
  ),
  aussagen: fw(
    'Die gleichförmige Kreisbewegung ist eine Bewegung auf einer Kreisbahn mit konstanter Umlaufdauer T. Arbeit wird verrichtet, wenn eine Kraft eine Verschiebung in Kraftrichtung bewirkt.',
  ),
  vergleich: fw(
    'Für Vergleiche setzt man die Faktoren, um die sich Masse, Geschwindigkeit oder Radius ändern, in F_r = m·v²/r ein. Gleiche Größen kürzen sich.',
  ),
  ranking: fw(
    'Die Radialbeschleunigung lässt sich auf mehrere Arten berechnen: a_r = v²/r = ω²·r = 4π²·r/T². Man wählt die Form, für die die Angaben passen, und rechnet alle Werte in m und s um.',
  ),
  kraftarten: fw(
    'Je nach Situation wird die Radialkraft von verschiedenen Kräften geliefert, etwa von einer Seilkraft, einer Reibungskraft oder der Gravitationskraft. Auch eine Resultierende mehrerer Kräfte kann die Radialkraft sein.',
  ),
} as const

const kreis: Topic['generate'] = mixedVariants(
  val({
    key: 'kr-karussell-bahngeschwindigkeit',
    q: 'Ein Kinderkarussell mit dem Radius 4,5 m braucht für einen Umlauf 6,0 s. Mit welcher Bahngeschwindigkeit bewegt sich ein Kind am äußeren Rand? Gib das Ergebnis in m/s an.',
    value: 4.71,
    unit: 'm/s',
    eps: 0.03,
    explanation:
      'In einer Umlaufdauer legt das Kind den Kreisumfang 2π·r zurück. Daher gilt v = 2π·r / T = 2π · 4,5 m / 6,0 s ≈ 4,71 m/s. Die Winkelgeschwindigkeit ist ω = 2π / T ≈ 1,05 1/s, und mit v = ω·r erhält man dasselbe Ergebnis.',
    fachwissen: FW_KREIS.groessen,
  }),
  val({
    key: 'kr-zentrifuge-vielfaches-g',
    q: 'Eine Laborzentrifuge dreht sich mit 3 000 Umdrehungen pro Minute. Eine Probe befindet sich 12 cm von der Drehachse entfernt. Wievielmal so groß wie der Ortsfaktor g = 9,81 m/s² ist die Radialbeschleunigung der Probe? Gib die Zahl an.',
    value: 1207,
    unit: 'mal g',
    eps: 12,
    explanation:
      '3 000 Umdrehungen pro Minute sind 50 Umdrehungen pro Sekunde, also f = 50 Hz und ω = 2π·f ≈ 314 1/s. Die Radialbeschleunigung beträgt a_r = ω²·r = (314 1/s)² · 0,12 m ≈ 11 840 m/s². Geteilt durch 9,81 m/s² sind das etwa 1 207, die Probe erfährt also gut das Tausendfache des Ortsfaktors.',
    fachwissen: FW_KREIS.zentrifuge,
  }),
  val({
    key: 'kr-kurve-nass-hoechsttempo',
    q: 'Ein Pkw fährt durch eine ebene Kurve mit dem Radius 60 m. Auf nasser Fahrbahn beträgt die Haftreibungszahl zwischen Reifen und Straße 0,35. Wie schnell darf er höchstens fahren, ohne wegzurutschen? Rechne mit g = 9,81 m/s² und gib das Ergebnis in km/h an.',
    value: 51.7,
    unit: 'km/h',
    eps: 0.5,
    explanation:
      'Die Haftreibungskraft liefert die Radialkraft, ihr Höchstwert ist μ_H·m·g. Aus m·v²/r = μ_H·m·g folgt v_max = √(μ_H·g·r) = √(0,35 · 9,81 m/s² · 60 m) ≈ 14,4 m/s. Das sind etwa 51,7 km/h. Die Masse des Pkw kürzt sich heraus.',
    fachwissen: FW_KREIS.kurve,
  }),
  val({
    key: 'kr-looping-starthoehe',
    q: 'Ein Wagen startet aus der Ruhe auf einer reibungsfreien Bahn und durchfährt einen senkrechten Looping mit dem Radius 4,0 m. Aus welcher Höhe über dem tiefsten Punkt des Loopings muss er mindestens starten, damit er am obersten Punkt gerade noch auf der Bahn bleibt? Gib das Ergebnis in m an.',
    value: 10,
    unit: 'm',
    eps: 0.1,
    explanation:
      'Am obersten Punkt bleibt der Wagen gerade noch auf der Bahn, wenn die Gewichtskraft allein die Radialkraft liefert: m·g = m·v²/r, also v² = g·r. Die Energieerhaltung liefert m·g·h = m·g·2r + ½·m·v² = m·g·2r + ½·m·g·r. Daraus folgt h = 2,5 · r = 2,5 · 4,0 m = 10 m, unabhängig von der Masse und von g.',
    fachwissen: FW_KREIS.looping,
  }),
  val({
    key: 'kr-eimer-mindestgeschwindigkeit',
    q: 'Ein Eimer mit Wasser wird an einem 0,80 m langen Arm in einem senkrechten Kreis geschwungen. Welche Mindestgeschwindigkeit muss der Eimer am obersten Punkt haben, damit das Wasser nicht herausfällt? Rechne mit g = 9,81 m/s² und gib das Ergebnis in m/s an.',
    value: 2.8,
    unit: 'm/s',
    eps: 0.03,
    explanation:
      'Das Wasser fällt nicht heraus, solange die benötigte Radialkraft m·v²/r mindestens so groß ist wie die Gewichtskraft m·g. Im Grenzfall gilt v² = g·r, also v = √(9,81 m/s² · 0,80 m) ≈ 2,80 m/s. Bei kleinerer Geschwindigkeit ist die Gewichtskraft größer als die benötigte Radialkraft: Das Wasser löst sich dann vom Eimerboden und fällt aus dem Eimer.',
    fachwissen: FW_KREIS.looping,
  }),
  mc({
    key: 'kr-looping-kraefte-oben',
    q: 'Ein Wagen durchfährt einen senkrechten Looping. Am obersten Punkt hat er genau die Mindestgeschwindigkeit, bei der er gerade noch auf der Bahn bleibt. Welche Kräfte wirken dort auf den Wagen?',
    correct: 'Nur die Gewichtskraft; die Schienenkraft ist null, die Gewichtskraft liefert die Radialkraft.',
    wrong: [
      'Die Gewichtskraft nach unten und eine gleich große Schienenkraft nach oben, sie heben sich auf.',
      'Die Gewichtskraft nach unten und die Zentrifugalkraft nach oben, beide halten sich das Gleichgewicht.',
      'Nur die Schienenkraft, denn die Gewichtskraft wirkt nur beim freien Fall.',
    ],
    explanation:
      'Im Grenzfall drückt der Wagen gerade nicht mehr gegen die Schiene, deren Kraft ist also null. Die Gewichtskraft zeigt zum Mittelpunkt des Kreises und ist die einzige Kraft, die dort die Radialkraft m·v²/r liefert. Würde sie sich mit einer gleich großen Kraft aufheben, bliebe der Wagen nicht auf der Kreisbahn. Eine Zentrifugalkraft gibt es im Bezugssystem der Bahn nicht als reale Kraft; sie tritt nur als Scheinkraft im mitdrehenden System auf.',
    fachwissen: FW_KREIS.radial,
  }),
  kraftmesser({
    key: 'kr-kraftmesser-stein-schnur',
    mode: 'set',
    q: 'Ein Stein (0,20 kg) wird an einer Schnur mit eingebautem Kraftmesser auf einer reibungsfreien, waagerechten Tischplatte auf einer Kreisbahn mit dem Radius 0,50 m geführt. Er bewegt sich mit der Bahngeschwindigkeit 3,0 m/s. Stelle am Kraftmesser die Kraft ein, mit der die Schnur an dem Stein zieht.',
    max: 5,
    majorStep: 1,
    minorStep: 0.2,
    value: 3.6,
    explanation:
      'Die Schnurkraft liefert die Radialkraft: F_r = m·v²/r = 0,20 kg · (3,0 m/s)² / 0,50 m = 3,6 N. Die Markierung gehört also auf 3,6 N, drei Abschnitte (je 0,2 N) über die Marke 3.',
    fachwissen: FW_KREIS.kraftmesser,
  }),
  draw({
    key: 'kr-diagramm-radialkraft-v2',
    q: 'Ein Körper (Masse 0,50 kg) bewegt sich auf einer Kreisbahn mit dem Radius 0,25 m. Zeichne die Radialkraft in Abhängigkeit vom Quadrat der Bahngeschwindigkeit für v² von 0 bis 4 m²/s² (x-Achse: v² in m²/s², y-Achse: Radialkraft F in N).',
    xMax: 6,
    yMax: 12,
    segments: [[[0, 0], [4, 8]]],
    solution: 'Strecke von (0|0) nach (4|8)',
    explanation:
      'Aus F = m·v²/r folgt F = (0,50 kg / 0,25 m) · v² = 2 kg/m · v². Die Radialkraft ist proportional zu v², der Graph ist daher eine Ursprungsgerade. Bei v² = 4 m²/s² ist F = 8 N, der Endpunkt liegt also bei (4|8).',
    fachwissen: FW_KREIS.diagramm,
  }),
  mc({
    key: 'kr-kurve-beifahrer-tuer',
    q: 'Ein Pkw fährt auf ebener Straße mit konstantem Tempo durch eine Linkskurve. Der Beifahrer wird dabei gegen die rechte Tür gedrückt. Wie erklärt man das im Bezugssystem der Straße?',
    correct: 'Er bewegt sich aus Trägheit geradeaus weiter; die Tür übt die nötige Radialkraft nach links aus.',
    wrong: [
      'Eine Zentrifugalkraft zieht ihn nach rechts; sie ist eine echte Kraft der Straße.',
      'Der Motor drückt den Beifahrer in der Kurve mit einer Kraft nach rechts.',
      'Die Gewichtskraft des Beifahrers wird in der Kurve nach rechts abgelenkt.',
    ],
    explanation:
      'Ohne eine Kraft würde der Beifahrer geradeaus weiterfahren. Die Autotür drückt ihn deshalb nach links in die Kurve hinein; das ist die Radialkraft, die ihn auf die Kreisbahn zwingt. Er drückt dabei mit gleich großer Kraft nach rechts gegen die Tür (Wechselwirkungsprinzip). Eine reale Zentrifugalkraft gibt es im Bezugssystem der Straße nicht.',
    fachwissen: FW_KREIS.traegheit,
  }),
  mc({
    key: 'kr-schnur-reisst',
    q: 'Ein Stein wird an einer Schnur im waagerechten Kreis geschleudert. Plötzlich reißt die Schnur. In welche Richtung fliegt der Stein unmittelbar danach weiter (Draufsicht, Luftwiderstand und Gewichtskraft vernachlässigt)?',
    correct: 'In Richtung der Bahntangente, also in seiner letzten Bewegungsrichtung.',
    wrong: [
      'Radial nach außen, vom Mittelpunkt des Kreises weg.',
      'Radial nach innen, zum Mittelpunkt des Kreises hin.',
      'Auf einer Kreisbahn mit größerem Radius weiter.',
    ],
    explanation:
      'Nach dem Reißen wirkt keine Radialkraft mehr, die den Stein auf der Kreisbahn hält. Er bewegt sich daher nach dem Trägheitsgesetz geradlinig und gleichförmig weiter, und zwar in der Richtung seiner Bahngeschwindigkeit. Diese zeigt in jedem Punkt der Kreisbahn tangential.',
    fachwissen: FW_KREIS.schnur,
  }),
  mc({
    key: 'kr-iss-schwerelos',
    q: 'Astronauten in der Raumstation ISS (Bahnhöhe etwa 400 km) erscheinen schwerelos, obwohl dort der Ortsfaktor noch etwa 8,7 N/kg beträgt. Wie erklärt man das?',
    correct: 'Die Gravitation liefert die Radialkraft der Kreisbahn: Station und Astronaut fallen gemeinsam um die Erde.',
    wrong: [
      'Ab etwa 400 km Höhe ist die Anziehung der Erde praktisch null.',
      'Im Vakuum des Weltraums gibt es keine Gewichtskraft auf Körper.',
      'Die Station dreht sich um ihre Achse so schnell, dass alles nach außen gedrückt wird.',
    ],
    explanation:
      'Mit v ≈ 7,66 km/s und r ≈ 6 780 km beträgt die Radialbeschleunigung der Station v²/r ≈ 8,65 m/s², fast so viel wie der Ortsfaktor in dieser Höhe. Die Gravitationskraft wirkt also voll und liefert gerade die Radialkraft. Station und Astronaut befinden sich im freien Fall und üben keine Kraft aufeinander aus.',
    fachwissen: FW_KREIS.umlauf,
  }),
  multi({
    key: 'kr-aussagen-gleichfoermig',
    q: 'Welche Aussagen über die gleichförmige Kreisbewegung treffen zu?',
    correct: [
      'Der Betrag der Geschwindigkeit ist konstant, die Richtung ändert sich ständig, der Körper wird also beschleunigt.',
      'Die Radialkraft zeigt zum Mittelpunkt der Kreisbahn.',
      'Die Radialkraft verrichtet keine Arbeit, weil sie senkrecht zur Bewegungsrichtung wirkt; die kinetische Energie bleibt konstant.',
    ],
    wrong: [
      'Die Radialkraft ist eine eigene Kraftart, die zusätzlich zu den übrigen Kräften auftritt.',
      'Wird die Geschwindigkeit bei gleichem Radius verdoppelt, verdoppelt sich auch die Radialkraft.',
      'Ohne Radialkraft bliebe der Körper trotzdem auf der Kreisbahn, weil sein Tempo konstant ist.',
    ],
    explanation:
      'Obwohl der Betrag von v gleich bleibt, ändert sich die Richtung, deshalb gibt es eine Beschleunigung zum Mittelpunkt hin. Die Radialkraft steht senkrecht auf der Bewegung und verrichtet keine Arbeit. Bei doppeltem v vervierfacht sich F_r = m·v²/r, und ohne diese Kraft fliegt der Körper tangential davon.',
    fachwissen: FW_KREIS.aussagen,
  }),
  cause({
    key: 'kr-aenderung-radialkraft',
    q: 'Bei einer gleichförmigen Kreisbewegung ändert sich eine Größe, alle anderen bleiben gleich. Ordne jeder Änderung die Wirkung auf die Radialkraft zu.',
    pairs: [
      ['Die Bahngeschwindigkeit verdoppelt sich.', 'Die Radialkraft wird viermal so groß.'],
      ['Der Radius verdoppelt sich.', 'Die Radialkraft halbiert sich.'],
      ['Die Masse verdoppelt sich.', 'Die Radialkraft verdoppelt sich.'],
      ['Die Bahngeschwindigkeit halbiert sich.', 'Die Radialkraft sinkt auf ein Viertel.'],
    ],
    extra: 'Die Radialkraft bleibt gleich.',
    leftTitle: 'Änderung',
    rightTitle: 'Wirkung auf F_r',
    explanation:
      'Aus F_r = m·v²/r folgt: F_r ist proportional zu m und zu v², aber umgekehrt proportional zu r. Doppeltes v ergibt den Faktor 4, halbes v den Faktor ¼, doppeltes m den Faktor 2 und doppeltes r den Faktor ½. Unverändert bleibt F_r bei keiner dieser Änderungen.',
    fachwissen: FW_KREIS.vergleich,
  }),
  sort({
    key: 'kr-ranking-radialbeschleunigung',
    q: 'Ordne die vier Vorgänge nach der Radialbeschleunigung, beginnend mit der kleinsten.',
    labels: [
      'Erde auf ihrer Bahn um die Sonne (r = 150 Mio. km, T = 31,6 Mio. s)',
      'Mitfahrerin im Karussell (r = 3,0 m, T = 6,0 s)',
      'Pkw in der Kurve (r = 50 m, v = 15 m/s)',
      'Wäsche in der Schleudertrommel (r = 0,25 m, 1 200 Umdrehungen pro Minute)',
    ],
    explanation:
      'Erde: a_r = 4π²·r/T² ≈ 0,006 m/s². Karussell: a_r = 4π²·3,0 m/(6,0 s)² ≈ 3,3 m/s². Pkw: a_r = v²/r = (15 m/s)²/50 m = 4,5 m/s². Schleudertrommel: ω = 2π · 20/s ≈ 126 1/s, also a_r = ω²·r ≈ 3 950 m/s². Die Bahngeschwindigkeit allein sagt nichts, auf den Radius kommt es an.',
    fachwissen: FW_KREIS.ranking,
  }),
  pairs({
    key: 'kr-radialkraft-lieferant',
    q: 'Ordne jeder Kreisbewegung die Kraft zu, die dabei die Radialkraft liefert.',
    pairs: [
      ['Ein Pkw fährt durch eine ebene Kurve.', 'Haftreibungskraft der Reifen auf der Fahrbahn'],
      ['Eine Hammerwerferin schleudert den Hammer im Kreis.', 'Zugkraft des Drahtes'],
      ['Der Mond umläuft die Erde.', 'Gravitationskraft der Erde'],
      ['Ein Sitz am Kettenkarussell schwingt nach außen.', 'Resultierende aus Gewichtskraft und Seilkraft'],
    ],
    extra: 'Zentrifugalkraft nach außen',
    explanation:
      'Der Pkw wird von der Haftreibung auf der Kreisbahn gehalten, der Hammer vom Draht, der Mond von der Gravitation. Beim Kettenkarussell zeigt keine einzelne Kraft zum Mittelpunkt, sondern die Resultierende aus Gewichtskraft und Seilkraft. Eine Zentrifugalkraft liefert in keinem Fall die Radialkraft: Im Inertialsystem ist sie keine reale Kraft, sondern nur eine Scheinkraft im mitdrehenden System.',
    fachwissen: FW_KREIS.kraftarten,
  }),
)

// ─── Szenario-Gruppen und Export ──────────────────────────────────────────────

/**
 * Szenario-Gruppen (Regel 0c): Aufgaben desselben Szenarios teilen eine Content-Identität
 * (contentIds), damit höchstens eine davon in einer Runde vorkommt (uniqueRound.taskContentIds).
 * Die dedupeKeys bleiben verschieden. Jedes Thema behält danach mindestens 12 unabhängige Identitäten.
 */
const SCENARIO_GROUPS: Record<string, string> = {
  // ekin: Wagen unter konstanter Zugkraft; Diagramm und Deutung der Steigung
  'ek-diagramm-wagen-zugkraft': 'szenario-ek-wagen-zugkraft',
  'ek-diagramm-steigung': 'szenario-ek-wagen-zugkraft',
  // epot: Feder-Kennlinie
  'ep-kennlinie-feder-zeichnen': 'szenario-ep-feder-kennlinie',
  'ep-kennlinie-flaeche': 'szenario-ep-feder-kennlinie',
  // kreis: Pkw in der ebenen Kurve (Höchsttempo und Mitfahrer)
  'kr-kurve-nass-hoechsttempo': 'szenario-kr-pkw-kurve',
  'kr-kurve-beifahrer-tuer': 'szenario-kr-pkw-kurve',
  // reibung: Rampe mit Reibung und die beiden Auslauf-Diagramme
  're-rampe-wirkungsgrad': 'szenario-re-rampe',
  're-kraftmesser-rampe-einstellen': 'szenario-re-rampe',
  're-diagramm-schlitten-auslauf': 'szenario-re-es-diagramm',
  're-diagramm-wagen-punkt': 'szenario-re-es-diagramm',
  // kreis: Mindestgeschwindigkeit im senkrechten Kreis
  'kr-looping-starthoehe': 'szenario-kr-looping',
  'kr-looping-kraefte-oben': 'szenario-kr-looping',
  'kr-eimer-mindestgeschwindigkeit': 'szenario-kr-looping',
}

const withScenarioGroups =
  (gen: Topic['generate']): Topic['generate'] =>
  (rng) => {
    const task = gen(rng)
    const short = task.dedupeKey?.startsWith(KEY) ? task.dedupeKey.slice(KEY.length) : undefined
    const group = short ? SCENARIO_GROUPS[short] : undefined
    return group ? { ...task, contentIds: [...(task.contentIds ?? []), `${KEY}${group}`] } : task
  }

export const PHYSIK_J11GK_LB1_NEU_GENERATORS: Record<string, Topic['generate']> = {
  'ph-j11gk-lb1-ekin': withScenarioGroups(ekin),
  'ph-j11gk-lb1-epot': withScenarioGroups(epot),
  'ph-j11gk-lb1-bilanz': withScenarioGroups(bilanz),
  'ph-j11gk-lb1-reibung': withScenarioGroups(reibung),
  'ph-j11gk-lb1-kreis': withScenarioGroups(kreis),
}
