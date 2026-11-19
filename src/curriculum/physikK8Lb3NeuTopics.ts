/**
 * Physik Gymnasium Sachsen, Klasse 8, Lernbereich 3: Eigenschaften elektrischer Bauelemente.
 * Neu-Aufgabenbanken für bisher leere Themen (händisch formuliert; neu: true / released: false,
 * nur für Prüfer und Entwickler sichtbar).
 *
 * Diese Datei liefert Generatoren für alle IDs in PHYSIK_K8_LB3_NEU_TOPIC_IDS:
 *
 *   - ph-k8-lb3-widerstand  Elektrischer Widerstand
 *   - ph-k8-lb3-widerstandgesetz  Widerstandsgesetz R = ρ·l/A
 *   - ph-k8-lb3-kennlinie  U-I-Kennlinie
 *   - ph-k8-lb3-ntc-ptc  NTC und PTC
 *   - ph-k8-lb3-ohmgesetz  Ohmsches Gesetz anwenden
 *   - ph-k8-lb3-reihenschaltung  Widerstände in Reihe
 *   - ph-k8-lb3-parallelschaltung  Widerstände parallel
 *
 * Konventionen und Werte:
 * - Keine Kraft- oder Gewichtsrechnung in diesem Lernbereich; physik8.ts verwendet für LB3 kein g.
 * - Spezifischer Widerstand ρ bei 20 °C in Ω·mm²/m (Lehrbuch-/Tabellenwerte, gerundet):
 *   Kupfer 0,017; Aluminium 0,028; Wolfram 0,055; Eisen 0,10; Konstantan 0,50.
 * - Dezimalkomma, Einheiten in Frage und Antwort; Kennlinien: I in 100 mA (je Kästchen), U in V.
 * - Abgrenzung: K7 LB2 (Ohm einfach, Reihe/Parallel mit Lampen) bleibt dort; hier Widerstände,
 *   Ersatzwiderstand, Teilspannungen und Teilströme. Das handgeschriebene Geschwisterthema
 *   ph-k8-lb3-bauelemente (R = U/I mit ganzen Paaren, Kennlinie ohmsch, Einheit Ohm) wird nicht wiederholt.
 *   Szenarien aus physikK7Lb2NeuTopics.ts (LED mit 2 V/20 mA an 9 V, Tauchsieder 230 V/4 A, Glühlampen-Kennlinie
 *   als Erklärfrage, Teilspannung 100/200 Ω an 9 V, 20 Ω und 30 Ω parallel) werden hier nicht verwendet.
 *   Sensoren im Spannungsteiler (ph-k8-lbw-sensor) bleiben dort; hier nur die Grundeigenschaften von NTC/PTC.
 * - Messreihen (Glühlampe, NTC) sind gedachte Beispielwerte und in den Aufgaben so gekennzeichnet.
 *
 * Regeln (docs/PHYSIK-GYM-AUSBAU-PLAN.md, physik-agent-regeln):
 * - Alles bleibt neu: true / released: false; freigegebene Generatoren (physik8.ts) werden
 *   nicht angefasst. HAND_WRITTEN (physik8.ts) gewinnt bei Überschneidung.
 * - Jede Aufgabe hat einen eigenen dedupeKey (Präfix ph:k8n:), mindestens 10 unique Aufgaben je
 *   Thema, disjunkt zu den Geschwister-Themen (auch den handgeschriebenen) desselben Lernbereichs.
 * Prüfen: npx vitest run physikNeuQuality -t "K8 LB3"
 */
import type { Rng } from '../lib/rng'
import type { CoordinateScene } from '../lib/coordinateScene'
import {
  causeEffectTask,
  choicePickTask,
  circuitBuildTask,
  coordinateClickTask,
  coordinateDrawTask,
  dragDropSortTask,
  meterReadTask,
  mixedVariants,
  multiSelectTask,
  numberLineTask,
  pairMatchTask,
  valueTask,
} from './taskHelpers'
import type { Task, Topic } from './types'

export const PHYSIK_K8_LB3_NEU_TOPIC_IDS: readonly string[] = [
  'ph-k8-lb3-widerstand',
  'ph-k8-lb3-widerstandgesetz',
  'ph-k8-lb3-kennlinie',
  'ph-k8-lb3-ntc-ptc',
  'ph-k8-lb3-ohmgesetz',
  'ph-k8-lb3-reihenschaltung',
  'ph-k8-lb3-parallelschaltung',
]

// ─── lokale Helfer (nur in dieser Datei) ──────────────────────────────────────

/** Eindeutiger dedupeKey-Präfix aller Aufgaben dieser Datei. */
const pk = (key: string): string => `ph:k8n:lb3-${key}`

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
      dedupeKey: pk(s.key),
      instruction: s.hint ?? 'Wähle die zutreffende Aussage:',
    })

interface MsSpec {
  key: string
  q: string
  right: string[]
  wrong: string[]
  why: string
  fw: string
  hint?: string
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
      dedupeKey: pk(s.key),
      instruction: s.hint ?? 'Tippe alle zutreffenden Aussagen an:',
    })

interface PairSpec {
  key: string
  q: string
  pairs: Array<[string, string]>
  why: string
  fw: string
  hint?: string
  leftTitle?: string
  rightTitle?: string
}

const pairParts = (s: PairSpec, rng: Rng) => {
  const left = s.pairs.map(([l], i) => ({ id: `l${i}`, label: l }))
  const rightAll = s.pairs.map(([, r], i) => ({ id: `r${i}`, label: r }))
  const correctLinks: Record<string, string> = {}
  s.pairs.forEach((_, i) => {
    correctLinks[`l${i}`] = `r${i}`
  })
  return {
    left,
    right: shuffled(rng, rightAll),
    correctLinks,
    solution: s.pairs.map(([l, r]) => `${l} → ${r}`).join('; '),
  }
}

const pm =
  (s: PairSpec) =>
  (rng: Rng): Task => {
    const p = pairParts(s, rng)
    return pairMatchTask({
      question: s.q,
      left: p.left,
      right: p.right,
      correctLinks: p.correctLinks,
      solution: p.solution,
      explanation: s.why,
      fachwissen: { text: s.fw },
      dedupeKey: pk(s.key),
      instruction: s.hint ?? 'Tippe links einen Begriff, dann rechts die passende Zuordnung.',
    })
  }

