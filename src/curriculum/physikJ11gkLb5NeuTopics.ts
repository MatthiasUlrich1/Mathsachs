/**
 * Physik Gymnasium Sachsen, JGS 11 Grundkurs, Lernbereich 5: Elektromagnetische Felder.
 * Neu-Aufgabenbanken für bisher leere Themen (händisch formuliert; neu: true / released: false,
 * nur für Prüfer und Entwickler sichtbar).
 *
 * Diese Datei liefert Generatoren für alle IDs in PHYSIK_J11GK_LB5_NEU_TOPIC_IDS:
 *
 *   - ph-j11gk-lb5-induktion        Induktionsgesetz und Anwendungen
 *   - ph-j11gk-lb5-selbstinduktion  Selbstinduktion und Induktivität
 *   - ph-j11gk-lb5-generator        Generator- und Transformatorprinzip
 *   - ph-j11gk-lb5-lenz             Lenz'sches Gesetz und Wirbelströme
 *   - ph-j11gk-lb5-fluss            Magnetischer Fluss Φ = B·A
 *
 * Handgeschriebene Geschwister: keine (dieser Lernbereich hat keinen handgeschriebenen Generator).
 *
 * Abgrenzung (nur gelesen, nichts geändert):
 * - K9 LB2 (physikK9Lb2NeuTopics.ts): Dynamo/Fahrraddynamo, Trafo einfach (U₂ aus Windungszahlen mit
 *   230 V → 12 V, Primärstrom Ladegerät, 110-kV-Leitung, Gleichspannung am Trafo, ideale Aussagen,
 *   Wirkungsgrad), Induktion qualitativ (Magnet in Spule, Millivoltmeter am Magnetstoß, Kupferrohr
 *   als Einfachauswahl, Leiter parallel zum Feld, Gleichstrom schalten). Hier: Φ, ΔΦ/Δt und B·l·v
 *   quantitativ, Φ(t) → U(t), Schweißtransformator, Leuchtreklame-Transformator, Effektivwert, Verluste,
 *   Wirbelstrom-Pendel, Wirbelstrombremse, Bügel auf Schienen.
 * - 11 LB3 spule (physikJ11gkLb3NeuTopics.ts): Magnetfeld der Spule B = μ₀·N·I/l, Feldrichtung,
 *   Magnet in der Spule, verzögerte Lampe (qualitative Gegenspannung). Hier: Induktivität L,
 *   U_ind = −L·ΔI/Δt, Energie ½·L·I², Zeitkonstante L/R, Ausschalten (Funke), quantitativ.
 * - 11 LB4 (Lorentzkraft): hier nur als Erklärung der Ladungstrennung am bewegten Leiter genannt.
 * - 11 LBW (Schwingkreise, Filter): nicht vorweggenommen.
 * - Ableitung nur als Änderungsrate/Steigung, Exponentialfunktion nur einsetzen (I(t)); keine
 *   Differentialgleichungen, keine Integrale (Leistungskurs).
 * - Der circuitBuildTask kennt weder Spule noch Kondensator: nicht erzwungen.
 *
 * Konventionen: Dezimalkomma; g = 9,81 m/s² (steht in jeder Aufgabe, die es braucht); μ₀ = 4π·10⁻⁷ Vs/(Am)
 * wird in der Aufgabe genannt. Ergebnisse stehen in passenden Einheitenvorsätzen (mVs, µVs, mV, mH, mJ, kV),
 * damit ohne Zehnerpotenz eingegeben werden kann; Toleranz etwa 1 % (bei gerundeten Konstanten 1–2 %).
 * Φ steht in Vs (1 Vs = 1 Wb). Winkel φ immer zwischen Flächennormale und Feldlinien benannt.
 * Richtungsfragen: Blickrichtung ("du blickst von vorn auf die Zeichenebene"), "in die Zeichenebene
 * hinein/aus der Zeichenebene heraus", technische Stromrichtung (von Plus nach Minus) ausdrücklich genannt.
 *
 * Regeln (docs/PHYSIK-GYM-AUSBAU-PLAN.md, physik-agent-regeln, physik-content-auftrag-p5):
 * - Alles bleibt neu: true / released: false (kein Thema der Oberstufe ist freigegeben); freigegebene
 *   Generatoren werden nicht angefasst. HAND_WRITTEN gewinnt bei Überschneidung.
 * - Grundkurs-Niveau (Formelsammlung Sek II); Leistungskurs-Tiefe (Integrale, Differentialgleichungen)
 *   nicht vorwegnehmen.
 * - Mindestens 12 unabhängige Identitäten je Thema (SCENARIO_GROUPS), eigener dedupeKey je Aufgabe
 *   (Präfix ph:j11gkn:), Einfachauswahl höchstens 35 %, Rechnen höchstens 50 %.
 * - Prüfen: npx vitest run physikNeuQuality -t "J11GK LB5"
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
  pairMatchTask,
  valueTask,
} from './taskHelpers'
import type { Task, Topic } from './types'

export const PHYSIK_J11GK_LB5_NEU_TOPIC_IDS: readonly string[] = [
  'ph-j11gk-lb5-induktion',
  'ph-j11gk-lb5-selbstinduktion',
  'ph-j11gk-lb5-generator',
  'ph-j11gk-lb5-lenz',
  'ph-j11gk-lb5-fluss',
]

// ─── lokale Helfer (nur in dieser Datei) ──────────────────────────────────────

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
      dedupeKey: `ph:j11gkn:${s.key}`,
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
  (rng: Rng): Task =>
    multiSelectTask({
      question: s.q,
      choices: shuffled(rng, [...s.right, ...s.wrong]),
      correct: s.right,
      solution: s.right.join('; '),
      explanation: s.why,
      fachwissen: { text: s.fw },
      dedupeKey: `ph:j11gkn:${s.key}`,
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
      dedupeKey: `ph:j11gkn:${s.key}`,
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
      dedupeKey: `ph:j11gkn:${s.key}`,
      ...(s.leftTitle ? { leftTitle: s.leftTitle } : {}),
      ...(s.rightTitle ? { rightTitle: s.rightTitle } : {}),
    })
  }

interface ValSpec {
  key: string
  q: string
  value: number
  unit: string
  kind: 'integer' | 'decimal'
  why: string
  fw: string
  /** absolute Toleranz (je Aufgabe gesetzt, etwa 1 %) */
  eps?: number
}

const val =
  (s: ValSpec) =>
  (): Task =>
    valueTask({
      question: s.q,
      answerKind: s.kind,
      unit: s.unit,
      value: s.value,
      solution: `${de(s.value)} ${s.unit}`,
      explanation: s.why,
      fachwissen: { text: s.fw },
      dedupeKey: `ph:j11gkn:${s.key}`,
      eps: s.eps ?? 1e-6,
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
      dedupeKey: `ph:j11gkn:${s.key}`,
    })

/** Widget-Aufgaben (meterReadTask) nehmen kein Fachwissen im Input: hier anhängen. */
const withFw = (t: Task, text: string): Task => ({ ...t, fachwissen: { text } })

// ─── ph-j11gk-lb5-fluss: Magnetischer Fluss Φ = B·A ──────────────────────────

const phiBGeradeScene: CoordinateScene = {
  xRange: [0, 10],
  yRange: [0, 20],
  snap: 'integer',
  objects: [{ id: 'phi-b-gerade-20cm2', kind: 'line', x1: 0, y1: 0, x2: 5, y2: 10 }],
}

