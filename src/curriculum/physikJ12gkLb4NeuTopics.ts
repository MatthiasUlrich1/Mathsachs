/**
 * Physik Gymnasium Sachsen, JGS 12 Grundkurs, Lernbereich 4: Atomvorstellungen.
 * Neu-Aufgabenbanken für bisher leere Themen (händisch formuliert; neu: true / released: false,
 * nur für Prüfer und Entwickler sichtbar).
 *
 * Diese Datei liefert Generatoren für alle IDs in PHYSIK_J12GK_LB4_NEU_TOPIC_IDS:
 *
 *   - ph-j12gk-lb4-atommodell     Thomson, Rutherford-Streuversuch, Bohr-Postulate; Leistungen und Grenzen
 *   - ph-j12gk-lb4-spektrum       Emission/Absorption, Energieniveaus des Wasserstoffs, Serien, ΔE und λ
 *   - ph-j12gk-lb4-kernhuelle     Größenverhältnisse, Z/N/A, Isotope, Kernkraft und Coulombkraft, Schreibweise
 *   - ph-j12gk-lb4-atomhuelle     Hüllenstrahlung: Leuchtstoffröhre, Fluoreszenz, Röntgenstrahlung, Laser
 *   - ph-j12gk-lb4-zerfall        Zerfallsgesetz N(t), Aktivität, Zerfallskonstante
 *   - ph-j12gk-lb4-halbwert       Halbwertszeit aus Messreihen, C-14-Datierung, Auswertung
 *   - ph-j12gk-lb4-arten          Alpha, Beta, Gamma: Zerfallsgleichungen, Nachweis, Nuklidkarte
 *   - ph-j12gk-lb4-spaltung       Einblick: Massendefekt, Bindungsenergie je Nukleon, Spaltung und Fusion
 *   - ph-j12gk-lb4-franck-hertz   Franck-Hertz-Versuch: Aufbau, U-I-Kurve, Anregung von Quecksilber
 *
 * Handgeschriebenes Geschwister (physik12gk.ts): ph-j12gk-lb4-strahlung (Strahlungsarten als
 * Begriffsfragen, Halbierung in ganzen Halbwertszeiten, Spaltung nur qualitativ). Diese Fragen
 * kommen hier nicht vor.
 *
 * Abgrenzung (nur gelesen, nichts geändert):
 * - K9 LB2 kernenergie (Uran-235, Kettenreaktion, Reaktorbetrieb, Brennstoffvergleich mit Kohle):
 *   hier nur Massendefekt, Bindungsenergie je Nukleon und Energiebilanz einzelner Kernreaktionen.
 * - K9 LBW strahlung (Zählrohr, Nullrate, Abschirmung mit Papier/Blech/Blei, Halbwertsdicke) und
 *   11 LBW (Halbwertsdicke): hier keine Abschirmungs- oder Zählrohraufgaben; arten arbeitet mit
 *   Zerfallsgleichungen, Nuklidkarte, Zerfallsreihen, Energiespektren und Nebelkammer.
 * - 12 LBW medizin (physikJ12gkLbwNeuTopics.ts): keine medizinischen Anwendungen, keine Dosisgrößen.
 * - 12 LB3 (physikJ12gkLb3NeuTopics.ts): Photoeffekt und E = h·f werden dort eingeführt; hier wird
 *   E = h·f bzw. E = h·c/λ nur als Werkzeug für Übergänge und Röntgenstrahlung angewendet.
 * - Aufteilung gegen Doppelungen: atommodell = Modellgeschichte und Postulate; spektrum = Auswertung
 *   von Linien und Niveaus; atomhuelle = Entstehung der Hüllenstrahlung; kernhuelle = Aufbau des
 *   Kerns; zerfall = Gesetz und Aktivität; halbwert = Bestimmung aus Messreihen und C-14; arten =
 *   Gleichungen, Nachweis und Nuklidkarte; spaltung = Energiebilanz; franck-hertz = Versuch.
 *
 * Konventionen:
 * - Konstanten stehen in jeder Aufgabe, die sie braucht: h·c = 1240 eV·nm (bzw. h = 6,63·10⁻³⁴ J·s,
 *   c = 3,00·10⁸ m/s), e = 1,602·10⁻¹⁹ C, 1 u = 931,5 MeV/c², k = 1/(4π·ε₀) = 8,99·10⁹ Vm/(As).
 * - Ergebnisse werden mit passender Einheit (nm, pm, fm, eV, MeV, Mio. t, „in 10¹⁷“) erfragt, nie als
 *   Zehnerpotenz eingetippt. Toleranz etwa 0,5–1 % bei gerundeten Zwischenwerten.
 * - Grenzfälle (Niveau): Zerfallsgesetz N = N₀·(½)^(t/T) = N₀·e^(−λ·t) mit λ = ln 2 / T als gegebene
 *   Formel (Ableitung nur als Änderungsrate); Bohr-Radien rₙ = n²·a₀ und E_n = −13,6 eV/n² als
 *   Formelsammlungswerte; Kernradius r = r₀·A^(1/3) als gegebene Formel; Massendefekt mit
 *   angegebenen Massen; Neutrino nur qualitativ; keine Quantenzahlen- oder Orbitalrechnung.
 * - Kernenergie und Strahlung strikt sachlich: keine Meinungsfragen, keine Gesundheitsratschläge,
 *   keine Grenzwerte.
 * - Diagramm-Widgets: Das Gitter beschriftet die Achsen nur mit x/y; die Frage nennt Größe und Einheit
 *   der Achsen. Ablese- und Klickaufgaben stehen auf ganzzahligen Gitterpunkten.
 *
 * Regeln (docs/PHYSIK-GYM-AUSBAU-PLAN.md, physik-agent-regeln, physik-content-auftrag-p5):
 * - Alles bleibt neu: true / released: false (kein Thema der Oberstufe ist freigegeben); freigegebene
 *   Generatoren werden nicht angefasst. HAND_WRITTEN gewinnt bei Überschneidung.
 * - Grundkurs-Niveau (Formelsammlung Sek II); Leistungskurs-Tiefe (Integrale, Differentialgleichungen,
 *   Orbitalmodell) nicht vorwegnehmen.
 * - Mindestens 12 unabhängige Identitäten je Thema (SCENARIO_GROUPS), eigener dedupeKey je Aufgabe
 *   (Präfix ph:j12gkn:), Einfachauswahl höchstens 35 %, Rechnen (inkl. Rechen-Widgets) höchstens 50 %.
 * - Das vor dem Prüfen sichtbare Fachwissen nennt nie die konkrete Antwort (Wert, Option, Reihenfolge,
 *   Faktor); nur Formeln, Definitionen und allgemeine Zusammenhänge.
 * - Prüfen: npx vitest run physikNeuQuality -t "J12GK LB4"
 */
import type { Rng } from '../lib/rng'
import {
  barChartTask,
  causeEffectTask,
  choicePickTask,
  coordinateClickTask,
  dragDropSortTask,
  meterReadTask,
  mixedVariants,
  multiSelectTask,
  numberLineMultiTask,
  pairMatchTask,
  valueTask,
} from './taskHelpers'
import type { Fachwissen, Task, Topic } from './types'

export const PHYSIK_J12GK_LB4_NEU_TOPIC_IDS: readonly string[] = [
  'ph-j12gk-lb4-atommodell',
  'ph-j12gk-lb4-spektrum',
  'ph-j12gk-lb4-kernhuelle',
  'ph-j12gk-lb4-atomhuelle',
  'ph-j12gk-lb4-zerfall',
  'ph-j12gk-lb4-halbwert',
  'ph-j12gk-lb4-arten',
  'ph-j12gk-lb4-spaltung',
  'ph-j12gk-lb4-franck-hertz',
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

const KEY = 'ph:j12gkn:'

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
      instruction: 'Tippe links einen Eintrag, dann rechts die passende Angabe. Eine Angabe rechts bleibt übrig.',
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
      unit: o.unit,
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
  xMax: number
  yMin: number
  yMax: number
  /** Vorgegebene Messpunkte bzw. Markierungen. */
  markers?: ReadonlyArray<Pt>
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
      yRange: [o.yMin, o.yMax],
      ...(o.markers ? { markers: o.markers.map(([x, y]) => ({ x, y })) } : {}),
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
        dedupeKey: `${KEY}${o.key}`,
      }),
      o.fachwissen,
    )


// ─── 1) ph-j12gk-lb4-atommodell: Thomson, Rutherford, Bohr ───────────────────

const FW_AM = {
  rutherford: fw(
    'Beim Streuversuch von Geiger und Marsden (Anregung durch Rutherford) werden α-Teilchen, also zweifach positiv geladene Heliumkerne, auf eine sehr dünne Metallfolie geschossen. Ihre Ablenkung wird mit einem Leuchtschirm beobachtet, auf dem jedes auftreffende Teilchen einen Lichtblitz erzeugt.',
  ),
  thomson: fw(
    'Eine Ladungsverteilung wirkt auf ein geladenes Teilchen umso stärker, je konzentrierter sie ist. Im Thomson-Modell sind positive Ladung und Masse gleichmäßig über das ganze Atomvolumen verteilt, die Elektronen sind darin eingebettet.',
  ),
  coulomb: fw(
    'Im Umkehrpunkt eines frontalen Stoßes ist die kinetische Energie vollständig in elektrische Energie umgewandelt. Für zwei Punktladungen q₁ und q₂ im Abstand r gilt E = k·q₁·q₂/r mit k = 1/(4π·ε₀).',
  ),
  ekin: fw(
    'Für die kinetische Energie gilt E = ½·m·v². Energien in MeV rechnet man mit 1 MeV = 10⁶ · 1,602·10⁻¹⁹ J um.',
  ),
  bohr: fw(
    'Bohr entwickelte 1913 sein Modell für das Wasserstoffatom, um die Stabilität des Atoms und die Linienspektren zu erklären. Seine Postulate sind Annahmen, die er der klassischen Physik hinzufügte, weil sich diese Eigenschaften daraus nicht herleiten ließen.',
  ),
  bahn: fw(
    'Im Bohr-Modell des Wasserstoffatoms hat die n-te Bahn den Radius r_n = n²·a₀ mit dem Bohr-Radius a₀ = 53 pm. Die Bahngeschwindigkeit nimmt mit der Quantenzahl ab, es gilt v_n = v₁/n mit v₁ = 2,19·10⁶ m/s.',
  ),
  chronologie: fw(
    'Atommodelle entstanden, weil neue Experimente ältere Vorstellungen widerlegten. Jedes Modell erklärt einen Teil der damals bekannten Beobachtungen und wird durch das nächste ersetzt oder erweitert.',
  ),
  stabilitaet: fw(
    'Eine Kreisbewegung ist eine beschleunigte Bewegung, weil sich die Richtung der Geschwindigkeit ständig ändert. Das Rutherford-Modell beschreibt das Atom als Kern mit umlaufenden Elektronen; ob ein solches Atom stabil sein kann, prüft man mit den Gesetzen der klassischen Elektrodynamik.',
  ),
  folie: fw(
    'Die Reichweite von α-Teilchen in Festkörpern hängt von ihrer Energie und vom Material ab. Beim Durchgang durch eine Schicht kann ein Teilchen an mehreren Atomen gestreut werden, jede Streuung ändert die Flugrichtung.',
  ),
  ablenkung: fw(
    'Die abstoßende Coulomb-Kraft F = k·q₁·q₂/r² wird mit kleiner werdendem Abstand zur Ladung sehr schnell größer. Die Ablenkung eines geladenen Teilchens hängt deshalb stark davon ab, wie dicht es an der Ladung vorbeifliegt.',
  ),
  folgerung: fw(
    'Aus den Beobachtungen am Streuversuch schließt man auf den Aufbau des Atoms. Dabei gehört zu jeder Beobachtung ein bestimmter Teil des Rutherford-Modells.',
  ),
  grenzen: fw(
    'Ein Modell beurteilt man danach, welche Messungen es richtig beschreibt und wo es versagt. Das Bohr-Modell wurde 1913 für das Wasserstoffatom entwickelt und mit dessen Messwerten verglichen.',
  ),
} as const

const atommodell: Topic['generate'] = mixedVariants(
  mc({
    key: 'am-leerer-raum',
    q: 'Beim Streuversuch von Rutherford durchqueren fast alle α-Teilchen die Goldfolie ohne merkliche Ablenkung. Welche Schlussfolgerung zieht man daraus zuerst?',
    correct: 'Das Atom besteht überwiegend aus leerem Raum.',
    wrong: [
      'Die positive Ladung ist gleichmäßig im Atom verteilt.',
      'Die Elektronen tragen fast die gesamte Masse des Atoms.',
      'Die α-Teilchen sind viel schwerer als Atome und durchschlagen sie ungebremst.',
    ],
    explanation:
      'Wenn nahezu alle α-Teilchen geradlinig hindurchfliegen, begegnen sie auf ihrem Weg fast nie einer größeren Ladungs- oder Massenkonzentration. Der größte Teil des Atomvolumens muss also leer sein. Eine gleichmäßig verteilte Ladung würde schwache Ablenkungen bei allen Teilchen bewirken.',
    fachwissen: FW_AM.rutherford,
  }),
  val({
    key: 'am-kernannaeherung',
    q: 'Ein α-Teilchen (Ladung 2e) mit der kinetischen Energie 5,0 MeV fliegt frontal auf einen Goldkern (Kernladungszahl 79) zu. Mit k = 1/(4π·ε₀) = 8,99·10⁹ Vm/(As), e = 1,602·10⁻¹⁹ C und 1 MeV = 1,602·10⁻¹³ J: Wie nahe kommt das Teilchen dem Kern höchstens (Abstand der Mittelpunkte)? Gib das Ergebnis in fm an (1 fm = 10⁻¹⁵ m).',
    value: 45.5,
    unit: 'fm',
    eps: 0.7,
    explanation:
      'Im Umkehrpunkt ist die gesamte kinetische Energie elektrische Energie: 5,0 MeV = k·(2e)·(79e)/r. Es folgt r = 8,99·10⁹ · 2 · 79 · (1,602·10⁻¹⁹)² / (8,01·10⁻¹³) m ≈ 4,55·10⁻¹⁴ m = 45,5 fm. Der Goldkern muss also kleiner als etwa 45 fm sein, der Atomdurchmesser liegt bei rund 3·10⁵ fm.',
    fachwissen: FW_AM.coulomb,
  }),
  sort({
    key: 'am-chronologie',
    q: 'Ordne die Atommodelle nach ihrer Entstehung, das älteste zuerst.',
    labels: [
      'Dalton: unteilbare, massive Kugeln',
      'Thomson: Elektronen in einer positiven Kugel',
      'Rutherford: winziger Kern, Elektronen außen',
      'Bohr: Elektronen auf Bahnen fester Energie',
    ],
    explanation:
      'Dalton (um 1800) dachte sich Atome als unteilbare Bausteine. Nach der Entdeckung des Elektrons schlug Thomson (um 1903) sein Modell vor. Der Streuversuch (1909 bis 1911) führte zu Rutherfords Kernmodell, Bohr ergänzte es 1913 durch die Postulate zur Stabilität und zu den Spektren.',
    fachwissen: FW_AM.chronologie,
  }),
  pairs({
    key: 'am-modell-aussage',
    q: 'Ordne jedem Atommodell seine zentrale Aussage zu.',
    pairs: [
      ['Dalton-Modell', 'unteilbare, massive Kugel je Element'],
      ['Thomson-Modell', 'positive Ladungskugel mit eingelagerten Elektronen'],
      ['Rutherford-Modell', 'kleiner, schwerer Kern, Elektronen kreisen außen'],
      ['Bohr-Modell', 'strahlungsfreie Bahnen mit bestimmten Energien'],
    ],
    extra: 'masseloses Strahlungsfeld ohne einen festen Kern',
    explanation:
      'Das Daltonsche Atom ist ein unteilbarer Baustein. Thomson stellt sich die positive Ladung als Kugel vor, in der die Elektronen sitzen, Rutherford konzentriert Masse und Ladung in einem winzigen Kern. Bohr erlaubt dem Elektron nur bestimmte Bahnen und erklärt damit die Linienspektren.',
    fachwissen: FW_AM.chronologie,
  }),
  mc({
    key: 'am-instabil',
    q: 'Warum ist das Kernmodell von Rutherford mit der klassischen Elektrodynamik allein nicht haltbar?',
    correct: 'Das umlaufende Elektron würde Energie abstrahlen und in den Kern stürzen.',
    wrong: [
      'Die Anziehung des Kerns wäre für eine Kreisbahn viel zu schwach.',
      'Die Elektronen würden sich gegenseitig aus dem Atom herausdrängen.',
      'Der Kern würde die Elektronen schon nach einer Umdrehung einfangen.',
    ],
    explanation:
      'Ein Elektron auf einer Kreisbahn wird ständig beschleunigt und müsste nach der klassischen Theorie elektromagnetische Wellen aussenden. Es verlöre Energie, seine Bahn würde enger, und es stürzte in sehr kurzer Zeit in den Kern. Stabile Atome gibt es aber. Bohr löste dieses Problem mit dem Postulat strahlungsfreier Bahnen.',
    fachwissen: FW_AM.stabilitaet,
  }),
  multi({
    key: 'am-postulate',
    q: 'Welche Aussagen gehören zu den Postulaten von Bohr?',
    correct: [
      'Auf bestimmten Bahnen strahlt das Elektron nicht.',
      'Jede erlaubte Bahn gehört zu einem festen Energiewert.',
      'Beim Wechsel der Bahn wird ein Photon mit h·f = ΔE aufgenommen oder abgegeben.',
    ],
    wrong: [
      'Auf jeder Bahn strahlt das Elektron ständig ein wenig Energie ab.',
      'Beim Wechsel der Bahn kann beliebig viel Energie aufgenommen werden.',
      'Alle Bahnen mit beliebigem Radius sind für das Elektron erlaubt.',
    ],
    explanation:
      'Bohr forderte erstens strahlungsfreie Bahnen mit diskreten Energiewerten (stationäre Zustände) und zweitens, dass Licht nur bei einem Wechsel zwischen ihnen aufgenommen oder abgegeben wird, mit h·f als Energiedifferenz. Beliebige Bahnen und beliebige Energieportionen widersprechen den Linienspektren.',
    fachwissen: FW_AM.bohr,
  }),
  val({
    key: 'am-bohr-radius-n3',
    q: 'Im Bohr-Modell des Wasserstoffatoms befindet sich das Elektron auf der Bahn mit n = 3. Wie groß ist der Bahnradius? Der Radius der innersten Bahn beträgt a₀ = 53 pm. Gib das Ergebnis in pm an.',
    value: 477,
    unit: 'pm',
    eps: 3,
    explanation:
      'Der Bahnradius wächst mit dem Quadrat der Quantenzahl: r₃ = 3² · 53 pm = 9 · 53 pm = 477 pm. Wer n statt n² verwendet, erhält mit 159 pm einen zu kleinen Wert.',
    fachwissen: FW_AM.bahn,
  }),
  val({
    key: 'am-bohr-geschwindigkeit-n4',
    q: 'Auf der innersten Bohr-Bahn des Wasserstoffs bewegt sich das Elektron mit 2 190 km/s. Mit welcher Geschwindigkeit bewegt es sich auf der Bahn mit n = 4? Gib das Ergebnis in km/s an.',
    value: 548,
    unit: 'km/s',
    eps: 3,
    explanation:
      'Die Bahngeschwindigkeit nimmt mit 1/n ab: v₄ = 2 190 km/s / 4 = 547,5 km/s ≈ 548 km/s. Auf äußeren Bahnen ist das Elektron also langsamer, obwohl der Bahnumfang größer ist.',
    fachwissen: FW_AM.bahn,
  }),
  sort({
    key: 'am-ablenkwinkel',
    q: 'Ein α-Teilchen fliegt auf einen Goldkern zu. Ordne die Fälle nach dem Betrag der Ablenkung, die größte zuerst.',
    labels: [
      'frontal auf den Kern gerichtet',
      'Vorbeiflug im Abstand von etwa 10 fm',
      'Vorbeiflug im Abstand von etwa 1 000 fm',
      'Vorbeiflug im Abstand von etwa 10 000 fm',
    ],
    explanation:
      'Die abstoßende Coulomb-Kraft ist umgekehrt proportional zum Quadrat des Abstands. Beim frontalen Stoß kehrt das Teilchen um, mit wachsendem Vorbeiflugabstand nimmt die Ablenkung rasch ab. Bei 10 000 fm, schon weit außerhalb des Kerns, ist sie kaum noch messbar.',
    fachwissen: FW_AM.ablenkung,
  }),
  mc({
    key: 'am-folie-duenn',
    q: 'Warum verwendeten Geiger und Marsden für den Streuversuch eine extrem dünne Goldfolie und keine dicke Platte?',
    correct: 'Die α-Teilchen sollen hindurchfliegen und nur einmal gestreut werden.',
    wrong: [
      'Gold lässt sich im Gegensatz zu allen anderen Metallen dünn walzen.',
      'Dicke Platten würden durch α-Teilchen selbst radioaktiv werden.',
      'In dicken Platten fehlen die Elektronen zum Abbremsen der Teilchen.',
    ],
    explanation:
      'Die α-Teilchen haben in Festkörpern nur eine sehr kleine Reichweite. In einer Folie aus wenigen tausend Atomlagen können sie hindurchfliegen und erfahren meist höchstens eine nennenswerte Ablenkung. So lässt sich der Streuwinkel eindeutig einem einzelnen Stoß zuordnen.',
    fachwissen: FW_AM.folie,
  }),
  cause({
    key: 'am-streuversuch-schluss',
    q: 'Aus den Beobachtungen beim Streuversuch hat Rutherford Schlüsse auf das Atom gezogen. Ordne jeder Beobachtung die passende Folgerung zu.',
    pairs: [
      ['Fast alle α-Teilchen fliegen nahezu geradlinig hindurch.', 'Der Atomraum ist überwiegend leer.'],
      ['Einzelne α-Teilchen werden um mehr als 90° abgelenkt.', 'Es gibt einen kleinen, schweren, positiven Kern.'],
      ['Die abgelenkten Teilchen werden abgestoßen.', 'α-Teilchen und Kern haben gleichnamige Ladung.'],
      ['Elektronen lenken α-Teilchen kaum ab.', 'Elektronen sind viel leichter als α-Teilchen.'],
    ],
    extra: 'Die Elektronen bilden zusammen den massereichen Kern.',
    leftTitle: 'Beobachtung',
    rightTitle: 'Folgerung',
    explanation:
      'Dass fast alle Teilchen ungestört passieren, zeigt den leeren Raum. Wenige große Ablenkwinkel sind nur durch ein sehr dichtes, schweres Zentrum möglich. Die Abstoßung verlangt gleichnamige Ladung, und die Wirkungslosigkeit der Elektronen folgt aus ihrer geringen Masse im Vergleich zum α-Teilchen.',
    fachwissen: FW_AM.folgerung,
  }),
  mc({
    key: 'am-grenzen-system',
    q: 'Das Bohr-Modell liefert für das Wasserstoffatom sehr gute Ergebnisse. Bei welchem System versagt es quantitativ?',
    correct: 'Bei einem Heliumatom mit zwei Elektronen.',
    wrong: [
      'Bei den Frequenzen der Balmer-Linien des Wasserstoffs.',
      'Bei der Energie des Elektrons auf der Bahn mit n = 2.',
      'Bei der Ionisierungsenergie des Wasserstoffatoms.',
    ],
    explanation:
      'Das Modell berechnet die Energien eines einzelnen Elektrons im Feld des Kerns. Sobald ein zweites Elektron hinzukommt, wirken auch die Kräfte zwischen den Elektronen, und die Rechnung stimmt nicht mehr mit den Messungen überein. Für Wasserstoff und wasserstoffähnliche Ionen dagegen liefert es richtige Werte.',
    fachwissen: FW_AM.grenzen,
  }),
  multi({
    key: 'am-bohr-bilanz',
    q: 'Welche Aussagen zu Leistungen und Grenzen des Bohr-Modells treffen zu?',
    correct: [
      'Es erklärt die Wellenlängen der Wasserstoff-Linienspektren.',
      'Es liefert die Ionisierungsenergie des Wasserstoffatoms.',
      'Es lässt sich nicht auf Atome mit mehreren Elektronen übertragen.',
    ],
    wrong: [
      'Es erklärt, warum manche Spektrallinien heller sind als andere.',
      'Es leitet die erlaubten Bahnen aus der Elektrodynamik her.',
      'Es beschreibt die Linienaufspaltung im Magnetfeld richtig.',
    ],
    explanation:
      'Die Rechnung nach Bohr reproduziert die Lage der Wasserstofflinien und die Ionisierungsenergie. Über Linienintensitäten und die Aufspaltung im Magnetfeld sagt das Modell nichts aus, und die erlaubten Bahnen sind postuliert, nicht hergeleitet. Mehrelektronenatome erfordern ein umfassenderes Modell.',
    fachwissen: FW_AM.grenzen,
  }),
  val({
    key: 'am-alpha-geschwindigkeit',
    q: 'Beim Streuversuch hat ein α-Teilchen die kinetische Energie 5,0 MeV (1 MeV = 1,602·10⁻¹³ J) und die Masse 6,64·10⁻²⁷ kg. Berechne seine Geschwindigkeit in Einheiten von 10⁶ m/s.',
    value: 15.5,
    unit: '10⁶ m/s',
    eps: 0.2,
    explanation:
      'Aus E = ½·m·v² folgt v = √(2·E/m) = √(2 · 8,01·10⁻¹³ J / 6,64·10⁻²⁷ kg) = √(2,41·10¹⁴ m²/s²) ≈ 1,55·10⁷ m/s, also 15,5 in Einheiten von 10⁶ m/s. Das sind rund 5 % der Lichtgeschwindigkeit, die klassische Rechnung ist daher noch gut genug.',
    fachwissen: FW_AM.ekin,
  }),
  mc({
    key: 'am-thomson-erwartung',
    q: 'Im Thomson-Modell sind positive Ladung und Masse über das ganze Atom verteilt. Was würde man damit für die Ablenkung schneller α-Teilchen an einer dünnen Folie erwarten?',
    correct: 'Nur schwache Ablenkungen, nie um große Winkel.',
    wrong: [
      'Häufige Rückstreuung eines großen Teils der Teilchen.',
      'Gar keine Ablenkung, weil Atome insgesamt neutral sind.',
      'Starke Ablenkung vor allem durch die Atomelektronen.',
    ],
    explanation:
      'Bei gleichmäßig verteilter Ladung wirkt auf ein durchfliegendes α-Teilchen an keiner Stelle eine große Kraft, die Ablenkungen summieren sich allenfalls zu kleinen Winkeln. Dass einzelne Teilchen zurückgeworfen wurden, widerspricht dem Thomson-Modell. Elektronen sind zu leicht, um schwere α-Teilchen stark abzulenken.',
    fachwissen: FW_AM.thomson,
  }),
)

