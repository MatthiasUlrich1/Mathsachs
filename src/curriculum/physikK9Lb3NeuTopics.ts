/**
 * Physik Gymnasium Sachsen, Klasse 9, Lernbereich 3: Bewegungsgesetze.
 * Neu-Aufgabenbanken für bisher leere Themen (händisch formuliert; neu: true / released: false,
 * nur für Prüfer und Entwickler sichtbar).
 *
 *   - ph-k9-lb3-gleichfoermig  Gleichförmige Bewegung (Durchschnitt, Begegnen/Einholen, Messen)
 *   - ph-k9-lb3-beschleunigung  Beschleunigung (a = Δv/Δt, aus der Ruhe v = a·t, s = ½·a·t²)
 *   - ph-k9-lb3-freiefall  Freier Fall (g ≈ 9,81 m/s², Fallzeit, Fallhöhe, Aufprallgeschwindigkeit)
 *   - ph-k9-lb3-diagramme  s-t- und v-t-Diagramme (Steigung, Fläche unter v-t = Weg)
 *   - ph-k9-lb3-newton  Kraft und Bewegung (Einblick: Trägheit, F = m·a)
 *
 * Konventionen:
 * - Ortsfaktor / Fallbeschleunigung: physik8.ts und physik9.ts verwenden kein g (physik7.ts rechnet
 *   mit g ≈ 10 N/kg). Für Freier Fall und Newton gilt hier g ≈ 9,81 m/s² (= 9,81 N/kg), und der Wert
 *   steht in jeder Aufgabe, die ihn braucht. Luftwiderstand wird dort ausdrücklich vernachlässigt.
 * - Keine Differentialrechnung, keine Vektoren: Geschwindigkeit, Beschleunigung und Kraft sind
 *   Beträge bzw. Zahlen mit Vorzeichen auf einer Geraden.
 * - Abgrenzung: K6 LB2 (gleichförmige Bewegung einfach, v = s/t in km/h und m/s, einfaches
 *   Weg-Zeit-Diagramm) bleibt dort; hier Durchschnittsgeschwindigkeit, Begegnung/Einholen,
 *   Messverfahren. Das handgeschriebene ph-k9-lb3-bewegung (physik9.ts: s = v·t mit ganzen Zahlen,
 *   a aus v₀/v/t, Schieberegler) wird nicht wiederholt. Kurvenbewegung und Zentripetalkraft gehören
 *   zu K9 LBW (Kurven) und kommen hier nicht vor.
 * - Zufall wählt nur zwischen von Hand formulierten Szenarien (jede Aufgabe mit eigenem dedupeKey).
 * - Diagramm-Aufgaben (Thema s-t/v-t) lesen Werte aus einem Koordinatengitter (generateCoordinateSceneSvg
 *   aus coordinateScene.ts, Linienzug als Strecken); das Bild zeigt nur Gitter, Skala und Kurve, nie
 *   Lösungswerte. Die Achsengrößen (t, s, v) nennt der Aufgabentext.
 * - km/h <-> m/s kommt bewusst nur in 3 Aufgaben vor (ICE, Überholen, Bungee); sonst rechnen die
 *   Aufgaben in m/s (Abgrenzung K6 LB2).
 * - Newton-Thema (Einblick): nur Trägheit und F = m·a, Antriebs- minus Reibungskraft mit kleinen
 *   ganzen Zahlen; kein 3. newtonsches Gesetz.
 *
 * Regeln (docs/PHYSIK-GYM-AUSBAU-PLAN.md, physik-agent-regeln):
 * - Alles bleibt neu: true / released: false; freigegebene Generatoren (physik9.ts) werden
 *   nicht angefasst. HAND_WRITTEN (physik9.ts) gewinnt bei Überschneidung.
 * - Jede Aufgabe hat einen eigenen dedupeKey (Präfix ph:k9n:), mindestens 10 unique Aufgaben je
 *   Thema, disjunkt zu den Geschwister-Themen (auch den handgeschriebenen) desselben Lernbereichs.
 * Prüfen: npx vitest run physikNeuQuality -t "K9 LB3"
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
  numberLineTask,
  pairMatchTask,
  valueTask,
} from './taskHelpers'
import type { Fachwissen, Task, Topic } from './types'

export const PHYSIK_K9_LB3_NEU_TOPIC_IDS: readonly string[] = [
  'ph-k9-lb3-gleichfoermig',
  'ph-k9-lb3-beschleunigung',
  'ph-k9-lb3-freiefall',
  'ph-k9-lb3-diagramme',
  'ph-k9-lb3-newton',
]

// ─── Hilfsfunktionen (nur in dieser Datei) ───────────────────────────────────

const WIKI = 'https://de.wikipedia.org/wiki/'

/** Quelle nur bei inhaltlich geprüfter Wikipedia-Seite; ohne `page` bleibt das Fachwissen ohne Link. */
const fw = (text: string, quelle?: string, page?: string): Fachwissen =>
  quelle && page ? { text, quelle: `Wikipedia: ${quelle}`, url: `${WIKI}${page}` } : { text }

const shuf = <T>(rng: Rng, items: readonly T[]): T[] => {
  const out = [...items]
  for (let i = out.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1))
    ;[out[i], out[j]] = [out[j]!, out[i]!]
  }
  return out
}

type Gen = (rng: Rng) => Task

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
  /** Optionale Grafik (SVG) zur Frage. */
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
      ...(o.visual ? { visualContent: o.visual } : {}),
      dedupeKey: `ph:k9n:${o.key}`,
    })

interface MultiInput {
  key: string
  q: string
  correct: string[]
  wrong: string[]
  explanation: string
  fachwissen: Fachwissen
  instruction?: string
}

const multi =
  (o: MultiInput): Gen =>
  () =>
    multiSelectTask({
      question: o.q,
      choices: [...o.correct, ...o.wrong],
      correct: o.correct,
      solution: o.correct.join('; '),
      explanation: o.explanation,
      instruction: o.instruction ?? 'Tippe alle zutreffenden Aussagen:',
      fachwissen: o.fachwissen,
      dedupeKey: `ph:k9n:${o.key}`,
    })

interface PairsInput {
  key: string
  q: string
  pairs: ReadonlyArray<readonly [string, string]>
  extra: string
  explanation: string
  fachwissen: Fachwissen
  instruction?: string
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
        o.instruction ??
        'Tippe links einen Eintrag, dann rechts die passende Angabe. Eine Angabe rechts bleibt übrig.',
      fachwissen: o.fachwissen,
      dedupeKey: `ph:k9n:${o.key}`,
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
      instruction: 'Tippe links eine Änderung, dann rechts die passende Wirkung. Eine Wirkung rechts bleibt übrig.',
      fachwissen: o.fachwissen,
      dedupeKey: `ph:k9n:${o.key}`,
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
      dedupeKey: `ph:k9n:${o.key}`,
      rng,
    })

interface ValueInput {
  key: string
  q: string
  value: number
  unit: string
  /** Lösungstext mit deutschem Dezimalkomma, z. B. „16 km/h“. */
  solution: string
  explanation: string
  fachwissen: Fachwissen
  eps?: number
  /** Optionale Grafik (SVG), aus der Werte abgelesen werden. */
  visual?: string
}

const val =
  (o: ValueInput): Gen =>
  () =>
    valueTask({
      question: o.q,
      answerKind: Number.isInteger(o.value) && o.eps === undefined ? 'integer' : 'decimal',
      unit: o.unit,
      value: o.value,
      solution: o.solution,
      explanation: o.explanation,
      fachwissen: o.fachwissen,
      dedupeKey: `ph:k9n:${o.key}`,
      ...(o.eps !== undefined ? { eps: o.eps } : {}),
      ...(o.visual ? { visualContent: o.visual } : {}),
    })

interface LineInput {
  key: string
  q: string
  min: number
  max: number
  step: number
  labelStep: number
  value: number
  eps: number
  solution: string
  explanation: string
  fachwissen: Fachwissen
}

const line =
  (o: LineInput): Gen =>
  () => ({
    ...numberLineTask({
      question: o.q,
      min: o.min,
      max: o.max,
      step: o.step,
      labelStep: o.labelStep,
      value: o.value,
      eps: o.eps,
      solution: o.solution,
      explanation: o.explanation,
    }),
    fachwissen: o.fachwissen,
    dedupeKey: `ph:k9n:${o.key}`,
  })

interface BarInput {
  key: string
  q: string
  categories: string[]
  data: number[]
  yMax: number
  step: number
  yLabel: string
  solution: string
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
      solution: o.solution,
      explanation: o.explanation,
      dedupeKey: `ph:k9n:${o.key}`,
    }),
    fachwissen: o.fachwissen,
  })

interface MeterSetInput {
  key: string
  q: string
  max: number
  majorStep: number
  minorStep: number
  value: number
  solution: string
  explanation: string
  fachwissen: Fachwissen
}

/** Kraftmesser: der Lernende zieht die Markierung auf eine berechnete Kraft. */
const kraftmesserSet =
  (o: MeterSetInput): Gen =>
  () =>
    withFw(
      meterReadTask({
        question: o.q,
        instrument: 'kraftmesser',
        mode: 'set',
        min: 0,
        max: o.max,
        majorStep: o.majorStep,
        minorStep: o.minorStep,
        unit: 'N',
        value: o.value,
        range: `Messbereich 0 … ${o.max} N`,
        solution: o.solution,
        explanation: o.explanation,
        dedupeKey: `ph:k9n:${o.key}`,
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
  solution: string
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
      xRange: [0, o.xMax],
      yRange: [0, o.yMax],
      solution: o.solution,
      explanation: o.explanation,
      instruction: o.instruction ?? 'Tippe auf den passenden Punkt im Diagramm:',
    }),
    fachwissen: o.fachwissen,
    dedupeKey: `ph:k9n:${o.key}`,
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
  segments: ReadonlyArray<readonly [Pt, Pt]>
  solution: string
  explanation: string
  fachwissen: Fachwissen
  instruction: string
}

const draw =
  (o: DrawInput): Gen =>
  () => {
    const solutionScene: CoordinateScene = {
      xRange: [0, o.xMax],
      yRange: [0, o.yMax],
      cellSize: 34,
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
        yRange: [0, o.yMax],
        snap: 'integer',
      }),
      fachwissen: o.fachwissen,
      dedupeKey: `ph:k9n:${o.key}`,
    }
  }

