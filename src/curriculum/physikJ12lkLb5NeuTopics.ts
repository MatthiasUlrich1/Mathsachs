/**
 * Physik Gymnasium Sachsen, JGS 12 Leistungskurs, Lernbereich 5: Atomvorstellungen.
 * Neu-Aufgabenbanken für bisher leere Themen (händisch formuliert; neu: true / released: false,
 * nur für Prüfer und Entwickler sichtbar).
 *
 * Diese Datei liefert Generatoren für alle IDs in PHYSIK_J12LK_LB5_NEU_TOPIC_IDS:
 *
 *   - ph-j12lk-lb5-bohr           Bohrsches Modell quantitativ (Kraftgleichung, Drehimpuls, Bahnradien, Umlauf, Grenzen)
 *   - ph-j12lk-lb5-niveaus        Energieniveaus allgemein (Termschema lesen, Ionisierung, Ionen mit Z², Potentialtopf)
 *   - ph-j12lk-lb5-spektrum       Spektrallinien als Beobachtung (Gitterspektrometer, Identifikation, Emission/Absorption)
 *   - ph-j12lk-lb5-anregung       Anregungsarten (Stoß, Photon, thermisch), Fluoreszenz/Phosphoreszenz, Laser
 *   - ph-j12lk-lb5-rutherford     Rutherford-Streuung quantitativ (Annäherungsabstand, Winkelverteilung, Folgerungen)
 *   - ph-j12lk-lb5-franck-hertz   Franck-Hertz-Versuch mit Quecksilber und Neon, Kontaktspannung, Emissionslicht
 *   - ph-j12lk-lb5-linienspektrum Serienformeln (Lyman, Balmer, Paschen, ...) und Termschema verknüpft
 *
 * Aufteilung: bohr = Modell und Herleitung; niveaus = allgemeine Niveauschemata (He⁺, Li²⁺, Lithium, Topf);
 * spektrum = Messen und Identifizieren; linienspektrum = Serien des Wasserstoffs; anregung = Wege der
 * Anregung und Laser; rutherford = Streuung; franck-hertz = Versuchsauswertung.
 *
 * Handgeschriebenes Geschwister (physik12lk.ts): ph-j12lk-lb5-atom (Überblick, qualitativ). Diese Fragen kommen
 * hier nicht vor.
 *
 * Abgrenzung (nur gelesen, nichts geändert):
 * - Grundkurs-Gegenstück physikJ12gkLb4NeuTopics.ts (atommodell, spektrum, atomhuelle, franck-hertz): dort
 *   α 5,0 MeV auf Gold, Bohr n = 3 und n = 4 (53 pm, 2 190 km/s), Balmer-Linien H-α, Lyman-α, 486 nm,
 *   Seriengrenze 364,7 nm, Hg 4,9 eV / 253 nm, Na 589 nm, Wolfram-K-Schwelle, Fluoreszenz 254 → 550 nm,
 *   Laserablauf, 37 nA / 40 nA. Hier andere Atome, Ionen und Übergänge (He⁺, Li²⁺, Lithium, Neon, Kalium,
 *   Cadmium, Kupfer, Silber, α mit 7,7 / 8,78 MeV), Hg nur mit gemessenen Maxima (4,83 eV) und ohne die
 *   GK-Zahlen. Auch physikJ12gkLb3NeuTopics.ts (Photoeffekt, Laserpointer 650 nm, Unschärfe) wird nicht
 *   wiederholt; physikJ12lkLb4NeuTopics.ts (Photonen, Quanten) bleibt getrennt; Kerne gehören zu LB6.
 * - Sek I: physikK10Lb2NeuTopics.ts, physikK10Lb3NeuTopics.ts (Spektren, Licht).
 *
 * Konventionen:
 * - Konstanten stehen in jeder Aufgabe, die sie braucht: h·c = 1240 eV·nm, e = 1,602·10⁻¹⁹ C,
 *   m_e = 9,11·10⁻³¹ kg, h = 6,63·10⁻³⁴ J·s, k = 8,99·10⁹ Vm/(As), k·e² = 1,440 MeV·fm, R = 1,097·10⁷ m⁻¹,
 *   k_B = 8,617·10⁻⁵ eV/K. E_n = −13,6 eV·Z²/n² und a₀ = 52,9 pm stehen im Fachwissen.
 * - Eingaben ohne Zehnerpotenz (nm, pm, fm, eV, meV, km/s, „in 10¹⁴ pro Sekunde“); Toleranz etwa 1 %.
 * - Niveau Leistungskurs 12: Exponentialfunktion (Zerfall der Lichtintensität, Boltzmann-Faktor) als gegebene
 *   Formel, Drehimpulsquantisierung und Kraftgleichung des Bohr-Modells, Rutherford-Winkelabhängigkeit
 *   N ∝ 1/sin⁴(θ/2) und tan(θ/2) = d/(2b) als gegebene Formeln, Potentialtopf E_n = n²·h²/(8·m·L²) als Einblick
 *   mit gegebener Formel. Keine Schrödinger-Gleichung, keine Quantenzahlenrechnung. Grenzfälle: Rutherford-Formeln,
 *   Boltzmann-Faktor, Potentialtopf.
 * - Diagramm-Widgets: Das Gitter beschriftet die Achsen nur mit x und y; die Frage nennt Größe und Einheit der
 *   Achsen. Klick- und Zeichenaufgaben liegen auf ganzzahligen Gitterpunkten.
 * - Fachwissen vor dem Prüfen nennt nie die Antwort (nur Formeln, Begriffe, Denkhilfen).
 * - Szenario-Gruppen (SCENARIO_GROUPS, Regel 0c): Aufgaben desselben Datensatzes teilen eine Content-Identität.
 *
 * Regeln (docs/PHYSIK-GYM-AUSBAU-PLAN.md, physik-agent-regeln, physik-content-auftrag-p6.md):
 * - Alles bleibt neu: true / released: false; freigegebene Generatoren werden nicht angefasst.
 *   HAND_WRITTEN gewinnt bei Überschneidung.
 * - Mindestens 12 unabhängige Identitäten je Thema, eigener dedupeKey je Aufgabe (Präfix ph:j12lkn:),
 *   Einfachauswahl höchstens 35 %, Rechnen höchstens 50 %.
 * - Prüfen: npx vitest run physikNeuQuality -t "J12LK LB5:"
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
  meterReadTask,
  mixedVariants,
  multiSelectTask,
  numberLineMultiTask,
  pairMatchTask,
  valueTask,
} from './taskHelpers'
import type { Fachwissen, Task, Topic } from './types'

export const PHYSIK_J12LK_LB5_NEU_TOPIC_IDS: readonly string[] = [
  'ph-j12lk-lb5-bohr',
  'ph-j12lk-lb5-spektrum',
  'ph-j12lk-lb5-niveaus',
  'ph-j12lk-lb5-anregung',
  'ph-j12lk-lb5-rutherford',
  'ph-j12lk-lb5-franck-hertz',
  'ph-j12lk-lb5-linienspektrum',
]

// ─── Hilfsfunktionen (nur in dieser Datei) ───────────────────────────────────

const K = 'ph:j12lkn:lb5-'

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
      solution: `${de(o.value)} ${o.unit}`.trim(),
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
  xRange: [number, number]
  yRange: [number, number]
  explanation: string
  fachwissen: Fachwissen
  instruction?: string
  /** Feste Markierungen im Gitter (z. B. Niveaus). */
  markers?: Array<{ x: number; y: number; label?: string; color?: string }>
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
      ...(o.markers ? { markers: o.markers } : {}),
    }),
    fachwissen: o.fachwissen,
    dedupeKey: `${K}${o.key}`,
  })

type Pt = readonly [number, number]

interface DrawInput {
  key: string
  q: string
  xRange: [number, number]
  yRange: [number, number]
  /** Zu zeichnende Strecken (senkrechte Übergangspfeile). */
  segments?: ReadonlyArray<readonly [Pt, Pt]>
  /** Zu setzende Punkte. */
  points?: ReadonlyArray<Pt>
  /** Zu zeichnende Gerade durch zwei Gitterpunkte. */
  line?: readonly [Pt, Pt]
  solution: string
  explanation: string
  fachwissen: Fachwissen
  instruction: string
  cell?: number
}

/** Zeichenaufgabe auf ganzzahligen Gitterpunkten (Strecken, Punkte, Gerade). */
const draw =
  (o: DrawInput): Gen =>
  () => {
    const objects: CoordinateScene['objects'] = [
      ...(o.points ?? []).map((p, i) => ({ id: `p${i + 1}`, kind: 'point' as const, x: p[0], y: p[1] })),
      ...(o.segments ?? []).map((s, i) => ({
        id: `s${i + 1}`,
        kind: 'segment' as const,
        x1: s[0][0],
        y1: s[0][1],
        x2: s[1][0],
        y2: s[1][1],
      })),
      ...(o.line
        ? [
            {
              id: 'l1',
              kind: 'line' as const,
              x1: o.line[0][0],
              y1: o.line[0][1],
              x2: o.line[1][0],
              y2: o.line[1][1],
            },
          ]
        : []),
    ]
    const tools: Array<'select' | 'point' | 'segment' | 'line' | 'delete'> = ['select']
    if (o.points?.length) tools.push('point')
    if (o.segments?.length) tools.push('segment')
    if (o.line) tools.push('line')
    tools.push('delete')
    const solutionScene: CoordinateScene = {
      xRange: o.xRange,
      yRange: o.yRange,
      cellSize: o.cell ?? 32,
      snap: 'integer',
      objects,
    }
    return {
      ...coordinateDrawTask({
        question: o.q,
        solutionScene,
        solution: o.solution,
        explanation: o.explanation,
        allowedTools: tools,
        instruction: o.instruction,
        xRange: o.xRange,
        yRange: o.yRange,
        snap: 'integer',
      }),
      fachwissen: o.fachwissen,
      dedupeKey: `${K}${o.key}`,
    }
  }

interface MeterInput {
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
  explanation: string
  fachwissen: Fachwissen
  tolerance?: number
}

const meter =
  (o: MeterInput): Gen =>
  () =>
    withFw(
      meterReadTask({
        question: o.q,
        instrument: o.instrument,
        mode: o.mode,
        min: o.min,
        max: o.max,
        majorStep: o.majorStep,
        minorStep: o.minorStep,
        unit: o.unit,
        value: o.value,
        range: o.range,
        solution: o.solution,
        explanation: o.explanation,
        dedupeKey: `${K}${o.key}`,
        ...(o.tolerance !== undefined ? { tolerance: o.tolerance } : {}),
      }),
      o.fachwissen,
    )

// ─── 1) ph-j12lk-lb5-bohr: Bohrsches Modell quantitativ ──────────────────────

const FW_BO = {
  kraft: fw(
    'Auf einer Kreisbahn liefert die Coulomb-Kraft F = e²/(4π·ε₀·r²) die nötige Radialkraft m·v²/r. Mit k = 1/(4π·ε₀) = 8,99·10⁹ Vm/(As) lässt sich daraus die Geschwindigkeit bei gegebenem Radius bestimmen.',
  ),
  herleitung: fw(
    'Das Bohr-Modell verbindet die klassische Kraftgleichung der Kreisbahn mit der Quantisierungsbedingung m·v·r = n·ħ für den Drehimpuls (ħ = h/(2π)). Eliminiert man die Geschwindigkeit aus beiden Gleichungen, bleibt eine Gleichung für den Radius.',
  ),
  rydberg: fw(
    'Im Bohr-Modell des Wasserstoffs gilt für den Bahnradius r_n = n²·a₀ mit a₀ = 52,9 pm und für die Energie E_n = −13,6 eV/n². Zustände mit sehr großer Hauptquantenzahl n heißen Rydberg-Zustände.',
  ),
  umlauf: fw(
    'Bei gleichförmiger Kreisbewegung ist die Umlauffrequenz f = v/(2π·r), die Umlaufdauer ist ihr Kehrwert. Die Zahl der Umläufe in einer Zeit t ist f·t.',
  ),
  drehimpuls: fw(
    'Der Betrag des Bahndrehimpulses einer Kreisbewegung ist L = m·v·r. Als Vergleichsgröße dient ħ = h/(2π) = 1,055·10⁻³⁴ J·s.',
  ),
  debroglie: fw(
    'Nach de Broglie gehört zu einem Teilchen mit dem Impuls p = m·v die Wellenlänge λ = h/p. Der Umfang eines Kreises mit dem Radius r beträgt 2π·r.',
  ),
  grenzen: fw(
    'Ein Modell beurteilt man danach, welche Messungen es richtig beschreibt und wo es versagt. Das Bohr-Modell kennt nur die Hauptquantenzahl n und beschreibt Elektronen als Teilchen auf Kreisbahnen.',
  ),
  skala: fw(
    'Aus Kraftgleichung und Drehimpulsquantisierung folgen r_n und v_n als Potenzausdrücke in n, m und e. Skalierungsfragen beantwortet man, indem man im Ausdruck die Abhängigkeit von der geänderten Größe aufsucht und die übrigen Größen festhält.',
  ),
  tabelle: fw(
    'Aus Kraftgleichung und Drehimpulsquantisierung folgen alle Größen des Wasserstoffatoms als Potenzen der Hauptquantenzahl n. Die Umlaufdauer ergibt sich aus T = 2π·r/v.',
  ),
  ionen: fw(
    'Für Ein-Elektron-Ionen mit der Kernladungszahl Z gilt im Bohr-Modell r_n = n²·a₀/Z und v_n = Z·v₁/n mit v₁ = 2,19·10⁶ m/s. Die Umlaufdauer ist T = 2π·r/v.',
  ),
  achse: fw(
    'Der Bahnradius im Bohr-Modell des Wasserstoffs wächst mit der Hauptquantenzahl n, der Bohr-Radius ist a₀ = 52,9 pm = 0,0529 nm. Auf der Achse stehen Längen in nm.',
  ),
} as const