// ─── 2) ph-j12gk-lb4-spektrum: Linienspektren und Energieniveaus ─────────────

const FW_SP = {
  niveau: fw(
    'Die Energieniveaus des Wasserstoffatoms sind E_n = −13,6 eV/n² mit n = 1, 2, 3, …. Der Zustand n = 1 heißt Grundzustand, die Energie 0 eV entspricht dem freien, ruhenden Elektron.',
  ),
  uebergang: fw(
    'Beim Übergang von einem höheren Niveau E_m auf ein tieferes E_n wird ein Photon mit der Energie ΔE = E_m − E_n ausgesandt. Bei der Absorption nimmt das Atom genau diese Energie auf; für Photonen gilt E = h·f = h·c/λ.',
  ),
  wellenlaenge: fw(
    'Mit h·c = 1240 eV·nm gilt λ = h·c/E, wenn E in eV und λ in nm angegeben werden. Je größer die Photonenenergie, desto kleiner ist die Wellenlänge.',
  ),
  seriengrenze: fw(
    'Die Seriengrenze entspricht dem Übergang aus dem höchsten Niveau (n → ∞, Energie 0 eV) in das Endniveau der Serie. Die Photonenenergie ist daher gleich dem Betrag der Energie dieses Endniveaus.',
  ),
  serien: fw(
    'Eine Serie fasst alle Übergänge zusammen, die auf demselben Niveau enden. Innerhalb einer Serie rücken die Linien mit wachsender Energie des Anfangsniveaus enger zusammen.',
  ),
  absorption: fw(
    'Licht aus dem heißen Inneren der Sonne durchläuft auf dem Weg nach außen die kühleren Gasschichten der Sonnenatmosphäre. Atome in einem Gas können mit durchfliegendem Licht auf verschiedene Weise wechselwirken.',
  ),
  linien: fw(
    'Ein glühender Festkörper sendet ein kontinuierliches Spektrum aus, angeregte Atome eines verdünnten Gases senden dagegen ein Linienspektrum aus. Die Lage der Linien ist für jedes Element charakteristisch.',
  ),
  grundzustand: fw(
    'Eine Absorption setzt voraus, dass das Ausgangsniveau des Übergangs besetzt ist. Wie sich die Atome eines Gases auf die Niveaus verteilen, hängt von der Temperatur des Gases ab.',
  ),
  absorptionN: fw(
    'Ein Atom im Zustand E_n kann ein Photon nur aufnehmen, wenn dessen Energie genau zu einem höheren Niveau führt: E_n + E_Photon = E_m. Mit E_m = −13,6 eV/m² erhält man daraus die Quantenzahl m.',
  ),
  sichtbar: fw(
    'Sichtbares Licht umfasst Wellenlängen von etwa 380 nm bis 780 nm. Aus der Photonenenergie berechnet man die Wellenlänge mit λ = h·c/E.',
  ),
  vorgang: fw(
    'Elektronen in einem Atom können Energie nur in Portionen aufnehmen oder abgeben, die den Abständen zwischen den erlaubten Niveaus entsprechen. Photonen sind eine Möglichkeit, Energie auszutauschen, Stöße mit anderen Teilchen eine zweite.',
  ),
} as const

const spektrum: Topic['generate'] = mixedVariants(
  val({
    key: 'sp-halpha',
    q: 'Beim Übergang eines Elektrons im Wasserstoffatom von n = 3 nach n = 2 entsteht eine Spektrallinie. Mit E_n = −13,6 eV/n² und h·c = 1240 eV·nm: Berechne ihre Wellenlänge. Gib das Ergebnis in nm an.',
    value: 656,
    unit: 'nm',
    eps: 4,
    explanation:
      'Es ist E₃ = −13,6 eV/9 ≈ −1,51 eV und E₂ = −13,6 eV/4 = −3,40 eV. Die Differenz ist ΔE ≈ 1,89 eV. Daraus folgt λ = 1240 eV·nm / 1,89 eV ≈ 656 nm. Das ist rotes Licht, die erste Linie der Balmer-Serie.',
    fachwissen: FW_SP.wellenlaenge,
  }),
  val({
    key: 'sp-lyman-alpha',
    q: 'Das Elektron eines Wasserstoffatoms wechselt von n = 2 in den Grundzustand n = 1. Mit E_n = −13,6 eV/n² und h·c = 1240 eV·nm: Welche Wellenlänge hat das ausgesandte Photon? Gib das Ergebnis in nm an.',
    value: 122,
    unit: 'nm',
    eps: 1.5,
    explanation:
      'Die Energieniveaus sind E₁ = −13,6 eV und E₂ = −3,40 eV. Das Photon trägt ΔE = 10,2 eV. Es folgt λ = 1240 eV·nm / 10,2 eV ≈ 122 nm. Diese Wellenlänge liegt im Ultravioletten, das Auge sieht sie nicht.',
    fachwissen: FW_SP.uebergang,
  }),
  val({
    key: 'sp-ausgangsniveau',
    q: 'Eine Linie der Balmer-Serie des Wasserstoffs (Endniveau n = 2) hat die Wellenlänge 486 nm. Von welchem Niveau n kommt das Elektron? Mit E_n = −13,6 eV/n² und h·c = 1240 eV·nm. Gib die Quantenzahl n des Anfangsniveaus an.',
    value: 4,
    unit: '',
    explanation:
      'Das Photon trägt E = 1240 eV·nm / 486 nm ≈ 2,55 eV. Das Anfangsniveau liegt um diesen Betrag über E₂ = −3,40 eV, also bei E_m ≈ −0,85 eV. Aus −13,6 eV/m² = −0,85 eV folgt m² ≈ 16 und damit m = 4.',
    fachwissen: FW_SP.uebergang,
  }),
  val({
    key: 'sp-balmer-grenze',
    q: 'Die Linien der Balmer-Serie des Wasserstoffs (Endniveau n = 2) häufen sich bei kurzen Wellenlängen an einer Grenze. Berechne die Wellenlänge dieser Seriengrenze mit E_n = −13,6 eV/n² und h·c = 1240 eV·nm. Gib das Ergebnis in nm an.',
    value: 365,
    unit: 'nm',
    eps: 2,
    explanation:
      'Die Seriengrenze gehört zum Übergang aus n → ∞ nach n = 2. Die Photonenenergie ist gleich dem Betrag von E₂, also 3,40 eV. Damit gilt λ = 1240 eV·nm / 3,40 eV ≈ 365 nm. Die Grenze liegt im nahen Ultraviolett, hinter dem sichtbaren Teil der Serie.',
    fachwissen: FW_SP.seriengrenze,
  }),
  val({
    key: 'sp-absorption-niveau',
    q: 'Ein Wasserstoffatom im Grundzustand absorbiert ein Photon der Energie 12,09 eV und geht dadurch in einen angeregten Zustand über. Mit E_n = −13,6 eV/n²: In welches Niveau n wird das Elektron gehoben? Gib die Quantenzahl n an.',
    value: 3,
    unit: '',
    explanation:
      'Die Energie nach der Absorption ist E = −13,6 eV + 12,09 eV = −1,51 eV. Aus −13,6 eV/n² = −1,51 eV folgt n² ≈ 9, also n = 3. Das Photon passt also genau zum Übergang 1 → 3. Die Übergänge 1 → 2 (10,2 eV) und 1 → 4 (12,75 eV) hätten andere Energien und würden nicht absorbiert.',
    fachwissen: FW_SP.absorptionN,
  }),
  numline({
    key: 'sp-niveaus-achse',
    q: 'Zeichne das Energieniveauschema des Wasserstoffatoms: Platziere auf der Energieachse (in eV) die Niveaus n = 1, 2, 3 und 4 nach E_n = −13,6 eV/n². Toleranz: ± 0,3 eV.',
    min: -14,
    max: 0,
    step: 2,
    snap: 0.1,
    tolerance: 0.3,
    labelEvery: 2,
    items: [
      { id: 'n1', label: 'n = 1', value: -13.6 },
      { id: 'n2', label: 'n = 2', value: -3.4 },
      { id: 'n3', label: 'n = 3', value: -1.5 },
      { id: 'n4', label: 'n = 4', value: -0.9 },
    ],
    explanation:
      'Es gilt E₁ = −13,6 eV, E₂ = −3,40 eV, E₃ ≈ −1,51 eV und E₄ ≈ −0,85 eV (Sollwert auf der Achse gerundet −0,9 eV, mit der Toleranz von 0,3 eV zählt auch der exakte Wert). Die Niveaus rücken nach oben immer enger zusammen und nähern sich der Grenze 0 eV, bei der das Elektron frei ist.',
    fachwissen: FW_SP.niveau,
  }),
  sort({
    key: 'sp-lambda-ranking',
    q: 'Ordne die Übergänge im Wasserstoffatom nach der Wellenlänge des ausgesandten Photons, die größte Wellenlänge zuerst.',
    labels: [
      'Übergang n = 3 → n = 2',
      'Übergang n = 4 → n = 2',
      'Übergang n = 5 → n = 2',
      'Übergang n = 2 → n = 1',
    ],
    explanation:
      'Je größer der Energieabstand der Niveaus, desto energiereicher ist das Photon und desto kleiner seine Wellenlänge. Die Abstände betragen 1,89 eV, 2,55 eV, 2,86 eV und 10,2 eV. Das entspricht etwa 656 nm, 486 nm, 434 nm und 122 nm.',
    fachwissen: FW_SP.wellenlaenge,
  }),
  pairs({
    key: 'sp-serien',
    q: 'Ordne jeder Serie oder Grenze des Wasserstoffspektrums die passende Beschreibung zu.',
    pairs: [
      ['Lyman-Serie', 'endet bei n = 1, im Ultravioletten'],
      ['Balmer-Serie', 'endet bei n = 2, die ersten Linien sichtbar'],
      ['Paschen-Serie', 'endet bei n = 3, im Infraroten'],
      ['Seriengrenze der Balmer-Serie', 'Übergang aus n → ∞ nach n = 2'],
    ],
    extra: 'endet bei n = 4, im Ultravioletten',
    explanation:
      'Die Serien unterscheiden sich im Endniveau. Je tiefer es liegt, desto energiereicher sind die Photonen: Lyman-Linien liegen im Ultravioletten, Balmer-Linien teilweise im sichtbaren Bereich, Paschen-Linien im Infraroten. Die Seriengrenze gehört zum Übergang aus unendlich hohem Niveau.',
    fachwissen: FW_SP.serien,
  }),
  mc({
    key: 'sp-fraunhofer',
    q: 'Im Sonnenspektrum findet man dunkle Linien (Fraunhofer-Linien). Wie erklärt man die dunklen Linien bei den Wellenlängen der Wasserstoff-Emissionslinien?',
    correct: 'Wasserstoffgas in der Sonnenatmosphäre absorbiert genau diese Wellenlängen.',
    wrong: [
      'Die Sonne sendet bei diesen Wellenlängen grundsätzlich keine Photonen aus.',
      'Die Erdatmosphäre sperrt diese Wellenlängen für jede Lichtquelle.',
      'Das Prisma erzeugt die dunklen Linien durch Interferenz im Glas.',
    ],
    explanation:
      'Das kontinuierliche Licht aus dem Inneren der Sonne durchläuft die kühleren äußeren Gasschichten. Die dortigen Atome absorbieren Photonen, deren Energie einer Niveaudifferenz entspricht, und strahlen sie in alle Richtungen wieder ab. Im Spektrum fehlen diese Wellenlängen, sie erscheinen dunkel.',
    fachwissen: FW_SP.absorption,
  }),
  mc({
    key: 'sp-linien-warum',
    q: 'Warum sendet ein Gas aus einzelnen angeregten Atomen nur einzelne Spektrallinien statt eines kontinuierlichen Farbbands aus?',
    correct: 'Die Elektronen wechseln nur zwischen Niveaus mit festen Energiewerten.',
    wrong: [
      'Das verdünnte Gas ist zu kalt, um alle Wellenlängen gleichzeitig auszusenden.',
      'Die Atome strahlen nur bei ganz bestimmten Temperaturen überhaupt Licht aus.',
      'Das Spektrometer lässt nur einzelne Farben bis zum Beobachtungsschirm durch.',
    ],
    explanation:
      'Weil die erlaubten Energien diskret sind, gibt es nur bestimmte Energiedifferenzen und damit nur bestimmte Photonenenergien und Wellenlängen. Ein Festkörper dagegen hat durch die Wechselwirkung vieler Atome nahezu beliebige Energieübergänge und sendet ein kontinuierliches Spektrum aus.',
    fachwissen: FW_SP.linien,
  }),
  multi({
    key: 'sp-kaltes-gas',
    q: 'Kontinuierliches Licht, das auch Ultraviolett enthält, durchläuft eine sehr kalte Wolke aus atomarem Wasserstoffgas. Das durchgelassene Licht wird spektral zerlegt. Welche Aussagen treffen zu?',
    correct: [
      'Es entstehen dunkle Linien in einem sonst kontinuierlichen Spektrum.',
      'Die dunklen Linien liegen bei Wellenlängen, die das Gas auch aussenden kann.',
      'Absorbiert werden praktisch nur Übergänge, die im Grundzustand n = 1 beginnen.',
    ],
    wrong: [
      'Es entstehen helle Linien auf einem völlig dunklen Untergrund.',
      'Die Balmer-Linien sind besonders stark, weil n = 2 fast immer besetzt ist.',
      'Das Gas schwächt alle Wellenlängen des weißen Lichts gleich stark.',
    ],
    explanation:
      'Kaltes Gas absorbiert genau die Wellenlängen, die zu Niveaudifferenzen gehören, es entstehen dunkle Linien im kontinuierlichen Spektrum. Bei sehr tiefer Temperatur befinden sich praktisch alle Atome im Grundzustand, deshalb treten nur die Übergänge aus n = 1 (Lyman-Serie, im Ultravioletten) auf. Die Balmer-Linien fehlen, weil das Anfangsniveau n = 2 kaum besetzt ist.',
    fachwissen: FW_SP.grundzustand,
  }),
  cause({
    key: 'sp-vorgang-atom',
    q: 'Ein Wasserstoffatom tauscht Energie mit seiner Umgebung aus. Ordne jedem Vorgang zu, was dabei im Atom geschieht.',
    pairs: [
      ['Emission eines Photons', 'Elektron wechselt auf ein tieferes Niveau'],
      ['Absorption eines Photons', 'Elektron wechselt auf ein höheres Niveau'],
      ['Ionisation aus dem Grundzustand', 'Elektron erhält mindestens 13,6 eV und löst sich vom Atom'],
      ['Stoßanregung durch ein Elektron', 'Atom nimmt einen Teil der kinetischen Energie des Stoßpartners auf'],
    ],
    extra: 'Atomkern wechselt auf ein höheres Energieniveau',
    leftTitle: 'Vorgang',
    rightTitle: 'Geschehen im Atom',
    explanation:
      'Bei der Emission gibt das Atom Energie ab, das Elektron geht auf ein tieferes Niveau; bei der Absorption ist es umgekehrt. Die Ionisation setzt eine Energie von mindestens |E₁| = 13,6 eV voraus. Beim Stoß überträgt das schnelle Elektron genau die Energie einer Niveaudifferenz. Die Kernenergie ist an diesen Vorgängen nicht beteiligt.',
    fachwissen: FW_SP.vorgang,
  }),
  multi({
    key: 'sp-sichtbare-uebergaenge',
    q: 'Mit E_n = −13,6 eV/n² und h·c = 1240 eV·nm: Welche Übergänge im Wasserstoffatom senden sichtbares Licht (380 nm bis 780 nm) aus?',
    correct: ['Übergang n = 3 → n = 2', 'Übergang n = 5 → n = 2', 'Übergang n = 6 → n = 2'],
    wrong: ['Übergang n = 2 → n = 1', 'Übergang n = 4 → n = 3', 'Übergang n = 5 → n = 3'],
    explanation:
      'Die Übergänge nach n = 2 liefern Photonenenergien von etwa 1,89 eV, 2,86 eV und 3,02 eV, also Wellenlängen von 656 nm, 434 nm und 410 nm. Der Übergang 2 → 1 (122 nm) liegt im Ultravioletten, die Übergänge 4 → 3 (1 876 nm) und 5 → 3 (1 282 nm) im Infraroten.',
    fachwissen: FW_SP.sichtbar,
  }),
)

