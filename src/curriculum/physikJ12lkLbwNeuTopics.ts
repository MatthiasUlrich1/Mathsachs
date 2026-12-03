/**
 * Physik Gymnasium Sachsen, JGS 12 Leistungskurs, Wahlbereiche.
 * Neu-Aufgabenbanken für bisher leere Themen (händisch formuliert; neu: true / released: false,
 * nur für Prüfer und Entwickler sichtbar).
 *
 * Diese Datei liefert Generatoren für alle IDs in PHYSIK_J12LK_LBW_NEU_TOPIC_IDS:
 *
 *   - ph-j12lk-lbw-anfang  Anfangsbedingungen: Empfindlichkeit gegenüber Anfangswerten, logistische Abbildung
 *                          x → r·x·(1 − x) mit gegebener Iterationsvorschrift, Fehlerwachstum (Wetter, Rechner),
 *                          Doppelpendel und Wetter qualitativ
 *   - ph-j12lk-lbw-druck   Druck aus dem Teilchenmodell: p = ⅓·(N/V)·m·⟨v²⟩, ⟨E⟩ = (3/2)·k·T, effektive
 *                          Geschwindigkeit, Herleitung durch Wandstöße (rein mikroskopisch)
 *   - ph-j12lk-lbw-technik Technische Beispiele: Induktionsladen, MRT (Larmorfrequenz, Gradient),
 *                          Solarzelle quantitativ (Bandlücke, Tandemzelle, Quantenausbeute, Kennlinie)
 *
 * Handgeschriebene Geschwister (physik12lk.ts, laut Gliederung im selben Lernbereich):
 * ph-j12lk-lbw-chaos (Deterministisches Chaos), ph-j12lk-lbw-gas (Kinetische Gastheorie),
 * ph-j12lk-lbw-anwendungen (Anwendungen der Physik). Diese Fragen kommen hier nicht vor.
 *
 * Abgrenzung (nur gelesen, nichts geändert):
 * - Grundkurs-Gegenstück: physikJ12gkLbwNeuTopics.ts (ph-j12gk-lbw-medizin „Strahlung in der Medizin“,
 *   -regenbogen „Regenbogen und Dispersion“); die GK-Themen ph-j12gk-lbw-anwendungen, -optik, -akustik und
 *   -schall sind handgeschrieben. Keine gleichen Szenarien, Zahlen oder Fragestämme. Hier: Iteration und
 *   Sensitivität, Herleitung aus Wandstößen, technische Geräte mit mehreren Größen. Röntgen, Szintigrafie,
 *   PET, CT und Dosisgrößen aus dem GK-Medizinthema bleiben dort; die MRT kommt hier nur über die
 *   Larmorfrequenz vor.
 * - Innerhalb der Oberstufe: physikJ12lkLb7NeuTopics.ts (Ideales Gas, makroskopisch: p·V = n·R·T,
 *   Zustandsänderungen) bleibt getrennt; hier nur das Teilchenmodell. physikJ12lkLb1NeuTopics.ts (Schwingkreis),
 *   physikJ12lkLb4NeuTopics.ts (Photonen, Elektronenmikroskop) und physikJ12lkLb6NeuTopics.ts (Kerne) werden nicht
 *   wiederholt: kein Schwingkreis, kein Elektronenmikroskop, keine Kernphysik.
 * - Das Induktionskochfeld und die Wirbelströme gehören zu physikJ11lkLb10NeuTopics.ts, die Bandlücke von
 *   Silicium mit der Grenzwellenlänge zu physikJ11gkLbwNeuTopics.ts und physikJ11lkLbwNeuTopics.ts: hier nicht.
 * - Niveau: Die Ableitung f′(x) = r·(1 − 2x), der Lyapunov-Exponent (nur als gegebene Kennzahl deuten),
 *   v_p = √(2·k·T/m) der Maxwell-Verteilung und die Larmorbeziehung f = (γ/2π)·B stehen als gegebene
 *   Beziehungen im Fachwissen; nichts davon wird hergeleitet. γ/2π (Protonen) = 42,58 MHz/T (CODATA 42,577 MHz/T);
 *   Qi-Ladefrequenz etwa 100 bis 200 kHz (WPC); die Zahlen der Tandemzelle sind in der Aufgabe gegeben.
 * - Sek I: physikK8LbwNeuTopics.ts, physikK9LbwNeuTopics.ts (Solarmodul: Wirkungsgrad, I-U-Kennlinie, Windkraft),
 *   physikK10LbwNeuTopics.ts (Wahlbereiche). Die Solarzelle kommt hier über Photonenenergie, Bandlücke und
 *   Quantenausbeute vor, nicht über Wirkungsgrad und Reihenschaltung.
 *
 * Konventionen:
 * - k = 1,381·10⁻²³ J/K, 1 u = 1,66·10⁻²⁷ kg, h·c = 1240 eV·nm, e = 1,602·10⁻¹⁹ C. Eingaben ohne Exponenten
 *   (Einheitenvorsätze oder „in 10⁻²⁰ N“ als Teil der Einheit).
 * - Logistische Abbildung: x_{n+1} = r·x_n·(1 − x_n) mit 0 ≤ x ≤ 1 steht immer in der Aufgabe oder im Fachwissen.
 * - Diagramm-Aufgaben nennen die Achsen und die Einheit eines Kästchens (das Gitter beschriftet die Achsen nur
 *   mit x und y).
 * - Fachwissen vor dem Prüfen nennt nie die Antwort (nur Formeln, Begriffe, Denkhilfen); die Erklärung nach dem
 *   Prüfen darf alles nennen.
 * - Szenario-Gruppen (SCENARIO_GROUPS, Regel 0c): Aufgaben mit demselben Datensatz teilen eine Content-Identität;
 *   jedes Thema behält mindestens 12 unabhängige Identitäten.
 *
 * Regeln (docs/PHYSIK-GYM-AUSBAU-PLAN.md, physik-agent-regeln, physik-content-auftrag-p6.md):
 * - Alles bleibt neu: true / released: false; freigegebene Generatoren werden nicht angefasst.
 *   HAND_WRITTEN gewinnt bei Überschneidung.
 * - Mindestens 12 unabhängige Identitäten je Thema, eigener dedupeKey je Aufgabe (Präfix ph:j12lkn:),
 *   Einfachauswahl höchstens 35 %, Rechnen höchstens 50 %.
 * - Prüfen: npx vitest run physikNeuQuality -t "J12LK LBW:"
 */
import type { Rng } from '../lib/rng'
import type { CoordinateScene } from '../lib/coordinateScene'
import {
  barChartTask,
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
import type { Fachwissen, Task, Topic } from './types'

export const PHYSIK_J12LK_LBW_NEU_TOPIC_IDS: readonly string[] = [
  'ph-j12lk-lbw-anfang',
  'ph-j12lk-lbw-druck',
  'ph-j12lk-lbw-technik',
]

// ─── Hilfsfunktionen (nur in dieser Datei) ───────────────────────────────────

const K = 'ph:j12lkn:lbw-'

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
}

const val =
  (o: ValueInput): Gen =>
  () =>
    valueTask({
      question: o.q,
      answerKind: 'decimal',
      unit: o.unit,
      value: o.value,
      solution: `${de(o.value)} ${o.unit}`.trim(),
      explanation: o.explanation,
      fachwissen: o.fachwissen,
      dedupeKey: `${K}${o.key}`,
      eps: o.eps ?? Math.max(Math.abs(o.value) * 0.01, 1e-6),
    })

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

type Pt = readonly [number, number]

interface ClickInput {
  key: string
  q: string
  /** Gesuchte Punkte (ein oder mehrere). */
  targets: ReadonlyArray<Pt>
  xMax: number
  yMax: number
  cell?: number
  markers?: Array<{ x: number; y: number; label?: string; color?: string }>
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
      x: o.targets[0]![0],
      y: o.targets[0]![1],
      points: o.targets.map(([x, y]) => ({ x, y })),
      xRange: [0, o.xMax],
      yRange: [0, o.yMax],
      ...(o.cell ? { cellSize: o.cell } : {}),
      ...(o.markers ? { markers: o.markers } : {}),
      solution: o.solution,
      explanation: o.explanation,
      instruction: o.instruction ?? 'Tippe die gesuchten Punkte im Gitter an:',
    }),
    fachwissen: o.fachwissen,
    dedupeKey: `${K}${o.key}`,
  })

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
  cell?: number
}

/** Messpunkte in ein Diagramm eintragen (Punkte auf Gitterpunkten). */
const drawPoints =
  (o: DrawPointsInput): Gen =>
  () => {
    const solutionScene: CoordinateScene = {
      xRange: [0, o.xMax],
      yRange: [0, o.yMax],
      cellSize: o.cell ?? 30,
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
        dedupeKey: `${K}${o.key}`,
      }),
      o.fachwissen,
    )

interface ThermoInput {
  key: string
  q: string
  min: number
  max: number
  majorStep: number
  minorStep: number
  value: number
  range: string
  solution: string
  explanation: string
  fachwissen: Fachwissen
}

/** Thermometer einstellen (meterReadTask, Modus set). */
const thermoSet =
  (o: ThermoInput): Gen =>
  () =>
    withFw(
      meterReadTask({
        question: o.q,
        instrument: 'thermometer',
        mode: 'set',
        min: o.min,
        max: o.max,
        majorStep: o.majorStep,
        minorStep: o.minorStep,
        unit: '°C',
        value: o.value,
        range: o.range,
        solution: o.solution,
        explanation: o.explanation,
        dedupeKey: `${K}${o.key}`,
      }),
      o.fachwissen,
    )

// ─── ph-j12lk-lbw-anfang ─────────────────────────────────────────────────────

