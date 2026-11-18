/**
 * Physik Gymnasium Sachsen, Klasse 7, Lernbereich 2: Stromstärke und Spannung in Stromkreisen.
 * Neu-Aufgabenbanken (nur Prüfer und Entwickler sichtbar, bis der Nutzer freigibt).
 *
 * Diese Datei liefert Generatoren für alle IDs in PHYSIK_K7_LB2_NEU_TOPIC_IDS:
 *
 *   - ph-k7-lb2-leitung  leeres Thema (Leitung in Metallen, Flüssigkeiten und Gasen)
 *   - ph-k7-lb2-stromstaerke__neu  neu von ph-k7-lb2-stromstaerke (Stromstärke I)
 *   - ph-k7-lb2-spannung__neu  neu von ph-k7-lb2-spannung (Spannung U)
 *   - ph-k7-lb2-strom__neu  neu von ph-k7-lb2-strom (Stromstärke und Spannung in Stromkreisen)
 *   - ph-k7-lb2-ohm__neu  neu von ph-k7-lb2-ohm (Ohmsches Gesetz)
 *   - ph-k7-lb2-reihe__neu  neu von ph-k7-lb2-reihe (Reihenschaltung)
 *   - ph-k7-lb2-parallel__neu  neu von ph-k7-lb2-parallel (Parallelschaltung)
 *   - ph-k7-lb2-messen__neu  neu von ph-k7-lb2-messen (Strom und Spannung messen)
 *
 * Regeln (siehe docs/PHYSIK-GYM-AUSBAU-PLAN.md und physik-agent-regeln):
 * - Alles bleibt neu: true / released: false.
 * - Freigegebene Themen und Generatoren (physik7.ts) NICHT ändern; `__neu`-Bank
 *   disjunkt zum Parent (andere Szenarien/Aspekte, eigene dedupeKeys).
 * - Aufgaben händisch formuliert; Zufall nur für die Anordnung der Antworten.
 * - Prüfen: npx vitest run physikNeuQuality -t "K7 LB2"
 */
import type { Rng } from '../lib/rng'
import type { CoordinateScene } from '../lib/coordinateScene'
import { seriesParallelSvg } from '../lib/physikSvg'
import { METER_EXAMPLE, SERIES_EXAMPLE } from '../lib/circuitExamples'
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

export const PHYSIK_K7_LB2_NEU_TOPIC_IDS: readonly string[] = [
  'ph-k7-lb2-leitung',
  'ph-k7-lb2-stromstaerke__neu',
  'ph-k7-lb2-spannung__neu',
  'ph-k7-lb2-strom__neu',
  'ph-k7-lb2-ohm__neu',
  'ph-k7-lb2-reihe__neu',
  'ph-k7-lb2-parallel__neu',
  'ph-k7-lb2-messen__neu',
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
  svg?: string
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
      dedupeKey: s.key,
      instruction: s.hint ?? 'Wähle die zutreffende Aussage:',
      ...(s.svg ? { visualContent: s.svg } : {}),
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
      dedupeKey: s.key,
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
      dedupeKey: s.key,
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
      dedupeKey: s.key,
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
      dedupeKey: s.key,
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
      dedupeKey: s.key,
    })

/** Widget-Aufgaben (meterReadTask, circuitBuildTask) nehmen kein Fachwissen im Input: hier anhängen. */
const withFw = (t: Task, text: string): Task => ({ ...t, fachwissen: { text } })

// ─── ph-k7-lb2-leitung: Leitung in Metallen, Flüssigkeiten und Gasen ──────────

const leitung: Topic['generate'] = mixedVariants(
  mc({
    key: 'k7lb2-leit-metall-elektronen',
    q: 'Welche Teilchen transportieren die Ladung, wenn in einem Kupferdraht Strom fließt?',
    right: 'frei bewegliche Elektronen (Leitungselektronen)',
    wrong: [
      'die Kupferatome, die als Ganzes zum Minuspol wandern',
      'positive Ionen, die sich durch den Draht schieben',
      'Neutronen aus den Atomkernen',
    ],
    why: 'In Metallen sind die äußeren Elektronen der Atome nicht an einen Platz gebunden. Die Spannung treibt diese Leitungselektronen durch den Draht, während die Atomrümpfe an ihrem Platz bleiben.',
    fw: 'Ein Metall besteht aus einem Gitter ortsfester, positiv geladener Atomrümpfe, zwischen denen sich Elektronen frei bewegen können. Diese Leitungselektronen sind die Ladungsträger des elektrischen Stroms in Metallen.',
  }),
  mc({
    key: 'k7lb2-leit-atomruempfe',
    q: 'Was geschieht mit den Atomrümpfen eines Metalldrahtes, während Strom fließt?',
    right: 'Sie bleiben im Gitter an ihrem Platz und schwingen nur um ihre Ruhelage.',
    wrong: [
      'Sie wandern langsam zum Pluspol der Quelle.',
      'Sie wandern langsam zum Minuspol der Quelle.',
      'Sie lösen sich auf und werden zu Elektronen.',
    ],
    why: 'Im Metall bewegen sich nur die Elektronen durch das Gitter. Es wird also kein Metall transportiert, deshalb wird ein Draht durch den Strom nicht dünner oder leichter.',
    fw: 'Die Atomrümpfe sind im Kristallgitter gebunden und schwingen um ihre Plätze. Sie tragen zum Ladungstransport nichts bei; bei Erwärmung schwingen sie allerdings stärker und behindern die Elektronen mehr.',
  }),
  pm({
    key: 'k7lb2-leit-paare-ladungstraeger',
    q: 'Ordne jedem Leiter die Teilchen zu, die dort die Ladung transportieren.',
    pairs: [
      ['Kupferdraht', 'frei bewegliche Elektronen'],
      ['Kochsalzlösung', 'gelöste positive und negative Ionen'],
      ['leuchtende Neonröhre', 'Elektronen und positive Gasionen'],
    ],
    why: 'Metalle leiten mit Elektronen, Salzlösungen mit Ionen. In einer leuchtenden Neonröhre ist das Gas ionisiert, dort bewegen sich Elektronen und positive Ionen.',
    fw: 'Ladungsträger sind frei bewegliche geladene Teilchen. Welche es sind, hängt vom Leiter ab: Elektronen im Metall, Ionen in einer Salzlösung und beides zusammen in einem ionisierten Gas.',
  }),
  mc({
    key: 'k7lb2-leit-salz-wasser',
    q: 'Zwei Elektroden tauchen in destilliertes Wasser; die angeschlossene Lampe bleibt dunkel. Nach der Zugabe von Kochsalz leuchtet sie. Wie lässt sich das erklären?',
    right: 'Das Salz löst sich in Ionen auf, die als bewegliche Ladungsträger durch die Flüssigkeit wandern.',
    wrong: [
      'Das Salz liefert freie Elektronen wie ein Metall.',
      'Das Salz erwärmt das Wasser, und warmes Wasser leitet immer.',
      'Das Salz macht das Wasser zu einem Metall.',
    ],
    why: 'Destilliertes Wasser enthält kaum Ionen und leitet deshalb nicht. Erst die gelösten Salzteilchen schaffen bewegliche Ladungsträger in der Flüssigkeit.',
    fw: 'Reines Wasser enthält nur sehr wenige Ionen und ist daher ein schlechter Leiter. Eine Salzlösung enthält viele frei bewegliche positive und negative Ionen und leitet den Strom gut; man nennt sie Elektrolyt.',
  }),
  mc({
    key: 'k7lb2-leit-negative-ionen',
    q: 'Zwischen zwei Elektroden in einer Salzlösung liegt eine Spannung. Wohin wandern die negativ geladenen Ionen?',
    right: 'zu der Elektrode, die mit dem Pluspol der Quelle verbunden ist',
    wrong: [
      'zu der Elektrode, die mit dem Minuspol der Quelle verbunden ist',
      'Sie bleiben in Ruhe; nur die positiven Ionen wandern.',
      'Sie wandern abwechselnd zu beiden Elektroden, ohne eine Richtung einzuhalten.',
    ],
    why: 'Ungleichnamige Ladungen ziehen sich an: Negative Ionen werden vom Pluspol angezogen, positive Ionen vom Minuspol. Beide Ionensorten wandern in entgegengesetzte Richtungen und transportieren Ladung.',
    fw: 'In einer Flüssigkeit tragen positive und negative Ionen den Strom, und zwar in entgegengesetzten Richtungen. Anders als im Metall werden dabei auch Stoffe transportiert, weshalb sich an den Elektroden Stoffe abscheiden können.',
  }),
  mc({
    key: 'k7lb2-leit-luft-isolator',
    q: 'Warum leitet trockene Luft bei normalem Druck und normaler Temperatur den Strom praktisch nicht?',
    right: 'Es gibt dort fast keine frei beweglichen Ladungsträger.',
    wrong: [
      'Luft enthält zu viele freie Elektronen, die sich gegenseitig blockieren.',
      'Luftteilchen besitzen keine Elektronen.',
      'Luft ist zu leicht, um Ladung zu tragen.',
    ],
    why: 'Die Luftteilchen sind elektrisch neutral und liegen nicht als Ionen oder freie Elektronen vor. Ohne bewegliche Ladungsträger kann kein nennenswerter Strom fließen.',
    fw: 'Gase bestehen aus neutralen Atomen oder Molekülen, die ihre Elektronen gebunden haben. Ohne frei bewegliche Ladungsträger ist ein Gas ein Isolator, bis es durch starke Einwirkung ionisiert wird.',
  }),
  mc({
    key: 'k7lb2-leit-glimmlampe-zuendung',
    q: 'Eine Glimmlampe (Neon bei niedrigem Druck) bleibt dunkel, bis die Spannung an ihr etwa 90 V erreicht. Warum beginnt sie dann zu leuchten?',
    right: 'Beschleunigte Elektronen stoßen Neonatome an und erzeugen dabei Ionen und Licht.',
    wrong: [
      'Der Glühfaden in der Lampe wird so heiß, dass er glüht.',
      'Das Neon schmilzt und leitet dann wie ein Metall.',
      'Die Lampe lädt sich auf und leuchtet danach von selbst weiter.',
    ],
    why: 'Im Gas gibt es zunächst nur wenige freie Ladungsträger. Ab der Zündspannung werden sie so stark beschleunigt, dass sie weitere Atome ionisieren; das Gas leitet und leuchtet.',
    fw: 'Eine Glimmlampe enthält kein Glühfädchen, sondern zwei Elektroden in einem verdünnten Gas. Erst oberhalb der Zündspannung kommt eine Gasentladung zustande, bei der Stöße zwischen Elektronen und Atomen Licht erzeugen.',
  }),
  mc({
    key: 'k7lb2-leit-blitz-entstehung',
    q: 'Wie kommt es zu einem Blitz zwischen einer Gewitterwolke und dem Erdboden?',
    right: 'Bei sehr hoher Spannung wird die Luft entlang eines Kanals leitfähig und es kommt zu einer Gasentladung.',
    wrong: [
      'Regentropfen verbinden Wolke und Erde wie ein Metalldraht.',
      'Der Donner löst die Entladung aus.',
      'Die Luft in der Wolke wird zu einem Metall.',
    ],
    why: 'Zwischen Wolke und Boden baut sich durch getrennte Ladungen eine sehr große Spannung auf. Wird sie zu groß, ionisiert die Luft in einem schmalen Kanal und leitet kurzzeitig sehr gut.',
    fw: 'In einer Gewitterwolke trennen sich Ladungen, sodass zwischen Wolke und Boden viele Millionen Volt entstehen können. Die plötzlich stark erhitzte Luft dehnt sich explosionsartig aus; das hören wir als Donner, der also erst nach dem Blitz entsteht.',
  }),
  val({
    key: 'k7lb2-leit-blitz-strom',
    q: 'Bei einem Blitz fließt innerhalb von 0,4 ms die Ladung 6 C. Berechne die mittlere Stromstärke in Kiloampere.',
    value: 15,
    unit: 'kA',
    kind: 'integer',
    why: 'Die Zeit ist 0,4 ms = 0,0004 s. Damit ergibt sich I = Q / t = 6 C / 0,0004 s = 15 000 A = 15 kA.',
    fw: 'Die Stromstärke ist die in jeder Sekunde transportierte Ladung, I = Q/t. Blitzströme erreichen oft einige zehntausend Ampere, dauern aber nur Bruchteile einer Sekunde.',
  }),
  ms({
    key: 'k7lb2-leit-multi-ladungstraeger',
    q: 'Welche Aussagen über Ladungsträger in Leitern sind richtig?',
    right: [
      'In Metallen sind Elektronen die frei beweglichen Ladungsträger.',
      'In Salzlösungen bewegen sich positive und negative Ionen.',
      'In einer leuchtenden Neonröhre bewegen sich Elektronen und Ionen durch das Gas.',
    ],
    wrong: [
      'In Metallen wandern die Atomrümpfe von Pol zu Pol.',
      'In trockener Luft gibt es normalerweise sehr viele frei bewegliche Ladungsträger.',
    ],
    why: 'Der Ladungstransport verläuft je nach Leiter unterschiedlich: Elektronen im Metall, Ionen in der Lösung, Elektronen und Ionen im ionisierten Gas. Atomrümpfe bleiben im Gitter, und trockene Luft ist ein Isolator.',
    fw: 'Metalle, Elektrolyte und ionisierte Gase leiten, weil sie frei bewegliche Ladungsträger enthalten. Fehlen solche Ladungsträger wie in trockener Luft oder in reinem Wasser, so leitet der Stoff nicht.',
  }),
  srt({
    key: 'k7lb2-leit-sort-gasentladung',
    q: 'Eine Glimmlampe wird in einen Stromkreis eingeschaltet. Ordne die Vorgänge in der Reihenfolge, in der sie ablaufen.',
    inOrder: [
      'Die Spannung an den Elektroden steigt auf die Zündspannung.',
      'Wenige freie Elektronen im Gas werden stark beschleunigt.',
      'Beschleunigte Elektronen schlagen aus Neonatomen weitere Elektronen heraus (Ionisation).',
      'Das Gas enthält nun viele Ladungsträger, leitet und leuchtet.',
    ],
    why: 'Erst die ausreichend große Spannung beschleunigt die wenigen vorhandenen Elektronen. Deren Stöße erzeugen immer mehr Ladungsträger, bis das Gas leitet und Licht abgibt.',
    fw: 'Eine Gasentladung entsteht als Kettenreaktion: Beschleunigte Elektronen ionisieren Atome, dabei entstehen neue Elektronen und Ionen. Sobald genügend Ladungsträger vorhanden sind, leitet das Gas und die angeregten Atome senden Licht aus.',
  }),
  mc({
    key: 'k7lb2-leit-sofort',
    q: 'Beim Einschalten leuchtet die Lampe fast im selben Moment, obwohl sich die Elektronen im Draht nur mit Bruchteilen eines Millimeters pro Sekunde fortbewegen. Wie lässt sich das erklären?',
    right: 'Alle Leitungselektronen im geschlossenen Kreis setzen sich fast gleichzeitig in Bewegung, auch die in der Lampe.',
    wrong: [
      'Die Elektronen aus der Batterie laufen so schnell wie Licht bis zur Lampe.',
      'Die Batterie schickt nur ein einziges Elektron, das sofort bei der Lampe ankommt.',
      'Die Elektronen in der Lampe brauchen keine Spannung und leuchten von selbst.',
    ],
    why: 'Die Leitungselektronen sind im ganzen Draht schon vorhanden, auch im Glühfaden der Lampe. Sobald der Kreis geschlossen ist, wirkt die Spannung auf alle zugleich, ähnlich wie bei einem vollen Wasserschlauch, aus dem sofort Wasser strömt.',
    fw: 'Ein einzelnes Elektron legt im Draht nur eine sehr kurze Strecke pro Sekunde zurück. Die Wirkung der Spannung breitet sich dagegen fast mit Lichtgeschwindigkeit im ganzen Leiter aus, sodass alle Ladungsträger nahezu gleichzeitig starten.',
  }),
  mc({
    key: 'k7lb2-leit-nasse-haende',
    q: 'Warum ist es gefährlich, mit nassen Händen elektrische Geräte anzufassen?',
    right: 'Wasser mit gelösten Salzen leitet als Elektrolyt; der Strom durch den Körper wird dadurch größer.',
    wrong: [
      'Wasser ist ein Isolator und speichert die Ladung in der Haut.',
      'Nasse Haut erzeugt selbst eine Spannung von 230 V.',
      'Wasser macht das Gerät schwerer, sodass es leichter herunterfällt.',
    ],
    why: 'Feuchte Haut enthält Wasser mit gelösten Salzen und damit bewegliche Ionen. Ihr Widerstand ist deshalb viel kleiner als der trockener Haut, und bei gleicher Spannung fließt ein größerer Strom.',
    fw: 'Trockene Haut hat einen großen Widerstand, feuchte Haut dagegen einen viel kleineren, weil Schweiß und Leitungswasser Ionen enthalten. Bei gleicher Spannung kann dann ein gefährlich großer Strom durch den Körper fließen.',
  }),
  mc({
    key: 'k7lb2-leit-technische-stromrichtung',
    q: 'Was bedeutet der Begriff „technische Stromrichtung“?',
    right: 'Außerhalb der Quelle zeigt sie vom Pluspol zum Minuspol; die Elektronen im Metalldraht bewegen sich entgegengesetzt.',
    wrong: [
      'Sie stimmt im Metalldraht immer mit der Bewegungsrichtung der Elektronen überein.',
      'Sie zeigt vom Minuspol zum Pluspol, weil sich dort die Elektronen bewegen.',
      'Sie hängt davon ab, ob eine Lampe oder ein Motor angeschlossen ist.',
    ],
    why: 'Die Richtung wurde festgelegt, bevor man die Elektronen kannte, und zwar vom Pluspol zum Minuspol. Weil die Elektronen negativ geladen sind, bewegen sie sich im Metall in die Gegenrichtung.',
    fw: 'Die technische Stromrichtung ist eine Vereinbarung und zeigt außerhalb der Quelle vom Pluspol zum Minuspol. Die tatsächliche Bewegung der Elektronen im Metall verläuft entgegengesetzt vom Minuspol zum Pluspol.',
  }),
)

