/**
 * Physik Gymnasium Sachsen, Klasse 6, Lernbereich 2: Eigenschaften und Bewegungen von Körpern.
 * Neu-Aufgabenbanken (händisch formuliert, alles bleibt neu: true / released: false).
 *
 *   - ph-k6-lb2-teilchenmodell  Teilchenmodell: Atome und Moleküle, Kohäsion, Adhäsion
 *   - ph-k6-lb2-diffusion  Diffusion und Brown’sche Bewegung
 *   - ph-k6-lb2-volumen__neu  Volumen bestimmen (Verdrängung, Hohlraum, Umrechnung)
 *   - ph-k6-lb2-dichte__neu  Dichte berechnen (Umstellen, Einheiten, m-V-Diagramm)
 *   - ph-k6-lb2-dichtestoffe__neu  Dichte von Stoffen vergleichen (Schichtung, Gase, Schwimmen)
 *   - ph-k6-lb2-masse__neu  Masse (Waagen, Einheiten, Ortsunabhängigkeit)
 *   - ph-k6-lb2-geschwindigkeit__neu  Gleichförmige Bewegung (Sachaufgaben, km/h)
 *   - ph-k6-lb2-bewegungsarten  Bewegungsarten: Gerade, Kreis, Schwingung
 *   - ph-k6-lb2-wegzeit__neu  Weg-Zeit-Diagramm (zeichnen, eintragen, auswerten)
 *   - ph-k6-lb2-einheiten__neu  Einheiten von v, s und t (Umrechnen, Einheitenrechnung)
 *   - ph-k6-lb2-lichtgeschwindigkeit  Lichtgeschwindigkeit und astronomische Entfernungen
 *
 * Prüfen: npx vitest run physikNeuQuality -t "K6 LB2"
 */
import { pick, type Rng } from '../lib/rng'
import type { CoordinateScene } from '../lib/coordinateScene'
import { wegZeitDiagramSvg } from '../lib/physikSvg'
import {
  barChartTask,
  causeEffectTask,
  choicePickTask,
  coordinateClickTask,
  coordinateDrawTask,
  dragDropSlotsTask,
  dragDropSortTask,
  mixedVariants,
  multiSelectTask,
  numberLineMultiTask,
  numberLineTask,
  pairMatchTask,
  valueTask,
} from './taskHelpers'
import type { Task, Topic } from './types'

export const PHYSIK_K6_LB2_NEU_TOPIC_IDS: readonly string[] = [
  'ph-k6-lb2-teilchenmodell',
  'ph-k6-lb2-diffusion',
  'ph-k6-lb2-volumen__neu',
  'ph-k6-lb2-dichte__neu',
  'ph-k6-lb2-dichtestoffe__neu',
  'ph-k6-lb2-masse__neu',
  'ph-k6-lb2-geschwindigkeit__neu',
  'ph-k6-lb2-bewegungsarten',
  'ph-k6-lb2-wegzeit__neu',
  'ph-k6-lb2-einheiten__neu',
  'ph-k6-lb2-lichtgeschwindigkeit',
]

// ─── Hilfsfunktionen (nur in dieser Datei) ─────────────────────────────────

const shuf = <T>(rng: Rng, items: readonly T[]): T[] => {
  const out = [...items]
  for (let i = out.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1))
    ;[out[i], out[j]] = [out[j]!, out[i]!]
  }
  return out
}

/** Zahl mit Dezimalkomma, ohne Gleitkomma-Reste. */
const de = (n: number): string => String(Number(n.toFixed(6))).replace('.', ',')
/** Große Zahlen mit Tausenderpunkt. */
const big = (n: number): string => n.toLocaleString('de-DE')
const r6 = (n: number): number => Number(n.toFixed(6))

/** dedupeKey + aufgabenspezifisches Fachwissen an eine Aufgabe hängen. */
const tag = (task: Task, key: string, fachwissen: string): Task => ({
  ...task,
  dedupeKey: key,
  fachwissen: { text: fachwissen },
})

interface McOpts {
  q: string
  correct: string
  wrong: string[]
  expl: string
  fw: string
  instr?: string
}
const mc = (rng: Rng, key: string, o: McOpts): Task =>
  tag(
    choicePickTask({
      question: o.q,
      choices: shuf(rng, [o.correct, ...o.wrong]),
      correct: o.correct,
      solution: o.correct,
      explanation: o.expl,
      instruction: o.instr ?? 'Tippe die richtige Antwort:',
    }),
    key,
    o.fw,
  )

interface MultiOpts {
  q: string
  correct: string[]
  wrong: string[]
  expl: string
  fw: string
  instr?: string
}
const multi = (key: string, o: MultiOpts): Task =>
  tag(
    multiSelectTask({
      question: o.q,
      choices: [...o.correct, ...o.wrong],
      correct: o.correct,
      solution: o.correct.join('; '),
      explanation: o.expl,
      instruction: o.instr ?? 'Tippe alle zutreffenden Antworten:',
    }),
    key,
    o.fw,
  )

interface PairOpts {
  q: string
  /** [links, rechts]; jede rechte Seite kommt nur einmal vor. */
  pairs: Array<[string, string]>
  expl: string
  fw: string
  instr?: string
  cause?: { leftTitle: string; rightTitle: string }
}
const pairs = (rng: Rng, key: string, o: PairOpts): Task => {
  const left = o.pairs.map(([l], i) => ({ id: `l${i}`, label: l }))
  const right = shuf(
    rng,
    o.pairs.map(([, r], i) => ({ id: `r${i}`, label: r })),
  )
  const correctLinks: Record<string, string> = {}
  o.pairs.forEach((_, i) => {
    correctLinks[`l${i}`] = `r${i}`
  })
  const base = {
    question: o.q,
    left,
    right,
    correctLinks,
    solution: o.pairs.map(([l, r]) => `${l} → ${r}`).join('; '),
    explanation: o.expl,
    instruction: o.instr,
  }
  const task = o.cause
    ? causeEffectTask({ ...base, leftTitle: o.cause.leftTitle, rightTitle: o.cause.rightTitle })
    : pairMatchTask(base)
  return tag(task, key, o.fw)
}

interface ValOpts {
  q: string
  value: number
  unit: string
  expl: string
  fw: string
  eps?: number
  visual?: string
}
const val = (key: string, o: ValOpts): Task => {
  const value = r6(o.value)
  return tag(
    valueTask({
      question: o.q,
      unit: o.unit,
      answerKind: Number.isInteger(value) ? 'integer' : 'decimal',
      value,
      solution: `${de(value)} ${o.unit}`,
      explanation: o.expl,
      eps: o.eps,
      visualContent: o.visual,
    }),
    key,
    o.fw,
  )
}

/** Ordnen (echte Reihenfolge): `labels` stehen bereits in der richtigen Reihenfolge. */
const sortTask = (
  key: string,
  o: { q: string; labels: string[]; solution: string; expl: string; fw: string },
): Task =>
  tag(
    dragDropSortTask({
      question: o.q,
      items: o.labels.map((label, i) => ({ label, value: i + 1 })),
      correctOrder: o.labels.map((_, i) => i),
      solution: o.solution,
      explanation: o.expl,
    }),
    key,
    o.fw,
  )

/** Formel bauen: `parts` in richtiger Reihenfolge, `distractor` bleibt übrig. */
const formulaTask = (
  rng: Rng,
  key: string,
  o: {
    q: string
    parts: string[]
    distractor: string
    solution: string
    expl: string
    fw: string
    mode: 'strict' | 'commutativeFactors'
  },
): Task => {
  const shuffled = shuf(
    rng,
    [...o.parts, o.distractor].map((label, i) => ({ label, value: i + 1 })),
  )
  return tag(
    dragDropSlotsTask({
      question: o.q,
      items: shuffled,
      correctSlots: o.parts.map((label) => shuffled.findIndex((it) => it.label === label)),
      solution: o.solution,
      explanation: o.expl,
      instruction: 'Ziehe die richtigen Blöcke in die Formelplätze. Einen Block brauchst du nicht.',
      checkMode: o.mode,
      rng,
    }),
    key,
    o.fw,
  )
}

/** Beispiele Kategorien zuordnen (links die Beispiele, gezogen werden die Kategorien). */
const classifyTask = (
  rng: Rng,
  key: string,
  o: { q: string; examples: Array<[string, string]>; expl: string; fw: string },
): Task => {
  const items = o.examples.map(([, cat], value) => ({ label: cat, value }))
  return tag(
    dragDropSlotsTask({
      question: o.q,
      items,
      correctSlots: o.examples.map((_, i) => i),
      slotLabels: o.examples.map(([ex]) => ex),
      solution: o.examples.map(([ex, cat]) => `${ex}: ${cat}`).join('; '),
      explanation: o.expl,
      instruction: 'Ziehe zu jedem Beispiel die passende Bewegungsart.',
      checkMode: 'strict',
      rng,
    }),
    key,
    o.fw,
  )
}

const seg = (id: string, x1: number, y1: number, x2: number, y2: number) => ({
  id,
  kind: 'segment' as const,
  x1,
  y1,
  x2,
  y2,
})

const scene = (xMax: number, yMax: number, objects: CoordinateScene['objects']): CoordinateScene => ({
  xRange: [0, xMax],
  yRange: [0, yMax],
  cellSize: 32,
  snap: 'integer',
  objects,
})

const K = 'ph:k6:lb2:'

// ─── Teilchenmodell ────────────────────────────────────────────────────────

const teilchenmodell: Topic['generate'] = mixedVariants(
  (rng) =>
    mc(rng, `${K}tm:mischung`, {
      q: 'Mischt man 50 ml Wasser und 50 ml Spiritus, misst man danach etwas weniger als 100 ml (etwa 96 ml). Welche Erklärung passt zum Teilchenmodell?',
      correct: 'Die kleineren Teilchen rutschen in die Lücken zwischen den größeren Teilchen.',
      wrong: [
        'Beim Mischen werden Teilchen zerstört.',
        'Ein Teil der Flüssigkeit verwandelt sich in Luft.',
        'Die Teilchen schrumpfen beim Mischen.',
      ],
      expl: 'Zwischen den Teilchen gibt es Zwischenräume. Beim Mischen passen Teilchen des einen Stoffes in die Lücken des anderen, deshalb ist das Gesamtvolumen kleiner als die Summe.',
      fw: 'Alle Stoffe bestehen aus kleinsten Teilchen mit Zwischenräumen. Werden zwei Flüssigkeiten gemischt, können sich die Teilchen ineinanderschieben, ohne dass etwas verloren geht.',
    }),
  () =>
    multi(`${K}tm:zwischenraum`, {
      q: 'Welche Beobachtungen lassen sich mit Zwischenräumen zwischen den Teilchen erklären?',
      correct: [
        'Wasser und Spiritus ergeben zusammen weniger als die Summe der Volumina.',
        'Luft in einer Spritze lässt sich zusammendrücken.',
        'Ein Löffel Zucker verschwindet im Tee, der Pegel steigt kaum.',
      ],
      wrong: [
        'Ein Stein sinkt in Wasser.',
        'Ein Körper mit gleichem Volumen aus Eisen ist schwerer als einer aus Holz.',
        'Ein Radfahrer legt in gleichen Zeiten gleiche Strecken zurück.',
      ],
      expl: 'Mischung, Zusammendrücken von Luft und das Auflösen von Zucker zeigen Lücken zwischen den Teilchen. Sinken und Massenunterschiede gehören zur Dichte, die gleichmäßige Fahrt zur Bewegung.',
      fw: 'Das Teilchenmodell erklärt, warum sich Gase zusammendrücken lassen und Stoffe sich ineinander verteilen. Die Dichte hängt dagegen von Teilchenmasse und Teilchenabstand ab.',
    }),
  (rng) =>
    pairs(rng, `${K}tm:formeln`, {
      q: 'Ordne jeder Teilchenart die passende Zusammensetzung zu.',
      pairs: [
        ['H₂O (Wasser)', '2 Wasserstoff-Atome und 1 Sauerstoff-Atom'],
        ['O₂ (Sauerstoff)', '2 Sauerstoff-Atome'],
        ['CO₂ (Kohlenstoffdioxid)', '1 Kohlenstoff-Atom und 2 Sauerstoff-Atome'],
        ['He (Helium)', 'ein einzelnes Atom'],
      ],
      expl: 'Die tiefgestellte Zahl in der Formel gibt an, wie viele Atome der davorstehenden Sorte im Molekül sind. Helium kommt als einzelnes Atom vor.',
      fw: 'Ein Molekül besteht aus mindestens zwei Atomen, die zusammenhalten. Edelgase wie Helium bestehen aus einzelnen Atomen.',
    }),
  (rng) =>
    mc(rng, `${K}tm:meniskus`, {
      q: 'In einem dünnen Glasrohr steht das Wasser am Rand etwas höher als in der Mitte. Warum?',
      correct: 'Die Anziehung zwischen Wasser- und Glasteilchen ist größer als die zwischen den Wasserteilchen.',
      wrong: [
        'Glasteilchen sind schwerer als Wasserteilchen.',
        'Das Wasser wird am Rand wärmer.',
        'Die Wasserteilchen am Rand sind größer.',
      ],
      expl: 'Das Wasser haftet am Glas stärker (Adhäsion) als die Wasserteilchen untereinander zusammenhalten (Kohäsion). Deshalb wird der Rand hochgezogen.',
      fw: 'Adhäsion ist die Anziehung zwischen Teilchen verschiedener Stoffe, Kohäsion die zwischen gleichen Teilchen. Überwiegt die Adhäsion, krümmt sich die Oberfläche am Gefäßrand nach oben.',
    }),
  (rng) =>
    mc(rng, `${K}tm:quecksilber`, {
      q: 'Quecksilber bildet auf einer Glasplatte kugelige Tropfen und benetzt das Glas nicht. Welche Ursache hat das?',
      correct: 'Die Kohäsion zwischen den Quecksilberteilchen ist größer als die Adhäsion zum Glas.',
      wrong: [
        'Quecksilber hat keine Teilchen.',
        'Die Adhäsion zum Glas ist größer als die Kohäsion.',
        'Quecksilber ist zu leicht, um das Glas zu berühren.',
      ],
      expl: 'Die Quecksilberteilchen ziehen sich stärker untereinander an als das Glas sie anzieht. Daher ziehen sie sich zu Kugeln zusammen.',
      fw: 'Ob eine Flüssigkeit eine Oberfläche benetzt, hängt vom Verhältnis von Kohäsion und Adhäsion ab. Bei Quecksilber überwiegt die Kohäsion deutlich.',
    }),
  () =>
    multi(`${K}tm:adhaesion`, {
      q: 'Bei welchen Vorgängen spielt die Adhäsion die entscheidende Rolle?',
      correct: [
        'Kreide hinterlässt Striche auf der Tafel.',
        'Ein Wassertropfen bleibt an der Fensterscheibe hängen.',
        'Klebstoff haftet an einem Blatt Papier.',
      ],
      wrong: [
        'Zwei Wassertropfen fließen zu einem zusammen.',
        'Quecksilber zieht sich zu einer Kugel zusammen.',
        'Ein Wasserläufer läuft über die Wasseroberfläche.',
      ],
      expl: 'Adhäsion wirkt zwischen verschiedenen Stoffen: Kreide und Tafel, Wasser und Glas, Klebstoff und Papier. Bei den übrigen Beispielen halten gleiche Teilchen zusammen (Kohäsion).',
      fw: 'Adhäsion bedeutet Anhaften verschiedener Stoffe aneinander. Kohäsion hält die Teilchen eines Stoffes zusammen und formt zum Beispiel Tropfen.',
    }),
  (rng) => {
    const mol = pick(rng, [
      { n: 'Wassermoleküle', a: 3, f: 'H₂O' },
      { n: 'Kohlenstoffdioxid-Moleküle', a: 3, f: 'CO₂' },
      { n: 'Sauerstoff-Moleküle', a: 2, f: 'O₂' },
      { n: 'Methan-Moleküle', a: 5, f: 'CH₄' },
    ])
    const count = pick(rng, [4, 5, 6, 7, 8])
    return val(`${K}tm:atome:${mol.f}:${count}`, {
      q: `Ein Molekül ${mol.f} besteht aus ${mol.a} Atomen. Wie viele Atome enthalten ${count} ${mol.n}?`,
      value: mol.a * count,
      unit: 'Atome',
      expl: `${count} · ${mol.a} = ${mol.a * count} Atome.`,
      fw: 'Moleküle sind Verbände aus Atomen. Die Zahl der Atome ergibt sich aus der Formel des Moleküls, multipliziert mit der Zahl der Moleküle.',
    })
  },
  () =>
    sortTask(`${K}tm:groesse`, {
      q: 'Ordne nach Größe, das Kleinste zuerst.',
      labels: ['Wasserstoff-Atom', 'Wasser-Molekül', 'Bakterium', 'Haardicke', 'Sandkorn'],
      solution: 'Wasserstoff-Atom, Wasser-Molekül, Bakterium, Haardicke, Sandkorn',
      expl: 'Ein Atom misst etwa 0,1 nm, ein Wassermolekül etwa 0,3 nm. Ein Bakterium ist rund 1 µm groß, ein Haar etwa 0,07 mm dick und ein Sandkorn bis zu 0,5 mm.',
      fw: 'Atome und Moleküle sind millionenfach kleiner als alles, was man im Alltag sieht. Selbst ein Lichtmikroskop löst sie nicht auf.',
    }),
  (rng) =>
    mc(rng, `${K}tm:modell`, {
      q: 'Im Teilchenmodell zeichnet man Teilchen als farbige Kugeln. Was ist die richtige Sicht auf dieses Modell?',
      correct: 'Das Modell vereinfacht die Wirklichkeit und erklärt damit Beobachtungen.',
      wrong: [
        'Atome sind wirklich farbige Kugeln.',
        'Das Modell zeigt die Wirklichkeit genau so, wie ein Mikroskop sie abbildet.',
        'Ein Modell ist erst gültig, wenn man es sehen kann.',
      ],
      expl: 'Ein Modell lässt Unwichtiges weg und macht Zusammenhänge verständlich. Die Farben und die Kugelform sind nur Darstellungsmittel.',
      fw: 'Physikalische Modelle sind Denkwerkzeuge, die bestimmte Beobachtungen erklären. Sie müssen nicht aussehen wie die Wirklichkeit.',
    }),
  (rng) =>
    pairs(rng, `${K}tm:ursache`, {
      q: 'Ordne jeder Beobachtung die passende Erklärung zu.',
      pairs: [
        ['Zwei Wassertropfen fließen zu einem zusammen', 'Kohäsion: gleiche Teilchen ziehen sich an'],
        ['Kreidestaub haftet an der Tafel', 'Adhäsion: verschiedene Stoffe ziehen sich an'],
        ['Wasser und Spiritus ergeben weniger als die Summe der Volumina', 'Zwischenräume: Teilchen schieben sich ineinander'],
        ['Wasser lässt sich in zwei Gase zerlegen', 'Moleküle bestehen aus Atomen'],
      ],
      cause: { leftTitle: 'Beobachtung', rightTitle: 'Erklärung' },
      expl: 'Jede Beobachtung gehört zu genau einer Eigenschaft im Teilchenmodell: Zusammenhalt, Anhaften, Lücken oder Aufbau der Moleküle.',
      fw: 'Das Teilchenmodell liefert für ganz verschiedene Beobachtungen eine gemeinsame Erklärung. Kohäsion, Adhäsion, Zwischenräume und der Aufbau aus Atomen sind seine Bausteine.',
    }),
  (rng) =>
    mc(rng, `${K}tm:kleber`, {
      q: 'Warum hält Holzleim zwei Holzbretter zusammen?',
      correct: 'Der Leim haftet am Holz (Adhäsion) und hält in sich zusammen (Kohäsion).',
      wrong: [
        'Der Leim zieht die Bretter durch Schwerkraft zusammen.',
        'Der Leim schmilzt das Holz und macht aus beiden ein Brett.',
        'Der Leim verdrängt alle Teilchen aus dem Holz.',
      ],
      expl: 'Es braucht beides: Adhäsion zwischen Leim und Holz und Kohäsion im Leim selbst. Fehlt eines, reißt die Verbindung.',
      fw: 'Klebeverbindungen beruhen auf Adhäsion an den Oberflächen und Kohäsion im Klebstoff. Rauere Flächen vergrößern die Kontaktfläche und verbessern die Haftung.',
    }),
  (rng) =>
    mc(rng, `${K}tm:molekuel`, {
      q: 'Was ist ein Molekül?',
      correct: 'Ein Teilchen aus mindestens zwei Atomen, die zusammenhalten.',
      wrong: [
        'Ein besonders kleines einzelnes Atom.',
        'Der Kern eines Atoms.',
        'Ein Teilchen, das nur in Flüssigkeiten vorkommt.',
      ],
      expl: 'Moleküle sind Verbindungen aus Atomen, zum Beispiel H₂O aus drei Atomen. Sie kommen in Gasen, Flüssigkeiten und Festkörpern vor.',
      fw: 'Atome sind die Bausteine der Moleküle. Wasser, Sauerstoff und Kohlenstoffdioxid bestehen aus Molekülen.',
    }),
  (rng) =>
    mc(rng, `${K}tm:luft-wasser`, {
      q: 'Luft in einer Spritze lässt sich leicht zusammendrücken, Wasser kaum. Was sagt das Teilchenmodell dazu?',
      correct: 'Zwischen den Luftteilchen ist viel Platz, zwischen Wasserteilchen kaum.',
      wrong: [
        'Luftteilchen sind weicher als Wasserteilchen.',
        'Wasserteilchen sind größer und lassen sich nicht verkleinern.',
        'Luft besteht nicht aus Teilchen.',
      ],
      expl: 'Beim Zusammendrücken rücken die Teilchen näher zusammen. Das geht nur, wenn vorher große Zwischenräume vorhanden waren.',
      fw: 'Gase haben große Abstände zwischen den Teilchen und sind deshalb gut zusammendrückbar. Flüssigkeiten sind dagegen fast nicht zusammendrückbar.',
    }),
)

