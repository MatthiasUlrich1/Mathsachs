/**
 * Physik Gymnasium Sachsen, JGS 11 Leistungskurs, Lernbereich 5: Krummlinige Bewegungen.
 * Neu-Aufgabenbanken für bisher leere Themen (händisch formuliert; neu: true / released: false,
 * nur für Prüfer und Entwickler sichtbar).
 *
 * Diese Datei liefert Generatoren für alle IDs in PHYSIK_J11LK_LB5_NEU_TOPIC_IDS:
 *
 *   - ph-j11lk-lb5-kreis  Gleichförmige Kreisbewegung (ω, a_z = ω²·r, Herleitung a_z = v²/r, Kurvenüberhöhung)
 *   - ph-j11lk-lb5-wurf   Schräger Wurf (Komponenten, Bahngleichung, Wurfweite, Steighöhe, optimaler Winkel)
 *   - ph-j11lk-lb5-bahn   Bahnkurven (waagerechter Wurf, Überlagerung, Parameterdarstellung, Satellitenbahn)
 *
 * Handgeschriebene Geschwister (physik11lk.ts, laut Gliederung im selben Lernbereich):
 * ph-j11lk-lb5-kurven (Krummlinige Bewegungen: a = v²/r mit ganzzahligen Werten, Richtung der
 * Zentripetalbeschleunigung, Verdopplung von v) und ph-j11lk-lb5-zentripetal. Diese Fragen kommen hier nicht vor.
 *
 * Abgrenzung (nur gelesen, nichts geändert):
 * - Grundkurs-Gegenstücke: physikJ11gkLb1NeuTopics.ts (ph-j11gk-lb1-kreis: Kinderkarussell 4,5 m, Zentrifuge
 *   3 000/min, Pkw in nasser Kurve, Looping, Eimer, Stein an Schnur, ISS), physikJ11gkLb2NeuTopics.ts
 *   (ph-j11gk-lb2-wurf: nur senkrechter Wurf) und physikJ11gkLb4NeuTopics.ts (ph-j11gk-lb4-bahn: Bahnformen
 *   geladener Teilchen). Hier keine gleichen Szenarien, Zahlen oder Fragestämme. Leistungskurs: Winkelgeschwindigkeit
 *   und Vektorkomponenten, Herleitung a_z = v²/r, Kurvenüberhöhung mit Neigungswinkel, schräger Wurf mit
 *   Komponentenzerlegung und Bahngleichung, Parameterdarstellung, Überlagerung (Fluss), Satellitenbahn aus F_G = F_z.
 * - Innerhalb der Oberstufe: physikJ11lkLb9NeuTopics.ts (Kreisbahn im B-Feld) und physikJ11lkLb2NeuTopics.ts (Kräfte):
 *   hier nur Kinematik und Dynamik der Kreis- und Wurfbahnen, keine Lorentzkraft.
 * - Sek I: physikK9Lb3NeuTopics.ts (Bewegungsgesetze), physikK10Lb1nNeuTopics.ts (Newtonsche Gesetze) und
 *   physikK10Lb2NeuTopics.ts (Gravitation, Kepler): Satelliten hier nur mit F_G = F_z und Bahngeschwindigkeit.
 *
 * Konventionen:
 * - Ortsfaktor g = 9,81 m/s² steht in jeder Aufgabe, die ihn braucht (Ausnahme: ausdrücklich genannter Modellwert
 *   g = 10 m/s² bei Gitterpunkt-Aufgaben). Gravitationskonstante und Erdmasse werden als Produkt
 *   G·M_E = 3,986·10¹⁴ m³/s² angegeben. Eingabe ohne Exponenten (mrad/s, mm/s², km/s, km/h, °).
 * - Niveau Leistungskurs 11: Ableitung (v = ds/dt, a = dv/dt) als Änderungsrate, Vektorzerlegung in Komponenten,
 *   Trigonometrie mit dem Taschenrechner, Parameterdarstellungen mit cos und sin nur einsetzen.
 * - Diagramm-Aufgaben nennen die Achsen und die Einheit eines Kästchens (das Gitter beschriftet die Achsen nur
 *   mit x und y).
 * - Fachwissen vor dem Prüfen nennt nie die Antwort (nur Formeln, Begriffe, Denkhilfen); die Erklärung
 *   nach dem Prüfen darf alles nennen.
 * - Szenario-Gruppen (SCENARIO_GROUPS, Regel 0c): Aufgaben mit demselben Datensatz teilen eine
 *   Content-Identität; jedes Thema behält mindestens 12 unabhängige Identitäten.
 *
 * Regeln (docs/PHYSIK-GYM-AUSBAU-PLAN.md, physik-agent-regeln, physik-content-auftrag-p6.md):
 * - Alles bleibt neu: true / released: false; freigegebene Generatoren werden nicht angefasst.
 *   HAND_WRITTEN gewinnt bei Überschneidung.
 * - Mindestens 12 unabhängige Identitäten je Thema, eigener dedupeKey je Aufgabe (Präfix ph:j11lkn:),
 *   Einfachauswahl höchstens 35 %, Rechnen höchstens 50 %.
 * - Prüfen: npx vitest run physikNeuQuality -t "J11LK LB5:"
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
  mixedVariants,
  multiSelectTask,
  numberLineMultiTask,
  pairMatchTask,
  valueTask,
} from './taskHelpers'
import type { Fachwissen, Task, Topic } from './types'

export const PHYSIK_J11LK_LB5_NEU_TOPIC_IDS: readonly string[] = [
  'ph-j11lk-lb5-kreis',
  'ph-j11lk-lb5-wurf',
  'ph-j11lk-lb5-bahn',
]

// ─── Hilfsfunktionen (nur in dieser Datei) ───────────────────────────────────

const K = 'ph:j11lkn:lb5-'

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
      dedupeKey: `${K}${o.key}`,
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
      dedupeKey: `${K}${o.key}`,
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
      dedupeKey: `${K}${o.key}`,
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
      dedupeKey: `${K}${o.key}`,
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
      dedupeKey: `${K}${o.key}`,
      rng,
    })

interface ValueInput {
  key: string
  q: string
  value: number
  unit: string
  explanation: string
  fachwissen: Fachwissen
  /** Absolute Toleranz (Standard: 1 % des Sollwerts). */
  eps?: number
  /** Ganzzahlige Antwort (z. B. Anzahl). */
  integer?: boolean
}

const val =
  (o: ValueInput): Gen =>
  () =>
    valueTask({
      question: o.q,
      answerKind: o.integer ? 'integer' : 'decimal',
      unit: o.unit,
      value: o.value,
      solution: `${de(o.value)} ${o.unit}`,
      explanation: o.explanation,
      fachwissen: o.fachwissen,
      dedupeKey: `${K}${o.key}`,
      eps: o.eps ?? Math.max(Math.abs(o.value) * 0.01, 1e-6),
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
  instruction?: string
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
        dedupeKey: `${K}${o.key}`,
        ...(o.instruction ? { instruction: o.instruction } : {}),
      }),
      o.fachwissen,
    )

interface NlInput {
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
  explanation: string
  fachwissen: Fachwissen
  instruction: string
}

/** Zahlengerade mit mehreren Marken (numberLineMultiTask). */
const nl =
  (o: NlInput): Gen =>
  () =>
    withFw(
      numberLineMultiTask({
        question: o.q,
        min: o.min,
        max: o.max,
        step: o.step,
        labelEvery: o.labelEvery,
        ...(o.snap !== undefined ? { snap: o.snap } : {}),
        ...(o.tolerance !== undefined ? { tolerance: o.tolerance } : {}),
        items: o.items,
        solution: o.solution,
        explanation: o.explanation,
        instruction: o.instruction,
        dedupeKey: `${K}${o.key}`,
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
  instruction?: string
  /** Feste Markierungen im Gitter (z. B. Messpunkte). */
  markers?: Array<{ x: number; y: number; label?: string; color?: string }>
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
      instruction: o.instruction ?? 'Tippe auf den passenden Punkt im Gitter:',
      ...(o.markers ? { markers: o.markers } : {}),
    }),
    fachwissen: o.fachwissen,
    dedupeKey: `${K}${o.key}`,
  })

type Pt = readonly [number, number]

interface DrawPointsInput {
  key: string
  q: string
  xMax: number
  yMax: number
  points: ReadonlyArray<Pt>
  solution: string
  explanation: string
  fachwissen: Fachwissen
  instruction: string
  /** Zellgröße in Pixeln (Standard 32). */
  cell?: number
}

/** Messpunkte in ein Diagramm eintragen (Punkte auf Gitterpunkten). */
const drawPoints =
  (o: DrawPointsInput): Gen =>
  () => {
    const solutionScene: CoordinateScene = {
      xRange: [0, o.xMax],
      yRange: [0, o.yMax],
      cellSize: o.cell ?? 32,
      snap: 'integer',
      objects: o.points.map((p, i) => ({
        id: `p${i + 1}`,
        kind: 'point' as const,
        x: p[0],
        y: p[1],
      })),
    }
    return {
      ...coordinateDrawTask({
        question: o.q,
        solutionScene,
        solution: o.solution,
        explanation: o.explanation,
        allowedTools: ['select', 'point', 'delete'],
        instruction: o.instruction,
        xRange: [0, o.xMax],
        yRange: [0, o.yMax],
        snap: 'integer',
      }),
      fachwissen: o.fachwissen,
      dedupeKey: `${K}${o.key}`,
    }
  }

interface PointInput {
  key: string
  q: string
  x: number
  y: number
  xRange: [number, number]
  yRange: [number, number]
  explanation: string
  fachwissen: Fachwissen
  instruction?: string
  markers?: Array<{ x: number; y: number; label?: string; color?: string }>
}

/** Punkt in einem Gitter mit frei wählbaren Achsenbereichen (auch negative Koordinaten). */
const pointTask =
  (o: PointInput): Gen =>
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
      ...(o.markers ? { markers: o.markers } : {}),
    }),
    fachwissen: o.fachwissen,
    dedupeKey: `${K}${o.key}`,
  })

// ─── 1) Gleichförmige Kreisbewegung ──────────────────────────────────────────

