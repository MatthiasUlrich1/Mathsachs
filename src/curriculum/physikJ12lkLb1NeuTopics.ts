/**
 * Physik Gymnasium Sachsen, JGS 12 Leistungskurs, Lernbereich 1: Mechanische und elektromagnetische Schwingungen.
 * Neu-Aufgabenbanken für bisher leere Themen (händisch formuliert; neu: true / released: false,
 * nur für Prüfer und Entwickler sichtbar).
 *
 * Diese Datei liefert Generatoren für alle IDs in PHYSIK_J12LK_LB1_NEU_TOPIC_IDS. Aufteilung der Themen
 * (verbindlich, gegen Doppelungen):
 *
 *   - ph-j12lk-lb1-harmonisch    Harmonische Schwingung: Kinematik (y, v = ẏ, a = ÿ), Phase, Zeigerdiagramm;
 *                                kein konkretes Pendel.
 *   - ph-j12lk-lb1-pendel        Pendel und Feder: Dynamik konkreter Schwinger (Federpendel, Fadenpendel,
 *                                U-Rohr, Schwimmer), Rückstellkraft, Ansatz einsetzen, T-Formeln.
 *   - ph-j12lk-lb1-lc            LC-Schwingkreis: Thomsonsche Gleichung, formale Analogie zum Federpendel,
 *                                Phasenlage von Spannung und Stromstärke.
 *   - ph-j12lk-lb1-energie       Energie in MECHANISCHEN Schwingungen: E_kin und E_pot über t und über y.
 *   - ph-j12lk-lb1-energieumsatz Energie im SCHWINGKREIS: ½CU² ↔ ½LI², Verluste im Widerstand.
 *   - ph-j12lk-lb1-daempfung     Gedämpfte Schwingung: exponentieller Ansatz, Abklingzeit, Kriechfall qualitativ.
 *   - ph-j12lk-lb1-erzwungene    Erzwungene Schwingung: Erreger, Phasenverschiebung 0/π/2/π,
 *                                Amplituden-Frequenz-Verhalten allgemein.
 *   - ph-j12lk-lb1-resonanz      Resonanzfall speziell: Resonanzkatastrophe, Anwendungen und Gegenmaßnahmen,
 *                                Güte (Q = f₀/Δf, Überhöhung Q·Â_stat).
 *
 * Handgeschriebenes Geschwister (physik12lk.ts, laut Gliederung im selben Lernbereich):
 * ph-j12lk-lb1-schwingung (Mechanische und elektromagnetische Schwingungen: f = 1/T, N = f·t, T = 2π√(l/g)
 * qualitativ). Diese Fragen kommen hier nicht vor.
 *
 * Abgrenzung (nur gelesen, nichts geändert):
 * - Grundkurs-Gegenstück: physikJ12gkLb1NeuTopics.ts (ph-j12gk-lb1-mech-schwing „Mechanische Schwingungen“,
 *   -em-schwing „Elektromagnetische Schwingungen“). Dort stehen u. a. Federpendel 6,0 cm / 1,2 s, Rüttelsieb,
 *   Federpendel D = 25 N/m mit m = 0,200 kg, Stoßdämpfer-Prüfstand (20 % je Periode), Motor auf Federn,
 *   Resonanzkurve eines 6-Hz-Pendels, Fußgängerbrücke, Metalldetektor (2,0 mH / 47 nF), Netz-Sperrkreis
 *   (50 Hz / 4,7 µF), Kondensator 2,0 µF / 100 V mit 5,0 mH, 0,50 H mit 8,0 µF, Entladung mit 12 mJ.
 *   Dazu physikJ11gkLbwNeuTopics.ts (ph-j11gk-lbw-filter) und physikJ12gkLb2NeuTopics.ts (Optik). Hier gibt es
 *   keine gleichen Szenarien, Zahlen oder Fragestämme. Leistungskurs: s(t) = ŝ·sin(ωt + φ₀), v = ds/dt,
 *   a = −ω²·s (Ansatz einsetzen und prüfen), Thomsonsche Gleichung, Dämpfungsansatz s(t) = ŝ₀·e^(−δt)·cos(ωt),
 *   Energie als Funktion von t und y, formale Analogie, Güte.
 * - Innerhalb der Oberstufe: physikJ11lkLb10NeuTopics.ts (Induktion, Spule) liefert nur die Grundlagen für
 *   ph-j12lk-lb1-lc; physikJ12lkLb2NeuTopics.ts (Wellen, stehende Wellen) bleibt getrennt.
 * - Sek I: physikK10Lb1NeuTopics.ts (Mechanische Schwingungen und Wellen: Schaukel, Stimmgabel, Kronleuchter,
 *   Sekundenpendel, Foucault, Kuckucksuhr, Federauto), physikK10Lb4NeuTopics.ts (Hertzsche Wellen).
 *
 * Konventionen:
 * - Ortsfaktor g = 9,81 m/s² (steht in jeder Aufgabe, die ihn braucht). Eingaben ohne Exponenten:
 *   Einheitenvorsätze (mA, µJ, pF, kN/m, mm, ms, kHz usw.). Toleranz etwa 1,5 % des Sollwerts.
 * - Das Gitter beschriftet die Achsen nur mit x/y: Größen, Einheiten und Maßstab stehen in der Frage.
 *   Diagrammpunkte liegen auf ganzzahligem Gitter (günstige Phasen 0°, 30°, 90° …).
 * - Positive Richtungen sind in jeder Aufgabe festgelegt (nach oben, Entladerichtung).
 * - Niveau-Grenzfälle (im Bericht genannt): Amplitudengang V(η) = 1/|1 − η²| ohne Dämpfung (Formel steht im
 *   Fachwissen, nur einsetzen); ω_d² = ω₀² − δ² (Ergebnis des gegebenen Ansatzes); Güte Q = f₀/Δf und
 *   Â_res ≈ Q·Â_stat (vorgegeben); lineare Amplitudenabnahme bei Gleitreibung (qualitativ, ohne Herleitung);
 *   Schwimmer und U-Rohr als Schwinger (Rückstellkraft aus dem Auftrieb bzw. dem Druckunterschied).
 *
 * Regeln (docs/PHYSIK-GYM-AUSBAU-PLAN.md, physik-agent-regeln, physik-content-auftrag-p6.md):
 * - Alles bleibt neu: true / released: false; freigegebene Generatoren werden nicht angefasst.
 *   HAND_WRITTEN gewinnt bei Überschneidung.
 * - Mindestens 12 unabhängige Identitäten je Thema (SCENARIO_GROUPS), eigener dedupeKey je Aufgabe
 *   (Präfix ph:j12lkn:), Einfachauswahl höchstens 35 %, Rechnen höchstens 50 %.
 * - Das vor dem Prüfen sichtbare Fachwissen nennt nie die konkrete Antwort.
 * Prüfen: npx vitest run physikNeuQuality -t "J12LK LB1:"
 */
import type { Rng } from '../lib/rng'
import type { CoordinateScene, GraphObject } from '../lib/coordinateScene'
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

export const PHYSIK_J12LK_LB1_NEU_TOPIC_IDS: readonly string[] = [
  'ph-j12lk-lb1-harmonisch',
  'ph-j12lk-lb1-pendel',
  'ph-j12lk-lb1-lc',
  'ph-j12lk-lb1-energie',
  'ph-j12lk-lb1-resonanz',
  'ph-j12lk-lb1-daempfung',
  'ph-j12lk-lb1-erzwungene',
  'ph-j12lk-lb1-energieumsatz',
]

// ─── lokale Helfer (nur in dieser Datei) ──────────────────────────────────────

/** dedupeKey-Präfix dieser Datei (Oberstufe, Leistungskurs 12, Lernbereich 1, Neu-Bank). */
const K = 'ph:j12lkn:lb1-'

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
  labelEvery?: number
  snap?: number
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

interface DrawSpec {
  key: string
  q: string
  scene: CoordinateScene
  tools: Array<'select' | 'point' | 'segment' | 'ray' | 'line' | 'circle' | 'delete'>
  solution: string
  why: string
  fw: string
  instruction: string
}

/** Strecken zeichnen (coordinateDrawTask). */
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

interface MeterSpec {
  key: string
  q: string
  mode: 'read' | 'set'
  min: number
  max: number
  majorStep: number
  minorStep: number
  unit: string
  value: number
  range: string
  solution: string
  why: string
  fw: string
}

/** Voltmeter ablesen bzw. einstellen (meterReadTask). */
const meter =
  (s: MeterSpec) =>
  (): Task =>
    withFw(
      meterReadTask({
        question: s.q,
        instrument: 'voltmeter',
        mode: s.mode,
        min: s.min,
        max: s.max,
        majorStep: s.majorStep,
        minorStep: s.minorStep,
        unit: s.unit,
        value: s.value,
        range: s.range,
        solution: s.solution,
        explanation: s.why,
        dedupeKey: K + s.key,
      }),
      s.fw,
    )

/** Koordinatenszene mit ganzzahligem Gitter als Lösungsszene. */
const sceneOf = (
  xRange: [number, number],
  yRange: [number, number],
  objects: GraphObject[],
): CoordinateScene => ({ xRange, yRange, cellSize: 32, snap: 'integer', objects })

// ─── ph-j12lk-lb1-harmonisch: Kinematik, Phase, Zeigerdiagramm ─────────────────

const harmonisch: Topic['generate'] = mixedVariants(
  val({
    key: 'harm-val-membran',
    q: 'Die Membran eines Lautsprechers schwingt bei einem Sinuston der Frequenz 200 Hz harmonisch mit der Amplitude 0,50 mm. Berechne den größten Betrag der Geschwindigkeit der Membran. Gib ihn in m/s an.',
    value: 0.6283,
    unit: 'm/s',
    why: 'Aus y(t) = ŷ·sin(ω·t) folgt durch Ableiten v(t) = ŷ·ω·cos(ω·t), der Höchstbetrag ist v_max = ŷ·ω. Mit ω = 2π·200 s⁻¹ ≈ 1257 s⁻¹ ergibt sich v_max = 0,50·10⁻³ m · 1257 s⁻¹ ≈ 0,628 m/s.',
    fw: 'Die Geschwindigkeit ist die Ableitung der Elongation nach der Zeit. Bei y(t) = ŷ·sin(ω·t) ist sie v(t) = ŷ·ω·cos(ω·t), und die Kreisfrequenz folgt aus ω = 2π·f.',
  }),
  val({
    key: 'harm-val-turm',
    q: 'Die Spitze eines schlanken Fernsehturms schwingt bei Wind näherungsweise harmonisch mit der Periodendauer 6,0 s und der Amplitude 0,40 m. Berechne den größten Betrag der Beschleunigung der Turmspitze. Gib ihn in m/s² an.',
    value: 0.4386,
    unit: 'm/s²',
    why: 'Die Kreisfrequenz ist ω = 2π/T = 2π/6,0 s ≈ 1,047 s⁻¹. Die Beschleunigung ist die zweite Ableitung a(t) = −ŷ·ω²·sin(ω·t), ihr Höchstbetrag ist a_max = ŷ·ω² = 0,40 m · (1,047 s⁻¹)² ≈ 0,439 m/s².',
    fw: 'Die Beschleunigung ist die zweite Ableitung der Elongation nach der Zeit. Bei harmonischer Schwingung gilt a(t) = −ω²·y(t), der Höchstbetrag ist daher ŷ·ω².',
  }),
  val({
    key: 'harm-val-phase',
    q: 'Der Messfühler eines Schwingungsprüfers bewegt sich nach y(t) = ŷ·sin(ω·t + φ₀) mit ŷ = 12 mm, der Periodendauer 24 ms und der Anfangsphase φ₀ = 30° (π/6). Berechne die Elongation zur Zeit t = 2,0 ms. Gib sie in mm an.',
    value: 10.39,
    unit: 'mm',
    why: 'Der Winkel ω·t wächst in 24 ms um 360°, in 2,0 ms also um 30°. Die Gesamtphase beträgt 30° + 30° = 60°. Damit ist y = 12 mm · sin 60° ≈ 12 mm · 0,866 ≈ 10,39 mm.',
    fw: 'Das Argument der Sinusfunktion heißt Phase: Es setzt sich aus ω·t und der Anfangsphase φ₀ zusammen. Zwischen dem Winkel in Grad und im Bogenmaß gilt 360° = 2π.',
  }),
  val({
    key: 'harm-val-phasenversatz',
    q: 'Zwei harmonische Schwingungen mit der gleichen Frequenz 25 Hz laufen nebeneinander. Das Maximum der zweiten Schwingung tritt stets 6,0 ms nach dem Maximum der ersten auf. Wie groß ist die Phasenverschiebung der zweiten gegenüber der ersten Schwingung? Gib sie in Grad an.',
    value: 54,
    unit: '°',
    eps: 0.8,
    why: 'Die Periodendauer ist T = 1/25 Hz = 40 ms. Ein zeitlicher Versatz Δt entspricht der Phasenverschiebung Δφ = 360° · Δt/T = 360° · 6,0 ms/40 ms = 54°. Die zweite Schwingung hinkt der ersten um 54° hinterher.',
    fw: 'Ein zeitlicher Versatz zweier gleichfrequenter Schwingungen entspricht einer Phasenverschiebung. Der Bruchteil Δt/T der Periodendauer wird in einen Bruchteil von 360° (bzw. 2π) umgerechnet.',
  }),
  mc({
    key: 'harm-mc-frequenz',
    q: 'Zwei harmonische Schwinger haben dieselbe Amplitude, der zweite schwingt aber mit der doppelten Frequenz. Wie verhalten sich die größten Beträge von Geschwindigkeit und Beschleunigung des zweiten Schwingers zu denen des ersten?',
    right: 'Die Höchstgeschwindigkeit ist doppelt, die Höchstbeschleunigung viermal so groß.',
    wrong: [
      'Höchstgeschwindigkeit und Höchstbeschleunigung sind beide doppelt so groß.',
      'Die Höchstgeschwindigkeit ist viermal, die Höchstbeschleunigung doppelt so groß.',
      'Beide Höchstwerte bleiben gleich, weil die Amplitude gleich ist.',
    ],
    why: 'Es gilt v_max = ŷ·ω und a_max = ŷ·ω². Bei doppelter Frequenz verdoppelt sich ω: v_max wird doppelt so groß, a_max wegen ω² viermal so groß.',
    fw: 'Aus der Elongation y = ŷ·sin(ω·t) erhält man die Geschwindigkeit durch einmaliges und die Beschleunigung durch zweimaliges Ableiten nach der Zeit. Die Kreisfrequenz folgt aus ω = 2π·f.',
  }),
  mc({
    key: 'harm-mc-kriterium',
    q: 'Woran erkennt man in der Bewegungsgleichung, dass eine Schwingung harmonisch ist?',
    right: 'Die Beschleunigung ist der Elongation proportional und entgegengerichtet: a = −ω²·y.',
    wrong: [
      'Die Beschleunigung ist konstant und zeigt stets in Richtung der Ruhelage.',
      'Die Geschwindigkeit ist der Elongation proportional und gleichgerichtet: v = ω·y.',
      'Der Betrag der Beschleunigung ist dem Betrag der Geschwindigkeit proportional.',
    ],
    why: 'Eine Schwingung ist harmonisch, wenn die rücktreibende Beschleunigung der Elongation proportional und entgegengesetzt gerichtet ist. Aus a = ÿ = −ω²·y folgt als Lösung eine Sinus- oder Kosinusfunktion.',
    fw: 'Eine Schwingung heißt harmonisch, wenn ihre Elongation durch eine Sinus- oder Kosinusfunktion der Zeit beschrieben wird. Die Beschleunigung ist die zweite Ableitung der Elongation nach der Zeit.',
  }),
  mc({
    key: 'harm-mc-ableitung',
    q: 'Für eine Schwingung gilt y(t) = ŷ·cos(ω·t). Welcher Ausdruck beschreibt die Geschwindigkeit v(t) = dy/dt?',
    right: 'v(t) = −ŷ·ω·sin(ω·t)',
    wrong: ['v(t) = ŷ·ω·sin(ω·t)', 'v(t) = ŷ·ω·cos(ω·t)', 'v(t) = −ŷ·cos(ω·t)/ω'],
    why: 'Die Ableitung der Kosinusfunktion ist die negative Sinusfunktion, und die Kettenregel liefert den Faktor ω: d/dt [ŷ·cos(ω·t)] = −ŷ·ω·sin(ω·t). Zur Zeit t = 0 ist v = 0, denn dort liegt ein Umkehrpunkt.',
    fw: 'Die Geschwindigkeit ist die Ableitung der Elongation nach der Zeit. Beim Ableiten einer Funktion des Arguments ω·t liefert die Kettenregel den Faktor ω; das Vorzeichen entscheidet über die Bewegungsrichtung.',
  }),
  mc({
    key: 'harm-mc-amplitude-unabhaengig',
    q: 'Welche Größe einer ungedämpften harmonischen Schwingung hängt nicht von der Amplitude ab?',
    right: 'Die Periodendauer.',
    wrong: ['Die Höchstgeschwindigkeit.', 'Die Höchstbeschleunigung.', 'Die Gesamtenergie.'],
    why: 'Die Kreisfrequenz ω und damit T = 2π/ω werden vom System (z. B. D und m) bestimmt, nicht vom Anstoß. Höchstgeschwindigkeit ŷ·ω, Höchstbeschleunigung ŷ·ω² und die Gesamtenergie wachsen dagegen mit der Amplitude.',
    fw: 'Für eine harmonische Schwingung gelten y = ŷ·sin(ω·t), v_max = ŷ·ω, a_max = ŷ·ω², T = 2π/ω und E = ½·D·ŷ². Dabei ist ŷ die Amplitude und ω die Kreisfrequenz.',
  }),
  click({
    key: 'harm-click-v',
    q: 'Ein Schwinger bewegt sich nach y(t) = ŷ·cos(ω·t) mit der Periodendauer 12 ms. Trage die Punkte des Geschwindigkeits-Zeit-Diagramms v(t) für t = 0, 1 ms, 3 ms, 5 ms und 6 ms ein. Waagerechte Achse x: Zeit t in ms, senkrechte Achse y: Geschwindigkeit in Einheiten von v_max/10 (y = 10 bedeutet +v_max). Die positive Richtung ist die der Elongation y.',
    points: [
      { x: 0, y: 0 },
      { x: 1, y: -5 },
      { x: 3, y: -10 },
      { x: 5, y: -5 },
      { x: 6, y: 0 },
    ],
    xRange: [0, 8],
    yRange: [-12, 12],
    solution: 'Punkte (0 | 0), (1 | −5), (3 | −10), (5 | −5) und (6 | 0)',
    why: 'Aus y = ŷ·cos(ω·t) folgt v = −ŷ·ω·sin(ω·t) = −v_max·sin(30° · t/ms). Bei 0 ms ist sin 0° = 0, bei 1 ms sin 30° = 0,5 (v = −0,5·v_max, y = −5), bei 3 ms sin 90° = 1 (y = −10), bei 5 ms sin 150° = 0,5 (y = −5) und bei 6 ms sin 180° = 0.',
    fw: 'Die Geschwindigkeit ist die Steigung der y(t)-Kurve. Wo die Kurve y(t) ihr Maximum hat, ist v = 0, und im steilsten Abschnitt hat v ihren größten Betrag.',
    instruction: 'Tippe nacheinander die fünf gesuchten Punkte im Koordinatensystem an:',
  }),
  nl({
    key: 'harm-nl-zeiten',
    q: 'Ein Schwinger mit der Periodendauer T = 20 s wird zur Zeit t = 0 im unteren Umkehrpunkt losgelassen: y(t) = −ŷ·cos(ω·t), die positive Richtung zeigt nach oben. Platziere auf der Zeitachse (in s) die ersten Zeitpunkte, zu denen die Geschwindigkeit nach oben ihren Höchstwert hat, die Beschleunigung ihren Höchstwert nach unten hat und die Geschwindigkeit nach unten ihren Höchstwert hat.',
    min: 0,
    max: 20,
    step: 4,
    snap: 1,
    items: [
      { id: 'a', label: 'v↑ max', value: 5 },
      { id: 'b', label: 'a↓ max', value: 10 },
      { id: 'c', label: 'v↓ max', value: 15 },
    ],
    solution: 'v↑ max: 5 s, a↓ max: 10 s, v↓ max: 15 s',
    why: 'Mit y = −ŷ·cos(ω·t) ist v = ŷ·ω·sin(ω·t): Nach T/4 = 5 s (ω·t = 90°) hat v den Höchstwert nach oben, die Ruhelage wird durchlaufen. Die Beschleunigung a = −ω²·y zeigt nach unten, wenn y positiv ist, und ist am größten im oberen Umkehrpunkt nach T/2 = 10 s. Nach 3T/4 = 15 s durchläuft der Schwinger die Ruhelage nach unten: v = −ŷ·ω.',
    fw: 'Für y = −ŷ·cos(ω·t) sind v = ŷ·ω·sin(ω·t) und a = ŷ·ω²·cos(ω·t) die Ableitungen; ω·t = 2π·t/T ist der Phasenwinkel. Die Zeitachse ist in Abschnitte zu 4 s eingeteilt.',
    instruction: 'Ziehe jede Marke an die Stelle der Zeitachse (in s), an der das Ereignis zum ersten Mal eintritt.',
  }),
  pm({
    key: 'harm-pm-umkehr',
    q: 'Ein Schwinger bewegt sich nach y(t) = ŷ·sin(ω·t), die positive Richtung zeigt nach oben. Ordne jedem Zustand die Werte von Geschwindigkeit v und Beschleunigung a zu.',
    pairs: [
      ['Durchgang durch die Ruhelage nach oben', 'v = +v_max, a = 0'],
      ['Oberer Umkehrpunkt', 'v = 0, a = −a_max'],
      ['Durchgang durch die Ruhelage nach unten', 'v = −v_max, a = 0'],
      ['Unterer Umkehrpunkt', 'v = 0, a = +a_max'],
    ],
    why: 'In der Ruhelage ist y = 0 und damit a = −ω²·y = 0, die Geschwindigkeit hat dort ihren Höchstbetrag (nach oben positiv, nach unten negativ). In den Umkehrpunkten ist v = 0, und die Beschleunigung zeigt zur Ruhelage hin: oben nach unten (−a_max), unten nach oben (+a_max).',
    fw: 'Für y(t) = ŷ·sin(ω·t) sind v = ŷ·ω·cos(ω·t) und a = −ŷ·ω²·sin(ω·t) die beiden Ableitungen. Das Vorzeichen gibt die Richtung relativ zur festgelegten positiven Richtung an.',
  }),
  draw({
    key: 'harm-draw-zeiger',
    q: 'Eine harmonische Schwingung mit der Amplitude 5 cm wird durch einen Zeiger dargestellt, der sich gegen den Uhrzeigersinn dreht. Seine senkrechte Komponente ist die Elongation y, seine Länge die Amplitude (1 Kästchen = 1 cm). Zur Zeit t = 0 beträgt die Elongation +3 cm und nimmt zu; der Zeiger liegt im ersten Quadranten (rechts von der senkrechten Achse). Zeichne den Zeiger als Strecke vom Ursprung aus.',
    scene: sceneOf([-6, 6], [-6, 6], [{ id: 'sol-1', kind: 'segment', x1: 0, y1: 0, x2: 4, y2: 3 }]),
    tools: ['select', 'segment', 'delete'],
    solution: 'Strecke von (0 | 0) nach (4 | 3)',
    why: 'Der Zeiger hat die Länge 5 cm und die senkrechte Komponente 3 cm. Nach Pythagoras ist die waagerechte Komponente √(5² − 3²) = 4 cm. Rechts von der senkrechten Achse (x > 0) ergibt das den Endpunkt (4 | 3); die Anfangsphase ist φ₀ = arcsin(3/5) ≈ 37°.',
    fw: 'Im Zeigerdiagramm rotiert ein Zeiger mit der Länge ŷ und der Winkelgeschwindigkeit ω. Seine Projektion auf die senkrechte Achse ist die Elongation, der Winkel zur waagerechten Achse die Phase.',
    instruction: 'Wähle das Werkzeug „Strecke“ und zeichne den Zeiger vom Ursprung aus:',
  }),
  draw({
    key: 'harm-draw-viertel',
    q: 'Der Zeiger einer harmonischen Schwingung (Länge 5 cm, 1 Kästchen = 1 cm) dreht sich gegen den Uhrzeigersinn mit der Umlaufdauer T. Zur Zeit t = 0 endet er im Punkt (4 | 3). Zeichne den Zeiger, wie er zur Zeit t = T/4 steht, als Strecke vom Ursprung aus.',
    scene: sceneOf([-6, 6], [-6, 6], [{ id: 'sol-1', kind: 'segment', x1: 0, y1: 0, x2: -3, y2: 4 }]),
    tools: ['select', 'segment', 'delete'],
    solution: 'Strecke von (0 | 0) nach (−3 | 4)',
    why: 'In der Zeit T/4 dreht sich der Zeiger um 90° gegen den Uhrzeigersinn. Eine Drehung um 90° bildet den Punkt (x | y) auf (−y | x) ab: (4 | 3) wird zu (−3 | 4). Die senkrechte Komponente, also die Elongation, ist dann 4 cm statt 3 cm.',
    fw: 'Bei gleichförmiger Drehung überstreicht der Zeiger in der Zeit Δt den Winkel φ = 360°·Δt/T. Die Elongation ist die senkrechte Komponente des Zeigers.',
    instruction: 'Wähle das Werkzeug „Strecke“ und zeichne den Zeiger vom Ursprung aus:',
  }),
  ms({
    key: 'harm-ms-phasen',
    q: 'Für y(t) = ŷ·sin(ω·t) gilt v(t) = ŷ·ω·cos(ω·t) und a(t) = −ŷ·ω²·sin(ω·t). Welche Aussagen über die Phasenbeziehungen sind richtig?',
    right: [
      'Die Geschwindigkeit eilt der Elongation um eine Viertelperiode (π/2) voraus.',
      'Die Beschleunigung ist gegenüber der Elongation um eine halbe Periode (π) verschoben.',
      'Wenn der Betrag der Elongation maximal ist, ist die Geschwindigkeit null.',
    ],
    wrong: [
      'Die Beschleunigung ist gegenüber der Geschwindigkeit in Phase.',
      'Die Geschwindigkeit hat ihren Höchstwert in den Umkehrpunkten.',
      'Die Beschleunigung schwingt mit der doppelten Frequenz der Elongation.',
    ],
    why: 'Wegen cos(ω·t) = sin(ω·t + π/2) eilt v der Elongation um π/2 voraus, und wegen −sin(ω·t) = sin(ω·t + π) ist a gegenüber y um π verschoben. In den Umkehrpunkten ist v = 0, a hat dort den Höchstbetrag. Alle drei Größen schwingen mit derselben Frequenz.',
    fw: 'Phasenbeziehungen lassen sich an den Funktionen sin(ω·t), cos(ω·t) und −sin(ω·t) vergleichen. Dabei hilft der Zusammenhang sin(x + π/2) = cos(x).',
  }),
  srt({
    key: 'harm-sort-phase',
    q: 'Die Elongation einer Schwingung ist y(t) = ŷ·sin(ω·t + φ₀). Ordne die fünf Anfangsphasen φ₀ nach der Elongation zur Zeit t = 0, beginnend mit dem kleinsten Wert.',
    inOrder: ['φ₀ = 270°', 'φ₀ = 210°', 'φ₀ = 0°', 'φ₀ = 30°', 'φ₀ = 90°'],
    why: 'Zur Zeit t = 0 ist y = ŷ·sin φ₀. Die Sinuswerte sind −1 (270°), −0,5 (210°), 0 (0°), +0,5 (30°) und +1 (90°). Die Anfangsphase bestimmt also, an welcher Stelle der Sinuskurve die Schwingung beginnt.',
    fw: 'Die Anfangsphase φ₀ legt den Startpunkt auf der Sinuskurve fest. Für die Elongation bei t = 0 zählt allein der Wert sin φ₀.',
  }),
  ce({
    key: 'harm-ce-aenderung',
    q: 'Ein harmonischer Schwinger hat die Amplitude ŷ und die Kreisfrequenz ω. Ordne jeder Änderung die Folge für Periodendauer T, Höchstgeschwindigkeit v_max und Höchstbeschleunigung a_max zu.',
    pairs: [
      ['Die Amplitude wird verdoppelt, ω bleibt gleich.', 'T bleibt gleich; v_max und a_max werden doppelt so groß.'],
      ['Die Kreisfrequenz wird verdreifacht, ŷ bleibt gleich.', 'T sinkt auf ein Drittel; v_max wird dreimal, a_max neunmal so groß.'],
      ['Die Amplitude wird halbiert, die Kreisfrequenz verdoppelt.', 'v_max bleibt gleich, a_max wird doppelt so groß.'],
      ['Die Anfangsphase wird um π/2 vergrößert.', 'T, v_max und a_max bleiben gleich; die Kurve verschiebt sich auf der Zeitachse.'],
    ],
    why: 'Es gilt v_max = ŷ·ω und a_max = ŷ·ω², T = 2π/ω. Halbe Amplitude bei doppeltem ω: v_max = (ŷ/2)·2ω = ŷ·ω bleibt gleich, a_max = (ŷ/2)·4ω² = 2·ŷ·ω². Die Anfangsphase verschiebt nur die Lage der Kurve.',
    fw: 'Periodendauer, Höchstgeschwindigkeit und Höchstbeschleunigung folgen aus Amplitude und Kreisfrequenz durch T = 2π/ω, v_max = ŷ·ω und a_max = ŷ·ω². Die Anfangsphase wirkt sich auf keinen dieser Werte aus.',
    leftTitle: 'Änderung',
    rightTitle: 'Folge',
  }),
)

