/**
 * Physik Gymnasium Sachsen, JGS 12 Grundkurs, Lernbereich 3: Quantenobjekte.
 * Neu-Aufgabenbanken für bisher leere Themen (händisch formuliert; neu: true / released: false,
 * nur für Prüfer und Entwickler sichtbar).
 *
 * Diese Datei liefert Generatoren für alle IDs in PHYSIK_J12GK_LB3_NEU_TOPIC_IDS:
 *
 *   - ph-j12gk-lb3-photo       Photoeffekt: Einsteingleichung, Austrittsarbeit, Grenzfrequenz, Gegenfeldmethode, f-E-Gerade
 *   - ph-j12gk-lb3-photon      Photon: E = h·f, Impuls p = h/λ, Photonenzahl und -strom, Umrechnung eV/nm
 *   - ph-j12gk-lb3-dualismus   Doppelspalt mit einzelnen Quantenobjekten, stochastisches Verhalten, Komplementarität,
 *                              Welcher-Weg-Information
 *   - ph-j12gk-lb3-unschaerfe  Unschärferelation (Einblick, Δx·Δp ≥ h/(4π)), qualitativ und Größenordnungen
 *   - ph-j12gk-lb3-grenze      Klassische Grenzen: wann Quanteneffekte vernachlässigbar sind, Korrespondenz
 *   - ph-j12gk-lb3-debroglie   λ = h/p, Elektronen- und Neutronenbeugung, Beschleunigungsspannung → λ (nichtrelativistisch)
 *   - ph-j12gk-lb3-compton     Compton-Effekt (Einblick): Stoßmodell, Δλ = λ_C·(1 − cos θ), Winkelabhängigkeit
 *
 * Handgeschriebenes Geschwister (physik12gk.ts): ph-j12gk-lb3-quanten (Quantenphysik, Standardaufgaben:
 * drei Begriffsfragen zum Photoeffekt, E = h·f mit ganzen Zahlen in „passenden Einheiten“, eine
 * Mehrfachauswahl). Diese Szenarien kommen hier nicht vor.
 *
 * Aufteilung gegen Doppelungen innerhalb der Datei:
 * - photo rechnet nur mit dem Photoeffekt (Austrittsarbeit, Grenzwerte, Gegenspannung, f-E-Gerade);
 *   photon bleibt bei der Eigenschaft des einzelnen Photons (Energie, Impuls, Zahl pro Zeit, Strahlungsdruck).
 * - dualismus bleibt qualitativ (Einzelereignisse, Verteilung, Welcher-Weg); die Wellenlängenrechnung
 *   gehört zu debroglie, die Größenordnungs-Vergleiche (Alltag) zu grenze.
 * - unschaerfe: Unschärfe als Naturgesetz, Rechnung nur mit Δx·Δp; grenze: Anwendung auf Alltagsobjekte
 *   und Vergleich von Wirkung, Wellenlänge und Abmessungen; compton: nur Photon-Elektron-Stoß.
 *
 * Abgrenzung (nur gelesen, nichts geändert):
 * - 12 LB1 interferenz (Doppelspalt und Gitter quantitativ, d·sin α = k·λ, Gitterrechnung) und beugung:
 *   hier kein Maximum-Abstand-Rechnen am Doppelspalt; dualismus fragt nur nach Einzelereignissen, Verteilung
 *   und Welcher-Weg-Information. Die Bragg-Rechnung in debroglie ist die Kristallbeugung der Elektronen.
 * - 12 LB4 (Linienspektren, Energieniveaus, Franck-Hertz): hier keine Niveauübergänge und kein Termschema.
 * - 11 LB4 ev (Elektronenvolt, e·U = ½·m·v², Beschleunigung auf v): hier wird die Beschleunigungsspannung
 *   nur genutzt, um λ zu bestimmen; keine reinen eV-Umrechnungen oder Geschwindigkeitsrechnungen.
 * - Der Leistungskurs behandelt dieselben Titel tiefer (Schrödinger-Gleichung, relativistische Compton-
 *   Herleitung, Welle-Teilchen mit Wahrscheinlichkeitsamplituden); das wird nicht vorweggenommen.
 *
 * Konventionen:
 * - Konstanten stehen in jeder Aufgabe, die sie braucht: h = 6,63·10⁻³⁴ J·s, c = 3,00·10⁸ m/s,
 *   e = 1,602·10⁻¹⁹ C (1 eV = 1,602·10⁻¹⁹ J), m_e = 9,11·10⁻³¹ kg, u = 1,661·10⁻²⁷ kg, m_n = 1,675·10⁻²⁷ kg,
 *   m_p = 1,673·10⁻²⁷ kg. Mit diesen Werten ist h·c/e = 1241,6 eV·nm.
 * - Ergebnisse werden mit passender Einheit (eV, nm, pm, 10⁻²⁷ kg·m/s, „in 10¹⁵ pro s“ usw.) erfragt,
 *   nie als Zehnerpotenz eingetippt. Toleranz etwa 1,5 % des Sollwerts (gerundete Konstanten).
 * - Unschärferelation in angegebener Form: Δx·Δp ≥ h/(4π). Compton-Formel: Δλ = (h/(m_e·c))·(1 − cos θ).
 *   Beides steht im Fachwissen bzw. wird in der Aufgabe gegeben, wo es zur Rechnung nötig ist.
 * - Diagramm-Widgets: Das Gitter beschriftet die Achsen nur mit x und y; die Frage nennt Größe und Einheit
 *   der Achsen. Zeichen- und Klickaufgaben stehen auf ganzzahligen Gitterpunkten.
 * - Deutungsfragen (Dualismus, Komplementarität, Welcher-Weg, Unschärfe) nur mit im Schulkonsens
 *   eindeutigen Antworten; keine Fragen zur „eigentlichen Natur“ der Quantenobjekte.
 * - Niveau-Grenzfälle (im Bericht genannt): Bragg-Bedingung 2·d·sin θ = n·λ als gegebene Formel;
 *   Nullpunktenergie-Abschätzung E ≈ (Δp)²/(2·m) nur als Einblick; Compton-Formel gegeben.
 *
 * Regeln (docs/PHYSIK-GYM-AUSBAU-PLAN.md, physik-agent-regeln, physik-content-auftrag-p5):
 * - Alles bleibt neu: true / released: false (kein Thema der Oberstufe ist freigegeben); freigegebene
 *   Generatoren werden nicht angefasst. HAND_WRITTEN gewinnt bei Überschneidung.
 * - Grundkurs-Niveau (Formelsammlung Sek II); Leistungskurs-Tiefe (Integrale, Differentialgleichungen)
 *   nicht vorwegnehmen.
 * - Mindestens 12 unabhängige Identitäten je Thema (SCENARIO_GROUPS), eigener dedupeKey je Aufgabe
 *   (Präfix ph:j12gkn:), Einfachauswahl höchstens 35 %, Rechnen (inkl. Rechen-Widgets) höchstens 50 %.
 * - Das vor dem Prüfen sichtbare Fachwissen nennt nie die konkrete Antwort (Wert, Option, Reihenfolge,
 *   Faktor); nur Formeln, Definitionen und allgemeine Zusammenhänge.
 * Prüfen: npx vitest run physikNeuQuality -t "J12GK LB3"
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
import type { Task, Topic } from './types'

export const PHYSIK_J12GK_LB3_NEU_TOPIC_IDS: readonly string[] = [
  'ph-j12gk-lb3-photo',
  'ph-j12gk-lb3-photon',
  'ph-j12gk-lb3-dualismus',
  'ph-j12gk-lb3-unschaerfe',
  'ph-j12gk-lb3-grenze',
  'ph-j12gk-lb3-debroglie',
  'ph-j12gk-lb3-compton',
]

// ─── lokale Helfer (nur in dieser Datei) ──────────────────────────────────────

/** dedupeKey-Präfix dieser Datei (Oberstufe, Grundkurs 12, Neu-Bank). */
const K = 'ph:j12gkn:'

const shuffled = <T>(rng: Rng, items: readonly T[]): T[] => {
  const out = [...items]
  for (let i = out.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1))
    ;[out[i], out[j]] = [out[j]!, out[i]!]
  }
  return out
}

/** Dezimalkomma für Lösungstexte. */
const de = (n: number): string => String(n).replace('.', ',')

interface McSpec {
  key: string
  q: string
  right: string
  wrong: string[]
  why: string
  fw: string
  hint?: string
}

/** Einfachauswahl; Antwortreihenfolge wird je Seed gemischt. */
const mc =
  (s: McSpec) =>
  (rng: Rng): Task =>
    choicePickTask({
      question: s.q,
      choices: shuffled(rng, [s.right, ...s.wrong]),
      correct: s.right,
      solution: s.right,
      explanation: s.why,
      fachwissen: { text: s.fw },
      dedupeKey: K + s.key,
      instruction: s.hint ?? 'Wähle die zutreffende Aussage:',
    })

interface MsSpec {
  key: string
  q: string
  right: string[]
  wrong: string[]
  why: string
  fw: string
}

const ms =
  (s: MsSpec) =>
  (): Task =>
    multiSelectTask({
      question: s.q,
      choices: [...s.right, ...s.wrong],
      correct: s.right,
      solution: s.right.join('; '),
      explanation: s.why,
      fachwissen: { text: s.fw },
      dedupeKey: K + s.key,
      instruction: 'Tippe alle zutreffenden Aussagen an:',
    })

interface PairSpec {
  key: string
  q: string
  pairs: Array<[string, string]>
  why: string
  fw: string
}

const pm =
  (s: PairSpec) =>
  (rng: Rng): Task => {
    const left = s.pairs.map(([l], i) => ({ id: `l${i}`, label: l }))
    const rightAll = s.pairs.map(([, r], i) => ({ id: `r${i}`, label: r }))
    const correctLinks: Record<string, string> = {}
    s.pairs.forEach((_, i) => {
      correctLinks[`l${i}`] = `r${i}`
    })
    return pairMatchTask({
      question: s.q,
      left,
      right: shuffled(rng, rightAll),
      correctLinks,
      solution: s.pairs.map(([l, r]) => `${l} → ${r}`).join('; '),
      explanation: s.why,
      fachwissen: { text: s.fw },
      dedupeKey: K + s.key,
      instruction: 'Tippe links einen Begriff, dann rechts die passende Zuordnung.',
    })
  }

interface CeSpec {
  key: string
  q: string
  /** [Ursache, Wirkung] */
  pairs: Array<[string, string]>
  why: string
  fw: string
  leftTitle?: string
  rightTitle?: string
}

/** Ursache-Wirkung-Zuordnung; die Wirkungen werden je Seed gemischt. */
const ce =
  (s: CeSpec) =>
  (rng: Rng): Task => {
    const left = s.pairs.map(([l], i) => ({ id: `l${i}`, label: l }))
    const rightAll = s.pairs.map(([, r], i) => ({ id: `r${i}`, label: r }))
    const correctLinks: Record<string, string> = {}
    s.pairs.forEach((_, i) => {
      correctLinks[`l${i}`] = `r${i}`
    })
    return causeEffectTask({
      question: s.q,
      left,
      right: shuffled(rng, rightAll),
      correctLinks,
      solution: s.pairs.map(([l, r]) => `${l} → ${r}`).join('; '),
      explanation: s.why,
      fachwissen: { text: s.fw },
      dedupeKey: K + s.key,
      ...(s.leftTitle ? { leftTitle: s.leftTitle } : {}),
      ...(s.rightTitle ? { rightTitle: s.rightTitle } : {}),
    })
  }

interface ValSpec {
  key: string
  q: string
  value: number
  unit: string
  why: string
  fw: string
  /** Absolute Toleranz; Standard 1,5 % des Sollwerts (gerundete Konstanten). */
  eps?: number
}

const val =
  (s: ValSpec) =>
  (): Task =>
    valueTask({
      question: s.q,
      answerKind: 'decimal',
      ...(s.unit ? { unit: s.unit } : {}),
      value: s.value,
      solution: s.unit ? `${de(s.value)} ${s.unit}` : de(s.value),
      explanation: s.why,
      fachwissen: { text: s.fw },
      dedupeKey: K + s.key,
      eps: s.eps ?? Math.abs(s.value) * 0.015,
    })

interface SortSpec {
  key: string
  q: string
  /** Bereits in der richtigen Reihenfolge; die Anzeige wird gemischt. */
  inOrder: string[]
  why: string
  fw: string
}

const srt =
  (s: SortSpec) =>
  (): Task =>
    dragDropSortTask({
      question: s.q,
      items: s.inOrder.map((label, i) => ({ label, value: i })),
      correctOrder: s.inOrder.map((_, i) => i),
      solution: s.inOrder.join(' → '),
      explanation: s.why,
      fachwissen: { text: s.fw },
      dedupeKey: K + s.key,
    })

/** Widget-Aufgaben nehmen teils kein Fachwissen im Input: hier anhängen. */
const withFw = (t: Task, text: string): Task => ({ ...t, fachwissen: { text } })

interface NlSpec {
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
  why: string
  fw: string
  instruction: string
}

/** Zahlengerade mit mehreren Marken (numberLineMultiTask). */
const nl =
  (s: NlSpec) =>
  (): Task =>
    withFw(
      numberLineMultiTask({
        question: s.q,
        min: s.min,
        max: s.max,
        step: s.step,
        labelEvery: s.labelEvery,
        ...(s.snap !== undefined ? { snap: s.snap } : {}),
        ...(s.tolerance !== undefined ? { tolerance: s.tolerance } : {}),
        items: s.items,
        solution: s.solution,
        explanation: s.why,
        instruction: s.instruction,
        dedupeKey: K + s.key,
      }),
      s.fw,
    )

interface BarSpec {
  key: string
  q: string
  categories: string[]
  data: number[]
  yMax: number
  step: number
  yLabel: string
  solution: string
  why: string
  fw: string
}

/** Säulendiagramm bauen (barChartTask). */
const bar =
  (s: BarSpec) =>
  (): Task =>
    withFw(
      barChartTask({
        question: s.q,
        categories: s.categories,
        data: s.data,
        yMax: s.yMax,
        step: s.step,
        yLabel: s.yLabel,
        solution: s.solution,
        explanation: s.why,
        dedupeKey: K + s.key,
      }),
      s.fw,
    )

interface DrawSpec {
  key: string
  q: string
  scene: CoordinateScene
  tools: Array<'select' | 'point' | 'segment' | 'ray' | 'line' | 'delete'>
  solution: string
  why: string
  fw: string
  instruction: string
}

/** Strecke bzw. Gerade zeichnen (coordinateDrawTask). */
const draw =
  (s: DrawSpec) =>
  (): Task => ({
    ...coordinateDrawTask({
      question: s.q,
      solutionScene: s.scene,
      solution: s.solution,
      explanation: s.why,
      allowedTools: s.tools,
      instruction: s.instruction,
    }),
    dedupeKey: K + s.key,
    fachwissen: { text: s.fw },
  })


interface ClickSpec {
  key: string
  q: string
  x: number
  y: number
  xMax: number
  yMax: number
  xMin?: number
  yMin?: number
  markers?: Array<{ x: number; y: number; label?: string }>
  solution: string
  why: string
  fw: string
  instruction: string
}

/** Punkt im Gitter anklicken (coordinateClickTask). */
const click =
  (s: ClickSpec) =>
  (): Task => ({
    ...coordinateClickTask({
      question: s.q,
      x: s.x,
      y: s.y,
      xRange: [s.xMin ?? 0, s.xMax],
      yRange: [s.yMin ?? 0, s.yMax],
      ...(s.markers ? { markers: s.markers } : {}),
      solution: s.solution,
      explanation: s.why,
      instruction: s.instruction,
    }),
    dedupeKey: K + s.key,
    fachwissen: { text: s.fw },
  })

interface MeterSpec {
  key: string
  mode: 'read' | 'set'
  q: string
  max: number
  majorStep: number
  minorStep: number
  value: number
  why: string
  fw: string
  tolerance?: number
  instruction?: string
}

/** Voltmeter (Gegenspannung): ablesen oder einstellen (meterReadTask). */
const volt =
  (s: MeterSpec) =>
  (): Task =>
    withFw(
      meterReadTask({
        question: s.q,
        instrument: 'voltmeter',
        mode: s.mode,
        min: 0,
        max: s.max,
        majorStep: s.majorStep,
        minorStep: s.minorStep,
        unit: 'V',
        value: s.value,
        ...(s.tolerance !== undefined ? { tolerance: s.tolerance } : {}),
        range: `Messbereich 0 … ${de(s.max)} V`,
        solution: `${de(s.value)} V`,
        explanation: s.why,
        ...(s.instruction ? { instruction: s.instruction } : {}),
        dedupeKey: K + s.key,
      }),
      s.fw,
    )

// ─── ph-j12gk-lb3-photo: Photoeffekt ──────────────────────────────────────────