const FW_KR = {
  omega: fw(
    'Die Winkelgeschwindigkeit ω gibt an, welcher Winkel (im Bogenmaß) pro Zeit überstrichen wird: ω = 2π/T. Für die Bahngeschwindigkeit gilt v = ω·r.',
  ),
  erde: fw(
    'Ein Punkt der Erdoberfläche läuft einmal pro Sterntag auf einem Breitenkreis um die Erdachse. Für die Zentripetalbeschleunigung gilt a_z = ω²·r, wobei r der Abstand von der Drehachse ist.',
  ),
  ueberhoehung: fw(
    'Bei einer überhöhten Kurve kippt die Fahrbahn um den Winkel α zur Kurveninnenseite. Die Fahrbahn drückt dann mit der Normalkraft F_N senkrecht zu ihrer Fläche; deren waagerechte Komponente F_N·sin α liefert die Radialkraft, die senkrechte Komponente F_N·cos α trägt die Gewichtskraft.',
  ),
  schiene: fw(
    'Teilt man die waagerechte Gleichung F_N·sin α = m·v²/r durch die senkrechte F_N·cos α = m·g, erhält man einen Zusammenhang zwischen v, r, g und tan α, in dem die Masse nicht mehr vorkommt. Den Neigungswinkel α misst man gegen die Waagerechte, die Geschwindigkeit rechnet man vor dem Einsetzen in m/s um.',
  ),
  kette: fw(
    'Am Sitz eines Kettenkarussells greifen die Gewichtskraft und die Zugkraft der Kette an. Die senkrechte Komponente der Kettenkraft trägt das Gewicht, die waagerechte Komponente liefert die Radialkraft m·ω²·r mit r als Abstand von der Drehachse.',
  ),
  vektor: fw(
    'Die Zentripetalbeschleunigung hat den Betrag a_z = ω²·r. Einen Vektor trägt man als Pfeil ab; die Pfeillänge ergibt sich aus dem Betrag und dem vorgegebenen Maßstab.',
  ),
  scheibe: fw(
    'Bahngeschwindigkeit und Zentripetalbeschleunigung eines Punktes auf einer rotierenden Scheibe hängen von der Winkelgeschwindigkeit und vom Abstand r von der Achse ab: v = ω·r, a_z = ω²·r. Beim Vergleich zweier Punkte prüft man jede Größe einzeln, indem man festhält, was gleich bleibt und was sich ändert.',
  ),
  herleitung: fw(
    'Die Beschleunigung ist die zeitliche Änderung des Geschwindigkeitsvektors, a = Δv/Δt; man bestimmt sie als Differenz zweier Geschwindigkeitsvektoren. Auf einem Kreis mit dem Radius r gilt für den Bogen zum Winkel Δφ (im Bogenmaß) die Länge r·Δφ.',
  ),
  komponenten: fw(
    'Vektoren zerlegt man in Komponenten längs der Koordinatenachsen. Die Beschleunigung ist die zeitliche Änderung der Geschwindigkeit, a = Δv/Δt.',
  ),
  aussagen: fw(
    'In einem Inertialsystem beschreibt man eine Kreisbewegung mit Orts-, Geschwindigkeits- und Beschleunigungsvektor. Die Beschleunigung ist die zeitliche Änderung des Geschwindigkeitsvektors; die Arbeit einer Kraft ergibt sich aus Kraft und Verschiebung als W = F·s·cos φ.',
  ),
  tangential: fw(
    'Die Beschleunigung eines Körpers auf einer Bahn lässt sich in eine Komponente längs der Bahntangente und eine Komponente senkrecht dazu zerlegen. Die Änderung des Geschwindigkeitsbetrags beschreibt die Ableitung dv/dt.',
  ),
  bogenmass: fw(
    'Das Bogenmaß eines Winkels ist das Verhältnis aus Bogenlänge und Radius; eine volle Umdrehung entspricht dem Winkel 2π. Die Winkelgeschwindigkeit ω = Δφ/Δt wird im Bogenmaß pro Sekunde angegeben.',
  ),
  kraefte: fw(
    'Im Inertialsystem treten nur Kräfte auf, die von anderen Körpern ausgeübt werden. Welche Kraft die Radialkraft liefert, bestimmt man durch die Frage, welcher Körper den bewegten Körper zur Mitte hin zieht oder drückt.',
  ),
  formeln: fw(
    'Zwischen Bahngeschwindigkeit, Winkelgeschwindigkeit, Umlaufdauer und Frequenz gelten v = ω·r, ω = 2π/T und f = 1/T. Daraus lassen sich Formeln für a_z mit verschiedenen gegebenen Größen gewinnen.',
  ),
  kurvenwechsel: fw(
    'Die Idealgeschwindigkeit einer überhöhten Kurve ist die Geschwindigkeit, bei der die Radialkraft allein von der Normalkraft der Fahrbahn geliefert wird. Die nötige Radialkraft m·v²/r hängt von Geschwindigkeit und Radius ab, die waagerechte Komponente der Normalkraft vom Neigungswinkel.',
  ),
  radius: fw(
    'Für feste Winkelgeschwindigkeit wächst die Zentripetalbeschleunigung mit dem Abstand von der Achse: a_z = ω²·r. Die Winkelgeschwindigkeit dreht sich aus Umdrehungen pro Zeit mit 2π pro Umdrehung.',
  ),
} as const

