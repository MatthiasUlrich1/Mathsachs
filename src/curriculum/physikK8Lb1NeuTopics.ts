/**
 * Physik Gymnasium Sachsen, Klasse 8, Lernbereich 1: Mechanik der Flüssigkeiten und Gase.
 * Neu-Aufgabenbanken für bisher leere Themen (händisch formuliert; neu: true / released: false,
 * nur für Prüfer und Entwickler sichtbar).
 *
 * Diese Datei liefert Generatoren für alle IDs in PHYSIK_K8_LB1_NEU_TOPIC_IDS:
 *
 *   - ph-k8-lb1-druck  Druck p = F/A
 *   - ph-k8-lb1-hydraulik  Hydraulik und Pascal’sches Prinzip
 *   - ph-k8-lb1-schweredruck  Schweredruck in Flüssigkeiten
 *   - ph-k8-lb1-auftrieb  Statischer Auftrieb
 *   - ph-k8-lb1-schwimmen  Sinken, Schweben, Schwimmen
 *   - ph-k8-lb1-luftdruck  Luftdruck
 *   - ph-k8-lb1-gasdruck  Druck in Gasen
 *
 * Regeln (docs/PHYSIK-GYM-AUSBAU-PLAN.md, physik-agent-regeln):
 * - Alles bleibt neu: true / released: false; freigegebene Generatoren (physik8.ts) werden
 *   nicht angefasst. HAND_WRITTEN (physik8.ts) gewinnt bei Überschneidung.
 * - Jede Aufgabe hat einen eigenen dedupeKey (Präfix k8lb1-), mindestens 10 unique Aufgaben je
 *   Thema, disjunkt zu den Geschwister-Themen (auch dem handgeschriebenen ph-k8-lb1-fluide:
 *   dort nur p = F/A mit glatten Zahlen, qualitativ Tiefe/Druck, Auftrieb durch verdrängte Flüssigkeit).
 * Prüfen: npx vitest run physikNeuQuality -t "K8 LB1"
 *
 * Konventionen (physik8.ts rechnet nirgends mit g; wie die freigegebenen Generatoren in physik7.ts):
 * - Ortsfaktor g ≈ 10 N/kg, in jeder Rechenaufgabe in der Frage genannt.
 * - Wasser 1,0 g/cm³ = 1000 kg/m³; weitere Dichten (Lehrbuchwerte, 20 °C): Salzwasser (Meer) 1,03 g/cm³,
 *   Alkohol 0,80 g/cm³, Benzin 0,70 g/cm³, Speiseöl 0,92 g/cm³, Quecksilber 13,6 g/cm³, Eis 0,92 g/cm³,
 *   Aluminium 2,7 g/cm³, Eisen 7,9 g/cm³, Luft 1,3 kg/m³.
 * - Normaldruck der Luft 1013 hPa; zum Rechnen meist 1000 hPa = 100 000 Pa = 10 N/cm² = 1 bar
 *   (1 hPa = 100 Pa, 1 N/cm² = 10 000 Pa).
 * - Schweredruck wird ohne Luftdruck betrachtet, solange die Aufgabe nichts anderes sagt.
 * - Gasdruck (K8-Niveau): Boyle-Mariotte nur mit glatten Verhältnissen (halbieren, verdoppeln, Drittel, Vielfache)
 *   und gleichbleibender Temperatur; Teilchenmodell qualitativ; Überdruck nur als einfache Summe/Differenz mit
 *   p_Luft ≈ 1 bar (1 bar = 10 N/cm² = 1 000 hPa). Fachwissen-Texte nennen nie die Antwort der Aufgabe.
 * Quellen für die Größenordnungen: Lehrbuchwerte (Dichtetabellen, Luftdruck, Torricelli-Versuch), LEIFIphysik
 * (Druck, Schweredruck, Auftrieb, Luftdruck) als fachliches Vorbild; alle Aufgaben selbst formuliert.
 */
import type { Rng } from '../lib/rng'
import { pick } from '../lib/rng'
import { classifySlotsTask } from './biologieHelpers'
import { meterReadTask } from './measureTaskHelpers'
import {
  barChartTask,
  causeEffectTask,
  choicePickTask,
  coordinateClickTask,
  coordinateDrawTask,
  dragDropSortTask,
  mixedVariants,
  multiSelectTask,
  numberLineTask,
  pairMatchTask,
  valueTask,
} from './taskHelpers'
import { emptyCoordinateScene, type CoordinateScene } from '../lib/coordinateScene'
import type { Task, Topic } from './types'

export const PHYSIK_K8_LB1_NEU_TOPIC_IDS: readonly string[] = [
  'ph-k8-lb1-druck',
  'ph-k8-lb1-hydraulik',
  'ph-k8-lb1-schweredruck',
  'ph-k8-lb1-auftrieb',
  'ph-k8-lb1-schwimmen',
  'ph-k8-lb1-luftdruck',
  'ph-k8-lb1-gasdruck',
]

// ─── lokale Hilfsfunktionen (nur Verpackung, keine Inhalte) ────────────────────

const KEY = 'k8lb1'

const shuffled = <T>(rng: Rng, list: readonly T[]): T[] => {
  const out = [...list]
  for (let i = out.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1))
    ;[out[i], out[j]] = [out[j]!, out[i]!]
  }
  return out
}

/** Zahl mit Dezimalkomma und Leerzeichen als Tausendertrenner (z. B. 12 500 oder 2,5). */
const fmt = (v: number): string => v.toLocaleString('de-DE', { maximumFractionDigits: 6 }).replace(/\./g, ' ')

interface McOpts {
  key: string
  q: string
  correct: string
  wrong: string[]
  expl: string
  fw: string
  instr?: string
}

/** Multiple-Choice mit gemischten Antworten, eigenem dedupeKey und aufgabenspezifischem Fachwissen. */
const mc = (rng: Rng, o: McOpts): Task =>
  choicePickTask({
    question: o.q,
    choices: shuffled(rng, [o.correct, ...o.wrong]),
    correct: o.correct,
    solution: o.correct,
    explanation: o.expl,
    instruction: o.instr ?? 'Wähle die richtige Antwort:',
    fachwissen: { text: o.fw },
    dedupeKey: `${KEY}-${o.key}`,
  })

interface MsOpts {
  key: string
  q: string
  correct: string[]
  wrong: string[]
  solution: string
  expl: string
  fw: string
}

const ms = (o: MsOpts): Task =>
  multiSelectTask({
    question: o.q,
    choices: [...o.correct, ...o.wrong],
    correct: o.correct,
    solution: o.solution,
    explanation: o.expl,
    instruction: 'Tippe alle zutreffenden Aussagen:',
    fachwissen: { text: o.fw },
    dedupeKey: `${KEY}-${o.key}`,
  })

interface PairOpts {
  key: string
  q: string
  /** left[i] gehört zu right[i]. */
  left: string[]
  right: string[]
  expl: string
  fw: string
  instr?: string
  /** Wenn gesetzt: Ursache-Wirkung-Darstellung mit diesen Spaltenüberschriften. */
  cause?: [string, string]
}

const pairs = (rng: Rng, o: PairOpts): Task => {
  const left = o.left.map((label, i) => ({ id: `l${i}`, label }))
  const rightAll = o.right.map((label, i) => ({ id: `r${i}`, label }))
  const correctLinks: Record<string, string> = {}
  left.forEach((l, i) => {
    correctLinks[l.id] = `r${i}`
  })
  const base = {
    question: o.q,
    left,
    right: shuffled(rng, rightAll),
    correctLinks,
    solution: o.left.map((l, i) => `${l} → ${o.right[i]}`).join('; '),
    explanation: o.expl,
    fachwissen: { text: o.fw },
    dedupeKey: `${KEY}-${o.key}`,
    ...(o.instr ? { instruction: o.instr } : {}),
  }
  return o.cause
    ? causeEffectTask({ ...base, leftTitle: o.cause[0], rightTitle: o.cause[1] })
    : pairMatchTask(base)
}

/** Ergänzt dedupeKey und Fachwissen bei Helfern, die beides nicht im Input führen (Zahlenstrahl, Zeichnen, Sortieren in Slots). */
const tag = (t: Task, key: string, fw: string): Task => ({ ...t, dedupeKey: `${KEY}-${key}`, fachwissen: { text: fw } })

/** Widget-Aufgaben (meterReadTask) nehmen kein Fachwissen im Input: hier nachträglich anhängen. */
const withFw = (t: Task, text: string): Task => ({ ...t, fachwissen: { text } })

const sceneLine = (x1: number, y1: number, x2: number, y2: number, xMax: number, yMax: number): CoordinateScene =>
  emptyCoordinateScene({
    xRange: [0, xMax],
    yRange: [0, yMax],
    snap: 'integer',
    objects: [{ id: 'g', kind: 'line', x1, y1, x2, y2 }],
  })

const scenePoints = (pts: Array<[number, number]>, xMax: number, yMax: number): CoordinateScene =>
  emptyCoordinateScene({
    xRange: [0, xMax],
    yRange: [0, yMax],
    snap: 'integer',
    objects: pts.map(([x, y], i) => ({ id: `p${i}`, kind: 'point' as const, x, y })),
  })

// ═══ 1. Druck p = F/A ══════════════════════════════════════════════════════════
// Abgrenzung zu ph-k8-lb1-fluide (nur glatte Zahlenpaare F/A in m²): hier Alltagskontexte mit
// Gewichtskraft aus der Masse, Flächenumrechnung cm² → m², Flächen und Kräfte gesucht, Diagramme.

const druck: Topic['generate'] = mixedVariants(
  (rng) => {
    const s = pick(rng, [
      {
        id: 'zweifuss',
        q: 'Eine Schülerin (Masse 45 kg) steht mit beiden Füßen auf dem Hallenboden. Die Sohlen berühren den Boden zusammen mit 300 cm². Wie groß ist der Druck unter ihren Füßen in Pa? Rechne mit g = 10 N/kg.',
        v: 15000,
        expl: 'Gewichtskraft: F = 45 kg · 10 N/kg = 450 N. Fläche: 300 cm² = 0,03 m². Druck: p = 450 N : 0,03 m² = 15 000 Pa.',
      },
      {
        id: 'einbein',
        q: 'Ein Wanderer (Masse 60 kg) steht auf einem Bein. Die Sohle liegt mit 200 cm² auf dem Waldboden auf. Wie groß ist der Druck unter dieser Sohle in Pa? Rechne mit g = 10 N/kg.',
        v: 30000,
        expl: 'Gewichtskraft: F = 60 kg · 10 N/kg = 600 N. Fläche: 200 cm² = 0,02 m². Druck: p = 600 N : 0,02 m² = 30 000 Pa.',
      },
      {
        id: 'schrank',
        q: 'Ein Schrank mit der Masse 80 kg steht auf vier kleinen Füßen. Jeder Fuß berührt den Boden mit 5 cm². Wie groß ist der Druck unter den Füßen in Pa? Rechne mit g = 10 N/kg.',
        v: 400000,
        expl: 'Gewichtskraft: F = 80 kg · 10 N/kg = 800 N. Gesamtfläche: 4 · 5 cm² = 20 cm² = 0,002 m². Druck: p = 800 N : 0,002 m² = 400 000 Pa.',
      },
    ])
    return valueTask({
      question: s.q,
      answerKind: 'integer',
      unit: 'Pa',
      value: s.v,
      solution: `${fmt(s.v)} Pa`,
      explanation: s.expl,
      fachwissen: {
        text: 'Der Druck gibt an, wie stark eine Kraft auf eine Fläche wirkt: p = F / A. Steht ein Körper auf dem Boden, ist F seine Gewichtskraft F = m · g. Die Einheit ist 1 Pa = 1 N/m², und weil 1 m² = 10 000 cm² sind, muss man Flächen in cm² vor dem Rechnen umrechnen.',
      },
      dedupeKey: `${KEY}-dr-stand-${s.id}`,
    })
  },
  () =>
    valueTask({
      question:
        'Du drückst eine Reißzwecke in eine Pinnwand. Der Daumen liegt mit 100 mm² auf dem Kopf der Zwecke, die Spitze berührt die Wand nur mit 0,1 mm². Um das Wievielfache ist der Druck an der Spitze größer als der Druck unter dem Daumen?',
      answerKind: 'integer',
      value: 1000,
      solution: '1000-mal so groß',
      explanation:
        'Die Kraft ist an beiden Enden der Zwecke gleich groß. Der Druck verhält sich umgekehrt wie die Fläche: 100 mm² : 0,1 mm² = 1000. Der Druck an der Spitze ist 1000-mal so groß.',
      fachwissen: {
        text: 'Der Druck ergibt sich aus Kraft und Fläche: p = F / A. Bei gleicher Kraft hängt er deshalb allein von der Auflagefläche ab. Die Fläche rechnet man dabei in derselben Einheit für beide Enden der Zwecke.',
      },
      dedupeKey: `${KEY}-dr-reisszwecke`,
    }),
  () =>
    valueTask({
      question:
        'Ein Pkw hat die Masse 1 200 kg. Jeder der vier Reifen berührt die Straße mit 150 cm². Wie groß ist der Druck unter den Reifen in Pa? Rechne mit g = 10 N/kg.',
      answerKind: 'integer',
      unit: 'Pa',
      value: 200000,
      solution: '200 000 Pa',
      explanation:
        'Gewichtskraft: F = 1 200 kg · 10 N/kg = 12 000 N. Gesamtfläche: 4 · 150 cm² = 600 cm² = 0,06 m². Druck: p = 12 000 N : 0,06 m² = 200 000 Pa. Das entspricht etwa dem Luftdruck im Reifen.',
      fachwissen: {
        text: 'Verteilt sich die Gewichtskraft auf mehrere Auflageflächen, rechnet man mit der Summe aller Flächen. Der Druck unter den Reifen eines Autos ist ungefähr so groß wie der Überdruck im Reifen, weil die Reifenwand nur wenig Last trägt.',
      },
      dedupeKey: `${KEY}-dr-pkw-reifen`,
    }),
  () =>
    valueTask({
      question:
        'Ein Wanderer mit Rucksack hat die Masse 80 kg. Im Pulverschnee darf er höchstens 2 000 Pa Druck ausüben, sonst sinkt er tief ein. Welche Auflagefläche müssen seine beiden Schneeschuhe zusammen mindestens haben? Gib die Fläche in m² an (g = 10 N/kg).',
      answerKind: 'decimal',
      unit: 'm²',
      value: 0.4,
      eps: 1e-6,
      solution: '0,4 m²',
      explanation:
        'Gewichtskraft: F = 80 kg · 10 N/kg = 800 N. Gesucht ist die Fläche: A = F : p = 800 N : 2 000 N/m² = 0,4 m². Jeder Schuh braucht also etwa 0,2 m², zum Beispiel 50 cm × 40 cm.',
      fachwissen: {
        text: 'Aus p = F / A folgt A = F / p. Will man den Druck unter einen Grenzwert drücken, muss man die Auflagefläche vergrößern, denn die Gewichtskraft bleibt gleich. Darum benutzt man im Schnee Schneeschuhe oder Skier.',
      },
      dedupeKey: `${KEY}-dr-schneeschuh`,
    }),
  () =>
    valueTask({
      question:
        'Damit ein Nagel in weiches Holz eindringt, muss der Druck unter seiner Spitze mindestens 2 000 N/cm² betragen. Die Spitze liegt mit 0,01 cm² auf dem Holz. Welche Kraft muss der Hammer mindestens auf den Nagel ausüben? Gib die Kraft in N an.',
      answerKind: 'integer',
      unit: 'N',
      value: 20,
      solution: '20 N',
      explanation: 'Gesucht ist die Kraft: F = p · A = 2 000 N/cm² · 0,01 cm² = 20 N.',
      fachwissen: {
        text: 'Aus p = F / A folgt F = p · A. Wegen der winzigen Spitzenfläche genügt schon eine kleine Kraft, um einen sehr großen Druck zu erzeugen. Bei einem stumpfen Nagel wäre die Fläche viel größer und die nötige Kraft entsprechend größer.',
      },
      dedupeKey: `${KEY}-dr-nagel-kraft`,
    }),
  (rng) => {
    const s = pick(rng, [
      {
        id: 'a',
        q: 'Ein Messgerät zeigt unter einem Stuhlbein den Druck 3,5 N/cm². Gib den Druck in Pa an.',
        v: 35000,
        unit: 'Pa',
        expl: '1 N/cm² entspricht 10 000 N/m² = 10 000 Pa. Also: 3,5 · 10 000 Pa = 35 000 Pa.',
      },
      {
        id: 'b',
        q: 'Ein Drucksensor unter einer Holzkiste zeigt den Druck 0,8 N/cm². Gib den Druck in Pa an.',
        v: 8000,
        unit: 'Pa',
        expl: '1 N/cm² entspricht 10 000 N/m² = 10 000 Pa. Also: 0,8 · 10 000 Pa = 8 000 Pa.',
      },
      {
        id: 'c',
        q: 'Ein Drucksensor unter einer Maschinenplatte zeigt den Druck 25 000 Pa. Gib den Druck in N/cm² an.',
        v: 2.5,
        unit: 'N/cm²',
        expl: '10 000 Pa entsprechen 1 N/cm². Also: 25 000 Pa : 10 000 = 2,5 N/cm².',
      },
    ])
    return valueTask({
      question: s.q,
      answerKind: 'decimal',
      unit: s.unit,
      value: s.v,
      eps: 1e-6,
      solution: `${String(s.v).replace('.', ',')} ${s.unit}`,
      explanation: s.expl,
      fachwissen: {
        text: 'Weil 1 m² = 10 000 cm² ist, gilt 1 N/cm² = 10 000 N/m² = 10 000 Pa. Von N/cm² nach Pa multipliziert man deshalb mit 10 000, in die Gegenrichtung teilt man durch 10 000.',
      },
      dedupeKey: `${KEY}-dr-einheit-${s.id}`,
    })
  },
  (rng) =>
    dragDropSortTask({
      question:
        'Ein Ziegelstein (24 cm × 12 cm × 7 cm) steht oder liegt auf dem Boden. Ordne die Anordnungen nach dem Druck auf den Boden, der kleinste Druck zuerst.',
      items: [
        { label: 'ein Ziegel liegt flach (Auflage 24 cm × 12 cm)', value: 0 },
        { label: 'ein Ziegel liegt auf der langen Schmalseite (Auflage 24 cm × 7 cm)', value: 1 },
        { label: 'zwei Ziegel liegen flach übereinander (Auflage 24 cm × 12 cm)', value: 2 },
        { label: 'ein Ziegel steht aufrecht (Auflage 12 cm × 7 cm)', value: 3 },
      ],
      correctOrder: [0, 1, 2, 3],
      solution: 'flach < Schmalseite < zwei übereinander < aufrecht',
      explanation:
        'Mit der Gewichtskraft F eines Ziegels ist der Druck proportional zu F/A: flach F/288 cm², Schmalseite F/168 cm², zwei Ziegel 2F/288 cm² = F/144 cm², aufrecht F/84 cm². Kleinere Nenner bedeuten größeren Druck.',
      fachwissen: {
        text: 'Der Druck hängt von der Kraft und von der Fläche ab. Verdoppelt man die Kraft bei gleicher Fläche, verdoppelt sich der Druck. Verkleinert man die Fläche bei gleicher Kraft, wächst der Druck.',
      },
      dedupeKey: `${KEY}-dr-ziegel-sortieren`,
      rng,
    }),
  (rng) =>
    tag(
      classifySlotsTask(rng, {
        question: 'Soll hier ein großer oder ein kleiner Druck entstehen? Ordne die Gegenstände zu.',
        slotLabels: ['großer Druck durch kleine Fläche', 'kleiner Druck durch große Fläche'],
        itemLabels: [
          'Spitze einer Nadel',
          'Breite Ski im Tiefschnee',
          'Schneide eines Brotmessers',
          'Zwillingsreifen eines Lkw',
          'Pfeilspitze einer Armbrust',
          'Schneeschuhe',
        ],
        correctSlots: [0, 1, 0, 1, 0, 1],
        solution:
          'Nadelspitze, Messerschneide, Pfeilspitze: groß. Ski, Zwillingsreifen, Schneeschuhe: klein.',
        explanation:
          'Spitzen und Schneiden haben eine winzige Auflagefläche, deshalb wird der Druck sehr groß. Ski, Zwillingsreifen und Schneeschuhe verteilen die Gewichtskraft auf eine große Fläche, so dass der Druck klein bleibt.',
        fachwissen: {
          text: 'Der Druck hängt von der Kraft und von der Fläche ab, auf die sie wirkt: p = F / A. Technische Geräte nutzen das gezielt, je nachdem, ob ein Gegenstand eindringen oder ein Einsinken verhindern soll.',
        },
      }),
      'dr-gross-klein',
      'Der Druck hängt von der Kraft und von der Fläche ab, auf die sie wirkt: p = F / A. Technische Geräte nutzen das gezielt, je nachdem, ob ein Gegenstand eindringen oder ein Einsinken verhindern soll.',
    ),
  () =>
    barChartTask({
      question:
        'Ein Stempel drückt mit der Kraft 60 N auf eine Unterlage. Er wird nacheinander durch Stempel mit anderer Auflagefläche ersetzt: 1 cm², 2 cm², 3 cm² und 6 cm². Stelle den Druck unter dem jeweiligen Stempel im Säulendiagramm dar.',
      categories: ['1 cm²', '2 cm²', '3 cm²', '6 cm²'],
      data: [60, 30, 20, 10],
      yMax: 60,
      step: 10,
      yLabel: 'Druck in N/cm²',
      solution: '60 N/cm², 30 N/cm², 20 N/cm², 10 N/cm²',
      explanation:
        'Der Druck ist Kraft durch Fläche: 60 N : 1 cm² = 60 N/cm², 60 N : 2 cm² = 30 N/cm², 60 N : 3 cm² = 20 N/cm², 60 N : 6 cm² = 10 N/cm². Doppelte Fläche bedeutet halber Druck.',
      dedupeKey: `${KEY}-dr-stempel-diagramm`,
    }),
  () =>
    tag(
      numberLineTask({
        question:
          'Ein Kind (Masse 45 kg) steht auf einem Bein. Die Sohle liegt mit 150 cm² auf. Markiere auf der Skala den Druck unter der Sohle in N/cm². Rechne mit g = 10 N/kg.',
        min: 0,
        max: 6,
        step: 0.5,
        decimals: 1,
        labelStep: 1,
        value: 3,
        eps: 0.25,
        solution: '3 N/cm²',
        explanation: 'Gewichtskraft: F = 45 kg · 10 N/kg = 450 N. Druck: p = 450 N : 150 cm² = 3 N/cm².',
      }),
      'dr-zahlenstrahl-einbein',
      'Der Druck ergibt sich aus Gewichtskraft und Auflagefläche: p = F / A. Rechnet man die Fläche in cm², erhält man den Druck direkt in N/cm², ohne in m² umzurechnen.',
    ),
  () =>
    tag(
      coordinateClickTask({
        question:
          'Auf eine feste Fläche von 2 cm² wirken verschiedene Kräfte. Im Diagramm ist waagerecht die Kraft F in N und senkrecht der Druck p in N/cm² aufgetragen. Der Messpunkt P(4|2) ist eingezeichnet. Wo liegt der Punkt für F = 12 N?',
        x: 12,
        y: 6,
        xRange: [0, 14],
        yRange: [0, 8],
        cellSize: 28,
        markers: [{ x: 4, y: 2, label: 'P' }],
        instruction: 'Tippe auf den gesuchten Punkt im Diagramm:',
        solution: '(12|6)',
        explanation:
          'Bei fester Fläche ist der Druck proportional zur Kraft. 12 N sind das Dreifache von 4 N, also ist auch der Druck dreimal so groß: 3 · 2 N/cm² = 6 N/cm². Probe: 12 N : 2 cm² = 6 N/cm².',
      }),
      'dr-diagramm-lesen',
      'Der Druck folgt aus p = F / A. Aus einem bekannten Messpunkt und der festen Fläche lässt sich zu jeder Kraft der zugehörige Druck bestimmen.',
    ),
  () =>
    tag(
      coordinateDrawTask({
        question:
          'Eine Kraft F wirkt auf eine feste Fläche A = 5 cm². Zeichne den Graphen, der den Druck p (senkrecht, in N/cm²) in Abhängigkeit von der Kraft F (waagerecht, in N) darstellt.',
        solutionScene: sceneLine(0, 0, 10, 2, 10, 4),
        allowedTools: ['select', 'line', 'delete'],
        instruction: 'Werkzeug Gerade: tippe zwei Punkte, die auf der Geraden liegen.',
        snap: 'integer',
        solution: 'Gerade durch (0|0) und (10|2)',
        explanation:
          'Bei A = 5 cm² gilt p = F : 5 cm². Für F = 0 N ist p = 0 N/cm², für F = 10 N ist p = 2 N/cm². Die Punkte (0|0) und (10|2) liegen auf einer Ursprungsgeraden.',
      }),
      'dr-diagramm-zeichnen',
      'Der Druck folgt aus p = F / A. Berechnet man für zwei verschiedene Kräfte den zugehörigen Druck, ist der Graph durch diese beiden Punkte festgelegt.',
    ),
  (rng) =>
    mc(rng, {
      key: 'dr-elefant-absatz',
      q: 'Ein Elefant (Masse 4 000 kg) steht auf vier Füßen mit je 700 cm² Auflage. Eine Frau (Masse 56 kg) steht in Stöckelschuhen auf einem Absatz mit 1 cm² Auflage. Wer übt den größeren Druck auf den Boden aus? Rechne mit g = 10 N/kg.',
      correct: 'Die Frau, etwa 40-mal so viel (560 N/cm² gegen etwa 14 N/cm²).',
      wrong: [
        'Der Elefant, weil seine Gewichtskraft viel größer ist.',
        'Beide gleich, denn beide stehen auf dem Boden.',
        'Die Frau, aber nur etwa doppelt so viel.',
      ],
      expl:
        'Elefant: F = 40 000 N, A = 2 800 cm², also p ≈ 14 N/cm². Frau: F = 560 N, A = 1 cm², also p = 560 N/cm². Die Frau übt etwa 40-mal so viel Druck aus, obwohl ihre Gewichtskraft viel kleiner ist.',
      fw: 'Der Druck ergibt sich aus Kraft und Fläche: p = F / A. Verschiedene Fälle vergleicht man, indem man den Druck in jedem Fall mit derselben Einheit berechnet.',
    }),
  () =>
    ms({
      key: 'dr-rucksack',
      q: 'Die Träger eines Rucksacks drücken schmerzhaft auf die Schultern. Mit welchen Maßnahmen verringert man den Druck unter den Trägern? (mehrere möglich)',
      correct: [
        'breitere Träger verwenden',
        'schwere Gegenstände aus dem Rucksack nehmen',
        'Träger mit einer Polsterung auf großer Fläche unterlegen',
      ],
      wrong: [
        'die Träger schmaler machen',
        'zusätzlich eine volle Wasserflasche einpacken',
      ],
      solution: 'breitere Träger, weniger Gewicht, großflächige Polsterung',
      expl:
        'Der Druck sinkt, wenn die Kraft kleiner wird (weniger Gewicht) oder die Fläche größer wird (breitere oder großflächig gepolsterte Träger). Schmalere Träger und mehr Gewicht erhöhen den Druck.',
      fw: 'Der Druck unter einer Auflage folgt aus p = F / A. Bei einem Rucksack wirkt die Gewichtskraft des Inhalts auf die Fläche, mit der die Träger auf der Schulter aufliegen.',
    }),
  (rng) =>
    pairs(rng, {
      key: 'dr-aenderung-wirkung',
      q: 'Wie ändert sich der Druck unter einer Auflage bei der jeweiligen Veränderung? Es ändert sich jeweils nur die genannte Größe.',
      left: [
        'Die Kraft wird verdoppelt, die Fläche bleibt gleich.',
        'Die Fläche wird verdoppelt, die Kraft bleibt gleich.',
        'Kraft und Fläche werden beide verdoppelt.',
        'Die Fläche wird auf ein Viertel verkleinert, die Kraft bleibt gleich.',
      ],
      right: [
        'Der Druck verdoppelt sich.',
        'Der Druck halbiert sich.',
        'Der Druck bleibt gleich.',
        'Der Druck wird viermal so groß.',
      ],
      cause: ['Veränderung', 'Wirkung'],
      expl:
        'Nach p = F / A wirkt die Kraft im Zähler und die Fläche im Nenner. Doppelte Kraft ergibt doppelten Druck, doppelte Fläche halben Druck. Werden beide verdoppelt, kürzt sich der Faktor 2 weg. Ein Viertel der Fläche ergibt den vierfachen Druck.',
      fw: 'Der Druck ergibt sich aus Kraft und Fläche: p = F / A. Verändert man Zähler und Nenner, prüft man, wie sich der Quotient dadurch ändert.',
    }),
  () =>
    ms({
      key: 'dr-einheiten-pascal',
      q: 'Welche Angaben beschreiben den Druck 1 Pa? (mehrere möglich)',
      correct: ['1 N/m²', '0,01 hPa', '0,000 1 N/cm²'],
      wrong: ['1 N/mm²', '1 kg/m³'],
      solution: '1 N/m², 0,01 hPa, 0,000 1 N/cm²',
      expl:
        '1 Pa sind 1 N auf 1 m². Weil 1 hPa = 100 Pa gilt, sind 1 Pa = 0,01 hPa. Wegen 1 N/cm² = 10 000 Pa sind 1 Pa = 0,000 1 N/cm². 1 N/mm² wäre mit 1 000 000 Pa viel mehr, und kg/m³ ist die Einheit der Dichte.',
      fw: 'Die Einheit des Drucks ist 1 Pa = 1 N/m². Für größere Drücke benutzt man Vielfache wie hPa und kPa; ebenfalls gebräuchlich sind N/cm² und bar.',
    }),
  (rng) =>
    mc(rng, {
      key: 'dr-messer',
      q: 'Ein scharfes Küchenmesser schneidet eine Tomate mit wenig Kraft, ein stumpfes Messer kaum. Wie erklärt man den Unterschied?',
      correct: 'Die scharfe Schneide hat eine viel kleinere Auflagefläche, deshalb ist der Druck bei gleicher Kraft größer.',
      wrong: [
        'Ein scharfes Messer überträgt mehr Kraft auf die Tomate als ein stumpfes.',
        'Ein stumpfes Messer erzeugt wegen der größeren Fläche den größeren Druck.',
        'Der Druck hängt nur von der Kraft ab, deshalb schneiden beide gleich gut.',
      ],
      expl:
        'Bei gleicher Kraft entscheidet die Fläche, auf der sie wirkt. Die scharfe Schneide ist sehr schmal, die Auflagefläche winzig, und der Druck wird groß genug, um die Tomatenhaut zu durchtrennen.',
      fw: 'Der Druck ergibt sich aus der Kraft und der Fläche, auf die sie wirkt: p = F / A. Beim Schneiden vergleicht man die Drücke von zwei Messern bei gleicher Anpresskraft.',
    }),
)