const photo: Topic['generate'] = mixedVariants(
  val({
    key: 'photo-grenzwellenlaenge-zink',
    q: 'Für Zink beträgt die Austrittsarbeit 4,3 eV. Bei welcher Wellenlänge können Photonen gerade noch Elektronen aus einer sauberen Zinkplatte auslösen (äußerer Photoeffekt)? Gib die Grenzwellenlänge in nm an (h = 6,63·10⁻³⁴ J·s, c = 3,00·10⁸ m/s, e = 1,602·10⁻¹⁹ C).',
    value: 289,
    unit: 'nm',
    eps: 4,
    why: 'An der Grenze reicht die Photonenenergie gerade für die Austrittsarbeit: h·f_g = W_A, mit f = c/λ also λ_g = h·c/W_A. Mit W_A = 4,3 · 1,602·10⁻¹⁹ J = 6,89·10⁻¹⁹ J folgt λ_g = 1,989·10⁻²⁵ J·m / 6,89·10⁻¹⁹ J = 2,89·10⁻⁷ m = 289 nm. Das liegt im ultravioletten Bereich: Sichtbares Licht löst bei Zink keine Elektronen aus.',
    fw: 'Beim äußeren Photoeffekt nimmt ein Elektron die Energie eines einzelnen Photons auf. Es kann das Metall nur verlassen, wenn diese Energie mindestens so groß ist wie die Austrittsarbeit W_A. An der Grenze gilt h·f_g = W_A, und mit c = λ·f folgt der Zusammenhang zwischen Austrittsarbeit und Grenzwellenlänge λ_g = h·c/W_A. Dabei ist 1 eV = 1,602·10⁻¹⁹ J.',
  }),
  val({
    key: 'photo-ekin-kalium',
    q: 'Eine Kalium-Photozelle (Austrittsarbeit 2,3 eV) wird mit violettem Licht der Wellenlänge 400 nm bestrahlt. Welche maximale kinetische Energie haben die ausgelösten Elektronen? Gib das Ergebnis in eV an (h = 6,63·10⁻³⁴ J·s, c = 3,00·10⁸ m/s, e = 1,602·10⁻¹⁹ C).',
    value: 0.8,
    unit: 'eV',
    eps: 0.03,
    why: 'Die Photonenenergie beträgt E = h·c/λ = 1,989·10⁻²⁵ J·m / 4,00·10⁻⁷ m = 4,97·10⁻¹⁹ J = 3,10 eV. Davon braucht das Elektron mindestens W_A = 2,3 eV zum Austritt, der Rest bleibt als kinetische Energie: E_kin,max = 3,10 eV − 2,3 eV ≈ 0,80 eV.',
    fw: 'Die Einstein-Gleichung des Photoeffekts lautet h·f = W_A + E_kin,max. Die Photonenenergie wird dabei auf Austrittsarbeit und kinetische Energie des Elektrons aufgeteilt. Elektronen aus tieferen Schichten verlieren auf dem Weg zur Oberfläche zusätzlich Energie, deshalb gibt die Gleichung die maximale kinetische Energie an.',
  }),
  volt({
    key: 'photo-volt-set-natrium',
    mode: 'set',
    q: 'Eine Natrium-Photozelle (Austrittsarbeit 2,3 eV) wird mit ultraviolettem Licht der Wellenlänge 360 nm bestrahlt. Stelle am Voltmeter die Gegenspannung ein, bei der der Photostrom gerade verschwindet (h = 6,63·10⁻³⁴ J·s, c = 3,00·10⁸ m/s, e = 1,602·10⁻¹⁹ C).',
    max: 2,
    majorStep: 0.5,
    minorStep: 0.05,
    value: 1.15,
    why: 'Ein Photon von 360 nm hat die Energie h·c/λ = 3,45 eV. Nach Abzug der Austrittsarbeit 2,3 eV bleiben E_kin,max = 1,15 eV. Die Gegenspannung wird so lange erhöht, bis e·U_g = E_kin,max gilt, also U_g = 1,15 V.',
    fw: 'Bei der Gegenfeldmethode liegt zwischen Kathode und Anode eine Spannung, die die Elektronen abbremst. Der Photostrom verschwindet, sobald e·U_g gleich der maximalen kinetischen Energie der Elektronen ist. Die Gegenspannung ist deshalb ein direktes Maß für diese Energie.',
  }),
  val({
    key: 'photo-wa-aus-ug',
    q: 'Eine Photozelle wird mit Licht der Wellenlänge 300 nm bestrahlt. Der Photostrom verschwindet bei der Gegenspannung 1,20 V. Wie groß ist die Austrittsarbeit des Kathodenmaterials? Gib sie in eV an (h = 6,63·10⁻³⁴ J·s, c = 3,00·10⁸ m/s, e = 1,602·10⁻¹⁹ C).',
    value: 2.94,
    unit: 'eV',
    eps: 0.045,
    why: 'Die Photonenenergie ist h·c/λ = 1,989·10⁻²⁵ J·m / 3,00·10⁻⁷ m = 6,63·10⁻¹⁹ J = 4,14 eV. Die Gegenspannung 1,20 V entspricht der maximalen kinetischen Energie 1,20 eV. Aus h·f = W_A + E_kin,max folgt W_A = 4,14 eV − 1,20 eV ≈ 2,94 eV.',
    fw: 'Die Einstein-Gleichung h·f = W_A + E_kin,max lässt sich nach der Austrittsarbeit umstellen, wenn Photonenenergie und kinetische Energie bekannt sind. Die kinetische Energie der schnellsten Elektronen liefert die Gegenspannung über E_kin,max = e·U_g.',
  }),
  draw({
    key: 'photo-draw-intensitaet',
    q: 'Eine Photozelle wird mit Licht bestrahlt, dessen Frequenz über der Grenzfrequenz liegt. Bei der Intensität 1 (willkürliche Einheit) haben die schnellsten Elektronen die kinetische Energie 1 eV. Nun wird die Intensität von 1 bis 5 verändert, die Frequenz bleibt gleich. Zeichne die Gerade, die E_kin,max in Abhängigkeit von der Intensität zeigt. Waagerechte Achse x: Intensität in willkürlichen Einheiten, senkrechte Achse y: E_kin,max in eV.',
    scene: {
      xRange: [0, 5],
      yRange: [0, 3],
      cellSize: 32,
      snap: 'integer',
      objects: [{ id: 'sol-1', kind: 'line', x1: 0, y1: 1, x2: 5, y2: 1 }],
    },
    tools: ['select', 'line', 'delete'],
    solution: 'waagerechte Gerade bei y = 1',
    why: 'Nach der Einstein-Gleichung ist E_kin,max = h·f − W_A. Diese Größe enthält die Intensität nicht, bei gleicher Frequenz bleibt die maximale kinetische Energie also bei 1 eV: eine waagerechte Gerade. Mehr Intensität bedeutet mehr Photonen pro Sekunde und damit mehr ausgelöste Elektronen, nicht schnellere.',
    fw: 'Die Einstein-Gleichung h·f = W_A + E_kin,max verknüpft die Energie eines einzelnen Photons mit der Austrittsarbeit und der kinetischen Energie des Elektrons. Dabei ist h das plancksche Wirkungsquantum und f die Frequenz des Lichts.',
    instruction: 'Wähle das Werkzeug „Gerade“ und setze zwei Punkte der Geraden:',
  }),
  click({
    key: 'photo-click-grenzfrequenz',
    q: 'Bei einer Photozelle wurde für drei Frequenzen die Gegenspannung gemessen. Die drei Messpunkte liegen auf einer Geraden. Markiere den Punkt, in dem diese Gerade die Frequenzachse schneidet. Waagerechte Achse x: Frequenz in 10¹⁴ Hz, senkrechte Achse y: Gegenspannung in Vielfachen von 0,1 V (y = 12 bedeutet 1,2 V).',
    x: 5,
    y: 0,
    xMax: 12,
    yMax: 20,
    markers: [
      { x: 6, y: 4 },
      { x: 8, y: 12 },
      { x: 10, y: 20 },
    ],
    solution: '(5 | 0), also f_g = 5·10¹⁴ Hz',
    why: 'Von (6 | 4) nach (8 | 12) steigt y um 8, also U_g um 0,8 V auf 2·10¹⁴ Hz. Setzt man die Gerade nach links fort, so sinkt y bei jeder Verschiebung um 1 nach links um 4. Bei x = 5 ist y = 0: Die Grenzfrequenz beträgt 5·10¹⁴ Hz. Darunter wird keine Gegenspannung mehr gebraucht, weil gar keine Elektronen ausgelöst werden.',
    fw: 'Trägt man die Gegenspannung U_g gegen die Frequenz auf, erhält man aus e·U_g = h·f − W_A eine Gerade. Sie schneidet die Frequenzachse bei der Grenzfrequenz, und ihre Steigung hängt nur von h und e ab, nicht vom Kathodenmaterial.',
    instruction: 'Tippe auf den Schnittpunkt der Geraden durch die Messpunkte mit der x-Achse:',
  }),
  val({
    key: 'photo-h-steigung',
    q: 'Die Messpunkte der Gegenspannung U_g über der Frequenz f einer Photozelle liegen auf einer Geraden: Bei f = 6·10¹⁴ Hz ist U_g = 0,4 V, bei f = 10·10¹⁴ Hz ist U_g = 2,0 V. Bestimme daraus das plancksche Wirkungsquantum h in 10⁻³⁴ J·s (e = 1,602·10⁻¹⁹ C).',
    value: 6.41,
    unit: '10⁻³⁴ J·s',
    eps: 0.1,
    why: 'Aus e·U_g = h·f − W_A folgt, dass die Steigung der Geraden gleich h/e ist: ΔU_g/Δf = (2,0 V − 0,4 V) / (4·10¹⁴ Hz) = 4,0·10⁻¹⁵ V·s. Damit ist h = e · 4,0·10⁻¹⁵ V·s = 1,602·10⁻¹⁹ C · 4,0·10⁻¹⁵ V·s ≈ 6,41·10⁻³⁴ J·s. Der Wert liegt etwa 3 % unter dem Tabellenwert, was für Schulmessungen typisch ist.',
    fw: 'Die Gegenspannung wächst nach e·U_g = h·f − W_A linear mit der Frequenz. Die Steigung dieser Geraden im U_g-f-Diagramm ist h/e. Damit lässt sich das plancksche Wirkungsquantum aus Messwerten bestimmen, ohne das Kathodenmaterial zu kennen.',
  }),
  volt({
    key: 'photo-volt-read-gegenspannung',
    mode: 'read',
    q: 'Bei einer Gegenfeldmessung wird die Spannung zwischen Kathode und Anode so lange erhöht, bis der Photostrom gerade verschwindet. Lies am Voltmeter die Gegenspannung ab.',
    max: 3,
    majorStep: 1,
    minorStep: 0.1,
    value: 1.65,
    why: 'Zwischen den beschrifteten Marken 1 und 2 liegen zehn Abschnitte zu je 0,1 V. Der Zeiger steht in der Mitte des siebten Abschnitts nach der 1, also bei 1,65 V. Die schnellsten Elektronen haben damit die kinetische Energie e · 1,65 V = 1,65 eV.',
    fw: 'Bei der Gegenfeldmethode wird die Spannung zwischen Kathode und Anode so gepolt, dass sie die Elektronen abbremst. Die Gegenspannung, bei der der Photostrom gerade null wird, ist ein Maß für die maximale kinetische Energie der ausgelösten Elektronen.',
  }),
  mc({
    key: 'photo-mc-intensitaet',
    q: 'Eine Photozelle liefert bei violettem Licht einen Photostrom. Die Lichtintensität wird verdoppelt, die Frequenz bleibt gleich und liegt weiter über der Grenzfrequenz. Was ändert sich?',
    right: 'Die Zahl der pro Sekunde ausgelösten Elektronen steigt, ihre maximale kinetische Energie bleibt gleich.',
    wrong: [
      'Die maximale kinetische Energie der Elektronen verdoppelt sich, die Zahl pro Sekunde bleibt gleich.',
      'Zahl pro Sekunde und maximale kinetische Energie der Elektronen verdoppeln sich beide.',
      'Die Grenzfrequenz des Metalls sinkt auf die Hälfte, die ausgelösten Elektronen bleiben gleich.',
    ],
    why: 'Die Intensität gibt an, wie viele Photonen pro Sekunde auftreffen. Doppelt so viele Photonen lösen doppelt so viele Elektronen aus. Die Energie jedes einzelnen Photons, h·f, ändert sich nicht, also auch nicht E_kin,max. Die Grenzfrequenz ist eine Eigenschaft des Metalls.',
    fw: 'Die Einstein-Gleichung h·f = W_A + E_kin,max beschreibt den Photoeffekt im Photonenmodell des Lichts. Die Intensität ist ein Maß für die Energie, die pro Zeit und Fläche auf die Kathode trifft. Die Grenzfrequenz folgt aus h·f_g = W_A.',
  }),
  mc({
    key: 'photo-mc-klassisch',
    q: 'Welche Beobachtung beim Photoeffekt lässt sich mit der Vorstellung von Licht als reiner Welle, deren Energie mit der Intensität wächst, nicht erklären?',
    right: 'Rotes Licht löst auch bei sehr großer Intensität keine Elektronen aus, UV-Licht schon bei kleiner.',
    wrong: [
      'Der Photostrom wächst bei gleicher Frequenz proportional zur Intensität des eingestrahlten Lichts.',
      'Das Metall wird durch das absorbierte Licht erwärmt, sobald die Beleuchtungsdauer lang genug ist.',
      'Mit einer Zählelektronik kann man die ausgelösten Elektronen einzeln nachweisen und zählen.',
    ],
    why: 'Eine klassische Welle würde bei genügend großer Intensität in jedem Frequenzbereich genug Energie liefern. Dass es eine Grenzfrequenz gibt, unterhalb der selbst intensives Licht wirkungslos bleibt, erklärt erst das Photonenmodell: Jedes Photon überträgt h·f an genau ein Elektron. Die übrigen Beobachtungen widersprechen dem Wellenbild nicht.',
    fw: 'Nach der klassischen Wellenvorstellung wächst die Energie eines Lichtbündels mit seiner Intensität und verteilt sich auf viele Elektronen der Oberfläche. Im Photonenmodell überträgt dagegen jedes Photon seine Energie h·f als Ganzes an ein einzelnes Elektron.',
  }),
  ms({
    key: 'photo-ms-gegenfeld',
    q: 'Welche Aussagen zur Gegenfeldmethode beim Photoeffekt sind richtig?',
    right: [
      'Die Gegenspannung wirkt bremsend auf die aus der Kathode ausgelösten Elektronen.',
      'Bei der Gegenspannung U_g gilt e·U_g = E_kin,max für die schnellsten Elektronen.',
      'Licht höherer Frequenz erfordert bei gleichem Metall eine größere Gegenspannung.',
    ],
    wrong: [
      'Die Gegenspannung ist umso größer, je größer die Lichtintensität bei gleicher Frequenz ist.',
      'Bei der Gegenspannung U_g erreicht der Photostrom seinen größten Wert, den Sättigungsstrom.',
      'Die Gegenspannung beschleunigt die Elektronen auf dem Weg zur Anode zusätzlich.',
    ],
    why: 'Das Gegenfeld bremst die Elektronen ab. Ist e·U_g gleich E_kin,max, erreichen auch die schnellsten Elektronen die Anode nicht mehr. Wegen e·U_g = h·f − W_A wächst U_g mit der Frequenz, hängt aber nicht von der Intensität ab. Der Sättigungsstrom fließt ohne Gegenspannung, nicht bei U_g.',
    fw: 'Zwischen Kathode und Anode liegt eine Spannung, deren Feld die Elektronen von der Anode fernhält. Man erhöht sie, bis der Photostrom gerade verschwindet. Dieser Wert ist die Gegenspannung U_g.',
  }),
  pm({
    key: 'photo-pm-groessen',
    q: 'Ordne jeder Größe des Photoeffekts ihre Bedeutung zu.',
    pairs: [
      ['Austrittsarbeit W_A', 'Mindestenergie, die ein Elektron zum Verlassen des Metalls braucht'],
      ['Grenzfrequenz f_g', 'Kleinste Frequenz, bei der noch Elektronen ausgelöst werden'],
      ['Gegenspannung U_g', 'Spannung, bei der der Photostrom gerade auf null zurückgeht'],
      ['Sättigungsstrom', 'Photostrom, bei dem alle ausgelösten Elektronen die Anode erreichen'],
    ],
    why: 'W_A ist eine Materialgröße des Kathodenmetalls, f_g folgt aus h·f_g = W_A. Die Gegenspannung misst die maximale kinetische Energie über e·U_g = E_kin,max. Der Sättigungsstrom hängt bei fester Frequenz von der Lichtintensität ab, weil sie die Zahl der Photonen pro Sekunde bestimmt.',
    fw: 'Die Größen des Photoeffekts hängen über die Einstein-Gleichung h·f = W_A + E_kin,max zusammen. Manche davon gehören zum Material (Austrittsarbeit, Grenzfrequenz), andere zur Messanordnung (Gegenspannung, Photostrom).',
  }),
  srt({
    key: 'photo-sort-grenzwellenlaenge',
    q: 'Fünf saubere Metalle sind mit ihrer Austrittsarbeit angegeben (gerundet). Ordne sie nach der Grenzwellenlänge für den äußeren Photoeffekt, beginnend mit der kleinsten.',
    inOrder: [
      'Platin (W_A = 5,6 eV)',
      'Kupfer (W_A = 4,7 eV)',
      'Aluminium (W_A = 4,1 eV)',
      'Lithium (W_A = 2,9 eV)',
      'Cäsium (W_A = 1,9 eV)',
    ],
    why: 'Die Grenzwellenlänge ist λ_g = h·c/W_A. Je größer die Austrittsarbeit, desto kleiner ist λ_g. Platin braucht das energiereichste (kurzwelligste) Licht, Cäsium reagiert schon auf Licht im roten bis infraroten Bereich.',
    fw: 'Beim äußeren Photoeffekt gilt an der Grenze h·f_g = W_A. Mit c = λ·f folgt daraus der Zusammenhang zwischen Austrittsarbeit und Grenzwellenlänge λ_g = h·c/W_A.',
  }),
  ce({
    key: 'photo-ce-aenderungen',
    q: 'Eine Photozelle wird mit monochromatischem Licht oberhalb der Grenzfrequenz bestrahlt. Ordne jeder Änderung ihre Folge zu.',
    pairs: [
      ['Die Frequenz des Lichts wird erhöht, die Intensität bleibt gleich.', 'E_kin,max und die nötige Gegenspannung wachsen.'],
      ['Die Intensität wird verringert, die Frequenz bleibt gleich.', 'Der Photostrom sinkt, die Gegenspannung bleibt gleich.'],
      ['Die Kathode wird durch ein Metall mit größerer Austrittsarbeit ersetzt.', 'Die Grenzfrequenz steigt, E_kin,max sinkt bei gleichem Licht.'],
      ['Die Frequenz wird unter die Grenzfrequenz gesenkt.', 'Es werden keine Elektronen mehr ausgelöst, auch bei hoher Intensität nicht.'],
    ],
    why: 'Bei höherer Frequenz trägt jedes Photon mehr Energie, E_kin,max = h·f − W_A wächst. Weniger Intensität bedeutet weniger Photonen pro Sekunde: Der Strom sinkt, die Energie je Elektron nicht. Eine größere Austrittsarbeit hebt f_g = W_A/h und senkt E_kin,max. Unter f_g reicht die Photonenenergie nie für den Austritt.',
    fw: 'Die Einstein-Gleichung h·f = W_A + E_kin,max zeigt, wie Frequenz, Material und kinetische Energie zusammenhängen. Die Zahl der ausgelösten Elektronen wird dagegen von der Zahl der Photonen bestimmt, die pro Sekunde auftreffen.',
    leftTitle: 'Änderung',
    rightTitle: 'Folge',
  }),
  val({
    key: 'photo-elektronenzahl-saettigung',
    q: 'Eine Photozelle liefert bei fester Frequenz und Intensität den Sättigungsstrom 2,0 µA. Wie viele Elektronen werden pro Sekunde aus der Kathode ausgelöst? Gib das Ergebnis in 10¹³ pro Sekunde an (e = 1,602·10⁻¹⁹ C).',
    value: 1.25,
    unit: '10¹³ pro s',
    eps: 0.02,
    why: 'Die Stromstärke ist die Ladung pro Zeit, I = N·e/t. Also ist N/t = I/e = 2,0·10⁻⁶ A / 1,602·10⁻¹⁹ C = 1,25·10¹³ pro Sekunde. Bei Sättigung erreicht jedes ausgelöste Elektron die Anode.',
    fw: 'Im Sättigungsbereich erreichen alle ausgelösten Elektronen die Anode, der Strom misst also ihre Zahl pro Zeit. Mit I = Q/t und der Elementarladung e als Ladung eines Elektrons lässt sich diese Zahl berechnen.',
  }),
)

// ─── ph-j12gk-lb3-photon: Photon, E = h·f, Impuls, Photonenzahl ───────────────

