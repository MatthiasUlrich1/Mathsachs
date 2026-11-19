/**
 * Physik Gymnasium Sachsen, Klasse 7, Wahlbereiche: Wahlbereiche.
 * Neu-Aufgabenbanken (Ergänzungen zu den freigegebenen Wahlbereichs-Themen).
 *
 * Diese Datei liefert Generatoren für alle IDs in PHYSIK_K7_LBW_NEU_TOPIC_IDS:
 *
 *   - ph-k7-lbw-kraftwandler__neu  neu von ph-k7-lbw-kraftwandler (Kraftwandler – früher und heute)
 *   - ph-k7-lbw-hebel__neu  neu von ph-k7-lbw-hebel (Hebelgesetz)
 *   - ph-k7-lbw-flasche__neu  neu von ph-k7-lbw-flasche (Flaschenzug)
 *   - ph-k7-lbw-schaltungen__neu  neu von ph-k7-lbw-schaltungen (Elektrische Schaltungen)
 *   - ph-k7-lbw-klingel__neu  neu von ph-k7-lbw-klingel (Klingel und Wechselschaltung)
 *   - ph-k7-lbw-fliegen__neu  neu von ph-k7-lbw-fliegen (Vom Fliegen)
 *   - ph-k7-lbw-auftrieb-dyn__neu  neu von ph-k7-lbw-auftrieb-dyn (Dynamischer Auftrieb)
 *
 * Regeln (siehe docs/PHYSIK-GYM-AUSBAU-PLAN.md und physik-agent-regeln):
 * - Alles bleibt neu: true / released: false (nur Prüfer und Entwickler sichtbar).
 * - Freigegebene Themen und Generatoren (physik7.ts) NICHT ändern; `__neu`-Bank
 *   disjunkt zum Parent (andere Szenarien/Aspekte, eigene dedupeKeys).
 * - Alle Aufgaben sind händisch formulierte Szenarien mit eigenem dedupeKey; nur die
 *   Reihenfolge der Antwortoptionen wird per Zufall gemischt.
 * - Ortsfaktor-Konvention wie in physik7.ts und physikK7Lb1NeuTopics.ts: g ≈ 10 N/kg, wo er
 *   gebraucht wird, steht er in der Aufgabe. Klassenniveau K7: Goldene Regel (Kraft gegen Weg)
 *   ohne Arbeitsbegriff W = F · s, Auftrieb nur qualitativ (kein v²-Zusammenhang).
 * - Widgets: meterReadTask (Kraftmesser) in kraftwandler, hebel, flasche, auftrieb-dyn;
 *   circuitBuildTask in schaltungen und klingel.
 * - Prüfen: npx vitest run physikNeuQuality -t "K7 LBW"
 */
import { randInt, pick, type Rng } from '../lib/rng'
import { seriesParallelSvg, wechselCircuitSvg } from '../lib/physikSvg'
import { AND_EXAMPLE, CHANGEOVER_EXAMPLE, OR_EXAMPLE, SERIES_EXAMPLE } from '../lib/circuitExamples'
import type { CircuitExample } from '../lib/circuitExamples'
import {
  barChartTask,
  causeEffectTask,
  choicePickTask,
  circuitBuildTask,
  dragDropSlotsTask,
  dragDropSortTask,
  meterReadTask,
  mixedVariants,
  multiSelectTask,
  pairMatchTask,
  valueTask,
} from './taskHelpers'
import type { Task, Topic } from './types'

export const PHYSIK_K7_LBW_NEU_TOPIC_IDS: readonly string[] = [
  'ph-k7-lbw-kraftwandler__neu',
  'ph-k7-lbw-hebel__neu',
  'ph-k7-lbw-flasche__neu',
  'ph-k7-lbw-schaltungen__neu',
  'ph-k7-lbw-klingel__neu',
  'ph-k7-lbw-fliegen__neu',
  'ph-k7-lbw-auftrieb-dyn__neu',
]

/* ------------------------------------------------------------------ */
/* Lokale Hilfen (nur in dieser Datei)                                  */
/* ------------------------------------------------------------------ */

const shuffled = <T>(rng: Rng, items: readonly T[]): T[] => {
  const list = [...items]
  for (let i = list.length - 1; i > 0; i--) {
    const j = randInt(rng, 0, i)
    ;[list[i], list[j]] = [list[j]!, list[i]!]
  }
  return list
}

interface McSpec {
  key: string
  question: string
  correct: string
  wrong: string[]
  explanation: string
  fachwissen: string
  instruction?: string
  visualContent?: string
}

/** Einzelauswahl: Antwortoptionen werden gemischt, Lösung = richtige Option. */
const mc = (rng: Rng, s: McSpec): Task =>
  choicePickTask({
    question: s.question,
    choices: shuffled(rng, [s.correct, ...s.wrong]),
    correct: s.correct,
    solution: s.correct,
    explanation: s.explanation,
    instruction: s.instruction ?? 'Tippe die passende Aussage:',
    fachwissen: { text: s.fachwissen },
    dedupeKey: s.key,
    ...(s.visualContent ? { visualContent: s.visualContent } : {}),
  })

interface MultiSpec {
  key: string
  question: string
  choices: string[]
  correct: string[]
  solution: string
  explanation: string
  fachwissen: string
  instruction?: string
  visualContent?: string
}

const multi = (s: MultiSpec): Task =>
  multiSelectTask({
    question: s.question,
    choices: s.choices,
    correct: s.correct,
    solution: s.solution,
    explanation: s.explanation,
    instruction: s.instruction ?? 'Tippe alle zutreffenden Aussagen:',
    fachwissen: { text: s.fachwissen },
    dedupeKey: s.key,
    ...(s.visualContent ? { visualContent: s.visualContent } : {}),
  })

interface PairSpec {
  key: string
  question: string
  /** [linker Begriff, rechter Begriff] */
  pairs: Array<[string, string]>
  solution: string
  explanation: string
  fachwissen: string
  instruction?: string
  leftTitle?: string
  rightTitle?: string
}

const pairs = (rng: Rng, s: PairSpec, kind: 'pair' | 'cause'): Task => {
  const left = s.pairs.map(([l], i) => ({ id: `l${i}`, label: l }))
  const right = shuffled(
    rng,
    s.pairs.map(([, r], i) => ({ id: `r${i}`, label: r })),
  )
  const correctLinks: Record<string, string> = {}
  s.pairs.forEach((_, i) => {
    correctLinks[`l${i}`] = `r${i}`
  })
  if (kind === 'cause') {
    return causeEffectTask({
      question: s.question,
      left,
      right,
      correctLinks,
      solution: s.solution,
      explanation: s.explanation,
      instruction: s.instruction,
      leftTitle: s.leftTitle,
      rightTitle: s.rightTitle,
      fachwissen: { text: s.fachwissen },
      dedupeKey: s.key,
    })
  }
  return pairMatchTask({
    question: s.question,
    left,
    right,
    correctLinks,
    solution: s.solution,
    explanation: s.explanation,
    instruction: s.instruction,
    fachwissen: { text: s.fachwissen },
    dedupeKey: s.key,
  })
}

interface SortSpec {
  key: string
  question: string
  /** Bereits in korrekter Reihenfolge; die Darstellung wird gemischt. */
  inOrder: string[]
  solution: string
  explanation: string
  fachwissen: string
}

const sortTask = (rng: Rng, s: SortSpec): Task =>
  dragDropSortTask({
    question: s.question,
    items: s.inOrder.map((label, value) => ({ label, value })),
    correctOrder: s.inOrder.map((_, i) => i),
    solution: s.solution,
    explanation: s.explanation,
    fachwissen: { text: s.fachwissen },
    dedupeKey: s.key,
    rng,
  })

interface PartSpec {
  kind: 'lamp' | 'motor' | 'buzzer' | 'resistor' | 'button' | 'switch' | 'led'
  id: string
  label: string
}

/** Vorlage mit getauschtem Bauteil (gleiche Anschlüsse, anderer Typ und andere Beschriftung). */
const swapPart = (ex: CircuitExample, from: string, to: PartSpec): CircuitExample => ({
  ...ex,
  stock: ex.stock.map((s) => (typeof s !== 'string' && s.id === from ? to : s)),
  reference: ex.reference.map((p) => (p.id === from ? { ...p, id: to.id } : p)),
})

/** Steckdosen-Szenario: Hauptschalter in der gemeinsamen Zuleitung, zwei Geräte in eigenen Zweigen. */
const MAIN_SWITCH_EXAMPLE: CircuitExample = {
  cols: 5,
  rows: 3,
  stock: [
    { kind: 'battery', id: 'B' },
    { kind: 'switch', id: 'S1', label: 'S1' },
    { kind: 'switch', id: 'S2', label: 'S2' },
    { kind: 'lamp', id: 'L1', label: 'L1' },
    { kind: 'motor', id: 'M1', label: 'M1' },
    { kind: 'tee', id: 't1' },
    { kind: 'tee', id: 't2' },
    { kind: 'wire', id: 'w1' },
    { kind: 'wire', id: 'w2' },
    { kind: 'wire', id: 'w3' },
    { kind: 'corner', id: 'c1' },
    { kind: 'corner', id: 'c2' },
    { kind: 'corner', id: 'c3' },
    { kind: 'corner', id: 'c4' },
  ],
  reference: [
    { id: 'c1', col: 0, row: 0, rot: 1 },
    { id: 'S1', col: 1, row: 0, rot: 0, on: true },
    { id: 't1', col: 2, row: 0, rot: 0 },
    { id: 'w1', col: 3, row: 0, rot: 0 },
    { id: 'c3', col: 4, row: 0, rot: 2 },
    { id: 'B', col: 0, row: 1, rot: 1 },
    { id: 'L1', col: 2, row: 1, rot: 1 },
    { id: 'M1', col: 4, row: 1, rot: 1 },
    { id: 'c2', col: 0, row: 2, rot: 0 },
    { id: 'w3', col: 1, row: 2, rot: 0 },
    { id: 't2', col: 2, row: 2, rot: 2 },
    { id: 'w2', col: 3, row: 2, rot: 0 },
    { id: 'c4', col: 4, row: 2, rot: 3 },
  ],
}

/* ------------------------------------------------------------------ */
/* Kraftwandler früher und heute                                      */
/* ------------------------------------------------------------------ */