const FW_AN = {
  iter: fw(
    'Die logistische Abbildung x_{n+1} = r·x_n·(1 − x_n) mit 0 ≤ x ≤ 1 liefert aus einem Wert den nächsten. Man setzt Schritt für Schritt ein und rundet erst am Ende.',
  ),
  ableitung: fw(
    'Ein kleiner Abstand δ zweier Startwerte wird in einem Schritt etwa mit der Ableitung f′(x) der Abbildung multipliziert. Für f(x) = r·x·(1 − x) gilt f′(x) = r·(1 − 2x).',
  ),
  wetter: fw(
    'Wächst ein Fehler in gleichen Zeitabständen um denselben Faktor, so ist das exponentielles Wachstum. Die Anzahl der Verdopplungen n folgt aus 2ⁿ = Endfehler/Anfangsfehler, also n = lg(Endfehler/Anfangsfehler) / lg 2.',
  ),
  rechner: fw(
    'Ein Rechner speichert Zahlen mit endlich vielen Stellen, bei doppelter Genauigkeit entspricht das einem relativen Rundungsfehler von etwa 10⁻¹⁶. Wächst ein Fehler in jedem Schritt auf das Doppelte, so gilt nach n Schritten Fehler = Startfehler · 2ⁿ.',
  ),
  parabel: fw(
    'Im Diagramm von x_{n+1} gegen x_n liegen alle Punkte der Iteration auf der Parabel y = r·x·(1 − x). Der Funktionswert eines Punktes ist der x-Wert des nächsten Schrittes.',
  ),
  reihe: fw(
    'Trägt man die Werte x_n gegen die Schrittnummer n auf, sieht man, wie sich die Folge entwickelt. Als Startwert ist n = 0 üblich.',
  ),
  verhalten: fw(
    'Je nach Parameter r kann die Folge gegen einen festen Wert laufen, zwischen mehreren Werten wechseln oder unregelmäßig schwanken. Der Parameter r legt fest, wie stark die Abbildung den Wert verändert.',
  ),
  zyklen: fw(
    'Die Periodenlänge ist die Anzahl verschiedener Werte, die sich nach dem Einschwingen immer wieder wiederholen. Mit wachsendem r ändert sich diese Länge nur an bestimmten Schwellen.',
  ),
  chaos: fw(
    'Der Prognosehorizont ist die Zeit, bis eine Anfangsabweichung auf die noch tolerierte Größe angewachsen ist. Beim Vergleich zweier Rechnungen unterscheidet man das Verfahren vom Startwert.',
  ),
  systeme: fw(
    'Ob ein System empfindlich auf Anfangswerte reagiert, hängt von seiner Dynamik ab, nicht von seiner Größe. Bei stabilen Systemen klingen kleine Abweichungen ab, bei empfindlichen wachsen sie.',
  ),
  horizont: fw(
    'Die Zeit, bis eine kleine Anfangsabweichung so groß geworden ist, dass eine Vorhersage unbrauchbar wird, heißt Prognosehorizont. Sie hängt von der Wachstumsrate der Abweichung und vom Anfangsfehler ab.',
  ),
  rundung: fw(
    'Rechner speichern Zahlen mit endlich vielen Stellen und runden dabei. Zwei Programme mit unterschiedlicher Stellenzahl rechnen also mit minimal verschiedenen Zahlen, auch wenn Gleichung und Startwert übereinstimmen.',
  ),
  lorenz: fw(
    'Der Meteorologe Edward Lorenz berechnete um 1961 ein vereinfachtes Wettermodell mit einem Rechner. Für eine Wiederholung gab er einen Zwischenstand von Hand ein, und zwar auf wenige Dezimalstellen gerundet.',
  ),
  fixpunkt: fw(
    'Ein Fixpunkt x* der Abbildung erfüllt f(x*) = x*. Zeichnet man neben die Parabel y = f(x) die Gerade y = x, so lässt sich jeder Schritt der Iteration als Weg zwischen beiden Kurven verfolgen.',
  ),
  lyapunov: fw(
    'Der Lyapunov-Exponent λ ist eine Kennzahl für die mittlere Änderungsrate des Abstands zweier benachbarter Bahnen je Schritt. Er wird hier nicht berechnet, sondern als gegebene Größe gedeutet; sein Vorzeichen ist wesentlich.',
  ),
  bifurkation: fw(
    'Im Bifurkationsdiagramm trägt man für jeden Wert von r die Werte auf, die x nach dem Einschwingen annimmt. Die Stellen, an denen sich die Anzahl der Werte ändert, heißen Bifurkationen.',
  ),
} as const