// ─── ph-j12lk-lb1-pendel: Dynamik konkreter Schwinger ─────────────────────────

const pendel: Topic['generate'] = mixedVariants(
  val({
    key: 'pendel-val-omega',
    q: 'Ein Körper der Masse 0,350 kg hängt an einer Schraubenfeder mit der Federkonstanten 14,0 N/m und schwingt reibungsfrei in senkrechter Richtung um seine Gleichgewichtslage. Man setzt in die Bewegungsgleichung m·ÿ = −D·y den Ansatz y(t) = ŷ·sin(ω·t) ein. Welche Kreisfrequenz ω muss der Ansatz haben, damit er die Gleichung erfüllt? Gib ω in s⁻¹ an.',
    value: 6.325,
    unit: 's⁻¹',
    why: 'Aus dem Ansatz folgt ÿ = −ω²·ŷ·sin(ω·t) = −ω²·y. Eingesetzt: −m·ω²·y = −D·y, also ω² = D/m = 14,0 N/m / 0,350 kg = 40 s⁻². Damit ist ω = √40 s⁻¹ ≈ 6,32 s⁻¹ (die Periodendauer beträgt dann etwa 0,99 s).',
    fw: 'Setzt man einen Lösungsansatz in die Bewegungsgleichung ein, erhält man eine Bedingung für die unbekannten Größen im Ansatz. Zweimaliges Ableiten von sin(ω·t) liefert den Faktor −ω².',
  }),
  val({
    key: 'pendel-val-aufzug',
    q: 'Ein Fadenpendel der Länge 0,80 m hängt in einer Aufzugskabine, die mit 2,0 m/s² nach oben beschleunigt wird. Im Bezugssystem der Kabine wirkt auf den Pendelkörper zusätzlich zur Gewichtskraft eine Trägheitskraft nach unten. Berechne die Periodendauer kleiner Schwingungen (g = 9,81 m/s²). Gib sie in s an.',
    value: 1.635,
    unit: 's',
    why: 'In der beschleunigten Kabine wirkt die Gesamtbeschleunigung g_eff = g + a = 9,81 m/s² + 2,0 m/s² = 11,81 m/s² nach unten. Damit gilt T = 2π·√(l/g_eff) = 2π·√(0,80 m / 11,81 m/s²) ≈ 2π · 0,2603 s ≈ 1,635 s. Ohne Beschleunigung wäre T = 1,79 s.',
    fw: 'In der Rückstellkraft des Fadenpendels geht der Ortsfaktor g ein. Wirkt zusätzlich eine konstante Trägheitskraft in oder gegen die Richtung der Gewichtskraft, ersetzt man g durch einen entsprechend veränderten Wert.',
  }),
  val({
    key: 'pendel-val-rueckstellkraft',
    q: 'Ein Fadenpendel (Masse 0,25 kg, Länge 1,6 m) wird so weit ausgelenkt, dass der Körper 4,0 cm seitlich von der Ruhelage entfernt ist. Berechne die in Schwingungsrichtung wirkende rücktreibende Kraft in der Kleinwinkelnäherung (g = 9,81 m/s²). Gib sie in mN an.',
    value: 61.31,
    unit: 'mN',
    why: 'Die rücktreibende Kraft ist die Bahn-Komponente der Gewichtskraft: F = m·g·sin φ ≈ m·g·φ mit φ ≈ y/l. Also F = m·g·y/l = 0,25 kg · 9,81 m/s² · 0,040 m / 1,6 m ≈ 0,0613 N = 61,3 mN. Die Kraft entspricht einer wirksamen Federkonstanten D = m·g/l ≈ 1,53 N/m.',
    fw: 'Beim Fadenpendel wirkt die Komponente der Gewichtskraft entlang der Kreisbahn als Rückstellkraft, F = m·g·sin φ. Für kleine Winkel ist sin φ ≈ φ, und der Winkel folgt aus Auslenkung y und Fadenlänge l.',
  }),
  val({
    key: 'pendel-val-masse',
    q: 'Ein Körper unbekannter Masse hängt an einer Schraubenfeder und schwingt senkrecht mit der Periodendauer 0,80 s. Hängt man zusätzlich einen Körper von 0,30 kg an, dehnt sich die Feder im Gleichgewicht um weitere 4,0 cm. Welche Masse hat der erste Körper (g = 9,81 m/s²)? Gib sie in kg an.',
    value: 1.193,
    unit: 'kg',
    why: 'Aus dem Zusatzkörper folgt die Federkonstante: D = Δm·g/Δl = 0,30 kg · 9,81 m/s² / 0,040 m ≈ 73,6 N/m. Aus T = 2π·√(m/D) folgt m = D·T²/(4π²) = 73,58 N/m · 0,64 s² / 39,48 ≈ 1,19 kg.',
    fw: 'Im Gleichgewicht stehen Gewichtskraft und Federkraft im Verhältnis Δm·g = D·Δl. Die Periodendauer des Federpendels ist T = 2π·√(m/D).',
  }),
  mc({
    key: 'pendel-mc-rueckstellkraft',
    q: 'Welche Kraft wirkt beim Fadenpendel als rücktreibende Kraft in Schwingungsrichtung?',
    right: 'Die Komponente der Gewichtskraft tangential zur Bahn, F = m·g·sin φ.',
    wrong: [
      'Die Fadenkraft, die den Körper zur Aufhängung hin zieht.',
      'Die gesamte Gewichtskraft m·g, die ständig nach unten zeigt.',
      'Die Zentripetalkraft, die den Körper auf der Kreisbahn hält.',
    ],
    why: 'Die Gewichtskraft zerlegt man in eine Komponente längs des Fadens und eine tangential zur Bahn. Längs des Fadens wird sie von der Fadenkraft ausgeglichen (bzw. liefert mit ihr die Zentripetalkraft). Die tangentiale Komponente m·g·sin φ treibt den Körper zur Ruhelage zurück.',
    fw: 'Für Bewegungen auf einer Kreisbahn zerlegt man Kräfte in Komponenten längs des Fadens und tangential zur Bahn. Die Bewegungsgleichung gilt für die Richtung der Bewegung.',
  }),
  mc({
    key: 'pendel-mc-feder-halbiert',
    q: 'Eine Schraubenfeder trägt einen Körper und schwingt mit der Periodendauer T₁. Man schneidet die Feder in der Mitte durch und hängt denselben Körper an eine Hälfte. Wie ändert sich die Periodendauer?',
    right: 'Sie sinkt auf das 1/√2-Fache, weil die halbe Feder doppelt so steif ist.',
    wrong: [
      'Sie halbiert sich, weil nur noch die halbe Federlänge schwingt.',
      'Sie wird √2-mal so groß, weil die halbe Feder nur noch halb so viel Kraft aufbringt.',
      'Sie bleibt gleich, weil Masse und Material der Feder unverändert sind.',
    ],
    why: 'Bei gleicher Kraft dehnt sich die halbe Feder nur halb so weit, ihre Federkonstante ist also doppelt so groß: D′ = 2·D. Wegen T = 2π·√(m/D) wird T auf 1/√2 ≈ 0,71 des alten Werts verkleinert.',
    fw: 'Für eine Schraubenfeder gilt F = D·Δl mit der Dehnung Δl. Für den schwingenden Körper gilt T = 2π·√(m/D).',
  }),
  mc({
    key: 'pendel-mc-urohr',
    q: 'Eine Flüssigkeitssäule der Gesamtlänge L in einem U-Rohr wird aus dem Gleichgewicht gebracht und schwingt reibungsfrei hin und her. Wovon hängt die Periodendauer ab?',
    right: 'Von L und g; Dichte und Querschnitt kürzen sich heraus.',
    wrong: [
      'Von der Dichte, denn dichtere Flüssigkeit wird stärker zurückgetrieben.',
      'Vom Rohrquerschnitt, denn ein dickeres Rohr enthält mehr Flüssigkeit.',
      'Nur von der anfänglichen Auslenkung, nicht von der Länge der Säule.',
    ],
    why: 'Ist eine Säule um y verschoben, entsteht ein Höhenunterschied 2y, und die Rückstellkraft ist F = −2·ρ·A·g·y. Die bewegte Masse ist m = ρ·A·L. Daraus folgt ω² = 2g/L, die Dichte ρ und der Querschnitt A kürzen sich heraus.',
    fw: 'Für kleine Schwingungen gilt T = 2π·√(m/D_eff) mit der trägen Masse m und der Rückstellkonstanten D_eff, definiert durch F = −D_eff·y. Dabei ist y die Auslenkung aus der Gleichgewichtslage.',
  }),
  ms({
    key: 'pendel-ms-dgl',
    q: 'Für das Federpendel gilt die Bewegungsgleichung m·ÿ = −D·y. Welche Aussagen sind richtig?',
    right: [
      'Der Ansatz y = ŷ·sin(ω·t) erfüllt die Gleichung genau dann, wenn ω² = D/m ist.',
      'Die Amplitude ŷ kommt in der Bedingung für ω nicht vor.',
      'Auch y = ŷ·cos(ω·t) mit demselben ω ist eine Lösung.',
    ],
    wrong: [
      'Der Ansatz y = ŷ·sin(ω·t) erfüllt die Gleichung für jedes beliebige ω.',
      'Die Kreisfrequenz ω wächst mit der Amplitude ŷ.',
      'Eine Lösung der Gleichung ist y = ŷ·e^(ω·t).',
    ],
    why: 'Beim Einsetzen kürzt sich ŷ heraus, es bleibt die Bedingung ω² = D/m. Sinus und Kosinus erfüllen sie gleichermaßen, weil beide beim zweimaligen Ableiten −ω² mal sich selbst ergeben. Die Exponentialfunktion e^(ω·t) würde ω² = −D/m verlangen, das ist für reelles ω unmöglich.',
    fw: 'Setzt man einen Ansatz in eine Differentialgleichung ein, muss die Gleichung für alle Zeiten t erfüllt sein. Daraus ergeben sich Bedingungen an die Parameter des Ansatzes.',
  }),
  pm({
    key: 'pendel-pm-formeln',
    q: 'Ordne jedem Schwinger die Formel für die Periodendauer kleiner Schwingungen zu.',
    pairs: [
      ['Federpendel (Masse m, Federkonstante D)', 'T = 2π·√(m/D)'],
      ['Fadenpendel (Länge l, Ortsfaktor g)', 'T = 2π·√(l/g)'],
      ['Flüssigkeitssäule der Länge L im U-Rohr', 'T = 2π·√(L/(2g))'],
      ['Senkrecht schwimmender Zylinder (Masse m, Querschnitt A, Flüssigkeitsdichte ρ)', 'T = 2π·√(m/(ρ·g·A))'],
    ],
    why: 'In jedem Fall bestimmt T = 2π·√(träge Masse/Rückstellkonstante) die Periodendauer. Beim Schwimmer wirkt als Rückstellkraft die Änderung der Auftriebskraft ρ·g·A·y, beim U-Rohr der Druckunterschied 2·ρ·g·A·y bei der Masse ρ·A·L.',
    fw: 'Die Periodendauer kleiner Schwingungen lässt sich aus der Rückstellkraft F = −D_eff·y bestimmen. Aus D_eff und der trägen Masse folgt T = 2π·√(m/D_eff).',
  }),
  ce({
    key: 'pendel-ce-aufzug',
    q: 'Ein Fadenpendel schwingt in einer Aufzugskabine mit kleiner Amplitude. Ordne jedem Bewegungszustand der Kabine die Folge für die Periodendauer des Pendels zu.',
    pairs: [
      ['Die Kabine fährt mit konstanter Geschwindigkeit nach oben.', 'Die Periodendauer ist so groß wie bei ruhender Kabine.'],
      ['Die Kabine beschleunigt nach oben.', 'Die Periodendauer ist kleiner als bei ruhender Kabine.'],
      ['Die Kabine beschleunigt nach unten, aber mit einer Beschleunigung kleiner als g.', 'Die Periodendauer ist größer als bei ruhender Kabine.'],
      ['Die Kabine fällt frei.', 'Es gibt keine Rückstellkraft, das Pendel schwingt nicht.'],
    ],
    why: 'Im Bezugssystem der Kabine wirkt die Gewichtskraft m·g plus die Trägheitskraft −m·a. Der wirksame Ortsfaktor ist g_eff = g + a (a nach oben positiv). Bei konstanter Geschwindigkeit ist a = 0. Nach oben beschleunigt ist g_eff größer, T = 2π·√(l/g_eff) also kleiner; nach unten mit a < g ist g_eff kleiner und T größer. Im freien Fall ist g_eff = 0.',
    fw: 'Im beschleunigten Bezugssystem wirkt zusätzlich zur Gewichtskraft die Trägheitskraft F = −m·a. Die Periodendauer des Fadenpendels hängt vom wirksamen Ortsfaktor ab: T = 2π·√(l/g_eff).',
    leftTitle: 'Zustand der Kabine',
    rightTitle: 'Folge',
  }),
  srt({
    key: 'pendel-sort-federn',
    q: 'Derselbe Körper wird nacheinander an vier verschiedene Anordnungen aus gleichen Schraubenfedern gehängt und schwingt senkrecht. Ordne die Anordnungen nach der Periodendauer, beginnend mit der kürzesten.',
    inOrder: [
      'Zwei gleiche Federn nebeneinander (parallel)',
      'Eine einzelne Feder',
      'Zwei gleiche Federn hintereinander (in Reihe)',
      'Vier gleiche Federn hintereinander (in Reihe)',
    ],
    why: 'Parallelschaltung verdoppelt die Federkonstante (2·D), Reihenschaltung zweier Federn halbiert sie (D/2), vier Federn in Reihe ergeben D/4. Mit T = 2π·√(m/D_ges) verhalten sich die Periodendauern wie 1/√2 : 1 : √2 : 2.',
    fw: 'Bei Parallelschaltung addieren sich die Kräfte bei gleicher Dehnung, bei Reihenschaltung addieren sich die Dehnungen bei gleicher Kraft. Es gilt T = 2π·√(m/D_ges) mit F = D_ges·Δl.',
  }),
  click({
    key: 'pendel-click-kraft',
    q: 'Eine Schraubenfeder mit der Federkonstanten 20 N/m trägt einen Körper, der senkrecht um die Gleichgewichtslage schwingt. Trage die Punkte des Kraft-Auslenkungs-Diagramms der rücktreibenden Kraft F(y) für y = −4 cm, −2 cm, 0, +2 cm und +4 cm ein. Waagerechte Achse x: Auslenkung y in cm, senkrechte Achse y: Kraft F in 0,1 N. Nach oben ist positiv (Auslenkung und Kraft).',
    points: [
      { x: -4, y: 8 },
      { x: -2, y: 4 },
      { x: 0, y: 0 },
      { x: 2, y: -4 },
      { x: 4, y: -8 },
    ],
    xRange: [-5, 5],
    yRange: [-10, 10],
    solution: 'Punkte (−4 | 8), (−2 | 4), (0 | 0), (2 | −4) und (4 | −8)',
    why: 'Die rücktreibende Kraft ist F = −D·y mit D = 20 N/m = 0,20 N/cm. Bei y = +2 cm ist F = −0,40 N (y-Wert −4), bei y = +4 cm F = −0,80 N (−8). Bei negativer Auslenkung zeigt die Kraft nach oben: y = −2 cm liefert +0,40 N (4), y = −4 cm +0,80 N (8). Die Punkte liegen auf einer fallenden Geraden durch den Ursprung.',
    fw: 'Für die rücktreibende Kraft einer Schraubenfeder gilt F = −D·y. Dabei sind D die Federkonstante und y die Auslenkung aus der Gleichgewichtslage.',
    instruction: 'Tippe nacheinander die fünf gesuchten Punkte im Koordinatensystem an:',
  }),
  ms({
    key: 'pendel-ms-fadenkraft',
    q: 'Ein Fadenpendel (Masse m, Fadenlänge l) schwingt mit dem größten Auslenkwinkel φ₀ < 90°. Welche Aussagen über die Kraft des Fadens auf den Körper sind richtig?',
    right: [
      'Im tiefsten Punkt ist die Fadenkraft größer als die Gewichtskraft m·g.',
      'In den Umkehrpunkten beträgt die Fadenkraft m·g·cos φ₀.',
      'Die Fadenkraft ist im tiefsten Punkt am größten.',
    ],
    wrong: [
      'Die Fadenkraft ist an jeder Stelle der Bahn gleich m·g.',
      'In den Umkehrpunkten ist die Fadenkraft am größten.',
      'Im tiefsten Punkt ist die Fadenkraft null, weil dort die Geschwindigkeit am größten ist.',
    ],
    why: 'Längs des Fadens gilt F − m·g·cos φ = m·v²/l. In den Umkehrpunkten ist v = 0, also F = m·g·cos φ₀ < m·g. Im tiefsten Punkt ist φ = 0 und v am größten: F = m·g + m·v²/l > m·g. Die Fadenkraft ist dort am größten.',
    fw: 'Auf einer Kreisbahn mit dem Radius l ist zur Bahnmitte hin die Zentripetalkraft m·v²/l nötig. Man bilanziert die Kräfte längs des Fadens.',
  }),
  ms({
    key: 'pendel-ms-schwimmer',
    q: 'Ein senkrecht schwimmender Zylinder (Masse m, Querschnittsfläche A) wird in einer Flüssigkeit der Dichte ρ ein Stück hinabgedrückt und losgelassen (ohne Reibung). Welche Aussagen sind richtig?',
    right: [
      'Im Gleichgewicht ist die Auftriebskraft so groß wie die Gewichtskraft.',
      'Taucht der Zylinder um y tiefer ein, wächst die Auftriebskraft um ρ·g·A·y.',
      'Bei größerer Dichte der Flüssigkeit schwingt der Zylinder schneller.',
    ],
    wrong: [
      'Die rücktreibende Kraft ist die Gewichtskraft des Zylinders.',
      'Die rücktreibende Kraft wächst mit dem Quadrat der Eintauchtiefe.',
      'Die Periodendauer hängt nicht von der Masse des Zylinders ab.',
    ],
    why: 'Die Gewichtskraft ist konstant und wird im Gleichgewicht vom Auftrieb aufgehoben. Die Zusatzkraft ΔF = −ρ·g·A·y ist die Rückstellkraft, linear in y. Mit D_eff = ρ·g·A folgt T = 2π·√(m/(ρ·g·A)): größere Dichte, kleineres T; größere Masse, größeres T.',
    fw: 'Die Auftriebskraft ist so groß wie die Gewichtskraft der verdrängten Flüssigkeit, F_A = ρ·g·V. Als Rückstellkonstante gilt F = −D_eff·y, die Periodendauer ist T = 2π·√(m/D_eff).',
  }),
  ms({
    key: 'pendel-ms-systeme',
    q: 'Welche der folgenden Systeme führen (bei ungedämpfter Bewegung) näherungsweise harmonische Schwingungen aus?',
    right: [
      'Ein Körper an einer Schraubenfeder, deren Dehnung im elastischen Bereich bleibt.',
      'Ein Fadenpendel mit einem größten Auslenkwinkel von 5°.',
      'Eine reibungsfreie Flüssigkeitssäule im U-Rohr mit kleiner Auslenkung.',
    ],
    wrong: [
      'Ein Ball, der ohne Energieverlust auf dem Boden auf und ab springt.',
      'Ein Fadenpendel, das bis 90° ausgelenkt wird.',
      'Ein Körper an einem Gummiband, das beim Entspannen schlaff wird.',
    ],
    why: 'Harmonisch ist eine Schwingung, wenn die Rückstellkraft der Auslenkung proportional ist. Das gilt für die Feder im elastischen Bereich, für kleine Pendelwinkel (sin φ ≈ φ) und für das U-Rohr. Beim Ball wirkt in der Luft die konstante Gewichtskraft, beim Aufprall ändert sich die Kraft schlagartig. Beim 90°-Pendel ist sin φ ≠ φ, und das schlaffe Gummiband übt keine Druckkraft aus.',
    fw: 'Eine harmonische Schwingung verlangt eine Rückstellkraft F = −D_eff·y. Dabei ist y die Auslenkung aus der Gleichgewichtslage.',
  }),
)

