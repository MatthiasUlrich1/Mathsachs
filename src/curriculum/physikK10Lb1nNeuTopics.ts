/**
 * Physik Gymnasium Sachsen, Klasse 10, Lernbereich 1 (neu): Newtonsche Gesetze und deren Anwendung.
 * Neu-Aufgabenbanken für bisher leere Themen (händisch formuliert; neu: true / released: false,
 * nur für Prüfer und Entwickler sichtbar).
 *
 *   - ph-k10-lb1n-newton  Newtonsche Gesetze – Überblick (alle drei Gesetze, Wechselwirkung)
 *   - ph-k10-lb1n-traegheit  Trägheit und Masse
 *   - ph-k10-lb1n-fma  Kraft und Beschleunigung F = m·a (resultierende Kraft, Reibung, Anfahren/Bremsen)
 *   - ph-k10-lb1n-verkehr  Bremsen und Sicherheit im Straßenverkehr (Reaktions-, Brems-, Anhalteweg)
 *   - ph-k10-lb1n-superposition  Kräftezusammensetzung und schiefe Ebene
 *
 * Handgeschriebene Geschwister (physik10.ts): keine; der ganze Lernbereich ist leer.
 *
 * Konventionen:
 * - Ortsfaktor: physik10.ts, physik9.ts und physik8.ts verwenden kein g. Wie in K9 LB3 gilt hier
 *   g = 9,81 N/kg (= 9,81 m/s²); der Wert steht in jeder Aufgabe, die ihn braucht. Mond: 1,62 N/kg.
 *   Luftwiderstand wird nur dort berücksichtigt, wo die Aufgabe es ausdrücklich nennt.
 * - Niveau K10: keine Differentialrechnung, keine Vektorrechnung über einfache Kräfteparallelogramme
 *   hinaus (rechtwinklig mit Satz des Pythagoras, schiefes Parallelogramm nur auf dem Gitter).
 *   Schiefe Ebene: F_H = F_G · h/l, F_N = F_G · b/l (3-4-5-Rampe) oder mit sin 30° = 0,5, das in
 *   der Aufgabe steht. Grenzfall: Sinus am rechtwinkligen Dreieck (nur 30°, im Text gegeben).
 * - Bremsweg: s_B = v² / (2 · a), Reaktionsweg s_R = v · t_R, Anhalteweg s_A = s_R + s_B; km/h <-> m/s
 *   mit 3,6 (kommt in Verkehrs-Aufgaben vor). Airbag/Gurt qualitativ plus eine Rechnung F = m · v / Δt.
 * - Fachwissen vor dem Prüfen nennt nie die Antwort (nur Formeln, Begriffe, Denkhilfen); die
 *   Erklärung nach dem Prüfen darf alles nennen.
 * - Szenario-Gruppen (SCENARIO_GROUPS, Regel 0c): Aufgaben zum selben Szenario teilen eine
 *   Content-Identität; jedes Thema behält mindestens 11 unabhängige Identitäten.
 *
 * Abgrenzung:
 * - K9 LB3 (physikK9Lb3NeuTopics.ts, `ph-k9-lb3-newton`): dort Einblick (Bus bremst, Tischtuch,
 *   Hammerkopf, Auto 1 200 kg, Handwagen 40 kg, Experimentierwagen 0,50 kg, Schlitten 30 kg, Stein
 *   2,0 kg, Auto 1 000 kg bremst 20 m/s in 5 s, a-Säulen für 1…4 kg bei 12 N). Hier andere Szenarien
 *   und mehr Tiefe: 3. Gesetz, Aufzug, Bremsweg, Kräfteparallelogramm, schiefe Ebene.
 * - K10 LB1 (Schwingungen) und Mechanik K7 (Kräfte, Hebel) werden nicht wiederholt.
 *
 * Regeln (docs/PHYSIK-GYM-AUSBAU-PLAN.md, physik-agent-regeln):
 * - Alles bleibt neu: true / released: false; freigegebene Generatoren werden nicht angefasst.
 * - Jede Aufgabe hat einen eigenen dedupeKey (Präfix ph:k10n:), mindestens 10 unique Aufgaben je
 *   Thema.
 * Prüfen: npx vitest run physikNeuQuality -t "K10 LB1N"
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
  pairMatchTask,
  valueTask,
} from './taskHelpers'
import type { Fachwissen, Task, Topic } from './types'

export const PHYSIK_K10_LB1N_NEU_TOPIC_IDS: readonly string[] = [
  'ph-k10-lb1n-newton',
  'ph-k10-lb1n-traegheit',
  'ph-k10-lb1n-fma',
  'ph-k10-lb1n-verkehr',
  'ph-k10-lb1n-superposition',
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

/** Dezimalkomma und Tausendergruppen für Lösungstexte. */
const de = (n: number): string => {
  const [int, dec] = String(n).split('.')
  const grouped = int!.replace(/\B(?=(\d{3})+(?!\d))/g, ' ')
  return dec ? `${grouped},${dec}` : grouped
}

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
      dedupeKey: `ph:k10n:${o.key}`,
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
      dedupeKey: `ph:k10n:${o.key}`,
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
      dedupeKey: `ph:k10n:${o.key}`,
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
      dedupeKey: `ph:k10n:${o.key}`,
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
      dedupeKey: `ph:k10n:${o.key}`,
      rng,
    })

interface ValueInput {
  key: string
  q: string
  value: number
  unit: string
  explanation: string
  fachwissen: Fachwissen
  /** Toleranz (Standard: exakt bei ganzen Zahlen, sonst 0,01). */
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
      solution: `${de(o.value)} ${o.unit}`,
      explanation: o.explanation,
      fachwissen: o.fachwissen,
      dedupeKey: `ph:k10n:${o.key}`,
      eps: o.eps ?? 0.01,
      ...(o.visual ? { visualContent: o.visual } : {}),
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
  () => ({
    ...barChartTask({
      question: o.q,
      categories: o.categories,
      data: o.data,
      yMax: o.yMax,
      step: o.step,
      yLabel: o.yLabel,
      solution: o.data.map((d, i) => `${o.categories[i]}: ${de(d)}`).join('; '),
      explanation: o.explanation,
      dedupeKey: `ph:k10n:${o.key}`,
    }),
    fachwissen: o.fachwissen,
  })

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
        dedupeKey: `ph:k10n:${o.key}`,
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
    dedupeKey: `ph:k10n:${o.key}`,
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
      dedupeKey: `ph:k10n:${o.key}`,
    }
  }

/** Ablese-Diagramm: Linienzug im Gitter mit ganzzahligen Marken; die Achsengrößen nennt die Aufgabe. */
const diagramScene = (xMax: number, yMax: number, pts: ReadonlyArray<Pt>, cellSize = 28): string =>
  generateCoordinateSceneSvg({
    xRange: [0, xMax],
    yRange: [0, yMax],
    cellSize,
    snap: 'integer',
    objects: pts.slice(1).map((p, i) => seg(`d${i + 1}`, pts[i]!, p)),
  })

// ─── 1) Newtonsche Gesetze – Überblick ───────────────────────────────────────

const FW_NE = {
  wechsel: fw(
    'Beim Wechselwirkungsprinzip betrachtet man immer zwei Körper A und B. Hilfreich ist es, bei jeder Kraft aufzuschreiben, welcher Körper sie ausübt und an welchem Körper sie angreift.',
  ),
  gesetze: fw(
    'Isaac Newton fasste 1687 in seinem Werk „Philosophiae Naturalis Principia Mathematica“ die Grundlagen der Mechanik in drei Gesetzen zusammen. Mit ihnen lassen sich Bewegungen vom Alltag bis zu den Planetenbahnen beschreiben.',
  ),
  fma: fw(
    'Für einen Körper der Masse m hängen resultierende Kraft und Beschleunigung über F = m · a zusammen. Mit F in Newton und m in Kilogramm erhält man a in m/s².',
  ),
  summe: fw(
    'Das erste Gesetz bezieht sich auf die resultierende Kraft, also auf die Summe aller Kräfte, die an dem Körper angreifen. Auch Reibung und Luftwiderstand sind solche Kräfte.',
  ),
  rakete: fw(
    'Raketen und Strahltriebwerke stoßen Treibstoff als heißes Gas aus. Zur Analyse trennt man die Körper: Rakete auf der einen Seite, ausgestoßenes Gas auf der anderen.',
  ),
  kraftmesser: fw(
    'Ein Kraftmesser zeigt die Kraft an, mit der an seinem Haken gezogen wird. Seine Skala ist in Newton geteilt, die Messung beruht auf der Dehnung einer Feder.',
  ),
  diagramm: fw(
    'Aus F = m · a folgt a = F / m. Trägt man a über m oder F auf, erhält man Punkte, die man im Gitter bestimmen und eintragen kann.',
  ),
} as const