const anfang: Topic['generate'] = mixedVariants(
  mc({
    key: 'an-mc-fixpunkt',
    q: 'Zur logistischen Abbildung mit r = 2,0 sind die Parabel y = 2,0·x·(1 − x) und die Gerade y = x gezeichnet. Was bedeutet der Schnittpunkt beider Kurven bei x > 0 für die Iteration?',
    correct: 'Startet man genau dort, bleibt jeder Folgewert gleich, denn f(x) ist dann x.',
    wrong: [
      'Dort springt die Folge zwischen zwei Werten hin und her, denn die Kurven kreuzen sich.',
      'Dort endet die Rechnung, denn der nächste Wert wäre außerhalb des Bereichs von 0 bis 1.',
      'Dort ist der Abstand zweier Nachbarbahnen am größten, denn die Steigung ist dort maximal.',
    ],
    explanation:
      'Am Schnittpunkt gilt f(x) = x: Der nächste Wert ist gleich dem jetzigen, die Folge bleibt stehen. Für r = 2,0 liegt er bei x = 1 − 1/r = 0,5, denn 2,0 · 0,5 · 0,5 = 0,5. Er ist stabil, weil die Parabel dort flacher als die Gerade verläuft (Steigung r·(1 − 2x) = 0, Betrag kleiner 1); Bahnen in der Nähe laufen schnell auf ihn zu.',
    fachwissen: FW_AN.fixpunkt,
  }),
  val({
    key: 'an-val-r32',
    q: 'Für die logistische Abbildung x_{n+1} = r·x_n·(1 − x_n) gilt r = 3,2 und x₀ = 0,5. Berechne x₃. Gib das Ergebnis als Dezimalzahl mit vier Nachkommastellen an.',
    value: 0.7995,
    unit: '',
    eps: 0.003,
    explanation:
      'Es ist x₁ = 3,2 · 0,5 · 0,5 = 0,8, danach x₂ = 3,2 · 0,8 · 0,2 = 0,512 und x₃ = 3,2 · 0,512 · 0,488 = 0,7995. Die Folge springt hin und her (0,8; 0,512; 0,7995; …) und nähert sich einem Zweierzyklus zwischen etwa 0,513 und 0,799.',
    fachwissen: FW_AN.iter,
  }),
  val({
    key: 'an-val-verstaerkung',
    q: 'Zwei fast gleiche Startwerte der logistischen Abbildung mit r = 3,9 liegen bei x = 0,2. Um welchen Faktor wächst ihr kleiner Abstand in diesem einen Schritt näherungsweise?',
    value: 2.34,
    unit: '',
    eps: 0.02,
    explanation:
      'Mit f′(x) = r·(1 − 2x) ergibt sich f′(0,2) = 3,9 · (1 − 0,4) = 3,9 · 0,6 = 2,34. Der Abstand wird also mehr als verdoppelt. Bei x = 0,5 wäre der Faktor null, bei x = 0,9 hat er den Betrag 3,12; er hängt also vom Ort ab.',
    fachwissen: FW_AN.ableitung,
  }),
  val({
    key: 'an-val-wetter',
    q: 'Ein Wettermodell startet mit einem Messfehler von 0,10 K in der Temperatur. Der Fehler verdoppelt sich etwa alle 2,0 Tage. Nach welcher Zeit ist er auf 10 K angewachsen, so groß wie die Temperaturschwankung eines Tages? Verwende lg 2 = 0,301. Gib das Ergebnis in Tagen an.',
    value: 13.3,
    unit: 'd',
    eps: 0.15,
    explanation:
      'Der Fehler muss auf das 100-Fache wachsen. Aus 2ⁿ = 100 folgt n = lg 100 / lg 2 = 2 / 0,301 ≈ 6,64 Verdopplungen. Das dauert 6,64 · 2,0 d ≈ 13,3 d. Eine zehnmal genauere Messung (0,01 K) würde nur etwa 3,3 Verdopplungen oder 6,6 Tage hinzufügen.',
    fachwissen: FW_AN.wetter,
  }),
  val({
    key: 'an-val-rechner',
    q: 'Ein Rechner speichert x₀ mit dem Rundungsfehler 10⁻¹⁶. In einer chaotischen Iteration verdoppelt sich der Fehler in jedem Schritt. Nach wie vielen Schritten ist er so groß wie der Wertebereich (Fehler gleich 1)? Verwende lg 2 = 0,301. Gib die Zahl der Schritte an.',
    value: 53.2,
    unit: 'Schritte',
    eps: 1,
    explanation:
      'Aus 10⁻¹⁶ · 2ⁿ = 1 folgt 2ⁿ = 10¹⁶, also n = 16 / lg 2 = 16 / 0,301 ≈ 53,2. Nach rund 53 Schritten sagt die Rechnung nichts mehr über die wahre Bahn aus. Auch ein schneller Rechner mit mehr Stellen gewinnt nur einen Schritt je 0,3 zusätzlicher Dezimalstelle.',
    fachwissen: FW_AN.rechner,
  }),
  click({
    key: 'an-click-parabel',
    q: 'Für r = 2,5 liegt jeder Punkt (x_n | x_{n+1}) auf der Parabel y = 2,5·x·(1 − x). Ein Kästchen entspricht 0,1. Markiere die drei Punkte für die Startwerte x₀ = 0,2, x₀ = 0,4 und x₀ = 0,8.',
    targets: [
      [2, 4],
      [4, 6],
      [8, 4],
    ],
    xMax: 10,
    yMax: 10,
    solution: '(0,2 | 0,4), (0,4 | 0,6) und (0,8 | 0,4), im Gitter (2|4), (4|6), (8|4)',
    explanation:
      'Es ist 2,5 · 0,2 · 0,8 = 0,4; 2,5 · 0,4 · 0,6 = 0,6 und 2,5 · 0,8 · 0,2 = 0,4. Die Punkte (2|4) und (8|4) liegen auf gleicher Höhe, weil die Parabel symmetrisch zu x = 0,5 ist. Bei x = 0,6 trifft die Parabel die Gerade y = x, das ist der Fixpunkt.',
    fachwissen: FW_AN.parabel,
  }),
  drawPoints({
    key: 'an-draw-iteration',
    q: 'Für r = 2,5 und x₀ = 0,2 ist die Iteration x_{n+1} = 2,5·x_n·(1 − x_n) gegeben. Trage die Werte x₀ bis x₄ als Punkte (n | 10·x_n) ein. Die Hochachse zeigt also zehnmal den Wert x_n.',
    xMax: 5,
    yMax: 10,
    points: [
      [0, 2],
      [1, 4],
      [2, 6],
      [3, 6],
      [4, 6],
    ],
    solution: '(0|2), (1|4), (2|6), (3|6), (4|6)',
    explanation:
      'Es ist x₁ = 2,5 · 0,2 · 0,8 = 0,4, x₂ = 2,5 · 0,4 · 0,6 = 0,6 und x₃ = 2,5 · 0,6 · 0,4 = 0,6. Ab n = 2 bleibt der Wert bei 0,6: Die Folge ist in einen Fixpunkt eingelaufen, und x₄ = 0,6 ändert sich nicht mehr.',
    fachwissen: FW_AN.reihe,
    instruction: 'Setze die Punkte ins Gitter:',
  }),
  pairs({
    key: 'an-pairs-r-verhalten',
    q: 'Ordne jedem Parameter r der logistischen Abbildung das Langzeitverhalten zu.',
    pairs: [
      ['r = 0,8', 'Die Folge fällt gegen 0.'],
      ['r = 2,5', 'Die Folge läuft gegen 0,6.'],
      ['r = 3,1', 'Die Folge wechselt zwischen zwei Werten.'],
      ['r = 3,9', 'Die Folge schwankt unregelmäßig.'],
    ],
    extra: 'Die Folge wächst über alle Grenzen.',
    explanation:
      'Für r < 1 ist jeder Schritt eine Verkleinerung, x strebt gegen 0. Für 1 < r < 3 gibt es den stabilen Fixpunkt 1 − 1/r, bei r = 2,5 also 0,6. Zwischen r = 3 und etwa 3,449 wechselt x zwischen zwei Werten. Bei r = 3,9 ist das Verhalten chaotisch. Über alle Grenzen wächst x nie, es bleibt zwischen 0 und 1.',
    fachwissen: FW_AN.verhalten,
  }),
  bars({
    key: 'an-bar-zyklen',
    q: 'Die Periodenlänge der logistischen Abbildung ändert sich bei festen Schwellen: Bis r = 3,0 gibt es einen Fixpunkt, von 3,0 bis 3,449 zwei Werte, von 3,449 bis 3,544 vier Werte, von 3,544 bis 3,564 acht Werte. Stelle die Periodenlänge für r = 2,5, 3,1, 3,5 und 3,55 dar.',
    categories: ['r = 2,5', 'r = 3,1', 'r = 3,5', 'r = 3,55'],
    data: [1, 2, 4, 8],
    yMax: 8,
    step: 1,
    yLabel: 'Periodenlänge',
    explanation:
      'Aus der Schwellenliste folgt: r = 2,5 liegt unter 3,0 (ein Wert), 3,1 zwischen 3,0 und 3,449 (zwei Werte), 3,5 zwischen 3,449 und 3,544 (vier Werte) und 3,55 zwischen 3,544 und 3,564 (acht Werte). Die Schwellen rücken immer enger zusammen, sodass bei r ≈ 3,57 unendlich viele Verdopplungen erreicht sind.',
    fachwissen: FW_AN.zyklen,
  }),
  multi({
    key: 'an-multi-merkmale',
    q: 'Eine chaotische Iteration läuft zweimal mit demselben Programm und genau demselben Startwert. Außerdem wird einmal der Startwert zehnmal genauer angegeben. Welche Aussagen stimmen?',
    correct: [
      'Die beiden Läufe mit identischem Startwert liefern identische Folgen.',
      'Der zehnmal genauere Startwert verlängert die verlässliche Vorhersage nur um eine feste Zahl von Schritten.',
      'Schon eine einzige Gleichung mit einer Variablen kann chaotisches Verhalten erzeugen.',
    ],
    wrong: [
      'Auch die beiden Läufe mit identischem Startwert weichen nach einiger Zeit zufällig voneinander ab.',
      'Der zehnmal genauere Startwert verlängert die verlässliche Vorhersage um das Zehnfache.',
    ],
    explanation:
      'Chaotische Abbildungen sind deterministisch: Gleicher Startwert und gleiches Verfahren ergeben dieselbe Folge, einen Zufall gibt es nicht. Weil Abweichungen exponentiell wachsen, gewinnt man mit einem zehnmal genaueren Startwert nur die Zeitspanne ln 10 / λ, nicht das Zehnfache. Die logistische Abbildung zeigt, dass eine einzige Gleichung genügt.',
    fachwissen: FW_AN.chaos,
  }),
  pairs({
    key: 'an-pairs-systeme',
    q: 'Ordne jedem System das Verhalten kleiner Störungen zu.',
    pairs: [
      ['Kugel in einer Mulde', 'Abweichungen klingen ab.'],
      ['Doppelpendel, große Auslenkung', 'Abweichungen wachsen binnen weniger Schwingungen stark an.'],
      ['Wetter der Atmosphäre', 'Prognosen über etwa zwei Wochen hinaus sind unbrauchbar.'],
      ['Innere Planetenbahnen', 'Abweichungen wachsen erst über Millionen Jahre merklich.'],
    ],
    extra: 'Abweichungen bleiben über alle Zeiten gleich groß.',
    explanation:
      'Bei der Kugel in der Mulde dämpft die Reibung jede Störung. Das Doppelpendel ist ein Standardbeispiel für chaotische Bewegung mit großer Wachstumsrate. Die Atmosphäre erlaubt bei heutigen Modellen eine Prognose von etwa zwei Wochen. Die Planetenbahnen sind schwach chaotisch; ihre Lyapunov-Zeit liegt in der Größenordnung von fünf Millionen Jahren.',
    fachwissen: FW_AN.systeme,
  }),
  sort({
    key: 'an-sort-horizont',
    q: 'Ordne die Systeme nach der Zeit, nach der kleine Anfangsfehler die Vorhersage unbrauchbar machen. Beginne mit der kürzesten Zeit.',
    labels: [
      'Doppelpendel mit großer Auslenkung',
      'Wetter in Mitteleuropa',
      'Bahnen der inneren Planeten',
    ],
    explanation:
      'Beim Doppelpendel wachsen Abweichungen pro Schwingung um große Faktoren, die Prognose reicht nur wenige Sekunden weit. Das Wetter verliert nach etwa zwei Wochen seine Vorhersagbarkeit. Die Planeten sind wegen ihrer kleinen Wachstumsrate über viele Millionen Jahre berechenbar.',
    fachwissen: FW_AN.horizont,
  }),
  mc({
    key: 'an-mc-rundung',
    q: 'Zwei Programme iterieren die logistische Abbildung mit r = 3,9 und x₀ = 0,3. Das eine rechnet mit 7, das andere mit 15 Dezimalstellen. Die ersten Schritte stimmen überein, nach etwa 30 Schritten gehen die Folgen weit auseinander. Was folgt daraus?',
    correct: 'Die Rundung erzeugt einen winzigen Unterschied, den die Dynamik anwachsen lässt, ohne dass ein Fehler vorliegt.',
    wrong: [
      'Das Programm mit 7 Stellen enthält einen Programmfehler, das mit 15 Stellen liefert die richtige Bahn.',
      'Die Abbildung enthält zufällige Anteile, deshalb ist bei jedem Lauf etwas anderes zu erwarten.',
      'Ab 30 Schritten ist die Gleichung nicht mehr gültig und muss durch eine andere ersetzt werden.',
    ],
    explanation:
      'Beide Programme rechnen dieselbe Vorschrift, nur mit minimal verschiedenen gerundeten Zahlen. Weil kleine Abstände in der chaotischen Abbildung exponentiell wachsen, ist der anfängliche Rundungsunterschied nach rund 30 Schritten so groß wie der Wertebereich. Auch 15 Stellen sind nur eine Näherung; nach etwa 50 Schritten würden auch sie sich von noch genaueren Rechnungen trennen.',
    fachwissen: FW_AN.rundung,
  }),
  mc({
    key: 'an-mc-lorenz',
    q: 'Lorenz wiederholte eine Wetterrechnung mit demselben Modell und gab den Zwischenstand statt mit sechs nur mit drei Dezimalstellen ein. Was beobachtete er?',
    correct: 'Nach kurzer Zeit glich der Verlauf dem ersten Lauf, später wich er völlig davon ab.',
    wrong: [
      'Der neue Verlauf blieb dem ersten Lauf dauerhaft ähnlich, weil der Rundungsfehler winzig war.',
      'Der neue Lauf wich vom Anfang an stark ab, weil der Rechner die Eingabe falsch verarbeitete.',
      'Der neue Verlauf klang ab und endete in einem Ruhezustand, weil die Rundung Energie entzog.',
    ],
    explanation:
      'Der Unterschied von etwa einem Tausendstel wuchs mit der Zeit exponentiell an. Zuerst stimmten beide Läufe überein, dann liefen sie auseinander, bis keine Ähnlichkeit mehr bestand. Aus dieser Beobachtung entstand das Bild vom Schmetterlingseffekt: Die Vorhersage bleibt nur für begrenzte Zeit brauchbar.',
    fachwissen: FW_AN.lorenz,
  }),
  mc({
    key: 'an-mc-lyapunov',
    q: 'Für ein System ist der Lyapunov-Exponent λ = +0,5 pro Schritt gegeben. Was bedeutet das für zwei benachbarte Bahnen?',
    correct: 'Ihr Abstand wächst im Mittel etwa wie e^(0,5·n) mit der Schrittzahl n.',
    wrong: [
      'Ihr Abstand schrumpft im Mittel etwa wie e^(−0,5·n) mit der Schrittzahl n.',
      'Ihr Abstand wächst im Mittel linear um jeweils 0,5 mit jedem Schritt.',
      'Ihr Abstand bleibt im Mittel konstant und beträgt etwa 0,5 in jedem Schritt.',
    ],
    explanation:
      'Ein positiver Lyapunov-Exponent bedeutet exponentielles Auseinanderlaufen, nach n Schritten also um den Faktor e^(0,5·n). Das Vorzeichen ist das Kennzeichen des Chaos. Bei λ < 0 nähern sich Bahnen einander an, bei λ = 0 bleibt der Abstand etwa gleich.',
    fachwissen: FW_AN.lyapunov,
  }),
  multi({
    key: 'an-multi-bifurkation',
    q: 'Welche Aussagen über das Bifurkationsdiagramm der logistischen Abbildung stimmen?',
    correct: [
      'Bei r = 3 spaltet sich der Fixpunkt in einen Zweierzyklus auf.',
      'Oberhalb von r ≈ 3,57 gibt es Bereiche mit chaotischem Verhalten.',
      'Mitten im chaotischen Bereich gibt es Fenster mit Periode 3, etwa bei r ≈ 3,83.',
    ],
    wrong: [
      'Für r < 1 läuft x gegen einen positiven Fixpunkt.',
      'Je größer r wird, desto weniger Werte nimmt x an.',
    ],
    explanation:
      'Bei r = 3 verliert der Fixpunkt seine Stabilität, ein Zweierzyklus entsteht. Nach den Verdopplungen beginnt bei r ≈ 3,57 das Chaos, das von periodischen Fenstern unterbrochen ist. Für r < 1 läuft x gegen 0, nicht gegen einen positiven Wert. Die Zahl der Werte wächst mit r, sie sinkt nicht.',
    fachwissen: FW_AN.bifurkation,
  }),
)