const kraftwandlerNeu: Topic['generate'] = mixedVariants(
  // 1 Fass auf Rampe
  () =>
    valueTask({
      question:
        'Eine Brauerei lädt ein Fass mit der Masse 120 kg über eine 4,0 m lange Rampe auf die 1,0 m hohe Ladefläche eines Lieferwagens. Die Reibung wird vernachlässigt (g ≈ 10 N/kg). Mit welcher Kraft musst du das Fass parallel zur Rampe mindestens schieben (in N)?',
      answerKind: 'integer',
      unit: 'N',
      value: 300,
      solution: 'Schiebekraft 300 N',
      explanation:
        'Gewichtskraft F_G = m · g = 120 kg · 10 N/kg = 1 200 N. Die Rampe ist viermal so lang wie die Höhe, also genügt ein Viertel der Gewichtskraft: F = F_G · h / l = 1 200 N · 1,0 m / 4,0 m = 300 N.',
      dedupeKey: 'lbw-kw-fass-rampe',
      fachwissen: {
        text: 'Auf einer reibungsfreien schiefen Ebene gilt nach der Goldenen Regel F · l = F_G · h: Wird der Weg auf das Vierfache verlängert, genügt ein Viertel der Kraft. Eine längere Rampe bei gleicher Höhe verkleinert deshalb die nötige Kraft im selben Verhältnis, verlängert aber den Weg.',
      },
    }),
  // 2 Rampenlänge
  () =>
    valueTask({
      question:
        'Ein Möbelpacker kann einen Rollwagen höchstens mit 200 N schieben. Der Wagen samt Ladung hat eine Gewichtskraft von 800 N und soll auf eine 0,80 m hohe Ladefläche. Wie lang muss die Rampe mindestens sein (in m, ohne Reibung)?',
      answerKind: 'decimal',
      unit: 'm',
      value: 3.2,
      eps: 0.01,
      solution: 'Rampenlänge 3,2 m',
      explanation:
        'Aus F · l = F_G · h folgt l = F_G · h / F = 800 N · 0,80 m / 200 N = 3,2 m.',
      dedupeKey: 'lbw-kw-rampenlaenge',
      fachwissen: {
        text: 'Soll eine Last mit begrenzter Kraft nach oben gebracht werden, wählt man den Weg so lang, dass F · l = F_G · h erfüllt ist. Barrierefreie Rampen sind aus diesem Grund bewusst flach und lang gebaut.',
      },
    }),
  // 3 Brunnenwinde
  () =>
    valueTask({
      question:
        'An einer Brunnenwinde hängt ein Eimer mit einer Gewichtskraft von 240 N am Seil, das sich auf eine Trommel mit 8 cm Radius wickelt. Die Kurbel ist 32 cm lang. Welche Kraft musst du am Kurbelgriff senkrecht zur Kurbel mindestens aufbringen (in N, ohne Reibung)?',
      answerKind: 'integer',
      unit: 'N',
      value: 60,
      solution: 'Kurbelkraft 60 N',
      explanation:
        'Wie beim Hebel gilt F · 32 cm = 240 N · 8 cm, also F = 240 N · 8 cm / 32 cm = 60 N.',
      dedupeKey: 'lbw-kw-brunnenwinde',
      fachwissen: {
        text: 'Ein Wellrad (Winde) arbeitet wie ein Hebel mit Drehpunkt in der Achse: Kraft mal Kurbelradius ist gleich Last mal Trommelradius. Dafür legt die Hand pro Umdrehung einen größeren Weg zurück als das Seil.',
      },
    }),
  // 4 Keil
  (rng) =>
    mc(rng, {
      key: 'lbw-kw-keil-axt',
      question:
        'Mit einer Axt wird ein Holzscheit gespalten. Die Schneide der Axt wirkt als Keil. Welche Aussage über den Keil stimmt?',
      correct:
        'Je spitzer der Keil, desto größer ist die Kraft quer zur Schlagrichtung, die er bei gleicher Schlagkraft auf das Holz ausübt.',
      wrong: [
        'Je stumpfer der Keil, desto größer ist die Spaltkraft bei gleicher Schlagkraft.',
        'Der Keil erzeugt zusätzliche Kraft, ohne dass dafür ein längerer Weg nötig ist.',
        'Der Keil verkürzt den Weg des Beils und spart dadurch Kraft.',
      ],
      explanation:
        'Der Keil ist eine doppelte schiefe Ebene: Ein langer, schmaler Keil setzt die Schlagkraft in eine größere Seitenkraft um. Dafür dringt er beim Spalten viel weiter in Schlagrichtung vor, als sich das Holz seitlich teilt.',
      fachwissen:
        'Beim Keil verhalten sich Spaltkraft und Schlagkraft ungefähr wie die Länge des Keils zu seiner Breite. Auch hier gilt die Goldene Regel: Was an Kraft gewonnen wird, muss an Weg zugesetzt werden.',
    }),
  // 5 Schraube
  (rng) =>
    mc(rng, {
      key: 'lbw-kw-schraube-gewinde',
      question:
        'Eine Holzschraube mit feinem Gewinde (kleiner Abstand der Gewindegänge) lässt sich mit weniger Kraft eindrehen als eine mit grobem Gewinde. Was ist der Preis dafür?',
      correct: 'Man muss die Schraube öfter drehen, bis sie gleich tief im Holz sitzt.',
      wrong: [
        'Die Schraube hält dann weniger Gewichtskraft aus, weil das Holz leichter wird.',
        'Man muss weniger oft drehen, bekommt aber trotzdem weniger Kraft.',
        'Der Weg der Hand wird kürzer, weil die Schraube sich selbst eindreht.',
      ],
      explanation:
        'Das Gewinde ist eine um den Schaft gewickelte schiefe Ebene. Je kleiner die Steigung, desto flacher die Ebene: kleinere Kraft, dafür mehr Umdrehungen und ein längerer Weg der Hand.',
      fachwissen:
        'Die Steigung eines Gewindes ist der Weg, den die Schraube pro Umdrehung vorwärts kommt. Eine kleine Steigung entspricht einer langen, flachen Rampe und spart Kraft auf Kosten des Weges.',
    }),
  // 6 Werkzeug ↔ Prinzip
  (rng) =>
    pairs(
      rng,
      {
        key: 'lbw-kw-pair-prinzipien',
        question: 'Ordne jedem Gerät das Kraftwandler-Prinzip zu, auf dem es beruht.',
        pairs: [
          ['Brecheisen beim Nagelziehen', 'Hebel'],
          ['Verladerampe am Lastwagen', 'schiefe Ebene'],
          ['Beil beim Holzspalten', 'Keil'],
          ['Brunnenwinde mit Kurbel', 'Wellrad'],
          ['Gewinde einer Schraubzwinge', 'aufgewickelte schiefe Ebene (Schraube)'],
        ],
        solution:
          'Brecheisen: Hebel · Rampe: schiefe Ebene · Beil: Keil · Winde: Wellrad · Schraubzwinge: Schraube',
        explanation:
          'Alle fünf Geräte tauschen Kraft gegen Weg, nutzen dafür aber verschiedene Grundformen.',
        fachwissen:
          'Die einfachen Kraftwandler lassen sich auf wenige Grundformen zurückführen: Hebel, Wellrad, schiefe Ebene, Keil und Schraube. Keiner von ihnen spart Kraft und Weg zugleich, sie machen nur eine kleinere Kraft über einen längeren Weg möglich.',
      },
      'pair',
    ),
  // 7 Ursache → Wirkung
  (rng) =>
    pairs(
      rng,
      {
        key: 'lbw-kw-cause-aenderungen',
        question: 'Was bewirkt die jeweilige Änderung am Kraftwandler?',
        pairs: [
          ['Rampe bei gleicher Höhe länger bauen', 'kleinere Schiebekraft, längerer Weg'],
          ['Rampe bei gleicher Länge steiler machen', 'größere Schiebekraft, kürzerer Weg'],
          ['Kurbel einer Winde verlängern', 'kleinere Handkraft, längerer Kurbelweg'],
          ['Keil bei gleicher Breite länger und spitzer schleifen', 'größere Spaltkraft bei gleicher Schlagkraft'],
        ],
        solution:
          'längere Rampe: weniger Kraft · steilere Rampe: mehr Kraft · längere Kurbel: weniger Kraft · spitzerer Keil: größere Spaltkraft',
        explanation:
          'In jedem Fall wird der Weg verlängert (oder verkürzt) und die Kraft ändert sich im umgekehrten Verhältnis.',
        fachwissen:
          'Kraft und Weg verhalten sich bei Kraftwandlern umgekehrt zueinander. Verlängert man den Weg auf das Doppelte, genügt (ohne Reibung) die halbe Kraft.',
      },
      'cause',
    ),
  // 8 Sortieren nach Kraft
  (rng) =>
    sortTask(rng, {
      key: 'lbw-kw-sort-rampen',
      question:
        'Dieselbe Kiste wird über vier verschieden gebaute Rampen nach oben geschoben (ohne Reibung). Ordne die Rampen nach der nötigen Schiebekraft, von der kleinsten zur größten.',
      inOrder: [
        'Rampe A: 8 m lang, 1 m hoch',
        'Rampe B: 8 m lang, 2 m hoch',
        'Rampe C: 2 m lang, 1 m hoch',
        'Rampe D: 4 m lang, 3 m hoch',
      ],
      solution: 'A (⅛) < B (¼) < C (½) < D (¾) der Gewichtskraft',
      explanation:
        'Die Schiebekraft ist F = F_G · h / l. Das Verhältnis h/l beträgt bei A 1/8, bei B 2/8 = 1/4, bei C 1/2 und bei D 3/4.',
      fachwissen:
        'Entscheidend für die Schiebekraft ist nur das Verhältnis aus Höhe und Länge der Rampe, die Steilheit. Je flacher die Rampe, desto kleiner ist die Kraft.',
    }),
  // 9 Alltagsgeräte
  () =>
    multi({
      key: 'lbw-kw-multi-heute',
      question: 'Welche Geräte aus Alltag und Technik wandeln Kraft gegen Weg (Kraftwandler)?',
      choices: [
        'Schraubenschlüssel an einer Radmutter',
        'Verladerampe an einem Lieferwagen',
        'Nussknacker',
        'Federkraftmesser',
        'Solarzelle',
      ],
      correct: ['Schraubenschlüssel an einer Radmutter', 'Verladerampe an einem Lieferwagen', 'Nussknacker'],
      solution: 'Schraubenschlüssel, Rampe und Nussknacker sind Kraftwandler.',
      explanation:
        'Schraubenschlüssel und Nussknacker sind Hebel, die Rampe ist eine schiefe Ebene. Der Federkraftmesser misst nur Kräfte, die Solarzelle wandelt Energie, nicht Kraft gegen Weg.',
      fachwissen:
        'Ein Kraftwandler verändert Größe oder Richtung einer Kraft und tauscht dafür Weg ein. Messgeräte und Energiewandler gehören nicht dazu, weil sie keine Kraft gegen Weg tauschen.',
    }),
  // 10 Wegfaktor Rampe
  () =>
    valueTask({
      question:
        'Eine Kiste mit einer Gewichtskraft von 600 N wird über eine 6,0 m lange Rampe auf eine 1,5 m hohe Plattform geschoben (ohne Reibung). Um welchen Faktor ist der Weg auf der Rampe länger als der Weg, den die Kiste senkrecht nach oben zurücklegt?',
      answerKind: 'integer',
      value: 4,
      solution: 'Faktor 4',
      explanation:
        'Rampenlänge 6,0 m, Höhe 1,5 m: 6,0 m / 1,5 m = 4. Der Weg ist also viermal so lang, dafür genügt (ohne Reibung) ein Viertel der Kraft: 600 N / 4 = 150 N.',
      dedupeKey: 'lbw-kw-wegfaktor-rampe',
      fachwissen: {
        text: 'Nach der Goldenen Regel der Mechanik verhalten sich bei einem Kraftwandler die Wege umgekehrt wie die Kräfte. Verlängert man den Weg auf das Vierfache, sinkt die nötige Kraft auf ein Viertel; Kraft und Weg zugleich zu sparen ist nicht möglich.',
      },
    }),
  // 11 Fahrradschaltung
  (rng) =>
    mc(rng, {
      key: 'lbw-kw-fahrrad-gang',
      question:
        'Am steilen Berg schaltest du an deinem Fahrrad in einen kleinen Gang (kleines Kettenblatt vorn, großes Ritzel hinten). Was ist die Folge?',
      correct:
        'Du trittst mit weniger Kraft, musst aber für dieselbe Strecke deutlich öfter pedalieren.',
      wrong: [
        'Du trittst mit weniger Kraft und legst trotzdem pro Pedalumdrehung eine größere Strecke zurück.',
        'Du trittst mit mehr Kraft, kommst dafür aber pro Pedalumdrehung weiter.',
        'Der Berg wird dadurch flacher, weil du weniger Höhe überwinden musst.',
      ],
      explanation:
        'Der kleine Gang ist ein Kraftwandler: Pro Pedalumdrehung dreht sich das Hinterrad weniger weit. Die Kraft am Pedal sinkt, der Weg des Fußes für eine bestimmte Strecke wächst. Der Berg selbst und seine Höhe bleiben gleich.',
      fachwissen:
        'Die Gänge des Fahrrads wandeln über das Übersetzungsverhältnis von Kettenblatt und Ritzel Kraft gegen Weg. Im großen Gang ist es umgekehrt: weniger Pedalumdrehungen, dafür größere Pedalkraft.',
    }),
  // 12 Tretradkran
  (rng) =>
    mc(rng, {
      key: 'lbw-kw-tretradkran',
      question:
        'Im Mittelalter hoben Bauarbeiter schwere Steine mit einem Tretradkran: Menschen liefen in einem großen Rad, das über eine Achse ein Seil aufwickelte. Warum musste das Rad einen viel größeren Durchmesser haben als die Achse?',
      correct:
        'Der große Radius wirkt wie ein langer Hebelarm: Am Radumfang genügt eine kleinere Kraft als am Seil, dafür ist der Weg der Läufer länger.',
      wrong: [
        'Ein großes Rad verringert die Gewichtskraft der Steine.',
        'Ein großes Rad spart gleichzeitig Kraft und Weg.',
        'Ein großes Rad macht die Steine durch die Drehbewegung leichter.',
      ],
      explanation:
        'Das Tretrad ist ein Wellrad: Kraft mal Radradius ist gleich Last mal Achsenradius. Ein größerer Radius am Rad bedeutet eine kleinere Kraft, aber einen längeren Weg.',
      fachwissen:
        'Beim Wellrad verhalten sich die Kräfte umgekehrt wie die Radien. Ein Rad mit vierfachem Radius der Achse braucht nur ein Viertel der Kraft, die Läufer legen aber den vierfachen Weg zurück.',
    }),
  // 13 Formelbaustein
  (rng) => ({
    // dragDropSlotsTask übernimmt dedupeKey nicht aus dem Input: hier nachträglich setzen.
    ...dragDropSlotsTask({
      question:
        'Baue die Beziehung für die schiefe Ebene (ohne Reibung): Kraft längs der Rampe mal Rampenlänge ist gleich Gewichtskraft mal Höhe. Einen Block brauchst du nicht.',
      items: [
        { label: 'F', value: 0 },
        { label: '· l', value: 1 },
        { label: '=', value: 2 },
        { label: 'F_G', value: 3 },
        { label: '· h', value: 4 },
        { label: '+ m', value: 5 },
      ],
      correctSlots: [0, 1, 2, 3, 4],
      checkMode: 'strict',
      solution: 'F · l = F_G · h',
      explanation:
        'Links steht das Produkt aus Schiebekraft und Rampenweg (F · l), rechts das Produkt aus Gewichtskraft und Höhe (F_G · h). Beide sind ohne Reibung gleich groß.',
      fachwissen: {
        text: 'Die Gleichung F · l = F_G · h ist die Goldene Regel der Mechanik für die schiefe Ebene. Sie lässt sich nach der gesuchten Größe umstellen, zum Beispiel F = F_G · h / l.',
      },
      rng,
    }),
    dedupeKey: 'lbw-kw-schiefe-ebene-formel',
  }),
  // 14 Kraftmesser an der Rampe: ablesen
  (rng) => {
    const s = pick(rng, [
      {
        id: 'wagen',
        q: 'Im Versuch wird ein Wagen mit der Gewichtskraft 5,0 N gleichmäßig über eine 1,0 m lange Rampe gezogen, die 0,40 m hoch ist. Ein Kraftmesser (Messbereich 0 bis 5 N) hängt parallel zur Rampe am Wagen. Lies die angezeigte Zugkraft ab.',
        max: 5, major: 1, minor: 0.2, value: 2.4,
        expl: 'Der Zeiger steht bei 2,4 N. Ohne Reibung wären nur F = 5,0 N · 0,40 m / 1,0 m = 2,0 N nötig; die Messung liegt höher, weil die Räder des Wagens und die Rampe etwas Reibung verursachen.',
      },
      {
        id: 'rolle',
        q: 'Ein Rollwagen mit der Gewichtskraft 4,0 N wird mit einem Kraftmesser (Messbereich 0 bis 3 N) gleichmäßig eine 1,5 m lange Rampe hochgezogen, die 0,50 m hoch ist. Lies die angezeigte Zugkraft ab.',
        max: 3, major: 1, minor: 0.1, value: 1.5,
        expl: 'Der Zeiger steht bei 1,5 N. Ohne Reibung genügten F = 4,0 N · 0,50 m / 1,5 m ≈ 1,3 N; der Mehrbetrag kommt von der Reibung auf der Rampe.',
      },
    ])
    return {
      ...meterReadTask({
        question: s.q,
        instrument: 'kraftmesser',
        mode: 'read',
        min: 0,
        max: s.max,
        majorStep: s.major,
        minorStep: s.minor,
        unit: 'N',
        value: s.value,
        range: `Messbereich 0 … ${s.max} N`,
        solution: `${String(s.value).replace('.', ',')} N`,
        explanation: s.expl,
        dedupeKey: `lbw-kw-kraftmesser-lesen-${s.id}`,
      }),
      fachwissen: {
        text: 'Am Kraftmesser liest man die Zugkraft parallel zur Rampe ab, während man den Wagen gleichmäßig zieht. Der gemessene Wert ist immer etwas größer als der berechnete Wert ohne Reibung, weil auch die Reibung überwunden werden muss.',
      },
    }
  },
  // 15 Kraftmesser an der Rampe: einstellen
  (rng) => {
    const s = pick(rng, [
      {
        id: 'wagen',
        q: 'Ein Wagen mit der Gewichtskraft 4,0 N soll ohne Reibung eine 1,0 m lange Rampe hinaufgezogen werden, die 0,30 m hoch ist. Stelle am Kraftmesser (Messbereich 0 bis 5 N) die Zugkraft ein, die dafür mindestens nötig ist.',
        max: 5, major: 1, minor: 0.2, value: 1.2,
        expl: 'Die Rampe ist 1,0 m lang und 0,30 m hoch: F = 4,0 N · 0,30 m / 1,0 m = 1,2 N. Der Zeiger gehört also auf 1,2 N, einen Abschnitt hinter die 1.',
      },
      {
        id: 'halb',
        q: 'Eine Kiste mit der Gewichtskraft 8,0 N soll ohne Reibung über eine 2,0 m lange Rampe auf eine 0,60 m hohe Stufe gezogen werden. Stelle am Kraftmesser (Messbereich 0 bis 10 N) die Zugkraft ein, die dafür mindestens nötig ist.',
        max: 10, major: 2, minor: 0.2, value: 2.4,
        expl: 'F = 8,0 N · 0,60 m / 2,0 m = 2,4 N. Der Zeiger gehört auf 2,4 N, zwei Abschnitte hinter die 2.',
      },
    ])
    return {
      ...meterReadTask({
        question: s.q,
        instrument: 'kraftmesser',
        mode: 'set',
        min: 0,
        max: s.max,
        majorStep: s.major,
        minorStep: s.minor,
        unit: 'N',
        value: s.value,
        range: `Messbereich 0 … ${s.max} N`,
        solution: `Zeiger bei ${String(s.value).replace('.', ',')} N`,
        explanation: s.expl,
        dedupeKey: `lbw-kw-kraftmesser-stellen-${s.id}`,
      }),
      fachwissen: {
        text: 'Auf einer reibungsfreien schiefen Ebene beträgt die Zugkraft F = F_G · h / l. Man bestimmt sie also aus dem Verhältnis von Höhe und Länge der Rampe und stellt den Zeiger auf den berechneten Wert.',
      },
    }
  },
)

/* ------------------------------------------------------------------ */
/* Hebelgesetz (Werkzeuge und Alltagshebel)                             */
/* ------------------------------------------------------------------ */

