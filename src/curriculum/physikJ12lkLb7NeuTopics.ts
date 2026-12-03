/**
 * Physik Gymnasium Sachsen, JGS 12 Leistungskurs, Lernbereich 7: Thermodynamik.
 * Neu-Aufgabenbanken für bisher leere Themen (händisch formuliert; neu: true / released: false,
 * nur für Prüfer und Entwickler sichtbar).
 *
 * Diese Datei liefert Generatoren für alle IDs in PHYSIK_J12LK_LB7_NEU_TOPIC_IDS:
 *
 *   - ph-j12lk-lb7-gas          Ideales Gas (makroskopisch): p·V = n·R·T, allgemeine Gasgleichung, Stoffmenge, Dichte, Gemische
 *   - ph-j12lk-lb7-hs1          1. Hauptsatz: ΔU = Q + W, Vorzeichen, Volumenarbeit als Fläche, U = (3/2)·n·R·T
 *   - ph-j12lk-lb7-hs2          2. Hauptsatz (Einblick): Richtung, Irreversibilität, Entropie qualitativ, ΔS = Q/T
 *   - ph-j12lk-lb7-prozess      Zustandsänderungen: isobar, isochor, isotherm, adiabatisch im p-V-Diagramm
 *   - ph-j12lk-lb7-wirkungsgrad Kreisprozesse: Carnot, Stirling/Otto, Wärmepumpe/Kältemaschine, Arbeit als umschlossene Fläche
 *
 * Handgeschriebenes Geschwister (physik12lk.ts, laut Gliederung im selben Lernbereich):
 * ph-j12lk-lb7-thermo (Thermodynamik). Dort nur rein qualitative Einfachauswahlfragen (pV = nRT bei konstantem n und T,
 * Energieerhaltung, Richtung von Wärmefluss); hier stehen andere Szenarien, Zahlen und Fragestämme.
 *
 * Abgrenzung (nur gelesen, nichts geändert):
 * - Grundkurs-Gegenstück: keines. Im Grundkurs JGS 12 gibt es keinen Thermodynamik-Lernbereich; eine Wärmepumpen-Bilanz
 *   (1,0 kWh Strom, 4,0 kWh Wärme) steht in physikJ11gkLb1NeuTopics.ts (Energiebilanzen) und wird nicht wiederholt.
 * - Innerhalb der Oberstufe: physikJ12lkLbwNeuTopics.ts (ph-j12lk-lbw-druck „Druck aus Teilchenmodell“, handgeschrieben
 *   ph-j12lk-lbw-gas „Kinetische Gastheorie“) behandelt das Teilchenmodell; hier ausschließlich makroskopisch
 *   (Zustandsgrößen p, V, T, n, Wärme, Arbeit, Entropie), kein p = ⅓·n·m·⟨v²⟩, keine Teilchenzahlen.
 * - Sek I: physikK8Lb1NeuTopics.ts (Gasdruck, Boyle-Mariotte mit glatten Verhältnissen, Tauchen, Reifen),
 *   physikK8Lb2NeuTopics.ts (Wärme, spezifische Wärmekapazität, Umwandlungswärme, Wärmeleitung, Mischen),
 *   physikK8LbwNeuTopics.ts (Kältekreislauf, Leistungszahl aus Wärme und Arbeit: 3,0 kWh → 10,5 kWh, 9,0 kWh / 2,5 kWh,
 *   500 kJ / 200 kJ, 12 000 kWh bei ε = 4), physikK6Lb3NeuTopics.ts (Temperatur, Thermometer, Kelvin).
 *   Hier: Leistungszahl nur über Temperaturen (Carnot-Grenze, Freibad, Eishalle, Gewächshaus), keine Kühlschrank- und
 *   Haus-Wärmepumpen-Szenarien, keine Boyle-Mariotte-Reifenaufgaben, keine Schmelz- oder Verdampfungswärme von Wasser.
 *
 * Konventionen:
 * - R = 8,314 J/(mol·K) und Temperaturen in Kelvin (T/K = ϑ/°C + 273) stehen in jeder Aufgabe, die sie braucht;
 *   1 bar = 10⁵ Pa = 100 kPa, 1 L = 10⁻³ m³, 1 kPa·1 L = 1 J.
 * - Vorzeichenkonvention: ΔU = Q + W, W > 0 für am Gas verrichtete Arbeit (Kompression), Q > 0 für zugeführte Wärme.
 *   Eingaben immer als Betrag oder positive Größe, nie als negative Zahl.
 * - Ergebnisse werden mit passender Einheit erfragt (mol, kPa, bar, m³, J, kJ, J/K, %, W); keine Zehnerpotenz als Eingabe.
 *   Toleranz etwa 0,5 bis 1 % bei gerundeten Zwischenwerten.
 * - Niveau Leistungskurs: Natürlicher Logarithmus bei der isothermen Arbeit W = −n·R·T·ln(V₂/V₁), bei ΔS = n·R·ln(V₂/V₁)
 *   und beim Vergleichen von Flächen unter p-V-Kurven; die Poisson-Beziehung p·V^κ = konstant, C_V = (3/2)·R, C_p = (5/2)·R,
 *   der Otto-Wirkungsgrad η = 1 − 1/ε^(κ−1) und die Carnot-Leistungszahlen stehen als gegebene Beziehungen im Fachwissen
 *   (nichts wird hergeleitet). Grenzfälle: Entropie bei freier Expansion (ΔS = n·R·ln(V₂/V₁) für irreversiblen Vorgang),
 *   Otto-Formel, Potenzrechnung mit gebrochenem Exponenten (16^1,4).
 * - Diagramm-Widgets: Das Gitter beschriftet die Achsen nur mit x/y; die Frage nennt Größe und Einheit der Achsen
 *   (x: Volumen in L, y: Druck in 100 kPa). Klick- und Zeichenaufgaben liegen auf ganzzahligen Gitterpunkten.
 * - Fachwissen vor dem Prüfen nennt nie die Antwort (nur Formeln, Definitionen, Denkhilfen).
 * - Szenario-Gruppen (SCENARIO_GROUPS, Regel 0c): Aufgaben desselben Datensatzes teilen eine Content-Identität.
 *
 * Regeln (docs/PHYSIK-GYM-AUSBAU-PLAN.md, physik-agent-regeln, physik-content-auftrag-p6.md):
 * - Alles bleibt neu: true / released: false; freigegebene Generatoren werden nicht angefasst.
 *   HAND_WRITTEN gewinnt bei Überschneidung.
 * - Mindestens 12 unabhängige Identitäten je Thema (SCENARIO_GROUPS), eigener dedupeKey je Aufgabe
 *   (Präfix ph:j12lkn:lb7-), Einfachauswahl höchstens 35 %, Rechnen (inkl. Rechen-Widgets) höchstens 50 %,
 *   keine Richtig/Falsch-Aufgaben.
 * - Prüfen: npx vitest run physikNeuQuality -t "J12LK LB7:"
 */
import type { Rng } from '../lib/rng'
import {
  emptyCoordinateScene,
  type CoordinateScene,
  type GraphObject,
} from '../lib/coordinateScene'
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

export const PHYSIK_J12LK_LB7_NEU_TOPIC_IDS: readonly string[] = [
  'ph-j12lk-lb7-gas',
  'ph-j12lk-lb7-hs1',
  'ph-j12lk-lb7-hs2',
  'ph-j12lk-lb7-prozess',
  'ph-j12lk-lb7-wirkungsgrad',
]

// ─── Hilfsfunktionen (nur in dieser Datei) ───────────────────────────────────

const KEY = 'ph:j12lkn:lb7-'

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
      instruction: 'Tippe die richtige Antwort:',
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
      instruction:
        'Tippe links einen Eintrag, dann rechts die passende Angabe. Eine Angabe rechts bleibt übrig.',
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
      ...(o.unit ? { unit: o.unit } : {}),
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

type Pt = readonly [number, number]

interface ClickInput {
  key: string
  q: string
  /** Gesuchte Punkte (ein oder mehrere). */
  targets: ReadonlyArray<Pt>
  xMin?: number
  xMax: number
  yMin: number
  yMax: number
  cellSize?: number
  /** Vorgegebene Messpunkte bzw. Markierungen. */
  markers?: ReadonlyArray<{ x: number; y: number; label?: string }>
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
      xRange: [o.xMin ?? 0, o.xMax],
      yRange: [o.yMin, o.yMax],
      ...(o.cellSize ? { cellSize: o.cellSize } : {}),
      ...(o.markers ? { markers: o.markers.map((m) => ({ ...m })) } : {}),
      solution: o.solution,
      explanation: o.explanation,
      instruction: o.instruction ?? 'Tippe die gesuchten Punkte im Gitter an:',
    }),
    fachwissen: o.fachwissen,
    dedupeKey: `${KEY}${o.key}`,
  })

interface NlInput {
  key: string
  q: string
  min: number
  max: number
  step: number
  snap?: number
  tolerance?: number
  labelEvery?: number
  items: Array<{ id: string; label: string; value: number }>
  explanation: string
  fachwissen: Fachwissen
}

const numline =
  (o: NlInput): Gen =>
  () =>
    withFw(
      numberLineMultiTask({
        question: o.q,
        min: o.min,
        max: o.max,
        step: o.step,
        ...(o.snap !== undefined ? { snap: o.snap } : {}),
        ...(o.tolerance !== undefined ? { tolerance: o.tolerance } : {}),
        ...(o.labelEvery !== undefined ? { labelEvery: o.labelEvery } : {}),
        items: o.items,
        solution: o.items.map((i) => `${i.label}: ${de(i.value)}`).join('; '),
        explanation: o.explanation,
        dedupeKey: `${KEY}${o.key}`,
      }),
      o.fachwissen,
    )

const seg = (id: string, a: Pt, b: Pt): GraphObject => ({
  id,
  kind: 'segment',
  x1: a[0],
  y1: a[1],
  x2: b[0],
  y2: b[1],
})

interface DrawInput {
  key: string
  q: string
  xMin?: number
  xMax: number
  yMin?: number
  yMax: number
  cellSize?: number
  /** Zu zeichnende Strecken (Linienzug aus Gitterpunkten). */
  segments: ReadonlyArray<readonly [Pt, Pt]>
  /** Vorgegebene, feste Punkte (z. B. Ausgangszustand A). */
  fixed?: ReadonlyArray<{ x: number; y: number; label?: string }>
  solution: string
  explanation: string
  fachwissen: Fachwissen
  instruction: string
}

/** Strecken zeichnen; feste Punkte sind vorgegeben und gehören zur Lösungsszene. */
const draw =
  (o: DrawInput): Gen =>
  () => {
    const fixedObjs: GraphObject[] = (o.fixed ?? []).map((p, i) => ({
      id: `f${i + 1}`,
      kind: 'point' as const,
      x: p.x,
      y: p.y,
      fixed: true,
      ...(p.label ? { label: p.label } : {}),
    }))
    const solutionScene: CoordinateScene = {
      xRange: [o.xMin ?? 0, o.xMax],
      yRange: [o.yMin ?? 0, o.yMax],
      cellSize: o.cellSize ?? 30,
      snap: 'integer',
      objects: [...fixedObjs, ...o.segments.map(([a, b], i) => seg(`s${i + 1}`, a, b))],
    }
    const task = coordinateDrawTask({
      question: o.q,
      solutionScene,
      solution: o.solution,
      explanation: o.explanation,
      allowedTools: ['select', 'segment', 'delete'],
      instruction: o.instruction,
      xRange: solutionScene.xRange,
      yRange: solutionScene.yRange,
      snap: 'integer',
      tol: 0.3,
    })
    const props = task.interactive!.props as { blankScene: CoordinateScene }
    props.blankScene = emptyCoordinateScene({ ...props.blankScene, objects: fixedObjs })
    return { ...task, fachwissen: o.fachwissen, dedupeKey: `${KEY}${o.key}` }
  }

// ─── 1) ph-j12lk-lb7-gas: Ideales Gas (makroskopisch) ────────────────────────

const FW_GAS = {
  zustand: fw(
    'Die thermische Zustandsgleichung des idealen Gases lautet p·V = n·R·T mit der allgemeinen Gaskonstante R = 8,314 J/(mol·K). Dabei steht p in Pa, V in m³ und T als absolute Temperatur in K; es gilt 1 bar = 10⁵ Pa und 1 L = 10⁻³ m³.',
  ),
  vergleich: fw(
    'Für eine abgeschlossene Gasmenge (n konstant) gilt in zwei Zuständen 1 und 2 die allgemeine Gasgleichung p₁·V₁/T₁ = p₂·V₂/T₂, weil das Produkt n·R auf beiden Seiten gleich ist. Temperaturen setzt man immer in Kelvin ein, T/K = ϑ/°C + 273.',
  ),
  dichte: fw(
    'Die Dichte eines Gases ist ρ = m/V, die Stoffmenge ist n = m/M mit der molaren Masse M. Aus p·V = n·R·T lässt sich damit ρ durch p, T und M ausdrücken; R = 8,314 J/(mol·K).',
  ),
  partial: fw(
    'Der Partialdruck p_i einer Komponente i eines Gasgemischs ist der Druck, den diese Komponente allein im Volumen V bei der Temperatur T ausüben würde. Für ideale Gase gilt für jede Komponente p_i·V = n_i·R·T mit R = 8,314 J/(mol·K).',
  ),
  gemisch: fw(
    'Die Teilchen eines Gemischs aus idealen Gasen beeinflussen einander nicht. Jede Komponente i des Gemischs trägt mit einem Partialdruck p_i zum Gesamtdruck bei; für jede Komponente gilt p_i·V = n_i·R·T.',
  ),
  avogadro: fw(
    'Die Stoffmenge n eines Gases wird in mol gemessen, die Masse folgt aus m = n·M mit der molaren Masse M. Es gilt M(H₂) = 2,0 g/mol und M(CO₂) = 44 g/mol.',
  ),
  feucht: fw(
    'Die Dichte eines Gases oder Gasgemischs ist ρ = m/V, die Stoffmenge ist n = m/M. Die mittlere molare Masse eines Gemischs ist der mit den Stoffmengenanteilen gewichtete Mittelwert der molaren Massen seiner Komponenten.',
  ),
  alltag: fw(
    'Der Zustand einer festen Gasmenge wird durch p, V und T beschrieben, die über p·V = n·R·T zusammenhängen. Um eine Beobachtung zu deuten, stellt man fest, welche der drei Größen fest bleibt und welche sich ändert.',
  ),
  nullpunkt: fw(
    'Ein ideales Gas folgt der Gleichung p·V = n·R·T mit der absoluten Temperatur T. Die Celsius-Skala hat ihren Nullpunkt am Gefrierpunkt des Wassers, die absolute Temperatur dagegen beginnt beim Nullpunkt T = 0 K.',
  ),
  modell: fw(
    'Das ideale Gas ist ein Modell mit punktförmigen Teilchen, die nur beim Stoß aufeinander wirken. Wie gut ein reales Gas durch dieses Modell beschrieben wird, entscheidet der Vergleich von Rechnung und Messung.',
  ),
  aussagen: fw(
    'Die thermische Zustandsgleichung p·V = n·R·T verknüpft die Zustandsgrößen p, V, T und n eines idealen Gases. Solange Gasart und Gasmenge gleich bleiben, ändert sich in der Gleichung nur, was auf der Seite von p·V oder von T tatsächlich geändert wird.',
  ),
  folgen: fw(
    'Die Gleichung p·V = n·R·T gilt in jedem Zustand eines idealen Gases. Um die Folge einer Änderung zu finden, stellt man nach p um, p = n·R·T/V, und prüft, wie sich jede Größe im Bruch ändert.',
  ),
  konstant: fw(
    'Der Zustand eines Gases wird durch p, V, T und n beschrieben. Bei einer Zustandsänderung bleiben manche dieser Größen fest, andere ändern sich; die Stoffmenge n ändert sich nur, wenn Gas hinzukommt oder entweicht.',
  ),
  rangfolge: fw(
    'Die Dichte eines Gases ist ρ = m/V = n·M/V. Mit p·V = n·R·T folgt daraus ρ = p·M/(R·T) mit der molaren Masse M.',
  ),
} as const