// ═══ 2. Hydraulik und Pascal’sches Prinzip ═════════════════════════════════════
// Abgrenzung: Schweredruck (Tiefe) und Auftrieb gehören zu den Geschwistern; hier nur eingeschlossene,
// ruhende Flüssigkeit mit Kolben (Schweredruck vernachlässigt). Ohne Reibungsverluste.

const hydraulik: Topic['generate'] = mixedVariants(
  (rng) => {
    const s = pick(rng, [
        {
          id: 'buehne',
          q: 'Bei einer Hebebühne wirkt auf den kleinen Kolben (Fläche 10 cm²) die Kraft 150 N. Der große Kolben hat die Fläche 400 cm². Mit welcher Kraft drückt er nach oben? Reibung wird vernachlässigt.',
          v: 6000,
          expl: 'Die Flächen verhalten sich wie 400 cm² : 10 cm² = 40. Die Kräfte verhalten sich genauso: F₂ = 40 · 150 N = 6 000 N. (Druck: 150 N : 10 cm² = 15 N/cm²; 15 N/cm² · 400 cm² = 6 000 N.)',
        },
        {
          id: 'wagenheber',
          q: 'Ein Wagenheber hat einen Pumpkolben mit 2 cm² und einen Hubkolben mit 50 cm². Am Pumpkolben wirkt die Kraft 60 N. Welche Kraft wirkt am Hubkolben? Reibung wird vernachlässigt.',
          v: 1500,
          expl: 'Die Flächen verhalten sich wie 50 cm² : 2 cm² = 25. Also ist F₂ = 25 · 60 N = 1 500 N. (Druck: 60 N : 2 cm² = 30 N/cm²; 30 N/cm² · 50 cm² = 1 500 N.)',
        },
        {
          id: 'presse',
          q: 'Eine Schrottpresse arbeitet mit einem Antriebskolben von 20 cm² und einem Pressstempel von 1 500 cm². Der Antriebskolben wird mit 400 N gedrückt. Wie groß ist die Kraft am Pressstempel? Reibung wird vernachlässigt.',
          v: 30000,
          expl: 'Die Flächen verhalten sich wie 1 500 cm² : 20 cm² = 75. Also ist F₂ = 75 · 400 N = 30 000 N. (Druck: 400 N : 20 cm² = 20 N/cm²; 20 N/cm² · 1 500 cm² = 30 000 N.)',
        },
    ])
    return valueTask({
      question: s.q,
      answerKind: 'integer',
      unit: 'N',
      value: s.v,
      solution: `${fmt(s.v)} N`,
      explanation: s.expl,
      fachwissen: {
        text: 'In einer ruhenden, eingeschlossenen Flüssigkeit herrscht an allen Stellen derselbe Druck (Pascal’sches Prinzip). Deshalb gilt F₁ / A₁ = F₂ / A₂. Die Kräfte verhalten sich wie die Kolbenflächen, ein großer Kolben liefert also eine große Kraft.',
      },
      dedupeKey: `${KEY}-hy-kraft-${s.id}`,
    })
  },
  () =>
    valueTask({
      question:
        'Mit einem hydraulischen Wagenheber soll eine Last mit der Gewichtskraft 12 000 N gehoben werden. Am Pumpkolben (Fläche 4 cm²) wirken höchstens 200 N. Welche Fläche muss der Hubkolben mindestens haben? Gib die Fläche in cm² an. Reibung wird vernachlässigt.',
      answerKind: 'integer',
      unit: 'cm²',
      value: 240,
      solution: '240 cm²',
      explanation:
        'Der Druck im Pumpzylinder beträgt 200 N : 4 cm² = 50 N/cm². Der Hubkolben muss 12 000 N tragen: A₂ = 12 000 N : 50 N/cm² = 240 cm². Oder über das Verhältnis: 12 000 N : 200 N = 60, also A₂ = 60 · 4 cm² = 240 cm².',
      fachwissen: {
        text: 'Aus F₁ / A₁ = F₂ / A₂ lässt sich jede der vier Größen berechnen, wenn die anderen drei bekannt sind. Soll eine große Last mit kleiner Kraft gehoben werden, braucht man einen großen Hubkolben und einen kleinen Pumpkolben.',
      },
      dedupeKey: `${KEY}-hy-flaeche-gesucht`,
    }),
  () =>
    valueTask({
      question:
        'In einer Autobremse wird der Hauptzylinder (Kolbenfläche 1,5 cm²) mit der Kraft 90 N gedrückt. Über die Bremsleitung wirkt der Druck auf einen Radbremskolben mit 6 cm². Wie groß ist die Kraft, mit der dieser Kolben den Bremsbelag andrückt? Reibung wird vernachlässigt.',
      answerKind: 'integer',
      unit: 'N',
      value: 360,
      solution: '360 N',
      explanation:
        'Druck in der Bremsflüssigkeit: 90 N : 1,5 cm² = 60 N/cm². Kraft am Radbremskolben: 60 N/cm² · 6 cm² = 360 N.',
      fachwissen: {
        text: 'Die Bremsflüssigkeit überträgt den Druck vom Hauptzylinder auf alle Radbremskolben. Die Kraft am Radbremskolben ergibt sich aus dem Druck und der Kolbenfläche: F = p · A.',
      },
      dedupeKey: `${KEY}-hy-bremse-kraft`,
    }),
  (rng) => {
    const s = pick(rng, [
      {
        id: 'presse',
        q: 'Der kleine Kolben einer hydraulischen Presse (Fläche 5 cm²) wird um 20 cm nach unten gedrückt. Der große Kolben hat die Fläche 100 cm². Um wie viel Zentimeter hebt sich der große Kolben? Die Flüssigkeit ist nicht zusammendrückbar.',
        v: 1,
        unit: 'cm',
        expl: 'Das verdrängte Volumen ist V = 5 cm² · 20 cm = 100 cm³. Dieses Volumen verteilt sich unter dem großen Kolben: s₂ = 100 cm³ : 100 cm² = 1 cm.',
      },
      {
        id: 'huebe',
        q: 'Der Pumpkolben einer Hebebühne (Fläche 4 cm²) legt bei jedem Pumpenhub 30 cm zurück. Der Hubkolben hat 60 cm². Wie viele Pumpenhübe sind nötig, um die Last um 24 cm zu heben?',
        v: 12,
        unit: undefined,
        expl: 'Pro Hub werden 4 cm² · 30 cm = 120 cm³ verdrängt. Der Hubkolben steigt pro Hub um 120 cm³ : 60 cm² = 2 cm. Für 24 cm braucht man 24 cm : 2 cm = 12 Hübe.',
      },
    ])
    return valueTask({
      question: s.q,
      answerKind: s.v === 1 ? 'decimal' : 'integer',
      ...(s.unit ? { unit: s.unit } : {}),
      value: s.v,
      eps: 1e-6,
      solution: s.unit ? `${s.v} ${s.unit}` : `${s.v} Hübe`,
      explanation: s.expl,
      fachwissen: {
        text: 'Weil sich die Flüssigkeit nicht zusammendrücken lässt, ist das Volumen, das der kleine Kolben verdrängt, genauso groß wie das Volumen, um das der große Kolben nachgeschoben wird: A₁ · s₁ = A₂ · s₂. Mit dieser Gleichung berechnet man den Weg des einen Kolbens aus dem Weg des anderen.',
      },
      dedupeKey: `${KEY}-hy-weg-${s.id}`,
    })
  },
  (rng) =>
    mc(rng, {
      key: 'hy-goldene-regel',
      q: 'Mit einer hydraulischen Presse hebt man mit kleiner Kraft eine schwere Last. Welche Aussage über Kraft und Weg an den beiden Kolben stimmt? Reibung wird vernachlässigt.',
      correct: 'Der große Kolben legt einen entsprechend kleineren Weg zurück; das Produkt aus Kraft und Weg ist an beiden Kolben gleich.',
      wrong: [
        'Der große Kolben legt denselben Weg zurück wie der kleine, man gewinnt Kraft ohne Gegenleistung.',
        'Der große Kolben legt einen größeren Weg zurück, deshalb ist die Kraft größer.',
        'Man gewinnt Kraft, ohne dass sich der Weg verändert.',
      ],
      expl:
        'Was man an Kraft gewinnt, muss man an Weg zugeben: Ist die Kraft am großen Kolben 40-mal so groß, ist sein Weg nur ein Vierzigstel. Das Produkt aus Kraft und Weg bleibt gleich.',
      fw: 'Eine hydraulische Presse überträgt Kraft über eine eingeschlossene Flüssigkeit, die sich nicht zusammendrücken lässt. Die Flüssigkeitsmenge, die der eine Kolben verdrängt, nimmt der andere Kolben auf.',
    }),
  (rng) =>
    dragDropSortTask({
      question: 'Ordne die Vorgänge beim Bremsen eines Autos in ihrer zeitlichen Reihenfolge.',
      items: [
        { label: 'Der Fahrer tritt auf das Bremspedal.', value: 0 },
        { label: 'Ein Kolben im Hauptzylinder drückt auf die Bremsflüssigkeit.', value: 1 },
        { label: 'Der Druck breitet sich durch die Bremsleitungen bis zu den Rädern aus.', value: 2 },
        { label: 'Kolben in den Radbremsen pressen die Bremsbeläge an die Bremsscheibe.', value: 3 },
      ],
      correctOrder: [0, 1, 2, 3],
      solution: 'Pedal, Hauptzylinder, Bremsleitung, Radbremse',
      explanation:
        'Die Pedalkraft wirkt auf den Hauptzylinder, die Bremsflüssigkeit überträgt den Druck bis in die Radbremszylinder, und deren Kolben drücken die Beläge gegen die Scheibe.',
      fachwissen: {
        text: 'Eine hydraulische Bremse überträgt Kraft über eine Flüssigkeit statt über Gestänge. Der Druck breitet sich in allen Leitungen gleichmäßig aus, so dass alle Räder gleichzeitig gebremst werden.',
      },
      dedupeKey: `${KEY}-hy-bremsvorgang`,
      rng,
    }),
  (rng) =>
    mc(rng, {
      key: 'hy-luftblase',
      q: 'In der hydraulischen Bremse eines Autos ist eine Luftblase eingeschlossen. Das Bremspedal fühlt sich „weich“ an und lässt sich weit durchtreten. Wie erklärt man das?',
      correct: 'Die Luftblase lässt sich zusammendrücken; ein Teil des Pedalwegs geht dafür verloren und der Druck steigt nur langsam.',
      wrong: [
        'Die Luftblase leitet den Druck nur in eine Richtung weiter und lässt ihn in der anderen verschwinden.',
        'Die Luftblase vergrößert die Kolbenfläche im Hauptzylinder.',
        'Luft erzeugt nach dem Pascal’schen Prinzip einen höheren Druck als eine Flüssigkeit.',
      ],
      expl:
        'Flüssigkeiten sind praktisch nicht zusammendrückbar, Gase schon. Drückt man auf das Pedal, wird zuerst die Luftblase zusammengepresst. Erst danach steigt der Druck in der Leitung deutlich an.',
      fw: 'Die Druckübertragung in der Hydraulik beruht auf der eingeschlossenen Flüssigkeit zwischen den Kolben. Flüssigkeiten und Gase unterscheiden sich darin, wie sie auf Druck reagieren. Hydrauliksysteme werden deshalb vor dem Gebrauch „entlüftet“.',
    }),
  () =>
    ms({
      key: 'hy-pascal-aussagen',
      q: 'In einer geschlossenen Flüssigkeit, die in Ruhe ist, wird mit einem Kolben ein Druck erzeugt. Der Schweredruck bleibt unberücksichtigt. Welche Aussagen zum Pascal’schen Prinzip stimmen? (mehrere möglich)',
      correct: [
        'Der Druck wirkt in alle Richtungen gleich stark.',
        'Der Druck ist an jeder Stelle der Flüssigkeit gleich groß.',
        'Der Druck wirkt senkrecht auf jede Gefäßwand.',
      ],
      wrong: [
        'Der Druck wirkt nur in Richtung der Kolbenkraft.',
        'Der Druck wird zu den entfernten Stellen hin größer.',
      ],
      solution: 'allseitig gleich, überall gleich groß, senkrecht auf die Wand',
      expl:
        'Der Kolbendruck breitet sich in der ruhenden Flüssigkeit nach allen Seiten gleichmäßig aus und drückt senkrecht gegen jede Wand. Weder die Richtung der Kolbenkraft noch der Abstand zum Kolben ändern ihn.',
      fw: 'Das Pascal’sche Prinzip beschreibt, wie sich ein von einem Kolben erzeugter Druck in einer eingeschlossenen, ruhenden Flüssigkeit verhält. Man untersucht das zum Beispiel mit einer durchlöcherten Kugel oder mit Gefäßen, die über Kolben verbunden sind.',
    }),
  () =>
    barChartTask({
      question:
        'Auf den kleinen Kolben (5 cm²) einer Hydraulik wirkt die Kraft 40 N. Der große Kolben wird nacheinander durch Kolben mit den Flächen 5 cm², 10 cm², 20 cm² und 40 cm² ersetzt. Stelle die Kraft dar, die jeweils am großen Kolben entsteht.',
      categories: ['5 cm²', '10 cm²', '20 cm²', '40 cm²'],
      data: [40, 80, 160, 320],
      yMax: 320,
      step: 40,
      yLabel: 'Kraft am Kolben in N',
      solution: '40 N, 80 N, 160 N, 320 N',
      explanation:
        'Der Druck beträgt 40 N : 5 cm² = 8 N/cm². Am großen Kolben gilt F₂ = 8 N/cm² · A₂: 8 · 5 = 40 N, 8 · 10 = 80 N, 8 · 20 = 160 N, 8 · 40 = 320 N.',
      dedupeKey: `${KEY}-hy-kolben-diagramm`,
    }),
  () =>
    tag(
      coordinateDrawTask({
        question:
          'In einer Hydraulik herrscht der Druck 2 N/cm². Zeichne den Graphen, der die Kraft F₂ am großen Kolben (senkrecht, in N) in Abhängigkeit von dessen Fläche A₂ (waagerecht, in cm²) darstellt.',
        solutionScene: sceneLine(0, 0, 5, 10, 10, 20),
        allowedTools: ['select', 'line', 'delete'],
        instruction: 'Werkzeug Gerade: tippe zwei Punkte, die auf der Geraden liegen.',
        snap: 'integer',
        solution: 'Gerade durch (0|0) und (5|10)',
        explanation:
          'Bei festem Druck gilt F₂ = 2 N/cm² · A₂. Für 0 cm² ist die Kraft 0 N, für 5 cm² sind es 10 N. Die Punkte (0|0) und (5|10) liegen auf einer Ursprungsgeraden.',
      }),
      'hy-diagramm-zeichnen',
      'Die Kraft am Kolben folgt aus dem Druck und der Kolbenfläche: F = p · A. Berechnet man die Kraft für zwei verschiedene Flächen, ist der Graph durch diese beiden Punkte festgelegt.',
    ),
  (rng) =>
    tag(
      classifySlotsTask(rng, {
        question:
          'Eine hydraulische Presse arbeitet mit einem kleinen und einem großen Kolben. Der Höhenunterschied wird vernachlässigt. Welche Größen sind an beiden Kolben gleich, welche verschieden?',
        slotLabels: ['an beiden Kolben gleich', 'an beiden Kolben verschieden'],
        itemLabels: [
          'Druck in der Flüssigkeit',
          'Fläche des Kolbens',
          'Kraft auf den Kolben',
          'Volumen der verschobenen Flüssigkeit',
          'Weg des Kolbens',
        ],
        correctSlots: [0, 1, 1, 0, 1],
        solution:
          'Gleich: Druck und verschobenes Volumen. Verschieden: Fläche, Kraft, Weg.',
        explanation:
          'Der Druck ist überall gleich, und der kleine Kolben verdrängt genau so viel Flüssigkeit, wie der große aufnimmt. Fläche, Kraft und Weg unterscheiden sich, weil Kraft und Weg zur Fläche proportional beziehungsweise umgekehrt proportional sind.',
        fachwissen: {
          text: 'Zwei Kolben mit verschiedenen Flächen sind über eine eingeschlossene Flüssigkeit verbunden. Für jede Größe überlegt man, ob sie von der Kolbenfläche abhängt, und nutzt dabei p = F / A.',
        },
      }),
      'hy-gleich-verschieden',
      'Zwei Kolben mit verschiedenen Flächen sind über eine eingeschlossene Flüssigkeit verbunden. Für jede Größe überlegt man, ob sie von der Kolbenfläche abhängt, und nutzt dabei p = F / A.',
    ),
  (rng) => {
    const s = pick(rng, [
      {
        id: 'a',
        q: 'Der Pumpkolben einer hydraulischen Anlage hat den Durchmesser 2 cm, der Arbeitskolben 10 cm. Auf den Pumpkolben wirkt die Kraft 80 N. Welche Kraft entsteht am Arbeitskolben? Reibung wird vernachlässigt.',
        v: 2000,
        expl: 'Die Fläche wächst mit dem Quadrat des Durchmessers. Der Durchmesser ist 5-mal so groß, also die Fläche 25-mal so groß. Die Kraft ist ebenfalls 25-mal so groß: F₂ = 25 · 80 N = 2 000 N.',
      },
      {
        id: 'b',
        q: 'Der kleine Kolben eines Wagenhebers hat den Durchmesser 3 cm, der große Kolben 12 cm. Am kleinen Kolben wirken 50 N. Welche Kraft wirkt am großen Kolben? Reibung wird vernachlässigt.',
        v: 800,
        expl: 'Der Durchmesser ist 4-mal so groß, also die Fläche 4 · 4 = 16-mal so groß. Damit ist F₂ = 16 · 50 N = 800 N.',
      },
    ])
    return valueTask({
      question: s.q,
      answerKind: 'integer',
      unit: 'N',
      value: s.v,
      solution: `${fmt(s.v)} N`,
      explanation: s.expl,
      fachwissen: {
        text: 'Kolben sind kreisrund, ihre Fläche ist A = π · r². Verdoppelt man den Durchmesser, vervierfacht sich die Fläche. Das Kräfteverhältnis entspricht dem Flächenverhältnis, also dem Quadrat des Durchmesserverhältnisses.',
      },
      dedupeKey: `${KEY}-hy-durchmesser-${s.id}`,
    })
  },
  (rng) =>
    mc(rng, {
      key: 'hy-pascal-kugel',
      q: 'Eine Kugel mit vielen gleich großen Löchern ist mit Wasser gefüllt und hat einen Kolben. Wird der Kolben hineingedrückt, spritzt das Wasser aus allen Löchern gleich weit. Was zeigt der Versuch?',
      correct: 'Der Druck breitet sich in der Flüssigkeit nach allen Seiten gleich stark aus.',
      wrong: [
        'Der Druck wirkt nur in der Richtung, in die der Kolben gedrückt wird.',
        'Wasser lässt sich in der Kugel stark zusammendrücken.',
        'Der Druck ist an den Löchern am weitesten vom Kolben am größten.',
      ],
      expl:
        'Weil das Wasser aus Löchern in allen Richtungen und in gleicher Entfernung vom Kolben gleich weit spritzt, muss der Druck überall gleich groß sein. Das Wasser selbst bleibt dabei nahezu unverändert im Volumen.',
      fw: 'Beim Versuch mit der durchlöcherten Kugel beobachtet man, wie das Wasser an verschiedenen Stellen austritt. Aus der Beobachtung schließt man auf die Verteilung des Drucks in der Flüssigkeit.',
    }),
  (rng) =>
    mc(rng, {
      key: 'hy-viele-huebe',
      q: 'Mit einem hydraulischen Wagenheber hebt man ein Auto mit wenig Kraft, muss aber den Pumphebel sehr oft bewegen. Warum?',
      correct: 'Bei jedem Pumpenhub wird nur wenig Flüssigkeit verschoben, deshalb steigt der große Kolben nur ein kleines Stück.',
      wrong: [
        'Bei jedem Hub nimmt der Druck in der Flüssigkeit etwas ab.',
        'Die Flüssigkeit wird beim Pumpen nach und nach verbraucht.',
        'Der Hubkolben ist kleiner als der Pumpkolben.',
      ],
      expl:
        'Der Pumpkolben hat nur eine kleine Fläche und verdrängt bei einem Hub wenig Flüssigkeit. Diese Menge verteilt sich unter dem großen Hubkolben auf eine große Fläche und hebt ihn deshalb nur wenig an.',
      fw: 'Weil sich die eingeschlossene Flüssigkeit nicht zusammendrücken lässt, nimmt der Hubkolben genau das Volumen auf, das der Pumpkolben verdrängt. Dafür gilt A₁ · s₁ = A₂ · s₂.',
    }),
  () =>
    tag(
      numberLineTask({
        question:
          'Auf den kleinen Kolben (Fläche 4 cm²) einer Hydraulik wirkt die Kraft 30 N. Der große Kolben hat die Fläche 20 cm². Markiere auf der Skala die Kraft am großen Kolben in N. Reibung wird vernachlässigt.',
        min: 0,
        max: 300,
        step: 10,
        labelStep: 50,
        value: 150,
        eps: 5,
        solution: '150 N',
        explanation:
          'Die Flächen verhalten sich wie 20 cm² : 4 cm² = 5. Die Kräfte verhalten sich genauso: F₂ = 5 · 30 N = 150 N. (Druck: 30 N : 4 cm² = 7,5 N/cm²; 7,5 N/cm² · 20 cm² = 150 N.)',
      }),
      'hy-zahlenstrahl-kraft',
      'In einer eingeschlossenen Flüssigkeit gilt F₁ / A₁ = F₂ / A₂. Aus drei bekannten Größen lässt sich die vierte berechnen.',
    ),
)