const bohr: Topic['generate'] = mixedVariants(
  mc({
    key: 'bo-kraftgleichung',
    q: 'Im Bohr-Modell kreist das Elektron mit der Geschwindigkeit v auf einer Kreisbahn vom Radius r um das ruhende Proton. Welche Gleichung drückt aus, dass die Coulomb-Kraft die nötige Radialkraft liefert?',
    correct: 'e²/(4π·ε₀·r²) = m·v²/r',
    wrong: [
      'e²/(4π·ε₀·r) = m·v²/r',
      'e²/(4π·ε₀·r²) = m·v²·r',
      'e²/(4π·ε₀·r²) = m·v/r²',
    ],
    explanation:
      'Die Coulomb-Kraft zwischen Elektron und Proton hat den Betrag F = e²/(4π·ε₀·r²), die Radialkraft einer Kreisbewegung ist m·v²/r. Beide müssen übereinstimmen. Die Gleichung mit r statt r² im Nenner beschreibt die potentielle Energie, nicht die Kraft.',
    fachwissen: FW_BO.herleitung,
  }),
  val({
    key: 'bo-v-aus-r',
    q: 'Auf der innersten Bohr-Bahn des Wasserstoffatoms hat das Elektron den Abstand r₁ = 52,9 pm vom Proton. Berechne seine Bahngeschwindigkeit aus der Bedingung, dass die Coulomb-Kraft die Radialkraft liefert. Rechne mit k = 8,99·10⁹ Vm/(As), e = 1,602·10⁻¹⁹ C und m_e = 9,11·10⁻³¹ kg. Gib das Ergebnis in km/s an.',
    value: 2188,
    unit: 'km/s',
    eps: 22,
    explanation:
      'Aus k·e²/r² = m·v²/r folgt v = √(k·e²/(m·r)). Es ist k·e² = 8,99·10⁹ · (1,602·10⁻¹⁹)² ≈ 2,307·10⁻²⁸ J·m und m·r = 9,11·10⁻³¹ kg · 5,29·10⁻¹¹ m ≈ 4,819·10⁻⁴¹ kg·m. Der Quotient ist 4,788·10¹² m²/s², die Wurzel ergibt v ≈ 2,19·10⁶ m/s = 2 188 km/s, rund ein Prozent der Lichtgeschwindigkeit.',
    fachwissen: FW_BO.kraft,
  }),
  val({
    key: 'bo-rydberg-radius',
    q: 'Ein Wasserstoffatom wird in einen Rydberg-Zustand mit n = 40 angeregt. Wie groß ist der Bahnradius des Elektrons im Bohr-Modell? Gib das Ergebnis in nm an.',
    value: 84.6,
    unit: 'nm',
    eps: 0.9,
    explanation:
      'Es ist r₄₀ = 40² · a₀ = 1 600 · 52,9 pm = 84 640 pm ≈ 84,6 nm. Das ist etwa 160-mal so viel wie der normale Atomdurchmesser von rund 0,1 nm; Rydberg-Atome sind deshalb so empfindlich gegen äußere Felder.',
    fachwissen: FW_BO.rydberg,
  }),
  val({
    key: 'bo-rydberg-energie',
    q: 'Das Elektron eines Wasserstoffatoms befindet sich im Rydberg-Zustand n = 40. Wie viel Energie muss man mindestens aufwenden, um es aus diesem Zustand vom Proton zu lösen? Gib das Ergebnis in meV an (1 eV = 1000 meV).',
    value: 8.5,
    unit: 'meV',
    eps: 0.1,
    explanation:
      'Die Energie des Zustands ist E₄₀ = −13,6 eV/1 600 = −0,0085 eV = −8,5 meV. Für die Ablösung muss man diesen Betrag aufbringen, denn der freie Zustand liegt bei E = 0. Die thermische Energie k_B·T bei Zimmertemperatur (etwa 25 meV) ist größer als diese Bindungsenergie, solche Atome sind daher extrem empfindlich gegen Stöße.',
    fachwissen: FW_BO.rydberg,
  }),
  val({
    key: 'bo-umlauf-n2',
    q: 'Im Bohr-Modell läuft das Elektron des Wasserstoffatoms auf der Bahn n = 2 mit der Geschwindigkeit 1,094·10⁶ m/s auf einem Kreis mit dem Radius 211,6 pm. Wie viele Umläufe führt es pro Sekunde aus? Gib das Ergebnis in 10¹⁴ Umläufen pro Sekunde an.',
    value: 8.23,
    unit: '10¹⁴ pro Sekunde',
    eps: 0.09,
    explanation:
      'Die Umlauffrequenz ist f = v/(2π·r) = 1,094·10⁶ m/s / (2π · 2,116·10⁻¹⁰ m) ≈ 8,23·10¹⁴ s⁻¹. Das Elektron umläuft den Kern also rund 800 Billionen Mal pro Sekunde, deutlich schneller als jede Messelektronik verfolgen könnte.',
    fachwissen: FW_BO.umlauf,
  }),
  val({
    key: 'bo-drehimpuls-n5',
    q: 'Auf der Bohr-Bahn n = 5 des Wasserstoffatoms hat das Elektron die Geschwindigkeit 4,38·10⁵ m/s und den Bahnradius 1,3225 nm. Berechne den Betrag seines Bahndrehimpulses mit m_e = 9,11·10⁻³¹ kg und gib ihn in Einheiten von 10⁻³⁴ J·s an.',
    value: 5.28,
    unit: '10⁻³⁴ J·s',
    eps: 0.06,
    explanation:
      'Es ist L = m·v·r = 9,11·10⁻³¹ kg · 4,38·10⁵ m/s · 1,3225·10⁻⁹ m ≈ 5,28·10⁻³⁴ J·s. Geteilt durch ħ = 1,055·10⁻³⁴ J·s ergibt das 5,0: Der Drehimpuls auf der n-ten Bahn ist n·ħ, hier also 5·ħ. Diese Bedingung legt die erlaubten Bahnen fest.',
    fachwissen: FW_BO.drehimpuls,
  }),
  multi({
    key: 'bo-stehende-welle',
    q: 'Das Elektron im Wasserstoffatom wird auf der Bohr-Bahn n = 6 als Materiewelle mit der de-Broglie-Wellenlänge λ = h/(m·v) beschrieben. Welche Aussagen zu den Bohr-Bahnen sind richtig?',
    correct: [
      'Auf den Umfang der n-ten Bahn passen genau n Wellenlängen, die Elektronenwelle bildet eine stehende Welle.',
      'Die de-Broglie-Wellenlänge des Elektrons ist auf der Bahn n = 6 sechsmal so groß wie auf der Bahn n = 1.',
      'Die Bedingung 2π·r = n·λ ist gleichwertig mit der Drehimpulsbedingung m·v·r = n·ħ.',
    ],
    wrong: [
      'Die de-Broglie-Wellenlänge ist auf allen Bahnen gleich groß, weil das Elektron immer dieselbe Masse hat.',
      'Auf der innersten Bahn passen sechs Wellenlängen auf den Umfang, weil das Elektron dort am schnellsten ist.',
    ],
    explanation:
      'Aus 2π·r = n·λ und λ = h/(m·v) folgt m·v·r = n·h/(2π) = n·ħ. Da die Geschwindigkeit wie 1/n abnimmt, wächst λ = h/(m·v) proportional zu n: Auf der Bahn n = 6 ist λ sechsmal so groß wie auf der innersten Bahn, dort passt genau eine Wellenlänge auf den Umfang. Dass die Masse gleich bleibt, ändert nichts, denn die Geschwindigkeit ist verschieden.',
    fachwissen: FW_BO.debroglie,
  }),
  multi({
    key: 'bo-postulate',
    q: 'Das Bohrsche Modell ergänzt die klassische Mechanik der Kreisbahn um zusätzliche Annahmen. Welche Aussagen gehören zu diesen Annahmen?',
    correct: [
      'Auf den erlaubten Bahnen strahlt das Elektron nicht, obwohl es beschleunigt wird.',
      'Beim Übergang zwischen zwei erlaubten Bahnen wird ein Photon mit h·f = |E_i − E_f| ausgesandt oder aufgenommen.',
      'Erlaubt sind nur Bahnen, auf denen der Bahndrehimpuls ein ganzzahliges Vielfaches von ħ ist.',
    ],
    wrong: [
      'Das Elektron strahlt auf jeder Bahn ständig Energie ab und nähert sich deshalb allmählich dem Kern.',
      'Der Bahnradius des Elektrons kann jeden beliebigen Wert annehmen, nur seine Energie ist quantisiert.',
    ],
    explanation:
      'Bohr nimmt an, dass das Elektron auf bestimmten Bahnen strahlungsfrei umläuft, dass nur Bahnen mit L = n·ħ erlaubt sind und dass Strahlung nur bei Übergängen entsteht (h·f = Energiedifferenz). Die klassische Elektrodynamik würde dagegen ständiges Abstrahlen und einen Absturz in den Kern verlangen; und weil Radius und Energie über die Kraftgleichung zusammenhängen, sind beide quantisiert.',
    fachwissen: fw(
      'Das Bohr-Modell verbindet die klassische Kraftgleichung der Kreisbahn mit zusätzlichen Annahmen über Drehimpuls und Strahlung. Für Übergänge wird die Energiebilanz ΔE = h·f verwendet.',
    ),
  }),
  multi({
    key: 'bo-grenzen-multi',
    q: 'Welche Aussagen beschreiben tatsächliche Grenzen des Bohrschen Atommodells?',
    correct: [
      'Es kann die Aufspaltung der Spektrallinien in dicht benachbarte Linien (Feinstruktur) nicht erklären.',
      'Es liefert für den Grundzustand den Drehimpuls ħ, die Quantenmechanik dagegen den Wert null.',
      'Es erlaubt keine Aussage über die relativen Helligkeiten der Spektrallinien.',
    ],
    wrong: [
      'Es liefert für die Balmer-Linien des Wasserstoffs Wellenlängen, die um einige Prozent danebenliegen.',
      'Es verletzt bei einem Übergang zwischen zwei Bahnen den Energieerhaltungssatz.',
    ],
    explanation:
      'Die Energiewerte E_n = −13,6 eV/n² und damit die Wellenlängen der Hauptlinien des Wasserstoffs gibt das Modell sehr genau wieder, Energieerhaltung gilt bei jedem Übergang (ΔE = h·f). Es versagt aber bei Feinstruktur, Intensitäten, Mehrelektronenatomen und beim Bahnbegriff: Der Grundzustand hat in Wirklichkeit den Bahndrehimpuls null.',
    fachwissen: FW_BO.grenzen,
  }),
  mc({
    key: 'bo-grenze-fein',
    q: 'Mit einem hochauflösenden Spektrometer erscheint jede Linie des Wasserstoffspektrums als Gruppe dicht benachbarter Linien. Was folgt daraus für das Bohr-Modell?',
    correct: 'Es ist unvollständig: Es kennt nur die Hauptquantenzahl n und kann diese Aufspaltung nicht beschreiben.',
    wrong: [
      'Es ist völlig widerlegt, weil die Hauptlinien des Spektrums bei falschen Wellenlängen liegen.',
      'Es gilt nur, wenn sich das leuchtende Gas in einem starken äußeren Magnetfeld befindet.',
      'Es bestätigt, dass die Elektronen auch zwischen den erlaubten Bahnen umlaufen können.',
    ],
    explanation:
      'Die Lage der Hauptlinien stimmt mit dem Modell überein, die Aufspaltung (Feinstruktur) entsteht durch Effekte, die das Modell nicht enthält, etwa die Wechselwirkung von Bahn- und Eigendrehimpuls des Elektrons. Das Modell ist damit eine gute, aber unvollständige Näherung.',
    fachwissen: FW_BO.grenzen,
  }),
  mc({
    key: 'bo-grenze-drehimpuls',
    q: 'Im Bohr-Modell hat das Elektron im Grundzustand des Wasserstoffatoms den Bahndrehimpuls L = ħ. Die Quantenmechanik liefert für denselben Zustand den Bahndrehimpuls null. Wie ist das einzuordnen?',
    correct: 'Die Energiewerte stimmen überein, das Bild einer Kreisbahn mit L = ħ ist dagegen nicht haltbar.',
    wrong: [
      'Beide Aussagen sind gleichwertig, weil ħ in der Quantenmechanik gleich null gesetzt wird.',
      'Das Bohr-Modell ist hier genauer, weil es den Drehimpuls berücksichtigt und die Quantenmechanik nicht.',
      'Die Quantenmechanik widerlegt damit auch die Energiewerte E_n = −13,6 eV/n² des Modells.',
    ],
    explanation:
      'Die Energieniveaus des Wasserstoffs folgen auch aus der Quantenmechanik zu −13,6 eV/n². Das Elektron ist dort aber nicht auf einer Bahn, sondern als Wahrscheinlichkeitsverteilung um den Kern verteilt; im Grundzustand ist sie kugelsymmetrisch und trägt keinen Bahndrehimpuls.',
    fachwissen: FW_BO.grenzen,
  }),
  cause({
    key: 'bo-skalierung',
    q: 'Im Bohr-Modell hängen Radius und Geschwindigkeit des Elektrons von Naturkonstanten und von n ab. Gedanklich wird jeweils eine Größe verändert, alles andere bleibt gleich. Ordne jeder Änderung die Folge für das Wasserstoffatom zu.',
    pairs: [
      ['Die Elektronenmasse wäre doppelt so groß (Grundzustand).', 'Der Bahnradius halbiert sich.'],
      ['Die Elementarladung wäre doppelt so groß (Grundzustand).', 'Der Bahnradius sinkt auf ein Viertel.'],
      ['Das Elektron wird von n = 1 nach n = 3 angeregt.', 'Der Bahnradius wird neunmal so groß.'],
      ['Das Elektron wird von n = 2 nach n = 6 angeregt.', 'Die Bahngeschwindigkeit sinkt auf ein Drittel.'],
    ],
    extra: 'Die Bahngeschwindigkeit wird neunmal so groß.',
    leftTitle: 'Änderung',
    rightTitle: 'Folge',
    explanation:
      'Aus r_n = n²·4π·ε₀·ħ²/(m·e²) folgt: doppelte Masse halbiert r, doppelte Ladung teilt r durch 4, n von 1 auf 3 vervielfacht r mit 9. Die Geschwindigkeit v_n = e²/(2ε₀·h·n) ist umgekehrt proportional zu n, von n = 2 auf n = 6 sinkt sie also auf ein Drittel.',
    fachwissen: FW_BO.skala,
  }),
  mc({
    key: 'bo-radius-formel',
    q: 'Aus der Kraftgleichung e²/(4π·ε₀·r²) = m·v²/r und der Bedingung m·v·r = n·ħ ergibt sich der Radius der n-ten Bahn. Welche Formel ist richtig?',
    correct: 'r_n = n²·4π·ε₀·ħ²/(m·e²)',
    wrong: [
      'r_n = n·4π·ε₀·ħ²/(m·e²)',
      'r_n = n²·4π·ε₀·ħ/(m·e²)',
      'r_n = n²·ħ²/(4π·ε₀·m·e²)',
    ],
    explanation:
      'Aus der Quantisierung folgt v = n·ħ/(m·r). Eingesetzt in e²/(4π·ε₀·r) = m·v² ergibt sich e²/(4π·ε₀·r) = n²·ħ²/(m·r²) und damit r = n²·4π·ε₀·ħ²/(m·e²). Das Quadrat von ħ und n stammt aus dem Quadrat von v, die Konstante ε₀ steht im Zähler, weil die Coulomb-Kraft 1/(4π·ε₀) enthält.',
    fachwissen: FW_BO.herleitung,
  }),
  pairs({
    key: 'bo-tabelle',
    q: 'Ordne jeder Größe des Wasserstoffatoms im Bohr-Modell ihre Abhängigkeit von der Hauptquantenzahl n zu (r₁, v₁, E₁, T₁ sind die Werte der innersten Bahn).',
    pairs: [
      ['Bahnradius r_n', 'n²·r₁'],
      ['Bahngeschwindigkeit v_n', 'v₁/n'],
      ['Gesamtenergie E_n', 'E₁/n²'],
      ['Umlaufdauer T_n', 'n³·T₁'],
    ],
    extra: 'n·v₁',
    explanation:
      'Der Radius wächst mit n², die Geschwindigkeit nimmt wie 1/n ab, die Energie wie 1/n². Für die Umlaufdauer gilt T = 2π·r/v = 2π·n²·r₁·n/v₁ = n³·T₁, sie wächst also mit n³. Eine Geschwindigkeit n·v₁ gäbe es nicht, weil das Elektron auf weiter außen liegenden Bahnen langsamer ist.',
    fachwissen: FW_BO.tabelle,
  }),
  sort({
    key: 'bo-ordnung-umlauf',
    q: 'Das Bohr-Modell lässt sich auf Ein-Elektron-Ionen mit der Kernladungszahl Z übertragen. Ordne die vier Zustände nach der Umlaufdauer des Elektrons, die kürzeste zuerst.',
    labels: ['Wasserstoff, n = 1', 'He⁺-Ion, n = 2', 'Li²⁺-Ion, n = 3', 'Wasserstoff, n = 2'],
    explanation:
      'Aus T = 2π·r/v mit r ∝ n²/Z und v ∝ Z/n folgt T ∝ n³/Z². Relativ zum Wasserstoff-Grundzustand ergibt das: Wasserstoff n = 1 gleich 1, He⁺ mit n = 2 gleich 8/4 = 2, Li²⁺ mit n = 3 gleich 27/9 = 3 und Wasserstoff mit n = 2 gleich 8.',
    fachwissen: FW_BO.ionen,
  }),
  nl({
    key: 'bo-radien-achse',
    q: 'Im Bohr-Modell des Wasserstoffatoms gilt r_n = n²·a₀ mit a₀ = 0,0529 nm. Platziere die Bahnradien der Rydberg-Zustände n = 8, 12, 16 und 20 auf der Achse (Radius in nm).',
    min: 0,
    max: 25,
    step: 5,
    snap: 0.1,
    tolerance: 0.5,
    labelEvery: 1,
    items: [
      { id: 'n8', label: 'n = 8', value: 3.4 },
      { id: 'n12', label: 'n = 12', value: 7.6 },
      { id: 'n16', label: 'n = 16', value: 13.5 },
      { id: 'n20', label: 'n = 20', value: 21.2 },
    ],
    solution: 'n = 8: 3,4 nm; n = 12: 7,6 nm; n = 16: 13,5 nm; n = 20: 21,2 nm',
    explanation:
      'Es ist r₈ = 64 · 0,0529 nm ≈ 3,4 nm, r₁₂ = 144 · 0,0529 nm ≈ 7,6 nm, r₁₆ = 256 · 0,0529 nm ≈ 13,5 nm und r₂₀ = 400 · 0,0529 nm ≈ 21,2 nm. Die Abstände der Marken wachsen, weil r mit n² zunimmt.',
    fachwissen: FW_BO.achse,
    instruction: 'Ziehe jede Marke auf den passenden Radius:',
  }),
)

// ─── 2) ph-j12lk-lb5-niveaus: Energieniveaus allgemein ────────────────────────

const FW_NI = {
  ion: fw(
    'Für Ein-Elektron-Ionen mit der Kernladungszahl Z gilt im Bohr-Modell E_n = −13,6 eV·Z²/n². Die Ionisierungsenergie ist der Energiebetrag, der nötig ist, um ein Elektron aus seinem Zustand auf E = 0 zu heben.',
  ),
  uebergang: fw(
    'Beim Übergang zwischen zwei Niveaus gilt für das Photon E = |E_i − E_f| = h·c/λ mit h·c = 1240 eV·nm. Die Niveaus von Ein-Elektron-Ionen folgen E_n = −13,6 eV·Z²/n² mit der Kernladungszahl Z.',
  ),
  zuordnung: fw(
    'Die Ionisierungsenergie des Grundzustands eines Ein-Elektron-Ions ist 13,6 eV·Z². Sie wächst also quadratisch mit der Kernladungszahl.',
  ),
  achse: fw(
    'Bei Ein-Elektron-Ionen liegen die Niveaus bei E_n = −13,6 eV·Z²/n². Auf der Achse stehen Energien in eV, E = 0 ist die Grenze zum freien Elektron.',
  ),
  modell: fw(
    'Im Termschema stehen waagerechte Linien für die Energieniveaus eines Atoms, tiefer liegende Niveaus sind stärker gebunden. Beim Absorbieren oder Aussenden eines Photons ändert sich die Energie des Atoms genau um die Photonenenergie.',
  ),
  photon: fw(
    'Ein Photon kann von einem Atom nur absorbiert werden, wenn seine Energie genau zu einem Übergang passt oder wenn sie die Ionisierungsenergie übersteigt. Überschüssige Energie bei der Ionisation erhält das freie Elektron als kinetische Energie.',
  ),
  topf: fw(
    'Für ein Elektron in einem eindimensionalen Potentialtopf der Breite L gilt als Einblick E_n = n²·h²/(8·m·L²) mit n = 1, 2, 3, …; eine Quantisierung entsteht, weil nur stehende Elektronenwellen in den Topf passen. Dabei gilt 1 eV = 1,602·10⁻¹⁹ J.',
  ),
  topfWelle: fw(
    'Beim Übergang zwischen zwei Topfzuständen entspricht die Photonenenergie dem Unterschied der Energien, E = h·c/λ mit h·c = 1240 eV·nm. Die Energien folgen E_n = n²·h²/(8·m·L²).',
  ),
  topfSkala: fw(
    'Im Ausdruck E_n = n²·h²/(8·m·L²) stehen n, die Masse m und die Breite L in Potenzen. Eine Änderung einer dieser Größen wirkt daher mit der entsprechenden Potenz auf die Energie.',
  ),
  nullpunkt: fw(
    'Im Termschema wird die Gesamtenergie des Atoms aufgetragen, die Lage des Nullpunkts der Energieskala ist eine Festlegung. Die Gesamtenergie des Elektrons setzt sich aus kinetischer und potentieller Energie zusammen.',
  ),
  lithium: fw(
    'Im Termschema des Lithiumatoms bestimmt das äußere Elektron die Linien im sichtbaren Bereich. Die Wellenlänge eines Übergangs folgt aus λ = h·c/ΔE mit h·c = 1240 eV·nm.',
  ),
  vergleich: fw(
    'Ein-Elektron-Ionen mit Kernladungszahl Z haben im Bohr-Modell die Niveaus E_n = −13,6 eV·Z²/n² und die Bahnradien r_n = n²·a₀/Z. Photonenenergien ergeben sich als Differenz zweier Niveaus.',
  ),
  ionenSort: fw(
    'Die Ionisierungsenergie eines Zustands ist der Betrag seiner Energie E_n = −13,6 eV·Z²/n². Sie hängt von der Kernladungszahl Z und der Hauptquantenzahl n ab.',
  ),
  abstand: fw(
    'Die Niveaus der Ein-Elektron-Systeme folgen E_n = −13,6 eV·Z²/n². Der Abstand zweier benachbarter Niveaus ist die Differenz E_{n+1} − E_n.',
  ),
} as const