// ─── ph-j12lk-lb1-lc: Thomson-Gleichung, Analogie, Phasenlage ──────────────────

const lc: Topic['generate'] = mixedVariants(
  val({
    key: 'lc-val-f',
    q: 'Ein Schwingkreis besteht aus einer Spule mit der Induktivität 5,0 mH und einem Kondensator mit der Kapazität 20 nF. Berechne die Eigenfrequenz des ungedämpften Kreises. Gib sie in kHz an.',
    value: 15.92,
    unit: 'kHz',
    why: 'Nach der Thomsonschen Gleichung ist f = 1/(2π·√(L·C)). Mit L·C = 5,0·10⁻³ H · 2,0·10⁻⁸ F = 1,0·10⁻¹⁰ s² folgt √(L·C) = 1,0·10⁻⁵ s und f = 1/(2π · 1,0·10⁻⁵ s) ≈ 15 920 Hz ≈ 15,92 kHz.',
    fw: 'Die Eigenfrequenz eines ungedämpften Schwingkreises folgt aus der Thomsonschen Gleichung T = 2π·√(L·C). Die Frequenz ist der Kehrwert der Periodendauer.',
  }),
  val({
    key: 'lc-val-kapazitaet',
    q: 'In einem Radioempfänger soll ein Schwingkreis mit einer Spule der Induktivität 180 µH auf die Senderfrequenz 1,00 MHz abgestimmt werden. Welche Kapazität braucht der Kondensator? Gib sie in pF an.',
    value: 140.7,
    unit: 'pF',
    why: 'Aus f = 1/(2π·√(L·C)) folgt C = 1/((2π·f)²·L). Mit (2π · 1,00·10⁶ s⁻¹)² ≈ 3,948·10¹³ s⁻² ergibt sich C = 1/(3,948·10¹³ s⁻² · 1,80·10⁻⁴ H) ≈ 1,407·10⁻¹⁰ F = 140,7 pF.',
    fw: 'Die Thomsonsche Gleichung lässt sich nach der Kapazität auflösen: C = 1/(ω²·L) mit ω = 2π·f. Ein Drehkondensator verändert C und stimmt so die Eigenfrequenz ab.',
  }),
  val({
    key: 'lc-val-halbe-spannung',
    q: 'Ein Kondensator wird auf die Spannung U₀ aufgeladen und zur Zeit t = 0 über eine Spule entladen (L = 40 mH, C = 10 µF). Die Kondensatorspannung folgt U_C(t) = U₀·cos(ω·t). Nach welcher Zeit ist sie zum ersten Mal auf die Hälfte von U₀ gesunken? Gib die Zeit in ms an.',
    value: 0.6623,
    unit: 'ms',
    why: 'Aus cos(ω·t) = 0,5 folgt ω·t = 60° = π/3. Die Periodendauer ist T = 2π·√(L·C) = 2π·√(4,0·10⁻⁷ s²) ≈ 3,974 ms. Wegen ω·t = 2π·t/T = π/3 ist t = T/6 ≈ 0,662 ms.',
    fw: 'Der Zusammenhang zwischen Winkel und Zeit lautet ω·t = 2π·t/T. Damit lässt sich jeder Phasenwinkel in einen Bruchteil der Periodendauer umrechnen.',
  }),
  val({
    key: 'lc-val-analogie',
    q: 'Ein Federpendel (m = 0,50 kg, D = 18 N/m) soll elektrisch nachgebildet werden: Ein Schwingkreis mit einer Spule von L = 2,0 H soll dieselbe Eigenfrequenz haben. Welche Kapazität muss der Kondensator besitzen? Gib sie in mF an.',
    value: 13.89,
    unit: 'mF',
    why: 'Das Federpendel hat ω² = D/m = 18 N/m / 0,50 kg = 36 s⁻². Für den Schwingkreis gilt ω² = 1/(L·C), also C = 1/(ω²·L) = 1/(36 s⁻² · 2,0 H) ≈ 0,01389 F = 13,89 mF. Der Kehrwert 1/C entspricht der Federkonstanten, L der Masse.',
    fw: 'Mechanische und elektromagnetische Schwingung folgen formal derselben Gleichung. Gleiche Eigenfrequenz heißt gleiches ω² = (Rückstellkonstante)/(Trägheitsgröße).',
  }),
  mc({
    key: 'lc-mc-phasenlage',
    q: 'Wie hängen Kondensatorspannung U_C(t) und Stromstärke I(t) im ungedämpften Schwingkreis zeitlich zusammen?',
    right: 'Die Extremwerte der Spannung fallen auf die Nulldurchgänge der Stromstärke und umgekehrt (Verschiebung π/2).',
    wrong: [
      'Spannung und Stromstärke erreichen ihre Extremwerte gleichzeitig und schwingen in Phase.',
      'Die Stromstärke ist null, wenn die Spannung null ist; beide sind um π gegeneinander verschoben.',
      'Die Spannung ist am größten, wenn die Stromstärke am größten ist; nur das Vorzeichen unterscheidet sich.',
    ],
    why: 'Die Stromstärke ist die zeitliche Änderung der Ladung, I = dQ/dt. Bei Q(t) = Q₀·cos(ω·t) ist I = −ω·Q₀·sin(ω·t): Wo die Spannung ihr Maximum hat, hat die Kurve eine waagerechte Tangente und I ist null; im Nulldurchgang von U_C ist I am größten.',
    fw: 'Die Stromstärke ist die Ableitung der Ladung nach der Zeit, I = dQ/dt. Die Spannung am Kondensator ist U_C = Q/C.',
  }),
  mc({
    key: 'lc-mc-spule-max',
    q: 'Im ungedämpften Schwingkreis hat die Stromstärke gerade ihren Höchstwert. Wie groß ist in diesem Augenblick die Spannung an der Spule?',
    right: 'Null, denn U_L = L·dI/dt und die Stromstärke ändert sich am Maximum nicht.',
    wrong: [
      'Maximal, denn die Spule speichert in diesem Augenblick die größte Energie.',
      'Sie ist so groß wie die Anfangsspannung U₀, denn der Kondensator ist leer.',
      'Sie beträgt die Hälfte von U₀, weil sich Spule und Kondensator die Spannung teilen.',
    ],
    why: 'Die Selbstinduktionsspannung der Spule ist proportional zur Änderungsrate des Stroms, U_L = L·dI/dt. Am Maximum von I ist die Tangente waagerecht, also U_L = 0. Das passt zur Maschenregel: Auch am Kondensator liegt dann keine Spannung, U_C + U_L = 0.',
    fw: 'Für die Selbstinduktionsspannung einer Spule gilt U_L = L·dI/dt. Für einen Kreis ohne äußere Quelle gilt die Maschenregel U_C + U_L = 0.',
  }),
  mc({
    key: 'lc-mc-anfangsspannung',
    q: 'Ein Schwingkreis wird einmal auf 5 V und ein zweites Mal auf 10 V aufgeladen und dann über dieselbe Spule entladen. Wie ändert sich die Eigenfrequenz?',
    right: 'Sie bleibt gleich, denn sie hängt nur von L und C ab.',
    wrong: [
      'Sie verdoppelt sich, weil die Spannung doppelt so groß ist.',
      'Sie halbiert sich, weil der Kondensator länger zum Entladen braucht.',
      'Sie vervierfacht sich, weil die gespeicherte Energie vierfach ist.',
    ],
    why: 'Die Eigenkreisfrequenz ω = 1/√(L·C) ist eine Eigenschaft des Kreises. Eine größere Anfangsspannung vergrößert die Amplituden von Spannung und Strom (und die Energie), nicht aber die Frequenz.',
    fw: 'Für die Eigenfrequenz des ungedämpften Schwingkreises gilt die Thomsonsche Gleichung f = 1/(2π·√(L·C)). Die Spannung am Kondensator ist U = Q/C.',
  }),
  mc({
    key: 'lc-mc-dgl',
    q: 'Welche Gleichung beschreibt die Ladung Q(t) auf dem Kondensator des ungedämpften Schwingkreises (Maschenregel U_L + U_C = 0)?',
    right: 'L·Q̈ + Q/C = 0',
    wrong: ['L·Q̈ − Q/C = 0', 'L·Q̇ + Q/C = 0', 'Q̈ + L·C·Q = 0'],
    why: 'Mit I = Q̇ ist die Spulenspannung U_L = L·İ = L·Q̈, die Kondensatorspannung U_C = Q/C. Aus U_L + U_C = 0 folgt L·Q̈ + Q/C = 0, also Q̈ = −Q/(L·C): die Gleichung einer harmonischen Schwingung mit ω² = 1/(L·C).',
    fw: 'Die Maschenregel verbindet die Spannungen im geschlossenen Kreis. Mit I = dQ/dt und U_L = L·dI/dt entsteht eine Differentialgleichung zweiter Ordnung für Q(t).',
  }),
  ms({
    key: 'lc-ms-thomson',
    q: 'Welche Aussagen zum ungedämpften Schwingkreis sind richtig?',
    right: [
      'Die Periodendauer folgt aus der Thomsonschen Gleichung T = 2π·√(L·C).',
      'Q(t) = Q₀·cos(ω·t) mit ω = 1/√(L·C) erfüllt die Schwingungsgleichung.',
      'Werden L und C beide vervierfacht, wird die Periodendauer viermal so groß.',
    ],
    wrong: [
      'Die Eigenfrequenz wächst mit der Kapazität des Kondensators.',
      'Die Eigenfrequenz wächst mit der Anfangsladung Q₀.',
      'Durch Vergrößern der Induktivität sinkt die Periodendauer.',
    ],
    why: 'T ∝ √(L·C): Werden beide Größen vervierfacht, wächst das Produkt um 16 und T um √16 = 4. Mit größerer Kapazität oder Induktivität wird T länger, die Eigenfrequenz also kleiner. Die Anfangsladung beeinflusst nur die Amplitude.',
    fw: 'Die Eigenschwingung eines Kreises aus Spule und Kondensator folgt aus der Maschenregel U_L + U_C = 0 mit U_L = L·dI/dt und U_C = Q/C. Der Faktor 2π verbindet Periodendauer und Kreisfrequenz.',
  }),
  pm({
    key: 'lc-pm-analogie',
    q: 'Das Federpendel und der Schwingkreis werden von formal gleichen Gleichungen beschrieben. Ordne jeder Gleichung des Federpendels die entsprechende Gleichung des Schwingkreises zu.',
    pairs: [
      ['m·ÿ + D·y = 0', 'L·Q̈ + Q/C = 0'],
      ['ω = √(D/m)', 'ω = 1/√(L·C)'],
      ['E_kin = ½·m·v²', 'E_L = ½·L·I²'],
      ['E_pot = ½·D·y²', 'E_C = Q²/(2·C)'],
    ],
    why: 'Die Auslenkung y entspricht der Ladung Q, die Geschwindigkeit v der Stromstärke I, die Masse m der Induktivität L und die Federkonstante D dem Kehrwert 1/C der Kapazität. Setzt man diese Größen ein, gehen die Gleichungen des Federpendels in die des Schwingkreises über.',
    fw: 'Die formale Analogie ordnet Größen nach ihrer Rolle zu: Ladung und Auslenkung, Stromstärke und Geschwindigkeit, Induktivität und Masse, reziproke Kapazität und Federkonstante. Gleiche Gleichungen bedeuten gleiche Lösungen.',
  }),
  ce({
    key: 'lc-ce-aufbau',
    q: 'Ordne jeder Änderung am Schwingkreis die Folge für die Eigenfrequenz zu (jeweils nur diese Änderung).',
    pairs: [
      ['Die Platten des Kondensators werden auseinandergezogen (C sinkt).', 'Die Eigenfrequenz steigt.'],
      ['Zwischen die Platten wird ein Dielektrikum mit ε_r = 4 geschoben (C wird vierfach).', 'Die Eigenfrequenz halbiert sich.'],
      ['Ein zweiter gleicher Kondensator wird parallel geschaltet (C wird doppelt).', 'Die Eigenfrequenz sinkt auf etwa 71 % des alten Werts.'],
      ['Die Spule wird durch eine mit einem Neuntel der Induktivität ersetzt.', 'Die Eigenfrequenz verdreifacht sich.'],
    ],
    why: 'Es gilt f ∝ 1/√(L·C). Vierfaches C halbiert f, doppeltes C senkt f auf 1/√2 ≈ 0,71 des Werts, ein Neuntel von L verdreifacht f. Kleineres C erhöht die Frequenz.',
    fw: 'Für die Eigenfrequenz gilt f = 1/(2π·√(L·C)). Bei Parallelschaltung von Kondensatoren addieren sich die Kapazitäten.',
    leftTitle: 'Änderung',
    rightTitle: 'Folge',
  }),
  srt({
    key: 'lc-sort-f',
    q: 'Vier ungedämpfte Schwingkreise haben die angegebenen Bauteilwerte. Ordne sie nach der Eigenfrequenz, beginnend mit der niedrigsten.',
    inOrder: [
      'L = 1,0 mH, C = 16 µF',
      'L = 9,0 mH, C = 1,0 µF',
      'L = 1,0 mH, C = 1,0 µF',
      'L = 0,25 mH, C = 1,0 µF',
    ],
    why: 'Maßgebend ist das Produkt L·C: 1,6·10⁻⁸ s², 9,0·10⁻⁹ s², 1,0·10⁻⁹ s² und 2,5·10⁻¹⁰ s². Je kleiner das Produkt, desto höher f = 1/(2π·√(L·C)): etwa 1,26 kHz, 1,68 kHz, 5,03 kHz und 10,1 kHz.',
    fw: 'Für die Eigenfrequenz eines ungedämpften Schwingkreises gilt f = 1/(2π·√(L·C)). Dabei sind L die Induktivität und C die Kapazität.',
  }),
  click({
    key: 'lc-click-i',
    q: 'Ein Kondensator ist zur Zeit t = 0 voll geladen und wird über eine Spule entladen. Die Periodendauer des ungedämpften Kreises beträgt 24 µs; die Stromstärke zählt positiv in Entladerichtung, ihr Höchstwert ist Î. Trage die Punkte des I(t)-Diagramms für t = 2 µs, 6 µs, 10 µs, 12 µs und 18 µs ein. Waagerechte Achse x: Zeit t in µs, senkrechte Achse y: Stromstärke in Einheiten von Î/10 (y = 10 bedeutet +Î).',
    points: [
      { x: 2, y: 5 },
      { x: 6, y: 10 },
      { x: 10, y: 5 },
      { x: 12, y: 0 },
      { x: 18, y: -10 },
    ],
    xRange: [0, 24],
    yRange: [-12, 12],
    solution: 'Punkte (2 | 5), (6 | 10), (10 | 5), (12 | 0) und (18 | −10)',
    why: 'Bei vollem Kondensator ist I(0) = 0, danach wächst I nach I(t) = Î·sin(ω·t) mit ω·t = 15° je µs. Bei 2 µs ist sin 30° = 0,5 (y = 5), bei 6 µs sin 90° = 1 (y = 10), bei 10 µs sin 150° = 0,5 (y = 5), bei 12 µs sin 180° = 0 und bei 18 µs sin 270° = −1 (y = −10). Nach der halben Periode kehrt sich die Stromrichtung um.',
    fw: 'Die Stromstärke ist die Ableitung der Ladung nach der Zeit. Für den Winkel gilt ω·t = 360°·t/T, die positive Stromrichtung ist die Entladerichtung.',
    instruction: 'Tippe nacheinander die fünf gesuchten Punkte im Koordinatensystem an:',
  }),
  nl({
    key: 'lc-nl-faktoren',
    q: 'Ein Schwingkreis hat mit dem Kondensator C₀ bei unveränderter Spule die Eigenfrequenz 8 kHz. Platziere auf der Frequenzachse (in kHz) die Eigenfrequenz, die sich ergibt, wenn man den Kondensator durch einen mit der jeweils angegebenen Kapazität ersetzt.',
    min: 0,
    max: 30,
    step: 5,
    snap: 1,
    items: [
      { id: 'a', label: 'C₀/9', value: 24 },
      { id: 'b', label: 'C₀/4', value: 16 },
      { id: 'c', label: '4·C₀', value: 4 },
      { id: 'd', label: '16·C₀', value: 2 },
    ],
    solution: 'C₀/9: 24 kHz, C₀/4: 16 kHz, 4·C₀: 4 kHz, 16·C₀: 2 kHz',
    why: 'Wegen f ∝ 1/√C gilt f = 8 kHz/√(C/C₀). Für C₀/9 ist √(1/9) = 1/3 im Nenner, also f = 24 kHz, für C₀/4 sind es 16 kHz, für 4·C₀ 4 kHz und für 16·C₀ 2 kHz.',
    fw: 'Für die Eigenfrequenz des ungedämpften Kreises gilt f = 1/(2π·√(L·C)). Die Spule bleibt unverändert.',
    instruction: 'Ziehe jede Marke an die Stelle der Zahlengeraden, die der Eigenfrequenz in kHz entspricht.',
  }),
  srt({
    key: 'lc-sort-ablauf',
    q: 'Ein Kondensator ist zu Beginn voll geladen und wird über eine Spule entladen (ungedämpft). Ordne die Zustände in der zeitlichen Reihenfolge einer halben Periode, beginnend mit dem Start.',
    inOrder: [
      'Kondensator voll geladen, Stromstärke null',
      'Stromstärke wächst, Kondensatorspannung sinkt',
      'Kondensator entladen, Stromstärke am größten',
      'Stromstärke nimmt ab, Kondensator wird umgekehrt gepolt aufgeladen',
      'Kondensator voll umgekehrt geladen, Stromstärke null',
    ],
    why: 'Zuerst fließt die Ladung ab, der Strom wächst langsam, weil die Spule die Änderung bremst. Ist der Kondensator entladen (U_C = 0), ist der Strom am größten. Die Spule treibt den Strom weiter und lädt den Kondensator mit umgekehrter Polung auf, bis der Strom null ist. Das ist nach einer halben Periode erreicht.',
    fw: 'Die Stromstärke ist die Ableitung der Ladung, I = dQ/dt. Die Selbstinduktionsspannung der Spule U_L = L·dI/dt wirkt jeder Änderung der Stromstärke entgegen.',
  }),
  ms({
    key: 'lc-ms-einheiten',
    q: 'Welche der folgenden Ausdrücke haben die Einheit einer Zeit (Sekunde)? Dabei sind L die Induktivität, C die Kapazität und R ein ohmscher Widerstand.',
    right: ['√(L·C)', 'R·C', 'L/R'],
    wrong: ['L·C', '√(L/C)', '1/√(L·C)'],
    why: 'Es ist 1 H = 1 V·s/A, 1 F = 1 A·s/V und 1 Ω = 1 V/A. Daraus folgt: L·C hat die Einheit s², also √(L·C) s. R·C: Ω·F = (V/A)·(A·s/V) = s. L/R: H/Ω = s. √(L/C) hat die Einheit Ω, 1/√(L·C) die Einheit s⁻¹.',
    fw: 'Es gilt 1 H = 1 V·s/A, 1 F = 1 A·s/V und 1 Ω = 1 V/A. Damit lassen sich die Einheiten zusammengesetzter Ausdrücke bestimmen (Einheitenprobe).',
  }),
)