const fluss: Topic['generate'] = mixedVariants(
  val({
    key: 'lb5-f-schleife-quadrat',
    q: 'Eine quadratische Leiterschleife mit der Kantenlänge 8,0 cm liegt senkrecht zu den Feldlinien in einem homogenen Magnetfeld der Flussdichte 0,25 T. Berechne den magnetischen Fluss durch die Schleife. Gib ihn in Millivoltsekunden (mVs) an.',
    value: 1.6,
    unit: 'mVs',
    kind: 'decimal',
    eps: 0.02,
    why: 'Die Fläche beträgt A = 0,080 m · 0,080 m = 6,4·10⁻³ m². Bei senkrechtem Durchtritt der Feldlinien ist Φ = B · A = 0,25 T · 6,4·10⁻³ m² = 1,6·10⁻³ Vs = 1,6 mVs.',
    fw: 'Der magnetische Fluss Φ durch eine ebene Fläche A in einem homogenen Feld der Flussdichte B ist Φ = B · A, wenn die Feldlinien senkrecht durch die Fläche treten. Seine Einheit ist 1 Vs = 1 Wb = 1 T·m²; Flächen müssen dabei in Quadratmetern eingesetzt werden.',
  }),
  val({
    key: 'lb5-f-drahtring-60',
    q: 'Ein kreisförmiger Drahtring mit dem Radius 5,0 cm befindet sich in einem homogenen Magnetfeld der Flussdichte 80 mT. Die Flächennormale des Rings (die Senkrechte auf der Ringebene) schließt mit den Feldlinien den Winkel 60° ein. Berechne den magnetischen Fluss durch den Ring. Gib ihn in Mikrovoltsekunden (µVs) an.',
    value: 314,
    unit: 'µVs',
    kind: 'decimal',
    eps: 3,
    why: 'Die Ringfläche beträgt A = π · (0,050 m)² = 7,85·10⁻³ m². Mit Φ = B · A · cos φ = 0,080 T · 7,85·10⁻³ m² · cos 60° = 0,080 · 7,85·10⁻³ · 0,50 Vs = 3,14·10⁻⁴ Vs = 314 µVs.',
    fw: 'Ist die Fläche gegen die Feldlinien geneigt, zählt nur der senkrecht durchsetzte Anteil der Fläche. Mit dem Winkel φ zwischen der Flächennormalen und den Feldlinien gilt Φ = B · A · cos φ.',
  }),
  val({
    key: 'lb5-f-wenden-delta',
    q: 'Eine Leiterschleife mit der Fläche 30 cm² liegt senkrecht zu den Feldlinien in einem homogenen Feld der Flussdichte 0,15 T. Die Schleife wird um 180° gewendet, sodass die Feldlinien sie anschließend in umgekehrter Richtung durchsetzen. Wie groß ist der Betrag der Flussänderung |ΔΦ|? Gib ihn in Millivoltsekunden an.',
    value: 0.9,
    unit: 'mVs',
    kind: 'decimal',
    eps: 0.01,
    why: 'Anfangs ist Φ₁ = B · A = 0,15 T · 3,0·10⁻³ m² = 0,45 mVs. Nach dem Wenden zeigt die Flächennormale entgegen dem Feld (φ = 180°, cos 180° = −1), also ist Φ₂ = −0,45 mVs. Die Flussänderung ΔΦ = Φ₂ − Φ₁ = −0,90 mVs hat den Betrag 0,90 mVs – doppelt so viel wie der Anfangsfluss, nicht null.',
    fw: 'Der magnetische Fluss ist eine vorzeichenbehaftete Größe: Sein Vorzeichen hängt davon ab, ob die Feldlinien in oder gegen die Richtung der Flächennormalen durchtreten. Die Flussänderung ist die Differenz ΔΦ = Φ_Ende − Φ_Anfang.',
  }),
  val({
    key: 'lb5-f-erdfeld-dachfenster',
    q: 'Ein waagerecht eingebautes Dachfenster ist 1,2 m mal 1,5 m groß. Die senkrechte Komponente des Erdmagnetfelds beträgt dort 44 µT und soll über die Fensterfläche als homogen gelten. Berechne den magnetischen Fluss durch die Fensterfläche. Gib ihn in Mikrovoltsekunden an.',
    value: 79.2,
    unit: 'µVs',
    kind: 'decimal',
    eps: 0.8,
    why: 'Die Fensterfläche beträgt A = 1,2 m · 1,5 m = 1,8 m². Die senkrechte Feldkomponente durchsetzt das waagerechte Fenster senkrecht: Φ = B · A = 44·10⁻⁶ T · 1,8 m² = 7,92·10⁻⁵ Vs = 79,2 µVs.',
    fw: 'Das Erdmagnetfeld lässt sich in eine waagerechte und eine senkrechte Komponente zerlegen. Durch eine Fläche tritt nur der Feldanteil, der senkrecht zu ihr steht, Φ = B⊥ · A.',
  }),
  mc({
    key: 'lb5-f-winkel-halber-fluss',
    q: 'Eine ebene Fläche steht zunächst senkrecht zu den Feldlinien eines homogenen Feldes, der Fluss ist dort maximal. Man dreht die Fläche, bis nur noch der halbe maximale Fluss hindurchtritt. Welchen Winkel schließt die Flächennormale dann mit den Feldlinien ein?',
    right: '60°, denn cos 60° = 0,5',
    wrong: [
      '30°, denn sin 30° = 0,5',
      '45°, denn die Fläche ist dann zur Hälfte gekippt',
      '90°, denn die Fläche steht dann halb im Feld',
    ],
    why: 'Der Fluss ist Φ = Φ_max · cos φ mit dem Winkel φ zwischen Flächennormale und Feldlinien. Aus cos φ = 0,5 folgt φ = 60°. Bei 30° wäre Φ = 0,87 · Φ_max, bei 45° etwa 0,71 · Φ_max, und bei 90° ist der Fluss null.',
    fw: 'Der Fluss durch eine geneigte Fläche folgt Φ = B · A · cos φ, wobei φ der Winkel zwischen Flächennormale und Feldlinien ist. Der Kosinus ändert sich nicht linear mit dem Winkel; man bestimmt φ mit der Umkehrfunktion des Kosinus.',
  }),
  (): Task => ({
    ...coordinateDrawTask({
      question:
        'Eine Leiterschleife mit der Fläche 20 cm² steht senkrecht zu den Feldlinien eines homogenen Feldes. Zeichne den Zusammenhang zwischen Fluss und Flussdichte als Gerade. Waagerechte Achse: Flussdichte B in mT, senkrechte Achse: Fluss Φ in µVs.',
      solutionScene: phiBGeradeScene,
      solution: 'Gerade durch den Ursprung und den Punkt (5 | 10)',
      explanation:
        'Mit A = 20 cm² = 2,0·10⁻³ m² ist Φ = B · A. Bei B = 5 mT = 5·10⁻³ T ergibt sich Φ = 1,0·10⁻⁵ Vs = 10 µVs. Die Gerade geht durch den Ursprung und (5 | 10); ihre Steigung ist 2 µVs je mT, also die Fläche.',
      allowedTools: ['select', 'line', 'delete'],
      instruction: 'Wähle das Werkzeug „Gerade“ und setze zwei Punkte auf der gesuchten Linie.',
    }),
    dedupeKey: 'ph:j11gkn:lb5-f-phi-b-gerade',
    fachwissen: {
      text: 'Bei fester Fläche und fester Orientierung ist der Fluss zur Flussdichte proportional. Im Φ-B-Diagramm liegen die Werte deshalb auf einer Geraden durch den Ursprung, deren Steigung die wirksame Fläche ist.',
    },
  }),
  (): Task => ({
    ...barChartTask({
      question:
        'Eine Leiterschleife mit der Fläche 50 cm² befindet sich in einem homogenen Feld der Flussdichte 0,20 T. Ihre Flächennormale schließt mit den Feldlinien nacheinander die Winkel 0°, 30°, 45°, 60° und 90° ein. Stelle den jeweiligen Fluss in Mikrovoltsekunden dar, auf Vielfache von 100 µVs gerundet.',
      categories: ['0°', '30°', '45°', '60°', '90°'],
      data: [1000, 900, 700, 500, 0],
      yMax: 1000,
      step: 100,
      yLabel: 'Φ in µVs',
      solution: '1000 µVs, 900 µVs, 700 µVs, 500 µVs und 0 µVs',
      explanation:
        'Der größte Fluss ist Φ_max = B · A = 0,20 T · 5,0·10⁻³ m² = 1,0·10⁻³ Vs = 1000 µVs. Mit dem Faktor cos φ ergeben sich 1000, 866, 707, 500 und 0 µVs; auf Vielfache von 100 µVs gerundet 1000, 900, 700, 500 und 0.',
      dedupeKey: 'ph:j11gkn:lb5-f-balken-fluss-winkel',
    }),
    fachwissen: {
      text: 'Der Fluss durch eine geneigte Fläche folgt Φ = B · A · cos φ, wobei φ der Winkel zwischen der Flächennormalen und den Feldlinien ist. Flächen in cm² rechnet man mit 1 cm² = 10⁻⁴ m² um.',
    },
  }),
  mc({
    key: 'lb5-f-fluss-null',
    q: 'Durch eine Leiterschleife in einem homogenen Magnetfeld mit B = 0,30 T tritt der magnetische Fluss null. Welche Lage hat die Schleife?',
    right: 'Die Schleifenebene verläuft parallel zu den Feldlinien, die Feldlinien streifen die Fläche nur.',
    wrong: [
      'Die Schleifenebene steht senkrecht zu den Feldlinien, die sich in der Schleife gegenseitig aufheben.',
      'Die Schleifenebene ist um 45° gegen die Feldlinien geneigt, wodurch sich die Flussanteile ausgleichen.',
      'Der Draht der Schleife schirmt das Feld im Inneren ab, sodass dort kein Fluss auftreten kann.',
    ],
    why: 'Der Fluss ist null, wenn die Flächennormale senkrecht auf den Feldlinien steht, die Schleifenebene also parallel zu ihnen liegt (cos 90° = 0). Bei senkrechter Lage ist der Fluss maximal, bei 45° beträgt er etwa 71 % des Höchstwerts. Ein Kupferdraht schirmt ein statisches Magnetfeld nicht ab.',
    fw: 'Der magnetische Fluss durch eine ebene Fläche hängt von B, von der Fläche A und vom Winkel φ zwischen der Flächennormalen und den Feldlinien ab: Φ = B · A · cos φ. Dabei ist die Flächennormale die Senkrechte auf der Fläche.',
  }),
  mc({
    key: 'lb5-f-flussdichte-name',
    q: 'Warum bezeichnet man die Größe B auch als magnetische Flussdichte?',
    right: 'Sie gibt den Fluss je Quadratmeter senkrecht durchsetzter Fläche an (1 T = 1 Vs/m²).',
    wrong: [
      'Sie gibt an, wie schnell sich der magnetische Fluss ändert, also die Flussänderung je Sekunde.',
      'Sie gibt an, wie viel Strom je Quadratmeter Leiterquerschnitt im Feld fließen kann.',
      'Sie gibt die Gesamtzahl aller Feldlinien an, die ein Magnet insgesamt aussendet.',
    ],
    why: 'Aus Φ = B · A folgt B = Φ / A. Die Flussdichte ist also der Fluss je Fläche, und 1 T entspricht 1 Vs/m². Die zeitliche Änderung des Flusses heißt Flussänderungsrate ΔΦ/Δt und ist eine andere Größe.',
    fw: 'Eine Dichte setzt eine Größe ins Verhältnis zu einem Volumen oder einer Fläche, so wie die Massendichte ρ = m/V die Masse auf das Volumen bezieht. Die magnetische Flussdichte B wird in Tesla gemessen; für den magnetischen Fluss gilt Φ = B · A.',
  }),
  mc({
    key: 'lb5-f-drehung-verlauf',
    q: 'Eine Leiterschleife wird gleichmäßig von der Lage senkrecht zu den Feldlinien (maximaler Fluss) in die Lage parallel zu den Feldlinien gedreht. Wie verändert sich der Fluss Φ dabei, aufgetragen über dem Drehwinkel?',
    right: 'Er sinkt von seinem Höchstwert auf null, anfangs langsam und gegen Ende immer schneller.',
    wrong: [
      'Er sinkt gleichmäßig linear mit dem Drehwinkel von seinem Höchstwert auf null.',
      'Er sinkt anfangs schnell und gegen Ende immer langsamer auf null.',
      'Er bleibt konstant, weil sich weder die Flussdichte noch die Fläche der Schleife ändern.',
    ],
    why: 'Der Fluss folgt Φ = Φ_max · cos φ. Nahe φ = 0° ist die Kosinuskurve flach, der Fluss ändert sich kaum. Nahe φ = 90° fällt sie am steilsten ab. Obwohl B und A gleich bleiben, ändert sich der senkrecht durchsetzte Anteil der Fläche.',
    fw: 'Der Fluss durch eine ebene Fläche folgt Φ = B · A · cos φ, wobei φ der Winkel zwischen der Flächennormalen und den Feldlinien ist. Die Kosinusfunktion ist keine Gerade; ihre Steigung ändert sich mit dem Winkel.',
  }),
  ms({
    key: 'lb5-f-ms-massnahmen',
    q: 'Eine Leiterschleife liegt in einem homogenen Magnetfeld. Welche Maßnahmen verändern den magnetischen Fluss durch die Schleife?',
    right: [
      'die Flussdichte B des Feldes ändern',
      'die Schleife aus der senkrechten Lage zu den Feldlinien herausdrehen',
      'die von der Schleife umschlossene Fläche vergrößern',
    ],
    wrong: [
      'den Draht der Schleife durch dickeren Draht ersetzen, ohne die umschlossene Fläche zu ändern',
      'den ohmschen Widerstand der Schleife verdoppeln',
    ],
    why: 'Der Fluss hängt von B, von der umschlossenen Fläche A und vom Winkel φ ab (Φ = B · A · cos φ). Dicker Draht oder ein anderer Widerstand ändern weder B noch A noch den Winkel und damit den Fluss nicht.',
    fw: 'Für den magnetischen Fluss durch eine ebene Fläche gilt Φ = B · A · cos φ mit der Flussdichte B, der Fläche A und dem Winkel φ zwischen Flächennormale und Feldlinien. Prüfe für jede Maßnahme, ob sie eine dieser drei Größen verändert.',
  }),
  ms({
    key: 'lb5-f-ms-einheiten',
    q: 'Welche Angaben sind Einheiten des magnetischen Flusses oder gleichwertige Schreibweisen davon?',
    right: ['Weber (Wb)', 'Voltsekunde (Vs)', 'Tesla mal Quadratmeter (T·m²)'],
    wrong: ['Tesla (T)', 'Volt je Sekunde (V/s)'],
    why: 'Φ = B · A hat die Einheit T·m². Mit dem Induktionsgesetz (U = ΔΦ/Δt) folgt 1 Wb = 1 Vs = 1 T·m². Tesla ist die Einheit der Flussdichte, und V/s wäre die Einheit einer Spannungsänderung.',
    fw: 'Einheiten lassen sich aus Größengleichungen herleiten. Für den magnetischen Fluss kennt man Φ = B · A, und das Induktionsgesetz verknüpft Spannung, Windungszahl und Flussänderung durch U = n · ΔΦ/Δt (Betrag).',
  }),
  srt({
    key: 'lb5-f-sort-fluss',
    q: 'Vier ebene Flächen befinden sich jeweils in einem homogenen Magnetfeld. Dabei ist φ der Winkel zwischen der Flächennormalen und den Feldlinien. Ordne die Anordnungen nach dem Betrag des magnetischen Flusses durch die Fläche. Beginne mit dem kleinsten Fluss.',
    inOrder: [
      'B = 0,20 T, A = 100 cm², φ = 90°',
      'B = 0,80 T, A = 20 cm², φ = 60°',
      'B = 1,0 T, A = 10 cm², φ = 0°',
      'B = 0,40 T, A = 50 cm², φ = 0°',
    ],
    why: 'Mit Φ = B · A · cos φ ergeben sich 0 (cos 90° = 0), 0,80 T · 2,0·10⁻³ m² · 0,5 = 0,80 mVs, 1,0 T · 1,0·10⁻³ m² = 1,0 mVs und 0,40 T · 5,0·10⁻³ m² = 2,0 mVs. Die größte Fläche liefert wegen des Winkels den kleinsten Fluss.',
    fw: 'Flussdichte, Fläche und Winkel wirken gemeinsam auf den Fluss. Ein Vergleich gelingt, wenn man jeden Fluss mit Φ = B · A · cos φ in dieselbe Einheit umrechnet; Flächen in cm² wandelt man mit 1 cm² = 10⁻⁴ m² um.',
  }),
  pm({
    key: 'lb5-f-pm-winkel',
    q: 'Eine Leiterschleife liegt in einem homogenen Feld. Φ_max ist der Fluss, wenn die Flächennormale in Feldrichtung zeigt (φ = 0°). Ordne jedem Winkel φ zwischen Flächennormale und Feldrichtung den Fluss zu.',
    pairs: [
      ['φ = 0°', 'Φ = Φ_max'],
      ['φ = 60°', 'Φ = ½ · Φ_max'],
      ['φ = 90°', 'Φ = 0'],
      ['φ = 180° (Schleife gewendet)', 'Φ = −Φ_max'],
    ],
    why: 'Mit Φ = Φ_max · cos φ ergeben sich die Faktoren cos 0° = 1, cos 60° = 0,5, cos 90° = 0 und cos 180° = −1. Beim Wenden der Schleife kehrt sich das Vorzeichen des Flusses um.',
    fw: 'Der Kosinus des Winkels zwischen Flächennormale und Feldlinien legt fest, welcher Anteil des Höchstflusses durch die Fläche tritt, Φ = Φ_max · cos φ. Die Flächennormale ist die Senkrechte auf der Fläche.',
  }),
)

// ─── ph-j11gk-lb5-induktion: Induktionsgesetz und Anwendungen ────────────────