const niveaus: Topic['generate'] = mixedVariants(
  val({
    key: 'ni-he-ionisierung',
    q: 'Das He⁺-Ion (Kernladungszahl 2) besitzt nur ein Elektron, das sich im Grundzustand befindet. Wie viel Energie braucht man mindestens, um es vom Ion zu lösen? Gib das Ergebnis in eV an.',
    value: 54.4,
    unit: 'eV',
    eps: 0.5,
    explanation:
      'Für den Grundzustand (n = 1) ist E₁ = −13,6 eV · 2² = −54,4 eV. Um das Elektron auf E = 0 zu heben, braucht man 54,4 eV. Das ist viermal so viel wie beim Wasserstoffatom, weil die doppelte Kernladung das Elektron viel stärker bindet.',
    fachwissen: FW_NI.ion,
  }),
  val({
    key: 'ni-he-lyman',
    q: 'Ein He⁺-Ion im Zustand n = 2 geht in den Grundzustand über. Welche Wellenlänge hat das ausgesandte Photon? Gib das Ergebnis in nm an (h·c = 1240 eV·nm).',
    value: 30.4,
    unit: 'nm',
    eps: 0.4,
    explanation:
      'Es ist E₂ = −54,4/4 eV = −13,6 eV und E₁ = −54,4 eV. Die Photonenenergie beträgt ΔE = 40,8 eV, die Wellenlänge ist λ = 1240 eV·nm / 40,8 eV ≈ 30,4 nm. Das liegt im extremen Ultraviolett und ist deshalb nur im Vakuum messbar.',
    fachwissen: FW_NI.uebergang,
  }),
  val({
    key: 'ni-li-ionisation',
    q: 'Ein Li²⁺-Ion (Kernladungszahl 3) im Grundzustand soll durch ein einzelnes Photon ionisiert werden. Welche größte Wellenlänge darf das Photon haben? Gib das Ergebnis in nm an (h·c = 1240 eV·nm).',
    value: 10.1,
    unit: 'nm',
    eps: 0.15,
    explanation:
      'Die Ionisierungsenergie beträgt 13,6 eV · 3² = 122,4 eV. Die größte zulässige Wellenlänge gehört zur kleinsten Photonenenergie, also λ = 1240 eV·nm / 122,4 eV ≈ 10,1 nm. Längerwellige Photonen haben zu wenig Energie, kürzerwellige sind ebenfalls möglich.',
    fachwissen: FW_NI.ion,
  }),
  mc({
    key: 'ni-ion-zuordnung',
    q: 'Ein Ion besitzt nur ein einziges Elektron. Die Ionisierungsenergie seines Grundzustands beträgt 217,6 eV. Um welches Ion handelt es sich?',
    correct: 'Be³⁺ (Kernladungszahl 4)',
    wrong: ['Li²⁺ (Kernladungszahl 3)', 'B⁴⁺ (Kernladungszahl 5)', 'He⁺ (Kernladungszahl 2)'],
    explanation:
      'Aus 13,6 eV · Z² = 217,6 eV folgt Z² = 16, also Z = 4. Das ist das Berylliumion Be³⁺. Für Z = 3 ergäben sich 122,4 eV, für Z = 5 genau 340 eV.',
    fachwissen: FW_NI.zuordnung,
  }),
  mc({
    key: 'ni-grundzustand-emission',
    q: 'Ein Atom im Grundzustand sendet ohne äußere Einwirkung kein Licht aus. Wie lässt sich das mit dem Termschema erklären?',
    correct: 'Es gibt kein tieferes Niveau, in das es unter Abgabe eines Photons übergehen könnte.',
    wrong: [
      'Der Grundzustand hat die Energie null, ein Übergang liefert also keine Photonenenergie.',
      'Im Grundzustand ruht das Elektron, ein ruhendes Elektron kann kein Photon aussenden.',
      'Atome senden nur Photonen aus, wenn sie zuvor ionisiert wurden und Energie haben.',
    ],
    explanation:
      'Bei einer Emission geht das Atom in ein energetisch tieferes Niveau über und gibt die Differenz als Photon ab. Vom tiefsten Niveau aus ist das nicht möglich. Die Energie des Grundzustands ist negativ, nicht null (E = 0 liegt an der Ionisierungsgrenze), und angeregte Atome senden auch ohne vorherige Ionisation Licht aus.',
    fachwissen: fw(
      'Im Termschema liegen die Niveaus eines Atoms übereinander, tiefere Niveaus sind stärker gebunden. Ein Photon entsteht oder verschwindet, wenn das Atom zwischen zwei Niveaus wechselt.',
    ),
  }),
  multi({
    key: 'ni-topf-qualitativ',
    q: 'Das Modell des eindimensionalen Potentialtopfs liefert Energieniveaus E_n = n²·h²/(8·m·L²). Welche Aussagen zum Termschema dieses Modells sind richtig?',
    correct: [
      'Der Grundzustand (n = 1) hat eine Energie größer als null.',
      'Der Abstand benachbarter Niveaus wächst mit der Quantenzahl n.',
      'Ein engerer Topf hat größere Abstände zwischen den Niveaus.',
    ],
    wrong: [
      'Der Grundzustand hat die Energie null, weil das Elektron im Topf ruht.',
      'Die Niveaus rücken zu hohen Energien hin immer dichter zusammen, wie beim Wasserstoffatom.',
    ],
    explanation:
      'Aus E_n ∝ n² folgt E₁ > 0 und ein Abstand E_{n+1} − E_n = (2n + 1)·E₁, der mit n wächst, im Gegensatz zum Wasserstoff, dessen Niveaus sich der Grenze E = 0 nähern. Wegen E ∝ 1/L² vergrößert ein engerer Topf alle Energien und Abstände.',
    fachwissen: FW_NI.topfSkala,
  }),
  multi({
    key: 'ni-lithium-wasserstoff',
    q: 'Das Termschema des Lithiumatoms (äußeres Elektron) unterscheidet sich von dem des Wasserstoffatoms. Welche Aussagen sind richtig?',
    correct: [
      'Niveaus mit gleichem n, aber verschiedenem Bahndrehimpuls (zum Beispiel 2s und 2p) liegen bei Lithium verschieden hoch.',
      'Die Lithiumniveaus folgen nicht der Formel E_n = −13,6 eV/n².',
      'Das Linienspektrum von Lithium enthält andere Wellenlängen als das von Wasserstoff.',
    ],
    wrong: [
      'Alle Niveaus mit gleichem n haben bei Lithium dieselbe Energie, wie beim Wasserstoff im Bohr-Modell.',
      'Das Lithiumspektrum enthält genau dieselben Wellenlängen wie das Wasserstoffspektrum, weil beide ein äußeres Elektron haben.',
    ],
    explanation:
      'Im Lithium schirmen die inneren Elektronen den Kern ab, und die Abschirmung hängt vom Bahndrehimpuls ab: Das 2s-Niveau liegt tiefer als 2p, die Energie hängt nicht allein von n ab. Deshalb gilt die Wasserstoffformel nicht, und die Linien liegen bei anderen Wellenlängen.',
    fachwissen: FW_NI.lithium,
  }),
  mc({
    key: 'ni-he-bindung',
    q: 'Das He⁺-Ion hat wie das Wasserstoffatom nur ein Elektron, liegt aber bei gleichem n tiefer im Termschema. Welche Ursache gehört dazu?',
    correct: 'Die doppelte Kernladung bindet das einzelne Elektron stärker.',
    wrong: [
      'Das Elektron im He⁺ hat eine größere Masse als im Wasserstoffatom.',
      'Das zweite Elektron des Heliums erhöht die Bindungsenergie des ersten.',
      'Die Bahnradien sind im He⁺ größer, das Elektron liegt deshalb tiefer.',
    ],
    explanation:
      'Im He⁺ wirkt die Kernladung 2e auf das Elektron, die Coulomb-Kraft und die Bindungsenergie (E ∝ Z²) sind größer. Das Ion hat nur ein Elektron, die Elektronenmasse ist die gleiche, und der Bahnradius ist r = n²·a₀/Z, also kleiner.',
    fachwissen: FW_NI.vergleich,
  }),
  pairs({
    key: 'ni-begriffe',
    q: 'Ordne jedem Begriff aus der Beschreibung von Atomzuständen seine Bedeutung zu.',
    pairs: [
      ['Grundzustand', 'Zustand mit der tiefsten Energie des Atoms'],
      ['Anregungsenergie', 'Energie, um das Atom aus dem Grundzustand in ein höheres gebundenes Niveau zu heben'],
      ['Ionisierungsenergie', 'Energie, um das Elektron aus dem Grundzustand vollständig vom Atom zu lösen'],
      ['Termschema', 'Diagramm, in dem die Energieniveaus eines Atoms als waagerechte Linien aufgetragen sind'],
    ],
    extra: 'Energie, die ein Atom beim Übergang in ein tieferes Niveau als Photon abgibt',
    explanation:
      'Der Grundzustand ist das tiefste Niveau. Anregungsenergie meint den Sprung in ein höheres gebundenes Niveau, Ionisierungsenergie das vollständige Lösen des Elektrons (bis E = 0). Das Termschema zeichnet die Niveaus als Linien. Die übrig bleibende Angabe beschreibt die Photonenenergie bei einer Emission, also keinen der vier Begriffe.',
    fachwissen: fw(
      'Die Zustände eines Atoms haben feste Energien, die man in einem Schema darstellt. Energien, die man für Übergänge braucht, sind Differenzen zwischen zwei Niveaus.',
    ),
  }),
  nl({
    key: 'ni-li-achse',
    q: 'Das Li²⁺-Ion (Kernladungszahl 3) besitzt ein Elektron. Platziere die Energien der Zustände n = 1, 2, 3 und 4 auf der Energieachse (in eV, Toleranz ± 2 eV).',
    min: -130,
    max: 0,
    step: 10,
    snap: 0.1,
    tolerance: 2,
    labelEvery: 2,
    items: [
      { id: 'n1', label: 'n = 1', value: -122.4 },
      { id: 'n2', label: 'n = 2', value: -30.6 },
      { id: 'n3', label: 'n = 3', value: -13.6 },
      { id: 'n4', label: 'n = 4', value: -7.7 },
    ],
    solution: 'n = 1: −122,4 eV; n = 2: −30,6 eV; n = 3: −13,6 eV; n = 4: −7,7 eV',
    explanation:
      'Mit E_n = −13,6 eV · 9/n² ergeben sich −122,4 eV, −30,6 eV, −13,6 eV und −7,65 eV (gerundet −7,7 eV). Auffällig: Der Zustand n = 3 des Li²⁺ hat dieselbe Energie wie der Grundzustand des Wasserstoffs, weil Z²/n² = 1 ist.',
    fachwissen: FW_NI.achse,
    instruction: 'Ziehe jede Marke auf die zugehörige Energie:',
  }),
  click({
    key: 'ni-modell-absorption',
    q: 'Das Diagramm zeigt das Termschema eines Modellatoms (waagerechte Achse: Nummer n des Niveaus, senkrechte Achse: Energie in eV; jeder Punkt ist ein Niveau). Das Atom befindet sich im Grundzustand und absorbiert ein Photon der Energie 6 eV. Markiere das Niveau, in das es dabei angehoben wird.',
    x: 3,
    y: -3,
    xRange: [0, 6],
    yRange: [-10, 0],
    markers: [
      { x: 1, y: -9, label: 'n=1' },
      { x: 2, y: -5, label: 'n=2' },
      { x: 3, y: -3, label: 'n=3' },
      { x: 4, y: -2, label: 'n=4' },
      { x: 5, y: -1, label: 'n=5' },
    ],
    explanation:
      'Die Energie nach der Absorption ist −9 eV + 6 eV = −3 eV. Das ist das Niveau n = 3. Bei den anderen Niveaus würde das Photon 4 eV, 7 eV oder 8 eV haben müssen.',
    fachwissen: FW_NI.modell,
    instruction: 'Tippe auf den Punkt des erreichten Niveaus:',
  }),
  draw({
    key: 'ni-modell-emission',
    q: 'Ein Modellatom hat die Niveaus E₁ = −9 eV, E₂ = −5 eV, E₃ = −3 eV, E₄ = −2 eV und E₅ = −1 eV. Atome im Zustand n = 3 senden Photonen der Energie 2 eV und Photonen der Energie 6 eV aus. Zeichne den Übergang des 2-eV-Photons als senkrechte Strecke bei x = 1 und den des 6-eV-Photons als senkrechte Strecke bei x = 2 (senkrechte Achse: Energie in eV).',
    xRange: [0, 4],
    yRange: [-10, 0],
    segments: [
      [
        [1, -3],
        [1, -5],
      ],
      [
        [2, -3],
        [2, -9],
      ],
    ],
    solution: 'x = 1: von −3 eV nach −5 eV; x = 2: von −3 eV nach −9 eV',
    explanation:
      'Aus n = 3 (−3 eV) führt ein Übergang um 2 eV nach −5 eV, also n = 2, und ein Übergang um 6 eV nach −9 eV, also n = 1. Zum Niveau n = 4 oder 5 würde das Atom Energie aufnehmen statt abgeben.',
    fachwissen: FW_NI.modell,
    instruction: 'Wähle das Streckenwerkzeug und ziehe die beiden senkrechten Strecken zwischen die Niveaus:',
  }),
  cause({
    key: 'ni-modell-photonen',
    q: 'Das Modellatom mit den Niveaus E₁ = −9 eV, E₂ = −5 eV, E₃ = −3 eV, E₄ = −2 eV und E₅ = −1 eV befindet sich im Grundzustand. Ordne jedem Photon zu, was geschieht.',
    pairs: [
      ['Photon mit 4 eV', 'wird absorbiert, das Atom geht in n = 2 über'],
      ['Photon mit 5 eV', 'wird nicht absorbiert, es passt zu keinem Übergang'],
      ['Photon mit 9 eV', 'ionisiert das Atom, das freie Elektron bleibt praktisch in Ruhe'],
      ['Photon mit 11 eV', 'ionisiert das Atom, das freie Elektron hat 2 eV kinetische Energie'],
    ],
    extra: 'wird absorbiert, das Atom geht in n = 4 über',
    leftTitle: 'Photon',
    rightTitle: 'Folge',
    explanation:
      'Mit 4 eV erreicht das Atom −5 eV (n = 2). Für 5 eV gäbe es kein Niveau bei −4 eV. Bei 9 eV wird gerade E = 0 erreicht, die Ionisierungsgrenze. 11 eV übersteigen sie um 2 eV, die als kinetische Energie des Elektrons übrig bleiben. Der Übergang nach n = 4 bräuchte 7 eV.',
    fachwissen: FW_NI.photon,
  }),
  val({
    key: 'ni-topf-e1',
    q: 'Ein Elektron ist in einem langen, geraden Molekülabschnitt gefangen, der sich als eindimensionaler Potentialtopf der Breite L = 0,50 nm beschreiben lässt. Berechne die Energie des Grundzustands (n = 1) mit h = 6,63·10⁻³⁴ J·s und m_e = 9,11·10⁻³¹ kg. Gib das Ergebnis in eV an.',
    value: 1.51,
    unit: 'eV',
    eps: 0.02,
    explanation:
      'Es ist E₁ = h²/(8·m·L²) = (6,63·10⁻³⁴ J·s)² / (8 · 9,11·10⁻³¹ kg · (0,50·10⁻⁹ m)²) ≈ 2,41·10⁻¹⁹ J. Geteilt durch 1,602·10⁻¹⁹ J/eV ergibt das etwa 1,51 eV. Das ist die Größenordnung atomarer Energien, daher taugt der Topf als grobes Modell.',
    fachwissen: FW_NI.topf,
  }),
  val({
    key: 'ni-topf-uebergang',
    q: 'Das Elektron im Potentialtopf der Breite L = 0,50 nm geht vom Zustand n = 2 in den Zustand n = 1 über. Welche Wellenlänge hat das ausgesandte Photon? Gib das Ergebnis in nm an (h = 6,63·10⁻³⁴ J·s, m_e = 9,11·10⁻³¹ kg, h·c = 1240 eV·nm, 1 eV = 1,602·10⁻¹⁹ J).',
    value: 274,
    unit: 'nm',
    eps: 3,
    explanation:
      'Mit E₁ ≈ 1,506 eV ist E₂ = 4·E₁ ≈ 6,02 eV, der Unterschied also 3·E₁ ≈ 4,52 eV. Die Wellenlänge beträgt λ = 1240 eV·nm / 4,52 eV ≈ 274 nm im ultravioletten Bereich.',
    fachwissen: FW_NI.topfWelle,
  }),
  cause({
    key: 'ni-topf-skala',
    q: 'Ein Elektron im eindimensionalen Potentialtopf hat im Zustand n = 1 die Energie E₁. Es wird jeweils eine Größe verändert, alles andere bleibt gleich. Ordne jeder Änderung die Folge für die Energie zu.',
    pairs: [
      ['Die Breite des Topfes wird verdoppelt.', 'Die Energie sinkt auf ein Viertel.'],
      ['Die Breite des Topfes wird halbiert.', 'Die Energie wird viermal so groß.'],
      ['Das Elektron wird in den Zustand n = 3 angeregt.', 'Die Energie wird neunmal so groß.'],
      ['Das Teilchen hat die neunfache Masse.', 'Die Energie sinkt auf ein Neuntel.'],
    ],
    extra: 'Die Energie bleibt unverändert.',
    leftTitle: 'Änderung',
    rightTitle: 'Folge',
    explanation:
      'In E_n = n²·h²/(8·m·L²) steht L im Quadrat im Nenner: doppelte Breite ergibt ein Viertel, halbe Breite das Vierfache. Der Faktor n² macht aus n = 3 das Neunfache, und die Masse im Nenner liefert bei neunfacher Masse ein Neuntel. Je enger der Topf, desto größer die Energien.',
    fachwissen: FW_NI.topfSkala,
  }),
  multi({
    key: 'ni-nullpunkt',
    q: 'Welche Aussagen zum Energienullpunkt E = 0 im Termschema eines Atoms sind richtig?',
    correct: [
      'Zustände mit E < 0 sind gebunden, das Elektron kann das Atom nicht von selbst verlassen.',
      'E = 0 entspricht einem freien Elektron in Ruhe, weit entfernt vom Ion.',
      'Oberhalb von E = 0 sind beliebige Energien möglich, das Termschema geht in ein Kontinuum über.',
    ],
    wrong: [
      'Je weiter ein Niveau von E = 0 entfernt liegt, desto schwächer ist das Elektron gebunden.',
      'Negative Energien bedeuten, dass die kinetische Energie des Elektrons negativ ist.',
    ],
    explanation:
      'Die Energie eines gebundenen Zustands setzt sich aus positiver kinetischer und negativer potentieller Energie zusammen und ist insgesamt negativ. Je tiefer das Niveau, desto fester ist das Elektron gebunden. Oberhalb von E = 0 ist das Elektron frei und kann jede kinetische Energie haben.',
    fachwissen: FW_NI.nullpunkt,
  }),
  val({
    key: 'ni-li-term',
    q: 'Im Termschema des Lithiumatoms liegt das 3d-Niveau bei −1,51 eV und das 2p-Niveau bei −3,54 eV. Welche Wellenlänge hat die Linie, die beim Übergang vom 3d- in das 2p-Niveau entsteht? Gib das Ergebnis in nm an (h·c = 1240 eV·nm).',
    value: 611,
    unit: 'nm',
    eps: 6,
    explanation:
      'Die Energiedifferenz beträgt −1,51 eV − (−3,54 eV) = 2,03 eV. Daraus ergibt sich λ = 1240 eV·nm / 2,03 eV ≈ 611 nm, eine orangerote Linie, die im Spektrum von Lithium tatsächlich beobachtet wird.',
    fachwissen: FW_NI.lithium,
  }),
  mc({
    key: 'ni-li-linie',
    q: 'Das Lithiumatom hat unter anderem die Niveaus 2s (−5,39 eV), 2p (−3,54 eV), 3s (−2,02 eV) und 3d (−1,51 eV). Die kräftige rote Lithiumlinie hat die Wellenlänge 671 nm (h·c = 1240 eV·nm). Welcher Übergang erzeugt sie?',
    correct: 'Der Übergang 2p → 2s',
    wrong: ['Der Übergang 3s → 2p', 'Der Übergang 3d → 2p', 'Der Übergang 3s → 2s'],
    explanation:
      'Zu 671 nm gehört die Photonenenergie 1240/671 eV ≈ 1,85 eV. Das entspricht genau dem Abstand 5,39 eV − 3,54 eV zwischen 2p und 2s. Die anderen Übergänge liefern 1,52 eV (816 nm), 2,03 eV (611 nm) und 3,37 eV (368 nm).',
    fachwissen: FW_NI.lithium,
  }),
  multi({
    key: 'ni-he-h-vergleich',
    q: 'Das He⁺-Ion und das Wasserstoffatom haben beide ein einziges Elektron. Welche Aussagen zu ihren Niveauschemata sind richtig?',
    correct: [
      'Bei gleichem n liegen die Niveaus des He⁺ viermal so tief wie die des Wasserstoffs.',
      'Der Übergang n = 4 → n = 2 im He⁺ hat dieselbe Photonenenergie wie der Übergang n = 2 → n = 1 im Wasserstoff.',
      'Die Ionisierungsenergie des Grundzustands ist beim He⁺ größer als beim Wasserstoff.',
    ],
    wrong: [
      'Bei gleichem n liegen die Niveaus des He⁺ doppelt so tief wie die des Wasserstoffs.',
      'Der Bahnradius der innersten Bohr-Bahn ist beim He⁺ doppelt so groß wie beim Wasserstoff.',
    ],
    explanation:
      'Wegen E_n = −13,6 eV·Z²/n² mit Z = 2 liegen alle He⁺-Niveaus beim n-ten Zustand viermal so tief. Der Übergang 4 → 2 liefert 54,4·(1/4 − 1/16) eV = 10,2 eV, genau wie 2 → 1 beim Wasserstoff. Der Radius dagegen ist r₁ = a₀/Z, also nur halb so groß.',
    fachwissen: FW_NI.vergleich,
  }),
  sort({
    key: 'ni-ion-ordnung',
    q: 'Ordne die Zustände von Ein-Elektron-Systemen nach der Energie, die zur vollständigen Ablösung des Elektrons nötig ist, die größte zuerst.',
    labels: ['Li²⁺-Ion, n = 2', 'Wasserstoff, n = 1', 'Be³⁺-Ion, n = 5', 'He⁺-Ion, n = 3'],
    explanation:
      'Die Ablösungsenergie ist 13,6 eV · Z²/n². Für Li²⁺ mit n = 2 sind das 13,6 · 9/4 = 30,6 eV, für Wasserstoff n = 1 sind es 13,6 eV, für Be³⁺ mit n = 5 sind es 13,6 · 16/25 ≈ 8,7 eV und für He⁺ mit n = 3 sind es 13,6 · 4/9 ≈ 6,0 eV.',
    fachwissen: FW_NI.ionenSort,
  }),
  mc({
    key: 'ni-niveauabstand',
    q: 'Im Termschema des Wasserstoffs rücken die Niveaus bei großem n immer dichter zusammen. Wie ist das zu erklären?',
    correct:
      'E_n ist proportional zu −1/n² und strebt gegen 0; der Abstand benachbarter Niveaus nimmt etwa wie 1/n³ ab.',
    wrong: [
      'Die Bahnradien nehmen mit wachsendem n ab, die Elektronenbahnen nähern sich dem Kern.',
      'Die Energien der Niveaus nehmen proportional zu n² zu, die Skala wird dadurch gestaucht.',
      'Höhere Niveaus gibt es nur in Ionen, nicht in neutralen Atomen, daher die Häufung.',
    ],
    explanation:
      'Die Energie E_n = −13,6 eV/n² wächst mit n gegen null. Der Abstand zweier benachbarter Niveaus ist 13,6 eV · (1/n² − 1/(n+1)²) und fällt näherungsweise wie 2·13,6 eV/n³. Nach oben häufen sich die Niveaus daher an der Ionisierungsgrenze.',
    fachwissen: FW_NI.abstand,
  }),
)

// ─── 3) ph-j12lk-lb5-spektrum: Spektrallinien als Beobachtung ────────────────

const FW_SP = {
  gitter: fw(
    'Für ein Gitter mit der Gitterkonstante d (Abstand benachbarter Striche, d = 1/Strichzahl pro Länge) liegen die Maxima der Ordnung m unter dem Winkel α_m mit d·sin α_m = m·λ. Der Winkel wird gegen die Einfallsrichtung gemessen.',
  ),
  schirm: fw(
    'Auf einem Schirm im Abstand a vom Gitter liegt ein Maximum im seitlichen Abstand x vom Hauptmaximum, für den Beugungswinkel gilt tan α = x/a. Daraus folgt die Wellenlänge mit der Gitterformel d·sin α_m = m·λ.',
  ),
  ueberlapp: fw(
    'Maxima der Ordnung m erscheinen bei d·sin α = m·λ. Zwei Wellenlängen in verschiedenen Ordnungen fallen auf denselben Winkel, wenn m₁·λ₁ = m₂·λ₂ ist.',
  ),
  aufloesung: fw(
    'Das Auflösungsvermögen eines Gitters ist λ/Δλ = m·N mit der Ordnung m und der Zahl N der ausgeleuchteten Striche. Dabei ist λ der Mittelwert der beiden Wellenlängen und Δλ ihr Abstand.',
  ),
  doppler: fw(
    'Bewegt sich eine Lichtquelle mit der Radialgeschwindigkeit v, die klein gegen c ist, so verschiebt sich eine Spektrallinie um Δλ = λ·v/c. Eine Verschiebung zu größeren Wellenlängen entspricht einer Entfernung von der Quelle, eine zu kleineren einer Annäherung.',
  ),
  ident: fw(
    'Jedes Element hat ein charakteristisches Linienspektrum, das man mit Referenzlisten vergleicht. Eine sichere Zuordnung braucht möglichst viele übereinstimmende Linien, nicht nur eine.',
  ),
  historie: fw(
    'Linienspektren sind Fingerabdrücke der Elemente. Passt eine beobachtete Linie zu keinem Eintrag der Referenzlisten, sucht man nach Erklärungen, die das Gesamtbild der Beobachtungen berücksichtigen.',
  ),
  aufbau: fw(
    'Ein Spektrometer zerlegt Licht räumlich nach Wellenlängen und macht die Lage der Linien messbar. Der Beugungswinkel wird gegen die Einfallsrichtung des Lichts gemessen.',
  ),
  versuch: fw(
    'Ein Gitterspektrometer zerlegt das Licht nach Wellenlängen. Das Aussehen des Spektrums hängt davon ab, wie das Licht erzeugt wird und welche Stoffe es auf dem Weg zum Gitter durchquert.',
  ),
  kirchhoff: fw(
    'Ein Gas absorbiert dieselben Wellenlängen, die es im angeregten Zustand auch aussenden kann. Ob eine Linie hell oder dunkel erscheint, hängt davon ab, ob das Gas oder der Hintergrund heller strahlt.',
  ),
  prisma: fw(
    'Ein Prisma zerlegt Licht durch Brechung, ein Gitter durch Beugung und Interferenz. Beide ordnen die Farben räumlich, aber nach unterschiedlichen Gesetzen.',
  ),
  reihenfolge: fw(
    'Für ein Gitter gilt d·sin α = m·λ, der Beugungswinkel hängt also vom Produkt aus Ordnung und Wellenlänge ab. Typische Wellenlängen sind etwa 410 nm für violett, 450 nm für blau, 550 nm für grün und 650 nm für rot.',
  ),
  achse: fw(
    'Aus dem Beugungswinkel einer Linie folgt ihre Wellenlänge mit d·sin α_m = m·λ. Bei 600 Strichen pro mm ist d der Kehrwert dieser Strichzahl; auf der Achse stehen Wellenlängen in nm.',
  ),
} as const