const gas: Topic['generate'] = mixedVariants(
  val({
    key: 'gas-flasche-stoffmenge',
    q: 'Eine Sauerstoffflasche mit dem Volumen 10 L steht im Lager bei 293 K. Im Inneren herrscht der Druck 200 bar (1 bar = 10⁵ Pa). Sauerstoff soll als ideales Gas behandelt werden, R = 8,314 J/(mol·K). Wie viel Sauerstoff (Stoffmenge) enthält die Flasche? Gib das Ergebnis in mol an.',
    value: 82.1,
    unit: 'mol',
    eps: 0.8,
    explanation:
      'Es ist n = p·V/(R·T) = 2,0·10⁷ Pa · 1,0·10⁻² m³ / (8,314 J/(mol·K) · 293 K) = 2,0·10⁵ J / 2 436 J/mol ≈ 82,1 mol. Mit M = 32 g/mol entspricht das rund 2,6 kg Sauerstoff in einer 10-Liter-Flasche.',
    fachwissen: FW_GAS.zustand,
  }),
  val({
    key: 'gas-flasche-entnahme',
    q: 'Beim Schweißen wird einer Sauerstoffflasche (Volumen 10 L, Temperatur konstant 293 K) Gas entnommen, sodass der Druck von 200 bar auf 150 bar sinkt (1 bar = 10⁵ Pa). Rechne mit R = 8,314 J/(mol·K). Wie viel Stoffmenge Sauerstoff wurde entnommen? Gib das Ergebnis in mol an.',
    value: 20.5,
    unit: 'mol',
    eps: 0.3,
    explanation:
      'Bei festem Volumen und fester Temperatur ist der Druck proportional zur Stoffmenge. Die Druckabnahme von 50 bar entspricht Δn = Δp·V/(R·T) = 5,0·10⁶ Pa · 1,0·10⁻² m³ / (8,314 J/(mol·K) · 293 K) ≈ 20,5 mol. Das ist ein Viertel der ursprünglichen Menge von 82,1 mol, passend zu 50 bar von 200 bar.',
    fachwissen: FW_GAS.zustand,
  }),
  val({
    key: 'gas-zylinder-sonne',
    q: 'Ein verschlossener Stahlzylinder mit Stickstoff steht im Schatten bei 288 K; das Manometer zeigt dort den Druck 2,4 bar. Der Zylinder wird in die Sonne gerollt und erwärmt sich auf 318 K. Volumen und Gasmenge bleiben konstant. Wie groß ist der Druck dann? Gib das Ergebnis in bar an.',
    value: 2.65,
    unit: 'bar',
    eps: 0.03,
    explanation:
      'Bei konstantem V und n gilt p₁/T₁ = p₂/T₂. Daraus folgt p₂ = p₁·T₂/T₁ = 2,4 bar · 318 K / 288 K ≈ 2,65 bar. Der Druck steigt nur um etwa 10 %, weil die absolute Temperatur von 288 K auf 318 K nur um rund 10 % wächst; mit Celsius-Werten würde man den Anstieg stark überschätzen.',
    fachwissen: FW_GAS.vergleich,
  }),
  val({
    key: 'gas-wetterballon',
    q: 'Ein Wetterballon mit dehnbarer, unten offener Hülle ist am Boden mit 4,0 m³ Helium gefüllt (100 kPa, 288 K). In der Messhöhe herrschen außen 25 kPa und 233 K; das Gas im Ballon hat dort denselben Druck und dieselbe Temperatur wie die Umgebung. Die Gasmenge bleibt gleich. Welches Volumen hat der Ballon in der Messhöhe? Gib das Ergebnis in m³ an.',
    value: 12.94,
    unit: 'm³',
    eps: 0.15,
    explanation:
      'Aus p₁·V₁/T₁ = p₂·V₂/T₂ folgt V₂ = V₁·(p₁/p₂)·(T₂/T₁) = 4,0 m³ · (100/25) · (233/288) ≈ 4,0 m³ · 4 · 0,809 ≈ 12,9 m³. Der kleine Außendruck lässt das Volumen auf mehr als das Dreifache wachsen, die Abkühlung wirkt dem nur teilweise entgegen.',
    fachwissen: FW_GAS.vergleich,
  }),
  val({
    key: 'gas-dichte-co2',
    q: 'In einem Gärkeller sammelt sich Kohlenstoffdioxid am Boden. Die Luft hat dort 288 K und den Druck 101,3 kPa. Berechne die Dichte von CO₂ unter diesen Bedingungen (ideales Gas, molare Masse 44 g/mol = 0,044 kg/mol, R = 8,314 J/(mol·K)). Gib das Ergebnis in kg/m³ an.',
    value: 1.86,
    unit: 'kg/m³',
    eps: 0.02,
    explanation:
      'Es ist ρ = p·M/(R·T) = 101 300 Pa · 0,044 kg/mol / (8,314 J/(mol·K) · 288 K) = 4 457 / 2 394 kg/m³ ≈ 1,86 kg/m³. Luft (M ≈ 29 g/mol) hat bei denselben Bedingungen nur etwa 1,23 kg/m³; deshalb sinkt CO₂ nach unten.',
    fachwissen: FW_GAS.dichte,
  }),
  val({
    key: 'gas-filmdose',
    q: 'In eine verschlossene Filmdose mit dem Innenvolumen 35 mL (1 mL = 10⁻⁶ m³) wird eine Brausetablette gegeben, die 4,0 mmol (1 mmol = 10⁻³ mol) Kohlenstoffdioxid freisetzt. Das Gas hat 295 K und füllt das gesamte Dosenvolumen; das Volumen der Flüssigkeit sei vernachlässigt. Um wie viel steigt der Druck in der Dose durch das freigesetzte CO₂ (ideales Gas, R = 8,314 J/(mol·K))? Gib das Ergebnis in kPa an.',
    value: 280,
    unit: 'kPa',
    eps: 3,
    explanation:
      'Der zusätzliche Druck ist Δp = n·R·T/V = 4,0·10⁻³ mol · 8,314 J/(mol·K) · 295 K / 3,5·10⁻⁵ m³ ≈ 9,81 J / 3,5·10⁻⁵ m³ ≈ 2,80·10⁵ Pa = 280 kPa. Das ist fast der dreifache Atmosphärendruck; deshalb fliegt der Deckel einer Filmdose mit einem Knall ab.',
    fachwissen: FW_GAS.zustand,
  }),
  val({
    key: 'gas-gemisch-partialdruck',
    q: 'Ein Behälter mit dem Volumen 50 L enthält bei 300 K ein Gemisch aus 1,5 mol Argon und 0,5 mol Helium (ideale Gase, R = 8,314 J/(mol·K)). Wie groß ist der Partialdruck des Argons? Gib das Ergebnis in kPa an.',
    value: 74.8,
    unit: 'kPa',
    eps: 0.8,
    explanation:
      'Der Partialdruck des Argons ist p_Ar = n_Ar·R·T/V = 1,5 mol · 8,314 J/(mol·K) · 300 K / 5,0·10⁻² m³ ≈ 74 826 Pa ≈ 74,8 kPa. Für Helium ergeben sich 24,9 kPa, zusammen 99,8 kPa. Der Argonanteil am Druck, 75 %, stimmt mit seinem Stoffmengenanteil 1,5 : 2,0 überein.',
    fachwissen: FW_GAS.partial,
  }),
  cause({
    key: 'gas-alltag-beobachtung',
    q: 'Ordne jeder Alltagsbeobachtung die Erklärung mit der Gasgleichung p·V = n·R·T zu.',
    pairs: [
      [
        'Eine verschlossene Chipstüte bläht sich auf der Fahrt über einen Alpenpass auf.',
        'Der Außendruck sinkt, die eingeschlossene Gasmenge nimmt bei gleicher Temperatur ein größeres Volumen ein.',
      ],
      [
        'Ein aufgeblasener Luftballon wird im Gefrierfach schlaff.',
        'Bei fast gleichem Druck sinkt T, daher nimmt das Volumen der Luft im Ballon ab.',
      ],
      [
        'Eine verschlossene, leere Konservendose platzt auf dem Lagerfeuer.',
        'Das Volumen ist fest, daher steigt der Druck der Luft mit T, bis die Dose nachgibt.',
      ],
      [
        'Ein heiß verschlossenes Einmachglas lässt sich nach dem Abkühlen nur schwer öffnen.',
        'Bei festem Volumen sinkt der Druck im Glas mit T, der Außendruck presst den Deckel an.',
      ],
    ],
    extra: 'Beim Abkühlen werden die Gasteilchen kleiner, daher entsteht im Glas ein Unterdruck.',
    leftTitle: 'Beobachtung',
    rightTitle: 'Erklärung',
    explanation:
      'Chipstüte: n und T sind fest, der Außendruck sinkt, also wächst V (p·V = konstant). Ballon im Gefrierfach: p bleibt etwa gleich, V ist proportional zu T. Konservendose: V und n sind fest, p ist proportional zu T. Einmachglas: ebenfalls V und n fest, p sinkt mit T. Die Teilchen selbst ändern ihre Größe nicht; im Modell des idealen Gases spielt sie keine Rolle.',
    fachwissen: FW_GAS.alltag,
  }),
  mc({
    key: 'gas-wasserstoff-co2',
    q: 'Zwei gleich große, starre Behälter sind mit Wasserstoff (H₂) bzw. Kohlenstoffdioxid (CO₂) gefüllt. Beide Gase haben denselben Druck und dieselbe Temperatur und verhalten sich wie ideale Gase. Welche Aussage trifft zu?',
    correct: 'Beide Behälter enthalten dieselbe Stoffmenge; die Masse des CO₂ ist 22-mal so groß wie die des Wasserstoffs.',
    wrong: [
      'Der CO₂-Behälter enthält mehr Stoffmenge, weil die CO₂-Moleküle größer sind und mehr Stöße erzeugen.',
      'Der H₂-Behälter enthält weniger Stoffmenge, weil die schnelleren H₂-Moleküle sonst einen höheren Druck erzeugen.',
      'Beide Behälter enthalten dieselbe Masse, weil Druck, Volumen und Temperatur übereinstimmen.',
    ],
    explanation:
      'Aus p·V = n·R·T folgt n = p·V/(R·T): Bei gleichem p, V und T ist die Stoffmenge gleich, unabhängig von der Gasart. Die Masse ist m = n·M, also verhalten sich die Massen wie die molaren Massen 44 g/mol : 2,0 g/mol = 22 : 1. Die Größe der Moleküle geht in das Modell des idealen Gases nicht ein.',
    fachwissen: FW_GAS.avogadro,
  }),
  mc({
    key: 'gas-dalton-luft',
    q: 'Ein Behälter enthält ein Gemisch aus idealen Gasen, Stickstoff und Sauerstoff, bei der Temperatur T. Der Sauerstoff macht 20 % der Stoffmenge des Gemischs aus. Welche Aussage über den Druck im Behälter trifft zu?',
    correct: 'Der Sauerstoff erzeugt 20 % des Gesamtdrucks; das ist der Druck, den er allein im Behälter ausüben würde.',
    wrong: [
      'Der Gesamtdruck ist der Mittelwert der Drücke, die jedes der beiden Gase allein im Behälter hätte.',
      'Der Sauerstoff erzeugt den größeren Druck, weil seine Moleküle schwerer sind, unabhängig vom Anteil am Gemisch.',
      'Der Sauerstoff trägt kaum zum Druck bei, weil er im Gemisch vom Stickstoff am Stoßen gehindert wird.',
    ],
    explanation:
      'Jede Komponente verhält sich so, als wäre sie allein im Volumen V: p_i = n_i·R·T/V. Die Partialdrücke addieren sich zum Gesamtdruck, der Anteil des Sauerstoffs am Druck entspricht seinem Stoffmengenanteil 20 %. Die Teilchenmasse spielt dabei keine Rolle; ein Mittelwert der Einzeldrücke wäre mit 0,5·p nur halb so groß wie der Gesamtdruck p.',
    fachwissen: FW_GAS.gemisch,
  }),
  mc({
    key: 'gas-feuchte-luft',
    q: 'Bei gleichem Druck und gleicher Temperatur hat feuchte Luft eine kleinere Dichte als trockene Luft. Trockene Luft hat die mittlere molare Masse 29 g/mol, Wasserdampf 18 g/mol. Wie erklärt man den Unterschied mit der Gasgleichung?',
    correct: 'Bei gleichem p, V und T ist die Stoffmenge gleich; der leichtere Wasserdampf senkt die mittlere molare Masse und damit die Dichte.',
    wrong: [
      'Wasserdampf dehnt sich stärker aus als Luft, deshalb ist bei gleicher Gasmenge das Volumen größer und die Dichte kleiner.',
      'Die feuchte Luft hat bei gleichem Druck und Volumen eine größere Stoffmenge, weil Wasserdampf mehr Teilchen liefert.',
      'Wasserdampf übt keinen Druck aus, daher ist bei gleichem Gesamtdruck weniger Gas im Volumen enthalten.',
    ],
    explanation:
      'Aus p·V = n·R·T folgt n = p·V/(R·T): Bei gleichem p, V und T ist die Stoffmenge von feuchter und trockener Luft gleich. Ersetzt man einen Teil der Moleküle mit M ≈ 29 g/mol durch Wasserdampf mit 18 g/mol, sinkt die mittlere molare Masse, und wegen ρ = n·M/V auch die Dichte. Die Annahme einer größeren Stoffmenge widerspricht der Gasgleichung.',
    fachwissen: FW_GAS.feucht,
  }),
  mc({
    key: 'gas-nullpunkt',
    q: 'Bei einer festen Gasmenge mit konstantem Volumen misst man den Druck bei verschiedenen Celsius-Temperaturen und trägt p über ϑ auf. Man erhält eine Gerade und verlängert sie bis p = 0. Wo schneidet sie die ϑ-Achse (Extrapolation für ideales Verhalten)?',
    correct: 'Bei etwa −273 °C, dem Nullpunkt der Kelvin-Skala; reale Gase werden vorher flüssig.',
    wrong: [
      'Bei 0 °C, weil bei der Temperatur von schmelzendem Eis der Gasdruck verschwindet.',
      'Bei etwa −100 °C, weil dort jedes Gas kondensiert und keinen Druck mehr erzeugt.',
      'Bei einer anderen Temperatur je nach Gasart, entsprechend der Siedetemperatur des Gases.',
    ],
    explanation:
      'Nach p = n·R·T/V ist p bei festem V und n proportional zu T. Mit T = ϑ + 273 K verschwindet p bei T = 0, also bei ϑ = −273 °C; das gilt für alle idealen Gase. Reale Gase kondensieren schon vorher, die Gerade ist daher eine Extrapolation.',
    fachwissen: FW_GAS.nullpunkt,
  }),
  multi({
    key: 'gas-grenzen-modell',
    q: 'Unter welchen Bedingungen beschreibt das Modell des idealen Gases ein reales Gas besonders gut?',
    correct: [
      'Der Druck ist niedrig, die Teilchen sind im Mittel weit voneinander entfernt.',
      'Die Temperatur liegt weit über der Siedetemperatur des Gases.',
      'Das Eigenvolumen der Teilchen ist klein gegenüber dem Gefäßvolumen.',
    ],
    wrong: [
      'Der Druck beträgt mehrere hundert bar, weil die Teilchen dann häufiger stoßen.',
      'Die Temperatur liegt knapp über der Siedetemperatur, weil dort die Anziehung der Teilchen wirkt.',
    ],
    explanation:
      'Das Modell vernachlässigt das Eigenvolumen und die Anziehung der Teilchen. Beides ist gerechtfertigt bei niedrigem Druck und hoher Temperatur. Bei hohem Druck sind die Teilchen dicht gepackt, knapp über der Siedetemperatur wirkt die Anziehung deutlich; dort weichen reale Gase stark ab.',
    fachwissen: FW_GAS.modell,
  }),
  multi({
    key: 'gas-zustandsgleichung-aussagen',
    q: 'Eine abgeschlossene Gasmenge verhält sich wie ein ideales Gas. Welche Aussagen zur Gleichung p·V = n·R·T sind richtig?',
    correct: [
      'Bei konstanter Temperatur ist das Produkt p·V konstant.',
      'Bei konstantem Volumen ist der Druck proportional zur Temperatur in Kelvin.',
      'Bei konstantem Druck ist das Volumen proportional zur Temperatur in Kelvin.',
    ],
    wrong: [
      'Bei konstantem Volumen verdoppelt sich der Druck, wenn die Celsius-Temperatur von 20 °C auf 40 °C steigt.',
      'Bei konstantem Druck ist das Volumen proportional zur Celsius-Temperatur.',
    ],
    explanation:
      'Aus p·V = n·R·T folgt bei konstantem T: p·V = konstant, bei konstantem V: p ∝ T und bei konstantem p: V ∝ T, jeweils mit T in Kelvin. Die Celsius-Temperatur darf man nicht verwenden: Von 20 °C auf 40 °C steigt T nur von 293 K auf 313 K, der Druck also um etwa 7 %, und das Volumen ist nicht proportional zu ϑ.',
    fachwissen: FW_GAS.aussagen,
  }),
  cause({
    key: 'gas-aenderung-folge',
    q: 'Eine abgeschlossene Gasmenge wird verändert wie angegeben; alle nicht genannten Größen bleiben gleich. Ordne jeder Änderung die Folge für den Druck zu.',
    pairs: [
      ['Die Temperatur steigt von 300 K auf 450 K bei festem Volumen.', 'Der Druck wird 1,5-mal so groß.'],
      ['Das Volumen sinkt von 6,0 L auf 2,0 L bei konstanter Temperatur.', 'Der Druck wird dreimal so groß.'],
      ['Die Gasmenge steigt von 1,0 mol auf 2,5 mol bei festem V und T.', 'Der Druck wird 2,5-mal so groß.'],
      [
        'Die Temperatur steigt von 200 K auf 300 K und das Volumen von 4,0 L auf 6,0 L.',
        'Der Druck bleibt unverändert.',
      ],
    ],
    extra: 'Der Druck halbiert sich.',
    leftTitle: 'Änderung',
    rightTitle: 'Folge',
    explanation:
      'Aus p = n·R·T/V: 450/300 = 1,5 bei festem V; 6,0/2,0 = 3 bei festem T; 2,5/1,0 = 2,5 bei festem V und T. Im vierten Fall wächst T mit dem Faktor 1,5 und V ebenfalls mit 1,5, der Quotient T/V bleibt gleich. Eine Halbierung des Drucks gehört zu keiner der Änderungen.',
    fachwissen: FW_GAS.folgen,
  }),
  pairs({
    key: 'gas-konstante-groessen',
    q: 'Ordne jedem Vorgang an einem idealen Gas die beiden Größen zu, die dabei konstant bleiben.',
    pairs: [
      ['Gas im geschlossenen Stahlbehälter wird im Ölbad erwärmt.', 'V und n'],
      ['Gas unter einem reibungsfrei beweglichen, belasteten Kolben wird erwärmt; der Kolben steigt.', 'p und n'],
      ['Gas im Zylinder wird im Wasserbad sehr langsam zusammengedrückt.', 'T und n'],
      ['Einer Gasflasche wird bei gleichbleibender Temperatur Gas entnommen.', 'V und T'],
    ],
    extra: 'p und T',
    explanation:
      'Im Stahlbehälter bleibt das Volumen fest und die Gasmenge gleich (isochor). Unter dem belasteten Kolben stellt sich immer derselbe Druck ein (isobar). Im Wasserbad bleibt die Temperatur gleich (isotherm). Bei der Entnahme ändert sich die Stoffmenge, Volumen und Temperatur bleiben fest. Konstanter Druck und konstante Temperatur gehören zu keinem der Vorgänge.',
    fachwissen: FW_GAS.konstant,
  }),
  sort({
    key: 'gas-dichte-rangfolge',
    q: 'Luft (ideales Gas) befindet sich in vier Behältern mit den angegebenen Drücken und Temperaturen. Ordne die Zustände nach der Dichte der Luft, die größte Dichte zuerst.',
    labels: [
      'p = 200 kPa, T = 300 K',
      'p = 100 kPa, T = 300 K',
      'p = 100 kPa, T = 400 K',
      'p = 120 kPa, T = 600 K',
    ],
    explanation:
      'Für dieselbe Gasart ist ρ proportional zu p/T. Die Quotienten in kPa/K sind 0,667 (200/300), 0,333 (100/300), 0,25 (100/400) und 0,2 (120/600). Ein hoher Druck erhöht die Dichte, eine hohe Temperatur senkt sie; entscheidend ist der Quotient aus beiden.',
    fachwissen: FW_GAS.rangfolge,
  }),
)

