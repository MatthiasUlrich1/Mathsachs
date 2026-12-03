/**
 * Physik Gymnasium Sachsen, JGS 12 Leistungskurs, Lernbereich 4: Quantenobjekte.
 * Neu-Aufgabenbanken für bisher leere Themen (händisch formuliert; neu: true / released: false,
 * nur für Prüfer und Entwickler sichtbar).
 *
 * Achtung Lernbereichs-ID: Im Leistungskurs heißt der Lernbereich „Quantenobjekte“ lb4 (lb3 existiert
 * nicht); im Grundkurs ist „Quantenobjekte“ der Lernbereich lb3 (physikJ12gkLb3NeuTopics.ts).
 *
 * Diese Datei liefert Generatoren für alle IDs in PHYSIK_J12LK_LB4_NEU_TOPIC_IDS:
 *
 *   - ph-j12lk-lb4-photo        Photoeffekt quantitativ: Einstein-Gleichung, Hallwachs-Effekt, Vakuumphotozelle
 *                               (Kennlinie, Gegenspannung), Auswertung von Messreihen mit Ausgleichsgerade
 *   - ph-j12lk-lb4-photon       Photonen: Energie, Impuls, Masse-Äquivalent E/c², Strahlungsdruck, Photonenzahl
 *                               im Lichtstrom, Zählstatistik
 *   - ph-j12lk-lb4-unschaerfe   Unschärferelation (Einblick, nur qualitativ, keine Rechnung): Bedeutung, Gedanken-
 *                               experimente Spalt und Mikroskop, Wellenpaket-Analogie, Abgrenzung von Messfehlern
 *   - ph-j12lk-lb4-dualismus    Wellen-Teilchen-Dualismus: Einzelquanten-Interferenz, Wahrscheinlichkeitsdeutung,
 *                               Mach-Zehnder-Interferometer, Komplementarität (Schulkonsens)
 *   - ph-j12lk-lb4-debroglie    Materiewellen quantitativ: λ = h/p, Elektronenbeugung am Kristall mit gegebener
 *                               Beziehung, Doppelspalt mit Elektronen und Molekülen, nichtrelativistisch
 *   - ph-j12lk-lb4-heisenberg   Heisenbergsche Unschärferelation quantitativ: Δx·Δp ≥ h/(4π) anwenden,
 *                               Abschätzungen für Atom, Kern und Quantenpunkt, Energie-Zeit-Unschärfe (gegeben), Linienbreite
 *   - ph-j12lk-lb4-photonengas  Photonenenergie und Spektrum: Zuordnung Energie ↔ Wellenlänge, Röntgen-Grenzwellenlänge
 *                               (Duane-Hunt), LED-Schwellspannung zur Bestimmung von h
 *
 * Handgeschriebenes Geschwister (physik12lk.ts, laut Gliederung im selben Lernbereich):
 * ph-j12lk-lb4-quanten (Quantenobjekte – Überblick: E = h·f mit ganzen Zahlen, zwei Begriffsfragen).
 * Diese Szenarien kommen hier nicht vor.
 *
 * Aufteilung gegen Doppelungen innerhalb der Datei:
 * - photo rechnet nur mit dem Photoeffekt (Einstein-Gleichung, Gegenspannung, Messreihen); photon bleibt bei den
 *   Eigenschaften des einzelnen Photons und des Lichtstroms; photonengas ordnet Photonenenergien dem Spektrum zu
 *   (Röntgenröhre, LED) und enthält keine Photoeffekt-Rechnung.
 * - dualismus ist qualitativ und statistisch (Mach-Zehnder, Wahrscheinlichkeit); die Wellenlängenrechnung gehört
 *   zu debroglie. unschaerfe bleibt ohne Rechnung; die Anwendung von Δx·Δp ≥ h/(4π) gehört zu heisenberg.
 *
 * Abgrenzung (nur gelesen, nichts geändert):
 * - Grundkurs-Gegenstück physikJ12gkLb3NeuTopics.ts (Zink 289 nm, Kalium 400 nm, Natrium 360 nm, f-U_g-Gerade mit
 *   5·10¹⁴ Hz und 6,41·10⁻³⁴ J·s, Laserpointer, Rubidium-Rückstoß, 1-W-Laser, 150 V → 100 pm, thermische Neutronen,
 *   Graphit-Bragg, C60, Compton, 50:50-Strahlteiler mit 1000 Photonen, Unschärfe 0,10 nm/0,20 nm/1 nm, Staubkorn,
 *   Fußball): keine gleichen Szenarien, Zahlen oder Fragestämme. Leistungskurs: Hallwachs, Hg-Linien, Messreihen
 *   mit Ausgleichsgerade, Massen-Äquivalent, Sonnensegel, Mach-Zehnder, Phthalocyanin, Heliumatome, Atomradius-
 *   Abschätzung per Extremwert, Kernphysik-Abschätzung, Energie-Zeit-Unschärfe.
 * - Innerhalb der Oberstufe: physikJ12lkLb2NeuTopics.ts (Wellenoptik klassisch) und physikJ12lkLb5NeuTopics.ts
 *   (Spektren, Niveaus, Atommodell) bleiben getrennt; Linienspektren gehören dorthin. Die Linienbreite hier ist nur
 *   die Anwendung der Energie-Zeit-Beziehung.
 * - Sek I: physikK10Lb3NeuTopics.ts (Licht als Strahl und Welle).
 *
 * Konventionen:
 * - Konstanten stehen in jeder Aufgabe, die sie braucht: h = 6,63·10⁻³⁴ J·s, c = 3,00·10⁸ m/s, e = 1,602·10⁻¹⁹ C,
 *   m_e = 9,11·10⁻³¹ kg, m_p = 1,673·10⁻²⁷ kg, u = 1,661·10⁻²⁷ kg, k_B = 1,381·10⁻²³ J/K. Mit diesen Werten ist
 *   h·c/e = 1241,6 eV·nm und h/e = 4,138·10⁻¹⁵ V·s.
 * - Ergebnisse werden mit Einheit (eV, nm, pm, MeV, „in 10⁻³⁴ J·s“ …) erfragt, nie als Zehnerpotenz eingetippt.
 *   Toleranz etwa 1,5 % des Sollwerts (gerundete Konstanten), bei Differenzen etwas mehr.
 * - Die Unschärferelation steht in der Form Δx·Δp ≥ h/(4π) (= ħ/2) im Fachwissen bzw. in der Aufgabe; die
 *   Energie-Zeit-Beziehung ΔE·Δt ≥ h/(4π) wird als gegebene Beziehung genannt (Schulkonsens: Lebensdauer des
 *   Zustands, keine Zeit-Messunschärfe). Die Beugungsbedingung am Kristall wird gegeben.
 * - Diagramm-Widgets: Das Gitter beschriftet die Achsen nur mit x und y; die Frage nennt Größe und Einheit der
 *   Achsen. Zeichen- und Klickaufgaben stehen auf ganzzahligen Gitterpunkten.
 * - Deutungsfragen (Dualismus, Komplementarität, Wahrscheinlichkeit, Unschärfe) nur mit im Schulkonsens eindeutigen
 *   Antworten; keine Fragen zur „eigentlichen Natur“ der Quantenobjekte.
 * - Niveau-Grenzfälle (im Bericht genannt): Extremwert der Energiefunktion E(r) = a/r² − b/r (Ableitung, Funktion
 *   gegeben); E ≈ p·c für das Elektron im Kern (relativistischer Grenzfall, gegeben); Wahrscheinlichkeitsamplituden
 *   im Mach-Zehnder-Interferometer (P_A = cos²(π·Δs/λ) gegeben); Poisson-Schwankung √N als gegebene Regel;
 *   Mehrphotonen-Photoeffekt und Feynman-Lichtmikroskop am Doppelspalt (nur qualitativ, Einblick).
 *
 * Regeln (docs/PHYSIK-GYM-AUSBAU-PLAN.md, physik-agent-regeln, physik-content-auftrag-p5/p6):
 * - Alles bleibt neu: true / released: false (kein Thema der Oberstufe ist freigegeben); freigegebene Generatoren
 *   werden nicht angefasst. HAND_WRITTEN gewinnt bei Überschneidung.
 * - Mindestens 12 unabhängige Identitäten je Thema (SCENARIO_GROUPS), eigener dedupeKey je Aufgabe
 *   (Präfix ph:j12lkn:), Einfachauswahl höchstens 35 %, Rechnen (inkl. Rechen-Widgets) höchstens 50 %.
 * - Das vor dem Prüfen sichtbare Fachwissen nennt nie die konkrete Antwort (Wert, Option, Reihenfolge, Faktor);
 *   nur Formeln, Definitionen und allgemeine Zusammenhänge.
 * Prüfen: npx vitest run physikNeuQuality -t "J12LK LB4:"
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

export const PHYSIK_J12LK_LB4_NEU_TOPIC_IDS: readonly string[] = [
  'ph-j12lk-lb4-photo',
  'ph-j12lk-lb4-photon',
  'ph-j12lk-lb4-unschaerfe',
  'ph-j12lk-lb4-dualismus',
  'ph-j12lk-lb4-debroglie',
  'ph-j12lk-lb4-heisenberg',
  'ph-j12lk-lb4-photonengas',
]

// ─── lokale Helfer (nur in dieser Datei) ──────────────────────────────────────

/** dedupeKey-Präfix dieser Datei (Oberstufe, Leistungskurs 12, Neu-Bank). */
const K = 'ph:j12lkn:'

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
  /** Toleranz der Geradenprüfung (Standard 0,35 ist für Ausgleichsgeraden zu großzügig). */
  tol?: number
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
      ...(s.tol !== undefined ? { tol: s.tol } : {}),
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

/** Voltmeter (Gegenspannung, Schwellspannung): ablesen oder einstellen (meterReadTask). */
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

// ─── ph-j12lk-lb4-photo: Photoeffekt quantitativ ──────────────────────────────

