/**
 * Physik Gymnasium Sachsen, Klasse 8, Wahlbereiche.
 * Neu-Aufgabenbanken für bisher leere Themen (händisch formuliert; neu: true / released: false,
 * nur für Prüfer und Entwickler sichtbar).
 *
 * Diese Datei liefert Generatoren für alle IDs in PHYSIK_K8_LBW_NEU_TOPIC_IDS:
 *
 *   - ph-k8-lbw-ballondichte  Dichte von heißer Luft
 *   - ph-k8-lbw-kaeltemaschine  Wärmefluss und Arbeit
 *   - ph-k8-lbw-sensor  Sensoren
 *
 * Konventionen und Werte:
 * - Ortsfaktor: physik8.ts rechnet in den Wahlbereichen nirgends mit g; wie in physikK8Lb1NeuTopics.ts gilt
 *   g ≈ 10 N/kg, falls eine Aufgabe Kräfte verwendet (hier fast nur Massen und Dichten).
 * - Dichte der Luft bei 1013 hPa (Lehrbuchwerte, gerundet): 0 °C 1,29 kg/m³; 20 °C 1,20 kg/m³; 50 °C 1,09 kg/m³;
 *   80 °C 1,00 kg/m³; 100 °C 0,95 kg/m³; 120 °C 0,90 kg/m³; 140 °C 0,85 kg/m³; Helium (20 °C) 0,17 kg/m³.
 *   Die Dichte steht in jeder Aufgabe in der Frage; die Dichte der Luft wird nicht aus der Gasgleichung berechnet.
 * - Wärmepumpe/Kältemaschine: Leistungszahl ε = Nutzwärme / Arbeit (Wärmepumpe: abgegebene Heizwärme,
 *   Kältemaschine: entzogene Wärme). Energien in kJ oder kWh, Strompreis 0,30 € je kWh.
 * - Sensoren: Spannungsteiler nur als Reihenschaltung zweier Widerstände (Teilspannungen im Verhältnis der
 *   Widerstände, wie in K8 LB3); lineare Sensorkennlinien mit gerundeten, frei gewählten Kenndaten.
 * - Abgrenzung: Auftriebskraft F_A = ρ·g·V und Schwimmen/Sinken gehören zu K8 LB1 (Auftrieb in Gasen dort nur
 *   als Kraftrechnung); hier geht es um die Dichte der Luft in Abhängigkeit von der Temperatur und um die
 *   Differenz der Luftmassen. NTC/PTC-Grundlagen und Kennlinien gehören zu K8 LB3 (ph-k8-lb3-ntc-ptc);
 *   hier werden Sensoren im Spannungsteiler, Eichung und Signalketten behandelt. Die handgeschriebenen
 *   Geschwisterthemen ph-k8-lbw-ballon, -kuehlschrank und -messen (allgemeine Aussagen, Messkette) werden
 *   nicht wiederholt.
 *
 * Regeln (docs/PHYSIK-GYM-AUSBAU-PLAN.md, physik-agent-regeln):
 * - Alles bleibt neu: true / released: false; freigegebene Generatoren (physik8.ts) werden
 *   nicht angefasst. HAND_WRITTEN (physik8.ts) gewinnt bei Überschneidung.
 * - Jede Aufgabe hat einen eigenen dedupeKey (Präfix ph:k8n:), mindestens 10 unique Aufgaben je
 *   Thema, disjunkt zu den Geschwister-Themen (auch den handgeschriebenen) desselben Lernbereichs.
 * Prüfen: npx vitest run physikNeuQuality -t "K8 LBW"
 */
