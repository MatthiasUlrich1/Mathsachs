/**
 * Physik Gymnasium Sachsen, JGS 11 Leistungskurs, Lernbereich 4: Modellbildung und Simulation.
 * Neu-Aufgabenbanken für bisher leere Themen (händisch formuliert; neu: true / released: false,
 * nur für Prüfer und Entwickler sichtbar).
 *
 * Diese Datei liefert Generatoren für alle IDs in PHYSIK_J11LK_LB4_NEU_TOPIC_IDS:
 *
 *   - ph-j11lk-lb4-annahmen    Modellannahmen formulieren und begründen (Federpendel, Rakete, Stab, Hefekultur)
 *   - ph-j11lk-lb4-grenzen     Gültigkeitsgrenzen erkennen, Abweichungen deuten (Kleinwinkelnäherung, Kapazität, Dämpfung)
 *   - ph-j11lk-lb4-simulation  Simulation und Experiment vergleichen, Parameter anpassen (δ, r, λ, Ausflusszahl)
 *   - ph-j11lk-lb4-numerisch   Numerische Schritte (Einblick: Euler-Verfahren, Schrittweite, Stabilität)
 *
 * Handgeschriebenes Geschwister (physik11lk.ts, laut Gliederung im selben Lernbereich):
 * ph-j11lk-lb4-modell (Modellbildung und Simulation: Reibung vernachlässigen, Punktmasse, Sinn von
 * Modellen, Abweichungen als Hinweis auf Modellgrenzen). Diese Fragen kommen hier nicht vor.
 *
 * Abgrenzung (nur gelesen, nichts geändert):
 * - Grundkurs-Gegenstück: kein gleichnamiges Thema. Der Dateiname physikJ11gkLb4NeuTopics.ts gehört zu
 *   „Geladene Teilchen in Feldern“; thematisch nah ist physikJ11gkLbwNeuTopics.ts (ph-j11gk-lbw-messen-modell:
 *   Euler beim Fall mit a = g − k·v, Kaffee-Abkühlung, Rampe mit reibungsfreiem Modell, Fallschirm-
 *   Endgeschwindigkeit, Hooke-Grenze, Fallzeiten-Mittelwert). Hier keine gleichen Szenarien, Zahlen oder
 *   Fragestämme. Leistungskurs-Kontexte: Federpendel mit Dämpfung und Federmasse, Raketenstart mit
 *   Massenabnahme, Wärmeleitung einer Stange (stationär und schrittweise), Hefekultur (Wachstum, Kapazität),
 *   Behälter mit Ausflussloch, Fadenpendel (Kleinwinkelnäherung); Ableitung, e-Funktion und ln nur einsetzen.
 * - Innerhalb der Oberstufe: physikJ11lkLb3NeuTopics.ts (ph-j11lk-lb3p-modell, -luftreibung: Luftreibung,
 *   Kaffeefilter, Tischtennisball, Hagelkorn; reibungsfrei gegen mit Reibung aus Messdaten) und
 *   physikJ11lkLbwNeuTopics.ts: hier Modellannahmen, Gültigkeit, Parameteranpassung und Numerik, dort Messdaten.
 * - Sek I: physikK9Lb4NeuTopics.ts, physikK10Lb5NeuTopics.ts (Praktikum, Modellvorstellungen).
 *
 * Konventionen:
 * - Ortsfaktor g = 9,81 m/s² steht in jeder Aufgabe, die ihn braucht; c = 3,00·10⁸ m/s wird nicht gebraucht.
 * - Niveau Leistungskurs 11: Ableitung als Änderungsrate, Differenzengleichungen (Δx = v·Δt, Δv = a·Δt), e-Funktion
 *   und ln (nur einsetzen), Lösungsansätze (gegeben, prüfen). Das explizite Euler-Verfahren benutzt jeweils die
 *   Werte am Anfang des Zeitschritts (x_neu = x + v·Δt, v_neu = v + a(x)·Δt). Keine Herleitung von Differenzialgleichungen.
 * - Eingabe ohne Exponenten (m/s², %, mm/s², Einheiten in der Aufgabe); Toleranz etwa 1 % des Sollwerts.
 * - Diagramm-Aufgaben nennen, welche Größe waagerecht und welche senkrecht aufgetragen ist (das Gitter
 *   beschriftet die Achsen nur mit x und y) und welcher Einheit ein Kästchen entspricht.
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
 * - Prüfen: npx vitest run physikNeuQuality -t "J11LK LB4:"
 */
import type { Rng } from '../lib/rng'
import { generateCoordinateSceneSvg, type CoordinateScene } from '../lib/coordinateScene'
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

export const PHYSIK_J11LK_LB4_NEU_TOPIC_IDS: readonly string[] = [
  'ph-j11lk-lb4-annahmen',
  'ph-j11lk-lb4-grenzen',
  'ph-j11lk-lb4-simulation',
  'ph-j11lk-lb4-numerisch',
]

// ─── Hilfsfunktionen (nur in dieser Datei) ───────────────────────────────────

const K = 'ph:j11lkn:lb4-'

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

/** Bild der Messpunkte (ohne Lösungsgerade) für Zeichenaufgaben. */
const dataPointsSvg = (xMax: number, yMax: number, pts: ReadonlyArray<Pt>, cell = 32): string =>
  generateCoordinateSceneSvg({
    xRange: [0, xMax],
    yRange: [0, yMax],
    cellSize: cell,
    snap: 'integer',
    objects: pts.map((p, i) => ({
      id: `d${i}`,
      kind: 'point' as const,
      x: p[0],
      y: p[1],
      color: '#c62828',
    })),
  })

interface DrawLineInput {
  key: string
  q: string
  xMax: number
  yMax: number
  /** Messpunkte, die als Bild über dem Zeichenfeld stehen. */
  data: ReadonlyArray<Pt>
  /** Zwei Gitterpunkte der Ausgleichsgeraden. */
  line: readonly [Pt, Pt]
  solution: string
  explanation: string
  fachwissen: Fachwissen
}

/** Ausgleichsgerade zeichnen: Gerade durch zwei Gitterpunkte (beliebige Gitterpunkte auf der Geraden gelten). */
const drawLine =
  (o: DrawLineInput): Gen =>
  () => {
    const solutionScene: CoordinateScene = {
      xRange: [0, o.xMax],
      yRange: [0, o.yMax],
      cellSize: 32,
      snap: 'integer',
      objects: [
        {
          id: 'g1',
          kind: 'line',
          x1: o.line[0][0],
          y1: o.line[0][1],
          x2: o.line[1][0],
          y2: o.line[1][1],
        },
      ],
    }
    return {
      ...coordinateDrawTask({
        question: o.q,
        solutionScene,
        solution: o.solution,
        explanation: o.explanation,
        allowedTools: ['select', 'line', 'delete'],
        instruction: 'Zeichne die Gerade mit dem Linienwerkzeug durch zwei Gitterpunkte:',
        visualContent: dataPointsSvg(o.xMax, o.yMax, o.data),
        xRange: [0, o.xMax],
        yRange: [0, o.yMax],
        snap: 'integer',
        tol: 0.06,
      }),
      fachwissen: o.fachwissen,
      dedupeKey: `${K}${o.key}`,
    }
  }

interface DrawSegInput {
  key: string
  q: string
  xMax: number
  yMax: number
  segments: ReadonlyArray<readonly [Pt, Pt]>
  solution: string
  explanation: string
  fachwissen: Fachwissen
  instruction: string
}

/** Strecken in ein Diagramm zeichnen (Endpunkte auf Gitterpunkten). */
const drawSeg =
  (o: DrawSegInput): Gen =>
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
        instruction: o.instruction,
        xRange: [0, o.xMax],
        yRange: [0, o.yMax],
        snap: 'integer',
      }),
      fachwissen: o.fachwissen,
      dedupeKey: `${K}${o.key}`,
    }
  }


// ─── 1) Modellannahmen formulieren und begründen ─────────────────────────────

const FW_AN = {
  modell: fw(
    'Ein Modell besteht aus einem Ansatz für die wirkenden Kräfte oder Flüsse und aus bewusst getroffenen Vereinfachungen. Die Formel T = 2π·√(m/D) ist das Ergebnis der Bewegungsgleichung m·a = F_res für einen Körper der Masse m an einer Feder der Federkonstanten D.',
  ),
  rakete: fw(
    'Für den senkrechten Start gilt die Bewegungsgleichung m(t)·a = F_Schub − m(t)·g. Die Masse m(t) ergibt sich aus der Startmasse abzüglich der bis dahin verbrauchten Treibstoffmasse.',
  ),
  stab: fw(
    'Wärme fließt von der warmen zur kalten Stelle. Der Wärmestrom durch einen Körper hängt von der Temperaturdifferenz, vom Querschnitt, von der Länge und vom Stoff ab.',
  ),
  folgen: fw(
    'Ein Modell sagt nur das voraus, was in seinen Annahmen steckt. Lässt man eine Kraft weg, fehlt sie auch in der Vorhersage; setzt man eine Kraft an, bestimmt ihr Ansatz die Form der berechneten Kurve.',
  ),
  exponentiell: fw(
    'Bei exponentiellem Wachstum vervielfacht sich eine Größe in gleichen Zeitabschnitten um denselben Faktor. Dabei vergleicht man jeweils die Werte zu Beginn und am Ende eines Abschnitts.',
  ),
  federmasse: fw(
    'Eine mitschwingende Feder trägt zur trägen Masse bei: Bei gleichmäßig verteilter Federmasse m_F schwingt effektiv die Masse m + m_F/3 mit. Die Schwingungsdauer wächst mit der Wurzel der schwingenden Masse.',
  ),
  waermestrom: fw(
    'Im stationären Fall gilt für den Wärmestrom durch einen Stab P = λ·A·ΔT/L; dabei ist A der Querschnitt, L die Länge und ΔT die Temperaturdifferenz zwischen den Enden. Für die Umrechnung gilt 1 cm² = 10⁻⁴ m².',
  ),
  wachstum: fw(
    'Ein Wachstumsmodell wird durch eine Gleichung für die Änderungsrate dN/dt festgelegt. Die Lösung N(t) = N₀·e^(r·t) gehört zu einer ganz bestimmten Annahme über diese Rate.',
  ),
  profil: fw(
    'Im stationären Zustand ist der Wärmestrom an jeder Stelle des Stabes gleich groß. Daraus folgt für einen Stab mit konstantem Querschnitt und konstanter Leitfähigkeit ein bestimmter Verlauf der Temperatur längs des Stabes.',
  ),
  gravitation: fw(
    'Die Gravitationsfeldstärke nimmt mit dem Abstand r vom Erdmittelpunkt ab: g(r) = G·M/r². Das Verhältnis zweier Ortsfaktoren ergibt sich deshalb aus dem umgekehrten Quadrat der Abstände.',
  ),
  punktmasse: fw(
    'Die Punktmasse ist eine Idealisierung: Der Körper wird auf seinen Schwerpunkt reduziert, in dem seine gesamte Masse liegt. Ob das zulässig ist, hängt von der betrachteten Bewegung ab.',
  ),
  leitfaehigkeit: fw(
    'Mit der Wärmeleitfähigkeit λ beschreibt man, wie gut ein Stoff Wärme leitet; sie ist eine Materialeigenschaft. Wärme fließt immer in Richtung abnehmender Temperatur.',
  ),
  hefe: fw(
    'Jede Wachstumsannahme legt fest, wovon die Änderung einer Population abhängt. Begrenzende Größen wie Nährstoffmenge oder Platz gehen nur dann in die Vorhersage ein, wenn sie im Modell vorkommen.',
  ),
  masse: fw(
    'Verbraucht ein Körper Masse mit der konstanten Rate μ, gilt für seine Masse m(t) = m₀ − μ·t. Im Diagramm lassen sich Anfangs- und Endwert als Punkte eintragen.',
  ),
  fadenpendel: fw(
    'Modelle werden an Idealfällen formuliert und liefern nur dort exakte Aussagen. Bei jeder Gleichung lohnt es sich zu fragen, welche Näherung beim Aufstellen benutzt wurde.',
  ),
} as const

