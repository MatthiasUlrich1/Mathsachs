/**
 * Physik Gymnasium Sachsen, JGS 11 Grundkurs, Lernbereich 3: Kondensator und Spule (Praktikum).
 * Neu-Aufgabenbanken für bisher leere Themen (händisch formuliert; neu: true / released: false,
 * nur für Prüfer und Entwickler sichtbar).
 *
 * Diese Datei liefert Generatoren für alle IDs in PHYSIK_J11GK_LB3_NEU_TOPIC_IDS:
 *
 *   - ph-j11gk-lb3-kondensator  Kondensator C = Q/U
 *   - ph-j11gk-lb3-laden        Laden und Entladen
 *   - ph-j11gk-lb3-spule        Spule und Induktion (Einblick)
 *   - ph-j11gk-lb3-messung      Messung am Kondensator
 *
 * Handgeschriebenes Geschwister (physik11gk.ts): ph-j11gk-lb3-praktikum (Kondensator und Spule,
 * Praktikum): C = Q/U mit kleinen ganzzahligen Zahlentripeln, drei Einfachauswahlen zur Induktion in der
 * Spule (Stromänderung, schnelle Änderung, Einschalten) und das Sortieren einer Messreihe. Diese
 * Szenarien kommen hier nicht vor; hier gibt es realistische Bauteilwerte (µF, nF, pF), Plattenkondensator,
 * Dielektrikum, Energie, Schaltungen, Zeitkonstante und Auswertung von Messreihen.
 *
 * Abgrenzung (nur gelesen, nichts geändert):
 * - spule (Einblick in Induktion an der Spule) gegen 11 LB5 (induktion, selbstinduktion, generator, lenz,
 *   fluss): hier nur die Spule als Bauteil auf Praktikum-Niveau (Magnetfeld B = μ₀·N·I/l, Feldrichtung,
 *   Anwendungen, Induktion rein qualitativ). Induktionsgesetz, Φ, Induktivität, Lenz und Generator gehören
 *   zu LB5 und kommen hier nicht vor. Insbesondere gehört die Selbstinduktion (verzögert aufleuchtende
 *   Lampe, Gegenspannung beim Ein- und Ausschalten) zu 11 LB5 und fehlt hier.
 * - Halblogarithmische Auswertung (ln U über t) gibt es nur als Einblick: genau eine Aufgabe im Thema
 *   messung, die Regel ln(U/U₀) = −t/τ steht vollständig in der Aufgabe.
 * - 11 LBW filter (Schwingkreise): nicht vorweggenommen; hier keine Wechselstromaufgaben.
 * - Im circuitBuildTask gibt es weder Kondensator noch Spule: dann nicht erzwungen. Die Schaltungen
 *   werden stattdessen in Textform beschrieben (Amperemeter in Reihe, Voltmeter parallel).
 * - Exponentialfunktion nur anwenden (U(t), I(t) einsetzen), keine Differentialgleichung; die Steigung
 *   erscheint nur als Änderungsrate (Anfangstangente).
 *
 * Konventionen: Dezimalkomma; Konstanten in der Aufgabe: ε₀ = 8,85·10⁻¹² As/(Vm), μ₀ = 4π·10⁻⁷ Vs/(Am).
 * Ergebnisse stehen in passenden Einheitenvorsätzen (µF, pF, mJ, mT, mA), damit ohne Zehnerpotenz
 * eingegeben werden kann; Toleranz etwa 1 %. Die Fallbeschleunigung g wird in diesem Lernbereich nicht
 * benötigt.
 *
 * Regeln (docs/PHYSIK-GYM-AUSBAU-PLAN.md, physik-agent-regeln, physik-content-auftrag-p5):
 * - Alles bleibt neu: true / released: false (kein Thema der Oberstufe ist freigegeben); freigegebene
 *   Generatoren werden nicht angefasst. HAND_WRITTEN gewinnt bei Überschneidung.
 * - Grundkurs-Niveau (Formelsammlung Sek II); Leistungskurs-Tiefe (Integrale, Differentialgleichungen)
 *   nicht vorwegnehmen.
 * - Mindestens 12 unabhängige Identitäten je Thema (SCENARIO_GROUPS), eigener dedupeKey je Aufgabe
 *   (Präfix ph:j11gkn:), Einfachauswahl höchstens 35 %, Rechnen höchstens 50 %.
 * - Prüfen: npx vitest run physikNeuQuality -t "J11GK LB3"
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

export const PHYSIK_J11GK_LB3_NEU_TOPIC_IDS: readonly string[] = [
  'ph-j11gk-lb3-kondensator',
  'ph-j11gk-lb3-laden',
  'ph-j11gk-lb3-spule',
  'ph-j11gk-lb3-messung',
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
  /** absolute Toleranz (Standard: ca. 1 %, hier je Aufgabe gesetzt) */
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

// ─── ph-j11gk-lb3-kondensator: Kondensator C = Q/U ────────────────────────────

const quGeradeScene: CoordinateScene = {
  xRange: [0, 10],
  yRange: [0, 12],
  snap: 'integer',
  objects: [{ id: 'qu-gerade-2uf', kind: 'line', x1: 0, y1: 0, x2: 5, y2: 10 }],
}