const kreis: Topic['generate'] = mixedVariants(
  val({
    key: 'kr-val-riesenrad-omega',
    q: 'Ein Riesenrad mit dem Durchmesser 120 m braucht für eine Umdrehung 30 min. Berechne die Winkelgeschwindigkeit des Rades in mrad/s (1 mrad = 10⁻³ rad).',
    value: 3.49,
    unit: 'mrad/s',
    eps: 0.04,
    explanation:
      'Es ist T = 30 min = 1 800 s. Damit ist ω = 2π/T = 2π/1 800 s ≈ 3,49·10⁻³ rad/s = 3,49 mrad/s. Die Gondeln bewegen sich auf einem Kreis mit r = 60 m, ihre Bahngeschwindigkeit beträgt v = ω·r ≈ 0,21 m/s; die Winkelgeschwindigkeit ist für alle Gondeln gleich.',
    fachwissen: FW_KR.omega,
  }),
  val({
    key: 'kr-val-erde-aequator',
    q: 'Ein Ort am Äquator (Abstand von der Erdachse 6 378 km) läuft in einem Sterntag von 86 164 s einmal um die Erdachse. Berechne die Zentripetalbeschleunigung dieses Ortes in mm/s².',
    value: 33.9,
    unit: 'mm/s²',
    eps: 0.4,
    explanation:
      'Es ist ω = 2π/86 164 s ≈ 7,292·10⁻⁵ rad/s. Damit gilt a_z = ω²·r = (7,292·10⁻⁵ s⁻¹)² · 6,378·10⁶ m ≈ 0,0339 m/s² = 33,9 mm/s². Das ist nur etwa 0,35 % des Ortsfaktors g = 9,81 m/s²; deshalb spürt man die Erddrehung im Alltag kaum.',
    fachwissen: FW_KR.erde,
  }),
  val({
    key: 'kr-val-kurve-winkel',
    q: 'Eine Landstraße soll in einer Kurve mit dem Radius 250 m so überhöht werden, dass Fahrzeuge bei 100 km/h (27,8 m/s) ohne seitliche Reibung durch die Kurve fahren. Welchen Neigungswinkel muss die Fahrbahn haben? Rechne mit g = 9,81 m/s² und gib den Winkel in ° an.',
    value: 17.5,
    unit: '°',
    eps: 0.2,
    explanation:
      'Aus F_N·sin α = m·v²/r und F_N·cos α = m·g folgt tan α = v²/(g·r) = (27,8 m/s)² / (9,81 m/s² · 250 m) ≈ 0,315. Daraus ergibt sich α ≈ 17,5°. Das ist für eine Straße viel; in der Praxis ersetzt Haftreibung einen Teil der Überhöhung.',
    fachwissen: FW_KR.ueberhoehung,
  }),
  val({
    key: 'kr-val-bahn-idealtempo',
    q: 'Eine Schnellbahnkurve mit dem Radius 3 500 m ist um 4,0° überhöht. Mit welcher Geschwindigkeit müssen Züge fahren, damit die Schienen keine seitliche Kraft aufnehmen müssen? Rechne mit g = 9,81 m/s² und gib das Ergebnis in km/h an.',
    value: 176,
    unit: 'km/h',
    eps: 1.5,
    explanation:
      'Aus tan α = v²/(g·r) folgt v = √(g·r·tan α) = √(9,81 m/s² · 3 500 m · tan 4,0°) ≈ √2 401 m²/s² = 49,0 m/s. Mit dem Faktor 3,6 sind das 176 km/h. Die Masse des Zuges kommt in der Rechnung nicht vor.',
    fachwissen: FW_KR.schiene,
  }),
  val({
    key: 'kr-val-kettenkarussell',
    q: 'Beim Kettenkarussell hängen die Ketten (Länge 5,0 m) in 3,0 m Abstand von der Drehachse an einem Ausleger. Im Betrieb schwingen sie gleichmäßig um 30° nach außen aus. Berechne die Umlaufdauer des Karussells. Rechne mit g = 9,81 m/s² und gib das Ergebnis in s an.',
    value: 6.2,
    unit: 's',
    eps: 0.07,
    explanation:
      'Der Sitz bewegt sich auf einem Kreis mit r = 3,0 m + 5,0 m · sin 30° = 5,5 m. Aus F_K·cos α = m·g und F_K·sin α = m·ω²·r folgt ω² = g·tan α / r = 9,81 · 0,5774 / 5,5 s⁻² ≈ 1,030 s⁻², also ω ≈ 1,015 rad/s. Die Umlaufdauer ist T = 2π/ω ≈ 6,2 s.',
    fachwissen: FW_KR.kette,
  }),
  pointTask({
    key: 'kr-click-vektorspitze',
    q: 'Ein Körper läuft gleichförmig gegen den Uhrzeigersinn auf einem Kreis mit r = 5 m um den Ursprung, ω = 2 rad/s. Im Punkt P (3 | 4) setzt der Beschleunigungspfeil an. Markiere seine Spitze. 1 Kästchen entspricht 1 m (Ort) und 2 m/s² (Pfeillänge).',
    x: -3,
    y: -4,
    xRange: [-8, 8],
    yRange: [-8, 8],
    markers: [
      { x: 3, y: 4, label: 'P', color: '#c62828' },
      { x: 0, y: 0, label: 'M', color: '#1565c0' },
    ],
    explanation:
      'Die Zentripetalbeschleunigung hat den Betrag a_z = ω²·r = 4 s⁻² · 5 m = 20 m/s², das sind 10 Kästchen. Sie zeigt von P zum Mittelpunkt M (0 | 0), also in Richtung (−3 | −4)/5. Der Pfeil hat damit die Komponenten (−6 | −8) Kästchen, seine Spitze liegt bei (3 − 6 | 4 − 8) = (−3 | −4), also auf der gegenüberliegenden Seite des Kreises.',
    fachwissen: FW_KR.vektor,
  }),
  bars({
    key: 'kr-bar-scheibe',
    q: 'Auf einer Scheibe, die sich mit der Winkelgeschwindigkeit 10 rad/s dreht, liegen Kleinteile im Abstand 5 cm, 10 cm, 15 cm und 20 cm von der Achse. Stelle die Zentripetalbeschleunigung der vier Teile dar (in m/s²).',
    categories: ['5 cm', '10 cm', '15 cm', '20 cm'],
    data: [5, 10, 15, 20],
    yMax: 20,
    step: 5,
    yLabel: 'a_z in m/s²',
    explanation:
      'Mit a_z = ω²·r und ω² = 100 s⁻² ergibt sich für r = 0,05 m: 5 m/s², für 0,10 m: 10 m/s², für 0,15 m: 15 m/s² und für 0,20 m: 20 m/s². Bei fester Winkelgeschwindigkeit wächst a_z proportional zum Abstand von der Achse.',
    fachwissen: FW_KR.radius,
    instruction: 'Ziehe die Spitze jeder Säule auf die Zentripetalbeschleunigung (in m/s²):',
  }),
  sort({
    key: 'kr-sort-herleitung',
    q: 'Die Formel für die Zentripetalbeschleunigung wird aus der Drehung des Geschwindigkeitsvektors hergeleitet. Bringe die Schritte der Herleitung in die richtige Reihenfolge.',
    labels: [
      'Der Ortsvektor dreht sich in der Zeit Δt um den Winkel Δφ = ω·Δt, der Geschwindigkeitsvektor um denselben Winkel.',
      'Für kleine Winkel ist der Betrag der Geschwindigkeitsänderung |Δv| = v·Δφ.',
      'Die Beschleunigung hat den Betrag |a| = |Δv|/Δt = v·ω.',
      'Mit ω = v/r folgt a_z = v²/r.',
    ],
    explanation:
      'Zuerst stellt man fest, dass sich Orts- und Geschwindigkeitsvektor um denselben Winkel drehen. Für kleine Winkel ist die Sehne Δv gleich dem Bogen v·Δφ. Division durch Δt liefert a = v·ω, und das Einsetzen von ω = v/r führt auf a_z = v²/r (mit v = ω·r auch auf ω²·r).',
    fachwissen: FW_KR.herleitung,
  }),
  mc({
    key: 'kr-mc-komponenten',
    q: 'Ein Körper läuft im Uhrzeigersinn mit konstanter Winkelgeschwindigkeit ω auf einem Kreis (Radius r) um den Ursprung. Im Punkt (0 | r) zeigt seine Geschwindigkeit in +x-Richtung. Welche Komponenten hat seine Beschleunigung dort?',
    correct: 'a_x = 0 und a_y = −ω²·r',
    wrong: ['a_x = −ω²·r und a_y = 0', 'a_x = ω·r und a_y = 0', 'a_x = 0 und a_y = +ω²·r'],
    explanation:
      'Die Beschleunigung zeigt zum Mittelpunkt, vom Punkt (0 | r) aus also in −y-Richtung. Ihr Betrag ist ω²·r, die x-Komponente ist null. Die Komponente −ω²·r in x-Richtung würde zu einem Punkt (r | 0) gehören, ω·r ist der Betrag der Geschwindigkeit, und +ω²·r in y-Richtung würde von der Mitte wegzeigen.',
    fachwissen: FW_KR.komponenten,
  }),
  multi({
    key: 'kr-multi-aussagen',
    q: 'Welche Aussagen gelten für die gleichförmige Kreisbewegung (Betrachtung in einem Inertialsystem)?',
    correct: [
      'Die Beschleunigung hat einen konstanten Betrag, ändert aber ständig ihre Richtung.',
      'Die Geschwindigkeit ist nicht konstant, obwohl ihr Betrag konstant ist.',
      'Die Zentripetalbeschleunigung steht senkrecht auf der Geschwindigkeit und ändert nur deren Richtung.',
    ],
    wrong: [
      'Die Beschleunigung ist null, weil der Betrag der Geschwindigkeit konstant ist.',
      'Die Beschleunigung zeigt in Richtung der Bahntangente.',
      'Die Zentripetalkraft verrichtet Arbeit am Körper, weil sie ihn ständig beschleunigt.',
    ],
    explanation:
      'Die Geschwindigkeit ist ein Vektor; weil sich ihre Richtung ändert, gibt es eine Beschleunigung, obwohl der Betrag gleich bleibt. Diese Beschleunigung zeigt zum Mittelpunkt, steht senkrecht auf v und ändert nur die Richtung; sie wandert mit dem Körper mit. Weil Kraft und Verschiebung senkrecht aufeinander stehen, verrichtet die Zentripetalkraft keine Arbeit, und eine tangentiale Beschleunigung würde den Betrag von v ändern.',
    fachwissen: FW_KR.aussagen,
  }),
  multi({
    key: 'kr-multi-scheibe',
    q: 'Zwei Punkte A und B liegen auf einer starr rotierenden Scheibe, A im Abstand r und B im Abstand 2·r von der Achse. Welche Aussagen vergleichen A und B richtig?',
    correct: [
      'Beide haben dieselbe Winkelgeschwindigkeit.',
      'B hat die doppelte Bahngeschwindigkeit von A.',
      'B hat die doppelte Zentripetalbeschleunigung von A.',
    ],
    wrong: [
      'Beide haben dieselbe Bahngeschwindigkeit.',
      'B hat die doppelte Winkelgeschwindigkeit von A.',
      'B hat die vierfache Zentripetalbeschleunigung von A.',
    ],
    explanation:
      'Bei einem starren Körper überstreichen alle Punkte in gleicher Zeit denselben Winkel, also gilt dasselbe ω. Mit v = ω·r hat B die doppelte Bahngeschwindigkeit, mit a_z = ω²·r ebenfalls die doppelte Zentripetalbeschleunigung. Die vierfache Beschleunigung würde entstehen, wenn sich die Bahngeschwindigkeit bei festem r verdoppelte.',
    fachwissen: FW_KR.scheibe,
  }),
  multi({
    key: 'kr-multi-kraefte-teller',
    q: 'Ein Geldstück liegt auf einem sich gleichförmig drehenden Plattenteller und bewegt sich mit ihm, ohne zu rutschen. Welche Kräfte wirken im Bezugssystem des Raumes auf das Geldstück?',
    correct: [
      'Die Gewichtskraft nach unten.',
      'Die Normalkraft des Tellers nach oben.',
      'Die Haftreibungskraft, die zur Drehachse hin gerichtet ist.',
    ],
    wrong: [
      'Eine Zentrifugalkraft, die von der Drehachse weg gerichtet ist.',
      'Eine Kraft in Bewegungsrichtung, die das Geldstück auf der Kreisbahn hält.',
      'Die Zentripetalkraft als zusätzliche Kraft neben allen anderen.',
    ],
    explanation:
      'Im Inertialsystem wirken Gewichtskraft, Normalkraft und Haftreibung. Die Haftreibung zeigt zur Achse und liefert die Radialkraft; sie ist keine zusätzliche Zentripetalkraft, sondern genau diese. Eine nach außen gerichtete Zentrifugalkraft tritt nur im mitrotierenden Bezugssystem auf, und eine Kraft in Bewegungsrichtung wäre für die gleichförmige Bewegung nicht nötig.',
    fachwissen: FW_KR.kraefte,
  }),
  pairs({
    key: 'kr-pairs-formeln',
    q: 'Die Zentripetalbeschleunigung lässt sich je nach gegebenen Größen verschieden ausdrücken. Ordne jeder Angabe die passende Formel zu.',
    pairs: [
      ['a_z aus Bahngeschwindigkeit v und Radius r', 'v²/r'],
      ['a_z aus Winkelgeschwindigkeit ω und Radius r', 'ω²·r'],
      ['a_z aus Umlaufdauer T und Radius r', '4π²·r/T²'],
      ['a_z aus Frequenz f und Radius r', '4π²·f²·r'],
    ],
    extra: 'v·r²',
    explanation:
      'Aus v = ω·r folgt v²/r = ω²·r. Mit ω = 2π/T wird daraus 4π²·r/T², und mit ω = 2π·f entsteht 4π²·f²·r. Der Ausdruck v·r² hat nicht einmal die Einheit einer Beschleunigung.',
    fachwissen: FW_KR.formeln,
  }),
  cause({
    key: 'kr-cause-kurve',
    q: 'Eine Bahnkurve ist für eine Idealgeschwindigkeit überhöht. Ordne jeder Situation die Folge zu.',
    pairs: [
      [
        'Ein Zug fährt deutlich schneller als die Idealgeschwindigkeit.',
        'Die äußere Schiene muss zusätzlich eine Kraft zur Kurveninnenseite hin aufbringen.',
      ],
      [
        'Ein Zug steht in der überhöhten Kurve still.',
        'Die Gewichtskraft hat eine Komponente zur Kurveninnenseite hin, die von den Schienen aufgefangen wird.',
      ],
      [
        'Dieselbe Kurve wird bei gleichem Neigungswinkel mit doppeltem Radius gebaut.',
        'Die Idealgeschwindigkeit wächst um den Faktor √2.',
      ],
    ],
    extra: 'Die Idealgeschwindigkeit hängt von der Masse des Zuges ab.',
    leftTitle: 'Situation',
    rightTitle: 'Folge',
    explanation:
      'Bei zu hoher Geschwindigkeit reicht die waagerechte Komponente der Normalkraft nicht für die nötige Radialkraft; die äußere Schiene drückt zusätzlich nach innen. Steht der Zug, fehlt die Radialkraft, und die Gewichtskraft zieht ihn hangabwärts nach innen. Wegen v = √(g·r·tan α) wächst die Idealgeschwindigkeit bei doppeltem r um √2. Die Masse kürzt sich heraus.',
    fachwissen: FW_KR.kurvenwechsel,
  }),
  mc({
    key: 'kr-mc-herleitung-grenzwert',
    q: 'Bei der Herleitung von a_z = v²/r betrachtet man die Geschwindigkeitsänderung Δv in einem sehr kurzen Zeitintervall Δt. Warum lässt man Δt gegen null gehen?',
    correct: 'Nur im Grenzfall zeigt Δv genau zum Mittelpunkt, und die Sehne stimmt mit dem Bogen überein.',
    wrong: [
      'Weil der Betrag der Geschwindigkeit nur für unendlich kleine Zeiten konstant bleibt.',
      'Weil sich sonst der Radius der Bahn während des Intervalls merklich verändern würde.',
      'Weil man sonst die Masse des Körpers in der Rechnung mit berücksichtigen müsste.',
    ],
    explanation:
      'Die Beschleunigung ist als Grenzwert von Δv/Δt für Δt → 0 definiert. Nur im Grenzfall zeigt der Vektor Δv genau zum Kreismittelpunkt, und die Näherung Sehne gleich Bogen wird exakt. Der Betrag von v und der Radius sind bei der gleichförmigen Kreisbewegung ohnehin konstant, und die Masse kommt in der Kinematik nicht vor.',
    fachwissen: FW_KR.herleitung,
  }),
  pairs({
    key: 'kr-pairs-winkelgeschwindigkeit',
    q: 'Winkelgeschwindigkeiten gibt man im Bogenmaß pro Sekunde an. Ordne jedem Drehvorgang die passende Winkelgeschwindigkeit zu.',
    pairs: [
      ['Eine Umdrehung pro Sekunde', '2π rad/s'],
      ['Eine Umdrehung in 4 s', 'π/2 rad/s'],
      ['30 Umdrehungen pro Minute', 'π rad/s'],
      ['60° pro Sekunde', 'π/3 rad/s'],
    ],
    extra: 'π/6 rad/s',
    explanation:
      'Eine Umdrehung entspricht 2π. Eine Umdrehung pro Sekunde sind 2π rad/s; eine Umdrehung in 4 s ergeben 2π/4 = π/2 rad/s; 30 Umdrehungen pro Minute sind 0,5 Umdrehungen pro Sekunde, also π rad/s; 60° sind ein Sechstel einer Umdrehung, also 2π/6 = π/3 rad/s. Der Wert π/6 rad/s gehört zu keinem der vier Vorgänge (er entspräche 30° pro Sekunde).',
    fachwissen: FW_KR.bogenmass,
  }),
  mc({
    key: 'kr-mc-tangential',
    q: 'Ein Wagen fährt auf einer Kreisbahn und vergrößert dabei gleichmäßig den Betrag seiner Geschwindigkeit. Wie beschreibt man seine Beschleunigung richtig?',
    correct:
      'Sie hat eine radiale Komponente v²/r zum Mittelpunkt und eine tangentiale Komponente dv/dt; ihr Betrag ist √(a_r² + a_t²).',
    wrong: [
      'Sie zeigt weiterhin genau zum Mittelpunkt; nur ihr Betrag wird größer, weil die Geschwindigkeit wächst.',
      'Sie zeigt in Bahnrichtung, denn die radiale Komponente verschwindet, sobald sich der Betrag von v ändert.',
      'Die tangentiale Komponente ist null, weil die Kraft zum Mittelpunkt stets senkrecht zur Bahn steht.',
    ],
    explanation:
      'Die Richtung der Geschwindigkeit ändert sich weiterhin, das liefert die radiale Komponente a_r = v²/r zum Mittelpunkt. Zusätzlich ändert sich der Betrag der Geschwindigkeit, das liefert die tangentiale Komponente a_t = dv/dt längs der Bahn. Beide stehen senkrecht aufeinander, der Gesamtbetrag folgt aus dem Satz des Pythagoras. Nur bei konstantem Betrag von v ist a_t = 0.',
    fachwissen: FW_KR.tangential,
  }),
)

// ─── 2) Schräger Wurf ────────────────────────────────────────────────────────