const annahmen: Topic['generate'] = mixedVariants(
  mc({
    key: 'an-mc-feder-annahmen',
    q: 'Für ein Federpendel (Körper 0,30 kg, Federkonstante 12 N/m) wird die Schwingungsdauer mit T = 2π·√(m/D) berechnet. Welche Annahme muss dafür gelten?',
    correct: 'Die Rückstellkraft wächst proportional zur Auslenkung, und Reibung wird vernachlässigt.',
    wrong: [
      'Die Rückstellkraft bleibt konstant, und die Reibung wächst proportional zur Geschwindigkeit.',
      'Die Schwingungsdauer wächst mit der Amplitude, deshalb wird eine feste Amplitude vorausgesetzt.',
      'Die Rückstellkraft ist proportional zur Geschwindigkeit, und die Reibung bleibt vernachlässigbar.',
    ],
    explanation:
      'Aus m·a = −D·x folgt die harmonische Schwingung mit T = 2π·√(m/D). Dafür muss die Rückstellkraft proportional zur Auslenkung sein (Hookesches Gesetz), und es darf keine weitere Kraft wie Reibung wirken. Eine konstante Rückstellkraft ergäbe keine Schwingung dieser Form, und die Schwingungsdauer ist im Modell gerade unabhängig von der Amplitude. Mit den Werten ergibt sich T = 2π·√(0,30/12) s ≈ 0,99 s.',
    fachwissen: FW_AN.modell,
  }),
  val({
    key: 'an-val-rakete-a100',
    q: 'Eine Rakete startet senkrecht. Modellannahmen: konstante Schubkraft 36 MN, konstanter Treibstoffmassenstrom 12 t/s, konstanter Ortsfaktor g = 9,81 m/s², kein Luftwiderstand. Die Startmasse beträgt 2 400 t. Berechne die Beschleunigung der Rakete 100 s nach dem Start. Gib sie in m/s² an.',
    value: 20.2,
    unit: 'm/s²',
    eps: 0.1,
    explanation:
      'Nach 100 s sind 12 t/s · 100 s = 1 200 t Treibstoff verbrannt, die Restmasse beträgt 1 200 t = 1,2·10⁶ kg. Die resultierende Kraft ist F − m·g, also a = F/m − g = 36·10⁶ N / 1,2·10⁶ kg − 9,81 m/s² = 30,0 m/s² − 9,81 m/s² ≈ 20,2 m/s². Zu Beginn wäre a nur 15,0 − 9,81 ≈ 5,2 m/s². Weil die Masse im Modell abnimmt, wächst a, obwohl die Schubkraft konstant bleibt.',
    fachwissen: FW_AN.rakete,
  }),
  multi({
    key: 'an-multi-stab',
    q: 'Die Temperaturverteilung in einem Metallstab (Länge 0,50 m), dessen Enden auf 100 °C und 20 °C gehalten werden, soll mit dem Modell „Wärmestrom P = λ·A·ΔT/L“ beschrieben werden. Welche Annahmen stecken in diesem Modell?',
    correct: [
      'Die Seitenfläche des Stabes ist wärmeisoliert, die Wärme fließt nur in Längsrichtung.',
      'Der Zustand ist stationär: Die Temperaturen ändern sich nicht mehr mit der Zeit.',
      'Die Wärmeleitfähigkeit λ ist entlang des Stabes konstant.',
    ],
    wrong: [
      'Der Stab gibt über seine Seitenfläche gleichmäßig Wärme an die Luft ab.',
      'Die Wärmeleitfähigkeit steigt vom heißen zum kalten Ende linear an.',
      'Die Querschnittsfläche nimmt von einem Ende zum anderen gleichmäßig ab.',
    ],
    explanation:
      'Das Modell P = λ·A·ΔT/L beschreibt einen eindimensionalen, stationären Wärmestrom durch einen Stab mit konstantem Querschnitt und konstanter Leitfähigkeit. Es verlangt, dass die Wärme nur längs des Stabes fließt (seitlich isoliert), dass sich die Temperaturen nicht mehr ändern und dass λ und A überall gleich sind. Wärmeabgabe über die Seitenfläche oder ein veränderlicher Querschnitt würden den Wärmestrom entlang des Stabes verändern.',
    fachwissen: FW_AN.stab,
  }),
  cause({
    key: 'an-cause-feder-folgen',
    q: 'Ein Federpendel wird mit verschiedenen Modellannahmen berechnet. Ordne jeder Annahme die Folge für die berechnete Bewegung zu.',
    pairs: [
      [
        'Die Reibung wird im Modell vernachlässigt.',
        'Die berechnete Amplitude bleibt für alle Zeiten konstant.',
      ],
      [
        'Die Dämpfungskraft wird proportional zur Geschwindigkeit angesetzt (F = −b·v).',
        'Die berechnete Amplitude nimmt exponentiell mit der Zeit ab.',
      ],
      [
        'Die Masse der Feder wird vernachlässigt.',
        'Die berechnete Schwingungsdauer ist etwas kürzer als die gemessene.',
      ],
    ],
    extra: 'Die berechnete Schwingungsdauer wächst mit der Amplitude.',
    leftTitle: 'Annahme im Modell',
    rightTitle: 'Folge für die Vorhersage',
    explanation:
      'Ohne Reibung gibt es keinen Energieverlust, die Amplitude bleibt konstant. Eine Dämpfungskraft F = −b·v entzieht der Schwingung in jeder Periode einen festen Bruchteil ihrer Amplitude; das führt auf eine exponentielle Abnahme. Eine mitschwingende Feder vergrößert die wirksame Masse, deshalb ist die wahre Schwingungsdauer etwas größer als der Wert ohne Federmasse. Eine Abhängigkeit der Schwingungsdauer von der Amplitude steckt in keiner dieser Annahmen.',
    fachwissen: FW_AN.folgen,
  }),
  bars({
    key: 'an-bar-hefe',
    q: 'Eine Hefekultur enthält zu Beginn 100 000 Zellen. Modell: Die Zellzahl verdoppelt sich in jeder Stunde, Nährstoffe und Platz sind unbegrenzt. Stelle die vom Modell vorhergesagte Zellzahl nach 0, 1, 2, 3 und 4 Stunden dar.',
    categories: ['0 h', '1 h', '2 h', '3 h', '4 h'],
    data: [100, 200, 400, 800, 1600],
    yMax: 1600,
    step: 100,
    yLabel: 'Zellen in Tausend',
    explanation:
      'Verdopplung pro Stunde: 100 → 200 → 400 → 800 → 1 600 (Tausend Zellen). Die Säulen steigen nicht gleichmäßig, jede ist doppelt so hoch wie die vorige. Die Vorhersage gilt nur, solange Nahrung und Platz nicht knapp werden; nach 10 Stunden wären es im Modell bereits mehr als 100 Millionen Zellen.',
    fachwissen: FW_AN.exponentiell,
    instruction: 'Ziehe die Spitze jeder Säule auf die vorhergesagte Zellzahl (in Tausend):',
  }),
  nl({
    key: 'an-nl-federmasse',
    q: 'Ein Federpendel (Körper 0,200 kg) wird mit T = 2π·√(m/D) berechnet; die Masse m_F der Feder bleibt dabei unberücksichtigt. Tatsächlich schwingt ein Drittel der Federmasse mit. Ordne jeder Federmasse zu, um wie viel Prozent die wirkliche Schwingungsdauer größer ist als die berechnete.',
    min: 0,
    max: 10,
    step: 1,
    labelEvery: 2,
    snap: 0.1,
    items: [
      { id: 'a', label: '18 g', value: 1.5 },
      { id: 'b', label: '60 g', value: 4.9 },
      { id: 'c', label: '120 g', value: 9.5 },
    ],
    solution: '18 g: 1,5 %; 60 g: 4,9 %; 120 g: 9,5 %',
    explanation:
      'Wirksam ist m_eff = 0,200 kg + m_F/3. Das Verhältnis der Schwingungsdauern ist √(m_eff/m). Für 18 g: √(0,206/0,200) ≈ 1,015 (1,5 %). Für 60 g: √(0,220/0,200) ≈ 1,049 (4,9 %). Für 120 g: √(0,240/0,200) ≈ 1,095 (9,5 %). Je schwerer die Feder im Vergleich zum Körper, desto weniger darf man sie vernachlässigen.',
    fachwissen: FW_AN.federmasse,
    instruction: 'Ziehe jede Federmasse auf die Prozentzahl, um die die Schwingungsdauer zu klein berechnet wird:',
  }),
  val({
    key: 'an-val-stab-p',
    q: 'Ein Aluminiumstab (Wärmeleitfähigkeit λ = 235 W/(m·K)) hat die Querschnittsfläche 2,0 cm² und die Länge 0,50 m. Seine Enden werden auf 100 °C und 20 °C gehalten, die Seitenfläche ist isoliert, der Zustand ist stationär. Berechne den Wärmestrom durch den Stab in W.',
    value: 7.5,
    unit: 'W',
    eps: 0.08,
    explanation:
      'P = λ·A·ΔT/L = 235 W/(m·K) · 2,0·10⁻⁴ m² · 80 K / 0,50 m ≈ 7,5 W. Dabei wurde 2,0 cm² = 2,0·10⁻⁴ m² umgerechnet. Der Wert gilt nur im Modell: Gäbe der Stab seitlich Wärme ab, würde der Wärmestrom entlang des Stabes abnehmen.',
    fachwissen: FW_AN.waermestrom,
  }),
  mc({
    key: 'an-mc-population',
    q: 'Für eine Hefekultur in einem Reagenzglas wird das Modell N(t) = N₀·e^(r·t) mit konstanter Wachstumsrate r verwendet. Welche Annahme steckt in diesem Modell?',
    correct: 'Die Wachstumsrate pro Zelle bleibt konstant, unabhängig von der Zellzahl.',
    wrong: [
      'Die Zellzahl ändert sich pro Zeit um einen festen Betrag, unabhängig von N.',
      'Die Wachstumsrate pro Zelle sinkt, sobald die Nährlösung knapper wird.',
      'Jede Zelle teilt sich genau einmal und stirbt danach ab, ohne sich zu vermehren.',
    ],
    explanation:
      'N(t) = N₀·e^(r·t) löst die Gleichung dN/dt = r·N. Die Änderungsrate ist also proportional zum Bestand: Jede Zelle trägt mit demselben Anteil r zum Wachstum bei. Ein fester Zuwachs pro Zeit würde ein lineares Wachstum ergeben, eine sinkende Rate bei knapper Nahrung gehört zu einem Modell mit begrenzter Kapazität.',
    fachwissen: FW_AN.wachstum,
  }),
  click({
    key: 'an-click-stab-profil',
    q: 'Ein 40 cm langer, seitlich isolierter Metallstab hat am linken Ende 90 °C und am rechten Ende 10 °C (stationärer Zustand, konstante Leitfähigkeit). Markiere im Diagramm, welche Temperatur das Modell in 30 cm Entfernung vom heißen Ende vorhersagt. Waagerechte Achse x: Ort in Einheiten von 10 cm, senkrechte Achse y: Temperatur in Einheiten von 10 °C.',
    x: 3,
    y: 3,
    xMax: 4,
    yMax: 10,
    markers: [
      { x: 0, y: 9, label: 'heiß', color: '#c62828' },
      { x: 4, y: 1, label: 'kalt', color: '#1565c0' },
    ],
    explanation:
      'Weil die Seite isoliert ist und λ konstant bleibt, sinkt die Temperatur gleichmäßig: (90 °C − 10 °C)/40 cm = 2 °C pro cm. Nach 30 cm beträgt sie 90 °C − 60 °C = 30 °C. Im Gitter ist das der Punkt (3 | 3). Gäbe der Stab seitlich Wärme ab, läge die Kurve unterhalb dieser Geraden.',
    fachwissen: FW_AN.profil,
  }),
  pairs({
    key: 'an-pairs-modelle',
    q: 'Jedes Modell gilt nur unter einer bestimmten Annahme. Ordne jedem Modell die Annahme zu, auf der seine Vorhersage beruht.',
    pairs: [
      ['Fadenpendel mit T = 2π·√(l/g)', 'Der Auslenkwinkel bleibt klein, so dass sin α ≈ α gilt.'],
      ['Rakete mit a = F/m(t) − g', 'Der Treibstoff wird mit konstantem Massenstrom verbraucht.'],
      ['Ausfluss mit v = √(2·g·h)', 'Die Reibung in der Strömung wird vernachlässigt.'],
      ['Wärmestrom mit P = λ·A·ΔT/L', 'Die Temperaturen ändern sich nicht mehr mit der Zeit.'],
    ],
    extra: 'Die Wärmeleitfähigkeit wächst mit der Temperatur.',
    explanation:
      'Beim Fadenpendel wird die rücktreibende Kraft m·g·sin α durch m·g·α ersetzt; das ist nur für kleine Winkel zulässig. Die Raketenformel mit einer einzigen Massenfunktion setzt einen konstanten Massenstrom voraus. Die Ausflussgeschwindigkeit v = √(2·g·h) folgt aus der Energieerhaltung ohne Reibungsverluste. Der Wärmestrom P = λ·A·ΔT/L gilt für den stationären Zustand. Eine wachsende Wärmeleitfähigkeit gehört zu keinem der genannten Modelle; im Stabmodell gilt λ als konstant.',
    fachwissen: FW_AN.fadenpendel,
  }),
  val({
    key: 'an-val-g-konstant',
    q: 'Bei der Berechnung eines Raketenstarts wird der Ortsfaktor als konstant angenommen (g = 9,81 m/s² auf Meereshöhe). Um wie viel Prozent ist der Ortsfaktor in 120 km Höhe tatsächlich kleiner? Rechne mit dem Erdradius 6 371 km und g ∼ 1/r².',
    value: 3.7,
    unit: '%',
    eps: 0.1,
    explanation:
      'Der Abstand vom Erdmittelpunkt wächst von 6 371 km auf 6 491 km. Es gilt g(h)/g₀ = (6 371/6 491)² ≈ 0,9634. Der Ortsfaktor ist also um etwa 3,7 % kleiner. Für einen Flug bis in 120 km Höhe ist die Annahme „g konstant“ damit auf wenige Prozent gerechtfertigt; für Satellitenbahnen in mehreren tausend Kilometern Höhe wäre sie unbrauchbar.',
    fachwissen: FW_AN.gravitation,
  }),
  mc({
    key: 'an-mc-punktmasse',
    q: 'Ein Stahlkörper (Radius 2 cm) hängt an einer Feder und schwingt mit der Amplitude 15 cm auf und ab. Im Modell wird er als Punktmasse behandelt. Warum ist das hier gerechtfertigt?',
    correct: 'Seine Abmessungen sind klein gegenüber der Amplitude, und Drehungen spielen für die Bewegung keine Rolle.',
    wrong: [
      'Seine Abmessungen sind klein gegenüber dem Erdradius, deshalb gilt die Punktmasse für jede Bewegung.',
      'Ein Körper ist stets eine Punktmasse, sobald seine Dichte größer als die von Wasser ist.',
      'Die Feder greift nur an einem Punkt an, deshalb spürt der Körper keine eigene Ausdehnung.',
    ],
    explanation:
      'Die Behandlung als Punktmasse genügt, wenn nur die Bewegung des Schwerpunkts interessiert und die Abmessungen des Körpers im Vergleich zu den durchlaufenen Wegen klein sind. Das ist hier der Fall: 2 cm Radius gegenüber 15 cm Amplitude, und der Körper dreht sich nicht. Der Vergleich mit dem Erdradius ist für diese Bewegung nicht der richtige Maßstab, und die Dichte entscheidet nicht über die Zulässigkeit der Vereinfachung.',
    fachwissen: FW_AN.punktmasse,
  }),
  mc({
    key: 'an-mc-stab-isoliert',
    q: 'In einem Modell der Wärmeleitung in einem langen Stab wird die Seitenfläche als isoliert angenommen. Welchen Vorteil bringt diese Annahme für die Rechnung?',
    correct: 'Die Temperatur hängt nur noch vom Ort längs des Stabes ab, das Problem wird eindimensional.',
    wrong: [
      'Die Wärmeleitfähigkeit wird dadurch unabhängig vom Material und für alle Stäbe gleich groß.',
      'Es fließt dann keine Wärme mehr durch den Stab, weil er von der Umgebung völlig getrennt ist.',
      'Die Temperatur im Stab ist dadurch an allen Stellen gleich groß, auch bei verschiedenen Randwerten.',
    ],
    explanation:
      'Ohne Wärmeabgabe über die Seite kann die Wärme nur in Längsrichtung fließen. Dann genügt eine einzige Ortskoordinate, und aus einem dreidimensionalen Problem wird ein eindimensionales. Das Material bleibt für λ entscheidend, und der Wärmestrom durch den Stab bleibt bestehen, solange zwischen den Enden eine Temperaturdifferenz herrscht; die Temperatur ist dann nicht überall gleich.',
    fachwissen: FW_AN.leitfaehigkeit,
  }),
  cause({
    key: 'an-cause-hefe',
    q: 'Für das Wachstum einer Hefekultur werden unterschiedliche Modellannahmen getroffen. Ordne jeder Annahme die Folge für die Vorhersage zu.',
    pairs: [
      [
        'Die Wachstumsrate pro Zelle ist konstant.',
        'Die Zellzahl wächst exponentiell ohne Obergrenze.',
      ],
      [
        'Die Nährstoffmenge begrenzt die Kultur auf eine Kapazität K.',
        'Das Wachstum flacht ab, die Zellzahl nähert sich K.',
      ],
      [
        'Es sterben pro Zeit ebenso viele Zellen, wie neu entstehen.',
        'Die Zellzahl bleibt im Modell konstant.',
      ],
    ],
    extra: 'Die Zellzahl schwankt periodisch um einen Mittelwert.',
    leftTitle: 'Annahme im Modell',
    rightTitle: 'Folge für die Vorhersage',
    explanation:
      'Ein konstanter Anteil pro Zelle führt auf exponentielles Wachstum, das nirgends bremst. Wird die Kultur durch eine Kapazität K begrenzt, nimmt die Wachstumsrate ab, je näher N an K kommt, und die Kurve flacht ab. Halten sich Neubildung und Absterben die Waage, ändert sich N nicht. Periodische Schwankungen würden eine weitere Ursache brauchen, etwa wechselnde Nahrungszufuhr, die in keiner der genannten Annahmen steckt.',
    fachwissen: FW_AN.hefe,
  }),
  drawSeg({
    key: 'an-draw-rakete-masse',
    q: 'Eine Rakete hat die Startmasse 700 t und verbraucht im Modell konstant 10 t Treibstoff pro Sekunde (Brenndauer 60 s). Zeichne die vom Modell vorhergesagte Gesamtmasse der Rakete von t = 0 bis t = 60 s als Strecke. Waagerechte Achse x: Zeit in Einheiten von 10 s, senkrechte Achse y: Masse in Einheiten von 100 t.',
    xMax: 6,
    yMax: 8,
    segments: [[[0, 7], [6, 1]]],
    solution: 'Strecke von (0 | 7) nach (6 | 1)',
    explanation:
      'Zu Beginn beträgt die Masse 700 t, also 7 Einheiten. Nach 60 s sind 600 t Treibstoff verbraucht, es bleiben 100 t, also 1 Einheit. Bei konstantem Massenstrom nimmt die Masse gleichmäßig ab; im Diagramm verbindet eine Strecke die Punkte (0 | 7) und (6 | 1).',
    fachwissen: FW_AN.masse,
    instruction: 'Zeichne die Strecke mit dem Streckenwerkzeug durch zwei Gitterpunkte:',
  }),
)