// ═══ 3. Schweredruck in Flüssigkeiten ══════════════════════════════════════════
// Abgrenzung zu ph-k8-lb1-fluide (nur „je tiefer, desto größer“): hier p = ρ · g · h quantitativ,
// Abhängigkeiten (Tiefe, Dichte, nicht Gefäßform), Kräfte auf Flächen, Diagramme.
// Schweredruck stets ohne Luftdruck; ρ(Wasser) = 1000 kg/m³, g = 10 N/kg.

const schweredruck: Topic['generate'] = mixedVariants(
  (rng) => {
    const s = pick(rng, [
      {
        id: 'sprungbecken',
        q: 'Ein Sprungbecken ist 5,0 m tief. Wie groß ist der Schweredruck des Wassers auf dem Beckenboden in Pa? Rechne mit ρ = 1 000 kg/m³ und g = 10 N/kg. Der Luftdruck bleibt unberücksichtigt.',
        v: 50000,
        expl: 'p = ρ · g · h = 1 000 kg/m³ · 10 N/kg · 5,0 m = 50 000 Pa.',
      },
      {
        id: 'stausee',
        q: 'Ein Stausee ist an der Staumauer 40 m tief. Wie groß ist der Schweredruck des Wassers am Fuß der Mauer in Pa? Rechne mit ρ = 1 000 kg/m³ und g = 10 N/kg. Der Luftdruck bleibt unberücksichtigt.',
        v: 400000,
        expl: 'p = ρ · g · h = 1 000 kg/m³ · 10 N/kg · 40 m = 400 000 Pa.',
      },
      {
        id: 'taucher',
        q: 'Ein Sporttaucher befindet sich in einem See in 18 m Tiefe. Welchen Schweredruck übt das Wasser dort aus (in Pa)? Rechne mit ρ = 1 000 kg/m³ und g = 10 N/kg. Der Luftdruck bleibt unberücksichtigt.',
        v: 180000,
        expl: 'p = ρ · g · h = 1 000 kg/m³ · 10 N/kg · 18 m = 180 000 Pa.',
      },
    ])
    return valueTask({
      question: s.q,
      answerKind: 'integer',
      unit: 'Pa',
      value: s.v,
      solution: `${fmt(s.v)} Pa`,
      explanation: s.expl,
      fachwissen: {
        text: 'Der Schweredruck in einer ruhenden Flüssigkeit berechnet sich aus der Dichte ρ der Flüssigkeit, dem Ortsfaktor g und der Tiefe h unter der Oberfläche: p = ρ · g · h. Die Tiefe muss dabei in Metern eingesetzt werden.',
      },
      dedupeKey: `${KEY}-sd-wasser-${s.id}`,
    })
  },
  (rng) => {
    const s = pick(rng, [
      {
        id: 'meer',
        q: 'Ein Forschungs-U-Boot taucht im Meer 200 m tief (Dichte des Meerwassers 1 030 kg/m³). Wie groß ist dort der Schweredruck des Wassers in Pa? Rechne mit g = 10 N/kg. Der Luftdruck bleibt unberücksichtigt.',
        v: 2060000,
        expl: 'p = ρ · g · h = 1 030 kg/m³ · 10 N/kg · 200 m = 2 060 000 Pa.',
      },
      {
        id: 'oel',
        q: 'Ein Vorratstank ist 4,0 m hoch mit Speiseöl gefüllt (Dichte 920 kg/m³). Wie groß ist der Schweredruck am Boden des Tanks in Pa? Rechne mit g = 10 N/kg. Der Luftdruck bleibt unberücksichtigt.',
        v: 36800,
        expl: 'p = ρ · g · h = 920 kg/m³ · 10 N/kg · 4,0 m = 36 800 Pa.',
      },
      {
        id: 'quecksilber',
        q: 'Ein Gefäß ist 30 cm hoch mit Quecksilber gefüllt (Dichte 13 600 kg/m³). Wie groß ist der Schweredruck am Boden in Pa? Rechne mit g = 10 N/kg. Der Luftdruck bleibt unberücksichtigt.',
        v: 40800,
        expl: 'Höhe: 30 cm = 0,30 m. p = ρ · g · h = 13 600 kg/m³ · 10 N/kg · 0,30 m = 40 800 Pa.',
      },
    ])
    return valueTask({
      question: s.q,
      answerKind: 'integer',
      unit: 'Pa',
      value: s.v,
      solution: `${fmt(s.v)} Pa`,
      explanation: s.expl,
      fachwissen: {
        text: 'Bei gleicher Tiefe ist der Schweredruck umso größer, je größer die Dichte der Flüssigkeit ist: p = ρ · g · h. Quecksilber hat eine etwa 13,6-mal so große Dichte wie Wasser und erzeugt daher in derselben Tiefe einen 13,6-mal so großen Druck. Die Höhe muss in Metern eingesetzt werden.',
      },
      dedupeKey: `${KEY}-sd-fluessigkeit-${s.id}`,
    })
  },
  (rng) => {
    const s = pick(rng, [
      {
        id: 'see',
        q: 'Ein Tauchcomputer misst in einem See einen Schweredruck von 250 000 Pa (ohne Luftdruck). In welcher Tiefe befindet sich der Taucher? Gib die Tiefe in m an. Rechne mit ρ = 1 000 kg/m³ und g = 10 N/kg.',
        v: 25,
        expl: 'Gesucht ist die Tiefe: h = p : (ρ · g) = 250 000 Pa : (1 000 kg/m³ · 10 N/kg) = 25 m.',
      },
      {
        id: 'turm',
        q: 'Im Keller eines Hauses herrscht am geschlossenen Hahn der Wasserdruck 450 000 Pa, der allein vom Wasserstand im Wasserturm herrührt. Wie hoch über dem Hahn steht der Wasserspiegel im Turm? Gib die Höhe in m an. Rechne mit ρ = 1 000 kg/m³ und g = 10 N/kg.',
        v: 45,
        expl: 'Gesucht ist die Höhe der Wassersäule: h = p : (ρ · g) = 450 000 Pa : (1 000 kg/m³ · 10 N/kg) = 45 m.',
      },
    ])
    return valueTask({
      question: s.q,
      answerKind: 'integer',
      unit: 'm',
      value: s.v,
      solution: `${s.v} m`,
      explanation: s.expl,
      fachwissen: {
        text: 'Aus p = ρ · g · h folgt für die Tiefe h = p / (ρ · g). Mit einem Druckmesser kann man daher Tiefen und Füllhöhen bestimmen, wenn die Dichte der Flüssigkeit bekannt ist.',
      },
      dedupeKey: `${KEY}-sd-tiefe-${s.id}`,
    })
  },
  (rng) => {
    const s = pick(rng, [
      {
        id: 'trommelfell',
        q: 'Ein Schnorchler taucht 10 m tief. Sein Trommelfell hat die Fläche 0,7 cm². Mit welcher Kraft drückt das Wasser dort allein durch den Schweredruck auf das Trommelfell? Gib die Kraft in N an. Rechne mit ρ = 1 000 kg/m³ und g = 10 N/kg.',
        v: 7,
        expl: 'Schweredruck: p = 1 000 kg/m³ · 10 N/kg · 10 m = 100 000 Pa = 10 N/cm². Kraft: F = p · A = 10 N/cm² · 0,7 cm² = 7 N.',
      },
      {
        id: 'stopfen',
        q: 'Eine Badewanne ist 40 cm hoch mit Wasser gefüllt. Der Stöpsel im Boden hat die Fläche 20 cm². Mit welcher Kraft drückt das Wasser auf den Stöpsel (ohne Luftdruck)? Gib die Kraft in N an. Rechne mit ρ = 1 000 kg/m³ und g = 10 N/kg.',
        v: 8,
        expl: 'Schweredruck: p = 1 000 kg/m³ · 10 N/kg · 0,40 m = 4 000 Pa. Fläche: 20 cm² = 0,002 m². Kraft: F = p · A = 4 000 Pa · 0,002 m² = 8 N.',
      },
    ])
    return valueTask({
      question: s.q,
      answerKind: 'integer',
      unit: 'N',
      value: s.v,
      solution: `${s.v} N`,
      explanation: s.expl,
      fachwissen: {
        text: 'Die Kraft, mit der eine Flüssigkeit auf eine Fläche drückt, erhält man aus F = p · A, wobei p der Schweredruck in dieser Tiefe ist. Die Kraft wirkt senkrecht auf die Fläche. Für kleine Flächen ist die Kraft klein, für große Flächen wie Schleusentore oder Staumauern sehr groß.',
      },
      dedupeKey: `${KEY}-sd-kraft-${s.id}`,
    })
  },
  (rng) =>
    mc(rng, {
      key: 'sd-gefaessformen',
      q: 'Drei Gefäße haben verschiedene Formen: ein schlanker Zylinder, ein breiter Topf und eine Flasche, die sich nach oben verengt. Alle sind 20 cm hoch mit Wasser gefüllt. Wie vergleichst du den Schweredruck an den Böden?',
      correct: 'Er ist an allen drei Böden gleich groß.',
      wrong: [
        'Im breiten Topf ist er am größten, weil dort mehr Wasser über dem Boden steht.',
        'Im schlanken Zylinder ist er am größten, weil das Wasser dort stärker zusammengedrückt wird.',
        'In der Flasche ist er am kleinsten, weil sich das Gefäß nach oben verengt.',
      ],
      expl:
        'Der Schweredruck hängt nur von der Dichte der Flüssigkeit, vom Ortsfaktor und von der Füllhöhe ab: p = 1 000 kg/m³ · 10 N/kg · 0,20 m = 2 000 Pa. Die Form des Gefäßes und die Menge des Wassers spielen keine Rolle.',
      fw: 'Der Schweredruck am Boden wird durch die Flüssigkeit über dem Boden verursacht und folgt aus p = ρ · g · h. Beim Vergleich verschiedener Gefäße prüft man, welche dieser Größen sich tatsächlich unterscheiden.',
    }),
  () =>
    valueTask({
      question:
        'Zwei Gefäße sind 20 cm hoch mit Wasser gefüllt. Gefäß A hat eine Bodenfläche von 10 cm², Gefäß B eine Bodenfläche von 40 cm². Mit welcher Kraft drückt das Wasser auf den Boden von Gefäß B? Gib die Kraft in N an. Rechne mit ρ = 1 000 kg/m³ und g = 10 N/kg.',
      answerKind: 'integer',
      unit: 'N',
      value: 8,
      solution: '8 N',
      explanation:
        'Der Schweredruck ist in beiden Gefäßen gleich: p = 1 000 kg/m³ · 10 N/kg · 0,20 m = 2 000 Pa. Gefäß B: A = 40 cm² = 0,004 m², also F = 2 000 Pa · 0,004 m² = 8 N. Gefäß A käme nur auf 2 N.',
      fachwissen: {
        text: 'Bei gleicher Füllhöhe ist der Druck am Boden gleich, aber die Kraft auf den Boden hängt zusätzlich von der Bodenfläche ab: F = p · A. Die Bodenfläche muss dabei in m² eingesetzt werden.',
      },
      dedupeKey: `${KEY}-sd-bodenkraft`,
    }),
  (rng) =>
    dragDropSortTask({
      question:
        'Vier Flüssigkeitssäulen stehen in senkrechten Rohren. Ordne sie nach dem Schweredruck am Rohrboden, der kleinste Druck zuerst.',
      items: [
        { label: 'Wasser, 6 m hoch', value: 0 },
        { label: 'Quecksilber (13,6 g/cm³), 0,5 m hoch', value: 1 },
        { label: 'Alkohol (0,80 g/cm³), 10 m hoch', value: 2 },
        { label: 'Wasser, 12 m hoch', value: 3 },
      ],
      correctOrder: [0, 1, 2, 3],
      solution: 'Wasser 6 m < Quecksilber 0,5 m < Alkohol 10 m < Wasser 12 m',
      explanation:
        'Mit g = 10 N/kg: Wasser 6 m: 1 000 · 10 · 6 = 60 000 Pa. Quecksilber 0,5 m: 13 600 · 10 · 0,5 = 68 000 Pa. Alkohol 10 m: 800 · 10 · 10 = 80 000 Pa. Wasser 12 m: 1 000 · 10 · 12 = 120 000 Pa.',
      fachwissen: {
        text: 'Für den Vergleich von Schweredrücken muss man Dichte und Höhe zusammen betrachten, denn p = ρ · g · h. Eine dichte Flüssigkeit in kleiner Höhe kann denselben Druck erzeugen wie eine leichte Flüssigkeit in großer Höhe.',
      },
      dedupeKey: `${KEY}-sd-vier-saeulen`,
      rng,
    }),
  (rng) => {
    const s = pick(rng, [
      {
        id: 'wasser',
        q: 'Zeichne den Graphen des Schweredrucks von Wasser: waagerecht die Tiefe in m (bis 5 m), senkrecht der Schweredruck in kPa (1 kPa = 1 000 Pa). Rechne mit ρ = 1 000 kg/m³ und g = 10 N/kg.',
        y2: 50,
        sol: 'Gerade durch (0|0) und (5|50)',
        expl: 'In Wasser nimmt der Druck je Meter um 10 000 Pa = 10 kPa zu. Bei 0 m sind es 0 kPa, bei 5 m 50 kPa: Gerade durch (0|0) und (5|50).',
      },
      {
        id: 'oel',
        q: 'Zeichne den Graphen des Schweredrucks von Alkohol mit der Dichte 800 kg/m³: waagerecht die Tiefe in m (bis 5 m), senkrecht der Schweredruck in kPa (1 kPa = 1 000 Pa). Rechne mit g = 10 N/kg.',
        y2: 40,
        sol: 'Gerade durch (0|0) und (5|40)',
        expl: 'In Alkohol nimmt der Druck je Meter um 800 · 10 Pa = 8 000 Pa = 8 kPa zu. Bei 0 m sind es 0 kPa, bei 5 m 40 kPa: Gerade durch (0|0) und (5|40).',
      },
    ])
    return tag(
      coordinateDrawTask({
        question: s.q,
        solutionScene: sceneLine(0, 0, 5, s.y2, 5, 50),
        allowedTools: ['select', 'line', 'delete'],
        instruction: 'Werkzeug Gerade: tippe zwei Punkte, die auf der Geraden liegen.',
        snap: 'integer',
        solution: s.sol,
        explanation: s.expl,
      }),
      `sd-diagramm-zeichnen-${s.id}`,
      'Der Schweredruck folgt aus p = ρ · g · h. Berechnet man ihn für zwei verschiedene Tiefen, ist der Graph durch diese beiden Punkte festgelegt.',
    )
  },
  () =>
    tag(
      coordinateClickTask({
        question:
          'Im Diagramm ist für einen See waagerecht die Tiefe in m und senkrecht der Schweredruck in kPa aufgetragen. Der Messpunkt P(1|10) ist eingezeichnet. Wo liegt der Punkt für den Schweredruck 40 kPa?',
        x: 4,
        y: 40,
        xRange: [0, 8],
        yRange: [0, 60],
        cellSize: 24,
        markers: [{ x: 1, y: 10, label: 'P' }],
        instruction: 'Tippe auf den gesuchten Punkt im Diagramm:',
        solution: '(4|40)',
        explanation:
          'Der Schweredruck ist proportional zur Tiefe. Aus 10 kPa in 1 m Tiefe folgt: 40 kPa gehören zu 4 m Tiefe. Probe: 1 000 · 10 · 4 = 40 000 Pa.',
      }),
      'sd-diagramm-lesen',
      'Der Schweredruck folgt aus p = ρ · g · h. Aus einem bekannten Messpunkt und diesem Zusammenhang lassen sich weitere Punkte des Diagramms bestimmen.',
    ),
  (rng) =>
    mc(rng, {
      key: 'sd-tiefer-tauchen',
      q: 'Ein Taucher sinkt von 10 m Tiefe auf 30 m Tiefe. Wie ändert sich der Schweredruck des Wassers (ohne Luftdruck)?',
      correct: 'Er wird dreimal so groß.',
      wrong: [
        'Er wird doppelt so groß, weil die Tiefe um 20 m zunimmt.',
        'Er wird neunmal so groß, weil die Tiefe dreimal so groß ist.',
        'Er bleibt gleich, weil sich die Dichte des Wassers nicht ändert.',
      ],
      expl:
        'Der Schweredruck ist proportional zur Tiefe. In 10 m Tiefe sind es 100 000 Pa, in 30 m Tiefe 300 000 Pa. Die Tiefe wird dreimal so groß, also wird auch der Druck dreimal so groß.',
      fw: 'Der Schweredruck folgt aus p = ρ · g · h. Um zwei Tiefen zu vergleichen, setzt man beide in diese Formel ein und achtet darauf, welche Größen gleich bleiben.',
    }),
  () =>
    ms({
      key: 'sd-abhaengigkeiten',
      q: 'Wovon hängt der Schweredruck am Boden eines mit Flüssigkeit gefüllten Gefäßes ab? (mehrere möglich)',
      correct: ['von der Dichte der Flüssigkeit', 'von der Füllhöhe', 'vom Ortsfaktor g'],
      wrong: ['von der Form des Gefäßes', 'von der Größe der Bodenfläche', 'von der gesamten Flüssigkeitsmenge'],
      solution: 'Dichte, Füllhöhe, Ortsfaktor',
      expl:
        'Der Schweredruck ergibt sich aus p = ρ · g · h. Gefäßform, Bodenfläche und gesamte Menge kommen darin nicht vor.',
      fw: 'Der Schweredruck wird durch die Flüssigkeit über der betrachteten Stelle verursacht und folgt aus p = ρ · g · h. Von der Kraft auf den Boden unterscheidet man ihn mit F = p · A.',
    }),
  (rng) =>
    mc(rng, {
      key: 'sd-staumauer',
      q: 'Staumauern sind am Fuß viel dicker als an der Krone. Wie erklärt man das?',
      correct: 'Der Schweredruck nimmt mit der Tiefe zu, deshalb wirkt unten die größte Kraft auf die Mauer.',
      wrong: [
        'Das Wasser fließt unten schneller und trägt die Mauer ab.',
        'Die Mauer erfährt unten einen größeren Auftrieb und muss deshalb schwerer sein.',
        'Die Dichte des Wassers nimmt nach oben zu, daher braucht man oben weniger Material.',
      ],
      expl:
        'Je tiefer das Wasser steht, desto größer ist der Schweredruck gegen die Mauer. Unten wirkt deshalb pro Fläche die größte Kraft, und die Mauer muss dort am stärksten gebaut sein.',
      fw: 'Der Schweredruck wirkt senkrecht auf jede Wand, die mit der Flüssigkeit in Berührung ist. Für die Belastung einer Mauer kommt es auf die Kraft an, die sich aus Druck und Fläche ergibt: F = p · A.',
    }),
  (rng) =>
    mc(rng, {
      key: 'sd-pet-loecher',
      q: 'In eine volle Plastikflasche sind in drei verschiedenen Höhen kleine, gleiche Löcher gebohrt. Welcher Wasserstrahl spritzt am weitesten?',
      correct: 'Der Strahl aus dem untersten Loch, weil dort der Schweredruck am größten ist.',
      wrong: [
        'Der Strahl aus dem obersten Loch, weil das Wasser dort am wenigsten gebremst wird.',
        'Alle Strahlen spritzen gleich weit, weil überall dasselbe Wasser ist.',
        'Der Strahl aus dem mittleren Loch, weil er in der Mitte der Wassersäule liegt.',
      ],
      expl:
        'Unten ist die Wassersäule über dem Loch am höchsten, daher ist der Schweredruck am größten und das Wasser wird am kräftigsten herausgedrückt.',
      fw: 'Der Schweredruck bestimmt, wie stark eine Flüssigkeit durch eine Öffnung herausgedrückt wird. Er folgt aus p = ρ · g · h, wobei h die Höhe der Flüssigkeit über der Öffnung ist.',
    }),
  (rng) =>
    mc(rng, {
      key: 'sd-totes-meer',
      q: 'Zwei Taucher tauchen gleich tief, der eine in einem Süßwassersee (Dichte 1,0 g/cm³), der andere im Toten Meer (Dichte etwa 1,2 g/cm³). Wo ist der Schweredruck größer?',
      correct: 'Im Toten Meer, weil die Salzlösung eine größere Dichte hat.',
      wrong: [
        'Im Süßwassersee, weil Süßwasser reiner und „schwerer“ ist.',
        'Er ist gleich, weil beide in derselben Tiefe tauchen.',
        'Im Süßwassersee, weil Salz die Dichte verkleinert.',
      ],
      expl:
        'Der Schweredruck ist proportional zur Dichte. In 10 m Tiefe sind es im See 100 000 Pa und im Toten Meer etwa 120 000 Pa, denn die Salzlösung hat die größere Dichte.',
      fw: 'Der Schweredruck hängt nach p = ρ · g · h von der Dichte der Flüssigkeit, vom Ortsfaktor und von der Tiefe ab. Gelöste Stoffe wie Salz verändern die Dichte einer Lösung gegenüber reinem Wasser.',
    }),
  (rng) =>
    pairs(rng, {
      key: 'sd-tiefe-druck',
      q: 'Ordne jeder Tiefe in einem See den Schweredruck des Wassers zu (ohne Luftdruck, g = 10 N/kg).',
      left: ['2 m', '5 m', '12 m', '30 m'],
      right: ['20 kPa', '50 kPa', '120 kPa', '300 kPa'],
      expl:
        'In Wasser nimmt der Druck je Meter um 10 kPa zu: 2 m → 20 kPa, 5 m → 50 kPa, 12 m → 120 kPa, 30 m → 300 kPa.',
      fw: 'Der Schweredruck folgt aus p = ρ · g · h, für Wasser mit ρ = 1 000 kg/m³. Weil 1 kPa = 1 000 Pa sind, liefert die Rechnung für große Tiefen handliche Zahlen in kPa.',
      instr: 'Ziehe die Verbindung von jeder Tiefe zum passenden Druck.',
    }),
  () =>
    barChartTask({
      question:
        'Vier Flüssigkeiten stehen jeweils 5,0 m hoch in einem Tank: Benzin (0,70 g/cm³), Alkohol (0,80 g/cm³), Wasser (1,00 g/cm³) und Salzlösung (1,20 g/cm³). Stelle den Schweredruck am Tankboden in kPa dar (1 kPa = 1 000 Pa, ohne Luftdruck). Rechne mit g = 10 N/kg.',
      categories: ['Benzin', 'Alkohol', 'Wasser', 'Salzlösung'],
      data: [35, 40, 50, 60],
      yMax: 60,
      step: 5,
      yLabel: 'Schweredruck in kPa',
      solution: 'Benzin 35 kPa, Alkohol 40 kPa, Wasser 50 kPa, Salzlösung 60 kPa',
      explanation:
        'Mit p = ρ · g · h und h = 5,0 m: Benzin 700 · 10 · 5 = 35 000 Pa, Alkohol 800 · 10 · 5 = 40 000 Pa, Wasser 1 000 · 10 · 5 = 50 000 Pa, Salzlösung 1 200 · 10 · 5 = 60 000 Pa.',
      dedupeKey: `${KEY}-sd-tank-diagramm`,
    }),
  () =>
    tag(
      numberLineTask({
        question:
          'Ein Rettungstaucher arbeitet in 15 m Tiefe in einem See. Markiere auf der Skala den Schweredruck des Wassers in kPa (1 kPa = 1 000 Pa, ohne Luftdruck). Rechne mit ρ = 1 000 kg/m³ und g = 10 N/kg.',
        min: 0,
        max: 300,
        step: 10,
        labelStep: 50,
        value: 150,
        eps: 5,
        solution: '150 kPa',
        explanation: 'p = ρ · g · h = 1 000 kg/m³ · 10 N/kg · 15 m = 150 000 Pa = 150 kPa.',
      }),
      'sd-zahlenstrahl-kpa',
      'Der Schweredruck folgt aus p = ρ · g · h. Weil 1 kPa = 1 000 Pa sind, teilt man das Ergebnis in Pa durch 1 000, um es in kPa anzugeben.',
    ),
  (rng) =>
    pairs(rng, {
      key: 'sd-aenderung-wirkung',
      q: 'Wie ändert sich der Schweredruck am Gefäßboden bei der jeweiligen Veränderung? Es ändert sich jeweils nur die genannte Größe.',
      left: [
        'Das Gefäß wird bei gleicher Füllhöhe breiter.',
        'Wasser wird durch Salzlösung gleicher Höhe ersetzt.',
        'Die Füllhöhe wird halbiert.',
        'Die Füllhöhe wird verdoppelt.',
      ],
      right: [
        'Der Schweredruck bleibt gleich.',
        'Der Schweredruck nimmt zu, verdoppelt sich aber nicht.',
        'Der Schweredruck halbiert sich.',
        'Der Schweredruck verdoppelt sich.',
      ],
      cause: ['Veränderung', 'Wirkung'],
      expl:
        'Nach p = ρ · g · h ändert sich der Druck nur, wenn sich Dichte oder Füllhöhe ändern. Die Gefäßbreite kommt nicht vor. Salzlösung hat mit etwa 1,2 g/cm³ eine größere, aber nicht doppelte Dichte. Halbe Höhe bedeutet halber Druck, doppelte Höhe doppelten Druck.',
      fw: 'Der Schweredruck folgt aus p = ρ · g · h. Für jede Veränderung prüft man, welche der drei Größen ρ, g und h sich dabei ändert und wie.',
    }),
  () =>
    ms({
      key: 'sd-anwendungen',
      q: 'Welche Beobachtungen lassen sich mit dem Schweredruck des Wassers erklären? (mehrere möglich)',
      correct: [
        'Beim Tauchen spürt man in der Tiefe zunehmend Druck auf den Ohren.',
        'Ein Wasserturm erzeugt in den Leitungen der Häuser einen hohen Wasserdruck.',
        'Tiefsee-Tauchboote haben besonders dicke Wände.',
      ],
      wrong: [
        'Ein Stein sinkt im Wasser nach unten.',
        'Ein Holzstück bleibt an der Wasseroberfläche.',
      ],
      solution: 'Ohrendruck beim Tauchen, Wasserturm, dicke Wände von Tiefsee-Tauchbooten',
      expl:
        'Je tiefer unter der Wasseroberfläche, desto größer ist der Schweredruck. Das erklärt den Druck auf den Ohren, den Leitungsdruck durch die Höhe des Wasserturms und die stabilen Wände der Tauchboote. Sinken und Schwimmen erklärt man dagegen mit den Dichten.',
      fw: 'Der Schweredruck entsteht durch die Gewichtskraft der Flüssigkeit über einer Stelle und folgt aus p = ρ · g · h. Er wirkt senkrecht auf jede Fläche, die mit der Flüssigkeit in Berührung ist.',
    }),
)