const hebelNeu: Topic['generate'] = mixedVariants(
  // 1 Brecheisen
  () =>
    valueTask({
      question:
        'Ein Nagel sitzt so fest, dass zum Herausziehen 1 200 N nötig sind. Du benutzt ein Brecheisen: Der Nagel greift 4 cm vom Auflagepunkt entfernt an, deine Hand 60 cm vom Auflagepunkt entfernt. Welche Kraft musst du mindestens aufbringen (in N)?',
      answerKind: 'integer',
      unit: 'N',
      value: 80,
      solution: 'Handkraft 80 N',
      explanation: 'Hebelgesetz: F · 60 cm = 1 200 N · 4 cm, also F = 1 200 N · 4 cm / 60 cm = 80 N.',
      dedupeKey: 'lbw-hb-brecheisen',
      fachwissen: {
        text: 'Am Hebel gilt: Kraft mal Kraftarm gleich Last mal Lastarm. Der Hebelarm ist der senkrechte Abstand der Kraft vom Drehpunkt; beim Brecheisen ist der Auflagepunkt der Drehpunkt.',
      },
    }),
  // 2 Schubkarre
  () =>
    valueTask({
      question:
        'In einer Schubkarre liegt Pflastersand mit einer Gewichtskraft von 450 N. Der Schwerpunkt der Ladung liegt 0,60 m von der Radachse entfernt, die Griffe liegen 1,80 m von der Radachse entfernt. Welche Kraft müssen deine Hände zusammen an den Griffen aufbringen (in N)?',
      answerKind: 'integer',
      unit: 'N',
      value: 150,
      solution: 'Handkraft 150 N',
      explanation: 'Drehpunkt ist die Radachse: F · 1,80 m = 450 N · 0,60 m, also F = 450 N · 0,60 m / 1,80 m = 150 N.',
      dedupeKey: 'lbw-hb-schubkarre',
      fachwissen: {
        text: 'Die Schubkarre ist ein einarmiger Hebel: Last und Kraft greifen auf derselben Seite des Drehpunkts an. Ein Teil der Gewichtskraft wird vom Rad getragen, nur der Rest muss von den Händen gehalten werden.',
      },
    }),
  // 3 Nussknacker
  () =>
    valueTask({
      question:
        'Zum Knacken einer Walnuss sind 150 N nötig. Die Nuss liegt 2 cm vom Gelenk des Nussknackers, deine Hand drückt 10 cm vom Gelenk entfernt auf den Griff. Mit welcher Kraft musst du drücken (in N)?',
      answerKind: 'integer',
      unit: 'N',
      value: 30,
      solution: 'Handkraft 30 N',
      explanation: 'F · 10 cm = 150 N · 2 cm, also F = 150 N · 2 cm / 10 cm = 30 N.',
      dedupeKey: 'lbw-hb-nussknacker',
      fachwissen: {
        text: 'Beim Nussknacker liegt das Gelenk am Ende der beiden Arme. Weil der Kraftarm fünfmal so lang ist wie der Lastarm, genügt ein Fünftel der Knackkraft.',
      },
    }),
  // 4 Pinzette
  () =>
    valueTask({
      question:
        'Mit einer Pinzette drückst du 4 cm vom Gelenk entfernt mit einer Kraft von 3 N zusammen. Die Spitzen greifen 12 cm vom Gelenk entfernt zu. Mit welcher Kraft halten die Spitzen einen Splitter fest (in N)?',
      answerKind: 'integer',
      unit: 'N',
      value: 1,
      solution: 'Greifkraft 1 N',
      explanation: 'Spitzenkraft · 12 cm = 3 N · 4 cm, also Spitzenkraft = 3 N · 4 cm / 12 cm = 1 N.',
      dedupeKey: 'lbw-hb-pinzette',
      fachwissen: {
        text: 'Bei der Pinzette ist der Lastarm länger als der Kraftarm, die Kraft wird also verkleinert. Dafür bewegen sich die Spitzen weiter als die Finger, und man kann feinfühlig zugreifen.',
      },
    }),
  // 5 Papierschneider (Weg)
  () =>
    valueTask({
      question:
        'Ein Hebelschneider für Papier hat seinen Drehpunkt am linken Tischende. Du drückst den Griff an seinem Ende, 50 cm vom Drehpunkt entfernt, um 30 cm nach unten. Das Messer ist 20 cm vom Drehpunkt entfernt am Hebel befestigt. Um welche Strecke bewegt sich das Messer an dieser Stelle (in cm)?',
      answerKind: 'integer',
      unit: 'cm',
      value: 12,
      solution: 'Messerweg 12 cm',
      explanation:
        'Die Wege verhalten sich wie die Abstände vom Drehpunkt: s_Messer = 30 cm · 20 cm / 50 cm = 12 cm.',
      dedupeKey: 'lbw-hb-papierschneider-weg',
      fachwissen: {
        text: 'Am Hebel sind die Wege der Angriffspunkte proportional zu den Hebelarmen. Das Messer legt einen kürzeren Weg zurück als die Hand, übt aber eine entsprechend größere Kraft auf das Papier aus.',
      },
    }),
  // 6 Kran
  () =>
    valueTask({
      question:
        'Ein Turmdrehkran trägt an seinem 15 m langen Ausleger eine Last mit der Masse 800 kg. Auf der anderen Seite des Turms ist das Gegengewicht 5 m vom Turm entfernt angebracht. Welche Masse muss das Gegengewicht mindestens haben, damit der Kran im Gleichgewicht bleibt (in kg)?',
      answerKind: 'integer',
      unit: 'kg',
      value: 2400,
      solution: 'Gegengewicht 2 400 kg',
      explanation:
        'Gleichgewicht um den Turm: m_G · 5 m = 800 kg · 15 m, also m_G = 800 kg · 15 m / 5 m = 2 400 kg. Die Erdbeschleunigung g kürzt sich heraus.',
      dedupeKey: 'lbw-hb-kran-gegengewicht',
      fachwissen: {
        text: 'Der Ausleger eines Krans ist ein zweiarmiger Hebel mit dem Turm als Drehpunkt. Weil der Lastarm dreimal so lang ist wie der Arm des Gegengewichts, muss das Gegengewicht dreimal so schwer sein wie die Last.',
      },
    }),
  // 7 Zange: Kraft vergrößern
  () =>
    valueTask({
      question:
        'Mit einer Kneifzange durchtrennst du einen Draht. Die Schneiden greifen 2,0 cm vom Gelenk entfernt am Draht an, deine Hand drückt 14 cm vom Gelenk entfernt mit 60 N auf die Griffe. Mit welcher Kraft drücken die Schneiden auf den Draht (in N)?',
      answerKind: 'integer',
      unit: 'N',
      value: 420,
      solution: 'Schneidkraft 420 N',
      explanation: 'Schneidkraft · 2,0 cm = 60 N · 14 cm, also Schneidkraft = 60 N · 14 cm / 2,0 cm = 420 N.',
      dedupeKey: 'lbw-hb-kneifzange',
      fachwissen: {
        text: 'Bei der Kneifzange ist der Kraftarm siebenmal so lang wie der Lastarm, die Kraft an der Schneide wird deshalb siebenmal so groß. Die Hand legt dafür den siebenfachen Weg der Schneiden zurück.',
      },
    }),
  // 8 Geräte mit Weggewinn
  () =>
    multi({
      key: 'lbw-hb-multi-weggewinn',
      question: 'Bei welchen Geräten ist der Lastarm länger als der Kraftarm, sodass die Last einen größeren Weg zurücklegt als die Hand?',
      choices: ['Pinzette', 'Angelrute', 'Grillzange', 'Schraubenschlüssel', 'Flaschenöffner', 'Kneifzange'],
      correct: ['Pinzette', 'Angelrute', 'Grillzange'],
      solution: 'Pinzette, Angelrute und Grillzange.',
      explanation:
        'Bei Pinzette, Angelrute und Grillzange greift die Hand nahe am Drehpunkt an, die Last weit davon entfernt. Schraubenschlüssel, Flaschenöffner und Kneifzange haben einen langen Kraftarm und sparen Kraft.',
      fachwissen:
        'Ist der Lastarm länger als der Kraftarm, braucht man mehr Kraft als die Last verlangt, bekommt aber Weg und Geschwindigkeit. Das Produkt aus Kraft und Weg bleibt dabei gleich.',
    }),
  // 9 Drehpunkt finden
  (rng) =>
    pairs(
      rng,
      {
        key: 'lbw-hb-pair-drehpunkt',
        question: 'Wo liegt bei den Werkzeugen und Geräten jeweils der Drehpunkt?',
        pairs: [
          ['Kneifzange', 'Gelenkbolzen zwischen den beiden Schenkeln'],
          ['Brecheisen am Nagel', 'Stelle, an der das Eisen auf dem Holz aufliegt'],
          ['Schubkarre', 'Achse des Rades'],
          ['Nussknacker', 'Gelenk am hinteren Ende der Arme'],
          ['Flaschenöffner', 'Stelle, an der er auf dem Kronkorken aufliegt'],
        ],
        solution:
          'Kneifzange: Gelenkbolzen · Brecheisen: Auflagestelle · Schubkarre: Radachse · Nussknacker: Gelenk · Flaschenöffner: Auflage am Kronkorken',
        explanation:
          'Der Drehpunkt ist die Stelle, um die sich der Hebel dreht. Von ihr aus misst man die Hebelarme.',
        fachwissen:
          'Wer ein Hebelproblem lösen will, sucht zuerst den Drehpunkt und misst dann die senkrechten Abstände der Kräfte von dort. Falsch gewählte Drehpunkte führen zu falschen Ergebnissen.',
      },
      'pair',
    ),
  // 10 Ursache → Wirkung
  (rng) =>
    pairs(
      rng,
      {
        key: 'lbw-hb-cause-handgriffe',
        question: 'Was bewirkt der jeweilige Handgriff?',
        pairs: [
          ['Eine Kneifzange mit längeren Griffen verwenden', 'Bei gleicher Handkraft ist die Schneidkraft größer'],
          ['Sand in der Schubkarre näher zur Radachse schaufeln', 'Die Hände müssen weniger Kraft aufbringen'],
          ['Ast tief im Maul der Astschere einklemmen', 'Dieselbe Handkraft ergibt eine größere Schneidkraft'],
          ['Beim Brecheisen die Hand näher zum Auflagepunkt legen', 'Die nötige Handkraft steigt'],
        ],
        solution:
          'längere Zangengriffe: größere Schneidkraft · Sand nach vorn: weniger Kraft · Ast tief: mehr Schneidkraft · Hand näher: mehr Kraft',
        explanation:
          'Jeder Handgriff ändert Kraftarm oder Lastarm. Ein längerer Kraftarm oder ein kürzerer Lastarm spart Kraft, der umgekehrte Fall kostet Kraft.',
        fachwissen:
          'Aus F · l_Kraft = Last · l_Last folgt F = Last · l_Last / l_Kraft. Die Handkraft sinkt also, wenn der Kraftarm wächst oder der Lastarm schrumpft.',
      },
      'cause',
    ),
  // 11 Sortieren nach Handkraft
  (rng) =>
    sortTask(rng, {
      key: 'lbw-hb-sort-kraftarm',
      question:
        'Ein Felsbrocken mit der Gewichtskraft 500 N liegt 0,10 m vom Auflagepunkt einer langen Eisenstange entfernt auf ihr. Du greifst an der Stange an. Ordne die möglichen Abstände deiner Hand vom Auflagepunkt nach der nötigen Handkraft, von der kleinsten zur größten.',
      inOrder: ['Abstand 1,0 m', 'Abstand 0,5 m', 'Abstand 0,4 m', 'Abstand 0,25 m'],
      solution: '50 N < 100 N < 125 N < 200 N',
      explanation:
        'F = 500 N · 0,10 m / l_Kraft = 50 N·m / l_Kraft: bei 1,0 m sind es 50 N, bei 0,5 m 100 N, bei 0,4 m 125 N und bei 0,25 m 200 N.',
      fachwissen:
        'Bei fester Last und festem Lastarm ist die nötige Kraft umgekehrt proportional zum Kraftarm. Verdoppelt man den Kraftarm, halbiert sich die Kraft.',
    }),
  // 12 kurzer Kraftarm
  (rng) =>
    mc(rng, {
      key: 'lbw-hb-angel-weg',
      question:
        'Eine Angelrute oder eine Pinzette verlangt von der Hand mehr Kraft, als die Last wiegt. Warum baut man solche Geräte trotzdem?',
      correct:
        'Weil sich die Last am langen Lastarm weiter und schneller bewegt als die Hand: Man gewinnt Weg und Feinfühligkeit.',
      wrong: [
        'Weil bei langem Lastarm Energie entsteht, die man zusätzlich nutzen kann.',
        'Weil das Hebelgesetz bei kurzem Kraftarm nicht gilt.',
        'Weil die Last dadurch leichter wird.',
      ],
      explanation:
        'Auch hier gilt die Goldene Regel, nur andersherum: Man tauscht Kraft gegen Weg. Eine kleine Handbewegung am kurzen Kraftarm bewegt die Spitze am langen Lastarm weit.',
      fachwissen:
        'Hebel mit kurzem Kraftarm vergrößern den Weg und die Geschwindigkeit der Last. Das ist nützlich, wenn es auf Reichweite oder präzises Greifen ankommt und nicht auf Kraftersparnis.',
    }),
  // 13 Türgriff
  (rng) =>
    mc(rng, {
      key: 'lbw-hb-tuergriff',
      question:
        'Der Türgriff sitzt an der Tür weit entfernt von den Scharnieren. Welchen Vorteil hat das?',
      correct:
        'Der Kraftarm ist lang, sodass eine kleine Kraft die Tür öffnet; direkt am Scharnier bräuchte man eine sehr große Kraft.',
      wrong: [
        'Die Tür wird dadurch leichter, weil ihre Masse kleiner wird.',
        'Der Weg der Hand wird dadurch kürzer als der Weg der Türkante.',
        'Am Scharnier wäre die Kraft gleich groß, nur die Richtung wäre anders.',
      ],
      explanation:
        'Das Scharnier ist der Drehpunkt, die Türkante mit dem Griff liegt am weitesten davon entfernt. Je länger der Kraftarm, desto kleiner die nötige Kraft.',
      fachwissen:
        'Die Wirkung einer Kraft auf eine drehbare Tür hängt vom Produkt aus Kraft und Abstand zur Drehachse ab. Deshalb ist es sehr schwer, eine Tür nahe an den Scharnieren aufzudrücken.',
    }),
  // 14 Kraftmesser am Hebel
  (rng) => {
    const s = pick(rng, [
      {
        id: 'stab',
        q: 'An einem Hebelstab hängt eine Last von 3,0 N im Abstand 10 cm vom Drehpunkt. Ein Kraftmesser (Messbereich 0 bis 3 N) zieht auf der anderen Seite im Abstand 30 cm vom Drehpunkt senkrecht nach unten und hält den Stab waagerecht. Stelle am Kraftmesser die Kraft ein, die er dann anzeigt.',
        max: 3, major: 1, minor: 0.1, value: 1,
        expl: 'Hebelgesetz: F · 30 cm = 3,0 N · 10 cm, also F = 1,0 N. Der Zeiger gehört auf 1 N.',
      },
      {
        id: 'meterstab',
        q: 'Ein Meterstab ist in der Mitte drehbar gelagert. Links hängt im Abstand 20 cm vom Drehpunkt eine Last von 4,0 N. Rechts zieht ein Kraftmesser (Messbereich 0 bis 10 N) im Abstand 40 cm vom Drehpunkt senkrecht nach unten und hält den Stab waagerecht. Stelle den Zeiger auf die Kraft, die der Kraftmesser dann anzeigt.',
        max: 10, major: 2, minor: 0.5, value: 2,
        expl: 'Hebelgesetz: F · 40 cm = 4,0 N · 20 cm, also F = 2,0 N. Der Zeiger gehört auf 2 N.',
      },
    ])
    return {
      ...meterReadTask({
        question: s.q,
        instrument: 'kraftmesser',
        mode: 'set',
        min: 0,
        max: s.max,
        majorStep: s.major,
        minorStep: s.minor,
        unit: 'N',
        value: s.value,
        range: `Messbereich 0 … ${s.max} N`,
        solution: `Zeiger bei ${s.value} N`,
        explanation: s.expl,
        dedupeKey: `lbw-hb-kraftmesser-${s.id}`,
      }),
      fachwissen: {
        text: 'Im Hebelversuch ersetzt der Kraftmesser die Kraft der Hand: Er muss den Stab im Gleichgewicht halten, also gilt F · l_Kraft = F_Last · l_Last. Je länger der Kraftarm, desto kleiner ist die angezeigte Kraft.',
      },
    }
  },
)

/* ------------------------------------------------------------------ */
/* Flaschenzug                                                          */
/* ------------------------------------------------------------------ */