// ─── ph-j12lk-lb1-energie: Energie in mechanischen Schwingungen ───────────────

const energie: Topic['generate'] = mixedVariants(
  val({
    key: 'energie-val-v-y',
    q: 'Ein Federpendel (m = 0,75 kg, D = 30 N/m) schwingt ungedämpft mit der Amplitude 10 cm. Berechne den Betrag der Geschwindigkeit des Körpers, wenn er 6,0 cm von der Ruhelage entfernt ist. Gib ihn in m/s an.',
    value: 0.506,
    unit: 'm/s',
    why: 'Die Gesamtenergie ist E = ½·D·ŷ² = ½·m·v² + ½·D·y². Daraus folgt v = √((D/m)·(ŷ² − y²)) = √(40 s⁻² · (0,0100 m² − 0,0036 m²)) = √(0,256) m/s ≈ 0,506 m/s. In der Ruhelage wäre die Geschwindigkeit mit v_max = ŷ·√(D/m) ≈ 0,63 m/s größer.',
    fw: 'Bei der ungedämpften Schwingung bleibt die Summe aus kinetischer Energie und Spannenergie konstant. Aus dieser Energiebilanz lässt sich die Geschwindigkeit für jede Elongation bestimmen.',
  }),
  val({
    key: 'energie-val-faden',
    q: 'Ein Fadenpendel (Länge 1,20 m) wird um 12° aus der Ruhelage ausgelenkt und losgelassen. Berechne mit Hilfe der Energieerhaltung die Geschwindigkeit des Körpers im tiefsten Punkt (g = 9,81 m/s²), ohne die Kleinwinkelnäherung zu verwenden. Gib sie in m/s an.',
    value: 0.7173,
    unit: 'm/s',
    why: 'Der Körper steigt um h = l·(1 − cos 12°) = 1,20 m · 0,02185 ≈ 0,02622 m über den tiefsten Punkt. Aus m·g·h = ½·m·v² folgt v = √(2·g·h) = √(2 · 9,81 m/s² · 0,02622 m) ≈ 0,717 m/s. Die Masse kürzt sich heraus.',
    fw: 'Beim Fadenpendel wandelt sich Lageenergie m·g·h in Bewegungsenergie um. Die Höhe über dem tiefsten Punkt ergibt sich aus der Fadenlänge und dem Auslenkwinkel zu h = l·(1 − cos φ).',
  }),
  val({
    key: 'energie-val-gleich',
    q: 'Ein ungedämpfter harmonischer Schwinger hat die Amplitude 8,0 cm. Bei welchem Betrag der Elongation sind seine kinetische Energie und seine potentielle Energie gleich groß? Gib den Betrag in cm an.',
    value: 5.657,
    unit: 'cm',
    why: 'Die Gesamtenergie ist E = ½·D·ŷ². Bei E_pot = E_kin ist E_pot = E/2, also ½·D·y² = ¼·D·ŷ². Daraus folgt y = ŷ/√2 = 8,0 cm / 1,414 ≈ 5,66 cm. Das ist etwa 71 % der Amplitude.',
    fw: 'Die potentielle Energie wächst mit dem Quadrat der Elongation. Teilt sich die Gesamtenergie in einem bestimmten Verhältnis auf, lässt sich daraus die zugehörige Elongation berechnen.',
  }),
  val({
    key: 'energie-val-zeit',
    q: 'Ein harmonischer Schwinger mit der Periodendauer 2,4 s wird zur Zeit t = 0 im Umkehrpunkt (y = ŷ) losgelassen. Nach welcher Zeit sind seine kinetische und seine potentielle Energie zum ersten Mal gleich groß? Gib die Zeit in s an.',
    value: 0.3,
    unit: 's',
    why: 'Mit y = ŷ·cos(ω·t) ist E_pot = E·cos²(ω·t). Gleichheit E_pot = E_kin bedeutet cos²(ω·t) = ½, also ω·t = 45° = π/4. Wegen ω·t = 2π·t/T ist t = T/8 = 2,4 s / 8 = 0,30 s.',
    fw: 'Die potentielle Energie folgt E_pot = E·cos²(ω·t) bzw. E·sin²(ω·t), je nach Anfangsphase. Aus dem gesuchten Verhältnis der Energien bestimmt man den Phasenwinkel und daraus die Zeit.',
  }),
  mc({
    key: 'energie-mc-vertikal',
    q: 'Ein Körper schwingt an einer senkrecht hängenden Feder; y₀ sei die Dehnung der Feder in der Gleichgewichtslage. Wie lässt sich die Gesamtenergie der Schwingung angeben?',
    right: 'E = ½·D·ŷ² mit der Amplitude ŷ um die Gleichgewichtslage; die Gewichtskraft ändert nur den Bezugspunkt.',
    wrong: [
      'E = ½·D·(y₀ + ŷ)², weil die Feder in der Ruhelage schon um y₀ gedehnt ist und diese Dehnung zählt.',
      'E = ½·D·ŷ² + m·g·ŷ, weil zusätzlich die Lageenergie des Körpers dazukommt und addiert wird.',
      'E = m·g·ŷ, weil in der Schwingung nur die Lageenergie zwischen den Umkehrpunkten zählt.',
    ],
    why: 'Bezieht man Spann- und Lageenergie zusammen auf die Gleichgewichtslage, so hat die Summe die Form ½·D·y² (bis auf eine Konstante). Die Gewichtskraft m·g = D·y₀ wird von der Federvorspannung ausgeglichen und ändert nur den Bezugspunkt. Die anderen Ausdrücke zählen die Gewichtskraft doppelt oder ignorieren die Feder.',
    fw: 'Bei der senkrechten Feder gehören zur Energie die Spannenergie ½·D·s² der gedehnten Feder und die Lageenergie m·g·h im Schwerefeld. Der Nullpunkt der Lageenergie ist frei wählbar.',
  }),
  mc({
    key: 'energie-mc-dreifach',
    q: 'Ein ungedämpfter harmonischer Schwinger hat die Amplitude ŷ. Bei welchem Betrag der Elongation ist seine kinetische Energie dreimal so groß wie seine potentielle Energie?',
    right: 'Bei ŷ/2.',
    wrong: ['Bei ŷ/3.', 'Bei ŷ/√3.', 'Bei ŷ/4.'],
    why: 'Aus E_kin = 3·E_pot folgt E_pot = E/4. Da E_pot = E·(y/ŷ)² gilt, ist (y/ŷ)² = 1/4 und damit y = ŷ/2. Bei ŷ/√3 wäre E_pot = E/3, bei ŷ/3 nur E/9.',
    fw: 'Die potentielle Energie ist proportional zum Quadrat der Elongation, E_pot = E·(y/ŷ)². Das Verhältnis der Energien lässt sich deshalb über ein Wurzelziehen in ein Verhältnis der Elongationen umrechnen.',
  }),
  mc({
    key: 'energie-mc-masse',
    q: 'Ein Federpendel schwingt mit der Amplitude ŷ. Man ersetzt den Körper durch einen mit einem Viertel der Masse, lässt Feder und Amplitude gleich und schwingt wieder an. Wie ändern sich Periodendauer und Gesamtenergie?',
    right: 'T halbiert sich; die Gesamtenergie bleibt gleich.',
    wrong: [
      'T halbiert sich; die Gesamtenergie wird viermal so groß.',
      'T bleibt gleich; die Gesamtenergie sinkt auf ein Viertel.',
      'T verdoppelt sich; die Gesamtenergie bleibt gleich.',
    ],
    why: 'T = 2π·√(m/D) wird mit einem Viertel der Masse halb so groß. Die Gesamtenergie E = ½·D·ŷ² hängt nur von der Federkonstanten und der Amplitude ab, nicht von der Masse. Der leichtere Körper erreicht stattdessen eine doppelt so große Höchstgeschwindigkeit.',
    fw: 'Für das Federpendel gelten T = 2π·√(m/D) und E = ½·D·ŷ². Dabei ist ŷ die Amplitude.',
  }),
  mc({
    key: 'energie-mc-faden-epot',
    q: 'Welche Aussage über die potentielle Energie eines Fadenpendels (Bezugsniveau: tiefster Punkt) ist richtig?',
    right: 'Sie beträgt m·g·l·(1 − cos φ), für kleine Winkel etwa ½·m·g·l·φ².',
    wrong: [
      'Sie beträgt m·g·l·sin φ und wächst für kleine Winkel linear mit φ.',
      'Sie beträgt m·g·l·(1 − sin φ) und ist in der Ruhelage am größten.',
      'Sie hängt nicht vom Winkel ab, nur die kinetische Energie ändert sich.',
    ],
    why: 'Die Höhe über dem tiefsten Punkt ist h = l·(1 − cos φ) und damit E_pot = m·g·h. Wegen 1 − cos φ ≈ φ²/2 ist E_pot für kleine Winkel näherungsweise quadratisch in φ, wie die Spannenergie ½·D·y² einer Feder mit D = m·g/l.',
    fw: 'Die Lageenergie im Schwerefeld ist m·g·h, wobei h die Höhe über dem gewählten Bezugsniveau ist. Für die Höhe am Faden braucht man die Fadenlänge l und den Auslenkwinkel φ.',
  }),
  ms({
    key: 'energie-ms-zeit',
    q: 'Ein ungedämpfter harmonischer Schwinger hat die Gesamtenergie E und die Periodendauer T. Welche Aussagen über die Energien als Funktion der Zeit sind richtig?',
    right: [
      'E_kin und E_pot ändern sich periodisch mit der Periodendauer T/2.',
      'Die Summe E_kin + E_pot ist zu jedem Zeitpunkt gleich E.',
      'Die zeitlichen Mittelwerte von E_kin und E_pot sind jeweils E/2.',
    ],
    wrong: [
      'E_kin und E_pot ändern sich mit derselben Periodendauer T wie die Elongation.',
      'E_kin ist am größten, wenn auch E_pot am größten ist.',
      'Die Gesamtenergie E ist proportional zur Amplitude ŷ.',
    ],
    why: 'E_pot = E·sin²(ω·t) und E_kin = E·cos²(ω·t) wiederholen sich nach T/2, da das Quadrat die Vorzeichen beseitigt. Ihre Summe ist stets E, ihre Mittelwerte sind je E/2. Die Gesamtenergie wächst mit ŷ², nicht mit ŷ.',
    fw: 'Für y = ŷ·sin(ω·t) gilt E_pot = ½·D·y² und E_kin = ½·m·v². Dabei ist v = ŷ·ω·cos(ω·t) und ω² = D/m.',
  }),
  pm({
    key: 'energie-pm-funktion',
    q: 'Ordne jeder Größe die passende Darstellung zu (Schwinger mit y(t) = ŷ·sin(ω·t), Gesamtenergie E).',
    pairs: [
      ['Spannenergie E_pot als Funktion der Zeit', 'E_pot = E·sin²(ω·t)'],
      ['Kinetische Energie E_kin als Funktion der Zeit', 'E_kin = E·cos²(ω·t)'],
      ['Spannenergie E_pot als Funktion der Elongation y', 'Parabel, nach oben geöffnet, Scheitel in der Ruhelage'],
      ['Kinetische Energie E_kin als Funktion der Elongation y', 'Parabel, nach unten geöffnet, Höchstwert in der Ruhelage'],
    ],
    why: 'Mit y = ŷ·sin(ω·t) ist E_pot = ½·D·y² = E·sin²(ω·t) und E_kin = E − E_pot = E·cos²(ω·t). Als Funktion von y gilt E_pot = ½·D·y², eine nach oben geöffnete Parabel, und E_kin = E − ½·D·y², eine nach unten geöffnete Parabel mit Höchstwert E bei y = 0.',
    fw: 'Für den Schwinger y = ŷ·sin(ω·t) gelten E_pot = ½·D·y² und E_kin = ½·m·v². Dabei ist v = ŷ·ω·cos(ω·t), und die Gesamtenergie ist E = E_pot + E_kin.',
  }),
  ce({
    key: 'energie-ce-aenderung',
    q: 'Ordne jeder Änderung die Folge für die Gesamtenergie eines ungedämpften Federpendels zu.',
    pairs: [
      ['Die Amplitude wird verdreifacht (Feder gleich).', 'Die Gesamtenergie wird neunmal so groß.'],
      ['Die Federkonstante wird vervierfacht (Amplitude gleich).', 'Die Gesamtenergie wird viermal so groß.'],
      ['Die Amplitude wird halbiert und die Federkonstante vervierfacht.', 'Die Gesamtenergie bleibt gleich.'],
      ['Die Amplitude wird auf ein Drittel verkleinert (Feder gleich).', 'Die Gesamtenergie sinkt auf ein Neuntel.'],
    ],
    why: 'Es gilt E = ½·D·ŷ². Bei dreifacher Amplitude wird ŷ² neunmal so groß, bei vierfachem D wird E viermal so groß. Halbe Amplitude (Faktor ¼) und vierfaches D (Faktor 4) heben sich auf. Ein Drittel der Amplitude ergibt ein Neuntel der Energie.',
    fw: 'Die Gesamtenergie ist proportional zur Federkonstanten und zum Quadrat der Amplitude. Mehrere Änderungen wirken als Produkt ihrer Faktoren.',
    leftTitle: 'Änderung',
    rightTitle: 'Folge',
  }),
  srt({
    key: 'energie-sort-ekin',
    q: 'Ein ungedämpfter harmonischer Schwinger hat die Amplitude ŷ. Ordne die vier Elongationen nach der kinetischen Energie an dieser Stelle, beginnend mit dem kleinsten Wert.',
    inOrder: ['y = −0,9·ŷ', 'y = −0,7·ŷ', 'y = +0,5·ŷ', 'y = +0,2·ŷ'],
    why: 'Es gilt E_kin = E·(1 − (y/ŷ)²). Die Werte sind 0,19·E (y = ∓0,9·ŷ), 0,51·E (0,7·ŷ), 0,75·E (0,5·ŷ) und 0,96·E (0,2·ŷ). Je weiter der Schwinger von der Ruhelage entfernt ist, desto kleiner ist seine kinetische Energie; das Vorzeichen der Elongation spielt keine Rolle.',
    fw: 'Die Gesamtenergie E = E_kin + E_pot bleibt konstant. Für die Spannenergie gilt E_pot = ½·D·y².',
  }),
  click({
    key: 'energie-click-ekin',
    q: 'Ein Federpendel mit der Amplitude 4,0 cm hat die Gesamtenergie 16 mJ (ungedämpft). Trage die Punkte des Verlaufs der kinetischen Energie E_kin(y) für y = −4 cm, −2 cm, 0, +2 cm und +4 cm ein. Waagerechte Achse x: Elongation y in cm, senkrechte Achse y: Energie in mJ.',
    points: [
      { x: -4, y: 0 },
      { x: -2, y: 12 },
      { x: 0, y: 16 },
      { x: 2, y: 12 },
      { x: 4, y: 0 },
    ],
    xRange: [-5, 5],
    yRange: [0, 18],
    solution: 'Punkte (−4 | 0), (−2 | 12), (0 | 16), (2 | 12) und (4 | 0)',
    why: 'Es gilt E_kin = E − E_pot = E·(1 − y²/ŷ²). Bei y = ±4 cm ist E_kin = 0, bei y = 0 ist E_kin = 16 mJ. Bei y = ±2 cm ist (y/ŷ)² = ¼ und damit E_kin = 16 mJ · ¾ = 12 mJ. Die Punkte liegen auf einer nach unten geöffneten Parabel.',
    fw: 'Die Gesamtenergie ist E = E_kin + E_pot, die Spannenergie ist E_pot = ½·D·y². Die Amplitude ist die größte Elongation, bei der E_kin = 0 gilt.',
    instruction: 'Tippe nacheinander die fünf gesuchten Punkte im Koordinatensystem an:',
  }),
  bar({
    key: 'energie-bar-phase',
    q: 'Ein Federpendel mit der Gesamtenergie 20 mJ schwingt nach y(t) = ŷ·sin(ω·t). Baue das Säulendiagramm der kinetischen Energie zu den vier Zeitpunkten, an denen die Phase ω·t den Wert 0°, 30°, 60° bzw. 90° hat.',
    categories: ['0°', '30°', '60°', '90°'],
    data: [20, 15, 5, 0],
    yMax: 20,
    step: 5,
    yLabel: 'Kinetische Energie in mJ',
    solution: '0°: 20 mJ; 30°: 15 mJ; 60°: 5 mJ; 90°: 0 mJ',
    why: 'Mit v = ŷ·ω·cos(ω·t) ist E_kin = E·cos²(ω·t). Bei 0° gilt cos² = 1 (20 mJ), bei 30° cos² = 0,75 (15 mJ), bei 60° cos² = 0,25 (5 mJ) und bei 90° cos² = 0 (0 mJ). Zu Beginn durchläuft der Schwinger die Ruhelage, bei 90° steht er im Umkehrpunkt.',
    fw: 'Für y = ŷ·sin(ω·t) ist v = ŷ·ω·cos(ω·t). Die kinetische Energie ist E_kin = ½·m·v² mit ½·m·ŷ²·ω² = E.',
  }),
  ms({
    key: 'energie-ms-nagel',
    q: 'Ein Fadenpendel wird ausgelenkt und losgelassen. Beim Durchgang durch den tiefsten Punkt trifft der Faden auf einen glatten Nagel, der genau senkrecht unter dem Aufhängepunkt sitzt (Fadenlänge danach kürzer). Welche Aussagen sind richtig (Reibung vernachlässigt)?',
    right: [
      'Der Körper steigt auf der Nagelseite bis zur Starthöhe.',
      'Der Auslenkwinkel ist auf der Nagelseite größer als auf der Startseite.',
      'Die Geschwindigkeit im tiefsten Punkt ist auf beiden Seiten gleich groß.',
    ],
    wrong: [
      'Der Körper erreicht auf der Nagelseite eine geringere Höhe, weil der Faden kürzer ist.',
      'Beim Auftreffen auf den Nagel geht mechanische Energie verloren.',
      'Der Auslenkwinkel ist auf beiden Seiten gleich groß.',
    ],
    why: 'Der glatte Nagel verrichtet keine Arbeit, die mechanische Energie bleibt erhalten: Die Höhe wird bis zur Starthöhe erreicht. Bei kürzerem Faden gehört zu derselben Höhe h = l′·(1 − cos φ′) ein größerer Winkel φ′. Die Geschwindigkeit im tiefsten Punkt folgt aus m·g·h = ½·m·v² und ist daher auf beiden Seiten gleich.',
    fw: 'Bei Energieerhaltung gilt m·g·h = ½·m·v². Die Höhe über dem tiefsten Punkt ist h = l·(1 − cos φ) mit der Fadenlänge l und dem Auslenkwinkel φ.',
  }),
  ce({
    key: 'energie-ce-ort',
    q: 'Zwei Pendel werden mit gleicher Amplitude in Gang gesetzt und ihre Gesamtenergie verglichen. Ordne jeder Änderung die Folge für die Gesamtenergie zu.',
    pairs: [
      ['Ein Federpendel wird auf den Mond gebracht (gleiche Amplitude).', 'Die Gesamtenergie bleibt gleich.'],
      ['Ein Fadenpendel wird auf den Mond gebracht (gleicher Auslenkwinkel).', 'Die Gesamtenergie sinkt auf etwa ein Sechstel.'],
      ['Beim Fadenpendel wird die Masse verdoppelt (gleicher Auslenkwinkel).', 'Die Gesamtenergie verdoppelt sich.'],
      ['Beim Fadenpendel wird die Länge vervierfacht (gleicher Auslenkwinkel).', 'Die Gesamtenergie wird viermal so groß.'],
    ],
    why: 'Das Federpendel hat E = ½·D·ŷ², unabhängig von g. Das Fadenpendel hat E = m·g·l·(1 − cos φ₀): proportional zu g (auf dem Mond etwa g/6), zur Masse und zur Länge.',
    fw: 'Für das Federpendel gilt E = ½·D·ŷ². Für das Fadenpendel mit dem größten Auslenkwinkel φ₀ gilt E = m·g·l·(1 − cos φ₀).',
    leftTitle: 'Änderung',
    rightTitle: 'Folge',
  }),
)

// ─── ph-j12lk-lb1-energieumsatz: Energie im Schwingkreis, Verluste ────────────