// ─── 2) Gültigkeitsgrenzen erkennen, Abweichungen deuten ─────────────────────

const FW_GR = {
  ausfluss: fw(
    'Aus der Energieerhaltung folgt für die Ausflussgeschwindigkeit v = √(2·g·h) bei der Pegelhöhe h über dem Loch. Der Volumenstrom ist Q = A_Loch·v, und die Entleerungszeit ergibt sich aus dem Volumen geteilt durch den Volumenstrom.',
  ),
  naeherung: fw(
    'Eine Näherung ist umso besser, je weniger sich die vernachlässigte Größe während des Vorgangs ändert. Man prüft deshalb, ob die als konstant angenommene Größe wirklich konstant bleibt.',
  ),
  rakete: fw(
    'Zwischen Modell und Wirklichkeit liegt eine Reihe von Vereinfachungen. Zur Beurteilung prüft man bei jeder Annahme, ob die betreffende Größe im betrachteten Bereich wirklich konstant bleibt oder vernachlässigbar klein ist.',
  ),
  daempfung: fw(
    'Für die gedämpfte Schwingung gilt näherungsweise A(t) = A₀·e^(−t/τ), wobei τ die Abklingzeit ist. Eine Gleichung der Form e^x = y löst man mit dem natürlichen Logarithmus: x = ln y.',
  ),
  kleinwinkel: fw(
    'Die Kleinwinkelnäherung ersetzt sin θ durch θ im Bogenmaß. Einen Winkel α in Grad rechnet man mit θ = α·π/180° ins Bogenmaß um.',
  ),
  verdopplung: fw(
    'Verdoppelt sich eine Größe in jeweils der Zeit T_v, gilt N(t) = N₀·2^(t/T_v). Nach t löst man mit dem Logarithmus auf: 2^x = y bedeutet x = ln y / ln 2.',
  ),
  einschwing: fw(
    'Instationäre Wärmeleitung gleicht Temperaturunterschiede im Lauf der Zeit aus. Die Zeitkonstante hängt vom Quadrat der Länge und von der Temperaturleitfähigkeit a des Stoffes ab; nach einigen Zeitkonstanten ist der stationäre Zustand näherungsweise erreicht.',
  ),
  muster: fw(
    'Zufällige Abweichungen streuen mit wechselndem Vorzeichen um null, systematische Abweichungen bleiben einseitig oder wachsen. Das Muster der Abweichungen über die Zeit gibt deshalb einen Hinweis auf die Ursache.',
  ),
  gueltigkeit: fw(
    'Jedes Modell gilt nur in einem Bereich, in dem seine Annahmen erfüllt sind. Man erkennt die Grenze an der Größe, die im Modell als konstant oder vernachlässigbar behandelt wird.',
  ),
  deutung: fw(
    'Man unterscheidet systematische Abweichungen (einseitig, mit erkennbarem Muster) von zufälligen Abweichungen (Streuung um die Modellkurve). Zur Deutung vergleicht man das Muster der Abweichungen mit den Annahmen des Modells.',
  ),
  ranking: fw(
    'Die Kleinwinkelnäherung ersetzt sin θ durch θ. Wie gut das gelingt, hängt von der Größe ab, die in dieser Ersetzung vorkommt.',
  ),
  hefe: fw(
    'Ein Modell gilt nur so lange, wie seine Annahmen erfüllt sind. Man vergleicht Vorhersage und Messung Punkt für Punkt und sucht die erste Stelle, an der der Unterschied die erlaubte Abweichung überschreitet.',
  ),
  extrapolation: fw(
    'Ein Modell wird an Messwerten in einem bestimmten Bereich geprüft. Aussagen zwischen den Messpunkten heißen Interpolation, Aussagen außerhalb des geprüften Bereichs Extrapolation.',
  ),
  schluss: fw(
    'Die Messunsicherheit gibt an, wie stark Messwerte rein zufällig schwanken können. Bei der Bewertung einer Abweichung zwischen Modell und Messung dient sie als Vergleichsgröße.',
  ),
  versagen: fw(
    'Jedes Modell enthält Annahmen über ruhende oder konstante Größen, über die Form des Körpers und über die wirkenden Einflüsse. Es versagt dort, wo eine dieser Annahmen deutlich verletzt wird.',
  ),
  stationaer: fw(
    'Ein stationäres Modell beschreibt einen Zustand, der sich nicht mehr mit der Zeit ändert. Wie lange ein System bis dahin braucht, hängt von seiner Größe und vom Stoff ab.',
  ),
} as const