// ═══ 4. Statischer Auftrieb ════════════════════════════════════════════════════
// Abgrenzung zu ph-k8-lb1-fluide (nur „Auftrieb durch verdrängte Flüssigkeit“): hier Kraftmesserversuche
// (meterReadTask), F_A = ρ · g · V, Entstehung aus dem Schweredruck, Einflussgrößen. Ob ein Körper
// sinkt, schwebt oder schwimmt, gehört zu ph-k8-lb1-schwimmen.

interface KraftmesserOpts {
  key: string
  q: string
  mode: 'read' | 'set'
  max: number
  major: number
  minor: number
  value: number
  expl: string
  fw: string
}

/** Federkraftmesser (0 … max N): Anzeige ablesen oder einstellen. */
const kraftmesser = (o: KraftmesserOpts): Task =>
  withFw(
    meterReadTask({
      question: o.q,
      instrument: 'kraftmesser',
      mode: o.mode,
      min: 0,
      max: o.max,
      majorStep: o.major,
      minorStep: o.minor,
      unit: 'N',
      value: o.value,
      range: `Messbereich 0 … ${o.max} N`,
      solution: o.mode === 'read' ? `${fmt(o.value)} N` : `Zeiger bei ${fmt(o.value)} N`,
      explanation: o.expl,
      dedupeKey: `${KEY}-${o.key}`,
    }),
    o.fw,
  )