// ─── Diffusion und Brown'sche Bewegung ─────────────────────────────────────

const diffusion: Topic['generate'] = mixedVariants(
  (rng) =>
    mc(rng, `${K}dif:tinte`, {
      q: 'Ein Tropfen Tinte färbt in einem ruhenden Wasserglas nach und nach das ganze Wasser, obwohl niemand rührt. Warum?',
      correct: 'Die Teilchen beider Stoffe bewegen sich ungeordnet und durchmischen sich dabei.',
      wrong: [
        'Die Tinte ist leichter als Wasser und steigt nach oben.',
        'Das Wasser fließt von selbst im Kreis.',
        'Die Glaswand zieht die Tinte an.',
      ],
      expl: 'Die Teilchen sind ständig in ungeordneter Bewegung. Dadurch verteilen sich Tinten- und Wasserteilchen gleichmäßig.',
      fw: 'Diffusion ist die selbständige Durchmischung von Stoffen durch die ungeordnete Bewegung ihrer Teilchen. Sie läuft ohne Rühren und ohne Strömung ab.',
    }),
  () =>
    sortTask(`${K}dif:geschwindigkeit`, {
      q: 'Ordne nach der Geschwindigkeit der Durchmischung unter sonst gleichen Bedingungen, die schnellste zuerst.',
      labels: ['Duftstoff in Luft', 'Tinte in Wasser', 'Gold in Blei (über Jahre)'],
      solution: 'Duftstoff in Luft, Tinte in Wasser, Gold in Blei',
      expl: 'In Gasen bewegen sich die Teilchen fast frei, in Flüssigkeiten behindern sie sich, in Festkörpern sitzen sie auf festen Plätzen und tauschen sie nur äußerst selten.',
      fw: 'Je größer die Beweglichkeit der Teilchen, desto schneller diffundiert ein Stoff. Gase diffundieren am schnellsten, Festkörper kaum merklich.',
    }),
  (rng) =>
    mc(rng, `${K}dif:brown`, {
      q: 'Robert Brown sah 1827 unter dem Mikroskop, dass Pollenkörnchen in Wasser ständig zittern. Was ist die Ursache?',
      correct: 'Unsichtbar kleine Wasserteilchen stoßen von allen Seiten ungleichmäßig gegen das Körnchen.',
      wrong: [
        'Die Pollenkörnchen sind lebendig und schwimmen selbst.',
        'Das Mikroskoplicht erzeugt eine Strömung im Wasser.',
        'Das Körnchen schwingt von selbst, das Wasser ruht.',
      ],
      expl: 'Die Wasserteilchen treffen das Körnchen aus allen Richtungen. Weil die Stöße nie genau gleich stark sind, ruckt es mal in die eine, mal in die andere Richtung.',
      fw: 'Die Brown’sche Bewegung ist die zufällige Zickzackbewegung kleiner sichtbarer Teilchen in Flüssigkeiten oder Gasen. Sie macht die Bewegung der unsichtbaren Teilchen indirekt sichtbar.',
    }),
  () =>
    multi(`${K}dif:brown-aussagen`, {
      q: 'Welche Aussagen zur Brown’schen Bewegung stimmen?',
      correct: [
        'Die Richtung der Bewegung ändert sich ständig und zufällig.',
        'Sie ist ein Hinweis darauf, dass Stoffe aus Teilchen bestehen.',
        'Sie zeigt indirekt, dass sich Flüssigkeitsteilchen bewegen.',
      ],
      wrong: [
        'Man sieht im Mikroskop die Wasserteilchen selbst zittern.',
        'Sie tritt nur bei lebenden Teilchen auf.',
      ],
      expl: 'Sichtbar sind nur die größeren Körnchen, die von unsichtbaren Teilchen gestoßen werden. Lebendig müssen sie nicht sein; Rußteilchen in Luft zeigen dasselbe.',
      fw: 'Die Brown’sche Bewegung entsteht durch die Stöße der unsichtbaren Teilchen des umgebenden Stoffs. Albert Einstein erklärte sie 1905 rechnerisch.',
    }),
  (rng) =>
    mc(rng, `${K}dif:fehlvorstellung`, {
      q: 'Lea sagt: „Bei der Diffusion von Tinte in Wasser bewegen sich nur die Tintenteilchen, die Wasserteilchen ruhen.“ Was ist richtig?',
      correct: 'Beide Stoffe bestehen aus ständig bewegten Teilchen, die sich dabei gegenseitig durchmischen.',
      wrong: [
        'Lea hat recht, denn nur Farbstoffe können wandern.',
        'Nur die Wasserteilchen bewegen sich, die Tinte wird mitgerissen.',
        'Es bewegt sich gar nichts, die Tinte wird nur von der Schwerkraft verteilt.',
      ],
      expl: 'Alle Teilchen sind in Bewegung. Weil sich beide Teilchensorten bewegen, geraten Tinten- und Wasserteilchen immer mehr durcheinander.',
      fw: 'Diffusion ist ein Austausch: Beide Stoffe dringen ineinander ein. Es gibt keinen ruhenden Stoff, in dem sich ein anderer bewegt.',
    }),
  (rng) =>
    mc(rng, `${K}dif:ende`, {
      q: 'Nach einigen Stunden ist die Tinte im Wasserglas völlig gleichmäßig verteilt. Was geschieht mit den Teilchen jetzt?',
      correct: 'Sie bewegen sich weiter ungeordnet, die Mischung bleibt aber gleichmäßig.',
      wrong: [
        'Sie bleiben ab jetzt an ihrem Platz stehen.',
        'Sie sortieren sich langsam wieder nach Tinte und Wasser.',
        'Die Tintenteilchen sinken nach unten ab.',
      ],
      expl: 'Die Teilchenbewegung hört nie auf. Es wandern überall ähnlich viele Tintenteilchen in jede Richtung, deshalb sieht man keine Veränderung mehr.',
      fw: 'Auch nach vollständiger Durchmischung bewegen sich die Teilchen weiter. Die Mischung bleibt nur deshalb gleichmäßig, weil sich die Wege in alle Richtungen ausgleichen.',
    }),
  (rng) =>
    mc(rng, `${K}dif:gold-blei`, {
      q: 'Presst man eine Goldplatte jahrelang auf eine Bleiplatte, findet man Goldteilchen im Blei. Was zeigt das?',
      correct: 'Auch Teilchen fester Stoffe können sich bewegen, wenn auch sehr langsam.',
      wrong: [
        'Feste Stoffe bestehen nicht aus Teilchen.',
        'Das Blei ist dort geschmolzen.',
        'Gold ist leichter als Blei und steigt nach oben.',
      ],
      expl: 'Selbst in Festkörpern wandern Teilchen, nur extrem langsam. Das Ergebnis zeigt Diffusion im festen Zustand.',
      fw: 'Diffusion gibt es in Gasen, Flüssigkeiten und Festkörpern. In festen Stoffen dauert sie Jahre, weil die Teilchen kaum Platz zum Wandern haben.',
    }),
  (rng) =>
    mc(rng, `${K}dif:co2`, {
      q: 'In ein Gefäß mit Kohlenstoffdioxid (schwerer als Luft) wird oben Luft gefüllt. Nach Tagen ist alles gemischt. Was erklärt das?',
      correct: 'Die Teilchen bewegen sich ständig ungeordnet und durchmischen sich trotz unterschiedlicher Dichte.',
      wrong: [
        'Kohlenstoffdioxid wird zu Luft umgewandelt.',
        'Die schwereren Teilchen steigen nach oben.',
        'Luft drückt das Kohlenstoffdioxid aus dem Gefäß.',
      ],
      expl: 'Die Dichte würde nur eine Schichtung bewirken. Die ungeordnete Teilchenbewegung sorgt dennoch für vollständige Durchmischung.',
      fw: 'Diffusion wirkt der Schichtung nach Dichte entgegen. Deshalb entmischen sich Gase in ruhender Luft nicht von selbst.',
    }),
  () =>
    multi(`${K}dif:beispiele`, {
      q: 'Welche Vorgänge beruhen auf Diffusion?',
      correct: [
        'Ein Teebeutel färbt ruhendes Wasser allmählich.',
        'Kuchenduft verbreitet sich bei geschlossenen Türen im Flur.',
        'Zucker süßt unverrührten Tee langsam bis nach oben.',
      ],
      wrong: [
        'Tee wird mit einem Löffel umgerührt.',
        'Wind trägt Rauch weg.',
        'Ein Stein sinkt im Wasser nach unten.',
      ],
      expl: 'Diffusion braucht keine Strömung. Umrühren und Wind sind Strömungen, das Sinken ist eine Folge der Dichte.',
      fw: 'Bei Diffusion durchmischen sich Stoffe nur durch Teilchenbewegung. Strömungen beschleunigen die Verteilung zusätzlich, sind aber keine Diffusion.',
    }),
  (rng) =>
    mc(rng, `${K}dif:gross`, {
      q: 'Warum zittern größere Staubkörner in der Luft nicht sichtbar, sehr kleine Rußteilchen dagegen schon?',
      correct: 'Bei großen Körnern gleichen sich die vielen Stöße von allen Seiten fast aus.',
      wrong: [
        'Große Körner haben keine Teilchen.',
        'Rußteilchen sind schwerer und fallen schneller.',
        'Große Körner werden von der Luft nicht berührt.',
      ],
      expl: 'Je kleiner das Teilchen, desto weniger Stöße treffen es und desto weniger gleichen sie sich aus. Dann ist die Bewegung sichtbar.',
      fw: 'Die Brown’sche Bewegung wird mit wachsender Teilchengröße schwächer. Bei Alltagsgegenständen ist sie unmerklich.',
    }),
  (rng) =>
    pairs(rng, `${K}dif:forscher`, {
      q: 'Ordne jede Person ihrem Beitrag zur Brown’schen Bewegung zu.',
      pairs: [
        ['Robert Brown (1827)', 'beobachtet zitternde Pollenkörnchen in Wasser'],
        ['Albert Einstein (1905)', 'erklärt die Bewegung durch Stöße unsichtbarer Teilchen'],
        ['Jean Perrin (um 1908)', 'bestätigt die Erklärung durch genaue Messungen'],
      ],
      expl: 'Brown entdeckte das Phänomen, Einstein berechnete es, Perrin bestätigte es im Experiment. Damit wurde die Existenz von Atomen und Molekülen gestützt.',
      fw: 'Die Brown’sche Bewegung war ein wichtiger Beleg für das Teilchenmodell. Sie machte die Teilchenbewegung messbar.',
    }),
  (rng) =>
    mc(rng, `${K}dif:gas-fluessig`, {
      q: 'Warum diffundiert ein Duftstoff in Luft schneller als Tinte in Wasser?',
      correct: 'In Gasen liegen die Teilchen weit auseinander und können sich fast ungehindert bewegen.',
      wrong: [
        'Duftstoffteilchen sind leichter als Tintenteilchen.',
        'In Wasser bewegen sich Teilchen überhaupt nicht.',
        'Luft ist wärmer als Wasser.',
      ],
      expl: 'In Flüssigkeiten stoßen die Teilchen ständig gegen Nachbarn und kommen langsam voran. In Gasen fliegen sie weit, bevor sie zusammenstoßen.',
      fw: 'Die Beweglichkeit der Teilchen bestimmt die Diffusionsgeschwindigkeit. Gase sind dabei meist deutlich schneller als Flüssigkeiten.',
    }),
)

// ─── Volumen (Ergänzung) ───────────────────────────────────────────────────