const ce =
  (s: PairSpec) =>
  (rng: Rng): Task => {
    const p = pairParts(s, rng)
    return causeEffectTask({
      question: s.q,
      left: p.left,
      right: p.right,
      correctLinks: p.correctLinks,
      solution: p.solution,
      explanation: s.why,
      fachwissen: { text: s.fw },
      dedupeKey: pk(s.key),
      leftTitle: s.leftTitle,
      rightTitle: s.rightTitle,
      instruction: s.hint,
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
  eps?: number
  /** Lösungstext, falls er vom gerundeten Wert abweichen soll. */
  solution?: string
}

const val =
  (s: ValSpec) =>
  (): Task =>
    valueTask({
      question: s.q,
      answerKind: s.kind,
      unit: s.unit,
      value: s.value,
      solution: s.solution ?? `${de(s.value)} ${s.unit}`,
      explanation: s.why,
      fachwissen: { text: s.fw },
      dedupeKey: pk(s.key),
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
      dedupeKey: pk(s.key),
    })

/** Widget-Aufgaben (meterReadTask, circuitBuildTask) nehmen kein Fachwissen im Input: hier anhängen. */
const withFw = (t: Task, text: string): Task => ({ ...t, fachwissen: { text } })

/** Gerade durch den Ursprung und (x2 | y2) als Zielszene für coordinateDrawTask. */
const originLine = (x2: number, y2: number, xMax: number, yMax: number, id: string): CoordinateScene => ({
  xRange: [0, xMax],
  yRange: [0, yMax],
  snap: 'integer',
  objects: [{ id, kind: 'line', x1: 0, y1: 0, x2, y2 }],
})

// ─── ph-k8-lb3-widerstand: Elektrischer Widerstand ────────────────────────────

const widerstand: Topic['generate'] = mixedVariants(
  mc({
    key: 'w-ursache-stoesse',
    q: 'Durch einen Kupferdraht fließt ein Strom. Wodurch kommt der elektrische Widerstand des Drahtes zustande?',
    right:
      'Die frei beweglichen Elektronen stoßen immer wieder mit den schwingenden Atomrümpfen zusammen und werden dabei in ihrer Bewegung behindert.',
    wrong: [
      'Die Elektronen werden im Draht nach und nach verbraucht, sodass am Ende weniger ankommen.',
      'Die Atomrümpfe wandern entgegen der Elektronenbewegung durch den Draht.',
      'Die Batterie gibt nur so viele Elektronen ab, wie der Draht aufnehmen kann.',
    ],
    why: 'Die Leitungselektronen bewegen sich durch das Gitter der Atomrümpfe und werden dabei immer wieder abgelenkt und gebremst. Diese Behinderung ist der Widerstand. Elektronen gehen dabei nicht verloren: Durch jeden Querschnitt des Drahtes fließt in jeder Sekunde die gleiche Ladung.',
    fw: 'Der elektrische Widerstand beschreibt, wie stark ein Leiter den Strom behindert, und wird in Ohm gemessen. In einem Metall bewegen sich frei bewegliche Elektronen zwischen den Atomrümpfen, die fest im Gitter sitzen und um ihre Plätze schwingen.',
  }),
  val({
    key: 'w-kohm-in-ohm',
    q: 'Auf einem Widerstand steht die Angabe 4,7 kΩ. Gib den Widerstandswert in Ohm an.',
    value: 4700,
    unit: 'Ω',
    kind: 'integer',
    why: 'Ein Kiloohm sind 1000 Ohm. Also gilt 4,7 kΩ = 4,7 · 1000 Ω = 4700 Ω.',
    fw: 'Die Vorsilbe Kilo steht für Tausend, die Vorsilbe Mega für eine Million. Es gilt 1 kΩ = 1000 Ω und 1 MΩ = 1000 kΩ = 1 000 000 Ω.',
  }),
  val({
    key: 'w-mohm-in-kohm',
    q: 'Ein Widerstand in einem Messgerät hat den Wert 0,22 MΩ. Gib den Wert in Kiloohm an.',
    value: 220,
    unit: 'kΩ',
    kind: 'integer',
    why: 'Ein Megaohm sind 1000 Kiloohm. Also gilt 0,22 MΩ = 0,22 · 1000 kΩ = 220 kΩ.',
    fw: 'Zwischen benachbarten Einheiten Ω, kΩ und MΩ liegt jeweils der Faktor 1000. Beim Wechsel zur kleineren Einheit wird die Maßzahl größer.',
  }),
  srt({
    key: 'w-sort-groessenordnung',
    q: 'Ordne die Objekte nach ihrem elektrischen Widerstand. Beginne mit dem kleinsten Widerstand.',
    inOrder: [
      'Kupferkabel, 1 m lang, Querschnitt 1,5 mm² (etwa 0,01 Ω)',
      'Glühlämpchen einer Taschenlampe im Betrieb (etwa 12 Ω)',
      'Glühlampe 60 W an 230 V im Betrieb (etwa 900 Ω)',
      'trockene Haut zwischen beiden Händen (etwa 500 kΩ)',
      'Porzellan-Isolator einer Freileitung (über 1 GΩ)',
    ],
    why: 'Ein kurzes dickes Kupferkabel setzt dem Strom kaum etwas entgegen. Glühlampen haben Widerstände von einigen Ohm bis einigen hundert Ohm, trockene Haut schon hunderte Kiloohm, ein Isolator mehr als Milliarden Ohm.',
    fw: 'Widerstände werden in Ohm (Ω), Kiloohm (kΩ), Megaohm (MΩ) und Gigaohm (GΩ) angegeben; zur jeweils nächsten Einheit gehört der Faktor 1000. Vor dem Vergleichen müssen alle Werte in dieselbe Einheit umgerechnet werden.',
  }),
  mc({
    key: 'w-messen-direkt',
    q: 'Wie bestimmt man den Widerstand eines einzelnen Bauteils unmittelbar mit einem Vielfachmessgerät?',
    right:
      'Das Bauteil wird von der Schaltung getrennt, ohne Spannung allein an das Gerät gelegt, und das Gerät steht im Widerstandsbereich (Ω).',
    wrong: [
      'Das Gerät steht im Strombereich, wird in Reihe zum Bauteil an die Batterie geschaltet und zeigt dann dessen Widerstand an.',
      'Das Gerät steht im Spannungsbereich, wird an die Batterie angeschlossen und zeigt dann den Widerstand des Bauteils an.',
      'Man misst die Stromstärke durch das Bauteil an der Batterie; diese Zahl ist bereits der Widerstand in Ohm.',
    ],
    why: 'Im Widerstandsbereich liefert das Messgerät selbst einen kleinen Strom und bestimmt daraus den Widerstand. Fremde Spannungen oder parallele Zweige würden das Ergebnis verfälschen. Stromstärke und Widerstand sind verschiedene Größen mit verschiedenen Einheiten.',
    fw: 'Der Widerstand eines Bauteils lässt sich indirekt aus Spannung und Stromstärke (R = U/I) oder direkt mit einem geeigneten Messgerät bestimmen. Ein Vielfachmessgerät kann mehrere Größen messen; man wählt sie und den Messbereich am Drehschalter.',
  }),
  val({
    key: 'w-buegeleisen-r',
    q: 'Das Heizelement eines Bügeleisens liegt an 230 V; dabei fließt die Stromstärke 5,0 A. Berechne den Widerstand des Heizelements.',
    value: 46,
    unit: 'Ω',
    kind: 'integer',
    why: 'R = U / I = 230 V / 5,0 A = 46 Ω.',
    fw: 'Der Widerstand eines Bauteils ist der Quotient aus der anliegenden Spannung und der Stromstärke durch das Bauteil, R = U/I. Die Einheit ist 1 Ω = 1 V/1 A.',
  }),
  ms({
    key: 'w-ms-aussagen',
    q: 'Welche Aussagen über den elektrischen Widerstand sind richtig?',
    right: [
      'Bei gleicher Spannung fließt durch ein Bauteil mit größerem Widerstand die kleinere Stromstärke.',
      'Auch ein kurzer Kupferdraht hat einen Widerstand, der aber sehr klein ist.',
      'Im Widerstand wird elektrische Energie in thermische Energie umgewandelt.',
    ],
    wrong: [
      'Ein guter Isolator hat den Widerstand 0 Ω.',
      'Der Widerstand eines Bauteils ist die größte Stromstärke, die es aushält.',
    ],
    why: 'Je größer der Widerstand, desto weniger Strom fließt bei gegebener Spannung. Jeder Leiter hat einen Widerstand, und in ihm erwärmen die abgebremsten Elektronen das Material. Ein Isolator hat dagegen einen extrem großen Widerstand, und die Belastbarkeit ist eine andere Größe als der Widerstand.',
    fw: 'Der Widerstand R eines Bauteils ist durch den Quotienten R = U/I festgelegt und wird in Ohm (Ω) gemessen. Er hängt vom Stoff, von den Abmessungen und von der Temperatur des Bauteils ab.',
  }),
  val({
    key: 'w-kurzschluss-strom',
    q: 'Zwischen den Polen einer Autobatterie (12 V) liegt versehentlich ein Werkzeug, dessen Widerstand nur 0,05 Ω beträgt. Berechne die Stromstärke.',
    value: 240,
    unit: 'A',
    kind: 'integer',
    why: 'I = U / R = 12 V / 0,05 Ω = 240 A. Eine so große Stromstärke erhitzt Werkzeug und Kabel stark und kann Verbrennungen oder einen Brand verursachen.',
    fw: 'Bei einem Kurzschluss verbindet ein Leiter mit sehr kleinem Widerstand die Pole der Quelle direkt. Bei gleicher Spannung ist die Stromstärke umso größer, je kleiner der Widerstand ist, I = U/R.',
  }),
  pm({
    key: 'w-pm-bauteile',
    q: 'Ordne jedem Bauteil die passende Eigenschaft oder Aufgabe zu.',
    pairs: [
      ['Festwiderstand', 'hat einen unveränderlichen, aufgedruckten Wert'],
      ['Schiebewiderstand', 'Widerstandswert lässt sich mit einem Schleifer verstellen'],
      ['Vorwiderstand einer LED', 'begrenzt die Stromstärke durch die LED'],
      ['Heizdraht', 'wandelt elektrische Energie in Wärme um'],
    ],
    why: 'Festwiderstände sind für einen bestimmten Wert gefertigt, Schiebewiderstände lassen sich stufenlos einstellen. Ein Vorwiderstand schützt die LED vor zu großer Stromstärke, ein Heizdraht nutzt den Widerstand gezielt zum Erwärmen.',
    fw: 'Bauteile mit Widerstand gibt es in vielen Bauformen und für ganz verschiedene Aufgaben im Stromkreis. Zum Zuordnen überlegt man, welche Wirkung im Stromkreis jeweils gewünscht ist.',
  }),
  (): Task => ({
    ...numberLineTask({
      question:
        'Ein Widerstand trägt die Aufschrift 2200 Ω. Markiere diesen Wert auf der Zahlengeraden, die in Kiloohm beschriftet ist.',
      min: 0,
      max: 5,
      step: 0.1,
      decimals: 1,
      labelStep: 0.5,
      value: 2.2,
      solution: '2,2 kΩ',
      explanation: '2200 Ω = 2200 : 1000 kΩ = 2,2 kΩ. Der Wert liegt zwei Schritte zu je 0,1 hinter der 2.',
    }),
    dedupeKey: pk('w-zahlengerade-2200'),
    fachwissen: {
      text: 'Eine Skala in Kiloohm erfordert das Umrechnen von Ohm: Man teilt durch 1000. So ergibt sich die Stelle, an der der Wert auf der Zahlengeraden liegt.',
    },
  }),
  mc({
    key: 'w-toaster-zuleitung',
    q: 'Durch die Heizdrähte eines Toasters und durch sein Anschlusskabel fließt dieselbe Stromstärke. Trotzdem glühen nur die Heizdrähte. Wie lässt sich das erklären?',
    right:
      'Die dünnen Heizdrähte aus einer Widerstandslegierung haben einen viel größeren Widerstand als die Kupferleitung, und in ihnen wird mehr Energie in Wärme umgewandelt.',
    wrong: [
      'Durch die Kupferleitung fließt kein Strom, weil Kupfer ein Isolator ist.',
      'Durch die Heizdrähte fließt eine größere Stromstärke als durch das Anschlusskabel.',
      'Kupfer wird beim Stromfluss nicht warm, weil es keinen Widerstand besitzt.',
    ],
    why: 'Heizdrähte und Anschlusskabel liegen in Reihe, also fließt durch beide dieselbe Stromstärke. Der Heizdraht hat aber einen viel größeren Widerstand, und in ihm geben die Elektronen viel Energie an die Atomrümpfe ab. Auch das Kupferkabel hat einen Widerstand, er ist nur sehr klein.',
    fw: 'In Reihe geschaltete Bauteile werden von derselben Stromstärke durchflossen. Der Widerstand eines Drahtes folgt aus R = ρ · l / A.',
  }),
  mc({
    key: 'w-vorwiderstand-led-warum',
    q: 'Eine LED soll an einer Batterie mit 4,5 V betrieben werden. Warum schaltet man einen Widerstand in Reihe dazu?',
    right: 'Der Widerstand begrenzt die Stromstärke, sodass die LED nicht überlastet wird.',
    wrong: [
      'Der Widerstand erhöht die Spannung an der LED, damit sie heller leuchtet.',
      'Der Widerstand speichert die Elektronen, die die LED zum Leuchten braucht.',
      'Der Widerstand sorgt dafür, dass der Strom nur in eine Richtung fließen kann.',
    ],
    why: 'Eine LED hat im Betrieb einen kleinen Widerstand. Ohne Vorwiderstand würde bei 4,5 V eine zu große Stromstärke fließen und die LED zerstören. Der in Reihe geschaltete Widerstand nimmt einen Teil der Spannung auf und begrenzt dadurch den Strom.',
    fw: 'Leuchtdioden sind empfindliche Bauteile mit nur begrenzter Belastbarkeit. Welche Stromstärke in einem Stromkreis fließt, legen die Spannung und der Gesamtwiderstand fest, I = U/R.',
  }),
  (): Task =>
    withFw(
      circuitBuildTask({
        question:
          'Baue einen Stromkreis, in dem die LED D1 mit einem Vorwiderstand R1 hintereinander an der Batterie betrieben wird.',
        cols: 4,
        rows: 3,
        stock: [
          { kind: 'battery', id: 'B' },
          { kind: 'resistor', id: 'R1', label: 'R1' },
          { kind: 'led', id: 'D1', label: 'D1' },
          { kind: 'wire', id: 'w1' },
          { kind: 'corner', id: 'c1' },
          { kind: 'corner', id: 'c2' },
          { kind: 'corner', id: 'c3' },
          { kind: 'corner', id: 'c4' },
        ],
        requires: [
          { type: 'closedLoop', through: ['D1', 'R1'] },
          { type: 'series', a: 'R1', b: 'D1' },
        ],
        reference: [
          { id: 'c1', col: 0, row: 0, rot: 1 },
          { id: 'B', col: 1, row: 0 },
          { id: 'R1', col: 2, row: 0 },
          { id: 'c2', col: 3, row: 0, rot: 2 },
          { id: 'c3', col: 3, row: 1, rot: 3 },
          { id: 'D1', col: 2, row: 1 },
          { id: 'w1', col: 1, row: 1 },
          { id: 'c4', col: 0, row: 1 },
        ],
        solution: 'Batterie, Widerstand R1 und LED D1 bilden einen geschlossenen Kreis; die LED liegt in Durchlassrichtung.',
        explanation:
          'Widerstand und LED liegen hintereinander im selben Stromweg, sodass der Strom durch beide gleich groß ist. Die LED leitet nur in Durchlassrichtung (Anode zum Pluspol), deshalb muss sie richtig herum eingebaut sein. Würde man den Widerstand weglassen, wäre die Stromstärke durch die LED viel zu groß.',
        dedupeKey: pk('w-bau-led-vorwiderstand'),
      }),
      'Ein Vorwiderstand wird in Reihe zum Bauteil geschaltet, dessen Stromstärke begrenzt werden soll. Eine LED lässt den Strom nur in einer Richtung durch; sie leuchtet nur, wenn ihre Anode mit dem Pluspol verbunden ist.',
    ),
)

// ─── ph-k8-lb3-widerstandgesetz: Widerstandsgesetz R = ρ·l/A ───────────────────

const widerstandgesetz: Topic['generate'] = mixedVariants(
  val({
    key: 'g-kabeltrommel-kupfer',
    q: 'Eine Ader einer Kabeltrommel besteht aus einem 75 m langen Kupferdraht mit dem Querschnitt 1,5 mm². Berechne seinen Widerstand. Der spezifische Widerstand von Kupfer beträgt 0,017 Ω·mm²/m.',
    value: 0.85,
    unit: 'Ω',
    kind: 'decimal',
    eps: 0.005,
    why: 'R = ρ · l / A = 0,017 Ω·mm²/m · 75 m / 1,5 mm² = 1,275 Ω·mm² / 1,5 mm² = 0,85 Ω.',
    fw: 'Der Widerstand eines Drahtes hängt von Material, Länge und Querschnitt ab: R = ρ · l / A. Der spezifische Widerstand ρ ist eine Stoffkonstante und wird oft in Ω·mm²/m angegeben; dann setzt man l in m und A in mm² ein.',
  }),
  val({
    key: 'g-konstantan-schuelerversuch',
    q: 'Für einen Schülerversuch wird ein 2,4 m langer Konstantandraht mit dem Querschnitt 0,20 mm² verwendet. Berechne seinen Widerstand. Konstantan hat den spezifischen Widerstand 0,50 Ω·mm²/m.',
    value: 6,
    unit: 'Ω',
    kind: 'integer',
    why: 'R = ρ · l / A = 0,50 Ω·mm²/m · 2,4 m / 0,20 mm² = 1,2 Ω·mm² / 0,20 mm² = 6 Ω.',
    fw: 'Mit R = ρ · l / A lässt sich der Widerstand jedes Drahtes berechnen, wenn Stoff, Länge und Querschnitt bekannt sind. Konstantan hat im Vergleich zu Kupfer einen etwa dreißigmal größeren spezifischen Widerstand und eignet sich deshalb für Widerstandsdrähte.',
  }),
  val({
    key: 'g-eisendraht-laenge',
    q: 'Ein Eisendraht mit dem Querschnitt 0,50 mm² soll den Widerstand 4,0 Ω haben. Wie lang muss er sein? Eisen hat den spezifischen Widerstand 0,10 Ω·mm²/m.',
    value: 20,
    unit: 'm',
    kind: 'integer',
    why: 'Aus R = ρ · l / A folgt l = R · A / ρ = 4,0 Ω · 0,50 mm² / 0,10 Ω·mm²/m = 20 m.',
    fw: 'Das Widerstandsgesetz R = ρ · l / A lässt sich nach jeder Größe umstellen. Dabei müssen Längen in m und Querschnitte in mm² eingesetzt werden, wenn ρ in Ω·mm²/m angegeben ist.',
  }),
  val({
    key: 'g-alu-zuleitung-querschnitt',
    q: 'Eine 100 m lange Zuleitung aus Aluminium soll höchstens den Widerstand 0,56 Ω haben. Welchen Querschnitt muss der Draht mindestens haben? Aluminium hat den spezifischen Widerstand 0,028 Ω·mm²/m.',
    value: 5,
    unit: 'mm²',
    kind: 'integer',
    why: 'Aus R = ρ · l / A folgt A = ρ · l / R = 0,028 Ω·mm²/m · 100 m / 0,56 Ω = 2,8 Ω·mm² / 0,56 Ω = 5 mm².',
    fw: 'Das Widerstandsgesetz R = ρ · l / A lässt sich auch nach dem Querschnitt umstellen. Zugleich gilt: Ein größerer Querschnitt gibt den Elektronen mehr Platz im Leiter.',
  }),
  ce({
    key: 'g-ce-umformen',
    q: 'Ein Kupferdraht mit dem Widerstand R wird auf verschiedene Weise umgeformt. Ordne jeder Umformung die Wirkung auf den Widerstand zu.',
    leftTitle: 'Umformung',
    rightTitle: 'Widerstand danach',
    pairs: [
      ['Der Draht wird gleichmäßig auf die doppelte Länge ausgezogen (der Draht wird dabei dünner, die Kupfermenge bleibt gleich).', 'etwa 4 R'],
      ['Der Draht wird in der Mitte durchgeschnitten, nur eine Hälfte wird verwendet.', 'R / 2'],
      ['Der Draht wird in der Mitte durchgeschnitten, beide Hälften liegen nebeneinander und werden an beiden Enden verbunden.', 'R / 4'],
    ],
    why: 'Beim Ausziehen verdoppelt sich die Länge, und weil die Kupfermenge gleich bleibt, halbiert sich der Querschnitt: R wird 2 · 2 = 4-mal so groß. Eine Hälfte hat die halbe Länge bei gleichem Querschnitt, also R / 2. Zwei nebeneinanderliegende Hälften haben die halbe Länge und zusammen den doppelten Querschnitt: R / 2 · 1/2 = R / 4.',
    fw: 'Der Widerstand eines Drahtes wird durch Stoff, Länge und Querschnitt bestimmt: R = ρ · l / A. Beim Umformen eines Drahtes ändern sich Länge und Querschnitt oft gemeinsam.',
  }),
  mc({
    key: 'g-durchmesser-verdoppelt',
    q: 'Ein runder Draht wird durch einen Draht gleichen Stoffes und gleicher Länge ersetzt, dessen Durchmesser doppelt so groß ist. Wie ändert sich der Widerstand?',
    right: 'Er sinkt auf ein Viertel.',
    wrong: ['Er sinkt auf die Hälfte.', 'Er bleibt gleich.', 'Er verdoppelt sich.'],
    why: 'Der Querschnitt eines runden Drahtes ist A = π · d² / 4. Verdoppelt man den Durchmesser, so wird die Querschnittsfläche viermal so groß. Weil R umgekehrt proportional zu A ist, sinkt der Widerstand auf ein Viertel.',
    fw: 'Für einen runden Draht mit dem Durchmesser d beträgt die Querschnittsfläche A = π · d² / 4. Der Widerstand eines Drahtes folgt aus R = ρ · l / A.',
  }),
  val({
    key: 'g-wolfram-glueh',
    q: 'Die Glühwendel einer Lampe besteht aus Wolframdraht. Gestreckt wäre der Draht 0,80 m lang und hätte den Querschnitt 0,020 mm². Berechne seinen Widerstand bei 20 °C. Wolfram hat bei 20 °C den spezifischen Widerstand 0,055 Ω·mm²/m.',
    value: 2.2,
    unit: 'Ω',
    kind: 'decimal',
    eps: 0.005,
    why: 'R = ρ · l / A = 0,055 Ω·mm²/m · 0,80 m / 0,020 mm² = 0,044 Ω·mm² / 0,020 mm² = 2,2 Ω. Im glühenden Zustand ist der Widerstand viel größer.',
    fw: 'Mit R = ρ · l / A berechnet man den Widerstand eines Drahtes aus Stoff, Länge und Querschnitt. Der spezifische Widerstand ρ ist eine Stoffkonstante, die auch von der Temperatur abhängt; Tabellenwerte gelten meist für 20 °C.',
  }),
  mc({
    key: 'g-rho-bedeutung',
    q: 'Für Kupfer gilt ρ = 0,017 Ω·mm²/m (bei 20 °C). Was bedeutet diese Angabe?',
    right: 'Ein Kupferdraht von 1 m Länge und 1 mm² Querschnitt hat den Widerstand 0,017 Ω.',
    wrong: [
      'Ein Kupferdraht von 1 m Länge und 1 mm Durchmesser hat den Widerstand 0,017 Ω.',
      'Ein Kupferdraht darf bis zur Stromstärke 0,017 A belastet werden.',
      'Ein Kupferdraht von 1 mm² Querschnitt und beliebiger Länge hat immer den Widerstand 0,017 Ω.',
    ],
    why: 'Der spezifische Widerstand gibt den Widerstand eines Drahtes mit der Länge 1 m und dem Querschnitt 1 mm² an. Mit R = ρ · l / A wird daraus der Widerstand für andere Längen und Querschnitte: Er wächst mit der Länge und sinkt mit dem Querschnitt.',
    fw: 'Der spezifische Widerstand ρ ist eine Stoffkonstante, die vom Material und von der Temperatur abhängt. Mit R = ρ · l / A berechnet man den Widerstand eines Drahtes.',
  }),
  mc({
    key: 'g-heizdraht-material',
    q: 'Warum verwendet man für Heizdrähte und Messwiderstände gern Legierungen wie Konstantan statt Kupfer?',
    right: 'Wegen des großen spezifischen Widerstands erreicht man mit kurzen, dünnen Drähten große Widerstände.',
    wrong: [
      'Konstantan leitet den Strom besser als Kupfer.',
      'Konstantan hat einen kleineren spezifischen Widerstand als Kupfer und wird deshalb weniger warm.',
      'Konstantan ist ein Halbleiter, dessen Widerstand bei Erwärmung stark sinkt.',
    ],
    why: 'Ein großer spezifischer Widerstand ermöglicht bei kleiner Länge einen großen Widerstand. Konstantan leitet schlechter als Kupfer, ist aber trotzdem ein Leiter. Außerdem ändert sich sein Widerstand mit der Temperatur kaum, was für Messwiderstände wichtig ist.',
    fw: 'Für Heizdrähte und Messwiderstände wählt man den Werkstoff nach seinen Eigenschaften aus. Der Widerstand eines Drahtes folgt aus R = ρ · l / A.',
  }),
  mc({
    key: 'g-kabeltrommel-querschnitt',
    q: 'Für ein 50 m langes Verlängerungskabel wird ein Kabel mit größerem Leiterquerschnitt gewählt als für ein 5 m langes. Wozu dient das?',
    right: 'Der größere Querschnitt verringert den Widerstand der langen Leitung, sodass sie sich weniger erwärmt.',
    wrong: [
      'Der größere Querschnitt vergrößert den Widerstand und schützt dadurch das Gerät.',
      'Durch den größeren Querschnitt wird die Spannung der Steckdose höher.',
      'Der größere Querschnitt ist nur für das Aussehen des Kabels wichtig.',
    ],
    why: 'Eine lange Leitung hat einen größeren Widerstand. Mit größerem Querschnitt sinkt er wieder, und die Leitung erwärmt sich bei gleicher Stromstärke weniger.',
    fw: 'Der Widerstand einer Leitung folgt aus R = ρ · l / A. Kabel werden passend zu den Stromstärken ausgewählt, die in ihnen fließen sollen.',
  }),
  mc({
    key: 'g-schiebewiderstand-schleifer',
    q: 'Bei einem Schiebewiderstand mit einem Draht auf einem Keramikrohr wird der Schleifer so verschoben, dass der Strom eine längere Drahtstrecke durchfließen muss. Was geschieht mit dem Widerstand?',
    right: 'Er wird größer, weil der Widerstand mit der Länge des durchflossenen Drahtes wächst.',
    wrong: [
      'Er wird kleiner, weil der Strom mehr Platz hat.',
      'Er bleibt gleich, weil Stoff und Querschnitt gleich bleiben.',
      'Er wird kleiner, weil der Draht sich beim Verschieben abkühlt.',
    ],
    why: 'Stoff und Querschnitt des Drahtes ändern sich nicht, nur die durchflossene Länge. Nach R = ρ · l / A wächst der Widerstand proportional zur Länge.',
    fw: 'Ein Schiebewiderstand besteht aus einem Widerstandsdraht auf einem Keramikrohr und einem verschiebbaren Schleifer. Der Widerstand eines Drahtes folgt aus R = ρ · l / A.',
  }),
  srt({
    key: 'g-sort-kupferdraehte',
    q: 'Vier Kupferdrähte haben unterschiedliche Längen und Querschnitte. Ordne sie nach ihrem Widerstand. Beginne mit dem kleinsten Widerstand.',
    inOrder: [
      'Länge 5 m, Querschnitt 1,0 mm²',
      'Länge 10 m, Querschnitt 1,0 mm²',
      'Länge 10 m, Querschnitt 0,5 mm²',
      'Länge 20 m, Querschnitt 0,5 mm²',
    ],
    why: 'Mit ρ = 0,017 Ω·mm²/m ergeben sich 0,085 Ω, 0,17 Ω, 0,34 Ω und 0,68 Ω. Der Widerstand wächst mit der Länge und sinkt mit dem Querschnitt; deshalb hat der lange, dünne Draht den größten Widerstand.',
    fw: 'Alle vier Drähte bestehen aus demselben Stoff, deshalb entscheidet nur der Quotient l/A. Je größer l/A, desto größer ist der Widerstand R = ρ · l / A.',
  }),
  (): Task =>
    coordinateClickTask({
      question:
        'Ein Konstantandraht mit dem Querschnitt 1,0 mm² hat den spezifischen Widerstand 0,50 Ω·mm²/m. Markiere im R-l-Diagramm (Länge l in m waagerecht, Widerstand R in Ω senkrecht) den Punkt für die Drahtlänge 6 m.',
      x: 6,
      y: 3,
      xRange: [0, 10],
      yRange: [0, 6],
      solution: 'Punkt (6 | 3)',
      explanation: 'R = ρ · l / A = 0,50 Ω·mm²/m · 6 m / 1,0 mm² = 3 Ω. Der gesuchte Punkt hat also die Koordinaten l = 6 m und R = 3 Ω.',
      instruction: 'Tippe auf den gesuchten Punkt im Koordinatensystem:',
      dedupeKey: pk('g-rl-punkt-konstantan'),
      fachwissen: {
        text: 'Bei gleichem Stoff und gleichem Querschnitt ist der Widerstand proportional zur Länge. Im R-l-Diagramm liegen die Messpunkte deshalb auf einer Geraden durch den Ursprung.',
      },
    }),
  (): Task => ({
    ...coordinateDrawTask({
      question:
        'Zeichne im R-l-Diagramm (Länge l in m waagerecht, Widerstand R in Ω senkrecht) die Gerade für einen Konstantandraht mit dem Querschnitt 1,0 mm² (ρ = 0,50 Ω·mm²/m).',
      solutionScene: originLine(8, 4, 10, 6, 'r-l-konstantan'),
      solution: 'Gerade durch den Ursprung und den Punkt (8 | 4)',
      explanation: 'Je Meter Draht kommen 0,50 Ω hinzu: 8 m haben 4 Ω. Die Gerade verläuft daher durch den Ursprung und den Punkt (8 | 4).',
      allowedTools: ['select', 'line', 'delete'],
      instruction: 'Wähle das Werkzeug „Gerade“ und setze zwei Punkte auf der gesuchten Linie.',
    }),
    dedupeKey: pk('g-rl-gerade-konstantan'),
    fachwissen: {
      text: 'Bei gleichem Stoff und gleichem Querschnitt ist R proportional zur Länge l. Die Steigung der Geraden im R-l-Diagramm beträgt ρ / A.',
    },
  }),
)

// ─── ph-k8-lb3-kennlinie: U-I-Kennlinie (Draht, Glühlampe) ─────────────────────

const kennlinie: Topic['generate'] = mixedVariants(
  (): Task => ({
    ...coordinateDrawTask({
      question:
        'Ein Konstantandraht hat bei gleichbleibender Temperatur den Widerstand 20 Ω. Zeichne seine Kennlinie im I-U-Diagramm (Spannung U in V waagerecht, Stromstärke I in 100 mA senkrecht, ein Kästchen = 100 mA).',
      solutionScene: originLine(4, 2, 8, 5, 'kennlinie-20ohm'),
      solution: 'Gerade durch den Ursprung und den Punkt (4 | 2)',
      explanation:
        'Bei 4 V fließt I = U / R = 4 V / 20 Ω = 0,2 A = 200 mA, das sind 2 Kästchen. Die Kennlinie ist eine Gerade durch den Ursprung und den Punkt (4 | 2).',
      allowedTools: ['select', 'line', 'delete'],
      instruction: 'Wähle das Werkzeug „Gerade“ und setze zwei Punkte auf der gesuchten Linie.',
    }),
    dedupeKey: pk('k-draw-draht-20ohm'),
    fachwissen: {
      text: 'Die Kennlinie zeigt, wie die Stromstärke von der Spannung abhängt. Aus dem Widerstand lässt sich zu jeder Spannung die Stromstärke berechnen, I = U/R, und umgekehrt erhält man aus jedem Punkt der Kennlinie den Widerstand als Quotient U/I.',
    },
  }),
  (): Task => ({
    ...coordinateDrawTask({
      question:
        'Ein Kohleschichtwiderstand hat den Widerstand 40 Ω. Zeichne seine Kennlinie im I-U-Diagramm (Spannung U in V waagerecht, Stromstärke I in 100 mA senkrecht, ein Kästchen = 100 mA).',
      solutionScene: originLine(4, 1, 8, 5, 'kennlinie-40ohm'),
      solution: 'Gerade durch den Ursprung und den Punkt (4 | 1)',
      explanation:
        'Bei 4 V fließt I = U / R = 4 V / 40 Ω = 0,1 A = 100 mA, das ist 1 Kästchen. Die Gerade ist flacher als die eines 20-Ω-Widerstands, weil bei gleicher Spannung weniger Strom fließt.',
      allowedTools: ['select', 'line', 'delete'],
      instruction: 'Wähle das Werkzeug „Gerade“ und setze zwei Punkte auf der gesuchten Linie.',
    }),
    dedupeKey: pk('k-draw-kohle-40ohm'),
    fachwissen: {
      text: 'Die Kennlinie zeigt, wie die Stromstärke von der Spannung abhängt. Zu einer gewählten Spannung berechnet man die Stromstärke mit I = U/R und rechnet sie auf die Einheit der Achse um.',
    },
  }),
  (): Task =>
    coordinateClickTask({
      question:
        'Für die Kennlinie eines Glühlämpchens liegt diese Messreihe vor (Beispielwerte): 1 V und 0,2 A; 2 V und 0,3 A; 4 V und 0,5 A; 6 V und 0,6 A. Trage alle vier Messpunkte in das I-U-Diagramm ein (Spannung U in V waagerecht, Stromstärke I in 100 mA senkrecht, ein Kästchen = 100 mA).',
      points: [
        { x: 1, y: 2 },
        { x: 2, y: 3 },
        { x: 4, y: 5 },
        { x: 6, y: 6 },
      ],
      x: 1,
      y: 2,
      xRange: [0, 8],
      yRange: [0, 8],
      solution: 'Punkte (1 | 2), (2 | 3), (4 | 5) und (6 | 6)',
      explanation:
        'Die Stromstärken in 100 mA sind 2, 3, 5 und 6. Die Punkte liegen nicht auf einer Geraden durch den Ursprung: Mit wachsender Spannung steigt die Stromstärke immer langsamer.',
      instruction: 'Tippe die vier Messpunkte im Koordinatensystem an:',
      dedupeKey: pk('k-click-lampe-messpunkte'),
      fachwissen: {
        text: 'Trägt man die Messpunkte einer Glühlampe ein, so liegen sie auf einer Kurve, die zur U-Achse hin immer flacher wird. Die Glühlampe ist daher kein ohmscher Widerstand.',
      },
    }),
  mc({
    key: 'k-vergleich-steilheit',
    q: 'Zwei Drähte A und B werden an dieselbe Spannung 6 V angeschlossen. Durch A fließen 0,30 A, durch B nur 0,10 A. Beide Kennlinien werden in dasselbe I-U-Diagramm gezeichnet (I senkrecht). Welche Aussage ist richtig?',
    right: 'Die Kennlinie von A ist steiler, und A hat den kleineren Widerstand.',
    wrong: [
      'Die Kennlinie von A ist steiler, und A hat den größeren Widerstand.',
      'Die Kennlinie von B ist steiler, und B hat den kleineren Widerstand.',
      'Beide Kennlinien sind gleich steil, weil dieselbe Spannung anliegt.',
    ],
    why: 'Bei gleicher Spannung fließt durch A der größere Strom, also liegt der Punkt von A höher und die Gerade steigt steiler an. A hat R = 6 V / 0,30 A = 20 Ω, B dagegen R = 6 V / 0,10 A = 60 Ω.',
    fw: 'Im I-U-Diagramm (U waagerecht, I senkrecht) gehört zu jedem Punkt einer Kennlinie ein Widerstand R = U/I. Bei gleicher Spannung liegen Punkte mit größerer Stromstärke höher im Diagramm.',
  }),
  (): Task =>
    withFw(
      meterReadTask({
        question:
          'Bei einer Messreihe zur Kennlinie eines Drahtes steht das Amperemeter im Messbereich 0 … 100 mA. Lies die Stromstärke des abgebildeten Messpunktes ab.',
        instrument: 'amperemeter',
        mode: 'read',
        min: 0,
        max: 100,
        majorStep: 20,
        minorStep: 5,
        unit: 'mA',
        value: 65,
        range: 'Messbereich 0 … 100 mA',
        solution: '65 mA',
        explanation:
          'Zwischen zwei Zahlenmarken (Abstand 20 mA) ist die Skala in vier gleiche Abschnitte geteilt, ein Abschnitt steht also für 5 mA. Der Zeiger steht einen Abschnitt hinter der 60: 65 mA.',
        dedupeKey: pk('k-meter-lesen-draht-65ma'),
      }),
      'Für jeden Messpunkt einer Kennlinie liest man Spannung und Stromstärke an Messgeräten ab. Dazu bestimmt man zuerst, welchem Wert ein Skalenabschnitt im eingestellten Messbereich entspricht.',
    ),
  (): Task =>
    withFw(
      meterReadTask({
        question:
          'Bei der Kennlinienaufnahme einer Glühlampe zeigt das Voltmeter im Messbereich 0 … 6 V den abgebildeten Wert. Lies die Spannung ab.',
        instrument: 'voltmeter',
        mode: 'read',
        min: 0,
        max: 6,
        majorStep: 1,
        minorStep: 0.2,
        unit: 'V',
        value: 3.6,
        range: 'Messbereich 0 … 6 V',
        solution: '3,6 V',
        explanation:
          'Zwischen zwei Zahlenmarken (Abstand 1 V) ist die Skala in fünf gleiche Abschnitte geteilt, ein Abschnitt steht also für 0,2 V. Der Zeiger steht drei Abschnitte hinter der 3, also bei 3,6 V.',
        dedupeKey: pk('k-meter-lesen-lampe-3komma6v'),
      }),
      'Das Voltmeter zeigt die Spannung an dem Bauteil, an dem es parallel angeschlossen ist. Man liest sie an der Skala ab und achtet auf die Einheit und den eingestellten Messbereich.',
    ),
  (): Task =>
    withFw(
      meterReadTask({
        question:
          'Das Amperemeter hat zwei Messbereiche mit zwei Skalen. Der Bereichsschalter steht auf „0,3 A“. Lies die Stromstärke durch die Glühlampe an der Skala des eingestellten Messbereichs ab.',
        instrument: 'amperemeter',
        mode: 'read',
        min: 0,
        max: 0.3,
        majorStep: 0.1,
        minorStep: 0.02,
        unit: 'A',
        value: 0.18,
        range: 'Messbereich 0 … 0,3 A',
        otherScale: { max: 1.5, majorStep: 0.5, minorStep: 0.1 },
        solution: '0,18 A',
        explanation:
          'Im Messbereich 0,3 A steht ein Abschnitt der Skala für 0,02 A, denn zwischen zwei Zahlenmarken (Abstand 0,1 A) ist sie in fünf gleiche Abschnitte geteilt. Der Zeiger steht vier Abschnitte hinter der 0,1, also bei 0,18 A.',
        dedupeKey: pk('k-meter-bereich-0komma3a'),
      }),
      'Bei Messgeräten mit mehreren Messbereichen gilt immer die Skala, die zum eingestellten Bereich gehört. Der kleinere Bereich liefert die genauere Ablesung, solange der Zeiger nicht über den Endwert hinausschlägt.',
    ),
  (): Task =>
    withFw(
      meterReadTask({
        question:
          'Am Netzgerät soll für den nächsten Messpunkt die Spannung 4,5 V eingestellt werden. Stelle den Zeiger des Voltmeters (Messbereich 0 … 6 V) auf diesen Wert.',
        instrument: 'voltmeter',
        mode: 'set',
        min: 0,
        max: 6,
        majorStep: 1,
        minorStep: 0.5,
        unit: 'V',
        value: 4.5,
        range: 'Messbereich 0 … 6 V',
        solution: 'Zeiger bei 4,5 V',
        explanation:
          'Zwischen zwei Zahlenmarken (Abstand 1 V) ist die Skala in zwei gleiche Abschnitte geteilt, ein Abschnitt steht also für 0,5 V. 4,5 V liegen einen Abschnitt hinter der 4.',
        dedupeKey: pk('k-meter-einstellen-4komma5v'),
      }),
      'Bei der Aufnahme einer Kennlinie erhöht man die Spannung am Netzgerät schrittweise und kontrolliert sie am Voltmeter. Zum Einstellen zählt man die Skalenabschnitte ab der nächsten Zahlenmarke.',
    ),
  (): Task =>
    withFw(
      circuitBuildTask({
        question:
          'Baue die Messschaltung zur Aufnahme der Kennlinie einer Glühlampe L1: Schalter S1, Amperemeter und Lampe hintereinander an der Batterie, das Voltmeter parallel zur Lampe.',
        cols: 4,
        rows: 3,
        stock: [
          { kind: 'battery', id: 'B' },
          { kind: 'switch', id: 'S1', label: 'S1' },
          { kind: 'lamp', id: 'L1', label: 'L1' },
          { kind: 'ammeter', id: 'A1', label: 'A' },
          { kind: 'voltmeter', id: 'V1', label: 'V' },
          { kind: 'tee', id: 't1' },
          { kind: 'tee', id: 't2' },
          { kind: 'corner', id: 'c1' },
          { kind: 'corner', id: 'c2' },
          { kind: 'corner', id: 'c3' },
          { kind: 'corner', id: 'c4' },
        ],
        requires: [
          { type: 'closedLoop', through: ['L1', 'A1', 'S1'] },
          { type: 'series', a: 'A1', b: 'L1' },
          { type: 'parallel', a: 'V1', b: 'L1' },
          { type: 'switchControls', switch: 'S1', target: 'L1' },
        ],
        reference: [
          { id: 'c1', col: 0, row: 0, rot: 1 },
          { id: 'B', col: 0, row: 1, rot: 1 },
          { id: 'c2', col: 0, row: 2 },
          { id: 'S1', col: 1, row: 0, on: true },
          { id: 't1', col: 2, row: 0 },
          { id: 'c3', col: 3, row: 0, rot: 2 },
          { id: 'V1', col: 2, row: 1, rot: 1 },
          { id: 'L1', col: 3, row: 1, rot: 1 },
          { id: 'A1', col: 1, row: 2 },
          { id: 't2', col: 2, row: 2, rot: 2 },
          { id: 'c4', col: 3, row: 2, rot: 3 },
        ],
        solution:
          'Batterie, Schalter S1, Lampe L1 und Amperemeter A1 liegen in einem Kreis; das Voltmeter V1 ist mit beiden Anschlüssen an die Lampe angeschlossen.',
        explanation:
          'Das Amperemeter muss vom gesamten Strom durch die Lampe durchflossen werden, also in Reihe liegen. Das Voltmeter misst den Spannungsunterschied zwischen den Enden der Lampe und wird deshalb parallel angeschlossen. Mit dem Schalter lässt sich die Messung unterbrechen.',
        dedupeKey: pk('k-bau-messschaltung-lampe'),
      }),
      'Zur Aufnahme einer Kennlinie misst man gleichzeitig die Stromstärke durch das Bauteil und die Spannung an ihm. Das Amperemeter wird dazu in Reihe, das Voltmeter parallel zum Bauteil geschaltet.',
    ),
  val({
    key: 'k-lampe-einschaltstrom',
    q: 'Eine Taschenlampenlampe (Beispielwerte) hat im Betrieb bei 6,0 V die Stromstärke 0,50 A. Der kalte Glühfaden hat nur den Widerstand 1,0 Ω. Um welchen Faktor ist die Stromstärke im Moment des Einschaltens größer als im Betrieb? Rechne mit der Spannung 6,0 V.',
    value: 12,
    unit: '',
    kind: 'integer',
    solution: 'Faktor 12',
    why: 'Im Betrieb gilt R = 6,0 V / 0,50 A = 12 Ω. Kalt fließt beim Einschalten I = 6,0 V / 1,0 Ω = 6,0 A. Das ist 6,0 A / 0,50 A = 12-mal so viel. Der Glühfaden ist im Betrieb heiß und hat deshalb einen etwa zwölfmal so großen Widerstand wie kalt.',
    fw: 'Der Widerstand R = U/I eines Bauteils kann für verschiedene Betriebszustände unterschiedlich ausfallen. Bei einer Glühlampe lässt sich das mit zwei Wertepaaren aus Spannung und Stromstärke vergleichen.',
  }),
  ms({
    key: 'k-ms-aussagen',
    q: 'Welche Aussagen zu Kennlinien sind richtig?',
    right: [
      'Die Kennlinie eines Konstantandrahtes bei konstanter Temperatur ist eine Gerade durch den Ursprung.',
      'Bei einer Glühlampe nimmt die Stromstärke mit wachsender Spannung weniger als proportional zu.',
      'Aus einem Punkt der Kennlinie erhält man den Widerstand als Quotient U/I.',
    ],
    wrong: [
      'Die Kennlinie jedes Bauteils ist eine Gerade durch den Ursprung.',
      'Je steiler die Gerade im I-U-Diagramm verläuft, desto größer ist der Widerstand.',
    ],
    why: 'Nur bei ohmschen Bauteilen sind U und I proportional. Bei der Lampe krümmt sich die Kennlinie, weil sich der Faden erwärmt. Im I-U-Diagramm bedeutet eine steilere Gerade einen kleineren Widerstand.',
    fw: 'Eine Kennlinie stellt die Stromstärke in Abhängigkeit von der Spannung für ein Bauteil dar. Aus jedem Punkt der Kennlinie lässt sich ein Wertepaar aus Spannung und Stromstärke ablesen.',
  }),
  val({
    key: 'k-lampe-r-differenz',
    q: 'Für ein Glühlämpchen liegen diese Beispielwerte aus einer Messreihe vor: 1 V und 0,2 A sowie 6 V und 0,6 A. Um wie viel Ohm ist der Widerstand bei 6 V größer als bei 1 V?',
    value: 5,
    unit: 'Ω',
    kind: 'integer',
    why: 'Bei 1 V gilt R = 1 V / 0,2 A = 5 Ω, bei 6 V gilt R = 6 V / 0,6 A = 10 Ω. Der Unterschied beträgt 10 Ω - 5 Ω = 5 Ω. Der Widerstand wächst, weil der Glühfaden bei 6 V viel heißer ist.',
    fw: 'Zu jedem Punkt der Kennlinie gehört ein Widerstand R = U/I. Er muss nicht an allen Punkten gleich sein.',
  }),
  pm({
    key: 'k-pm-kennlinienform',
    q: 'Ordne jeder Kennlinienform im I-U-Diagramm die passende Folgerung zu.',
    pairs: [
      ['Gerade durch den Ursprung', 'Der Widerstand bleibt konstant.'],
      ['Kurve, die mit wachsender Spannung flacher wird', 'Der Widerstand wächst mit der Spannung.'],
      ['Gerade mit größerer Steigung als eine andere', 'Der Widerstand ist kleiner.'],
    ],
    why: 'Bei einer Geraden durch den Ursprung ist U/I überall gleich. Wird die Kurve flacher, so wächst U/I. Eine größere Steigung bedeutet bei gleicher Spannung mehr Strom und damit weniger Widerstand.',
    fw: 'Im I-U-Diagramm lässt sich der Widerstand eines Bauteils aus der Form der Kennlinie beurteilen. Zu jedem Punkt der Kennlinie gehört der Quotient R = U/I.',
  }),
  val({
    key: 'k-draht-extrapolieren',
    q: 'Die Kennlinie eines Drahtes ist eine Gerade durch den Ursprung; bei 4 V fließt die Stromstärke 0,2 A. Welche Stromstärke ist bei 10 V zu erwarten, wenn der Draht gleich warm bleibt?',
    value: 0.5,
    unit: 'A',
    kind: 'decimal',
    why: 'Der Widerstand beträgt R = 4 V / 0,2 A = 20 Ω. Bei 10 V fließt I = U / R = 10 V / 20 Ω = 0,5 A. Gerade durch den Ursprung heißt: Spannung 2,5-fach, Stromstärke 2,5-fach.',
    fw: 'Ist die Kennlinie eine Gerade durch den Ursprung, so sind Spannung und Stromstärke proportional. Dann lässt sich aus einem Punkt die Stromstärke für jede andere Spannung vorhersagen.',
  }),
  (): Task =>
    coordinateClickTask({
      question:
        'Ein Draht hat den Widerstand 10 Ω. Markiere im I-U-Diagramm (Spannung U in V waagerecht, Stromstärke I in 100 mA senkrecht) den Punkt der Kennlinie für die Spannung 3 V.',
      x: 3,
      y: 3,
      xRange: [0, 8],
      yRange: [0, 6],
      solution: 'Punkt (3 | 3)',
      explanation: 'I = U / R = 3 V / 10 Ω = 0,3 A = 300 mA, das sind 3 Kästchen. Der Punkt hat also die Koordinaten U = 3 V und I = 3 (in 100 mA).',
      instruction: 'Tippe auf den gesuchten Punkt im Koordinatensystem:',
      dedupeKey: pk('k-click-draht-10ohm-3v'),
      fachwissen: {
        text: 'Mit dem Widerstand lässt sich zu jeder Spannung die Stromstärke berechnen und als Punkt der Kennlinie eintragen. Alle diese Punkte liegen bei einem ohmschen Widerstand auf einer Geraden durch den Ursprung.',
      },
    }),
  srt({
    key: 'k-sort-messablauf',
    q: 'Du nimmst die Kennlinie eines Drahtes auf. Ordne die Arbeitsschritte in sinnvoller Reihenfolge.',
    inOrder: [
      'Schaltung mit ausgeschaltetem Netzgerät aufbauen (Regler auf 0 V)',
      'Netzgerät einschalten und die erste Spannung einstellen',
      'Spannung am Voltmeter und Stromstärke am Amperemeter ablesen und notieren',
      'Spannung schrittweise erhöhen und jedes Mal beide Werte ablesen',
      'Die Wertepaare als Punkte ins I-U-Diagramm eintragen und die Kennlinie zeichnen',
    ],
    why: 'Zuerst wird die Schaltung stromlos aufgebaut. Dann folgt die Messung Punkt für Punkt, und erst am Ende werden aus den Wertepaaren die Punkte und die Kennlinie gezeichnet.',
    fw: 'Eine Kennlinie entsteht Punkt für Punkt aus Messwerten. Beim Experimentieren mit elektrischen Schaltungen gelten besondere Sicherheitsregeln für Aufbau und Änderungen.',
  }),
)

// ─── ph-k8-lb3-ntc-ptc: NTC und PTC ───────────────────────────────────────────

const ntcPtc: Topic['generate'] = mixedVariants(
  mc({
    key: 't-ntc-definition',
    q: 'Was kennzeichnet einen NTC-Widerstand (Heißleiter)?',
    right: 'Sein Widerstand wird kleiner, wenn seine Temperatur steigt.',
    wrong: [
      'Sein Widerstand wird größer, wenn seine Temperatur steigt.',
      'Sein Widerstand ändert sich bei Temperaturänderungen nicht.',
      'Sein Widerstand wird kleiner, wenn die angelegte Spannung steigt.',
    ],
    why: 'NTC steht für negativen Temperaturkoeffizienten: Der Widerstand sinkt bei Erwärmung. Die Abhängigkeit gilt für die Temperatur und nicht für die Spannung.',
    fw: 'NTC-Widerstände sind Halbleiterbauteile, deren Widerstand sehr stark von der Temperatur abhängt. Man setzt sie unter anderem als Temperaturfühler ein.',
  }),
  (): Task => ({
    ...numberLineTask({
      question:
        'Ein PTC-Widerstand (Kaltleiter) hat bei 20 °C den Widerstand 150 Ω. Beim Erwärmen auf 80 °C ist sein Widerstand auf das Dreifache gestiegen (Beispielwert). Markiere diesen Widerstand auf der Zahlengeraden, die in Kiloohm beschriftet ist.',
      min: 0,
      max: 1,
      step: 0.05,
      decimals: 2,
      labelStep: 0.1,
      value: 0.45,
      solution: '0,45 kΩ',
      explanation:
        'Das Dreifache von 150 Ω sind 450 Ω. In Kiloohm sind das 450 : 1000 = 0,45 kΩ. Der Wert liegt auf halbem Weg zwischen 0,4 und 0,5. Ein PTC hat im warmen Zustand den größeren Widerstand.',
    }),
    dedupeKey: pk('t-zahlengerade-ptc-warm'),
    fachwissen: {
      text: 'Der Widerstand eines PTC-Bauteils hängt von seiner Temperatur ab. Zum Eintragen auf einer Skala in Kiloohm rechnet man zuerst in dieselbe Einheit um: 1 kΩ = 1000 Ω.',
    },
  }),
  pm({
    key: 't-pm-verhalten',
    q: 'Ordne jedem Bauteil sein Verhalten bei Erwärmung zu.',
    pairs: [
      ['NTC-Widerstand', 'Widerstand sinkt stark'],
      ['PTC-Widerstand', 'Widerstand steigt stark'],
      ['Kupferdraht', 'Widerstand steigt nur schwach'],
      ['Konstantandraht', 'Widerstand bleibt nahezu konstant'],
    ],
    why: 'Der NTC verringert seinen Widerstand deutlich, der PTC erhöht ihn deutlich. Metalle zeigen eine kleine Zunahme. Konstantan wurde so entwickelt, dass sich sein Widerstand kaum ändert.',
    fw: 'Der Widerstand eines Bauteils kann von der Temperatur abhängen. Wie stark und in welche Richtung er sich ändert, ist vom Material des Bauteils abhängig.',
  }),
  val({
    key: 't-heissleiter-stromanstieg',
    q: 'Ein Heißleiter (NTC) hat laut Beispielwerten bei 20 °C den Widerstand 4,0 kΩ und bei 60 °C den Widerstand 1,0 kΩ. Er liegt an der konstanten Spannung 6,0 V. Um wie viel Milliampere steigt die Stromstärke, wenn er von 20 °C auf 60 °C erwärmt wird?',
    value: 4.5,
    unit: 'mA',
    kind: 'decimal',
    eps: 1e-6,
    why: 'Bei 20 °C gilt I = 6,0 V / 4000 Ω = 1,5 mA, bei 60 °C gilt I = 6,0 V / 1000 Ω = 6,0 mA. Die Stromstärke steigt um 6,0 mA - 1,5 mA = 4,5 mA.',
    fw: 'Bei fester Spannung hängt die Stromstärke vom Widerstand ab, I = U/R. Um zwei Zustände zu vergleichen, berechnet man beide Stromstärken und bildet die Differenz.',
  }),
  mc({
    key: 't-ntc-sensor-prinzip',
    q: 'Ein Temperatursensor besteht aus einem NTC-Widerstand, der an eine feste Spannung angeschlossen ist. Woran erkennt man eine Temperaturerhöhung?',
    right: 'Die Stromstärke durch den Sensor steigt, weil sein Widerstand sinkt.',
    wrong: [
      'Die Stromstärke durch den Sensor sinkt, weil sein Widerstand steigt.',
      'Die Spannung am Sensor steigt, weil sein Widerstand sinkt.',
      'Die Stromstärke bleibt gleich; nur die Farbe des Sensors ändert sich.',
    ],
    why: 'Bei fester Spannung gilt I = U / R. Sinkt R durch die Erwärmung, so steigt I. Aus der Stromstärke kann man auf die Temperatur schließen.',
    fw: 'Temperaturfühler nutzen Bauteile, deren elektrische Eigenschaften von der Temperatur abhängen. Bei fester Spannung gilt für die Stromstärke durch ein Bauteil I = U/R.',
  }),
  srt({
    key: 't-sort-ptc-regelung',
    q: 'Ein PTC-Heizelement wird eingeschaltet und regelt sich selbst. Ordne die Vorgänge in der Reihenfolge, in der sie ablaufen.',
    inOrder: [
      'Das Heizelement wird eingeschaltet, und es fließt ein großer Strom.',
      'Die Temperatur des PTC steigt.',
      'Der Widerstand des PTC steigt.',
      'Die Stromstärke sinkt.',
      'Die Heizleistung sinkt, und die Temperatur stabilisiert sich.',
    ],
    why: 'Der Strom erwärmt das Bauteil, durch die Erwärmung wächst sein Widerstand, und die Stromstärke sinkt. Dadurch wird weniger Wärme erzeugt, bis sich ein Gleichgewicht einstellt.',
    fw: 'PTC-Heizelemente werden zum Beispiel in Sitzheizungen und kleinen Heizlüftern eingesetzt. Sie kommen ohne Thermostat aus, weil sich ihre Eigenschaften mit der Temperatur selbst verändern.',
  }),
  mc({
    key: 't-ptc-sicherung',
    q: 'In manchen Geräten schützt ein PTC-Bauteil als rückstellbare Sicherung vor zu großer Stromstärke. Wie funktioniert das?',
    right:
      'Bei zu großer Stromstärke erwärmt sich das Bauteil, sein Widerstand steigt stark an und begrenzt dadurch den Strom.',
    wrong: [
      'Das Bauteil schmilzt durch und unterbricht den Stromkreis dauerhaft.',
      'Bei zu großer Stromstärke sinkt sein Widerstand, sodass sich der Strom verteilt.',
      'Bei Erwärmung erzeugt das Bauteil zusätzliche Spannung, die dem Strom entgegenwirkt.',
    ],
    why: 'Fließt zu viel Strom, erwärmt sich der PTC. Der steigende Widerstand drosselt den Strom. Kühlt das Bauteil danach ab, sinkt der Widerstand wieder, die Sicherung ist also rückstellbar.',
    fw: 'Eine Schmelzsicherung muss nach dem Ansprechen ersetzt werden. Bauteile, deren Widerstand von der Temperatur abhängt, lassen sich ebenfalls zum Schutz vor Überlastung einsetzen.',
  }),
  mc({
    key: 't-ntc-einschaltstrom',
    q: 'In manchen Netzteilen liegt ein NTC-Widerstand in Reihe zum Gerät und verringert den Einschaltstromstoß. Wie ist das zu erklären?',
    right:
      'Im kalten Zustand hat der NTC einen großen Widerstand und begrenzt den Strom; durch die Erwärmung sinkt sein Widerstand, und das Gerät kann danach ungebremst arbeiten.',
    wrong: [
      'Im kalten Zustand hat der NTC einen kleinen Widerstand, der nach dem Einschalten wächst und den Strom dauerhaft begrenzt.',
      'Der NTC speichert beim Einschalten Spannung und gibt sie später langsam wieder ab.',
      'Der NTC verdoppelt beim Einschalten die Spannung am Gerät.',
    ],
    why: 'Direkt nach dem Einschalten ist der NTC kalt, sein Widerstand ist groß, und der Strom bleibt klein. Der Strom erwärmt ihn, sein Widerstand sinkt, und im Dauerbetrieb stört er kaum noch.',
    fw: 'Beim Einschalten von Netzteilen kann kurzzeitig eine sehr große Stromstärke auftreten, der Einschaltstromstoß. Er belastet Bauteile und Sicherungen und soll deshalb begrenzt werden.',
  }),
  ms({
    key: 't-ms-aussagen',
    q: 'Welche Aussagen über NTC- und PTC-Widerstände sind richtig?',
    right: [
      'Ein NTC leitet im warmen Zustand besser als im kalten.',
      'Ein PTC leitet im kalten Zustand besser als im warmen.',
      'Bei gleicher Spannung fließt durch einen erwärmten NTC mehr Strom als durch denselben NTC im kalten Zustand.',
    ],
    wrong: [
      'Ein NTC leitet im warmen Zustand schlechter als im kalten.',
      'Der Widerstand eines PTC ändert sich bei Temperaturänderungen nicht.',
    ],
    why: 'NTC-Widerstände sinken beim Erwärmen, PTC-Widerstände steigen. Bei fester Spannung fließt deshalb durch den erwärmten NTC mehr Strom, durch den erwärmten PTC weniger.',
    fw: 'Bei NTC- und PTC-Widerständen hängt der Widerstand von der Temperatur ab. Aus Spannung und Stromstärke lässt sich mit R = U/I jeweils der aktuelle Widerstand bestimmen.',
  }),
  (): Task =>
    coordinateClickTask({
      question:
        'Für einen Heißleiter liegt diese Messreihe vor (Beispielwerte): 10 °C und 6 kΩ, 30 °C und 3 kΩ, 60 °C und 1 kΩ. Trage die drei Messpunkte in das R-T-Diagramm ein (Temperatur in Einheiten von 10 °C waagerecht, Widerstand in kΩ senkrecht).',
      points: [
        { x: 1, y: 6 },
        { x: 3, y: 3 },
        { x: 6, y: 1 },
      ],
      x: 1,
      y: 6,
      xRange: [0, 8],
      yRange: [0, 8],
      solution: 'Punkte (1 | 6), (3 | 3) und (6 | 1)',
      explanation:
        'Die Temperaturen 10 °C, 30 °C und 60 °C entsprechen den Werten 1, 3 und 6 auf der waagerechten Achse. Die Punkte fallen von links oben nach rechts unten: Der Widerstand des Heißleiters sinkt bei Erwärmung.',
      instruction: 'Tippe die drei Messpunkte im Koordinatensystem an:',
      dedupeKey: pk('t-click-ntc-rt'),
      fachwissen: {
        text: 'Im R-T-Diagramm eines NTC fallen die Punkte mit steigender Temperatur nach unten, die Kurve ist keine Gerade. Bei einem PTC steigen die Punkte dagegen mit der Temperatur an.',
      },
    }),
  val({
    key: 't-ptc-sitzheizung-faktor',
    q: 'Das PTC-Heizelement einer Autositzheizung (12 V) hat kalt den Widerstand 6 Ω und aufgeheizt den Widerstand 24 Ω. Um welchen Faktor ist die Stromstärke im aufgeheizten Zustand kleiner als im kalten?',
    value: 4,
    unit: '',
    kind: 'integer',
    solution: 'Faktor 4',
    why: 'Kalt fließt I = 12 V / 6 Ω = 2 A, aufgeheizt I = 12 V / 24 Ω = 0,5 A. Die Stromstärke sinkt von 2 A auf 0,5 A, also auf ein Viertel. Der Faktor ist 4.',
    fw: 'Bei fester Spannung hängt die Stromstärke vom Widerstand ab, I = U/R. Zum Vergleich zweier Zustände berechnet man beide Stromstärken und bildet ihren Quotienten.',
  }),
  mc({
    key: 't-ntc-kennlinie-eigenerwaermung',
    q: 'Die U-I-Kennlinie eines NTC-Widerstands, der sich durch den Strom selbst erwärmt, ist keine Gerade. Wie lässt sich das erklären?',
    right: 'Mit wachsender Stromstärke erwärmt sich der NTC, sein Widerstand sinkt, und die Stromstärke steigt stärker als die Spannung.',
    wrong: [
      'Mit wachsender Stromstärke erwärmt sich der NTC, sein Widerstand steigt, und die Stromstärke steigt langsamer als die Spannung.',
      'Ein NTC ist ein Isolator und besitzt deshalb keine Kennlinie.',
      'Der NTC erwärmt sich nicht, weil Strom keine Wärme erzeugt.',
    ],
    why: 'Der Strom erwärmt das Bauteil. Beim NTC senkt die Erwärmung den Widerstand, sodass bei gleicher Spannungserhöhung ein überproportional größerer Strom fließt. Ohmsch wäre nur ein Bauteil mit konstantem Widerstand.',
    fw: 'Die Kennlinie zeigt, wie die Stromstärke von der Spannung abhängt. Bei einem ohmschen Widerstand ist R = U/I bei jeder Spannung gleich groß.',
  }),
  (): Task =>
    withFw(
      meterReadTask({
        question: 'Ein NTC-Widerstand taucht in ein Wasserbad. Lies die Temperatur am Thermometer ab.',
        instrument: 'thermometer',
        mode: 'read',
        min: 0,
        max: 100,
        majorStep: 10,
        minorStep: 2,
        unit: '°C',
        value: 46,
        solution: '46 °C',
        explanation:
          'Zwischen zwei Zahlenmarken (Abstand 10 °C) ist die Skala in fünf gleiche Abschnitte geteilt, ein Abschnitt steht also für 2 °C. Die Flüssigkeitssäule endet drei Abschnitte hinter der 40, also bei 46 °C.',
        dedupeKey: pk('t-meter-thermometer-46grad'),
      }),
      'Um das Verhalten eines NTC zu untersuchen, misst man zugleich seine Temperatur und seinen Widerstand oder die Stromstärke. Die Temperatur liest man an der Skala des Thermometers ab, indem man die Skalenabschnitte ab der nächsten Zahlenmarke zählt.',
    ),
  (): Task =>
    withFw(
      meterReadTask({
        question:
          'Ein NTC-Widerstand liegt an der festen Spannung 6,0 V und taucht in ein warmes Wasserbad. Lies die Stromstärke am Amperemeter (Messbereich 0 … 10 mA) ab.',
        instrument: 'amperemeter',
        mode: 'read',
        min: 0,
        max: 10,
        majorStep: 2,
        minorStep: 0.5,
        unit: 'mA',
        value: 4.5,
        range: 'Messbereich 0 … 10 mA',
        solution: '4,5 mA',
        explanation:
          'Zwischen zwei Zahlenmarken (Abstand 2 mA) ist die Skala in vier gleiche Abschnitte geteilt, ein Abschnitt steht also für 0,5 mA. Der Zeiger steht einen Abschnitt hinter der 4: 4,5 mA. Der Widerstand beträgt dann R = 6,0 V / 4,5 mA ≈ 1,3 kΩ.',
        dedupeKey: pk('t-meter-lesen-ntc-4komma5ma'),
      }),
      'Aus gemessener Spannung und Stromstärke lässt sich der Widerstand eines NTC bei der jeweiligen Temperatur berechnen. Mit steigender Temperatur nimmt die Stromstärke bei fester Spannung zu.',
    ),
)

// ─── ph-k8-lb3-ohmgesetz: Ohmsches Gesetz anwenden ────────────────────────────

const ohmgesetz: Topic['generate'] = mixedVariants(
  val({
    key: 'o-kohm-milliampere',
    q: 'Ein Widerstand mit 1,5 kΩ liegt an einer 4,5-V-Batterie. Berechne die Stromstärke in Milliampere.',
    value: 3,
    unit: 'mA',
    kind: 'integer',
    why: 'Zuerst in Ohm umrechnen: 1,5 kΩ = 1500 Ω. Dann gilt I = U / R = 4,5 V / 1500 Ω = 0,003 A = 3 mA.',
    fw: 'Das Ohmsche Gesetz lautet U = R · I. Beim Rechnen muss man auf passende Einheiten achten: Ω, V und A passen zusammen, bei kΩ und mA muss man umrechnen oder die Zehnerpotenzen beachten.',
  }),
  val({
    key: 'o-signalleuchte-spannung',
    q: 'Durch den Vorwiderstand einer Signalleuchte (220 Ω) fließt die Stromstärke 25 mA. Berechne die Spannung am Widerstand.',
    value: 5.5,
    unit: 'V',
    kind: 'decimal',
    why: 'Die Stromstärke ist 25 mA = 0,025 A. Damit gilt U = R · I = 220 Ω · 0,025 A = 5,5 V.',
    fw: 'Aus R = U/I folgt durch Umstellen U = R · I. Die Spannung an einem Widerstand ist umso größer, je größer Widerstand und Stromstärke sind.',
  }),
  val({
    key: 'o-loetkolben-widerstand',
    q: 'Ein Lötkolben nimmt an 230 V die Stromstärke 0,46 A auf. Berechne den Widerstand seines Heizelements.',
    value: 500,
    unit: 'Ω',
    kind: 'integer',
    why: 'R = U / I = 230 V / 0,46 A = 500 Ω.',
    fw: 'Der Widerstand eines Bauteils folgt aus Spannung und Stromstärke: R = U/I. Bei Heizgeräten hat das Heizelement im Betrieb meist einen Widerstand von einigen zehn bis einigen hundert Ohm.',
  }),
  val({
    key: 'o-messreihe-draht-r',
    q: 'An einem Draht wurden diese Werte gemessen: 2 V und 40 mA; 4 V und 80 mA; 6 V und 120 mA. Berechne den Widerstand des Drahtes.',
    value: 50,
    unit: 'Ω',
    kind: 'integer',
    why: 'Für jedes Wertepaar ergibt sich derselbe Quotient: 2 V / 0,040 A = 50 Ω, 4 V / 0,080 A = 50 Ω und 6 V / 0,120 A = 50 Ω. Der Draht hat also den konstanten Widerstand 50 Ω.',
    fw: 'Bei einem ohmschen Widerstand ist der Quotient U/I für alle Wertepaare gleich groß. Diesen konstanten Wert nennt man den Widerstand des Bauteils.',
  }),
  mc({
    key: 'o-messreihe-nicht-ohmsch',
    q: 'Für ein Bauteil liegen diese Beispielwerte aus einer Messreihe vor: 1 V und 25 mA; 2 V und 40 mA; 3 V und 50 mA. Ist das Bauteil ein ohmscher Widerstand?',
    right: 'Nein, denn der Quotient U/I ist nicht konstant, sondern wächst von 40 Ω über 50 Ω auf 60 Ω.',
    wrong: [
      'Ja, denn die Stromstärke wächst mit der Spannung.',
      'Ja, denn der Quotient U/I ist überall gleich 40 Ω.',
      'Nein, denn die Stromstärke wird bei größerer Spannung kleiner.',
    ],
    why: 'Die Quotienten sind 1 V / 0,025 A = 40 Ω, 2 V / 0,040 A = 50 Ω und 3 V / 0,050 A = 60 Ω. Bei einem ohmschen Widerstand müsste derselbe Wert herauskommen. Dass der Strom überhaupt mit der Spannung wächst, genügt dafür nicht.',
    fw: 'Das Ohmsche Gesetz beschreibt ohmsche Bauteile. Ob ein Bauteil dazugehört, prüft man, indem man aus mehreren Wertepaaren jeweils den Quotienten U/I bildet und sie vergleicht.',
  }),
  ce({
    key: 'o-ce-proportionen',
    q: 'Das Ohmsche Gesetz gilt für einen Widerstand. Ordne jeder Änderung die Folge für die Stromstärke zu.',
    leftTitle: 'Änderung',
    rightTitle: 'Folge für die Stromstärke',
    pairs: [
      ['Spannung verdoppeln, Widerstand gleich lassen', 'Stromstärke verdoppelt sich'],
      ['Widerstand verdoppeln, Spannung gleich lassen', 'Stromstärke halbiert sich'],
      ['Spannung und Widerstand beide verdoppeln', 'Stromstärke bleibt gleich'],
    ],
    why: 'Wegen I = U / R ist die Stromstärke proportional zur Spannung und umgekehrt proportional zum Widerstand. Verdoppelt man beide, so heben sich die Wirkungen auf.',
    fw: 'Das Ohmsche Gesetz verbindet Spannung, Stromstärke und Widerstand: I = U/R. Aus dieser Gleichung lässt sich ablesen, wie sich die Stromstärke ändert, wenn sich U oder R ändern.',
  }),
  mc({
    key: 'o-widerstand-bleibt',
    q: 'Die Spannung an einem Konstantandraht wird von 3 V auf 6 V verdoppelt, die Stromstärke verdoppelt sich ebenfalls. Was gilt für den Widerstand des Drahtes?',
    right: 'Er bleibt gleich, denn der Quotient U/I ist unverändert.',
    wrong: [
      'Er verdoppelt sich, weil die Spannung doppelt so groß ist.',
      'Er halbiert sich, weil die Stromstärke doppelt so groß ist.',
      'Er wird größer, weil mehr Strom durch den Draht fließt.',
    ],
    why: 'Der Widerstand ist eine Eigenschaft des Drahtes (bei gleicher Temperatur). Er wird nicht durch Spannung oder Stromstärke bestimmt. Beide wachsen im gleichen Verhältnis, daher bleibt U/I gleich.',
    fw: 'Man bestimmt den Widerstand eines Bauteils als Quotient R = U/I aus Spannung und Stromstärke. Dazu bildet man den Quotienten aus zusammengehörigen Werten.',
  }),
  val({
    key: 'o-kochplatte-strom',
    q: 'Eine elektrische Kochplatte hat im Betrieb den Widerstand 23 Ω. Wie groß ist die Stromstärke an 230 V?',
    value: 10,
    unit: 'A',
    kind: 'integer',
    why: 'I = U / R = 230 V / 23 Ω = 10 A.',
    fw: 'Aus dem Ohmschen Gesetz erhält man die Stromstärke als I = U/R. Haushaltsgeräte werden so gebaut, dass die Stromstärke die Leitung und die Sicherung nicht überlastet.',
  }),
  val({
    key: 'o-sensor-spannung',
    q: 'Durch einen Sensorwiderstand von 4,7 kΩ fließt die Stromstärke 2,0 mA. Berechne die Spannung an ihm.',
    value: 9.4,
    unit: 'V',
    kind: 'decimal',
    why: 'Mit 4,7 kΩ = 4700 Ω und 2,0 mA = 0,0020 A ergibt sich U = R · I = 4700 Ω · 0,0020 A = 9,4 V.',
    fw: 'Beim Rechnen mit dem Ohmschen Gesetz müssen alle Größen in zueinander passenden Einheiten stehen. Sicher ist die Umrechnung in V, A und Ω; Kiloohm und Milliampere ergeben zusammen Volt.',
  }),
  (): Task =>
    coordinateClickTask({
      question:
        'Ein Widerstand von 25 Ω liegt an der Spannung 5 V. Markiere im I-U-Diagramm (Spannung U in V waagerecht, Stromstärke I in 100 mA senkrecht) den Punkt, der diesen Betriebszustand beschreibt.',
      x: 5,
      y: 2,
      xRange: [0, 8],
      yRange: [0, 6],
      solution: 'Punkt (5 | 2)',
      explanation: 'I = U / R = 5 V / 25 Ω = 0,2 A = 200 mA, das sind 2 Kästchen. Der Punkt hat also die Koordinaten U = 5 V und I = 2 (in 100 mA).',
      instruction: 'Tippe auf den gesuchten Punkt im Koordinatensystem:',
      dedupeKey: pk('o-click-25ohm-5v'),
      fachwissen: {
        text: 'Ein Betriebszustand ist ein Wertepaar aus Spannung und Stromstärke und lässt sich als Punkt im I-U-Diagramm darstellen. Beim ohmschen Widerstand liegt er stets auf der Kennlinie, einer Geraden durch den Ursprung.',
      },
    }),
  (): Task =>
    withFw(
      meterReadTask({
        question:
          'Ein Widerstand von 50 Ω wird an die Spannung 12 V gelegt. Berechne die Stromstärke und stelle den Zeiger des Amperemeters (Messbereich 0 … 0,6 A) auf diesen Wert.',
        instrument: 'amperemeter',
        mode: 'set',
        min: 0,
        max: 0.6,
        majorStep: 0.1,
        minorStep: 0.02,
        unit: 'A',
        value: 0.24,
        range: 'Messbereich 0 … 0,6 A',
        solution: 'Zeiger bei 0,24 A',
        explanation:
          'I = U / R = 12 V / 50 Ω = 0,24 A. Ein Abschnitt der Skala steht für 0,02 A, denn zwischen zwei Zahlenmarken (Abstand 0,1 A) ist sie in fünf gleiche Abschnitte geteilt. 0,24 A liegen zwei Abschnitte hinter der 0,2.',
        dedupeKey: pk('o-meter-einstellen-strom-0komma24a'),
      }),
      'Mit dem Ohmschen Gesetz sagt man voraus, welche Stromstärke ein Messgerät anzeigen müsste. Zum Einstellen zählt man die Skalenabschnitte ab der nächsten Zahlenmarke.',
    ),
  (): Task =>
    withFw(
      meterReadTask({
        question:
          'Durch einen Draht mit dem Widerstand 15 Ω soll die Stromstärke 0,4 A fließen. Berechne die dafür nötige Spannung und stelle den Zeiger des Voltmeters (Messbereich 0 … 10 V) auf diesen Wert.',
        instrument: 'voltmeter',
        mode: 'set',
        min: 0,
        max: 10,
        majorStep: 2,
        minorStep: 0.5,
        unit: 'V',
        value: 6,
        range: 'Messbereich 0 … 10 V',
        solution: 'Zeiger bei 6 V',
        explanation:
          'U = R · I = 15 Ω · 0,4 A = 6 V. Zwischen zwei Zahlenmarken (Abstand 2 V) ist die Skala in vier Abschnitte zu je 0,5 V geteilt; die 6 V sind selbst eine Zahlenmarke.',
        dedupeKey: pk('o-meter-einstellen-spannung-6v'),
      }),
      'Aus dem Ohmschen Gesetz erhält man die nötige Spannung als U = R · I. Diesen Wert stellt man dann zum Beispiel am Netzgerät ein und kontrolliert ihn am Voltmeter.',
    ),
  (): Task =>
    withFw(
      circuitBuildTask({
        question:
          'Baue eine Schaltung, mit der man den Widerstand R1 aus Spannung und Stromstärke bestimmen kann: Das Amperemeter misst den Strom durch den Widerstand, das Voltmeter die Spannung an ihm.',
        cols: 4,
        rows: 3,
        stock: [
          { kind: 'battery', id: 'B' },
          { kind: 'resistor', id: 'R1', label: 'R1' },
          { kind: 'ammeter', id: 'A1', label: 'A' },
          { kind: 'voltmeter', id: 'V1', label: 'V' },
          { kind: 'tee', id: 't1' },
          { kind: 'tee', id: 't2' },
          { kind: 'wire', id: 'w1' },
          { kind: 'corner', id: 'c1' },
          { kind: 'corner', id: 'c2' },
          { kind: 'corner', id: 'c3' },
          { kind: 'corner', id: 'c4' },
        ],
        requires: [
          { type: 'closedLoop', through: ['R1', 'A1'] },
          { type: 'series', a: 'A1', b: 'R1' },
          { type: 'parallel', a: 'V1', b: 'R1' },
        ],
        reference: [
          { id: 'c1', col: 0, row: 0, rot: 1 },
          { id: 'B', col: 0, row: 1, rot: 1 },
          { id: 'c2', col: 0, row: 2 },
          { id: 'w1', col: 1, row: 0 },
          { id: 't1', col: 2, row: 0 },
          { id: 'c3', col: 3, row: 0, rot: 2 },
          { id: 'V1', col: 2, row: 1, rot: 1 },
          { id: 'R1', col: 3, row: 1, rot: 1 },
          { id: 'A1', col: 1, row: 2 },
          { id: 't2', col: 2, row: 2, rot: 2 },
          { id: 'c4', col: 3, row: 2, rot: 3 },
        ],
        solution:
          'Batterie, Widerstand R1 und Amperemeter liegen in einem Kreis; das Voltmeter ist mit beiden Anschlüssen am Widerstand R1 angeschlossen.',
        explanation:
          'Das Amperemeter liegt in Reihe zum Widerstand, damit der gesamte Strom hindurchfließt. Das Voltmeter wird parallel zum Widerstand angeschlossen und misst die Spannung zwischen seinen Enden. Mit R = U / I folgt dann der Widerstand.',
        dedupeKey: pk('o-bau-widerstandsbestimmung'),
      }),
      'Der Widerstand eines Bauteils lässt sich indirekt bestimmen, indem man Spannung und Stromstärke gleichzeitig misst. Das Voltmeter liegt parallel, das Amperemeter in Reihe zum Bauteil; dann ist R = U/I.',
    ),
)

// ─── ph-k8-lb3-reihenschaltung: Widerstände in Reihe ──────────────────────────

const reihenschaltung: Topic['generate'] = mixedVariants(
  val({
    key: 'r-drei-widerstaende-summe',
    q: 'Drei Widerstände mit 2,2 kΩ, 4,7 kΩ und 1,0 kΩ sind in Reihe geschaltet. Berechne den Gesamtwiderstand in Kiloohm.',
    value: 7.9,
    unit: 'kΩ',
    kind: 'decimal',
    why: 'In der Reihenschaltung addieren sich die Widerstände: R = 2,2 kΩ + 4,7 kΩ + 1,0 kΩ = 7,9 kΩ.',
    fw: 'Bei der Reihenschaltung ist der Gesamtwiderstand die Summe der Einzelwiderstände, R = R₁ + R₂ + R₃ + …. Er ist immer größer als jeder einzelne Widerstand.',
  }),
  val({
    key: 'r-fehlender-dritter',
    q: 'Drei Widerstände in Reihe haben zusammen 10 kΩ. Zwei von ihnen betragen 1,2 kΩ und 3,3 kΩ. Wie groß ist der dritte Widerstand in Kiloohm?',
    value: 5.5,
    unit: 'kΩ',
    kind: 'decimal',
    why: 'Die Summe der drei Widerstände ist 10 kΩ. Also gilt R₃ = 10 kΩ - 1,2 kΩ - 3,3 kΩ = 5,5 kΩ.',
    fw: 'Weil sich die Widerstände in Reihe addieren, lässt sich ein fehlender Teilwiderstand durch Subtraktion bestimmen. Dazu zieht man die bekannten Teilwiderstände vom Gesamtwiderstand ab.',
  }),
  val({
    key: 'r-strom-kohm-ma',
    q: 'Zwei Widerstände mit 2,2 kΩ und 6,8 kΩ liegen in Reihe an einer Spannung von 9,0 V. Berechne die Stromstärke im Kreis in Milliampere.',
    value: 1,
    unit: 'mA',
    kind: 'integer',
    why: 'Der Gesamtwiderstand ist R = 2,2 kΩ + 6,8 kΩ = 9,0 kΩ = 9000 Ω. Damit gilt I = U / R = 9,0 V / 9000 Ω = 0,001 A = 1 mA.',
    fw: 'In der Reihenschaltung rechnet man zuerst den Gesamtwiderstand aus und wendet darauf das Ohmsche Gesetz an. Die so berechnete Stromstärke fließt durch jeden der Widerstände.',
  }),
  val({
    key: 'r-teilspannung-drei',
    q: 'Drei Widerstände mit 20 Ω, 30 Ω und 50 Ω liegen in Reihe an 15 V. Berechne die Spannung am mittleren Widerstand (30 Ω).',
    value: 4.5,
    unit: 'V',
    kind: 'decimal',
    why: 'Gesamtwiderstand: 20 Ω + 30 Ω + 50 Ω = 100 Ω. Stromstärke: I = 15 V / 100 Ω = 0,15 A. Spannung am 30-Ω-Widerstand: U = R · I = 30 Ω · 0,15 A = 4,5 V.',
    fw: 'Die Gesamtspannung teilt sich in der Reihenschaltung auf die Widerstände auf. Für jeden einzelnen Widerstand gilt das Ohmsche Gesetz U = R · I mit der gemeinsamen Stromstärke.',
  }),
  mc({
    key: 'r-spannungsverhaeltnis',
    q: 'In einer Reihenschaltung hat R₁ = 10 Ω und R₂ = 30 Ω. Wie verhalten sich die Teilspannungen U₁ : U₂?',
    right: 'U₁ : U₂ = 1 : 3',
    wrong: ['U₁ : U₂ = 3 : 1', 'U₁ : U₂ = 1 : 1', 'U₁ : U₂ = 1 : 9'],
    why: 'Durch beide Widerstände fließt derselbe Strom. Wegen U = R · I verhalten sich die Teilspannungen wie die Widerstände: 10 Ω : 30 Ω = 1 : 3.',
    fw: 'In einer Reihenschaltung gibt es nur einen Stromweg, und durch alle Widerstände fließt dieselbe Stromstärke. Für jeden einzelnen Widerstand gilt das Ohmsche Gesetz U = R · I.',
  }),
  val({
    key: 'r-led-vorwiderstand-usb',
    q: 'Eine weiße LED mit der Betriebsspannung 3,0 V und der Stromstärke 20 mA soll an einer USB-Buchse mit 5,0 V betrieben werden. Welchen Vorwiderstand braucht man?',
    value: 100,
    unit: 'Ω',
    kind: 'integer',
    why: 'Am Vorwiderstand müssen 5,0 V - 3,0 V = 2,0 V abfallen. Durch ihn fließt dieselbe Stromstärke wie durch die LED, 20 mA = 0,020 A. Also gilt R = U / I = 2,0 V / 0,020 A = 100 Ω.',
    fw: 'Ein Vorwiderstand liegt in Reihe zum Bauteil und übernimmt den Teil der Gesamtspannung, den das Bauteil nicht benötigt. Er wird so gewählt, dass die zulässige Stromstärke nicht überschritten wird.',
  }),
  val({
    key: 'r-ueberbrueckt-strom',
    q: 'Zwei Widerstände mit 20 Ω und 40 Ω liegen in Reihe an 12 V. Der 40-Ω-Widerstand wird versehentlich mit einem Draht überbrückt (kurzgeschlossen). Berechne die Stromstärke im Kreis nach dem Überbrücken.',
    value: 0.6,
    unit: 'A',
    kind: 'decimal',
    why: 'Der Draht hat praktisch den Widerstand 0 Ω. Es bleibt nur der 20-Ω-Widerstand im Kreis: I = U / R = 12 V / 20 Ω = 0,6 A. Vorher waren es nur I = 12 V / 60 Ω = 0,2 A, die Stromstärke ist also auf das Dreifache gestiegen.',
    fw: 'Ein kurzer dicker Draht hat einen so kleinen Widerstand, dass man ihn meist vernachlässigt. Für die Stromstärke in einem Kreis zählt der Gesamtwiderstand, I = U/R.',
  }),
  pm({
    key: 'r-pm-gesetze',
    q: 'Ordne jeder Größe die Regel für die Reihenschaltung zu.',
    pairs: [
      ['Stromstärke', 'ist an allen Stellen gleich groß'],
      ['Teilspannungen', 'ergeben zusammen die Gesamtspannung'],
      ['Teilwiderstände', 'ergeben zusammen den Gesamtwiderstand'],
      ['größter Teilwiderstand', 'hat die größte Teilspannung'],
    ],
    why: 'In einem unverzweigten Kreis fließt überall derselbe Strom. Spannungen und Widerstände addieren sich, und am größten Widerstand fällt wegen U = R · I die größte Spannung ab.',
    fw: 'Eine Reihenschaltung hat nur einen einzigen Stromweg ohne Verzweigung. Für jeden einzelnen Widerstand gilt das Ohmsche Gesetz U = R · I.',
  }),
  (): Task =>
    withFw(
      circuitBuildTask({
        question:
          'Baue eine Reihenschaltung aus der Batterie und den Widerständen R1 und R2. Das Amperemeter soll den Strom im Kreis messen, das Voltmeter die Spannung nur an R2.',
        cols: 5,
        rows: 3,
        stock: [
          { kind: 'battery', id: 'B' },
          { kind: 'resistor', id: 'R1', label: 'R1' },
          { kind: 'resistor', id: 'R2', label: 'R2' },
          { kind: 'ammeter', id: 'A1', label: 'A' },
          { kind: 'voltmeter', id: 'V1', label: 'V' },
          { kind: 'tee', id: 't1' },
          { kind: 'tee', id: 't2' },
          { kind: 'wire', id: 'w3' },
          { kind: 'wire', id: 'w4' },
          { kind: 'corner', id: 'c1' },
          { kind: 'corner', id: 'c2' },
          { kind: 'corner', id: 'c3' },
          { kind: 'corner', id: 'c4' },
        ],
        requires: [
          { type: 'closedLoop', through: ['R1', 'R2', 'A1'] },
          { type: 'series', a: 'R1', b: 'R2' },
          { type: 'series', a: 'A1', b: 'R2' },
          { type: 'parallel', a: 'V1', b: 'R2' },
        ],
        reference: [
          { id: 'c1', col: 0, row: 0, rot: 1 },
          { id: 'R1', col: 1, row: 0 },
          { id: 't1', col: 2, row: 0 },
          { id: 'R2', col: 3, row: 0 },
          { id: 'c3', col: 4, row: 0, rot: 2 },
          { id: 'w4', col: 4, row: 1, rot: 1 },
          { id: 'c4', col: 4, row: 2, rot: 3 },
          { id: 'w3', col: 3, row: 2 },
          { id: 't2', col: 2, row: 2, rot: 2 },
          { id: 'A1', col: 1, row: 2 },
          { id: 'c2', col: 0, row: 2 },
          { id: 'B', col: 0, row: 1, rot: 1 },
          { id: 'V1', col: 2, row: 1, rot: 1 },
        ],
        solution:
          'Batterie, R1, R2 und Amperemeter liegen hintereinander in einem Kreis; das Voltmeter ist mit beiden Anschlüssen an R2 angeschlossen.',
        explanation:
          'In der Reihenschaltung durchfließt derselbe Strom R1, R2 und das Amperemeter. Das Voltmeter liegt parallel zu R2 und misst die Teilspannung an R2, nicht die Gesamtspannung.',
        dedupeKey: pk('r-bau-reihe-teilspannung'),
      }),
      'Teilspannungen misst man, indem man das Voltmeter parallel zu dem einzelnen Widerstand anschließt. Das Amperemeter liegt dagegen im Stromweg und wird von dem Strom durchflossen, der durch alle in Reihe geschalteten Widerstände fließt.',
    ),
  (): Task =>
    withFw(
      meterReadTask({
        question:
          'Zwei Widerstände mit 20 Ω und 60 Ω liegen in Reihe an der Spannung 8,0 V. Berechne die Spannung am 60-Ω-Widerstand und stelle den Zeiger des Voltmeters (Messbereich 0 … 10 V) auf diesen Wert.',
        instrument: 'voltmeter',
        mode: 'set',
        min: 0,
        max: 10,
        majorStep: 2,
        minorStep: 0.5,
        unit: 'V',
        value: 6,
        range: 'Messbereich 0 … 10 V',
        solution: 'Zeiger bei 6 V',
        explanation:
          'Gesamtwiderstand 20 Ω + 60 Ω = 80 Ω, Stromstärke I = 8,0 V / 80 Ω = 0,10 A. Am 60-Ω-Widerstand liegt U = 60 Ω · 0,10 A = 6 V. Dieser Wert ist selbst eine Zahlenmarke der Skala.',
        dedupeKey: pk('r-meter-einstellen-teilspannung-6v'),
      }),
      'Die Teilspannung an einem Widerstand der Reihenschaltung erhält man aus der gemeinsamen Stromstärke: U = R · I. Am größeren der beiden Widerstände liegt die größere Spannung.',
    ),
  (): Task =>
    withFw(
      meterReadTask({
        question:
          'In einer Reihenschaltung misst ein Voltmeter die Teilspannung an R2. Lies die Spannung am Voltmeter (Messbereich 0 … 10 V) ab.',
        instrument: 'voltmeter',
        mode: 'read',
        min: 0,
        max: 10,
        majorStep: 2,
        minorStep: 0.5,
        unit: 'V',
        value: 3.5,
        range: 'Messbereich 0 … 10 V',
        solution: '3,5 V',
        explanation:
          'Zwischen zwei Zahlenmarken (Abstand 2 V) ist die Skala in vier gleiche Abschnitte geteilt, ein Abschnitt steht also für 0,5 V. Der Zeiger steht einen Abschnitt hinter der 3, also bei 3,5 V.',
        dedupeKey: pk('r-meter-lesen-teilspannung-3komma5v'),
      }),
      'Jede Teilspannung einer Reihenschaltung lässt sich mit einem eigenen Voltmeter messen. Zusammen ergeben die Teilspannungen die Gesamtspannung der Quelle.',
    ),
  (): Task => ({
    ...coordinateDrawTask({
      question:
        'Ein Widerstand von 10 Ω und ein Widerstand von 20 Ω werden in Reihe geschaltet. Zeichne die Kennlinie dieser Reihenschaltung im I-U-Diagramm (Spannung U in V waagerecht, Stromstärke I in 100 mA senkrecht, ein Kästchen = 100 mA).',
      solutionScene: originLine(6, 2, 8, 5, 'kennlinie-reihe-30ohm'),
      solution: 'Gerade durch den Ursprung und den Punkt (6 | 2)',
      explanation:
        'Der Gesamtwiderstand ist 10 Ω + 20 Ω = 30 Ω. Bei 6 V fließt I = 6 V / 30 Ω = 0,2 A = 200 mA, das sind 2 Kästchen. Die Gerade verläuft durch den Ursprung und den Punkt (6 | 2).',
      allowedTools: ['select', 'line', 'delete'],
      instruction: 'Wähle das Werkzeug „Gerade“ und setze zwei Punkte auf der gesuchten Linie.',
    }),
    dedupeKey: pk('r-draw-kennlinie-reihe'),
    fachwissen: {
      text: 'Eine Reihenschaltung mehrerer Widerstände lässt sich im I-U-Diagramm wie ein einzelnes Bauteil darstellen. Man berechnet zunächst, welchen Widerstand die gesamte Schaltung hat, und danach die Stromstärke für eine gewählte Spannung.',
    },
  }),
  ms({
    key: 'r-ms-aussagen',
    q: 'Welche Aussagen gelten für zwei in Reihe geschaltete Widerstände an einer Spannungsquelle?',
    right: [
      'Durch beide Widerstände fließt dieselbe Stromstärke.',
      'Der Gesamtwiderstand ist größer als jeder einzelne Widerstand.',
      'Die Teilspannungen addieren sich zur Spannung der Quelle.',
    ],
    wrong: [
      'An beiden Widerständen liegt immer dieselbe Spannung.',
      'Die Stromstärke teilt sich im Verhältnis der Widerstände auf die beiden Widerstände auf.',
    ],
    why: 'Es gibt nur einen Stromweg, daher ist die Stromstärke überall gleich. Die Widerstände addieren sich, und die Spannung der Quelle teilt sich auf beide auf, in der Regel ungleich.',
    fw: 'Eine Reihenschaltung hat nur einen Stromweg ohne Verzweigung. Für jeden einzelnen Widerstand gilt das Ohmsche Gesetz U = R · I.',
  }),
  mc({
    key: 'r-r2-vergroessern',
    q: 'Zwei Widerstände R₁ und R₂ liegen in Reihe an einer Batterie. R₂ wird durch einen größeren Widerstand ersetzt. Was geschieht?',
    right: 'Die Stromstärke sinkt, die Spannung an R₁ sinkt, und die Spannung an R₂ steigt.',
    wrong: [
      'Die Stromstärke sinkt, die Spannung an R₁ steigt, und die Spannung an R₂ sinkt.',
      'Die Stromstärke steigt, die Spannung an R₁ steigt, und die Spannung an R₂ sinkt.',
      'Die Stromstärke und alle Spannungen bleiben unverändert.',
    ],
    why: 'Der Gesamtwiderstand wächst, daher sinkt die Stromstärke. An R₁ gilt U₁ = R₁ · I, die Spannung sinkt also mit I. Da die Summe der Teilspannungen gleich der Batteriespannung bleibt, muss die Spannung an R₂ steigen.',
    fw: 'In der Reihenschaltung bestimmt der Gesamtwiderstand zusammen mit der Quellenspannung die Stromstärke, I = U/R_ges. Für jeden einzelnen Teilwiderstand gilt U₁ = R₁ · I.',
  }),
)

// ─── ph-k8-lb3-parallelschaltung: Widerstände parallel ────────────────────────

const parallelschaltung: Topic['generate'] = mixedVariants(
  val({
    key: 'p-gleiche-anzahl',
    q: 'Ein Bastler hat nur Widerstände mit je 300 Ω. Durch Parallelschalten mehrerer solcher Widerstände will er den Gesamtwiderstand 50 Ω erreichen. Wie viele Widerstände braucht er?',
    value: 6,
    unit: '',
    kind: 'integer',
    solution: '6 Widerstände',
    why: 'Bei n gleichen Widerständen R in Parallelschaltung gilt R_ges = R / n. Aus 50 Ω = 300 Ω / n folgt n = 300 Ω / 50 Ω = 6. Probe: 1/R = 6 · 1/300 Ω = 1/50 Ω.',
    fw: 'Bei der Parallelschaltung addieren sich die Kehrwerte der Widerstände, 1/R = 1/R₁ + 1/R₂ + …. Für gleiche Widerstände lässt sich diese Summe vereinfachen.',
  }),
  val({
    key: 'p-zwei-30-60',
    q: 'Zwei Widerstände mit 30 Ω und 60 Ω werden parallel geschaltet. Berechne den Gesamtwiderstand.',
    value: 20,
    unit: 'Ω',
    kind: 'integer',
    why: 'Die Kehrwerte addieren sich: 1/R = 1/30 Ω + 1/60 Ω = 2/60 Ω + 1/60 Ω = 3/60 Ω = 1/20 Ω. Also gilt R = 20 Ω.',
    fw: 'Für zwei parallele Widerstände gilt 1/R = 1/R₁ + 1/R₂, oder umgestellt R = R₁ · R₂ / (R₁ + R₂). Der Gesamtwiderstand ist immer kleiner als der kleinste Einzelwiderstand.',
  }),
  val({
    key: 'p-drei-10-15-30',
    q: 'Drei Widerstände mit 10 Ω, 15 Ω und 30 Ω werden parallel geschaltet. Berechne den Gesamtwiderstand.',
    value: 5,
    unit: 'Ω',
    kind: 'integer',
    why: 'Mit gemeinsamem Nenner 30 gilt 1/R = 1/10 Ω + 1/15 Ω + 1/30 Ω = 3/30 Ω + 2/30 Ω + 1/30 Ω = 6/30 Ω = 1/5 Ω. Also ist R = 5 Ω.',
    fw: 'Bei mehr als zwei parallelen Widerständen gilt 1/R = 1/R₁ + 1/R₂ + 1/R₃ + …. Brüche addiert man dabei über einen gemeinsamen Nenner.',
  }),
  val({
    key: 'p-gesamtstrom-50-100',
    q: 'Zwei Widerstände mit 50 Ω und 100 Ω liegen parallel an einer Spannung von 10 V. Berechne die Gesamtstromstärke.',
    value: 0.3,
    unit: 'A',
    kind: 'decimal',
    why: 'An beiden Widerständen liegen 10 V. Zweig 1: I₁ = 10 V / 50 Ω = 0,2 A. Zweig 2: I₂ = 10 V / 100 Ω = 0,1 A. Gesamtstrom: I = 0,2 A + 0,1 A = 0,3 A.',
    fw: 'In der Parallelschaltung liegt an jedem Zweig die volle Spannung der Quelle. Die Stromstärken der Zweige berechnet man einzeln mit I = U/R, und sie addieren sich zur Gesamtstromstärke.',
  }),
  val({
    key: 'p-fehlender-widerstand',
    q: 'Zu einem Widerstand von 90 Ω wird ein zweiter parallel geschaltet. Der Gesamtwiderstand beträgt dann 36 Ω. Wie groß ist der zweite Widerstand?',
    value: 60,
    unit: 'Ω',
    kind: 'integer',
    why: 'Es gilt 1/R₂ = 1/R - 1/R₁ = 1/36 Ω - 1/90 Ω = 5/180 Ω - 2/180 Ω = 3/180 Ω = 1/60 Ω. Also ist R₂ = 60 Ω.',
    fw: 'Aus 1/R = 1/R₁ + 1/R₂ lässt sich ein fehlender Zweigwiderstand bestimmen, indem man den Kehrwert des bekannten Zweigs vom Kehrwert des Gesamtwiderstands abzieht. Der gesuchte Widerstand ist dann der Kehrwert des Ergebnisses.',
  }),
  mc({
    key: 'p-kleiner-als-kleinster',
    q: 'Zwei Widerstände mit 40 Ω und 120 Ω werden parallel geschaltet. Welche Aussage über den Gesamtwiderstand stimmt?',
    right: 'Er ist kleiner als 40 Ω, weil der Strom zusätzlich einen zweiten Weg hat.',
    wrong: [
      'Er beträgt 160 Ω, weil sich die Widerstände addieren.',
      'Er liegt zwischen 40 Ω und 120 Ω, weil er ein Mittelwert ist.',
      'Er beträgt 40 Ω, denn der kleinere Widerstand bestimmt allein den Wert.',
    ],
    why: 'Mit jedem weiteren Zweig fließt bei gleicher Spannung mehr Strom insgesamt, also sinkt der Gesamtwiderstand. Er liegt unter dem kleinsten Einzelwiderstand; hier sind es 30 Ω, denn 1/R = 1/40 Ω + 1/120 Ω = 4/120 Ω.',
    fw: 'Zwei parallel geschaltete Widerstände bieten dem Strom zwei getrennte Wege. Der Gesamtwiderstand folgt aus 1/R = 1/R₁ + 1/R₂.',
  }),
  mc({
    key: 'p-stromverhaeltnis',
    q: 'Zwei Widerstände R₁ = 20 Ω und R₂ = 60 Ω sind parallel an eine Spannungsquelle angeschlossen. Wie verhalten sich die Stromstärken I₁ : I₂ in den beiden Zweigen?',
    right: 'I₁ : I₂ = 3 : 1',
    wrong: ['I₁ : I₂ = 1 : 3', 'I₁ : I₂ = 1 : 1', 'I₁ : I₂ = 9 : 1'],
    why: 'An beiden Zweigen liegt dieselbe Spannung U. Wegen I = U / R ist I₁ = U / 20 Ω und I₂ = U / 60 Ω. Der kleinere Widerstand führt den größeren Strom, und es gilt 60 : 20 = 3 : 1.',
    fw: 'In der Parallelschaltung liegt an allen Zweigen dieselbe Spannung, nämlich die der Quelle. Für jeden Zweig gilt das Ohmsche Gesetz I = U/R.',
  }),
  ce({
    key: 'p-ce-aenderungen',
    q: 'Eine Parallelschaltung wird verändert. Ordne jeder Änderung die Folge zu.',
    leftTitle: 'Änderung',
    rightTitle: 'Folge',
    pairs: [
      ['Ein weiterer Widerstand wird parallel zugeschaltet', 'Der Gesamtwiderstand sinkt'],
      ['Ein Zweig wird unterbrochen', 'Der Strom in den übrigen Zweigen bleibt unverändert'],
      ['Alle Zweigwiderstände werden verdoppelt', 'Der Gesamtwiderstand verdoppelt sich'],
    ],
    why: 'Jeder zusätzliche Zweig bietet dem Strom einen weiteren Weg, der Gesamtwiderstand sinkt. Weil die Spannung an den Zweigen von der Quelle bestimmt wird, bleibt der Strom der übrigen Zweige beim Ausfall eines Zweiges gleich. Verdoppelt man alle Widerstände, so verdoppelt sich auch der Gesamtwiderstand.',
    fw: 'In einer Parallelschaltung liegt an jedem Zweig die Spannung der Quelle. Für den Gesamtwiderstand gilt 1/R = 1/R₁ + 1/R₂ + …, und für jeden Zweig gilt I = U/R.',
  }),
  (): Task =>
    withFw(
      circuitBuildTask({
        question:
          'Baue eine Parallelschaltung der Widerstände R1 und R2 an der Batterie. Das Amperemeter soll nur den Strom durch R2 messen.',
        cols: 4,
        rows: 3,
        stock: [
          { kind: 'battery', id: 'B' },
          { kind: 'resistor', id: 'R1', label: 'R1' },
          { kind: 'resistor', id: 'R2', label: 'R2' },
          { kind: 'ammeter', id: 'A1', label: 'A' },
          { kind: 'tee', id: 't1' },
          { kind: 'tee', id: 't2' },
          { kind: 'wire', id: 'w2' },
          { kind: 'corner', id: 'c1' },
          { kind: 'corner', id: 'c2' },
          { kind: 'corner', id: 'c3' },
          { kind: 'corner', id: 'c4' },
        ],
        requires: [
          { type: 'closedLoop', through: ['R1', 'R2', 'A1'] },
          { type: 'parallel', a: 'R1', b: 'R2' },
          { type: 'series', a: 'A1', b: 'R2' },
        ],
        reference: [
          { id: 'c1', col: 0, row: 0, rot: 1 },
          { id: 'B', col: 0, row: 1, rot: 1 },
          { id: 'c2', col: 0, row: 2 },
          { id: 't1', col: 1, row: 0 },
          { id: 'R1', col: 1, row: 1, rot: 1 },
          { id: 't2', col: 1, row: 2, rot: 2 },
          { id: 'A1', col: 2, row: 0 },
          { id: 'w2', col: 2, row: 2 },
          { id: 'c3', col: 3, row: 0, rot: 2 },
          { id: 'R2', col: 3, row: 1, rot: 1 },
          { id: 'c4', col: 3, row: 2, rot: 3 },
        ],
        solution:
          'R1 und R2 liegen in zwei Zweigen nebeneinander an der Batterie; das Amperemeter liegt im Zweig von R2 in Reihe zu R2.',
        explanation:
          'In der Parallelschaltung sind beide Widerstände mit denselben beiden Knotenpunkten verbunden, an beiden liegt die volle Batteriespannung. Das Amperemeter misst den Strom des Zweiges, wenn es in diesem Zweig in Reihe zu R2 liegt; im Hauptzweig würde es den Gesamtstrom messen.',
        dedupeKey: pk('p-bau-parallel-zweigstrom'),
      }),
      'Eine Parallelschaltung hat zwei Verzweigungspunkte, zwischen denen die Zweige nebeneinander liegen. Ein Amperemeter in einem Zweig misst den Strom dieses Zweiges, ein Amperemeter vor der Verzweigung den Gesamtstrom.',
    ),
  (): Task =>
    withFw(
      meterReadTask({
        question:
          'Zwei Widerstände mit 40 Ω und 60 Ω liegen parallel an der Spannung 12 V. Berechne die Gesamtstromstärke und stelle den Zeiger des Amperemeters im unverzweigten Teil (Messbereich 0 … 1 A) auf diesen Wert.',
        instrument: 'amperemeter',
        mode: 'set',
        min: 0,
        max: 1,
        majorStep: 0.2,
        minorStep: 0.05,
        unit: 'A',
        value: 0.5,
        range: 'Messbereich 0 … 1 A',
        solution: 'Zeiger bei 0,5 A',
        explanation:
          'Zweigströme: I₁ = 12 V / 40 Ω = 0,3 A und I₂ = 12 V / 60 Ω = 0,2 A. Gesamtstrom: 0,3 A + 0,2 A = 0,5 A. Ein Abschnitt der Skala steht für 0,05 A, denn zwischen zwei Zahlenmarken (Abstand 0,2 A) ist sie in vier gleiche Abschnitte geteilt. 0,5 A liegen zwei Abschnitte hinter der 0,4.',
        dedupeKey: pk('p-meter-einstellen-gesamtstrom-0komma5a'),
      }),
      'Der Gesamtstrom einer Parallelschaltung ist die Summe der Zweigströme. Ein Amperemeter im unverzweigten Teil des Stromkreises zeigt diese Summe an.',
    ),
  (): Task =>
    withFw(
      meterReadTask({
        question:
          'Ein Amperemeter im Zweig eines Widerstandes einer Parallelschaltung zeigt den abgebildeten Wert (Messbereich 0 … 0,5 A). Lies die Stromstärke des Zweiges ab.',
        instrument: 'amperemeter',
        mode: 'read',
        min: 0,
        max: 0.5,
        majorStep: 0.1,
        minorStep: 0.02,
        unit: 'A',
        value: 0.34,
        range: 'Messbereich 0 … 0,5 A',
        solution: '0,34 A',
        explanation:
          'Zwischen zwei Zahlenmarken (Abstand 0,1 A) ist die Skala in fünf gleiche Abschnitte geteilt, ein Abschnitt steht also für 0,02 A. Der Zeiger steht zwei Abschnitte hinter der 0,3, also bei 0,34 A.',
        dedupeKey: pk('p-meter-lesen-zweigstrom-0komma34a'),
      }),
      'In jedem Zweig einer Parallelschaltung fließt ein eigener Teilstrom, den man mit einem Amperemeter im Zweig misst. Alle Teilströme zusammen ergeben den Gesamtstrom der Quelle.',
    ),
  pm({
    key: 'p-pm-anordnungen',
    q: 'Mehrere gleiche Widerstände mit je 100 Ω werden unterschiedlich zusammengeschaltet. Ordne jeder Anordnung den Gesamtwiderstand zu.',
    leftTitle: 'Anordnung',
    rightTitle: 'Gesamtwiderstand',
    pairs: [
      ['zwei Widerstände in Reihe', '200 Ω'],
      ['zwei Widerstände parallel', '50 Ω'],
      ['vier Widerstände parallel', '25 Ω'],
      ['fünf Widerstände parallel', '20 Ω'],
    ],
    why: 'In Reihe addieren sich die Widerstände: 100 Ω + 100 Ω = 200 Ω. Bei n gleichen Widerständen R in Parallelschaltung gilt R_ges = R / n, also 100 Ω / 2 = 50 Ω, 100 Ω / 4 = 25 Ω und 100 Ω / 5 = 20 Ω.',
    fw: 'In der Reihenschaltung addieren sich die Widerstände, in der Parallelschaltung addieren sich die Kehrwerte: 1/R = 1/R₁ + 1/R₂ + …. Beide Regeln liefern verschiedene Ergebnisse.',
  }),
  val({
    key: 'p-geraete-gesamtstrom',
    q: 'An einer Steckdosenleiste (230 V) laufen gleichzeitig ein Wasserkocher mit 46 Ω, eine Kaffeemaschine mit 92 Ω und ein Heizlüfter mit 115 Ω. Berechne die Gesamtstromstärke.',
    value: 9.5,
    unit: 'A',
    kind: 'decimal',
    why: 'Wasserkocher: 230 V / 46 Ω = 5 A. Kaffeemaschine: 230 V / 92 Ω = 2,5 A. Heizlüfter: 230 V / 115 Ω = 2 A. Zusammen fließen 5 A + 2,5 A + 2 A = 9,5 A.',
    fw: 'Jeder Zweig einer Parallelschaltung liegt an der gemeinsamen Spannung, und seine Stromstärke folgt aus I = U/R. Haushaltsleitungen sind durch Sicherungen gegen zu große Stromstärken geschützt.',
  }),
  (): Task => ({
    ...coordinateDrawTask({
      question:
        'Ein Widerstand von 60 Ω und ein Widerstand von 20 Ω werden parallel geschaltet. Zeichne die Kennlinie dieser Parallelschaltung im I-U-Diagramm (Spannung U in V waagerecht, Stromstärke I in 100 mA senkrecht, ein Kästchen = 100 mA).',
      solutionScene: originLine(6, 4, 8, 5, 'kennlinie-parallel-15ohm'),
      solution: 'Gerade durch den Ursprung und den Punkt (6 | 4)',
      explanation:
        'Der Gesamtwiderstand ist 1/R = 1/60 Ω + 1/20 Ω = 4/60 Ω, also R = 15 Ω. Bei 6 V fließt I = 6 V / 15 Ω = 0,4 A = 400 mA, das sind 4 Kästchen. Die Gerade verläuft durch den Ursprung und den Punkt (6 | 4).',
      allowedTools: ['select', 'line', 'delete'],
      instruction: 'Wähle das Werkzeug „Gerade“ und setze zwei Punkte auf der gesuchten Linie.',
    }),
    dedupeKey: pk('p-draw-kennlinie-parallel'),
    fachwissen: {
      text: 'Eine Parallelschaltung ohmscher Widerstände verhält sich wie ein einziger Widerstand mit dem Ersatzwiderstand R. Ihre Kennlinie ist eine Gerade durch den Ursprung, die steiler verläuft als die jedes Einzelwiderstands.',
    },
  }),
  ms({
    key: 'p-ms-aussagen',
    q: 'Welche Aussagen gelten für zwei parallel geschaltete Widerstände an einer Spannungsquelle?',
    right: [
      'An beiden Widerständen liegt dieselbe Spannung.',
      'Die Stromstärken der Zweige addieren sich zur Gesamtstromstärke.',
      'Der Gesamtwiderstand ist kleiner als der kleinste Einzelwiderstand.',
    ],
    wrong: [
      'Durch beide Widerstände fließt immer dieselbe Stromstärke.',
      'Der Gesamtwiderstand ist die Summe der beiden Einzelwiderstände.',
    ],
    why: 'Die Zweige hängen an denselben Knotenpunkten, daher gleiche Spannung. Die Ströme der Zweige fließen in der Quelle zusammen, die Stromstärken addieren sich und der Gesamtwiderstand sinkt. Gleiche Stromstärke in beiden Zweigen gilt nur bei gleichen Widerständen.',
    fw: 'Bei einer Parallelschaltung verzweigt sich der Stromkreis in mehrere Zweige, die an denselben beiden Knotenpunkten angeschlossen sind. Für jeden Zweig gilt das Ohmsche Gesetz I = U/R.',
  }),
)

/**
 * Szenario-Gruppen: Aufgaben derselben Gruppe teilen eine Content-Identität (contentIds), damit
 * höchstens eine davon in einer Runde vorkommt (Regel 0c, uniqueRound.taskContentIds). Die
 * dedupeKeys bleiben verschieden. Jedes Thema behält danach mindestens 10 eindeutige Slots.
 */
const SCENARIO_GROUPS: Record<string, string> = {
  // widerstand
  'ph:k8n:lb3-w-bau-led-vorwiderstand': 'k8lb3-szenario-led-vorwiderstand',
  'ph:k8n:lb3-w-vorwiderstand-led-warum': 'k8lb3-szenario-led-vorwiderstand',
  // widerstandgesetz
  'ph:k8n:lb3-g-rl-punkt-konstantan': 'k8lb3-szenario-konstantan-rl-diagramm',
  'ph:k8n:lb3-g-rl-gerade-konstantan': 'k8lb3-szenario-konstantan-rl-diagramm',
  'ph:k8n:lb3-g-kabeltrommel-querschnitt': 'k8lb3-szenario-kabeltrommel',
  'ph:k8n:lb3-g-kabeltrommel-kupfer': 'k8lb3-szenario-kabeltrommel',
  // kennlinie
  'ph:k8n:lb3-k-lampe-r-differenz': 'k8lb3-szenario-gluehlampe-messreihe',
  'ph:k8n:lb3-k-click-lampe-messpunkte': 'k8lb3-szenario-gluehlampe-messreihe',
  // ntc-ptc
  'ph:k8n:lb3-t-heissleiter-stromanstieg': 'k8lb3-szenario-ntc-6v-wasserbad',
  'ph:k8n:lb3-t-meter-lesen-ntc-4komma5ma': 'k8lb3-szenario-ntc-6v-wasserbad',
  // reihenschaltung
  'ph:k8n:lb3-r-bau-reihe-teilspannung': 'k8lb3-szenario-reihe-teilspannung-r2',
  'ph:k8n:lb3-r-meter-lesen-teilspannung-3komma5v': 'k8lb3-szenario-reihe-teilspannung-r2',
  // parallelschaltung
  'ph:k8n:lb3-p-bau-parallel-zweigstrom': 'k8lb3-szenario-parallel-zweigstrom',
  'ph:k8n:lb3-p-meter-lesen-zweigstrom-0komma34a': 'k8lb3-szenario-parallel-zweigstrom',
}

const withScenarioGroups =
  (gen: Topic['generate']): Topic['generate'] =>
  (rng) => {
    const task = gen(rng)
    const group = task.dedupeKey ? SCENARIO_GROUPS[task.dedupeKey] : undefined
    return group ? { ...task, contentIds: [...(task.contentIds ?? []), group] } : task
  }

export const PHYSIK_K8_LB3_NEU_GENERATORS: Record<string, Topic['generate']> = {
  'ph-k8-lb3-widerstand': withScenarioGroups(widerstand),
  'ph-k8-lb3-widerstandgesetz': withScenarioGroups(widerstandgesetz),
  'ph-k8-lb3-kennlinie': withScenarioGroups(kennlinie),
  'ph-k8-lb3-ntc-ptc': withScenarioGroups(ntcPtc),
  'ph-k8-lb3-ohmgesetz': withScenarioGroups(ohmgesetz),
  'ph-k8-lb3-reihenschaltung': withScenarioGroups(reihenschaltung),
  'ph-k8-lb3-parallelschaltung': withScenarioGroups(parallelschaltung),
}