const photon: Topic['generate'] = mixedVariants(
  val({
    key: 'photon-rate-laserpointer',
    q: 'Ein roter Laserpointer (Wellenlänge 650 nm) strahlt die Leistung 5,0 mW aus. Wie viele Photonen verlassen ihn pro Sekunde? Gib das Ergebnis in 10¹⁶ pro Sekunde an (h = 6,63·10⁻³⁴ J·s, c = 3,00·10⁸ m/s).',
    value: 1.63,
    unit: '10¹⁶ pro s',
    eps: 0.025,
    why: 'Ein Photon hat die Energie E = h·c/λ = 1,989·10⁻²⁵ J·m / 6,50·10⁻⁷ m = 3,06·10⁻¹⁹ J. Die Leistung ist die Energie pro Sekunde, P = N/t · E. Also ist N/t = P/E = 5,0·10⁻³ W / 3,06·10⁻¹⁹ J ≈ 1,63·10¹⁶ pro Sekunde.',
    fw: 'Die Leistung eines Lichtbündels ist die Energie, die pro Sekunde transportiert wird. Besteht das Licht aus Photonen der Energie E = h·f = h·c/λ, ergibt sich die Zahl der Photonen pro Sekunde aus dem Quotienten von Leistung und Photonenenergie.',
  }),
  val({
    key: 'photon-impuls-violett',
    q: 'Wie groß ist der Impuls eines Photons violetten Lichts der Wellenlänge 400 nm? Gib das Ergebnis in 10⁻²⁷ kg·m/s an (h = 6,63·10⁻³⁴ J·s).',
    value: 1.66,
    unit: '10⁻²⁷ kg·m/s',
    eps: 0.025,
    why: 'Für Photonen gilt p = h/λ. Mit λ = 4,00·10⁻⁷ m folgt p = 6,63·10⁻³⁴ J·s / 4,00·10⁻⁷ m = 1,66·10⁻²⁷ kg·m/s. Dieser Impuls ist winzig, summiert sich aber bei sehr vielen Photonen zu messbaren Kräften.',
    fw: 'Obwohl ein Photon keine Ruhemasse besitzt, trägt es einen Impuls. Er ist über das plancksche Wirkungsquantum mit der Wellenlänge verknüpft: p = h/λ. Die Einheit des Impulses ist kg·m/s = N·s.',
  }),
  val({
    key: 'photon-rueckstoss-rubidium',
    q: 'Ein ruhendes Rubidium-Atom (Masse 1,44·10⁻²⁵ kg) absorbiert ein Photon der Wellenlänge 780 nm. Mit welcher Geschwindigkeit bewegt es sich danach? Nutze die Impulserhaltung und gib das Ergebnis in mm/s an (h = 6,63·10⁻³⁴ J·s).',
    value: 5.9,
    unit: 'mm/s',
    eps: 0.09,
    why: 'Der Impuls des Photons, p = h/λ = 6,63·10⁻³⁴ J·s / 7,80·10⁻⁷ m = 8,50·10⁻²⁸ kg·m/s, geht auf das Atom über. Aus m·v = p folgt v = 8,50·10⁻²⁸ kg·m/s / 1,44·10⁻²⁵ kg = 5,9·10⁻³ m/s = 5,9 mm/s. Die Geschwindigkeit ist klein, aber messbar: Auf diesem Prinzip beruht die Laserkühlung.',
    fw: 'Bei der Absorption eines Photons geht dessen Impuls auf das absorbierende Teilchen über. In einem abgeschlossenen System gilt die Impulserhaltung: Der Impuls des Atoms nach der Absorption ist gleich dem Impuls des Photons, p = h/λ.',
  }),
  val({
    key: 'photon-strahlungsdruck-kraft',
    q: 'Ein Laserstrahl der Leistung 1,0 W trifft senkrecht auf eine schwarze Fläche und wird vollständig absorbiert. Wie groß ist die Kraft, die der Strahl auf die Fläche ausübt? Gib das Ergebnis in nN an (c = 3,00·10⁸ m/s).',
    value: 3.33,
    unit: 'nN',
    eps: 0.05,
    why: 'Pro Sekunde treffen N Photonen mit je p = h/λ auf. Die Kraft ist der übertragene Impuls pro Zeit, F = N/t · h/λ. Mit N/t = P/(h·f) = P·λ/(h·c) kürzen sich h und λ weg: F = P/c = 1,0 W / 3,00·10⁸ m/s = 3,3·10⁻⁹ N = 3,33 nN.',
    fw: 'Eine Kraft ist die Änderung des Impulses pro Zeit. Wird ein Lichtbündel vollständig absorbiert, geht sein gesamter Impuls auf die Fläche über. Für die Zahl der Photonen pro Sekunde gilt N/t = P/E, für den Impuls eines Photons p = E/c.',
  }),
  val({
    key: 'photon-wellenlaenge-aus-ev',
    q: 'Ein Photon besitzt die Energie 3,20 eV. Welche Wellenlänge hat das zugehörige Licht? Gib das Ergebnis in nm an (h = 6,63·10⁻³⁴ J·s, c = 3,00·10⁸ m/s, e = 1,602·10⁻¹⁹ C).',
    value: 388,
    unit: 'nm',
    eps: 6,
    why: 'Mit 3,20 eV = 3,20 · 1,602·10⁻¹⁹ J = 5,13·10⁻¹⁹ J folgt aus E = h·c/λ die Wellenlänge λ = h·c/E = 1,989·10⁻²⁵ J·m / 5,13·10⁻¹⁹ J = 3,88·10⁻⁷ m = 388 nm. Das liegt knapp an der Grenze zwischen Violett und Ultraviolett.',
    fw: 'Energie und Wellenlänge eines Photons sind umgekehrt proportional: E = h·c/λ. Rechnet man die Energie vorher in Joule um, liefert die Gleichung die Wellenlänge in Metern, die man anschließend in Nanometer umrechnet.',
  }),
  nl({
    key: 'photon-nl-energien',
    q: 'Vier Lichtquellen senden Photonen mit den angegebenen Wellenlängen aus. Welche Energie hat ein einzelnes Photon der jeweiligen Wellenlänge? Trage die Energien in eV auf 0,1 eV genau ein (h = 6,63·10⁻³⁴ J·s, c = 3,00·10⁸ m/s, e = 1,602·10⁻¹⁹ C).',
    min: 1,
    max: 4,
    step: 0.5,
    labelEvery: 2,
    snap: 0.1,
    tolerance: 0.1,
    items: [
      { id: 'a', label: '700 nm', value: 1.8 },
      { id: 'b', label: '550 nm', value: 2.3 },
      { id: 'c', label: '450 nm', value: 2.8 },
      { id: 'd', label: '400 nm', value: 3.1 },
    ],
    solution: '700 nm: 1,8 eV; 550 nm: 2,3 eV; 450 nm: 2,8 eV; 400 nm: 3,1 eV',
    why: 'Mit E = h·c/λ und h·c/e = 1241,6 eV·nm ergeben sich 1241,6 / 700 = 1,77 ≈ 1,8 eV, 1241,6 / 550 = 2,26 ≈ 2,3 eV, 1241,6 / 450 = 2,76 ≈ 2,8 eV und 1241,6 / 400 = 3,10 ≈ 3,1 eV. Je kleiner die Wellenlänge, desto größer die Photonenenergie.',
    fw: 'Die Photonenenergie ist E = h·c/λ. Das Produkt h·c/e hat den festen Zahlenwert 1241,6 eV·nm, sodass man die Energie eines Photons in eV direkt aus seiner Wellenlänge in nm erhält.',
    instruction: 'Ziehe jede Marke auf die passende Stelle der Zahlengeraden (Photonenenergie in eV).',
  }),
  bar({
    key: 'photon-bar-photonenzahl',
    q: 'Vier Lichtbündel haben jeweils die Leistung 1,0 mW, aber unterschiedliche Wellenlängen. Wie viele Photonen treffen pro Sekunde ein? Baue das Säulendiagramm, die Höhen stehen in Einheiten von 10¹⁵ Photonen pro Sekunde (h = 6,63·10⁻³⁴ J·s, c = 3,00·10⁸ m/s).',
    categories: ['400 nm', '500 nm', '600 nm', '700 nm'],
    data: [2, 2.5, 3, 3.5],
    yMax: 4,
    step: 0.5,
    yLabel: 'Photonen in 10¹⁵ pro s',
    solution: '2,0; 2,5; 3,0 und 3,5 (jeweils in 10¹⁵ pro s)',
    why: 'Die Zahl pro Sekunde ist N/t = P·λ/(h·c). Sie wächst also proportional zur Wellenlänge: bei 400 nm sind es 2,0·10¹⁵, bei 500 nm 2,5·10¹⁵, bei 600 nm 3,0·10¹⁵ und bei 700 nm 3,5·10¹⁵ Photonen pro Sekunde. Rotes Licht besteht aus energieärmeren Photonen, also braucht man für dieselbe Leistung mehr davon.',
    fw: 'Die Leistung eines Lichtbündels ist die pro Sekunde transportierte Energie, P = (N/t)·E, wobei N/t die Zahl der Photonen pro Sekunde ist. Die Energie eines einzelnen Photons beträgt E = h·c/λ.',
  }),
  mc({
    key: 'photon-mc-masse',
    q: 'Ein Photon besitzt keine Ruhemasse, trägt aber einen Impuls. Welche Aussage dazu ist richtig?',
    right: 'Der Impuls folgt aus der Wellenlänge, ohne dass dafür eine Masse nötig ist.',
    wrong: [
      'Ein Photon mit Impuls muss eine Ruhemasse haben, da Impuls stets m·v ist.',
      'Der Impuls eines Photons wächst mit der Wellenlänge, da lange Wellen mehr Energie tragen.',
      'Der Impuls eines Photons ist null, da es sich nur mit Lichtgeschwindigkeit bewegt.',
    ],
    why: 'Für Photonen gilt p = h/λ. Der Impuls ist deshalb umso größer, je kürzer die Wellenlänge ist. Die Formel p = m·v gilt nur für Körper mit Ruhemasse. Dass Licht Impuls besitzt, zeigt sich zum Beispiel am Strahlungsdruck und beim Rückstoß eines Atoms, das ein Photon absorbiert.',
    fw: 'Wellen- und Teilchenaspekt des Lichts sind über das plancksche Wirkungsquantum h verknüpft. Die Photonenenergie ist E = h·f, und für die Energie eines Photons gilt auch E = h·c/λ.',
  }),
  mc({
    key: 'photon-mc-gleiche-leistung',
    q: 'Zwei Lichtbündel haben dieselbe Leistung. Das Licht des ersten Bündels hat die doppelte Wellenlänge des zweiten. Wie verhalten sich die Zahlen der Photonen pro Sekunde?',
    right: 'Das langwelligere Bündel liefert doppelt so viele Photonen pro Sekunde.',
    wrong: [
      'Beide Bündel liefern gleich viele Photonen pro Sekunde, da die Leistung gleich ist.',
      'Das kurzwelligere Bündel liefert doppelt so viele Photonen pro Sekunde.',
      'Das langwelligere Bündel liefert viermal so viele Photonen pro Sekunde.',
    ],
    why: 'Die doppelte Wellenlänge bedeutet die halbe Photonenenergie. Soll dieselbe Energie pro Sekunde transportiert werden, sind dafür doppelt so viele Photonen nötig. Wegen N/t = P/E bei gleicher Leistung P zählt allein die Photonenenergie E.',
    fw: 'Die Leistung eines Lichtbündels ergibt sich aus der Zahl der Photonen pro Sekunde und der Energie jedes Photons. Die Energie eines Photons hängt mit der Wellenlänge über E = h·c/λ zusammen.',
  }),
  mc({
    key: 'photon-mc-lichtdruck',
    q: 'Warum übt Licht beim Auftreffen auf eine Fläche eine Kraft aus?',
    right: 'Die Photonen übertragen beim Absorbieren oder Reflektieren Impuls auf die Fläche.',
    wrong: [
      'Die Photonen bringen ihre Ruhemasse mit, die als Gewichtskraft auf die Fläche wirkt.',
      'Die Fläche erwärmt sich, und die warme Luft darüber drückt von unten gegen sie.',
      'Die elektrische Ladung der Photonen stößt die Elektronen der Fläche kräftig ab.',
    ],
    why: 'Eine Kraft ist die Impulsänderung pro Zeit. Photonen tragen den Impuls p = h/λ. Wird Licht absorbiert oder reflektiert, ändert sich sein Impuls, und die Fläche erhält den entgegengesetzten Impuls. Photonen sind ungeladen und haben keine Ruhemasse.',
    fw: 'Kraft ist definiert als Impulsänderung pro Zeit, F = Δp/Δt. Der Gesamtimpuls eines abgeschlossenen Systems bleibt bei jedem Vorgang erhalten.',
  }),
  ms({
    key: 'photon-ms-aussagen',
    q: 'Welche Aussagen über Photonen sind richtig?',
    right: [
      'Bei der Absorption wird die Energie eines Photons als Ganzes übertragen.',
      'Die Energie eines Photons ist proportional zur Frequenz des Lichts.',
      'Photonen blauen Lichts haben mehr Energie als Photonen roten Lichts.',
    ],
    wrong: [
      'Die Energie eines Photons wächst mit der Intensität des Lichtbündels.',
      'Ein Photon kann bei der Absorption in zwei Hälften aufgeteilt werden.',
      'Rotes Licht besteht aus energiereicheren Photonen als blaues Licht.',
    ],
    why: 'Ein Photon wird stets ganz absorbiert oder gar nicht. Seine Energie E = h·f ist proportional zur Frequenz und damit bei Blau größer als bei Rot. Die Intensität bestimmt nur, wie viele Photonen pro Zeit eintreffen, nicht die Energie des einzelnen Photons.',
    fw: 'Licht lässt sich als Strom von Photonen beschreiben. Für die Energie eines Photons gilt E = h·f mit dem planckschen Wirkungsquantum h. Die Intensität ist die Energie, die pro Zeit und Fläche eintrifft.',
  }),
  ms({
    key: 'photon-ms-gleiche-leistung',
    q: 'Lichtbündel A (450 nm) und Lichtbündel B (650 nm) haben dieselbe Leistung. Welche Aussagen sind richtig?',
    right: [
      'A besteht aus energiereicheren Photonen als B.',
      'B liefert pro Sekunde mehr Photonen als A.',
      'Ein Photon von A hat einen größeren Impuls als ein Photon von B.',
    ],
    wrong: [
      'A und B liefern pro Sekunde gleich viele Photonen.',
      'Die Photonen von B haben die größere Frequenz.',
      'Ein Photon von B hat die größere Energie als ein Photon von A.',
    ],
    why: 'Die kürzere Wellenlänge von A bedeutet größere Frequenz, größere Photonenenergie und größeren Impuls p = h/λ. Bei gleicher Leistung braucht B wegen der kleineren Photonenenergie mehr Photonen pro Sekunde.',
    fw: 'Energie und Impuls eines Photons werden durch Frequenz bzw. Wellenlänge festgelegt, E = h·f und p = h/λ. Die Zahl der Photonen pro Sekunde ergibt sich aus der Leistung geteilt durch die Photonenenergie.',
  }),
  pm({
    key: 'photon-pm-zuordnung',
    q: 'Ordne jeder Größe den passenden Ausdruck für Licht der Wellenlänge λ, der Frequenz f und der Leistung P zu.',
    pairs: [
      ['Energie eines Photons', 'h·f'],
      ['Impuls eines Photons', 'h/λ'],
      ['Photonen pro Sekunde im Lichtbündel', 'P/(h·f)'],
      ['Kraft auf eine Fläche bei vollständiger Absorption', 'P/c'],
    ],
    why: 'E = h·f ist die Photonenenergie, p = h/λ der Impuls eines Photons. Die Zahl der Photonen pro Sekunde folgt aus der Leistung geteilt durch die Photonenenergie. Die Kraft bei vollständiger Absorption ist die Impulsübertragung pro Zeit und ergibt P/c.',
    fw: 'Energie, Impuls und Zahl der Photonen pro Zeit hängen über das plancksche Wirkungsquantum h mit Frequenz bzw. Wellenlänge zusammen. Die Leistung ist die pro Sekunde transportierte Energie.',
  }),
  srt({
    key: 'photon-sort-energie',
    q: 'Ordne diese Photonen nach ihrer Energie, beginnend mit der kleinsten.',
    inOrder: [
      'WLAN-Funk (Frequenz 2,4 GHz)',
      'Wärmestrahlung (Wellenlänge 10 µm)',
      'rotes Laserlicht (Wellenlänge 650 nm)',
      'UV-Strahlung (Wellenlänge 254 nm)',
      'Röntgenstrahlung (Wellenlänge 0,10 nm)',
    ],
    why: 'Die Photonenenergie wächst mit der Frequenz und sinkt mit der Wellenlänge. Das WLAN-Photon hat rund 10⁻⁵ eV, die Wärmestrahlung etwa 0,1 eV, das rote Licht etwa 1,9 eV, die UV-Strahlung knapp 5 eV und das Röntgenphoton rund 12 keV.',
    fw: 'Die Energie eines Photons ist E = h·f = h·c/λ. Man vergleicht die Photonen deshalb am besten, indem man alle Angaben auf Frequenz oder alle auf Wellenlänge bringt.',
  }),
  ce({
    key: 'photon-ce-aenderungen',
    q: 'Ordne jeder Änderung die Folge für das Licht bzw. das Photon zu.',
    pairs: [
      ['Die Frequenz des Lichts wird verdoppelt.', 'Photonenenergie und Photonenimpuls verdoppeln sich.'],
      ['Die Leistung wird halbiert, die Wellenlänge bleibt gleich.', 'Die Photonenenergie bleibt gleich, die Zahl pro Sekunde halbiert sich.'],
      ['Das Licht wird an einem Spiegel senkrecht reflektiert statt absorbiert.', 'Die übertragene Impulsänderung beträgt etwa das Doppelte.'],
      ['Ein ruhendes Atom absorbiert ein Photon.', 'Das Atom erhält den Impuls des Photons und bewegt sich geringfügig.'],
    ],
    why: 'E = h·f und p = h/λ = h·f/c wachsen proportional zur Frequenz. Bei halber Leistung kommen halb so viele gleichartige Photonen pro Sekunde an. Bei der Reflexion wechselt der Photonenimpuls die Richtung, der Betrag der Impulsänderung ist etwa 2·p. Bei der Absorption gilt Impulserhaltung.',
    fw: 'Energie und Impuls eines Photons sind über das plancksche Wirkungsquantum mit Frequenz bzw. Wellenlänge verknüpft, E = h·f und p = h/λ. Die Leistung eines Lichtbündels ist die pro Sekunde transportierte Energie.',
    leftTitle: 'Änderung',
    rightTitle: 'Folge',
  }),
)

// ─── ph-j12gk-lb3-dualismus: Doppelspalt mit einzelnen Quantenobjekten ────────