const spektrum: Topic['generate'] = mixedVariants(
  val({
    key: 'sp-gitter-hg',
    q: 'Eine Quecksilberdampflampe wird mit einem Gitter mit 600 Strichen pro mm untersucht. Die grüne Linie erscheint in der 1. Ordnung unter dem Beugungswinkel 19,1°. Berechne ihre Wellenlänge. Gib das Ergebnis in nm an.',
    value: 545,
    unit: 'nm',
    eps: 4,
    explanation:
      'Die Gitterkonstante ist d = 1 mm/600 ≈ 1 667 nm. Für die 1. Ordnung gilt λ = d·sin 19,1° ≈ 1 667 nm · 0,327 ≈ 545 nm. Das passt zur bekannten grünen Quecksilberlinie bei 546,1 nm.',
    fachwissen: FW_SP.gitter,
  }),
  val({
    key: 'sp-gitter-eichung',
    q: 'Die rote Linie einer Cadmiumlampe hat die bekannte Wellenlänge 643,8 nm. Mit einem Gitter unbekannter Strichzahl erscheint sie in der 1. Ordnung unter dem Winkel 22,7°. Wie viele Striche pro mm hat das Gitter?',
    value: 600,
    unit: 'Striche pro mm',
    eps: 6,
    explanation:
      'Aus d = λ/sin α = 643,8 nm / 0,386 ≈ 1 668 nm folgt die Strichzahl 1 mm/d ≈ 599 Striche pro mm. Mit einer bekannten Linie eicht man so ein Gitter und kann danach unbekannte Linien vermessen.',
    fachwissen: FW_SP.gitter,
  }),
  val({
    key: 'sp-schirm-neon',
    q: 'Das Licht einer Neonlampe fällt durch ein Gitter mit 600 Strichen pro mm auf einen Schirm im Abstand 1,20 m. Eine gelbe Linie erscheint in der 1. Ordnung 0,45 m neben dem Hauptmaximum. Berechne ihre Wellenlänge in nm.',
    value: 585,
    unit: 'nm',
    eps: 5,
    explanation:
      'Aus tan α = 0,45/1,20 = 0,375 folgt α ≈ 20,6° und sin α ≈ 0,351. Mit d ≈ 1 667 nm ergibt sich λ = d·sin α ≈ 585 nm. Die Näherung sin α ≈ x/a würde 625 nm liefern und wäre bei diesem Winkel zu ungenau.',
    fachwissen: FW_SP.schirm,
  }),
  mc({
    key: 'sp-ordnung-ueberlapp',
    q: 'Ein Gitter wird mit weißem Licht von 400 nm bis 750 nm beleuchtet. Das rote Ende der m-ten Ordnung überlappt erstmals mit dem violetten Ende der (m+1)-ten Ordnung. Für welche kleinste Ordnung m ist das der Fall?',
    correct: 'm = 2: Das rote Ende der 2. Ordnung überdeckt das violette Ende der 3. Ordnung.',
    wrong: [
      'm = 1: Das rote Ende der 1. Ordnung überdeckt das violette Ende der 2. Ordnung.',
      'm = 3: Das rote Ende der 3. Ordnung überdeckt das violette Ende der 4. Ordnung.',
      'm = 4: Das rote Ende der 4. Ordnung überdeckt das violette Ende der 5. Ordnung.',
    ],
    explanation:
      'Überlappung entsteht, wenn m·750 nm größer ist als (m+1)·400 nm. Für m = 1 ist 750 nm < 800 nm, die Spektren bleiben getrennt. Für m = 2 ist 1 500 nm > 1 200 nm, das rote Ende der 2. Ordnung überdeckt also das violette Ende der 3. Ordnung.',
    fachwissen: FW_SP.ueberlapp,
  }),
  val({
    key: 'sp-aufloesung-hg',
    q: 'Die gelbe Quecksilberlinie besteht aus zwei Linien mit den Wellenlängen 577,0 nm und 579,1 nm. Wie viele Gitterstriche müssen mindestens ausgeleuchtet sein, damit ein Gitter beide in der 2. Ordnung trennt?',
    value: 138,
    unit: 'Striche',
    eps: 2,
    explanation:
      'Der Mittelwert ist λ = 578,05 nm, der Abstand Δλ = 2,1 nm. Es muss m·N ≥ λ/Δλ ≈ 275 gelten, mit m = 2 also N ≥ 137,6 und damit mindestens 138 Striche. Bei 600 Strichen pro mm entspricht das einer ausgeleuchteten Breite von nur etwa 0,23 mm.',
    fachwissen: FW_SP.aufloesung,
  }),
  val({
    key: 'sp-doppler-ca',
    q: 'Die Ca-II-Linie K liegt im Labor bei 393,37 nm. Im Spektrum eines Sterns misst man sie bei 393,57 nm. Berechne die Radialgeschwindigkeit des Sterns. Gib das Ergebnis in km/s an (c = 3,00·10⁵ km/s).',
    value: 152.5,
    unit: 'km/s',
    eps: 2,
    explanation:
      'Die Verschiebung ist Δλ = 0,20 nm. Es folgt v = c·Δλ/λ = 3,00·10⁵ km/s · 0,20/393,37 ≈ 152,5 km/s. Weil die Linie zu größeren Wellenlängen verschoben ist, entfernt sich der Stern vom Beobachter.',
    fachwissen: FW_SP.doppler,
  }),
  mc({
    key: 'sp-ident-helium',
    q: 'Die Lichtmessung einer unbekannten Gasentladungslampe zeigt Linien bei 447 nm, 502 nm, 588 nm und 668 nm. Referenzlinien in nm: Helium 447, 502, 588, 668; Neon 585, 614, 640, 703; Cadmium 480, 509, 644; Quecksilber 405, 436, 546, 577. Welches Gas enthält die Lampe?',
    correct: 'Helium',
    wrong: ['Neon', 'Cadmium', 'Quecksilber'],
    explanation:
      'Alle vier gemessenen Linien stimmen mit dem Helium-Eintrag überein. Neon hat zwar mit 585 nm eine ähnliche gelbe Linie, aber keine Linien bei 447, 502 und 668 nm. Entscheidend ist die Übereinstimmung des gesamten Linienmusters.',
    fachwissen: FW_SP.ident,
  }),
  multi({
    key: 'sp-gemisch',
    q: 'Eine Lampe enthält ein Gasgemisch. Gemessene Linien in nm: 447, 502, 614, 640, 668, 703. Referenz in nm: Helium 447, 502, 588, 668; Neon 585, 614, 640, 703; Cadmium 480, 509, 644; Quecksilber 405, 436, 546, 577. Welche Stoffe sind im Gemisch nachweisbar?',
    correct: ['Helium', 'Neon'],
    wrong: ['Cadmium', 'Quecksilber', 'Wasserstoff'],
    explanation:
      'Die Linien bei 447, 502 und 668 nm gehören zu Helium, die Linien bei 614, 640 und 703 nm zu Neon. Dass die schwächeren Linien bei 588 nm (Helium) und 585 nm (Neon) fehlen, ist bei begrenzter Empfindlichkeit möglich. Für Cadmium, Quecksilber und Wasserstoff gibt es keine passenden Linien.',
    fachwissen: FW_SP.ident,
  }),
  mc({
    key: 'sp-historie-helium',
    q: 'Bei der Sonnenfinsternis 1868 beobachtete man im Spektrum der Sonnenatmosphäre eine gelbe Linie bei etwa 588 nm, die keinem damals bekannten Element zugeordnet werden konnte. Welche Schlussfolgerung zog man daraus?',
    correct: 'Die Linie stammt von einem bisher unbekannten Element, das man Helium nannte.',
    wrong: [
      'Die Linie ist eine verschobene Linie eines bekannten Metalls und entsteht durch die hohe Temperatur.',
      'Das Spektroskop war falsch geeicht, an dieser Stelle kann es keine Linie geben.',
      'Sonnenlicht erzeugt im Spektrometer immer eine zusätzliche Linie an dieser Stelle.',
    ],
    explanation:
      'Jedes Element hat ein eigenes, unverwechselbares Linienmuster. Eine Linie, die zu keinem bekannten Muster passt, deutet daher auf ein neues Element hin. Der Name Helium geht auf das griechische Wort für Sonne zurück; später wurde das Element auch auf der Erde nachgewiesen.',
    fachwissen: FW_SP.historie,
  }),
  sort({
    key: 'sp-aufbau-spektrometer',
    q: 'Ordne die Bauteile eines Gitterspektrometers in der Reihenfolge, in der das Licht sie durchläuft.',
    labels: [
      'Lichtquelle (Gasentladungslampe)',
      'Spalt',
      'Kollimatorlinse (macht das Licht parallel)',
      'Beugungsgitter',
      'Fernrohr mit Winkelskala',
    ],
    explanation:
      'Das Licht der Lampe wird durch einen engen Spalt begrenzt, damit die Linien schmal werden. Die Kollimatorlinse macht das Licht parallel, das Gitter zerlegt es nach Wellenlängen, im Fernrohr wird der Beugungswinkel abgelesen.',
    fachwissen: FW_SP.aufbau,
  }),
  cause({
    key: 'sp-versuche',
    q: 'Mit einem Gitterspektrometer werden verschiedene Anordnungen untersucht. Ordne jeder Anordnung das beobachtete Spektrum zu.',
    pairs: [
      ['Glühlampe, ihr Licht fällt direkt auf das Gitter', 'lückenloses Farbband ohne Linien'],
      ['Helium-Gasentladungslampe, ihr Licht fällt auf das Gitter', 'wenige helle Linien auf dunklem Grund'],
      [
        'Licht der Glühlampe durchquert vor dem Gitter eine Küvette mit Ioddampf',
        'Farbband mit vielen dunklen Banden',
      ],
      [
        'Licht der Glühlampe durchquert vor dem Gitter eine blaue Kupfersulfatlösung',
        'Farbband, dem der rote und gelbe Teil fehlt',
      ],
    ],
    extra: 'ein einzelner heller Streifen einer einzigen Farbe',
    leftTitle: 'Anordnung',
    rightTitle: 'Spektrum',
    explanation:
      'Die glühende Wendel strahlt kontinuierlich. Das leuchtende Heliumgas sendet nur Linien aus. Iodmoleküle absorbieren in vielen eng liegenden Banden, die blaue Kupfersulfatlösung absorbiert breit im roten und gelben Bereich und erscheint deshalb blau.',
    fachwissen: FW_SP.versuch,
  }),
  mc({
    key: 'sp-kirchhoff-lithium',
    q: 'Eine Flamme mit Lithiumsalz leuchtet rot (Linie bei 671 nm). Hinter der Flamme steht eine sehr helle Glühlampe, deren Licht durch die Flamme in das Spektrometer fällt. Was sieht man bei 671 nm, wenn die Glühlampe viel heller strahlt als die Flamme?',
    correct: 'Eine dunkle Linie vor dem hellen kontinuierlichen Hintergrund.',
    wrong: [
      'Eine noch hellere Linie als ohne Glühlampe.',
      'Keine Veränderung, nur das kontinuierliche Spektrum der Glühlampe.',
      'Eine helle Linie auf dunklem Hintergrund, weil die Flamme leuchtet.',
    ],
    explanation:
      'Die Lithiumatome absorbieren aus dem Licht der Glühlampe genau die Wellenlänge 671 nm und strahlen sie ungerichtet wieder ab. In Beobachtungsrichtung fehlt dieses Licht, daher erscheint dort eine dunkle Linie. Schaltet man die Glühlampe aus, sieht man an derselben Stelle die helle Emissionslinie.',
    fachwissen: FW_SP.kirchhoff,
  }),
  multi({
    key: 'sp-prisma-gitter',
    q: 'Welche Aussagen zum Vergleich von Prisma und Gitter als dispergierendem Element sind richtig?',
    correct: [
      'Am Prisma wird blaues Licht stärker abgelenkt als rotes.',
      'Am Gitter wird rotes Licht stärker abgelenkt als blaues.',
      'Das Gitter liefert mehrere Ordnungen, das Prisma nur ein Spektrum.',
    ],
    wrong: [
      'Am Gitter entsteht das Spektrum durch unterschiedliche Brechung im Glas.',
      'Der Beugungswinkel am Gitter ist genau proportional zur Wellenlänge.',
    ],
    explanation:
      'Im Glas des Prismas ist die Brechzahl für blaues Licht größer, es wird stärker abgelenkt. Am Gitter bestimmt d·sin α = m·λ die Lage der Maxima: Die größere Wellenlänge liegt bei größerem Winkel. Weil sin α und nicht α proportional zu λ ist, gilt keine strenge Proportionalität zwischen Winkel und Wellenlänge.',
    fachwissen: FW_SP.prisma,
  }),
  sort({
    key: 'sp-winkelreihenfolge',
    q: 'Weißes Licht fällt auf ein Gitter mit der Gitterkonstante 2,0 µm. Ordne die folgenden Beugungsmaxima nach ihrem Beugungswinkel, den kleinsten zuerst.',
    labels: [
      'Grün (550 nm), 1. Ordnung',
      'Rot (650 nm), 1. Ordnung',
      'Blau (450 nm), 2. Ordnung',
      'Violett (410 nm), 3. Ordnung',
    ],
    explanation:
      'Der Winkel wächst mit dem Produkt m·λ: 550 nm, 650 nm, 2 · 450 nm = 900 nm und 3 · 410 nm = 1 230 nm. Maxima höherer Ordnung liegen deshalb auch für kurzwelliges Licht bei größeren Winkeln als die 1. Ordnung von Rot.',
    fachwissen: FW_SP.reihenfolge,
  }),
  multi({
    key: 'sp-aufloesung-massnahmen',
    q: 'Zwei dicht benachbarte Spektrallinien sind mit einem Gitter noch nicht getrennt. Welche Maßnahmen verbessern das Auflösungsvermögen λ/Δλ = m·N?',
    correct: [
      'Das Lichtbündel aufweiten, sodass mehr Gitterstriche ausgeleuchtet werden.',
      'Die Linien in der 2. statt in der 1. Ordnung beobachten.',
      'Ein Gitter gleicher Breite mit doppelt so vielen Strichen pro Millimeter verwenden.',
    ],
    wrong: [
      'Den Eintrittsspalt breiter öffnen, damit mehr Licht auf das Gitter fällt.',
      'Das Fernrohr weiter vom Gitter entfernt aufstellen, ohne am Gitter etwas zu ändern.',
    ],
    explanation:
      'Das Auflösungsvermögen wächst mit der Ordnung m und der Zahl N der ausgeleuchteten Striche. Ein breiteres Bündel, die höhere Ordnung oder eine doppelte Strichdichte bei gleicher Breite (doppeltes N) wirken daher. Ein breiterer Spalt verbreitert dagegen die Linien, und der Abstand des Fernrohrs ändert nicht, wie viele Striche zur Interferenz beitragen.',
    fachwissen: FW_SP.aufloesung,
  }),
  multi({
    key: 'sp-doppler-aussagen',
    q: 'Das Licht eines Sterns zeigt Linien, die gegenüber den Laborwerten zu größeren Wellenlängen verschoben sind. Welche Aussagen sind richtig?',
    correct: [
      'Der Stern entfernt sich vom Beobachter.',
      'Das Verhältnis Δλ/λ ist für alle Linien des Sterns gleich.',
      'Die Verschiebung liefert nur die Komponente der Geschwindigkeit in Blickrichtung.',
    ],
    wrong: [
      'Alle Linien werden um dieselbe Wellenlängendifferenz Δλ verschoben, ob violett oder rot.',
      'Bei Annäherung des Sterns werden die Linien breiter, bei Entfernung schmaler.',
    ],
    explanation:
      'Nach Δλ = λ·v/c ist die relative Verschiebung Δλ/λ = v/c für alle Linien gleich; die absolute Verschiebung wächst daher mit λ. Eine Verschiebung zu größeren Wellenlängen bedeutet Entfernung. Quer zur Blickrichtung ändert sich die Wellenlänge in dieser Näherung nicht. Eine Verbreiterung der Linien folgt nicht aus der Richtung der Bewegung.',
    fachwissen: FW_SP.doppler,
  }),
  nl({
    key: 'sp-hg-achse',
    q: 'Ein Gitterspektrometer mit 600 Strichen pro mm zeigt in der 1. Ordnung vier Linien einer Quecksilberlampe bei den Beugungswinkeln 14,1°, 15,2°, 19,1° und 20,3°. Platziere die Linien auf der Achse bei ihren Wellenlängen (in nm).',
    min: 400,
    max: 600,
    step: 50,
    snap: 1,
    tolerance: 6,
    labelEvery: 1,
    items: [
      { id: 'a1', label: '14,1°', value: 406 },
      { id: 'a2', label: '15,2°', value: 437 },
      { id: 'a3', label: '19,1°', value: 545 },
      { id: 'a4', label: '20,3°', value: 578 },
    ],
    solution: '14,1°: 406 nm; 15,2°: 437 nm; 19,1°: 545 nm; 20,3°: 578 nm',
    explanation:
      'Mit d ≈ 1 667 nm und λ = d·sin α ergeben sich 406 nm (violett), 437 nm (blau), 545 nm (grün) und 578 nm (gelb). Das sind die bekannten Linien der Quecksilberlampe bei 405, 436, 546 und 577 nm.',
    fachwissen: FW_SP.achse,
    instruction: 'Ziehe jede Marke auf die passende Wellenlänge:',
  }),
)

// ─── 4) ph-j12lk-lb5-linienspektrum: Serienformel und Termschema ──────────────

const FW_LI = {
  serie: fw(
    'Die Wellenlängen der Wasserstofflinien folgen 1/λ = R·(1/n_f² − 1/n²) mit n > n_f und der Rydberg-Konstante R = 1,097·10⁷ m⁻¹ = 0,01097 nm⁻¹. Linien mit gleichem Endniveau n_f bilden eine Serie.',
  ),
  grenze: fw(
    'Die Seriengrenze gehört zum Grenzfall n → ∞, für den 1/n² gegen null geht. Sie entspricht dem Übergang zwischen dem freien Elektron (E = 0) und dem Endniveau der Serie.',
  ),
  ritz: fw(
    'Nach dem Kombinationsprinzip ist die Wellenzahl 1/λ eines Übergangs die Differenz der Wellenzahlen zweier Übergänge mit gemeinsamem Niveau. Das folgt daraus, dass die Photonenenergie die Differenz zweier Niveauenergien ist.',
  ),
  zahl: fw(
    'Von einem angeregten Niveau aus kann ein Atom in jedes tiefere Niveau übergehen, auch stufenweise über Zwischenniveaus. Jedes verschiedene Paar aus höherem und tieferem Niveau liefert eine eigene Linie.',
  ),
  konstante: fw(
    'Aus dem Bohr-Modell folgt für die Rydberg-Konstante R = m·e⁴/(8·ε₀²·h³·c). Bei der Rechnung setzt man alle Konstanten in SI-Einheiten ein.',
  ),
  bereich: fw(
    'Die Linien einer Serie liegen zwischen der längsten Wellenlänge (Übergang aus dem Niveau n_f + 1) und der Seriengrenze. Infrarotes Licht hat Wellenlängen oberhalb von etwa 780 nm.',
  ),
  zeichnen: fw(
    'Im Termschema zeichnet man jeden Übergang als senkrechten Pfeil zwischen Anfangs- und Endniveau. Ein größerer Abstand der Niveaus bedeutet eine größere Photonenenergie und damit eine kleinere Wellenlänge.',
  ),
  benennung: fw(
    'Die Linien des Wasserstoffs sind in Serien geordnet, die nach ihren Entdeckern benannt sind. Innerhalb einer Serie bezeichnen griechische Buchstaben die Linien in der Reihenfolge wachsender Photonenenergie.',
  ),
  bedeutung: fw(
    'Die Linien jeder Serie rücken mit wachsendem Anfangsniveau enger zusammen. Die Stelle, an der sie sich häufen, hat eine eigene physikalische Bedeutung.',
  ),
  kontinuum: fw(
    'Zwischen gebundenen Niveaus sind nur bestimmte Energiedifferenzen möglich. Die Serienformel beschreibt Übergänge zwischen gebundenen Niveaus.',
  ),
  aussagen: fw(
    'In der Serienformel steht das Endniveau n_f fest, das Anfangsniveau n läuft über alle ganzen Zahlen größer als n_f. Die Wellenlänge hängt von n_f und n ab.',
  ),
  absorption: fw(
    'Ein Atom absorbiert ein Photon nur, wenn seine Energie zu einem Übergang in ein höheres Niveau passt oder die Ionisierungsenergie des aktuellen Zustands erreicht oder übersteigt. Die Niveaus des Wasserstoffs sind E_n = −13,6 eV/n².',
  ),
} as const