const grenzen: Topic['generate'] = mixedVariants(
  val({
    key: 'gr-val-tank-konstant',
    q: 'Ein zylindrischer Behälter (Querschnitt 0,50 m², Wasserhöhe 1,80 m) läuft durch ein Loch mit 2,0 cm² Querschnitt am Boden aus. Näherung: Die Ausflussgeschwindigkeit wird für die Anfangshöhe berechnet (v = √(2·g·h)) und während des gesamten Vorgangs als konstant angenommen. Berechne die Entleerungszeit in dieser Näherung. Rechne mit g = 9,81 m/s² und gib das Ergebnis in s an.',
    value: 757,
    unit: 's',
    eps: 8,
    explanation:
      'Es ist v = √(2·9,81·1,80) m/s ≈ 5,94 m/s. Der Volumenstrom beträgt Q = A_Loch·v = 2,0·10⁻⁴ m² · 5,94 m/s ≈ 1,19·10⁻³ m³/s. Das Wasservolumen ist V = 0,50 m² · 1,80 m = 0,90 m³. Daraus folgt t = V/Q ≈ 757 s, also etwa 12,6 min. Die Näherung vernachlässigt, dass der Pegel sinkt und die Ausflussgeschwindigkeit damit abnimmt.',
    fachwissen: FW_GR.ausfluss,
  }),
  mc({
    key: 'gr-mc-tank-doppelt',
    q: 'Ein Behälter (Wasserhöhe 1,80 m, Querschnitt 0,50 m²) mit einem Bodenloch von 2,0 cm² wird mit der Näherung „konstante Ausflussgeschwindigkeit“ auf 757 s Entleerungszeit berechnet. Im Experiment dauert die Entleerung rund 1 500 s. Wie deutest du die Abweichung?',
    correct: 'Der Pegel sinkt, dadurch nimmt die Ausflussgeschwindigkeit ab; die Näherung überschätzt den Volumenstrom im Mittel.',
    wrong: [
      'Die Fallbeschleunigung ist im Behälter kleiner als 9,81 m/s², deshalb fließt das Wasser langsamer aus.',
      'Die Stoppuhrfehler addieren sich bei langen Zeiten, bis die gemessene Dauer doppelt so lang wird.',
      'Im Modell wurde die Dichte des Wassers vergessen; sie würde die Entleerungszeit verdoppeln.',
    ],
    explanation:
      'Die genaue Rechnung mit sinkendem Pegel liefert t = (A_Behälter/A_Loch)·√(2·h₀/g) = 2 500 · √(0,367) s ≈ 1 514 s, also genau das Doppelte der Näherung. Im zeitlichen Mittel ist der Volumenstrom nur halb so groß wie am Anfang, weil v mit der Wurzel der Pegelhöhe abnimmt. Weder der Ortsfaktor noch die Dichte erklären den Faktor 2; die Dichte des Wassers kürzt sich in der Energiebetrachtung heraus.',
    fachwissen: FW_GR.naeherung,
  }),
  multi({
    key: 'gr-multi-rakete-real',
    q: 'Ein Raketenmodell setzt konstante Schubkraft, konstanten Treibstoffmassenstrom, konstanten Ortsfaktor und keinen Luftwiderstand voraus. Welche Aussagen zum Vergleich mit einem realen Start sind richtig?',
    correct: [
      'Im unteren Teil des Fluges ist der Luftwiderstand nicht vernachlässigbar, besonders bei hoher Geschwindigkeit in dichter Luft.',
      'Der Schub einer Rakete hängt vom Außendruck ab und ist am Boden kleiner als im Vakuum.',
      'Bei mehrstufigen Raketen wird Masse abgeworfen, der Massenverlust verläuft also nicht gleichmäßig.',
    ],
    wrong: [
      'Die Gravitation der Erde ist in 100 km Höhe bereits auf wenige Promille ihres Bodenwertes gesunken.',
      'Die Masse der Rakete bleibt während des Fluges konstant, weil der Treibstoff nur umgewandelt wird.',
      'Der Schub wirkt nur, solange die Rakete von der Startrampe abgestützt wird.',
    ],
    explanation:
      'In dichter Luft und bei großer Geschwindigkeit ist der Luftwiderstand erheblich, ebenso verändert der sinkende Außendruck den Schub. Raketenstufen werfen leere Tanks ab, der Massenverlust ist dann nicht gleichmäßig. Falsch sind die drei übrigen Aussagen: In 100 km Höhe ist g erst um etwa 3 % kleiner als am Boden, die Masse sinkt, weil das Abgas die Rakete verlässt, und der Schub entsteht durch den Rückstoß des Abgasstrahls, nicht durch die Rampe.',
    fachwissen: FW_GR.rakete,
  }),
  val({
    key: 'gr-val-daempfung-perioden',
    q: 'Ein Federpendel (Schwingungsdauer 0,80 s) wird zunächst als ungedämpft modelliert. Tatsächlich nimmt die Amplitude nach A(t) = A₀·e^(−t/τ) mit τ = 40 s ab. Das ungedämpfte Modell soll nur so lange verwendet werden, wie die Amplitude noch mindestens 95 % des Anfangswerts beträgt. Wie viele volle Perioden darf der Versuch höchstens dauern?',
    value: 2,
    unit: 'Perioden',
    integer: true,
    explanation:
      'Gesucht ist t mit e^(−t/τ) = 0,95, also t = −τ·ln 0,95 = 40 s · 0,0513 ≈ 2,05 s. Das entspricht 2,05 s / 0,80 s ≈ 2,6 Perioden. Nach zwei vollen Perioden (1,6 s) beträgt die Amplitude noch e^(−1,6/40) ≈ 96 %, nach drei Perioden (2,4 s) nur noch e^(−2,4/40) ≈ 94 %. Es sind also höchstens 2 volle Perioden.',
    fachwissen: FW_GR.daempfung,
  }),
  nl({
    key: 'gr-nl-kleinwinkel',
    q: 'Die Periodendauer eines Fadenpendels mit großer Amplitude θ₀ (im Bogenmaß) wird genähert durch T ≈ T₀·(1 + θ₀²/16); dabei ist T₀ = 2π·√(l/g) der Wert der Kleinwinkelnäherung. Ordne jedem Auslenkwinkel zu, um wie viel Prozent die wirkliche Periodendauer größer ist als T₀.',
    min: 0,
    max: 20,
    step: 2,
    labelEvery: 1,
    snap: 0.1,
    items: [
      { id: 'a', label: '30°', value: 1.7 },
      { id: 'b', label: '45°', value: 3.9 },
      { id: 'c', label: '90°', value: 15.4 },
    ],
    solution: '30°: 1,7 %; 45°: 3,9 %; 90°: 15,4 %',
    explanation:
      'Umrechnung ins Bogenmaß: 30° ≈ 0,524, 45° ≈ 0,785, 90° ≈ 1,571. Mit θ₀²/16 ergibt sich 0,524²/16 ≈ 0,017 (1,7 %), 0,785²/16 ≈ 0,039 (3,9 %) und 1,571²/16 ≈ 0,154 (15,4 %). Die Abweichung wächst mit dem Quadrat des Winkels; schon bei 45° ist die Kleinwinkelnäherung um fast 4 % zu ungenau. Bei 90° ist auch die Näherungsformel nicht mehr genau (exakt etwa 18 %).',
    fachwissen: FW_GR.kleinwinkel,
    instruction: 'Ziehe jeden Winkel auf die Prozentzahl, um die T größer ist als T₀:',
  }),
  val({
    key: 'gr-val-hefe-kapazitaet',
    q: 'Eine Hefekultur (200 Zellen zu Beginn) verdoppelt sich im Modell alle 30 Minuten. Die Nährlösung reicht für höchstens 20 000 Zellen. Nach wie vielen Minuten sagt das exponentielle Modell mehr Zellen voraus, als die Nährlösung tragen kann? Gib die Zeit in min an.',
    value: 199,
    unit: 'min',
    eps: 1,
    explanation:
      'Es gilt N(t) = 200 · 2^(t/30 min). Die Bedingung N = 20 000 führt auf 2^(t/30 min) = 100. Logarithmieren ergibt t/30 min = ln 100/ln 2 ≈ 6,64, also t ≈ 199 min (etwa 3,3 h). Ab dieser Zeit verlässt das Modell seinen Gültigkeitsbereich; die reale Kultur wächst dann langsamer und nähert sich der Kapazität.',
    fachwissen: FW_GR.verdopplung,
  }),
  val({
    key: 'gr-val-stab-tau',
    q: 'In einem Aluminiumstab der Länge 0,50 m, dessen Enden auf festen Temperaturen gehalten werden, gleicht sich die Temperaturverteilung dem stationären Profil an. Die langsamste Anpassung klingt mit der Zeitkonstanten τ = L²/(π²·a) ab; für Aluminium gilt a = 9,7·10⁻⁵ m²/s. Berechne τ in s.',
    value: 261,
    unit: 's',
    eps: 3,
    explanation:
      'τ = (0,50 m)² / (π² · 9,7·10⁻⁵ m²/s) = 0,25 / (9,87 · 9,7·10⁻⁵) s ≈ 261 s, also etwa 4,4 min. Das stationäre Modell gilt daher erst nach einem Vielfachen dieser Zeit, etwa nach 17 bis 22 Minuten (4 τ bis 5 τ), nicht in den ersten Sekunden nach dem Anlegen der Temperaturen.',
    fachwissen: FW_GR.einschwing,
  }),
  bars({
    key: 'gr-bar-amplitude',
    q: 'Ein ungedämpftes Modell sagt für ein Federpendel eine konstante Amplitude von 100 mm voraus. Gemessen werden die Amplituden 100 mm, 90 mm, 80 mm, 75 mm und 70 mm nach 0, 1, 2, 3 und 4 Perioden. Stelle die Abweichung (Modell minus Messung) nach jeweils 0 bis 4 Perioden in mm dar.',
    categories: ['n = 0', 'n = 1', 'n = 2', 'n = 3', 'n = 4'],
    data: [0, 10, 20, 25, 30],
    yMax: 30,
    step: 5,
    yLabel: 'Abweichung in mm',
    explanation:
      'Die Abweichungen sind 100 − 100 = 0 mm, 10 mm, 20 mm, 25 mm und 30 mm. Sie haben immer dasselbe Vorzeichen und wachsen mit der Zeit. Das ist keine Zufallsstreuung, sondern eine systematische Abweichung: Das Modell vernachlässigt die Dämpfung, die die Amplitude Periode für Periode verkleinert.',
    fachwissen: FW_GR.muster,
    instruction: 'Ziehe die Spitze jeder Säule auf die Abweichung (in mm):',
  }),
  pairs({
    key: 'gr-pairs-grenzen',
    q: 'Jedes Modell ist nur in einem Bereich brauchbar. Ordne jedem Modell den Bereich zu, in dem es gültig ist.',
    pairs: [
      ['Exponentielles Hefewachstum', 'Nur solange Nährstoffe und Platz nicht knapp werden.'],
      [
        'Stationäres, lineares Temperaturprofil im Stab',
        'Erst nach der Einschwingzeit, wenn sich die Temperaturen nicht mehr ändern.',
      ],
      ['Konstanter Ortsfaktor g beim Raketenstart', 'Nur für Höhen, die klein gegen den Erdradius sind.'],
      [
        'Ungedämpfte Federschwingung',
        'Nur für Zeiten, in denen die Amplitude kaum abgenommen hat.',
      ],
    ],
    extra: 'Nur bei Temperaturen oberhalb von 100 °C.',
    explanation:
      'Das exponentielle Wachstum bricht zusammen, sobald Nahrung oder Platz knapp werden. Das lineare Temperaturprofil im Stab beschreibt den Endzustand, nicht die Anpassung davor. Für den Raketenstart ist g nur in Höhen konstant, die klein gegen den Erdradius sind. Die ungedämpfte Schwingung passt nur, solange die Amplitude kaum abgenommen hat. Eine Temperaturgrenze von 100 °C gehört zu keinem dieser Modelle.',
    fachwissen: FW_GR.gueltigkeit,
  }),
  cause({
    key: 'gr-cause-abweichungen',
    q: 'Beim Vergleich von Modell und Messung zeigen sich unterschiedliche Muster der Abweichung. Ordne jedem Muster die wahrscheinlichste Deutung zu.',
    pairs: [
      [
        'Die Abweichung wächst mit der Zeit stetig an, das Vorzeichen bleibt gleich.',
        'Eine im Modell vernachlässigte Dämpfung wirkt zunehmend.',
      ],
      [
        'Alle Messwerte liegen um denselben Betrag über der Modellkurve.',
        'Ein konstanter Nullpunktfehler des Messgeräts.',
      ],
      [
        'Die Messwerte streuen unregelmäßig um die Modellkurve.',
        'Zufällige Messunsicherheiten, die Modellkurve passt im Mittel.',
      ],
      [
        'Die Abweichung tritt nur bei großen Auslenkungen auf.',
        'Eine Kleinwinkelnäherung ist dort nicht mehr erfüllt.',
      ],
    ],
    extra: 'Die Messung ist ungültig, das Modell bleibt unverändert.',
    leftTitle: 'Muster der Abweichung',
    rightTitle: 'Wahrscheinliche Deutung',
    explanation:
      'Eine einseitig wachsende Abweichung deutet auf eine über die Zeit zunehmende, im Modell fehlende Wirkung wie die Dämpfung. Ein konstanter Versatz aller Messwerte passt zu einem Nullpunktfehler. Eine ungeordnete Streuung um die Kurve ist typisch für zufällige Unsicherheiten. Treten Abweichungen nur bei großen Auslenkungen auf, ist eine Kleinwinkelnäherung verletzt. Eine Messung einfach für ungültig zu erklären, ist keine Deutung.',
    fachwissen: FW_GR.deutung,
  }),
  sort({
    key: 'gr-sort-kleinwinkel',
    q: 'Die Kleinwinkelnäherung T = 2π·√(l/g) weicht umso stärker von der wirklichen Periodendauer ab, je ungünstiger die Bedingungen sind. Ordne die vier Fadenpendel nach der relativen Abweichung dieser Näherung, beginnend mit der kleinsten.',
    labels: [
      'Länge 5,0 m, Auslenkung 10°',
      'Länge 2,0 m, Auslenkung 20°',
      'Länge 0,20 m, Auslenkung 40°',
      'Länge 1,0 m, Auslenkung 60°',
    ],
    explanation:
      'Die relative Abweichung wächst näherungsweise mit θ₀²/16 und hängt nicht von der Länge ab: 10° ≈ 0,2 %, 20° ≈ 0,8 %, 40° ≈ 3,0 %, 60° ≈ 6,9 %. Die Länge bestimmt nur den Wert von T₀ selbst, nicht die relative Abweichung.',
    fachwissen: FW_GR.ranking,
  }),
  click({
    key: 'gr-click-hefe',
    q: 'Eine Hefekultur beginnt mit 1 000 Zellen. Das exponentielle Modell sagt 1, 2, 4, 8 und 16 (Tausend Zellen) nach 0, 1, 2, 3 und 4 Stunden voraus. Die Messung ergab die roten Punkte. Setze deinen Punkt auf den ersten Messwert, der um mehr als 1 Tausend unter dem Modellwert liegt. Waagerechte Achse x: Zeit in h, senkrechte Achse y: Zellzahl in Tausend.',
    x: 3,
    y: 5,
    xMax: 4,
    yMax: 10,
    markers: [
      { x: 0, y: 1, color: '#c62828' },
      { x: 1, y: 2, color: '#c62828' },
      { x: 2, y: 3, color: '#c62828' },
      { x: 3, y: 5, color: '#c62828' },
      { x: 4, y: 6, color: '#c62828' },
    ],
    explanation:
      'Die Unterschiede Modell minus Messung sind 0, 0, 1 (4 − 3), 3 (8 − 5) und 10 (16 − 6) Tausend. Bei 2 h beträgt die Abweichung genau 1 Tausend, also nicht mehr als 1 Tausend. Zum ersten Mal überschritten wird sie bei 3 h: Der Messwert ist 5 Tausend, das Modell sagt 8 Tausend voraus. Ab dort wird die reale Kultur durch Nahrung und Platz gebremst.',
    fachwissen: FW_GR.hefe,
    instruction: 'Tippe auf den passenden Messpunkt im Gitter:',
  }),
  mc({
    key: 'gr-mc-extrapolation',
    q: 'Ein Modell für den Abkühlvorgang einer Stange wurde an Messungen von 0 bis 5 Minuten angepasst und beschreibt sie sehr gut. Man will damit die Temperatur nach 3 Stunden vorhersagen. Welche Überlegung ist richtig?',
    correct: 'Außerhalb des geprüften Bereichs ist das Modell nicht abgesichert, weil dort vernachlässigte Effekte wichtig werden können.',
    wrong: [
      'Wenn ein Modell innerhalb des Messbereichs gut passt, gilt es zwangsläufig auch für beliebig lange Zeiten.',
      'Je länger der Zeitraum, desto genauer wird die Vorhersage, weil sich zufällige Fehler mitteln.',
      'Ein gut angepasstes Modell darf nur für Zeiten benutzt werden, die kürzer als eine Minute sind.',
    ],
    explanation:
      'Ein Modell ist nur in dem Bereich geprüft, in dem es mit Messungen verglichen wurde. Nach 3 Stunden können Einflüsse wichtig werden, die in den ersten Minuten klein waren, etwa die Wärmeabgabe an die Umgebung oder die Temperaturabhängigkeit der Stoffwerte. Zufällige Fehler mitteln sich in Messreihen, aber nicht in einer Vorhersage weit außerhalb des Messbereichs.',
    fachwissen: FW_GR.extrapolation,
  }),
  multi({
    key: 'gr-multi-schluss',
    q: 'Die Vorhersage eines Modells weicht in einer Messreihe um bis zu 8 % von den Messwerten ab, die Messunsicherheit beträgt etwa 2 %. Welche Folgerungen sind sinnvoll?',
    correct: [
      'Die Abweichung ist deutlich größer als die Messunsicherheit und lässt sich daher kaum durch Zufall allein erklären.',
      'Man sucht nach vernachlässigten Einflüssen oder nach einer Verletzung der Modellgrenzen.',
      'Man prüft, ob die Abweichung ein Muster zeigt, zum Beispiel mit der Zeit wächst.',
    ],
    wrong: [
      'Das Modell ist damit widerlegt und für alle Anwendungen unbrauchbar.',
      'Man streicht die Messwerte, die am weitesten abweichen, bis Modell und Messung übereinstimmen.',
      'Die Abweichung ist unerheblich, weil jedes Modell ohnehin nur die Größenordnung trifft.',
    ],
    explanation:
      'Liegt die Abweichung deutlich über der Messunsicherheit, steckt vermutlich ein vernachlässigter Einfluss oder ein überschrittener Gültigkeitsbereich dahinter. Ein Muster in den Abweichungen hilft bei der Suche. Ein Modell ist dadurch nicht für alle Zwecke widerlegt; unliebsame Messwerte nachträglich zu streichen, ist unzulässig; und eine Abweichung von 8 % bei 2 % Unsicherheit ist nicht bedeutungslos.',
    fachwissen: FW_GR.schluss,
  }),
  mc({
    key: 'gr-mc-einschwing',
    q: 'Ein Metallstab (Länge 0,50 m) wird erst vor 30 s mit seinen Enden an Wärmebäder von 100 °C und 20 °C gekoppelt. Das stationäre Modell sagt für die Stabmitte 60 °C voraus, gemessen werden 24 °C. Wie ist die Abweichung zu deuten?',
    correct: 'Das Modell beschreibt den Endzustand; der Stab hat die Einschwingzeit noch nicht durchlaufen.',
    wrong: [
      'Das Modell ist grundsätzlich falsch, weil die Wärmeleitfähigkeit von Metall viel zu klein ist.',
      'Das Thermometer in der Stabmitte hat mit Sicherheit einen Nullpunktfehler von 36 K.',
      'Die Wärme fließt nur vom kalten zum heißen Ende, deshalb bleibt die Mitte kälter.',
    ],
    explanation:
      'Das stationäre Profil stellt sich erst nach einem Vielfachen der Zeitkonstante ein, die bei einem Metallstab von 0,5 m Länge im Bereich von Minuten liegt. Nach 30 s ist die Mitte noch weitgehend auf ihrer Anfangstemperatur. Das Modell wird dadurch nicht falsch, es gilt nur für spätere Zeiten. Ein Nullpunktfehler von 36 K wäre unrealistisch, und Wärme fließt immer vom warmen zum kalten Ort.',
    fachwissen: FW_GR.stationaer,
  }),
  cause({
    key: 'gr-cause-modellversagen',
    q: 'Jedes Modell versagt in bestimmten Situationen. Ordne jedem Modell die Situation zu, in der seine Vorhersage nicht mehr trägt.',
    pairs: [
      [
        'Wurfparabel mit ebener Erde und konstantem g',
        'Ein Geschoss fliegt mehrere tausend Kilometer weit.',
      ],
      [
        'Körper als Punktmasse behandeln',
        'Ein Stab kippt um und dreht sich dabei um sein unteres Ende.',
      ],
      [
        'Newtonsche Bewegungsgleichung mit konstanter Masse',
        'Ein Wagen wird gezogen, während Sand aus ihm herausrieselt.',
      ],
    ],
    extra: 'Ein Stahlklotz gleitet auf einer glatten Eisfläche.',
    leftTitle: 'Modell',
    rightTitle: 'Situation, in der es versagt',
    explanation:
      'Über mehrere tausend Kilometer ändern sich Richtung und Betrag der Gewichtskraft, die Erde ist nicht mehr eben. Beim kippenden Stab spielt die Drehung eine Rolle, die eine Punktmasse nicht beschreiben kann. Verliert ein Wagen Sand, ändert sich seine Masse während der Bewegung. Das gleitende Stück auf Eis verletzt keine dieser Annahmen.',
    fachwissen: FW_GR.versagen,
  }),
)

