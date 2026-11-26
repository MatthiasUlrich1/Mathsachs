/**
 * Physik Gymnasium Sachsen, JGS 12 Grundkurs, Lernbereich 1: Mechanische und elektromagnetische
 * Schwingungen und Wellen.
 * Neu-Aufgabenbanken für bisher leere Themen (händisch formuliert; neu: true / released: false,
 * nur für Prüfer und Entwickler sichtbar).
 *
 * Diese Datei liefert Generatoren für alle IDs in PHYSIK_J12GK_LB1_NEU_TOPIC_IDS:
 *
 *   - ph-j12gk-lb1-mech-schwing  y = ŷ·sin(ω·t), Energie, Dämpfung, Resonanz
 *   - ph-j12gk-lb1-em-schwing    Schwingkreis, Thomson-Gleichung, Energieumwandlung, Rückkopplung (qualitativ)
 *   - ph-j12gk-lb1-wellen        Wellengleichung, Transversal/Longitudinal, Überlagerung, stehende Wellen
 *   - ph-j12gk-lb1-welle         Licht als elektromagnetische Welle (Polarisation, E- und B-Feld qualitativ)
 *   - ph-j12gk-lb1-interferenz   Doppelspalt und Gitter quantitativ (d·sin α = k·λ)
 *   - ph-j12gk-lb1-beugung       Einzelspalt (qualitativ und Minimum), Auflösungsvermögen, Wellencharakter
 *   - ph-j12gk-lb1-cf            c = λ·f in Medien, Brechzahl, optischer Weg, Spektrum als Anwendung
 *
 * Handgeschriebenes Geschwister (physik12gk.ts): ph-j12gk-lb1-licht (Welleneigenschaften des Lichts: drei
 * Begriffsfragen, c = λ·f mit ganzen Zahlen in m und Hz, eine Mehrfachauswahl). Diese Szenarien kommen
 * hier nicht vor.
 *
 * Abgrenzung (nur gelesen, nichts geändert):
 * - K10 LB1 (Amplitude, Frequenz, Fadenpendel T = 2π·√(l/g), Federschwinger, c = λ·f bei Seil, Wasser, Schall):
 *   hier keine Periodendauer-Rechnung aus l, g, m, D; stattdessen y(t), ω, Energie, Dämpfung, Resonanz,
 *   stehende Wellen und Wellenfunktion.
 * - K10 LB3 (Strahl, Brechung, Interferenz als Einblick, Spalt und Gitter einfach, c = λ·f mit nm und THz,
 *   Spektrum) und K10 LB4 (Hertzsche Wellen, Dipol, Abstimmung): hier Doppelspalt und Gitter mit exakter
 *   Winkelrechnung, Ordnungszahl, Überlappung; Polarisation; optischer Weg und Brechzahl über λ.
 * - 11 LBW filter (Schwingkreis nur qualitativ): hier quantitativ (Thomson-Gleichung, Energie, Analogie).
 * - Aufteilung gegen Doppelungen: interferenz rechnet Doppelspalt und Gitter, beugung nur Einzelspalt,
 *   Haar, Auflösungsvermögen; wellen bleibt bei Wellen im Medium (Seil, Saite, Röhre, Wasser),
 *   welle behandelt nur die Lichtwelle (Polarisation, E- und B-Feld), cf nur Medien und optische Wege.
 *
 * Konventionen:
 * - Konstanten stehen in jeder Aufgabe, die sie braucht: c = 3,00·10⁸ m/s, ε₀ = 8,85·10⁻¹² As/(Vm),
 *   μ₀ = 4π·10⁻⁷ Vs/(Am). Schallgeschwindigkeit in Luft steht in der Aufgabe (340 m/s bzw. 343 m/s).
 * - Ergebnisse werden mit passender Einheit (kHz, µs, pF, nm, µm, ps, THz, „in 10⁸ m/s“ usw.) erfragt,
 *   nie als Zehnerpotenz eingetippt. Toleranz etwa 0,5–1 % bei gerundeten Zwischenwerten.
 * - Taschenrechner im Bogenmaß (rad) bei y = ŷ·sin(ω·t); Beugungswinkel mit sin⁻¹ im Gradmaß.
 * - Grenzfälle (Niveau): v_max = ŷ·ω und a_max = ŷ·ω² werden als Formel gegeben und angewendet
 *   (Ableitung nur als Änderungsrate, keine Herleitung); Rayleigh-Kriterium 1,22·λ/D als gegebene
 *   Formel; Malus-Gesetz (I = I₀·cos²α) nur mit angegebener Beziehung; Reflexionspolarisation nur qualitativ
 *   (kein Brewster-Winkel); B = E/c als gegebene Beziehung.
 * - Diagramm-Widgets: Das Gitter beschriftet die Achsen nur mit x/y; die Frage nennt Größe und Einheit der
 *   Achsen. Ablese- und Zeichenaufgaben stehen auf ganzzahligen Gitterpunkten.
 * - Richtungen (E-, B-Feld, Ausbreitung) werden mit Koordinatenachsen eindeutig benannt.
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
 * - Prüfen: npx vitest run physikNeuQuality -t "J12GK LB1"
 */