const volumen: Topic['generate'] = mixedVariants(
  (rng) => {
    const s = pick(rng, [
      { o: 'einen Kieselstein', a: 50, b: 68 },
      { o: 'eine Schraube', a: 40, b: 47 },
      { o: 'einen Schlüsselbund', a: 60, b: 83 },
      { o: 'ein Stück Kupferrohr', a: 30, b: 42 },
    ])
    return val(`${K}vol:verdraengung:${s.o}`, {
      q: `In einem Messzylinder steht das Wasser bei ${s.a} ml. Nach dem Eintauchen von ${s.o} zeigt der Zylinder ${s.b} ml. Wie groß ist das Volumen des Körpers?`,
      value: s.b - s.a,
      unit: 'cm³',
      expl: `Der Körper verdrängt Wasser: ${s.b} ml − ${s.a} ml = ${s.b - s.a} ml. Wegen 1 ml = 1 cm³ ist V = ${s.b - s.a} cm³.`,
      fw: 'Das Volumen unregelmäßiger Körper bestimmt man aus dem Anstieg des Wasserstands, den sie beim Eintauchen verursachen. Dabei gilt 1 ml = 1 cm³.',
    })
  },
  (rng) => {
    const s = pick(rng, [
      { a: 40, v1: 12, v2: 15 },
      { a: 75, v1: 20, v2: 18 },
      { a: 100, v1: 7, v2: 9 },
    ])
    return val(`${K}vol:pegel:${s.a}-${s.v1}-${s.v2}`, {
      q: `Ein Messzylinder enthält ${s.a} ml Wasser. Du legst nacheinander zwei Körper hinein, ihre Volumina betragen ${s.v1} cm³ und ${s.v2} cm³. Welche Marke zeigt der Wasserstand danach?`,
      value: s.a + s.v1 + s.v2,
      unit: 'ml',
      expl: `${s.a} ml + ${s.v1} ml + ${s.v2} ml = ${s.a + s.v1 + s.v2} ml.`,
      fw: 'Jeder untergetauchte Körper verdrängt so viel Wasser, wie sein Volumen beträgt. Die Volumina addieren sich zum ursprünglichen Wasserstand.',
    })
  },
  (rng) => {
    const s = pick(rng, [
      { t: 'Ein Trinkglas fasst 0,25 l. Wie viele ml sind das?', v: 250, u: 'ml', e: '0,25 · 1000 = 250 ml.' },
      { t: 'Eine Teekanne fasst 1,2 l. Wie viele ml sind das?', v: 1200, u: 'ml', e: '1,2 · 1000 = 1200 ml.' },
      { t: 'Ein Aquarium fasst 60 l. Wie viele cm³ sind das?', v: 60000, u: 'cm³', e: '1 l = 1000 cm³, also 60 · 1000 = 60 000 cm³.' },
      { t: 'Eine Flasche fasst 750 ml. Wie viele Liter sind das?', v: 0.75, u: 'l', e: '750 : 1000 = 0,75 l.' },
      { t: 'Ein Eimer fasst 12 000 cm³. Wie viele Liter sind das?', v: 12, u: 'l', e: '12 000 : 1000 = 12 l.' },
    ])
    return val(`${K}vol:umrechnen:${s.u}:${s.v}`, {
      q: s.t,
      value: s.v,
      unit: s.u,
      expl: s.e,
      fw: 'Es gilt 1 l = 1000 ml = 1000 cm³. Beim Umrechnen zwischen Liter und Milliliter wird mit 1000 multipliziert oder durch 1000 geteilt.',
    })
  },
  (rng) => {
    const s = pick(rng, [
      { n: 'Ein Becken', l: 8, b: 4, h: 1.5, v: 48, L: 48000 },
      { n: 'Ein Planschbecken', l: 3, b: 2, h: 0.4, v: 2.4, L: 2400 },
      { n: 'Ein Schwimmbecken', l: 10, b: 5, h: 2, v: 100, L: 100000 },
    ])
    return val(`${K}vol:becken:${s.l}-${s.b}-${s.h}`, {
      q: `${s.n} ist ${de(s.l)} m lang, ${de(s.b)} m breit und ${de(s.h)} m tief gefüllt. Wie viele Liter Wasser enthält es?`,
      value: s.L,
      unit: 'l',
      expl: `V = ${de(s.l)} · ${de(s.b)} · ${de(s.h)} = ${de(s.v)} m³. Wegen 1 m³ = 1000 l sind das ${big(s.L)} l.`,
      fw: 'Das Volumen eines Quaders ist Länge mal Breite mal Höhe. Ein Kubikmeter fasst 1000 Liter.',
    })
  },
  (rng) =>
    mc(rng, `${K}vol:wuerfel`, {
      q: 'Bei einem Würfel wird die Kantenlänge verdoppelt. Wie ändert sich das Volumen?',
      correct: 'Es wird 8-mal so groß.',
      wrong: ['Es verdoppelt sich.', 'Es wird 4-mal so groß.', 'Es wird 6-mal so groß.'],
      expl: 'Länge, Breite und Höhe verdoppeln sich, also wird das Volumen 2 · 2 · 2 = 8-mal so groß.',
      fw: 'Das Volumen wächst mit der dritten Potenz der Kantenlänge. Eine doppelt so lange Kante bedeutet acht Mal so viel Platz.',
    }),
  (rng) =>
    mc(rng, `${K}vol:methode`, {
      q: 'Wie bestimmt man am besten das Volumen eines unregelmäßig geformten Steins?',
      correct: 'Man taucht ihn in Wasser und misst, wie viel Wasser er verdrängt.',
      wrong: [
        'Man misst Länge, Breite und Höhe mit dem Lineal und multipliziert.',
        'Man wiegt ihn: Die Masse in g ist sein Volumen in cm³.',
        'Man misst seine Oberfläche mit dem Maßband.',
      ],
      expl: 'Für unregelmäßige Körper gibt es keine einfache Formel. Die Wasserverdrängung liefert das Volumen direkt.',
      fw: 'Das Verdrängungsverfahren funktioniert bei allen Körpern, die nicht im Wasser aufquellen oder sich lösen. Masse und Volumen sind verschiedene Größen und nur über die Dichte verknüpft.',
    }),
  (rng) =>
    mc(rng, `${K}vol:ablesen`, {
      q: 'Wie liest man den Wasserstand in einem Messzylinder richtig ab?',
      correct: 'Auf Augenhöhe am tiefsten Punkt der gekrümmten Wasseroberfläche.',
      wrong: [
        'Von oben schräg auf den höchsten Rand der Wasseroberfläche.',
        'Von unten am äußeren Glasrand.',
        'Am Rand des Zylinders, an dem das Wasser am höchsten steht.',
      ],
      expl: 'Das Wasser krümmt sich am Glasrand nach oben. Man liest auf Augenhöhe am tiefsten Punkt der Krümmung ab, damit der Blickwinkel keinen Fehler erzeugt.',
      fw: 'Blickt man schräg auf die Skala, entsteht ein Ablesefehler (Parallaxenfehler). Außerdem ist die Wasseroberfläche im engen Zylinder gekrümmt, das muss man beim Ablesen beachten.',
    }),
  () =>
    sortTask(`${K}vol:sortieren`, {
      q: 'Ordne die Volumina der Größe nach, das kleinste zuerst.',
      labels: ['30 ml', '150 cm³', '0,5 l', '0,001 m³', '2 dm³'],
      solution: '30 ml, 150 cm³, 0,5 l, 0,001 m³, 2 dm³',
      expl: 'In cm³: 30 ml = 30, 150 cm³ = 150, 0,5 l = 500, 0,001 m³ = 1000 und 2 dm³ = 2000.',
      fw: 'Zum Vergleichen rechnet man alle Angaben in dieselbe Einheit um. Es gilt 1 ml = 1 cm³, 1 l = 1 dm³ = 1000 cm³ und 1 m³ = 1000 l.',
    }),
  () =>
    tag(
      numberLineMultiTask({
        question: 'Trage die Füllmengen von drei Messbechern auf der Literskala ein.',
        min: 0,
        max: 2,
        step: 0.5,
        snap: 0.25,
        labelEvery: 1,
        items: [
          { id: 'a', label: '750 ml', value: 0.75 },
          { id: 'b', label: '1250 ml', value: 1.25 },
          { id: 'c', label: '250 ml', value: 0.25 },
        ],
        solution: '750 ml = 0,75 l; 1250 ml = 1,25 l; 250 ml = 0,25 l',
        explanation: 'Durch 1000 geteilt ergibt sich 0,75 l, 1,25 l und 0,25 l. Diese Werte liegen zwischen den beschrifteten Marken.',
        dedupeKey: `${K}vol:zahlenstrahl`,
      }),
      `${K}vol:zahlenstrahl`,
      'Milliliter und Liter hängen über den Faktor 1000 zusammen. Auf der Literskala stehen 250 ml für ein Viertel, 500 ml für die Hälfte eines Liters.',
    ),
  (rng) =>
    mc(rng, `${K}vol:kies`, {
      q: 'Ein Eimer ist bis zum Rand mit Kies gefüllt. Man kann trotzdem noch Wasser nachgießen. Warum?',
      correct: 'Zwischen den Steinen bleiben Hohlräume.',
      wrong: [
        'Kies nimmt das Wasser wie ein Schwamm auf.',
        'Wasser hat kein Volumen.',
        'Der Kies wird beim Nässen kleiner.',
      ],
      expl: 'Die Steine berühren sich nur an wenigen Stellen. Dazwischen bleibt Platz, den das Wasser füllt.',
      fw: 'Das Gesamtvolumen eines Haufens setzt sich aus dem Volumen der Körper und der Hohlräume zusammen. Dieselbe Idee beschreibt im Teilchenmodell die Zwischenräume.',
    }),
  (rng) => {
    const s = pick(rng, [
      { g: '50 cm × 30 cm', f: 1500, h: 2, v: 3000 },
      { g: '40 cm × 25 cm', f: 1000, h: 1.5, v: 1500 },
      { g: '60 cm × 30 cm', f: 1800, h: 1, v: 1800 },
    ])
    return val(`${K}vol:aquarium:${s.g}`, {
      q: `Ein Aquarium hat eine Grundfläche von ${s.g}. Nach dem Einlegen eines Steins steigt der Wasserstand um ${de(s.h)} cm. Welches Volumen hat der Stein?`,
      value: s.v,
      unit: 'cm³',
      expl: `Der Anstieg entspricht einem Quader mit der Grundfläche ${s.f} cm² und der Höhe ${de(s.h)} cm: V = ${s.f} · ${de(s.h)} = ${s.v} cm³.`,
      fw: 'Der Stein verdrängt genau so viel Wasser, wie er selbst Volumen hat. Das verdrängte Wasser bildet eine Schicht über der gesamten Grundfläche.',
    })
  },
  () =>
    multi(`${K}vol:quader`, {
      q: 'Bei welchen Körpern kannst du das Volumen direkt mit Länge mal Breite mal Höhe berechnen?',
      correct: ['Ziegelstein', 'Streichholzschachtel', 'Würfelzucker'],
      wrong: ['Kartoffel', 'Kieselstein', 'Schlüssel'],
      expl: 'Quaderförmige Körper haben ebene Flächen und rechte Winkel. Kartoffel, Kiesel und Schlüssel sind unregelmäßig und brauchen die Wasserverdrängung.',
      fw: 'Die Formel V = l · b · h gilt nur für Quader und Würfel. Alle anderen Körper bestimmt man zum Beispiel durch Verdrängung.',
    }),
  (rng) =>
    pairs(rng, `${K}vol:einheiten`, {
      q: 'Ordne gleiche Volumenangaben einander zu.',
      pairs: [
        ['1 ml', '1 cm³'],
        ['1 l', '1000 ml'],
        ['1 m³', '1000 l'],
        ['1 mm³', '0,001 cm³'],
      ],
      expl: 'Ein Milliliter entspricht einem Kubikzentimeter, ein Liter 1000 Millilitern, ein Kubikmeter 1000 Litern und ein Kubikmillimeter einem Tausendstel Kubikzentimeter.',
      fw: 'Volumeneinheiten sind über Faktoren von 10, 100 und 1000 verbunden. Am häufigsten braucht man 1 ml = 1 cm³ und 1 l = 1000 ml.',
    }),
)

// ─── Dichte (Ergänzung) ────────────────────────────────────────────────────

const dichte: Topic['generate'] = mixedVariants(
  (rng) => {
    const s = pick(rng, [
      { o: 'Ein Aluminiumquader', rho: 2.7, m: 135, v: 50 },
      { o: 'Ein Eisenstück', rho: 7.8, m: 156, v: 20 },
      { o: 'Ein Kupferstück', rho: 8.9, m: 89, v: 10 },
      { o: 'Ein Bleistück', rho: 11.3, m: 113, v: 10 },
      { o: 'Ein Silberbarren', rho: 10.5, m: 105, v: 10 },
    ])
    return val(`${K}rho:volumen:${s.o}`, {
      q: `${s.o} hat die Masse ${s.m} g. Der Stoff hat die Dichte ${de(s.rho)} g/cm³. Wie groß ist das Volumen?`,
      value: s.v,
      unit: 'cm³',
      expl: `Aus ρ = m / V folgt V = m / ρ = ${s.m} : ${de(s.rho)} = ${s.v} cm³.`,
      fw: 'Die Formel ρ = m / V lässt sich nach dem Volumen umstellen: V = m / ρ. Dabei bleiben die Einheiten g und g/cm³ zusammenpassend, das Ergebnis steht dann in cm³.',
    })
  },
  (rng) => {
    const s = pick(rng, [
      { o: 'Eisenwürfel', a: 2, rho: 7.8 },
      { o: 'Aluminiumwürfel', a: 3, rho: 2.7 },
      { o: 'Kupferwürfel', a: 2, rho: 8.9 },
      { o: 'Bleiwürfel', a: 2, rho: 11.3 },
    ])
    const v = s.a ** 3
    return val(`${K}rho:masse:${s.o}`, {
      q: `Ein ${s.o} hat die Kantenlänge ${s.a} cm. Die Dichte des Stoffes beträgt ${de(s.rho)} g/cm³. Welche Masse hat der Würfel?`,
      value: s.rho * v,
      unit: 'g',
      eps: 0.05,
      expl: `V = ${s.a}³ = ${v} cm³. Dann gilt m = ρ · V = ${de(s.rho)} · ${v} = ${de(s.rho * v)} g.`,
      fw: 'Zuerst bestimmt man das Volumen aus der Kantenlänge, dann die Masse mit m = ρ · V. Komma-Dezimalzahlen wie 7,8 g/cm³ gibt man bei der Rechnung genau so ein.',
    })
  },
  (rng) => {
    const s = pick(rng, [
      { n: 'Aluminium', g: 2.7, k: 2700 },
      { n: 'Eisen', g: 7.8, k: 7800 },
      { n: 'Kork', g: 0.25, k: 250 },
      { n: 'Blei', g: 11.3, k: 11300 },
      { n: 'Ethanol', g: 0.79, k: 790 },
    ])
    return val(`${K}rho:zu-kgm3:${s.n}`, {
      q: `${s.n} hat die Dichte ${de(s.g)} g/cm³. Gib die Dichte in kg/m³ an.`,
      value: s.k,
      unit: 'kg/m³',
      expl: `1 g/cm³ entspricht 1000 kg/m³. Also ${de(s.g)} · 1000 = ${s.k} kg/m³.`,
      fw: 'Es gilt 1 g/cm³ = 1000 kg/m³, denn ein Kubikmeter ist eine Million Kubikzentimeter und ein Kilogramm tausend Gramm. Die Zahl in kg/m³ ist daher tausendmal so groß.',
    })
  },
  (rng) => {
    const s = pick(rng, [
      { n: 'Gold', k: 19300, g: 19.3 },
      { n: 'Quecksilber', k: 13600, g: 13.6 },
      { n: 'Beton', k: 2400, g: 2.4 },
    ])
    return val(`${K}rho:zu-gcm3:${s.n}`, {
      q: `${s.n} hat die Dichte ${big(s.k)} kg/m³. Gib die Dichte in g/cm³ an.`,
      value: s.g,
      unit: 'g/cm³',
      expl: `${big(s.k)} : 1000 = ${de(s.g)} g/cm³.`,
      fw: 'Von kg/m³ nach g/cm³ teilt man durch 1000. Wasser mit 1000 kg/m³ hat dann 1 g/cm³.',
    })
  },
  (rng) =>
    pairs(rng, `${K}rho:zuordnen`, {
      q: 'Berechne die Dichte der Proben und ordne den Stoff zu. Dichten: Aluminium 2,7 g/cm³, Eisen 7,8 g/cm³, Kupfer 8,9 g/cm³, Blei 11,3 g/cm³.',
      pairs: [
        ['m = 54 g, V = 20 cm³', 'Aluminium'],
        ['m = 78 g, V = 10 cm³', 'Eisen'],
        ['m = 89 g, V = 10 cm³', 'Kupfer'],
        ['m = 226 g, V = 20 cm³', 'Blei'],
      ],
      expl: '54 : 20 = 2,7; 78 : 10 = 7,8; 89 : 10 = 8,9; 226 : 20 = 11,3 g/cm³.',
      fw: 'Die Dichte ist eine Stoffeigenschaft, mit der man Stoffe erkennen kann. Man berechnet ρ = m / V und vergleicht mit einer Tabelle.',
    }),
  (rng) => {
    const s = pick(rng, [
      { rho: 2, v: 4 },
      { rho: 3, v: 3 },
      { rho: 4, v: 2 },
    ])
    return tag(
      coordinateClickTask({
        question: `Ein Körper hat die Dichte ${s.rho} g/cm³ und das Volumen ${s.v} cm³. Trage seinen Punkt in das m-V-Diagramm ein (V in cm³ waagerecht, m in g senkrecht).`,
        x: s.v,
        y: s.rho * s.v,
        xRange: [0, 6],
        yRange: [0, 12],
        solution: `(${s.v}|${s.rho * s.v})`,
        explanation: `m = ρ · V = ${s.rho} · ${s.v} = ${s.rho * s.v} g. Der Punkt liegt bei V = ${s.v} cm³ und m = ${s.rho * s.v} g.`,
        instruction: 'Tippe auf den passenden Punkt im Diagramm:',
      }),
      `${K}rho:punkt:${s.rho}-${s.v}`,
      'Im m-V-Diagramm liegen alle Körper aus demselben Stoff auf einer Geraden durch den Ursprung. Die Steigung dieser Geraden ist die Dichte.',
    )
  },
  (rng) => {
    const s = pick(rng, [
      { rho: 2, x: 6, y: 12 },
      { rho: 3, x: 4, y: 12 },
      { rho: 4, x: 3, y: 12 },
    ])
    return tag(
      coordinateDrawTask({
        question: `Zeichne im m-V-Diagramm die Gerade für einen Stoff mit der Dichte ${s.rho} g/cm³ bis V = ${s.x} cm³ (V in cm³ waagerecht, m in g senkrecht).`,
        solutionScene: scene(s.x, 12, [seg('s1', 0, 0, s.x, s.y)]),
        solution: `Strecke von (0|0) bis (${s.x}|${s.y})`,
        explanation: `Bei V = ${s.x} cm³ ist m = ${s.rho} · ${s.x} = ${s.y} g. Die Gerade verläuft vom Ursprung zu (${s.x}|${s.y}).`,
        allowedTools: ['select', 'segment', 'delete'],
        instruction: 'Zeichne eine Strecke vom Ursprung zum Endpunkt:',
        xRange: [0, s.x],
        yRange: [0, 12],
        snap: 'integer',
      }),
      `${K}rho:gerade:${s.rho}`,
      'Verdoppelt man das Volumen eines Stoffes, verdoppelt sich auch seine Masse. Darum ist das m-V-Diagramm eine Ursprungsgerade, deren Steigung die Dichte angibt.',
    )
  },
  (rng) => {
    const s = pick(rng, [
      { o: 'Eine Eisenkugel', V: 100, m: 390, rho: 7.8, vs: 50 },
      { o: 'Ein Aluminiumkasten', V: 200, m: 270, rho: 2.7, vs: 100 },
      { o: 'Ein Kupfergefäß', V: 120, m: 534, rho: 8.9, vs: 60 },
    ])
    return val(`${K}rho:hohlraum:${s.o}`, {
      q: `${s.o} hat ein Gesamtvolumen von ${s.V} cm³ und eine Masse von ${s.m} g. Der Werkstoff hat die Dichte ${de(s.rho)} g/cm³. Wie groß ist der Hohlraum im Inneren?`,
      value: s.V - s.vs,
      unit: 'cm³',
      expl: `Das Material allein hat V = ${s.m} : ${de(s.rho)} = ${s.vs} cm³. Der Hohlraum beträgt ${s.V} − ${s.vs} = ${s.V - s.vs} cm³.`,
      fw: 'Aus der Masse und der Dichte des Werkstoffs erhält man das Volumen des Materials. Ist das Gesamtvolumen größer, steckt ein Hohlraum im Körper.',
    })
  },
  (rng) => {
    const s = pick(rng, [
      { a: 'Eisenquader', va: 50, ma: 390, b: 'Aluminiumquader', vb: 100, mb: 270, rho: 4.4 },
      { a: 'Bleiquader', va: 20, ma: 226, b: 'Aluminiumquader', vb: 30, mb: 81, rho: 6.14 },
    ])
    return val(`${K}rho:gesamt:${s.a}`, {
      q: `Ein ${s.a} (${s.va} cm³, ${s.ma} g) wird fest mit einem ${s.b} (${s.vb} cm³, ${s.mb} g) verbunden. Welche Dichte hat der zusammengesetzte Körper?`,
      value: s.rho,
      unit: 'g/cm³',
      eps: 0.01,
      expl: `Gesamtmasse ${s.ma + s.mb} g, Gesamtvolumen ${s.va + s.vb} cm³. ρ = ${s.ma + s.mb} : ${s.va + s.vb} = ${de(s.rho)} g/cm³.`,
      fw: 'Die Dichte eines zusammengesetzten Körpers ist die Gesamtmasse geteilt durch das Gesamtvolumen. Man darf die Einzeldichten nicht einfach mitteln.',
    })
  },
  (rng) =>
    mc(rng, `${K}rho:stoffeigenschaft`, {
      q: 'Von einem Eisenklotz werden Masse und Volumen gemessen. Danach nimmt man einen doppelt so großen Klotz aus demselben Eisen. Was gilt für die Dichte?',
      correct: 'Sie bleibt gleich, weil Masse und Volumen im gleichen Verhältnis wachsen.',
      wrong: ['Sie verdoppelt sich.', 'Sie halbiert sich.', 'Sie wird 8-mal so groß.'],
      expl: 'Beide Größen verdoppeln sich, der Quotient m / V bleibt gleich.',
      fw: 'Die Dichte ist eine Stoffeigenschaft und hängt nicht von der Größe des Körpers ab. Bei gleichem Stoff ist m / V immer gleich.',
    }),
  (rng) =>
    formulaTask(rng, `${K}rho:formel-masse`, {
      q: 'Baue die Formel für die Masse aus Dichte und Volumen. Einen Block brauchst du nicht.',
      parts: ['m', '=', 'ρ', '× V'],
      distractor: '/ V',
      solution: 'm = ρ × V',
      expl: 'Aus ρ = m / V folgt m = ρ · V. Die Faktoren nach dem Gleichheitszeichen dürfen vertauscht werden.',
      fw: 'Wenn Dichte und Volumen bekannt sind, ergibt sich die Masse durch Multiplikation. Die Einheiten g/cm³ und cm³ kürzen sich zu g.',
      mode: 'commutativeFactors',
    }),
  () =>
    val(`${K}rho:goldbarren`, {
      q: 'Ein Barren ist 5 cm lang, 4 cm breit und 1 cm dick und hat die Masse 386 g. Berechne seine Dichte.',
      value: 19.3,
      unit: 'g/cm³',
      eps: 0.01,
      expl: 'V = 5 · 4 · 1 = 20 cm³. Dann ist ρ = 386 : 20 = 19,3 g/cm³, das ist die Dichte von Gold.',
      fw: 'Mit Quadervolumen und Wägung lässt sich die Dichte eines Körpers bestimmen. Vergleicht man das Ergebnis mit einer Dichtetabelle, kann man den Stoff erkennen.',
    }),
  (rng) =>
    pairs(rng, `${K}rho:ursache`, {
      q: 'Wie ändert sich die Dichte? Ordne jeder Veränderung die Wirkung zu.',
      pairs: [
        ['Die Masse verdreifacht sich, das Volumen bleibt gleich', 'Die Dichte wird 3-mal so groß'],
        ['Das Volumen wird 4-mal so groß, die Masse bleibt gleich', 'Die Dichte wird nur ein Viertel so groß'],
        ['Masse und Volumen werden beide verdoppelt', 'Die Dichte bleibt unverändert'],
        ['Das Volumen halbiert sich, die Masse bleibt gleich', 'Die Dichte wird 2-mal so groß'],
      ],
      cause: { leftTitle: 'Veränderung', rightTitle: 'Wirkung auf die Dichte' },
      expl: 'Die Dichte ρ = m / V wächst mit der Masse und sinkt mit dem Volumen. Ändern sich beide im gleichen Verhältnis, bleibt sie gleich.',
      fw: 'Bei der Dichte kommt es auf das Verhältnis von Masse und Volumen an. Das gilt ebenso, wenn sich beide Größen verändern.',
    }),
)

