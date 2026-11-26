/**
 * Physik Gymnasium Sachsen, JGS 12 Grundkurs, Wahlbereiche.
 * Neu-Aufgabenbanken für bisher leere Themen (händisch formuliert; neu: true / released: false,
 * nur für Prüfer und Entwickler sichtbar).
 *
 * Diese Datei liefert Generatoren für alle IDs in PHYSIK_J12GK_LBW_NEU_TOPIC_IDS:
 *
 *   - ph-j12gk-lbw-medizin     Strahlung in der Medizin
 *   - ph-j12gk-lbw-regenbogen  Regenbogen und Dispersion
 *
 * Handgeschriebene Geschwister (physik12gk.ts): ph-j12gk-lbw-anwendungen, -optik, -akustik und -schall
 * (die letzten beiden auf denselben Generator). Diese Fragen kommen hier nicht vor.
 *
 * Abgrenzung (nur gelesen, nichts geändert):
 * - regenbogen gegen K10 dispersion (Dispersion, Prisma, Spektralfarben) und K6 LBW Spektrum (Farbfolge,
 *   Newtons Versuche): hier Regenbogen (Brechung und Reflexion im Tropfen, Haupt- und Nebenbogen, Winkel)
 *   mit Rechnung; Dispersion nur in ihrer Wirkung auf die Bogenlage.
 * - medizin: rein sachlich (Röntgen, CT, Szintigrafie, PET, Dosisbegriffe), keine Meinungsfragen und keine
 *   Gesundheitsratschläge; Grenzwerte kommen nicht vor (nicht per Abruf geprüft).
 *
 * Konventionen:
 * - Konstanten stehen in der Aufgabe: h = 6,63·10⁻³⁴ J·s, c = 3,00·10⁸ m/s, e = 1,602·10⁻¹⁹ C,
 *   m_e = 9,11·10⁻³¹ kg. Eingabe ohne Exponenten über Einheitenvorsätze (pm, keV, mGy).
 * - Medizin: Halbwertszeiten stehen in der Aufgabe (Tc-99m: 6,0 h); Strahlungswichtungsfaktor α-Strahlung 20.
 * - Regenbogen: Brechzahl von Wasser n = 1,33 (Rot 1,331, Violett 1,343 als gerundete Werte); Tropfen als
 *   Kugel; Ablenkung δ = 180° + 2α − 4β (eine Reflexion), δ = 360° + 2α − 6β (zwei Reflexionen);
 *   Beobachtungswinkel zum Gegenpunkt der Sonne ε = 180° − δ bzw. δ − 180°.
 * - Das Koordinatengitter beschriftet die Achsen nur mit x und y: Größen und Einheiten stehen in der Frage.
 *
 * Regeln (docs/PHYSIK-GYM-AUSBAU-PLAN.md, physik-agent-regeln, physik-content-auftrag-p5):
 * - Alles bleibt neu: true / released: false (kein Thema der Oberstufe ist freigegeben); freigegebene
 *   Generatoren werden nicht angefasst. HAND_WRITTEN gewinnt bei Überschneidung.
 * - Grundkurs-Niveau (Formelsammlung Sek II); Leistungskurs-Tiefe (Integrale, Differentialgleichungen)
 *   nicht vorwegnehmen.
 * - Mindestens 12 unabhängige Identitäten je Thema (SCENARIO_GROUPS), eigener dedupeKey je Aufgabe
 *   (Präfix ph:j12gkn:), Einfachauswahl höchstens 35 %, Rechnen höchstens 50 %.
 * - Das vor dem Prüfen sichtbare Fachwissen nennt nie die konkrete Antwort.
 * Prüfen: npx vitest run physikNeuQuality -t "J12GK LBW"
 */
import type { Rng } from '../lib/rng'
import {
  causeEffectTask,
  choicePickTask,
  coordinateClickTask,
  dragDropSortTask,
  mixedVariants,
  multiSelectTask,
  numberLineMultiTask,
  pairMatchTask,
  valueTask,
} from './taskHelpers'
import type { Task, Topic } from './types'