const dualismus: Topic['generate'] = mixedVariants(
  mc({
    key: 'dual-mc-einzelereignis',
    q: 'Einzelne Elektronen werden nacheinander durch einen Doppelspalt geschickt, ein Schirm registriert jedes Elektron als Punkt. Was zeigt sich bei den ersten Elektronen?',
    right: 'Jedes Elektron erzeugt einen einzelnen Punkt, die Orte erscheinen zunächst zufällig verteilt.',
    wrong: [
      'Jedes Elektron erzeugt schon allein ein vollständiges Streifenmuster aus hellen und dunklen Bereichen.',
      'Alle Elektronen treffen dicht gedrängt genau hinter den beiden Spalten auf, ohne jede Streuung.',
      'Jedes Elektron verteilt seine Energie gleichmäßig als schwacher Fleck über den ganzen Schirm.',
    ],
    why: 'Der Schirm registriert jedes Elektron als einzelnen Punkt. Einzelne Punkte zeigen noch keine Struktur, ihre Orte wirken zufällig. Erst wenn sehr viele Elektronen eingetroffen sind, ist die Häufigkeitsverteilung der Punkte als Streifenmuster zu erkennen.',
    fw: 'Bei Experimenten mit Quantenobjekten wertet man die Messergebnisse vieler Wiederholungen statistisch aus. Ein Schirm mit Detektoren zeichnet die Orte der Nachweise auf.',
  }),
  srt({
    key: 'dual-sort-aufbau',
    q: 'Einzelne Elektronen werden nacheinander durch einen Doppelspalt geschickt und auf dem Schirm registriert. Ordne die Bilder des Schirms nach der Zahl der bis dahin registrierten Elektronen, beginnend mit der kleinsten.',
    inOrder: [
      'Ein einziger Punkt auf dem Schirm',
      'Wenige Punkte ohne erkennbare Ordnung',
      'Helle und dunkle Bereiche deuten sich an',
      'Deutliches Streifenmuster mit fast leeren dunklen Streifen',
    ],
    why: 'Jedes Elektron liefert nur einen Punkt, und seine Lage ist nicht vorhersagbar. Mit wachsender Zahl der Punkte tritt die Verteilung hervor: erst als Dichteunterschiede, dann als deutliches Streifenmuster mit fast leeren Minima.',
    fw: 'Ein Schirm zeichnet die Auftreffpunkte der Quantenobjekte auf. Ein Interferenzmuster ist eine Verteilung mit abwechselnd hoher und sehr niedriger Trefferdichte.',
  }),
  bar({
    key: 'dual-bar-strahlteiler',
    q: 'Einzelne Photonen werden nacheinander auf einen halbdurchlässigen Spiegel (50 : 50) geschickt, hinter beiden Ausgängen steht je ein Zähler. Insgesamt werden 1000 Photonen gesendet. Baue das Säulendiagramm der erwarteten Anzahlen: Wie viele Photonen registriert nur Zähler A, nur Zähler B und wie viele beide Zähler zugleich?',
    categories: ['nur A', 'nur B', 'A und B'],
    data: [500, 500, 0],
    yMax: 1000,
    step: 100,
    yLabel: 'Photonen',
    solution: 'etwa 500 nur A, etwa 500 nur B, keine Photonen bei beiden Zählern zugleich',
    why: 'Ein Photon wird als Ganzes nachgewiesen, es spricht also nie zugleich in beiden Zählern an. Bei 50 : 50 sind die Wahrscheinlichkeiten für A und B gleich, es werden etwa 500 Photonen in jedem Zähler erwartet. Für das einzelne Photon ist nicht vorhersagbar, welcher Zähler anspricht, vorhersagbar sind nur die Häufigkeiten.',
    fw: 'Ein Zähler registriert Photonen als einzelne Ereignisse. Bei sehr vielen Wiederholungen eines Versuchs stellen sich stabile relative Häufigkeiten ein.',
  }),
  click({
    key: 'dual-click-minimum',
    q: 'Die Markierungen zeigen die Orte der Maxima eines Musters, das sich aus vielen einzeln registrierten Elektronen am Doppelspalt aufgebaut hat. Markiere die Stelle zwischen dem Hauptmaximum bei x = 0 und dem ersten Nebenmaximum rechts davon, an der die Auftreffwahrscheinlichkeit am kleinsten ist. Waagerechte Achse x: Ort auf dem Schirm in cm, senkrechte Achse y: nur zur Orientierung.',
    x: 1,
    y: 0,
    xMin: -4,
    xMax: 4,
    yMax: 2,
    markers: [
      { x: -4, y: 0 },
      { x: -2, y: 0 },
      { x: 0, y: 0 },
      { x: 2, y: 0 },
      { x: 4, y: 0 },
    ],
    solution: '(1 | 0)',
    why: 'Beim Doppelspalt liegt ein Minimum mittig zwischen zwei benachbarten Maxima. Zwischen dem Hauptmaximum bei x = 0 und dem ersten Nebenmaximum bei x = 2 ist das die Stelle x = 1 cm. Dort wird kaum ein Elektron registriert, obwohl bei nur einem geöffneten Spalt auch dort Elektronen ankämen.',
    fw: 'Die Verteilung der Auftreffpunkte beim Doppelspalt zeigt abwechselnd Bereiche mit hoher und sehr niedriger Trefferzahl. Das Muster entsteht durch Interferenz der beiden Wegmöglichkeiten, die zum selben Ort auf dem Schirm führen.',
    instruction: 'Tippe auf die Stelle mit der kleinsten Auftreffwahrscheinlichkeit:',
  }),
  ce({
    key: 'dual-ce-versuchsaenderung',
    q: 'Beim Doppelspaltversuch mit Elektronen wird der Aufbau verändert. Ordne jeder Änderung die Beobachtung nach vielen registrierten Elektronen zu.',
    pairs: [
      ['Ein Spalt wird verschlossen.', 'Das Streifenmuster verschwindet, es bleibt eine breite Verteilung ohne dunkle Streifen.'],
      ['Die Quelle sendet so schwach, dass immer nur ein Elektron unterwegs ist.', 'Das Streifenmuster baut sich Punkt für Punkt auf und sieht am Ende gleich aus.'],
      ['Ein Detektor zeigt an, durch welchen Spalt jedes Elektron lief.', 'Das Interferenzmuster verschwindet, obwohl beide Spalte weiterhin offen sind.'],
      ['Die Elektronen werden mit größerer Spannung beschleunigt.', 'Die Streifen rücken enger zusammen, weil die Wellenlänge kleiner wird.'],
    ],
    why: 'Bei einem geschlossenen Spalt gibt es nur noch einen möglichen Weg, also keine Interferenz. Auch bei Einzelelektronen entsteht das Muster, die Elektronen wechselwirken nicht untereinander. Ist der Weg bekannt, gibt es keine überlagernden Möglichkeiten mehr. Größere Beschleunigungsspannung bedeutet kleinere Wellenlänge, damit engere Streifen.',
    fw: 'Interferenz kennt man von Wellen, die sich überlagern. Beim Doppelspalt bestehen für ein Quantenobjekt zwei Wegmöglichkeiten. Die Wellenlänge von Elektronen folgt aus λ = h/p.',
    leftTitle: 'Änderung',
    rightTitle: 'Beobachtung',
  }),
  mc({
    key: 'dual-mc-voraussetzung',
    q: 'Welche Bedingung muss erfüllt sein, damit beim Doppelspaltversuch mit Quantenobjekten ein Interferenzmuster entsteht?',
    right: 'Aus dem Versuchsaufbau darf nicht hervorgehen, durch welchen Spalt ein Objekt lief.',
    wrong: [
      'Das Quantenobjekt muss sich in zwei Hälften teilen, die durch beide Spalte laufen müssen.',
      'Die Quantenobjekte müssen elektrisch geladen sein, damit die Spaltkanten sie beeinflussen.',
      'Die Quelle muss viele Quantenobjekte gleichzeitig senden, damit sie sich beeinflussen können.',
    ],
    why: 'Wenn der Aufbau (zum Beispiel durch einen Detektor am Spalt) prinzipiell verrät, durch welchen Spalt ein Objekt ging, entfällt die Interferenz. Das Muster entsteht auch dann, wenn immer nur ein Objekt unterwegs ist, und das Objekt wird dennoch als Ganzes an einem Ort registriert.',
    fw: 'Interferenz kennt man von Wasser- und Lichtwellen, die sich überlagern. Beim Doppelspalt gibt es für das Quantenobjekt zwei mögliche Wege zum Schirm.',
  }),
  mc({
    key: 'dual-mc-vorhersage',
    q: 'Ein einzelnes Elektron soll auf einen Doppelspalt treffen. Was lässt sich über seinen Auftreffort auf dem Schirm vorhersagen?',
    right: 'Nur die Wahrscheinlichkeit, mit der es an einem bestimmten Ort registriert wird.',
    wrong: [
      'Der genaue Ort, wenn man Anfangsort und Impuls mit besseren Geräten misst.',
      'Es trifft immer hinter dem Spalt auf, durch den es zufällig hindurchlief.',
      'Es landet stets in einem Maximum, in den Minima hält sich kein Elektron auf.',
    ],
    why: 'Wo ein einzelnes Elektron registriert wird, ist nicht vorhersagbar. Vorhersagbar ist die Verteilung: Orte in den Maxima sind wahrscheinlich, Orte in den Minima sehr unwahrscheinlich. In den Minima treffen nur sehr wenige oder praktisch keine Elektronen auf.',
    fw: 'Bei Experimenten mit einzelnen Quantenobjekten wiederholt man den Versuch sehr oft und trägt die Häufigkeiten der Messergebnisse auf. Aus diesen Häufigkeiten ergibt sich eine Verteilung, mit der das Verhalten beschrieben wird.',
  }),
  mc({
    key: 'dual-mc-komplementaritaet',
    q: 'Was besagt die Komplementarität von Wellen- und Teilchenaspekt bei Quantenobjekten?',
    right: 'Beide Aspekte werden gebraucht, zeigen sich aber nicht im selben Versuch zugleich vollständig.',
    wrong: [
      'Ein Quantenobjekt wechselt von selbst zwischen Wellen- und Teilchennatur hin und her.',
      'Wellen- und Teilchenaspekt schließen sich aus, nur einer von beiden ist physikalisch richtig.',
      'Beide Aspekte zeigen sich stets gleichzeitig und vollständig in jedem einzelnen Versuch.',
    ],
    why: 'Je nach Versuchsanordnung tritt der Wellenaspekt (Interferenz) oder der Teilchenaspekt (Nachweis an einem Ort mit Weg-Information) hervor. Die Anordnung, die den Weg bestimmt, zerstört die Interferenz. Man braucht beide Aspekte, um alle Experimente zu beschreiben.',
    fw: 'Wellen- und Teilchenbild sind Modelle, mit denen man verschiedene Beobachtungen an Quantenobjekten beschreibt. Der Begriff der Komplementarität wurde von Niels Bohr in die Quantenphysik eingeführt.',
  }),
  ms({
    key: 'dual-ms-einzelelektronen',
    q: 'Welche Aussagen zum Doppelspaltversuch mit einzelnen Elektronen sind richtig?',
    right: [
      'Jedes Elektron wird bei der Registrierung an einem einzigen Ort nachgewiesen.',
      'Das Interferenzmuster entsteht erst durch die Summe vieler Einzelereignisse.',
      'Die Verteilung der Auftreffpunkte folgt einer wellenartigen Wahrscheinlichkeitsverteilung.',
    ],
    wrong: [
      'Ein einzelnes Elektron erzeugt allein auf dem Schirm das vollständige Streifenmuster.',
      'Das Muster entsteht nur, wenn mehrere Elektronen gleichzeitig unterwegs sind.',
      'Mit Elektronen gelingt der Versuch nicht, nur Licht zeigt Interferenz am Doppelspalt.',
    ],
    why: 'Jedes Elektron liefert nur einen Punkt, das Muster ist ein Ergebnis vieler Einzelereignisse. Es bildet sich auch, wenn immer nur ein Elektron unterwegs ist. Interferenz zeigen nicht nur Licht, sondern auch Elektronen, Neutronen, Atome und sogar größere Moleküle.',
    fw: 'Elektronen und Photonen zählt man zu den Quantenobjekten. Ein Schirm mit Detektoren zeichnet die Orte der Nachweise auf, und man wertet viele Wiederholungen des Versuchs gemeinsam aus.',
  }),
  ms({
    key: 'dual-ms-einzelphotonen',
    q: 'Der Doppelspaltversuch wird mit Licht so geringer Intensität wiederholt, dass immer nur ein Photon im Aufbau ist. Welche Aussagen sind richtig?',
    right: [
      'Jedes Photon wird vom Detektor als einzelnes Ereignis registriert.',
      'Nach sehr vielen Photonen zeigt sich dasselbe Muster wie bei hoher Intensität.',
      'Der zeitliche Abstand der Photonen ändert das Muster nicht.',
    ],
    wrong: [
      'Bei so geringer Intensität verschwindet das Interferenzmuster vollständig.',
      'Ein Photon wird an zwei Orten zugleich registriert, wenn beide Spalte offen sind.',
      'Das Muster entsteht nur, wenn sich mehrere Photonen gleichzeitig im Aufbau befinden.',
    ],
    why: 'Die Photonen laufen unabhängig voneinander durch den Aufbau. Jedes liefert einen einzelnen Nachweis, aus vielen entsteht das gleiche Muster wie bei hoher Intensität. Eine Wechselwirkung zwischen mehreren Photonen ist dafür nicht nötig.',
    fw: 'Mit empfindlichen Detektoren, etwa Photomultipliern oder Einzelphotonenzählern, lassen sich einzelne Photonen nachweisen. Die Intensität eines Lichtbündels ist die Energie, die pro Zeit und Fläche eintrifft.',
  }),
  pm({
    key: 'dual-pm-aspekte',
    q: 'Ordne jede Beobachtung der Eigenschaft zu, auf die sie hinweist.',
    pairs: [
      ['Streifenmuster aus vielen Einzeltreffern am Doppelspalt', 'Wellenaspekt: Die Überlagerung der Wegmöglichkeiten bestimmt die Trefferverteilung'],
      ['Punktförmiges Aufleuchten am Leuchtschirm', 'Teilchenaspekt: Jedes Objekt wird an genau einem Ort registriert'],
      ['Photoeffekt: Energie h·f an ein Elektron', 'Teilchenaspekt des Lichts: Energie wird in Portionen übertragen'],
      ['Beugungsringe von Elektronen am Kristall', 'Wellenaspekt der Elektronen: Beugung an der Anordnung der Atome'],
    ],
    why: 'Die Verteilung vieler Treffer und die Beugung am Kristall zeigen den Wellenaspekt, der einzelne Nachweis an einem Ort und der Energieübertrag im Photoeffekt den Teilchenaspekt. Dasselbe Quantenobjekt kann je nach Versuch beide Seiten zeigen.',
    fw: 'Beobachtungen an Quantenobjekten lassen sich je nach Versuchsanordnung mit dem Wellenbild oder mit dem Teilchenbild beschreiben. Beide Bilder sind Modelle für unterschiedliche Seiten desselben Verhaltens.',
  }),
  ms({
    key: 'dual-ms-wiederholung',
    q: 'Ein Doppelspaltversuch mit Elektronen wird zweimal unter gleichen Bedingungen durchgeführt, jeweils bis 10 000 Elektronen registriert sind. Welche Aussagen sind richtig?',
    right: [
      'Die Orte der einzelnen Treffer unterscheiden sich in den beiden Messungen.',
      'Beide Häufigkeitsverteilungen stimmen bis auf kleine zufällige Abweichungen überein.',
      'Vor der Messung lässt sich angeben, in welchen Bereichen sich Treffer häufen werden.',
    ],
    wrong: [
      'Jedes Elektron trifft in der zweiten Messung genau dort auf, wo das gleich nummerierte der ersten auftraf.',
      'Die Streifen liegen in der zweiten Messung an anderen Stellen, weil das Muster jedes Mal neu entsteht.',
      'Die zweite Messung zeigt kein Streifenmuster, weil die Elektronen der Quelle schon einmal registriert wurden.',
    ],
    why: 'Jedes Elektron trifft zufällig auf, die Orte einzelner Treffer sind nicht vorhersagbar und unterscheiden sich von Messung zu Messung. Die Wahrscheinlichkeitsverteilung wird dagegen vom Aufbau festgelegt: Bei 10 000 Elektronen zeigen beide Messungen dieselben Maxima und Minima, nur kleine zufällige Schwankungen bleiben.',
    fw: 'Zufällige Einzelereignisse beschreibt man mit relativen Häufigkeiten. Eine Wahrscheinlichkeitsverteilung gibt an, wie wahrscheinlich der Nachweis in einem bestimmten Bereich ist.',
  }),
  val({
    key: 'dual-val-erwartung',
    q: 'Bei einem Doppelspaltversuch treffen erfahrungsgemäß 31 % der einzeln registrierten Elektronen im zentralen Maximum und 24 % zusammen in den beiden ersten Nebenmaxima auf. In einer Messung werden 4000 Elektronen registriert. Wie viele werden außerhalb dieser drei Bereiche erwartet?',
    value: 1800,
    unit: '',
    eps: 1,
    why: 'Innerhalb der drei Bereiche liegen 31 % + 24 % = 55 % der Elektronen, außerhalb 45 %. Erwartet werden 0,45 · 4000 = 1800 Elektronen. Weil jedes Elektron zufällig auftrifft, weicht eine einzelne Messreihe etwas von diesem Erwartungswert ab.',
    fw: 'Die Wahrscheinlichkeit, ein Quantenobjekt in einem Bereich nachzuweisen, zeigt sich bei vielen Wiederholungen als Anteil der dort registrierten Ereignisse. Die erwartete Zahl ergibt sich aus Anteil mal Gesamtzahl, einzelne Messreihen schwanken zufällig darum.',
  }),
  val({
    key: 'dual-val-abstand',
    q: 'In einem Elektroneninterferometer laufen die Elektronen mit der Geschwindigkeit 1,0·10⁷ m/s. Die Quelle sendet im Mittel 2000 Elektronen pro Sekunde, gleichmäßig über die Zeit verteilt. Wie groß ist der mittlere Abstand zweier aufeinanderfolgender Elektronen auf ihrem Weg? Gib das Ergebnis in km an.',
    value: 5,
    unit: 'km',
    eps: 0.08,
    why: 'Zwischen zwei Elektronen vergeht im Mittel die Zeit 1/2000 s = 0,5 ms. In dieser Zeit legt ein Elektron 1,0·10⁷ m/s · 5·10⁻⁴ s = 5·10³ m = 5 km zurück. Das ist ein Vielfaches der Länge des Aufbaus von wenigen Metern: Es befindet sich fast immer nur ein einziges Elektron im Gerät.',
    fw: 'Der mittlere zeitliche Abstand zweier Teilchen ergibt sich aus dem Kehrwert der Zählrate. Multipliziert man ihn mit der Geschwindigkeit der Teilchen, erhält man ihren mittleren räumlichen Abstand.',
  }),
)

// ─── ph-j12gk-lb3-unschaerfe: Unschärferelation (Einblick) ────────────────────