// ─── ph-k7-lb2-stromstaerke__neu: Stromstärke I ───────────────────────────────

const solarQt: CoordinateScene = {
  xRange: [0, 6],
  yRange: [0, 12],
  snap: 'integer',
  objects: [{ id: 'q-t-gerade', kind: 'line', x1: 0, y1: 0, x2: 5, y2: 10 }],
}

const stromstaerkeNeu: Topic['generate'] = mixedVariants(
  val({
    key: 'k7lb2-i-ladegeraet-ladung',
    q: 'Ein Handy-Ladegerät liefert 2 Stunden lang die gleichbleibende Stromstärke 0,5 A. Welche Ladung wird dabei insgesamt durch das Kabel transportiert? Gib das Ergebnis in Coulomb an.',
    value: 3600,
    unit: 'C',
    kind: 'integer',
    why: 'Die Zeit beträgt 2 h = 7200 s. Damit ergibt sich Q = I · t = 0,5 A · 7200 s = 3600 C.',
    fw: 'Die Stromstärke gibt an, welche Ladung pro Sekunde fließt, I = Q/t. Umgestellt gilt Q = I · t; die Zeit muss dabei in Sekunden eingesetzt werden, weil 1 A = 1 C/s bedeutet.',
  }),
  val({
    key: 'k7lb2-i-led-milliampere-ampere',
    q: 'Eine kleine LED-Taschenlampe nimmt die Stromstärke 80 mA auf. Gib die Stromstärke in Ampere an.',
    value: 0.08,
    unit: 'A',
    kind: 'decimal',
    eps: 1e-4,
    why: 'Ein Milliampere ist ein Tausendstel Ampere: 80 mA = 80 · 0,001 A = 0,08 A.',
    fw: 'Die Vorsilbe Milli bedeutet ein Tausendstel, also 1 mA = 0,001 A. Zum Umrechnen von Milliampere in Ampere teilt man deshalb durch 1000.',
  }),
  val({
    key: 'k7lb2-i-motor-ampere-milliampere',
    q: 'Durch einen kleinen Gleichstrommotor fließt die Stromstärke 0,35 A. Gib die Stromstärke in Milliampere an.',
    value: 350,
    unit: 'mA',
    kind: 'integer',
    why: 'Ein Ampere sind 1000 Milliampere: 0,35 A = 0,35 · 1000 mA = 350 mA.',
    fw: 'Beim Umrechnen von Ampere in Milliampere multipliziert man mit 1000. Kleine Verbraucher wie LEDs oder Taschenrechner werden meist in Milliampere angegeben, große Haushaltsgeräte in Ampere.',
  }),
  val({
    key: 'k7lb2-i-ruecklicht-zeit',
    q: 'Eine kleine LED-Fahrradlampe nimmt die gleichbleibende Stromstärke 20 mA auf. Ihre Batterie kann noch die Ladung 90 C abgeben. Wie viele Minuten kann die Lampe damit leuchten?',
    value: 75,
    unit: 'min',
    kind: 'integer',
    why: 'Die Stromstärke ist 20 mA = 0,02 A. Damit ist t = Q / I = 90 C / 0,02 A = 4500 s = 75 min.',
    fw: 'Aus I = Q/t folgt für die Zeit t = Q/I. Je kleiner die Stromstärke ist, desto länger reicht eine vorhandene Ladung.',
  }),
  mc({
    key: 'k7lb2-i-led-groessenordnung',
    q: 'Welche Stromstärke nimmt eine einzelne kleine Leuchtdiode (LED) im Betrieb typischerweise auf?',
    right: 'etwa 20 mA',
    wrong: ['etwa 20 A', 'etwa 2 A', 'etwa 20 µA'],
    why: 'Eine LED leuchtet schon bei wenigen Milliampere hell; übliche Werte liegen bei 10 bis 20 mA. Ampere wären für sie viel zu viel.',
    fw: 'Kleine Verbraucher wie Leuchtdioden arbeiten mit Stromstärken im Milliamperebereich, Haushaltsgeräte mit Ampere. Ohne Vorwiderstand würde bei zu großer Stromstärke die LED zerstört.',
  }),
  srt({
    key: 'k7lb2-i-sort-geraete',
    q: 'Ordne die Geräte nach der Stromstärke, die sie im Betrieb aufnehmen. Beginne mit dem kleinsten Wert.',
    inOrder: [
      'Quarz-Armbanduhr (etwa 2 µA)',
      'Leuchtdiode (etwa 20 mA)',
      'Glühlampe einer Taschenlampe (etwa 0,3 A)',
      'Wasserkocher (etwa 9 A)',
      'Anlasser eines Pkw (etwa 150 A)',
    ],
    why: 'Die Werte steigen von Mikroampere über Milliampere zu Ampere. Der Anlasser eines Autos zieht für kurze Zeit mit Abstand die größte Stromstärke.',
    fw: 'Die Größenordnung der Stromstärke hängt stark vom Gerät ab: von wenigen Mikroampere bis zu mehreren hundert Ampere. 1 mA ist ein Tausendstel, 1 µA ein Millionstel Ampere.',
  }),
  (): Task => ({
    ...numberLineTask({
      question: 'Ein Gerät nimmt die Stromstärke 450 mA auf. Markiere diesen Wert auf der Zahlengeraden, die in Ampere beschriftet ist.',
      min: 0,
      max: 1,
      step: 0.05,
      decimals: 2,
      labelStep: 0.25,
      value: 0.45,
      solution: '0,45 A',
      explanation: '450 mA entsprechen 0,45 A, der Wert liegt also genau in der Mitte zwischen 0,4 A und 0,5 A.',
    }),
    dedupeKey: 'k7lb2-i-zahlengerade-450ma',
    fachwissen: {
      text: 'Wenn eine Skala in Ampere beschriftet ist, muss man Milliampere zuerst umrechnen. Dazu teilt man durch 1000; so ergibt sich der Ort auf der Skala.',
    },
  }),
  mc({
    key: 'k7lb2-i-gefahr-koerper',
    q: 'Ab welcher Stromstärke durch den menschlichen Körper kann es lebensgefährlich werden?',
    right: 'bereits ab etwa 30 bis 50 mA',
    wrong: ['erst ab etwa 3 bis 5 A', 'erst ab etwa 30 bis 50 A', 'erst ab etwa 300 bis 500 A'],
    why: 'Schon einige zehn Milliampere können das Herz aus dem Takt bringen. Deshalb sind Stromstärken im Bereich von Ampere für den Menschen erst recht lebensgefährlich.',
    fw: 'Für die Gefährdung kommt es auf die Stromstärke durch den Körper an, nicht allein auf die Spannung. Schon Stromstärken im Milliamperebereich können das Herz stören, deshalb gibt es im Haushalt Schutzschalter, die bei sehr kleinen Fehlströmen abschalten.',
  }),
  mc({
    key: 'k7lb2-i-doppelte-staerke-ladung',
    q: 'Durch Draht A fließt die doppelte Stromstärke wie durch Draht B. Wie vergleichen sich die Ladungen, die in 10 s durch den jeweiligen Drahtquerschnitt fließen?',
    right: 'In Draht A fließt doppelt so viel Ladung wie in Draht B.',
    wrong: [
      'In Draht A fließt halb so viel Ladung wie in Draht B.',
      'In beiden Drähten fließt gleich viel Ladung.',
      'In Draht A fließt viermal so viel Ladung wie in Draht B.',
    ],
    why: 'Bei gleicher Zeit ist die transportierte Ladung proportional zur Stromstärke. Doppelte Stromstärke heißt doppelte Ladung in 10 s.',
    fw: 'Aus Q = I · t folgt: Bei gleicher Zeit ist die Ladung proportional zur Stromstärke. Verdoppelt man die Stromstärke, so verdoppelt sich auch die in der gleichen Zeit transportierte Ladung.',
  }),
  ms({
    key: 'k7lb2-i-multi-aussagen',
    q: 'Welche Aussagen zur Stromstärke sind richtig?',
    right: [
      '1 A bedeutet: Durch den Leiterquerschnitt fließt in jeder Sekunde die Ladung 1 C.',
      '1000 mA entsprechen 1 A.',
      'Je mehr Ladung pro Sekunde durch den Querschnitt fließt, desto größer ist die Stromstärke.',
    ],
    wrong: [
      'Die Stromstärke gibt die Geschwindigkeit eines einzelnen Elektrons an.',
      'Die Stromstärke ist die Ladung, die insgesamt in der Batterie gespeichert ist.',
    ],
    why: 'Die Stromstärke beschreibt die Ladung pro Zeit durch einen Querschnitt. Sie sagt weder etwas über die Geschwindigkeit eines Elektrons noch über die gespeicherte Ladung einer Batterie.',
    fw: 'Die Stromstärke I = Q/t ist eine Rate: Sie gibt an, wie viel Ladung pro Sekunde durch einen Querschnitt strömt. 1 A entspricht 1 C pro Sekunde.',
  }),
  pm({
    key: 'k7lb2-i-paare-umrechnen',
    q: 'Ordne jeder Stromstärke den gleichen Wert in einer anderen Einheit zu.',
    pairs: [
      ['0,5 A', '500 mA'],
      ['2 mA', '0,002 A'],
      ['300 µA', '0,3 mA'],
      ['1,2 kA', '1200 A'],
    ],
    why: 'Zwischen A und mA liegt der Faktor 1000, ebenso zwischen mA und µA und zwischen kA und A. Je kleiner die Einheit, desto größer die Maßzahl.',
    fw: 'Die Vorsilben Kilo, Milli und Mikro stehen für Tausend, ein Tausendstel und ein Millionstel. Beim Wechsel zu einer kleineren Einheit wird die Maßzahl entsprechend größer.',
  }),
  (): Task => ({
    ...coordinateDrawTask({
      question:
        'Durch einen Draht fließt die konstante Stromstärke 2 A. Zeichne im Q-t-Diagramm (Zeit t in s waagerecht, Ladung Q in C senkrecht) die Gerade, die den Ladungstransport beschreibt.',
      solutionScene: solarQt,
      solution: 'Gerade durch den Ursprung und den Punkt (5 | 10)',
      explanation: 'Nach 1 s sind 2 C geflossen, nach 5 s sind es 10 C. Die Gerade verläuft durch den Ursprung und steigt um 2 C je Sekunde.',
      allowedTools: ['select', 'line', 'delete'],
      instruction: 'Wähle das Werkzeug „Gerade“ und setze zwei Punkte auf der gesuchten Linie.',
    }),
    dedupeKey: 'k7lb2-i-qt-diagramm-2a',
    fachwissen: {
      text: 'Bei konstanter Stromstärke ist die transportierte Ladung proportional zur Zeit. Im Q-t-Diagramm entspricht die Steigung der Geraden der Stromstärke, I = Q/t.',
    },
  }),
  (): Task =>
    coordinateClickTask({
      question:
        'Durch eine Leitung fließt die konstante Stromstärke 1,5 A. Markiere im Q-t-Diagramm (Zeit t in s waagerecht, Ladung Q in C senkrecht) den Punkt, der den Zustand nach 4 s beschreibt.',
      x: 4,
      y: 6,
      xRange: [0, 8],
      yRange: [0, 10],
      solution: 'Punkt (4 | 6)',
      explanation: 'Q = I · t = 1,5 A · 4 s = 6 C. Der gesuchte Punkt hat also die Koordinaten t = 4 s und Q = 6 C.',
      instruction: 'Tippe auf den gesuchten Punkt im Koordinatensystem:',
      dedupeKey: 'k7lb2-i-qt-punkt-1komma5a',
      fachwissen: {
        text: 'Im Q-t-Diagramm liest man die transportierte Ladung zu einem Zeitpunkt direkt ab. Bei konstanter Stromstärke liegen alle Punkte auf einer Geraden durch den Ursprung.',
      },
    }),
  mc({
    key: 'k7lb2-i-wassermodell-staerke',
    q: 'Der Stromkreis wird mit einem Wasserkreislauf verglichen. Was entspricht darin der Stromstärke?',
    right: 'die Wassermenge, die pro Sekunde durch einen Rohrquerschnitt strömt',
    wrong: [
      'der Druckunterschied, den die Pumpe erzeugt',
      'die Wassermenge, die insgesamt im Rohrsystem steht',
      'die Länge des Rohres',
    ],
    why: 'Die Stromstärke ist Ladung pro Zeit, im Wassermodell also Wassermenge pro Zeit. Der Druckunterschied entspricht dagegen der Spannung.',
    fw: 'Im Wassermodell steht die Wassermenge pro Sekunde für die Stromstärke und der Druckunterschied für die Spannung. Die Wassermenge im Rohr entspricht der Ladung, die im Leiter vorhanden ist.',
  }),
  (): Task =>
    withFw(
      meterReadTask({
        question: 'Ein Amperemeter misst die Stromstärke durch eine kleine LED-Schaltung. Lies die Stromstärke in Milliampere ab.',
        instrument: 'amperemeter',
        mode: 'read',
        min: 0,
        max: 300,
        majorStep: 50,
        minorStep: 10,
        unit: 'mA',
        value: 130,
        range: 'Messbereich 0 … 300 mA',
        solution: '130 mA',
        explanation: 'Zwischen zwei Zahlenmarken (Abstand 50 mA) liegen fünf Teilstriche, ein Teilstrich steht also für 10 mA. Der Zeiger steht auf dem dritten Teilstrich hinter der 100: 130 mA.',
        dedupeKey: 'k7lb2-i-meter-lesen-130ma',
      }),
      'Bei einem Zeigermessgerät bestimmt man zuerst, wofür ein Teilstrich im eingestellten Messbereich steht. Dann zählt man die Teilstriche ab der nächsten Zahlenmarke und achtet auf die Einheit, hier Milliampere.',
    ),
  (): Task =>
    withFw(
      meterReadTask({
        question: 'Durch einen Sensor fließt eine kleine Stromstärke. Das Amperemeter hat den Messbereich 0 bis 100 mA. Stelle den Zeiger auf die Stromstärke 65 mA ein.',
        instrument: 'amperemeter',
        mode: 'set',
        min: 0,
        max: 100,
        majorStep: 20,
        minorStep: 5,
        unit: 'mA',
        value: 65,
        range: 'Messbereich 0 … 100 mA',
        solution: 'Zeiger bei 65 mA',
        explanation: 'Zwischen zwei Zahlenmarken (Abstand 20 mA) liegen vier Teilstriche, ein Teilstrich steht also für 5 mA. 65 mA liegen einen Teilstrich hinter der 60.',
        dedupeKey: 'k7lb2-i-meter-einstellen-65ma',
      }),
      'Beim Einstellen rechnet man zuerst aus, wie viele Teilstriche ab der nächsten Zahlenmarke nötig sind. Ein Teilstrich ist der Abstand zwischen zwei kleinen Strichen auf der Skala, hier 5 mA.',
    ),
)

// ─── ph-k7-lb2-spannung__neu: Spannung U ──────────────────────────────────────