const kondensator: Topic['generate'] = mixedVariants(
  val({
    key: 'lb3-k-c-aus-q-u',
    q: 'Ein Kondensator trägt bei der Spannung 12 V die Ladung 240 µC. Berechne seine Kapazität. Gib sie in Mikrofarad an.',
    value: 20,
    unit: 'µF',
    kind: 'integer',
    why: 'Die Kapazität ist der Quotient aus Ladung und Spannung: C = Q / U = 240 µC / 12 V = 20 µF.',
    fw: 'Die Kapazität C eines Kondensators ist der Quotient aus der Ladung Q auf einer Platte und der anliegenden Spannung U, also C = Q / U. Ihre Einheit ist das Farad mit 1 F = 1 C/V; in Schaltungen verwendet man meist Mikrofarad, Nanofarad oder Pikofarad.',
  }),
  val({
    key: 'lb3-k-q-aus-c-u',
    q: 'Ein Elektrolytkondensator mit der Kapazität 4700 µF wird an die Spannung 9,0 V angeschlossen und vollständig aufgeladen. Welche Ladung trägt er dann? Gib sie in Millicoulomb an.',
    value: 42.3,
    unit: 'mC',
    kind: 'decimal',
    eps: 0.5,
    why: 'Aus C = Q / U folgt Q = C · U = 4700 µF · 9,0 V = 42 300 µC = 42,3 mC.',
    fw: 'Bei fester Kapazität ist die gespeicherte Ladung proportional zur Spannung, Q = C · U. Dabei sind die Ladungen auf den beiden Platten entgegengesetzt gleich groß.',
  }),
  val({
    key: 'lb3-k-platte-c',
    q: 'Ein Plattenkondensator hat quadratische Platten mit der Kantenlänge 20 cm im Abstand 1,0 mm; zwischen den Platten befindet sich Luft (ε_r ≈ 1). Berechne die Kapazität und gib sie in Pikofarad an. Verwende ε₀ = 8,85·10⁻¹² As/(Vm).',
    value: 354,
    unit: 'pF',
    kind: 'decimal',
    eps: 4,
    why: 'Die Plattenfläche beträgt A = 0,20 m · 0,20 m = 0,040 m². Damit ist C = ε₀ · A / d = 8,85·10⁻¹² As/(Vm) · 0,040 m² / 1,0·10⁻³ m = 3,54·10⁻¹⁰ F = 354 pF.',
    fw: 'Für den Plattenkondensator gilt C = ε₀ · ε_r · A / d mit der Plattenfläche A, dem Plattenabstand d und der Permittivitätszahl ε_r des Stoffs zwischen den Platten. Längen müssen dabei in Meter, Flächen in Quadratmeter eingesetzt werden.',
  }),
  mc({
    key: 'lb3-k-abstand-getrennt',
    q: 'Ein Plattenkondensator wird an eine Spannungsquelle angeschlossen, aufgeladen und danach von der Quelle getrennt. Anschließend vergrößert man den Plattenabstand auf das Doppelte. Was geschieht mit der Spannung zwischen den Platten?',
    right: 'Sie verdoppelt sich, weil die Ladung gleich bleibt, die Kapazität aber sinkt.',
    wrong: [
      'Sie bleibt gleich, weil die Quelle nicht mehr angeschlossen ist und nichts nachfließt.',
      'Sie halbiert sich, weil das Feld bei größerem Abstand schwächer wird und weniger Ladung hält.',
      'Sie sinkt auf null, weil die Ladung bei größerem Abstand über die Luft abfließt und fehlt.',
    ],
    why: 'Ohne Quelle kann keine Ladung zu- oder abfließen, Q bleibt konstant. Wegen C = ε₀ε_r·A/d halbiert sich die Kapazität beim doppelten Abstand, und aus U = Q / C folgt die doppelte Spannung.',
    fw: 'Kapazität, Ladung und Spannung eines Kondensators hängen über C = Q / U zusammen. Für den Plattenkondensator gilt C = ε₀ · ε_r · A / d. Ob die Quelle angeschlossen ist oder nicht, entscheidet darüber, welche Größe sich bei einer Änderung des Aufbaus frei einstellen kann.',
  }),
  mc({
    key: 'lb3-k-abstand-angeschlossen',
    q: 'Ein Plattenkondensator bleibt an eine Batterie mit konstanter Spannung angeschlossen. Der Plattenabstand wird halbiert. Was gilt danach?',
    right: 'Die Kapazität wird größer, die Batterie liefert Ladung nach, und die Ladung wächst.',
    wrong: [
      'Die Ladung bleibt gleich, aber die Spannung zwischen den Platten wird größer als zuvor.',
      'Kapazität und Ladung bleiben gleich, nur die Feldstärke zwischen den Platten ändert sich.',
      'Die Kapazität sinkt, weil die Platten näher beisammen liegen und sich stärker beeinflussen.',
    ],
    why: 'Die Batterie hält die Spannung konstant. Die Kapazität verdoppelt sich bei halbem Abstand, und aus Q = C · U folgt bei gleichem U die doppelte Ladung, die aus der Batterie nachfließt.',
    fw: 'Kapazität, Ladung und Spannung eines Kondensators hängen über Q = C · U zusammen. Für den Plattenkondensator gilt C = ε₀ · ε_r · A / d. Eine Batterie kann Ladung liefern und aufnehmen.',
  }),
  val({
    key: 'lb3-k-dielektrikum-c',
    q: 'Ein Plattenkondensator hat mit Luft zwischen den Platten die Kapazität 85 pF. Man schiebt eine Glasplatte mit ε_r = 6 ein, die den Raum zwischen den Platten vollständig ausfüllt. Welche Kapazität hat er jetzt? Gib sie in Pikofarad an.',
    value: 510,
    unit: 'pF',
    kind: 'integer',
    why: 'Das Dielektrikum vervielfacht die Kapazität um die Permittivitätszahl: C = ε_r · C_Luft = 6 · 85 pF = 510 pF.',
    fw: 'Füllt ein Dielektrikum mit der Permittivitätszahl ε_r den Raum zwischen den Platten vollständig aus, so wird die Kapazität gegenüber dem luftgefüllten Kondensator mit ε_r multipliziert. Luft hat näherungsweise ε_r = 1.',
  }),
  mc({
    key: 'lb3-k-dielektrikum-warum',
    q: 'Warum steigt die Kapazität eines Plattenkondensators, wenn man einen Isolator (Dielektrikum) zwischen die Platten schiebt?',
    right: 'Der Isolator wird polarisiert und schwächt das Feld; bei gleicher Ladung sinkt die Spannung.',
    wrong: [
      'Der Isolator leitet Ladung von einer Platte zur anderen, sodass mehr Ladung gespeichert wird.',
      'Der Isolator vergrößert die Plattenfläche, auf der sich die Ladung sammeln kann.',
      'Der Isolator zieht die Platten zusammen, wodurch der Plattenabstand deutlich kleiner wird.',
    ],
    why: 'Im Feld richten sich die Ladungen im Isolator aus. Sie erzeugen ein Gegenfeld, das das Gesamtfeld schwächt. Bei gleicher Ladung gehört deshalb eine kleinere Spannung dazu, und die Kapazität C = Q / U wächst.',
    fw: 'Ein Dielektrikum ist ein Isolator zwischen den Kondensatorplatten. Seine Wirkung beschreibt die Permittivitätszahl ε_r, die in die Formel für die Kapazität eingeht.',
  }),
  val({
    key: 'lb3-k-energie-elko',
    q: 'Ein Elektrolytkondensator mit 2200 µF ist auf 16 V aufgeladen. Welche Energie ist in seinem elektrischen Feld gespeichert? Gib sie in Millijoule an.',
    value: 281.6,
    unit: 'mJ',
    kind: 'decimal',
    eps: 3,
    why: 'W = ½ · C · U² = 0,5 · 2200·10⁻⁶ F · (16 V)² = 0,5 · 2,2·10⁻³ F · 256 V² = 0,2816 J = 281,6 mJ.',
    fw: 'Die in einem geladenen Kondensator gespeicherte Energie berechnet man mit W = ½ · C · U². Sie steckt im elektrischen Feld zwischen den Platten.',
  }),
  (): Task => ({
    ...barChartTask({
      question:
        'Ein Kondensator mit der Kapazität 100 µF wird nacheinander auf 1 V, 2 V und 3 V aufgeladen. Stelle im Säulendiagramm die jeweils gespeicherte Energie in Mikrojoule dar.',
      categories: ['U = 1 V', 'U = 2 V', 'U = 3 V'],
      data: [50, 200, 450],
      yMax: 500,
      step: 50,
      yLabel: 'Energie in µJ',
      solution: '50 µJ, 200 µJ und 450 µJ',
      explanation:
        'Mit W = ½ · C · U² ergibt sich bei 1 V: 0,5 · 100 µF · 1 V² = 50 µJ, bei 2 V: 200 µJ und bei 3 V: 450 µJ. Die Energie wächst mit dem Quadrat der Spannung, deshalb steigen die Säulen immer stärker.',
      dedupeKey: 'ph:j11gkn:lb3-k-energie-balken',
    }),
    fachwissen: {
      text: 'Die gespeicherte Energie eines Kondensators berechnet man mit W = ½ · C · U². Dabei gilt 1 µF · 1 V² = 1 µJ.',
    },
  }),
  val({
    key: 'lb3-k-reihe-c',
    q: 'Zwei Kondensatoren mit 15 µF und 10 µF werden in Reihe geschaltet. Berechne die Gesamtkapazität. Gib sie in Mikrofarad an.',
    value: 6,
    unit: 'µF',
    kind: 'integer',
    why: 'Bei der Reihenschaltung addieren sich die Kehrwerte: 1/C = 1/15 µF + 1/10 µF = (2 + 3)/30 µF = 5/30 µF. Also ist C = 6 µF.',
    fw: 'Bei der Reihenschaltung von Kondensatoren addieren sich die Kehrwerte der Kapazitäten, 1/C = 1/C₁ + 1/C₂. Bei der Parallelschaltung addieren sich dagegen die Kapazitäten selbst.',
  }),
  val({
    key: 'lb3-k-reihe-spannung',
    q: 'Zwei zuvor ungeladene Kondensatoren mit 2,0 µF und 6,0 µF sind in Reihe geschaltet und werden an 12 V vollständig aufgeladen. Welche Spannung liegt am 2,0-µF-Kondensator? Gib sie in Volt an.',
    value: 9,
    unit: 'V',
    kind: 'integer',
    why: 'Die Gesamtkapazität ist 1/C = 1/2,0 µF + 1/6,0 µF = 4/6,0 µF, also C = 1,5 µF. Die Ladung beider Kondensatoren ist Q = 1,5 µF · 12 V = 18 µC. Am 2,0-µF-Kondensator liegt U = Q / C₁ = 18 µC / 2,0 µF = 9 V (am anderen 3 V).',
    fw: 'In einer Reihenschaltung tragen alle Kondensatoren dieselbe Ladung Q. Die Teilspannungen ergeben sich aus U₁ = Q / C₁ und U₂ = Q / C₂ und addieren sich zur Gesamtspannung.',
  }),
  ms({
    key: 'lb3-k-ms-reihe',
    q: 'Zwei zuvor ungeladene Kondensatoren mit verschiedener Kapazität werden in Reihe geschaltet und an eine Gleichspannungsquelle angeschlossen. Welche Aussagen gelten nach dem Aufladen?',
    right: [
      'Beide Kondensatoren tragen dieselbe Ladung.',
      'Die Gesamtkapazität ist kleiner als die kleinere Einzelkapazität.',
      'Am Kondensator mit der kleineren Kapazität liegt die größere Spannung.',
    ],
    wrong: [
      'Beide Kondensatoren haben dieselbe Spannung.',
      'Die Gesamtkapazität ist die Summe der beiden Einzelkapazitäten.',
    ],
    why: 'Durch die Reihenschaltung fließt dieselbe Ladung auf beide Kondensatoren. Wegen U = Q / C ist die Spannung bei kleinerem C größer, und weil sich die Kehrwerte addieren, liegt die Gesamtkapazität unter jeder Einzelkapazität.',
    fw: 'Für jeden Kondensator gilt C = Q / U. Kondensatoren verhalten sich in Reihe und parallel anders als Widerstände: Man darf die Regeln für Widerstände nicht einfach übertragen, sondern muss von Q = C · U ausgehen.',
  }),
  ms({
    key: 'lb3-k-ms-groessen',
    q: 'Wovon hängt die Kapazität eines Plattenkondensators ab?',
    right: ['von der Plattenfläche', 'vom Plattenabstand', 'vom Stoff zwischen den Platten'],
    wrong: ['von der angelegten Spannung', 'von der gespeicherten Ladung'],
    why: 'Die Kapazität ist eine Eigenschaft des Bauteils und hängt von Plattenfläche, Plattenabstand und Dielektrikum ab. Spannung und Ladung ändern sich im selben Verhältnis (Q = C · U), ihr Quotient bleibt gleich.',
    fw: 'Die Kapazität beschreibt, wie viel Ladung ein Kondensator je Volt Spannung aufnimmt, C = Q / U. Ihre Einheit ist 1 F = 1 C/V.',
  }),
  (): Task => ({
    ...coordinateDrawTask({
      question:
        'Ein Kondensator hat die Kapazität 2,0 µF. Zeichne seine Q-U-Gerade. Waagerechte Achse: Spannung U in V, senkrechte Achse: Ladung Q in µC.',
      solutionScene: quGeradeScene,
      solution: 'Gerade durch den Ursprung und den Punkt (5 | 10)',
      explanation:
        'Aus Q = C · U folgt Q = 2,0 µF · U, also Q in µC = 2 · U in V. Bei U = 5 V ergibt sich Q = 10 µC. Die Gerade verläuft durch den Ursprung und (5 | 10); ihre Steigung ist die Kapazität.',
      allowedTools: ['select', 'line', 'delete'],
      instruction: 'Wähle das Werkzeug „Gerade“ und setze zwei Punkte auf der gesuchten Linie.',
    }),
    dedupeKey: 'ph:j11gkn:lb3-k-qu-gerade-2uf',
    fachwissen: {
      text: 'Trägt man die Ladung eines Kondensators über der Spannung auf, erhält man eine Ursprungsgerade. Ihre Steigung ist die Kapazität C = Q / U.',
    },
  }),
  (): Task =>
    coordinateClickTask({
      question:
        'Ein Kondensator hat die Kapazität 3,0 µF. Trage die zu den Spannungen 1 V, 2 V, 3 V und 4 V gehörenden Ladungen als Punkte ein. Waagerechte Achse: Spannung U in V, senkrechte Achse: Ladung Q in µC.',
      x: 1,
      y: 3,
      points: [
        { x: 1, y: 3 },
        { x: 2, y: 6 },
        { x: 3, y: 9 },
        { x: 4, y: 12 },
      ],
      xRange: [0, 5],
      yRange: [0, 14],
      solution: 'Punkte (1 | 3), (2 | 6), (3 | 9) und (4 | 12)',
      explanation:
        'Aus Q = C · U ergibt sich bei 3,0 µF: 3 µC, 6 µC, 9 µC und 12 µC. Die vier Punkte liegen auf einer Ursprungsgeraden mit der Steigung 3 µC/V.',
      instruction: 'Tippe nacheinander die vier gesuchten Punkte im Koordinatensystem an:',
      dedupeKey: 'ph:j11gkn:lb3-k-qu-punkte-3uf',
      fachwissen: {
        text: 'Die Ladung eines Kondensators ist zur Spannung proportional, Q = C · U. Messpunkte im Q-U-Diagramm liegen deshalb auf einer Geraden durch den Ursprung.',
      },
    }),
  srt({
    key: 'lb3-k-sort-ladung',
    q: 'Fünf Kondensatoren werden jeweils an 5,0 V angeschlossen und vollständig aufgeladen. Ordne sie nach der gespeicherten Ladung. Beginne mit der kleinsten.',
    inOrder: ['220 nF', '1,5 µF', '100 µF', '4700 µF', '1 F (Superkondensator)'],
    why: 'Bei gleicher Spannung ist Q = C · U proportional zur Kapazität: 1,1 µC (220 nF), 7,5 µC (1,5 µF), 0,50 mC (100 µF), 23,5 mC (4700 µF) und 5,0 C (1 F).',
    fw: 'Die Ladung eines Kondensators berechnet man mit Q = C · U. Dabei muss man die Vorsätze beachten: 1 µF = 10⁻⁶ F und 1 nF = 10⁻⁹ F.',
  }),
  ce({
    key: 'lb3-k-ce-kapazitaet',
    q: 'Ordne jeder Änderung an einem Kondensator die zutreffende Folge zu.',
    pairs: [
      ['Plattenabstand halbieren (Fläche und Material bleiben gleich)', 'Die Kapazität verdoppelt sich.'],
      ['Plattenfläche halbieren (Abstand und Material bleiben gleich)', 'Die Kapazität halbiert sich.'],
      ['Dielektrikum mit ε_r = 4 vollständig zwischen die Platten schieben', 'Die Kapazität wird viermal so groß.'],
      ['Spannung am Kondensator verdoppeln (Bauteil bleibt gleich)', 'Die Ladung verdoppelt sich, die Kapazität bleibt gleich.'],
    ],
    why: 'In C = ε₀ · ε_r · A / d steht der Abstand im Nenner und Fläche sowie ε_r im Zähler. Die Spannung ändert nur die Ladung (Q = C · U), nicht die Kapazität des Bauteils.',
    fw: 'Die Kapazität eines Plattenkondensators wird durch seine Geometrie und das Dielektrikum festgelegt. Ladung und Spannung sind dagegen Betriebsgrößen, die über C = Q / U zusammenhängen.',
    leftTitle: 'Änderung',
    rightTitle: 'Folge',
  }),
  pm({
    key: 'lb3-k-pm-einheiten',
    q: 'Ordne jeder Größe die passende Einheit mit ihrer Beziehung zu.',
    pairs: [
      ['Kapazität C', 'Farad: 1 F = 1 C/V'],
      ['Ladung Q', 'Coulomb: 1 C = 1 A·s'],
      ['Energie W', 'Joule: 1 J = 1 C·V'],
      ['elektrische Feldkonstante ε₀', 'As/(Vm)'],
    ],
    why: 'Aus C = Q / U folgt für die Einheit 1 F = 1 C/V. Eine Ladung ist Stromstärke mal Zeit (1 C = 1 A·s), und die Energie eines Kondensators entspricht Ladung mal Spannung (1 J = 1 C·V). Die Feldkonstante ε₀ hat die Einheit As/(Vm), weil C = ε₀ · A / d in F = As/V ergibt.',
    fw: 'Die Einheiten der elektrischen Größen hängen über die Definitionsgleichungen zusammen. Aus Formeln wie C = Q / U oder W = Q · U lassen sich Einheitenbeziehungen ableiten.',
  }),
)