const linienspektrum: Topic['generate'] = mixedVariants(
  val({
    key: 'li-balmer-n6',
    q: 'Das Elektron eines Wasserstoffatoms geht von n = 6 nach n = 2 über. Berechne die Wellenlänge der entstehenden Linie mit R = 1,097·10⁷ m⁻¹. Gib das Ergebnis in nm an.',
    value: 410.2,
    unit: 'nm',
    eps: 2,
    explanation:
      'Es ist 1/λ = R·(1/2² − 1/6²) = 1,097·10⁷ m⁻¹ · (0,25 − 0,0278) ≈ 2,438·10⁶ m⁻¹. Daraus folgt λ ≈ 410 nm, eine violette Linie am kurzwelligen Ende des sichtbaren Bereichs.',
    fachwissen: FW_LI.serie,
  }),
  val({
    key: 'li-paschen-grenze',
    q: 'Ein Wasserstoffatom befindet sich im angeregten Zustand n = 3. Welche größte Wellenlänge darf ein Photon haben, damit es das Atom ionisieren kann? Gib das Ergebnis in nm an (R = 1,097·10⁷ m⁻¹).',
    value: 820.4,
    unit: 'nm',
    eps: 5,
    explanation:
      'Die Ionisierung aus n = 3 entspricht der Seriengrenze der Paschen-Serie: 1/λ = R/3², also λ = 9/R = 9/(1,097·10⁷ m⁻¹) ≈ 820 nm. Das ist infrarotes Licht; Photonen mit größerer Wellenlänge haben zu wenig Energie.',
    fachwissen: FW_LI.grenze,
  }),
  val({
    key: 'li-kombination-pfund',
    q: 'Im Wasserstoffspektrum liegt die Balmer-Linie des Übergangs n = 6 → 2 bei 410,17 nm und die des Übergangs n = 5 → 2 bei 434,05 nm. Berechne daraus die Wellenlänge des Übergangs n = 6 → 5. Gib das Ergebnis in µm an.',
    value: 7.46,
    unit: 'µm',
    eps: 0.08,
    explanation:
      'Die Photonenenergie von 6 → 5 ist die Differenz der Energien von 6 → 2 und 5 → 2, also gilt 1/λ = 1/410,17 nm − 1/434,05 nm ≈ 1,341·10⁻⁴ nm⁻¹. Daraus folgt λ ≈ 7 455 nm = 7,46 µm im fernen Infrarot (erste Linie der Pfund-Serie).',
    fachwissen: FW_LI.ritz,
  }),
  val({
    key: 'li-linienzahl',
    q: 'Wasserstoffatome werden bis zum Niveau n = 5 angeregt und fallen anschließend in tiefere Niveaus zurück, auch stufenweise. Wie viele verschiedene Spektrallinien können dabei auftreten (Feinstruktur nicht berücksichtigt)?',
    value: 10,
    unit: '',
    integer: true,
    explanation:
      'Jedes Paar aus einem höheren und einem tieferen Niveau liefert eine Linie. Mit den Niveaus 1 bis 5 gibt es 5·4/2 = 10 solcher Paare: vier Linien nach n = 1, drei nach n = 2, zwei nach n = 3 und eine nach n = 4.',
    fachwissen: FW_LI.zahl,
  }),
  val({
    key: 'li-rydberg-konstante',
    q: 'Berechne die Rydberg-Konstante aus den Naturkonstanten m_e = 9,11·10⁻³¹ kg, e = 1,602·10⁻¹⁹ C, ε₀ = 8,85·10⁻¹² As/(Vm), h = 6,63·10⁻³⁴ J·s und c = 3,00·10⁸ m/s. Gib das Ergebnis in Einheiten von 10⁷ m⁻¹ an.',
    value: 1.095,
    unit: '10⁷ m⁻¹',
    eps: 0.015,
    explanation:
      'Im Zähler steht m·e⁴ ≈ 9,11·10⁻³¹ · 6,586·10⁻⁷⁶ ≈ 6,00·10⁻¹⁰⁶, im Nenner 8·ε₀²·h³·c ≈ 5,48·10⁻¹¹³. Der Quotient ist R ≈ 1,095·10⁷ m⁻¹ und stimmt mit dem gemessenen Wert 1,097·10⁷ m⁻¹ überein: Das Bohr-Modell erklärt die Serienformel.',
    fachwissen: FW_LI.konstante,
  }),
  nl({
    key: 'li-grenzen-achse',
    q: 'Die Linien jeder Wasserstoff-Serie häufen sich an einer Seriengrenze. Platziere die Seriengrenzen der Serien mit den Endniveaus n_f = 1, 2, 3 und 4 auf der Wellenlängenachse (in nm, Toleranz ± 40 nm).',
    min: 0,
    max: 1600,
    step: 200,
    snap: 1,
    tolerance: 40,
    labelEvery: 1,
    items: [
      { id: 'f1', label: 'n_f = 1', value: 91 },
      { id: 'f2', label: 'n_f = 2', value: 365 },
      { id: 'f3', label: 'n_f = 3', value: 820 },
      { id: 'f4', label: 'n_f = 4', value: 1459 },
    ],
    solution: 'n_f = 1: 91 nm; n_f = 2: 365 nm; n_f = 3: 820 nm; n_f = 4: 1 459 nm',
    explanation:
      'Die Seriengrenze liegt bei λ = n_f²/R: 1/R ≈ 91,2 nm, 4/R ≈ 365 nm, 9/R ≈ 820 nm und 16/R ≈ 1 459 nm. Die Grenzen wachsen mit n_f² und liegen von ultraviolett (Lyman) bis weit ins Infrarot (Brackett).',
    fachwissen: FW_LI.grenze,
    instruction: 'Ziehe jede Marke auf die zugehörige Seriengrenze:',
  }),
  mc({
    key: 'li-ir-serie',
    q: 'Im Spektrum von Wasserstoff wird eine Linie bei 1282 nm gefunden. Zu welcher Serie gehört sie? Die Seriengrenzen liegen bei 91 nm (n_f = 1), 365 nm (n_f = 2), 820 nm (n_f = 3) und 1459 nm (n_f = 4).',
    correct: 'Zur Paschen-Serie (Endniveau n_f = 3)',
    wrong: ['Zur Lyman-Serie (Endniveau n_f = 1)', 'Zur Balmer-Serie (Endniveau n_f = 2)', 'Zur Brackett-Serie (Endniveau n_f = 4)'],
    explanation:
      'Die Wellenlängen der Lyman- und der Balmer-Serie liegen unter 122 nm bzw. 657 nm, 1282 nm ist also viel zu lang. Die Brackett-Serie beginnt erst bei 1459 nm und reicht darüber hinaus. 1282 nm liegt oberhalb der Paschen-Grenze 820 nm und unterhalb der Brackett-Grenze: Es ist die zweite Linie der Paschen-Serie (5 → 3).',
    fachwissen: FW_LI.bereich,
  }),
  draw({
    key: 'li-zeichnen-namen',
    q: 'Zeichne die Übergänge der folgenden Wasserstofflinien als senkrechte Strecken in das Termschema (senkrechte Achse: Hauptquantenzahl n, die Abstände sind nicht maßstäblich): Lyman-β bei x = 1, Balmer-γ bei x = 2 und Paschen-α bei x = 3.',
    xRange: [0, 4],
    yRange: [0, 6],
    segments: [
      [
        [1, 3],
        [1, 1],
      ],
      [
        [2, 5],
        [2, 2],
      ],
      [
        [3, 4],
        [3, 3],
      ],
    ],
    solution: 'x = 1: n = 3 → 1; x = 2: n = 5 → 2; x = 3: n = 4 → 3',
    explanation:
      'Lyman-Linien enden bei n = 1, Balmer-Linien bei n = 2, Paschen-Linien bei n = 3. Das griechische α bezeichnet die erste Linie der Serie, β die zweite, γ die dritte. Lyman-β ist daher 3 → 1, Balmer-γ ist 5 → 2 und Paschen-α ist 4 → 3.',
    fachwissen: FW_LI.zeichnen,
    instruction: 'Wähle das Streckenwerkzeug und ziehe die senkrechten Strecken zwischen den Niveaus:',
  }),
  sort({
    key: 'li-sort-balmer',
    q: 'Vier Linien der Balmer-Serie des Wasserstoffs entstehen bei den Übergängen 5 → 2, 3 → 2, 6 → 2 und 4 → 2. Ordne sie nach der Wellenlänge, die längste zuerst.',
    labels: ['Übergang 3 → 2', 'Übergang 4 → 2', 'Übergang 5 → 2', 'Übergang 6 → 2'],
    explanation:
      'Alle Übergänge enden bei n = 2. Je höher das Anfangsniveau, desto größer der Energieabstand, desto größer die Photonenenergie und desto kleiner die Wellenlänge. Die längste Wellenlänge gehört daher zu 3 → 2, danach folgen 4 → 2, 5 → 2 und 6 → 2.',
    fachwissen: FW_LI.serie,
  }),
  multi({
    key: 'li-serien-bereiche',
    q: 'Welche Aussagen zur Lage der Wasserstoffserien im elektromagnetischen Spektrum sind richtig?',
    correct: [
      'Alle Linien der Lyman-Serie liegen im Ultravioletten.',
      'Die Balmer-Serie enthält Linien im sichtbaren Bereich.',
      'Die Paschen-Serie liegt vollständig im Infraroten.',
    ],
    wrong: [
      'Die Lyman-Serie liegt im sichtbaren Bereich, weil sie zum Grundzustand führt.',
      'Die Balmer-Serie liegt vollständig im Infraroten, weil sie das Endniveau n = 2 hat.',
    ],
    explanation:
      'Die Lyman-Linien (Seriengrenze 91 nm, längste Linie 122 nm) sind ultraviolett, die Balmer-Linien (365 nm bis 656 nm) reichen vom Ultravioletten bis ins Rote, die Paschen-Linien (820 nm bis 1 875 nm) liegen im Infraroten. Je tiefer das Endniveau, desto größer die Energieabstände und desto kurzwelliger die Serie.',
    fachwissen: FW_LI.bereich,
  }),
  mc({
    key: 'li-kaltes-gas',
    q: 'Kaltes Wasserstoffgas, dessen Atome fast alle im Grundzustand sind, wird mit weißem Licht durchstrahlt. Welche Absorptionslinien sind zu erwarten?',
    correct: 'Nur Linien der Lyman-Serie im Ultravioletten, weil nur sie vom Grundzustand ausgehen.',
    wrong: [
      'Linien der Balmer-Serie im sichtbaren Bereich, weil dort die meisten Linien liegen.',
      'Linien aller Serien gleichzeitig, weil jedes Atom jeden Übergang ausführen kann.',
      'Keine Linien, weil Atome im Grundzustand keine Photonen aufnehmen können.',
    ],
    explanation:
      'Ein Atom kann nur Photonen absorbieren, die es aus seinem aktuellen Zustand in ein höheres Niveau heben. Im Grundzustand n = 1 sind das die Übergänge 1 → n, also die Lyman-Linien. Balmer-Absorption setzt Atome im Zustand n = 2 voraus, die im kalten Gas praktisch nicht vorkommen.',
    fachwissen: FW_LI.absorption,
  }),
  pairs({
    key: 'li-benennung',
    q: 'Ordne jedem Übergang im Wasserstoffatom die Bezeichnung seiner Linie zu.',
    pairs: [
      ['n = 3 → n = 1', 'Lyman-β'],
      ['n = 4 → n = 2', 'Balmer-β'],
      ['n = 5 → n = 3', 'Paschen-β'],
      ['n = 6 → n = 4', 'Brackett-β'],
    ],
    extra: 'Balmer-γ',
    explanation:
      'Das Endniveau legt die Serie fest: 1 Lyman, 2 Balmer, 3 Paschen, 4 Brackett. Von den Linien einer Serie ist α die erste (Anfangsniveau n_f + 1), β die zweite (n_f + 2). Balmer-γ wäre 5 → 2 und gehört zu keinem der genannten Übergänge.',
    fachwissen: FW_LI.benennung,
  }),
  mc({
    key: 'li-grenze-bedeutung',
    q: 'Was bedeutet die Seriengrenze der Balmer-Serie physikalisch?',
    correct: 'Sie gehört zum Übergang eines freien Elektrons (E = 0, n → ∞) in das Niveau n = 2.',
    wrong: [
      'Sie ist die Linie der Serie, die mit der größten Intensität zu beobachten ist.',
      'Sie ist der Übergang von n = 3 nach n = 2, also die Linie mit der größten Wellenlänge.',
      'Sie ist die Energie, die man braucht, um das Atom aus dem Grundzustand anzuregen.',
    ],
    explanation:
      'Für n → ∞ geht 1/n² gegen null und die Wellenzahl strebt gegen R/n_f². Physikalisch entspricht das dem Einfang eines ruhenden freien Elektrons in das Niveau n_f = 2. Die Linien der Serie häufen sich dort, weil die Niveaus dicht an E = 0 liegen.',
    fachwissen: FW_LI.bedeutung,
  }),
  mc({
    key: 'li-kontinuum-ursache',
    q: 'Jenseits der Seriengrenze beobachtet man im Wasserstoffspektrum kein einzelnes Linienmuster mehr, sondern ein kontinuierliches Spektrum. Wie ist das zu erklären?',
    correct: 'Das freie Elektron kann beliebige kinetische Energien haben, daher sind beliebige Photonenenergien möglich.',
    wrong: [
      'Oberhalb der Grenze gibt es unendlich viele zusätzliche Niveaus, deren Abstände fest vorgegeben sind.',
      'Die Atome werden dort so heiß, dass sie in diesem Bereich wie ein glühender Festkörper strahlen.',
      'Das Elektron wechselt zwischen zwei ungebundenen Niveaus, deren Abstand fest vorgegeben ist.',
    ],
    explanation:
      'Oberhalb von E = 0 ist das Elektron nicht mehr an den Kern gebunden und seine Energie nicht quantisiert. Bei Einfang in ein gebundenes Niveau wird die Differenz zu E_n als Photon abgegeben, und weil die kinetische Energie des freien Elektrons beliebig ist, sind alle Wellenlängen unterhalb der Grenze möglich.',
    fachwissen: FW_LI.kontinuum,
  }),
  multi({
    key: 'li-serienformel-aussagen',
    q: 'Welche Aussagen zur Serienformel 1/λ = R·(1/n_f² − 1/n²) des Wasserstoffs sind richtig?',
    correct: [
      'Mit wachsendem Anfangsniveau n wird die Wellenlänge der Linie einer Serie kleiner.',
      'Die Linien einer Serie rücken zur Seriengrenze hin immer dichter zusammen.',
      'Die Seriengrenze liegt bei λ = n_f²/R, sie wächst also mit dem Quadrat des Endniveaus.',
    ],
    wrong: [
      'Die längste Wellenlänge einer Serie gehört zum Übergang aus dem höchsten Niveau.',
      'Alle Serien haben die gleiche Seriengrenze, weil R eine Konstante ist.',
    ],
    explanation:
      'Für festes n_f wächst 1/λ mit n und nähert sich R/n_f². Die längste Wellenlänge gehört deshalb zum kleinstmöglichen n = n_f + 1, nicht zum höchsten Niveau. Die Seriengrenzen unterscheiden sich, weil n_f in die Formel eingeht.',
    fachwissen: FW_LI.aussagen,
  }),
  multi({
    key: 'li-absorption-n2',
    q: 'Ein Wasserstoffatom befindet sich im Zustand n = 2. Welche der folgenden Photonenenergien kann es absorbieren?',
    correct: ['1,89 eV', '2,55 eV', '3,70 eV'],
    wrong: ['2,20 eV', '2,70 eV'],
    explanation:
      'Mit E₂ = −3,40 eV, E₃ = −1,51 eV und E₄ = −0,85 eV braucht der Übergang nach n = 3 genau 1,89 eV und der nach n = 4 genau 2,55 eV. Die 3,70 eV übersteigen die Ionisierungsenergie 3,40 eV von n = 2, das freie Elektron behält 0,30 eV. Für 2,20 eV und 2,70 eV gibt es kein passendes Niveau.',
    fachwissen: FW_LI.absorption,
  }),
)

// ─── 5) ph-j12lk-lb5-anregung: Anregungsarten, Lumineszenz, Laser ─────────────

const FW_AN = {
  stoss: fw(
    'Bei einem Stoß kann ein Elektron an ein Atom nur eine Energie abgeben, die genau zu einem Übergang des Atoms passt; die übrige Energie bleibt als kinetische Energie erhalten. Die Niveaus des Wasserstoffs sind E_n = −13,6 eV/n².',
  ),
  thermisch: fw(
    'Im thermischen Gleichgewicht verhalten sich die Besetzungszahlen zweier Niveaus im Abstand ΔE wie N₂/N₁ = e^(−ΔE/(k_B·T)) (Boltzmann-Faktor, Entartungsfaktoren hier vernachlässigt). Dabei ist k_B = 8,617·10⁻⁵ eV/K die Boltzmann-Konstante.',
  ),
  zerfall: fw(
    'Nach dem Ende der Anregung nimmt die Zahl der angeregten Atome und damit die Leuchtintensität exponentiell ab: I(t) = I₀·e^(−t/τ) mit der Lebensdauer τ. Die Umkehrung nach t liefert der natürliche Logarithmus.',
  ),
  stokes: fw(
    'Die Energie eines Photons ist E = h·c/λ mit h·c = 1240 eV·nm. Bei Fluoreszenz geht ein Teil der aufgenommenen Energie durch strahlungslose Übergänge verloren, bevor das Photon ausgesandt wird.',
  ),
  inversion: fw(
    'Für zwei Niveaus im Abstand ΔE = h·c/λ gilt im thermischen Gleichgewicht N₂/N₁ = e^(−ΔE/(k_B·T)). Mit h·c = 1240 eV·nm und k_B = 8,617·10⁻⁵ eV/K lässt sich das Verhältnis als Zehnerpotenz ausdrücken, denn e^(−y) = 10^(−y/ln 10).',
  ),
  photonenzahl: fw(
    'Ein Photon der Wellenlänge λ trägt die Energie E = h·c/λ mit h·c = 1240 eV·nm; dabei ist 1 eV = 1,602·10⁻¹⁹ J. Die Zahl der Photonen ergibt sich als Gesamtenergie geteilt durch die Energie eines Photons.',
  ),
  absorption: fw(
    'Ein Ion mit einem Elektron absorbiert Photonen, deren Energie genau einem Übergang entspricht oder die Ionisierungsenergie übersteigt. Für He⁺ gilt E_n = −54,4 eV/n².',
  ),
  zweiNiveau: fw(
    'Beim optischen Pumpen strahlt man Licht der Übergangsfrequenz in das Medium ein. Photonen dieser Frequenz können auf ein Atom auf verschiedene Weise wirken, je nach dessen Zustand.',
  ),
  heNe: fw(
    'Im Helium-Neon-Laser befindet sich ein Gasgemisch beider Edelgase in einer Gasentladung. Die Entladung erzeugt schnelle Elektronen und angeregte Atome; metastabile Zustände haben eine lange Lebensdauer.',
  ),
  arten: fw(
    'Ein Atom wird angeregt, wenn ihm Energie übertragen wird, die zu einem Übergang passt. Die Anregungsarten unterscheiden sich in der Energiequelle und im Mechanismus der Energieübertragung.',
  ),
  lumineszenz: fw(
    'Fluoreszenz und Phosphoreszenz sind Formen der Lumineszenz, bei der Licht nach vorheriger Anregung ausgesandt wird. Sie unterscheiden sich in der Leuchtdauer nach dem Ende der Anregung und in den beteiligten Niveaus.',
  ),
  laserBegriffe: fw(
    'Ein Laser besteht aus einem Lasermedium, einer Pumpquelle und einem Resonator. Seine Wirkungsweise beruht auf stimulierter Emission, die nur dann überwiegt, wenn die Besetzungszahlen der beteiligten Niveaus günstig verteilt sind.',
  ),
  vierNiveau: fw(
    'Im Vier-Niveau-System wird ein hoch liegendes Pumpniveau besetzt, die Atome gehen strahlungslos in das metastabile obere Laserniveau über und senden beim Übergang in das untere Laserniveau Laserlicht aus. Das untere Laserniveau entleert sich schnell in den Grundzustand.',
  ),
  resonator: fw(
    'Ein Laserresonator besteht aus zwei Spiegeln, von denen einer teildurchlässig ist. Durch den teildurchlässigen Spiegel tritt das Laserlicht aus.',
  ),
} as const