const photo: Topic['generate'] = mixedVariants(
  mc({
    key: 'photo-mc-hallwachs',
    q: 'Beim Hallwachs-Versuch wird eine frisch geschmirgelte Metallplatte, die mit einem Elektroskop verbunden ist, mit UV-Licht bestrahlt. Bei negativer Ladung der Platte geht der Ausschlag des Elektroskops zurück, bei positiver Ladung bleibt er unverändert. Wie lässt sich das erklären?',
    right: 'Das Licht löst Elektronen aus der Platte aus; eine positive Platte zieht sie sofort wieder an.',
    wrong: [
      'Das Licht löst positive Ladungsträger aus der Platte, die eine negative Ladung ausgleichen.',
      'Das UV-Licht erwärmt die Platte, wodurch nur negative Ladung über die Luft abfließen kann.',
      'Positive Ladung lässt sich von einer Metalloberfläche durch Licht grundsätzlich nicht entfernen.',
    ],
    why: 'UV-Photonen haben genug Energie, um Elektronen aus dem Metall auszulösen (äußerer Photoeffekt). Bei einer negativ geladenen Platte entfernen sich diese Elektronen im Feld der Platte, die Ladung nimmt ab und der Ausschlag sinkt. Bei einer positiven Platte werden die ausgelösten Elektronen sofort zurückgezogen; die Ladung der Platte ändert sich dadurch nicht.',
    fw: 'Ein Elektroskop zeigt die Ladung einer Metallplatte durch den Ausschlag seines Zeigers an: Je mehr Überschussladung, desto größer der Ausschlag. Der Hallwachs-Effekt gehört zum äußeren Photoeffekt, bei dem Licht ausreichend hoher Frequenz die Oberfläche eines Metalls beeinflusst. Ungleichnamige Ladungen ziehen sich an, gleichnamige stoßen sich ab.',
  }),
  ce({
    key: 'photo-ce-hallwachs',
    q: 'Eine negativ geladene Metallplatte am Elektroskop wird beim Hallwachs-Versuch mit Licht bestrahlt. Ordne jeder Änderung die Beobachtung am Elektroskop zu.',
    pairs: [
      ['Eine Scheibe aus gewöhnlichem Glas wird zwischen Lampe und Platte gestellt.', 'Der Ausschlag bleibt, weil Glas das UV-Licht abschirmt.'],
      ['Die UV-Intensität wird verdoppelt.', 'Der Ausschlag geht schneller zurück, weil mehr Photonen pro Sekunde wirken.'],
      ['Die Platte wird positiv geladen und bestrahlt.', 'Der Ausschlag ändert sich nicht, die Elektronen kehren zurück.'],
      ['Statt UV wird sehr intensives rotes Licht eingestrahlt.', 'Der Ausschlag bleibt, weil die Photonenenergie zu klein ist.'],
    ],
    why: 'Glas absorbiert UV-Licht, die Photonen erreichen die Platte nicht. Mehr Intensität bedeutet mehr Photonen pro Sekunde und damit mehr ausgelöste Elektronen pro Zeit. Eine positive Platte hält die ausgelösten Elektronen fest. Rotes Licht einer gewöhnlichen Lampe hat auch bei großer Intensität Photonen mit zu kleiner Energie h·f, es kommt zu keinem Austritt.',
    fw: 'Die Austrittsarbeit W_A ist die Mindestenergie, die ein Elektron zum Verlassen des Metalls braucht. Das elektrische Feld einer geladenen Platte wirkt auf Ladungen in ihrer Nähe anziehend oder abstoßend, je nach Vorzeichen.',
    leftTitle: 'Änderung am Versuch',
    rightTitle: 'Beobachtung',
  }),
  val({
    key: 'photo-vmax-gruen',
    q: 'Eine Vakuumphotozelle hat eine Kathode mit der Austrittsarbeit 2,1 eV und wird mit der grünen Quecksilberlinie (546 nm) bestrahlt. Mit welcher größten Geschwindigkeit verlassen Elektronen die Kathode? Rechne nichtrelativistisch und gib das Ergebnis in km/s an (h = 6,63·10⁻³⁴ J·s, c = 3,00·10⁸ m/s, e = 1,602·10⁻¹⁹ C, m_e = 9,11·10⁻³¹ kg).',
    value: 247,
    unit: 'km/s',
    eps: 5,
    why: 'Die Photonenenergie ist E = h·c/λ = 1,989·10⁻²⁵ J·m / 5,46·10⁻⁷ m = 3,643·10⁻¹⁹ J = 2,274 eV. Nach Abzug der Austrittsarbeit bleibt E_kin,max = 2,274 eV − 2,1 eV = 0,174 eV = 2,79·10⁻²⁰ J. Aus ½·m·v² = E_kin,max folgt v = √(2·2,79·10⁻²⁰ J / 9,11·10⁻³¹ kg) ≈ 2,47·10⁵ m/s = 247 km/s. Die Elektronen sind weit unter der Lichtgeschwindigkeit, die nichtrelativistische Rechnung genügt.',
    fw: 'Die Einstein-Gleichung des Photoeffekts lautet h·f = W_A + E_kin,max mit E_kin,max = ½·m_e·v_max². Die Photonenenergie h·f = h·c/λ wird zunächst für die Austrittsarbeit verbraucht, der Rest steht als kinetische Energie der schnellsten Elektronen zur Verfügung. Für Elektronen mit kinetischen Energien von wenigen eV ist die nichtrelativistische Rechnung ausreichend.',
  }),
  volt({
    key: 'photo-volt-set-blau',
    mode: 'set',
    q: 'Eine Vakuumphotozelle mit der Austrittsarbeit 2,2 eV wird mit der blauen Quecksilberlinie (436 nm) bestrahlt. Stelle am Voltmeter die Gegenspannung ein, bei der der Photostrom gerade verschwindet (h = 6,63·10⁻³⁴ J·s, c = 3,00·10⁸ m/s, e = 1,602·10⁻¹⁹ C).',
    max: 1,
    majorStep: 0.2,
    minorStep: 0.05,
    value: 0.65,
    why: 'Die Photonenenergie beträgt h·c/λ = 1,989·10⁻²⁵ J·m / 4,36·10⁻⁷ m = 4,56·10⁻¹⁹ J = 2,85 eV. Die schnellsten Elektronen haben E_kin,max = 2,85 eV − 2,2 eV ≈ 0,65 eV. Die Gegenspannung muss e·U_g = E_kin,max erfüllen, also U_g ≈ 0,65 V. Das ist ein Strich der feinen Teilung (0,05 V).',
    fw: 'Bei der Gegenfeldmethode wird die Spannung so gepolt, dass sie die ausgelösten Elektronen auf dem Weg zur Anode abbremst. Der Photostrom verschwindet, sobald die Energie e·U_g gleich der maximalen kinetischen Energie der Elektronen ist. Die Einstein-Gleichung liefert diese Energie als Differenz von Photonenenergie und Austrittsarbeit.',
  }),
  draw({
    key: 'photo-draw-ausgleich',
    q: 'Bei einer Photozelle wurde die Gegenspannung U_g für sechs Lichtfrequenzen gemessen. Waagerechte Achse x: Frequenz f in 10¹⁴ Hz, senkrechte Achse y: Gegenspannung in Vielfachen von 0,1 V (y = 5 bedeutet 0,5 V). Messpunkte (x | y): (8 | 5), (9 | 7), (10 | 12), (11 | 16), (12 | 19), (13 | 25). Zeichne die Ausgleichsgerade, die die Messpunkte im Mittel am besten wiedergibt. Sie verläuft genau durch zwei der sechs Messpunkte; die Messpunkte selbst sind im Gitter nicht eingezeichnet.',
    scene: {
      xRange: [6, 14],
      yRange: [0, 27],
      cellSize: 20,
      snap: 'integer',
      objects: [{ id: 'sol-1', kind: 'line', x1: 8, y1: 4, x2: 13, y2: 24 }],
    },
    tools: ['select', 'line', 'delete'],
    tol: 0.06,
    solution: 'Gerade y = 4·x − 28, z. B. durch (8 | 4) und (13 | 24) bzw. durch die Messpunkte (10 | 12) und (11 | 16)',
    why: 'Eine Ausgleichsgerade verläuft so, dass sich die Abweichungen der Messpunkte nach oben und unten ausgleichen. Mit dem Mittelwert x̄ = 10,5 und ȳ = 14 ergibt sich die Steigung 70/17,5 = 4 und die Gleichung y = 4·x − 28. Die Gerade liegt bei x = 8 und x = 13 je ein Kästchen unter den Messpunkten, bei x = 9 und x = 12 je ein Kästchen darüber und geht bei x = 10 und x = 11 genau durch die Messpunkte. Verbindet man dagegen den ersten und den letzten Messpunkt, liegt die Gerade ein Kästchen zu hoch. Die Steigung von 4 Kästchen je 10¹⁴ Hz entspricht h/e ≈ 0,4 V je 10¹⁴ Hz.',
    fw: 'Die Einstein-Gleichung liefert e·U_g = h·f − W_A, die Gegenspannung wächst also linear mit der Frequenz. Messwerte streuen um diese Gerade. Eine Ausgleichsgerade ist die Gerade, bei der die Messpunkte im Mittel gleich weit oberhalb und unterhalb liegen, sodass sich ihre Abweichungen aufheben.',
    instruction: 'Wähle das Werkzeug „Gerade“ und setze zwei Punkte der Ausgleichsgeraden:',
  }),
  val({
    key: 'photo-h-achsenschnitt',
    q: 'Die Ausgleichsgerade einer Messreihe U_g(f) schneidet die Gegenspannungsachse (auf f = 0 verlängert) bei −2,60 V und die Frequenzachse bei 6,3·10¹⁴ Hz. Bestimme daraus das plancksche Wirkungsquantum in 10⁻³⁴ J·s (e = 1,602·10⁻¹⁹ C).',
    value: 6.61,
    unit: '10⁻³⁴ J·s',
    eps: 0.1,
    why: 'Aus e·U_g = h·f − W_A folgt bei f = 0 der Achsenabschnitt U_g = −W_A/e. Also ist W_A = 2,60 eV = 4,165·10⁻¹⁹ J. An der Frequenzachse gilt U_g = 0, also h·f_g = W_A und damit h = W_A/f_g = 4,165·10⁻¹⁹ J / 6,3·10¹⁴ Hz ≈ 6,61·10⁻³⁴ J·s.',
    fw: 'Die Gerade e·U_g = h·f − W_A hat zwei besondere Punkte: den Schnittpunkt mit der Frequenzachse (dort ist die Gegenspannung null) und den verlängerten Schnittpunkt mit der Spannungsachse. Beide Punkte enthalten dieselbe Information über das Kathodenmaterial und lassen sich zur Bestimmung von h kombinieren.',
  }),
  val({
    key: 'photo-h-zwei-linien',
    q: 'Die Austrittsarbeit einer Kathode ist unbekannt. Bei Bestrahlung mit der Quecksilberlinie 405 nm verschwindet der Photostrom bei der Gegenspannung 0,99 V, bei der Linie 546 nm bei 0,20 V. Berechne daraus das plancksche Wirkungsquantum in 10⁻³⁴ J·s (c = 3,00·10⁸ m/s, e = 1,602·10⁻¹⁹ C).',
    value: 6.62,
    unit: '10⁻³⁴ J·s',
    eps: 0.1,
    why: 'Für beide Linien gilt e·U_g = h·c/λ − W_A. Die Differenz beider Gleichungen eliminiert die unbekannte Austrittsarbeit: e·(U₁ − U₂) = h·c·(1/λ₁ − 1/λ₂). Es ist 1/λ₁ − 1/λ₂ = 2,469·10⁶ m⁻¹ − 1,832·10⁶ m⁻¹ = 6,376·10⁵ m⁻¹. Damit h = 1,602·10⁻¹⁹ C · 0,79 V / (3,00·10⁸ m/s · 6,376·10⁵ m⁻¹) ≈ 6,62·10⁻³⁴ J·s.',
    fw: 'Für jede Frequenz gilt die Einstein-Gleichung e·U_g = h·f − W_A mit derselben Austrittsarbeit des Kathodenmaterials. Subtrahiert man die Gleichungen zweier Messungen, fällt W_A weg und die Steigung ΔU_g/Δf = h/e bleibt übrig. Die Frequenz erhält man aus f = c/λ.',
  }),
  val({
    key: 'photo-quantenausbeute',
    q: 'Eine Vakuumphotozelle wird mit Licht der Wellenlänge 405 nm und der Leistung 0,40 mW bestrahlt. Der Photostrom ist gesättigt und beträgt 0,15 µA. Wie viele Elektronen werden im Mittel pro 1000 auftreffende Photonen ausgelöst (h = 6,63·10⁻³⁴ J·s, c = 3,00·10⁸ m/s, e = 1,602·10⁻¹⁹ C)?',
    value: 1.15,
    unit: 'Elektronen pro 1000 Photonen',
    eps: 0.03,
    why: 'Die Photonenenergie ist h·c/λ = 4,91·10⁻¹⁹ J, also treffen 4,0·10⁻⁴ W / 4,91·10⁻¹⁹ J = 8,15·10¹⁴ Photonen pro Sekunde auf. Der Sättigungsstrom 1,5·10⁻⁷ A entspricht 1,5·10⁻⁷ A / 1,602·10⁻¹⁹ C = 9,36·10¹¹ Elektronen pro Sekunde. Das Verhältnis ist 9,36·10¹¹ / 8,15·10¹⁴ = 1,15·10⁻³: Im Mittel löst nur etwa jedes 870. Photon ein nachgewiesenes Elektron aus.',
    fw: 'Die Zahl der Photonen pro Sekunde folgt aus Leistung und Photonenenergie, N/t = P/(h·c/λ). Im Sättigungsbereich erreicht jedes ausgelöste Elektron die Anode, die Elektronenzahl pro Sekunde ist I/e. Der Quotient beider Zahlen heißt Quantenausbeute; sie ist kleiner als 1, weil nicht jedes Photon ein Elektron auslöst.',
  }),
  val({
    key: 'photo-klassische-zeit',
    q: 'Nach der klassischen Wellenvorstellung nimmt ein Elektron nur die Energie auf, die auf eine Kreisfläche vom Radius 0,10 nm (Atomquerschnitt) fällt. Die Intensität des Lichts ist 1,0 W/m², die Austrittsarbeit beträgt 2,0 eV. Wie lange müsste man mindestens warten, bis ein Elektron austreten könnte? Gib die Zeit in s an (e = 1,602·10⁻¹⁹ C).',
    value: 10.2,
    unit: 's',
    eps: 0.2,
    why: 'Die Fläche ist A = π·r² = π·(1,0·10⁻¹⁰ m)² = 3,14·10⁻²⁰ m², die aufgenommene Leistung P = I·A = 3,14·10⁻²⁰ W. Die nötige Energie ist W_A = 2,0 · 1,602·10⁻¹⁹ J = 3,20·10⁻¹⁹ J, also t = W_A/P ≈ 10,2 s. Beobachtet wird der Photostrom aber nach weniger als 10⁻⁹ s: Das klassische Wellenbild widerspricht dem Experiment, im Photonenbild genügt ein einziges Photon.',
    fw: 'Die Intensität I eines Lichtbündels ist die Leistung pro Fläche, I = P/A; die in der Zeit t auf eine Fläche A fallende Energie ist E = I·A·t. Im klassischen Bild sammelt ein Elektron Energie aus der Welle, die seinem Querschnitt entspricht, bis die Austrittsarbeit erreicht ist. Das Photonenbild kennt dagegen keine solche Ansammlungszeit.',
  }),
  ce({
    key: 'photo-ce-kennlinie',
    q: 'Die Kennlinie einer Vakuumphotozelle zeigt den Photostrom in Abhängigkeit von der angelegten Spannung. Ordne jeder Änderung die Folge für die Kennlinie zu.',
    pairs: [
      ['Die Lichtleistung wird bei gleicher Frequenz verdoppelt.', 'Der Sättigungsstrom verdoppelt sich, die Gegenspannung bleibt gleich.'],
      ['Die Frequenz wird bei gleicher Lichtleistung erhöht.', 'Die Gegenspannung wächst; es treffen weniger Photonen pro Sekunde ein.'],
      ['Die Kathode wird durch ein Metall mit kleinerer Austrittsarbeit ersetzt.', 'Die Gegenspannung bei gleichem Licht wird größer, die Grenzfrequenz kleiner.'],
      ['Die Gegenspannung wird über den Wert U_g hinaus weiter erhöht.', 'Der Photostrom bleibt null, kein Elektron erreicht die Anode.'],
    ],
    why: 'Der Sättigungsstrom ist bei gleicher Ausbeute je Photon proportional zur Zahl der Photonen pro Sekunde; sie wächst mit der Leistung, bei gleicher Leistung aber nimmt sie mit steigender Frequenz ab, weil jedes Photon mehr Energie trägt. Die Gegenspannung folgt aus e·U_g = h·f − W_A: Sie steigt mit f und sinkt mit W_A. Eine kleinere Austrittsarbeit senkt die Grenzfrequenz. Oberhalb von U_g erreichen selbst die schnellsten Elektronen die Anode nicht.',
    fw: 'Der Sättigungsstrom entspricht der Zahl der pro Sekunde ausgelösten Elektronen mal der Elementarladung. Die Gegenspannung, bei der der Strom auf null sinkt, misst die maximale kinetische Energie über e·U_g = E_kin,max. Die Zahl der Photonen pro Sekunde ist der Quotient aus Lichtleistung und Photonenenergie.',
    leftTitle: 'Änderung',
    rightTitle: 'Folge für die Kennlinie',
  }),
  ms({
    key: 'photo-ms-zwei-materialien',
    q: 'Für zwei Kathodenmaterialien A und B wurde jeweils die Gegenspannung U_g über der Lichtfrequenz f aufgetragen. Die Austrittsarbeit von A ist größer als die von B. Welche Aussagen über die beiden Ausgleichsgeraden sind richtig?',
    right: [
      'Beide Geraden sind parallel, ihre Steigung h/e ist gleich.',
      'Die Gerade von A schneidet die f-Achse bei der größeren Frequenz.',
      'Die auf f = 0 verlängerte Gerade von A liegt bei −W_A/e tiefer als die von B.',
    ],
    wrong: [
      'Die Gerade von A ist steiler, weil A mehr Energie je Photon benötigt.',
      'Beide Geraden schneiden die Frequenzachse bei derselben Grenzfrequenz.',
      'Die Steigung der Geraden ändert sich mit dem Kathodenmaterial.',
    ],
    why: 'Aus e·U_g = h·f − W_A folgt eine Gerade mit der Steigung h/e, die nur von Naturkonstanten abhängt. Das Material verschiebt die Gerade parallel: Eine größere Austrittsarbeit liefert eine größere Grenzfrequenz f_g = W_A/h und einen tieferen Achsenabschnitt −W_A/e.',
    fw: 'Trägt man die Gegenspannung über der Frequenz auf, ergibt die Einstein-Gleichung e·U_g = h·f − W_A eine Gerade. Steigung und Achsenabschnitte haben jeweils eine physikalische Bedeutung.',
  }),
  srt({
    key: 'photo-sort-hg-linien',
    q: 'Eine Photozelle mit der Austrittsarbeit 2,0 eV wird nacheinander mit fünf Spektrallinien einer Quecksilberdampflampe bestrahlt. Ordne die Linien nach der Gegenspannung, bei der der Photostrom verschwindet, beginnend mit der kleinsten. Eine Linie, die gar keinen Photostrom auslöst, steht am Anfang.',
    inOrder: [
      'rot, 691 nm',
      'gelb, 578 nm',
      'blau, 436 nm',
      'violett, 405 nm',
      'ultraviolett, 365 nm',
    ],
    why: 'Die Photonenenergien betragen 1,80 eV (691 nm), 2,15 eV (578 nm), 2,85 eV (436 nm), 3,07 eV (405 nm) und 3,40 eV (365 nm). Bei 1,80 eV liegt die Energie unter der Austrittsarbeit 2,0 eV: kein Photostrom. Für die anderen Linien ist U_g = E/e − 2,0 V, also 0,15 V, 0,85 V, 1,07 V und 1,40 V.',
    fw: 'Die Photonenenergie ist E = h·c/λ. Ein Photostrom setzt nur ein, wenn E mindestens so groß ist wie die Austrittsarbeit; sonst gibt es keine Gegenspannung, die man messen könnte. Für Linien oberhalb der Grenzfrequenz gilt e·U_g = E − W_A.',
  }),
  nl({
    key: 'photo-nl-hg-ug',
    q: 'Dieselbe Photozelle mit der Austrittsarbeit 2,0 eV wird mit vier Quecksilberlinien bestrahlt. Trage für jede Linie die Gegenspannung ein, bei der der Photostrom verschwindet (Raster 0,01 V, Toleranz 0,03 V; h = 6,63·10⁻³⁴ J·s, c = 3,00·10⁸ m/s, e = 1,602·10⁻¹⁹ C).',
    min: 0,
    max: 1.5,
    step: 0.25,
    labelEvery: 2,
    snap: 0.01,
    tolerance: 0.03,
    items: [
      { id: 'a', label: '578 nm', value: 0.15 },
      { id: 'b', label: '436 nm', value: 0.85 },
      { id: 'c', label: '405 nm', value: 1.07 },
      { id: 'd', label: '365 nm', value: 1.4 },
    ],
    solution: '578 nm: 0,15 V; 436 nm: 0,85 V; 405 nm: 1,07 V; 365 nm: 1,40 V',
    why: 'Mit h·c/e = 1241,6 eV·nm ist die Photonenenergie 1241,6 / λ: 2,15 eV (578 nm), 2,85 eV (436 nm), 3,07 eV (405 nm), 3,40 eV (365 nm). Nach Abzug von 2,0 eV bleiben 0,15 V, 0,85 V, 1,07 V und 1,40 V.',
    fw: 'Die Gegenspannung folgt aus e·U_g = h·c/λ − W_A. Das Produkt h·c/e hat den festen Zahlenwert 1241,6 eV·nm, sodass man die Photonenenergie in eV direkt aus der Wellenlänge in nm erhält. Die Gegenspannung in Volt hat dann denselben Zahlenwert wie die kinetische Energie in eV.',
    instruction: 'Ziehe jede Marke auf die passende Stelle der Zahlengeraden (Gegenspannung in V).',
  }),
  mc({
    key: 'photo-mc-verzoegerung',
    q: 'Mit Licht sehr kleiner Intensität und genügend hoher Frequenz setzt der Photostrom einer Vakuumphotozelle praktisch ohne Verzögerung ein, nach weniger als 10⁻⁹ s. Was folgt daraus für die Deutung des Photoeffekts?',
    right: 'Ein einzelnes Photon überträgt seine Energie gebündelt an ein Elektron, ein Ansammeln ist unnötig.',
    wrong: [
      'Die Welle verteilt ihre Energie auf alle Elektronen der Platte, sodass jedes sofort genug erhält.',
      'Die Elektronen sammeln Wellenenergie über Sekunden an; die Messung ist nur zu ungenau, um das zu zeigen.',
      'Das Metall wird zunächst erwärmt, und die Wärme löst die Elektronen ohne Verzögerung aus dem Gitter.',
    ],
    why: 'Nach der klassischen Wellenvorstellung müsste ein Elektron bei kleiner Intensität erst über Sekunden Energie aus der Welle ansammeln. Das beobachtete sofortige Einsetzen zeigt, dass die Energie in Portionen h·f übertragen wird, von denen eine einzige zum Austritt genügt, sobald h·f ≥ W_A gilt.',
    fw: 'Die Intensität eines Lichtbündels ist die Leistung pro Fläche, die in der Zeit t auf eine Fläche A fallende Energie ist E = I·A·t. Die Austrittsarbeit W_A ist die Mindestenergie, die ein Elektron zum Verlassen des Metalls braucht. Die Photonenvorstellung und die klassische Wellenvorstellung machen unterschiedliche Aussagen darüber, wie Energie auf ein Elektron übertragen wird.',
  }),
  mc({
    key: 'photo-mc-ohne-spannung',
    q: 'Eine Vakuumphotozelle wird mit Licht oberhalb der Grenzfrequenz bestrahlt, es liegt keine äußere Spannung an. Ein empfindliches Strommessgerät zeigt trotzdem einen kleinen Photostrom. Welche Erklärung trifft zu?',
    right: 'Elektronen mit genügend kinetischer Energie erreichen die Anode auch ohne beschleunigendes Feld.',
    wrong: [
      'Die Photozelle arbeitet wie eine Batterie, die durch das Licht von selbst eine Spannung erzeugt.',
      'Restgas im Glaskolben wird vom Licht ionisiert und leitet den Strom ohne Beteiligung der Kathode.',
      'Nur Elektronen ohne kinetische Energie erreichen die Anode; schnellere werden vom Feld zurückgehalten.',
    ],
    why: 'Die ausgelösten Elektronen starten mit kinetischen Energien bis E_kin,max in alle Richtungen. Ein Teil trifft die Anode, ohne dass ein Feld nötig wäre. Eine Gegenspannung U_g mit e·U_g = E_kin,max wäre erst nötig, um diesen Strom ganz zu unterdrücken.',
    fw: 'Beim äußeren Photoeffekt verlassen Elektronen die Kathode mit unterschiedlichen kinetischen Energien. Eine Gegenspannung bremst die Elektronen auf dem Weg zur Anode. Der Photostrom ist die Ladung, die pro Zeit die Anode erreicht.',
  }),
  pm({
    key: 'photo-pm-ekin-diagramm',
    q: 'In einem Diagramm wird E_kin,max der Photoelektronen über der Lichtfrequenz f aufgetragen; die Messwerte liegen auf einer Geraden. Ordne jedem Merkmal die Bedeutung zu.',
    pairs: [
      ['Steigung der Geraden', 'plancksches Wirkungsquantum h'],
      ['Schnittpunkt mit der f-Achse', 'Grenzfrequenz des Kathodenmaterials'],
      ['Achsenabschnitt auf der E-Achse (f = 0, verlängert)', 'negative Austrittsarbeit −W_A'],
      ['Gerade für ein anderes Kathodenmaterial', 'parallel verschoben, gleiche Steigung'],
    ],
    why: 'Die Einstein-Gleichung E_kin,max = h·f − W_A ist eine Geradengleichung. Die Steigung ist h, der Achsenabschnitt −W_A. Bei E_kin,max = 0 liegt die Grenzfrequenz f_g = W_A/h. Ein anderes Material ändert nur W_A, nicht h.',
    fw: 'Die Einstein-Gleichung des Photoeffekts lautet E_kin,max = h·f − W_A. Eine Gerade y = m·x + b hat eine Steigung m, einen Achsenabschnitt b und Schnittpunkte mit den Achsen; Parallelverschiebung ändert nur b. Das Kathodenmaterial geht nur über die Austrittsarbeit W_A ein.',
  }),
  mc({
    key: 'photo-mc-mehrphoton',
    q: 'Mit extrem kurzen, sehr intensiven Pulsen aus rotem Laserlicht (Photonenenergie 1,8 eV) werden aus einer Metallplatte mit der Austrittsarbeit 4,3 eV doch Elektronen ausgelöst, obwohl die Energie eines einzelnen Photons dafür nicht reicht. Welche Erklärung trifft zu?',
    right: 'Mehrere Photonen wirken nahezu gleichzeitig auf dasselbe Elektron, ihre Energien addieren sich.',
    wrong: [
      'Bei hoher Intensität steigt die Energie jedes einzelnen Photons über die Austrittsarbeit.',
      'Die Elektronen sammeln über lange Zeit Wellenenergie an, bis die Austrittsarbeit erreicht ist.',
      'Die Austrittsarbeit des Metalls sinkt bei hoher Lichtintensität unter die Photonenenergie.',
    ],
    why: 'Bei extremer Intensität treffen in sehr kurzer Zeit so viele Photonen auf ein Atom, dass zwei oder mehr nahezu gleichzeitig absorbiert werden können (Mehrphotonen-Photoeffekt). Bei 1,8 eV je Photon reichen zwei Photonen mit 3,6 eV noch nicht, drei Photonen mit 5,4 eV übersteigen die Austrittsarbeit 4,3 eV. Die Energie eines einzelnen Photons bleibt h·f, die Austrittsarbeit ist eine Materialeigenschaft.',
    fw: 'Die Energie eines einzelnen Photons ist h·f und hängt nur von der Frequenz ab. Die Austrittsarbeit W_A ist eine Eigenschaft des Materials. Die Intensität eines Lichtbündels gibt an, wie viel Energie pro Zeit und Fläche auftrifft.',
  }),
  ms({
    key: 'photo-ms-messfehler',
    q: 'Bei der Messung der Gegenspannung einer Vakuumphotozelle weicht die Kennlinie vom idealen Verlauf ab. Welche Aussagen über mögliche Einflüsse auf die Messung sind richtig?',
    right: [
      'Streulicht kann die Anode treffen und dort Elektronen auslösen, die als Gegenstrom fließen.',
      'Die Kennlinie läuft bei U_g flach aus, weil nur wenige Elektronen die maximale Energie besitzen.',
      'Verschiedene Elektrodenmaterialien erzeugen eine Kontaktspannung, die die abgelesene Spannung verschiebt.',
    ],
    wrong: [
      'Eine höhere Lichtintensität verschiebt U_g linear nach oben, weil mehr Elektronen die Anode erreichen.',
      'Das Voltmeter verbraucht einen Teil der Photonen und verfälscht so die Frequenz des Lichts.',
      'Der Abstand zwischen Lampe und Kathode bestimmt die Höhe der Gegenspannung U_g.',
    ],
    why: 'Nach e·U_g = h·f − W_A hängt die Gegenspannung nicht von der Intensität und damit nicht vom Lampenabstand ab. Real verfälschen Streulicht an der Anode (Gegenstrom), das allmähliche Auslaufen der Kennlinie bei den wenigen schnellsten Elektronen und die Kontaktspannung zwischen den Elektroden die Messung. Deshalb wertet man die Steigung mehrerer Messpunkte über der Frequenz aus, statt sich auf einen Einzelwert zu verlassen.',
    fw: 'Die Kennlinie einer Photozelle zeigt den Photostrom über der Spannung. Eine reale Photozelle besteht aus zwei Elektroden aus verschiedenen Materialien in einem Glaskolben, in dem das Licht auch gestreut werden kann. Die Verteilung der kinetischen Energien der ausgelösten Elektronen reicht von null bis E_kin,max.',
  }),
)

// ─── ph-j12lk-lb4-photon: Photonen, Impuls, Masse-Äquivalent, Strahlungsdruck, Zählstatistik ─────