const FW_WU = {
  komponenten: fw(
    'Beim schrägen Wurf zerlegt man die Anfangsgeschwindigkeit in v₀x = v₀·cos α und v₀y = v₀·sin α. In x-Richtung bewegt sich der Körper gleichförmig, in y-Richtung gleichmäßig beschleunigt mit −g.',
  ),
  weite: fw(
    'Für die Wurfweite auf ebenem Boden gilt x_w = v₀²·sin(2α)/g. Weil sin(2α) = sin(180° − 2α) ist, gehören zu einer Weite im Allgemeinen zwei Winkel.',
  ),
  hoehe: fw(
    'Landet der Körper tiefer, als er abgeworfen wurde, löst man y(t) = h + v₀y·t − ½·g·t² = 0 nach der positiven Zeit auf und setzt sie in x(t) = v₀x·t ein. Die Anfangskomponenten folgen aus v₀x = v₀·cos α und v₀y = v₀·sin α.',
  ),
  bahngleichung: fw(
    'Löst man x = v₀x·t nach t auf und setzt das Ergebnis in y = v₀y·t − ½·g·t² ein, erhält man die Bahngleichung y(x) = x·tan α − g·x²/(2·v₀²·cos²α). Dabei ist α der Winkel der Anfangsgeschwindigkeit gegen die Waagerechte.',
  ),
  winkel: fw(
    'Bei fester Anfangsgeschwindigkeit ändert sich die Wurfweite mit dem Abwurfwinkel. Für die Weite auf ebenem Boden gilt x_w = v₀²·sin(2α)/g; der Faktor v₀²/g ist für alle Winkel gleich.',
  ),
  scheitel: fw(
    'Im Scheitelpunkt einer Wurfbahn verschwindet eine der beiden Geschwindigkeitskomponenten. Aus der Zeit bis dahin folgen Ort und Höhe des Scheitelpunkts.',
  ),
  positionen: fw(
    'Der Ort eines Wurfkörpers zur Zeit t ist durch x = v₀x·t und y = v₀y·t − ½·g·t² gegeben. Setzt man verschiedene Zeiten ein, erhält man Punkte der Bahn.',
  ),
  aussagen: fw(
    'Die Bewegungen in x- und y-Richtung sind unabhängig voneinander. Beschleunigung und Geschwindigkeit sind Vektoren und müssen getrennt betrachtet werden.',
  ),
  diagramme: fw(
    'Aus x = v₀x·t, y = v₀y·t − ½·g·t² und v_y = v₀y − g·t ergeben sich die Zeitdiagramme der Bewegung. Eine Gerade, eine Parabel oder eine waagerechte Linie sind jeweils typische Formen dieser Funktionen.',
  ),
  aenderung: fw(
    'Wurfweite und Steighöhe hängen von v₀, vom Winkel und vom Ortsfaktor ab: x_w = v₀²·sin(2α)/g und H = v₀²·sin²α/(2g). Man vergleicht zwei Würfe, indem man das Verhältnis dieser Ausdrücke bildet.',
  ),
  ranking: fw(
    'Die Wurfweite auf ebenem Boden ist x_w = v₀²·sin(2α)/g. Zum Vergleich mehrerer Würfe berechnet man diese Größe für jeden einzelnen.',
  ),
  optimum: fw(
    'Die Wurfweite hängt vom Abwurfwinkel ab. Den günstigsten Winkel findet man, indem man die Weite als Funktion des Winkels betrachtet und ihr Maximum bestimmt.',
  ),
  energie: fw(
    'Mit den Energien E_kin = ½·m·v² und E_pot = m·g·h lässt sich der Betrag der Geschwindigkeit in verschiedenen Höhen vergleichen. Dazu betrachtet man, welche Kräfte am Körper Arbeit verrichten.',
  ),
  ausdruecke: fw(
    'Die Anfangsgeschwindigkeit wird in eine waagerechte und eine senkrechte Komponente zerlegt. In x-Richtung ist die Geschwindigkeit konstant, in y-Richtung gilt v_y = v₀y − g·t; Wurfweite und Steighöhe folgen aus x(t) und y(t) zu geeigneten Zeiten.',
  ),
  jaeger: fw(
    'Ohne Luftwiderstand wirkt auf jeden Körper nur die Gewichtskraft, seine Beschleunigung ist g nach unten. Der Ort zur Zeit t folgt aus Anfangsort, Anfangsgeschwindigkeit und der Fallstrecke ½·g·t².',
  ),
  ableitung: fw(
    'Die Geschwindigkeit ist die Ableitung des Ortes nach der Zeit, v = ds/dt, die Beschleunigung die Ableitung der Geschwindigkeit, a = dv/dt. Für x(t) = v₀x·t und y(t) = v₀y·t − ½·g·t² differenziert man jede Komponente einzeln.',
  ),
  luftwiderstand: fw(
    'Der Luftwiderstand wirkt der Bewegung entgegen und wächst mit der Geschwindigkeit. Seine Kraft hat damit eine waagerechte und eine senkrechte Komponente und verändert beide Geschwindigkeitskomponenten.',
  ),
  parabel: fw(
    'Eine Bahnkurve entsteht, wenn man die Zeit aus den Gleichungen für x(t) und y(t) eliminiert. Je nachdem, wie x und y von t abhängen, entstehen Geraden, Parabeln oder andere Kurven.',
  ),
} as const