const flascheNeu: Topic['generate'] = mixedVariants(
  // 1 mit Rollengewicht
  () =>
    valueTask({
      question:
        'Ein Flaschenzug mit 4 tragenden Seilstücken hebt eine Last mit 380 N Gewichtskraft. Die untere Rolle samt Haken hat selbst eine Gewichtskraft von 20 N. Die Reibung wird vernachlässigt. Mit welcher Kraft musst du am Seil ziehen (in N)?',
      answerKind: 'integer',
      unit: 'N',
      value: 100,
      solution: 'Zugkraft 100 N',
      explanation:
        'Die untere Rolle muss mitgetragen werden: F = (380 N + 20 N) / 4 = 400 N / 4 = 100 N.',
      dedupeKey: 'lbw-fz-rollengewicht',
      fachwissen: {
        text: 'An den tragenden Seilstücken hängt alles, was sich mit der Last bewegt: die Last selbst und die bewegliche Rolle samt Haken. Die Zugkraft ist deshalb F = (F_G,Last + F_G,Rolle) / n.',
      },
    }),
  // 2 Seilweg
  () =>
    valueTask({
      question:
        'Mit einem Flaschenzug mit 5 tragenden Seilstücken wird ein Eimer Mörtel um 2,0 m angehoben. Wie viel Seil musst du dazu durch die Hände ziehen (in m)?',
      answerKind: 'integer',
      unit: 'm',
      value: 10,
      solution: 'Seilweg 10 m',
      explanation: 'Jedes der 5 Seilstücke muss um 2,0 m kürzer werden: s = n · h = 5 · 2,0 m = 10 m.',
      dedupeKey: 'lbw-fz-seilweg-eimer',
      fachwissen: {
        text: 'Beim Flaschenzug ist der Weg am Zugseil n-mal so groß wie die Hubhöhe der Last: s = n · h. Dies ist der Preis für die n-fach kleinere Kraft.',
      },
    }),
  // 3 Dachziegel
  () =>
    valueTask({
      question:
        'Ein Dachdecker zieht Ziegel mit einem Flaschenzug mit 3 tragenden Seilstücken aufs Dach, das 4,5 m über dem Boden liegt. Wie lang ist die Strecke, die er das Seil durchziehen muss (in m)?',
      answerKind: 'decimal',
      unit: 'm',
      value: 13.5,
      eps: 0.01,
      solution: 'Seilweg 13,5 m',
      explanation: 's = n · h = 3 · 4,5 m = 13,5 m.',
      dedupeKey: 'lbw-fz-seilweg-dach',
      fachwissen: {
        text: 'Je mehr tragende Seilstücke ein Flaschenzug hat, desto länger wird der Seilweg bei gleicher Hubhöhe. Die Arbeit am Seil ist (ohne Reibung) gleich der Hubarbeit an der Last.',
      },
    }),
  // 4 Maximale Last
  () =>
    valueTask({
      question:
        'Ein Helfer kann am Seil höchstens 300 N Zugkraft aufbringen. Der Flaschenzug hat 6 tragende Seilstücke, Rollengewicht und Reibung werden vernachlässigt. Welche Masse kann er maximal anheben (in kg, g ≈ 10 N/kg)?',
      answerKind: 'integer',
      unit: 'kg',
      value: 180,
      solution: 'Masse 180 kg',
      explanation:
        'Die Last darf F_G = n · F = 6 · 300 N = 1 800 N wiegen. Daraus folgt m = F_G / g = 1 800 N / (10 N/kg) = 180 kg.',
      dedupeKey: 'lbw-fz-maxlast',
      fachwissen: {
        text: 'Aus F = F_G / n folgt F_G = n · F. Mit der Gewichtskraft F_G = m · g lässt sich daraus die größte anhebbare Masse berechnen.',
      },
    }),
  // 5 Hubhöhe aus Seilweg
  () =>
    valueTask({
      question:
        'Ein Gerüstbauer zieht an einem Flaschenzug mit 4 tragenden Seilstücken insgesamt 12 m Seil durch die Hände, bis die Last an der gewünschten Stelle hängt. Um wie viel Meter wurde die Last dabei angehoben?',
      answerKind: 'integer',
      unit: 'm',
      value: 3,
      solution: 'Hubhöhe 3 m',
      explanation:
        'Aus s = n · h folgt h = s / n = 12 m / 4 = 3 m. Jedes der 4 Seilstücke wurde um 3 m kürzer.',
      dedupeKey: 'lbw-fz-hubhoehe-geruest',
      fachwissen: {
        text: 'Beim Flaschenzug ist der Seilweg n-mal so groß wie die Hubhöhe der Last. Aus dem durchgezogenen Seil lässt sich deshalb die Höhe berechnen: h = s / n.',
      },
    }),
  // 6 Mindestanzahl Seilstücke
  () =>
    valueTask({
      question:
        'Eine Last mit 1 200 N Gewichtskraft soll mit einem Flaschenzug angehoben werden. Du kannst am Seil höchstens mit 250 N ziehen. Wie viele tragende Seilstücke braucht der Flaschenzug mindestens?',
      answerKind: 'integer',
      value: 5,
      solution: 'mindestens 5 Seilstücke',
      explanation:
        'Aus F = F_G / n folgt n = F_G / F = 1 200 N / 250 N = 4,8. Da n eine ganze Zahl sein muss, braucht man mindestens 5 tragende Seilstücke.',
      dedupeKey: 'lbw-fz-mindestanzahl',
      fachwissen: {
        text: 'Die Anzahl n der tragenden Seilstücke ist stets ganzzahlig. Ergibt die Rechnung keine ganze Zahl, rundet man auf, damit die Zugkraft nicht größer als erlaubt wird.',
      },
    }),
  // 7 feste Rolle
  (rng) =>
    mc(rng, {
      key: 'lbw-fz-feste-rolle',
      question:
        'Am Seilende eines Flaschenzugs wird oft noch eine feste Rolle an der Decke angebracht, über die das Seil nach unten läuft. Welchen Zweck hat sie?',
      correct: 'Sie lenkt nur die Zugrichtung um, sodass man nach unten ziehen kann; Kraft spart sie nicht.',
      wrong: [
        'Sie halbiert die nötige Zugkraft zusätzlich.',
        'Sie verkürzt den Seilweg bei gleicher Kraft.',
        'Sie verringert die Gewichtskraft der Last.',
      ],
      explanation:
        'Eine feste Rolle ändert nur die Richtung der Kraft: Das Zugseil trägt die Last nicht mit, F bleibt gleich. Nach unten zieht man bequemer, weil man dabei das eigene Gewicht einsetzen kann.',
      fachwissen:
        'Eine feste Rolle ist ein Hebel mit zwei gleich langen Armen. Sie ändert die Richtung der Kraft, aber nicht ihren Betrag und nicht den Weg.',
    }),
  // 8 Zählen
  (rng) =>
    mc(rng, {
      key: 'lbw-fz-zaehlen',
      question: 'Wie bestimmt man an einem Flaschenzug die Zahl n, die in die Formel F = F_G / n gehört?',
      correct: 'Man zählt die Seilstücke, die an der beweglichen Rolle samt Last ziehen.',
      wrong: [
        'Man zählt alle Rollen des Flaschenzugs, auch die festen.',
        'Man zählt nur die Rollen, die an der Decke befestigt sind.',
        'Man misst die Länge des Seils in Metern.',
      ],
      explanation:
        'Nur Seilstücke, die an der beweglichen Rolle angreifen, tragen die Last mit. Das Seil, an dem man zieht, zählt nur dann mit, wenn es selbst an der beweglichen Rolle befestigt ist oder von ihr nach oben läuft.',
      fachwissen:
        'Die Last verteilt sich gleichmäßig auf alle tragenden Seilstücke. Im Zweifel zählt man die Seilstücke, die man durchschneiden müsste, damit die bewegliche Rolle samt Last herabfällt.',
    }),
  // 9 Aussagen
  () =>
    multi({
      key: 'lbw-fz-multi-ideal',
      question: 'Was gilt für einen idealen Flaschenzug mit n tragenden Seilstücken?',
      choices: [
        'Die Zugkraft beträgt F = F_G / n.',
        'Der Seilweg beträgt s = n · h.',
        'Die Hand legt einen längeren Weg zurück als die Last.',
        'Der Seilweg beträgt s = h / n.',
        'Die Last wird dadurch n-mal leichter.',
      ],
      correct: [
        'Die Zugkraft beträgt F = F_G / n.',
        'Der Seilweg beträgt s = n · h.',
        'Die Hand legt einen längeren Weg zurück als die Last.',
      ],
      solution: 'F = F_G / n, s = n · h und die Hand zieht weiter als die Last steigt.',
      explanation:
        'Der Flaschenzug verkleinert die Kraft um den Faktor n und vergrößert den Weg um denselben Faktor. Die Last selbst wird nicht leichter, ihre Gewichtskraft bleibt F_G.',
      fachwissen:
        'Die Gewichtskraft und Masse der Last ändern sich durch den Flaschenzug nicht. Nur die Kraft, die man zum Anheben aufbringen muss, ist kleiner, und das um den Preis eines längeren Seilwegs.',
    }),
  // 10 Zuordnung Größen
  (rng) =>
    pairs(
      rng,
      {
        key: 'lbw-fz-pair-werte',
        question:
          'Eine Last von 800 N wird mit einem idealen Flaschenzug mit 4 tragenden Seilstücken um 1,5 m gehoben. Ordne jeder Größe den passenden Wert zu.',
        pairs: [
          ['Zugkraft am Seil', '200 N'],
          ['Länge des durchgezogenen Seils', '6 m'],
          ['Zugkraft bei halb so großer Last', '100 N'],
          ['Verhältnis Seilweg : Hubhöhe', '4 : 1'],
        ],
        solution: 'F = 200 N · s = 6 m · halbe Last: 100 N · s : h = 4 : 1',
        explanation:
          'F = 800 N / 4 = 200 N, s = 4 · 1,5 m = 6 m, bei halber Last (400 N) ist F = 400 N / 4 = 100 N, und s : h = 4 : 1.',
        fachwissen:
          'Beim Flaschenzug sind alle Größen über n verknüpft: F = F_G / n und s = n · h. Kennt man n, lassen sich Zugkraft und Seilweg sofort angeben; halbiert man die Last, halbiert sich auch die Zugkraft.',
      },
      'pair',
    ),
  // 11 Balkendiagramm
  () => ({
    ...barChartTask({
      question:
        'Eine Last von 720 N soll mit einem idealen Flaschenzug angehoben werden. Trage im Säulendiagramm ein, welche Zugkraft jeweils nötig ist, wenn der Flaschenzug 1, 2, 3, 4 oder 6 tragende Seilstücke hat.',
      categories: ['n = 1', 'n = 2', 'n = 3', 'n = 4', 'n = 6'],
      data: [720, 360, 240, 180, 120],
      yMax: 720,
      step: 60,
      yLabel: 'Zugkraft in N',
      solution: 'F = 720 N, 360 N, 240 N, 180 N, 120 N',
      explanation:
        'F = 720 N / n: bei n = 1 sind es 720 N, bei 2 360 N, bei 3 240 N, bei 4 180 N und bei 6 120 N. Die Kraft sinkt mit wachsendem n, aber immer langsamer.',
      instruction: 'Ziehe jede Säule auf die richtige Höhe.',
      dedupeKey: 'lbw-fz-balken-kraft',
    }),
    fachwissen: {
      text: 'Die Zugkraft F = F_G / n ist umgekehrt proportional zur Anzahl der tragenden Seilstücke. Das Diagramm zeigt: Der Gewinn beim Übergang von n = 1 auf n = 2 ist groß, von n = 4 auf n = 6 nur noch klein.',
    },
  }),
  // 12 Sortieren
  (rng) =>
    sortTask(rng, {
      key: 'lbw-fz-sort-zugkraft',
      question:
        'Vier verschiedene Flaschenzüge heben verschiedene Lasten (ideal, ohne Reibung). Ordne sie nach der nötigen Zugkraft, von der kleinsten zur größten.',
      inOrder: [
        'Last 700 N, 5 tragende Seilstücke',
        'Last 900 N, 6 tragende Seilstücke',
        'Last 600 N, 3 tragende Seilstücke',
        'Last 500 N, 2 tragende Seilstücke',
      ],
      solution: '140 N < 150 N < 200 N < 250 N',
      explanation: '700 N / 5 = 140 N, 900 N / 6 = 150 N, 600 N / 3 = 200 N, 500 N / 2 = 250 N.',
      fachwissen:
        'Zum Vergleich muss man jeden Flaschenzug einzeln durchrechnen, denn Last und Seilstückzahl ändern sich gleichzeitig. Die Zugkraft ergibt sich immer als Quotient F_G / n.',
    }),
  // 13 Ursache → Wirkung
  (rng) =>
    pairs(
      rng,
      {
        key: 'lbw-fz-cause-aenderung',
        question: 'Was ändert sich am idealen Flaschenzug, wenn man eine Größe verändert?',
        pairs: [
          ['Die Last wird bei gleichem Flaschenzug verdoppelt', 'Die Zugkraft verdoppelt sich'],
          ['Die Zahl der tragenden Seilstücke wird bei gleicher Last verdoppelt', 'Die Zugkraft halbiert sich, der Seilweg verdoppelt sich'],
          ['Die Last soll doppelt so hoch gehoben werden', 'Es muss doppelt so viel Seil durchgezogen werden, die Zugkraft bleibt gleich'],
          ['Die Reibung in den Rollen nimmt zu', 'Die nötige Zugkraft ist größer als F_G / n'],
        ],
        solution:
          'doppelte Last: doppelte Kraft · doppeltes n: halbe Kraft, doppelter Weg · doppelte Höhe: doppelter Weg · mehr Reibung: mehr Kraft',
        explanation:
          'Zugkraft und Seilweg folgen den Formeln F = F_G / n und s = n · h. Reibung erhöht die Zugkraft, ohne dass sich an den Formeln für den Weg etwas ändert.',
        fachwissen:
          'Beim Flaschenzug ist die Zugkraft proportional zur Last und umgekehrt proportional zu n, der Seilweg proportional zu n und zur Hubhöhe. Mit diesen drei Zusammenhängen lassen sich alle Änderungen vorhersagen.',
      },
      'cause',
    ),
  // 14 Reibung
  (rng) =>
    mc(rng, {
      key: 'lbw-fz-realer-flaschenzug',
      question:
        'Bei einem Versuch mit einem Flaschenzug mit 4 tragenden Seilstücken und einer Last von 400 N zeigt der Kraftmesser am Zugseil 115 N an, nicht die erwarteten 100 N. Wie ist die Abweichung zu erklären?',
      correct: 'Reibung in den Rollen und die Gewichtskraft der beweglichen Rolle erhöhen die nötige Zugkraft.',
      wrong: [
        'Die Gewichtskraft der Last hat sich beim Anheben erhöht.',
        'Der Flaschenzug erzeugt zusätzliche Kraft aus dem Seil.',
        'Das Seil wird beim Zug kürzer, daher steigt die Kraft.',
      ],
      explanation:
        'Die Formel F = F_G / n gilt für den idealen Flaschenzug. In der Praxis müssen auch die bewegliche Rolle und die Reibung überwunden werden. Deshalb ist die gemessene Kraft größer.',
      fachwissen:
        'Die gemessene Zugkraft ist bei einem echten Flaschenzug immer größer als die ideale Zugkraft F_G / n. Gut gelagerte Rollen und leichte untere Rollen halten den Unterschied klein.',
    }),
  // 15 Kraftmesser am Zugseil: ablesen
  (rng) => {
    const s = pick(rng, [
      {
        id: 'vier',
        q: 'Ein Flaschenzug mit 4 tragenden Seilstücken hebt eine Last mit der Gewichtskraft 8,0 N. Am Zugseil hängt ein Kraftmesser (Messbereich 0 bis 5 N), der beim gleichmäßigen Ziehen die Zugkraft anzeigt. Lies die Zugkraft ab.',
        max: 5, major: 1, minor: 0.2, value: 2.4,
        expl: 'Der Zeiger steht bei 2,4 N. Ein idealer Flaschenzug brauchte F = F_G / n = 8,0 N / 4 = 2,0 N. Die Anzeige ist größer, weil die bewegliche Rolle mitgehoben werden muss und die Rollen etwas Reibung haben.',
      },
      {
        id: 'fuenf',
        q: 'Mit einem Flaschenzug mit 5 tragenden Seilstücken wird eine Last mit der Gewichtskraft 10 N gleichmäßig angehoben. Der Kraftmesser am Zugseil hat den Messbereich 0 bis 5 N. Lies die Zugkraft ab.',
        max: 5, major: 1, minor: 0.2, value: 2.6,
        expl: 'Der Zeiger steht bei 2,6 N. Ideal wären F = F_G / n = 10 N / 5 = 2,0 N. Der Mehrbetrag von 0,6 N entsteht durch die Gewichtskraft der beweglichen Rolle und durch Reibung.',
      },
    ])
    return {
      ...meterReadTask({
        question: s.q,
        instrument: 'kraftmesser',
        mode: 'read',
        min: 0,
        max: s.max,
        majorStep: s.major,
        minorStep: s.minor,
        unit: 'N',
        value: s.value,
        range: `Messbereich 0 … ${s.max} N`,
        solution: `${String(s.value).replace('.', ',')} N`,
        explanation: s.expl,
        dedupeKey: `lbw-fz-kraftmesser-lesen-${s.id}`,
      }),
      fachwissen: {
        text: 'Am Kraftmesser im Zugseil liest man die tatsächliche Zugkraft ab und vergleicht sie mit dem idealen Wert F_G / n. Die gemessene Kraft ist größer, weil auch die bewegliche Rolle gehoben und die Reibung überwunden werden muss.',
      },
    }
  },
  // 16 Kraftmesser am Zugseil: einstellen
  (rng) => {
    const s = pick(rng, [
      {
        id: 'drei',
        q: 'Ein idealer Flaschenzug mit 3 tragenden Seilstücken soll eine Last mit der Gewichtskraft 9,0 N anheben. Stelle am Kraftmesser (Messbereich 0 bis 5 N) die Zugkraft ein, die am Zugseil dafür mindestens nötig ist.',
        max: 5, major: 1, minor: 0.2, value: 3,
        expl: 'F = F_G / n = 9,0 N / 3 = 3,0 N. Der Zeiger gehört auf 3 N.',
      },
      {
        id: 'sechs',
        q: 'Ein idealer Flaschenzug mit 6 tragenden Seilstücken hebt eine Last mit der Gewichtskraft 7,2 N. Stelle am Kraftmesser (Messbereich 0 bis 3 N) die Zugkraft ein, die am Zugseil dafür mindestens nötig ist.',
        max: 3, major: 1, minor: 0.1, value: 1.2,
        expl: 'F = F_G / n = 7,2 N / 6 = 1,2 N. Der Zeiger gehört auf 1,2 N, zwei Abschnitte hinter die 1.',
      },
    ])
    return {
      ...meterReadTask({
        question: s.q,
        instrument: 'kraftmesser',
        mode: 'set',
        min: 0,
        max: s.max,
        majorStep: s.major,
        minorStep: s.minor,
        unit: 'N',
        value: s.value,
        range: `Messbereich 0 … ${s.max} N`,
        solution: `Zeiger bei ${String(s.value).replace('.', ',')} N`,
        explanation: s.expl,
        dedupeKey: `lbw-fz-kraftmesser-stellen-${s.id}`,
      }),
      fachwissen: {
        text: 'Die Zugkraft am idealen Flaschenzug ergibt sich aus F = F_G / n, wenn n die Zahl der tragenden Seilstücke ist. Mit dem Kraftmesser kann man diesen berechneten Wert im Versuch nachprüfen.',
      },
    }
  },
)

/* ------------------------------------------------------------------ */
/* Elektrische Schaltungen                                              */
/* ------------------------------------------------------------------ */