/**
 * Ablese-Diagramm über die vorhandene Koordinaten-Szene (Gitter mit ganzzahligen Marken, Linienzug
 * als Strecken, keine Beschriftung an der Kurve). Die Achsengrößen nennt die Aufgabe im Text.
 */
const diagramScene = (xMax: number, yMax: number, pts: ReadonlyArray<Pt>, cellSize = 28): string =>
  generateCoordinateSceneSvg({
    xRange: [0, xMax],
    yRange: [0, yMax],
    cellSize,
    snap: 'integer',
    objects: pts.slice(1).map((p, i) => seg(`d${i + 1}`, pts[i]!, p)),
  })

// ─── 1) Gleichförmige Bewegung (vertieft) ────────────────────────────────────

const FW_GF = {
  basis: fw(
    'Bei einer gleichförmigen Bewegung ist die Geschwindigkeit konstant, in gleichen Zeitabschnitten werden gleiche Strecken zurückgelegt. Es gilt v = s / t, umgestellt s = v · t und t = s / v.',
    'Gleichförmige Bewegung',
    'Gleichförmige_Bewegung',
  ),
  durchschnitt: fw(
    'Die Durchschnittsgeschwindigkeit ist der Quotient aus der gesamten Strecke und der gesamten Zeit: v = s_ges / t_ges. Sie ist nicht der Mittelwert der Teilgeschwindigkeiten, weil die Teilstrecken unterschiedlich lange dauern.',
    'Durchschnittsgeschwindigkeit',
    'Durchschnittsgeschwindigkeit',
  ),
  begegnung: fw(
    'Fahren zwei Körper gleichzeitig aufeinander zu, nimmt ihr Abstand mit der Summe der Geschwindigkeiten ab: t = s / (v₁ + v₂). Fahren sie in dieselbe Richtung, schrumpft der Abstand nur mit dem Unterschied der Geschwindigkeiten: t = Abstand / (v₂ − v₁).',
    'Gleichförmige Bewegung',
    'Gleichförmige_Bewegung',
  ),
  echo: fw(
    'Beim Echolot legt das Signal den Weg zum Meeresboden und wieder zurück, also die doppelte Tiefe: 2 · h = v · t. Die Schallgeschwindigkeit hängt vom Stoff ab, in Wasser beträgt sie etwa 1 500 m/s.',
    'Echolot',
    'Echolot',
  ),
  umrechnen: fw(
    'Zwischen den Einheiten gilt 1 m/s = 3,6 km/h. Von km/h nach m/s teilt man deshalb durch 3,6, von m/s nach km/h multipliziert man mit 3,6.',
    'Geschwindigkeit',
    'Geschwindigkeit',
  ),
  position: fw(
    'Startet ein Körper nicht bei s = 0, sondern bei der Marke s₀, gilt s = s₀ + v · t. Der Anfangswert s₀ wird nur einmal addiert, die Geschwindigkeit bestimmt, wie viel Strecke pro Sekunde dazukommt.',
    'Gleichförmige Bewegung',
    'Gleichförmige_Bewegung',
  ),
  erkennen: fw(
    'Eine Bewegung ist gleichförmig, wenn sich der Betrag der Geschwindigkeit nicht ändert und die Bahn gerade ist. Ändert sich die Geschwindigkeit oder die Bewegungsrichtung, ist die Bewegung nicht gleichförmig.',
    'Gleichförmige Bewegung',
    'Gleichförmige_Bewegung',
  ),
  proportional: fw(
    'Bei gleichförmiger Bewegung sind Strecke und Zeit direkt proportional (s ~ t, wenn v fest ist). Für eine feste Strecke sind Geschwindigkeit und Zeit dagegen umgekehrt proportional (v ~ 1 / t).',
    'Gleichförmige Bewegung',
    'Gleichförmige_Bewegung',
  ),
  licht: fw(
    'Mit zwei Lichtschranken im festen Abstand Δs misst man die Zeit Δt zwischen dem Auslösen der ersten und der zweiten Schranke. Daraus folgt v = Δs / Δt, die mittlere Geschwindigkeit auf dieser Messstrecke.',
  ),
  tacho: fw(
    'Der Tacho zeigt die Momentangeschwindigkeit, also den Wert in genau diesem Augenblick. Bei Anfahren, Bremsen und Ampelstopps ändert sie sich ständig und sagt deshalb wenig über die ganze Fahrt aus.',
  ),
  ueberholen: fw(
    'Beim Überholen auf gerader Strecke zählt nur der Geschwindigkeitsunterschied: Der Überholende gewinnt pro Sekunde Δv = v₂ − v₁ gegenüber dem anderen Fahrzeug. Die nötige Zeit ist t = (aufzuholende Strecke) / Δv.',
    'Gleichförmige Bewegung',
    'Gleichförmige_Bewegung',
  ),
} as const

const gleichfoermig: Topic['generate'] = mixedVariants(
  val({
    key: 'bw-gf-radtour-durchschnitt',
    q: 'Auf einer Radtour fährt Jonas zuerst 30 km in 1,5 Stunden. Danach folgt ein Anstieg: Die nächsten 10 km braucht er 1 Stunde. Wie groß ist seine Durchschnittsgeschwindigkeit auf der gesamten Tour?',
    value: 16,
    unit: 'km/h',
    solution: '16 km/h',
    explanation:
      'Gesamtstrecke 30 km + 10 km = 40 km, Gesamtzeit 1,5 h + 1 h = 2,5 h. Die Durchschnittsgeschwindigkeit ist 40 km / 2,5 h = 16 km/h. Der Mittelwert der Teilgeschwindigkeiten (20 km/h und 10 km/h) wäre mit 15 km/h falsch, weil beide Abschnitte verschieden lange dauern.',
    fachwissen: FW_GF.durchschnitt,
  }),
  val({
    key: 'bw-gf-lager-hin-zurueck',
    q: 'Ein Lkw fährt 120 km mit 60 km/h zu einem Lager und auf demselben Weg mit 40 km/h zurück. Berechne die Durchschnittsgeschwindigkeit der gesamten Fahrt.',
    value: 48,
    unit: 'km/h',
    solution: '48 km/h',
    explanation:
      'Hinfahrt: 120 km / 60 km/h = 2 h. Rückfahrt: 120 km / 40 km/h = 3 h. Insgesamt 240 km in 5 h, also 240 km / 5 h = 48 km/h. Der Mittelwert 50 km/h ist falsch, weil der Lkw auf dem langsamen Rückweg mehr Zeit verbringt.',
    fachwissen: FW_GF.durchschnitt,
  }),
  val({
    key: 'bw-gf-echolot-tiefe',
    q: 'Ein Forschungsschiff sendet ein Schallsignal senkrecht nach unten. Das Echo vom Meeresboden kommt nach 0,40 s zurück. Im Wasser beträgt die Schallgeschwindigkeit 1 500 m/s. Wie tief ist das Wasser?',
    value: 300,
    unit: 'm',
    solution: '300 m',
    explanation:
      'In 0,40 s legt der Schall 1 500 m/s · 0,40 s = 600 m zurück. Das ist der Hin- und der Rückweg, die Wassertiefe ist die Hälfte davon: 600 m / 2 = 300 m.',
    fachwissen: FW_GF.echo,
  }),
  val({
    key: 'bw-gf-zuege-begegnen',
    q: 'Zwei Züge stehen 300 km voneinander entfernt auf derselben Strecke und fahren gleichzeitig aufeinander zu, der eine mit 90 km/h, der andere mit 60 km/h. Nach wie vielen Stunden begegnen sie sich?',
    value: 2,
    unit: 'h',
    solution: '2 h',
    explanation:
      'Der Abstand schrumpft mit 90 km/h + 60 km/h = 150 km/h. Daher treffen sie sich nach 300 km / 150 km/h = 2 h. Zur Kontrolle: Der erste Zug hat dann 180 km zurückgelegt, der zweite 120 km, zusammen 300 km.',
    fachwissen: FW_GF.begegnung,
  }),
  val({
    key: 'bw-gf-radfahrer-einholen',
    q: 'Anna fährt mit 15 km/h los. Eine Stunde später startet Ben am selben Ort mit 20 km/h hinterher. Wie viele Stunden nach seinem Start holt Ben Anna ein?',
    value: 3,
    unit: 'h',
    solution: '3 h',
    explanation:
      'Anna hat bei Bens Start schon 15 km Vorsprung. Ben gewinnt pro Stunde 20 km − 15 km = 5 km dazu. Er braucht also 15 km / 5 km/h = 3 h. Kontrolle: Ben fährt 60 km, Anna 4 h · 15 km/h = 60 km.',
    fachwissen: FW_GF.begegnung,
  }),
  val({
    key: 'bw-gf-ice-900m',
    q: 'Ein ICE fährt gleichförmig mit 216 km/h. Welche Strecke legt er in 15 s zurück?',
    value: 900,
    unit: 'm',
    solution: '900 m',
    explanation:
      '216 km/h : 3,6 = 60 m/s. In 15 s legt der Zug 60 m/s · 15 s = 900 m zurück.',
    fachwissen: FW_GF.umrechnen,
  }),
  line({
    key: 'bw-gf-laeufer-marke',
    q: 'Entlang einer Laufstrecke sind alle 10 m Marken angebracht. Ein Läufer startet bei der Marke 20 m und läuft gleichförmig mit 4 m/s weiter. Stelle ein, bei welcher Marke er sich nach 6 s befindet.',
    min: 0,
    max: 60,
    step: 1,
    labelStep: 10,
    value: 44,
    eps: 0.5,
    solution: '44 m',
    explanation:
      'In 6 s kommen 4 m/s · 6 s = 24 m dazu. Der Läufer startet aber nicht bei 0, sondern bei 20 m: 20 m + 24 m = 44 m.',
    fachwissen: FW_GF.position,
  }),
  multi({
    key: 'bw-gf-erkennen-multi',
    q: 'Welche dieser Bewegungen sind (näherungsweise) gleichförmig?',
    correct: [
      'Eine Rolltreppe befördert Personen mit gleichbleibender Geschwindigkeit nach oben.',
      'Ein Auto fährt mit eingeschaltetem Tempomat auf gerader, ebener Autobahn.',
      'Ein Paket liegt auf einem Förderband, das mit konstanter Geschwindigkeit läuft.',
    ],
    wrong: [
      'Ein Stein fällt von einer Brücke ins Wasser.',
      'Ein Fahrrad rollt ohne Treten einen Berg hinauf und wird langsamer.',
      'Ein Fahrstuhl setzt sich aus dem Stillstand nach oben in Bewegung.',
    ],
    explanation:
      'Rolltreppe, Tempomatfahrt und Förderband haben eine gleichbleibende Geschwindigkeit auf gerader Bahn. Beim fallenden Stein, beim auslaufenden Fahrrad und beim Anfahren des Fahrstuhls ändert sich die Geschwindigkeit.',
    fachwissen: FW_GF.erkennen,
  }),
  cause({
    key: 'bw-gf-proportional-zuordnen',
    q: 'Ein Körper bewegt sich gleichförmig. Wie ändert sich die genannte Größe, wenn man die Bedingungen ändert?',
    pairs: [
      ['Gleiche Zeit, doppelte Geschwindigkeit: die Strecke', 'wird doppelt so groß'],
      ['Gleiche Strecke, doppelte Geschwindigkeit: die Zeit', 'wird halbiert'],
      ['Gleiche Geschwindigkeit, dreifache Zeit: die Strecke', 'wird dreimal so groß'],
      ['Gleiche Strecke, dreifache Zeit: die Geschwindigkeit', 'sinkt auf ein Drittel'],
    ],
    extra: 'bleibt unverändert',
    leftTitle: 'Änderung',
    rightTitle: 'Wirkung',
    explanation:
      'Strecke und Zeit sind bei fester Geschwindigkeit proportional, deshalb wächst die Strecke mit der Zeit und mit der Geschwindigkeit. Für eine feste Strecke gilt umgekehrt: Je schneller, desto kürzer die Zeit, und je länger die Zeit, desto kleiner die Geschwindigkeit.',
    fachwissen: FW_GF.proportional,
  }),
  mc({
    key: 'bw-gf-tacho-durchschnitt',
    q: 'Ein Auto legt in 2 Stunden genau 100 km zurück. Zwischendurch zeigte der Tacho 0 km/h an der Ampel, 80 km/h und 110 km/h. Was bedeutet der Wert 100 km : 2 h = 50 km/h?',
    correct: 'Die Durchschnittsgeschwindigkeit der gesamten Fahrt.',
    wrong: [
      'Die Geschwindigkeit, die der Tacho am häufigsten anzeigte.',
      'Die Momentangeschwindigkeit am Ende der Fahrt.',
      'Die kleinste Geschwindigkeit, die das Auto während der Fahrt hatte.',
    ],
    explanation:
      'Der Quotient aus Gesamtstrecke und Gesamtzeit liefert die Durchschnittsgeschwindigkeit. Sie beschreibt die gesamte Fahrt und muss zu keinem Zeitpunkt auf dem Tacho gestanden haben. Die kleinste Geschwindigkeit war sogar 0 km/h an der Ampel.',
    fachwissen: FW_GF.tacho,
  }),
  val({
    key: 'bw-gf-ueberholen-zeit',
    q: 'Ein Pkw fährt mit 108 km/h hinter einem Lkw, der mit 72 km/h fährt. Zum Überholen muss der Pkw insgesamt 60 m gegenüber dem Lkw gutmachen (Fahrzeuglängen und Sicherheitsabstände). Wie lange dauert das?',
    value: 6,
    unit: 's',
    solution: '6 s',
    explanation:
      '108 km/h = 30 m/s und 72 km/h = 20 m/s. Der Pkw gewinnt pro Sekunde 30 m/s − 20 m/s = 10 m/s auf den Lkw. Für 60 m braucht er 60 m / 10 m/s = 6 s.',
    fachwissen: FW_GF.ueberholen,
  }),
  val({
    key: 'bw-gf-pace-kmh',
    q: 'Eine Läuferin läuft 10 km mit gleichbleibendem Tempo von 5 Minuten pro Kilometer. Wie groß ist ihre Geschwindigkeit in km/h?',
    value: 12,
    unit: 'km/h',
    solution: '12 km/h',
    explanation:
      'Für 1 km braucht sie 5 min. Eine Stunde hat 60 min, in dieser Zeit schafft sie 60 min : 5 min = 12 Kilometer. Ihre Geschwindigkeit beträgt also 12 km/h.',
    fachwissen: FW_GF.basis,
  }),
  val({
    key: 'bw-gf-lichtschranke-wagen',
    q: 'Zwei Lichtschranken stehen 1,50 m voneinander entfernt auf einer Fahrbahn. Ein Wagen löst die erste aus und nach 0,60 s die zweite. Wie groß ist seine (mittlere) Geschwindigkeit auf dieser Strecke?',
    value: 2.5,
    unit: 'm/s',
    solution: '2,5 m/s',
    explanation: 'Der Wagen legt Δs = 1,50 m in Δt = 0,60 s zurück: v = 1,50 m / 0,60 s = 2,5 m/s.',
    fachwissen: FW_GF.licht,
  }),
)