const newton: Topic['generate'] = mixedVariants(
  mc({
    key: 'ne-rollschuh-wand',
    q: 'Eine Rollschuhläuferin steht vor einer Betonwand und drückt mit den Händen gegen die Wand. Sie rollt dabei rückwärts weg. Wie erklärt man das mit den newtonschen Gesetzen?',
    correct: 'Die Wand drückt mit gleich großer Kraft auf die Läuferin zurück, und diese Kraft beschleunigt sie.',
    wrong: [
      'Die Wand ruht und übt keine Kraft aus; die Läuferin rollt wegen ihrer Trägheit los.',
      'Die Wand drückt schwächer zurück als die Läuferin, weil sie fest mit dem Boden verbunden ist.',
      'Beide Kräfte heben sich auf, deshalb entsteht die Bewegung nur durch die Rollen.',
    ],
    explanation:
      'Drückt die Läuferin mit der Kraft F auf die Wand, wirkt auf sie eine gleich große, entgegengesetzte Kraft von der Wand (Wechselwirkungsprinzip). Beide Kräfte greifen an verschiedenen Körpern an und heben sich deshalb nicht auf. Die Kraft auf die Läuferin beschleunigt sie; die Wand ist am Boden verankert und bleibt in Ruhe.',
    fachwissen: FW_NE.wechsel,
  }),
  mc({
    key: 'ne-muecke-windschutzscheibe',
    q: 'Eine Mücke prallt gegen die Windschutzscheibe eines schnell fahrenden Autos. Wie vergleichen sich die Beträge der Kraft des Autos auf die Mücke und der Kraft der Mücke auf das Auto?',
    correct: 'Beide Kräfte sind gleich groß, sie wirken aber auf verschiedene Körper.',
    wrong: [
      'Die Kraft des Autos ist größer, weil das Auto die größere Masse hat.',
      'Die Kraft der Mücke ist größer, weil sie ihre Geschwindigkeit stärker ändert.',
      'Die Kraft der Mücke auf das Auto ist null, weil das Auto kaum etwas merkt.',
    ],
    explanation:
      'Nach dem Wechselwirkungsprinzip sind die Beträge beider Kräfte gleich. Die Mücke wird trotzdem viel stärker beschleunigt als das Auto, denn nach F = m · a erfährt der Körper mit der winzigen Masse bei gleicher Kraft die riesige Beschleunigung.',
    fachwissen: FW_NE.wechsel,
  }),
  multi({
    key: 'ne-buch-tisch-paare',
    q: 'Ein Buch ruht auf einem Tisch. Welche Kraftpaare sind Wechselwirkungspaare, bestehen also aus Kraft und Gegenkraft?',
    correct: [
      'Der Tisch drückt auf das Buch – das Buch drückt auf den Tisch.',
      'Die Erde zieht das Buch an – das Buch zieht die Erde an.',
    ],
    wrong: [
      'Die Erde zieht das Buch an – der Tisch drückt auf das Buch (beide wirken auf das Buch).',
      'Die Erde zieht das Buch an – das Buch drückt auf den Tisch (beide gleich groß).',
    ],
    explanation:
      'Ein Wechselwirkungspaar besteht aus zwei Kräften zwischen denselben zwei Körpern: Tisch und Buch bzw. Erde und Buch. Die Anziehungskraft der Erde und die Stützkraft des Tisches greifen beide am Buch an (ein Körper) und halten sich im Gleichgewicht, bilden aber kein Wechselwirkungspaar. Auch die Anziehung durch die Erde und der Druck auf den Tisch gehören nicht zusammen: Sie sind zwar gleich groß, betreffen aber verschiedene Körperpaare.',
    fachwissen: FW_NE.wechsel,
  }),
  pairs({
    key: 'ne-gesetze-formulierungen',
    q: 'Ordne jedem Gesetz die passende Formulierung zu.',
    pairs: [
      ['Trägheitssatz', 'Ohne resultierende Kraft ändert ein Körper seinen Bewegungszustand nicht.'],
      ['Grundgesetz der Mechanik', 'Die resultierende Kraft ist das Produkt aus Masse und Beschleunigung.'],
      [
        'Wechselwirkungsprinzip',
        'Übt ein Körper A eine Kraft auf B aus, so übt B eine gleich große, entgegengerichtete Kraft auf A aus.',
      ],
    ],
    extra: 'Ein Körper bewegt sich nur dann, wenn eine Kraft in Bewegungsrichtung auf ihn wirkt.',
    explanation:
      'Der Trägheitssatz (1. Gesetz) beschreibt den Fall ohne resultierende Kraft, das Grundgesetz (2. Gesetz) lautet F = m · a, das Wechselwirkungsprinzip (3. Gesetz) verbindet Kraft und Gegenkraft zweier Körper. Die übrig bleibende Aussage ist falsch: Ohne resultierende Kraft bewegt sich ein Körper gleichförmig weiter; die Kraft ändert die Geschwindigkeit nach a = F / m.',
    fachwissen: FW_NE.gesetze,
  }),
  pairs({
    key: 'ne-situationen-gesetze',
    q: 'Ordne jede Beobachtung dem Gesetz zu, das sie am besten erklärt.',
    pairs: [
      [
        'Ein Eishockeypuck gleitet auf spiegelglattem Eis fast ohne Tempoverlust über die Bahn.',
        '1. Gesetz: Ohne resultierende Kraft bleibt die Geschwindigkeit erhalten.',
      ],
      [
        'Ein leerer und ein voll beladener Einkaufswagen werden gleich stark geschoben; der leere beschleunigt mehr.',
        '2. Gesetz: Bei gleicher Kraft ist die Beschleunigung umgekehrt zur Masse.',
      ],
      [
        'Ein Schwimmer stößt sich vom Beckenrand ab und gleitet davon.',
        '3. Gesetz: Der Rand wirkt mit der gleichen Kraft auf den Schwimmer zurück.',
      ],
    ],
    extra: 'Energieerhaltung: Die Gesamtenergie bleibt bei allen Vorgängen gleich.',
    explanation:
      'Der Puck zeigt den Trägheitssatz: Mangels Reibung wirkt kaum eine resultierende Kraft. Bei den Einkaufswagen gilt a = F / m. Beim Abstoßen vom Beckenrand wirkt die Gegenkraft des Randes auf den Schwimmer. Energieerhaltung ist ein richtiges, aber anderes Prinzip.',
    fachwissen: FW_NE.gesetze,
  }),
  val({
    key: 'ne-eislaeufer-abstossen',
    q: 'Ein Mädchen (Masse 40 kg) und ein Mann (Masse 80 kg) stehen auf glattem Eis, berühren sich mit den Händen und stoßen sich voneinander ab. Das Mädchen wird dabei mit 1,5 m/s² beschleunigt (Reibung vernachlässigt). Welche Beschleunigung erfährt der Mann?',
    value: 0.75,
    unit: 'm/s²',
    explanation:
      'Auf das Mädchen wirkt die Kraft F = m · a = 40 kg · 1,5 m/s² = 60 N. Nach dem Wechselwirkungsprinzip wirkt auf den Mann die gleich große Kraft von 60 N in Gegenrichtung. Seine Beschleunigung ist a = F / m = 60 N / 80 kg = 0,75 m/s².',
    fachwissen: FW_NE.fma,
  }),
  val({
    key: 'ne-kraftmesser-gekoppelt',
    q: 'Zwei Federkraftmesser werden mit ihren Haken ineinandergehängt. Anna hält das freie Ende des einen fest, Ben zieht am freien Ende des anderen so, dass sein Kraftmesser 8,0 N anzeigt und alles ruht. Was zeigt der Kraftmesser an, den Anna hält?',
    value: 8,
    unit: 'N',
    eps: 0.05,
    explanation:
      'Zwei Körper: Die beiden Kraftmesser ziehen sich an den Haken gegenseitig mit gleich großen, entgegengesetzten Kräften (Wechselwirkungsprinzip). Ein Körper: An Annas Kraftmesser ruhen die Kräfte im Gleichgewicht, Annas Zugkraft gleicht die Kraft des anderen Kraftmessers aus. Annas Kraftmesser zeigt daher ebenfalls 8,0 N, nicht 4,0 N und nicht 16,0 N.',
    fachwissen: FW_NE.kraftmesser,
  }),
  mc({
    key: 'ne-gueterzug-konstant',
    q: 'Ein Güterzug fährt auf gerader, waagerechter Strecke mit konstant 60 km/h. Was gilt für die Kräfte in Fahrtrichtung?',
    correct: 'Antriebskraft und Summe der Fahrwiderstände sind gleich groß, die resultierende Kraft ist null.',
    wrong: [
      'Die Antriebskraft ist größer als die Fahrwiderstände, sonst würde der Zug nicht fahren.',
      'Die Antriebskraft ist null, denn ein bewegter Zug braucht keine Kraft.',
      'Die Antriebskraft ist so groß wie die Gewichtskraft des Zuges.',
    ],
    explanation:
      'Bei konstanter Geschwindigkeit ist die Beschleunigung null, also auch die resultierende Kraft. Die Antriebskraft gleicht gerade Rollreibung und Luftwiderstand aus. Ohne Antrieb würden die Widerstände den Zug abbremsen; die Gewichtskraft wirkt senkrecht und hat mit der Fahrtrichtung nichts zu tun.',
    fachwissen: FW_NE.summe,
  }),
  multi({
    key: 'ne-grundgesetz-aussagen',
    q: 'Welche Aussagen zum Grundgesetz F = m · a sind richtig?',
    correct: [
      'Bei gleicher resultierender Kraft ist die Beschleunigung des Körpers mit der kleineren Masse größer.',
      'Beschleunigung und resultierende Kraft zeigen in dieselbe Richtung.',
      'Ist die resultierende Kraft null, ändert sich die Geschwindigkeit nicht.',
    ],
    wrong: [
      'Die Geschwindigkeit eines Körpers ist zur resultierenden Kraft proportional.',
      'Für eine gleichförmige Bewegung braucht ein Körper eine dauernd wirkende resultierende Kraft.',
    ],
    explanation:
      'Die Kraft bestimmt die Änderung der Geschwindigkeit, nicht die Geschwindigkeit selbst: a = F / m, gerichtet wie F. Deshalb ist die Geschwindigkeit nicht proportional zur Kraft. Eine gleichförmige Bewegung ist gerade der Fall F = 0.',
    fachwissen: FW_NE.gesetze,
  }),
  cause({
    key: 'ne-aktion-gegenwirkung',
    q: 'Ordne jeder Aktion die Gegenwirkung zu, die sich nach dem Wechselwirkungsprinzip ergibt.',
    pairs: [
      ['Ein Schwimmer drückt das Wasser mit den Armen nach hinten.', 'Das Wasser schiebt den Schwimmer nach vorn.'],
      ['Eine Rakete stößt heißes Gas nach unten aus.', 'Das Gas drückt die Rakete nach oben.'],
      ['Ein Gewehr schießt eine Kugel nach vorn ab.', 'Die Kugel treibt das Gewehr als Rückstoß nach hinten.'],
      [
        'Ein Fuß drückt beim Gehen schräg nach hinten gegen den Boden.',
        'Der Boden schiebt den Fuß nach vorn (Haftreibung).',
      ],
    ],
    extra: 'Beide Körper bleiben in Ruhe, weil sich die Kräfte aufheben.',
    leftTitle: 'Aktion',
    rightTitle: 'Gegenwirkung',
    explanation:
      'Immer wirkt die Gegenkraft auf den anderen Körper: Das Wasser auf den Schwimmer, das Gas auf die Rakete, die Kugel auf das Gewehr, der Boden auf den Fuß. Weil beide Kräfte an verschiedenen Körpern angreifen, können sie sich nicht aufheben; deshalb beschleunigen sich beide Körper.',
    fachwissen: FW_NE.wechsel,
  }),
  click({
    key: 'ne-diagramm-a-f',
    q: 'Ein Körper der Masse 2 kg wird mit verschiedenen resultierenden Kräften beschleunigt. Trage in ein a-F-Diagramm (F in N waagerecht, a in m/s² senkrecht) den Punkt für die Kraft 6 N ein.',
    x: 6,
    y: 3,
    xMax: 8,
    yMax: 6,
    explanation:
      'Für m = 2 kg gilt a = F / m. Bei F = 6 N ergibt sich a = 6 N / 2 kg = 3 m/s². Der Punkt liegt bei F = 6 N und a = 3 m/s².',
    fachwissen: FW_NE.diagramm,
  }),
  mc({
    key: 'ne-rakete-vakuum',
    q: 'Eine Rakete beschleunigt im luftleeren Weltraum. Wie erklärt man ihren Antrieb?',
    correct: 'Rakete und Gas üben gleich große Kräfte aufeinander aus; das Gas geht nach hinten, die Rakete nach vorn.',
    wrong: [
      'Das ausgestoßene Gas stößt sich an der Luft ab; im All gäbe es deshalb keinen Vortrieb.',
      'Ohne Luft wirkt keine Kraft auf die Rakete; sie bewegt sich aus Trägheit weiter.',
      'Die Gase werden von der Erde angezogen und ziehen dadurch die Rakete mit.',
    ],
    explanation:
      'Die Rakete drückt das Gas mit der Kraft F nach hinten; nach dem Wechselwirkungsprinzip drückt das Gas mit der gleich großen Kraft auf die Rakete nach vorn. Dazu braucht es keine Luft, nur den ausgestoßenen Treibstoff als Partner der Wechselwirkung.',
    fachwissen: FW_NE.rakete,
  }),
  val({
    key: 'ne-taucher-boot',
    q: 'Ein Taucher (Masse 80 kg) stößt sich von einem Boot (Masse 240 kg) ab, das auf ruhigem Wasser treibt. Das Boot wird dabei mit 0,50 m/s² beschleunigt (Wasserwiderstand vernachlässigt). Mit welcher Kraft wirkt das Boot auf den Taucher?',
    value: 120,
    unit: 'N',
    explanation:
      'Auf das Boot wirkt die Kraft F = m · a = 240 kg · 0,50 m/s² = 120 N. Nach dem Wechselwirkungsprinzip wirkt auf den Taucher eine gleich große Kraft von 120 N in Gegenrichtung. Er erfährt damit die Beschleunigung 120 N / 80 kg = 1,5 m/s².',
    fachwissen: FW_NE.fma,
  }),
)