const auftrieb: Topic['generate'] = mixedVariants(
  (rng) => {
    const s = pick(rng, [
      {
        id: 'alu-luft',
        q: 'Ein Aluminiumquader (Volumen 100 cm³) hängt in der Luft an einem Federkraftmesser. Lies die Gewichtskraft ab.',
        value: 2.7,
        expl: 'Der Zeiger steht bei 2,7 N. Zur Kontrolle: Aluminium hat die Dichte 2,7 g/cm³, die Masse beträgt 2,7 g/cm³ · 100 cm³ = 270 g = 0,27 kg, also F = 0,27 kg · 10 N/kg = 2,7 N.',
        fw: 'Ein Federkraftmesser in Luft zeigt die Gewichtskraft des Körpers an, denn der Auftrieb in Luft ist so klein, dass man ihn hier vernachlässigen kann. Die Anzeige in Luft dient als Vergleichswert für Messungen im Wasser.',
      },
      {
        id: 'alu-wasser',
        q: 'Derselbe Aluminiumquader (Volumen 100 cm³, Anzeige in Luft 2,7 N) wird jetzt ganz in Wasser getaucht. Lies die Anzeige des Kraftmessers ab.',
        value: 1.7,
        expl: 'Der Zeiger steht bei 1,7 N, also genau 1,0 N weniger als in Luft. Diese 1,0 N sind der Auftrieb: F_A = 1 000 kg/m³ · 10 N/kg · 0,000 1 m³ = 1,0 N.',
        fw: 'Taucht man einen Körper in eine Flüssigkeit, zeigt der Kraftmesser weniger an als in Luft, weil der Auftrieb nach oben zieht. Der Unterschied der beiden Anzeigen ist die Auftriebskraft: F_A = F_G (Luft) − F (Flüssigkeit).',
      },
      {
        id: 'glas-wasser',
        q: 'Ein Glaskörper (Volumen 80 cm³) zeigt in Luft am Kraftmesser 2,0 N. Jetzt hängt er ganz im Wasser. Lies die neue Anzeige ab.',
        value: 1.2,
        expl: 'Der Zeiger steht bei 1,2 N. Der Auftrieb beträgt F_A = 1 000 kg/m³ · 10 N/kg · 0,000 08 m³ = 0,8 N, und 2,0 N − 0,8 N = 1,2 N.',
        fw: 'Die Anzeige im Wasser ist kleiner als in Luft, weil der Auftrieb einen Teil der Gewichtskraft ausgleicht. Man nennt sie scheinbare Gewichtskraft. Die tatsächliche Gewichtskraft des Körpers ändert sich dabei nicht.',
      },
    ])
    return kraftmesser({
      key: `au-ablesen-${s.id}`,
      q: s.q,
      mode: 'read',
      max: 3,
      major: 1,
      minor: 0.1,
      value: s.value,
      expl: s.expl,
      fw: s.fw,
    })
  },
  (rng) => {
    const s = pick(rng, [
      {
        id: 'stein',
        q: 'Ein Stein hat in Luft die Gewichtskraft 4,0 N. Ganz in Wasser getaucht, erfährt er einen Auftrieb von 1,5 N. Stelle am Kraftmesser die Anzeige ein, die sich im Wasser ergibt.',
        max: 10, major: 2, minor: 0.5, value: 2.5,
        expl: 'Die Anzeige im Wasser ist die Gewichtskraft minus Auftrieb: 4,0 N − 1,5 N = 2,5 N. Der Zeiger muss auf 2,5 N stehen.',
      },
      {
        id: 'metall',
        q: 'Ein Metallstück (Volumen 200 cm³) hat in Luft die Gewichtskraft 6,0 N und wird ganz in Wasser getaucht. Stelle am Kraftmesser die Anzeige im Wasser ein. Rechne mit ρ = 1 000 kg/m³ und g = 10 N/kg.',
        max: 10, major: 2, minor: 0.5, value: 4,
        expl: 'Auftrieb: F_A = 1 000 kg/m³ · 10 N/kg · 0,000 2 m³ = 2,0 N. Anzeige im Wasser: 6,0 N − 2,0 N = 4,0 N. Der Zeiger muss auf 4 N stehen.',
      },
      {
        id: 'salzwasser',
        q: 'Ein Körper (Volumen 100 cm³) hat in Luft die Gewichtskraft 3,0 N und taucht ganz in eine Salzlösung der Dichte 1,2 g/cm³. Stelle am Kraftmesser die Anzeige in der Salzlösung ein. Rechne mit g = 10 N/kg.',
        max: 5, major: 1, minor: 0.2, value: 1.8,
        expl: 'Auftrieb: F_A = 1 200 kg/m³ · 10 N/kg · 0,000 1 m³ = 1,2 N. Anzeige in der Lösung: 3,0 N − 1,2 N = 1,8 N. Der Zeiger muss auf 1,8 N stehen.',
      },
    ])
    return kraftmesser({
      key: `au-einstellen-${s.id}`,
      q: s.q,
      mode: 'set',
      max: s.max,
      major: s.major,
      minor: s.minor,
      value: s.value,
      expl: s.expl,
      fw: 'Die Anzeige eines eingetauchten Körpers am Kraftmesser ist seine Gewichtskraft in Luft abzüglich der Auftriebskraft. Den Auftrieb berechnet man mit F_A = ρ · g · V, wobei ρ die Dichte der Flüssigkeit und V das Volumen des eingetauchten Körpers ist.',
    })
  },
  (rng) => {
    const s = pick(rng, [
      {
        id: 'stein',
        q: 'Ein Stein zeigt am Kraftmesser in Luft 4,5 N. Hängt er ganz im Wasser, zeigt der Kraftmesser 3,2 N. Wie groß ist die Auftriebskraft in N?',
        v: 1.3,
        expl: 'Die Auftriebskraft ist die Differenz der beiden Anzeigen: F_A = 4,5 N − 3,2 N = 1,3 N.',
      },
      {
        id: 'blei',
        q: 'Ein Bleiblock zeigt am Kraftmesser in Luft 11,3 N. Ganz in Alkohol getaucht, zeigt er 10,5 N. Wie groß ist die Auftriebskraft in N?',
        v: 0.8,
        expl: 'Die Auftriebskraft ist die Differenz der beiden Anzeigen: F_A = 11,3 N − 10,5 N = 0,8 N.',
      },
    ])
    return valueTask({
      question: s.q,
      answerKind: 'decimal',
      unit: 'N',
      value: s.v,
      eps: 0.005,
      solution: `${fmt(s.v)} N`,
      explanation: s.expl,
      fachwissen: {
        text: 'Mit einem Kraftmesser kann man den Auftrieb messen: Man liest die Gewichtskraft in Luft und die Anzeige in der Flüssigkeit ab. Die Auftriebskraft ist der Unterschied der beiden Werte: F_A = F_G − F_Fl. Sie zeigt immer nach oben.',
      },
      dedupeKey: `${KEY}-au-differenz-${s.id}`,
    })
  },
  (rng) => {
    const s = pick(rng, [
      {
        id: 'wasser',
        q: 'Ein Körper taucht ganz in Wasser (Dichte 1 000 kg/m³) und verdrängt 150 cm³. Wie groß ist die Auftriebskraft in N? Rechne mit g = 10 N/kg.',
        v: 1.5,
        unit: 'N',
        expl: 'Volumen: 150 cm³ = 0,000 15 m³. F_A = ρ · g · V = 1 000 kg/m³ · 10 N/kg · 0,000 15 m³ = 1,5 N.',
      },
      {
        id: 'alkohol',
        q: 'Ein Holzklotz wird mit 250 cm³ seines Volumens in Alkohol (Dichte 800 kg/m³) gedrückt. Wie groß ist die Auftriebskraft in N? Rechne mit g = 10 N/kg.',
        v: 2,
        unit: 'N',
        expl: 'Volumen: 250 cm³ = 0,000 25 m³. F_A = ρ · g · V = 800 kg/m³ · 10 N/kg · 0,000 25 m³ = 2,0 N.',
      },
      {
        id: 'ballon',
        q: 'Ein Ballon mit 10 m³ Volumen schwebt in Luft (Dichte 1,3 kg/m³). Wie groß ist die Auftriebskraft, die die Luft auf den Ballon ausübt, in N? Rechne mit g = 10 N/kg.',
        v: 130,
        unit: 'N',
        expl: 'Auch Gase üben Auftrieb aus. F_A = ρ · g · V = 1,3 kg/m³ · 10 N/kg · 10 m³ = 130 N.',
      },
      {
        id: 'meer',
        q: 'Ein Taucher lässt einen Behälter mit 2,0 Litern Volumen ganz ins Meerwasser (Dichte 1 030 kg/m³) sinken. Wie groß ist die Auftriebskraft in N? Rechne mit g = 10 N/kg.',
        v: 20.6,
        unit: 'N',
        expl: 'Volumen: 2,0 l = 0,002 m³. F_A = ρ · g · V = 1 030 kg/m³ · 10 N/kg · 0,002 m³ = 20,6 N.',
      },
    ])
    return valueTask({
      question: s.q,
      answerKind: 'decimal',
      unit: s.unit,
      value: s.v,
      eps: 0.005,
      solution: `${fmt(s.v)} ${s.unit}`,
      explanation: s.expl,
      fachwissen: {
        text: 'Die Auftriebskraft ist die Gewichtskraft der verdrängten Flüssigkeit oder des verdrängten Gases: F_A = ρ · g · V. Dabei ist ρ die Dichte des umgebenden Mediums und V das Volumen des eingetauchten Körperteils. Das Volumen muss in m³ eingesetzt werden.',
      },
      dedupeKey: `${KEY}-au-formel-${s.id}`,
    })
  },
  () =>
    valueTask({
      question:
        'Ein Würfel mit der Kantenlänge 10 cm hängt ganz im Wasser. Seine Oberseite liegt in 20 cm Tiefe, seine Unterseite in 30 cm Tiefe. Das Wasser drückt von oben mit 20 N auf den Würfel und von unten mit 30 N. Wie groß ist die resultierende Kraft des Wassers auf den Würfel in N?',
      answerKind: 'integer',
      unit: 'N',
      value: 10,
      solution: '10 N nach oben',
      explanation:
        'Der Druck unten ist größer als oben, daher ist auch die Kraft von unten größer: 30 N − 20 N = 10 N, nach oben gerichtet. Probe: F_A = 1 000 kg/m³ · 10 N/kg · 0,001 m³ = 10 N.',
      fachwissen: {
        text: 'Der Auftrieb entsteht, weil der Schweredruck mit der Tiefe zunimmt: Auf die Unterseite eines Körpers drückt die Flüssigkeit stärker als auf die Oberseite. Die Differenz dieser beiden Kräfte ist die Auftriebskraft und zeigt nach oben. Die seitlichen Kräfte heben sich gegenseitig auf.',
      },
      dedupeKey: `${KEY}-au-druckdifferenz`,
    }),
  (rng) => {
    const s = pick(rng, [
      {
        id: 'ueberlauf',
        q: 'Ein Körper wird in ein randvolles Überlaufgefäß getaucht. Im Auffangbecher sammeln sich 80 g Wasser. Wie groß ist die Auftriebskraft auf den Körper in N? Rechne mit g = 10 N/kg.',
        v: 0.8,
        expl: 'Die Auftriebskraft ist so groß wie die Gewichtskraft des verdrängten Wassers: F_A = 0,080 kg · 10 N/kg = 0,8 N.',
      },
      {
        id: 'kugel',
        q: 'Eine Kugel wird vollständig in ein Überlaufgefäß getaucht. Das übergelaufene Wasser hat die Masse 250 g. Wie groß ist die Auftriebskraft auf die Kugel in N? Rechne mit g = 10 N/kg.',
        v: 2.5,
        expl: 'Die Auftriebskraft ist so groß wie die Gewichtskraft des verdrängten Wassers: F_A = 0,250 kg · 10 N/kg = 2,5 N.',
      },
    ])
    return valueTask({
      question: s.q,
      answerKind: 'decimal',
      unit: 'N',
      value: s.v,
      eps: 0.005,
      solution: `${fmt(s.v)} N`,
      explanation: s.expl,
      fachwissen: {
        text: 'Nach dem Prinzip des Archimedes ist die Auftriebskraft gleich der Gewichtskraft der verdrängten Flüssigkeit. Im Überlaufversuch fängt man genau diese verdrängte Flüssigkeit auf und bestimmt ihre Masse. Daraus ergibt sich F = m · g.',
      },
      dedupeKey: `${KEY}-au-ueberlauf-${s.id}`,
    })
  },
  () =>
    ms({
      key: 'au-einflussgroessen',
      q: 'Ein Körper wird ganz in eine Flüssigkeit getaucht. Wovon hängt seine Auftriebskraft ab? (mehrere möglich)',
      correct: [
        'von der Dichte der Flüssigkeit',
        'vom Volumen des Körpers',
        'vom Ortsfaktor g',
      ],
      wrong: [
        'von der Dichte des Körpers',
        'von der Masse des Körpers',
        'von der Tiefe, in der der Körper hängt',
      ],
      solution: 'Dichte der Flüssigkeit, Volumen des Körpers, Ortsfaktor',
      expl:
        'Die Auftriebskraft F_A = ρ_Fl · g · V enthält nur die Flüssigkeitsdichte, den Ortsfaktor und das verdrängte Volumen. Das Material und die Masse des Körpers kommen darin nicht vor, und die Tiefe ändert nichts.',
      fw: 'Die Auftriebskraft lässt sich mit F_A = ρ · g · V berechnen. Dabei ist ρ die Dichte des umgebenden Mediums und V das Volumen des eingetauchten Körperteils. Alle anderen Eigenschaften des Körpers kommen in dieser Formel nicht vor.',
    }),
  (rng) =>
    mc(rng, {
      key: 'au-tiefe',
      q: 'Eine Kugel hängt ganz im Wasser an einem Faden. Sie wird von 0,5 m Tiefe auf 2 m Tiefe abgesenkt. Wie ändert sich die Auftriebskraft?',
      correct: 'Sie bleibt gleich.',
      wrong: [
        'Sie wird größer, weil der Schweredruck mit der Tiefe zunimmt.',
        'Sie wird kleiner, weil das Wasser unten stärker zusammengedrückt wird.',
        'Sie wird viermal so groß, weil die Tiefe viermal so groß ist.',
      ],
      expl:
        'Mit der Tiefe wachsen die Kräfte auf Ober- und Unterseite gleich stark. Ihre Differenz bleibt unverändert. Auch Volumen und Flüssigkeitsdichte ändern sich nicht, daher ist der Auftrieb in jeder Tiefe gleich.',
      fw: 'Die Auftriebskraft eines vollständig eingetauchten Körpers lässt sich mit F_A = ρ · g · V berechnen. Sie hängt mit dem Schweredruck zusammen, der auf die Oberfläche des Körpers wirkt.',
    }),
  (rng) =>
    mc(rng, {
      key: 'au-entstehung',
      q: 'Wie entsteht die Auftriebskraft auf einen Körper in einer Flüssigkeit?',
      correct: 'Der Druck auf die Unterseite ist größer als auf die Oberseite, deshalb ergibt sich eine Kraft nach oben.',
      wrong: [
        'Die Flüssigkeit drückt nur von unten gegen den Körper.',
        'Die Flüssigkeit zieht den Körper wie ein Magnet nach oben.',
        'Der Körper verliert in der Flüssigkeit einen Teil seiner Masse.',
      ],
      expl:
        'Die Flüssigkeit drückt von allen Seiten gegen den Körper. Weil der Schweredruck mit der Tiefe wächst, ist die Kraft auf die Unterseite größer als die auf die Oberseite. Die Differenz zeigt nach oben und ist die Auftriebskraft.',
      fw: 'Die Flüssigkeit drückt mit dem Schweredruck auf die gesamte Oberfläche eines eingetauchten Körpers. Der Schweredruck hängt von der Tiefe ab: p = ρ · g · h. Die Masse eines Körpers ändert sich beim Eintauchen nicht.',
    }),
  (rng) =>
    dragDropSortTask({
      question:
        'Vier Körper werden vollständig unter Wasser gehalten. Ordne sie nach der Auftriebskraft, die auf sie wirkt, der kleinste Auftrieb zuerst.',
      items: [
        { label: 'Aluminiumwürfel, Volumen 20 cm³', value: 0 },
        { label: 'Bleikugel, Volumen 50 cm³', value: 1 },
        { label: 'Styroporblock, Volumen 120 cm³', value: 2 },
        { label: 'Eichenklotz, Volumen 300 cm³', value: 3 },
      ],
      correctOrder: [0, 1, 2, 3],
      solution: 'Aluminiumwürfel < Bleikugel < Styroporblock < Eichenklotz',
      explanation:
        'Im selben Wasser entscheidet nur das Volumen: 20 cm³ → 0,2 N, 50 cm³ → 0,5 N, 120 cm³ → 1,2 N, 300 cm³ → 3,0 N (je 1 000 kg/m³ · 10 N/kg · V). Das Material spielt keine Rolle.',
      fachwissen: {
        text: 'Die Auftriebskraft eines vollständig eingetauchten Körpers folgt aus F_A = ρ · g · V. Zum Vergleich mehrerer Körper in derselben Flüssigkeit prüft man, welche Größen dieser Formel sich unterscheiden.',
      },
      dedupeKey: `${KEY}-au-volumen-sortieren`,
      rng,
    }),
  (rng) => {
    const s = pick(rng, [
      {
        id: 'wasser',
        q: 'Ein Körper wird ganz in Wasser getaucht. Zeichne den Graphen, der die Auftriebskraft (senkrecht, in N) in Abhängigkeit vom Körpervolumen (waagerecht, in 100 cm³) zeigt. Rechne mit ρ = 1 000 kg/m³ und g = 10 N/kg.',
        y2: 5,
        sol: 'Gerade durch (0|0) und (5|5)',
        expl: 'Für 100 cm³ = 0,000 1 m³ beträgt die Auftriebskraft in Wasser 1 000 · 10 · 0,000 1 N = 1 N. Bei 500 cm³ sind es 5 N: Gerade durch (0|0) und (5|5).',
      },
      {
        id: 'alkohol',
        q: 'Ein Körper wird ganz in Alkohol (Dichte 800 kg/m³) getaucht. Zeichne den Graphen, der die Auftriebskraft (senkrecht, in N) in Abhängigkeit vom Körpervolumen (waagerecht, in 100 cm³) zeigt. Rechne mit g = 10 N/kg.',
        y2: 4,
        sol: 'Gerade durch (0|0) und (5|4)',
        expl: 'Für 100 cm³ = 0,000 1 m³ beträgt die Auftriebskraft in Alkohol 800 · 10 · 0,000 1 N = 0,8 N. Bei 500 cm³ sind es 4 N: Gerade durch (0|0) und (5|4).',
      },
    ])
    return tag(
      coordinateDrawTask({
        question: s.q,
        solutionScene: sceneLine(0, 0, 5, s.y2, 5, 5),
        allowedTools: ['select', 'line', 'delete'],
        instruction: 'Werkzeug Gerade: tippe zwei Punkte, die auf der Geraden liegen.',
        snap: 'integer',
        solution: s.sol,
        explanation: s.expl,
      }),
      `au-diagramm-zeichnen-${s.id}`,
      'Die Auftriebskraft folgt aus F_A = ρ · g · V. Berechnet man sie für zwei verschiedene Volumina, ist der Graph durch diese beiden Punkte festgelegt.',
    )
  },
  () =>
    barChartTask({
      question:
        'Ein Körper mit dem Volumen 1,0 Liter wird nacheinander ganz in vier Flüssigkeiten getaucht: Benzin (0,70 g/cm³), Alkohol (0,80 g/cm³), Wasser (1,00 g/cm³) und Salzlösung (1,20 g/cm³). Stelle die Auftriebskraft in jeder Flüssigkeit dar. Rechne mit g = 10 N/kg.',
      categories: ['Benzin', 'Alkohol', 'Wasser', 'Salzlösung'],
      data: [7, 8, 10, 12],
      yMax: 14,
      step: 1,
      yLabel: 'Auftriebskraft in N',
      solution: 'Benzin 7 N, Alkohol 8 N, Wasser 10 N, Salzlösung 12 N',
      explanation:
        'Das Volumen ist 1,0 l = 0,001 m³. F_A = ρ · g · V ergibt: Benzin 700 · 10 · 0,001 = 7 N, Alkohol 8 N, Wasser 10 N, Salzlösung 12 N. Je dichter die Flüssigkeit, desto größer der Auftrieb.',
      dedupeKey: `${KEY}-au-fluessigkeiten-diagramm`,
    }),
  (rng) =>
    mc(rng, {
      key: 'au-gleiche-masse',
      q: 'Ein Aluminiumklotz und ein Eisenklotz haben beide die Masse 1 kg und werden vollständig in Wasser getaucht. Welcher Klotz erfährt den größeren Auftrieb?',
      correct: 'Der Aluminiumklotz, weil er das größere Volumen hat und mehr Wasser verdrängt.',
      wrong: [
        'Der Eisenklotz, weil Eisen die größere Dichte hat.',
        'Beide gleich, weil beide dieselbe Masse haben.',
        'Keiner, weil beide Körper im Wasser sinken.',
      ],
      expl:
        'Aluminium hat die Dichte 2,7 g/cm³, Eisen 7,9 g/cm³. Bei gleicher Masse hat der Aluminiumklotz das größere Volumen (etwa 370 cm³ gegen 127 cm³), verdrängt mehr Wasser und erfährt deshalb den größeren Auftrieb.',
      fw: 'Die Auftriebskraft folgt aus F_A = ρ · g · V. Die Dichte eines Stoffs verbindet Masse und Volumen: ρ = m / V. Auch Körper, die sinken, erfahren einen Auftrieb.',
    }),
)

// ═══ 5. Sinken, Schweben, Schwimmen ════════════════════════════════════════════
// Abgrenzung zu ph-k8-lb1-auftrieb: dort wird F_A gemessen und berechnet; hier wird F_G mit F_A verglichen
// bzw. die Dichte des Körpers mit der der Flüssigkeit; Eintauchtiefe, Tragfähigkeit, Schiffe, U-Boot.