// ─── 2) ph-j12lk-lb7-hs1: 1. Hauptsatz ───────────────────────────────────────

const FW_H1 = {
  isobar: fw(
    'Bei konstantem Druck p und der Volumenänderung ΔV = V₂ − V₁ beträgt die am Gas verrichtete Arbeit W = −p·ΔV; dabei gilt die Konvention ΔU = Q + W mit W > 0 für am Gas verrichtete Arbeit. Außerdem ist 1 kPa · 1 L = 1 J.',
  ),
  energie: fw(
    'Für ein einatomiges ideales Gas gilt U = (3/2)·n·R·T mit T in Kelvin und R = 8,314 J/(mol·K). Eine Änderung der Temperatur um ΔT ändert die innere Energie um ΔU = (3/2)·n·R·ΔT.',
  ),
  bilanzT: fw(
    'Für ein einatomiges ideales Gas gilt ΔU = (3/2)·n·R·ΔT mit R = 8,314 J/(mol·K). Außerdem lautet der 1. Hauptsatz ΔU = Q + W, wobei W > 0 für am Gas verrichtete Arbeit steht.',
  ),
  flaeche: fw(
    'Im p-V-Diagramm ist der Betrag der Volumenarbeit gleich der Fläche zwischen der Kurve und der V-Achse. Verläuft die Kurve als Gerade, ist diese Fläche ein Trapez mit der Höhe ΔV; es gilt 1 kPa · 1 L = 1 J.',
  ),
  isochor: fw(
    'Für ein einatomiges ideales Gas gilt ΔU = (3/2)·n·R·ΔT mit R = 8,314 J/(mol·K). Der 1. Hauptsatz lautet ΔU = Q + W mit W > 0 für am Gas verrichtete Arbeit; Volumenarbeit hängt von der Volumenänderung ab.',
  ),
  bilanz: fw(
    'Der 1. Hauptsatz lautet ΔU = Q + W. Dabei ist Q > 0 für zugeführte Wärme und W > 0 für am Gas verrichtete Arbeit; abgegebene Wärme und vom Gas verrichtete Arbeit sind negativ.',
  ),
  vorzeichen: fw(
    'Der 1. Hauptsatz lautet ΔU = Q + W mit W > 0 für am Gas verrichtete Arbeit (Zusammendrücken) und Q > 0 für zugeführte Wärme. Vom Gas verrichtete Arbeit und abgegebene Wärme erhalten daher ein negatives Vorzeichen.',
  ),
  achse: fw(
    'Der 1. Hauptsatz lautet ΔU = Q + W. Bei jedem Fall werden die beiden Energiebeträge mit ihrem Vorzeichen addiert; Wärme und Arbeit werden in J angegeben.',
  ),
  aussagen: fw(
    'Der 1. Hauptsatz lautet ΔU = Q + W, mit W > 0 für am Gas verrichtete Arbeit. Für ein einatomiges ideales Gas ist die innere Energie U = (3/2)·n·R·T.',
  ),
  zustandsgroesse: fw(
    'Eine Größe heißt Zustandsgröße, wenn ihr Wert nur vom augenblicklichen Zustand des Gases abhängt und nicht davon, auf welchem Weg dieser Zustand erreicht wurde. Größen, die einen Vorgang beschreiben, heißen Prozessgrößen.',
  ),
  pumpe: fw(
    'Der 1. Hauptsatz lautet ΔU = Q + W mit W > 0 für am Gas verrichtete Arbeit und W < 0 für vom Gas verrichtete Arbeit. Für ein ideales Gas wächst die innere Energie mit der Temperatur, denn es gilt U = (3/2)·n·R·T für einatomige Gase.',
  ),
  armWaerme: fw(
    'Energie kann auf zwei Arten über die Grenze eines Gases gelangen: als Wärme Q aufgrund eines Temperaturunterschieds oder als Arbeit W durch eine Kraft entlang eines Wegs. Beides wird in J angegeben, beides geht in ΔU = Q + W ein.',
  ),
  fehler: fw(
    'Der 1. Hauptsatz lautet ΔU = Q + W. Die Größen Q und W gehen mit Vorzeichen ein: positiv, wenn sie dem Gas Energie zuführen, negativ, wenn sie dem Gas Energie entziehen.',
  ),
  weg: fw(
    'Im p-V-Diagramm entspricht die Fläche unter einer Kurve dem Betrag der Volumenarbeit. Die Wärme folgt aus dem 1. Hauptsatz als Q = ΔU − W.',
  ),
  perpetuum: fw(
    'Der 1. Hauptsatz lautet ΔU = Q + W mit W > 0 für am Gas verrichtete Arbeit. Ein Kolbenmotor, der dauernd arbeitet, durchläuft denselben Ablauf immer wieder.',
  ),
} as const