// ─── 2) Trägheit und Masse ───────────────────────────────────────────────────

const FW_TR = {
  kraft: fw(
    'Ein Körper ändert seine Geschwindigkeit nur, wenn eine Kraft auf ihn wirkt. Zu fragen ist deshalb immer: Welche Kraft greift an welchem Teil des Systems an?',
  ),
  masseOrt: fw(
    'Die Masse m eines Körpers wird in Kilogramm angegeben, die Gewichtskraft F_G = m · g in Newton. Der Ortsfaktor g beträgt auf der Erde 9,81 N/kg und ist auf jedem Himmelskörper anders.',
  ),
  fm: fw(
    'Aus F = m · a lässt sich bei bekannter Kraft und Beschleunigung die Masse berechnen. Die Einheit der Kraft ist 1 N = 1 kg · m/s².',
  ),
  masse: fw(
    'Die Masse eines Körpers wird in Kilogramm angegeben, Kräfte werden in Newton angegeben. Beide Größen darf man nicht gleichsetzen.',
  ),
  faden: fw(
    'Ein Faden reißt, sobald die an ihm angreifende Zugkraft seine Reißkraft übersteigt. Die Gewichtskraft eines Körpers ergibt sich aus F_G = m · g.',
  ),
  galilei: fw(
    'Galileo Galilei untersuchte um 1600 Bewegungen mit Kugeln auf Rampen. Er überlegte, was bei immer geringerer Reibung geschieht.',
  ),
  trag: fw(
    'Trägheit nennt man die Eigenschaft eines Körpers, seinen Bewegungszustand beizubehalten. Als Maß für die Trägheit dient die Masse.',
  ),
  proportional: fw(
    'Bei gleicher Kraft hängt die Beschleunigung von der Masse ab, es gilt a = F / m. Im Diagramm lassen sich Wertepaare als Punkte eintragen.',
  ),
  fkraft: fw(
    'Aus F = m · a erhält man die nötige Kraft für eine gewünschte Beschleunigung. Ohne Reibung zählt nur die Masse des zu beschleunigenden Körpers.',
  ),
} as const

const traegheit: Topic['generate'] = mixedVariants(
  mc({
    key: 'tr-ketchupflasche',
    q: 'Eine Ketchupflasche wird kopfüber gehalten, schnell nach unten bewegt und dann ruckartig gestoppt. Dabei löst sich der Ketchup aus der Flasche. Wie lässt sich das erklären?',
    correct: 'Der Ketchup behält seine Abwärtsbewegung bei, während die Flasche gestoppt wird.',
    wrong: [
      'Beim Stoppen wirkt eine zusätzliche Kraft nach unten, die den Ketchup aus der Flasche zieht.',
      'Beim Stoppen verliert der Ketchup seine Trägheit und fällt deshalb heraus.',
      'Die Gewichtskraft des Ketchups wird beim ruckartigen Stoppen größer.',
    ],
    explanation:
      'Die Flasche wird durch die Hand abgebremst, der Ketchup im Inneren aber nicht gleichzeitig: Ohne bremsende Kraft behält er wegen seiner Trägheit seine Geschwindigkeit bei und bewegt sich relativ zur Flasche weiter nach unten und heraus.',
    fachwissen: FW_TR.kraft,
  }),
  mc({
    key: 'tr-mond-palette',
    q: 'Auf dem Mond (Ortsfaktor 1,62 N/kg) soll ein Vorratsbehälter der Masse 200 kg auf einer völlig glatten, waagerechten Fläche aus der Ruhe mit 0,50 m/s² beschleunigt werden. Wie groß ist die dafür nötige Kraft im Vergleich zur Erde (dort ebenfalls glatte Fläche)?',
    correct: 'Sie ist genauso groß wie auf der Erde, denn Masse und Trägheit des Behälters bleiben gleich.',
    wrong: [
      'Sie ist kleiner, weil der Behälter auf dem Mond weniger wiegt.',
      'Sie ist größer, weil die schwächere Anziehung den Behälter schlechter am Boden hält.',
      'Auf dem Mond ist gar keine Kraft nötig, weil dort fast Schwerelosigkeit herrscht.',
    ],
    explanation:
      'Für das waagerechte Beschleunigen gilt F = m · a = 200 kg · 0,50 m/s² = 100 N, auf dem Mond wie auf der Erde. Nur die Gewichtskraft ist verschieden (auf der Erde etwa 1 962 N, auf dem Mond etwa 324 N); sie wirkt senkrecht und spielt bei einer reibungsfreien waagerechten Beschleunigung keine Rolle.',
    fachwissen: FW_TR.masseOrt,
  }),
  val({
    key: 'tr-massebestimmung-raumstation',
    q: 'In der Schwerelosigkeit einer Raumstation lässt sich die Masse nicht mit einer Waage bestimmen. Deshalb wird ein Astronaut von einer Federvorrichtung mit der konstanten Kraft 45 N gezogen und erfährt dabei die Beschleunigung 0,60 m/s². Welche Masse hat der Astronaut samt Ausrüstung?',
    value: 75,
    unit: 'kg',
    explanation:
      'Aus F = m · a folgt m = F / a = 45 N / 0,60 m/s² = 75 kg. Dieses Verfahren misst die träge Masse und funktioniert auch ohne Gewichtskraft.',
    fachwissen: FW_TR.fm,
  }),
  val({
    key: 'tr-geraet-masse-mond',
    q: 'Ein Messgerät hat auf der Erde die Gewichtskraft 98,1 N (Ortsfaktor 9,81 N/kg). Es wird zum Mond gebracht, wo der Ortsfaktor 1,62 N/kg beträgt. Welche Masse hat das Gerät dort?',
    value: 10,
    unit: 'kg',
    explanation:
      'Auf der Erde ist m = F_G / g = 98,1 N / 9,81 N/kg = 10 kg. Die Masse ändert sich beim Transport nicht, sie beträgt auch auf dem Mond 10 kg. Nur die Gewichtskraft sinkt dort auf 10 kg · 1,62 N/kg = 16,2 N.',
    fachwissen: FW_TR.masseOrt,
  }),
  multi({
    key: 'tr-masse-aussagen',
    q: 'Welche Aussagen zur Masse eines Körpers sind richtig?',
    correct: [
      'Je größer die Masse eines Körpers ist, desto größer ist seine Trägheit.',
      'Die Masse eines Körpers ist auf dem Mond genauso groß wie auf der Erde.',
      'Für dieselbe Beschleunigung braucht man bei doppelter Masse die doppelte Kraft.',
    ],
    wrong: [
      'Die Masse ist die Kraft, mit der ein Körper auf seine Unterlage drückt.',
      'Im luftleeren Raum fällt ein Körper mit größerer Masse schneller als einer mit kleinerer Masse.',
    ],
    explanation:
      'Masse ist ein Maß für die Trägheit und ortsunabhängig; wegen F = m · a ist bei gleicher Beschleunigung die Kraft proportional zur Masse. Die Kraft auf die Unterlage ist eine Gewichtskraft in Newton. Im Vakuum fallen alle Körper gleich schnell, weil mit der Gewichtskraft auch die Trägheit wächst.',
    fachwissen: FW_TR.masse,
  }),
  mc({
    key: 'tr-faden-kugel',
    q: 'Eine schwere Eisenkugel hängt an einem dünnen Faden an der Decke; an ihrer Unterseite hängt ein gleicher Faden. Du ziehst am unteren Faden nach unten, einmal langsam und gleichmäßig, einmal mit einem plötzlichen kräftigen Ruck. Welcher Faden reißt jeweils zuerst?',
    correct: 'Beim langsamen Ziehen reißt der obere Faden, beim Ruck der untere.',
    wrong: [
      'Beim langsamen Ziehen reißt der untere Faden, beim Ruck der obere.',
      'In beiden Fällen reißt der obere Faden, weil er das Gewicht der Kugel trägt.',
      'In beiden Fällen reißt der untere Faden, weil an ihm gezogen wird.',
    ],
    explanation:
      'Beim langsamen Ziehen trägt der obere Faden Gewichtskraft plus Zugkraft und ist stärker belastet. Beim Ruck bleibt die Kugel wegen ihrer Trägheit praktisch in Ruhe, der obere Faden wird kaum zusätzlich gedehnt, und die Kraft im unteren Faden steigt so schnell über die Reißkraft, dass er zuerst reißt.',
    fachwissen: FW_TR.faden,
  }),
  cause({
    key: 'tr-alltag-beobachtungen',
    q: 'Ordne jeder Beobachtung die passende Erklärung zu.',
    pairs: [
      [
        'Eine Münze liegt auf einer Pappe über einem Glas; die Pappe wird weggeschnippt.',
        'Die Münze bleibt zunächst in Ruhe und fällt senkrecht ins Glas.',
      ],
      [
        'Ein Teppich wird mit dem Klopfer ruckartig bewegt.',
        'Der Staub macht die Bewegung nicht mit und löst sich vom Teppich.',
      ],
      [
        'Eine Sprinterin überquert die Ziellinie.',
        'Sie kann nicht sofort stehen bleiben und läuft noch einige Meter weiter.',
      ],
      [
        'Ein nasser Schirm wird schwungvoll bewegt und ruckartig angehalten.',
        'Die Wassertropfen bewegen sich weiter und fliegen vom Schirm weg.',
      ],
    ],
    extra: 'Eine Kraft zieht die Gegenstände in Bewegungsrichtung nach vorn.',
    leftTitle: 'Beobachtung',
    rightTitle: 'Erklärung',
    explanation:
      'In allen vier Fällen behält ein Körper oder Körperteil seinen bisherigen Bewegungszustand bei, während sich der Rest ändert (Trägheit). Eine zusätzliche Kraft nach vorn gibt es nicht; die Erklärung „Kraft in Bewegungsrichtung“ ist eine typische Fehlvorstellung.',
    fachwissen: FW_TR.trag,
  }),
  bars({
    key: 'tr-balken-kraft-fahrzeuge',
    q: 'Vier Fahrzeuge mit den Massen 1 t, 2 t, 3 t und 4 t sollen alle mit 1,5 m/s² beschleunigt werden (Reibung vernachlässigt; 1 t = 1 000 kg). Zeichne ein Säulendiagramm der nötigen Kräfte in kN (1 kN = 1 000 N).',
    categories: ['1 t', '2 t', '3 t', '4 t'],
    data: [1.5, 3, 4.5, 6],
    yMax: 6,
    step: 0.5,
    yLabel: 'F in kN',
    explanation:
      'Aus F = m · a folgt: 1 000 kg · 1,5 m/s² = 1 500 N = 1,5 kN, 2 000 kg · 1,5 = 3 000 N = 3 kN, 3 000 kg · 1,5 = 4 500 N = 4,5 kN und 4 000 kg · 1,5 = 6 000 N = 6 kN. Bei gleicher Beschleunigung ist die nötige Kraft proportional zur Masse.',
    fachwissen: FW_TR.fkraft,
  }),
  val({
    key: 'tr-lkw-pkw',
    q: 'Ein Pkw wird von einer bestimmten Antriebskraft mit 2,5 m/s² beschleunigt. Ein Lkw hat die fünffache Masse des Pkw. Welche Beschleunigung erfährt der Lkw bei derselben resultierenden Kraft?',
    value: 0.5,
    unit: 'm/s²',
    explanation:
      'Aus F = m · a folgt a = F / m. Bei fünffacher Masse und gleicher Kraft ist die Beschleunigung nur ein Fünftel: 2,5 m/s² / 5 = 0,5 m/s².',
    fachwissen: FW_TR.proportional,
  }),
  val({
    key: 'tr-palette-rollenbahn',
    q: 'Eine Palette mit Ladung (zusammen 400 kg) steht auf einer sehr glatten Rollenbahn; die Reibung ist vernachlässigbar. Mit welcher Kraft muss man sie anschieben, damit sie mit 0,30 m/s² beschleunigt?',
    value: 120,
    unit: 'N',
    explanation:
      'Bei vernachlässigter Reibung ist die Schubkraft die resultierende Kraft: F = m · a = 400 kg · 0,30 m/s² = 120 N.',
    fachwissen: FW_TR.fkraft,
  }),
  mc({
    key: 'tr-galilei-rampe',
    q: 'Galilei ließ eine Kugel eine Rampe hinabrollen und eine zweite, immer flacher gestellte Rampe hinaufrollen. Was folgerte er daraus für eine völlig waagerechte Bahn ohne Reibung?',
    correct: 'Die Kugel behält ihre Geschwindigkeit bei und rollt unbegrenzt weiter.',
    wrong: [
      'Die Kugel rollt noch so weit, wie die erste Rampe lang war, und bleibt dann liegen.',
      'Die Kugel wird langsamer und kommt nach einiger Zeit von selbst zum Stehen.',
      'Die Kugel wird auf der Waagerechten immer schneller, weil sie die Rampe verlassen hat.',
    ],
    explanation:
      'Je flacher die zweite Rampe, desto weiter rollt die Kugel, um dieselbe Höhe zu erreichen. Im Grenzfall der Waagerechten ohne Reibung gäbe es keine Kraft, die ihre Bewegung ändert, sie würde mit unveränderter Geschwindigkeit weiterrollen – der Kern des Trägheitssatzes.',
    fachwissen: FW_TR.galilei,
  }),
  sort({
    key: 'tr-sort-ballkraefte',
    q: 'Fünf Bälle sollen aus der Ruhe auf einer waagerechten Fläche ohne Reibung mit derselben Beschleunigung in Bewegung gesetzt werden. Ordne sie nach der dafür nötigen Kraft. Beginne mit der kleinsten Kraft.',
    labels: [
      'Tischtennisball (2,7 g)',
      'Tennisball (58 g)',
      'Fußball (430 g)',
      'Kugel beim Kugelstoßen der Frauen (4 kg)',
      'Bowlingkugel (7 kg)',
    ],
    explanation:
      'Bei gleicher Beschleunigung ist die nötige Kraft F = m · a proportional zur Masse. Die Reihenfolge der Kräfte entspricht deshalb der Reihenfolge der Massen von 2,7 g bis 7 kg.',
    fachwissen: FW_TR.fkraft,
  }),
  click({
    key: 'tr-diagramm-a-m',
    q: 'Ein Körper wird mit der konstanten resultierenden Kraft 12 N beschleunigt. Trage in ein a-m-Diagramm (m in kg waagerecht, a in m/s² senkrecht) den Punkt für die Masse 3 kg ein.',
    x: 3,
    y: 4,
    xMax: 6,
    yMax: 12,
    explanation:
      'Aus a = F / m folgt a = 12 N / 3 kg = 4 m/s². Der Punkt liegt bei m = 3 kg und a = 4 m/s²; bei doppelter Masse wäre die Beschleunigung nur halb so groß.',
    fachwissen: FW_TR.proportional,
  }),
  pairs({
    key: 'tr-begriffe-zuordnen',
    q: 'Ordne jeder Größe die passende Beschreibung zu.',
    pairs: [
      ['Masse', 'Maß für die Trägheit eines Körpers, am Mond wie auf der Erde gleich (Einheit kg)'],
      ['Gewichtskraft', 'Kraft, mit der ein Körper von einem Himmelskörper angezogen wird (Einheit N)'],
      ['Ortsfaktor', 'Gewichtskraft je Kilogramm Masse am jeweiligen Ort (Einheit N/kg)'],
      ['Beschleunigung', 'Änderung der Geschwindigkeit je Zeitspanne (Einheit m/s²)'],
    ],
    extra: 'Zeit, die ein Körper zum Fallen braucht (Einheit s)',
    explanation:
      'Die Masse beschreibt die Trägheit, die Gewichtskraft die Anziehung durch den Himmelskörper (F_G = m · g), der Ortsfaktor g ist die Gewichtskraft je kg, und die Beschleunigung ist die Geschwindigkeitsänderung pro Zeit.',
    fachwissen: FW_TR.masseOrt,
  }),
)