// ─── ph-j11gk-lb3-laden: Laden und Entladen ───────────────────────────────────

const anfangstangenteScene: CoordinateScene = {
  xRange: [0, 6],
  yRange: [0, 8],
  snap: 'integer',
  objects: [{ id: 'anfangstangente', kind: 'line', x1: 0, y1: 0, x2: 3, y2: 6 }],
}

const anfangstangenteEntladungScene: CoordinateScene = {
  xRange: [0, 6],
  yRange: [0, 9],
  snap: 'integer',
  objects: [{ id: 'anfangstangente-entladung', kind: 'line', x1: 0, y1: 8, x2: 4, y2: 0 }],
}

const laden: Topic['generate'] = mixedVariants(
  val({
    key: 'lb3-l-tau-rc',
    q: 'Ein Kondensator mit 220 µF wird über einen Widerstand von 47 kΩ geladen. Berechne die Zeitkonstante in Sekunden.',
    value: 10.34,
    unit: 's',
    kind: 'decimal',
    eps: 0.1,
    why: 'τ = R · C = 47 000 Ω · 220·10⁻⁶ F = 10,34 s.',
    fw: 'Die Zeitkonstante τ = R · C bestimmt, wie schnell sich ein Kondensator über einen Widerstand lädt oder entlädt. Setzt man R in Ohm und C in Farad ein, erhält man τ in Sekunden.',
  }),
  val({
    key: 'lb3-l-r-aus-tau',
    q: 'Ein Kondensator mit 470 µF entlädt sich über einen Widerstand; die gemessene Zeitkonstante beträgt 4,7 s. Berechne den Widerstand. Gib ihn in Kiloohm an.',
    value: 10,
    unit: 'kΩ',
    kind: 'integer',
    why: 'Aus τ = R · C folgt R = τ / C = 4,7 s / 470·10⁻⁶ F = 10 000 Ω = 10 kΩ.',
    fw: 'Die Zeitkonstante hängt über τ = R · C von Widerstand und Kapazität ab. Die Gleichung lässt sich nach jeder der drei Größen umstellen.',
  }),
  val({
    key: 'lb3-l-laden-uc-tau',
    q: 'Ein ungeladener Kondensator (100 µF) wird über einen Widerstand von 47 kΩ an eine Batterie mit 9,0 V angeschlossen. Welche Spannung liegt am Kondensator, wenn seit dem Einschalten genau eine Zeitkonstante vergangen ist? Gib sie in Volt an.',
    value: 5.69,
    unit: 'V',
    kind: 'decimal',
    eps: 0.06,
    why: 'Die Zeitkonstante ist τ = 47 kΩ · 100 µF = 4,7 s, gefragt ist also t = τ. Es gilt U_C = U₀ · (1 − e^(−1)) = 9,0 V · (1 − 0,368) = 5,69 V, das sind etwa 63 % der Batteriespannung.',
    fw: 'Beim Laden eines Kondensators über einen Widerstand gilt U_C(t) = U₀ · (1 − e^(−t/τ)) mit der Quellenspannung U₀. Die Kondensatorspannung nähert sich dabei immer langsamer dem Wert U₀.',
  }),
  val({
    key: 'lb3-l-entladen-2tau',
    q: 'Ein Kondensator ist auf 12 V geladen und entlädt sich über einen Widerstand mit der Zeitkonstante 3,0 s. Welche Spannung liegt 6,0 s nach Beginn der Entladung an ihm an? Gib sie in Volt an.',
    value: 1.62,
    unit: 'V',
    kind: 'decimal',
    eps: 0.03,
    why: 'Wegen t = 6,0 s = 2 · τ gilt U(t) = U₀ · e^(−2) = 12 V · 0,1353 = 1,62 V.',
    fw: 'Beim Entladen eines Kondensators über einen Widerstand sinkt die Spannung nach U(t) = U₀ · e^(−t/τ). Man setzt dazu t und τ in derselben Zeiteinheit ein.',
  }),
  val({
    key: 'lb3-l-halbwertszeit',
    q: 'Ein Kondensator (100 µF) entlädt sich über einen Widerstand von 80 kΩ. Nach welcher Zeit ist seine Spannung auf die Hälfte des Anfangswerts gesunken? Gib die Zeit in Sekunden an.',
    value: 5.5,
    unit: 's',
    kind: 'decimal',
    eps: 0.06,
    why: 'Die Zeitkonstante beträgt τ = 80 kΩ · 100 µF = 8,0 s. Die Halbwertszeit ist T½ = τ · ln 2 = 8,0 s · 0,693 = 5,5 s.',
    fw: 'Die Halbwertszeit T½ ist die Zeit, in der eine exponentiell abnehmende Größe auf die Hälfte sinkt. Sie hängt über T½ = τ · ln 2 mit der Zeitkonstante zusammen.',
  }),
  val({
    key: 'lb3-l-entladestrom-tau',
    q: 'Ein Kondensator (100 µF) ist auf 6,0 V geladen und wird zur Zeit t = 0 über einen Widerstand von 2,2 kΩ entladen. Welche Stromstärke fließt genau eine Zeitkonstante nach Beginn der Entladung? Gib sie in Milliampere an.',
    value: 1.0,
    unit: 'mA',
    kind: 'decimal',
    eps: 0.03,
    why: 'Der Anfangsstrom ist I₀ = U₀ / R = 6,0 V / 2200 Ω = 2,73 mA. Nach t = τ gilt I = I₀ · e^(−1) = 2,73 mA · 0,368 = 1,00 mA.',
    fw: 'Beim Entladen ist die Stromstärke zu Beginn I₀ = U₀ / R und nimmt wie die Spannung exponentiell ab, I(t) = I₀ · e^(−t/τ). Der Strom ist stets proportional zur momentanen Kondensatorspannung.',
  }),
  val({
    key: 'lb3-l-ladezeit-95',
    q: 'Ein Kondensator (47 µF) wird über einen Widerstand von 22 kΩ aus einer Gleichspannungsquelle geladen. Nach welcher Zeit hat seine Spannung 95 % des Endwerts erreicht? Gib die Zeit in Sekunden an.',
    value: 3.1,
    unit: 's',
    kind: 'decimal',
    eps: 0.04,
    why: 'Die Zeitkonstante ist τ = 22 kΩ · 47 µF = 1,034 s. Aus 0,95 = 1 − e^(−t/τ) folgt e^(−t/τ) = 0,05 und t = −τ · ln 0,05 = 1,034 s · 3,00 = 3,10 s.',
    fw: 'Aus U_C(t) = U₀ · (1 − e^(−t/τ)) lässt sich die Zeit bis zu einem bestimmten Bruchteil des Endwerts berechnen, indem man nach t umstellt. Der natürliche Logarithmus ln ist die Umkehrung von e^x.',
  }),
  mc({
    key: 'lb3-l-strom-laden',
    q: 'Ein ungeladener Kondensator wird über einen Widerstand an eine Gleichspannungsquelle angeschlossen. Wie verändert sich die Stromstärke im Stromkreis während des Ladevorgangs?',
    right: 'Sie ist am Anfang am größten und nimmt dann exponentiell bis auf null ab.',
    wrong: [
      'Sie ist am Anfang null und steigt bis zu einem Endwert an.',
      'Sie bleibt konstant, bis der Kondensator voll ist, und fällt dann auf null.',
      'Sie wächst mit der Spannung am Kondensator, weil mehr Ladung bereitsteht.',
    ],
    why: 'Zu Beginn liegt die ganze Quellenspannung am Widerstand, der Strom ist I₀ = U₀ / R. Mit wachsender Kondensatorspannung bleibt immer weniger Spannung am Widerstand übrig, und der Strom sinkt gegen null.',
    fw: 'Im Stromkreis aus Quelle, Widerstand und Kondensator verteilt sich die Quellenspannung auf Widerstand und Kondensator. Am Widerstand gilt das Ohm’sche Gesetz U_R = R · I; die Kondensatorspannung ist U_C = Q / C.',
  }),
  mc({
    key: 'lb3-l-c-verdoppeln',
    q: 'Ein Kondensator wird über einen Widerstand an einer 5,0-V-Quelle geladen. Nun ersetzt man ihn durch einen Kondensator mit doppelter Kapazität. Was ändert sich?',
    right: 'Der Ladevorgang dauert doppelt so lang; die Endspannung bleibt 5,0 V.',
    wrong: [
      'Der Ladevorgang dauert gleich lang; die Endspannung wird 10 V.',
      'Der Ladevorgang dauert halb so lang; die Endspannung bleibt 5,0 V.',
      'Nichts ändert sich: Dauer und Endspannung bleiben gleich, weil der Widerstand derselbe ist.',
    ],
    why: 'Die Endspannung wird von der Quelle bestimmt und bleibt 5,0 V. Die Zeitkonstante τ = R · C verdoppelt sich mit C, deshalb dauert der Vorgang doppelt so lang, und am Ende ist die doppelte Ladung gespeichert.',
    fw: 'Der Ladevorgang eines Kondensators über einen Widerstand wird von der Quellenspannung U₀, dem Widerstand R und der Kapazität C bestimmt. Für die Ladung gilt Q = C · U.',
  }),
  (): Task =>
    coordinateClickTask({
      question:
        'Ein Kondensator (100 µF) wird über einen Widerstand von 20 kΩ an eine Quelle mit 10 V angeschlossen; die Zeitkonstante beträgt 2 s. Trage die Kondensatorspannung zu den Zeiten 0 s, 2 s, 4 s und 8 s als Punkte ein, auf ganze Volt gerundet. Waagerechte Achse: Zeit t in s, senkrechte Achse: Spannung U_C in V.',
      x: 0,
      y: 0,
      points: [
        { x: 0, y: 0 },
        { x: 2, y: 6 },
        { x: 4, y: 9 },
        { x: 8, y: 10 },
      ],
      xRange: [0, 9],
      yRange: [0, 11],
      solution: 'Punkte (0 | 0), (2 | 6), (4 | 9) und (8 | 10)',
      explanation:
        'Mit U_C = 10 V · (1 − e^(−t/2 s)) ergibt sich: bei 0 s 0 V, bei 2 s 6,3 V ≈ 6 V, bei 4 s 8,6 V ≈ 9 V und bei 8 s 9,8 V ≈ 10 V. Die Kurve steigt anfangs steil und flacht dann ab.',
      instruction: 'Tippe nacheinander die vier gesuchten Punkte im Koordinatensystem an:',
      dedupeKey: 'ph:j11gkn:lb3-l-punkte-ladekurve',
      fachwissen: {
        text: 'Beim Laden gilt U_C(t) = U₀ · (1 − e^(−t/τ)). Die Spannung steigt zu Beginn am schnellsten und nähert sich dem Wert U₀ immer langsamer.',
      },
    }),
  (): Task =>
    coordinateClickTask({
      question:
        'Ein auf 10 V geladener Kondensator (3,0 mF) wird über einen Widerstand von 1,0 kΩ entladen. Trage die Stromstärke zu den Zeiten 0 s, 3 s und 6 s als Punkte ein, auf ganze Milliampere gerundet. Waagerechte Achse: Zeit t in s, senkrechte Achse: Stromstärke I in mA.',
      x: 0,
      y: 10,
      points: [
        { x: 0, y: 10 },
        { x: 3, y: 4 },
        { x: 6, y: 1 },
      ],
      xRange: [0, 9],
      yRange: [0, 11],
      solution: 'Punkte (0 | 10), (3 | 4) und (6 | 1)',
      explanation:
        'Die Zeitkonstante ist τ = 1,0 kΩ · 3,0 mF = 3 s, der Anfangsstrom I₀ = 10 V / 1,0 kΩ = 10 mA. Nach 3 s fließen 10 mA · e^(−1) = 3,7 mA ≈ 4 mA, nach 6 s 10 mA · e^(−2) = 1,35 mA ≈ 1 mA.',
      instruction: 'Tippe nacheinander die drei gesuchten Punkte im Koordinatensystem an:',
      dedupeKey: 'ph:j11gkn:lb3-l-punkte-entladestrom',
      fachwissen: {
        text: 'Der Entladestrom beginnt bei I₀ = U₀ / R und fällt exponentiell ab, I(t) = I₀ · e^(−t/τ). Nach jeder weiteren Zeitkonstante sinkt er auf denselben Bruchteil des vorherigen Werts.',
      },
    }),
  (): Task => ({
    ...coordinateDrawTask({
      question:
        'Ein Kondensator wird über einen Widerstand an U₀ = 6 V gelegt; die Zeitkonstante beträgt 3 s. Die Ladekurve U_C(t) beginnt im Ursprung mit der Anfangssteigung U₀ / τ. Zeichne die Anfangstangente, also die Gerade durch den Ursprung mit dieser Steigung. Waagerechte Achse: Zeit t in s, senkrechte Achse: Spannung U_C in V.',
      solutionScene: anfangstangenteScene,
      solution: 'Gerade durch den Ursprung und den Punkt (3 | 6)',
      explanation:
        'Die Anfangssteigung ist U₀ / τ = 6 V / 3 s = 2 V/s. Die Gerade durch den Ursprung mit dieser Steigung geht durch (3 | 6). Die Tangente erreicht den Endwert U₀ schon nach τ = 3 s. Die Ladekurve selbst hat dann erst etwa 3,8 V erreicht, weil ihre Steigung mit der Zeit abnimmt.',
      allowedTools: ['select', 'line', 'delete'],
      instruction: 'Wähle das Werkzeug „Gerade“ und setze zwei Punkte auf der gesuchten Linie.',
    }),
    dedupeKey: 'ph:j11gkn:lb3-l-anfangstangente',
    fachwissen: {
      text: 'Die Steigung einer Kurve in einem Punkt beschreibt die momentane Änderungsrate der dargestellten Größe. Eine Gerade durch den Ursprung ist durch ihre Steigung eindeutig festgelegt.',
    },
  }),
  (): Task => ({
    ...coordinateDrawTask({
      question:
        'Ein auf U₀ = 8 V geladener Kondensator wird zur Zeit t = 0 über einen Widerstand entladen; die Zeitkonstante beträgt 4 s. Die Entladekurve U(t) beginnt bei 8 V, und ihre Anfangssteigung ist −U₀ / τ. Zeichne die Anfangstangente, also die Gerade durch den Punkt (0 | 8) mit dieser Steigung. Waagerechte Achse: Zeit t in s, senkrechte Achse: Spannung U in V.',
      solutionScene: anfangstangenteEntladungScene,
      solution: 'Gerade durch (0 | 8) und (4 | 0)',
      explanation:
        'Die Anfangssteigung ist −U₀ / τ = −8 V / 4 s = −2 V/s. Die Gerade durch (0 | 8) mit dieser Steigung schneidet die Zeitachse bei t = 4 s = τ. Die Entladekurve selbst liegt bei t = τ noch bei 8 V · 0,368 = 2,9 V über der Achse, weil ihr Gefälle mit der Zeit abnimmt.',
      allowedTools: ['select', 'line', 'delete'],
      instruction: 'Wähle das Werkzeug „Gerade“ und setze zwei Punkte auf der gesuchten Linie.',
    }),
    dedupeKey: 'ph:j11gkn:lb3-l-anfangstangente-entladung',
    fachwissen: {
      text: 'Die Steigung einer Kurve in einem Punkt beschreibt die momentane Änderungsrate der dargestellten Größe. Eine Gerade ist durch einen Punkt und ihre Steigung eindeutig festgelegt; eine negative Steigung bedeutet, dass die Größe abnimmt.',
    },
  }),
  (): Task => ({
    ...barChartTask({
      question:
        'Ein Kondensator entlädt sich über einen Widerstand. Stelle im Säulendiagramm dar, wie viel Prozent der Anfangsspannung zu den Zeiten t = 0, t = τ, t = 2τ und t = 3τ noch anliegen (auf Vielfache von 5 % gerundet).',
      categories: ['t = 0', 't = τ', 't = 2τ', 't = 3τ'],
      data: [100, 35, 15, 5],
      yMax: 100,
      step: 5,
      yLabel: 'U in % von U₀',
      solution: '100 %, 35 %, 15 % und 5 %',
      explanation:
        'Mit U/U₀ = e^(−t/τ) ergeben sich 100 %, 36,8 %, 13,5 % und 5,0 %. Auf Vielfache von 5 % gerundet sind das 100 %, 35 %, 15 % und 5 %.',
      dedupeKey: 'ph:j11gkn:lb3-l-balken-entladespannung',
    }),
    fachwissen: {
      text: 'Beim Entladen sinkt die Spannung nach U(t) = U₀ · e^(−t/τ). Bei gleichen Zeitabständen wird sie jedes Mal mit demselben Faktor multipliziert.',
    },
  }),
  (): Task =>
    withFw(
      meterReadTask({
        question:
          'Ein Kondensator wird über einen Widerstand entladen; der Entladestrom beginnt bei 5,0 mA. Berechne die Stromstärke, die genau eine Zeitkonstante nach Beginn fließt, und stelle sie am Amperemeter ein (auf die kleinste Skalenteilung gerundet).',
        instrument: 'amperemeter',
        mode: 'set',
        min: 0,
        max: 5,
        majorStep: 1,
        minorStep: 0.2,
        unit: 'mA',
        value: 1.8,
        startValue: 0,
        range: 'Messbereich 0 … 5 mA',
        solution: 'Zeiger bei 1,8 mA',
        explanation:
          'Nach t = τ ist I = I₀ · e^(−1) = 5,0 mA · 0,368 = 1,84 mA. Die kleinste Skalenteilung ist 0,2 mA; der Zeiger gehört deshalb auf 1,8 mA.',
        dedupeKey: 'ph:j11gkn:lb3-l-amperemeter-nach-tau',
      }),
      'Der Entladestrom ist zu jedem Zeitpunkt proportional zur Kondensatorspannung und nimmt wie diese exponentiell ab, I(t) = I₀ · e^(−t/τ). Am Messgerät bestimmt man zuerst, wofür ein Teilstrich steht.',
    ),
  ms({
    key: 'lb3-l-ms-entladen',
    q: 'Ein geladener Kondensator wird über einen Widerstand entladen. Welche Aussagen sind richtig?',
    right: [
      'Spannung und Stromstärke nehmen exponentiell ab.',
      'Die Ladung auf den Platten nimmt im gleichen Verhältnis ab wie die Spannung.',
      'Die zuvor gespeicherte Energie wird im Widerstand in thermische Energie umgewandelt.',
    ],
    wrong: [
      'Der Strom fließt wie beim Laden und ändert seine Richtung nicht.',
      'Nach einer Zeitkonstante ist der Kondensator vollständig entladen.',
    ],
    why: 'Wegen Q = C · U sinken Ladung und Spannung im selben Verhältnis, und der Strom ist U / R. Der Strom fließt beim Entladen entgegengesetzt zur Richtung beim Laden, und nach τ sind noch etwa 37 % der Anfangsspannung übrig.',
    fw: 'Ein geladener Kondensator speichert die Ladung Q = C · U und die Energie W = ½ · C · U². Beim Entladen über einen Widerstand gilt am Widerstand das Ohm’sche Gesetz U = R · I.',
  }),
  ce({
    key: 'lb3-l-ce-tau',
    q: 'Wie ändert sich die Zeitkonstante, wenn man die Bauteile verändert? Ordne zu.',
    pairs: [
      ['Widerstand verdoppeln (Kapazität bleibt)', 'τ verdoppelt sich: Der Vorgang dauert doppelt so lang.'],
      ['Kapazität halbieren (Widerstand bleibt)', 'τ halbiert sich: Der Vorgang geht doppelt so schnell.'],
      ['Widerstand halbieren und Kapazität verdoppeln', 'τ bleibt unverändert.'],
      ['Widerstand und Kapazität jeweils verdoppeln', 'τ wird viermal so groß.'],
    ],
    why: 'Wegen τ = R · C ändert sich τ im Produkt der Änderungsfaktoren: 2 · 1 = 2, 1 · ½ = ½, ½ · 2 = 1 und 2 · 2 = 4.',
    fw: 'Die Zeitkonstante ist das Produkt aus Widerstand und Kapazität, τ = R · C. Ändert man beide Größen, multiplizieren sich die Änderungsfaktoren.',
    leftTitle: 'Änderung',
    rightTitle: 'Folge',
  }),
  srt({
    key: 'lb3-l-sort-tau',
    q: 'Fünf RC-Glieder haben die angegebenen Bauteile. Ordne sie nach der Zeitkonstante. Beginne mit der kleinsten.',
    inOrder: [
      '2,2 kΩ und 10 µF',
      '470 Ω und 220 µF',
      '10 kΩ und 47 µF',
      '100 kΩ und 100 µF',
      '1 MΩ und 1000 µF',
    ],
    why: 'Mit τ = R · C ergeben sich 22 ms, 103 ms, 0,47 s, 10 s und 1000 s (etwa 17 Minuten).',
    fw: 'Die Zeitkonstante berechnet man aus τ = R · C. Beim Rechnen mit Vorsätzen setzt man R in Ohm und C in Farad ein, dann ergibt sich τ in Sekunden.',
  }),
  mc({
    key: 'lb3-l-energie-widerstand',
    q: 'Ein Kondensator entlädt sich vollständig über einen Widerstand. Was geschieht mit der zuvor im Kondensator gespeicherten Energie?',
    right: 'Sie wird im Widerstand in thermische Energie umgewandelt und abgegeben.',
    wrong: [
      'Sie bleibt im Kondensator erhalten, nur die Ladung fließt ab.',
      'Sie wird in magnetische Energie des Leiters umgewandelt und bleibt dort dauerhaft erhalten.',
      'Sie geht verloren, weil Energie beim Entladen nicht erhalten bleibt.',
    ],
    why: 'Der Entladestrom fließt durch den Widerstand und erwärmt ihn. Die Energie des elektrischen Feldes wird dabei vollständig in thermische Energie umgewandelt; die Gesamtenergie bleibt erhalten.',
    fw: 'Energie kann weder erzeugt noch vernichtet, sondern nur von einer Form in eine andere umgewandelt werden. Im Kondensator ist sie als W = ½ · C · U² im elektrischen Feld gespeichert.',
  }),
  mc({
    key: 'lb3-l-ladung-nicht-linear',
    q: 'Warum steigt die Spannung am Kondensator beim Laden über einen Widerstand nicht gleichmäßig an, sondern wird immer flacher?',
    right: 'Am Widerstand bleibt immer weniger Spannung übrig, daher sinkt der Ladestrom.',
    wrong: [
      'Der Widerstand wird mit der Zeit größer, weil er sich durch den Strom erwärmt.',
      'Die Quelle liefert mit der Zeit weniger Spannung, weil sie sich allmählich entlädt.',
      'Die Platten sind bald voll besetzt, sodass kaum noch Ladung aufgenommen werden kann.',
    ],
    why: 'Die Spannung am Widerstand ist U₀ − U_C und wird kleiner, wenn U_C steigt. Deshalb sinkt der Strom, und die Kondensatorspannung wächst pro Zeitabschnitt immer weniger.',
    fw: 'Die Stromstärke ist die je Zeit transportierte Ladung, I = ΔQ / Δt. Die Spannung am Kondensator hängt mit der Ladung über U_C = Q / C zusammen, am Widerstand gilt U_R = R · I.',
  }),
)