const unschaerfe: Topic['generate'] = mixedVariants(
  val({
    key: 'unsch-dp-atom',
    q: 'Ein Elektron befindet sich in einem Atom, seine Ortsunschärfe beträgt 0,10 nm. Wie groß ist die zugehörige Impulsunschärfe mindestens? Gib das Ergebnis in 10⁻²⁵ kg·m/s an (h = 6,63·10⁻³⁴ J·s, Unschärferelation Δx·Δp ≥ h/(4π)).',
    value: 5.28,
    unit: '10⁻²⁵ kg·m/s',
    eps: 0.08,
    why: 'Für den Mindestwert setzt man das Gleichheitszeichen: Δp = h/(4π·Δx) = 6,63·10⁻³⁴ J·s / (4π · 1,0·10⁻¹⁰ m) = 5,28·10⁻²⁵ kg·m/s. Das ist bereits ein beträchtlicher Impuls, wie er zu einem Elektron mit etwa 1 eV kinetischer Energie gehört.',
    fw: 'Die Unschärferelation Δx·Δp ≥ h/(4π) verknüpft die Unschärfen von Ort und Impuls eines Quantenobjekts. Sie legt fest, wie genau beide Größen höchstens zugleich bestimmt sein können. Für den Mindestwert einer Größe setzt man das Gleichheitszeichen.',
  }),
  val({
    key: 'unsch-dv-atom',
    q: 'Ein Elektron befindet sich in einem Atom, seine Ortsunschärfe beträgt 0,10 nm. Wie groß ist die zugehörige Geschwindigkeitsunschärfe mindestens? Gib das Ergebnis in 10⁵ m/s an (h = 6,63·10⁻³⁴ J·s, m_e = 9,11·10⁻³¹ kg, Unschärferelation Δx·Δp ≥ h/(4π)).',
    value: 5.79,
    unit: '10⁵ m/s',
    eps: 0.09,
    why: 'Zuerst ist Δp = h/(4π·Δx) = 5,28·10⁻²⁵ kg·m/s. Mit Δp = m_e·Δv folgt Δv = 5,28·10⁻²⁵ kg·m/s / 9,11·10⁻³¹ kg = 5,79·10⁵ m/s. Die Geschwindigkeit des Elektrons ist also nie genauer festgelegt als auf einige Hundert km/s.',
    fw: 'Aus der Unschärferelation Δx·Δp ≥ h/(4π) folgt zunächst eine Aussage über den Impuls. Bei kleinen Geschwindigkeiten gilt Δp = m·Δv, sodass man daraus die Geschwindigkeitsunschärfe erhält. Bei gleicher Impulsunschärfe ist Δv umso größer, je kleiner die Masse ist.',
  }),
  val({
    key: 'unsch-ekin-einschluss',
    q: 'Ein Elektron ist auf einen Bereich der Breite 0,20 nm eingesperrt. Schätze seine mindestens nötige kinetische Energie ab, indem du Δx = 0,20 nm setzt, die Impulsunschärfe Δp = h/(4π·Δx) bestimmst und E ≈ (Δp)²/(2·m_e) rechnest. Gib das Ergebnis in eV an (h = 6,63·10⁻³⁴ J·s, m_e = 9,11·10⁻³¹ kg, e = 1,602·10⁻¹⁹ C).',
    value: 0.24,
    unit: 'eV',
    eps: 0.006,
    why: 'Δp = 6,63·10⁻³⁴ J·s / (4π · 2,0·10⁻¹⁰ m) = 2,64·10⁻²⁵ kg·m/s. Damit ist E ≈ (2,64·10⁻²⁵ kg·m/s)² / (2 · 9,11·10⁻³¹ kg) = 3,8·10⁻²⁰ J = 0,24 eV. Auch ohne jede Wärmebewegung muss ein eingesperrtes Teilchen also kinetische Energie besitzen.',
    fw: 'Wird ein Teilchen auf einen kleinen Raumbereich beschränkt, ist seine Ortsunschärfe klein und die Impulsunschärfe nach Δx·Δp ≥ h/(4π) mindestens so groß wie ein Grenzwert. Daraus lässt sich eine kinetische Mindestenergie abschätzen. Diese Abschätzung zeigt nur die Größenordnung.',
  }),
  val({
    key: 'unsch-relativ-querimpuls',
    q: 'Elektronen mit der kinetischen Energie 10 eV laufen durch eine Öffnung der Breite 1,0 nm, ihre Ortsunschärfe quer zur Flugrichtung ist damit etwa 1,0 nm. Wie groß ist die Querimpulsunschärfe mindestens im Vergleich zum Gesamtimpuls p der Elektronen? Gib Δp/p in Prozent an (h = 6,63·10⁻³⁴ J·s, m_e = 9,11·10⁻³¹ kg, e = 1,602·10⁻¹⁹ C).',
    value: 3.09,
    unit: '%',
    eps: 0.06,
    why: 'Der Impuls folgt aus E = p²/(2·m_e): p = √(2 · 9,11·10⁻³¹ kg · 10 · 1,602·10⁻¹⁹ J) = 1,71·10⁻²⁴ kg·m/s. Die Querimpulsunschärfe ist Δp = h/(4π · 1,0·10⁻⁹ m) = 5,28·10⁻²⁶ kg·m/s. Damit ist Δp/p = 0,0309, also etwa 3,1 %. Der Strahl wird nach der Öffnung entsprechend aufgefächert.',
    fw: 'Die Impulsunschärfe quer zur Flugrichtung wird durch die Breite der Öffnung festgelegt, die Δx begrenzt. Der Gesamtimpuls eines nichtrelativistischen Teilchens folgt aus der kinetischen Energie über E = p²/(2·m). Das Verhältnis beider Impulse bestimmt, wie stark ein Strahl auffächert.',
  }),
  val({
    key: 'unsch-dx-aus-dp',
    q: 'Ein Elektronenstrahl hat die Impulsunschärfe 1,0·10⁻²⁵ kg·m/s. Wie groß ist die Ortsunschärfe der Elektronen dann mindestens? Gib das Ergebnis in nm an (h = 6,63·10⁻³⁴ J·s, Unschärferelation Δx·Δp ≥ h/(4π)).',
    value: 0.53,
    unit: 'nm',
    eps: 0.008,
    why: 'Aus Δx·Δp ≥ h/(4π) folgt Δx ≥ h/(4π·Δp) = 6,63·10⁻³⁴ J·s / (4π · 1,0·10⁻²⁵ kg·m/s) = 5,3·10⁻¹⁰ m = 0,53 nm. Ein Strahl mit sehr gut bestimmtem Impuls kann also nicht auf einen engeren Bereich begrenzt werden.',
    fw: 'Die Unschärferelation Δx·Δp ≥ h/(4π) lässt sich nach jeder der beiden Unschärfen umstellen. Ist eine Größe vorgegeben, ergibt sich für die andere eine untere Schranke. Wird Δp sehr klein, muss Δx sehr groß werden und umgekehrt.',
  }),
  nl({
    key: 'unsch-nl-impuls',
    q: 'Ein Elektron wird auf verschieden breite Bereiche eingeschränkt. Welche Impulsunschärfe hat es dann mindestens? Trage die Werte in 10⁻²⁵ kg·m/s auf 0,25 genau ein (h = 6,63·10⁻³⁴ J·s, Unschärferelation Δx·Δp ≥ h/(4π)).',
    min: 0,
    max: 3,
    step: 0.5,
    labelEvery: 2,
    snap: 0.25,
    tolerance: 0.1,
    items: [
      { id: 'a', label: '0,21 nm', value: 2.5 },
      { id: 'b', label: '0,35 nm', value: 1.5 },
      { id: 'c', label: '0,42 nm', value: 1.25 },
      { id: 'd', label: '1,05 nm', value: 0.5 },
    ],
    solution: '0,21 nm: 2,5; 0,35 nm: 1,5; 0,42 nm: 1,25; 1,05 nm: 0,5 (jeweils in 10⁻²⁵ kg·m/s, gerundet auf 0,25)',
    why: 'Mit Δp = h/(4π·Δx) = 5,276·10⁻³⁵ kg·m²/s / Δx ergeben sich bei 0,21 nm 2,51·10⁻²⁵ (gerundet 2,5), bei 0,35 nm 1,51·10⁻²⁵ (1,5), bei 0,42 nm 1,26·10⁻²⁵ (1,25) und bei 1,05 nm 0,50·10⁻²⁵ kg·m/s (0,5). Doppelte Breite bedeutet halbierte Mindest-Impulsunschärfe.',
    fw: 'Nach Δx·Δp ≥ h/(4π) sind Mindest-Impulsunschärfe und Ortsunschärfe umgekehrt proportional zueinander. Der Zahlenwert von h/(4π) beträgt rund 5,28·10⁻³⁵ J·s.',
    instruction: 'Ziehe jede Marke auf die passende Stelle der Zahlengeraden (Δp in 10⁻²⁵ kg·m/s).',
  }),
  mc({
    key: 'unsch-mc-messfehler',
    q: 'Ein Schüler sagt: „Die Unschärfe entsteht nur, weil unsere Messgeräte zu ungenau sind.“ Was ist dazu richtig?',
    right: 'Das stimmt nicht: Auch mit idealen Geräten sind Ort und Impuls nie beide beliebig genau festgelegt.',
    wrong: [
      'Das stimmt: Mit genügend genauen Geräten ließen sich Ort und Impuls beide beliebig genau messen.',
      'Das stimmt teilweise: Nur der Impuls ist unscharf, der Ort lässt sich beliebig genau bestimmen.',
      'Das stimmt nicht: Die Unschärfe tritt bei Elektronen auf, bei Photonen dagegen nie.',
    ],
    why: 'Die Unschärferelation ist keine Aussage über die Qualität von Geräten, sondern über die Quantenobjekte selbst: Ort und Impuls lassen sich nicht beide zugleich beliebig scharf festlegen. Sie gilt für alle Quantenobjekte, also auch für Photonen, und würde auch mit perfekten Messgeräten bestehen bleiben.',
    fw: 'Die Unschärferelation Δx·Δp ≥ h/(4π) nennt eine untere Schranke für das Produkt der Unschärfen von Ort und Impuls. Eine Unschärfe ist dabei die Breite der Verteilung, die man bei vielen gleichartigen Messungen findet.',
  }),
  mc({
    key: 'unsch-mc-spalt',
    q: 'Ein Elektronenstrahl läuft durch einen Spalt. Der Spalt wird verengt. Was folgt daraus für die Impulsunschärfe quer zur Flugrichtung?',
    right: 'Sie wächst, deshalb wird das Beugungsbild hinter dem Spalt breiter.',
    wrong: [
      'Sie nimmt ab, deshalb wird das Beugungsbild hinter dem Spalt schmaler.',
      'Sie bleibt gleich, nur die Zahl der durchtretenden Elektronen sinkt.',
      'Sie verschwindet, weil der Ort der Elektronen jetzt genau bekannt ist.',
    ],
    why: 'Ein engerer Spalt legt den Ort quer zur Flugrichtung genauer fest, die Ortsunschärfe Δx wird kleiner. Wegen Δx·Δp ≥ h/(4π) muss die Querimpulsunschärfe wachsen. Die Elektronen werden stärker abgelenkt, das Beugungsbild wird breiter. Die Impulsunschärfe verschwindet nie.',
    fw: 'Ein Spalt der Breite b legt fest, in welchem Bereich quer zur Flugrichtung sich die durchtretenden Quantenobjekte aufhalten können. Die Unschärferelation Δx·Δp ≥ h/(4π) verknüpft Orts- und Impulsunschärfe in derselben Richtung.',
  }),
  mc({
    key: 'unsch-mc-atomstabilitaet',
    q: 'Wie lässt sich mit der Unschärferelation qualitativ verstehen, dass ein Elektron nicht in den Atomkern „fällt“?',
    right: 'Kleinerer Aufenthaltsbereich heißt größere kinetische Energie, ein Gleichgewicht bestimmt die Atomgröße.',
    wrong: [
      'Die Elektronen kreisen so schnell um den Kern, dass dessen Anziehungskraft auf sie nicht mehr wirkt.',
      'Der Kern stößt die Elektronen ab, weil beide Teilchenarten dieselbe elektrische Ladung tragen.',
      'Das Elektron strahlt laufend Energie ab, bis es im Kern ruht und dort dauerhaft stehen bleibt.',
    ],
    why: 'Würde man das Elektron auf einen sehr kleinen Bereich um den Kern einschränken, wäre seine Impulsunschärfe und damit seine kinetische Energie sehr groß. Die elektrische Anziehung senkt die Energie bei kleinerem Radius, die Unschärfe hebt sie. Aus diesem Wechselspiel ergibt sich eine Gleichgewichtsgröße des Atoms.',
    fw: 'Die Unschärferelation Δx·Δp ≥ h/(4π) verknüpft die Unschärfen von Ort und Impuls. Die kinetische Energie eines Teilchens ist E = p²/(2·m), die potenzielle Energie eines Elektrons im Feld des Kerns hängt von seinem Abstand zum Kern ab.',
  }),
  mc({
    key: 'unsch-mc-geltung',
    q: 'Für welche Objekte gilt die Unschärferelation Δx·Δp ≥ h/(4π)?',
    right: 'Für alle Objekte; bei großen Massen ist sie im Alltag jedoch ohne praktische Bedeutung.',
    wrong: [
      'Nur für Elektronen in Atomen, alle anderen Körper haben stets Ort und Impuls scharf.',
      'Nur für Teilchen, die sich schneller als ein Zehntel der Lichtgeschwindigkeit bewegen.',
      'Nur für Photonen, weil Teilchen mit Masse stets einen scharf bestimmten Ort besitzen.',
    ],
    why: 'Die Relation gilt grundsätzlich für jedes Objekt. Für einen Körper mit großer Masse ist die aus ihr folgende Mindest-Geschwindigkeitsunschärfe jedoch winzig, sodass sie im Alltag nicht auffällt. Bei Elektronen in Atomen dagegen bestimmt sie das Verhalten.',
    fw: 'Die Unschärferelation Δx·Δp ≥ h/(4π) verknüpft die Unschärfen von Ort und Impuls eines Objekts. Für Geschwindigkeiten klein gegen die Lichtgeschwindigkeit gilt Δp = m·Δv.',
  }),
  ms({
    key: 'unsch-ms-aussagen',
    q: 'Welche Aussagen zur Unschärferelation Δx·Δp ≥ h/(4π) sind richtig?',
    right: [
      'Eine kleine Ortsunschärfe erzwingt eine große Impulsunschärfe.',
      'Die Relation gilt für alle Quantenobjekte, also auch für Photonen.',
      'Sie beschreibt eine prinzipielle Grenze und keine Eigenschaft eines Messgeräts.',
    ],
    wrong: [
      'Sie besagt, dass sich der Ort eines Elektrons überhaupt nicht messen lässt.',
      'Sie gilt nur für sehr schnelle Teilchen mit hoher Energie.',
      'Sie verschwindet, wenn man Ort und Impuls nacheinander statt gleichzeitig misst.',
    ],
    why: 'Ort und Impuls lassen sich einzeln jeweils beliebig genau bestimmen, aber nicht beide zugleich: Ihre Unschärfen haben ein Produkt von mindestens h/(4π). Die Relation ist ein Naturgesetz für alle Quantenobjekte und gilt unabhängig von Messreihenfolge und Gerät.',
    fw: 'Die Unschärfen von Ort und Impuls beschreiben die Breite der Verteilungen, die man bei vielen gleichartigen Messungen findet. Die Relation Δx·Δp ≥ h/(4π) nennt eine untere Schranke für das Produkt dieser Breiten.',
  }),
  pm({
    key: 'unsch-pm-folgerungen',
    q: 'Ordne jeder Situation die Folgerung aus Δx·Δp ≥ h/(4π) zu.',
    pairs: [
      ['Die Ortsunschärfe wird halbiert.', 'Die Mindest-Impulsunschärfe verdoppelt sich.'],
      ['Ein Elektron statt eines schwereren Teilchens, gleiche Ortsunschärfe.', 'Die Mindest-Geschwindigkeitsunschärfe ist deutlich größer.'],
      ['Die Impulsunschärfe wird sehr klein.', 'Die Ortsunschärfe muss sehr groß werden.'],
      ['Das Produkt erreicht gerade den Wert h/(4π).', 'Der kleinste mögliche Wert des Produkts ist erreicht.'],
    ],
    why: 'Weil das Produkt mindestens h/(4π) betragen muss, sind Δx und Δp umgekehrt zueinander begrenzt. Bei gleichem Δp ist Δv = Δp/m umso größer, je kleiner die Masse ist.',
    fw: 'Die Unschärfen von Ort und Impuls sind über eine Ungleichung verbunden, die ihr Produkt von unten begrenzt. Für Geschwindigkeiten klein gegen die Lichtgeschwindigkeit gilt Δp = m·Δv.',
  }),
  ce({
    key: 'unsch-ce-folgen',
    q: 'Ordne jeder Ausgangssituation die Folge zu, die sich aus der Unschärferelation ergibt.',
    pairs: [
      ['Ein Elektronenstrahl passiert einen sehr engen Spalt.', 'Der Strahl wird hinter dem Spalt stark aufgefächert.'],
      ['Ein Elektron wird auf einen sehr kleinen Raumbereich eingesperrt.', 'Es besitzt zwangsläufig eine hohe kinetische Energie.'],
      ['Ein Elektron soll einen scharf bestimmten Impuls haben.', 'Sein Aufenthaltsort ist weit ausgedehnt.'],
      ['Ein Staubkorn wird bei gleicher Ortsunschärfe betrachtet.', 'Seine Mindest-Geschwindigkeitsunschärfe ist wegen der großen Masse winzig.'],
    ],
    why: 'Je genauer der Ort festgelegt wird (enger Spalt, kleiner Raumbereich), desto größer die Impulsunschärfe. Ein scharfer Impuls bedeutet einen ausgedehnten Ort. Bei großer Masse ergibt Δv = Δp/m einen vernachlässigbaren Wert.',
    fw: 'Die Unschärferelation Δx·Δp ≥ h/(4π) verknüpft Ort und Impuls. Für Geschwindigkeiten klein gegen die Lichtgeschwindigkeit gilt Δp = m·Δv, für die kinetische Energie E = p²/(2·m).',
    leftTitle: 'Situation',
    rightTitle: 'Folge',
  }),
  srt({
    key: 'unsch-sort-impuls',
    q: 'Ein Teilchen ist jeweils auf den angegebenen Bereich beschränkt. Ordne die Fälle nach der mindestens nötigen Impulsunschärfe, beginnend mit der kleinsten.',
    inOrder: [
      'Elektron in einer Struktur der Größe 1 µm',
      'Elektron in einem Molekül der Größe 1 nm',
      'Elektron in einem Atom der Größe 0,1 nm',
      'Teilchen in einem Atomkern der Größe 10 fm',
    ],
    why: 'Die Mindest-Impulsunschärfe ist Δp = h/(4π·Δx) und wächst, je kleiner der Bereich ist. Die Reihenfolge nach wachsender Impulsunschärfe entspricht damit der Reihenfolge nach schrumpfender Größe: 1 µm, 1 nm, 0,1 nm, 10 fm.',
    fw: 'Nach Δx·Δp ≥ h/(4π) lässt sich zu jeder Ortsunschärfe eine Mindest-Impulsunschärfe angeben. Für den Vergleich verschiedener Größenordnungen genügt es, die Zehnerpotenzen der Bereiche zu betrachten.',
  }),
)

// ─── ph-j12gk-lb3-grenze: klassische Grenzen, Korrespondenz ───────────────────