// ─── 3) F = m·a (vertieft) ───────────────────────────────────────────────────

const FW_FMA = {
  resultierend: fw(
    'Die Beschleunigung hängt von der resultierenden Kraft ab, nicht von einer einzelnen Kraft: a = F_res / m. Kräfte in Bewegungsrichtung zählt man positiv, Kräfte entgegen der Bewegungsrichtung negativ.',
  ),
  aufzug: fw(
    'An einem Körper, der am Seil hängt, greifen die Seilkraft nach oben und die Gewichtskraft F_G = m · g nach unten an. Die resultierende Kraft ist die Summe dieser Kräfte mit Vorzeichen.',
  ),
  reibung: fw(
    'Die Reibungskraft wirkt immer entgegen der Bewegungsrichtung. Die Zugkraft ist die Summe aus der resultierenden Kraft F = m · a und der Reibungskraft.',
  ),
  bremsen: fw(
    'Für die gleichmäßig beschleunigte Bewegung gilt a = Δv / Δt. Zusammen mit F = m · a lassen sich Zeiten, Geschwindigkeiten und Kräfte berechnen.',
  ),
  null: fw(
    'Die resultierende Kraft ist die Summe aller Kräfte, die an einem Körper angreifen. Sie bestimmt nach F = m · a die Beschleunigung des Körpers.',
  ),
  diagramm: fw(
    'Im v-t-Diagramm ist die Beschleunigung die Steigung der Kurve. Bei konstanter resultierender Kraft ist a konstant, und aus der Ruhe gilt v = a · t.',
  ),
  masse: fw(
    'Aus F = m · a folgt a = F / m. Bei gleichbleibender Kraft hängt die Beschleunigung nur noch von der Masse ab.',
  ),
  kraftmesser: fw(
    'Ein Kraftmesser misst Kräfte über die Dehnung einer Feder und zeigt sie in Newton an. Die Zugkraft, die einen Körper beschleunigt und dabei Reibung überwindet, muss beide Anteile enthalten.',
  ),
} as const