// ─── ph-j12lk-lbw-druck ──────────────────────────────────────────────────────

const FW_DR = {
  druck: fw(
    'Im Teilchenmodell entsteht der Gasdruck durch Stöße der Teilchen an der Wand. Für N Teilchen im Volumen V mit der Masse m je Teilchen gilt p = (1/3)·(N/V)·m·⟨v²⟩, dabei ist ⟨v²⟩ der Mittelwert der Geschwindigkeitsquadrate.',
  ),
  veff: fw(
    'Die Temperatur legt die mittlere kinetische Energie fest: ⟨E⟩ = (1/2)·m·⟨v²⟩ = (3/2)·k·T mit der Boltzmann-Konstante k = 1,381·10⁻²³ J/K. Die effektive Geschwindigkeit ist v_eff = √⟨v²⟩.',
  ),
  veffSkala: fw(
    'Die effektive Geschwindigkeit ist v_eff = √(3·k·T/m). Die Masse eines Teilchens ergibt sich aus der Molmasse M in u mit 1 u = 1,66·10⁻²⁷ kg.',
  ),
  ekin: fw(
    'Die mittlere kinetische Energie eines Teilchens ist proportional zur absoluten Temperatur: ⟨E⟩ = (3/2)·k·T. Dabei muss T in Kelvin eingesetzt werden, T = ϑ + 273,15 K.',
  ),
  ekinThermo: fw(
    'Aus ⟨E⟩ = (3/2)·k·T folgt T = 2·⟨E⟩/(3·k). Das Ergebnis liegt in Kelvin vor und ist für die Celsius-Skala noch umzurechnen.',
  ),
  impuls: fw(
    'Prallt ein Teilchen elastisch auf eine feste Wand, kehrt sich die Geschwindigkeitskomponente senkrecht zur Wand um, ihr Betrag bleibt gleich. Die Impulsänderung ist die Differenz aus End- und Anfangsimpuls dieser Komponente.',
  ),
  kraft: fw(
    'Die mittlere Kraft ergibt sich aus der Impulsänderung je Zeit: F = Δp/Δt. Wichtig ist die Zeit zwischen zwei Stößen desselben Teilchens an derselben Wand.',
  ),
  maxwell: fw(
    'Die Teilchen eines Gases haben unterschiedliche Geschwindigkeiten; ihre Verteilung heißt Maxwell-Boltzmann-Verteilung. Der Höchstwert der Kurve liegt bei der wahrscheinlichsten Geschwindigkeit v_p = √(2·k·T/m). Die effektive Geschwindigkeit ist v_eff = √(3·k·T/m) mit k = 1,381·10⁻²³ J/K.',
  ),
  stossrate: fw(
    'Der Druck ist die mittlere Kraft je Wandfläche. Die Kraft setzt sich aus der Zahl der Stöße je Zeit und dem Impuls zusammen, der bei jedem Stoß übertragen wird.',
  ),
  gleichDruck: fw(
    'Aus p = (1/3)·n·m·⟨v²⟩ und ⟨E⟩ = (1/2)·m·⟨v²⟩ = (3/2)·k·T lassen sich Aussagen über zwei Gase vergleichen. Dabei ist n = N/V die Teilchenzahldichte und m die Masse eines Teilchens.',
  ),
  herleitung: fw(
    'Die Herleitung betrachtet ein Teilchen in einem würfelförmigen Behälter mit der Kantenlänge L und summiert dann über alle Teilchen. Ausgangspunkt ist der Zusammenhang zwischen Kraft und Impulsänderung.',
  ),
  aussagen: fw(
    'Druck, Temperatur und mittlere kinetische Energie hängen im Teilchenmodell zusammen: p = (1/3)·n·m·⟨v²⟩ mit der Teilchenzahldichte n = N/V und ⟨E⟩ = (3/2)·k·T. Aus beiden Formeln lassen sich Verhältnisse ablesen.',
  ),
  isotropie: fw(
    'Die Herleitung rechnet zunächst nur mit der Geschwindigkeitskomponente vx senkrecht zur Wand. Am Ende muss vx² durch eine Größe ersetzt werden, die den ganzen Geschwindigkeitsbetrag beschreibt.',
  ),
  gleichT: fw(
    'Für die mittlere kinetische Energie gilt ⟨E⟩ = (3/2)·k·T. Die Massen der Atome findet man über die Molmasse in u: He etwa 4,0 u, Ar etwa 40 u.',
  ),
  faktor: fw(
    'Die effektive Geschwindigkeit ist v_eff = √(3·k·T/m) mit der Temperatur T in Kelvin. Die Masse m eines Teilchens bleibt beim Erhitzen unverändert.',
  ),
  zuordnung: fw(
    'Im Teilchenmodell werden Druck, Energie und Geschwindigkeit durch wenige Formeln beschrieben, in denen k, T, m und die Teilchenzahldichte n vorkommen. Die Einheiten der Größen helfen beim Zuordnen.',
  ),
  effekte: fw(
    'Aus p = (1/3)·n·m·⟨v²⟩ lässt sich ablesen, wie sich der Druck ändert, wenn man eine Größe ändert und alle anderen festhält. In die Formel geht ⟨v²⟩ ein, der Mittelwert der Geschwindigkeitsquadrate.',
  ),
} as const