// ─── 2) Beschleunigung ───────────────────────────────────────────────────────

const FW_BE = {
  def: fw(
    'Die Beschleunigung a gibt an, wie stark sich die Geschwindigkeit pro Zeit ändert: a = Δv / Δt. Ihre Einheit ist m/s², also (m/s) pro s.',
    'Beschleunigung',
    'Beschleunigung',
  ),
  ruhe: fw(
    'Bei gleichmäßiger Beschleunigung aus der Ruhe gilt v = a · t und s = ½ · a · t². Die Geschwindigkeit wächst also proportional zur Zeit, der Weg dagegen mit dem Quadrat der Zeit.',
    'Gleichmäßig beschleunigte Bewegung',
    'Gleichmäßig_beschleunigte_Bewegung',
  ),
  mittel: fw(
    'Bei gleichmäßiger Beschleunigung aus der Ruhe ist die mittlere Geschwindigkeit halb so groß wie die Endgeschwindigkeit. Deshalb gilt s = ½ · v · t, also v = 2 · s / t und nicht v = s / t.',
    'Gleichmäßig beschleunigte Bewegung',
    'Gleichmäßig_beschleunigte_Bewegung',
  ),
  bremsen: fw(
    'Beim Abbremsen ist die Geschwindigkeitsänderung Δv = v_end − v_anfang negativ, damit auch die Beschleunigung a = Δv / Δt. Der Betrag dieser negativen Beschleunigung heißt auch Verzögerung.',
    'Beschleunigung',
    'Beschleunigung',
  ),
  umstellen: fw(
    'Aus s = ½ · a · t² folgt durch Umstellen t = √(2 · s / a) und a = 2 · s / t². Die Zeit erhält man also aus der Wurzel, nicht durch einfaches Teilen.',
    'Gleichmäßig beschleunigte Bewegung',
    'Gleichmäßig_beschleunigte_Bewegung',
  ),
  tabelle: fw(
    'Bei gleichmäßiger Beschleunigung aus der Ruhe wächst die Geschwindigkeit in gleichen Zeitschritten um gleiche Beträge (v ~ t). Der insgesamt zurückgelegte Weg wächst dagegen quadratisch (s ~ t²), sodass in jeder Sekunde mehr Strecke dazukommt als in der vorigen.',
    'Gleichmäßig beschleunigte Bewegung',
    'Gleichmäßig_beschleunigte_Bewegung',
  ),
  proportional: fw(
    'Bei gleichmäßiger Beschleunigung aus der Ruhe gilt v = a · t und s = ½ · a · t², also v ~ t und s ~ t². Ändert sich die Zeit um den Faktor k, ändert sich die Geschwindigkeit um den Faktor k, der Weg aber um den Faktor k².',
    'Gleichmäßig beschleunigte Bewegung',
    'Gleichmäßig_beschleunigte_Bewegung',
  ),
} as const