import type { Rng } from '../lib/rng'
import type { CoordinateScene } from '../lib/coordinateScene'
import { classifySlotsTask } from './biologieHelpers'
import {
  barChartTask,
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

export const PHYSIK_K8_LBW_NEU_TOPIC_IDS: readonly string[] = [
  'ph-k8-lbw-ballondichte',
  'ph-k8-lbw-kaeltemaschine',
  'ph-k8-lbw-sensor',
]

// ─── lokale Helfer (nur in dieser Datei) ──────────────────────────────────────

/** Eindeutiger dedupeKey-Präfix aller Aufgaben dieser Datei. */
const pk = (key: string): string => `ph:k8n:lbw-${key}`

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

interface ClsSpec {
  key: string
  q: string
  slotLabels: string[]
  items: string[]
  correctSlots: number[]
  solution: string
  why: string
  fw: string
}

const cls =
  (s: ClsSpec) =>
  (rng: Rng): Task => ({
    ...classifySlotsTask(rng, {
      question: s.q,
      slotLabels: s.slotLabels,
      itemLabels: s.items,
      correctSlots: s.correctSlots,
      solution: s.solution,
      explanation: s.why,
      fachwissen: { text: s.fw },
    }),
    dedupeKey: pk(s.key),
  })

/** Widget-Aufgaben (meterReadTask, circuitBuildTask) nehmen kein Fachwissen im Input: hier anhängen. */
const withFw = (t: Task, text: string): Task => ({ ...t, fachwissen: { text } })

/** Gerade durch zwei Gitterpunkte als Zielszene für coordinateDrawTask. */
const lineScene = (x1: number, y1: number, x2: number, y2: number, xMax: number, yMax: number, id: string): CoordinateScene => ({
  xRange: [0, xMax],
  yRange: [0, yMax],
  snap: 'integer',
  objects: [{ id, kind: 'line', x1, y1, x2, y2 }],
})

// ─── ph-k8-lbw-ballondichte: Dichte von heißer Luft ───────────────────────────

const ballondichte: Topic['generate'] = mixedVariants(
  mc({
    key: 'b-teilchenmodell',
    q: 'Ein Kubikmeter Luft von 100 °C hat eine kleinere Masse als ein Kubikmeter Luft von 20 °C. Wie erklärt das Teilchenmodell diesen Unterschied?',
    right:
      'Die Luftteilchen bewegen sich bei 100 °C schneller und haben im Mittel größere Abstände, deshalb befinden sich in einem Kubikmeter weniger Teilchen.',
    wrong: [
      'Die Luftteilchen werden beim Erhitzen leichter und verlieren einen Teil ihrer Masse.',
      'Die Luftteilchen werden beim Erhitzen größer, deshalb passen weniger davon in einen Kubikmeter.',
      'Beim Erhitzen verwandelt sich ein Teil der Luftteilchen in Wärme und verschwindet.',
    ],
    why: 'Die einzelnen Teilchen behalten ihre Masse und ihre Größe. Durch die Erwärmung bewegen sie sich schneller und stoßen stärker aneinander, sodass sich der mittlere Abstand vergrößert. In einem festen Volumen sind dann weniger Teilchen enthalten, also ist die Masse kleiner und die Dichte geringer.',
    fw: 'Die Dichte eines Stoffes ist der Quotient aus Masse und Volumen, ρ = m / V. Im Teilchenmodell hängt sie davon ab, wie viele Teilchen in einem Kubikmeter enthalten sind und welche Masse jedes Teilchen hat.',
  }),
  mc({
    key: 'b-huelle-offen',
    q: 'Die Hülle eines Heißluftballons ist unten offen. Was geschieht mit der Luft in der Hülle, wenn der Brenner sie erwärmt?',
    right:
      'Die Luft dehnt sich aus, ein Teil strömt unten aus der Öffnung heraus, und die Masse der Luft in der Hülle wird kleiner.',
    wrong: [
      'Die Luft bleibt in gleicher Menge in der Hülle, nur ihre einzelnen Teilchen werden leichter.',
      'Die Luft wird eingeschlossen und zusammengedrückt, deshalb steigt ihre Dichte.',
      'Von unten strömt zusätzliche Luft nach, bis der Druck in der Hülle höher ist als draußen.',
    ],
    why: 'Das Volumen der Hülle ist nahezu konstant, und der Druck in der Hülle gleicht sich an der unteren Öffnung dem Außendruck an. Erwärmte Luft will sich ausdehnen und strömt deshalb nach unten ab. Zurück bleibt in der Hülle weniger Luftmasse im gleichen Volumen, also eine kleinere Dichte.',
    fw: 'Die Hülle eines Heißluftballons ist unten offen, sodass sich der Druck im Innern immer dem Außendruck angleicht. Die Luft in der Hülle steht dort in Verbindung mit der Umgebung, die Hülle bläht sich nicht auf und platzt nicht.',
  }),
  val({
    key: 'b-dichte-messung',
    q: 'In einem Versuch wird ein offener Behälter mit 50 Litern Inhalt auf 100 °C erhitzt. Die Luft darin hat dann die Masse 47,5 g. Berechne die Dichte der heißen Luft in kg/m³.',
    value: 0.95,
    unit: 'kg/m³',
    kind: 'decimal',
    why: 'Zuerst umrechnen: 50 l = 0,050 m³ und 47,5 g = 0,0475 kg. Dann gilt ρ = m / V = 0,0475 kg / 0,050 m³ = 0,95 kg/m³. Das ist deutlich weniger als die Dichte der Luft bei 20 °C (1,20 kg/m³).',
    fw: 'Die Dichte ρ = m / V wird in kg/m³ angegeben; dabei gilt 1 l = 0,001 m³ und 1 g = 0,001 kg. Zum Vergleich: Luft von 20 °C hat die Dichte etwa 1,20 kg/m³.',
  }),
  val({
    key: 'b-luftmasse-aussen',
    q: 'Die Hülle eines Heißluftballons fasst 3000 m³. Die Außenluft hat 20 °C und die Dichte 1,20 kg/m³. Welche Masse hat die kalte Außenluft, die den Platz der Hülle einnimmt?',
    value: 3600,
    unit: 'kg',
    kind: 'integer',
    why: 'Aus ρ = m / V folgt m = ρ · V = 1,20 kg/m³ · 3000 m³ = 3600 kg. Allein die Luft, die den Platz der Hülle einnimmt, hat also die Masse von etwa vier Kleinwagen.',
    fw: 'Aus der Dichte lässt sich die Masse eines Körpers berechnen, wenn das Volumen bekannt ist: m = ρ · V. Auch Luft hat eine Masse, die bei großen Volumen eindrucksvoll groß wird.',
  }),
  val({
    key: 'b-tragfaehigkeit',
    q: 'Ein Heißluftballon hat das Hüllenvolumen 3000 m³. Außen ist es 20 °C (Dichte 1,20 kg/m³), die Luft in der Hülle hat im Mittel 100 °C (Dichte 0,95 kg/m³). Wie groß darf die Gesamtmasse von Hülle, Korb, Brenner, Gasflaschen und Personen höchstens sein, damit der Ballon gerade noch schwebt? Die Masse der heißen Luft in der Hülle gehört nicht dazu.',
    value: 750,
    unit: 'kg',
    kind: 'integer',
    why: 'Die verdrängte kalte Außenluft hat die Masse 1,20 kg/m³ · 3000 m³ = 3600 kg, die heiße Luft in der Hülle nur 0,95 kg/m³ · 3000 m³ = 2850 kg. Der Unterschied von 3600 kg − 2850 kg = 750 kg ist die Masse, die der Ballon zusätzlich tragen kann.',
    fw: 'Ein Ballon schwebt, wenn seine gesamte Masse so groß ist wie die Masse der verdrängten Außenluft. Die Last, die er zusätzlich zur Hüllenluft tragen kann, ist der Unterschied der Luftmassen: (ρ außen − ρ innen) · V.',
  }),
  val({
    key: 'b-huellenvolumen',
    q: 'Ein Ballon soll die Masse 500 kg (Hülle, Korb, Brenner und Personen, ohne die Luft in der Hülle) tragen. Außen sind es 20 °C (1,20 kg/m³), in der Hülle im Mittel 100 °C (0,95 kg/m³). Welches Hüllenvolumen braucht er mindestens?',
    value: 2000,
    unit: 'm³',
    kind: 'integer',
    why: 'Jeder Kubikmeter Hülle trägt (1,20 − 0,95) kg = 0,25 kg. Für 500 kg braucht man V = 500 kg / 0,25 kg/m³ = 2000 m³.',
    fw: 'Die Tragfähigkeit eines Heißluftballons ist proportional zum Hüllenvolumen und zum Dichteunterschied zwischen Außen- und Innenluft: m = (ρ außen − ρ innen) · V. Weil dieser Unterschied nur einen Bruchteil eines Kilogramms je Kubikmeter beträgt, müssen Heißluftballons sehr groß sein.',
  }),
  val({
    key: 'b-helium-vergleich',
    q: 'Ein Ballon mit 3000 m³ Volumen ist mit Helium gefüllt (Dichte 0,17 kg/m³). Die Außenluft hat 20 °C und die Dichte 1,20 kg/m³. Welche Masse kann der Ballon höchstens tragen (ohne die Masse des Heliums)?',
    value: 3090,
    unit: 'kg',
    kind: 'integer',
    why: 'Die verdrängte Luft hat die Masse 1,20 kg/m³ · 3000 m³ = 3600 kg, das Helium nur 0,17 kg/m³ · 3000 m³ = 510 kg. Der Ballon trägt also 3600 kg − 510 kg = 3090 kg. Ein gleich großer Heißluftballon (Innenluft 0,95 kg/m³) trägt nur 750 kg.',
    fw: 'Je kleiner die Dichte des Füllgases im Vergleich zur Außenluft, desto größer ist die Tragfähigkeit pro Kubikmeter. Helium hat eine viel kleinere Dichte als heiße Luft und trägt deshalb bei gleichem Volumen ein Vielfaches.',
  }),
  (): Task =>
    coordinateClickTask({
      question:
        'Die Dichte der Luft ändert sich mit der Temperatur. Auf eine Nachkommastelle gerundet gilt: bei 0 °C 1,3 kg/m³; bei 50 °C 1,1 kg/m³; bei 100 °C 0,9 kg/m³; bei 150 °C 0,8 kg/m³. Trage die vier Messpunkte in das Diagramm ein (waagerecht: Temperatur, ein Kästchen = 50 °C; senkrecht: Dichte, ein Kästchen = 0,1 kg/m³).',
      points: [
        { x: 0, y: 13 },
        { x: 1, y: 11 },
        { x: 2, y: 9 },
        { x: 3, y: 8 },
      ],
      x: 0,
      y: 13,
      xRange: [0, 4],
      yRange: [0, 14],
      solution: 'Punkte (0 | 13), (1 | 11), (2 | 9) und (3 | 8)',
      explanation:
        'Die Temperaturen 0, 50, 100 und 150 °C entsprechen den Werten 0, 1, 2 und 3 auf der waagerechten Achse. Die Dichten 1,3; 1,1; 0,9 und 0,8 kg/m³ entsprechen 13, 11, 9 und 8 Kästchen. Die Punkte fallen von links oben nach rechts unten: Je heißer die Luft, desto kleiner ihre Dichte.',
      instruction: 'Tippe die vier Messpunkte im Koordinatensystem an:',
      dedupeKey: pk('b-click-dichte-temperatur'),
      fachwissen: {
        text: 'Im Diagramm der Luftdichte über der Temperatur fallen die Punkte mit steigender Temperatur nach unten. Die Dichte nimmt zunächst schneller und bei hohen Temperaturen langsamer ab, der Zusammenhang ist keine Gerade.',
      },
    }),
  srt({
    key: 'b-sort-landung',
    q: 'Ein Heißluftballon soll nach einer Fahrt sinken. Ordne die Vorgänge in der Reihenfolge, in der sie ablaufen.',
    inOrder: [
      'Der Pilot schaltet den Brenner aus.',
      'Die Luft in der Hülle kühlt ab, und kältere Außenluft strömt unten nach.',
      'Die Dichte der Hüllenluft steigt, und der Unterschied zur Außenluft wird kleiner.',
      'Der Auftrieb wird kleiner als das Gewicht des gesamten Ballons.',
      'Der Ballon sinkt.',
    ],
    why: 'Ohne Brenner kühlt die Hüllenluft durch die Umgebung ab, und durch die offene Öffnung strömt kalte Luft nach. Die Dichte der Innenluft nähert sich der Außenluft, und damit sinkt die Tragfähigkeit. Sobald der Auftrieb kleiner als das Gewicht ist, sinkt der Ballon.',
    fw: 'Die Höhe eines Heißluftballons steuert der Pilot vor allem über die Temperatur der Hüllenluft und über den Ballast. Der Ballon steigt, wenn der Auftrieb größer ist als sein Gewicht, und sinkt im umgekehrten Fall.',
  }),
  cls({
    key: 'b-cls-steigen-sinken',
    q: 'Ein Heißluftballon schwebt in gleichbleibender Höhe. Ordne zu, wie sich der Ballon durch die jeweilige Maßnahme bewegt.',
    slotLabels: ['Der Ballon steigt', 'Der Ballon sinkt'],
    items: [
      'Der Pilot zündet den Brenner für einige Sekunden.',
      'Der Pilot wirft zwei Sandsäcke aus dem Korb.',
      'Die Hüllenluft wird auf 110 °C statt 100 °C erhitzt.',
      'Der Pilot öffnet oben ein Ventil, und heiße Luft entweicht.',
      'Der Brenner bleibt aus, und die Hüllenluft kühlt langsam ab.',
      'Ein zusätzlicher Passagier steigt in den Korb.',
    ],
    correctSlots: [0, 0, 0, 1, 1, 1],
    solution:
      'Steigen: Brenner zünden, Sandsäcke abwerfen, auf 110 °C erhitzen. Sinken: Ventil öffnen, abkühlen lassen, Passagier zusteigen lassen.',
    why: 'Zusätzliches Heizen verringert die Dichte der Hüllenluft, und abgeworfener Ballast verkleinert das Gewicht; in beiden Fällen überwiegt der Auftrieb. Entweichende oder abkühlende Hüllenluft und eine zusätzliche Last verkleinern dagegen den Überschuss des Auftriebs, sodass das Gewicht überwiegt.',
    fw: 'Der Ballon steigt, wenn der Auftrieb größer ist als sein Gewicht, und sinkt im umgekehrten Fall. Der Pilot verändert dazu entweder den Dichteunterschied zwischen Innen- und Außenluft oder die Masse des Ballons.',
  }),
  mc({
    key: 'b-winter-sommer',
    q: 'Ein Ballon wird im Winter und im Sommer jeweils auf dieselbe Temperatur der Hüllenluft (100 °C) geheizt. Im Winter trägt er mehr Last als im Sommer. Wie ist das zu erklären?',
    right:
      'Die kalte Winterluft hat eine größere Dichte, deshalb ist der Dichteunterschied zwischen Außen- und Hüllenluft größer.',
    wrong: [
      'Im Winter hat die Hüllenluft bei gleicher Temperatur eine größere Dichte und trägt deshalb mehr.',
      'Die kalte Außenluft drückt die Hülle von allen Seiten zusammen und hebt sie dadurch an.',
      'Im Winter ist die Gewichtskraft von Korb und Hülle kleiner, weil es kalt ist.',
    ],
    why: 'Bei 0 °C hat Luft die Dichte 1,29 kg/m³, bei 30 °C nur etwa 1,17 kg/m³. Die Hüllenluft hat in beiden Fällen etwa 0,95 kg/m³. Der Unterschied beträgt im Winter etwa 0,34 kg/m³, im Sommer nur etwa 0,22 kg/m³, und je Kubikmeter Hülle lässt sich mehr Last tragen.',
    fw: 'Die Tragfähigkeit eines Ballons ergibt sich aus m = (ρ außen − ρ innen) · V. Die Dichte der Außenluft ist nicht immer gleich, sie ändert sich mit der Temperatur der Umgebung.',
  }),
  ce({
    key: 'b-ce-tragfaehigkeit',
    q: 'Bei einem Heißluftballon wird jeweils nur eine Größe verändert. Ordne jeder Änderung die Wirkung auf die Tragfähigkeit zu.',
    leftTitle: 'Änderung',
    rightTitle: 'Wirkung auf die Tragfähigkeit',
    pairs: [
      ['Die Hüllenluft wird auf 120 °C statt 100 °C geheizt.', 'Die Tragfähigkeit wird größer.'],
      ['Die Außenluft ist 30 °C statt 20 °C warm.', 'Die Tragfähigkeit wird kleiner.'],
      ['Das Hüllenvolumen wird bei gleichen Temperaturen verdoppelt.', 'Die Tragfähigkeit verdoppelt sich.'],
    ],
    why: 'Bei 120 °C hat die Hüllenluft die kleinere Dichte 0,90 kg/m³, und der Unterschied zur Außenluft wächst. Bei wärmerer Außenluft sinkt deren Dichte, und der Unterschied wird kleiner. Die Tragfähigkeit ist proportional zum Volumen: doppeltes Volumen, doppelte Tragfähigkeit.',
    fw: 'Die Tragfähigkeit eines Ballons ergibt sich aus m = (ρ außen − ρ innen) · V. Maßgeblich sind also die Luftdichten innen und außen, die von den jeweiligen Temperaturen abhängen, und das Volumen der Hülle.',
  }),
  (): Task =>
    withFw(
      meterReadTask({
        question:
          'Ein Temperaturfühler misst die Lufttemperatur im oberen Teil der Hülle, während der Brenner die Luft aufheizt. Lies die Temperatur am Thermometer ab.',
        instrument: 'thermometer',
        mode: 'read',
        min: 0,
        max: 120,
        majorStep: 20,
        minorStep: 5,
        unit: '°C',
        value: 85,
        range: 'Messbereich 0 … 120 °C',
        solution: '85 °C',
        explanation:
          'Zwischen zwei Zahlenmarken (Abstand 20 °C) liegen vier Teilstriche, ein Teilstrich steht also für 5 °C. Die Flüssigkeitssäule endet am ersten Teilstrich hinter der 80: 85 °C. Bei dieser Temperatur hat Luft die Dichte von etwa 0,99 kg/m³.',
        dedupeKey: pk('b-meter-huelle-85grad'),
      }),
      'Beim Aufheizen eines Ballons überwacht der Pilot die Temperatur der Hüllenluft. Je höher sie ist, desto kleiner ist die Dichte der Luft in der Hülle und desto größer die Tragfähigkeit.',
    ),
  (): Task =>
    withFw(
      meterReadTask({
        question:
          'Die Luftdichte beträgt bei 20 °C 1,20 kg/m³, bei 60 °C 1,06 kg/m³, bei 100 °C 0,95 kg/m³ und bei 140 °C 0,85 kg/m³. Auf welche Temperatur muss die Hüllenluft erwärmt werden, damit ihre Dichte 0,95 kg/m³ beträgt? Stelle diese Temperatur am Thermometer ein.',
        instrument: 'thermometer',
        mode: 'set',
        min: 0,
        max: 160,
        majorStep: 20,
        minorStep: 5,
        unit: '°C',
        value: 100,
        startValue: 20,
        range: 'Messbereich 0 … 160 °C',
        solution: 'Flüssigkeitssäule bei 100 °C',
        explanation:
          'In der Tabelle steht die Dichte 0,95 kg/m³ in der Spalte für 100 °C. Bei 60 °C ist die Luft mit 1,06 kg/m³ noch zu dicht, bei 140 °C mit 0,85 kg/m³ schon zu dünn. Die Säule gehört also auf 100 °C.',
        dedupeKey: pk('b-meter-set-100grad'),
      }),
      'Aus einer Tabelle von Luftdichten lässt sich zu einer gewünschten Dichte die passende Temperatur ablesen. Mit steigender Temperatur sinkt die Dichte der Luft, und zu einer Dichte gehört genau eine Temperatur.',
    ),
  ms({
    key: 'b-ms-aussagen',
    q: 'Welche Aussagen über heiße Luft in einem Ballon sind richtig?',
    right: [
      'Bei gleichem Druck hat ein Kubikmeter Luft von 100 °C eine kleinere Masse als ein Kubikmeter Luft von 20 °C.',
      'Die Masse der Luft in der offenen Hülle wird beim Aufheizen kleiner.',
      'Für die Tragfähigkeit zählt der Unterschied der Dichten von Außen- und Innenluft.',
    ],
    wrong: [
      'Heiße Luft steigt auf, weil jedes ihrer Teilchen leichter ist als ein Teilchen kalter Luft.',
      'Die Dichte der Luft in der Hülle hängt nur vom Volumen der Hülle ab, nicht von der Temperatur.',
    ],
    why: 'Bei höherer Temperatur sind in einem Kubikmeter Luft weniger Teilchen, und durch die untere Öffnung strömt beim Aufheizen Luft ab. Für den Auftrieb zählt, wie viel leichter die Hüllenluft als die verdrängte Außenluft ist. Die Teilchen selbst werden dabei nicht leichter, und die Dichte hängt eindeutig von der Temperatur ab.',
    fw: 'Beim Steigen eines Ballons kommt es auf die Dichte der Luft an, also auf Masse und Volumen zusammen. Die Dichte der Luft hängt bei gleichem Druck von der Temperatur ab.',
  }),
  mc({
    key: 'b-thermik',
    q: 'Segelflieger kreisen häufig über sonnenerwärmten Äckern, weil die Luft dort aufsteigt. Wie lässt sich dieser Aufwind erklären?',
    right:
      'Die Luft über dem heißen Boden wird erwärmt und weniger dicht; die kältere, dichtere Umgebungsluft drückt sie nach oben.',
    wrong: [
      'Der warme Boden stößt die Luft ab und schleudert sie nach oben.',
      'Die Luft über dem Acker wird beim Erwärmen dichter und steigt deshalb auf.',
      'Warme Luft hat keine Masse mehr und schwebt deshalb von allein nach oben.',
    ],
    why: 'Der Boden erwärmt die Luft unmittelbar über ihm, und ihre Dichte sinkt. Sie erfährt in der kälteren Umgebungsluft Auftrieb, genau wie die Luft in einem Heißluftballon. Dabei bleibt die Masse erhalten: Ein Kubikmeter warme Luft hat nur weniger Masse als ein Kubikmeter kalte Luft.',
    fw: 'Aufsteigende Luftmassen nennt man Thermik; Segelflieger nutzen sie, um ohne Motor an Höhe zu gewinnen. Die Luftdichte hängt bei gleichem Druck von der Temperatur ab.',
  }),
)

// ─── ph-k8-lbw-kaeltemaschine: Wärmefluss und Arbeit ──────────────────────────

const kaeltemaschine: Topic['generate'] = mixedVariants(
  mc({
    key: 'k-sommer-haus',
    q: 'An einem Sommertag sind es im Haus 24 °C und im Garten 32 °C. Warum fließt die Wärme nicht von allein aus dem Haus in den Garten?',
    right:
      'Von allein fließt Wärme nur vom wärmeren zum kälteren Körper, hier also vom Garten ins Haus; für den Transport nach draußen wäre Arbeit nötig, etwa durch eine Klimaanlage.',
    wrong: [
      'Wärme fließt immer zu dem Körper mit der größeren Masse, und der Garten ist größer als das Haus.',
      'Die Hauswände sind Isolatoren, die Wärme grundsätzlich in beide Richtungen sperren.',
      'Die Kälte aus dem Haus strömt von allein nach draußen und kühlt dort den Garten.',
    ],
    why: 'Ohne äußere Hilfe fließt Wärme stets vom Ort mit der höheren Temperatur zum Ort mit der niedrigeren Temperatur. Das Haus ist kälter als der Garten, also fließt Wärme hinein. Um sie von drinnen nach draußen zu befördern, muss eine Maschine wie eine Klimaanlage Arbeit verrichten.',
    fw: 'Den Wärmeaustausch zwischen zwei Orten mit verschiedener Temperatur kann man mit dem Teilchenmodell erklären: Die Teilchen des wärmeren Körpers bewegen sich im Mittel schneller als die des kälteren. Kühlschränke und Klimaanlagen sind Geräte, die Wärme gezielt an einen anderen Ort befördern.',
  }),
  val({
    key: 'k-abwaerme',
    q: 'Ein Kühlschrank entzieht dem Kühlraum in einer Stunde die Wärme 360 kJ. Dabei verrichtet der Kompressor die Arbeit 120 kJ. Wie viel Wärme gibt der Kühlschrank in dieser Stunde an die Küche ab?',
    value: 480,
    unit: 'kJ',
    kind: 'integer',
    why: 'Die abgegebene Wärme ist die entzogene Wärme plus die zugeführte Arbeit: Q ab = Q auf + W = 360 kJ + 120 kJ = 480 kJ. Die Küche erhält also mehr Wärme, als dem Kühlraum entzogen wurde.',
    fw: 'Bei einer Kältemaschine gilt Energieerhaltung: Die abgegebene Wärme ist die Summe aus der aufgenommenen Wärme und der zugeführten Arbeit. Deshalb ist der Kühlschrank an seiner Rückseite wärmer als die Raumluft.',
  }),
  val({
    key: 'k-leistungszahl-waermepumpe',
    q: 'Eine Wärmepumpe nimmt 3,0 kWh elektrische Energie auf und gibt dafür 10,5 kWh Wärme an die Heizung ab. Berechne die Leistungszahl der Wärmepumpe.',
    value: 3.5,
    unit: '',
    kind: 'decimal',
    solution: 'ε = 3,5',
    why: 'Die Leistungszahl ist der Quotient aus abgegebener Heizwärme und aufgewendeter Arbeit: ε = Q / W = 10,5 kWh / 3,0 kWh = 3,5. Aus jeder Kilowattstunde Strom werden also 3,5 Kilowattstunden Heizwärme.',
    fw: 'Die Leistungszahl ε einer Wärmepumpe gibt an, wie viel Heizwärme sie je aufgewendeter Arbeit liefert: ε = Q Heizung / W. Gute Wärmepumpen erreichen Werte zwischen 3 und 5, die Zahl hat keine Einheit.',
  }),
  val({
    key: 'k-umweltwaerme',
    q: 'Eine Erdwärmepumpe gibt an das Haus 9,0 kWh Heizwärme ab und braucht dafür 2,5 kWh elektrische Energie. Wie viel Wärme entzieht sie dabei dem Erdreich?',
    value: 6.5,
    unit: 'kWh',
    kind: 'decimal',
    why: 'Die abgegebene Wärme besteht aus der dem Erdreich entzogenen Wärme und der zugeführten Arbeit: 9,0 kWh = Q Erde + 2,5 kWh. Also gilt Q Erde = 9,0 kWh − 2,5 kWh = 6,5 kWh.',
    fw: 'Eine Wärmepumpe pumpt Wärme aus der Umgebung (Luft, Erdreich, Grundwasser) auf ein höheres Temperaturniveau. Die Heizwärme setzt sich zusammen aus der Umweltwärme und der elektrischen Arbeit, die für das Pumpen aufgewendet wird.',
  }),
  val({
    key: 'k-heizkosten',
    q: 'Ein Haus braucht im Jahr 12 000 kWh Heizwärme. Sie wird von einer Wärmepumpe mit der Leistungszahl 4,0 geliefert. Eine Kilowattstunde Strom kostet 0,30 €. Wie hoch sind die jährlichen Stromkosten der Wärmepumpe in Euro?',
    value: 900,
    unit: '€',
    kind: 'integer',
    why: 'Aus ε = Q / W folgt W = Q / ε = 12 000 kWh / 4,0 = 3000 kWh. Die Kosten betragen 3000 kWh · 0,30 € = 900 €. Eine Elektroheizung (ε = 1) bräuchte 12 000 kWh Strom und würde 3600 € kosten.',
    fw: 'Die elektrische Arbeit einer Wärmepumpe ist um den Faktor der Leistungszahl kleiner als die gelieferte Heizwärme: W = Q / ε. Deshalb sind die Heizkosten bei großer Leistungszahl entsprechend kleiner als bei einer elektrischen Direktheizung.',
  }),
  mc({
    key: 'k-zahl-groesser-eins',
    q: 'Eine Wärmepumpe hat die Leistungszahl 4. Ein Schüler behauptet: „Das verstößt gegen die Energieerhaltung, denn es kommt mehr Wärme heraus, als Strom hineingeht.“ Was ist richtig?',
    right:
      'Es gibt keinen Widerspruch: Zusätzlich zur elektrischen Arbeit wird Wärme aus der Umgebung aufgenommen, und die abgegebene Heizwärme ist die Summe aus beiden.',
    wrong: [
      'Der Schüler hat recht, denn die Leistungszahl einer Wärmepumpe kann höchstens 1 betragen.',
      'Die Wärmepumpe erzeugt aus der elektrischen Arbeit durch Reibung die vierfache Energie.',
      'Die Energieerhaltung gilt nur für elektrische Energie, aber nicht für Wärme.',
    ],
    why: 'Bei ε = 4 stammt ein Viertel der Heizwärme aus der elektrischen Arbeit und drei Viertel aus der Umgebung. Die Energiebilanz stimmt: Q Heizung = Q Umwelt + W. Es wird keine Energie erzeugt, sondern Wärme von einem kalten Ort an einen warmen transportiert.',
    fw: 'Die Leistungszahl einer Wärmepumpe ist der Quotient aus abgegebener Heizwärme und aufgewendeter Arbeit, ε = Q / W. Für jede Maschine gilt die Energieerhaltung: Alle zugeführten Energien tauchen in den abgegebenen Energien wieder auf.',
  }),
  srt({
    key: 'k-sort-kreislauf',
    q: 'In einem Kühlschrank durchläuft das Kältemittel einen Kreislauf. Ordne die Vorgänge in der Reihenfolge, in der sie ablaufen. Beginne im Kühlfach.',
    inOrder: [
      'Im Verdampfer verdampft das kalte Kältemittel und nimmt dabei Wärme aus dem Kühlfach auf.',
      'Der Verdichter presst den Dampf zusammen, sodass Druck und Temperatur steigen.',
      'Im Verflüssiger an der Rückwand kondensiert der heiße Dampf und gibt Wärme an die Küche ab.',
      'Im Drosselventil sinkt der Druck, und das flüssige Kältemittel wird sehr kalt.',
    ],
    why: 'Das Kältemittel verdampft bei niedrigem Druck und niedriger Temperatur und nimmt dabei Wärme auf. Der Verdichter erhöht Druck und Temperatur über die Raumtemperatur. Dann kann der Dampf in der Rückwand Wärme an die Küche abgeben und kondensieren. Das Drosselventil senkt Druck und Temperatur wieder, und der Kreislauf beginnt von vorn.',
    fw: 'Eine Kältemaschine nutzt, dass ein Stoff beim Verdampfen Wärme aufnimmt und beim Kondensieren abgibt. Der Verdichter, der elektrische Arbeit aufnimmt, sorgt dafür, dass das Kältemittel zum Abgeben der Wärme heißer ist als die Umgebung.',
  }),
  cls({
    key: 'k-cls-aufnahme-abgabe',
    q: 'Bei Kältemaschinen und Wärmepumpen nehmen manche Teile Wärme auf, andere geben sie ab. Ordne zu.',
    slotLabels: ['nimmt Wärme auf', 'gibt Wärme ab'],
    items: [
      'Verdampfer im Kühlfach',
      'Rippen an der Rückwand eines Kühlschranks',
      'Erdsonde einer Erdwärmepumpe im Winter',
      'Fußbodenheizung eines Hauses mit Wärmepumpe',
      'Innengerät einer Klimaanlage im Sommer',
      'Außengerät einer Klimaanlage im Sommer',
    ],
    correctSlots: [0, 1, 0, 1, 0, 1],
    solution:
      'Wärme aufnehmen: Verdampfer, Erdsonde, Innengerät der Klimaanlage. Wärme abgeben: Rückwand-Rippen, Fußbodenheizung, Außengerät der Klimaanlage.',
    why: 'Kältemaschinen entziehen dem Raum, der kühl werden soll, Wärme: dem Kühlfach, dem Erdreich, dem Wohnraum im Sommer. Die Wärme geben sie an den Ort ab, der wärmer ist oder sein darf: Küche, Heizungswasser, Außenluft.',
    fw: 'Jede Kältemaschine und jede Wärmepumpe besitzt eine Seite, an der Wärme aufgenommen wird, und eine Seite, an der Wärme abgegeben wird. Ob das Gerät kühlt oder heizt, hängt nur davon ab, welche der beiden Seiten man nutzen möchte.',
  }),
  pm({
    key: 'k-pm-geraete',
    q: 'Ordne jedem Gerät den Wärmetransport zu.',
    hint: 'Tippe links ein Gerät, dann rechts den passenden Wärmetransport.',
    pairs: [
      ['Kühlschrank', 'Wärme aus dem Kühlfach in die Küche'],
      ['Luft-Wärmepumpe im Winter', 'Wärme aus der Außenluft in das Heizungswasser'],
      ['Klimaanlage im Sommer', 'Wärme aus dem Wohnraum in die Außenluft'],
      ['Erdwärmepumpe', 'Wärme aus dem Erdreich in das Heizungswasser'],
    ],
    why: 'Der Kühlschrank kühlt das Kühlfach und erwärmt dabei die Küche. Die Luft-Wärmepumpe heizt mit Wärme, die sie selbst der kalten Winterluft entzieht. Die Klimaanlage befördert Wärme aus dem Zimmer nach draußen, die Erdwärmepumpe nutzt die über das Jahr ziemlich gleichmäßige Temperatur im Erdreich.',
    fw: 'Alle diese Geräte arbeiten nach demselben Prinzip: Sie nehmen an einer kalten Stelle Wärme auf und geben sie an einer wärmeren Stelle ab. Nur Ort und Zweck unterscheiden sich, benötigt wird immer elektrische Arbeit.',
  }),
  mc({
    key: 'k-offene-tuer',
    q: 'Ein Kühlschrank steht in einem kleinen, fest verschlossenen Zimmer. Seine Tür bleibt lange offen, der Kompressor läuft ununterbrochen. Wie ändert sich die Lufttemperatur im Zimmer?',
    right:
      'Sie steigt, denn der Kühlschrank gibt an der Rückwand mehr Wärme ab, als er dem Kühlfach entzieht; der Unterschied ist die elektrische Arbeit.',
    wrong: [
      'Sie sinkt, weil der Kühlschrank ständig Wärme entzieht und kalte Luft in den Raum bringt.',
      'Sie bleibt gleich, weil der Kühlschrank die Wärme nur innerhalb des Zimmers umverteilt.',
      'Sie sinkt zunächst und bleibt dann gleich, weil sich Entzug und Abgabe ausgleichen.',
    ],
    why: 'Das Zimmer ist abgeschlossen, also bleibt alle abgegebene Wärme im Raum. Nach der Energiebilanz gilt Q ab = Q auf + W. Durch die elektrische Arbeit W erhält das Zimmer insgesamt mehr Wärme, als es verliert, und wird wärmer.',
    fw: 'Für einen Kühlschrank gilt die Energieerhaltung: Die aufgenommene Wärme und die zugeführte elektrische Arbeit tauchen als abgegebene Wärme wieder auf. Ein fest verschlossenes Zimmer tauscht mit seiner Umgebung keine Wärme aus.',
  }),
  val({
    key: 'k-leistungszahl-kuehlkammer',
    q: 'Eine Kühlanlage entzieht einer Kühlkammer die Wärme 500 kJ und benötigt dafür die Arbeit 200 kJ. Berechne das Verhältnis von entzogener Wärme zu aufgewendeter Arbeit (Leistungszahl der Kältemaschine).',
    value: 2.5,
    unit: '',
    kind: 'decimal',
    solution: 'ε = 2,5',
    why: 'Die Leistungszahl der Kältemaschine ist der Quotient aus entzogener Wärme und Arbeit: ε = Q / W = 500 kJ / 200 kJ = 2,5. An die Umgebung gibt die Anlage dabei 500 kJ + 200 kJ = 700 kJ ab.',
    fw: 'Bei einer Kältemaschine ist der Nutzen die entzogene Wärme, bei einer Wärmepumpe die abgegebene Wärme. In beiden Fällen ist die Leistungszahl der Quotient aus Nutzen und aufgewendeter Arbeit.',
  }),
  (): Task =>
    barChartTask({
      question:
        'Eine Wärmepumpe läuft zwei Stunden lang mit der elektrischen Leistung 1,5 kW. Ihre Leistungszahl beträgt 3,0. Stelle die in diesen zwei Stunden umgesetzten Energien im Säulendiagramm dar.',
      categories: ['Heizwärme', 'Arbeit', 'Umweltwärme'],
      data: [9, 3, 6],
      yMax: 10,
      step: 1,
      yLabel: 'Energie in kWh',
      solution: 'Heizwärme 9 kWh, Arbeit 3 kWh, Umweltwärme 6 kWh',
      explanation:
        'Die Arbeit beträgt W = P · t = 1,5 kW · 2 h = 3 kWh. Mit ε = 3,0 ist die Heizwärme Q = ε · W = 9 kWh. Die Umweltwärme ist der Rest: 9 kWh − 3 kWh = 6 kWh.',
      dedupeKey: pk('k-bar-energiebilanz'),
    }),
  (): Task =>
    withFw(
      meterReadTask({
        question:
          'Im Kühlfach eines Kühlschranks hängt ein Thermometer. Lies die Temperatur ab.',
        instrument: 'thermometer',
        mode: 'read',
        min: 0,
        max: 20,
        majorStep: 5,
        minorStep: 1,
        unit: '°C',
        value: 7,
        range: 'Messbereich 0 … 20 °C',
        solution: '7 °C',
        explanation:
          'Zwischen zwei Zahlenmarken (Abstand 5 °C) liegen fünf Teilstriche, ein Teilstrich steht also für 1 °C. Die Flüssigkeitssäule endet am zweiten Teilstrich hinter der 5: 7 °C. Das ist die übliche Temperatur im Kühlfach.',
        dedupeKey: pk('k-meter-kuehlfach-7grad'),
      }),
      'Im Kühlfach hält die Kältemaschine die Temperatur deutlich unter der Raumtemperatur, indem sie die Wärme, die durch Wände und beim Öffnen der Tür hereinkommt, wieder nach außen pumpt. Die Temperatur liest man an der Skala ab, indem man die Teilstriche ab der nächsten Zahlenmarke zählt.',
    ),
  mc({
    key: 'k-fussbodenheizung',
    q: 'Zwei Häuser werden mit gleichen Wärmepumpen geheizt. Haus A hat eine Fußbodenheizung mit 35 °C warmem Heizwasser, Haus B Heizkörper mit 60 °C warmem Heizwasser. Außen sind es bei beiden 0 °C. Welches Haus braucht für dieselbe Heizwärme weniger elektrische Arbeit, und warum?',
    right:
      'Haus A, denn die Wärme muss nur um einen kleineren Temperaturunterschied nach oben gepumpt werden.',
    wrong: [
      'Haus B, weil bei höheren Temperaturen mehr Wärme fließt und die Pumpe weniger leisten muss.',
      'Beide gleich, weil die Leistungszahl nur von der Bauart der Pumpe abhängt.',
      'Haus B, weil heißes Wasser schneller durch die Rohre strömt.',
    ],
    why: 'Je größer der Temperaturunterschied zwischen Wärmequelle und Heizung ist, desto mehr Arbeit braucht man zum Pumpen der Wärme. Haus A pumpt von 0 °C auf 35 °C, Haus B von 0 °C auf 60 °C. Deshalb hat Haus A die größere Leistungszahl und braucht weniger Strom.',
    fw: 'Eine Wärmepumpe befördert Wärme von der Temperatur der Wärmequelle (hier die Außenluft) auf die Temperatur des Heizwassers. Wie viel Arbeit sie dafür je Kilowattstunde Heizwärme braucht, hängt von diesen beiden Temperaturen ab.',
  }),
  ms({
    key: 'k-ms-aussagen',
    q: 'Welche Aussagen über Kältemaschinen und Wärmepumpen sind richtig?',
    right: [
      'Ein Kühlschrank gibt an die Küche mehr Wärme ab, als er dem Kühlfach entzieht.',
      'Ohne zugeführte Arbeit fließt keine Wärme vom Kalten zum Warmen.',
      'Die Leistungszahl einer Wärmepumpe ist größer als 1.',
    ],
    wrong: [
      'Ein Kühlschrank vernichtet die Wärme aus dem Kühlfach.',
      'Die Leistungszahl gibt an, wie viel Prozent der Energie verloren gehen.',
    ],
    why: 'Die abgegebene Wärme ist die entzogene Wärme plus die elektrische Arbeit. Von allein fließt Wärme nur vom Warmen zum Kalten, für den umgekehrten Weg braucht man Arbeit. Weil auch Umweltwärme genutzt wird, ist die Leistungszahl größer als 1. Energie wird nie vernichtet, und ε ist keine Verlustangabe.',
    fw: 'Kältemaschinen und Wärmepumpen arbeiten mit elektrischer Energie und transportieren Wärme zwischen zwei Orten verschiedener Temperatur. Auch für sie gilt die Energieerhaltung.',
  }),
)

// ─── ph-k8-lbw-sensor: Sensoren ────────────────────────────────────────────────

const sensor: Topic['generate'] = mixedVariants(
  val({
    key: 's-ldr-dunkel',
    q: 'Ein Dämmerungsschalter besteht aus einem Festwiderstand (10 kΩ) und einem Fotowiderstand, die in Reihe an 5,0 V liegen. Nachts hat der Fotowiderstand 40 kΩ. Berechne die Spannung am Festwiderstand.',
    value: 1,
    unit: 'V',
    kind: 'decimal',
    solution: '1,0 V',
    why: 'In der Reihenschaltung verhalten sich die Teilspannungen wie die Widerstände. Der Gesamtwiderstand beträgt 10 kΩ + 40 kΩ = 50 kΩ, der Festwiderstand erhält also den Anteil 10/50 der Gesamtspannung: U = 5,0 V · 10/50 = 1,0 V. Die restlichen 4,0 V liegen am Fotowiderstand.',
    fw: 'Zwei in Reihe geschaltete Widerstände teilen die Spannung im Verhältnis ihrer Widerstände (Spannungsteiler): Der größere Widerstand erhält die größere Teilspannung. Ein Sensor mit veränderlichem Widerstand macht daraus eine Spannung, die man messen kann.',
  }),
  mc({
    key: 's-daemmerung-spannung',
    q: 'Ein Fotowiderstand (LDR) wird in Reihe mit einem Festwiderstand an eine Batterie angeschlossen. Sein Widerstand ist im Hellen klein und im Dunkeln groß. Wie ändert sich die Spannung am Fotowiderstand, wenn es dunkel wird?',
    right:
      'Sie steigt, weil der Widerstand des Fotowiderstands zunimmt und er damit einen größeren Teil der Gesamtspannung erhält.',
    wrong: [
      'Sie sinkt, weil mit weniger Licht auch weniger Spannung zur Verfügung steht.',
      'Sie bleibt gleich, weil die Batterie die Spannung vorgibt.',
      'Sie steigt, weil der Widerstand des Fotowiderstands im Dunkeln abnimmt.',
    ],
    why: 'Die Batterie liefert eine feste Gesamtspannung, die sich auf beide Widerstände verteilt. Wird der Fotowiderstand im Dunkeln größer, so wächst sein Anteil, und am Festwiderstand bleibt weniger Spannung übrig. Mit der Teilspannung lässt sich zum Beispiel eine Lampe einschalten.',
    fw: 'Beim Fotowiderstand (LDR) sinkt der Widerstand, wenn Licht auf ihn fällt. In einer Reihenschaltung teilt sich die Gesamtspannung nach dem Verhältnis der Widerstände auf, und ein Dämmerungsschalter wertet eine solche Teilspannung aus.',
  }),
  val({
    key: 's-metallsensor-vorwaerts',
    q: 'Ein Metall-Temperatursensor hat bei 0 °C den Widerstand 100 Ω und bei 100 °C den Widerstand 140 Ω. Zwischen diesen Werten nimmt der Widerstand gleichmäßig zu. Berechne den Widerstand bei 35 °C.',
    value: 114,
    unit: 'Ω',
    kind: 'integer',
    why: 'Von 0 °C bis 100 °C steigt der Widerstand um 40 Ω, also um 0,40 Ω je Grad Celsius. Bei 35 °C gilt R = 100 Ω + 35 · 0,40 Ω = 100 Ω + 14 Ω = 114 Ω.',
    fw: 'Der Widerstand eines Metalls wächst mit der Temperatur annähernd gleichmäßig. Deshalb eignen sich Platin- oder Nickeldrähte als Temperatursensoren, aus deren Widerstand sich die Temperatur berechnen lässt.',
  }),
  (): Task => ({
    ...numberLineTask({
      question:
        'Ein Temperatursensor hat bei 0 °C den Widerstand 500 Ω; je Grad Celsius steigt sein Widerstand um 2,0 Ω. Ein Messgerät zeigt 620 Ω an. Markiere die zugehörige Temperatur auf der Zahlengeraden.',
      min: 0,
      max: 100,
      step: 5,
      decimals: 0,
      labelStep: 10,
      value: 60,
      eps: 2.5,
      solution: '60 °C',
      explanation:
        'Der Widerstand liegt um 620 Ω − 500 Ω = 120 Ω über dem Wert bei 0 °C. Je Grad kommen 2,0 Ω hinzu, also beträgt die Temperatur 120 Ω : 2,0 Ω/°C = 60 °C.',
    }),
    dedupeKey: pk('s-zahlengerade-rueckwaerts'),
    fachwissen: {
      text: 'Aus der Kennlinie eines Sensors kann man umgekehrt aus dem gemessenen Widerstand die Temperatur bestimmen. Man zieht den Widerstand bei 0 °C ab und teilt durch die Widerstandszunahme je Grad.',
    },
  }),
  (): Task => ({
    ...coordinateDrawTask({
      question:
        'Ein Metall-Temperatursensor hat bei 0 °C den Widerstand 100 Ω und bei 100 °C den Widerstand 140 Ω; dazwischen steigt der Widerstand gleichmäßig. Zeichne die Kennlinie im R-T-Diagramm (Temperatur waagerecht, ein Kästchen = 10 °C; Widerstand senkrecht, ein Kästchen = 10 Ω).',
      solutionScene: lineScene(0, 10, 10, 14, 10, 15, 'sensor-kennlinie'),
      solution: 'Gerade durch die Punkte (0 | 10) und (10 | 14)',
      explanation:
        'Bei 0 °C sind es 100 Ω, also 10 Kästchen hoch, bei 100 °C sind es 140 Ω, also 14 Kästchen. Die Kennlinie ist die Gerade durch (0 | 10) und (10 | 14). Sie steigt, weil der Widerstand mit der Temperatur zunimmt.',
      allowedTools: ['select', 'line', 'delete'],
      instruction: 'Wähle das Werkzeug „Gerade“ und setze zwei Punkte auf der gesuchten Linie.',
    }),
    dedupeKey: pk('s-draw-kennlinie-metall'),
    fachwissen: {
      text: 'Die Kennlinie eines Sensors zeigt, welcher Messwert zu welcher Größe gehört. Ist sie eine Gerade, so ist die Umrechnung besonders einfach, denn die Steigung gibt die Änderung je Grad an.',
    },
  }),
  (): Task =>
    withFw(
      meterReadTask({
        question:
          'Ein Lichtsensor mit Spannungsteiler liefert seine Messspannung an ein Voltmeter. Lies die Spannung ab.',
        instrument: 'voltmeter',
        mode: 'read',
        min: 0,
        max: 5,
        majorStep: 1,
        minorStep: 0.2,
        unit: 'V',
        value: 3.6,
        range: 'Messbereich 0 … 5 V',
        solution: '3,6 V',
        explanation:
          'Zwischen zwei Zahlenmarken (Abstand 1 V) liegen fünf Teilstriche, ein Teilstrich steht also für 0,2 V. Der Zeiger steht am dritten Teilstrich hinter der 3: 3,6 V.',
        dedupeKey: pk('s-meter-lichtsensor-3komma6v'),
      }),
      'Ein Sensor liefert als Messwert oft eine Spannung, die man mit einem Voltmeter erfassen kann. Aus dem abgelesenen Wert und der Kennlinie des Sensors ergibt sich dann die gesuchte Größe, etwa die Helligkeit.',
    ),
  (): Task =>
    withFw(
      meterReadTask({
        question:
          'Ein Drucksensor liefert 0,50 V bei dem Überdruck 0 bar und 4,50 V bei 4,0 bar; dazwischen steigt die Spannung gleichmäßig mit dem Druck. Der Überdruck in einem Autoreifen beträgt 1,9 bar (zu wenig). Berechne die Spannung des Sensors und stelle sie am Voltmeter ein.',
        instrument: 'voltmeter',
        mode: 'set',
        min: 0,
        max: 5,
        majorStep: 1,
        minorStep: 0.2,
        unit: 'V',
        value: 2.4,
        range: 'Messbereich 0 … 5 V',
        solution: 'Zeiger bei 2,4 V',
        explanation:
          'Von 0 bar bis 4,0 bar steigt die Spannung um 4,00 V, also um 1,00 V je bar. Bei 1,9 bar kommen 1,9 V zu den 0,50 V bei 0 bar hinzu: U = 0,50 V + 1,9 V = 2,4 V. Der Wert liegt zwischen den Zahlenmarken 2 und 3, am zweiten Teilstrich hinter der 2.',
        dedupeKey: pk('s-meter-set-drucksensor'),
      }),
      'Bei einem Sensor mit linearer Kennlinie gehört zu jedem Messwert genau eine Spannung. Aus zwei bekannten Wertepaaren lässt sich berechnen, wie stark die Spannung je Einheit der Messgröße zunimmt.',
    ),
  (): Task =>
    withFw(
      circuitBuildTask({
        question:
          'Baue die Messschaltung für einen Lichtsensor, der hier durch den Widerstand RS ersetzt wird: Schalter S1, der Festwiderstand R1 und RS liegen hintereinander an der Batterie, das Voltmeter V misst die Spannung am Sensor RS.',
        cols: 5,
        rows: 3,
        stock: [
          { kind: 'battery', id: 'B' },
          { kind: 'switch', id: 'S1', label: 'S1' },
          { kind: 'resistor', id: 'R1', label: 'R1' },
          { kind: 'resistor', id: 'RS', label: 'RS' },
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
          { type: 'closedLoop', through: ['S1', 'R1', 'RS'] },
          { type: 'series', a: 'R1', b: 'RS' },
          { type: 'series', a: 'S1', b: 'RS' },
          { type: 'parallel', a: 'V1', b: 'RS' },
        ],
        reference: [
          { id: 'c1', col: 0, row: 0, rot: 1 },
          { id: 'R1', col: 1, row: 0 },
          { id: 't1', col: 2, row: 0 },
          { id: 'RS', col: 3, row: 0 },
          { id: 'c3', col: 4, row: 0, rot: 2 },
          { id: 'w4', col: 4, row: 1, rot: 1 },
          { id: 'c4', col: 4, row: 2, rot: 3 },
          { id: 'w3', col: 3, row: 2 },
          { id: 't2', col: 2, row: 2, rot: 2 },
          { id: 'S1', col: 1, row: 2, on: true },
          { id: 'c2', col: 0, row: 2 },
          { id: 'B', col: 0, row: 1, rot: 1 },
          { id: 'V1', col: 2, row: 1, rot: 1 },
        ],
        solution:
          'Batterie, Schalter S1, R1 und RS liegen hintereinander in einem Kreis; das Voltmeter ist mit beiden Anschlüssen an RS angeschlossen.',
        explanation:
          'S1, R1 und RS liegen im selben Stromweg, der Strom ist durch alle gleich groß, und die Batteriespannung teilt sich auf R1 und RS auf. Das Voltmeter wird parallel zu RS angeschlossen, damit es nur die Teilspannung am Sensor anzeigt. Ändert sich der Widerstand von RS, so ändert sich diese Spannung.',
        dedupeKey: pk('s-bau-spannungsteiler-sensor'),
      }),
      'Ein Sensor mit veränderlichem Widerstand wird häufig in Reihe mit einem Festwiderstand geschaltet. Seine Teilspannung hängt dann von der Messgröße ab und kann mit einem Voltmeter erfasst werden.',
    ),
  val({
    key: 's-drucksensor-reifen',
    q: 'Ein Drucksensor liefert 0,50 V bei dem Überdruck 0 bar und 4,50 V bei 4,0 bar; dazwischen steigt die Spannung gleichmäßig mit dem Druck. Das Messgerät zeigt 2,80 V an. Wie groß ist der Überdruck in bar?',
    value: 2.3,
    unit: 'bar',
    kind: 'decimal',
    why: 'Von 0 bar bis 4,0 bar steigt die Spannung um 4,00 V, also um 1,00 V je bar. Die Spannung liegt 2,80 V − 0,50 V = 2,30 V über dem Wert bei 0 bar. Also beträgt der Überdruck 2,30 V : 1,00 V/bar = 2,3 bar.',
    fw: 'Drucksensoren wandeln den Druck in eine Spannung um, die annähernd proportional zum Druck wächst. Mit zwei bekannten Wertepaaren lässt sich daraus jeder Druck im Messbereich berechnen.',
  }),
  mc({
    key: 's-drucksensor-prinzip',
    q: 'Ein einfacher Drucksensor besteht aus einer dünnen Membran, auf die ein Draht (Dehnungsmessstreifen) geklebt ist. Wie entsteht daraus ein elektrisches Messsignal?',
    right:
      'Der Druck verformt die Membran, dabei wird der Draht gedehnt und dünner, sein Widerstand ändert sich, und daraus lässt sich eine Spannung gewinnen.',
    wrong: [
      'Der Druck lädt die Membran elektrisch auf, und ein Zeiger zeigt die Ladung an.',
      'Der Druck erwärmt die Membran, und ein Thermometer misst die Wärme.',
      'Der Druck schiebt Elektronen aus dem Gehäuse, das dadurch zur Spannungsquelle wird.',
    ],
    why: 'Ein stärker gebogener Draht wird länger und hat einen kleineren Querschnitt. Nach dem Widerstandsgesetz R = ρ · l / A wächst dadurch sein Widerstand. In einem Spannungsteiler wird diese Änderung zu einer Spannung, die vom Druck abhängt.',
    fw: 'Der Widerstand eines Drahtes hängt von seinem Material, seiner Länge und seinem Querschnitt ab, R = ρ · l / A. Ein Dehnungsmessstreifen ist ein sehr dünner Draht in Schlangenlinien, der auf einen Körper geklebt wird; viele Drucksensoren und Waagen nutzen ihn.',
  }),
  pm({
    key: 's-pm-anwendungen',
    q: 'Ordne jeder Anwendung die elektrisch gemessene Größe samt Sensor zu.',
    hint: 'Tippe links eine Anwendung, dann rechts die passende Größe mit Sensor.',
    pairs: [
      ['Dämmerungsschalter an der Straßenlaterne', 'Helligkeit mit Fotowiderstand'],
      ['Reifendruckkontrolle im Auto', 'Druck mit Membran-Drucksensor'],
      ['Digitales Fieberthermometer', 'Temperatur mit NTC-Sensor'],
      ['Personenwaage mit Dehnungsmessstreifen', 'Gewichtskraft über die Verformung eines Metallkörpers'],
    ],
    why: 'Eine Laterne schaltet sich ein, wenn der Fotowiderstand die Dunkelheit meldet. Die Reifendruckkontrolle wertet die Spannung eines Drucksensors aus. Das Fieberthermometer misst die Temperatur über den Widerstand eines NTC, und die Waage erfasst die Verformung eines Metallkörpers, auf den Dehnungsmessstreifen geklebt sind.',
    fw: 'Sensoren machen nichtelektrische Größen wie Helligkeit, Druck, Temperatur oder Kraft elektrisch messbar. Dazu nutzt man Bauteile, deren Widerstand oder Spannung sich mit der Messgröße ändert.',
  }),
  srt({
    key: 's-sort-reifenwarnung',
    q: 'Eine Reifendruckkontrolle meldet zu geringen Reifendruck. Ordne die Vorgänge in der Reihenfolge, in der sie ablaufen.',
    inOrder: [
      'Der Reifendruck sinkt, weil Luft entweicht.',
      'Die Membran des Drucksensors wird weniger stark verformt.',
      'Der Widerstand des Dehnungsmessstreifens ändert sich.',
      'Die Messspannung des Sensors ändert sich.',
      'Das Steuergerät erkennt, dass die Spannung unter dem Grenzwert liegt, und schaltet die Warnlampe ein.',
    ],
    why: 'Am Anfang steht die nichtelektrische Größe, der Reifendruck. Seine Änderung verformt die Membran weniger, was den Widerstand des aufgeklebten Drahtes verändert. Im Spannungsteiler wird daraus eine Spannung, die das Steuergerät mit einem Grenzwert vergleicht und bei Unterschreiten die Lampe einschaltet.',
    fw: 'Sensorschaltungen übersetzen eine nichtelektrische Messgröße in ein elektrisches Signal, das ein Steuergerät auswertet. Eine Warnlampe zeigt dann an, dass ein Grenzwert über- oder unterschritten ist.',
  }),
  ms({
    key: 's-ms-vorteile',
    q: 'Welche Vorteile hat es, eine nichtelektrische Größe wie Temperatur oder Druck elektrisch zu messen?',
    right: [
      'Die Messwerte lassen sich mit einem Computer speichern und auswerten.',
      'Das Anzeigegerät kann weit vom Messort entfernt stehen, es genügen elektrische Leitungen.',
      'Auch sehr schnelle Änderungen lassen sich aufzeichnen.',
    ],
    wrong: [
      'Elektrische Messungen sind grundsätzlich genauer als jede andere Messung.',
      'Der Sensor muss nicht geeicht werden, weil die Spannung die Größe direkt angibt.',
    ],
    why: 'Elektrische Signale können über Leitungen weitergegeben, aufgezeichnet und ausgewertet werden, auch wenn sie sich schnell ändern. Ob die Messung genau ist, hängt aber von der Qualität des Sensors ab. Und jeder Sensor braucht eine Kennlinie oder Eichung, die den Zusammenhang zwischen Spannung und Messgröße festlegt.',
    fw: 'Elektrische Sensoren erlauben automatische Messungen und Steuerungen. Wie gut und wie genau eine Messung ist, hängt vom Sensor, von der Auswertung und von der Verarbeitung des Messwerts ab.',
  }),
  val({
    key: 's-spannung-temperatur',
    q: 'Ein Temperatursensor liefert die Spannung 10 mV je 1 °C (0 mV bei 0 °C). Ein Voltmeter zeigt 240 mV an. Welche Temperatur wird gemessen?',
    value: 24,
    unit: '°C',
    kind: 'integer',
    why: 'Je Grad Celsius liefert der Sensor 10 mV. Damit gilt T = 240 mV : 10 mV/°C = 24 °C. Das ist eine übliche Raumtemperatur.',
    fw: 'Bei einem Sensor mit linearer Kennlinie ist die Spannung proportional zur Messgröße. Man rechnet die Spannung mit dem Umrechnungsfaktor des Sensors, hier 10 mV je °C, in die Temperatur um.',
  }),
  (): Task =>
    withFw(
      meterReadTask({
        question:
          'Zum Eichen eines Temperatursensors steht ein Referenzthermometer in einem Wasserbad neben dem Sensor. Lies die Temperatur am Referenzthermometer ab.',
        instrument: 'thermometer',
        mode: 'read',
        min: 0,
        max: 60,
        majorStep: 10,
        minorStep: 2,
        unit: '°C',
        value: 38,
        range: 'Messbereich 0 … 60 °C',
        solution: '38 °C',
        explanation:
          'Zwischen zwei Zahlenmarken (Abstand 10 °C) liegen fünf Teilstriche, ein Teilstrich steht also für 2 °C. Die Flüssigkeitssäule endet am vierten Teilstrich hinter der 30: 38 °C. Zu diesem Wert wird dann die Messspannung des Sensors notiert.',
        dedupeKey: pk('s-meter-referenz-38grad'),
      }),
      'Beim Eichen eines Sensors vergleicht man seinen elektrischen Messwert mit dem Wert eines Referenzgeräts. Aus mehreren solchen Wertepaaren erhält man die Kennlinie, mit der sich später unbekannte Werte bestimmen lassen.',
    ),
)

/**
 * Szenario-Gruppen: Aufgaben derselben Gruppe teilen eine Content-Identität (contentIds), damit
 * höchstens eine davon in einer Runde vorkommt (Regel 0c, uniqueRound.taskContentIds). Die
 * dedupeKeys bleiben verschieden. Jedes Thema behält danach mindestens 10 eindeutige Slots.
 */
const SCENARIO_GROUPS: Record<string, string> = {
  // ballondichte
  [pk('b-tragfaehigkeit')]: 'k8lbw-szenario-ballon-tragfaehigkeit',
  [pk('b-huellenvolumen')]: 'k8lbw-szenario-ballon-tragfaehigkeit',
  [pk('b-helium-vergleich')]: 'k8lbw-szenario-ballon-tragfaehigkeit',
  [pk('b-teilchenmodell')]: 'k8lbw-szenario-heisse-luft-teilchen',
  [pk('b-ms-aussagen')]: 'k8lbw-szenario-heisse-luft-teilchen',
  [pk('b-sort-landung')]: 'k8lbw-szenario-ballon-steigen-sinken',
  [pk('b-cls-steigen-sinken')]: 'k8lbw-szenario-ballon-steigen-sinken',
  // kaeltemaschine
  [pk('k-zahl-groesser-eins')]: 'k8lbw-szenario-leistungszahl-energiebilanz',
  [pk('k-ms-aussagen')]: 'k8lbw-szenario-leistungszahl-energiebilanz',
  [pk('k-cls-aufnahme-abgabe')]: 'k8lbw-szenario-geraete-waermerichtung',
  [pk('k-pm-geraete')]: 'k8lbw-szenario-geraete-waermerichtung',
  [pk('k-umweltwaerme')]: 'k8lbw-szenario-waermepumpe-umweltwaerme',
  [pk('k-bar-energiebilanz')]: 'k8lbw-szenario-waermepumpe-umweltwaerme',
  // sensor
  [pk('s-ldr-dunkel')]: 'k8lbw-szenario-daemmerungsschalter',
  [pk('s-daemmerung-spannung')]: 'k8lbw-szenario-daemmerungsschalter',
  [pk('s-metallsensor-vorwaerts')]: 'k8lbw-szenario-metallsensor-100-140',
  [pk('s-draw-kennlinie-metall')]: 'k8lbw-szenario-metallsensor-100-140',
  [pk('s-drucksensor-prinzip')]: 'k8lbw-szenario-drucksensor-kette',
  [pk('s-sort-reifenwarnung')]: 'k8lbw-szenario-drucksensor-kette',
  [pk('s-drucksensor-reifen')]: 'k8lbw-szenario-drucksensor-kennlinie',
  [pk('s-meter-set-drucksensor')]: 'k8lbw-szenario-drucksensor-kennlinie',
}

const withScenarioGroups =
  (gen: Topic['generate']): Topic['generate'] =>
  (rng) => {
    const task = gen(rng)
    const group = task.dedupeKey ? SCENARIO_GROUPS[task.dedupeKey] : undefined
    return group ? { ...task, contentIds: [...(task.contentIds ?? []), group] } : task
  }

export const PHYSIK_K8_LBW_NEU_GENERATORS: Record<string, Topic['generate']> = {
  'ph-k8-lbw-ballondichte': withScenarioGroups(ballondichte),
  'ph-k8-lbw-kaeltemaschine': withScenarioGroups(kaeltemaschine),
  'ph-k8-lbw-sensor': withScenarioGroups(sensor),
}