const photon: Topic['generate'] = mixedVariants(
  val({
    key: 'photon-masse-gruen',
    q: 'Ein Photon des grünen Laserlichts hat die Wellenlänge 532 nm. Welche Masse ist seiner Energie nach E = m·c² zugeordnet? Gib das Ergebnis in 10⁻³⁶ kg an (h = 6,63·10⁻³⁴ J·s, c = 3,00·10⁸ m/s).',
    value: 4.15,
    unit: '10⁻³⁶ kg',
    eps: 0.07,
    why: 'Die Photonenenergie ist E = h·c/λ = 1,989·10⁻²⁵ J·m / 5,32·10⁻⁷ m = 3,74·10⁻¹⁹ J. Aus E = m·c² folgt m = E/c² = 3,74·10⁻¹⁹ J / 9,00·10¹⁶ m²/s² = 4,15·10⁻³⁶ kg. Das ist nur etwa das 4,6-Millionstel der Elektronenmasse. Das Photon hat trotzdem keine Ruhemasse; die Masse folgt allein aus seiner Energie.',
    fw: 'Nach der Beziehung E = m·c² entspricht jeder Energie E ein Masse-Äquivalent m = E/c². Für ein Photon ist die Ruhemasse null; das Masse-Äquivalent beschreibt, wie stark seine Energie zu Trägheit und Impuls beiträgt. Die Photonenenergie ist E = h·f = h·c/λ.',
  }),
  val({
    key: 'photon-sonne-massenverlust',
    q: 'Die Sonne strahlt die Leistung 3,85·10²⁶ W ab. Um wie viel nimmt ihre Masse dadurch pro Sekunde ab, wenn man die abgestrahlte Energie über E = m·c² in Masse umrechnet? Gib das Ergebnis in 10⁹ kg pro Sekunde an (c = 3,00·10⁸ m/s).',
    value: 4.28,
    unit: '10⁹ kg pro s',
    eps: 0.07,
    why: 'Pro Sekunde werden 3,85·10²⁶ J abgestrahlt. Das entspricht der Masse m = E/c² = 3,85·10²⁶ J / 9,00·10¹⁶ m²/s² = 4,28·10⁹ kg, also mehr als vier Millionen Tonnen pro Sekunde. Gemessen an der Sonnenmasse von etwa 2·10³⁰ kg ist das dennoch ein winziger Bruchteil.',
    fw: 'Energie und Masse sind über E = m·c² verknüpft: Wird Energie abgestrahlt, nimmt das strahlende System entsprechend an Masse ab. Die Leistung P ist die Energie pro Zeit; die Massenabnahme pro Zeit ist daher P/c². Dieser Zusammenhang gilt auch für Lichtquanten, die keine Ruhemasse besitzen.',
  }),
  val({
    key: 'photon-segel-kraft',
    q: 'Ein Sonnensegel mit der Fläche 400 m² steht senkrecht zum Sonnenlicht, dessen Intensität am Ort des Segels 1,36 kW/m² beträgt. Das Segel reflektiert das Licht vollständig. Wie groß ist die Kraft durch den Strahlungsdruck? Gib das Ergebnis in mN an (c = 3,00·10⁸ m/s).',
    value: 3.63,
    unit: 'mN',
    eps: 0.06,
    why: 'Bei vollständiger Reflexion kehrt jedes Photon seinen Impuls um und überträgt Δp = 2·E/c. Der Druck ist p = 2·I/c = 2 · 1360 W/m² / 3,00·10⁸ m/s = 9,07·10⁻⁶ Pa. Mit der Fläche 400 m² folgt F = p·A = 3,63·10⁻³ N = 3,63 mN. Das entspricht der Gewichtskraft einer Masse von knapp 0,4 g.',
    fw: 'Die Intensität I ist die Leistung pro Fläche. Ein vollständig absorbiertes Lichtbündel überträgt den Impuls E/c je Photon, ein vollständig reflektiertes den doppelten Wert. Der Strahlungsdruck ist die pro Zeit und Fläche übertragene Impulsänderung.',
  }),
  bar({
    key: 'photon-bar-druck-oberflaechen',
    q: 'Paralleles Licht der Intensität I trifft senkrecht auf drei gleich große Flächen. Baue das Säulendiagramm des Strahlungsdrucks in Einheiten von I/c: eine Fläche absorbiert alles, eine reflektiert die Hälfte der Photonen (der Rest wird absorbiert), eine reflektiert alles.',
    categories: ['absorbiert', '50 % refl.', 'reflektiert'],
    data: [1, 1.5, 2],
    yMax: 2,
    step: 0.5,
    yLabel: 'Druck in I/c',
    solution: 'absorbiert 1; halb reflektiert 1,5; vollständig reflektiert 2 (jeweils in Einheiten von I/c)',
    why: 'Ein absorbiertes Photon überträgt den Impuls E/c, ein reflektiertes 2·E/c. Der Druck ist damit (1 + R)·I/c mit dem Reflexionsanteil R. Für R = 0, 0,5 und 1 ergeben sich 1, 1,5 und 2 in Einheiten von I/c.',
    fw: 'Der Strahlungsdruck entsteht durch Impulsübertrag der Photonen auf die Fläche. Der Impuls eines Photons ist p = E/c. Der Reflexionsanteil R einer Fläche gibt an, welcher Teil der Photonen zurückgeworfen wird.',
  }),
  val({
    key: 'photon-sonnenlicht-zahl',
    q: 'Sonnenlicht hat auf der Erdoberfläche bei klarem Himmel etwa die Intensität 1,0 kW/m². Rechne vereinfachend mit der mittleren Wellenlänge 550 nm. Wie viele Photonen treffen pro Sekunde auf einen Quadratmeter? Gib das Ergebnis in 10²¹ pro m² und s an (h = 6,63·10⁻³⁴ J·s, c = 3,00·10⁸ m/s).',
    value: 2.77,
    unit: '10²¹ pro m² und s',
    eps: 0.05,
    why: 'Ein Photon von 550 nm trägt E = h·c/λ = 1,989·10⁻²⁵ J·m / 5,50·10⁻⁷ m = 3,62·10⁻¹⁹ J. Die Photonenstromdichte ist Intensität durch Photonenenergie: 1,0·10³ W/m² / 3,62·10⁻¹⁹ J = 2,77·10²¹ pro m² und s. Selbst auf einer Fläche von einem Quadratmikrometer treffen noch rund 2,8·10⁹ Photonen pro Sekunde ein.',
    fw: 'Die Intensität ist die Energie, die pro Zeit durch eine Fläche tritt. Besteht das Licht aus Photonen der Energie E = h·c/λ, ist die Zahl der Photonen pro Zeit und Fläche der Quotient aus Intensität und Photonenenergie. Bei Tageslicht ist diese Zahl so groß, dass die Quantelung nicht auffällt.',
  }),
  click({
    key: 'photon-click-spiegel-impuls',
    q: 'Ein Photon trifft schräg auf einen ebenen Spiegel, der waagerecht entlang der x-Achse liegt, und wird reflektiert. Sein Impuls ist vor der Reflexion (3 | −4), danach (3 | 4); ein Kästchen entspricht in beiden Richtungen derselben Impulseinheit, alle Pfeile beginnen im Ursprung. Markiere die Spitze des Impulspfeils, den der Spiegel bei der Reflexion aufnimmt.',
    x: 0,
    y: -8,
    xMin: -2,
    xMax: 6,
    yMin: -10,
    yMax: 6,
    markers: [
      { x: 3, y: -4, label: 'Photon vorher' },
      { x: 3, y: 4, label: 'Photon nachher' },
    ],
    solution: '(0 | −8)',
    why: 'Der Gesamtimpuls bleibt erhalten, der Spiegel nimmt die Impulsdifferenz auf: Δp = p_vorher − p_nachher = (3 | −4) − (3 | 4) = (0 | −8). Der Spiegel erhält also einen Impuls senkrecht zu seiner Oberfläche nach unten, die Komponente parallel zur Spiegelfläche bleibt beim Photon.',
    fw: 'Die Impulserhaltung gilt für die Vektoren: Die Summe der Impulse von Photon und Spiegel ist vor und nach der Reflexion gleich. Ein ruhender Spiegel hat vor der Reflexion den Impuls null.',
    instruction: 'Tippe auf die Spitze des Impulspfeils, den der Spiegel aufnimmt:',
  }),
  val({
    key: 'photon-energie-aus-impuls',
    q: 'Ein Photon hat den Impuls 2,2·10⁻²⁷ kg·m/s. Wie groß ist seine Energie? Gib das Ergebnis in eV an (c = 3,00·10⁸ m/s, e = 1,602·10⁻¹⁹ C).',
    value: 4.12,
    unit: 'eV',
    eps: 0.07,
    why: 'Für Photonen gilt p = E/c, also E = p·c = 2,2·10⁻²⁷ kg·m/s · 3,00·10⁸ m/s = 6,6·10⁻¹⁹ J. Umgerechnet mit 1 eV = 1,602·10⁻¹⁹ J ergibt das 4,12 eV. Die zugehörige Wellenlänge liegt bei etwa 300 nm, im UV-Bereich.',
    fw: 'Energie und Impuls eines Photons sind über E = p·c verknüpft, weil seine Ruhemasse null ist. Zusammen mit p = h/λ folgt E = h·c/λ. Zur Umrechnung in Elektronenvolt dient 1 eV = 1,602·10⁻¹⁹ J.',
  }),
  ms({
    key: 'photon-ms-strahlungsdruck',
    q: 'Ein Sonnensegel wird von Licht beschienen, das senkrecht auf das Segel trifft. Welche Aussagen zum Strahlungsdruck sind richtig?',
    right: [
      'Ein Spiegelsegel erfährt bei gleicher Intensität eine größere Kraft als ein schwarzes Segel.',
      'Die Kraft nimmt mit wachsendem Abstand zur Sonne wie 1/r² ab.',
      'Bei gleicher Leistung hängt die Kraft nicht von der Farbe des Lichts ab.',
    ],
    wrong: [
      'Rotes Licht übt bei gleicher Leistung eine größere Kraft aus als blaues Licht.',
      'Die Kraft hängt nicht von der Intensität ab, nur von der Segelmasse.',
      'Ein schwarzes Segel erfährt die doppelte Kraft eines Spiegelsegels.',
    ],
    why: 'Ein reflektiertes Photon überträgt den doppelten Impuls eines absorbierten. Die Intensität des Sonnenlichts fällt mit 1/r², und die Kraft F = (1 + R)·I·A/c folgt ihr. Bei fester Leistung ist F = P/c unabhängig von der Wellenlänge: Rotes Licht hat weniger Impuls je Photon, dafür mehr Photonen.',
    fw: 'Der Strahlungsdruck ergibt sich aus dem Impuls p = E/c der Photonen und ihrer Zahl pro Zeit. Die Intensität ist die Leistung pro Fläche; die Leistung von Lichtquellen verteilt sich auf die Kugelfläche 4π·r².',
  }),
  mc({
    key: 'photon-mc-komet',
    q: 'Der Staubschweif eines Kometen zeigt von der Sonne weg, obwohl die Sonne alle Teilchen anzieht. Wie erklärt man, dass kleine Staubteilchen dem Sonnenlicht stärker ausweichen als große Brocken?',
    right: 'Die Druckkraft wächst mit der Fläche, die Gravitation mit der Masse; bei kleinen Teilchen überwiegt der Druck.',
    wrong: [
      'Kleine Teilchen sind elektrisch geladen, große nicht; nur Ladungen werden vom Sonnenlicht abgelenkt.',
      'Das Sonnenlicht erwärmt große Brocken stärker, sie dehnen sich aus und bleiben deshalb in der Bahn.',
      'Der Sonnenwind aus geladenen Teilchen stößt kleine Staubteilchen stärker an, mit Licht hat das nichts zu tun.',
    ],
    why: 'Die Kraft des Strahlungsdrucks ist proportional zur beleuchteten Querschnittsfläche, also zum Quadrat der Teilchengröße. Die Gravitationskraft ist proportional zur Masse, also zur dritten Potenz der Größe. Bei kleinen Teilchen überwiegt deshalb der Strahlungsdruck; bei großen die Gravitation.',
    fw: 'Die Gravitation der Sonne zieht jeden Körper zu ihr hin. Verkleinert man einen Körper, ändern sich seine Oberfläche, sein Volumen und seine Masse unterschiedlich schnell.',
  }),
  srt({
    key: 'photon-sort-impuls',
    q: 'Fünf Quantenobjekte sind mit ihrer Energie angegeben. Ordne sie nach der Größe ihres Impulses, beginnend mit dem kleinsten (Elektronen und Protonen mit kinetischer Energie, nichtrelativistisch).',
    inOrder: [
      'Photon, 2,0 eV',
      'Elektron, 0,025 eV',
      'Elektron, 20 eV',
      'Photon, 12,4 keV',
      'Proton, 500 eV',
    ],
    why: 'Photon: p = E/c, also 1,07·10⁻²⁷ kg·m/s bei 2,0 eV und 6,6·10⁻²⁴ kg·m/s bei 12,4 keV. Teilchen mit Masse: p = √(2·m·E_kin), das Elektron mit 0,025 eV hat 8,5·10⁻²⁶ kg·m/s, mit 20 eV 2,4·10⁻²⁴ kg·m/s, das Proton mit 500 eV 5,2·10⁻²² kg·m/s. Selbst ein energiearmes Teilchen mit Masse hat oft mehr Impuls als ein Photon gleicher Energie.',
    fw: 'Für ein Photon gilt p = E/c, für ein Teilchen mit Masse bei kleiner Geschwindigkeit p = √(2·m·E_kin). Zum Vergleich genügt es, die Größenordnungen der Impulse zu bestimmen.',
  }),
  pm({
    key: 'photon-pm-abhaengigkeit',
    q: 'Das Licht einer Quelle wird bei gleicher Lichtleistung zu höherer Frequenz verschoben. Ordne jeder Größe zu, wie sie sich dabei verhält.',
    pairs: [
      ['Energie eines Photons', 'wächst proportional zur Frequenz'],
      ['Zahl der Photonen pro Sekunde', 'sinkt umgekehrt proportional zur Frequenz'],
      ['Geschwindigkeit der Photonen im Vakuum', 'bleibt unverändert gleich c'],
      ['Verhältnis p/E von Impuls zu Energie eines Photons', 'bleibt unverändert gleich 1/c'],
    ],
    why: 'E = h·f wächst mit f. Bei fester Leistung P = (N/t)·h·f muss die Zahl der Photonen pro Sekunde N/t = P/(h·f) mit steigender Frequenz sinken. Die Geschwindigkeit im Vakuum ist für alle Frequenzen c, und wegen p = E/c ist das Verhältnis p/E stets 1/c; der Impuls wächst also wie die Energie mit f.',
    fw: 'Ein Photon der Frequenz f trägt die Energie E = h·f und den Impuls p = E/c. Die Leistung eines Lichtbündels ist das Produkt aus Photonenzahl pro Zeit und Photonenenergie.',
  }),
  ce({
    key: 'photon-ce-zaehlung',
    q: 'Ein Photonenzähler registriert ein schwaches Lichtbündel. Ordne jeder Änderung die Folge für die Messung zu (die Photonen treffen zufällig, aber mit konstanter mittlerer Rate ein).',
    pairs: [
      ['Die Lichtleistung am Detektor wird halbiert.', 'Die mittlere Zählrate halbiert sich.'],
      ['Die Messzeit wird vervierfacht.', 'Die relative Schwankung der Zählzahl halbiert sich.'],
      ['Bei gleicher Leistung wird die Wellenlänge verdoppelt.', 'Die mittlere Zählrate verdoppelt sich.'],
      ['Die gezählte Photonenzahl wird um den Faktor 100 größer.', 'Die relative Schwankung sinkt auf ein Zehntel.'],
    ],
    why: 'Die Zählrate ist Leistung geteilt durch Photonenenergie. Halbe Leistung heißt halbe Rate; doppelte Wellenlänge heißt halbe Photonenenergie und damit doppelte Rate. Die Schwankung der Zählzahl N beträgt etwa √N, die relative Schwankung also 1/√N: Vierfache Messzeit gibt vierfaches N und halbe relative Schwankung, hundertfaches N ein Zehntel.',
    fw: 'Die mittlere Zählrate eines Detektors ist der Quotient aus Lichtleistung und Photonenenergie. Bei zufällig eintreffenden Photonen schwankt die Zählzahl N von Messung zu Messung um etwa √N; die relative Schwankung ist 1/√N.',
    leftTitle: 'Änderung',
    rightTitle: 'Folge',
  }),
  mc({
    key: 'photon-mc-halbe-energie',
    q: 'Ein Schüler will aus der Masse-Äquivalenz m = h·f/c² die kinetische Energie eines Photons als ½·m·c² berechnen. Was ist dazu richtig?',
    right: 'Das ist falsch: Die gesamte Photonenenergie ist h·f = m·c², eine Ruhemasse gibt es nicht.',
    wrong: [
      'Das ist richtig: Photonen bewegen sich mit c, also gilt für sie die kinetische Energie ½·m·v².',
      'Das ist richtig, die andere Hälfte der Energie steckt im Impuls des Photons.',
      'Das ist falsch: Photonen haben keine Energie, nur einen Impuls p = h/λ.',
    ],
    why: 'Die Formel ½·m·v² gilt für Körper mit Ruhemasse bei kleinen Geschwindigkeiten. Ein Photon hat keine Ruhemasse, seine gesamte Energie ist h·f. Das Masse-Äquivalent m = h·f/c² ist nur eine andere Schreibweise dieser Energie: h·f = m·c².',
    fw: 'Energie und Masse sind über E = m·c² verknüpft. Die Energie eines Photons ist E = h·f, sein Impuls p = E/c. Welche Formel für die kinetische Energie gilt, hängt davon ab, ob ein Objekt eine Ruhemasse besitzt und wie schnell es sich bewegt.',
  }),
  mc({
    key: 'photon-mc-anzahl-pro-joule',
    q: 'Zwei Lichtquellen senden je 1 J Strahlungsenergie aus: ein Radiosender (Wellenlänge 3 m) und eine Röntgenröhre (Wellenlänge 0,1 nm). Was gilt für die Zahl der Photonen?',
    right: 'Beim Radiosender sind es viel mehr Photonen, weil jedes Photon nur sehr wenig Energie trägt.',
    wrong: [
      'Bei der Röntgenröhre sind es viel mehr Photonen, weil kurzwellige Strahlung mehr Photonen enthält.',
      'Beide senden gleich viele Photonen aus, da die Gesamtenergie jeweils gleich ist.',
      'Beim Radiosender sind es weniger Photonen, weil Radiowellen keine Photonen enthalten.',
    ],
    why: 'Die Zahl der Photonen ist N = E_gesamt/(h·c/λ) und damit proportional zur Wellenlänge. Das Verhältnis der Wellenlängen 3 m zu 0,1 nm ist 3·10¹⁰: Der Radiosender sendet bei gleicher Energie etwa 30 Milliarden Mal mehr Photonen aus, die jeweils sehr energiearm sind.',
    fw: 'Die Energie eines Photons ist E = h·c/λ und wächst mit abnehmender Wellenlänge. Die Zahl der Photonen bei gegebener Gesamtenergie ist der Quotient aus Gesamtenergie und Photonenenergie. Das gilt für den ganzen Spektralbereich von Radiowellen bis zur Röntgenstrahlung.',
  }),
  ms({
    key: 'photon-ms-zaehlstatistik',
    q: 'Ein Detektor zählt die Photonen eines schwachen, zeitlich konstanten Lichtstroms in aufeinanderfolgenden, gleich langen Zeitintervallen. Als Regel gilt: Bei im Mittel N gezählten Photonen schwankt die Zählzahl typisch um √N. Welche Aussagen sind richtig?',
    right: [
      'Die Zählzahlen schwanken von Intervall zu Intervall zufällig um einen Mittelwert.',
      'Bei im Mittel 400 gezählten Photonen beträgt die relative Schwankung etwa 5 %.',
      'Auch mit einem idealen Detektor bleibt die Schwankung bestehen, sie hängt mit der Quantelung des Lichts zusammen.',
    ],
    wrong: [
      'Bei konstanter Lichtleistung zählt der Detektor in jedem Intervall genau dieselbe Zahl.',
      'Die relative Schwankung wächst mit der mittleren Photonenzahl.',
      'Die Schwankung verschwindet, wenn der Detektor jedes Photon sicher nachweist.',
    ],
    why: 'Photonen treffen zufällig ein; selbst bei konstanter mittlerer Rate variiert die Zahl pro Intervall. Die Schwankung beträgt etwa √N, die relative Schwankung 1/√N und wird bei größerem N kleiner. Dieses Schrotrauschen ist keine Gerätestörung, es gehört zum Wesen des in Quanten auftretenden Lichts.',
    fw: 'Ein Photonenzähler registriert einzelne Ereignisse. In aufeinanderfolgenden gleich langen Intervallen erhält man Zählzahlen, deren Mittelwert und Streuung man bestimmen kann. Die Streuung einer Messreihe ist die typische Abweichung der Einzelwerte vom Mittelwert.',
  }),
  val({
    key: 'photon-auge-schwelle',
    q: 'Das dunkeladaptierte menschliche Auge kann bei der Wellenlänge 510 nm schon eine Lichtleistung von etwa 2·10⁻¹⁷ W wahrnehmen (grobe Schätzung für die Leistung, die auf die Netzhaut fällt). Wie viele Photonen treffen dabei pro Sekunde ein? Gib das Ergebnis in Photonen pro Sekunde an (h = 6,63·10⁻³⁴ J·s, c = 3,00·10⁸ m/s).',
    value: 51.3,
    unit: 'Photonen pro Sekunde',
    eps: 1,
    why: 'Ein Photon von 510 nm trägt E = h·c/λ = 1,989·10⁻²⁵ J·m / 5,10·10⁻⁷ m = 3,90·10⁻¹⁹ J. Bei der Leistung 2·10⁻¹⁷ W treffen 2·10⁻¹⁷ J/s / 3,90·10⁻¹⁹ J ≈ 51 Photonen pro Sekunde ein. Selbst bei dieser winzigen Leistung lässt sich das Licht also noch in einzelne, abzählbare Photonen auflösen.',
    fw: 'Die Zahl der Photonen pro Sekunde ist der Quotient aus Lichtleistung und Photonenenergie. Die Energie eines einzelnen Photons folgt aus E = h·c/λ.',
  }),
  mc({
    key: 'photon-mc-uv-bindung',
    q: 'Ultraviolette Strahlung kann bei geringer Leistung Moleküle in Zellen schädigen, während die weit leistungsstärkere Wärmestrahlung eines Heizstrahlers dies nicht tut. Welche Erklärung trifft zu?',
    right: 'Ein einzelnes UV-Photon trägt genug Energie, um eine chemische Bindung zu lösen; ein Infrarot-Photon nicht.',
    wrong: [
      'Infrarotstrahlung hat die kleinere Wellenlänge und wird deshalb schon an der Hautoberfläche vollständig absorbiert.',
      'Die Gesamtenergie der UV-Strahlung ist immer größer, weil Photonen im UV häufiger auftreten als im Infraroten.',
      'Ultraviolette Strahlung besitzt einen größeren Impuls je Sekunde und schiebt die Moleküle auseinander.',
    ],
    why: 'Die Energie eines Photons ist E = h·c/λ und wächst mit kleiner werdender Wellenlänge. Ein UV-Photon (z. B. 254 nm, 4,9 eV) liegt in der Größenordnung chemischer Bindungsenergien von einigen eV, ein Infrarot-Photon (10 µm, 0,12 eV) bei weniger als einem Zehntel davon. Auch sehr viele Infrarot-Photonen erwärmen nur, weil ihre Energie sich nicht auf ein einzelnes Molekül sammelt.',
    fw: 'Die Energie eines Photons ist E = h·c/λ. Chemische Bindungsenergien liegen in der Größenordnung von einigen Elektronenvolt. Ein Molekül nimmt die Energie eines Lichtbündels in einzelnen Photonenportionen auf.',
  }),
  pm({
    key: 'photon-pm-phaenomene',
    q: 'Ordne jedem Phänomen die Eigenschaft des Photons zu, mit der man es am einfachsten beschreibt.',
    pairs: [
      ['Photoeffekt an einer Zinkplatte', 'Energie E = h·f eines einzelnen Photons'],
      ['Kraft auf ein Sonnensegel', 'Impuls p = E/c der Photonen'],
      ['Schwankende Zählrate bei schwachem Licht', 'zufälliges Eintreffen einzelner Photonen'],
      ['Massenabnahme eines strahlenden Sterns', 'Masse-Äquivalent E/c² der abgestrahlten Energie'],
    ],
    why: 'Der Photoeffekt hängt von der Energie je Photon ab, der Strahlungsdruck vom Impuls p = E/c. Die Zählschwankungen kommen vom zufälligen Eintreffen einzelner Photonen. Ein Stern strahlt Energie ab und verliert dadurch nach E = m·c² Masse.',
    fw: 'Ein Photon der Frequenz f trägt die Energie E = h·f und den Impuls p = E/c. Zwischen Energie und Masse besteht die Beziehung E = m·c².',
  }),
)

// ─── ph-j12lk-lb4-photonengas: Photonenenergie und Spektrum ───────────────────