const energieumsatz: Topic['generate'] = mixedVariants(
  val({
    key: 'eu-val-anfangsspannung',
    q: 'In einem verlustfreien Schwingkreis (L = 8,0 mH, C = 0,50 µF) beträgt die größte Stromstärke 0,25 A. Auf welche Spannung war der Kondensator zu Beginn aufgeladen? Gib sie in V an.',
    value: 31.62,
    unit: 'V',
    why: 'Die gesamte Energie steckt beim Strommaximum in der Spule: ½·C·U₀² = ½·L·Î². Daraus folgt U₀ = Î·√(L/C) = 0,25 A · √(8,0·10⁻³ H / 5,0·10⁻⁷ F) = 0,25 A · √16 000 Ω² ≈ 0,25 A · 126,5 Ω ≈ 31,6 V.',
    fw: 'Im verlustfreien Kreis bleibt die Summe aus E_C = ½·C·u² und E_L = ½·L·i² konstant. Im Augenblick des Spannungsmaximums ist die Stromstärke null und im Augenblick des Strommaximums die Spannung null.',
  }),
  val({
    key: 'eu-val-spulenenergie',
    q: 'Ein Kondensator (C = 1,5 µF) trägt zu Beginn die Ladung 60 µC und wird über eine Spule verlustfrei entladen. In einem späteren Augenblick beträgt die Ladung auf dem Kondensator noch 36 µC. Wie viel Energie steckt in diesem Augenblick im Magnetfeld der Spule? Gib sie in mJ an.',
    value: 0.768,
    unit: 'mJ',
    why: 'Die Gesamtenergie ist E = Q₀²/(2·C) = (60·10⁻⁶ C)²/(3,0·10⁻⁶ F) = 1,20 mJ. Im Kondensator stecken bei 36 µC noch E_C = (36·10⁻⁶ C)²/(3,0·10⁻⁶ F) = 0,432 mJ. Für die Spule bleibt E_L = 1,20 mJ − 0,432 mJ = 0,768 mJ.',
    fw: 'Die Energie des Kondensators lässt sich auch aus der Ladung berechnen, E_C = Q²/(2·C). Die Differenz zur Gesamtenergie steckt im Magnetfeld der Spule.',
  }),
  val({
    key: 'eu-val-waerme',
    q: 'In einem schwach gedämpften Schwingkreis liegt in Reihe zu Kondensator und Spule ein Widerstand von 4,0 Ω (Spulendraht und Zuleitungen). Die Stromstärkeamplitude beträgt in der betrachteten Periode 50 mA, die Periodendauer 0,40 ms. Berechne die in dieser Periode im Widerstand in Wärme umgesetzte Energie, wenn man die Amplitude als konstant ansieht. Gib sie in µJ an.',
    value: 2,
    unit: 'µJ',
    why: 'Für sinusförmigen Strom ist die mittlere Leistung P = R·I_eff² = ½·R·Î² = 0,5 · 4,0 Ω · (0,050 A)² = 5,0 mW. In einer Periode von 0,40 ms wird daraus die Energie 5,0 mW · 0,40 ms = 2,0 µJ in Wärme umgesetzt.',
    fw: 'Der Effektivwert eines sinusförmigen Stroms ist der Scheitelwert geteilt durch √2. Die mittlere Verlustleistung am Widerstand ist daher R·Î²/2, die umgesetzte Energie ihr Produkt mit der Zeit.',
  }),
  val({
    key: 'eu-val-halbwert',
    q: 'Ein gedämpfter Schwingkreis (R = 3,0 Ω, L = 12,5 mH) schwingt so, dass die Stromamplitude nach Î(t) = Î₀·e^(−δ·t) mit δ = R/(2·L) abnimmt. Die Energie im Kreis ist proportional zum Quadrat der Amplitude. Nach welcher Zeit ist die Energie auf die Hälfte gesunken? Gib sie in ms an.',
    value: 2.888,
    unit: 'ms',
    why: 'Es ist δ = R/(2·L) = 3,0 Ω / (2 · 0,0125 H) = 120 s⁻¹. Die Energie nimmt wie Î² ∝ e^(−2·δ·t) ab. Aus e^(−2·δ·t) = ½ folgt t = ln 2/(2·δ) = 0,693/(240 s⁻¹) ≈ 2,89 ms.',
    fw: 'Die Energie eines Schwingers ist proportional zum Quadrat seiner Amplitude. Die Halbierung einer Größe X mit X ∝ e^(−k·t) gehört zur Zeit t = ln 2/k.',
  }),
  mc({
    key: 'eu-mc-kapazitaet',
    q: 'Ein verlustfreier Schwingkreis wird einmal mit einem Kondensator C und ein zweites Mal mit einem Kondensator 4·C auf dieselbe Spannung U₀ geladen und über dieselbe Spule entladen. Wie ändert sich die größte Stromstärke?',
    right: 'Sie verdoppelt sich, denn die Energie wird viermal so groß und Î ist proportional zu √E.',
    wrong: [
      'Sie vervierfacht sich, denn die gespeicherte Energie wird viermal so groß.',
      'Sie halbiert sich, denn die Entladung verläuft langsamer.',
      'Sie bleibt gleich, denn die Spule und die Anfangsspannung sind gleich.',
    ],
    why: 'Die Energie ist E = ½·C·U₀² und wird mit 4·C viermal so groß. Am Strommaximum gilt E = ½·L·Î², also ist Î proportional zu √E und wird doppelt so groß. Die Formel Î = U₀·√(C/L) liefert dasselbe.',
    fw: 'Für die Energie im Kondensator gilt E_C = ½·C·U², für die Energie in der Spule E_L = ½·L·I². Im verlustfreien Kreis bleibt die Summe konstant.',
  }),
  mc({
    key: 'eu-mc-leistung',
    q: 'Im gedämpften Schwingkreis ist die momentane Verlustleistung am Widerstand P(t) = R·i(t)². Wann ist sie null?',
    right: 'Wenn i(t) = 0 ist, also in den Augenblicken extremer Kondensatorspannung.',
    wrong: [
      'Wenn die Kondensatorspannung null ist und der Kondensator entladen ist.',
      'Nur zu Beginn, solange der Kondensator noch voll geladen ist.',
      'Wenn die Spule gerade die meiste Energie speichert.',
    ],
    why: 'P = R·i² ist null, wenn der Strom null ist. Das ist im Augenblick der extremen Kondensatorspannung der Fall. Wenn die Spannung dagegen null ist und die Spule die meiste Energie speichert, ist der Strom am größten und die Verlustleistung maximal.',
    fw: 'Am ohmschen Widerstand R wird die Leistung P = R·i² in Wärme umgesetzt. In einem Reihenschwingkreis ist die Stromstärke i an Spule, Kondensator und Widerstand dieselbe.',
  }),
  mc({
    key: 'eu-mc-anteil',
    q: 'In einem verlustfreien Schwingkreis hat die Kondensatorspannung gerade den Wert 0,6·U₀. Welcher Bruchteil der Gesamtenergie steckt in diesem Augenblick im Magnetfeld der Spule?',
    right: 'Etwa 64 % der Gesamtenergie.',
    wrong: ['Etwa 36 % der Gesamtenergie.', 'Etwa 60 % der Gesamtenergie.', 'Etwa 40 % der Gesamtenergie.'],
    why: 'Die Energie im Kondensator ist proportional zu u²: E_C = E·(0,6)² = 0,36·E. Für die Spule bleiben E_L = E − E_C = 0,64·E, also 64 %. Wer 0,6 nicht quadriert, kommt fälschlich auf 40 % bzw. 60 %.',
    fw: 'Die Energie im Kondensator wächst mit dem Quadrat der Spannung, E_C = ½·C·u². Im verlustfreien Kreis ist der Rest der Gesamtenergie im Magnetfeld gespeichert.',
  }),
  ms({
    key: 'eu-ms-ungedaempft',
    q: 'Welche Aussagen zur Energie im ungedämpften Schwingkreis sind richtig?',
    right: [
      'Die Summe E_C + E_L ist zu jedem Zeitpunkt gleich groß.',
      'E_L ist am größten, wenn die Kondensatorspannung null ist.',
      'E_C und E_L schwanken mit der doppelten Frequenz der Spannungsschwingung.',
    ],
    wrong: [
      'E_L ist am größten, wenn die Kondensatorspannung am größten ist.',
      'Die Gesamtenergie nimmt in jeder Periode um die Energie des Kondensators ab.',
      'E_C und E_L ändern sich gleichzeitig in die gleiche Richtung.',
    ],
    why: 'Die Energie wechselt zwischen elektrischem und magnetischem Feld, ihre Summe bleibt konstant. E_C ∝ u² und E_L ∝ i² haben die halbe Periodendauer der Schwingung. Wenn E_C zunimmt, nimmt E_L ab und umgekehrt.',
    fw: 'Für die Energie im Kondensator gilt E_C = ½·C·u², für die Energie in der Spule E_L = ½·L·i². Spannung und Stromstärke schwingen sinusförmig.',
  }),
  ms({
    key: 'eu-ms-verluste',
    q: 'Welche Aussagen zu den Energieverlusten in einem realen Schwingkreis sind richtig?',
    right: [
      'Im ohmschen Widerstand von Spulendraht und Leitungen wird elektrische Energie in Wärme umgesetzt.',
      'Ein Teil der Energie kann als elektromagnetische Welle abgestrahlt werden.',
      'In einem Eisenkern der Spule entstehen zusätzliche Verluste durch Ummagnetisierung und Wirbelströme.',
    ],
    wrong: [
      'Die Energie verschwindet, die Gesamtenergie ist deshalb nicht erhalten.',
      'Ein größerer Kondensator verhindert die Verluste vollständig.',
      'Verluste entstehen nur im Kondensator, die Spule bleibt verlustfrei.',
    ],
    why: 'Der Energieerhaltungssatz gilt immer: Die Schwingungsenergie wird in Wärme (ohmsche Verluste, Eisenkern) und in abgestrahlte Feldenergie umgewandelt. Eine größere Kapazität ändert die Schwingung, beseitigt die Verluste aber nicht, und gerade der Spulendraht hat stets einen Widerstand.',
    fw: 'In einem realen Schwingkreis klingt die Schwingung ab. Für die Energiebilanz gilt der Energieerhaltungssatz; am Widerstand R wird die Leistung P = R·I² umgesetzt.',
  }),
  pm({
    key: 'eu-pm-formeln',
    q: 'Ordne jeder Größe im Schwingkreis den passenden Ausdruck zu.',
    pairs: [
      ['Energie im elektrischen Feld des Kondensators', 'E_C = ½·C·u²'],
      ['Energie im magnetischen Feld der Spule', 'E_L = ½·L·i²'],
      ['Gesamtenergie des ungedämpften Kreises', 'E = ½·C·U₀² = ½·L·Î²'],
      ['Mittlere Verlustleistung im Widerstand bei der Stromstärkeamplitude Î', 'P = ½·R·Î²'],
    ],
    why: 'Kondensator und Spule speichern Energie proportional zum Quadrat von Spannung bzw. Stromstärke. Im Spannungsmaximum steckt alles im Kondensator, im Strommaximum alles in der Spule, daher die Gleichheit der beiden Ausdrücke für E. Für sinusförmigen Strom ist die mittlere Leistung am Widerstand R·Î²/2.',
    fw: 'Energiespeicher im Schwingkreis sind das elektrische Feld des Kondensators und das magnetische Feld der Spule. Verluste entstehen dort, wo Strom durch einen Widerstand fließt.',
  }),
  ce({
    key: 'eu-ce-aenderung',
    q: 'Ordne jeder Änderung an einem verlustfreien Schwingkreis die Folge zu (Kondensator wird jeweils auf die Spannung U₀ aufgeladen und dann entladen).',
    pairs: [
      ['Die Anfangsspannung U₀ wird verdoppelt (L und C gleich).', 'Die Gesamtenergie wird viermal so groß, die Frequenz bleibt gleich.'],
      ['Die Induktivität wird vervierfacht (C und U₀ gleich).', 'Die größte Stromstärke halbiert sich.'],
      ['Die Kapazität wird vervierfacht und die Anfangsspannung halbiert (L gleich).', 'Energie und größte Stromstärke bleiben gleich, die Eigenfrequenz halbiert sich.'],
      ['Der Widerstand im Kreis wird vergrößert (L, C und U₀ gleich).', 'Die Schwingungsenergie nimmt schneller ab.'],
    ],
    why: 'Es gilt E = ½·C·U₀² und Î = U₀·√(C/L). Doppeltes U₀ vervierfacht E. Vierfaches L halbiert Î. Vierfaches C bei halbem U₀ lässt E unverändert (4 · ¼ = 1) und Î ebenfalls (2 · ½ = 1), die Eigenfrequenz sinkt aber auf die Hälfte. Ein größerer Widerstand wandelt je Periode mehr Energie in Wärme um.',
    fw: 'Für den verlustfreien Kreis gelten E = ½·C·U₀² und Î = U₀·√(C/L) sowie f = 1/(2π·√(L·C)). Am Widerstand R wird die Leistung P = R·I² in Wärme umgesetzt.',
    leftTitle: 'Änderung',
    rightTitle: 'Folge',
  }),
  srt({
    key: 'eu-sort-verlust',
    q: 'Vier Schwingkreise haben konstante Stromstärkeamplituden Î. Ordne sie nach der mittleren Verlustleistung im Widerstand R, beginnend mit der kleinsten.',
    inOrder: [
      'R = 5,0 Ω, Î = 50 mA',
      'R = 10 Ω, Î = 40 mA',
      'R = 2,0 Ω, Î = 100 mA',
      'R = 0,50 Ω, Î = 300 mA',
    ],
    why: 'Die mittlere Verlustleistung ist ½·R·Î²: 6,25 mW (5,0 Ω, 50 mA), 8,0 mW (10 Ω, 40 mA), 10 mW (2,0 Ω, 100 mA) und 22,5 mW (0,50 Ω, 300 mA). Das Quadrat der Stromstärke wirkt stärker als der Widerstand.',
    fw: 'Die mittlere Verlustleistung am Widerstand ist P = ½·R·Î². Zum Vergleich genügt das Produkt aus Widerstand und Quadrat der Stromstärkeamplitude.',
  }),
  click({
    key: 'eu-click-el',
    q: 'Ein ungedämpfter Schwingkreis hat die Periodendauer 24 µs; zur Zeit t = 0 ist der Kondensator voll geladen, die Gesamtenergie beträgt 4,0 mJ. Trage die Punkte des Verlaufs der Energie E_L(t) im Magnetfeld der Spule für t = 0, 2 µs, 4 µs, 6 µs und 10 µs ein. Waagerechte Achse x: Zeit t in µs, senkrechte Achse y: Energie in Einheiten von 0,5 mJ (y = 2 bedeutet 1,0 mJ).',
    points: [
      { x: 0, y: 0 },
      { x: 2, y: 2 },
      { x: 4, y: 6 },
      { x: 6, y: 8 },
      { x: 10, y: 2 },
    ],
    xRange: [0, 12],
    yRange: [0, 10],
    solution: 'Punkte (0 | 0), (2 | 2), (4 | 6), (6 | 8) und (10 | 2)',
    why: 'Bei vollem Kondensator ist i = 0, also E_L(0) = 0. Danach gilt E_L = E·sin²(ω·t) mit ω·t = 15° je µs. Bei 2 µs ist sin²(30°) = 0,25 (1,0 mJ, y = 2), bei 4 µs sin²(60°) = 0,75 (3,0 mJ, y = 6), bei 6 µs sin²(90°) = 1 (4,0 mJ, y = 8) und bei 10 µs sin²(150°) = 0,25 (y = 2).',
    fw: 'Die Energie in der Spule ist E_L = ½·L·i² und hängt vom Quadrat der Stromstärke ab. Der Phasenwinkel wächst mit ω·t = 360°·t/T.',
    instruction: 'Tippe nacheinander die fünf gesuchten Punkte im Koordinatensystem an:',
  }),
  meter({
    key: 'eu-meter-uc',
    q: 'Ein Kondensator wird auf 16 V aufgeladen und dann verlustfrei über eine Spule entladen. In einem Augenblick stecken genau drei Viertel der Gesamtenergie im Magnetfeld der Spule. Stelle den Zeiger des Gleichspannungs-Voltmeters auf die Kondensatorspannung in diesem Augenblick ein.',
    mode: 'set',
    min: 0,
    max: 20,
    majorStep: 5,
    minorStep: 1,
    unit: 'V',
    value: 8,
    range: 'Messbereich 0 … 20 V',
    solution: '8 V',
    why: 'Im Kondensator steckt noch ein Viertel der Gesamtenergie: ½·C·u² = ¼ · ½·C·U₀². Daraus folgt u² = U₀²/4 und u = U₀/2 = 8 V. Zwischen den Zahlenmarken 5 V und 10 V liegen fünf Abschnitte zu 1 V; der Zeiger gehört drei Abschnitte hinter die Marke 5 V.',
    fw: 'Für die Energie im Kondensator gilt E_C = ½·C·u², für die Energie in der Spule E_L = ½·L·i². Im verlustfreien Kreis ist die Summe beider konstant.',
  }),
  ce({
    key: 'eu-ce-massnahmen',
    q: 'Ordne jeder Maßnahme an einem schwach gedämpften Schwingkreis (Reihenwiderstand R, Induktivität L) die Folge zu.',
    pairs: [
      ['Die Spule wird mit dickerem Draht gewickelt (kleinerer Widerstand R).', 'Je Periode wird weniger Energie in Wärme umgesetzt, die Schwingung klingt langsamer ab.'],
      ['Der Eisenkern der Spule wird entfernt.', 'Verluste durch Ummagnetisierung und Wirbelströme im Kern entfallen, die Induktivität sinkt aber.'],
      ['Der Kondensator wird auf die doppelte Anfangsspannung geladen.', 'Die je Periode verlorene Energie wird viermal so groß, der Bruchteil der Gesamtenergie je Periode bleibt gleich.'],
      ['Die Kapazität C wird vergrößert (R und L gleich).', 'Die Abklingkonstante δ = R/(2·L) bleibt gleich, die Eigenfrequenz sinkt.'],
    ],
    why: 'Die Verlustleistung ist R·I². Kleineres R verringert die Verluste. Ein Eisenkern verursacht zusätzliche Verluste, erhöht aber die Induktivität. Doppelte Anfangsspannung verdoppelt die Stromstärke und vervierfacht die Verlustenergie je Periode, die Gesamtenergie wird aber ebenfalls viermal so groß: Der Bruchteil bleibt gleich. Die Abklingkonstante δ = R/(2·L) hängt nicht von C ab, die Frequenz aber schon.',
    fw: 'Für den schwach gedämpften Reihenschwingkreis gelten δ = R/(2·L) und f ≈ 1/(2π·√(L·C)). Am Widerstand R wird die Leistung P = R·I² in Wärme umgesetzt.',
    leftTitle: 'Maßnahme',
    rightTitle: 'Folge',
  }),
)

// ─── ph-j12lk-lb1-daempfung: gedämpfte Schwingung ─────────────────────────────