const induktion: Topic['generate'] = mixedVariants(
  val({
    key: 'lb5-i-spule-500-mittel',
    q: 'Eine Spule mit 500 Windungen wird von einem Magnetfeld durchsetzt. Der magnetische Fluss durch jede Windung wächst gleichmäßig innerhalb von 0,20 s von 0 auf 1,2 mVs. Berechne den Betrag der mittleren Induktionsspannung. Gib ihn in Volt an.',
    value: 3,
    unit: 'V',
    kind: 'decimal',
    eps: 0.03,
    why: 'Die Flussänderung je Windung ist ΔΦ = 1,2 mVs − 0 = 1,2·10⁻³ Vs. Mit |U| = n · ΔΦ/Δt = 500 · 1,2·10⁻³ Vs / 0,20 s = 3,0 V.',
    fw: 'Das Induktionsgesetz lautet U_ind = −n · ΔΦ/Δt; dabei ist n die Windungszahl und ΔΦ/Δt die Änderungsrate des Flusses durch eine Windung. Ändert sich der Fluss gleichmäßig, ist dies zugleich der Momentanwert, sonst die mittlere Spannung im betrachteten Zeitabschnitt.',
  }),
  val({
    key: 'lb5-i-stab-blv',
    q: 'Ein gerader Metallstab der Länge 0,40 m wird mit der konstanten Geschwindigkeit 2,5 m/s senkrecht zu seiner Längsrichtung und senkrecht zu den Feldlinien durch ein homogenes Magnetfeld der Flussdichte 0,30 T bewegt; der Stab liegt auf seiner ganzen Länge im Feld. Berechne die zwischen den Stabenden induzierte Spannung. Gib sie in Millivolt an.',
    value: 300,
    unit: 'mV',
    kind: 'integer',
    why: 'Für den bewegten Leiter gilt U = B · l · v = 0,30 T · 0,40 m · 2,5 m/s = 0,30 V = 300 mV.',
    fw: 'Bewegt sich ein Leiter der Länge l mit der Geschwindigkeit v senkrecht zu den Feldlinien und senkrecht zu seiner Längsrichtung durch ein Feld der Flussdichte B, entsteht zwischen seinen Enden die Spannung U = B · l · v. Sie folgt aus der Flussänderung, die der Leiter über die von ihm überstrichene Fläche bewirkt.',
  }),
  val({
    key: 'lb5-i-flugzeug',
    q: 'Ein Flugzeug fliegt waagerecht mit 250 m/s. Die Tragflächenspitzen sind 40 m voneinander entfernt, die Tragflächen sollen als durchgehender Leiter quer zur Flugrichtung gelten. Die senkrechte Komponente des Erdmagnetfelds beträgt 44 µT. Welche Spannung herrscht zwischen den Flügelspitzen? Gib sie in Volt an.',
    value: 0.44,
    unit: 'V',
    kind: 'decimal',
    eps: 0.005,
    why: 'Der Leiter (Spannweite 40 m) bewegt sich senkrecht zur senkrechten Feldkomponente und senkrecht zu seiner Längsrichtung: U = B · l · v = 44·10⁻⁶ T · 40 m · 250 m/s = 0,44 V. Mit einem Voltmeter im Flugzeug ließe sie sich nicht messen, weil die mitbewegten Zuleitungen dieselbe Spannung erzeugen.',
    fw: 'Für die Spannung am bewegten Leiter zählt nur die Feldkomponente, die senkrecht auf Bewegungsrichtung und Leiter steht. Es gilt U = B⊥ · l · v mit der Länge l des Leiters im Feld.',
  }),
  val({
    key: 'lb5-i-buegel-flusszunahme',
    q: 'Ein Metallbügel der Länge 0,30 m gleitet mit der konstanten Geschwindigkeit 0,50 m/s auf zwei parallelen Schienen, die über einen Widerstand verbunden sind. Das homogene Feld der Flussdichte 0,40 T steht senkrecht zur Ebene von Schienen und Bügel. Um wie viel nimmt der Fluss durch die von Schienen, Bügel und Widerstand begrenzte Fläche in 2,0 s zu? Gib ΔΦ in Millivoltsekunden an.',
    value: 120,
    unit: 'mVs',
    kind: 'integer',
    why: 'In 2,0 s legt der Bügel 0,50 m/s · 2,0 s = 1,0 m zurück, die Fläche wächst um ΔA = 0,30 m · 1,0 m = 0,30 m². Damit ist ΔΦ = B · ΔA = 0,40 T · 0,30 m² = 0,12 Vs = 120 mVs. Daraus folgt U = ΔΦ/Δt = 60 mV, in Übereinstimmung mit B · l · v.',
    fw: 'Ändert sich bei konstantem B nur die umschlossene Fläche, gilt ΔΦ = B · ΔA. Eine Flussänderung kann also durch Bewegung des Leiters ebenso entstehen wie durch Änderung des Feldes.',
  }),
  (): Task => ({
    ...coordinateDrawTask({
      question:
        'Durch jede Windung einer Spule mit 500 Windungen ändert sich der Fluss so: von 0 bis 2 s steigt er gleichmäßig von 0 auf 4 mVs, von 2 s bis 4 s bleibt er konstant bei 4 mVs, von 4 s bis 5 s sinkt er gleichmäßig auf 0. Zeichne die Induktionsspannung U(t) nach U = −n · ΔΦ/Δt für die drei Abschnitte als waagerechte Strecken. Waagerechte Achse: Zeit t in s, senkrechte Achse: Spannung U in V.',
      solutionScene: {
        xRange: [0, 6],
        yRange: [-3, 3],
        snap: 'integer',
        objects: [
          { id: 'u-a1', kind: 'segment', x1: 0, y1: -1, x2: 2, y2: -1 },
          { id: 'u-a2', kind: 'segment', x1: 2, y1: 0, x2: 4, y2: 0 },
          { id: 'u-a3', kind: 'segment', x1: 4, y1: 2, x2: 5, y2: 2 },
        ],
      },
      solution: 'Strecken (0 | −1) bis (2 | −1), (2 | 0) bis (4 | 0) und (4 | 2) bis (5 | 2)',
      explanation:
        'Von 0 bis 2 s ist ΔΦ/Δt = 4 mVs / 2 s = 2 mVs/s, also U = −500 · 2·10⁻³ V = −1,0 V. Von 2 s bis 4 s ändert sich der Fluss nicht, U = 0. Von 4 s bis 5 s ist ΔΦ/Δt = −4 mVs/s, also U = +500 · 4·10⁻³ V = +2,0 V. Der Fluss selbst ist im mittleren Abschnitt am größten, die Spannung dort aber null.',
      allowedTools: ['select', 'segment', 'delete'],
      instruction: 'Wähle das Werkzeug „Strecke“ und setze für jeden Abschnitt Anfangs- und Endpunkt.',
    }),
    dedupeKey: 'ph:j11gkn:lb5-i-draw-phi-u',
    fachwissen: {
      text: 'Die Induktionsspannung ist die mit −n multiplizierte Steigung des Φ(t)-Diagramms. Verläuft Φ(t) abschnittsweise linear, ist U(t) in jedem Abschnitt konstant, und das Vorzeichen kehrt sich um, wenn aus Anstieg ein Abfall wird.',
    },
  }),
  (): Task =>
    coordinateClickTask({
      question:
        'Durch jede Windung einer Spule mit 500 Windungen steigt der Fluss von t = 0 bis t = 4 ms gleichmäßig von 0 auf 8 µVs und sinkt danach von 4 ms bis 6 ms gleichmäßig wieder auf 0. Trage die Induktionsspannung nach U = −n · ΔΦ/Δt zu den Zeiten 1 ms, 3 ms und 5 ms als Punkte ein. Waagerechte Achse: Zeit t in ms, senkrechte Achse: Spannung U in V.',
      x: 1,
      y: -1,
      points: [
        { x: 1, y: -1 },
        { x: 3, y: -1 },
        { x: 5, y: 2 },
      ],
      xRange: [0, 7],
      yRange: [-3, 3],
      solution: 'Punkte (1 | −1), (3 | −1) und (5 | 2)',
      explanation:
        'Im ersten Abschnitt ist ΔΦ/Δt = 8 µVs / 4 ms = 2 mV, also U = −500 · 2 mV = −1,0 V (bei 1 ms und 3 ms). Im zweiten Abschnitt ist ΔΦ/Δt = −8 µVs / 2 ms = −4 mV, also U = +500 · 4 mV = +2,0 V (bei 5 ms).',
      instruction: 'Tippe nacheinander die drei gesuchten Punkte im Koordinatensystem an:',
      dedupeKey: 'ph:j11gkn:lb5-i-click-phi-u',
      fachwissen: {
        text: 'Die Induktionsspannung ist die mit −n multiplizierte Steigung der Φ(t)-Kurve. In jedem geradlinigen Abschnitt ist sie konstant; ein steilerer Abschnitt liefert eine betragsmäßig größere Spannung.',
      },
    }),
  (): Task =>
    withFw(
      meterReadTask({
        question:
          'Ein 12 cm breiter Metallbügel gleitet mit 1,2 m/s durch ein homogenes Feld der Flussdichte 0,25 T; er bewegt sich senkrecht zu den Feldlinien und senkrecht zu seiner Längsrichtung. Ein Millivoltmeter mit dem Messbereich 0 … 50 mV ist angeschlossen. Stelle den Zeiger auf die Spannung, die das Gerät anzeigen müsste.',
        instrument: 'voltmeter',
        mode: 'set',
        min: 0,
        max: 50,
        majorStep: 10,
        minorStep: 2,
        unit: 'mV',
        value: 36,
        range: 'Messbereich 0 … 50 mV',
        solution: '36 mV',
        explanation:
          'Es gilt U = B · l · v = 0,25 T · 0,12 m · 1,2 m/s = 0,036 V, also 36 mV. Zwischen zwei Zahlenmarken (Abstand 10 mV) liegen fünf Abschnitte zu je 2 mV; der Zeiger gehört auf den dritten Strich hinter der 30.',
        dedupeKey: 'ph:j11gkn:lb5-i-millivoltmeter-einstellen',
      }),
      'Auf dem Zifferblatt eines Zeigerinstruments entspricht jeder Teilstrich einem festen Betrag; man bestimmt ihn aus dem Abstand zweier beschrifteter Marken und der Zahl der Teilungen. Spannungen in Millivolt rechnet man mit 1 V = 1000 mV um.',
    ),
  (): Task =>
    withFw(
      meterReadTask({
        question:
          'Eine Leiterschleife wird gleichmäßig aus dem Feld eines Hufeisenmagneten herausgezogen. Das angeschlossene Millivoltmeter (Messbereich 0 … 20 mV) zeigt dabei die Induktionsspannung. Lies den Messwert ab.',
        instrument: 'voltmeter',
        mode: 'read',
        min: 0,
        max: 20,
        majorStep: 5,
        minorStep: 0.5,
        unit: 'mV',
        value: 13.5,
        range: 'Messbereich 0 … 20 mV',
        solution: '13,5 mV',
        explanation:
          'Zwischen zwei Zahlenmarken (Abstand 5 mV) liegen zehn Abschnitte zu je 0,5 mV. Der Zeiger steht sieben Abschnitte hinter der 10: 13,5 mV.',
        dedupeKey: 'ph:j11gkn:lb5-i-millivoltmeter-ablesen',
      }),
      'Beim Ablesen bestimmt man zuerst, wofür ein Teilstrich steht, und zählt dann ab der nächsten Zahlenmarke. Blickt man schräg auf den Zeiger, entsteht ein Ablesefehler (Parallaxe).',
    ),
  mc({
    key: 'lb5-i-steilster-anstieg',
    q: 'Im Φ-t-Diagramm einer Spule steigt die Kurve zuerst flach an, wird dann sehr steil, verläuft danach waagerecht auf ihrem Höchstwert und fällt zuletzt flach ab. Zu welchem Zeitpunkt ist der Betrag der Induktionsspannung am größten?',
    right: 'Während des steilsten Anstiegs, denn dort ändert sich der Fluss am schnellsten.',
    wrong: [
      'Auf dem waagerechten Höchstwert, denn dort ist der Fluss am größten und bleibt es.',
      'Ganz am Anfang, denn dort ist der Fluss noch am kleinsten und beginnt zu wachsen.',
      'Während des flachen Abfalls am Ende, denn dort kehrt die Kurve zum Ausgangswert zurück.',
    ],
    why: 'Die Induktionsspannung ist proportional zur Steigung der Φ(t)-Kurve. Sie ist im steilsten Abschnitt am größten und auf dem waagerechten Stück null, obwohl der Fluss dort seinen Höchstwert hat.',
    fw: 'Das Induktionsgesetz U_ind = −n · ΔΦ/Δt verknüpft die Spannung mit der Änderungsrate ΔΦ/Δt des Flusses. In einem Φ(t)-Diagramm entspricht diese Änderungsrate der Steigung der Kurve.',
  }),
  mc({
    key: 'lb5-i-ladungstrennung',
    q: 'Warum entsteht zwischen den Enden eines Metallstabs, der quer durch ein Magnetfeld bewegt wird, eine Spannung?',
    right: 'Das Feld lenkt die mitbewegten freien Elektronen zu einem Stabende ab; dort überwiegt negative Ladung.',
    wrong: [
      'Das Magnetfeld erwärmt den Stab, und die Wärme treibt Elektronen zu einem Ende hin.',
      'Der Stab wird im Feld magnetisiert, und diese Magnetisierung erzeugt die Spannung.',
      'Die Reibung des bewegten Stabs an der Luft lädt ihn an einem Ende auf.',
    ],
    why: 'Auf die mit dem Stab bewegten Elektronen wirkt im Magnetfeld die Lorentzkraft längs des Stabs. Es kommt zur Ladungstrennung, bis das entstehende elektrische Feld die Kraft ausgleicht. Die Spannung zwischen den Enden ist dann U = B · l · v.',
    fw: 'Bewegte Ladungen erfahren im Magnetfeld eine Kraft, die senkrecht zu ihrer Bewegungsrichtung und senkrecht zum Feld wirkt (Lorentzkraft). In Metallen sind die Elektronen frei beweglich, die Atomrümpfe nicht.',
  }),
  ms({
    key: 'lb5-i-ms-induktionsgesetz',
    q: 'Welche Aussagen zum Induktionsgesetz U_ind = −n · ΔΦ/Δt sind richtig?',
    right: [
      'Ein großer, aber konstanter Fluss induziert keine Spannung.',
      'Bei gleicher Flussänderung ist die mittlere Spannung umso größer, je kürzer die Änderung dauert.',
      'Bei gleichem zeitlichem Verlauf des Flusses erzeugt eine Spule mit doppelter Windungszahl die doppelte Spannung.',
    ],
    wrong: [
      'Die Induktionsspannung ist umso größer, je größer der Fluss Φ selbst ist.',
      'Das Minuszeichen bedeutet, dass die Induktionsspannung immer negativ ist.',
    ],
    why: 'Entscheidend ist die Änderungsrate ΔΦ/Δt, nicht Φ selbst. Jede Windung trägt die gleiche Spannung bei, sie addieren sich zu n · ΔΦ/Δt. Das Minuszeichen drückt nur die Richtung der Spannung nach Lenz aus; sie kann je nach Vorzeichen von ΔΦ in beide Richtungen zeigen.',
    fw: 'Das Induktionsgesetz verknüpft die Spannung mit der Änderungsrate des Flusses und der Windungszahl. Das Minuszeichen gehört zur Richtungsregel von Lenz.',
  }),
  srt({
    key: 'lb5-i-sort-spannungen',
    q: 'Vier Spulen erfahren die angegebenen Flussänderungen (ΔΦ je Windung, gleichmäßig). Ordne sie nach dem Betrag der mittleren Induktionsspannung. Beginne mit der kleinsten.',
    inOrder: [
      'n = 50, ΔΦ = 1,0 mVs in 0,050 s',
      'n = 100, ΔΦ = 2,0 mVs in 0,10 s',
      'n = 400, ΔΦ = 3,0 mVs in 0,50 s',
      'n = 10, ΔΦ = 5,0 mVs in 0,010 s',
    ],
    why: 'Mit |U| = n · ΔΦ/Δt ergeben sich 50 · 1,0 mVs / 0,050 s = 1,0 V, 100 · 2,0 mVs / 0,10 s = 2,0 V, 400 · 3,0 mVs / 0,50 s = 2,4 V und 10 · 5,0 mVs / 0,010 s = 5,0 V.',
    fw: 'Um verschiedene Anordnungen zu vergleichen, berechnet man jeweils n · ΔΦ/Δt in derselben Einheit. Die Windungszahl allein oder die Flussänderung allein entscheidet nicht.',
  }),
  pm({
    key: 'lb5-i-pm-anwendungen',
    q: 'Ordne jeder Anwendung zu, wie darin Induktion genutzt wird.',
    pairs: [
      ['E-Gitarre (Tonabnehmer)', 'Die schwingende Stahlsaite ändert den Fluss durch eine Spule an einem Magneten.'],
      ['Drehzahlsensor am Rad', 'Ein vorbeilaufender Magnet ändert den Fluss durch eine feste Spule; je Umdrehung entsteht ein Spannungsimpuls.'],
      ['Kabelloses Laden einer Zahnbürste', 'Das Wechselfeld der Ladespule induziert in der Spule der Zahnbürste eine Spannung.'],
      ['Magnetkartenleser', 'Der Magnetstreifen bewegt sich am Lesekopf vorbei; der sich ändernde Fluss liefert ein Spannungssignal.'],
    ],
    why: 'In allen vier Geräten ändert sich der magnetische Fluss durch eine Spule, entweder durch bewegte Teile (Saite, Magnet, Magnetstreifen) oder durch ein zeitlich veränderliches Feld (Ladespule). Daraus entsteht jeweils das Signal bzw. die Ladespannung.',
    fw: 'Induktion nutzt man immer dann, wenn sich der Fluss durch eine Spule ändert. Die Änderung kann durch Bewegung oder durch ein zeitlich veränderliches Feld entstehen.',
  }),
  ce({
    key: 'lb5-i-ce-verlauf',
    q: 'Der Fluss durch eine Spule ändert sich auf die genannte Weise. Welche Induktionsspannung ergibt sich nach U = −n · ΔΦ/Δt?',
    leftTitle: 'Verlauf von Φ(t)',
    rightTitle: 'Induktionsspannung',
    pairs: [
      ['Der Fluss bleibt konstant, auch bei hohem Wert.', 'Es wird keine Spannung induziert.'],
      ['Der Fluss wächst gleichmäßig.', 'Konstante Spannung, nach der Formel mit negativem Vorzeichen.'],
      ['Der Fluss sinkt mit gleicher Rate gleichmäßig.', 'Konstante Spannung mit umgekehrtem, also positivem Vorzeichen.'],
      ['Der Fluss wächst, aber immer langsamer.', 'Der Betrag der Spannung nimmt allmählich ab.'],
    ],
    why: 'Die Spannung ist proportional zur Steigung von Φ(t) mit dem Faktor −n. Konstanter Fluss bedeutet Steigung null, gleichmäßiger Anstieg konstante negative Spannung, gleichmäßiger Abfall konstante positive Spannung, und eine abflachende Kurve eine kleiner werdende Steigung.',
    fw: 'Die Induktionsspannung folgt der Steigung der Φ(t)-Kurve. Aus der Form der Kurve kann man daher den Verlauf der Spannung ablesen.',
  }),
  mc({
    key: 'lb5-i-rahmen-feldgebiet',
    q: 'Ein quadratischer Rahmen mit der Kantenlänge 5 cm wird mit konstanter Geschwindigkeit senkrecht zu den Feldlinien durch ein 10 cm breites homogenes Feld geschoben; außerhalb des Feldgebiets ist das Feld praktisch null. Wann wird im Rahmen eine Spannung induziert?',
    right: 'Nur beim Eintreten und beim Austreten, dort mit umgekehrtem Vorzeichen; dazwischen nicht.',
    wrong: [
      'Die ganze Zeit, solange sich der Rahmen im oder nahe am Feld bewegt, weil er sich dauernd bewegt.',
      'Nur solange der Rahmen vollständig im Feld liegt, weil dort der Fluss am größten ist.',
      'Nur beim Eintreten; beim Austreten sinkt der Fluss, und dabei entsteht keine Spannung.',
    ],
    why: 'Beim Eintreten wächst der Fluss, beim Austreten sinkt er, es entsteht jeweils eine Spannung mit entgegengesetztem Vorzeichen. Liegt der Rahmen vollständig im homogenen Feld, bleibt der Fluss konstant, obwohl er dort am größten ist; deshalb ist die Spannung null.',
    fw: 'Der magnetische Fluss durch eine Leiterschleife ist Φ = B · A · cos φ, wobei A hier die vom Feld durchsetzte Fläche der Schleife ist. Nach dem Induktionsgesetz U_ind = −n · ΔΦ/Δt hängt die Spannung von der Änderung des Flusses ab.',
  }),
)