const photonengas: Topic['generate'] = mixedVariants(
  val({
    key: 'spektrum-duane-hunt-25kv',
    q: 'Eine Röntgenröhre wird mit der Beschleunigungsspannung 25 kV betrieben. Welche kürzeste Wellenlänge enthält die Bremsstrahlung? Gib die Grenzwellenlänge in pm an (h = 6,63·10⁻³⁴ J·s, c = 3,00·10⁸ m/s, e = 1,602·10⁻¹⁹ C).',
    value: 49.7,
    unit: 'pm',
    eps: 0.8,
    why: 'Die energiereichsten Photonen entstehen, wenn ein Elektron seine gesamte kinetische Energie e·U in einem einzigen Photon abgibt: e·U = h·c/λ_min. Also λ_min = h·c/(e·U) = 1,989·10⁻²⁵ J·m / (1,602·10⁻¹⁹ C · 2,5·10⁴ V) = 4,97·10⁻¹¹ m = 49,7 pm.',
    fw: 'Im Spektrum der Bremsstrahlung gibt es eine kürzeste Wellenlänge, die Grenzwellenlänge nach Duane und Hunt. Sie gehört zu Photonen, die die gesamte kinetische Energie e·U eines Elektrons tragen. Die Photonenenergie hängt über E = h·c/λ mit der Wellenlänge zusammen.',
  }),
  val({
    key: 'spektrum-h-aus-grenzwellenlaenge',
    q: 'Bei der Beschleunigungsspannung 20,0 kV beträgt die kurzwellige Grenze des Röntgenspektrums 62,0 pm. Bestimme daraus das plancksche Wirkungsquantum in 10⁻³⁴ J·s (c = 3,00·10⁸ m/s, e = 1,602·10⁻¹⁹ C).',
    value: 6.62,
    unit: '10⁻³⁴ J·s',
    eps: 0.1,
    why: 'An der Grenze gilt e·U = h·c/λ_min, also h = e·U·λ_min/c = 1,602·10⁻¹⁹ C · 2,00·10⁴ V · 6,20·10⁻¹¹ m / 3,00·10⁸ m/s = 6,62·10⁻³⁴ J·s. Diese Methode gehört zu den genauesten Bestimmungen von h, weil sie nur Spannung und Wellenlänge benötigt.',
    fw: 'Die Beziehung e·U = h·c/λ_min verknüpft die Beschleunigungsspannung mit der kurzwelligen Grenze des Röntgenspektrums. Sie lässt sich nach h auflösen, wenn die beiden Messgrößen und die Konstanten c und e bekannt sind. Die Grenzwellenlänge misst man mit einem Kristall, dessen Netzebenenabstand bekannt ist.',
  }),
  click({
    key: 'spektrum-click-grenze-40kv',
    q: 'Das Diagramm zeigt Punkte des Bremsspektrums einer Röntgenröhre bei der Beschleunigungsspannung 40 kV. Waagerechte Achse x: Wellenlänge in pm, senkrechte Achse y: Intensität in willkürlichen Einheiten. Markiere den Punkt auf der Wellenlängenachse, bei dem das Spektrum beginnt (auf ganze pm genau, h = 6,63·10⁻³⁴ J·s, c = 3,00·10⁸ m/s, e = 1,602·10⁻¹⁹ C).',
    x: 31,
    y: 0,
    xMin: 24,
    xMax: 60,
    yMax: 10,
    markers: [
      { x: 35, y: 3 },
      { x: 40, y: 6 },
      { x: 46, y: 8 },
      { x: 56, y: 7 },
      { x: 60, y: 6 },
    ],
    solution: '(31 | 0), also λ_min ≈ 31 pm',
    why: 'Die Grenzwellenlänge folgt aus e·U = h·c/λ_min: λ_min = 1,989·10⁻²⁵ J·m / (1,602·10⁻¹⁹ C · 4,0·10⁴ V) = 3,10·10⁻¹¹ m ≈ 31 pm. Links davon sind keine Photonen mehr möglich, das Kontinuum bricht dort ab. Die dargestellten Punkte gehören zur Kurve rechts der Grenze.',
    fw: 'Die Bremsstrahlung ist ein kontinuierliches Spektrum, das an der Grenzwellenlänge λ_min nach kurzen Wellenlängen abbricht. Zu dieser Grenze gehört die höchste Photonenenergie, die ein Elektron mit der Energie e·U abgeben kann. Aus Spannung und Konstanten lässt sich λ_min berechnen.',
    instruction: 'Tippe auf den Punkt der Wellenlängenachse, an dem das Spektrum beginnt:',
  }),
  draw({
    key: 'spektrum-draw-emax',
    q: 'Zeichne die Gerade, die die höchste Photonenenergie der Röntgenbremsstrahlung in Abhängigkeit von der Beschleunigungsspannung zeigt. Waagerechte Achse x: Spannung in kV, senkrechte Achse y: höchste Photonenenergie in keV.',
    scene: {
      xRange: [0, 30],
      yRange: [0, 30],
      cellSize: 16,
      snap: 'integer',
      objects: [{ id: 'sol-1', kind: 'line', x1: 0, y1: 0, x2: 20, y2: 20 }],
    },
    tools: ['select', 'line', 'delete'],
    tol: 0.08,
    solution: 'Ursprungsgerade durch (0 | 0) und (20 | 20), y = x',
    why: 'Ein Elektron, das die Spannung U durchläuft, hat die Energie e·U. Bei 1 kV sind das 1 keV, bei 20 kV genau 20 keV. Die höchste Photonenenergie in keV hat daher denselben Zahlenwert wie die Spannung in kV: eine Ursprungsgerade mit der Steigung 1.',
    fw: 'Die Energie eines Elektrons nach Durchlaufen der Spannung U ist E = e·U. Die Bremsstrahlung entsteht, wenn Elektronen in der Anode abgebremst werden und dabei Photonen aussenden.',
    instruction: 'Wähle das Werkzeug „Gerade“ und setze zwei Punkte der Geraden:',
  }),
  val({
    key: 'spektrum-led-h-differenz',
    q: 'Zwei LEDs werden mit langsam steigender Spannung betrieben. Die blaue LED (450 nm) beginnt bei 2,76 V zu leuchten, die rote LED (650 nm) bei 1,91 V. Bestimme aus diesen Schwellspannungen das plancksche Wirkungsquantum in 10⁻³⁴ J·s (c = 3,00·10⁸ m/s, e = 1,602·10⁻¹⁹ C). Nutze e·U_s = h·c/λ + b mit einer unbekannten, für beide LEDs gleichen Konstante b.',
    value: 6.64,
    unit: '10⁻³⁴ J·s',
    eps: 0.1,
    why: 'Die Differenz beider Gleichungen eliminiert b: e·(U₁ − U₂) = h·c·(1/λ₁ − 1/λ₂). Mit U₁ − U₂ = 0,85 V und 1/450 nm − 1/650 nm = 2,222·10⁶ m⁻¹ − 1,538·10⁶ m⁻¹ = 6,84·10⁵ m⁻¹ folgt h = 1,602·10⁻¹⁹ C · 0,85 V / (3,00·10⁸ m/s · 6,84·10⁵ m⁻¹) ≈ 6,64·10⁻³⁴ J·s.',
    fw: 'In einer Leuchtdiode gibt ein Elektron beim Übergang über die Grenzschicht Energie ab, die ein Photon der Energie h·c/λ erzeugt. Die Schwellspannung U_s ist daher ungefähr proportional zu 1/λ; ein konstanter Zusatzterm fasst Verluste durch Kontakte zusammen. Aus der Steigung von U_s über 1/λ ergibt sich h/e.',
  }),
  volt({
    key: 'spektrum-volt-set-led',
    mode: 'set',
    q: 'Eine blaugrüne LED sendet Licht der Wellenlänge 496 nm aus. Stelle am Voltmeter die Spannung ein, bei der ein Elektron beim Durchlaufen der LED gerade die Energie eines Photons dieses Lichts abgeben kann (h = 6,63·10⁻³⁴ J·s, c = 3,00·10⁸ m/s, e = 1,602·10⁻¹⁹ C).',
    max: 4,
    majorStep: 1,
    minorStep: 0.1,
    value: 2.5,
    why: 'Die Photonenenergie beträgt h·c/λ = 1,989·10⁻²⁵ J·m / 4,96·10⁻⁷ m = 4,01·10⁻¹⁹ J = 2,50 eV. Ein Elektron erreicht diese Energie nach Durchlaufen der Spannung U = 2,50 V, denn e·U = h·c/λ. Der Zeiger gehört auf den Strich 2,5 V.',
    fw: 'Ein Elektron, das die Spannung U durchläuft, kann höchstens die Energie e·U abgeben. Damit ein Photon der Energie h·c/λ entstehen kann, muss e·U mindestens so groß sein. Das Produkt h·c/e hat den Zahlenwert 1241,6 eV·nm.',
  }),
  nl({
    key: 'spektrum-nl-led-schwellen',
    q: 'Vier LEDs senden Licht der angegebenen Wellenlänge aus. Trage für jede LED die Spannung ein, bei der die Photonenenergie gerade erreicht wird, auf 0,02 V genau mit der Toleranz 0,05 V (h = 6,63·10⁻³⁴ J·s, c = 3,00·10⁸ m/s, e = 1,602·10⁻¹⁹ C).',
    min: 1,
    max: 3.5,
    step: 0.5,
    labelEvery: 1,
    snap: 0.02,
    tolerance: 0.05,
    items: [
      { id: 'a', label: '940 nm', value: 1.32 },
      { id: 'b', label: '660 nm', value: 1.88 },
      { id: 'c', label: '525 nm', value: 2.36 },
      { id: 'd', label: '405 nm', value: 3.06 },
    ],
    solution: '940 nm: 1,32 V; 660 nm: 1,88 V; 525 nm: 2,36 V; 405 nm: 3,06 V',
    why: 'Die Schwellspannung ist U = h·c/(e·λ) = 1241,6 V·nm / λ. Das ergibt 1,32 V (940 nm), 1,88 V (660 nm), 2,36 V (525 nm) und 3,07 V (405 nm); die Marke für 405 nm liegt auf dem Raster bei 3,06 V. Je kürzer die Wellenlänge, desto höher die nötige Spannung.',
    fw: 'Die Spannung, bei der ein Elektron die Photonenenergie h·c/λ gewinnt, ist U = h·c/(e·λ). Der Faktor h·c/e hat den Wert 1241,6 V·nm. Infrarote LEDs benötigen deshalb kleinere Spannungen als blaue oder violette.',
    instruction: 'Ziehe jede Marke auf die passende Stelle der Zahlengeraden (Spannung in V).',
  }),
  val({
    key: 'spektrum-led-leistung',
    q: 'Eine blaue LED (450 nm) wird mit dem Strom 20 mA betrieben. Jedes durchfließende Elektron erzeugt höchstens ein Photon. Wie groß ist die höchstmögliche Strahlungsleistung? Gib das Ergebnis in mW an (h = 6,63·10⁻³⁴ J·s, c = 3,00·10⁸ m/s, e = 1,602·10⁻¹⁹ C).',
    value: 55.2,
    unit: 'mW',
    eps: 0.9,
    why: 'Pro Sekunde fließen N = I/e = 0,020 A / 1,602·10⁻¹⁹ C = 1,25·10¹⁷ Elektronen. Ein Photon von 450 nm hat E = h·c/λ = 4,42·10⁻¹⁹ J = 2,76 eV. Höchstens leistet die LED also P = N·E = 1,25·10¹⁷ · 4,42·10⁻¹⁹ J = 55,2 mW. Gleichwertig: P = I · (h·c/(e·λ)) = 0,020 A · 2,76 V.',
    fw: 'Die Stromstärke gibt an, wie viele Elektronen pro Sekunde durch die LED fließen, I = N·e/t. Erzeugt jedes Elektron höchstens ein Photon, ist die Photonenzahl pro Sekunde höchstens N/t. Die Strahlungsleistung ist das Produkt aus dieser Zahl und der Photonenenergie.',
  }),
  srt({
    key: 'spektrum-sort-energie',
    q: 'Fünf Strahlungsquellen senden Photonen der angegebenen Wellenlänge aus. Ordne sie nach der Energie ihrer Photonen, beginnend mit der kleinsten.',
    inOrder: [
      'Mikrowellenherd, 12 cm',
      'Wärmebildkamera, 10 µm',
      'gelbes Licht, 589 nm',
      'Entkeimungslampe, UV-C 254 nm',
      'Röntgenröhre, 0,05 nm',
    ],
    why: 'Die Photonenenergie ist E = h·c/λ und damit umgekehrt proportional zur Wellenlänge. Die Reihenfolge nach wachsender Energie ist die Reihenfolge nach abnehmender Wellenlänge: 12 cm (etwa 10 µeV), 10 µm (0,12 eV), 589 nm (2,1 eV), 254 nm (4,9 eV), 0,05 nm (25 keV).',
    fw: 'Die Energie eines Photons ist E = h·c/λ. Das gilt für das gesamte elektromagnetische Spektrum von Radiowellen bis zur Gammastrahlung.',
  }),
  pm({
    key: 'spektrum-pm-energiebereiche',
    q: 'Ordne jeder Strahlung die Größenordnung der Energie ihrer Photonen zu (h·c/e = 1241,6 eV·nm).',
    pairs: [
      ['Mikrowellenherd, Frequenz 2,45 GHz', 'rund 10 µeV'],
      ['Wärmebildkamera, Wellenlänge 10 µm', 'rund 0,1 eV'],
      ['grünes Licht, Wellenlänge 550 nm', 'rund 2 eV'],
      ['UV-C-Strahlung, Wellenlänge 254 nm', 'rund 5 eV'],
      ['Röntgenstrahlung, Wellenlänge 0,02 nm', 'rund 60 keV'],
    ],
    why: 'Mit E = h·f und E = 1241,6 eV·nm / λ ergibt sich: 2,45 GHz → 1,0·10⁻⁵ eV; 10 µm → 0,124 eV; 550 nm → 2,26 eV; 254 nm → 4,89 eV; 0,02 nm → 62 keV. Die Energien überstreichen viele Größenordnungen, von weit unterhalb chemischer Bindungsenergien bis weit darüber.',
    fw: 'Photonenenergie und Frequenz sind proportional, E = h·f, Photonenenergie und Wellenlänge umgekehrt proportional, E = h·c/λ. Für Rechnungen in Elektronenvolt ist der Zahlenwert h·c/e = 1241,6 eV·nm nützlich. Bei Frequenzen im Gigahertzbereich ist h = 4,136·10⁻¹⁵ eV·s hilfreich.',
  }),
  ms({
    key: 'spektrum-ms-roentgen',
    q: 'Welche Aussagen über das Bremsspektrum einer Röntgenröhre sind richtig?',
    right: [
      'Die kürzeste Wellenlänge hängt nur von der Beschleunigungsspannung ab.',
      'Ein größerer Anodenstrom erhöht die Intensität, nicht die Grenzwellenlänge.',
      'An der Grenzwellenlänge tragen die Photonen die gesamte Elektronenenergie e·U.',
    ],
    wrong: [
      'Ein größerer Anodenstrom verschiebt die Grenzwellenlänge zu kürzeren Wellen.',
      'Die Grenzwellenlänge wird vom Anodenmaterial bestimmt, nicht von der Spannung.',
      'Bei höherer Beschleunigungsspannung wird die Grenzwellenlänge größer.',
    ],
    why: 'Die Grenzwellenlänge folgt aus e·U = h·c/λ_min und hängt allein von U ab, nicht vom Material und nicht vom Strom. Der Strom bestimmt, wie viele Elektronen pro Sekunde auftreffen, und damit die Intensität. Höhere Spannung verschiebt die Grenze zu kürzeren Wellen.',
    fw: 'Die Bremsstrahlung entsteht beim Abbremsen der Elektronen in der Anode. Ihre Photonen können höchstens die Energie e·U besitzen, die ein Elektron beim Durchlaufen der Spannung U gewinnt. Die Zahl der Photonen pro Sekunde hängt von der Zahl der auftreffenden Elektronen ab.',
  }),
  ce({
    key: 'spektrum-ce-roentgenroehre',
    q: 'An einer Röntgenröhre werden Betriebsgrößen geändert. Ordne jeder Änderung die Folge für das Bremsspektrum zu.',
    pairs: [
      ['Die Beschleunigungsspannung wird verdoppelt.', 'Die Grenzwellenlänge halbiert sich.'],
      ['Der Anodenstrom wird verdoppelt.', 'Die Intensität verdoppelt sich, die Grenzwellenlänge bleibt.'],
      ['Das Anodenmaterial wird bei gleicher Spannung gewechselt.', 'Die Grenzwellenlänge bleibt unverändert.'],
      ['Die Spannung wird auf drei Viertel gesenkt.', 'Die Grenzwellenlänge wird um ein Drittel größer.'],
    ],
    why: 'Wegen λ_min = h·c/(e·U) ist die Grenzwellenlänge umgekehrt proportional zur Spannung: doppelte Spannung halbe Wellenlänge, drei Viertel der Spannung vier Drittel der Wellenlänge (+ 33 %). Strom und Material beeinflussen die Grenze nicht; der Strom bestimmt die Photonenzahl pro Sekunde.',
    fw: 'Die kurzwellige Grenze der Bremsstrahlung ist λ_min = h·c/(e·U). Der Anodenstrom gibt an, wie viele Elektronen pro Sekunde auf die Anode treffen.',
    leftTitle: 'Änderung',
    rightTitle: 'Folge',
  }),
  mc({
    key: 'spektrum-mc-kontinuum',
    q: 'Warum zeigt das Spektrum der Bremsstrahlung ein Kontinuum mit einer scharfen kurzwelligen Grenze?',
    right: 'Elektronen geben beim Abbremsen unterschiedlich viel Energie ab, höchstens aber ihre gesamte Energie e·U.',
    wrong: [
      'Jedes Elektron sendet ein Photon mit seiner ganzen Energie, die Streuung stammt aus der Heizspannung.',
      'Das Anodenmaterial legt eine feste Photonenenergie fest, das Kontinuum ist Messungenauigkeit.',
      'Die Photonen verlieren auf dem Weg zur Anode Energie, die Grenze ist die Anodenspannung selbst.',
    ],
    why: 'Ein Elektron wird in der Anode in mehreren Stößen und damit stufenweise abgebremst und gibt dabei Photonen unterschiedlicher Energie ab. Die größte Energie eines Photons ist die gesamte Elektronenenergie e·U, was die scharfe Grenze bei λ_min bedingt.',
    fw: 'Ein Elektron durchläuft die Spannung U und trifft mit der Energie e·U auf die Anode. Beim Abbremsen entstehen Photonen der Energie h·c/λ. Die Bremsstrahlung ist ein kontinuierliches Spektrum mit einer kürzesten Wellenlänge.',
  }),
  mc({
    key: 'spektrum-mc-led-deutung',
    q: 'Eine LED beginnt bei der Schwellspannung U_s zu leuchten; e·U_s entspricht etwa der Energie der ausgesandten Photonen. Wie deutet man das?',
    right: 'Ein Elektron gibt höchstens e·U ab; nur wenn e·U ≥ h·f gilt, kann ein Photon entstehen.',
    wrong: [
      'Die Spannung erhitzt die Leuchtschicht, die Farbe des Lichts folgt aus ihrer Temperatur.',
      'Die Schwellspannung hängt nur vom Strom durch die LED ab, nicht von der Farbe des Lichts.',
      'Jedes Photon entsteht aus zwei Elektronen, deshalb muss die Spannung doppelt so groß sein.',
    ],
    why: 'In der LED rekombinieren Elektronen und Löcher an der Grenzschicht; die frei werdende Energie wird als Photon abgestrahlt. Die Spannung bestimmt, welche Energie ein Elektron höchstens mitbringt. Reicht e·U nicht für h·f, entsteht kein Licht dieser Farbe: blaue LEDs brauchen mehr Spannung als rote.',
    fw: 'Ein Elektron, das die Spannung U durchläuft, nimmt die Energie e·U auf. Die Energie eines Photons ist E = h·f. Die Schwellspannung einer LED hängt deshalb mit der Farbe des ausgesandten Lichts zusammen.',
  }),
  mc({
    key: 'spektrum-mc-kuehlung',
    q: 'Eine Röntgenröhre wird mit 30 kV und 10 mA betrieben, die Anode muss aber gekühlt werden. Welche Begründung trifft zu?',
    right: 'Nur ein kleiner Bruchteil der Elektronenenergie wird zu Röntgenstrahlung, der Rest erwärmt die Anode.',
    wrong: [
      'Die Röntgenphotonen heizen die Anode beim Austritt aus dem Metall auf, weil sie dabei Energie abgeben.',
      'Die heiße Kathode strahlt Wärme auf die Anode, die das Röntgenspektrum verschiebt.',
      'Bei höherer Temperatur wird die Grenzwellenlänge größer, deshalb muss die Anode kühl bleiben.',
    ],
    why: 'Die elektrische Leistung beträgt 30 kV · 10 mA = 300 W. Weit weniger als ein Prozent davon wird als Röntgenstrahlung abgestrahlt, der Rest wird durch Stöße mit den Atomen der Anode zu Wärme. Ohne Kühlung würde die Anode schmelzen.',
    fw: 'Die elektrische Leistung einer Röhre ist das Produkt aus Spannung und Strom, P = U·I. Elektronen können ihre Energie in der Anode auf verschiedene Weise abgeben. Die Grenzwellenlänge der Bremsstrahlung ist λ_min = h·c/(e·U).',
  }),
  ms({
    key: 'spektrum-ms-ionisation',
    q: 'Um ein Wassermolekül durch Absorption genau eines Photons zu ionisieren, ist mindestens die Energie 12,6 eV nötig. Welche Strahlungen können Wasser auf diese Weise ionisieren?',
    right: [
      'Röntgenstrahlung mit Photonen von 12,4 keV',
      'Extremes Ultraviolett mit Photonen von 25 eV',
      'Gammastrahlung mit Photonen von 1,2 MeV',
    ],
    wrong: [
      'UV-C-Strahlung mit Photonen von 4,9 eV, auch bei sehr hoher Leistung',
      'Blaues Licht mit Photonen von 2,8 eV, auch bei sehr hoher Intensität',
      'Mikrowellen mit Photonen von 10 µeV, auch bei sehr hoher Leistung',
    ],
    why: 'Für die Ein-Photonen-Ionisation muss die Energie eines einzelnen Photons die Ionisierungsenergie von 12,6 eV erreichen. Das erfüllen 12,4 keV, 25 eV und 1,2 MeV. Photonen von 4,9 eV, 2,8 eV und 10 µeV liegen darunter; mehr Leistung bedeutet nur mehr Photonen pro Sekunde, nicht mehr Energie je Photon. Die Schwelle entspricht einer Wellenlänge von rund 98 nm.',
    fw: 'Ionisieren heißt, ein Elektron aus einem Atom oder Molekül zu lösen. Dazu ist mindestens die Ionisierungsenergie nötig. Die Leistung eines Lichtbündels ist das Produkt aus der Zahl der Photonen pro Sekunde und der Energie je Photon.',
  }),
  srt({
    key: 'spektrum-sort-led-farben',
    q: 'Fünf Leuchtdioden senden Licht der angegebenen Farbe bzw. Wellenlänge aus. Ordne sie nach der Spannung, die mindestens nötig ist, damit ein Elektron die Energie eines Photons dieses Lichts abgeben kann, beginnend mit der kleinsten.',
    inOrder: [
      'Infrarot-LED, 940 nm',
      'rote LED, 650 nm',
      'gelbe LED, 590 nm',
      'grüne LED, 525 nm',
      'blaue LED, 450 nm',
    ],
    why: 'Die nötige Spannung ist U = h·c/(e·λ) = 1241,6 V·nm / λ und damit umgekehrt proportional zur Wellenlänge: 1,32 V (940 nm), 1,91 V (650 nm), 2,10 V (590 nm), 2,36 V (525 nm) und 2,76 V (450 nm). Je kurzwelliger das Licht, desto größer die benötigte Spannung.',
    fw: 'Ein Elektron, das die Spannung U durchläuft, kann höchstens die Energie e·U abgeben. Die Energie eines Photons ist E = h·c/λ.',
  }),
  mc({
    key: 'spektrum-mc-kristallbeugung',
    q: 'Röntgenstrahlung wird zur Untersuchung von Kristallstrukturen benutzt, indem man ihre Beugung an einem Kristall beobachtet. Mit sichtbarem Licht gelingt das nicht. Welche Begründung trifft zu?',
    right: 'Nur Röntgenwellenlängen haben die Größenordnung der Atomabstände; sichtbares Licht hat rund 1000-mal größere.',
    wrong: [
      'Sichtbares Licht hat zu wenig Intensität, um an so vielen Atomen gestreut zu werden und ein Muster zu bilden.',
      'Röntgenphotonen tragen mehr Impuls als sichtbares Licht und schieben die Atome dadurch in ein regelmäßiges Gitter.',
      'Sichtbares Licht wird von jedem Kristall vollständig reflektiert, nur Röntgenstrahlung dringt in ihn ein.',
    ],
    why: 'Ein Kristall wirkt als Beugungsgitter, wenn die Wellenlänge nicht sehr viel größer ist als der Abstand der Netzebenen von etwa 0,1 bis 0,3 nm. Röntgenwellenlängen liegen bei rund 0,01 bis 1 nm, sichtbares Licht bei 400 bis 750 nm, also mehr als tausendmal darüber. Bei so großer Wellenlänge sieht das Licht den Kristall als geschlossene Materie, nicht als Gitter.',
    fw: 'Die Atome in einem Kristall sind in regelmäßigen Abständen von etwa 0,1 bis 0,3 nm angeordnet. Beugungsmaxima eines Gitters treten bei d·sin φ = k·λ auf. Die Energie eines Photons ist E = h·c/λ.',
  }),
)

// ─── ph-j12lk-lb4-debroglie: Materiewellen und Doppelspalt ────────────────────