// ─── Dichte von Stoffen vergleichen (Ergänzung) ────────────────────────────

const dichtestoffe: Topic['generate'] = mixedVariants(
  () =>
    sortTask(`${K}dst:schichten`, {
      q: 'In einem hohen Standzylinder liegen Quecksilber, Wasser und Speiseöl übereinander (sie mischen sich nicht). Dazu kommen ein Korkstück und eine Eisenschraube. Dichten in g/cm³: Kork 0,25; Speiseöl 0,92; Wasser 1,0; Eisen 7,8; Quecksilber 13,6. Ordne von oben nach unten.',
      labels: ['Korkstück', 'Speiseöl', 'Wasser', 'Eisenschraube', 'Quecksilber'],
      solution: 'Korkstück, Speiseöl, Wasser, Eisenschraube, Quecksilber',
      expl: 'Je kleiner die Dichte, desto weiter oben. Die Eisenschraube sinkt durch das Wasser, bleibt aber auf dem Quecksilber liegen, denn 7,8 g/cm³ ist kleiner als 13,6 g/cm³.',
      fw: 'Stoffe schichten sich nach ihrer Dichte: Der Stoff mit der größten Dichte liegt unten. Ein Körper schwimmt auf einer Flüssigkeit, wenn seine Dichte kleiner ist.',
    }),
  (rng) =>
    mc(rng, `${K}dst:ei`, {
      q: 'Ein frisches Ei sinkt in Leitungswasser. Wie bringt man es zum Schweben oder Schwimmen?',
      correct: 'Man löst viel Salz im Wasser, bis die Flüssigkeit eine größere Dichte als das Ei hat.',
      wrong: [
        'Man erwärmt das Wasser.',
        'Man gießt mehr Wasser nach.',
        'Das geht nicht, Eier sinken immer.',
      ],
      expl: 'Salzwasser hat eine größere Dichte als Leitungswasser. Wird sie größer als die des Eis (etwa 1,1 g/cm³), schwebt oder schwimmt es.',
      fw: 'Gelöstes Salz erhöht die Dichte einer Flüssigkeit. Ein Körper schwimmt, sobald die Flüssigkeit dichter ist als er selbst.',
    }),
  (rng) =>
    mc(rng, `${K}dst:blei-quecksilber`, {
      q: 'Warum schwimmt ein Stück Blei auf Quecksilber, sinkt in Wasser aber zu Boden?',
      correct: 'Blei hat eine kleinere Dichte als Quecksilber, aber eine größere als Wasser.',
      wrong: [
        'Blei ist in Quecksilber leichter.',
        'Quecksilber ist zähflüssiger als Wasser.',
        'Blei verliert in Quecksilber seine Masse.',
      ],
      expl: 'Blei hat 11,3 g/cm³: weniger als Quecksilber (13,6 g/cm³), mehr als Wasser (1,0 g/cm³).',
      fw: 'Ob ein Körper schwimmt oder sinkt, hängt von beiden Dichten ab. Dasselbe Material kann in einer Flüssigkeit sinken und in einer anderen schwimmen.',
    }),
  () =>
    tag(
      barChartTask({
        question:
          'Tabelle der Dichten in g/cm³: Aluminium 2,7; Eisen 7,8; Kupfer 8,9; Blei 11,3. Runde auf ganze Zahlen und zeichne ein Säulendiagramm.',
        categories: ['Aluminium', 'Eisen', 'Kupfer', 'Blei'],
        data: [3, 8, 9, 11],
        yMax: 12,
        step: 1,
        yLabel: 'Dichte in g/cm³',
        solution: 'Aluminium 3, Eisen 8, Kupfer 9, Blei 11',
        explanation: '2,7 rundet zu 3, 7,8 zu 8, 8,9 zu 9 und 11,3 zu 11.',
      }),
      `${K}dst:balken`,
      'Ein Säulendiagramm macht Dichteunterschiede auf einen Blick sichtbar. Blei hat etwa die vierfache Dichte von Aluminium.',
    ),
  (rng) =>
    mc(rng, `${K}dst:helium`, {
      q: 'Warum steigt ein mit Helium gefüllter Ballon in der Luft nach oben?',
      correct: 'Helium hat eine kleinere Dichte als Luft.',
      wrong: [
        'Helium ist schwerelos.',
        'Die Gummihülle ist leichter als Luft.',
        'Helium wird vom Himmel angezogen.',
      ],
      expl: 'Helium hat etwa 0,18 kg/m³, Luft etwa 1,29 kg/m³. Der Ballon verhält sich wie ein Körper mit kleinerer Dichte in einer Flüssigkeit.',
      fw: 'Gase haben auch eine Dichte und folgen derselben Regel wie Flüssigkeiten. Ein Gas mit kleinerer Dichte als Luft steigt auf.',
    }),
  (rng) =>
    mc(rng, `${K}dst:co2`, {
      q: 'Man kann Kohlenstoffdioxid aus einem Glas „umgießen“ und damit eine Kerze löschen. Was folgt daraus?',
      correct: 'Kohlenstoffdioxid hat eine größere Dichte als Luft und sinkt nach unten.',
      wrong: [
        'Kohlenstoffdioxid hat eine kleinere Dichte als Luft.',
        'Kohlenstoffdioxid ist eine Flüssigkeit.',
        'Die Kerze löscht aus, weil Kohlenstoffdioxid kalt ist.',
      ],
      expl: 'Kohlenstoffdioxid hat etwa 1,98 kg/m³, Luft etwa 1,29 kg/m³. Deshalb fließt es nach unten über die Flamme.',
      fw: 'Gase mit größerer Dichte als Luft sammeln sich unten, zum Beispiel in Gruben und Kellern. Das ist auch bei Gasen eine Folge der Schichtung nach Dichte.',
    }),
  () =>
    multi(`${K}dst:gase`, {
      q: 'Luft hat eine Dichte von 1,29 kg/m³. Dichten: Helium 0,18; Wasserstoff 0,09; Methan 0,72; Sauerstoff 1,43; Kohlenstoffdioxid 1,98 (jeweils kg/m³). Welche Gase steigen in Luft nach oben?',
      correct: ['Helium', 'Wasserstoff', 'Methan'],
      wrong: ['Sauerstoff', 'Kohlenstoffdioxid'],
      expl: 'Nach oben steigen Gase, deren Dichte kleiner als 1,29 kg/m³ ist. Sauerstoff und Kohlenstoffdioxid haben eine größere Dichte.',
      fw: 'Die Dichte entscheidet bei Gasen, ob sie auf- oder absinken. Methan, der Hauptbestandteil von Erdgas, steigt deshalb in Räumen nach oben.',
    }),
  () =>
    tag(
      numberLineMultiTask({
        question:
          'Dichten in g/cm³: Ethanol 0,79; PVC 1,38; Aluminium 2,7. Runde auf eine Dezimale und trage die Stoffe an ihrer Dichte ein.',
        min: 0,
        max: 3,
        step: 0.5,
        snap: 0.1,
        tolerance: 0.1,
        labelEvery: 2,
        items: [
          { id: 'e', label: 'Ethanol', value: 0.8 },
          { id: 'p', label: 'PVC', value: 1.4 },
          { id: 'a', label: 'Alu', value: 2.7 },
        ],
        solution: 'Ethanol 0,8; PVC 1,4; Aluminium 2,7 (g/cm³)',
        explanation: '0,79 rundet zu 0,8, 1,38 zu 1,4 und 2,7 bleibt 2,7. So liegt Ethanol unter 1, PVC knapp über 1 und Aluminium bei 2,7.',
        dedupeKey: `${K}dst:zahlenstrahl`,
      }),
      `${K}dst:zahlenstrahl`,
      'Wasser hat die Dichte 1 g/cm³. Stoffe links davon schwimmen auf Wasser, Stoffe rechts davon sinken.',
    ),
  (rng) =>
    mc(rng, `${K}dst:krone`, {
      q: 'Eine Krone hat die Masse 386 g und das Volumen 25 cm³. Reines Gold hat die Dichte 19,3 g/cm³. Was folgt?',
      correct: 'Die Krone besteht nicht aus reinem Gold, ihre Dichte beträgt nur etwa 15,4 g/cm³.',
      wrong: [
        'Die Krone besteht aus reinem Gold, weil sie schwer ist.',
        'Die Krone besteht aus reinem Gold, weil ihre Dichte größer als die von Wasser ist.',
        'Aus Masse und Volumen lässt sich nichts über den Stoff sagen.',
      ],
      expl: '386 : 25 = 15,44 g/cm³ und das ist weniger als 19,3 g/cm³. Ein leichteres Metall ist beigemischt.',
      fw: 'Die Dichte erlaubt es, Stoffe zu erkennen und Fälschungen aufzudecken. Der Überlieferung nach prüfte Archimedes so eine Krone.',
    }),
  (rng) =>
    mc(rng, `${K}dst:totes-meer`, {
      q: 'Im Toten Meer kann man sich fast ohne Anstrengung treiben lassen. Warum?',
      correct: 'Das Wasser enthält viel Salz und hat eine größere Dichte als Süßwasser.',
      wrong: [
        'Das Wasser ist wärmer als anderes Wasser.',
        'Menschen sind dort leichter.',
        'Das Wasser enthält mehr Luft.',
      ],
      expl: 'Das Tote Meer hat eine Dichte von etwa 1,2 g/cm³. Das ist mehr als die Dichte des menschlichen Körpers, deshalb trägt das Wasser.',
      fw: 'Je mehr Salz gelöst ist, desto größer ist die Dichte des Wassers. Im Süßwasser ist die Dichte des Körpers etwa so groß wie die des Wassers, im Salzwasser ist sie kleiner als die des Wassers.',
    }),
  (rng) =>
    mc(rng, `${K}dst:schiff`, {
      q: 'Stahl hat eine Dichte von 7,8 g/cm³, ein Stahlschiff schwimmt trotzdem. Warum?',
      correct: 'Der Rumpf ist hohl, Stahl und Luft zusammen haben eine mittlere Dichte kleiner als Wasser.',
      wrong: [
        'Stahl wird im Wasser leichter.',
        'Schiffe schwimmen wegen ihrer Antriebe.',
        'Meerwasser ist dichter als Stahl.',
      ],
      expl: 'Es zählt die mittlere Dichte des ganzen Schiffs mit der Luft im Rumpf. Sie liegt deutlich unter 1 g/cm³.',
      fw: 'Ein Körper schwimmt, wenn seine mittlere Dichte kleiner ist als die der Flüssigkeit. Hohlräume senken die mittlere Dichte stark.',
    }),
  (rng) => {
    const s = pick(rng, [
      { n: 'Ein Klassenzimmer', a: 8, b: 6, h: 3, v: 144, m: 172.8 },
      { n: 'Ein Wohnzimmer', a: 5, b: 4, h: 2.5, v: 50, m: 60 },
      { n: 'Eine Turnhalle', a: 20, b: 10, h: 5, v: 1000, m: 1200 },
    ])
    return val(`${K}dst:luftmasse:${s.n}`, {
      q: `${s.n} ist ${s.a} m lang, ${s.b} m breit und ${de(s.h)} m hoch. Luft hat die Dichte 1,2 kg/m³. Welche Masse hat die Luft im Raum?`,
      value: s.m,
      unit: 'kg',
      eps: 0.1,
      expl: `V = ${s.a} · ${s.b} · ${de(s.h)} = ${de(s.v)} m³. Dann gilt m = 1,2 · ${de(s.v)} = ${de(s.m)} kg.`,
      fw: 'Auch Luft hat eine Masse, weil sie aus Teilchen besteht. Mit m = ρ · V lässt sie sich aus der Dichte berechnen.',
    })
  },
  () =>
    multi(`${K}dst:oel`, {
      q: 'Speiseöl hat die Dichte 0,92 g/cm³. Welche Körper schwimmen auf Speiseöl?',
      correct: ['Kork (0,25 g/cm³)', 'Fichtenholz (0,45 g/cm³)', 'Styropor (0,03 g/cm³)'],
      wrong: ['Wasser (1,0 g/cm³)', 'Glas (2,5 g/cm³)', 'Kupfer (8,9 g/cm³)'],
      expl: 'Schwimmen kann nur, was eine kleinere Dichte als 0,92 g/cm³ hat. Wasser, Glas und Kupfer haben eine größere Dichte und sinken.',
      fw: 'Dass Wasser in Speiseöl sinkt, zeigt: „schwimmen“ hängt von der Flüssigkeit ab. Man vergleicht stets die Dichte des Körpers mit der der Flüssigkeit.',
    }),
)

// ─── Masse (Ergänzung) ─────────────────────────────────────────────────────