// ─── ph-j11gk-lb5-selbstinduktion: Selbstinduktion und Induktivität ───────────

const selbstinduktion: Topic['generate'] = mixedVariants(
  val({
    key: 'lb5-s-uind-anstieg',
    q: 'Durch eine Spule mit der Induktivität 0,50 H steigt die Stromstärke gleichmäßig innerhalb von 20 ms von 0 auf 0,30 A. Berechne den Betrag der dabei auftretenden Selbstinduktionsspannung. Gib ihn in Volt an.',
    value: 7.5,
    unit: 'V',
    kind: 'decimal',
    eps: 0.08,
    why: 'Die Stromänderungsrate ist ΔI/Δt = 0,30 A / 0,020 s = 15 A/s. Damit ist |U| = L · ΔI/Δt = 0,50 H · 15 A/s = 7,5 V.',
    fw: 'Ändert sich der Strom durch eine Spule, ändert sich auch ihr eigener Fluss, und es entsteht die Selbstinduktionsspannung U_ind = −L · ΔI/Δt. Die Induktivität L misst, wie stark sich die Spule einer Stromänderung widersetzt; 1 H = 1 Vs/A.',
  }),
  val({
    key: 'lb5-s-energie-08h',
    q: 'In einer Spule mit der Induktivität 0,80 H fließt ein konstanter Strom von 1,5 A. Wie viel Energie ist im Magnetfeld der Spule gespeichert? Gib sie in Joule an.',
    value: 0.9,
    unit: 'J',
    kind: 'decimal',
    eps: 0.01,
    why: 'Mit W = ½ · L · I² = 0,5 · 0,80 H · (1,5 A)² = 0,5 · 0,80 · 2,25 J = 0,90 J.',
    fw: 'Beim Aufbau des Stroms muss gegen die Selbstinduktionsspannung Arbeit verrichtet werden. Diese Energie steckt anschließend im Magnetfeld der Spule und beträgt W = ½ · L · I²; beim Abbau des Stroms wird sie wieder frei.',
  }),
  val({
    key: 'lb5-s-l-luftspule',
    q: 'Eine lange Luftspule hat 1000 Windungen auf einer Länge von 25 cm; ihr Querschnitt beträgt 10 cm². Berechne ihre Induktivität. Gib sie in Millihenry an. Verwende μ₀ = 4π·10⁻⁷ Vs/(Am).',
    value: 5.03,
    unit: 'mH',
    kind: 'decimal',
    eps: 0.06,
    why: 'Mit L = μ₀ · N² · A / l = 4π·10⁻⁷ Vs/(Am) · 1000² · 1,0·10⁻³ m² / 0,25 m = 5,03·10⁻³ H = 5,03 mH.',
    fw: 'Für eine lange Spule ohne Kern gilt L = μ₀ · N² · A / l mit der Windungszahl N, der Querschnittsfläche A und der Länge l. Sie folgt aus B = μ₀ · N · I / l und dem Gesamtfluss N · B · A = L · I.',
  }),
  val({
    key: 'lb5-s-ausschalten-kv',
    q: 'Ein Elektromagnet mit der Induktivität 0,50 H führt die Stromstärke 3,0 A. Beim Öffnen des Schalters sinkt die Stromstärke innerhalb von 0,50 ms auf null. Berechne die mittlere Selbstinduktionsspannung. Gib sie in Kilovolt an.',
    value: 3,
    unit: 'kV',
    kind: 'decimal',
    eps: 0.03,
    why: 'Mit |U| = L · |ΔI|/Δt = 0,50 H · 3,0 A / 0,00050 s = 3000 V = 3,0 kV. Eine solche Spannung kann zwischen den Schalterkontakten einen Funken zünden, auch wenn die Quelle selbst nur eine kleine Spannung liefert.',
    fw: 'Je schneller der Strom durch eine Spule abnimmt, desto größer ist die Selbstinduktionsspannung U = L · ΔI/Δt. Bei sehr kurzen Schaltzeiten können deshalb sehr hohe Spannungen auftreten.',
  }),
  (): Task =>
    coordinateClickTask({
      question:
        'Eine Spule (4,0 mH) mit dem ohmschen Gesamtwiderstand 2,0 Ω wird zur Zeit t = 0 an eine Gleichspannung von 12 V geschaltet; die Zeitkonstante beträgt 2,0 ms. Trage die Stromstärke zu den Zeiten 0, 2, 4 und 6 ms als Punkte ein, auf ganze Ampere gerundet. Waagerechte Achse: Zeit t in ms, senkrechte Achse: Stromstärke I in A.',
      x: 0,
      y: 0,
      points: [
        { x: 0, y: 0 },
        { x: 2, y: 4 },
        { x: 4, y: 5 },
        { x: 6, y: 6 },
      ],
      xRange: [0, 8],
      yRange: [0, 7],
      solution: 'Punkte (0 | 0), (2 | 4), (4 | 5) und (6 | 6)',
      explanation:
        'Der Endwert ist I_∞ = U/R = 12 V / 2,0 Ω = 6,0 A. Mit I(t) = I_∞ · (1 − e^(−t/τ)) ergeben sich bei 0 ms 0 A, bei 2 ms 3,8 A ≈ 4 A, bei 4 ms 5,2 A ≈ 5 A und bei 6 ms 5,7 A ≈ 6 A. Die Kurve steigt anfangs steil und flacht dann ab.',
      instruction: 'Tippe nacheinander die vier gesuchten Punkte im Koordinatensystem an:',
      dedupeKey: 'ph:j11gkn:lb5-s-click-einschalten',
      fachwissen: {
        text: 'Beim Einschalten steigt der Strom durch eine Spule nicht sprunghaft, weil die Selbstinduktionsspannung dem Anstieg entgegenwirkt. Es gilt I(t) = I_∞ · (1 − e^(−t/τ)) mit I_∞ = U/R und der Zeitkonstanten τ = L/R.',
      },
    }),
  (): Task => ({
    ...barChartTask({
      question:
        'Eine Spule mit der Induktivität 50 mH führt nacheinander die konstanten Stromstärken 1,0 A, 2,0 A, 3,0 A und 4,0 A. Stelle die jeweils im Magnetfeld gespeicherte Energie in Millijoule dar.',
      categories: ['1,0 A', '2,0 A', '3,0 A', '4,0 A'],
      data: [25, 100, 225, 400],
      yMax: 400,
      step: 25,
      yLabel: 'Energie in mJ',
      solution: '25 mJ, 100 mJ, 225 mJ und 400 mJ',
      explanation:
        'Mit W = ½ · L · I² und L = 0,050 H ergeben sich 0,5 · 0,050 · 1² J = 25 mJ, dann 100 mJ, 225 mJ und 400 mJ. Bei verdoppelter Stromstärke vervierfacht sich die Energie.',
      dedupeKey: 'ph:j11gkn:lb5-s-balken-energie',
    }),
    fachwissen: {
      text: 'Die im Magnetfeld einer Spule gespeicherte Energie berechnet man mit W = ½ · L · I². Bei Millihenry und Millijoule achte auf die Umrechnung 1 mH = 10⁻³ H und 1 mJ = 10⁻³ J.',
    },
  }),
  (): Task =>
    withFw(
      meterReadTask({
        question:
          'Eine Spule (L = 0,40 H, ohmscher Widerstand R = 10 Ω) wird zur Zeit t = 0 an eine Gleichspannung von 8,0 V geschaltet; ein Amperemeter mit dem Messbereich 0 … 1,0 A liegt in Reihe. Stelle den Zeiger auf die Stromstärke 40 ms nach dem Einschalten.',
        instrument: 'amperemeter',
        mode: 'set',
        min: 0,
        max: 1,
        majorStep: 0.2,
        minorStep: 0.05,
        unit: 'A',
        value: 0.5,
        range: 'Messbereich 0 … 1,0 A',
        solution: '0,5 A',
        explanation:
          'Der Endwert ist I_∞ = U/R = 8,0 V / 10 Ω = 0,80 A, die Zeitkonstante τ = L/R = 0,40 H / 10 Ω = 40 ms. Nach genau einer Zeitkonstanten ist I = I_∞ · (1 − e⁻¹) = 0,80 A · 0,632 ≈ 0,51 A, auf der Skala also etwa 0,5 A.',
        dedupeKey: 'ph:j11gkn:lb5-s-amperemeter-nach-tau',
      }),
      'Nach der Zeit t steigt der Strom beim Einschalten einer Spule auf I(t) = I_∞ · (1 − e^(−t/τ)). Nach einer Zeitkonstanten ist ein fester Bruchteil des Endwerts erreicht, nach mehreren Zeitkonstanten nähert sich der Strom dem Endwert immer weiter an.',
    ),
  mc({
    key: 'lb5-s-ausschalten-richtung',
    q: 'Durch eine Spule fließt ein Gleichstrom. Der Schalter im Stromkreis wird geöffnet, sodass der Strom rasch sinkt. In welche Richtung wirkt die dabei in der Spule induzierte Spannung im Vergleich zum bisherigen Strom?',
    right: 'In dieselbe Richtung wie der bisherige Strom: Sie versucht, den Strom aufrechtzuerhalten.',
    wrong: [
      'Entgegen dem bisherigen Strom: Sie beschleunigt das Abklingen des Stroms.',
      'Es entsteht keine Spannung, weil der Strom nur kleiner und nicht umgekehrt wird.',
      'Sie zeigt immer in Richtung der Quellenspannung, unabhängig davon, ob der Strom steigt oder sinkt.',
    ],
    why: 'Nach Lenz wirkt die Selbstinduktionsspannung der Stromänderung entgegen. Sinkt der Strom, bremst sie diese Abnahme und treibt den Strom in der bisherigen Richtung weiter. Beim Einschalten dagegen wirkt sie dem Anstieg entgegen.',
    fw: 'Die Selbstinduktionsspannung wirkt stets der Änderung des Stroms entgegen, die sie verursacht. Ob sie gleich oder entgegengesetzt zum bisherigen Strom gerichtet ist, hängt davon ab, ob der Strom zu- oder abnimmt.',
  }),
  mc({
    key: 'lb5-s-energie-ort',
    q: 'In welcher Form ist die Energie ½·L·I² gespeichert, solange durch eine Spule ein konstanter Strom fließt?',
    right: 'Im Magnetfeld der Spule; es wird beim Stromaufbau aufgebaut und beim Abbau wieder abgegeben.',
    wrong: [
      'Als elektrische Ladung auf den Windungen, ähnlich wie bei einem Kondensator.',
      'Als kinetische Energie der Elektronen im Draht, die beim Abschalten sofort verloren geht.',
      'Als Wärme im Draht der Spule, die beim Abschalten wieder in Strom zurückverwandelt wird.',
    ],
    why: 'Die Spule speichert Energie im Magnetfeld. Ein Kondensator speichert Energie dagegen im elektrischen Feld. Die Wärme im Draht entsteht durch den ohmschen Widerstand und lässt sich nicht in Strom zurückverwandeln.',
    fw: 'Die Energie W = ½ · L · I² hat die Einheit Joule. Energie geht nicht verloren: Sie wird umgewandelt oder gespeichert, und beim Abschalten stammt der Funke am Schalter aus ebendiesem Vorrat.',
  }),
  ms({
    key: 'lb5-s-ms-zeitkonstante',
    q: 'Eine Spule (Induktivität L, ohmscher Widerstand R) wird an eine Gleichspannung U geschaltet. Welche Aussagen zum Stromanstieg sind richtig?',
    right: [
      'Der Endwert der Stromstärke ist U/R und hängt nicht von L ab.',
      'Je größer L bei gleichem R ist, desto langsamer steigt der Strom an.',
      'Nach etwa fünf Zeitkonstanten ist der Endwert praktisch erreicht.',
    ],
    wrong: [
      'Der Endwert der Stromstärke ist umso kleiner, je größer L ist.',
      'Die Zeitkonstante τ = L/R wird umso größer, je größer R ist.',
    ],
    why: 'Im stationären Zustand ist die Selbstinduktionsspannung null, nur R begrenzt den Strom. Die Zeitkonstante τ = L/R wächst mit L und sinkt mit R. Nach 5τ fehlen nur noch etwa 0,7 % am Endwert.',
    fw: 'Der Stromanstieg beim Einschalten einer Spule wird durch die Zeitkonstante τ = L/R beschrieben, es gilt I(t) = I_∞ · (1 − e^(−t/τ)). Im Zeitverlauf nähert sich der Strom einem Grenzwert I_∞ an.',
  }),
  ms({
    key: 'lb5-s-ms-konstanter-strom',
    q: 'Durch eine Spule fließt seit längerer Zeit ein konstanter Gleichstrom. Welche Aussagen sind richtig?',
    right: [
      'Die Selbstinduktionsspannung ist null.',
      'Die Spannung an der Spule entsteht nur am ohmschen Widerstand der Wicklung.',
      'Die Spule verhält sich im Gleichstromkreis wie ein gewöhnlicher Drahtwiderstand.',
    ],
    wrong: [
      'Die Selbstinduktionsspannung ist am größten, weil der Fluss am größten ist.',
      'Die Spule speichert dann elektrische Ladung wie ein Kondensator.',
    ],
    why: 'Bei konstantem Strom ist ΔI/Δt = 0 und damit auch die Selbstinduktionsspannung null, selbst wenn der Fluss groß ist. Es bleibt nur der Spannungsabfall am Drahtwiderstand. Ladung speichert eine Spule nicht.',
    fw: 'Die Selbstinduktionsspannung einer Spule ist U_ind = −L · ΔI/Δt. Eine Spule besteht aus Draht und hat deshalb neben ihrer Induktivität L auch einen ohmschen Widerstand R.',
  }),
  srt({
    key: 'lb5-s-sort-tau',
    q: 'Fünf Spulen mit den angegebenen Werten werden verglichen. Ordne sie nach der Zeitkonstanten τ, mit der der Strom nach dem Einschalten ansteigt. Beginne mit der kleinsten.',
    inOrder: [
      'L = 20 mH, R = 40 Ω',
      'L = 1,0 H, R = 1,0 kΩ',
      'L = 6,0 mH, R = 3,0 Ω',
      'L = 30 mH, R = 10 Ω',
      'L = 0,50 H, R = 50 Ω',
    ],
    why: 'Mit τ = L/R ergeben sich 0,5 ms, 1,0 ms, 2,0 ms, 3,0 ms und 10 ms. Eine große Induktivität allein bedeutet nicht automatisch eine große Zeitkonstante: Entscheidend ist das Verhältnis zum Widerstand.',
    fw: 'Die Zeitkonstante einer Spule im Gleichstromkreis ist der Quotient aus Induktivität und ohmschem Widerstand. Vorsätze wie m (10⁻³) und k (10³) müssen vor dem Vergleich in dieselbe Einheit umgerechnet werden.',
  }),
  pm({
    key: 'lb5-s-pm-groessen',
    q: 'Ordne jeder Größe oder jedem Ausdruck seine Bedeutung zu.',
    pairs: [
      ['Induktivität L', 'Eigenschaft der Spule mit der Einheit Henry; 1 H = 1 Vs/A'],
      ['Zeitkonstante τ = L/R', 'Zeit, nach der der Strom beim Einschalten etwa 63 % seines Endwerts erreicht'],
      ['½ · L · I²', 'im Magnetfeld der Spule gespeicherte Energie'],
      ['−L · ΔI/Δt', 'Selbstinduktionsspannung, die der Stromänderung entgegenwirkt'],
    ],
    why: 'L misst die Selbstinduktion in Henry. Die Zeitkonstante τ = L/R legt die Geschwindigkeit des Stromanstiegs fest, ½ · L · I² ist die Feldenergie, und −L · ΔI/Δt ist die Spannung, die bei Stromänderungen auftritt.',
    fw: 'Zur Selbstinduktion gehören mehrere Größen mit festen Zusammenhängen: die Induktivität L einer Spule, die Zeitkonstante τ des Stromanstiegs, die gespeicherte Energie W und die Selbstinduktionsspannung. Ihre Einheiten helfen beim Zuordnen.',
  }),
  ce({
    key: 'lb5-s-ce-induktivitaet',
    q: 'Wie ändert sich die Induktivität einer langen Spule, wenn nur die genannte Größe verändert wird?',
    leftTitle: 'Änderung an der Spule',
    rightTitle: 'Folge für L',
    pairs: [
      ['Die Windungszahl wird verdoppelt (Länge und Querschnitt bleiben gleich).', 'L wird viermal so groß.'],
      ['Ein Weicheisenkern mit der Permeabilitätszahl μ_r wird eingeschoben.', 'L steigt um den Faktor μ_r.'],
      ['Die Länge wird bei gleicher Windungszahl verdoppelt.', 'L halbiert sich.'],
      ['Der Querschnitt wird verdoppelt.', 'L verdoppelt sich.'],
    ],
    why: 'Aus L = μ₀ · μ_r · N² · A / l folgt: L ist proportional zu N², zu μ_r und zu A und umgekehrt proportional zu l. Die Windungszahl geht quadratisch ein, weil sie sowohl das Feld als auch die Zahl der durchsetzten Windungen bestimmt.',
    fw: 'Für eine lange Spule gilt L = μ₀ · μ_r · N² · A / l. Die Induktivität ist eine Eigenschaft der Bauform und des Kerns und hängt nicht vom Strom ab.',
  }),
  mc({
    key: 'lb5-s-anfangssteilheit',
    q: 'Eine Spule mit dem ohmschen Widerstand R und der Induktivität L wird zur Zeit t = 0 an die Gleichspannung U geschaltet. Wovon hängt die Steilheit des Stromanstiegs ΔI/Δt genau im Moment des Einschaltens ab?',
    right: 'Von U und L, denn zu Beginn ist I = 0 und die ganze Spannung liegt an L an.',
    wrong: [
      'Nur vom Widerstand R, denn der Strom folgt zu jeder Zeit dem Ohm’schen Gesetz.',
      'Von U, L und R in gleicher Weise, nach der Formel ΔI/Δt = U/(R · L).',
      'Von keiner dieser Größen, denn der Strom springt sofort auf den Wert U/R.',
    ],
    why: 'Bei I = 0 fällt am Widerstand keine Spannung ab. Die Quellenspannung U gleicht daher die Selbstinduktionsspannung L · ΔI/Δt aus, und es folgt ΔI/Δt = U/L. Der Widerstand begrenzt erst später den Endwert.',
    fw: 'Nach der Maschenregel ist die Summe aller Spannungen in einer Masche null. Im Stromkreis aus Quelle, Widerstand und Spule treten die Quellenspannung U, der Spannungsabfall R · I und die Selbstinduktionsspannung L · ΔI/Δt auf.',
  }),
)