const druck: Topic['generate'] = mixedVariants(
  val({
    key: 'dr-val-druck',
    q: 'In einem Behälter befinden sich 2,5·10²⁵ Stickstoffmoleküle je m³. Ein Molekül hat die Masse 4,65·10⁻²⁶ kg, die effektive Geschwindigkeit beträgt 500 m/s. Berechne den Druck des Gases. Gib das Ergebnis in kPa an.',
    value: 96.9,
    unit: 'kPa',
    eps: 0.6,
    explanation:
      'Mit p = (1/3)·n·m·⟨v²⟩ ergibt sich p = (1/3) · 2,5·10²⁵ m⁻³ · 4,65·10⁻²⁶ kg · (500 m/s)² = (1/3) · 1,1625 kg/m³ · 2,5·10⁵ m²/s² ≈ 9,69·10⁴ Pa ≈ 96,9 kPa. Das entspricht fast dem Normaldruck. Die Massendichte 1,16 kg/m³ passt zu Stickstoff.',
    fachwissen: FW_DR.druck,
  }),
  mc({
    key: 'dr-mc-stossrate',
    q: 'Ein Gas in einem starren Behälter wird so erhitzt, dass sich die effektive Geschwindigkeit der Teilchen verdoppelt. Wie ändern sich je Stoß übertragener Impuls und Zahl der Wandstöße je Sekunde?',
    correct: 'Beide Größen verdoppeln sich, deshalb steigt der Druck auf das Vierfache.',
    wrong: [
      'Nur der Impuls je Stoß verdoppelt sich, die Stoßzahl bleibt gleich; der Druck verdoppelt sich.',
      'Nur die Stoßzahl verdoppelt sich, der Impuls je Stoß bleibt gleich; der Druck verdoppelt sich.',
      'Beide Größen verdoppeln sich, deshalb steigt der Druck ebenfalls nur auf das Doppelte.',
    ],
    explanation:
      'Beim elastischen Stoß ist der Impuls je Stoß 2·m·vx und wächst mit v. Die Stöße folgen im Abstand 2·L/vx, ihre Zahl je Sekunde wächst ebenfalls mit v. Der Druck ist das Produkt beider Faktoren und wächst mit v², also auf das Vierfache. Das passt zu p ∝ ⟨v²⟩ ∝ T.',
    fachwissen: FW_DR.stossrate,
  }),
  multi({
    key: 'dr-multi-gleichdruck',
    q: 'Zwei gleich große Behälter enthalten gleich viele Teilchen, einer Helium, einer Argon, beide bei 300 K. Welche Aussagen stimmen?',
    correct: [
      'Beide Gase üben denselben Druck auf die Wand aus.',
      'Die schweren Argonatome sind langsamer, übertragen aber je Stoß mehr Impuls.',
      'Das Produkt m·⟨v²⟩ ist für beide Gase gleich.',
    ],
    wrong: [
      'Helium übt den größeren Druck aus, weil die Atome schneller sind.',
      'Argon übt den größeren Druck aus, weil die Atome schwerer sind.',
    ],
    explanation:
      'Aus ⟨E⟩ = (1/2)·m·⟨v²⟩ = (3/2)·k·T folgt m·⟨v²⟩ = 3·k·T für beide Gase. Damit ist p = (1/3)·n·m·⟨v²⟩ = n·k·T bei gleichem n und T gleich. Die schnelleren Heliumatome stoßen häufiger, aber mit weniger Impuls je Stoß; bei Argon ist es umgekehrt.',
    fachwissen: FW_DR.gleichDruck,
  }),
  nl({
    key: 'dr-nl-veff',
    q: 'Ordne drei Gase bei 300 K ihrer effektiven Geschwindigkeit zu: Wasserstoff (H₂, 2,02 u), Helium (He, 4,00 u) und Stickstoff (N₂, 28,0 u).',
    min: 0,
    max: 2000,
    step: 500,
    labelEvery: 1,
    snap: 1,
    tolerance: 60,
    items: [
      { id: 'a', label: 'H₂', value: 1925 },
      { id: 'b', label: 'He', value: 1368 },
      { id: 'c', label: 'N₂', value: 517 },
    ],
    solution: 'H₂: 1 925 m/s; He: 1 368 m/s; N₂: 517 m/s',
    explanation:
      'Es ist v_eff = √(3·k·T/m) mit 3·k·T = 1,243·10⁻²⁰ J. Für H₂ mit m = 3,35·10⁻²⁷ kg ergibt sich 1 925 m/s, für He mit m = 6,64·10⁻²⁷ kg ergibt sich 1 368 m/s und für N₂ mit m = 4,65·10⁻²⁶ kg ergibt sich 517 m/s. Wegen v ∝ 1/√m bewegt sich das leichteste Gas am schnellsten.',
    fachwissen: FW_DR.veffSkala,
    instruction: 'Ziehe jedes Gas auf seine effektive Geschwindigkeit (in m/s):',
  }),
  val({
    key: 'dr-val-ekin',
    q: 'Ein Gas hat die Temperatur 20 °C. Berechne die mittlere kinetische Energie eines Gasteilchens. Gib das Ergebnis in meV an (1 eV = 1,602·10⁻¹⁹ J).',
    value: 37.9,
    unit: 'meV',
    eps: 0.4,
    explanation:
      'Es ist T = 293,15 K und damit ⟨E⟩ = (3/2) · 1,381·10⁻²³ J/K · 293,15 K ≈ 6,07·10⁻²¹ J. Geteilt durch 1,602·10⁻¹⁹ J/eV sind das 0,0379 eV = 37,9 meV. Die Energie ist nicht von der Teilchenart abhängig und beträgt nur etwa vier Hundertstel Elektronenvolt.',
    fachwissen: FW_DR.ekin,
  }),
  thermoSet({
    key: 'dr-thermo-ekin',
    q: 'Die Teilchen eines Gases sollen die mittlere kinetische Energie 6,49·10⁻²¹ J haben. Stelle am Thermometer die dafür nötige Temperatur in °C ein. Verwende ⟨E⟩ = (3/2)·k·T mit k = 1,381·10⁻²³ J/K.',
    min: 0,
    max: 100,
    majorStep: 10,
    minorStep: 2,
    value: 40,
    range: 'Messbereich 0 … 100 °C',
    solution: '40 °C',
    explanation:
      'Aus T = 2·⟨E⟩/(3·k) = 2 · 6,49·10⁻²¹ J / (3 · 1,381·10⁻²³ J/K) ≈ 313,3 K folgt ϑ = 313,3 − 273,15 ≈ 40 °C. Die Marke bei 40 °C liegt auf einem Teilstrich der Skala.',
    fachwissen: FW_DR.ekinThermo,
  }),
  val({
    key: 'dr-val-impuls',
    q: 'Ein Heliumatom (m = 6,64·10⁻²⁷ kg) fliegt mit der Geschwindigkeitskomponente 1 200 m/s senkrecht auf eine Behälterwand und prallt elastisch zurück. Berechne die Impulsänderung des Atoms. Gib das Ergebnis in 10⁻²³ kg·m/s an.',
    value: 1.59,
    unit: '·10⁻²³ kg·m/s',
    eps: 0.02,
    explanation:
      'Vor dem Stoß ist der Impuls +m·vx, danach −m·vx; die Änderung ist also 2·m·vx = 2 · 6,64·10⁻²⁷ kg · 1 200 m/s ≈ 1,59·10⁻²³ kg·m/s. Die Wand erfährt den gleich großen Impuls in Gegenrichtung. Erst sehr viele solcher Stöße je Sekunde ergeben eine messbare Kraft.',
    fachwissen: FW_DR.impuls,
  }),
  val({
    key: 'dr-val-kraft',
    q: 'Ein Stickstoffmolekül (m = 4,65·10⁻²⁶ kg) fliegt mit vx = 400 m/s zwischen zwei gegenüberliegenden Wänden im Abstand L = 0,10 m hin und her und stößt elastisch. Berechne die mittlere Kraft, die es auf eine Wand ausübt. Gib das Ergebnis in 10⁻²⁰ N an.',
    value: 7.44,
    unit: '·10⁻²⁰ N',
    eps: 0.08,
    explanation:
      'Bei jedem Stoß ist Δp = 2·m·vx. Bis zum nächsten Stoß an derselben Wand vergeht Δt = 2·L/vx. Daraus folgt F = Δp/Δt = m·vx²/L = 4,65·10⁻²⁶ kg · (400 m/s)² / 0,10 m ≈ 7,44·10⁻²⁰ N. Dieses Ergebnis ist nur der zeitliche Mittelwert; in Wirklichkeit wirkt die Kraft in kurzen Stößen.',
    fachwissen: FW_DR.kraft,
  }),
  click({
    key: 'dr-click-maxwell',
    q: 'Die Punkte zeigen für Sauerstoff (m = 5,31·10⁻²⁶ kg) bei 300 K, wie viele Moleküle je 100-m/s-Intervall vorkommen (willkürliche Einheit). Ein Kästchen in x-Richtung entspricht 100 m/s. Markiere den Punkt, der zur effektiven Geschwindigkeit v_eff gehört.',
    targets: [[5, 11]],
    xMax: 10,
    yMax: 14,
    cell: 30,
    markers: [
      { x: 1, y: 2 },
      { x: 2, y: 7 },
      { x: 3, y: 11 },
      { x: 4, y: 13 },
      { x: 5, y: 11 },
      { x: 6, y: 8 },
      { x: 7, y: 5 },
      { x: 8, y: 2 },
      { x: 9, y: 1 },
      { x: 10, y: 0 },
    ],
    solution: 'Der Punkt bei 500 m/s, im Gitter (5|11)',
    explanation:
      'Es ist v_eff = √(3·k·T/m) = √(3 · 1,381·10⁻²³ J/K · 300 K / 5,31·10⁻²⁶ kg) ≈ 484 m/s. Der nächstgelegene Punkt liegt bei 500 m/s, also bei x = 5. Der Höchstwert der Kurve liegt dagegen bei v_p ≈ 395 m/s, also beim Punkt x = 4: Die Kurve fällt rechts langsamer ab als links, deshalb liegt v_eff über v_p.',
    fachwissen: FW_DR.maxwell,
  }),
  sort({
    key: 'dr-sort-herleitung',
    q: 'Bringe die Schritte der Herleitung des Gasdrucks aus Wandstößen in die richtige Reihenfolge.',
    labels: [
      'Ein Teilchen fliegt mit der Komponente vx senkrecht zur Wand zwischen zwei Wänden im Abstand L hin und her.',
      'Pro elastischem Stoß ändert sich sein Impuls um 2·m·vx, die Stöße an derselben Wand folgen im Abstand Δt = 2·L/vx.',
      'Die mittlere Kraft eines Teilchens ist F = Δp/Δt = m·vx²/L.',
      'Summe über N Teilchen mit ⟨vx²⟩ = ⟨v²⟩/3: F = N·m·⟨v²⟩/(3·L).',
      'Teilung durch die Wandfläche L² ergibt p = (1/3)·(N/V)·m·⟨v²⟩.',
    ],
    explanation:
      'Die Herleitung folgt einem Teilchen von der Impulsänderung über die Stoßfolge zur Kraft und summiert dann über alle Teilchen. Der Faktor 1/3 stammt aus ⟨vx²⟩ = ⟨v²⟩/3. Zuletzt wird die Kraft durch die Wandfläche L² geteilt; mit V = L³ steht dann N/V in der Formel.',
    fachwissen: FW_DR.herleitung,
  }),
  multi({
    key: 'dr-multi-aussagen',
    q: 'Welche Aussagen über ein ideales Gas im Teilchenmodell stimmen?',
    correct: [
      'Bei gleichem n und gleicher Masse m wächst der Druck proportional zu ⟨v²⟩.',
      'Die mittlere kinetische Energie hängt nur von der Temperatur ab, nicht von der Teilchenart.',
      'Verdoppelt man die Kelvin-Temperatur, so wächst die effektive Geschwindigkeit um den Faktor √2.',
    ],
    wrong: [
      'Die mittlere kinetische Energie ist proportional zur Celsius-Temperatur.',
      'Bei festem Volumen und gleicher Teilchenzahl bleibt der Druck beim Erwärmen unverändert.',
    ],
    explanation:
      'Aus p = (1/3)·n·m·⟨v²⟩ folgt p ∝ ⟨v²⟩ bei festem n und m. Wegen ⟨E⟩ = (3/2)·k·T zählt nur die Kelvin-Temperatur; bei 0 °C ist ⟨E⟩ nicht null. Weil ⟨v²⟩ ∝ T ist, wächst v_eff nur um √2, der Druck aber proportional zu T: Beim Erwärmen im festen Volumen steigt er.',
    fachwissen: FW_DR.aussagen,
  }),
  pairs({
    key: 'dr-pairs-effekte',
    q: 'Wie ändert sich der Druck nach p = (1/3)·n·m·⟨v²⟩, wenn man jeweils nur eine Größe verändert? Ordne zu.',
    pairs: [
      ['Teilchenzahldichte n verdoppeln', 'p verdoppelt sich.'],
      ['⟨v²⟩ verdreifachen', 'p wird dreimal so groß.'],
      ['Effektive Geschwindigkeit verdoppeln', 'p wird viermal so groß.'],
      ['Teilchenmasse m halbieren', 'p halbiert sich.'],
    ],
    extra: 'p bleibt unverändert.',
    explanation:
      'Der Druck ist proportional zu n, m und ⟨v²⟩. Er wächst mit n um denselben Faktor und halbiert sich bei halbierter Masse. Weil ⟨v²⟩ = v_eff² ist, bewirkt doppeltes v_eff den Faktor 4. Die Formel sagt nicht, dass p unverändert bleibt, wenn man nur eine der Größen ändert.',
    fachwissen: FW_DR.effekte,
  }),
  pairs({
    key: 'dr-pairs-formeln',
    q: 'Ordne jeder Größe ihre Formel im Teilchenmodell zu.',
    pairs: [
      ['Druck', '(1/3)·n·m·⟨v²⟩'],
      ['Mittlere kinetische Energie', '(3/2)·k·T'],
      ['Effektive Geschwindigkeit', '√(3·k·T/m)'],
      ['Zeit zwischen zwei Stößen an derselben Wand', '2·L/vx'],
    ],
    extra: 'k·T/m',
    explanation:
      'Der Druck folgt aus der Wandstoßrechnung, die mittlere kinetische Energie aus dem Zusammenhang von Temperatur und Teilchenbewegung. Aus (1/2)·m·v_eff² = (3/2)·k·T erhält man v_eff = √(3·k·T/m). Die Stoßzeit 2·L/vx ist der Weg hin und zurück geteilt durch die Geschwindigkeit.',
    fachwissen: FW_DR.zuordnung,
  }),
  mc({
    key: 'dr-mc-isotropie',
    q: 'Bei der Herleitung des Gasdrucks ersetzt man ⟨vx²⟩ durch ⟨v²⟩/3. Warum ist das erlaubt?',
    correct: 'Alle Richtungen sind gleichberechtigt, und ⟨v²⟩ ist die Summe aus ⟨vx²⟩, ⟨vy²⟩ und ⟨vz²⟩.',
    wrong: [
      'Die Teilchen bewegen sich nur in x-Richtung, ein Drittel der Energie bleibt übrig.',
      'Die Wand trifft nur ein Drittel aller Teilchen, die anderen fliegen vorbei.',
      'In x-Richtung sind die Teilchen im Mittel um ein Drittel langsamer als in y- und z-Richtung.',
    ],
    explanation:
      'Im ruhenden Gas im Gleichgewicht gibt es keine ausgezeichnete Richtung: ⟨vx²⟩ = ⟨vy²⟩ = ⟨vz²⟩. Weil v² = vx² + vy² + vz² gilt, ist jede Komponente ein Drittel von ⟨v²⟩. Die Teilchen bewegen sich in alle Richtungen, nicht nur in x-Richtung.',
    fachwissen: FW_DR.isotropie,
  }),
  mc({
    key: 'dr-mc-he-ar',
    q: 'Helium (4,0 u) und Argon (40 u) haben dieselbe Temperatur. Was gilt für ihre Teilchen?',
    correct: 'Die mittlere kinetische Energie ist gleich, He-Atome sind etwa 3,2-mal so schnell.',
    wrong: [
      'Die mittlere kinetische Energie ist gleich, beide Atomsorten sind gleich schnell.',
      'Die Geschwindigkeit ist gleich, Argon hat zehnmal so viel kinetische Energie.',
      'Die Energie von Helium ist größer, weil He-Atome kleiner und daher schneller sind.',
    ],
    explanation:
      'Bei gleicher Temperatur ist ⟨E⟩ = (3/2)·k·T für alle Teilchenarten gleich. Aus (1/2)·m·v² = const folgt v ∝ 1/√m, das Massenverhältnis 10 ergibt also √10 ≈ 3,2. Die leichten He-Atome sind schneller, haben aber nicht mehr Energie.',
    fachwissen: FW_DR.gleichT,
  }),
  mc({
    key: 'dr-mc-faktor',
    q: 'Ein Gas wird von 300 K auf 1 200 K erhitzt. Um welchen Faktor wächst die effektive Geschwindigkeit der Teilchen?',
    correct: 'Um den Faktor 2, denn v_eff ist proportional zur Wurzel der Temperatur.',
    wrong: [
      'Um den Faktor 4, denn v_eff ist proportional zur absoluten Temperatur.',
      'Um den Faktor 16, denn v_eff ist proportional zum Quadrat der Temperatur.',
      'Um den Faktor 3, denn die Temperatur steigt um 900 K und 900 K / 300 K ist 3.',
    ],
    explanation:
      'Aus v_eff = √(3·k·T/m) folgt bei gleichem m das Verhältnis v₂/v₁ = √(T₂/T₁) = √4 = 2. Die mittlere Energie wächst dagegen um den Faktor 4. Die Wurzel ist die häufigste Fehlerquelle: Wer v mit T verwechselt, vergleicht Energie mit Geschwindigkeit.',
    fachwissen: FW_DR.faktor,
  }),
)