const daempfung: Topic['generate'] = mixedVariants(
  val({
    key: 'daempf-val-amplitude',
    q: 'Die Amplitude einer gedämpften Schwingung folgt der Hüllkurve ŝ(t) = ŝ₀·e^(−δ·t) mit ŝ₀ = 12,0 cm und δ = 0,35 s⁻¹. Wie groß ist die Amplitude nach 6,0 s? Gib sie in cm an.',
    value: 1.469,
    unit: 'cm',
    why: 'Es ist δ·t = 0,35 s⁻¹ · 6,0 s = 2,1. Damit gilt ŝ = 12,0 cm · e^(−2,1) = 12,0 cm · 0,1225 ≈ 1,47 cm. Die Amplitude ist auf etwa 12 % des Anfangswerts gesunken.',
    fw: 'Bei Dämpfung durch eine zur Geschwindigkeit proportionale Reibungskraft nimmt die Amplitude exponentiell ab. Die Abklingkonstante δ gibt an, wie schnell das geschieht.',
  }),
  val({
    key: 'daempf-val-tau',
    q: 'Die Amplitude einer gedämpften Schwingung sinkt in 5,0 s von 9,0 cm auf 3,0 cm; sie nimmt nach ŝ(t) = ŝ₀·e^(−δ·t) ab. Berechne die Abklingzeit τ = 1/δ. Gib sie in s an.',
    value: 4.551,
    unit: 's',
    why: 'Aus 3,0 cm = 9,0 cm · e^(−δ·5,0 s) folgt δ = ln(9,0/3,0)/5,0 s = 1,0986/5,0 s ≈ 0,2197 s⁻¹. Die Abklingzeit ist τ = 1/δ ≈ 4,55 s.',
    fw: 'Die Abklingzeit ist der Kehrwert der Abklingkonstanten, τ = 1/δ. Aus zwei Amplitudenwerten bestimmt man δ mit Hilfe des natürlichen Logarithmus.',
  }),
  val({
    key: 'daempf-val-omega',
    q: 'Ein Federpendel hat ungedämpft die Kreisfrequenz ω₀ = 8,0 s⁻¹. Durch Reibung in Öl klingt die Schwingung nach s(t) = ŝ₀·e^(−δ·t)·cos(ω_d·t) mit δ = 3,0 s⁻¹ ab. Berechne die Kreisfrequenz ω_d der gedämpften Schwingung. Gib sie in s⁻¹ an.',
    value: 7.416,
    unit: 's⁻¹',
    why: 'Setzt man den Ansatz in die Bewegungsgleichung ein, erhält man ω_d² = ω₀² − δ². Mit ω₀² = 64 s⁻² und δ² = 9,0 s⁻² folgt ω_d = √55 s⁻¹ ≈ 7,42 s⁻¹. Die gedämpfte Schwingung ist etwas langsamer als die ungedämpfte.',
    fw: 'Setzt man den Ansatz in die Bewegungsgleichung m·s̈ + b·ṡ + D·s = 0 ein, ergibt sich ω_d² = ω₀² − δ² mit δ = b/(2m). Je stärker die Dämpfung, desto kleiner wird die Kreisfrequenz.',
  }),
  val({
    key: 'daempf-val-dekrement',
    q: 'Bei einem gedämpften Schwinger mit der Periodendauer 0,50 s ist die Amplitude nach jeder Periode nur noch das 0,75-fache der Amplitude eine Periode zuvor. Berechne die Abklingkonstante δ der Hüllkurve ŝ₀·e^(−δ·t). Gib sie in s⁻¹ an.',
    value: 0.5754,
    unit: 's⁻¹',
    why: 'Nach einer Periode T gilt e^(−δ·T) = 0,75. Daraus folgt δ·T = ln(1/0,75) = 0,2877, also δ = 0,2877/0,50 s ≈ 0,575 s⁻¹. Der Wert Λ = δ·T heißt logarithmisches Dekrement.',
    fw: 'Die Hüllkurve ŝ(t) = ŝ₀·e^(−δ·t) nimmt in der Zeit T um den Faktor e^(−δ·T) ab. Den Exponenten erhält man mit dem natürlichen Logarithmus.',
  }),
  mc({
    key: 'daempf-mc-energie',
    q: 'Die Amplitude einer gedämpften Schwingung sinkt auf ein Drittel ihres Anfangswerts. Wie ändert sich dabei die Schwingungsenergie?',
    right: 'Sie sinkt auf ein Neuntel, denn die Energie ist dem Quadrat der Amplitude proportional.',
    wrong: [
      'Sie sinkt auf ein Drittel, denn Energie und Amplitude sind einander proportional.',
      'Sie sinkt auf zwei Drittel, denn ein Drittel der Amplitude ist verloren gegangen.',
      'Sie bleibt gleich, denn die Energie wird nur in andere Energieformen umgewandelt.',
    ],
    why: 'Die Energie eines Schwingers ist E = ½·D·ŝ² und damit proportional zum Quadrat der Amplitude. Ein Drittel der Amplitude ergibt (1/3)² = 1/9 der Energie. Der Rest wurde durch Reibung in Wärme umgewandelt.',
    fw: 'Für die Schwingungsenergie eines Federpendels mit der Amplitude ŝ gilt E = ½·D·ŝ². Bei Dämpfung wird Schwingungsenergie durch Reibung in andere Energieformen umgewandelt.',
  }),
  mc({
    key: 'daempf-mc-tau',
    q: 'Bei einer gedämpften Schwingung gilt ŝ(t) = ŝ₀·e^(−δ·t). Auf welchen Bruchteil ihres Anfangswerts ist die Amplitude nach der Abklingzeit τ = 1/δ gesunken?',
    right: 'Auf etwa 37 % (den e-ten Teil).',
    wrong: ['Auf genau 50 %.', 'Auf etwa 63 %.', 'Auf etwa 14 % (den e²-ten Teil).'],
    why: 'Für t = τ = 1/δ ist der Exponent −1 und e⁻¹ ≈ 0,368. Die Halbierung erfolgt dagegen schon nach t = ln 2/δ ≈ 0,69·τ. 63 % ist der Anteil, um den die Amplitude abgenommen hat, nicht der Rest.',
    fw: 'Die Abklingzeit ist der Kehrwert der Abklingkonstanten, τ = 1/δ. Die Eulersche Zahl ist e ≈ 2,718.',
  }),
  mc({
    key: 'daempf-mc-kriech',
    q: 'Ein Schwinger ist so stark gedämpft, dass δ > ω₀ gilt (Kriechfall). Wie verhält er sich, wenn man ihn auslenkt und loslässt?',
    right: 'Er kehrt ohne Überschwingen langsam in die Ruhelage zurück.',
    wrong: [
      'Er schwingt mit sehr kleiner Amplitude und hoher Frequenz weiter.',
      'Er bleibt an der ausgelenkten Stelle stehen.',
      'Er schwingt einmal durch die Ruhelage und bleibt dann stehen.',
    ],
    why: 'Bei δ > ω₀ gibt es keine periodische Lösung mehr: Die Rückstellkraft reicht nicht aus, um die Reibung zu überwinden und über die Ruhelage hinauszuschwingen. Die Auslenkung nimmt langsam und monoton ab. Beim Grenzfall δ = ω₀ ist die Rückkehr am schnellsten.',
    fw: 'Das Verhältnis der Abklingkonstanten δ zur Kreisfrequenz ω₀ der ungedämpften Schwingung bestimmt den Bewegungstyp. Der Ansatz mit Kosinusfaktor setzt δ < ω₀ voraus.',
  }),
  mc({
    key: 'daempf-mc-reibung',
    q: 'Welche Reibungskraft führt bei einer Schwingung zu einer exponentiell abnehmenden Amplitude?',
    right: 'Eine Kraft proportional zur Geschwindigkeit, F = −b·v, wie bei langsamer Bewegung in Öl.',
    wrong: [
      'Eine konstante Kraft entgegen der Bewegungsrichtung, wie bei trockener Gleitreibung.',
      'Eine Kraft proportional zur Auslenkung, F = −D·s.',
      'Eine Kraft proportional zum Quadrat der Geschwindigkeit, F = −c·v², wie bei schneller Bewegung in Luft.',
    ],
    why: 'Bei F = −b·v ist die Energieabgabe je Zeit proportional zur Energie selbst, und die Amplitude nimmt um einen festen Faktor pro Zeitspanne ab. Eine konstante Gleitreibungskraft vermindert dagegen die Amplitude in jeder Periode um einen festen Betrag. Die Kraft −D·s ist die Rückstellkraft, nicht eine Dämpfung.',
    fw: 'Die Art der Reibungskraft bestimmt den Verlauf der Hüllkurve. Man unterscheidet Gleitreibung (F = µ·F_N), Reibung bei langsamer Bewegung in zähen Flüssigkeiten (F ∝ v) und Luftwiderstand bei schneller Bewegung (F ∝ v²).',
  }),
  click({
    key: 'daempf-click-huelle',
    q: 'Die Amplitude eines Schwingers sinkt exponentiell: Alle 2,0 s halbiert sie sich (Halbwertszeit 2,0 s). Zur Zeit t = 0 beträgt sie 16 cm. Trage die Punkte der Hüllkurve ŝ(t) für t = 0, 2 s, 4 s, 6 s und 8 s ein. Waagerechte Achse x: Zeit t in s, senkrechte Achse y: Amplitude in cm.',
    points: [
      { x: 0, y: 16 },
      { x: 2, y: 8 },
      { x: 4, y: 4 },
      { x: 6, y: 2 },
      { x: 8, y: 1 },
    ],
    xRange: [0, 10],
    yRange: [0, 18],
    solution: 'Punkte (0 | 16), (2 | 8), (4 | 4), (6 | 2) und (8 | 1)',
    why: 'Bei jeder Halbwertszeit von 2,0 s halbiert sich die Amplitude: 16 cm → 8 cm → 4 cm → 2 cm → 1 cm. Die Punkte liegen auf der abfallenden Exponentialkurve ŝ(t) = 16 cm · 2^(−t/2,0 s). Sie fällt anfangs steil und flacht dann ab.',
    fw: 'Bei exponentieller Abnahme ist der Zeitraum, in dem sich die Amplitude halbiert, immer gleich lang. Die Hüllkurve nähert sich der Zeitachse an, ohne sie zu erreichen.',
    instruction: 'Tippe nacheinander die fünf gesuchten Punkte im Koordinatensystem an:',
  }),
  draw({
    key: 'daempf-draw-gleitreibung',
    q: 'Ein Schwinger (Periodendauer 2,0 s) wird durch trockene Gleitreibung gebremst. Seine Maximalauslenkung nimmt in jeder Periode um 4,0 cm ab, anfangs beträgt sie 20 cm. Zeichne die Hüllkurve ŝ(t) durch die aufeinanderfolgenden Maxima als eine Strecke, die bei t = 0 beginnt und bei gleichbleibender Abnahme die Zeitachse (Maximalauslenkung 0) erreicht. Waagerechte Achse x: Zeit t in s, senkrechte Achse y: Maximalauslenkung in cm.',
    scene: sceneOf([0, 12], [0, 22], [{ id: 'sol-1', kind: 'segment', x1: 0, y1: 20, x2: 10, y2: 0 }]),
    tools: ['select', 'segment', 'delete'],
    solution: 'Strecke von (0 | 20) nach (10 | 0)',
    why: 'Die Maxima liegen im Abstand einer Periode (2,0 s) und werden jeweils um 4,0 cm kleiner: 20, 16, 12, 8, 4, 0 cm bei t = 0, 2, 4, 6, 8, 10 s. Sie liegen auf einer Geraden, die Hüllkurve ist also linear fallend und erreicht bei t = 10 s den Wert 0. (In der Praxis bleibt der Körper schon etwas früher stehen, sobald die Rückstellkraft die Haftreibung nicht mehr überwindet.)',
    fw: 'Eine konstante Reibungskraft F_R verrichtet auf dem Weg s die Reibungsarbeit W = F_R·s. Die Maximalauslenkung ändert sich in jeder Periode um einen festen Betrag.',
    instruction: 'Wähle das Werkzeug „Strecke“ und zeichne die Hüllkurve:',
  }),
  ms({
    key: 'daempf-ms-aussagen',
    q: 'Eine schwach gedämpfte Schwingung folgt s(t) = ŝ₀·e^(−δ·t)·cos(ω_d·t). Welche Aussagen sind richtig?',
    right: [
      'Die Hüllkurve ŝ₀·e^(−δ·t) nimmt in gleichen Zeitabständen um denselben Faktor ab.',
      'Aufeinanderfolgende Nulldurchgänge liegen im gleichen zeitlichen Abstand T_d/2.',
      'Die Kreisfrequenz ω_d ist kleiner als die der ungedämpften Schwingung.',
    ],
    wrong: [
      'Die Hüllkurve ist eine fallende Gerade.',
      'Die Periodendauer wird mit der Zeit immer kürzer.',
      'Die Gesamtenergie bleibt erhalten, nur die Amplitude sinkt.',
    ],
    why: 'Der Kosinusfaktor hat die feste Kreisfrequenz ω_d, deshalb sind die Nulldurchgänge gleichmäßig verteilt. Mit ω_d² = ω₀² − δ² gilt ω_d < ω₀. Die Exponentialfunktion verkleinert die Amplitude in gleichen Zeitabständen um denselben Faktor. Die Energie sinkt mit dem Quadrat der Amplitude.',
    fw: 'Der Ansatz löst die Bewegungsgleichung m·s̈ + b·ṡ + D·s = 0 mit δ = b/(2m) und ω_d² = ω₀² − δ². Die Energie eines Schwingers ist E ∝ ŝ².',
  }),
  pm({
    key: 'daempf-pm-faelle',
    q: 'Ordne jedem Dämpfungsfall (Abklingkonstante δ, ungedämpfte Kreisfrequenz ω₀) sein Verhalten nach dem Auslenken zu.',
    pairs: [
      ['δ = 0 (keine Dämpfung)', 'Dauerhafte Schwingung mit konstanter Amplitude'],
      ['0 < δ < ω₀ (schwache Dämpfung)', 'Schwingung mit exponentiell abnehmender Amplitude'],
      ['δ = ω₀ (aperiodischer Grenzfall)', 'Schnellste Rückkehr zur Ruhelage ohne Überschwingen'],
      ['δ > ω₀ (Kriechfall)', 'Langsame Rückkehr zur Ruhelage ohne Überschwingen'],
    ],
    why: 'Ohne Dämpfung bleibt die Amplitude konstant. Bei schwacher Dämpfung klingt die Schwingung exponentiell ab. Im aperiodischen Grenzfall kehrt der Schwinger am schnellsten ohne Überschwingen zurück, bei noch stärkerer Dämpfung (Kriechfall) geschieht das langsamer.',
    fw: 'Das Verhältnis von δ zu ω₀ entscheidet, ob eine Schwingung zustande kommt. Der aperiodische Grenzfall wird bei Messgeräten und Türschließern angestrebt.',
  }),
  ce({
    key: 'daempf-ce-aenderung',
    q: 'Für das Federpendel mit Flüssigkeitsreibung gilt δ = b/(2·m) und τ = 1/δ. Ordne jeder Änderung die Folge zu.',
    pairs: [
      ['Die Reibungskonstante b wird vergrößert (m und D gleich).', 'Die Abklingkonstante δ wächst, die Amplitude sinkt schneller.'],
      ['Die Masse m wird vergrößert (b und D gleich).', 'Die Abklingkonstante δ sinkt, die Schwingung klingt langsamer ab.'],
      ['Die Dämpfung wird so weit gesteigert, dass δ größer als ω₀ wird.', 'Die Bewegung geht in eine Kriechbewegung ohne Überschwingen über.'],
      ['Die Abklingzeit τ soll bei gleicher Masse verdoppelt werden.', 'Die Reibungskonstante b muss halbiert werden.'],
    ],
    why: 'Aus δ = b/(2m) folgt: Größeres b erhöht δ, größeres m senkt δ. Die Abklingzeit τ = 2m/b ist umgekehrt proportional zu b: Eine doppelte Abklingzeit verlangt halbes b. Überschreitet δ den Wert ω₀, entfällt das Überschwingen.',
    fw: 'Die Abklingkonstante wächst mit der Reibungskonstante und sinkt mit der Masse. Ihr Kehrwert ist die Abklingzeit.',
    leftTitle: 'Änderung',
    rightTitle: 'Folge',
  }),
  srt({
    key: 'daempf-sort-tau',
    q: 'Vier Schwinger haben die angegebenen Abklingkonstanten δ. Ordne sie nach der Abklingzeit τ, beginnend mit der kürzesten.',
    inOrder: ['δ = 2,0 s⁻¹', 'δ = 0,80 s⁻¹', 'δ = 0,20 s⁻¹', 'δ = 0,050 s⁻¹'],
    why: 'Die Abklingzeit ist der Kehrwert von δ: 0,50 s, 1,25 s, 5,0 s und 20 s. Je stärker die Dämpfung, desto kürzer klingt die Schwingung ab.',
    fw: 'Die Abklingzeit ist der Kehrwert der Abklingkonstanten: τ = 1/δ. Die Einheit von δ ist 1/s.',
  }),
  ms({
    key: 'daempf-ms-stossdaempfer',
    q: 'Ein Auto fährt über ein Schlagloch; der Aufbau schwingt auf den Federn nach. Welche Aussagen über den Einfluss der Stoßdämpfer sind richtig?',
    right: [
      'Mit verschlissenem Stoßdämpfer ist die Abklingkonstante kleiner, der Aufbau schwingt öfter nach.',
      'Ein neuer Stoßdämpfer wandelt Schwingungsenergie des Aufbaus in Wärme um.',
      'Die Frequenz des Nachschwingens ändert sich durch schwache Dämpfung nur wenig.',
    ],
    wrong: [
      'Der Stoßdämpfer erhöht die Federkonstante, damit der Aufbau schneller schwingt.',
      'Ein stärkerer Stoßdämpfer verlängert die Abklingzeit.',
      'Stoßdämpfer verhindern, dass die Feder überhaupt Energie speichert.',
    ],
    why: 'Der Dämpfer erzeugt eine zur Geschwindigkeit proportionale Reibungskraft F = −b·v und verwandelt Schwingungsenergie in Wärme. Größeres b bedeutet größeres δ und kürzere Abklingzeit τ = 1/δ. Bei schwacher Dämpfung gilt ω_d² = ω₀² − δ² ≈ ω₀². Die Feder speichert weiterhin Energie, die Federkonstante bleibt unverändert.',
    fw: 'Ein Stoßdämpfer wirkt als Reibung mit F = −b·v. Für die Abklingkonstante gilt δ = b/(2m), für die Kreisfrequenz der Nachschwingung ω_d² = ω₀² − δ².',
  }),
  ce({
    key: 'daempf-ce-messgeraet',
    q: 'Ein Zeigermessinstrument ist wie ein Federschwinger mit Dämpfung aufgebaut (Zeiger = träge Masse, Spiralfeder, Wirbelstrombremse). Ordne jeder Einstellung der Dämpfung das Verhalten des Zeigers nach dem Einschalten der Messgröße zu.',
    pairs: [
      ['Die Bremse ist zu schwach eingestellt.', 'Der Zeiger schwingt mehrfach um den Messwert, bevor er zur Ruhe kommt.'],
      ['Die Bremse ist genau so eingestellt, dass δ gleich ω₀ ist.', 'Der Zeiger erreicht den Messwert am schnellsten, ohne ihn zu überschreiten.'],
      ['Die Bremse ist zu stark eingestellt.', 'Der Zeiger nähert sich dem Messwert langsam, ohne ihn zu überschreiten.'],
      ['Die Wirbelstrombremse wird abgeschaltet.', 'Der Zeiger schwingt nur noch durch die geringe Luft- und Lagerreibung gedämpft.'],
    ],
    why: 'Bei schwacher Dämpfung (δ < ω₀) schwingt der Zeiger nach. Im aperiodischen Grenzfall (δ = ω₀) kommt er am schnellsten ohne Überschwingen zur Ruhe. Bei zu starker Dämpfung (δ > ω₀, Kriechfall) dauert das Einstellen länger. Ohne Bremse bleibt nur die schwache Restreibung.',
    fw: 'Das Verhältnis von Abklingkonstante δ und ungedämpfter Kreisfrequenz ω₀ entscheidet über den Bewegungstyp. Die Wirbelstrombremse wirkt als Dämpfung, die der Geschwindigkeit des Zeigers proportional ist.',
    leftTitle: 'Dämpfung',
    rightTitle: 'Verhalten',
  }),
)

// ─── ph-j12lk-lb1-erzwungene: Erreger, Phase, Amplitudenverhalten ──────────────