const hs1: Topic['generate'] = mixedVariants(
  val({
    key: 'h1-isobare-arbeit',
    q: 'Ein Gas im Zylinder steht unter dem konstanten Druck 200 kPa, den ein beweglicher, belasteter Kolben erzeugt. Eine Heizspirale erwärmt das Gas, es dehnt sich von 1,0 L auf 4,0 L aus. Wie viel Volumenarbeit verrichtet das Gas dabei an der Umgebung? Gib das Ergebnis in J an.',
    value: 600,
    unit: 'J',
    eps: 6,
    explanation:
      'Bei konstantem Druck ist der Betrag der Arbeit |W| = p·ΔV = 200 kPa · 3,0 L = 600 J (1 kPa · 1 L = 1 J). Für das Gas gilt W = −600 J, denn es verrichtet die Arbeit; in der Bilanz des 1. Hauptsatzes verringert sie die innere Energie.',
    fachwissen: FW_H1.isobar,
  }),
  draw({
    key: 'h1-isobare-zeichnen',
    q: 'Ein Gas im Zylinder startet im Zustand A (V = 1 L, p = 200 kPa) und dehnt sich bei konstantem Druck auf 4 L aus. Zeichne diesen Vorgang als Strecke von A aus ins p-V-Diagramm (x-Achse: Volumen in L, y-Achse: Druck in 100 kPa).',
    xMax: 6,
    yMax: 4,
    fixed: [{ x: 1, y: 2, label: 'A' }],
    segments: [
      [
        [1, 2],
        [4, 2],
      ],
    ],
    solution: 'Waagerechte Strecke von (1 | 2) nach (4 | 2)',
    explanation:
      'Konstanter Druck heißt konstante Höhe im Diagramm: Die Kurve ist eine waagerechte Strecke von V = 1 L bis V = 4 L bei p = 200 kPa (y = 2). Die Fläche darunter besteht aus 3 · 2 = 6 Kästchen zu je 1 L · 100 kPa = 100 J, zusammen 600 J.',
    fachwissen: FW_H1.flaeche,
    instruction: 'Wähle das Streckenwerkzeug und ziehe die Strecke von A aus:',
  }),
  val({
    key: 'h1-innere-energie-argon',
    q: 'Ein Behälter enthält 2,0 mol Argon (einatomiges ideales Gas) bei 300 K. Berechne die innere Energie des Gases (Energie der Teilchenbewegung), R = 8,314 J/(mol·K). Gib das Ergebnis in kJ an.',
    value: 7.48,
    unit: 'kJ',
    eps: 0.08,
    explanation:
      'Es ist U = (3/2)·n·R·T = 1,5 · 2,0 mol · 8,314 J/(mol·K) · 300 K ≈ 7 483 J ≈ 7,48 kJ. Bei einatomigen Gasen steckt die ganze innere Energie in der Bewegungsenergie der Teilchen; Schwingungen und Drehungen gibt es nicht.',
    fachwissen: FW_H1.energie,
  }),
  val({
    key: 'h1-temperatur-krypton',
    q: 'Einem Gas aus 0,40 mol Krypton (einatomig, ideal) werden 800 J Wärme zugeführt; gleichzeitig verrichtet das Gas 300 J Volumenarbeit an der Umgebung. Rechne mit R = 8,314 J/(mol·K). Um wie viel Kelvin steigt die Temperatur? Gib das Ergebnis in K an.',
    value: 100,
    unit: 'K',
    eps: 1.5,
    explanation:
      'Mit Q = +800 J und W = −300 J folgt ΔU = Q + W = 500 J. Aus ΔU = (3/2)·n·R·ΔT ergibt sich ΔT = 500 J / (1,5 · 0,40 mol · 8,314 J/(mol·K)) = 500 / 4,988 K ≈ 100 K. Ein Teil der Wärme wird in Volumenarbeit umgesetzt und erwärmt das Gas nicht.',
    fachwissen: FW_H1.bilanzT,
  }),
  val({
    key: 'h1-trapez-flaeche',
    q: 'Ein Gas dehnt sich in einem Zylinder so aus, dass im p-V-Diagramm eine Gerade vom Zustand A (V = 2,0 L, p = 300 kPa) zum Zustand B (V = 6,0 L, p = 100 kPa) entsteht. Wie viel Arbeit verrichtet das Gas dabei an der Umgebung? Gib das Ergebnis in J an.',
    value: 800,
    unit: 'J',
    eps: 8,
    explanation:
      'Der Betrag der Arbeit ist die Fläche des Trapezes unter der Geraden: |W| = ½·(300 kPa + 100 kPa) · (6,0 L − 2,0 L) = 200 kPa · 4,0 L = 800 J; für das Gas gilt W = −800 J, weil es die Arbeit verrichtet. Das ist mehr als bei Expansion auf konstantem Druck 100 kPa (400 J) und weniger als bei 300 kPa (1 200 J), weil der Druck unterwegs fällt.',
    fachwissen: FW_H1.flaeche,
  }),
  val({
    key: 'h1-neon-isochor',
    q: 'Drei Mol Neon (einatomig, ideales Gas) in einem starren Behälter werden um 15 K erwärmt, R = 8,314 J/(mol·K). Welche Wärme muss man zuführen? Gib das Ergebnis in J an.',
    value: 561,
    unit: 'J',
    eps: 6,
    explanation:
      'Im starren Behälter ist W = 0, also Q = ΔU = (3/2)·n·R·ΔT = 1,5 · 3,0 mol · 8,314 J/(mol·K) · 15 K ≈ 561 J. Die ganze Wärme erhöht die innere Energie, weil das Gas keine Volumenarbeit verrichtet.',
    fachwissen: FW_H1.isochor,
  }),
  val({
    key: 'h1-verdichter-bilanz',
    q: 'Im Zylinder eines Verdichters wird Luft zusammengedrückt: Der Kolben verrichtet am Gas die Arbeit 1,8 kJ, gleichzeitig fließen 0,7 kJ Wärme über die Zylinderwand an die Umgebung ab. Um wie viel ändert sich die innere Energie der Luft? Gib das Ergebnis in kJ an.',
    value: 1.1,
    unit: 'kJ',
    eps: 0.02,
    explanation:
      'Mit W = +1,8 kJ (am Gas verrichtet) und Q = −0,7 kJ (abgegeben) gilt ΔU = Q + W = −0,7 kJ + 1,8 kJ = +1,1 kJ. Die innere Energie wächst, die Luft erwärmt sich; ohne Wärmeabgabe wären es 1,8 kJ gewesen.',
    fachwissen: FW_H1.bilanz,
  }),
  numline({
    key: 'h1-delta-u-achse',
    q: 'Der 1. Hauptsatz lautet ΔU = Q + W. Vier Gasportionen durchlaufen jeweils einen Vorgang. Fall A: Q = +300 J, W = +100 J. Fall B: Q = −200 J, W = +500 J. Fall C: Q = +150 J, W = −450 J. Fall D: Q = −120 J, W = −80 J. Platziere die Änderung ΔU der inneren Energie jedes Falls auf der Achse (in J).',
    min: -500,
    max: 500,
    step: 100,
    snap: 50,
    tolerance: 25,
    labelEvery: 5,
    items: [
      { id: 'a', label: 'Fall A', value: 400 },
      { id: 'b', label: 'Fall B', value: 300 },
      { id: 'c', label: 'Fall C', value: -300 },
      { id: 'd', label: 'Fall D', value: -200 },
    ],
    explanation:
      'Fall A: ΔU = 300 J + 100 J = +400 J. Fall B: −200 J + 500 J = +300 J. Fall C: +150 J − 450 J = −300 J. Fall D: −120 J − 80 J = −200 J. In den Fällen C und D nimmt die innere Energie ab, das Gas kühlt sich ab.',
    fachwissen: FW_H1.achse,
  }),
  pairs({
    key: 'h1-vorzeichen',
    q: 'Ordne jedem Vorgang an einem Gas die Vorzeichen von W und Q nach der Konvention des 1. Hauptsatzes (ΔU = Q + W) zu.',
    pairs: [
      ['Das Gas wird im Zylinder vom Kolben zusammengedrückt (Wärmeaustausch vernachlässigt).', 'W > 0 und Q = 0'],
      ['Das Gas dehnt sich gegen den Außendruck aus und wird gleichzeitig geheizt.', 'W < 0 und Q > 0'],
      ['Das Gas im starren Behälter kühlt in einem Eisbad ab.', 'W = 0 und Q < 0'],
      ['Das Gas wird im Wasserbad langsam zusammengedrückt und bleibt dabei kühl.', 'W > 0 und Q < 0'],
    ],
    extra: 'W < 0 und Q < 0',
    explanation:
      'Zusammendrücken bedeutet Arbeit am Gas, also W > 0; ohne Wärmeaustausch ist Q = 0. Dehnt sich das Gas aus, verrichtet es Arbeit (W < 0), und Heizen heißt Q > 0. Im starren Behälter ist W = 0, das Abkühlen im Eisbad bedeutet Q < 0. Bleibt die Temperatur beim Zusammendrücken gleich, muss die zugeführte Arbeit als Wärme abfließen: W > 0, Q < 0. Beide negativ würde die innere Energie stark senken und gehört zu keinem Vorgang.',
    fachwissen: FW_H1.vorzeichen,
  }),
  mc({
    key: 'h1-nebelbildung-expansion',
    q: 'In einem Zylinder mit feuchter Luft wird der Kolben ruckartig nach außen gezogen, sodass praktisch keine Wärme von der Wand nachfließt. Es bildet sich ein feiner Nebel. Was folgt aus dem 1. Hauptsatz für die Luft im Zylinder?',
    correct: 'Es gilt Q = 0, also ΔU = W < 0: Das Gas verrichtet Arbeit, seine innere Energie und Temperatur sinken.',
    wrong: [
      'Es gilt Q = 0, also ΔU = 0: Die Temperatur der Luft bleibt gleich, nur der Druck sinkt.',
      'Es gilt ΔU = W > 0, weil am Gas Arbeit verrichtet wird: Die Luft erwärmt sich beim Ausdehnen.',
      'Es gilt Q < 0, weil die Luft sich ausdehnt und Wärme abgibt: Die Temperatur sinkt ohne jede Arbeit.',
    ],
    explanation:
      'Ohne Wärmeaustausch ist Q = 0 und damit ΔU = W. Beim Ausdehnen verrichtet das Gas Arbeit an der Umgebung (W < 0), seine innere Energie und seine Temperatur sinken. Die Luft kühlt so weit ab, dass der Wasserdampf kondensiert und Nebeltröpfchen entstehen.',
    fachwissen: FW_H1.pumpe,
  }),
  mc({
    key: 'h1-celsius-falle',
    q: 'Helium (einatomig, ideal) in einem starren Behälter wird von 27 °C auf 327 °C erwärmt (T/K = ϑ/°C + 273). Wie ändert sich die innere Energie des Gases?',
    correct: 'Sie verdoppelt sich, weil die Kelvin-Temperatur von 300 K auf 600 K steigt.',
    wrong: [
      'Sie wird etwa zwölfmal so groß, weil die Celsius-Temperatur von 27 °C auf 327 °C steigt.',
      'Sie bleibt gleich, weil im starren Behälter keine Arbeit verrichtet wird.',
      'Sie wird viermal so groß, weil die Bewegungsenergie der Teilchen quadratisch mit T wächst.',
    ],
    explanation:
      'Es gilt U = (3/2)·n·R·T mit T in Kelvin, U ist also proportional zu T. Das Verhältnis ist 600 K / 300 K = 2, die innere Energie verdoppelt sich. Das Verhältnis der Celsius-Werte (327 : 27 ≈ 12) ist ohne Bedeutung, weil der Nullpunkt der Celsius-Skala willkürlich liegt. Obwohl im starren Behälter keine Arbeit verrichtet wird, nimmt U durch die zugeführte Wärme zu.',
    fachwissen: FW_H1.energie,
  }),
  mc({
    key: 'h1-wegabhaengigkeit',
    q: 'Ein ideales Gas geht im p-V-Diagramm von Zustand A (V₁, p₁) nach Zustand B (V₂ > V₁, p₂ < p₁). Weg 1 führt zuerst isochor auf p₂ und dann isobar auf V₂, Weg 2 zuerst isobar auf V₂ und dann isochor auf p₂. Was gilt für ΔU, W und Q?',
    correct: 'ΔU ist auf beiden Wegen gleich; W und Q unterscheiden sich wegen der verschiedenen Flächen unter den Wegen.',
    wrong: [
      'W, Q und ΔU sind auf beiden Wegen gleich, weil Anfangs- und Endzustand übereinstimmen.',
      'W und Q sind auf beiden Wegen gleich, aber ΔU unterscheidet sich, weil die Temperatur unterwegs verschieden ist.',
      'Nur Q ist auf beiden Wegen gleich, weil die Wärme allein vom Anfangs- und Endzustand abhängt.',
    ],
    explanation:
      'Die innere Energie hängt nur von T ab (ideales Gas), und T ist in A und B festgelegt: ΔU ist wegunabhängig. Die Arbeit ist die Fläche unter dem Weg: Weg 2 (erst isobar bei p₁) schließt eine größere Fläche ein als Weg 1 (isobar bei p₂). Wegen Q = ΔU − W unterscheidet sich dann auch die Wärme.',
    fachwissen: FW_H1.weg,
  }),
  mc({
    key: 'h1-perpetuum-erster-art',
    q: 'Ein Erfinder zeigt einen Kolbenmotor, der im Dauerbetrieb jede Minute 3,0 kJ Arbeit abgibt, ohne dass ihm Wärme zugeführt wird. Das Gas im Zylinder kehrt nach jedem Umlauf in seinen Ausgangszustand zurück. Was sagt der 1. Hauptsatz dazu?',
    correct: 'Unmöglich: Nach einem Umlauf ist ΔU = 0, die abgegebene Arbeit müsste also aus aufgenommener Wärme stammen.',
    wrong: [
      'Möglich, solange das Gas im Zylinder kälter als die Umgebung bleibt und dadurch Energie liefert.',
      'Möglich, weil die innere Energie des Gases die Arbeit liefert und danach von selbst wieder ansteigt.',
      'Unmöglich, aber nur wegen der Reibung im Motor; ein völlig reibungsfreier Motor würde so arbeiten.',
    ],
    explanation:
      'Beim Rückkehren in den Ausgangszustand ist ΔU = 0, also Q + W = 0. Gibt der Motor Arbeit ab (W < 0), muss Q = −W > 0 zugeführt werden. Ohne Wärmezufuhr wäre es ein Perpetuum mobile 1. Art: Es würde Energie aus dem Nichts erzeugen und verletzt die Energieerhaltung, auch ohne Reibung.',
    fachwissen: FW_H1.perpetuum,
  }),
  multi({
    key: 'h1-aussagen-ideales-gas',
    q: 'Welche Aussagen zum 1. Hauptsatz für ein ideales Gas sind richtig?',
    correct: [
      'Bei einer isothermen Zustandsänderung gilt ΔU = 0, also Q = −W.',
      'Ohne Wärmeaustausch führt das Zusammendrücken des Gases zu einem Temperaturanstieg.',
      'Gibt das Gas bei konstanter Temperatur Wärme ab, so wurde Arbeit an ihm verrichtet.',
    ],
    wrong: [
      'Bei einer Expansion ohne Wärmeaustausch steigt die innere Energie des Gases.',
      'Bei konstantem Volumen kann sich die innere Energie des Gases nicht ändern.',
    ],
    explanation:
      'Für ein ideales Gas ändert sich U nur mit T: bei T = konstant ist ΔU = 0 und damit Q = −W. Ohne Wärmeaustausch ist ΔU = W; beim Zusammendrücken (W > 0) steigen U und T. Bleibt T konstant und fließt Wärme ab (Q < 0), muss W > 0 sein. Bei Expansion ohne Wärmeaustausch sinkt U (W < 0), und bei konstantem Volumen kann Wärme die innere Energie sehr wohl ändern.',
    fachwissen: FW_H1.aussagen,
  }),
  multi({
    key: 'h1-zustandsgroessen',
    q: 'Welche der folgenden Größen sind Zustandsgrößen eines idealen Gases?',
    correct: ['die innere Energie U', 'die Temperatur T', 'der Druck p'],
    wrong: ['die zugeführte Wärme Q', 'die am Gas verrichtete Volumenarbeit W'],
    explanation:
      'U, T und p sind durch den Zustand des Gases bestimmt, gleichgültig, wie es dorthin kam. Wärme Q und Arbeit W beschreiben den Vorgang; sie hängen vom Weg im p-V-Diagramm ab (verschiedene Flächen). Nur ihre Summe Q + W = ΔU ist wegunabhängig.',
    fachwissen: FW_H1.zustandsgroesse,
  }),
  multi({
    key: 'h1-arbeit-oder-waerme',
    q: 'Bei welchen Vorgängen tauscht ein Gas Energie als Arbeit (und nicht als Wärme) mit seiner Umgebung aus?',
    correct: [
      'Ein Kolben presst das Gas in einem Zylinder zusammen.',
      'Das Gas hebt beim Ausdehnen einen belasteten Kolben an.',
      'Ein Rührwerk quirlt das Gas in einem wärmeisolierten, starren Behälter.',
    ],
    wrong: [
      'Ein starrer Behälter mit Gas steht auf einer heißen Herdplatte.',
      'Ein starrer Behälter mit Gas wird in ein Eisbad getaucht.',
    ],
    explanation:
      'Arbeit wird durch eine Kraft entlang eines Wegs übertragen: durch den Kolben beim Zusammenpressen (W > 0), durch das Gas beim Anheben des Kolbens (W < 0) und durch die Schaufeln des Rührwerks (W > 0, die Rührarbeit erhöht die innere Energie). Auf der Herdplatte und im Eisbad fließt Energie allein wegen eines Temperaturunterschieds, das ist Wärme (Q > 0 bzw. Q < 0).',
    fachwissen: FW_H1.armWaerme,
  }),
  mc({
    key: 'h1-fehler-vorzeichen',
    q: 'Ein Gas dehnt sich aus und verrichtet dabei 500 J Arbeit an der Umgebung; gleichzeitig nimmt es 800 J Wärme auf. Ein Schüler rechnet: ΔU = Q + W = 800 J + 500 J = 1 300 J. Wo liegt der Fehler?',
    correct: 'Beim Vorzeichen von W: Vom Gas verrichtete Arbeit ist negativ, also ΔU = 800 J − 500 J = 300 J.',
    wrong: [
      'Beim Vorzeichen von Q: Aufgenommene Wärme ist negativ einzusetzen, also ΔU = −800 J + 500 J = −300 J.',
      'Es gibt keinen Fehler: Wärme und Arbeit sind beide Energie und werden immer addiert, also ΔU = 1 300 J.',
      'Beim Ansatz: Die vom Gas verrichtete Arbeit geht nicht ein, richtig ist ΔU = Q = 800 J.',
    ],
    explanation:
      'Nach ΔU = Q + W gilt für aufgenommene Wärme Q = +800 J, für die vom Gas verrichtete Arbeit W = −500 J. Es folgt ΔU = +300 J: Von den zugeführten 800 J verlässt ein Teil das Gas als Arbeit, nur 300 J erhöhen die innere Energie. Die Summe 1 300 J würde bedeuten, dass das Gas durch das Ausdehnen zusätzlich Energie gewinnt.',
    fachwissen: FW_H1.fehler,
  }),
)

// ─── 3) ph-j12lk-lb7-hs2: 2. Hauptsatz (Einblick) ────────────────────────────

const FW_H2 = {
  ds: fw(
    'Die Entropie S ist eine Zustandsgröße. Wird einem System bei der konstanten Temperatur T (in K) reversibel die Wärme Q zugeführt, ändert sich seine Entropie um ΔS = Q/T.',
  ),
  gesamt: fw(
    'Die Gesamtentropie ist die Summe der Entropien aller beteiligten Körper. Entzieht ein Reservoir der Temperatur T_w die Wärme Q, ändert sich seine Entropie um −Q/T_w; nimmt ein Reservoir der Temperatur T_k die Wärme Q auf, um +Q/T_k.',
  ),
  schmelz: fw(
    'Die Entropie ist eine Zustandsgröße; bei konstanter Temperatur T (in K) gilt für die zugeführte Wärme Q die Änderung ΔS = Q/T. Die Schmelzwärme berechnet man aus Q = m·q mit der spezifischen Schmelzwärme q.',
  ),
  umgebung: fw(
    'Nimmt die Umgebung bei der festen Temperatur T die Wärme Q auf, wächst ihre Entropie um ΔS = Q/T. Die kinetische Energie eines Körpers der Masse m mit der Geschwindigkeit v beträgt E_kin = ½·m·v².',
  ),
  expansion: fw(
    'Dehnt sich n Mol eines idealen Gases bei konstanter Temperatur vom Volumen V₁ auf V₂ aus, wächst seine Entropie um ΔS = n·R·ln(V₂/V₁) mit R = 8,314 J/(mol·K). Das gilt auch für die Ausdehnung ins Vakuum, weil S eine Zustandsgröße ist.',
  ),
  meer: fw(
    'Ein Wärmereservoir ist ein sehr großer Körper, dessen Temperatur sich bei Wärmeaufnahme oder Wärmeabgabe praktisch nicht ändert; das Meer ist ein Beispiel. Die Hauptsätze der Thermodynamik beschränken, welche Energieumwandlungen in Maschinen möglich sind.',
  ),
  meerS: fw(
    'Gibt ein sehr großes Reservoir der Temperatur T die Wärme Q ab, ändert sich seine Entropie um −Q/T; seine Temperatur bleibt dabei praktisch konstant. Die Entropie ist eine Zustandsgröße.',
  ),
  richtung: fw(
    'Der 1. Hauptsatz verlangt nur, dass die Gesamtenergie erhalten bleibt, und legt keine Richtung für einen Vorgang fest. Welche Richtung ein Vorgang von selbst nimmt, regelt der 2. Hauptsatz.',
  ),
  irreversibel: fw(
    'Ein Vorgang heißt reversibel, wenn er sich vollständig umkehren lässt, ohne dass in der Umgebung eine Änderung zurückbleibt; andernfalls heißt er irreversibel. Alle Vorgänge im Alltag verlaufen mit Reibung, Wärmeleitung oder Durchmischung.',
  ),
  gefrieren: fw(
    'Die Entropie S ist eine Zustandsgröße; bei Wärmezufuhr Q bei der Temperatur T gilt ΔS = Q/T. Fließt Wärme ab, ist Q und damit auch ΔS negativ.',
  ),
  isentrop: fw(
    'Die Entropie ist eine Zustandsgröße. Bei reversibler Wärmezufuhr Q bei der Temperatur T gilt ΔS = Q/T.',
  ),
  aussagen: fw(
    'Der 2. Hauptsatz macht Aussagen über die Entropie. Man unterscheidet das betrachtete Teilsystem, seine Umgebung und beide zusammen als Gesamtsystem.',
  ),
  zuordnung: fw(
    'Der 2. Hauptsatz verbindet die Richtung von Vorgängen mit der Entropie. Die Entropieänderung eines Systems kann positiv, negativ oder null sein; entscheidend für die Richtung ist die Entropie von System und Umgebung zusammen.',
  ),
  begriffe: fw(
    'Die Entropie S ist eine Zustandsgröße der Thermodynamik. Man unterscheidet Perpetua mobilia 1. und 2. Art; beide bezeichnen Maschinen, die dauernd Arbeit abgeben sollen, und werden durch jeweils einen der Hauptsätze ausgeschlossen.',
  ),
  rangfolge: fw(
    'Die Entropie ist eine Zustandsgröße. Für dieselbe Stoffmenge hängt sie vom Zustand ab, also von Temperatur und Aggregatzustand.',
  ),
} as const