const fma: Topic['generate'] = mixedVariants(
  val({
    key: 'fma-motorboot',
    q: 'Ein Motorboot hat die Masse 800 kg. Sein Propeller erzeugt die Vortriebskraft 2,4 kN, das Wasser bremst das Boot mit der Kraft 1,6 kN. Wie groß ist die Beschleunigung des Bootes?',
    value: 1,
    unit: 'm/s²',
    explanation:
      'Die resultierende Kraft ist 2,4 kN − 1,6 kN = 0,8 kN = 800 N in Fahrtrichtung. Damit ist a = F / m = 800 N / 800 kg = 1,0 m/s².',
    fachwissen: FW_FMA.resultierend,
  }),
  val({
    key: 'fma-aufzug-seilkraft',
    q: 'Eine Aufzugkabine mit Fahrgästen hat die Masse 600 kg und wird mit 1,2 m/s² nach oben beschleunigt (g = 9,81 N/kg). Wie groß ist die Kraft des Seils auf die Kabine?',
    value: 6606,
    unit: 'N',
    eps: 1,
    explanation:
      'Die resultierende Kraft nach oben ist F = m · a = 600 kg · 1,2 m/s² = 720 N. Die Gewichtskraft beträgt 600 kg · 9,81 N/kg = 5 886 N nach unten. Das Seil muss beides aufbringen: F_Seil = 5 886 N + 720 N = 6 606 N.',
    fachwissen: FW_FMA.aufzug,
  }),
  mc({
    key: 'fma-aufzug-konstant',
    q: 'Dieselbe Aufzugkabine fährt anschließend mit konstanter Geschwindigkeit nach oben. Wie groß ist die Seilkraft im Vergleich zur Gewichtskraft der Kabine?',
    correct: 'Sie ist genauso groß wie die Gewichtskraft.',
    wrong: [
      'Sie ist größer als die Gewichtskraft, weil sich die Kabine nach oben bewegt.',
      'Sie ist kleiner als die Gewichtskraft, weil sich die Kabine nicht mehr beschleunigt.',
      'Sie ist null, weil bei konstanter Geschwindigkeit keine Kraft nötig ist.',
    ],
    explanation:
      'Bei konstanter Geschwindigkeit ist a = 0, also ist die resultierende Kraft null: Seilkraft und Gewichtskraft heben sich auf. Eine Bewegung nach oben mit konstantem Tempo braucht nicht mehr Kraft als das Halten.',
    fachwissen: FW_FMA.aufzug,
  }),
  val({
    key: 'fma-schrank-reibung',
    q: 'Ein Schrank (Masse 80 kg) wird mit 300 N über den Boden geschoben und beschleunigt dabei mit 0,50 m/s². Wie groß ist die Reibungskraft?',
    value: 260,
    unit: 'N',
    explanation:
      'Die resultierende Kraft ist F = m · a = 80 kg · 0,50 m/s² = 40 N. Sie ist die Differenz aus Schubkraft und Reibungskraft, also F_R = 300 N − 40 N = 260 N.',
    fachwissen: FW_FMA.reibung,
  }),
  val({
    key: 'fma-pkw-bremszeit',
    q: 'Auf einen Pkw (Masse 1 500 kg), der mit 24 m/s fährt, wirkt beim Bremsen die konstante Bremskraft 9,0 kN. Nach welcher Zeit steht er?',
    value: 4,
    unit: 's',
    eps: 0.01,
    explanation:
      'Die Verzögerung ist a = F / m = 9 000 N / 1 500 kg = 6,0 m/s². Aus a = Δv / Δt folgt t = 24 m/s / 6,0 m/s² = 4,0 s.',
    fachwissen: FW_FMA.bremsen,
  }),
  val({
    key: 'fma-radfahrerin-anfahren',
    q: 'Eine Radfahrerin (Gesamtmasse mit Rad 90 kg) beschleunigt aus dem Stand in 5,0 s gleichmäßig auf 6,0 m/s. Wie groß ist die dafür nötige resultierende Kraft?',
    value: 108,
    unit: 'N',
    explanation:
      'Die Beschleunigung ist a = Δv / Δt = 6,0 m/s / 5,0 s = 1,2 m/s². Damit gilt F = m · a = 90 kg · 1,2 m/s² = 108 N.',
    fachwissen: FW_FMA.bremsen,
  }),
  val({
    key: 'fma-kiste-zugkraft-erhoeht',
    q: 'Eine Kiste (Masse 50 kg) wird mit 120 N gezogen und bewegt sich dabei mit konstanter Geschwindigkeit. Nun wird die Zugkraft auf 170 N erhöht (die Reibungskraft bleibt unverändert). Welche Beschleunigung hat die Kiste jetzt?',
    value: 1,
    unit: 'm/s²',
    explanation:
      'Bei konstanter Geschwindigkeit gleicht die Zugkraft die Reibung aus: F_R = 120 N. Mit 170 N bleibt eine resultierende Kraft von 50 N. Damit ist a = 50 N / 50 kg = 1,0 m/s².',
    fachwissen: FW_FMA.reibung,
  }),
  kraftmesser({
    key: 'fma-kraftmesser-spielzeuglok',
    mode: 'set',
    q: 'Eine Spielzeuglokomotive (Masse 0,40 kg) soll auf der Schiene mit 0,50 m/s² beschleunigt werden. Die Rollreibung beträgt 0,30 N. Stelle am Kraftmesser die dafür nötige Zugkraft ein.',
    max: 2,
    majorStep: 0.5,
    minorStep: 0.1,
    value: 0.5,
    explanation:
      'Die resultierende Kraft ist F = m · a = 0,40 kg · 0,50 m/s² = 0,20 N. Dazu kommen 0,30 N, um die Reibung zu überwinden. Die Zugkraft beträgt also 0,5 N: die Markierung gehört auf die Zahlenmarke 0,5 N.',
    fachwissen: FW_FMA.kraftmesser,
  }),
  bars({
    key: 'fma-balken-rollwagen-zugkraft',
    q: 'Ein Rollwagen (Masse 100 kg) wird nacheinander mit den Zugkräften 150 N, 200 N, 300 N und 400 N gezogen. Die Reibungskraft beträgt jedes Mal 100 N. Zeichne ein Säulendiagramm der Beschleunigungen.',
    categories: ['150 N', '200 N', '300 N', '400 N'],
    data: [0.5, 1, 2, 3],
    yMax: 3,
    step: 0.5,
    yLabel: 'a in m/s²',
    explanation:
      'Die resultierende Kraft ist jeweils Zugkraft minus 100 N: 50 N, 100 N, 200 N und 300 N. Mit a = F / m ergibt sich bei 100 kg: 0,5 m/s², 1 m/s², 2 m/s² und 3 m/s². Erst die Zugkraft über der Reibungskraft beschleunigt den Wagen.',
    fachwissen: FW_FMA.masse,
  }),
  draw({
    key: 'fma-vt-rollcontainer',
    q: 'Ein Rollcontainer (Masse 20 kg) wird aus der Ruhe 4 s lang mit der resultierenden Kraft 40 N beschleunigt. Zeichne sein v-t-Diagramm für diese 4 s (t in s waagerecht, v in m/s senkrecht).',
    xMax: 5,
    yMax: 10,
    segments: [[[0, 0], [4, 8]]],
    solution: 'Strecke von (0|0) bis (4|8)',
    explanation:
      'Die Beschleunigung ist a = F / m = 40 N / 20 kg = 2 m/s². Aus der Ruhe gilt v = a · t, also nach 4 s v = 8 m/s. Das Diagramm ist eine Gerade vom Ursprung nach (4|8); ihre Steigung ist die Beschleunigung 2 m/s².',
    fachwissen: FW_FMA.diagramm,
    instruction: 'Zeichne eine Strecke vom Anfangs- zum Endpunkt:',
  }),
  mc({
    key: 'fma-bremsen-beladung',
    q: 'Ein Pkw bremst mit der konstanten Bremskraft 6 kN. Beim zweiten Versuch ist er so beladen, dass seine Masse doppelt so groß ist; die Bremskraft bleibt gleich. Wie ändert sich die Verzögerung?',
    correct: 'Sie halbiert sich, weil die gleiche Kraft jetzt die doppelte Masse abbremsen muss.',
    wrong: [
      'Sie verdoppelt sich, weil die größere Masse mehr Schwung hat.',
      'Sie bleibt gleich, weil die Bremskraft unverändert ist.',
      'Sie vervierfacht sich, weil die Masse doppelt in die Formel eingeht.',
    ],
    explanation:
      'Aus a = F / m folgt bei gleicher Kraft und doppelter Masse die halbe Verzögerung. Die größere Masse hat nicht „mehr Bremswirkung“, sondern mehr Trägheit.',
    fachwissen: FW_FMA.masse,
  }),
  multi({
    key: 'fma-resultierende-null',
    q: 'In welchen Situationen ist die resultierende Kraft auf den Körper gleich null?',
    correct: [
      'Eine Radfahrerin fährt auf ebener Straße mit konstant 20 km/h geradeaus.',
      'Ein Fallschirmspringer sinkt mit konstanter Geschwindigkeit.',
      'Ein Buch liegt ruhig auf dem Tisch.',
    ],
    wrong: [
      'Ein Stein befindet sich im höchsten Punkt seiner senkrechten Wurfbahn.',
      'Ein Auto fährt mit konstant 50 km/h durch eine Kurve.',
    ],
    explanation:
      'Null ist die resultierende Kraft, wenn sich der Bewegungszustand nicht ändert: Ruhe oder gleichförmige geradlinige Bewegung. Im höchsten Punkt der Wurfbahn ist die Geschwindigkeit nur kurz null, die Gewichtskraft wirkt weiter. In der Kurve ändert sich die Richtung der Geschwindigkeit, also ist a ungleich null.',
    fachwissen: FW_FMA.null,
  }),
  pairs({
    key: 'fma-antrieb-reibung-zuordnen',
    q: 'Ordne jeder Kraftkombination in Fahrtrichtung die resultierende Kraft zu.',
    pairs: [
      ['Antrieb 500 N, Reibung 500 N', '0 N: die Geschwindigkeit bleibt konstant'],
      ['Antrieb 650 N, Reibung 400 N', '250 N in Fahrtrichtung'],
      ['Antrieb 0 N, Reibung 300 N', '300 N gegen die Fahrtrichtung'],
      ['Antrieb 200 N, Reibung 350 N', '150 N gegen die Fahrtrichtung'],
    ],
    extra: '850 N in Fahrtrichtung',
    explanation:
      'Die resultierende Kraft ist die Differenz der beiden Beträge, weil Antrieb und Reibung entgegengesetzt gerichtet sind. Die Summe 850 N würde nur entstehen, wenn beide Kräfte in dieselbe Richtung zeigten.',
    fachwissen: FW_FMA.resultierend,
  }),
  sort({
    key: 'fma-sort-fahrzeug-beschleunigung',
    q: 'Fünf Fahrzeuge werden von der angegebenen resultierenden Kraft beschleunigt. Ordne sie nach der Beschleunigung, beginne mit der größten.',
    labels: [
      'Sportwagen (6 000 N bei 1 200 kg)',
      'Motorroller (600 N bei 240 kg)',
      'Pkw (3 000 N bei 1 500 kg)',
      'Lkw (6 000 N bei 6 000 kg)',
      'Linienbus (7 200 N bei 12 000 kg)',
    ],
    explanation:
      'Mit a = F / m ergeben sich 5,0 m/s² (Sportwagen), 2,5 m/s² (Motorroller), 2,0 m/s² (Pkw), 1,0 m/s² (Lkw) und 0,6 m/s² (Linienbus). Die größte Kraft führt nicht zur größten Beschleunigung: Der Lkw hat dieselbe Kraft wie der Sportwagen, aber die fünffache Masse.',
    fachwissen: FW_FMA.masse,
  }),
)

// ─── 4) Bremsen und Sicherheit im Straßenverkehr ─────────────────────────────

const FW_VK = {
  reaktion: fw(
    'Während der Reaktionszeit t_R fährt das Fahrzeug noch mit unveränderter Geschwindigkeit weiter, es gilt s_R = v · t_R. Geschwindigkeiten in km/h rechnet man mit 1 m/s = 3,6 km/h in m/s um.',
  ),
  bremsweg: fw(
    'Bei konstanter Verzögerung a gilt für den Bremsweg aus der Anfangsgeschwindigkeit v bis zum Stillstand s_B = v² / (2 · a). Dabei muss v in m/s eingesetzt werden.',
  ),
  anhalte: fw(
    'Der Anhalteweg setzt sich aus Reaktionsweg und Bremsweg zusammen: s_A = s_R + s_B. Dabei gilt s_R = v · t_R und s_B = v² / (2 · a) mit v in m/s.',
  ),
  umstellen: fw(
    'Aus s_B = v² / (2 · a) erhält man durch Umstellen a = v² / (2 · s_B) und v = √(2 · a · s_B). Geschwindigkeiten rechnet man mit 1 m/s = 3,6 km/h um.',
  ),
  diagramm: fw(
    'Im v-t-Diagramm steht auf der waagerechten Achse die Zeit und auf der senkrechten Achse die Geschwindigkeit. Die Beschleunigung ist die Steigung der Kurve, der zurückgelegte Weg die Fläche unter der Kurve.',
  ),
  gurt: fw(
    'Bei einem Aufprall ändert sich die Geschwindigkeit des Fahrzeugs in sehr kurzer Zeit stark. Rückhaltesysteme wie Gurt und Airbag sollen die Folgen für die Insassen mildern.',
  ),
  airbag: fw(
    'Airbags füllen sich bei einem Aufprall in wenigen hundertstel Sekunden mit Gas. Sie werden zusammen mit dem Gurt eingesetzt.',
  ),
  kraft: fw(
    'Wird ein Körper der Masse m in der Zeit Δt gleichmäßig von der Geschwindigkeit v auf null abgebremst, gilt a = v / Δt und F = m · a. Die Zeit Δt muss in Sekunden und die Masse in Kilogramm eingesetzt werden.',
  ),
  faktoren: fw(
    'Reaktionsweg und Bremsweg hängen auf unterschiedliche Weise von der Geschwindigkeit ab: s_R = v · t_R und s_B = v² / (2 · a). Außerdem beeinflussen Reaktionszeit t_R und Verzögerung a die beiden Wege.',
  ),
  ablauf: fw(
    'Der Anhalteweg ist die Strecke vom Erkennen der Gefahr bis zum Stillstand. Er besteht aus dem Reaktionsweg und dem Bremsweg.',
  ),
} as const