// ─── 3) ph-j12gk-lb4-kernhuelle: Aufbau von Kern und Hülle ───────────────────

const FW_KH = {
  zna: fw(
    'Ein Atomkern besteht aus Z Protonen und N Neutronen; zusammen sind das A = Z + N Nukleonen. Ein neutrales Atom hat ebenso viele Elektronen in der Hülle wie Protonen im Kern.',
  ),
  radius: fw(
    'Für den Radius eines Kerns mit der Nukleonenzahl A gilt näherungsweise r = r₀·A^(1/3) mit r₀ = 1,2 fm (1 fm = 10⁻¹⁵ m). Der Kerndurchmesser ist doppelt so groß wie der Radius.',
  ),
  massstab: fw(
    'Bei einem Modell im vergrößerten Maßstab werden alle Längen mit demselben Faktor multipliziert. Den Faktor erhält man aus dem Verhältnis einer bekannten Modelllänge zur zugehörigen Originallänge.',
  ),
  dichte: fw(
    'Die Dichte ist ρ = m/V, wobei die Masse in kg und das Volumen in m³ eingesetzt werden. Ein Würfel mit der Kantenlänge 1 cm hat das Volumen 10⁻⁶ m³.',
  ),
  coulomb: fw(
    'Zwei gleichnamige Punktladungen stoßen sich mit der Kraft F = k·q₁·q₂/r² ab, dabei ist k = 8,99·10⁹ Vm/(As). Mit halbem Abstand wird die Kraft viermal so groß.',
  ),
  zusammenhalt: fw(
    'Zwei Protonen im Kern üben aufeinander eine abstoßende Coulomb-Kraft aus. Welche weiteren Kräfte im Kern wirken, kann man aus den Eigenschaften der Bausteine ableiten: Protonen sind positiv geladen, Neutronen elektrisch neutral.',
  ),
  kernkraft: fw(
    'Die starke Kernkraft ist eine eigene Wechselwirkung zwischen Nukleonen. Man kennt sie aus Streuexperimenten und aus der Stabilität der Kerne.',
  ),
  schreibweise: fw(
    'Zur Beschreibung eines Nuklids genügen drei Zahlen, die miteinander zusammenhängen. Das Elementsymbol legt dabei die Protonenzahl fest.',
  ),
  huelle: fw(
    'Die chemischen Eigenschaften eines Atoms werden von seiner Elektronenhülle bestimmt. Die Zahl der Elektronen eines neutralen Atoms ist gleich der Protonenzahl im Kern.',
  ),
  nuklide: fw(
    'Ein Nuklid schreibt man mit seiner Massenzahl, zum Beispiel Cu-63 (A = 63, Z = 29). Nuklide mit gleicher Massenzahl heißen Isobare, solche mit gleicher Neutronenzahl Isotone.',
  ),
  logskala: fw(
    'Größenordnungen vergleicht man über den Zehnerlogarithmus der Länge in Metern: Eine Länge von 10⁻¹² m entspricht dem Wert −12. Größere Längen haben größere, also weniger negative Werte.',
  ),
  groessen: fw(
    'Längen vergleicht man als Zehnerpotenzen in Metern. Den Durchmesser eines Kerns mit der Nukleonenzahl A kann man mit d = 2·r₀·A^(1/3) und r₀ ≈ 1,2 fm abschätzen (1 fm = 10⁻¹⁵ m).',
  ),
  neutronen: fw(
    'Stabile Kerne liegen in der Nuklidkarte in einem schmalen Streifen. Für die Stabilität entscheidet das Zusammenspiel der Kräfte, die zwischen den Nukleonen wirken.',
  ),
} as const

const kernhuelle: Topic['generate'] = mixedVariants(
  val({
    key: 'kh-neutronen-u238',
    q: 'Das Uranisotop U-238 hat die Kernladungszahl Z = 92. Wie viele Neutronen enthält sein Kern?',
    value: 146,
    unit: 'Neutronen',
    explanation:
      'Die Zahl 238 ist die Nukleonenzahl A = Z + N. Mit Z = 92 Protonen bleiben N = 238 − 92 = 146 Neutronen. Die Neutronenzahl ist hier deutlich größer als die Protonenzahl.',
    fachwissen: FW_KH.zna,
  }),
  val({
    key: 'kh-kernradius-eisen',
    q: 'Der Kern des Eisenisotops Fe-56 hat die Nukleonenzahl A = 56. Berechne seinen Radius mit r = r₀·A^(1/3) und r₀ = 1,2 fm. Gib das Ergebnis in fm an.',
    value: 4.59,
    unit: 'fm',
    eps: 0.05,
    explanation:
      'Die dritte Wurzel aus 56 beträgt etwa 3,826. Damit ist r = 1,2 fm · 3,826 ≈ 4,59 fm. Der Kernradius ist rund 28 000-mal kleiner als der Atomradius von Eisen (etwa 1,3·10⁻¹⁰ m).',
    fachwissen: FW_KH.radius,
  }),
  val({
    key: 'kh-modell-gold',
    q: 'Ein Goldatom hat den Durchmesser 2,9·10⁻¹⁰ m, sein Kern den Durchmesser 1,4·10⁻¹⁴ m. In einem Modell wird der Kern als Kugel mit 4,0 cm Durchmesser dargestellt. Wie groß muss dann der Durchmesser der Atomhülle im Modell sein? Gib das Ergebnis in m an.',
    value: 830,
    unit: 'm',
    eps: 15,
    explanation:
      'Das Verhältnis der Durchmesser beträgt 2,9·10⁻¹⁰ m / 1,4·10⁻¹⁴ m ≈ 20 700. Im Modell ergibt sich daraus 20 700 · 4,0 cm ≈ 83 000 cm ≈ 830 m. Im Modell ist der Kern also eine kleine Kugel, und die Hülle reicht rund 400 m weit nach allen Seiten.',
    fachwissen: FW_KH.massstab,
  }),
  val({
    key: 'kh-dichte-kernmaterie',
    q: 'Kernmaterie hat die Dichte 2,3·10¹⁷ kg/m³. Wie groß wäre die Masse eines Würfels aus Kernmaterie mit dem Volumen 1,0 cm³? Gib das Ergebnis in Millionen Tonnen an (1 Mio. t = 10⁹ kg).',
    value: 230,
    unit: 'Mio. t',
    eps: 3,
    explanation:
      'Das Volumen beträgt 1,0 cm³ = 10⁻⁶ m³. Es folgt m = ρ·V = 2,3·10¹⁷ kg/m³ · 10⁻⁶ m³ = 2,3·10¹¹ kg. Das sind 230 Millionen Tonnen. Die enorme Dichte entsteht, weil fast die gesamte Masse des Atoms in einem winzigen Volumen konzentriert ist.',
    fachwissen: FW_KH.dichte,
  }),
  val({
    key: 'kh-coulomb-protonen',
    q: 'Zwei Protonen (Ladung je 1,602·10⁻¹⁹ C) haben im Kern den Abstand 1,5 fm (1 fm = 10⁻¹⁵ m). Mit k = 8,99·10⁹ Vm/(As): Wie groß ist die elektrische Abstoßungskraft zwischen ihnen? Gib das Ergebnis in N an.',
    value: 103,
    unit: 'N',
    eps: 2,
    explanation:
      'Es gilt F = k·e²/r² = 8,99·10⁹ Vm/(As) · (1,602·10⁻¹⁹ C)² / (1,5·10⁻¹⁵ m)² ≈ 2,31·10⁻²⁸ / 2,25·10⁻³⁰ N ≈ 103 N. Zwischen zwei Protonen wirkt damit auf dem Raum von wenigen Femtometern eine Kraft von etwa dem Gewicht eines Zehn-Kilogramm-Gegenstands.',
    fachwissen: FW_KH.coulomb,
  }),
  mc({
    key: 'kh-zusammenhalt',
    q: 'Die Protonen im Atomkern stoßen sich elektrisch ab. Warum fliegt der Kern trotzdem nicht auseinander?',
    correct: 'Eine anziehende Kernkraft zwischen den Nukleonen überwiegt auf kurze Distanz.',
    wrong: [
      'Die Neutronen im Kern tragen negative Ladung und heben die Abstoßung der Protonen auf.',
      'Die Gravitation zwischen den Protonen überwiegt die elektrische Abstoßung im Kern.',
      'Die Hüllenelektronen ziehen die Protonen im Kern von außen zusammen und halten sie.',
    ],
    explanation:
      'Zwischen allen Nukleonen wirkt die starke Kernkraft. Sie ist anziehend und bei Abständen von einigen Femtometern deutlich größer als die Coulomb-Abstoßung, nimmt aber bei größeren Abständen sehr schnell ab. Die Gravitation ist im Kern viel zu klein, und Neutronen sind elektrisch neutral.',
    fachwissen: FW_KH.zusammenhalt,
  }),
  multi({
    key: 'kh-kernkraft-eigenschaften',
    q: 'Welche Aussagen über die Kernkraft zwischen Nukleonen treffen zu?',
    correct: [
      'Sie wirkt nur über Abstände von einigen Femtometern.',
      'Sie wirkt zwischen Protonen und Neutronen in ähnlicher Weise.',
      'Bei Abständen von etwa 1 bis 2 fm ist sie stärker als die Coulomb-Kraft.',
    ],
    wrong: [
      'Sie nimmt wie die Coulomb-Kraft mit 1/r² ab und reicht unbegrenzt weit.',
      'Sie wirkt ausschließlich zwischen elektrisch geladenen Teilchen.',
      'Sie ist für die Bindung der Hüllenelektronen an den Kern verantwortlich.',
    ],
    explanation:
      'Die Kernkraft hat nur eine Reichweite von wenigen Femtometern, ist dort aber stärker als die elektrische Abstoßung der Protonen. Sie wirkt zwischen Proton und Proton, Proton und Neutron sowie Neutron und Neutron ähnlich. Die Elektronen der Hülle werden dagegen durch die Coulomb-Kraft gebunden.',
    fachwissen: FW_KH.kernkraft,
  }),
  pairs({
    key: 'kh-zahlen-zuordnung',
    q: 'Ordne jeder Größe der Kernbeschreibung ihre Bedeutung zu.',
    pairs: [
      ['Kernladungszahl Z', 'Zahl der Protonen im Kern'],
      ['Neutronenzahl N', 'Zahl der Neutronen im Kern'],
      ['Nukleonenzahl A', 'Summe aus Protonen- und Neutronenzahl'],
      ['Stelle von Z im Nuklidsymbol', 'unten links vor dem Elementsymbol'],
    ],
    extra: 'Zahl der Elektronen im Atomkern',
    explanation:
      'Z legt fest, um welches Element es sich handelt, und steht unten links vor dem Elementsymbol. N ist die Zahl der Neutronen, A = Z + N steht oben links. Im Atomkern gibt es keine Elektronen, sie befinden sich in der Hülle.',
    fachwissen: FW_KH.schreibweise,
  }),
  mc({
    key: 'kh-isotope-def',
    q: 'C-12, C-13 und C-14 sind Isotope des Kohlenstoffs. Was ist ihnen gemeinsam, und worin unterscheiden sie sich?',
    correct: 'Gleich viele Protonen, aber verschieden viele Neutronen im Kern.',
    wrong: [
      'Gleich viele Neutronen, aber verschieden viele Protonen im Kern.',
      'Gleich viele Nukleonen, aber verschieden viele Protonen im Kern.',
      'Gleich viele Protonen, aber verschieden viele Hüllenelektronen.',
    ],
    explanation:
      'Alle drei Nuklide haben Z = 6 Protonen und sind deshalb Kohlenstoff. Die Neutronenzahlen 6, 7 und 8 führen zu den Massenzahlen 12, 13 und 14. Die Elektronenhülle eines neutralen Atoms ist bei allen gleich, deshalb verhalten sich die Isotope chemisch gleich.',
    fachwissen: FW_KH.huelle,
  }),
  multi({
    key: 'kh-isotopenpaare',
    q: 'Welche der folgenden Nuklidpaare sind Isotope voneinander?',
    correct: ['Cu-63 und Cu-65', 'H-1 und H-3', 'U-235 und U-238'],
    wrong: ['C-14 und N-14', 'Ar-40 und Ca-40', 'Na-23 und Mg-24'],
    explanation:
      'Isotope haben dieselbe Protonenzahl und damit dasselbe Element, aber verschiedene Massenzahlen. C-14 und N-14 sowie Ar-40 und Ca-40 haben gleiche Massenzahlen (Isobare), aber verschiedene Elemente. Na-23 und Mg-24 sind verschiedene Elemente mit gleicher Neutronenzahl 12 (Isotone).',
    fachwissen: FW_KH.nuklide,
  }),
  numline({
    key: 'kh-groessenordnung-achse',
    q: 'Platziere auf der Achse für den Zehnerlogarithmus des Durchmessers (Länge in m) die vier Objekte: Proton (etwa 1,7·10⁻¹⁵ m), Urankern (etwa 1,5·10⁻¹⁴ m), Goldatom (etwa 2,9·10⁻¹⁰ m) und DNA-Doppelhelix (etwa 2·10⁻⁹ m). Gerundet auf 0,4 genau.',
    min: -16,
    max: -8,
    step: 1,
    snap: 0.1,
    tolerance: 0.4,
    labelEvery: 1,
    items: [
      { id: 'p', label: 'Proton', value: -14.8 },
      { id: 'u', label: 'U-Kern', value: -13.8 },
      { id: 'au', label: 'Au-Atom', value: -9.5 },
      { id: 'dna', label: 'DNA', value: -8.7 },
    ],
    explanation:
      'Der Zehnerlogarithmus von 1,7·10⁻¹⁵ ist etwa −14,8, von 1,5·10⁻¹⁴ etwa −13,8, von 2,9·10⁻¹⁰ etwa −9,5 und von 2·10⁻⁹ etwa −8,7. Zwischen Urankern und Atom liegen knapp vier Zehnerpotenzen, zwischen Proton und Urankern nur eine.',
    fachwissen: FW_KH.logskala,
  }),
  sort({
    key: 'kh-groessen-ranking',
    q: 'Ordne die Objekte nach ihrem Durchmesser, das größte zuerst.',
    labels: ['Heliumatom (mit Hülle)', 'Urankern', 'Heliumkern', 'Proton'],
    explanation:
      'Das Heliumatom hat einen Durchmesser von etwa 1·10⁻¹⁰ m. Der Kern von Uran-238 misst etwa 1,5·10⁻¹⁴ m, der Heliumkern nur etwa 3,8·10⁻¹⁵ m, und das einzelne Proton ist mit 2,4·10⁻¹⁵ m nach der Formel (gemessen etwa 1,7·10⁻¹⁵ m) noch kleiner. Der Kerndurchmesser wächst mit der dritten Wurzel aus der Nukleonenzahl.',
    fachwissen: FW_KH.groessen,
  }),
  cause({
    key: 'kh-neutronenueberschuss',
    q: 'Die Zusammensetzung stabiler Kerne lässt sich mit der Wirkung von Kernkraft und Coulomb-Kraft deuten. Ordne jeder Beobachtung die passende Deutung zu.',
    pairs: [
      [
        'Leichte stabile Kerne wie He-4 haben gleich viele Protonen und Neutronen.',
        'Bei kleiner Protonenzahl genügt die Kernkraft ohne Neutronenüberschuss.',
      ],
      [
        'Schwere stabile Kerne wie Pb-208 haben mehr Neutronen als Protonen.',
        'Zusätzliche Neutronen binden mit, ohne die Abstoßung zu erhöhen.',
      ],
      [
        'Oberhalb von Z = 83 gibt es praktisch keine stabilen Kerne.',
        'Die Coulomb-Abstoßung wächst stärker als die Bindung durch die Kernkraft.',
      ],
      [
        'Ein Nukleon spürt nur seine nächsten Nachbarn merklich.',
        'Die Kernkraft hat eine Reichweite von nur wenigen Femtometern.',
      ],
    ],
    extra: 'Neutronen tragen eine negative Ladung und schirmen die Protonen ab.',
    leftTitle: 'Beobachtung',
    rightTitle: 'Deutung',
    explanation:
      'Neutronen tragen zur Bindung durch die Kernkraft bei, erhöhen aber die elektrische Abstoßung nicht. Mit wachsender Protonenzahl braucht ein Kern daher überproportional viele Neutronen. Ab Z = 83 reicht auch das nicht mehr, weil die weitreichende Coulomb-Kraft über den ganzen Kern wirkt, die Kernkraft aber nur zwischen Nachbarn.',
    fachwissen: FW_KH.neutronen,
  }),
)

// ─── 4) ph-j12gk-lb4-atomhuelle: Strahlung der Atomhülle ─────────────────────

const FW_AH = {
  leuchtstoff: fw(
    'In einer Leuchtstoffröhre regen Elektronen, die durch das Gas fließen, Quecksilberatome durch Stöße an. Diese senden beim Zurückfallen in tiefere Niveaus Strahlung aus. Die Innenwand der Röhre ist mit einer Schicht überzogen.',
  ),
  stokes: fw(
    'Ein Photon der Wellenlänge λ hat die Energie E = h·c/λ, mit h·c = 1240 eV·nm bei λ in nm und E in eV. Die Gesamtenergie bleibt bei jedem Vorgang erhalten.',
  ),
  entstehung: fw(
    'Strahlung kann in der Atomhülle auf verschiedene Weise entstehen. Man unterscheidet Linienspektren und kontinuierliche Spektren.',
  ),
  roentgenUmin: fw(
    'Ein Elektron, das die Spannung U frei durchläuft, gewinnt die kinetische Energie e·U. 1 eV ist die Energie, die ein Teilchen mit der Elementarladung beim Durchlaufen von 1 V gewinnt.',
  ),
  roentgenLinie: fw(
    'Ein Photon der Wellenlänge λ hat die Energie E = h·c/λ mit h·c = 1240 eV·nm. 1 keV = 1000 eV, und 1 nm = 1000 pm.',
  ),
  laser: fw(
    'Ein Atom im angeregten Zustand kann durch ein vorbeifliegendes Photon passender Energie zur Emission angeregt werden. Wie sich das neu entstehende Photon zum auslösenden verhält, unterscheidet die stimulierte von der spontanen Emission.',
  ),
  laserAblauf: fw(
    'Ein Laser besteht aus einem aktiven Medium, einer Energiezufuhr (Pumpe) und einem Resonator aus zwei Spiegeln. Jeder Teilschritt erfüllt eine eigene Aufgabe im Entstehen des Laserlichts.',
  ),
  laserLicht: fw(
    'Laserlicht unterscheidet sich von Licht einer Glühlampe in der Ordnung der Wellenzüge. Die Eigenschaften kann man mit der gemeinsamen Herkunft der Photonen aus dem Resonator erklären.',
  ),
  phosphor: fw(
    'Nach der Anregung geht ein Atom meist innerhalb von Nanosekunden in tiefere Niveaus über. Die Lebensdauer angeregter Zustände ist nicht bei allen Niveaus gleich.',
  ),
  quellen: fw(
    'Lichtquellen unterscheiden sich in der Art, wie die Strahlung entsteht, und damit in ihrem Spektrum. Thermische Strahlung, Anregung durch Stöße und stimulierte Emission sind verschiedene Mechanismen.',
  ),
  herkunft: fw(
    'Röntgen- und Gammastrahlung sind elektromagnetische Strahlung sehr kleiner Wellenlänge. Zur Unterscheidung können Entstehung, Energie und Ladung der Photonen herangezogen werden.',
  ),
  natrium: fw(
    'Ein Photon der Wellenlänge λ hat die Energie E = h·c/λ, mit h·c = 1240 eV·nm bei λ in nm und E in eV. Die Energie des Photons ist gleich der Energie, die das Atom beim Übergang abgibt.',
  ),
  fluoreszenzSchwelle: fw(
    'Die Energie eines Photons beträgt E = h·f = h·c/λ. Ein Stoff nimmt Licht auf, indem seine Elektronen in höhere Niveaus übergehen; die Niveaus des Stoffs sind durch seinen Aufbau festgelegt.',
  ),
} as const