// ─── ph-j11gk-lb3-spule: Spule und Induktion (Einblick) ───────────────────────

const biGeradeScene: CoordinateScene = {
  xRange: [0, 5],
  yRange: [0, 12],
  snap: 'integer',
  objects: [{ id: 'b-i-gerade', kind: 'line', x1: 0, y1: 0, x2: 4, y2: 10 }],
}

const spule: Topic['generate'] = mixedVariants(
  val({
    key: 'lb3-s-b-berechnen',
    q: 'Eine lange, dünne Luftspule hat 600 Windungen auf 0,30 m Länge und wird von 2,0 A durchflossen. Berechne die magnetische Flussdichte im Inneren. Gib sie in Millitesla an. Verwende μ₀ = 4π·10⁻⁷ Vs/(Am).',
    value: 5.03,
    unit: 'mT',
    kind: 'decimal',
    eps: 0.06,
    why: 'B = μ₀ · N · I / l = 4π·10⁻⁷ Vs/(Am) · 600 · 2,0 A / 0,30 m = 5,03·10⁻³ T = 5,03 mT.',
    fw: 'Im Inneren einer langen Spule ist das Magnetfeld nahezu homogen. Für die Flussdichte gilt B = μ₀ · N · I / l mit der Windungszahl N, der Stromstärke I und der Länge l der Spule.',
  }),
  val({
    key: 'lb3-s-n-bestimmen',
    q: 'Eine 20 cm lange Luftspule soll bei der Stromstärke 1,2 A im Inneren die Flussdichte 3,77 mT erzeugen. Wie viele Windungen braucht sie? Verwende μ₀ = 4π·10⁻⁷ Vs/(Am).',
    value: 500,
    unit: 'Windungen',
    kind: 'decimal',
    eps: 5,
    why: 'Aus B = μ₀ · N · I / l folgt N = B · l / (μ₀ · I) = 3,77·10⁻³ T · 0,20 m / (4π·10⁻⁷ Vs/(Am) · 1,2 A) = 500.',
    fw: 'Die Gleichung B = μ₀ · N · I / l lässt sich nach jeder Größe umstellen. Für die Windungszahl benötigt man dazu Flussdichte, Länge und Stromstärke.',
  }),
  val({
    key: 'lb3-s-draht-laenge',
    q: 'Für eine Spule wickelt man 400 Windungen aus Kupferlackdraht auf einen Zylinder mit dem Durchmesser 4,0 cm. Wie lang ist der dafür benötigte Draht? Gib die Länge in Metern an (Anschlussenden bleiben unberücksichtigt).',
    value: 50.3,
    unit: 'm',
    kind: 'decimal',
    eps: 0.6,
    why: 'Eine Windung hat den Umfang π · d = π · 0,040 m = 0,1257 m. Für 400 Windungen sind das 400 · 0,1257 m = 50,3 m.',
    fw: 'Eine Windung ist näherungsweise ein Kreis. Die Drahtlänge für eine Spule ergibt sich aus der Windungszahl und dem Umfang einer Windung.',
  }),
  val({
    key: 'lb3-s-erdfeld',
    q: 'Die waagerechte Komponente des Erdmagnetfelds beträgt in Mitteleuropa gerundet 20 µT. Eine Luftspule mit 300 Windungen und der Länge 0,15 m soll in ihrem Inneren ein Feld erzeugen, das zehnmal so stark ist. Welche Stromstärke ist dafür nötig? Gib sie in Milliampere an. Verwende μ₀ = 4π·10⁻⁷ Vs/(Am).',
    value: 79.6,
    unit: 'mA',
    kind: 'decimal',
    eps: 1,
    why: 'Gesucht ist die Flussdichte B = 10 · 20 µT = 200 µT. Aus B = μ₀ · N · I / l folgt I = B · l / (μ₀ · N) = 2,0·10⁻⁴ T · 0,15 m / (4π·10⁻⁷ Vs/(Am) · 300) = 0,0796 A = 79,6 mA.',
    fw: 'Das Magnetfeld einer Spule überlagert sich mit dem Magnetfeld der Umgebung. Für die Spule allein gilt B = μ₀ · N · I / l, die Größenordnung des Erdfelds liegt bei einigen zehn Mikrotesla.',
  }),
  (): Task =>
    withFw(
      meterReadTask({
        question:
          'Eine Luftspule mit 500 Windungen und der Länge 0,25 m soll in ihrem Inneren die Flussdichte 7,5 mT erzeugen. Berechne die nötige Stromstärke und stelle sie am Amperemeter ein (auf die kleinste Skalenteilung gerundet). Verwende μ₀ = 4π·10⁻⁷ Vs/(Am).',
        instrument: 'amperemeter',
        mode: 'set',
        min: 0,
        max: 5,
        majorStep: 1,
        minorStep: 0.2,
        unit: 'A',
        value: 3,
        startValue: 0,
        range: 'Messbereich 0 … 5 A',
        solution: 'Zeiger bei 3 A',
        explanation:
          'Aus B = μ₀ · N · I / l folgt I = B · l / (μ₀ · N) = 7,5·10⁻³ T · 0,25 m / (4π·10⁻⁷ Vs/(Am) · 500) = 2,98 A. Auf die Skalenteilung 0,2 A gerundet stellt man 3 A ein.',
        dedupeKey: 'ph:j11gkn:lb3-s-amperemeter-einstellen',
      }),
      'Man stellt die Gleichung B = μ₀ · N · I / l nach der Stromstärke um und setzt alle Größen in SI-Einheiten ein. Am Messgerät bestimmt man zuerst, wofür ein Teilstrich steht.',
    ),
  mc({
    key: 'lb3-s-eisenkern',
    q: 'Man schiebt in eine stromdurchflossene Spule einen Weicheisenkern, ohne den Strom zu ändern. Wie verändert sich das Magnetfeld im Inneren der Spule?',
    right: 'Der Eisenkern wird selbst magnetisiert und verstärkt das Feld der Spule stark.',
    wrong: [
      'Der Eisenkern schirmt das Feld ab, deshalb wird die Flussdichte im Inneren kleiner.',
      'Der Eisenkern senkt den Drahtwiderstand, daher wird nur der Strom größer.',
      'Der Eisenkern ändert nur die Richtung des Feldes, aber nicht seine Stärke.',
    ],
    why: 'Im Magnetfeld der Spule richten sich die atomaren Elementarmagnete im Eisen aus. Ihr Feld überlagert sich mit dem der Spule und kann es um das Hundert- bis Tausendfache verstärken.',
    fw: 'Stoffe verhalten sich in einem Magnetfeld unterschiedlich; Eisen, Nickel und Kobalt sind ferromagnetisch. Die Flussdichte im Inneren einer langen Luftspule beträgt B = μ₀ · N · I / l.',
  }),
  mc({
    key: 'lb3-s-richtung',
    q: 'Eine lange Spule steht senkrecht, und du blickst von oben auf ihre obere Öffnung. Der technische Strom (von Plus nach Minus) fließt in den Windungen im Uhrzeigersinn. Wie ist das Magnetfeld im Inneren der Spule gerichtet?',
    right: 'nach unten, also von dir weg',
    wrong: [
      'nach oben, also auf dich zu',
      'waagerecht, von der Spulenwand zur Achse hin',
      'Es gibt im Inneren kein Feld, weil sich die Felder gegenüberliegender Windungen aufheben.',
    ],
    why: 'Mit der Rechte-Hand-Regel für Spulen zeigen die Finger der rechten Hand in technische Stromrichtung, also im Uhrzeigersinn von oben gesehen. Der Daumen zeigt dann nach unten und gibt die Feldrichtung im Inneren an. Bei entgegengesetztem Umlaufsinn würde das Feld auf dich zu zeigen.',
    fw: 'Die Rechte-Hand-Regel für Spulen: Umfasst man die Spule mit der rechten Hand so, dass die Finger in technischer Stromrichtung zeigen, gibt der Daumen die Richtung des Magnetfelds im Inneren an. Die technische Stromrichtung verläuft außerhalb der Quelle vom Pluspol zum Minuspol.',
  }),
  mc({
    key: 'lb3-s-pol',
    q: 'Eine lange Spule liegt waagerecht. Du blickst von rechts auf ihr rechtes Ende und siehst, dass der technische Strom (von Plus nach Minus) dort gegen den Uhrzeigersinn umläuft. Welcher Pol liegt am rechten Ende der Spule?',
    right: 'der Nordpol, weil das Feld dort aus der Spule auf dich zu austritt',
    wrong: [
      'der Südpol, weil das Feld dort in die Spule hinein von dir weg zeigt',
      'der Südpol, weil die Elektronen entgegen der technischen Richtung fließen',
      'keiner von beiden, weil sich Pole erst bei einem Eisenkern ausbilden',
    ],
    why: 'Mit der Rechte-Hand-Regel zeigen die Finger in technische Stromrichtung (gegen den Uhrzeigersinn, von rechts gesehen), der Daumen zeigt dann auf dich zu. Im Inneren zeigt das Feld vom Süd- zum Nordpol, es tritt also am Nordpol aus. Die Wahl der Stromrichtung (technisch statt Elektronenrichtung) ist dabei festgelegt.',
    fw: 'Die Rechte-Hand-Regel für Spulen verbindet die technische Stromrichtung mit der Feldrichtung im Inneren. Im Inneren eines Magneten verlaufen die Feldlinien vom Südpol zum Nordpol, außerhalb vom Nordpol zum Südpol.',
  }),
  mc({
    key: 'lb3-s-feldlinien',
    q: 'Welche Aussage zum Magnetfeld einer langen stromdurchflossenen Luftspule ist richtig?',
    right: 'Im Inneren verlaufen die Feldlinien nahezu parallel zur Achse; außen laufen sie zurück und sind geschlossen.',
    wrong: [
      'Die Feldlinien beginnen am Nordpol der Spule und enden außen am Südpol der Spule.',
      'Im Inneren ist das Feld null, weil sich die Felder der einzelnen Windungen aufheben.',
      'Die Feldlinien verlaufen kreisförmig um die Spulenachse, wie bei einem geraden Leiter.',
    ],
    why: 'Die Felder der einzelnen Windungen addieren sich im Inneren zu einem fast homogenen Feld entlang der Achse. Magnetische Feldlinien sind immer geschlossen: Im Äußeren laufen sie vom Nordpol zum Südpol der Spule, im Inneren vom Süd- zum Nordpol.',
    fw: 'Magnetische Feldlinien zeigen die Richtung der Kraft auf einen Nordpol. Das Feld einer Spule ähnelt dem eines Stabmagneten gleicher Form; die Spule hat einen Nord- und einen Südpol.',
  }),
  mc({
    key: 'lb3-s-magnet-ruhe',
    q: 'Ein Stabmagnet steckt ruhig in einer Spule, deren Enden an ein empfindliches Spannungsmessgerät angeschlossen sind. Was zeigt das Gerät an?',
    right: 'null, weil sich das Magnetfeld in der Spule nicht ändert',
    wrong: [
      'eine konstante Spannung, weil der Magnet dauernd ein Feld erzeugt',
      'die größte Spannung, weil der Magnet gerade vollständig in der Spule steckt',
      'eine Spannung, die mit der Stärke des Magneten wächst, auch wenn er ruht',
    ],
    why: 'Eine Spannung wird nur induziert, solange sich das von der Spule umfasste Magnetfeld ändert. Ruht der Magnet, ist die Änderung null und damit auch die Induktionsspannung.',
    fw: 'Induktion nennt man die Erzeugung einer Spannung in einer Spule durch ein Magnetfeld. Ein Stabmagnet besitzt ständig ein Magnetfeld, dessen Feldlinien außen vom Nord- zum Südpol verlaufen.',
  }),
  ms({
    key: 'lb3-s-ms-induktion',
    q: 'Ein Stabmagnet wird in eine Spule hineingeschoben, die an ein Spannungsmessgerät angeschlossen ist. Welche Maßnahmen vergrößern die dabei induzierte Spannung?',
    right: [
      'den Magneten schneller in die Spule hineinbewegen',
      'eine Spule mit mehr Windungen verwenden',
      'einen stärkeren Magneten verwenden',
    ],
    wrong: [
      'den Magneten ruhig in der Spule halten',
      'Draht mit größerem Querschnitt bei gleicher Windungszahl verwenden',
    ],
    why: 'Je schneller sich das Feld ändert, je stärker es ist und je mehr Windungen es durchsetzt, desto größer ist die Induktionsspannung. Ein ruhender Magnet bewirkt keine Änderung, und der Drahtquerschnitt verändert die Spannung im Leerlauf nicht.',
    fw: 'Induktion nennt man die Erzeugung einer Spannung in einer Spule durch ein Magnetfeld. Eine quantitative Beschreibung liefert das Induktionsgesetz, das im folgenden Lernbereich behandelt wird.',
  }),
  ms({
    key: 'lb3-s-ms-langspule',
    q: 'Welche Aussagen zur Flussdichte im Inneren einer langen Luftspule sind richtig?',
    right: [
      'Das Feld ist im Inneren nahezu homogen und parallel zur Achse.',
      'Bei gleicher Länge ist B proportional zur Windungszahl.',
      'Bei gleicher Windungszahl ist B umgekehrt proportional zur Länge der Spule.',
    ],
    wrong: [
      'B ist proportional zur Länge der Spule.',
      'B ist unabhängig von der Stromstärke.',
    ],
    why: 'In B = μ₀ · N · I / l steht die Länge im Nenner und die Windungszahl im Zähler. Ein längeres Rohr verteilt dieselben Windungen auf mehr Strecke, das Feld wird schwächer. Außerdem ist B proportional zur Stromstärke.',
    fw: 'Die Flussdichte im Inneren einer langen Luftspule beträgt B = μ₀ · N · I / l mit der Windungszahl N, der Stromstärke I und der Länge l. Überlege, wie sich B ändert, wenn man eine Größe verändert und die anderen festhält.',
  }),
  (): Task => ({
    ...coordinateDrawTask({
      question:
        'Eine Luftspule mit 500 Windungen und der Länge 0,25 m wird von einer Stromstärke zwischen 0 A und 4 A durchflossen. Zeichne die Gerade, die den Zusammenhang zwischen Stromstärke und Flussdichte im Inneren zeigt (Flussdichte auf ganze mT gerundet). Waagerechte Achse: Stromstärke I in A, senkrechte Achse: Flussdichte B in mT. Verwende μ₀ = 4π·10⁻⁷ Vs/(Am).',
      solutionScene: biGeradeScene,
      solution: 'Gerade durch den Ursprung und den Punkt (4 | 10)',
      explanation:
        'Mit B = μ₀ · N · I / l = 4π·10⁻⁷ Vs/(Am) · 500 / 0,25 m · I = 2,51·10⁻³ T/A · I ergibt sich bei 4 A etwa 10 mT. Die Gerade verläuft durch den Ursprung und (4 | 10); die Flussdichte ist proportional zur Stromstärke.',
      allowedTools: ['select', 'line', 'delete'],
      instruction: 'Wähle das Werkzeug „Gerade“ und setze zwei Punkte auf der gesuchten Linie.',
    }),
    dedupeKey: 'ph:j11gkn:lb3-s-bi-gerade',
    fachwissen: {
      text: 'Bei fester Spule ist die Flussdichte im Inneren proportional zur Stromstärke. Im B-I-Diagramm entsteht daher eine Ursprungsgerade.',
    },
  }),
  (): Task => ({
    ...barChartTask({
      question:
        'Eine Spule A erzeugt im Inneren die Flussdichte B_A, das entspricht 100 %. Stelle dar, wie groß die Flussdichte in Prozent von B_A bei vier Abwandlungen wird: Windungszahl verdoppelt (Länge und Strom bleiben); Länge verdoppelt (Windungszahl und Strom bleiben); Stromstärke verdreifacht; Windungszahl und Stromstärke jeweils verdoppelt.',
      categories: ['N doppelt', 'l doppelt', 'I dreifach', 'N, I doppelt'],
      data: [200, 50, 300, 400],
      yMax: 400,
      step: 50,
      yLabel: 'B in % von B_A',
      solution: '200 %, 50 %, 300 % und 400 %',
      explanation:
        'Aus B = μ₀ · N · I / l folgt: doppeltes N ergibt 200 %, doppeltes l ergibt 50 %, dreifaches I ergibt 300 %, und doppeltes N bei doppeltem I ergibt 2 · 2 = 400 %.',
      dedupeKey: 'ph:j11gkn:lb3-s-balken-relativ',
    }),
    fachwissen: {
      text: 'Die Flussdichte im Inneren einer langen Luftspule berechnet man mit B = μ₀ · N · I / l. Ändert man mehrere Größen gleichzeitig, multiplizieren sich die Änderungsfaktoren.',
    },
  }),
  ce({
    key: 'lb3-s-ce-spule',
    q: 'Was bewirkt die jeweilige Änderung an einer stromdurchflossenen Spule? Ordne zu.',
    pairs: [
      ['Weicheisenkern in die Spule schieben (Strom bleibt gleich)', 'Das Magnetfeld im Inneren wird um ein Vielfaches stärker.'],
      ['Stromrichtung durch die Spule umkehren', 'Das Feld im Inneren zeigt in die entgegengesetzte Richtung.'],
      ['Windungen bei gleicher Windungszahl auf größere Länge auseinanderziehen', 'Die Flussdichte im Inneren sinkt.'],
      ['Stromstärke verdoppeln (Spule bleibt gleich)', 'Die Flussdichte im Inneren verdoppelt sich.'],
    ],
    why: 'Der Kern verstärkt das Feld durch seine eigene Magnetisierung. Die Feldrichtung folgt der Stromrichtung. In B = μ₀ · N · I / l steht die Länge im Nenner und die Stromstärke im Zähler.',
    fw: 'Das Magnetfeld einer Spule hängt von Windungszahl, Stromstärke, Länge und vom Kernmaterial ab. Seine Richtung ergibt sich aus der Stromrichtung.',
    leftTitle: 'Änderung',
    rightTitle: 'Wirkung',
  }),
  srt({
    key: 'lb3-s-sort-b',
    q: 'Vier Luftspulen werden verglichen: A (100 Windungen, 0,20 m lang, 1,0 A), B (400 Windungen, 0,20 m, 2,0 A), C (500 Windungen, 0,50 m, 1,0 A) und D (300 Windungen, 0,10 m, 3,0 A). Ordne sie nach der Flussdichte im Inneren. Beginne mit der kleinsten.',
    inOrder: [
      'Spule A (100 Windungen, 0,20 m, 1,0 A)',
      'Spule C (500 Windungen, 0,50 m, 1,0 A)',
      'Spule B (400 Windungen, 0,20 m, 2,0 A)',
      'Spule D (300 Windungen, 0,10 m, 3,0 A)',
    ],
    why: 'Mit B = μ₀ · N · I / l ergeben sich für A etwa 0,63 mT, für C 1,26 mT, für B 5,03 mT und für D 11,3 mT.',
    fw: 'Die Flussdichte im Inneren einer langen Luftspule berechnet man mit B = μ₀ · N · I / l. Man vergleicht Spulen am besten, indem man den Wert N · I / l bildet.',
  }),
  pm({
    key: 'lb3-s-pm-anwendungen',
    q: 'Ordne jeder Anwendung das zugrunde liegende Prinzip zu.',
    pairs: [
      ['Relais', 'Ein Elektromagnet zieht einen Anker an und schaltet damit einen zweiten Stromkreis.'],
      ['Schrottplatz-Kran', 'Ein Elektromagnet hält Eisenteile fest, solange Strom fließt, und lässt sie beim Abschalten los.'],
      ['Fahrraddynamo', 'Ein rotierender Magnet ändert das Feld in einer Spule, dadurch wird eine Spannung induziert.'],
      ['Lautsprecher', 'Eine stromdurchflossene Spule im Feld eines Dauermagneten erfährt eine Kraft und bewegt die Membran.'],
    ],
    why: 'Relais und Kran nutzen die magnetische Wirkung des Stroms im Elektromagneten. Der Dynamo erzeugt Spannung durch Induktion. Der Lautsprecher nutzt die Kraft auf einen stromdurchflossenen Leiter im Magnetfeld.',
    fw: 'Spulen werden als Elektromagnete, als Spannungserzeuger durch Induktion oder als Antriebe mit Kraft im Magnetfeld genutzt. Man unterscheidet, ob der Strom das Feld erzeugt oder ein sich änderndes Feld die Spannung.',
  }),
)