import type { Rng } from '../lib/rng'
import {
  angleProtractorTask,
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

export const PHYSIK_J12GK_LB1_NEU_TOPIC_IDS: readonly string[] = [
  'ph-j12gk-lb1-mech-schwing',
  'ph-j12gk-lb1-em-schwing',
  'ph-j12gk-lb1-wellen',
  'ph-j12gk-lb1-welle',
  'ph-j12gk-lb1-interferenz',
  'ph-j12gk-lb1-beugung',
  'ph-j12gk-lb1-cf',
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

// ─── 1) ph-j12gk-lb1-mech-schwing: Mechanische Schwingungen ──────────────────

const FW_MS = {
  sinus: fw(
    'Eine harmonische Schwingung wird durch y(t) = ŷ·sin(ω·t) beschrieben, mit der Amplitude ŷ und der Kreisfrequenz ω = 2π/T = 2π·f. Beim Rechnen mit dem Taschenrechner muss der Winkel ω·t im Bogenmaß (rad) eingestellt sein.',
  ),
  vmax: fw(
    'Die Geschwindigkeit ist die Änderungsrate der Elongation, die Beschleunigung die Änderungsrate der Geschwindigkeit. Für Betragsmaxima gelten v_max = ŷ·ω und a_max = ŷ·ω², mit ω = 2π·f in 1/s.',
  ),
  energie: fw(
    'Ein ungedämpfter Federschwinger behält seine Gesamtenergie E = ½·D·ŷ². Zwischen Spannenergie ½·D·y² und kinetischer Energie ½·m·v² wird sie ständig umgewandelt, ihre Summe bleibt konstant.',
  ),
  daempfung: fw(
    'Bei Dämpfung wandelt Reibung Schwingungsenergie in thermische Energie um. Ist die Reibungskraft proportional zur Geschwindigkeit, nimmt die Amplitude in jeder Periode um denselben Faktor ab; die Energie ist dem Quadrat der Amplitude proportional.',
  ),
  resonanz: fw(
    'Ein schwingungsfähiges System hat eine Eigenfrequenz f₀, mit der es nach einem Anstoß frei schwingt. Wird es periodisch angeregt, hängt die Amplitude davon ab, wie die Erregerfrequenz zu f₀ liegt, und von der Dämpfung.',
  ),
  eigenfrequenz: fw(
    'Für einen Federschwinger gilt f₀ = (1/2π)·√(D/m). Eine Drehzahl n in Umdrehungen pro Minute entspricht der Frequenz n/60 in Hz.',
  ),
  diagramm: fw(
    'Im y-t-Diagramm steht die Auslenkung auf der senkrechten, die Zeit auf der waagerechten Achse. Die Steigung der Kurve ist ein Maß für die Geschwindigkeit: Sie ist dort am größten, wo die Kurve die Zeitachse schneidet, und null in den Hoch- und Tiefpunkten.',
  ),
  resonanzkurve: fw(
    'Eine Resonanzkurve zeigt die Amplitude eines Schwingers in Abhängigkeit von der Erregerfrequenz. Ihre Form hängt von der Dämpfung des Systems ab.',
  ),
  zuordnung: fw(
    'Beim ungedämpften Federpendel gilt für die Gesamtenergie E = ½·D·ŷ², für die Spannenergie E_pot = ½·D·y² und für die kinetische Energie E_kin = ½·m·v². Die Summe aus E_pot und E_kin ändert sich nicht.',
  ),
  aussagen: fw(
    'Eine harmonische Schwingung wird durch ein lineares Kraftgesetz und die Sinusfunktion y(t) = ŷ·sin(ω·t) beschrieben. Aus ihr lassen sich Kraft, Beschleunigung, Geschwindigkeit und Energie als Funktionen der Zeit gewinnen.',
  ),
} as const

const mechSchwing: Topic['generate'] = mixedVariants(
  val({
    key: 'ms-elongation-t',
    q: 'Ein Körper am Federpendel schwingt harmonisch nach y(t) = ŷ·sin(ω·t) mit der Amplitude 6,0 cm und der Periodendauer 1,2 s. Zur Zeit t = 0 durchläuft er die Ruhelage nach oben. Berechne seine Elongation zur Zeit t = 0,15 s. Der Taschenrechner steht auf Bogenmaß. Gib das Ergebnis in cm an.',
    value: 4.24,
    unit: 'cm',
    eps: 0.05,
    explanation:
      'Aus T = 1,2 s folgt ω = 2π/T ≈ 5,236 1/s. Zur Zeit t = 0,15 s ist ω·t ≈ 0,785 rad (das entspricht 45°). Damit gilt y = 6,0 cm · sin(0,785) = 6,0 cm · 0,707 ≈ 4,24 cm. Im Gradmaß wäre der Winkel 45°; wer den Rechner im Gradmaß lässt und 0,785 eingibt, erhält einen viel zu kleinen Wert.',
    fachwissen: FW_MS.sinus,
  }),
  val({
    key: 'ms-ruettelsieb-vmax',
    q: 'Das Sieb einer Rüttelmaschine schwingt harmonisch mit der Frequenz 25 Hz und der Amplitude 4,0 mm. Berechne die größte Geschwindigkeit, die das Sieb dabei erreicht. Gib das Ergebnis in m/s an.',
    value: 0.63,
    unit: 'm/s',
    eps: 0.01,
    explanation:
      'Die Kreisfrequenz beträgt ω = 2π · 25 Hz ≈ 157 1/s. Die Amplitude ist 4,0 mm = 0,0040 m. Damit gilt v_max = ŷ·ω = 0,0040 m · 157 1/s ≈ 0,63 m/s. Die größte Geschwindigkeit tritt beim Durchgang durch die Ruhelage auf.',
    fachwissen: FW_MS.vmax,
  }),
  val({
    key: 'ms-feder-vmax-energie',
    q: 'Ein Federpendel (D = 25 N/m, Masse m = 0,200 kg) schwingt ungedämpft mit der Amplitude 12 cm. Berechne mit Hilfe der Energie seine größte Geschwindigkeit. Gib das Ergebnis in m/s an.',
    value: 1.34,
    unit: 'm/s',
    eps: 0.02,
    explanation:
      'Die Gesamtenergie beträgt E = ½·D·ŷ² = ½ · 25 N/m · (0,12 m)² = 0,18 J. In der Ruhelage ist sie vollständig kinetisch: ½·m·v² = 0,18 J. Daraus folgt v = √(2 · 0,18 J / 0,200 kg) = √1,8 m²/s² ≈ 1,34 m/s. Wer die Amplitude in cm einsetzt, erhält ein falsches Ergebnis.',
    fachwissen: FW_MS.energie,
  }),
  val({
    key: 'ms-daempfung-fuenf-perioden',
    q: 'Bei einem Stoßdämpfer-Prüfstand schwingt ein Rad zunächst mit der Amplitude 10 cm. In jeder Periode nimmt die Amplitude um 20 % ab, sie wird also mit dem Faktor 0,80 multipliziert. Wie groß ist die Amplitude nach 5 vollständigen Perioden? Gib das Ergebnis in cm an.',
    value: 3.28,
    unit: 'cm',
    eps: 0.03,
    explanation:
      'Nach jeder Periode wird die Amplitude mit 0,80 multipliziert, nach fünf Perioden also mit 0,80⁵ ≈ 0,328. Es folgt ŷ = 10 cm · 0,328 ≈ 3,28 cm. Eine lineare Abnahme um 2 cm je Periode würde dagegen schon nach 5 Perioden auf null führen; das ist nicht der Verlauf bei geschwindigkeitsproportionaler Reibung.',
    fachwissen: FW_MS.daempfung,
  }),
  val({
    key: 'ms-motor-resonanz-drehzahl',
    q: 'Ein Elektromotor (Masse 50 kg) steht auf Federn mit der gesamten Federkonstanten D = 49 000 N/m. Bei welcher Drehzahl regt der Motor die Federung in Resonanz an? Gib das Ergebnis in Umdrehungen pro Minute (U/min) an.',
    value: 299,
    unit: 'U/min',
    eps: 2,
    explanation:
      'Die Eigenfrequenz beträgt f₀ = (1/2π)·√(D/m) = (1/2π)·√(980 1/s²) ≈ 4,98 Hz. Resonanz tritt bei gleicher Erregerfrequenz auf. Das sind 4,98 Umdrehungen pro Sekunde, also 4,98 · 60 ≈ 299 Umdrehungen pro Minute. In diesem Bereich sollte der Motor nicht dauerhaft laufen.',
    fachwissen: FW_MS.eigenfrequenz,
  }),
  bars({
    key: 'ms-energie-halbe-amplitude',
    q: 'Ein ungedämpftes Federpendel hat die Gesamtenergie 8 mJ. Im betrachteten Moment ist die Auslenkung genau halb so groß wie die Amplitude. Zeichne ein Säulendiagramm der Spannenergie E_pot, der kinetischen Energie E_kin und der Gesamtenergie E_ges in mJ.',
    categories: ['E_pot', 'E_kin', 'E_ges'],
    data: [2, 6, 8],
    yMax: 8,
    step: 1,
    yLabel: 'Energie in mJ',
    explanation:
      'Die Spannenergie ist dem Quadrat der Auslenkung proportional. Bei halber Amplitude beträgt sie (½)² = ¼ der Gesamtenergie, also 2 mJ. Der Rest ist kinetische Energie: 8 mJ − 2 mJ = 6 mJ. Die Gesamtenergie bleibt bei 8 mJ.',
    fachwissen: FW_MS.energie,
  }),
  click({
    key: 'ms-diagramm-max-geschwindigkeit',
    q: 'Das y-t-Diagramm zeigt Messpunkte eines Federpendels (waagerechte Achse: Zeit t in s, senkrechte Achse: Auslenkung y in cm; positive y-Richtung nach oben). Markiere den Punkt, bei dem das Pendel zum ersten Mal die Ruhelage nach unten durchläuft.',
    targets: [[6, 0]],
    xMax: 12,
    yMin: -5,
    yMax: 5,
    markers: [
      [0, 0],
      [1, 2],
      [3, 4],
      [5, 2],
      [6, 0],
      [7, -2],
      [9, -4],
      [11, -2],
      [12, 0],
    ],
    solution: 'Punkt (6 | 0)',
    explanation:
      'Die Kurve beginnt bei (0 | 0) und steigt zunächst an: Das Pendel durchläuft dort die Ruhelage nach oben. Bei t = 6 s fällt die Kurve durch die Zeitachse, das Pendel durchläuft die Ruhelage nach unten, und zwar mit dem größten Betrag der Geschwindigkeit. Der Punkt (12 | 0) ist erst der Durchgang nach der vollen Periode wieder nach oben.',
    fachwissen: FW_MS.diagramm,
    instruction: 'Tippe den gesuchten Punkt der Messreihe an:',
  }),
  click({
    key: 'ms-resonanzkurve-maximum',
    q: 'Ein Pendel mit der Eigenfrequenz 6 Hz wird mit unterschiedlichen Erregerfrequenzen angetrieben. Das Diagramm zeigt die gemessenen Amplituden (waagerechte Achse: Erregerfrequenz in Hz, senkrechte Achse: Amplitude in cm). Markiere den Messpunkt, bei dem Resonanz herrscht.',
    targets: [[6, 10]],
    xMax: 10,
    yMin: 0,
    yMax: 12,
    markers: [
      [1, 1],
      [2, 1],
      [3, 2],
      [4, 3],
      [5, 6],
      [6, 10],
      [7, 5],
      [8, 2],
      [9, 1],
    ],
    solution: 'Punkt (6 | 10)',
    explanation:
      'Resonanz herrscht, wenn die Erregerfrequenz gleich der Eigenfrequenz ist, hier bei 6 Hz. Dort ist die Amplitude mit 10 cm am größten. Bei 5 Hz und 7 Hz ist die Amplitude schon deutlich kleiner.',
    fachwissen: FW_MS.resonanzkurve,
    instruction: 'Tippe den Messpunkt der Resonanz an:',
  }),
  numline({
    key: 'ms-zeitachse-energie',
    q: 'Ein Federpendel mit der Periodendauer T = 8 s wird bei t = 0 im oberen Umkehrpunkt losgelassen (positive Richtung nach oben). Platziere auf der Zeitachse (in s) die ersten Zeitpunkte, zu denen die Spannenergie null ist, die kinetische Energie nach dem Start wieder null ist und die Geschwindigkeit nach oben ihren größten Betrag hat.',
    min: 0,
    max: 10,
    step: 1,
    labelEvery: 5,
    snap: 1,
    tolerance: 0.5,
    items: [
      { id: 'a', label: 'Epot=0', value: 2 },
      { id: 'b', label: 'Ekin=0', value: 4 },
      { id: 'c', label: 'v↑ max', value: 6 },
    ],
    explanation:
      'Nach einer Viertelperiode (2 s) ist das Pendel zum ersten Mal in der Ruhelage, dort ist die Spannenergie null. Nach einer halben Periode (4 s) erreicht es den unteren Umkehrpunkt: E_kin = 0. Nach drei Vierteln (6 s) durchläuft es die Ruhelage nach oben, dort ist die Geschwindigkeit nach oben am größten.',
    fachwissen: FW_MS.zuordnung,
  }),
  pairs({
    key: 'ms-zuordnung-ort-energie',
    q: 'Ein ungedämpftes Federpendel hat die Amplitude ŷ. Ordne jedem Ort seine Eigenschaft zu.',
    pairs: [
      ['Durchgang durch die Ruhelage', 'Geschwindigkeitsbetrag maximal, Beschleunigung null'],
      ['Oberer Umkehrpunkt', 'Geschwindigkeit null, Beschleunigungsbetrag maximal'],
      ['Elongation y = ŷ/2', 'E_kin ist dreimal so groß wie E_pot'],
      ['Elongation y = ŷ/√2 (etwa 0,71·ŷ)', 'E_kin und E_pot sind gleich groß'],
    ],
    extra: 'E_pot und E_kin sind gleichzeitig maximal',
    explanation:
      'In der Ruhelage ist die rücktreibende Kraft null und die Energie rein kinetisch; im Umkehrpunkt ist v = 0 und die Kraft am größten. Bei y = ŷ/2 gilt E_pot = ¼·E und E_kin = ¾·E, also das Dreifache. Bei y = ŷ/√2 ist E_pot = ½·E und damit gleich E_kin. Beide Energien können nie gleichzeitig maximal sein, weil ihre Summe konstant ist.',
    fachwissen: FW_MS.zuordnung,
  }),
  cause({
    key: 'ms-resonanzkurve-wirkung',
    q: 'Ein Schwinger wird mit veränderlicher Frequenz angetrieben, seine Resonanzkurve wird gemessen. Ordne jedem Fall die Wirkung auf die Kurve oder den Schwinger zu.',
    pairs: [
      ['Die Dämpfung wird stärker.', 'Das Maximum wird niedriger und breiter.'],
      ['Die Dämpfung wird schwächer.', 'Das Maximum wird höher und schmaler.'],
      ['Die Erregerfrequenz liegt weit über f₀.', 'Die Amplitude ist klein, der Schwinger bleibt fast in Ruhe.'],
      ['Die Erregerfrequenz liegt weit unter f₀.', 'Die Amplitude ist klein, der Schwinger folgt dem Erreger langsam mit.'],
    ],
    extra: 'Die Amplitude im Maximum wächst unbegrenzt an.',
    leftTitle: 'Fall',
    rightTitle: 'Wirkung',
    explanation:
      'Reibung begrenzt die Amplitude im Resonanzfall: je stärker sie ist, desto flacher und breiter ist das Maximum. Weit außerhalb der Resonanz wird dem Schwinger nicht im passenden Takt Energie zugeführt, deshalb bleibt seine Amplitude klein. Ein unbegrenztes Anwachsen gäbe es nur ohne jede Dämpfung.',
    fachwissen: FW_MS.resonanzkurve,
  }),
  multi({
    key: 'ms-aussagen-harmonisch',
    q: 'Welche Aussagen über eine ungedämpfte harmonische Schwingung treffen zu?',
    correct: [
      'Die rücktreibende Kraft ist der Elongation proportional und ihr entgegengerichtet.',
      'Die Kreisfrequenz ω ist 2π-mal so groß wie die Frequenz f.',
      'Die Periodendauer hängt nicht von der Amplitude ab.',
    ],
    wrong: [
      'Die Beschleunigung ist beim Durchgang durch die Ruhelage am größten.',
      'Bei doppelter Amplitude ist auch die Periodendauer doppelt so groß.',
      'Die Gesamtenergie nimmt mit jeder Periode ab.',
    ],
    explanation:
      'Aus F = −D·y folgt eine Schwingung mit fester Frequenz, deren Periodendauer nicht von der Amplitude abhängt. Es gilt ω = 2π·f. In der Ruhelage ist die Kraft null, die Beschleunigung also dort null und im Umkehrpunkt am größten. Ohne Dämpfung bleibt die Gesamtenergie konstant.',
    fachwissen: FW_MS.aussagen,
  }),
  mc({
    key: 'ms-daempfung-periodendauer',
    q: 'Ein Federpendel schwingt unter schwacher Luftreibung. Welche Aussage über Amplitude und Periodendauer ist richtig?',
    correct: 'Die Amplitude nimmt ab, die Periodendauer bleibt nahezu unverändert.',
    wrong: [
      'Amplitude und Periodendauer nehmen von Schwingung zu Schwingung ab.',
      'Die Amplitude bleibt gleich, die Periodendauer nimmt von Schwingung zu Schwingung zu.',
      'Die Amplitude nimmt ab, die Periodendauer nimmt im gleichen Verhältnis ab.',
    ],
    explanation:
      'Bei schwacher Dämpfung bestimmen im Wesentlichen D und m die Periodendauer. Die Reibung entzieht dem Pendel dagegen Energie, sodass die Amplitude ständig abnimmt, die Schwingung aber zeitlich fast gleich getaktet bleibt.',
    fachwissen: FW_MS.daempfung,
  }),
  mc({
    key: 'ms-energie-doppelte-amplitude',
    q: 'Ein Federpendel wird einmal um 5 cm und ein zweites Mal um 10 cm aus der Ruhelage ausgelenkt und losgelassen (gleiche Feder, gleiche Masse, ungedämpft). Wie verhalten sich die Gesamtenergien?',
    correct: 'Im zweiten Fall ist sie viermal so groß, weil die Amplitude quadratisch eingeht.',
    wrong: [
      'Im zweiten Fall ist sie doppelt so groß, weil die Amplitude doppelt so groß ist.',
      'Im zweiten Fall ist sie achtmal so groß, weil die Periodendauer ebenfalls zunimmt.',
      'In beiden Fällen ist sie gleich, weil Feder und Masse gleich sind.',
    ],
    explanation:
      'Mit E = ½·D·ŷ² gilt bei doppelter Amplitude E₂/E₁ = (10/5)² = 4. Die Periodendauer ist amplitudenunabhängig und spielt keine Rolle.',
    fachwissen: FW_MS.energie,
  }),
  mc({
    key: 'ms-bruecke-resonanz',
    q: 'Eine Fußgängerbrücke beginnt bei dichtem Gedränge stark zu schwingen, wenn viele Menschen im Gleichschritt gehen. Wie erklärt man das?',
    correct: 'Die Schrittfrequenz liegt nahe der Eigenfrequenz, sodass im Takt der Brücke Energie zugeführt wird.',
    wrong: [
      'Die Brücke schwingt stärker, weil durch das hohe Gewicht der Menschen ihre Eigenfrequenz auf null sinkt.',
      'Die Schrittkräfte addieren sich und erzeugen zusammen eine einzige große Kraft nach unten.',
      'Die Menschen geben dabei ihre Schwingungsenergie an die Brücke ab, ohne dass die Frequenz eine Rolle spielt.',
    ],
    explanation:
      'Treffen Erregerfrequenz und Eigenfrequenz zusammen, schaukelt sich die Schwingung auf, bis die Dämpfung genauso viel Energie abführt, wie zugeführt wird. Deshalb gilt für Brücken: nicht im Gleichschritt gehen, wenn die Schrittfrequenz nahe der Eigenfrequenz liegt.',
    fachwissen: FW_MS.resonanz,
  }),
)

// ─── 2) ph-j12gk-lb1-em-schwing: Elektromagnetische Schwingungen ─────────────

const FW_ES = {
  thomson: fw(
    'Ein Schwingkreis aus Spule (Induktivität L) und Kondensator (Kapazität C) schwingt ungedämpft mit der Periodendauer T = 2π·√(L·C), also mit der Eigenfrequenz f₀ = 1/(2π·√(L·C)) (Thomson-Gleichung). Vorsätze: 1 mH = 10⁻³ H, 1 µF = 10⁻⁶ F, 1 nF = 10⁻⁹ F, 1 pF = 10⁻¹² F.',
  ),
  umstellen: fw(
    'Aus der Thomson-Gleichung f₀ = 1/(2π·√(L·C)) folgt durch Umstellen L = 1/((2π·f₀)²·C) und C = 1/((2π·f₀)²·L). Alle Größen müssen in H, F und Hz eingesetzt werden.',
  ),
  energie: fw(
    'Die Energie des Kondensators ist E_C = ½·C·U², die der Spule E_L = ½·L·I². Im ungedämpften Schwingkreis bleibt die Summe E_C + E_L konstant, weil Energie nur zwischen beiden Speichern hin- und herwechselt.',
  ),
  verlauf: fw(
    'Beim Entladen eines Kondensators über eine Spule ändern sich Spannung und Stromstärke zeitlich. Die Stromstärke ist die Änderungsrate der Ladung, sie hängt also von der Steilheit der Spannungskurve ab: Sie ist null in den Scheitelwerten der Spannung.',
  ),
  voltmeter: fw(
    'Ein Zeigerinstrument liest man senkrecht von vorn ab und schätzt zwischen den Teilstrichen. Aus E_C = ½·C·U² folgt U = √(2·E_C/C), wobei C in Farad einzusetzen ist.',
  ),
  daempfung: fw(
    'Die Energie eines Kondensators ist E_C = ½·C·U². Im ungedämpften Schwingkreis bleibt die Gesamtenergie erhalten; bei einem realen Kreis nimmt sie von Periode zu Periode ab, wenn keine Energie zugeführt wird.',
  ),
  rueckkopplung: fw(
    'Bei der Rückkopplung steuert der Schwingkreis selbst einen Verstärker (z. B. einen Transistor), der Energie aus einer Quelle nachliefert. So werden die Verluste ausgeglichen und die Schwingung bleibt erhalten.',
  ),
  rollen: fw(
    'In einem Schwingkreis hat jedes Bauteil eine andere Aufgabe: Ein Bauteil speichert Energie im elektrischen Feld, ein anderes im magnetischen Feld, ein drittes setzt Energie in Wärme um. Die Eigenfrequenz hängt nur von zwei Größen ab.',
  ),
  analogie: fw(
    'Mechanische und elektromagnetische Schwingungen verlaufen mathematisch gleich. Man ordnet Größen anhand ihrer Rolle zu: Welche Größe ist die Änderungsrate einer anderen, welche bestimmt die Trägheit, welche die Rückstellung? Beim Federpendel gelten E_kin = ½·m·v² und E_pot = ½·D·y², beim Kondensator E_C = Q²/(2·C) und bei der Spule E_L = ½·L·I².',
  ),
  aussagen: fw(
    'Ein ungedämpfter Schwingkreis besteht aus einer idealen Spule und einem idealen Kondensator ohne ohmschen Widerstand. Kondensatorspannung und Stromstärke ändern sich periodisch mit der Zeit.',
  ),
  phasen: fw(
    'Die Stromstärke ist die Änderungsrate der Ladung des Kondensators, der Betrag der Stromstärke ist also dort groß, wo sich die Spannung schnell ändert. Für die Energien gelten E_C = ½·C·U² und E_L = ½·L·I².',
  ),
  vergleich: fw(
    'Für Vergleiche bildet man Quotienten der Eigenfrequenz f₀ = 1/(2π·√(L·C)). Gleiche Größen kürzen sich, die übrigen setzt man mit ihren Änderungsfaktoren ein.',
  ),
} as const

const emSchwing: Topic['generate'] = mixedVariants(
  val({
    key: 'es-metalldetektor-frequenz',
    q: 'Der Schwingkreis eines Metalldetektors besteht aus einer Spule mit L = 2,0 mH und einem Kondensator mit C = 47 nF. Nähert man die Spule einem Stück Eisen, wächst ihre Induktivität auf 2,2 mH. Um wie viel ändert sich dadurch die Eigenfrequenz des Kreises (Betrag der Änderung)? Gib das Ergebnis in kHz an.',
    value: 0.76,
    unit: 'kHz',
    eps: 0.03,
    explanation:
      'Vorher gilt L·C = 2,0·10⁻³ H · 47·10⁻⁹ F = 9,4·10⁻¹¹ s² und f₀ = 1/(2π·√(L·C)) ≈ 16,42 kHz. Nachher ist L·C = 2,2·10⁻³ H · 47·10⁻⁹ F = 1,034·10⁻¹⁰ s² und f₀ ≈ 15,65 kHz. Die Frequenz sinkt also um etwa 0,76 kHz. Das ist der Betrag der Änderung; ein größeres L bedeutet immer eine kleinere Eigenfrequenz.',
    fachwissen: FW_ES.thomson,
  }),
  val({
    key: 'es-netzfilter-induktivitaet',
    q: 'Ein Sperrkreis soll auf die Netzfrequenz 50 Hz abgestimmt werden. Der Kondensator hat die Kapazität C = 4,7 µF. Welche Induktivität muss die Spule haben? Gib das Ergebnis in H an.',
    value: 2.16,
    unit: 'H',
    eps: 0.03,
    explanation:
      'Aus f₀ = 1/(2π·√(L·C)) folgt L = 1/((2π·f₀)²·C). Es ist 2π·50 Hz ≈ 314,2 1/s, also (2π·f₀)² ≈ 98 700 1/s². Damit ergibt sich L = 1/(98 700 1/s² · 4,7·10⁻⁶ F) ≈ 2,16 H. Wer C = 4,7 statt 4,7·10⁻⁶ F einsetzt, erhält einen Wert, der millionenfach zu klein ist.',
    fachwissen: FW_ES.umstellen,
  }),
  val({
    key: 'es-maximalstrom',
    q: 'Ein Kondensator (C = 2,0 µF) wird auf die Spannung 100 V aufgeladen und dann mit einer Spule (L = 5,0 mH) zu einem verlustfreien Schwingkreis verbunden. Wie groß ist die größte Stromstärke, die in der Spule auftritt? Gib das Ergebnis in A an.',
    value: 2,
    unit: 'A',
    eps: 0.02,
    explanation:
      'Die Anfangsenergie ist E = ½·C·U² = ½ · 2,0·10⁻⁶ F · (100 V)² = 0,010 J. Wenn die Spule die gesamte Energie enthält, gilt ½·L·I² = 0,010 J. Damit ist I = √(2 · 0,010 J / 5,0·10⁻³ H) = √4,0 A² = 2,0 A.',
    fachwissen: FW_ES.energie,
  }),
  val({
    key: 'es-viertelperiode',
    q: 'Ein Kondensator wird aufgeladen und dann mit einer Spule (L = 0,50 H, C = 8,0 µF) zu einem Schwingkreis zusammengeschaltet. Nach welcher Zeit ist der Kondensator zum ersten Mal vollständig entladen? Gib das Ergebnis in ms an.',
    value: 3.14,
    unit: 'ms',
    eps: 0.03,
    explanation:
      'Die Periodendauer ist T = 2π·√(L·C) = 2π·√(0,50 H · 8,0·10⁻⁶ F) = 2π · 2,0·10⁻³ s ≈ 12,57 ms. Vollständig entladen ist der Kondensator nach einer Viertelperiode: t = T/4 ≈ 3,14 ms. Nach der halben Periode wäre er wieder voll geladen, aber mit umgekehrter Polung.',
    fachwissen: FW_ES.thomson,
  }),
  bars({
    key: 'es-energie-t-zwoelftel',
    q: 'Ein Kondensator ist zur Zeit t = 0 voll geladen, dann beginnt die ungedämpfte Schwingung mit der Periodendauer T. Die Gesamtenergie beträgt 12 mJ. Zur Zeit t = T/12 beträgt die Kondensatorspannung etwa 87 % ihres Anfangswertes. Zeichne ein Säulendiagramm der Energie im Kondensator E_C, der Energie in der Spule E_L und der Gesamtenergie E_ges in mJ.',
    categories: ['E_C', 'E_L', 'E_ges'],
    data: [9, 3, 12],
    yMax: 12,
    step: 1,
    yLabel: 'Energie in mJ',
    explanation:
      'Die Energie des Kondensators ist dem Quadrat der Spannung proportional: (0,87)² ≈ 0,75, also E_C ≈ 0,75 · 12 mJ = 9 mJ. Der Rest steckt im Magnetfeld der Spule: E_L = 12 mJ − 9 mJ = 3 mJ. Die Summe bleibt konstant bei 12 mJ.',
    fachwissen: FW_ES.energie,
  }),
  click({
    key: 'es-uc-stromstaerke-max',
    q: 'Ein Kondensator ist zur Zeit t = 0 voll geladen und entlädt sich über eine Spule. Das Diagramm zeigt Messpunkte der Kondensatorspannung (waagerechte Achse: Zeit t in ms, senkrechte Achse: Spannung U in V). Markiere den Messpunkt, bei dem die Stromstärke zum ersten Mal ihren größten Betrag hat.',
    targets: [[3, 0]],
    xMax: 12,
    yMin: -5,
    yMax: 5,
    markers: [
      [0, 4],
      [2, 2],
      [3, 0],
      [4, -2],
      [6, -4],
      [8, -2],
      [9, 0],
      [10, 2],
      [12, 4],
    ],
    solution: 'Punkt (3 | 0)',
    explanation:
      'Die Stromstärke ist am größten, wo die Spannungskurve am steilsten verläuft, und das ist beim Durchgang durch null. Das erste Mal geschieht das bei t = 3 ms, nach einer Viertelperiode (T = 12 ms). Bei t = 0 und t = 6 ms liegt die Spannung im Scheitel, dort ist die Stromstärke null.',
    fachwissen: FW_ES.verlauf,
    instruction: 'Tippe den gesuchten Messpunkt an:',
  }),
  (): Task =>
    withFw(
      meterReadTask({
        question:
          'In einem Versuch soll ein Kondensator (C = 500 µF) die Energie 25 mJ speichern. Stelle das Voltmeter auf die Spannung ein, auf die der Kondensator dafür aufgeladen werden muss.',
        instrument: 'voltmeter',
        mode: 'set',
        min: 0,
        max: 15,
        majorStep: 5,
        minorStep: 0.5,
        unit: 'V',
        value: 10,
        range: 'Messbereich 0 … 15 V',
        solution: '10 V',
        explanation:
          'Aus E = ½·C·U² folgt U = √(2·E/C) = √(2 · 0,025 J / 5,0·10⁻⁴ F) = √100 V² = 10 V. Bei 5 V wären es nur 6,25 mJ, die Energie wächst mit dem Quadrat der Spannung.',
        dedupeKey: `${KEY}es-voltmeter-energie`,
      }),
      FW_ES.voltmeter,
    ),
  pairs({
    key: 'es-bauteil-rolle',
    q: 'Ordne jedem Bestandteil eines realen, gedämpften Schwingkreises seine Rolle zu.',
    pairs: [
      ['Kondensator', 'speichert Energie im elektrischen Feld'],
      ['Spule', 'speichert Energie im magnetischen Feld'],
      ['Ohmscher Widerstand des Kreises', 'wandelt Schwingungsenergie in Wärme um'],
      ['Rückkopplung mit Transistor', 'führt im richtigen Takt Energie nach'],
    ],
    extra: 'legt die Eigenfrequenz allein durch seinen Widerstandswert fest',
    explanation:
      'Kondensator und Spule sind die beiden Energiespeicher, ihre Werte C und L bestimmen die Eigenfrequenz. Der Widerstand bedämpft die Schwingung, die Rückkopplung gleicht die Verluste aus. Die Eigenfrequenz hängt nach der Thomson-Gleichung nicht vom Widerstandswert ab.',
    fachwissen: FW_ES.rollen,
  }),
  pairs({
    key: 'es-analogie-feder',
    q: 'Mechanische und elektromagnetische Schwingung sind analog. Ordne jeder Größe des Federpendels die entsprechende Größe des Schwingkreises zu.',
    pairs: [
      ['Elongation y', 'Ladung Q des Kondensators'],
      ['Geschwindigkeit v', 'Stromstärke I'],
      ['Masse m (Trägheit)', 'Induktivität L der Spule'],
      ['Federkonstante D (Härte)', 'Kehrwert 1/C der Kapazität'],
    ],
    extra: 'Kapazität C selbst (nicht ihr Kehrwert)',
    explanation:
      'Die Stromstärke ist die Änderungsrate der Ladung, wie die Geschwindigkeit die Änderungsrate der Elongation ist. Der Masse entspricht die Induktivität: Beide wehren sich gegen Änderungen von v bzw. I. Eine harte Feder entspricht einem kleinen Kondensator, die Federkonstante also dem Kehrwert von C. So passt T = 2π·√(m/D) zu T = 2π·√(L·C).',
    fachwissen: FW_ES.analogie,
  }),
  mc({
    key: 'es-eisenkern-spule',
    q: 'In die Spule eines Schwingkreises wird ein Eisenkern geschoben, wodurch ihre Induktivität größer wird. Wie ändert sich die Eigenfrequenz?',
    correct: 'Sie sinkt, weil die Periodendauer mit √(L·C) wächst, wenn L zunimmt.',
    wrong: [
      'Sie steigt, weil der Eisenkern den ohmschen Widerstand der Spule verkleinert.',
      'Sie bleibt gleich, weil allein der Kondensator die Frequenz festlegt.',
      'Sie sinkt, weil der Eisenkern die Kapazität des Kondensators verkleinert.',
    ],
    explanation:
      'Nach der Thomson-Gleichung gilt f₀ = 1/(2π·√(L·C)). Wird L größer, wird der Nenner größer und die Frequenz kleiner. Die Kapazität und der Widerstand ändern sich durch den Eisenkern nicht.',
    fachwissen: FW_ES.thomson,
  }),
  mc({
    key: 'es-energie-verlust-periode',
    q: 'Bei einem gedämpften Schwingkreis ist die Spannungsamplitude am Kondensator in jeder Periode um 10 % kleiner als in der Periode davor. Wie ändert sich die im Kreis gespeicherte Gesamtenergie von einer Periode zur nächsten?',
    correct: 'Sie nimmt um etwa 19 % ab, weil sie dem Quadrat der Spannungsamplitude proportional ist.',
    wrong: [
      'Sie nimmt um 10 % ab, weil sie der Spannungsamplitude proportional ist.',
      'Sie nimmt um etwa 5 % ab, weil sie nur von der Hälfte der Amplitude abhängt.',
      'Sie nimmt um etwa 34 % ab, weil sie zugleich im Kondensator und in der Spule fehlt.',
    ],
    explanation:
      'Zu Beginn einer Periode steckt die Gesamtenergie im Kondensator: E = ½·C·U². Sinkt die Amplitude auf das 0,90-Fache, sinkt die Energie auf 0,90² = 0,81, also um 19 %. Eine Abnahme um 10 % würde nur bei Proportionalität zur Amplitude folgen. Die Energie in der Spule ist in diesem Wert bereits enthalten.',
    fachwissen: FW_ES.daempfung,
  }),
  mc({
    key: 'es-rueckkopplung-phase',
    q: 'In einer Rückkopplungsschaltung steuert der Schwingkreis einen Transistor, der ihm Energie nachliefert. Warum muss dies genau im Takt der Schwingung geschehen?',
    correct: 'Nur in der passenden Phase verstärkt die Energiezufuhr die Schwingung, sonst bremst sie diese.',
    wrong: [
      'Der Transistor wird sonst durch zu hohe Dauerströme überhitzt und kann zerstört werden.',
      'Die Frequenz soll durch den Transistor und nicht durch L und C bestimmt werden.',
      'Der Kondensator kann Energie nur in den kurzen Pausen zwischen den Schwingungen aufnehmen.',
    ],
    explanation:
      'Wie beim Anschubsen einer Schaukel kommt es auf den Zeitpunkt an. Wird im Takt und in der richtigen Phase nachgeliefert, gleicht die Zufuhr die Verluste aus. Bei falscher Phase würde sie der Schwingung Energie entziehen.',
    fachwissen: FW_ES.rueckkopplung,
  }),
  multi({
    key: 'es-aussagen-ungedaempft',
    q: 'Welche Aussagen über einen ungedämpften Schwingkreis treffen zu?',
    correct: [
      'Wenn die Kondensatorspannung null ist, hat die Stromstärke ihren größten Betrag.',
      'Die Summe aus elektrischer und magnetischer Energie bleibt konstant.',
      'Die Eigenfrequenz hängt nicht von der Anfangsspannung ab.',
    ],
    wrong: [
      'Wenn die Spule ihre größte Energie hat, ist die Kondensatorspannung am größten.',
      'Bei doppelter Anfangsspannung ist die Periodendauer doppelt so groß.',
      'Die Ladungsträger bleiben nach der ersten Viertelperiode in der Spule.',
    ],
    explanation:
      'Ist die Spannung null, ist der Kondensator entladen und seine Energie steckt in der Spule: Dort ist I am größten. Die Gesamtenergie bleibt ohne Verluste konstant. Die Periodendauer hängt nur von L und C ab, nicht von der Anfangsspannung. Die Ladungsträger fließen weiter durch den Kreis.',
    fachwissen: FW_ES.aussagen,
  }),
  sort({
    key: 'es-ranking-maximalstrom',
    q: 'Vier verlustfreie Schwingkreise werden jeweils auf die Spannung 10 V aufgeladen und dann mit ihrer Spule verbunden. Ordne sie nach der größten auftretenden Stromstärke, beginnend mit der kleinsten.',
    labels: [
      'C = 1 µF, L = 100 mH',
      'C = 1 µF, L = 4 mH',
      'C = 1 µF, L = 1 mH',
      'C = 4 µF, L = 1 mH',
    ],
    explanation:
      'Die Anfangsenergie ½·C·U² steckt beim Stromstärkemaximum ganz in der Spule: ½·L·I² = ½·C·U². Daraus folgt I = U·√(C/L). Das ergibt etwa 0,032 A, 0,158 A, 0,316 A und 0,632 A. Ein großes C speichert mehr Energie, ein großes L bremst den Strom.',
    fachwissen: FW_ES.energie,
  }),
  pairs({
    key: 'es-phasen-spannung-strom',
    q: 'Ein Kondensator ist zur Zeit t = 0 mit der Spannung +U₀ aufgeladen (obere Platte positiv) und wird über eine Spule entladen. Die Stromstärke zählt positiv, wenn der Strom (technische Stromrichtung) in der Spule von der oberen zur unteren Platte fließt. Ordne jedem Zeitpunkt den Zustand des ungedämpften Kreises mit der Periodendauer T zu.',
    pairs: [
      ['t = 0', 'U = +U₀, I = 0; die Energie steckt im Kondensator.'],
      ['t = T/4', 'U = 0, I = +I₀ (Maximum); die Energie steckt in der Spule.'],
      ['t = T/2', 'U = −U₀, I = 0; der Kondensator ist umgekehrt gepolt geladen.'],
      ['t = 3T/4', 'U = 0, I = −I₀; der Strom fließt in umgekehrter Richtung.'],
    ],
    extra: 'U = +U₀ und I = +I₀ gleichzeitig.',
    explanation:
      'Die Spannung folgt einer Kosinus-, die Stromstärke einer Sinuskurve, beide sind um eine Viertelperiode gegeneinander verschoben: Ist |U| maximal, ist I null, und umgekehrt. Nach T/4 ist der Kondensator entladen und I erreicht den Höchstwert in der anfänglichen Richtung. Nach T/2 ist er mit umgekehrter Polung voll geladen, nach 3T/4 fließt der Maximalstrom in die Gegenrichtung. Spannung und Stromstärke sind nie gleichzeitig maximal, weil die Energie dann doppelt vorhanden wäre.',
    fachwissen: FW_ES.phasen,
  }),
)

// ─── 3) ph-j12gk-lb1-wellen: Wellen, Überlagerung, stehende Wellen ───────────

const FW_WE = {
  gleichung: fw(
    'Eine harmonische Welle in positive x-Richtung wird beschrieben durch y(x, t) = ŷ·sin(2π·(t/T − x/λ)). Der Taschenrechner muss im Bogenmaß rechnen, oder man wandelt die Phase in Grad um (2π entspricht 360°).',
  ),
  richtung: fw(
    'Die Ausbreitungsrichtung einer Welle ergibt sich aus der Bewegung eines Punktes konstanter Phase. Die Phase ist das Argument der Sinusfunktion.',
  ),
  phase: fw(
    'Zwei Punkte im Abstand Δx längs der Ausbreitungsrichtung schwingen mit dem Phasenunterschied Δφ = 360°·Δx/λ (im Bogenmaß 2π·Δx/λ). Ganzzahlige Vielfache von λ gehören zu gleicher Schwingung, ein halbes λ zu entgegengesetzter.',
  ),
  saite: fw(
    'Auf einer beidseitig eingespannten Saite der Länge L bilden sich stehende Wellen mit Knoten an den Enden. Die n-te Eigenschwingung hat die Wellenlänge λ_n = 2L/n und die Frequenz f_n = n·c/(2L), wobei c die Ausbreitungsgeschwindigkeit der Welle auf der Saite ist.',
  ),
  rohr: fw(
    'Bei Schall in Röhren unterscheidet man Knoten und Bäuche der Auslenkung der Luftteilchen (an diesen Stellen ist der Druck gerade umgekehrt: Druckbauch dort, wo ein Auslenkungsknoten liegt). Am offenen Ende liegt ein Auslenkungsbauch, am geschlossenen Ende ein Auslenkungsknoten. Für die Eigenfrequenzen einer beidseitig offenen Röhre gilt f_n = n·c/(2L), für eine einseitig geschlossene f = (2n − 1)·c/(4L) mit n = 1, 2, 3 usw.',
  ),
  resonanzrohr: fw(
    'In einem Rohr mit Wasserspiegel kann sich eine stehende Schallwelle ausbilden. Am Wasser kann die Luft nicht schwingen (Auslenkungsknoten, Druckbauch), am offenen Ende schwingt sie am stärksten (Auslenkungsbauch, Druckknoten). Die Wellenlänge folgt aus λ = c/f.',
  ),
  knoten: fw(
    'Bei einer stehenden Welle liegen benachbarte Knoten im Abstand λ/2. An festen Enden einer Saite liegen immer Knoten, zwischen zwei benachbarten Knoten befindet sich ein Schwingungsbauch.',
  ),
  momentaufnahme: fw(
    'Eine Momentaufnahme zeigt die Auslenkungen aller Punkte zu einem festen Zeitpunkt. Bei einer stehenden Welle hängt die Auslenkung eines Punktes von seinem Ort und von der Zeit ab.',
  ),
  harmonische: fw(
    'Auf einer beidseitig eingespannten Saite sind nur Schwingungen möglich, bei denen an beiden Enden Knoten liegen. Zu jeder Zahl n von Schwingungsbäuchen gehört eine Wellenlänge λ_n und mit c = λ_n·f_n eine Frequenz f_n.',
  ),
  wellenarten: fw(
    'Bei einer Transversalwelle schwingen die Teilchen senkrecht zur Ausbreitungsrichtung, bei einer Longitudinalwelle parallel dazu. Welche Wellenart sich in einem Stoff ausbreiten kann, hängt von dessen Rückstellkräften ab.',
  ),
  superposition: fw(
    'Treffen Wellen aufeinander, addieren sich ihre Elongationen ungestört (Superposition). Entscheidend ist die Phasendifferenz am Ort, die aus dem Gangunterschied Δs über Δφ = 360°·Δs/λ folgt.',
  ),
  reflexion: fw(
    'Am Ende eines Seils wird eine Welle reflektiert. Das Ergebnis hängt davon ab, ob das Ende festgehalten wird oder sich frei bewegen kann.',
  ),
  stehend: fw(
    'Eine stehende Welle entsteht durch Überlagerung zweier gegenläufiger Wellen gleicher Frequenz und Amplitude, zum Beispiel durch Reflexion am Ende einer Saite. Die Wellenlänge ergibt sich aus c = λ·f.',
  ),
} as const

const wellen: Topic['generate'] = mixedVariants(
  val({
    key: 'we-wellenfunktion-auswerten',
    q: 'Eine Seilwelle breitet sich in positive x-Richtung aus und wird durch y(x, t) = ŷ·sin(2π·(t/T − x/λ)) beschrieben, mit ŷ = 2,0 cm, T = 0,50 s und λ = 1,2 m. Berechne die Elongation am Ort x = 0,30 m zur Zeit t = 0,20 s. Der Taschenrechner steht auf Bogenmaß. Gib das Ergebnis in cm an.',
    value: 1.62,
    unit: 'cm',
    eps: 0.02,
    explanation:
      'Es ist t/T = 0,20 s / 0,50 s = 0,40 und x/λ = 0,30 m / 1,2 m = 0,25. Die Phase beträgt 2π · (0,40 − 0,25) = 2π · 0,15 ≈ 0,942 rad, das entspricht 54°. Damit gilt y = 2,0 cm · sin(0,942) = 2,0 cm · 0,809 ≈ 1,62 cm.',
    fachwissen: FW_WE.gleichung,
  }),
  val({
    key: 'we-phasenunterschied-korken',
    q: 'Auf einem Teich breitet sich eine Wasserwelle mit der Wellenlänge 0,80 m aus. Zwei Korken schwimmen in Ausbreitungsrichtung hintereinander im Abstand 0,30 m. Wie groß ist der Phasenunterschied ihrer Schwingungen? Gib das Ergebnis in Grad (°) an.',
    value: 135,
    unit: '°',
    eps: 1,
    explanation:
      'Der Abstand beträgt Δx/λ = 0,30 m / 0,80 m = 0,375 Wellenlängen. Der Phasenunterschied ist daher Δφ = 360° · 0,375 = 135°. Der hintere Korken wiederholt die Bewegung des vorderen mit einer Verzögerung von 0,375 Periodendauern.',
    fachwissen: FW_WE.phase,
  }),
  val({
    key: 'we-gitarrensaite-grundfrequenz',
    q: 'Eine Gitarrensaite ist 0,65 m lang und an beiden Enden fest eingespannt. Die Querwelle breitet sich auf der gespannten Saite mit der Geschwindigkeit 286 m/s aus. Berechne die Frequenz des Grundtons. Gib das Ergebnis in Hz an.',
    value: 220,
    unit: 'Hz',
    eps: 1,
    explanation:
      'Beim Grundton passt eine halbe Wellenlänge auf die Saite: λ₁ = 2·L = 1,30 m. Damit gilt f₁ = c/λ₁ = 286 m/s / 1,30 m = 220 Hz. Die Schallgeschwindigkeit in Luft (340 m/s) spielt für die Saitenfrequenz keine Rolle.',
    fachwissen: FW_WE.saite,
  }),
  val({
    key: 'we-gedackte-pfeife',
    q: 'Eine gedackte Orgelpfeife (unten geschlossen, oben offen) ist 0,50 m lang. Die Schallgeschwindigkeit in Luft beträgt 340 m/s. Berechne die Frequenz ihres Grundtons. Gib das Ergebnis in Hz an.',
    value: 170,
    unit: 'Hz',
    eps: 1,
    explanation:
      'Am geschlossenen Ende liegt ein Auslenkungsknoten (Druckbauch), am offenen ein Auslenkungsbauch (Druckknoten). Im Grundton passt deshalb genau ein Viertel der Wellenlänge in die Pfeife: λ = 4·L = 2,0 m. Daraus folgt f = c/λ = 340 m/s / 2,0 m = 170 Hz. Eine offene Pfeife derselben Länge hätte λ = 2·L = 1,0 m und den doppelten Grundton von 340 Hz.',
    fachwissen: FW_WE.rohr,
  }),
  val({
    key: 'we-resonanzrohr-zweite',
    q: 'Ein Lautsprecher mit einem Sinuston der Frequenz 440 Hz steht über einem senkrechten Rohr, dessen Wasserstand man absenkt. Die Schallgeschwindigkeit in Luft beträgt 343 m/s. Bei welcher Länge der Luftsäule tritt die zweite Resonanz auf? Gib das Ergebnis in cm an.',
    value: 58.5,
    unit: 'cm',
    eps: 0.4,
    explanation:
      'Resonanz herrscht, wenn am Wasser ein Auslenkungsknoten (Druckbauch) und am offenen Ende ein Auslenkungsbauch (Druckknoten) liegt. Die Wellenlänge ist λ = c/f = 343 m/s / 440 Hz ≈ 0,780 m. Die erste Resonanz tritt bei λ/4 ≈ 19,5 cm auf, die zweite eine halbe Wellenlänge später bei 3λ/4 ≈ 58,5 cm. Der Abstand der beiden Resonanzstellen von etwa 39 cm ist λ/2.',
    fachwissen: FW_WE.resonanzrohr,
  }),
  click({
    key: 'we-saite-knoten-dritte',
    q: 'Eine Saite der Länge 12 cm ist an beiden Enden eingespannt und schwingt in ihrer dritten Eigenschwingung mit drei Schwingungsbäuchen (waagerechte Achse: Ort x entlang der Saite in cm, senkrechte Achse: Auslenkung in mm). Die Enden sind bereits eingezeichnet. Markiere die beiden Schwingungsknoten zwischen den Enden.',
    targets: [
      [4, 0],
      [8, 0],
    ],
    xMax: 12,
    yMin: -3,
    yMax: 3,
    markers: [
      [0, 0],
      [12, 0],
    ],
    solution: 'Knoten bei (4 | 0) und (8 | 0)',
    explanation:
      'Drei Bäuche bedeuten drei halbe Wellenlängen auf der Saite: 3 · λ/2 = 12 cm, also λ/2 = 4 cm. Benachbarte Knoten liegen im Abstand 4 cm, die inneren Knoten also bei x = 4 cm und x = 8 cm.',
    fachwissen: FW_WE.knoten,
    instruction: 'Tippe die beiden Knoten im Gitter an:',
  }),
  click({
    key: 'we-saite-baeuche-vierte',
    q: 'Eine Saite der Länge 16 cm ist an beiden Enden eingespannt und schwingt in ihrer vierten Eigenschwingung (waagerechte Achse: Ort x in cm, senkrechte Achse: Auslenkung in mm). Das Bild zeigt eine Momentaufnahme zu dem Zeitpunkt, zu dem der erste Bauch seine größte Auslenkung nach oben (+3 mm) hat. Markiere die höchsten bzw. tiefsten Punkte aller vier Bäuche in dieser Momentaufnahme.',
    targets: [
      [2, 3],
      [6, -3],
      [10, 3],
      [14, -3],
    ],
    xMax: 16,
    yMin: -4,
    yMax: 4,
    markers: [
      [0, 0],
      [16, 0],
    ],
    solution: 'Bäuche bei (2 | 3), (6 | −3), (10 | 3) und (14 | −3)',
    explanation:
      'Vier Bäuche bedeuten λ/2 = 4 cm. Die Knoten liegen bei x = 4, 8 und 12 cm, die Bäuche genau dazwischen bei 2, 6, 10 und 14 cm. Auf den beiden Seiten eines Knotens schwingen die Teilchen gegenphasig, deshalb hat der zweite Bauch in der Momentaufnahme die Auslenkung −3 mm, der dritte wieder +3 mm und der vierte −3 mm.',
    fachwissen: FW_WE.momentaufnahme,
    instruction: 'Tippe die vier Punkte der Bäuche im Gitter an:',
  }),
  numline({
    key: 'we-saite-frequenzachse',
    q: 'Eine beidseitig eingespannte Saite hat die Grundfrequenz 110 Hz. Platziere auf der Frequenzachse (in Hz) die Frequenzen der Eigenschwingungen mit n = 2, n = 3 und n = 5 Schwingungsbäuchen.',
    min: 0,
    max: 600,
    step: 100,
    snap: 10,
    tolerance: 10,
    labelEvery: 6,
    items: [
      { id: 'n2', label: 'n=2', value: 220 },
      { id: 'n3', label: 'n=3', value: 330 },
      { id: 'n5', label: 'n=5', value: 550 },
    ],
    explanation:
      'Bei einer beidseitig eingespannten Saite gilt f_n = n · f₁. Damit ergeben sich 2 · 110 Hz = 220 Hz, 3 · 110 Hz = 330 Hz und 5 · 110 Hz = 550 Hz. Die Eigenfrequenzen liegen gleichmäßig im Abstand der Grundfrequenz.',
    fachwissen: FW_WE.harmonische,
  }),
  sort({
    key: 'we-pfeifen-ranking',
    q: 'Vier Orgelpfeifen werden im Grundton angeblasen (Schallgeschwindigkeit 340 m/s). Ordne sie nach der Frequenz ihres Grundtons, beginnend mit der kleinsten.',
    labels: [
      'gedackt, Länge 0,50 m',
      'gedackt, Länge 0,30 m',
      'offen, Länge 0,50 m',
      'offen, Länge 0,25 m',
    ],
    explanation:
      'Gedackt gilt f = c/(4L): 170 Hz bei 0,50 m und etwa 283 Hz bei 0,30 m. Offen gilt f = c/(2L): 340 Hz bei 0,50 m und 680 Hz bei 0,25 m. Bei gleicher Länge klingt die gedackte Pfeife eine Oktave tiefer als die offene.',
    fachwissen: FW_WE.rohr,
  }),
  pairs({
    key: 'we-wellenarten-zuordnung',
    q: 'Ordne jeder Welle ihre Wellenart und die Bedingung für ihre Ausbreitung zu.',
    pairs: [
      ['S-Welle eines Erdbebens', 'transversal, breitet sich nur in Festkörpern aus'],
      ['P-Welle eines Erdbebens', 'longitudinal, breitet sich auch in Flüssigkeiten aus'],
      ['Schall in Luft', 'longitudinal, die Luftteilchen schwingen in Ausbreitungsrichtung hin und her'],
      ['Licht im Vakuum', 'transversal, braucht kein Trägermedium'],
    ],
    extra: 'longitudinal, breitet sich nur im Vakuum aus',
    explanation:
      'Scherwellen (S) brauchen Schubspannungen und gibt es daher nur im Festkörper; Druckwellen (P) breiten sich in Festkörpern und Flüssigkeiten aus. Schall in Gasen ist immer longitudinal. Licht ist eine transversale elektromagnetische Welle und braucht kein Medium. Eine Welle, die sich nur im Vakuum ausbreitet, ist keine der vier.',
    fachwissen: FW_WE.wellenarten,
  }),
  cause({
    key: 'we-ueberlagerung-ergebnis',
    q: 'Zwei Wellen gleicher Frequenz und gleicher Amplitude ŷ überlagern sich. Ordne jedem Fall das Ergebnis zu.',
    pairs: [
      ['Gangunterschied Δs = 2·λ', 'Maximum: die Elongationen addieren sich zu 2·ŷ.'],
      ['Gangunterschied Δs = 1,5·λ', 'Auslöschung: die Elongationen sind stets entgegengesetzt gleich.'],
      ['Gangunterschied Δs = 0,25·λ', 'Zwischenfall: die Amplitude beträgt etwa 1,41·ŷ.'],
      ['Gleiche Wellen laufen gegeneinander.', 'Es entsteht eine stehende Welle mit ortsfesten Knoten.'],
    ],
    extra: 'Die Frequenz der Überlagerung verdoppelt sich.',
    leftTitle: 'Fall',
    rightTitle: 'Ergebnis',
    explanation:
      'Bei Δs = 2λ ist die Phasendifferenz 720°, die Wellen sind gleichphasig. Bei Δs = 1,5λ beträgt sie 540° = 180° + 360°, die Wellen löschen sich aus. Bei Δs = 0,25λ ist Δφ = 90°, die Amplitude ist 2·ŷ·cos(45°) ≈ 1,41·ŷ. Gegenläufige gleiche Wellen bilden eine stehende Welle. Die Frequenz ändert sich bei der Überlagerung nicht.',
    fachwissen: FW_WE.superposition,
  }),
  mc({
    key: 'we-reflexion-festes-ende',
    q: 'Ein Wellenberg läuft auf einem langen Seil auf das Ende zu, das fest an einer Wand eingehakt ist. Was beobachtet man nach der Reflexion?',
    correct: 'Ein Wellental läuft zurück, die Welle erfährt einen Phasensprung von 180°.',
    wrong: [
      'Ein Wellenberg läuft zurück, die Welle erfährt keinen Phasensprung.',
      'Der Wellenberg verschwindet, weil die Wand die gesamte Energie aufnimmt.',
      'Ein Wellenberg läuft zurück, aber mit doppelt so großer Amplitude am Seil.',
    ],
    explanation:
      'Am festen Ende kann das Seil nicht ausweichen, die Wand übt eine Gegenkraft aus. Diese erzeugt einen reflektierten Puls mit umgekehrter Auslenkung: Aus dem Berg wird ein Tal. Am losen Ende bliebe der Berg ein Berg.',
    fachwissen: FW_WE.reflexion,
  }),
  mc({
    key: 'we-lautsprecher-gangunterschied',
    q: 'Zwei Lautsprecher senden gleichphasig denselben Sinuston mit der Frequenz 680 Hz aus (Schallgeschwindigkeit 340 m/s). Ein Mikrofon ist 3,00 m vom einen und 3,25 m vom anderen Lautsprecher entfernt. Was misst es?',
    correct: 'Sehr geringe Lautstärke, weil der Gangunterschied eine halbe Wellenlänge beträgt.',
    wrong: [
      'Doppelte Amplitude, weil der Gangunterschied einer ganzen Wellenlänge entspricht.',
      'Die Lautstärke eines einzelnen Lautsprechers, weil die Wege fast gleich lang sind.',
      'Die doppelte Frequenz, weil sich zwei Schallwellen überlagern.',
    ],
    explanation:
      'Die Wellenlänge beträgt λ = 340 m/s / 680 Hz = 0,50 m. Der Gangunterschied ist Δs = 3,25 m − 3,00 m = 0,25 m = λ/2. Die Wellen treffen gegenphasig ein und löschen sich nahezu aus.',
    fachwissen: FW_WE.superposition,
  }),
  mc({
    key: 'we-saite-halbe-laenge',
    q: 'Eine Gitarristin drückt eine Saite genau in der Mitte auf das Griffbrett, sodass nur die halbe Saitenlänge schwingt. Spannung und Material bleiben gleich. Wie ändert sich der Grundton?',
    correct: 'Die Frequenz verdoppelt sich, der Ton liegt eine Oktave höher.',
    wrong: [
      'Die Frequenz halbiert sich, der Ton liegt eine Oktave tiefer.',
      'Die Frequenz wird viermal so groß, weil die Länge quadratisch eingeht.',
      'Die Frequenz bleibt gleich, nur die Lautstärke nimmt ab.',
    ],
    explanation:
      'Die Ausbreitungsgeschwindigkeit auf der Saite bleibt gleich, die Wellenlänge des Grundtons λ = 2·L halbiert sich. Aus f = c/λ folgt die doppelte Frequenz. Eine halbe Länge gehört zum Frequenzverhältnis 2 : 1, also zu einer Oktave.',
    fachwissen: FW_WE.saite,
  }),
  mc({
    key: 'we-wellenfunktion-richtung',
    q: 'Eine Welle wird durch y(x, t) = ŷ·sin(2π·(t/T + x/λ)) beschrieben. In welche Richtung läuft sie?',
    correct: 'In negative x-Richtung, weil x mit wachsendem t abnehmen muss, damit die Phase gleich bleibt.',
    wrong: [
      'In positive x-Richtung, weil t und x in der Klammer beide mit positivem Vorzeichen stehen.',
      'Sie läuft nicht, weil die Funktion eine stehende Welle mit festen Knoten beschreibt.',
      'In positive x-Richtung, weil die Phase mit wachsender Zeit immer weiter zunimmt.',
    ],
    explanation:
      'Ein Punkt gleicher Phase erfüllt t/T + x/λ = konstant. Wächst t, muss x kleiner werden, damit die Summe gleich bleibt: Der Punkt wandert in negative x-Richtung. Eine stehende Welle hätte ein Produkt aus einer Orts- und einer Zeitfunktion.',
    fachwissen: FW_WE.richtung,
  }),
  multi({
    key: 'we-stehende-aussagen',
    q: 'Welche Aussagen über eine stehende Welle auf einer Saite treffen zu?',
    correct: [
      'Benachbarte Knoten haben den Abstand λ/2.',
      'Zwischen zwei benachbarten Knoten schwingen alle Teilchen gleichphasig.',
      'Die Knoten sind ortsfest und bewegen sich nicht entlang der Saite.',
    ],
    wrong: [
      'Alle Punkte der Saite schwingen mit derselben Amplitude.',
      'Benachbarte Knoten haben den Abstand λ.',
      'Die Knoten wandern mit der Wellengeschwindigkeit c entlang der Saite.',
    ],
    explanation:
      'Die Knoten liegen im Abstand λ/2 und bleiben an ihrem Ort. Die Amplitude hängt vom Ort ab: In den Knoten ist sie null, in den Bäuchen maximal. Zwischen zwei Knoten schwingen alle Teilchen im Takt, auf beiden Seiten eines Knotens gegenphasig.',
    fachwissen: FW_WE.stehend,
  }),
)

// ─── 4) ph-j12gk-lb1-welle: Licht als elektromagnetische Welle ───────────────

const FW_WL = {
  vektor: fw(
    'Die elektrische Feldstärke E und die magnetische Flussdichte B einer elektromagnetischen Welle schwingen senkrecht zur Ausbreitungsrichtung. Dreht man die Richtung von E auf kürzestem Weg in die Richtung von B, so zeigt eine dabei mitgedrehte Rechtsschraube in Ausbreitungsrichtung.',
  ),
  verhaeltnis: fw(
    'In einer elektromagnetischen Welle im Vakuum sind E und B in Phase und über E = c·B verknüpft. Dabei gilt 1 µT = 10⁻⁶ T und c = 3,00·10⁸ m/s.',
  ),
  maxwell: fw(
    'Maxwell zeigte, dass die Ausbreitungsgeschwindigkeit elektromagnetischer Wellen im Vakuum nur von den Feldkonstanten abhängt: c = 1/√(ε₀·μ₀). Die Feldkonstanten ε₀ und μ₀ lassen sich in rein elektrischen und magnetischen Versuchen messen.',
  ),
  polarisation: fw(
    'Polarisation bedeutet, dass die Schwingung der Feldstärke auf eine bestimmte Richtung beschränkt ist. Man unterscheidet unpolarisiertes, teilweise polarisiertes und linear polarisiertes Licht.',
  ),
  malus: fw(
    'Ein Polarisationsfilter lässt nur die Schwingungsrichtung des E-Feldes durch, die zu seiner Durchlassrichtung passt. Bei unpolarisiertem Licht halbiert der erste Filter die Intensität; für linear polarisiertes Licht gilt hinter einem Analysator I = I₀·cos²α, wobei α der Winkel zwischen Schwingungsrichtung und Durchlassrichtung ist.',
  ),
  intensitaet: fw(
    'Die Intensität einer Welle ist die pro Fläche transportierte Leistung. Sie hängt von der Amplitude der Welle ab.',
  ),
  reflexion: fw(
    'Ein Polarisationsfilter lässt nur eine Schwingungsrichtung des E-Feldes durch und sperrt die dazu senkrechte. Eine einfach getönte Scheibe dagegen schwächt alle Schwingungsrichtungen gleich.',
  ),
  longitudinal: fw(
    'Ein Polarisationsfilter lässt nur Schwingungen in einer bestimmten Richtung durch. Bei einer Transversalwelle schwingen die Teilchen oder Felder senkrecht zur Ausbreitungsrichtung, bei einer Longitudinalwelle parallel dazu.',
  ),
  aussagen: fw(
    'Elektromagnetische Wellen bestehen aus gekoppelten Schwingungen elektrischer und magnetischer Felder. Licht ist ein Beispiel dafür.',
  ),
  folgerung: fw(
    'Aus Beobachtungen und Versuchen am Licht schließt man auf Eigenschaften seines Modells. Jede Beobachtung liefert einen Hinweis auf eine bestimmte Eigenschaft, nicht auf alle zugleich.',
  ),
  quellen: fw(
    'Licht aus verschiedenen Quellen kann unterschiedlich polarisiert sein. Ein Polarisationsfilter erzeugt aus unpolarisiertem Licht linear polarisiertes Licht.',
  ),
} as const

const welle: Topic['generate'] = mixedVariants(
  val({
    key: 'wl-laser-b-feld',
    q: 'In einem Laserstrahl im Vakuum hat die elektrische Feldstärke den Höchstwert 450 V/m. Mit c = 3,00·10⁸ m/s: Wie groß ist an derselben Stelle der Höchstwert der magnetischen Flussdichte? Gib das Ergebnis in µT an (1 µT = 10⁻⁶ T).',
    value: 1.5,
    unit: 'µT',
    eps: 0.02,
    explanation:
      'Im Vakuum gilt E = c·B, also B = E/c = 450 V/m / (3,00·10⁸ m/s) = 1,5·10⁻⁶ T = 1,5 µT. E und B erreichen ihre Höchstwerte gleichzeitig, weil sie in Phase schwingen.',
    fachwissen: FW_WL.verhaeltnis,
  }),
  val({
    key: 'wl-maxwell-c',
    q: 'Aus rein elektrischen und magnetischen Messungen kennt man ε₀ = 8,85·10⁻¹² As/(Vm) und μ₀ = 4π·10⁻⁷ Vs/(Am). Berechne daraus die Ausbreitungsgeschwindigkeit elektromagnetischer Wellen im Vakuum. Gib das Ergebnis in Einheiten von 10⁸ m/s an.',
    value: 3,
    unit: '10⁸ m/s',
    eps: 0.01,
    explanation:
      'Es ist ε₀·μ₀ = 8,85·10⁻¹² · 1,2566·10⁻⁶ s²/m² ≈ 1,112·10⁻¹⁷ s²/m². Die Wurzel ist ≈ 3,335·10⁻⁹ s/m, ihr Kehrwert c ≈ 3,00·10⁸ m/s, also 3,00 in Einheiten von 10⁸ m/s. Dieser Wert stimmt mit der gemessenen Lichtgeschwindigkeit überein, deshalb deutete Maxwell Licht als elektromagnetische Welle.',
    fachwissen: FW_WL.maxwell,
  }),
  val({
    key: 'wl-drei-filter',
    q: 'Unpolarisiertes Licht der Intensität I₀ durchläuft nacheinander drei Polarisationsfilter. Die Durchlassrichtung des zweiten Filters ist gegen die des ersten um 45° gedreht, die des dritten gegen die des zweiten wieder um 45° (gegen den ersten also 90°). Wie viel Prozent von I₀ kommen hinter dem dritten Filter an? Gib das Ergebnis in Prozent an.',
    value: 12.5,
    unit: '%',
    eps: 0.2,
    explanation:
      'Hinter dem ersten Filter ist das Licht polarisiert, die Intensität beträgt 50 % von I₀. Der zweite Filter lässt cos²(45°) = 0,5 durch, also 25 % von I₀, der dritte nochmals cos²(45°) = 0,5, also 12,5 % von I₀. Ohne den mittleren Filter käme bei gekreuzten Filtern nichts durch.',
    fachwissen: FW_WL.malus,
  }),
  (): Task =>
    withFw(
      angleProtractorTask({
        question:
          'Linear polarisiertes Licht fällt auf einen Analysator. Die Abbildung zeigt die Schwingungsrichtung des Lichts (erster Schenkel). Stelle die Durchlassrichtung des Analysators (zweiter Schenkel) so ein, dass genau ein Viertel der Intensität durchgelassen wird. Der Winkel zwischen den Schenkeln soll dabei kleiner als 90° sein.',
        mode: 'draw',
        angle: 60,
        tolerance: 2,
        solution: '60°',
        explanation:
          'Gesucht ist α mit cos²α = 0,25, also cos α = 0,5. Daraus folgt α = 60°. Bei 45° würde die Hälfte durchgelassen, bei 60° nur noch ein Viertel, bei 90° nichts mehr.',
        dedupeKey: `${KEY}wl-winkel-viertel`,
      }),
      FW_WL.malus,
    ),
  numline({
    key: 'wl-malus-achse',
    q: 'Linear polarisiertes Licht der Intensität I₀ trifft auf einen Analysator. Platziere auf der Achse für die durchgelassene Intensität (in Prozent von I₀) die vier Fälle, in denen der Winkel zwischen Schwingungsrichtung und Durchlassrichtung 18°, 40°, 60° bzw. 78° beträgt. Gerundet auf 5 % genau.',
    min: 0,
    max: 100,
    step: 10,
    snap: 5,
    tolerance: 5,
    labelEvery: 5,
    items: [
      { id: 'a18', label: '18°', value: 90 },
      { id: 'a40', label: '40°', value: 60 },
      { id: 'a60', label: '60°', value: 25 },
      { id: 'a78', label: '78°', value: 5 },
    ],
    explanation:
      'Die Intensität ist I = I₀·cos²α. Es gilt cos²(18°) ≈ 0,90, cos²(40°) ≈ 0,59, cos²(60°) = 0,25 und cos²(78°) ≈ 0,04. Gerundet ergeben sich 90 %, 60 %, 25 % und 5 %. Je größer der Winkel, desto stärker wird das Licht gesperrt.',
    fachwissen: FW_WL.malus,
  }),
  sort({
    key: 'wl-filter-ranking',
    q: 'Unpolarisiertes Licht der Intensität I₀ durchläuft die folgenden Anordnungen. Ordne sie nach der Intensität hinter dem letzten Filter, beginnend mit der größten.',
    labels: [
      'Ein einzelner Filter',
      'Zwei Filter, gegeneinander um 30° gedreht',
      'Zwei Filter, gegeneinander um 60° gedreht',
      'Zwei Filter, gegeneinander um 90° gedreht',
    ],
    explanation:
      'Ein einzelner Filter lässt 50 % durch. Bei zwei Filtern gilt I = ½·I₀·cos²α: für 30° ergibt sich 37,5 %, für 60° 12,5 % und für 90° 0 %. Je weiter die Filter verdreht sind, desto weniger Licht kommt an.',
    fachwissen: FW_WL.malus,
  }),
  mc({
    key: 'wl-b-feld-richtung',
    q: 'Eine elektromagnetische Welle breitet sich in positive z-Richtung aus. Ihr elektrisches Feld schwingt in der x-Richtung. In welcher Richtung schwingt das magnetische Feld?',
    correct: 'In der y-Richtung, senkrecht zu E und zu z.',
    wrong: [
      'In der x-Richtung, parallel zum elektrischen Feld der Welle.',
      'In der z-Richtung, längs der Ausbreitungsrichtung der Welle.',
      'In keiner festen Richtung, sie ändert sich dauernd.',
    ],
    explanation:
      'E, B und die Ausbreitungsrichtung stehen paarweise senkrecht aufeinander. Dreht man x auf kürzestem Weg in y, zeigt die Rechtsschraube in z-Richtung. Das B-Feld schwingt also entlang y, in Phase mit dem E-Feld.',
    fachwissen: FW_WL.vektor,
  }),
  mc({
    key: 'wl-polfilter-strasse',
    q: 'Fahrerinnen und Fahrer mit Polarisations-Sonnenbrille sind auf nasser Straße weniger geblendet als mit einer einfach getönten Brille. Wie erklärt man das?',
    correct: 'Das an der Wasserfläche reflektierte Licht ist überwiegend waagerecht polarisiert und wird gesperrt.',
    wrong: [
      'Der Filter absorbiert alle Farben gleichmäßig und dunkelt dadurch jedes Licht gleich stark ab.',
      'Reflektiertes Licht ist longitudinal polarisiert und wird vom Filter vollständig gesperrt.',
      'Der Filter lenkt das Licht der Straße um, lässt aber das direkte Licht der Sonne durch.',
    ],
    explanation:
      'Beim Reflexionslicht an glatten Flächen überwiegt eine Schwingungsrichtung (parallel zur Fläche). Ein Filter mit senkrechter Durchlassrichtung sperrt sie stark, während das übrige Licht teilweise durchkommt. Eine einfach getönte Brille dunkelt alle Richtungen gleich ab.',
    fachwissen: FW_WL.reflexion,
  }),
  mc({
    key: 'wl-schall-nicht-polarisierbar',
    q: 'Man kann Licht mit einem Polarisationsfilter polarisieren, Schall in Luft aber nicht. Wie erklärt man das?',
    correct: 'Schall ist eine Longitudinalwelle, bei der es keine Schwingungsrichtung quer zur Ausbreitung gibt.',
    wrong: [
      'Die Frequenz des Schalls ist zu klein, sodass er durch einen Filter nicht beeinflusst wird.',
      'Schall breitet sich in Luft nur in einer einzigen Richtung aus.',
      'Polarisation gibt es nur bei Wellen, die sich ohne ein Medium ausbreiten.',
    ],
    explanation:
      'Polarisation schränkt die Schwingung quer zur Ausbreitungsrichtung auf eine Richtung ein. Bei Schall in Luft schwingen die Luftteilchen längs der Ausbreitung, es gibt keine Querrichtung, die man auswählen könnte. Die Polarisierbarkeit des Lichts zeigt dagegen, dass es eine Transversalwelle ist.',
    fachwissen: FW_WL.longitudinal,
  }),
  mc({
    key: 'wl-intensitaet-quadrat',
    q: 'Die Amplitude der elektrischen Feldstärke einer Lichtwelle wird bei gleicher Wellenlänge verdoppelt. Wie ändert sich die Intensität?',
    correct: 'Sie wird viermal so groß, weil sie dem Quadrat der Amplitude proportional ist.',
    wrong: [
      'Sie wird doppelt so groß, weil sie der Feldstärkeamplitude proportional ist.',
      'Sie bleibt gleich, weil die Intensität nur von der Frequenz des Lichts abhängt.',
      'Sie wird achtmal so groß, weil E und B beide verdoppelt werden.',
    ],
    explanation:
      'Die Intensität ist proportional zu E₀². Verdoppelt man E₀, wächst sie auf das 2² = 4-Fache. Dass auch B doppelt so groß wird, ist bereits in diesem Faktor enthalten und wird nicht noch einmal gezählt.',
    fachwissen: FW_WL.intensitaet,
  }),
  multi({
    key: 'wl-em-aussagen',
    q: 'Welche Aussagen über Licht als elektromagnetische Welle treffen zu?',
    correct: [
      'E-Feld und B-Feld schwingen in Phase und senkrecht zueinander.',
      'Im Vakuum breitet sich Licht mit der Geschwindigkeit c aus.',
      'Licht ist eine Transversalwelle und lässt sich deshalb polarisieren.',
    ],
    wrong: [
      'Das B-Feld ist stets um eine Viertelperiode gegenüber dem E-Feld verschoben.',
      'Licht braucht zur Ausbreitung ein Trägermedium wie Luft oder Äther.',
      'Beim Eintritt in Wasser ändert sich die Frequenz des Lichts.',
    ],
    explanation:
      'In einer ebenen elektromagnetischen Welle erreichen E und B ihre Maxima gleichzeitig. Die Welle braucht kein Medium, im Vakuum gilt c. Weil die Felder quer zur Ausbreitung schwingen, ist Licht polarisierbar. Beim Medienwechsel bleibt die Frequenz erhalten, es ändern sich Geschwindigkeit und Wellenlänge.',
    fachwissen: FW_WL.aussagen,
  }),
  multi({
    key: 'wl-lcd-brille',
    q: 'Man betrachtet einen LCD-Monitor durch eine Polarisationsbrille und neigt dabei langsam den Kopf zur Seite. Welche Beobachtungen und Schlüsse treffen zu?',
    correct: [
      'Bei einer bestimmten Neigung erscheint das Bild fast schwarz.',
      'Das Licht des Monitors ist linear polarisiert.',
      'Zwischen hell und dunkel wiederholt sich der Verlauf bei einer Drehung um 180°.',
    ],
    wrong: [
      'Das Bild wird nur bei einer Drehung um 360° wieder genauso hell wie zu Beginn.',
      'Die Farben des Bildes verschwinden zuerst, die Helligkeit bleibt dabei gleich.',
      'Das Monitorlicht ist unpolarisiert, sonst könnte man es nicht sehen.',
    ],
    explanation:
      'Das Licht eines LCD-Monitors verlässt ihn linear polarisiert. Die Brille wirkt als Analysator: Ihre Durchlassrichtung ist bei einer Neigung senkrecht dazu (dunkel) und nach einer weiteren Drehung um 90° parallel (hell). Der Verlauf cos²α wiederholt sich nach 180°. Auch polarisiertes Licht ist sichtbar.',
    fachwissen: FW_WL.quellen,
  }),
  pairs({
    key: 'wl-lichtquelle-polarisation',
    q: 'Ordne jedem Licht seinen Polarisationszustand zu.',
    pairs: [
      ['Licht einer Glühlampe', 'unpolarisiert, alle Schwingungsrichtungen gleichmäßig'],
      ['Licht hinter einem Polarisationsfilter', 'linear polarisiert in Durchlassrichtung'],
      ['Himmelslicht senkrecht zur Sonnenrichtung', 'teilweise polarisiert durch Streuung'],
      ['Von einer glatten Wasserfläche reflektiertes Licht', 'überwiegend parallel zur Fläche polarisiert'],
    ],
    extra: 'longitudinal polarisiert, Schwingung längs des Strahls',
    explanation:
      'Die Glühlampe sendet unabhängig voneinander Licht mit allen Schwingungsrichtungen aus. Ein Filter lässt nur eine Richtung durch. Gestreutes Himmelslicht ist teilweise polarisiert, bei der Reflexion an Glas oder Wasser überwiegt eine Schwingungsrichtung (parallel zur Fläche). Eine longitudinale Polarisation gibt es bei Licht nicht.',
    fachwissen: FW_WL.polarisation,
  }),
  cause({
    key: 'wl-beobachtung-schluss',
    q: 'Aus Beobachtungen schließt man auf Eigenschaften des Lichts. Ordne jeder Beobachtung den Schluss zu.',
    pairs: [
      ['Licht der Sonne erreicht die Erde durch das Vakuum.', 'Lichtwellen brauchen kein Trägermedium.'],
      ['Zwei gekreuzte Polarisationsfilter sperren das Licht.', 'Licht ist eine Transversalwelle.'],
      ['Zwei Lichtbündel löschen sich bei bestimmten Gangunterschieden gegenseitig aus.', 'Licht zeigt Interferenz und hat Wellencharakter.'],
      ['Funkwellen und Licht breiten sich im Vakuum gleich schnell aus.', 'Beide sind elektromagnetische Wellen.'],
    ],
    extra: 'Licht ist eine Longitudinalwelle.',
    leftTitle: 'Beobachtung',
    rightTitle: 'Schluss',
    explanation:
      'Dass Licht das Vakuum durchquert, zeigt, dass kein Trägermedium nötig ist. Die Sperrung durch gekreuzte Filter ist nur bei Transversalwellen möglich. Die gegenseitige Auslöschung ist nur durch Interferenz von Wellen erklärbar. Die gleiche Ausbreitungsgeschwindigkeit weist auf gleiche Natur hin. Eine Longitudinalwelle ließe sich nicht polarisieren.',
    fachwissen: FW_WL.folgerung,
  }),
)

// ─── 5) ph-j12gk-lb1-interferenz: Doppelspalt und Gitter ─────────────────────

const FW_IN = {
  gitter: fw(
    'Bei einem Gitter mit der Gitterkonstanten d (Abstand benachbarter Spalte, d = 1/Strichzahl pro Länge) liegen die Hauptmaxima bei den Winkeln α_k mit d·sin α_k = k·λ, k = 0, 1, 2 …. Winkel bestimmt man mit sin⁻¹ am Taschenrechner im Gradmaß.',
  ),
  doppelspalt: fw(
    'Beim Doppelspalt mit dem Spaltabstand d liegen die Maxima bei d·sin α = k·λ und die Minima bei d·sin α = (k − ½)·λ mit k = 1, 2 …. Für kleine Winkel gilt sin α ≈ a/L, wobei a der Abstand vom zentralen Maximum und L der Abstand des Schirms ist.',
  ),
  wellenlaenge: fw(
    'Mit bekanntem Gitter kann man aus dem Beugungswinkel einer Ordnung k die Wellenlänge bestimmen: λ = d·sin α/k. Die Gitterkonstante erhält man aus der Strichzahl pro Millimeter durch d = 1 mm geteilt durch diese Zahl.',
  ),
  ueberlappung: fw(
    'Weißes Licht enthält alle Wellenlängen von etwa 400 nm (violett) bis 700 nm (rot). Jede Ordnung bildet ein Spektrum, und Spektren verschiedener Ordnungen können sich überlappen, wenn die Anfangswinkel einer höheren Ordnung vor den Endwinkeln einer niedrigeren liegen.',
  ),
  energie: fw(
    'Wellen transportieren Energie. Die Intensität auf dem Schirm ist die pro Fläche ankommende Leistung; sie hängt vom Ort auf dem Schirm ab.',
  ),
  ordnung: fw(
    'Aus d·sin α = k·λ folgt sin α = k·λ/d. Weil der Sinus höchstens 1 sein kann, gibt es nur Ordnungen mit k·λ/d < 1; bei sin α = 1 läuft das Licht streifend an der Gitterebene entlang und erreicht den Schirm nicht.',
  ),
  scharf: fw(
    'Ein Gitter besteht aus vielen parallelen Spalten im gleichen Abstand d. Die Gesamtwelle hinter dem Gitter ergibt sich aus der Überlagerung der Teilwellen aller beleuchteten Spalte.',
  ),
  aenderung: fw(
    'Der Abstand der Maxima eines Doppelspalts hängt von Wellenlänge λ, Schirmabstand L und Spaltabstand d ab. In einem Medium mit der Brechzahl n ist die Wellenlänge λ/n.',
  ),
  schirm: fw(
    'Im Schirmbild liegt das zentrale Maximum (k = 0) in der Mitte. Bei kleinen Winkeln sind benachbarte Maxima gleich weit voneinander entfernt, der Abstand ist λ·L/d.',
  ),
  sinus: fw(
    'Die Maxima eines Gitters liegen bei d·sin α_k = k·λ. Der Sinus eines Winkels ist höchstens 1.',
  ),
  doppel: fw(
    'Im Doppelspaltversuch überlagern sich die von beiden Spalten ausgehenden Wellen. Wo sie gleichphasig eintreffen, gibt es ein Maximum, wo sie gegenphasig eintreffen, ein Minimum.',
  ),
  gitterAussagen: fw(
    'Ein Gitter besteht aus vielen Spalten im Abstand d. Bei senkrechtem Lichteinfall gilt für die Maxima der k-ten Ordnung d·sin α = k·λ.',
  ),
} as const

const interferenz: Topic['generate'] = mixedVariants(
  val({
    key: 'in-cd-laserpointer',
    q: 'Ein roter Laserpointer (λ = 650 nm) beleuchtet senkrecht eine CD. Die Spuren der CD wirken wie ein Reflexionsgitter mit dem Spurabstand d = 1,60 µm. Unter welchem Winkel zur Einfallsrichtung liegt das Maximum 1. Ordnung? Gib das Ergebnis in Grad (°) an.',
    value: 24,
    unit: '°',
    eps: 0.2,
    explanation:
      'Aus d·sin α = k·λ folgt für k = 1: sin α = 650 nm / 1 600 nm ≈ 0,406. Damit ist α = sin⁻¹(0,406) ≈ 24,0°. Für k = 2 ergäbe sich sin α ≈ 0,81 und α ≈ 54,3°; für k = 3 wäre sin α = 1,22 größer als 1, diese Ordnung gibt es nicht.',
    fachwissen: FW_IN.gitter,
  }),
  val({
    key: 'in-quecksilber-gruen',
    q: 'Das grüne Licht einer Quecksilberdampflampe fällt senkrecht auf ein Gitter mit 500 Linien pro Millimeter. Das Maximum 2. Ordnung wird unter dem Winkel 33,1° beobachtet. Berechne die Wellenlänge. Gib das Ergebnis in nm an.',
    value: 546,
    unit: 'nm',
    eps: 2,
    explanation:
      'Die Gitterkonstante beträgt d = 1 mm / 500 = 2,00 µm = 2 000 nm. Aus d·sin α = k·λ folgt λ = d·sin α / k = 2 000 nm · sin 33,1° / 2 = 2 000 nm · 0,5461 / 2 ≈ 546 nm. Das ist grünes Licht.',
    fachwissen: FW_IN.wellenlaenge,
  }),
  val({
    key: 'in-ueberlappung-3-ordnung',
    q: 'Weißes Licht (400 nm bis 700 nm) fällt senkrecht auf ein Gitter mit 400 Linien pro Millimeter. Unter welchem Winkel beginnt das Spektrum 3. Ordnung (violettes Ende bei 400 nm)? Gib den Winkel in Grad (°) an.',
    value: 28.7,
    unit: '°',
    eps: 0.3,
    explanation:
      'Die Gitterkonstante ist d = 1 mm / 400 = 2 500 nm. Für Violett in 3. Ordnung gilt sin α = 3 · 400 nm / 2 500 nm = 0,48, also α ≈ 28,7°. Das Spektrum 2. Ordnung reicht bis sin α = 2 · 700 nm / 2 500 nm = 0,56, also bis 34,1°. Zwischen 28,7° und 34,1° überlagern sich beide Spektren: Dort liegt Violett 3. Ordnung über Rot 2. Ordnung.',
    fachwissen: FW_IN.ueberlappung,
  }),
  val({
    key: 'in-doppelspalt-zentralbreite',
    q: 'Ein grüner Laser (λ = 532 nm) beleuchtet einen Doppelspalt mit dem Spaltabstand 0,25 mm. Der Schirm ist 2,50 m entfernt. Wie groß ist der Abstand der beiden ersten Minima rechts und links vom zentralen Maximum? Rechne mit der Näherung kleiner Winkel und gib das Ergebnis in mm an.',
    value: 5.32,
    unit: 'mm',
    eps: 0.05,
    explanation:
      'Das erste Minimum liegt bei d·sin α = λ/2, also sin α ≈ a/L = λ/(2·d). Es folgt a = λ·L/(2·d) = 532·10⁻⁹ m · 2,50 m / (2 · 0,25·10⁻³ m) = 2,66 mm. Beide Minima zusammen sind 2 · 2,66 mm = 5,32 mm voneinander entfernt; das ist genau der Abstand λ·L/d zwischen zwei benachbarten Maxima.',
    fachwissen: FW_IN.doppelspalt,
  }),
  click({
    key: 'in-schirm-doppelspalt',
    q: 'Blaugrünes Laserlicht (λ = 500 nm) fällt auf einen Doppelspalt mit dem Spaltabstand 0,10 mm, der Schirm ist 2,0 m entfernt. Das Gitter zeigt den Schirm (waagerechte Achse: Ort auf dem Schirm in cm, Mitte des Musters bei x = 0, senkrechte Achse ohne Bedeutung). Markiert ist das zentrale Maximum. Markiere die Orte der ersten drei Maxima rechts davon.',
    targets: [
      [1, 0],
      [2, 0],
      [3, 0],
    ],
    xMax: 5,
    yMin: -1,
    yMax: 1,
    markers: [[0, 0]],
    solution: 'Maxima bei (1 | 0), (2 | 0) und (3 | 0)',
    explanation:
      'Für kleine Winkel liegt das k-te Maximum bei a_k = k·λ·L/d. Mit λ·L/d = 500·10⁻⁹ m · 2,0 m / 0,10·10⁻³ m = 0,010 m = 1,0 cm folgen die Orte 1,0 cm, 2,0 cm und 3,0 cm. Die Maxima sind gleich weit voneinander entfernt.',
    fachwissen: FW_IN.schirm,
    instruction: 'Tippe die drei Orte im Gitter an:',
  }),
  numline({
    key: 'in-sinus-ordnungen',
    q: 'Ein Gitter mit der Gitterkonstanten 2,4 µm wird senkrecht mit Licht der Wellenlänge 600 nm beleuchtet. Platziere auf der Achse für sin α die Maxima der Ordnungen k = 1, k = 2 und k = 3.',
    min: 0,
    max: 1,
    step: 0.1,
    snap: 0.05,
    tolerance: 0.025,
    labelEvery: 10,
    items: [
      { id: 'k1', label: 'k=1', value: 0.25 },
      { id: 'k2', label: 'k=2', value: 0.5 },
      { id: 'k3', label: 'k=3', value: 0.75 },
    ],
    explanation:
      'Es gilt sin α_k = k·λ/d mit λ/d = 600 nm / 2 400 nm = 0,25. Damit liegen die Maxima bei sin α = 0,25, 0,50 und 0,75. Die dazugehörigen Winkel betragen 14,5°, 30,0° und 48,6°, sie wachsen also nicht gleichmäßig. Die 4. Ordnung (sin α = 1) wäre nicht mehr zu sehen.',
    fachwissen: FW_IN.sinus,
  }),
  cause({
    key: 'in-doppelspalt-aenderung',
    q: 'Bei einem Doppelspaltversuch mit kleinen Winkeln wird eine Größe verändert. Ordne jeder Änderung die Wirkung auf den Abstand benachbarter Maxima zu.',
    pairs: [
      ['Der Spaltabstand wird verdoppelt.', 'Der Abstand halbiert sich.'],
      ['Der Schirm wird doppelt so weit entfernt aufgestellt.', 'Der Abstand verdoppelt sich.'],
      ['Statt rotem Licht (650 nm) wird grünes (520 nm) verwendet.', 'Der Abstand sinkt auf das 0,8-Fache.'],
      ['Die gesamte Anordnung taucht in Wasser (n = 1,33).', 'Der Abstand sinkt auf etwa das 0,75-Fache.'],
    ],
    extra: 'Der Abstand bleibt gleich, nur die Helligkeit steigt.',
    leftTitle: 'Änderung',
    rightTitle: 'Wirkung',
    explanation:
      'Der Abstand ist a = λ·L/d. Doppeltes d halbiert ihn, doppeltes L verdoppelt ihn. Der Quotient 520/650 ergibt den Faktor 0,8. In Wasser verkürzt sich die Wellenlänge auf λ/n, also auf etwa 1/1,33 ≈ 0,75 des Wertes in Luft; der Abstand schrumpft im selben Verhältnis. Gleich bleibt er bei keiner dieser Änderungen.',
    fachwissen: FW_IN.aenderung,
  }),
  mc({
    key: 'in-energie-minimum',
    q: 'Am Doppelspalt entstehen auf dem Schirm dunkle Minima. Wohin gelangt die Energie, die ohne zweiten Spalt dorthin gelangen würde?',
    correct: 'Sie wird auf dem Schirm umverteilt, die Maxima sind heller als bei einem Spalt.',
    wrong: [
      'Sie wird im Spaltmaterial absorbiert und dort in thermische Energie umgewandelt.',
      'Sie geht verloren, weil sich zwei Wellen gegenseitig vernichten können.',
      'Sie wird zur Lichtquelle zurückreflektiert und dort wieder aufgenommen oder abgegeben.',
    ],
    explanation:
      'Interferenz ändert nur die räumliche Verteilung der Energie. In den Minima fehlt Energie, in den Maxima kommt dafür mehr an. Im Mittel über das Muster bleibt die Gesamtleistung erhalten.',
    fachwissen: FW_IN.energie,
  }),
  mc({
    key: 'in-gitter-ordnungen-1000',
    q: 'Rotes Licht (700 nm) fällt senkrecht auf ein Gitter mit 1 000 Linien pro Millimeter. Welche Ordnungen sind auf dem Schirm zu sehen?',
    correct: 'Die 0. Ordnung und je ein Maximum 1. Ordnung links und rechts, denn für k = 2 wäre sin α = 1,4.',
    wrong: [
      'Die 0., 1. und 2. Ordnung beidseitig, weil Rot mit 700 nm eine große Wellenlänge hat.',
      'Nur die 0. Ordnung, weil die Gitterkonstante kleiner als die doppelte Wellenlänge ist.',
      'Beliebig viele Ordnungen, die Winkel nehmen mit k immer weiter zu.',
    ],
    explanation:
      'Die Gitterkonstante ist d = 1 µm = 1 000 nm. Für k = 1 gilt sin α = 0,70 (α ≈ 44,4°). Für k = 2 wäre sin α = 1,4, was unmöglich ist: Die 2. Ordnung existiert nicht. Man sieht das zentrale Maximum und je ein Maximum 1. Ordnung beidseitig.',
    fachwissen: FW_IN.ordnung,
  }),
  mc({
    key: 'in-gitter-scharfe-maxima',
    q: 'Für die genaue Messung von Wellenlängen nimmt man ein Gitter mit vielen Spalten statt eines Doppelspalts. Was ist der Grund?',
    correct: 'Die Hauptmaxima werden bei vielen Spalten schmal und scharf, sodass nahe Wellenlängen trennbar sind.',
    wrong: [
      'Die Maxima liegen bei vielen Spalten unter kleineren Winkeln und sind dadurch leichter zu messen.',
      'Bei vielen Spalten gibt es nur eine einzige Ordnung, die dadurch eindeutig bleibt.',
      'Ein Gitter ändert die Wellenlänge des Lichts so, dass die Messung genauer wird.',
    ],
    explanation:
      'Bei vielen Spalten löschen sich die Wellen zwischen den Hauptmaxima fast überall aus, die Maxima werden schmal. Dadurch lassen sich nahe benachbarte Wellenlängen deutlich trennen. Die Lage der Maxima hängt nur von d, λ und k ab, nicht von der Spaltzahl.',
    fachwissen: FW_IN.scharf,
  }),
  multi({
    key: 'in-doppelspalt-aussagen',
    q: 'Welche Aussagen über einen Doppelspaltversuch mit einfarbigem Licht treffen zu?',
    correct: [
      'Im zentralen Maximum ist der Gangunterschied der beiden Teilwellen null.',
      'In einem Minimum beträgt der Gangunterschied ein ungeradzahliges Vielfaches von λ/2.',
      'Wird ein Spalt abgedeckt, verschwindet das Streifenmuster.',
    ],
    wrong: [
      'Wird ein Spalt abgedeckt, bleibt das Streifenmuster erhalten und wird nur dunkler.',
      'In einem Maximum beträgt der Gangunterschied ein ungeradzahliges Vielfaches von λ/2.',
      'Ein größerer Spaltabstand lässt die Maxima weiter auseinanderrücken.',
    ],
    explanation:
      'Im zentralen Maximum sind beide Wege gleich lang. Minima entstehen bei Gangunterschieden von λ/2, 3λ/2 usw. Mit nur einem Spalt gibt es keine Überlagerung zweier Teilwellen, daher bleibt nur ein breites Beugungsbild. Ein größerer Spaltabstand lässt die Maxima zusammenrücken.',
    fachwissen: FW_IN.doppel,
  }),
  multi({
    key: 'in-gitter-aussagen',
    q: 'Welche Aussagen über die Maxima eines Gitters bei senkrechtem Lichteinfall treffen zu?',
    correct: [
      'Bei kleinerer Wellenlänge liegt das Maximum gleicher Ordnung unter einem kleineren Winkel.',
      'Die höchste beobachtbare Ordnung wird durch das Verhältnis d/λ begrenzt.',
      'Das Maximum 0. Ordnung liegt für alle Wellenlängen an derselben Stelle.',
    ],
    wrong: [
      'Ein größerer Spaltabstand d verschiebt die Maxima zu größeren Winkeln.',
      'Die Winkel der Maxima hängen nicht von der Wellenlänge ab.',
      'Bei mehr Linien pro Millimeter rücken die Maxima näher zusammen.',
    ],
    explanation:
      'Aus sin α = k·λ/d folgt: kleineres λ bedeutet kleineren Winkel, größeres d ebenfalls. Mehr Linien pro Millimeter bedeuten ein kleineres d, die Maxima rücken dann auseinander. Die 0. Ordnung hat den Gangunterschied null für jede Wellenlänge und bleibt daher an derselben Stelle.',
    fachwissen: FW_IN.gitterAussagen,
  }),
  pairs({
    key: 'in-gitter-beobachtung',
    q: 'Ein Gitter wird mit Licht beleuchtet. Ordne jeder Beobachtung ihre Erklärung zu.',
    pairs: [
      ['Weißes Licht zeigt in der 1. Ordnung ein Spektrum, Violett liegt innen.', 'Kleinere Wellenlängen werden unter kleineren Winkeln gebeugt.'],
      ['Das Maximum 0. Ordnung ist bei weißem Licht weiß.', 'Der Gangunterschied ist für alle Wellenlängen null.'],
      ['Ein Gitter mit mehr Linien pro mm zeigt weiter auseinanderliegende Maxima.', 'Die Gitterkonstante d ist kleiner, sin α wächst.'],
      ['Mit einem Laser gibt es nur wenige scharfe Punkte.', 'Das Licht ist einfarbig, es gibt nur eine Wellenlänge pro Ordnung.'],
    ],
    extra: 'Rotes Licht wird im Gitter stärker gebrochen als violettes.',
    explanation:
      'Aus d·sin α = k·λ folgt für gleiche Ordnung: kleineres λ, kleineres α. Für k = 0 ist der Gangunterschied bei jeder Wellenlänge null. Mehr Linien pro mm heißt kleineres d und größeres sin α. Ein Laser sendet fast nur eine Wellenlänge aus. Mit Brechung im Glas (stärker für Violett) hat das Gitter nichts zu tun.',
    fachwissen: FW_IN.gitterAussagen,
  }),
)

// ─── 6) ph-j12gk-lb1-beugung: Einzelspalt, Auflösungsvermögen, Wellencharakter ─

const FW_BG = {
  minimum: fw(
    'Beim Einzelspalt der Breite b liegen die Minima der Intensität bei b·sin α = k·λ mit k = 1, 2, 3 …. Das zentrale Maximum ist hell und doppelt so breit wie die Nebenmaxima. Winkel bestimmt man mit sin⁻¹ am Taschenrechner im Gradmaß.',
  ),
  winkel: fw(
    'Den Beugungswinkel misst man zwischen der Mittelachse (Einfallsrichtung) und der Richtung zum betrachteten Minimum. Für Wellen jeder Art ist er umso größer, je größer die Wellenlänge im Verhältnis zur Spaltbreite ist.',
  ),
  zentralbreite: fw(
    'Für kleine Winkel gilt sin α ≈ x/L mit dem Abstand x vom zentralen Maximum und dem Schirmabstand L. Das zentrale Maximum reicht vom ersten Minimum links bis zum ersten Minimum rechts.',
  ),
  haar: fw(
    'Nach dem Babinet’schen Prinzip erzeugt ein dünnes Hindernis wie ein Haar oder ein Draht dasselbe Beugungsbild wie ein Spalt gleicher Breite. So kann man Dicken im Mikrometerbereich aus dem Abstand der Minima bestimmen.',
  ),
  aufloesung: fw(
    'Zwei Lichtpunkte lassen sich gerade noch trennen, wenn ihr Winkelabstand mindestens α_min = 1,22·λ/D beträgt (Rayleigh-Kriterium, D ist der Durchmesser der kreisförmigen Öffnung, α im Bogenmaß). Bei kleinen Winkeln gilt: Abstand = Entfernung · Winkel.',
  ),
  intensitaet: fw(
    'Das Beugungsbild eines Einzelspalts besteht aus einem hellen zentralen Maximum und deutlich schwächeren Nebenmaxima, die durch Minima der Intensität getrennt sind. In den Minima ist die Intensität null.',
  ),
  sinus: fw(
    'Aus b·sin α = k·λ folgt für das erste Minimum sin α = λ/b. Weil der Sinus höchstens 1 sein kann, gibt es nur Minima mit k·λ < b.',
  ),
  aenderung: fw(
    'Für kleine Winkel liegt das erste Minimum bei x = λ·L/b. Die Breite des zentralen Maximums hängt daher von Wellenlänge, Schirmabstand und Spaltbreite ab.',
  ),
  wellencharakter: fw(
    'Beugung bezeichnet die Ablenkung von Wellen an Öffnungen und Kanten, sodass sie auch in den geometrischen Schattenraum gelangen. Wie stark das geschieht, hängt von zwei Längen ab, die man vergleichen muss.',
  ),
  mikroskop: fw(
    'Jeder Punkt wird durch Beugung als Scheibchen mit endlicher Größe abgebildet. Die Größe des Scheibchens hängt von der Wellenlänge und von der Öffnung des Instruments ab.',
  ),
  bedingung: fw(
    'Nach dem Huygens’schen Prinzip geht von jedem Punkt des Spalts eine Elementarwelle aus. Die Intensität in einer Richtung ergibt sich aus der Überlagerung aller dieser Wellen mit ihren Gangunterschieden.',
  ),
} as const

const beugung: Topic['generate'] = mixedVariants(
  (): Task =>
    withFw(
      angleProtractorTask({
        question:
          'Orangefarbenes Licht (λ = 600 nm) fällt senkrecht auf einen Spalt der Breite b = 1,0 µm. Die Abbildung zeigt die Mittelachse als ersten Schenkel. Stelle den zweiten Schenkel auf die Richtung des ersten Intensitätsminimums ein.',
        mode: 'draw',
        angle: 37,
        tolerance: 1.5,
        solution: '37°',
        explanation:
          'Für das erste Minimum gilt b·sin α = λ. Es folgt sin α = 600 nm / 1 000 nm = 0,60, also α = sin⁻¹(0,60) ≈ 36,9°, gerundet 37°. Ein breiterer Spalt würde ein kleineres α ergeben.',
        dedupeKey: `${KEY}bg-winkel-minimum-1um`,
      }),
      FW_BG.minimum,
    ),
  (): Task =>
    withFw(
      angleProtractorTask({
        question:
          'Mikrowellen der Wellenlänge 5,0 cm treffen senkrecht auf einen Spalt in einer Metallplatte der Breite 10,0 cm. Ein Empfänger registriert hinter dem Spalt das erste Intensitätsminimum. Die Abbildung zeigt den Winkel zwischen der Mittelachse und der Richtung zu diesem Minimum. Miss den Beugungswinkel.',
        mode: 'measure',
        angle: 30,
        tolerance: 2,
        solution: '30°',
        explanation:
          'Aus b·sin α = λ folgt sin α = 5,0 cm / 10,0 cm = 0,50, also α = 30°. Der gemessene Winkel liegt bei 30°. Auch Mikrowellen werden an einem Spalt gebeugt, weil ihre Wellenlänge mit der Spaltbreite vergleichbar ist.',
        dedupeKey: `${KEY}bg-winkel-mikrowelle`,
      }),
      FW_BG.winkel,
    ),
  val({
    key: 'bg-zentralmaximum-breite',
    q: 'Rotes Laserlicht (λ = 650 nm) fällt senkrecht auf einen Spalt der Breite 0,040 mm. Der Schirm steht 1,50 m hinter dem Spalt. Wie breit ist das zentrale Maximum (Abstand der ersten Minima links und rechts)? Rechne mit der Näherung kleiner Winkel und gib das Ergebnis in cm an.',
    value: 4.88,
    unit: 'cm',
    eps: 0.05,
    explanation:
      'Für das erste Minimum gilt sin α ≈ x/L = λ/b. Damit ist x = λ·L/b = 650·10⁻⁹ m · 1,50 m / 4,0·10⁻⁵ m ≈ 2,44 cm. Die Breite des zentralen Maximums ist das Doppelte, also 2 · 2,44 cm ≈ 4,88 cm.',
    fachwissen: FW_BG.zentralbreite,
  }),
  val({
    key: 'bg-haardicke',
    q: 'Ein Laser (λ = 633 nm) beleuchtet ein einzelnes Haar. Auf einem 2,40 m entfernten Schirm haben die beiden ersten Minima neben dem zentralen Maximum den Abstand 4,6 cm. Berechne die Dicke des Haars mit der Näherung kleiner Winkel. Gib das Ergebnis in µm an.',
    value: 66.1,
    unit: 'µm',
    eps: 0.7,
    explanation:
      'Jedes erste Minimum liegt 2,3 cm von der Mitte entfernt. Aus x = λ·L/b folgt b = λ·L/x = 633·10⁻⁹ m · 2,40 m / 0,023 m ≈ 6,6·10⁻⁵ m = 66,1 µm. Der Gesamtabstand 4,6 cm gehört zu zwei Minima; wer ihn direkt für x einsetzt, erhält den halben Wert.',
    fachwissen: FW_BG.haar,
  }),
  val({
    key: 'bg-auge-ruecklichter',
    q: 'Die Pupille eines Auges hat bei Nacht den Durchmesser 4,0 mm. Zwei Rücklichter eines Autos sind 1,5 m voneinander entfernt. Rechne mit λ = 550 nm und dem Rayleigh-Kriterium. Aus welcher größten Entfernung kann das Auge die beiden Lichter gerade noch getrennt sehen, wenn nur die Beugung die Auflösung begrenzt? Gib das Ergebnis in km an.',
    value: 8.9,
    unit: 'km',
    eps: 0.1,
    explanation:
      'Der kleinste auflösbare Winkel beträgt α_min = 1,22 · 550·10⁻⁹ m / 4,0·10⁻³ m ≈ 1,68·10⁻⁴ rad. Aus Abstand = Entfernung · α folgt s = 1,5 m / 1,68·10⁻⁴ ≈ 8 940 m ≈ 8,9 km. In der Praxis begrenzen auch Netzhaut und Atmosphäre die Auflösung.',
    fachwissen: FW_BG.aufloesung,
  }),
  val({
    key: 'bg-hubble-mond',
    q: 'Ein Weltraumteleskop mit einem Spiegel von 2,4 m Durchmesser beobachtet den Mond (Entfernung 3,84·10⁸ m) im grünen Licht (λ = 550 nm). Wie groß ist der kleinste Abstand zweier Punkte auf dem Mond, die es nach dem Rayleigh-Kriterium noch trennt, wenn nur die Beugung begrenzt? Gib das Ergebnis in m an.',
    value: 107,
    unit: 'm',
    eps: 2,
    explanation:
      'Der Grenzwinkel ist α_min = 1,22 · 550·10⁻⁹ m / 2,4 m ≈ 2,80·10⁻⁷ rad. Auf dem Mond entspricht das einem Abstand von 3,84·10⁸ m · 2,80·10⁻⁷ ≈ 107 m. Mit der Pupille des Auges (4 mm) wären es dagegen etwa 64 km.',
    fachwissen: FW_BG.aufloesung,
  }),
  sort({
    key: 'bg-aufloesung-ranking',
    q: 'Vier Beobachtungsinstrumente mit kreisförmiger Öffnung sehen Licht derselben Wellenlänge. Ordne sie nach dem kleinsten auflösbaren Winkel (nur Beugung), beginnend mit dem kleinsten Winkel.',
    labels: [
      'Weltraumteleskop (Durchmesser 2,4 m)',
      'Amateurteleskop (Durchmesser 0,20 m)',
      'Menschliches Auge (Durchmesser 4,0 mm)',
      'Lochkamera (Öffnung 0,50 mm)',
    ],
    explanation:
      'Der Grenzwinkel ist α_min = 1,22·λ/D und umgekehrt proportional zum Durchmesser D. Bei λ = 550 nm ergeben sich etwa 2,8·10⁻⁷ rad, 3,4·10⁻⁶ rad, 1,7·10⁻⁴ rad und 1,3·10⁻³ rad. Je größer die Öffnung, desto besser die Auflösung.',
    fachwissen: FW_BG.aufloesung,
  }),
  click({
    key: 'bg-intensitaet-minima',
    q: 'Das Diagramm zeigt Messpunkte der Intensität hinter einem Einzelspalt (waagerechte Achse: Ort auf dem Schirm, 1 Kästchen = 1 cm, Mitte des Musters bei x = 7; senkrechte Achse: relative Intensität in willkürlichen Einheiten). Markiere die beiden Minima 1. Ordnung, also die dem zentralen Maximum nächsten Stellen mit der Intensität null.',
    targets: [
      [4, 0],
      [10, 0],
    ],
    xMax: 14,
    yMin: 0,
    yMax: 12,
    markers: [
      [7, 12],
      [6, 8],
      [8, 8],
      [5, 2],
      [9, 2],
      [4, 0],
      [10, 0],
      [3, 1],
      [11, 1],
      [1, 0],
      [13, 0],
    ],
    solution: 'Minima bei (4 | 0) und (10 | 0)',
    explanation:
      'Vom zentralen Maximum bei x = 7 fällt die Intensität nach beiden Seiten ab und erreicht bei x = 4 und x = 10 zum ersten Mal null. Dahinter folgt ein schwaches Nebenmaximum (x = 3 und x = 11) und weiter außen bei x = 1 und x = 13 die Minima 2. Ordnung.',
    fachwissen: FW_BG.intensitaet,
    instruction: 'Tippe die beiden Messpunkte der Minima 1. Ordnung an:',
  }),
  numline({
    key: 'bg-sinus-spaltbreite',
    q: 'Licht der Wellenlänge λ fällt auf einen Einzelspalt. Platziere auf der Achse für sin α das erste Minimum für die drei Spaltbreiten b = 4·λ, b = 2·λ und b = 1,25·λ.',
    min: 0,
    max: 1,
    step: 0.1,
    snap: 0.05,
    tolerance: 0.025,
    labelEvery: 10,
    items: [
      { id: 'b4', label: 'b=4λ', value: 0.25 },
      { id: 'b2', label: 'b=2λ', value: 0.5 },
      { id: 'b125', label: 'b=1,25λ', value: 0.8 },
    ],
    explanation:
      'Für das erste Minimum gilt sin α = λ/b. Mit b = 4λ ergibt sich 0,25, mit b = 2λ 0,50 und mit b = 1,25λ 0,80. Je schmaler der Spalt, desto größer der Beugungswinkel. Bei b = λ wäre sin α = 1: Das Zentralmaximum füllt den ganzen Halbraum.',
    fachwissen: FW_BG.sinus,
  }),
  cause({
    key: 'bg-aenderung-zentralmaximum',
    q: 'Bei einem Einzelspaltversuch wird eine Größe verändert, alle anderen bleiben gleich. Ordne jeder Änderung die Wirkung auf das Beugungsbild zu.',
    pairs: [
      ['Der Spalt wird halb so breit.', 'Das Zentralmaximum wird etwa doppelt so breit.'],
      ['Statt blauem (450 nm) wird rotes Licht (700 nm) verwendet.', 'Das Zentralmaximum wird etwa 1,6-mal so breit.'],
      ['Der Schirm wird doppelt so weit entfernt aufgestellt.', 'Die Breite des Zentralmaximums verdoppelt sich.'],
      ['Die Spaltbreite wird gleich der Wellenlänge.', 'Das erste Minimum liegt bei 90°, das Maximum füllt den Halbraum.'],
    ],
    extra: 'Das Zentralmaximum wird schmaler und heller.',
    leftTitle: 'Änderung',
    rightTitle: 'Wirkung',
    explanation:
      'Die Breite des Zentralmaximums ist 2·λ·L/b. Halbes b verdoppelt sie, doppeltes L ebenfalls. Der Quotient 700/450 ergibt den Faktor 1,56. Bei b = λ ist sin α = 1, das erste Minimum liegt bei 90°. Schmaler oder heller würde das Maximum bei keiner dieser Änderungen.',
    fachwissen: FW_BG.aenderung,
  }),
  multi({
    key: 'bg-wellencharakter-aussagen',
    q: 'Welche Aussagen zur Beugung und zum Wellencharakter des Lichts treffen zu?',
    correct: [
      'Beugung ist bei Wasser-, Schall- und Lichtwellen beobachtbar.',
      'Deutliche Beugung tritt auf, wenn die Öffnung ähnlich groß wie die Wellenlänge ist.',
      'Das Beugungsbild lässt sich mit geradlinigen Lichtstrahlen nicht erklären.',
    ],
    wrong: [
      'Beugung tritt nur bei Wellen auf, die ein Trägermedium zur Ausbreitung brauchen.',
      'Je breiter der Spalt im Vergleich zur Wellenlänge ist, desto stärker ist die Beugung.',
      'Ein Teilchenmodell mit geraden Bahnen sagt hinter dem Spalt dunkle Streifen voraus.',
    ],
    explanation:
      'Beugung ist typisch für Wellen jeder Art, auch für Licht im Vakuum. Sie ist am stärksten, wenn die Öffnung etwa so groß wie λ ist, und nimmt bei breiten Spalten ab. Mit geraden Strahlen oder Teilchenbahnen erwartet man nur einen scharfen hellen Fleck ohne Streifen.',
    fachwissen: FW_BG.wellencharakter,
  }),
  pairs({
    key: 'bg-anwendung-prinzip',
    q: 'Ordne jedem Beispiel das Prinzip zu, das dahintersteht.',
    pairs: [
      ['Wasserwellen (Wellenlänge 5 m) laufen durch eine 6 m breite Hafeneinfahrt', 'Öffnung ähnlich groß wie die Wellenlänge, die Wellen fächern hinter der Einfahrt stark auf'],
      ['Wellenwanne: Spalt viel schmaler als die Wellenlänge', 'hinter dem Spalt laufen nahezu kreisförmige Wellen aus'],
      ['Scharfer Schatten eines Hauses bei Sonnenlicht', 'Wellenlänge sehr klein gegen das Hindernis, kaum Beugung'],
      ['Ultraschall-Parkhilfe (Wellenlänge etwa 8 mm, Sensor 2 cm breit)', 'Öffnung groß gegen die Wellenlänge, gebündelter Strahl mit geringer Aufweitung'],
    ],
    extra: 'Totalreflexion an der Kante des Hindernisses',
    explanation:
      'Ist die Öffnung ähnlich groß wie die Wellenlänge, ist die Beugung stark und der Strahl weitet sich auf. Ist der Spalt noch schmaler, geht von ihm eine Elementarwelle nach Huygens aus, also eine nahezu kreisförmige Welle. Bei Hindernissen und Öffnungen, die viel größer als die Wellenlänge sind, bleibt der Schatten scharf und der Strahl gebündelt. Totalreflexion spielt hier keine Rolle.',
    fachwissen: FW_BG.wellencharakter,
  }),
  mc({
    key: 'bg-minimum-bedingung',
    q: 'Warum liegt das erste Minimum eines Einzelspalts bei b·sin α = λ, obwohl sich Wellen nur bei einem Gangunterschied von λ/2 auslöschen?',
    correct: 'Teilt man den Spalt in zwei Hälften, haben Partnerstrahlen im Abstand b/2 den Gangunterschied λ/2 und löschen sich aus.',
    wrong: [
      'Der Gangunterschied zwischen Randstrahl und Mittelstrahl muss λ betragen, damit die Auslöschung vollständig ist.',
      'Die Wellen von Spaltrand zu Spaltrand haben genau den Gangunterschied λ/2 und löschen sich dadurch aus.',
      'Im Spalt ist die Wellenlänge doppelt so groß wie davor, sodass λ/2 schon für die Auslöschung genügt.',
    ],
    explanation:
      'Zu jedem Strahl der oberen Spalthälfte gibt es einen Partner in der unteren Hälfte im Abstand b/2. Der Gangunterschied der Partner ist (b/2)·sin α. Er ist gleich λ/2, wenn b·sin α = λ gilt. Dann löschen sich alle Paare aus und die Intensität ist null.',
    fachwissen: FW_BG.bedingung,
  }),
  mc({
    key: 'bg-radiowellen-huegel',
    q: 'UKW-Radiowellen (Wellenlänge etwa 3 m) empfängt man oft noch hinter einem Hügel, das Licht der Sonne wirft dagegen einen scharfen Schatten. Wie erklärt man das?',
    correct: 'Die Radiowellen sind ähnlich lang wie das Hindernis und werden stark gebeugt, Licht ist dafür viel zu kurzwellig.',
    wrong: [
      'Radiowellen sind Longitudinalwellen und laufen dadurch um Hindernisse herum, Licht ist eine Transversalwelle.',
      'Licht hat eine größere Geschwindigkeit und wird dadurch kaum von der geradlinigen Bahn abgelenkt.',
      'Radiowellen werden am Hügel total reflektiert und gelangen auf diesem Weg in den Schatten.',
    ],
    explanation:
      'Beugung ist umso stärker, je näher Wellenlänge und Hindernisgröße beieinanderliegen. Bei Radiowellen von einigen Metern ist das erfüllt, bei Licht mit Wellenlängen unter einem Mikrometer nicht. Radiowellen sind wie Licht transversale elektromagnetische Wellen.',
    fachwissen: FW_BG.wellencharakter,
  }),
  mc({
    key: 'bg-mikroskop-blau',
    q: 'Ein Lichtmikroskop soll möglichst feine Strukturen zeigen. Warum nimmt man zur Beleuchtung bevorzugt blaues statt rotes Licht?',
    correct: 'Bei kleinerer Wellenlänge ist das Beugungsscheibchen jedes Bildpunkts kleiner, feine Strukturen sind trennbar.',
    wrong: [
      'Blaues Licht hat eine größere Geschwindigkeit als rotes und dringt dadurch tiefer in die Probe ein.',
      'Blaues Licht wird von den meisten Proben stärker absorbiert und liefert dadurch mehr Kontrast.',
      'Bei kleinerer Wellenlänge wird der Durchmesser der Mikroskopöffnung effektiv größer.',
    ],
    explanation:
      'Der Grenzwinkel 1,22·λ/D wird mit kleinerem λ kleiner, also feiner. Blaues Licht (etwa 450 nm) löst daher feinere Strukturen auf als rotes (etwa 700 nm). Die Lichtgeschwindigkeit im Vakuum ist für alle Farben gleich.',
    fachwissen: FW_BG.mikroskop,
  }),
)

// ─── 7) ph-j12gk-lb1-cf: c = λ·f in Medien, Brechzahl, optischer Weg ──────────

const FW_CF = {
  medium: fw(
    'Die Brechzahl n eines Stoffes gibt an, wievielmal langsamer sich Licht dort als im Vakuum ausbreitet: n = c₀/c mit c₀ = 3,00·10⁸ m/s. In jedem Stoff gilt c = λ·f; die Wellenlänge im Vakuum ist λ₀ = c₀/f.',
  ),
  optweg: fw(
    'Der optische Weg ist das Produkt aus Brechzahl und geometrischer Länge: s_opt = n·s. Durchläuft Licht mehrere Schichten nacheinander, addiert man die optischen Wege der einzelnen Schichten.',
  ),
  laufzeit: fw(
    'Die Laufzeit durch eine Schicht der Dicke d beträgt t = d/c = n·d/c₀. Gegenüber einer gleich dicken Luftschicht (n ≈ 1) kommt die zusätzliche Zeit (n − 1)·d/c₀ hinzu. Dabei gilt 1 ps = 10⁻¹² s.',
  ),
  brechzahl: fw(
    'Aus der Wellenlänge im Vakuum λ₀ und im Stoff λ folgt n = λ₀/λ. Die Frequenz ändert sich beim Medienwechsel nicht.',
  ),
  wellenlaenge: fw(
    'Für die Wellenlänge im Stoff mit der Brechzahl n gilt λ = λ₀/n, wobei λ₀ die Wellenlänge im Vakuum ist. Die Brechzahl n ist eine Stoffkonstante ohne Einheit.',
  ),
  spektrum: fw(
    'Elektromagnetische Strahlung aller Spektralbereiche breitet sich im Vakuum (und näherungsweise in Luft) mit c aus, es gilt c = λ·f. Vorsätze: 1 THz = 10¹² Hz, 1 GHz = 10⁹ Hz, 1 µm = 10⁻⁶ m, 1 nm = 10⁻⁹ m.',
  ),
  durchlaessig: fw(
    'Ein Stoff kann Strahlung brechen, absorbieren oder durchlassen. Brechzahl und Absorption sind Stoffeigenschaften, die sich mit der Wellenlänge der Strahlung ändern.',
  ),
  vergleich: fw(
    'Für Vergleiche nutzt man die Zusammenhänge c = c₀/n, c = λ·f und s_opt = n·s. Gleiche Größen kürzen sich beim Bilden von Quotienten.',
  ),
} as const

const cf: Topic['generate'] = mixedVariants(
  val({
    key: 'cf-optischer-weg-schichten',
    q: 'Ein Lichtstrahl durchläuft nacheinander 4,0 cm Glas (n = 1,50), 6,0 cm Wasser (n = 1,33) und 10,0 cm Luft (n = 1,00). Wie groß ist der gesamte optische Weg? Gib das Ergebnis in cm an.',
    value: 24,
    unit: 'cm',
    eps: 0.1,
    explanation:
      'Die optischen Wege der Schichten sind 1,50 · 4,0 cm = 6,0 cm, 1,33 · 6,0 cm = 7,98 cm und 1,00 · 10,0 cm = 10,0 cm. Ihre Summe beträgt 23,98 cm, also etwa 24,0 cm. Der geometrische Weg ist nur 20,0 cm lang.',
    fachwissen: FW_CF.optweg,
  }),
  val({
    key: 'cf-glasplatte-zeit',
    q: 'Ein sehr kurzer Lichtpuls durchläuft eine 2,0 cm dicke Glasplatte mit der Brechzahl 1,50 statt 2,0 cm Luft (n = 1,00). Mit c₀ = 3,00·10⁸ m/s: Um wie viel später kommt er im Glas an? Gib das Ergebnis in ps an (1 ps = 10⁻¹² s).',
    value: 33.3,
    unit: 'ps',
    eps: 0.3,
    explanation:
      'Im Glas beträgt die Laufzeit n·d/c₀ = 1,50 · 0,020 m / (3,00·10⁸ m/s) = 100 ps, in Luft d/c₀ ≈ 66,7 ps. Die Differenz ist (n − 1)·d/c₀ = 0,50 · 0,020 m / (3,00·10⁸ m/s) ≈ 33,3 ps.',
    fachwissen: FW_CF.laufzeit,
  }),
  val({
    key: 'cf-brechzahl-aus-lambda',
    q: 'Ein Laser sendet in Luft (praktisch Vakuum) Licht der Wellenlänge 520 nm aus. In einer durchsichtigen Flüssigkeit misst man mit einem Interferometer die Wellenlänge 390 nm. Wie groß ist die Brechzahl der Flüssigkeit? Gib die Zahl an.',
    value: 1.33,
    unit: '',
    eps: 0.01,
    explanation:
      'Die Frequenz ist in beiden Stoffen gleich, daher verhalten sich die Wellenlängen wie die Geschwindigkeiten. Es gilt n = λ₀/λ = 520 nm / 390 nm ≈ 1,33. Das ist die Brechzahl von Wasser.',
    fachwissen: FW_CF.brechzahl,
  }),
  numline({
    key: 'cf-wellenlaenge-medien',
    q: 'Orangefarbenes Licht hat im Vakuum die Wellenlänge 600 nm. Platziere auf der Achse die Wellenlänge in Wasser (n = 1,33), in Plexiglas (n = 1,49) und in Flintglas (n = 1,60). Gerundet auf 25 nm genau.',
    min: 300,
    max: 600,
    step: 50,
    snap: 25,
    tolerance: 12.5,
    labelEvery: 6,
    items: [
      { id: 'w', label: 'Wasser', value: 450 },
      { id: 'p', label: 'Plexi', value: 400 },
      { id: 'f', label: 'Flint', value: 375 },
    ],
    explanation:
      'Im Stoff gilt λ = λ₀/n. Für Wasser ergibt sich 600 nm / 1,33 ≈ 451 nm, für Plexiglas 600 nm / 1,49 ≈ 403 nm und für Flintglas 600 nm / 1,60 = 375 nm. Gerundet auf 25 nm sind das 450 nm, 400 nm und 375 nm. Die Frequenz bleibt in allen Stoffen gleich.',
    fachwissen: FW_CF.wellenlaenge,
  }),
  val({
    key: 'cf-roentgen-frequenz',
    q: 'Die Röntgenröhre eines Zahnarztes sendet Strahlung mit der kürzesten Wellenlänge 0,050 nm aus (1 nm = 10⁻⁹ m). Welche größte Frequenz hat diese Strahlung im Vakuum, mit c = 3,00·10⁸ m/s? Gib das Ergebnis in Einheiten von 10¹⁸ Hz an.',
    value: 6,
    unit: '10¹⁸ Hz',
    eps: 0.05,
    explanation:
      'Es gilt f = c/λ = 3,00·10⁸ m/s / (0,050·10⁻⁹ m) = 6,0·10¹⁸ Hz. Das ist rund zehntausendmal so viel wie die Frequenz sichtbaren Lichts (etwa 5·10¹⁴ Hz).',
    fachwissen: FW_CF.spektrum,
  }),
  mc({
    key: 'cf-wellenzahl-glas',
    q: 'Auf einer Strecke von 1,0 mm hat man einmal Luft und einmal Glas (n = 1,5). Licht gleicher Frequenz durchläuft beide. Wie verhält sich die Zahl der Wellenlängen, die auf die Strecke passen?',
    correct: 'Im Glas passen 1,5-mal so viele Wellenlängen auf die Strecke wie in Luft.',
    wrong: [
      'In beiden Fällen passen gleich viele Wellenlängen auf die Strecke, weil f gleich ist.',
      'Im Glas passen nur 0,67-mal so viele Wellenlängen auf die Strecke wie in Luft.',
      'Im Glas passen 2,25-mal so viele Wellenlängen auf die Strecke wie in Luft.',
    ],
    explanation:
      'Die Wellenlänge im Glas ist λ₀/1,5, also kürzer als in Luft. Auf dieselbe Strecke passen dadurch 1,5-mal so viele Wellenlängen: N = n·s/λ₀. Der Faktor 2,25 entstünde nur, wenn man n quadriert; die Frequenz bleibt gleich, nicht aber die Wellenlänge.',
    fachwissen: FW_CF.wellenlaenge,
  }),
  multi({
    key: 'cf-aussagen-medium',
    q: 'Licht tritt aus Luft in eine Glasplatte mit n = 1,5 ein. Welche Aussagen treffen zu?',
    correct: [
      'Die Ausbreitungsgeschwindigkeit ist im Glas kleiner als in Luft.',
      'Der optische Weg im Glas ist größer als der geometrische Weg.',
      'Das Verhältnis von Wellenlänge zu Periodendauer ist die Ausbreitungsgeschwindigkeit im Glas.',
    ],
    wrong: [
      'Die Wellenlänge ist im Glas größer als in Luft, weil die Geschwindigkeit sinkt.',
      'Die Frequenz ist im Glas kleiner als in Luft, weil die Geschwindigkeit sinkt.',
      'Der optische Weg im Glas ist kleiner als der geometrische Weg.',
    ],
    explanation:
      'Mit n = 1,5 ist c = c₀/1,5 kleiner als in Luft, und der optische Weg n·s ist größer als s. Die Wellenlänge sinkt auf λ₀/1,5, die Frequenz bleibt gleich. Aus c = λ·f = λ/T folgt, dass Wellenlänge durch Periodendauer die Geschwindigkeit im Glas ergibt.',
    fachwissen: FW_CF.vergleich,
  }),
  pairs({
    key: 'cf-medium-n125',
    q: 'Ein Stoff hat die Brechzahl n = 1,25. Licht mit der Vakuumwellenlänge 500 nm und der Vakuumfrequenz 6,0·10¹⁴ Hz (c₀ = 3,00·10⁸ m/s) tritt aus dem Vakuum in diesen Stoff ein. Ordne jeder Größe ihren Wert im Stoff zu.',
    pairs: [
      ['Ausbreitungsgeschwindigkeit des Lichts', '2,40·10⁸ m/s'],
      ['Wellenlänge', '400 nm'],
      ['Optischer Weg einer 1,00 m langen Strecke', '1,25 m'],
      ['Frequenz', '6,0·10¹⁴ Hz'],
    ],
    extra: '7,5·10¹⁴ Hz',
    explanation:
      'Es gilt c = c₀/n = 3,00·10⁸ m/s / 1,25 = 2,40·10⁸ m/s und λ = λ₀/n = 500 nm / 1,25 = 400 nm. Der optische Weg ist n·s = 1,25 · 1,00 m = 1,25 m. Die Frequenz bleibt unverändert bei 6,0·10¹⁴ Hz; der Wert 7,5·10¹⁴ Hz entstünde, wenn man fälschlich mit n multipliziert.',
    fachwissen: FW_CF.medium,
  }),
  cause({
    key: 'cf-aenderung-medium',
    q: 'Eine Größe wird verändert, alle anderen bleiben gleich. Ordne jeder Änderung die Wirkung zu.',
    pairs: [
      ['Die Brechzahl des Stoffes verdoppelt sich.', 'Die Ausbreitungsgeschwindigkeit halbiert sich.'],
      ['Die Frequenz der Quelle wird verdoppelt (gleicher Stoff).', 'Die Wellenlänge im Stoff halbiert sich.'],
      ['Die Dicke der durchlaufenen Schicht verdoppelt sich.', 'Der optische Weg verdoppelt sich.'],
      ['Das Licht tritt aus dem Stoff in Luft zurück.', 'Die Frequenz ändert sich dabei nicht.'],
    ],
    extra: 'Die Frequenz verdoppelt sich.',
    leftTitle: 'Änderung',
    rightTitle: 'Wirkung',
    explanation:
      'Aus c = c₀/n folgt: doppelte Brechzahl, halbe Geschwindigkeit. Bei konstantem c bedeutet doppelte Frequenz die halbe Wellenlänge. Der optische Weg n·s ist der Dicke proportional. Die Frequenz ist durch die Quelle festgelegt und bleibt beim Austritt in Luft erhalten. Eine Verdopplung der Frequenz tritt bei keiner Änderung ein.',
    fachwissen: FW_CF.vergleich,
  }),
  pairs({
    key: 'cf-anwendung-bereich',
    q: 'Ordne jeder Anwendung die ungefähre Wellenlänge der verwendeten Strahlung in Luft zu. Rechne mit c = 3,00·10⁸ m/s.',
    pairs: [
      ['Digitalfernsehen (Frequenz 600 MHz)', 'etwa 0,5 m'],
      ['Satellitenfernsehen (Frequenz 11 GHz)', 'etwa 2,7 cm'],
      ['Infrarot-Fernbedienung (Frequenz 3,2·10¹⁴ Hz)', 'etwa 0,94 µm'],
      ['UV-Lampe zur Entkeimung (Frequenz 1,2·10¹⁵ Hz)', 'etwa 250 nm'],
    ],
    extra: 'etwa 5 mm',
    explanation:
      'Mit λ = c/f ergeben sich 3,00·10⁸ m/s / 6,0·10⁸ Hz = 0,5 m, 3,00·10⁸ m/s / 1,1·10¹⁰ Hz ≈ 2,7 cm, 3,00·10⁸ m/s / 3,2·10¹⁴ Hz ≈ 0,94 µm und 3,00·10⁸ m/s / 1,2·10¹⁵ Hz = 250 nm. Der Wert 5 mm gehört zu keiner der vier Frequenzen.',
    fachwissen: FW_CF.spektrum,
  }),
  multi({
    key: 'cf-waermebild-germanium',
    q: 'Eine Wärmebildkamera registriert Infrarotstrahlung der Wellenlänge 10 µm in Luft. Ihre Linsen bestehen aus Germanium (Brechzahl etwa 4,0). Welche Aussagen treffen zu?',
    correct: [
      'Die Frequenz der Strahlung beträgt in Luft etwa 30 THz.',
      'Im Germanium ist die Wellenlänge der Strahlung etwa 2,5 µm.',
      'Im Germanium ist die Ausbreitungsgeschwindigkeit etwa ein Viertel von c₀.',
    ],
    wrong: [
      'Im Germanium sinkt die Frequenz der Strahlung auf etwa ein Viertel.',
      'Die Strahlung gehört zum sichtbaren Licht, weil ihre Wellenlänge im Mikrometerbereich liegt.',
      'Im Germanium breitet sich die Strahlung schneller aus als in Luft.',
    ],
    explanation:
      'In Luft gilt f = c/λ = 3,00·10⁸ m/s / 10⁻⁵ m = 3,0·10¹³ Hz = 30 THz. Im Stoff mit n = 4,0 beträgt die Geschwindigkeit c₀/4 und die Wellenlänge λ₀/4 = 2,5 µm, die Frequenz bleibt aber bei 30 THz. Strahlung mit 10 µm liegt im Infrarot und ist nicht sichtbar.',
    fachwissen: FW_CF.spektrum,
  }),
  mc({
    key: 'cf-optischer-weg-bedeutung',
    q: 'Was gibt der optische Weg s_opt = n·s einer Schicht der Dicke s mit der Brechzahl n an?',
    correct: 'Die Strecke, die das Licht in derselben Zeit im Vakuum zurücklegen würde.',
    wrong: [
      'Die Strecke, die das Licht im Stoff tatsächlich zurücklegt, ohne die Geschwindigkeit.',
      'Die Anzahl der Wellenlängen, die in der Schicht der Dicke s Platz haben.',
      'Die Strecke, die das Licht in der Schicht pro Periodendauer zurücklegt.',
    ],
    explanation:
      'Die Laufzeit in der Schicht ist t = n·s/c₀. In derselben Zeit legt Licht im Vakuum die Strecke c₀·t = n·s zurück. Der geometrische Weg ist s; die Zahl der Wellenlängen wäre s/λ = n·s/λ₀, also optischer Weg geteilt durch die Vakuumwellenlänge.',
    fachwissen: FW_CF.optweg,
  }),
  mc({
    key: 'cf-glasplatte-zusatzweg',
    q: 'Ein Lichtstrahl durchläuft eine 1,0 cm dicke Glasplatte (n = 1,5) statt 1,0 cm Luft (n = 1,0). Um wie viel ist sein optischer Weg dadurch größer geworden?',
    correct: 'Um 0,5 cm, denn (n − 1)·d kommt zum geometrischen Weg hinzu.',
    wrong: [
      'Um 1,5 cm, denn der optische Weg im Glas ist n·d und in Luft gleich null.',
      'Um 1,0 cm, denn die Platte verdoppelt den geometrischen Weg.',
      'Um 0,33 cm, denn d/n = 0,67 cm ist der Wegunterschied zur Luft.',
    ],
    explanation:
      'Im Glas beträgt der optische Weg 1,5 · 1,0 cm = 1,5 cm, in Luft 1,0 cm. Der Unterschied ist 0,5 cm. Der geometrische Weg bleibt gleich, nur das Licht braucht im Glas länger.',
    fachwissen: FW_CF.optweg,
  }),
  mc({
    key: 'cf-infrarot-linse',
    q: 'Für Wärmebildkameras nimmt man Linsen aus Germanium statt aus Fensterglas. Was ist der Grund?',
    correct: 'Fensterglas absorbiert Infrarotstrahlung bei etwa 10 µm stark, Germanium lässt sie dagegen durch.',
    wrong: [
      'Germanium hat eine kleinere Brechzahl als Glas, sodass die Strahlung weniger gebeugt wird.',
      'Infrarotstrahlung ist longitudinal und breitet sich nur in Halbleitern aus.',
      'Germanium lässt die Strahlung ungebrochen hindurch, deshalb wird das Bild schärfer.',
    ],
    explanation:
      'Die Durchlässigkeit eines Stoffes hängt von der Wellenlänge ab. Fensterglas ist für sichtbares Licht klar, absorbiert aber langwellige Infrarotstrahlung. Germanium ist in diesem Bereich durchlässig und hat zudem eine große Brechzahl von etwa 4, sodass flache Linsen genügen.',
    fachwissen: FW_CF.durchlaessig,
  }),
)

// ─── Szenario-Gruppen und Export ──────────────────────────────────────────────

/**
 * Szenario-Gruppen (Regel 0c): Aufgaben desselben Szenarios teilen eine Content-Identität
 * (contentIds), damit höchstens eine davon in einer Runde vorkommt (uniqueRound.taskContentIds).
 * Die dedupeKeys bleiben verschieden. Jedes Thema behält danach mindestens 12 unabhängige Identitäten.
 */
const SCENARIO_GROUPS: Record<string, string> = {
  // mech-schwing: Resonanzkurve (Messpunkte und Wirkung von Dämpfung und Erregerfrequenz)
  'ms-resonanzkurve-maximum': 'szenario-ms-resonanzkurve',
  'ms-resonanzkurve-wirkung': 'szenario-ms-resonanzkurve',
  // em-schwing: Entladung des Kondensators über die Spule (Energie und Stromstärke)
  'es-energie-t-zwoelftel': 'szenario-es-entladung',
  'es-uc-stromstaerke-max': 'szenario-es-entladung',
  // wellen: Gitarrensaite und Orgelpfeifen
  'we-gitarrensaite-grundfrequenz': 'szenario-we-gitarre',
  'we-saite-halbe-laenge': 'szenario-we-gitarre',
  'we-gedackte-pfeife': 'szenario-we-pfeifen',
  'we-pfeifen-ranking': 'szenario-we-pfeifen',
  'es-maximalstrom': 'szenario-es-maximalstrom',
  'es-ranking-maximalstrom': 'szenario-es-maximalstrom',
  // welle: Intensität hinter Analysator bei linear polarisiertem Licht (Malus-Gesetz)
  'wl-malus-achse': 'szenario-wl-malus',
  'wl-winkel-viertel': 'szenario-wl-malus',
  // welle: unpolarisiertes Licht durch mehrere Filter
  'wl-filter-ranking': 'szenario-wl-filterfolge',
  'wl-drei-filter': 'szenario-wl-filterfolge',
  // interferenz: qualitative Aussagen zu Gittermaxima
  'in-gitter-aussagen': 'szenario-in-gitter-qualitativ',
  'in-gitter-beobachtung': 'szenario-in-gitter-qualitativ',
  // cf: Wärmebildkamera mit Germaniumlinse
  'cf-waermebild-germanium': 'szenario-cf-waermebild',
  'cf-infrarot-linse': 'szenario-cf-waermebild',
  // beugung: Auflösungsgrenze von Auge und Teleskop
  'bg-auge-ruecklichter': 'szenario-bg-aufloesung',
  'bg-hubble-mond': 'szenario-bg-aufloesung',
  'bg-aufloesung-ranking': 'szenario-bg-aufloesung',
  // cf: Glasplatte (Laufzeit und Zusatzweg)
  'cf-glasplatte-zeit': 'szenario-cf-glasplatte',
  'cf-glasplatte-zusatzweg': 'szenario-cf-glasplatte',
}

const withScenarioGroups =
  (gen: Topic['generate']): Topic['generate'] =>
  (rng) => {
    const task = gen(rng)
    const short = task.dedupeKey?.startsWith(KEY) ? task.dedupeKey.slice(KEY.length) : undefined
    const group = short ? SCENARIO_GROUPS[short] : undefined
    return group ? { ...task, contentIds: [...(task.contentIds ?? []), `${KEY}${group}`] } : task
  }

export const PHYSIK_J12GK_LB1_NEU_GENERATORS: Record<string, Topic['generate']> = {
  'ph-j12gk-lb1-mech-schwing': withScenarioGroups(mechSchwing),
  'ph-j12gk-lb1-em-schwing': withScenarioGroups(emSchwing),
  'ph-j12gk-lb1-wellen': withScenarioGroups(wellen),
  'ph-j12gk-lb1-welle': withScenarioGroups(welle),
  'ph-j12gk-lb1-interferenz': withScenarioGroups(interferenz),
  'ph-j12gk-lb1-beugung': withScenarioGroups(beugung),
  'ph-j12gk-lb1-cf': withScenarioGroups(cf),
}