const masse: Topic['generate'] = mixedVariants(
  (rng) => {
    const s = pick(rng, [
      { w: [200, 50, 10], m: 260 },
      { w: [100, 100, 20, 2], m: 222 },
      { w: [500, 200, 50, 5], m: 755 },
      { w: [50, 20, 20, 5, 1], m: 96 },
    ])
    return val(`${K}mas:balkenwaage:${s.m}`, {
      q: `Eine Balkenwaage ist im Gleichgewicht. Auf der einen Schale liegen Wägestücke mit ${s.w.map((x) => `${x} g`).join(', ')}, auf der anderen ein Körper. Welche Masse hat der Körper?`,
      value: s.m,
      unit: 'g',
      expl: `Im Gleichgewicht sind die Massen beider Schalen gleich: ${s.w.join(' + ')} = ${s.m} g.`,
      fw: 'Eine Balkenwaage vergleicht Massen und liefert an jedem Ort denselben Wert. Im Gleichgewicht ist die Masse des Körpers gleich der Summe der Wägestücke.',
    })
  },
  (rng) =>
    mc(rng, `${K}mas:mond`, {
      q: 'Ein Astronaut hat auf der Erde die Masse 80 kg. Welche Aussage gilt auf dem Mond?',
      correct: 'Seine Masse beträgt auch auf dem Mond 80 kg.',
      wrong: [
        'Auf dem Mond hat er nur noch etwa 13 kg.',
        'Im Weltraum hat er keine Masse.',
        'Auf dem Mond hat er etwa 480 kg.',
      ],
      expl: 'Die Masse gibt an, wie viel Stoff ein Körper enthält. Sie ändert sich nicht, wenn man ihn an einen anderen Ort bringt.',
      fw: 'Die Masse eines Körpers ist ortsunabhängig. Nur die Anziehung durch den Himmelskörper ist verschieden: Auf dem Mond ist sie etwa sechsmal kleiner als auf der Erde.',
    }),
  (rng) => {
    const s = pick(rng, [
      { t: 3.2, kg: 3200 },
      { t: 0.8, kg: 800 },
      { t: 12.5, kg: 12500 },
    ])
    return val(`${K}mas:tonne:${s.t}`, {
      q: `Ein Lastwagen hat die Zuladung ${de(s.t)} t. Wie viele Kilogramm sind das?`,
      value: s.kg,
      unit: 'kg',
      expl: `1 t = 1000 kg, also ${de(s.t)} · 1000 = ${s.kg} kg.`,
      fw: 'Eine Tonne sind 1000 Kilogramm. Für sehr große Massen verwendet man Tonnen, für sehr kleine Milligramm.',
    })
  },
  (rng) => {
    const s = pick(rng, [
      { mg: 250, g: 0.25 },
      { mg: 40, g: 0.04 },
      { mg: 1500, g: 1.5 },
    ])
    return val(`${K}mas:milligramm:${s.mg}`, {
      q: `Ein Medikament enthält ${s.mg} mg Wirkstoff. Wie viele Gramm sind das?`,
      value: s.g,
      unit: 'g',
      expl: `1 g = 1000 mg, also ${s.mg} : 1000 = ${de(s.g)} g.`,
      fw: 'Ein Gramm sind 1000 Milligramm. Bei Wirkstoffen in Medikamenten ist Milligramm die übliche Einheit.',
    })
  },
  (rng) =>
    pairs(rng, `${K}mas:gegenstaende`, {
      q: 'Ordne jedem Gegenstand die passende Masse zu.',
      pairs: [
        ['Büroklammer', 'etwa 1 g'],
        ['Tafel Schokolade', 'etwa 100 g'],
        ['Schulranzen mit Inhalt', 'etwa 4 kg'],
        ['Fahrrad', 'etwa 14 kg'],
        ['Pkw', 'etwa 1,4 t'],
      ],
      expl: 'Eine Büroklammer wiegt ein Gramm, eine Tafel Schokolade 100 g, ein Fahrrad rund 14 kg und ein Pkw über eine Tonne.',
      fw: 'Ein gutes Gefühl für Größenordnungen hilft bei der Kontrolle von Ergebnissen. Alltagsgegenstände decken Massen von Gramm bis Tonnen ab.',
    }),
  () =>
    sortTask(`${K}mas:sortieren`, {
      q: 'Ordne die Massen der Größe nach, die kleinste zuerst.',
      labels: ['1500 mg', '0,2 kg', '300 g', '0,001 t', '2 kg'],
      solution: '1500 mg, 0,2 kg, 300 g, 0,001 t, 2 kg',
      expl: 'In g: 1500 mg = 1,5; 0,2 kg = 200; 300 g = 300; 0,001 t = 1000; 2 kg = 2000.',
      fw: 'Zum Vergleichen bringt man alle Massen auf dieselbe Einheit. Es gilt 1 kg = 1000 g, 1 g = 1000 mg und 1 t = 1000 kg.',
    }),
  () =>
    tag(
      barChartTask({
        question:
          'Wiegeprotokoll einer Schultasche: Brotdose 200 g, Federmäppchen 300 g, Trinkflasche 600 g, Mathebuch 800 g. Zeichne ein Säulendiagramm der Massen.',
        categories: ['Brotdose', 'Mäppchen', 'Trinkflasche', 'Mathebuch'],
        data: [200, 300, 600, 800],
        yMax: 1000,
        step: 100,
        yLabel: 'Masse in g',
        solution: 'Brotdose 200 g, Mäppchen 300 g, Trinkflasche 600 g, Mathebuch 800 g',
        explanation: 'Die Säulenhöhen entsprechen den Wägewerten. Das Mathebuch ist am schwersten, die Brotdose am leichtesten.',
      }),
      `${K}mas:balken`,
      'Ein Säulendiagramm macht Massenunterschiede übersichtlich. Man liest ab, welcher Gegenstand wie viel Masse hat.',
    ),
  (rng) => {
    const s = pick(rng, [
      { t: 'Ein Marmeladenglas wiegt voll 520 g, leer 140 g. Welche Masse hat die Marmelade?', v: 380, u: 'g', e: '520 g − 140 g = 380 g.' },
      { t: 'Ein Eimer mit Sand wiegt 12,4 kg, der leere Eimer 1,6 kg. Welche Masse hat der Sand?', v: 10.8, u: 'kg', e: '12,4 kg − 1,6 kg = 10,8 kg.' },
      { t: 'Ein Becher (85 g) wird mit 250 ml Wasser gefüllt (1 ml Wasser hat die Masse 1 g). Was zeigt die Waage?', v: 335, u: 'g', e: '85 g + 250 g = 335 g.' },
    ])
    return val(`${K}mas:tara:${s.v}`, {
      q: s.t,
      value: s.v,
      unit: s.u,
      expl: s.e,
      fw: 'Die Masse des Behälters nennt man Tara. Zieht man sie von der Gesamtmasse ab, erhält man die Masse des Inhalts.',
    })
  },
  (rng) => {
    const s = pick(rng, [
      { z: 20, t: 200, g: 220 },
      { z: 35, t: 250, g: 285 },
      { z: 12, t: 188, g: 200 },
    ])
    return val(`${K}mas:loesen:${s.z}`, {
      q: `${s.z} g Zucker werden in ${s.t} g Tee vollständig gelöst. Welche Masse hat der gesüßte Tee?`,
      value: s.g,
      unit: 'g',
      expl: `Beim Lösen geht nichts verloren: ${s.z} g + ${s.t} g = ${s.g} g.`,
      fw: 'Beim Auflösen bleibt die Gesamtmasse erhalten, auch wenn der Zucker nicht mehr zu sehen ist. Die Teilchen sind nur anders verteilt.',
    })
  },
  (rng) =>
    mc(rng, `${K}mas:ball`, {
      q: 'Ein Basketball wird vor und nach dem Aufpumpen auf einer Waage gewogen. Was zeigt die Waage?',
      correct: 'Nach dem Aufpumpen mehr, weil die zusätzliche Luft eine Masse hat.',
      wrong: [
        'Beides gleich, weil Luft keine Masse hat.',
        'Nach dem Aufpumpen weniger, weil Luft nach oben steigt.',
        'Nach dem Aufpumpen weniger, weil der Ball gespannt ist.',
      ],
      expl: 'Beim Aufpumpen kommen Luftteilchen in den Ball. Sie haben eine Masse, die die Waage anzeigt.',
      fw: 'Auch Gase haben eine Masse. Ein Liter Luft hat bei Zimmertemperatur rund 1,2 g.',
    }),
  (rng) =>
    pairs(rng, `${K}mas:waagen`, {
      q: 'Welche Waage passt zu welcher Aufgabe?',
      pairs: [
        ['Feinwaage im Labor', '0,35 g Goldpulver abwiegen'],
        ['Küchenwaage', '250 g Mehl abmessen'],
        ['Personenwaage', 'Körpermasse von 45 kg bestimmen'],
        ['Fahrzeugwaage', 'beladenen Lkw mit 18 t wiegen'],
      ],
      expl: 'Jede Waage hat einen passenden Messbereich: von Bruchteilen eines Gramms bis zu vielen Tonnen.',
      fw: 'Waagen sind für unterschiedliche Massebereiche gebaut. Je größer die Masse, desto gröber ist meist die Anzeige.',
    }),
  (rng) =>
    mc(rng, `${K}mas:kippt`, {
      q: 'Auf der linken Schale einer Balkenwaage liegt ein Körper, rechts liegen 200 g und 20 g. Die Waage kippt nach rechts. Was folgt?',
      correct: 'Der Körper hat eine Masse von weniger als 220 g.',
      wrong: [
        'Der Körper hat eine Masse von mehr als 220 g.',
        'Der Körper hat genau die Masse 220 g.',
        'Der Körper hat keine Masse.',
      ],
      expl: 'Die schwerere Seite senkt sich. Rechts sind 220 g, also ist der Körper leichter.',
      fw: 'Eine Balkenwaage zeigt durch Neigung, welche Seite die größere Masse hat. Im Gleichgewicht sind beide Massen gleich.',
    }),
  () =>
    multi(`${K}mas:aussagen`, {
      q: 'Welche Aussagen über die Masse stimmen?',
      correct: [
        'Teilt man einen Körper, ergeben die Teile zusammen die ursprüngliche Masse.',
        'Man gibt die Masse in g, kg oder t an.',
        'Zwei gleich große Körper aus verschiedenen Stoffen können unterschiedliche Massen haben.',
      ],
      wrong: [
        'Ein größerer Körper hat immer die größere Masse.',
        'Die Masse wird in Metern gemessen.',
        'Gase haben keine Masse.',
      ],
      expl: 'Die Masse addiert sich und hängt vom Stoff ab, nicht nur von der Größe. Meter ist eine Einheit der Länge, und Gase haben eine Masse.',
      fw: 'Masse ist die Menge an Stoff und wird in Kilogramm angegeben. Sie hängt vom Stoff und vom Volumen ab, also von der Dichte.',
    }),
)

// ─── Gleichförmige Bewegung (Ergänzung) ────────────────────────────────────

const geschwindigkeit: Topic['generate'] = mixedVariants(
  (rng) => {
    const s = pick(rng, [
      { o: 'Ein Radfahrer', v: 18, t: 2.5, s: 45 },
      { o: 'Ein Wanderer', v: 4, t: 3, s: 12 },
      { o: 'Ein ICE', v: 240, t: 0.5, s: 120 },
    ])
    return val(`${K}ges:strecke:${s.o}`, {
      q: `${s.o} fährt bzw. geht gleichförmig mit ${s.v} km/h und ist ${de(s.t)} h unterwegs. Welche Strecke legt er zurück?`,
      value: s.s,
      unit: 'km',
      expl: `s = v · t = ${s.v} km/h · ${de(s.t)} h = ${s.s} km.`,
      fw: 'Bei gleichförmiger Bewegung gilt s = v · t. Wird v in km/h und t in h angegeben, erhält man s in km.',
    })
  },
  (rng) => {
    const s = pick(rng, [
      { o: 'Ein Zug', s: 150, t: 2, v: 75 },
      { o: 'Ein Bus', s: 96, t: 1.5, v: 64 },
      { o: 'Eine Radfahrerin', s: 36, t: 2, v: 18 },
    ])
    return val(`${K}ges:tempo:${s.o}`, {
      q: `${s.o} legt gleichförmig ${s.s} km in ${de(s.t)} h zurück. Berechne die Geschwindigkeit.`,
      value: s.v,
      unit: 'km/h',
      expl: `v = s : t = ${s.s} km : ${de(s.t)} h = ${s.v} km/h.`,
      fw: 'Die Geschwindigkeit ist der Quotient aus Strecke und Zeit: v = s / t. Die Einheit ergibt sich aus den Einheiten von s und t.',
    })
  },
  (rng) => {
    const s = pick(rng, [
      { t: 'Ein Auto fährt gleichförmig mit 90 km/h. Wie lange braucht es für 270 km?', v: 3, u: 'h', e: 't = s : v = 270 km : 90 km/h = 3 h.' },
      { t: 'Eine Weinbergschnecke kriecht mit 6 cm pro Minute. Wie lange braucht sie für 90 cm?', v: 15, u: 'min', e: 't = 90 cm : 6 cm/min = 15 min.' },
      { t: 'Ein Wanderer geht mit 5 km/h. Wie lange braucht er für 20 km?', v: 4, u: 'h', e: 't = 20 km : 5 km/h = 4 h.' },
    ])
    return val(`${K}ges:zeit:${s.u}:${s.v}`, {
      q: s.t,
      value: s.v,
      unit: s.u,
      expl: s.e,
      fw: 'Die Zeit ergibt sich aus t = s / v. Wichtig ist, dass v und s mit passenden Einheiten verwendet werden.',
    })
  },
  () =>
    val(`${K}ges:bolt`, {
      q: 'Der Weltrekord über 100 m liegt bei 9,58 s. Berechne die mittlere Geschwindigkeit in m/s auf zwei Dezimalen genau.',
      value: 10.44,
      unit: 'm/s',
      eps: 0.01,
      expl: 'v = 100 m : 9,58 s ≈ 10,44 m/s.',
      fw: 'Ein Sprinter läuft nicht ganz gleichförmig, deshalb rechnet man mit der mittleren Geschwindigkeit. Sie ergibt sich aus der gesamten Strecke durch die gesamte Zeit.',
    }),
  (rng) => {
    const s = pick(rng, [
      { a: 'ein Rad mit 20 km/h', b: 'ein Läufer mit 6 m/s', correct: 'ein Läufer mit 6 m/s', e: '6 m/s = 6 · 3,6 = 21,6 km/h, das ist mehr als 20 km/h.' },
      { a: 'ein Pkw im Stadtverkehr mit 40 km/h', b: 'ein Rennrad mit 12 m/s', correct: 'ein Rennrad mit 12 m/s', e: '12 m/s = 12 · 3,6 = 43,2 km/h, das ist mehr als 40 km/h.' },
      { a: 'ein Wanderer mit 1,5 m/s', b: 'ein Jogger mit 5 km/h', correct: 'ein Wanderer mit 1,5 m/s', e: '1,5 m/s = 1,5 · 3,6 = 5,4 km/h, das ist mehr als 5 km/h.' },
    ])
    const wrong = s.correct === s.a ? s.b : s.a
    return mc(rng, `${K}ges:vergleich:${s.correct}`, {
      q: `Wer ist schneller: ${s.a} oder ${s.b}?`,
      correct: s.correct,
      wrong: [wrong, 'beide gleich schnell'],
      expl: s.e,
      fw: 'Geschwindigkeiten kann man nur vergleichen, wenn sie in derselben Einheit vorliegen. Zum Umrechnen gilt 1 m/s = 3,6 km/h.',
    })
  },
  () =>
    sortTask(`${K}ges:sortieren`, {
      q: 'Ordne nach der Geschwindigkeit, die kleinste zuerst.',
      labels: [
        'Weinbergschnecke: 4 m/h',
        'Fußgänger: 5 km/h',
        'Radfahrer: 6 m/s',
        'Auto: 72 km/h',
        'Flugzeug: 900 km/h',
      ],
      solution: 'Schnecke, Fußgänger, Radfahrer, Auto, Flugzeug',
      expl: 'Alle in km/h: Schnecke 0,004; Fußgänger 5; Radfahrer 6 · 3,6 = 21,6; Auto 72; Flugzeug 900.',
      fw: 'Beim Ordnen von Geschwindigkeiten rechnet man alle Angaben in dieselbe Einheit um. Dabei hilft 1 m/s = 3,6 km/h.',
    }),
  (rng) => {
    const s = pick(rng, [
      { v: 12, t: 1.5, p: 18 },
      { v: 8, t: 2.5, p: 20 },
      { v: 6, t: 3.5, p: 21 },
    ])
    return tag(
      numberLineTask({
        question: `Ein Wanderer startet bei Kilometer 0 und geht gleichförmig mit ${s.v} km/h. Bei welchem Kilometer ist er nach ${de(s.t)} h?`,
        min: 0,
        max: 30,
        step: 1,
        labelStep: 5,
        value: s.p,
        eps: 0.5,
        solution: `Kilometer ${s.p}`,
        explanation: `s = ${s.v} km/h · ${de(s.t)} h = ${s.p} km. Der Wanderer steht bei Kilometer ${s.p}.`,
      }),
      `${K}ges:zahlenstrahl:${s.v}-${s.t}`,
      'Die Strecke seit dem Start ist s = v · t. Auf der Wegskala liest man diese Strecke als Position ab.',
    )
  },
  (rng) =>
    mc(rng, `${K}ges:gleichfoermig`, {
      q: 'Welche Bewegung ist näherungsweise gleichförmig?',
      correct: 'Eine Rolltreppe fährt mit gleichbleibender Geschwindigkeit nach oben.',
      wrong: [
        'Ein Bus fährt an einer Haltestelle an.',
        'Ein Ball wird senkrecht nach oben geworfen.',
        'Ein Auto fährt im Stadtverkehr mit ständigem Anfahren und Bremsen.',
      ],
      expl: 'Gleichförmig heißt, dass die Geschwindigkeit konstant bleibt. Beim Anfahren, Werfen und im Stop-and-go ändert sie sich.',
      fw: 'Eine Bewegung ist gleichförmig, wenn der Körper in gleichen Zeiten gleiche Strecken zurücklegt. Das bedeutet konstante Geschwindigkeit.',
    }),
  () =>
    multi(`${K}ges:aussagen`, {
      q: 'Was gilt für eine gleichförmige Bewegung?',
      correct: [
        'In gleichen Zeitspannen werden gleiche Strecken zurückgelegt.',
        'Der Quotient s / t ist immer gleich groß.',
        'Verdoppelt man die Zeit, verdoppelt sich die Strecke.',
      ],
      wrong: [
        'Die Geschwindigkeit nimmt gleichmäßig zu.',
        'Der Körper bleibt nach kurzer Zeit stehen.',
        'Die Strecke bleibt konstant.',
      ],
      expl: 'Strecke und Zeit sind proportional, die Geschwindigkeit ist konstant. Zunehmende Geschwindigkeit oder Stillstand gehören nicht dazu.',
      fw: 'Bei gleichförmiger Bewegung sind s und t proportional, deshalb ist der Quotient s / t konstant. Dieser Quotient ist die Geschwindigkeit.',
    }),
  (rng) => {
    const s = pick(rng, [
      { t: [1, 2, 3, 4], w: [2.5, 5, 7.5, 10], v: 2.5 },
      { t: [2, 4, 6], w: [3, 6, 9], v: 1.5 },
      { t: [1, 2, 3, 4], w: [4, 8, 12, 16], v: 4 },
    ])
    return val(`${K}ges:messreihe:${s.v}`, {
      q: `Ein Wagen rollt gleichförmig. Messreihe: Zeiten ${s.t.join(', ')} s, Strecken ${s.w.map(de).join(', ')} m. Bestimme die Geschwindigkeit.`,
      value: s.v,
      unit: 'm/s',
      expl: `Jeder Quotient s : t ergibt ${de(s.v)} m/s, zum Beispiel ${de(s.w[0]!)} m : ${s.t[0]} s.`,
      fw: 'Bei einer gleichförmigen Bewegung liefert jedes Messpaar dieselbe Geschwindigkeit. Mehrere Paare prüfen, ob die Bewegung wirklich gleichförmig ist.',
    })
  },
  (rng) => {
    const s = pick(rng, [
      { o: 'Ein Bus fährt mit 80 km/h von 8:15 Uhr bis 10:45 Uhr', dt: 2.5, v: 80, s: 200 },
      { o: 'Ein Zug fährt mit 60 km/h von 13:20 Uhr bis 14:50 Uhr', dt: 1.5, v: 60, s: 90 },
      { o: 'Eine Radtour mit 15 km/h dauert von 9:10 Uhr bis 11:40 Uhr', dt: 2.5, v: 15, s: 37.5 },
    ])
    return val(`${K}ges:uhrzeit:${s.v}`, {
      q: `${s.o}. Welche Strecke wird zurückgelegt?`,
      value: s.s,
      unit: 'km',
      expl: `Die Fahrzeit beträgt ${de(s.dt)} h. Damit ist s = ${s.v} km/h · ${de(s.dt)} h = ${de(s.s)} km.`,
      fw: 'Aus zwei Uhrzeiten erhält man die Dauer. Minuten wandelt man in Stunden um: 30 min sind 0,5 h.',
    })
  },
  (rng) => {
    const s = pick(rng, [
      { s: 3, m: 20, v: 9 },
      { s: 5, m: 30, v: 10 },
      { s: 2, m: 15, v: 8 },
    ])
    return val(`${K}ges:joggen:${s.s}-${s.m}`, {
      q: `Eine Joggerin läuft gleichförmig ${s.s} km in ${s.m} min. Wie groß ist ihre Geschwindigkeit in km/h?`,
      value: s.v,
      unit: 'km/h',
      expl: `${s.m} min = ${de(s.m / 60)} h. Damit ist v = ${s.s} km : ${de(s.m / 60)} h = ${s.v} km/h. Alternativ: In einer Stunde schafft sie ${60 / s.m}-mal so viel.`,
      fw: 'Für km/h muss die Zeit in Stunden angegeben werden. Zu 60 min gehört 1 h, zu 30 min 0,5 h, zu 15 min 0,25 h.',
    })
  },
  (rng) =>
    formulaTask(rng, `${K}ges:formel-zeit`, {
      q: 'Baue die Formel für die Zeit bei gleichförmiger Bewegung. Einen Block brauchst du nicht.',
      parts: ['t', '=', 's', '/', 'v'],
      distractor: '× v',
      solution: 't = s / v',
      expl: 'Aus s = v · t folgt durch Teilen durch v die Zeit t = s / v.',
      fw: 'Die Formel s = v · t lässt sich nach jeder Größe umstellen. Für die Zeit teilt man die Strecke durch die Geschwindigkeit.',
      mode: 'strict',
    }),
  (rng) =>
    pairs(rng, `${K}ges:ursache`, {
      q: 'Wie ändert sich die Geschwindigkeit oder die Zeit? Ordne jeder Veränderung die Wirkung zu.',
      pairs: [
        ['Die Strecke verdoppelt sich, die Zeit bleibt gleich', 'Die Geschwindigkeit wird doppelt so groß'],
        ['Die Zeit verdoppelt sich, die Strecke bleibt gleich', 'Die Geschwindigkeit wird halb so groß'],
        ['Strecke und Zeit verdoppeln sich', 'Die Geschwindigkeit bleibt unverändert'],
        ['Die Geschwindigkeit verdoppelt sich, die Strecke bleibt gleich', 'Die Zeit wird halb so groß'],
      ],
      cause: { leftTitle: 'Veränderung', rightTitle: 'Wirkung' },
      expl: 'Aus v = s / t folgt: Mehr Strecke bei gleicher Zeit bedeutet mehr Geschwindigkeit, mehr Zeit bei gleicher Strecke bedeutet weniger. Bei doppelter Geschwindigkeit genügt die halbe Zeit.',
      fw: 'Die Größen s, v und t hängen über v = s / t zusammen. Ändern sich zwei Größen im gleichen Verhältnis, bleibt die dritte unverändert.',
    }),
)

