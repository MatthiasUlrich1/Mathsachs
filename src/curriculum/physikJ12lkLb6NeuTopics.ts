/**
 * Physik Gymnasium Sachsen, JGS 12 Leistungskurs, Lernbereich 6: Eigenschaften der Atomkerne.
 * Neu-Aufgabenbanken für bisher leere Themen (händisch formuliert; neu: true / released: false,
 * nur für Prüfer und Entwickler sichtbar).
 *
 * Diese Datei liefert Generatoren für alle IDs in PHYSIK_J12LK_LB6_NEU_TOPIC_IDS:
 *
 *   - ph-j12lk-lb6-aufbau      Aufbau der Kerne: Nuklidschreibweise, Isotope/Isobare/Isotone, Kernradius r₀·A^(1/3),
 *                              Kerndichte, Neutronenstern, Coulomb-Energie, Kernkraft und Sättigung, N-Z-Diagramm
 *   - ph-j12lk-lb6-zerfall     Zerfallsarten mit Gleichungen (α, β⁻, β⁺, Elektroneneinfang, γ), Q-Werte aus Atommassen,
 *                              Zerfallsreihen lesen (Ra-223 bis Pb-207) und im N-Z-Diagramm zeichnen
 *   - ph-j12lk-lb6-halbwert    Halbwertszeit aus Messreihe mit ln-Darstellung, Fehlerquellen, Datierung mit K-Ar und U-Pb
 *   - ph-j12lk-lb6-spaltung    Spaltung und Fusion quantitativ: Q-Werte aus Massen und Bindungsenergie, Neutronenbilanz,
 *                              Multiplikationsfaktor, Moderation, pp-Kette und Energiebilanz der Sonne
 *   - ph-j12lk-lb6-aktivitaet  Aktivität A = λ·N (Ableitung, Tangente), spezifische Aktivität, Nachbildung
 *                              (Mutter-Tochter-Gleichgewicht) qualitativ
 *
 * Handgeschriebene Geschwister (physik12lk.ts, laut Gliederung im selben Lernbereich):
 * ph-j12lk-lb6-kerne (Eigenschaften der Atomkerne) und ph-j12lk-lb6-bindung (Bindungsenergie, Einblick;
 * derselbe Generator wie kerne). Diese Fragen kommen hier nicht vor.
 *
 * Abgrenzung (nur gelesen, nichts geändert):
 * - Grundkurs-Gegenstück: physikJ12gkLb4NeuTopics.ts (zerfall, halbwert, arten, spaltung, kernhuelle). Dort verbraucht
 *   und hier NICHT wiederholt: C-14, Co-60, Am-241, P-32, Sr-90, Rn-222, Ra-226, Th-232- und U-238-Reihe, N-13, Fe-56,
 *   Radius von Fe-56, Kerndichte 2,3·10¹⁷ kg/m³ als Würfel, He-4-Bindungsenergie, D-T-Fusion, U-235 mit 0,215 u,
 *   200 MeV je Spaltung, Tc-99m. Hier andere Nuklide (Pb-208, Ca-48, Sn, Po-210, Na-22, Be-7, S-35, Rn-220,
 *   K-40, Ir-192, Kr-85, H-3, Ba/Kr/Xe/Sr-Spaltprodukte, Ra-223-Kette) und LK-Tiefe: Herleitung, Ableitung,
 *   ln-Auswertung, Atommassen mit Elektronenbilanz, gegebene Datierungsformeln.
 * - Sek I: physikK9Lb2NeuTopics.ts (Kernreaktor-Bauteile, Wirkungsgrade), K9 LB1 bis LB4 und LBW (Zählrohr, Strahlung).
 * - Innerhalb der Oberstufe: physikJ12lkLb5NeuTopics.ts (Atomhülle) bleibt getrennt.
 *
 * Konventionen:
 * - 1 u = 931,5 MeV/c², Massen in u sind Atommassen; m_e·c² = 0,511 MeV, h·c = 1240 eV·nm,
 *   e = 1,602·10⁻¹⁹ C, k·e² = 1,44 MeV·fm, N_A = 6,022·10²³ 1/mol, 1 a = 3,156·10⁷ s.
 *   Zehnerpotenzen stehen in der Aufgabe oder in der Einheit (z. B. „in 10¹⁷ kg/m³“), Eingaben ohne Exponenten.
 * - Diagramm-Aufgaben nennen die Achsen und die Einheit eines Kästchens (das Gitter beschriftet die Achsen nur mit x und y).
 * - Fachwissen vor dem Prüfen nennt nie die Antwort (nur Formeln, Begriffe, Denkhilfen); die Erklärung nach dem Prüfen
 *   darf alles nennen.
 * - Szenario-Gruppen (SCENARIO_GROUPS, Regel 0c): Aufgaben mit demselben Datensatz teilen eine Content-Identität;
 *   jedes Thema behält mindestens 12 unabhängige Identitäten.
 *
 * Regeln (docs/PHYSIK-GYM-AUSBAU-PLAN.md, physik-agent-regeln, physik-content-auftrag-p6.md):
 * - Alles bleibt neu: true / released: false; freigegebene Generatoren werden nicht angefasst.
 *   HAND_WRITTEN gewinnt bei Überschneidung.
 * - Mindestens 12 unabhängige Identitäten je Thema, eigener dedupeKey je Aufgabe (Präfix ph:j12lkn:),
 *   Einfachauswahl höchstens 35 %, Rechnen höchstens 50 %.
 * - Prüfen: npx vitest run physikNeuQuality -t "J12LK LB6:"
 */
import type { Rng } from '../lib/rng'
import type { CoordinateScene } from '../lib/coordinateScene'
import {
  barChartTask,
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

export const PHYSIK_J12LK_LB6_NEU_TOPIC_IDS: readonly string[] = [
  'ph-j12lk-lb6-aufbau',
  'ph-j12lk-lb6-zerfall',
  'ph-j12lk-lb6-halbwert',
  'ph-j12lk-lb6-spaltung',
  'ph-j12lk-lb6-aktivitaet',
]

// ─── Hilfsfunktionen (nur in dieser Datei) ───────────────────────────────────

const K = 'ph:j12lkn:lb6-'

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
  cell?: number
}