// ─── 3) Simulation und Experiment vergleichen, Parameter anpassen ────────────

const FW_SI = {
  anpassen: fw(
    'Wird ein Parameter an Messwerte angepasst, setzt man die Messwerte in die Modellgleichung ein und löst nach dem Parameter auf. Bei einer e-Funktion hilft der natürliche Logarithmus: Aus e^x = y folgt x = ln y.',
  ),
  wachstum: fw(
    'Für exponentielles Wachstum gilt N(t) = N₀·e^(r·t), die Wachstumsrate r hat die Einheit 1/Zeit. Verhältnisse N(t)/N₀ hängen nur von r·t ab.',
  ),
  federkonstante: fw(
    'Für ein Federpendel gilt T = 2π·√(m/D). Beim Anpassen setzt man die gemessene Periodendauer ein und löst nach dem Parameter auf, der in der Simulation noch frei ist.',
  ),
  ausflusszahl: fw(
    'Die Entleerungszeit ist umgekehrt proportional zum wirksamen Lochquerschnitt A_eff = μ·A_Loch. Eine Ausflusszahl μ fasst Verluste durch Einschnürung des Strahls und Reibung in einem einzigen Faktor zusammen.',
  ),
  parameter: fw(
    'Beim Anpassen eines Modells stellt man die Zahl der freien Parameter der Zahl der unabhängigen Messwerte gegenüber. Jeder frei wählbare Parameter gibt dem Modell zusätzliche Anpassungsmöglichkeiten.',
  ),
  vergleich: fw(
    'Beim Vergleich von Simulation und Experiment stellt sich jeweils die Frage, was womit verglichen wird und nach welchem Maßstab man die Übereinstimmung beurteilt. Eine Simulation liefert zu festen Eingaben stets dasselbe Ergebnis.',
  ),
  zuordnung: fw(
    'Jede Abweichung zwischen Simulation und Experiment weist auf einen bestimmten Teil des Modells hin: auf die Kräfte, die Massen oder die Anfangsbedingungen. Man ändert gezielt den Parameter, der die Abweichung erklärt.',
  ),
  abweichung: fw(
    'Die Abweichung zwischen Simulation und Messung bildet man als Differenz gleichartiger Größen. Wächst sie mit der Zeit an, ist das ein Hinweis auf eine im Modell fehlende oder falsch angesetzte Wirkung.',
  ),
  experiment: fw(
    'Messgrößen lassen sich nur über Experimente bestimmen, die mit dem Parameter direkt zusammenhängen. Ein geeignetes Experiment ändert möglichst nur die Größe, die dem Parameter entspricht.',
  ),
  fitten: fw(
    'Parameteranpassung arbeitet iterativ: Vorhersage und Messung werden wiederholt verglichen, bis die Abweichungen im Rahmen der Messunsicherheit liegen. Jeder Durchlauf liefert eine bessere Schätzung der gesuchten Größe.',
  ),
  linearisieren: fw(
    'Folgt eine Größe A(t) = A₀·e^(−δ·t), ergibt ln A gegen t aufgetragen eine Gerade. Ihre Steigung ist −δ, ihr Achsenabschnitt ln A₀.',
  ),
  fehlerbalken: fw(
    'Fehlerbalken zeigen den Bereich, in dem der wahre Wert einer Messgröße mit großer Wahrscheinlichkeit liegt. Sie legen fest, welche Abweichungen zwischen Modell und Messung noch zu erwarten sind.',
  ),
  kontrolle: fw(
    'Eine Simulation rechnet die Gleichungen eines Modells mit festgelegten Eingabewerten aus. Ein Experiment untersucht dagegen das reale System.',
  ),
  vorteile: fw(
    'Simulationen und Experimente haben jeweils eigene Stärken und Grenzen. Man wählt das Mittel, das für die jeweilige Frage geeignet ist.',
  ),
  halbwertszeit: fw(
    'Die Zeit, in der eine Größe A(t) = A₀·e^(−δ·t) auf die Hälfte sinkt, ist T_h = ln 2/δ mit ln 2 ≈ 0,693. Kleinere Dämpfungskonstanten gehören zu längeren Zeiten.',
  ),
} as const