// ─── Bewegungsarten ────────────────────────────────────────────────────────

const bewegungsarten: Topic['generate'] = mixedVariants(
  (rng) =>
    classifyTask(rng, `${K}bew:zuordnen-a`, {
      q: 'Welche Bewegungsart zeigt jedes Beispiel?',
      examples: [
        ['Aufzug im Hochhaus', 'Geradlinige Bewegung'],
        ['Gondel am Riesenrad', 'Kreisbewegung'],
        ['Kinderschaukel', 'Schwingung'],
        ['Zug auf gerader Strecke', 'Geradlinige Bewegung'],
        ['Spitze eines Uhrzeigers', 'Kreisbewegung'],
        ['Pendel einer Standuhr', 'Schwingung'],
      ],
      expl: 'Aufzug und Zug bewegen sich auf einer Geraden. Gondel und Zeigerspitze laufen auf einem Kreis. Schaukel und Uhrenpendel schwingen um eine Ruhelage hin und her.',
      fw: 'Man unterscheidet geradlinige Bewegung, Kreisbewegung und Schwingung nach der Bahn des Körpers. Eine Schwingung wiederholt sich regelmäßig um eine Ruhelage.',
    }),
  (rng) =>
    classifyTask(rng, `${K}bew:zuordnen-b`, {
      q: 'Ordne jedem Beispiel die passende Bewegungsart zu.',
      examples: [
        ['Rolltreppe', 'Geradlinige Bewegung'],
        ['Trommel der Waschmaschine beim Schleudern', 'Kreisbewegung'],
        ['Zinken einer Stimmgabel', 'Schwingung'],
        ['Skifahrer auf geradem Hang', 'Geradlinige Bewegung'],
        ['Sitz im Kettenkarussell', 'Kreisbewegung'],
        ['Saite einer Gitarre', 'Schwingung'],
      ],
      expl: 'Die Bahn entscheidet: Gerade bei Rolltreppe und Skifahrer, Kreis bei Trommel und Karussell, Hin und Her bei Stimmgabel und Saite.',
      fw: 'Stimmgabelzinken und Saiten schwingen so schnell, dass man die Bewegung nur als Ton hört. Die Bewegungsart bleibt trotzdem eine Schwingung.',
    }),
  () =>
    multi(`${K}bew:schwingung`, {
      q: 'Welche Bewegungen sind Schwingungen?',
      correct: ['Kinderschaukel', 'Pendel einer Standuhr', 'Gitarrensaite nach dem Zupfen'],
      wrong: ['Gondel am Riesenrad', 'Rolltreppe', 'Auto auf der Autobahn'],
      expl: 'Eine Schwingung bewegt sich periodisch hin und her um eine Ruhelage. Riesenrad ist eine Kreisbewegung, Rolltreppe und Auto bewegen sich geradlinig.',
      fw: 'Typisch für Schwingungen sind eine Ruhelage und Umkehrpunkte. Der Körper kommt immer wieder an dieselben Stellen zurück.',
    }),
  (rng) => {
    const s = pick(rng, [
      { n: 15, t: 30, T: 2 },
      { n: 10, t: 25, T: 2.5 },
      { n: 40, t: 20, T: 0.5 },
    ])
    return val(`${K}bew:periode:${s.n}-${s.t}`, {
      q: `Ein Pendel führt in ${s.t} s genau ${s.n} volle Schwingungen aus. Wie groß ist die Schwingungsdauer?`,
      value: s.T,
      unit: 's',
      expl: `T = ${s.t} s : ${s.n} = ${de(s.T)} s.`,
      fw: 'Die Schwingungsdauer T ist die Zeit für eine volle Schwingung, also hin und zurück. Man misst besser mehrere Schwingungen und teilt durch deren Anzahl.',
    })
  },
  (rng) => {
    const s = pick(rng, [
      { T: 2, n: 30 },
      { T: 1.5, n: 40 },
      { T: 4, n: 15 },
      { T: 0.5, n: 120 },
    ])
    return val(`${K}bew:anzahl:${s.n}`, {
      q: `Ein Pendel hat die Schwingungsdauer ${de(s.T)} s. Wie viele volle Schwingungen führt es in einer Minute aus?`,
      value: s.n,
      unit: 'Schwingungen',
      expl: `1 min = 60 s. Es passen 60 s : ${de(s.T)} s = ${s.n} volle Schwingungen hinein.`,
      fw: 'Je kürzer die Schwingungsdauer, desto mehr Schwingungen schafft ein Pendel in derselben Zeit. Die Zahl der Schwingungen erhält man, indem man die Zeitspanne durch die Schwingungsdauer teilt.',
    })
  },
  (rng) => {
    const s = pick(rng, [
      { t: 'Ein Pendel schwingt zwischen den äußersten Lagen 8 cm links und 8 cm rechts von der Ruhelage. Wie groß ist die Amplitude?', v: 8, e: 'Die Amplitude ist der größte Abstand von der Ruhelage, hier 8 cm (nicht 16 cm).' },
      { t: 'Ein Federpendel hängt in Ruhe 10 cm unter der Decke und schwingt zwischen 6 cm und 14 cm Abstand zur Decke. Wie groß ist die Amplitude?', v: 4, e: 'Die Abweichungen von der Ruhelage betragen 10 − 6 = 4 cm und 14 − 10 = 4 cm. Die Amplitude ist 4 cm.' },
    ])
    return val(`${K}bew:amplitude:${s.v}`, {
      q: s.t,
      value: s.v,
      unit: 'cm',
      expl: s.e,
      fw: 'Die Amplitude einer Schwingung ist der größte Abstand von der Ruhelage. Sie ist nur die halbe Schwingungsweite von Umkehrpunkt zu Umkehrpunkt.',
    })
  },
  (rng) =>
    mc(rng, `${K}bew:schnur`, {
      q: 'Ein Stein wird an einer Schnur im Kreis geschleudert. Plötzlich reißt die Schnur. Wohin fliegt der Stein im ersten Moment?',
      correct: 'Geradlinig in die Richtung, in die er sich gerade bewegt hat (tangential zum Kreis).',
      wrong: [
        'Genau nach innen zum Mittelpunkt des Kreises.',
        'Genau nach außen, weg vom Mittelpunkt.',
        'Er bleibt weiter auf der Kreisbahn.',
      ],
      expl: 'Ohne die Schnur hält ihn nichts mehr auf der Kreisbahn. Er behält die Richtung seiner letzten Bewegung bei.',
      fw: 'Bei einer Kreisbewegung zeigt die Bewegungsrichtung an jedem Punkt entlang der Tangente. Der Körper bleibt nur auf der Kreisbahn, solange ihn etwas (hier die Schnur) zum Mittelpunkt hin festhält.',
    }),
  (rng) => {
    const s = pick(rng, [
      { n: 6, T: 10 },
      { n: 4, T: 15 },
      { n: 12, T: 5 },
    ])
    return val(`${K}bew:karussell:${s.n}`, {
      q: `Ein Karussell macht ${s.n} Umdrehungen pro Minute. Wie lange dauert eine Umdrehung?`,
      value: s.T,
      unit: 's',
      expl: `60 s : ${s.n} = ${s.T} s pro Umdrehung.`,
      fw: 'Die Umlaufdauer ist die Zeit für eine Umdrehung. Aus der Zahl der Umdrehungen pro Minute erhält man sie durch Teilen von 60 s.',
    })
  },
  (rng) => {
    const s = pick(rng, [
      { L: 60, T: 40, v: 1.5 },
      { L: 84, T: 60, v: 1.4 },
    ])
    return val(`${K}bew:bahn:${s.L}`, {
      q: `Ein Karussellpferd legt auf seiner Kreisbahn bei einer Umdrehung ${s.L} m zurück und braucht dafür ${s.T} s. Wie groß ist seine Bahngeschwindigkeit?`,
      value: s.v,
      unit: 'm/s',
      expl: `v = s : t = ${s.L} m : ${s.T} s = ${de(s.v)} m/s.`,
      fw: 'Auch bei der Kreisbewegung ist der Betrag der Geschwindigkeit der Quotient aus Weg und Zeit. Der Weg ist hier der Umfang der Kreisbahn.',
    })
  },
  (rng) =>
    mc(rng, `${K}bew:richtung`, {
      q: 'Ein Karussell dreht sich mit gleichbleibendem Tempo. Warum ist die Bewegung trotzdem keine geradlinige gleichförmige Bewegung?',
      correct: 'Die Bewegungsrichtung ändert sich ständig, auch wenn das Tempo gleich bleibt.',
      wrong: [
        'Das Tempo ändert sich ständig.',
        'Karussells haben keine Geschwindigkeit.',
        'Kreisbewegungen gibt es nur in der Physik, nicht im Alltag.',
      ],
      expl: 'Bei der gleichförmigen Kreisbewegung ist der Betrag der Geschwindigkeit konstant, die Richtung aber nicht.',
      fw: 'Die Geschwindigkeit hat einen Betrag und eine Richtung. Eine Änderung der Richtung ist deshalb schon eine Änderung der Geschwindigkeit.',
    }),
  () =>
    sortTask(`${K}bew:phasen`, {
      q: 'Ein Pendel wird am rechten Umkehrpunkt losgelassen. Ordne die Stationen einer vollen Schwingung in der richtigen Reihenfolge.',
      labels: [
        'ganz rechts (Umkehrpunkt)',
        'Ruhelage, Bewegung nach links',
        'ganz links (Umkehrpunkt)',
        'Ruhelage, Bewegung nach rechts',
      ],
      solution: 'rechts, Ruhelage nach links, links, Ruhelage nach rechts',
      expl: 'Vom rechten Umkehrpunkt geht es durch die Ruhelage nach links, dann zurück durch die Ruhelage nach rechts. Dann beginnt die nächste Schwingung.',
      fw: 'Eine volle Schwingung führt vom Startpunkt über beide Umkehrpunkte wieder zum Startpunkt zurück. Die Ruhelage wird dabei zweimal durchlaufen.',
    }),
  (rng) =>
    mc(rng, `${K}bew:pendel`, {
      q: 'Welche Größe verändert die Schwingungsdauer eines Fadenpendels?',
      correct: 'Die Länge des Fadens: Ein längeres Pendel schwingt langsamer.',
      wrong: [
        'Die Masse des Pendelkörpers: Ein schwererer Körper schwingt langsamer.',
        'Die Farbe des Pendelkörpers.',
        'Die Zahl der bereits ausgeführten Schwingungen.',
      ],
      expl: 'Nur die Fadenlänge (und der Ort auf der Erde) beeinflussen T. Bei kleinen Auslenkungen sind Masse und Amplitude ohne Wirkung.',
      fw: 'Galilei entdeckte, dass die Schwingungsdauer eines Pendels bei kleinen Ausschlägen nicht von der Amplitude abhängt. Das macht Pendel zu zuverlässigen Zeitmessern.',
    }),
  (rng) =>
    pairs(rng, `${K}bew:merkmale`, {
      q: 'Ordne jedem Merkmal die passende Bewegung zu.',
      pairs: [
        ['Die Bahn ist eine Gerade, die Richtung bleibt gleich', 'geradlinige Bewegung'],
        ['Die Bahn ist ein Kreis um einen festen Mittelpunkt', 'Kreisbewegung'],
        ['Die Bewegung wiederholt sich regelmäßig um eine Ruhelage', 'Schwingung'],
        ['Ein Körnchen ruckt regellos in wechselnde Richtungen', 'Brown’sche Bewegung'],
      ],
      expl: 'Jede Bewegungsart hat ein eigenes Merkmal: gerade Bahn, Kreisbahn, regelmäßiges Hin und Her oder zufälliges Zittern.',
      fw: 'Die Bahnform ist das wichtigste Unterscheidungsmerkmal von Bewegungen. Regelmäßigkeit unterscheidet die Schwingung vom zufälligen Zittern.',
    }),
)

// ─── Weg-Zeit-Diagramm (Ergänzung) ─────────────────────────────────────────