// ─── ph-j11gk-lb5-generator: Generator- und Transformatorprinzip ──────────────

const generator: Topic['generate'] = mixedVariants(
  val({
    key: 'lb5-g-umax-spule',
    q: 'Eine Generatorspule mit 200 Windungen und der Fläche 50 cm² rotiert mit der Frequenz 50 Hz in einem homogenen Magnetfeld der Flussdichte 0,40 T; die Drehachse steht senkrecht zu den Feldlinien. Berechne den Scheitelwert der induzierten Spannung. Gib ihn in Volt an.',
    value: 125.7,
    unit: 'V',
    kind: 'decimal',
    eps: 1.3,
    why: 'Die Winkelgeschwindigkeit ist ω = 2π · f = 2π · 50 Hz = 314 s⁻¹. Damit ist U_max = n · B · A · ω = 200 · 0,40 T · 5,0·10⁻³ m² · 314 s⁻¹ ≈ 126 V.',
    fw: 'Dreht sich eine Spule mit der Winkelgeschwindigkeit ω im homogenen Feld, gilt Φ(t) = B · A · cos(ωt). Die Änderungsrate dieses Flusses führt auf U(t) = n · B · A · ω · sin(ωt) mit dem Scheitelwert U_max = n · B · A · ω und ω = 2π · f.',
  }),
  val({
    key: 'lb5-g-scheitel-aus-eff',
    q: 'Ein Netzteil liefert Wechselspannung mit dem Effektivwert 24 V (sinusförmig). Welchen Scheitelwert hat die Spannung? Gib ihn in Volt an.',
    value: 33.9,
    unit: 'V',
    kind: 'decimal',
    eps: 0.3,
    why: 'Für sinusförmige Spannung ist U_max = √2 · U_eff = 1,414 · 24 V = 33,9 V.',
    fw: 'Der Effektivwert einer Wechselspannung ist der Wert der Gleichspannung, die an demselben Widerstand dieselbe mittlere Leistung umsetzt. Für sinusförmige Spannung gilt U_eff = U_max / √2.',
  }),
  val({
    key: 'lb5-g-schweisstrafo',
    q: 'Ein Schweißtransformator, den du als ideal ansiehst, liegt primär an 230 V und liefert sekundär 4,6 V bei der Stromstärke 150 A. Welche Stromstärke fließt in der Primärspule? Gib sie in Ampere an.',
    value: 3,
    unit: 'A',
    kind: 'decimal',
    eps: 0.03,
    why: 'Die Sekundärleistung beträgt P₂ = U₂ · I₂ = 4,6 V · 150 A = 690 W. Beim idealen Transformator ist P₁ = P₂, also I₁ = P₁ / U₁ = 690 W / 230 V = 3,0 A.',
    fw: 'Beim idealen Transformator ist die abgegebene Leistung gleich der aufgenommenen, U₁ · I₁ = U₂ · I₂. Die Stromstärken verhalten sich deshalb umgekehrt wie die Spannungen.',
  }),
  val({
    key: 'lb5-g-leuchtreklame-trafo',
    q: 'Der Transformator einer Leuchtreklame setzt die Netzspannung 230 V auf 5,75 kV herauf. Seine Primärspule hat 400 Windungen. Wie viele Windungen hat die Sekundärspule?',
    value: 10000,
    unit: 'Windungen',
    kind: 'integer',
    why: 'Aus U₁ / U₂ = N₁ / N₂ folgt N₂ = N₁ · U₂ / U₁ = 400 · 5750 V / 230 V = 10 000. Das Windungsverhältnis beträgt 1 : 25.',
    fw: 'Für den idealen Transformator gilt U₁ / U₂ = N₁ / N₂ mit den Windungszahlen N₁ der Primär- und N₂ der Sekundärspule. Beim Umrechnen müssen beide Spannungen in derselben Einheit stehen (1 kV = 1000 V).',
  }),
  val({
    key: 'lb5-g-frequenz-oszi',
    q: 'Auf dem Oszilloskop beträgt der Abstand zweier aufeinanderfolgender positiver Maxima einer Generatorspannung 8,0 ms. Welche Frequenz hat die Spannung? Gib sie in Hertz an.',
    value: 125,
    unit: 'Hz',
    kind: 'integer',
    why: 'Der Abstand zweier gleichartiger Maxima ist die Periodendauer T = 8,0 ms = 0,0080 s. Damit ist f = 1/T = 1 / 0,0080 s = 125 Hz.',
    fw: 'Die Periodendauer T ist die Zeit für eine volle Schwingung, die Frequenz ist f = 1/T. Bei einem Generator mit einer rotierenden Spule entspricht eine Periode einer vollen Umdrehung.',
  }),
  (): Task =>
    coordinateClickTask({
      question:
        'Die Spule eines Generators dreht sich gleichmäßig; eine volle Umdrehung dauert 20 ms. Die induzierte Spannung ist sinusförmig mit dem Scheitelwert 6 V; sie beginnt bei t = 0 mit dem Wert 0 V und steigt an. Trage die Spannung zu den Zeiten 0, 5, 10, 15 und 20 ms als Punkte ein. Waagerechte Achse: Zeit t in ms, senkrechte Achse: Spannung U in V.',
      x: 0,
      y: 0,
      points: [
        { x: 0, y: 0 },
        { x: 5, y: 6 },
        { x: 10, y: 0 },
        { x: 15, y: -6 },
        { x: 20, y: 0 },
      ],
      xRange: [0, 21],
      yRange: [-7, 7],
      solution: 'Punkte (0 | 0), (5 | 6), (10 | 0), (15 | −6) und (20 | 0)',
      explanation:
        'Eine Umdrehung entspricht einer Periode T = 20 ms. Nach T/4 = 5 ms ist die Spannung am positiven Maximum (6 V), nach T/2 = 10 ms wieder null, nach 3T/4 = 15 ms am negativen Maximum (−6 V) und nach T = 20 ms wieder null.',
      instruction: 'Tippe nacheinander die fünf gesuchten Punkte im Koordinatensystem an:',
      dedupeKey: 'ph:j11gkn:lb5-g-click-sinus',
      fachwissen: {
        text: 'Eine sinusförmige Wechselspannung U(t) = U_max · sin(2π · t / T) wiederholt sich nach der Periodendauer T. Ihre markanten Werte liegen bei den Viertelperioden.',
      },
    }),
  (): Task =>
    withFw(
      meterReadTask({
        question:
          'Am Oszilloskop liest man an einer sinusförmigen Wechselspannung den Scheitelwert 17 V ab. Ein Wechselspannungs-Voltmeter mit dem Messbereich 0 … 15 V zeigt Effektivwerte an. Stelle den Zeiger auf den Wert, den das Voltmeter anzeigt.',
        instrument: 'voltmeter',
        mode: 'set',
        min: 0,
        max: 15,
        majorStep: 5,
        minorStep: 0.5,
        unit: 'V',
        value: 12,
        range: 'Messbereich 0 … 15 V',
        solution: '12 V',
        explanation:
          'Der Effektivwert ist U_eff = U_max / √2 = 17 V / 1,414 ≈ 12 V. Zwischen zwei Zahlenmarken (Abstand 5 V) liegen zehn Abschnitte zu je 0,5 V; der Zeiger gehört vier Abschnitte hinter die 10.',
        dedupeKey: 'ph:j11gkn:lb5-g-voltmeter-effektiv',
      }),
      'Wechselspannungsmesser zeigen in der Regel Effektivwerte an, während ein Oszilloskop den Scheitelwert abzulesen erlaubt. Beide Werte hängen bei einer Sinusspannung über einen festen Faktor zusammen.',
    ),
  mc({
    key: 'lb5-g-nulldurchgang',
    q: 'Eine Spule rotiert in einem homogenen Magnetfeld und erzeugt eine Wechselspannung. In welcher Lage der Spule ist die induzierte Spannung im Augenblick null?',
    right: 'Wenn die Spulenebene senkrecht zu den Feldlinien steht; der Fluss ist dann maximal.',
    wrong: [
      'Wenn die Spulenebene parallel zu den Feldlinien liegt, denn dann ist der Fluss null.',
      'Wenn die Spule um 45° gegen die Feldlinien geneigt ist, weil sich dort alle Anteile ausgleichen.',
      'In keiner Lage, denn eine rotierende Spule induziert zu jedem Zeitpunkt eine Spannung.',
    ],
    why: 'Die Spannung ist proportional zur Änderungsrate des Flusses. Bei Lage senkrecht zu den Feldlinien hat Φ(t) ein Maximum und damit die Steigung null. Bei paralleler Lage ist Φ = 0, aber die Änderung am größten, dort ist die Spannung maximal.',
    fw: 'Für die Spule im homogenen Feld gilt Φ(t) = Φ_max · cos(ωt) mit dem Winkel ωt zwischen Flächennormale und Feldlinien. Die induzierte Spannung folgt dem Induktionsgesetz U_ind = −n · ΔΦ/Δt.',
  }),
  mc({
    key: 'lb5-g-zuschalten',
    q: 'Ein Transformator liegt primär an einer festen Wechselspannung. Sekundär wird zu einem bereits eingeschalteten Verbraucher ein zweiter, gleicher Verbraucher parallel zugeschaltet. Wie verändert sich die Stromstärke in der Primärspule?',
    right: 'Sie steigt, weil die Primärseite die zusätzliche Leistung liefern muss.',
    wrong: [
      'Sie bleibt gleich, weil die Primärspannung unverändert ist.',
      'Sie sinkt, weil sich die Belastung auf zwei Verbraucher verteilt.',
      'Sie steigt nur, wenn die Sekundärspule mehr Windungen hat als die Primärspule.',
    ],
    why: 'Der zweite Verbraucher entnimmt zusätzliche Leistung. Beim (nahezu) idealen Transformator ist P₁ = P₂, und bei fester Primärspannung steigt dann I₁. Das gilt unabhängig vom Windungsverhältnis.',
    fw: 'Bei einem (nahezu) idealen Transformator ist die aufgenommene Leistung gleich der abgegebenen, U₁ · I₁ = U₂ · I₂. Verbraucher am selben Netz liegen parallel; ihre Stromstärken addieren sich.',
  }),
  mc({
    key: 'lb5-g-schleifringe',
    q: 'Wozu dienen die Schleifringe an der rotierenden Spule eines einfachen Wechselspannungsgenerators?',
    right: 'Sie leiten die Spannung der rotierenden Spule über feststehende Bürsten zum Verbraucher ab.',
    wrong: [
      'Sie richten die Spannung gleich, sodass der Verbraucher Gleichspannung erhält.',
      'Sie verstärken das Magnetfeld im Bereich der rotierenden Spule.',
      'Sie halten die Frequenz der erzeugten Spannung unabhängig von der Drehzahl konstant.',
    ],
    why: 'Schleifringe sind durchgehende Kontaktringe, an denen feststehende Bürsten schleifen. So bleibt die Wechselspannung erhalten und die Leitungen verdrillen nicht. Eine Gleichrichtung würde ein Kommutator mit geteiltem Ring bewirken.',
    fw: 'Ein Wechselspannungsgenerator mit rotierender Spule besteht aus Magnetfeld, Spule, Schleifringen und Bürsten. Ein Kommutator mit geteiltem Ring dagegen kehrt in jeder halben Umdrehung die Verbindung um.',
  }),
  mc({
    key: 'lb5-g-antriebsleistung',
    q: 'Warum muss ein Generator, aus dem Strom entnommen wird, kräftiger angetrieben werden als im Leerlauf?',
    right: 'Auf den Induktionsstrom in der Spule wirkt im Feld eine bremsende Kraft, die überwunden werden muss.',
    wrong: [
      'Die Lagerreibung wächst bei Stromentnahme, weil sich die Schleifringe erwärmen.',
      'Das Magnetfeld des Generators wird bei Stromentnahme schwächer und muss erst neu aufgebaut werden.',
      'Die Frequenz steigt bei Belastung, und für die höhere Drehzahl ist mehr Antrieb nötig.',
    ],
    why: 'Fließt Strom, wirkt auf die stromdurchflossene Spule im Feld nach Lenz eine Kraft, die der Drehung entgegenwirkt. Die mechanische Leistung muss die abgegebene elektrische Leistung (und die Verluste) aufbringen; ohne Strom ist die Bremswirkung klein.',
    fw: 'Ein Generator wandelt mechanische Energie in elektrische Energie um. Die abgegebene elektrische Leistung ist P = U · I.',
  }),
  ms({
    key: 'lb5-g-ms-effektivwert',
    q: 'Welche Aussagen zum Effektivwert einer sinusförmigen Wechselspannung sind richtig?',
    right: [
      'Eine Glühlampe leuchtet an Wechselspannung mit dem Effektivwert U im Mittel so hell wie an Gleichspannung U.',
      'Der Scheitelwert ist um den Faktor √2 größer als der Effektivwert.',
      'Die Netzspannung 230 V ist ein Effektivwert; der Scheitelwert liegt bei etwa 325 V.',
    ],
    wrong: [
      'Der Effektivwert ist der zeitliche Mittelwert der Spannung über eine ganze Periode.',
      'Der Scheitelwert ist halb so groß wie der Effektivwert und nur ein Rechenwert.',
    ],
    why: 'Der Effektivwert ist über die mittlere Leistung am Widerstand definiert, nicht über den Mittelwert der Spannung, der bei Sinusspannung null wäre. Für die Sinusform gilt U_max = √2 · U_eff, bei 230 V also etwa 325 V.',
    fw: 'Die Leistung an einem ohmschen Widerstand ist P = U²/R. Für eine sinusförmige Wechselspannung U(t) = U_max · sin(ωt) ändert sich die Momentanleistung dauernd; Effektivwert und Scheitelwert sind zwei verschiedene Kenngrößen derselben Spannung.',
  }),
  pm({
    key: 'lb5-g-pm-verluste',
    q: 'Ordne jedem Verlust im realen Transformator die passende Gegenmaßnahme zu.',
    pairs: [
      ['Stromwärme in den Wicklungen (I² · R)', 'Draht mit großem Querschnitt und kleinem Widerstand verwenden'],
      ['Wirbelströme im Eisenkern', 'Kern aus gegeneinander isolierten dünnen Blechen aufbauen'],
      ['Ummagnetisierungsverluste', 'weichmagnetisches Kernmaterial wie Siliziumeisen verwenden'],
      ['Streufluss (nicht jeder Fluss durchsetzt beide Spulen)', 'beide Spulen auf einem gemeinsamen geschlossenen Kern anordnen'],
    ],
    why: 'Ein dicker Draht senkt den Widerstand und damit die Stromwärme. Dünne, isolierte Bleche unterbrechen die Strombahnen der Wirbelströme. Weichmagnetisches Material lässt sich mit wenig Verlust ummagnetisieren. Ein geschlossener Kern führt den Fluss durch beide Spulen.',
    fw: 'In realen Transformatoren geht ein Teil der Energie als Wärme verloren. Man begrenzt die Verluste durch angepasste Bauweise von Wicklung und Kern.',
  }),
  srt({
    key: 'lb5-g-sort-momentanspannung',
    q: 'Eine Generatorspule dreht sich gleichmäßig im homogenen Feld. Ihre Momentanspannung ist U = U_max · sin φ, wobei φ der Winkel zwischen der Flächennormalen und den Feldlinien ist. Ordne die Lagen nach dem Betrag der Momentanspannung. Beginne mit dem kleinsten Betrag.',
    inOrder: ['φ = 10°', 'φ = 45°', 'φ = 120°', 'φ = 80°'],
    why: 'Die Sinuswerte sind sin 10° = 0,17, sin 45° = 0,71, sin 120° = 0,87 und sin 80° = 0,98. Die Spannung erreicht ihren Betrag also am größten bei Winkeln nahe 90°, auch wenn der Winkel 120° größer ist als 80°.',
    fw: 'Die Momentanspannung einer rotierenden Spule ist U = U_max · sin φ mit φ = ω · t. Die Sinuswerte bestimmt man mit dem Taschenrechner im Gradmaß (DEG).',
  }),
  ce({
    key: 'lb5-g-ce-generator',
    q: 'Ein Generator mit rotierender Spule liefert eine Wechselspannung mit dem Scheitelwert U_max und der Frequenz f. Wie ändern sich beide Größen, wenn nur die genannte Größe verändert wird?',
    leftTitle: 'Änderung am Generator',
    rightTitle: 'Folge',
    pairs: [
      ['Die Spule dreht sich mit doppelter Drehzahl.', 'U_max und f verdoppeln sich.'],
      ['Die Spule erhält die doppelte Windungszahl.', 'U_max verdoppelt sich, f bleibt gleich.'],
      ['Es werden Magnete mit halber Flussdichte eingesetzt.', 'U_max halbiert sich, f bleibt gleich.'],
      ['Die Spulenfläche wird auf ein Drittel verkleinert.', 'U_max sinkt auf ein Drittel, f bleibt gleich.'],
    ],
    why: 'Aus U_max = n · B · A · ω folgt: U_max ist zu n, B, A und ω proportional. Die Frequenz f = ω / 2π hängt nur von der Drehzahl ab, nicht von Windungszahl, Feld oder Fläche.',
    fw: 'Der Scheitelwert der Generatorspannung ist U_max = n · B · A · ω. Die Frequenz der Spannung ist gleich der Umdrehungsfrequenz der Spule.',
  }),
)