const beschleunigung: Topic['generate'] = mixedVariants(
  val({
    key: 'bw-be-kleinwagen-anfahren',
    q: 'Ein Kleinwagen beschleunigt aus dem Stand gleichmäßig in 10 s auf 30 m/s. Wie groß ist seine Beschleunigung?',
    value: 3,
    unit: 'm/s²',
    solution: '3 m/s²',
    explanation:
      'Die Geschwindigkeit ändert sich in 10 s um Δv = 30 m/s − 0 m/s = 30 m/s, also a = Δv / Δt = 30 m/s / 10 s = 3 m/s².',
    fachwissen: FW_BE.def,
  }),
  val({
    key: 'bw-be-strassenbahn-bremst',
    q: 'Eine Straßenbahn bremst gleichmäßig innerhalb von 2 s von 10 m/s auf 5 m/s ab. Berechne die Beschleunigung als Zahl mit Vorzeichen.',
    value: -2.5,
    unit: 'm/s²',
    solution: '−2,5 m/s²',
    explanation:
      'Die Geschwindigkeitsänderung ist Δv = 5 m/s − 10 m/s = −5 m/s. Daraus folgt a = −5 m/s / 2 s = −2,5 m/s². Das Minuszeichen zeigt das Abbremsen an.',
    fachwissen: FW_BE.bremsen,
  }),
  val({
    key: 'bw-be-rakete-endgeschwindigkeit',
    q: 'Eine Modellrakete wird aus der Ruhe 4 s lang mit konstant 15 m/s² nach oben beschleunigt. Welche Geschwindigkeit hat sie am Ende dieser Brennphase?',
    value: 60,
    unit: 'm/s',
    solution: '60 m/s',
    explanation: 'Aus der Ruhe gilt v = a · t = 15 m/s² · 4 s = 60 m/s.',
    fachwissen: FW_BE.ruhe,
  }),
  val({
    key: 'bw-be-radfahrer-strecke',
    q: 'Ein Radfahrer fährt aus dem Stand mit der konstanten Beschleunigung 1,2 m/s² an. Welche Strecke legt er in den ersten 5 s zurück?',
    value: 15,
    unit: 'm',
    solution: '15 m',
    explanation: 'Aus der Ruhe gilt s = ½ · a · t² = ½ · 1,2 m/s² · (5 s)² = 0,6 · 25 m = 15 m.',
    fachwissen: FW_BE.ruhe,
  }),
  val({
    key: 'bw-be-auto-100m-zeit',
    q: 'Ein Auto startet aus dem Stand und beschleunigt gleichmäßig mit 2,0 m/s². Nach wie vielen Sekunden hat es 100 m zurückgelegt?',
    value: 10,
    unit: 's',
    solution: '10 s',
    explanation:
      'Aus s = ½ · a · t² folgt t² = 2 · s / a = 2 · 100 m / 2,0 m/s² = 100 s². Also ist t = √100 s² = 10 s. Kontrolle: ½ · 2,0 · 10² = 100 m.',
    fachwissen: FW_BE.umstellen,
  }),
  val({
    key: 'bw-be-schlitten-beschleunigung',
    q: 'Ein Schlitten startet aus der Ruhe und rutscht einen Hang hinunter. Nach 6 s hat er gleichmäßig beschleunigt 18 m zurückgelegt. Wie groß ist seine Beschleunigung?',
    value: 1,
    unit: 'm/s²',
    solution: '1 m/s²',
    explanation:
      'Aus s = ½ · a · t² folgt a = 2 · s / t² = 2 · 18 m / (6 s)² = 36 m / 36 s² = 1 m/s².',
    fachwissen: FW_BE.umstellen,
  }),
  val({
    key: 'bw-be-wagen-endgeschwindigkeit-aus-weg',
    q: 'Ein Versuchswagen startet aus der Ruhe und legt gleichmäßig beschleunigt in 5 s eine Strecke von 25 m zurück. Wie schnell ist er nach diesen 5 s?',
    value: 10,
    unit: 'm/s',
    solution: '10 m/s',
    explanation:
      'Die mittlere Geschwindigkeit beträgt 25 m / 5 s = 5 m/s. Sie ist bei gleichmäßiger Beschleunigung aus der Ruhe die Hälfte der Endgeschwindigkeit, also ist v = 2 · 5 m/s = 10 m/s. (Probe: a = 2 m/s², v = a · t = 10 m/s.)',
    fachwissen: FW_BE.mittel,
  }),
  mc({
    key: 'bw-be-bedeutung-3ms2',
    q: 'Ein Körper bewegt sich mit der Beschleunigung a = 3 m/s². Was bedeutet das?',
    correct: 'Seine Geschwindigkeit nimmt in jeder Sekunde um 3 m/s zu.',
    wrong: [
      'Er legt in jeder Sekunde 3 m zurück.',
      'Er bewegt sich mit der gleichbleibenden Geschwindigkeit 3 m/s.',
      'Seine Geschwindigkeit ist nach 3 s auf null gesunken.',
    ],
    explanation:
      'Die Beschleunigung gibt die Geschwindigkeitsänderung pro Sekunde an. Bei 3 m/s² erhöht sich die Geschwindigkeit jede Sekunde um 3 m/s, zum Beispiel von 0 auf 3 m/s, dann auf 6 m/s und so weiter.',
    fachwissen: FW_BE.def,
  }),
  bars({
    key: 'bw-be-balken-geschwindigkeit',
    q: 'Ein Wagen startet aus der Ruhe und beschleunigt gleichmäßig mit a = 2 m/s². Zeichne ein Säulendiagramm seiner Geschwindigkeit nach 1 s, 2 s, 3 s und 4 s.',
    categories: ['nach 1 s', 'nach 2 s', 'nach 3 s', 'nach 4 s'],
    data: [2, 4, 6, 8],
    yMax: 10,
    step: 2,
    yLabel: 'v in m/s',
    solution: '2 m/s; 4 m/s; 6 m/s; 8 m/s',
    explanation:
      'Aus der Ruhe gilt v = a · t = 2 m/s² · t. Das ergibt 2 m/s, 4 m/s, 6 m/s und 8 m/s. Die Säulen wachsen in gleichen Schritten, die Geschwindigkeit ist proportional zur Zeit.',
    fachwissen: FW_BE.ruhe,
  }),
  bars({
    key: 'bw-be-balken-weg',
    q: 'Ein Roller startet aus der Ruhe und beschleunigt gleichmäßig mit a = 4 m/s². Zeichne ein Säulendiagramm des Gesamtwegs nach 1 s, 2 s, 3 s und 4 s.',
    categories: ['nach 1 s', 'nach 2 s', 'nach 3 s', 'nach 4 s'],
    data: [2, 8, 18, 32],
    yMax: 32,
    step: 2,
    yLabel: 'Weg in m',
    solution: '2 m; 8 m; 18 m; 32 m',
    explanation:
      'Aus der Ruhe gilt s = ½ · a · t² = 2 m/s² · t². Das ergibt 2 m, 8 m, 18 m und 32 m. Die Säulen wachsen immer schneller, weil der Weg mit dem Quadrat der Zeit zunimmt.',
    fachwissen: FW_BE.tabelle,
  }),
  pairs({
    key: 'bw-be-verhaeltnisse-zuordnen',
    q: 'Ein Wagen startet aus der Ruhe und wird gleichmäßig beschleunigt. Ordne jeder Änderung die Wirkung zu.',
    pairs: [
      ['Die Zeit wird verdoppelt: die Geschwindigkeit', 'wird 2-mal so groß'],
      ['Die Zeit wird verdoppelt: der Gesamtweg', 'wird 4-mal so groß'],
      ['Die Zeit wird verdreifacht: der Gesamtweg', 'wird 9-mal so groß'],
      ['Die Zeit wird halbiert: der Gesamtweg', 'sinkt auf ein Viertel'],
    ],
    extra: 'wird 3-mal so groß',
    explanation:
      'Die Geschwindigkeit ist proportional zur Zeit (v ~ t), der Gesamtweg proportional zum Quadrat der Zeit (s ~ t²). Doppelte Zeit bedeutet doppeltes v, aber 2² = 4-fachen Weg; dreifache Zeit bedeutet 3² = 9-fachen Weg; halbe Zeit bedeutet (½)² = ¼ des Wegs.',
    fachwissen: FW_BE.proportional,
  }),
  val({
    key: 'bw-be-sprinter-startstrecke',
    q: 'Eine Sprinterin beschleunigt nach dem Startschuss in den ersten 2,5 s gleichmäßig aus der Ruhe auf 10 m/s. Welche Strecke legt sie dabei zurück?',
    value: 12.5,
    unit: 'm',
    solution: '12,5 m',
    explanation:
      'Die mittlere Geschwindigkeit ist die Hälfte der Endgeschwindigkeit: 5 m/s. Damit ist s = 5 m/s · 2,5 s = 12,5 m. Gleichwertig: a = 10 m/s : 2,5 s = 4 m/s² und s = ½ · 4 m/s² · (2,5 s)² = 12,5 m.',
    fachwissen: FW_BE.mittel,
  }),
  multi({
    key: 'bw-be-aussagen-aus-ruhe',
    q: 'Ein Körper wird aus der Ruhe mit konstanter Beschleunigung gleichmäßig beschleunigt. Welche Aussagen sind richtig?',
    correct: [
      'Die Geschwindigkeit ist proportional zur vergangenen Zeit.',
      'Der Gesamtweg wächst mit dem Quadrat der Zeit.',
      'Die Beschleunigung bleibt während der Bewegung gleich.',
    ],
    wrong: [
      'Der Gesamtweg ist proportional zur vergangenen Zeit.',
      'Die Geschwindigkeit bleibt während der Bewegung gleich.',
      'In jeder Sekunde wird dieselbe Strecke zurückgelegt.',
    ],
    explanation:
      'Bei konstantem a gilt v = a · t (proportional) und s = ½ · a · t² (quadratisch). Weil die Geschwindigkeit zunimmt, wird in jeder Sekunde mehr Strecke zurückgelegt als in der vorigen. Der Weg ist deshalb nicht proportional zur Zeit.',
    fachwissen: FW_BE.ruhe,
  }),
)

// ─── 3) Freier Fall (g ≈ 9,81 m/s², Luftwiderstand vernachlässigt) ───────────

const FW_FF = {
  fall: fw(
    'Beim freien Fall wirkt auf den Körper nur die Gewichtskraft, der Luftwiderstand wird vernachlässigt. Es ist eine gleichmäßig beschleunigte Bewegung aus der Ruhe mit der Fallbeschleunigung g ≈ 9,81 m/s².',
    'Freier Fall',
    'Freier_Fall',
  ),
  gesetze: fw(
    'Für den freien Fall aus der Ruhe gelten v = g · t und h = ½ · g · t². Umgestellt ergeben sich die Fallzeit t = √(2 · h / g) und die Aufprallgeschwindigkeit v = √(2 · g · h).',
    'Freier Fall',
    'Freier_Fall',
  ),
  gesetzeUmgestellt: fw(
    'Aus h = ½ · g · t² folgt t = √(2 · h / g). Mit v = g · t erhält man außerdem die Fallhöhe aus der Aufprallgeschwindigkeit: h = v² / (2 · g).',
    'Freier Fall',
    'Freier_Fall',
  ),
  vakuum: fw(
    'Die Gewichtskraft eines Körpers ist F_G = m · g und wächst mit seiner Masse. Gleichzeitig gilt a = F / m: Je größer die Masse, desto mehr Masse muss beschleunigt werden. Fasst man beides zusammen, zeigt sich, wie die Fallbeschleunigung von der Masse abhängt.',
    'Freier Fall',
    'Freier_Fall',
  ),
  luft: fw(
    'In Luft wirkt neben der Gewichtskraft ein Luftwiderstand der Fallbewegung entgegen. Er hängt von der Form und der Querschnittsfläche des Körpers ab und wird mit der Geschwindigkeit größer.',
    'Freier Fall',
    'Freier_Fall',
  ),
  himmelskoerper: fw(
    'Die Fallbeschleunigung hängt vom Himmelskörper ab: Sie beträgt auf dem Mond etwa 1,62 m/s², auf dem Mars etwa 3,71 m/s², auf der Erde etwa 9,81 m/s² und auf dem Jupiter etwa 24,8 m/s². Die Fallzeit aus der Höhe h berechnet man mit t = √(2 · h / g).',
    'Schwerefeld',
    'Schwerefeld',
  ),
  reaktion: fw(
    'Die Reaktionszeit ist die Zeitspanne zwischen einem Reiz und der Reaktion darauf. Man kann sie mit einem fallenden Lineal bestimmen, weil die Fallstrecke h und die Fallzeit über t = √(2 · h / g) zusammenhängen.',
  ),
  umrechnen: fw(
    'Für die Aufprallgeschwindigkeit gilt v = g · t. Will man sie in km/h angeben, multipliziert man das Ergebnis in m/s mit 3,6.',
    'Freier Fall',
    'Freier_Fall',
  ),
  quadrat: fw(
    'Die Fallstrecke wächst quadratisch mit der Zeit: h = ½ · g · t², also h ~ t². Ändert man die Fallzeit um den Faktor k, ändert sich die Fallstrecke um den Faktor k².',
    'Freier Fall',
    'Freier_Fall',
  ),
} as const