const wegzeit: Topic['generate'] = mixedVariants(
  (rng) => {
    const s = pick(rng, [
      { n: 'Ein Kind läuft', v: 2, t: 6 },
      { n: 'Ein Skater fährt', v: 3, t: 4 },
      { n: 'Ein Radfahrer fährt', v: 4, t: 3 },
      { n: 'Ein Läufer rennt', v: 6, t: 2 },
    ])
    const e = s.v * s.t
    return tag(
      coordinateDrawTask({
        question: `${s.n} gleichförmig mit ${s.v} m/s für ${s.t} s und startet bei s = 0. Zeichne sein Weg-Zeit-Diagramm (t in s waagerecht, s in m senkrecht).`,
        solutionScene: scene(s.t, 12, [seg('a', 0, 0, s.t, e)]),
        solution: `Strecke von (0|0) bis (${s.t}|${e})`,
        explanation: `Nach ${s.t} s ist s = ${s.v} · ${s.t} = ${e} m. Die Strecke verläuft vom Ursprung zu (${s.t}|${e}).`,
        allowedTools: ['select', 'segment', 'delete'],
        instruction: 'Zeichne eine Strecke vom Ursprung bis zum Endpunkt:',
        xRange: [0, s.t],
        yRange: [0, 12],
        snap: 'integer',
      }),
      `${K}wz:zeichnen:${s.v}-${s.t}`,
      'Das Weg-Zeit-Diagramm einer gleichförmigen Bewegung ist eine Gerade durch den Ursprung. Je größer die Geschwindigkeit, desto steiler verläuft sie.',
    )
  },
  (rng) => {
    const s = pick(rng, [
      { n: 'Ein Fußgänger', v: 2, t1: 4, p: 3, xMax: 8, yMax: 10 },
      { n: 'Eine Radfahrerin', v: 3, t1: 3, p: 2, xMax: 6, yMax: 10 },
    ])
    const s1 = s.v * s.t1
    return tag(
      coordinateDrawTask({
        question: `${s.n} geht ${s.t1} s lang mit ${s.v} m/s, bleibt dann ${s.p} s stehen. Zeichne das Weg-Zeit-Diagramm der gesamten Bewegung (t in s waagerecht, s in m senkrecht).`,
        solutionScene: scene(s.xMax, s.yMax, [
          seg('a', 0, 0, s.t1, s1),
          seg('b', s.t1, s1, s.t1 + s.p, s1),
        ]),
        solution: `Strecke (0|0)–(${s.t1}|${s1}) und waagerechte Strecke (${s.t1}|${s1})–(${s.t1 + s.p}|${s1})`,
        explanation: `In den ersten ${s.t1} s steigt s auf ${s1} m. Beim Stehen bleibt s gleich, die Linie verläuft waagerecht bis t = ${s.t1 + s.p} s.`,
        allowedTools: ['select', 'segment', 'delete'],
        instruction: 'Zeichne zwei Strecken, eine für jeden Abschnitt:',
        xRange: [0, s.xMax],
        yRange: [0, s.yMax],
        snap: 'integer',
      }),
      `${K}wz:pause:${s.v}-${s.t1}`,
      'Eine waagerechte Linie im Weg-Zeit-Diagramm bedeutet, dass der Körper ruht. Aus mehreren Abschnitten setzt man den Verlauf der ganzen Bewegung zusammen.',
    )
  },
  () =>
    tag(
      coordinateDrawTask({
        question:
          'Zwei Kinder laufen in dieselbe Richtung, jeweils 6 s lang. Kind A startet bei s = 0 und läuft 2 m/s. Kind B startet bei s = 6 m und läuft 1 m/s. Zeichne beide Bewegungen in ein Weg-Zeit-Diagramm (t in s waagerecht, s in m senkrecht).',
        solutionScene: scene(6, 12, [seg('a', 0, 0, 6, 12), seg('b', 0, 6, 6, 12)]),
        solution: 'A: (0|0)–(6|12); B: (0|6)–(6|12)',
        explanation: 'A erreicht nach 6 s die Marke 2 · 6 = 12 m. B erreicht 6 + 1 · 6 = 12 m. Beide Strecken enden im selben Punkt: A holt B nach 6 s ein.',
        allowedTools: ['select', 'segment', 'delete'],
        instruction: 'Zeichne zwei Strecken, eine für jedes Kind:',
        xRange: [0, 6],
        yRange: [0, 12],
        snap: 'integer',
      }),
      `${K}wz:zwei-kinder`,
      'Starten Körper an verschiedenen Orten, beginnen ihre Linien im Weg-Zeit-Diagramm bei verschiedenen Höhen. Wo sich Linien schneiden, sind die Körper zur gleichen Zeit am gleichen Ort.',
    ),
  (rng) => {
    const s = pick(rng, [
      { v: 2, ts: [1, 3, 5] },
      { v: 3, ts: [1, 2, 4] },
    ])
    return tag(
      coordinateClickTask({
        question: `Ein Wagen fährt gleichförmig mit ${s.v} m/s. Trage seine Orte zu den Zeiten t = ${s.ts.join(' s, ')} s als Punkte in das Weg-Zeit-Diagramm ein (t in s waagerecht, s in m senkrecht).`,
        x: s.ts[0]!,
        y: s.v * s.ts[0]!,
        points: s.ts.map((t) => ({ x: t, y: s.v * t })),
        xRange: [0, 6],
        yRange: [0, 12],
        solution: s.ts.map((t) => `(${t}|${s.v * t})`).join(', '),
        explanation: `Mit s = v · t ergeben sich ${s.ts.map((t) => `${s.v * t} m bei ${t} s`).join(', ')}.`,
        instruction: 'Tippe die gesuchten Punkte:',
      }),
      `${K}wz:punkte:${s.v}-${s.ts.join('')}`,
      'Jeder Messwert einer Bewegung ergibt einen Punkt im Weg-Zeit-Diagramm aus Zeit und Weg. Bei gleichförmiger Bewegung liegen alle Punkte auf einer Geraden durch den Ursprung.',
    )
  },
  (rng) => {
    const s = pick(rng, [
      { v: 3, t: 4 },
      { v: 2, t: 5 },
      { v: 4, t: 3 },
    ])
    return tag(
      coordinateClickTask({
        question: `Ein Körper bewegt sich gleichförmig mit ${s.v} m/s. Wo befindet er sich nach ${s.t} s? Tippe den Punkt im Weg-Zeit-Diagramm (t in s waagerecht, s in m senkrecht).`,
        x: s.t,
        y: s.v * s.t,
        xRange: [0, 6],
        yRange: [0, 12],
        solution: `(${s.t}|${s.v * s.t})`,
        explanation: `s = ${s.v} · ${s.t} = ${s.v * s.t} m. Der Punkt liegt bei t = ${s.t} s und s = ${s.v * s.t} m.`,
        instruction: 'Tippe den passenden Punkt:',
      }),
      `${K}wz:punkt:${s.v}-${s.t}`,
      'Ein Punkt im Weg-Zeit-Diagramm gibt an, wo sich der Körper zu einem Zeitpunkt befindet. Die waagerechte Achse ist die Zeit, die senkrechte der Weg.',
    )
  },
  (rng) => {
    const s = pick(rng, [
      { v: 2, tMax: 5, s: 4, t: 2 },
      { v: 5, tMax: 4, s: 15, t: 3 },
      { v: 2, tMax: 4, s: 6, t: 3 },
      { v: 5, tMax: 3, s: 10, t: 2 },
    ])
    return val(`${K}wz:zeit-ablesen:${s.v}-${s.tMax}-${s.s}`, {
      q: `Das Diagramm zeigt eine gleichförmige Bewegung. Nach wie vielen Sekunden hat der Körper ${s.s} m zurückgelegt?`,
      value: s.t,
      unit: 's',
      expl: `Bei s = ${s.s} m liest man auf der Zeitachse t = ${s.t} s ab. Zur Kontrolle: ${s.v} m/s · ${s.t} s = ${s.s} m.`,
      fw: 'Im Weg-Zeit-Diagramm kann man auch umgekehrt vom Weg auf die Zeit schließen. Man geht von der Wegmarke waagerecht zur Geraden und dann senkrecht zur Zeitachse.',
      visual: wegZeitDiagramSvg({ v: s.v, tMax: s.tMax }),
    })
  },
  (rng) =>
    mc(rng, `${K}wz:steiler`, {
      q: 'Im Weg-Zeit-Diagramm sind die Linien zweier Läufer A und B gezeichnet. Die Linie von B ist steiler. Was folgt?',
      correct: 'B ist schneller als A.',
      wrong: ['A ist schneller als B.', 'B ist weiter gelaufen als A.', 'A und B sind gleich schnell.'],
      expl: 'Die Steigung der Linie ist die Geschwindigkeit. Eine steilere Linie bedeutet mehr Weg pro Zeit.',
      fw: 'Die Steigung im Weg-Zeit-Diagramm entspricht der Geschwindigkeit. Wie weit jemand gelaufen ist, zeigt dagegen die Höhe der Linie zu einem Zeitpunkt.',
    }),
  (rng) =>
    mc(rng, `${K}wz:schnittpunkt`, {
      q: 'Die Linien zweier Körper schneiden sich im Weg-Zeit-Diagramm bei t = 6 s. Was bedeutet das?',
      correct: 'Beide Körper befinden sich zu diesem Zeitpunkt am selben Ort.',
      wrong: [
        'Beide Körper haben dieselbe Geschwindigkeit.',
        'Beide Körper bleiben ab da stehen.',
        'Beide Körper sind gleich lang unterwegs gewesen und haben dasselbe Ziel.',
      ],
      expl: 'Am Schnittpunkt haben beide dieselbe Zeit und denselben Weg. Sie treffen sich oder einer holt den anderen ein.',
      fw: 'Der Schnittpunkt zweier Linien im Weg-Zeit-Diagramm beschreibt ein Treffen. Die Geschwindigkeiten sind dort verschieden, sonst würden die Linien parallel verlaufen.',
    }),
  () =>
    multi(`${K}wz:ablesbar`, {
      q: 'Was lässt sich aus dem Weg-Zeit-Diagramm einer gleichförmigen Bewegung entnehmen?',
      correct: [
        'der Weg zu einer gegebenen Zeit',
        'die Zeit für eine gegebene Strecke',
        'die Geschwindigkeit als Steigung der Geraden',
      ],
      wrong: ['die Masse des Körpers', 'die Farbe des Körpers', 'die Himmelsrichtung der Bewegung'],
      expl: 'Das Diagramm verbindet nur Weg und Zeit. Daraus ergibt sich auch die Geschwindigkeit, nicht aber Masse oder Richtung im Raum.',
      fw: 'Ein Weg-Zeit-Diagramm enthält genau die Größen s und t. Alles, was sich daraus berechnen lässt, kann man ablesen.',
    }),
  (rng) => {
    const s = pick(rng, [
      { p: [2, 6, 6, 18], v: 3 },
      { p: [1, 5, 4, 11], v: 2 },
      { p: [3, 2, 7, 14], v: 3 },
    ])
    const [t1, s1, t2, s2] = s.p as [number, number, number, number]
    return val(`${K}wz:steigung:${s.p.join('-')}`, {
      q: `Zwei Punkte der Geraden im Weg-Zeit-Diagramm sind (t = ${t1} s | s = ${s1} m) und (t = ${t2} s | s = ${s2} m). Bestimme die Geschwindigkeit.`,
      value: s.v,
      unit: 'm/s',
      expl: `v = Δs : Δt = (${s2} − ${s1}) m : (${t2} − ${t1}) s = ${s2 - s1} m : ${t2 - t1} s = ${s.v} m/s.`,
      fw: 'Die Geschwindigkeit ist die Steigung der Geraden, also Wegänderung durch Zeitänderung. Das funktioniert auch, wenn die Gerade nicht im Ursprung beginnt.',
    })
  },
  (rng) => {
    const s = pick(rng, [
      { s0: 4, v: 2, t: 5, e: 14 },
      { s0: 10, v: 3, t: 4, e: 22 },
      { s0: 6, v: 1, t: 7, e: 13 },
    ])
    return val(`${K}wz:startort:${s.s0}-${s.v}-${s.t}`, {
      q: `Ein Körper startet im Weg-Zeit-Diagramm bei t = 0 s an der Marke s = ${s.s0} m und bewegt sich mit ${s.v} m/s. An welcher Marke befindet er sich bei t = ${s.t} s?`,
      value: s.e,
      unit: 'm',
      expl: `Zurückgelegt: ${s.v} · ${s.t} = ${s.v * s.t} m. Dazu kommt die Startmarke: ${s.s0} + ${s.v * s.t} = ${s.e} m.`,
      fw: 'Beginnt eine Gerade nicht im Ursprung, startet der Körper nicht bei der Marke null. Zum zurückgelegten Weg addiert man den Startort.',
    })
  },
  () =>
    val(`${K}wz:mittel`, {
      q: 'Ein Radfahrer fährt 2 s lang mit 4 m/s, dann 6 s lang mit 2 m/s. Wie groß ist seine mittlere Geschwindigkeit über die gesamten 8 s?',
      value: 2.5,
      unit: 'm/s',
      eps: 0.01,
      expl: 'Erster Abschnitt: 8 m, zweiter Abschnitt: 12 m. Gesamt 20 m in 8 s, also 20 : 8 = 2,5 m/s. Das Mittel der beiden Tempi (3 m/s) wäre falsch.',
      fw: 'Die mittlere Geschwindigkeit ist die gesamte Strecke geteilt durch die gesamte Zeit. Verschieden lange Abschnitte zählen unterschiedlich stark.',
    }),
  (rng) =>
    pairs(rng, `${K}wz:merkmale`, {
      q: 'Was bedeutet jedes Merkmal im Weg-Zeit-Diagramm?',
      pairs: [
        ['steile Gerade durch den Ursprung', 'große konstante Geschwindigkeit'],
        ['waagerechte Linie', 'der Körper ruht'],
        ['Gerade beginnt oberhalb des Ursprungs', 'Start nicht bei der Marke null'],
        ['Linie fällt nach unten', 'der Körper bewegt sich zum Start zurück'],
      ],
      cause: { leftTitle: 'Merkmal im Diagramm', rightTitle: 'Bedeutung' },
      expl: 'Steigung ist Geschwindigkeit, Waagerechte ist Stillstand, der Achsenabschnitt der Startort und ein Gefälle eine Bewegung zurück.',
      fw: 'Jedes Merkmal des Graphen hat eine physikalische Bedeutung. Wer sie kennt, kann die Bewegung aus dem Diagramm beschreiben.',
    }),
)

// ─── Einheiten von v, s und t (Ergänzung) ──────────────────────────────────

const einheiten: Topic['generate'] = mixedVariants(
  (rng) => {
    const s = pick(rng, [
      { t: 'Eine Schulstunde dauert 45 min. Wie viele Sekunden sind das?', v: 2700, u: 's', e: '45 · 60 = 2700 s.' },
      { t: 'Ein Film dauert 1,5 h. Wie viele Minuten sind das?', v: 90, u: 'min', e: '1,5 · 60 = 90 min.' },
      { t: 'Eine Wanderung dauert 2,5 h. Wie viele Sekunden sind das?', v: 9000, u: 's', e: '2,5 · 3600 = 9000 s.' },
      { t: 'Eine Pause dauert 0,2 h. Wie viele Minuten sind das?', v: 12, u: 'min', e: '0,2 · 60 = 12 min.' },
    ])
    return val(`${K}ein:zeit:${s.u}:${s.v}`, {
      q: s.t,
      value: s.v,
      unit: s.u,
      expl: s.e,
      fw: 'Es gilt 1 h = 60 min = 3600 s. Beim Umrechnen in kleinere Einheiten wird multipliziert, in größere dividiert.',
    })
  },
  (rng) => {
    const s = pick(rng, [
      { t: 'Ein Radweg ist 3,6 km lang. Wie viele Meter sind das?', v: 3600, u: 'm', e: '3,6 · 1000 = 3600 m.' },
      { t: 'Ein Schulweg ist 850 m lang. Wie viele Kilometer sind das?', v: 0.85, u: 'km', e: '850 : 1000 = 0,85 km.' },
      { t: 'Eine Laufstrecke ist 2,4 km lang. Wie viele Meter sind das?', v: 2400, u: 'm', e: '2,4 · 1000 = 2400 m.' },
    ])
    return val(`${K}ein:strecke:${s.u}:${s.v}`, {
      q: s.t,
      value: s.v,
      unit: s.u,
      expl: s.e,
      fw: 'Ein Kilometer sind 1000 Meter. Die Strecke wird beim Umrechnen von km in m mit 1000 multipliziert.',
    })
  },
  (rng) => {
    const s = pick(rng, [
      { d: 0.9, m: 5, v: 3 },
      { d: 1.2, m: 4, v: 5 },
      { d: 3.6, m: 10, v: 6 },
      { d: 2.1, m: 7, v: 5 },
    ])
    return val(`${K}ein:ms:${s.d}-${s.m}`, {
      q: `Ein Läufer legt ${de(s.d)} km in ${s.m} min zurück. Wie groß ist seine Geschwindigkeit in m/s?`,
      value: s.v,
      unit: 'm/s',
      expl: `${de(s.d)} km = ${s.d * 1000} m und ${s.m} min = ${s.m * 60} s. Damit ist v = ${s.d * 1000} m : ${s.m * 60} s = ${s.v} m/s.`,
      fw: 'Für m/s müssen Strecke in Metern und Zeit in Sekunden eingesetzt werden. Ist etwas in km oder min gegeben, rechnet man zuerst um.',
    })
  },
  (rng) => {
    const s = pick(rng, [
      { t: 'Ein Auto fährt 108 km/h. Wie viele m/s sind das?', v: 30, u: 'm/s', e: '108 : 3,6 = 30 m/s.' },
      { t: 'Ein Radfahrer fährt 18 km/h. Wie viele m/s sind das?', v: 5, u: 'm/s', e: '18 : 3,6 = 5 m/s.' },
      { t: 'Ein Zug fährt 126 km/h. Wie viele m/s sind das?', v: 35, u: 'm/s', e: '126 : 3,6 = 35 m/s.' },
      { t: 'Ein Sprinter läuft 6 m/s. Wie viele km/h sind das?', v: 21.6, u: 'km/h', e: '6 · 3,6 = 21,6 km/h.' },
      { t: 'Ein Rennrad fährt 12 m/s. Wie viele km/h sind das?', v: 43.2, u: 'km/h', e: '12 · 3,6 = 43,2 km/h.' },
    ])
    return val(`${K}ein:kmh-ms:${s.v}`, {
      q: s.t,
      value: s.v,
      unit: s.u,
      expl: s.e,
      fw: 'Von km/h nach m/s teilt man durch 3,6, von m/s nach km/h multipliziert man mit 3,6. Der Faktor entsteht aus 1000 m und 3600 s.',
    })
  },
  (rng) =>
    pairs(rng, `${K}ein:groessen`, {
      q: 'Ordne jeder Angabe die passende Einheit zu.',
      pairs: [
        ['Länge eines Bleistifts', 'cm'],
        ['Entfernung Dresden–Leipzig', 'km'],
        ['Dauer eines 100-m-Laufs', 's'],
        ['Dauer einer Schulpause', 'min'],
        ['Geschwindigkeit eines Radfahrers', 'km/h'],
      ],
      expl: 'Die Einheit sollte zur Größenordnung passen: Zentimeter für kurze Längen, Kilometer für weite Strecken, Sekunden für kurze Zeiten, Minuten für längere.',
      fw: 'Sinnvolle Einheiten machen Zahlen handlich. Eine Entfernung zwischen Städten gibt man in Kilometern an, nicht in Millimetern.',
    }),
  () =>
    sortTask(`${K}ein:dauer`, {
      q: 'Ordne die Zeitspannen nach ihrer Dauer, die kürzeste zuerst.',
      labels: ['1 h', '4000 s', '80 min', '5000 s', '1,5 h'],
      solution: '1 h, 4000 s, 80 min, 5000 s, 1,5 h',
      expl: 'In Minuten: 1 h = 60; 4000 s ≈ 66,7; 80 min = 80; 5000 s ≈ 83,3; 1,5 h = 90.',
      fw: 'Zeitangaben kann man erst vergleichen, wenn sie in derselben Einheit stehen. Dazu rechnet man mit 1 h = 60 min = 3600 s.',
    }),
  (rng) =>
    mc(rng, `${K}ein:geschwindigkeitsangabe`, {
      q: 'Welche Angabe beschreibt eine Geschwindigkeit?',
      correct: '35 km/h',
      wrong: ['35 km', '35 h', '35 km·h'],
      expl: 'Eine Geschwindigkeit ist Weg durch Zeit. Nur „km/h“ enthält einen Quotienten aus Länge und Zeit.',
      fw: 'Die Einheit einer Größe verrät ihre Bedeutung. Bei der Geschwindigkeit steht eine Längeneinheit durch eine Zeiteinheit.',
    }),
  (rng) =>
    mc(rng, `${K}ein:einheitenrechnung`, {
      q: 'Du multiplizierst eine Geschwindigkeit von 5 m/s mit einer Zeit von 4 s. Welche Einheit hat das Ergebnis?',
      correct: 'm (Meter), also eine Strecke',
      wrong: ['m/s', 's (Sekunde)', 'm·s'],
      expl: 'Die Sekunden kürzen sich: m/s · s = m. Das Ergebnis 20 m ist eine Strecke.',
      fw: 'Mit den Einheiten rechnet man wie mit den Zahlen. So erkennt man, ob eine Rechnung eine Strecke, eine Zeit oder eine Geschwindigkeit liefert.',
    }),
  () =>
    multi(`${K}ein:sinnvoll`, {
      q: 'Welche Einheiten passen zu einer Geschwindigkeit?',
      correct: ['km/h', 'm/s', 'cm/min'],
      wrong: ['g/cm³', 'kg/m³', 'm·s'],
      expl: 'Zu einer Geschwindigkeit gehört Länge durch Zeit. g/cm³ und kg/m³ sind Dichteeinheiten, m·s ist keine sinnvolle Einheit dafür.',
      fw: 'Jede Länge-durch-Zeit-Einheit ist eine Einheit der Geschwindigkeit. Schnecken messen manchmal sogar in cm/min.',
    }),
  (rng) => {
    const s = pick(rng, [
      { n: 'Ein ICE fährt 300 km/h', t: '12 min', v: 60, u: 'km', e: '12 min = 0,2 h, also 300 · 0,2 = 60 km.' },
      { n: 'Ein Auto fährt auf der Autobahn 120 km/h', t: '30 s', v: 1000, u: 'm', e: '120 km/h = 33,3 m/s, also in 30 s etwa 1000 m. Oder: 120 km/h · (30/3600) h = 1 km.' },
      { n: 'Ein Wanderer geht 4,5 km/h', t: '20 min', v: 1.5, u: 'km', e: '20 min = 1/3 h, also 4,5 · 1/3 = 1,5 km.' },
      { n: 'Ein Radfahrer fährt 18 km/h', t: '10 s', v: 50, u: 'm', e: '18 km/h = 5 m/s, also 5 · 10 = 50 m.' },
    ])
    return val(`${K}ein:kette:${s.v}${s.u}`, {
      q: `${s.n}. Welche Strecke legt er in ${s.t} zurück?`,
      value: s.v,
      unit: s.u,
      expl: s.e,
      fw: 'Bei Aufgaben mit gemischten Einheiten rechnet man zuerst Zeit und Geschwindigkeit in passende Einheiten um. Dann folgt s = v · t.',
    })
  },
  () =>
    val(`${K}ein:marathon`, {
      q: 'Ein Marathon über 42,195 km wird in 3 h 30 min gelaufen. Wie groß ist die mittlere Geschwindigkeit in km/h? Runde auf eine Dezimale.',
      value: 12.1,
      unit: 'km/h',
      eps: 0.06,
      expl: '3 h 30 min = 3,5 h. Dann ist v = 42,195 km : 3,5 h ≈ 12,06 km/h, gerundet 12,1 km/h.',
      fw: 'Gemischte Zeitangaben wandelt man in eine reine Stundenangabe um. 30 min sind 0,5 h.',
    }),
  (rng) =>
    formulaTask(rng, `${K}ein:ableitung`, {
      q: 'Baue die Umrechnung von 1 km/h in Meter und Sekunden. Einen Block brauchst du nicht.',
      parts: ['1 km/h', '=', '1000 m', '/', '3600 s'],
      distractor: '100 s',
      solution: '1 km/h = 1000 m / 3600 s',
      expl: '1 km sind 1000 m und 1 h sind 3600 s. Das ergibt 1000 m / 3600 s ≈ 0,28 m/s, also 1 m/s = 3,6 km/h.',
      fw: 'Der Faktor 3,6 entsteht aus 3600 s geteilt durch 1000 m. Wer das versteht, muss ihn nicht auswendig lernen.',
      mode: 'strict',
    }),
  (rng) =>
    pairs(rng, `${K}ein:regeln`, {
      q: 'Wie rechnest du um? Ordne jeder Umrechnung die Regel zu.',
      pairs: [
        ['von km/h in m/s', 'durch 3,6 teilen'],
        ['von m/s in km/h', 'mit 3,6 multiplizieren'],
        ['von min in s', 'mit 60 multiplizieren'],
        ['von m in km', 'durch 1000 teilen'],
      ],
      cause: { leftTitle: 'Umrechnung', rightTitle: 'Regel' },
      expl: 'Es gilt 1 m/s = 3,6 km/h, 1 min = 60 s und 1 km = 1000 m.',
      fw: 'Die Umrechnungsfaktoren folgen aus den Einheiten selbst. Man multipliziert, wenn die neue Einheit kleiner ist, und teilt, wenn sie größer ist.',
    }),
)