const anregung: Topic['generate'] = mixedVariants(
  val({
    key: 'an-stoss-wasserstoff',
    q: 'Elektronen mit der kinetischen Energie 12,9 eV stoßen auf ruhende Wasserstoffatome im Grundzustand. Bis zu welchem Niveau n kann ein Atom bei einem solchen Stoß höchstens angeregt werden? Gib die Quantenzahl n an.',
    value: 4,
    unit: '',
    integer: true,
    explanation:
      'Die Anregung nach n braucht 13,6 eV · (1 − 1/n²): für n = 3 sind das 12,09 eV, für n = 4 sind es 12,75 eV, für n = 5 sind es 13,06 eV. Da das Elektron 12,9 eV mitbringt, ist n = 4 das höchste erreichbare Niveau. Der Rest von 0,15 eV bleibt als kinetische Energie des Elektrons erhalten.',
    fachwissen: FW_AN.stoss,
  }),
  val({
    key: 'an-thermisch-kalium',
    q: 'In einer Flamme mit der Temperatur 2 500 K befinden sich Kaliumatome. Der erste angeregte Zustand liegt 1,61 eV über dem Grundzustand. Berechne das Besetzungsverhältnis N₂/N₁ der beiden Zustände. Gib das Ergebnis in Einheiten von 10⁻⁴ an (k_B = 8,617·10⁻⁵ eV/K).',
    value: 5.68,
    unit: '10⁻⁴',
    eps: 0.06,
    explanation:
      'Es ist k_B·T = 8,617·10⁻⁵ eV/K · 2 500 K ≈ 0,2154 eV und ΔE/(k_B·T) ≈ 7,47. Damit ist N₂/N₁ = e^(−7,47) ≈ 5,68·10⁻⁴. Nur etwa eines von 1 800 Atomen ist angeregt, genug für das sichtbare Leuchten der Flamme.',
    fachwissen: FW_AN.thermisch,
  }),
  val({
    key: 'an-fluoreszenz-abfall',
    q: 'Ein Farbstoff leuchtet nach einem kurzen Anregungsblitz mit der Lebensdauer τ = 5,0 ns nach. Auf wie viel Prozent der Anfangsintensität I₀ ist die Leuchtintensität 15 ns nach dem Blitz gefallen?',
    value: 4.98,
    unit: '%',
    eps: 0.1,
    explanation:
      'Es ist I/I₀ = e^(−t/τ) = e^(−15/5,0) = e^(−3) ≈ 0,0498. Nach drei Lebensdauern sind also noch etwa 5 % der Anfangsintensität übrig; ein solches Nachleuchten ist für das Auge nicht wahrnehmbar.',
    fachwissen: FW_AN.zerfall,
  }),
  val({
    key: 'an-phosphoreszenz-zeit',
    q: 'Der Leuchtstoff einer Leuchtziffer hat nach dem Beleuchten die Lebensdauer τ = 20 min. Nach welcher Zeit ist seine Leuchtintensität auf 1,0 % des Anfangswerts gesunken? Gib das Ergebnis in min an.',
    value: 92.1,
    unit: 'min',
    eps: 1,
    explanation:
      'Aus I/I₀ = e^(−t/τ) = 0,01 folgt t = τ · ln 100 = 20 min · 4,605 ≈ 92,1 min. Das Nachleuchten dauert also rund anderthalb Stunden, weil die Atome im metastabilen Zustand sehr lange verweilen.',
    fachwissen: FW_AN.zerfall,
  }),
  val({
    key: 'an-stokes-fluorescein',
    q: 'Der Farbstoff Fluorescein absorbiert Licht der Wellenlänge 490 nm und fluoresziert bei 515 nm. Welche Energie bleibt je Photon im Farbstoff zurück (nicht als Licht abgegeben)? Gib das Ergebnis in meV an (h·c = 1240 eV·nm, 1 eV = 1000 meV).',
    value: 123,
    unit: 'meV',
    eps: 3,
    explanation:
      'Das absorbierte Photon hat 1240/490 eV ≈ 2,531 eV, das ausgesandte 1240/515 eV ≈ 2,408 eV. Der Unterschied von rund 0,123 eV = 123 meV geht strahlungslos in Wärme über (Stokes-Verschiebung). Deshalb ist das Fluoreszenzlicht langwelliger als das Anregungslicht.',
    fachwissen: FW_AN.stokes,
  }),
  val({
    key: 'an-inversion-exponent',
    q: 'Der Rubinlaser sendet Licht der Wellenlänge 694,3 nm aus. Im thermischen Gleichgewicht bei 300 K ist das Besetzungsverhältnis der beteiligten Niveaus N₂/N₁ = 10^(−x). Berechne x (h·c = 1240 eV·nm, k_B = 8,617·10⁻⁵ eV/K).',
    value: 30,
    unit: '',
    eps: 0.5,
    explanation:
      'Die Photonenenergie ist ΔE = 1240/694,3 eV ≈ 1,786 eV, bei 300 K ist k_B·T ≈ 0,02585 eV. Damit ist ΔE/(k_B·T) ≈ 69,1 und x = 69,1/ln 10 ≈ 30,0. Das obere Niveau ist im Gleichgewicht praktisch unbesetzt; eine Besetzungsinversion muss durch Pumpen erzwungen werden.',
    fachwissen: FW_AN.inversion,
  }),
  val({
    key: 'an-rubin-photonen',
    q: 'Ein Rubinlaser gibt einen Lichtblitz mit der Energie 1,0 J bei der Wellenlänge 694,3 nm ab. Wie viele Photonen enthält der Blitz? Gib das Ergebnis in Einheiten von 10¹⁸ an (h·c = 1240 eV·nm, 1 eV = 1,602·10⁻¹⁹ J).',
    value: 3.5,
    unit: '10¹⁸',
    eps: 0.04,
    explanation:
      'Ein Photon hat 1240/694,3 eV ≈ 1,786 eV ≈ 2,861·10⁻¹⁹ J. Die Zahl der Photonen ist N = 1,0 J / 2,861·10⁻¹⁹ J ≈ 3,5·10¹⁸. Auch ein kleiner Blitz enthält also Milliarden Milliarden Photonen.',
    fachwissen: FW_AN.photonenzahl,
  }),
  multi({
    key: 'an-drei-vier-niveau',
    q: 'Der Rubinlaser arbeitet mit drei Niveaus, der Helium-Neon-Laser mit vier. Welche Aussagen zum Vergleich der Systeme sind richtig?',
    correct: [
      'Im Drei-Niveau-System ist das untere Laserniveau der Grundzustand, deshalb muss mehr als die Hälfte der Atome gepumpt werden.',
      'Im Vier-Niveau-System ist das untere Laserniveau zunächst praktisch leer, schon wenig Pumpen erzeugt Inversion.',
      'In beiden Systemen muss das obere Laserniveau eine lange Lebensdauer (metastabil) haben.',
    ],
    wrong: [
      'Im Vier-Niveau-System entfällt die Pumpquelle, weil die Atome von selbst in das obere Laserniveau fallen.',
      'Im Drei-Niveau-System genügt es, genau die Hälfte der Atome in das obere Laserniveau zu bringen.',
    ],
    explanation:
      'Besetzungsinversion heißt N₂ > N₁. Ist das untere Laserniveau der Grundzustand (Drei-Niveau-System), sind anfangs fast alle Atome dort, es muss also mehr als die Hälfte gepumpt werden. Im Vier-Niveau-System entleert sich das untere Laserniveau schnell, sodass die Inversion leichter erreicht wird. Gepumpt werden muss immer; bei genau gleicher Besetzung gibt es noch keine Verstärkung.',
    fachwissen: fw(
      'Beim Drei-Niveau- und beim Vier-Niveau-Laser liegt das untere Laserniveau an unterschiedlicher Stelle im Termschema. Besetzungsinversion bedeutet N₂ > N₁ für die beiden Laserniveaus.',
    ),
  }),
  cause({
    key: 'an-thermisch-qualitativ',
    q: 'Für zwei Niveaus im Abstand ΔE gilt im thermischen Gleichgewicht N₂/N₁ = e^(−ΔE/(k_B·T)). Ordne jeder Änderung die Folge für das Besetzungsverhältnis zu (Entartung vernachlässigt).',
    pairs: [
      ['Die Temperatur steigt bei festem ΔE.', 'N₂/N₁ wird größer.'],
      ['Der Niveauabstand ΔE wird größer bei fester Temperatur.', 'N₂/N₁ wird kleiner.'],
      ['Die Temperatur geht gegen null.', 'N₂/N₁ geht gegen null, alle Atome sind im Grundzustand.'],
      ['Die Temperatur wird sehr groß gegen ΔE/k_B.', 'N₂/N₁ nähert sich 1, beide Niveaus sind fast gleich besetzt.'],
    ],
    extra: 'N₂/N₁ wird größer als 1.',
    leftTitle: 'Änderung',
    rightTitle: 'Folge',
    explanation:
      'Der Exponent −ΔE/(k_B·T) wird bei steigender Temperatur weniger negativ, der Bruch also größer. Ein größerer Niveauabstand macht ihn negativer. Für T → 0 geht e^(−∞) gegen 0, für sehr große T geht der Exponent gegen 0 und der Bruch gegen 1. Größer als 1 wird er im Gleichgewicht nie, eine Inversion ist dort nicht möglich.',
    fachwissen: FW_AN.thermisch,
  }),
  mc({
    key: 'an-zwei-niveau',
    q: 'Ein Atom mit nur zwei Niveaus wird mit sehr starkem Licht der passenden Frequenz optisch gepumpt. Warum erreicht man damit keine dauerhafte Besetzungsinversion?',
    correct:
      'Absorption und stimulierte Emission sind gleich wahrscheinlich, die Besetzungen gleichen sich bestenfalls an.',
    wrong: [
      'Die Atome im Grundzustand absorbieren Photonen der passenden Frequenz überhaupt nicht.',
      'Bei nur zwei Niveaus kann prinzipiell keine stimulierte Emission stattfinden.',
      'Zwei Niveaus liefern zu wenig Energie, um überhaupt sichtbares Licht zu erzeugen.',
    ],
    explanation:
      'Jedes eingestrahlte Photon kann ein Atom im Grundzustand anregen oder ein angeregtes Atom zur stimulierten Emission bringen, beides mit derselben Wahrscheinlichkeit pro Atom. Im besten Fall sind beide Niveaus gleich besetzt, mehr als diese Sättigung ist nicht möglich. Deshalb braucht man drei oder vier Niveaus.',
    fachwissen: FW_AN.zweiNiveau,
  }),
  mc({
    key: 'an-hene-uebertrag',
    q: 'Im Helium-Neon-Laser regt eine Gasentladung überwiegend Helium in einen metastabilen Zustand bei etwa 20,6 eV an. Das Neon-Niveau, aus dem die Laserlinie entsteht, liegt bei etwa 20,7 eV. Wie gelangt das Neon in dieses Niveau?',
    correct: 'Durch Stöße mit angeregten Heliumatomen, die ihre Energie fast verlustfrei übertragen.',
    wrong: [
      'Durch direkte Absorption von Strahlung mit der Energie 20,7 eV aus der Entladung.',
      'Durch thermische Anregung der Neonatome bei Zimmertemperatur.',
      'Durch Elektronenstoß allein, Helium dient nur zur Kühlung des Rohrs.',
    ],
    explanation:
      'Die Energien der beiden Niveaus unterscheiden sich nur um etwa 0,1 eV, das reicht aus der kinetischen Energie der Gasatome. Deshalb ist der Energieübertrag beim Stoß zwischen angeregtem Helium und Neon sehr effektiv. Die thermische Anregung wäre bei 20,7 eV völlig vernachlässigbar.',
    fachwissen: FW_AN.heNe,
  }),
  cause({
    key: 'an-anregungsarten',
    q: 'Atome können auf verschiedene Weise angeregt werden. Ordne jeder Situation die Anregungsart zu.',
    pairs: [
      ['Neonleuchtröhre an Hochspannung', 'Stoß mit schnellen Elektronen'],
      ['Leuchtfarbe, die unter einer UV-Lampe grün leuchtet', 'Absorption von Photonen'],
      ['Strontiumsalz färbt die Flamme eines Brenners rot', 'thermische Anregung durch die Flammentemperatur'],
      ['Leuchtstab nach dem Knicken', 'Energie aus einer chemischen Reaktion'],
    ],
    extra: 'Einfang eines freien Elektrons durch ein Ion',
    leftTitle: 'Situation',
    rightTitle: 'Anregungsart',
    explanation:
      'In der Röhre erzeugt der Strom schnelle Elektronen, die Neonatome durch Stoß anregen. Die Leuchtfarbe nimmt UV-Photonen auf. In der heißen Flamme reicht die thermische Energie, um das Salz anzuregen, und im Leuchtstab liefert eine chemische Reaktion die Anregungsenergie. Der Einfang freier Elektronen ist eine weitere, hier nicht genannte Entstehung von Strahlung.',
    fachwissen: FW_AN.arten,
  }),
  multi({
    key: 'an-lumineszenz',
    q: 'Welche Aussagen zu Fluoreszenz und Phosphoreszenz sind richtig?',
    correct: [
      'Das ausgesandte Licht ist bei Fluoreszenz meist langwelliger als das absorbierte.',
      'Bei Phosphoreszenz sammelt sich die Anregung in einem metastabilen Niveau, aus dem der Übergang nur schwach erlaubt ist.',
      'Die Leuchtdauer beträgt bei Fluoreszenz typisch Nanosekunden, bei Phosphoreszenz Millisekunden bis Stunden.',
    ],
    wrong: [
      'Bei Fluoreszenz ist das ausgesandte Photon energiereicher als das absorbierte, weil der Stoff Energie zufügt.',
      'Phosphoreszenz endet unmittelbar mit dem Ende der Anregung, Fluoreszenz leuchtet dagegen Stunden nach.',
    ],
    explanation:
      'Bei der Fluoreszenz geht ein Teil der Energie strahlungslos verloren, das Photon ist energieärmer und damit langwelliger. Phosphoreszenz entsteht über ein metastabiles Niveau, aus dem der Übergang stark gehemmt ist, daher das lange Nachleuchten. Die lange Nachleuchtdauer gehört zur Phosphoreszenz, die Fluoreszenz endet nach Nanosekunden.',
    fachwissen: FW_AN.lumineszenz,
  }),
  pairs({
    key: 'an-laser-begriffe',
    q: 'Ordne jedem Begriff aus der Laserphysik seine Bedeutung zu.',
    pairs: [
      ['Pumpen', 'Atome werden in energiereiche Zustände angehoben'],
      ['Metastabiles oberes Laserniveau', 'Atome verweilen lange und sammeln sich dort'],
      ['Stimulierte Emission', 'zweites Photon mit gleicher Frequenz, Richtung und Phase'],
      ['Besetzungsinversion', 'mehr Atome im oberen als im unteren Laserniveau'],
    ],
    extra: 'Absorption überwiegt und das Licht wird geschwächt',
    explanation:
      'Beim Pumpen führt man dem Medium Energie zu. Ein metastabiles Niveau hat eine lange Lebensdauer, deshalb sammeln sich dort Atome. Stimulierte Emission verdoppelt Photonen mit identischen Eigenschaften, und Besetzungsinversion bedeutet N₂ > N₁. Überwiegende Absorption beschreibt den Normalfall ohne Inversion, nicht einen Begriff des Lasers.',
    fachwissen: FW_AN.laserBegriffe,
  }),
  draw({
    key: 'an-vier-niveau',
    q: 'Ein Vier-Niveau-Laser hat die Niveaus E₀ = 0 eV (Grundzustand), E₁ = 1 eV (unteres Laserniveau, das sich sehr schnell in den Grundzustand entleert), E₂ = 5 eV (oberes Laserniveau, metastabil) und E₃ = 7 eV (Pumpniveau). Zeichne drei Übergänge als senkrechte Strecken: das Pumpen bei x = 1, die strahlungslose Relaxation in das obere Laserniveau bei x = 2 und den Laserübergang bei x = 3 (senkrechte Achse: Energie in eV).',
    xRange: [0, 5],
    yRange: [0, 8],
    segments: [
      [
        [1, 0],
        [1, 7],
      ],
      [
        [2, 7],
        [2, 5],
      ],
      [
        [3, 5],
        [3, 1],
      ],
    ],
    solution: 'Pumpen: 0 → 7 eV; Relaxation: 7 → 5 eV; Laserübergang: 5 → 1 eV',
    explanation:
      'Beim Pumpen wird das Atom vom Grundzustand (0 eV) in das Pumpniveau (7 eV) gehoben. Von dort fällt es strahlungslos in das metastabile Niveau bei 5 eV. Der Laserübergang endet im unteren Laserniveau bei 1 eV, das praktisch leer bleibt; das Laserphoton hat also 4 eV.',
    fachwissen: FW_AN.vierNiveau,
    instruction: 'Wähle das Streckenwerkzeug und ziehe die drei senkrechten Strecken zwischen die Niveaus:',
  }),
  mc({
    key: 'an-resonator',
    q: 'Welche Aufgabe haben die beiden Spiegel des Laserresonators?',
    correct:
      'Sie lassen die Photonen vielfach durch das Medium laufen und bevorzugen so eine Richtung.',
    wrong: [
      'Sie absorbieren das Pumplicht und geben es als Laserlicht wieder ab.',
      'Sie machen das Licht durch vielfache Reflexion breitbandig und mischen so die Farben.',
      'Sie erzeugen durch Interferenz die Besetzungsinversion im Lasermedium.',
    ],
    explanation:
      'Nur Photonen, die ungefähr entlang der Resonatorachse laufen, bleiben im Medium und lösen weitere stimulierte Emission aus. Dadurch entsteht ein gerichteter, schmalbandiger Strahl, von dem ein Teil durch den teildurchlässigen Spiegel austritt. Die Inversion kommt vom Pumpen, nicht von den Spiegeln.',
    fachwissen: FW_AN.resonator,
  }),
)

// ─── 6) ph-j12lk-lb5-rutherford: Streuversuch quantitativ ──────────────────────

const FW_RU = {
  abstand: fw(
    'Im Umkehrpunkt eines frontalen Stoßes ist die kinetische Energie vollständig in elektrische Energie umgewandelt: E = k·Z₁·Z₂·e²/d. Mit k·e² = 1,440 MeV·fm folgt der Abstand d aus den Ladungszahlen von Geschoss und Kern.',
  ),
  proton: fw(
    'Der Annäherungsabstand folgt aus E_kin = k·Z₁·Z₂·e²/d, wobei Z₁ und Z₂ die Ladungszahlen von Geschoss und Kern sind. Die Energie des Teilchens steht im Nenner, mit k·e² = 1,440 MeV·fm.',
  ),
  rate: fw(
    'Für die Rutherford-Streuung ist die Zahl der unter dem Winkel θ nachgewiesenen Teilchen proportional zu 1/sin⁴(θ/2). Beim Vergleich zweier Winkel bleiben Folie, Energie und Messzeit gleich.',
  ),
  stossparameter: fw(
    'Der Stoßparameter b ist der Abstand der ursprünglichen Flugbahn von der Achse durch den Kern. Zwischen Streuwinkel θ, Stoßparameter b und dem Annäherungsabstand d beim Frontalstoß gilt tan(θ/2) = d/(2b); dabei ist d = k·Z₁·Z₂·e²/E mit k·e² = 1,440 MeV·fm.',
  ),
  rueckstoss: fw(
    'Bei einem zentralen elastischen Stoß einer Masse m₁ auf eine ruhende Masse m₂ überträgt die stoßende Masse den Bruchteil 4·m₁·m₂/(m₁ + m₂)² ihrer kinetischen Energie. Als Massen genügen hier die Massenzahlen in u.',
  ),
  z2: fw(
    'Bei gleicher α-Energie, gleichem Winkel und gleicher Zahl von Kernen pro Fläche ist die Streuhäufigkeit proportional zu Z², mit der Kernladungszahl Z des Streuers. Verglichen werden also nur die Faktoren Z².',
  ),
  saeulen: fw(
    'Die Rutherford-Verteilung ist proportional zu 1/sin⁴(θ/2). Es genügt, die Werte von sin(θ/2) für die drei Winkel zu bestimmen und ins Verhältnis zu setzen.',
  ),
  schranke: fw(
    'Der Annäherungsabstand beim Frontalstoß folgt aus E = k·Z₁·Z₂·e²/d mit k·e² = 1,440 MeV·fm. Die Rutherford-Formel gilt für Punktladungen, die sich nur über die Coulomb-Kraft beeinflussen.',
  ),
  huelle: fw(
    'Bei einem Stoß hängt die Ablenkung stark vom Massenverhältnis der Stoßpartner ab. Ein α-Teilchen hat die Masse 6,64·10⁻²⁷ kg, ein Elektron die Masse 9,11·10⁻³¹ kg.',
  ),
  neutron: fw(
    'Welche Kräfte auf ein Geschoss in der Folie wirken, hängt von seinen Eigenschaften ab, etwa von Ladung und Masse. Ein Neutron hat etwa die Masse eines Protons.',
  ),
  aenderung: fw(
    'Die Zählrate bei Rutherford-Streuung ist proportional zur Zahl der Kerne im Strahl, also zur Foliendicke, sowie zu Z², zu 1/E² und zu 1/sin⁴(θ/2). Man ändert beim Vergleich jeweils nur eine dieser Größen.',
  ),
  ordnung: fw(
    'Der Annäherungsabstand beim Frontalstoß ist d = k·2·Z·e²/E_α mit der Kernladungszahl Z des Streukerns; dabei ist k·e² = 1,440 MeV·fm. Er hängt von Z und von der Energie des α-Teilchens ab.',
  ),
  verteilung: fw(
    'Die Winkelverteilung beschreibt, wie viele Teilchen je Winkelbereich nachgewiesen werden. Sie wird durch die Coulomb-Streuung an den Kernen bestimmt.',
  ),
  geltung: fw(
    'Die Rutherford-Formel ist das Ergebnis einer Rechnung, die bestimmte Annahmen über Kräfte, Geschoss und Streukern macht. Ob sie eine Messung beschreibt, hängt davon ab, ob diese Annahmen erfüllt sind.',
  ),
} as const