/** Strecken in ein Diagramm zeichnen (Endpunkte auf Gitterpunkten). */
const drawSeg =
  (o: DrawSegInput): Gen =>
  () => {
    const solutionScene: CoordinateScene = {
      xRange: [0, o.xMax],
      yRange: [0, o.yMax],
      cellSize: o.cell ?? 30,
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

// ─── 1) Aufbau der Kerne ─────────────────────────────────────────────────────

const FW_AU = {
  radius: fw(
    'Für den Radius eines Kerns mit der Nukleonenzahl A gilt näherungsweise r = r₀·A^(1/3) mit r₀ = 1,2 fm (1 fm = 10⁻¹⁵ m). Die dritte Wurzel bestimmt man mit dem Taschenrechner.',
  ),
  radiusSkala: fw(
    'Der Kernradius wächst nicht proportional zur Nukleonenzahl, sondern mit deren dritter Wurzel. Auf der Zahlengeraden wird jede Marke auf den berechneten Radius in fm gezogen.',
  ),
  stern: fw(
    'Aus Masse M und Dichte ρ folgt das Volumen V = M/ρ. Für eine Kugel gilt V = (4/3)·π·R³.',
  ),
  coulomb: fw(
    'Die elektrische Energie einer gleichmäßig geladenen Kugel wächst mit dem Quadrat der Gesamtladung und nimmt mit dem Radius ab. Beim Kern ist die Gesamtladung Z·e; Energien dieser Größe gibt man in MeV an.',
  ),
  dichte: fw(
    'Dichte ist Masse durch Volumen. Ein Kern mit A Nukleonen hat näherungsweise die Masse A·m_u und das Volumen einer Kugel mit dem Radius r.',
  ),
  dichteFolge: fw(
    'Die Dichte ist der Quotient aus Masse und Volumen. Die Masse eines Kerns ist in guter Näherung proportional zur Nukleonenzahl A.',
  ),
  neutronen: fw(
    'Die Kernkraft ist anziehend und hat nur sehr kurze Reichweite; die Coulomb-Kraft zwischen Protonen ist abstoßend und reicht weit. Beide Kräfte wachsen deshalb unterschiedlich mit der Größe des Kerns.',
  ),
  stabil: fw(
    'Im N-Z-Diagramm liegen die stabilen Kerne in einem schmalen Band, dem Stabilitätstal. Die Anordnung der Nukleonen in Schalen macht manche Kerne besonders stabil.',
  ),
  begriffe: fw(
    'Nuklide unterscheidet man durch Protonenzahl Z, Neutronenzahl N und Nukleonenzahl A = Z + N. Je nachdem, welche dieser Zahlen übereinstimmt, sprechen Physiker von verschiedenen Gruppen von Nukliden.',
  ),
  skalierung: fw(
    'Die Kernkraft wirkt nur zwischen Nachbarn, die Coulomb-Kraft zwischen allen Protonenpaaren. Skalierungsfragen beantwortet man, indem man überlegt, wie eine Größe von Z oder A abhängt, wenn man den Kern vergrößert.',
  ),
  ueberschuss: fw(
    'Aus A = Z + N folgt N = A − Z. Der Neutronenüberschuss N − Z ist die Differenz aus Neutronen- und Protonenzahl.',
  ),
  ueberschussSn: fw(
    'Der Neutronenüberschuss N − Z ist die Differenz aus Neutronen- und Protonenzahl. Bei einem Element ist Z fest, seine Isotope unterscheiden sich in N.',
  ),
  isobare: fw(
    'In einem N-Z-Diagramm ist jedes Nuklid ein Feld; die Neutronenzahl folgt aus N = A − Z. Nuklide mit gleicher Nukleonenzahl haben eine gemeinsame Eigenschaft im Diagramm.',
  ),
  isotop: fw(
    'Die Nuklidbezeichnung nennt den Elementnamen und die Nukleonenzahl A. Die Protonenzahl legt das Element fest.',
  ),
  magisch: fw(
    'Im Schalenmodell besetzen Protonen und Neutronen getrennte Energieschalen, ähnlich wie Elektronen in der Hülle. Nach einer vollständig gefüllten Schale folgt eine größere Energielücke zur nächsten Schale.',
  ),
  isotone: fw(
    'Aus A = Z + N folgt N = A − Z. Im N-Z-Diagramm liegt jedes Nuklid auf dem Feld, dessen waagerechter Wert die Neutronenzahl und dessen senkrechter Wert die Protonenzahl angibt.',
  ),
} as const

const aufbau: Topic['generate'] = mixedVariants(
  val({
    key: 'au-val-pb-radius',
    q: 'Der Kern des Bleiisotops Pb-208 hat die Nukleonenzahl A = 208. Berechne seinen Radius. Gib das Ergebnis in fm an (1 fm = 10⁻¹⁵ m).',
    value: 7.11,
    unit: 'fm',
    eps: 0.05,
    explanation:
      'Es ist ∛208 ≈ 5,93 und damit r = 1,2 fm · 5,93 ≈ 7,11 fm. Der Durchmesser von etwa 14 fm ist rund 20 000-mal kleiner als der Atomdurchmesser von etwa 0,3 nm; fast die ganze Masse des Atoms sitzt in diesem winzigen Kern.',
    fachwissen: FW_AU.radius,
  }),
  nl({
    key: 'au-nl-radien',
    q: 'Ordne drei Kernen ihren Radius zu: Li-7, Ca-40 und Sn-120. Verwende r = r₀·A^(1/3) mit r₀ = 1,2 fm.',
    min: 0,
    max: 8,
    step: 1,
    labelEvery: 1,
    snap: 0.1,
    tolerance: 0.3,
    items: [
      { id: 'a', label: 'Li-7', value: 2.3 },
      { id: 'b', label: 'Ca-40', value: 4.1 },
      { id: 'c', label: 'Sn-120', value: 5.9 },
    ],
    solution: 'Li-7: 2,3 fm; Ca-40: 4,1 fm; Sn-120: 5,9 fm',
    explanation:
      'Es ist ∛7 ≈ 1,91 und damit r ≈ 2,3 fm; ∛40 ≈ 3,42 ergibt 4,1 fm; ∛120 ≈ 4,93 ergibt 5,9 fm. Die Nukleonenzahl steigt von 7 auf 120, also auf das 17-Fache, der Radius aber nur auf das 2,6-Fache.',
    fachwissen: FW_AU.radiusSkala,
    instruction: 'Ziehe jeden Kern auf seinen Radius (in fm):',
  }),
  val({
    key: 'au-val-neutronenstern',
    q: 'Ein Neutronenstern besteht fast nur aus Kernmaterie mit der Dichte 2,3·10¹⁷ kg/m³. Er hat die Masse 2,8·10³⁰ kg (etwa 1,4 Sonnenmassen) und ist näherungsweise kugelförmig. Berechne seinen Radius. Gib das Ergebnis in km an.',
    value: 14.3,
    unit: 'km',
    eps: 0.2,
    explanation:
      'Das Volumen ist V = M/ρ = 2,8·10³⁰ kg / 2,3·10¹⁷ kg/m³ ≈ 1,22·10¹³ m³. Aus V = (4/3)·π·R³ folgt R = ∛(3V/(4π)) ≈ ∛(2,91·10¹² m³) ≈ 1,43·10⁴ m ≈ 14,3 km. Die Masse von anderthalb Sonnen steckt also in einer Kugel von der Ausdehnung einer Großstadt.',
    fachwissen: FW_AU.stern,
  }),
  val({
    key: 'au-val-coulomb-pb',
    q: 'Gleichmäßig über eine Kugel verteilte Ladung Z·e hat die elektrische Energie E = (3/5)·Z²·(k·e²)/R. Dabei ist k·e² = 1,44 MeV·fm. Berechne E für Pb-208 (Z = 82) mit dem Radius R = 1,2 fm · A^(1/3). Gib das Ergebnis in MeV an.',
    value: 817,
    unit: 'MeV',
    eps: 8,
    explanation:
      'Mit R = 1,2 fm · 5,93 = 7,11 fm ergibt sich E = 0,6 · 82² · 1,44 MeV·fm / 7,11 fm = 0,6 · 6 724 · 0,2025 MeV ≈ 817 MeV. Diese Abstoßungsenergie ist enorm. Die Kernkraft muss sie durch ihre anziehende Wirkung weit übertreffen, sonst wäre der Kern nicht gebunden.',
    fachwissen: FW_AU.coulomb,
  }),
  val({
    key: 'au-val-kerndichte-al',
    q: 'Der Kern von Al-27 hat die Nukleonenzahl A = 27 und den Radius r = r₀·A^(1/3) mit r₀ = 1,2 fm. Ein Nukleon hat im Mittel die Masse m_u = 1,66·10⁻²⁷ kg. Berechne die mittlere Dichte dieses Kerns. Gib das Ergebnis in 10¹⁷ kg/m³ an.',
    value: 2.29,
    unit: '·10¹⁷ kg/m³',
    eps: 0.03,
    explanation:
      'Wegen ∛27 = 3 ist r = 3,6 fm und V = (4/3)·π·(3,6·10⁻¹⁵ m)³ ≈ 1,95·10⁻⁴³ m³. Die Masse ist 27 · 1,66·10⁻²⁷ kg ≈ 4,48·10⁻²⁶ kg. Damit ist ρ ≈ 2,29·10¹⁷ kg/m³. Allgemein kürzt sich A heraus: ρ = 3·m_u/(4π·r₀³).',
    fachwissen: FW_AU.dichte,
  }),
  mc({
    key: 'au-mc-dichte-unabhaengig',
    q: 'Messungen zeigen, dass der Radius von Atomkernen mit A^(1/3) wächst. Was folgt daraus für die Dichte der Kernmaterie verschiedener Kerne?',
    correct: 'Sie ist bei fast allen Kernen gleich, weil das Volumen proportional zur Nukleonenzahl wächst.',
    wrong: [
      'Sie wächst mit A, weil die Kernkraft mit der Nukleonenzahl immer stärker wird.',
      'Sie sinkt mit A, weil die Nukleonen in großen Kernen weiter auseinanderliegen.',
      'Sie hängt von der Protonenzahl ab, weil nur die Protonen zur Masse beitragen.',
    ],
    explanation:
      'Aus r ∝ A^(1/3) folgt für das Volumen V ∝ r³ ∝ A. Die Masse ist ebenfalls proportional zu A, deshalb ist ρ = m/V für alle Kerne nahezu gleich, etwa 2,3·10¹⁷ kg/m³. Das entspricht dem Bild einer Flüssigkeit aus dicht gepackten Nukleonen, die kaum zusammendrückbar ist.',
    fachwissen: FW_AU.dichteFolge,
  }),
  mc({
    key: 'au-mc-neutronenueberschuss',
    q: 'Warum haben stabile schwere Kerne wie Pb-208 mehr Neutronen als Protonen?',
    correct: 'Zusätzliche Neutronen erhöhen die Kernbindung, ohne die elektrische Abstoßung zu vergrößern.',
    wrong: [
      'Neutronen sind schwerer als Protonen und stabilisieren den Kern durch ihre größere Masse.',
      'Die Kernkraft wirkt nur zwischen Neutron und Proton, nicht zwischen gleichartigen Nukleonen.',
      'Neutronen schirmen die Protonen vom elektrischen Feld der Hüllenelektronen ab.',
    ],
    explanation:
      'Die Abstoßung wächst mit der Zahl der Protonenpaare, also etwa mit Z². Neutronen tragen zur anziehenden Kernkraft bei, ohne selbst abzustoßen. Bei schweren Kernen braucht man daher einen Neutronenüberschuss, damit die Anziehung die Abstoßung überwiegt. Die Kernkraft wirkt auch zwischen gleichartigen Nukleonen.',
    fachwissen: FW_AU.neutronen,
  }),
  multi({
    key: 'au-multi-stabilitaet',
    q: 'Welche Aussagen über die stabilen Nuklide in der Nuklidkarte treffen zu?',
    correct: [
      'Bei leichten stabilen Kernen ist die Neutronenzahl etwa gleich der Protonenzahl.',
      'Oberhalb von Z = 83 (Bismut) gibt es keine stabilen Kerne.',
      'Kerne mit gerader Protonen- und gerader Neutronenzahl sind unter den stabilen Nukliden besonders häufig.',
    ],
    wrong: [
      'Mit wachsender Nukleonenzahl nähert sich das Verhältnis N/Z der stabilen Kerne immer mehr dem Wert 1.',
      'Kerne mit ungerader Protonen- und ungerader Neutronenzahl bilden die Mehrheit der stabilen Nuklide.',
      'Alle Isotope eines Elements sind gleich stabil, weil sie dieselbe Protonenzahl haben.',
    ],
    explanation:
      'Stabile leichte Kerne liegen nahe der Linie N = Z, schwere Kerne brauchen Neutronenüberschuss. Oberhalb von Bismut (Z = 83) ist kein Nuklid mehr stabil. Paarung der Nukleonen macht gerade-gerade-Kerne besonders stabil; es gibt nur vier stabile ungerade-ungerade-Kerne (H-2, Li-6, B-10, N-14). Isotope unterscheiden sich stark in ihrer Stabilität.',
    fachwissen: FW_AU.stabil,
  }),
  pairs({
    key: 'au-pairs-nuklidgruppen',
    q: 'Nuklide mit bestimmten gemeinsamen Zahlen haben eigene Namen. Ordne jedem Nuklidpaar den passenden Begriff zu.',
    pairs: [
      ['Ca-40 und Ca-48', 'Isotope: gleiche Protonenzahl, verschiedene Neutronenzahl'],
      ['Ar-40 und Ca-40', 'Isobare: gleiche Nukleonenzahl, verschiedene Protonenzahl'],
      ['K-39 und Ca-40', 'Isotone: gleiche Neutronenzahl, verschiedene Protonenzahl'],
      ['Ir-192 und Ir-192m', 'Kernisomere: gleicher Kern in verschiedenen Energiezuständen'],
    ],
    extra: 'Isotope: gleiche Elektronenzahl in der Hülle, verschiedene Kernladung',
    explanation:
      'Ca-40 (Z = 20, N = 20) und Ca-48 (Z = 20, N = 28) haben dieselbe Protonenzahl. Ar-40 (Z = 18) und Ca-40 haben dieselbe Nukleonenzahl A = 40. K-39 (Z = 19, N = 20) und Ca-40 haben beide 20 Neutronen. Ir-192m ist ein langlebiger angeregter Zustand des Ir-192-Kerns: Z, N und A stimmen überein, nur der Energiezustand unterscheidet sich.',
    fachwissen: FW_AU.begriffe,
  }),
  pairs({
    key: 'au-pairs-skalierung',
    q: 'Wie ändert sich eine Größe beim Übergang zu einem Kern mit mehr Nukleonen? Ordne jeder Größe ihre Abhängigkeit zu.',
    pairs: [
      ['Kernvolumen V', 'wächst proportional zu A'],
      ['Kernradius r', 'wächst proportional zu A^(1/3)'],
      ['Coulomb-Energie aller Protonen (homogene Kugel)', 'wächst proportional zu Z²/A^(1/3)'],
      ['Bindungsenergie durch die Kernkraft (Sättigung)', 'wächst näherungsweise proportional zu A'],
    ],
    extra: 'wächst proportional zu A²',
    explanation:
      'Das Volumen ist proportional zu A, der Radius zur dritten Wurzel daraus. Die Coulomb-Energie ist proportional zu Z²/R, also zu Z²/A^(1/3). Weil die Kernkraft nur zwischen Nachbarn wirkt (Sättigung), wächst ihr Beitrag zur Bindungsenergie nur proportional zu A und nicht wie bei einer Kraft mit großer Reichweite mit A².',
    fachwissen: FW_AU.skalierung,
  }),
  sort({
    key: 'au-sort-ueberschuss',
    q: 'Ordne die Nuklide nach ihrem Neutronenüberschuss N − Z, beginnend mit dem kleinsten. Kernladungszahlen: Ca 20, Sn 50, Pb 82, U 92.',
    labels: ['Ca-40', 'Ca-48', 'Sn-120', 'Pb-208', 'U-238'],
    explanation:
      'Mit N − Z = A − 2Z ergibt sich: Ca-40: 40 − 40 = 0; Ca-48: 48 − 40 = 8; Sn-120: 120 − 100 = 20; Pb-208: 208 − 164 = 44; U-238: 238 − 184 = 54. Der Neutronenüberschuss stabiler Kerne wächst mit der Größe des Kerns.',
    fachwissen: FW_AU.ueberschuss,
  }),
  bars({
    key: 'au-bar-zinn',
    q: 'Zinn (Z = 50) besitzt viele stabile Isotope. Trage im Säulendiagramm den Neutronenüberschuss N − Z der Isotope Sn-112, Sn-116, Sn-120 und Sn-124 ein.',
    categories: ['Sn-112', 'Sn-116', 'Sn-120', 'Sn-124'],
    data: [12, 16, 20, 24],
    yMax: 28,
    step: 4,
    yLabel: 'N − Z',
    explanation:
      'Es ist N = A − 50 und damit N − Z = A − 100: Sn-112 hat 62 Neutronen (Überschuss 12), Sn-116 hat 66 (16), Sn-120 hat 70 (20) und Sn-124 hat 74 (24). Die Isotope eines Elements unterscheiden sich nur in der Neutronenzahl.',
    fachwissen: FW_AU.ueberschussSn,
  }),
  click({
    key: 'au-click-isobare',
    q: 'Markiere im N-Z-Diagramm alle drei Isobare mit A = 15 aus der Liste C-15 (Z = 6), N-15 (Z = 7) und O-15 (Z = 8). Waagerechte Achse x: Neutronenzahl N, senkrechte Achse y: Protonenzahl Z; ein Kästchen entspricht je 1.',
    targets: [
      [9, 6],
      [8, 7],
      [7, 8],
    ],
    xMax: 12,
    yMax: 12,
    solution: 'C-15: (9 | 6); N-15: (8 | 7); O-15: (7 | 8)',
    explanation:
      'Mit N = A − Z ergibt sich C-15: N = 9, N-15: N = 8 und O-15: N = 7. Die Punkte (9|6), (8|7) und (7|8) liegen auf einer fallenden Geraden mit N + Z = 15. Isobare liegen im N-Z-Diagramm immer auf einer solchen Diagonalen.',
    fachwissen: FW_AU.isobare,
  }),
  click({
    key: 'au-click-ne22',
    q: 'Das Nuklid Ne-20 ist im N-Z-Diagramm markiert. Markiere das Nuklid Ne-22 (Neon hat die Protonenzahl Z = 10). Waagerechte Achse x: Neutronenzahl N, senkrechte Achse y: Protonenzahl Z; ein Kästchen entspricht je 1.',
    targets: [[12, 10]],
    xMax: 14,
    yMax: 14,
    markers: [{ x: 10, y: 10, label: 'Ne-20', color: '#1565c0' }],
    solution: '(12 | 10)',
    explanation:
      'Ne-22 hat wie Ne-20 die Protonenzahl 10, aber N = 22 − 10 = 12 Neutronen. Es liegt im Diagramm waagerecht zwei Kästchen rechts von Ne-20 im Punkt (12|10). Isotope eines Elements liegen auf einer waagerechten Linie.',
    fachwissen: FW_AU.isotop,
  }),
  mc({
    key: 'au-mc-magisch-ca48',
    q: 'Ca-40 (Z = 20, N = 20) und Ca-48 (Z = 20, N = 28) sind besonders stabile Kerne, obwohl Ca-48 einen Neutronenüberschuss von 8 hat. Welche Erklärung liefert das Schalenmodell?',
    correct: 'Die Protonenzahl 20 und die Neutronenzahlen 20 und 28 sind magische Zahlen: Die Schalen sind vollständig gefüllt.',
    wrong: [
      'Mit jedem zusätzlichen Neutron wird die Kernkraft stärker, ohne sich zu sättigen; neutronenreiche Kerne sind stabiler.',
      'Bei Z = 20 passt die Zahl der Protonen zur Zahl der Elektronen in der äußersten Hüllenschale, das stabilisiert den Kern.',
      'Die Coulomb-Abstoßung verschwindet bei Z = 20, weil sich die Ladungen der Protonen gegenseitig aufheben.',
    ],
    explanation:
      'Im Schalenmodell sind Kerne mit abgeschlossenen Protonen- oder Neutronenschalen (magische Zahlen 2, 8, 20, 28, 50, 82, 126) besonders fest gebunden. Ca-40 hat Z = N = 20, Ca-48 hat Z = 20 und N = 28: beide sind doppelt magisch. Die Hüllenelektronen spielen für die Kernstabilität keine Rolle, und die Coulomb-Abstoßung wächst mit Z² und verschwindet nie.',
    fachwissen: FW_AU.magisch,
  }),
  click({
    key: 'au-click-isotone',
    q: 'Trage die drei Kerne Ca-48 (Z = 20), Ti-50 (Z = 22) und Cr-52 (Z = 24) im N-Z-Diagramm ein, indem du ihre Felder markierst. Waagerechte Achse x: Neutronenzahl N − 20, senkrechte Achse y: Protonenzahl Z − 16; ein Kästchen entspricht je 1.',
    targets: [
      [8, 4],
      [8, 6],
      [8, 8],
    ],
    xMax: 12,
    yMax: 12,
    solution: 'Ca-48: (8 | 4); Ti-50: (8 | 6); Cr-52: (8 | 8)',
    explanation:
      'Mit N = A − Z haben alle drei Kerne N = 28 Neutronen: Ca-48 (48 − 20), Ti-50 (50 − 22) und Cr-52 (52 − 24). Wegen der Achsenbeschriftung N − 20 liegen sie bei x = 8, und mit Z − 16 bei y = 4, 6 und 8. Kerne gleicher Neutronenzahl (Isotone) liegen im N-Z-Diagramm senkrecht übereinander.',
    fachwissen: FW_AU.isotone,
  }),
)

// ─── 2) Zerfallsarten, Q-Werte, Zerfallsreihen ───────────────────────────────

const FW_ZE = {
  alpha: fw(
    'Die beim Zerfall frei werdende Energie folgt aus der Massendifferenz der neutralen Atome. Beim α-Zerfall gilt Q = [M(Mutter) − M(Tochter) − M(⁴He)]·c² mit 1 u = 931,5 MeV/c².',
  ),
  rueckstoss: fw(
    'Zerfällt ein ruhender Kern in zwei Teilchen, haben beide betragsgleiche Impulse in entgegengesetzter Richtung. Mit E = p²/(2m) bekommt dann das leichtere Teilchen den größeren Anteil der Energie Q.',
  ),
  betaPlus: fw(
    'Für Atommassen gilt beim β⁺-Zerfall Q = [M(Mutter) − M(Tochter) − 2mₑ]·c² mit mₑ·c² = 0,511 MeV. Der Faktor 2 entsteht durch das ausgesandte Positron und das überzählige Hüllenelektron des Mutteratoms.',
  ),
  ec: fw(
    'Beim Elektroneneinfang nimmt der Kern ein Elektron aus der Hülle auf. Für Atommassen gilt Q = [M(Mutter) − M(Tochter)]·c²; die geringe Bindungsenergie des Elektrons in der Hülle wird vernachlässigt.',
  ),
  betaMinus: fw(
    'Beim β⁻-Zerfall gilt für Atommassen Q = [M(Mutter) − M(Tochter)]·c², weil das ausgesandte Elektron in der Hülle des Tochteratoms mitgezählt ist. Die Energie Q verteilt sich auf Elektron, Antineutrino und Rückstoßkern.',
  ),
  gamma: fw(
    'Für ein Photon gilt E = h·f = h·c/λ; mit h·c = 1240 eV·nm lässt sich die Wellenlänge aus der Energie bestimmen. Der Rückstoß des Kerns bleibt unberücksichtigt.',
  ),
  ecSchema: fw(
    'In einem N-Z-Diagramm ist jeder Zerfall ein Schritt von einem Feld zum Nachbarfeld. Welches Feld der Tochterkern belegt, hängt davon ab, wie sich Protonen- und Neutronenzahl ändern.',
  ),
  reihe: fw(
    'In der Nuklidkarte ist jeder Zerfall ein Schritt vom Mutter- zum Tochterkern. Wie sich Protonen- und Neutronenzahl dabei ändern, folgt aus der Zerfallsart.',
  ),
  tabelle: fw(
    'In einer Zerfallsreihe wird jedes Glied vom Vorgänger nachgeliefert und zerfällt zugleich selbst. Die Zahl der Zerfälle je Zeit hängt von der Kernzahl und der Halbwertszeit des jeweiligen Gliedes ab.',
  ),
  actinium: fw(
    'Beim α-Zerfall sinkt die Nukleonenzahl um 4, beim β⁻-Zerfall bleibt sie gleich. Die Protonenzahl legt fest, welches Element das nächste Glied ist.',
  ),
  tendenz: fw(
    'Ist das Verhältnis von Protonen zu Neutronen im Kern ungünstig, kann sich ein Nukleon in das andere umwandeln. Welche Umwandlung möglich ist, hängt davon ab, welche Teilchensorte im Überschuss vorliegt.',
  ),
  gleichung: fw(
    'Bei jedem Zerfall bleiben elektrische Ladung, Nukleonenzahl und Leptonenzahl erhalten. Elektron und Elektron-Neutrino tragen die Leptonenzahl +1, ihre Antiteilchen −1.',
  ),
  qformel: fw(
    'Aus der Äquivalenz von Masse und Energie folgt Q = Δm·c². Atommassen schließen die Elektronen der Hülle ein, deren Zahl sich bei manchen Zerfällen ändert.',
  ),
  erhalt: fw(
    'Erhaltungsgrößen sind Größen, deren Gesamtwert vor und nach dem Zerfall gleich ist. Ruhemasse und Energie sind über E = m·c² verknüpft.',
  ),
  noBetaPlus: fw(
    'Bei Atommassen gilt Q(EC) = [M(Mutter) − M(Tochter)]·c² und Q(β⁺) = [M(Mutter) − M(Tochter) − 2mₑ]·c². Ein Zerfall ist nur möglich, wenn sein Q-Wert positiv ist.',
  ),
  cu64: fw(
    'Bei β⁻ wandelt sich im Kern ein Neutron in ein Proton um, bei β⁺ und Elektroneneinfang ein Proton in ein Neutron. Die Nukleonenzahl A bleibt bei allen drei Vorgängen gleich.',
  ),
  geigerNuttall: fw(
    'Ein α-Teilchen muss die Potenzialbarriere der Coulomb-Abstoßung des Restkerns durchdringen (Tunneleffekt). Die Zerfallswahrscheinlichkeit je Zeit hängt von der Energie des α-Teilchens ab.',
  ),
  ecFolgen: fw(
    'Elektronen der Innenschalen halten sich mit merklicher Wahrscheinlichkeit am Ort des Kerns auf; nur deshalb ist ein Einfang möglich. Energie- und Impulserhaltung gelten wie bei jedem Zerfall.',
  ),
} as const

const zerfall: Topic['generate'] = mixedVariants(
  val({
    key: 'ze-val-po210-q',
    q: 'Po-210 zerfällt durch α-Zerfall in Pb-206. Atommassen: Po-210: 209,982874 u; Pb-206: 205,974465 u; He-4: 4,002603 u (1 u = 931,5 MeV/c²). Berechne die beim Zerfall frei werdende Energie Q. Gib das Ergebnis in MeV an.',
    value: 5.41,
    unit: 'MeV',
    eps: 0.05,
    explanation:
      'Die Massendifferenz ist 209,982874 u − 205,974465 u − 4,002603 u = 0,005806 u. Mit 1 u = 931,5 MeV/c² ergibt sich Q = 0,005806 · 931,5 MeV ≈ 5,41 MeV. Diese Energie wird als kinetische Energie von α-Teilchen und Rückstoßkern frei.',
    fachwissen: FW_ZE.alpha,
  }),
  val({
    key: 'ze-val-po210-ealpha',
    q: 'Po-210 zerfällt in Ruhe unter Aussendung eines α-Teilchens, die Energie Q = 5,41 MeV verteilt sich auf das α-Teilchen und den Pb-206-Kern. Berechne die kinetische Energie des α-Teilchens. Ersetze dabei die Massenverhältnisse durch die Verhältnisse der Nukleonenzahlen. Gib das Ergebnis in MeV an.',
    value: 5.31,
    unit: 'MeV',
    eps: 0.04,
    explanation:
      'Aus der Impulserhaltung (m_α·v_α = m_Pb·v_Pb) folgt E_α/E_Pb = m_Pb/m_α ≈ 206/4. Der α-Anteil an der Gesamtenergie ist damit E_α = Q · 206/210 ≈ 5,41 MeV · 0,981 ≈ 5,31 MeV; der Pb-Kern erhält nur etwa 0,10 MeV. Gemessen werden für Po-210 etwa 5,30 MeV.',
    fachwissen: FW_ZE.rueckstoss,
  }),
  val({
    key: 'ze-val-na22-betaplus',
    q: 'Na-22 zerfällt durch β⁺-Zerfall in Ne-22. Atommassen: Na-22: 21,994437 u; Ne-22: 21,991385 u. Mit 1 u = 931,5 MeV/c² und mₑ·c² = 0,511 MeV: Berechne die Energie Q des β⁺-Zerfalls. Gib das Ergebnis in MeV an.',
    value: 1.82,
    unit: 'MeV',
    eps: 0.02,
    explanation:
      'Die Massendifferenz der Atome ist 0,003052 u und entspricht 0,003052 · 931,5 MeV ≈ 2,843 MeV. Davon sind 2·mₑ·c² = 1,022 MeV für Positron und überzähliges Hüllenelektron nötig. Es bleibt Q ≈ 2,843 MeV − 1,022 MeV ≈ 1,82 MeV für die kinetische Energie von Positron, Neutrino und Rückstoßkern.',
    fachwissen: FW_ZE.betaPlus,
  }),
  val({
    key: 'ze-val-be7-ec',
    q: 'Be-7 zerfällt durch Elektroneneinfang in Li-7. Atommassen: Be-7: 7,016929 u; Li-7: 7,016004 u (1 u = 931,5 MeV/c²). Berechne die frei werdende Energie Q. Gib das Ergebnis in keV an.',
    value: 862,
    unit: 'keV',
    eps: 9,
    explanation:
      'Die Massendifferenz ist 7,016929 u − 7,016004 u = 0,000925 u. Mit 1 u = 931,5 MeV/c² ergibt sich Q = 0,000925 · 931,5 MeV ≈ 0,862 MeV = 862 keV. Diese Energie trägt fast vollständig das Neutrino davon, der Li-7-Kern erhält nur einen winzigen Rückstoß.',
    fachwissen: FW_ZE.ec,
  }),
  mc({
    key: 'ze-mc-be7-kein-betaplus',
    q: 'Be-7 (Atommasse 7,016929 u) zerfällt in Li-7 (7,016004 u) nur durch Elektroneneinfang und nicht durch β⁺-Zerfall. Mit 2·mₑ = 0,001098 u: Wie erklärt man das?',
    correct: 'Die Massendifferenz der Atome von 0,000925 u ist kleiner als 2·mₑ, die Energiebilanz des β⁺-Zerfalls wäre negativ.',
    wrong: [
      'Be-7 hat zu viele Neutronen, ein β⁺-Zerfall würde die Neutronenzahl im Kern noch weiter erhöhen.',
      'Beim β⁺-Zerfall entsteht ein Antineutrino, das aus Gründen der Leptonenzahl bei Li-7 nicht auftreten darf.',
      'Der Elektroneneinfang liefert immer mehr Energie und unterdrückt deshalb in jedem Fall den β⁺-Zerfall.',
    ],
    explanation:
      'Für β⁺ wäre Q = (0,000925 u − 0,001098 u)·c² ≈ −0,16 MeV, also negativ: Der Zerfall ist energetisch verboten. Beim Elektroneneinfang entfällt die Positronenmasse, Q ≈ +0,862 MeV. Be-7 hat zu wenige Neutronen, nicht zu viele, und die Leptonenzahl ist beim Elektroneneinfang mit dem Neutrino erfüllt.',
    fachwissen: FW_ZE.noBetaPlus,
  }),
  click({
    key: 'ze-click-be7-tochter',
    q: 'Be-7 (Z = 4, N = 3) ist im N-Z-Diagramm markiert und zerfällt durch Elektroneneinfang. Markiere den Tochterkern. Waagerechte Achse x: Neutronenzahl N, senkrechte Achse y: Protonenzahl Z; ein Kästchen entspricht je 1.',
    targets: [[4, 3]],
    xMax: 8,
    yMax: 8,
    markers: [{ x: 3, y: 4, label: 'Be-7', color: '#c62828' }],
    solution: '(4 | 3)',
    explanation:
      'Beim Elektroneneinfang wandelt sich ein Proton mit dem aufgenommenen Elektron in ein Neutron um: Z sinkt um 1, N steigt um 1, A bleibt 7. Der Tochterkern Li-7 (Z = 3, N = 4) liegt im Punkt (4|3), diagonal rechts unten von Be-7. Im Diagramm verläuft der Schritt entlang einer Linie mit konstantem A.',
    fachwissen: FW_ZE.ecSchema,
  }),
  val({
    key: 'ze-val-s35-betaminus',
    q: 'S-35 zerfällt durch β⁻-Zerfall in Cl-35. Atommassen: S-35: 34,969032 u; Cl-35: 34,968853 u (1 u = 931,5 MeV/c²). Berechne die größte kinetische Energie der β⁻-Elektronen, wenn man den Rückstoß des Kerns vernachlässigt. Gib das Ergebnis in keV an.',
    value: 166.7,
    unit: 'keV',
    eps: 3,
    explanation:
      'Die Massendifferenz ist 34,969032 u − 34,968853 u = 0,000179 u, das sind 0,000179 · 931,5 MeV ≈ 0,167 MeV = 167 keV. Diese Energie Q teilen sich Elektron und Antineutrino. Die größte Elektronenenergie tritt auf, wenn das Antineutrino fast nichts mitnimmt.',
    fachwissen: FW_ZE.betaMinus,
  }),
  val({
    key: 'ze-val-na24-gamma',
    q: 'Na-24 zerfällt durch β⁻-Zerfall in angeregte Zustände von Mg-24. Beim letzten Übergang in den Grundzustand sendet der Kern ein γ-Quant der Energie 1,369 MeV aus. Berechne die Wellenlänge dieses Photons mit h·c = 1240 eV·nm. Gib das Ergebnis in pm an (1 pm = 10⁻¹² m).',
    value: 0.906,
    unit: 'pm',
    eps: 0.01,
    explanation:
      'Die Energie ist 1,369 MeV = 1,369·10⁶ eV. Damit ist λ = h·c/E = 1240 eV·nm / 1,369·10⁶ eV ≈ 9,06·10⁻⁴ nm = 0,906 pm. Das ist nur etwa ein Hundertstel des Atomradius (rund 0,1 nm), die Wellenlänge ist daher viel kleiner als bei Röntgenstrahlung aus der Hülle.',
    fachwissen: FW_ZE.gamma,
  }),
  drawSeg({
    key: 'ze-draw-ra223-reihe',
    q: 'Ra-223 (Z = 88) zerfällt über die Folge Ra-223 →(α) Rn-219 →(α) Po-215 →(α) Pb-211 →(β⁻) Bi-211 →(α) Tl-207 →(β⁻) Pb-207 (stabil). Zeichne den Weg im N-Z-Diagramm als Streckenzug aus sechs Strecken, jeweils vom Mutterkern zum Tochterkern. Waagerechte Achse x: N − 120, senkrechte Achse y: Z − 80; ein Kästchen entspricht je 1.',
    xMax: 16,
    yMax: 10,
    segments: [
      [[15, 8], [13, 6]],
      [[13, 6], [11, 4]],
      [[11, 4], [9, 2]],
      [[9, 2], [8, 3]],
      [[8, 3], [6, 1]],
      [[6, 1], [5, 2]],
    ],
    solution:
      'Ra-223 (15|8), Rn-219 (13|6), Po-215 (11|4), Pb-211 (9|2), Bi-211 (8|3), Tl-207 (6|1), Pb-207 (5|2)',
    explanation:
      'Ra-223 hat N = 135, also liegt es bei (15|8). Jeder α-Zerfall verschiebt um 2 nach links und 2 nach unten: Rn-219 (13|6), Po-215 (11|4), Pb-211 (9|2). Der β⁻-Zerfall verschiebt um 1 nach links und 1 nach oben: Bi-211 (8|3). Dann folgen α nach Tl-207 (6|1) und β⁻ nach Pb-207 (5|2). Die α-Schritte verlaufen steiler als die β⁻-Schritte.',
    fachwissen: FW_ZE.reihe,
    instruction: 'Zeichne sechs Strecken mit dem Streckenwerkzeug; die Endpunkte liegen auf Gitterpunkten:',
  }),
  multi({
    key: 'ze-multi-ra223-tabelle',
    q: 'Die Folge ab Ra-223 mit Halbwertszeiten lautet: Ra-223 (11,4 d, α) → Rn-219 (3,96 s, α) → Po-215 (1,78 ms, α) → Pb-211 (36,1 min, β⁻) → Bi-211 (2,14 min, α) → Tl-207 (4,77 min, β⁻) → Pb-207 (stabil). Welche Aussagen lassen sich daraus ableiten?',
    correct: [
      'Das Anfangsglied Ra-223 mit der längsten Halbwertszeit bestimmt, wie schnell die Aktivität der ganzen Folge abnimmt.',
      'Nach einigen Tagen haben alle Glieder der Folge nahezu dieselbe Aktivität wie Ra-223.',
      'Auf dem Weg von Ra-223 zu Pb-207 treten vier α-Zerfälle und zwei β⁻-Zerfälle auf.',
    ],
    wrong: [
      'Je kürzer die Halbwertszeit eines Gliedes ist, desto weniger Kerne zerfallen davon in einer Sekunde.',
      'Rn-219 ist das langlebigste Glied und bestimmt die Gesamtdauer der Folge.',
      'Nach einer Stunde ist die Folge wegen der kurzen Halbwertszeiten der meisten Glieder fast ganz abgeklungen.',
    ],
    explanation:
      'Die späteren Glieder zerfallen viel schneller, als Ra-223 sie nachliefert; nach einigen Tagen ist ihr Nachschub gleich ihrem Zerfall, also ist jede Aktivität etwa gleich der von Ra-223. Dessen Halbwertszeit von 11,4 d bestimmt den Abfall. Es gibt vier α-Zerfälle (Ra, Rn, Po, Bi) und zwei β⁻-Zerfälle (Pb-211, Tl-207). Kurze Halbwertszeit heißt viele Zerfälle je Kern und Sekunde.',
    fachwissen: FW_ZE.tabelle,
  }),
  sort({
    key: 'ze-sort-actinium',
    q: 'Der Beginn der Actinium-Reihe verläuft über α- und β⁻-Zerfälle. Ordne die Nuklide in der Reihenfolge, in der sie entstehen, beginnend mit U-235.',
    labels: ['U-235', 'Th-231', 'Pa-231', 'Ac-227', 'Th-227', 'Ra-223'],
    explanation:
      'U-235 (Z = 92) → α → Th-231 (Z = 90) → β⁻ → Pa-231 (Z = 91) → α → Ac-227 (Z = 89) → β⁻ → Th-227 (Z = 90) → α → Ra-223 (Z = 88). Th-231 und Th-227 sind Isotope desselben Elements; die Nukleonenzahl fällt nur bei den α-Schritten um 4. Ac-227 zerfällt zu etwa 1,4 % auch durch α-Zerfall in Fr-223, die Hauptlinie ist aber β⁻.',
    fachwissen: FW_ZE.actinium,
  }),
  multi({
    key: 'ze-multi-protonenueberschuss',
    q: 'Ein Nuklid liegt im N-Z-Diagramm oberhalb des Stabilitätstals (Protonenüberschuss). Welche Aussagen treffen zu?',
    correct: [
      'Es kann sich durch β⁺-Zerfall oder Elektroneneinfang umwandeln.',
      'Dabei wandelt sich im Kern ein Proton in ein Neutron um.',
      'Der Tochterkern liegt näher am Stabilitätstal, weil Z um 1 sinkt und N um 1 steigt.',
    ],
    wrong: [
      'Es zerfällt bevorzugt durch β⁻-Zerfall, um überzählige Protonen loszuwerden.',
      'Die Nukleonenzahl sinkt um 1, weil ein Positron den Kern verlässt.',
      'Es kann nur durch α-Zerfall in die Nähe des Stabilitätstals gelangen.',
    ],
    explanation:
      'Bei Protonenüberschuss wird ein Proton in ein Neutron umgewandelt, entweder unter Aussendung eines Positrons (β⁺) oder durch Aufnahme eines Hüllenelektrons (Elektroneneinfang). Z sinkt um 1, N steigt um 1, A bleibt gleich. β⁻-Zerfall würde die Neutronenzahl noch verringern, α-Zerfall ändert das Verhältnis kaum.',
    fachwissen: FW_ZE.tendenz,
  }),
  pairs({
    key: 'ze-pairs-gleichungen',
    q: 'Ergänze jede Zerfallsgleichung: Ordne jedem Zerfall das Teilchen zu, das auf der rechten Seite noch fehlt.',
    pairs: [
      ['²¹⁴₈₄Po → ²¹⁰₈₂Pb + …', '⁴₂He (α-Teilchen)'],
      ['¹¹₆C → ¹¹₅B + e⁺ + …', 'νₑ (Elektron-Neutrino)'],
      ['⁴⁰₁₉K → ⁴⁰₂₀Ca + e⁻ + …', 'ν̄ₑ (Elektron-Antineutrino)'],
      ['¹³⁷₅₆Ba* → ¹³⁷₅₆Ba + …', 'γ (Photon)'],
    ],
    extra: 'n (Neutron)',
    explanation:
      'Bei Po-214 fehlen auf der rechten Seite 4 Nukleonen und 2 Protonen, das ist ein α-Teilchen. Beim β⁺-Zerfall von C-11 entsteht mit dem Positron (Leptonenzahl −1) ein Neutrino (+1). Beim β⁻-Zerfall von K-40 entsteht mit dem Elektron (+1) ein Antineutrino (−1). Beim Übergang eines angeregten Kerns (Stern) in den Grundzustand bleiben Z und A gleich, es wird ein Photon ausgesandt.',
    fachwissen: FW_ZE.gleichung,
  }),
  pairs({
    key: 'ze-pairs-qformeln',
    q: 'Die Energie Q eines Zerfalls lässt sich aus den Massen der neutralen Atome berechnen (Mutter M, Tochter T). Ordne jeder Zerfallsart den passenden Ausdruck für Q/c² zu.',
    pairs: [
      ['α-Zerfall', 'M(Mutter) − M(Tochter) − M(⁴He)'],
      ['β⁻-Zerfall', 'M(Mutter) − M(Tochter)'],
      ['β⁺-Zerfall', 'M(Mutter) − M(Tochter) − 2mₑ'],
    ],
    extra: 'M(Mutter) − M(Tochter) + 2mₑ',
    explanation:
      'Beim α-Zerfall wird die Masse des ausgesandten He-4-Atoms abgezogen; die Elektronenzahlen passen zusammen. Beim β⁻-Zerfall besitzt das neutrale Tochteratom ein Elektron mehr als das Mutteratom; dessen Masse gleicht gerade die des ausgesandten Elektrons aus: Es bleibt die einfache Differenz. Beim β⁺-Zerfall muss man zusätzlich 2mₑ abziehen: eine Elektronenmasse für das Positron und eine für das überzählige Hüllenelektron.',
    fachwissen: FW_ZE.qformel,
  }),
  multi({
    key: 'ze-multi-erhaltung',
    q: 'Welche Größen sind bei jedem Kernzerfall erhalten?',
    correct: [
      'die elektrische Gesamtladung',
      'die Nukleonenzahl A',
      'die Summe aus Ruheenergie und kinetischer Energie',
    ],
    wrong: [
      'die Protonenzahl Z',
      'die Neutronenzahl N',
      'die Summe der Ruhemassen der beteiligten Teilchen',
    ],
    explanation:
      'Ladung, Nukleonenzahl (und Leptonenzahl) sind Erhaltungsgrößen, ebenso die Gesamtenergie. Beim β-Zerfall ändern sich Z und N einzeln, beim α-Zerfall ebenfalls. Weil Q > 0 ist, sind die Ruhemassen der Zerfallsprodukte zusammen kleiner als die des Mutterkerns; die Massendifferenz erscheint als kinetische Energie.',
    fachwissen: FW_ZE.erhalt,
  }),
  click({
    key: 'ze-click-cu64-tochter',
    q: 'Cu-64 (Z = 29, N = 35) ist im N-Z-Diagramm markiert. Es zerfällt zu etwa 39 % durch β⁻-Zerfall und zu etwa 61 % durch β⁺-Zerfall oder Elektroneneinfang. Markiere beide Tochterkerne. Waagerechte Achse x: Neutronenzahl N − 30, senkrechte Achse y: Protonenzahl Z − 24; ein Kästchen entspricht je 1.',
    targets: [
      [4, 6],
      [6, 4],
    ],
    xMax: 10,
    yMax: 10,
    markers: [{ x: 5, y: 5, label: 'Cu-64', color: '#c62828' }],
    solution: 'Zn-64: (4 | 6); Ni-64: (6 | 4)',
    explanation:
      'Beim β⁻-Zerfall steigt Z um 1 und N sinkt um 1: Zn-64 (Z = 30, N = 34) liegt bei (4|6), diagonal links oben. Beim β⁺-Zerfall und beim Elektroneneinfang sinkt Z um 1 und N steigt um 1: Ni-64 (Z = 28, N = 36) liegt bei (6|4), diagonal rechts unten. Alle drei Kerne haben A = 64; Cu-64 liegt zwischen Ni-64 und Zn-64 und kann in beide Richtungen zerfallen.',
    fachwissen: FW_ZE.cu64,
  }),
  mc({
    key: 'ze-mc-geiger-nuttall',
    q: 'Vier α-Strahler des Elements Polonium haben (gerundet) diese α-Energien und Halbwertszeiten: Po-212: 8,78 MeV und 0,29 µs; Po-214: 7,69 MeV und 164 µs; Po-218: 6,00 MeV und 3,1 min; Po-210: 5,30 MeV und 138 d. Welcher Zusammenhang lässt sich aus den Daten ablesen?',
    correct: 'Je größer die α-Energie, desto kürzer die Halbwertszeit; die Tunnelwahrscheinlichkeit steigt stark mit der Energie.',
    wrong: [
      'Je größer die α-Energie, desto länger die Halbwertszeit, weil mehr Energie im Kern schwerer freizusetzen ist.',
      'Die Halbwertszeit ist proportional zur α-Energie, weil mehr Energie auch mehr Zeit zum Austritt braucht.',
      'Das schwerste Isotop hat stets die kürzeste Halbwertszeit, weil große Kerne besonders instabil sind.',
    ],
    explanation:
      'Die Daten zeigen: Die höchste Energie (8,78 MeV) gehört zur kürzesten Halbwertszeit (0,29 µs), die niedrigste (5,30 MeV) zur längsten (138 d). Das ist die Regel von Geiger und Nuttall. Sie folgt aus dem Tunneleffekt: Bei höherer α-Energie ist die Barriere dünner, die Durchdringungswahrscheinlichkeit wächst sehr stark. Po-218 ist das schwerste Isotop der Liste, hat aber nicht die kürzeste Halbwertszeit.',
    fachwissen: FW_ZE.geigerNuttall,
  }),
  multi({
    key: 'ze-multi-ec-folgen',
    q: 'Ein Kern fängt ein Elektron aus der K-Schale seiner eigenen Hülle ein (Elektroneneinfang). Welche Aussagen treffen zu?',
    correct: [
      'Die Protonenzahl sinkt um 1, die Nukleonenzahl bleibt gleich.',
      'Beim Übergang in den Grundzustand des Tochterkerns hat das Neutrino praktisch immer dieselbe Energie.',
      'Die Lücke in der K-Schale wird aufgefüllt; dabei entsteht charakteristische Röntgenstrahlung oder ein Auger-Elektron.',
    ],
    wrong: [
      'Der Kern sendet ein Positron aus, das mit dem eingefangenen Elektron zerstrahlt.',
      'Die Energie des Neutrinos ist kontinuierlich verteilt, wie beim β⁻-Zerfall.',
      'Die Nukleonenzahl sinkt um 1, weil ein Teilchen der Hülle aufgenommen wird.',
    ],
    explanation:
      'Im Kern wandelt sich ein Proton mit dem Elektron in ein Neutron um: Z sinkt um 1, A bleibt gleich. Es entstehen nur Tochterkern und Neutrino, daher legen Energie- und Impulserhaltung die Neutrinoenergie fest (für den Grundzustand praktisch Q). Das Fehlen des Elektrons in der K-Schale wird durch Elektronen höherer Schalen aufgefüllt, die dabei Röntgenphotonen oder Auger-Elektronen abgeben. Ein Positron tritt beim Einfang nicht auf.',
    fachwissen: FW_ZE.ecFolgen,
  }),
)

// ─── 3) Halbwertszeit: ln-Auswertung und Datierung ───────────────────────────

const FW_HW = {
  lnGerade: fw(
    'Das Zerfallsgesetz lautet N = N₀·e^(−λ·t). Logarithmen wandeln Produkte in Summen um; es gilt ln(a·b) = ln a + ln b und ln(e^x) = x.',
  ),
  halbwertAusLambda: fw(
    'Zwischen Halbwertszeit und Zerfallskonstante besteht der Zusammenhang T½ = ln 2 / λ mit ln 2 ≈ 0,693. Die Steigung einer Geraden ist der Quotient aus Höhenunterschied und Zeitunterschied.',
  ),
  kar: fw(
    'Die Zahl der bereits zerfallenen Mutterkerne ist N_K·(e^(λ·t) − 1), wenn N_K die heute vorhandene Zahl ist. Davon entsteht nur der Anteil der Verzweigung als Ar-40, der Rest wird zu Ca-40.',
  ),
  upb: fw(
    'Ist N_U die heute vorhandene Zahl der Uran-Kerne, so sind N_U·(e^(λ·t) − 1) Kerne zu Blei zerfallen. Daraus lässt sich der Zeitpunkt berechnen, an dem die Uhr gestartet wurde.',
  ),
  nullrate: fw(
    'Die Nullrate entsteht durch Umgebungsstrahlung und muss von jeder gemessenen Zählrate abgezogen werden. Erst mit den Nettozählraten gilt das Zerfallsgesetz der Probe.',
  ),
  anteil: fw(
    'Nach n Halbwertszeiten ist von N₀ noch N = N₀·(1/2)^n übrig. Die Formel gilt auch für nicht ganzzahlige n.',
  ),
  lava: fw(
    'Eine radiometrische Uhr zeigt die Zeit seit ihrem Nullpunkt, an dem im Material noch kein neu gebildetes Tochternuklid angesammelt war. Welches Ereignis das ist, hängt vom Material und vom Tochterelement ab.',
  ),
  voraussetzung: fw(
    'Radiometrische Uhren gehen verlässlich, weil die Zerfallskonstante nicht von Druck, Temperatur oder chemischer Bindung abhängt. Wie bei einer Sanduhr muss man außerdem wissen, wie viel anfangs unten lag und ob etwas verloren ging.',
  ),
  auftragung: fw(
    'Das Zerfallsgesetz lautet N = N₀·e^(−λ·t). Der Zehnerlogarithmus lg und der natürliche Logarithmus ln unterscheiden sich nur durch einen konstanten Faktor.',
  ),
  schritte: fw(
    'Eine radiometrische Altersbestimmung besteht aus Probenahme, Messung der Mengen von Mutter- und Tochternuklid, Verhältnisbildung und Berechnung. Eine unabhängige Kontrolle erhöht die Verlässlichkeit.',
  ),
  zweiUhren: fw(
    'U-238 und U-235 zerfallen mit verschiedenen Halbwertszeiten (4,47 Mrd. a bzw. 0,704 Mrd. a) zu Pb-206 bzw. Pb-207. Beide Zerfallsreihen laufen im selben Kristall nebeneinander ab.',
  ),
  fehler: fw(
    'Die Zahl der Impulse in einem Messintervall schwankt statistisch mit einer Streuung von etwa √N. Ein Zählrohr braucht nach jedem Impuls eine kurze Erholzeit, die Totzeit.',
  ),
  tau: fw(
    'Die mittlere Lebensdauer τ ist der Kehrwert der Zerfallskonstanten λ. Das Zerfallsgesetz lässt sich auch als N = N₀·e^(−t/τ) schreiben.',
  ),
  methodenwahl: fw(
    'Eine Methode eignet sich, wenn die Halbwertszeit des Mutternuklids nicht viel kürzer ist als das Alter der Probe. Außerdem muss das Tochternuklid im Material eingeschlossen bleiben und messbar sein.',
  ),
  ausreisser: fw(
    'Im ln-Diagramm liegen die Messpunkte einer reinen Zerfallsprobe auf einer fallenden Geraden. Weicht ein Punkt in eine bestimmte Richtung ab, liefert die Art der Abweichung einen Hinweis auf die Ursache.',
  ),
  zweiProben: fw(
    'Aus N = N₀·e^(−λ·t) folgt ln N = ln N₀ − λ·t. In der Auftragung von ln N über t ist −λ die Steigung der Geraden und ln N₀ ihr Achsenabschnitt.',
  ),
  unsicherheit: fw(
    'Für eine Größe y = c·xⁿ mit konstantem c gilt für die relativen Unsicherheiten Δy/y = |n|·Δx/x. Konstante Faktoren wie ln 2 sind exakt und tragen keine Unsicherheit bei.',
  ),
  mischung: fw(
    'Die Zählraten unabhängig zerfallender Nuklide addieren sich: R(t) = R₁·e^(−λ₁·t) + R₂·e^(−λ₂·t). Der Logarithmus einer Summe ist nicht die Summe der Logarithmen.',
  ),
} as const

const halbwert: Topic['generate'] = mixedVariants(
  drawSeg({
    key: 'hw-draw-thoron-ln',
    q: 'Eine Thoron-Probe (Rn-220) wird in einer Ionisationskammer gemessen. Die Nettozählrate (Impulse je 10 s) beträgt zu den Zeiten 0 s, 80 s, 160 s, 240 s und 320 s: 2 980, 1 100, 405, 150 und 55. Zeichne die Ausgleichsgerade für ln (Zählrate) über der Zeit vom ersten bis zum letzten Messpunkt. Waagerechte Achse x: Zeit in Einheiten von 80 s, senkrechte Achse y: ln der Zählrate (in Impulsen je 10 s); ein Kästchen entspricht je 1.',
    xMax: 5,
    yMax: 9,
    segments: [[[0, 8], [4, 4]]],
    solution: 'Gerade von (0 | 8) bis (4 | 4)',
    explanation:
      'Die Logarithmen der Zählraten sind ln 2 980 ≈ 8,0, ln 1 100 ≈ 7,0, ln 405 ≈ 6,0, ln 150 ≈ 5,0 und ln 55 ≈ 4,0. Die Punkte (0|8), (1|7), (2|6), (3|5) und (4|4) liegen auf einer Geraden, die bei x = 0 beginnt und bei x = 4 endet. In ln-Darstellung wird ein Exponentialgesetz zur Geraden, ihre Steigung ist −λ.',
    fachwissen: FW_HW.lnGerade,
    instruction: 'Zeichne eine Strecke mit dem Streckenwerkzeug; die Endpunkte liegen auf Gitterpunkten:',
  }),
  val({
    key: 'hw-val-thoron-t',
    q: 'Die Ausgleichsgerade für ln (Zählrate) einer Thoron-Probe fällt von ln = 8 zur Zeit t = 0 auf ln = 4 zur Zeit t = 320 s. Berechne die Halbwertszeit des Nuklids mit ln 2 = 0,693. Gib das Ergebnis in s an.',
    value: 55.4,
    unit: 's',
    eps: 0.6,
    explanation:
      'Die Steigung der Geraden ist −(8 − 4)/320 s = −0,0125 1/s, also ist λ = 0,0125 1/s. Damit ergibt sich T½ = ln 2 / λ = 0,693 / 0,0125 s⁻¹ ≈ 55,4 s. Der Tabellenwert für Rn-220 beträgt 55,6 s.',
    fachwissen: FW_HW.halbwertAusLambda,
  }),
  val({
    key: 'hw-val-kar-alter',
    q: 'K-40 (T½ = 1,248·10⁹ a) zerfällt in dieser Aufgabe zu 10,7 % in Ar-40 und sonst in Ca-40. In einem Basalt misst man das Verhältnis N(Ar-40)/N(K-40) = 0,0120. Das Alter folgt aus t = (1/λ)·ln(1 + 9,35·N(Ar-40)/N(K-40)); dabei ist λ = ln 2 / T½ die gesamte Zerfallskonstante von K-40. Berechne das Alter. Gib das Ergebnis in Millionen Jahren an.',
    value: 191.5,
    unit: 'Mio. a',
    eps: 3,
    explanation:
      'Es ist 1/λ = T½/ln 2 = 1,248·10⁹ a / 0,693 ≈ 1,80·10⁹ a. Das Argument des Logarithmus ist 1 + 9,35 · 0,0120 = 1,112, und ln 1,112 ≈ 0,1063. Damit ist t ≈ 1,80·10⁹ a · 0,1063 ≈ 1,91·10⁸ a, also etwa 191 Millionen Jahre. Der Faktor 9,35 ist der Kehrwert des Verzweigungsanteils 0,107.',
    fachwissen: FW_HW.kar,
  }),
  val({
    key: 'hw-val-upb-alter',
    q: 'In einem Zirkonkristall misst man das Verhältnis N(Pb-206)/N(U-238) = 0,35; ursprüngliches Blei war nicht vorhanden. Die Halbwertszeit von U-238 beträgt 4,468·10⁹ a. Es gilt t = (1/λ)·ln(1 + N(Pb-206)/N(U-238)) mit λ = ln 2 / T½. Berechne das Alter des Kristalls. Gib das Ergebnis in Milliarden Jahren an.',
    value: 1.93,
    unit: 'Mrd. a',
    eps: 0.03,
    explanation:
      'Es ist 1/λ = 4,468·10⁹ a / 0,6931 ≈ 6,446·10⁹ a und ln(1 + 0,35) = ln 1,35 ≈ 0,3001. Damit ist t ≈ 6,446·10⁹ a · 0,3001 ≈ 1,93·10⁹ a. Auf je 100 heute vorhandene U-238-Kerne kommen 35 Pb-206-Kerne, es ist also noch rund drei Viertel des ursprünglichen Urans übrig.',
    fachwissen: FW_HW.upb,
  }),
  val({
    key: 'hw-val-nullrate',
    q: 'Die Nullrate eines Zählrohrs beträgt 50 Impulse je Minute. Mit einem Präparat misst man die Gesamtzählraten (Impulse je Minute) 450 bei t = 0, 270 bei t = 10 min und 170 bei t = 20 min. Berechne die Halbwertszeit aus den Nettozählraten bei t = 0 und t = 20 min mit ln 2 = 0,693 und ln(400/120) = 1,204. Gib das Ergebnis in Minuten an.',
    value: 11.5,
    unit: 'min',
    eps: 0.2,
    explanation:
      'Die Nettozählraten sind 450 − 50 = 400, 270 − 50 = 220 und 170 − 50 = 120 Impulse je Minute. Aus 120 = 400·e^(−λ·20 min) folgt λ = ln(400/120)/20 min = 1,204/20 min ≈ 0,0602 1/min. Damit ist T½ = 0,693/0,0602 min ≈ 11,5 min. Ohne Abzug der Nullrate ergäbe sich ln(450/170)/20 min ≈ 0,0487 1/min und damit ein zu großes T½ von etwa 14,2 min.',
    fachwissen: FW_HW.nullrate,
  }),
  nl({
    key: 'hw-nl-anteile',
    q: 'Eine Probe enthält anfangs N₀ Kerne eines Nuklids mit der Halbwertszeit T½. Ordne den Zeiten 1,5·T½, 2,5·T½ und 4·T½ den Anteil N/N₀ der noch nicht zerfallenen Kerne in Prozent zu.',
    min: 0,
    max: 40,
    step: 5,
    labelEvery: 1,
    snap: 0.05,
    tolerance: 2,
    items: [
      { id: 'a', label: '1,5 T½', value: 35.4 },
      { id: 'b', label: '2,5 T½', value: 17.7 },
      { id: 'c', label: '4 T½', value: 6.25 },
    ],
    solution: '1,5 T½: 35,4 %; 2,5 T½: 17,7 %; 4 T½: 6,25 %',
    explanation:
      'Es ist 2^(−1,5) ≈ 0,354, also 35,4 %. Weiter gilt 2^(−2,5) ≈ 0,177, also 17,7 %, und 2^(−4) = 1/16 = 6,25 %. Zwischen 2 und 3 Halbwertszeiten liegt der Wert zwischen 25 % und 12,5 %, aber nicht in der Mitte, denn die Kurve ist exponentiell und nicht linear.',
    fachwissen: FW_HW.anteil,
    instruction: 'Ziehe jede Zeit auf den zugehörigen Anteil N/N₀ (in Prozent):',
  }),
  mc({
    key: 'hw-mc-lava-uhr',
    q: 'Beim Erstarren einer Lava entweicht Argon aus der Schmelze, im festen Gestein bleibt dagegen später entstehendes Ar-40 eingeschlossen. Welches Ereignis datiert die K-Ar-Methode deshalb bei einem Basaltstrom?',
    correct: 'Die Zeit seit dem Erstarren der Lava, weil erst seitdem das Ar-40 im Gestein bleibt.',
    wrong: [
      'Das Alter der Erde, weil das K-40 seit der Entstehung des Sonnensystems im Gestein zerfällt.',
      'Die Zeit seit dem letzten Regen, weil Wasser das Argon aus dem Gestein löst.',
      'Den Zeitpunkt, zu dem die Kaliumatome im Inneren eines Sterns gebildet wurden.',
    ],
    explanation:
      'Solange das Gestein schmilzt, entweicht das Edelgas Argon, die Uhr steht auf null. Mit dem Erstarren wird das Ar-40 aus dem K-40-Zerfall eingeschlossen und angesammelt. Gemessen wird also die Zeit seit der Erstarrung. Das Alter der Erde ergibt sich nur aus sehr alten, unveränderten Proben.',
    fachwissen: FW_HW.lava,
  }),
  multi({
    key: 'hw-multi-voraussetzungen',
    q: 'Welche Voraussetzungen müssen für eine verlässliche radiometrische Datierung erfüllt sein?',
    correct: [
      'Die Probe war ein geschlossenes System: Weder Mutter- noch Tochternuklid wurden zu- oder abgeführt.',
      'Die Zerfallskonstante war über die gesamte Zeit konstant.',
      'Die ursprüngliche Menge des Tochternuklids ist bekannt oder vernachlässigbar.',
    ],
    wrong: [
      'Mutter- und Tochternuklid müssen dieselbe Halbwertszeit haben, sonst lässt sich nichts messen.',
      'Der Zerfall muss durch den hohen Druck im Gestein gleichmäßig beschleunigt worden sein.',
      'Die Probe muss vorher bereits mit der C-14-Methode datiert worden sein.',
    ],
    explanation:
      'Die Rechnung setzt voraus, dass weder Mutter noch Tochter verloren ging oder von außen dazukam, dass λ konstant ist und dass man den Anfangsbestand der Tochter kennt. Die Halbwertszeit der Tochter spielt keine Rolle (sie ist meist stabil), Druck und Temperatur beeinflussen λ nicht, und eine C-14-Datierung ist für Gesteine ohnehin unmöglich.',
    fachwissen: FW_HW.voraussetzung,
  }),
  pairs({
    key: 'hw-pairs-auftragung',
    q: 'Die Messwerte N(t) einer zerfallenden Probe werden auf verschiedene Arten aufgetragen. Ordne jeder Darstellung ihr Aussehen zu.',
    pairs: [
      ['N über t (beide Achsen linear)', 'Fallende Kurve, deren Höhe sich nach jeder Halbwertszeit halbiert'],
      ['ln N über t', 'Fallende Gerade mit der Steigung −λ'],
      ['lg N über t (Zehnerlogarithmus)', 'Fallende Gerade mit der Steigung −0,434·λ'],
      ['N·e^(λ·t) über t', 'Waagerechte Gerade in der Höhe N₀'],
    ],
    extra: 'Steigende Gerade mit der Steigung +λ',
    explanation:
      'Aus N = N₀·e^(−λ·t) folgt ln N = ln N₀ − λ·t, eine Gerade mit der Steigung −λ. Für den Zehnerlogarithmus gilt lg N = lg N₀ − (λ/ln 10)·t, also die Steigung −0,434·λ. Multipliziert man N mit e^(λ·t), kürzt sich der Zerfall heraus, und es bleibt der konstante Wert N₀. Bei linearer Auftragung bleibt es eine abfallende Kurve.',
    fachwissen: FW_HW.auftragung,
  }),
  sort({
    key: 'hw-sort-datierung',
    q: 'Bringe die Schritte einer radiometrischen Altersbestimmung in eine sinnvolle Reihenfolge.',
    labels: [
      'Eine unverwitterte, geschlossen gebliebene Probe entnehmen und reinigen.',
      'Mutter- und Tochternuklid in der Probe quantitativ messen, zum Beispiel im Massenspektrometer.',
      'Das Verhältnis aus Tochter- und Mutterkernzahl bilden.',
      'Mit dem Zerfallsgesetz das Alter berechnen.',
      'Das Ergebnis mit einer unabhängigen Uhr oder weiteren Proben gegenprüfen.',
    ],
    explanation:
      'Am Anfang steht eine geeignete, nicht veränderte Probe. Dann werden die Mengen gemessen und ins Verhältnis gesetzt, erst danach lässt sich das Alter berechnen. Zum Schluss prüft man das Ergebnis mit einer anderen Methode oder weiteren Proben, denn ein einzelner Messwert kann durch Verluste oder Verunreinigungen verfälscht sein.',
    fachwissen: FW_HW.schritte,
  }),
  mc({
    key: 'hw-mc-zwei-uhren',
    q: 'In Zirkonen werden die Zerfallsreihe von U-238 zu Pb-206 und gleichzeitig die von U-235 zu Pb-207 ausgewertet. Was bringt der Vergleich beider Uhren?',
    correct: 'Stimmen beide Alter überein, war das System vermutlich geschlossen; Abweichungen deuten auf Bleiverlust oder Bleizufuhr hin.',
    wrong: [
      'Beide Uhren laufen mit derselben Halbwertszeit, deshalb mittelt der Vergleich nur zufällige Messfehler heraus und verbessert die Genauigkeit.',
      'Er zeigt, ob U-235 und U-238 chemisch verschiedene Elemente sind, weil beide Kerne unterschiedlich zerfallen.',
      'Er ersetzt die Messung des Urangehalts, weil das Mengenverhältnis beider Uranisotope in der Natur bekannt ist.',
    ],
    explanation:
      'Die beiden Uhren haben verschiedene Halbwertszeiten, aber im Fall eines geschlossenen Systems müssen sie dasselbe Alter anzeigen. Weichen sie voneinander ab, ist das System gestört, etwa durch Blei, das später abwanderte. Für beide Uhren muss weiterhin der Gehalt der Muttersubstanz gemessen werden.',
    fachwissen: FW_HW.zweiUhren,
  }),
  pairs({
    key: 'hw-pairs-fehler',
    q: 'Beim Auswerten einer Zerfallsmessreihe in ln-Darstellung treten typische Fehlerquellen auf. Ordne jeder Fehlerquelle ihre Folge zu.',
    pairs: [
      [
        'Die Nullrate wird nicht abgezogen.',
        'Die ln-Kurve flacht bei kleinen Zählraten ab, die berechnete Halbwertszeit wird zu groß.',
      ],
      [
        'Die Totzeit des Zählrohrs wirkt bei sehr hohen Zählraten.',
        'Anfangs werden zu wenige Impulse gezählt, die Gerade wird zu flach und T½ zu groß.',
      ],
      [
        'Das Messintervall ist bei kleiner Zählrate sehr kurz.',
        'Die relative statistische Streuung ist groß, die Punkte streuen stark um die Gerade.',
      ],
      [
        'Alle Zeitangaben sind um dieselbe Zeit verschoben.',
        'Die Gerade ist parallel verschoben, Steigung und Halbwertszeit bleiben unverändert.',
      ],
    ],
    extra: 'Das Zerfallsgesetz gilt nicht mehr, die Halbwertszeit lässt sich nicht bestimmen.',
    explanation:
      'Ohne Abzug der Nullrate wird die gemessene Rate A + n₀ ausgewertet; für kleine A bleibt ln(A + n₀) nahe bei ln n₀, die Kurve flacht ab. Totzeitverluste drücken vor allem die hohen Anfangswerte und verringern damit das Gefälle. Bei kleinen Zählraten ist die relative Streuung 1/√N groß. Eine Zeitverschiebung ändert nur den Achsenabschnitt, nicht die Steigung.',
    fachwissen: FW_HW.fehler,
  }),
  multi({
    key: 'hw-multi-tau',
    q: 'Welche Aussagen über die Halbwertszeit T½ und die mittlere Lebensdauer τ = 1/λ eines Nuklids treffen zu?',
    correct: [
      'Es gilt T½ = τ·ln 2 ≈ 0,693·τ.',
      'Nach der Zeit τ sind noch etwa 37 % der Kerne vorhanden.',
      'Die mittlere Lebensdauer ist größer als die Halbwertszeit.',
    ],
    wrong: [
      'Nach der Zeit τ ist die Hälfte der Kerne zerfallen.',
      'Die mittlere Lebensdauer ist die Zeit, nach der alle Kerne der Probe zerfallen sind.',
      'Die Größe τ hängt von der Anfangsmenge N₀ ab, die Halbwertszeit nicht.',
    ],
    explanation:
      'Für t = τ gilt N = N₀·e^(−1) ≈ 0,368·N₀, für t = T½ gilt N = N₀/2. Daraus folgt T½ = τ·ln 2 < τ. Das Zerfallsgesetz ist für jedes N₀ gleich, weder T½ noch τ hängen von der Anfangsmenge ab. Ganz zerfallen ist eine Probe formal nie; τ ist der Mittelwert der Lebensdauern der einzelnen Kerne.',
    fachwissen: FW_HW.tau,
  }),
  pairs({
    key: 'hw-pairs-methodenwahl',
    q: 'Für unterschiedliche Proben eignen sich unterschiedliche radiometrische Methoden. Ordne jeder Probe die passende Methode zu.',
    pairs: [
      [
        'Zirkonkristall, vermutlich etwa 3 Milliarden Jahre alt',
        'U-Pb-Methode (T½ von U-238: 4,47 Mrd. a)',
      ],
      [
        'Vulkangestein aus einem Ausbruch vor etwa 500 000 Jahren',
        'K-Ar-Methode (T½ von K-40: 1,25 Mrd. a, Argon als Edelgas messbar)',
      ],
      [
        'Holzbalken aus einem Haus von etwa 800 Jahren Alter',
        'C-14-Methode (T½ = 5 730 a)',
      ],
    ],
    extra: 'Methode mit einem Mutternuklid der Halbwertszeit von wenigen Sekunden',
    explanation:
      'Für sehr alte Mineralien wie Zirkon passt die langlebige U-238-Uhr. Für vulkanisches Gestein mittleren Alters eignet sich K-Ar, weil das entstehende Argon beim Erstarren eingeschlossen wird und sich noch in kleinen Mengen nachweisen lässt. Für organisches Material aus den letzten Jahrtausenden ist C-14 geeignet. Ein Nuklid mit einer Halbwertszeit von Sekunden ist nach wenigen Minuten verschwunden und taugt nicht als Uhr.',
    fachwissen: FW_HW.methodenwahl,
  }),
  click({
    key: 'hw-click-ausreisser',
    q: 'Das ln-Diagramm zeigt eine Messreihe zum Zerfall eines Präparats mit dem Zählrohr (waagerechte Achse x: Zeit in Einheiten von 10 min, senkrechte Achse y: ln der Bruttozählrate in Impulsen je Minute; ein Kästchen entspricht je 1). Markiere den ersten Messpunkt, der erkennbar von der Geraden der übrigen Messpunkte abweicht.',
    targets: [[7, 3]],
    xMax: 9,
    yMax: 10,
    markers: [
      { x: 0, y: 9 },
      { x: 1, y: 8 },
      { x: 2, y: 7 },
      { x: 3, y: 6 },
      { x: 4, y: 5 },
      { x: 5, y: 4 },
      { x: 6, y: 3 },
      { x: 7, y: 3 },
      { x: 8, y: 3 },
    ],
    solution: '(7 | 3)',
    explanation:
      'Die ersten Punkte (0|9) bis (6|3) liegen auf einer Geraden mit der Steigung −1 je Kästchen. Bei x = 7 würde der Wert 2 erwartet; stattdessen liegt der Punkt bei 3, wie auch der folgende Punkt. Die Kurve läuft in ein Plateau bei ln = 3, also bei etwa e³ ≈ 20 Impulsen je Minute. Das ist die nicht abgezogene Nullrate.',
    fachwissen: FW_HW.ausreisser,
  }),
  multi({
    key: 'hw-multi-zwei-proben',
    q: 'Zwei Proben A und B verschiedener Nuklide werden unabhängig voneinander gemessen. In der Auftragung ln (Zählrate) über der Zeit verläuft die Gerade von A steiler als die von B. Welche Aussagen treffen zu?',
    correct: [
      'Die Zerfallskonstante von A ist größer als die von B.',
      'Die Halbwertszeit von A ist kleiner als die von B.',
      'Aus der Steigung allein folgt nichts über die Anfangszählraten der beiden Proben.',
    ],
    wrong: [
      'Die Probe A enthielt anfangs mehr Kerne als die Probe B.',
      'Die mittlere Lebensdauer von A ist größer als die von B.',
      'Die Zählrate von A nimmt in gleichen Zeitspannen um denselben absoluten Betrag ab, die von B dagegen exponentiell.',
    ],
    explanation:
      'Die Steigung der ln-Geraden ist −λ; eine steilere Gerade bedeutet ein größeres λ und damit T½ = ln 2 / λ und τ = 1/λ kleiner. Der Achsenabschnitt ln N₀ (bzw. ln R₀) ist unabhängig von der Steigung, deshalb sagt die Steilheit nichts über die Anfangsmenge. Beide Zählraten sinken exponentiell, also in gleichen Zeitspannen um einen festen Faktor; bei A ist dieser Faktor kleiner als bei B.',
    fachwissen: FW_HW.zweiProben,
  }),
  mc({
    key: 'hw-mc-unsicherheit',
    q: 'Aus einer ln-Auswertung erhält man die Zerfallskonstante λ mit einer relativen Unsicherheit von 4 %. Die Halbwertszeit wird mit T½ = ln 2 / λ berechnet. Welche relative Unsicherheit hat T½?',
    correct: 'Ebenfalls etwa 4 %, denn beim Bilden eines Kehrwerts bleibt die relative Unsicherheit unverändert.',
    wrong: [
      'Etwa 8 %, weil beim Bilden des Kehrwerts die relative Unsicherheit verdoppelt wird.',
      'Etwa 2 %, weil ln 2 kleiner als 1 ist und die Unsicherheit dadurch halbiert wird.',
      'Etwa 16 %, weil sich die relative Unsicherheit beim Kehrwert quadriert.',
    ],
    explanation:
      'T½ = ln 2 · λ⁻¹ ist eine Potenzfunktion von λ mit dem Exponenten −1. Daher gilt ΔT½/T½ = |−1| · Δλ/λ = 4 %. Der Faktor ln 2 ist eine exakte Konstante und verändert die relative Unsicherheit nicht. Bei einer Rechnung mit λ² würde man dagegen 8 % erhalten.',
    fachwissen: FW_HW.unsicherheit,
  }),
  mc({
    key: 'hw-mc-mischung',
    q: 'Eine Probe enthält zwei unabhängig voneinander zerfallende Nuklide mit sehr verschiedenen Halbwertszeiten (2 min und 3 h) und anfangs vergleichbarer Aktivität. Man misst die Gesamtzählrate eine Stunde lang und trägt ln (Zählrate) über der Zeit auf. Wie sieht die Kurve aus?',
    correct: 'Sie fällt zunächst steil und geht dann in eine flachere Gerade über, deren Steigung zum langlebigen Nuklid gehört.',
    wrong: [
      'Sie ist eine einzige Gerade, deren Steigung dem Mittelwert beider Zerfallskonstanten entspricht.',
      'Sie ist eine Gerade mit der Steigung des kurzlebigen Nuklids, weil dieses die Messung dominiert.',
      'Sie fällt zunächst und steigt nach einigen Minuten wieder an, weil das langlebige Nuklid nachgeliefert wird.',
    ],
    explanation:
      'Die Zählraten addieren sich. Anfangs trägt das kurzlebige Nuklid viel bei, die Kurve fällt steil. Nach etwa 10 min ist seine Zählrate auf unter ein Dreißigstel gesunken, und die Summe wird vom langlebigen Nuklid bestimmt: ln R fällt dann auf einer Geraden mit der kleinen Steigung −λ₂. Aus dem späten Geradenstück lässt sich T½ des langlebigen Nuklids ablesen; die Differenz zur Geraden liefert das kurzlebige. Die beiden Nuklide stehen nicht in einer Zerfallsreihe, daher gibt es keine Nachlieferung.',
    fachwissen: FW_HW.mischung,
  }),
)

// ─── 4) Spaltung und Fusion quantitativ ──────────────────────────────────────

const FW_SP = {
  massenbilanz: fw(
    'Die frei werdende Energie ist Q = (Summe der Massen vor der Reaktion − Summe der Massen danach)·c². Das einlaufende Neutron zählt auf der Eingangsseite mit, die frei werdenden Neutronen auf der Ausgangsseite.',
  ),
  bindung: fw(
    'Die Bindungsenergie eines Kerns ist B = A·(B/A). Die bei einer Reaktion frei werdende Energie ist die Summe der Bindungsenergien der Produkte minus die der Ausgangskerne; ein freies Neutron hat die Bindungsenergie 0.',
  ),
  generationen: fw(
    'Nach n Generationen hat sich die Zahl der Spaltungen auf das k^n-Fache vervielfacht. Gleichungen mit der Unbekannten im Exponenten löst man mit Logarithmen.',
  ),
  moderation: fw(
    'Pro Stoß sinkt der Logarithmus der Neutronenenergie im Mittel um einen festen Betrag ξ, der von der Masse der Stoßpartner abhängt. Nach n Stößen ist ln E um n·ξ gesunken.',
  ),
  pp: fw(
    'Atommassen schließen die Elektronen der Hülle ein. Mit Atommassen vergleicht man deshalb vier Wasserstoffatome mit einem Heliumatom; die Positronen zerstrahlen mit Elektronen, ihre Ruheenergie ist in der Massendifferenz enthalten.',
  ),
  sonne: fw(
    'Die abgestrahlte Leistung L ist die Energie je Sekunde. Der Anteil der Masse, der in Energie umgewandelt wird, ist der Quotient aus Massendifferenz und Anfangsmasse; aus E = m·c² folgt die umgesetzte Masse.',
  ),
  ppSchritte: fw(
    'In der pp-Kette entsteht zuerst aus zwei Protonen schwerer Wasserstoff (Deuterium), dann Helium-3 und am Ende Helium-4. Jeder Schritt benötigt die Produkte des vorangehenden.',
  ),
  kFaktor: fw(
    'Der Multiplikationsfaktor k ist das Verhältnis der Zahl der Spaltungen in zwei aufeinanderfolgenden Generationen. Ob die Zahl der Spaltungen wächst, gleich bleibt oder abnimmt, hängt allein davon ab, ob k größer, gleich oder kleiner als 1 ist.',
  ),
  verzoegert: fw(
    'Unmittelbar nach der Spaltung werden die prompten Neutronen frei, einige Spaltprodukte setzen weitere Neutronen erst später durch ihren Zerfall frei. Für die Regelbarkeit ist die mittlere Zeit zwischen zwei Generationen entscheidend.',
  ),
  schwach: fw(
    'Bei der schwachen Wechselwirkung ist die Reaktionswahrscheinlichkeit pro Stoß extrem klein, bei der starken Wechselwirkung viel größer. Die Rate der langsamsten Stufe bestimmt die Rate der gesamten Kette.',
  ),
  proKilogramm: fw(
    'Chemische Reaktionen setzen je Atom einige eV frei, Kernreaktionen einige MeV je Kern. Beim Vergleich je Kilogramm zählt neben der Energie je Reaktion auch, wie viele Teilchen ein Kilogramm enthält.',
  ),
  baum: fw(
    'Bei einem Multiplikationsfaktor k vervielfacht sich die Zahl der Spaltungen von Generation zu Generation mit dem Faktor k. Die Zahl in einer Generation ergibt sich aus der Zahl der Spaltungen zu Beginn.',
  ),
  neutronenbilanz: fw(
    'Von den bei einer Spaltung frei werdenden Neutronen löst nur ein Teil weitere Spaltungen aus. Neutronen gehen durch Absorption ohne Spaltung und durch Austritt aus dem Reaktorkern verloren.',
  ),
  vergleich: fw(
    'Spaltung und Fusion setzen Energie frei, weil die Bindungsenergie je Nukleon im Produkt größer ist als im Ausgangszustand. Wie viel Energie je Reaktion und je Kilogramm frei wird, unterscheidet sich aber stark.',
  ),
  spaltkette: fw(
    'Beim β⁻-Zerfall wandelt sich ein Neutron in ein Proton um, die Nukleonenzahl A bleibt gleich. Jeder Zerfall ist im N-Z-Diagramm ein Schritt zu einem Nachbarfeld.',
  ),
  schwelle: fw(
    'Ein Kern kann spalten, wenn seine Anregungsenergie die Spaltbarriere übersteigt. Beim Neutroneneinfang wird die Bindungsenergie des Neutrons als Anregungsenergie frei, dazu kommt die kinetische Energie des Neutrons.',
  ),
  nachwaerme: fw(
    'Bei der Spaltung entstehen meist neutronenreiche, radioaktive Spaltprodukte. Jeder radioaktive Zerfall setzt Energie frei, unabhängig davon, wodurch der zerfallende Kern entstanden ist.',
  ),
} as const

const spaltung: Topic['generate'] = mixedVariants(
  val({
    key: 'sp-val-xe-sr-q',
    q: 'Bei der Spaltung U-235 + n → Xe-140 + Sr-94 + 2 n sind die Atommassen: U-235: 235,043930 u; Xe-140: 139,921640 u; Sr-94: 93,915361 u; Neutron: 1,008665 u (1 u = 931,5 MeV/c²). Berechne die frei werdende Energie Q. Gib das Ergebnis in MeV an.',
    value: 184.7,
    unit: 'MeV',
    eps: 1.8,
    explanation:
      'Vor der Reaktion: 235,043930 u + 1,008665 u = 236,052595 u. Danach: 139,921640 u + 93,915361 u + 2 · 1,008665 u = 235,854331 u. Die Massendifferenz ist 0,198264 u, das entspricht 0,198264 · 931,5 MeV ≈ 184,7 MeV. Etwa 85 % davon erscheinen als kinetische Energie der beiden Spaltprodukte.',
    fachwissen: FW_SP.massenbilanz,
  }),
  val({
    key: 'sp-val-ba-kr-bindung',
    q: 'Die Bindungsenergie je Nukleon beträgt für U-235: 7,591 MeV, für Ba-141: 8,327 MeV und für Kr-92: 8,512 MeV. Berechne die Energie, die bei der Spaltung U-235 + n → Ba-141 + Kr-92 + 3 n frei wird. Gib das Ergebnis in MeV an.',
    value: 173.3,
    unit: 'MeV',
    eps: 2,
    explanation:
      'Die Bindungsenergien der Kerne sind B(U-235) = 235 · 7,591 MeV ≈ 1 783,9 MeV, B(Ba-141) = 141 · 8,327 MeV ≈ 1 174,1 MeV und B(Kr-92) = 92 · 8,512 MeV ≈ 783,1 MeV. Die Differenz der Produkte minus Ausgangskern beträgt 1 174,1 + 783,1 − 1 783,9 ≈ 173,3 MeV. Die Spaltprodukte sind fester gebunden als der Urankern; die Differenz wird frei.',
    fachwissen: FW_SP.bindung,
  }),
  val({
    key: 'sp-val-generationen',
    q: 'In einer Anordnung löst jede Spaltung im Mittel 1,02 neue Spaltungen in der nächsten Generation aus (Multiplikationsfaktor k = 1,02). Nach wie vielen Generationen hat sich die Zahl der Spaltungen je Generation verdoppelt? Verwende ln 2 = 0,693 und ln 1,02 = 0,0198. Gib die Zahl der Generationen an.',
    value: 35,
    unit: 'Generationen',
    eps: 0.5,
    explanation:
      'Gesucht ist n mit 1,02ⁿ = 2. Es folgt n = ln 2 / ln 1,02 = 0,693 / 0,0198 ≈ 35. Bei einer Generationszeit von 0,1 ms wären das nur 3,5 ms. Ohne verzögerte Neutronen ließe sich schon ein Faktor k = 1,02 nicht mehr regeln.',
    fachwissen: FW_SP.generationen,
  }),
  val({
    key: 'sp-val-moderation-graphit',
    q: 'Ein Spaltneutron startet mit 2,0 MeV und soll auf die thermische Energie 0,025 eV abgebremst werden. Bei jedem Stoß mit einem Kohlenstoffkern im Graphit sinkt ln E im Mittel um ξ = 0,158. Wie viele Stöße sind im Mittel nötig? Verwende ln(8·10⁷) = 18,2. Gib die Zahl der Stöße an.',
    value: 115,
    unit: 'Stöße',
    eps: 2,
    explanation:
      'Das Energieverhältnis ist 2,0 MeV / 0,025 eV = 8·10⁷ mit ln(8·10⁷) ≈ 18,2. Pro Stoß sinkt ln E um 0,158, also sind n = 18,2 / 0,158 ≈ 115 Stöße nötig. Für Wasser ist ξ ≈ 0,92, dort genügen etwa 20 Stöße. Wasser bremst also mit weniger Stößen, Graphit fängt dafür weniger Neutronen ein.',
    fachwissen: FW_SP.moderation,
  }),
  val({
    key: 'sp-val-pp-bilanz',
    q: 'In der pp-Kette der Sonne entsteht aus vier Wasserstoffkernen ein Heliumkern: 4 ¹H → ⁴He + 2 e⁺ + 2 νₑ; die beiden Positronen zerstrahlen mit Elektronen. Atommassen: H-1: 1,007825 u; He-4: 4,002603 u (1 u = 931,5 MeV/c²). Berechne die der Massendifferenz entsprechende Energie je gebildetem Heliumkern. Gib das Ergebnis in MeV an.',
    value: 26.7,
    unit: 'MeV',
    eps: 0.1,
    explanation:
      'Vor der Reaktion: 4 · 1,007825 u = 4,031300 u, danach 4,002603 u. Die Massendifferenz ist 0,028697 u, das entspricht 0,028697 · 931,5 MeV ≈ 26,7 MeV. Etwa 0,5 MeV davon tragen die Neutrinos aus der Sonne hinaus. Rund 0,7 % der Masse des Wasserstoffs wird in Energie umgewandelt.',
    fachwissen: FW_SP.pp,
  }),
  val({
    key: 'sp-val-sonne-wasserstoff',
    q: 'Die Sonne strahlt die Leistung 3,85·10²⁶ W ab. Sie deckt sie durch Fusion von Wasserstoff zu Helium, wobei 0,71 % der Masse des Wasserstoffs in Energie umgewandelt werden (c = 3,00·10⁸ m/s). Wie viel Wasserstoff wird pro Sekunde fusioniert? Gib das Ergebnis in Millionen Tonnen je Sekunde an (1 Mio. t = 10⁹ kg).',
    value: 602.5,
    unit: 'Mio. t/s',
    eps: 6,
    explanation:
      'Die je Sekunde umgesetzte Masse ist Δm = L/c² = 3,85·10²⁶ W / (3,00·10⁸ m/s)² ≈ 4,28·10⁹ kg, also etwa 4,3 Millionen Tonnen. Das sind 0,71 % des fusionierten Wasserstoffs: 4,28·10⁹ kg / 0,0071 ≈ 6,0·10¹¹ kg = 602 Millionen Tonnen je Sekunde. Der Wasserstoffvorrat im Sonnenkern (größenordnungsmäßig 10²⁹ kg) reicht trotzdem für Milliarden Jahre.',
    fachwissen: FW_SP.sonne,
  }),
  sort({
    key: 'sp-sort-pp',
    q: 'Bringe die Reaktionen der pp-Kette in die richtige Reihenfolge.',
    labels: [
      'p + p → ²H + e⁺ + νₑ',
      '²H + p → ³He + γ',
      '³He + ³He → ⁴He + p + p',
    ],
    explanation:
      'Zuerst fusionieren zwei Protonen zu Deuterium; dabei wandelt sich ein Proton in ein Neutron um. Das Deuterium nimmt ein weiteres Proton auf und bildet ³He. Zwei ³He-Kerne ergeben ⁴He und setzen zwei Protonen wieder frei. Die ersten beiden Reaktionen müssen je zweimal ablaufen, damit zwei ³He-Kerne zur Verfügung stehen.',
    fachwissen: FW_SP.ppSchritte,
  }),
  pairs({
    key: 'sp-pairs-k',
    q: 'Der Multiplikationsfaktor k beschreibt eine Kettenreaktion. Ordne jedem Wert das Verhalten der Kettenreaktion zu.',
    pairs: [
      ['0 < k < 1', 'Unterkritisch: Die Zahl der Spaltungen sinkt von Generation zu Generation, bleibt aber zunächst noch vorhanden.'],
      ['k = 1', 'Kritisch: Die Zahl der Spaltungen je Generation bleibt konstant, die Leistung ist stationär.'],
      ['k > 1', 'Überkritisch: Die Zahl der Spaltungen wächst von Generation zu Generation exponentiell.'],
      ['k = 0', 'Kein Neutron löst eine weitere Spaltung aus, die Reaktion endet nach einer Generation.'],
    ],
    extra: 'Die Zahl der Neutronen sinkt, aber die Leistung des Reaktors steigt.',
    explanation:
      'k ist das Verhältnis der Spaltungen zweier aufeinanderfolgender Generationen. Für 0 < k < 1 nimmt die Zahl ab, für k = 1 bleibt sie konstant, für k > 1 steigt sie nach der Potenzfunktion kⁿ. Für k = 0 gibt es keine Folgespaltung. Leistung und Zahl der Spaltungen sind proportional; sinkt die Neutronenzahl, sinkt auch die Leistung.',
    fachwissen: FW_SP.kFaktor,
  }),
  multi({
    key: 'sp-multi-verzoegerte-neutronen',
    q: 'Welche Aussagen über verzögerte Neutronen bei der Spaltung von U-235 sind richtig?',
    correct: [
      'Etwa 0,65 % der Spaltneutronen werden erst Sekunden nach der Spaltung beim Zerfall von Spaltprodukten frei.',
      'Sie verlängern die mittlere Zeit zwischen zwei Generationen von etwa 0,1 ms auf rund 0,1 s.',
      'Liegt k nur um weniger als 0,65 % über 1, lässt sich die Reaktion mit Regelstäben beherrschen.',
    ],
    wrong: [
      'Sie entstehen im Moderator und nicht in den Spaltprodukten.',
      'Sie machen einen Reaktor bei jedem Wert von k größer als 1 unbeherrschbar.',
      'Ohne verzögerte Neutronen wäre ein Reaktor leichter regelbar, weil jede Generation schneller verliefe.',
    ],
    explanation:
      'Verzögerte Neutronen stammen aus dem Zerfall bestimmter Spaltprodukte und tauchen mit Verzögerungen von bis zu etwa einer Minute auf. Sie strecken die mittlere Generationszeit stark und lassen dem Regelsystem Zeit. Solange k − 1 kleiner als ihr Anteil ist, bleibt die Kettenreaktion von den verzögerten Neutronen abhängig und damit gut regelbar. Eine schnellere Generationenfolge würde die Regelung erschweren.',
    fachwissen: FW_SP.verzoegert,
  }),
  mc({
    key: 'sp-mc-flaschenhals',
    q: 'Die pp-Kette läuft in der Sonne sehr langsam ab: Ein einzelnes Proton im Sonnenzentrum fusioniert im Mittel erst nach etwa zehn Milliarden Jahren. Welcher Schritt ist der Flaschenhals der Kette?',
    correct: 'p + p → ²H + e⁺ + νₑ, denn dabei wandelt sich ein Proton in ein Neutron um, ein Vorgang der schwachen Wechselwirkung.',
    wrong: [
      'Die Verschmelzung zweier ³He-Kerne, weil dazu vier Teilchen zugleich auf engem Raum zusammentreffen müssen.',
      'Die Aussendung des γ-Quants bei ²H + p → ³He + γ, weil in der Sonne keine Photonen entstehen können.',
      'Die Abstoßung zweier Protonen, weil sie bei der Temperatur im Sonnenkern grundsätzlich nicht überwunden wird.',
    ],
    explanation:
      'Im ersten Schritt muss sich ein Proton in ein Neutron umwandeln. Das geschieht über die schwache Wechselwirkung und ist extrem unwahrscheinlich; sie bremst die gesamte Kette und sorgt für die lange Lebensdauer der Sonne. Die späteren Schritte laufen im Vergleich dazu fast sofort ab. Die Coulomb-Abstoßung wird durch Tunneleffekt und Wärmebewegung gelegentlich überwunden.',
    fachwissen: FW_SP.schwach,
  }),
  sort({
    key: 'sp-sort-energie-kg',
    q: 'Ordne die Energiequellen nach der Energie, die je Kilogramm Brennstoff frei wird, beginnend mit der kleinsten.',
    labels: [
      'Verbrennung von Steinkohle',
      'Verbrennung von Wasserstoff mit Sauerstoff',
      'Spaltung von U-235',
      'Fusion von Wasserstoff zu Helium (pp-Kette)',
    ],
    explanation:
      'Steinkohle liefert etwa 3·10⁷ J/kg, Wasserstoff in der Verbrennung etwa 1,4·10⁸ J/kg. Bei der Spaltung von U-235 werden rund 173 MeV je Kern mit einer Masse von 235 u frei, das sind etwa 7·10¹³ J/kg. Bei der pp-Kette werden 26,7 MeV je vier Wasserstoffatome (4,03 u) frei, das sind etwa 6·10¹⁴ J/kg. Je Reaktion liefert die Spaltung mehr, je Kilogramm aber die Fusion.',
    fachwissen: FW_SP.proKilogramm,
  }),
  bars({
    key: 'sp-bar-generationen',
    q: 'Modell: Jede Spaltung löst in der nächsten Generation genau zwei weitere Spaltungen aus (k = 2). In Generation 0 findet eine Spaltung statt. Trage im Säulendiagramm die Zahl der Spaltungen der Generationen 0 bis 4 ein.',
    categories: ['Gen. 0', 'Gen. 1', 'Gen. 2', 'Gen. 3', 'Gen. 4'],
    data: [1, 2, 4, 8, 16],
    yMax: 16,
    step: 1,
    yLabel: 'Spaltungen',
    explanation:
      'Bei k = 2 verdoppelt sich die Zahl der Spaltungen mit jeder Generation: 1, 2, 4, 8, 16, also 2ⁿ in der Generation n. Schon nach 40 Generationen wären es über eine Billion. Ohne Begrenzung durch Neutronenverluste und Regelung wächst eine Kettenreaktion damit exponentiell.',
    fachwissen: FW_SP.baum,
  }),
  multi({
    key: 'sp-multi-neutronenbilanz',
    q: 'Bei der Spaltung von U-235 durch ein thermisches Neutron werden im Mittel 2,43 Neutronen frei. Welche Aussagen zur Neutronenbilanz in einem Reaktor mit k = 1 treffen zu?',
    correct: [
      'Von den freigesetzten Neutronen löst im Mittel genau eines eine weitere Spaltung aus.',
      'Die übrigen Neutronen gehen durch Absorption ohne Spaltung und durch Austritt aus dem Reaktorkern verloren.',
      'Ein größerer Reaktorkern verringert den relativen Neutronenverlust durch die Oberfläche.',
    ],
    wrong: [
      'Alle freigesetzten Neutronen lösen je eine Spaltung aus; sonst wäre k kleiner als 1.',
      'Die Neutronenverluste hängen nur vom Volumen des Reaktorkerns ab, nicht von seiner Oberfläche.',
      'Im kritischen Reaktor wird bei jeder Spaltung nur ein Neutron frei.',
    ],
    explanation:
      'Für k = 1 muss von den 2,43 Neutronen je Spaltung im Mittel genau eines die nächste Spaltung auslösen. Die anderen werden von Uran-238, Moderator, Strukturmaterial und Regelstäben absorbiert oder entweichen. Der Verlust durch Austritt wächst mit der Oberfläche, die Erzeugung mit dem Volumen; deshalb gibt es eine kritische Größe, und größere Kerne verlieren relativ weniger.',
    fachwissen: FW_SP.neutronenbilanz,
  }),
  multi({
    key: 'sp-multi-vergleich',
    q: 'Welche Aussagen vergleichen Kernspaltung und Kernfusion richtig?',
    correct: [
      'Je Kernreaktion setzt die Spaltung von U-235 (rund 170 bis 200 MeV) mehr Energie frei als die pp-Kette (26,7 MeV).',
      'Je Kilogramm Brennstoff liefert die Fusion von Wasserstoff mehr Energie als die Spaltung von U-235.',
      'Fusion erfordert sehr hohe Temperaturen, damit die Kerne die Coulomb-Abstoßung überwinden können.',
    ],
    wrong: [
      'Bei der Spaltung bleiben keine radioaktiven Produkte zurück.',
      'Die Fusion in der Sonne wird durch eine Neutronen-Kettenreaktion aufrechterhalten.',
      'Bei beiden Prozessen nimmt die Bindungsenergie je Nukleon ab.',
    ],
    explanation:
      'Die Spaltung von Uran liefert mehr Energie je Reaktion (etwa 0,7 MeV je Nukleon), die Fusion mehr je Masse (bei der pp-Kette etwa 6,7 MeV je Wasserstoffkern). Fusion braucht Temperaturen von Millionen Kelvin, um die elektrische Abstoßung zu überwinden. Spaltprodukte sind meist radioaktiv, und die Fusion in der Sonne beruht auf Stößen, nicht auf einer Neutronenkette. In beiden Fällen steigt die Bindungsenergie je Nukleon.',
    fachwissen: FW_SP.vergleich,
  }),
  drawSeg({
    key: 'sp-draw-spaltproduktkette',
    q: 'Spaltprodukte sind neutronenreich und wandeln sich in Ketten von β⁻-Zerfällen bei konstanter Nukleonenzahl A = 137 um: Te-137 (Z = 52) → I-137 → Xe-137 → Cs-137 → Ba-137 (stabil). Zeichne den Weg im N-Z-Diagramm als Streckenzug aus vier Strecken, jeweils vom Mutterkern zum Tochterkern. Waagerechte Achse x: N − 80, senkrechte Achse y: Z − 50; ein Kästchen entspricht je 1.',
    xMax: 7,
    yMax: 8,
    segments: [
      [[5, 2], [4, 3]],
      [[4, 3], [3, 4]],
      [[3, 4], [2, 5]],
      [[2, 5], [1, 6]],
    ],
    solution: 'Te-137 (5 | 2), I-137 (4 | 3), Xe-137 (3 | 4), Cs-137 (2 | 5), Ba-137 (1 | 6)',
    explanation:
      'Te-137 hat N = 137 − 52 = 85 und liegt bei (5|2). Jeder β⁻-Zerfall erhöht Z um 1 und senkt N um 1, der Weg läuft also diagonal nach links oben: I-137 (Z = 53, N = 84) bei (4|3), Xe-137 (54, 83) bei (3|4), Cs-137 (55, 82) bei (2|5) und Ba-137 (56, 81) bei (1|6). Die Kette endet beim stabilen Ba-137, weil sich das Verhältnis von Neutronen zu Protonen dem Stabilitätstal angenähert hat.',
    fachwissen: FW_SP.spaltkette,
    instruction: 'Zeichne vier Strecken mit dem Streckenwerkzeug; die Endpunkte liegen auf Gitterpunkten:',
  }),
  mc({
    key: 'sp-mc-u238-schwelle',
    q: 'In dieser Aufgabe gilt: Beim Einfang eines thermischen Neutrons durch U-235 entsteht U-236 mit etwa 6,5 MeV Anregungsenergie bei einer Spaltbarriere von etwa 6 MeV. Beim Einfang durch U-238 entsteht U-239 mit nur etwa 4,8 MeV Anregungsenergie bei ebenfalls etwa 6 MeV Barriere. Was folgt für U-238?',
    correct: 'Thermische Neutronen spalten U-238 praktisch nicht; erst schnelle Neutronen mit mehr als etwa 1 MeV können es spalten.',
    wrong: [
      'U-238 lässt sich auf keine Weise spalten, weil es zu viele Neutronen und zu wenige Protonen hat.',
      'U-238 wird von thermischen Neutronen am stärksten gespalten, weil es schwerer ist als U-235.',
      'Die Spaltung von U-238 benötigt keine Neutronen, weil Urankerne grundsätzlich spontan und sofort spalten.',
    ],
    explanation:
      'Der angeregte Kern spaltet nur, wenn die Anregungsenergie die Barriere übertrifft. U-236 (gerade Neutronenzahl) gewinnt durch die Paarung der Neutronen mehr Bindungsenergie als U-239 (ungerade Neutronenzahl), deshalb reichen bei U-235 langsame Neutronen. Bei U-238 fehlen rund 1 bis 1,5 MeV, die ein schnelles Neutron als kinetische Energie mitbringen muss. U-238 spaltet daher nur durch schnelle Neutronen, und es ist deshalb nicht der Brennstoff der Kettenreaktion mit thermischen Neutronen.',
    fachwissen: FW_SP.schwelle,
  }),
  mc({
    key: 'sp-mc-nachzerfallswaerme',
    q: 'Ein Kernreaktor wird durch Einfahren der Regelstäbe abgeschaltet: Die Kettenreaktion bricht ab (k deutlich kleiner als 1). Trotzdem erzeugt der Reaktorkern noch längere Zeit Wärme und muss weiter gekühlt werden. Was ist die Ursache?',
    correct: 'Die radioaktiven Spaltprodukte zerfallen weiter und setzen dabei Energie frei; ihre Aktivität klingt nur allmählich ab.',
    wrong: [
      'Die verzögerten Neutronen halten die Kettenreaktion nach dem Abschalten dauerhaft aufrecht.',
      'Der Moderator gibt die beim Bremsen der Neutronen aufgenommene Energie erst später wieder ab.',
      'Die Regelstäbe erwärmen sich beim Einfahren stark und erhitzen dadurch die Brennstäbe.',
    ],
    explanation:
      'Die Spaltprodukte enthalten Kerne mit Halbwertszeiten von Sekunden bis Jahren. Ihre β⁻- und γ-Strahlung wird im Kern in Wärme umgewandelt (Nachzerfallswärme); sie beträgt unmittelbar nach dem Abschalten einige Prozent der früheren thermischen Leistung und nimmt dann nach dem Zerfallsgesetz ab. Verzögerte Neutronen sind nach etwa einer Minute versiegt, und Regelstäbe und Moderator speichern keine Spaltenergie.',
    fachwissen: FW_SP.nachwaerme,
  }),
)

// ─── 5) Aktivität und Zerfallsgesetz ─────────────────────────────────────────

const FW_AK = {
  spezifisch: fw(
    'Die spezifische Aktivität ist die Aktivität je Masse. Eine Masse m eines Nuklids mit der molaren Masse M enthält N = m/M·N_A Kerne; die Aktivität folgt aus A = λ·N mit λ = ln 2 / T½.',
  ),
  spezifischSort: fw(
    'Die spezifische Aktivität eines reinen Nuklids ist A/m = λ·N_A/M mit λ = ln 2 / T½. Sie hängt also nur von Halbwertszeit und molarer Masse ab, nicht von der Probenmenge.',
  ),
  kalium: fw(
    'Natürliches Kalium ist ein Isotopengemisch; radioaktiv ist nur das Isotop K-40, dessen Anteil an der Gesamtzahl der Kaliumatome klein ist. Die Aktivität ist A = λ·N mit der Zahl N der K-40-Kerne.',
  ),
  masseAusA: fw(
    'Aus A = λ·N folgt N = A/λ. Die Masse ergibt sich aus der Teilchenzahl über m = N·M/N_A.',
  ),
  verzweigung: fw(
    'Die Zerfallskonstante λ ist die Wahrscheinlichkeit je Zeit, dass ein Kern überhaupt zerfällt. Wie sich die Zerfälle auf mehrere Zerfallsarten verteilen, beschreiben die Verzweigungsverhältnisse.',
  ),
  gleicheAktivitaet: fw(
    'Aus A = λ·N folgt N = A/λ. Die Zerfallskonstante ergibt sich aus der Halbwertszeit über λ = ln 2 / T½.',
  ),
  maximum: fw(
    'Die Kernzahl der Tochter ändert sich durch zwei Prozesse: Nachlieferung durch die Mutter und eigenen Zerfall. An einem Maximum einer Funktion ist ihre Ableitung null.',
  ),
  leistung: fw(
    'Aktivität ist die Zahl der Zerfälle je Sekunde. Die Leistung ist die je Sekunde umgesetzte Energie, also Zerfälle je Sekunde mal Energie je Zerfall.',
  ),
  ableitung: fw(
    'Die Ableitung dN/dt beschreibt die momentane Änderungsrate der Kernzahl. Weil die Kernzahl abnimmt, ist sie negativ.',
  ),
  tangente: fw(
    'Die Steigung einer Kurve in einem Punkt ist die Steigung ihrer Tangente dort; sie ist die Ableitung der Funktion. Die Ableitung von e^(−t/τ) ist −(1/τ)·e^(−t/τ).',
  ),
  tangenteAussagen: fw(
    'Die Tangente einer Kurve im Punkt t = 0 beschreibt, wie die Kurve in diesem Punkt anfängt zu fallen. Mit der Ableitung von e^(−t/τ) lässt sich die Tangentengleichung aufstellen.',
  ),
  nachbildung: fw(
    'Im Generator liefert die Mutter ständig Tochterkerne nach, während die Tochter selbst zerfällt. Ist die Mutter sehr langlebig, bleibt ihre Aktivität während der betrachteten Zeit praktisch konstant.',
  ),
  elution: fw(
    'Beim Eluieren wird das Tochternuklid ausgespült, die Mutter bleibt im Generator. Danach beginnt die Nachbildung der Tochter von Neuem.',
  ),
  gleichgewicht: fw(
    'Die Aktivität der Tochter ergibt sich aus Nachlieferung durch die Mutter und eigenem Zerfall. Entscheidend ist, wie die Halbwertszeiten beider Nuklide zueinander stehen.',
  ),
  groessen: fw(
    'Aktivität, spezifische Aktivität und Aktivitätskonzentration bezeichnen dieselbe Zerfallsrate in verschiedenen Bezugsgrößen. Die Zerfallskonstante ist dagegen eine Eigenschaft des Nuklids und nicht der Probe.',
  ),
  zaehlrate: fw(
    'Ein Zählrohr erfasst nur die Strahlung, die in sein Fenster fällt, und weist nicht jedes Teilchen nach. Die Strahlung einer punktförmigen Quelle verteilt sich auf immer größere Kugelflächen.',
  ),
  generator: fw(
    'Beim Eluieren wird nur das Tochternuklid ausgespült, das Mutternuklid bleibt im Generator. Jedes Nuklid zerfällt mit seiner eigenen Halbwertszeit, unabhängig von dem, was um es herum geschieht.',
  ),
  kalibrierung: fw(
    'Die Aktivität nimmt wie die Kernzahl exponentiell ab: A(t) = A₀·e^(−λ·t) mit λ = ln 2 / T½. Der Exponent ist das Verhältnis aus Zeit und mittlerer Lebensdauer.',
  ),
} as const

const aktivitaet: Topic['generate'] = mixedVariants(
  val({
    key: 'ak-val-kr85-spezifisch',
    q: 'Kr-85 hat die Halbwertszeit 10,76 a (1 a = 3,156·10⁷ s) und die molare Masse 85 g/mol. Berechne seine spezifische Aktivität, also die Aktivität je Gramm reinem Kr-85. Verwende ln 2 = 0,693 und N_A = 6,022·10²³ 1/mol. Gib das Ergebnis in TBq/g an (1 TBq = 10¹² Bq).',
    value: 14.5,
    unit: 'TBq/g',
    eps: 0.2,
    explanation:
      'Die Halbwertszeit ist 10,76 · 3,156·10⁷ s ≈ 3,396·10⁸ s, also λ = 0,693 / 3,396·10⁸ s ≈ 2,04·10⁻⁹ 1/s. Ein Gramm enthält N = 6,022·10²³ / 85 ≈ 7,08·10²¹ Kerne. Die Aktivität ist A = λ·N ≈ 1,45·10¹³ Bq, also rund 14,5 TBq je Gramm.',
    fachwissen: FW_AK.spezifisch,
  }),
  sort({
    key: 'ak-sort-spezifisch',
    q: 'Ordne vier reine Nuklide nach ihrer spezifischen Aktivität (Aktivität je Gramm), beginnend mit der kleinsten. Angegeben sind Halbwertszeit und molare Masse.',
    labels: [
      'K-40 (T½ = 1,25·10⁹ a, 40 g/mol)',
      'Ba-133 (T½ = 10,5 a, 133 g/mol)',
      'Kr-85 (T½ = 10,76 a, 85 g/mol)',
      'Ir-192 (T½ = 73,8 d, 192 g/mol)',
    ],
    explanation:
      'Es gilt A/m = ln 2 · N_A / (T½ · M). K-40: etwa 2,6·10⁵ Bq/g, Ba-133: etwa 9,5·10¹² Bq/g, Kr-85: etwa 1,4·10¹³ Bq/g, Ir-192: etwa 3,4·10¹⁴ Bq/g. Die Halbwertszeit entscheidet am stärksten, die molare Masse wirkt nur schwach; Ba-133 und Kr-85 haben fast dieselbe Halbwertszeit, bei Ba-133 sind aber mehr Gramm je Mol nötig.',
    fachwissen: FW_AK.spezifischSort,
  }),
  val({
    key: 'ak-val-kalium-aktivitaet',
    q: 'In natürlichem Kalium (molare Masse 39,1 g/mol) sind 0,0117 % der Atome K-40. K-40 hat die Halbwertszeit 1,248·10⁹ a (1 a = 3,156·10⁷ s). Berechne die Aktivität von 1,00 g natürlichem Kalium mit ln 2 = 0,693 und N_A = 6,022·10²³ 1/mol. Gib das Ergebnis in Bq an.',
    value: 31.7,
    unit: 'Bq',
    eps: 0.6,
    explanation:
      'In 1,00 g Kalium stecken 6,022·10²³ / 39,1 ≈ 1,54·10²² Atome, davon 1,17·10⁻⁴ als K-40, also N ≈ 1,80·10¹⁸ Kerne. Die Zerfallskonstante ist λ = 0,693 / (1,248·10⁹ · 3,156·10⁷ s) ≈ 1,76·10⁻¹⁷ 1/s. Damit ist A = λ·N ≈ 31,7 Bq. In einem Menschen mit etwa 140 g Kalium sind das rund 4 400 Zerfälle je Sekunde.',
    fachwissen: FW_AK.kalium,
  }),
  val({
    key: 'ak-val-ir192-masse',
    q: 'Eine Ir-192-Quelle für die Materialprüfung hat die Aktivität 3,7 TBq (T½ = 73,8 d, molare Masse 192 g/mol; 1 d = 86 400 s, ln 2 = 0,693, N_A = 6,022·10²³ 1/mol). Welche Masse Ir-192 enthält sie? Gib das Ergebnis in mg an.',
    value: 10.9,
    unit: 'mg',
    eps: 0.2,
    explanation:
      'Die Halbwertszeit ist 73,8 · 86 400 s ≈ 6,376·10⁶ s und damit λ = 0,693 / 6,376·10⁶ s ≈ 1,087·10⁻⁷ 1/s. Aus N = A/λ = 3,7·10¹² Bq / 1,087·10⁻⁷ 1/s ≈ 3,40·10¹⁹ folgt die Masse m = N·M/N_A = 3,40·10¹⁹ · 192 g / 6,022·10²³ ≈ 1,09·10⁻² g ≈ 10,9 mg. Eine so starke Quelle ist nur so schwer wie ein Reiskorn.',
    fachwissen: FW_AK.masseAusA,
  }),
  val({
    key: 'ak-val-tritium-leistung',
    q: 'Ein Leuchtkörper enthält Tritium (H-3) mit der Aktivität 1,0 GBq (1 GBq = 10⁹ Bq). Jeder β⁻-Zerfall gibt dem Elektron im Mittel die Energie 5,7 keV (1 eV = 1,602·10⁻¹⁹ J); sie wird vollständig in der Leuchtschicht absorbiert. Welche Leistung wird in der Schicht umgesetzt? Gib das Ergebnis in µW an.',
    value: 0.913,
    unit: 'µW',
    eps: 0.01,
    explanation:
      'Je Zerfall werden 5,7 keV = 5,7·10³ · 1,602·10⁻¹⁹ J ≈ 9,13·10⁻¹⁶ J frei. Bei 10⁹ Zerfällen je Sekunde ergibt sich P = 10⁹ s⁻¹ · 9,13·10⁻¹⁶ J ≈ 9,13·10⁻⁷ W = 0,913 µW. Diese kleine Leistung reicht aus, um einen Leuchtstoff dauerhaft schwach leuchten zu lassen.',
    fachwissen: FW_AK.leistung,
  }),
  mc({
    key: 'ak-mc-ableitung',
    q: 'Das Zerfallsgesetz lautet N(t) = N₀·e^(−λ·t). Was gibt der Betrag der Ableitung |dN/dt| zu einem Zeitpunkt t an?',
    correct: 'Die Zahl der Zerfälle je Zeit in der Probe zu diesem Zeitpunkt, also die Aktivität A = λ·N(t).',
    wrong: [
      'Die Zahl der zu diesem Zeitpunkt noch vorhandenen, nicht zerfallenen Kerne der Probe.',
      'Die Wahrscheinlichkeit, mit der ein einzelner Kern in der nächsten Sekunde zerfällt.',
      'Die mittlere Lebensdauer der Kerne, die zu diesem Zeitpunkt noch vorhanden sind.',
    ],
    explanation:
      'Die Ableitung ist dN/dt = −λ·N₀·e^(−λ·t) = −λ·N(t). Ihr Betrag ist die Zahl der Zerfälle je Zeiteinheit, die Aktivität A. Die Wahrscheinlichkeit pro Sekunde für einen einzelnen Kern ist die Zerfallskonstante λ, die nicht von der Probenmenge abhängt. N(t) selbst ist die Zahl der vorhandenen Kerne.',
    fachwissen: FW_AK.ableitung,
  }),
  drawSeg({
    key: 'ak-draw-tangente',
    q: 'Die Zahl N der noch nicht zerfallenen Kerne einer Probe nimmt nach N(t) = N₀·e^(−t/τ) mit der mittleren Lebensdauer τ = 4 h ab. Zu Beginn sind N₀ = 8 Einheiten (1 Einheit = 10²⁰ Kerne) vorhanden. Zeichne die Tangente an die Kurve im Punkt t = 0 vom Punkt (0 | 8) bis zu dem Punkt, an dem sie die waagerechte Achse schneidet. Waagerechte Achse x: Zeit in h, senkrechte Achse y: N in Einheiten von 10²⁰; ein Kästchen entspricht je 1.',
    xMax: 8,
    yMax: 8,
    segments: [[[0, 8], [4, 0]]],
    solution: 'Tangente von (0 | 8) bis (4 | 0)',
    explanation:
      'Die Steigung der Kurve bei t = 0 ist dN/dt = −N₀/τ = −8/4 h = −2 Einheiten je Stunde. Von (0|8) aus fällt die Tangente also um 2 Kästchen je Stunde und erreicht die waagerechte Achse bei t = 4 h = τ, im Punkt (4|0). Die Kurve selbst liegt oberhalb der Tangente, denn die Aktivität nimmt mit der Zeit ab und die Kurve wird flacher.',
    fachwissen: FW_AK.tangente,
    instruction: 'Zeichne eine Strecke mit dem Streckenwerkzeug; die Endpunkte liegen auf Gitterpunkten:',
    cell: 34,
  }),
  drawPoints({
    key: 'ak-draw-rb82-nachbildung',
    q: 'In einem Rb-82-Generator (Mutter Sr-82 mit T½ = 25 d, Tochter Rb-82 mit T½ = 75 s) wird die Tochter vollständig ausgespült; ihre Aktivität im Generator ist danach 0. Trage die Aktivität des nachgebildeten Rb-82 nach 1, 2, 3 und 4 Halbwertszeiten der Tochter als Punkte ein. Während dieser Zeit bleibt die Aktivität der Mutter praktisch konstant. Waagerechte Achse x: Zeit in Halbwertszeiten des Rb-82, senkrechte Achse y: Aktivität des Rb-82 in Einheiten von 1/16 der Aktivität der Mutter (16 entspricht der Mutteraktivität); ein Kästchen entspricht je 1.',
    xMax: 5,
    yMax: 16,
    cell: 24,
    points: [
      [1, 8],
      [2, 12],
      [3, 14],
      [4, 15],
    ],
    solution: '(1 | 8), (2 | 12), (3 | 14), (4 | 15)',
    explanation:
      'Die Tochteraktivität wächst nach A_T = A_M·(1 − 2^(−n)) mit n Halbwertszeiten der Tochter. Für n = 1, 2, 3, 4 ergeben sich 1/2, 3/4, 7/8 und 15/16 der Mutteraktivität, das sind 8, 12, 14 und 15 Einheiten. Die Kurve steigt anfangs steil und nähert sich dann der Mutteraktivität; sie überschreitet sie nicht.',
    fachwissen: FW_AK.nachbildung,
    instruction: 'Setze vier Punkte mit dem Punktwerkzeug auf die Gitterpunkte:',
  }),
  pairs({
    key: 'ak-pairs-gleichgewicht',
    q: 'Ein Mutternuklid zerfällt in ein ebenfalls radioaktives Tochternuklid. Ordne jedem Verhältnis der Halbwertszeiten das Verhalten der Tochteraktivität zu.',
    pairs: [
      [
        'Mutter viel langlebiger als Tochter (T_M ≫ T_T)',
        'Säkulares Gleichgewicht: Die Tochteraktivität nähert sich der Mutteraktivität und bleibt dann gleich groß.',
      ],
      [
        'Mutter etwas langlebiger als Tochter (zum Beispiel T_M = 3·T_T)',
        'Transientes Gleichgewicht: Beide Aktivitäten haben ein festes Verhältnis, die Tochter bleibt aktiver.',
      ],
      [
        'Mutter kurzlebiger als Tochter (T_M < T_T)',
        'Kein Gleichgewicht: Die Tochter reichert sich an, ihre Aktivität übertrifft die der Mutter und klingt später mit T_T ab.',
      ],
    ],
    extra: 'Die Aktivität der Tochter ist zu jeder Zeit genau doppelt so groß wie die der Mutter.',
    explanation:
      'Bei T_M ≫ T_T liefert die Mutter über lange Zeit konstant nach, die Tochter erreicht deren Aktivität. Bei T_M > T_T stellt sich ein konstantes Aktivitätsverhältnis T_M/(T_M − T_T) ein; für T_M = 3·T_T ist es 1,5. Ist die Mutter kurzlebiger, ist sie bald zerfallen, die angesammelte Tochter zerfällt danach mit ihrer eigenen Halbwertszeit weiter.',
    fachwissen: FW_AK.gleichgewicht,
  }),
  pairs({
    key: 'ak-pairs-groessen',
    q: 'Bei der Beschreibung radioaktiver Proben treten mehrere Größen auf. Ordne jeder Größe ihre Bedeutung samt Einheit zu.',
    pairs: [
      ['Aktivität A', 'Zahl der Zerfälle je Zeit in der ganzen Probe (Einheit Bq)'],
      ['Zerfallskonstante λ', 'Zerfallswahrscheinlichkeit je Kern und Zeit (Einheit 1/s)'],
      ['Spezifische Aktivität', 'Aktivität bezogen auf die Masse der Probe (Einheit Bq/kg)'],
      ['Aktivitätskonzentration', 'Aktivität bezogen auf das Volumen, zum Beispiel von Raumluft (Einheit Bq/m³)'],
    ],
    extra: 'Energie, die je Kilogramm Gewebe absorbiert wird (Einheit Gy)',
    explanation:
      'Die Aktivität zählt alle Zerfälle der Probe je Sekunde. Die Zerfallskonstante ist eine Eigenschaft des Nuklids: die Wahrscheinlichkeit, dass ein einzelner Kern in der nächsten Sekunde zerfällt. Spezifische Aktivität und Aktivitätskonzentration beziehen die Aktivität auf Masse bzw. Volumen. Die absorbierte Energie je Kilogramm ist die Energiedosis in Gray und gehört nicht hierher.',
    fachwissen: FW_AK.groessen,
  }),
  multi({
    key: 'ak-multi-zaehlrate',
    q: 'Ein Zählrohr registriert Zerfälle einer Probe mit der Aktivität A. Welche Aussagen zur Zählrate treffen zu?',
    correct: [
      'Bei gleichem Abstand und gleicher Geometrie ist die Zählrate proportional zur Aktivität der Probe.',
      'Die Zählrate ist kleiner als die Aktivität, weil nur ein Teil der Strahlung das Zählrohr trifft und nachgewiesen wird.',
      'Nach Abzug der Nullrate halbiert sich die Nettozählrate in jeder Halbwertszeit des Nuklids.',
    ],
    wrong: [
      'Die Zählrate ist immer gleich der Aktivität, weil jeder Kern genau einen Impuls auslöst.',
      'Eine Verdopplung des Abstands zu einer punktförmigen Quelle halbiert die Zählrate.',
      'Die Nullrate ist ein Maß für die Aktivität der Probe.',
    ],
    explanation:
      'Die Zählrate ist ein fester Bruchteil der Aktivität, solange sich Aufbau und Abstand nicht ändern; sie folgt dem Zerfallsgesetz. Bei einer punktförmigen Quelle verteilt sich die Strahlung auf eine Kugeloberfläche ∝ r²; bei doppeltem Abstand sinkt die Zählrate auf ein Viertel. Die Nullrate gehört zur Umgebung und wird abgezogen.',
    fachwissen: FW_AK.zaehlrate,
  }),
  mc({
    key: 'ak-mc-generator',
    q: 'In einem Isotopengenerator wird das Tochternuklid Ba-137m (T½ = 2,55 min) aus dem Mutternuklid Cs-137 (T½ = 30 a) mit einer Lösung herausgespült. Warum nimmt die Aktivität der gewonnenen Lösung innerhalb weniger Minuten stark ab, obwohl der Cs-137-Vorrat im Generator fast unverändert bleibt?',
    correct: 'Das ausgespülte Ba-137m ist von der Mutter getrennt und zerfällt mit kurzer Halbwertszeit, ohne nachgeliefert zu werden.',
    wrong: [
      'Das Cs-137 verliert beim Spülen den größten Teil seiner Kerne, deshalb entsteht in der Lösung weniger Ba-137m.',
      'Das Ba-137m wird in der Lösung chemisch gebunden und kann danach nicht mehr strahlen, solange es gelöst bleibt.',
      'Die Halbwertszeit von Ba-137m wird durch das Lösungsmittel auf wenige Minuten verkürzt, im Generator beträgt sie Jahre.',
    ],
    explanation:
      'Die Lösung enthält nur das Tochternuklid, aber nicht mehr das Mutternuklid, das nachliefern könnte. Ba-137m zerfällt mit T½ = 2,55 min, nach etwa 25 Minuten ist die Aktivität auf rund ein Tausendstel gesunken. Im Generator selbst baut sich Ba-137m aus dem Cs-137 neu auf. Halbwertszeiten ändern sich weder durch Lösungsmittel noch durch chemische Bindung.',
    fachwissen: FW_AK.generator,
  }),
  multi({
    key: 'ak-multi-tangente',
    q: 'Die Kurve N(t) = N₀·e^(−t/τ) wird mit ihrer Tangente im Punkt t = 0 verglichen. Welche Aussagen treffen zu?',
    correct: [
      'Die Steigung der Tangente bei t = 0 hat den Betrag N₀/τ; das ist die Anfangsaktivität.',
      'Die Tangente schneidet die Zeitachse bei t = τ.',
      'Die Kurve verläuft für t > 0 oberhalb der Tangente.',
    ],
    wrong: [
      'Die Tangente schneidet die Zeitachse bei t = T½.',
      'Die Steigung der Kurve bleibt für alle Zeiten gleich −N₀/τ.',
      'Die Tangente verläuft oberhalb der Kurve, weil N nie größer als N₀ ist.',
    ],
    explanation:
      'Die Ableitung bei t = 0 ist −N₀/τ = −λ·N₀, ihr Betrag ist die Anfangsaktivität. Die Tangente N = N₀·(1 − t/τ) erreicht den Wert 0 bei t = τ. Die Steigung wird mit der Zeit flacher, die Kurve ist nach oben gekrümmt und liegt oberhalb ihrer Tangente. T½ = τ·ln 2 ≈ 0,69·τ liegt davor und ist nicht der Schnittpunkt.',
    fachwissen: FW_AK.tangenteAussagen,
  }),
  multi({
    key: 'ak-multi-elution',
    q: 'Ein Rb-82-Generator (Mutter Sr-82 mit T½ = 25 d, Tochter Rb-82 mit T½ = 75 s) wird vollständig eluiert. Welche Aussagen zur Nachbildung von Rb-82 treffen zu?',
    correct: [
      'Die Aktivität von Rb-82 im Generator steigt anfangs steil und nähert sich der Aktivität von Sr-82.',
      'Nach zehn Halbwertszeiten der Tochter (etwa 12,5 Minuten) ist die Mutteraktivität bis auf etwa ein Promille erreicht.',
      'Wird schon nach wenigen Minuten wieder eluiert, erhält man je Elution weniger Aktivität als nach 12 Minuten.',
    ],
    wrong: [
      'Die Aktivität von Rb-82 übersteigt nach einigen Minuten die von Sr-82.',
      'Die Aktivität der Tochter steigt linear mit der Zeit, bis sie die Mutteraktivität erreicht.',
      'Nach 25 Tagen hat der Generator keine Mutteraktivität mehr, weil Sr-82 vollständig zerfallen ist.',
    ],
    explanation:
      'Die Tochteraktivität folgt A_T = A_M·(1 − 2^(−t/T_T)): anfangs steil, später flach, ohne die Mutteraktivität zu übersteigen. Nach 10 Halbwertszeiten fehlen 2⁻¹⁰ ≈ 0,1 %. Wer früher eluiert, erhält weniger. Nach 25 Tagen ist erst die Hälfte des Sr-82 zerfallen; die Aktivität der Mutter sinkt langsam.',
    fachwissen: FW_AK.elution,
  }),
  val({
    key: 'ak-val-ba133-kalibrierquelle',
    q: 'Eine Ba-133-Kalibrierquelle (T½ = 10,5 a) hatte beim Kauf die Aktivität 350 kBq. Berechne ihre Aktivität nach 2,0 Jahren mit A(t) = A₀·e^(−λ·t) und ln 2 = 0,693. Gib das Ergebnis in kBq an.',
    value: 306.7,
    unit: 'kBq',
    eps: 3,
    explanation:
      'Es ist λ = 0,693 / 10,5 a ≈ 0,0660 1/a und damit λ·t = 0,132. Mit e^(−0,132) ≈ 0,8763 ergibt sich A = 350 kBq · 0,8763 ≈ 307 kBq. In 2 Jahren, also etwa 19 % einer Halbwertszeit, nimmt die Aktivität um etwa 12 % ab.',
    fachwissen: FW_AK.kalibrierung,
  }),
  multi({
    key: 'ak-multi-verzweigung',
    q: 'Ein Nuklid zerfällt zu 70 % durch β⁻-Zerfall und zu 30 % durch α-Zerfall; seine Gesamtzerfallskonstante ist λ. Welche Aussagen über eine Probe dieses Nuklids treffen zu?',
    correct: [
      'Die Aktivität der gesamten Probe ist A = λ·N.',
      'Die α-Aktivität beträgt zu jedem Zeitpunkt 30 % der Gesamtaktivität.',
      'Die Halbwertszeit T½ = ln 2 / λ ist für beide Zerfallsarten dieselbe.',
    ],
    wrong: [
      'Es gibt zwei Halbwertszeiten, eine für den β⁻-Zerfall und eine für den α-Zerfall.',
      'Die α-Aktivität klingt langsamer ab als die β⁻-Aktivität, weil sie seltener auftritt.',
      'Nach einer Halbwertszeit sind 70 % der Kerne durch β⁻-Zerfall zerfallen.',
    ],
    explanation:
      'Jeder Kern zerfällt nur einmal; mit der Wahrscheinlichkeit 0,7 geschieht das durch β⁻-, mit 0,3 durch α-Zerfall. Die Gesamtaktivität λ·N klingt mit einer einzigen Halbwertszeit ab, und beide Teilaktivitäten behalten ihr Verhältnis 70 : 30 bei. Nach einer Halbwertszeit ist die Hälfte aller Kerne zerfallen, davon 35 % aller Kerne durch β⁻- und 15 % durch α-Zerfall.',
    fachwissen: FW_AK.verzweigung,
  }),
  sort({
    key: 'ak-sort-kernzahl',
    q: 'Vier Quellen haben dieselbe Aktivität von 1 MBq. Ordne die Nuklide nach der Zahl der Kerne in der Quelle, beginnend mit der kleinsten Zahl.',
    labels: [
      'Rb-82 (T½ = 75 s)',
      'Ir-192 (T½ = 73,8 d)',
      'Ba-133 (T½ = 10,5 a)',
      'Cs-137 (T½ = 30 a)',
    ],
    explanation:
      'Aus A = λ·N folgt N = A·T½ / ln 2, bei gleicher Aktivität ist N also proportional zur Halbwertszeit. Mit 1 MBq ergibt sich N ≈ 1,1·10⁸ für Rb-82, 9,2·10¹² für Ir-192, 4,8·10¹⁴ für Ba-133 und 1,4·10¹⁵ für Cs-137. Je langlebiger ein Nuklid ist, desto mehr Kerne braucht es für dieselbe Aktivität.',
    fachwissen: FW_AK.gleicheAktivitaet,
  }),
  mc({
    key: 'ak-mc-maximum',
    q: 'In einem Generator wird eine Tochtersubstanz aus einer Mutter nachgebildet, deren Halbwertszeit nur drei- bis viermal so groß ist wie die der Tochter. Nach dem Auswaschen durchläuft die Aktivität der Tochter ein Maximum und fällt dann ab. Was gilt zum Zeitpunkt des Maximums?',
    correct: 'Tochter- und Mutteraktivität sind gleich groß: Nachlieferung und Zerfall der Tochter halten sich dann die Waage.',
    wrong: [
      'Die Mutteraktivität ist null, weil die Mutter zu diesem Zeitpunkt vollständig zerfallen ist.',
      'Die Tochteraktivität ist doppelt so groß wie die Mutteraktivität, weil jeder Mutterkern zwei Tochterkerne liefert.',
      'Die Tochter zerfällt in diesem Moment nicht, weil ihre Kernzahl am größten ist und kein Kern mehr fehlt.',
    ],
    explanation:
      'Die Kernzahl der Tochter ändert sich nach dN_T/dt = A_M − A_T (Nachlieferung minus Zerfall). Am Maximum ist die Ableitung null, also ist A_T = A_M. Die Tochter zerfällt dort weiterhin mit A_T = λ_T·N_T > 0; nur die Zunahme ihrer Kernzahl ist zum Stillstand gekommen. Danach übersteigt der Zerfall die Nachlieferung, und die Aktivität beider Nuklide nimmt gemeinsam ab.',
    fachwissen: FW_AK.maximum,
  }),
)

// ─── Export ──────────────────────────────────────────────────────────────────

/** Szenario-Gruppen (Regel 0c): Aufgaben mit demselben Datensatz teilen eine Content-Identität. */
const SCENARIO_GROUPS: Record<string, string> = {
  // aufbau
  [`${K}au-sort-ueberschuss`]: 'j12lb6-szenario-neutronenueberschuss',
  [`${K}au-bar-zinn`]: 'j12lb6-szenario-neutronenueberschuss',
  [`${K}au-val-kerndichte-al`]: 'j12lb6-szenario-kerndichte',
  [`${K}au-mc-dichte-unabhaengig`]: 'j12lb6-szenario-kerndichte',
  // zerfall
  [`${K}ze-val-po210-q`]: 'j12lb6-szenario-po210',
  [`${K}ze-val-po210-ealpha`]: 'j12lb6-szenario-po210',
  [`${K}ze-val-be7-ec`]: 'j12lb6-szenario-be7',
  [`${K}ze-mc-be7-kein-betaplus`]: 'j12lb6-szenario-be7',
  [`${K}ze-click-be7-tochter`]: 'j12lb6-szenario-be7',
  [`${K}ze-draw-ra223-reihe`]: 'j12lb6-szenario-ra223-reihe',
  [`${K}ze-multi-ra223-tabelle`]: 'j12lb6-szenario-ra223-reihe',
  // halbwert
  [`${K}hw-draw-thoron-ln`]: 'j12lb6-szenario-thoron',
  [`${K}hw-val-thoron-t`]: 'j12lb6-szenario-thoron',
  [`${K}hw-val-kar-alter`]: 'j12lb6-szenario-kar',
  [`${K}hw-mc-lava-uhr`]: 'j12lb6-szenario-kar',
  [`${K}hw-val-nullrate`]: 'j12lb6-szenario-nullrate',
  [`${K}hw-click-ausreisser`]: 'j12lb6-szenario-nullrate',
  [`${K}hw-val-upb-alter`]: 'j12lb6-szenario-upb',
  [`${K}hw-mc-zwei-uhren`]: 'j12lb6-szenario-upb',
  // spaltung
  [`${K}sp-val-pp-bilanz`]: 'j12lb6-szenario-pp',
  [`${K}sp-sort-pp`]: 'j12lb6-szenario-pp',
  [`${K}sp-val-generationen`]: 'j12lb6-szenario-generationen',
  [`${K}sp-bar-generationen`]: 'j12lb6-szenario-generationen',
  [`${K}sp-sort-energie-kg`]: 'j12lb6-szenario-energie-vergleich',
  [`${K}sp-multi-vergleich`]: 'j12lb6-szenario-energie-vergleich',
  // aktivitaet
  [`${K}ak-val-kr85-spezifisch`]: 'j12lb6-szenario-spezifisch',
  [`${K}ak-sort-spezifisch`]: 'j12lb6-szenario-spezifisch',
  [`${K}ak-draw-tangente`]: 'j12lb6-szenario-tangente',
  [`${K}ak-multi-tangente`]: 'j12lb6-szenario-tangente',
  [`${K}ak-draw-rb82-nachbildung`]: 'j12lb6-szenario-rb82',
  [`${K}ak-multi-elution`]: 'j12lb6-szenario-rb82',
}

const withScenarioGroups =
  (gen: Topic['generate']): Topic['generate'] =>
  (rng) => {
    const task = gen(rng)
    const group = task.dedupeKey ? SCENARIO_GROUPS[task.dedupeKey] : undefined
    return group ? { ...task, contentIds: [...(task.contentIds ?? []), group] } : task
  }

export const PHYSIK_J12LK_LB6_NEU_GENERATORS: Record<string, Topic['generate']> = {
  'ph-j12lk-lb6-aufbau': withScenarioGroups(aufbau),
  'ph-j12lk-lb6-zerfall': withScenarioGroups(zerfall),
  'ph-j12lk-lb6-halbwert': withScenarioGroups(halbwert),
  'ph-j12lk-lb6-spaltung': withScenarioGroups(spaltung),
  'ph-j12lk-lb6-aktivitaet': withScenarioGroups(aktivitaet),
}