const debroglie: Topic['generate'] = mixedVariants(
  val({
    key: 'dbr-lambda-5kv',
    q: 'In einem Rasterelektronenmikroskop werden Elektronen aus der Ruhe mit der Spannung 5,0 kV beschleunigt. Welche de-Broglie-Wellenlänge haben sie? Rechne nichtrelativistisch und gib das Ergebnis in pm an (h = 6,63·10⁻³⁴ J·s, m_e = 9,11·10⁻³¹ kg, e = 1,602·10⁻¹⁹ C).',
    value: 17.4,
    unit: 'pm',
    eps: 0.3,
    why: 'Aus e·U = p²/(2·m_e) folgt p = √(2·m_e·e·U) = √(2 · 9,11·10⁻³¹ kg · 1,602·10⁻¹⁹ C · 5,0·10³ V) = 3,82·10⁻²³ kg·m/s. Damit λ = h/p = 6,63·10⁻³⁴ J·s / 3,82·10⁻²³ kg·m/s = 1,74·10⁻¹¹ m = 17,4 pm. Bei 5 kV liegt die relativistische Korrektur bei etwa 0,5 %, die Rechnung genügt.',
    fw: 'Die de-Broglie-Wellenlänge eines Teilchens mit dem Impuls p ist λ = h/p. Wird ein Teilchen der Ladung e aus der Ruhe durch die Spannung U beschleunigt, gilt nichtrelativistisch e·U = p²/(2·m) und damit p = √(2·m·e·U). Je höher die Spannung, desto kleiner die Wellenlänge.',
  }),
  val({
    key: 'dbr-davisson-germer-winkel',
    q: 'Elektronen werden mit der Spannung 54 V beschleunigt und treffen senkrecht auf die Oberfläche eines Nickelkristalls, in der die Atomreihen den Abstand d = 0,215 nm haben. Für Maxima der gestreuten Elektronen gilt wie beim Reflexionsgitter d·sin φ = k·λ (φ: Winkel zwischen einfallendem und gestreutem Strahl). Unter welchem Winkel φ liegt das Maximum erster Ordnung? Gib den Winkel in Grad an (h = 6,63·10⁻³⁴ J·s, m_e = 9,11·10⁻³¹ kg, e = 1,602·10⁻¹⁹ C).',
    value: 51,
    unit: '°',
    eps: 0.8,
    why: 'Die Wellenlänge der Elektronen ist λ = h/√(2·m_e·e·U) = 6,63·10⁻³⁴ J·s / √(2 · 9,11·10⁻³¹ kg · 1,602·10⁻¹⁹ C · 54 V) = 1,67·10⁻¹⁰ m = 167 pm. Für k = 1 folgt sin φ = λ/d = 0,167 nm / 0,215 nm = 0,777, also φ ≈ 51°. Ein solches Maximum bei etwa dieser Spannung und diesem Winkel beobachteten Davisson und Germer 1927 an Nickel; es war ein direkter Beleg für Elektronenwellen.',
    fw: 'Ein Gitter mit dem Abstand d erzeugt Maxima der Ordnung k, wenn d·sin φ = k·λ gilt. Für Elektronen ist die Wellenlänge λ = h/p; der Impuls folgt aus der Beschleunigungsspannung über p = √(2·m_e·e·U). Dass Elektronen an Kristallen Maxima bilden, zeigt ihren Wellencharakter.',
  }),
  val({
    key: 'dbr-phthalocyanin-doppelspalt',
    q: 'Moleküle der Masse 514 u (u = 1,661·10⁻²⁷ kg) fliegen mit 300 m/s auf ein Beugungsgitter mit der Gitterkonstante 100 nm; der Schirm steht 1,0 m dahinter. Wie groß ist der Abstand benachbarter Maxima auf dem Schirm? Nutze für kleine Winkel Δx = λ·L/d und gib das Ergebnis in µm an (h = 6,63·10⁻³⁴ J·s).',
    value: 25.9,
    unit: 'µm',
    eps: 0.4,
    why: 'Die Masse ist m = 514 · 1,661·10⁻²⁷ kg = 8,54·10⁻²⁵ kg. Der Impuls beträgt p = m·v = 8,54·10⁻²⁵ kg · 300 m/s = 2,56·10⁻²² kg·m/s, die Wellenlänge λ = h/p = 6,63·10⁻³⁴ J·s / 2,56·10⁻²² kg·m/s = 2,59·10⁻¹² m = 2,59 pm. Damit Δx = λ·L/d = 2,59·10⁻¹² m · 1,0 m / 1,0·10⁻⁷ m = 2,59·10⁻⁵ m = 25,9 µm. Die Wellenlänge ist weit kleiner als die Molekülgröße, das Muster dennoch messbar.',
    fw: 'Auch Moleküle besitzen Materiewellen mit λ = h/(m·v). Hinter einem Gitter der Gitterkonstante d entstehen Maxima im Winkelabstand λ/d. Bei kleinen Winkeln und dem Schirmabstand L ist der Abstand benachbarter Maxima auf dem Schirm Δx = λ·L/d.',
  }),
  val({
    key: 'dbr-jonsson-doppelspalt',
    q: 'Elektronen mit der Beschleunigungsspannung 40 kV treffen auf einen Doppelspalt mit dem Mittenabstand 2,0 µm. Der Schirm steht 0,35 m dahinter. Wie groß ist der Abstand benachbarter Maxima? Rechne nichtrelativistisch mit Δx = λ·L/d und gib das Ergebnis in µm an (h = 6,63·10⁻³⁴ J·s, m_e = 9,11·10⁻³¹ kg, e = 1,602·10⁻¹⁹ C).',
    value: 1.07,
    unit: 'µm',
    eps: 0.03,
    why: 'Die Wellenlänge ist λ = h/√(2·m_e·e·U) = 6,63·10⁻³⁴ J·s / √(2 · 9,11·10⁻³¹ kg · 1,602·10⁻¹⁹ C · 4,0·10⁴ V) = 6,14·10⁻¹² m. Dann ist Δx = λ·L/d = 6,14·10⁻¹² m · 0,35 m / 2,0·10⁻⁶ m = 1,07·10⁻⁶ m ≈ 1,07 µm. Der Abstand ist so klein, dass man das Muster erst mit einer Vergrößerung sehen kann. Die relativistische Korrektur beträgt bei 40 kV etwa 4 %.',
    fw: 'Am Doppelspalt mit dem Mittenabstand d liegen die Maxima für kleine Winkel im Abstand Δx = λ·L/d auf einem Schirm im Abstand L. Die Wellenlänge der Elektronen folgt aus λ = h/p mit p = √(2·m_e·e·U).',
  }),
  val({
    key: 'dbr-helium-thermisch',
    q: 'Heliumatome (Masse 6,65·10⁻²⁷ kg) in einem Gas bei 300 K bewegen sich mit der mittleren (quadratisch gemittelten) Geschwindigkeit v = √(3·k_B·T/m). Welche de-Broglie-Wellenlänge gehört dazu? Gib das Ergebnis in pm an (h = 6,63·10⁻³⁴ J·s, k_B = 1,381·10⁻²³ J/K).',
    value: 72.9,
    unit: 'pm',
    eps: 1.1,
    why: 'Mit v = √(3 · 1,381·10⁻²³ J/K · 300 K / 6,65·10⁻²⁷ kg) = √(1,87·10⁶ m²/s²) ≈ 1,37·10³ m/s folgt der Impuls p = m·v = 6,65·10⁻²⁷ kg · 1,37·10³ m/s = 9,09·10⁻²⁴ kg·m/s und λ = h/p = 6,63·10⁻³⁴ J·s / 9,09·10⁻²⁴ kg·m/s ≈ 7,3·10⁻¹¹ m = 72,9 pm. Das ist von der Größenordnung des Atomabstands in Festkörpern; Heliumatome lassen sich an Kristalloberflächen beugen.',
    fw: 'Die mittlere Geschwindigkeit der Teilchen eines Gases wächst mit der Temperatur, v = √(3·k_B·T/m). Zu jeder Geschwindigkeit gehört der Impuls p = m·v und damit die Wellenlänge λ = h/p. Leichte Teilchen bei tiefer Temperatur haben besonders große Wellenlängen.',
  }),
  val({
    key: 'dbr-energieverhaeltnis',
    q: 'Ein Photon und ein Elektron haben dieselbe Wellenlänge 0,050 nm. Wie groß ist das Verhältnis der Photonenenergie zur kinetischen Energie des Elektrons (nichtrelativistisch gerechnet)? Gib das Verhältnis als Zahl an (h = 6,63·10⁻³⁴ J·s, c = 3,00·10⁸ m/s, m_e = 9,11·10⁻³¹ kg).',
    value: 41.2,
    unit: '',
    eps: 0.7,
    why: 'Beide haben den Impuls p = h/λ = 1,326·10⁻²³ kg·m/s. Die Photonenenergie ist E_ph = p·c = 3,98·10⁻¹⁵ J = 24,8 keV, die Elektronenenergie E_e = p²/(2·m_e) = 9,65·10⁻¹⁷ J = 602 eV. Das Verhältnis ist 24,8 keV / 0,602 keV ≈ 41,2, allgemein 2·m_e·c/p.',
    fw: 'Aus der Wellenlänge folgt jeweils der Impuls p = h/λ. Für ein Photon ist die Energie E = p·c, für ein langsames Teilchen mit Masse E_kin = p²/(2·m). Das Verhältnis beider Energien bei gleichem Impuls hängt von p, m und c ab.',
  }),
  bar({
    key: 'dbr-bar-spannung-streifen',
    q: 'In einem Elektronen-Doppelspaltversuch beträgt der Abstand benachbarter Maxima bei der Beschleunigungsspannung 100 V genau 8 µm; Spaltabstand und Schirmabstand bleiben gleich. Baue das Säulendiagramm der Maximaabstände bei 100 V, 400 V und 1600 V (nichtrelativistisch).',
    categories: ['100 V', '400 V', '1600 V'],
    data: [8, 4, 2],
    yMax: 10,
    step: 1,
    yLabel: 'Abstand in µm',
    solution: '100 V: 8 µm; 400 V: 4 µm; 1600 V: 2 µm',
    why: 'Der Abstand der Maxima ist proportional zur Wellenlänge, und diese ist λ = h/√(2·m_e·e·U) ∝ 1/√U. Vierfache Spannung halbiert λ und damit den Abstand: 400 V gibt 4 µm, 1600 V (16fach) ein Viertel, also 2 µm.',
    fw: 'Der Abstand benachbarter Maxima am Doppelspalt ist proportional zur Wellenlänge, Δx = λ·L/d. Für Elektronen hängt die Wellenlänge über λ = h/√(2·m_e·e·U) von der Beschleunigungsspannung ab.',
  }),
  mc({
    key: 'dbr-mc-gleiche-wellenlaenge',
    q: 'Ein Photon und ein Elektron besitzen dieselbe Wellenlänge. Was gilt dann für ihren Impuls und ihre Energie?',
    right: 'Beide haben denselben Impuls, das Photon besitzt aber eine viel größere Energie.',
    wrong: [
      'Beide haben dieselbe Energie, aber das Elektron hat den größeren Impuls.',
      'Das Photon hat den größeren Impuls, weil es sich mit Lichtgeschwindigkeit bewegt.',
      'Beide stimmen in Impuls und Energie überein, weil nur die Wellenlänge zählt.',
    ],
    why: 'Sowohl für Photonen als auch für Teilchen mit Masse gilt p = h/λ: Gleiche Wellenlänge bedeutet gleichen Impuls. Die Energie hängt dagegen vom Zusammenhang zwischen E und p ab: Beim Photon ist E = p·c, beim langsamen Elektron E = p²/(2·m_e). Weil c viel größer ist als die Elektronengeschwindigkeit, ist die Photonenenergie viel größer.',
    fw: 'Zu jedem Quantenobjekt mit dem Impuls p gehört die Wellenlänge λ = h/p. Für den Zusammenhang zwischen Energie und Impuls gelten bei Photonen und bei Teilchen mit Masse unterschiedliche Beziehungen.',
  }),
  mc({
    key: 'dbr-mc-relativistisch',
    q: 'Bei der Berechnung der Wellenlänge von Elektronen, die mit 100 V beschleunigt wurden, genügt die nichtrelativistische Rechnung. Bei Elektronen mit 500 kV tut sie das nicht mehr. Warum?',
    right: 'Bei 100 eV ist die Energie winzig gegen die Ruheenergie 511 keV, bei 500 keV ist sie vergleichbar.',
    wrong: [
      'Bei hohen Spannungen verschwindet die Ruhemasse der Elektronen, dann gilt λ = h/p nicht mehr.',
      'Relativistische Korrekturen betreffen nur Photonen; Teilchen mit Ruhemasse folgen stets der klassischen Mechanik.',
      'Die Formel λ = h/p gilt nur bei kleinen Spannungen, darüber entsteht keine Materiewelle mehr.',
    ],
    why: 'Ruheenergie des Elektrons: m_e·c² = 511 keV. Bei 100 V ist die Geschwindigkeit etwa 5,9·10⁶ m/s, rund 2 % von c; die Korrektur liegt bei etwa 0,01 %. Bei 500 kV ist die kinetische Energie ungefähr so groß wie die Ruheenergie, die nichtrelativistische Formel ergäbe einen deutlich falschen Impuls. Die Beziehung λ = h/p bleibt dabei gültig, nur p muss relativistisch berechnet werden.',
    fw: 'Die Ruheenergie eines Teilchens ist m·c²; für Elektronen beträgt sie 511 keV. Die nichtrelativistische Beziehung E_kin = p²/(2·m) ist eine Näherung für kleine Geschwindigkeiten. Die de-Broglie-Beziehung λ = h/p verknüpft Wellenlänge und Impuls.',
  }),
  mc({
    key: 'dbr-mc-energie-verdoppelt',
    q: 'Die kinetische Energie eines Teilchens wird verdoppelt (nichtrelativistisch, gleiche Masse). Wie ändert sich seine de-Broglie-Wellenlänge?',
    right: 'Sie nimmt um den Faktor √2 ab und sinkt damit auf etwa 71 %.',
    wrong: [
      'Sie halbiert sich, weil sie umgekehrt proportional zur Energie ist.',
      'Sie nimmt um den Faktor √2 zu, weil mehr Energie größere Wellen bedeutet.',
      'Sie bleibt gleich, weil die Wellenlänge nicht von der Energie abhängt.',
    ],
    why: 'Aus E_kin = p²/(2·m) folgt p = √(2·m·E_kin), also p ∝ √E_kin. Doppelte Energie vergrößert den Impuls um √2. Wegen λ = h/p wird die Wellenlänge um den Faktor √2 kleiner: λ_neu = λ/√2 ≈ 0,71·λ.',
    fw: 'Die de-Broglie-Wellenlänge ist umgekehrt proportional zum Impuls, λ = h/p. Der Impuls hängt bei kleinen Geschwindigkeiten über p = √(2·m·E_kin) mit der kinetischen Energie zusammen. Zwischen Energie und Wellenlänge besteht daher keine einfache Proportionalität.',
  }),
  mc({
    key: 'dbr-mc-vakuum-molekuele',
    q: 'Interferenzversuche mit Molekülen werden in einer stark evakuierten Apparatur durchgeführt. Warum?',
    right: 'Stöße mit Gasteilchen würden die Moleküle ablenken, das Interferenzmuster würde verwischen.',
    wrong: [
      'In Luft verschwindet die de-Broglie-Wellenlänge der Moleküle, weil Luft die Materiewelle absorbiert.',
      'Gasteilchen beschleunigen die Moleküle, sodass sich ihre Masse und damit die Wellenlänge ändert.',
      'Materiewellen von Molekülen breiten sich grundsätzlich nur im Vakuum aus, in Materie nie.',
    ],
    why: 'Für ein Interferenzmuster müssen die Moleküle ihre Bahn bis zum Schirm kohärent durchlaufen. Jeder Stoß mit einem Restgasteilchen verändert Impuls und Weg unkontrolliert und zerstört die Interferenzfähigkeit. Deshalb ist ein gutes Vakuum nötig; die Wellenlänge selbst bleibt dabei unverändert.',
    fw: 'Moleküle sind im Vergleich zu Elektronen groß und schwer. Luft besteht aus Molekülen, die sich mit Geschwindigkeiten von einigen hundert Metern pro Sekunde bewegen und bei Normaldruck schon nach etwa 0,1 µm mit anderen zusammenstoßen.',
  }),
  ms({
    key: 'dbr-ms-aussagen',
    q: 'Welche Aussagen zu Materiewellen sind richtig?',
    right: [
      'Bei gleicher kinetischer Energie hat das leichtere Teilchen die größere Wellenlänge.',
      'Die Wellenlänge von Elektronen lässt sich über die Beschleunigungsspannung einstellen.',
      'Beugungsmuster entstehen auch, wenn die Teilchen einzeln nacheinander das Hindernis passieren.',
    ],
    wrong: [
      'Die Wellenlänge ist umso größer, je größer der Impuls des Teilchens ist.',
      'Das Interferenzmuster entsteht durch gegenseitiges Abstoßen der Elektronen.',
      'Materiewellen sind elektromagnetische Wellen, die das Teilchen aussendet.',
    ],
    why: 'Wegen λ = h/p wächst λ mit abnehmendem Impuls; bei gleicher Energie hat das leichtere Teilchen den kleineren Impuls. Die Spannung legt p und damit λ fest. Das Muster entsteht auch bei einzelnen Teilchen; es kommt nicht durch Wechselwirkung der Teilchen zustande. Materiewellen sind keine elektromagnetischen Wellen, sondern beschreiben die Wahrscheinlichkeit, ein Teilchen anzutreffen.',
    fw: 'Jedem Teilchen mit dem Impuls p ist die Wellenlänge λ = h/p zugeordnet. Bei fester Energie hängt p von der Masse ab: p = √(2·m·E_kin).',
  }),
  ce({
    key: 'dbr-ce-doppelspalt-aenderung',
    q: 'Bei einem Elektronen-Doppelspaltversuch wird jeweils eine Größe geändert. Ordne jeder Änderung die Folge für das Interferenzmuster zu.',
    pairs: [
      ['Die Beschleunigungsspannung wird vervierfacht.', 'Der Abstand benachbarter Maxima halbiert sich.'],
      ['Der Spaltabstand wird halbiert.', 'Die Maxima rücken auf das Doppelte auseinander.'],
      ['Elektronen werden durch Protonen gleicher kinetischer Energie ersetzt.', 'Der Maximaabstand wird etwa 43-mal kleiner.'],
      ['Die Zahl der Elektronen pro Sekunde wird verzehnfacht.', 'Das Muster ist früher erkennbar, die Lage der Maxima bleibt.'],
    ],
    why: 'Der Abstand der Maxima ist Δx = λ·L/d. Vierfache Spannung halbiert λ (λ ∝ 1/√U), halber Spaltabstand verdoppelt Δx. Protonen sind etwa 1836-mal schwerer; bei gleicher Energie ist ihr Impuls √1836 ≈ 43-mal größer, die Wellenlänge entsprechend kleiner. Die Elektronenrate bestimmt nur, wie schnell sich das Muster aufbaut, nicht seine Geometrie.',
    fw: 'Für Maxima am Doppelspalt gilt bei kleinen Winkeln Δx = λ·L/d mit der Wellenlänge λ = h/p. Bei gleicher kinetischer Energie ist der Impuls √(2·m·E_kin) und wächst mit der Wurzel aus der Masse. Die Teilchenrate beeinflusst nicht die Lage der Maxima, nur die Zeit bis zur Sichtbarkeit.',
    leftTitle: 'Änderung',
    rightTitle: 'Folge',
  }),
  srt({
    key: 'dbr-sort-wellenlaengen',
    q: 'Fünf Teilchen sind mit ihrer kinetischen Energie angegeben. Ordne sie nach ihrer de-Broglie-Wellenlänge, beginnend mit der kleinsten (nichtrelativistisch; Massen: Elektron 9,11·10⁻³¹ kg, Proton 1,673·10⁻²⁷ kg, α-Teilchen 6,64·10⁻²⁷ kg).',
    inOrder: [
      'α-Teilchen, 100 eV',
      'Proton, 100 eV',
      'Elektron, 400 eV',
      'Elektron, 100 eV',
      'Elektron, 25 eV',
    ],
    why: 'Für Teilchen mit Masse gilt λ = h/√(2·m·E): α-Teilchen 1,4 pm, Proton 2,9 pm, Elektron mit 400 eV 61 pm, Elektron mit 100 eV 123 pm, Elektron mit 25 eV 245 pm. Bei gleicher Energie hat das schwerere Teilchen den größeren Impuls und die kleinere Wellenlänge; beim selben Teilchen halbiert vierfache Energie die Wellenlänge.',
    fw: 'Für Teilchen mit Masse und kleiner Geschwindigkeit ist λ = h/√(2·m·E_kin). Die Massen der Teilchen stehen in der Aufgabe.',
  }),
  pm({
    key: 'dbr-pm-beziehungen',
    q: 'Ordne jeder Fragestellung die passende Beziehung zu.',
    pairs: [
      ['Wellenlänge aus der Beschleunigungsspannung U', 'λ = h/√(2·m·e·U)'],
      ['Wellenlänge aus der Geschwindigkeit v', 'λ = h/(m·v)'],
      ['Abstand benachbarter Maxima am Doppelspalt (kleine Winkel)', 'Δx = λ·L/d'],
      ['Maxima am Reflexionsgitter bei senkrechtem Einfall', 'd·sin φ = k·λ'],
    ],
    why: 'Aus e·U = p²/(2·m) und λ = h/p folgt die Spannungsformel. Mit p = m·v erhält man die zweite Beziehung. Am Doppelspalt liegen die Maxima für kleine Winkel im Abstand λ·L/d, am Gitter erfüllen die Maxima der Ordnung k die Bedingung d·sin φ = k·λ.',
    fw: 'Die de-Broglie-Wellenlänge λ = h/p verbindet den Impuls eines Teilchens mit der Wellenlänge seiner Materiewelle. Gitter und Spalte beugen diese Wellen wie Licht; für die Lage der Maxima gelten dieselben geometrischen Beziehungen wie in der Wellenoptik. Ob man p aus v oder aus der Spannung bestimmt, hängt von den gegebenen Größen ab.',
  }),
)

// ─── ph-j12lk-lb4-dualismus: Wellen-Teilchen-Dualismus (Schulkonsens) ─────────