// ─── ph-j11gk-lb5-lenz: Lenz'sches Gesetz und Wirbelströme ────────────────────

const bremseKraftScene: CoordinateScene = {
  xRange: [0, 6],
  yRange: [0, 12],
  snap: 'integer',
  objects: [{ id: 'f-v-gerade', kind: 'line', x1: 0, y1: 0, x2: 2, y2: 4 }],
}

const lenz: Topic['generate'] = mixedVariants(
  mc({
    key: 'lb5-l-richtung-hinein-waechst',
    q: 'Eine kreisförmige Leiterschleife liegt in der Zeichenebene, du blickst von vorn auf sie. Ein homogenes Magnetfeld durchsetzt sie senkrecht, zeigt in die Zeichenebene hinein, und seine Flussdichte nimmt zu. In welcher Richtung fließt der Induktionsstrom (technische Stromrichtung, von Plus nach Minus)?',
    right: 'Gegen den Uhrzeigersinn; sein Magnetfeld zeigt im Inneren der Schleife aus der Zeichenebene heraus.',
    wrong: [
      'Im Uhrzeigersinn; sein Magnetfeld verstärkt das äußere Feld, damit der Fluss weiter wächst.',
      'Es fließt kein Strom, weil das Feld homogen ist und sich nur seine Stärke ändert.',
      'Im Uhrzeigersinn, weil der Induktionsstrom stets in Richtung der äußeren Feldlinien zirkulieren muss.',
    ],
    why: 'Der Fluss in die Zeichenebene hinein nimmt zu. Nach Lenz wirkt der Induktionsstrom dieser Zunahme entgegen, sein Feld zeigt im Inneren der Schleife also aus der Zeichenebene heraus. Das erzeugt ein Strom gegen den Uhrzeigersinn (Rechte-Hand-Regel). Dass das Feld homogen ist, spielt keine Rolle; es kommt auf die Änderung des Flusses an.',
    fw: 'Nach der Regel von Lenz ist der Induktionsstrom so gerichtet, dass sein Magnetfeld der Änderung des Flusses entgegenwirkt, die ihn verursacht. Die Richtung des Stroms ergibt sich aus dem Feld, das er im Inneren der Schleife erzeugen muss.',
  }),
  ms({
    key: 'lb5-l-ms-uhrzeigersinn',
    q: 'Eine Leiterschleife liegt in der Zeichenebene, du blickst von vorn auf sie. Ein homogenes Feld steht senkrecht zur Zeichenebene und ändert seine Stärke. Bei welchen Änderungen fließt der Induktionsstrom (technische Stromrichtung) im Uhrzeigersinn?',
    right: [
      'Das Feld zeigt in die Zeichenebene hinein und wird schwächer.',
      'Das Feld zeigt aus der Zeichenebene heraus und wird stärker.',
    ],
    wrong: [
      'Das Feld zeigt in die Zeichenebene hinein und wird stärker.',
      'Das Feld zeigt aus der Zeichenebene heraus und wird schwächer.',
    ],
    why: 'Wird ein Feld in die Zeichenebene hinein schwächer, versucht der Induktionsstrom den Fluss zu stützen: sein Feld zeigt hinein, der Strom fließt im Uhrzeigersinn. Wird ein Feld aus der Ebene heraus stärker, zeigt das Gegenfeld hinein, ebenfalls Uhrzeigersinn. Die beiden anderen Fälle liefern den Strom gegen den Uhrzeigersinn.',
    fw: 'Nimmt der Fluss zu, erzeugt der Induktionsstrom ein Feld gegen die Feldrichtung; nimmt er ab, ein Feld in Feldrichtung. Mit der Rechte-Hand-Regel für die Schleife folgt daraus der Umlaufsinn des Stroms.',
  }),
  mc({
    key: 'lb5-l-thomson-ring',
    q: 'Auf dem senkrechten Eisenkern einer Spule liegt ein geschlossener Aluminiumring. Beim Einschalten des Stroms in der Spule springt der Ring nach oben (Thomson’scher Ringversuch). Wie lässt sich das erklären?',
    right: 'Das wachsende Feld induziert im Ring einen Strom mit entgegengerichtetem Feld; beide Felder stoßen sich ab.',
    wrong: [
      'Der Eisenkern magnetisiert den Aluminiumring, der dann vom Feld nach oben gezogen wird.',
      'Der Strom der Spule springt auf den Ring über und treibt ihn durch die Lorentzkraft nach oben.',
      'Die Wärme im Ring dehnt die Luft darunter schlagartig aus und hebt ihn dadurch an.',
    ],
    why: 'Beim Einschalten wächst der Fluss durch den Ring. Der Induktionsstrom im Ring erzeugt ein Gegenfeld, und die gegeneinander gerichteten Felder stoßen sich ab. Aluminium wird nicht magnetisiert, und ein Stromübersprung findet nicht statt.',
    fw: 'Aluminium ist ein guter elektrischer Leiter, aber nicht ferromagnetisch. Ein geschlossener Leiterring hat einen kleinen Widerstand, sodass schon bei kleiner Induktionsspannung ein großer Strom fließt.',
  }),
  mc({
    key: 'lb5-l-hand-kraft',
    q: 'Eine Leiterschleife aus Kupferdraht wird mit der Hand aus dem Feld eines starken Magneten gezogen. Wie unterscheidet sich der Kraftaufwand, wenn die Schleife einmal geschlossen und einmal an einer Stelle aufgeschnitten ist?',
    right: 'Bei der geschlossenen Schleife zieht man gegen eine bremsende Kraft, bei der aufgeschnittenen kaum, da dort kein Strom fließt.',
    wrong: [
      'Bei der aufgeschnittenen Schleife ist der Kraftaufwand größer, weil sich die Spannung nicht über einen Strom abbauen kann.',
      'Beide Schleifen setzen der Bewegung dieselbe Kraft entgegen, denn die Induktionsspannung ist gleich groß.',
      'Bei der geschlossenen Schleife unterstützt das Feld die Bewegung und zieht sie aus dem Feld heraus.',
    ],
    why: 'In beiden Schleifen entsteht eine Spannung. Nur in der geschlossenen fließt ein Strom, auf den im Feld eine Kraft wirkt, die nach Lenz der Bewegung entgegengerichtet ist. Die aufgeschnittene Schleife wird nahezu kräftefrei bewegt. Die aufgewandte Arbeit der Hand wird in Wärme umgesetzt.',
    fw: 'Auf stromdurchflossene Leiter im Magnetfeld wirkt eine Kraft, bei Leitern senkrecht zum Feld F = B · I · l. Ein Magnet übt auf einen ruhenden, stromlosen Draht keine solche Kraft aus.',
  }),
  mc({
    key: 'lb5-l-kamm-pendel',
    q: 'Ein Aluminiumpendel schwingt durch den Spalt zwischen den Polen eines starken Magneten und kommt schnell zur Ruhe. Ein Pendel, das wie ein Kamm tief eingeschnitten ist, schwingt deutlich länger. Wie lässt sich das erklären?',
    right: 'Die Einschnitte unterbrechen die Strombahnen; es entstehen nur schwache Wirbelströme und weniger Bremswirkung.',
    wrong: [
      'Durch die Einschnitte ist das Pendel leichter, und die Bewegung wird dadurch weniger gebremst.',
      'Der Kamm wird vom Magneten stärker angezogen und schwingt deshalb länger weiter.',
      'In den Einschnitten wird die Induktionsspannung größer und treibt das Pendel an.',
    ],
    why: 'Die Wirbelströme können sich nur in zusammenhängendem Metall ausbilden. Die Schlitze zwingen sie auf kurze, enge Bahnen, der Strom und damit die Bremskraft werden klein. Die Masse allein erklärt den Unterschied nicht.',
    fw: 'Wirbelströme sind ringförmige Induktionsströme in ausgedehnten Leitern, in denen sich der magnetische Fluss ändert. Sie erwärmen das Metall, und auf sie wirkt im Magnetfeld eine Kraft.',
  }),
  val({
    key: 'lb5-l-pendel-waerme',
    q: 'Ein Aluminiumpendel (Masse 0,20 kg) wird aus 5,0 cm Höhe über seinem tiefsten Punkt losgelassen. Es schwingt durch ein Magnetfeld und steigt auf der anderen Seite nur noch bis 2,0 cm Höhe über dem tiefsten Punkt. Luft- und Lagerreibung bleiben unberücksichtigt. Wie viel Energie wurde beim Durchgang durch das Feld in Wärme umgewandelt? Verwende g = 9,81 m/s² und gib die Energie in Millijoule an.',
    value: 58.9,
    unit: 'mJ',
    kind: 'decimal',
    eps: 0.6,
    why: 'Die Höhe nimmt um 3,0 cm ab. Die Lageenergie sinkt um ΔE = m · g · Δh = 0,20 kg · 9,81 m/s² · 0,030 m = 0,0589 J = 58,9 mJ. Diese Energie ist durch Wirbelströme in Wärme umgesetzt worden.',
    fw: 'Die Lageenergie eines Körpers der Masse m in der Höhe h beträgt E = m · g · h. Wirbelströme wandeln Bewegungsenergie in Wärme um; ohne andere Verluste ist die Abnahme der mechanischen Energie gleich der erzeugten Wärme.',
  }),
  (): Task => ({
    ...barChartTask({
      question:
        'Dasselbe Pendel (Masse 0,20 kg, g = 9,81 m/s²) steigt nach dem Durchgang durch das Magnetfeld statt aus 5,0 cm nur noch auf 2,0 cm Höhe über dem tiefsten Punkt. Stelle dar: Lageenergie am Start, Lageenergie am Ende und die in Wärme umgesetzte Energie, jeweils in Millijoule auf Vielfache von 10 mJ gerundet.',
      categories: ['Start', 'Ende', 'Wärme'],
      data: [100, 40, 60],
      yMax: 100,
      step: 10,
      yLabel: 'Energie in mJ',
      solution: '100 mJ, 40 mJ und 60 mJ',
      explanation:
        'Start: 0,20 kg · 9,81 m/s² · 0,050 m = 98 mJ ≈ 100 mJ. Ende: 0,20 · 9,81 · 0,020 J = 39 mJ ≈ 40 mJ. Die Differenz 59 mJ ≈ 60 mJ wurde in Wärme umgesetzt; die Bilanz geht auf.',
      dedupeKey: 'ph:j11gkn:lb5-l-balken-pendel',
    }),
    fachwissen: {
      text: 'Die Energie bleibt insgesamt erhalten. Nimmt die mechanische Energie ab, taucht die Differenz in anderer Form wieder auf, hier als Wärme im Metall.',
    },
  }),
  ms({
    key: 'lb5-l-ms-aussagen',
    q: 'Welche Aussagen zum Lenz’schen Gesetz sind richtig?',
    right: [
      'Der Induktionsstrom ist stets so gerichtet, dass er der Flussänderung entgegenwirkt, die ihn verursacht.',
      'Das Lenz’sche Gesetz ist eine Folge der Energieerhaltung.',
      'Das Gegenfeld des Induktionsstroms hebt die Flussänderung nur teilweise auf.',
    ],
    wrong: [
      'Der Induktionsstrom verstärkt die Flussänderung, die ihn verursacht, weil er so Energie gewinnt.',
      'Der Induktionsstrom gleicht die Flussänderung vollständig aus, sodass der Fluss immer konstant bleibt.',
    ],
    why: 'Würde der Induktionsstrom die Änderung verstärken, ergäbe sich Energie aus dem Nichts. Er wirkt ihr deshalb entgegen, hebt sie aber nicht auf: Für das Gegenfeld braucht man eine Spannung, und die entsteht nur, solange sich der Fluss ändert.',
    fw: 'Das Induktionsgesetz U_ind = −n · ΔΦ/Δt legt den Betrag der Induktionsspannung fest; ihre Richtung wird durch das Lenz’sche Gesetz bestimmt. Das Minuszeichen in der Formel steht für diese Richtungsregel.',
  }),
  (): Task => ({
    ...coordinateDrawTask({
      question:
        'Eine Aluminiumplatte wird durch das Feld einer Wirbelstrombremse gezogen. Bei kleinen Geschwindigkeiten ist die Bremskraft proportional zur Geschwindigkeit; bei v = 2,0 m/s beträgt sie 4,0 N. Zeichne den Zusammenhang zwischen Bremskraft und Geschwindigkeit als Gerade. Waagerechte Achse: Geschwindigkeit v in m/s, senkrechte Achse: Bremskraft F in N.',
      solutionScene: bremseKraftScene,
      solution: 'Gerade durch den Ursprung und den Punkt (2 | 4)',
      explanation:
        'Bei Proportionalität F = k · v ist k = 4,0 N / 2,0 m/s = 2,0 N·s/m. Die Gerade geht durch den Ursprung und (2 | 4), auch (3 | 6) liegt darauf. Die Induktionsspannung und der Wirbelstrom wachsen mit v, damit auch die Kraft auf den Strom.',
      allowedTools: ['select', 'line', 'delete'],
      instruction: 'Wähle das Werkzeug „Gerade“ und setze zwei Punkte auf der gesuchten Linie.',
    }),
    dedupeKey: 'ph:j11gkn:lb5-l-draw-bremskraft',
    fachwissen: {
      text: 'Eine bewegte Platte im Magnetfeld erfährt eine Bremskraft, deren Größe vom Wirbelstrom abhängt. Dieser wächst mit der induzierten Spannung und damit mit der Geschwindigkeit.',
    },
  }),
  val({
    key: 'lb5-l-bremsleistung',
    q: 'Die Bremskraft einer Wirbelstrombremse beträgt bei v = 2,0 m/s genau 4,0 N und ist bei kleinen Geschwindigkeiten proportional zu v. Welche Leistung wird bei der konstanten Geschwindigkeit 3,0 m/s in Wärme umgesetzt? Gib sie in Watt an.',
    value: 18,
    unit: 'W',
    kind: 'integer',
    why: 'Bei Proportionalität beträgt die Kraft bei 3,0 m/s: F = 4,0 N · 3,0 / 2,0 = 6,0 N. Die mechanische Leistung ist P = F · v = 6,0 N · 3,0 m/s = 18 W; sie erscheint vollständig als Wärme.',
    fw: 'Die Leistung einer konstanten Kraft, die entlang der Bewegungsrichtung wirkt, ist P = F · v. Bei konstanter Geschwindigkeit ist die Bremsleistung gleich der aufgewendeten Antriebsleistung.',
  }),
  mc({
    key: 'lb5-l-arago-scheibe',
    q: 'Eine leicht drehbar gelagerte Kupferscheibe hängt waagerecht über einem Hufeisenmagneten, der um eine senkrechte Achse in Drehung versetzt wird. Was beobachtet man an der Scheibe?',
    right: 'Sie dreht sich in gleicher Richtung mit, bleibt aber langsamer als der Magnet.',
    wrong: [
      'Sie bleibt in Ruhe, weil Kupfer nicht magnetisierbar ist und das Feld es nicht beeinflusst.',
      'Sie dreht sich genauso schnell wie der Magnet, weil das Feld sie fest mitnimmt.',
      'Sie dreht sich entgegengesetzt zum Magneten, weil der Induktionsstrom das Feld umkehrt.',
    ],
    why: 'Der drehende Magnet ändert den Fluss durch Bereiche der Scheibe, es entstehen Wirbelströme. Auf diese wirkt im Feld eine Kraft, die nach Lenz der Relativbewegung entgegenwirkt, die Scheibe wird also mitgenommen. Drehte sie sich gleich schnell, gäbe es keine Flussänderung mehr und damit keinen Strom und keine Kraft; sie bleibt daher langsamer.',
    fw: 'Wirbelströme entstehen in ausgedehnten Leitern, in denen sich der magnetische Fluss ändert, nicht nur in ferromagnetischen Stoffen. Auf einen Strom im Magnetfeld wirkt die Kraft F = B · I · l.',
  }),
  pm({
    key: 'lb5-l-pm-anwendungen',
    q: 'Ordne jeder Anwendung zu, wie darin Wirbelströme genutzt werden.',
    pairs: [
      ['Induktionskochfeld', 'Der Topfboden wird durch Wirbelströme direkt erhitzt, das Kochfeld selbst bleibt vergleichsweise kühl.'],
      ['Wirbelstrombremse (Zug, Achterbahn)', 'Eine bewegte Metallschiene wird ohne Berührung gebremst, die Bewegungsenergie wird zu Wärme.'],
      ['Metalldetektor', 'Ein Metallobjekt im Boden verändert durch Wirbelströme das Feld der Suchspule.'],
      ['Dämpfung eines Zeigerinstruments', 'Ein im Magnetfeld bewegter Aluminiumrahmen bremst das Schwingen des Zeigers.'],
    ],
    why: 'In allen vier Fällen ändert sich der Fluss durch ein Metallstück, und es entstehen Wirbelströme. Sie erwärmen das Metall (Kochfeld), bremsen die Bewegung (Bremse, Zeigerdämpfung) oder wirken auf die Spule zurück (Detektor).',
    fw: 'Wirbelströme entstehen in jedem ausgedehnten Leiter, in dem sich der Fluss ändert. Man nutzt ihre Wärme, ihre bremsende Wirkung und ihre Rückwirkung auf das erzeugende Feld.',
  }),
  srt({
    key: 'lb5-l-sort-wirbelstrombremse',
    q: 'Eine Kupferplatte wird in das Feld eines Magneten hineingezogen. Ordne die Vorgänge in der richtigen Reihenfolge.',
    inOrder: [
      'Die Kupferplatte wird in das Magnetfeld hineinbewegt.',
      'Der Fluss durch Bereiche der Platte ändert sich.',
      'In der Platte werden Spannungen induziert, es fließen kreisförmige Wirbelströme.',
      'Das Magnetfeld übt auf die Wirbelströme eine Kraft aus, die der Bewegung entgegenwirkt.',
      'Die Bewegungsenergie der Platte wird in Wärme umgewandelt.',
    ],
    why: 'Die Bewegung ändert den Fluss, dieser induziert Spannungen und Ströme. Auf die Ströme wirkt im Feld eine Kraft, die nach Lenz bremst. Die verlorene Bewegungsenergie erwärmt die Platte.',
    fw: 'Wirbelströme entstehen in ausgedehnten Leitern, in denen sich der magnetische Fluss ändert. Nach dem Lenz’schen Gesetz wirkt jede Folge der Induktion ihrer Ursache entgegen.',
  }),
  mc({
    key: 'lb5-l-buegel-kraftrichtung',
    q: 'Ein Metallbügel gleitet auf zwei Schienen, die über einen Widerstand zu einem Stromkreis verbunden sind, mit konstanter Geschwindigkeit nach rechts; der Widerstand liegt links vom Bügel. Das homogene Feld steht senkrecht zur Zeichenebene und zeigt in die Zeichenebene hinein. Wie ist die Kraft gerichtet, die das Feld auf den vom Induktionsstrom durchflossenen Bügel ausübt?',
    right: 'Nach links, entgegen der Bewegungsrichtung des Bügels.',
    wrong: [
      'Nach rechts, in Bewegungsrichtung, sodass er sich selbst beschleunigt.',
      'In die Zeichenebene hinein, in Richtung der Feldlinien.',
      'Es wirkt keine Kraft, weil der Bügel mit konstanter Geschwindigkeit gleitet.',
    ],
    why: 'Der Bügel vergrößert die Fläche und damit den Fluss. Nach Lenz wirkt die Kraft auf den Induktionsstrom dieser Änderung entgegen, also der Bewegung. Deshalb muss man den Bügel dauernd ziehen, damit seine Geschwindigkeit konstant bleibt.',
    fw: 'Die Kraft auf einen stromdurchflossenen Leiter im Magnetfeld steht senkrecht zum Leiter und senkrecht zum Feld. Ihre Richtung hängt von der Stromrichtung ab, die sich hier aus dem Lenz’schen Gesetz ergibt.',
  }),
  val({
    key: 'lb5-l-buegel-zugkraft',
    q: 'Ein Bügel der Länge 0,50 m gleitet mit der konstanten Geschwindigkeit 2,0 m/s auf Schienen in einem homogenen Feld der Flussdichte 0,20 T (senkrecht zur Ebene). Der Gesamtwiderstand des Stromkreises beträgt 0,10 Ω. Mit welcher Kraft muss man den Bügel ziehen, damit er mit konstanter Geschwindigkeit gleitet? Gib die Kraft in Newton an.',
    value: 0.2,
    unit: 'N',
    kind: 'decimal',
    eps: 0.005,
    why: 'Die Induktionsspannung ist U = B · l · v = 0,20 T · 0,50 m · 2,0 m/s = 0,20 V, der Strom I = U/R = 0,20 V / 0,10 Ω = 2,0 A. Die Bremskraft ist F = B · I · l = 0,20 T · 2,0 A · 0,50 m = 0,20 N. Kontrolle: F · v = 0,40 W = U · I.',
    fw: 'Auf einen stromdurchflossenen Leiter der Länge l im Feld B wirkt die Kraft F = B · I · l, wenn Strom und Feld senkrecht zueinander stehen. Die mechanische Leistung F · v entspricht der elektrischen Leistung U · I (Energieerhaltung).',
  }),
  ms({
    key: 'lb5-l-ms-bremse-verstaerken',
    q: 'Welche Maßnahmen verstärken die Bremskraft einer Wirbelstrombremse?',
    right: [
      'ein stärkeres Magnetfeld verwenden',
      'die Metallplatte näher an die Magnetpole bringen',
      'die Platte mit größerer Geschwindigkeit bewegen (im Bereich kleiner Geschwindigkeiten)',
    ],
    wrong: [
      'die Platte mehrfach einschneiden, damit sich die Ströme besser ausbilden',
      'eine Platte aus Kunststoff statt aus Metall verwenden',
    ],
    why: 'Ein stärkeres Feld, ein kleinerer Abstand und eine größere Geschwindigkeit vergrößern die Flussänderung und damit Wirbelstrom und Bremskraft. Einschnitte verhindern die Wirbelströme, und Kunststoff leitet nicht.',
    fw: 'Die Bremskraft auf eine bewegte Metallplatte wirkt auf die in ihr induzierten Wirbelströme, im Feld gilt F = B · I · l. Der Wirbelstrom hängt von der Induktionsspannung und vom Widerstand der Strombahnen in der Platte ab.',
  }),
  srt({
    key: 'lb5-l-sort-material',
    q: 'Vier gleich große Platten werden mit derselben Geschwindigkeit durch dasselbe Magnetfeld gezogen. Ordne die Plattenmaterialien nach der Stärke der Bremswirkung durch Wirbelströme. Beginne mit der schwächsten.',
    inOrder: [
      'Kunststoff (Isolator)',
      'Edelstahl (nicht magnetisch, schlechter Leiter)',
      'Aluminium',
      'Kupfer',
    ],
    why: 'Je besser das Material den Strom leitet, desto größer ist der Wirbelstrom bei gleicher Induktionsspannung. Kunststoff leitet nicht, Edelstahl nur schlecht, Aluminium gut und Kupfer am besten der vier Stoffe.',
    fw: 'Der Wirbelstrom ergibt sich aus Induktionsspannung und Widerstand des Plattenmaterials. Ein Stoff mit kleinem Widerstand führt bei gleicher Spannung einen größeren Strom als ein Stoff mit großem Widerstand.',
  }),
)