const hs2: Topic['generate'] = mixedVariants(
  val({
    key: 'h2-aluminium-schmelzen',
    q: 'Beim Gießen werden 0,20 kg Aluminium bei seinem Schmelzpunkt 933 K vollständig geschmolzen; die Temperatur bleibt dabei konstant. Die spezifische Schmelzwärme von Aluminium beträgt 397 kJ/kg. Um wie viel nimmt die Entropie des Aluminiums zu? Gib das Ergebnis in J/K an.',
    value: 85.1,
    unit: 'J/K',
    eps: 1,
    explanation:
      'Die zugeführte Wärme ist Q = m·q = 0,20 kg · 397 kJ/kg = 79,4 kJ. Bei konstanter Temperatur gilt ΔS = Q/T = 79 400 J / 933 K ≈ 85,1 J/K. Die Entropie wächst, weil die Teilchen in der Schmelze mehr Bewegungsmöglichkeiten haben als im Kristall.',
    fachwissen: FW_H2.schmelz,
  }),
  val({
    key: 'h2-waermebruecke-gesamt',
    q: 'Zwischen einem heißen Metallblock (400 K) und einem kalten Wasserbad (300 K) fließt über eine Kupferstange die Wärme 600 J. Beide Körper sind so groß, dass sich ihre Temperaturen dabei praktisch nicht ändern. Berechne die Entropieänderung des Gesamtsystems aus Block und Bad. Gib das Ergebnis in J/K an.',
    value: 0.5,
    unit: 'J/K',
    eps: 0.01,
    explanation:
      'Der Block verliert Entropie: ΔS₁ = −600 J / 400 K = −1,5 J/K. Das Bad gewinnt Entropie: ΔS₂ = +600 J / 300 K = +2,0 J/K. Die Summe ist ΔS_ges = +0,5 J/K > 0. Die Gesamtentropie wächst, weil dieselbe Wärme bei der tieferen Temperatur mehr Entropie bewirkt; deshalb kehrt sich der Vorgang nicht von selbst um.',
    fachwissen: FW_H2.gesamt,
  }),
  numline({
    key: 'h2-waermebruecke-achse',
    q: 'Aus einem heißen Reservoir fließt in vier Versuchen jeweils die Wärme 600 J über eine Wärmebrücke in ein Reservoir mit 300 K. Die Temperatur des heißen Reservoirs beträgt 400 K, 500 K, 750 K bzw. 1000 K; alle Temperaturen bleiben konstant. Platziere die Entropieänderung des Gesamtsystems jedes Versuchs auf der Achse (in J/K).',
    min: 0,
    max: 2,
    step: 0.2,
    snap: 0.1,
    tolerance: 0.05,
    labelEvery: 5,
    items: [
      { id: 't400', label: '400 K', value: 0.5 },
      { id: 't500', label: '500 K', value: 0.8 },
      { id: 't750', label: '750 K', value: 1.2 },
      { id: 't1000', label: '1000 K', value: 1.4 },
    ],
    explanation:
      'Das kalte Reservoir gewinnt immer +600 J / 300 K = +2,0 J/K. Das heiße verliert −600 J / T_w. Es ergibt sich für 400 K: 2,0 − 1,5 = 0,5 J/K; für 500 K: 2,0 − 1,2 = 0,8 J/K; für 750 K: 2,0 − 0,8 = 1,2 J/K; für 1000 K: 2,0 − 0,6 = 1,4 J/K. Je größer der Temperaturunterschied, desto mehr Entropie entsteht.',
    fachwissen: FW_H2.gesamt,
  }),
  val({
    key: 'h2-meer-entropie',
    q: 'Ein Erfinder will ein Schiff antreiben, indem eine Maschine dem Meerwasser (288 K) pro Durchlauf 500 kJ Wärme entzieht und vollständig in Antriebsarbeit umwandelt; sonst ändert sich nichts. Berechne den Betrag der Entropieänderung des Meerwassers dabei (seine Temperatur bleibt konstant). Gib das Ergebnis in J/K an.',
    value: 1736,
    unit: 'J/K',
    eps: 18,
    explanation:
      'Das Meer gibt Q = 500 kJ ab: ΔS = −500 000 J / 288 K ≈ −1 736 J/K, der Betrag ist 1 736 J/K. Die Arbeit selbst trägt keine Entropie, und sonst entsteht nirgends Entropie. Die Gesamtentropie würde also um 1 736 J/K abnehmen, das ist unmöglich.',
    fachwissen: FW_H2.meerS,
  }),
  mc({
    key: 'h2-meer-schiff',
    q: 'Ein Prospekt wirbt für einen Schiffsantrieb, der dem Meer Wärme entzieht und sie vollständig in Antriebsarbeit umsetzt. Mit welchem Naturgesetz ist das unvereinbar?',
    correct: 'Mit dem 2. Hauptsatz: Aus nur einem Wärmereservoir lässt sich nicht dauerhaft Arbeit gewinnen.',
    wrong: [
      'Mit dem 1. Hauptsatz, weil bei der Umwandlung von Wärme in Arbeit Energie verloren geht.',
      'Mit dem Energieerhaltungssatz, weil das Meer dann weniger innere Energie hätte als vorher.',
      'Mit keinem Naturgesetz; nur die Wärmeverluste der heutigen Technik verhindern es bisher.',
    ],
    explanation:
      'Die Energiebilanz geht auf: Die Arbeit stammt aus der Wärme des Meeres, die Energie bleibt erhalten, der 1. Hauptsatz ist erfüllt. Verboten ist die vollständige Umwandlung aus nur einem Reservoir, weil die Gesamtentropie dabei abnähme. Ein solches Gerät heißt Perpetuum mobile 2. Art.',
    fachwissen: FW_H2.meer,
  }),
  val({
    key: 'h2-bremsung-entropie',
    q: 'Ein Pkw (Masse 1 200 kg) bremst von 36 km/h bis zum Stillstand. Seine gesamte kinetische Energie wird in den Bremsen in Wärme umgewandelt und an die Umgebung der Temperatur 290 K abgegeben. Berechne die Entropiezunahme der Umgebung (ihre Temperatur bleibt konstant). Gib das Ergebnis in J/K an.',
    value: 207,
    unit: 'J/K',
    eps: 2,
    explanation:
      'Mit v = 36 km/h = 10 m/s ist E_kin = ½ · 1 200 kg · (10 m/s)² = 60 000 J. Die Umgebung nimmt Q = 60 kJ auf: ΔS = Q/T = 60 000 J / 290 K ≈ 207 J/K. Umgekehrt würde ein Auto nie von selbst aus der Wärme der Umgebung anfahren: Das verbietet der Entropiesatz.',
    fachwissen: FW_H2.umgebung,
  }),
  val({
    key: 'h2-freie-expansion',
    q: 'In einer Apparatur strömen 0,50 mol eines idealen Gases bei konstanter Temperatur aus einer Kammer ins Vakuum der Nachbarkammer, bis sich das Gas auf das Dreifache des Anfangsvolumens verteilt hat. Berechne die Entropiezunahme des Gases mit R = 8,314 J/(mol·K); der Taschenrechner liefert ln 3 = 1,0986. Gib das Ergebnis in J/K an.',
    value: 4.57,
    unit: 'J/K',
    eps: 0.05,
    explanation:
      'Es gilt ΔS = n·R·ln(V₂/V₁) = 0,50 mol · 8,314 J/(mol·K) · ln 3 ≈ 4,157 J/K · 1,0986 ≈ 4,57 J/K. Obwohl keine Wärme fließt, steigt die Entropie: Die Zustandsgröße S hängt nur vom Anfangs- und Endzustand ab, nicht vom Weg. Der Rückweg von selbst wäre ein Entropieabfall und tritt nie auf.',
    fachwissen: FW_H2.expansion,
  }),
  mc({
    key: 'h2-richtung-unmoeglich',
    q: 'Welcher der folgenden Vorgänge wäre mit der Energieerhaltung vereinbar, läuft in der Natur aber nie von selbst ab?',
    correct: 'Eine ruhende Kupferplatte kühlt sich ab und gleitet los, weil sie ihre Wärme vollständig in Bewegungsenergie umsetzt.',
    wrong: [
      'Ein Becher mit heißem Tee gibt Wärme an die kühlere Raumluft ab, bis Tee und Luft dieselbe Temperatur haben.',
      'Ein gleitender Klotz kommt durch Reibung auf der Unterlage zur Ruhe und erwärmt dabei Klotz und Unterlage.',
      'Ein Tropfen Tinte verteilt sich in einem ruhenden Wasserglas allmählich gleichmäßig im ganzen Wasser.',
    ],
    explanation:
      'Bei der Kupferplatte bliebe die Energie erhalten (Wärme wird zu Bewegungsenergie), trotzdem passiert es nie, weil die Gesamtentropie dabei abnähme. Die anderen drei Vorgänge laufen von selbst ab: Temperaturausgleich, Reibung und Durchmischung erhöhen jeweils die Entropie. Bei der Reibung wird Bewegungsenergie zu Wärme, der umgekehrte Weg bleibt aus.',
    fachwissen: FW_H2.richtung,
  }),
  mc({
    key: 'h2-pfuetze-gefrieren',
    q: 'Bei Frost (Umgebung 268 K) gefriert das Wasser einer Pfütze; die Entropie des Wassers nimmt dabei ab. Widerspricht das dem 2. Hauptsatz?',
    correct: 'Nein: Die kältere Umgebung gewinnt dabei mehr Entropie, als das Wasser durch die Wärmeabgabe verliert.',
    wrong: [
      'Ja, denn die Entropie darf in keinem System jemals abnehmen, auch nicht in einem Teilsystem wie dem Wasser.',
      'Nein, denn beim Gefrieren bleibt die Entropie des Wassers konstant und nur die Umgebung ändert sich.',
      'Ja, denn Gefrieren ist ein irreversibler Vorgang, bei dem die Entropie des Wassers immer zunimmt.',
    ],
    explanation:
      'Der 2. Hauptsatz verlangt, dass die Entropie von System und Umgebung zusammen nicht abnimmt. Das Wasser verliert Entropie ΔS = −Q/273 K; die Umgebung gewinnt +Q/268 K. Weil 1/268 größer ist als 1/273, ist die Summe positiv. Teilsysteme dürfen also Entropie abgeben, wenn die Umgebung mehr gewinnt.',
    fachwissen: FW_H2.gefrieren,
  }),
  mc({
    key: 'h2-isentrop',
    q: 'Ein ideales Gas wird in einem wärmeisolierten Zylinder unendlich langsam, also reversibel, zusammengedrückt. Was gilt für seine Entropie, und warum?',
    correct: 'Sie bleibt konstant, denn es fließt keine Wärme: ΔS = Q/T = 0.',
    wrong: [
      'Sie nimmt zu, weil sich das Gas beim Zusammendrücken erwärmt.',
      'Sie nimmt ab, weil das Gas auf kleinerem Volumen weniger Möglichkeiten hat.',
      'Sie nimmt zu, weil am Gas Arbeit verrichtet wird und Arbeit stets Entropie erzeugt.',
    ],
    explanation:
      'Bei reversibler Zustandsänderung ohne Wärmeaustausch ist Q = 0 und damit ΔS = 0: Die Zustandsänderung heißt isentrop. Die Erwärmung erhöht die Entropie des Gases, die Volumenverkleinerung senkt sie, beide Beiträge heben sich genau auf. Erst Reibung oder ein ruckartiges Zusammendrücken würden Entropie erzeugen.',
    fachwissen: FW_H2.isentrop,
  }),
  multi({
    key: 'h2-irreversible-vorgaenge',
    q: 'Welche der folgenden Vorgänge laufen irreversibel ab?',
    correct: [
      'Eine heiße Kupferkugel kühlt in einem Wasserbad ab, bis beide gleich warm sind.',
      'Ein Gas strömt aus einer Kammer in eine evakuierte Nachbarkammer.',
      'Ein Zuckerwürfel löst sich in heißem Tee auf und verteilt sich gleichmäßig.',
    ],
    wrong: [
      'Ein reibungsfreies Federpendel schwingt als idealisiertes System ungedämpft.',
      'Ein Gas wird als Idealisierung unendlich langsam isotherm zusammengedrückt und wieder entspannt.',
    ],
    explanation:
      'Temperaturausgleich, Ausströmen ins Vakuum und Auflösen mit Durchmischen verlaufen von selbst nur in einer Richtung, die Gesamtentropie wächst. Das ungedämpfte Pendel und der unendlich langsame isotherme Kreis sind Idealisierungen reversibler Vorgänge; reale Vorgänge kommen ihnen nur nahe.',
    fachwissen: FW_H2.irreversibel,
  }),
  multi({
    key: 'h2-aussagen-entropie',
    q: 'Welche Aussagen zum 2. Hauptsatz und zur Entropie sind richtig?',
    correct: [
      'In einem abgeschlossenen System nimmt die Gesamtentropie nie ab.',
      'Die Entropie eines Teilsystems kann abnehmen, wenn die Entropie seiner Umgebung stärker zunimmt.',
      'Bei idealisierten reversiblen Vorgängen bleibt die Gesamtentropie konstant.',
    ],
    wrong: [
      'Der 2. Hauptsatz folgt allein aus der Energieerhaltung und enthält keine neue Aussage.',
      'In einem abgeschlossenen System nimmt die Entropie bei jedem Vorgang strikt zu, auch bei reversiblen.',
    ],
    explanation:
      'Der 2. Hauptsatz sagt: ΔS_ges ≥ 0 in einem abgeschlossenen System, mit dem Gleichheitszeichen nur im reversiblen Grenzfall. Ein Teilsystem darf Entropie verlieren, solange die Umgebung mehr gewinnt. Der 2. Hauptsatz ist unabhängig vom 1. Hauptsatz: Er schränkt die Richtung der Vorgänge ein, die die Energieerhaltung erlauben würde.',
    fachwissen: FW_H2.aussagen,
  }),
  cause({
    key: 'h2-entropie-zuordnung',
    q: 'Ordne jedem Vorgang die zutreffende Aussage über die Entropie zu.',
    pairs: [
      [
        'Ein Gas strömt ohne Wärmeaustausch in eine leere Nachbarkammer (abgeschlossenes System).',
        'Die Gesamtentropie nimmt zu; der Vorgang kehrt sich nie von selbst um.',
      ],
      [
        'Wasserdampf kondensiert an einer kalten Fensterscheibe (betrachtet wird nur der Dampf).',
        'Die Entropie des Dampfes nimmt ab, weil er Wärme abgibt.',
      ],
      [
        'Eine Metallplatte wird im Ofen erhitzt (betrachtet wird nur die Platte).',
        'Die Entropie der Platte nimmt zu, weil sie Wärme aufnimmt.',
      ],
      [
        'Zwei Körper verschiedener Temperatur gleichen sich in einem isolierten Behälter an.',
        'Die Gesamtentropie nimmt zu, bis beide Temperaturen gleich sind.',
      ],
    ],
    extra: 'Die Gesamtentropie nimmt ab, weil die Temperaturunterschiede kleiner werden.',
    leftTitle: 'Vorgang',
    rightTitle: 'Entropie',
    explanation:
      'Beim Ausströmen ins Vakuum fließt weder Wärme noch wird Arbeit verrichtet, die Entropie des Gases wächst trotzdem (ΔS = n·R·ln(V₂/V₁)). Kondensierender Dampf gibt Wärme ab, Q < 0 führt zu ΔS < 0 für den Dampf. Die Platte nimmt im Ofen Wärme auf, Q > 0 führt zu ΔS > 0 für die Platte. Beim Temperaturausgleich entsteht Entropie, bis sich nichts mehr ausgleichen kann; eine abnehmende Gesamtentropie wäre ein Verstoß.',
    fachwissen: FW_H2.zuordnung,
  }),
  pairs({
    key: 'h2-begriffe',
    q: 'Ordne jedem Begriff der Thermodynamik die passende Beschreibung zu.',
    pairs: [
      ['irreversibler Vorgang', 'läuft von selbst nur in einer Richtung ab'],
      ['reversibler Vorgang (Idealisierung)', 'lässt sich ohne bleibende Änderung der Umgebung umkehren'],
      ['Entropie S', 'Zustandsgröße mit ΔS = Q/T bei reversibler Wärmezufuhr bei konstantem T'],
      ['Perpetuum mobile 2. Art', 'Maschine, die Wärme aus einem Reservoir vollständig in Arbeit wandelt'],
    ],
    extra: 'Maschine, die dauernd mehr Energie abgibt, als sie aufnimmt',
    explanation:
      'Irreversible Vorgänge wie Temperaturausgleich oder Mischen laufen von selbst nur in eine Richtung. Reversible Vorgänge sind Idealisierungen, bei denen sich nach der Umkehr auch die Umgebung nicht verändert hat. Die Entropie ist die Zustandsgröße mit ΔS = Q/T. Die Maschine, die mehr Energie abgibt, als sie aufnimmt, ist das Perpetuum mobile 1. Art; sie verletzt den 1. Hauptsatz.',
    fachwissen: FW_H2.begriffe,
  }),
  sort({
    key: 'h2-entropie-rangfolge',
    q: 'Ordne die vier Zustände von je 1 kg Wasser nach ihrer Entropie, die kleinste zuerst.',
    labels: ['Eis bei 250 K', 'Wasser bei 280 K', 'Wasser bei 340 K', 'Wasserdampf bei 380 K'],
    explanation:
      'Entropie wächst mit der Temperatur (zugeführte Wärme bei steigender Temperatur) und beim Übergang zu beweglicheren Zuständen: Eis (fest) hat die kleinste Entropie, Wasser bei 280 K mehr, Wasser bei 340 K noch mehr, Wasserdampf die größte, weil beim Verdampfen und Erwärmen Wärme zugeführt wird.',
    fachwissen: FW_H2.rangfolge,
  }),
)