const rutherford: Topic['generate'] = mixedVariants(
  val({
    key: 'ru-kupfer-abstand',
    q: 'Ein α-Teilchen mit der kinetischen Energie 7,7 MeV fliegt frontal auf den Kern eines Kupferatoms (Kernladungszahl 29) zu. Wie nahe kommt es dem Kern höchstens? Rechne mit k·e² = 1,440 MeV·fm und gib das Ergebnis in fm an.',
    value: 10.85,
    unit: 'fm',
    eps: 0.12,
    explanation:
      'Das α-Teilchen hat die Ladungszahl 2, der Kern 29. Damit ist d = 2·29·1,440 MeV·fm / 7,7 MeV ≈ 10,85 fm. Mit der Faustformel R ≈ 1,2 fm · A^(1/3) haben Kupferkern (A = 63) und α-Teilchen (A = 4) die Radien 4,8 fm und 1,9 fm, die Summe beträgt rund 6,7 fm. Der Abstand 10,85 fm ist größer, die Teilchen berühren sich also nicht.',
    fachwissen: FW_RU.abstand,
  }),
  val({
    key: 'ru-proton-silber',
    q: 'Protonen mit der kinetischen Energie 3,0 MeV werden auf eine Silberfolie geschossen (Kernladungszahl 47). Wie nahe kommt ein Proton einem Silberkern bei einem Frontalstoß höchstens? Rechne mit k·e² = 1,440 MeV·fm und gib das Ergebnis in fm an.',
    value: 22.56,
    unit: 'fm',
    eps: 0.25,
    explanation:
      'Das Proton hat die Ladungszahl 1, der Silberkern 47. Es folgt d = 1·47·1,440 MeV·fm / 3,0 MeV = 22,56 fm. Ein α-Teilchen mit derselben Energie bliebe wegen der doppelten Ladung bei 45,1 fm stehen, weil die Abstoßung doppelt so groß ist.',
    fachwissen: FW_RU.proton,
  }),
  val({
    key: 'ru-rate-60',
    q: 'Ein Detektor registriert bei dem Streuwinkel 30° im Mittel 400 α-Teilchen pro Minute. Wie viele Teilchen pro Minute erwartet man bei sonst gleichen Bedingungen unter dem Streuwinkel 60°?',
    value: 28.7,
    unit: 'pro Minute',
    eps: 0.4,
    explanation:
      'Es gilt N(60°)/N(30°) = sin⁴(15°)/sin⁴(30°) = (0,2588/0,5)⁴ ≈ 0,0718. Damit sind es 400 · 0,0718 ≈ 28,7 Teilchen pro Minute. Die Zählrate fällt zwischen 30° und 60° also auf weniger als ein Zehntel.',
    fachwissen: FW_RU.rate,
  }),
  val({
    key: 'ru-stossparameter',
    q: 'Ein α-Teilchen der Energie 8,78 MeV (Polonium-212) fliegt auf den Kern eines Goldatoms (Kernladungszahl 79) zu und wird um 60° abgelenkt. Wie groß war sein Stoßparameter? Rechne mit k·e² = 1,440 MeV·fm und gib das Ergebnis in fm an.',
    value: 22.4,
    unit: 'fm',
    eps: 0.3,
    explanation:
      'Der Annäherungsabstand beim Frontalstoß ist d = 2·79·1,440 MeV·fm / 8,78 MeV ≈ 25,9 fm. Aus tan(30°) = d/(2b) folgt b = d/(2·tan 30°) ≈ 25,9 fm / 1,155 ≈ 22,4 fm. Bei kleinerem Stoßparameter wäre der Streuwinkel größer.',
    fachwissen: FW_RU.stossparameter,
  }),
  val({
    key: 'ru-rueckstoss-gold',
    q: 'Ein α-Teilchen (Masse 4 u) stößt zentral und elastisch auf einen ruhenden Goldkern (Masse 197 u). Welcher Bruchteil der kinetischen Energie des α-Teilchens geht auf den Kern über? Gib das Ergebnis in Prozent an.',
    value: 7.8,
    unit: '%',
    eps: 0.1,
    explanation:
      'Der übertragene Bruchteil ist 4·4·197/(4 + 197)² = 3 152/40 401 ≈ 0,078, also 7,8 %. Der Goldkern nimmt nur wenig Energie auf und kann in guter Näherung als ruhend betrachtet werden; das α-Teilchen behält rund 92 % seiner Energie.',
    fachwissen: FW_RU.rueckstoss,
  }),
  mc({
    key: 'ru-z-quadrat',
    q: 'Zwei Folien haben dieselbe Zahl von Atomen pro Fläche. Eine besteht aus Gold (Kernladungszahl 79), eine aus Silber (Kernladungszahl 47). Wievielmal so viele α-Teilchen werden bei gleicher Energie unter demselben Winkel an der Goldfolie gestreut wie an der Silberfolie?',
    correct: 'etwa 2,8-mal so viele',
    wrong: ['etwa 1,7-mal so viele', 'etwa 4,8-mal so viele', 'etwa 0,6-mal so viele'],
    explanation:
      'Die Streuhäufigkeit ist proportional zu Z². Das Verhältnis ist (79/47)² = 1,681² ≈ 2,83. An der Goldfolie werden unter dem gleichen Winkel also fast dreimal so viele α-Teilchen nachgewiesen.',
    fachwissen: FW_RU.z2,
  }),
  bars({
    key: 'ru-saeulen-winkel',
    q: 'Die erwartete Zählrate der Rutherford-Streuung ist proportional zu 1/sin⁴(θ/2). Bei θ = 180° beträgt sie 1 (willkürliche Einheit). Baue das Säulendiagramm der erwarteten Zählraten für die Winkel 60°, 90° und 180°.',
    categories: ['60°', '90°', '180°'],
    data: [16, 4, 1],
    yMax: 18,
    step: 1,
    yLabel: 'relative Zählrate',
    explanation:
      'Bei 180° ist sin(90°) = 1. Bei 90° ist sin(45°)⁴ = 0,25 und damit die Rate 4-mal so groß, bei 60° ist sin(30°)⁴ = 0,0625 und damit die Rate 16-mal so groß. Selbst bei der Rückstreuung ist die Rate nicht null.',
    fachwissen: FW_RU.saeulen,
  }),
  mc({
    key: 'ru-huellenelektronen',
    q: 'α-Teilchen werden durch die Elektronen der Atomhüllen in der Folie praktisch nicht abgelenkt. Wie lässt sich das erklären?',
    correct:
      'Ein α-Teilchen ist rund 7 300-mal schwerer als ein Elektron und wird bei einem Stoß kaum abgelenkt.',
    wrong: [
      'Die Hüllenelektronen sind positiv geladen und stoßen α-Teilchen deshalb nicht ab.',
      'Die Hüllenelektronen sitzen so weit außen, dass sie den α-Teilchen nie nahe kommen.',
      'Die Hüllenelektronen sind elektrisch neutral und wechselwirken deshalb überhaupt nicht.',
    ],
    explanation:
      'Das Massenverhältnis 6,64·10⁻²⁷ kg / 9,11·10⁻³¹ kg beträgt etwa 7 300. Bei einem Stoß ist die Impulsänderung des schweren Teilchens daher sehr klein. Starke Ablenkungen können nur vom massereichen, positiv geladenen Kern kommen.',
    fachwissen: FW_RU.huelle,
  }),
  mc({
    key: 'ru-neutronen-geschosse',
    q: 'Statt α-Teilchen werden Neutronen gleicher Energie auf eine Goldfolie geschossen. Welche Beobachtung ist zu erwarten?',
    correct:
      'Keine Rutherford-Streuung, weil keine Coulomb-Kraft wirkt; nur seltene direkte Treffer lenken ab.',
    wrong: [
      'Dieselbe Winkelverteilung, weil allein die Masse des Geschosses die Ablenkung bestimmt.',
      'Stärkere Streuung, weil Neutronen schwerer sind als α-Teilchen und mehr Impuls übertragen.',
      'Starke Ablenkung durch die Elektronenhülle, weil Neutronen Elektronen stark anziehen.',
    ],
    explanation:
      'Die Rutherford-Streuung beruht auf der elektrischen Abstoßung zwischen α-Teilchen und Kern. Neutronen sind ungeladen, sie spüren die Coulomb-Kraft nicht und fliegen praktisch geradlinig durch die Atome. Sie werden nur abgelenkt, wenn sie einem Kern so nahe kommen, dass die Kernkraft wirkt.',
    fachwissen: FW_RU.neutron,
  }),
  mc({
    key: 'ru-schranke-silber',
    q: 'α-Teilchen aus Polonium-214 (Energie 7,69 MeV) werden an einer Silberfolie (Kernladungszahl 47) gestreut. Die gemessene Winkelverteilung folgt genau der Rutherford-Formel für Punktladungen. Der Annäherungsabstand beim Frontalstoß beträgt 17,6 fm. Was folgt daraus für den Radius des Silberkerns?',
    correct: 'Er ist kleiner als 17,6 fm; das ist nur eine obere Schranke.',
    wrong: [
      'Er beträgt genau 17,6 fm.',
      'Er ist größer als 17,6 fm, weil die α-Teilchen an der Kernoberfläche reflektiert werden.',
      'Es lässt sich keine Aussage treffen, weil die α-Teilchen den Kern durchdringen.',
    ],
    explanation:
      'Solange die Verteilung der reinen Coulomb-Streuung folgt, sind die α-Teilchen nie in die Reichweite der Kernkraft gelangt. Deshalb ist 17,6 fm eine obere Grenze für die Summe der Radien von α-Teilchen und Silberkern; der Kernradius ist kleiner. Der tatsächliche Wert liegt bei etwa 5,7 fm.',
    fachwissen: FW_RU.schranke,
  }),
  cause({
    key: 'ru-aenderung-rate',
    q: 'Bei einer Rutherford-Streuung wird jeweils eine Größe verändert, alles andere bleibt gleich. Ordne jeder Änderung die Folge für die Zählrate beim festen Winkel zu (Einfachstreuung).',
    pairs: [
      ['Die Folie wird bei gleichem Material doppelt so dick.', 'Die Zählrate verdoppelt sich.'],
      ['Die Energie der α-Teilchen wird verdoppelt.', 'Die Zählrate sinkt auf ein Viertel.'],
      ['Der Detektor wird von 60° auf 180° verschoben.', 'Die Zählrate sinkt auf ein Sechzehntel.'],
      [
        'Die Folie wird durch eine gleich dicke Folie aus Atomen mit der dreifachen Kernladungszahl ersetzt (gleiche Kernzahl pro Fläche).',
        'Die Zählrate wird neunmal so groß.',
      ],
    ],
    extra: 'Die Zählrate bleibt unverändert.',
    leftTitle: 'Änderung',
    rightTitle: 'Folge',
    explanation:
      'Die Zählrate ist proportional zur Zahl der Kerne (Dicke), zu 1/E², zu Z² und zu 1/sin⁴(θ/2). Doppelte Energie ergibt ein Viertel, die dreifache Kernladungszahl das Neunfache. Von 60° auf 180° ändert sich sin⁴(θ/2) von 0,0625 auf 1, die Rate sinkt also auf ein Sechzehntel.',
    fachwissen: FW_RU.aenderung,
  }),
  sort({
    key: 'ru-ordnung-abstand',
    q: 'Ein α-Teilchen fliegt frontal auf einen Kern zu. Ordne die Fälle nach dem kleinsten erreichten Abstand, den kleinsten zuerst.',
    labels: [
      'Aluminium (Z = 13), α-Energie 4,0 MeV',
      'Silber (Z = 47), α-Energie 7,7 MeV',
      'Gold (Z = 79), α-Energie 8,8 MeV',
      'Kupfer (Z = 29), α-Energie 3,0 MeV',
    ],
    explanation:
      'Mit d = 2·Z·1,440 MeV·fm/E ergibt sich für Aluminium 9,4 fm, für Silber 17,6 fm, für Gold 25,9 fm und für Kupfer 27,8 fm. Nicht nur die Kernladungszahl entscheidet: Das energiearme α-Teilchen vor dem Kupferkern bleibt weiter entfernt als das energiereiche vor Gold.',
    fachwissen: FW_RU.ordnung,
  }),
  multi({
    key: 'ru-winkelverteilung',
    q: 'Welche Aussagen zur Winkelverteilung der an einer dünnen Metallfolie gestreuten α-Teilchen sind richtig?',
    correct: [
      'Die meisten Teilchen werden nur um kleine Winkel abgelenkt.',
      'Mit wachsendem Winkel nimmt die Zählrate sehr stark ab, ist aber auch bei großen Winkeln nicht null.',
      'Großen Streuwinkeln entsprechen kleine Stoßparameter.',
    ],
    wrong: [
      'Die größte Zählrate wird bei 90° gemessen.',
      'Die Teilchen werden gleichmäßig in alle Richtungen gestreut.',
    ],
    explanation:
      'Die meisten α-Teilchen fliegen weit an den Kernen vorbei (großer Stoßparameter) und werden kaum abgelenkt. Nur wenige kommen dem Kern sehr nahe und werden stark abgelenkt. Die Rate fällt etwa mit 1/sin⁴(θ/2), erreicht bei 180° aber nicht null.',
    fachwissen: FW_RU.verteilung,
  }),
  pairs({
    key: 'ru-stossparameter-winkel',
    q: 'Ein α-Teilchen mit dem Annäherungsabstand d beim Frontalstoß wird an einem Kern gestreut. Ordne jedem Stoßparameter b den Streuwinkel zu.',
    pairs: [
      ['b = 0 (zentraler Stoß)', 'Rückstreuung um 180°'],
      ['b sehr groß (weit am Kern vorbei)', 'praktisch keine Ablenkung'],
      ['b = d/2', 'Streuwinkel 90°'],
      ['b = (d/2)·√3', 'Streuwinkel 60°'],
    ],
    extra: 'Streuwinkel 120°',
    explanation:
      'Aus tan(θ/2) = d/(2b) folgt für b → 0 ein Winkel von 180°, für b → ∞ ein Winkel von 0°. Bei b = d/2 ist tan(θ/2) = 1 und damit θ = 90°. Bei b = (d/2)·√3 ist tan(θ/2) = 1/√3 und damit θ = 60°. Der Winkel 120° gehörte zu b = (d/2)/√3.',
    fachwissen: FW_RU.stossparameter,
  }),
  multi({
    key: 'ru-geltung',
    q: 'Unter welchen Bedingungen beschreibt die Rutherford-Streuformel die gemessene Winkelverteilung gut?',
    correct: [
      'Zwischen Geschoss und Kern wirkt nur die Coulomb-Kraft.',
      'Geschoss und Kern kommen sich nie so nah, dass die Kernkraft eine Rolle spielt.',
      'Der Streukern ist deutlich schwerer als das Geschoss und bleibt praktisch in Ruhe.',
    ],
    wrong: [
      'Das Geschoss durchdringt den Kern und wird im Inneren abgelenkt.',
      'Die Hüllenelektronen lenken das Geschoss stärker ab als der Kern.',
    ],
    explanation:
      'Die Formel setzt reine Coulomb-Streuung an einem ruhenden Punktkern voraus. Bei höherer Energie oder leichteren Kernen kommen sich die Kerne so nahe, dass die Kernkraft wirkt, und die Messwerte weichen von der Formel ab. Gerade diese Abweichung nutzt man später, um Kernradien zu bestimmen.',
    fachwissen: FW_RU.geltung,
  }),
  mc({
    key: 'ru-duenne-folie',
    q: 'Für Streuversuche nach Rutherford verwendet man möglichst dünne Metallfolien. Warum ist das für die Auswertung mit der Rutherford-Formel wichtig?',
    correct: 'Die meisten Teilchen werden höchstens einmal gestreut; bei dicken Folien addierten sich viele Ablenkungen.',
    wrong: [
      'Dicke Folien würden die Kernladungszahl der Atome verändern und die Messwerte verfälschen.',
      'In dicken Folien erreichen die α-Teilchen die Elektronenhülle nicht mehr und werden dort nicht abgelenkt.',
      'Bei dicken Folien wird die Zählrate so groß, dass der Detektor sie nicht mehr zählen kann.',
    ],
    explanation:
      'Die Formel beschreibt die Einfachstreuung an einem einzelnen Kern. In einer dicken Folie passieren die Teilchen viele Kerne und werden mehrfach abgelenkt; die gemessene Winkelverteilung wäre dann eine Mischung vieler kleiner Ablenkungen und passte nicht mehr zu 1/sin⁴(θ/2). Kernladungszahl und Elektronenhülle ändern sich mit der Dicke nicht.',
    fachwissen: FW_RU.geltung,
  }),
  multi({
    key: 'ru-vakuum',
    q: 'Die Streukammer eines Rutherford-Versuchs ist evakuiert. Welche Gründe sprechen dafür?',
    correct: [
      'α-Teilchen verlieren in Luft schon nach wenigen Zentimetern ihre Energie.',
      'Stöße mit Luftmolekülen würden zusätzliche, unkontrollierte Ablenkungen verursachen.',
      'Die Teilchen sollen den Detektor mit bekannter Energie erreichen.',
    ],
    wrong: [
      'Im Vakuum haben α-Teilchen eine größere elektrische Ladung als in Luft.',
      'Luft würde die α-Teilchen in Heliumatome ohne Ladung verwandeln, die nicht mehr nachweisbar sind.',
    ],
    explanation:
      'Die Reichweite von α-Teilchen in Luft beträgt nur einige Zentimeter, weil sie ihre Energie an Luftmoleküle abgeben und diese ionisieren. Außerdem würden Stöße mit Luftteilchen die Winkelverteilung verfälschen. Die Ladung eines α-Teilchens ist unabhängig von der Umgebung; nur am Ende der Bahn fängt es Elektronen ein.',
    fachwissen: fw(
      'Geladene Teilchen geben beim Durchgang durch Materie Energie an die Atome ab. Die Strecke, nach der ein Teilchen zum Stillstand kommt, heißt Reichweite und hängt vom Stoff ab.',
    ),
  }),
)

// ─── 7) ph-j12lk-lb5-franck-hertz: Auswertung mit Quecksilber und Neon ─────────

const FW_FH = {
  maxima: fw(
    'Im Franck-Hertz-Versuch zeigt der Auffängerstrom Maxima, wenn die Elektronen kurz vor dem Gitter gerade die Anregungsenergie erreicht haben. Zur Auswertung bildet man die Abstände benachbarter Maxima.',
  ),
  gerade: fw(
    'Liegen die Messpunkte (n | U_n) auf einer Geraden, gibt ihre Steigung den Spannungsabstand der Maxima an und ihr Achsenabschnitt die Kontaktspannung. Eine Ausgleichsgerade verläuft möglichst nah an allen Punkten.',
  ),
  licht: fw(
    'Die Energie eines Photons ist E = h·c/λ mit h·c = 1240 eV·nm. Ein angeregtes Atom kann über Zwischenniveaus zurückfallen, jede Stufe sendet ein Photon aus, dessen Energie der Niveaudifferenz entspricht.',
  ),
  schichten: fw(
    'Im homogenen Feld der Stärke E gewinnt ein Elektron auf der Strecke s die Energie e·E·s; in eV ist das der Zahlenwert E·s in Volt. Nach einer Anregung beginnt die Energieaufnahme von vorn.',
  ),
  schichtenAchse: fw(
    'Im homogenen Feld nimmt ein Elektron gleichmäßig Energie auf, bis es zum ersten Mal anregen kann; danach beginnt der Vorgang von vorn. Die Leuchtschichten liegen dort, wo die Energie jeweils gerade erreicht wird.',
  ),
  voltmeter: fw(
    'Das n-te Maximum tritt bei U_n = n·ΔU + U_K auf, wobei ΔU der Spannungsabstand der Maxima (Zahlenwert der Anregungsenergie in eV) und U_K die Kontaktspannung ist. Am Voltmeter liest oder stellt man die Spannung an den Skalenstrichen ein.',
  ),
  kontakt: fw(
    'Die Kontaktspannung entsteht durch den Unterschied der Austrittsarbeiten von Kathode und Gitter und wirkt wie eine zusätzliche Spannung in Reihe zur angelegten Spannung. Sie verändert die Energie, die ein Elektron aus der Beschleunigungsspannung gewinnt.',
  ),
  differenz: fw(
    'Jedes Strommaximum liegt bei einer Spannung U_n = n·ΔU + U_K. Daraus kann man entweder die Lage eines einzelnen Maximums oder die Abstände benachbarter Maxima auswerten.',
  ),
  vergleich: fw(
    'Quecksilber und Neon haben verschiedene erste Anregungsenergien, die den Abstand der Maxima bestimmen. Ob das ausgesandte Licht sichtbar ist, hängt von der Photonenenergie ab; sichtbares Licht hat Photonenenergien von etwa 1,6 eV bis 3,3 eV.',
  ),
  minima: fw(
    'Der gemessene Auffängerstrom ist eine Summe über sehr viele Elektronen, nicht der Strom eines einzelnen idealisierten Elektrons. Reale Messkurven weichen deshalb von der idealen Kurve ab.',
  ),
  deutung: fw(
    'Die Form der Kurve entsteht, weil Elektronen nur bestimmte Energiebeträge an Atome abgeben können. Jedes Merkmal der Kurve lässt sich auf elastische oder unelastische Stöße und die Gegenspannung am Auffänger zurückführen.',
  ),
  auswertung: fw(
    'Eine Messreihe wird ausgewertet, indem man aus den Rohdaten schrittweise die gesuchte Größe gewinnt. Dabei verringert man den Einfluss zufälliger Ablesefehler.',
  ),
  nachweis: fw(
    'Das sichtbare Licht reicht von etwa 380 nm bis 780 nm, was Photonenenergien von etwa 1,6 eV bis 3,3 eV entspricht. Strahlung mit höherer Photonenenergie liegt im Ultravioletten und ist für das Auge unsichtbar.',
  ),
  schichtenWarum: fw(
    'In einer Gasentladungsröhre bewegen sich Elektronen durch ein Gas aus Atomen und stoßen mit ihnen. Im homogenen Feld ist die Kraft auf ein Elektron überall gleich groß.',
  ),
} as const