const verkehr: Topic['generate'] = mixedVariants(
  val({
    key: 'vk-reaktionsweg-landstrasse',
    q: 'Ein Pkw fährt mit 90 km/h. Der Fahrer erkennt eine Gefahr und braucht 1,2 s, bis er die Bremse betätigt (Reaktionszeit). Wie lang ist der Reaktionsweg?',
    value: 30,
    unit: 'm',
    explanation:
      'Zuerst in m/s umrechnen: 90 km/h / 3,6 = 25 m/s. In der Reaktionszeit fährt das Auto unverändert weiter: s_R = v · t_R = 25 m/s · 1,2 s = 30 m.',
    fachwissen: FW_VK.reaktion,
  }),
  val({
    key: 'vk-bremsweg-trocken',
    q: 'Ein Pkw bremst auf nasser Fahrbahn aus 72 km/h mit der konstanten Verzögerung 5,0 m/s² bis zum Stillstand. Wie lang ist der Bremsweg?',
    value: 40,
    unit: 'm',
    explanation:
      'Es gilt 72 km/h = 20 m/s. Damit ist s_B = v² / (2 · a) = (20 m/s)² / (2 · 5,0 m/s²) = 400 m²/s² / 10 m/s² = 40 m.',
    fachwissen: FW_VK.bremsweg,
  }),
  val({
    key: 'vk-anhalteweg-roller',
    q: 'Ein Motorroller fährt mit 54 km/h. Die Fahrerin braucht 1,2 s Reaktionszeit, danach bremst sie mit der Verzögerung 7,5 m/s² bis zum Stillstand. Wie lang ist der Anhalteweg?',
    value: 33,
    unit: 'm',
    explanation:
      'Mit v = 54 km/h = 15 m/s gilt: Reaktionsweg s_R = 15 m/s · 1,2 s = 18 m. Bremsweg s_B = (15 m/s)² / (2 · 7,5 m/s²) = 225 / 15 m = 15 m. Anhalteweg s_A = 18 m + 15 m = 33 m.',
    fachwissen: FW_VK.anhalte,
  }),
  val({
    key: 'vk-verzoegerung-aus-bremsweg',
    q: 'Bei einem Test kommt ein Pkw aus 108 km/h auf trockener Straße nach 75 m zum Stehen. Wie groß war die mittlere Verzögerung?',
    value: 6,
    unit: 'm/s²',
    explanation:
      'Mit v = 108 km/h = 30 m/s folgt aus s_B = v² / (2 · a) die Verzögerung a = v² / (2 · s_B) = (30 m/s)² / (2 · 75 m) = 900 / 150 m/s² = 6,0 m/s².',
    fachwissen: FW_VK.umstellen,
  }),
  val({
    key: 'vk-bremsspur-geschwindigkeit',
    q: 'Die Polizei misst nach einem Unfall eine Bremsspur von 60 m. Auf trockener Straße ist eine Verzögerung von 7,5 m/s² möglich. Mit welcher Geschwindigkeit fuhr das Auto zu Beginn des Bremsens mindestens? Gib das Ergebnis in km/h an.',
    value: 108,
    unit: 'km/h',
    explanation:
      'Aus s_B = v² / (2 · a) folgt v = √(2 · a · s_B) = √(2 · 7,5 m/s² · 60 m) = √900 m²/s² = 30 m/s. Das sind 30 · 3,6 km/h = 108 km/h.',
    fachwissen: FW_VK.umstellen,
  }),
  draw({
    key: 'vk-vt-reaktion-bremsen',
    q: 'Ein Auto fährt mit 12 m/s. Der Fahrer bemerkt ein Hindernis und braucht 1 s, bis er bremst; in dieser Zeit bleibt die Geschwindigkeit konstant. Dann bremst er gleichmäßig mit 6 m/s² bis zum Stillstand. Zeichne das v-t-Diagramm vom Erkennen des Hindernisses bis zum Stillstand (t in s waagerecht, v in m/s senkrecht).',
    xMax: 4,
    yMax: 14,
    segments: [
      [[0, 12], [1, 12]],
      [[1, 12], [3, 0]],
    ],
    solution: 'Waagerechte Strecke von (0|12) bis (1|12), dann Strecke bis (3|0)',
    explanation:
      'In der Reaktionszeit bleibt v = 12 m/s: eine waagerechte Linie von (0|12) bis (1|12). Danach sinkt v mit 6 m/s² in 12 m/s / 6 m/s² = 2 s auf null: eine Gerade von (1|12) bis (3|0). Die Fläche unter der Kurve ist der Anhalteweg: 12 m + 12 m = 24 m.',
    fachwissen: FW_VK.diagramm,
    instruction: 'Zeichne zwei Strecken, die sich in einem Punkt treffen:',
  }),
  val({
    key: 'vk-vt-lesen-anhalteweg',
    q: 'Das v-t-Diagramm zeigt ein Auto vom Erkennen eines Hindernisses bis zum Stillstand (t in s waagerecht, v in m/s senkrecht). Wie groß ist der Anhalteweg?',
    visual: diagramScene(
      6,
      16,
      [
        [0, 16],
        [1, 16],
        [5, 0],
      ],
      26,
    ),
    value: 48,
    unit: 'm',
    explanation:
      'Der Anhalteweg ist die Fläche unter der Kurve. Reaktionsweg (Rechteck von 0 s bis 1 s): 16 m/s · 1 s = 16 m. Bremsweg (Dreieck von 1 s bis 5 s): ½ · 4 s · 16 m/s = 32 m. Zusammen 16 m + 32 m = 48 m.',
    fachwissen: FW_VK.diagramm,
  }),
  bars({
    key: 'vk-balken-anhalteweg',
    q: 'Ein Pkw fährt mit 36 km/h, 72 km/h, 108 km/h bzw. 144 km/h. Die Reaktionszeit beträgt jeweils 1,0 s, die Bremsverzögerung auf nasser Fahrbahn 5,0 m/s². Zeichne ein Säulendiagramm der Anhaltewege.',
    categories: ['36 km/h', '72 km/h', '108 km/h', '144 km/h'],
    data: [20, 60, 120, 200],
    yMax: 200,
    step: 20,
    yLabel: 'Anhalteweg in m',
    explanation:
      'Mit v = 10, 20, 30 und 40 m/s: Reaktionswege 10 m, 20 m, 30 m, 40 m; Bremswege v² / (2 · 5,0 m/s²) = 10 m, 40 m, 90 m, 160 m. Anhaltewege: 20 m, 60 m, 120 m und 200 m. Der Bremsweg wächst viel stärker als die Geschwindigkeit.',
    fachwissen: FW_VK.anhalte,
  }),
  click({
    key: 'vk-vt-punkt-bremsen',
    q: 'Ein Auto fährt mit 16 m/s und bremst gleichmäßig mit 4 m/s². Trage in ein v-t-Diagramm (t in s waagerecht ab Bremsbeginn, v in m/s senkrecht) den Punkt für t = 3 s ein.',
    x: 3,
    y: 4,
    xMax: 5,
    yMax: 16,
    explanation:
      'Die Geschwindigkeit sinkt um 4 m/s je Sekunde: v = 16 m/s − 4 m/s² · 3 s = 4 m/s. Der Punkt liegt bei t = 3 s und v = 4 m/s auf der fallenden Geraden von (0|16) nach (4|0).',
    fachwissen: FW_VK.diagramm,
  }),
  mc({
    key: 'vk-bremsweg-doppelt',
    q: 'Ein Pkw bremst bei 30 km/h mit konstanter Verzögerung bis zum Stillstand. Wie lang ist sein Bremsweg bei 60 km/h und gleicher Verzögerung im Vergleich dazu?',
    correct: 'Viermal so lang, weil die Geschwindigkeit quadratisch in den Bremsweg eingeht.',
    wrong: [
      'Doppelt so lang, weil auch die Geschwindigkeit doppelt so groß ist.',
      'Gleich lang, weil die Verzögerung gleich bleibt.',
      'Achtmal so lang, weil sich Geschwindigkeit und Bremszeit verdoppeln.',
    ],
    explanation:
      'Aus s_B = v² / (2 · a) folgt bei doppeltem v der vierfache Bremsweg: (2v)² = 4v². Anschaulich: Die Bremszeit verdoppelt sich, und der Wagen fährt im Mittel mit der doppelten Durchschnittsgeschwindigkeit, also ist der Weg 2 · 2 = 4-mal so lang.',
    fachwissen: FW_VK.bremsweg,
  }),
  mc({
    key: 'vk-gurt-wirkung',
    q: 'Bei einem Frontalaufprall wird das Fahrzeug in kurzer Zeit abgebremst. Warum verringert der angelegte Sicherheitsgurt die Verletzungsgefahr?',
    correct: 'Er bremst den Körper mit dem Fahrzeug ab, sodass dieser nicht mit der alten Geschwindigkeit auf das Lenkrad prallt.',
    wrong: [
      'Er verringert die Masse des Körpers, weil der Gurt einen Teil des Gewichts trägt.',
      'Er bringt das Fahrzeug schneller zum Stehen und verkürzt so den Aufprall.',
      'Er hebt die Trägheit des Körpers auf, sodass dieser sich nicht weiterbewegt.',
    ],
    explanation:
      'Ohne Gurt behält der Körper wegen seiner Trägheit die Geschwindigkeit bei, bis ihn Lenkrad oder Armaturenbrett abrupt abbremsen. Der Gurt wirkt mit einer Kraft auf den Körper, sodass er gemeinsam mit dem Fahrzeug langsamer wird; seine Dehnung verlängert dabei zusätzlich die Abbremszeit. Masse und Trägheit des Körpers ändert er nicht.',
    fachwissen: FW_VK.gurt,
  }),
  mc({
    key: 'vk-airbag-wirkung',
    q: 'Ein Airbag verringert bei einem Unfall die mittlere Kraft auf den Kopf des Fahrers. Wie kommt das zustande?',
    correct: 'Er verlängert die Zeit, in der der Kopf zum Stillstand kommt, sodass die mittlere Kraft kleiner ist.',
    wrong: [
      'Er verringert die Geschwindigkeit des Fahrzeugs schon vor dem Aufprall.',
      'Er verkürzt die Abbremszeit, damit der Kopf eine kleinere Geschwindigkeitsänderung hat.',
      'Er verringert die Masse des Kopfes, sodass eine kleinere Kraft ausreicht.',
    ],
    explanation:
      'Die Geschwindigkeitsänderung des Kopfes ist gleich groß, aber sie geschieht in längerer Zeit. Die Beschleunigung a = Δv / Δt und nach F = m · a auch die Kraft sind dann kleiner. Fahrzeuggeschwindigkeit und Kopfmasse verändert der Airbag nicht.',
    fachwissen: FW_VK.airbag,
  }),
  val({
    key: 'vk-airbag-kraft',
    q: 'Der Kopf eines Fahrers (vereinfacht: Masse 5,0 kg) bewegt sich beim Aufprall mit 10 m/s auf den Airbag zu und wird innerhalb von 0,050 s gleichmäßig zum Stillstand gebracht. Wie groß ist die mittlere Kraft auf den Kopf?',
    value: 1000,
    unit: 'N',
    eps: 1,
    explanation:
      'Die Verzögerung ist a = Δv / Δt = 10 m/s / 0,050 s = 200 m/s². Damit ist F = m · a = 5,0 kg · 200 m/s² = 1 000 N. Käme der Kopf ohne Airbag in 0,005 s zum Stillstand, wäre die Kraft zehnmal so groß.',
    fachwissen: FW_VK.kraft,
  }),
  cause({
    key: 'vk-einflussfaktoren',
    q: 'Ordne jeder Änderung die Auswirkung auf den Anhalteweg zu.',
    pairs: [
      ['Fahrbahn wird nass (kleinere Haftreibung)', 'Die Verzögerung sinkt, der Bremsweg wird länger.'],
      ['Ablenkung durch das Smartphone', 'Die Reaktionszeit steigt, der Reaktionsweg wird länger.'],
      ['Geschwindigkeit um 10 % höher', 'Der Reaktionsweg wächst um 10 %, der Bremsweg um 21 %.'],
      ['Reifen mit besserer Haftung', 'Die Verzögerung steigt, der Bremsweg wird kürzer.'],
    ],
    extra: 'Der Anhalteweg bleibt unverändert.',
    leftTitle: 'Änderung',
    rightTitle: 'Auswirkung',
    explanation:
      'Nasse Fahrbahn und bessere Reifen verändern die Verzögerung a im Bremsweg, die Aufmerksamkeit verändert die Reaktionszeit. Bei 10 % mehr Geschwindigkeit wächst s_R = v · t_R um 10 %, s_B ~ v² aber um 1,1² − 1 = 21 %.',
    fachwissen: FW_VK.faktoren,
  }),
  sort({
    key: 'vk-sort-notbremsung',
    q: 'Bei einer Notbremsung läuft alles in einer festen zeitlichen Reihenfolge ab. Ordne die Abschnitte von der Wahrnehmung bis zum Stillstand.',
    labels: [
      'Der Fahrer nimmt das Hindernis wahr.',
      'Der Fuß wechselt auf das Bremspedal.',
      'Die Bremskraft baut sich auf, das Fahrzeug verzögert.',
      'Das Fahrzeug steht.',
    ],
    explanation:
      'Erst muss der Fahrer das Hindernis wahrnehmen, dann reagiert er und betätigt die Bremse; bis dahin fährt das Fahrzeug mit unveränderter Geschwindigkeit (Reaktionsweg). Danach verzögert es (Bremsweg) bis zum Stillstand.',
    fachwissen: FW_VK.ablauf,
  }),
)