// ─── 4) ph-j12lk-lb7-prozess: Zustandsänderungen ──────────────────────────────

const FW_PR = {
  cp: fw(
    'Für ein einatomiges ideales Gas sind die molaren Wärmekapazitäten C_V = (3/2)·R bei konstantem Volumen und C_p = (5/2)·R bei konstantem Druck, R = 8,314 J/(mol·K). Die zugeführte Wärme beträgt Q = n·C·ΔT.',
  ),
  isotherm: fw(
    'Bei einer isothermen Zustandsänderung eines idealen Gases bei der Temperatur T beträgt der Betrag der Volumenarbeit |W| = n·R·T·ln(V₂/V₁) mit R = 8,314 J/(mol·K). Der natürliche Logarithmus ln steht auf dem Taschenrechner.',
  ),
  poisson: fw(
    'Bei einer adiabatischen Zustandsänderung (Q = 0) eines idealen Gases gilt die Poisson-Beziehung p·V^κ = konstant mit dem Adiabatenexponenten κ. Er beträgt κ = 5/3 für einatomige und κ = 7/5 = 1,4 für zweiatomige Gase wie Luft.',
  ),
  bilanz: fw(
    'Der 1. Hauptsatz lautet ΔU = Q + W mit W > 0 für am Gas verrichtete Arbeit. Für ein einatomiges ideales Gas ist C_V = (3/2)·R und C_p = (5/2)·R; im Säulendiagramm werden die Beträge der Energien in J dargestellt.',
  ),
  isothermePunkte: fw(
    'Im p-V-Diagramm steht das Volumen auf der x-Achse und der Druck auf der y-Achse. Für eine feste Gasmenge liegen alle Zustände mit derselben Temperatur auf einer Kurve, die man Isotherme nennt, und es gilt p·V = n·R·T.',
  ),
  isochorPunkt: fw(
    'Im p-V-Diagramm steht das Volumen auf der x-Achse und der Druck auf der y-Achse. Aus p·V = n·R·T folgt für eine feste Gasmenge bei konstantem Volumen eine feste Beziehung zwischen p und T.',
  ),
  zeichnen: fw(
    'Im p-V-Diagramm steht das Volumen auf der x-Achse, der Druck auf der y-Achse. Ein Punkt beschreibt einen Zustand, eine Linie eine Zustandsänderung; 1 kPa · 1 L = 1 J.',
  ),
  steil: fw(
    'Jede Zustandsänderung eines idealen Gases legt im p-V-Diagramm eine Kurve fest. Zustände gleicher Temperatur liegen auf einer Isotherme; bei einer Adiabate ist kein Wärmeaustausch mit der Umgebung möglich.',
  ),
  bilanzZuordnung: fw(
    'Für ein einatomiges ideales Gas gilt ΔU = (3/2)·n·R·ΔT, außerdem ΔU = Q + W mit W > 0 für am Gas verrichtete Arbeit. Bei der Expansion verrichtet das Gas Arbeit, es gilt dann W < 0.',
  ),
  warmekap: fw(
    'Die Wärme, die man einem Gas für eine bestimmte Temperaturerhöhung zuführen muss, hängt davon ab, ob dabei Volumen oder Druck konstant gehalten werden. Man unterscheidet daher die molaren Wärmekapazitäten C_V und C_p.',
  ),
  namen: fw(
    'Zustandsänderungen eines Gases werden nach dem benannt, was festgehalten wird oder fehlt; die Vorsilbe iso- bedeutet „gleich“. Wärmeaustausch ist bei adiabatischen Vorgängen nicht möglich.',
  ),
  adiabatAussagen: fw(
    'Eine adiabatische Zustandsänderung verläuft ohne Wärmeaustausch, Q = 0. Es gilt ΔU = Q + W mit W > 0 für am Gas verrichtete Arbeit.',
  ),
  diagramm: fw(
    'Im p-V-Diagramm ist der Betrag der Volumenarbeit die Fläche unter der Kurve. Für ein ideales Gas gilt außerdem p·V = n·R·T und für die innere Energie ΔU = Q + W mit W > 0 für am Gas verrichtete Arbeit.',
  ),
  rang: fw(
    'Im p-V-Diagramm entspricht die Fläche zwischen der Kurve und der V-Achse dem Betrag der Volumenarbeit. Die Kurven starten alle im Zustand A und enden beim Volumen V₂.',
  ),
  isothermeEnergie: fw(
    'Der 1. Hauptsatz lautet ΔU = Q + W mit W > 0 für am Gas verrichtete Arbeit. Ein Wärmebad hält die Temperatur des Gases konstant, indem es Wärme mit dem Gas austauscht.',
  ),
} as const

const prozess: Topic['generate'] = mixedVariants(
  val({
    key: 'pr-neon-isobar-waerme',
    q: 'Zwei Mol Neon (einatomiges ideales Gas) werden in einem Zylinder mit leichtem, reibungsfreiem Kolben bei konstantem Außendruck von 300 K auf 400 K erwärmt. Rechne mit R = 8,314 J/(mol·K). Welche Wärme muss zugeführt werden? Gib das Ergebnis in kJ an.',
    value: 4.16,
    unit: 'kJ',
    eps: 0.04,
    explanation:
      'Bei konstantem Druck gilt Q = n·C_p·ΔT = 2,0 mol · (5/2) · 8,314 J/(mol·K) · 100 K ≈ 4 157 J ≈ 4,16 kJ. Davon erhöhen ΔU = (3/2)·n·R·ΔT ≈ 2 494 J die innere Energie, der Rest, n·R·ΔT ≈ 1 663 J, geht als Volumenarbeit an die Umgebung.',
    fachwissen: FW_PR.cp,
  }),
  val({
    key: 'pr-stickstoff-isotherm',
    q: 'Ein Zylinder mit 0,50 mol Stickstoff liegt in einem Wärmebad der Temperatur 350 K. Das Gas dehnt sich langsam von 4,0 L auf 10 L aus und hebt dabei ein Gewicht. Rechne mit R = 8,314 J/(mol·K). Welche Wärme nimmt das Gas dabei aus dem Bad auf? Gib das Ergebnis in J an.',
    value: 1333,
    unit: 'J',
    eps: 14,
    explanation:
      'Bei konstanter Temperatur ist ΔU = 0, also Q = −W. Der Betrag der Arbeit ist n·R·T·ln(V₂/V₁) = 0,50 mol · 8,314 J/(mol·K) · 350 K · ln 2,5 ≈ 1 455 J · 0,916 ≈ 1 333 J. Diese Wärme nimmt das Gas aus dem Bad auf und gibt sie als Arbeit ab.',
    fachwissen: FW_PR.isotherm,
  }),
  mc({
    key: 'pr-isotherm-energiequelle',
    q: 'Ein Zylinder mit 0,50 mol Stickstoff liegt in einem Wärmebad. Das Gas dehnt sich langsam aus und hebt dabei ein Gewicht. Woher stammt die Energie für die verrichtete Arbeit?',
    correct: 'Aus der Wärme, die das Gas dem Wärmebad entnimmt; die innere Energie des Gases bleibt konstant.',
    wrong: [
      'Aus der inneren Energie des Gases, die dabei abnimmt, sodass sich das Gas abkühlt.',
      'Aus der Arbeit, die vorher am Gas verrichtet wurde und im Gas als Druck gespeichert blieb.',
      'Aus dem Wärmebad, wobei das Gas zusätzlich so viel innere Energie gewinnt, wie es Arbeit abgibt.',
    ],
    explanation:
      'Im Wärmebad bleibt die Temperatur konstant, damit auch die innere Energie des idealen Gases: ΔU = 0. Aus ΔU = Q + W folgt Q = −W: Die abgegebene Arbeit stammt aus der aufgenommenen Wärme. Würde das Gas die Energie aus seiner inneren Energie nehmen, kühlte es sich ab, das wäre ein adiabatischer Vorgang.',
    fachwissen: FW_PR.isothermeEnergie,
  }),
  val({
    key: 'pr-diesel-druck',
    q: 'In einem Dieselmotor wird Luft (zweiatomig, κ = 1,4) im Zylinder so schnell auf ein Sechzehntel ihres Volumens verdichtet (V₁ : V₂ = 16 : 1), dass man den Vorgang als adiabatisch ansehen kann. Vor der Verdichtung beträgt der Druck 100 kPa. Wie groß ist der Druck am Ende der Verdichtung? Gib das Ergebnis in kPa an.',
    value: 4850,
    unit: 'kPa',
    eps: 50,
    explanation:
      'Aus p₁·V₁^κ = p₂·V₂^κ folgt p₂ = p₁·(V₁/V₂)^κ = 100 kPa · 16^1,4 ≈ 100 kPa · 48,5 ≈ 4 850 kPa, rund 48 bar. Der Druck wächst stärker als auf das Sechzehnfache, weil sich die Luft beim Verdichten auch erwärmt.',
    fachwissen: FW_PR.poisson,
  }),
  cause({
    key: 'pr-energiebilanz-zuordnung',
    q: 'Ein einatomiges ideales Gas wird jeweils erwärmt bzw. expandiert wie angegeben. Ordne jedem Vorgang die zutreffende Energiebilanz (ΔU = Q + W) zu.',
    pairs: [
      ['isochore Erwärmung im starren Behälter', 'Es ist W = 0, die zugeführte Wärme erhöht allein die innere Energie.'],
      [
        'isobare Expansion mit Wärmezufuhr',
        'Die Wärme erhöht die innere Energie und wird zugleich als Arbeit abgegeben.',
      ],
      [
        'isotherme Expansion im Wärmebad',
        'Die innere Energie bleibt gleich, die Wärme aus dem Bad wird vollständig zu Arbeit.',
      ],
      [
        'adiabatische Expansion im isolierten Zylinder',
        'Es fließt keine Wärme, die abgegebene Arbeit stammt aus der inneren Energie.',
      ],
    ],
    extra: 'Die innere Energie sinkt, obwohl Wärme zugeführt wird und keine Arbeit fließt.',
    leftTitle: 'Vorgang',
    rightTitle: 'Energiebilanz',
    explanation:
      'Isochor: ΔV = 0, also W = 0 und Q = ΔU > 0. Isobar: T steigt, ΔU > 0, und das Gas verrichtet Arbeit (W < 0), sodass Q = ΔU + |W| gilt. Isotherm: T und damit U bleiben gleich, also ΔU = 0 und Q = −W > 0. Adiabatisch: Q = 0, also ΔU = W < 0; das Gas kühlt ab. Die letzte Angabe widerspricht dem 1. Hauptsatz: Mit Q > 0 und W = 0 wäre ΔU > 0.',
    fachwissen: FW_PR.bilanzZuordnung,
  }),
  bars({
    key: 'pr-isobar-bilanz',
    q: 'Einem einatomigen idealen Gas werden bei konstantem Druck 1 000 J Wärme zugeführt. Zeichne ein Säulendiagramm mit den Beträgen der zugeführten Wärme Q, der vom Gas verrichteten Arbeit |W| und der Änderung ΔU der inneren Energie (in J).',
    categories: ['Q', '|W|', 'ΔU'],
    data: [1000, 400, 600],
    yMax: 1000,
    step: 100,
    yLabel: 'Energie in J',
    explanation:
      'Bei konstantem Druck ist Q = n·(5/2)·R·ΔT, die innere Energie wächst um ΔU = n·(3/2)·R·ΔT, und die Arbeit beträgt |W| = n·R·ΔT. Die Anteile an Q sind also 3/5 = 60 % für ΔU (600 J) und 2/5 = 40 % für |W| (400 J); es gilt Q = ΔU + |W|.',
    fachwissen: FW_PR.bilanz,
  }),
  click({
    key: 'pr-isotherme-punkte',
    q: 'Im p-V-Diagramm (x-Achse: Volumen in L, y-Achse: Druck in 100 kPa) ist der Zustand A (2 L | 4) markiert. Dieselbe Gasmenge wird bei konstanter Temperatur in andere Zustände überführt. Tippe alle anderen Gitterpunkte im Diagramm an, die zu dieser Temperatur gehören (Volumen zwischen 1 L und 8 L).',
    targets: [
      [1, 8],
      [4, 2],
      [8, 1],
    ],
    xMax: 9,
    yMin: 0,
    yMax: 9,
    cellSize: 32,
    markers: [{ x: 2, y: 4, label: 'A' }],
    solution: '(1 | 8), (4 | 2) und (8 | 1)',
    explanation:
      'Auf einer Isotherme ist p·V konstant. Für A gilt 2 L · 4 (100 kPa) = 8. Alle Gitterpunkte mit dem Produkt 8 gehören dazu: (1 | 8), (4 | 2) und (8 | 1). Die Isotherme ist eine Hyperbel, die Punkte (2 | 4) und (4 | 2) liegen auf ihr, nicht aber etwa (4 | 4) oder (3 | 3).',
    fachwissen: FW_PR.isothermePunkte,
    instruction: 'Tippe die gesuchten Punkte im Gitter an:',
  }),
  click({
    key: 'pr-isochore-endpunkt',
    q: 'Im p-V-Diagramm (x-Achse: Volumen in L, y-Achse: Druck in 100 kPa) ist der Zustand A (3 L | 6) markiert; dort hat das Gas die Temperatur 450 K. Das Gas wird bei konstantem Volumen auf 150 K abgekühlt. Tippe den Endzustand B im Diagramm an.',
    targets: [[3, 2]],
    xMax: 8,
    yMin: 0,
    yMax: 8,
    cellSize: 32,
    markers: [{ x: 3, y: 6, label: 'A' }],
    solution: 'B liegt bei (3 | 2)',
    explanation:
      'Bei konstantem V und n ist p proportional zu T. Die Temperatur sinkt auf ein Drittel (150 K : 450 K), also auch der Druck: 6 · 1/3 = 2 (200 kPa). Das Volumen bleibt bei 3 L; der Vorgang ist im Diagramm eine senkrechte Strecke nach unten von A nach B.',
    fachwissen: FW_PR.isochorPunkt,
    instruction: 'Tippe den Zustand B im Gitter an:',
  }),
  draw({
    key: 'pr-isobar-isochor-zeichnen',
    q: 'Ein Gas startet im Zustand A (V = 2 L, p = 400 kPa). Zuerst dehnt es sich bei konstantem Druck auf 6 L aus (Zustand B), danach wird es bei konstantem Volumen abgekühlt, bis der Druck 200 kPa beträgt (Zustand C). Zeichne beide Teilprozesse als Strecken ins p-V-Diagramm (x-Achse: Volumen in L, y-Achse: Druck in 100 kPa).',
    xMax: 8,
    yMax: 6,
    fixed: [{ x: 2, y: 4, label: 'A' }],
    segments: [
      [
        [2, 4],
        [6, 4],
      ],
      [
        [6, 4],
        [6, 2],
      ],
    ],
    solution: 'Waagerecht von (2 | 4) nach (6 | 4), dann senkrecht nach (6 | 2)',
    explanation:
      'Konstanter Druck ist eine waagerechte Strecke bei y = 4 von V = 2 L bis 6 L; konstantes Volumen ist eine senkrechte Strecke bei x = 6, die bis y = 2 (200 kPa) nach unten läuft. Nur auf der ersten Strecke verrichtet das Gas Arbeit: |W| = 400 kPa · 4 L = 1 600 J, also W = −1 600 J. Auf der zweiten ist W = 0.',
    fachwissen: FW_PR.zeichnen,
    instruction: 'Wähle das Streckenwerkzeug und ziehe beide Strecken vom Punkt A aus:',
  }),
  mc({
    key: 'pr-adiabate-steiler',
    q: 'Ein ideales Gas wird ausgehend vom Zustand A einmal isotherm und einmal adiabatisch auf das doppelte Volumen entspannt. Welche Kurve verläuft im p-V-Diagramm steiler, und warum?',
    correct: 'Die Adiabate, denn ohne Wärmezufuhr kühlt sich das Gas ab, sodass der Druck zusätzlich fällt.',
    wrong: [
      'Die Isotherme, denn bei konstanter Temperatur kann der Druck des Gases am stärksten abnehmen.',
      'Beide verlaufen gleich, denn in beiden Fällen gilt für das Gas das Produkt p·V = konstant.',
      'Die Isotherme, denn dort verrichtet das Gas mehr Arbeit und verliert deshalb mehr an Druck.',
    ],
    explanation:
      'Auf der Isotherme sinkt der Druck nur wegen des größeren Volumens (p ∝ 1/V). Auf der Adiabate kommt hinzu, dass das Gas Arbeit aus seiner inneren Energie verrichtet und kühler wird: p ∝ 1/V^κ mit κ > 1. Deshalb liegt die Adiabate bei größerem Volumen unterhalb der Isotherme.',
    fachwissen: FW_PR.steil,
  }),
  mc({
    key: 'pr-cp-groesser-cv',
    q: 'Um ein Mol eines Gases um 1 K zu erwärmen, braucht man bei konstantem Druck mehr Wärme als bei konstantem Volumen. Wie erklärt man das?',
    correct: 'Bei konstantem Druck dehnt sich das Gas aus und verrichtet zusätzlich Volumenarbeit, die aus der Wärme stammt.',
    wrong: [
      'Bei konstantem Druck steigt die Zahl der Gasteilchen und damit die innere Energie des Gases stärker an.',
      'Bei konstantem Volumen gibt das Gas ständig Wärme an die Behälterwand ab, die dann zur Erwärmung fehlt.',
      'Bei konstantem Druck ist die Gaskonstante R größer als bei konstantem Volumen, daher braucht man mehr Wärme.',
    ],
    explanation:
      'Die Erhöhung der Temperatur um ΔT verlangt in beiden Fällen dieselbe Zunahme der inneren Energie ΔU = n·C_V·ΔT. Bei konstantem Druck kommt die Volumenarbeit |W| = n·R·ΔT hinzu: Q = ΔU + |W| = n·(C_V + R)·ΔT, also C_p = C_V + R. Teilchenzahl und R ändern sich nicht.',
    fachwissen: FW_PR.warmekap,
  }),
  pairs({
    key: 'pr-situation-prozess',
    q: 'Ordne jeder Situation die passende Zustandsänderung zu.',
    pairs: [
      ['Gas in einer verschlossenen Druckdose wird in heißem Wasser erwärmt.', 'isochor'],
      ['Luft in einem Ballon, dessen Hülle sich frei dehnen kann, wird in der Sonne erwärmt (Außendruck konstant).', 'isobar'],
      ['Luft in einer Kolbenpumpe mit gut wärmeleitenden Wänden wird sehr langsam komprimiert (Raumtemperatur bleibt erhalten).', 'isotherm'],
      ['Luft im isolierten Zylinder eines Druckluft-Feuerzeugs wird schlagartig verdichtet.', 'adiabatisch'],
    ],
    extra: 'zyklisch (Rückkehr zum Ausgangszustand)',
    explanation:
      'In der verschlossenen Dose bleibt das Volumen gleich (isochor). Die frei dehnbare Hülle hält den Druck gleich dem Außendruck (isobar). Bei gut wärmeleitenden Wänden und langsamem Komprimieren bleibt die Temperatur gleich (isotherm). Im isolierten Zylinder kann bei schlagartigem Verdichten keine Wärme abfließen (adiabatisch); die Luft wird so heiß, dass sich Zunder entzündet. Kein Vorgang kehrt zum Ausgangszustand zurück.',
    fachwissen: FW_PR.namen,
  }),
  multi({
    key: 'pr-adiabate-aussagen',
    q: 'Welche Aussagen gelten für adiabatische Zustandsänderungen eines idealen Gases?',
    correct: [
      'Bei adiabatischer Expansion sinkt die Temperatur des Gases.',
      'Die am Gas verrichtete Arbeit ist gleich der Änderung der inneren Energie.',
      'Für reversible adiabatische Vorgänge gilt die Poisson-Beziehung p·V^κ = konstant.',
    ],
    wrong: [
      'Bei adiabatischer Kompression bleibt die Temperatur konstant, weil keine Wärme zugeführt wird.',
      'Die Fläche unter einer Adiabate im p-V-Diagramm ist null, weil Q = 0 gilt.',
    ],
    explanation:
      'Mit Q = 0 ist ΔU = W: Bei Expansion verrichtet das Gas Arbeit aus seiner inneren Energie und kühlt sich ab, bei Kompression erwärmt es sich. Die Fläche unter der Adiabate ist die Volumenarbeit und nicht null; Q = 0 sagt nur, dass keine Wärme fließt. Für reversible Vorgänge gilt p·V^κ = konstant.',
    fachwissen: FW_PR.adiabatAussagen,
  }),
  multi({
    key: 'pr-diagramm-aussagen',
    q: 'Ein ideales Gas durchläuft im p-V-Diagramm zuerst die Zustandsänderung A → B und dann B → C. Auf A → B bleibt das Volumen konstant und der Druck steigt; auf B → C bleibt der Druck konstant und das Volumen wächst. Welche Aussagen sind richtig?',
    correct: [
      'Auf A → B verrichtet das Gas keine Volumenarbeit.',
      'Auf B → C verrichtet das Gas Arbeit an der Umgebung.',
      'Auf A → B muss dem Gas Wärme zugeführt werden.',
    ],
    wrong: [
      'Auf A → B bleibt die Temperatur konstant, weil das Volumen konstant ist.',
      'Auf B → C nimmt die innere Energie des Gases ab, weil das Volumen wächst.',
    ],
    explanation:
      'Auf A → B ist ΔV = 0, also W = 0; da p·V und damit T steigen, wächst U, und nach ΔU = Q + W ist Q > 0. Auf B → C wächst das Volumen, das Gas verrichtet Arbeit (W < 0); p·V und damit T steigen weiter, U nimmt zu statt ab. Die Temperatur ist auf A → B nicht konstant.',
    fachwissen: FW_PR.diagramm,
  }),
  sort({
    key: 'pr-arbeit-rangfolge',
    q: 'Ein ideales Gas wird vom selben Anfangszustand A auf dasselbe Endvolumen V₂ > V₁ entspannt, einmal isobar (mit Wärmezufuhr), einmal isotherm (im Wärmebad) und einmal adiabatisch (wärmeisoliert). Ordne die Vorgänge nach der Arbeit, die das Gas an der Umgebung verrichtet, die größte Arbeit zuerst.',
    labels: ['isobare Expansion', 'isotherme Expansion', 'adiabatische Expansion'],
    explanation:
      'Die Arbeit ist die Fläche unter der Kurve von V₁ bis V₂. Die Isobare bleibt auf dem Anfangsdruck und schließt die größte Fläche ein. Die Isotherme fällt als Hyperbel, die Adiabate fällt noch steiler, weil das Gas abkühlt; sie schließt die kleinste Fläche ein.',
    fachwissen: FW_PR.rang,
  }),
)