// ─── ph-j11gk-lb3-messung: Messung am Kondensator ─────────────────────────────

const messung: Topic['generate'] = mixedVariants(
  mc({
    key: 'lb3-m-aufbau-strom',
    q: 'Im Praktikum soll der Entladestrom I(t) eines Kondensators über einen Widerstand gemessen werden. Welcher Aufbau ist geeignet?',
    right: 'Kondensator, Widerstand und Amperemeter liegen in Reihe; die Zeit misst eine Stoppuhr.',
    wrong: [
      'Das Amperemeter liegt parallel zum Kondensator und zeigt die Spannung zwischen den Platten an.',
      'Ein Voltmeter liegt in Reihe mit dem Kondensator und zeigt den Strom durch ihn an.',
      'Das Amperemeter liegt parallel zum Widerstand, damit kein Strom durch das Gerät fließt.',
    ],
    why: 'Ein Amperemeter muss vom zu messenden Strom durchflossen werden, also in Reihe liegen. Parallel zu einem Bauteil geschaltet würde es wegen seines kleinen Innenwiderstands das Bauteil überbrücken, und ein Voltmeter gehört parallel zum Bauteil.',
    fw: 'Die Stromstärke ist an jeder Stelle eines unverzweigten Stromkreises gleich, die Spannung gilt immer zwischen zwei Punkten. Messgeräte sollen den Stromkreis möglichst wenig verändern.',
  }),
  mc({
    key: 'lb3-m-voltmeter-innenwiderstand',
    q: 'Beim Messen der Kondensatorspannung während der Entladung liegt das Voltmeter parallel zum Kondensator. Welchen Einfluss hat ein Voltmeter mit zu kleinem Innenwiderstand?',
    right: 'Es entlädt den Kondensator zusätzlich, die Spannung sinkt schneller, und τ wird zu klein bestimmt.',
    wrong: [
      'Es lädt den Kondensator zusätzlich auf, deshalb zeigt es zu hohe Spannungen an.',
      'Es verändert nur die Anzeigegenauigkeit, nicht aber den Verlauf der Entladung selbst.',
      'Es hat keinen Einfluss, weil ein Voltmeter grundsätzlich keinen Strom aufnimmt.',
    ],
    why: 'Durch den Innenwiderstand des Voltmeters fließt ein Strom, der parallel zum Entladewiderstand Ladung abführt. Der Kondensator entlädt sich dadurch schneller, die gemessene Zeitkonstante fällt zu klein aus.',
    fw: 'Auch ein Messgerät ist ein Bauteil im Stromkreis und kann den gemessenen Vorgang beeinflussen. Bei einer Parallelschaltung zweier Widerstände ist der Gesamtwiderstand kleiner als jeder Einzelwiderstand: 1/R = 1/R₁ + 1/R₂.',
  }),
  val({
    key: 'lb3-m-ladung-konstantstrom',
    q: 'Ein Konstantstromgerät lädt einen zuvor ungeladenen Kondensator (2200 µF) 55 s lang mit der konstanten Stromstärke 0,40 mA. Welche Spannung liegt danach am Kondensator? Gib sie in Volt an.',
    value: 10,
    unit: 'V',
    kind: 'integer',
    why: 'Die geflossene Ladung ist Q = I · t = 0,40 mA · 55 s = 22 mC (Fläche unter der I(t)-Geraden). Damit ist U = Q / C = 22 mC / 2200 µF = 10 V.',
    fw: 'Die transportierte Ladung ist die Fläche unter dem I(t)-Diagramm. Bei konstanter Stromstärke ist diese Fläche ein Rechteck, Q = I · t.',
  }),
  val({
    key: 'lb3-m-ladung-trapez',
    q: 'Beim Entladen eines Kondensators (U₀ = 9,0 V) wurde alle 20 s die Stromstärke gemessen. Zeiten t in s: 0, 20, 40, 60, 80, 100. Stromstärken I in µA: 191, 78, 31, 13, 5, 2. Bestimme die in diesen 100 s geflossene Ladung als Fläche unter der I(t)-Kurve, indem du jeden 20-s-Abschnitt durch ein Trapez ersetzt. Gib Q in Millicoulomb an.',
    value: 4.47,
    unit: 'mC',
    kind: 'decimal',
    eps: 0.05,
    why: 'Jedes Trapez hat die Breite 20 s und als Höhe den Mittelwert der beiden Randwerte: 20 s · (134,5 + 54,5 + 22 + 9 + 3,5) µA = 20 s · 223,5 µA = 4470 µC = 4,47 mC. Weil die Kurve schalenförmig nach oben gekrümmt ist, liegen die Trapeze etwas über der Kurve; die Näherung ist etwas zu groß.',
    fw: 'Die Ladung, die in einem Zeitraum durch den Stromkreis fließt, ist die Fläche unter der I(t)-Kurve. Aus Messwerten nähert man sie durch Rechtecke oder Trapeze.',
  }),
  val({
    key: 'lb3-m-c-aus-tau',
    q: 'Ein Kondensator wird über einen Widerstand von 100 kΩ entladen. Die Spannung ist 47 s nach Beginn auf etwa 37 % ihres Anfangswerts gesunken. Berechne die Kapazität des Kondensators. Gib sie in Mikrofarad an.',
    value: 470,
    unit: 'µF',
    kind: 'decimal',
    eps: 5,
    why: 'Die Spannung ist auf den Bruchteil e⁻¹ ≈ 37 % gesunken, nach genau einer Zeitkonstante. Also ist τ = 47 s, und C = τ / R = 47 s / 100 000 Ω = 470 µF.',
    fw: 'Beim Entladen gilt U(t) = U₀ · e^(−t/τ) mit τ = R · C. Aus einer gemessenen Entladekurve lässt sich daher die Kapazität bestimmen, wenn der Widerstand bekannt ist.',
  }),
  val({
    key: 'lb3-m-halblog-c',
    q: 'Einblick in die halblogarithmische Auswertung: Bei der Entladung eines Kondensators gilt ln(U/U₀) = −t/τ. Trägt man ln(U/U₀) senkrecht gegen die Zeit t waagerecht auf, liegen die Messpunkte daher auf einer Geraden mit der Steigung −1/τ. Die Entladung läuft über einen Widerstand von 40 kΩ, die gemessene Gerade hat die Steigung −0,050 s⁻¹. Berechne die Kapazität des Kondensators. Gib sie in Mikrofarad an.',
    value: 500,
    unit: 'µF',
    kind: 'decimal',
    eps: 5,
    why: 'Die Steigung der Geraden ist −1/τ. Also ist τ = 1 / 0,050 s⁻¹ = 20 s, und C = τ / R = 20 s / 40 000 Ω = 500 µF.',
    fw: 'Die Steigung einer Geraden ist der Quotient aus der Änderung des senkrechten und der Änderung des waagerechten Werts. Die Zeitkonstante hängt mit den Bauteilen über τ = R · C zusammen.',
  }),
  (): Task =>
    coordinateClickTask({
      question:
        'Messreihe einer Entladung. Zeiten t in s: 0, 2, 4, 6. Stromstärken I in mA: 8, 4, 2, 1. Trage die vier Messpunkte in das Diagramm ein. Waagerechte Achse: Zeit t in s, senkrechte Achse: Stromstärke I in mA.',
      x: 0,
      y: 8,
      points: [
        { x: 0, y: 8 },
        { x: 2, y: 4 },
        { x: 4, y: 2 },
        { x: 6, y: 1 },
      ],
      xRange: [0, 7],
      yRange: [0, 9],
      solution: 'Punkte (0 | 8), (2 | 4), (4 | 2) und (6 | 1)',
      explanation:
        'Die Punkte folgen der Wertetabelle. Die Stromstärke halbiert sich in jedem 2-s-Abschnitt, die Halbwertszeit beträgt also 2 s. Daraus folgt die Zeitkonstante τ = T½ / ln 2 = 2,9 s.',
      instruction: 'Tippe nacheinander die vier Messpunkte im Koordinatensystem an:',
      dedupeKey: 'ph:j11gkn:lb3-m-punkte-messreihe',
      fachwissen: {
        text: 'Messwerte trägt man als Punkte in ein Diagramm ein, dessen Achsen mit Größe und Einheit beschriftet sind. Die Punkte werden nicht verbunden, bevor man den Verlauf der Messreihe beurteilt hat.',
      },
    }),
  ms({
    key: 'lb3-m-ms-massnahmen',
    q: 'Welche Maßnahmen verbessern die Messung einer Kondensator-Entladekurve?',
    right: [
      'ein Voltmeter mit sehr großem Innenwiderstand verwenden',
      'die Messung wiederholen und Mittelwerte bilden',
      'die Zeiten mit Videoaufnahme oder Messwerterfassung statt von Hand bestimmen',
    ],
    wrong: [
      'ein Voltmeter mit möglichst kleinem Innenwiderstand verwenden',
      'nur einen einzigen Messwert bei t = τ aufnehmen und daraus alles berechnen',
    ],
    why: 'Ein großer Innenwiderstand stört die Entladung kaum, Wiederholungen verringern zufällige Fehler, und eine automatische Zeiterfassung vermeidet Reaktionsfehler. Ein einzelner Wert verbirgt Ausreißer und erlaubt keine Prüfung des Verlaufs.',
    fw: 'Messfehler teilt man in systematische Fehler, etwa durch das Messgerät, und zufällige Fehler, etwa durch Ablesen, ein. Man verringert sie durch geeignete Geräte, Wiederholung und Mittelwerte.',
  }),
  mc({
    key: 'lb3-m-polung',
    q: 'Für den Versuch steht ein Elektrolytkondensator zur Verfügung, dessen Gehäuse einen Minuspol markiert. Warum muss man ihn richtig gepolt anschließen?',
    right: 'Bei falscher Polung kann der Strom stark ansteigen und das Bauteil beschädigt werden.',
    wrong: [
      'Bei falscher Polung hat der Kondensator nur die entgegengesetzte Ladung, sonst ändert sich nichts.',
      'Bei falscher Polung werden nur die Messwerte um das Vorzeichen verfälscht, nichts weiter.',
      'Die Polung ist nur wichtig, damit das Amperemeter nicht rückwärts ausschlägt und klemmt.',
    ],
    why: 'Elektrolytkondensatoren sind für eine feste Polarität gebaut. Wird die Spannung falsch herum angelegt, kann die Isolierschicht angegriffen werden, der Strom steigt, und das Bauteil kann sich stark erhitzen oder zerstört werden.',
    fw: 'Elektrolytkondensatoren sind gepolt; der Minuspol ist am Gehäuse markiert. Vor jedem Versuch prüft man Polung und die auf dem Gehäuse angegebene maximale Spannung.',
  }),
  val({
    key: 'lb3-m-toleranz-untergrenze',
    q: 'Auf einem Elektrolytkondensator steht 470 µF ± 20 %. Zwischen welchen Grenzen darf der tatsächliche Wert liegen? Gib die untere Grenze in Mikrofarad an.',
    value: 376,
    unit: 'µF',
    kind: 'integer',
    why: '20 % von 470 µF sind 94 µF. Die untere Grenze ist 470 µF − 94 µF = 376 µF, die obere 564 µF.',
    fw: 'Bauteile haben Fertigungstoleranzen, die in Prozent des Nennwerts angegeben werden. Elektrolytkondensatoren haben besonders große Toleranzen, deshalb bestimmt man ihre Kapazität im Versuch oft selbst.',
  }),
  srt({
    key: 'lb3-m-sort-versuch',
    q: 'Ordne die Schritte eines Praktikumsversuchs zur Entladekurve eines Kondensators in der sinnvollen Reihenfolge.',
    inOrder: [
      'Schaltung nach Plan aufbauen und die Polung des Kondensators prüfen',
      'Kondensator über die Quelle auf die Anfangsspannung U₀ aufladen',
      'Kondensator über den Entladewiderstand schalten und gleichzeitig die Stoppuhr starten',
      'Spannung in festen Zeitabständen ablesen und notieren',
      'Messwerte als U-t-Diagramm auftragen',
      'Zeitkonstante aus dem Diagramm bestimmen und mit R · C vergleichen',
    ],
    why: 'Zuerst baut man sicher auf, dann lädt man den Kondensator, und erst mit dem Abtrennen beginnt die Entladung samt Zeitmessung. Danach werden die Werte erfasst, ausgewertet und mit dem erwarteten Wert verglichen.',
    fw: 'Ein Messversuch folgt einem festen Ablauf: Aufbau, Durchführung, Auswertung und Vergleich mit der Erwartung. Die Zeitmessung beginnt erst, wenn der zu messende Vorgang startet.',
  }),
  pm({
    key: 'lb3-m-pm-auswertung',
    q: 'Ordne jeder Größe zu, wie du sie aus den Diagrammen einer Entladung bestimmst.',
    pairs: [
      ['Zeitkonstante τ (aus dem U(t)-Diagramm)', 'Zeit, nach der U auf etwa 37 % von U₀ gesunken ist'],
      ['Halbwertszeit T½ (aus dem U(t)-Diagramm)', 'Zeit, nach der U auf 50 % von U₀ gesunken ist'],
      ['geflossene Ladung Q (aus dem I(t)-Diagramm)', 'Fläche unter der I(t)-Kurve'],
      ['Anfangsstrom I₀ (aus dem I(t)-Diagramm)', 'Wert der Kurve bei t = 0'],
    ],
    why: 'Aus U(t) = U₀ · e^(−t/τ) folgt, dass die Spannung nach τ auf e⁻¹ ≈ 37 % und nach T½ = τ · ln 2 auf 50 % gesunken ist. Die Ladung ist die Fläche unter der I(t)-Kurve, und der Anfangsstrom ist der Kurvenwert bei t = 0.',
    fw: 'Aus einer gemessenen Kurve liest man Größen als Werte, Zeiten oder Flächen ab. Welche Auswertung passt, hängt von der gesuchten Größe ab.',
  }),
  (): Task =>
    withFw(
      meterReadTask({
        question:
          'Beim Entladeversuch (U₀ = 9,0 V) liest die Gruppe 10 s nach dem Start die Kondensatorspannung am Voltmeter ab. Lies den Messwert ab.',
        instrument: 'voltmeter',
        mode: 'read',
        min: 0,
        max: 10,
        majorStep: 2,
        minorStep: 0.2,
        unit: 'V',
        value: 5.6,
        range: 'Messbereich 0 … 10 V',
        solution: '5,6 V',
        explanation:
          'Zwischen zwei Zahlenmarken (Abstand 2 V) liegen zehn Teilungen, eine Teilung steht also für 0,2 V. Der Zeiger steht zwei Teilungen vor der Marke 6 V: 6,0 V − 0,4 V = 5,6 V. Das sind etwa 62 % der Anfangsspannung 9,0 V.',
        dedupeKey: 'ph:j11gkn:lb3-m-voltmeter-ablesen',
      }),
      'Beim Ablesen eines Zeigerinstruments bestimmt man zuerst, wofür ein Teilstrich steht, und zählt dann ab der nächsten Zahlenmarke. Blickt man schräg auf den Zeiger, entsteht ein Ablesefehler (Parallaxe).',
    ),
  (): Task =>
    withFw(
      meterReadTask({
        question:
          'Während der Entladung zeigt das Amperemeter den Entladestrom. Lies den Messwert ab.',
        instrument: 'amperemeter',
        mode: 'read',
        min: 0,
        max: 200,
        majorStep: 50,
        minorStep: 10,
        unit: 'µA',
        value: 75,
        range: 'Messbereich 0 … 200 µA',
        solution: '75 µA',
        explanation:
          'Zwischen zwei Zahlenmarken (Abstand 50 µA) liegen fünf Teilstriche, ein Teilstrich steht also für 10 µA. Der Zeiger steht genau zwischen den Teilstrichen 70 und 80: 75 µA.',
        dedupeKey: 'ph:j11gkn:lb3-m-amperemeter-ablesen',
      }),
      'Der Messbereich eines Amperemeters legt fest, welchen Strom der Vollausschlag bedeutet. Zwischen zwei Teilstrichen schätzt man den Wert auf eine halbe Teilung.',
    ),
  (): Task => ({
    ...barChartTask({
      question:
        'In einem Entladeversuch halbiert sich die mittlere Stromstärke in jedem 10-s-Abschnitt: 0,40 mA, 0,20 mA, 0,10 mA und 0,05 mA. Stelle dar, wie viel Ladung in jedem Abschnitt geflossen ist, in Mikrocoulomb.',
      categories: ['0–10 s', '10–20 s', '20–30 s', '30–40 s'],
      data: [4000, 2000, 1000, 500],
      yMax: 4000,
      step: 500,
      yLabel: 'Ladung in µC',
      solution: '4000 µC, 2000 µC, 1000 µC und 500 µC',
      explanation:
        'In jedem Abschnitt ist Q = I · Δt mit Δt = 10 s: 0,40 mA · 10 s = 4,0 mC = 4000 µC, dann 2000 µC, 1000 µC und 500 µC. Insgesamt sind in den 40 s 7,5 mC geflossen.',
      dedupeKey: 'ph:j11gkn:lb3-m-balken-ladung-intervalle',
    }),
    fachwissen: {
      text: 'Die in einem Zeitabschnitt geflossene Ladung ist das Produkt aus mittlerer Stromstärke und Dauer, Q = I · Δt. Das entspricht der Fläche unter der I(t)-Kurve in diesem Abschnitt.',
    },
  }),
  mc({
    key: 'lb3-m-tau-aus-kurve',
    q: 'Du hast die Entladekurve U(t) eines Kondensators gemessen. Wie bestimmst du daraus die Zeitkonstante τ?',
    right: 'Ich lese die Zeit ab, nach der U auf etwa 37 % von U₀ gesunken ist.',
    wrong: [
      'Ich lese die Zeit ab, nach der U auf 50 % von U₀ gesunken ist.',
      'Ich lese die Zeit ab, nach der U auf 63 % von U₀ gesunken ist.',
      'Ich lese die Zeit ab, nach der U vollständig auf null gesunken ist.',
    ],
    why: 'Nach t = τ ist U = U₀ · e⁻¹ ≈ 0,37 · U₀. Die Zeit bis zur Hälfte ist die Halbwertszeit T½ = τ · ln 2 und damit kleiner als τ. Auf 63 % sinkt die Spannung noch früher, und vollständig null wird sie nie.',
    fw: 'Beim Entladen gilt U(t) = U₀ · e^(−t/τ). Die Halbwertszeit ist die Zeit, in der U auf die Hälfte des Anfangswerts sinkt.',
  }),
)