const atomhuelle: Topic['generate'] = mixedVariants(
  mc({
    key: 'ah-leuchtschicht',
    q: 'Das Innere einer Leuchtstoffröhre ist mit einer weißen Leuchtstoffschicht beschichtet. Welche Aufgabe hat sie?',
    correct: 'Sie nimmt UV-Strahlung auf und sendet energieärmeres, sichtbares Licht aus.',
    wrong: [
      'Sie reflektiert das UV-Licht der Quecksilberatome unverändert nach außen.',
      'Sie leitet die Elektronen von der Kathode zur Anode der Röhre weiter.',
      'Sie vergrößert die Spannung zwischen den beiden Enden der Leuchtröhre.',
    ],
    explanation:
      'Die angeregten Quecksilberatome senden hauptsächlich unsichtbares UV-Licht der Wellenlänge 254 nm aus. Der Leuchtstoff absorbiert diese Photonen und gibt einen Teil der Energie als sichtbares Licht ab. Der Rest wird in thermische Energie umgewandelt.',
    fachwissen: FW_AH.leuchtstoff,
  }),
  val({
    key: 'ah-stokes-verlust',
    q: 'Ein Leuchtstoff absorbiert ein UV-Photon der Wellenlänge 254 nm und sendet ein grünes Photon der Wellenlänge 550 nm aus. Mit h·c = 1240 eV·nm: Wie viel Energie je Photon bleibt im Leuchtstoff zurück (wird nicht als Licht abgegeben)? Gib das Ergebnis in eV an.',
    value: 2.63,
    unit: 'eV',
    eps: 0.04,
    explanation:
      'Das UV-Photon trägt 1240 eV·nm / 254 nm ≈ 4,88 eV, das grüne Photon 1240 eV·nm / 550 nm ≈ 2,25 eV. Die Differenz von etwa 2,63 eV wird im Leuchtstoff in thermische Energie umgewandelt. Fluoreszenzlicht hat deshalb immer eine größere Wellenlänge als das absorbierte Licht.',
    fachwissen: FW_AH.stokes,
  }),
  pairs({
    key: 'ah-strahlungsentstehung',
    q: 'Ordne jeder Strahlung aus der Atomhülle ihre Entstehung zu.',
    pairs: [
      ['Spektrallinie eines Gases', 'Übergang eines gebundenen Elektrons zwischen zwei Niveaus'],
      ['Röntgen-Bremsstrahlung', 'Abbremsung schneller Elektronen im Anodenmaterial'],
      ['Charakteristische Röntgenlinie', 'Elektron füllt eine Lücke in einer inneren Schale'],
      ['Fluoreszenzlicht', 'Absorption eines Photons, Emission eines energieärmeren'],
    ],
    extra: 'Zerfall eines angeregten Atomkerns unter Aussendung eines Photons',
    explanation:
      'Spektrallinien entstehen beim Wechsel eines gebundenen Elektrons auf ein tieferes Niveau. Bremsstrahlung entsteht, wenn freie Elektronen im Feld der Atomkerne abgebremst werden, sie hat ein kontinuierliches Spektrum. Charakteristische Linien treten auf, wenn ein Elektron in eine durch Stoß entstandene Lücke einer inneren Schale fällt. Der Kernzerfall gehört nicht zur Hülle.',
    fachwissen: FW_AH.entstehung,
  }),
  val({
    key: 'ah-k-schwelle-wolfram',
    q: 'Die K-Linien des Wolframs entstehen nur, wenn ein Elektron aus der innersten Schale (K-Schale) eines Wolframatoms herausgeschlagen wird. Dazu ist die Energie 69,5 keV nötig. Welche Beschleunigungsspannung muss eine Röntgenröhre mit Wolframanode mindestens haben, damit die K-Linien auftreten können? Gib das Ergebnis in kV an.',
    value: 69.5,
    unit: 'kV',
    eps: 0.1,
    explanation:
      'Ein Elektron, das die Spannung U durchläuft, hat die Energie e·U. Sie muss mindestens 69,5 keV betragen, also ist U ≥ 69,5 kV nötig. Bei kleinerer Spannung liefert die Röhre nur Bremsstrahlung und die energieärmeren L-Linien.',
    fachwissen: FW_AH.roentgenUmin,
  }),
  val({
    key: 'ah-kupfer-linie',
    q: 'Die Kα-Linie der charakteristischen Röntgenstrahlung von Kupfer hat die Wellenlänge 0,154 nm. Mit h·c = 1240 eV·nm: Wie groß ist die Energie der Photonen dieser Linie? Gib das Ergebnis in keV an.',
    value: 8.05,
    unit: 'keV',
    eps: 0.1,
    explanation:
      'Es gilt E = 1240 eV·nm / 0,154 nm ≈ 8 052 eV ≈ 8,05 keV. Diese Photonenenergie entspricht dem Energieunterschied zwischen zwei inneren Schalen des Kupferatoms und hängt nicht von der Röhrenspannung ab, solange sie zur Anregung ausreicht.',
    fachwissen: FW_AH.roentgenLinie,
  }),
  numline({
    key: 'ah-energiebilanz-achse',
    q: 'Ein Leuchtstoff absorbiert ein UV-Photon der Wellenlänge 254 nm und sendet ein grünes Photon der Wellenlänge 550 nm aus. Der Rest der Energie bleibt im Leuchtstoff zurück. Platziere auf der Energieachse (in eV) die Energie des absorbierten UV-Photons („UV“), die Energie des ausgesandten grünen Photons („grün“) und die im Leuchtstoff verbleibende Energie („Rest“). Es gilt h·c = 1240 eV·nm, die Toleranz beträgt ± 0,15 eV.',
    min: 0,
    max: 6,
    step: 1,
    snap: 0.1,
    tolerance: 0.15,
    labelEvery: 1,
    items: [
      { id: 'uv', label: 'UV', value: 4.9 },
      { id: 'gruen', label: 'grün', value: 2.3 },
      { id: 'rest', label: 'Rest', value: 2.6 },
    ],
    explanation:
      'Das UV-Photon trägt 1240 eV·nm / 254 nm ≈ 4,88 eV, das grüne Photon 1240 eV·nm / 550 nm ≈ 2,25 eV. Die Differenz von etwa 2,63 eV bleibt im Leuchtstoff zurück. Die Sollwerte sind auf 0,1 eV gerundet, die exakten Werte liegen innerhalb der Toleranz.',
    fachwissen: FW_AH.stokes,
  }),
  mc({
    key: 'ah-stimulierte-emission',
    q: 'Was geschieht bei der stimulierten Emission, auf der das Laserprinzip beruht?',
    correct: 'Ein Photon löst einen Übergang aus, das neue Photon gleicht ihm in Richtung und Phase.',
    wrong: [
      'Ein Atom sendet von selbst ein Photon aus, das in beliebiger Richtung davonfliegt.',
      'Ein Photon wird absorbiert, und das Atom sendet später ein energieärmeres Photon aus.',
      'Zwei Photonen verschmelzen zu einem Photon mit doppelter Energie im Atom.',
    ],
    explanation:
      'Trifft ein Photon passender Energie auf ein angeregtes Atom, kann es dieses zum Übergang in den tieferen Zustand zwingen. Das dabei ausgesandte Photon stimmt in Frequenz, Richtung und Phase mit dem auslösenden überein, das Licht wird verstärkt. Spontane Emission erfolgt dagegen zufällig und in beliebige Richtung.',
    fachwissen: FW_AH.laser,
  }),
  sort({
    key: 'ah-laser-ablauf',
    q: 'Ordne die Schritte bei der Entstehung von Laserlicht in einem Gaslaser in zeitlicher Reihenfolge.',
    labels: [
      'Energiezufuhr besetzt das obere Niveau stärker als das untere',
      'Ein Atom sendet spontan ein erstes Photon aus',
      'Das Photon löst stimulierte Emission bei weiteren Atomen aus',
      'Die Photonen laufen zwischen den Spiegeln hin und her und verstärken sich',
      'Ein Teil des Lichts verlässt den Laser durch den teildurchlässigen Spiegel',
    ],
    explanation:
      'Zuerst muss die Pumpe eine Besetzungsinversion herstellen. Ein spontan ausgesandtes Photon löst dann in anderen angeregten Atomen stimulierte Emission aus. Im Resonator wird die Lawine durch Reflexion an den Spiegeln verstärkt, ein kleiner Teil verlässt den Laser als Strahl.',
    fachwissen: FW_AH.laserAblauf,
  }),
  multi({
    key: 'ah-laser-eigenschaften',
    q: 'Welche Aussagen über das Licht eines Lasers treffen zu?',
    correct: [
      'Die Photonen haben nahezu dieselbe Wellenlänge.',
      'Die Wellenzüge schwingen in fester Phasenbeziehung zueinander.',
      'Der Strahl hat nur eine sehr kleine Divergenz.',
    ],
    wrong: [
      'Die Photonen haben alle Farben des sichtbaren Spektrums.',
      'Der Strahl breitet sich wie eine Kugelwelle in alle Richtungen aus.',
      'Die Photonen werden von Atomen unabhängig voneinander und zufällig ausgesandt.',
    ],
    explanation:
      'Stimulierte Emission liefert Photonen gleicher Frequenz, Richtung und Phase. Das Laserlicht ist daher monochromatisch, kohärent und stark gebündelt. Das Licht einer Glühlampe entsteht dagegen durch unabhängige, spontane Emission vieler Atome.',
    fachwissen: FW_AH.laserLicht,
  }),
  mc({
    key: 'ah-nachleuchten',
    q: 'Ein Leuchtstoff leuchtet nach dem Abschalten der Beleuchtung noch minutenlang nach. Was ist die wesentliche Ursache dafür?',
    correct: 'Angeregte Elektronen befinden sich in einem metastabilen Zustand mit langer Lebensdauer.',
    wrong: [
      'Der Stoff speichert Photonen wie in einem Behälter und gibt sie nach und nach wieder ab.',
      'Die Atome werden durch die Beleuchtung radioaktiv und senden dauerhaft Strahlung aus.',
      'Die Photonen kreisen im Kristall hin und her und werden nur langsam wieder frei.',
    ],
    explanation:
      'Bei diesem Nachleuchten (Phosphoreszenz) fällt das Elektron nicht sofort in den Grundzustand zurück, sondern bleibt in einem metastabilen Niveau. Der Übergang von dort ist stark behindert und erfolgt zufällig über Sekunden oder Stunden verteilt. Fluoreszenz endet dagegen praktisch mit der Anregung.',
    fachwissen: FW_AH.phosphor,
  }),
  cause({
    key: 'ah-lichtquellen',
    q: 'Verschiedene Lichtquellen senden Strahlung aus der Atomhülle aus. Ordne jeder Lichtquelle die Entstehung ihres Lichts zu.',
    pairs: [
      ['Glühlampe', 'Wärmestrahlung des heißen Drahts mit kontinuierlichem Spektrum'],
      ['Neonlampe', 'Elektronenstöße regen Gasatome an, sie senden einzelne Linien aus'],
      ['Laserpointer', 'stimulierte Emission, Photonen gleicher Wellenlänge und Phase'],
      ['Leuchtfarbe unter UV-Lampe', 'Absorption von UV-Photonen, Emission energieärmerer Photonen'],
    ],
    extra: 'Kernzerfälle im Leuchtmittel setzen sichtbares Licht frei',
    leftTitle: 'Lichtquelle',
    rightTitle: 'Entstehung des Lichts',
    explanation:
      'Ein heißer Festkörper strahlt ein kontinuierliches Spektrum aus, weil sich viele Atome gegenseitig beeinflussen. In einer Gasentladung regen Elektronen einzelne Atome an, die Linien aussenden. Der Laser nutzt stimulierte Emission, und die Leuchtfarbe wandelt UV-Licht in energieärmeres sichtbares Licht um. Kernzerfälle sind an keiner dieser Lichtquellen beteiligt.',
    fachwissen: FW_AH.quellen,
  }),
  multi({
    key: 'ah-roentgen-gamma',
    q: 'Röntgen- und Gammastrahlung sind beide energiereiche elektromagnetische Strahlung. Welche Aussagen zu ihrer Unterscheidung treffen zu?',
    correct: [
      'Röntgenstrahlung entsteht durch Vorgänge in der Atomhülle oder durch Abbremsen von Elektronen.',
      'Gammastrahlung wird beim Übergang eines Atomkerns in einen tieferen Zustand ausgesandt.',
      'Die Energiebereiche beider Strahlungsarten können sich überschneiden.',
    ],
    wrong: [
      'Gammastrahlung hat grundsätzlich eine größere Wellenlänge als Röntgenstrahlung.',
      'Röntgenstrahlung besteht aus geladenen Teilchen, Gammastrahlung nicht.',
      'Man erkennt die Art der Strahlung eindeutig an der Wellenlänge allein.',
    ],
    explanation:
      'Die Einteilung richtet sich nach der Herkunft: Hülle und Elektronenbremsung bei Röntgenstrahlung, Kernübergänge bei Gammastrahlung. Beide sind Photonen ohne Ladung. Weil harte Röntgenstrahlung und weiche Gammastrahlung ähnliche Energien haben können, entscheidet die Entstehung, nicht der Energiebereich.',
    fachwissen: FW_AH.herkunft,
  }),
  val({
    key: 'ah-natrium-linie',
    q: 'Die gelbe Linie einer Natriumdampflampe hat die Wellenlänge 589 nm. Mit h·c = 1240 eV·nm: Welchem Energieabstand zwischen zwei Niveaus des Natriumatoms entspricht diese Linie? Gib das Ergebnis in eV an.',
    value: 2.1,
    unit: 'eV',
    eps: 0.03,
    explanation:
      'Das ausgesandte Photon trägt E = 1240 eV·nm / 589 nm ≈ 2,105 eV. Genau diese Energie gibt das Natriumatom beim Übergang in das tiefere Niveau ab, der Abstand der beiden Niveaus beträgt also etwa 2,1 eV.',
    fachwissen: FW_AH.natrium,
  }),
  mc({
    key: 'ah-uv-farbe-rot',
    q: 'Eine fluoreszierende Farbe leuchtet unter UV-Licht grün, bleibt aber unter rotem Licht gleicher Intensität dunkel. Wie erklärt man das?',
    correct: 'Rote Photonen sind zu energiearm, um den Farbstoff anzuregen.',
    wrong: [
      'Rotes Licht wird vom Farbstoff vollständig reflektiert.',
      'Rotes Licht hat eine zu große Frequenz für den Farbstoff.',
      'Rote Photonen können nur Atomkerne anregen, nicht die Hülle.',
    ],
    explanation:
      'Zur Anregung muss die Photonenenergie mindestens dem Abstand zwischen den erlaubten Niveaus des Farbstoffs entsprechen. UV-Photonen haben diese Energie, rote Photonen mit größerer Wellenlänge haben weniger. Auch eine höhere Intensität würde daran nichts ändern, denn sie erhöht nur die Zahl, nicht die Energie der Photonen.',
    fachwissen: FW_AH.fluoreszenzSchwelle,
  }),
)

// ─── 5) ph-j12gk-lb4-zerfall: Zerfallsgesetz und Aktivität ───────────────────

const FW_ZF = {
  gesetz: fw(
    'Die Zahl der noch nicht zerfallenen Kerne nimmt nach dem Zerfallsgesetz N(t) = N₀·e^(−λ·t) ab. Gleichwertig gilt N(t) = N₀·(½)^(t/T) mit der Halbwertszeit T und dem Zusammenhang λ = ln 2 / T, wobei ln 2 ≈ 0,693 ist.',
  ),
  aktivitaet: fw(
    'Die Aktivität A ist die Zahl der Zerfälle pro Zeit: A = λ·N mit der Einheit 1 Bq = 1/s. Sie nimmt wie N exponentiell ab, A(t) = A₀·e^(−λ·t).',
  ),
  teilchenzahl: fw(
    'Aus der Aktivität und der Zerfallskonstanten erhält man die Zahl der Kerne: N = A/λ. Ein Jahr hat etwa 3,156·10⁷ s, und λ = ln 2 / T muss in 1/s eingesetzt werden.',
  ),
  diagramm: fw(
    'Im N-t-Diagramm nimmt N in gleichen Zeitabschnitten um denselben Faktor ab. Die Kurve verläuft daher anfangs steil und flacht dann ab, ohne die Zeitachse zu erreichen.',
  ),
  zufall: fw(
    'Die Halbwertszeit eines Nuklids bestimmt man an Proben mit sehr vielen Kernen, zum Beispiel mit einem Zählrohr über längere Zeit. Sie ist für jedes Nuklid ein fester, gemessener Wert.',
  ),
  eigenschaft: fw(
    'Die Aktivität einer Probe folgt aus Zerfallskonstante und Kernzahl. Mit T = ln 2 / λ lassen sich Zerfallskonstante und Halbwertszeit ineinander umrechnen.',
  ),
  darstellung: fw(
    'Der Zerfall folgt N(t) = N₀·e^(−λ·t). Eine lineare Funktion y = m·x + b hat als Graph eine Gerade mit konstanter Steigung m; aus ihr lassen sich Steigung und Achsenabschnitt direkt ablesen.',
  ),
  aussagen: fw(
    'Die Aktivität ist eine Größe zur Beschreibung radioaktiver Proben. Man bestimmt sie zum Beispiel mit einem Zählrohr aus den registrierten Impulsen in einem Zeitabschnitt.',
  ),
  groessen: fw(
    'Zum Zerfallsgesetz gehören vier Größen: N, λ, A und T. Jede hat ihre eigene Einheit und Bedeutung, die miteinander über A = λ·N und T = ln 2 / λ verknüpft sind.',
  ),
  ranking: fw(
    'Die Aktivität einer Probe ist A = λ·N mit der Zerfallskonstanten λ = ln 2 / T. Für einen Vergleich müssen die Halbwertszeiten in derselben Einheit stehen.',
  ),
} as const