// ─── ph-j12lk-lbw-technik ────────────────────────────────────────────────────

const FW_TE = {
  qi: fw(
    'Eine Senderspule erzeugt ein magnetisches Wechselfeld B(t) = B₀·sin(2π·f·t), das die Empfängerspule durchsetzt. Nach dem Induktionsgesetz ist U = N·dΦ/dt, mit Φ = B·A bei senkrecht durchsetzter Fläche A.',
  ),
  qiAenderungen: fw(
    'Die Spannung in der Empfängerspule folgt aus U = −N·dΦ/dt mit dem Fluss Φ = B·A·sin(2π·f·t). Bei Änderungen des Abstands von Sender- und Empfängerspule geht es darum, wie viel Fluss die Empfängerspule erreicht.',
  ),
  qiFrequenz: fw(
    'Die Induktionsspannung folgt aus dem Induktionsgesetz U = −N·dΦ/dt. Die Netzfrequenz beträgt 50 Hz; die Senderspule eines Ladegeräts wird dagegen von einer eigenen Elektronik gespeist, die eine höhere Frequenz erzeugt (hier: etwa 100 bis 200 kHz).',
  ),
  kette: fw(
    'Bei der induktiven Energieübertragung wird elektrische Energie über ein magnetisches Wechselfeld von einer Spule auf eine zweite übertragen, ohne dass eine leitende Verbindung besteht. Zwischen Netz und Akku liegen mehrere Stufen der Wandlung.',
  ),
  prinzip: fw(
    'Viele technische Geräte nutzen einen von wenigen physikalischen Effekten, etwa Induktion, Resonanz von Kernspins oder Lichtabsorption in Halbleitern. Entscheidend ist, welche Größe sich in dem Gerät ändert.',
  ),
  fremd: fw(
    'Ein metallischer Gegenstand im Wechselfeld einer Senderspule wird von einem sich ändernden Fluss durchsetzt. Die Leistung, die in einem Leiter mit dem Widerstand R bei der Spannung U in Wärme umgesetzt wird, ist P = U²/R.',
  ),
  resonanz: fw(
    'Die Protonenspins präzedieren im Feld B mit der Larmorfrequenz f_L = (γ/2π)·B. Ein Hochfrequenzpuls kann nur dann Energie auf das Spinsystem übertragen, wenn eine bestimmte Bedingung für seine Frequenz erfüllt ist.',
  ),
  larmor: fw(
    'Kerne mit Spin richten sich im Magnetfeld B aus und präzedieren mit der Larmorfrequenz f = (γ/2π)·B. Für Protonen ist γ/2π = 42,58 MHz/T.',
  ),
  larmorSkala: fw(
    'Die Larmorfrequenz der Protonen ist proportional zur Flussdichte: f = 42,58 MHz/T · B. Eine Verdopplung von B verdoppelt f.',
  ),
  gradient: fw(
    'Ein Gradientenfeld lässt die Flussdichte linear mit dem Ort steigen: B(x) = B₀ + G·x. Weil f = (γ/2π)·B gilt, ändert sich die Larmorfrequenz dann ebenfalls linear mit dem Ort x.',
  ),
  gradientWarum: fw(
    'Bei der Magnetresonanztomografie (MRT) wird das Signal von Protonen mit Hochfrequenzspulen aufgenommen. Zu jedem Signal soll ein Ort im Körper gehören.',
  ),
  bandluecke: fw(
    'Ein Halbleiter absorbiert ein Photon nur dann, wenn dessen Energie mindestens so groß wie die Bandlücke E_g ist. Photonenenergie und Wellenlänge hängen über E = h·c/λ zusammen, mit h·c = 1240 eV·nm.',
  ),
  quanten: fw(
    'Der Strom ist die Ladung je Zeit. Trifft die Lichtleistung P mit Photonen der Energie E auf die Zelle, so kommen P/E Photonen je Sekunde an. Die Quantenausbeute η gibt an, welcher Anteil der Photonen ein Elektron liefert.',
  ),
  mpp: fw(
    'Die elektrische Leistung der Zelle ist P = U·I. Auf der I-U-Kennlinie liefert jeder Punkt ein Wertepaar; die Leistung ist das Produkt der beiden Koordinaten.',
  ),
  thermal: fw(
    'Ein absorbiertes Photon hebt ein Elektron über die Bandlücke. Ist die Photonenenergie größer als die Bandlücke, wird die überschüssige Energie in der Zelle anders umgesetzt. Die Energie eines Photons ergibt sich aus E = h·c/λ.',
  ),
  tandem: fw(
    'Ein Photon wird von einem Halbleiter nur absorbiert, wenn seine Energie mindestens so groß wie die Bandlücke E_g ist. Es gilt E = h·c/λ mit h·c = 1240 eV·nm. Bei einer Tandemzelle liegen zwei Zellen mit verschiedener Bandlücke übereinander, das Licht trifft zuerst die obere.',
  ),
  solar: fw(
    'Der innere Photoeffekt erzeugt in einem Halbleiter Elektron-Loch-Paare. Ob ein Photon absorbiert wird, entscheiden Photonenenergie und Bandlücke des Halbleiters.',
  ),
} as const