const erzwungene: Topic['generate'] = mixedVariants(
  val({
    key: 'erz-val-oberhalb',
    q: 'Ein Schwinger mit der Federkonstanten 80 N/m (Dämpfung vernachlässigbar) wird von einer periodischen Kraft mit der Amplitude 0,60 N angeregt. Die Erregerfrequenz ist doppelt so groß wie die Eigenfrequenz des Schwingers. Berechne die Amplitude der stationären erzwungenen Schwingung. Gib sie in mm an.',
    value: 2.5,
    unit: 'mm',
    why: 'Mit F₀/D = 0,60 N / 80 N/m = 7,5 mm und η = f_err/f₀ = 2 ist Â = (F₀/D)/|1 − η²| = 7,5 mm / |1 − 4| = 7,5 mm / 3 = 2,5 mm. Der Schwinger schwingt dabei gegenphasig zum Erreger.',
    fw: 'Für einen schwach gedämpften Schwinger gilt abseits der Resonanz näherungsweise Â = (F₀/D)/|1 − η²| mit η = f_err/f₀. Der Faktor F₀/D ist die Auslenkung bei statischer Kraft F₀.',
  }),
  val({
    key: 'erz-val-unterhalb',
    q: 'Ein Schwinger mit der Federkonstanten 120 N/m (Dämpfung vernachlässigbar) wird von einer periodischen Kraft mit der Amplitude 0,90 N angeregt. Die Erregerfrequenz ist halb so groß wie die Eigenfrequenz. Berechne die Amplitude der stationären erzwungenen Schwingung. Gib sie in mm an.',
    value: 10,
    unit: 'mm',
    why: 'Mit F₀/D = 0,90 N / 120 N/m = 7,5 mm und η = 0,5 ist Â = (F₀/D)/|1 − η²| = 7,5 mm / (1 − 0,25) = 7,5 mm / 0,75 = 10 mm. Die Amplitude ist größer als die statische Auslenkung von 7,5 mm, aber noch weit von der Resonanzüberhöhung entfernt.',
    fw: 'Für einen schwach gedämpften Schwinger gilt abseits der Resonanz näherungsweise Â = (F₀/D)/|1 − η²| mit η = f_err/f₀. Unterhalb der Eigenfrequenz schwingt der Körper in Phase mit dem Erreger.',
  }),
  val({
    key: 'erz-val-gegenphase',
    q: 'Ein Schwinger wird mit der Erregerfrequenz 4,0 Hz angetrieben, die weit über seiner Eigenfrequenz liegt; er schwingt dann (näherungsweise) genau gegenphasig zum Erreger. Zur Zeit t = 0 steht der Erreger im oberen Umkehrpunkt. Nach welcher Zeit steht auch der Schwinger zum ersten Mal im oberen Umkehrpunkt? Gib sie in ms an.',
    value: 125,
    unit: 'ms',
    why: 'Die Periodendauer ist T = 1/4,0 Hz = 250 ms. Gegenphasig bedeutet Phasenverschiebung π, also eine halbe Periode. Der Schwinger steht im oberen Umkehrpunkt, wenn der Erreger im unteren steht, also nach T/2 = 125 ms.',
    fw: 'Eine Phasenverschiebung von π entspricht einer zeitlichen Verschiebung um eine halbe Periodendauer. Gegenphasig heißt: Wenn der eine Schwinger im oberen Umkehrpunkt ist, ist der andere im unteren.',
  }),
  val({
    key: 'erz-val-eta',
    q: 'Die Trommel einer Wäscheschleuder ist auf Federn gelagert, die zusammen mit der Trommel eine Eigenfrequenz von 6,0 Hz ergeben. Beim Schleudern dreht sich die Trommel mit 1200 Umdrehungen pro Minute und erregt das System durch ihre Unwucht mit der Drehfrequenz. Berechne das Verhältnis f_err/f₀ von Erreger- zu Eigenfrequenz.',
    value: 3.333,
    unit: '',
    eps: 0.05,
    why: 'Die Drehfrequenz beträgt 1200/60 s = 20 Hz. Damit ist f_err/f₀ = 20 Hz / 6,0 Hz ≈ 3,33. Die Erregerfrequenz liegt weit oberhalb der Eigenfrequenz; das System schwingt gegenphasig mit kleiner Amplitude.',
    fw: 'Bei einer Unwucht erregt die Drehfrequenz das System. Das Verhältnis η = f_err/f₀ entscheidet, in welchem Bereich der Resonanzkurve der Schwinger arbeitet.',
  }),
  bar({
    key: 'erz-bar-eta',
    q: 'Ein Schwinger hat die statische Auslenkung F₀/D = 16 mm (Dämpfung vernachlässigbar). Baue das Säulendiagramm der Amplitude der stationären erzwungenen Schwingung für die vier Frequenzverhältnisse η = f_err/f₀.',
    categories: ['η = 0', 'η = √3', 'η = √5', 'η = 3'],
    data: [16, 8, 4, 2],
    yMax: 16,
    step: 1,
    yLabel: 'Amplitude in mm',
    solution: 'η = 0: 16 mm; η = √3: 8 mm; η = √5: 4 mm; η = 3: 2 mm',
    why: 'Mit Â = (F₀/D)/|1 − η²| ergibt sich: η = 0 → 16 mm; η² = 3 → 16 mm / 2 = 8 mm; η² = 5 → 16 mm / 4 = 4 mm; η = 3 → η² = 9 → 16 mm / 8 = 2 mm. Oberhalb der Eigenfrequenz nimmt die Amplitude mit wachsendem η rasch ab.',
    fw: 'Für schwache Dämpfung gilt abseits der Resonanz Â = (F₀/D)/|1 − η²| mit η = f_err/f₀. Bei η = 0 ist die Amplitude gleich der statischen Auslenkung F₀/D.',
  }),
  draw({
    key: 'erz-draw-phase',
    q: 'Ein Schwinger mit der Eigenfrequenz 4 Hz wird mit veränderlicher Erregerfrequenz angetrieben. Zeichne für den Grenzfall verschwindender Dämpfung die Phasenverschiebung des Schwingers gegenüber dem Erreger (Hinterherhinken) als zwei waagerechte Strecken: eine für Erregerfrequenzen unterhalb, eine für Erregerfrequenzen oberhalb der Eigenfrequenz. Waagerechte Achse x: Erregerfrequenz in Hz (0 bis 8), senkrechte Achse y: Phasenverschiebung in Einheiten von π/2 (y = 1 bedeutet π/2).',
    scene: sceneOf([0, 8], [0, 3], [
      { id: 'sol-1', kind: 'segment', x1: 0, y1: 0, x2: 4, y2: 0 },
      { id: 'sol-2', kind: 'segment', x1: 4, y1: 2, x2: 8, y2: 2 },
    ]),
    tools: ['select', 'segment', 'delete'],
    solution: 'Strecken (0 | 0) → (4 | 0) und (4 | 2) → (8 | 2)',
    why: 'Unterhalb der Eigenfrequenz schwingt der Körper in Phase mit dem Erreger (Phasenverschiebung 0, y = 0). Oberhalb der Eigenfrequenz ist er gegenphasig (π, y = 2). Bei endlicher Dämpfung wird der Sprung zu einem stetigen Anstieg, der bei f₀ den Wert π/2 (y = 1) durchläuft.',
    fw: 'Die Phasenverschiebung φ gibt an, um welchen Winkel (Bruchteil von 2π) die Schwingung des Schwingers gegenüber der des Erregers verzögert ist. Sie liegt zwischen 0 und π.',
    instruction: 'Wähle das Werkzeug „Strecke“ und zeichne die beiden Abschnitte:',
  }),
  ms({
    key: 'erz-ms-stationaer',
    q: 'Welche Aussagen zur erzwungenen Schwingung im eingeschwungenen (stationären) Zustand sind richtig?',
    right: [
      'Die Amplitude ist zeitlich konstant, solange Erregerkraft und Erregerfrequenz konstant sind.',
      'Die Amplitude ist proportional zur Amplitude der Erregerkraft.',
      'Die Phasenverschiebung zwischen Schwinger und Erreger ist zeitlich konstant.',
    ],
    wrong: [
      'Die Amplitude wächst mit der Zeit immer weiter an.',
      'Die Amplitude hängt nicht von der Erregerfrequenz ab.',
      'Die Phasenverschiebung wächst in jeder Periode um einen festen Betrag.',
    ],
    why: 'Im eingeschwungenen Zustand ist die Bewegung stationär: Amplitude und Phasenverschiebung sind konstant. Die Bewegungsgleichung ist linear, daher ist die Amplitude der Kraftamplitude proportional. Sie hängt aber stark von der Erregerfrequenz ab (Resonanzkurve).',
    fw: 'Die Bewegungsgleichung des erzwungen schwingenden Systems lautet m·ÿ + b·ẏ + D·y = F₀·cos(ω_err·t). Im stationären Zustand sind die Einschwingvorgänge abgeklungen.',
  }),
  pm({
    key: 'erz-pm-phase',
    q: 'Ordne jeder Erregerfrequenz die Phasenverschiebung des stationär schwingenden Schwingers gegenüber dem Erreger zu.',
    pairs: [
      ['Erregerfrequenz weit unterhalb der Eigenfrequenz', 'Phasenverschiebung nahe 0: Der Schwinger folgt gleichphasig.'],
      ['Erregerfrequenz gleich der Eigenfrequenz', 'Phasenverschiebung π/2: Der Schwinger hinkt eine Viertelperiode hinterher.'],
      ['Erregerfrequenz weit oberhalb der Eigenfrequenz', 'Phasenverschiebung nahe π: Der Schwinger schwingt gegenphasig.'],
      ['Erregerkraft konstant (Frequenz null)', 'Konstante Auslenkung F₀/D ohne Schwingung.'],
    ],
    why: 'Bei tiefen Frequenzen folgt der Schwinger der Kraft wie bei einer statischen Kraft. Bei der Eigenfrequenz beträgt die Verschiebung π/2, bei hohen Frequenzen überwiegt die Trägheit, und er schwingt gegenphasig. Eine konstante Kraft führt zu einer konstanten Auslenkung.',
    fw: 'Die Phasenverschiebung φ ist der Winkel, um den die Schwingung des Schwingers gegenüber der des Erregers verzögert ist. Er wird als Bruchteil von 2π angegeben.',
  }),
  ce({
    key: 'erz-ce-folgen',
    q: 'Ordne jeder Änderung an einem erzwungen schwingenden System die Folge zu.',
    pairs: [
      ['Der Erreger wird abgeschaltet.', 'Der Schwinger klingt mit seiner (gedämpften) Eigenfrequenz ab.'],
      ['Die Kraftamplitude des Erregers wird verdoppelt (Frequenz gleich).', 'Die stationäre Amplitude verdoppelt sich, die Frequenz bleibt die des Erregers.'],
      ['Die Erregerfrequenz wird weit oberhalb von f₀ nochmals verdoppelt.', 'Die Amplitude sinkt auf etwa ein Viertel.'],
      ['Die Erregerfrequenz wird weit unterhalb von f₀ halbiert.', 'Die Amplitude bleibt nahezu gleich der statischen Auslenkung F₀/D.'],
    ],
    why: 'Ohne Erreger bleibt nur die gedämpfte Eigenschwingung. Im linearen System ist die Amplitude proportional zur Kraftamplitude. Weit oberhalb von f₀ gilt Â ∝ 1/η², verdoppeltes η bedeutet also ein Viertel der Amplitude. Weit unterhalb von f₀ folgt der Schwinger quasi-statisch, Â ≈ F₀/D.',
    fw: 'Für einen schwach gedämpften Schwinger gilt abseits der Resonanz näherungsweise Â = (F₀/D)/|1 − η²| mit η = f_err/f₀. Ohne Erreger gilt die Bewegungsgleichung m·ÿ + b·ẏ + D·y = 0.',
    leftTitle: 'Änderung',
    rightTitle: 'Folge',
  }),
  srt({
    key: 'erz-sort-amplitude',
    q: 'Ein schwach gedämpfter Schwinger mit der Eigenfrequenz 10 Hz wird mit konstanter Kraftamplitude bei vier verschiedenen Erregerfrequenzen betrieben. Ordne die Frequenzen nach der stationären Amplitude, beginnend mit der kleinsten.',
    inOrder: ['20 Hz', '5 Hz', '12 Hz', '9,5 Hz'],
    why: 'Maßgebend ist das Frequenzverhältnis η. Bei 20 Hz (η = 2) ist Â ≈ F₀/D · 1/3, bei 5 Hz (η = 0,5) ≈ F₀/D · 1,33, bei 12 Hz (η = 1,2) ≈ F₀/D · 2,3. Bei 9,5 Hz (η = 0,95) liegt der Erreger direkt neben der Resonanz, die Amplitude ist am größten.',
    fw: 'Für einen schwach gedämpften Schwinger gilt Â = (F₀/D)/|1 − η²| mit η = f_err/f₀. Die Dämpfung ist so schwach, dass dieser Ausdruck auch in der Nähe der Eigenfrequenz die Reihenfolge richtig wiedergibt.',
  }),
  mc({
    key: 'erz-mc-einschwing',
    q: 'Nach dem Einschalten eines Erregers schwingt ein Schwinger zunächst unregelmäßig, später gleichmäßig mit konstanter Amplitude. Wie erklärt man das?',
    right: 'Anfangs überlagern sich Eigenschwingung und erzwungene Schwingung; die Eigenschwingung klingt ab.',
    wrong: [
      'Die Dämpfung des Schwingers verschwindet kurz nach dem Einschalten des Erregers.',
      'Der Erreger muss erst die Eigenfrequenz des Schwingers annehmen, bevor er antreibt.',
      'Die Eigenfrequenz des Schwingers ändert sich vorübergehend durch den Erreger.',
    ],
    why: 'Die Bewegung setzt sich aus der Eigenschwingung (mit abklingender Amplitude) und der erzwungenen Schwingung (mit Erregerfrequenz) zusammen. Nach dem Einschwingvorgang ist die Eigenschwingung durch die Dämpfung praktisch verschwunden, nur die erzwungene bleibt.',
    fw: 'Die Bewegungsgleichung m·ÿ + b·ẏ + D·y = F₀·cos(ω_err·t) ist linear. Summen von Lösungen der zugehörigen Gleichung ohne Erreger sind wieder Lösungen dieser Gleichung.',
  }),
  mc({
    key: 'erz-mc-tiefe-frequenz',
    q: 'Ein Schwinger wird mit einer Frequenz weit unterhalb seiner Eigenfrequenz erregt. Wie verhält er sich im stationären Zustand?',
    right: 'Er folgt dem Erreger nahezu gleichphasig mit einer Amplitude von etwa F₀/D.',
    wrong: [
      'Er schwingt gegenphasig zum Erreger mit sehr kleiner Amplitude.',
      'Er schwingt mit seiner Eigenfrequenz weiter, unabhängig vom Erreger.',
      'Er hinkt dem Erreger eine Viertelperiode hinterher mit der größten Amplitude.',
    ],
    why: 'Bei langsamer Erregung folgt das System der Kraft quasi-statisch: Die Auslenkung ist F(t)/D, in Phase mit der Kraft. Trägheit und Dämpfung spielen kaum eine Rolle. Die Phase π/2 und die größte Amplitude treten bei der Eigenfrequenz auf.',
    fw: 'Eine statische Kraft F₀ dehnt eine Feder der Federkonstanten D um F₀/D. Für den erzwungen schwingenden Schwinger gilt m·ÿ + b·ẏ + D·y = F₀·cos(ω_err·t).',
  }),
  mc({
    key: 'erz-mc-nachhinken',
    q: 'Wie ist die Phase eines stationär erzwungen schwingenden Schwingers im Vergleich zur Phase des Erregers?',
    right: 'Sie hinkt der des Erregers nach, und zwar um einen Wert zwischen 0 und π.',
    wrong: [
      'Sie eilt der des Erregers voraus, und zwar um bis zu π.',
      'Sie ist unabhängig von der Erregerfrequenz stets gleich.',
      'Sie wächst mit der Zeit immer weiter an, je länger der Erreger arbeitet.',
    ],
    why: 'Der Schwinger folgt dem Erreger mit einer Verzögerung, die von der Frequenz abhängt: von 0 bei tiefen Frequenzen über π/2 bei der Eigenfrequenz bis π bei hohen Frequenzen. Im stationären Zustand ist die Verschiebung konstant.',
    fw: 'Die Phasenverschiebung φ ist der Winkel, um den die Schwingung des Schwingers gegenüber der des Erregers verzögert oder vorverlegt ist. Er wird als Bruchteil von 2π angegeben.',
  }),
  mc({
    key: 'erz-mc-frequenz',
    q: 'Welche Frequenz hat die erzwungene Schwingung im stationären Zustand?',
    right: 'Die Frequenz des Erregers; die Eigenfrequenz beeinflusst nur Amplitude und Phase.',
    wrong: [
      'Die Eigenfrequenz des Schwingers; der Erreger legt nur die Amplitude fest.',
      'Das arithmetische Mittel aus Erreger- und Eigenfrequenz.',
      'Die Differenz aus Erreger- und Eigenfrequenz.',
    ],
    why: 'Im stationären Zustand wird dem Schwinger die Frequenz des Erregers aufgezwungen. Die Eigenfrequenz geht nur über das Frequenzverhältnis in Amplitude und Phase ein. Das Mittel und die Differenz der Frequenzen treten nur bei Schwebungen auf, also im Einschwingvorgang.',
    fw: 'Der Erreger übt die Kraft F(t) = F₀·cos(ω_err·t) aus, der Schwinger hat die Eigenfrequenz f₀ = (1/2π)·√(D/m). Im stationären Zustand sind Einschwingvorgänge abgeklungen.',
  }),
  ms({
    key: 'erz-ms-messung',
    q: 'Eine Resonanzkurve (Amplitude des Schwingers in Abhängigkeit von der Erregerfrequenz) soll gemessen werden. Welche Vorgehensweisen sind sinnvoll?',
    right: [
      'Die Kraftamplitude des Erregers wird bei allen Frequenzen gleich gehalten.',
      'Nach jeder Änderung der Erregerfrequenz wartet man, bis der Einschwingvorgang abgeklungen ist.',
      'In der Nähe der Eigenfrequenz wählt man kleinere Frequenzschritte.',
    ],
    wrong: [
      'Man liest die Amplitude sofort nach dem Einschalten des Erregers ab, weil sie dann am größten ist.',
      'Man ändert Frequenz und Kraftamplitude gleichzeitig, um schneller zu messen.',
      'Man misst nur bei der Eigenfrequenz, weil nur dort die Amplitude von Bedeutung ist.',
    ],
    why: 'Vergleichbar sind die Amplituden nur bei gleicher Kraftamplitude. Erst im stationären Zustand ist die Amplitude konstant; dazu muss die Eigenschwingung abgeklungen sein. Nahe f₀ ändert sich die Amplitude stark mit der Frequenz, deshalb braucht man dort eine feine Abstufung.',
    fw: 'Die stationäre Amplitude hängt von der Kraftamplitude F₀, der Erregerfrequenz, der Eigenfrequenz und der Dämpfung ab. Nach dem Einschalten oder Ändern des Erregers klingt die Eigenschwingung mit der Abklingzeit τ = 1/δ ab.',
  }),
  ms({
    key: 'erz-ms-seismograf',
    q: 'Bei einem Seismografen hängt eine schwere Masse an einer weichen Feder in einem Gehäuse, das fest mit dem Boden verbunden ist. Die Eigenfrequenz f₀ des Federpendels ist viel kleiner als die Frequenz f_err der Bodenschwingung. Welche Aussagen sind richtig?',
    right: [
      'Die Masse bleibt im Raum nahezu in Ruhe, das Gehäuse bewegt sich relativ zu ihr.',
      'Die Bewegung des Gehäuses gegenüber der Masse bildet die Bodenbewegung ab.',
      'Die Eigenfrequenz sollte klein gegenüber den Erdbebenfrequenzen sein (weiche Feder, große Masse).',
    ],
    wrong: [
      'Die Masse schwingt mit großer Amplitude, weil f_err in der Nähe der Resonanz liegt.',
      'Die Masse bewegt sich stets zusammen mit dem Boden.',
      'Je steifer die Feder, desto besser werden hohe Erregerfrequenzen abgebildet.',
    ],
    why: 'Für f_err ≫ f₀ liegt der Erreger weit oberhalb der Eigenfrequenz: Die Masse kommt wegen ihrer Trägheit der schnellen Bewegung nicht nach und bleibt fast in Ruhe. Die Relativbewegung zum Gehäuse zeigt dann die Bodenbewegung. Deshalb baut man den Schwinger mit kleiner Eigenfrequenz.',
    fw: 'Eine Masse an einer Feder hat die Eigenfrequenz f₀ = (1/2π)·√(D/m). Für das Frequenzverhältnis η = f_err/f₀ gilt abseits der Resonanz Â = (F₀/D)/|1 − η²|.',
  }),
  pm({
    key: 'erz-pm-erreger',
    q: 'Ordne jedem System den Erreger zu, der die erzwungene Schwingung antreibt.',
    pairs: [
      ['Trommel einer Wäscheschleuder mit Unwucht', 'Periodische Kraft mit der Drehfrequenz der Trommel'],
      ['Schaukel, die jemand regelmäßig anschiebt', 'Periodische Anstöße mit der Frequenz des Schiebens'],
      ['Schwingkreis eines Radioempfängers', 'Wechselspannung der Antenne mit der Frequenz des Senders'],
      ['Prüfling auf einem Schwingungsprüfstand', 'Hydraulikzylinder mit eingestellter Frequenz und Kraftamplitude'],
    ],
    why: 'Bei einer erzwungenen Schwingung wirkt ein äußerer Erreger mit eigener Frequenz: bei der Unwucht die Drehfrequenz, bei der Schaukel die Frequenz der Anstöße, beim Radio die Frequenz der empfangenen Welle, am Prüfstand die eingestellte Zylinderfrequenz.',
    fw: 'Ein Erreger gibt dem Schwinger von außen Kraft oder Spannung mit seiner eigenen Frequenz f_err vor. Die Eigenfrequenz f₀ des Schwingers legt diese Frequenz nicht fest.',
  }),
)

// ─── ph-j12lk-lb1-resonanz: Resonanzfall speziell ─────────────────────────────