/**
 * Szenario-Gruppen: Aufgaben derselben Gruppe teilen eine Content-Identität (contentIds), damit
 * höchstens eine davon in einer Runde vorkommt (Regel 0c, uniqueRound.taskContentIds). Die
 * dedupeKeys bleiben verschieden. Jedes Thema behält danach mindestens 12 eindeutige Identitäten.
 */
const SCENARIO_GROUPS: Record<string, string> = {
  // kondensator
  'ph:j11gkn:lb3-k-abstand-getrennt': 'j11gkn-lb3-szenario-plattenabstand',
  'ph:j11gkn:lb3-k-abstand-angeschlossen': 'j11gkn-lb3-szenario-plattenabstand',
  'ph:j11gkn:lb3-k-dielektrikum-c': 'j11gkn-lb3-szenario-dielektrikum',
  'ph:j11gkn:lb3-k-dielektrikum-warum': 'j11gkn-lb3-szenario-dielektrikum',
  'ph:j11gkn:lb3-k-energie-elko': 'j11gkn-lb3-szenario-kondensator-energie',
  'ph:j11gkn:lb3-k-energie-balken': 'j11gkn-lb3-szenario-kondensator-energie',
  'ph:j11gkn:lb3-k-reihe-c': 'j11gkn-lb3-szenario-reihenschaltung',
  'ph:j11gkn:lb3-k-reihe-spannung': 'j11gkn-lb3-szenario-reihenschaltung',
  'ph:j11gkn:lb3-k-ms-reihe': 'j11gkn-lb3-szenario-reihenschaltung',
  // laden
  'ph:j11gkn:lb3-l-laden-uc-tau': 'j11gkn-lb3-szenario-ladekurve',
  'ph:j11gkn:lb3-l-punkte-ladekurve': 'j11gkn-lb3-szenario-ladekurve',
  'ph:j11gkn:lb3-l-entladen-2tau': 'j11gkn-lb3-szenario-entladespannung',
  'ph:j11gkn:lb3-l-balken-entladespannung': 'j11gkn-lb3-szenario-entladespannung',
  'ph:j11gkn:lb3-l-anfangstangente': 'j11gkn-lb3-szenario-anfangstangente',
  'ph:j11gkn:lb3-l-anfangstangente-entladung': 'j11gkn-lb3-szenario-anfangstangente',
  'ph:j11gkn:lb3-l-entladestrom-tau': 'j11gkn-lb3-szenario-entladestrom',
  'ph:j11gkn:lb3-l-punkte-entladestrom': 'j11gkn-lb3-szenario-entladestrom',
  'ph:j11gkn:lb3-l-amperemeter-nach-tau': 'j11gkn-lb3-szenario-entladestrom',
  'ph:j11gkn:lb3-l-strom-laden': 'j11gkn-lb3-szenario-ladestrom',
  'ph:j11gkn:lb3-l-ladung-nicht-linear': 'j11gkn-lb3-szenario-ladestrom',
  // spule
  'ph:j11gkn:lb3-s-balken-relativ': 'j11gkn-lb3-szenario-spule-parameter',
  'ph:j11gkn:lb3-s-ce-spule': 'j11gkn-lb3-szenario-spule-parameter',
  'ph:j11gkn:lb3-s-bi-gerade': 'j11gkn-lb3-szenario-spule-500-windungen',
  'ph:j11gkn:lb3-s-amperemeter-einstellen': 'j11gkn-lb3-szenario-spule-500-windungen',
  'ph:j11gkn:lb3-s-richtung': 'j11gkn-lb3-szenario-spule-feldrichtung',
  'ph:j11gkn:lb3-s-pol': 'j11gkn-lb3-szenario-spule-feldrichtung',
  'ph:j11gkn:lb3-s-ms-induktion': 'j11gkn-lb3-szenario-magnet-in-spule',
  'ph:j11gkn:lb3-s-magnet-ruhe': 'j11gkn-lb3-szenario-magnet-in-spule',
  // messung
  'ph:j11gkn:lb3-m-ladung-trapez': 'j11gkn-lb3-szenario-ladung-flaeche',
  'ph:j11gkn:lb3-m-balken-ladung-intervalle': 'j11gkn-lb3-szenario-ladung-flaeche',
  'ph:j11gkn:lb3-m-pm-auswertung': 'j11gkn-lb3-szenario-tau-ablesen',
  'ph:j11gkn:lb3-m-tau-aus-kurve': 'j11gkn-lb3-szenario-tau-ablesen',
}

const withScenarioGroups =
  (gen: Topic['generate']): Topic['generate'] =>
  (rng) => {
    const task = gen(rng)
    const group = task.dedupeKey ? SCENARIO_GROUPS[task.dedupeKey] : undefined
    return group ? { ...task, contentIds: [...(task.contentIds ?? []), group] } : task
  }

export const PHYSIK_J11GK_LB3_NEU_GENERATORS: Record<string, Topic['generate']> = {
  'ph-j11gk-lb3-kondensator': withScenarioGroups(kondensator),
  'ph-j11gk-lb3-laden': withScenarioGroups(laden),
  'ph-j11gk-lb3-spule': withScenarioGroups(spule),
  'ph-j11gk-lb3-messung': withScenarioGroups(messung),
}