const franckHertz: Topic['generate'] = mixedVariants(
  val({
    key: 'fh-hg-maxima',
    q: 'Bei einem Franck-Hertz-Versuch mit Quecksilberdampf liegen die Strommaxima bei den Beschleunigungsspannungen 6,1 V, 10,9 V, 15,8 V und 20,6 V. Bestimme aus den Abständen der Maxima die Anregungsenergie der Quecksilberatome. Gib das Ergebnis in eV an.',
    value: 4.83,
    unit: 'eV',
    eps: 0.05,
    explanation:
      'Die Abstände betragen 4,8 V, 4,9 V und 4,8 V. Genauer erhält man aus dem ersten und letzten Maximum (20,6 V − 6,1 V)/3 ≈ 4,83 V, die Anregungsenergie ist also etwa 4,83 eV. Die Lage der Maxima selbst enthält zusätzlich die Kontaktspannung, ihre Abstände nicht.',
    fachwissen: FW_FH.maxima,
  }),
  draw({
    key: 'fh-hg-gerade',
    q: 'Bei einem Franck-Hertz-Versuch mit Quecksilber liegen die Strommaxima (gerundet) bei 6 V, 11 V, 16 V und 21 V. Trage die vier Maxima als Punkte in ein Diagramm ein (waagerechte Achse: Nummer n des Maximums, senkrechte Achse: Spannung in V) und lege eine Ausgleichsgerade durch die Punkte.',
    xRange: [0, 5],
    yRange: [0, 22],
    cell: 24,
    points: [
      [1, 6],
      [2, 11],
      [3, 16],
      [4, 21],
    ],
    line: [
      [1, 6],
      [4, 21],
    ],
    solution: 'Punkte (1 | 6), (2 | 11), (3 | 16), (4 | 21) und die Gerade durch sie',
    explanation:
      'Die Punkte liegen genau auf einer Geraden mit der Steigung 5 V pro Maximum. Sie entspricht der Anregungsenergie von rund 5 eV (gerundet). Der Achsenabschnitt bei n = 0 liegt bei 1 V und entspricht der Kontaktspannung.',
    fachwissen: FW_FH.gerade,
    instruction:
      'Setze mit dem Punktwerkzeug die vier Punkte und ziehe mit dem Geradenwerkzeug eine Gerade durch zwei von ihnen:',
  }),
  val({
    key: 'fh-ne-energie',
    q: 'In einem Franck-Hertz-Rohr mit Neon liegen die Strommaxima bei 22,6 V, 41,3 V und 59,9 V. Bestimme die Anregungsenergie der Neonatome. Gib das Ergebnis in eV an.',
    value: 18.65,
    unit: 'eV',
    eps: 0.2,
    explanation:
      'Zwischen dem ersten und dem dritten Maximum liegen zwei Abstände: (59,9 V − 22,6 V)/2 = 18,65 V. Die Anregungsenergie beträgt also rund 18,7 eV, etwa viermal so viel wie bei Quecksilber. Aus dem ersten Maximum 22,6 V − 18,65 V ergäbe sich eine Kontaktspannung von etwa 3,95 V.',
    fachwissen: FW_FH.maxima,
  }),
  val({
    key: 'fh-ne-licht',
    q: 'In einem Franck-Hertz-Versuch mit Neon wird für die angeregten Atome ein Niveau bei 18,7 eV gemessen. Die Atome fallen zunächst in ein tiefer liegendes Niveau bei 16,7 eV zurück (beide Werte stammen aus diesem Versuch) und senden dabei sichtbares Licht aus. Welche Wellenlänge hat es? Gib das Ergebnis in nm an (h·c = 1240 eV·nm).',
    value: 620,
    unit: 'nm',
    eps: 7,
    explanation:
      'Das Photon trägt die Energiedifferenz 18,7 eV − 16,7 eV = 2,0 eV. Damit ist λ = 1240 eV·nm / 2,0 eV = 620 nm, orangefarbenes Licht. Das passt zum orangeroten Leuchten, das man im Neonrohr sieht.',
    fachwissen: FW_FH.licht,
  }),
  val({
    key: 'fh-ne-erste-schicht',
    q: 'In einem langen Neonrohr bewegen sich Elektronen im homogenen elektrischen Feld der Stärke 10 V/cm. Neonatome werden erst angeregt, wenn ein Elektron 18,7 eV aufgenommen hat (Kontaktspannung und elastische Stöße werden vernachlässigt). In welchem Abstand von der Kathode liegt die erste leuchtende Schicht? Gib das Ergebnis in cm an.',
    value: 1.87,
    unit: 'cm',
    eps: 0.03,
    explanation:
      'Auf der Strecke s gewinnt ein Elektron die Energie 10 V/cm · s · e. Es erreicht 18,7 eV nach s = 18,7 V / (10 V/cm) = 1,87 cm. Dort regt es Neon an und leuchtet; danach beginnt der Energiegewinn von vorn.',
    fachwissen: FW_FH.schichten,
  }),
  nl({
    key: 'fh-ne-schichten-achse',
    q: 'In einem 7 cm langen Neonrohr herrscht ein homogenes Feld der Stärke 10 V/cm. Elektronen regen Neon an, sobald sie 18,7 eV aufgenommen haben, und beginnen danach erneut. Platziere die Orte der ersten drei leuchtenden Schichten (Marken S 1 bis S 3) auf der Achse (Abstand von der Kathode in cm, Toleranz ± 0,2 cm).',
    min: 0,
    max: 7,
    step: 1,
    snap: 0.01,
    tolerance: 0.2,
    labelEvery: 1,
    items: [
      { id: 's1', label: 'S 1', value: 1.87 },
      { id: 's2', label: 'S 2', value: 3.74 },
      { id: 's3', label: 'S 3', value: 5.61 },
    ],
    solution: '1. Schicht: 1,87 cm; 2. Schicht: 3,74 cm; 3. Schicht: 5,61 cm',
    explanation:
      'Die Strecke für 18,7 eV beträgt 1,87 cm. Nach dem ersten Stoß beginnt der Energiegewinn von vorn, deshalb folgen die Schichten im gleichen Abstand: bei 3,74 cm und bei 5,61 cm. Eine vierte Schicht bei 7,48 cm läge hinter dem Rohrende.',
    fachwissen: FW_FH.schichtenAchse,
    instruction: 'Ziehe jede Marke auf den Ort der Schicht:',
  }),
  meter({
    key: 'fh-ne-voltmeter',
    q: 'Im Franck-Hertz-Rohr mit Neon beträgt die Anregungsenergie 18,7 eV und die Kontaktspannung 3,9 V. Stelle den Zeiger des Voltmeters auf die Beschleunigungsspannung ein, bei der das dritte Strommaximum erwartet wird.',
    instrument: 'voltmeter',
    mode: 'set',
    min: 0,
    max: 80,
    majorStep: 10,
    minorStep: 1,
    unit: 'V',
    value: 60,
    range: 'Messbereich 0 … 80 V',
    tolerance: 0.6,
    solution: '60 V',
    explanation:
      'Das dritte Maximum liegt bei U₃ = 3·18,7 V + 3,9 V = 56,1 V + 3,9 V = 60,0 V. Der Zeiger gehört also genau auf den Strich 60 V. Ohne die Kontaktspannung würde man 56 V einstellen.',
    fachwissen: FW_FH.voltmeter,
  }),
  mc({
    key: 'fh-kontakt-wirkung',
    q: 'Das Gitter eines Franck-Hertz-Rohrs hat eine größere Austrittsarbeit als die Kathode, die Kontaktspannung ist also positiv. Wie wirkt sich das auf die gemessene Kurve aus?',
    correct: 'Die ganze Kurve verschiebt sich zu höheren Spannungen, der Abstand der Maxima bleibt gleich.',
    wrong: [
      'Der Abstand je zweier Maxima wird um die Kontaktspannung größer.',
      'Alle Maxima verschieben sich zu kleineren Spannungen, die Abstände bleiben.',
      'Die Kurve bleibt unverändert, nur die Höhe des Gesamtstroms ändert sich.',
    ],
    explanation:
      'Die Elektronen gewinnen nur die Energie e·(U − U_K). Damit sie die Anregungsenergie erreichen, muss die angelegte Spannung um U_K höher sein. Jedes Maximum rückt daher um denselben Betrag nach oben, die Abstände bleiben gleich.',
    fachwissen: FW_FH.kontakt,
  }),
  mc({
    key: 'fh-abstand-statt-lage',
    q: 'Warum bestimmt man die Anregungsenergie im Franck-Hertz-Versuch aus den Abständen der Maxima und nicht aus der Lage des ersten Maximums?',
    correct: 'Die unbekannte Kontaktspannung verschiebt alle Maxima um denselben Betrag und fällt in den Differenzen heraus.',
    wrong: [
      'Das erste Maximum ist wegen der Gegenspannung immer verschwommen und deshalb nicht auswertbar.',
      'Die Abstände sind größer als die Spannungen selbst und lassen sich mit dem Voltmeter genauer ablesen.',
      'Beim ersten Maximum regen die Elektronen noch nicht an, sondern ionisieren die Atome.',
    ],
    explanation:
      'Jedes Maximum liegt bei U_n = n·ΔU + U_K. Die Lage des ersten Maximums enthält also die unbekannte Kontaktspannung, die Differenz zweier Maxima nicht. Das erste Maximum ist wie die anderen eine Anregung, keine Ionisation.',
    fachwissen: FW_FH.differenz,
  }),
  multi({
    key: 'fh-hg-ne-vergleich',
    q: 'Welche Aussagen zum Vergleich der Franck-Hertz-Versuche mit Quecksilber und Neon sind richtig?',
    correct: [
      'Bei Neon liegen die Maxima etwa viermal so weit auseinander wie bei Quecksilber.',
      'Das Anregungslicht von Neon ist sichtbar, das von Quecksilber liegt im Ultravioletten.',
      'In beiden Fällen gibt der Abstand der Maxima in V die Anregungsenergie in eV an.',
    ],
    wrong: [
      'Bei Neon liegen die Maxima enger beieinander, weil Neonatome leichter sind als Quecksilberatome.',
      'Bei Quecksilber verlieren die Elektronen bei einer Anregung keine Energie, die Kurve fällt nur wegen der Gegenspannung.',
    ],
    explanation:
      'Neon braucht 18,7 eV, Quecksilber knapp 5 eV, daher der etwa vierfache Abstand; die Atommasse spielt für den Abstand keine Rolle. Die Photonen von Neon liegen im Sichtbaren, die von Quecksilber im Ultravioletten. Bei beiden Gasen verlieren die Elektronen bei einer Anregung genau die Anregungsenergie.',
    fachwissen: FW_FH.vergleich,
  }),
  multi({
    key: 'fh-minima-ursachen',
    q: 'Die Minima der Franck-Hertz-Kurve erreichen nicht den Strom null. Welche Ursachen kommen dafür in Betracht?',
    correct: [
      'Die Elektronen verlassen die Glühkathode mit unterschiedlichen Energien.',
      'Ein Teil der Elektronen stößt wegen der begrenzten freien Weglänge gar nicht mit Atomen.',
      'Elektronen, die erst kurz vor dem Gitter anregen, behalten genug Energie, um die Gegenspannung zu überwinden.',
    ],
    wrong: [
      'Die Atome nehmen auch beliebig kleine Energiebeträge auf, sodass der Verlust nie vollständig ist.',
      'Die Atome werden bei jedem Stoß dauerhaft ionisiert und liefern zusätzliche Elektronen.',
    ],
    explanation:
      'Der gemessene Strom ist die Summe über viele Elektronen mit verschiedenem Energiegewinn und verschiedenen Stoßorten, deshalb ist der Einbruch nicht vollständig. Die Annahme, Atome nähmen beliebige Energiebeträge auf, widerspricht dem Befund des Versuchs. Ionisation tritt erst bei höheren Energien auf.',
    fachwissen: FW_FH.minima,
  }),
  cause({
    key: 'fh-kurve-deutung',
    q: 'Die Kurve des Auffängerstroms im Franck-Hertz-Versuch zeigt typische Merkmale. Ordne jedem Merkmal die Deutung zu.',
    pairs: [
      ['Der Strom wächst zunächst mit der Spannung', 'Die Elektronen stoßen nur elastisch und erreichen den Auffänger'],
      [
        'Der Strom fällt nach einem Maximum plötzlich ab',
        'Die Elektronen geben ihre Energie durch Anregung ab und überwinden die Gegenspannung nicht mehr',
      ],
      ['Nach dem Einbruch steigt der Strom wieder an', 'Die Elektronen gewinnen nach dem Stoß erneut Energie'],
      ['Die Maxima folgen im gleichen Abstand', 'Jedes weitere Maximum gehört zu einer weiteren Anregung'],
    ],
    extra: 'Die Atome werden bei jedem Maximum dauerhaft ionisiert',
    leftTitle: 'Merkmal',
    rightTitle: 'Deutung',
    explanation:
      'Unterhalb der Anregungsenergie sind die Stöße elastisch, die Elektronen verlieren kaum Energie. Wird die Anregungsenergie erreicht, geben sie sie bei einem Stoß ab und können gegen die Gegenspannung nicht mehr zum Auffänger. Danach nehmen sie wieder Energie auf, und nach jeweils einer weiteren Anregungsenergie wiederholt sich der Vorgang.',
    fachwissen: FW_FH.deutung,
  }),
  sort({
    key: 'fh-auswertung-schritte',
    q: 'Ordne die Schritte, mit denen man aus einem Franck-Hertz-Versuch die Anregungsenergie ermittelt.',
    labels: [
      'Auffängerstrom in Abhängigkeit von der Beschleunigungsspannung messen und auftragen',
      'Die Spannungen der Strommaxima aus dem Diagramm ablesen',
      'Die Differenzen benachbarter Maxima bilden',
      'Den Mittelwert der Differenzen berechnen',
      'Den Mittelwert in Volt als Anregungsenergie in eV deuten',
    ],
    explanation:
      'Zuerst entsteht die Kurve, aus der man die Lage der Maxima abliest. Die Differenzen benachbarter Maxima enthalten keine Kontaktspannung. Ihr Mittelwert verringert den Einfluss einzelner Ablesefehler und ist die gesuchte Anregungsenergie in eV.',
    fachwissen: FW_FH.auswertung,
  }),
  mc({
    key: 'fh-hg-nachweis',
    q: 'Beim Franck-Hertz-Versuch mit Quecksilber (Anregungsenergie knapp 5 eV) sieht man im Rohr kein Leuchten. Wie lässt sich die Emission der angeregten Atome dennoch nachweisen?',
    correct: 'Mit einem UV-empfindlichen Detektor oder einem fluoreszierenden Schirm, da die Strahlung ultraviolett ist.',
    wrong: [
      'Mit dem bloßen Auge, als sehr schwaches rotes Leuchten im Rohr.',
      'Gar nicht, weil die Atome ihre Energie ausschließlich als Wärme abgeben.',
      'Nur über den Auffängerstrom, weil die Atome überhaupt kein Licht aussenden.',
    ],
    explanation:
      'Eine Photonenenergie von knapp 5 eV liegt im Ultravioletten, weit jenseits des sichtbaren Bereichs. Ein fluoreszierender Schirm wandelt die UV-Strahlung in sichtbares Licht um, ein UV-Detektor registriert sie direkt. Dass tatsächlich Licht entsteht, bestätigt die Deutung der Strommaxima als Anregung.',
    fachwissen: FW_FH.nachweis,
  }),
  mc({
    key: 'fh-ne-leuchtschichten',
    q: 'Im Franck-Hertz-Rohr mit Neon leuchten bei geeigneter Spannung einzelne Schichten und nicht das ganze Rohr gleichmäßig. Wie ist das zu erklären?',
    correct:
      'Erst nach einer bestimmten Laufstrecke haben die Elektronen 18,7 eV aufgenommen und regen dann an.',
    wrong: [
      'Die Neonatome leuchten nur an den Stellen, an denen das Rohrglas dünner ist als sonst.',
      'Die Elektronen werden an bestimmten Stellen durch ein Gitter abgebremst und strahlen dort.',
      'Das Neon sammelt sich an einigen Stellen an, in den dunklen Bereichen fehlt das Gas.',
    ],
    explanation:
      'Im homogenen Feld gewinnen die Elektronen gleichmäßig Energie. Erst bei 18,7 eV sind unelastische Stöße möglich, danach beginnt der Energiegewinn von vorn. Die Anregung konzentriert sich daher auf Schichten im Abstand der Strecke, auf der die Elektronen 18,7 eV gewinnen.',
    fachwissen: FW_FH.schichtenWarum,
  }),
)

/**
 * Szenario-Gruppen: Aufgaben desselben Datensatzes teilen eine Content-Identität (contentIds), damit
 * höchstens eine davon in einer Runde vorkommt (Regel 0c, uniqueRound.taskContentIds). Die dedupeKeys
 * bleiben verschieden. Jedes Thema behält danach mindestens 12 unabhängige Identitäten.
 */
const SCENARIO_GROUPS: Record<string, string> = {
  // bohr: Rydberg-Zustand n = 40
  [K + 'bo-rydberg-radius']: 'j12lk-lb5-szenario-bo-rydberg-n40',
  [K + 'bo-rydberg-energie']: 'j12lk-lb5-szenario-bo-rydberg-n40',
  // bohr: Herleitung des Radius aus Kraftgleichung und Quantisierung
  [K + 'bo-kraftgleichung']: 'j12lk-lb5-szenario-bo-herleitung',
  [K + 'bo-radius-formel']: 'j12lk-lb5-szenario-bo-herleitung',
  // niveaus: Modellatom mit den Niveaus −9 … −1 eV
  [K + 'ni-modell-absorption']: 'j12lk-lb5-szenario-ni-modellatom',
  [K + 'ni-modell-emission']: 'j12lk-lb5-szenario-ni-modellatom',
  [K + 'ni-modell-photonen']: 'j12lk-lb5-szenario-ni-modellatom',
  // niveaus: Potentialtopf der Breite 0,50 nm
  [K + 'ni-topf-e1']: 'j12lk-lb5-szenario-ni-topf-050',
  [K + 'ni-topf-uebergang']: 'j12lk-lb5-szenario-ni-topf-050',
  // niveaus: Termschema des Lithiumatoms
  [K + 'ni-lithium-wasserstoff']: 'j12lk-lb5-szenario-ni-lithium',
  [K + 'ni-li-term']: 'j12lk-lb5-szenario-ni-lithium',
  [K + 'ni-li-linie']: 'j12lk-lb5-szenario-ni-lithium',
  // spektrum: Quecksilberlampe am Gitter mit 600 Strichen pro mm
  [K + 'sp-gitter-hg']: 'j12lk-lb5-szenario-sp-hg-gitter',
  [K + 'sp-hg-achse']: 'j12lk-lb5-szenario-sp-hg-gitter',
  // linienspektrum: Benennung der Wasserstofflinien (Serie, griechischer Buchstabe)
  [K + 'li-zeichnen-namen']: 'j12lk-lb5-szenario-li-linienbenennung',
  [K + 'li-benennung']: 'j12lk-lb5-szenario-li-linienbenennung',
  // anregung: Rubinlaser 694,3 nm
  [K + 'an-inversion-exponent']: 'j12lk-lb5-szenario-an-rubin',
  [K + 'an-rubin-photonen']: 'j12lk-lb5-szenario-an-rubin',
  // anregung: Boltzmann-Besetzung
  [K + 'an-thermisch-kalium']: 'j12lk-lb5-szenario-an-boltzmann',
  [K + 'an-thermisch-qualitativ']: 'j12lk-lb5-szenario-an-boltzmann',
  // rutherford: Annäherungsabstand bei Silber
  [K + 'ru-ordnung-abstand']: 'j12lk-lb5-szenario-ru-abstand-silber',
  [K + 'ru-schranke-silber']: 'j12lk-lb5-szenario-ru-abstand-silber',
  // franck-hertz: Quecksilber-Maxima
  [K + 'fh-hg-maxima']: 'j12lk-lb5-szenario-fh-hg-maxima',
  [K + 'fh-hg-gerade']: 'j12lk-lb5-szenario-fh-hg-maxima',
  // franck-hertz: Leuchtschichten im Neonrohr
  [K + 'fh-ne-erste-schicht']: 'j12lk-lb5-szenario-fh-ne-schichten',
  [K + 'fh-ne-schichten-achse']: 'j12lk-lb5-szenario-fh-ne-schichten',
}

const withScenarioGroups =
  (gen: Topic['generate']): Topic['generate'] =>
  (rng) => {
    const task = gen(rng)
    const group = task.dedupeKey ? SCENARIO_GROUPS[task.dedupeKey] : undefined
    return group ? { ...task, contentIds: [...(task.contentIds ?? []), group] } : task
  }

export const PHYSIK_J12LK_LB5_NEU_GENERATORS: Record<string, Topic['generate']> = {
  'ph-j12lk-lb5-bohr': withScenarioGroups(bohr),
  'ph-j12lk-lb5-spektrum': withScenarioGroups(spektrum),
  'ph-j12lk-lb5-niveaus': withScenarioGroups(niveaus),
  'ph-j12lk-lb5-anregung': withScenarioGroups(anregung),
  'ph-j12lk-lb5-rutherford': withScenarioGroups(rutherford),
  'ph-j12lk-lb5-franck-hertz': withScenarioGroups(franckHertz),
  'ph-j12lk-lb5-linienspektrum': withScenarioGroups(linienspektrum),
}