const wurf: Topic['generate'] = mixedVariants(
  val({
    key: 'wu-val-freistoss-weite',
    q: 'Bei einem Freistoß verlässt der Ball den Boden mit 24 m/s unter einem Winkel von 20° zur Waagerechten. Wie weit fliegt er auf ebenem Boden, wenn man den Luftwiderstand vernachlässigt? Rechne mit g = 9,81 m/s² und gib die Wurfweite in m an.',
    value: 37.7,
    unit: 'm',
    eps: 0.4,
    explanation:
      'Mit der Zerlegung v₀x = 24 m/s · cos 20° ≈ 22,55 m/s und v₀y = 24 m/s · sin 20° ≈ 8,21 m/s folgt die Flugzeit T = 2·v₀y/g ≈ 1,67 s. Die Wurfweite ist x_w = v₀x·T ≈ 37,7 m. Mit der Formel x_w = v₀²·sin(2α)/g = 576 · sin 40° / 9,81 m erhält man dasselbe. In Wirklichkeit bremst der Luftwiderstand den Ball deutlich.',
    fachwissen: FW_WU.komponenten,
  }),
  val({
    key: 'wu-val-schlauch-winkel',
    q: 'Ein Gartenschlauch spritzt Wasser mit 10 m/s aus Bodenhöhe. Der Strahl trifft den ebenen Boden 6,0 m entfernt (Luftwiderstand vernachlässigt). Unter welchem Winkel zur Waagerechten wurde gespritzt, wenn der kleinere der beiden möglichen Winkel gesucht ist? Rechne mit g = 9,81 m/s² und gib den Winkel in ° an.',
    value: 18.0,
    unit: '°',
    eps: 0.2,
    explanation:
      'Aus x_w = v₀²·sin(2α)/g folgt sin(2α) = g·x_w/v₀² = 9,81 · 6,0 / 100 = 0,5886. Damit ist 2α = 36,1° oder 2α = 143,9°, also α = 18,0° (flache Bahn) oder α = 72,0° (steile Bahn). Beide Winkel führen zur gleichen Weite; sie ergänzen sich zu 90°.',
    fachwissen: FW_WU.weite,
  }),
  val({
    key: 'wu-val-kugelstoss-weite',
    q: 'Beim Kugelstoßen verlässt die Kugel die Hand in 2,0 m Höhe mit 13,0 m/s unter 40° zur Waagerechten. Berechne die Stoßweite (waagerechte Entfernung bis zum Auftreffen auf dem Boden) ohne Luftwiderstand. Rechne mit g = 9,81 m/s² und gib das Ergebnis in m an.',
    value: 19.1,
    unit: 'm',
    eps: 0.2,
    explanation:
      'Es ist v₀x = 13,0 · cos 40° ≈ 9,96 m/s und v₀y = 13,0 · sin 40° ≈ 8,36 m/s. Aus 0 = 2,0 + 8,36·t − 4,905·t² folgt t = (8,36 + √(8,36² + 4·4,905·2,0)) / (2·4,905) ≈ 1,92 s. Die Weite ist x = 9,96 m/s · 1,92 s ≈ 19,1 m. Von der Abwurfhöhe aus ist die Kugel länger unterwegs, als wenn sie vom Boden aus gestoßen würde.',
    fachwissen: FW_WU.hoehe,
  }),
  val({
    key: 'wu-val-bahngleichung-hoehe',
    q: 'Ein Ball wird mit 15 m/s unter 30° zur Waagerechten abgeworfen. In welcher Höhe über der Abwurfstelle befindet er sich, nachdem er waagerecht 10 m weit geflogen ist? Rechne mit g = 9,81 m/s² und gib die Höhe in m an.',
    value: 2.87,
    unit: 'm',
    eps: 0.03,
    explanation:
      'Mit der Bahngleichung folgt y = x·tan α − g·x²/(2·v₀²·cos²α) = 10 m · 0,5774 − 9,81 · 100 / (2 · 225 · 0,75) m = 5,774 m − 2,907 m ≈ 2,87 m. Gleichwertig: Die Flugzeit bis x = 10 m ist t = 10 m/(15 m/s · cos 30°) ≈ 0,770 s, und y = 7,5 m/s · 0,770 s − ½ · 9,81 m/s² · (0,770 s)² ≈ 2,87 m.',
    fachwissen: FW_WU.bahngleichung,
  }),
  nl({
    key: 'wu-nl-weiten',
    q: 'Ein Ball wird immer mit v₀ = 15 m/s abgeworfen, aber unter verschiedenen Winkeln. Ordne jedem Abwurfwinkel die Wurfweite auf ebenem Boden zu (ohne Luftwiderstand, g = 9,81 m/s²).',
    min: 0,
    max: 24,
    step: 2,
    labelEvery: 2,
    snap: 0.1,
    tolerance: 0.5,
    items: [
      { id: 'a', label: '15°', value: 11.5 },
      { id: 'b', label: '35°', value: 21.6 },
      { id: 'c', label: '60°', value: 19.9 },
    ],
    solution: '15°: 11,5 m; 35°: 21,6 m; 60°: 19,9 m',
    explanation:
      'Es ist v₀²/g = 225/9,81 m ≈ 22,94 m und x_w = 22,94 m · sin(2α). Für 15° ist sin 30° = 0,5 und x_w ≈ 11,5 m. Für 35° ist sin 70° ≈ 0,940 und x_w ≈ 21,6 m. Für 60° ist sin 120° ≈ 0,866 und x_w ≈ 19,9 m; das ist dieselbe Weite wie bei 30°. Das Maximum liegt bei 45°.',
    fachwissen: FW_WU.winkel,
    instruction: 'Ziehe jeden Winkel auf die zugehörige Wurfweite (in m):',
  }),
  click({
    key: 'wu-click-scheitel',
    q: 'Ein Ball startet im Ursprung mit v₀x = 4 m/s und v₀y = 10 m/s (Modellwert g = 10 m/s², kein Luftwiderstand). Markiere den Scheitelpunkt der Bahn. Waagerechte Achse x: Weite in m, senkrechte Achse y: Höhe in m; ein Kästchen entspricht 1 m.',
    x: 4,
    y: 5,
    xMax: 9,
    yMax: 7,
    markers: [{ x: 0, y: 0, label: 'Start', color: '#1565c0' }],
    explanation:
      'Im Scheitel ist v_y = 0, also t = v₀y/g = 1,0 s. Dann ist x = v₀x·t = 4 m und y = v₀y·t − ½·g·t² = 10 m − 5 m = 5 m. Der Scheitelpunkt liegt bei (4 | 5). Die Bahn ist symmetrisch, der Ball landet nach 2,0 s bei x = 8 m.',
    fachwissen: FW_WU.scheitel,
  }),
  drawPoints({
    key: 'wu-draw-positionen',
    q: 'Ein Ball startet im Ursprung mit v₀x = 6 m/s und v₀y = 15 m/s (Modellwert g = 10 m/s², kein Luftwiderstand). Trage seine Orte zu den Zeiten t = 0, 1 s, 2 s und 3 s als Punkte ein. Waagerechte Achse x: Weite in m, senkrechte Achse y: Höhe in m; ein Kästchen entspricht 1 m.',
    xMax: 18,
    yMax: 12,
    cell: 26,
    points: [
      [0, 0],
      [6, 10],
      [12, 10],
      [18, 0],
    ],
    solution: '(0 | 0), (6 | 10), (12 | 10), (18 | 0)',
    explanation:
      'Es gilt x = 6·t und y = 15·t − 5·t². Für t = 1 s: (6 | 10). Für t = 2 s: x = 12 m, y = 30 − 20 = 10 m. Für t = 3 s: x = 18 m, y = 45 − 45 = 0. Die Punkte bei 1 s und 2 s liegen gleich hoch, weil der Scheitel bei t = 1,5 s liegt.',
    fachwissen: FW_WU.positionen,
    instruction: 'Setze vier Punkte mit dem Punktwerkzeug auf die Gitterpunkte:',
  }),
  multi({
    key: 'wu-multi-aussagen',
    q: 'Welche Aussagen gelten für den schrägen Wurf ohne Luftwiderstand?',
    correct: [
      'Die waagerechte Geschwindigkeitskomponente bleibt konstant.',
      'Im Scheitelpunkt zeigt die Beschleunigung nach unten und hat den Betrag g.',
      'Im Scheitelpunkt ist die Geschwindigkeit nicht null, sie zeigt waagerecht.',
    ],
    wrong: [
      'Im Scheitelpunkt ist die Beschleunigung null, weil sich die Bewegungsrichtung dort umkehrt.',
      'Die Flugzeit auf ebenem Boden hängt von v₀x ab und nicht von v₀y.',
      'Die Bahn des Balls ist ohne Luftwiderstand ein Kreisbogen um den Scheitelpunkt.',
    ],
    explanation:
      'In x-Richtung wirkt keine Kraft, daher bleibt v_x konstant. In y-Richtung wirkt stets die Gewichtskraft, die Beschleunigung ist also auch im Scheitel g nach unten. Dort ist nur v_y null; die Geschwindigkeit zeigt waagerecht. Die Flugzeit auf ebenem Boden ist T = 2·v₀y/g und hängt von v₀y ab; die Bahn ist eine Parabel.',
    fachwissen: FW_WU.aussagen,
  }),
  multi({
    key: 'wu-multi-diagramme',
    q: 'Ein Ball wird schräg abgeworfen (nach oben positiv, kein Luftwiderstand). Welche Aussagen über seine Zeitdiagramme sind richtig?',
    correct: [
      'Das v_x-t-Diagramm ist eine waagerechte Gerade.',
      'Das v_y-t-Diagramm ist eine fallende Gerade mit der Steigung −g.',
      'Das x-t-Diagramm ist eine Gerade durch den Ursprung.',
    ],
    wrong: [
      'Das y-t-Diagramm ist eine Gerade.',
      'Das v_y-t-Diagramm ist eine waagerechte Gerade.',
      'Das x-t-Diagramm ist eine Parabel.',
    ],
    explanation:
      'Die waagerechte Geschwindigkeit ist konstant, also ist v_x(t) waagerecht und x(t) = v₀x·t eine Ursprungsgerade. Die senkrechte Geschwindigkeit v_y = v₀y − g·t fällt linear mit der Steigung −g. Die Höhe y(t) = v₀y·t − ½·g·t² ist eine nach unten geöffnete Parabel, keine Gerade.',
    fachwissen: FW_WU.diagramme,
  }),
  cause({
    key: 'wu-cause-aenderungen',
    q: 'Ein Ball wird unter einem Winkel abgeworfen. Ordne jeder Änderung die Folge für Wurfweite und Steighöhe zu (ohne Luftwiderstand).',
    pairs: [
      [
        'Die Abwurfgeschwindigkeit wird bei gleichem Winkel verdoppelt.',
        'Wurfweite und Steighöhe werden jeweils viermal so groß.',
      ],
      [
        'Der Winkel wird bei gleichem v₀ von 30° auf 60° vergrößert.',
        'Die Wurfweite bleibt gleich, die Steighöhe wird dreimal so groß.',
      ],
      [
        'Derselbe Wurf findet bei einem sechsmal kleineren Ortsfaktor statt.',
        'Wurfweite und Steighöhe werden jeweils sechsmal so groß.',
      ],
    ],
    extra: 'Die Flugzeit bleibt gleich, die Wurfweite wird halb so groß.',
    leftTitle: 'Änderung',
    rightTitle: 'Folge',
    explanation:
      'Beide Größen enthalten v₀², deshalb wirkt eine Verdopplung von v₀ jeweils als Faktor vier. Für 30° und 60° ist sin 60° = sin 120°, die Weite bleibt gleich; die Steighöhe enthält sin²α, und sin²60°/sin²30° = 0,75/0,25 = 3. Da g im Nenner steht, wirkt ein sechsmal kleineres g als Faktor sechs.',
    fachwissen: FW_WU.aenderung,
  }),
  sort({
    key: 'wu-sort-weiten',
    q: 'Vier Bälle werden ohne Luftwiderstand auf ebenem Boden abgeworfen. Ordne die Würfe nach der Wurfweite, beginnend mit der kleinsten.',
    labels: [
      'v₀ = 20 m/s, α = 15°',
      'v₀ = 18 m/s, α = 45°',
      'v₀ = 20 m/s, α = 30°',
      'v₀ = 20 m/s, α = 45°',
    ],
    explanation:
      'Mit x_w = v₀²·sin(2α)/g erhält man etwa 20,4 m (20 m/s, 15°), 33,0 m (18 m/s, 45°), 35,3 m (20 m/s, 30°) und 40,8 m (20 m/s, 45°). Der Winkel allein entscheidet nicht: Die Anfangsgeschwindigkeit geht quadratisch ein, deshalb überholt der Wurf mit 18 m/s bei 45° den mit 20 m/s bei 15°.',
    fachwissen: FW_WU.ranking,
  }),
  mc({
    key: 'wu-mc-optimaler-winkel',
    q: 'Beim Kugelstoßen liegt der beste Abwurfwinkel bei etwa 42° und damit unter 45°. Wie lässt sich das erklären?',
    correct:
      'Die Kugel landet tiefer, als sie startet, und ist länger in der Luft; ein flacherer Winkel nutzt das mit mehr waagerechter Geschwindigkeit aus.',
    wrong: [
      'Beim Abwurf aus der Hand geht Energie verloren, deshalb lohnt sich ein flacherer Winkel mit weniger Höhenverlust.',
      'In 2,0 m Höhe ist die Gewichtskraft kleiner, deshalb genügt ein flacherer Winkel für dieselbe Weite.',
      'Der optimale Winkel ist immer 45°, kleinere Werte entstehen nur durch Messfehler der Wettkampfrichter.',
    ],
    explanation:
      'Für h = 0 liegt das Maximum der Weite bei 45°. Wird die Kugel aus der Höhe h abgeworfen, ist die Flugzeit wegen der zusätzlichen Fallstrecke länger. Dann lohnt es sich, mehr der Geschwindigkeit in die waagerechte Komponente zu legen: tan α_opt = v₀/√(v₀² + 2·g·h). Für v₀ = 13 m/s und h = 2,0 m ist das tan α ≈ 0,90, also α ≈ 42°.',
    fachwissen: FW_WU.optimum,
  }),
  mc({
    key: 'wu-mc-auftreffbetrag',
    q: 'Zwei Kugeln werden aus derselben Höhe mit gleichem Betrag der Anfangsgeschwindigkeit, aber unter verschiedenen Winkeln abgeworfen (ohne Luftwiderstand). Wie vergleichen sich die Beträge der Geschwindigkeiten beim Auftreffen auf dem Boden?',
    correct: 'Beide Beträge sind gleich groß, da die Energiebilanz nur von der Höhe und von v₀ abhängt.',
    wrong: [
      'Die flacher abgeworfene Kugel ist schneller, weil ihre waagerechte Komponente größer ist.',
      'Die steiler abgeworfene Kugel ist schneller, weil sie länger fliegt.',
      'Die steiler abgeworfene Kugel ist langsamer, weil sie im Scheitel stärker abgebremst wird.',
    ],
    explanation:
      'Ohne Luftwiderstand gilt ½·m·v² = ½·m·v₀² + m·g·h, also v = √(v₀² + 2·g·h) für jeden Winkel. Die Richtung der Geschwindigkeit beim Auftreffen ist dagegen verschieden: Je steiler der Abwurf, desto steiler der Auftreffwinkel. Die längere Flugzeit bei steilem Abwurf gleicht sich mit dem Abbremsen im Aufstieg exakt aus.',
    fachwissen: FW_WU.energie,
  }),
  pairs({
    key: 'wu-pairs-ausdruecke',
    q: 'Beim schrägen Wurf (Abwurfgeschwindigkeit v₀, Winkel α, Ortsfaktor g) lassen sich wichtige Größen durch v₀, α und g ausdrücken. Ordne jeder Größe den passenden Ausdruck zu.',
    pairs: [
      ['Waagerechte Anfangskomponente v₀x', 'v₀·cos α'],
      ['Senkrechte Anfangskomponente v₀y', 'v₀·sin α'],
      ['Zeit bis zum Scheitelpunkt', 'v₀·sin α/g'],
      ['Wurfweite auf ebenem Boden', 'v₀²·sin(2α)/g'],
    ],
    extra: 'v₀²·sin²α/g',
    explanation:
      'Die Komponenten folgen aus der Zerlegung der Geschwindigkeit. Im Scheitel ist v_y = v₀·sin α − g·t = 0, also t = v₀·sin α/g. Die Wurfweite ist die waagerechte Geschwindigkeit mal die doppelte Steigzeit: v₀·cos α · 2·v₀·sin α/g = v₀²·sin(2α)/g. Der Ausdruck v₀²·sin²α/g ist das Doppelte der Steighöhe H = v₀²·sin²α/(2g) und gehört zu keiner der vier Größen.',
    fachwissen: FW_WU.ausdruecke,
  }),
  mc({
    key: 'wu-mc-parabel',
    q: 'Warum ist die Bahn eines schräg geworfenen Balls ohne Luftwiderstand eine Parabel?',
    correct: 'Weil x linear und y quadratisch von der Zeit abhängt; nach Eliminieren der Zeit ist y eine quadratische Funktion von x.',
    wrong: [
      'Weil sich die Geschwindigkeit des Balls gleichmäßig ändert und deshalb die Bahn gleichmäßig gekrümmt ist wie ein Kreis.',
      'Weil die Gewichtskraft den Ball ständig zum Abwurfpunkt zurückzieht und die Bahn so zurückbiegt.',
      'Weil x und y beide quadratisch von der Zeit abhängen und sich die Quadrate zu einer Kurve addieren.',
    ],
    explanation:
      'In x-Richtung gilt x = v₀x·t, in y-Richtung y = v₀y·t − ½·g·t². Setzt man t = x/v₀x ein, entsteht y = (v₀y/v₀x)·x − g/(2·v₀x²)·x²; das ist eine Parabel. Die Beschleunigung ist konstant, die Krümmung der Bahn aber nicht; die Gewichtskraft zieht nach unten, nicht zum Abwurfpunkt.',
    fachwissen: FW_WU.parabel,
  }),
  mc({
    key: 'wu-mc-jaeger-affe',
    q: 'Ein Jäger zielt mit einem Gewehr genau auf einen Affen, der in einem Baum hängt, und schießt. Im Moment des Schusses lässt der Affe los und fällt senkrecht herab. Ohne Luftwiderstand ist die Kugel schnell genug, die Senkrechte durch den Affen zu erreichen, bevor dieser den Boden berührt. Was geschieht?',
    correct:
      'Die Kugel trifft den Affen, denn beide liegen zu jeder Zeit um dieselbe Strecke ½·g·t² unter ihrer fallfreien Bahn.',
    wrong: [
      'Die Kugel fliegt über den Affen hinweg, weil dieser aus der Visierlinie heraus nach unten fällt.',
      'Die Kugel trifft nur, wenn der Jäger vorher etwas unterhalb des Affen gezielt hat, um den Fall auszugleichen.',
      'Die Kugel trifft nur bei sehr hoher Anfangsgeschwindigkeit, sonst kommt sie dem fallenden Affen nicht nach.',
    ],
    explanation:
      'Ohne Gewichtskraft würde die Kugel geradlinig auf die Anfangsposition des Affen zufliegen, der Affe bliebe hängen. Mit Gewichtskraft sinken beide in der gleichen Zeit um dieselbe Strecke ½·g·t² unter diese Linien: Die Kugel unter ihre Visierlinie, der Affe unter seinen Ausgangspunkt. Da die Visierlinie durch den Ausgangspunkt des Affen geht, treffen sie sich in der Senkrechten durch den Affen. Wo der Treffpunkt liegt, hängt von v₀ ab; dass getroffen wird, nicht.',
    fachwissen: FW_WU.jaeger,
  }),
  multi({
    key: 'wu-multi-ableitung',
    q: 'Ein Ball wird nach x(t) = v₀·cos α·t und y(t) = v₀·sin α·t − ½·g·t² geworfen (nach oben positiv, kein Luftwiderstand). Welche Aussagen über die Ableitungen nach der Zeit sind richtig?',
    correct: [
      'Die Geschwindigkeitskomponente v_x = dx/dt ist konstant gleich v₀·cos α.',
      'Die Komponente v_y = dy/dt = v₀·sin α − g·t nimmt linear mit der Zeit ab.',
      'Die Beschleunigungskomponenten sind a_x = 0 und a_y = −g.',
    ],
    wrong: [
      'Die Komponente v_x = dx/dt nimmt wie v_y mit der Zeit ab, weil beide Funktionen von t abhängen.',
      'Die Beschleunigungskomponente a_y = d²y/dt² ist gleich v₀·sin α − g·t und wird mit der Zeit kleiner.',
      'Im Scheitelpunkt ist v_y = 0 und deshalb auch die Beschleunigung a_y = 0.',
    ],
    explanation:
      'Aus x(t) = v₀·cos α·t folgt v_x = v₀·cos α, also a_x = 0. Aus y(t) folgt v_y = v₀·sin α − g·t und daraus a_y = dv_y/dt = −g, konstant. Der Ausdruck v₀·sin α − g·t ist die Geschwindigkeit, nicht die Beschleunigung. Im Scheitelpunkt verschwindet nur v_y; die Beschleunigung bleibt −g.',
    fachwissen: FW_WU.ableitung,
  }),
  multi({
    key: 'wu-multi-luftwiderstand',
    q: 'Ein Ball wird schräg abgeworfen, diesmal aber mit Luftwiderstand. Welche Aussagen gelten im Vergleich zum Wurf im Vakuum (gleiche Anfangsgeschwindigkeit und gleicher Winkel)?',
    correct: [
      'Die Wurfweite ist kleiner als im Vakuum, auch bei gleichem Abwurfwinkel.',
      'Die Bahn ist nicht mehr symmetrisch: Der absteigende Ast ist steiler als der aufsteigende.',
      'Die waagerechte Geschwindigkeitskomponente nimmt während des Fluges ab.',
    ],
    wrong: [
      'Die Bahn bleibt eine Parabel, weil die Gewichtskraft weiterhin konstant ist.',
      'Die waagerechte Geschwindigkeitskomponente bleibt konstant, weil der Luftwiderstand nur senkrecht wirkt.',
      'Der Aufstieg dauert genauso lange wie der Fall aus dem Scheitelpunkt bis zur Abwurfhöhe.',
    ],
    explanation:
      'Der Luftwiderstand zeigt der Bewegung entgegen und hat deshalb auch eine waagerechte Komponente: v_x nimmt ab, die Bahn ist keine Parabel mehr und fällt auf der absteigenden Seite steiler ab. Im Aufstieg wirken Gewichtskraft und Luftwiderstand nach unten, im Abstieg wirkt der Luftwiderstand nach oben: Der Aufstieg dauert kürzer als der Abstieg. Die Wurfweite sinkt deutlich.',
    fachwissen: FW_WU.luftwiderstand,
  }),
)