export const PHYSIK_J12GK_LBW_NEU_TOPIC_IDS: readonly string[] = [
  'ph-j12gk-lbw-medizin',
  'ph-j12gk-lbw-regenbogen',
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

interface ClickSpec {
  key: string
  q: string
  points: Array<{ x: number; y: number }>
  xRange: [number, number]
  yRange: [number, number]
  markers?: Array<{ x: number; y: number; label?: string }>
  solution: string
  why: string
  fw: string
  instruction?: string
}

/** Punkte im Koordinatensystem antippen (coordinateClickTask). */
const click =
  (s: ClickSpec) =>
  (): Task =>
    coordinateClickTask({
      question: s.q,
      x: s.points[0]!.x,
      y: s.points[0]!.y,
      ...(s.points.length > 1 ? { points: s.points } : {}),
      xRange: s.xRange,
      yRange: s.yRange,
      ...(s.markers ? { markers: s.markers } : {}),
      solution: s.solution,
      explanation: s.why,
      fachwissen: { text: s.fw },
      dedupeKey: K + s.key,
      ...(s.instruction ? { instruction: s.instruction } : {}),
    })

// ─── ph-j12gk-lbw-medizin: Strahlung in der Medizin ───────────────────────────

const medizin: Topic['generate'] = mixedVariants(
  val({
    key: 'med-lambda-min',
    q: 'Eine Röntgenröhre arbeitet mit der Beschleunigungsspannung 80 kV. Wie groß ist die kleinste Wellenlänge ihres Röntgenspektrums? Gib das Ergebnis in pm an (1 pm = 10⁻¹² m; h = 6,63·10⁻³⁴ J·s, c = 3,00·10⁸ m/s, e = 1,602·10⁻¹⁹ C).',
    value: 15.5,
    unit: 'pm',
    eps: 0.3,
    why: 'Die Elektronen haben die Energie e·U. Im Grenzfall wandelt ein Elektron sie vollständig in ein Photon um: e·U = h·c/λ_min. Also ist λ_min = h·c/(e·U) = 6,63·10⁻³⁴ J·s · 3,00·10⁸ m/s / (1,602·10⁻¹⁹ C · 8,0·10⁴ V) ≈ 1,55·10⁻¹¹ m = 15,5 pm.',
    fw: 'Ein Elektron, das die Spannung U durchlaufen hat, besitzt die kinetische Energie e·U. Ein Photon der Wellenlänge λ hat die Energie h·c/λ; die kürzeste Wellenlänge gehört zur größten Photonenenergie.',
  }),
  val({
    key: 'med-halbwertsdicke',
    q: 'Für eine bestimmte Röntgenstrahlung hat ein Material die Halbwertsdicke 2,0 cm: Nach jeweils 2,0 cm Schichtdicke halbiert sich die Intensität. Welcher Anteil der ursprünglichen Intensität gelangt durch eine 6,0 cm dicke Schicht? Gib das Ergebnis in % an.',
    value: 12.5,
    unit: '%',
    eps: 0.2,
    why: 'Die Schicht entspricht 6,0 cm / 2,0 cm = 3 Halbwertsdicken. Die Intensität sinkt auf (1/2)³ = 1/8 = 12,5 % des Anfangswerts.',
    fw: 'Beim Durchgang durch Materie wird Röntgenstrahlung exponentiell geschwächt. Nach n Halbwertsdicken beträgt die Intensität den Anteil (1/2)ⁿ der Anfangsintensität.',
  }),
  val({
    key: 'med-tc-aktivitaet',
    q: 'Für eine Szintigrafie wird Technetium-99m (Halbwertszeit 6,0 h) mit der Anfangsaktivität 600 MBq bereitgestellt. Welche Aktivität hat das Präparat 18 h später noch? Gib das Ergebnis in MBq an.',
    value: 75,
    unit: 'MBq',
    eps: 1,
    why: '18 h entsprechen 18 h / 6,0 h = 3 Halbwertszeiten. Die Aktivität sinkt auf 600 MBq · (1/2)³ = 600 MBq / 8 = 75 MBq.',
    fw: 'Die Aktivität einer radioaktiven Probe halbiert sich nach jeder Halbwertszeit. Nach der Zeit t gilt A = A₀ · (1/2)^(t/T½).',
  }),
  val({
    key: 'med-pet-quant',
    q: 'Bei der Paarvernichtung zerstrahlen ein Positron und ein Elektron, beide in Ruhe, in zwei gleich energiereiche Photonen. Berechne die Energie eines Photons aus der Ruheenergie des Elektrons. Gib das Ergebnis in keV an (m_e = 9,11·10⁻³¹ kg, c = 3,00·10⁸ m/s, e = 1,602·10⁻¹⁹ C).',
    value: 511.8,
    unit: 'keV',
    eps: 8,
    why: 'Jedes Photon erhält die Ruheenergie eines Teilchens: E = m_e·c² = 9,11·10⁻³¹ kg · (3,00·10⁸ m/s)² = 8,20·10⁻¹⁴ J. Mit 1 eV = 1,602·10⁻¹⁹ J folgt E ≈ 5,12·10⁵ eV ≈ 512 keV. Der Tabellenwert der Ruheenergie des Elektrons ist 511 keV; die kleine Abweichung kommt von den gerundeten Konstanten. Beide Angaben gelten als richtig.',
    fw: 'Masse und Energie sind über E = m·c² verknüpft. Zur Umrechnung von Joule in Elektronenvolt teilt man durch die Elementarladung: 1 eV = 1,602·10⁻¹⁹ J.',
  }),
  val({
    key: 'med-dosis',
    q: 'Ein 3,0 kg schweres Gewebestück absorbiert bei einer Bestrahlung die Strahlungsenergie 0,45 J. Wie groß ist die Energiedosis? Gib das Ergebnis in mGy an.',
    value: 150,
    unit: 'mGy',
    eps: 1,
    why: 'Die Energiedosis ist D = E/m = 0,45 J / 3,0 kg = 0,15 J/kg = 0,15 Gy = 150 mGy.',
    fw: 'Die Energiedosis gibt an, wie viel Strahlungsenergie je Masse im Gewebe absorbiert wird: D = E/m. Ihre Einheit ist das Gray, 1 Gy = 1 J/kg.',
  }),
  val({
    key: 'med-aequivalent',
    q: 'Ein Gewebe erhält durch α-Strahlung die Energiedosis 0,20 mGy. Der Strahlungswichtungsfaktor für α-Strahlung beträgt 20. Wie groß ist die Äquivalentdosis? Gib das Ergebnis in mSv an.',
    value: 4,
    unit: 'mSv',
    eps: 0.05,
    why: 'Die Äquivalentdosis ist H = w_R · D = 20 · 0,20 mGy = 4,0 mSv. Bei gleicher Energiedosis wirkt α-Strahlung biologisch also deutlich stärker als Röntgen- oder γ-Strahlung (w_R = 1).',
    fw: 'Die Äquivalentdosis berücksichtigt über den Strahlungswichtungsfaktor w_R die unterschiedliche biologische Wirksamkeit der Strahlungsarten: H = w_R · D. Ihre Einheit ist das Sievert, 1 Sv = 1 J/kg.',
  }),
  click({
    key: 'med-click-lambda',
    q: 'Eine Röntgenröhre arbeitet mit der Beschleunigungsspannung 124 kV. Tippe im Diagramm die kleinste Wellenlänge des Spektrums an. Waagerechte Achse x: Wellenlänge λ in pm (1 pm = 10⁻¹² m), senkrechte Achse y: nur zur Orientierung, die gesuchte Marke liegt auf der waagerechten Achse (y = 0). Konstanten: h = 6,63·10⁻³⁴ J·s, c = 3,00·10⁸ m/s, e = 1,602·10⁻¹⁹ C.',
    points: [{ x: 10, y: 0 }],
    xRange: [0, 16],
    yRange: [0, 5],
    solution: 'Punkt (10 | 0)',
    why: 'Es gilt λ_min = h·c/(e·U) = 6,63·10⁻³⁴ J·s · 3,00·10⁸ m/s / (1,602·10⁻¹⁹ C · 1,24·10⁵ V) ≈ 1,00·10⁻¹¹ m = 10 pm.',
    fw: 'Die größte Photonenenergie einer Röntgenröhre ist die kinetische Energie e·U der Elektronen. Ein Photon dieser Energie hat die kürzeste Wellenlänge des Spektrums, nämlich h·c/(e·U).',
    instruction: 'Tippe auf den gesuchten Punkt im Koordinatensystem:',
  }),
  click({
    key: 'med-click-zerfall',
    q: 'Das Präparat Technetium-99m (Halbwertszeit 6 h) hat zu Beginn die Aktivität 800 MBq. Trage die Aktivität zu den Zeiten t = 6 h, 12 h und 18 h ein. Waagerechte Achse x: Zeit t in h, senkrechte Achse y: Aktivität A in Einheiten von 100 MBq.',
    points: [
      { x: 6, y: 4 },
      { x: 12, y: 2 },
      { x: 18, y: 1 },
    ],
    xRange: [0, 20],
    yRange: [0, 9],
    solution: 'Punkte (6 | 4), (12 | 2) und (18 | 1)',
    why: 'Nach jeder Halbwertszeit halbiert sich die Aktivität: 800 MBq → 400 MBq → 200 MBq → 100 MBq. In Einheiten von 100 MBq sind das die Werte 4, 2 und 1 bei 6 h, 12 h und 18 h. Die Punkte liegen auf einer fallenden Exponentialkurve.',
    fw: 'Für den radioaktiven Zerfall gilt A = A₀ · (1/2)^(t/T½). Trägt man die Aktivität über der Zeit auf, ergibt sich eine abnehmende Kurve, die sich der Zeitachse nähert, ohne sie zu erreichen.',
    instruction: 'Tippe nacheinander die drei gesuchten Punkte im Koordinatensystem an:',
  }),
  nl({
    key: 'med-numberline-energien',
    q: 'Ordne drei Photonenenergien auf einer Skala in keV ein: (1) die größte Photonenenergie, die eine Röntgenröhre bei 60 kV erzeugen kann; (2) das γ-Quant von Technetium-99m mit der Energie 140 keV; (3) eines der beiden Vernichtungsquanten bei der Paarvernichtung von Positron und Elektron, berechnet aus m_e·c² (m_e = 9,11·10⁻³¹ kg, c = 3,00·10⁸ m/s, e = 1,602·10⁻¹⁹ C).',
    min: 0,
    max: 600,
    step: 100,
    labelEvery: 1,
    snap: 1,
    tolerance: 20,
    items: [
      { id: 'roe', label: 'Röntg.', value: 60 },
      { id: 'tc', label: 'Tc-99m', value: 140 },
      { id: 'pet', label: 'PET', value: 512 },
    ],
    solution: 'Röntgenröhre 60 keV; Tc-99m 140 keV; Vernichtungsquant ≈ 512 keV',
    why: 'Ein Elektron, das 60 kV durchläuft, hat 60 keV; mehr Energie kann ein Röntgenphoton nicht erhalten. Das Tc-Quant hat 140 keV. Ein Vernichtungsquant trägt die Ruheenergie m_e·c² ≈ 512 keV.',
    fw: 'Die Energie von Photonen gibt man in Elektronenvolt an: 1 eV ist die Energie, die ein Teilchen mit der Elementarladung beim Durchlaufen von 1 V gewinnt. Daraus folgt für eine Röntgenröhre, welche Photonenenergie höchstens möglich ist.',
    instruction: 'Ziehe jede Marke auf die passende Energie in keV.',
  }),
  mc({
    key: 'med-kontrast',
    q: 'Auf einer Röntgenaufnahme zeichnen sich Knochen deutlich vom umgebenden Weichgewebe ab. Was ist die Ursache?',
    right: 'Knochen schwächen die Röntgenstrahlung stärker, deshalb kommt dahinter weniger an.',
    wrong: [
      'Weichgewebe absorbiert die Strahlung vollständig, Knochen lässt sie ungeschwächt durch.',
      'Knochen senden bei der Bestrahlung selbst Röntgenstrahlung aus, die den Detektor erreicht.',
      'Knochen brechen die Röntgenstrahlung wie eine Linse und bündeln sie auf den Detektor.',
    ],
    why: 'Die Schwächung der Röntgenstrahlung hängt von Dichte und Ordnungszahl der durchstrahlten Atome ab. Knochen enthalten viel Calcium und schwächen daher stärker als Weichgewebe. Hinter dem Knochen kommt weniger Strahlung an, der Detektor zeigt dort einen anderen Grauwert.',
    fw: 'Ein Röntgenbild ist ein Schattenbild: Es zeigt, wie stark die Strahlung auf ihrem Weg durch den Körper geschwächt wird. Unterschiede in der Schwächung machen Strukturen sichtbar.',
  }),
  mc({
    key: 'med-kreuzfeuer',
    q: 'Bei einer Strahlentherapie wird ein Tumor aus mehreren Richtungen bestrahlt. Welchen physikalischen Vorteil hat dieses Vorgehen?',
    right: 'Die Dosisanteile addieren sich im Tumor, davor und danach wirkt nur ein Bündel.',
    wrong: [
      'Die Strahlenbündel löschen sich im umliegenden Gewebe durch Interferenz gegenseitig aus.',
      'Jedes Strahlenbündel wird stärker, je mehr Bündel gleichzeitig durch den Körper laufen.',
      'Die Strahlung wird im Gewebe nicht absorbiert, wenn sie aus mehreren Richtungen kommt.',
    ],
    why: 'Alle Bündel kreuzen sich im Tumor, dort addieren sich ihre Dosisanteile. Auf dem Weg dorthin trägt jedes Bündel nur zu einem kleinen Teil der Dosis bei. Interferenz und Verstärkung spielen bei dieser Überlagerung der Energiedosen keine Rolle.',
    fw: 'Energiedosen verschiedener Strahlenbündel addieren sich an jedem Ort. Durch eine geschickte Anordnung der Bündel lässt sich die Dosis im Zielvolumen von der im übrigen Gewebe trennen.',
  }),
  ms({
    key: 'med-ms-ionisierend',
    q: 'Bei welchen Verfahren wird ionisierende Strahlung genutzt?',
    right: [
      'Computertomografie (CT)',
      'Szintigrafie mit einem γ-Strahler',
      'Positronen-Emissions-Tomografie (PET)',
    ],
    wrong: [
      'Ultraschalluntersuchung (Sonografie)',
      'Magnetresonanztomografie (MRT)',
    ],
    why: 'CT arbeitet mit Röntgenstrahlung, Szintigrafie und PET mit γ-Strahlung aus Radiopharmaka. Ultraschall ist eine mechanische Welle, die MRT nutzt Magnetfelder und Radiowellen; beide sind nicht ionisierend.',
    fw: 'Ionisierende Strahlung hat genug Energie, um Atome zu ionisieren. Röntgen- und γ-Strahlung gehören dazu, mechanische Wellen und Radiowellen dagegen nicht.',
  }),
  ms({
    key: 'med-ms-gray-sievert',
    q: 'Welche Aussagen über die Dosisgrößen Gray und Sievert sind richtig?',
    right: [
      '1 Gy bedeutet 1 J absorbierte Strahlungsenergie je kg Gewebe.',
      'Das Sievert berücksichtigt über Wichtungsfaktoren die unterschiedliche biologische Wirksamkeit.',
      'Bei Röntgen- und γ-Strahlung hat die Äquivalentdosis in Sv denselben Zahlenwert wie die Energiedosis in Gy.',
    ],
    wrong: [
      'Das Sievert gibt die Zahl der Zerfälle pro Sekunde in der Strahlenquelle an.',
      'Bei gleicher Energiedosis wirkt α-Strahlung biologisch schwächer als Röntgenstrahlung.',
      'Die Energiedosis hängt nur von der Strahlungsart, nicht von der absorbierten Energie ab.',
    ],
    why: 'Die Energiedosis D = E/m wird in Gray gemessen, die Äquivalentdosis H = w_R · D in Sievert. Für Röntgen- und γ-Strahlung ist w_R = 1, für α-Strahlung 20. Die Zahl der Zerfälle pro Sekunde ist die Aktivität (Bq).',
    fw: 'Zwischen Aktivität, Energiedosis und Äquivalentdosis wird sorgfältig unterschieden. Jede Größe hat ihre eigene Einheit und beschreibt einen anderen Aspekt der Strahlung.',
  }),
  pm({
    key: 'med-pm-verfahren',
    q: 'Ordne jedem bildgebenden Verfahren sein Prinzip zu.',
    pairs: [
      ['Röntgenaufnahme', 'Eine Röhre durchstrahlt den Körper; unterschiedliche Schwächung zeichnet Strukturen ab.'],
      ['Computertomografie', 'Die Röhre rotiert; ein Rechner berechnet Schnittbilder aus vielen Richtungen.'],
      ['Szintigrafie', 'Ein Radiopharmakon sendet γ-Strahlung aus; eine Gammakamera erfasst die Verteilung.'],
      ['PET', 'Zwei gleich energiereiche Quanten in entgegengesetzter Richtung markieren den Ort einer Vernichtung.'],
    ],
    why: 'Die Röntgenaufnahme ist ein Schattenbild der Schwächung. Die CT verrechnet viele Projektionen zu Schichtbildern. Bei Szintigrafie und PET stammt die Strahlung aus dem Körper selbst, bei der PET aus der Paarvernichtung.',
    fw: 'Bildgebende Verfahren der Nuklearmedizin messen Strahlung, die aus dem Körper kommt. Verfahren der Röntgendiagnostik messen dagegen, wie Strahlung von außen im Körper geschwächt wird.',
  }),
  pm({
    key: 'med-pm-dosisgroessen',
    q: 'Ordne jeder Größe aus dem Strahlenschutz ihre Bedeutung zu.',
    pairs: [
      ['Aktivität (Bq)', 'Anzahl der Kernzerfälle je Sekunde in der Strahlenquelle.'],
      ['Energiedosis (Gy)', 'Vom Gewebe absorbierte Strahlungsenergie je Kilogramm.'],
      ['Äquivalentdosis (Sv)', 'Energiedosis, mit dem Wichtungsfaktor der Strahlungsart multipliziert.'],
      ['Effektive Dosis (Sv)', 'Summe der mit Gewebewichtungsfaktoren gewichteten Organdosen des ganzen Körpers.'],
    ],
    why: 'Die Aktivität zählt Zerfälle in der Quelle. Die Energiedosis misst die absorbierte Energie je Masse. Die Äquivalentdosis gewichtet sie mit dem Strahlungswichtungsfaktor, die effektive Dosis zusätzlich mit Gewebewichtungsfaktoren, weil Organe unterschiedlich strahlenempfindlich sind.',
    fw: 'Im Strahlenschutz unterscheidet man Größen, die die Quelle beschreiben, und Größen, die die Wirkung auf den Körper beschreiben. Gray und Sievert haben dieselbe Dimension J/kg, bedeuten aber Verschiedenes.',
  }),
  srt({
    key: 'med-sort-szinti',
    q: 'Ordne die Schritte einer Szintigrafie in der richtigen Reihenfolge.',
    inOrder: [
      'Ein Radiopharmakon wird verabreicht',
      'Es reichert sich im Zielorgan an',
      'Das Organ sendet γ-Quanten aus, die den Körper verlassen',
      'Eine Gammakamera registriert die Quanten ortsaufgelöst',
      'Ein Rechner erzeugt ein Bild der Aktivitätsverteilung',
    ],
    why: 'Zuerst gelangt das Radiopharmakon in den Körper und reichert sich dort an. Seine γ-Quanten durchdringen das Gewebe, die Gammakamera zählt sie nach Ort, und ein Rechner setzt daraus das Bild zusammen.',
    fw: 'Bei der Szintigrafie liegt die Strahlungsquelle im Körper. Das Bild zeigt deshalb, wo sich der radioaktive Stoff aufhält, nicht, wie dicht das Gewebe ist.',
  }),
  ce({
    key: 'med-ce-roehre',
    q: 'Ordne jeder Änderung an einer Röntgenröhre die Wirkung auf die Strahlung zu.',
    pairs: [
      ['Die Beschleunigungsspannung wird erhöht.', 'Die kleinste Wellenlänge sinkt, die Strahlung durchdringt Gewebe besser.'],
      ['Der Röhrenstrom wird erhöht.', 'Mehr Elektronen treffen je Sekunde auf die Anode; die Intensität steigt, die kleinste Wellenlänge bleibt.'],
      ['Das Anodenmaterial wird gewechselt.', 'Die Lage der charakteristischen Linien ändert sich, die kleinste Wellenlänge bleibt.'],
      ['Ein Aluminiumfilter wird vor die Röhre gesetzt.', 'Weiche, langwellige Anteile werden herausgefiltert, die mittlere Photonenenergie steigt.'],
    ],
    why: 'Die kleinste Wellenlänge hängt nur von der Spannung ab: λ_min = h·c/(e·U). Der Röhrenstrom bestimmt, wie viele Elektronen pro Sekunde auf die Anode treffen. Die Linien sind für das Anodenmaterial charakteristisch. Ein Filter schwächt vor allem die langwelligen Anteile.',
    fw: 'Das Röntgenspektrum besteht aus einem kontinuierlichen Bremsspektrum und aus charakteristischen Linien. Spannung, Strom, Anodenmaterial und Filter wirken auf unterschiedliche Merkmale dieses Spektrums.',
    leftTitle: 'Änderung',
    rightTitle: 'Wirkung',
  }),
  srt({
    key: 'med-sort-hounsfield',
    q: 'Ordne diese Gewebe in einem CT-Bild nach ihrer Hounsfield-Zahl, beginne mit der kleinsten.',
    inOrder: ['Lungengewebe (luftgefüllt)', 'Fettgewebe', 'Wasser', 'Knochen'],
    why: 'Luftgefülltes Lungengewebe schwächt die Strahlung am wenigsten und hat sehr stark negative Zahlen. Fett liegt knapp unter Wasser (0 HU), Knochen schwächt am stärksten und hat die größten Zahlen.',
    fw: 'Die Hounsfield-Skala legt Wasser auf 0 HU und Luft auf −1000 HU fest. Je stärker ein Gewebe die Röntgenstrahlung schwächt, desto größer ist seine Hounsfield-Zahl.',
  }),
  mc({
    key: 'med-pet-koinzidenz',
    q: 'Bei der PET sprechen zwei gegenüberliegende Detektoren des Rings fast gleichzeitig an. Was folgt daraus für den Ort der Vernichtung?',
    right: 'Er liegt auf der Verbindungslinie zwischen den beiden angesprochenen Detektoren.',
    wrong: [
      'Er liegt genau in der Mitte des Detektorrings, unabhängig davon, welche Detektoren ansprechen.',
      'Er liegt unmittelbar an dem Detektor, der zuerst angesprochen hat.',
      'Er lässt sich nicht eingrenzen, weil die Quanten in beliebige Richtungen fliegen.',
    ],
    why: 'Die beiden Vernichtungsquanten laufen in entgegengesetzte Richtungen. Sprechen zwei Detektoren innerhalb eines sehr kurzen Zeitfensters an, stammen sie wahrscheinlich vom selben Ereignis, und der Ort liegt auf der Linie dazwischen. Viele solcher Linien ergeben die Verteilung des Radiopharmakons.',
    fw: 'Koinzidenz bedeutet, dass zwei Messsignale innerhalb eines sehr kurzen Zeitfensters eintreffen. Man nutzt sie, um zusammengehörige Ereignisse von zufälligen Störsignalen zu unterscheiden.',
  }),
  mc({
    key: 'med-ct-prinzip',
    q: 'Wodurch unterscheidet sich ein CT-Schnittbild grundlegend von einer einzelnen Röntgenaufnahme?',
    right: 'Es wird aus Messungen unter vielen Richtungen berechnet und zeigt eine Einzelschicht.',
    wrong: [
      'Es entsteht aus Strahlung, die der Körper selbst aussendet und die von außen gemessen wird.',
      'Es nutzt Schallwellen statt Röntgenstrahlung und zeigt deshalb mehr Details im Weichgewebe.',
      'Es entsteht mit einer einzigen Durchstrahlung, nur die Auflösung des Detektors ist besser.',
    ],
    why: 'Bei der CT misst ein Detektor die Schwächung unter vielen Durchstrahlungsrichtungen. Ein Rechner berechnet daraus die Schwächung in jedem Volumenelement einer Schicht. Eine einzelne Aufnahme überlagert dagegen alle Strukturen entlang des Strahls.',
    fw: 'Eine Röntgenaufnahme zeigt die Summe der Schwächung entlang jedes Strahls und überlagert damit alle Gewebe auf dem Weg. Für Schnittbilder braucht man Messungen unter vielen verschiedenen Winkeln.',
  }),
)

// ─── ph-j12gk-lbw-regenbogen: Regenbogen und Dispersion ───────────────────────

const regenbogen: Topic['generate'] = mixedVariants(
  val({
    key: 'reg-beta',
    q: 'Ein Sonnenstrahl trifft unter dem Einfallswinkel α = 59° auf einen kugelförmigen Wassertropfen (n = 1,33). Wie groß ist der Brechungswinkel β im Tropfen? Gib das Ergebnis in ° an.',
    value: 40.1,
    unit: '°',
    eps: 0.2,
    why: 'Aus dem Brechungsgesetz sin α = n · sin β folgt sin β = sin 59° / 1,33 = 0,857 / 1,33 = 0,645. Damit ist β ≈ 40,1°.',
    fw: 'Beim Übergang von Luft in Wasser wird Licht zum Lot hin gebrochen. Das Brechungsgesetz lautet sin α = n · sin β, wobei α und β von der Normalen aus gemessen werden.',
  }),
  val({
    key: 'reg-epsilon',
    q: 'Ein Strahl tritt unter α = 59° in einen Wassertropfen ein und wird dort mit dem Brechungswinkel β = 40° gebrochen. Er wird einmal an der Rückseite reflektiert und verlässt den Tropfen wieder. Unter welchem Winkel ε zur Verlängerung der Sonnenstrahlen (Richtung zum Gegenpunkt der Sonne) sieht ein Beobachter dieses Licht? Gib das Ergebnis in ° an.',
    value: 42,
    unit: '°',
    eps: 0.5,
    why: 'Die Gesamtablenkung ist δ = 180° + 2α − 4β = 180° + 118° − 160° = 138°. Der Beobachtungswinkel ist ε = 180° − δ = 42°. Das ist der Winkelradius des Hauptregenbogens um den Gegenpunkt der Sonne.',
    fw: 'Bei einer Reflexion im Tropfen wird der Strahl insgesamt um δ = 180° + 2α − 4β abgelenkt. Der Beobachter sieht das Licht unter dem Winkel ε = 180° − δ zur Verlängerung der Sonnenstrahlen.',
  }),
  val({
    key: 'reg-nebenbogen',
    q: 'Ein Sonnenstrahl trifft unter α = 72° auf einen Wassertropfen (n = 1,33), wird zweimal im Tropfen reflektiert und tritt wieder aus. Berechne den Winkel ε, unter dem man das Licht zur Verlängerung der Sonnenstrahlen sieht. Gib das Ergebnis in ° an.',
    value: 50.1,
    unit: '°',
    eps: 0.4,
    why: 'Aus sin β = sin 72° / 1,33 = 0,715 folgt β ≈ 45,6°. Die Ablenkung ist δ = 360° + 2α − 6β = 360° + 144° − 273,9° ≈ 230,1°. Der Beobachtungswinkel ist ε = δ − 180° ≈ 50,1°. Das entspricht dem Nebenbogen, der außerhalb des Hauptbogens liegt.',
    fw: 'Bei zwei Reflexionen im Tropfen wird der Strahl um δ = 360° + 2α − 6β abgelenkt. Weil δ dann größer als 180° ist, sieht man das Licht unter dem Winkel ε = δ − 180° zur Verlängerung der Sonnenstrahlen.',
  }),
  val({
    key: 'reg-dispersion-differenz',
    q: 'Rotes Licht (n = 1,331) und violettes Licht (n = 1,343) treffen beide unter α = 59° auf einen Wassertropfen. Um wie viel Grad unterscheiden sich die Brechungswinkel im Tropfen? Gib den Betrag der Differenz in ° an.',
    value: 0.43,
    unit: '°',
    eps: 0.06,
    why: 'Für Rot gilt sin β = 0,857 / 1,331 = 0,644, also β ≈ 40,09°. Für Violett gilt sin β = 0,857 / 1,343 = 0,638, also β ≈ 39,66°. Der Unterschied beträgt etwa 0,43°. Violett wird stärker zum Lot hin gebrochen.',
    fw: 'Die Brechzahl von Wasser hängt von der Wellenlänge ab; man nennt das Dispersion. Mit sin α = n · sin β erhält man deshalb für jede Farbe einen etwas anderen Brechungswinkel.',
  }),
  val({
    key: 'reg-scheitel',
    q: 'Die Sonne steht 28° über dem Horizont. Der Hauptregenbogen ist ein Kreisbogen mit dem Winkelradius 42° um den Gegenpunkt der Sonne, und dieser Gegenpunkt liegt 28° unter dem Horizont. Wie hoch über dem Horizont liegt der Scheitel des Bogens? Gib das Ergebnis in ° an.',
    value: 14,
    unit: '°',
    eps: 0.3,
    why: 'Der Gegenpunkt liegt 28° unter dem Horizont, der Bogen reicht 42° über den Gegenpunkt hinaus. Sein Scheitel liegt also 42° − 28° = 14° über dem Horizont.',
    fw: 'Der Regenbogen ist Teil eines Kreises um den Gegenpunkt der Sonne, der auf der Verlängerung der Sonnenstrahlen durch den Beobachter liegt. Die Höhe des Gegenpunkts unter dem Horizont ist so groß wie die Sonnenhöhe.',
  }),
  nl({
    key: 'reg-numberline-scheitel',
    q: 'Der Hauptregenbogen hat den Winkelradius 42°, der Nebenbogen 51° um den Gegenpunkt der Sonne. Wie hoch über dem Horizont liegen ihre Scheitel bei der Sonnenhöhe 20° bzw. 35°? Ordne die vier Scheitelhöhen in ° ein (H: Hauptbogen, N: Nebenbogen).',
    min: 0,
    max: 40,
    step: 5,
    labelEvery: 1,
    snap: 1,
    tolerance: 1,
    items: [
      { id: 'h20', label: 'H 20°', value: 22 },
      { id: 'n20', label: 'N 20°', value: 31 },
      { id: 'h35', label: 'H 35°', value: 7 },
      { id: 'n35', label: 'N 35°', value: 16 },
    ],
    solution: 'H bei 20°: 22°; N bei 20°: 31°; H bei 35°: 7°; N bei 35°: 16°',
    why: 'Die Scheitelhöhe ist der Winkelradius minus die Sonnenhöhe: Hauptbogen 42° − 20° = 22° und 42° − 35° = 7°; Nebenbogen 51° − 20° = 31° und 51° − 35° = 16°.',
    fw: 'Der Scheitel eines Regenbogens liegt um den Winkelradius des Bogens über dem Gegenpunkt der Sonne. Der Gegenpunkt liegt so weit unter dem Horizont, wie die Sonne darüber steht.',
    instruction: 'Ziehe jede Marke auf die passende Scheitelhöhe in °.',
  }),
  click({
    key: 'reg-click-minimum',
    q: 'Die Punkte zeigen die berechnete Gesamtablenkung δ von Sonnenstrahlen, die unter verschiedenen Einfallswinkeln α auf einen Wassertropfen treffen und einmal im Tropfen reflektiert werden. Waagerechte Achse x: α in Einheiten von 10°, senkrechte Achse y: δ in °. Bei welchem Punkt verlassen die Strahlen den Tropfen besonders dicht gebündelt und tragen so zum hellen Regenbogen bei?',
    points: [{ x: 6, y: 137 }],
    xRange: [3, 9],
    yRange: [135, 150],
    markers: [
      { x: 4, y: 144, label: 'α = 40°' },
      { x: 5, y: 139, label: 'α = 50°' },
      { x: 6, y: 137, label: 'α = 60°' },
      { x: 7, y: 140, label: 'α = 70°' },
      { x: 8, y: 149, label: 'α = 80°' },
    ],
    solution: 'Punkt (6 | 137), α ≈ 60°',
    why: 'Die Ablenkung δ(α) hat ein Minimum. Dort ändert sich δ mit α kaum: Viele benachbarte Strahlen verlassen den Tropfen unter fast demselben Winkel von etwa 138° und überlagern sich. Das erzeugt den hellen Rand des Hauptregenbogens bei ε = 180° − 138° = 42°.',
    fw: 'Sonnenlicht trifft unter allen Einfallswinkeln auf die Tropfen, und jeder Einfallswinkel führt zu einer eigenen Ablenkung. Wie viel Licht in eine bestimmte Richtung kommt, hängt davon ab, wie stark sich die Ablenkung ändert, wenn man den Einfallswinkel ein wenig verschiebt.',
    instruction: 'Tippe auf den gesuchten Punkt im Koordinatensystem:',
  }),
  mc({
    key: 'reg-violett-innen',
    q: 'Im Hauptregenbogen liegt Violett innen und Rot außen. Wie lässt sich das erklären?',
    right: 'Violett hat die größere Brechzahl und wird im Tropfen stärker abgelenkt, sein Winkel ε ist kleiner.',
    wrong: [
      'Violett hat die größere Wellenlänge und wird im Tropfen weniger abgelenkt, deshalb liegt es innen.',
      'Violett wird an der Rückseite des Tropfens stärker reflektiert, die Reflexion legt den Winkel fest.',
      'Rot wird beim Eintritt stärker gebrochen und läuft deshalb weiter nach außen als Violett.',
    ],
    why: 'Die Brechzahl von Wasser nimmt mit kürzerer Wellenlänge zu. Violettes Licht wird deshalb stärker gebrochen und insgesamt stärker abgelenkt. Weil ε = 180° − δ ist, sieht man es unter einem kleineren Winkel um den Gegenpunkt, also weiter innen.',
    fw: 'Wegen der Dispersion hat jede Farbe im Tropfen ihren eigenen Ablenkwinkel. Der Winkel ε, unter dem man eine Farbe sieht, folgt aus ihrer Gesamtablenkung durch ε = 180° − δ.',
  }),
  mc({
    key: 'reg-ruecken',
    q: 'Einen Regenbogen sieht man nur, wenn die Sonne im Rücken des Beobachters steht. Welche Ursache hat das?',
    right: 'Das Licht läuft nach der Reflexion grob zur Sonne zurück und erreicht so den Beobachter.',
    wrong: [
      'Der Tropfen reflektiert das Licht an seiner Vorderseite, sodass es seitlich wegläuft.',
      'Der Tropfen lenkt das Licht durch Totalreflexion an der Vorderseite zum Beobachter.',
      'Gegenlicht von vorn wird durch die Atmosphäre so stark geschwächt, dass man nichts sieht.',
    ],
    why: 'Die Gesamtablenkung von etwa 138° bedeutet, dass das Licht den Tropfen in eine Richtung verlässt, die der Einfallsrichtung fast entgegengesetzt ist. Es läuft also grob zur Sonne zurück und erreicht einen Beobachter zwischen Sonne und Regen.',
    fw: 'Im Tropfen ändert der Strahl durch zwei Brechungen und eine Reflexion seine Richtung deutlich. Welche Richtung das Licht am Ende hat, folgt aus der Gesamtablenkung δ.',
  }),
  mc({
    key: 'reg-alexander',
    q: 'Zwischen Haupt- und Nebenbogen ist der Himmel deutlich dunkler als innerhalb des Hauptbogens und außerhalb des Nebenbogens. Wie erklärt man das?',
    right: 'In diesen Winkelbereich lenkt kein Weg durch den Tropfen Licht, es kommt keines an.',
    wrong: [
      'Das Licht beider Bögen löscht sich in diesem Bereich durch Interferenz gegenseitig aus.',
      'Die Regentropfen in diesem Bereich sind kleiner und lenken das Licht nicht ab.',
      'Der Nebenbogen verschluckt dort das Licht des Hauptbogens vollständig.',
    ],
    why: 'Der Hauptbogen hat bei ε ≈ 42° eine Grenze: Weiter außen bringt eine einfache Reflexion kein Licht hin. Der Nebenbogen hat bei ε ≈ 51° eine Grenze nach innen. Zwischen beiden Winkeln erreicht kein Strahl den Beobachter; dieses dunkle Band heißt Alexanders dunkles Band.',
    fw: 'Die Ablenkung im Tropfen kann nur Werte oberhalb einer Mindestablenkung annehmen, die von der Zahl der Reflexionen abhängt. Winkelbereiche jenseits dieser Grenzen bleiben daher ohne Licht aus diesem Weg.',
  }),
  mc({
    key: 'reg-vollkreis',
    q: 'Aus einem Flugzeug sieht man manchmal einen vollständigen Regenbogenkreis, vom Boden aus nur einen Bogen. Warum?',
    right: 'Vom Boden aus schneidet der Horizont den unteren Teil des Kreises ab.',
    wrong: [
      'Am Boden sind nur in den oberen Luftschichten genügend Regentropfen vorhanden.',
      'Im Flugzeug verändert die höhere Geschwindigkeit die Brechzahl der Regentropfen.',
      'Am Boden wird der untere Teil des Kreises durch Reflexion am Boden ausgelöscht.',
    ],
    why: 'Alle Tropfen unter dem Winkel 42° zur Achse Sonne–Beobachter–Gegenpunkt liegen auf einem Kegelmantel, der Bogen ist ein Kreis um den Gegenpunkt. Vom Boden aus liegt der untere Teil unter dem Horizont, vom Flugzeug aus kann man ihn sehen, wenn dort Regen fällt.',
    fw: 'Der Regenbogen ist kein Gegenstand an einem Ort, sondern die Menge aller Richtungen, aus denen Licht unter dem Winkel ε ankommt. Er ist daher grundsätzlich ein Kreis um den Gegenpunkt der Sonne.',
  }),
  mc({
    key: 'reg-hohe-sonne',
    q: 'Die Sonne steht 45° über dem Horizont. Warum sieht man vom ebenen Boden aus keinen Hauptregenbogen?',
    right: 'Sein Mittelpunkt liegt 45° unter dem Horizont, der Bogenradius reicht nicht bis hinauf.',
    wrong: [
      'Bei hohem Sonnenstand treffen die Strahlen im Tropfen unter dem Winkel der Totalreflexion auf.',
      'Bei hohem Sonnenstand wird der Winkelradius des Bogens größer als 90° und er entfällt.',
      'Bei hohem Sonnenstand verdunsten die Tropfen, bevor das Licht sie erreicht.',
    ],
    why: 'Der Gegenpunkt der Sonne liegt 45° unter dem Horizont. Der Hauptregenbogen reicht von dort nur etwa 42° nach oben, der Scheitel liegt also noch knapp unter dem Horizont. Vom ebenen Boden aus ist er nicht zu sehen.',
    fw: 'Der Winkelradius des Regenbogens ist durch die Brechung im Tropfen festgelegt und hängt nicht von der Sonnenhöhe ab. Wie viel vom Bogen über dem Horizont erscheint, entscheidet die Lage des Gegenpunkts.',
  }),
  ms({
    key: 'reg-ms-nebenbogen',
    q: 'Welche Aussagen über den Nebenregenbogen sind richtig?',
    right: [
      'Das Licht wird im Tropfen zweimal reflektiert.',
      'Seine Farbreihenfolge ist gegenüber dem Hauptbogen vertauscht.',
      'Er ist lichtschwächer, weil bei jeder Reflexion Licht den Tropfen verlässt.',
    ],
    wrong: [
      'Er entsteht nur, wenn der Hauptbogen durch Wolken verdeckt ist.',
      'Sein Winkelradius ist kleiner als der des Hauptbogens.',
      'Der Himmel zwischen beiden Bögen ist besonders hell.',
    ],
    why: 'Beim Nebenbogen reflektiert der Strahl zweimal und wird insgesamt um etwa 230° abgelenkt; sein Winkelradius beträgt etwa 51°. Weil die Farben dabei in umgekehrter Reihenfolge ankommen, liegt Rot innen. Mit jeder Reflexion geht ein Teil des Lichts verloren. Zwischen den Bögen ist es dunkel.',
    fw: 'Zusätzliche Reflexionen im Tropfen führen zu weiteren Bögen mit anderem Winkelradius. Nach jeder Reflexion steht weniger Licht zur Verfügung, daher sind höhere Ordnungen schwächer.',
  }),
  ms({
    key: 'reg-ms-dispersion',
    q: 'Welche Aussagen zur Dispersion im Regentropfen sind richtig?',
    right: [
      'Die Brechzahl von Wasser nimmt mit kleiner werdender Wellenlänge zu.',
      'Beim Eintritt wird violettes Licht stärker zum Lot hin gebrochen als rotes.',
      'Ohne Dispersion gäbe es einen weißen statt eines farbigen Bogens.',
    ],
    wrong: [
      'Dispersion tritt nur beim Austritt aus dem Tropfen auf, nicht beim Eintritt.',
      'Rotes Licht hat in Wasser die größere Brechzahl als violettes.',
      'In Luft hängt die Lichtgeschwindigkeit stark von der Farbe ab und trennt die Farben.',
    ],
    why: 'Die Brechzahl von Wasser ist für Violett etwas größer als für Rot, deshalb unterscheiden sich die Brechungswinkel schon beim Eintritt. Ohne diesen Unterschied wäre die Ablenkung für alle Farben gleich und der Bogen weiß. In Luft ist die Dispersion vernachlässigbar.',
    fw: 'Dispersion bedeutet, dass die Brechzahl eines Stoffes von der Wellenlänge abhängt. In Wasser ist sie schwach, genügt aber, um die Farben des weißen Sonnenlichts im Tropfen aufzufächern.',
  }),
  pm({
    key: 'reg-pm-begriffe',
    q: 'Ordne jedem Begriff die passende Beschreibung zu.',
    pairs: [
      ['Hauptregenbogen', 'Das Licht wird im Tropfen genau einmal reflektiert.'],
      ['Nebenregenbogen', 'Das Licht wird im Tropfen zweimal reflektiert.'],
      ['Alexanders dunkles Band', 'Dunkler Himmelsbereich zwischen den beiden Bögen.'],
      ['Gegenpunkt der Sonne', 'Gemeinsamer Mittelpunkt der Regenbogenkreise auf der Verlängerung der Sonnenstrahlen.'],
    ],
    why: 'Haupt- und Nebenbogen unterscheiden sich in der Zahl der Reflexionen im Tropfen. Zwischen ihnen erreicht kein Licht den Beobachter. Beide Bögen sind Kreise um den Gegenpunkt der Sonne.',
    fw: 'Für die Beschreibung des Regenbogens verwendet man ein Winkelmodell: Jede Farbe erscheint unter einem festen Winkel zur Verlängerung der Sonnenstrahlen. Die Begriffe unterscheiden Bögen nach der Zahl der Reflexionen und ihrer Lage.',
  }),
  ce({
    key: 'reg-ce-aenderungen',
    q: 'Ordne jeder Änderung die Wirkung auf den beobachteten Regenbogen zu.',
    pairs: [
      ['Die Sonne steigt höher über den Horizont.', 'Der sichtbare Teil des Bogens wird kleiner, sein Scheitel sinkt.'],
      ['Die Brechzahl der Tropfen wird größer.', 'Der Winkelradius des Hauptbogens wird kleiner.'],
      ['Das Licht wird im Tropfen ein zweites Mal reflektiert.', 'Es entsteht der Nebenbogen mit größerem Winkelradius und vertauschter Farbreihenfolge.'],
      ['Man betrachtet den Regenbogen durch einen roten Filter.', 'Nur der äußere rote Rand des Hauptbogens bleibt sichtbar.'],
    ],
    why: 'Mit steigender Sonne sinkt der Gegenpunkt, der Scheitel des Bogens wandert nach unten. Eine größere Brechzahl lenkt stärker ab und verkleinert ε, wie der Vergleich von Violett und Rot zeigt. Eine zweite Reflexion führt zum Nebenbogen. Ein roter Filter lässt nur Rot passieren, das im Hauptbogen außen liegt.',
    fw: 'Lage und Größe des Regenbogens folgen aus drei Dingen: der Brechzahl des Tropfens, der Zahl der Reflexionen und der Sonnenhöhe. Jede dieser Größen wirkt auf einen anderen Aspekt des Bogens.',
    leftTitle: 'Änderung',
    rightTitle: 'Wirkung',
  }),
  srt({
    key: 'reg-sort-weg',
    q: 'Ordne den Weg eines Sonnenstrahls durch einen Regentropfen vom Eintritt bis zum Auge.',
    inOrder: [
      'Sonnenlicht trifft auf die Oberfläche des Tropfens',
      'Brechung beim Eintritt, die Farben trennen sich erstmals',
      'Reflexion an der Rückseite des Tropfens',
      'Brechung beim Austritt, die Farben trennen sich weiter',
      'Das Auge sieht jede Farbe unter ihrem eigenen Winkel',
    ],
    why: 'Der Strahl wird zuerst beim Eintritt gebrochen und dabei farbabhängig aufgefächert. An der Rückseite wird er reflektiert, beim Austritt erneut gebrochen. Beim Beobachter kommt jede Farbe aus einer anderen Richtung an.',
    fw: 'Im Regentropfen treffen Brechung, Reflexion und Dispersion nacheinander zusammen. Die Farbaufspaltung entsteht an den beiden brechenden Grenzflächen, nicht bei der Reflexion.',
  }),
)

/**
 * Szenario-Gruppen: Aufgaben derselben Gruppe teilen eine Content-Identität (contentIds), damit
 * höchstens eine davon in einer Runde vorkommt (Regel 0c, uniqueRound.taskContentIds). Die
 * dedupeKeys bleiben verschieden. Jedes Thema behält danach mindestens 12 unabhängige Identitäten.
 */
const SCENARIO_GROUPS: Record<string, string> = {
  // medizin: Röntgenröhre (Spannung und Wellenlänge)
  [K + 'med-lambda-min']: 'j12gk-lbw-szenario-med-roehre',
  [K + 'med-click-lambda']: 'j12gk-lbw-szenario-med-roehre',
  // medizin: Technetium-99m (Aktivität im Zeitverlauf)
  [K + 'med-tc-aktivitaet']: 'j12gk-lbw-szenario-med-tc',
  [K + 'med-click-zerfall']: 'j12gk-lbw-szenario-med-tc',
  // medizin: Vernichtungsquanten (Energie und Ort)
  [K + 'med-pet-quant']: 'j12gk-lbw-szenario-med-pet',
  [K + 'med-numberline-energien']: 'j12gk-lbw-szenario-med-pet',
  // medizin: Dosis in der Strahlentherapie
  [K + 'med-dosis']: 'j12gk-lbw-szenario-med-therapie',
  [K + 'med-kreuzfeuer']: 'j12gk-lbw-szenario-med-therapie',
  // medizin: Dosisbegriffe
  [K + 'med-aequivalent']: 'j12gk-lbw-szenario-med-dosisbegriffe',
  [K + 'med-ms-gray-sievert']: 'j12gk-lbw-szenario-med-dosisbegriffe',
  // regenbogen: Strahl im Tropfen bei α = 59° (Brechung und Beobachtungswinkel)
  [K + 'reg-beta']: 'j12gk-lbw-szenario-reg-tropfen-59',
  [K + 'reg-epsilon']: 'j12gk-lbw-szenario-reg-tropfen-59',
  // regenbogen: Nebenbogen (Rechnung und Aussagen)
  [K + 'reg-nebenbogen']: 'j12gk-lbw-szenario-reg-nebenbogen',
  [K + 'reg-ms-nebenbogen']: 'j12gk-lbw-szenario-reg-nebenbogen',
  // regenbogen: Dispersion (Brechungswinkel von Rot und Violett, Aussagen)
  [K + 'reg-dispersion-differenz']: 'j12gk-lbw-szenario-reg-dispersion',
  [K + 'reg-ms-dispersion']: 'j12gk-lbw-szenario-reg-dispersion',
  // regenbogen: Sonnenhöhe und Scheitel
  [K + 'reg-scheitel']: 'j12gk-lbw-szenario-reg-sonnenhoehe',
  [K + 'reg-numberline-scheitel']: 'j12gk-lbw-szenario-reg-sonnenhoehe',
  [K + 'reg-hohe-sonne']: 'j12gk-lbw-szenario-reg-sonnenhoehe',
}

const withScenarioGroups =
  (gen: Topic['generate']): Topic['generate'] =>
  (rng) => {
    const task = gen(rng)
    const group = task.dedupeKey ? SCENARIO_GROUPS[task.dedupeKey] : undefined
    return group ? { ...task, contentIds: [...(task.contentIds ?? []), group] } : task
  }

export const PHYSIK_J12GK_LBW_NEU_GENERATORS: Record<string, Topic['generate']> = {
  'ph-j12gk-lbw-medizin': withScenarioGroups(medizin),
  'ph-j12gk-lbw-regenbogen': withScenarioGroups(regenbogen),
}