const simulation: Topic['generate'] = mixedVariants(
  val({
    key: 'si-val-delta',
    q: 'Bei einem gedämpften Federpendel wird die Amplitude zu Beginn zu 15,0 cm bestimmt und nach 10 s zu 5,4 cm. Die Simulation verwendet A(t) = A₀·e^(−δ·t). Bestimme die Dämpfungskonstante δ, mit der die Simulation die Messung wiedergibt. Gib δ in 1/s an.',
    value: 0.102,
    unit: '1/s',
    eps: 0.002,
    explanation:
      'Aus 5,4/15,0 = 0,36 = e^(−δ·10 s) folgt δ = −ln(0,36)/10 s = 1,022/10 s ≈ 0,102 1/s. Die Amplitude halbiert sich dann etwa alle ln 2/δ ≈ 6,8 s. Mit diesem δ trifft die Simulation beide Messwerte; ob sie auch die Zwischenwerte richtig wiedergibt, muss man mit weiteren Messpunkten prüfen.',
    fachwissen: FW_SI.anpassen,
  }),
  val({
    key: 'si-val-hefe-r',
    q: 'Eine Simulation der Hefekultur verwendet N(t) = N₀·e^(r·t). Mit r = 0,40 1/h wächst die Zellzahl in 5 h auf das 7,4-fache, im Experiment aber nur auf das 5,5-fache. Mit welchem Wert von r stimmt die Simulation mit dem Experiment überein? Gib r in 1/h an.',
    value: 0.341,
    unit: '1/h',
    eps: 0.004,
    explanation:
      'Aus e^(5 h · r) = 5,5 folgt r = ln 5,5 / 5 h = 1,705/5 h ≈ 0,341 1/h. Der ursprüngliche Wert 0,40 1/h führt auf e^2,0 ≈ 7,4 und ist damit für dieses Experiment zu groß. Die angepasste Rate gilt für den untersuchten Zeitraum; bei längerer Dauer kann die Nahrung knapp werden.',
    fachwissen: FW_SI.wachstum,
  }),
  val({
    key: 'si-val-federkonstante',
    q: 'Ein Körper der Masse 0,30 kg schwingt an einer Schraubenfeder. Im Experiment wird die Periodendauer 0,95 s gemessen. Die Simulation soll diese Periodendauer reproduzieren. Welchen Wert muss man für die Federkonstante D in der Simulation einsetzen? Gib D in N/m an.',
    value: 13.1,
    unit: 'N/m',
    eps: 0.13,
    explanation:
      'Aus T = 2π·√(m/D) folgt D = 4π²·m/T² = 39,48 · 0,30 kg / (0,95 s)² = 11,84/0,9025 N/m ≈ 13,1 N/m. Mit diesem Wert gibt die Simulation die gemessene Periodendauer wieder; ob sie auch die Amplitudenabnahme richtig beschreibt, ist damit noch nicht geprüft.',
    fachwissen: FW_SI.federkonstante,
  }),
  val({
    key: 'si-val-tank-mu',
    q: 'Ein Wassertank (Querschnitt 0,40 m², Füllhöhe 1,25 m) mit einem Bodenloch von 1,5 cm² braucht im Experiment 2 245 s zur Entleerung. Die Simulation ohne Verluste liefert 1 346 s. Mit einer Ausflusszahl μ (wirksamer Querschnitt A_eff = μ·A_Loch) soll die Simulation an das Experiment angepasst werden. Welchen Wert von μ braucht man? Gib μ auf zwei Nachkommastellen an.',
    value: 0.6,
    unit: '',
    eps: 0.006,
    explanation:
      'Die Entleerungszeit ist umgekehrt proportional zum wirksamen Querschnitt, also t_Exp = t_Sim/μ. Daraus folgt μ = t_Sim/t_Exp = 1 346 s / 2 245 s ≈ 0,60. Die Simulation muss also mit 60 % des geometrischen Lochquerschnitts rechnen. Das ist ein typischer Wert für ein scharfkantiges Loch, bei dem sich der Strahl hinter der Öffnung einschnürt.',
    fachwissen: FW_SI.ausflusszahl,
  }),
  mc({
    key: 'si-mc-freiheitsgrade',
    q: 'Ein Modell mit sechs frei einstellbaren Parametern wird an nur drei Messwerte angepasst und gibt sie genau wieder. Was lässt sich daraus schließen?',
    correct: 'Nichts Verlässliches, denn mit so vielen freien Parametern lässt sich fast jede Messkurve nachbilden.',
    wrong: [
      'Das Modell ist bestätigt, weil es alle drei Messwerte genau trifft und damit gut getestet wurde.',
      'Das Modell ist besonders genau, weil jeder zusätzliche Parameter die Messunsicherheit verkleinert.',
      'Das Modell ist unbrauchbar, weil man Parameter grundsätzlich nie an Messwerte anpassen darf.',
    ],
    explanation:
      'Sechs freie Parameter können drei Messwerte stets genau treffen, sogar bei beliebigen Werten. Das Ergebnis ist deshalb kein Test des Modells. Aussagekräftig wird die Anpassung erst, wenn deutlich mehr unabhängige Messwerte als Parameter vorliegen oder das angepasste Modell eine zusätzliche, nicht verwendete Messreihe richtig vorhersagt. Anpassen an sich ist zulässig und üblich.',
    fachwissen: FW_SI.parameter,
  }),
  multi({
    key: 'si-multi-vergleich',
    q: 'Eine Simulation soll mit einem Experiment verglichen werden. Welche Vorgehensweisen gehören zu einem sinnvollen Vergleich?',
    correct: [
      'Simulation und Experiment starten mit denselben Anfangsbedingungen.',
      'Parameter werden an einem Teil der Messdaten angepasst und mit den übrigen Daten überprüft.',
      'Die Messunsicherheit wird in den Vergleich einbezogen.',
    ],
    wrong: [
      'Alle Parameter werden verändert, bis auch die zufälligen Schwankungen der Messwerte nachgebildet werden.',
      'Es werden nur die Messpunkte verwendet, die zur Simulation passen.',
      'Die Simulation gilt als bestätigt, sobald eine einzige Messgröße übereinstimmt.',
    ],
    explanation:
      'Gleiche Anfangsbedingungen sind Voraussetzung, damit überhaupt dasselbe Problem verglichen wird. Die Trennung in Anpass- und Prüfdaten verhindert, dass man das Modell nur an sich selbst bestätigt, und die Messunsicherheit legt fest, welche Abweichungen noch erlaubt sind. Zufällige Schwankungen nachzubilden, Messpunkte auszusortieren oder eine einzelne Übereinstimmung als Bestätigung zu werten, widerspricht diesem Vorgehen.',
    fachwissen: FW_SI.vergleich,
  }),
  cause({
    key: 'si-cause-parameter',
    q: 'Simulation und Messung eines Federpendels weichen voneinander ab. Ordne jeder Beobachtung die passende Anpassung im Modell zu.',
    pairs: [
      [
        'Die simulierte Amplitude fällt schneller ab als die gemessene.',
        'Die Dämpfungskonstante b im Modell verkleinern.',
      ],
      [
        'Die simulierte Periode ist kürzer als die gemessene.',
        'Die schwingende Masse im Modell vergrößern, zum Beispiel um einen Teil der Federmasse.',
      ],
      [
        'Die Messung schwingt um eine tiefere Ruhelage als die Simulation.',
        'Die Gewichtskraft im Modell ergänzen und die Ruhelage um m·g/D verschieben.',
      ],
    ],
    extra: 'Die Anfangsgeschwindigkeit in der Simulation auf einen größeren Wert setzen.',
    leftTitle: 'Beobachtung',
    rightTitle: 'Anpassung im Modell',
    explanation:
      'Fällt die simulierte Amplitude zu schnell, ist die angesetzte Dämpfung zu groß; b muss kleiner werden. Eine zu kurze simulierte Periode weist auf eine zu kleine schwingende Masse hin (T ∼ √m). Eine tiefere Ruhelage der Messung entsteht, wenn die Gewichtskraft das Pendel zusätzlich dehnt; im Modell fehlt dann der Term m·g, die Ruhelage liegt um m·g/D tiefer. Eine andere Anfangsgeschwindigkeit würde keine dieser drei Abweichungen erklären.',
    fachwissen: FW_SI.zuordnung,
  }),
  bars({
    key: 'si-bar-abweichung',
    q: 'Eine Simulation der Hefekultur (N(t) = 100·e^(0,40·t), Zellen in Tausend, t in h) liefert nach 1, 2, 3 und 4 Stunden die Werte 150, 225, 330 und 495 (auf 5 gerundet). Gemessen wurden 140, 195, 280 und 395. Stelle die Abweichung (Simulation minus Messung) in Tausend Zellen dar.',
    categories: ['1 h', '2 h', '3 h', '4 h'],
    data: [10, 30, 50, 100],
    yMax: 100,
    step: 10,
    yLabel: 'Abweichung in Tausend',
    explanation:
      'Die Abweichungen sind 150 − 140 = 10, 225 − 195 = 30, 330 − 280 = 50 und 495 − 395 = 100 (Tausend Zellen). Bezogen auf die Messwerte sind das etwa 7 %, 15 %, 18 % und 25 %. Die Abweichung wächst mit der Zeit rasch an; das spricht dafür, dass die angesetzte Wachstumsrate zu groß ist oder dass eine Begrenzung des Wachstums im Modell fehlt.',
    fachwissen: FW_SI.abweichung,
    instruction: 'Ziehe die Spitze jeder Säule auf die Abweichung (in Tausend):',
  }),
  pairs({
    key: 'si-pairs-parameter',
    q: 'Die Parameter eines Modells müssen aus Experimenten bestimmt werden. Ordne jedem Parameter das passende Experiment zu.',
    pairs: [
      [
        'Federkonstante D',
        'Auslenkung unter einer bekannten Gewichtskraft messen und D = F/s bilden.',
      ],
      [
        'Dämpfungskonstante δ',
        'Amplituden nach mehreren Perioden messen und ln A gegen t auftragen.',
      ],
      [
        'Wärmeleitfähigkeit λ',
        'Wärmestrom und Temperaturdifferenz an einem Stab bekannter Abmessungen messen.',
      ],
      [
        'Wachstumsrate r',
        'Zellzahl zu zwei Zeitpunkten bestimmen und r = ln(N₂/N₁)/Δt bilden.',
      ],
    ],
    extra: 'Anfangsamplitude durch Wiegen der Feder bestimmen.',
    explanation:
      'D ergibt sich aus Kraft und Auslenkung (Hookesches Gesetz). Die Dämpfungskonstante liest man aus der Steigung von ln A gegen t ab. Die Wärmeleitfähigkeit folgt aus P = λ·A·ΔT/L, und die Wachstumsrate aus dem Verhältnis zweier Zellzahlen. Die Anfangsamplitude lässt sich nicht durch Wiegen bestimmen, sie hängt von der Anfangsauslenkung ab.',
    fachwissen: FW_SI.experiment,
  }),
  sort({
    key: 'si-sort-fitschritte',
    q: 'Eine Simulation soll an ein Experiment angepasst werden. Bringe die Arbeitsschritte in eine sinnvolle Reihenfolge.',
    labels: [
      'Anfangsbedingungen des Experiments in die Simulation übernehmen',
      'Simulation mit einem ersten Schätzwert des Parameters rechnen',
      'Simulierte Kurve und Messpunkte im selben Diagramm vergleichen',
      'Genau einen Parameter ändern und die Simulation wiederholen',
      'Angepasstes Modell mit einer unabhängigen Messreihe überprüfen',
    ],
    explanation:
      'Zuerst müssen Simulation und Experiment denselben Ausgangszustand haben. Dann rechnet man mit einem Schätzwert, vergleicht Kurve und Messpunkte und verbessert den Parameter, indem man jeweils nur eine Größe verändert, damit die Wirkung eindeutig bleibt. Zum Schluss prüft man das angepasste Modell an Daten, die für die Anpassung nicht benutzt wurden.',
    fachwissen: FW_SI.fitten,
  }),
  drawLine({
    key: 'si-draw-linearisierung',
    q: 'Die Amplitude A eines gedämpften Federpendels (in cm) wurde zu den Zeiten t = 0, 10, 20, 30, 40 und 50 s gemessen. Im Diagramm ist ln(A/1 cm) gegen t aufgetragen. Waagerechte Achse x: t in Einheiten von 10 s, senkrechte Achse y: ln(A/1 cm) in Einheiten von 0,5. Zeichne die Ausgleichsgerade durch die Messpunkte.',
    xMax: 5,
    yMax: 7,
    data: [
      [0, 6],
      [1, 5],
      [2, 4],
      [3, 3],
      [4, 2],
      [5, 1],
    ],
    line: [
      [0, 6],
      [5, 1],
    ],
    solution: 'Gerade durch (0 | 6) und (5 | 1)',
    explanation:
      'Alle Punkte liegen auf einer Geraden, das Modell A = A₀·e^(−δ·t) passt also zu den Daten. Pro 10 s sinkt ln A um 0,5, die Steigung ist −0,5/10 s = −0,05 1/s und damit δ = 0,05 1/s. Der Achsenabschnitt ln(A₀/1 cm) = 3,0 gehört zu A₀ ≈ 20 cm.',
    fachwissen: FW_SI.linearisieren,
  }),
  mc({
    key: 'si-mc-vertraeglich',
    q: 'Die Simulation eines Modells liegt bei allen Messwerten innerhalb der eingezeichneten Fehlerbalken (±5 %). Was folgt daraus?',
    correct: 'Das Modell ist mit den Messungen verträglich; bewiesen ist es damit nicht.',
    wrong: [
      'Das Modell ist bewiesen und gilt damit auch außerhalb des Messbereichs.',
      'Das Modell ist falsch, weil die Simulation keinen Messwert genau trifft.',
      'Das Modell ist bestätigt, aber nur dann, wenn die Fehlerbalken kleiner als 1 % sind.',
    ],
    explanation:
      'Liegt die Simulation innerhalb der Unsicherheiten, hat das Modell den Test bestanden. Das heißt aber nicht, dass es endgültig bewiesen wäre; ein anderes Modell könnte dieselben Daten ebenso gut beschreiben, und außerhalb des Messbereichs ist nichts geprüft. Dass kein Wert exakt getroffen wird, ist wegen der Messunsicherheit normal.',
    fachwissen: FW_SI.fehlerbalken,
  }),
  mc({
    key: 'si-mc-reproduzierbar',
    q: 'Eine Simulation liefert bei gleichen Startwerten bei jedem Durchlauf dasselbe Ergebnis, wiederholte Experimente streuen dagegen. Wie erklärt man das?',
    correct: 'Im Experiment wirken zusätzliche, nicht kontrollierte Einflüsse und Messunsicherheiten, die im Modell fehlen.',
    wrong: [
      'Die Simulation rechnet genauer als die Natur und stimmt deshalb besser mit der Wirklichkeit überein.',
      'Das Experiment folgt anderen Naturgesetzen als die Simulation.',
      'Die Streuung entsteht nur durch zu große Zeitschritte in der Simulation.',
    ],
    explanation:
      'Ein Modell enthält nur die berücksichtigten Größen und liefert bei festen Eingaben festes Ergebnis. Im Experiment kommen Messunsicherheiten, Schwankungen der Umgebung und nicht kontrollierte Einflüsse hinzu. Das macht die Simulation nicht wirklichkeitsnäher; ihre Genauigkeit sagt nichts über die Übereinstimmung mit der Natur. Naturgesetze sind in beiden Fällen dieselben.',
    fachwissen: FW_SI.kontrolle,
  }),
  multi({
    key: 'si-multi-vorteile',
    q: 'In welchen Fällen ist eine Simulation dem Experiment überlegen?',
    correct: [
      'Wenn ein Versuch zu teuer oder zu gefährlich wäre, etwa der Test eines Raketenstarts.',
      'Wenn man eine Größe gezielt verändern will, die im Labor nicht einstellbar ist, zum Beispiel den Ortsfaktor.',
      'Wenn man sehr viele Parameterkombinationen schnell durchprobieren möchte.',
    ],
    wrong: [
      'Wenn man prüfen will, ob die Annahmen des Modells in der Wirklichkeit erfüllt sind.',
      'Wenn man das Verhalten eines Systems untersuchen will, für das noch gar kein Modell vorliegt.',
      'Wenn man eine Größe ohne jedes Modell möglichst genau bestimmen will.',
    ],
    explanation:
      'Simulationen sind stark, wenn Experimente zu teuer, zu gefährlich oder nicht einstellbar sind und wenn viele Varianten zu durchlaufen sind. Ob die Annahmen eines Modells in der Wirklichkeit zutreffen, kann dagegen nur ein Experiment zeigen. Für ein System ohne Modell fehlt der Simulation die Grundlage, und eine modellfreie Messung ist eine Aufgabe des Experiments.',
    fachwissen: FW_SI.vorteile,
  }),
  nl({
    key: 'si-nl-halbwertszeit',
    q: 'Die Amplitude eines gedämpften Federpendels folgt A(t) = A₀·e^(−δ·t). Ordne jeder Dämpfungskonstante zu, nach wie vielen Sekunden die Amplitude auf die Hälfte gesunken ist.',
    min: 0,
    max: 16,
    step: 2,
    labelEvery: 1,
    snap: 0.1,
    items: [
      { id: 'a', label: '0,05/s', value: 13.9 },
      { id: 'b', label: '0,10/s', value: 6.9 },
      { id: 'c', label: '0,20/s', value: 3.5 },
    ],
    solution: 'δ = 0,05/s: 13,9 s; δ = 0,10/s: 6,9 s; δ = 0,20/s: 3,5 s',
    explanation:
      'Es gilt T_h = ln 2/δ ≈ 0,693/δ. Für δ = 0,05 1/s ergibt das 13,9 s, für 0,10 1/s 6,9 s und für 0,20 1/s 3,5 s. Verdoppelt man δ, halbiert sich die Halbwertszeit; die Marken liegen deshalb nicht gleichabständig.',
    fachwissen: FW_SI.halbwertszeit,
    instruction: 'Ziehe jede Dämpfungskonstante auf die zugehörige Zeit in s:',
  }),
)

// ─── 4) Numerische Schritte (Einblick): Euler-Verfahren ──────────────────────