const schaltungenNeu: Topic['generate'] = mixedVariants(
  // 1 Stromstärke im Zweig
  () =>
    valueTask({
      question:
        'Zwei Lampen sind parallel an eine Batterie angeschlossen. Ein Amperemeter in der gemeinsamen Zuleitung zeigt 0,60 A an, ein zweites Amperemeter im Zweig der ersten Lampe 0,25 A. Welche Stromstärke fließt im Zweig der zweiten Lampe (in A)?',
      answerKind: 'decimal',
      unit: 'A',
      value: 0.35,
      eps: 0.005,
      solution: 'Stromstärke im zweiten Zweig 0,35 A',
      explanation:
        'In der Verzweigung teilt sich der Gesamtstrom auf die Zweige auf: I_ges = I₁ + I₂. Also ist I₂ = 0,60 A − 0,25 A = 0,35 A.',
      dedupeKey: 'lbw-sc-zweigstrom',
      fachwissen: {
        text: 'In einer Parallelschaltung ist die Stromstärke in der Zuleitung so groß wie die Summe der Stromstärken in den Zweigen. Fließt in einem Zweig mehr Strom, bleibt für den anderen entsprechend weniger übrig.',
      },
    }),
  // 2 Bauen: UND (zwei Kontexte)
  (rng) => {
    const s = pick(rng, [
      {
        id: 'luefter',
        ex: swapPart(AND_EXAMPLE, 'L1', { kind: 'motor', id: 'M1', label: 'M1' }),
        q: 'Der Lüfter M1 in einem Gewächshaus soll nur laufen, wenn der Netzschalter S1 geschlossen ist und zugleich der Thermoschalter S2 (er schließt bei großer Wärme) geschlossen ist. Baue die Schaltung mit der Batterie, dem Motor M1 und den Schaltern S1 und S2.',
        out: 'M1',
        sol: 'Batterie, S1, S2 und der Motor M1 liegen hintereinander in einem Stromkreis.',
        expl: 'Der Motor soll nur laufen, wenn beide Bedingungen zugleich erfüllt sind. Das gelingt mit Schaltern in Reihe: Ist einer offen, ist der einzige Stromweg unterbrochen.',
      },
      {
        id: 'heizluefter',
        ex: swapPart(AND_EXAMPLE, 'L1', { kind: 'resistor', id: 'R1', label: 'R1' }),
        q: 'Ein kleiner Heizlüfter hat einen Kippschutz-Schalter S1, der nur bei aufrecht stehendem Gerät schließt, und einen Netzschalter S2. Die Heizwendel R1 soll nur heizen, wenn beide Schalter geschlossen sind. Baue die Schaltung mit der Batterie, der Heizwendel R1 und den Schaltern S1 und S2.',
        out: 'R1',
        sol: 'Batterie, S1, S2 und die Heizwendel R1 liegen hintereinander in einem Stromkreis.',
        expl: 'Die Heizwendel soll nur arbeiten, wenn der Kippschutz und der Netzschalter geschlossen sind. Schalter in Reihe leisten das: Ein einziger offener Schalter unterbricht den Strom.',
      },
    ])
    return {
      ...circuitBuildTask({
        question: s.q,
        ...s.ex,
        requires: [{ type: 'logic', inputs: ['S1', 'S2'], output: s.out, table: 'AND' }],
        solution: s.sol,
        explanation: s.expl,
        dedupeKey: `lbw-sc-bau-und-${s.id}`,
      }),
      fachwissen: {
        text: 'Schalter in Reihe wirken wie ein logisches UND: Der Strom fließt nur, wenn alle Schalter geschlossen sind. Solche Schaltungen nutzt man, wenn mehrere Bedingungen gleichzeitig erfüllt sein müssen.',
      },
    }
  },
  // 3 Bauen: ODER (zwei Kontexte)
  (rng) => {
    const s = pick(rng, [
      {
        id: 'flurlicht',
        ex: OR_EXAMPLE,
        q: 'Das Licht L1 im Kellerflur soll leuchten, wenn der Bewegungsmelder (er schließt den Schalter S1) oder der Handschalter S2 geschlossen ist. Baue die Schaltung mit der Batterie, der Lampe L1 und den Schaltern S1 und S2.',
        out: 'L1',
        sol: 'Die Schalter S1 und S2 liegen nebeneinander (in zwei Zweigen), dahinter die Lampe L1 an der Batterie.',
        expl: 'Es soll genügen, dass einer der beiden Schalter geschlossen ist. Das gelingt mit Schaltern in zwei getrennten Zweigen: Jeder von ihnen allein schließt den Stromkreis.',
      },
      {
        id: 'quiz',
        ex: swapPart(swapPart(swapPart(OR_EXAMPLE, 'L1', { kind: 'buzzer', id: 'K1', label: 'K1' }), 'S1', { kind: 'button', id: 'T1', label: 'T1' }), 'S2', { kind: 'button', id: 'T2', label: 'T2' }),
        q: 'Bei einem Quiz soll der Summer K1 ertönen, sobald Spieler A den Taster T1 oder Spieler B den Taster T2 drückt. Baue die Schaltung mit der Batterie, dem Summer K1 und den Tastern T1 und T2.',
        out: 'K1',
        sol: 'Die Taster T1 und T2 liegen in zwei getrennten Zweigen nebeneinander, dazu der Summer K1 an der Batterie.',
        expl: 'Jeder Taster allein soll den Summer auslösen. Taster in zwei getrennten Zweigen leisten das: Ist einer gedrückt, ist der Stromkreis geschlossen.',
      },
    ])
    const [i1, i2] = s.id === 'quiz' ? ['T1', 'T2'] : ['S1', 'S2']
    return {
      ...circuitBuildTask({
        question: s.q,
        ...s.ex,
        requires: [{ type: 'logic', inputs: [i1!, i2!], output: s.out, table: 'OR' }],
        solution: s.sol,
        explanation: s.expl,
        dedupeKey: `lbw-sc-bau-oder-${s.id}`,
      }),
      fachwissen: {
        text: 'Schalter in getrennten Zweigen wirken wie ein logisches ODER: Es genügt, dass einer von ihnen geschlossen ist. Man nutzt das, wenn eine Funktion von mehreren Stellen oder durch mehrere Auslöser gestartet werden soll.',
      },
    }
  },
  // 4 Bauen: zwei Geräte mit Hauptschalter
  () => ({
    ...circuitBuildTask({
      question:
        'Eine Lampe L1 und ein Ventilator M1 hängen wie Geräte an Steckdosen in einem Zimmer an derselben Batterie. Jedes Gerät soll die volle Spannung der Batterie bekommen und die beiden sollen sich gegenseitig nicht beeinflussen. Zusätzlich soll ein Hauptschalter S1 beide Geräte gleichzeitig ein- und ausschalten. Baue die Schaltung.',
      ...MAIN_SWITCH_EXAMPLE,
      requires: [
        { type: 'closedLoop', through: ['S1', 'L1', 'M1'] },
        { type: 'parallel', a: 'L1', b: 'M1' },
        { type: 'switchControls', switch: 'S1', target: 'L1' },
        { type: 'switchControls', switch: 'S1', target: 'M1' },
      ],
      solution: 'L1 und M1 liegen in zwei getrennten Zweigen; der Schalter S1 sitzt in der gemeinsamen Leitung vor der Verzweigung.',
      explanation:
        'Zwei Zweige nebeneinander geben beiden Geräten die volle Spannung. Der Hauptschalter muss im gemeinsamen Stück der Leitung liegen, denn dort fließt der gesamte Strom durch.',
      dedupeKey: 'lbw-sc-bau-hauptschalter',
    }),
    fachwissen: {
      text: 'Ein Schalter in der gemeinsamen Zuleitung schaltet alle Zweige gleichzeitig, ein Schalter in einem Zweig nur dieses Gerät. Parallel geschaltete Geräte liegen jeweils an der vollen Spannung der Quelle.',
    },
  }),
  // 4 Zellen in Reihe
  () =>
    valueTask({
      question:
        'Eine kleine Stirnlampe braucht eine Betriebsspannung von 6,0 V. Dir stehen Batteriezellen mit je 1,5 V zur Verfügung. Wie viele Zellen musst du in Reihe schalten?',
      answerKind: 'integer',
      value: 4,
      solution: '4 Zellen',
      explanation:
        'In Reihe addieren sich die Spannungen der Zellen: n · 1,5 V = 6,0 V, also n = 6,0 V / 1,5 V = 4.',
      dedupeKey: 'lbw-sc-zellen-reihe',
      fachwissen: {
        text: 'Bei der Reihenschaltung von Spannungsquellen addieren sich die Einzelspannungen: U_ges = U₁ + U₂ + U₃. Die Stromstärke, die ein Zellenpaket liefern kann, bleibt dagegen die einer einzelnen Zelle.',
      },
    }),
  // 5 Zellen parallel
  (rng) =>
    mc(rng, {
      key: 'lbw-sc-zellen-parallel',
      question:
        'Du schaltest drei gleiche Batteriezellen mit je 1,5 V parallel und schließt eine Lampe an. Welche Spannung liegt an der Lampe an, und was ist der Vorteil?',
      correct: '1,5 V; die Zellen teilen sich die Last, sodass die Batterie länger hält.',
      wrong: [
        '4,5 V; die Spannung addiert sich bei Parallelschaltung.',
        '0,5 V; die Spannung teilt sich auf die drei Zellen auf.',
        '1,5 V; die Lampe leuchtet dreimal heller.',
      ],
      explanation:
        'Bei der Parallelschaltung gleicher Zellen bleibt die Spannung so groß wie bei einer einzelnen Zelle, 1,5 V. Jede Zelle liefert nur ein Drittel der Stromstärke, daher hält der Satz länger.',
      fachwissen:
        'Parallel geschaltete gleiche Spannungsquellen liefern dieselbe Spannung wie eine einzelne, aber mehr Strom beziehungsweise eine längere Betriebsdauer. Reihenschaltung erhöht dagegen die Spannung.',
    }),
  // 6 Sicherung rechnen
  () =>
    valueTask({
      question:
        'Ein Stromkreis in der Küche ist mit 16 A abgesichert. Gleichzeitig laufen ein Wasserkocher mit 8,7 A, ein Toaster mit 4,0 A und ein Radio mit 0,3 A. Wie viel Stromstärke darf höchstens noch zusätzlich fließen, ohne dass die Sicherung auslöst (in A)?',
      answerKind: 'decimal',
      unit: 'A',
      value: 3,
      eps: 0.01,
      solution: 'Reserve 3,0 A',
      explanation:
        'Die Geräte sind parallel geschaltet, ihre Stromstärken addieren sich: 8,7 A + 4,0 A + 0,3 A = 13,0 A. Die Reserve beträgt 16 A − 13,0 A = 3,0 A.',
      dedupeKey: 'lbw-sc-sicherung-reserve',
      fachwissen: {
        text: 'In einer Parallelschaltung addieren sich die Stromstärken der Zweige zur Gesamtstromstärke in der Zuleitung. Die Sicherung sitzt in dieser Zuleitung und unterbricht den Kreis, wenn die zulässige Stromstärke überschritten wird.',
      },
    }),
  // 7 Sicherung Aussagen
  () =>
    multi({
      key: 'lbw-sc-multi-sicherung',
      question: 'Welche Aussagen über Sicherungen im Stromkreis stimmen?',
      choices: [
        'Die Sicherung liegt in Reihe zu den Verbrauchern, die sie schützt.',
        'Sie unterbricht den Stromkreis, wenn die Stromstärke zu groß wird.',
        'Die Sicherung liegt parallel zu den Verbrauchern.',
        'Eine Sicherung erhöht die Spannung im Stromkreis.',
        'Bei Überlast schützt sie die Leitungen vor Überhitzung.',
      ],
      correct: [
        'Die Sicherung liegt in Reihe zu den Verbrauchern, die sie schützt.',
        'Sie unterbricht den Stromkreis, wenn die Stromstärke zu groß wird.',
        'Bei Überlast schützt sie die Leitungen vor Überhitzung.',
      ],
      solution: 'Sicherung in Reihe, unterbricht bei zu großer Stromstärke, schützt Leitungen.',
      explanation:
        'Damit der gesamte Strom durch die Sicherung fließt, muss sie in Reihe liegen. Sie schmilzt oder schaltet ab, bevor sich die Leitung gefährlich erwärmt.',
      fachwissen:
        'Zu große Stromstärken erwärmen Leitungen, weil die Wärmeleistung mit der Stromstärke wächst. Sicherungen begrenzen die Stromstärke und verhindern so Kabelbrände.',
    }),
  // 8 Beispiele zuordnen
  (rng) =>
    pairs(
      rng,
      {
        key: 'lbw-sc-pair-alltag',
        question: 'Ordne jedem Alltagsbeispiel die passende Schaltungsart zu.',
        pairs: [
          ['Schalter und Lampe in einer Taschenlampe', 'Reihenschaltung der Bauteile'],
          ['Mehrere Steckdosen in einem Zimmer', 'Parallelschaltung'],
          ['Flurlicht von beiden Enden des Flures schaltbar', 'Wechselschaltung'],
          ['Mehrere Zellen, die eine 6-V-Lampe versorgen', 'Zellen in Reihe (Spannungen addieren sich)'],
          ['Hauptschalter vor mehreren Geräten', 'Schalter in der gemeinsamen Zuleitung vor der Verzweigung'],
        ],
        solution:
          'Taschenlampe: Reihe · Steckdosen: parallel · Flurlicht: Wechselschaltung · Zellen: in Reihe · Hauptschalter: gemeinsame Zuleitung',
        explanation:
          'Die Reihenschaltung verlangt, dass alle Bauteile geschlossen sind, die Parallelschaltung lässt jeden Zweig einzeln arbeiten. Die Wechselschaltung steuert eine Lampe von zwei Orten.',
        fachwissen:
          'Die Wahl der Schaltung richtet sich nach der gewünschten Funktion: Reihe, wenn alles zugleich geschlossen sein soll, getrennte Zweige für unabhängigen Betrieb. Wechselschaltungen lösen das Problem, eine Lampe von zwei Stellen aus schalten zu wollen.',
      },
      'pair',
    ),
  // 9 Sortieren nach Spannung
  (rng) =>
    sortTask(rng, {
      key: 'lbw-sc-sort-batterien',
      question:
        'Alle Zellen liefern 1,5 V. Ordne die Anordnungen nach der Gesamtspannung, von der kleinsten zur größten.',
      inOrder: [
        'drei Zellen parallel',
        'zwei Zellen in Reihe',
        'drei Zellen in Reihe',
        'vier Zellen in Reihe',
      ],
      solution: '1,5 V < 3,0 V < 4,5 V < 6,0 V',
      explanation:
        'Parallel bleibt die Spannung 1,5 V. In Reihe addieren sich die Spannungen: 2 · 1,5 V = 3,0 V, 3 · 1,5 V = 4,5 V und 4 · 1,5 V = 6,0 V.',
      fachwissen:
        'Die Gesamtspannung einer Reihenschaltung gleicher Zellen ist das Produkt aus Zellenzahl und Einzelspannung. Eine Parallelschaltung ändert die Spannung nicht.',
    }),
  // 10 Ursache → Wirkung
  (rng) =>
    pairs(
      rng,
      {
        key: 'lbw-sc-cause-aenderung',
        question: 'Zwei gleiche Glühlampen leuchten an einer Batterie. Was beobachtest du jeweils?',
        pairs: [
          [
            'In einer Reihenschaltung wird eine Lampe mit einem Draht überbrückt',
            'Die überbrückte Lampe erlischt, die andere leuchtet heller',
          ],
          [
            'Zu einer Parallelschaltung kommt eine dritte Lampe als weiterer Zweig dazu',
            'Die beiden ersten leuchten unverändert, aus der Batterie fließt mehr Strom',
          ],
          [
            'In eine Reihenschaltung von zwei Lampen wird eine dritte gleiche Lampe eingefügt',
            'Alle drei leuchten dunkler als vorher die beiden',
          ],
          [
            'Der Hauptschalter vor einer Parallelschaltung wird geöffnet',
            'Alle Zweige erhalten keinen Strom, alle Lampen sind aus',
          ],
        ],
        solution:
          'Überbrücken: eine aus, andere heller · dritter Zweig: Rest unverändert · dritte in Reihe: alle dunkler · Hauptschalter offen: alle aus',
        explanation:
          'Bei der Überbrückung liegt die ganze Batteriespannung an der verbleibenden Lampe. Eine dritte Lampe in Reihe teilt die Spannung auf mehr Lampen auf. Ein zusätzlicher Zweig ändert die Spannung an den anderen Zweigen nicht.',
        fachwissen:
          'In der Reihenschaltung teilt sich die Quellenspannung auf die Verbraucher auf, in der Parallelschaltung liegt an jedem Zweig die volle Spannung. Der Gesamtstrom wächst mit jedem zusätzlichen Zweig.',
      },
      'cause',
    ),
  // 11 Lichterkette
  () =>
    valueTask({
      question:
        'Eine alte Lichterkette besteht aus 20 gleichen Lämpchen, die in Reihe an die Netzspannung von 230 V angeschlossen sind. Welche Spannung liegt an jedem einzelnen Lämpchen an (in V)?',
      answerKind: 'decimal',
      unit: 'V',
      value: 11.5,
      eps: 0.01,
      solution: 'Spannung je Lämpchen 11,5 V',
      explanation:
        'Bei gleichen Lämpchen in Reihe teilt sich die Gesamtspannung gleichmäßig auf: 230 V / 20 = 11,5 V.',
      dedupeKey: 'lbw-sc-lichterkette',
      fachwissen: {
        text: 'In einer Reihenschaltung gleicher Verbraucher teilt sich die Quellenspannung zu gleichen Teilen auf: U₁ = U_ges / n. Deshalb genügen dünne Lämpchen für niedrige Spannungen, wenn man sie in langer Reihe schaltet.',
      },
    }),
  // 12 Kurzschluss
  (rng) =>
    mc(rng, {
      key: 'lbw-sc-kurzschluss-wesen',
      question: 'Was versteht man in der Elektrik unter einem Kurzschluss?',
      correct:
        'Die Pole der Spannungsquelle werden ohne nennenswerten Widerstand direkt verbunden, sodass eine sehr große Stromstärke fließt.',
      wrong: [
        'Eine Lampe in der Reihenschaltung brennt durch, sodass der Strom unterbrochen wird.',
        'Der Stromkreis ist an einer Stelle offen, sodass kein Strom fließt.',
        'Zwei Lampen sind in Reihe geschaltet und leuchten deshalb nur schwach.',
      ],
      explanation:
        'Beim Kurzschluss ist der Widerstand im Stromkreis sehr klein, deshalb wird die Stromstärke sehr groß. Leitungen erhitzen sich dabei stark. Eine Sicherung schaltet den Stromkreis ab.',
      fachwissen:
        'Je kleiner der Widerstand im Stromkreis, desto größer die Stromstärke bei gleicher Spannung. Ein Kurzschluss ist gefährlich, weil sich Leitungen dabei stark erhitzen und Brände auslösen können.',
    }),
  // 13 Hauptschalter im Schaltbild
  (rng) =>
    mc(rng, {
      key: 'lbw-sc-hauptschalter-bild',
      question:
        'Im Schaltbild ist der Schalter offen. Er liegt in der gemeinsamen Zuleitung, bevor sich der Stromkreis in zwei Zweige teilt. Welche Lampen leuchten?',
      correct: 'Keine, weil der offene Schalter den Strom für beide Zweige unterbricht.',
      wrong: [
        'Beide, weil in der Parallelschaltung jeder Zweig für sich leuchtet.',
        'Nur die linke Lampe, weil sie näher an der Batterie liegt.',
        'Beide, aber nur halb so hell.',
      ],
      explanation:
        'Der Schalter liegt im gemeinsamen Stück der Leitung vor der Verzweigung. Der gesamte Strom muss durch ihn hindurch, deshalb fließt bei offenem Schalter in keinem Zweig Strom.',
      fachwissen:
        'Ein Schalter in der gemeinsamen Zuleitung schaltet alle Zweige gleichzeitig. Schalter in einem einzelnen Zweig schalten nur dessen Verbraucher.',
      visualContent: seriesParallelSvg('parallel', { load: 'lamp', switchClosed: false }),
    }),
)

/* ------------------------------------------------------------------ */
/* Klingel und Wechselschaltung                                         */
/* ------------------------------------------------------------------ */