const freiefall: Topic['generate'] = mixedVariants(
  line({
    key: 'bw-ff-stein-v-3s',
    q: 'Ein Stein wird losgelassen und fällt 3,0 s lang frei (Luftwiderstand vernachlässigt, g = 9,81 m/s²). Stelle seine Geschwindigkeit nach diesen 3,0 s auf der Skala ein.',
    min: 0,
    max: 40,
    step: 1,
    labelStep: 5,
    value: 29.43,
    eps: 0.6,
    solution: '29,43 m/s (etwa 29 m/s)',
    explanation: 'Beim freien Fall aus der Ruhe gilt v = g · t = 9,81 m/s² · 3,0 s = 29,43 m/s.',
    fachwissen: FW_FF.fall,
  }),
  val({
    key: 'bw-ff-brunnen-tiefe',
    q: 'Ein Stein wird in einen Brunnen fallen gelassen. Man sieht ihn nach 2,0 s auf dem Wasser aufschlagen. Wie tief liegt der Wasserspiegel unter dem Brunnenrand (Luftwiderstand vernachlässigt, g = 9,81 m/s²)?',
    value: 19.62,
    unit: 'm',
    eps: 0.1,
    solution: '19,62 m (etwa 19,6 m)',
    explanation:
      'Die Fallstrecke ist h = ½ · g · t² = ½ · 9,81 m/s² · (2,0 s)² = 0,5 · 9,81 · 4 m = 19,62 m.',
    fachwissen: FW_FF.gesetze,
  }),
  val({
    key: 'bw-ff-turmspringer-fallzeit',
    q: 'Ein Turmspringer löst sich vom 10-m-Turm und fällt zunächst frei (Luftwiderstand vernachlässigt, g = 9,81 m/s²). Wie lange dauert es, bis er die Wasseroberfläche erreicht? Runde auf zwei Nachkommastellen.',
    value: 1.43,
    unit: 's',
    eps: 0.02,
    solution: '1,43 s',
    explanation:
      'Aus h = ½ · g · t² folgt t = √(2 · h / g) = √(2 · 10 m / 9,81 m/s²) = √2,039 s² ≈ 1,43 s.',
    fachwissen: FW_FF.gesetzeUmgestellt,
  }),
  val({
    key: 'bw-ff-fuenfmeterbrett-aufprall',
    q: 'Ein Kind springt vom 5-m-Brett und fällt bis zum Wasser frei (Luftwiderstand vernachlässigt, g = 9,81 m/s²). Mit welcher Geschwindigkeit taucht es ein? Runde auf eine Nachkommastelle.',
    value: 9.9,
    unit: 'm/s',
    eps: 0.1,
    solution: '9,9 m/s',
    explanation:
      'Die Aufprallgeschwindigkeit ist v = √(2 · g · h) = √(2 · 9,81 m/s² · 5 m) = √98,1 m²/s² ≈ 9,9 m/s. Das sind rund 36 km/h.',
    fachwissen: FW_FF.gesetze,
  }),
  val({
    key: 'bw-ff-mond-hammer',
    q: 'Ein Astronaut lässt auf dem Mond einen Hammer aus 1,6 m Höhe los. Auf dem Mond beträgt die Fallbeschleunigung 1,62 m/s², es gibt keine Luft. Wie lange fällt der Hammer? Runde auf zwei Nachkommastellen.',
    value: 1.41,
    unit: 's',
    eps: 0.02,
    solution: '1,41 s',
    explanation:
      'Aus h = ½ · g · t² folgt t = √(2 · h / g) = √(2 · 1,6 m / 1,62 m/s²) = √1,975 s² ≈ 1,41 s. Auf der Erde (g = 9,81 m/s²) dauert derselbe Fall nur etwa 0,57 s.',
    fachwissen: FW_FF.himmelskoerper,
  }),
  mc({
    key: 'bw-ff-vakuumroehre',
    q: 'In einer luftleer gepumpten Glasröhre werden eine Bleikugel und eine Vogelfeder gleichzeitig aus derselben Höhe losgelassen. Was beobachtet man?',
    correct: 'Beide kommen gleichzeitig unten an.',
    wrong: [
      'Die Bleikugel kommt zuerst an, weil sie schwerer ist.',
      'Die Feder kommt zuerst an, weil sie leichter ist.',
      'Beide fallen mit konstanter Geschwindigkeit nach unten.',
    ],
    explanation:
      'Ohne Luft wirkt kein Luftwiderstand, und die Fallbeschleunigung ist für alle Körper gleich. Bleikugel und Feder werden deshalb gleich schnell schneller und erreichen den Boden gleichzeitig. Beide fallen beschleunigt, nicht mit konstanter Geschwindigkeit.',
    fachwissen: FW_FF.vakuum,
  }),
  multi({
    key: 'bw-ff-aussagen',
    q: 'Welche Aussagen über den freien Fall (ohne Luftwiderstand) auf der Erde sind richtig?',
    correct: [
      'Alle Körper fallen unabhängig von ihrer Masse gleich schnell.',
      'Die Geschwindigkeit nimmt in jeder Sekunde um etwa 9,81 m/s zu.',
      'Die Fallstrecke wächst mit dem Quadrat der Fallzeit.',
    ],
    wrong: [
      'Schwere Körper fallen schneller als leichte.',
      'Die Fallbeschleunigung ist bei einer größeren Masse größer.',
      'Nach der doppelten Fallzeit ist ein Körper doppelt so weit gefallen.',
    ],
    explanation:
      'Die Fallbeschleunigung ist für alle Körper gleich (etwa 9,81 m/s²), deshalb nimmt v in jeder Sekunde um gleich viel zu. Wegen h = ½ · g · t² verdoppelt sich die Fallstrecke nicht, sondern vervierfacht sich bei doppelter Fallzeit.',
    fachwissen: FW_FF.fall,
  }),
  val({
    key: 'bw-ff-ball-fallhoehe',
    q: 'Ein Ball fällt vom Dach eines Hauses und schlägt mit 14,0 m/s auf dem Boden auf (Luftwiderstand vernachlässigt, g = 9,81 m/s²). Aus welcher Höhe ist er gefallen? Runde auf eine Nachkommastelle.',
    value: 10,
    unit: 'm',
    eps: 0.1,
    solution: '10,0 m',
    explanation:
      'Die Fallhöhe folgt aus v = √(2 · g · h), also h = v² / (2 · g) = (14,0 m/s)² / (2 · 9,81 m/s²) = 196 / 19,62 m ≈ 10,0 m.',
    fachwissen: FW_FF.gesetzeUmgestellt,
  }),
  sort({
    key: 'bw-ff-fallzeit-planeten',
    q: 'Ein Stein fällt auf verschiedenen Himmelskörpern jeweils aus 5 m Höhe (ohne Luftwiderstand). Ordne die Himmelskörper nach der Fallzeit, vom kürzesten zum längsten Wert.',
    labels: [
      'Jupiter (g = 24,8 m/s²)',
      'Erde (g = 9,81 m/s²)',
      'Mars (g = 3,71 m/s²)',
      'Mond (g = 1,62 m/s²)',
    ],
    explanation:
      'Aus t = √(2 · h / g) folgt: Je größer g, desto kürzer die Fallzeit. Für h = 5 m ergeben sich etwa 0,64 s (Jupiter), 1,01 s (Erde), 1,64 s (Mars) und 2,48 s (Mond).',
    fachwissen: FW_FF.himmelskoerper,
  }),
  val({
    key: 'bw-ff-bungee-kmh',
    q: 'Ein Bungee-Springer fällt 2,5 s lang frei, bevor das Seil sich spannt (Luftwiderstand vernachlässigt, g = 9,81 m/s²). Wie schnell ist er in diesem Moment in km/h?',
    value: 88.3,
    unit: 'km/h',
    eps: 0.5,
    solution: '88,3 km/h',
    explanation:
      'Nach 2,5 s ist v = g · t = 9,81 m/s² · 2,5 s ≈ 24,5 m/s. Umgerechnet: 24,525 m/s · 3,6 ≈ 88,3 km/h.',
    fachwissen: FW_FF.umrechnen,
  }),
  mc({
    key: 'bw-ff-blatt-papier',
    q: 'Ein flaches Blatt Papier fällt in der Klasse deutlich langsamer zu Boden als ein Stein. Zerknüllt man das Blatt zu einer Kugel, fällt es fast so schnell wie der Stein. Wie erklärt man das?',
    correct: 'Der Luftwiderstand bremst das flache Blatt viel stärker als die kompakte Papierkugel.',
    wrong: [
      'Die Fallbeschleunigung ist für leichte Körper kleiner als für schwere.',
      'Die Erde zieht flache Körper weniger stark an als kompakte.',
      'Beim Zerknüllen wird die Gewichtskraft des Papiers größer.',
    ],
    explanation:
      'Die Fallbeschleunigung ist für alle Körper gleich. Das flache Blatt hat aber eine große Fläche und erfährt in der Luft einen großen Luftwiderstand; die Papierkugel hat eine kleine Fläche. Masse und Gewichtskraft ändern sich beim Zerknüllen nicht.',
    fachwissen: FW_FF.luft,
  }),
  val({
    key: 'bw-ff-lineal-reaktionszeit',
    q: 'Beim Lineal-Fangtest lässt eine Mitschülerin ein Lineal los, und du fängst es nach einer Fallstrecke von 20 cm (g = 9,81 m/s², Luftwiderstand vernachlässigt). Wie groß ist deine Reaktionszeit? Runde auf zwei Nachkommastellen.',
    value: 0.2,
    unit: 's',
    eps: 0.01,
    solution: '0,20 s',
    explanation:
      '20 cm = 0,20 m. Aus h = ½ · g · t² folgt t = √(2 · h / g) = √(2 · 0,20 m / 9,81 m/s²) = √0,0408 s² ≈ 0,20 s.',
    fachwissen: FW_FF.reaktion,
  }),
  mc({
    key: 'bw-ff-halbe-fallzeit',
    q: 'Ein Stein braucht für den freien Fall aus einer bestimmten Höhe bis zum Boden 4 s. Wie weit ist er nach 2 s bereits gefallen?',
    correct: 'Ein Viertel der gesamten Fallhöhe.',
    wrong: [
      'Die Hälfte der gesamten Fallhöhe.',
      'Drei Viertel der gesamten Fallhöhe.',
      'Ein Achtel der gesamten Fallhöhe.',
    ],
    explanation:
      'Die Fallstrecke wächst mit dem Quadrat der Zeit. Nach der halben Fallzeit beträgt sie (½)² = ¼ der Gesamthöhe. Zahlen: h(4 s) ≈ 78,5 m, h(2 s) ≈ 19,6 m, und 19,6 m ist ein Viertel von 78,5 m.',
    fachwissen: FW_FF.quadrat,
  }),
)