// ─── 5) Kräftezusammensetzung und schiefe Ebene ──────────────────────────────

const FW_SU = {
  rechtwinklig: fw(
    'Wirken zwei Kräfte unter einem rechten Winkel auf einen Körper, so ist die resultierende Kraft die Diagonale des Rechtecks aus beiden Kräften. Ihren Betrag erhält man mit dem Satz des Pythagoras.',
  ),
  zeichnen: fw(
    'Kräfte werden als Pfeile gezeichnet: Die Länge entspricht dem Betrag im gewählten Maßstab, die Pfeilrichtung der Wirkungsrichtung. Alle Kräfte, die an demselben Körper angreifen, haben denselben Angriffspunkt.',
  ),
  gerade: fw(
    'Kräfte entgegengesetzter Richtung auf einer Geraden werden voneinander abgezogen, Kräfte derselben Richtung addiert. Kräfte, die einen Winkel einschließen, setzt man zeichnerisch zusammen.',
  ),
  ebene: fw(
    'Auf einer schiefen Ebene zerlegt man die Gewichtskraft F_G = m · g in die Hangabtriebskraft F_H parallel und die Normalkraft F_N senkrecht zur Ebene. Hat die Ebene die Länge l, die Höhe h und die Grundlinie b, so gilt F_H = F_G · h / l und F_N = F_G · b / l.',
  ),
  winkel: fw(
    'Bei Neigungswinkel α ist F_H = F_G · sin α. Für die Rechnung genügt hier ein Wert aus der Formelsammlung, der in der Aufgabe angegeben wird.',
  ),
  gleichgewicht: fw(
    'Ein Körper bleibt in Ruhe, wenn die Summe aller Kräfte auf ihn null ist. Bei einer schiefen Ebene betrachtet man dazu die Kräfte parallel und senkrecht zur Ebene getrennt.',
  ),
  fres: fw(
    'Auf einer schiefen Ebene bewegt sich ein Körper in Richtung der Ebene. Die resultierende Kraft in dieser Richtung ist die Hangabtriebskraft abzüglich der Reibungskraft, und es gilt F = m · a.',
  ),
  begriffe: fw(
    'Eine Kraft kann in zwei Anteile zerlegt werden, die zusammen dieselbe Wirkung haben. Umgekehrt ersetzt man zwei Kräfte durch ihre resultierende Kraft.',
  ),
} as const