const klingelNeu: Topic['generate'] = mixedVariants(
  // 1 Ablauf Klingel
  (rng) =>
    sortTask(rng, {
      key: 'lbw-kl-sort-ablauf',
      question:
        'Eine elektrische Klingel mit Selbstunterbrechung läutet, solange man den Taster drückt. Ordne den Ablauf eines Hammerschlags in die richtige Reihenfolge.',
      inOrder: [
        'Taster drücken: Der Stromkreis schließt sich und Strom fließt durch die Spule.',
        'Der Elektromagnet zieht den Anker an, der Klöppel schlägt gegen die Glocke.',
        'Beim Anziehen öffnet der Anker den Unterbrecherkontakt: Der Strom wird unterbrochen.',
        'Der Magnet verliert seine Kraft, die Feder zieht den Anker zurück.',
        'Der Kontakt schließt sich wieder, und der Vorgang beginnt von vorn.',
      ],
      solution: 'Taster → Magnet zieht an → Kontakt öffnet → Feder zieht zurück → Kontakt schließt',
      explanation:
        'Der Strom schaltet seinen eigenen Stromkreis immer wieder aus und ein. So schwingt der Klöppel schnell hin und her.',
      fachwissen:
        'Die Selbstunterbrechung des Wagnerschen Hammers wandelt Gleichstrom in eine schnelle Folge von Stromstößen um. Jeder Stromstoß erzeugt kurz ein Magnetfeld, das den Anker anzieht.',
    }),
  // 2 Kontakt klemmt
  (rng) =>
    mc(rng, {
      key: 'lbw-kl-kontakt-klemmt',
      question:
        'Bei einer Klingel ist der Unterbrecherkontakt durch Rost verklebt und bleibt immer geschlossen. Du drückst den Taster. Was ist zu hören?',
      correct: 'Höchstens ein einzelner Schlag, danach bleibt der Anker angezogen und die Klingel läutet nicht weiter.',
      wrong: [
        'Die Klingel läutet besonders laut und dauerhaft.',
        'Die Klingel läutet leiser, aber gleichmäßig.',
        'Es ist gar nichts zu hören, nicht einmal ein Schlag.',
      ],
      explanation:
        'Ohne Selbstunterbrechung bleibt der Stromkreis geschlossen. Der Magnet zieht den Anker einmal an und hält ihn fest. Der Klöppel schlägt einmal an und bleibt an der Glocke liegen.',
      fachwissen:
        'Das dauerhafte Läuten beruht auf dem ständigen Wechsel von Anziehen und Zurückfedern. Fällt die Unterbrechung aus, bleibt der Elektromagnet eingeschaltet und der Anker dauerhaft angezogen.',
    }),
  // 3 Kleinspannung
  (rng) =>
    mc(rng, {
      key: 'lbw-kl-kleinspannung',
      question:
        'Eine Klingelanlage wird meist an einem Netzgerät mit niedriger Spannung (zum Beispiel 8 V) betrieben und nicht direkt an der 230-V-Steckdose. Was ist der Hauptgrund?',
      correct: 'Eine niedrige Spannung ist bei Berührung der Leitungen und Taster weit ungefährlicher.',
      wrong: [
        'Mit weniger Spannung fließt der Strom schneller durch die Spule.',
        'Bei 230 V würde der Anker aus Eisen den Magneten nicht mehr berühren.',
        'Bei niedriger Spannung ist die Stromstärke immer größer.',
      ],
      explanation:
        'Taster und Leitungen der Klingel liegen frei zugänglich im Eingangsbereich. Mit Kleinspannung besteht keine Lebensgefahr bei Berührung, und die Klingel braucht ohnehin nur wenig Leistung.',
      fachwissen:
        'Spannungen unter etwa 50 V gelten als Schutzkleinspannung und sind für Menschen in der Regel ungefährlich. Geräte mit geringem Leistungsbedarf wie Klingeln werden deshalb mit Kleinspannung betrieben.',
    }),
  // 4 Zustände Wechselschaltung
  () =>
    multi({
      key: 'lbw-kl-multi-stellungen',
      question:
        'Eine Lampe wird von zwei Umschaltern S1 und S2 gesteuert. S1 ist mit der Batterie verbunden, S2 mit der Lampe. Zwischen den Umschaltern verlaufen zwei Drähte: einer verbindet die oberen Kontakte, der andere die unteren. Jeder Umschalter kann nach oben oder nach unten gelegt werden. Bei welchen Stellungen leuchtet die Lampe?',
      choices: [
        'S1 oben, S2 oben',
        'S1 oben, S2 unten',
        'S1 unten, S2 oben',
        'S1 unten, S2 unten',
      ],
      correct: ['S1 oben, S2 oben', 'S1 unten, S2 unten'],
      solution: 'Wenn beide Umschalter in gleicher Stellung stehen, leuchtet die Lampe.',
      explanation:
        'Der Strom braucht eine durchgehende Leitung: Stehen beide Schalter oben, läuft er über die obere Verbindungsleitung, stehen beide unten, über die untere. Bei verschiedenen Stellungen endet der Weg an einem Kontakt ohne Anschluss.',
      fachwissen:
        'Zwei Umschalter verbinden mit zwei Drähten die Stellungen oben-oben und unten-unten zu einem geschlossenen Stromkreis. Jede Umstellung eines einzelnen Schalters wechselt deshalb den Zustand der Lampe.',
    }),
  // 5 Leitungen
  () =>
    valueTask({
      question:
        'Ein Elektriker verdrahtet eine Wechselschaltung für eine Flurlampe. Wie viele Leitungen verlaufen zwischen den beiden Umschaltern (ohne Zuleitung und ohne Leitung zur Lampe)?',
      answerKind: 'integer',
      value: 2,
      solution: '2 Leitungen',
      explanation:
        'Jeder Umschalter hat zwei Kontakte, zwischen denen der Strom wählen kann. Diese vier Kontakte werden paarweise verbunden: oben mit oben, unten mit unten.',
      dedupeKey: 'lbw-kl-leitungen',
      fachwissen: {
        text: 'Die beiden Verbindungsleitungen zwischen den Wechselschaltern nennt man Wechseldrähte. Einer von ihnen führt immer Strom, wenn die Schalter gleich stehen, der andere bleibt dabei ohne Funktion.',
      },
    }),
  // 6 Bauteile
  () =>
    multi({
      key: 'lbw-kl-multi-bauteile',
      question: 'Welche Teile gehören zu einer elektrischen Klingel mit Selbstunterbrechung?',
      choices: [
        'Elektromagnet aus Spule mit Eisenkern',
        'beweglicher Anker mit Klöppel',
        'federnder Unterbrecherkontakt',
        'Glocke',
        'Glühwendel wie in einer Lampe',
        'Dauermagnet statt der Spule',
      ],
      correct: [
        'Elektromagnet aus Spule mit Eisenkern',
        'beweglicher Anker mit Klöppel',
        'federnder Unterbrecherkontakt',
        'Glocke',
      ],
      solution: 'Elektromagnet, Anker mit Klöppel, Unterbrecherkontakt und Glocke.',
      explanation:
        'Ein Dauermagnet ließe sich nicht ein- und ausschalten. Eine Glühwendel ist für das Läuten nicht nötig.',
      fachwissen:
        'Entscheidend ist der Elektromagnet, dessen Magnetfeld sich mit dem Strom ein- und ausschalten lässt. Der Anker mit Klöppel und der federnde Kontakt sorgen dafür, dass sich dieses Ein- und Ausschalten selbstständig wiederholt.',
    }),
  // 7 Bauteil ↔ Aufgabe
  (rng) =>
    pairs(
      rng,
      {
        key: 'lbw-kl-pair-aufgaben',
        question: 'Welche Aufgabe erfüllt das jeweilige Bauteil in der elektrischen Klingel?',
        pairs: [
          ['Spule mit Eisenkern', 'wird bei Stromfluss zum Magneten und zieht den Anker an'],
          ['Feder am Anker', 'zieht den Anker zurück, wenn der Magnet nicht mehr zieht'],
          ['Unterbrecherkontakt', 'öffnet den Stromkreis, sobald der Anker angezogen wird'],
          ['Klöppel', 'schlägt gegen die Glocke und erzeugt den Ton'],
          ['Taster', 'schließt den Stromkreis von Hand, solange man drückt'],
        ],
        solution:
          'Spule: Magnet · Feder: zurückziehen · Kontakt: unterbrechen · Klöppel: Ton · Taster: schließen',
        explanation:
          'Jedes Teil übernimmt eine Teilaufgabe im Zusammenspiel: Einschalten, Anziehen, Unterbrechen, Zurückziehen und Anschlagen.',
        fachwissen:
          'Der Wagnersche Hammer ist ein Beispiel für einen selbsttätigen Schalter, bei dem der Strom seine eigene Unterbrechung auslöst. Dieses Prinzip wird auch in Summern und Zerhackern genutzt.',
      },
      'pair',
    ),
  // 8 Störung ↔ Beobachtung
  (rng) =>
    pairs(
      rng,
      {
        key: 'lbw-kl-cause-stoerungen',
        question: 'Eine Klingelanlage arbeitet nicht richtig. Welche Beobachtung passt zu welcher Störung?',
        pairs: [
          ['Die Leitung zwischen Taster und Spule ist gebrochen', 'Beim Drücken des Tasters passiert nichts'],
          ['Die Batterie ist fast leer', 'Der Ton ist schwach und der Klöppel schlägt nur matt an'],
          ['Der Taster klemmt in gedrückter Stellung', 'Die Klingel läutet ununterbrochen'],
          ['Eine zweite Klingel wird parallel an dieselbe Quelle angeschlossen', 'Beide Klingeln läuten gleichzeitig'],
        ],
        solution:
          'Leitungsbruch: nichts · leere Batterie: schwacher Ton · klemmender Taster: Dauerläuten · zweite Klingel parallel: beide läuten',
        explanation:
          'Ohne geschlossenen Stromkreis fließt kein Strom. Bei geringer Spannung ist die Magnetkraft klein. Ein dauerhaft geschlossener Taster hält den Stromkreis geschlossen, und parallele Klingeln liegen an derselben Spannung.',
        fachwissen:
          'Bei Störungen hilft es, den Stromkreis Stück für Stück zu prüfen: Quelle, Leitungen, Taster, Kontakt. Parallele Verbraucher laufen unabhängig voneinander, solange die Quelle genügend Strom liefert.',
      },
      'cause',
    ),
  // 9 Warum nicht zwei normale Schalter
  (rng) =>
    mc(rng, {
      key: 'lbw-kl-zwei-ausschalter',
      question:
        'Warum reichen zwei gewöhnliche Ausschalter (in Reihe oder parallel) nicht aus, um eine Flurlampe von beiden Enden des Flures zu schalten?',
      correct:
        'In Reihe kann ein Schalter die Lampe nicht einschalten, solange der andere offen ist; parallel kann er sie nicht ausschalten, solange der andere geschlossen ist.',
      wrong: [
        'Zwei Ausschalter erzeugen immer einen Kurzschluss der Batterie.',
        'Zwei Ausschalter können nicht an dieselbe Lampe angeschlossen werden.',
        'Bei zwei Ausschaltern fließt nur der halbe Strom.',
      ],
      explanation:
        'Mit Ausschaltern hängt der Zustand der Lampe immer auch von der Stellung des anderen Schalters ab. Erst Umschalter mit zwei Wechseldrähten erlauben es, jede Stellung des einen durch den anderen auszugleichen.',
      fachwissen:
        'Bei zwei Wechselschaltern schaltet jeder Schalter den Zustand der Lampe um, gleichgültig, wie der andere steht. Das gelingt nur mit zwei Umschaltern und zwei Verbindungsdrähten.',
    }),
  // 10 S1 umlegen
  (rng) =>
    mc(rng, {
      key: 'lbw-kl-s1-umlegen',
      question:
        'In der Wechselschaltung der Skizze stehen S1 und S2 beide oben, die Lampe leuchtet. Du legst nur S1 nach unten um. Was passiert?',
      correct:
        'Die Lampe erlischt, weil der untere Draht an S2 keinen Kontakt hat und der Stromkreis offen ist.',
      wrong: [
        'Die Lampe leuchtet weiter, weil S2 noch oben steht.',
        'Die Lampe leuchtet heller, weil der Strom nun einen kürzeren Weg hat.',
        'Es fließt ein Kurzschlussstrom durch beide Drähte.',
      ],
      explanation:
        'Nach dem Umlegen von S1 verbindet dieser den unteren Draht, S2 verbindet aber weiter den oberen. Zwischen beiden ist der Stromkreis unterbrochen: Die Lampe erlischt.',
      fachwissen:
        'In der Wechselschaltung wechselt die Lampe ihren Zustand bei jeder Umstellung eines Schalters. Erst wenn auch S2 umgelegt wird, ist der Stromweg wieder durchgehend.',
      visualContent: wechselCircuitSvg(),
    }),
  // 11 Taster
  (rng) =>
    mc(rng, {
      key: 'lbw-kl-taster-schliesser',
      question:
        'Klingeltaster schließen den Stromkreis nur, solange man sie niederdrückt, und springen danach selbstständig zurück. Warum nimmt man keinen Schalter, der in der Stellung „ein" einrastet?',
      correct: 'Ein einrastender Schalter würde die Klingel dauerhaft läuten lassen, bis jemand ihn wieder ausschaltet.',
      wrong: [
        'Ein einrastender Schalter lässt weniger Strom durch.',
        'Ein einrastender Schalter erzeugt in der Spule keinen Magnetismus.',
        'Ein einrastender Schalter kann nicht im Freien montiert werden.',
      ],
      explanation:
        'Der Taster soll nur kurz läuten, solange der Besucher drückt. Beim Loslassen öffnet die Rückstellfeder den Kontakt.',
      fachwissen:
        'Taster sind Schalter mit Rückstellfeder, sogenannte Schließer. Sie sind nur während der Betätigung geschlossen und eignen sich für kurze Signale.',
    }),
  // 12 Stromweg sortieren
  (rng) =>
    sortTask(rng, {
      key: 'lbw-kl-sort-stromweg',
      question:
        'In der Wechselschaltung stehen beide Umschalter so, dass die Lampe leuchtet. Ordne den Weg der technischen Stromrichtung, beginnend am Pluspol der Batterie.',
      inOrder: [
        'Pluspol der Batterie',
        'Umschalter S1',
        'Verbindungsdraht zwischen den Schaltern',
        'Umschalter S2',
        'Lampe',
        'Minuspol der Batterie',
      ],
      solution: 'Pluspol → S1 → Verbindungsdraht → S2 → Lampe → Minuspol',
      explanation:
        'Die technische Stromrichtung führt außerhalb der Quelle vom Pluspol zum Minuspol. Auf dem Weg durchläuft der Strom nacheinander die Schalter und die Lampe.',
      fachwissen:
        'Die technische Stromrichtung wurde festgelegt, bevor man die Elektronen kannte, und verläuft vom Pluspol zum Minuspol. Die Elektronen bewegen sich in Metallen tatsächlich in der Gegenrichtung.',
    }),
  // 13 Anker aus Eisen
  (rng) =>
    mc(rng, {
      key: 'lbw-kl-anker-eisen',
      question:
        'Der Anker einer elektrischen Klingel besteht aus Eisen. Warum würde ein Anker aus Kupfer nicht funktionieren?',
      correct: 'Kupfer wird vom Magnetfeld der Spule nicht angezogen, Eisen dagegen schon.',
      wrong: [
        'Kupfer ist zu schwer für die Feder.',
        'Kupfer leitet den Strom so gut, dass der Magnet nicht mehr wirkt.',
        'Kupfer ist zu weich, um gegen die Glocke zu schlagen.',
      ],
      explanation:
        'Ein Elektromagnet zieht nur ferromagnetische Stoffe an, zum Beispiel Eisen, Nickel oder Kobalt. Kupfer gehört nicht dazu.',
      fachwissen:
        'Ferromagnetische Stoffe wie Eisen werden von Magneten angezogen, andere Metalle wie Kupfer oder Aluminium nicht. Weicheisen im Anker und im Kern der Spule verstärkt das Magnetfeld des Elektromagneten.',
    }),
  // 14 Bauen: Klingel mit Taster
  (rng) => {
    const s = pick(rng, [
      {
        id: 'haustuer',
        q: 'Baue die Anlage für eine Haustür: Die Klingel K1 soll nur läuten, solange der Taster T1 gedrückt wird. Verwende die Batterie, den Taster T1 und die Klingel K1; die Lampe L2 wird nicht gebraucht.',
      },
      {
        id: 'gartentor',
        q: 'Am Gartentor soll ein Besucher die Klingel K1 im Haus läuten lassen können, aber nur, solange er den Taster T1 drückt. Baue den Stromkreis aus der Batterie, dem Taster T1 und der Klingel K1. Die Lampe L2 gehört nicht dazu.',
      },
    ])
    return {
      ...circuitBuildTask({
        question: s.q,
        ...swapPart(swapPart(SERIES_EXAMPLE, 'S1', { kind: 'button', id: 'T1', label: 'T1' }), 'L1', { kind: 'buzzer', id: 'K1', label: 'K1' }),
        requires: [
          { type: 'closedLoop', through: ['T1', 'K1'] },
          { type: 'series', a: 'T1', b: 'K1' },
          { type: 'switchControls', switch: 'T1', target: 'K1', only: true },
        ],
        solution: 'Batterie, Taster T1 und Klingel K1 liegen hintereinander in einem Stromkreis.',
        explanation:
          'Der Taster schließt den Stromkreis nur, solange man ihn drückt. Damit er die Klingel schaltet, muss er in Reihe mit ihr liegen; die Lampe L2 gehört nicht zur Klingelanlage.',
        dedupeKey: `lbw-kl-bau-taster-${s.id}`,
      }),
      fachwissen: {
        text: 'Ein Taster ist ein Schalter mit Rückstellfeder: Er schließt den Stromkreis nur, solange man ihn drückt. In Reihe mit der Klingel geschaltet, läutet sie genau so lange, wie der Taster gedrückt bleibt.',
      },
    }
  },
  // 15 Bauen: Wechselschaltung
  (rng) => {
    const s = pick(rng, [
      {
        id: 'schlafzimmer',
        q: 'Die Deckenlampe L1 im Schlafzimmer soll sowohl an der Tür (mit dem Umschalter U1) als auch am Bett (mit dem Umschalter U2) ein- und ausgeschaltet werden können, und zwar von jedem der beiden Orte unabhängig von der Stellung des anderen Schalters. Baue die Schaltung mit der Batterie, der Lampe L1 und den Umschaltern U1 und U2.',
      },
      {
        id: 'garten',
        q: 'Die Gartenlampe L1 soll sowohl im Haus (Umschalter U1) als auch am Gartentor (Umschalter U2) ein- und ausgeschaltet werden können, und zwar von jedem der beiden Orte unabhängig von der Stellung des anderen Schalters. Baue die Schaltung mit der Batterie, der Lampe L1 und den Umschaltern U1 und U2.',
      },
    ])
    return {
      ...circuitBuildTask({
        question: s.q,
        ...CHANGEOVER_EXAMPLE,
        requires: [
          { type: 'closedLoop', through: ['L1'] },
          { type: 'switchControls', switch: 'U1', target: 'L1' },
          { type: 'switchControls', switch: 'U2', target: 'L1' },
        ],
        solution:
          'Die beiden Umschalter sind durch zwei Drähte verbunden (obere mit oberen, untere mit unteren Kontakten); U1 liegt an der Batterie, U2 an der Lampe.',
        explanation:
          'Jeder Umschalter wählt einen von zwei Drähten. Die Lampe leuchtet, wenn beide Umschalter denselben Draht benutzen. Legt man einen von ihnen um, ist der Stromkreis offen; legt man ihn zurück oder den anderen um, ist er wieder geschlossen.',
        dedupeKey: `lbw-kl-bau-wechsel-${s.id}`,
      }),
      fachwissen: {
        text: 'Eine Wechselschaltung besteht aus zwei Umschaltern und zwei Verbindungsdrähten. Jeder Umschalter ändert den Zustand der Lampe, gleichgültig, wie der andere Schalter steht. So lässt sich eine Lampe von zwei Orten aus schalten.',
      },
    }
  },
)

/* ------------------------------------------------------------------ */
/* Vom Fliegen                                                          */
/* ------------------------------------------------------------------ */