const grenze: Topic['generate'] = mixedVariants(
  val({
    key: 'grenze-staubkorn-dv',
    q: 'Ein Staubkorn der Masse 1,0·10⁻⁹ kg hat die Ortsunschärfe 1,0 µm. Wie groß ist seine Geschwindigkeitsunschärfe mindestens? Gib das Ergebnis in 10⁻²⁰ m/s an (h = 6,63·10⁻³⁴ J·s, Unschärferelation Δx·Δp ≥ h/(4π)).',
    value: 5.28,
    unit: '10⁻²⁰ m/s',
    eps: 0.08,
    why: 'Es gilt Δp = h/(4π·Δx) = 6,63·10⁻³⁴ J·s / (4π · 1,0·10⁻⁶ m) = 5,28·10⁻²⁹ kg·m/s. Mit Δp = m·Δv folgt Δv = 5,28·10⁻²⁹ kg·m/s / 1,0·10⁻⁹ kg = 5,28·10⁻²⁰ m/s. Das ist unvorstellbar wenig und liegt weit unter allem, was sich messen ließe: Die Unschärfe spielt für das Staubkorn keine Rolle.',
    fw: 'Auch für große Körper gilt die Unschärferelation Δx·Δp ≥ h/(4π). Mit Δp = m·Δv erhält man daraus eine Mindest-Geschwindigkeitsunschärfe, die man mit der Größenordnung alltäglicher Geschwindigkeiten vergleichen kann.',
  }),
  val({
    key: 'grenze-ball-dv',
    q: 'Ein Fußball der Masse 0,43 kg wird auf 1,0 mm genau lokalisiert. Wie groß ist die Geschwindigkeitsunschärfe mindestens? Gib das Ergebnis in 10⁻³¹ m/s an (h = 6,63·10⁻³⁴ J·s, Unschärferelation Δx·Δp ≥ h/(4π)).',
    value: 1.23,
    unit: '10⁻³¹ m/s',
    eps: 0.02,
    why: 'Δp = h/(4π·Δx) = 6,63·10⁻³⁴ J·s / (4π · 1,0·10⁻³ m) = 5,28·10⁻³² kg·m/s. Dann ist Δv = Δp/m = 5,28·10⁻³² kg·m/s / 0,43 kg = 1,23·10⁻³¹ m/s. Selbst ein Vergleich mit einer langsamen Schneckengeschwindigkeit von rund 10⁻³ m/s zeigt: Der Unterschied beträgt 28 Größenordnungen.',
    fw: 'Die Unschärferelation Δx·Δp ≥ h/(4π) legt eine Untergrenze für die Impulsunschärfe fest. Bei großer Masse bedeutet derselbe Impuls nur eine winzige Geschwindigkeitsänderung, denn es gilt Δp = m·Δv.',
  }),
  val({
    key: 'grenze-tennisball-lambda',
    q: 'Ein Tennisball der Masse 57 g fliegt mit 30 m/s. Welche de-Broglie-Wellenlänge gehört zu ihm? Gib das Ergebnis in 10⁻³⁴ m an (h = 6,63·10⁻³⁴ J·s).',
    value: 3.88,
    unit: '10⁻³⁴ m',
    eps: 0.06,
    why: 'Der Impuls beträgt p = m·v = 0,057 kg · 30 m/s = 1,71 kg·m/s. Damit ist λ = h/p = 6,63·10⁻³⁴ J·s / 1,71 kg·m/s = 3,88·10⁻³⁴ m. Das ist rund 10¹⁹-mal kleiner als ein Atomkern: Keine Öffnung der Welt ist so klein, dass der Ball Beugung zeigen könnte.',
    fw: 'Jedem bewegten Objekt mit dem Impuls p lässt sich die Wellenlänge λ = h/p zuordnen. Wegen des winzigen Wertes von h wird diese Wellenlänge für große Massen und Geschwindigkeiten außerordentlich klein.',
  }),
  val({
    key: 'grenze-pendel-quanten',
    q: 'Ein Pendelkörper der Masse 1,0 kg wird um 10 cm angehoben und losgelassen (g = 9,81 m/s²). Das Pendel schwingt mit der Frequenz 0,50 Hz. Die Schwingungsenergie ist ein Vielfaches des Energieportionswerts h·f. Wie viele Portionen h·f enthält die Energie ungefähr? Gib das Ergebnis in 10³³ an (h = 6,63·10⁻³⁴ J·s).',
    value: 2.96,
    unit: '10³³',
    eps: 0.045,
    why: 'Die Schwingungsenergie ist die Hubarbeit E = m·g·Δs = 1,0 kg · 9,81 m/s² · 0,10 m = 0,981 J. Eine Portion beträgt h·f = 6,63·10⁻³⁴ J·s · 0,50 Hz = 3,3·10⁻³⁴ J. Also ist die Zahl der Portionen n = 0,981 J / 3,3·10⁻³⁴ J ≈ 2,96·10³³. Eine Änderung um eine einzige Portion ist nicht feststellbar.',
    fw: 'Nach der Quantenphysik kann ein schwingendes System seine Energie nur in Portionen der Größe h·f aufnehmen oder abgeben. Wie spürbar das ist, zeigt der Vergleich der Portion mit der gesamten Energie des Systems. Die Hubarbeit im Schwerefeld ist E = m·g·Δs mit der Hubhöhe Δs.',
  }),
  val({
    key: 'grenze-ukw-photonen',
    q: 'Ein UKW-Sender strahlt bei der Frequenz 100 MHz die Leistung 10 kW ab. Wie viele Photonen sendet er pro Sekunde aus? Gib das Ergebnis in 10²⁹ pro Sekunde an (h = 6,63·10⁻³⁴ J·s).',
    value: 1.51,
    unit: '10²⁹ pro s',
    eps: 0.025,
    why: 'Ein Photon dieser Frequenz hat die Energie h·f = 6,63·10⁻³⁴ J·s · 1,00·10⁸ Hz = 6,63·10⁻²⁶ J. Pro Sekunde werden 10 kW · 1 s = 1,0·10⁴ J abgestrahlt. Also ist N/t = 1,0·10⁴ J / 6,63·10⁻²⁶ J ≈ 1,51·10²⁹ pro Sekunde. Bei dieser Menge ist ein einzelnes Photon nicht mehr bemerkbar, das Feld wirkt klassisch.',
    fw: 'Die Zahl der Photonen pro Sekunde ergibt sich aus der abgestrahlten Leistung geteilt durch die Energie eines Photons E = h·f. Sind es sehr viele, geht die Körnigkeit des Lichts in der Beschreibung als kontinuierliche Welle unter.',
  }),
  nl({
    key: 'grenze-nl-exponent',
    q: 'Jedem der vier Objekte gehört nach λ = h/p eine de-Broglie-Wellenlänge. Schreibe sie als a·10ⁿ m mit 1 ≤ a < 10 und trage den Exponenten n ein. Radler: 80 kg bei 5 m/s. Kugel: 5 g bei 10 m/s. Staub: 1,0·10⁻⁹ kg bei 4 mm/s. Neutron: 1,675·10⁻²⁷ kg bei 2000 m/s (h = 6,63·10⁻³⁴ J·s).',
    min: -39,
    max: -4,
    step: 5,
    labelEvery: 1,
    snap: 1,
    items: [
      { id: 'a', label: 'Radler', value: -36 },
      { id: 'b', label: 'Kugel', value: -32 },
      { id: 'c', label: 'Staub', value: -22 },
      { id: 'd', label: 'Neutron', value: -10 },
    ],
    solution: 'Radler: n = −36; Kugel: n = −32; Staub: n = −22; Neutron: n = −10',
    why: 'Radler: p = 400 kg·m/s, λ = 1,7·10⁻³⁶ m. Kugel: p = 0,05 kg·m/s, λ = 1,3·10⁻³² m. Staub: p = 4,0·10⁻¹² kg·m/s, λ = 1,7·10⁻²² m. Neutron: p = 3,35·10⁻²⁴ kg·m/s, λ = 2,0·10⁻¹⁰ m, ungefähr eine Atomabmessung. Nur beim Neutron ist die Wellenlänge mit atomaren Abständen vergleichbar.',
    fw: 'Die Wellenlänge eines Objekts ist λ = h/p mit dem Impuls p = m·v. Für Vergleiche genügt oft die Größenordnung, also der Exponent der Zehnerpotenz. Wellenwirkungen sind zu erwarten, wenn λ mit den Abmessungen der beteiligten Strukturen vergleichbar ist.',
    instruction: 'Ziehe jede Marke auf den passenden Exponenten n der Zehnerpotenz (Wellenlänge = 10ⁿ m).',
  }),
  mc({
    key: 'grenze-mc-korrespondenz',
    q: 'Was besagt das Korrespondenzprinzip für das Verhältnis von Quantenphysik und klassischer Physik?',
    right: 'Für große Systeme geht die Quantenphysik in die klassischen Ergebnisse über, beide stimmen dort überein.',
    wrong: [
      'Die Quantenphysik ersetzt die klassische Physik vollständig, deren Gesetze gelten nirgends mehr.',
      'Klassische Physik und Quantenphysik gelten in getrennten Bereichen und lassen sich nicht ineinander überführen.',
      'Die klassische Physik gilt nur für Licht, die Quantenphysik nur für Materie, deshalb ergänzen sie sich.',
    ],
    why: 'Eine umfassendere Theorie muss dort, wo die ältere gut bestätigt ist, deren Ergebnisse wiedergeben. Für große Massen, große Energien im Vergleich zu h·f oder große Photonenzahlen gehen die quantenphysikalischen Aussagen in die der klassischen Physik über. Deshalb bleibt die klassische Mechanik im Alltag richtig.',
    fw: 'Die klassische Physik beschreibt Vorgänge im Alltag seit Jahrhunderten zuverlässig. Die Quantenphysik wurde entwickelt, um Beobachtungen an Atomen, Licht und Elektronen zu erklären, die sich klassisch nicht deuten lassen.',
  }),
  mc({
    key: 'grenze-mc-beugung',
    q: 'Warum beobachtet man bei einem Fußball, der durch ein Tor fliegt, keine Beugung?',
    right: 'Seine de-Broglie-Wellenlänge ist unvorstellbar viel kleiner als die Öffnung, durch die er fliegt.',
    wrong: [
      'Ein Ball hat Ruhemasse, und Objekte mit Ruhemasse zeigen grundsätzlich nie Wellenverhalten.',
      'Ein Fußball ist viel zu langsam, um überhaupt eine Wellenlänge zugeordnet zu bekommen.',
      'Die Luftreibung dämpft die Beugung so stark, dass sie nicht mehr messbar ist.',
    ],
    why: 'Auch dem Ball ist eine Wellenlänge λ = h/p zuordenbar, sie liegt aber bei etwa 10⁻³⁴ m. Beugung wäre nur zu erwarten, wenn die Öffnung von vergleichbarer Größenordnung wäre. Gegenüber dem Tor ist sie verschwindend klein, daher fliegt der Ball geradlinig durch.',
    fw: 'Jedes bewegte Objekt mit Impuls p lässt sich mit einer Wellenlänge λ = h/p beschreiben. Beugungserscheinungen kennt man von Wasser- und Lichtwellen aus Versuchen mit Spalten und Hindernissen.',
  }),
  mc({
    key: 'grenze-mc-bedingung',
    q: 'Unter welcher Bedingung darf man Quanteneffekte vernachlässigen und mit klassischer Physik rechnen?',
    right: 'Wenn die de-Broglie-Wellenlänge sehr klein gegenüber allen Abmessungen im Versuch ist.',
    wrong: [
      'Wenn die Objekte sehr schnell sind, unabhängig von ihrer Masse und ihrer Umgebung.',
      'Wenn die Objekte sehr heiß sind, weil dann alle Quantenzustände gleich besetzt sind.',
      'Wenn man mit Photonen statt mit Teilchen arbeitet, da Licht grundsätzlich klassisch ist.',
    ],
    why: 'Entscheidend ist der Vergleich der Wellenlänge mit den Abmessungen des Versuchs, im Alltag ist sie unmessbar klein. Schnelle Objekte großer Masse haben ebenfalls kurze Wellenlängen, doch ein schnelles Elektron kann dennoch Quanteneffekte zeigen. Auch Photonen verhalten sich bei einzelnem Nachweis quantenhaft.',
    fw: 'Quantenphysikalische Effekte zeigen sich in der Wellenlänge, in Energieportionen oder in kleinen Photonenzahlen. Welche davon im Einzelfall wichtig ist, muss man an den konkreten Größen prüfen.',
  }),
  mc({
    key: 'grenze-mc-pendel',
    q: 'Warum merkt man beim schwingenden Pendel nichts davon, dass seine Energie in Portionen h·f aufgenommen wird?',
    right: 'Eine Portion h·f ist gegenüber der Gesamtenergie so winzig, dass man die Stufung nicht auflöst.',
    wrong: [
      'Beim Pendel gilt h·f nicht, weil Körper mit Ruhemasse keine Energieportionen aufnehmen können.',
      'Die Reibung im Aufhängepunkt gleicht die Stufung ständig aus und glättet die Schwingungsenergie.',
      'Die Frequenz des Pendels ist so klein, dass überhaupt keine Energie aufgenommen werden kann.',
    ],
    why: 'Die Energie wird tatsächlich in Portionen h·f aufgenommen, die Zahl der Portionen ist beim Pendel aber von der Größenordnung 10³³. Eine Änderung um eine Portion ist weder messbar noch spürbar, die Energie wirkt kontinuierlich: der Übergang zur klassischen Beschreibung.',
    fw: 'Nach der Quantenphysik nimmt ein schwingendes System Energie in Portionen der Größe h·f auf. Dabei ist h = 6,63·10⁻³⁴ J·s das plancksche Wirkungsquantum und f die Frequenz der Schwingung.',
  }),
  ms({
    key: 'grenze-ms-klassisch',
    q: 'Bei welchen Vorgängen reicht die klassische Beschreibung ohne Quantenphysik aus?',
    right: [
      'Flugbahn eines Satelliten um die Erde',
      'Schwingung eines Fadenpendels mit einem Körper von 1 kg Masse',
      'Ausbreitung der Wellen eines starken UKW-Senders',
    ],
    wrong: [
      'Beugung von Elektronen an einem Kristallgitter',
      'Photoeffekt an einer Metalloberfläche bei schwachem Licht',
      'Nachweis einzelner Photonen mit einem Detektor in Zählbetrieb',
    ],
    why: 'Satellit und Pendel haben unvorstellbar kleine Wellenlängen und enthalten sehr viele Energieportionen. Der Sender strahlt so viele Photonen pro Sekunde ab, dass man das Feld klassisch beschreiben darf. Elektronenbeugung, Photoeffekt und Einzelphotonennachweis lassen sich dagegen nur quantenphysikalisch deuten.',
    fw: 'Quantenphysikalische Größen sind die de-Broglie-Wellenlänge λ = h/p, die Energieportion h·f, die Unschärfe Δx·Δp ≥ h/(4π) und die Zahl der Photonen pro Sekunde N/t = P/(h·f). Man vergleicht sie mit den Größen des betrachteten Systems.',
  }),
  pm({
    key: 'grenze-pm-bereiche',
    q: 'Ordne jeder Situation die passende Einordnung zu.',
    pairs: [
      ['Elektron in der Atomhülle (Bereich 10⁻¹⁰ m)', 'Quantenphysik nötig: Wellenlänge vergleichbar mit der Größe des Bereichs'],
      ['Fußball im Flug', 'Klassisch beschreibbar: Wellenlänge unvorstellbar klein'],
      ['UKW-Sender mit 10 kW Leistung', 'Klassisches Feld: unvorstellbar viele Photonen pro Sekunde'],
      ['Detektor für einzelne Photonen bei schwächstem Licht', 'Quantenphysik nötig: einzelne Photonen werden gezählt'],
    ],
    why: 'Entscheidend ist der Vergleich: Beim Elektron im Atom liegen Wellenlänge und Bereichsgröße in derselben Größenordnung. Beim Fußball und beim Sender sind Wellenlänge bzw. Photonenenergie gegenüber den Größen des Systems verschwindend klein. Bei schwächstem Licht tritt die Körnigkeit des Lichts hervor.',
    fw: 'Quantenphysikalische Größen sind die Wellenlänge λ = h/p, die Energieportion h·f und die Zahl der Photonen pro Sekunde N/t = P/(h·f). Man vergleicht sie mit den Abmessungen und Energien des betrachteten Systems.',
  }),
  ce({
    key: 'grenze-ce-aenderungen',
    q: 'Ordne jeder Änderung die Folge für die Beobachtbarkeit von Quanteneffekten zu.',
    pairs: [
      ['Die Masse eines Objekts wird bei gleicher Geschwindigkeit vergrößert.', 'Seine Wellenlänge sinkt, Welleneffekte sind schwerer zu beobachten.'],
      ['Die Geschwindigkeit eines Elektrons wird stark verringert.', 'Seine Wellenlänge wächst, Beugung wird leichter beobachtbar.'],
      ['Die Zahl der Photonen eines Lichtbündels steigt stark an.', 'Die Körnigkeit ist nicht mehr zu erkennen, das Licht wirkt wie eine glatte Welle.'],
      ['Der Spalt wird sehr breit gegenüber der Wellenlänge.', 'Es gibt keine erkennbare Beugung, die Ausbreitung ist geradlinig.'],
    ],
    why: 'Wegen λ = h/(m·v) sinkt die Wellenlänge mit wachsender Masse und Geschwindigkeit und wächst bei kleiner Geschwindigkeit. Eine sehr große Photonenzahl lässt die Körnigkeit verschwinden. Ist die Öffnung viel größer als die Wellenlänge, bleibt die Beugung unbemerkbar.',
    fw: 'Die Wellenlänge eines Objekts ist λ = h/p mit p = m·v. Quanteneffekte treten hervor, wenn Wellenlänge, Energieportion oder Photonenzahl mit den Größen des Systems vergleichbar sind.',
    leftTitle: 'Änderung',
    rightTitle: 'Folge',
  }),
  srt({
    key: 'grenze-sort-photonenzahl',
    q: 'Vier Sender strahlen jeweils im Dauerbetrieb ab. Ordne sie nach der Zahl der Photonen, die sie pro Sekunde aussenden, beginnend mit der kleinsten.',
    inOrder: [
      'LED-Taschenlampe, 1 W Lichtleistung bei 550 nm',
      'Mobilfunkgerät, 1 W bei 900 MHz',
      'UKW-Sender, 10 kW bei 100 MHz',
      'Mittelwellensender, 100 kW bei 1 MHz',
    ],
    why: 'Die Zahl der Photonen pro Sekunde ist N/t = P/(h·f). Die LED-Taschenlampe sendet etwa 3·10¹⁸, das Mobilfunkgerät etwa 10²⁴, der UKW-Sender etwa 10²⁹ und der Mittelwellensender etwa 10³² Photonen pro Sekunde. Mit sinkender Frequenz und steigender Leistung wächst die Photonenzahl.',
    fw: 'Die Zahl der Photonen pro Sekunde ergibt sich aus der Leistung geteilt durch die Photonenenergie h·f. Zum Vergleichen genügt es, die Größenordnungen der Leistung und der Frequenz zu betrachten.',
  }),
)

// ─── ph-j12gk-lb3-debroglie: λ = h/p, Elektronenbeugung ───────────────────────