// ─── 3) Bahnkurven ───────────────────────────────────────────────────────────

const FW_BA = {
  tisch: fw(
    'Beim waagerechten Wurf überlagern sich eine gleichförmige Bewegung in x-Richtung und ein freier Fall in y-Richtung. Die Fallzeit bestimmt man allein aus der Fallhöhe: h = ½·g·t².',
  ),
  strahl: fw(
    'Ein Wasserstrahl, der waagerecht aus einem Loch austritt, verhält sich wie ein waagerecht geworfener Körper. Für die Austrittsgeschwindigkeit in der Tiefe h unter der Oberfläche gilt v = √(2·g·h).',
  ),
  reichweite: fw(
    'Das Wasser verlässt das Loch waagerecht mit v = √(2·g·h) und fällt aus der Lochhöhe H − h bis zum Tisch. Die Reichweite ist x = v·t_Fall mit der Fallzeit t_Fall = √(2·(H − h)/g).',
  ),
  fluss: fw(
    'Die Geschwindigkeit des Bootes gegenüber dem Ufer ist die Vektorsumme aus der Geschwindigkeit gegenüber dem Wasser und der Strömungsgeschwindigkeit. Soll das Boot gegenüber ankommen, muss die Komponente längs des Ufers null sein.',
  ),
  pfeil: fw(
    'Einen Geschwindigkeitsvektor trägt man als Pfeil ab, dessen Komponenten die Geschwindigkeiten in x- und y-Richtung sind. Bei nach oben positiver y-Achse gilt für den freien Fall v_y = −g·t.',
  ),
  auftreffwinkel: fw(
    'Der Winkel β der Bahntangente gegen die Waagerechte folgt aus den Geschwindigkeitskomponenten: tan β = |v_y|/v_x. Beim waagerechten Wurf aus der Höhe h ist die senkrechte Komponente beim Auftreffen durch die Fallzeit festgelegt.',
  ),
  flussgrenze: fw(
    'Die Geschwindigkeit des Bootes gegenüber dem Ufer ist die Vektorsumme aus der Geschwindigkeit gegenüber dem Wasser und der Strömungsgeschwindigkeit. Der Betrag der Quergeschwindigkeit folgt aus dem Satz des Pythagoras.',
  ),
  bremsen: fw(
    'Auf einer Kreisbahn um die Erde gilt v = √(G·M/r). Reibung in der dünnen Hochatmosphäre entzieht dem Satelliten Bewegungsenergie; was dann mit dem Bahnradius geschieht, folgt aus der Bedingung, dass die Gravitationskraft die Radialkraft liefert.',
  ),
  satellit: fw(
    'Auf einer Kreisbahn liefert die Gravitationskraft F_G = G·M·m/r² die Radialkraft F_z = m·v²/r. Das Produkt G·M der Zentralmasse ist für die Erde G·M_E = 3,986·10¹⁴ m³/s².',
  ),
  vergleich: fw(
    'Setzt man F_G = F_z, folgt für die Bahngeschwindigkeit v = √(G·M/r). Bahnen mit größerem Radius haben bei gleicher Zentralmasse eine andere Geschwindigkeit als Bahnen mit kleinem Radius.',
  ),
  wurfpunkte: fw(
    'Beim waagerechten Wurf aus der Höhe H gilt x = v₀·t und y = H − ½·g·t². Mit verschiedenen Zeiten t erhält man Punkte der Bahnkurve, die man im Diagramm einträgt.',
  ),
  masse: fw(
    'Bei Bahnen im Gravitationsfeld taucht die Masse des umlaufenden Körpers sowohl in der Gravitationskraft als auch in der Trägheit auf. Ob sie das Ergebnis beeinflusst, zeigt der Vergleich der beiden Terme.',
  ),
  ellipse: fw(
    'Eine Parameterdarstellung beschreibt eine Bahn durch x(t) und y(t). Eliminiert man den Parameter t, erhält man die Bahngleichung; dabei hilft die Beziehung cos²φ + sin²φ = 1.',
  ),
  parameter: fw(
    'Bei einer Parameterdarstellung (x(t), y(t)) erhält man die Bahn, indem man den Parameter t eliminiert. Die Form der Funktionen x(t) und y(t) bestimmt die Gestalt der Kurve.',
  ),
  satellitAenderung: fw(
    'Aus F_G = F_z folgt v = √(G·M/r), und die Umlaufdauer ist T = 2π·r/v. Man vergleicht zwei Bahnen, indem man das Verhältnis der Ausdrücke bildet.',
  ),
  kreisbahn: fw(
    'Die Kreisbewegung mit dem Radius R und der Winkelgeschwindigkeit ω lässt sich durch r(t) = R·(cos ωt, sin ωt) darstellen. Geschwindigkeit und Beschleunigung ergeben sich durch Ableiten nach der Zeit.',
  ),
  ueberlagerung: fw(
    'Bei einer Überlagerung von Bewegungen behandelt man Geschwindigkeiten und Ortsänderungen als Vektoren. Zerlegt man sie in Komponenten, lässt sich jede Richtung für sich untersuchen.',
  ),
  gleichzeitig: fw(
    'Die Fallzeit aus der Höhe h ohne Anfangsgeschwindigkeit nach unten folgt aus h = ½·g·t². Für jede Richtung zählt, welche Kräfte in dieser Richtung wirken.',
  ),
} as const