// ─── 5) ph-j12lk-lb7-wirkungsgrad: Kreisprozesse und Wirkungsgrad ────────────

const FW_WG = {
  carnot: fw(
    'Für jede Wärmekraftmaschine ist der Wirkungsgrad η = W_netto/Q_zu = 1 − Q_ab/Q_zu. Der Carnot-Prozess zwischen der Temperatur T_w der Wärmequelle und T_k der Wärmesenke (beide in K) erreicht den größtmöglichen Wirkungsgrad η = 1 − T_k/T_w.',
  ),
  wp: fw(
    'Eine Wärmepumpe nimmt Wärme bei der tiefen Temperatur T_k auf und gibt Heizwärme bei der Temperatur T_w ab. Ihre Leistungszahl ist ε = Q_ab/W; im Idealfall (Carnot) beträgt sie ε = T_w/(T_w − T_k), alle Temperaturen in K.',
  ),
  km: fw(
    'Eine Kältemaschine entzieht dem Kühlraum der Temperatur T_k die Wärme Q_k und gibt Wärme an die wärmere Umgebung T_w ab. Ihre Leistungszahl ist ε = Q_k/W; im Idealfall (Carnot) beträgt sie ε = T_k/(T_w − T_k), alle Temperaturen in K.',
  ),
  zyklus: fw(
    'Bei einem Kreisprozess kehrt das Gas in den Ausgangszustand zurück. Im p-V-Diagramm ist der Betrag der Nettoarbeit gleich der vom Zyklus umschlossenen Fläche; es gilt 1 kPa · 1 L = 1 J.',
  ),
  otto: fw(
    'Der ideale Otto-Prozess hat den Wirkungsgrad η = 1 − 1/ε^(κ−1) mit dem Verdichtungsverhältnis ε = V_max/V_min und dem Adiabatenexponenten κ. Für Luft ist κ = 1,4.',
  ),
  stirling: fw(
    'Die Leistung einer periodisch arbeitenden Maschine ist P = W_netto·f mit der Zyklenzahl pro Sekunde f. Die Nettoarbeit pro Zyklus beträgt W_netto = Q_zu − Q_ab.',
  ),
  achse: fw(
    'Der Wirkungsgrad einer Carnot-Maschine ist η = 1 − T_k/T_w mit Temperaturen in K. Auf der Achse steht η in Prozent.',
  ),
  gasunabhaengig: fw(
    'Der Wirkungsgrad einer Wärmekraftmaschine ist η = W_netto/Q_zu. Der Carnot-Prozess besteht aus zwei Isothermen und zwei Adiabaten und liefert den größtmöglichen Wirkungsgrad zwischen zwei Temperaturen.',
  ),
  gewaechshaus: fw(
    'Die Leistungszahl einer Wärmepumpe ist ε = Q_ab/W mit der abgegebenen Heizwärme Q_ab und der aufgewendeten Arbeit W. Eine ideale Wärmepumpe arbeitet nach einem umgekehrten Carnot-Prozess zwischen T_k und T_w.',
  ),
  umlauf: fw(
    'Bei einem Kreisprozess kehrt das Gas in den Ausgangszustand zurück. Pro Umlauf wird die Wärme Q_zu aufgenommen, die Wärme Q_ab abgegeben und Arbeit mit der Umgebung ausgetauscht.',
  ),
  massnahmen: fw(
    'Der größtmögliche Wirkungsgrad einer Wärmekraftmaschine hängt von der Temperatur T_w der Wärmequelle und der Temperatur T_k der Wärmesenke ab (beide in K). Im Alltag kommt es zusätzlich auf Reibung und Wärmeverluste an.',
  ),
  teilprozesse: fw(
    'Kreisprozesse setzen sich aus Teilprozessen zusammen, bei denen Druck, Volumen, Temperatur oder Wärmeaustausch festgehalten werden. Die zugehörigen Kurven heißen Isobare, Isochore, Isotherme und Adiabate.',
  ),
  ottoFolge: fw(
    'Der ideale Otto-Prozess ist ein Kreisprozess aus zwei Adiabaten und zwei Isochoren. Im p-V-Diagramm verlaufen die Isochoren senkrecht.',
  ),
} as const