const spannungNeu: Topic['generate'] = mixedVariants(
  srt({
    key: 'k7lb2-u-sort-quellen',
    q: 'Ordne die Spannungsquellen nach ihrer Spannung. Beginne mit der kleinsten.',
    inOrder: [
      'Mignonzelle (AA), 1,5 V',
      'Handy-Akku, etwa 3,7 V',
      'Pkw-Batterie, 12 V',
      'Steckdose im Haushalt, 230 V',
      'Hochspannungsleitung, 380 000 V',
    ],
    why: 'Die Spannungen steigen von der einzelnen Zelle über Akku und Autobatterie bis zur Steckdose. Eine Höchstspannungsleitung arbeitet mit mehreren hunderttausend Volt.',
    fw: 'Die Spannung von Quellen reicht von etwa 1,5 V bei einer Zelle bis zu mehreren hunderttausend Volt in Überlandleitungen. Mit steigender Spannung steigt auch die Gefahr beim Berühren.',
  }),
  val({
    key: 'k7lb2-u-vier-zellen-reihe',
    q: 'In einer Taschenlampe sind vier Mignonzellen mit je 1,5 V hintereinander (gleichsinnig in Reihe) eingelegt. Welche Spannung liefern sie zusammen?',
    value: 6,
    unit: 'V',
    kind: 'integer',
    why: 'Bei gleichsinniger Reihenschaltung addieren sich die Spannungen: 4 · 1,5 V = 6 V.',
    fw: 'Werden Spannungsquellen so hintereinandergeschaltet, dass der Pluspol der einen am Minuspol der nächsten liegt, addieren sich ihre Spannungen. So lassen sich aus Einzelzellen größere Spannungen erzeugen.',
  }),
  mc({
    key: 'k7lb2-u-zellen-gegeneinander',
    q: 'Zwei Mignonzellen (je 1,5 V) werden gegeneinander in Reihe geschaltet: Pluspol an Pluspol. Welche Spannung zeigt ein Voltmeter an den beiden freien Minuspolen?',
    right: 'etwa 0 V, weil sich die Spannungen aufheben',
    wrong: [
      '3 V, weil sich Spannungen immer addieren',
      '1,5 V, weil nur eine der beiden Zellen wirkt',
      '0,75 V, weil sich die Spannung auf beide Zellen aufteilt',
    ],
    why: 'Die beiden Zellen wirken einander entgegen, sodass sich ihre Spannungen voneinander abziehen. Bei gleichen Zellen ergibt das 0 V.',
    fw: 'Bei der Reihenschaltung von Quellen kommt es auf die Polung an. Gleichsinnig geschaltet addieren sich die Spannungen, gegensinnig geschaltet werden sie voneinander abgezogen.',
  }),
  mc({
    key: 'k7lb2-u-zellen-parallel',
    q: 'Zwei gleiche Zellen mit je 1,5 V werden parallel geschaltet (Pluspol an Pluspol, Minuspol an Minuspol). Welche Spannung liefert diese Anordnung?',
    right: 'weiterhin 1,5 V; sie kann aber bei gleicher Belastung länger Strom liefern',
    wrong: ['3 V', '0,75 V', '0 V'],
    why: 'Beim Parallelschalten gleicher Zellen bleibt die Spannung gleich. Die Ladung wird auf zwei Zellen verteilt, deshalb hält die Anordnung länger durch.',
    fw: 'Bei der Parallelschaltung gleicher Quellen bleibt die Spannung unverändert. Die Quellen teilen sich die Belastung, und die Anordnung kann länger Strom liefern.',
  }),
  val({
    key: 'k7lb2-u-hochspannung-volt',
    q: 'Eine Hochspannungsleitung führt die Spannung 110 kV. Gib die Spannung in Volt an.',
    value: 110000,
    unit: 'V',
    kind: 'integer',
    why: 'Die Vorsilbe Kilo bedeutet tausend: 110 kV = 110 · 1000 V = 110 000 V.',
    fw: 'Die Vorsilbe Kilo steht für den Faktor 1000, also 1 kV = 1000 V. Große Spannungen verwendet man bei Überlandleitungen, um Energie mit kleineren Stromstärken und geringeren Verlusten zu übertragen.',
  }),
  val({
    key: 'k7lb2-u-sensor-millivolt',
    q: 'Ein Temperatursensor liefert die Spannung 45 mV. Gib die Spannung in Volt an.',
    value: 0.045,
    unit: 'V',
    kind: 'decimal',
    eps: 1e-5,
    why: 'Ein Millivolt ist ein Tausendstel Volt: 45 mV = 45 · 0,001 V = 0,045 V.',
    fw: 'Die Vorsilbe Milli steht für ein Tausendstel. Sensoren liefern oft nur sehr kleine Spannungen von einigen Millivolt, die erst verstärkt werden.',
  }),
  mc({
    key: 'k7lb2-u-steckdose-ohne-strom',
    q: 'In einer unbenutzten Steckdose ist kein Gerät angeschlossen. Dennoch liegt an ihren Kontakten die Spannung 230 V an. Wie lässt sich das erklären?',
    right: 'Die Spannung liegt schon an der Quelle an; Strom fließt aber erst im geschlossenen Kreis.',
    wrong: [
      'Spannung gibt es nur, wenn Strom fließt; die Angabe kann nicht stimmen.',
      'Die Spannung fließt wie Wasser durch die Leitung bis in die Steckdose.',
      'Die Spannung entsteht erst im Gerät, wenn man es einsteckt.',
    ],
    why: 'Spannung und Stromstärke sind verschiedene Größen. Die Spannung ist die Ursache möglicher Ströme, ein Strom fließt aber nur, wenn ein geschlossener Kreis besteht.',
    fw: 'Spannung und Stromstärke sind verschiedene Größen. Die Spannung beschreibt, wie stark die Quelle Ladungen antreiben kann, die Stromstärke zeigt, wie viel Ladung tatsächlich fließt.',
  }),
  ce({
    key: 'k7lb2-u-ursache-wirkung-lampe',
    q: 'Eine Glühlampe ist an eine Batterie angeschlossen. Ordne jedem Zustand die passende Folge zu.',
    pairs: [
      ['Schalter offen', 'Spannung liegt an, aber es fließt kein Strom'],
      ['Schalter geschlossen', 'Strom fließt, die Lampe leuchtet'],
      ['Spannung weit über der Nennspannung der Lampe', 'Die Glühwendel kann durchbrennen'],
    ],
    leftTitle: 'Zustand',
    rightTitle: 'Folge',
    why: 'Ohne geschlossenen Kreis liegt nur die Spannung an. Im geschlossenen Kreis fließt Strom, und zu große Spannung überlastet die Glühwendel.',
    fw: 'Die Quelle erzeugt die Spannung, der geschlossene Kreis ermöglicht den Strom. Wird die Nennspannung einer Lampe deutlich überschritten, steigt die Stromstärke stark an und die Glühwendel kann durchbrennen.',
  }),
  pm({
    key: 'k7lb2-u-paare-quellen-energie',
    q: 'Ordne jeder Spannungsquelle die Energieform zu, die sie in elektrische Energie umwandelt.',
    pairs: [
      ['Solarzelle', 'Strahlungsenergie des Lichts'],
      ['Fahrraddynamo', 'Bewegungsenergie'],
      ['Akku', 'chemische Energie'],
    ],
    why: 'Eine Solarzelle nutzt Licht, ein Dynamo die Drehbewegung des Rades und ein Akku die gespeicherte chemische Energie.',
    fw: 'Eine Spannungsquelle wandelt eine andere Energieform in elektrische Energie um und trennt dabei Ladungen. Je nach Bauart ist das chemische Energie, Bewegungsenergie oder Strahlungsenergie.',
  }),
  mc({
    key: 'k7lb2-u-nennspannung',
    q: 'Auf einer Taschenlampenbirne steht „3,8 V“. Was bedeutet diese Angabe?',
    right: 'Die Birne ist für den Betrieb an der Spannung 3,8 V gebaut (Nennspannung).',
    wrong: [
      'Die Birne verbraucht in jeder Sekunde 3,8 V.',
      'Die Birne liefert selbst eine Spannung von 3,8 V.',
      'Durch die Birne fließt immer genau 3,8 A.',
    ],
    why: 'Die Nennspannung ist die Spannung, für die das Bauteil ausgelegt ist. Spannung wird nicht verbraucht, und die Stromstärke wird in Ampere angegeben.',
    fw: 'Die Nennspannung ist die Spannung, für die ein Bauteil ausgelegt ist. Wird sie deutlich überschritten, kann das Bauteil überlastet und zerstört werden.',
  }),
  mc({
    key: 'k7lb2-u-spielzeug-kleinspannung',
    q: 'Warum werden Spielzeugeisenbahnen und ähnliches Spielzeug mit kleinen Spannungen unter 25 V betrieben?',
    right: 'Kleine Spannungen treiben durch den Körper nur sehr kleine, ungefährliche Ströme.',
    wrong: [
      'Bei kleinen Spannungen leuchten Lampen heller.',
      'Kleine Spannungen können keine Motoren antreiben.',
      'Bei kleiner Spannung fließt nie Strom, daher kann nichts passieren.',
    ],
    why: 'Die Gefahr hängt von der Stromstärke durch den Körper ab, und die wächst mit der Spannung. Bei kleinen Spannungen bleibt diese Stromstärke ungefährlich.',
    fw: 'Wechselspannungen unter 50 V gelten für den Menschen in der Regel als ungefährlich und heißen Schutzkleinspannung. Die Gefahr geht vom Strom durch den Körper aus, und der wächst mit der Spannung.',
  }),
  mc({
    key: 'k7lb2-u-wassermodell-spannung',
    q: 'Im Wassermodell des Stromkreises pumpt eine Pumpe Wasser durch ein geschlossenes Rohrsystem. Was entspricht darin der elektrischen Spannung?',
    right: 'der Druckunterschied, den die Pumpe erzeugt und der das Wasser antreibt',
    wrong: [
      'die Wassermenge, die pro Sekunde durch das Rohr strömt',
      'der Durchmesser des Rohres',
      'die Länge des Rohres',
    ],
    why: 'Der Druckunterschied treibt das Wasser an, so wie die Spannung die Ladungsträger. Die Wassermenge pro Sekunde entspricht dagegen der Stromstärke.',
    fw: 'Nur wenn ein Druckunterschied besteht und das Rohrsystem nicht verschlossen ist, strömt Wasser. Entsprechend treibt die Spannung den Strom im geschlossenen Kreis an.',
  }),
  ms({
    key: 'k7lb2-u-multi-zellenanordnungen',
    q: 'Mehrere Zellen mit je 1,5 V werden verschieden zusammengeschaltet. Welche Anordnungen liefern an den freien Polen die Spannung 3 V?',
    right: [
      'zwei Zellen gleichsinnig in Reihe (Plus an Minus)',
      'vier Zellen: drei gleichsinnig in Reihe, die vierte gegensinnig dazu',
    ],
    wrong: [
      'zwei Zellen gegensinnig in Reihe (Plus an Plus)',
      'zwei Zellen parallel',
      'drei Zellen gleichsinnig in Reihe',
    ],
    why: 'Zwei gleichsinnige Zellen ergeben 3 V. Bei vier Zellen heben die gegensinnige Zelle und eine gleichsinnige einander auf, es bleiben zwei Zellen mit zusammen 3 V.',
    fw: 'In einer Reihenschaltung von Quellen zählen gleichsinnige Zellen positiv und gegensinnige negativ. Zellen in Parallelschaltung ändern die Spannung nicht.',
  }),
  mc({
    key: 'k7lb2-u-schaltzeichen-pluspol',
    q: 'Woran erkennst du im Schaltzeichen einer Batterie den Pluspol?',
    right: 'Er liegt am langen, dünnen Strich.',
    wrong: [
      'Er liegt am kurzen, dicken Strich.',
      'Er liegt immer links im Schaltbild.',
      'Er ist mit einem Pfeil nach unten gekennzeichnet.',
    ],
    why: 'Im Schaltzeichen unterscheiden sich die beiden Pole durch Länge und Dicke der Striche. Der lange, dünne Strich ist der Pluspol.',
    fw: 'Das Schaltzeichen der Batterie besteht aus zwei verschieden langen Strichen, an denen man die beiden Pole unterscheidet. Beim Anschließen von Messgeräten ist diese Unterscheidung wichtig, weil der Pluspol zum Pluseingang des Gerätes führen muss.',
  }),
  (): Task =>
    withFw(
      meterReadTask({
        question: 'Ein Voltmeter ist an eine Flachbatterie angeschlossen. Lies die Spannung ab.',
        instrument: 'voltmeter',
        mode: 'read',
        min: 0,
        max: 6,
        majorStep: 1,
        minorStep: 0.2,
        unit: 'V',
        value: 4.4,
        range: 'Messbereich 0 … 6 V',
        solution: '4,4 V',
        explanation: 'Zwischen zwei Zahlenmarken (Abstand 1 V) liegen fünf Teilstriche, ein Teilstrich steht also für 0,2 V. Der Zeiger steht auf dem zweiten Teilstrich hinter der 4: 4,4 V.',
        dedupeKey: 'k7lb2-u-meter-lesen-4komma4v',
      }),
      'Ein Voltmeter zeigt die Spannung in Volt an. Man bestimmt zuerst, wie viel ein Teilstrich im Messbereich bedeutet, und zählt dann ab der nächsten Zahlenmarke.',
    ),
  (): Task =>
    withFw(
      meterReadTask({
        question: 'An einem Netzgerät soll die Spannung 11 V anliegen. Das Voltmeter hat den Messbereich 0 bis 15 V. Stelle den Zeiger so ein, wie er bei dieser Spannung stehen muss.',
        instrument: 'voltmeter',
        mode: 'set',
        min: 0,
        max: 15,
        majorStep: 5,
        minorStep: 1,
        unit: 'V',
        value: 11,
        range: 'Messbereich 0 … 15 V',
        solution: 'Zeiger bei 11 V',
        explanation: 'Zwischen zwei Zahlenmarken (Abstand 5 V) liegen fünf Teilstriche, ein Teilstrich steht also für 1 V. 11 V liegen einen Teilstrich hinter der 10.',
        dedupeKey: 'k7lb2-u-meter-einstellen-11v',
      }),
      'Die Skala eines Voltmeters ist in Volt beschriftet. Beim Einstellen zählt man die Teilstriche ab der nächsten Zahlenmarke, bis der gewünschte Wert erreicht ist.',
    ),
)

// ─── ph-k7-lb2-strom__neu: Stromstärke und Spannung in Stromkreisen ───────────