const schwimmen: Topic['generate'] = mixedVariants(
  (rng) =>
    tag(
      classifySlotsTask(rng, {
        question: 'Was geschieht mit diesen Körpern in reinem Wasser (1,00 g/cm³)? Ordne zu.',
        slotLabels: ['sinkt', 'schwebt', 'schwimmt'],
        itemLabels: [
          'Eisenkugel (7,9 g/cm³)',
          'Eiswürfel (0,92 g/cm³)',
          'Kupferdraht (8,9 g/cm³)',
          'Wachskerze (0,90 g/cm³)',
          'ein Körper mit genau 1,00 g/cm³',
          'Fichtenholz (0,5 g/cm³)',
        ],
        correctSlots: [0, 2, 0, 2, 1, 2],
        solution:
          'Sinken: Eisenkugel, Kupferdraht. Schweben: Körper mit 1,00 g/cm³. Schwimmen: Eiswürfel, Wachskerze, Fichtenholz.',
        explanation:
          'Ist die Dichte des Körpers größer als die der Flüssigkeit, sinkt er. Ist sie gleich, schwebt er. Ist sie kleiner, steigt er auf und schwimmt an der Oberfläche.',
        fachwissen: {
          text: 'Ob ein Körper sinkt, schwebt oder schwimmt, entscheidet der Vergleich seiner Dichte mit der Dichte der Flüssigkeit. Dahinter steckt der Vergleich von Gewichtskraft und Auftriebskraft.',
        },
      }),
      'sw-dichtevergleich',
      'Ob ein Körper sinkt, schwebt oder schwimmt, entscheidet der Vergleich seiner Dichte mit der Dichte der Flüssigkeit. Dahinter steckt der Vergleich von Gewichtskraft und Auftriebskraft.',
    ),
  (rng) => {
    const s = pick(rng, [
      {
        id: 'balken',
        q: 'Ein aufrecht schwimmender Holzquader (Dichte 0,60 g/cm³) ist 20 cm hoch. Wie tief taucht er in Wasser ein? Gib die Eintauchtiefe in cm an.',
        v: 12,
        kind: 'decimal' as const,
        unit: 'cm',
        sol: '12 cm',
        expl: 'Beim Schwimmen ist die Auftriebskraft so groß wie die Gewichtskraft. Bei einem senkrecht stehenden Quader folgt daraus: Eintauchtiefe : Höhe = ρ_Körper : ρ_Wasser = 0,60. Also 0,60 · 20 cm = 12 cm.',
      },
      {
        id: 'eisberg',
        q: 'Ein Eisberg (Dichte 0,92 g/cm³) schwimmt im Meer (Dichte 1,03 g/cm³). Wie viel Prozent seines Volumens liegen unter Wasser? Runde auf ganze Prozent.',
        v: 89,
        kind: 'integer' as const,
        unit: '%',
        sol: '89 %',
        expl: 'Der Anteil unter Wasser ist V_eingetaucht : V_Körper = ρ_Körper : ρ_Flüssigkeit = 0,92 : 1,03 ≈ 0,893. Also liegen etwa 89 % des Eisbergs unter Wasser.',
      },
      {
        id: 'eisen-hg',
        q: 'Ein Eisenwürfel (Dichte 7,9 g/cm³) wird in ein Gefäß mit Quecksilber (Dichte 13,6 g/cm³) gelegt. Wie viel Prozent seines Volumens tauchen ein? Runde auf ganze Prozent.',
        v: 58,
        kind: 'integer' as const,
        unit: '%',
        sol: '58 %',
        expl: 'Eisen ist weniger dicht als Quecksilber und schwimmt daher. Der eingetauchte Anteil ist ρ_Körper : ρ_Flüssigkeit = 7,9 : 13,6 ≈ 0,58, also etwa 58 %.',
      },
    ])
    return valueTask({
      question: s.q,
      answerKind: s.kind,
      unit: s.unit,
      value: s.v,
      ...(s.kind === 'decimal' ? { eps: 1e-6 } : {}),
      solution: s.sol,
      explanation: s.expl,
      fachwissen: {
        text: 'Ein schwimmender Körper taucht gerade so tief ein, dass die Gewichtskraft der verdrängten Flüssigkeit seiner eigenen Gewichtskraft entspricht. Der eingetauchte Bruchteil des Volumens ist deshalb V_eingetaucht / V_Körper = ρ_Körper / ρ_Flüssigkeit. Je dichter die Flüssigkeit, desto weniger taucht der Körper ein.',
      },
      dedupeKey: `${KEY}-sw-eintauchen-${s.id}`,
    })
  },
  (rng) => {
    const s = pick(rng, [
      {
        id: 'floss',
        q: 'Ein Floß aus Baumstämmen hat das Gesamtvolumen 2,0 m³ (Holz mit 600 kg/m³). Es soll im Süßwasser höchstens so weit einsinken, dass es gerade ganz eingetaucht ist. Wie viel Zuladung in kg kann es dann tragen? Rechne mit ρ_Wasser = 1 000 kg/m³ und g = 10 N/kg.',
        v: 800,
        expl: 'Größtmöglicher Auftrieb (ganz eingetaucht): F_A = 1 000 · 10 · 2,0 N = 20 000 N. Gewichtskraft des Floßes: F_G = 600 · 2,0 · 10 N = 12 000 N. Zuladung: 20 000 N − 12 000 N = 8 000 N, also 8 000 N : 10 N/kg = 800 kg. (Kürzer: (1 000 − 600) kg/m³ · 2,0 m³ = 800 kg.)',
      },
      {
        id: 'fass',
        q: 'Ein leeres, dicht verschlossenes Fass (Volumen 200 Liter, Masse 10 kg) dient als Schwimmkörper. Auf dem Fass liegt eine Ladung, die über Wasser bleibt. Wie viel Masse darf die Ladung höchstens haben, damit das Fass gerade noch ganz eingetaucht schwebt und nicht untergeht? Rechne mit ρ_Wasser = 1 000 kg/m³ und g = 10 N/kg.',
        v: 190,
        expl: 'Größtmöglicher Auftrieb: F_A = 1 000 kg/m³ · 10 N/kg · 0,2 m³ = 2 000 N. Das Fass wiegt 100 N. Es bleiben 2 000 N − 100 N = 1 900 N, also 190 kg Zuladung.',
      },
    ])
    return valueTask({
      question: s.q,
      answerKind: 'integer',
      unit: 'kg',
      value: s.v,
      solution: `${s.v} kg`,
      explanation: s.expl,
      fachwissen: {
        text: 'Ein Körper trägt zusätzliche Last, solange seine Gesamtgewichtskraft kleiner als der Auftrieb bleibt. Der größtmögliche Auftrieb tritt auf, wenn der Körper vollständig eingetaucht ist. Die Tragfähigkeit ist die Differenz aus diesem Auftrieb und der eigenen Gewichtskraft.',
      },
      dedupeKey: `${KEY}-sw-tragfaehigkeit-${s.id}`,
    })
  },
  (rng) => {
    const s = pick(rng, [
      {
        id: 'masse',
        q: 'Ein beladenes Binnenschiff schwimmt im Fluss und verdrängt dabei 400 m³ Wasser. Welche Gesamtmasse (Schiff samt Ladung) hat es? Gib die Masse in Tonnen an (1 t = 1 000 kg). Rechne mit ρ_Wasser = 1 000 kg/m³.',
        v: 400,
        expl: 'Beim Schwimmen ist die Auftriebskraft gleich der Gewichtskraft des Schiffs. Die verdrängte Wassermasse ist m = ρ · V = 1 000 kg/m³ · 400 m³ = 400 000 kg = 400 t. Genauso schwer ist das Schiff.',
      },
      {
        id: 'ladung',
        q: 'Ein Binnenschiff hat leer die Masse 150 t. Voll beladen verdrängt es 400 m³ Wasser. Wie viel Tonnen Ladung hat es an Bord? Rechne mit ρ_Wasser = 1 000 kg/m³ (1 t = 1 000 kg).',
        v: 250,
        expl: 'Das beladene Schiff hat die Masse der verdrängten Wassermenge: 1 000 kg/m³ · 400 m³ = 400 t. Davon sind 150 t Schiff, also bleiben 400 t − 150 t = 250 t Ladung.',
      },
    ])
    return valueTask({
      question: s.q,
      answerKind: 'integer',
      unit: 't',
      value: s.v,
      solution: `${s.v} t`,
      explanation: s.expl,
      fachwissen: {
        text: 'Ein schwimmendes Schiff verdrängt genau so viel Wasser, wie es selbst wiegt: Die Gewichtskraft des Schiffs ist gleich der Gewichtskraft des verdrängten Wassers. Aus dem verdrängten Volumen lässt sich also die Gesamtmasse bestimmen. Die Masse des verdrängten Wassers nennt man Verdrängung des Schiffs.',
      },
      dedupeKey: `${KEY}-sw-schiff-${s.id}`,
    })
  },
  (rng) =>
    mc(rng, {
      key: 'sw-stahlschiff',
      q: 'Stahl hat eine viel größere Dichte als Wasser, trotzdem schwimmt ein Stahlschiff. Wie erklärt man das?',
      correct:
        'Wegen des hohlen Rumpfs verdrängt das Schiff so viel Wasser, dass die Auftriebskraft seine Gewichtskraft ausgleicht; seine mittlere Dichte ist kleiner als die von Wasser.',
      wrong: [
        'Stahl wird im Wasser leichter als Wasser, sobald er in Schiffsform gebracht ist.',
        'Das Wasser trägt das Schiff durch seine Oberflächenspannung.',
        'Schiffe schwimmen nur, solange sie leer sind.',
      ],
      expl:
        'Entscheidend ist die mittlere Dichte des ganzen Schiffs einschließlich der Luft im Rumpf. Sie ist kleiner als die Dichte von Wasser, daher reicht der Auftrieb des verdrängten Wassers aus, um das Schiff zu tragen.',
      fw: 'Ob ein Körper schwimmt, entscheidet sich im Vergleich seiner Gewichtskraft mit der Auftriebskraft F_A = ρ · g · V. Dabei zählt das Volumen des gesamten Körpers, auch eingeschlossener Hohlräume.',
    }),
  (rng) =>
    dragDropSortTask({
      question:
        'Ein rohes Ei liegt in einem Glas Leitungswasser. Nun löst man nach und nach immer mehr Salz im Wasser. Ordne die Beobachtungen in der Reihenfolge, in der sie auftreten.',
      items: [
        { label: 'Das Ei liegt am Boden des Glases.', value: 0 },
        { label: 'Das Ei hebt ab und schwebt mitten im Wasser.', value: 1 },
        { label: 'Das Ei steigt weiter und ragt mit einem Teil aus dem Wasser.', value: 2 },
      ],
      correctOrder: [0, 1, 2],
      solution: 'Boden, Schweben, Schwimmen',
      explanation:
        'Zuerst ist die Dichte des Eies (etwa 1,08 g/cm³) größer als die des Wassers, das Ei sinkt. Mit dem Salz steigt die Dichte der Lösung. Bei Gleichheit schwebt das Ei, wird die Lösung noch dichter, schwimmt es.',
      fachwissen: {
        text: 'Gelöstes Salz verändert die Dichte des Wassers. Ob ein Körper sinkt, schwebt oder schwimmt, hängt vom Vergleich seiner Dichte mit der Dichte der Flüssigkeit ab.',
      },
      dedupeKey: `${KEY}-sw-ei-salz-reihenfolge`,
      rng,
    }),
  (rng) =>
    pairs(rng, {
      key: 'sw-uboot',
      q: 'Ordne jedem Vorgang bei einem U-Boot die Folge zu.',
      left: [
        'Das U-Boot flutet seine Tauchtanks vollständig.',
        'Das U-Boot bläst mit Druckluft Wasser aus den Tanks.',
        'Das U-Boot flutet die Tanks so weit, dass es genauso schwer ist wie das verdrängte Wasser.',
        'Das U-Boot hat die Tanks leer und ragt mit dem Turm aus dem Wasser.',
      ],
      right: [
        'Die Gewichtskraft wird größer als der Auftrieb, das Boot sinkt.',
        'Die Gewichtskraft wird kleiner als der Auftrieb, das Boot steigt.',
        'Gewichtskraft und Auftrieb sind gleich, das Boot schwebt.',
        'Das Boot schwimmt und verdrängt nur mit seinem eingetauchten Teil Wasser.',
      ],
      cause: ['Vorgang', 'Folge'],
      expl:
        'Ein U-Boot ändert seine mittlere Dichte, indem es Tanks mit Wasser füllt oder leerbläst. Mehr Wasser in den Tanks bedeutet eine größere Gewichtskraft, weniger Wasser eine kleinere, während der Auftrieb des ganz eingetauchten Boots gleich bleibt.',
      fw: 'Ein U-Boot verändert seine Gewichtskraft, indem es Tanks mit Wasser füllt oder mit Druckluft leerbläst. Das verdrängte Volumen des ganz eingetauchten Boots bleibt dabei gleich.',
    }),
  () =>
    ms({
      key: 'sw-schwimmen-in-wasser',
      q: 'Welche Körper schwimmen in Wasser (1,00 g/cm³)? (mehrere möglich)',
      correct: [
        'Eis (0,92 g/cm³)',
        'Kork (0,25 g/cm³)',
        'Polyethylen-Flasche (0,95 g/cm³)',
        'Fichtenholz (0,50 g/cm³)',
      ],
      wrong: ['Fensterglas (2,5 g/cm³)', 'PVC-Rohr (1,4 g/cm³)'],
      solution: 'Eis, Kork, Polyethylen, Fichtenholz',
      expl:
        'Alle Stoffe mit einer Dichte unter 1,00 g/cm³ schwimmen in Wasser. Glas und PVC haben eine größere Dichte und sinken.',
      fw: 'Ob ein Körper in einer Flüssigkeit schwimmt, entscheidet der Vergleich seiner Dichte mit der Dichte der Flüssigkeit. Bei hohlen Körpern zählt die mittlere Dichte.',
    }),
  () =>
    ms({
      key: 'sw-koerper-in-fluessigkeiten',
      q: 'Ein Körper hat die Dichte 0,85 g/cm³. In welchen Flüssigkeiten schwimmt er? (mehrere möglich)',
      correct: ['Wasser (1,00 g/cm³)', 'Meerwasser (1,03 g/cm³)', 'Quecksilber (13,6 g/cm³)'],
      wrong: ['Benzin (0,70 g/cm³)', 'Alkohol (0,80 g/cm³)'],
      solution: 'Wasser, Meerwasser, Quecksilber',
      expl:
        'Der Körper schwimmt in Flüssigkeiten, die dichter sind als er selbst: Wasser, Meerwasser und Quecksilber. In Benzin und Alkohol ist die Flüssigkeit weniger dicht, dort sinkt er.',
      fw: 'Ob ein Körper sinkt oder schwimmt, hängt immer vom Paar aus Körper und Flüssigkeit ab. Man vergleicht die Dichte des Körpers mit der Dichte der jeweiligen Flüssigkeit.',
    }),
  (rng) =>
    mc(rng, {
      key: 'sw-gross-klein',
      q: 'Ein großer und ein kleiner Block aus demselben Holz schwimmen in Wasser. Welche Aussage über das Eintauchen stimmt?',
      correct: 'Beide tauchen mit demselben Bruchteil ihres Volumens ein.',
      wrong: [
        'Der große Block taucht mit einem größeren Bruchteil ein, weil er schwerer ist.',
        'Der kleine Block taucht mit einem größeren Bruchteil ein, weil er leichter zu drücken ist.',
        'Nur der große Block schwimmt, der kleine ist zu leicht.',
      ],
      expl:
        'Der eingetauchte Bruchteil ist ρ_Holz : ρ_Wasser. Beide Blöcke bestehen aus demselben Holz, daher ist dieser Bruchteil gleich. Der große Block taucht nur absolut tiefer ein, weil er größer ist.',
      fw: 'Ein schwimmender Körper ist so tief eingetaucht, dass die Auftriebskraft seine Gewichtskraft ausgleicht. Das Verhältnis von eingetauchtem Volumen zum Gesamtvolumen lässt sich aus den Dichten bestimmen.',
    }),
  (rng) =>
    mc(rng, {
      key: 'sw-fisch-schwebt',
      q: 'Ein Fisch hält sich ruhig in gleicher Wassertiefe, er schwebt. Was gilt?',
      correct: 'Gewichtskraft und Auftriebskraft sind gleich groß; seine mittlere Dichte entspricht der des Wassers.',
      wrong: [
        'Die Auftriebskraft ist größer als die Gewichtskraft, aber das Wasser hält ihn unten.',
        'Auf den Fisch wirkt im Wasser keine Gewichtskraft.',
        'Der Fisch erfährt im Wasser keinen Auftrieb, nur Wasserwiderstand.',
      ],
      expl:
        'Ein Körper bleibt in gleicher Tiefe, wenn sich die beiden Kräfte aufheben. Die Gewichtskraft zeigt nach unten, die Auftriebskraft nach oben, beide sind gleich groß. Fische regeln das mit der Schwimmblase.',
      fw: 'Ob ein Körper sinkt, steigt oder in gleicher Tiefe bleibt, entscheidet sich im Vergleich von Gewichtskraft und Auftriebskraft. Fische können mit der Schwimmblase das Volumen ihres Körpers und damit ihre mittlere Dichte verändern.',
    }),
  (rng) =>
    mc(rng, {
      key: 'sw-ei-warum',
      q: 'Ein Ei sinkt im Leitungswasser, schwimmt aber in einer konzentrierten Salzlösung. Warum?',
      correct: 'Die Salzlösung hat eine größere Dichte als das Ei, daher ist der Auftrieb größer als seine Gewichtskraft.',
      wrong: [
        'Das Salz macht die Masse des Eis kleiner.',
        'Das Salz bildet am Ei Gasblasen, die es nach oben tragen.',
        'Das Salz drückt von oben auf das Ei und hält es an der Oberfläche.',
      ],
      expl:
        'Das Ei hat eine Dichte von etwa 1,08 g/cm³. Leitungswasser ist weniger dicht, deshalb sinkt es. Eine Salzlösung kann dichter als 1,08 g/cm³ werden, dann ist die Auftriebskraft größer als die Gewichtskraft und das Ei schwimmt.',
      fw: 'Die Dichte einer Lösung hängt davon ab, wie viel Stoff im Wasser gelöst ist. Die Auftriebskraft auf einen eingetauchten Körper folgt aus F_A = ρ · g · V mit der Dichte der Flüssigkeit.',
    }),
  () =>
    valueTask({
      question:
        'Ein Holzklotz hat die Masse 0,60 kg und das Volumen 1 000 cm³. Er schwimmt in Wasser. Wie viel Kubikzentimeter seines Volumens ragen über die Wasseroberfläche?',
      answerKind: 'integer',
      unit: 'cm³',
      value: 400,
      solution: '400 cm³',
      explanation:
        'Beim Schwimmen verdrängt der Klotz Wasser mit der Masse 0,60 kg. Das sind 600 cm³ (1 cm³ Wasser wiegt 1 g). Also tauchen 600 cm³ ein und 1 000 cm³ − 600 cm³ = 400 cm³ ragen heraus.',
      fachwissen: {
        text: 'Ein schwimmender Körper verdrängt Wasser mit genau seiner eigenen Masse. Aus der Masse des Körpers folgt deshalb das Volumen des eingetauchten Teils. Der Rest des Körpervolumens ragt aus dem Wasser.',
      },
      dedupeKey: `${KEY}-sw-holzklotz-herausragend`,
    }),
  () =>
    tag(
      numberLineTask({
        question:
          'Ein aufrecht schwimmender Quader aus Holz (Dichte 0,75 g/cm³) ist 20 cm hoch. Markiere auf der Skala, wie tief er in Wasser eintaucht (Angabe in cm).',
        min: 0,
        max: 20,
        step: 1,
        labelStep: 5,
        value: 15,
        eps: 0.5,
        solution: '15 cm',
        explanation: 'Eintauchtiefe : Höhe = ρ_Holz : ρ_Wasser = 0,75. Also 0,75 · 20 cm = 15 cm.',
      }),
      'sw-eintauchtiefe-zahlenstrahl',
      'Ein senkrecht schwimmender Quader taucht um den Bruchteil ρ_Körper / ρ_Flüssigkeit seiner Höhe ein. Je größer die Dichte des Holzes, desto tiefer sinkt der Quader ein.',
    ),
  (rng) =>
    pairs(rng, {
      key: 'sw-kraefte-zustand',
      q: 'Ordne jedem Zustand eines Körpers das Kräfteverhältnis zu.',
      left: [
        'Der Körper sinkt.',
        'Der Körper steigt nach oben.',
        'Der Körper schwebt.',
        'Der Körper schwimmt ruhig an der Oberfläche.',
      ],
      right: [
        'Die Gewichtskraft ist größer als die Auftriebskraft des ganz eingetauchten Körpers.',
        'Die Auftriebskraft des ganz eingetauchten Körpers ist größer als die Gewichtskraft.',
        'Gewichtskraft und Auftriebskraft sind gleich, der Körper ist ganz eingetaucht.',
        'Gewichtskraft und Auftriebskraft sind gleich, der Körper ist nur teilweise eingetaucht.',
      ],
      expl:
        'Beim Sinken überwiegt die Gewichtskraft, beim Steigen der Auftrieb. Beim Schweben und Schwimmen heben sich beide Kräfte auf; der Unterschied ist, ob der Körper ganz oder nur teilweise eingetaucht ist.',
      fw: 'Gewichtskraft und Auftriebskraft wirken entgegengesetzt: Die Gewichtskraft zeigt nach unten, die Auftriebskraft nach oben. Wie sich ein Körper in der Flüssigkeit verhält, hängt davon ab, welche der beiden Kräfte größer ist und wie weit er eingetaucht ist.',
    }),
)

// ═══ 6. Luftdruck ══════════════════════════════════════════════════════════════
// Abgrenzung: Druck in abgeschlossenen Gasen (Kolben, Reifen, Boyle) gehört zu ph-k8-lb1-gasdruck; hier die
// Lufthülle der Erde: Ursache, Größe, Höhenabhängigkeit, Torricelli, Saugen/Haften, Wetter.
// Kein Barometer-Widget vorhanden (meterReadTask kennt nur Ampere-, Voltmeter, Kraftmesser, Thermometer).