const FW_NU = {
  feder: fw(
    'Beim expliziten Euler-Verfahren rechnet man schrittweise: Aus den Werten am Anfang des Schritts bestimmt man die Beschleunigung, ändert damit v um a·Δt und den Ort um v·Δt. Für die Federkraft gilt F = −D·x und a = F/m.',
  ),
  rakete: fw(
    'Beim Euler-Verfahren wird die Beschleunigung während eines Zeitschritts als konstant angenommen und aus den Werten am Anfang des Schritts berechnet. Die Masse folgt aus der Startmasse abzüglich des verbrauchten Treibstoffs.',
  ),
  fehlerUrsache: fw(
    'Beim Euler-Verfahren wird für jeden Zeitschritt eine feste Änderungsrate verwendet. Wie gut der Näherungswert zum exakten Wert passt, hängt vom Verlauf der betrachteten Größe ab.',
  ),
  stab: fw(
    'Bei der schrittweisen Wärmeleitung gleicht sich die Temperatur eines Abschnitts an die Temperaturen seiner Nachbarn an. Der Faktor r bestimmt, wie stark pro Schritt ausgeglichen wird.',
  ),
  stabil: fw(
    'Ein numerisches Verfahren ist stabil, wenn kleine Fehler im Lauf der Rechnung nicht anwachsen. Bei der schrittweisen Wärmeleitung hängt das vom Faktor r = a·Δt/Δx² ab, mit der Temperaturleitfähigkeit a, dem Zeitschritt Δt und der Abschnittslänge Δx.',
  ),
  wachstum: fw(
    'Beim Euler-Verfahren für dN/dt = k·N gilt N_neu = N·(1 + k·Δt). Die exakte Lösung ist N(t) = N₀·e^(k·t).',
  ),
  polygon: fw(
    'Ein Euler-Streckenzug verbindet die berechneten Werte nach jedem Zeitschritt geradlinig. Jeder Schritt benutzt die Änderungsrate, die am Anfang des Schritts zum aktuellen Wert gehört.',
  ),
  kapillare: fw(
    'Fließt eine Flüssigkeit durch eine enge Kapillare, ist die Ausflussrate näherungsweise proportional zur Füllhöhe. Beim Euler-Verfahren ändert man h in jedem Schritt um dh/dt·Δt.',
  ),
  proportional: fw(
    'Zwei Größen heißen proportional, wenn ihr Quotient konstant ist. Das Verhältnis zweier Werte der einen Größe stimmt dann mit dem Verhältnis der zugehörigen Werte der anderen überein.',
  ),
  eigenschaften: fw(
    'Das Euler-Verfahren löst Bewegungsgleichungen schrittweise, indem es aus Anfangswerten neue Werte berechnet und diese im nächsten Schritt wieder als Ausgangswerte benutzt. Es ist das einfachste Verfahren dieser Art.',
  ),
  schwingung: fw(
    'Bei der schrittweisen Simulation eines Federpendels ändert man v und x jeweils mit den Werten am Anfang des Zeitschritts. Der Fehler, der dabei pro Schritt entsteht, summiert sich über viele Schritte.',
  ),
  begriffe: fw(
    'Numerische Verfahren ersetzen kontinuierliche Abläufe durch viele kleine Schritte. Dabei braucht man klare Bezeichnungen für die Schrittweite, den Startzustand und die Fehler, die entstehen können.',
  ),
  fehlerarten: fw(
    'Ein Simulationsergebnis kann aus mehreren Gründen vom wirklichen Verhalten abweichen. Man ordnet jede Abweichung der Stelle zu, an der sie entsteht, denn jede Fehlerart erfordert eine andere Abhilfe.',
  ),
  aufwand: fw(
    'Die Anzahl der Zeitschritte ergibt sich aus der Simulationszeit geteilt durch den Zeitschritt. Ist der Fehler proportional zu Δt, kann man mit einem Dreisatz auf die nötige Schrittweite schließen.',
  ),
  schrittwahl: fw(
    'Der Zeitschritt ist ein Kompromiss zwischen Genauigkeit und Rechenaufwand. Ob er passt, prüft man, indem man die Rechnung mit einem anderen Zeitschritt wiederholt und die Ergebnisse vergleicht.',
  ),
  reihenfolge: fw(
    'Die Reihenfolge der Rechenschritte bestimmt, welche Werte in die Berechnung eingehen. Man kann sie so wählen, dass bereits neu berechnete Werte weiterverwendet werden.',
  ),
} as const