const zerfall: Topic['generate'] = mixedVariants(
  val({
    key: 'zf-lambda-radon',
    q: 'Das Radonisotop Rn-222 hat die Halbwertszeit 3,82 Tage. Berechne seine Zerfallskonstante mit ln 2 = 0,693. Gib das Ergebnis in 1/d an.',
    value: 0.181,
    unit: '1/d',
    eps: 0.002,
    explanation:
      'Aus T = ln 2 / λ folgt λ = ln 2 / T = 0,693 / 3,82 d ≈ 0,181 1/d. Das bedeutet: In einem sehr kurzen Zeitabschnitt zerfällt der Bruchteil 0,181 je Tag der vorhandenen Kerne. Über einen ganzen Tag sind es wegen der abnehmenden Kernzahl etwa 16,6 %.',
    fachwissen: FW_ZF.gesetz,
  }),
  val({
    key: 'zf-anteil-kobalt',
    q: 'Eine Kobalt-60-Quelle (Halbwertszeit 5,27 Jahre) wird für Materialprüfungen verwendet. Wie viel Prozent der anfangs vorhandenen Co-60-Kerne sind nach 12 Jahren noch nicht zerfallen? Gib das Ergebnis in Prozent an.',
    value: 20.6,
    unit: '%',
    eps: 0.3,
    explanation:
      'Es sind 12 a / 5,27 a ≈ 2,28 Halbwertszeiten vergangen. Der Anteil beträgt (½)^2,28 ≈ 0,206, also 20,6 %. Nach genau zwei Halbwertszeiten wären es 25 %, nach drei 12,5 %, das Ergebnis muss dazwischen liegen.',
    fachwissen: FW_ZF.gesetz,
  }),
  val({
    key: 'zf-zeit-strontium',
    q: 'Strontium-90 hat die Halbwertszeit 28,8 Jahre. Nach welcher Zeit ist die Aktivität einer Probe auf ein Hundertstel (1 %) der Anfangsaktivität gesunken? Verwende ln 2 = 0,693 und ln 100 = 4,605. Gib das Ergebnis in Jahren an.',
    value: 191,
    unit: 'Jahre',
    eps: 1.5,
    explanation:
      'Aus (½)^(t/T) = 0,01 folgt t/T = ln 100 / ln 2 = 4,605 / 0,693 ≈ 6,64. Damit ist t = 6,64 · 28,8 a ≈ 191 a. Nach sechs Halbwertszeiten wären es noch 1,6 %, nach sieben 0,8 %, das Ergebnis liegt dazwischen.',
    fachwissen: FW_ZF.gesetz,
  }),
  val({
    key: 'zf-aktivitaet-zeit',
    q: 'Ein Präparat hat zu Beginn die Aktivität 5,0 MBq. Seine Zerfallskonstante beträgt 0,10 1/h. Welche Aktivität hat es nach 8,0 Stunden (e^(−0,8) = 0,449)? Gib das Ergebnis in MBq an.',
    value: 2.25,
    unit: 'MBq',
    eps: 0.03,
    explanation:
      'Es gilt A(t) = A₀·e^(−λ·t) = 5,0 MBq · e^(−0,10 · 8,0) = 5,0 MBq · 0,449 ≈ 2,25 MBq. Die Halbwertszeit des Präparats beträgt ln 2 / 0,10 1/h ≈ 6,9 h, nach 8 h sind es also etwas weniger als die Hälfte.',
    fachwissen: FW_ZF.aktivitaet,
  }),
  val({
    key: 'zf-kernzahl-americium',
    q: 'Eine Americium-241-Quelle hat die Aktivität 35 kBq und die Halbwertszeit 432 Jahre (1 Jahr = 3,156·10⁷ s, ln 2 = 0,693). Wie viele Am-241-Kerne enthält sie? Gib das Ergebnis in Einheiten von 10¹⁴ an.',
    value: 6.89,
    unit: '10¹⁴',
    eps: 0.1,
    explanation:
      'Die Halbwertszeit beträgt 432 · 3,156·10⁷ s ≈ 1,363·10¹⁰ s, damit ist λ = 0,693 / 1,363·10¹⁰ s ≈ 5,08·10⁻¹¹ 1/s. Es folgt N = A/λ = 35 000 1/s / 5,08·10⁻¹¹ 1/s ≈ 6,9·10¹⁴. Wer die Halbwertszeit nicht in Sekunden umrechnet, erhält einen falschen Wert.',
    fachwissen: FW_ZF.teilchenzahl,
  }),
  click({
    key: 'zf-diagramm-n-t',
    q: 'Eine Probe enthält anfangs 16 Millionen Kerne eines Nuklids. Das Diagramm zeigt Messpunkte der Zahl N der noch nicht zerfallenen Kerne (waagerechte Achse: Zeit t in Tagen, senkrechte Achse: N in Millionen). Markiere den Punkt, der zur Zeit t = 6 d gehört.',
    targets: [[6, 2]],
    xMax: 10,
    yMin: 0,
    yMax: 16,
    markers: [
      [0, 16],
      [2, 8],
      [4, 4],
    ],
    solution: 'Punkt (6 | 2)',
    explanation:
      'Die Messpunkte zeigen, dass N alle 2 Tage auf die Hälfte sinkt: 16, 8, 4. Der nächste Punkt gehört zu t = 6 d mit N = 2 Millionen. Die Kurve nähert sich der Zeitachse immer weiter, erreicht sie aber nie.',
    fachwissen: FW_ZF.diagramm,
    instruction: 'Tippe den gesuchten Punkt im Diagramm an:',
  }),
  mc({
    key: 'zf-einzelner-kern',
    q: 'Die Halbwertszeit eines Nuklids ist bekannt. Was lässt sich damit über den Zerfall eines einzelnen Kerns aussagen?',
    correct: 'Man kann nur eine Zerfallswahrscheinlichkeit je Zeit angeben.',
    wrong: [
      'Er zerfällt genau nach Ablauf einer Halbwertszeit.',
      'Er zerfällt sicher in der zweiten Hälfte der Halbwertszeit.',
      'Er zerfällt nach der Zeit genau, die seiner Lebensdauer entspricht.',
    ],
    explanation:
      'Der Zerfall eines einzelnen Kerns ist zufällig, er kann sofort oder erst nach sehr langer Zeit erfolgen. Die Halbwertszeit sagt nur, dass er mit der Wahrscheinlichkeit 50 % innerhalb dieser Zeit zerfällt. Erst bei sehr vielen Kernen ergibt sich ein verlässlicher Verlauf.',
    fachwissen: FW_ZF.zufall,
  }),
  mc({
    key: 'zf-lambda-bedingungen',
    q: 'Wovon hängt die Zerfallskonstante eines radioaktiven Nuklids ab?',
    correct: 'Nur vom Nuklid selbst; äußere Bedingungen ändern sie praktisch nicht.',
    wrong: [
      'Von der Temperatur, bei Erwärmung zerfällt es schneller.',
      'Vom äußeren Druck, hoher Druck bremst den Zerfall.',
      'Von der chemischen Verbindung, in der die Atome gebunden sind.',
    ],
    explanation:
      'Der Zerfall wird durch Vorgänge im Kern bestimmt, die von Temperatur, Druck oder chemischer Bindung praktisch nicht beeinflusst werden. Deshalb sind Halbwertszeiten feste Kenngrößen und lassen sich zur Altersbestimmung nutzen.',
    fachwissen: FW_ZF.eigenschaft,
  }),
  mc({
    key: 'zf-gerade-darstellung',
    q: 'Man trägt Messwerte der Kernzahl N einer zerfallenden Probe gegen die Zeit t auf. Mit welcher Auftragung erhält man eine Gerade?',
    correct: 'ln N über der Zeit t.',
    wrong: ['N über der Zeit t.', 'N über dem Kehrwert 1/t der Zeit.', 'N² über der Zeit t.'],
    explanation:
      'Aus N = N₀·e^(−λ·t) folgt ln N = ln N₀ − λ·t. Das ist eine lineare Funktion von t mit der Steigung −λ. Aus der Geraden kann man λ und damit die Halbwertszeit direkt ablesen.',
    fachwissen: FW_ZF.darstellung,
  }),
  multi({
    key: 'zf-aktivitaet-aussagen',
    q: 'Welche Aussagen über die Aktivität einer radioaktiven Probe treffen zu?',
    correct: [
      'Sie wird in Becquerel angegeben, 1 Bq ist ein Zerfall pro Sekunde.',
      'Sie ist proportional zur Zahl der noch vorhandenen Kerne.',
      'Sie nimmt wie die Kernzahl exponentiell mit der Zeit ab.',
    ],
    wrong: [
      'Sie gibt die Energie an, die ein Körper aus der Strahlung aufnimmt.',
      'Sie bleibt konstant, solange noch radioaktive Kerne vorhanden sind.',
      'Sie hängt vom Material des Gefäßes ab, in dem die Probe liegt.',
    ],
    explanation:
      'Die Aktivität A = λ·N zählt Zerfälle pro Sekunde und fällt wie N exponentiell ab. Mit aufgenommener Energie hat sie nichts zu tun, das wäre eine Dosisgröße. Das Gefäß verändert die Zerfallsrate nicht.',
    fachwissen: FW_ZF.aussagen,
  }),
  pairs({
    key: 'zf-groessen-zuordnung',
    q: 'Ordne jeder Größe des Zerfallsgesetzes ihre Bedeutung zu.',
    pairs: [
      ['Kernzahl N(t)', 'noch nicht zerfallene Kerne zur Zeit t'],
      ['Zerfallskonstante λ', 'Zerfallswahrscheinlichkeit je Kern und Zeit, Einheit 1/s'],
      ['Aktivität A', 'Zahl der Zerfälle pro Zeit, Einheit Becquerel'],
      ['Halbwertszeit T', 'Zeit, nach der N auf die Hälfte gesunken ist'],
    ],
    extra: 'Energie, die bei einem einzelnen Zerfall frei wird',
    explanation:
      'N(t) zählt die noch vorhandenen Kerne, λ ist die Wahrscheinlichkeit pro Zeit für den Zerfall eines Kerns, A = λ·N die Zahl der Zerfälle pro Sekunde und T die Zeit bis zur Halbierung. Die Energie je Zerfall ist keine Größe des Zerfallsgesetzes.',
    fachwissen: FW_ZF.groessen,
  }),
  sort({
    key: 'zf-aktivitaet-ranking',
    q: 'Vier Proben enthalten jeweils gleich viele Kerne verschiedener Nuklide mit den angegebenen Halbwertszeiten. Ordne die Proben nach ihrer Anfangsaktivität, die größte zuerst.',
    labels: ['Halbwertszeit 1 Stunde', 'Halbwertszeit 1 Tag', 'Halbwertszeit 1 Jahr', 'Halbwertszeit 1 000 Jahre'],
    explanation:
      'Bei gleicher Kernzahl ist A = λ·N = (ln 2 / T)·N: Je kürzer die Halbwertszeit, desto größer die Aktivität. Die Probe mit der Halbwertszeit von einer Stunde hat etwa 24-mal die Aktivität der Tagesprobe. Kurzlebige Nuklide sind stark aktiv, aber nur kurz.',
    fachwissen: FW_ZF.ranking,
  }),
  cause({
    key: 'zf-aenderung-wirkung',
    q: 'Eine Probe oder ein Nuklid wird verändert. Ordne jeder Änderung die Wirkung zu.',
    pairs: [
      ['Die Zahl N der Kerne wird verdoppelt (gleiches Nuklid).', 'Die Aktivität wird doppelt so groß.'],
      ['Die Probe wird auf 1 000 °C erhitzt.', 'Die Aktivität bleibt unverändert.'],
      ['Ein anderes Nuklid hat die doppelte Halbwertszeit.', 'Seine Zerfallskonstante ist halb so groß.'],
      ['Es vergehen drei Halbwertszeiten.', 'Die Aktivität ist auf ein Achtel gesunken.'],
    ],
    extra: 'Die Aktivität nimmt gleichmäßig mit der Zeit ab.',
    leftTitle: 'Änderung',
    rightTitle: 'Wirkung',
    explanation:
      'A = λ·N ist proportional zu N, daher verdoppelt sich die Aktivität mit der Kernzahl. Temperatur beeinflusst den Kernzerfall nicht. Wegen T = ln 2 / λ halbiert sich λ bei doppelter Halbwertszeit, und nach drei Halbwertszeiten sind noch (½)³ = ⅛ übrig. Der Verlauf ist exponentiell, nicht linear.',
    fachwissen: FW_ZF.eigenschaft,
  }),
)

// ─── 6) ph-j12gk-lb4-halbwert: Halbwertszeit und Datierung ───────────────────

const FW_HW = {
  bestimmen: fw(
    'Die Halbwertszeit T ist die Zeit, in der sich die Zahl der Kerne und damit auch die Aktivität halbiert. Aus einer Messreihe bestimmt man sie, indem man die Zeitspanne zwischen einem Wert und seiner Hälfte ermittelt.',
  ),
  logarithmus: fw(
    'Aus N/N₀ = (½)^(t/T) folgt mit dem Logarithmus t = T · ln(N₀/N) / ln 2 bzw. T = t · ln 2 / ln(N₀/N). Dabei ist ln 2 ≈ 0,693.',
  ),
  datierung: fw(
    'Zwischen Anteil und Alter gilt N/N₀ = (½)^(t/T), nach t aufgelöst t = T · ln(N₀/N) / ln 2. Mit der Halbwertszeit eines Nuklids lässt sich so die seit dem Beginn der Messung vergangene Zeit bestimmen.',
  ),
  kohlenstoff: fw(
    'Lebende Organismen nehmen über Nahrung und Atmung ständig Kohlenstoff auf, darunter in festem Verhältnis das radioaktive Isotop C-14. Die spezifische Aktivität (Aktivität je Masse Kohlenstoff) ist daher aus lebendem Material bekannt.',
  ),
  groessenordnung: fw(
    'Halbwertszeiten reichen von Bruchteilen von Sekunden bis zu Milliarden von Jahren. Zum Vergleich von Größenordnungen eignet sich der Zehnerlogarithmus der Zeit, hier in Jahren.',
  ),
  ablauf: fw(
    'Eine Halbwertszeitmessung braucht eine Messung des Untergrunds, Messungen in festen Zeitabständen und eine Auswertung der bereinigten Werte. Die Reihenfolge der Schritte ergibt sich daraus, was jeweils vorher bekannt sein muss.',
  ),
  anteil: fw(
    'Nach jeder Halbwertszeit sinkt die Kernzahl auf die Hälfte des Werts zu Beginn dieses Zeitabschnitts. Nach n Halbwertszeiten beträgt der Anteil (½)ⁿ.',
  ),
  statistik: fw(
    'Das Zerfallsgesetz N(t) = N₀·(½)^(t/T) wird an Proben mit sehr vielen Kernen bestätigt. Jeder Kern zerfällt unabhängig von den anderen.',
  ),
  grenze: fw(
    'Der noch vorhandene Anteil eines Nuklids beträgt nach n Halbwertszeiten (½)ⁿ. Die Altersbestimmung vergleicht diesen Anteil mit dem Anfangswert.',
  ),
  c14aussagen: fw(
    'C-14 ist ein radioaktives Isotop des Kohlenstoffs mit der Halbwertszeit 5 730 Jahre. Seine Häufigkeit in der Umwelt und in Lebewesen ergibt sich aus dem Zusammenspiel mehrerer Prozesse.',
  ),
  deutung: fw(
    'Aus der Form einer Messreihe schließt man auf das Zerfallsgesetz und auf die Eigenschaften des Nuklids. Messreihen verschiedener Proben lassen sich miteinander vergleichen.',
  ),
} as const

const halbwert: Topic['generate'] = mixedVariants(
  val({
    key: 'hw-aktivitaet-drittel',
    q: 'Die Aktivität eines Präparats sinkt von 800 Bq auf 100 Bq in 9,0 Stunden. Berechne die Halbwertszeit des Nuklids. Gib das Ergebnis in Stunden an.',
    value: 3,
    unit: 'h',
    eps: 0.05,
    explanation:
      'Von 800 Bq auf 100 Bq ist die Aktivität auf ein Achtel gesunken. Das sind 3 Halbwertszeiten, denn (½)³ = ⅛. Damit gilt 3·T = 9,0 h und T = 3,0 h.',
    fachwissen: FW_HW.bestimmen,
  }),
  click({
    key: 'hw-diagramm-halbierung',
    q: 'Das Diagramm zeigt die Nettozählrate eines Präparats (waagerechte Achse: Zeit in Minuten, senkrechte Achse: Nettozählrate in Einheiten von 100 Impulsen pro Minute). Markiere den Messpunkt, bei dem die Zählrate zum ersten Mal auf die Hälfte des Anfangswerts gesunken ist.',
    targets: [[4, 8]],
    xMax: 10,
    yMin: 0,
    yMax: 16,
    markers: [
      [0, 16],
      [2, 11],
      [4, 8],
      [6, 6],
      [8, 4],
    ],
    solution: 'Punkt (4 | 8)',
    explanation:
      'Der Anfangswert beträgt 16 Einheiten, die Hälfte also 8 Einheiten. Sie wird bei t = 4 min erreicht, die Halbwertszeit ist daher 4 min. Bei t = 8 min ist die Zählrate auf 4 Einheiten gesunken, also auf ein Viertel, das passt zu zwei Halbwertszeiten.',
    fachwissen: FW_HW.bestimmen,
    instruction: 'Tippe den gesuchten Messpunkt an:',
  }),
  val({
    key: 'hw-nichtganzzahlig',
    q: 'Die Aktivität einer Probe sinkt von 6 400 Bq auf 1 800 Bq in 15 Minuten. Berechne die Halbwertszeit mit ln 2 = 0,693 und ln(6 400/1 800) = 1,268. Gib das Ergebnis in Minuten an.',
    value: 8.2,
    unit: 'min',
    eps: 0.1,
    explanation:
      'Das Verhältnis N₀/N = 6 400/1 800 ≈ 3,56 liegt zwischen 2 (eine Halbwertszeit) und 4 (zwei Halbwertszeiten). Aus T = t · ln 2 / ln(N₀/N) = 15 min · 0,693 / 1,268 ≈ 8,2 min erhält man die Halbwertszeit. Das passt: 15 min sind etwa 1,83 Halbwertszeiten.',
    fachwissen: FW_HW.logarithmus,
  }),
  val({
    key: 'hw-c14-balken',
    q: 'In einem Holzbalken aus einer Ausgrabung beträgt der Anteil des Kohlenstoffisotops C-14 noch 40 % des Werts in lebendem Holz. Die Halbwertszeit von C-14 beträgt 5 730 Jahre (ln 2 = 0,693, ln 2,5 = 0,916). Wie alt ist das Holz? Gib das Ergebnis in Jahren an.',
    value: 7570,
    unit: 'Jahre',
    eps: 40,
    explanation:
      'Aus 0,40 = (½)^(t/T) folgt t = T · ln(1/0,40) / ln 2 = 5 730 a · 0,916 / 0,693 ≈ 7 570 a. Das Ergebnis liegt zwischen einer und zwei Halbwertszeiten, wie es für einen Anteil zwischen 50 % und 25 % sein muss.',
    fachwissen: FW_HW.datierung,
  }),
  val({
    key: 'hw-c14-holzkohle',
    q: 'Aus lebendem Material kennt man die C-14-Aktivität 0,230 Bq je Gramm Kohlenstoff. Eine Holzkohleprobe mit 20 g Kohlenstoff zeigt die Aktivität 0,575 Bq. Wie alt ist die Probe bei der Halbwertszeit 5 730 Jahre? Gib das Ergebnis in Jahren an.',
    value: 17190,
    unit: 'Jahre',
    eps: 30,
    explanation:
      'Lebendes Material mit 20 g Kohlenstoff hätte die Aktivität 20 · 0,230 Bq = 4,60 Bq. Gemessen werden 0,575 Bq, das ist ein Achtel. Es sind drei Halbwertszeiten vergangen: t = 3 · 5 730 a = 17 190 a.',
    fachwissen: FW_HW.kohlenstoff,
  }),
  numline({
    key: 'hw-halbwertszeiten-achse',
    q: 'Platziere auf der Achse für den Zehnerlogarithmus der Halbwertszeit (in Jahren) die vier Nuklide: Iod-131 (8,0 Tage), Caesium-137 (30 Jahre), Kohlenstoff-14 (5 730 Jahre) und Uran-238 (4,5·10⁹ Jahre). Gerundet auf 0,4 genau.',
    min: -2,
    max: 10,
    step: 2,
    snap: 0.1,
    tolerance: 0.4,
    labelEvery: 2,
    items: [
      { id: 'i131', label: 'I-131', value: -1.7 },
      { id: 'cs137', label: 'Cs-137', value: 1.5 },
      { id: 'c14', label: 'C-14', value: 3.8 },
      { id: 'u238', label: 'U-238', value: 9.7 },
    ],
    explanation:
      '8,0 Tage sind etwa 0,022 Jahre, der Zehnerlogarithmus beträgt −1,7. Für 30 Jahre ergibt sich 1,5, für 5 730 Jahre 3,8 und für 4,5·10⁹ Jahre 9,7. Die Halbwertszeiten der Nuklide überspannen elf Zehnerpotenzen.',
    fachwissen: FW_HW.groessenordnung,
  }),
  bars({
    key: 'hw-aktivitaet-saeulen',
    q: 'Eine Probe Phosphor-32 hat die Halbwertszeit 14 Tage und zu Beginn die Aktivität 80 kBq. Zeichne ein Säulendiagramm der Aktivität zu den Zeiten 0, 14, 28 und 56 Tage nach Beginn.',
    categories: ['0 d', '14 d', '28 d', '56 d'],
    data: [80, 40, 20, 5],
    yMax: 80,
    step: 5,
    yLabel: 'Aktivität in kBq',
    explanation:
      'Nach 14 d ist eine Halbwertszeit vergangen: 80 kBq → 40 kBq. Nach 28 d sind es zwei Halbwertszeiten, also 20 kBq. 56 d sind vier Halbwertszeiten, die Aktivität beträgt dann 80 kBq · (½)⁴ = 80 kBq / 16 = 5 kBq. Die Säule bei 56 d ist deshalb nicht halb so hoch wie die bei 28 d, sondern nur ein Viertel.',
    fachwissen: FW_HW.anteil,
  }),
  sort({
    key: 'hw-messablauf',
    q: 'Ordne die Schritte einer Messung der Halbwertszeit mit einem Zählrohr in sinnvoller Reihenfolge.',
    labels: [
      'Nullrate ohne Präparat messen',
      'Zählrate des Präparats in gleichen Zeitabständen messen',
      'Nullrate von den Messwerten abziehen',
      'Nettozählrate über der Zeit auftragen',
      'Zeit ablesen, in der die Nettozählrate auf die Hälfte sinkt',
    ],
    explanation:
      'Die Nullrate muss bekannt sein, bevor man die Messwerte bereinigen kann. Danach trägt man die Nettowerte gegen die Zeit auf und liest die Zeit ab, in der sie auf die Hälfte sinken. Zur Kontrolle bestimmt man die Zeit für mehrere Halbierungen.',
    fachwissen: FW_HW.ablauf,
  }),
  mc({
    key: 'hw-vollstaendig-zerfallen',
    q: 'Ein Nuklid hat die Halbwertszeit 2 Tage. Ein Schüler meint, nach 4 Tagen sei die Probe vollständig zerfallen. Was trifft zu?',
    correct: 'Nach 4 Tagen ist noch ein Viertel der Kerne vorhanden.',
    wrong: [
      'Nach 4 Tagen ist noch die Hälfte der Kerne vorhanden.',
      'Nach 4 Tagen ist noch ein Achtel der Kerne vorhanden.',
      'Nach 4 Tagen ist kein einziger Kern mehr vorhanden.',
    ],
    explanation:
      'Vier Tage sind zwei Halbwertszeiten. Nach der ersten sind noch 50 % übrig, nach der zweiten die Hälfte davon, also 25 %. Bei einer Probe mit sehr vielen Kernen ist nach endlicher Zeit nie alles zerfallen, der Bestand nähert sich nur immer weiter null.',
    fachwissen: FW_HW.anteil,
  }),
  mc({
    key: 'hw-wenige-kerne',
    q: 'Eine Probe besteht nur aus vier Kernen mit der Halbwertszeit 10 s. Nach 10 s zählt man drei zerfallene Kerne. Widerspricht das dem Zerfallsgesetz?',
    correct: 'Nein, bei wenigen Kernen schwankt die Zahl um den erwarteten Wert.',
    wrong: [
      'Ja, nach einer Halbwertszeit müssen genau zwei Kerne zerfallen sein.',
      'Ja, denn die Halbwertszeit der Probe wäre dann kleiner als 10 s.',
      'Nein, denn bei vier Kernen gilt die Halbwertszeit eines Kerns nicht.',
    ],
    explanation:
      'Die Halbwertszeit bedeutet, dass jeder Kern mit der Wahrscheinlichkeit 50 % innerhalb von 10 s zerfällt. Bei vier Kernen sind 3 Zerfälle durchaus möglich, ihre Wahrscheinlichkeit beträgt 25 %. Erst bei sehr vielen Kernen liegt die Zahl der Zerfälle verlässlich nahe der Hälfte.',
    fachwissen: FW_HW.statistik,
  }),
  mc({
    key: 'hw-c14-reichweite',
    q: 'Warum eignet sich die C-14-Methode nicht zur Datierung eines 100 Millionen Jahre alten Gesteins?',
    correct: 'Nach so vielen Halbwertszeiten ist kein messbares C-14 mehr übrig.',
    wrong: [
      'In Gestein zerfällt C-14 nicht, sondern wird ständig nachgebildet.',
      'Die Halbwertszeit von C-14 verlängert sich mit dem Alter der Probe.',
      'Die Methode kann nur an Proben aus Holz angewendet werden.',
    ],
    explanation:
      '100 Millionen Jahre sind etwa 17 000 Halbwertszeiten von C-14. Der übrige Anteil (½)^17000 ist praktisch null und liegt weit unter jeder Nachweisgrenze. Die Methode reicht deshalb nur bis etwa 50 000 Jahre zurück, für ältere Proben nutzt man Nuklide mit längerer Halbwertszeit.',
    fachwissen: FW_HW.grenze,
  }),
  multi({
    key: 'hw-c14-aussagen',
    q: 'Welche Aussagen zur Altersbestimmung mit der C-14-Methode treffen zu?',
    correct: [
      'C-14 wird in der Hochatmosphäre durch kosmische Strahlung laufend neu gebildet.',
      'Lebende Organismen halten ihren C-14-Anteil über den Stoffwechsel konstant.',
      'Nach dem Tod sinkt der C-14-Anteil im Organismus exponentiell.',
    ],
    wrong: [
      'Nach dem Tod steigt der C-14-Anteil im Organismus langsam an.',
      'Die Halbwertszeit von C-14 wird mit zunehmendem Alter der Probe kürzer.',
      'Lebende Organismen enthalten wegen des Stoffwechsels kein C-14.',
    ],
    explanation:
      'Kosmische Strahlung erzeugt in der Hochatmosphäre aus Stickstoff laufend C-14. Lebende Wesen nehmen es auf und halten ihren Anteil im Gleichgewicht mit der Umgebung. Mit dem Tod endet die Aufnahme, und der Anteil sinkt nach dem Zerfallsgesetz mit der Halbwertszeit 5 730 Jahre.',
    fachwissen: FW_HW.c14aussagen,
  }),
  cause({
    key: 'hw-messreihe-deutung',
    q: 'Eine Messreihe zum radioaktiven Zerfall wird ausgewertet. Ordne jeder Beobachtung die passende Deutung zu.',
    pairs: [
      ['Die Nettozählrate halbiert sich in gleichen Zeitabständen.', 'Der Zerfall folgt einer Exponentialfunktion.'],
      ['Zwei Proben desselben Nuklids haben verschiedene Anfangsaktivitäten.', 'Ihre Halbwertszeiten sind gleich.'],
      ['Ein Nuklid hat die längere Halbwertszeit, gleiche Anfangsaktivität.', 'Seine Aktivität nimmt langsamer ab.'],
      ['Die Messwerte weichen um einige Prozent von der glatten Kurve ab.', 'Die Impulszahlen schwanken zufällig.'],
    ],
    extra: 'Die Probe wird mit der Zeit radioaktiver.',
    leftTitle: 'Beobachtung',
    rightTitle: 'Deutung',
    explanation:
      'Gleichbleibende Halbierungszeiten kennzeichnen die Exponentialfunktion. Die Halbwertszeit ist eine Eigenschaft des Nuklids und unabhängig von der Menge. Eine längere Halbwertszeit bedeutet langsameres Abklingen, und kleine Abweichungen entstehen durch die Zufälligkeit der Zerfälle. Dass die Probe radioaktiver würde, widerspricht dem Zerfallsgesetz.',
    fachwissen: FW_HW.deutung,
  }),
)