// ─── 4) s-t- und v-t-Diagramme ───────────────────────────────────────────────

const FW_DI = {
  steigungSt: fw(
    'Im s-t-Diagramm gibt die Steigung der Kurve die Geschwindigkeit an: v = Δs / Δt. Eine steilere Gerade gehört zu einer größeren Geschwindigkeit.',
  ),
  steigungVt: fw(
    'Im v-t-Diagramm gibt die Steigung der Kurve die Beschleunigung an: a = Δv / Δt. Die Steigung wird aus einem Steigungsdreieck der Geraden bestimmt.',
    'Gleichmäßig beschleunigte Bewegung',
    'Gleichmäßig_beschleunigte_Bewegung',
  ),
  flaeche: fw(
    'Im v-t-Diagramm ist die Fläche zwischen der Kurve und der t-Achse der zurückgelegte Weg. Bei einem Rechteck gilt s = v · t, bei einem Dreieck s = ½ · v · t; zusammengesetzte Flächen zerlegt man in Rechtecke, Dreiecke und Trapeze.',
    'Gleichmäßig beschleunigte Bewegung',
    'Gleichmäßig_beschleunigte_Bewegung',
  ),
  zeichnenSt: fw(
    'Eine gleichförmige Bewegung ist im s-t-Diagramm eine Gerade. Sie beginnt bei der Anfangsposition s₀ auf der senkrechten Achse und steigt mit der Geschwindigkeit v an: s = s₀ + v · t.',
  ),
  zeichnenVt: fw(
    'Eine gleichmäßig beschleunigte Bewegung aus der Ruhe ist im v-t-Diagramm eine Ursprungsgerade mit der Steigung a, denn v = a · t. Eine konstante Geschwindigkeit ist eine waagerechte Linie.',
    'Gleichmäßig beschleunigte Bewegung',
    'Gleichmäßig_beschleunigte_Bewegung',
  ),
  bremsen: fw(
    'Beim gleichmäßigen Bremsen ist die Geschwindigkeitsänderung negativ, die Beschleunigung a = Δv / Δt hat also ein negatives Vorzeichen. Im v-t-Diagramm ist a die Steigung der Geraden.',
    'Gleichmäßig beschleunigte Bewegung',
    'Gleichmäßig_beschleunigte_Bewegung',
  ),
  lesen: fw(
    'Wichtig ist, zuerst die Achsen zu beachten: In einem s-t-Diagramm steht auf der senkrechten Achse der Ort, in einem v-t-Diagramm die Geschwindigkeit. Dieselbe Linienform bedeutet in beiden Diagrammen etwas anderes.',
  ),
  zuordnen: fw(
    'Aus Bewegungsdiagrammen liest man Größen auf zwei Arten ab: über die Steigung (Änderung der senkrechten Achsengröße geteilt durch die Änderung der Zeit) oder über die Fläche zwischen Kurve und t-Achse (senkrechte Achsengröße mal Zeit). Welche Größe herauskommt, erkennt man an den Einheiten der Achsen.',
  ),
  tabelle: fw(
    'Den Weg in einem einzelnen Zeitabschnitt erhält man als Differenz zweier Gesamtwege, also Δs = s₂ − s₁. Bei gleichmäßiger Beschleunigung aus der Ruhe wird die Geschwindigkeit größer, deshalb ändert sich auch der Weg von Sekunde zu Sekunde.',
  ),
} as const

const diagramme: Topic['generate'] = mixedVariants(
  draw({
    key: 'bw-di-zeichnen-zwei-laeufer-st',
    q: 'Läuferin A startet bei s = 0 m und läuft mit 3 m/s. Läufer B startet gleichzeitig bei s = 6 m und läuft mit 1 m/s in dieselbe Richtung. Zeichne beide Bewegungen von t = 0 s bis t = 4 s in ein s-t-Diagramm (t in s waagerecht, s in m senkrecht).',
    xMax: 4,
    yMax: 12,
    segments: [
      [[0, 0], [4, 12]],
      [[0, 6], [4, 10]],
    ],
    solution: 'A: Strecke von (0|0) bis (4|12); B: Strecke von (0|6) bis (4|10)',
    explanation:
      'A: s = 3 m/s · t, also (0|0) bis (4|12). B: s = 6 m + 1 m/s · t, also (0|6) bis (4|10). Die Geraden schneiden sich bei t = 3 s und s = 9 m: Dort holt A den B ein.',
    fachwissen: FW_DI.zeichnenSt,
    instruction: 'Zeichne zwei Strecken, jeweils vom Anfangs- zum Endpunkt:',
  }),
  click({
    key: 'bw-di-klick-vt-aus-ruhe',
    q: 'Ein Wagen startet aus der Ruhe und beschleunigt gleichmäßig mit a = 2 m/s². Trage seine Geschwindigkeit bei t = 4 s in ein v-t-Diagramm ein (t in s waagerecht, v in m/s senkrecht).',
    x: 4,
    y: 8,
    xMax: 6,
    yMax: 12,
    solution: '(4|8)',
    explanation: 'Aus der Ruhe gilt v = a · t = 2 m/s² · 4 s = 8 m/s. Der Punkt liegt bei t = 4 s und v = 8 m/s.',
    fachwissen: FW_DI.zeichnenVt,
  }),
  draw({
    key: 'bw-di-zeichnen-vt-anfahren',
    q: 'Ein Zug beschleunigt aus dem Stand 4 s lang gleichmäßig mit a = 1,5 m/s² und fährt danach 4 s mit gleichbleibender Geschwindigkeit. Zeichne sein v-t-Diagramm für die ersten 8 s (t in s waagerecht, v in m/s senkrecht).',
    xMax: 8,
    yMax: 8,
    segments: [
      [[0, 0], [4, 6]],
      [[4, 6], [8, 6]],
    ],
    solution: 'Strecke von (0|0) bis (4|6), dann waagerechte Strecke bis (8|6)',
    explanation:
      'Nach 4 s ist v = 1,5 m/s² · 4 s = 6 m/s. Bis dahin steigt die Gerade vom Ursprung nach (4|6), danach bleibt die Geschwindigkeit 6 m/s: eine waagerechte Linie bis (8|6).',
    fachwissen: FW_DI.zeichnenVt,
    instruction: 'Zeichne zwei Strecken, die sich in einem Punkt treffen:',
  }),
  val({
    key: 'bw-di-lesen-weg-aus-vt-bremsen',
    q: 'Das v-t-Diagramm zeigt, wie sich die Geschwindigkeit eines Wagens im Lauf der Zeit ändert (t in s waagerecht, v in m/s senkrecht). Welche Strecke legt der Wagen in den 10 Sekunden insgesamt zurück?',
    visual: diagramScene(10, 10, [
      [0, 8],
      [4, 8],
      [10, 0],
    ]),
    value: 56,
    unit: 'm',
    solution: '56 m',
    explanation:
      'Der Weg ist die Fläche unter der Kurve. Von 0 s bis 4 s ist das ein Rechteck: 8 m/s · 4 s = 32 m. Von 4 s bis 10 s ist es ein Dreieck: ½ · 6 s · 8 m/s = 24 m. Insgesamt 32 m + 24 m = 56 m.',
    fachwissen: FW_DI.flaeche,
  }),
  val({
    key: 'bw-di-lesen-geschwindigkeit-st',
    q: 'Das s-t-Diagramm zeigt die Bewegung eines ferngesteuerten Modellautos auf einer geraden Bahn (t in s waagerecht, s in m senkrecht). Mit welcher Geschwindigkeit fährt es?',
    visual: diagramScene(5, 12, [
      [0, 2],
      [5, 12],
    ]),
    value: 2,
    unit: 'm/s',
    solution: '2 m/s',
    explanation:
      'Die Geschwindigkeit ist die Steigung der Geraden. In 5 s wächst der Ort von 2 m auf 12 m, also um 10 m. Daher ist v = 10 m / 5 s = 2 m/s. Das Modellauto startet nicht bei 0 m, sondern bei 2 m; das ändert die Steigung nicht.',
    fachwissen: FW_DI.steigungSt,
  }),
  val({
    key: 'bw-di-lesen-beschleunigung-vt',
    q: 'Das v-t-Diagramm zeigt die Geschwindigkeit eines Autos, das bereits fährt, während es gleichmäßig beschleunigt (t in s waagerecht, v in m/s senkrecht). Wie groß ist seine Beschleunigung?',
    visual: diagramScene(6, 14, [
      [0, 2],
      [6, 14],
    ]),
    value: 2,
    unit: 'm/s²',
    solution: '2 m/s²',
    explanation:
      'Die Beschleunigung ist die Steigung der Geraden im v-t-Diagramm. In 6 s wächst v von 2 m/s auf 14 m/s, also um 12 m/s. Daher ist a = 12 m/s / 6 s = 2 m/s². Der Startwert 2 m/s verändert die Steigung nicht.',
    fachwissen: FW_DI.steigungVt,
  }),
  pairs({
    key: 'bw-di-merkmale-zuordnen',
    q: 'Ordne jedem Diagrammmerkmal die Größe zu, die man daraus abliest.',
    pairs: [
      ['Steigung einer Geraden im s-t-Diagramm', 'Geschwindigkeit'],
      ['Steigung einer Geraden im v-t-Diagramm', 'Beschleunigung'],
      ['Fläche unter der Kurve im v-t-Diagramm', 'zurückgelegter Weg'],
      ['Waagerechte Linie im s-t-Diagramm', 'Stillstand'],
    ],
    extra: 'Masse des Körpers',
    explanation:
      'Im s-t-Diagramm ist die Steigung v, im v-t-Diagramm ist sie a. Die Fläche unter der Kurve im v-t-Diagramm ist der Weg. Bleibt der Ort s konstant (waagerechte Linie), bewegt sich der Körper nicht.',
    fachwissen: FW_DI.zuordnen,
  }),
  val({
    key: 'bw-di-lesen-rueckweg-st',
    q: 'Das s-t-Diagramm zeigt den Ort einer Joggerin auf einem geraden Weg (t in s waagerecht, s in m senkrecht). Mit welcher Geschwindigkeit (Betrag) läuft sie auf dem Rückweg zum Startpunkt?',
    visual: diagramScene(18, 12, [
      [0, 0],
      [6, 12],
      [10, 12],
      [18, 0],
    ], 24),
    value: 1.5,
    unit: 'm/s',
    solution: '1,5 m/s',
    explanation:
      'Auf dem Rückweg (von t = 10 s bis t = 18 s) sinkt der Ort von 12 m auf 0 m, also um 12 m in 8 s. Der Betrag der Geschwindigkeit ist 12 m / 8 s = 1,5 m/s. Die Strecke von 6 s bis 10 s ist waagerecht: Dort steht die Joggerin still.',
    fachwissen: FW_DI.steigungSt,
  }),
  mc({
    key: 'bw-di-lesen-vt-beschreiben',
    q: 'Das v-t-Diagramm zeigt die Geschwindigkeit eines Körpers (t in s waagerecht, v in m/s senkrecht). Welche Bewegung beschreibt es?',
    visual: diagramScene(10, 10, [
      [0, 0],
      [5, 10],
      [10, 10],
    ]),
    correct: 'Erst gleichmäßig beschleunigt, dann mit konstanter Geschwindigkeit.',
    wrong: [
      'Erst mit konstanter Geschwindigkeit, dann gleichmäßig beschleunigt.',
      'Erst gleichmäßig beschleunigt, dann in Ruhe.',
      'Erst mit konstanter Geschwindigkeit, dann gleichmäßig abgebremst.',
    ],
    explanation:
      'Die ansteigende Gerade von 0 bis 5 s heißt: Die Geschwindigkeit nimmt gleichmäßig zu. Die waagerechte Linie danach heißt: Die Geschwindigkeit bleibt 10 m/s. Der Körper ruht nicht, denn dann läge die Linie bei v = 0.',
    fachwissen: FW_DI.lesen,
  }),
  val({
    key: 'bw-di-lesen-aufzug-hoehe',
    q: 'Das v-t-Diagramm zeigt die Geschwindigkeit eines Aufzugs, der aus dem Stillstand nach oben fährt und am Ende wieder hält (t in s waagerecht, v in m/s senkrecht). Welche Höhe überwindet der Aufzug insgesamt?',
    visual: diagramScene(10, 4, [
      [0, 0],
      [2, 3],
      [8, 3],
      [10, 0],
    ]),
    value: 24,
    unit: 'm',
    solution: '24 m',
    explanation:
      'Die Fahrstrecke ist die Fläche unter der Kurve, ein Trapez. Anfahren: ½ · 2 s · 3 m/s = 3 m. Gleichmäßig fahren: 6 s · 3 m/s = 18 m. Abbremsen: ½ · 2 s · 3 m/s = 3 m. Zusammen 3 m + 18 m + 3 m = 24 m.',
    fachwissen: FW_DI.flaeche,
  }),
  click({
    key: 'bw-di-klick-st-startversatz',
    q: 'Ein Roboter startet bei s = 3 m und fährt gleichförmig mit 2 m/s. Trage seine Position bei t = 4 s in ein s-t-Diagramm ein (t in s waagerecht, s in m senkrecht).',
    x: 4,
    y: 11,
    xMax: 6,
    yMax: 14,
    solution: '(4|11)',
    explanation:
      'Die Position ist s = s₀ + v · t = 3 m + 2 m/s · 4 s = 11 m. Der Punkt liegt bei t = 4 s und s = 11 m, nicht bei 8 m: Die Anfangsposition 3 m kommt dazu.',
    fachwissen: FW_DI.zeichnenSt,
  }),
  draw({
    key: 'bw-di-zeichnen-vt-bremsen',
    q: 'Ein Auto fährt mit 10 m/s und bremst dann gleichmäßig bis zum Stillstand, was genau 5 s dauert. Zeichne sein v-t-Diagramm vom Beginn des Bremsens bis zum Stillstand (t in s waagerecht, v in m/s senkrecht).',
    xMax: 6,
    yMax: 12,
    segments: [[[0, 10], [5, 0]]],
    solution: 'Strecke von (0|10) bis (5|0)',
    explanation:
      'Zu Beginn ist v = 10 m/s, nach 5 s ist v = 0. Die Geschwindigkeit nimmt gleichmäßig ab, im Diagramm entsteht eine fallende Gerade von (0|10) nach (5|0). Ihre Steigung −2 m/s² ist die Beschleunigung.',
    fachwissen: FW_DI.bremsen,
    instruction: 'Zeichne eine Strecke vom Anfangs- zum Endpunkt:',
  }),
  bars({
    key: 'bw-di-balken-weg-je-sekunde',
    q: 'Ein Wagen startet aus der Ruhe und beschleunigt gleichmäßig. Er hat nach 1 s, 2 s, 3 s und 4 s insgesamt 1 m, 4 m, 9 m bzw. 16 m zurückgelegt. Zeichne ein Säulendiagramm der Strecke, die der Wagen in der 1., 2., 3. und 4. Sekunde jeweils zurücklegt.',
    categories: ['1. Sekunde', '2. Sekunde', '3. Sekunde', '4. Sekunde'],
    data: [1, 3, 5, 7],
    yMax: 8,
    step: 1,
    yLabel: 'Weg je Sekunde in m',
    solution: '1 m; 3 m; 5 m; 7 m',
    explanation:
      'Der Weg in einer einzelnen Sekunde ist die Differenz zweier Gesamtwege: 1 m − 0 m = 1 m, 4 m − 1 m = 3 m, 9 m − 4 m = 5 m und 16 m − 9 m = 7 m. Bei gleichmäßiger Beschleunigung wächst der Weg je Sekunde um denselben Betrag.',
    fachwissen: FW_DI.tabelle,
  }),
)