const wirkungsgrad: Topic['generate'] = mixedVariants(
  val({
    key: 'wg-dampfturbine-carnot',
    q: 'Eine Dampfturbine arbeitet mit Frischdampf der Temperatur 850 K und gibt ihre Abwärme an Kühlwasser der Temperatur 310 K ab. Welchen Wirkungsgrad hätte eine ideale Carnot-Maschine zwischen diesen beiden Temperaturen? Gib das Ergebnis in Prozent an.',
    value: 63.5,
    unit: '%',
    eps: 0.3,
    explanation:
      'Es ist η = 1 − T_k/T_w = 1 − 310 K / 850 K = 1 − 0,3647 = 0,6353, also 63,5 %. Reale Dampfkraftwerke erreichen deutlich weniger, etwa 40 bis 45 %, weil Reibung, Strömungsverluste und Wärmeverluste hinzukommen; der Carnot-Wert ist die obere Grenze.',
    fachwissen: FW_WG.carnot,
  }),
  val({
    key: 'wg-freibad-waermepumpe',
    q: 'Ein Freibad wird mit einer Wärmepumpe beheizt, die Wärme aus dem Grundwasser (285 K) entnimmt und das Beckenwasser (300 K) erwärmt. Wie groß ist die höchstmögliche Leistungszahl einer solchen Wärmepumpe?',
    value: 20,
    unit: '',
    eps: 0.2,
    explanation:
      'Im Idealfall ist ε = T_w/(T_w − T_k) = 300 K / (300 K − 285 K) = 300/15 = 20. Wegen des kleinen Temperaturunterschieds ist die Grenze hoch: Pro 1 J Arbeit könnte die Pumpe bis zu 20 J Heizwärme liefern. Reale Anlagen erreichen davon nur einen Teil, etwa die Hälfte.',
    fachwissen: FW_WG.wp,
  }),
  val({
    key: 'wg-eishalle-kaeltemaschine',
    q: 'In einer Eishalle wird die Eisfläche auf 265 K gehalten, die Umgebung hat 295 K. Eine ideale Kältemaschine entzieht der Eisfläche Wärme und gibt sie an die Umgebung ab. Wie groß ist ihre Leistungszahl (Wärme je aufgewendeter Arbeit)?',
    value: 8.83,
    unit: '',
    eps: 0.1,
    explanation:
      'Für die ideale Kältemaschine gilt ε = T_k/(T_w − T_k) = 265 K / (295 K − 265 K) = 265/30 ≈ 8,83. Pro 1 J Antriebsarbeit können im Idealfall 8,8 J Wärme aus der Eisfläche abgeführt werden; je kälter das Eis sein soll, desto kleiner wird ε.',
    fachwissen: FW_WG.km,
  }),
  val({
    key: 'wg-kreisprozess-arbeit',
    q: 'Ein Gas durchläuft im p-V-Diagramm einen Kreisprozess mit den Zuständen A (2 L | 100 kPa), B (2 L | 300 kPa), C (5 L | 300 kPa) und D (5 L | 100 kPa) in dieser Reihenfolge. Wie groß ist die Nettoarbeit, die das Gas pro Umlauf an der Umgebung verrichtet? Gib das Ergebnis in J an.',
    value: 600,
    unit: 'J',
    eps: 6,
    explanation:
      'Der Umlauf A → B → C → D → A schließt ein Rechteck ein: Breite ΔV = 5 L − 2 L = 3 L, Höhe Δp = 300 kPa − 100 kPa = 200 kPa. Die Fläche ist 3 L · 200 kPa = 600 J. Der Zyklus läuft im Uhrzeigersinn, daher gibt das Gas diese Nettoarbeit ab: Oben (Expansion bei 300 kPa) verrichtet es 900 J, unten (Kompression bei 100 kPa) muss man nur 300 J aufwenden.',
    fachwissen: FW_WG.zyklus,
  }),
  draw({
    key: 'wg-kreisprozess-zeichnen',
    q: 'Ein Gas durchläuft einen Kreisprozess: Von A (V = 2 L, p = 100 kPa) steigt der Druck bei konstantem Volumen auf 300 kPa (B), danach dehnt sich das Gas bei konstantem Druck auf 5 L aus (C). Dann sinkt der Druck bei konstantem Volumen auf 100 kPa (D), und bei konstantem Druck kehrt das Gas nach A zurück. Zeichne den Kreisprozess ins p-V-Diagramm (x-Achse: Volumen in L, y-Achse: Druck in 100 kPa).',
    xMax: 7,
    yMax: 4,
    fixed: [{ x: 2, y: 1, label: 'A' }],
    segments: [
      [
        [2, 1],
        [2, 3],
      ],
      [
        [2, 3],
        [5, 3],
      ],
      [
        [5, 3],
        [5, 1],
      ],
      [
        [5, 1],
        [2, 1],
      ],
    ],
    solution: 'Rechteck mit den Ecken (2 | 1), (2 | 3), (5 | 3) und (5 | 1)',
    explanation:
      'Konstantes Volumen sind senkrechte, konstanter Druck waagerechte Strecken. Der Zyklus ergibt ein Rechteck mit den Ecken A (2 | 1), B (2 | 3), C (5 | 3), D (5 | 1). Seine Fläche, 3 Kästchen breit und 2 hoch, entspricht 6 Kästchen zu je 1 L · 100 kPa = 100 J, also 600 J Nettoarbeit; der Umlauf geht im Uhrzeigersinn.',
    fachwissen: FW_WG.zyklus,
    instruction: 'Wähle das Streckenwerkzeug und ziehe die vier Strecken des Kreisprozesses:',
  }),
  val({
    key: 'wg-otto-wirkungsgrad',
    q: 'Ein idealer Otto-Motor (Luft, κ = 1,4) hat das Verdichtungsverhältnis ε = V_max/V_min = 9. Berechne den Wirkungsgrad des idealen Otto-Prozesses. Gib das Ergebnis in Prozent an.',
    value: 58.5,
    unit: '%',
    eps: 0.4,
    explanation:
      'Es ist η = 1 − 1/ε^(κ−1) = 1 − 1/9^0,4. Mit 9^0,4 ≈ 2,408 folgt η = 1 − 0,415 ≈ 0,585, also 58,5 %. Reale Ottomotoren erreichen etwa 30 bis 35 %; zu den Unterschieden tragen Reibung, Wärmeverluste an die Zylinderwand und das nicht ideale Gas bei.',
    fachwissen: FW_WG.otto,
  }),
  val({
    key: 'wg-stirling-leistung',
    q: 'Ein Stirling-Motor nimmt pro Zyklus bei hoher Temperatur die Wärme 52 J auf und gibt bei niedriger Temperatur 39 J ab. Er läuft mit 600 Umdrehungen pro Minute, ein Zyklus je Umdrehung. Welche mechanische Leistung gibt er ab? Gib das Ergebnis in W an.',
    value: 130,
    unit: 'W',
    eps: 1.5,
    explanation:
      'Die Nettoarbeit pro Zyklus ist W_netto = Q_zu − Q_ab = 52 J − 39 J = 13 J. Bei 600 Umdrehungen pro Minute sind das f = 10 Zyklen je Sekunde, also P = 13 J · 10 s⁻¹ = 130 W. Der Wirkungsgrad dieses Motors beträgt 13/52 = 25 %.',
    fachwissen: FW_WG.stirling,
  }),
  numline({
    key: 'wg-carnot-achse',
    q: 'Vier ideale Carnot-Maschinen haben dieselbe Wärmesenke von 300 K. Die Temperatur der Wärmequelle beträgt 400 K, 500 K, 750 K bzw. 1500 K. Platziere den Wirkungsgrad jeder Maschine auf der Achse (in Prozent).',
    min: 0,
    max: 100,
    step: 10,
    snap: 5,
    tolerance: 2.5,
    labelEvery: 5,
    items: [
      { id: 'q400', label: '400 K', value: 25 },
      { id: 'q500', label: '500 K', value: 40 },
      { id: 'q750', label: '750 K', value: 60 },
      { id: 'q1500', label: '1500 K', value: 80 },
    ],
    explanation:
      'Es ist η = 1 − 300 K/T_w: für 400 K gilt 1 − 0,75 = 25 %, für 500 K 1 − 0,60 = 40 %, für 750 K 1 − 0,40 = 60 % und für 1 500 K 1 − 0,20 = 80 %. Der Wirkungsgrad wächst mit T_w, aber immer langsamer; 100 % wären nur bei T_k = 0 K erreichbar.',
    fachwissen: FW_WG.achse,
  }),
  mc({
    key: 'wg-arbeitsgas-unabhaengig',
    q: 'Zwei ideale Carnot-Maschinen arbeiten zwischen denselben Temperaturen 600 K und 300 K, die eine mit Helium, die andere mit Luft als Arbeitsgas. Was gilt für ihre Wirkungsgrade?',
    correct: 'Beide haben den Wirkungsgrad 50 %; er hängt nur von den beiden Temperaturen ab, nicht vom Arbeitsgas.',
    wrong: [
      'Die Heliummaschine ist besser, weil einatomige Gase je Teilchen weniger Energie speichern und verlieren.',
      'Die Luftmaschine ist besser, weil zweiatomige Moleküle mehr Freiheitsgrade und mehr nutzbare Energie haben.',
      'Der Unterschied hängt von der Gasmenge ab: Mehr Gas im Zylinder erlaubt einen höheren Wirkungsgrad.',
    ],
    explanation:
      'Für den Carnot-Prozess gilt η = 1 − T_k/T_w = 1 − 300/600 = 50 %, unabhängig von der Gasart und der Gasmenge. Verschieden sind nur die Zustandsverläufe (z. B. die Adiabaten mit κ = 5/3 bzw. 1,4) und die Arbeit je Zyklus, nicht aber das Verhältnis aus Arbeit und zugeführter Wärme.',
    fachwissen: FW_WG.gasunabhaengig,
  }),
  mc({
    key: 'wg-herstellerangabe',
    q: 'Ein Hersteller gibt für eine Wärmekraftmaschine an, sie arbeite zwischen 500 K (Wärmequelle) und 300 K (Wärmesenke) mit dem Wirkungsgrad 45 %. Wie ist diese Angabe zu beurteilen?',
    correct: 'Unmöglich: Zwischen diesen beiden Temperaturen sind höchstens 40 % erreichbar.',
    wrong: [
      'Möglich, solange der Wirkungsgrad unter 100 % bleibt, so wie es die Energieerhaltung verlangt.',
      'Möglich, wenn die Maschine besonders gut gedämmt ist und die Reibung vollständig vermieden wird.',
      'Unmöglich, weil kein reales Verfahren mehr als 30 % erreicht, egal bei welchen Temperaturen.',
    ],
    explanation:
      'Der größtmögliche Wirkungsgrad ist der Carnot-Wert η = 1 − 300 K / 500 K = 40 %. Eine Maschine mit 45 % würde dem 2. Hauptsatz widersprechen. Die Grenze 100 % aus der Energieerhaltung ist viel zu großzügig, und eine feste Obergrenze von 30 % für alle Verfahren gibt es nicht.',
    fachwissen: FW_WG.carnot,
  }),
  mc({
    key: 'wg-gewaechshaus-leistungszahl',
    q: 'Eine ideale Wärmepumpe hält ein Gewächshaus auf 293 K. Einmal beträgt die Außentemperatur 268 K, ein andermal 278 K. Was gilt für die Leistungszahl der Wärmepumpe?',
    correct: 'Sie ist bei 278 K größer, weil der Temperaturunterschied zwischen innen und außen dann kleiner ist.',
    wrong: [
      'Sie ist bei 268 K Außentemperatur größer, weil die Wärme aus der kälteren Umgebung besser nach innen fließt.',
      'Sie ist bei beiden Außentemperaturen gleich, weil die Temperatur im Gewächshaus dieselbe bleibt.',
      'Sie ist bei 278 K Außentemperatur kleiner, weil dann weniger Wärme in der Außenluft gespeichert ist.',
    ],
    explanation:
      'Die ideale Leistungszahl ist ε = T_w/(T_w − T_k). Bei 268 K ist sie 293/25 ≈ 11,7, bei 278 K ist sie 293/15 ≈ 19,5. Der Nenner wird bei der wärmeren Außenluft kleiner, ε also größer: Je kleiner der Temperaturhub, desto weniger Arbeit braucht man je Heizwärme.',
    fachwissen: FW_WG.gewaechshaus,
  }),
  multi({
    key: 'wg-kreisprozess-aussagen',
    q: 'Welche Aussagen zu einem Kreisprozess eines idealen Gases, der im p-V-Diagramm im Uhrzeigersinn durchlaufen wird, sind richtig?',
    correct: [
      'Nach einem vollen Umlauf ist die Änderung der inneren Energie null.',
      'Die umschlossene Fläche ist die pro Umlauf vom Gas abgegebene Nettoarbeit.',
      'Die abgegebene Nettoarbeit ist gleich Q_zu − Q_ab (Beträge).',
    ],
    wrong: [
      'Die Nettoarbeit ist null, weil Anfangs- und Endzustand gleich sind.',
      'Die abgegebene Wärme Q_ab ist null, weil alle zugeführte Wärme in Arbeit umgesetzt wird.',
    ],
    explanation:
      'Beim Rückkehren in den Ausgangszustand ist ΔU = 0, daher gilt Q_zu − Q_ab = W_netto. Die Nettoarbeit ist die umschlossene Fläche und nicht null: Die Gleichheit der Zustände betrifft nur U und T, nicht die Wege. Q_ab = 0 wäre ein Perpetuum mobile 2. Art und ist nach dem 2. Hauptsatz unmöglich.',
    fachwissen: FW_WG.umlauf,
  }),
  multi({
    key: 'wg-massnahmen-wirkungsgrad',
    q: 'Welche Maßnahmen erhöhen den größtmöglichen Wirkungsgrad (Carnot-Wert) einer Wärmekraftmaschine?',
    correct: [
      'Die Temperatur der Wärmequelle erhöhen, die der Wärmesenke gleich lassen.',
      'Die Temperatur der Wärmesenke senken, die der Wärmequelle gleich lassen.',
      'Das Verhältnis T_k/T_w verkleinern.',
    ],
    wrong: [
      'Das Volumen des Zylinders vergrößern und alle Temperaturen gleich lassen.',
      'Die Zahl der Arbeitszyklen pro Sekunde erhöhen und alle Temperaturen gleich lassen.',
    ],
    explanation:
      'Der Carnot-Wert η = 1 − T_k/T_w wird größer, wenn T_k/T_w kleiner wird: durch eine heißere Quelle, eine kältere Senke oder beides. Zylindervolumen und Drehzahl ändern Leistung und Arbeit pro Zyklus, aber nicht das Verhältnis der Temperaturen.',
    fachwissen: FW_WG.massnahmen,
  }),
  pairs({
    key: 'wg-teilprozesse',
    q: 'Ordne jedem Kreisprozess die Teilprozesse zu, aus denen er besteht.',
    pairs: [
      ['Carnot-Prozess', 'zwei Isothermen und zwei Adiabaten'],
      ['Stirling-Prozess', 'zwei Isothermen und zwei Isochoren'],
      ['idealer Otto-Prozess', 'zwei Adiabaten und zwei Isochoren'],
      ['idealer Diesel-Prozess', 'zwei Adiabaten, eine Isobare und eine Isochore'],
    ],
    extra: 'zwei Isobaren und zwei Isochoren',
    explanation:
      'Der Carnot-Prozess wechselt zwischen zwei Temperaturen auf Isothermen und verbindet sie mit zwei Adiabaten. Beim Stirling-Prozess ersetzen zwei Isochoren die Adiabaten. Der Otto-Prozess hat zwei Adiabaten und zwei Isochoren (Zündung und Auspuffen bei festem Volumen), der Diesel-Prozess statt der oberen Isochore eine Isobare (Wärmezufuhr bei gleichem Druck). Zwei Isobaren und zwei Isochoren ergäben einen rechteckigen Zyklus, der keinem dieser Prozesse entspricht.',
    fachwissen: FW_WG.teilprozesse,
  }),
  sort({
    key: 'wg-otto-reihenfolge',
    q: 'Ordne die vier Teilprozesse des idealen Otto-Prozesses in der Reihenfolge, in der das Gas sie durchläuft. Der Zyklus beginnt im Zustand mit dem größten Volumen vor der Verdichtung.',
    labels: [
      'adiabatische Verdichtung',
      'isochore Wärmezufuhr (Zündung)',
      'adiabatische Expansion (Arbeitstakt)',
      'isochore Wärmeabfuhr (Auspuffen)',
    ],
    explanation:
      'Zuerst wird das Gas adiabatisch verdichtet, Volumen und Druck ändern sich. Bei kleinstem Volumen wird durch die Zündung Wärme zugeführt, sodass der Druck stark steigt (Isochore). Danach dehnt sich das heiße Gas adiabatisch aus und verrichtet Arbeit. Zum Schluss sinkt der Druck bei größtem Volumen wieder auf den Anfangswert, indem Wärme abgeführt wird.',
    fachwissen: FW_WG.ottoFolge,
  }),
)

// ─── Szenario-Gruppen und Export ──────────────────────────────────────────────

/**
 * Szenario-Gruppen (Regel 0c): Aufgaben desselben Szenarios teilen eine Content-Identität
 * (contentIds), damit höchstens eine davon in einer Runde vorkommt (uniqueRound.taskContentIds).
 * Die dedupeKeys bleiben verschieden. Jedes Thema behält danach mindestens 12 unabhängige Identitäten.
 */
const SCENARIO_GROUPS: Record<string, string> = {
  // gas: dieselbe Sauerstoffflasche (Stoffmenge und Entnahme)
  'gas-flasche-stoffmenge': 'szenario-gas-flasche',
  'gas-flasche-entnahme': 'szenario-gas-flasche',
  // hs1: Zylinder mit Heizspirale bei 200 kPa (Rechnen und Zeichnen)
  'h1-isobare-arbeit': 'szenario-h1-isobar',
  'h1-isobare-zeichnen': 'szenario-h1-isobar',
  // hs2: Wärmeübergang 600 J auf ein Reservoir mit 300 K
  'h2-waermebruecke-gesamt': 'szenario-h2-waermebruecke',
  'h2-waermebruecke-achse': 'szenario-h2-waermebruecke',
  // hs2: Entropie des Meeres beim Schiffsantrieb
  'h2-meer-entropie': 'szenario-h2-meer',
  'h2-meer-schiff': 'szenario-h2-meer',
  // prozess: isotherme Expansion von Stickstoff im Wärmebad
  'pr-stickstoff-isotherm': 'szenario-pr-isotherm',
  'pr-isotherm-energiequelle': 'szenario-pr-isotherm',
  // hs1: Zustandsgröße gegen Prozessgröße (ΔU wegunabhängig, W und Q wegabhängig)
  'h1-wegabhaengigkeit': 'szenario-h1-zustand',
  'h1-zustandsgroessen': 'szenario-h1-zustand',
  // wirkungsgrad: rechteckiger Kreisprozess (Nettoarbeit und Zeichnen)
  'wg-kreisprozess-arbeit': 'szenario-wg-rechteck',
  'wg-kreisprozess-zeichnen': 'szenario-wg-rechteck',
  // wirkungsgrad: Carnot-Wirkungsgrad aus zwei Temperaturen (Rechnen und Achse)
  'wg-dampfturbine-carnot': 'szenario-wg-carnot',
  'wg-carnot-achse': 'szenario-wg-carnot',
}

const withScenarioGroups =
  (gen: Topic['generate']): Topic['generate'] =>
  (rng) => {
    const task = gen(rng)
    const short = task.dedupeKey?.startsWith(KEY) ? task.dedupeKey.slice(KEY.length) : undefined
    const group = short ? SCENARIO_GROUPS[short] : undefined
    return group ? { ...task, contentIds: [...(task.contentIds ?? []), `${KEY}${group}`] } : task
  }

export const PHYSIK_J12LK_LB7_NEU_GENERATORS: Record<string, Topic['generate']> = {
  'ph-j12lk-lb7-gas': withScenarioGroups(gas),
  'ph-j12lk-lb7-hs1': withScenarioGroups(hs1),
  'ph-j12lk-lb7-hs2': withScenarioGroups(hs2),
  'ph-j12lk-lb7-prozess': withScenarioGroups(prozess),
  'ph-j12lk-lb7-wirkungsgrad': withScenarioGroups(wirkungsgrad),
}