// ─── 7) ph-j12gk-lb4-arten: Alpha, Beta, Gamma ───────────────────────────────

const FW_AR = {
  erhaltung: fw(
    'Bei jeder Kernumwandlung bleiben Nukleonenzahl und Ladung insgesamt erhalten. Teilchen, die den Kern verlassen, nehmen ihre Nukleonenzahl und Ladung mit.',
  ),
  alphaGleichung: fw(
    'Ein α-Teilchen ist ein He-4-Kern mit der Nukleonenzahl 4 und der Kernladungszahl 2. Bei jedem Zerfall bleiben die Summen von Nukleonenzahl und Kernladungszahl erhalten.',
  ),
  betaGleichung: fw(
    'Bei einem β⁻-Zerfall verlässt ein Elektron (Ladung −e, Nukleonenzahl 0) den Kern. Nukleonenzahl und Ladung bleiben insgesamt erhalten, Neutronenzahl und Protonenzahl ändern sich entsprechend.',
  ),
  bilanzReihe: fw(
    'Eine Zerfallsreihe endet bei einem stabilen Nuklid. Die Gesamtänderung von Massenzahl und Kernladungszahl ergibt sich aus der Zahl der α- und β⁻-Zerfälle: Ein α-Zerfall ändert beide, ein β⁻-Zerfall nur die Kernladungszahl.',
  ),
  karte: fw(
    'In einer Nuklidkarte ist jedes Nuklid ein Feld: Die Neutronenzahl N steht waagerecht, die Protonenzahl Z senkrecht. Jede Umwandlung verschiebt das Nuklid in ein anderes Feld.',
  ),
  reihe: fw(
    'Ein Tochterkern kann selbst radioaktiv sein; so entsteht eine Zerfallsreihe, bis ein stabiles Nuklid erreicht ist. Jeder Schritt ist ein α- oder ein β-Zerfall.',
  ),
  nebelkammer: fw(
    'In einer Nebelkammer werden die Bahnen geladener Teilchen als Nebelspuren sichtbar. Länge, Dicke und Krümmung einer Spur hängen von Masse, Ladung und Energie des Teilchens ab.',
  ),
  spektrum: fw(
    'Für den Zerfall eines ruhenden Kerns gelten Energie- und Impulserhaltung. Bei jedem Zerfall wird die Energie frei, die dem Massenunterschied zwischen Mutterkern und Zerfallsprodukten entspricht.',
  ),
  ursache: fw(
    'Instabile Kerne wandeln sich um, um zu einem günstigeren Verhältnis von Protonen und Neutronen oder zu einem niedrigeren Energiezustand zu gelangen. Welche Umwandlung auftritt, hängt vom Zustand des Kerns ab.',
  ),
  zerfallsarten: fw(
    'Die drei Strahlungsarten unterscheiden sich in Art und Ladung der Teilchen sowie in ihrer Entstehung im Kern. Zu jeder Strahlungsart gehört eine bestimmte Änderung des Kerns.',
  ),
} as const

const arten: Topic['generate'] = mixedVariants(
  val({
    key: 'ar-radium-tochter',
    q: 'Das Radiumisotop Ra-226 (Kernladungszahl 88) zerfällt unter Aussendung eines α-Teilchens. Welche Kernladungszahl hat der Tochterkern?',
    value: 86,
    unit: '',
    explanation:
      'Das α-Teilchen nimmt zwei Protonen mit, daher sinkt die Kernladungszahl von 88 auf 86. Der Tochterkern mit Z = 86 ist Radon, seine Massenzahl beträgt 226 − 4 = 222. Die Zerfallsgleichung lautet Ra-226 → Rn-222 + He-4.',
    fachwissen: FW_AR.alphaGleichung,
  }),
  val({
    key: 'ar-thorium-beta-anzahl',
    q: 'Das Nuklid Th-232 (Kernladungszahl 90) zerfällt über mehrere Zwischenstufen zum stabilen Pb-208 (Kernladungszahl 82). Dabei treten nur α- und β⁻-Zerfälle auf. Wie viele β⁻-Zerfälle sind es?',
    value: 4,
    unit: 'β⁻-Zerfälle',
    explanation:
      'Die Massenzahl sinkt um 232 − 208 = 24, nur α-Zerfälle verringern sie um je 4, es sind also 6 α-Zerfälle. Diese senken die Kernladungszahl um 12, von 90 auf 78. Auf 82 kommt man nur, wenn viermal β⁻ auftritt, denn jeder β⁻-Zerfall erhöht die Kernladungszahl um 1.',
    fachwissen: FW_AR.bilanzReihe,
  }),
  val({
    key: 'ar-uran-alpha-anzahl',
    q: 'Das Nuklid U-238 (Kernladungszahl 92) zerfällt über viele Zwischenstufen zum stabilen Pb-206 (Kernladungszahl 82). Dabei treten nur α- und β⁻-Zerfälle auf. Wie viele α-Zerfälle sind es?',
    value: 8,
    unit: 'α-Zerfälle',
    explanation:
      'Nur α-Zerfälle verändern die Massenzahl, jeweils um 4. Es ist 238 − 206 = 32, also treten 32/4 = 8 α-Zerfälle auf. Sie senken die Kernladungszahl um 16 auf 76. Zum Endwert 82 gehören noch 6 β⁻-Zerfälle.',
    fachwissen: FW_AR.bilanzReihe,
  }),
  bars({
    key: 'ar-kohlenstoff-tochter',
    q: 'Das Kohlenstoffisotop C-14 (Kernladungszahl 6) zerfällt durch β⁻-Zerfall in einen Stickstoffkern. Zeichne ein Säulendiagramm mit Protonenzahl Z, Neutronenzahl N und Nukleonenzahl A des Tochterkerns.',
    categories: ['Z', 'N', 'A'],
    data: [7, 7, 14],
    yMax: 14,
    step: 1,
    yLabel: 'Anzahl im Tochterkern',
    explanation:
      'Beim β⁻-Zerfall wandelt sich ein Neutron in ein Proton um, ein Elektron verlässt den Kern. Die Nukleonenzahl bleibt 14, die Protonenzahl steigt von 6 auf 7, die Neutronenzahl sinkt von 8 auf 7. Der Tochterkern ist N-14.',
    fachwissen: FW_AR.betaGleichung,
  }),
  click({
    key: 'ar-nuklidkarte-beta-plus',
    q: 'Die Nuklidkarte zeigt die Neutronenzahl N auf der waagerechten und die Protonenzahl Z auf der senkrechten Achse. Der markierte Kern ist N-13 (N = 6, Z = 7). Er zerfällt durch β⁺-Zerfall. Tippe das Feld des Tochterkerns an.',
    targets: [[7, 6]],
    xMax: 10,
    yMin: 0,
    yMax: 10,
    markers: [[6, 7]],
    solution: 'Punkt (7 | 6)',
    explanation:
      'Beim β⁺-Zerfall wandelt sich ein Proton in ein Neutron um, ein Positron verlässt den Kern. Die Protonenzahl sinkt von 7 auf 6, die Neutronenzahl steigt von 6 auf 7. Der Tochterkern liegt bei (N | Z) = (7 | 6) und ist C-13.',
    fachwissen: FW_AR.karte,
    instruction: 'Tippe das gesuchte Feld der Nuklidkarte an:',
  }),
  pairs({
    key: 'ar-zerfall-aenderung',
    q: 'Ordne jeder Zerfallsart die Änderung von Kernladungszahl Z und Massenzahl A zu.',
    pairs: [
      ['α-Zerfall', 'Z sinkt um 2, A sinkt um 4'],
      ['β⁻-Zerfall', 'Z steigt um 1, A bleibt gleich'],
      ['β⁺-Zerfall', 'Z sinkt um 1, A bleibt gleich'],
      ['γ-Emission', 'Z und A bleiben gleich'],
    ],
    extra: 'Z sinkt um 1, A sinkt um 1',
    explanation:
      'Das α-Teilchen nimmt zwei Protonen und zwei Neutronen mit. Beim β⁻-Zerfall wird ein Neutron zu einem Proton, beim β⁺-Zerfall ein Proton zu einem Neutron, die Nukleonenzahl bleibt jeweils gleich. Das Photon der γ-Strahlung ist weder Kernbaustein noch trägt es Ladung.',
    fachwissen: FW_AR.erhaltung,
  }),
  sort({
    key: 'ar-uran-reihe',
    q: 'Der Beginn der Uran-Radium-Reihe verläuft über α- und β⁻-Zerfälle. Ordne die Nuklide in der Reihenfolge, in der sie entstehen, beginnend mit U-238.',
    labels: ['Uran-238', 'Thorium-234', 'Protactinium-234', 'Uran-234'],
    explanation:
      'U-238 (Z = 92) geht durch α-Zerfall in Th-234 (Z = 90) über. Th-234 zerfällt durch β⁻ in Pa-234 (Z = 91), und ein weiterer β⁻-Zerfall führt zu U-234 (Z = 92). Daran schließt sich ein α-Zerfall zu Th-230 an.',
    fachwissen: FW_AR.reihe,
  }),
  mc({
    key: 'ar-nuklidkarte-alpha',
    q: 'In einer Nuklidkarte steht N waagerecht und Z senkrecht, beide nach rechts bzw. oben wachsend. Wo liegt der Tochterkern eines α-Zerfalls relativ zum Mutterkern?',
    correct: 'Zwei Felder nach links und zwei Felder nach unten.',
    wrong: [
      'Ein Feld nach links und ein Feld nach unten.',
      'Zwei Felder nach rechts und zwei Felder nach oben.',
      'Ein Feld nach links und ein Feld nach oben.',
    ],
    explanation:
      'Das α-Teilchen nimmt zwei Neutronen und zwei Protonen mit, also sinken N und Z jeweils um 2. Der Tochterkern liegt deshalb zwei Felder links und zwei Felder unter dem Mutterkern, auf der Diagonalen.',
    fachwissen: FW_AR.karte,
  }),
  mc({
    key: 'ar-beta-spektrum',
    q: 'Die Elektronen eines β⁻-Strahlers haben nicht alle dieselbe Energie, sondern ein kontinuierliches Energiespektrum. Wie deutet man das?',
    correct: 'Die Energie verteilt sich auf Elektron und ein weiteres Teilchen, das Antineutrino.',
    wrong: [
      'Die Elektronen verlieren im Präparat selbst unterschiedlich viel Energie auf dem Weg nach außen.',
      'Die zerfallenden Kerne haben vor dem Zerfall jeweils ganz unterschiedliche Energiezustände.',
      'Die Elektronen werden durch die Atomhülle des Präparats verschieden stark abgebremst.',
    ],
    explanation:
      'Zerfiele der Kern nur in zwei Teilchen, hätte das Elektron immer dieselbe Energie. Die beobachtete Verteilung führte Pauli zur Annahme eines dritten, kaum nachweisbaren Teilchens, des Neutrinos (hier Antineutrinos). Die frei werdende Energie teilt sich in wechselnder Weise auf Elektron und Antineutrino auf.',
    fachwissen: FW_AR.spektrum,
  }),
  mc({
    key: 'ar-alpha-spektrum',
    q: 'Die α-Teilchen eines bestimmten Nuklids haben nahezu alle dieselbe Energie. Wie erklärt man das?',
    correct: 'Der Kern zerfällt in zwei Teilchen, die sich die Energie festgelegt teilen.',
    wrong: [
      'Die α-Teilchen werden im Präparat auf eine einheitliche feste Energie abgebremst.',
      'Die α-Teilchen stammen aus der Atomhülle und nicht aus dem Atomkern des Nuklids.',
      'Der Detektor zeigt nur Teilchen mit einer ganz bestimmten Energie überhaupt an.',
    ],
    explanation:
      'Beim α-Zerfall entstehen nur zwei Teilchen, der Tochterkern und das α-Teilchen. Energie- und Impulserhaltung legen dann fest, wie sich die frei werdende Energie auf beide verteilt. Das α-Teilchen erhält stets denselben Anteil, es entsteht ein Linienspektrum.',
    fachwissen: FW_AR.spektrum,
  }),
  mc({
    key: 'ar-nebelkammer-spur',
    q: 'In einer Nebelkammer beobachtet man eine kurze, dicke, gerade Spur. Welche Strahlung hat sie hinterlassen?',
    correct: 'α-Strahlung, die viele Ionen auf kurzem Weg erzeugt.',
    wrong: [
      'β⁻-Strahlung, die nur selten Ionen auf ihrem Weg erzeugt.',
      'γ-Strahlung, weil Photonen als Teilchen direkt sichtbar sind.',
      'Neutronenstrahlung, die selbst viele Ionen auf kurzem Weg erzeugt.',
    ],
    explanation:
      'Die schweren, zweifach geladenen α-Teilchen ionisieren stark und verlieren dabei rasch ihre Energie. Ihre Spur ist deshalb kurz, dick und kaum gekrümmt. β-Teilchen hinterlassen dünnere, längere und oft gekrümmte Spuren, Gammastrahlung erzeugt Ionen nur indirekt und macht selbst keine Spur.',
    fachwissen: FW_AR.nebelkammer,
  }),
  multi({
    key: 'ar-teilchen-aussagen',
    q: 'Welche Aussagen über die drei Strahlungsarten treffen zu?',
    correct: [
      'α-Teilchen sind zweifach positiv geladene Heliumkerne.',
      'Beim β⁻-Zerfall entsteht das Elektron bei der Umwandlung eines Neutrons in ein Proton.',
      'γ-Strahlung ändert weder die Kernladungszahl noch die Massenzahl.',
    ],
    wrong: [
      'Die Elektronen der β⁻-Strahlung waren schon vor dem Zerfall als Bausteine im Kern vorhanden.',
      'γ-Strahlung besteht aus Elektronen besonders hoher Energie.',
      'Ein α-Zerfall verringert die Massenzahl des Kerns um 2.',
    ],
    explanation:
      'α-Strahlung besteht aus He-4-Kernen. Das β⁻-Elektron wird erst im Moment des Zerfalls erzeugt, es war vorher kein Bestandteil des Kerns. γ-Strahlung sind ungeladene Photonen, die ein angeregter Kern aussendet. Ein α-Zerfall verringert die Massenzahl um 4.',
    fachwissen: FW_AR.zerfallsarten,
  }),
  cause({
    key: 'ar-kernzustand-zerfall',
    q: 'Ordne jedem Zustand eines instabilen Kerns die Umwandlung zu, die dazu passt.',
    pairs: [
      ['Zu viele Neutronen im Kern, zum Beispiel C-14', 'β⁻-Zerfall wandelt ein Neutron in ein Proton'],
      ['Zu viele Protonen im Kern, zum Beispiel N-13', 'β⁺-Zerfall wandelt ein Proton in ein Neutron'],
      ['Sehr schwerer Kern, zum Beispiel Ra-226', 'α-Zerfall verringert Protonen- und Neutronenzahl um je 2'],
      ['Tochterkern in einem angeregten Zustand', 'γ-Emission führt ihn in den Grundzustand'],
    ],
    extra: 'Neutroneneinfang erhöht seine Protonenzahl um 1',
    leftTitle: 'Zustand des Kerns',
    rightTitle: 'Umwandlung',
    explanation:
      'Ein Neutronenüberschuss wird durch β⁻-Zerfall abgebaut, ein Protonenüberschuss durch β⁺-Zerfall. Sehr schwere Kerne verkleinern sich durch α-Zerfall. Ist der Tochterkern danach angeregt, gibt er seine Überschussenergie als γ-Photon ab, ohne dass sich Z oder N ändern.',
    fachwissen: FW_AR.ursache,
  }),
)

// ─── 8) ph-j12gk-lb4-spaltung: Massendefekt, Spaltung und Fusion (Einblick) ──