// ─── 5) Kraft und Bewegung (Einblick: Trägheit, F = m·a) ─────────────────────

const FW_NE = {
  traegheit: fw(
    'Die Trägheit beschreibt, wie stark sich ein Körper einer Änderung seiner Geschwindigkeit widersetzt. Sie ist umso größer, je größer die Masse des Körpers ist.',
    'Trägheit',
    'Trägheit',
  ),
  erstes: fw(
    'Das erste newtonsche Gesetz verbindet die resultierende Kraft mit dem Bewegungszustand eines Körpers. Im Alltag wirken fast immer Reibung oder Luftwiderstand mit, deshalb scheinen Gegenstände von selbst zur Ruhe zu kommen.',
    'Newtonsche Gesetze',
    'Newtonsche_Gesetze',
  ),
  grundgleichung: fw(
    'Die resultierende Kraft auf einen Körper der Masse m und seine Beschleunigung hängen so zusammen: F = m · a. Die Einheit der Kraft ist 1 N = 1 kg · m/s².',
    'Newtonsche Gesetze',
    'Newtonsche_Gesetze',
  ),
  umstellen: fw(
    'Aus F = m · a erhält man a = F / m und m = F / a. Mit F in Newton und m in Kilogramm ergibt sich a in m/s².',
    'Newtonsche Gesetze',
    'Newtonsche_Gesetze',
  ),
  kraftmesser: fw(
    'Ein Kraftmesser (Federwaage) misst Kräfte über die Dehnung einer Feder und zeigt sie in Newton an. Die Skala ist gleichmäßig geteilt, weil die Dehnung der Feder zur Kraft proportional ist.',
    'Kraftmessung',
    'Kraftmessung',
  ),
  resultierend: fw(
    'Wirken mehrere Kräfte auf derselben Geraden, zählt für die Beschleunigung nur ihre Summe, die resultierende Kraft. Kräfte in Bewegungsrichtung zählt man positiv, Kräfte entgegen der Bewegungsrichtung negativ.',
  ),
  gewicht: fw(
    'Beim freien Fall ist die Gewichtskraft die einzige beschleunigende Kraft. Aus F = m · a mit a = g ergibt sich daher F_G = m · g mit g ≈ 9,81 m/s² = 9,81 N/kg.',
    'Gewichtskraft',
    'Gewichtskraft',
  ),
  wirkung: fw(
    'Kräfte können die Geschwindigkeit eines Körpers verändern. Wie sich die Geschwindigkeit ändert, hängt von Richtung und Betrag der resultierenden Kraft sowie von der Masse ab (a = F / m).',
    'Newtonsche Gesetze',
    'Newtonsche_Gesetze',
  ),
  beispiele: fw(
    'Trägheit nennt man das Beharren eines Körpers auf seinem Bewegungszustand. Je größer die Masse, desto größer die Trägheit, und desto mehr Kraft braucht man, um die Geschwindigkeit zu ändern.',
    'Trägheit',
    'Trägheit',
  ),
  bremsen: fw(
    'Beim Bremsen eines Fahrzeugs ist die Beschleunigung negativ, ebenso die resultierende Kraft entgegen der Fahrtrichtung. Für den Betrag gilt F = m · |a| mit |a| = |Δv| / Δt.',
    'Newtonsche Gesetze',
    'Newtonsche_Gesetze',
  ),
  masse: fw(
    'Bei gleicher Kraft hängt die Beschleunigung von der Masse ab: a = F / m. Mit F in N und m in kg ergibt sich a in m/s².',
    'Newtonsche Gesetze',
    'Newtonsche_Gesetze',
  ),
} as const