// ─── Lichtgeschwindigkeit und astronomische Entfernungen ───────────────────

const lichtgeschwindigkeit: Topic['generate'] = mixedVariants(
  (rng) => {
    const s = pick(rng, [
      { t: 'Der Mond ist 384 000 km von der Erde entfernt. Wie lange braucht Licht für diese Strecke? (c ≈ 300 000 km/s)', v: 1.28, u: 's', eps: 0.02, e: 't = s : c = 384 000 km : 300 000 km/s ≈ 1,28 s.' },
      { t: 'Ein Fernsehsatellit steht 36 000 km über der Erde. Wie lange braucht ein Signal (Lichtgeschwindigkeit, c ≈ 300 000 km/s) bis zu ihm?', v: 0.12, u: 's', eps: 0.005, e: 't = 36 000 km : 300 000 km/s = 0,12 s.' },
      { t: 'Ein Funksignal geht von der Erde zu einem Satelliten in 36 000 km Höhe und von dort zurück zur Erde. Wie lange dauert das insgesamt? (c ≈ 300 000 km/s)', v: 0.24, u: 's', eps: 0.01, e: 'Gesamtweg: 72 000 km. Dann ist t = 72 000 km : 300 000 km/s = 0,24 s.' },
      { t: 'Die Sonne ist 150 Millionen km entfernt. Wie viele Sekunden braucht ihr Licht bis zur Erde? (c ≈ 300 000 km/s)', v: 500, u: 's', eps: 1, e: 't = 150 000 000 km : 300 000 km/s = 500 s, das sind etwa 8 min 20 s.' },
    ])
    return val(`${K}lic:laufzeit:${s.v}`, {
      q: s.t,
      value: s.v,
      unit: s.u,
      eps: s.eps,
      expl: s.e,
      fw: 'Die Lichtgeschwindigkeit beträgt rund 300 000 km/s (genau 299 792 458 m/s). Die Laufzeit ergibt sich aus t = s / c.',
    })
  },
  (rng) => {
    const t = pick(rng, [3, 5, 12])
    return val(`${K}lic:weg:${t}`, {
      q: `Licht legt in jeder Sekunde etwa 300 000 km zurück. Welche Strecke schafft es in ${t} s?`,
      value: 300000 * t,
      unit: 'km',
      expl: `s = c · t = 300 000 km/s · ${t} s = ${big(300000 * t)} km.`,
      fw: 'In einer Sekunde läuft Licht etwa 300 000 km weit. Diese Strecke nennt man eine Lichtsekunde.',
    })
  },
  (rng) =>
    mc(rng, `${K}lic:lichtjahr`, {
      q: 'Was ist ein Lichtjahr?',
      correct: 'Die Strecke, die das Licht in einem Jahr zurücklegt.',
      wrong: [
        'Die Zeit, die Sternenlicht bis zur Erde braucht.',
        'Ein besonders langes Jahr im Weltall.',
        'Die Zeit, in der die Erde einmal um die Sonne läuft.',
      ],
      expl: 'Trotz des Wortes „Jahr“ ist das Lichtjahr eine Längeneinheit, keine Zeit.',
      fw: 'Das Lichtjahr ist eine Längeneinheit der Astronomie. Es ist die Strecke, die Licht in einem Jahr im Vakuum zurücklegt.',
    }),
  (rng) =>
    mc(rng, `${K}lic:groesse`, {
      q: 'Wie lang ist ein Lichtjahr ungefähr?',
      correct: 'etwa 9,5 Billionen Kilometer',
      wrong: ['etwa 9,5 Milliarden Kilometer', 'etwa 9,5 Millionen Kilometer', 'etwa 110 Millionen Kilometer'],
      expl: 'Ein Jahr hat rund 31,5 Millionen Sekunden. Mal 300 000 km/s ergibt etwa 9,5 Billionen km (9 500 000 000 000 km).',
      fw: 'Das Lichtjahr ergibt sich aus der Zahl der Sekunden eines Jahres mal der Lichtgeschwindigkeit. Es ist deshalb eine gewaltig große Strecke.',
    }),
  () =>
    tag(
      numberLineMultiTask({
        question:
          'Licht legt in einer Minute 18 Millionen km zurück. Planeten und ihre Entfernung von der Sonne: Merkur 58 Mio. km, Erde 150 Mio. km, Mars 228 Mio. km, Jupiter 778 Mio. km. Trage ein, nach wie vielen Minuten (gerundet) das Sonnenlicht die Planeten erreicht.',
        min: 0,
        max: 45,
        step: 5,
        snap: 1,
        tolerance: 1,
        items: [
          { id: 'me', label: 'Merkur', value: 3 },
          { id: 'er', label: 'Erde', value: 8 },
          { id: 'ma', label: 'Mars', value: 13 },
          { id: 'ju', label: 'Jupiter', value: 43 },
        ],
        solution: 'Merkur 3 min, Erde 8 min, Mars 13 min, Jupiter 43 min',
        explanation: '58 : 18 ≈ 3,2; 150 : 18 ≈ 8,3; 228 : 18 ≈ 12,7; 778 : 18 ≈ 43,2 Minuten.',
        instruction: 'Ziehe jeden Planeten an die passende Minutenmarke.',
        dedupeKey: `${K}lic:planeten`,
      }),
      `${K}lic:planeten`,
      'Die Entfernung eines Planeten in Lichtminuten ist seine Entfernung geteilt durch 18 Millionen Kilometer. Man teilt dazu die Entfernung zur Sonne durch die Strecke, die das Licht in einer Minute schafft.',
    ),
  () =>
    tag(
      numberLineMultiTask({
        question:
          'Licht legt in einer Minute 18 Millionen km zurück. Trage auf der Skala (in Millionen Kilometern) ein, wie weit es in 3 min, 5 min und 9 min kommt.',
        min: 0,
        max: 216,
        step: 36,
        snap: 18,
        items: [
          { id: 'a', label: '3 min', value: 54 },
          { id: 'b', label: '5 min', value: 90 },
          { id: 'c', label: '9 min', value: 162 },
        ],
        solution: '3 min: 54 Mio. km; 5 min: 90 Mio. km; 9 min: 162 Mio. km',
        explanation: 'Die Strecke wächst mit der Zeit: 3 · 18 = 54, 5 · 18 = 90, 9 · 18 = 162 Millionen km.',
        instruction: 'Ziehe jede Zeitangabe an die passende Stelle der Skala.',
        dedupeKey: `${K}lic:lichtminuten`,
      }),
      `${K}lic:lichtminuten`,
      'Eine Lichtminute ist die Strecke, die Licht in 60 Sekunden zurücklegt, also 60 · 300 000 km = 18 Millionen km. Die Strecke wächst proportional zur Zeit.',
    ),
  () =>
    sortTask(`${K}lic:entfernungen`, {
      q: 'Ordne die Entfernungen der Größe nach, die kleinste zuerst.',
      labels: [
        'Erde–Mond: 384 000 km',
        'Erde–Sonne: 150 Millionen km',
        'Sonne–Neptun: 4,5 Milliarden km',
        'Sonne–Proxima Centauri: 4,2 Lichtjahre',
        'Milchstraße–Andromeda: 2,5 Millionen Lichtjahre',
      ],
      solution: 'Mond, Sonne, Neptun, Proxima Centauri, Andromeda',
      expl: '4,2 Lichtjahre sind rund 40 Billionen km, das ist viel mehr als Neptun mit 4,5 Milliarden km. Andromeda ist nochmals 600 000-mal weiter entfernt als Proxima Centauri.',
      fw: 'Im Sonnensystem rechnet man in Kilometern, zwischen Sternen in Lichtjahren. Schon der nächste Stern ist rund 9000-mal weiter entfernt als der äußerste Planet.',
    }),
  (rng) =>
    mc(rng, `${K}lic:polarstern`, {
      q: 'Der Polarstern ist etwa 430 Lichtjahre entfernt. Wie sehen wir ihn heute?',
      correct: 'So, wie er vor etwa 430 Jahren war.',
      wrong: [
        'So, wie er heute ist.',
        'So, wie er vor etwa 430 Tagen war.',
        'So, wie er in 430 Jahren sein wird.',
      ],
      expl: 'Sein Licht war 430 Jahre unterwegs. Wir sehen also den Zustand von damals.',
      fw: 'Licht braucht Zeit, um Entfernungen zu überbrücken. Je weiter ein Himmelskörper entfernt ist, desto älter ist das Bild, das wir sehen.',
    }),
  (rng) =>
    mc(rng, `${K}lic:sonne`, {
      q: 'Angenommen, die Sonne würde plötzlich erlöschen. Wie lange würden wir sie noch sehen?',
      correct: 'Noch etwa 8 Minuten, so lange braucht ihr Licht zur Erde.',
      wrong: ['Sofort nicht mehr.', 'Noch etwa 8 Stunden.', 'Noch etwa 1 Sekunde.'],
      expl: 'Das Licht der letzten Sekunde ist noch etwa 500 s unterwegs, also rund 8 min 20 s.',
      fw: 'Die Sonne ist 150 Millionen km entfernt. Die Laufzeit ihres Lichts ergibt sich aus Entfernung geteilt durch Lichtgeschwindigkeit. Eine Veränderung der Sonne sehen wir deshalb erst verspätet.',
    }),
  (rng) =>
    pairs(rng, `${K}lic:aussenplaneten`, {
      q: 'Wie lange braucht das Sonnenlicht ungefähr bis zu den äußeren Planeten?',
      pairs: [
        ['Jupiter (778 Mio. km)', 'etwa 43 min'],
        ['Saturn (1430 Mio. km)', 'etwa 80 min'],
        ['Uranus (2870 Mio. km)', 'etwa 2,7 h'],
        ['Neptun (4500 Mio. km)', 'etwa 4,2 h'],
      ],
      expl: 'Mit c ≈ 300 000 km/s: 778 Mio. km → 2590 s ≈ 43 min; 1430 → 4770 s ≈ 80 min; 2870 → 9570 s ≈ 2,7 h; 4500 → 15 000 s ≈ 4,2 h.',
      fw: 'Die Lichtlaufzeit wächst mit der Entfernung. Selbst bis zum äußersten Planeten braucht das Licht nur wenige Stunden.',
    }),
  (rng) => {
    const s = pick(rng, [
      { f: '1/10', a: 42 },
      { f: '1/100', a: 420 },
      { f: '1/1000', a: 4200 },
    ])
    return val(`${K}lic:raumschiff:${s.a}`, {
      q: `Das Licht braucht bis zum Stern Proxima Centauri (4,2 Lichtjahre) 4,2 Jahre. Wie lange bräuchte ein Raumschiff, das nur ${s.f} der Lichtgeschwindigkeit erreicht?`,
      value: s.a,
      unit: 'Jahre',
      expl: `Bei ${s.f} der Lichtgeschwindigkeit dauert die Reise ${Math.round(s.a / 4.2)}-mal so lange wie das Licht: 4,2 · ${Math.round(s.a / 4.2)} = ${s.a} Jahre.`,
      fw: 'Bei halber Geschwindigkeit dauert dieselbe Strecke doppelt so lange. Ein Zehntel der Lichtgeschwindigkeit würde die Reisezeit verzehnfachen.',
    })
  },
  () =>
    val(`${K}lic:erdumrundung`, {
      q: 'Der Erdumfang am Äquator beträgt etwa 40 000 km. Wie oft könnte Licht in einer Sekunde um die Erde laufen? (c ≈ 300 000 km/s)',
      value: 7.5,
      unit: 'mal',
      eps: 0.1,
      expl: '300 000 km : 40 000 km = 7,5. Licht schafft also 7,5 Erdumrundungen pro Sekunde.',
      fw: 'Die Lichtgeschwindigkeit ist so groß, dass Licht in einer Sekunde mehrmals um die Erde liefe. Trotzdem braucht es zum Mond schon über eine Sekunde.',
    }),
  () =>
    multi(`${K}lic:laengen`, {
      q: 'Welche Angaben sind Entfernungen und keine Zeiten?',
      correct: ['1 Lichtjahr', '1 Lichtminute', '1 Lichtsekunde'],
      wrong: [
        '8 Minuten Lichtlaufzeit von der Sonne',
        '0,24 s Signalverzögerung',
        '1 Jahr Umlaufzeit der Erde',
      ],
      expl: 'Lichtsekunde, Lichtminute und Lichtjahr sind Strecken. Die Laufzeit des Lichts und die Umlaufzeit sind Zeiten.',
      fw: 'Bei den „Licht…“-Einheiten steht das Licht als Maßstab für eine Strecke. Die Laufzeit dagegen wird in Sekunden, Minuten oder Jahren gemessen.',
    }),
  (rng) =>
    formulaTask(rng, `${K}lic:formel`, {
      q: 'Baue die Formel für die Laufzeit des Lichts. Einen Block brauchst du nicht.',
      parts: ['t', '=', 's', '/', 'c'],
      distractor: '× c',
      solution: 't = s / c',
      expl: 'Aus s = c · t folgt t = s / c.',
      fw: 'Die Laufzeit ergibt sich aus Strecke und Lichtgeschwindigkeit. Dasselbe Prinzip gilt für jede gleichförmige Bewegung.',
      mode: 'strict',
    }),
)

export const PHYSIK_K6_LB2_NEU_GENERATORS: Record<string, Topic['generate']> = {
  'ph-k6-lb2-teilchenmodell': teilchenmodell,
  'ph-k6-lb2-diffusion': diffusion,
  'ph-k6-lb2-volumen__neu': volumen,
  'ph-k6-lb2-dichte__neu': dichte,
  'ph-k6-lb2-dichtestoffe__neu': dichtestoffe,
  'ph-k6-lb2-masse__neu': masse,
  'ph-k6-lb2-geschwindigkeit__neu': geschwindigkeit,
  'ph-k6-lb2-bewegungsarten': bewegungsarten,
  'ph-k6-lb2-wegzeit__neu': wegzeit,
  'ph-k6-lb2-einheiten__neu': einheiten,
  'ph-k6-lb2-lichtgeschwindigkeit': lichtgeschwindigkeit,
}