const stromNeu: Topic['generate'] = mixedVariants(
  val({
    key: 'k7lb2-s-strom-vor-hinter-lampe',
    q: 'In einem einfachen Stromkreis zeigt ein Amperemeter vor der Lampe 0,45 A. Welche Stromstärke zeigt ein zweites Amperemeter, das hinter der Lampe im selben Draht eingebaut wird? Gib den Wert in Ampere an.',
    value: 0.45,
    unit: 'A',
    kind: 'decimal',
    eps: 1e-4,
    why: 'Im unverzweigten Kreis ist die Stromstärke überall gleich. Die Lampe verbraucht keine Ladung, sie wandelt nur elektrische Energie in Licht und Wärme um.',
    fw: 'Die Ladungsträger fließen im geschlossenen Kreis weiter und gehen in der Lampe nicht verloren. Deshalb ist die Stromstärke vor und hinter dem Verbraucher gleich groß; verbraucht wird elektrische Energie, nicht der Strom.',
  }),
  mc({
    key: 'k7lb2-s-batterie-leer',
    q: 'Eine Taschenlampe leuchtet nicht mehr, weil die Batterie „leer“ ist. Was ist damit gemeint?',
    right: 'Die gespeicherte chemische Energie ist aufgebraucht; die Ladungsträger sind weiterhin im Stromkreis vorhanden.',
    wrong: [
      'Alle Elektronen sind aus der Batterie herausgeflossen und verbraucht.',
      'Die Lampe hat die Ladung der Batterie gespeichert.',
      'Der Draht ist von den Elektronen leer gelaufen.',
    ],
    why: 'Die Batterie liefert nicht die Elektronen, sondern die Energie, die sie antreibt. Sind die chemischen Vorräte aufgebraucht, fehlt die Spannung.',
    fw: 'Eine Batterie wandelt chemische Energie in elektrische Energie um und erzeugt dadurch die Spannung. Ist die chemische Energie aufgebraucht, kann sie keine ausreichende Spannung mehr liefern, obwohl die Elektronen im Draht noch alle vorhanden sind.',
  }),
  mc({
    key: 'k7lb2-s-kurzschluss-pole',
    q: 'Die beiden Pole einer Batterie werden direkt durch ein kurzes Kabel verbunden. Was ist zu erwarten?',
    right: 'Es fließt eine sehr große Stromstärke; Kabel und Batterie erhitzen sich stark.',
    wrong: [
      'Es fließt kein Strom, weil kein Verbraucher im Kreis ist.',
      'Die Batterie lädt sich dabei auf.',
      'Die Spannung der Batterie wächst unbegrenzt an.',
    ],
    why: 'Ohne Verbraucher ist der Widerstand im Kreis sehr klein, und die Stromstärke wird sehr groß. Die starke Erwärmung kann Kabel schmelzen und einen Brand auslösen.',
    fw: 'Bei einem Kurzschluss fehlt der Widerstand eines Verbrauchers im Kreis. Die Stromstärke wird sehr groß, und die starke Erwärmung kann Leitungen schmelzen und Brände verursachen.',
  }),
  mc({
    key: 'k7lb2-s-schmelzsicherung',
    q: 'Wozu dient eine Schmelzsicherung in einem Stromkreis?',
    right: 'Sie unterbricht den Kreis, wenn die Stromstärke zu groß wird.',
    wrong: [
      'Sie erhöht die Spannung bei Bedarf.',
      'Sie hält die Stromstärke immer gleich.',
      'Sie speichert Ladung für den Notfall.',
    ],
    why: 'In der Sicherung schmilzt bei zu großer Stromstärke ein dünner Draht. Der Kreis öffnet sich, und Leitungen und Geräte werden vor Überhitzung geschützt.',
    fw: 'In einer Schmelzsicherung befindet sich ein dünner Draht, der bei zu großer Stromstärke durchschmilzt. Dadurch öffnet sich der Kreis, bevor die Leitungen gefährlich heiß werden.',
  }),
  mc({
    key: 'k7lb2-s-zweite-zelle-reihe',
    q: 'Eine Glühlampe leuchtet an einer Zelle nur schwach. Man schaltet eine zweite gleiche Zelle gleichsinnig in Reihe dazu. Was geschieht?',
    right: 'Die Spannung wächst, die Stromstärke wächst, und die Lampe leuchtet heller.',
    wrong: [
      'Die Lampe leuchtet gleich hell, nur länger.',
      'Die Lampe wird dunkler, weil sich die Zellen gegenseitig bremsen.',
      'Die Stromstärke bleibt gleich, nur die Spannung wächst.',
    ],
    why: 'Zwei Zellen in Reihe liefern die doppelte Spannung. An derselben Lampe wächst die Stromstärke, und sie leuchtet heller.',
    fw: 'Bei gleichem Widerstand wächst die Stromstärke mit der Spannung. Mehr Stromstärke durch den Glühfaden bedeutet mehr Wärme und Licht.',
  }),
  mc({
    key: 'k7lb2-s-schalterposition',
    q: 'In einem einfachen Stromkreis mit Batterie, Lampe und Schalter kann der Schalter vor oder hinter der Lampe sitzen. Welchen Unterschied macht das?',
    right: 'Keinen: Der geschlossene Kreis wird an jeder Stelle gleichermaßen unterbrochen.',
    wrong: [
      'Nur wenn der Schalter hinter der Lampe sitzt, ist der Strom unterbrochen.',
      'Sitzt der Schalter vor der Lampe, leuchtet sie bei geöffnetem Schalter noch schwach.',
      'Der Schalter muss direkt an der Batterie sitzen, sonst funktioniert er nicht.',
    ],
    why: 'Ein Strom kann nur in einem geschlossenen Kreis fließen. Öffnet man den Schalter an irgendeiner Stelle, ist der gesamte Kreis unterbrochen.',
    fw: 'Der Stromkreis ist eine geschlossene Schleife. Eine Unterbrechung an einer beliebigen Stelle stoppt den Strom im ganzen Kreis, nicht nur in einem Teil.',
  }),
  mc({
    key: 'k7lb2-s-duenne-stelle',
    q: 'Ein Draht in einem einfachen Stromkreis ist an einer Stelle viel dünner als sonst. Wie groß ist dort die Stromstärke im Vergleich zu den dickeren Stellen?',
    right: 'genauso groß, denn in jeder Sekunde fließt durch jeden Querschnitt dieselbe Ladung',
    wrong: [
      'größer, weil die Elektronen sich durchquetschen müssen',
      'kleiner, weil dort weniger Platz ist',
      'null, weil die dünne Stelle den Strom stoppt',
    ],
    why: 'Im unverzweigten Kreis geht keine Ladung verloren. Durch jeden Querschnitt fließt in jeder Sekunde dieselbe Ladung, auch durch die dünne Stelle.',
    fw: 'Wie bei einem Wasserrohr, das stellenweise enger ist, strömt durch jeden Querschnitt in gleicher Zeit gleich viel hindurch. In der engen Stelle bewegen sich die Teilchen schneller, die Stromstärke bleibt aber gleich.',
  }),
  ms({
    key: 'k7lb2-s-multi-bedingungen',
    q: 'Was muss gegeben sein, damit in einem Draht dauerhaft Strom fließt?',
    right: [
      'eine Spannungsquelle im Kreis',
      'ein geschlossener Stromkreis',
      'frei bewegliche Ladungsträger im Leiter',
    ],
    wrong: [
      'ein geöffneter Schalter',
      'mindestens zwei Lampen im Kreis',
      'ein Draht aus Kunststoff',
    ],
    why: 'Es braucht einen Antrieb (Spannungsquelle), einen durchgehenden Weg (geschlossener Kreis) und bewegliche Ladungsträger (Leiter). Lampenzahl und Schalterstellung ändern daran nichts.',
    fw: 'Ein dauerhafter Strom setzt eine Spannungsquelle, einen geschlossenen Kreis und frei bewegliche Ladungsträger voraus. Fehlt eine dieser Bedingungen, fließt kein Strom.',
  }),
  srt({
    key: 'k7lb2-s-sort-einschalten',
    q: 'Eine Taschenlampe wird eingeschaltet. Ordne die Vorgänge in der Reihenfolge, in der sie ablaufen.',
    inOrder: [
      'Der Schalter wird geschlossen, der Stromkreis ist nun geschlossen.',
      'Die Spannung der Batterie wirkt auf alle Leitungselektronen im Kreis.',
      'Die Leitungselektronen setzen sich in Bewegung: Es fließt Strom.',
      'In der Glühwendel wird elektrische Energie in Wärme und Licht umgewandelt, die Lampe leuchtet.',
    ],
    why: 'Erst der geschlossene Kreis ermöglicht, dass die Spannung die Elektronen antreibt. Der entstehende Strom heizt die Glühwendel auf, bis sie leuchtet.',
    fw: 'Die Ursache des Stroms ist die Spannung der Quelle, seine Voraussetzung der geschlossene Kreis. Die Wirkung im Verbraucher, etwa Wärme und Licht, folgt aus dem fließenden Strom.',
  }),
  ce({
    key: 'k7lb2-s-aenderung-wirkung',
    q: 'Ein Stromkreis enthält eine Batterie und eine Lampe. Ordne jeder Änderung die Wirkung zu.',
    pairs: [
      ['Schalter öffnen', 'Stromstärke null'],
      ['zweite gleiche Lampe in Reihe dazuschalten', 'Stromstärke sinkt, die Lampen leuchten schwächer'],
      ['zweite gleiche Lampe parallel dazuschalten', 'Die Quelle liefert insgesamt mehr Strom'],
      ['Draht parallel zur Lampe legen', 'Lampe erlischt, der Strom fließt fast nur durch den Draht'],
    ],
    leftTitle: 'Änderung',
    rightTitle: 'Wirkung',
    why: 'Ein offener Schalter unterbricht den Kreis. Eine Lampe in Reihe erhöht den Gesamtwiderstand, eine parallele Lampe öffnet einen zusätzlichen Weg, und ein Draht über der Lampe schließt sie kurz.',
    fw: 'Die Stromstärke hängt von der Spannung und vom Gesamtwiderstand des Kreises ab. Zusätzlicher Widerstand in Reihe verkleinert den Strom, ein zusätzlicher paralleler Weg vergrößert den Gesamtstrom.',
  }),
  pm({
    key: 'k7lb2-s-paare-groessen',
    q: 'Ordne jeder elektrischen Größe zu, was sie beschreibt.',
    pairs: [
      ['Stromstärke I', 'Ladung, die pro Sekunde durch den Querschnitt fließt'],
      ['Spannung U', 'Antrieb, der die Ladungsträger durch den Kreis treibt'],
      ['Ladung Q', 'Menge der transportierten Ladung (Einheit Coulomb)'],
      ['Widerstand R', 'Maß dafür, wie stark ein Bauteil den Stromfluss hemmt'],
    ],
    why: 'Spannung ist die Ursache, Stromstärke die Wirkung. Die Ladung ist die transportierte Menge, und der Widerstand bestimmt, wie viel Strom bei gegebener Spannung fließt.',
    fw: 'Die elektrischen Grundgrößen haben unterschiedliche Aufgaben. Die Spannung (V) treibt an, die Stromstärke (A) misst den Ladungsfluss, die Ladung (C) die transportierte Menge und der Widerstand (Ω) die Hemmung.',
  }),
  pm({
    key: 'k7lb2-s-paare-wassermodell',
    q: 'Der Stromkreis lässt sich mit einem Wasserkreislauf vergleichen. Ordne jedem Teil des Wassermodells das elektrische Gegenstück zu.',
    pairs: [
      ['Pumpe', 'Spannungsquelle'],
      ['Rohrleitung', 'Leitung'],
      ['Wasserstrom', 'elektrischer Strom'],
      ['Absperrhahn', 'Schalter'],
    ],
    why: 'Die Pumpe erzeugt den Druckunterschied wie die Quelle die Spannung. Der Hahn unterbricht den Wasserstrom, so wie der Schalter den Kreis unterbricht.',
    fw: 'Im Wassermodell entsprechen Pumpe, Rohr, Wasserstrom und Hahn der Quelle, der Leitung, dem Strom und dem Schalter. Das Modell zeigt gut, dass der Strom einen Antrieb und einen geschlossenen Weg braucht.',
  }),
  (): Task =>
    withFw(
      circuitBuildTask({
        question:
          'Baue einen Stromkreis, in dem der Schalter S1 die Lampe L1 ein- und ausschaltet. Die Batterie darf dabei nie ohne Verbraucher überbrückt sein.',
        cols: SERIES_EXAMPLE.cols,
        rows: SERIES_EXAMPLE.rows,
        stock: [...SERIES_EXAMPLE.stock.filter((s) => typeof s === 'string' || s.id !== 'L2'), { kind: 'wire', id: 'w2' }],
        requires: [
          { type: 'closedLoop', through: ['L1', 'S1'] },
          { type: 'series', a: 'S1', b: 'L1' },
          { type: 'switchControls', switch: 'S1', target: 'L1', only: true },
        ],
        reference: SERIES_EXAMPLE.reference,
        solution: 'Batterie, Schalter S1 und Lampe L1 liegen in einem einzigen geschlossenen Kreis hintereinander.',
        explanation:
          'Nur in einem geschlossenen Kreis fließt Strom. Der Schalter liegt dabei im selben Stromweg wie die Lampe, sodass er den ganzen Kreis öffnet oder schließt. Ein Draht direkt über Batterie oder Lampe wäre ein Kurzschluss mit sehr großer Stromstärke.',
        dedupeKey: 'k7lb2-s-bau-schalter-lampe',
      }),
      'Ein einfacher Stromkreis besteht aus Quelle, Verbraucher und Schalter in einer geschlossenen Schleife. Verbindet man die Pole der Quelle ohne Verbraucher direkt, entsteht ein Kurzschluss mit sehr großer Stromstärke, der Leitungen überhitzen kann.',
    ),
  (): Task =>
    withFw(
      circuitBuildTask({
        question:
          'Baue einen Stromkreis, in dem ein Motor M1 läuft, solange der Schalter S1 geschlossen ist. Achte darauf, dass kein Kurzschluss entsteht.',
        cols: SERIES_EXAMPLE.cols,
        rows: SERIES_EXAMPLE.rows,
        stock: [
          { kind: 'battery', id: 'B' },
          { kind: 'switch', id: 'S1', label: 'S1' },
          { kind: 'motor', id: 'M1', label: 'M1' },
          { kind: 'wire', id: 'w1' },
          { kind: 'wire', id: 'w2' },
          { kind: 'corner', id: 'c1' },
          { kind: 'corner', id: 'c2' },
          { kind: 'corner', id: 'c3' },
          { kind: 'corner', id: 'c4' },
        ],
        requires: [
          { type: 'closedLoop', through: ['M1', 'S1'] },
          { type: 'switchControls', switch: 'S1', target: 'M1', only: true },
        ],
        reference: SERIES_EXAMPLE.reference.map((p) => (p.id === 'L1' ? { ...p, id: 'M1' } : p)),
        solution: 'Batterie, Schalter S1 und Motor M1 bilden zusammen einen geschlossenen Kreis.',
        explanation:
          'Der Motor läuft nur, wenn Strom durch ihn fließt, also bei geschlossenem Kreis. Deshalb muss der Schalter im selben Kreis liegen. Ein Draht, der den Motor umgeht, würde die Batterie kurzschließen.',
        dedupeKey: 'k7lb2-s-bau-schalter-motor',
      }),
      'Ein Verbraucher wie ein Motor arbeitet nur, wenn ein geschlossener Stromkreis mit einer Quelle besteht. Ein Schalter im Kreis unterbricht den Strom, wenn er geöffnet wird; ein Kurzschluss muss immer vermieden werden.',
    ),
)

// ─── ph-k7-lb2-ohm__neu: Ohmsches Gesetz ──────────────────────────────────────

const kennlinie = (x2: number, y2: number, xMax: number, yMax: number, id: string): CoordinateScene => ({
  xRange: [0, xMax],
  yRange: [0, yMax],
  snap: 'integer',
  objects: [{ id, kind: 'line', x1: 0, y1: 0, x2, y2 }],
})