const fliegenNeu: Topic['generate'] = mixedVariants(
  // 1 Segelflug Gleitstrecke
  () =>
    valueTask({
      question:
        'Ein Segelflugzeug kommt beim Gleiten auf je 1 m Höhenverlust 30 m weit voran (Gleitzahl 30). In 1 500 m Höhe klinkt es aus dem Schleppseil aus. Wie weit kann es in ruhiger Luft höchstens gleiten (in km)?',
      answerKind: 'integer',
      unit: 'km',
      value: 45,
      solution: 'Gleitstrecke 45 km',
      explanation: 'Strecke = Gleitzahl · Höhe = 30 · 1 500 m = 45 000 m = 45 km.',
      dedupeKey: 'lbw-fl-gleitstrecke',
      fachwissen: {
        text: 'Die Gleitzahl gibt an, wie viele Meter ein Flugzeug in Gleitflug pro Meter Höhenverlust vorankommt. Moderne Segelflugzeuge erreichen Gleitzahlen über 40 und kommen mit Aufwind noch deutlich weiter.',
      },
    }),
  // 2 Flugzeit
  () =>
    valueTask({
      question:
        'Ein Verkehrsflugzeug fliegt im Reiseflug gleichmäßig mit 840 km/h. Wie viele Minuten braucht es für 630 km?',
      answerKind: 'integer',
      unit: 'min',
      value: 45,
      solution: 'Flugzeit 45 min',
      explanation: 't = s / v = 630 km / (840 km/h) = 0,75 h = 45 min.',
      dedupeKey: 'lbw-fl-flugzeit',
      fachwissen: {
        text: 'Bei gleichförmiger Bewegung gilt v = s / t, umgestellt t = s / v. Im Reiseflug sind Schub und Luftwiderstand gleich groß, deshalb bleibt die Geschwindigkeit konstant.',
      },
    }),
  // 3 Auftrieb im Reiseflug
  () =>
    valueTask({
      question:
        'Ein Kleinflugzeug mit der Masse 800 kg fliegt in gleichbleibender Höhe mit konstanter Geschwindigkeit geradeaus. Wie groß ist die Auftriebskraft insgesamt (in N, g ≈ 10 N/kg)?',
      answerKind: 'integer',
      unit: 'N',
      value: 8000,
      solution: 'Auftrieb 8 000 N',
      explanation:
        'Die Höhe bleibt gleich, also ist die Summe der senkrechten Kräfte null: Auftrieb = Gewichtskraft = m · g = 800 kg · 10 N/kg = 8 000 N.',
      dedupeKey: 'lbw-fl-auftrieb-reise',
      fachwissen: {
        text: 'Fliegt ein Flugzeug gleichförmig in konstanter Höhe, stehen die Kräfte im Gleichgewicht: Auftrieb und Gewichtskraft sind gleich groß, Schub und Luftwiderstand ebenfalls. Nur wenn die Kräfte nicht gleich sind, ändert sich Höhe oder Geschwindigkeit.',
      },
    }),
  // 4 Start
  (rng) =>
    mc(rng, {
      key: 'lbw-fl-startlauf',
      question:
        'Ein Flugzeug rollt auf der Startbahn an und beschleunigt auf Abhebegeschwindigkeit. Was gilt in dieser Phase für die Kräfte in Flugrichtung?',
      correct: 'Die Schubkraft ist größer als der Luftwiderstand (und die Rollreibung).',
      wrong: [
        'Schub und Luftwiderstand sind gleich groß.',
        'Der Luftwiderstand ist größer als die Schubkraft.',
        'Der Auftrieb ist größer als die Schubkraft.',
      ],
      explanation:
        'Ein Körper wird nur beschleunigt, wenn die Kräfte in Bewegungsrichtung nicht im Gleichgewicht sind. Beim Startlauf überwiegt der Schub, solange die Geschwindigkeit wächst.',
      fachwissen:
        'Beschleunigung erfordert eine resultierende Kraft in Bewegungsrichtung. Mit wachsender Geschwindigkeit steigt der Luftwiderstand, bis sich Schub und Widerstand im Reiseflug ausgleichen.',
    }),
  // 5 Fallschirm
  (rng) =>
    mc(rng, {
      key: 'lbw-fl-fallschirm',
      question:
        'Ein Fallschirmspringer sinkt nach dem Öffnen des Schirms mit gleichbleibender Geschwindigkeit nach unten. Was gilt für die Kräfte?',
      correct: 'Der Luftwiderstand ist so groß wie die Gewichtskraft und wirkt ihr entgegen.',
      wrong: [
        'Die Gewichtskraft ist verschwunden, weil der Schirm den Fall bremst.',
        'Der Luftwiderstand ist größer als die Gewichtskraft.',
        'Der Luftwiderstand ist null, weil sich der Springer gleichmäßig bewegt.',
      ],
      explanation:
        'Bei konstanter Geschwindigkeit sind die Kräfte im Gleichgewicht. Nach unten wirkt die Gewichtskraft, nach oben der gleich große Luftwiderstand des Schirms.',
      fachwissen:
        'Mit zunehmender Fallgeschwindigkeit wächst der Luftwiderstand, bis er die Gewichtskraft ausgleicht. Dann fällt der Körper mit konstanter Geschwindigkeit weiter, die man Sinkgeschwindigkeit nennt.',
    }),
  // 6 Gemeinsamkeiten Vogel/Flugzeug
  () =>
    multi({
      key: 'lbw-fl-multi-vogel',
      question: 'Was haben ein segelnder Vogel und ein Flugzeug physikalisch gemeinsam?',
      choices: [
        'Ihre Flügel erzeugen dynamischen Auftrieb, wenn sie von Luft angeströmt werden.',
        'Der Auftrieb muss mindestens die Gewichtskraft ausgleichen, damit sie nicht sinken.',
        'Der Luftwiderstand wirkt der Vorwärtsbewegung entgegen.',
        'Beide fliegen, weil sie als Ganzes leichter als Luft sind.',
        'Der Flügelschlag verringert die Erdanziehung.',
      ],
      correct: [
        'Ihre Flügel erzeugen dynamischen Auftrieb, wenn sie von Luft angeströmt werden.',
        'Der Auftrieb muss mindestens die Gewichtskraft ausgleichen, damit sie nicht sinken.',
        'Der Luftwiderstand wirkt der Vorwärtsbewegung entgegen.',
      ],
      solution: 'Dynamischer Auftrieb, Ausgleich der Gewichtskraft und Luftwiderstand.',
      explanation:
        'Vögel und Flugzeuge sind schwerer als Luft. Sie fliegen, weil ihre Flügel bei Anströmung nach oben gerichtete Kräfte erzeugen. Die Erdanziehung bleibt unverändert.',
      fachwissen:
        'Flugzeug und Vogel brauchen Anströmung, um Auftrieb zu erzeugen. Beim Gleitflug liefert die Bewegung nach vorn unten die Anströmung, beim Schlagflug die Bewegung der Flügel.',
    }),
  // 7 Thermik
  (rng) =>
    mc(rng, {
      key: 'lbw-fl-thermik',
      question:
        'Segelflieger kreisen über sonnenbeschienenen Feldern und gewinnen dabei Höhe, obwohl sie keinen Motor haben. Wie ist das möglich?',
      correct:
        'Erwärmte Luft steigt als Aufwind (Thermik) auf; das Flugzeug sinkt relativ zur Luft, wird aber mit der Luft nach oben getragen.',
      wrong: [
        'In der Thermik nimmt die Gewichtskraft des Flugzeugs ab.',
        'Die Wolken ziehen das Flugzeug mit ihrer Anziehungskraft nach oben.',
        'Der Propeller eines Segelflugzeugs läuft von selbst durch den Wind.',
      ],
      explanation:
        'Das Flugzeug sinkt im Gleitflug ständig gegenüber der umgebenden Luft. Steigt die Luft schneller, als das Flugzeug sinkt, gewinnt es insgesamt an Höhe.',
      fachwissen:
        'Warme Luft hat eine geringere Dichte als kalte und steigt auf. Segelflieger nutzen solche Aufwinde über Feldern, Hängen oder bei Wolkenbildung, um ohne Antrieb Höhe zu gewinnen.',
    }),
  // 8 Flugobjekte
  (rng) =>
    pairs(
      rng,
      {
        key: 'lbw-fl-pair-flugobjekte',
        question: 'Woher kommt bei den Flugobjekten jeweils die nötige Anströmung der Flächen?',
        pairs: [
          ['Papierflieger', 'vom Wurfschwung der Hand, danach aus dem Gleiten'],
          ['Drachen', 'vom Wind, während die Schnur den Drachen festhält'],
          ['Hubschrauber', 'von den Rotorblättern, die wie rotierende Tragflächen durch die Luft laufen'],
          ['Propellerflugzeug', 'vom Propeller, der Luft nach hinten beschleunigt und das Flugzeug vorantreibt'],
          ['Segelflugzeug', 'vom Gleiten nach vorn unten, unterstützt von Aufwind'],
        ],
        solution:
          'Papierflieger: Wurf · Drachen: Wind · Hubschrauber: Rotorblätter · Propellerflugzeug: Propeller · Segelflugzeug: Gleiten',
        explanation:
          'Damit eine Fläche Auftrieb erzeugt, muss Luft an ihr vorbeiströmen. Je nach Flugobjekt entsteht diese Strömung auf andere Weise.',
        fachwissen:
          'Dynamischer Auftrieb entsteht nur bei Relativbewegung zwischen Fläche und Luft. Ob sich die Fläche bewegt oder die Luft, ist dafür gleichgültig.',
      },
      'pair',
    ),
  // 9 Flugsituationen
  (rng) =>
    pairs(
      rng,
      {
        key: 'lbw-fl-cause-flugsituation',
        question: 'Was geschieht in der jeweiligen Flugsituation?',
        pairs: [
          ['Die Fluggeschwindigkeit sinkt stark, ohne dass der Pilot die Flugzeugnase hebt', 'Der Auftrieb nimmt ab und das Flugzeug sinkt'],
          ['Das Flugzeug wird mit mehr Fracht beladen', 'Für den Reiseflug ist mehr Auftrieb nötig, die Mindestgeschwindigkeit steigt'],
          ['Der Pilot nimmt im Reiseflug den Schub zurück', 'Der Luftwiderstand überwiegt und das Flugzeug wird langsamer'],
          ['Ein Flugzeug startet gegen den Wind', 'Die Luft strömt schon im Stand an den Flügeln vorbei, es hebt früher ab'],
        ],
        solution:
          'langsamer: Absinken · mehr Fracht: größere Mindestgeschwindigkeit · weniger Schub: langsamer · Gegenwind: früheres Abheben',
        explanation:
          'Der Auftrieb hängt von der Anströmung der Flügel ab. Je größer die Gewichtskraft, desto größer muss der Auftrieb sein; ändert sich der Schub, verschiebt sich das Gleichgewicht mit dem Luftwiderstand.',
        fachwissen:
          'Auftrieb braucht Luft, die schnell genug an den Flügeln vorbeiströmt. Bei Gegenwind kommt ein Teil dieser Strömung vom Wind, deshalb genügt eine kleinere Geschwindigkeit über dem Boden zum Abheben.',
      },
      'cause',
    ),
  // 10 Flugphasen
  (rng) =>
    sortTask(rng, {
      key: 'lbw-fl-sort-flugphasen',
      question: 'Ordne die Phasen eines Linienfluges in der zeitlichen Reihenfolge.',
      inOrder: ['Startlauf auf der Bahn', 'Steigflug', 'Reiseflug', 'Sinkflug', 'Landung und Ausrollen'],
      solution: 'Startlauf → Steigflug → Reiseflug → Sinkflug → Landung',
      explanation:
        'Zuerst beschleunigt das Flugzeug am Boden, hebt ab und steigt, fliegt dann gleichförmig in Reiseflughöhe und sinkt am Ziel zur Landung.',
      fachwissen:
        'Jede Flugphase hat eine andere Kräftebilanz. Im Steigflug muss das Flugzeug zusätzlich Höhe gewinnen, im Reiseflug sind Schub und Luftwiderstand im Gleichgewicht.',
    }),
  // 11 Reiseflughöhe
  (rng) =>
    mc(rng, {
      key: 'lbw-fl-reiseflughoehe',
      question:
        'Verkehrsflugzeuge fliegen meist in etwa 10 km Höhe. Was spricht physikalisch für diese große Höhe?',
      correct: 'Die Luft ist dort dünner, daher ist der Luftwiderstand kleiner und man braucht weniger Treibstoff.',
      wrong: [
        'Dort oben ist die Gewichtskraft des Flugzeugs null.',
        'Dort oben gibt es keine Luft, sodass die Flügel keinen Auftrieb brauchen.',
        'Je höher, desto größer ist der Auftrieb bei gleicher Geschwindigkeit.',
      ],
      explanation:
        'Mit der Höhe nimmt die Dichte der Luft ab. Der Luftwiderstand sinkt, das Flugzeug muss aber schneller fliegen, um genug Auftrieb zu erzeugen. Insgesamt wird der Flug sparsamer.',
      fachwissen:
        'Die Luftdichte nimmt mit der Höhe ab; in 10 km beträgt sie nur etwa ein Drittel des Wertes am Boden. Auftrieb und Luftwiderstand sind beide von der Dichte der Luft abhängig.',
    }),
  // 12 Papierflieger Gleitzahl
  () =>
    valueTask({
      question:
        'Ein Papierflieger wird in 1,5 m Höhe gestartet und landet nach einem Gleitflug 6,0 m weiter vorn auf dem Boden. Wie groß ist seine Gleitzahl (Strecke pro Meter Höhenverlust)?',
      answerKind: 'integer',
      value: 4,
      solution: 'Gleitzahl 4',
      explanation: 'Gleitzahl = Strecke / Höhe = 6,0 m / 1,5 m = 4.',
      dedupeKey: 'lbw-fl-papierflieger-gleitzahl',
      fachwissen: {
        text: 'Je größer die Gleitzahl, desto weniger Höhe verliert ein Gleiter pro Meter Flugstrecke. Gute Papierflieger erreichen Werte von etwa 5 bis 10, Segelflugzeuge über 40.',
      },
    }),
  // 13 Luftwiderstand
  () =>
    multi({
      key: 'lbw-fl-multi-widerstand',
      question: 'Welche Maßnahmen verringern den Luftwiderstand eines Flugzeugs?',
      choices: [
        'Fahrwerk nach dem Start einziehen',
        'stromlinienförmigen Rumpf bauen',
        'glatte Oberfläche ohne Vorsprünge',
        'Landeklappen im Reiseflug ausgefahren lassen',
        'große Gepäckbox außen am Rumpf anbringen',
      ],
      correct: [
        'Fahrwerk nach dem Start einziehen',
        'stromlinienförmigen Rumpf bauen',
        'glatte Oberfläche ohne Vorsprünge',
      ],
      solution: 'Fahrwerk einziehen, Stromlinienform, glatte Oberfläche.',
      explanation:
        'Vorsprünge, ausgefahrene Klappen und Anbauten stören die Strömung und erhöhen den Luftwiderstand. Stromlinienform und glatte Flächen vermindern ihn.',
      fachwissen:
        'Der Luftwiderstand hängt von der Form des Körpers, der Fläche und der Geschwindigkeit ab. Ein stromlinienförmiger Körper lässt die Luft ohne große Wirbel um sich herum strömen.',
    }),
)

/* ------------------------------------------------------------------ */
/* Dynamischer Auftrieb                                                 */
/* ------------------------------------------------------------------ */