const FW_SG = {
  aequivalenz: fw(
    'Masse und Energie sind äquivalent: Einer Massenänderung Δm entspricht die Energie E = Δm·c². Mit der atomaren Masseneinheit 1 u = 931,5 MeV/c² entspricht eine Masse von 1 u einer Energie von 931,5 MeV.',
  ),
  massendefekt: fw(
    'Der Massendefekt Δm ist die Differenz zwischen der Summe der Massen aller einzelnen Nukleonen und der Masse des fertigen Kerns. Ihm entspricht die Bindungsenergie E_B = Δm·c².',
  ),
  proNukleon: fw(
    'Die Bindungsenergie je Nukleon E_B/A erhält man, indem man die Gesamtbindungsenergie durch die Nukleonenzahl teilt. Sie ist ein Maß dafür, wie fest ein Nukleon im Kern gebunden ist.',
  ),
  kurve: fw(
    'Die Bindungsenergie je Nukleon hängt von der Nukleonenzahl A ab. Man erhält sie, indem man die Gesamtbindungsenergie eines Kerns durch seine Nukleonenzahl teilt. Die Bindungsenergien der Kerne kann man mit dem Massendefekt bestimmen.',
  ),
  bilanz: fw(
    'Die Energiebilanz einer Kernreaktion folgt aus der Bindungsenergie je Nukleon vor und nach der Reaktion. Diese Größe hängt von der Nukleonenzahl des Kerns ab.',
  ),
  temperatur: fw(
    'Die mittlere kinetische Energie der Teilchen eines Gases wächst mit seiner Temperatur. Zwei Kerne mit gleichnamiger Ladung wirken je nach Abstand unterschiedlich aufeinander.',
  ),
  begriffe: fw(
    'Kernreaktionen wandeln Kerne ineinander um. Man unterscheidet sie nach der Art der Umwandlung und nach ihrer Energiebilanz.',
  ),
  energieZahl: fw(
    'Aus der Energie einer einzelnen Reaktion und der Gesamtenergie folgt die Zahl der Reaktionen als Quotient. Dabei müssen beide in derselben Einheit stehen: 1 MeV = 1,602·10⁻¹³ J, 1 kWh = 3,6·10⁶ J.',
  ),
  fusionQ: fw(
    'Die bei einer Kernreaktion frei werdende Energie ist Q = Δm·c², wobei Δm die Differenz der Massen vor und nach der Reaktion ist. Rechnet man mit neutralen Atommassen, kürzen sich die Elektronenmassen heraus, solange die Elektronenzahl gleich bleibt.',
  ),
  pronukleonvergleich: fw(
    'Um Reaktionen unterschiedlicher Größe zu vergleichen, bezieht man die frei werdende Energie auf die Zahl der beteiligten Nukleonen. Der Quotient zweier solcher Werte gibt an, wievielmal größer der eine als der andere ist.',
  ),
  ablauf: fw(
    'Eine Kernspaltung besteht aus mehreren aufeinanderfolgenden Vorgängen, die sich in der Zeit nacheinander abspielen. Jeder Vorgang setzt voraus, dass der vorige abgeschlossen ist.',
  ),
  aussagen: fw(
    'Die Bindungsenergie je Nukleon eines Kerns hängt von seiner Nukleonenzahl A ab. Man stellt diesen Zusammenhang als Kurve über A dar.',
  ),
  vorgang: fw(
    'Ob bei einer Kernreaktion Energie frei wird oder aufgebracht werden muss, entscheidet der Vergleich der Bindungsenergie je Nukleon vor und nach der Reaktion. Je größer sie ist, desto fester sind die Nukleonen gebunden.',
  ),
  erhaltung: fw(
    'Die Ruheenergie eines Teilchens der Masse m beträgt E = m·c². Für ein abgeschlossenes System gilt der Energieerhaltungssatz für die gesamte Energie.',
  ),
} as const

const spaltung: Topic['generate'] = mixedVariants(
  val({
    key: 'sg-spaltung-energie',
    q: 'Bei der Spaltung eines Urankerns nach Neutroneneinfang ist die Gesamtmasse der Reaktionsprodukte um 0,215 u kleiner als die Gesamtmasse der Ausgangsteilchen. Mit 1 u = 931,5 MeV/c²: Wie viel Energie wird frei? Gib das Ergebnis in MeV an.',
    value: 200,
    unit: 'MeV',
    eps: 2,
    explanation:
      'Es gilt E = Δm·c², und einer Masse von 1 u entsprechen 931,5 MeV. Daher ist E = 0,215 · 931,5 MeV ≈ 200 MeV. Das ist mehr als das Millionenfache der Energie, die bei einem chemischen Vorgang je Atom frei wird.',
    fachwissen: FW_SG.aequivalenz,
  }),
  val({
    key: 'sg-bindung-helium',
    q: 'Der Heliumkern He-4 besteht aus 2 Protonen und 2 Neutronen. Massen: Proton 1,00728 u, Neutron 1,00866 u, Heliumkern 4,00151 u; 1 u = 931,5 MeV/c². Berechne die Bindungsenergie des Kerns. Gib das Ergebnis in MeV an.',
    value: 28.3,
    unit: 'MeV',
    eps: 0.3,
    explanation:
      'Die Summe der Einzelmassen beträgt 2 · 1,00728 u + 2 · 1,00866 u = 4,03188 u. Der Massendefekt ist Δm = 4,03188 u − 4,00151 u = 0,03037 u. Daraus folgt E_B = 0,03037 · 931,5 MeV ≈ 28,3 MeV. Je Nukleon sind das 7,1 MeV.',
    fachwissen: FW_SG.massendefekt,
  }),
  val({
    key: 'sg-bindung-eisen',
    q: 'Der Kern des Eisenisotops Fe-56 hat die Bindungsenergie 492 MeV. Berechne die Bindungsenergie je Nukleon. Gib das Ergebnis in MeV an.',
    value: 8.79,
    unit: 'MeV',
    eps: 0.02,
    explanation:
      'Der Eisenkern enthält 56 Nukleonen. Es folgt E_B/A = 492 MeV / 56 ≈ 8,79 MeV. Das ist einer der größten Werte aller Kerne: Eisen und die benachbarten Elemente sind besonders fest gebunden.',
    fachwissen: FW_SG.proNukleon,
  }),
  numline({
    key: 'sg-bindung-achse',
    q: 'Platziere auf der Achse für die Bindungsenergie je Nukleon (in MeV) die Kerne Deuterium (H-2), Tritium (H-3), Helium-4 und Eisen-56. Gerundet auf 0,4 MeV genau.',
    min: 0,
    max: 10,
    step: 1,
    snap: 0.1,
    tolerance: 0.4,
    labelEvery: 1,
    items: [
      { id: 'h2', label: 'H-2', value: 1.1 },
      { id: 'h3', label: 'H-3', value: 2.8 },
      { id: 'he4', label: 'He-4', value: 7.1 },
      { id: 'fe56', label: 'Fe-56', value: 8.8 },
    ],
    explanation:
      'Die Werte betragen etwa 1,1 MeV für H-2, 2,8 MeV für H-3, 7,1 MeV für He-4 und 8,8 MeV für Fe-56. He-4 ist ungewöhnlich fest gebunden, der Wert liegt deutlich über denen der benachbarten leichten Kerne. Die Verschmelzung leichter Kerne zu He-4 liefert deshalb viel Energie je Nukleon.',
    fachwissen: FW_SG.kurve,
  }),
  mc({
    key: 'sg-warum-energie',
    q: 'Warum wird bei der Spaltung eines Urankerns in zwei mittelschwere Kerne Energie frei?',
    correct: 'Die Bruchstücke sind je Nukleon fester gebunden als der Urankern.',
    wrong: [
      'Die Bruchstücke haben je Nukleon eine größere Masse als der Urankern.',
      'Bei der Spaltung verschwinden Nukleonen und werden zu Energie.',
      'Die Kernkraft wird beim Zerreißen ohne Massenänderung frei.',
    ],
    explanation:
      'Mittelschwere Kerne haben eine größere Bindungsenergie je Nukleon als sehr schwere. Die Gesamtmasse der Bruchstücke ist deshalb um den Massendefekt kleiner als die des Urankerns, und die Differenz wird nach E = Δm·c² als Energie frei. Die Nukleonenzahl bleibt bei der Reaktion erhalten.',
    fachwissen: FW_SG.bilanz,
  }),
  mc({
    key: 'sg-fusion-temperatur',
    q: 'Warum läuft die Fusion von Wasserstoffkernen erst bei Temperaturen von vielen Millionen Kelvin in nennenswertem Umfang ab?',
    correct: 'Die Kerne müssen die elektrische Abstoßung überwinden, um nahe genug zu kommen.',
    wrong: [
      'Bei tiefer Temperatur ist die Bindungsenergie der Kerne noch viel zu klein.',
      'Die Kernkraft wirkt zwischen den Kernen erst oberhalb einer bestimmten Temperatur.',
      'Bei hoher Temperatur verschwindet die elektrische Ladung der Atomkerne vollständig.',
    ],
    explanation:
      'Die positiv geladenen Kerne stoßen sich ab. Erst bei sehr hohen Temperaturen haben sie genug kinetische Energie, um sich bis auf wenige Femtometer zu nähern, wo die anziehende Kernkraft wirkt. Die Bindungsenergie und die Ladung der Kerne hängen nicht von der Temperatur ab.',
    fachwissen: FW_SG.temperatur,
  }),
  pairs({
    key: 'sg-begriffe',
    q: 'Ordne jedem Begriff seine Bedeutung zu.',
    pairs: [
      ['Massendefekt', 'Summe der Nukleonenmassen minus Kernmasse'],
      ['Bindungsenergie', 'Energie, die zum vollständigen Zerlegen des Kerns nötig wäre'],
      ['Kernspaltung', 'Teilung eines schweren Kerns in mittelschwere Bruchstücke'],
      ['Kernfusion', 'Verschmelzen zweier leichter Kerne zu einem schwereren'],
    ],
    extra: 'Aussendung eines Heliumkerns durch einen instabilen Kern',
    explanation:
      'Der Massendefekt ist die fehlende Masse des gebundenen Kerns gegenüber seinen freien Bausteinen, die zugehörige Energie ist die Bindungsenergie. Bei der Spaltung teilt sich ein schwerer Kern, bei der Fusion verschmelzen leichte. Die Aussendung eines Heliumkerns ist der α-Zerfall.',
    fachwissen: FW_SG.begriffe,
  }),
  val({
    key: 'sg-spaltungen-kwh',
    q: 'Bei einer Kernspaltung werden im Mittel 200 MeV frei (1 MeV = 1,602·10⁻¹³ J). Wie viele Spaltungen sind nötig, um die Energie von 1 kWh = 3,6·10⁶ J zu erhalten? Gib das Ergebnis in Einheiten von 10¹⁷ an.',
    value: 1.12,
    unit: '10¹⁷',
    eps: 0.02,
    explanation:
      'Die Energie je Spaltung beträgt 200 · 1,602·10⁻¹³ J = 3,204·10⁻¹¹ J. Die benötigte Zahl ist 3,6·10⁶ J / 3,204·10⁻¹¹ J ≈ 1,12·10¹⁷. Das entspricht einer Masse von etwa 0,044 mg Uran-235.',
    fachwissen: FW_SG.energieZahl,
  }),
  val({
    key: 'sg-fusion-dt-q',
    q: 'Bei der Fusion von Deuterium und Tritium entsteht ein Heliumkern und ein Neutron: D + T → He-4 + n. Atommassen: D 2,01410 u, T 3,01605 u, He-4 4,00260 u, Neutron 1,00866 u; 1 u = 931,5 MeV/c². Wie viel Energie wird frei? Gib das Ergebnis in MeV an.',
    value: 17.6,
    unit: 'MeV',
    eps: 0.2,
    explanation:
      'Vor der Reaktion beträgt die Masse 2,01410 u + 3,01605 u = 5,03015 u, danach 4,00260 u + 1,00866 u = 5,01126 u. Der Massenunterschied ist Δm = 0,01889 u. Die frei werdende Energie ist Q = 0,01889 · 931,5 MeV ≈ 17,6 MeV.',
    fachwissen: FW_SG.fusionQ,
  }),
  val({
    key: 'sg-pro-nukleon-vergleich',
    q: 'Die Fusion D + T liefert 17,6 MeV bei 5 beteiligten Nukleonen. Die Spaltung von U-235 nach Neutroneneinfang liefert 200 MeV bei 236 beteiligten Nukleonen (U-235 und das Neutron). Wievielmal größer ist die Energie je Nukleon bei der Fusion? Gib das Ergebnis als Zahl an.',
    value: 4.15,
    unit: '',
    eps: 0.1,
    explanation:
      'Bei der Fusion ergibt sich 17,6 MeV / 5 = 3,52 MeV je Nukleon, bei der Spaltung 200 MeV / 236 ≈ 0,85 MeV je Nukleon. Der Quotient beträgt 3,52 / 0,85 ≈ 4,15. Je Nukleon liefert die Fusion also etwa das Vierfache.',
    fachwissen: FW_SG.pronukleonvergleich,
  }),
  sort({
    key: 'sg-spaltung-ablauf',
    q: 'Ordne die Vorgänge bei der Spaltung eines Uran-235-Kerns in zeitlicher Reihenfolge.',
    labels: [
      'Ein Neutron wird vom U-235-Kern eingefangen',
      'Der entstandene U-236-Kern ist angeregt und verformt sich',
      'Der Kern teilt sich in zwei Bruchstücke und setzt Neutronen frei',
      'Die Bruchstücke werden im umgebenden Material abgebremst',
      'Ihre Bewegungsenergie wird in thermische Energie umgewandelt',
    ],
    explanation:
      'Der Neutroneneinfang liefert den angeregten Zwischenkern U-236, der sich zu einer Hantelform verformt und in zwei Bruchstücke teilt. Dabei werden zwei bis drei Neutronen frei. Die schnellen Bruchstücke geben ihre Energie durch Stöße an das Material ab, das sich erwärmt.',
    fachwissen: FW_SG.ablauf,
  }),
  multi({
    key: 'sg-bindungsenergie-aussagen',
    q: 'Welche Aussagen zur Bindungsenergie je Nukleon treffen zu?',
    correct: [
      'Ein Kern hat eine kleinere Masse als die Summe seiner einzelnen Nukleonen.',
      'Bei Fe-56 ist die Bindungsenergie je Nukleon besonders groß.',
      'Die Fusion zweier Fe-56-Kerne setzt keine Energie frei, sondern erfordert welche.',
    ],
    wrong: [
      'Ein Kern hat eine größere Masse als die Summe seiner einzelnen Nukleonen.',
      'Die Spaltung eines Fe-56-Kerns in zwei leichtere Kerne setzt Energie frei.',
      'Je größer die Nukleonenzahl ist, desto größer ist stets auch die Bindungsenergie je Nukleon.',
    ],
    explanation:
      'Der Massendefekt zeigt, dass gebundene Kerne leichter sind als ihre getrennten Bausteine. Die Kurve der Bindungsenergie je Nukleon hat ihr Maximum bei Eisen und Nickel. Von dort aus liefern weder Spaltung noch Fusion Energie, beide kosten Energie. Die Kurve steigt nicht mit A, sondern fällt für schwere Kerne wieder leicht ab.',
    fachwissen: FW_SG.aussagen,
  }),
  cause({
    key: 'sg-vorgang-bilanz',
    q: 'Ordne jedem Vorgang seine Energiebilanz zu.',
    pairs: [
      ['Spaltung eines Urankerns', 'Energie wird frei, die Bruchstücke sind fester gebunden'],
      ['Fusion von Wasserstoff zu Helium', 'Energie wird frei, der Heliumkern ist fester gebunden'],
      ['Fusion zweier Eisenkerne', 'Energie muss zugeführt werden'],
      ['Spaltung eines Eisenkerns', 'Energie muss zugeführt werden'],
    ],
    extra: 'Die Energiebilanz ist stets null, Masse bleibt erhalten',
    leftTitle: 'Vorgang',
    rightTitle: 'Energiebilanz',
    explanation:
      'Energie wird frei, wenn die Reaktionsprodukte im Mittel fester gebunden sind. Das trifft auf die Spaltung sehr schwerer Kerne und die Fusion sehr leichter Kerne zu. Bei Eisen liegt das Maximum der Bindungsenergie je Nukleon, deshalb kosten dort sowohl Fusion als auch Spaltung Energie.',
    fachwissen: FW_SG.vorgang,
  }),
  mc({
    key: 'sg-masse-verbleib',
    q: 'Bei einer Kernspaltung ist die Gesamtmasse nach der Reaktion kleiner als vorher. Wohin ist der Massenunterschied gegangen?',
    correct: 'Er steckt in der Energie der Bruchstücke und der Strahlung, E = Δm·c².',
    wrong: [
      'Er ist verloren gegangen, denn Masse muss nicht erhalten bleiben.',
      'Er steckt in den Neutronen, deren Zahl bei der Reaktion zunimmt.',
      'Er bleibt als Masse der Kernkraft zwischen den Bruchstücken erhalten.',
    ],
    explanation:
      'Erhalten bleibt die Gesamtenergie einschließlich der Ruheenergie m·c². Der Massendefekt erscheint als kinetische Energie der Bruchstücke und Neutronen sowie als Energie der Strahlung. Die Nukleonenzahl bleibt dabei unverändert, es geht also keine Materie verloren.',
    fachwissen: FW_SG.erhaltung,
  }),
)

// ─── 9) ph-j12gk-lb4-franck-hertz: Franck-Hertz-Versuch ──────────────────────

const FW_FH = {
  bilanz: fw(
    'Ein Elektron, das die Spannung U frei durchläuft, gewinnt die kinetische Energie e·U; bei U in Volt ist das in eV dieselbe Zahl. Gibt es bei einem Stoß Energie an ein Atom ab, fehlt sie ihm danach.',
  ),
  photon: fw(
    'Ein angeregtes Atom gibt seine Energie als Photon ab. Für die Wellenlänge gilt λ = h·c/E, mit h·c = 1240 eV·nm bei E in eV und λ in nm.',
  ),
  kurve: fw(
    'Im U-I-Diagramm des Franck-Hertz-Versuchs wird die Stromstärke am Auffänger über der Beschleunigungsspannung aufgetragen. Der Verlauf ist nicht gleichmäßig, sondern steigt und fällt mehrfach.',
  ),
  ablesen: fw(
    'Ein Zeigerinstrument liest man an der Skala ab. Zuerst bestimmt man, wofür ein Abschnitt zwischen zwei benachbarten benannten Marken steht, dann zählt man ab der benannten Marke unterhalb des Zeigers die Abschnitte bis zum Zeiger.',
  ),
  stromZahl: fw(
    'Die Stromstärke ist Ladung je Zeit: I = Q/t. Mit Q = N·e ist die Zahl der Elektronen je Sekunde N/t = I/e; 1 nA = 10⁻⁹ A.',
  ),
  abfall: fw(
    'Zwischen Gitter und Auffänger liegt eine kleine Gegenspannung, die die Elektronen abbremst. Der Auffängerstrom gibt an, wie viele Elektronen pro Sekunde den Auffänger erreichen.',
  ),
  stoss: fw(
    'Beim Stoß eines Elektrons mit einem Atom muss man unterscheiden, ob dabei Energie in das Atom gelangt oder nur die Bewegungsrichtung ändert. Das hängt von der Energie des Elektrons und von den möglichen Atomniveaus ab.',
  ),
  befund: fw(
    'Aus einer Messkurve kann man auf Eigenschaften des Atoms schließen. Dazu vergleicht man den gemessenen Verlauf mit dem Verlauf, den ein bestimmtes Modell erwarten lässt.',
  ),
  aussagen: fw(
    'Der Franck-Hertz-Versuch wurde 1914 durchgeführt und zeigt die Quantelung der Energie der Atomhülle ohne Spektroskopie. Er arbeitet mit Elektronenstößen statt mit Licht.',
  ),
  ablauf: fw(
    'Im Versuch durchlaufen die Elektronen mehrere Abschnitte der Röhre nacheinander. In jedem Abschnitt wirkt ein anderes Feld oder ein anderer Vorgang.',
  ),
  aufbau: fw(
    'Die Röhre enthält Quecksilberdampf geringer Dichte, damit die Elektronen zwischen zwei Stößen eine Strecke fliegen können. Die Elektroden haben unterschiedliche Aufgaben bei Erzeugung, Beschleunigung und Nachweis der Elektronen.',
  ),
  aenderung: fw(
    'Das Ergebnis des Versuchs hängt vom Gas, vom Dampfdruck (also der Temperatur) und von den Spannungen ab. Jede Änderung wirkt auf eine bestimmte Eigenschaft der Messkurve.',
  ),
  achse: fw(
    'Ein Elektron, das die Spannung U frei durchläuft, gewinnt die kinetische Energie e·U. Jede Anregung eines Atoms entzieht dem Elektron eine feste Energie.',
  ),
} as const