const technik: Topic['generate'] = mixedVariants(
  val({
    key: 'te-val-qi',
    q: 'Die Senderspule eines Induktionsladers erzeugt in der Empfängerspule (N = 20 Windungen, A = 1,2·10⁻³ m²) ein senkrecht durchsetzendes Feld mit der Amplitude B₀ = 0,50 mT und der Frequenz f = 110 kHz. Berechne die Amplitude der induzierten Spannung. Gib das Ergebnis in V an.',
    value: 8.29,
    unit: 'V',
    eps: 0.08,
    explanation:
      'Aus Φ(t) = A·B₀·sin(2π·f·t) folgt U = −N·dΦ/dt mit der Amplitude U₀ = N·A·B₀·2π·f = 20 · 1,2·10⁻³ m² · 0,50·10⁻³ T · 2π · 1,10·10⁵ Hz ≈ 8,29 V. Das reicht, um nach Gleichrichtung und Spannungsregelung einen Akku mit 5 V zu laden.',
    fachwissen: FW_TE.qi,
  }),
  val({
    key: 'te-val-larmor',
    q: 'Ein MRT-Gerät hat die Flussdichte 1,5 T. Berechne die Larmorfrequenz der Wasserstoffkerne (Protonen). Gib das Ergebnis in MHz an.',
    value: 63.9,
    unit: 'MHz',
    eps: 0.6,
    explanation:
      'Es ist f = 42,58 MHz/T · 1,5 T ≈ 63,9 MHz. Das liegt im Radiofrequenzbereich, knapp unterhalb des UKW-Rundfunks (87,5 bis 108 MHz). Die Sende- und Empfangsspule des Geräts muss daher auf diese Frequenz abgestimmt sein.',
    fachwissen: FW_TE.larmor,
  }),
  nl({
    key: 'te-nl-larmor',
    q: 'Ordne drei MRT-Geräten die Larmorfrequenz der Protonen zu: Gerät A mit 0,5 T, Gerät B mit 3,0 T und Gerät C mit 7,0 T.',
    min: 0,
    max: 300,
    step: 50,
    labelEvery: 1,
    snap: 0.1,
    tolerance: 8,
    items: [
      { id: 'a', label: '0,5 T', value: 21.3 },
      { id: 'b', label: '3,0 T', value: 127.7 },
      { id: 'c', label: '7,0 T', value: 298.1 },
    ],
    solution: '0,5 T: 21,3 MHz; 3,0 T: 127,7 MHz; 7,0 T: 298,1 MHz',
    explanation:
      'Mit f = 42,58 MHz/T · B ergibt sich für 0,5 T der Wert 21,3 MHz, für 3,0 T der Wert 127,7 MHz und für 7,0 T der Wert 298,1 MHz. Die Frequenz ist proportional zur Flussdichte, deshalb sind die Abstände auf der Skala im Verhältnis der Flussdichten.',
    fachwissen: FW_TE.larmorSkala,
    instruction: 'Ziehe jedes Gerät auf die Larmorfrequenz (in MHz):',
  }),
  val({
    key: 'te-val-gradient',
    q: 'Über das Feld eines MRT-Geräts wird ein Gradient von 10 mT/m gelegt. Wie weit unterscheiden sich die Larmorfrequenzen der Protonen zweier Orte, die 2,0 cm auseinanderliegen? Verwende γ/2π = 42,58 MHz/T. Gib das Ergebnis in kHz an.',
    value: 8.52,
    unit: 'kHz',
    eps: 0.09,
    explanation:
      'Die Flussdichte unterscheidet sich um ΔB = G·Δx = 10 mT/m · 0,020 m = 0,20 mT. Damit ist Δf = 42,58 MHz/T · 0,20·10⁻³ T ≈ 8,52 kHz. Mit dieser Frequenzdifferenz kann das Gerät die beiden Orte trennen. Je stärker der Gradient, desto feiner lässt sich der Ort auflösen.',
    fachwissen: FW_TE.gradient,
  }),
  val({
    key: 'te-val-tandem',
    q: 'Eine Tandemzelle besteht aus einer oberen Zelle mit der Bandlücke 1,70 eV und einer unteren Zelle aus Silicium mit 1,12 eV (beide Werte gelten in dieser Aufgabe). Das Licht trifft zuerst die obere Zelle. Wie breit ist der Wellenlängenbereich, in dem nur die untere Zelle Photonen absorbiert? Verwende h·c = 1240 eV·nm. Gib das Ergebnis in nm an.',
    value: 377.7,
    unit: 'nm',
    eps: 4,
    explanation:
      'Die obere Zelle absorbiert bis λ₁ = 1240 eV·nm / 1,70 eV ≈ 729,4 nm. Die untere Zelle absorbiert bis λ₂ = 1240 eV·nm / 1,12 eV ≈ 1 107,1 nm. Nur zwischen beiden Grenzen kommen Photonen durch die obere Zelle und werden unten absorbiert: 1 107,1 nm − 729,4 nm ≈ 377,7 nm. Die Breite wäre bei gleichen Bandlücken null; die Kombination nutzt das Spektrum besser.',
    fachwissen: FW_TE.tandem,
  }),
  val({
    key: 'te-val-quanten',
    q: 'Auf eine Solarzelle fällt Licht der Wellenlänge 600 nm mit der Leistung 0,50 W. Die Quantenausbeute beträgt 90 %. Berechne den Kurzschlussstrom. Verwende h·c = 1240 eV·nm und e = 1,602·10⁻¹⁹ C. Gib das Ergebnis in mA an.',
    value: 217.7,
    unit: 'mA',
    eps: 2.5,
    explanation:
      'Ein Photon hat die Energie 1240 eV·nm / 600 nm ≈ 2,067 eV ≈ 3,311·10⁻¹⁹ J. Je Sekunde kommen 0,50 W / 3,311·10⁻¹⁹ J ≈ 1,51·10¹⁸ Photonen an. Davon liefern 90 % ein Elektron, die Ladung je Sekunde ist 1,359·10¹⁸ · 1,602·10⁻¹⁹ C ≈ 0,218 C, der Strom also 217,7 mA.',
    fachwissen: FW_TE.quanten,
  }),
  click({
    key: 'te-click-mpp',
    q: 'Die Punkte zeigen die I-U-Kennlinie einer Solarzelle. Ein Kästchen in x-Richtung entspricht 0,05 V, in y-Richtung 0,2 A. Markiere den Punkt, in dem die Zelle die größte elektrische Leistung abgibt.',
    targets: [[10, 12]],
    xMax: 14,
    yMax: 16,
    cell: 28,
    markers: [
      { x: 0, y: 15 },
      { x: 1, y: 15 },
      { x: 2, y: 15 },
      { x: 3, y: 15 },
      { x: 4, y: 15 },
      { x: 5, y: 14 },
      { x: 6, y: 14 },
      { x: 7, y: 14 },
      { x: 8, y: 13 },
      { x: 9, y: 13 },
      { x: 10, y: 12 },
      { x: 11, y: 10 },
      { x: 12, y: 7 },
      { x: 13, y: 3 },
    ],
    solution: 'Der Punkt bei 0,50 V und 2,4 A, im Gitter (10|12)',
    explanation:
      'Die Leistung ist das Produkt der Koordinaten (in Kästchen) mal 0,01 W. Bei (9|13) sind es 117 · 0,01 W = 1,17 W, bei (10|12) sind es 120 · 0,01 W = 1,20 W und bei (11|10) sind es 1,10 W. Der Punkt (10|12) bei 0,50 V und 2,4 A liefert das Maximum. Am Kurzschlusspunkt und am Leerlaufpunkt ist die Leistung null.',
    fachwissen: FW_TE.mpp,
  }),
  mc({
    key: 'te-mc-frequenz',
    q: 'Induktionslader arbeiten mit Frequenzen von etwa 100 bis 200 kHz statt mit der Netzfrequenz 50 Hz. Welche Folge hat die höhere Frequenz bei gleichen Spulen und gleicher Feldamplitude?',
    correct: 'Das Feld ändert sich schneller, deshalb wird eine größere Spannung induziert.',
    wrong: [
      'Die Feldamplitude B₀ der Senderspule wächst bei höherer Frequenz von selbst.',
      'Die Windungszahl der Empfängerspule steigt mit der Frequenz an.',
      'Die Spannung bleibt gleich, weil nur die Amplitude B₀ zählt.',
    ],
    explanation:
      'Die Spannungsamplitude ist U₀ = N·A·B₀·2π·f, bei gleichem N, A und B₀ also proportional zu f. Zwischen 50 Hz und 100 kHz liegt der Faktor 2 000. Eine hohe Frequenz hat aber auch einen Nachteil: Die Verluste durch Wirbelströme in Metallteilen steigen mit der Frequenz.',
    fachwissen: FW_TE.qiFrequenz,
  }),
  pairs({
    key: 'te-pairs-prinzip',
    q: 'Ordne jedem technischen Gerät das Prinzip zu, auf dem es beruht.',
    pairs: [
      ['Induktionslader für das Handy', 'Gegeninduktion zwischen zwei Spulen'],
      ['Magnetresonanztomograf', 'Resonanz der Protonenspins'],
      ['Solarzelle', 'Trennung von Elektron-Loch-Paaren am pn-Übergang'],
      ['Bildsensor einer Digitalkamera', 'Je Pixel gesammelte Ladung, die mit der Belichtung wächst'],
    ],
    extra: 'Selbstinduktion beim Abschalten einer Spule',
    explanation:
      'Der Lader überträgt Energie mit einem Wechselfeld von einer Spule auf eine zweite. Die MRT nutzt die Resonanz der Protonen bei der Larmorfrequenz. In der Solarzelle trennt das Feld des pn-Übergangs die durch Licht erzeugten Elektron-Loch-Paare, es entsteht eine Spannung. Im Bildsensor sammelt jedes Pixel die durch Licht erzeugten Ladungen, die Ladung wird ausgelesen.',
    fachwissen: FW_TE.prinzip,
  }),
  multi({
    key: 'te-multi-fremdkoerper',
    q: 'Eine Münze liegt zwischen Handy und Ladefläche eines Induktionsladers. Welche Aussagen stimmen?',
    correct: [
      'Im Wechselfeld werden in der Münze Spannungen induziert, es fließen Ströme, und die Münze erwärmt sich.',
      'Die Münze nimmt Energie aus dem Feld auf, die dem Handy-Akku nicht zugutekommt.',
      'Ein Ladegerät kann die Münze an der zusätzlichen Leistungsaufnahme erkennen und die Leistung verringern.',
    ],
    wrong: [
      'Ein zeitlich konstantes Magnetfeld würde die Münze genauso stark erwärmen wie das Wechselfeld.',
      'Die Münze bleibt kalt, weil sie mit keiner Stromquelle verbunden ist.',
    ],
    explanation:
      'Das Wechselfeld ändert den Fluss durch die Münze und induziert dort Spannungen, die in dem geschlossenen Metallstück Ströme treiben. Deren Wärme entzieht dem Feld Energie, und das Laden wird schlechter. Weil das Ladegerät diese zusätzliche Verlustleistung messen kann, lässt sich ein Fremdkörper erkennen. Ein konstantes Feld erzeugt keine Flussänderung und damit keine Ströme; eine Quelle im Stromkreis ist nicht nötig, die Energie kommt über das Feld.',
    fachwissen: FW_TE.fremd,
  }),
  sort({
    key: 'te-sort-kette',
    q: 'Bringe die Energieübertragung beim Induktionsladen eines Handys in die richtige Reihenfolge.',
    labels: [
      'Eine Elektronik speist die Senderspule mit Wechselstrom von etwa 100 kHz.',
      'Die Senderspule erzeugt ein magnetisches Wechselfeld.',
      'Das Wechselfeld durchsetzt die Empfängerspule im Handy.',
      'In der Empfängerspule wird eine Wechselspannung induziert.',
      'Eine Gleichrichterschaltung wandelt sie in Gleichspannung für den Akku um.',
    ],
    explanation:
      'Die Energie fließt vom Netz über die Senderspule und das Magnetfeld zur Empfängerspule und von dort über den Gleichrichter in den Akku. Dabei geht zwischen den Spulen Energie als Wärme verloren, denn nur ein Teil des Flusses durchsetzt die Empfängerspule.',
    fachwissen: FW_TE.kette,
  }),
  pairs({
    key: 'te-pairs-qi-aenderungen',
    q: 'Wie ändert sich die Amplitude der induzierten Spannung beim Induktionslader, wenn man jeweils nur eine Größe verändert? Ordne zu.',
    pairs: [
      ['Frequenz verdoppeln', 'Die Spannung verdoppelt sich.'],
      ['Windungszahl der Empfängerspule halbieren', 'Die Spannung halbiert sich.'],
      ['Fläche der Empfängerspule vervierfachen', 'Die Spannung wird viermal so groß.'],
      ['Handy weit von der Ladefläche abheben', 'Die Spannung sinkt, weil weniger Fluss durch die Spule geht.'],
    ],
    extra: 'Die Spannung bleibt gleich, nur ihre Phase ändert sich.',
    explanation:
      'Mit U₀ = N·A·B₀·2π·f ist U₀ proportional zu N, zu A und zu f. Beim Abheben des Handys sinkt das Feld B₀ am Ort der Empfängerspule, weil das Feld mit dem Abstand abnimmt. Auch dann sinkt U₀. Bei weit entferntem Handy bleibt kaum Spannung übrig.',
    fachwissen: FW_TE.qiAenderungen,
  }),
  mc({
    key: 'te-mc-gradient',
    q: 'Warum überlagert man bei der MRT dem Hauptfeld zusätzlich ein Gradientenfeld?',
    correct: 'Die Resonanzfrequenz hängt dann vom Ort ab, so kann man Signale Orten zuordnen.',
    wrong: [
      'Es verstärkt das Hauptfeld im ganzen Körper gleichmäßig und macht das Signal stärker.',
      'Es dreht die Spins aller Protonen in dieselbe Richtung, bevor man misst.',
      'Es ersetzt die Hochfrequenzspule, mit der man die Signale aufnimmt.',
    ],
    explanation:
      'Bei einem homogenen Feld hätten alle Protonen dieselbe Larmorfrequenz, und man könnte den Ort des Signals nicht bestimmen. Ein Gradient macht f = (γ/2π)·B(x) ortsabhängig; aus der Frequenz des Signals folgt dann der Ort. Das Gradientenfeld ändert die Feldstärke nicht im ganzen Körper gleich, sondern linear mit dem Ort.',
    fachwissen: FW_TE.gradientWarum,
  }),
  mc({
    key: 'te-mc-resonanz',
    q: 'Bei der MRT wird ein Hochfrequenzpuls auf die Protonen im Körper gegeben. Wann nehmen die Protonenspins Energie aus dem Puls auf?',
    correct: 'Wenn die Pulsfrequenz mit der Larmorfrequenz der Protonen am Ort übereinstimmt.',
    wrong: [
      'Immer, denn jede Radiofrequenz regt Protonen im Magnetfeld an, nur schwächer oder stärker.',
      'Wenn die Pulsfrequenz möglichst hoch ist, denn dann ist die Photonenenergie groß genug.',
      'Wenn der Puls stärker als das Hauptfeld ist, denn dann klappen die Spins um.',
    ],
    explanation:
      'Es handelt sich um eine Resonanz: Nur bei der Frequenz f = (γ/2π)·B, die zur Flussdichte am Ort der Protonen passt, wird Energie aufgenommen. Weicht die Frequenz stark ab, bleiben die Spins nahezu unbeeinflusst. Der Hochfrequenzpuls ist außerdem um viele Größenordnungen schwächer als das Hauptfeld von 1,5 T oder mehr.',
    fachwissen: FW_TE.resonanz,
  }),
  mc({
    key: 'te-mc-thermalisierung',
    q: 'Ein blaues Photon mit 3,0 eV wird in Silicium (E_g = 1,12 eV) absorbiert und erzeugt ein Elektron-Loch-Paar. Was geschieht in dieser Aufgabe mit der überschüssigen Energie von 1,88 eV?',
    correct: 'Sie geht als Wärme an das Kristallgitter, weil die Ladungsträger zur Bandkante abkühlen.',
    wrong: [
      'Sie erhöht die Zellspannung über die Bandlücke hinaus um den ganzen Überschuss.',
      'Sie wird als zweites, rotes Photon sofort wieder aus der Zelle abgestrahlt.',
      'Sie erzeugt zusätzlich ein weiteres Paar, weil 1,88 eV größer als 1,12 eV sind.',
    ],
    explanation:
      'Die Ladungsträger geben ihre überschüssige Energie sehr schnell, innerhalb von Pikosekunden oder weniger, an das Gitter ab und erwärmen die Zelle. Von 3,0 eV bleiben für die Nutzung nur etwa 1,12 eV, also etwa 37 %. Die Zellspannung ist durch die Bandlücke begrenzt. Dieser Thermalisierungsverlust ist einer der größten Verluste in Solarzellen. Weitere Paare entstehen bei Silicium erst bei deutlich höheren Photonenenergien und kaum in nennenswertem Maß.',
    fachwissen: FW_TE.thermal,
  }),
  multi({
    key: 'te-multi-solar',
    q: 'Welche Aussagen zur Solarzelle aus Silicium (Bandlücke 1,12 eV) stimmen?',
    correct: [
      'Photonen mit weniger Energie als die Bandlücke erzeugen keine Ladungsträgerpaare.',
      'Der Kurzschlussstrom ist proportional zur Zahl der absorbierten Photonen je Sekunde.',
      'Die Grenzwellenlänge liegt im nahen Infrarot.',
    ],
    wrong: [
      'Rotes Licht liefert je Photon mehr Strom als blaues, weil es energiereicher ist.',
      'Ein Photon mit doppelter Energie erzeugt in der Zelle doppelt so viele Elektron-Loch-Paare.',
    ],
    explanation:
      'Unterhalb der Bandlücke fehlt dem Photon die Energie, das Licht geht hindurch. Im Normalfall liefert jedes absorbierte Photon höchstens ein Paar; der Strom folgt aus der Photonenzahl, nicht aus der Photonenenergie. Blaues Licht ist energiereicher als rotes, nicht umgekehrt. Mit λ_g ≈ 1 100 nm liegt die Grenze im nahen Infrarot.',
    fachwissen: FW_TE.solar,
  }),
)