const auftriebDynNeu: Topic['generate'] = mixedVariants(
  // 1 Papierstreifen
  (rng) =>
    mc(rng, {
      key: 'lbw-ad-papierstreifen',
      question:
        'Du hältst einen schmalen Papierstreifen an die Unterlippe und bläst waagerecht über seine Oberseite hinweg. Der Streifen hebt sich. Wie ist das zu erklären?',
      correct: 'Über dem Streifen strömt die Luft schnell, dort ist der Druck kleiner als darunter. Der Überdruck von unten hebt ihn an.',
      wrong: [
        'Der warme Atem ist leichter als die Luft und trägt den Streifen.',
        'Der Atem drückt den Streifen von oben nach unten und zieht ihn dadurch hoch.',
        'Das Papier wird durch die Bewegung leichter.',
      ],
      explanation:
        'Schnelle Strömung bedeutet geringeren Druck. Auf der Unterseite herrscht der normale Luftdruck, der größer ist als der Druck oben. Die Kraft zeigt zum geringeren Druck.',
      fachwissen:
        'Wo Luft schneller strömt, ist der Druck geringer als in ruhender Luft. Dieser Zusammenhang erklärt, warum sich der Papierstreifen und auch die Tragfläche eines Flugzeugs zur Seite der schnelleren Strömung bewegen.',
    }),
  // 2 Zwei Blätter
  (rng) =>
    mc(rng, {
      key: 'lbw-ad-zwei-blaetter',
      question:
        'Zwei Blätter Papier hängen im Abstand von wenigen Zentimetern nebeneinander herab. Du bläst kräftig durch den Spalt zwischen ihnen. Was beobachtest du?',
      correct: 'Die Blätter bewegen sich aufeinander zu, weil zwischen ihnen der Druck sinkt.',
      wrong: [
        'Die Blätter werden auseinandergeblasen.',
        'Die Blätter bleiben unverändert hängen.',
        'Die Blätter schwingen nach oben, weil die Luft sie trägt.',
      ],
      explanation:
        'Zwischen den Blättern strömt Luft schnell, der Druck ist dort kleiner als der Druck auf den Außenseiten. Der höhere Außendruck drückt die Blätter zusammen.',
      fachwissen:
        'Dieselbe Druckdifferenz wirkt auch an Zügen und Schiffen, die dicht aneinander vorbeifahren: Sie ziehen sich an. Der Druckunterschied ist die Ursache vieler Strömungskräfte.',
    }),
  // 3 Anstellwinkel im Landeanflug
  (rng) =>
    mc(rng, {
      key: 'lbw-ad-anstellwinkel-landung',
      question:
        'Im Landeanflug fliegt ein Flugzeug langsamer als im Reiseflug. Der Pilot hebt die Nase etwas an und vergrößert so den Anstellwinkel der Tragflächen. Wozu dient das?',
      correct: 'Die Flügel lenken die Luft stärker nach unten ab, sodass trotz geringer Geschwindigkeit genügend Auftrieb entsteht.',
      wrong: [
        'Die Gewichtskraft des Flugzeugs wird dadurch kleiner.',
        'Der Luftwiderstand sinkt dadurch auf null.',
        'Die Flügel werden dadurch größer.',
      ],
      explanation:
        'Der Auftrieb hängt von Geschwindigkeit und Anstellwinkel ab. Ein größerer Anstellwinkel gleicht einen Teil der geringeren Geschwindigkeit aus, solange die Strömung nicht abreißt.',
      fachwissen:
        'Der Anstellwinkel ist der Winkel zwischen Flügelsehne und Anströmrichtung. Bis zu einem Grenzwinkel wächst der Auftrieb mit dem Anstellwinkel; darüber bricht er ein.',
    }),
  // 4 Strömungsabriss
  (rng) =>
    mc(rng, {
      key: 'lbw-ad-stroemungsabriss',
      question: 'Was versteht man unter einem Strömungsabriss an der Tragfläche?',
      correct: 'Bei zu großem Anstellwinkel löst sich die Strömung von der Flügeloberseite ab und der Auftrieb bricht stark ein.',
      wrong: [
        'Die Luft strömt oben und unten plötzlich gleich schnell, daher steigt der Auftrieb.',
        'Der Motor fällt aus und der Propeller steht still.',
        'Die Luft strömt von der Flügelspitze zur Wurzel.',
      ],
      explanation:
        'Wird der Anstellwinkel zu groß, kann die Luft der Oberseite nicht mehr folgen und löst sich ab. Es bilden sich Wirbel, der Unterdruck oben geht verloren und der Auftrieb fällt stark ab.',
      fachwissen:
        'Der Strömungsabriss ist eine der gefährlichsten Situationen im Flug, weil das Flugzeug plötzlich viel Auftrieb verliert. Piloten vermeiden ihn, indem sie Geschwindigkeit und Anstellwinkel überwachen.',
    }),
  // 5 Flacher Papierflieger
  (rng) =>
    mc(rng, {
      key: 'lbw-ad-flacher-flieger',
      question:
        'Ein Papierflieger hat vollkommen flache Flügel ohne Wölbung und fliegt trotzdem. Wodurch entsteht sein Auftrieb?',
      correct: 'Die Flügel stehen leicht schräg zur Strömung (Anstellwinkel) und lenken die Luft nach unten ab; die Gegenkraft hebt den Flieger.',
      wrong: [
        'Flache Flügel erzeugen keinen Auftrieb, der Papierflieger fliegt nur durch den Wurf.',
        'Das Papier ist leichter als Luft.',
        'Die Luft strömt unter den flachen Flügeln schneller als darüber.',
      ],
      explanation:
        'Wird die Luft nach unten abgelenkt, wirkt auf die Fläche eine Gegenkraft nach oben. Das gilt auch für ebene Flächen, solange sie schräg angeströmt werden.',
      fachwissen:
        'Auftrieb entsteht auch ohne gewölbtes Profil, wenn eine Fläche schräg angeströmt wird. Gewölbte Profile erzeugen bei gleichem Winkel mehr Auftrieb und weniger Luftwiderstand.',
    }),
  // 6 Windkanal: Kraftmesser ablesen
  (rng) => {
    const s = pick(rng, [
      {
        id: 'modell',
        q: 'Ein Tragflächenmodell mit der Gewichtskraft 4,0 N hängt an einem Kraftmesser (Messbereich 0 bis 5 N). Ein Ventilator bläst waagerecht auf die Fläche, bis das Modell ruhig in der Luft hängt. Lies die Kraft ab, die der Kraftmesser jetzt anzeigt.',
        max: 5, major: 1, minor: 0.2, value: 2.6,
        expl: 'Der Zeiger steht bei 2,6 N. Ohne Strömung zeigte der Kraftmesser 4,0 N. Der Unterschied von 4,0 N − 2,6 N = 1,4 N ist die Auftriebskraft, die nach oben am Modell zieht.',
      },
      {
        id: 'balsa',
        q: 'Ein Flügelmodell aus Balsaholz mit der Gewichtskraft 2,0 N hängt in einem Windkanal an einem Kraftmesser (Messbereich 0 bis 3 N). Die Luft strömt waagerecht an der Fläche vorbei. Lies die angezeigte Kraft ab.',
        max: 3, major: 1, minor: 0.1, value: 1.3,
        expl: 'Der Zeiger steht bei 1,3 N. Ohne Strömung wären es 2,0 N gewesen. Der Unterschied von 0,7 N ist die Auftriebskraft des Modells.',
      },
    ])
    return {
      ...meterReadTask({
        question: s.q,
        instrument: 'kraftmesser',
        mode: 'read',
        min: 0,
        max: s.max,
        majorStep: s.major,
        minorStep: s.minor,
        unit: 'N',
        value: s.value,
        range: `Messbereich 0 … ${s.max} N`,
        solution: `${String(s.value).replace('.', ',')} N`,
        explanation: s.expl,
        dedupeKey: `lbw-ad-kraftmesser-lesen-${s.id}`,
      }),
      fachwissen: {
        text: 'Im Windkanal hängt das Modell an einem Kraftmesser: Die Anzeige ist kleiner als ohne Strömung, weil die Auftriebskraft der Gewichtskraft entgegenwirkt. Die Differenz der beiden Anzeigen ist die Auftriebskraft.',
      },
    }
  },
  // 6b Windkanal: Kraftmesser einstellen
  (rng) => {
    const s = pick(rng, [
      {
        id: 'ein',
        q: 'Ein Tragflächenmodell mit der Gewichtskraft 3,0 N hängt an einem Kraftmesser (Messbereich 0 bis 5 N). Der Ventilator erzeugt eine Auftriebskraft von 1,2 N. Stelle den Zeiger auf die Kraft, die der Kraftmesser dann anzeigt.',
        max: 5, major: 1, minor: 0.2, value: 1.8,
        expl: 'Die Auftriebskraft wirkt der Gewichtskraft entgegen: Anzeige = 3,0 N − 1,2 N = 1,8 N. Der Zeiger gehört auf 1,8 N.',
      },
      {
        id: 'stark',
        q: 'Ein Flügelmodell mit der Gewichtskraft 2,5 N hängt an einem Kraftmesser (Messbereich 0 bis 3 N). Bei kräftigem Wind erzeugt es eine Auftriebskraft von 1,6 N. Stelle den Zeiger auf die Kraft, die der Kraftmesser dann anzeigt.',
        max: 3, major: 1, minor: 0.1, value: 0.9,
        expl: 'Anzeige = Gewichtskraft − Auftriebskraft = 2,5 N − 1,6 N = 0,9 N. Der Zeiger gehört auf 0,9 N.',
      },
    ])
    return {
      ...meterReadTask({
        question: s.q,
        instrument: 'kraftmesser',
        mode: 'set',
        min: 0,
        max: s.max,
        majorStep: s.major,
        minorStep: s.minor,
        unit: 'N',
        value: s.value,
        range: `Messbereich 0 … ${s.max} N`,
        solution: `Zeiger bei ${String(s.value).replace('.', ',')} N`,
        explanation: s.expl,
        dedupeKey: `lbw-ad-kraftmesser-stellen-${s.id}`,
      }),
      fachwissen: {
        text: 'Hängt ein Modell in einem Luftstrom an einem Kraftmesser, ergibt sich die Anzeige aus der Gewichtskraft abzüglich der Auftriebskraft. Je größer der Auftrieb, desto kleiner ist die Anzeige.',
      },
    }
  },
  // 7 Entstehung sortieren
  (rng) =>
    sortTask(rng, {
      key: 'lbw-ad-sort-entstehung',
      question: 'Ordne die Schritte, wie an einer Tragfläche Auftrieb entsteht.',
      inOrder: [
        'Luft strömt gegen die Tragfläche.',
        'Wölbung und Anstellwinkel lenken die Strömung, die Luft über der Oberseite wird schneller.',
        'Über der Tragfläche sinkt der Druck unter den Druck auf der Unterseite.',
        'Der Druckunterschied wirkt als Kraft nach oben: der Auftrieb.',
      ],
      solution: 'Anströmung → schnellere Strömung oben → Unterdruck oben → Auftrieb',
      explanation:
        'Aus der Anströmung folgt die schnellere Strömung über der Oberseite, daraus ein Druckunterschied und daraus die Auftriebskraft.',
      fachwissen:
        'Auftrieb ist eine Folge der Druckverteilung rund um das Profil. Die Summe aller Druckkräfte auf Ober- und Unterseite ergibt die Auftriebskraft.',
    }),
  // 8 Einflussgrößen
  () =>
    multi({
      key: 'lbw-ad-multi-einfluss',
      question: 'Welche Größen beeinflussen den dynamischen Auftrieb einer Tragfläche?',
      choices: [
        'Geschwindigkeit der Anströmung',
        'Größe der Tragfläche',
        'Anstellwinkel',
        'Dichte der Luft',
        'Lackierung der Tragfläche',
        'Leistung des Triebwerks allein',
      ],
      correct: ['Geschwindigkeit der Anströmung', 'Größe der Tragfläche', 'Anstellwinkel', 'Dichte der Luft'],
      solution: 'Anströmgeschwindigkeit, Flügelfläche, Anstellwinkel und Luftdichte.',
      explanation:
        'Mehr Fläche, höhere Geschwindigkeit, dichtere Luft und ein passender Anstellwinkel vergrößern den Auftrieb. Lackierung und Triebwerksleistung wirken sich nicht direkt auf ihn aus.',
      fachwissen:
        'Der Auftrieb wächst mit der Flügelfläche, mit der Luftdichte und mit der Anströmgeschwindigkeit. Das Triebwerk liefert nur den Schub, der die nötige Geschwindigkeit hält.',
    }),
  // 9 Hilfsmittel
  (rng) =>
    pairs(
      rng,
      {
        key: 'lbw-ad-pair-klappen',
        question: 'Welche Wirkung haben die beweglichen Teile am Flugzeug?',
        pairs: [
          ['Landeklappe (ausgefahren)', 'vergrößert Fläche und Wölbung, mehr Auftrieb bei langsamem Flug'],
          ['Querruder an den Tragflächen', 'mehr Auftrieb an einer Tragfläche und weniger an der anderen, das Flugzeug neigt sich zur Seite'],
          ['Höhenruder am Heck', 'lenkt die Luft nach oben oder unten ab, die Nase hebt oder senkt sich'],
          ['Seitenruder am Heck', 'lenkt das Flugzeug nach links oder rechts'],
        ],
        solution:
          'Landeklappe: mehr Auftrieb bei langsamem Flug · Querruder: Schräglage · Höhenruder: Nase hoch oder runter · Seitenruder: links oder rechts',
        explanation:
          'Jedes Teil ändert die Strömung und damit die Kräfte am Flugzeug. Die Landeklappe verändert den Auftrieb der Tragfläche, die drei Ruder steuern die Lage des Flugzeugs.',
        fachwissen:
          'Bewegliche Flügel- und Heckteile steuern das Flugzeug: Sie lenken die Luftströmung ab und verändern so die Kräfte an dieser Stelle. Mit ausgefahrenen Landeklappen lässt sich dasselbe Flugzeug bei Start und Landung langsamer fliegen.',
      },
      'pair',
    ),
  // 10 Ursache → Wirkung
  (rng) =>
    pairs(
      rng,
      {
        key: 'lbw-ad-cause-aenderungen',
        question: 'Wie ändert sich der Auftrieb bei der jeweiligen Änderung?',
        pairs: [
          ['Der Anstellwinkel wird zu groß', 'Strömungsabriss, der Auftrieb bricht ein'],
          ['Die Anströmgeschwindigkeit wird größer', 'Der Auftrieb nimmt zu, auch bei gleicher Fläche'],
          ['Das Flugzeug fliegt in dünnerer Luft in großer Höhe', 'Bei gleicher Geschwindigkeit ist der Auftrieb kleiner'],
          ['Die Tragfläche wird bei gleichem Profil größer', 'Mehr Fläche wird angeströmt, der Auftrieb nimmt zu'],
        ],
        solution:
          'zu großer Winkel: Abriss · mehr Tempo: mehr Auftrieb · dünne Luft: weniger Auftrieb · größere Fläche: mehr Auftrieb',
        explanation:
          'Der Auftrieb wächst mit Fläche, Luftdichte und Anströmgeschwindigkeit; über dem Grenzwinkel bricht er ein.',
        fachwissen:
          'Aus den Einflussgrößen lässt sich erklären, warum Flugzeuge bei dünner Luft schneller fliegen müssen und warum Start und Landung bei hoher Beladung längere Bahnen brauchen. Jede dieser Folgen lässt sich aus der Abhängigkeit des Auftriebs von Fläche, Dichte und Geschwindigkeit ableiten.',
      },
      'cause',
    ),
  // 11 Richtung des Auftriebs
  (rng) =>
    mc(rng, {
      key: 'lbw-ad-richtung',
      question: 'In welcher Richtung wirkt der dynamische Auftrieb im Verhältnis zur Anströmrichtung der Luft?',
      correct: 'senkrecht (quer) zur Anströmrichtung; der Luftwiderstand wirkt dagegen parallel zu ihr',
      wrong: [
        'immer genau in Anströmrichtung',
        'immer entgegen der Anströmrichtung',
        'immer senkrecht zur Erdoberfläche, unabhängig von der Anströmung',
      ],
      explanation:
        'Man zerlegt die Luftkraft auf die Tragfläche in zwei Teile: Der Teil quer zur Anströmung heißt Auftrieb, der Teil in Strömungsrichtung Luftwiderstand.',
      fachwissen:
        'Auftrieb und Luftwiderstand sind die beiden Komponenten der gesamten Luftkraft auf den Flügel. Im Gleitflug ist die Anströmung gegen die Waagerechte geneigt, der Auftrieb steht aber immer senkrecht zur Anströmung.',
    }),
  // 12 Statischer vs dynamischer Auftrieb
  (rng) =>
    mc(rng, {
      key: 'lbw-ad-statisch-dynamisch',
      question:
        'Ein Ballon schwebt ohne Fahrt in der Luft, ein Flugzeug muss dagegen schnell vorwärts fliegen. Worin liegt der Unterschied?',
      correct: 'Der Ballon wird statisch getragen, weil er als Ganzes leichter ist als die verdrängte Luft; der dynamische Auftrieb am Flügel entsteht nur durch Strömung.',
      wrong: [
        'Der Ballon erzeugt dynamischen Auftrieb durch seine Hülle.',
        'Das Flugzeug erzeugt statischen Auftrieb durch seine Triebwerke.',
        'Beide Auftriebsarten entstehen aus demselben Druckunterschied durch Strömung.',
      ],
      explanation:
        'Statischer Auftrieb hängt von der Dichte ab und wirkt auch bei Ruhe. Dynamischer Auftrieb braucht Strömung. Bleibt die Strömung am Flügel aus, entsteht keiner mehr.',
      fachwissen:
        'Beim statischen Auftrieb trägt der Druckunterschied in ruhender Luft, wenn der Körper weniger Masse hat als die verdrängte Luft. Beim dynamischen Auftrieb entsteht die Kraft durch die Strömung um den Körper.',
    }),
  // 13 Kraftmesser vor Ventilator
  (rng) =>
    mc(rng, {
      key: 'lbw-ad-kraftmesser-modell',
      question:
        'Ein Tragflächenmodell hängt an einem Kraftmesser vor einem Ventilator, der waagerecht anbläst. Bei eingeschaltetem Ventilator zeigt der Kraftmesser weniger an als bei ausgeschaltetem. Wie erklärst du das?',
      correct: 'Der Luftstrom erzeugt am Modell eine Auftriebskraft nach oben, die einen Teil der Gewichtskraft ausgleicht.',
      wrong: [
        'Der Ventilator macht das Modell leichter, seine Masse nimmt ab.',
        'Der Luftstrom drückt das Modell von oben auf den Haken.',
        'Der Kraftmesser misst nur die Kraft des Windes, nicht die Gewichtskraft.',
      ],
      explanation:
        'Die Gewichtskraft bleibt gleich. Die Auftriebskraft zeigt nach oben und verringert die Zugkraft, die der Kraftmesser aufnehmen muss.',
      fachwissen:
        'Windkanalversuche messen Auftrieb und Widerstand an Modellen mit Kraftmessern. Die Differenz der Anzeigen mit und ohne Strömung ist die Auftriebskraft.',
    }),
  // 14 Balkendiagramm Windkanalversuch
  () => ({
    ...barChartTask({
      question:
        'Ein Tragflächenmodell mit der Gewichtskraft 8 N hängt im Windkanal an einem Kraftmesser. Bei ausgeschaltetem Gebläse und den Gebläsestufen 1, 2 und 3 zeigt der Kraftmesser nacheinander 8 N, 7 N, 5 N und 3 N an. Trage im Säulendiagramm die Auftriebskraft ein, die das Modell bei jeder Stufe erzeugt.',
      categories: ['Stufe 0', 'Stufe 1', 'Stufe 2', 'Stufe 3'],
      data: [0, 1, 3, 5],
      yMax: 6,
      step: 1,
      yLabel: 'Auftrieb in N',
      solution: '0 N, 1 N, 3 N, 5 N',
      explanation:
        'Die Auftriebskraft ist der Unterschied zur Anzeige ohne Strömung: 8 N − 8 N = 0 N, 8 N − 7 N = 1 N, 8 N − 5 N = 3 N und 8 N − 3 N = 5 N. Je stärker das Gebläse, desto größer der Auftrieb.',
      instruction: 'Ziehe jede Säule auf die richtige Höhe.',
      dedupeKey: 'lbw-ad-balken-windkanal',
    }),
    fachwissen: {
      text: 'Die Anzeige des Kraftmessers sinkt, wenn das Modell Auftrieb erfährt: Auftrieb = Gewichtskraft − Anzeige. Mit stärkerer Anströmung nimmt der Auftrieb zu, das Diagramm zeigt deshalb wachsende Säulen.',
    },
  }),
)

export const PHYSIK_K7_LBW_NEU_GENERATORS: Record<string, Topic['generate']> = {
  'ph-k7-lbw-kraftwandler__neu': kraftwandlerNeu,
  'ph-k7-lbw-hebel__neu': hebelNeu,
  'ph-k7-lbw-flasche__neu': flascheNeu,
  'ph-k7-lbw-schaltungen__neu': schaltungenNeu,
  'ph-k7-lbw-klingel__neu': klingelNeu,
  'ph-k7-lbw-fliegen__neu': fliegenNeu,
  'ph-k7-lbw-auftrieb-dyn__neu': auftriebDynNeu,
}