const resonanz: Topic['generate'] = mixedVariants(
  val({
    key: 'res-val-zug',
    q: 'Ein Eisenbahnwagen hat auf seinen Federn eine Eigenfrequenz von 2,0 Hz. Die Schienen sind 12,5 m lang, jeder Schienenstoß regt den Wagen mit einem Stoß an. Bei welcher Geschwindigkeit regt die Folge der Stöße den Wagen in Resonanz an? Gib sie in km/h an.',
    value: 90,
    unit: 'km/h',
    why: 'Die Stoßfrequenz ist f = v/l. Resonanz tritt bei f = 2,0 Hz auf, also bei v = f·l = 2,0 s⁻¹ · 12,5 m = 25 m/s. Das entspricht 25 · 3,6 km/h = 90 km/h. Bei dieser Geschwindigkeit schaukelt sich der Wagen am stärksten auf.',
    fw: 'Eine periodische Störung mit dem räumlichen Abstand l und der Geschwindigkeit v hat die Frequenz f = v/l. Resonanz tritt auf, wenn diese Frequenz mit der Eigenfrequenz des Systems übereinstimmt.',
  }),
  val({
    key: 'res-val-tilger',
    q: 'In einem Hochhaus soll ein Schwingungstilger die Schwingung bei Wind dämpfen. Das Gebäude hat bei seiner Grundschwingung die Eigenfrequenz 0,25 Hz. Der Tilger besteht aus einer Masse von 400 t an Federn und wird auf die Eigenfrequenz des Gebäudes abgestimmt. Welche gesamte Federkonstante muss die Aufhängung haben? Gib sie in kN/m an.',
    value: 987,
    unit: 'kN/m',
    why: 'Gleiche Eigenfrequenz heißt ω = 2π·f = 2π · 0,25 s⁻¹ ≈ 1,571 s⁻¹. Aus ω² = D/m folgt D = m·ω² = 4,0·10⁵ kg · 2,467 s⁻² ≈ 9,87·10⁵ N/m ≈ 987 kN/m.',
    fw: 'Ein Tilger wird auf die Eigenfrequenz des zu beruhigenden Systems abgestimmt. Aus der Eigenfrequenz ω = √(D/m) folgt dazu die nötige Federkonstante.',
  }),
  val({
    key: 'res-val-guete',
    q: 'Die Resonanzkurve (Leistung) einer Stimmgabel mit der Eigenfrequenz 512 Hz hat bei halber Höhe die Breite Δf = 0,64 Hz. Berechne die Güte Q = f₀/Δf.',
    value: 800,
    unit: '',
    eps: 12,
    why: 'Die Güte ist das Verhältnis aus Resonanzfrequenz und Halbwertsbreite: Q = f₀/Δf = 512 Hz / 0,64 Hz = 800. Je schmaler die Resonanzspitze bei gegebener Frequenz, desto höher die Güte und desto geringer die Dämpfung.',
    fw: 'Die Güte Q eines Schwingers beschreibt die Schärfe der Resonanz. Sie ist umso größer, je schwächer die Dämpfung ist.',
  }),
  click({
    key: 'res-click-halbwert',
    q: 'Ein mechanischer Schwinger wird mit konstanter Erregeramplitude bei verschiedenen Frequenzen betrieben. Die Markierungen im Diagramm zeigen die aufgenommene Leistung P (waagerechte Achse x: Erregerfrequenz in Hz, senkrechte Achse y: Leistung in mW). Tippe die beiden Messpunkte an, bei denen die Leistung auf die Hälfte des Höchstwerts gesunken ist.',
    points: [
      { x: 9, y: 8 },
      { x: 11, y: 8 },
    ],
    xRange: [5, 15],
    yRange: [0, 18],
    markers: [
      { x: 6, y: 1 },
      { x: 7, y: 2 },
      { x: 8, y: 4 },
      { x: 9, y: 8 },
      { x: 10, y: 16 },
      { x: 11, y: 8 },
      { x: 12, y: 4 },
      { x: 13, y: 2 },
      { x: 14, y: 1 },
    ],
    solution: 'Die Punkte (9 | 8) und (11 | 8)',
    why: 'Der Höchstwert liegt bei 10 Hz mit 16 mW, die Hälfte ist 8 mW. Diese Leistung wird bei 9 Hz und 11 Hz erreicht. Die Halbwertsbreite beträgt also Δf = 2 Hz, die Güte Q = f₀/Δf = 10 Hz / 2 Hz = 5.',
    fw: 'Die Halbwertsbreite einer Resonanzkurve ist der Frequenzabstand der beiden Punkte, an denen die Leistung auf die Hälfte des Maximums gesunken ist. Sie legt zusammen mit der Resonanzfrequenz die Güte fest.',
    instruction: 'Tippe die beiden gesuchten Messpunkte im Koordinatensystem an:',
  }),
  nl({
    key: 'res-nl-ueberhoehung',
    q: 'Ein schwach gedämpfter Schwinger wird durch eine statische Kraft F₀ um 3,0 mm ausgelenkt. Wird er mit der Kraftamplitude F₀ genau in Resonanz angetrieben, ist die Amplitude etwa Q-mal so groß wie diese statische Auslenkung. Platziere auf der Längenachse (in mm) die Amplitude im Resonanzfall für die angegebenen Güten.',
    min: 0,
    max: 100,
    step: 25,
    snap: 5,
    items: [
      { id: 'a', label: 'Q = 5', value: 15 },
      { id: 'b', label: 'Q = 10', value: 30 },
      { id: 'c', label: 'Q = 20', value: 60 },
      { id: 'd', label: 'Q = 30', value: 90 },
    ],
    solution: 'Q = 5: 15 mm; Q = 10: 30 mm; Q = 20: 60 mm; Q = 30: 90 mm',
    why: 'Im Resonanzfall ist die Amplitude Â_res ≈ Q·Â_stat mit Â_stat = 3,0 mm. Das ergibt 5 · 3,0 mm = 15 mm, 10 · 3,0 mm = 30 mm, 20 · 3,0 mm = 60 mm und 30 · 3,0 mm = 90 mm.',
    fw: 'Die statische Auslenkung ist F₀/D. Die Güte Q = f₀/Δf misst die Schärfe der Resonanzkurve und wächst mit abnehmender Dämpfung.',
    instruction: 'Ziehe jede Marke an die Stelle der Zahlengeraden, die der Amplitude in mm entspricht.',
  }),
  srt({
    key: 'res-sort-guete',
    q: 'Vier Schwinger haben die angegebenen Resonanzfrequenzen f₀ und Halbwertsbreiten Δf. Ordne sie nach der Güte, beginnend mit der kleinsten.',
    inOrder: [
      'f₀ = 440 Hz, Δf = 110 Hz',
      'f₀ = 80 Hz, Δf = 16 Hz',
      'f₀ = 1,0 kHz, Δf = 20 Hz',
      'f₀ = 10 MHz, Δf = 1,0 kHz',
    ],
    why: 'Die Güte ist Q = f₀/Δf: 440/110 = 4, 80/16 = 5, 1000/20 = 50 und 10 000 kHz/1,0 kHz = 10 000. Ein Quarz erreicht solche hohen Güten, ein Schwinger mit starker Dämpfung dagegen nur Werte wie 4 oder 5.',
    fw: 'Die Güte eines Schwingers ist Q = f₀/Δf. Dabei sind f₀ die Resonanzfrequenz und Δf die Halbwertsbreite der Resonanzkurve.',
  }),
  mc({
    key: 'res-mc-tacoma',
    q: 'Die Tacoma-Narrows-Brücke (1940) schwang bei mäßigem Wind in Drehbewegungen auf und stürzte ein. In Lehrbüchern findet man oft die Deutung als Resonanz mit periodisch abgelösten Wirbeln. Welche Einordnung gilt nach Untersuchungen der Strömungs- und Schwingungsforschung als zutreffender?',
    right: 'Selbsterregte Drehschwingung (Flattern): Die Bewegung der Brücke steuerte selbst die Energiezufuhr aus dem Wind.',
    wrong: [
      'Klassische Resonanz: Die Wirbelablösung hatte genau die Eigenfrequenz der Drehschwingung der Brücke.',
      'Eine freie, ungedämpfte Schwingung nach einem einzigen starken Windstoß, ohne weitere Energiezufuhr.',
      'Erzwungene Schwingung durch den Verkehr, dessen Takt die Eigenfrequenz der Brücke traf.',
    ],
    why: 'Nach heutiger Einschätzung (etwa nach Billah und Scanlan, American Journal of Physics 1991) führte eine aeroelastische Rückkopplung zu einer selbsterregten Drehschwingung: Die Bewegung veränderte die Windkräfte so, dass sie der Brücke Energie zuführten. Die Frequenz der Wirbelablösung lag deutlich über der der Drehschwingung. Ein vom Schwinger unabhängiger Erreger mit fester Frequenz war daher nicht die Ursache.',
    fw: 'Bei einer Resonanz wirkt ein vom Schwinger unabhängiger Erreger mit eigener Frequenz. Bei einer Schwingung kann die Energiezufuhr auch von der Bewegung des Systems selbst abhängen.',
  }),
  mc({
    key: 'res-mc-tilger',
    q: 'Ein auf die Eigenfrequenz eines Hochhauses abgestimmter Schwingungstilger (Pendelmasse an Federn mit Dämpfern) verringert die Windschwingungen des Gebäudes. Wie wirkt er?',
    right: 'Er schwingt gegenphasig zum Gebäude und wandelt dessen Schwingungsenergie in seinen Dämpfern in Wärme um.',
    wrong: [
      'Er macht das Gebäude so schwer, dass es sich durch den Wind praktisch nicht mehr bewegt.',
      'Er schwingt gleichphasig mit dem Gebäude und verstärkt dadurch dessen Schwingung.',
      'Er verschiebt die Frequenz des Windes so weit, dass sie nicht mehr zum Gebäude passt.',
    ],
    why: 'Der abgestimmte Tilger gerät in Resonanz mit dem Gebäude und schwingt dabei gegenphasig, sodass seine Trägheitskraft der Bewegung entgegenwirkt. Seine Dämpfer wandeln die aufgenommene Energie in Wärme um. Die Windfrequenz lässt sich nicht beeinflussen.',
    fw: 'Ein Schwingungstilger ist ein zusätzlicher Schwinger mit Dämpfer, der an das Hauptsystem angekoppelt ist. Seine Eigenfrequenz wird auf die des Hauptsystems abgestimmt.',
  }),
  mc({
    key: 'res-mc-rotor',
    q: 'Eine Turbine hat eine Betriebsdrehzahl oberhalb ihrer kritischen Drehzahl (Resonanz). Warum fährt man sie beim Hochlauf zügig durch die kritische Drehzahl?',
    right: 'Die Amplitude wächst erst über mehrere Perioden an; bei schneller Durchfahrt erreicht sie keine gefährlichen Werte.',
    wrong: [
      'Bei der kritischen Drehzahl ist die Dämpfung null, nur hohe Beschleunigung kann sie überbrücken.',
      'Je schneller die Durchfahrt, desto größer wird die Dämpfung des Rotors während des Hochlaufs.',
      'Die Eigenfrequenz des Rotors sinkt durch schnelleres Drehen unter die Drehfrequenz des Rotors.',
    ],
    why: 'Die Resonanzüberhöhung baut sich über mehrere Perioden auf, weil dem Schwinger in jeder Periode nur begrenzte Energie zugeführt wird. Durchfährt man die Resonanzstelle schnell, endet die Erregung, bevor die große Amplitude erreicht ist. Dämpfung und Eigenfrequenz hängen nicht von der Hochlaufgeschwindigkeit ab.',
    fw: 'Beim Hochlauf steigt die Drehfrequenz stetig an und durchläuft dabei die Eigenfrequenz des Rotors. Die kritische Drehzahl ist die Drehzahl, bei der die Drehfrequenz gleich der Eigenfrequenz ist.',
  }),
  mc({
    key: 'res-mc-glas',
    q: 'Ein Sänger kann ein Weinglas mit einem lauten Ton zerspringen lassen. Welche Bedingung muss dafür erfüllt sein?',
    right: 'Die Tonfrequenz muss nahe der Eigenfrequenz des Glases liegen, bei ausreichend großem Schallpegel.',
    wrong: [
      'Die Tonfrequenz muss möglichst hoch sein, weil hohe Töne mehr Energie übertragen.',
      'Die Tonfrequenz muss genau doppelt so groß wie die Eigenfrequenz des Glases sein.',
      'Allein der Schallpegel entscheidet, die Tonhöhe spielt dabei keine Rolle.',
    ],
    why: 'Das Glas schwingt nur bei einer Erregerfrequenz nahe seiner Eigenfrequenz mit großer Amplitude. Weil Glas eine hohe Güte hat, ist die Resonanzspitze schmal und hoch, dann genügt schon ein lauter Ton, um die Festigkeit zu überschreiten. Abseits der Resonanz bleibt die Amplitude klein, auch bei hohem Schallpegel.',
    fw: 'Ein Wechselfeld der Schallwelle erregt das Glas zu Schwingungen. Die Amplitude einer erzwungenen Schwingung hängt von Erregerfrequenz, Eigenfrequenz und Dämpfung ab.',
  }),
  ms({
    key: 'res-ms-katastrophe',
    q: 'Welche Aussagen zur Resonanz und zur Resonanzkatastrophe sind richtig?',
    right: [
      'Im Resonanzfall wird dem Schwinger in jeder Periode Energie phasenrichtig zugeführt.',
      'Die Amplitude wächst, bis die je Periode zugeführte Energie den Verlusten durch Dämpfung entspricht.',
      'Ohne jede Dämpfung würde die Amplitude im Modell unbegrenzt anwachsen.',
    ],
    wrong: [
      'Eine Resonanzkatastrophe tritt nur bei sehr hohen Erregerfrequenzen auf.',
      'Für die Katastrophe muss der Erreger mehr Energie haben als der Schwinger.',
      'Je größer die Dämpfung, desto größer ist die Resonanzüberhöhung.',
    ],
    why: 'Im Resonanzfall hinkt der Schwinger dem Erreger um π/2 hinterher, sodass Kraft und Geschwindigkeit stets gleichgerichtet sind und der Erreger positive Arbeit verrichtet. Die Amplitude wächst, bis die Verluste die Zufuhr ausgleichen. Mehr Dämpfung verkleinert die Überhöhung.',
    fw: 'Die Leistung, die ein Erreger an einen Schwinger abgibt, ist P = F·v. Dabei sind F die Erregerkraft und v die Geschwindigkeit des Schwingers.',
  }),
  ms({
    key: 'res-ms-anwendung',
    q: 'Welche Aussagen zu technischen Anwendungen und Gegenmaßnahmen sind richtig?',
    right: [
      'Ein Quarz dient als Taktgeber, weil seine hohe Güte eine sehr scharf bestimmte Resonanzfrequenz liefert.',
      'Durch Verstimmen der Eigenfrequenz gegenüber den auftretenden Erregerfrequenzen lässt sich Resonanz vermeiden.',
      'Zusätzliche Dämpfung, etwa durch Stoßdämpfer, verkleinert die Resonanzüberhöhung.',
    ],
    wrong: [
      'Eine hohe Güte schützt Bauwerke, weil die aufgenommene Energie sofort wieder abgegeben wird.',
      'Resonanz tritt nur bei mechanischen Schwingern auf, nicht in elektrischen Kreisen.',
      'Je schwerer ein Bauwerk ist, desto sicherer ist es vor Resonanz, unabhängig von seiner Eigenfrequenz.',
    ],
    why: 'Quarzoszillatoren und Filter nutzen hohe Güte. Gegen unerwünschte Resonanz hilft Verstimmen, zusätzliche Dämpfung oder ein Tilger. Elektrische Schwingkreise zeigen Resonanz ebenso wie mechanische. Die Masse allein schützt nicht, sie verschiebt nur die Eigenfrequenz.',
    fw: 'Die Amplitude einer erzwungenen Schwingung hängt von Eigenfrequenz, Erregerfrequenz und Dämpfung ab. Die Güte Q = f₀/Δf beschreibt die Schärfe der Resonanzkurve.',
  }),
  pm({
    key: 'res-pm-anwendung',
    q: 'Ordne jedem technischen System die passende Resonanzmaßnahme oder -nutzung zu.',
    pairs: [
      ['Turbinenrotor mit kritischer Drehzahl', 'Betrieb abseits der kritischen Drehzahl und zügiges Durchfahren beim Hochlauf'],
      ['Hochhaus bei Windböen', 'Schwingungstilger mit abgestimmter Pendelmasse'],
      ['Fahrzeugfederung', 'Stoßdämpfer, die die Resonanzüberhöhung verringern'],
      ['Quarzoszillator in einer Uhr', 'Hohe Güte, die eine sehr scharf bestimmte Frequenz festlegt'],
    ],
    why: 'Beim Rotor vermeidet man den Dauerbetrieb in der Resonanz. Der Tilger nimmt gegenphasig Energie auf. Stoßdämpfer erhöhen die Dämpfung und senken die Resonanzspitze. Der Quarz nutzt die Resonanz: Seine hohe Güte liefert eine sehr stabile Frequenz.',
    fw: 'Die Amplitude einer erzwungenen Schwingung hängt von Eigenfrequenz, Erregerfrequenz und Dämpfung ab. Die Güte Q = f₀/Δf beschreibt die Schärfe der Resonanzkurve.',
  }),
  ce({
    key: 'res-ce-guete',
    q: 'Ordne jeder Maßnahme die Folge für das Resonanzverhalten zu.',
    pairs: [
      ['Die Reibung im Schwinger wird verringert.', 'Die Resonanzspitze wird höher und schmaler, die Güte steigt.'],
      ['Die Erregerfrequenz wird genau auf die Eigenfrequenz abgestimmt.', 'Der Erreger führt je Periode die größtmögliche Energie zu, die Amplitude wächst bis zum Ausgleich mit den Verlusten.'],
      ['Die Dämpfung wird stark vergrößert, etwa durch Stoßdämpfer.', 'Die Resonanzüberhöhung verschwindet fast, die Kurve ist flach und breit.'],
      ['Die Eigenfrequenz wird durch zusätzliche Masse verstimmt.', 'Die Resonanzstelle verschiebt sich, bei der alten Erregerfrequenz sinkt die Amplitude.'],
    ],
    why: 'Weniger Reibung bedeutet höhere Güte und eine schärfere, höhere Resonanzspitze. Bei genau abgestimmter Erregung ist die Energiezufuhr je Periode maximal. Starke Dämpfung glättet die Kurve. Verstimmen verschiebt die Resonanzstelle und senkt bei der alten Erregerfrequenz die Amplitude.',
    fw: 'Die Güte Q = f₀/Δf beschreibt die Schärfe der Resonanzkurve. Die Resonanzfrequenz folgt aus f₀ = (1/2π)·√(D/m).',
    leftTitle: 'Maßnahme',
    rightTitle: 'Folge',
  }),
  ms({
    key: 'res-ms-reihenkreis',
    q: 'Ein Reihenschwingkreis aus Spule, Kondensator und Widerstand wird mit einer Wechselspannung konstanter Amplitude U₀ erregt, deren Frequenz gleich der Eigenfrequenz des Kreises ist. Die Güte des Kreises beträgt Q = 40. Welche Aussagen sind richtig?',
    right: [
      'Die Spannung am Kondensator kann deutlich größer sein als die Quellenspannung.',
      'Die Spannungen an Spule und Kondensator sind gleich groß und stets entgegengesetzt gerichtet.',
      'Die Amplitude der Kondensatorspannung beträgt etwa das Q-fache von U₀.',
    ],
    wrong: [
      'Die Spannung am Kondensator ist höchstens so groß wie die Quellenspannung, sonst wäre die Energieerhaltung verletzt.',
      'Die Spannungen an Spule und Kondensator sind in Phase und addieren sich zur Quellenspannung.',
      'Je größer der Widerstand des Kreises, desto größer die Spannung am Kondensator.',
    ],
    why: 'Im Resonanzfall heben sich die Spannungen an L und C gegenseitig auf, am Widerstand fällt die ganze Quellenspannung ab. Die Stromstärke ist dann Î = U₀/R, und die Spannungen an L und C sind je Q·U₀ groß. Energie wird nicht erzeugt: Die Quelle führt nur die Verluste im Widerstand nach, die Energie pendelt zwischen Spule und Kondensator.',
    fw: 'Im Reihenkreis ist die Stromstärke an allen Bauteilen gleich. Für die Güte gilt Q = ω₀·L/R; die Spannung an der Spule ist im Betrag ω·L·Î, am Kondensator Î/(ω·C).',
  }),
  pm({
    key: 'res-pm-erregungsart',
    q: 'Nicht jede Schwingung wird von einem äußeren Erreger vorgegeben. Ordne jedem Vorgang die Art der Schwingung zu.',
    pairs: [
      ['Ein Weinglas klingt, wenn ein Lautsprecher einen Ton mit seiner Eigenfrequenz abstrahlt.', 'Erzwungene Schwingung im Resonanzfall'],
      ['Eine Pendeluhr schwingt dauerhaft, weil eine Hemmung im richtigen Augenblick Energie nachliefert.', 'Selbsterregte Schwingung'],
      ['Eine Stimmgabel wird einmal angeschlagen und klingt dann ab.', 'Freie gedämpfte Schwingung'],
    ],
    why: 'Bei erzwungener Schwingung gibt ein äußerer Erreger die Frequenz vor. Bei selbsterregten Schwingungen steuert die Bewegung selbst die Energiezufuhr (hier die Hemmung der Uhr). Bei freier Schwingung gibt es nur den Anstoß und dann Dämpfung.',
    fw: 'Man unterscheidet freie, erzwungene und selbsterregte Schwingungen. Maßgeblich ist, woher die Energie kommt und was die Frequenz festlegt.',
  }),
)

// ─── Szenario-Gruppen und Generatoren ──────────────────────────────────────────

/**
 * Szenario-Gruppen: Aufgaben derselben Gruppe teilen eine Content-Identität (contentIds), damit
 * höchstens eine davon in einer Runde vorkommt (Regel 0c, uniqueRound.taskContentIds). Die
 * dedupeKeys bleiben verschieden. Jedes Thema behält danach mindestens 12 unabhängige Identitäten.
 */
const SCENARIO_GROUPS: Record<string, string> = {
  // harmonisch: Phasenlage von y, v und a an den Umkehrpunkten und im Zeigerumlauf
  [K + 'harm-pm-umkehr']: 'j12lk-lb1-szenario-harm-umkehrpunkte',
  [K + 'harm-nl-zeiten']: 'j12lk-lb1-szenario-harm-umkehrpunkte',
  [K + 'harm-ms-phasen']: 'j12lk-lb1-szenario-harm-umkehrpunkte',
  // harmonisch: Höchstwerte von v und a bei geänderter Kreisfrequenz oder Amplitude
  [K + 'harm-mc-frequenz']: 'j12lk-lb1-szenario-harm-hoechstwerte',
  [K + 'harm-ce-aenderung']: 'j12lk-lb1-szenario-harm-hoechstwerte',
  // pendel: Flüssigkeitssäule im U-Rohr
  [K + 'pendel-mc-urohr']: 'j12lk-lb1-szenario-pendel-urohr',
  [K + 'pendel-pm-formeln']: 'j12lk-lb1-szenario-pendel-urohr',
  // pendel: Fadenpendel in der Aufzugskabine (wirksamer Ortsfaktor)
  [K + 'pendel-val-aufzug']: 'j12lk-lb1-szenario-pendel-aufzug',
  [K + 'pendel-ce-aufzug']: 'j12lk-lb1-szenario-pendel-aufzug',
  // lc: Änderungen von L, C und Eigenfrequenz
  [K + 'lc-nl-faktoren']: 'j12lk-lb1-szenario-lc-kapazitaet-faktoren',
  [K + 'lc-ce-aufbau']: 'j12lk-lb1-szenario-lc-kapazitaet-faktoren',
  [K + 'lc-sort-f']: 'j12lk-lb1-szenario-lc-kapazitaet-faktoren',
  // energie: kinetische Energie in Abhängigkeit von der Elongation
  [K + 'energie-click-ekin']: 'j12lk-lb1-szenario-energie-ekin-y',
  [K + 'energie-sort-ekin']: 'j12lk-lb1-szenario-energie-ekin-y',
  // energie: Gleichheit von kinetischer und potentieller Energie
  [K + 'energie-val-gleich']: 'j12lk-lb1-szenario-energie-gleichheit',
  [K + 'energie-val-zeit']: 'j12lk-lb1-szenario-energie-gleichheit',
  // energieumsatz: mittlere Verlustleistung im Widerstand
  [K + 'eu-val-waerme']: 'j12lk-lb1-szenario-eu-verlustleistung',
  [K + 'eu-sort-verlust']: 'j12lk-lb1-szenario-eu-verlustleistung',
  // energieumsatz: Änderung von C, U₀ und L bei verlustfreiem Kreis
  [K + 'eu-mc-kapazitaet']: 'j12lk-lb1-szenario-eu-aenderung-kreis',
  [K + 'eu-ce-aenderung']: 'j12lk-lb1-szenario-eu-aenderung-kreis',
  // daempfung: Abklingzeit aus δ
  [K + 'daempf-val-tau']: 'j12lk-lb1-szenario-daempf-abklingzeit',
  [K + 'daempf-sort-tau']: 'j12lk-lb1-szenario-daempf-abklingzeit',
  // daempfung: Gleitreibung und Art der Reibungskraft
  [K + 'daempf-draw-gleitreibung']: 'j12lk-lb1-szenario-daempf-reibungsart',
  [K + 'daempf-mc-reibung']: 'j12lk-lb1-szenario-daempf-reibungsart',
  // daempfung: aperiodischer Grenzfall und Kriechfall
  [K + 'daempf-mc-kriech']: 'j12lk-lb1-szenario-daempf-kriechfall',
  [K + 'daempf-pm-faelle']: 'j12lk-lb1-szenario-daempf-kriechfall',
  // erzwungene: Amplitude abseits der Resonanz, Â = (F₀/D)/|1 − η²|
  [K + 'erz-val-oberhalb']: 'j12lk-lb1-szenario-erz-amplitudengang',
  [K + 'erz-val-unterhalb']: 'j12lk-lb1-szenario-erz-amplitudengang',
  [K + 'erz-bar-eta']: 'j12lk-lb1-szenario-erz-amplitudengang',
  // erzwungene: Phasenverschiebung zwischen Erreger und Schwinger
  [K + 'erz-pm-phase']: 'j12lk-lb1-szenario-erz-phase',
  [K + 'erz-draw-phase']: 'j12lk-lb1-szenario-erz-phase',
  [K + 'erz-mc-nachhinken']: 'j12lk-lb1-szenario-erz-phase',
  // resonanz: Güte aus Halbwertsbreite
  [K + 'res-val-guete']: 'j12lk-lb1-szenario-res-guete',
  [K + 'res-sort-guete']: 'j12lk-lb1-szenario-res-guete',
  // resonanz: Schwingungstilger im Hochhaus
  [K + 'res-val-tilger']: 'j12lk-lb1-szenario-res-tilger',
  [K + 'res-mc-tilger']: 'j12lk-lb1-szenario-res-tilger',
  // resonanz: technische Anwendungen und Gegenmaßnahmen
  [K + 'res-ms-anwendung']: 'j12lk-lb1-szenario-res-anwendung',
  [K + 'res-pm-anwendung']: 'j12lk-lb1-szenario-res-anwendung',
}

const withScenarioGroups =
  (gen: Topic['generate']): Topic['generate'] =>
  (rng) => {
    const task = gen(rng)
    const group = task.dedupeKey ? SCENARIO_GROUPS[task.dedupeKey] : undefined
    return group ? { ...task, contentIds: [...(task.contentIds ?? []), group] } : task
  }

export const PHYSIK_J12LK_LB1_NEU_GENERATORS: Record<string, Topic['generate']> = {
  'ph-j12lk-lb1-harmonisch': withScenarioGroups(harmonisch),
  'ph-j12lk-lb1-pendel': withScenarioGroups(pendel),
  'ph-j12lk-lb1-lc': withScenarioGroups(lc),
  'ph-j12lk-lb1-energie': withScenarioGroups(energie),
  'ph-j12lk-lb1-resonanz': withScenarioGroups(resonanz),
  'ph-j12lk-lb1-daempfung': withScenarioGroups(daempfung),
  'ph-j12lk-lb1-erzwungene': withScenarioGroups(erzwungene),
  'ph-j12lk-lb1-energieumsatz': withScenarioGroups(energieumsatz),
}