const franckHertz: Topic['generate'] = mixedVariants(
  val({
    key: 'fh-anzahl-stoesse',
    q: 'Im Franck-Hertz-Versuch mit Quecksilber (Anregungsenergie 4,9 eV) werden die Elektronen mit der Spannung 24 V beschleunigt. Wie oft kann ein Elektron auf dem Weg höchstens ein Quecksilberatom anregen? Gib die Anzahl an.',
    value: 4,
    unit: 'Anregungen',
    explanation:
      'Das Elektron erreicht insgesamt die Energie 24 eV. Jede Anregung kostet 4,9 eV: 4 · 4,9 eV = 19,6 eV ≤ 24 eV, aber 5 · 4,9 eV = 24,5 eV > 24 eV. Es sind also höchstens 4 Anregungen möglich, übrig bleiben 4,4 eV.',
    fachwissen: FW_FH.bilanz,
  }),
  val({
    key: 'fh-restenergie',
    q: 'Ein Elektron durchläuft im Franck-Hertz-Versuch die Spannung 12 V und regt unterwegs zwei Quecksilberatome an (je 4,9 eV). Wie viel kinetische Energie hat es danach insgesamt noch? Gib das Ergebnis in eV an.',
    value: 2.2,
    unit: 'eV',
    eps: 0.05,
    explanation:
      'Das Elektron hat insgesamt 12 eV gewonnen. Für zwei Anregungen gibt es 2 · 4,9 eV = 9,8 eV ab. Es bleiben 12 eV − 9,8 eV = 2,2 eV. Mit dieser Energie ist keine weitere Anregung mehr möglich.',
    fachwissen: FW_FH.bilanz,
  }),
  val({
    key: 'fh-uv-linie',
    q: 'Angeregte Quecksilberatome senden beim Übergang in den Grundzustand ein Photon mit der Energie 4,9 eV aus. Mit h·c = 1240 eV·nm: Welche Wellenlänge hat es? Gib das Ergebnis in nm an.',
    value: 253,
    unit: 'nm',
    eps: 1.5,
    explanation:
      'Aus λ = h·c/E folgt λ = 1240 eV·nm / 4,9 eV ≈ 253 nm. Die gemessene Linie liegt bei 253,7 nm, im Ultravioletten. Dass die Wellenlänge der abgestrahlten Linie mit der Anregungsenergie übereinstimmt, bestätigt, dass dieselben Atomniveaus beteiligt sind.',
    fachwissen: FW_FH.photon,
  }),
  click({
    key: 'fh-zweites-maximum',
    q: 'Das Diagramm zeigt Messpunkte des Auffängerstroms im Franck-Hertz-Versuch mit Quecksilber (waagerechte Achse: Beschleunigungsspannung in V, senkrechte Achse: Stromstärke in nA). Markiere den Messpunkt des zweiten Strommaximums.',
    targets: [[10, 9]],
    xMax: 25,
    yMin: 0,
    yMax: 12,
    markers: [
      [0, 0],
      [2, 2],
      [4, 6],
      [5, 8],
      [6, 5],
      [8, 2],
      [9, 6],
      [10, 9],
      [11, 6],
      [13, 3],
      [14, 6],
      [15, 10],
      [16, 7],
      [18, 3],
      [19, 7],
      [20, 11],
      [21, 7],
      [23, 2],
      [24, 5],
    ],
    solution: 'Punkt (10 | 9)',
    explanation:
      'Die Kurve steigt zuerst bis zum Maximum bei 5 V, fällt dann bis 8 V ab und erreicht das zweite Maximum bei 10 V mit etwa 9 nA. Die Maxima liegen bei 5 V, 10 V, 15 V und 20 V, also im Abstand von etwa 4,9 V.',
    fachwissen: FW_FH.kurve,
    instruction: 'Tippe den gesuchten Messpunkt an:',
  }),
  click({
    key: 'fh-minima',
    q: 'Das Diagramm zeigt Messpunkte des Auffängerstroms im Franck-Hertz-Versuch mit Quecksilber (waagerechte Achse: Beschleunigungsspannung in V, senkrechte Achse: Stromstärke in nA). Markiere die vier Messpunkte, an denen der Strom ein Minimum hat.',
    targets: [
      [8, 2],
      [13, 3],
      [18, 3],
      [23, 2],
    ],
    xMax: 25,
    yMin: 0,
    yMax: 12,
    markers: [
      [0, 0],
      [2, 2],
      [4, 6],
      [5, 8],
      [6, 5],
      [8, 2],
      [9, 6],
      [10, 9],
      [11, 6],
      [13, 3],
      [14, 6],
      [15, 10],
      [16, 7],
      [18, 3],
      [19, 7],
      [20, 11],
      [21, 7],
      [23, 2],
      [24, 5],
    ],
    solution: 'Punkte (8 | 2), (13 | 3), (18 | 3), (23 | 2)',
    explanation:
      'Ein Minimum liegt dort, wo die benachbarten Messpunkte höher liegen. Das gilt für (8 | 2), (13 | 3), (18 | 3) und (23 | 2). Der Abstand von etwa 5 V entspricht der Anregungsenergie 4,9 eV. Die Anstiege am Anfang und an den Randpunkten gehören nicht zu Minima.',
    fachwissen: FW_FH.kurve,
    instruction: 'Tippe die vier gesuchten Messpunkte an:',
  }),
  meter({
    key: 'fh-ampere-lesen',
    q: 'Bei einer bestimmten Beschleunigungsspannung zeigt das Messgerät am Auffänger eines Franck-Hertz-Versuchs die Stromstärke an. Lies sie ab.',
    instrument: 'amperemeter',
    mode: 'read',
    min: 0,
    max: 50,
    majorStep: 10,
    minorStep: 1,
    unit: 'nA',
    value: 37,
    range: 'Messbereich 0 … 50 nA',
    solution: '37 nA',
    explanation:
      'Die Skala läuft von 0 bis 50 nA. Zwischen zwei benannten Marken liegen 10 Abschnitte, jeder steht für 1 nA. Der Zeiger steht 7 Abschnitte hinter der Marke 30, die Stromstärke beträgt also 37 nA.',
    fachwissen: FW_FH.ablesen,
  }),
  val({
    key: 'fh-elektronen-pro-sekunde',
    q: 'Am Auffänger fließt im Franck-Hertz-Versuch die Stromstärke 40 nA (1 nA = 10⁻⁹ A). Mit e = 1,602·10⁻¹⁹ C: Wie viele Elektronen erreichen den Auffänger pro Sekunde? Gib das Ergebnis in Einheiten von 10¹¹ pro Sekunde an.',
    value: 2.5,
    unit: '10¹¹ pro Sekunde',
    eps: 0.03,
    explanation:
      'Es gilt N/t = I/e = 4,0·10⁻⁸ A / 1,602·10⁻¹⁹ C ≈ 2,50·10¹¹ pro Sekunde. Trotz dieser großen Zahl ist die Stromstärke winzig, weil ein einzelnes Elektron nur eine sehr kleine Ladung trägt.',
    fachwissen: FW_FH.stromZahl,
  }),
  mc({
    key: 'fh-stromabfall',
    q: 'Im Franck-Hertz-Versuch sinkt die Stromstärke am Auffänger plötzlich, wenn die Beschleunigungsspannung etwas über 4,9 V erhöht wird. Wie erklärt man das?',
    correct: 'Die Elektronen geben ihre Energie an Hg-Atome ab und überwinden die Gegenspannung nicht.',
    wrong: [
      'Die Hg-Atome nehmen die Elektronen auf und werden dadurch insgesamt negativ geladen.',
      'Die Elektronen werden zu schnell und fliegen am Auffänger einfach vorbei, ohne ihn zu treffen.',
      'Der Glühdraht gibt bei höherer Spannung weniger Elektronen ab, der Strom sinkt.',
    ],
    explanation:
      'Erreichen die Elektronen kurz vor dem Gitter die Energie 4,9 eV, regen sie Hg-Atome an und verlieren dabei fast ihre ganze Energie. Hinter dem Gitter fehlt ihnen die Energie, um gegen die kleine Gegenspannung den Auffänger zu erreichen, der Strom bricht ein. Mit weiter steigender Spannung nimmt der Strom wieder zu.',
    fachwissen: FW_FH.abfall,
  }),
  mc({
    key: 'fh-elastisch',
    q: 'Elektronen mit weniger als 4,9 eV verlieren beim Stoß mit Quecksilberatomen praktisch keine Energie. Wie erklärt man das?',
    correct: 'Die Atome können nicht angeregt werden und sind viel schwerer, der Stoß ist elastisch.',
    wrong: [
      'Die Elektronen werden unterhalb von 4,9 eV bereits vom Gitter vollständig abgefangen.',
      'Quecksilberatome nehmen bei kleiner Elektronenenergie jede beliebige Energie auf.',
      'Das Elektron wird bei jedem Stoß vollständig im Quecksilberatom absorbiert und bleibt dort.',
    ],
    explanation:
      'Unterhalb der Anregungsenergie gibt es für das Atom keinen erlaubten Zustand, in den es übergehen könnte. Wegen des großen Massenunterschieds (ein Quecksilberatom ist rund 370 000-mal schwerer als ein Elektron) ändert sich beim elastischen Stoß nur die Flugrichtung, die Energie des Elektrons bleibt nahezu gleich.',
    fachwissen: FW_FH.stoss,
  }),
  mc({
    key: 'fh-befund-niveaus',
    q: 'Welcher Befund im Franck-Hertz-Versuch zeigt, dass Quecksilberatome Energie nur in bestimmten Portionen aufnehmen?',
    correct: 'Die Strommaxima folgen im gleichen Spannungsabstand von etwa 4,9 V.',
    wrong: [
      'Der Strom steigt mit der Spannung gleichmäßig an, ohne Maxima.',
      'Der Strom hat bei allen Spannungen praktisch denselben Wert.',
      'Der Strom wird mit wachsender Spannung stetig kleiner.',
    ],
    explanation:
      'Nähmen die Atome beliebige Energiebeträge auf, würde der Strom keine regelmäßigen Einbrüche zeigen. Die gleichmäßige Wiederholung im Abstand von 4,9 V bedeutet, dass die Elektronen jeweils genau 4,9 eV abgeben können und keine kleineren Beträge. Das belegt diskrete Energieniveaus.',
    fachwissen: FW_FH.befund,
  }),
  multi({
    key: 'fh-aussagen',
    q: 'Welche Aussagen zum Franck-Hertz-Versuch mit Quecksilber treffen zu?',
    correct: [
      'Die kleinste Energie, die ein Hg-Atom im Grundzustand aufnehmen kann, beträgt etwa 4,9 eV.',
      'Die angeregten Hg-Atome senden ultraviolette Strahlung aus.',
      'Der Abstand der Strommaxima in Volt stimmt zahlenmäßig mit der Anregungsenergie in eV überein.',
    ],
    wrong: [
      'Elektronen mit mehr als 4,9 eV geben beim Stoß stets ihre ganze Energie ab.',
      'Oberhalb von 20 V verschwinden die Strommaxima vollständig.',
      'Der Strom steigt oberhalb von 4,9 V immer an, weil mehr Elektronen entstehen.',
    ],
    explanation:
      'Die Anregungsenergie 4,9 eV ist der kleinste Energiebetrag, den ein Hg-Atom aufnimmt. Das abstrahlende Atom sendet UV-Licht der Wellenlänge 253,7 nm aus. Elektronen mit mehr Energie geben nur 4,9 eV ab (oder ein Vielfaches bei weiteren Stößen) und behalten den Rest. Die Maxima wiederholen sich im Abstand von etwa 4,9 V.',
    fachwissen: FW_FH.aussagen,
  }),
  sort({
    key: 'fh-versuchsablauf',
    q: 'Ordne die Vorgänge im Franck-Hertz-Versuch in der Reihenfolge, in der ein Elektron sie durchläuft.',
    labels: [
      'Austritt aus der Glühkathode',
      'Beschleunigung zum Gitter',
      'Anregung eines Quecksilberatoms bei einem Stoß',
      'Abbremsung durch die Gegenspannung hinter dem Gitter',
      'Nachweis als Strom am Auffänger',
    ],
    explanation:
      'Die Elektronen treten aus der Glühkathode aus und werden durch das Feld zwischen Kathode und Gitter beschleunigt. Sobald sie 4,9 eV erreicht haben, können sie ein Atom anregen. Hinter dem Gitter bremst die kleine Gegenspannung. Nur Elektronen, die genug Energie behalten haben, erreichen den Auffänger und tragen zum Strom bei.',
    fachwissen: FW_FH.ablauf,
  }),
  pairs({
    key: 'fh-bauteile',
    q: 'Ordne jedem Teil des Franck-Hertz-Aufbaus seine Aufgabe zu.',
    pairs: [
      ['Glühkathode', 'liefert die freien Elektronen'],
      ['Gitter', 'beendet die Beschleunigung, die Elektronen fliegen hindurch'],
      ['Quecksilberdampf', 'Stoßpartner mit diskreten Anregungsenergien'],
      ['Auffänger mit Gegenspannung', 'weist nur ausreichend energiereiche Elektronen nach'],
    ],
    extra: 'misst die Temperatur des Dampfes im Rohr',
    explanation:
      'Aus der Glühkathode treten Elektronen aus, das Gitter definiert das Ende der Beschleunigungsstrecke. Der verdünnte Quecksilberdampf liefert die Stoßpartner. Durch die kleine Gegenspannung am Auffänger gelangen nur Elektronen mit genügend Restenergie zur Elektrode, deshalb zeigt der Strom die Energieverluste an.',
    fachwissen: FW_FH.aufbau,
  }),
  cause({
    key: 'fh-aenderung-wirkung',
    q: 'Der Versuch wird verändert. Ordne jeder Änderung die Wirkung auf die Messkurve zu.',
    pairs: [
      ['Die Beschleunigungsspannung wird auf über 10 V erhöht.', 'Es tritt ein zweites Strommaximum auf.'],
      ['Der Quecksilberdampf ist zu dünn (zu kalt).', 'Es gibt kaum Stöße, die Minima sind kaum ausgeprägt.'],
      ['Die Gegenspannung wird erhöht.', 'Der Strom wird insgesamt kleiner.'],
      ['Quecksilber wird durch Neon ersetzt.', 'Die Maxima haben einen anderen Abstand.'],
    ],
    extra: 'Der Abstand der Maxima wird bei jedem Stoß kleiner.',
    leftTitle: 'Änderung',
    rightTitle: 'Wirkung',
    explanation:
      'Ab etwa 9,8 V können Elektronen zweimal anregen, das zweite Maximum liegt kurz davor. Bei zu wenig Dampf finden kaum Stöße statt. Eine höhere Gegenspannung lässt weniger Elektronen den Auffänger erreichen. Neon hat eine andere Anregungsenergie, daher verschiebt sich der Abstand der Maxima.',
    fachwissen: FW_FH.aenderung,
  }),
  numline({
    key: 'fh-maxima-achse',
    q: 'Bei Quecksilber beträgt die Anregungsenergie 4,9 eV. Platziere auf der Spannungsachse (in V) die ersten vier Spannungen, bei denen die Elektronen genau die Energie für 1, 2, 3 bzw. 4 Anregungen erreicht haben (Kontaktspannung wird nicht beachtet). Gerundet auf 0,5 V genau.',
    min: 0,
    max: 25,
    step: 5,
    snap: 0.1,
    tolerance: 0.5,
    labelEvery: 5,
    items: [
      { id: 'a1', label: '1 mal', value: 4.9 },
      { id: 'a2', label: '2 mal', value: 9.8 },
      { id: 'a3', label: '3 mal', value: 14.7 },
      { id: 'a4', label: '4 mal', value: 19.6 },
    ],
    explanation:
      'Für n Anregungen muss die Spannung mindestens n · 4,9 V betragen: 4,9 V, 9,8 V, 14,7 V und 19,6 V. In der gemessenen Kurve liegen die Einbrüche des Stroms dicht oberhalb dieser Werte, der Abstand der Maxima beträgt immer etwa 4,9 V.',
    fachwissen: FW_FH.achse,
  }),
)

/**
 * Szenario-Gruppen: Aufgaben derselben Gruppe teilen eine Content-Identität (contentIds), damit
 * höchstens eine davon in einer Runde vorkommt (Regel 0c, uniqueRound.taskContentIds). Die
 * dedupeKeys bleiben verschieden. Jedes Thema behält danach mindestens 12 unabhängige Identitäten.
 */
const K = KEY
const SCENARIO_GROUPS: Record<string, string> = {
  // atommodell: Streuversuch (Beobachtung und Folgerung)
  [K + 'am-leerer-raum']: 'j12gk-lb4-szenario-streuversuch-folgerung',
  [K + 'am-streuversuch-schluss']: 'j12gk-lb4-szenario-streuversuch-folgerung',
  // atommodell: α-Teilchen mit 5,0 MeV (Annäherung und Geschwindigkeit)
  [K + 'am-kernannaeherung']: 'j12gk-lb4-szenario-alpha-5mev',
  [K + 'am-alpha-geschwindigkeit']: 'j12gk-lb4-szenario-alpha-5mev',
  // atommodell: Bohr-Bahnen im Wasserstoffatom (Radius und Geschwindigkeit)
  [K + 'am-bohr-radius-n3']: 'j12gk-lb4-szenario-bohr-bahnen',
  [K + 'am-bohr-geschwindigkeit-n4']: 'j12gk-lb4-szenario-bohr-bahnen',
  // spektrum: Balmer-Linien im Vergleich
  [K + 'sp-halpha']: 'j12gk-lb4-szenario-sp-balmer-lambda',
  [K + 'sp-lambda-ranking']: 'j12gk-lb4-szenario-sp-balmer-lambda',
  // kernhuelle: Größenordnungen von Kern und Atom
  [K + 'kh-groessenordnung-achse']: 'j12gk-lb4-szenario-kh-groessen',
  [K + 'kh-groessen-ranking']: 'j12gk-lb4-szenario-kh-groessen',
  // atomhuelle: Fluoreszenz UV 254 nm → grün 550 nm (Energiebilanz)
  [K + 'ah-stokes-verlust']: 'j12gk-lb4-szenario-ah-fluoreszenz-bilanz',
  [K + 'ah-energiebilanz-achse']: 'j12gk-lb4-szenario-ah-fluoreszenz-bilanz',
  // zerfall: Einflüsse auf die Zerfallskonstante
  [K + 'zf-lambda-bedingungen']: 'j12gk-lb4-szenario-zf-einfluss-lambda',
  [K + 'zf-aenderung-wirkung']: 'j12gk-lb4-szenario-zf-einfluss-lambda',
  // halbwert: C-14-Datierung (Rechnungen)
  [K + 'hw-c14-balken']: 'j12gk-lb4-szenario-hw-c14-rechnung',
  [K + 'hw-c14-holzkohle']: 'j12gk-lb4-szenario-hw-c14-rechnung',
  // arten: Nuklidkarte (β⁺-Feld und α-Verschiebung)
  [K + 'ar-nuklidkarte-beta-plus']: 'j12gk-lb4-szenario-ar-nuklidkarte',
  [K + 'ar-nuklidkarte-alpha']: 'j12gk-lb4-szenario-ar-nuklidkarte',
  // spaltung: Deuterium-Tritium-Fusion (Q-Wert und Vergleich je Nukleon)
  [K + 'sg-fusion-dt-q']: 'j12gk-lb4-szenario-sg-dt-fusion',
  [K + 'sg-pro-nukleon-vergleich']: 'j12gk-lb4-szenario-sg-dt-fusion',
  // franck-hertz: Energiebilanz eines Elektrons (Anzahl der Anregungen und Restenergie)
  [K + 'fh-anzahl-stoesse']: 'j12gk-lb4-szenario-fh-energiebilanz',
  [K + 'fh-restenergie']: 'j12gk-lb4-szenario-fh-energiebilanz',
  // franck-hertz: dasselbe U-I-Diagramm
  [K + 'fh-zweites-maximum']: 'j12gk-lb4-szenario-fh-diagramm',
  [K + 'fh-minima']: 'j12gk-lb4-szenario-fh-diagramm',
  // franck-hertz: Auffängerstrom (Ablesen und Elektronenzahl)
  [K + 'fh-ampere-lesen']: 'j12gk-lb4-szenario-fh-auffaengerstrom',
  [K + 'fh-elektronen-pro-sekunde']: 'j12gk-lb4-szenario-fh-auffaengerstrom',
}

const withScenarioGroups =
  (gen: Topic['generate']): Topic['generate'] =>
  (rng) => {
    const task = gen(rng)
    const group = task.dedupeKey ? SCENARIO_GROUPS[task.dedupeKey] : undefined
    return group ? { ...task, contentIds: [...(task.contentIds ?? []), group] } : task
  }

export const PHYSIK_J12GK_LB4_NEU_GENERATORS: Record<string, Topic['generate']> = {
  'ph-j12gk-lb4-atommodell': withScenarioGroups(atommodell),
  'ph-j12gk-lb4-spektrum': withScenarioGroups(spektrum),
  'ph-j12gk-lb4-kernhuelle': withScenarioGroups(kernhuelle),
  'ph-j12gk-lb4-atomhuelle': withScenarioGroups(atomhuelle),
  'ph-j12gk-lb4-zerfall': withScenarioGroups(zerfall),
  'ph-j12gk-lb4-halbwert': withScenarioGroups(halbwert),
  'ph-j12gk-lb4-arten': withScenarioGroups(arten),
  'ph-j12gk-lb4-spaltung': withScenarioGroups(spaltung),
  'ph-j12gk-lb4-franck-hertz': withScenarioGroups(franckHertz),
}