const luftdruck: Topic['generate'] = mixedVariants(
  (rng) => {
    const s = pick(rng, [
      {
        id: 'tischplatte',
        q: 'Der Luftdruck beträgt 1 000 hPa (1 hPa = 100 Pa). Mit welcher Kraft drückt die Luft von oben auf eine Tischplatte mit der Fläche 0,5 m²? Gib die Kraft in N an.',
        v: 50000,
        expl: 'Luftdruck: 1 000 hPa = 100 000 Pa. Kraft: F = p · A = 100 000 N/m² · 0,5 m² = 50 000 N. Die Platte bricht nicht, weil die Luft von unten ebenso stark dagegendrückt.',
      },
      {
        id: 'saugnapf',
        q: 'Ein Saugnapf mit der Fläche 25 cm² haftet an einer glatten Fliese. Innen ist praktisch keine Luft mehr. Welche Kraft hält ihn höchstens fest, wenn der Luftdruck 1 000 hPa beträgt? Gib die Kraft in N an. (1 hPa = 100 Pa, 1 N/cm² = 10 000 Pa)',
        v: 250,
        expl: 'Luftdruck: 1 000 hPa = 100 000 Pa = 10 N/cm². Kraft: F = p · A = 10 N/cm² · 25 cm² = 250 N.',
      },
      {
        id: 'halbkugeln',
        q: 'Zwei luftleer gepumpte Halbkugeln werden zusammengepresst. Ihre Querschnittsfläche beträgt 300 cm². Mit welcher Kraft pressen die Luft von außen beide Hälften bei 1 000 hPa zusammen? Gib die Kraft in N an. (1 hPa = 100 Pa, 1 N/cm² = 10 000 Pa)',
        v: 3000,
        expl: 'Luftdruck: 1 000 hPa = 10 N/cm². Kraft: F = p · A = 10 N/cm² · 300 cm² = 3 000 N. So groß ist die Kraft, die man zum Auseinanderziehen aufbringen müsste.',
      },
    ])
    return valueTask({
      question: s.q,
      answerKind: 'integer',
      unit: 'N',
      value: s.v,
      solution: `${fmt(s.v)} N`,
      explanation: s.expl,
      fachwissen: {
        text: 'Die Luft übt durch ihre Gewichtskraft einen Druck von etwa 1 000 hPa aus. Das entspricht 100 000 Pa oder 10 N/cm². Die Kraft auf eine Fläche erhält man mit F = p · A; sie ist schon bei kleinen Flächen beachtlich.',
      },
      dedupeKey: `${KEY}-ld-kraft-${s.id}`,
    })
  },
  (rng) => {
    const s = pick(rng, [
      {
        id: 'hpa-pa',
        q: 'Im Wetterbericht wird ein Luftdruck von 960 hPa gemeldet. Gib den Luftdruck in Pa an.',
        v: 96000,
        unit: 'Pa',
        expl: '1 hPa = 100 Pa, also 960 hPa = 960 · 100 Pa = 96 000 Pa.',
      },
      {
        id: 'pa-hpa',
        q: 'Ein Messgerät zeigt den Luftdruck 105 000 Pa an. Gib den Luftdruck in hPa an.',
        v: 1050,
        unit: 'hPa',
        expl: '1 hPa = 100 Pa, also 105 000 Pa : 100 = 1 050 hPa.',
      },
      {
        id: 'normal',
        q: 'Der Normdruck der Luft beträgt 1 013 hPa. Gib ihn in N/cm² an (1 N/cm² = 10 000 Pa, 1 hPa = 100 Pa).',
        v: 10.13,
        unit: 'N/cm²',
        expl: '1 013 hPa = 101 300 Pa. Mit 1 N/cm² = 10 000 Pa folgt 101 300 : 10 000 = 10,13 N/cm². Auf jedem Quadratzentimeter lastet also etwa die Gewichtskraft von 1 kg.',
      },
    ])
    return valueTask({
      question: s.q,
      answerKind: 'decimal',
      unit: s.unit,
      value: s.v,
      eps: 1e-6,
      solution: `${fmt(s.v)} ${s.unit}`,
      explanation: s.expl,
      fachwissen: {
        text: 'Der Luftdruck wird meist in Hektopascal (hPa) angegeben. Es gilt 1 hPa = 100 Pa. Der mittlere Luftdruck auf Meereshöhe, der Normdruck, beträgt 1 013 hPa.',
      },
      dedupeKey: `${KEY}-ld-einheit-${s.id}`,
    })
  },
  (rng) => {
    const s = pick(rng, [
      {
        id: 'hg-wasser',
        q: 'Bei einem Torricelli-Versuch steht die Quecksilbersäule (13,6 g/cm³) 740 mm hoch. Wie hoch müsste eine Wassersäule (1,0 g/cm³) sein, die demselben Luftdruck das Gleichgewicht hält? Gib die Höhe in m an, auf zwei Nachkommastellen.',
        v: 10.06,
        expl: 'Bei gleichem Druck verhalten sich die Höhen umgekehrt wie die Dichten: h_Wasser = 13,6 · 740 mm = 10 064 mm ≈ 10,06 m.',
      },
      {
        id: 'saugpumpe',
        q: 'Eine Saugpumpe erzeugt über dem Wasser in einem Rohr ein vollkommenes Vakuum. Der Luftdruck beträgt 100 000 Pa. Wie hoch kann das Wasser im Rohr höchstens steigen? Gib die Höhe in m an. Rechne mit ρ = 1 000 kg/m³ und g = 10 N/kg.',
        v: 10,
        expl: 'Der Schweredruck der Wassersäule muss so groß wie der Luftdruck sein: h = p : (ρ · g) = 100 000 Pa : (1 000 kg/m³ · 10 N/kg) = 10 m.',
      },
    ])
    return valueTask({
      question: s.q,
      answerKind: 'decimal',
      unit: 'm',
      value: s.v,
      eps: 0.005,
      solution: `${fmt(s.v)} m`,
      explanation: s.expl,
      fachwissen: {
        text: 'Der Luftdruck hält einer Flüssigkeitssäule das Gleichgewicht, deren Schweredruck ρ · g · h ihm entspricht. Daraus folgt h = p / (ρ · g). Bei gleichem Luftdruck gehört zu einer dichteren Flüssigkeit eine niedrigere Säule.',
      },
      dedupeKey: `${KEY}-ld-saeule-${s.id}`,
    })
  },
  (rng) => {
    const s = pick(rng, [
      {
        id: 'huette',
        q: 'Auf Meereshöhe herrscht der Luftdruck 1 000 hPa. Als Faustregel gilt: Je 100 m Höhenzunahme sinkt der Luftdruck um etwa 12 hPa. Wie groß ist der Luftdruck an einer Skihütte in 1 200 m Höhe ungefähr? Gib ihn in hPa an.',
        v: 856,
        expl: 'Höhenunterschied: 1 200 m : 100 m = 12 Stufen. Abnahme: 12 · 12 hPa = 144 hPa. Luftdruck: 1 000 hPa − 144 hPa = 856 hPa.',
      },
      {
        id: 'bergstation',
        q: 'Auf Meereshöhe herrscht der Luftdruck 1 020 hPa. Als Faustregel gilt: Je 100 m Höhenzunahme sinkt der Luftdruck um etwa 12 hPa. Wie groß ist der Luftdruck an einer Bergstation in 2 000 m Höhe ungefähr? Gib ihn in hPa an.',
        v: 780,
        expl: 'Höhenunterschied: 2 000 m : 100 m = 20 Stufen. Abnahme: 20 · 12 hPa = 240 hPa. Luftdruck: 1 020 hPa − 240 hPa = 780 hPa.',
      },
    ])
    return valueTask({
      question: s.q,
      answerKind: 'integer',
      unit: 'hPa',
      value: s.v,
      solution: `${s.v} hPa`,
      explanation: s.expl,
      fachwissen: {
        text: 'Der Luftdruck nimmt mit der Höhe ab, weil über einem höher gelegenen Ort weniger Luft lastet. In Bodennähe sinkt er je 100 m Höhe um etwa 12 hPa. Diese Faustregel gilt für einige Kilometer Höhe nur näherungsweise, weil die Luft nach oben immer dünner wird.',
      },
      dedupeKey: `${KEY}-ld-hoehe-${s.id}`,
    })
  },
  (rng) => {
    const s = pick(rng, [
      {
        id: 'quadratzentimeter',
        q: 'Auf jeden Quadratzentimeter der Erdoberfläche drückt die Lufthülle mit etwa 10 N. Welche Masse hat die Luftsäule über einem Quadratzentimeter? Gib die Masse in kg an. Rechne mit g = 10 N/kg.',
        v: 1,
        unit: 'kg',
        expl: 'Aus F = m · g folgt m = F : g = 10 N : 10 N/kg = 1 kg. Über jedem Quadratzentimeter lastet eine Luftsäule von etwa 1 kg.',
      },
      {
        id: 'quadratmeter',
        q: 'Der Luftdruck beträgt 100 000 Pa. Welche Masse hat die Luftsäule über einer Fläche von einem Quadratmeter? Gib die Masse in kg an. Rechne mit g = 10 N/kg.',
        v: 10000,
        unit: 'kg',
        expl: 'Gewichtskraft der Luftsäule: F = p · A = 100 000 N/m² · 1 m² = 100 000 N. Masse: m = F : g = 100 000 N : 10 N/kg = 10 000 kg, also 10 t.',
      },
    ])
    return valueTask({
      question: s.q,
      answerKind: 'integer',
      unit: s.unit,
      value: s.v,
      solution: `${fmt(s.v)} ${s.unit}`,
      explanation: s.expl,
      fachwissen: {
        text: 'Auch Luft hat eine Masse und wird von der Erde angezogen. Die Gewichtskraft der Lufthülle verursacht den Luftdruck. Aus einer Gewichtskraft erhält man die Masse mit m = F / g.',
      },
      dedupeKey: `${KEY}-ld-luftsaeule-${s.id}`,
    })
  },
  (rng) =>
    mc(rng, {
      key: 'ld-ursache-hoehe',
      q: 'Auf einem hohen Berg ist der Luftdruck kleiner als im Tal. Wie erklärt man das?',
      correct: 'Über dem Berggipfel lastet eine kleinere Luftsäule, deshalb ist ihre Gewichtskraft pro Fläche geringer.',
      wrong: [
        'Am Berg ist es kälter, deshalb drückt die Luft weniger.',
        'Die Erde zieht die Luft am Berg nicht mehr an.',
        'Die Luft am Berg ist schwerer und sinkt zu Boden.',
      ],
      expl:
        'Der Luftdruck entsteht durch die Gewichtskraft der Luft über dem Ort. Je höher man steigt, desto weniger Luft liegt darüber, und der Druck sinkt. Die Anziehung durch die Erde besteht auch auf dem Berg.',
      fw: 'Die Lufthülle der Erde wird von der Erde angezogen und drückt durch ihre Gewichtskraft auf alles unter ihr. Der Luftdruck an einem Ort wird deshalb von der Luft verursacht, die über diesem Ort liegt.',
    }),
  (rng) =>
    mc(rng, {
      key: 'ld-strohhalm',
      q: 'Du trinkst mit einem Trinkhalm aus einem Glas. Was bringt die Flüssigkeit zum Aufsteigen?',
      correct: 'Durch das Saugen sinkt der Druck im Halm, der äußere Luftdruck drückt die Flüssigkeit hinein.',
      wrong: [
        'Beim Saugen entsteht eine Zugkraft, die die Flüssigkeit nach oben zieht.',
        'Der Luftdruck wirkt nur im Halm und schiebt die Flüssigkeit nach oben.',
        'Die Flüssigkeit steigt von selbst, weil sie leichter als Luft ist.',
      ],
      expl:
        'Beim Saugen vergrößert man das Volumen in Mund und Halm, der Druck dort sinkt unter den äußeren Luftdruck. Der Luftdruck auf die Flüssigkeit im Glas drückt sie dann im Halm nach oben.',
      fw: 'Der Luftdruck wirkt auf jede Flüssigkeitsoberfläche, die mit der Luft in Berührung ist. Bei einem Druckunterschied zwischen zwei Stellen wirkt auf eine Flüssigkeit eine Kraft in Richtung des kleineren Drucks.',
    }),
  (rng) =>
    mc(rng, {
      key: 'ld-schraeges-rohr',
      q: 'Bei einem Torricelli-Versuch steht die Quecksilbersäule im senkrechten Rohr 76 cm über der Quecksilberwanne. Das Rohr wird bei gleichem Luftdruck schräg gehalten. Was ändert sich?',
      correct: 'Die senkrechte Höhe der Säule bleibt 76 cm, die Säule im Rohr wird länger.',
      wrong: [
        'Die senkrechte Höhe der Säule nimmt ab, weil das Rohr geneigt ist.',
        'Die Säule fällt in die Wanne zurück, weil sie nicht mehr senkrecht steht.',
        'Die Säule wird höher, weil die Quecksilbermenge im Rohr gleich bleibt.',
      ],
      expl:
        'Der Schweredruck der Säule hängt nur von der senkrechten Höhe ab und muss dem Luftdruck entsprechen. Bei schräg gehaltenem Rohr bleibt die senkrechte Höhe 76 cm, das Quecksilber füllt aber ein längeres Rohrstück.',
      fw: 'Beim Torricelli-Versuch hält der Luftdruck die Quecksilbersäule im Rohr. Der Schweredruck der Säule folgt aus p = ρ · g · h und muss dem Luftdruck entsprechen.',
    }),
  (rng) =>
    mc(rng, {
      key: 'ld-glas-karte',
      q: 'Ein Glas wird randvoll mit Wasser gefüllt, mit einer Postkarte abgedeckt und umgedreht. Die Karte bleibt am Glas, das Wasser läuft nicht aus. Warum?',
      correct: 'Der Luftdruck von unten auf die Karte ist viel größer als der Schweredruck des Wassers von oben.',
      wrong: [
        'Der Luftdruck wirkt nur von oben auf das Glas und presst die Karte an.',
        'Das Wasser ist zu leicht, um die Karte nach unten zu drücken.',
        'Der Luftdruck wirkt nur auf nasse Gegenstände.',
      ],
      expl:
        'Der Schweredruck des Wassers in einem Glas von 10 cm Höhe beträgt nur etwa 1 000 Pa. Der Luftdruck von unten beträgt etwa 100 000 Pa und drückt die Karte fest gegen den Glasrand.',
      fw: 'Der Luftdruck wirkt auf alle Körper in der Luft. Um die Kräfte auf die Karte zu vergleichen, bestimmt man den Luftdruck und den Schweredruck des Wassers im Glas, der aus p = ρ · g · h folgt.',
    }),
  (rng) =>
    mc(rng, {
      key: 'ld-dose',
      q: 'Aus einem Kanister wird die Luft herausgepumpt. Er wird dabei von außen zusammengedrückt. Wie erklärt man das?',
      correct: 'Außen drückt der Luftdruck, innen fehlt der Gegendruck der Luft.',
      wrong: [
        'Das Vakuum im Inneren saugt die Wände nach innen.',
        'Beim Abpumpen wird der Kanister kälter und zieht sich zusammen.',
        'Die Wände werden von der Pumpe nach innen gezogen.',
      ],
      expl:
        'Solange innen und außen derselbe Druck herrscht, heben sich die Kräfte auf die Wände auf. Pumpt man die Luft heraus, bleibt nur der Luftdruck von außen übrig und drückt die Wände zusammen.',
      fw: 'Auf die Wand eines Behälters wirken Kräfte von innen und von außen. Ob sich die Wand verformt, hängt vom Unterschied dieser beiden Kräfte ab, also vom Unterschied der Drücke.',
    }),
  (rng) =>
    mc(rng, {
      key: 'ld-torricelli-wasser',
      q: 'Torricelli verwendete für sein Barometer Quecksilber und kein Wasser. Warum?',
      correct: 'Wegen der großen Dichte von Quecksilber genügt eine Säule von etwa 76 cm; Wasser bräuchte über 10 m.',
      wrong: [
        'Quecksilber ist leichter als Wasser und steigt deshalb höher.',
        'Wasser leitet den Luftdruck nicht weiter.',
        'Der Luftdruck ist zu klein, um Wasser überhaupt in einem Rohr zu halten.',
      ],
      expl:
        'Der Luftdruck trägt jede Flüssigkeit, bis ihr Schweredruck so groß ist wie er selbst. Quecksilber hat die 13,6-fache Dichte von Wasser, deshalb reicht eine entsprechend kürzere Säule von etwa 76 cm.',
      fw: 'Beim Torricelli-Versuch hält der Luftdruck eine Flüssigkeitssäule, deren Schweredruck p = ρ · g · h ihm entspricht. Zu Flüssigkeiten mit verschiedener Dichte gehören bei gleichem Luftdruck verschieden hohe Säulen.',
    }),
  () =>
    ms({
      key: 'ld-phaenomene',
      q: 'Welche Vorgänge beruhen auf dem Luftdruck? (mehrere möglich)',
      correct: [
        'Ein Saugnapf haftet an einer glatten Fliese.',
        'Eine Pipette hält Flüssigkeit, wenn man oben den Daumen auf die Öffnung legt.',
        'Ein luftleer gepumpter Behälter wird von außen zusammengedrückt.',
      ],
      wrong: [
        'Ein Holzstück schwimmt auf Wasser.',
        'Ein Magnet haftet an einer Kühlschranktür.',
      ],
      solution: 'Saugnapf, Pipette, zusammengedrückter Behälter',
      expl:
        'Saugnapf, Pipette und luftleerer Behälter werden durch den Luftdruck von außen gehalten bzw. zusammengedrückt. Das Holzstück schwimmt durch den Auftrieb im Wasser, der Magnet haftet durch eine magnetische Kraft.',
      fw: 'Der Luftdruck wirkt in alle Richtungen auf alle Körper in der Luft. Spürbar wird er, wenn die Kräfte auf die beiden Seiten eines Gegenstands verschieden groß sind.',
    }),
  (rng) =>
    tag(
      classifySlotsTask(rng, {
        question: 'Ordne die Merkmale dem Hochdruck- oder dem Tiefdruckgebiet zu.',
        slotLabels: ['Hochdruckgebiet', 'Tiefdruckgebiet'],
        itemLabels: [
          'Die Luft sinkt ab.',
          'Die Luft steigt auf.',
          'meist wolkenarm und trocken',
          'häufig Wolken und Niederschlag',
          'Luftdruck am Boden oberhalb des Normdrucks, zum Beispiel 1 030 hPa',
          'Luftdruck am Boden unterhalb des Normdrucks, zum Beispiel 990 hPa',
        ],
        correctSlots: [0, 1, 0, 1, 0, 1],
        solution:
          'Hochdruck: sinkende Luft, wolkenarm, hoher Druck. Tiefdruck: aufsteigende Luft, Wolken und Niederschlag, niedriger Druck.',
        explanation:
          'In einem Hoch sinkt die Luft ab, löst Wolken auf und der Luftdruck am Boden ist hoch. In einem Tief steigt die Luft auf, Wasserdampf kondensiert zu Wolken und der Luftdruck am Boden ist niedrig.',
        fachwissen: {
          text: 'Der Luftdruck am Boden schwankt mit der Wetterlage um den Normdruck von 1 013 hPa. Wetterkarten unterscheiden Gebiete mit höherem und mit niedrigerem Luftdruck als in der Umgebung.',
        },
      }),
      'ld-hoch-tief',
      'Der Luftdruck am Boden schwankt mit der Wetterlage um den Normdruck von 1 013 hPa. Wetterkarten unterscheiden Gebiete mit höherem und mit niedrigerem Luftdruck als in der Umgebung.',
    ),
  (rng) =>
    dragDropSortTask({
      question:
        'Ordne die Orte nach dem Luftdruck, der dort bei gleicher Wetterlage zu erwarten ist, der kleinste Luftdruck zuerst.',
      items: [
        { label: 'Gipfel des Mount Everest (8 849 m)', value: 0 },
        { label: 'Zugspitze (2 962 m)', value: 1 },
        { label: 'Fichtelberg im Erzgebirge (1 215 m)', value: 2 },
        { label: 'Dresden (etwa 120 m)', value: 3 },
        { label: 'Nordseeküste (Meereshöhe)', value: 4 },
      ],
      correctOrder: [0, 1, 2, 3, 4],
      solution: 'Everest < Zugspitze < Fichtelberg < Dresden < Nordseeküste',
      explanation:
        'Der Luftdruck sinkt mit der Höhe. Etwa: Everest rund 330 hPa, Zugspitze rund 700 hPa, Fichtelberg rund 870 hPa, Dresden rund 1 000 hPa, Nordseeküste rund 1 013 hPa.',
      fachwissen: {
        text: 'Der Luftdruck an einem Ort wird durch die Gewichtskraft der darüber liegenden Luft verursacht. Wie sich der Luftdruck mit der Höhe verändert, kann man mit Barometern messen.',
      },
      dedupeKey: `${KEY}-ld-orte-sortieren`,
      rng,
    }),
  () =>
    tag(
      numberLineTask({
        question:
          'Ein Gerät zeigt den Luftdruck 96 000 Pa. Markiere diesen Druck auf der Skala in hPa (1 hPa = 100 Pa).',
        min: 940,
        max: 1040,
        step: 5,
        labelStep: 20,
        value: 960,
        eps: 2.5,
        solution: '960 hPa',
        explanation: '96 000 Pa : 100 = 960 hPa. Der Wert liegt auf der Skala beim Strich 960.',
      }),
      'ld-zahlenstrahl-hpa',
      'Der Luftdruck wird in Hektopascal angegeben, 1 hPa sind 100 Pa. Zum Umrechnen von Pa in hPa teilt man durch 100.',
    ),
  () =>
    barChartTask({
      question:
        'Im Gebirge sinkt der Luftdruck je 100 m Höhenzunahme um etwa 12 hPa. Ein Messpunkt liegt im Tal. Stelle dar, um wie viel hPa der Luftdruck an Orten sinkt, die 500 m, 1 000 m, 1 500 m und 2 000 m höher als der Messpunkt liegen.',
      categories: ['+500 m', '+1 000 m', '+1 500 m', '+2 000 m'],
      data: [60, 120, 180, 240],
      yMax: 240,
      step: 20,
      yLabel: 'Abnahme in hPa',
      solution: '60 hPa, 120 hPa, 180 hPa, 240 hPa',
      explanation:
        'Je 100 m sinkt der Luftdruck um 12 hPa. Bei 500 m sind es 5 · 12 hPa = 60 hPa, bei 1 000 m 10 · 12 hPa = 120 hPa, bei 1 500 m 15 · 12 hPa = 180 hPa und bei 2 000 m 20 · 12 hPa = 240 hPa.',
      dedupeKey: `${KEY}-ld-abnahme-diagramm`,
    }),
  () =>
    tag(
      numberLineTask({
        question:
          'Auf Meereshöhe herrschen 1 000 hPa. Ein Wanderer misst an seinem Standort 820 hPa. Je 100 m Höhenzunahme sinkt der Luftdruck um etwa 12 hPa. Markiere auf der Skala, in welcher Höhe über dem Meeresspiegel er sich ungefähr befindet (in m).',
        min: 0,
        max: 3000,
        step: 100,
        labelStep: 500,
        value: 1500,
        eps: 50,
        solution: '1 500 m',
        explanation: 'Der Luftdruck ist um 1 000 hPa − 820 hPa = 180 hPa gesunken. 180 hPa : 12 hPa = 15 Stufen zu je 100 m, also etwa 1 500 m Höhe.',
      }),
      'ld-zahlenstrahl-hoehe',
      'Der Luftdruck nimmt mit der Höhe ab. Aus dem Druckunterschied und der Abnahme je 100 m erhält man die Zahl der 100-m-Stufen und damit die Höhe.',
    ),
  () =>
    ms({
      key: 'ld-aussagen',
      q: 'Welche Aussagen über den Luftdruck sind richtig? (mehrere möglich)',
      correct: [
        'Der Luftdruck wirkt nicht nur von oben, sondern in alle Richtungen.',
        'Der Luftdruck an einem Ort ändert sich mit der Wetterlage.',
        'Auch ruhende Luft übt eine Kraft auf eine Fläche aus.',
      ],
      wrong: [
        'Der Luftdruck beträgt überall auf der Erde genau 1 013 hPa.',
        'Der Luftdruck wirkt nur auf Gegenstände, die im Freien sind.',
      ],
      solution: 'wirkt in alle Richtungen, schwankt mit dem Wetter, ruhende Luft drückt auch',
      expl:
        'Luft hat eine Masse und drückt deshalb durch ihre Gewichtskraft auf jede Fläche, in jeder Richtung und auch in Räumen. Der Wert schwankt mit der Wetterlage um den Normdruck 1 013 hPa; er ist also nicht überall gleich.',
      fw: 'Der Luftdruck entsteht durch die Gewichtskraft der Lufthülle. Als Normdruck gilt der mittlere Luftdruck auf Meereshöhe.',
    }),
  (rng) =>
    dragDropSortTask({
      question: 'Ordne die Schritte des Torricelli-Versuchs in ihrer zeitlichen Reihenfolge.',
      items: [
        { label: 'Ein langes Glasrohr wird vollständig mit Quecksilber gefüllt.', value: 0 },
        { label: 'Die Öffnung wird mit dem Finger verschlossen und das Rohr umgedreht.', value: 1 },
        { label: 'Die verschlossene Öffnung wird unter die Quecksilberoberfläche in einer Wanne getaucht.', value: 2 },
        { label: 'Der Finger wird weggenommen: Die Säule sinkt ein Stück und bleibt dann stehen.', value: 3 },
      ],
      correctOrder: [0, 1, 2, 3],
      solution: 'Füllen, Verschließen und Umdrehen, Eintauchen, Finger wegnehmen',
      explanation:
        'Das Rohr muss zuerst ganz gefüllt sein, damit keine Luft darin ist. Mit dem Finger verhindert man das Auslaufen beim Umdrehen. Erst unter der Oberfläche in der Wanne darf man die Öffnung freigeben; dann hält der Luftdruck die Säule.',
      fachwissen: {
        text: 'Der Torricelli-Versuch macht den Luftdruck messbar: Der Luftdruck auf die Quecksilberoberfläche in der Wanne hält eine Quecksilbersäule im Rohr. Über der Säule befindet sich ein luftleerer Raum.',
      },
      dedupeKey: `${KEY}-ld-torricelli-ablauf`,
      rng,
    }),
  (rng) =>
    pairs(rng, {
      key: 'ld-geraete',
      q: 'Ordne jedem Gerät oder Versuch die passende Aussage zu.',
      left: ['Magdeburger Halbkugeln', 'Quecksilberbarometer', 'Dosenbarometer', 'Höhenmesser im Flugzeug'],
      right: [
        'Zwei luftleer gepumpte Halbkugeln lassen sich kaum auseinanderziehen.',
        'Die Höhe einer Flüssigkeitssäule zeigt den Luftdruck an.',
        'Eine fast luftleere Metalldose verformt sich je nach Luftdruck.',
        'Der gemessene Luftdruck wird in eine Höhe über dem Meeresspiegel umgerechnet.',
      ],
      expl:
        'Die Magdeburger Halbkugeln zeigen die große Kraft des Luftdrucks. Das Quecksilberbarometer misst den Luftdruck über die Säulenhöhe, das Dosenbarometer über die Verformung einer Dose. Ein Höhenmesser nutzt, dass der Luftdruck mit der Höhe abnimmt.',
      fw: 'Luftdruck lässt sich mit verschiedenen Geräten messen oder nachweisen. Die Geräte unterscheiden sich darin, ob eine Flüssigkeitssäule oder eine verformbare Dose den Druck anzeigt.',
    }),
)

// ═══ 7. Druck in Gasen ═════════════════════════════════════════════════════════
// Abgrenzung zu ph-k8-lb1-luftdruck: abgeschlossene Gasmengen (Kolben, Reifen, Flaschen); Teilchenmodell,
// Boyle-Mariotte (p · V = konstant bei gleicher Temperatur), Überdruck, Temperatur und Teilchenzahl.