const bahn: Topic['generate'] = mixedVariants(
  val({
    key: 'ba-val-tisch-weite',
    q: 'Eine Stahlkugel rollt mit 1,5 m/s über eine Tischplatte und verlässt sie an der Kante. Der Tisch ist 0,90 m hoch. In welcher waagerechten Entfernung von der Tischkante trifft die Kugel den Boden (ohne Luftwiderstand)? Rechne mit g = 9,81 m/s² und gib das Ergebnis in cm an.',
    value: 64.3,
    unit: 'cm',
    eps: 0.7,
    explanation:
      'Die Fallzeit folgt aus der Fallhöhe: t = √(2·h/g) = √(2·0,90/9,81) s ≈ 0,428 s. In dieser Zeit legt die Kugel waagerecht x = v·t = 1,5 m/s · 0,428 s ≈ 0,643 m = 64,3 cm zurück. Die Bahnkurve ist eine halbe Parabel mit dem Scheitel an der Tischkante.',
    fachwissen: FW_BA.tisch,
  }),
  val({
    key: 'ba-val-strahl-weite',
    q: 'Aus einem Behälter (Wasserhöhe 1,00 m über dem Tisch) tritt Wasser durch ein Loch 0,30 m unter der Oberfläche waagerecht aus. Wie weit vom Behälter trifft der Strahl den Tisch (ohne Luftwiderstand)? Rechne mit g = 9,81 m/s² und gib das Ergebnis in cm an.',
    value: 91.7,
    unit: 'cm',
    eps: 1,
    explanation:
      'Die Austrittsgeschwindigkeit ist v = √(2·g·h) = √(2·9,81·0,30) m/s ≈ 2,43 m/s. Das Loch liegt 0,70 m über dem Tisch, die Fallzeit beträgt t = √(2·0,70/9,81) s ≈ 0,378 s. Damit ist x = 2,43 m/s · 0,378 s ≈ 0,917 m = 91,7 cm. Kürzer: x = 2·√(h·(H − h)) = 2·√(0,30·0,70) m ≈ 0,917 m.',
    fachwissen: FW_BA.strahl,
  }),
  mc({
    key: 'ba-mc-strahl-maximum',
    q: 'Ein Behälter (Wasserhöhe 1,00 m über dem Tisch) hat Löcher in 0,10 m, 0,50 m und 0,90 m Tiefe unter der Wasseroberfläche. Das Wasser tritt waagerecht mit v = √(2·g·h) aus und fällt auf den Tisch. Welches Loch liefert die größte Reichweite?',
    correct: 'Das Loch in 0,50 m Tiefe, weil dort Geschwindigkeit und Fallzeit zusammen die größte Reichweite ergeben.',
    wrong: [
      'Das tiefste Loch in 0,90 m Tiefe, weil dort die Austrittsgeschwindigkeit am größten ist.',
      'Das oberste Loch in 0,10 m Tiefe, weil dort das Wasser am längsten fällt.',
      'Alle drei Löcher liefern dieselbe Reichweite, weil die Fallbeschleunigung gleich ist.',
    ],
    explanation:
      'Die Reichweite ist x = 2·√(h·(H − h)). Für h = 0,10 m und 0,90 m ergibt sich jeweils 2·√0,09 m = 0,60 m, für h = 0,50 m dagegen 2·√0,25 m = 1,00 m. Das Produkt h·(H − h) wird für h = H/2 am größten: Ein tiefes Loch hat hohe Geschwindigkeit, aber kurze Fallzeit; ein hohes Loch lange Fallzeit, aber kleine Geschwindigkeit.',
    fachwissen: FW_BA.reichweite,
  }),
  val({
    key: 'ba-val-fluss-gegenueber',
    q: 'Ein Boot (Eigengeschwindigkeit 2,5 m/s relativ zum Wasser) soll einen 140 m breiten Fluss mit der Strömungsgeschwindigkeit 1,5 m/s so überqueren, dass es genau gegenüber ankommt. Wie lange dauert die Überfahrt? Gib die Zeit in s an.',
    value: 70,
    unit: 's',
    eps: 1,
    explanation:
      'Das Boot muss gegen die Strömung anpeilen: sin β = 1,5/2,5 = 0,6, also β ≈ 36,9° gegen die Senkrechte. Seine Geschwindigkeit quer zur Strömung ist dann √(2,5² − 1,5²) m/s = 2,0 m/s. Die Überfahrt dauert t = 140 m / 2,0 m/s = 70 s. Würde man senkrecht zum Ufer steuern, ginge die Überfahrt in 56 s schneller, das Boot käme aber 84 m weiter flussabwärts an.',
    fachwissen: FW_BA.fluss,
  }),
  pointTask({
    key: 'ba-click-wurf-geschwindigkeit',
    q: 'Ein Ball wird vom Dach eines Hauses mit v₀ = 5 m/s waagerecht abgeworfen (Modellwert g = 10 m/s², kein Luftwiderstand). Der Geschwindigkeitspfeil wird mit seinem Anfang im Ursprung abgetragen. Markiere die Spitze des Pfeils 1,2 s nach dem Abwurf. Waagerechte Achse: v_x in m/s, senkrechte Achse: v_y in m/s (nach oben positiv); ein Kästchen entspricht 1 m/s.',
    x: 5,
    y: -12,
    xRange: [0, 8],
    yRange: [-13, 1],
    markers: [{ x: 0, y: 0, label: 'Anfang', color: '#1565c0' }],
    explanation:
      'Waagerecht bleibt v_x = 5 m/s. Senkrecht gilt v_y = −g·t = −10 m/s² · 1,2 s = −12 m/s (nach unten). Die Pfeilspitze liegt bei (5 | −12). Der Betrag der Geschwindigkeit ist √(5² + 12²) m/s = 13 m/s, der Pfeil schließt mit der Waagerechten den Winkel arctan(12/5) ≈ 67° ein.',
    fachwissen: FW_BA.pfeil,
  }),
  val({
    key: 'ba-val-geo-geschwindigkeit',
    q: 'Ein geostationärer Satellit umkreist die Erde auf einer Kreisbahn mit dem Radius 42 164 km. Die Gravitationskraft liefert die Radialkraft; es gilt G·M_E = 3,986·10¹⁴ m³/s². Berechne seine Bahngeschwindigkeit in km/s.',
    value: 3.07,
    unit: 'km/s',
    eps: 0.04,
    explanation:
      'Aus G·M·m/r² = m·v²/r folgt v = √(G·M/r) = √(3,986·10¹⁴ / 4,2164·10⁷) m/s ≈ 3 075 m/s ≈ 3,07 km/s. Die Umlaufdauer T = 2π·r/v ≈ 86 165 s ist dann ein Sterntag; der Satellit bleibt über demselben Punkt des Äquators.',
    fachwissen: FW_BA.satellit,
  }),
  nl({
    key: 'ba-nl-satelliten',
    q: 'Drei Satelliten umkreisen die Erde auf Kreisbahnen: ein erdnaher Satellit (Bahnradius 7 000 km), ein Navigationssatellit (26 560 km) und ein geostationärer Satellit (42 164 km). Ordne jedem die Bahngeschwindigkeit in km/s zu (G·M_E = 3,986·10¹⁴ m³/s²).',
    min: 2,
    max: 8,
    step: 1,
    labelEvery: 1,
    snap: 0.01,
    tolerance: 0.15,
    items: [
      { id: 'a', label: 'LEO', value: 7.55 },
      { id: 'b', label: 'Navi', value: 3.87 },
      { id: 'c', label: 'GEO', value: 3.07 },
    ],
    solution: 'erdnah: 7,55 km/s; Navigationssatellit: 3,87 km/s; geostationär: 3,07 km/s',
    explanation:
      'Mit v = √(G·M/r) ergibt sich für r = 7 000 km: 7,55 km/s, für r = 26 560 km: 3,87 km/s und für r = 42 164 km: 3,07 km/s. Je weiter außen die Bahn liegt, desto langsamer ist der Satellit; die Geschwindigkeit nimmt mit der Wurzel des Radius ab, nicht linear.',
    fachwissen: FW_BA.vergleich,
    instruction: 'Ziehe jede Bahn auf die zugehörige Geschwindigkeit (in km/s):',
  }),
  drawPoints({
    key: 'ba-draw-wurfpunkte',
    q: 'Ein Körper wird von einem 45 m hohen Turm mit 4 m/s waagerecht abgeworfen (Modellwert g = 10 m/s², kein Luftwiderstand). Trage seine Orte zu den Zeiten t = 0, 1 s, 2 s und 3 s als Punkte ein. Waagerechte Achse x: Weite in Einheiten von 4 m, senkrechte Achse y: Höhe über dem Boden in Einheiten von 5 m.',
    xMax: 3,
    yMax: 10,
    points: [
      [0, 9],
      [1, 8],
      [2, 5],
      [3, 0],
    ],
    solution: '(0 | 9), (1 | 8), (2 | 5), (3 | 0)',
    explanation:
      'Es gilt x = 4 m/s · t und y = 45 m − 5 m/s² · t². Für t = 0, 1, 2, 3 s ergibt sich (0 m | 45 m), (4 m | 40 m), (8 m | 25 m) und (12 m | 0 m). In den Einheiten des Gitters sind das (0 | 9), (1 | 8), (2 | 5) und (3 | 0). Die Fallstrecken wachsen wie 1 : 3 : 5, während die waagerechten Abstände gleich bleiben.',
    fachwissen: FW_BA.wurfpunkte,
    instruction: 'Setze vier Punkte mit dem Punktwerkzeug auf die Gitterpunkte:',
  }),
  mc({
    key: 'ba-mc-satellit-masse',
    q: 'Zwei Satelliten mit den Massen 500 kg und 2 000 kg umkreisen die Erde auf derselben Kreisbahn. Wie vergleichen sich ihre Bahngeschwindigkeiten?',
    correct: 'Sie sind gleich groß, weil sich die Masse des Satelliten aus Gravitationskraft und Radialkraft herauskürzt.',
    wrong: [
      'Der schwerere Satellit ist schneller, weil die Gravitationskraft der Erde auf ihn größer ist.',
      'Der schwerere Satellit ist langsamer, weil er mehr Trägheit besitzt und schwerer zu beschleunigen ist.',
      'Der leichtere Satellit muss schneller sein, damit die Erde ihn überhaupt auf der Bahn halten kann.',
    ],
    explanation:
      'Aus G·M·m/r² = m·v²/r folgt v = √(G·M/r); die Masse m des Satelliten kürzt sich weg. Die Gravitationskraft ist auf den schweren Satelliten zwar größer, aber er braucht wegen seiner größeren Trägheit auch eine größere Radialkraft. Beide Effekte heben sich genau auf.',
    fachwissen: FW_BA.masse,
  }),
  mc({
    key: 'ba-mc-parameter-ellipse',
    q: 'Welche Parameterdarstellung beschreibt eine Ellipse mit den Halbachsen 4 m (in x-Richtung) und 2 m (in y-Richtung)?',
    correct: 'x(t) = 4 m · cos(ω·t) und y(t) = 2 m · sin(ω·t)',
    wrong: [
      'x(t) = 4 m · cos(ω·t) und y(t) = 4 m · cos(ω·t)',
      'x(t) = 4 m/s · t und y(t) = 2 m/s² · t²',
      'x(t) = 4 m · cos(ω·t) und y(t) = 2 m · sin(2·ω·t)',
    ],
    explanation:
      'Aus x/4 m = cos(ω·t) und y/2 m = sin(ω·t) folgt (x/4 m)² + (y/2 m)² = 1, die Gleichung einer Ellipse. Die zweite Darstellung beschreibt wegen x = y eine Gerade, die dritte eine Parabel und die vierte eine liegende Acht, weil y doppelt so schnell oszilliert wie x.',
    fachwissen: FW_BA.ellipse,
  }),
  pairs({
    key: 'ba-pairs-parameter',
    q: 'Bahnkurven lassen sich durch Parameterdarstellungen beschreiben. Ordne jeder Darstellung die zugehörige Bahnform zu.',
    pairs: [
      ['x = v·t und y = H − ½·g·t²', 'Parabel (waagerechter Wurf)'],
      ['x = R·cos(ω·t) und y = R·sin(ω·t)', 'Kreis um den Ursprung'],
      ['x = v·t und y = 0', 'Gerade (gleichförmige Bewegung)'],
      ['x = A·cos(ω·t) und y = 0', 'Hin- und Herbewegung auf einer Strecke'],
    ],
    extra: 'Hyperbel',
    explanation:
      'Beim waagerechten Wurf ist x linear und y quadratisch in t: eine halbe Parabel. Cosinus und Sinus mit gleichem Radius führen wegen cos² + sin² = 1 auf einen Kreis. Ist y = 0 und x wächst linear, entsteht eine Gerade. Bleibt y = 0 und schwankt x mit cos(ω·t), pendelt der Körper zwischen −A und +A hin und her. Eine Hyperbel kommt in keiner der vier Darstellungen vor.',
    fachwissen: FW_BA.parameter,
  }),
  cause({
    key: 'ba-cause-satellit',
    q: 'Ein Satellit umkreist einen Zentralkörper auf einer Kreisbahn. Ordne jeder Änderung die Folge zu.',
    pairs: [
      [
        'Der Bahnradius wird verdoppelt (gleiche Zentralmasse).',
        'Die Bahngeschwindigkeit sinkt auf das 1/√2-Fache.',
      ],
      [
        'Die Masse des Satelliten wird verdoppelt (gleiche Bahn).',
        'Bahngeschwindigkeit und Umlaufdauer bleiben unverändert.',
      ],
      [
        'Die Masse des Zentralkörpers wird vervierfacht (gleicher Bahnradius).',
        'Die Bahngeschwindigkeit verdoppelt sich.',
      ],
    ],
    extra: 'Die Umlaufdauer halbiert sich.',
    leftTitle: 'Änderung',
    rightTitle: 'Folge',
    explanation:
      'Aus v = √(G·M/r) folgt: Bei doppeltem Radius sinkt v auf 1/√2, bei vierfacher Zentralmasse steigt v auf das Doppelte, und die Masse des Satelliten kommt nicht vor. Die Umlaufdauer T = 2π·r/v verlängert sich bei doppeltem Radius um den Faktor 2·√2; sie halbiert sich in keinem der drei Fälle.',
    fachwissen: FW_BA.satellitAenderung,
  }),
  multi({
    key: 'ba-multi-kreisbahn-parameter',
    q: 'Ein Körper bewegt sich nach r(t) = R·(cos ωt, sin ωt). Welche Aussagen gelten?',
    correct: [
      'Der Betrag der Geschwindigkeit ist konstant gleich R·ω.',
      'Die Beschleunigung ist a = −ω²·r(t) und zeigt zum Mittelpunkt.',
      'Der Geschwindigkeitsvektor steht in jedem Zeitpunkt senkrecht auf dem Ortsvektor.',
    ],
    wrong: [
      'Die Beschleunigung ist null, weil der Betrag von r konstant ist.',
      'Die Beschleunigung zeigt in Richtung der Geschwindigkeit.',
      'Der Betrag der Geschwindigkeit ist R·ω², weil die Beschleunigung ω²·R beträgt.',
    ],
    explanation:
      'Die Ableitung nach der Zeit liefert v = R·ω·(−sin ωt, cos ωt) mit dem Betrag R·ω und dem Skalarprodukt v·r = 0. Nochmaliges Ableiten ergibt a = −R·ω²·(cos ωt, sin ωt) = −ω²·r. Die Beschleunigung ist also nicht null, sondern zeigt zum Mittelpunkt, und der Betrag der Geschwindigkeit ist R·ω, nicht R·ω².',
    fachwissen: FW_BA.kreisbahn,
  }),
  multi({
    key: 'ba-multi-ueberlagerung',
    q: 'Welche Aussagen zur Überlagerung von Bewegungen (waagerechter Wurf, Boot im Fluss) sind richtig?',
    correct: [
      'Die Teilbewegungen laufen unabhängig voneinander ab; ihre Ortsänderungen werden vektoriell addiert.',
      'Beim waagerechten Wurf hängt die Fallzeit nicht von der waagerechten Geschwindigkeit ab.',
      'Steuert ein Boot senkrecht zur Strömung, hängt die Überfahrtzeit nicht von der Strömungsgeschwindigkeit ab.',
    ],
    wrong: [
      'Die Strömung verkürzt die Überfahrtzeit, weil sie das Boot zusätzlich vorantreibt.',
      'Die Geschwindigkeiten der Teilbewegungen addieren sich als Beträge, auch wenn sie senkrecht aufeinander stehen.',
      'Bei waagerechtem Abschuss fällt der schnellere Körper langsamer.',
    ],
    explanation:
      'Nach dem Prinzip der ungestörten Überlagerung laufen die Teilbewegungen getrennt ab. Die Fallzeit bei waagerechtem Wurf bestimmt nur die Fallhöhe, die Überfahrtzeit nur die Quergeschwindigkeit des Bootes. Die Strömung treibt das Boot nur flussabwärts. Senkrecht zueinander stehende Geschwindigkeiten addiert man vektoriell, die Beträge nach dem Satz des Pythagoras.',
    fachwissen: FW_BA.ueberlagerung,
  }),
  mc({
    key: 'ba-mc-gleichzeitig-fallen',
    q: 'Zwei gleiche Kugeln verlassen gleichzeitig eine Tischkante: Kugel A fällt senkrecht herab, Kugel B wird mit 2 m/s waagerecht abgeschossen. Was gilt für das Auftreffen auf dem Boden (ohne Luftwiderstand)?',
    correct: 'Beide treffen gleichzeitig auf, weil die senkrechte Bewegung nicht von der waagerechten abhängt.',
    wrong: [
      'Kugel B trifft später auf, weil sie auf ihrer Bahn einen längeren Weg zurücklegen muss.',
      'Kugel B trifft früher auf, weil sie durch die waagerechte Geschwindigkeit insgesamt schneller ist.',
      'Kugel A trifft zuerst auf, weil Kugel B in der Waagerechten ständig abgebremst wird.',
    ],
    explanation:
      'In senkrechter Richtung fallen beide Kugeln mit derselben Beschleunigung g aus derselben Höhe, die Fallzeit t = √(2·h/g) ist für beide gleich. Die waagerechte Geschwindigkeit von B verändert nur, wie weit sie fliegt. Ohne Luftwiderstand gibt es keine Kraft, die B in der Waagerechten abbremst.',
    fachwissen: FW_BA.gleichzeitig,
  }),
  mc({
    key: 'ba-mc-auftreffwinkel',
    q: 'Zwei Bälle rollen mit 3,0 m/s und mit 6,0 m/s waagerecht über die oberste Stufe einer hohen Treppe hinaus und fallen auf den Boden (ohne Luftwiderstand). Wie vergleichen sich ihre Auftreffwinkel gegen die Waagerechte?',
    correct:
      'Der schnellere Ball trifft flacher auf, denn seine senkrechte Geschwindigkeit ist gleich, die waagerechte aber doppelt so groß.',
    wrong: [
      'Beide treffen unter demselben Winkel auf, weil sie aus derselben Höhe fallen und dieselbe Fallzeit haben.',
      'Der schnellere Ball trifft steiler auf, weil er mit der größeren Geschwindigkeit am Boden ankommt.',
      'Der langsamere Ball trifft flacher auf, weil er weniger weit fliegt und deshalb sanfter landet.',
    ],
    explanation:
      'Die Fallzeit ist für beide gleich, also ist auch v_y = g·t beim Auftreffen gleich. Der Auftreffwinkel folgt aus tan β = |v_y|/v_x; bei doppeltem v_x ist tan β nur halb so groß, der Winkel also kleiner. Der Betrag der Geschwindigkeit ist beim schnelleren Ball zwar größer, die Richtung wird aber flacher.',
    fachwissen: FW_BA.auftreffwinkel,
  }),
  multi({
    key: 'ba-multi-fluss-starke-stroemung',
    q: 'Ein Boot fährt mit 1,5 m/s relativ zum Wasser auf einem Fluss, dessen Strömung 2,0 m/s beträgt. Welche Aussagen sind richtig?',
    correct: [
      'Das Boot kann keinen Kurs wählen, mit dem es genau gegenüber ankommt.',
      'Bei senkrechtem Kurs zum Ufer hat die Geschwindigkeit gegenüber dem Ufer den Betrag 2,5 m/s.',
      'Bei jedem Kurs wird das Boot flussabwärts versetzt, weil die Strömung schneller ist als das Boot.',
    ],
    wrong: [
      'Mit einem Kurs schräg gegen die Strömung kommt das Boot genau gegenüber an, die Fahrt dauert nur länger.',
      'Bei senkrechtem Kurs beträgt die Geschwindigkeit gegenüber dem Ufer 0,5 m/s, weil sich die Beträge subtrahieren.',
      'Bei senkrechtem Kurs braucht das Boot wegen der Strömung länger für die Überfahrt als im stehenden Wasser.',
    ],
    explanation:
      'Für ein Ankommen gegenüber müsste 1,5 m/s · sin β = 2,0 m/s gelten, also sin β > 1: unmöglich. Die Komponente längs des Ufers ist 2,0 m/s − 1,5 m/s · sin β ≥ 0,5 m/s, das Boot treibt immer ab. Bei senkrechtem Kurs stehen die Geschwindigkeiten senkrecht aufeinander: √(1,5² + 2,0²) m/s = 2,5 m/s. Die Überfahrtzeit hängt nur von der Quergeschwindigkeit ab und ist so lang wie im stehenden Wasser.',
    fachwissen: FW_BA.flussgrenze,
  }),
  mc({
    key: 'ba-mc-satellit-bremsen',
    q: 'Ein Satellit läuft annähernd kreisförmig in 300 km Höhe und wird durch Reibung in der dünnen Hochatmosphäre ständig leicht abgebremst. Was folgt daraus für seinen Bahnradius und seine Bahngeschwindigkeit?',
    correct:
      'Der Bahnradius nimmt ab, und die Bahngeschwindigkeit wird dabei größer, weil v = √(G·M/r) bei kleinerem r wächst.',
    wrong: [
      'Der Bahnradius nimmt ab, und die Bahngeschwindigkeit wird ebenfalls kleiner, weil die Reibung ihn bremst.',
      'Der Bahnradius bleibt gleich, nur die Bahngeschwindigkeit sinkt, bis der Satellit schließlich stillsteht.',
      'Der Bahnradius nimmt zu, weil der abgebremste Satellit von der Erde weniger stark angezogen wird.',
    ],
    explanation:
      'Die Reibung entzieht dem Satelliten Energie; er sinkt auf eine Bahn mit kleinerem Radius. Auf jeder Kreisbahn gilt v = √(G·M/r), also ist v bei kleinerem r größer. Die Reibungsarbeit wird aus der potenziellen Energie bestritten, die beim Absinken stärker abnimmt, als die kinetische Energie zunimmt. Der Satellit wird also nicht langsamer, sondern schneller, bis er in dichtere Luftschichten gerät.',
    fachwissen: FW_BA.bremsen,
  }),
)