const numerisch: Topic['generate'] = mixedVariants(
  val({
    key: 'nu-val-feder-x2',
    q: 'Ein Federpendel (m = 0,50 kg, D = 20 N/m) wird um 10 cm ausgelenkt und aus der Ruhe losgelassen. Es wird mit dem Euler-Verfahren simuliert (Zeitschritt Δt = 0,050 s): Zuerst a = −(D/m)·x, dann v_neu = v + a·Δt und x_neu = x + v·Δt, beides mit den Werten zu Beginn des Schritts. Berechne die Auslenkung nach zwei Zeitschritten. Gib sie in cm an.',
    value: 9.0,
    unit: 'cm',
    eps: 0.05,
    explanation:
      'Es ist D/m = 40 1/s². Schritt 1: a₀ = −40 · 0,10 m = −4,0 m/s², v₁ = 0 − 4,0 · 0,050 = −0,20 m/s, x₁ = 0,10 m + 0 · 0,050 s = 0,10 m. Schritt 2: a₁ = −40 · 0,10 m = −4,0 m/s², v₂ = −0,20 − 0,20 = −0,40 m/s, x₂ = 0,10 m + (−0,20 m/s) · 0,050 s = 0,090 m = 9,0 cm. Die genaue Lösung x = 10 cm · cos(√40·0,10) ≈ 8,1 cm liegt darunter: Im ersten Schritt bewegt sich der Ort im Verfahren noch gar nicht, weil die Anfangsgeschwindigkeit null ist.',
    fachwissen: FW_NU.feder,
  }),
  val({
    key: 'nu-val-rakete-v2',
    q: 'Rakete im Modell: Startmasse 80 t, konstante Schubkraft 1,20 MN, Treibstoffverbrauch 1,0 t/s. Mit dem Euler-Verfahren (Zeitschritt Δt = 10 s, Beschleunigung jeweils aus der Masse zu Beginn des Schritts, a = F/m − g mit g = 9,81 m/s²) soll die Geschwindigkeit nach 20 s berechnet werden. Gib sie in m/s an.',
    value: 125.2,
    unit: 'm/s',
    eps: 0.5,
    explanation:
      'Schritt 1 (m = 80 t): a = 1,20·10⁶ N / 80 000 kg − 9,81 m/s² = 15,00 − 9,81 = 5,19 m/s², v₁ = 5,19 · 10 = 51,9 m/s. Schritt 2 (m = 70 t): a = 1,20·10⁶ N / 70 000 kg − 9,81 m/s² = 17,14 − 9,81 = 7,33 m/s², v₂ = 51,9 + 73,3 ≈ 125,2 m/s.',
    fachwissen: FW_NU.rakete,
  }),
  mc({
    key: 'nu-mc-rakete-unterschaetzt',
    q: 'Die Euler-Rechnung zu einer Rakete im Modell (Zeitschritt 10 s) liefert nach 20 s die Geschwindigkeit 125 m/s. Die genaue Rechnung ergibt etwa 149 m/s. Warum liegt das Euler-Ergebnis hier unter dem genauen Wert?',
    correct: 'Die Beschleunigung nimmt zu, das Verfahren rechnet aber mit dem kleineren Wert vom Schrittanfang.',
    wrong: [
      'Das Verfahren rundet bei jedem Schritt ab, deshalb sinkt das Ergebnis immer systematisch.',
      'Die Rakete verliert im Modell zu viel Masse, deshalb wird sie im Rechenmodell langsamer.',
      'Der Zeitschritt ist zu klein; je kleiner Δt gewählt wird, desto größer wird der Fehler.',
    ],
    explanation:
      'Weil die Rakete Masse verliert, wächst a = F/m − g mit der Zeit. Das Euler-Verfahren rechnet mit dem Wert zu Beginn jedes Schritts, also mit einer zu kleinen mittleren Beschleunigung, und unterschätzt damit die Geschwindigkeit (hier um etwa 16 %). Mit kleineren Zeitschritten verkleinert sich der Fehler; ein kleineres Δt vergrößert ihn nicht.',
    fachwissen: FW_NU.fehlerUrsache,
  }),
  val({
    key: 'nu-val-stab-t2',
    q: 'Ein Stab wird in Abschnitte eingeteilt. Die beiden Randabschnitte haben die festen Temperaturen 100 °C und 20 °C, drei innere Abschnitte T₁, T₂, T₃ haben anfangs 20 °C. Schrittweise Rechnung mit r = 0,25: T_neu = T + r·(T_links + T_rechts − 2·T); alle Werte eines Schritts werden aus den alten Werten berechnet. Berechne T₂ nach zwei Schritten. Gib sie in °C an.',
    value: 25,
    unit: '°C',
    eps: 0.1,
    explanation:
      'Die Reihenfolge der Abschnitte ist 100 | T₁ | T₂ | T₃ | 20. Schritt 1: T₁ = 20 + 0,25·(100 + 20 − 40) = 40 °C, T₂ = 20 + 0,25·(20 + 20 − 40) = 20 °C, T₃ = 20 °C. Schritt 2: T₁ = 40 + 0,25·(100 + 20 − 80) = 50 °C, T₂ = 20 + 0,25·(40 + 20 − 40) = 25 °C. Die Wärme dringt Schritt für Schritt vom heißen Rand in den Stab vor.',
    fachwissen: FW_NU.stab,
  }),
  mc({
    key: 'nu-mc-stab-instabil',
    q: 'Dieselbe Stab-Rechnung (Randtemperaturen 100 °C und 20 °C, innere Abschnitte anfangs 20 °C) wird mit r = 0,8 statt 0,25 durchgeführt. Nach zwei Schritten ergibt sich T₁ = 45,6 °C und T₂ = 71,2 °C. Was folgt daraus?',
    correct: 'Unphysikalisch: Der weiter vom heißen Rand entfernte Abschnitt ist wärmer, das Verfahren ist bei diesem r instabil.',
    wrong: [
      'Das Ergebnis ist richtig, weil bei größerem r die Wärme schneller fließt und sich im Stab verteilt.',
      'Das Ergebnis ist richtig, weil sich die Wärme in der Mitte des Stabes staut und dort sammelt.',
      'Die Rechnung wäre nur dann falsch, wenn eine der Temperaturen 100 °C überstiege.',
    ],
    explanation:
      'Im Stab fällt die Temperatur vom heißen zum kalten Ende; ein Abschnitt, der weiter vom heißen Rand liegt, kann nicht wärmer sein als sein näher gelegener Nachbar. Mit r = 0,8 überschwingt das Verfahren: Schritt 1 liefert T₁ = 84 °C, Schritt 2 senkt T₁ auf 45,6 °C ab und hebt T₂ auf 71,2 °C. Stabil bleibt dieses Verfahren nur für r ≤ 0,5, dazu wählt man einen kleineren Zeitschritt oder größere Abschnitte.',
    fachwissen: FW_NU.stabil,
  }),
  nl({
    key: 'nu-nl-population',
    q: 'Eine Population (N₀ = 100) wächst nach dN/dt = 0,5·N. Das Euler-Verfahren berechnet N(2) schrittweise mit N_neu = N + 0,5·N·Δt. Ordne die Ergebnisse für Δt = 1 und Δt = 0,5 sowie den exakten Wert N(2) = 100·e der Zahlengeraden zu.',
    min: 200,
    max: 280,
    step: 10,
    labelEvery: 2,
    snap: 1,
    tolerance: 3,
    items: [
      { id: 'a', label: 'Δt 1', value: 225 },
      { id: 'b', label: 'Δt 0,5', value: 244 },
      { id: 'c', label: 'exakt', value: 272 },
    ],
    solution: 'Δt = 1: 225; Δt = 0,5: 244; exakt: 272',
    explanation:
      'Δt = 1: 100 → 150 → 225. Δt = 0,5: 100 → 125 → 156,25 → 195,3 → 244,1. Der exakte Wert ist 100·e ≈ 271,8. Mit kleinerem Zeitschritt kommt das Verfahren dem exakten Wert näher, bleibt bei wachsenden Funktionen aber darunter.',
    fachwissen: FW_NU.wachstum,
    instruction: 'Ziehe jedes Ergebnis auf die passende Stelle der Zahlengeraden:',
  }),
  click({
    key: 'nu-click-polygon',
    q: 'Für dN/dt = 0,5·N (N in Tausend, t in h) startet die Euler-Rechnung mit N = 2 bei t = 0 und dem Zeitschritt Δt = 2 h. Markiere den Wert, den das Verfahren nach dem dritten Zeitschritt (t = 6 h) liefert. Waagerechte Achse x: t in h, senkrechte Achse y: N in Tausend.',
    x: 6,
    y: 16,
    xMax: 7,
    yMax: 18,
    markers: [{ x: 0, y: 2, label: 'Start', color: '#1565c0' }],
    explanation:
      'In jedem Schritt wird N mit 1 + 0,5·2 = 2 multipliziert: 2 → 4 → 8 → 16. Nach dem dritten Schritt (t = 6 h) liefert das Verfahren N = 16 Tausend, im Gitter der Punkt (6 | 16). Der exakte Wert 2·e³ ≈ 40 Tausend liegt weit darüber: Der Zeitschritt von 2 h ist für diese Wachstumsrate viel zu groß.',
    fachwissen: FW_NU.polygon,
    instruction: 'Tippe auf den Punkt im Gitter:',
  }),
  drawSeg({
    key: 'nu-draw-kapillare',
    q: 'Ein Gefäß mit enger Kapillare läuft im Modell nach dh/dt = −0,25·h aus (h in cm, t in s). Das Euler-Verfahren mit Δt = 2 s und h(0) = 8 cm liefert Näherungswerte. Zeichne den Euler-Streckenzug durch die Punkte bei t = 0, 2, 4 und 6 s. Waagerechte Achse x: t in s, senkrechte Achse y: h in cm.',
    xMax: 6,
    yMax: 8,
    segments: [
      [[0, 8], [2, 4]],
      [[2, 4], [4, 2]],
      [[4, 2], [6, 1]],
    ],
    solution: 'Streckenzug (0 | 8), (2 | 4), (4 | 2), (6 | 1)',
    explanation:
      'In jedem Schritt ändert sich h um −0,25·h·2 s = −0,5·h, jede Höhe halbiert sich: 8 → 4 → 2 → 1 cm. Der Streckenzug verbindet die Punkte (0 | 8), (2 | 4), (4 | 2) und (6 | 1). Die exakte Lösung h = 8 cm·e^(−0,25·t/s) läge bei t = 6 s mit 1,8 cm etwas darüber.',
    fachwissen: FW_NU.kapillare,
    instruction: 'Zeichne drei Strecken mit dem Streckenwerkzeug durch die Gitterpunkte:',
  }),
  mc({
    key: 'nu-mc-halbierung-dt',
    q: 'Beim Euler-Verfahren beträgt der Fehler nach fester Simulationszeit 8 % bei Δt = 0,20 s. Der Fehler ist proportional zum Zeitschritt. Welcher Fehler ist bei Δt = 0,10 s zu erwarten?',
    correct: 'Etwa 4 %, weil mit dem halben Zeitschritt der Fehler ebenfalls auf die Hälfte sinkt.',
    wrong: [
      'Etwa 2 %, weil sich der Fehler mit dem Quadrat des Zeitschritts ändert.',
      'Etwa 8 %, weil der Fehler nur von der Simulationszeit abhängt.',
      'Etwa 16 %, weil mehr Rechenschritte mehr Fehler erzeugen.',
    ],
    explanation:
      'Proportional zu Δt heißt: Halber Zeitschritt, halber Fehler, also etwa 4 %. Zwar braucht man für dieselbe Zeit doppelt so viele Schritte, die einzelnen Fehler sind aber entsprechend kleiner. Eine quadratische Abhängigkeit würde zu 2 % führen, gilt aber für das einfache Euler-Verfahren nicht.',
    fachwissen: FW_NU.proportional,
  }),
  multi({
    key: 'nu-multi-euler-eigenschaften',
    q: 'Welche Aussagen zum expliziten Euler-Verfahren sind richtig?',
    correct: [
      'Es verwendet die Änderungsrate vom Anfang des Zeitschritts für den ganzen Schritt.',
      'Kleinere Zeitschritte verringern den Fehler, erhöhen aber die Zahl der Rechenschritte.',
      'Die Fehler der einzelnen Schritte summieren sich über die Rechnung auf.',
    ],
    wrong: [
      'Der Fehler hängt nicht von der Größe des Zeitschritts ab.',
      'Das Verfahren braucht keine Anfangsbedingungen, weil es die Werte selbst bestimmt.',
      'Bei genügend kleinem Zeitschritt liefert es nach endlich vielen Schritten den exakten Wert.',
    ],
    explanation:
      'Das Verfahren benutzt in jedem Schritt die Änderungsrate zu Beginn des Schritts. Der Fehler wird mit kleineren Zeitschritten kleiner, der Rechenaufwand wächst. Die kleinen Fehler der einzelnen Schritte summieren sich dabei auf. Der Fehler hängt also vom Zeitschritt ab, ein Startwert ist unverzichtbar, und exakt wird das Ergebnis nur im Grenzfall Δt → 0, nicht nach endlich vielen Schritten.',
    fachwissen: FW_NU.eigenschaften,
  }),
  cause({
    key: 'nu-cause-feder',
    q: 'Eine Federpendel-Simulation mit dem Euler-Verfahren zeigt verschiedene Auffälligkeiten. Ordne jeder Beobachtung die passende Ursache zu.',
    pairs: [
      [
        'Die berechnete Amplitude wächst von Periode zu Periode an.',
        'Das Verfahren erhöht die Energie künstlich, weil es mit den alten Werten rechnet.',
      ],
      [
        'Bei halbiertem Zeitschritt wächst die Amplitude pro Periode nur etwa halb so schnell.',
        'Der Fehler hängt direkt vom Zeitschritt ab und lässt sich durch kleineres Δt verringern.',
      ],
      [
        'Mit einem Zeitschritt, der größer als die Schwingungsdauer ist, liefert die Rechnung sinnlose Werte.',
        'Der Zeitschritt ist viel zu groß, um die Schwingung überhaupt aufzulösen.',
      ],
    ],
    extra: 'Die Federkonstante wurde während der Rechnung verändert.',
    leftTitle: 'Beobachtung',
    rightTitle: 'Ursache',
    explanation:
      'Beim expliziten Euler-Verfahren für die Federschwingung wird die Energie in jedem Schritt um einen kleinen Faktor vergrößert, deshalb wächst die Amplitude. Der Zuwachs ist proportional zum Zeitschritt, mit halbem Δt halbiert er sich. Ist Δt größer als die Schwingungsdauer, wird die Bewegung nicht mehr aufgelöst, und die Ergebnisse sind unbrauchbar. Eine veränderte Federkonstante gehört nicht zu den Ursachen.',
    fachwissen: FW_NU.schwingung,
  }),
  pairs({
    key: 'nu-pairs-begriffe',
    q: 'Beim schrittweisen Rechnen kommen feste Begriffe vor. Ordne jedem Begriff seine Bedeutung zu.',
    pairs: [
      ['Zeitschritt Δt', 'Abstand zweier aufeinanderfolgender Zeitpunkte, für die gerechnet wird.'],
      ['Anfangsbedingung', 'Werte von Ort und Geschwindigkeit zu Beginn der Rechnung.'],
      [
        'Abbruchfehler',
        'Unterschied zum exakten Wert, der entsteht, weil in jedem Schritt nur genähert wird.',
      ],
      [
        'Instabilität',
        'Fehler, der sich von Schritt zu Schritt aufschaukelt und das Ergebnis unbrauchbar macht.',
      ],
    ],
    extra: 'Unsicherheit der Zeitmessung bei einem Experiment.',
    explanation:
      'Der Zeitschritt ist die Schrittweite der Rechnung. Die Anfangsbedingungen legen den Startzustand fest. Der Abbruchfehler entsteht, weil das Verfahren die wirkliche Änderung nur nähert. Von Instabilität spricht man, wenn sich der Fehler von Schritt zu Schritt aufschaukelt. Die Unsicherheit einer Zeitmessung gehört zum Experiment, nicht zum Rechenverfahren.',
    fachwissen: FW_NU.begriffe,
  }),
  multi({
    key: 'nu-multi-fehlerquellen',
    q: 'Eine Simulation weicht vom wirklichen Verhalten ab. Welche Fehlerquellen muss man unterscheiden?',
    correct: [
      'Abbruchfehler des Verfahrens durch zu große Zeitschritte.',
      'Rundungsfehler durch die endliche Zahlendarstellung im Rechner.',
      'Modellfehler durch vernachlässigte Einflüsse.',
    ],
    wrong: [
      'Der Rechner kennt keine Naturgesetze, deshalb sind alle Ergebnisse grundsätzlich ungenau.',
      'Nur Zufallsfehler, die sich durch Mitteln vieler Läufe beseitigen lassen.',
      'Der Fehler hängt nicht vom Verfahren ab, sondern allein von der Rechengeschwindigkeit.',
    ],
    explanation:
      'Drei Arten sind zu trennen: Der Abbruchfehler entsteht durch das Näherungsverfahren und sinkt mit dem Zeitschritt, der Rundungsfehler durch die begrenzte Genauigkeit der Zahlen, und der Modellfehler durch Vereinfachungen im Modell selbst. Ein Simulationsprogramm rechnet die vorgegebenen Gleichungen aus; Zufallsfehler entstehen darin nicht, und die Rechengeschwindigkeit beeinflusst die Genauigkeit nicht direkt.',
    fachwissen: FW_NU.fehlerarten,
  }),
  val({
    key: 'nu-val-schritte',
    q: 'Beim Euler-Verfahren ist der Fehler nach fester Simulationszeit proportional zum Zeitschritt. Bei Δt = 0,25 s beträgt er 6,4 %. Er soll höchstens 0,8 % betragen. Wie viele Zeitschritte braucht man dafür mindestens bei einer Simulationszeit von 5,0 s?',
    value: 160,
    unit: 'Schritte',
    integer: true,
    explanation:
      'Der Fehler soll von 6,4 % auf 0,8 % sinken, also auf den achten Teil. Dann muss auch der Zeitschritt auf den achten Teil sinken: Δt = 0,25 s / 8 = 0,03125 s. Für 5,0 s sind dann 5,0 s / 0,03125 s = 160 Schritte nötig (statt 20 bei Δt = 0,25 s). Der Rechenaufwand wächst im gleichen Verhältnis, in dem der Fehler sinkt.',
    fachwissen: FW_NU.aufwand,
  }),
  mc({
    key: 'nu-mc-cromer',
    q: 'Beim Federpendel wird in jedem Schritt zuerst die neue Geschwindigkeit v_neu = v + a·Δt berechnet und dann mit dieser neuen Geschwindigkeit der Ort x_neu = x + v_neu·Δt (statt mit der alten). Wie verhält sich die berechnete Amplitude über viele Perioden?',
    correct: 'Sie bleibt im Mittel erhalten; die Energie schwankt nur leicht um den richtigen Wert.',
    wrong: [
      'Sie wächst noch schneller als beim einfachen Euler-Verfahren, weil der neue Wert doppelt eingeht.',
      'Sie nimmt stetig ab, weil das Verfahren dadurch eine Art Reibung simuliert.',
      'Sie wächst genauso wie beim einfachen Euler-Verfahren, weil sich nur die Reihenfolge ändert.',
    ],
    explanation:
      'Die geänderte Reihenfolge (Euler-Cromer-Verfahren) nutzt neu berechnete Werte sofort weiter. Dadurch wächst die Energie nicht mehr systematisch an, sondern schwankt nur leicht um den richtigen Wert; die Amplitude bleibt über viele Perioden erhalten. Das ist ein Beispiel dafür, dass schon eine kleine Änderung der Rechenfolge die Eigenschaften eines Verfahrens deutlich verbessern kann.',
    fachwissen: FW_NU.reihenfolge,
  }),
  cause({
    key: 'nu-cause-schrittweite',
    q: 'Bei einer Simulation mit dem Euler-Verfahren zeigen sich unterschiedliche Beobachtungen zur Wahl des Zeitschritts. Ordne jeder Beobachtung die sinnvolle Maßnahme zu.',
    pairs: [
      [
        'Bei halbiertem Zeitschritt ändert sich das Ergebnis nur in der vierten Stelle.',
        'Den größeren Zeitschritt beibehalten, der Rechenaufwand genügt.',
      ],
      [
        'Bei halbiertem Zeitschritt ändert sich das Ergebnis um mehrere Prozent.',
        'Den Zeitschritt weiter verkleinern, bis sich das Ergebnis kaum noch ändert.',
      ],
      [
        'In der Stabrechnung wechseln die Temperaturen benachbarter Abschnitte von Schritt zu Schritt das Vorzeichen der Änderung.',
        'Zeitschritt verkleinern oder Abschnitte länger wählen, so dass r kleiner wird.',
      ],
    ],
    extra: 'Die Rechengenauigkeit des Rechners absichtlich verringern.',
    leftTitle: 'Beobachtung',
    rightTitle: 'Maßnahme',
    explanation:
      'Ändert sich das Ergebnis bei halbem Zeitschritt kaum, ist der Abbruchfehler bereits klein und weitere Schritte kosten nur Rechenzeit. Ändert es sich stark, ist der Zeitschritt noch zu groß. Das Hin- und Herspringen der Temperaturen ist ein Zeichen von Instabilität; sie verschwindet, wenn r = a·Δt/Δx² genügend klein wird. Eine geringere Rechengenauigkeit verbessert keines der Probleme.',
    fachwissen: FW_NU.schrittwahl,
  }),
)

// ─── Export ──────────────────────────────────────────────────────────────────

/** Szenario-Gruppen (Regel 0c): Aufgaben mit demselben Datensatz teilen eine Content-Identität. */
const SCENARIO_GROUPS: Record<string, string> = {
  // grenzen
  [`${K}gr-val-tank-konstant`]: 'j11lb4-szenario-tank-konstanter-pegel',
  [`${K}gr-mc-tank-doppelt`]: 'j11lb4-szenario-tank-konstanter-pegel',
  [`${K}gr-nl-kleinwinkel`]: 'j11lb4-szenario-kleinwinkel-abweichung',
  [`${K}gr-sort-kleinwinkel`]: 'j11lb4-szenario-kleinwinkel-abweichung',
  [`${K}gr-val-stab-tau`]: 'j11lb4-szenario-stab-einschwingen',
  [`${K}gr-mc-einschwing`]: 'j11lb4-szenario-stab-einschwingen',
  // simulation
  [`${K}si-val-hefe-r`]: 'j11lb4-szenario-hefe-simulation',
  [`${K}si-bar-abweichung`]: 'j11lb4-szenario-hefe-simulation',
  // numerisch
  [`${K}nu-mc-halbierung-dt`]: 'j11lb4-szenario-euler-fehler-proportional',
  [`${K}nu-val-schritte`]: 'j11lb4-szenario-euler-fehler-proportional',
  [`${K}nu-val-rakete-v2`]: 'j11lb4-szenario-euler-rakete',
  [`${K}nu-mc-rakete-unterschaetzt`]: 'j11lb4-szenario-euler-rakete',
  [`${K}nu-val-stab-t2`]: 'j11lb4-szenario-euler-stab',
  [`${K}nu-mc-stab-instabil`]: 'j11lb4-szenario-euler-stab',
}

const withScenarioGroups =
  (gen: Topic['generate']): Topic['generate'] =>
  (rng) => {
    const task = gen(rng)
    const group = task.dedupeKey ? SCENARIO_GROUPS[task.dedupeKey] : undefined
    return group ? { ...task, contentIds: [...(task.contentIds ?? []), group] } : task
  }

export const PHYSIK_J11LK_LB4_NEU_GENERATORS: Record<string, Topic['generate']> = {
  'ph-j11lk-lb4-annahmen': withScenarioGroups(annahmen),
  'ph-j11lk-lb4-grenzen': withScenarioGroups(grenzen),
  'ph-j11lk-lb4-simulation': withScenarioGroups(simulation),
  'ph-j11lk-lb4-numerisch': withScenarioGroups(numerisch),
}