const ohmNeu: Topic['generate'] = mixedVariants(
  (): Task => ({
    ...coordinateDrawTask({
      question:
        'Ein Widerstand von 2 Ω wird an verschiedene Spannungen angeschlossen. Zeichne seine Kennlinie ins Diagramm (Spannung U in V waagerecht, Stromstärke I in A senkrecht).',
      solutionScene: kennlinie(4, 2, 8, 4, 'kennlinie-2ohm'),
      solution: 'Gerade durch den Ursprung und den Punkt (4 | 2)',
      explanation: 'Bei 2 V fließt 1 A, bei 4 V sind es 2 A und bei 8 V sind es 4 A. Alle Punkte liegen auf einer Geraden durch den Ursprung.',
      allowedTools: ['select', 'line', 'delete'],
      instruction: 'Wähle das Werkzeug „Gerade“ und setze zwei Punkte auf der Kennlinie.',
    }),
    dedupeKey: 'k7lb2-r-kennlinie-2ohm',
    fachwissen: {
      text: 'Für einen ohmschen Widerstand ist die Stromstärke proportional zur Spannung. Seine Kennlinie ist eine Gerade durch den Ursprung, deren Steigung I/U gleich 1/R ist.',
    },
  }),
  (): Task => ({
    ...coordinateDrawTask({
      question:
        'Ein Widerstand von 4 Ω wird an verschiedene Spannungen angeschlossen. Zeichne seine Kennlinie ins Diagramm (Spannung U in V waagerecht, Stromstärke I in A senkrecht).',
      solutionScene: kennlinie(8, 2, 8, 3, 'kennlinie-4ohm'),
      solution: 'Gerade durch den Ursprung und den Punkt (8 | 2)',
      explanation: 'Bei 4 V fließt 1 A, bei 8 V sind es 2 A. Die Gerade verläuft flacher als bei einem kleineren Widerstand.',
      allowedTools: ['select', 'line', 'delete'],
      instruction: 'Wähle das Werkzeug „Gerade“ und setze zwei Punkte auf der Kennlinie.',
    }),
    dedupeKey: 'k7lb2-r-kennlinie-4ohm',
    fachwissen: {
      text: 'Je größer der Widerstand, desto flacher verläuft die Kennlinie im Diagramm mit U waagerecht und I senkrecht. Bei einem größeren Widerstand fließt bei gleicher Spannung weniger Strom.',
    },
  }),
  (): Task => ({
    ...coordinateDrawTask({
      question:
        'Bei einem Widerstand wurde gemessen: Bei der Spannung 6 V fließt die Stromstärke 1 A. Zeichne die Kennlinie dieses Widerstands ins Diagramm (Spannung U in V waagerecht, Stromstärke I in A senkrecht).',
      solutionScene: kennlinie(6, 1, 8, 3, 'kennlinie-messpunkt'),
      solution: 'Gerade durch den Ursprung und den Punkt (6 | 1)',
      explanation: 'Bei einem ohmschen Widerstand liegen alle Messpunkte auf einer Geraden durch den Ursprung. Man verbindet also den Ursprung mit dem Messpunkt (6 | 1).',
      allowedTools: ['select', 'line', 'delete'],
      instruction: 'Wähle das Werkzeug „Gerade“ und setze zwei Punkte auf der Kennlinie.',
    }),
    dedupeKey: 'k7lb2-r-kennlinie-messpunkt',
    fachwissen: {
      text: 'Ohne Spannung fließt kein Strom, deshalb geht die Kennlinie eines ohmschen Widerstands durch den Ursprung. Ein einziger Messpunkt genügt daher, um die ganze Gerade festzulegen.',
    },
  }),
  (): Task =>
    coordinateClickTask({
      question:
        'Ein Widerstand hat den Wert 3 Ω. Trage im Diagramm (Spannung U in V waagerecht, Stromstärke I in A senkrecht) die Messpunkte für die Spannungen 3 V, 6 V und 9 V ein.',
      x: 3,
      y: 1,
      points: [
        { x: 3, y: 1 },
        { x: 6, y: 2 },
        { x: 9, y: 3 },
      ],
      xRange: [0, 10],
      yRange: [0, 4],
      solution: 'Punkte (3 | 1), (6 | 2) und (9 | 3)',
      explanation: 'Aus I = U / R folgt: 3 V / 3 Ω = 1 A, 6 V / 3 Ω = 2 A und 9 V / 3 Ω = 3 A. Die drei Punkte liegen auf einer Geraden durch den Ursprung.',
      instruction: 'Tippe die drei Punkte im Koordinatensystem an:',
      dedupeKey: 'k7lb2-r-messpunkte-3ohm',
      fachwissen: {
        text: 'Jede Messung ergibt ein Wertepaar aus Spannung und Stromstärke, das als Punkt im Diagramm eingetragen wird. Bei einem ohmschen Widerstand liegen alle Punkte auf einer Geraden durch den Ursprung.',
      },
    }),
  (): Task =>
    coordinateClickTask({
      question:
        'Ein 4-Ω-Widerstand liegt an der Spannung 8 V. Markiere im Diagramm (Spannung U in V waagerecht, Stromstärke I in A senkrecht) den Punkt, der diesen Betriebszustand beschreibt.',
      x: 8,
      y: 2,
      xRange: [0, 10],
      yRange: [0, 4],
      solution: 'Punkt (8 | 2)',
      explanation: 'Die Stromstärke beträgt I = U / R = 8 V / 4 Ω = 2 A. Der Punkt hat also die Koordinaten U = 8 V und I = 2 A.',
      instruction: 'Tippe auf den gesuchten Punkt im Koordinatensystem:',
      dedupeKey: 'k7lb2-r-betriebspunkt-4ohm',
      fachwissen: {
        text: 'Ein Betriebszustand wird durch Spannung und Stromstärke zugleich festgelegt. Mit dem Ohmschen Gesetz I = U/R lässt sich die Stromstärke aus der Spannung berechnen und der Punkt im Diagramm eintragen.',
      },
    }),
  val({
    key: 'k7lb2-r-messreihe-widerstand',
    q: 'An einem Widerstand wurden diese Wertepaare gemessen: 3 V mit 0,15 A, 6 V mit 0,30 A und 9 V mit 0,45 A. Berechne den Widerstand.',
    value: 20,
    unit: 'Ω',
    kind: 'integer',
    why: 'Der Quotient U / I ist immer gleich: 3 V / 0,15 A = 6 V / 0,30 A = 9 V / 0,45 A = 20 Ω.',
    fw: 'Bei einem ohmschen Widerstand ist der Quotient aus Spannung und Stromstärke konstant. Dieser Quotient ist der Widerstand, R = U/I, mit der Einheit Ohm.',
  }),
  mc({
    key: 'k7lb2-r-steilere-kennlinie',
    q: 'In einem Diagramm (Spannung U waagerecht, Stromstärke I senkrecht) sind die Kennlinien zweier Widerstände A und B eingezeichnet. Die Kennlinie von A verläuft steiler als die von B. Welche Aussage stimmt?',
    right: 'Widerstand B ist größer, denn bei gleicher Spannung fließt durch B weniger Strom.',
    wrong: [
      'Widerstand A ist größer, denn seine Kennlinie ist steiler.',
      'Beide Widerstände sind gleich groß, weil beide Geraden durch den Ursprung gehen.',
      'Das lässt sich ohne Zahlenwerte nicht sagen.',
    ],
    why: 'Bei gleicher Spannung gehört zur steileren Geraden die größere Stromstärke. Wo mehr Strom fließt, ist der Widerstand kleiner, also hat A den kleineren Widerstand.',
    fw: 'Im Diagramm mit U waagerecht und I senkrecht ist die Steigung der Kennlinie gleich 1/R. Je steiler die Gerade verläuft, desto kleiner ist der Widerstand.',
  }),
  mc({
    key: 'k7lb2-r-gluehlampe-kennlinie',
    q: 'Bei einer Glühlampe wächst die Stromstärke weniger stark als die Spannung, wenn man die Spannung erhöht. Wie lässt sich das erklären?',
    right: 'Mit der Spannung steigt die Temperatur des Glühfadens und damit sein Widerstand.',
    wrong: [
      'Die Lampe verbraucht bei hoher Spannung einen Teil des Stroms.',
      'Bei höherer Spannung werden die Elektronen langsamer.',
      'Die Glühlampe ist ein Isolator, der erst bei hoher Spannung leitet.',
    ],
    why: 'Der Draht wird bei größerer Spannung heißer, und sein Widerstand wächst. Die Kennlinie ist deshalb keine Gerade durch den Ursprung.',
    fw: 'Der Widerstand vieler Metalle steigt mit der Temperatur, weil die Atomrümpfe stärker schwingen und die Elektronen mehr behindern. Ein heißer Glühfaden ist deshalb kein ohmscher Widerstand.',
  }),
  val({
    key: 'k7lb2-r-tauchsieder-widerstand',
    q: 'Durch den Heizdraht eines Tauchsieders fließt an der Spannung 230 V die Stromstärke 4 A. Berechne den Widerstand des Heizdrahts.',
    value: 57.5,
    unit: 'Ω',
    kind: 'decimal',
    eps: 0.01,
    why: 'R = U / I = 230 V / 4 A = 57,5 Ω.',
    fw: 'Der Widerstand ist der Quotient aus Spannung und Stromstärke, R = U/I. Je größer er ist, desto kleiner ist bei gleicher Spannung die Stromstärke.',
  }),
  val({
    key: 'k7lb2-r-spannung-470ohm',
    q: 'Durch einen Widerstand von 470 Ω soll die Stromstärke 20 mA fließen. Welche Spannung ist dafür nötig? Gib die Spannung in Volt an.',
    value: 9.4,
    unit: 'V',
    kind: 'decimal',
    eps: 0.01,
    why: 'Die Stromstärke ist 20 mA = 0,02 A. Damit ergibt sich U = R · I = 470 Ω · 0,02 A = 9,4 V.',
    fw: 'Aus R = U/I folgt U = R · I. Bei Stromstärken in Milliampere rechnet man zuerst in Ampere um, damit die Einheiten zusammenpassen.',
  }),
  val({
    key: 'k7lb2-r-proportional-160ma',
    q: 'Durch einen ohmschen Widerstand fließen bei der Spannung 5 V genau 100 mA. Welche Stromstärke fließt bei 8 V? Gib den Wert in Milliampere an.',
    value: 160,
    unit: 'mA',
    kind: 'integer',
    why: 'Die Spannung wird mit 8/5 = 1,6 multipliziert, also auch die Stromstärke: 100 mA · 1,6 = 160 mA. Rechnerisch ist R = 5 V / 0,1 A = 50 Ω und I = 8 V / 50 Ω = 0,16 A.',
    fw: 'Bei einem ohmschen Widerstand sind Spannung und Stromstärke proportional. Wird die Spannung mit einem Faktor multipliziert, gilt derselbe Faktor für die Stromstärke.',
  }),
  mc({
    key: 'k7lb2-r-draht-laenge',
    q: 'Zwei Drähte bestehen aus demselben Material und sind gleich dick. Draht A ist doppelt so lang wie Draht B. Wie vergleichen sich ihre Widerstände?',
    right: 'Der Widerstand von A ist doppelt so groß wie der von B.',
    wrong: [
      'Der Widerstand von A ist halb so groß wie der von B.',
      'Beide Widerstände sind gleich groß.',
      'Der Widerstand von A ist viermal so groß wie der von B.',
    ],
    why: 'Ein doppelt so langer Draht bietet den Elektronen einen doppelt so langen Weg. Der Widerstand ist proportional zur Länge.',
    fw: 'Der Widerstand eines Drahtes wächst mit seiner Länge und sinkt mit seinem Querschnitt. Außerdem hängt er vom Material ab: Kupfer leitet viel besser als Eisen.',
  }),
  mc({
    key: 'k7lb2-r-widerstand-halbieren',
    q: 'Welche Änderung halbiert den Widerstand eines Drahtes?',
    right: 'gleiche Länge und gleiches Material, aber doppelt so großer Querschnitt',
    wrong: [
      'doppelt so lange Leitung bei gleichem Querschnitt',
      'halb so großer Querschnitt bei gleicher Länge',
      'doppelte Länge und zugleich doppelter Querschnitt',
    ],
    why: 'Bei doppelter Querschnittsfläche haben die Elektronen doppelt so viel Platz, der Widerstand halbiert sich. Doppelte Länge und doppelter Querschnitt heben sich dagegen auf.',
    fw: 'Der Widerstand ist proportional zur Länge und umgekehrt proportional zur Querschnittsfläche. Verdoppelt man nur die Fläche, so halbiert sich der Widerstand; verdoppelt man Länge und Fläche zugleich, bleibt er gleich.',
  }),
  srt({
    key: 'k7lb2-r-sort-stromstaerke',
    q: 'An dieselbe Spannungsquelle werden nacheinander vier Widerstände angeschlossen. Ordne sie nach der Stromstärke, die jeweils fließt. Beginne mit der größten Stromstärke.',
    inOrder: ['R = 3 Ω', 'R = 6 Ω', 'R = 0,012 kΩ', 'R = 24 Ω'],
    why: 'Bei gleicher Spannung fließt durch den kleinsten Widerstand der größte Strom. 0,012 kΩ entsprechen 12 Ω, die Reihenfolge der Widerstände ist daher 3 Ω, 6 Ω, 12 Ω, 24 Ω.',
    fw: 'Bei fester Spannung ist die Stromstärke umgekehrt proportional zum Widerstand, I = U/R. Der kleinste Widerstand lässt deshalb den größten Strom durch.',
  }),
)

// ─── ph-k7-lb2-reihe__neu: Reihenschaltung ────────────────────────────────────