const dualismus: Topic['generate'] = mixedVariants(
  mc({
    key: 'dual-mc-arm-blockiert',
    q: 'In einem Mach-Zehnder-Interferometer sind die beiden Arme gleich lang; dann gelangen alle einzeln gesendeten Photonen zum Detektor A, Detektor B spricht nie an. Nun wird einer der beiden Arme durch einen undurchsichtigen Schirm blockiert. Was beobachtet man?',
    right: 'Detektor B spricht jetzt an, obwohl er mit zwei offenen Armen nie ein Photon registriert hat.',
    wrong: [
      'Detektor B bleibt weiter dunkel, nur die Gesamtzahl der Photonen an Detektor A sinkt.',
      'Nur Detektor A spricht an, und zwar mit unverändert gleich vielen Photonen wie zuvor.',
      'Beide Detektoren registrieren jetzt im Mittel je die Hälfte aller gesendeten Photonen.',
    ],
    why: 'Mit zwei offenen Armen löschen sich die Beiträge beider Wege am Ort von B aus. Wird ein Weg blockiert, gibt es nichts mehr, womit der andere Weg interferieren könnte. Ein Photon, das den offenen Arm nimmt, trifft am zweiten Strahlteiler auf zwei gleichwahrscheinliche Ausgänge: A und B. Zusätzliche Wegmöglichkeit kann also die Nachweiswahrscheinlichkeit an einem Ort senken.',
    fw: 'Beim Mach-Zehnder-Interferometer teilt ein Strahlteiler die Möglichkeiten für den Weg eines Photons auf, ein zweiter führt sie wieder zusammen. Ob ein Detektor anspricht, hängt von der Überlagerung der Amplituden aller möglichen Wege ab.',
  }),
  val({
    key: 'dual-val-arm-blockiert-zahl',
    q: 'Im Mach-Zehnder-Interferometer wird einer der beiden Arme blockiert; Photonen, die in diesen Arm laufen, werden absorbiert. Der erste Strahlteiler ist 50 : 50, der zweite ebenfalls. Es werden 1000 Photonen einzeln gesendet. Wie viele davon registriert Detektor A im Mittel, der bei zwei offenen Armen alle Photonen erhält?',
    value: 250,
    unit: 'Photonen',
    eps: 5,
    why: 'Am ersten Strahlteiler geht ein Photon mit der Wahrscheinlichkeit 1/2 in den blockierten Arm und wird absorbiert, mit 1/2 in den offenen Arm. Dort teilt der zweite Strahlteiler wieder 1/2 zu 1/2 auf A und B. Auf A entfallen also 1000 · 1/2 · 1/2 = 250 Photonen, ebenso viele auf B; 500 Photonen gehen verloren.',
    fw: 'Ein 50:50-Strahlteiler lässt ein einzelnes Photon mit gleicher Wahrscheinlichkeit in den einen oder anderen Ausgang. Werden Wege durch Absorber blockiert, erlischt die Interferenz an dieser Stelle, und die Wahrscheinlichkeiten ergeben sich als Produkte der Einzelwahrscheinlichkeiten. Für große Zahlen entsprechen die Häufigkeiten den Wahrscheinlichkeiten.',
  }),
  bar({
    key: 'dual-bar-weg-zaehler',
    q: 'Im Mach-Zehnder-Interferometer wird die Wegdifferenz Δs der beiden Arme geändert. Die Wahrscheinlichkeit, dass ein Photon Detektor A erreicht, ist P_A = cos²(π·Δs/λ). Es werden jeweils 1000 Photonen einzeln gesendet. Baue das Säulendiagramm der erwarteten Zahl der Photonen bei Detektor A für Δs = 0, λ/4, λ/2 und 3λ/4.',
    categories: ['0', 'λ/4', 'λ/2', '3λ/4'],
    data: [1000, 500, 0, 500],
    yMax: 1000,
    step: 100,
    yLabel: 'Photonen bei A',
    solution: 'Δs = 0: 1000; λ/4: 500; λ/2: 0; 3λ/4: 500',
    why: 'Für Δs = 0 ist cos²(0) = 1, also gehen alle 1000 Photonen zu A. Für Δs = λ/4 ist cos²(π/4) = 1/2 und somit 500. Bei λ/2 ist cos²(π/2) = 0: kein Photon erreicht A, alle gehen zu B. Bei 3λ/4 ist cos²(3π/4) = 1/2 wieder 500. Die Zahlen sind Erwartungswerte; im Einzelfall schwanken sie.',
    fw: 'Die Wahrscheinlichkeit, ein Photon an einem Ausgang nachzuweisen, ist das Betragsquadrat der Summe der Amplituden beider Wege. Sie hängt vom Verhältnis von Wegdifferenz und Wellenlänge ab und ist periodisch in Δs. Die erwartete Zahl der Photonen ist das Produkt aus Gesamtzahl und Wahrscheinlichkeit.',
  }),
  val({
    key: 'dual-val-nachweiswahrscheinlichkeit',
    q: 'Im Mach-Zehnder-Interferometer mit der Wellenlänge 0,50 µm ist die Wegdifferenz der beiden Arme 0,10 µm. Für Detektor A gilt P_A = cos²(π·Δs/λ). Wie groß ist die Wahrscheinlichkeit, dass ein einzelnes Photon bei A nachgewiesen wird? Gib das Ergebnis in Prozent an.',
    value: 65.5,
    unit: '%',
    eps: 1,
    why: 'Es ist Δs/λ = 0,10 µm / 0,50 µm = 0,20. Das Argument des Kosinus ist π · 0,20 = 0,628 rad = 36°. Dann ist cos 36° = 0,809 und cos²(36°) = 0,655. Ein einzelnes Photon erreicht A also mit etwa 65,5 % Wahrscheinlichkeit, B mit 34,5 %.',
    fw: 'Die Nachweiswahrscheinlichkeit am Ausgang A eines Mach-Zehnder-Interferometers wird durch P_A = cos²(π·Δs/λ) beschrieben. Das Argument des Kosinus ist die halbe Phasendifferenz der beiden Wege. Die Wahrscheinlichkeit am anderen Ausgang ist P_B = 1 − P_A.',
  }),
  val({
    key: 'dual-val-amplituden-faktor',
    q: 'Am Doppelspalt liefert jeder Spalt allein am Ort des zentralen Hauptmaximums die Amplitude a. Bei zwei geöffneten Spalten sind beide Teilamplituden dort gleichphasig. Um welchen Faktor ist die Wahrscheinlichkeitsdichte im Hauptmaximum bei zwei Spalten größer als bei nur einem Spalt? Gib den Faktor als Zahl an.',
    value: 4,
    unit: '',
    eps: 0.06,
    why: 'Die Amplituden addieren sich zu 2a. Die Wahrscheinlichkeitsdichte ist das Betragsquadrat: (2a)² = 4a², bei einem Spalt nur a². Der Faktor ist 4, nicht 2. Im Gesamtbild verteilt sich dieselbe Zahl von Elektronen so um, dass die Maxima höher sind als die Summe der Einzelwerte, die Minima dafür null.',
    fw: 'Die Wahrscheinlichkeitsdichte für den Nachweis eines Quantenobjekts ist dem Betragsquadrat der Gesamtamplitude proportional. Amplituden mehrerer Wege werden addiert, nicht die Wahrscheinlichkeiten.',
  }),
  mc({
    key: 'dual-mc-amplituden-addieren',
    q: 'Warum darf man beim Doppelspaltversuch mit einzelnen Elektronen die Nachweiswahrscheinlichkeiten der beiden Wege nicht einfach addieren?',
    right: 'Die Amplituden beider Wege addieren sich; das Betragsquadrat der Summe ergibt die Wahrscheinlichkeit.',
    wrong: [
      'Die Wahrscheinlichkeiten sind addierbar, nur stoßen sich die Elektronen untereinander gegenseitig ab.',
      'Man darf sie addieren; die Minima entstehen durch Absorption der Elektronen im Material der Blende.',
      'Das Elektron teilt sich in zwei Teile, die sich bei der Addition gegenseitig Energie entziehen.',
    ],
    why: 'Würde man nur Wahrscheinlichkeiten addieren, ergäbe sich nie ein Interferenzmuster mit Minima, in denen kein Elektron ankommt. Das Muster zeigt, dass beide Wege zur Amplitude beitragen und sich auslöschen oder verstärken können. Erst das Betragsquadrat der Summe liefert die Wahrscheinlichkeit.',
    fw: 'Bei klassischen Zufallsexperimenten addiert man Wahrscheinlichkeiten unabhängiger Möglichkeiten. Die Quantenphysik beschreibt Quantenobjekte mit Amplituden, aus denen sich Wahrscheinlichkeiten berechnen lassen. Interferenzmuster mit Minima ohne jeden Treffer sind im Wahrscheinlichkeitsbild zu erklären.',
  }),
  ce({
    key: 'dual-ce-mz-aenderung',
    q: 'Im Mach-Zehnder-Interferometer gelangen bei gleich langen Armen alle einzeln gesendeten Photonen zum Detektor A. Ordne jeder Änderung die Beobachtung zu.',
    pairs: [
      ['Zueinander senkrechte Polarisationsfilter in den beiden Armen', 'Die Zählraten hängen nicht mehr von der Wegdifferenz ab, die Interferenz fehlt.'],
      ['Wegdifferenz auf λ/2 eingestellt', 'Alle Photonen gehen zu Detektor B, A bleibt still.'],
      ['Photonenrate auf ein Photon pro Minute gesenkt', 'Die Häufigkeiten bei A und B bleiben unverändert.'],
      ['Zweiten Strahlteiler entfernt, Detektoren direkt in den Armen', 'Jeder Detektor zählt genau die Hälfte der Photonen.'],
    ],
    why: 'Zueinander senkrecht polarisierte Wege sind unterscheidbar, deshalb gibt es keine Interferenz: Beide Ausgänge sprechen mit gleicher Häufigkeit an. Eine Wegdifferenz λ/2 vertauscht konstruktive und destruktive Interferenz. Die Photonenrate ändert nur, wie lange die Messung dauert, nicht das Ergebnis. Ohne zweiten Strahlteiler gibt es nichts, was die Wege überlagert; jedes Photon wird in einem Arm nachgewiesen.',
    fw: 'Interferenz tritt auf, wenn die möglichen Wege eines Quantenobjekts prinzipiell nicht unterscheidbar sind. Im Mach-Zehnder-Interferometer legt die Wegdifferenz die Nachweiswahrscheinlichkeiten an den Ausgängen fest. Pro Photon werden die Wahrscheinlichkeiten durch die Anordnung bestimmt.',
    leftTitle: 'Änderung',
    rightTitle: 'Beobachtung',
  }),
  srt({
    key: 'dual-sort-chronologie',
    q: 'Die Entwicklung der Quantenphysik zeigt sich an Experimenten. Ordne sie nach dem Zeitpunkt ihrer Durchführung bzw. Deutung, beginnend mit dem frühesten.',
    inOrder: [
      'Hallwachs: Entladung einer Metallplatte durch UV-Licht',
      'Einstein: Deutung des Photoeffekts mit Lichtquanten',
      'Davisson und Germer: Elektronenbeugung an einem Nickelkristall',
      'Jönsson: Elektronen-Doppelspaltversuch',
      'Tonomura: Interferenzmuster aus einzelnen Elektronen',
      'Carnal und Mlynek: Doppelspaltinterferenz mit Heliumatomen',
    ],
    why: 'Hallwachs beobachtete den Effekt 1888, Einstein deutete ihn 1905. Davisson und Germer wiesen 1927 die Wellennatur von Elektronen nach, Jönsson führte 1961 den Doppelspaltversuch mit Elektronen aus. Tonomura baute 1989 das Muster aus einzelnen Elektronen auf, und 1991 gelang Carnal und Mlynek die Doppelspaltinterferenz mit neutralen Heliumatomen.',
    fw: 'Die Quantenphysik entwickelte sich über Experimente, die klassische Vorstellungen nacheinander in Frage stellten. Zuerst standen Wirkungen des Lichts auf Materie im Mittelpunkt, später Beugung und Interferenz von Materie selbst. Mit besserer Technik gelangen Versuche mit immer schwächeren Quellen und immer größeren Objekten.',
  }),
  ms({
    key: 'dual-ms-wahrscheinlichkeitsdeutung',
    q: 'Welche Aussagen zur Wahrscheinlichkeitsdeutung beim Doppelspaltversuch sind richtig?',
    right: [
      'Die Auftreffpunkte vieler gleich präparierter Elektronen liefern die Wahrscheinlichkeitsverteilung.',
      'Die Nachweiswahrscheinlichkeit an einem Ort ist dem Betragsquadrat der Gesamtamplitude proportional.',
      'Jedes Elektron wird bei der Registrierung als Ganzes an einem Ort nachgewiesen.',
    ],
    wrong: [
      'Jedes Elektron teilt sich am Doppelspalt und trifft mit halber Ladung an zwei Orten auf.',
      'Der Auftreffort eines einzelnen Elektrons lässt sich bei Kenntnis aller Anfangsbedingungen genau vorhersagen.',
      'Die Interferenz entsteht nur, wenn mindestens zwei Elektronen gleichzeitig im Aufbau sind.',
    ],
    why: 'Ein einzelnes Elektron erscheint immer als punktförmiger Treffer mit voller Ladung, der Ort ist im Einzelfall nicht vorhersagbar. Aus vielen Treffern baut sich die Verteilung auf, die dem Betragsquadrat der Amplitude entspricht. Die Interferenz tritt auch auf, wenn die Elektronen einzeln nacheinander durch die Apparatur laufen.',
    fw: 'Beim Doppelspaltversuch mit einzelnen Elektronen registriert ein Schirm punktförmige Treffer. Die Wahrscheinlichkeit für einen Nachweis an einem Ort wird mit einer Amplitude berechnet.',
  }),
  mc({
    key: 'dual-mc-strahlteiler-energie',
    q: 'Ein einzelnes Photon der Energie h·f trifft auf einen 50:50-Strahlteiler, hinter jedem Ausgang steht ein Detektor. Was wird registriert?',
    right: 'Genau ein Detektor spricht an und registriert dabei die ganze Energie h·f.',
    wrong: [
      'Beide Detektoren sprechen an und registrieren jeweils die halbe Energie h·f/2.',
      'Der Strahlteiler halbiert die Frequenz; ein Detektor registriert ein Photon mit h·f/2.',
      'Beide Detektoren sprechen mit jeweils 50 % Wahrscheinlichkeit gleichzeitig an.',
    ],
    why: 'Photonen sind nicht teilbar: Die Energie wird immer als ganze Portion h·f nachgewiesen. Der Strahlteiler legt nur die Wahrscheinlichkeiten fest, mit denen das Photon in den einen oder anderen Ausgang gelangt (je 50 %). Gleichzeitiges Ansprechen beider Detektoren tritt bei Einzelphotonen nicht auf.',
    fw: 'Ein Strahlteiler ist ein halbdurchlässiger Spiegel mit zwei Ausgängen. Die Energie eines Photons der Frequenz f ist E = h·f. Hinter jedem Ausgang steht ein empfindlicher Detektor.',
  }),
  pm({
    key: 'dual-pm-begriffe',
    q: 'Ordne jedem Begriff der Quantenphysik seine Bedeutung zu.',
    pairs: [
      ['Wahrscheinlichkeitsamplitude', 'Größe, deren Betragsquadrat die Nachweiswahrscheinlichkeit ergibt'],
      ['Superposition', 'Überlagerung der Amplituden aller möglichen Wege'],
      ['Komplementarität', 'Wellen- und Teilchenaspekt zeigen sich nie im selben Versuch zugleich'],
      ['Kohärenz', 'feste Phasenbeziehung der Teilwellen, nötig für ein stabiles Muster'],
    ],
    why: 'Die Amplitude ist die zentrale Größe: Ihr Betragsquadrat liefert die Wahrscheinlichkeit. Die Superposition addiert die Amplituden der Wege. Komplementarität bedeutet, dass der Versuchsaufbau festlegt, welcher Aspekt sich zeigt. Kohärenz ist die Voraussetzung dafür, dass das Muster nicht verschmiert.',
    fw: 'Zur Beschreibung von Quantenobjekten dienen Amplituden, deren Überlagerung die Wahrscheinlichkeiten für Messergebnisse bestimmt. Interferenz setzt feste Phasenbeziehungen voraus.',
  }),
  mc({
    key: 'dual-mc-kohaerenz',
    q: 'Ein Mach-Zehnder-Interferometer wird mit Licht einer Leuchtdiode betrieben, deren Wellenzüge nur einige Mikrometer lang sind. Ein Arm wird um 2 mm verlängert. Was beobachtet man?',
    right: 'Es gibt keine Interferenz mehr, weil der Wegunterschied viel größer ist als die Länge der Wellenzüge.',
    wrong: [
      'Das Muster bleibt bestehen, nur vertauschen sich Maxima und Minima, weil die Wegdifferenz zugenommen hat.',
      'Alle Photonen gehen jetzt zu Detektor B, weil die Wegdifferenz größer als λ/2 geworden ist.',
      'Die Photonen werden im längeren Arm vom Strahlteiler absorbiert, deshalb fehlt das Interferenzmuster.',
    ],
    why: 'Photonen aus einer LED bilden kurze Wellenzüge. Ist der Wegunterschied größer als die Länge dieser Wellenzüge, treffen die beiden Teilwellen am zweiten Strahlteiler nicht zusammen. Es kann keine Interferenz entstehen; beide Detektoren sprechen etwa gleich oft an. Die Kohärenzlänge begrenzt den nutzbaren Wegunterschied.',
    fw: 'Interferenz zweier Teilbündel ist nur möglich, wenn die Phasenbeziehung der Wellenzüge über den Wegunterschied hinweg erhalten bleibt. Die Länge der kohärenten Wellenzüge heißt Kohärenzlänge und hängt von der Lichtquelle ab.',
  }),
  val({
    key: 'dual-val-kontrast',
    q: 'Bei einem Elektroneninterferenz-Versuch werden im Hauptmaximum 900 Treffer und im benachbarten Minimum 100 Treffer gezählt. Der Kontrast (die Sichtbarkeit) ist V = (N_max − N_min)/(N_max + N_min). Wie groß ist V? Gib den Wert als Dezimalzahl zwischen 0 und 1 an.',
    value: 0.8,
    unit: '',
    eps: 0.01,
    why: 'V = (900 − 100)/(900 + 100) = 800/1000 = 0,8. Ein Kontrast von 1 würde bedeuten, dass im Minimum kein Elektron ankommt (vollständige Interferenz); ein Kontrast von 0 hieße, dass keine Streifen erkennbar sind. Unterscheidbarkeit der Wege oder Störungen verringern V.',
    fw: 'Der Kontrast V misst, wie deutlich ein Interferenzmuster ausgeprägt ist. Er liegt zwischen 0 (kein Muster) und 1 (ideale Minima ohne Treffer). Er sinkt, wenn die Wege unterscheidbar werden oder die Quelle nicht kohärent ist.',
  }),
  mc({
    key: 'dual-mc-wellenfunktion',
    q: 'Was beschreibt die Wellenfunktion eines Elektrons im Schulkonsens der Quantenphysik?',
    right: 'Eine mathematische Beschreibung, aus der sich die Wahrscheinlichkeiten für Messergebnisse berechnen lassen.',
    wrong: [
      'Eine Materiewelle aus Ladung, die sich wie eine Wasserwelle im Raum ausbreitet und dabei verbreitert.',
      'Die Bahn, auf der sich das Elektron tatsächlich bewegt und die nur ungenau gemessen werden kann.',
      'Die Energie des Elektrons als Funktion der Zeit, die sich während der Messung ändert.',
    ],
    why: 'Die Wellenfunktion ist keine Welle aus Materie oder Ladung und keine Bahn. Sie beschreibt den Zustand eines Quantenobjekts so, dass man aus ihrem Betragsquadrat die Wahrscheinlichkeitsdichte für den Nachweis an einem Ort erhält. Beim Nachweis wird das Elektron als Ganzes registriert.',
    fw: 'In der Quantenphysik wird dem Zustand eines Quantenobjekts eine Wellenfunktion zugeordnet. Wasserwellen und Bahnen sind Begriffe der klassischen Physik, die sich nur bedingt auf Quantenobjekte übertragen lassen.',
  }),
  val({
    key: 'dual-val-elektronenabstand',
    q: 'In einem Elektronen-Interferenzversuch haben die Elektronen die Geschwindigkeit 1,2·10⁸ m/s, und im Mittel verlassen 1000 Elektronen pro Sekunde die Quelle. Wie groß ist der mittlere Abstand zweier aufeinanderfolgender Elektronen entlang der Flugbahn? Gib das Ergebnis in km an.',
    value: 120,
    unit: 'km',
    eps: 2,
    why: 'Zwischen zwei Elektronen vergeht im Mittel 1/1000 s = 1,0 ms. In dieser Zeit legt ein Elektron 1,2·10⁸ m/s · 1,0·10⁻³ s = 1,2·10⁵ m = 120 km zurück. Die Apparatur ist nur wenige Meter lang: Es befindet sich fast immer höchstens ein Elektron darin. Das Interferenzmuster entsteht also aus Einzelereignissen und nicht durch gegenseitige Beeinflussung der Elektronen.',
    fw: 'Der mittlere zeitliche Abstand zweier Teilchen ist der Kehrwert der Rate. Der räumliche Abstand ergibt sich aus der Geschwindigkeit mal dem zeitlichen Abstand.',
  }),
  pm({
    key: 'dual-pm-versuch-aspekt',
    q: 'Ordne jedem Versuch den Aspekt zu, der sich in ihm besonders deutlich zeigt.',
    pairs: [
      ['Photoeffekt mit Licht niedriger Intensität', 'Teilchenaspekt des Lichts: Energie wird in Portionen h·f übertragen'],
      ['Beugung von Elektronen an einem Nickelkristall', 'Wellenaspekt der Elektronen: Maxima nach d·sin φ = k·λ'],
      ['Einzelphoton am Strahlteiler mit zwei Detektoren', 'Teilchenaspekt des Lichts: Nachweis stets als Ganzes an einem Ort'],
      ['Mach-Zehnder-Interferometer bei gleich langen Armen', 'Wellenaspekt des Lichts: Überlagerung der Amplituden beider Wege'],
    ],
    why: 'Beim Photoeffekt und beim Nachweis am Strahlteiler zeigt sich der Teilchenaspekt: Energie wird portionsweise übertragen bzw. ein Photon wird stets nur an einem Ort registriert. Bei der Elektronenbeugung und im Mach-Zehnder-Interferometer zeigt sich der Wellenaspekt, weil sich Amplituden überlagern und Maxima und Minima entstehen. Welcher Aspekt sich zeigt, bestimmt der Versuchsaufbau.',
    fw: 'Quantenobjekte wie Photonen und Elektronen zeigen je nach Versuch Eigenschaften, die man klassisch Teilchen oder Wellen zuschreibt. Energie und Impuls eines Photons sind E = h·f und p = h/λ; einem Teilchen mit Impuls p ist die Wellenlänge λ = h/p zugeordnet.',
  }),
)

// ─── ph-j12lk-lb4-unschaerfe: Unschärferelation, Einblick (qualitativ, keine Rechnung) ─────