// ─── Export ──────────────────────────────────────────────────────────────────

/** Szenario-Gruppen (Regel 0c): Aufgaben mit demselben Datensatz teilen eine Content-Identität. */
const SCENARIO_GROUPS: Record<string, string> = {
  // anfang
  [`${K}an-click-parabel`]: 'j12lbw-szenario-r25',
  [`${K}an-draw-iteration`]: 'j12lbw-szenario-r25',
  [`${K}an-pairs-r-verhalten`]: 'j12lbw-szenario-zyklen',
  [`${K}an-bar-zyklen`]: 'j12lbw-szenario-zyklen',
  [`${K}an-pairs-systeme`]: 'j12lbw-szenario-systeme',
  [`${K}an-sort-horizont`]: 'j12lbw-szenario-systeme',
  // druck
  [`${K}dr-val-ekin`]: 'j12lbw-szenario-ekin',
  [`${K}dr-thermo-ekin`]: 'j12lbw-szenario-ekin',
  // technik
  [`${K}te-val-qi`]: 'j12lbw-szenario-qi',
  [`${K}te-pairs-qi-aenderungen`]: 'j12lbw-szenario-qi',
  [`${K}te-val-larmor`]: 'j12lbw-szenario-larmor',
  [`${K}te-nl-larmor`]: 'j12lbw-szenario-larmor',
}

const withScenarioGroups =
  (gen: Topic['generate']): Topic['generate'] =>
  (rng) => {
    const task = gen(rng)
    const group = task.dedupeKey ? SCENARIO_GROUPS[task.dedupeKey] : undefined
    return group ? { ...task, contentIds: [...(task.contentIds ?? []), group] } : task
  }

export const PHYSIK_J12LK_LBW_NEU_GENERATORS: Record<string, Topic['generate']> = {
  'ph-j12lk-lbw-anfang': withScenarioGroups(anfang),
  'ph-j12lk-lbw-druck': withScenarioGroups(druck),
  'ph-j12lk-lbw-technik': withScenarioGroups(technik),
}