const newton: Topic['generate'] = mixedVariants(
  mc({
    key: 'bw-ne-bus-bremst',
    q: 'Ein Bus bremst plötzlich stark ab. Stehende Fahrgäste, die sich nicht festhalten, taumeln nach vorn. Wie erklärt man das?',
    correct: 'Die Fahrgäste behalten wegen ihrer Trägheit ihre Geschwindigkeit bei, während der Bus langsamer wird.',
    wrong: [
      'Die Bremse zieht die Fahrgäste mit einer Kraft nach vorn.',
      'Beim Bremsen verlieren die Fahrgäste ihre Trägheit.',
      'Die Gewichtskraft der Fahrgäste wirkt beim Bremsen nach vorn.',
    ],
    explanation:
      'Auf die Fahrgäste wirkt keine Kraft nach vorn. Sie bewegen sich mit der alten Geschwindigkeit weiter (Trägheit), nur der Bus wird durch die Bremsen langsamer. Dadurch bewegen sich die Fahrgäste relativ zum Bus nach vorn.',
    fachwissen: FW_NE.traegheit,
  }),
  val({
    key: 'bw-ne-auto-kraft',
    q: 'Ein Auto der Masse 1 200 kg wird beschleunigt: In jeder Sekunde nimmt seine Geschwindigkeit um 2,5 m/s zu. Welche resultierende Kraft wirkt auf das Auto?',
    value: 3000,
    unit: 'N',
    solution: '3 000 N',
    explanation: 'Mit a = 2,5 m/s² gilt F = m · a = 1 200 kg · 2,5 m/s² = 3 000 N.',
    fachwissen: FW_NE.grundgleichung,
  }),
  val({
    key: 'bw-ne-handwagen-beschleunigung',
    q: 'Ein Handwagen mit Ladung hat zusammen die Masse 40 kg. Eine resultierende Kraft von 60 N schiebt ihn in Fahrtrichtung. Wie groß ist seine Beschleunigung?',
    value: 1.5,
    unit: 'm/s²',
    solution: '1,5 m/s²',
    explanation: 'Aus F = m · a folgt a = F / m = 60 N / 40 kg = 1,5 m/s².',
    fachwissen: FW_NE.umstellen,
  }),
  kraftmesserSet({
    key: 'bw-ne-kraftmesser-wagen-05kg',
    q: 'Ein Experimentierwagen der Masse 0,50 kg soll mit 1,2 m/s² beschleunigt werden (Reibung vernachlässigt). Stelle am Kraftmesser die dafür nötige Zugkraft ein.',
    max: 2,
    majorStep: 0.5,
    minorStep: 0.1,
    value: 0.6,
    solution: '0,6 N',
    explanation: 'F = m · a = 0,50 kg · 1,2 m/s² = 0,6 N. Zwischen zwei Zahlenmarken (0,5 N) liegen fünf Teilstriche zu je 0,1 N; die Markierung gehört auf den sechsten Strich.',
    fachwissen: FW_NE.kraftmesser,
  }),
  kraftmesserSet({
    key: 'bw-ne-kraftmesser-wagen-15kg',
    q: 'Ein beladener Wagen hat die Masse 1,5 kg und soll mit 0,8 m/s² beschleunigt werden (Reibung vernachlässigt). Stelle am Kraftmesser die dafür nötige Zugkraft ein.',
    max: 2,
    majorStep: 0.5,
    minorStep: 0.1,
    value: 1.2,
    solution: '1,2 N',
    explanation: 'F = m · a = 1,5 kg · 0,8 m/s² = 1,2 N. Die Markierung gehört auf den Strich 1,2 N, zwei Teilstriche hinter der Zahlenmarke 1 N.',
    fachwissen: FW_NE.kraftmesser,
  }),
  val({
    key: 'bw-ne-wagen-v-nach-3s',
    q: 'Ein Experimentierwagen der Masse 0,50 kg wird aus der Ruhe mit der konstanten Zugkraft 1,0 N gezogen (Reibung vernachlässigt). Welche Geschwindigkeit hat er nach 3 s?',
    value: 6,
    unit: 'm/s',
    solution: '6 m/s',
    explanation:
      'Zuerst a = F / m = 1,0 N / 0,50 kg = 2 m/s². Aus der Ruhe gilt dann v = a · t = 2 m/s² · 3 s = 6 m/s.',
    fachwissen: FW_NE.grundgleichung,
  }),
  mc({
    key: 'bw-ne-keine-kraft',
    q: 'Auf einen Körper im Weltraum wirkt keine einzige Kraft. Er bewegt sich mit 5 m/s. Wie bewegt er sich weiter?',
    correct: 'Er bewegt sich mit 5 m/s gleichförmig geradlinig weiter.',
    wrong: [
      'Er wird langsamer und bleibt irgendwann stehen.',
      'Er wird immer schneller.',
      'Er bleibt sofort stehen, weil keine Kraft ihn antreibt.',
    ],
    explanation:
      'Ohne Kraft ändert sich die Geschwindigkeit nicht. Das Langsamerwerden im Alltag liegt an Reibung und Luftwiderstand; ohne sie würde der Körper unbegrenzt weiterfliegen.',
    fachwissen: FW_NE.erstes,
  }),
  cause({
    key: 'bw-ne-kraft-wirkung',
    q: 'Ein Wagen rollt auf einer geraden Schiene. Wie wirkt sich die jeweilige Situation auf seine Bewegung aus?',
    pairs: [
      ['Die resultierende Kraft ist null', 'Seine Geschwindigkeit bleibt unverändert'],
      ['Eine Kraft wirkt in Bewegungsrichtung', 'Der Wagen wird schneller'],
      ['Eine Kraft wirkt entgegen der Bewegungsrichtung', 'Der Wagen wird langsamer'],
      ['Die Masse wird verdoppelt, die Kraft bleibt gleich', 'Die Beschleunigung halbiert sich'],
    ],
    extra: 'Die Beschleunigung verdoppelt sich',
    leftTitle: 'Situation',
    rightTitle: 'Wirkung',
    explanation:
      'Ohne resultierende Kraft ändert sich v nicht. Kräfte in Bewegungsrichtung beschleunigen, Kräfte dagegen bremsen. Wegen a = F / m führt doppelte Masse bei gleicher Kraft zur halben Beschleunigung.',
    fachwissen: FW_NE.wirkung,
  }),
  multi({
    key: 'bw-ne-traegheit-beispiele',
    q: 'Welche Beobachtungen lassen sich mit der Trägheit der Körper erklären?',
    correct: [
      'Ein ruckartig weggezogenes Tischtuch lässt das Geschirr fast an seinem Platz stehen.',
      'Beim plötzlichen Anfahren einer Straßenbahn kippen stehende Fahrgäste nach hinten.',
      'Ein locker sitzender Hammerkopf sitzt fester, wenn man den Stiel auf den Boden stößt.',
    ],
    wrong: [
      'Ein Stein fällt mit immer größerer Geschwindigkeit zu Boden.',
      'Ein Ball rollt auf einem Teppich aus und bleibt liegen.',
      'Eine Feder wird durch ein angehängtes Gewicht länger.',
    ],
    explanation:
      'Beim Tischtuch, beim Anfahren und beim Hammerkopf behält der Körper seinen alten Bewegungszustand (Ruhe bzw. Bewegung) bei. Der fallende Stein wird von der Gewichtskraft beschleunigt, der Ball vom Teppich durch Reibung gebremst, die Feder durch eine Kraft verformt.',
    fachwissen: FW_NE.beispiele,
  }),
  val({
    key: 'bw-ne-bremskraft-auto',
    q: 'Ein Auto der Masse 1 000 kg bremst gleichmäßig von 20 m/s bis zum Stillstand, was 5 s dauert. Wie groß ist der Betrag der durchschnittlichen Bremskraft?',
    value: 4000,
    unit: 'N',
    solution: '4 000 N',
    explanation:
      'Die Geschwindigkeit ändert sich in 5 s um 20 m/s, der Betrag der Beschleunigung ist 20 m/s / 5 s = 4 m/s². Damit gilt F = m · a = 1 000 kg · 4 m/s² = 4 000 N.',
    fachwissen: FW_NE.bremsen,
  }),
  val({
    key: 'bw-ne-stein-gewichtskraft',
    q: 'Ein Stein der Masse 2,0 kg fällt frei (Luftwiderstand vernachlässigt). Seine Beschleunigung ist die Fallbeschleunigung g = 9,81 m/s². Welche Kraft beschleunigt den Stein?',
    value: 19.62,
    unit: 'N',
    eps: 0.05,
    solution: '19,62 N',
    explanation:
      'Die beschleunigende Kraft ist die Gewichtskraft. Mit F = m · a und a = g gilt F = 2,0 kg · 9,81 m/s² = 19,62 N.',
    fachwissen: FW_NE.gewicht,
  }),
  val({
    key: 'bw-ne-resultierende-kraft-schlitten',
    q: 'Ein Schlitten mit Kind hat zusammen die Masse 30 kg. Er wird mit 45 N in Fahrtrichtung gezogen, die Reibung wirkt mit 15 N entgegen der Fahrtrichtung. Wie groß ist die Beschleunigung?',
    value: 1,
    unit: 'm/s²',
    solution: '1 m/s²',
    explanation:
      'Die resultierende Kraft ist 45 N − 15 N = 30 N in Fahrtrichtung. Damit gilt a = F / m = 30 N / 30 kg = 1 m/s².',
    fachwissen: FW_NE.resultierend,
  }),
  bars({
    key: 'bw-ne-balken-masse-beschleunigung',
    q: 'Vier Wagen mit den Massen 1 kg, 2 kg, 3 kg und 4 kg werden jeweils mit derselben resultierenden Kraft von 12 N gezogen. Zeichne ein Säulendiagramm der Beschleunigungen der vier Wagen.',
    categories: ['1 kg', '2 kg', '3 kg', '4 kg'],
    data: [12, 6, 4, 3],
    yMax: 12,
    step: 1,
    yLabel: 'a in m/s²',
    solution: '12 m/s²; 6 m/s²; 4 m/s²; 3 m/s²',
    explanation:
      'Aus a = F / m folgt: 12 N / 1 kg = 12 m/s², 12 N / 2 kg = 6 m/s², 12 N / 3 kg = 4 m/s² und 12 N / 4 kg = 3 m/s². Je größer die Masse, desto kleiner die Beschleunigung.',
    fachwissen: FW_NE.masse,
  }),
)

// ─── Export ──────────────────────────────────────────────────────────────────

/**
 * Szenario-Gruppen: Aufgaben derselben Gruppe teilen eine Content-Identität (contentIds), damit
 * höchstens eine davon in einer Runde vorkommt (Regel 0c, uniqueRound.taskContentIds). Die
 * dedupeKeys bleiben verschieden. Jedes Thema behält danach mindestens 10 eindeutige Slots.
 */
const SCENARIO_GROUPS: Record<string, string> = {
  // newton
  'ph:k9n:bw-ne-kraftmesser-wagen-05kg': 'k9lb3-szenario-experimentierwagen-05kg',
  'ph:k9n:bw-ne-wagen-v-nach-3s': 'k9lb3-szenario-experimentierwagen-05kg',
}

const withScenarioGroups =
  (gen: Topic['generate']): Topic['generate'] =>
  (rng) => {
    const task = gen(rng)
    const group = task.dedupeKey ? SCENARIO_GROUPS[task.dedupeKey] : undefined
    return group ? { ...task, contentIds: [...(task.contentIds ?? []), group] } : task
  }

export const PHYSIK_K9_LB3_NEU_GENERATORS: Record<string, Topic['generate']> = {
  'ph-k9-lb3-gleichfoermig': withScenarioGroups(gleichfoermig),
  'ph-k9-lb3-beschleunigung': withScenarioGroups(beschleunigung),
  'ph-k9-lb3-freiefall': withScenarioGroups(freiefall),
  'ph-k9-lb3-diagramme': withScenarioGroups(diagramme),
  'ph-k9-lb3-newton': withScenarioGroups(newton),
}