const unschaerfe: Topic['generate'] = mixedVariants(
  mc({
    key: 'unsch-mc-mikroskop-wellenlaenge',
    q: 'Beim Gedankenexperiment „Heisenberg-Mikroskop“ soll der Ort eines Elektrons mit Licht bestimmt werden, das am Elektron gestreut wird. Das Licht wird auf eine kürzere Wellenlänge umgestellt. Welche Folge ergibt sich?',
    right: 'Der Ort lässt sich genauer bestimmen, aber der Impuls des Elektrons wird beim Stoß stärker verändert.',
    wrong: [
      'Ort und Impuls lassen sich beide genauer bestimmen, weil das kurzwellige Licht schärfer abbildet.',
      'Der Ort wird ungenauer bestimmt, der Impuls des Elektrons bleibt dabei völlig unverändert.',
      'Weder Ort noch Impuls ändern sich, nur die Helligkeit des Bildes hängt von der Wellenlänge ab.',
    ],
    why: 'Kurzwelliges Licht löst feinere Strukturen auf, der Ort ist genauer festgelegt. Seine Photonen tragen aber größeren Impuls (p = h/λ) und übertragen beim Stoß einen größeren, nicht genau bekannten Impuls auf das Elektron. Das Gedankenexperiment zeigt anschaulich, dass sich keine Wellenlänge finden lässt, bei der Ort und Impuls beide scharf bleiben.',
    fw: 'Ein Mikroskop kann Objekte nur auflösen, die nicht viel kleiner als die verwendete Wellenlänge sind. Licht besteht aus Photonen mit dem Impuls p = h/λ. Die Unschärferelation Δx·Δp ≥ h/(4π) beschreibt das Zusammenspiel von Orts- und Impulsunschärfe.',
  }),
  ce({
    key: 'unsch-ce-mikroskop',
    q: 'Im Gedankenexperiment „Heisenberg-Mikroskop“ wird ein Elektron mit Licht beobachtet. Ordne jeder Änderung die Folge zu.',
    pairs: [
      ['Das Objektiv wird durch eines mit größerer Öffnung ersetzt.', 'Der Ort wird genauer bestimmbar; die Richtung des Rückstoßes wird unsicherer, sein Betrag ändert sich nicht.'],
      ['Die Wellenlänge des Lichts wird verdoppelt.', 'Die Ortsauflösung wird schlechter, der mögliche Rückstoß kleiner.'],
      ['Die Lichtintensität wird gesenkt, die Wellenlänge bleibt gleich.', 'Die Ortsauflösung bleibt gleich, es streuen nur weniger Photonen pro Sekunde.'],
      ['Statt Licht werden Röntgenphotonen verwendet.', 'Der Ort wird noch genauer erkannt; der Rückstoß hat im Mittel einen viel größeren Betrag.'],
    ],
    why: 'Die Ortsauflösung hängt von der Wellenlänge und der Öffnung des Objektivs ab: kurze Wellen und große Öffnung bedeuten genauen Ort. Die Photonen übertragen aber Impuls h/λ, und eine große Öffnung lässt viele mögliche Streurichtungen zu, die Richtung des Rückstoßes bleibt unbestimmt. Die Intensität ändert nur die Zahl der Photonen, nicht ihre Wellenlänge und damit nicht die Auflösung.',
    fw: 'Die Auflösung eines Mikroskops wird durch die Wellenlänge und die Öffnung des Objektivs begrenzt. Photonen tragen den Impuls h/λ. Beim Stoß mit einem Elektron geht davon ein Teil auf das Elektron über.',
    leftTitle: 'Änderung',
    rightTitle: 'Folge',
  }),
  srt({
    key: 'unsch-sort-spaltbreite',
    q: 'Elektronen gleicher Geschwindigkeit laufen nacheinander durch Spalte verschiedener Breite. Ordne die Spaltbreiten nach der Breite des zentralen Beugungsmaximums auf dem Schirm, beginnend mit dem breitesten Maximum.',
    inOrder: ['Spalt 5 µm', 'Spalt 10 µm', 'Spalt 20 µm', 'Spalt 50 µm'],
    why: 'Je enger der Spalt, desto genauer ist der Ort der Elektronen quer zur Flugrichtung festgelegt und desto größer wird die Unschärfe des Querimpulses. Die Elektronen werden stärker abgelenkt, das Maximum wird breiter. Das breiteste Maximum gehört zum engsten Spalt (5 µm), das schmalste zum breitesten Spalt (50 µm).',
    fw: 'Ein Spalt begrenzt den Ort der Quantenobjekte quer zur Flugrichtung. Die Unschärferelation Δx·Δp ≥ h/(4π) verknüpft diese Ortsunschärfe mit der Unschärfe des Querimpulses. Die Verteilung der Querimpulse zeigt sich in der Breite des Beugungsbildes.',
  }),
  mc({
    key: 'unsch-mc-streuung-der-serien',
    q: 'Tausend gleichartig präparierte Elektronen werden einzeln am Ort gemessen, weitere tausend gleichartig präparierte einzeln am Impuls. Was bedeuten Δx und Δp in der Unschärferelation?',
    right: 'Δx und Δp sind die Streuungen der beiden Messreihen; ihr Produkt unterschreitet einen Grenzwert nie.',
    wrong: [
      'Δx und Δp sind die Ungenauigkeiten der Messgeräte, die man mit besseren Geräten beliebig verkleinern könnte.',
      'Δx und Δp sind Fehler, die nur entstehen, wenn Ort und Impuls am selben Elektron gleichzeitig gemessen werden.',
      'Δx und Δp sind Störungen, die jede Messung dem Elektron zufügt, und die sich durch Vorsicht vermeiden ließen.',
    ],
    why: 'In der Quantenphysik beschreibt Δx die Breite der Ortsverteilung und Δp die Breite der Impulsverteilung gleich präparierter Quantenobjekte. Die beiden Breiten stammen aus getrennten Messreihen; sie sind Eigenschaften des Zustands und nicht eines Geräts. Selbst mit idealen Geräten bleibt ihr Produkt oberhalb von h/(4π).',
    fw: 'Die Unschärferelation lautet Δx·Δp ≥ h/(4π) mit der Naturkonstante h. Die Breite einer Verteilung von Messwerten wird durch die Standardabweichung beschrieben. Messgeräte haben außerdem eine eigene, technisch bedingte Genauigkeit.',
  }),
  ms({
    key: 'unsch-ms-wellenpaket-ton',
    q: 'Ein Lautsprecher gibt einen sehr kurzen Knall und zum Vergleich einen langen, reinen Sinuston ab. Welche Aussagen über die Analogie zur Unschärferelation sind richtig?',
    right: [
      'Ein sehr kurzer Knall enthält ein breites Gemisch von Frequenzen.',
      'Ein reiner Sinuston mit scharfer Frequenz müsste beliebig lange andauern.',
      'Bei Quantenobjekten entspricht der kurzen Dauer die enge Ortsbegrenzung und der breiten Frequenzmischung die große Impulsunschärfe.',
    ],
    wrong: [
      'Ein kurzer Knall hat eine besonders scharf bestimmte Frequenz.',
      'Die Frequenzbreite eines kurzen Knalls entsteht nur durch unzureichende Mikrofone.',
      'Bei Quantenobjekten gilt die Analogie nicht, weil man dort keine Wellen beschreibt.',
    ],
    why: 'Jede zeitlich oder räumlich begrenzte Welle besteht aus einem Gemisch verschiedener Frequenzen bzw. Wellenlängen. Je kürzer der Wellenzug, desto breiter das Gemisch. Bei Quantenobjekten gehört zu jedem Impuls eine Wellenlänge, und ein auf einen kleinen Bereich begrenzter Wellenzug enthält viele Wellenlängen, also eine große Impulsunschärfe.',
    fw: 'Ein begrenzter Wellenzug lässt sich als Überlagerung von Sinuswellen verschiedener Frequenz darstellen. Das gilt für alle Wellen, auch für Schall. Bei Materiewellen gehört die Wellenlänge über λ = h/p zum Impuls.',
  }),
  pm({
    key: 'unsch-pm-analogie',
    q: 'Ordne jedem Bild aus der Wellenlehre das entsprechende Bild der Quantenphysik zu.',
    pairs: [
      ['Sehr kurzer Wellenzug (kurzer Knall)', 'Quantenobjekt auf kleinem Raumbereich: breite Impulsverteilung'],
      ['Reiner Sinuston, zeitlich unbegrenzt', 'Ebene Materiewelle: scharfer Impuls, Ort unbestimmt'],
      ['Mikrofon registriert Frequenzgemisch', 'Messreihe zeigt Streuung der Impulse'],
      ['Wellenzug mittlerer Länge', 'Ort und Impuls beide mäßig genau festgelegt'],
    ],
    why: 'Je kürzer der Wellenzug, desto breiter das Frequenzgemisch; das entspricht einer engen Ortsbegrenzung mit breiter Impulsverteilung. Eine ebene Welle hat eine einzige Wellenlänge, also einen scharfen Impuls, ist aber über den ganzen Raum ausgedehnt. Dazwischen liegen alle Zustände, bei denen beide Größen nur mäßig scharf sind.',
    fw: 'In der Wellenlehre sind Dauer eines Wellenzugs und Breite seines Frequenzspektrums miteinander verbunden. Bei Materiewellen entsprechen Aufenthaltsbereich und Impulsverteilung diesen Größen.',
  }),
  bar({
    key: 'unsch-bar-spaltbreite-breite',
    q: 'Die Breite des zentralen Beugungsmaximums von Elektronen ist umgekehrt proportional zur Spaltbreite. Bei der Spaltbreite 40 µm beträgt sie 1 Einheit. Baue das Säulendiagramm der Breite des zentralen Maximums für die Spaltbreiten 40 µm, 20 µm und 10 µm.',
    categories: ['40 µm', '20 µm', '10 µm'],
    data: [1, 2, 4],
    yMax: 4,
    step: 1,
    yLabel: 'Breite in Einheiten',
    solution: '40 µm: 1; 20 µm: 2; 10 µm: 4 Einheiten',
    why: 'Wird der Spalt halbiert, verdoppelt sich die Unschärfe des Querimpulses, und das Beugungsbild wird doppelt so breit. Aus der Breite 1 bei 40 µm folgen 2 bei 20 µm und 4 bei 10 µm.',
    fw: 'Ein Spalt begrenzt den Ort der Quantenobjekte quer zur Flugrichtung. Das Produkt der Unschärfen von Ort und Impuls bleibt mindestens so groß wie h/(4π). Die Breite des Beugungsbildes hängt von der Verteilung der Querimpulse ab.',
  }),
  click({
    key: 'unsch-click-minimalzustand',
    q: 'Die Markierungen zeigen drei Zustände mit der kleinstmöglichen Unschärfe, bei denen das Produkt Δx·Δp den Grenzwert genau erreicht. Waagerechte Achse x: Ortsunschärfe Δx in willkürlichen Einheiten, senkrechte Achse y: Impulsunschärfe Δp in willkürlichen Einheiten. Markiere den Zustand kleinstmöglicher Unschärfe mit Δx = 3.',
    x: 3,
    y: 2,
    xMax: 8,
    yMax: 8,
    markers: [
      { x: 1, y: 6, label: 'Grenzfall' },
      { x: 2, y: 3, label: 'Grenzfall' },
      { x: 6, y: 1, label: 'Grenzfall' },
    ],
    solution: '(3 | 2)',
    why: 'Bei den gegebenen Zuständen ist das Produkt von Δx und Δp jeweils 6: 1·6, 2·3 und 6·1. Zustände minimaler Unschärfe haben stets denselben Produktwert. Für Δx = 3 ergibt sich Δp = 2. Zustände unterhalb dieser Kurve (Produkt kleiner als der Grenzwert) sind nicht möglich.',
    fw: 'Die Unschärferelation gibt eine untere Grenze für das Produkt von Orts- und Impulsunschärfe an. Im Δx-Δp-Diagramm bilden die Zustände mit dem kleinstmöglichen Produkt eine Kurve; alle möglichen Zustände liegen auf oder oberhalb dieser Kurve. Eine kleinere Ortsunschärfe gehört zu einer größeren Impulsunschärfe.',
    instruction: 'Tippe auf den gesuchten Punkt im Diagramm:',
  }),
  mc({
    key: 'unsch-mc-helium-nullpunkt',
    q: 'Flüssiges Helium wird bei Normaldruck selbst am absoluten Nullpunkt nicht fest. Welche Überlegung zur Unschärferelation passt dazu?',
    right: 'Eng auf Gitterplätze gesperrte Atome hätten eine so große Impulsunschärfe, dass kein stabiles Gitter entsteht.',
    wrong: [
      'Am Nullpunkt stehen alle Atome still; das Helium bleibt flüssig, weil es dann keine Wärme mehr abgibt.',
      'Die Unschärferelation verbietet es Heliumatomen, einander näher zu kommen als ihre eigene Größe.',
      'Helium ist ein Edelgas und bildet deshalb unter keinen Bedingungen Bindungen oder einen Festkörper.',
    ],
    why: 'Helium-Atome sind leicht und binden nur sehr schwach. Wären sie auf Gitterplätze eingeschränkt, hätte jedes eine große Impulsunschärfe und damit eine Bewegungsenergie, die vergleichbar mit der Bindungsenergie ist. Die Atome behalten diese Nullpunktsbewegung auch bei T → 0 und bleiben bei Normaldruck flüssig; erst bei hohem Druck wird Helium fest.',
    fw: 'Wird ein Quantenobjekt auf einen kleinen Bereich beschränkt, gilt für seine Unschärfen Δx·Δp ≥ h/(4π). Die Bindung zwischen zwei Heliumatomen ist sehr schwach, weil Edelgasatome nur durch geringe Van-der-Waals-Kräfte aneinander haften.',
  }),
  mc({
    key: 'unsch-mc-keine-bahn',
    q: 'Ein Schüler sagt: „Unschärfe heißt, dass das Elektron im Atom unvorhersehbar auf einer Bahn um den Kern zittert.“ Was ist dazu richtig?',
    right: 'Das Bild ist ungeeignet: Dem Elektron im Atom lässt sich keine Bahn mit scharfem Ort und Impuls zuordnen.',
    wrong: [
      'Das stimmt: Das Elektron hat eine Bahn, nur schwanken Ort und Impuls zufällig um sie herum.',
      'Das stimmt teilweise: Die Bahn existiert, wir können sie wegen des Zitterns nur nicht genau messen.',
      'Das ist falsch: Das Elektron hat im Atom einen genau ruhenden Aufenthaltsort neben dem Kern.',
    ],
    why: 'Eine Bahn setzt voraus, dass Ort und Impuls zu jedem Zeitpunkt gleichzeitig scharf bestimmt sind. Die Unschärferelation zeigt, dass dieser Begriff für Quantenobjekte nicht anwendbar ist. Das Elektron im Atom wird durch eine Aufenthaltswahrscheinlichkeit beschrieben, nicht durch eine zitternde Bahn.',
    fw: 'Eine Bahn im Sinne der klassischen Mechanik beschreibt, wo ein Körper zu jedem Zeitpunkt ist und welchen Impuls er dort hat. Für Quantenobjekte gilt die Unschärferelation Δx·Δp ≥ h/(4π).',
  }),
  ms({
    key: 'unsch-ms-groessenpaare',
    q: 'Welche Paare von Größen eines Quantenobjekts können nicht gleichzeitig beliebig scharf festgelegt werden?',
    right: [
      'Ort x und Impuls p_x in derselben Richtung',
      'Ort z und Impuls p_z in derselben Richtung',
    ],
    wrong: [
      'Ort x und Impuls p_y senkrecht dazu',
      'Ort x und Ort y in zwei verschiedenen Richtungen',
      'Impulskomponenten p_x und p_y senkrecht zueinander',
    ],
    why: 'Die Unschärferelation verknüpft Ort und Impuls in derselben Raumrichtung. Der Ort in x-Richtung und der Impuls in y-Richtung (oder zwei verschiedene Ortskoordinaten, oder zwei Impulskomponenten) lassen sich dagegen gleichzeitig beliebig scharf festlegen.',
    fw: 'Die Unschärferelation Δx·Δp ≥ h/(4π) verknüpft Ort und Impuls eines Quantenobjekts. Im Raum gibt es drei Richtungen, in denen jeweils Ortskoordinate und Impulskomponente definiert sind.',
  }),
  pm({
    key: 'unsch-pm-aufbau-groesse',
    q: 'Bei einem Elektronenstrahl-Versuch wird jeweils ein Teil des Aufbaus verändert. Ordne jedem Aufbau zu, welche Größe damit festgelegt wird.',
    pairs: [
      ['Enge Blende (Spalt) vor dem Strahl', 'Ort quer zur Flugrichtung wird begrenzt'],
      ['Zwei weit voneinander entfernte, enge Blenden', 'Flugrichtung und Querimpuls werden genauer festgelegt'],
      ['Beschleunigungsspannung', 'Betrag des Impulses in Flugrichtung wird festgelegt'],
      ['Schirm weit hinter dem Spalt', 'Verteilung der Querimpulse wird sichtbar'],
    ],
    why: 'Eine Blende legt den Ort fest, in dem Elektronen sie passieren dürfen. Zwei Blenden in großem Abstand lassen nur Richtungen nahe der Achse zu und begrenzen damit den Querimpuls. Die Spannung bestimmt den Impulsbetrag. Auf einem entfernten Schirm werden die verschiedenen Ablenkwinkel, also Querimpulse, sichtbar.',
    fw: 'Mit Blenden lassen sich Ort und Flugrichtung eines Strahls einschränken. Die Unschärferelation zeigt, dass eine strenge Begrenzung eines Bereichs die andere Größe aufweitet. Die Querimpulse spiegeln sich im Beugungsbild hinter der Blende wider.',
  }),
  draw({
    key: 'unsch-draw-grenzgerade',
    q: 'Zur Vereinfachung gelte als Grenze der Unschärferelation Δx·Δp = 10⁻³⁴ J·s (der genaue Wert h/(4π) ≈ 5,3·10⁻³⁵ J·s liegt in derselben Größenordnung). Trage die Ortsunschärfe als Δx = 10⁻ᵃ m auf der waagerechten Achse ein (x = a) und die Impulsunschärfe als Δp = 10⁻ᵇ kg·m/s auf der senkrechten Achse (y = b). Zeichne die Gerade aller Zustände kleinstmöglicher Unschärfe.',
    scene: {
      xRange: [8, 16],
      yRange: [18, 26],
      cellSize: 28,
      snap: 'integer',
      objects: [{ id: 'sol-1', kind: 'line', x1: 10, y1: 24, x2: 14, y2: 20 }],
    },
    tools: ['select', 'line', 'delete'],
    tol: 0.1,
    solution: 'Gerade mit y = 34 − x, z. B. durch (10 | 24) und (14 | 20)',
    why: 'Aus Δx·Δp = 10⁻³⁴ folgt 10⁻ᵃ · 10⁻ᵇ = 10⁻³⁴, also a + b = 34 und damit y = 34 − x. In dieser Darstellung wird die Hyperbel Δx·Δp = const zu einer fallenden Geraden mit der Steigung −1. Erlaubt sind Zustände mit Δx·Δp ≥ 10⁻³⁴, das heißt a + b ≤ 34: Sie liegen auf oder unterhalb der Geraden (kleinere Exponenten bedeuten größere Unschärfen), oberhalb der Geraden sind keine Zustände möglich.',
    fw: 'Das Produkt Δx·Δp ist als Funktion von Δx eine Hyperbel. Für Potenzen gilt 10⁻ᵃ · 10⁻ᵇ = 10⁻⁽ᵃ⁺ᵇ⁾. Die Grenze trennt die erlaubten von den nicht erlaubten Zuständen.',
    instruction: 'Wähle das Werkzeug „Gerade“ und setze zwei Punkte der Geraden:',
  }),
  srt({
    key: 'unsch-sort-masse-dv',
    q: 'Vier Objekte werden jeweils auf 1 nm genau lokalisiert. Ordne sie nach der mindestens nötigen Geschwindigkeitsunschärfe, beginnend mit der kleinsten.',
    inOrder: [
      'Wassertröpfchen, 10⁻¹⁵ kg',
      'Wassermolekül, 3·10⁻²⁶ kg',
      'Proton, 1,7·10⁻²⁷ kg',
      'Elektron, 9,1·10⁻³¹ kg',
    ],
    why: 'Bei gleicher Ortsunschärfe ist die Mindest-Impulsunschärfe für alle Objekte gleich, und die Geschwindigkeitsunschärfe ist Δv = Δp/m. Sie ist umso kleiner, je größer die Masse ist. Die Reihenfolge nach wachsender Geschwindigkeitsunschärfe entspricht deshalb der Reihenfolge nach abnehmender Masse.',
    fw: 'Die Unschärferelation Δx·Δp ≥ h/(4π) gibt eine Mindest-Impulsunschärfe an, die bei fester Ortsunschärfe nicht von der Masse abhängt. Für Geschwindigkeiten klein gegen die Lichtgeschwindigkeit ist die Impulsunschärfe Δp = m·Δv.',
  }),
  ms({
    key: 'unsch-ms-weginformation',
    q: 'Hinter einem Doppelspalt mit dem Spaltabstand d soll mit Licht der Wellenlänge λ erkannt werden, durch welchen Spalt ein Elektron geht (Gedankenexperiment nach Feynman). Welche Aussagen sind richtig?',
    right: [
      'Ist λ deutlich kleiner als d, lässt sich erkennen, welchen Spalt das Elektron passiert hat.',
      'Die dafür nötigen Photonen übertragen so viel Impuls, dass das Interferenzmuster verschmiert.',
      'Ist λ deutlich größer als d, bleibt das Muster erhalten, der Weg ist aber nicht erkennbar.',
    ],
    wrong: [
      'Mit kurzwelligem Licht lässt sich der Weg bestimmen, ohne dass das Muster darunter leidet.',
      'Langwelliges Licht stört das Muster am stärksten, weil seine Photonen den größten Impuls tragen.',
      'Die Weginformation entsteht erst, wenn ein Beobachter das Messergebnis zur Kenntnis nimmt.',
    ],
    why: 'Um zwei Spalte im Abstand d zu unterscheiden, muss die Wellenlänge etwa kleiner als d sein. Solche Photonen tragen den Impuls p = h/λ, der groß genug ist, um die Elektronen um mehr als den Querimpuls abzulenken, der Maxima von Minima trennt; das Muster verschwindet. Mit λ deutlich größer als d ist der Stoß schwach, aber das Licht kann die Spalte nicht auflösen, es gibt keine Weginformation, und das Muster bleibt. Ob jemand das Ergebnis liest, spielt keine Rolle: Entscheidend ist, ob die Weginformation im Prinzip entsteht.',
    fw: 'Ein Lichtbündel der Wellenlänge λ löst nur Strukturen auf, die nicht viel kleiner als λ sind. Photonen haben den Impuls p = h/λ und übertragen beim Stoß einen Teil davon auf das Elektron. Die Lage der Maxima am Doppelspalt hängt vom Querimpuls der Elektronen ab.',
  }),
  mc({
    key: 'unsch-mc-ort-dann-impuls',
    q: 'Ein Elektron wird mit sehr hoher Genauigkeit an einem Ort nachgewiesen, und unmittelbar danach wird sein Impuls in dieser Richtung gemessen. Die gleiche Präparation wird sehr oft wiederholt. Welche Aussage über die Impulswerte ist im Schulkonsens richtig?',
    right: 'Die Impulswerte streuen stark, weil ein enger Ortsbereich eine große Impulsunschärfe festlegt.',
    wrong: [
      'Alle Impulswerte stimmen überein; nur die erste Ortsmessung war ungenauer als gedacht.',
      'Der Impuls hatte vor der Ortsmessung einen scharfen Wert, der durch die Messung gestört wurde.',
      'Die Impulswerte streuen nur, weil das Impulsmessgerät dem Elektron einen zufälligen Stoß versetzt.',
    ],
    why: 'Das Ergebnis der Ortsmessung präpariert einen Zustand mit kleiner Ortsunschärfe Δx. Nach Δx·Δp ≥ h/(4π) hat ein solcher Zustand eine große Impulsunschärfe, und die Impulswerte streuen bei Wiederholungen entsprechend. Die Streuung gehört zum präparierten Zustand; sie ist weder ein Messfehler noch das Ergebnis einer nachträglichen Störung.',
    fw: 'Eine Ortsmessung legt fest, in welchem Bereich ein Elektron nachgewiesen wurde. Für die Unschärfen von Ort und Impuls gilt Δx·Δp ≥ h/(4π).',
  }),
)

// ─── ph-j12lk-lb4-heisenberg: Heisenbergsche Unschärferelation quantitativ ─────