// ─── Export ──────────────────────────────────────────────────────────────────

/** Aufgaben mit demselben Szenario oder Datensatz teilen eine Content-Identität (höchstens eine pro Runde). */
const SCENARIO_GROUPS: Record<string, string> = {
  // kreis: überhöhte Kurve (tan α = v²/(g·r))
  [`${K}kr-val-kurve-winkel`]: 'j11lk-lb5-szenario-ueberhoehung',
  [`${K}kr-val-bahn-idealtempo`]: 'j11lk-lb5-szenario-ueberhoehung',
  [`${K}kr-cause-kurve`]: 'j11lk-lb5-szenario-ueberhoehung',
  // kreis: Herleitung von a_z = v²/r
  [`${K}kr-sort-herleitung`]: 'j11lk-lb5-szenario-herleitung-az',
  [`${K}kr-mc-herleitung-grenzwert`]: 'j11lk-lb5-szenario-herleitung-az',
  // kreis: Punkte auf der rotierenden Scheibe
  [`${K}kr-bar-scheibe`]: 'j11lk-lb5-szenario-scheibe',
  [`${K}kr-multi-scheibe`]: 'j11lk-lb5-szenario-scheibe',
  // wurf: Kugelstoßen
  [`${K}wu-val-kugelstoss-weite`]: 'j11lk-lb5-szenario-kugelstossen',
  [`${K}wu-mc-optimaler-winkel`]: 'j11lk-lb5-szenario-kugelstossen',
  // bahn: Wasserstrahl aus dem Behälter
  [`${K}ba-val-strahl-weite`]: 'j11lk-lb5-szenario-ausflussstrahl',
  [`${K}ba-mc-strahl-maximum`]: 'j11lk-lb5-szenario-ausflussstrahl',
  // bahn: geostationärer Satellit und Vergleich der drei Bahnen
  [`${K}ba-val-geo-geschwindigkeit`]: 'j11lk-lb5-szenario-satellit-bahnen',
  [`${K}ba-nl-satelliten`]: 'j11lk-lb5-szenario-satellit-bahnen',
  // bahn: Masse des Satelliten spielt keine Rolle
  [`${K}ba-mc-satellit-masse`]: 'j11lk-lb5-szenario-satellit-masse',
  [`${K}ba-cause-satellit`]: 'j11lk-lb5-szenario-satellit-masse',
}

const withScenarioGroups =
  (gen: Topic['generate']): Topic['generate'] =>
  (rng) => {
    const task = gen(rng)
    const group = task.dedupeKey ? SCENARIO_GROUPS[task.dedupeKey] : undefined
    return group ? { ...task, contentIds: [...(task.contentIds ?? []), group] } : task
  }

export const PHYSIK_J11LK_LB5_NEU_GENERATORS: Record<string, Topic['generate']> = {
  'ph-j11lk-lb5-kreis': withScenarioGroups(kreis),
  'ph-j11lk-lb5-wurf': withScenarioGroups(wurf),
  'ph-j11lk-lb5-bahn': withScenarioGroups(bahn),
}