const debroglie: Topic['generate'] = mixedVariants(
  val({
    key: 'dbr-lambda-150v',
    q: 'Elektronen werden aus der Ruhe durch die Spannung 150 V beschleunigt. Welche de-Broglie-Wellenlänge haben sie danach? Rechne nichtrelativistisch und gib das Ergebnis in pm an (h = 6,63·10⁻³⁴ J·s, m_e = 9,11·10⁻³¹ kg, e = 1,602·10⁻¹⁹ C).',
    value: 100,
    unit: 'pm',
    eps: 1.5,
    why: 'Aus e·U = p²/(2·m_e) folgt p = √(2·m_e·e·U) = √(2 · 9,11·10⁻³¹ kg · 1,602·10⁻¹⁹ C · 150 V) = 6,62·10⁻²⁴ kg·m/s. Damit ist λ = h/p = 6,63·10⁻³⁴ J·s / 6,62·10⁻²⁴ kg·m/s = 1,00·10⁻¹⁰ m = 100 pm. Das ist von der Größenordnung eines Atomabstands.',
    fw: 'Ein Teilchen mit dem Impuls p hat die de-Broglie-Wellenlänge λ = h/p. Wird ein Elektron aus der Ruhe durch die Spannung U beschleunigt, gilt nichtrelativistisch e·U = p²/(2·m_e). Daraus lässt sich der Impuls und damit die Wellenlänge bestimmen.',
  }),
  nl({
    key: 'dbr-nl-spannungen',
    q: 'Elektronen werden aus der Ruhe durch die jeweils angegebene Spannung beschleunigt. Welche de-Broglie-Wellenlänge haben sie? Trage die Werte in pm auf 5 pm genau ein (h = 6,63·10⁻³⁴ J·s, m_e = 9,11·10⁻³¹ kg, e = 1,602·10⁻¹⁹ C).',
    min: 0,
    max: 300,
    step: 50,
    labelEvery: 1,
    snap: 5,
    tolerance: 5,
    items: [
      { id: 'a', label: '25 V', value: 245 },
      { id: 'b', label: '100 V', value: 125 },
      { id: 'c', label: '400 V', value: 60 },
      { id: 'd', label: '900 V', value: 40 },
    ],
    solution: '25 V: 245 pm; 100 V: 125 pm; 400 V: 60 pm; 900 V: 40 pm (gerundet)',
    why: 'Aus λ = h/√(2·m_e·e·U) ergibt sich λ ≈ 1226 pm/√(U/V): bei 25 V etwa 245 pm, bei 100 V etwa 123 pm, bei 400 V etwa 61 pm und bei 900 V etwa 41 pm. Vervierfacht man die Spannung, halbiert sich die Wellenlänge, weil λ proportional zu 1/√U ist.',
    fw: 'Die Wellenlänge beschleunigter Elektronen folgt aus λ = h/p mit p = √(2·m_e·e·U). Sie nimmt mit wachsender Beschleunigungsspannung ab, und zwar nicht linear, sondern mit der Wurzel der Spannung im Nenner.',
    instruction: 'Ziehe jede Marke auf die passende Stelle der Zahlengeraden (Wellenlänge in pm).',
  }),
  val({
    key: 'dbr-neutron-thermisch',
    q: 'Thermische Neutronen (Masse 1,675·10⁻²⁷ kg) bewegen sich mit 2200 m/s. Welche de-Broglie-Wellenlänge haben sie? Gib das Ergebnis in pm an (h = 6,63·10⁻³⁴ J·s).',
    value: 180,
    unit: 'pm',
    eps: 2.7,
    why: 'Der Impuls beträgt p = m·v = 1,675·10⁻²⁷ kg · 2200 m/s = 3,69·10⁻²⁴ kg·m/s. Damit ist λ = h/p = 6,63·10⁻³⁴ J·s / 3,69·10⁻²⁴ kg·m/s = 1,80·10⁻¹⁰ m = 180 pm. Das passt zu Gitterabständen in Kristallen, deshalb lassen sich Neutronen zur Strukturuntersuchung nutzen.',
    fw: 'Die de-Broglie-Beziehung λ = h/p gilt für alle Teilchen, nicht nur für Elektronen. Bei gleicher Geschwindigkeit ist die Wellenlänge umso kleiner, je größer die Masse ist. Neutronen sind ungeladen und werden deshalb nicht durch Spannungen, sondern in Reaktoren verlangsamt.',
  }),
  val({
    key: 'dbr-bragg-graphit',
    q: 'Elektronen mit der Beschleunigungsspannung 4,0 kV treffen auf eine dünne Graphitschicht, deren Netzebenen den Abstand d = 0,213 nm haben. Unter welchem Glanzwinkel θ tritt die Reflexion erster Ordnung auf (Bragg-Bedingung 2·d·sin θ = λ)? Gib das Ergebnis in Grad an (h = 6,63·10⁻³⁴ J·s, m_e = 9,11·10⁻³¹ kg, e = 1,602·10⁻¹⁹ C).',
    value: 2.61,
    unit: '°',
    eps: 0.04,
    why: 'Zuerst die Wellenlänge: p = √(2 · 9,11·10⁻³¹ kg · 1,602·10⁻¹⁹ C · 4000 V) = 3,42·10⁻²³ kg·m/s, also λ = h/p = 1,94·10⁻¹¹ m = 19,4 pm. Dann sin θ = λ/(2·d) = 19,4 pm / 426 pm = 0,0455 und θ = 2,61°. Die Beugungsringe auf dem Schirm gehören zum doppelten Winkel 2θ.',
    fw: 'Elektronen werden an den Netzebenen eines Kristalls wie Wellen reflektiert. Konstruktive Interferenz tritt auf, wenn die Bragg-Bedingung 2·d·sin θ = n·λ erfüllt ist. Die Wellenlänge der Elektronen folgt aus ihrer Beschleunigungsspannung über λ = h/p.',
  }),
  volt({
    key: 'dbr-volt-set-elektronen',
    mode: 'set',
    q: 'Elektronen sollen aus der Ruhe auf die de-Broglie-Wellenlänge 0,20 nm beschleunigt werden. Stelle am Voltmeter die dafür nötige Beschleunigungsspannung ein (h = 6,63·10⁻³⁴ J·s, m_e = 9,11·10⁻³¹ kg, e = 1,602·10⁻¹⁹ C).',
    max: 50,
    majorStep: 10,
    minorStep: 2.5,
    value: 37.5,
    why: 'Mit λ = h/p ist p = h/λ = 6,63·10⁻³⁴ J·s / 2,0·10⁻¹⁰ m = 3,32·10⁻²⁴ kg·m/s. Aus e·U = p²/(2·m_e) folgt U = p²/(2·m_e·e) = 37,7 V. Der nächste Strich der Skala liegt bei 37,5 V.',
    fw: 'Die Wellenlänge bestimmt den Impuls über p = h/λ. Beim Beschleunigen aus der Ruhe gilt nichtrelativistisch e·U = p²/(2·m_e), die Spannung folgt also aus dem Quadrat des Impulses.',
  }),
  val({
    key: 'dbr-c60-molekuel',
    q: 'Ein C₆₀-Molekül (Masse 720 u, mit u = 1,661·10⁻²⁷ kg) fliegt mit 220 m/s auf ein Beugungsgitter. Welche de-Broglie-Wellenlänge hat es? Gib das Ergebnis in pm an (h = 6,63·10⁻³⁴ J·s).',
    value: 2.52,
    unit: 'pm',
    eps: 0.04,
    why: 'Die Masse ist m = 720 · 1,661·10⁻²⁷ kg = 1,196·10⁻²⁴ kg. Der Impuls beträgt p = m·v = 2,63·10⁻²² kg·m/s. Damit ist λ = h/p = 6,63·10⁻³⁴ J·s / 2,63·10⁻²² kg·m/s = 2,52·10⁻¹² m = 2,52 pm. Sie ist viel kleiner als das Molekül selbst, trotzdem wurde Interferenz solcher Moleküle nachgewiesen.',
    fw: 'Die Wellenlänge λ = h/p gilt auch für große Moleküle. Wegen der großen Masse ist sie klein, deshalb braucht man sehr feine Gitter und sehr langsame Moleküle, um Beugung beobachten zu können.',
  }),
  mc({
    key: 'dbr-mc-elektronenbeugung',
    q: 'Auf einem Schirm hinter einer dünnen Graphitschicht erscheinen helle Ringe, wenn ein Elektronenstrahl hindurchtritt. Was zeigt dieses Ergebnis?',
    right: 'Elektronen werden an den Netzebenen wie Wellen gebeugt und interferieren dabei.',
    wrong: [
      'Elektronen werden an den Kohlenstoffkernen wie Kugeln gestreut und erzeugen so die Ringe.',
      'Die Graphitschicht leuchtet unter Elektronenbeschuss und sendet dabei Ringe aus Licht aus.',
      'Die Elektronen laden die Schicht auf und werden von ihr gleichmäßig in alle Richtungen abgestoßen.',
    ],
    why: 'Das Ringmuster entsteht wie bei Röntgenstrahlen durch Beugung und Interferenz an den Netzebenen der winzigen Kristalle in der Schicht. Dass Elektronen so etwas zeigen, belegt ihren Wellenaspekt. Würden sie nur wie Kugeln gestreut, ergäbe sich keine Folge scharfer Ringe.',
    fw: 'Beugung und Interferenz kennt man von Wasserwellen, Licht und Röntgenstrahlung. Graphit besteht aus Kristallen, in denen die Atome in regelmäßigen Netzebenen angeordnet sind.',
  }),
  mc({
    key: 'dbr-mc-mikroskop',
    q: 'Warum erreicht ein Elektronenmikroskop eine viel bessere Auflösung als ein Lichtmikroskop?',
    right: 'Die de-Broglie-Wellenlänge schneller Elektronen ist viel kleiner als die des sichtbaren Lichts.',
    wrong: [
      'Elektronen sind kleiner als Photonen und kommen deshalb an Strukturen besser heran.',
      'Elektronen tragen mehr Energie als Photonen und durchleuchten daher jede Probe vollständig.',
      'Elektronen bewegen sich schneller als das Licht und erfassen die Probe in kürzerer Zeit.',
    ],
    why: 'Wie fein sich Strukturen auflösen lassen, hängt von der Wellenlänge ab. Beschleunigte Elektronen erreichen Wellenlängen von wenigen Pikometern bis Nanometern, sichtbares Licht liegt bei 400 bis 700 nm. Die Geschwindigkeit der Elektronen ist stets kleiner als die des Lichts.',
    fw: 'Ein Elektronenmikroskop arbeitet mit Elektronen, die durch Spannungen von einigen 10 kV bis über 100 kV beschleunigt und durch elektrische und magnetische Felder gebündelt werden. Sichtbares Licht hat Wellenlängen von etwa 400 nm bis 700 nm.',
  }),
  mc({
    key: 'dbr-mc-proportional',
    q: 'Der Impuls eines Teilchens wird verdreifacht. Wie ändert sich seine de-Broglie-Wellenlänge?',
    right: 'Sie wird auf ein Drittel verkleinert.',
    wrong: [
      'Sie wird dreimal so groß.',
      'Sie wird neunmal so groß.',
      'Sie bleibt gleich, nur die Frequenz ändert sich.',
    ],
    why: 'Wegen λ = h/p sind Wellenlänge und Impuls umgekehrt proportional. Bei dreifachem Impuls ergibt sich ein Drittel der Wellenlänge.',
    fw: 'Die de-Broglie-Wellenlänge ist durch λ = h/p mit dem planckschen Wirkungsquantum h gegeben. Wird nur der Impuls verändert, ändert sich allein die Wellenlänge.',
  }),
  ms({
    key: 'dbr-ms-neutronen',
    q: 'Welche Aussagen zur Beugung von Neutronen und Elektronen an Kristallen sind richtig?',
    right: [
      'Beugung tritt auf, wenn die Wellenlänge von der Größenordnung des Netzebenenabstands ist.',
      'Bei gleicher Geschwindigkeit hat das Neutron die kleinere Wellenlänge als das Elektron.',
      'Das Beugungsbild von Teilchen und das von Röntgenstrahlung lassen sich mit derselben Bragg-Bedingung deuten.',
    ],
    wrong: [
      'Neutronen werden nie gebeugt, da sie keine elektrische Ladung tragen.',
      'Bei gleicher Geschwindigkeit hat das Elektron die kleinere Wellenlänge als das Neutron.',
      'Die Beugung hängt nur vom Material des Kristalls ab, nicht von der Teilchenart.',
    ],
    why: 'Neutronen zeigen Beugung, weil auch ihnen eine Wellenlänge zukommt. Bei gleicher Geschwindigkeit ist λ = h/(m·v) für das schwerere Neutron kleiner. Die Bragg-Bedingung gilt für jede Wellenstrahlung, solange die Wellenlänge zum Netzebenenabstand passt.',
    fw: 'Bei der Beugung an Kristallen wirken die Netzebenen mit dem Abstand d wie Reflexionsflächen (Bragg-Bedingung 2·d·sin θ = n·λ). Die Wellenlänge von Teilchen folgt aus λ = h/p mit p = m·v.',
  }),
  ce({
    key: 'dbr-ce-aenderungen',
    q: 'Bei einem Elektronenbeugungsversuch an Graphit werden Veränderungen vorgenommen. Ordne jeder Änderung die Folge für das Ringmuster zu.',
    pairs: [
      ['Die Beschleunigungsspannung wird erhöht.', 'Die Ringe rücken zur Mitte, weil die Wellenlänge kleiner wird.'],
      ['Die Spannung wird verringert.', 'Die Ringe wandern nach außen, weil die Wellenlänge wächst.'],
      ['Die Elektronen werden durch Protonen gleicher Spannung ersetzt.', 'Die Wellenlänge ist viel kleiner, die Ringe sind kaum noch zu trennen.'],
      ['Die Graphitschicht wird entfernt.', 'Es bleibt nur ein Fleck in der Mitte, die Ringe fehlen.'],
    ],
    why: 'Die Ringradien wachsen mit der Wellenlänge, und diese sinkt mit der Spannung. Protonen haben bei gleicher Energie einen viel größeren Impuls und damit eine viel kleinere Wellenlänge. Ohne Netzebenen gibt es keine Beugung.',
    fw: 'Die Lage der Beugungsmaxima wird durch die Bragg-Bedingung 2·d·sin θ = n·λ festgelegt. Die Wellenlänge der Teilchen folgt aus ihrem Impuls, bei beschleunigten geladenen Teilchen also aus Masse, Ladung und Spannung.',
    leftTitle: 'Änderung',
    rightTitle: 'Folge',
  }),
  srt({
    key: 'dbr-sort-teilchen',
    q: 'Elektron, Proton, Deuteron (Kern mit einem Proton und einem Neutron) und α-Teilchen werden aus der Ruhe durch dieselbe Spannung beschleunigt. Ordne sie nach ihrer de-Broglie-Wellenlänge, beginnend mit der größten.',
    inOrder: ['Elektron', 'Proton', 'Deuteron', 'α-Teilchen'],
    why: 'Aus q·U = p²/(2·m) folgt p = √(2·m·q·U) und λ = h/√(2·m·q·U). Je größer das Produkt m·q ist, desto kleiner ist λ. Das Elektron hat die kleinste Masse und damit die größte Wellenlänge. Das Proton hat rund 1836-mal die Masse, das Deuteron etwa doppelt so viel Masse. Das α-Teilchen hat vierfache Protonmasse und zweifache Ladung.',
    fw: 'Ein Teilchen der Ladung q und der Masse m gewinnt beim Durchlaufen der Spannung U die Energie q·U. Sein Impuls folgt aus q·U = p²/(2·m), seine Wellenlänge aus λ = h/p.',
  }),
  ms({
    key: 'dbr-ms-gueltigkeit',
    q: 'Welche Aussagen zur de-Broglie-Wellenlänge λ = h/p sind richtig?',
    right: [
      'Sie lässt sich sowohl Photonen als auch Teilchen mit Ruhemasse zuordnen.',
      'Ein ruhendes Teilchen hätte eine sehr große, nicht mehr sinnvoll beobachtbare Wellenlänge.',
      'Bei gleichem Impuls haben Elektron und Proton dieselbe Wellenlänge.',
    ],
    wrong: [
      'Nur Elektronen haben eine de-Broglie-Wellenlänge, andere Teilchen nicht.',
      'Die Wellenlänge eines Teilchens wächst mit seinem Impuls.',
      'Für Körper des Alltags ist die Wellenlänge zwar klein, aber noch gut messbar.',
    ],
    why: 'Die Beziehung gilt für alle Quantenobjekte mit Impuls p. Nur der Impuls geht ein, nicht die Masse einzeln. Wird p klein, wächst λ über alle Grenzen, und mit wachsendem Impuls sinkt sie. Für Alltagskörper ist sie so klein, dass sie sich nicht messen lässt.',
    fw: 'Louis de Broglie formulierte 1924 den Ansatz λ = h/p mit dem planckschen Wirkungsquantum h und dem Impuls p. Für einen Körper der Masse m und der Geschwindigkeit v ist p = m·v.',
  }),
  pm({
    key: 'dbr-pm-versuche',
    q: 'Ordne jedem Versuch das passende Ergebnis zu.',
    pairs: [
      ['Elektronen an einem Nickel-Einkristall (Davisson und Germer)', 'Winkelabhängige Intensität, die zur Bragg-Bedingung mit λ = h/p passt'],
      ['Elektronen durch eine dünne Graphitfolie', 'Konzentrische Beugungsringe auf einem Leuchtschirm'],
      ['Moleküle aus 60 Kohlenstoffatomen am Gitter', 'Interferenzmuster trotz der großen Masse der Teilchen'],
      ['Elektronen am Doppelspalt', 'Streifenmuster, das sich aus Einzelereignissen aufbaut'],
    ],
    why: 'Alle vier Versuche zeigen den Wellenaspekt von Teilchen mit Masse. Bei Kristallen und Folien wird die Bragg-Bedingung genutzt, beim Gitter und beim Doppelspalt entsteht ein Interferenzmuster, das sich aus vielen einzelnen Nachweisen zusammensetzt.',
    fw: 'Der Welle-Teilchen-Dualismus wurde für Materie durch Beugungsversuche an Elektronen, Neutronen und später an Atomen und Molekülen bestätigt. In allen Fällen lässt sich die Wellenlänge mit λ = h/p berechnen.',
  }),
)

// ─── ph-j12gk-lb3-compton: Compton-Effekt (Einblick) ──────────────────────────