const reiheNeu: Topic['generate'] = mixedVariants(
  val({
    key: 'k7lb2-ser-teilspannung-lampe2',
    q: 'Zwei Lampen sind in Reihe an eine 9-V-Batterie angeschlossen. Ein Voltmeter an Lampe 1 zeigt 5,5 V. Welche Spannung liegt an Lampe 2? Gib den Wert in Volt an.',
    value: 3.5,
    unit: 'V',
    kind: 'decimal',
    eps: 1e-4,
    why: 'Die Teilspannungen ergeben zusammen die Quellenspannung: U = U₁ + U₂. Also ist U₂ = 9 V − 5,5 V = 3,5 V.',
    fw: 'In der Reihenschaltung teilt sich die Quellenspannung auf die Verbraucher auf: U = U₁ + U₂. Die Teilspannungen ergeben zusammen immer die Spannung der Quelle.',
  }),
  val({
    key: 'k7lb2-ser-lichterkette',
    q: 'Eine Lichterkette besteht aus 20 gleichen Lampen, die in Reihe an der Netzspannung 230 V betrieben werden. Welche Spannung liegt an einer einzelnen Lampe? Gib den Wert in Volt an.',
    value: 11.5,
    unit: 'V',
    kind: 'decimal',
    eps: 1e-4,
    why: 'Gleiche Lampen teilen sich die Spannung zu gleichen Teilen: 230 V : 20 = 11,5 V.',
    fw: 'Gleiche Verbraucher in Reihe teilen die Spannung gleichmäßig unter sich auf. Deshalb genügen Lampen mit kleiner Nennspannung, wenn man genügend viele hintereinanderschaltet.',
  }),
  val({
    key: 'k7lb2-ser-spannungsteiler',
    q: 'Zwei Widerstände R₁ = 100 Ω und R₂ = 200 Ω liegen in Reihe an 9 V. Welche Spannung fällt am Widerstand R₂ ab? Gib den Wert in Volt an.',
    value: 6,
    unit: 'V',
    kind: 'integer',
    why: 'Der Gesamtwiderstand beträgt 300 Ω, die Stromstärke I = 9 V / 300 Ω = 0,03 A. Damit ist U₂ = 200 Ω · 0,03 A = 6 V; die Spannung teilt sich im Verhältnis 1 : 2.',
    fw: 'In der Reihenschaltung ist die Stromstärke überall gleich, deshalb fällt am größeren Widerstand die größere Teilspannung ab. Die Teilspannungen verhalten sich wie die Widerstände, U₁ : U₂ = R₁ : R₂.',
  }),
  val({
    key: 'k7lb2-ser-stromstaerke-reihe',
    q: 'Zwei Widerstände mit 15 Ω und 25 Ω liegen in Reihe an einer Quelle mit 8 V. Welche Stromstärke fließt im Kreis? Gib den Wert in Ampere an.',
    value: 0.2,
    unit: 'A',
    kind: 'decimal',
    eps: 1e-4,
    why: 'Der Gesamtwiderstand ist R = 15 Ω + 25 Ω = 40 Ω. Damit ist I = U / R = 8 V / 40 Ω = 0,2 A.',
    fw: 'Zuerst bestimmt man den Gesamtwiderstand R = R₁ + R₂, danach die Stromstärke I = U/R. Diese Stromstärke fließt durch beide Widerstände.',
  }),
  mc({
    key: 'k7lb2-ser-dritte-lampe',
    q: 'Zwei gleiche Glühlampen leuchten in Reihe an einer Batterie. Nun wird eine dritte gleiche Lampe mit in Reihe geschaltet. Wie verändert sich die Helligkeit?',
    right: 'Alle drei Lampen leuchten schwächer als vorher die beiden, weil die Stromstärke sinkt.',
    wrong: [
      'Alle Lampen leuchten heller, weil mehr Lampen mehr Licht liefern.',
      'Die ersten beiden Lampen leuchten unverändert, die dritte schwächer.',
      'Nur die dritte Lampe leuchtet, die anderen erlöschen.',
    ],
    why: 'Mit jeder Lampe mehr in Reihe steigt der Gesamtwiderstand und die Stromstärke sinkt. Da die Stromstärke überall gleich ist, werden alle Lampen gleichermaßen dunkler.',
    fw: 'Jede zusätzliche Lampe in Reihe erhöht den Gesamtwiderstand, die Stromstärke im Kreis nimmt ab. Weil sie überall gleich groß ist, betrifft das alle Lampen im selben Maß.',
  }),
  mc({
    key: 'k7lb2-ser-lampe-ueberbrueckt',
    q: 'Zwei gleiche Lampen leuchten in Reihe an einer Batterie. Eine der beiden Lampen wird durch einen Draht überbrückt (kurzgeschlossen). Was geschieht mit der anderen Lampe?',
    right: 'Sie leuchtet heller, weil nun die ganze Spannung an ihr liegt; die überbrückte Lampe erlischt.',
    wrong: [
      'Sie erlischt ebenfalls, weil der Stromkreis unterbrochen ist.',
      'Sie leuchtet unverändert hell.',
      'Sie leuchtet dunkler, weil der Draht Strom abzweigt.',
    ],
    why: 'Der Draht hat fast keinen Widerstand, deshalb fällt an der überbrückten Lampe kaum Spannung ab. Die andere Lampe erhält die gesamte Quellenspannung, und die Stromstärke steigt.',
    fw: 'Eine überbrückte Lampe wird kurzgeschlossen, an ihr liegt (fast) keine Spannung mehr. Die verbleibende Lampe erhält die gesamte Quellenspannung, sodass die Stromstärke steigt.',
  }),
  mc({
    key: 'k7lb2-ser-sicherung-in-reihe',
    q: 'Warum wird die Schmelzsicherung eines Geräts in Reihe zum Gerät geschaltet?',
    right: 'Der gesamte Strom des Geräts muss durch sie fließen, nur dann kann sie ihn bei Überlast unterbrechen.',
    wrong: [
      'Sie soll sich die Spannung mit dem Gerät teilen, damit das Gerät weniger Spannung bekommt.',
      'In Reihe ist die Stromstärke im Gerät immer kleiner als in der Sicherung.',
      'Nur in Reihe kann die Sicherung die Spannung des Geräts messen.',
    ],
    why: 'In einer Reihenschaltung fließt durch alle Bauteile dieselbe Stromstärke. Die Sicherung erfasst so den gesamten Strom des Geräts und unterbricht den Kreis, wenn er zu groß wird.',
    fw: 'Die Stromstärke ist in einer Reihenschaltung überall gleich, also fließt durch die Sicherung genau die Stromstärke des Geräts. Schmilzt der Draht der Sicherung, ist der gesamte Kreis unterbrochen.',
  }),
  ms({
    key: 'k7lb2-ser-multi-aussagen',
    q: 'Zwei verschieden große Widerstände sind in Reihe an eine Quelle angeschlossen. Welche Aussagen sind richtig?',
    right: [
      'Durch beide Widerstände fließt dieselbe Stromstärke.',
      'Die Teilspannungen ergeben zusammen die Quellenspannung.',
      'Am größeren Widerstand fällt die größere Teilspannung ab.',
    ],
    wrong: [
      'An beiden Widerständen liegt stets dieselbe Spannung.',
      'Die Teilstromstärken addieren sich zur Gesamtstromstärke.',
      'Der Gesamtwiderstand ist kleiner als jeder Einzelwiderstand.',
    ],
    why: 'In der Reihenschaltung gilt: gleicher Strom, addierte Teilspannungen und addierte Widerstände. Teilströme addieren sich dagegen nur in der Parallelschaltung.',
    fw: 'In der Reihenschaltung ist die Stromstärke überall gleich, die Spannungen addieren sich, und auch die Widerstände addieren sich. Der Gesamtwiderstand ist daher größer als jeder Einzelwiderstand.',
  }),
  (): Task => ({
    ...numberLineTask({
      question:
        'Zwei Widerstände R₁ = 150 Ω und R₂ = 50 Ω liegen in Reihe an einer 12-V-Quelle. Markiere auf der Zahlengeraden die Spannung, die ein Voltmeter am Widerstand R₂ anzeigt.',
      min: 0,
      max: 12,
      step: 0.5,
      decimals: 1,
      labelStep: 2,
      value: 3,
      solution: '3 V',
      explanation: 'Die Stromstärke ist I = 12 V / 200 Ω = 0,06 A. Damit ist U₂ = 50 Ω · 0,06 A = 3 V, also ein Viertel der Gesamtspannung, denn R₂ ist ein Viertel des Gesamtwiderstands.',
    }),
    dedupeKey: 'k7lb2-ser-zahlengerade-u2',
    fachwissen: {
      text: 'In der Reihenschaltung verteilt sich die Quellenspannung im Verhältnis der Widerstände. Hat ein Widerstand ein Viertel des Gesamtwiderstands, so fällt an ihm auch ein Viertel der Gesamtspannung ab.',
    },
  }),
  srt({
    key: 'k7lb2-ser-sort-teilspannung',
    q: 'Drei Widerstände liegen in Reihe an einer Quelle. Ordne sie nach der Teilspannung, die an ihnen abfällt. Beginne mit der größten Spannung.',
    inOrder: ['R = 0,3 kΩ', 'R = 200 Ω', 'R = 100 Ω'],
    why: 'Durch alle Widerstände fließt derselbe Strom, deshalb fällt am größten Widerstand die größte Spannung ab. 0,3 kΩ sind 300 Ω.',
    fw: 'In der Reihenschaltung ist die Teilspannung proportional zum Widerstand, U = R · I mit gleichem I. Der größte Widerstand erhält deshalb die größte Teilspannung.',
  }),
  val({
    key: 'k7lb2-ser-zweiter-widerstand',
    q: 'Zu einem Widerstand von 150 Ω soll ein zweiter in Reihe geschaltet werden, sodass der Gesamtwiderstand 220 Ω beträgt. Welchen Widerstand braucht man? Gib den Wert in Ohm an.',
    value: 70,
    unit: 'Ω',
    kind: 'integer',
    why: 'Der Gesamtwiderstand ist R = R₁ + R₂. Also ist R₂ = 220 Ω − 150 Ω = 70 Ω.',
    fw: 'In der Reihenschaltung addieren sich die Widerstände, R = R₁ + R₂. Fehlt einer der Werte, erhält man ihn durch Subtrahieren des bekannten vom Gesamtwiderstand.',
  }),
  val({
    key: 'k7lb2-ser-led-vorwiderstand',
    q: 'Eine LED (Betriebsspannung 2 V, Stromstärke 20 mA) soll an einer 9-V-Batterie betrieben werden. Welchen Vorwiderstand muss man in Reihe schalten? Gib den Widerstand in Ohm an.',
    value: 350,
    unit: 'Ω',
    kind: 'integer',
    why: 'Am Vorwiderstand müssen 9 V − 2 V = 7 V abfallen. Bei 20 mA = 0,02 A ist R = U / I = 7 V / 0,02 A = 350 Ω.',
    fw: 'Ein Vorwiderstand in Reihe zur LED übernimmt den Teil der Quellenspannung, den die LED nicht braucht. Da durch beide dieselbe Stromstärke fließt, berechnet man ihn mit R = U/I aus der restlichen Spannung.',
  }),
  (): Task => ({
    ...barChartTask({
      question:
        'Zwei Widerstände R₁ = 10 Ω und R₂ = 20 Ω liegen in Reihe an einer Quelle mit 12 V. Stelle die Spannung am Widerstand R₁, die Spannung am Widerstand R₂ und die Quellenspannung im Säulendiagramm dar.',
      categories: ['U₁', 'U₂', 'Quelle'],
      data: [4, 8, 12],
      yMax: 12,
      step: 2,
      yLabel: 'Spannung in V',
      solution: 'U₁ = 4 V, U₂ = 8 V, Quelle = 12 V',
      explanation: 'Mit R = 30 Ω ist I = 12 V / 30 Ω = 0,4 A. Damit gilt U₁ = 10 Ω · 0,4 A = 4 V und U₂ = 20 Ω · 0,4 A = 8 V; zusammen ergeben sie die Quellenspannung 12 V.',
      dedupeKey: 'k7lb2-ser-saeulen-spannungen',
    }),
    fachwissen: {
      text: 'In der Reihenschaltung addieren sich die Teilspannungen zur Quellenspannung. Das Säulendiagramm macht sichtbar, dass die beiden Teilsäulen zusammen so hoch sind wie die Säule der Quelle.',
    },
  }),
  (): Task =>
    withFw(
      circuitBuildTask({
        question:
          'Baue einen Stromkreis, in dem die Lampen L1 und L2 in Reihe an der Batterie liegen. Ein Voltmeter V soll die Spannung nur an der Lampe L1 messen.',
        cols: METER_EXAMPLE.cols,
        rows: METER_EXAMPLE.rows,
        stock: [
          { kind: 'battery', id: 'B' },
          { kind: 'lamp', id: 'L1', label: 'L1' },
          { kind: 'lamp', id: 'L2', label: 'L2' },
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
          { type: 'closedLoop', through: ['L1', 'L2'] },
          { type: 'series', a: 'L1', b: 'L2' },
          { type: 'parallel', a: 'V1', b: 'L1' },
        ],
        reference: METER_EXAMPLE.reference.map((p) => (p.id === 'A1' ? { ...p, id: 'L2' } : p)),
        solution: 'Die Lampen L1 und L2 liegen hintereinander an der Batterie; das Voltmeter ist parallel zu L1 angeschlossen.',
        explanation:
          'In der Reihenschaltung führt nur ein Stromweg durch beide Lampen. Das Voltmeter misst die Spannung zwischen den beiden Anschlüssen von L1, es liegt also parallel zu dieser Lampe und nicht im Stromweg.',
        dedupeKey: 'k7lb2-ser-bau-voltmeter-l1',
      }),
      'In einer Reihenschaltung fließt durch alle Bauteile derselbe Strom, und die Quellenspannung teilt sich auf die Lampen auf. Ein Voltmeter wird immer parallel zu dem Bauteil angeschlossen, dessen Spannung man messen will.',
    ),
  (): Task =>
    withFw(
      circuitBuildTask({
        question:
          'Baue einen Stromkreis, in dem die Lampen L1 und L2 in Reihe an der Batterie liegen. Ein Voltmeter V soll die Spannung nur an der Lampe L2 messen.',
        cols: METER_EXAMPLE.cols,
        rows: METER_EXAMPLE.rows,
        stock: [
          { kind: 'battery', id: 'B' },
          { kind: 'lamp', id: 'L1', label: 'L1' },
          { kind: 'lamp', id: 'L2', label: 'L2' },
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
          { type: 'closedLoop', through: ['L1', 'L2'] },
          { type: 'series', a: 'L1', b: 'L2' },
          { type: 'parallel', a: 'V1', b: 'L2' },
        ],
        reference: METER_EXAMPLE.reference.map((p) => (p.id === 'A1' ? { ...p, id: 'L1' } : p.id === 'L1' ? { ...p, id: 'L2' } : p)),
        solution: 'Die Lampen L1 und L2 liegen hintereinander an der Batterie; das Voltmeter ist parallel zu L2 angeschlossen.',
        explanation:
          'Beide Lampen liegen im selben Stromweg. Damit das Voltmeter nur die Spannung an L2 anzeigt, werden seine Anschlüsse an die beiden Enden von L2 gelegt; die Spannung an L1 spielt für die Anzeige dann keine Rolle.',
        dedupeKey: 'k7lb2-ser-bau-voltmeter-l2',
      }),
      'Die Spannung ist ein Unterschied zwischen zwei Punkten des Kreises. Deshalb legt man das Voltmeter an die beiden Enden des Bauteils, dessen Spannung gefragt ist, und baut es nicht in den Stromweg ein.',
    ),
)

// ─── ph-k7-lb2-parallel__neu: Parallelschaltung ───────────────────────────────