const heisenberg: Topic['generate'] = mixedVariants(
  val({
    key: 'heis-nukleon-kern',
    q: 'Ein Proton (m = 1,673·10⁻²⁷ kg) ist in einem Atomkern auf den Bereich Δx = 2,0 fm eingeschränkt (1 fm = 10⁻¹⁵ m). Schätze seine mindestens nötige kinetische Energie ab: Bestimme Δp aus Δx·Δp = h/(4π) und rechne mit E ≈ (Δp)²/(2·m). Gib das Ergebnis in MeV an (h = 6,63·10⁻³⁴ J·s, e = 1,602·10⁻¹⁹ C).',
    value: 1.3,
    unit: 'MeV',
    eps: 0.03,
    why: 'Die Impulsunschärfe beträgt mindestens Δp = h/(4π·Δx) = 5,276·10⁻³⁵ J·s / 2,0·10⁻¹⁵ m = 2,64·10⁻²⁰ kg·m/s. Damit E ≈ (Δp)²/(2·m) = (2,64·10⁻²⁰ kg·m/s)² / (2 · 1,673·10⁻²⁷ kg) = 2,08·10⁻¹³ J = 1,30 MeV. Das entspricht der Größenordnung von Kernenergien und ist rund eine Million Mal größer als typische Atomenergien.',
    fw: 'Wird ein Teilchen auf den Bereich Δx beschränkt, ist seine Impulsunschärfe mindestens Δp = h/(4π·Δx). Als Abschätzung für die kinetische Energie dient E ≈ (Δp)²/(2·m), solange die Geschwindigkeit klein gegen c bleibt. Die Umrechnung in Elektronenvolt verwendet 1 eV = 1,602·10⁻¹⁹ J.',
  }),
  val({
    key: 'heis-elektron-im-kern',
    q: 'Ein Elektron soll in einem Atomkern vom Radius 5,0 fm eingeschlossen sein, also Δx = 5,0 fm. Bestimme Δp aus Δx·Δp = h/(4π). Für Impulse dieser Größe ist die Energie nicht mehr nichtrelativistisch zu berechnen, es gilt näherungsweise E ≈ Δp·c. Gib das Ergebnis in MeV an (h = 6,63·10⁻³⁴ J·s, c = 3,00·10⁸ m/s, e = 1,602·10⁻¹⁹ C).',
    value: 19.8,
    unit: 'MeV',
    eps: 0.3,
    why: 'Δp = h/(4π·Δx) = 5,276·10⁻³⁵ J·s / 5,0·10⁻¹⁵ m = 1,055·10⁻²⁰ kg·m/s. Die Energie ist E ≈ Δp·c = 1,055·10⁻²⁰ kg·m/s · 3,00·10⁸ m/s = 3,17·10⁻¹² J = 19,8 MeV. Zum Vergleich: Die Ruheenergie des Elektrons ist nur 0,511 MeV, und die Bindungsenergie pro Nukleon liegt bei etwa 8 MeV; ein Elektron mit rund 20 MeV würde dort nicht gebunden bleiben.',
    fw: 'Bei Impulsen, deren Energie die Ruheenergie m·c² weit übersteigt, ist ein Teilchen ultrarelativistisch und seine Energie wird durch E ≈ p·c angenähert. Die Mindest-Impulsunschärfe eines auf Δx eingeschränkten Teilchens ist Δp = h/(4π·Δx). Die Energie eines Teilchens in einem Bereich der Größe Δx wächst mit abnehmendem Δx.',
  }),
  val({
    key: 'heis-atomradius-extremwert',
    q: 'Ein Elektron im Wasserstoffatom wird mit Δx = r (Abstand vom Kern) und Δp = h/(4π·r) abgeschätzt. Seine Energie ist dann E(r) = (Δp)²/(2·m_e) − e²/(4π·ε₀·r). In den Einheiten nm und eV lautet das E(r) = 0,00953/r² − 1,44/r (r in nm, E in eV). Bei welchem Radius r₀ hat E(r) sein Minimum (Ableitung null)? Gib r₀ in pm an.',
    value: 13.2,
    unit: 'pm',
    eps: 0.3,
    why: 'Mit E(r) = a/r² − b/r, a = 0,00953 eV·nm², b = 1,44 eV·nm ist E′(r) = −2a/r³ + b/r². Aus E′(r₀) = 0 folgt r₀ = 2a/b = 0,01906 / 1,44 nm = 0,01323 nm = 13,2 pm. Der Mindestwert ist E(r₀) = −b²/(4a) ≈ −54 eV. Die Abschätzung ist grob (Δx = r, Δp = ħ/(2r)); sie liefert aber die richtige Größenordnung der Atomgröße und der Bindungsenergie.',
    fw: 'Bei kleinerem Abstand sinkt die potenzielle Energie des Elektrons, die Impulsunschärfe und damit seine kinetische Energie wächst jedoch an. Die Gesamtenergie hat bei einem bestimmten Radius ein Minimum, das man aus der Ableitung E′(r) = 0 bestimmt. Für eine Funktion a/r² − b/r gilt E′(r) = −2a/r³ + b/r².',
  }),
  mc({
    key: 'heis-mc-abschaetzung-wasserstoff',
    q: 'Die Abschätzung mit Δx = r und Δp = h/(4π·r) liefert für Wasserstoff den Minimalradius 13 pm und die Energie −54 eV; gemessen sind etwa 53 pm und −13,6 eV. Wie ist dieser Unterschied zu bewerten?',
    right: 'Größenordnung und Prinzip stimmen; Faktoren wie 4 sind wegen der Näherung Δx = r nicht aussagekräftig.',
    wrong: [
      'Die Unschärferelation ist damit widerlegt, weil die Abschätzung vom gemessenen Wert deutlich abweicht.',
      'Das Elektron hat tatsächlich −54 eV, der gemessene Wert von −13,6 eV stammt von ungenauen Geräten.',
      'Die Ungleichung liefert exakte Werte, eine Abweichung kann deshalb nur ein Rechenfehler sein.',
    ],
    why: 'Die Unschärferelation ist eine Ungleichung für Streubreiten; die Wahl Δx = r und Δp = ħ/(2r) ist nur eine grobe Modellannahme. Mit anderen vernünftigen Wahlen (zum Beispiel Δp = ħ/r) ergeben sich andere Faktoren. Wichtig ist die Aussage: Die Atomgröße und die Bindungsenergie werden durch das Wechselspiel von Anziehung und Unschärfe bestimmt, und die Größenordnung (0,1 nm, eV) stimmt.',
    fw: 'Eine Abschätzung mit Δx und Δp als Streubreiten liefert Größenordnungen, keine exakten Werte. Die Wahl der Zahlenfaktoren (ħ, ħ/2) hängt von der Modellannahme ab. Eine exakte Rechnung erfordert die vollständige Quantenmechanik.',
  }),
  val({
    key: 'heis-linienbreite-20ns',
    q: 'Ein angeregter Zustand eines Atoms hat die Lebensdauer 20 ns. Wie groß ist die Energiebreite des Zustands mindestens? Nutze die gegebene Beziehung ΔE·Δt ≥ h/(4π) mit Δt = 20 ns und gib ΔE in neV an (1 neV = 10⁻⁹ eV; h = 6,63·10⁻³⁴ J·s, e = 1,602·10⁻¹⁹ C).',
    value: 16.5,
    unit: 'neV',
    eps: 0.25,
    why: 'ΔE = h/(4π·Δt) = 5,276·10⁻³⁵ J·s / 2,0·10⁻⁸ s = 2,64·10⁻²⁷ J. Mit 1 eV = 1,602·10⁻¹⁹ J sind das 1,65·10⁻⁸ eV = 16,5 neV. Diese natürliche Linienbreite ist winzig gegenüber der Photonenenergie von etwa 2 eV, aber mit Lasern messbar.',
    fw: 'Ein Zustand mit der begrenzten Lebensdauer Δt hat keine scharf bestimmte Energie: Seine Energiebreite ist mindestens ΔE = h/(4π·Δt). Die Breite einer Spektrallinie ist daher umso größer, je kürzer die Lebensdauer des angeregten Zustands ist. Die Umrechnung zwischen Joule und Elektronenvolt verwendet 1 eV = 1,602·10⁻¹⁹ J.',
  }),
  bar({
    key: 'heis-bar-frequenzbreite-lebensdauer',
    q: 'Für angeregte Zustände mit der Lebensdauer τ ist die Linienbreite in Frequenz mindestens Δf = 1/(4π·τ). Baue das Säulendiagramm der Mindestbreite Δf in MHz für die Lebensdauern 10 ns, 20 ns, 40 ns und 80 ns (auf 1 MHz gerundet).',
    categories: ['10 ns', '20 ns', '40 ns', '80 ns'],
    data: [8, 4, 2, 1],
    yMax: 8,
    step: 1,
    yLabel: 'Δf in MHz',
    solution: '10 ns: 8 MHz; 20 ns: 4 MHz; 40 ns: 2 MHz; 80 ns: 1 MHz',
    why: 'Δf = 1/(4π·τ): Für τ = 10 ns ist Δf = 1/(4π · 10⁻⁸ s) = 7,96·10⁶ Hz ≈ 8 MHz. Verdoppelt man die Lebensdauer, halbiert sich die Breite: 3,98 MHz (≈ 4), 1,99 MHz (≈ 2) und 0,99 MHz (≈ 1).',
    fw: 'Aus ΔE·Δt ≥ h/(4π) und ΔE = h·Δf folgt Δf ≥ 1/(4π·Δt). Die Lebensdauer τ eines angeregten Zustands tritt hier als Δt auf.',
  }),
  val({
    key: 'heis-quantenpunkt',
    q: 'In einem Halbleiter-Quantenpunkt ist ein Elektron auf den Bereich Δx = 2,0 nm beschränkt. Schätze seine mindestens nötige kinetische Energie ab mit Δp = h/(4π·Δx) und E ≈ (Δp)²/(2·m_e). Gib das Ergebnis in meV an (h = 6,63·10⁻³⁴ J·s, m_e = 9,11·10⁻³¹ kg, e = 1,602·10⁻¹⁹ C).',
    value: 2.38,
    unit: 'meV',
    eps: 0.04,
    why: 'Δp = 5,276·10⁻³⁵ J·s / 2,0·10⁻⁹ m = 2,64·10⁻²⁶ kg·m/s. Dann E ≈ (2,64·10⁻²⁶ kg·m/s)² / (2 · 9,11·10⁻³¹ kg) = 3,82·10⁻²² J = 2,38 meV. Solche Abstände von Energieniveaus liegen im Bereich einiger meV und lassen sich über die Größe des Quantenpunkts einstellen.',
    fw: 'Je kleiner der Bereich, auf den ein Teilchen eingeschränkt ist, desto größer ist die Energie, die es mindestens besitzt. Das Verhalten E ∝ 1/Δx² erlaubt es, Niveauabstände in Nanostrukturen über die Größe zu steuern. Die Umrechnung zwischen Joule und Elektronenvolt verwendet 1 eV = 1,602·10⁻¹⁹ J.',
  }),
  val({
    key: 'heis-laserpuls-femtosekunde',
    q: 'Ein Laserpuls mit der Mittenwellenlänge 800 nm hat die Zeitunschärfe Δt = 10 fs (1 fs = 10⁻¹⁵ s; Streubreite der Pulsdauer). Aus ΔE·Δt ≥ h/(4π) mit ΔE = h·Δf folgt die Mindestbreite Δf = 1/(4π·Δt). Wie groß ist die zugehörige Wellenlängenbreite Δλ = λ²·Δf/c? Gib das Ergebnis in nm an (c = 3,00·10⁸ m/s).',
    value: 17,
    unit: 'nm',
    eps: 0.3,
    why: 'Δf = 1/(4π · 1,0·10⁻¹⁴ s) = 7,96·10¹² Hz. Damit ist Δλ = λ²·Δf/c = (8,0·10⁻⁷ m)² · 7,96·10¹² Hz / 3,00·10⁸ m/s = 1,70·10⁻⁸ m = 17 nm. Ein so kurzer Puls kann nicht monochromatisch sein: Er enthält zwangsläufig Wellenlängen aus einem Bereich von mindestens etwa 17 nm Streubreite. Gibt man dagegen Halbwertsbreiten an, fallen die Zahlen etwa fünfmal größer aus.',
    fw: 'Ein kurzer Puls der Dauer Δt enthält eine Mischung von Frequenzen mit der Breite Δf, die mindestens 1/(4π·Δt) beträgt. Der Zusammenhang zwischen einer kleinen Frequenzänderung und der Wellenlängenänderung folgt aus λ = c/f: Δλ = λ²·Δf/c. Je kürzer der Puls, desto breiter das Spektrum.',
  }),
  mc({
    key: 'heis-mc-linienbreite-ursache',
    q: 'Warum haben Spektrallinien von Atomen auch dann eine endliche Breite, wenn die Atome ruhen und einzeln beobachtet werden?',
    right: 'Angeregte Zustände leben nur endlich lange, daher ist ihre Energie nur bis auf ΔE ≥ h/(4π·Δt) bestimmt.',
    wrong: [
      'Die Spektrometer lösen Linien prinzipiell nicht schärfer auf, die Zustände der Atome haben scharfe Energien.',
      'Bei jedem Übergang gibt der Kern zusätzlich eine zufällige Energie ab, die die Frequenz verschmiert.',
      'Die Breite entsteht nur durch Stöße zwischen Atomen und verschwindet bei einzelnen Atomen.',
    ],
    why: 'Ein angeregter Zustand zerfällt nach einer mittleren Lebensdauer τ. Eine begrenzte Dauer bedeutet nach der Energie-Zeit-Beziehung eine Energiebreite von mindestens h/(4π·τ). Diese natürliche Linienbreite besteht auch bei einem einzelnen ruhenden Atom. Weitere Effekte (Doppler-Verbreiterung, Stöße) kommen hinzu und machen die Linie in der Praxis oft breiter.',
    fw: 'Die Energie-Zeit-Beziehung ΔE·Δt ≥ h/(4π) verknüpft die Energiebreite eines Zustands mit seiner Lebensdauer. Sie ist wie die Orts-Impuls-Relation ein Ausdruck der Wellennatur der Quantenobjekte. Lebensdauer und Linienbreite sind daher keine unabhängigen Größen.',
  }),
  mc({
    key: 'heis-mc-kasten-halbiert',
    q: 'Ein Teilchen ist in einem Bereich der Breite L eingesperrt. Seine Mindestenergie wird mit Δp = h/(4π·L) und E ≈ (Δp)²/(2·m) abgeschätzt. Die Breite wird halbiert. Wie ändert sich die Mindestenergie?',
    right: 'Sie wird viermal so groß, weil sie umgekehrt proportional zu L² ist.',
    wrong: [
      'Sie wird doppelt so groß, weil sie umgekehrt proportional zu L ist.',
      'Sie wird halbiert, da ein kleinerer Bereich weniger Energie verlangt.',
      'Sie bleibt unverändert, weil die Masse allein die Energie festlegt.',
    ],
    why: 'Δp ist umgekehrt proportional zu L, E ≈ (Δp)²/(2·m) damit umgekehrt proportional zu L². Halbe Breite bedeutet doppelte Impulsunschärfe und dadurch vierfache Energie. Dieses Skalengesetz erklärt, warum Atomkerne (Nukleonen auf fm) Energien im MeV-Bereich haben, Atome (Elektronen auf 0,1 nm) dagegen nur im eV-Bereich.',
    fw: 'Die Impulsunschärfe eines auf die Breite L eingeschränkten Teilchens ist mindestens h/(4π·L). Die zugehörige Abschätzung der kinetischen Energie ist E ≈ (Δp)²/(2·m).',
  }),
  mc({
    key: 'heis-mc-elektron-kern',
    q: 'Warum können Elektronen nicht dauerhaft als Bausteine im Atomkern (Radius einige fm) existieren?',
    right: 'Auf wenige fm eingesperrt hätten sie eine Impulsunschärfe, die zu rund 20 MeV führt, weit über der Kernbindung.',
    wrong: [
      'Elektronen sind negativ geladen und würden von den Protonen so stark angezogen, dass sie den Kern zerstören.',
      'Elektronen sind zu leicht, um Ort und Impuls festzulegen, deshalb lassen sie sich nirgends einsperren.',
      'Die Unschärferelation gilt nur außerhalb von Atomkernen, im Kern entfällt sie.',
    ],
    why: 'Wegen Δp = h/(4π·Δx) ergibt sich bei Δx ≈ 5 fm ein Impuls, der einer Energie von etwa 20 MeV entspricht. Die Bindungsenergie pro Nukleon beträgt nur etwa 8 MeV, ein Elektron mit dieser Energie würde den Kern verlassen. Protonen und Neutronen sind rund 1836-mal schwerer und kommen mit der entsprechend kleineren Energie aus.',
    fw: 'Die Impulsunschärfe eines auf den Bereich Δx beschränkten Teilchens ist mindestens h/(4π·Δx) und unabhängig von seiner Masse. Die Unschärferelation gilt überall, auch in Atomkernen. Die Ruheenergie eines Elektrons beträgt 0,511 MeV.',
  }),
  ce({
    key: 'heis-ce-aenderungen',
    q: 'Ordne jeder Änderung die Folge für die Mindestenergie bzw. die Linien- und Pulsbreite zu.',
    pairs: [
      ['Ein Teilchen wird in einen Bereich mit einem Zehntel der Breite eingesperrt.', 'Die Mindestenergie wird hundertmal so groß.'],
      ['Ein Proton statt eines Elektrons wird im selben Bereich eingesperrt.', 'Die Mindestenergie sinkt etwa um den Faktor 1800.'],
      ['Die Lebensdauer eines angeregten Zustands wird verdoppelt.', 'Die Mindest-Energiebreite der Linie halbiert sich.'],
      ['Ein Laserpuls wird auf ein Zehntel seiner Dauer verkürzt.', 'Die Mindest-Frequenzbreite wird zehnmal so groß.'],
    ],
    why: 'E ≈ (Δp)²/(2·m) mit Δp ∝ 1/Δx: Zehntel der Breite bedeutet zehnfache Impulsunschärfe und hundertfache Energie. Bei gleichem Δp sinkt E mit wachsender Masse; ein Proton ist 1836-mal schwerer. ΔE und Δf sind umgekehrt proportional zur Lebensdauer bzw. Pulsdauer.',
    fw: 'Alle Beziehungen dieser Aufgabe folgen aus Δx·Δp ≥ h/(4π) und ΔE·Δt ≥ h/(4π). Für die Energie eines eingesperrten Teilchens dient E ≈ (Δp)²/(2·m), für Pulse gilt ΔE = h·Δf.',
    leftTitle: 'Änderung',
    rightTitle: 'Folge',
  }),
  srt({
    key: 'heis-sort-mindestenergie',
    q: 'Vier Teilchen sind jeweils auf einen Bereich der angegebenen Größe beschränkt. Ordne sie nach der abgeschätzten Mindestenergie E ≈ (Δp)²/(2·m) mit Δp = h/(4π·Δx), beginnend mit der kleinsten (m_p ≈ 1836·m_e).',
    inOrder: [
      'Proton in einem Bereich von 1 nm',
      'Elektron in einem Bereich von 10 nm',
      'Proton in einem Bereich von 0,1 nm',
      'Elektron in einem Bereich von 1 nm',
    ],
    why: 'Es gilt E ∝ 1/(m·Δx²). Bezogen auf das Elektron bei 1 nm (9,5 meV): Proton bei 1 nm hat 1/1836 davon, etwa 5 µeV. Elektron bei 10 nm hat 1/100, etwa 95 µeV. Proton bei 0,1 nm hat 100/1836, etwa 0,52 meV. Das Elektron bei 1 nm hat mit 9,5 meV die größte Energie.',
    fw: 'Die Mindestenergie eines eingesperrten Teilchens ist umgekehrt proportional zur Masse und zum Quadrat der Bereichsgröße. Zum Vergleich genügt es, die Verhältnisse zu bestimmen; absolute Werte sind nicht nötig.',
  }),
  ms({
    key: 'heis-ms-energie-zeit',
    q: 'Welche Aussagen zur Energie-Zeit-Beziehung ΔE·Δt ≥ h/(4π) für angeregte Zustände von Atomen sind richtig?',
    right: [
      'Je kürzer die Lebensdauer des Zustands, desto größer die Energiebreite der Spektrallinie.',
      'Ein stabiler Grundzustand mit unbegrenzter Lebensdauer hat eine scharf bestimmte Energie.',
      'Die natürliche Linienbreite ist eine Eigenschaft des Zustands und kein Messfehler.',
    ],
    wrong: [
      'Je kürzer die Lebensdauer des Zustands, desto schärfer ist seine Energie bestimmt.',
      'Die Linienbreite verschwindet bei sehr tiefen Temperaturen vollständig.',
      'Die Beziehung besagt, dass sich die Zeit grundsätzlich nicht messen lässt.',
    ],
    why: 'Nach ΔE ≥ h/(4π·Δt) bedeutet eine kürzere Lebensdauer eine größere Energiebreite. Nur ein Zustand mit unendlich langer Lebensdauer hätte eine scharfe Energie. Die natürliche Linienbreite besteht auch bei tiefen Temperaturen; sie ist eine Eigenschaft des Zustands. Mit der Zeitmessung hat die Beziehung nichts zu tun.',
    fw: 'In der Energie-Zeit-Beziehung bezeichnet Δt die Zeitspanne, über die ein Zustand besteht. ΔE ist die Breite der Energieverteilung des Zustands. Die Beziehung wird hier als gegeben benutzt.',
  }),
  pm({
    key: 'heis-pm-beziehungen',
    q: 'Für Abschätzungen mit der Heisenbergschen Unschärferelation werden unterschiedliche Beziehungen benötigt. Ordne jeder gesuchten Größe die passende Beziehung zu.',
    pairs: [
      ['Mindest-Impulsunschärfe bei Einengung auf Δx', 'Δp ≥ h/(4π·Δx)'],
      ['Mindest-Energiebreite bei Lebensdauer Δt', 'ΔE ≥ h/(4π·Δt)'],
      ['Mindestenergie eines eingeengten Teilchens (nichtrelativistisch)', 'E ≈ (Δp)²/(2·m)'],
      ['Mindest-Frequenzbreite eines Pulses der Dauer Δt', 'Δf ≥ 1/(4π·Δt)'],
    ],
    why: 'Die Orts-Impuls-Relation liefert Δp. Aus ihr folgt mit E = p²/(2·m) die Energieabschätzung. Die Energie-Zeit-Beziehung gibt die Linienbreite an; mit ΔE = h·Δf ergibt sich daraus die Frequenzbreite eines Pulses.',
    fw: 'Die Heisenbergschen Unschärferelationen verknüpfen Paare von Größen, deren Produkt eine untere Grenze nicht unterschreiten kann. Aus ihnen lassen sich Abschätzungen für Energien und Breiten ableiten. Die Konstante h/(4π) ist dabei die gemeinsame Grenze.',
  }),
  val({
    key: 'heis-myon-lebensdauer',
    q: 'Ein Myon zerfällt im Mittel nach der Lebensdauer 2,2 µs. Wie groß ist die Energiebreite seines Zustands mindestens? Nutze ΔE·Δt ≥ h/(4π) mit Δt = 2,2 µs und gib ΔE in 10⁻¹⁰ eV an (h = 6,63·10⁻³⁴ J·s, e = 1,602·10⁻¹⁹ C).',
    value: 1.5,
    unit: '10⁻¹⁰ eV',
    eps: 0.03,
    why: 'ΔE = h/(4π·Δt) = 5,276·10⁻³⁵ J·s / 2,2·10⁻⁶ s = 2,40·10⁻²⁹ J = 1,50·10⁻¹⁰ eV. Gemessen an der Ruheenergie des Myons von etwa 105,7 MeV ist das ein Anteil von rund 10⁻¹⁸: Die Masse eines so langlebigen Teilchens ist praktisch scharf bestimmt.',
    fw: 'Ein Zustand mit begrenzter Lebensdauer Δt hat keine scharf bestimmte Energie, seine Energiebreite beträgt mindestens h/(4π·Δt). Die Umrechnung zwischen Joule und Elektronenvolt verwendet 1 eV = 1,602·10⁻¹⁹ J.',
  }),
  pm({
    key: 'heis-pm-skalen',
    q: 'Ordne jedem System die Größenordnung der Mindestenergie zu, die sich aus Δp = h/(4π·Δx) und E ≈ (Δp)²/(2·m) ergibt.',
    pairs: [
      ['Elektron im Atom, Δx = 0,1 nm', 'rund 1 eV'],
      ['Proton im Atomkern, Δx = 4 fm', 'rund 0,3 MeV'],
      ['Elektron im Quantenpunkt, Δx = 5 nm', 'rund 0,4 meV'],
      ['Elektron in einer Mikrostruktur, Δx = 10 µm', 'rund 10⁻¹⁰ eV'],
    ],
    why: 'Aus den Beziehungen folgt E ∝ 1/(m·Δx²). Das Elektron in 0,1 nm hat etwa 0,95 eV, das Proton in 4 fm etwa 0,32 MeV, das Elektron in 5 nm etwa 0,38 meV und das Elektron in 10 µm etwa 1·10⁻¹⁰ eV. Je kleiner der Bereich, desto größer die Energie; die Skala überspannt über 15 Größenordnungen.',
    fw: 'Die Mindestenergie eines eingeschränkten Teilchens wächst mit abnehmender Größe des Bereichs und mit abnehmender Masse. Ein Elektron in einem Bereich der Größe 1 nm hat nach dieser Abschätzung etwa 9,5 meV; ein Proton ist etwa 1836-mal schwerer als ein Elektron.',
  }),
)

// ─── Szenario-Gruppen und Export ──────────────────────────────────────────────

/**
 * Szenario-Gruppen: Aufgaben derselben Gruppe teilen eine Content-Identität (contentIds), damit
 * höchstens eine davon in einer Runde vorkommt (Regel 0c, uniqueRound.taskContentIds). Die
 * dedupeKeys bleiben verschieden. Jedes Thema behält danach mindestens 12 unabhängige Identitäten.
 */
const SCENARIO_GROUPS: Record<string, string> = {
  // photo: Hallwachs-Versuch; Quecksilberlinien an Kathode mit W_A = 2,0 eV
  [K + 'photo-mc-hallwachs']: 'j12lk-lb4-szenario-photo-hallwachs',
  [K + 'photo-ce-hallwachs']: 'j12lk-lb4-szenario-photo-hallwachs',
  [K + 'photo-sort-hg-linien']: 'j12lk-lb4-szenario-photo-hg-2eV',
  [K + 'photo-nl-hg-ug']: 'j12lk-lb4-szenario-photo-hg-2eV',
  // photo: Verzögerung des Einsetzens (klassisch vs. Photonenbild); Geradendeutung U_g(f) bzw. E_kin(f)
  [K + 'photo-mc-verzoegerung']: 'j12lk-lb4-szenario-photo-verzoegerung',
  [K + 'photo-klassische-zeit']: 'j12lk-lb4-szenario-photo-verzoegerung',
  [K + 'photo-ms-zwei-materialien']: 'j12lk-lb4-szenario-photo-geraden',
  [K + 'photo-pm-ekin-diagramm']: 'j12lk-lb4-szenario-photo-geraden',
  // photon: Masse-Äquivalent des Photons; Photonenzahl aus Leistung
  [K + 'photon-masse-gruen']: 'j12lk-lb4-szenario-photon-masse',
  [K + 'photon-mc-halbe-energie']: 'j12lk-lb4-szenario-photon-masse',
  [K + 'photon-sonnenlicht-zahl']: 'j12lk-lb4-szenario-photon-zahl',
  [K + 'photon-auge-schwelle']: 'j12lk-lb4-szenario-photon-zahl',
  // photon: Sonnensegel; Photonenzähler
  [K + 'photon-segel-kraft']: 'j12lk-lb4-szenario-photon-segel',
  [K + 'photon-ms-strahlungsdruck']: 'j12lk-lb4-szenario-photon-segel',
  [K + 'photon-ce-zaehlung']: 'j12lk-lb4-szenario-photon-zaehler',
  [K + 'photon-ms-zaehlstatistik']: 'j12lk-lb4-szenario-photon-zaehler',
  // photonengas: Röntgenröhre (Spannung, Strom, Material)
  [K + 'spektrum-ms-roentgen']: 'j12lk-lb4-szenario-spektrum-roehre',
  [K + 'spektrum-ce-roentgenroehre']: 'j12lk-lb4-szenario-spektrum-roehre',
  // photonengas: Grenzwellenlänge aus der Spannung; LED-Schwellspannung; Photonenenergie im Spektrum
  [K + 'spektrum-duane-hunt-25kv']: 'j12lk-lb4-szenario-spektrum-grenzwellenlaenge',
  [K + 'spektrum-click-grenze-40kv']: 'j12lk-lb4-szenario-spektrum-grenzwellenlaenge',
  [K + 'spektrum-nl-led-schwellen']: 'j12lk-lb4-szenario-spektrum-led-schwelle',
  [K + 'spektrum-volt-set-led']: 'j12lk-lb4-szenario-spektrum-led-schwelle',
  [K + 'spektrum-sort-led-farben']: 'j12lk-lb4-szenario-spektrum-led-schwelle',
  [K + 'spektrum-sort-energie']: 'j12lk-lb4-szenario-spektrum-energiebereiche',
  [K + 'spektrum-pm-energiebereiche']: 'j12lk-lb4-szenario-spektrum-energiebereiche',
  // dualismus: Amplitudenaddition am Doppelspalt
  [K + 'dual-val-amplituden-faktor']: 'j12lk-lb4-szenario-dual-amplitude',
  [K + 'dual-mc-amplituden-addieren']: 'j12lk-lb4-szenario-dual-amplitude',
  // dualismus: blockierter Arm; Zählzahl über Wegdifferenz
  [K + 'dual-mc-arm-blockiert']: 'j12lk-lb4-szenario-dual-mz-blockiert',
  [K + 'dual-val-arm-blockiert-zahl']: 'j12lk-lb4-szenario-dual-mz-blockiert',
  [K + 'dual-bar-weg-zaehler']: 'j12lk-lb4-szenario-dual-mz-weg',
  [K + 'dual-val-nachweiswahrscheinlichkeit']: 'j12lk-lb4-szenario-dual-mz-weg',
  // debroglie: Abstand der Maxima in Abhängigkeit von der Spannung
  [K + 'dbr-jonsson-doppelspalt']: 'j12lk-lb4-szenario-dbr-spannung-streifen',
  [K + 'dbr-bar-spannung-streifen']: 'j12lk-lb4-szenario-dbr-spannung-streifen',
  [K + 'dbr-ce-doppelspalt-aenderung']: 'j12lk-lb4-szenario-dbr-spannung-streifen',
  // unschaerfe: Heisenberg-Mikroskop; Wellenpaket-Analogie
  [K + 'unsch-mc-mikroskop-wellenlaenge']: 'j12lk-lb4-szenario-unsch-mikroskop',
  [K + 'unsch-ce-mikroskop']: 'j12lk-lb4-szenario-unsch-mikroskop',
  [K + 'unsch-ms-wellenpaket-ton']: 'j12lk-lb4-szenario-unsch-wellenpaket',
  [K + 'unsch-pm-analogie']: 'j12lk-lb4-szenario-unsch-wellenpaket',
  // unschaerfe: Beugung am Spalt
  [K + 'unsch-sort-spaltbreite']: 'j12lk-lb4-szenario-unsch-spalt',
  [K + 'unsch-bar-spaltbreite-breite']: 'j12lk-lb4-szenario-unsch-spalt',
  // heisenberg: Atomradius-Abschätzung; Linienbreite
  [K + 'heis-atomradius-extremwert']: 'j12lk-lb4-szenario-heis-wasserstoff',
  [K + 'heis-mc-abschaetzung-wasserstoff']: 'j12lk-lb4-szenario-heis-wasserstoff',
  [K + 'heis-linienbreite-20ns']: 'j12lk-lb4-szenario-heis-linienbreite',
  [K + 'heis-bar-frequenzbreite-lebensdauer']: 'j12lk-lb4-szenario-heis-linienbreite',
  // heisenberg: Deutung der Linienbreite (Begriffsfragen); Elektron im Kern
  [K + 'heis-mc-linienbreite-ursache']: 'j12lk-lb4-szenario-heis-linienbreite-deutung',
  [K + 'heis-ms-energie-zeit']: 'j12lk-lb4-szenario-heis-linienbreite-deutung',
  [K + 'heis-elektron-im-kern']: 'j12lk-lb4-szenario-heis-elektron-kern',
  [K + 'heis-mc-elektron-kern']: 'j12lk-lb4-szenario-heis-elektron-kern',
}

const withScenarioGroups =
  (gen: Topic['generate']): Topic['generate'] =>
  (rng) => {
    const task = gen(rng)
    const group = task.dedupeKey ? SCENARIO_GROUPS[task.dedupeKey] : undefined
    return group ? { ...task, contentIds: [...(task.contentIds ?? []), group] } : task
  }

export const PHYSIK_J12LK_LB4_NEU_GENERATORS: Record<string, Topic['generate']> = {
  'ph-j12lk-lb4-photo': withScenarioGroups(photo),
  'ph-j12lk-lb4-photon': withScenarioGroups(photon),
  'ph-j12lk-lb4-unschaerfe': withScenarioGroups(unschaerfe),
  'ph-j12lk-lb4-dualismus': withScenarioGroups(dualismus),
  'ph-j12lk-lb4-debroglie': withScenarioGroups(debroglie),
  'ph-j12lk-lb4-heisenberg': withScenarioGroups(heisenberg),
  'ph-j12lk-lb4-photonengas': withScenarioGroups(photonengas),
}