const compton: Topic['generate'] = mixedVariants(
  val({
    key: 'comp-lambda-c',
    q: 'Die Compton-Wellenlänge des Elektrons ist durch λ_C = h/(m_e·c) gegeben. Berechne sie und gib das Ergebnis in pm an (h = 6,63·10⁻³⁴ J·s, m_e = 9,11·10⁻³¹ kg, c = 3,00·10⁸ m/s).',
    value: 2.43,
    unit: 'pm',
    eps: 0.04,
    why: 'Es gilt λ_C = h/(m_e·c) = 6,63·10⁻³⁴ J·s / (9,11·10⁻³¹ kg · 3,00·10⁸ m/s) = 2,43·10⁻¹² m = 2,43 pm. Das ist die Größenordnung der Wellenlänge von Röntgen- und Gammastrahlung und erklärt, warum der Effekt vor allem dort auftritt.',
    fw: 'Die Compton-Wellenlänge eines Teilchens der Masse m ist λ_C = h/(m·c). Sie dient als natürliche Längeneinheit für die Wellenlängenänderung bei der Streuung von Photonen an diesem Teilchen.',
  }),
  val({
    key: 'comp-lambda-strich-60',
    q: 'Röntgenstrahlung der Wellenlänge 71,1 pm wird an einem ruhenden, nahezu freien Elektron um 60° gestreut. Welche Wellenlänge hat das gestreute Photon? Gib das Ergebnis in pm an (h = 6,63·10⁻³⁴ J·s, m_e = 9,11·10⁻³¹ kg, c = 3,00·10⁸ m/s).',
    value: 72.31,
    unit: 'pm',
    eps: 0.1,
    why: 'Mit Δλ = (h/(m_e·c))·(1 − cos θ) = 2,43 pm · (1 − cos 60°) = 2,43 pm · 0,5 = 1,21 pm ist λ′ = 71,1 pm + 1,21 pm = 72,31 pm. Das Photon hat Energie an das Elektron abgegeben, seine Wellenlänge ist gewachsen.',
    fw: 'Beim Compton-Effekt gilt für die Zunahme der Wellenlänge Δλ = (h/(m_e·c))·(1 − cos θ). Dabei ist θ der Winkel, um den das Photon aus seiner ursprünglichen Richtung abgelenkt wird. Die Wellenlänge des gestreuten Photons ist λ′ = λ + Δλ.',
  }),
  val({
    key: 'comp-ekin-elektron-90',
    q: 'Röntgenphotonen der Wellenlänge 71,1 pm werden an ruhenden, nahezu freien Elektronen um 90° gestreut. Welche kinetische Energie erhält ein Elektron dabei? Gib das Ergebnis in keV an (h = 6,63·10⁻³⁴ J·s, m_e = 9,11·10⁻³¹ kg, c = 3,00·10⁸ m/s, e = 1,602·10⁻¹⁹ C).',
    value: 0.576,
    unit: 'keV',
    eps: 0.012,
    why: 'Bei 90° ist Δλ = h/(m_e·c) = 2,43 pm, also λ′ = 73,53 pm. Die Photonenenergie sinkt von h·c/λ = 17,46 keV auf h·c/λ′ = 16,89 keV. Die Differenz übernimmt das Elektron: E_kin = 17,46 keV − 16,89 keV ≈ 0,576 keV. Das folgt aus der Energieerhaltung.',
    fw: 'Beim Stoß eines Photons mit einem ruhenden Elektron bleibt die Gesamtenergie erhalten. Die Zunahme der Wellenlänge ist Δλ = (h/(m_e·c))·(1 − cos θ), die Photonenenergie vor und nach dem Stoß ist E = h·c/λ.',
  }),
  val({
    key: 'comp-proton',
    q: 'Die Compton-Wellenlänge des Protons ist durch λ_C,p = h/(m_p·c) gegeben. Berechne sie in fm (1 fm = 10⁻¹⁵ m) (h = 6,63·10⁻³⁴ J·s, m_p = 1,673·10⁻²⁷ kg, c = 3,00·10⁸ m/s).',
    value: 1.32,
    unit: 'fm',
    eps: 0.02,
    why: 'λ_C,p = 6,63·10⁻³⁴ J·s / (1,673·10⁻²⁷ kg · 3,00·10⁸ m/s) = 1,32·10⁻¹⁵ m = 1,32 fm. Das ist rund 1836-mal kleiner als beim Elektron, deshalb ist die Wellenlängenänderung bei der Streuung an Protonen selbst für Gammastrahlung kaum messbar.',
    fw: 'Die Compton-Wellenlänge λ_C = h/(m·c) ist umgekehrt proportional zur Masse des streuenden Teilchens. Je schwerer das Teilchen, desto kleiner ist die mögliche Wellenlängenzunahme.',
  }),
  val({
    key: 'comp-sichtbar-relativ',
    q: 'Sichtbares Licht der Wellenlänge 550 nm wird an einem freien Elektron um 90° gestreut. Wie groß ist die relative Wellenlängenänderung Δλ/λ? Gib das Ergebnis in Millionstel (10⁻⁶) an (h = 6,63·10⁻³⁴ J·s, m_e = 9,11·10⁻³¹ kg, c = 3,00·10⁸ m/s).',
    value: 4.41,
    unit: '10⁻⁶',
    eps: 0.07,
    why: 'Bei 90° ist Δλ = h/(m_e·c) = 2,43·10⁻¹² m. Damit ist Δλ/λ = 2,43·10⁻¹² m / 5,50·10⁻⁷ m = 4,4·10⁻⁶, also etwa vier Millionstel. Das ist für sichtbares Licht nicht nachweisbar. Bei Röntgenstrahlung von 71,1 pm wären es dagegen etwa 3,4 %.',
    fw: 'Für die Streuung am freien Elektron hängt die Wellenlängenzunahme Δλ = (h/(m_e·c))·(1 − cos θ) nur vom Streuwinkel ab. Ob sie sich bemerkbar macht, zeigt erst der Vergleich mit der Wellenlänge der einfallenden Strahlung.',
  }),
  bar({
    key: 'comp-bar-winkel',
    q: 'Röntgenstrahlung wird an freien Elektronen unter verschiedenen Winkeln gestreut. Baue das Säulendiagramm: Wie groß ist die Wellenlängenzunahme Δλ jeweils in Einheiten der Compton-Wellenlänge λ_C = h/(m_e·c)?',
    categories: ['0°', '60°', '90°', '120°', '180°'],
    data: [0, 0.5, 1, 1.5, 2],
    yMax: 2,
    step: 0.5,
    yLabel: 'Δλ in Einheiten λ_C',
    solution: '0°: 0; 60°: 0,5; 90°: 1; 120°: 1,5; 180°: 2 (jeweils in Einheiten von λ_C)',
    why: 'Mit Δλ = λ_C·(1 − cos θ) ergibt sich bei 0° der Faktor 0, bei 60° der Faktor 0,5, bei 90° der Faktor 1, bei 120° der Faktor 1,5 und bei 180° der Faktor 2. Die größte Zunahme tritt bei Rückstreuung auf und beträgt 2·λ_C.',
    fw: 'Die Wellenlängenzunahme beim Compton-Effekt ist Δλ = λ_C·(1 − cos θ) mit λ_C = h/(m_e·c). Sie hängt nur vom Streuwinkel θ ab und wächst, wenn das Photon stärker abgelenkt wird.',
  }),
  click({
    key: 'comp-click-impuls',
    q: 'Ein Photon fliegt mit dem Impuls 4 Einheiten nach rechts auf ein ruhendes Elektron zu (Pfeil vom Ursprung zur Markierung bei x = 4). Nach dem Stoß fliegt es senkrecht dazu nach oben weiter und hat den Impuls 3 Einheiten (Markierung bei y = 3). Markiere die Spitze des Impulspfeils des Elektrons nach dem Stoß, der Pfeil beginnt im Ursprung. Ein Kästchen entspricht in beiden Richtungen derselben Impulseinheit.',
    x: 4,
    y: -3,
    xMax: 6,
    yMin: -5,
    yMax: 5,
    markers: [
      { x: 4, y: 0, label: 'Photon vorher' },
      { x: 0, y: 3, label: 'Photon nachher' },
    ],
    solution: '(4 | −3)',
    why: 'Der Gesamtimpuls bleibt erhalten. Vorher beträgt er (4 | 0), das Elektron ruht. Nachher hat das Photon (0 | 3), das Elektron muss also (4 | 0) − (0 | 3) = (4 | −3) tragen: 4 Einheiten nach rechts und 3 nach unten. Der Betrag ist 5 Einheiten.',
    fw: 'Beim Compton-Stoß gilt Impulserhaltung für die Vektoren: Die Summe der Impulse von Photon und Elektron ist vor und nach dem Stoß gleich. Der Impuls eines ruhenden Teilchens ist null.',
    instruction: 'Tippe auf die Spitze des Impulspfeils des Elektrons:',
  }),
  mc({
    key: 'comp-mc-stossmodell',
    q: 'Wie wird der Compton-Effekt im Photonenmodell beschrieben?',
    right: 'Als Stoß eines Photons mit einem nahezu freien Elektron, bei dem Energie und Impuls erhalten bleiben.',
    wrong: [
      'Als vollständige Absorption des Photons, wobei das Elektron die gesamte Photonenenergie als Wärme abgibt.',
      'Als Beugung der Lichtwelle an den Atomen, wobei die Welle dabei ihre Wellenlänge vergrößert.',
      'Als Reflexion des Photons am Atomkern, bei der sich nur die Richtung des Photons ändert.',
    ],
    why: 'Im Stoßmodell überträgt das Photon einen Teil seiner Energie und seines Impulses auf das Elektron und fliegt mit kleinerer Energie, also größerer Wellenlänge, in eine andere Richtung weiter. Dass sich die Wellenlänge ändert, lässt sich mit einem Wellenmodell der Streuung nicht erklären.',
    fw: 'Im Photonenmodell tragen Photonen die Energie E = h·f und den Impuls p = h/λ. Der Compton-Effekt wurde in den 1920er Jahren von Arthur H. Compton an Röntgenstrahlung untersucht.',
  }),
  mc({
    key: 'comp-mc-wellenlaenge',
    q: 'Wie verändert sich die Wellenlänge von Röntgenstrahlung, die an freien Elektronen gestreut wird?',
    right: 'Sie nimmt zu, weil das Photon beim Stoß Energie an das Elektron abgibt.',
    wrong: [
      'Sie nimmt ab, weil das Elektron beim Stoß Energie an das Photon abgibt.',
      'Sie bleibt gleich, weil sich beim Stoß nur die Richtung des Photons ändert.',
      'Sie ist mal größer, mal kleiner, je nachdem, in welche Richtung das Elektron fliegt.',
    ],
    why: 'Das ruhende Elektron nimmt Energie auf, daher hat das gestreute Photon weniger Energie und nach E = h·c/λ eine größere Wellenlänge. Ein Photon kann an einem ruhenden Elektron keine Energie gewinnen.',
    fw: 'Für die Energie eines Photons gilt E = h·c/λ. Ein ruhendes Elektron hat vor dem Stoß die kinetische Energie null.',
  }),
  mc({
    key: 'comp-mc-winkel',
    q: 'Wovon hängt die Zunahme der Wellenlänge Δλ beim Compton-Effekt am freien Elektron ab?',
    right: 'Nur vom Streuwinkel, nicht von der Wellenlänge der einfallenden Strahlung.',
    wrong: [
      'Nur von der Wellenlänge der einfallenden Strahlung, nicht vom Streuwinkel.',
      'Vom Streuwinkel und proportional zur Wellenlänge der einfallenden Strahlung.',
      'Von der Intensität: Bei höherer Intensität ist die Zunahme größer.',
    ],
    why: 'Δλ = (h/(m_e·c))·(1 − cos θ) enthält nur Konstanten und den Streuwinkel. Eine andere einfallende Wellenlänge verschiebt λ′ im gleichen Maß, die Differenz bleibt gleich. Die Intensität bestimmt lediglich, wie viele Photonen gestreut werden.',
    fw: 'Beim Compton-Effekt streut ein Photon an einem ruhenden, nahezu freien Elektron. Der Streuwinkel θ ist der Winkel zwischen ursprünglicher und neuer Flugrichtung des Photons.',
  }),
  mc({
    key: 'comp-mc-sichtbar',
    q: 'Warum bemerkt man den Compton-Effekt bei sichtbarem Licht praktisch nicht?',
    right: 'Die Wellenlängenzunahme ist im Vergleich zur Wellenlänge des sichtbaren Lichts verschwindend klein.',
    wrong: [
      'Sichtbares Licht besteht nicht aus Photonen, sondern nur aus einer rein klassischen Welle.',
      'Sichtbares Licht kann auch mit freien Elektronen nicht wechselwirken oder gestreut werden.',
      'Photonen sichtbaren Lichts geben beim Stoß stets die gesamte Energie ab, kein Photon bleibt übrig.',
    ],
    why: 'Δλ ist unabhängig von λ und beträgt höchstens etwa 4,9 pm. Bei 550 nm ist das weniger als ein Millionstel der Wellenlänge, bei Röntgenstrahlen von etwa 70 pm dagegen mehrere Prozent. Deshalb wurde der Effekt an Röntgenstrahlung nachgewiesen.',
    fw: 'Beim Compton-Effekt ändert sich bei der Streuung eines Photons an einem ruhenden, nahezu freien Elektron die Wellenlänge um Δλ = (h/(m_e·c))·(1 − cos θ). Dabei ist θ der Streuwinkel des Photons.',
  }),
  ms({
    key: 'comp-ms-aussagen',
    q: 'Welche Aussagen zum Compton-Effekt sind richtig?',
    right: [
      'Die gestreute Strahlung hat eine größere Wellenlänge als die einfallende.',
      'Bei der Rückstreuung (θ = 180°) ist die Wellenlängenzunahme am größten.',
      'Energie und Impuls bleiben beim Stoß von Photon und Elektron erhalten.',
    ],
    wrong: [
      'Die Wellenlängenzunahme wächst mit der Intensität der einfallenden Strahlung.',
      'Bei θ = 0° ist die Wellenlängenzunahme am größten.',
      'Das Elektron nimmt das Photon vollständig auf und strahlt es später wieder ab.',
    ],
    why: 'Δλ = λ_C·(1 − cos θ) ist bei θ = 180° am größten und bei θ = 0° gleich null. Das Elektron nimmt nur einen Teil der Energie und des Impulses des Photons auf. Die Intensität ändert Δλ nicht.',
    fw: 'Der Compton-Effekt ist die Streuung von Photonen an (nahezu) freien Elektronen, zuerst beobachtet an Röntgenstrahlung. Der Streuwinkel θ ist der Winkel zwischen ursprünglicher und neuer Flugrichtung des Photons; es gilt Δλ = λ_C·(1 − cos θ).',
  }),
  ms({
    key: 'comp-ms-photoeffekt',
    q: 'Compton-Effekt und Photoeffekt werden verglichen. Welche Aussagen sind richtig?',
    right: [
      'Beim Compton-Effekt bleibt ein Photon mit größerer Wellenlänge übrig.',
      'Beim Photoeffekt wird das Photon vollständig absorbiert.',
      'Beide Effekte lassen sich nur im Teilchenmodell des Lichts gut deuten.',
    ],
    wrong: [
      'Beim Photoeffekt bleibt ein Photon mit kleinerer Energie übrig.',
      'Der Compton-Effekt tritt an Metallen nur unterhalb der Grenzfrequenz auf.',
      'Beim Compton-Effekt gibt das Photon seine gesamte Energie an das Elektron ab.',
    ],
    why: 'Beim Photoeffekt gibt das Photon seine gesamte Energie ab, beim Compton-Effekt nur einen Teil. Ein Photon mit weniger Energie hat eine größere Wellenlänge. Beide Effekte sind Belege für den Teilchencharakter des Lichts.',
    fw: 'Photoeffekt und Compton-Effekt sind Wechselwirkungen von Photonen mit Elektronen. Beim Photoeffekt werden Elektronen aus einem Metall gelöst, beim Compton-Effekt streuen Photonen an nahezu freien Elektronen.',
  }),
  ce({
    key: 'comp-ce-folgen',
    q: 'Ordne jeder Änderung beim Compton-Effekt die Folge zu.',
    pairs: [
      ['Der Streuwinkel wird vergrößert.', 'Die Wellenlängenzunahme wächst.'],
      ['Die einfallende Wellenlänge wird verdoppelt, der Winkel bleibt gleich.', 'Δλ bleibt gleich, die relative Änderung Δλ/λ halbiert sich.'],
      ['Das Elektron wird durch ein Proton ersetzt.', 'Δλ wird um etwa den Faktor 1836 kleiner.'],
      ['Das Photon gibt Energie an das Elektron ab.', 'Das gestreute Photon hat eine größere Wellenlänge.'],
    ],
    why: 'Δλ = (h/(m·c))·(1 − cos θ) wächst mit dem Winkel und ist unabhängig von der einfallenden Wellenlänge. Bei größerer Masse des streuenden Teilchens sinkt Δλ im selben Verhältnis. Weniger Photonenenergie bedeutet größere Wellenlänge.',
    fw: 'Die Compton-Formel Δλ = (h/(m·c))·(1 − cos θ) gilt für die Streuung an einem freien, ruhenden Teilchen der Masse m. Die Photonenenergie ist E = h·c/λ.',
    leftTitle: 'Änderung',
    rightTitle: 'Folge',
  }),
)

// ─── Szenario-Gruppen und Generatoren ─────────────────────────────────────────

/**
 * Szenario-Gruppen: Aufgaben derselben Gruppe teilen eine Content-Identität (contentIds), damit
 * höchstens eine davon in einer Runde vorkommt (Regel 0c, uniqueRound.taskContentIds). Die
 * dedupeKeys bleiben verschieden. Jedes Thema behält danach mindestens 12 unabhängige Identitäten.
 */
const SCENARIO_GROUPS: Record<string, string> = {
  // photo: Messreihe Gegenspannung über Frequenz; Intensität bei fester Frequenz
  [K + 'photo-click-grenzfrequenz']: 'j12gk-lb3-szenario-photo-ug-f',
  [K + 'photo-h-steigung']: 'j12gk-lb3-szenario-photo-ug-f',
  [K + 'photo-mc-intensitaet']: 'j12gk-lb3-szenario-photo-intensitaet',
  [K + 'photo-ce-aenderungen']: 'j12gk-lb3-szenario-photo-intensitaet',
  [K + 'photo-draw-intensitaet']: 'j12gk-lb3-szenario-photo-intensitaet',
  // photon: gleiche Leistung bei verschiedener Wellenlänge; Strahlungsdruck
  [K + 'photon-bar-photonenzahl']: 'j12gk-lb3-szenario-photon-leistung',
  [K + 'photon-mc-gleiche-leistung']: 'j12gk-lb3-szenario-photon-leistung',
  [K + 'photon-ms-gleiche-leistung']: 'j12gk-lb3-szenario-photon-leistung',
  [K + 'photon-strahlungsdruck-kraft']: 'j12gk-lb3-szenario-photon-druck',
  [K + 'photon-mc-lichtdruck']: 'j12gk-lb3-szenario-photon-druck',
  // dualismus: Aufbau des Musters aus Einzelereignissen
  [K + 'dual-mc-einzelereignis']: 'j12gk-lb3-szenario-dual-aufbau',
  [K + 'dual-sort-aufbau']: 'j12gk-lb3-szenario-dual-aufbau',
  [K + 'dual-ms-einzelelektronen']: 'j12gk-lb3-szenario-dual-aufbau',
  // unschaerfe: Elektron im Atom; Spalt
  [K + 'unsch-dp-atom']: 'j12gk-lb3-szenario-unsch-atom',
  [K + 'unsch-dv-atom']: 'j12gk-lb3-szenario-unsch-atom',
  [K + 'unsch-mc-spalt']: 'j12gk-lb3-szenario-unsch-spalt',
  [K + 'unsch-ce-folgen']: 'j12gk-lb3-szenario-unsch-spalt',
  // grenze: Pendel; UKW-Sender
  [K + 'grenze-pendel-quanten']: 'j12gk-lb3-szenario-grenze-pendel',
  [K + 'grenze-mc-pendel']: 'j12gk-lb3-szenario-grenze-pendel',
  [K + 'grenze-ukw-photonen']: 'j12gk-lb3-szenario-grenze-sender',
  [K + 'grenze-sort-photonenzahl']: 'j12gk-lb3-szenario-grenze-sender',
  // debroglie: Elektronen und Beschleunigungsspannung
  [K + 'dbr-lambda-150v']: 'j12gk-lb3-szenario-dbr-spannung',
  [K + 'dbr-nl-spannungen']: 'j12gk-lb3-szenario-dbr-spannung',
  // compton: Röntgenstrahlung 71,1 pm; sichtbares Licht
  [K + 'comp-lambda-strich-60']: 'j12gk-lb3-szenario-comp-roentgen',
  [K + 'comp-ekin-elektron-90']: 'j12gk-lb3-szenario-comp-roentgen',
  [K + 'comp-sichtbar-relativ']: 'j12gk-lb3-szenario-comp-sichtbar',
  [K + 'comp-mc-sichtbar']: 'j12gk-lb3-szenario-comp-sichtbar',
}

const withScenarioGroups =
  (gen: Topic['generate']): Topic['generate'] =>
  (rng) => {
    const task = gen(rng)
    const group = task.dedupeKey ? SCENARIO_GROUPS[task.dedupeKey] : undefined
    return group ? { ...task, contentIds: [...(task.contentIds ?? []), group] } : task
  }

export const PHYSIK_J12GK_LB3_NEU_GENERATORS: Record<string, Topic['generate']> = {
  'ph-j12gk-lb3-photo': withScenarioGroups(photo),
  'ph-j12gk-lb3-photon': withScenarioGroups(photon),
  'ph-j12gk-lb3-dualismus': withScenarioGroups(dualismus),
  'ph-j12gk-lb3-unschaerfe': withScenarioGroups(unschaerfe),
  'ph-j12gk-lb3-grenze': withScenarioGroups(grenze),
  'ph-j12gk-lb3-debroglie': withScenarioGroups(debroglie),
  'ph-j12gk-lb3-compton': withScenarioGroups(compton),
}