const gasdruck: Topic['generate'] = mixedVariants(
  (rng) => {
    const s = pick(rng, [
      {
        id: 'spritze',
        q: 'In einer Spritze sind 60 cm³ Luft bei 1,0 bar eingeschlossen. Man drückt den Kolben so weit hinein, dass die Luft nur noch 20 cm³ einnimmt. Die Temperatur bleibt gleich. Wie groß ist der Druck dann in bar?',
        v: 3,
        expl: 'Bei gleicher Temperatur ist p · V konstant: 1,0 bar · 60 cm³ = p₂ · 20 cm³. Also p₂ = 60 : 20 bar = 3 bar. Das Volumen wurde auf ein Drittel verkleinert, der Druck verdreifacht sich.',
      },
      {
        id: 'pumpe',
        q: 'Eine Fahrradpumpe enthält 400 cm³ Luft bei 1,0 bar. Der Kolben wird auf 100 cm³ zusammengeschoben (das Ventil zum Reifen bleibt geschlossen, die Temperatur bleibt gleich). Wie groß ist der Druck der Luft in der Pumpe in bar?',
        v: 4,
        expl: 'p · V ist konstant: 1,0 bar · 400 cm³ = p₂ · 100 cm³. Also p₂ = 400 : 100 bar = 4 bar. Das Volumen wird auf ein Viertel verkleinert, der Druck vervierfacht sich.',
      },
      {
        id: 'ballon',
        q: 'Ein Gas nimmt 2,0 Liter bei 3,0 bar ein. Es dehnt sich bei gleicher Temperatur auf 6,0 Liter aus. Wie groß ist jetzt der Druck in bar?',
        v: 1,
        expl: 'p · V ist konstant: 3,0 bar · 2,0 l = p₂ · 6,0 l. Also p₂ = 6,0 : 6,0 bar = 1,0 bar. Das Volumen wird dreimal so groß, der Druck sinkt auf ein Drittel.',
      },
    ])
    return valueTask({
      question: s.q,
      answerKind: 'decimal',
      unit: 'bar',
      value: s.v,
      eps: 1e-6,
      solution: `${fmt(s.v)} bar`,
      explanation: s.expl,
      fachwissen: {
        text: 'Bei gleichbleibender Temperatur und Gasmenge sind Druck und Volumen eines Gases umgekehrt proportional: p · V = konstant (Gesetz von Boyle und Mariotte). Halbiert man das Volumen, verdoppelt sich der Druck. Dabei rechnet man mit dem absoluten Druck des Gases, nicht mit dem Überdruck.',
      },
      dedupeKey: `${KEY}-gd-boyle-${s.id}`,
    })
  },
  () =>
    valueTask({
      question:
        'Eine Pressluftflasche mit 10 Litern Volumen ist mit Luft bei 200 bar gefüllt. Welches Volumen würde diese Luftmenge bei dem Druck 1 bar einnehmen, wenn die Temperatur gleich bleibt? Gib das Volumen in Litern an.',
      answerKind: 'integer',
      unit: 'l',
      value: 2000,
      solution: '2 000 l',
      explanation:
        'Bei gleicher Temperatur ist p · V konstant: 200 bar · 10 l = 1 bar · V₂. Also V₂ = 2 000 l. Der Druck sinkt auf ein Zweihundertstel, das Volumen wächst auf das Zweihundertfache.',
      fachwissen: {
        text: 'Gase lassen sich stark verdichten, weil zwischen den Teilchen viel leerer Raum ist. In einer Druckflasche steckt deshalb sehr viel Gas in kleinem Volumen. Entspannt sich das Gas auf Außendruck, nimmt es das Vielfache des Flaschenvolumens ein.',
      },
      dedupeKey: `${KEY}-gd-pressluftflasche`,
    }),
  (rng) => {
    const s = pick(rng, [
      {
        id: 'reifen',
        q: 'Das Manometer an einer Fahrradpumpe zeigt für den Reifen den Überdruck 2,5 bar an. Der Luftdruck der Umgebung beträgt 1 bar. Wie groß ist der absolute Druck der Luft im Reifen? Gib ihn in bar an.',
        v: 3.5,
        expl: 'Der Überdruck gibt an, um wie viel der Druck im Reifen den Außendruck übertrifft. Absoluter Druck: 2,5 bar + 1 bar = 3,5 bar.',
      },
      {
        id: 'ueberdruck',
        q: 'In einem Autoreifen herrscht der absolute Druck 3,2 bar. Der Luftdruck der Umgebung beträgt 1,0 bar. Welchen Überdruck zeigt ein Reifenmanometer an? Gib ihn in bar an.',
        v: 2.2,
        expl: 'Ein Reifenmanometer misst die Differenz zum Außendruck. Überdruck: 3,2 bar − 1,0 bar = 2,2 bar.',
      },
    ])
    return valueTask({
      question: s.q,
      answerKind: 'decimal',
      unit: 'bar',
      value: s.v,
      eps: 1e-6,
      solution: `${fmt(s.v)} bar`,
      explanation: s.expl,
      fachwissen: {
        text: 'Manometer an Reifen und Druckflaschen zeigen den Überdruck an, also die Differenz zwischen dem Gasdruck und dem Luftdruck der Umgebung. Der absolute Druck ist um den Luftdruck größer: p_abs = p_Über + p_Luft. 1 bar entspricht etwa dem Luftdruck.',
      },
      dedupeKey: `${KEY}-gd-ueberdruck-${s.id}`,
    })
  },
  () =>
    valueTask({
      question:
        'In einer Luftpumpe ist die Luft auf einen absoluten Druck von 5 bar verdichtet, draußen herrschen 1 bar. Der Kolben hat die Fläche 4 cm². Welche Kraft ist nötig, um den Kolben festzuhalten? Gib die Kraft in N an (1 bar = 10 N/cm²).',
      answerKind: 'integer',
      unit: 'N',
      value: 160,
      solution: '160 N',
      explanation:
        'Auf den Kolben wirkt von innen 5 bar, von außen 1 bar. Der Unterschied beträgt 4 bar = 40 N/cm². Kraft: F = 40 N/cm² · 4 cm² = 160 N.',
      fachwissen: {
        text: 'Auf einen Kolben wirkt der Gasdruck von der einen Seite und der Luftdruck von der anderen. Die resultierende Kraft entsteht durch den Druckunterschied: F = (p_innen − p_außen) · A. Ein Überdruck von 1 bar entspricht einer Kraft von 10 N je Quadratzentimeter.',
      },
      dedupeKey: `${KEY}-gd-kolbenkraft`,
    }),
  () =>
    valueTask({
      question:
        'Der Deckel eines Schnellkochtopfs hat die Fläche 300 cm². Im Topf herrscht ein Überdruck von 1,0 bar (1 bar = 10 N/cm²). Mit welcher Kraft wird der Deckel durch den Überdruck nach oben gedrückt? Gib die Kraft in N an.',
      answerKind: 'integer',
      unit: 'N',
      value: 3000,
      solution: '3 000 N',
      explanation:
        'Der Überdruck 1,0 bar entspricht 10 N/cm². Kraft: F = 10 N/cm² · 300 cm² = 3 000 N. Das entspricht der Gewichtskraft von etwa 300 kg, deshalb braucht der Deckel eine feste Verriegelung.',
      fachwissen: {
        text: 'Ein Überdruck erzeugt auf jede Wandfläche eine Kraft, die senkrecht zur Wand nach außen zeigt. Bei großen Flächen wird die Gesamtkraft sehr groß. Darum müssen Druckbehälter und Kochtopfdeckel stabil gebaut und sicher verschlossen sein.',
      },
      dedupeKey: `${KEY}-gd-kochtopf-deckel`,
    }),
  (rng) =>
    mc(rng, {
      key: 'gd-teilchen-volumen',
      q: 'Ein Gas wird in einem Zylinder mit einem Kolben auf ein kleineres Volumen zusammengedrückt, die Temperatur bleibt gleich. Wie erklärt das Teilchenmodell die Druckzunahme?',
      correct: 'Die Teilchen stoßen häufiger gegen die Wand, weil sie weniger Platz haben.',
      wrong: [
        'Die Teilchen werden dabei größer und drücken stärker.',
        'Die Teilchen bewegen sich bei gleicher Temperatur plötzlich schneller.',
        'Es entstehen neue Teilchen im Zylinder.',
      ],
      expl:
        'Bei gleicher Temperatur bleibt die Geschwindigkeit der Teilchen gleich, ebenso ihre Anzahl. Im kleineren Volumen treffen aber mehr Teilchen pro Sekunde auf jeden Quadratzentimeter der Wand, die Gesamtkraft pro Fläche steigt.',
      fw: 'Im Teilchenmodell besteht ein Gas aus sehr vielen kleinen, ungeordnet bewegten Teilchen. Der Gasdruck entsteht durch die Stöße dieser Teilchen gegen die Gefäßwand.',
    }),
  (rng) =>
    mc(rng, {
      key: 'gd-teilchen-temperatur',
      q: 'Eine verschlossene Spraydose wird versehentlich in die Nähe eines Feuers gelegt und kann platzen. Wie erklärt man den steigenden Gasdruck?',
      correct: 'Die Gasteilchen bewegen sich schneller und stoßen häufiger und heftiger gegen die Wand.',
      wrong: [
        'Die Teilchen werden beim Erwärmen größer und füllen die Dose stärker aus.',
        'Die Anzahl der Teilchen in der Dose nimmt zu.',
        'Die Teilchen bewegen sich langsamer und bleiben länger an der Wand.',
      ],
      expl:
        'Erwärmen erhöht die Bewegungsgeschwindigkeit der Teilchen. Bei gleichem Volumen und gleicher Teilchenzahl stoßen sie öfter und kräftiger gegen die Wand. Der Druck steigt, bis die Dose platzen kann.',
      fw: 'Im Teilchenmodell hängt die Temperatur eines Gases mit der Bewegung der Teilchen zusammen. Der Gasdruck entsteht durch die Stöße der Teilchen gegen die Gefäßwand. Spraydosen dürfen deshalb nicht erhitzt werden.',
    }),
  () =>
    ms({
      key: 'gd-druck-erhoehen',
      q: 'Ein Gas ist in einem Behälter eingeschlossen. Mit welchen Maßnahmen lässt sich der Gasdruck erhöhen? Jeweils soll sich nur die genannte Größe ändern. (mehrere möglich)',
      correct: [
        'das Volumen des Behälters verkleinern',
        'das Gas erwärmen',
        'mehr Gas in den Behälter pumpen',
      ],
      wrong: [
        'das Gas abkühlen',
        'einen Teil des Gases ablassen',
        'das Volumen des Behälters vergrößern',
      ],
      solution: 'Volumen verkleinern, Gas erwärmen, mehr Gas einfüllen',
      expl:
        'Der Druck steigt, wenn die Teilchen häufiger oder heftiger gegen die Wand stoßen. Das geschieht bei kleinerem Volumen, bei höherer Temperatur und bei mehr Teilchen. Abkühlen, Ablassen und Vergrößern senken den Druck.',
      fw: 'Der Gasdruck entsteht durch die Stöße der Gasteilchen gegen die Wand. Er hängt von der Zahl der Stöße je Fläche und von ihrer Stärke ab.',
    }),
  (rng) =>
    pairs(rng, {
      key: 'gd-vorgang-wirkung',
      q: 'Ordne jedem Vorgang die Wirkung auf den Gasdruck zu.',
      left: [
        'Ein Fahrradreifen wird in der Sonne stark erwärmt.',
        'Der Kolben einer Luftpumpe wird hineingeschoben.',
        'Ein Ballon wird in Eiswasser gelegt.',
        'Aus einem Autoreifen wird Luft abgelassen.',
      ],
      right: [
        'Der Druck steigt, weil die Teilchen schneller werden.',
        'Der Druck steigt, weil die Teilchen weniger Platz haben.',
        'Der Druck sinkt, weil die Teilchen langsamer werden.',
        'Der Druck sinkt, weil weniger Teilchen auf die Wand treffen.',
      ],
      cause: ['Vorgang', 'Wirkung'],
      expl:
        'Erwärmen macht die Teilchen schneller (Druck steigt), Zusammenschieben verkleinert das Volumen (Druck steigt), Abkühlen macht sie langsamer (Druck sinkt) und Ablassen verringert die Teilchenzahl (Druck sinkt).',
      fw: 'Temperatur, Volumen und Teilchenzahl eines Gases bestimmen im Teilchenmodell die Stöße der Teilchen gegen die Wand. Der Gasdruck entsteht durch diese Stöße.',
    }),
  () =>
    tag(
      coordinateClickTask({
        question:
          'Ein Gas wird bei konstanter Temperatur zusammengedrückt. Im Diagramm ist waagerecht das Volumen in Litern und senkrecht der Druck in bar aufgetragen. Der Messpunkt P(2|6) ist eingezeichnet. Wo liegt der Punkt für das Volumen 4 Liter?',
        x: 4,
        y: 3,
        xRange: [0, 12],
        yRange: [0, 12],
        cellSize: 24,
        markers: [{ x: 2, y: 6, label: 'P' }],
        instruction: 'Tippe auf den gesuchten Punkt im Diagramm:',
        solution: '(4|3)',
        explanation:
          'Bei konstanter Temperatur ist p · V konstant: 6 bar · 2 l = 12 bar·l. Für 4 l gilt p = 12 : 4 = 3 bar. Das doppelte Volumen bedeutet den halben Druck: Punkt (4|3).',
      }),
      'gd-pv-lesen',
      'Bei konstanter Temperatur und Gasmenge gilt für ein Gas das Gesetz von Boyle und Mariotte. Aus einem bekannten Messpunkt im p-V-Diagramm lassen sich damit weitere Punkte berechnen.',
    ),
  () =>
    tag(
      coordinateDrawTask({
        question:
          'Ein Gas wird bei konstanter Temperatur zusammengedrückt, es gilt p · V = 12 bar·l. Setze im Diagramm (waagerecht Volumen in l, senkrecht Druck in bar) die Punkte für V = 2 l, V = 3 l und V = 6 l.',
        solutionScene: scenePoints([[2, 6], [3, 4], [6, 2]], 8, 8),
        allowedTools: ['select', 'point', 'delete'],
        instruction: 'Werkzeug Punkt: tippe die drei Punkte ins Diagramm.',
        snap: 'integer',
        solution: '(2|6), (3|4), (6|2)',
        explanation:
          'Aus p = 12 bar·l : V folgt: V = 2 l → 6 bar, V = 3 l → 4 bar, V = 6 l → 2 bar. Die Punkte liegen auf einer Kurve, die mit wachsendem Volumen fällt.',
      }),
      'gd-pv-punkte',
      'Bei konstanter Temperatur und Gasmenge ist das Produkt p · V konstant (Gesetz von Boyle und Mariotte). Daraus berechnet man zu jedem Volumen den zugehörigen Druck.',
    ),
  () =>
    barChartTask({
      question:
        'Ein Gas steht bei der Temperatur 20 °C unter dem Druck 1 bar und nimmt 8 Liter ein. Es wird bei gleicher Temperatur auf 8 Liter, 4 Liter, 2 Liter und 1 Liter zusammengedrückt. Stelle den Druck bei jedem Volumen dar.',
      categories: ['8 l', '4 l', '2 l', '1 l'],
      data: [1, 2, 4, 8],
      yMax: 8,
      step: 1,
      yLabel: 'Druck in bar',
      solution: '1 bar, 2 bar, 4 bar, 8 bar',
      explanation:
        'p · V ist konstant: 1 bar · 8 l = 8 bar·l. Für 4 l gilt p = 2 bar, für 2 l p = 4 bar und für 1 l p = 8 bar. Halbiert man das Volumen, verdoppelt sich der Druck.',
      dedupeKey: `${KEY}-gd-volumen-druck-diagramm`,
    }),
  (rng) =>
    mc(rng, {
      key: 'gd-manometer',
      q: 'Ein Reifenmanometer zeigt 0 bar an. Was bedeutet das für den Reifen?',
      correct: 'Der Druck im Reifen ist genauso groß wie der Luftdruck der Umgebung.',
      wrong: [
        'Im Reifen ist ein Vakuum, es befindet sich keine Luft darin.',
        'Der Reifen steht unter dem Druck null, die Luft übt keine Kraft auf die Reifenwand aus.',
        'Der Druck im Reifen ist kleiner als der Luftdruck.',
      ],
      expl:
        'Ein Manometer zeigt die Differenz zum Außendruck an. Bei 0 bar ist der Druck im Reifen gleich dem Außendruck von etwa 1 bar. Im Reifen ist also noch Luft mit dem absoluten Druck 1 bar.',
      fw: 'Manometer an Reifen und Druckbehältern zeigen den Druck im Vergleich zur Umgebung an. Der absolute Druck ergibt sich aus p_abs = p_Über + p_Luft.',
    }),
  (rng) =>
    mc(rng, {
      key: 'gd-flasche-warum',
      q: 'In einer Tauchflasche mit 10 Litern Inhalt steckt viel mehr Atemluft, als 10 Liter Luft im Freien enthalten. Wie ist das möglich?',
      correct: 'Die Luft ist stark zusammengedrückt, es sind also viel mehr Teilchen im selben Volumen.',
      wrong: [
        'Die Teilchen der Luft sind in der Flasche viel kleiner als im Freien.',
        'Die Flasche erzeugt beim Füllen neue Luft aus dem Metall.',
        'Unter hohem Druck haben die Gasteilchen keine Masse mehr.',
      ],
      expl:
        'Gase lassen sich stark zusammendrücken, weil zwischen den Teilchen viel leerer Raum ist. Beim Füllen presst der Kompressor sehr viele Teilchen in das kleine Volumen; die Teilchen selbst bleiben unverändert.',
      fw: 'Im Teilchenmodell besteht ein Gas aus Teilchen mit großen Abständen. Wie viele Teilchen in einem Volumen stecken, kann man durch Zusammendrücken verändern.',
    }),
  (rng) =>
    dragDropSortTask({
      question:
        'Eine abgeschlossene Gasmenge (Produkt p · V = 12 bar·l) hat in vier Zuständen unterschiedliche Volumina. Ordne die Zustände nach dem Druck des Gases, der kleinste Druck zuerst.',
      items: [
        { label: 'Volumen 12 l', value: 0 },
        { label: 'Volumen 6 l', value: 1 },
        { label: 'Volumen 4 l', value: 2 },
        { label: 'Volumen 1,5 l', value: 3 },
      ],
      correctOrder: [0, 1, 2, 3],
      solution: '12 l < 6 l < 4 l < 1,5 l',
      explanation:
        'Aus p = 12 bar·l : V folgt: 12 l → 1 bar, 6 l → 2 bar, 4 l → 3 bar, 1,5 l → 8 bar. Je kleiner das Volumen, desto größer der Druck.',
      fachwissen: {
        text: 'Bei konstanter Temperatur und Gasmenge bleibt das Produkt p · V gleich (Gesetz von Boyle und Mariotte). Aus dem Volumen lässt sich damit der Druck berechnen.',
      },
      dedupeKey: `${KEY}-gd-zustaende-sortieren`,
      rng,
    }),
)

/**
 * Szenario-Gruppen: Aufgaben derselben Gruppe teilen eine Content-Identität (contentIds), damit
 * höchstens eine davon in einer Runde vorkommt (Regel 0c, uniqueRound.taskContentIds). Die
 * dedupeKeys bleiben verschieden. Jedes Thema behält danach mindestens 10 eindeutige Slots.
 */
const SCENARIO_GROUPS: Record<string, string> = {
  // hydraulik
  'k8lb1-hy-bremse-kraft': 'k8lb1-szenario-hydraulische-bremse',
  'k8lb1-hy-luftblase': 'k8lb1-szenario-hydraulische-bremse',
  'k8lb1-hy-bremsvorgang': 'k8lb1-szenario-hydraulische-bremse',
  // schweredruck
  'k8lb1-sd-staumauer': 'k8lb1-szenario-staumauer',
  'k8lb1-sd-wasser-stausee': 'k8lb1-szenario-staumauer',
  'k8lb1-sd-diagramm-lesen': 'k8lb1-szenario-wasser-tiefe-kennlinie',
  'k8lb1-sd-diagramm-zeichnen-wasser': 'k8lb1-szenario-wasser-tiefe-kennlinie',
  'k8lb1-sd-bodenkraft': 'k8lb1-szenario-gefaesse-20cm',
  'k8lb1-sd-gefaessformen': 'k8lb1-szenario-gefaesse-20cm',
  // auftrieb
  'k8lb1-au-ablesen-alu-luft': 'k8lb1-szenario-alu-quader-kraftmesser',
  'k8lb1-au-ablesen-alu-wasser': 'k8lb1-szenario-alu-quader-kraftmesser',
  // schwimmen
  'k8lb1-sw-ei-warum': 'k8lb1-szenario-ei-salzwasser',
  'k8lb1-sw-ei-salz-reihenfolge': 'k8lb1-szenario-ei-salzwasser',
  'k8lb1-sw-schiff-masse': 'k8lb1-szenario-binnenschiff-400m3',
  'k8lb1-sw-schiff-ladung': 'k8lb1-szenario-binnenschiff-400m3',
  // luftdruck
  'k8lb1-ld-torricelli-ablauf': 'k8lb1-szenario-torricelli-versuch',
  'k8lb1-ld-torricelli-wasser': 'k8lb1-szenario-torricelli-versuch',
  'k8lb1-ld-schraeges-rohr': 'k8lb1-szenario-torricelli-versuch',
  'k8lb1-ld-saeule-hg-wasser': 'k8lb1-szenario-torricelli-versuch',
  'k8lb1-ld-zahlenstrahl-hpa': 'k8lb1-szenario-960-hpa',
  'k8lb1-ld-einheit-hpa-pa': 'k8lb1-szenario-960-hpa',
  // gasdruck
  'k8lb1-gd-pv-lesen': 'k8lb1-szenario-gas-pv-12',
  'k8lb1-gd-pv-punkte': 'k8lb1-szenario-gas-pv-12',
  'k8lb1-gd-zustaende-sortieren': 'k8lb1-szenario-gas-pv-12',
}

const withScenarioGroups =
  (gen: Topic['generate']): Topic['generate'] =>
  (rng) => {
    const task = gen(rng)
    const group = task.dedupeKey ? SCENARIO_GROUPS[task.dedupeKey] : undefined
    return group ? { ...task, contentIds: [...(task.contentIds ?? []), group] } : task
  }

export const PHYSIK_K8_LB1_NEU_GENERATORS: Record<string, Topic['generate']> = {
  'ph-k8-lb1-druck': withScenarioGroups(druck),
  'ph-k8-lb1-hydraulik': withScenarioGroups(hydraulik),
  'ph-k8-lb1-schweredruck': withScenarioGroups(schweredruck),
  'ph-k8-lb1-auftrieb': withScenarioGroups(auftrieb),
  'ph-k8-lb1-schwimmen': withScenarioGroups(schwimmen),
  'ph-k8-lb1-luftdruck': withScenarioGroups(luftdruck),
  'ph-k8-lb1-gasdruck': withScenarioGroups(gasdruck),
}