const parallelNeu: Topic['generate'] = mixedVariants(
  val({
    key: 'k7lb2-par-knotenregel-zweig2',
    q: 'In der Zuleitung fließen 1,8 A. Der Strom teilt sich auf zwei parallele Zweige auf; im ersten Zweig misst man 0,7 A. Welche Stromstärke fließt im zweiten Zweig? Gib den Wert in Ampere an.',
    value: 1.1,
    unit: 'A',
    kind: 'decimal',
    eps: 1e-4,
    why: 'Die Gesamtstromstärke ist die Summe der Teilstromstärken: I = I₁ + I₂. Also ist I₂ = 1,8 A − 0,7 A = 1,1 A.',
    fw: 'An einer Verzweigung fließt insgesamt genauso viel Ladung hinein wie hinaus. In der Parallelschaltung ist die Gesamtstromstärke deshalb die Summe der Teilstromstärken, I = I₁ + I₂.',
  }),
  val({
    key: 'k7lb2-par-steckdosenleiste',
    q: 'An einer Mehrfachsteckdose ist die Sicherung auf 16 A ausgelegt. Es werden gleichartige Geräte mit je 2,5 A angeschlossen. Wie viele davon dürfen höchstens gleichzeitig betrieben werden, ohne dass die Sicherung auslöst?',
    value: 6,
    unit: 'Geräte',
    kind: 'integer',
    why: 'Sechs Geräte benötigen 6 · 2,5 A = 15 A, das ist weniger als 16 A. Mit sieben Geräten wären es 17,5 A, und die Sicherung würde auslösen.',
    fw: 'Geräte an einer Steckdosenleiste sind parallel geschaltet, ihre Stromstärken addieren sich in der gemeinsamen Zuleitung. Überschreitet die Summe die Nennstromstärke der Sicherung, unterbricht diese den Kreis.',
  }),
  val({
    key: 'k7lb2-par-gesamtstrom-zweige',
    q: 'Zwei Widerstände mit 6 Ω und 12 Ω sind parallel an 12 V angeschlossen. Welche Stromstärke fließt insgesamt in der Zuleitung? Gib den Wert in Ampere an.',
    value: 3,
    unit: 'A',
    kind: 'integer',
    why: 'Im ersten Zweig fließen I₁ = 12 V / 6 Ω = 2 A, im zweiten I₂ = 12 V / 12 Ω = 1 A. Die Gesamtstromstärke ist I = 2 A + 1 A = 3 A.',
    fw: 'Jeder Zweig liegt an der vollen Quellenspannung, daher gilt in jedem Zweig I = U/R. Die Teilstromstärken werden zur Gesamtstromstärke addiert.',
  }),
  val({
    key: 'k7lb2-par-anderer-zweig',
    q: 'In einer Parallelschaltung fließt im Zweig mit 40 Ω die Stromstärke 0,3 A. Welche Stromstärke fließt im Zweig mit 60 Ω? Gib den Wert in Ampere an.',
    value: 0.2,
    unit: 'A',
    kind: 'decimal',
    eps: 1e-4,
    why: 'An beiden Zweigen liegt dieselbe Spannung: U = 40 Ω · 0,3 A = 12 V. Im anderen Zweig fließt I = 12 V / 60 Ω = 0,2 A.',
    fw: 'In der Parallelschaltung ist die Spannung an allen Zweigen gleich. Hat man sie aus einem Zweig bestimmt, lassen sich die Stromstärken der übrigen Zweige mit I = U/R berechnen.',
  }),
  mc({
    key: 'k7lb2-par-dritte-lampe',
    q: 'Zwei gleiche Lampen leuchten parallel an einer Batterie. Nun wird eine dritte gleiche Lampe ebenfalls parallel dazugeschaltet. Was ändert sich?',
    right: 'Die ersten beiden Lampen leuchten unverändert hell; die Batterie muss aber insgesamt mehr Strom liefern.',
    wrong: [
      'Alle Lampen leuchten dunkler, weil sich die Spannung aufteilt.',
      'Die ersten beiden Lampen leuchten heller.',
      'Die ersten beiden Lampen erlöschen.',
    ],
    why: 'Jede Lampe liegt an der vollen Spannung, ihre Helligkeit bleibt gleich. Mit jedem Zweig wächst aber die Gesamtstromstärke.',
    fw: 'Jede Lampe liegt an der vollen Quellenspannung, deshalb ändert ein weiterer Zweig nichts an ihrer Helligkeit. Die Gesamtstromstärke wächst aber mit jedem zusätzlichen Zweig, und die Batterie wird stärker belastet.',
  }),
  mc({
    key: 'k7lb2-par-gesamtwiderstand-kleiner',
    q: 'Zu einem Widerstand von 100 Ω wird ein zweiter Widerstand parallel geschaltet. Wie verhält sich der Gesamtwiderstand?',
    right: 'Er wird kleiner als 100 Ω.',
    wrong: ['Er wird größer als 100 Ω.', 'Er bleibt 100 Ω.', 'Er ist die Summe beider Widerstände.'],
    why: 'Der zweite Zweig bietet den Ladungsträgern einen zusätzlichen Weg. Dadurch fließt insgesamt mehr Strom, und der Gesamtwiderstand sinkt.',
    fw: 'Jeder weitere parallele Zweig bietet den Ladungsträgern einen zusätzlichen Weg. Dadurch fließt bei gleicher Spannung insgesamt mehr Strom, und der Gesamtwiderstand sinkt unter den kleinsten Einzelwiderstand.',
  }),
  mc({
    key: 'k7lb2-par-haushalt',
    q: 'Warum werden die Geräte in einem Haushalt parallel an das Netz angeschlossen?',
    right: 'Jedes Gerät liegt an der vollen Netzspannung von 230 V und lässt sich unabhängig von den anderen ein- und ausschalten.',
    wrong: [
      'Damit sich die Netzspannung gleichmäßig auf alle Geräte verteilt.',
      'Damit alle Geräte gleichzeitig ausfallen, wenn eines defekt ist.',
      'Weil in einer Parallelschaltung insgesamt weniger Strom fließt.',
    ],
    why: 'In der Parallelschaltung liegt jedes Gerät an der vollen Spannung und arbeitet unabhängig von den anderen. Die Gesamtstromstärke steigt dabei mit jedem eingeschalteten Gerät.',
    fw: 'Bei Parallelschaltung bleibt die Spannung an jedem Zweig gleich, und jeder Zweig kann einzeln geschaltet werden. Die Gesamtstromstärke in der Zuleitung nimmt mit jedem eingeschalteten Gerät zu.',
  }),
  mc({
    key: 'k7lb2-par-kurzschluss-draht',
    q: 'Zwei Lampen leuchten parallel an einer Batterie. Ein Draht wird direkt über die Anschlüsse der ersten Lampe gelegt. Was geschieht mit der zweiten Lampe?',
    right: 'Sie erlischt, denn der Draht übernimmt fast den gesamten Strom (Kurzschluss).',
    wrong: [
      'Sie leuchtet heller, weil der Strom jetzt nur durch sie fließt.',
      'Sie leuchtet unverändert, weil jeder Zweig unabhängig ist.',
      'Sie leuchtet nur noch halb so hell.',
    ],
    why: 'Der Draht hat fast keinen Widerstand, daher fließt durch ihn ein sehr großer Strom und die Spannung an der Anordnung bricht zusammen. Beide Lampen erlöschen.',
    fw: 'Ein Draht über den Anschlüssen eines Zweigs bildet einen Kurzschluss. Quelle und Draht können sich stark erhitzen; deshalb löst in Haushalten bei einem Kurzschluss die Sicherung aus.',
  }),
  ms({
    key: 'k7lb2-par-multi-aussagen',
    q: 'Welche Aussagen gelten für zwei parallel geschaltete Lampen?',
    right: [
      'An beiden Lampen liegt dieselbe Spannung.',
      'Die Gesamtstromstärke ist die Summe der beiden Teilstromstärken.',
      'Durch den Zweig mit dem größeren Widerstand fließt die kleinere Stromstärke.',
    ],
    wrong: [
      'Die Teilstromstärken sind stets gleich groß.',
      'Die Teilspannungen ergeben zusammen die Quellenspannung.',
      'Der Gesamtwiderstand ist größer als jeder Einzelwiderstand.',
    ],
    why: 'Parallel gilt: gleiche Spannung, addierte Teilströme und ein Gesamtwiderstand unter jedem Einzelwert. Die Teilströme sind nur bei gleichen Widerständen gleich.',
    fw: 'In der Parallelschaltung ist die Spannung an allen Zweigen gleich, und die Teilstromstärken addieren sich. Durch einen größeren Widerstand fließt bei gleicher Spannung ein kleinerer Strom.',
  }),
  ms({
    key: 'k7lb2-par-multi-beispiele',
    q: 'Welche der folgenden Anordnungen sind Parallelschaltungen?',
    right: [
      'mehrere Steckdosen in einem Zimmer',
      'Scheinwerfer und Rücklicht eines Fahrrads am Dynamo',
      'zwei einzeln schaltbare Lampen eines Kronleuchters',
    ],
    wrong: [
      'eine alte Lichterkette, bei der alle Lampen ausgehen, wenn eine herausgedreht wird',
      'Schalter und Lampe in einer Taschenlampe',
      'Sicherung und Staubsauger in derselben Zuleitung',
    ],
    why: 'Bei einer Parallelschaltung hat jeder Verbraucher seinen eigenen Zweig an der Quelle. Wenn eines ausfällt oder einzeln schaltbar ist, spricht das für eine Parallelschaltung; Schalter, Sicherung und alte Lichterketten liegen dagegen in Reihe.',
    fw: 'Parallel geschaltete Verbraucher hängen mit eigenen Zweigen an derselben Quelle und lassen sich unabhängig schalten. In Reihe geschaltete Bauteile liegen dagegen im selben Strompfad.',
  }),
  val({
    key: 'k7lb2-par-drei-gleiche',
    q: 'Drei gleiche Widerstände mit je 30 Ω werden parallel geschaltet. Berechne den Gesamtwiderstand.',
    value: 10,
    unit: 'Ω',
    kind: 'integer',
    why: 'Es gilt 1/R = 1/30 Ω + 1/30 Ω + 1/30 Ω = 3/30 Ω. Also ist R = 30 Ω : 3 = 10 Ω.',
    fw: 'Bei n gleichen parallelen Widerständen ist der Gesamtwiderstand der n-te Teil des Einzelwiderstands. Allgemein gilt 1/R = 1/R₁ + 1/R₂ + 1/R₃.',
  }),
  val({
    key: 'k7lb2-par-20-und-30',
    q: 'Ein Bastler hat nur Widerstände mit 20 Ω und 30 Ω. Er schaltet sie parallel. Welchen Gesamtwiderstand erhält er?',
    value: 12,
    unit: 'Ω',
    kind: 'integer',
    why: 'Es gilt 1/R = 1/20 Ω + 1/30 Ω = 3/60 Ω + 2/60 Ω = 5/60 Ω. Also ist R = 60 Ω : 5 = 12 Ω.',
    fw: 'Für zwei parallele Widerstände gilt 1/R = 1/R₁ + 1/R₂, oder umgestellt R = R₁ · R₂ / (R₁ + R₂). Der Gesamtwiderstand ist stets kleiner als der kleinere der beiden Einzelwiderstände.',
  }),
  val({
    key: 'k7lb2-par-stromteilung',
    q: 'Der Gesamtstrom 0,9 A teilt sich auf zwei parallele Widerstände mit 20 Ω und 40 Ω auf. Welche Stromstärke fließt durch den 20-Ω-Zweig? Gib den Wert in Ampere an.',
    value: 0.6,
    unit: 'A',
    kind: 'decimal',
    eps: 1e-4,
    why: 'Der Gesamtwiderstand ist R = 20 Ω · 40 Ω / 60 Ω ≈ 13,3 Ω und die Spannung U = 0,9 A · 13,3 Ω = 12 V. Im 20-Ω-Zweig fließt I = 12 V / 20 Ω = 0,6 A, im anderen 0,3 A.',
    fw: 'Der Strom teilt sich umgekehrt zum Widerstand auf: Durch den kleineren Widerstand fließt der größere Teil. Beim halb so großen Widerstand fließt der doppelt so große Strom.',
  }),
  (): Task => ({
    ...numberLineTask({
      question:
        'Zwei Leuchtdioden sind parallel an dieselbe Quelle angeschlossen. Durch die erste fließen 15 mA, durch die zweite 20 mA. Markiere auf der Zahlengeraden die Stromstärke in der gemeinsamen Zuleitung.',
      min: 0,
      max: 50,
      step: 1,
      decimals: 0,
      labelStep: 10,
      value: 35,
      solution: '35 mA',
      explanation: 'In der Zuleitung fließt die Summe der Teilströme: 15 mA + 20 mA = 35 mA.',
    }),
    dedupeKey: 'k7lb2-par-zahlengerade-led',
    fachwissen: {
      text: 'In der gemeinsamen Zuleitung fließt der Gesamtstrom einer Parallelschaltung. Er ist gleich der Summe der Teilströme in den einzelnen Zweigen.',
    },
  }),
  (): Task =>
    withFw(
      circuitBuildTask({
        question:
          'Baue einen Stromkreis, in dem die Lampen L1 und L2 parallel an der Batterie liegen. Das Amperemeter A soll die Gesamtstromstärke messen, die aus der Batterie fließt.',
        cols: 5,
        rows: 3,
        stock: [
          { kind: 'battery', id: 'B' },
          { kind: 'lamp', id: 'L1', label: 'L1' },
          { kind: 'lamp', id: 'L2', label: 'L2' },
          { kind: 'ammeter', id: 'A1', label: 'A' },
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
        requires: [
          { type: 'closedLoop', through: ['L1', 'L2', 'A1'] },
          { type: 'parallel', a: 'L1', b: 'L2' },
          { type: 'series', a: 'A1', b: 'B' },
        ],
        reference: [
          { id: 'c1', col: 0, row: 0, rot: 1 },
          { id: 'A1', col: 1, row: 0 },
          { id: 't1', col: 2, row: 0 },
          { id: 'w1', col: 3, row: 0 },
          { id: 'c3', col: 4, row: 0, rot: 2 },
          { id: 'B', col: 0, row: 1, rot: 1 },
          { id: 'L1', col: 2, row: 1, rot: 1 },
          { id: 'L2', col: 4, row: 1, rot: 1 },
          { id: 'c2', col: 0, row: 2 },
          { id: 'w2', col: 1, row: 2 },
          { id: 't2', col: 2, row: 2, rot: 2 },
          { id: 'w3', col: 3, row: 2 },
          { id: 'c4', col: 4, row: 2, rot: 3 },
        ],
        solution: 'Beide Lampen liegen in eigenen Zweigen an der Batterie; das Amperemeter sitzt in der gemeinsamen Leitung vor der Verzweigung.',
        explanation:
          'Die Gesamtstromstärke fließt in der gemeinsamen Leitung, bevor sie sich auf die beiden Zweige verteilt. Dort wird das Amperemeter in Reihe zur Batterie eingebaut. In einem Zweig würde es nur den Strom durch eine Lampe anzeigen.',
        dedupeKey: 'k7lb2-par-bau-gesamtstrom',
      }),
      'Bei einer Verzweigung teilt sich der Strom auf die Zweige auf und fließt danach wieder zusammen. Das Amperemeter zeigt immer die Stromstärke an der Stelle, an der es in Reihe eingebaut ist.',
    ),
  (): Task =>
    withFw(
      circuitBuildTask({
        question:
          'Baue einen Stromkreis, in dem die Lampen L1 und L2 parallel an der Batterie liegen. Das Amperemeter A soll nur die Stromstärke durch die Lampe L1 messen.',
        cols: 5,
        rows: 4,
        stock: [
          { kind: 'battery', id: 'B' },
          { kind: 'lamp', id: 'L1', label: 'L1' },
          { kind: 'lamp', id: 'L2', label: 'L2' },
          { kind: 'ammeter', id: 'A1', label: 'A' },
          { kind: 'tee', id: 't1' },
          { kind: 'tee', id: 't2' },
          { kind: 'wire', id: 'w1' },
          { kind: 'wire', id: 'w2' },
          { kind: 'wire', id: 'w3' },
          { kind: 'wire', id: 'w4' },
          { kind: 'wire', id: 'w5' },
          { kind: 'wire', id: 'w6' },
          { kind: 'corner', id: 'c1' },
          { kind: 'corner', id: 'c2' },
          { kind: 'corner', id: 'c3' },
          { kind: 'corner', id: 'c4' },
        ],
        requires: [
          { type: 'closedLoop', through: ['L1', 'L2', 'A1'] },
          { type: 'parallel', a: 'L1', b: 'L2' },
          { type: 'series', a: 'A1', b: 'L1' },
        ],
        reference: [
          { id: 'c1', col: 0, row: 0, rot: 1 },
          { id: 'w1', col: 1, row: 0 },
          { id: 't1', col: 2, row: 0 },
          { id: 'w2', col: 3, row: 0 },
          { id: 'c3', col: 4, row: 0, rot: 2 },
          { id: 'B', col: 0, row: 1, rot: 1 },
          { id: 'L1', col: 2, row: 1, rot: 1 },
          { id: 'L2', col: 4, row: 1, rot: 1 },
          { id: 'w3', col: 0, row: 2, rot: 1 },
          { id: 'A1', col: 2, row: 2, rot: 1 },
          { id: 'w4', col: 4, row: 2, rot: 1 },
          { id: 'c2', col: 0, row: 3 },
          { id: 'w5', col: 1, row: 3 },
          { id: 't2', col: 2, row: 3, rot: 2 },
          { id: 'w6', col: 3, row: 3 },
          { id: 'c4', col: 4, row: 3, rot: 3 },
        ],
        solution: 'Die Lampen liegen parallel an der Batterie; das Amperemeter sitzt im Zweig von L1 in Reihe mit dieser Lampe.',
        explanation:
          'Ein Amperemeter zeigt die Stromstärke an der Stelle, an der es in Reihe eingebaut ist. Für den Strom durch L1 gehört es deshalb in deren Zweig, hinter oder vor die Lampe, nicht in die gemeinsame Leitung und nicht parallel zu einer Lampe.',
        dedupeKey: 'k7lb2-par-bau-teilstrom-l1',
      }),
      'Jeder Zweig einer Parallelschaltung führt nur einen Teil des Gesamtstroms. Will man diesen Teilstrom messen, baut man das Amperemeter in Reihe in genau diesen Zweig ein.',
    ),
)

// ─── ph-k7-lb2-messen__neu: Strom und Spannung messen ─────────────────────────

const messenNeu: Topic['generate'] = mixedVariants(
  mc({
    key: 'k7lb2-m-messbereich-start',
    q: 'Du sollst die Stromstärke in einem Kreis messen, kennst den ungefähren Wert aber nicht. Mit welchem Messbereich des Amperemeters beginnst du?',
    right: 'Mit dem größten Messbereich; danach schaltest du, wenn möglich, auf einen kleineren um.',
    wrong: [
      'Mit dem kleinsten Messbereich, weil man damit genauer misst.',
      'Mit einem mittleren Messbereich, das ist immer richtig.',
      'Der Messbereich spielt keine Rolle.',
    ],
    why: 'Ein zu kleiner Messbereich kann das Gerät überlasten. Beim größten Bereich ist das ausgeschlossen, und man kann anschließend auf einen genaueren Bereich umschalten.',
    fw: 'Wählt man den Messbereich zu klein, wird das Messgerät überlastet und kann zerstört werden. Man beginnt deshalb mit dem größten Bereich und wählt dann den kleinsten, bei dem der Zeiger noch nicht über das Skalenende ausschlägt, weil dort am genauesten abgelesen wird.',
  }),
  mc({
    key: 'k7lb2-m-zeiger-links',
    q: 'Der Zeiger eines Zeigermessgeräts schlägt nach links aus, unter die Null der Skala. Was ist die wahrscheinliche Ursache?',
    right: 'Die Anschlüsse des Messgeräts sind vertauscht (falsche Polung).',
    wrong: [
      'Der Messbereich ist zu groß gewählt.',
      'Die Batterie ist zu stark.',
      'Das Gerät misst die falsche Größe.',
    ],
    why: 'Zeigermessgeräte für Gleichstrom zeigen nur bei richtiger Polung nach rechts. Vertauscht man die Anschlüsse, schlägt der Zeiger in die andere Richtung aus.',
    fw: 'Zeigermessgeräte für Gleichstrom müssen richtig gepolt werden: Der Pluspol der Quelle gehört an den mit + gekennzeichneten Anschluss. Bei vertauschten Anschlüssen schlägt der Zeiger in die falsche Richtung aus.',
  }),
  (): Task =>
    withFw(
      meterReadTask({
        question: 'Das Amperemeter misst die Stromstärke durch eine Glühlampe. Lies die Stromstärke ab.',
        instrument: 'amperemeter',
        mode: 'read',
        min: 0,
        max: 3,
        majorStep: 0.5,
        minorStep: 0.1,
        unit: 'A',
        value: 2.2,
        range: 'Messbereich 0 … 3 A',
        solution: '2,2 A',
        explanation: 'Zwischen zwei Zahlenmarken (Abstand 0,5 A) liegen fünf Teilstriche, ein Teilstrich steht also für 0,1 A. Der Zeiger steht auf dem zweiten Teilstrich hinter der 2: 2,2 A.',
        dedupeKey: 'k7lb2-m-meter-lesen-2komma2a',
      }),
      'Bei Zeigermessgeräten bestimmt man zuerst, wie viel ein Teilstrich im gewählten Messbereich bedeutet. Der Messwert ergibt sich dann aus der nächsten Zahlenmarke und den Teilstrichen dahinter.',
    ),
  (): Task =>
    withFw(
      meterReadTask({
        question: 'Das Voltmeter liegt parallel zu einer Lampe. Lies die Spannung an der Lampe ab.',
        instrument: 'voltmeter',
        mode: 'read',
        min: 0,
        max: 15,
        majorStep: 5,
        minorStep: 0.5,
        unit: 'V',
        value: 8.5,
        range: 'Messbereich 0 … 15 V',
        solution: '8,5 V',
        explanation: 'Zwischen zwei Zahlenmarken (Abstand 5 V) liegen zehn Teilstriche, ein Teilstrich steht also für 0,5 V. Der Zeiger steht auf dem siebten Teilstrich hinter der 5: 8,5 V.',
        dedupeKey: 'k7lb2-m-meter-lesen-8komma5v',
      }),
      'Auf der Skala eines Voltmeters liest man die Spannung in Volt ab. Wichtig ist, immer den eingestellten Messbereich zu berücksichtigen, weil dieselbe Skala je nach Bereich verschiedene Werte bedeutet.',
    ),
  (): Task =>
    withFw(
      meterReadTask({
        question: 'Das Amperemeter ist auf den kleinen Messbereich geschaltet. Lies die Stromstärke in Milliampere ab.',
        instrument: 'amperemeter',
        mode: 'read',
        min: 0,
        max: 300,
        majorStep: 100,
        minorStep: 10,
        unit: 'mA',
        value: 170,
        range: 'Messbereich 0 … 300 mA',
        solution: '170 mA',
        explanation: 'Zwischen zwei Zahlenmarken (Abstand 100 mA) liegen zehn Teilstriche, ein Teilstrich steht also für 10 mA. Der Zeiger steht auf dem siebten Teilstrich hinter der 100: 170 mA.',
        dedupeKey: 'k7lb2-m-meter-lesen-170ma',
      }),
      'Der Messbereich bestimmt, welchen Wert die Skala anzeigt. Ein Messbereich in Milliampere ist für kleine Stromstärken geeignet, weil man dort genauer ablesen kann als in einem Bereich mit Ampere.',
    ),
  (): Task =>
    withFw(
      meterReadTask({
        question: 'Der Zeiger des Voltmeters steht im Messbereich bis 3 V so, wie er bei einer Spannung von 1,8 V stehen muss. Stelle den Zeiger entsprechend ein.',
        instrument: 'voltmeter',
        mode: 'set',
        min: 0,
        max: 3,
        majorStep: 0.5,
        minorStep: 0.1,
        unit: 'V',
        value: 1.8,
        range: 'Messbereich 0 … 3 V',
        solution: 'Zeiger bei 1,8 V',
        explanation: 'Zwischen zwei Zahlenmarken (Abstand 0,5 V) liegen fünf Teilstriche, ein Teilstrich steht also für 0,1 V. 1,8 V liegen drei Teilstriche hinter der 1.',
        dedupeKey: 'k7lb2-m-meter-einstellen-1komma8v',
      }),
      'Beim Einstellen eines Zeigers geht man von der nächsten Zahlenmarke aus und zählt die nötigen Teilstriche. Dazu muss man vorher wissen, wofür ein Teilstrich im Messbereich steht.',
    ),
  (): Task =>
    withFw(
      meterReadTask({
        question:
          'Das Voltmeter hat zwei Messbereiche mit zwei Skalen. Der Messbereichsschalter steht auf „3 V“. Lies die Spannung an der Skala des eingestellten Messbereichs ab.',
        instrument: 'voltmeter',
        mode: 'read',
        min: 0,
        max: 3,
        majorStep: 0.5,
        minorStep: 0.1,
        unit: 'V',
        value: 1.8,
        range: 'Messbereich 0 … 3 V',
        otherScale: { max: 15, majorStep: 5, minorStep: 1 },
        solution: '1,8 V',
        explanation: 'Beim Messbereich 3 V gilt die Skala mit den kleineren Zahlen. Zwischen zwei Zahlenmarken (Abstand 0,5 V) liegen fünf Teilstriche zu je 0,1 V. Der Zeiger steht auf dem dritten Teilstrich hinter der 1,5: 1,8 V.',
        dedupeKey: 'k7lb2-m-bereich-3v',
      }),
      'Viele Zeigermessgeräte haben mehrere Messbereiche und deshalb mehrere Skalen. Man muss die Skala ablesen, die zum eingestellten Messbereich gehört; die andere Skala gilt für den anderen Bereich.',
    ),
  (): Task =>
    withFw(
      meterReadTask({
        question:
          'Das Voltmeter hat zwei Messbereiche mit zwei Skalen. Der Messbereichsschalter steht auf „15 V“. Lies die Spannung an der Skala des eingestellten Messbereichs ab.',
        instrument: 'voltmeter',
        mode: 'read',
        min: 0,
        max: 15,
        majorStep: 5,
        minorStep: 1,
        unit: 'V',
        value: 9,
        range: 'Messbereich 0 … 15 V',
        otherScale: { max: 3, majorStep: 0.5, minorStep: 0.1 },
        solution: '9 V',
        explanation: 'Im Messbereich 15 V steht ein Teilstrich für 1 V. Der Zeiger steht auf dem vierten Teilstrich hinter der 5: 9 V. Auf der anderen Skala (Bereich 3 V) würde dieselbe Zeigerstellung nur ein Fünftel bedeuten.',
        dedupeKey: 'k7lb2-m-bereich-15v',
      }),
      'Der Messbereich legt fest, welchem Wert ein Zeigerausschlag entspricht. Im fünfmal größeren Bereich bedeutet derselbe Ausschlag auch einen fünfmal größeren Messwert.',
    ),
  val({
    key: 'k7lb2-m-multimeter-milliampere',
    q: 'Ein Digitalmultimeter zeigt im Strombereich die Stromstärke 0,347 A an. Gib den Wert in Milliampere an.',
    value: 347,
    unit: 'mA',
    kind: 'integer',
    why: 'Ein Ampere entspricht 1000 Milliampere: 0,347 A = 0,347 · 1000 mA = 347 mA.',
    fw: 'Ein Ampere entspricht 1000 Milliampere. Digitale Messgeräte zeigen den Wert je nach Bereich in A oder mA an, deshalb muss man besonders auf die Einheit achten.',
  }),
  mc({
    key: 'k7lb2-m-aufbau-auftrennen',
    q: 'Warum muss man den Stromkreis auftrennen, um ein Amperemeter einzubauen, für ein Voltmeter aber nicht?',
    right: 'Das Amperemeter muss vom gesamten Strom durchflossen werden; das Voltmeter wird nur an zwei Punkten des Kreises angelegt.',
    wrong: [
      'Das Voltmeter braucht keinen Kontakt zum Stromkreis.',
      'Das Amperemeter misst die Spannung zwischen zwei Drahtenden und braucht deshalb eine Lücke.',
      'Beim Voltmeter muss man immer den Schalter öffnen, beim Amperemeter nie.',
    ],
    why: 'Die Stromstärke misst man dort, wo alle Ladung hindurchfließt, also in Reihe. Eine Spannung ist ein Unterschied zwischen zwei Punkten und wird parallel zum Bauteil gemessen.',
    fw: 'Die Stromstärke wird an einer Stelle des Kreises gemessen, durch die der gesamte Strom fließt, also in Reihe. Die Spannung ist ein Unterschied zwischen zwei Punkten und wird deshalb parallel zu dem Bauteil gemessen.',
  }),
  mc({
    key: 'k7lb2-m-gesamtstrom-parallel',
    q: 'In der Schaltung sind zwei Lampen parallel an eine Batterie angeschlossen. Wo muss ein Amperemeter eingebaut werden, um die Gesamtstromstärke zu messen?',
    right: 'in der gemeinsamen Zuleitung, vor der Verzweigung',
    wrong: ['in einem der beiden Zweige', 'parallel zu einer der beiden Lampen', 'parallel zur Batterie'],
    why: 'Die Gesamtstromstärke fließt in der gemeinsamen Zuleitung, bevor sie sich auf die Zweige verteilt. Ein Amperemeter in einem Zweig würde nur dessen Teilstrom messen.',
    fw: 'Die Gesamtstromstärke fließt in der gemeinsamen Zuleitung, bevor sie sich auf die Zweige verteilt. Ein Amperemeter in einem Zweig misst nur die Teilstromstärke dieses Zweigs.',
    svg: seriesParallelSvg('parallel', { load: 'lamp' }),
  }),
  mc({
    key: 'k7lb2-m-voltmeter-rechter-widerstand',
    q: 'Zwei Widerstände liegen in Reihe an einer Batterie. Wie schließt du ein Voltmeter an, um die Spannung nur am rechten Widerstand zu messen?',
    right: 'parallel zum rechten Widerstand',
    wrong: [
      'parallel zu beiden Widerständen',
      'in Reihe zwischen die beiden Widerstände',
      'parallel zur Batterie',
    ],
    why: 'Das Voltmeter wird mit seinen beiden Anschlüssen an die beiden Enden des Bauteils gelegt, dessen Spannung man messen will. Parallel zu beiden oder zur Batterie würde es die Gesamtspannung messen.',
    fw: 'Das Voltmeter wird mit seinen beiden Anschlüssen an die beiden Enden des Bauteils gelegt, dessen Spannung man messen will. Parallel zu beiden Widerständen oder zur Batterie würde es die Gesamtspannung anzeigen.',
    svg: seriesParallelSvg('series', { load: 'resistor' }),
  }),
  srt({
    key: 'k7lb2-m-sort-messablauf',
    q: 'Du willst die Stromstärke durch eine Lampe sicher messen. Ordne die Arbeitsschritte in sinnvoller Reihenfolge.',
    inOrder: [
      'Die Spannungsquelle ausschalten bzw. den Schalter öffnen.',
      'Den Kreis an der Messstelle auftrennen und das Amperemeter mit dem größten Messbereich in Reihe einbauen.',
      'Die Quelle einschalten und den Zeigerausschlag beobachten.',
      'Bei kleinem Ausschlag auf einen kleineren Messbereich umschalten und den Wert samt Einheit ablesen.',
    ],
    why: 'Umbauen darf man nur bei ausgeschaltetem Kreis. Danach beginnt man mit dem größten Bereich, um das Gerät zu schützen, und stellt erst zuletzt auf einen genaueren Bereich um.',
    fw: 'Messgeräte werden immer bei ausgeschaltetem Stromkreis eingebaut, damit keine Überlastung oder Gefahr entsteht. Beim Messen beginnt man mit dem größten Messbereich und geht dann schrittweise zu kleineren Bereichen über.',
  }),
  pm({
    key: 'k7lb2-m-paare-messaufgaben',
    q: 'Ordne jeder Messaufgabe den richtigen Messaufbau zu.',
    pairs: [
      ['Stromstärke durch die Lampe messen', 'Amperemeter in Reihe zur Lampe'],
      ['Spannung an der Lampe messen', 'Voltmeter parallel zur Lampe'],
      ['Spannung der Batterie ohne Verbraucher messen', 'Voltmeter direkt an die Batteriepole'],
      ['Gesamtstromstärke zweier parallel geschalteter Lampen messen', 'Amperemeter in der gemeinsamen Zuleitung'],
    ],
    why: 'Ströme misst man in Reihe an der Stelle, durch die der gewünschte Strom fließt, Spannungen parallel zum betreffenden Bauteil oder an den Polen der Quelle.',
    fw: 'Das Amperemeter wird immer in den Stromweg gesetzt, den man messen will, das Voltmeter parallel zum Bauteil. Wo das Messgerät sitzt, bestimmt also, welche Größe man misst.',
  }),
  ce({
    key: 'k7lb2-m-fehler-folgen',
    q: 'Beim Aufbau einer Messung treten typische Fehler auf. Ordne jedem Fehler die Folge zu.',
    pairs: [
      ['Amperemeter parallel zur Lampe angeschlossen', 'Die Lampe wird überbrückt: Großer Strom, Gefahr für Gerät und Quelle'],
      ['Messwert im falschen Messbereich abgelesen (Skala bis 3 A statt bis 0,3 A)', 'Der Messwert ist um den Faktor 10 falsch'],
      ['Anschlüsse eines Zeigermessgeräts vertauscht', 'Der Zeiger schlägt nach links aus'],
      ['zu kleiner Messbereich gewählt', 'Der Zeiger schlägt über das Skalenende, das Gerät wird überlastet'],
    ],
    leftTitle: 'Fehler',
    rightTitle: 'Folge',
    why: 'Ein Amperemeter parallel zur Lampe wirkt wie ein Draht und überbrückt sie, deshalb fließt ein sehr großer Strom. Falsch gelesene Skalen, vertauschte Anschlüsse und zu kleine Messbereiche führen zu falschen oder gefährlichen Messungen.',
    fw: 'Messgeräte dürfen nur in der richtigen Weise eingebaut werden: das Amperemeter in Reihe, das Voltmeter parallel. Eine falsche Schaltung kann Messgerät, Bauteile oder Quelle beschädigen, und beim Ablesen muss man den eingestellten Messbereich beachten.',
  }),
  mc({
    key: 'k7lb2-m-amperemeter-parallel-batterie',
    q: 'Ein Amperemeter wird versehentlich direkt an die beiden Pole einer Batterie angeschlossen. Was ist zu erwarten?',
    right: 'Es fließt eine sehr große Stromstärke; das Messgerät kann zerstört werden und die Batterie wird heiß.',
    wrong: [
      'Das Amperemeter zeigt die Spannung der Batterie an.',
      'Das Amperemeter zeigt 0 A an, weil kein Verbraucher im Kreis liegt.',
      'Nichts Besonderes, denn Amperemeter werden immer parallel zur Quelle angeschlossen.',
    ],
    why: 'Ein Amperemeter hemmt den Strom kaum und gehört in Reihe in einen Kreis mit Verbraucher. Direkt an der Batterie wirkt es wie ein Draht, es entsteht ein Kurzschluss.',
    fw: 'Das Amperemeter darf nie direkt an die Pole einer Quelle angeschlossen werden, sondern nur in Reihe mit einem Verbraucher. Sonst entsteht ein Kurzschluss mit sehr großer Stromstärke, der Messgerät und Quelle beschädigen kann.',
  }),
  mc({
    key: 'k7lb2-m-kleiner-bereich-genauer',
    q: 'Die Stromstärke durch eine LED beträgt etwa 25 mA. Mit welchem Messbereich eines Amperemeters kannst du sie am genauesten ablesen?',
    right: 'Mit dem Bereich 0 bis 100 mA, weil der Zeigerausschlag dort am größten ist.',
    wrong: [
      'Mit dem Bereich 0 bis 3 A, weil der größte Bereich immer genauer ist.',
      'Mit dem Bereich 0 bis 10 mA, weil der Zeiger dann voll ausschlägt.',
      'Alle Bereiche sind gleich genau.',
    ],
    why: 'Im Bereich bis 10 mA würde das Gerät überlastet. Im Bereich bis 3 A bewegt sich der Zeiger kaum. Der Bereich bis 100 mA reicht aus und liefert den größten Ausschlag.',
    fw: 'Man wählt den kleinsten Messbereich, der den erwarteten Wert noch sicher umfasst. Dann schlägt der Zeiger möglichst weit aus, und die Teilstriche liegen weiter auseinander, sodass man genauer abliest.',
  }),
  (): Task =>
    withFw(
      circuitBuildTask({
        question:
          'Baue einen Stromkreis aus Batterie und Lampe L1. Das Amperemeter A soll die Stromstärke durch die Lampe messen und das Voltmeter V die Spannung an der Lampe.',
        cols: METER_EXAMPLE.cols,
        rows: METER_EXAMPLE.rows,
        stock: METER_EXAMPLE.stock,
        requires: [
          { type: 'closedLoop', through: ['L1', 'A1'] },
          { type: 'series', a: 'A1', b: 'L1' },
          { type: 'parallel', a: 'V1', b: 'L1' },
        ],
        reference: METER_EXAMPLE.reference,
        solution: 'Das Amperemeter A liegt in Reihe mit der Lampe L1, das Voltmeter V liegt parallel zu L1.',
        explanation:
          'Die Stromstärke wird dort gemessen, wo der Strom hindurchfließt: Das Amperemeter wird in den Stromweg eingebaut. Die Spannung ist ein Unterschied zwischen zwei Punkten: Das Voltmeter wird an die beiden Anschlüsse der Lampe gelegt.',
        dedupeKey: 'k7lb2-m-bau-a-und-v',
      }),
      'Das Amperemeter misst die Stromstärke und wird in Reihe zum Bauteil geschaltet. Das Voltmeter misst die Spannung und wird parallel zum Bauteil geschaltet.',
    ),
  (): Task =>
    withFw(
      circuitBuildTask({
        question:
          'Baue einen Stromkreis aus Batterie, Lampe L1 und Schalter S1, in dem der Schalter die Lampe schaltet. Das Voltmeter V soll die Spannung an der Lampe messen.',
        cols: 5,
        rows: 3,
        stock: [
          { kind: 'battery', id: 'B' },
          { kind: 'switch', id: 'S1', label: 'S1' },
          { kind: 'lamp', id: 'L1', label: 'L1' },
          { kind: 'voltmeter', id: 'V1', label: 'V' },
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
        requires: [
          { type: 'closedLoop', through: ['L1', 'S1'] },
          { type: 'series', a: 'S1', b: 'L1' },
          { type: 'parallel', a: 'V1', b: 'L1' },
        ],
        reference: [
          { id: 'c1', col: 0, row: 0, rot: 1 },
          { id: 'S1', col: 1, row: 0, on: true },
          { id: 't1', col: 2, row: 0 },
          { id: 'w1', col: 3, row: 0 },
          { id: 'c3', col: 4, row: 0, rot: 2 },
          { id: 'B', col: 0, row: 1, rot: 1 },
          { id: 'V1', col: 2, row: 1, rot: 1 },
          { id: 'L1', col: 4, row: 1, rot: 1 },
          { id: 'c2', col: 0, row: 2 },
          { id: 'w2', col: 1, row: 2 },
          { id: 't2', col: 2, row: 2, rot: 2 },
          { id: 'w3', col: 3, row: 2 },
          { id: 'c4', col: 4, row: 2, rot: 3 },
        ],
        solution: 'Batterie, Schalter S1 und Lampe L1 liegen in einem Kreis; das Voltmeter V ist parallel zu L1 angeschlossen.',
        explanation:
          'Der Schalter liegt im Stromweg und schaltet die Lampe. Das Voltmeter wird mit seinen Anschlüssen an die beiden Enden der Lampe gelegt und gehört nicht in den Stromweg.',
        dedupeKey: 'k7lb2-m-bau-v-mit-schalter',
      }),
      'Ein Voltmeter wird immer parallel zu dem Bauteil angeschlossen, dessen Spannung man messen will. Der Schalter liegt dagegen in Reihe im Stromweg.',
    ),
)

export const PHYSIK_K7_LB2_NEU_GENERATORS: Record<string, Topic['generate']> = {
  'ph-k7-lb2-leitung': leitung,
  'ph-k7-lb2-stromstaerke__neu': stromstaerkeNeu,
  'ph-k7-lb2-spannung__neu': spannungNeu,
  'ph-k7-lb2-strom__neu': stromNeu,
  'ph-k7-lb2-ohm__neu': ohmNeu,
  'ph-k7-lb2-reihe__neu': reiheNeu,
  'ph-k7-lb2-parallel__neu': parallelNeu,
  'ph-k7-lb2-messen__neu': messenNeu,
}