/**
 * Szenario-Gruppen: Aufgaben derselben Gruppe teilen eine Content-Identität (contentIds), damit
 * höchstens eine davon in einer Runde vorkommt (Regel 0c, uniqueRound.taskContentIds). Die
 * dedupeKeys bleiben verschieden. Jedes Thema behält danach mindestens 12 eindeutige Identitäten.
 */
const SCENARIO_GROUPS: Record<string, string> = {
  // fluss
  'ph:j11gkn:lb5-f-wenden-delta': 'j11gkn-lb5-szenario-wenden',
  'ph:j11gkn:lb5-f-pm-winkel': 'j11gkn-lb5-szenario-wenden',
  // induktion
  'ph:j11gkn:lb5-i-draw-phi-u': 'j11gkn-lb5-szenario-phi-u',
  'ph:j11gkn:lb5-i-click-phi-u': 'j11gkn-lb5-szenario-phi-u',
  'ph:j11gkn:lb5-i-stab-blv': 'j11gkn-lb5-szenario-bewegter-stab',
  'ph:j11gkn:lb5-i-ladungstrennung': 'j11gkn-lb5-szenario-bewegter-stab',
  // selbstinduktion
  'ph:j11gkn:lb5-s-ausschalten-kv': 'j11gkn-lb5-szenario-ausschalten',
  'ph:j11gkn:lb5-s-ausschalten-richtung': 'j11gkn-lb5-szenario-ausschalten',
  'ph:j11gkn:lb5-s-click-einschalten': 'j11gkn-lb5-szenario-einschalten',
  'ph:j11gkn:lb5-s-anfangssteilheit': 'j11gkn-lb5-szenario-einschalten',
  // generator
  'ph:j11gkn:lb5-g-click-sinus': 'j11gkn-lb5-szenario-spannungsverlauf',
  'ph:j11gkn:lb5-g-nulldurchgang': 'j11gkn-lb5-szenario-spannungsverlauf',
  'ph:j11gkn:lb5-g-sort-momentanspannung': 'j11gkn-lb5-szenario-spannungsverlauf',
  // lenz
  'ph:j11gkn:lb5-l-richtung-hinein-waechst': 'j11gkn-lb5-szenario-schleife-richtung',
  'ph:j11gkn:lb5-l-ms-uhrzeigersinn': 'j11gkn-lb5-szenario-schleife-richtung',
  'ph:j11gkn:lb5-l-pendel-waerme': 'j11gkn-lb5-szenario-pendel',
  'ph:j11gkn:lb5-l-balken-pendel': 'j11gkn-lb5-szenario-pendel',
  'ph:j11gkn:lb5-l-draw-bremskraft': 'j11gkn-lb5-szenario-bremskraft',
  'ph:j11gkn:lb5-l-bremsleistung': 'j11gkn-lb5-szenario-bremskraft',
  'ph:j11gkn:lb5-l-buegel-kraftrichtung': 'j11gkn-lb5-szenario-buegel',
  'ph:j11gkn:lb5-l-buegel-zugkraft': 'j11gkn-lb5-szenario-buegel',
}

const withScenarioGroups =
  (gen: Topic['generate']): Topic['generate'] =>
  (rng) => {
    const task = gen(rng)
    const group = task.dedupeKey ? SCENARIO_GROUPS[task.dedupeKey] : undefined
    return group ? { ...task, contentIds: [...(task.contentIds ?? []), group] } : task
  }

export const PHYSIK_J11GK_LB5_NEU_GENERATORS: Record<string, Topic['generate']> = {
  'ph-j11gk-lb5-induktion': withScenarioGroups(induktion),
  'ph-j11gk-lb5-selbstinduktion': withScenarioGroups(selbstinduktion),
  'ph-j11gk-lb5-generator': withScenarioGroups(generator),
  'ph-j11gk-lb5-lenz': withScenarioGroups(lenz),
  'ph-j11gk-lb5-fluss': withScenarioGroups(fluss),
}