const superposition: Topic['generate'] = mixedVariants(
  val({
    key: 'su-schlepper-rechtwinklig',
    q: 'Zwei Schlepper ziehen ein Schiff. Der erste zieht mit 30 kN nach Norden, der zweite mit 40 kN nach Osten. Welchen Betrag hat die resultierende Kraft auf das Schiff?',
    value: 50,
    unit: 'kN',
    explanation:
      'Die Kräfte stehen senkrecht aufeinander. Die resultierende Kraft ist die Diagonale des Rechtecks: F = √((30 kN)² + (40 kN)²) = √(900 + 1600) kN = √2500 kN = 50 kN. Sie ist kleiner als die Summe 70 kN.',
    fachwissen: FW_SU.rechtwinklig,
  }),
  draw({
    key: 'su-zeichnen-rechteck',
    q: 'Ein Wagen wird im Ursprung von zwei Kräften gezogen: F₁ zeigt 4 Kästchen nach rechts, F₂ zeigt 3 Kästchen nach oben (1 Kästchen entspricht 10 N). Zeichne F₁, F₂ und die resultierende Kraft als Strecken vom Angriffspunkt (0|0) aus.',
    xMax: 5,
    yMax: 4,
    segments: [
      [[0, 0], [4, 0]],
      [[0, 0], [0, 3]],
      [[0, 0], [4, 3]],
    ],
    solution: 'Strecken von (0|0) nach (4|0), nach (0|3) und nach (4|3)',
    explanation:
      'F₁ geht von (0|0) nach (4|0), F₂ von (0|0) nach (0|3). Die resultierende Kraft ist die Diagonale des Rechtecks von (0|0) nach (4|3). Ihre Länge ist √(4² + 3²) = 5 Kästchen, also 50 N.',
    fachwissen: FW_SU.zeichnen,
    instruction: 'Zeichne drei Strecken, die alle im Ursprung beginnen:',
  }),
  draw({
    key: 'su-zeichnen-parallelogramm',
    q: 'Im Ursprung greifen zwei Kräfte an: F₁ zeigt 3 Kästchen nach rechts, F₂ zeigt 1 Kästchen nach rechts und 2 Kästchen nach oben. Zeichne F₁ und F₂, ergänze das Kräfteparallelogramm durch die beiden fehlenden Seiten und zeichne die resultierende Kraft als Diagonale.',
    xMax: 5,
    yMax: 3,
    segments: [
      [[0, 0], [3, 0]],
      [[0, 0], [1, 2]],
      [[3, 0], [4, 2]],
      [[1, 2], [4, 2]],
      [[0, 0], [4, 2]],
    ],
    solution:
      'Strecken (0|0)–(3|0), (0|0)–(1|2), (3|0)–(4|2), (1|2)–(4|2) und die Diagonale (0|0)–(4|2)',
    explanation:
      'Die fehlenden Seiten entstehen durch Parallelverschiebung: F₂ an die Spitze von F₁ ((3|0) nach (4|2)) und F₁ an die Spitze von F₂ ((1|2) nach (4|2)). Die Diagonale vom Angriffspunkt (0|0) zur gegenüberliegenden Ecke (4|2) ist die resultierende Kraft.',
    fachwissen: FW_SU.zeichnen,
    instruction: 'Zeichne fünf Strecken: beide Kräfte, beide Ergänzungsseiten und die Diagonale:',
  }),
  click({
    key: 'su-klick-drei-kraefte',
    q: 'Auf einen Körper im Ursprung wirken drei Kräfte: 6 Kästchen nach rechts, 2 Kästchen nach links und 3 Kästchen nach oben. Tippe auf die Spitze der resultierenden Kraft.',
    x: 4,
    y: 3,
    xMax: 8,
    yMax: 6,
    explanation:
      'Die waagerechten Kräfte liegen auf einer Geraden: 6 − 2 = 4 Kästchen nach rechts. Dazu kommen 3 Kästchen nach oben. Die Spitze der resultierenden Kraft liegt bei (4|3).',
    fachwissen: FW_SU.gerade,
  }),
  kraftmesser({
    key: 'su-kraftmesser-lesen-wagen',
    mode: 'read',
    q: 'Auf einer schiefen Ebene (Länge 1,00 m, Höhe 0,40 m) wird ein Wagen mit der Gewichtskraft 5,0 N von einem Kraftmesser parallel zur Ebene im Gleichgewicht gehalten (Reibung vernachlässigt). Lies die Haltekraft am Kraftmesser ab.',
    max: 5,
    majorStep: 1,
    minorStep: 0.2,
    value: 2,
    explanation:
      'Der Kraftmesser zeigt 2 N. Das passt zur Rechnung: F_H = F_G · h / l = 5,0 N · 0,40 m / 1,00 m = 2 N. Die Haltekraft gleicht die Hangabtriebskraft aus.',
    fachwissen: FW_SU.ebene,
  }),
  kraftmesser({
    key: 'su-kraftmesser-einstellen-kasten',
    mode: 'set',
    q: 'Ein Kasten mit der Gewichtskraft 8,0 N liegt auf einer Rampe mit 30° Neigung (sin 30° = 0,5). Reibung vernachlässigt. Stelle am Kraftmesser die Kraft ein, die parallel zur Rampe nötig ist, um den Kasten im Gleichgewicht zu halten.',
    max: 10,
    majorStep: 2,
    minorStep: 0.5,
    value: 4,
    explanation:
      'Die Haltekraft gleicht die Hangabtriebskraft aus: F_H = F_G · sin 30° = 8,0 N · 0,5 = 4,0 N. Die Markierung gehört auf die Zahlenmarke 4 N.',
    fachwissen: FW_SU.winkel,
  }),
  val({
    key: 'su-hangabtrieb-gepaeckwagen',
    q: 'Ein Gepäckwagen (Masse 50 kg) steht auf einer Rampe, die 5,0 m lang und 3,0 m hoch ist; ihre waagerechte Grundlinie ist 4,0 m lang (g = 9,81 N/kg). Wie groß ist die Hangabtriebskraft? Rundung auf ganze Newton genügt.',
    value: 294,
    unit: 'N',
    eps: 0.5,
    explanation:
      'Die Gewichtskraft beträgt F_G = 50 kg · 9,81 N/kg = 490,5 N. Die Hangabtriebskraft ist F_H = F_G · h / l = 490,5 N · 3,0 / 5,0 = 294,3 N, also etwa 294 N.',
    fachwissen: FW_SU.ebene,
  }),
  val({
    key: 'su-normalkraft-gepaeckwagen',
    q: 'Der Gepäckwagen (Masse 50 kg) steht auf einer Rampe der Länge 5,0 m, Höhe 3,0 m und Grundlinie 4,0 m (g = 9,81 N/kg). Wie groß ist die Normalkraft, mit der die Rampe senkrecht auf den Wagen drückt? Rundung auf ganze Newton genügt.',
    value: 392,
    unit: 'N',
    eps: 0.5,
    explanation:
      'Mit F_G = 490,5 N gilt F_N = F_G · b / l = 490,5 N · 4,0 / 5,0 = 392,4 N, also etwa 392 N. Sie ist kleiner als die Gewichtskraft, weil die Rampe geneigt ist.',
    fachwissen: FW_SU.ebene,
  }),
  val({
    key: 'su-hangabtrieb-winkel',
    q: 'Ein Kasten (Masse 40 kg) liegt auf einer Rampe mit 30° Neigung (sin 30° = 0,5; g = 9,81 N/kg). Wie groß ist die Hangabtriebskraft? Rundung auf ganze Newton genügt.',
    value: 196,
    unit: 'N',
    eps: 0.5,
    explanation:
      'Die Gewichtskraft ist F_G = 40 kg · 9,81 N/kg = 392,4 N. Damit ist F_H = F_G · sin 30° = 392,4 N · 0,5 = 196,2 N, also etwa 196 N.',
    fachwissen: FW_SU.winkel,
  }),
  val({
    key: 'su-holzklotz-beschleunigung',
    q: 'Ein Holzklotz (Masse 25 kg) rutscht eine geneigte Fläche hinab. Die Hangabtriebskraft beträgt 60 N, die Reibungskraft 35 N. Welche Beschleunigung hat der Klotz?',
    value: 1,
    unit: 'm/s²',
    explanation:
      'Die resultierende Kraft entlang der Fläche ist 60 N − 35 N = 25 N. Damit ist a = F / m = 25 N / 25 kg = 1,0 m/s².',
    fachwissen: FW_SU.fres,
  }),
  val({
    key: 'su-fass-rampe',
    q: 'Ein Fass (Masse 60 kg) soll über eine 2,0 m lange Rampe auf eine 0,50 m hohe Ladefläche geschoben werden (g = 9,81 N/kg, Reibung vernachlässigt). Welche Kraft parallel zur Rampe ist mindestens nötig? Rundung auf ganze Newton genügt.',
    value: 147,
    unit: 'N',
    eps: 0.5,
    explanation:
      'Die Gewichtskraft ist F_G = 60 kg · 9,81 N/kg = 588,6 N. Die nötige Kraft entspricht der Hangabtriebskraft: F_H = F_G · h / l = 588,6 N · 0,50 / 2,0 = 147,15 N, also etwa 147 N. Direkt angehoben müssten 588,6 N aufgebracht werden.',
    fachwissen: FW_SU.ebene,
  }),
  mc({
    key: 'su-winkel-vergroessern',
    q: 'Ein Koffer ruht auf einem Brett, dessen Neigung langsam vergrößert wird. Die Gewichtskraft des Koffers bleibt dabei gleich. Wie verändern sich Hangabtriebskraft und Normalkraft?',
    correct: 'Die Hangabtriebskraft wird größer, die Normalkraft wird kleiner.',
    wrong: [
      'Beide Kräfte werden größer, weil das Brett steiler wird.',
      'Die Hangabtriebskraft wird kleiner, die Normalkraft wird größer.',
      'Beide Kräfte bleiben gleich, weil die Gewichtskraft gleich bleibt.',
    ],
    explanation:
      'Je steiler das Brett, desto größer ist der Anteil der Gewichtskraft parallel zum Brett (F_H = F_G · h / l) und desto kleiner der Anteil senkrecht dazu (F_N = F_G · b / l). Bei einem senkrechten Brett wäre F_H gleich F_G und F_N null.',
    fachwissen: FW_SU.ebene,
  }),
  multi({
    key: 'su-kiste-gleichgewicht',
    q: 'Eine Holzkiste ruht auf einer schiefen Ebene. Welche Aussagen sind richtig?',
    correct: [
      'Die Gewichtskraft zeigt senkrecht nach unten, nicht senkrecht zur Ebene.',
      'Die Normalkraft steht senkrecht auf der Ebene.',
      'Haftreibungskraft und Hangabtriebskraft sind gleich groß.',
    ],
    wrong: [
      'Die Hangabtriebskraft ist eine zusätzliche Kraft, die zur Gewichtskraft hinzukommt.',
      'Die Normalkraft ist so groß wie die Gewichtskraft.',
    ],
    explanation:
      'Die Gewichtskraft zeigt immer zum Erdmittelpunkt. Hangabtriebskraft und Normalkraft sind Anteile, in die man sie zerlegt, keine zusätzlichen Kräfte. Die Kiste ruht, also hält die Haftreibung der Hangabtriebskraft das Gleichgewicht. Bei geneigter Ebene ist die Normalkraft kleiner als die Gewichtskraft.',
    fachwissen: FW_SU.gleichgewicht,
  }),
  pairs({
    key: 'su-begriffe-zuordnen',
    q: 'Ordne jedem Begriff die passende Beschreibung zu.',
    pairs: [
      ['Gewichtskraft', 'zeigt senkrecht nach unten und hat den Betrag m · g'],
      ['Hangabtriebskraft', 'Anteil der Gewichtskraft, der parallel zur Ebene nach unten zeigt'],
      ['Normalkraft', 'Kraft senkrecht zur Ebene, so groß wie der Anteil der Gewichtskraft senkrecht zur Ebene'],
      ['Resultierende zweier Kräfte', 'Diagonale im Kräfteparallelogramm'],
    ],
    extra: 'Summe der Beträge beider Einzelkräfte',
    explanation:
      'Die Gewichtskraft wird in Hangabtriebskraft (parallel) und senkrechten Anteil zerlegt, dem die Normalkraft das Gleichgewicht hält. Die Resultierende zweier Kräfte ist die Diagonale des Parallelogramms; die Summe der Beträge ergibt sie nur, wenn beide Kräfte in dieselbe Richtung zeigen.',
    fachwissen: FW_SU.begriffe,
  }),
  bars({
    key: 'su-balken-hangabtrieb-rampen',
    q: 'Vier Rampen sind alle 5 m lang und unterschiedlich hoch: 1 m, 2 m, 3 m und 4 m. Auf jeder steht ein Wagen mit der Gewichtskraft 250 N (Reibung vernachlässigt). Zeichne ein Säulendiagramm der Hangabtriebskräfte.',
    categories: ['h = 1 m', 'h = 2 m', 'h = 3 m', 'h = 4 m'],
    data: [50, 100, 150, 200],
    yMax: 250,
    step: 25,
    yLabel: 'F_H in N',
    explanation:
      'Mit F_H = F_G · h / l und l = 5 m gilt: 250 N · 1/5 = 50 N, 250 N · 2/5 = 100 N, 250 N · 3/5 = 150 N und 250 N · 4/5 = 200 N. Je steiler die Rampe, desto größer die Hangabtriebskraft.',
    fachwissen: FW_SU.ebene,
  }),
  pairs({
    key: 'su-betrag-resultierende',
    q: 'Zwei Kräfte mit den angegebenen Beträgen greifen an demselben Körper an. Ordne jeder Anordnung den Betrag der resultierenden Kraft zu.',
    pairs: [
      ['30 N und 40 N, gleiche Richtung', '70 N'],
      ['30 N und 40 N, entgegengesetzte Richtungen', '10 N'],
      ['30 N und 40 N, rechter Winkel', '50 N'],
      ['30 N und 30 N, entgegengesetzte Richtungen', '0 N'],
    ],
    extra: '35 N',
    explanation:
      'Gleiche Richtung: 30 N + 40 N = 70 N. Entgegengesetzt: 40 N − 30 N = 10 N. Rechter Winkel: √(30² + 40²) N = 50 N. Gleich große Kräfte in entgegengesetzter Richtung heben sich auf. Der Mittelwert 35 N ist in keinem Fall die Resultierende.',
    fachwissen: FW_SU.gerade,
  }),
)

// ─── Export ──────────────────────────────────────────────────────────────────

/**
 * Szenario-Gruppen: Aufgaben derselben Gruppe teilen eine Content-Identität (contentIds), damit
 * höchstens eine davon in einer Runde vorkommt (Regel 0c, uniqueRound.taskContentIds). Die
 * dedupeKeys bleiben verschieden. Jedes Thema behält danach mindestens 11 eindeutige Slots.
 */
const SCENARIO_GROUPS: Record<string, string> = {
  // newton
  'ph:k10n:ne-gesetze-formulierungen': 'k10lb1n-szenario-gesetze-allgemein',
  'ph:k10n:ne-grundgesetz-aussagen': 'k10lb1n-szenario-gesetze-allgemein',
  // traegheit
  'ph:k10n:tr-mond-palette': 'k10lb1n-szenario-mond-masse',
  'ph:k10n:tr-geraet-masse-mond': 'k10lb1n-szenario-mond-masse',
  // fma
  'ph:k10n:fma-aufzug-seilkraft': 'k10lb1n-szenario-aufzug',
  'ph:k10n:fma-aufzug-konstant': 'k10lb1n-szenario-aufzug',
  // verkehr
  'ph:k10n:vk-vt-reaktion-bremsen': 'k10lb1n-szenario-vt-reaktion-bremsen',
  'ph:k10n:vk-vt-lesen-anhalteweg': 'k10lb1n-szenario-vt-reaktion-bremsen',
  'ph:k10n:vk-airbag-wirkung': 'k10lb1n-szenario-airbag',
  'ph:k10n:vk-airbag-kraft': 'k10lb1n-szenario-airbag',
  // superposition
  'ph:k10n:su-kraftmesser-einstellen-kasten': 'k10lb1n-szenario-kasten-30grad',
  'ph:k10n:su-hangabtrieb-winkel': 'k10lb1n-szenario-kasten-30grad',
  'ph:k10n:su-hangabtrieb-gepaeckwagen': 'k10lb1n-szenario-gepaeckwagen-rampe',
  'ph:k10n:su-normalkraft-gepaeckwagen': 'k10lb1n-szenario-gepaeckwagen-rampe',
}

const withScenarioGroups =
  (gen: Topic['generate']): Topic['generate'] =>
  (rng) => {
    const task = gen(rng)
    const group = task.dedupeKey ? SCENARIO_GROUPS[task.dedupeKey] : undefined
    return group ? { ...task, contentIds: [...(task.contentIds ?? []), group] } : task
  }

export const PHYSIK_K10_LB1N_NEU_GENERATORS: Record<string, Topic['generate']> = {
  'ph-k10-lb1n-newton': withScenarioGroups(newton),
  'ph-k10-lb1n-traegheit': withScenarioGroups(traegheit),
  'ph-k10-lb1n-fma': withScenarioGroups(fma),
  'ph-k10-lb1n-verkehr': withScenarioGroups(verkehr),
  'ph-k10-lb1n-superposition': withScenarioGroups(superposition),
}
