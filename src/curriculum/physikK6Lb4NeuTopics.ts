/**
 * Physik Gymnasium Sachsen, Klasse 6, Lernbereich 4: Elektrische Stromkreise.
 * Neu-Aufgabenbanken (nur Prüfer und Entwickler sichtbar, bis zur Freigabe).
 *
 * Diese Datei liefert Generatoren für alle IDs in PHYSIK_K6_LB4_NEU_TOPIC_IDS:
 *
 *   - ph-k6-lb4-stromkreis__neu  neu von ph-k6-lb4-stromkreis (Offener und geschlossener Stromkreis)
 *   - ph-k6-lb4-leiter__neu  neu von ph-k6-lb4-leiter (Leiter und Nichtleiter)
 *   - ph-k6-lb4-symbole__neu  neu von ph-k6-lb4-symbole (Schaltsymbole)
 *   - ph-k6-lb4-widerstand__neu  neu von ph-k6-lb4-widerstand (Elektrischer Widerstand)
 *   - ph-k6-lb4-reiheparallel__neu  neu von ph-k6-lb4-reiheparallel (Reihe und Parallel (einfach))
 *   - ph-k6-lb4-und-oder  UND- und ODER-Schaltung
 *   - ph-k6-lb4-gefahren__neu  neu von ph-k6-lb4-gefahren (Gefahren und Kurzschluss)
 *
 * Regeln (siehe docs/PHYSIK-GYM-AUSBAU-PLAN.md und physik-agent-regeln):
 * - Alles bleibt neu: true / released: false (nur Prüfer und Entwickler sichtbar).
 * - Freigegebene Themen und Generatoren (physik6.ts) NICHT ändern; `__neu`-Bank
 *   disjunkt zum Parent (andere Szenarien/Aspekte, eigene dedupeKeys).
 * - Je Thema mindestens 10 unique Aufgaben, wenig Richtig/Falsch und Lücken,
 *   Distraktoren aus demselben Lernbereich, Fachwissen je Aufgabe >= 2 Sätze.
 * - Prüfen: npx vitest run physikNeuQuality -t "K6 LB4"
 *
 * Aufbau: Jedes Thema ist eine Liste von händisch formulierten Szenarien
 * (je eine Fabrik mit eigenem dedupeKey). Zufall wählt nur das Szenario und
 * mischt die Antwortoptionen.
 */
import type { Rng } from '../lib/rng'
import {
  circuitSvg,
  circuitSymbolSvg,
  circuitSymbolsRowSvg,
  seriesParallelSvg,
} from '../lib/physikSvg'
import { classifySlotsTask, matchTermsTask, shuffle } from './biologieHelpers'
import {
  causeEffectTask,
  choicePickTask,
  circuitBuildTask,
  dragDropSortTask,
  multiSelectTask,
  valueTask,
} from './taskHelpers'
import type { Fachwissen, Task, Topic } from './types'

export const PHYSIK_K6_LB4_NEU_TOPIC_IDS: readonly string[] = [
  'ph-k6-lb4-stromkreis__neu',
  'ph-k6-lb4-leiter__neu',
  'ph-k6-lb4-symbole__neu',
  'ph-k6-lb4-widerstand__neu',
  'ph-k6-lb4-reiheparallel__neu',
  'ph-k6-lb4-und-oder',
  'ph-k6-lb4-gefahren__neu',
]

// ─── lokale Hilfen (nur in dieser Datei) ─────────────────────────────────────

type Factory = (rng: Rng) => Task

const fw = (text: string): Fachwissen => ({ text })

/** Wählt zufällig eines der handgeschriebenen Szenarien. */
const bank =
  (...factories: Factory[]): Topic['generate'] =>
  (rng: Rng): Task =>
    factories[Math.floor(rng() * factories.length)]!(rng)

/** Ergänzt einen dedupeKey (z. B. bei Zuordnungsaufgaben ohne eigenen Schlüssel). */
const withKey = (task: Task, key: string): Task => ({ ...task, dedupeKey: key })

/**
 * Schaltung-bauen-Aufgabe mit eigenem dedupeKey und neutralem Fachwissen
 * (das Fachwissen nennt bewusst nicht die gesuchte Verschaltung).
 */
const withCircuitMeta = (task: Task, key: string, know: string): Task => ({
  ...task,
  dedupeKey: key,
  fachwissen: fw(know),
})

/** Einfacher Kreis auf dem Steckbrett (4 x 3): Batterie B, Schalter, Verbraucher, Rest Leitungsteile. */
const simpleLoopStock = (switchId: string, loadId: string, kind: 'switch' | 'button', load: 'lamp' | 'motor' | 'buzzer') =>
  [
    { kind: 'battery' as const, id: 'B' },
    { kind, id: switchId, label: switchId },
    { kind: load, id: loadId, label: loadId },
    { kind: 'wire' as const, id: 'w1' },
    { kind: 'corner' as const, id: 'c1' },
    { kind: 'corner' as const, id: 'c2' },
    { kind: 'corner' as const, id: 'c3' },
    { kind: 'corner' as const, id: 'c4' },
  ]

/**
 * Zwei parallele Lampen L1/L2 mit einem Bauteil X (Schalter oder Sicherung) in der gemeinsamen
 * Zuleitung (Steckbrett 5 x 3).
 */
const mainLineStock = (kind: 'switch' | 'fuse', mainId: string) => [
  { kind: 'battery' as const, id: 'B' },
  { kind, id: mainId, label: mainId },
  { kind: 'lamp' as const, id: 'L1', label: 'L1' },
  { kind: 'lamp' as const, id: 'L2', label: 'L2' },
  { kind: 'tee' as const, id: 't1' },
  { kind: 'tee' as const, id: 't2' },
  { kind: 'wire' as const, id: 'w1' },
  { kind: 'wire' as const, id: 'w2' },
  { kind: 'wire' as const, id: 'w3' },
  { kind: 'corner' as const, id: 'c1' },
  { kind: 'corner' as const, id: 'c2' },
  { kind: 'corner' as const, id: 'c3' },
  { kind: 'corner' as const, id: 'c4' },
]

const mainLineReference = (mainId: string, closed: boolean) => [
  { id: 'c1', col: 0, row: 0, rot: 1 },
  { id: 'w3', col: 1, row: 0 },
  { id: 't1', col: 2, row: 0 },
  { id: 'w1', col: 3, row: 0 },
  { id: 'c3', col: 4, row: 0, rot: 2 },
  { id: 'B', col: 0, row: 1, rot: 1 },
  { id: 'L1', col: 2, row: 1, rot: 1 },
  { id: 'L2', col: 4, row: 1, rot: 1 },
  { id: 'c2', col: 0, row: 2 },
  { id: mainId, col: 1, row: 2, ...(closed ? { on: true } : {}) },
  { id: 't2', col: 2, row: 2, rot: 2 },
  { id: 'w2', col: 3, row: 2 },
  { id: 'c4', col: 4, row: 2, rot: 3 },
]

const simpleLoopReference = (switchId: string, loadId: string) => [
  { id: 'c1', col: 0, row: 0, rot: 1 },
  { id: 'B', col: 1, row: 0 },
  { id: switchId, col: 2, row: 0, on: true },
  { id: 'c2', col: 3, row: 0, rot: 2 },
  { id: 'c3', col: 3, row: 1, rot: 3 },
  { id: loadId, col: 2, row: 1 },
  { id: 'w1', col: 1, row: 1 },
  { id: 'c4', col: 0, row: 1 },
]

interface McSpec {
  q: string
  correct: string
  wrong: string[]
  why: string
  know: string
  key: string
  svg?: string
  instr?: string
}

const mc = (rng: Rng, o: McSpec): Task =>
  choicePickTask({
    question: o.q,
    choices: shuffle(rng, [o.correct, ...o.wrong]),
    correct: o.correct,
    solution: o.correct,
    explanation: o.why,
    fachwissen: fw(o.know),
    dedupeKey: o.key,
    visualContent: o.svg,
    instruction: o.instr ?? 'Tippe die richtige Antwort:',
  })

interface MsSpec {
  q: string
  correct: string[]
  wrong: string[]
  why: string
  know: string
  key: string
  svg?: string
  instr?: string
}

const ms = (o: MsSpec): Task =>
  multiSelectTask({
    question: o.q,
    choices: [...o.correct, ...o.wrong],
    correct: o.correct,
    solution: o.correct.join('; '),
    explanation: o.why,
    fachwissen: fw(o.know),
    dedupeKey: o.key,
    visualContent: o.svg,
    instruction: o.instr ?? 'Tippe alle zutreffenden Antworten:',
  })

interface ClassifySpec {
  q: string
  slots: string[]
  items: string[]
  correct: number[]
  solution: string
  why: string
  know: string
  key: string
  instr?: string
}

const classify = (rng: Rng, o: ClassifySpec): Task =>
  withKey(
    classifySlotsTask(rng, {
      question: o.q,
      slotLabels: o.slots,
      itemLabels: o.items,
      correctSlots: o.correct,
      solution: o.solution,
      explanation: o.why,
      fachwissen: fw(o.know),
      instruction: o.instr,
    }),
    o.key,
  )

interface PairSpec {
  q: string
  terms: string[]
  meanings: string[]
  distractor: string
  solution: string
  why: string
  know: string
  key: string
}

const pairs = (rng: Rng, o: PairSpec): Task =>
  matchTermsTask(rng, {
    question: o.q,
    terms: o.terms,
    meanings: o.meanings,
    distractor: o.distractor,
    solution: o.solution,
    explanation: o.why,
    fachwissen: fw(o.know),
    dedupeKey: o.key,
  })

interface CauseSpec {
  q: string
  left: string[]
  right: string[]
  solution: string
  why: string
  know: string
  key: string
  leftTitle?: string
  rightTitle?: string
  instr?: string
}

/** Ursache i gehört zu Wirkung i (Spalten werden in der Oberfläche gemischt). */
const cause = (rng: Rng, o: CauseSpec): Task => {
  const left = o.left.map((label, i) => ({ id: `L${i}`, label }))
  const rightOrdered = o.right.map((label, i) => ({ id: `R${i}`, label }))
  const correctLinks: Record<string, string> = {}
  left.forEach((l, i) => {
    correctLinks[l.id] = rightOrdered[i]!.id
  })
  return causeEffectTask({
    question: o.q,
    left,
    right: shuffle(rng, rightOrdered),
    correctLinks,
    solution: o.solution,
    explanation: o.why,
    fachwissen: fw(o.know),
    dedupeKey: o.key,
    leftTitle: o.leftTitle,
    rightTitle: o.rightTitle,
    instruction: o.instr,
  })
}

// ─── 1. Offener und geschlossener Stromkreis (Ergänzung) ─────────────────────
// Parent: Schaltbild lesen (offen/zu), Teile eines Kreises, Unterbrechungen, einfache Begründungen.
// Neu: Fehlersuche, Fahrrad-Rückleitung, Fehlvorstellung „Strom wird verbraucht“, Bauteilrollen,
// Energieumwandlung, Schalterposition, Spannungsquellen im Alltag, sofortiges Leuchten.

const KEY_SK = 'ph:k6:lb4n:stromkreis'

const stromkreisNeu: Topic['generate'] = bank(
  () =>
    ms({
      q: 'Eine Taschenlampe bleibt trotz eingeschaltetem Schalter dunkel. Welche Ursachen kommen dafür in Frage? (mehrere möglich)',
      correct: [
        'Die Batterie ist leer.',
        'Der Glühfaden der Lampe ist durchgebrannt.',
        'Ein Kontakt an der Batteriefeder ist verschmutzt.',
      ],
      wrong: ['Das Gehäuse besteht aus Kunststoff.', 'Der Reflektor hinter der Lampe ist verkratzt.'],
      why: 'Entweder fehlt die Energiequelle oder der Weg ist an einer Stelle unterbrochen: leere Batterie, defekte Lampe, schlechter Kontakt. Ein Kunststoffgehäuse stört nicht, denn der Strom fließt im Inneren über Metallteile. Ein verkratzter Reflektor macht das Licht höchstens schlechter gebündelt, er unterbricht den Stromkreis aber nicht.',
      know: 'Eine Lampe leuchtet nur in einem geschlossenen Stromkreis mit funktionierender Spannungsquelle. Bei einer Störung prüft man der Reihe nach Quelle, Leitungen und Verbraucher.',
      key: `${KEY_SK}:fehlersuche`,
      instr: 'Tippe alle möglichen Ursachen:',
    }),
  (rng) =>
    mc(rng, {
      q: 'Bei einem älteren Fahrrad führt vom Dynamo nur ein einziges Kabel zur Lampe. Wie ist der Stromkreis trotzdem geschlossen?',
      correct: 'Der Metallrahmen des Fahrrads dient als zweite Leitung.',
      wrong: [
        'Der Strom springt durch die Luft zurück zum Dynamo.',
        'Die Gummireifen leiten den Strom zurück.',
        'Ein Stromkreis ist hier gar nicht nötig.',
      ],
      why: 'Das Kabel ist der Hinweg, der Rahmen aus Metall bildet den Rückweg zum Dynamo. Ohne diesen Rückweg gäbe es keinen geschlossenen Kreis und die Lampe bliebe dunkel.',
      know: 'Für einen geschlossenen Stromkreis braucht die Ladung einen Hin- und einen Rückweg. Beide Wege müssen aus leitendem Material bestehen und leitend verbunden sein.',
      key: `${KEY_SK}:fahrrad`,
    }),
  (rng) =>
    mc(rng, {
      q: 'Lena sagt: „In der Lampe wird der Strom aufgebraucht, hinter der Lampe fließt nichts mehr.“ Was ist dazu richtig?',
      correct: 'Die Ladung fließt im ganzen Kreis weiter; in der Lampe wird elektrische Energie umgewandelt.',
      wrong: [
        'Lena hat recht: Hinter der Lampe fließt kein Strom mehr.',
        'Die Lampe erzeugt zusätzlichen neuen Strom aus Licht.',
        'Der Strom bleibt in der Batterie und fließt nie in die Lampe.',
      ],
      why: 'Im geschlossenen Kreis fließt überall gleichzeitig Ladung durch die Drähte. Die Batterie liefert Energie, die in der Lampe in Licht und Wärme umgewandelt wird; die Ladung selbst geht nicht verloren.',
      know: 'Ein Stromkreis ist wie ein Kreislauf: Die Ladung läuft immer im Kreis. Die Batterie liefert dabei die Energie, die unterwegs von den Bauteilen umgesetzt wird.',
      key: `${KEY_SK}:verbraucht`,
    }),
  (rng) =>
    pairs(rng, {
      q: 'Ordne jedem Bauteil seine Aufgabe im Stromkreis zu.',
      terms: ['Spannungsquelle', 'Schalter', 'Leitung', 'Verbraucher'],
      meanings: [
        'liefert die Energie für den Stromkreis',
        'öffnet oder schließt den Stromweg',
        'verbindet die Bauteile zu einem geschlossenen Weg',
        'wandelt elektrische Energie in Licht, Wärme oder Bewegung um',
      ],
      distractor: 'erzeugt dauerhaft neue Ladung, die später verbraucht wird',
      solution: 'Quelle: Energie; Schalter: öffnen/schließen; Leitung: verbinden; Verbraucher: umwandeln',
      why: 'Jedes Bauteil hat eine feste Rolle: Die Quelle liefert Energie, der Schalter schaltet den Weg, die Leitung verbindet und der Verbraucher setzt die Energie um.',
      know: 'Ein einfacher Stromkreis besteht aus Spannungsquelle, Leitungen, Schalter und mindestens einem Verbraucher. Fehlt eines dieser Teile, kann der Kreis nicht wie gewünscht arbeiten.',
      key: `${KEY_SK}:rollen`,
    }),
  (rng) =>
    cause(rng, {
      q: 'Ordne jedem Ereignis die passende Folge im Stromkreis zu.',
      left: [
        'Der Schalter wird geschlossen.',
        'Die Batterie wird herausgenommen.',
        'Ein Draht bricht in der Mitte durch.',
        'Der Glühfaden der Lampe reißt.',
      ],
      right: [
        'Der Weg schließt sich und der Verbraucher arbeitet.',
        'Alles ist verbunden, aber es fehlt die Energiequelle.',
        'Der Weg ist an dieser Stelle unterbrochen, der Verbraucher fällt aus.',
        'Nur die Lampe ist defekt; Batterie und Kabel sind in Ordnung.',
      ],
      solution: 'Schalter zu: Verbraucher läuft; Batterie fehlt: keine Quelle; Drahtbruch: Weg unterbrochen; Glühfaden: Lampe defekt',
      why: 'Geschlossener Schalter schließt den Kreis. Ohne Batterie fehlt die Energie, ein gebrochener Draht unterbricht den Weg und ein gerissener Glühfaden zerstört nur die Lampe selbst.',
      know: 'Ein Verbraucher arbeitet nur, wenn eine Quelle vorhanden ist und der Weg überall geschlossen bleibt. Bei einer Störung muss man deshalb zuerst prüfen, ob Quelle, Leitungen oder Verbraucher die Ursache sind.',
      key: `${KEY_SK}:ereignisse`,
      leftTitle: 'Ereignis',
      rightTitle: 'Folge',
    }),
  (rng) =>
    pairs(rng, {
      q: 'Welche Energieform entsteht vor allem in diesen Geräten, wenn sie in einem geschlossenen Stromkreis arbeiten?',
      terms: ['Glühlampe', 'Elektromotor', 'Summer', 'Toaster-Heizdraht'],
      meanings: [
        'vor allem Licht (und Wärme)',
        'Bewegung',
        'Schall',
        'vor allem Wärme',
      ],
      distractor: 'ein dauerhaft magnetischer Stoff',
      solution: 'Lampe: Licht; Motor: Bewegung; Summer: Schall; Heizdraht: Wärme',
      why: 'Verbraucher wandeln elektrische Energie um: die Lampe in Licht und Wärme, der Motor in Bewegung, der Summer in Schall und der Heizdraht in Wärme.',
      know: 'Elektrische Energie lässt sich in viele andere Energieformen umwandeln. Welche entsteht, hängt vom Verbraucher ab.',
      key: `${KEY_SK}:umwandlung`,
    }),
  (rng) =>
    mc(rng, {
      q: 'In einem Kreis aus Batterie, Lampe und Schalter möchtest du den Schalter einbauen. Wo darf er sitzen?',
      correct: 'An jeder beliebigen Stelle im Kreis, er unterbricht immer den ganzen Weg.',
      wrong: [
        'Nur direkt neben der Batterie.',
        'Nur direkt vor der Lampe.',
        'Nur hinter der Lampe, denn davor fließt noch kein Strom.',
      ],
      why: 'Im einfachen Kreis gibt es nur einen Weg. Wo auch immer er unterbrochen wird, fließt nirgends mehr Ladung.',
      know: 'In einem unverzweigten Stromkreis gibt es nur einen einzigen Weg für die Ladung. Wo man den Schalter einbaut, richtet sich deshalb vor allem danach, wo er gut erreichbar ist.',
      key: `${KEY_SK}:schalterposition`,
    }),
  (rng) =>
    mc(rng, {
      q: 'Im Schaltbild leuchtet die Lampe nicht. Alle Drähte sind fest angeschlossen und die Batterie ist neu. Was musst du tun, damit sie leuchtet?',
      correct: 'Den Schalter schließen.',
      wrong: ['Die Batterie umdrehen.', 'Die Lampe fester eindrehen.', 'Die Lampe durch einen Isolator ersetzen.'],
      why: 'Der Schalter ist offen und unterbricht den Kreis. Erst wenn er geschlossen ist, kann die Ladung den ganzen Weg durchlaufen.',
      know: 'Ein offener Schalter unterbricht den Stromkreis, ein geschlossener stellt die leitende Verbindung her. Eine Glühlampe leuchtet bei beiden Stromrichtungen, ein Umdrehen der Batterie würde den offenen Kreis nicht schließen.',
      key: `${KEY_SK}:schalterschliessen`,
      svg: circuitSvg(false, 'Lampe'),
    }),
  (rng) =>
    classify(rng, {
      q: 'Prüfe jede Situation: Leuchtet die Lampe oder bleibt sie dunkel?',
      slots: ['Lampe leuchtet', 'Lampe bleibt dunkel'],
      items: [
        'Batterie eingesetzt, Schalter geschlossen, alle Drähte fest verbunden',
        'Alles intakt, aber der Schalter ist offen',
        'Ein Draht liegt nur lose neben der Klemme, ohne sie zu berühren',
        'Alles verbunden und geschlossen, aber die Lampe hat einen gerissenen Glühfaden',
        'Statt der Batterie ist ein intaktes Netzgerät angeschlossen, Schalter geschlossen',
      ],
      correct: [0, 1, 1, 1, 0],
      solution: 'Leuchtet: 1 und 5. Dunkel: 2, 3 und 4.',
      why: 'Die Lampe leuchtet nur, wenn Quelle, Weg und Lampe in Ordnung sind. Ein offener Schalter, ein nicht berührter Anschluss oder ein gerissener Glühfaden unterbrechen den Kreis.',
      know: 'Zum Leuchten braucht die Lampe einen vollständig geschlossenen Weg und eine funktionierende Spannungsquelle. Beides lässt sich bei einer Störung einzeln prüfen.',
      key: `${KEY_SK}:situationen`,
    }),
  (rng) =>
    mc(rng, {
      q: 'Du verbindest nur den Pluspol einer Batterie mit dem Fuß einer Glühlampe. Der zweite Lampenkontakt hängt frei in der Luft. Was geschieht?',
      correct: 'Die Lampe bleibt dunkel, weil der Kreis nicht geschlossen ist.',
      wrong: [
        'Die Lampe leuchtet schwach, weil Strom in sie hineinfließt.',
        'Die Lampe leuchtet hell, denn ein Draht genügt immer.',
        'Die Batterie wird sofort heiß und leer.',
      ],
      why: 'Ein einzelner Draht bildet keinen Rundweg. Ohne Rückweg zum Minuspol kann keine Ladung dauerhaft durch die Lampe fließen.',
      know: 'Eine Glühlampe hat zwei Anschlüsse. Beide müssen mit der Spannungsquelle verbunden sein, damit die Ladung hindurchfließen kann.',
      key: `${KEY_SK}:eindraht`,
    }),
  (rng) =>
    classify(rng, {
      q: 'Sortiere die Bauteile nach ihrer Aufgabe im Stromkreis.',
      slots: ['Spannungsquelle', 'Verbraucher', 'Leitung oder Schalter'],
      items: ['Solarzelle', 'Elektromotor', 'Kupferkabel', 'Fahrraddynamo', 'Kippschalter', 'Heizdraht im Toaster'],
      correct: [0, 1, 2, 0, 2, 1],
      solution: 'Quelle: Solarzelle, Dynamo. Verbraucher: Motor, Heizdraht. Leitung/Schalter: Kabel, Kippschalter.',
      why: 'Solarzelle und Dynamo liefern elektrische Energie. Motor und Heizdraht wandeln sie um. Kabel und Kippschalter gehören zum Stromweg.',
      know: 'Spannungsquellen liefern Energie, Verbraucher setzen sie um, Leitungen und Schalter bestimmen den Weg. Ein Bauteil kann also nur eine dieser Rollen im Kreis übernehmen.',
      key: `${KEY_SK}:bauteile`,
    }),
  () =>
    ms({
      q: 'Welche Bauteile können in einem Stromkreis als Spannungsquelle dienen? (mehrere möglich)',
      correct: ['Taschenlampenbatterie', 'Fahrraddynamo', 'Solarzelle', 'Handyakku'],
      wrong: ['Glühlampe', 'Kippschalter'],
      why: 'Batterie, Dynamo, Solarzelle und Akku liefern elektrische Energie. Lampe und Schalter sind kein Energielieferant, sondern Verbraucher bzw. Teil des Weges.',
      know: 'Eine Spannungsquelle wandelt eine andere Energieform in elektrische Energie um: chemische Energie in der Batterie, Bewegungsenergie im Dynamo, Lichtenergie in der Solarzelle. Der Akku speichert zuvor zugeführte elektrische Energie chemisch.',
      key: `${KEY_SK}:quellen`,
    }),
  (rng) =>
    mc(rng, {
      q: 'Der Lichtschalter ist fünf Meter von der Deckenlampe entfernt, trotzdem leuchtet sie beim Einschalten sofort. Warum?',
      correct: 'Die beweglichen Ladungen im Draht sind schon vorhanden und setzen sich im ganzen Kreis fast gleichzeitig in Bewegung.',
      wrong: [
        'Der Strom muss erst vom Schalter zur Lampe laufen und kommt dabei sehr schnell an.',
        'Das Licht läuft vom Schalter durch das Kabel zur Lampe.',
        'Der Schalter erzeugt den Strom erst in diesem Moment.',
      ],
      why: 'Die Drähte enthalten bereits bewegliche Ladungsteilchen. Beim Schließen des Schalters beginnt die Bewegung im gesamten Kreis fast gleichzeitig, deshalb leuchtet die Lampe ohne spürbare Verzögerung.',
      know: 'Ein Leiter ist wie ein mit Wasser gefülltes Rohr: Wird am einen Ende geschoben, bewegt sich auch das andere Ende fast sofort. Die beweglichen Ladungsteilchen müssen also nicht erst von irgendwoher kommen.',
      key: `${KEY_SK}:sofort`,
    }),
  // Widget: Schaltung bauen (Taschenlampe)
  () =>
    withCircuitMeta(
      circuitBuildTask({
        question: 'Baue eine Taschenlampe: Die Lampe L1 soll sich mit dem Schalter S1 ein- und ausschalten lassen.',
        stock: [...simpleLoopStock('S1', 'L1', 'switch', 'lamp'), { kind: 'lamp', id: 'D1', label: 'L2' }],
        requires: [
          { type: 'closedLoop', through: ['S1', 'L1'] },
          { type: 'switchControls', switch: 'S1', target: 'L1' },
        ],
        reference: simpleLoopReference('S1', 'L1'),
        solution: 'Batterie, Schalter S1 und Lampe L1 bilden mit den Leitungsteilen einen geschlossenen Ring.',
        explanation:
          'Nur in einem geschlossenen Ring aus Batterie, Schalter und Lampe fließt Ladung. Der Schalter liegt im Ring und öffnet oder schließt ihn; die zweite Lampe wird nicht gebraucht.',
        dedupeKey: `${KEY_SK}:bau-taschenlampe`,
      }),
      `${KEY_SK}:bau-taschenlampe`,
      'Ein Stromkreis ist nur geschlossen, wenn die Ladung von einem Pol der Batterie über alle Bauteile zum anderen Pol zurückfinden kann. Bauteile, die nicht im Ring liegen, haben keinen Einfluss auf das Leuchten.',
    ),
  // Widget: Schaltung bauen (Ventilator mit Motor)
  () =>
    withCircuitMeta(
      circuitBuildTask({
        question: 'Ein kleiner Ventilator mit dem Motor M1 soll mit dem Schalter S1 eingeschaltet und wieder ausgeschaltet werden können. Baue den Stromkreis.',
        stock: [...simpleLoopStock('S1', 'M1', 'switch', 'motor'), { kind: 'lamp', id: 'L1', label: 'L1' }],
        requires: [
          { type: 'closedLoop', through: ['S1', 'M1'] },
          { type: 'switchControls', switch: 'S1', target: 'M1' },
        ],
        reference: simpleLoopReference('S1', 'M1'),
        solution: 'Batterie, Schalter S1 und Motor M1 liegen gemeinsam in einem geschlossenen Ring.',
        explanation:
          'Der Motor dreht sich nur, wenn der Ring aus Batterie, Schalter und Motor geschlossen ist. Mit dem Schalter im Ring lässt sich der Weg jederzeit unterbrechen; die Lampe bleibt ungenutzt im Vorrat.',
        dedupeKey: `${KEY_SK}:bau-ventilator`,
      }),
      `${KEY_SK}:bau-ventilator`,
      'Auch ein Elektromotor arbeitet nur in einem geschlossenen Stromkreis. Welcher Verbraucher im Kreis liegt, ändert nichts am Aufbau, sondern nur an der Wirkung: Der Motor liefert Bewegung statt Licht.',
    ),
  // Widget: Schaltung bauen (Klingel mit Taster)
  () =>
    withCircuitMeta(
      circuitBuildTask({
        question: 'Eine Türklingel mit dem Summer Z1 soll nur so lange ertönen, wie der Taster T1 gedrückt wird. Baue den Stromkreis.',
        stock: [...simpleLoopStock('T1', 'Z1', 'button', 'buzzer'), { kind: 'motor', id: 'M1', label: 'M1' }],
        requires: [
          { type: 'closedLoop', through: ['T1', 'Z1'] },
          { type: 'switchControls', switch: 'T1', target: 'Z1' },
        ],
        reference: simpleLoopReference('T1', 'Z1'),
        solution: 'Batterie, Taster T1 und Summer Z1 liegen in einem geschlossenen Ring.',
        explanation:
          'Der Taster schließt den Ring nur, solange er gedrückt wird. Dann fließt Ladung durch den Summer und er ertönt; beim Loslassen ist der Ring wieder offen. Der Motor wird nicht gebraucht.',
        dedupeKey: `${KEY_SK}:bau-klingel`,
      }),
      `${KEY_SK}:bau-klingel`,
      'Ein Taster ist ein Schalter, der nur während des Drückens leitet. Im Stromkreis wirkt er wie jeder andere Schalter: Er öffnet oder schließt den Weg für die Ladung.',
    ),
)

// ─── 2. Leiter und Nichtleiter (Ergänzung) ───────────────────────────────────
// Parent: Einzelstoffe einordnen (Leiter/Nichtleiter), Multi-Select typischer Leiter.
// Neu: Alltagsgegenstände und Flüssigkeiten sortieren, Prüfkreis, Kabelaufbau, Isolatoren am Mast,
// Materialverwendung, Vergleich der Leitfähigkeit, Wasser, Reihenfolge.

const KEY_LE = 'ph:k6:lb4n:leiter'

const leiterNeu: Topic['generate'] = bank(
  (rng) =>
    classify(rng, {
      q: 'Sortiere diese Gegenstände aus dem Haushalt: Leiter oder Nichtleiter?',
      slots: ['Leiter', 'Nichtleiter'],
      items: [
        'Klinge eines Schraubenziehers',
        'Griff eines Schraubenziehers aus Kunststoff',
        'Aluminiumtopf',
        'Keramikfliese',
        'Bleistiftmine',
        'Wollsocke',
      ],
      correct: [0, 1, 0, 1, 0, 1],
      solution: 'Leiter: Klinge, Aluminiumtopf, Bleistiftmine. Nichtleiter: Griff, Fliese, Socke.',
      why: 'Metalle und Graphit leiten den Strom. Kunststoff, Keramik und trockene Wolle sind Isolatoren.',
      know: 'Leiter besitzen frei bewegliche Ladungsteilchen, Nichtleiter nicht. Ob ein Gegenstand leitet, hängt allein vom Stoff ab, aus dem er besteht, und nicht von seiner Form oder Größe.',
      key: `${KEY_LE}:haushalt`,
    }),
  (rng) =>
    classify(rng, {
      q: 'Welche dieser Flüssigkeiten und Gase leiten den Strom, welche nicht?',
      slots: ['Leiter', 'Nichtleiter'],
      items: ['Salzwasser', 'Destilliertes Wasser', 'Speiseöl', 'Zitronensaft', 'Trockene Luft', 'Leitungswasser'],
      correct: [0, 1, 1, 0, 1, 0],
      solution: 'Leiter: Salzwasser, Zitronensaft, Leitungswasser. Nichtleiter: destilliertes Wasser, Speiseöl, trockene Luft.',
      why: 'Wasser mit gelösten Stoffen wie Salz oder Säure leitet. Reines Wasser, Öl und trockene Luft enthalten kaum bewegliche Ladungsteilchen.',
      know: 'Auch Flüssigkeiten können den Strom leiten, wenn darin bewegliche geladene Teilchen vorhanden sind. Ob das der Fall ist, hängt davon ab, was in der Flüssigkeit gelöst ist.',
      key: `${KEY_LE}:fluessigkeiten`,
    }),
  (rng) =>
    mc(rng, {
      q: 'Du prüfst einen unbekannten Stoff mit Batterie, Lampe und zwei Prüfspitzen. Die Lampe leuchtet, sobald du den Stoff zwischen die Spitzen klemmst. Was schließt du daraus?',
      correct: 'Der Stoff leitet den Strom, er ist ein Leiter.',
      wrong: [
        'Der Stoff ist ein Isolator.',
        'Der Stoff erzeugt selbst Strom.',
        'Die Batterie ist dadurch leer geworden.',
      ],
      why: 'Die Lampe leuchtet nur, wenn der Kreis geschlossen ist. Das gelingt hier nur, weil der Stoff zwischen den Spitzen die Verbindung herstellt.',
      know: 'Ein Prüfkreis zeigt an, ob ein Stoff leitet: Er schließt den Kreis nur, wenn er ein Leiter ist. Bleibt die Lampe dunkel, ist der Stoff ein Nichtleiter.',
      key: `${KEY_LE}:pruefkreis`,
    }),
  (rng) =>
    mc(rng, {
      q: 'Im Prüfkreis hängen eine Büroklammer, ein Radiergummi und eine zweite Büroklammer zwischen den Prüfspitzen aneinander. Was zeigt die Lampe?',
      correct: 'Sie bleibt dunkel, weil der Radiergummi den Kreis unterbricht.',
      wrong: [
        'Sie leuchtet, weil zwei Büroklammern genügen.',
        'Sie leuchtet schwach, weil der Radiergummi ein wenig leitet.',
        'Sie leuchtet, wenn man die Büroklammern fester an den Radiergummi drückt.',
      ],
      why: 'Die Kette ist nur so gut leitend wie ihr schlechtestes Glied. Der Radiergummi als Nichtleiter trennt die beiden Büroklammern elektrisch.',
      know: 'Ein einziges isolierendes Stück genügt, um einen Kreis zu unterbrechen. Man sieht daran, warum Isolatoren Leitungen gezielt trennen können.',
      key: `${KEY_LE}:kette`,
    }),
  (rng) =>
    mc(rng, {
      q: 'Ein Netzkabel besteht innen aus Kupferadern und außen aus Kunststoff. Welche Aufgabe hat der Kunststoffmantel?',
      correct: 'Er isoliert und verhindert Berührung und Kontakt zwischen den Adern.',
      wrong: [
        'Er leitet den Strom zusätzlich zum Kupfer.',
        'Er erzeugt die Spannung im Kabel.',
        'Er macht das Kabel leitfähiger.',
      ],
      why: 'Die Kupferadern leiten den Strom, der Kunststoff umhüllt sie und schützt vor Berührung. Außerdem verhindert er, dass sich zwei Adern berühren und einen Kurzschluss verursachen.',
      know: 'Ein Kabel besteht aus mehreren Schichten mit verschiedenen Aufgaben. Es muss den Strom führen und zugleich Menschen und Umgebung vor ihm schützen.',
      key: `${KEY_LE}:kabel`,
    }),
  (rng) =>
    mc(rng, {
      q: 'Hochspannungsleitungen hängen an Mastenisolatoren aus Porzellan oder Glas. Wozu sind diese Isolatoren da?',
      correct: 'Sie verhindern, dass der Strom über den Mast in den Boden abfließt.',
      wrong: [
        'Sie erhöhen die Spannung in der Leitung.',
        'Sie leiten den Strom besser als die Drähte.',
        'Sie schützen nur vor Regen, elektrisch haben sie keine Aufgabe.',
      ],
      why: 'Die Masten stehen im Boden und sind selbst leitend. Die Isolatoren aus Porzellan oder Glas trennen die Leitung vom Mast, damit die Energie nicht verloren geht.',
      know: 'Porzellan und Glas sind sehr gute Isolatoren und halten auch Regen und Frost stand. Bei Hochspannungsleitungen führt schon ein kleiner leitender Umweg zu großen Energieverlusten.',
      key: `${KEY_LE}:mast`,
    }),
  (rng) =>
    pairs(rng, {
      q: 'Wofür wird der Werkstoff in der Elektrotechnik besonders eingesetzt?',
      terms: ['Kupfer', 'PVC-Kunststoff', 'Porzellan', 'Wolfram'],
      meanings: [
        'Adern von Elektrokabeln',
        'Mantel um die Adern von Kabeln',
        'Isolatoren an Hochspannungsmasten',
        'Glühfaden in Glühlampen',
      ],
      distractor: 'Dichtung in Wasserhähnen',
      solution: 'Kupfer: Adern; PVC: Mantel; Porzellan: Mastisolator; Wolfram: Glühfaden',
      why: 'Kupfer leitet sehr gut, PVC und Porzellan isolieren. Wolfram leitet, hält aber extrem hohe Temperaturen aus, ohne zu schmelzen, und eignet sich daher als Glühfaden.',
      know: 'Die Wahl des Werkstoffs hängt davon ab, ob geleitet oder isoliert werden soll. Manche Werkstoffe müssen außerdem sehr hohe Temperaturen aushalten, ohne zu schmelzen.',
      key: `${KEY_LE}:werkstoffe`,
    }),
  () =>
    ms({
      q: 'Welche Aussagen über Leiter und Nichtleiter stimmen? (mehrere möglich)',
      correct: [
        'Auch Flüssigkeiten können den Strom leiten.',
        'Nichtleiter nennt man auch Isolatoren.',
        'Eine sichere Anlage braucht Leiter und Isolatoren zusammen.',
      ],
      wrong: ['Nur feste Stoffe können Strom leiten.', 'Glas ist ein sehr guter Leiter.'],
      why: 'Salzlösungen leiten ebenfalls, und Nichtleiter heißen Isolatoren. Erst das Zusammenspiel von Leitern und Isolatoren macht Geräte sicher.',
      know: 'Leiter führen den Strom, Isolatoren begrenzen ihn auf den gewünschten Weg. Ob ein Stoff leitet, hängt davon ab, ob er bewegliche Ladungsteilchen enthält.',
      key: `${KEY_LE}:aussagen`,
    }),
  (rng) =>
    mc(rng, {
      q: 'Kupfer und Eisen sind beide Leiter. Warum bestehen Stromkabel trotzdem fast immer aus Kupfer?',
      correct: 'Kupfer leitet den Strom deutlich besser als Eisen.',
      wrong: [
        'Eisen ist ein Nichtleiter.',
        'Kupfer rostet immer sofort.',
        'Kupfer ist ein Isolator mit besonders guter Oberfläche.',
      ],
      why: 'Beide Metalle leiten, aber Kupfer leitet den Strom deutlich besser als Eisen. Mit Kupferdraht geht weniger Energie in den Leitungen verloren.',
      know: 'Leiter leiten unterschiedlich gut, auch wenn sie alle zu den Leitern zählen. Je besser ein Metall leitet, desto weniger Energie geht in der Leitung verloren.',
      key: `${KEY_LE}:kupfereisen`,
    }),
  (rng) =>
    dragDropSortTask({
      question: 'Ordne die Metalle nach ihrer elektrischen Leitfähigkeit: das am besten leitende zuerst.',
      items: [
        { label: 'Silber', value: 0 },
        { label: 'Kupfer', value: 1 },
        { label: 'Aluminium', value: 2 },
        { label: 'Eisen', value: 3 },
      ],
      correctOrder: [0, 1, 2, 3],
      solution: 'Silber, Kupfer, Aluminium, Eisen',
      explanation: 'Silber leitet am besten, es folgen Kupfer und Aluminium. Eisen leitet von diesen Metallen am schlechtesten.',
      fachwissen: fw('Metalle leiten den Strom unterschiedlich gut, auch wenn sie alle zu den Leitern zählen. Für Kabel wählt man ein Metall, das sehr gut leitet und zugleich bezahlbar ist.'),
      dedupeKey: `${KEY_LE}:rangfolge`,
      rng,
    }),
  (rng) =>
    mc(rng, {
      q: 'Warum leitet Leitungswasser den Strom, destilliertes Wasser aber kaum?',
      correct: 'Im Leitungswasser sind Salze gelöst, die bewegliche geladene Teilchen liefern.',
      wrong: [
        'Leitungswasser ist kälter als destilliertes Wasser.',
        'Im Leitungswasser schwimmen winzige Metallspäne.',
        'Destilliertes Wasser ist zähflüssiger und bremst die Ladung.',
      ],
      why: 'Gelöste Stoffe bilden geladene Teilchen, die im Wasser wandern und so den Strom tragen. Im reinen Wasser fehlen sie fast völlig.',
      know: 'Der Strom in Flüssigkeiten wird nicht in Drähten geführt, sondern von beweglichen geladenen Teilchen in der Flüssigkeit selbst. Wie viele davon vorhanden sind, bestimmt, wie gut die Flüssigkeit leitet.',
      key: `${KEY_LE}:wasser`,
    }),
  (rng) =>
    mc(rng, {
      q: 'In einem Stromkreis ersetzt du ein Stück Kupferdraht durch eine Bleistiftmine. Die Lampe leuchtet nun schwächer. Warum?',
      correct: 'Graphit leitet schlechter als Kupfer und bremst den Strom stärker.',
      wrong: [
        'Graphit ist ein Isolator und lässt gar keinen Strom durch.',
        'Die Mine erzeugt zusätzlichen Strom in der Gegenrichtung.',
        'Graphit leitet besser als Kupfer, deshalb wird die Lampe überlastet.',
      ],
      why: 'Graphit leitet, aber wesentlich schlechter als ein Metall. Der Strom wird dadurch kleiner und die Lampe leuchtet schwächer.',
      know: 'Graphit besteht aus Kohlenstoff und ist ein Nichtmetall, das trotzdem den Strom leitet. Wie gut ein Stoff leitet, entscheidet darüber, wie stark er den Strom im Kreis bremst.',
      key: `${KEY_LE}:graphit`,
    }),
)

// ─── 3. Schaltsymbole (Ergänzung) ────────────────────────────────────────────
// Parent: Symbol benennen, Multi-Select zu Normung/Messgeräten.
// Neu: Schaltbilder lesen (zeigt der Kreis Strom?), Sinn der Symbole, Geräte-Symbol-Zuordnung,
// Verbraucher zählen, Pluspol im Batteriesymbol, Zeichenänderungen und ihre Wirkung.

const KEY_SY = 'ph:k6:lb4n:symbole'

const symboleNeu: Topic['generate'] = bank(
  (rng) =>
    mc(rng, {
      q: 'Die abgebildeten Bauteile werden mit Drähten zu einem Ring verbunden. Wie verhält sich die Lampe?',
      correct: 'Sie leuchtet, weil der Kreis geschlossen ist.',
      wrong: ['Sie bleibt dunkel.', 'Sie leuchtet nur schwach.', 'Der Schalter wird heiß.'],
      why: 'Das Schaltzeichen des Schalters zeigt eine durchgehende Verbindung. Damit ist der Ring aus Batterie, Schalter und Lampe geschlossen und die Lampe leuchtet.',
      know: 'Im Schaltbild erkennt man den Zustand eines Schalters an seinem Zeichen. So lässt sich ohne Aufbau vorhersagen, ob ein Verbraucher arbeitet.',
      key: `${KEY_SY}:ring-zu`,
      svg: circuitSymbolsRowSvg(['battery', 'switchClosed', 'lamp']),
    }),
  (rng) =>
    mc(rng, {
      q: 'Du verbindest die drei gezeichneten Bauteile mit Drähten zu einem Ring. Was zeigt die Lampe?',
      correct: 'Sie bleibt dunkel, weil der Schalter den Kreis unterbricht.',
      wrong: ['Sie leuchtet hell.', 'Sie leuchtet erst nach einer Minute.', 'Die Batterie wirkt dann als Schalter.'],
      why: 'Das Schaltzeichen zeigt einen aufgeklappten Hebel, die Kontakte berühren sich nicht. Der Kreis ist offen und die Lampe bleibt aus.',
      know: 'Ein Schalter kann im Schaltbild offen oder geschlossen gezeichnet sein. Ob ein Verbraucher arbeitet, erkennt man daran schon vor dem Aufbau.',
      key: `${KEY_SY}:ring-auf`,
      svg: circuitSymbolsRowSvg(['battery', 'switchOpen', 'lamp']),
    }),
  (rng) =>
    mc(rng, {
      q: 'Warum zeichnet man Stromkreise mit Schaltzeichen statt die Bauteile naturgetreu abzubilden?',
      correct: 'Schaltzeichen sind einheitlich, schnell zu zeichnen und überall verständlich.',
      wrong: [
        'Weil Fotos von Bauteilen verboten sind.',
        'Weil Schaltzeichen den Strom im Kreis erhöhen.',
        'Weil man mit Schaltzeichen keine Drähte braucht.',
      ],
      why: 'Genormte Zeichen sind unabhängig von Größe und Form der Bauteile. Jeder, der sie kennt, kann den Plan lesen.',
      know: 'Ein Schaltplan zeigt, welche Bauteile vorhanden sind und wie sie verbunden werden, nicht wie sie aussehen. Durch die Norm sind Schaltpläne international lesbar.',
      key: `${KEY_SY}:warum`,
    }),
  (rng) => {
    const closedLeft = rng() < 0.5
    const side = closedLeft ? 'linken' : 'rechten'
    return mc(rng, {
      q: 'Bei welchem der beiden abgebildeten Schaltzeichen kann Strom fließen?',
      correct: `Beim ${side} Schaltzeichen.`,
      wrong: [`Beim ${closedLeft ? 'rechten' : 'linken'} Schaltzeichen.`, 'Bei beiden.', 'Bei keinem.'],
      why: 'Beim geschlossenen Schalter ist die Schaltlinie durchgehend, beim offenen ist sie abgewinkelt und unterbrochen.',
      know: 'Ein geschlossener Schalter verbindet seine beiden Kontakte leitend. Bei einem offenen Schalter ist die Verbindung unterbrochen.',
      key: `${KEY_SY}:strom-fliesst`,
      svg: circuitSymbolsRowSvg(closedLeft ? ['switchClosed', 'switchOpen'] : ['switchOpen', 'switchClosed']),
    })
  },
  () =>
    valueTask({
      question: 'Vier Schaltzeichen sind abgebildet. Wie viele davon stehen für Verbraucher?',
      answerKind: 'integer',
      value: 2,
      solution: '2 Verbraucher (Lampe und Motor)',
      explanation: 'Lampe und Motor wandeln elektrische Energie um und sind Verbraucher. Batterie (Quelle) und Schalter (Teil des Weges) sind keine Verbraucher.',
      fachwissen: fw('Verbraucher wandeln elektrische Energie in eine andere Energieform um. Spannungsquelle und Schalter gehören zu den Bauteilen, die Energie liefern oder den Weg steuern.'),
      visualContent: circuitSymbolsRowSvg(['battery', 'lamp', 'switchClosed', 'motor']),
      dedupeKey: `${KEY_SY}:zaehlen`,
    }),
  (rng) =>
    mc(rng, {
      q: 'In einem Schaltplan steht das abgebildete Zeichen. Welche Energieumwandlung geschieht in diesem Bauteil?',
      correct: 'Elektrische Energie wird in Bewegungsenergie umgewandelt.',
      wrong: [
        'Elektrische Energie wird in Licht umgewandelt.',
        'Elektrische Energie wird in Schall umgewandelt.',
        'Chemische Energie wird in elektrische Energie umgewandelt.',
      ],
      why: 'Ein Kreis mit dem Buchstaben M ist das Schaltzeichen für einen Elektromotor. Er setzt elektrische Energie in Bewegung um, zum Beispiel beim Ventilator.',
      know: 'Jedes Schaltzeichen steht für ein Bauteil mit einer bestimmten Aufgabe im Stromkreis. Verbraucher unterscheiden sich darin, in welche Energieform sie die elektrische Energie umwandeln.',
      key: `${KEY_SY}:motor-energie`,
      svg: circuitSymbolSvg('motor'),
    }),
  (rng) =>
    mc(rng, {
      q: 'Das abgebildete Bauteil ist in einem Schaltplan als Verbraucher eingezeichnet. Was bemerkst du, sobald Strom durch dieses Bauteil fließt?',
      correct: 'Es entsteht ein Ton.',
      wrong: ['Es dreht sich etwas.', 'Es entsteht helles Licht.', 'Es wird glühend heiß.'],
      why: 'Das abgebildete Zeichen steht für einen Summer. Er setzt elektrische Energie in Schall um, zum Beispiel bei einer Türklingel.',
      know: 'Jedes Schaltzeichen steht für ein Bauteil mit einer bestimmten Aufgabe im Stromkreis. Verbraucher unterscheiden sich darin, in welche Energieform sie die elektrische Energie umwandeln.',
      key: `${KEY_SY}:summer-energie`,
      svg: circuitSymbolSvg('buzzer'),
    }),
  (rng) =>
    mc(rng, {
      q: 'Welches Bauteil ist im abgebildeten Schaltbild als Verbraucher eingezeichnet?',
      correct: 'Ein Summer.',
      wrong: ['Eine Glühlampe.', 'Ein Elektromotor.', 'Ein Widerstand.'],
      why: 'Das Trapezzeichen im Bild ist der Summer. Batterie und Schalter sind keine Verbraucher.',
      know: 'Im Schaltbild erkennt man Verbraucher an ihren Zeichen. Der Summer wird als Trapez gezeichnet, die Lampe als Kreis mit Kreuz und der Motor als Kreis mit M.',
      key: `${KEY_SY}:summer-kreis`,
      svg: circuitSvg(false, 'Summer'),
    }),
  () =>
    ms({
      q: 'Vier Schaltzeichen sind abgebildet. Welche davon stehen für Bauteile, die elektrische Energie umwandeln (Verbraucher)? (mehrere möglich)',
      correct: ['Widerstand', 'Motor', 'Summer'],
      wrong: ['Batterie', 'Schalter (offen)'],
      why: 'Widerstand, Motor und Summer wandeln elektrische Energie um. Die Batterie liefert sie, der Schalter öffnet oder schließt den Weg.',
      know: 'Ein Widerstand setzt elektrische Energie in Wärme um, ein Motor in Bewegung, ein Summer in Schall. Die Batterie ist eine Spannungsquelle, der Schalter ein Schaltelement.',
      key: `${KEY_SY}:verbraucher-auswahl`,
      svg: circuitSymbolsRowSvg(['battery', 'resistor', 'motor', 'buzzer']),
      instr: 'Tippe alle Verbraucher:',
    }),
  (rng) =>
    mc(rng, {
      q: 'Im Zeichen einer Batterie sind zwei Striche unterschiedlicher Länge gezeichnet. Wofür steht der lange Strich?',
      correct: 'Für den Pluspol.',
      wrong: ['Für den Minuspol.', 'Für den Schalter.', 'Für den Verbraucher.'],
      why: 'Im Schaltzeichen der Spannungsquelle bedeutet der lange dünne Strich den Pluspol, der kurze dicke Strich den Minuspol.',
      know: 'Die unterschiedlichen Strichlängen im Batteriesymbol geben die Polung an. Der lange Strich ist der Pluspol und der kurze der Minuspol.',
      key: `${KEY_SY}:pluspol`,
    }),
  (rng) =>
    cause(rng, {
      q: 'Du änderst etwas im Schaltplan einer Taschenlampe. Ordne jeder Änderung die Wirkung im Gerät zu.',
      left: [
        'Der Schalter wird offen gezeichnet.',
        'Der Schalter wird geschlossen gezeichnet.',
        'Das Batteriesymbol wird weggelassen.',
        'Die Lampe wird durch einen Motor ersetzt.',
      ],
      right: [
        'Der Kreis ist unterbrochen: nichts passiert.',
        'Der Kreis ist geschlossen: der Strom kann fließen.',
        'Die Energiequelle fehlt: auch bei geschlossenem Schalter bleibt alles aus.',
        'Statt Licht gibt es Bewegung.',
      ],
      solution: 'Offen: unterbrochen; geschlossen: Strom fließt; Batterie weg: keine Quelle; Motor: Bewegung',
      why: 'Der Schalterzustand entscheidet über den Weg, die Batterie liefert die Energie und der Verbraucher bestimmt die Wirkung.',
      know: 'Aus dem Schaltplan lässt sich ablesen, was ein Gerät kann. Schon kleine Änderungen an den Zeichen verändern, ob und wie der Strom fließt.',
      key: `${KEY_SY}:aenderungen`,
      leftTitle: 'Änderung',
      rightTitle: 'Wirkung',
    }),
  () =>
    ms({
      q: 'Was darf man in einem Schaltplan weglassen oder verändern, ohne dass sich die Bedeutung ändert? (mehrere möglich)',
      correct: [
        'wie lang die gezeichneten Leitungen sind',
        'welche Farbe die Kabel in Wirklichkeit haben',
        'ob die Bauteile eher links oder rechts auf dem Blatt stehen',
      ],
      wrong: ['welche Bauteile vorhanden sind', 'wie die Bauteile verbunden sind'],
      why: 'Wichtig sind nur die Bauteile und ihre Verbindungen. Länge, Farbe und Lage auf dem Blatt ändern das Schaltverhalten nicht.',
      know: 'Ein Schaltplan stellt die Verbindungen dar, nicht den realen Aufbau. Es zählt allein, welche Bauteile auf welche Weise verbunden sind.',
      key: `${KEY_SY}:weglassen`,
      instr: 'Tippe alles, was keinen Einfluss auf die Schaltung hat:',
    }),
)

// ─── 4. Elektrischer Widerstand (Ergänzung, qualitativ) ──────────────────────
// Parent: I = U/R, Formelwahl, Einheit, ohmsches Verhalten.
// Neu: Länge/Dicke/Material, Regelwiderstand, Heizdraht, Vergleich zweier Lampen,
// Wasserrohr-Analogie, Verlängerungskabel, Zuordnung der Widerstandsarten, Reihenfolge nach Dicke.
// Alles qualitativ (je länger/dünner, desto größer); keine Rechnung und keine Vorsätze wie kΩ.

const KEY_WI = 'ph:k6:lb4n:widerstand'

const widerstandNeu: Topic['generate'] = bank(
  (rng) =>
    mc(rng, {
      q: 'Zwei gleich dicke Kupferdrähte, einer 1 m und einer 10 m lang, hängen nacheinander an derselben Batterie. Welcher Draht hat den größeren Widerstand?',
      correct: 'Der 10 m lange Draht.',
      wrong: ['Der 1 m lange Draht.', 'Beide gleich, weil das Material gleich ist.', 'Das lässt sich nicht sagen.'],
      why: 'Je länger der Draht ist, desto größer ist sein Widerstand. Der Strom muss einen weiteren Weg durch das Metall zurücklegen.',
      know: 'Der Widerstand eines Drahtes hängt von seinen Maßen und seinem Material ab. Um Drähte sinnvoll zu vergleichen, verändert man immer nur eine Eigenschaft und hält die anderen gleich.',
      key: `${KEY_WI}:laenge`,
    }),
  (rng) =>
    mc(rng, {
      q: 'Zwei Drähte aus demselben Metall sind gleich lang, der eine ist dick, der andere dünn. Welcher hat den kleineren Widerstand?',
      correct: 'Der dicke Draht.',
      wrong: ['Der dünne Draht.', 'Beide gleich.', 'Der mit der helleren Isolierung.'],
      why: 'Ein dicker Draht bietet den Ladungen mehr Platz zum Durchfließen. Sein Widerstand ist deshalb kleiner.',
      know: 'Der Widerstand eines Drahtes hängt unter anderem von seiner Dicke ab. Für große und für kleine Ströme verwendet man deshalb unterschiedlich dicke Leitungen.',
      key: `${KEY_WI}:dicke`,
    }),
  (rng) =>
    mc(rng, {
      q: 'Ein Kupferdraht und ein Eisendraht haben gleiche Länge und gleiche Dicke. Welcher hat den größeren Widerstand?',
      correct: 'Der Eisendraht.',
      wrong: ['Der Kupferdraht.', 'Beide gleich.', 'Keiner, Metalle haben keinen Widerstand.'],
      why: 'Eisen leitet den Strom schlechter als Kupfer. Damit ist sein Widerstand bei gleichen Maßen größer.',
      know: 'Der Widerstand hängt auch vom Material ab. Je besser ein Stoff den Strom leitet, desto weniger setzt er dem Strom entgegen.',
      key: `${KEY_WI}:material`,
    }),
  (rng) =>
    mc(rng, {
      q: 'Bei einem Schiebewiderstand verschiebst du den Schleifer so, dass der Strom durch mehr Drahtwindungen fließen muss. Wie verändert sich die Helligkeit der Lampe im Kreis?',
      correct: 'Die Lampe wird dunkler, weil der Widerstand größer und der Strom kleiner wird.',
      wrong: [
        'Die Lampe wird heller, weil mehr Draht mehr Strom liefert.',
        'Die Helligkeit ändert sich nicht.',
        'Die Lampe erlischt immer sofort.',
      ],
      why: 'Mehr Windungen bedeuten einen längeren Draht und damit einen größeren Widerstand. Bei gleicher Spannung fließt weniger Strom und die Lampe leuchtet schwächer.',
      know: 'Ein Schiebe- oder Drehwiderstand lässt sich stufenlos verstellen. Auf diese Weise regelt man Helligkeit, Lautstärke oder Drehzahl.',
      key: `${KEY_WI}:schiebe`,
    }),
  (rng) =>
    mc(rng, {
      q: 'Im Toaster glüht ein dünner Draht, die dicke Kupferzuleitung bleibt kalt. Warum?',
      correct: 'Der dünne Heizdraht hat einen großen Widerstand und setzt viel Energie in Wärme um.',
      wrong: [
        'Kupfer kann nicht warm werden.',
        'Der Heizdraht bekommt mehr Strom als die Zuleitung.',
        'Die Zuleitung ist ein Nichtleiter.',
      ],
      why: 'Durch beide Teile fließt derselbe Strom. Im dünnen Heizdraht mit großem Widerstand wird dabei viel elektrische Energie in Wärme umgesetzt, in der dicken Zuleitung kaum.',
      know: 'Fließt Strom durch einen Widerstand, wird elektrische Energie in Wärme umgewandelt. Heizgeräte nutzen das gezielt, Zuleitungen sollen dagegen möglichst kalt bleiben.',
      key: `${KEY_WI}:toaster`,
    }),
  (rng) =>
    classify(rng, {
      q: 'Wie ändert sich der Widerstand eines Drahtes, wenn man am Draht etwas ändert?',
      slots: ['Widerstand wird größer', 'Widerstand wird kleiner'],
      items: [
        'Der Draht wird doppelt so lang.',
        'Der Draht wird dicker.',
        'Der Draht wird nur halb so lang.',
        'Der Draht wird dünner.',
      ],
      correct: [0, 1, 1, 0],
      solution: 'Länger: größer. Dicker: kleiner. Kürzer: kleiner. Dünner: größer.',
      why: 'Der Widerstand wächst mit der Länge und sinkt mit dem Querschnitt. Ein langer, dünner Draht hat also einen größeren Widerstand als ein kurzer, dicker.',
      know: 'Bei gleichem Material hängt der Widerstand eines Drahtes von seiner Länge und seinem Querschnitt ab. Man untersucht das, indem man immer nur eine dieser Größen verändert.',
      key: `${KEY_WI}:aenderungen`,
    }),
  (rng) =>
    mc(rng, {
      q: 'Ein sehr langes, dünnes Verlängerungskabel wird warm, wenn man einen Heizlüfter daran betreibt. Wie lässt sich das erklären?',
      correct: 'Der lange, dünne Draht hat einen größeren Widerstand, deshalb entsteht in ihm mehr Wärme.',
      wrong: [
        'Kupfer wird immer warm, sobald Strom fließt.',
        'Der Heizlüfter überträgt seine Wärme über die Steckdose auf das Kabel.',
        'Je dünner ein Draht ist, desto kleiner ist sein Widerstand.',
      ],
      why: 'Ein langer, dünner Draht hat einen größeren Widerstand als ein kurzer, dicker. Fließt ein großer Strom hindurch, setzt der Widerstand viel elektrische Energie in Wärme um und das Kabel erwärmt sich.',
      know: 'Fließt Strom durch einen Widerstand, wird ein Teil der elektrischen Energie in Wärme umgewandelt. Länge und Dicke eines Drahtes beeinflussen seinen Widerstand.',
      key: `${KEY_WI}:verlaengerungskabel`,
    }),
  (rng) =>
    mc(rng, {
      q: 'Zwei gleiche Lampen hängen nacheinander an derselben Batterie. Vor Lampe A liegt ein Widerstand von 10 Ω, vor Lampe B einer von 20 Ω. Welche Lampe leuchtet heller?',
      correct: 'Lampe A, weil durch sie mehr Strom fließt.',
      wrong: [
        'Lampe B, weil ein größerer Widerstand mehr Energie liefert.',
        'Beide gleich hell.',
        'Keine Lampe leuchtet.',
      ],
      why: 'Der kleinere Widerstand lässt bei gleicher Spannung mehr Strom durch. Mit mehr Strom leuchtet Lampe A heller.',
      know: 'Ein Widerstand im Kreis begrenzt den Strom. Wie stark er das tut, hängt von seinem Wert ab, der in der Einheit Ohm angegeben wird.',
      key: `${KEY_WI}:vergleich`,
    }),
  () =>
    ms({
      q: 'Wovon hängt der Widerstand eines Drahtes ab? (mehrere möglich)',
      correct: ['von der Länge des Drahtes', 'vom Querschnitt (Dicke) des Drahtes', 'vom Material des Drahtes'],
      wrong: ['von der Farbe der Isolierung', 'vom Ort, an dem der Draht liegt (Küche oder Keller)'],
      why: 'Länge, Querschnitt und Material bestimmen den Widerstand. Farbe und Aufenthaltsort des Drahtes spielen dafür keine Rolle.',
      know: 'Der Widerstand ist eine Eigenschaft des Drahtes selbst und hängt nicht davon ab, wo der Draht verlegt ist. Auch die Temperatur beeinflusst ihn etwas, bei Metallen steigt er mit der Wärme.',
      key: `${KEY_WI}:abhaengig`,
    }),
  (rng) =>
    mc(rng, {
      q: 'Ein enges Rohr bremst den Wasserstrom in einer Wasserleitung. Was entspricht dem im elektrischen Stromkreis?',
      correct: 'Ein Draht oder Bauteil mit großem Widerstand, der den Strom bremst.',
      wrong: [
        'Ein Draht mit sehr kleinem Widerstand.',
        'Die Batterie selbst.',
        'Ein geschlossener Schalter.',
      ],
      why: 'Wie das enge Rohr das Wasser, so bremst ein großer Widerstand die Ladung. Je größer er ist, desto kleiner ist die Stromstärke.',
      know: 'Das Wasserbild hilft beim Verstehen: Die Pumpe entspricht der Batterie und das Rohr dem Draht. Wie viel Wasser pro Sekunde fließt, entspricht der Stärke des Stroms im Stromkreis.',
      key: `${KEY_WI}:wasser`,
    }),
  (rng) =>
    pairs(rng, {
      q: 'Ordne jedem Bauteil seine Eigenschaft zu.',
      terms: ['Festwiderstand', 'Schiebewiderstand', 'Kupferleitung', 'Heizdraht'],
      meanings: [
        'hat einen festen Wert, zum Beispiel 100 Ω',
        'lässt sich stufenlos verstellen, zum Beispiel beim Dimmer',
        'soll möglichst kleinen Widerstand haben',
        'hat großen Widerstand und erzeugt dadurch Wärme',
      ],
      distractor: 'speichert elektrische Energie für später',
      solution: 'Festwiderstand: fester Wert; Schiebewiderstand: verstellbar; Leitung: klein; Heizdraht: groß',
      why: 'Leitungen sollen den Strom möglichst wenig bremsen, Heizdrähte sollen ihn dagegen stark bremsen. Fest- und Schiebewiderstand unterscheiden sich darin, ob der Wert veränderbar ist.',
      know: 'Man verwendet Widerstände, um den Strom gezielt zu begrenzen oder zu regeln. Regelbare Widerstände finden sich zum Beispiel in Dimmern und Lautstärkereglern.',
      key: `${KEY_WI}:arten`,
    }),
  (rng) =>
    dragDropSortTask({
      question: 'Vier Kupferdrähte sind gleich lang, haben aber verschiedene Durchmesser. Ordne nach dem Widerstand: der kleinste zuerst.',
      items: [
        { label: 'Durchmesser 1,0 mm', value: 0 },
        { label: 'Durchmesser 0,7 mm', value: 1 },
        { label: 'Durchmesser 0,5 mm', value: 2 },
        { label: 'Durchmesser 0,2 mm', value: 3 },
      ],
      correctOrder: [0, 1, 2, 3],
      solution: '1,0 mm, 0,7 mm, 0,5 mm, 0,2 mm',
      explanation: 'Je dicker der Draht, desto kleiner sein Widerstand. Der dickste Draht steht deshalb am Anfang, der dünnste am Ende.',
      fachwissen: fw('Von der Dicke eines Drahtes hängt ab, wie leicht der Strom hindurchfließen kann. Zum fairen Vergleich müssen Länge und Material der Drähte gleich sein.'),
      dedupeKey: `${KEY_WI}:dicke-rangfolge`,
      rng,
    }),
)

// ─── 5. Reihe und Parallel, einfach (Ergänzung) ──────────────────────────────
// Parent: Schaltbild beschreiben, Ausfall einer Lampe, Erkennungsmerkmal Zweige, Sortierung.
// Neu: Lichterkette, Haushalt, Helligkeit, Zellen in Reihe, Schalter im Zweig, Schaltungen bauen,
// Stromwege zählen, Alltagszuordnung, Wenn-dann-Zuordnung.

const KEY_RP = 'ph:k6:lb4n:reiheparallel'

const reiheparallelNeu: Topic['generate'] = bank(
  (rng) =>
    mc(rng, {
      q: 'Bei einer alten Lichterkette gehen alle Lämpchen aus, sobald ein einziges herausgeschraubt wird. Wie sind die Lämpchen geschaltet?',
      correct: 'In Reihe, es gibt nur einen Stromweg.',
      wrong: [
        'Parallel, jedes Lämpchen hat einen eigenen Weg.',
        'Gar nicht, die Lämpchen brauchen keinen Strom.',
        'Als Kurzschluss, deshalb gehen alle aus.',
      ],
      why: 'Wird ein Lämpchen in einer Reihenschaltung herausgenommen, ist der einzige Weg unterbrochen und alle erlöschen. In einer Parallelschaltung würden die anderen weiter leuchten.',
      know: 'Bei mehreren Verbrauchern kommt es darauf an, ob die Ladung nur einen Weg hat oder mehrere. Davon hängt ab, was beim Ausfall eines Verbrauchers geschieht.',
      key: `${KEY_RP}:lichterkette`,
    }),
  (rng) =>
    mc(rng, {
      q: 'Warum sind alle Steckdosen eines Hauses parallel geschaltet?',
      correct: 'Jedes Gerät liegt an der vollen Spannung und lässt sich unabhängig von den anderen ein- und ausschalten.',
      wrong: [
        'Damit die Spannung für jedes Gerät kleiner wird.',
        'Damit sich beim Ausschalten eines Geräts alle anderen mit ausschalten.',
        'Damit weniger Kabel gebraucht werden.',
      ],
      why: 'In der Parallelschaltung hat jedes Gerät seinen eigenen Zweig. Dadurch bekommt es die volle Netzspannung und arbeitet unabhängig von den anderen.',
      know: 'Haushaltsgeräte sollen unabhängig voneinander arbeiten und jeweils die volle Netzspannung bekommen. Davon hängt ab, wie die Steckdosen verschaltet werden.',
      key: `${KEY_RP}:steckdosen`,
    }),
  (rng) =>
    mc(rng, {
      q: 'Zwei gleiche Lampen sind wie abgebildet mit einer Batterie verbunden. Wie hell leuchten sie im Vergleich zu einer einzelnen Lampe an derselben Batterie?',
      correct: 'Jede Lampe leuchtet dunkler als die einzelne.',
      wrong: ['Jede Lampe leuchtet heller.', 'Jede Lampe leuchtet genauso hell.', 'Nur eine der beiden Lampen leuchtet.'],
      why: 'In der Reihenschaltung muss die Ladung nacheinander durch beide Lampen. Zwei Lampen bremsen den Strom stärker als eine; er wird kleiner und jede Lampe leuchtet schwächer.',
      know: 'Jeder Verbraucher im Kreis bremst den Strom. Wie hell eine Lampe leuchtet, hängt davon ab, wie stark der Strom durch sie ist.',
      key: `${KEY_RP}:reihe-hell`,
      svg: seriesParallelSvg('series'),
    }),
  (rng) =>
    mc(rng, {
      q: 'Zwei gleiche Lampen sind wie abgebildet an eine Batterie angeschlossen. Was gilt im Vergleich zu einer einzelnen Lampe an derselben Batterie?',
      correct: 'Jede Lampe leuchtet gleich hell, aber die Batterie ist früher leer.',
      wrong: [
        'Jede Lampe leuchtet dunkler, die Batterie hält länger.',
        'Beide Lampen leuchten heller als eine einzelne.',
        'Es leuchtet nur die erste Lampe.',
      ],
      why: 'Jede Lampe liegt an der vollen Batteriespannung und leuchtet wie allein. Die Batterie muss aber den Strom für beide Lampen liefern und ist deshalb früher leer.',
      know: 'Bei zwei getrennten Wegen zur Batterie fließt durch jeden Weg Ladung. Die Batterie muss deshalb mehr leisten als bei einer einzelnen Lampe.',
      key: `${KEY_RP}:parallel-hell`,
      svg: seriesParallelSvg('parallel'),
    }),
  () =>
    valueTask({
      question: 'Zwei Mignonzellen (je 1,5 V) liegen in einer Taschenlampe hintereinander (Reihenschaltung). Welche Gesamtspannung liefern sie?',
      answerKind: 'decimal',
      unit: 'V',
      value: 3,
      solution: '3 V',
      explanation: 'Bei Reihenschaltung von Spannungsquellen addieren sich die Spannungen: 1,5 V + 1,5 V = 3 V.',
      fachwissen: fw('Zellen, die hintereinander geschaltet sind, liefern zusammen die Summe ihrer Spannungen. Deshalb benötigen stärkere Geräte oft mehrere Batterien in Reihe.'),
      dedupeKey: `${KEY_RP}:zellen-2`,
    }),
  () =>
    valueTask({
      question: 'In einem Radio stecken vier Batterien zu je 1,5 V in Reihe. Wie groß ist die Gesamtspannung?',
      answerKind: 'integer',
      unit: 'V',
      value: 6,
      solution: '6 V',
      explanation: 'Vier Zellen in Reihe: 4 · 1,5 V = 6 V.',
      fachwissen: fw('Bei der Reihenschaltung von Spannungsquellen addieren sich die Einzelspannungen. Vier Zellen zu je 1,5 V ergeben deshalb 6 V.'),
      dedupeKey: `${KEY_RP}:zellen-4`,
    }),
  (rng) =>
    classify(rng, {
      q: 'Sind diese Verbraucher in Reihe oder parallel geschaltet?',
      slots: ['Reihenschaltung', 'Parallelschaltung'],
      items: [
        'Steckdosen in der Wohnung',
        'Alte Lichterkette: Ist ein Lämpchen defekt, sind alle aus',
        'Zwei Zellen hintereinander in der Taschenlampe',
        'Linkes und rechtes Abblendlicht am Auto',
      ],
      correct: [1, 0, 0, 1],
      solution: 'Reihe: Lichterkette, Zellen. Parallel: Steckdosen, Abblendlicht.',
      why: 'Wenn der Ausfall eines Teils alles ausschaltet, handelt es sich um Reihenschaltung. Unabhängig arbeitende Geräte hängen parallel.',
      know: 'Reihenschaltung bedeutet: ein Stromweg und gemeinsame Abschaltung. Parallelschaltung bedeutet: getrennte Zweige und unabhängiges Arbeiten.',
      key: `${KEY_RP}:alltag`,
    }),
  () =>
    ms({
      q: 'Welche Aussagen treffen auf zwei Lampen in Reihenschaltung zu? (mehrere möglich)',
      correct: [
        'Es gibt nur einen Stromweg.',
        'Fällt eine Lampe aus, erlischt auch die andere.',
        'Jede Lampe leuchtet dunkler als eine einzelne an derselben Batterie.',
      ],
      wrong: [
        'Jede Lampe lässt sich einzeln ausschalten, ohne die andere zu beeinflussen.',
        'Jede Lampe liegt an der vollen Batteriespannung.',
      ],
      why: 'Der gemeinsame Stromweg macht die Lampen voneinander abhängig, und zwei Lampen bremsen den Strom stärker als eine, deshalb sind beide dunkler. Die beiden letzten Aussagen beschreiben die Parallelschaltung.',
      know: 'Man unterscheidet, ob Verbraucher nacheinander im selben Weg liegen oder auf getrennten Wegen. Das bestimmt, ob sie voneinander abhängen und wie hell Lampen leuchten.',
      key: `${KEY_RP}:reihe-aussagen`,
    }),
  (rng) =>
    cause(rng, {
      q: 'Ordne jeder Maßnahme die Folge zu.',
      left: [
        'Reihe: Eine von zwei Lampen wird herausgeschraubt.',
        'Parallel: Eine von zwei Lampen wird herausgeschraubt.',
        'Reihe: Zwei Lampen statt einer an derselben Batterie.',
        'Parallel: Zwei Lampen statt einer an derselben Batterie.',
      ],
      right: [
        'Die zweite Lampe geht ebenfalls aus.',
        'Die zweite Lampe leuchtet unverändert weiter.',
        'Beide Lampen leuchten dunkler.',
        'Beide Lampen leuchten so hell wie eine einzelne.',
      ],
      solution: 'Reihe: beide aus; Parallel: zweite bleibt; Reihe zwei Lampen: dunkler; Parallel zwei Lampen: gleich hell',
      why: 'In Reihe sind Ausfall und Helligkeit gekoppelt, parallel sind sie unabhängig. Zwei Lampen in Reihe bremsen den Strom stärker als eine, bei der Parallelschaltung hat jede Lampe ihren eigenen Weg.',
      know: 'In der Reihenschaltung hängt alles an einem einzigen Weg, in der Parallelschaltung hat jeder Zweig seinen eigenen. Das erklärt Ausfallverhalten und Helligkeit.',
      key: `${KEY_RP}:massnahmen`,
      leftTitle: 'Maßnahme',
      rightTitle: 'Folge',
    }),
  (rng) =>
    mc(rng, {
      q: 'Zwei Lampen hängen parallel an einer Batterie. Nur in den Zweig von Lampe 1 ist ein Schalter eingebaut, und du öffnest ihn. Was geschieht?',
      correct: 'Lampe 1 geht aus, Lampe 2 leuchtet unverändert weiter.',
      wrong: [
        'Beide Lampen gehen aus.',
        'Lampe 2 geht aus, Lampe 1 leuchtet weiter.',
        'Beide Lampen leuchten heller.',
      ],
      why: 'Der Schalter unterbricht nur den Zweig von Lampe 1. Der Zweig von Lampe 2 bleibt geschlossen und führt weiter Strom.',
      know: 'In einer Parallelschaltung wirkt ein Schalter nur auf den Zweig, in dem er sitzt. Steht er in der gemeinsamen Zuleitung, schaltet er alle Zweige zugleich.',
      key: `${KEY_RP}:zweigschalter`,
    }),
  () =>
    valueTask({
      question: 'Wie viele getrennte Stromwege führen im abgebildeten Schaltbild von der Batterie durch Lampen zurück zur Batterie?',
      answerKind: 'integer',
      value: 1,
      solution: '1 Stromweg',
      explanation: 'Die beiden Lampen liegen hintereinander, die Ladung hat nur einen Weg durch beide Lampen.',
      fachwissen: fw('In der Reihenschaltung gibt es genau einen Stromweg. Alle Bauteile werden nacheinander von derselben Ladung durchflossen.'),
      visualContent: seriesParallelSvg('series'),
      dedupeKey: `${KEY_RP}:wege-reihe`,
    }),
  () =>
    valueTask({
      question: 'Wie viele Zweige mit je einer Lampe hat die abgebildete Schaltung?',
      answerKind: 'integer',
      value: 2,
      solution: '2 Zweige',
      explanation: 'Die Leitung teilt sich nach dem Schalter in zwei Zweige mit je einer Lampe und vereinigt sich dahinter wieder.',
      fachwissen: fw('In der Parallelschaltung verzweigt sich der Stromkreis. Jede Lampe hat einen eigenen Zweig, und die Zweige vereinigen sich vor der Batterie wieder.'),
      visualContent: seriesParallelSvg('parallel'),
      dedupeKey: `${KEY_RP}:zweige-parallel`,
    }),
  // Widget: Zwei Lampen parallel, jede mit eigenem Schalter
  () =>
    withCircuitMeta(
      circuitBuildTask({
        question:
          'In einem Zimmer sollen die beiden Lampen L1 und L2 an einer Batterie hängen. Jede Lampe soll mit ihrem eigenen Schalter ein- und ausgeschaltet werden können: S1 gehört zu L1, S2 gehört zu L2. Baue die Schaltung.',
        cols: 4,
        rows: 4,
        stock: [
          { kind: 'battery', id: 'B' },
          { kind: 'switch', id: 'S1', label: 'S1' },
          { kind: 'switch', id: 'S2', label: 'S2' },
          { kind: 'lamp', id: 'L1', label: 'L1' },
          { kind: 'lamp', id: 'L2', label: 'L2' },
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
          { type: 'closedLoop', through: ['L1', 'L2'] },
          { type: 'parallel', a: 'L1', b: 'L2' },
          { type: 'switchControls', switch: 'S1', target: 'L1', only: true },
          { type: 'switchControls', switch: 'S2', target: 'L2', only: true },
        ],
        reference: [
          { id: 'c1', col: 0, row: 0, rot: 1 },
          { id: 'w3', col: 0, row: 1, rot: 1 },
          { id: 'B', col: 0, row: 2, rot: 1 },
          { id: 'c2', col: 0, row: 3 },
          { id: 't1', col: 1, row: 0 },
          { id: 'S1', col: 1, row: 1, rot: 1, on: true },
          { id: 'L1', col: 1, row: 2, rot: 1 },
          { id: 't2', col: 1, row: 3, rot: 2 },
          { id: 'w1', col: 2, row: 0 },
          { id: 'w2', col: 2, row: 3 },
          { id: 'c3', col: 3, row: 0, rot: 2 },
          { id: 'S2', col: 3, row: 1, rot: 1, on: true },
          { id: 'L2', col: 3, row: 2, rot: 1 },
          { id: 'c4', col: 3, row: 3, rot: 3 },
        ],
        solution: 'Jede Lampe bildet mit ihrem Schalter einen eigenen Zweig. Die beiden Zweige liegen nebeneinander an der Batterie.',
        explanation:
          'Weil die Zweige getrennt sind, wirkt jeder Schalter nur auf seine Lampe: Öffnet man S1, geht nur L1 aus, und L2 leuchtet weiter. Läge ein Schalter in der gemeinsamen Zuleitung, würde er beide Lampen schalten.',
        dedupeKey: `${KEY_RP}:bau-zimmer`,
      }),
      `${KEY_RP}:bau-zimmer`,
      'Bei mehreren Verbrauchern kann die Ladung einen gemeinsamen Weg oder getrennte Wege nehmen. Ein Schalter wirkt auf alle Bauteile, die hinter ihm im selben Weg liegen.',
    ),
  // Widget: Lichterkette (alle Lämpchen hängen voneinander ab)
  () =>
    withCircuitMeta(
      circuitBuildTask({
        question:
          'Baue eine kleine Lichterkette: Die drei Lämpchen L1, L2 und L3 sollen von derselben Batterie versorgt werden und alle zugleich ausgehen, sobald man irgendein Lämpchen herausschraubt.',
        cols: 5,
        rows: 2,
        stock: [
          { kind: 'battery', id: 'B' },
          { kind: 'lamp', id: 'L1', label: 'L1' },
          { kind: 'lamp', id: 'L2', label: 'L2' },
          { kind: 'lamp', id: 'L3', label: 'L3' },
          { kind: 'wire', id: 'w1' },
          { kind: 'wire', id: 'w2' },
          { kind: 'corner', id: 'c1' },
          { kind: 'corner', id: 'c2' },
          { kind: 'corner', id: 'c3' },
          { kind: 'corner', id: 'c4' },
        ],
        requires: [
          { type: 'closedLoop', through: ['L1', 'L2', 'L3'] },
          { type: 'series', a: 'L1', b: 'L2' },
          { type: 'series', a: 'L2', b: 'L3' },
        ],
        reference: [
          { id: 'c1', col: 0, row: 0, rot: 1 },
          { id: 'B', col: 1, row: 0 },
          { id: 'L1', col: 2, row: 0 },
          { id: 'L2', col: 3, row: 0 },
          { id: 'c2', col: 4, row: 0, rot: 2 },
          { id: 'c3', col: 4, row: 1, rot: 3 },
          { id: 'L3', col: 3, row: 1 },
          { id: 'w1', col: 2, row: 1 },
          { id: 'w2', col: 1, row: 1 },
          { id: 'c4', col: 0, row: 1 },
        ],
        solution: 'Alle drei Lämpchen liegen hintereinander in einem einzigen Ring mit der Batterie.',
        explanation:
          'Es gibt nur einen Stromweg, der durch alle drei Lämpchen führt. Wird eines herausgeschraubt, ist dieser Weg unterbrochen und alle Lämpchen gehen aus.',
        dedupeKey: `${KEY_RP}:bau-lichterkette`,
      }),
      `${KEY_RP}:bau-lichterkette`,
      'Ob mehrere Lämpchen voneinander abhängen, hängt davon ab, wie sie in den Stromkreis eingebaut sind. Man kann sie auf einem gemeinsamen Weg oder auf getrennten Wegen anordnen.',
    ),
  // Widget: Zwei Lampen parallel, ein gemeinsamer Hauptschalter
  () =>
    withCircuitMeta(
      circuitBuildTask({
        question:
          'Ein Fahrrad hat Scheinwerfer L1 und Rücklicht L2. Fällt eine der beiden Lampen aus, soll die andere weiterleuchten. Mit dem einen Schalter S1 sollen sich beide Lampen zugleich ein- und ausschalten lassen. Baue die Schaltung.',
        cols: 5,
        rows: 3,
        stock: mainLineStock('switch', 'S1'),
        requires: [
          { type: 'closedLoop', through: ['S1', 'L1', 'L2'] },
          { type: 'parallel', a: 'L1', b: 'L2' },
          { type: 'series', a: 'S1', b: 'B' },
        ],
        reference: mainLineReference('S1', true),
        solution: 'Die Lampen liegen in getrennten, parallelen Zweigen. Der Schalter S1 sitzt in der gemeinsamen Zuleitung zur Batterie.',
        explanation:
          'Durch die getrennten Zweige leuchtet eine Lampe weiter, wenn die andere ausfällt. Weil der gesamte Strom der Batterie durch S1 fließt, schaltet dieser Schalter beide Lampen gleichzeitig.',
        dedupeKey: `${KEY_RP}:bau-fahrrad`,
      }),
      `${KEY_RP}:bau-fahrrad`,
      'Bei verzweigten Stromkreisen fließt in der gemeinsamen Zuleitung der Strom für alle Zweige. Ein Schalter in der Zuleitung wirkt deshalb auf alle Zweige, ein Schalter in einem Zweig nur auf diesen.',
    ),
)

// ─── 6. UND- und ODER-Schaltung (leeres Thema, vollständige Bank) ────────────
// UND = Schalter in Reihe: nur wenn alle geschlossen sind, fließt Strom.
// ODER = Schalter parallel: es genügt ein geschlossener Schalter.

const KEY_UO = 'ph:k6:lb4n:undoder'

const FW_UND =
  'Bei der UND-Schaltung liegen die Schalter in Reihe. Der Strom fließt nur, wenn alle Schalter geschlossen sind.'
const FW_ODER =
  'Bei der ODER-Schaltung liegen die Schalter parallel. Der Strom fließt, sobald mindestens ein Schalter geschlossen ist.'

/** UND-Aufbau (4 x 3): zwei Schalter hintereinander mit einem Verbraucher in einem Ring. */
const andStock = (a: { kind: 'switch' | 'button'; id: string }, b: { kind: 'switch' | 'button'; id: string }, load: { kind: 'lamp' | 'motor' | 'buzzer'; id: string }) => [
  { kind: 'battery' as const, id: 'B' },
  { kind: a.kind, id: a.id, label: a.id },
  { kind: b.kind, id: b.id, label: b.id },
  { kind: load.kind, id: load.id, label: load.id },
  { kind: 'wire' as const, id: 'w1' },
  { kind: 'wire' as const, id: 'w2' },
  { kind: 'corner' as const, id: 'c1' },
  { kind: 'corner' as const, id: 'c2' },
  { kind: 'corner' as const, id: 'c3' },
  { kind: 'corner' as const, id: 'c4' },
]

const andReference = (a: string, b: string, load: string) => [
  { id: 'c1', col: 0, row: 0, rot: 1 },
  { id: 'B', col: 1, row: 0 },
  { id: a, col: 2, row: 0, on: true },
  { id: 'c2', col: 3, row: 0, rot: 2 },
  { id: b, col: 3, row: 1, rot: 1, on: true },
  { id: 'c3', col: 3, row: 2, rot: 3 },
  { id: load, col: 2, row: 2 },
  { id: 'w1', col: 1, row: 2 },
  { id: 'c4', col: 0, row: 2 },
  { id: 'w2', col: 0, row: 1, rot: 1 },
]

/** ODER-Aufbau (4 x 3): zwei Schalter nebeneinander (parallel), in Reihe mit dem Verbraucher. */
const orStock = (a: { kind: 'switch' | 'button'; id: string }, b: { kind: 'switch' | 'button'; id: string }, load: { kind: 'lamp' | 'motor' | 'buzzer'; id: string }) => [
  { kind: 'battery' as const, id: 'B' },
  { kind: a.kind, id: a.id, label: a.id },
  { kind: b.kind, id: b.id, label: b.id },
  { kind: load.kind, id: load.id, label: load.id },
  { kind: 'tee' as const, id: 't1' },
  { kind: 'tee' as const, id: 't2' },
  { kind: 'wire' as const, id: 'w1' },
  { kind: 'corner' as const, id: 'c1' },
  { kind: 'corner' as const, id: 'c2' },
  { kind: 'corner' as const, id: 'c3' },
  { kind: 'corner' as const, id: 'c4' },
]

const orReference = (a: string, b: string, load: string) => [
  { id: 'c1', col: 0, row: 0, rot: 1 },
  { id: 'B', col: 0, row: 1, rot: 1 },
  { id: 'c2', col: 0, row: 2 },
  { id: load, col: 1, row: 0 },
  { id: 't1', col: 2, row: 0 },
  { id: a, col: 2, row: 1, rot: 1, on: true },
  { id: 't2', col: 2, row: 2, rot: 2 },
  { id: 'c3', col: 3, row: 0, rot: 2 },
  { id: b, col: 3, row: 1, rot: 1, on: true },
  { id: 'c4', col: 3, row: 2, rot: 3 },
  { id: 'w1', col: 1, row: 2 },
]

const undOder: Topic['generate'] = bank(
  // Widget UND: Zweihandbedienung
  () =>
    withCircuitMeta(
      circuitBuildTask({
        question:
          'Eine Presse mit dem Motor M1 darf nur laufen, wenn der Bediener mit beiden Händen je einen Taster drückt (Zweihandbedienung). Die Taster heißen T1 und T2. Baue die Schaltung.',
        stock: andStock({ kind: 'button', id: 'T1' }, { kind: 'button', id: 'T2' }, { kind: 'motor', id: 'M1' }),
        requires: [{ type: 'logic', inputs: ['T1', 'T2'], output: 'M1', table: 'AND' }],
        reference: andReference('T1', 'T2', 'M1'),
        solution: 'Die beiden Taster liegen hintereinander in einem Ring mit der Batterie und dem Motor.',
        explanation:
          'Der Motor läuft nur, wenn beide Taster gedrückt sind. Ist ein Taster offen, ist der einzige Stromweg unterbrochen. Das nennt man eine UND-Schaltung: Taster in Reihe.',
        dedupeKey: `${KEY_UO}:bau-presse`,
      }),
      `${KEY_UO}:bau-presse`,
      'Mit zwei Schaltern kann man Bedingungen verknüpfen. Je nachdem, wie die Schalter im Kreis liegen, müssen entweder beide oder nur einer geschlossen sein, damit der Verbraucher arbeitet.',
    ),
  // Widget UND: Mixer mit Deckelkontakt
  () =>
    withCircuitMeta(
      circuitBuildTask({
        question:
          'Ein Mixer mit dem Motor M1 soll aus Sicherheitsgründen nur laufen, wenn der Deckelkontakt K1 geschlossen ist und gleichzeitig der Taster T1 gedrückt wird. Baue die Schaltung.',
        stock: andStock({ kind: 'switch', id: 'K1' }, { kind: 'button', id: 'T1' }, { kind: 'motor', id: 'M1' }),
        requires: [{ type: 'logic', inputs: ['K1', 'T1'], output: 'M1', table: 'AND' }],
        reference: andReference('K1', 'T1', 'M1'),
        solution: 'Deckelkontakt K1 und Taster T1 liegen hintereinander im Ring mit Batterie und Motor.',
        explanation:
          'Beide Bedingungen müssen zugleich erfüllt sein, sonst ist der Weg unterbrochen. Deshalb stehen Kontakt und Taster in Reihe (UND-Schaltung). Bei offenem Deckel bleibt der Mixer aus, auch wenn man den Taster drückt.',
        dedupeKey: `${KEY_UO}:bau-mixer`,
      }),
      `${KEY_UO}:bau-mixer`,
      'Sicherheitsfunktionen verlangen oft, dass mehrere Bedingungen gleichzeitig erfüllt sind. Dafür lassen sich Schalter und Kontakte im Kreis passend anordnen.',
    ),
  // Widget ODER: Klingel an zwei Türen
  () =>
    withCircuitMeta(
      circuitBuildTask({
        question:
          'Ein Haus hat eine Vordertür und eine Hintertür mit je einem Klingelknopf (T1 und T2), aber nur einen Summer Z1. Der Summer soll ertönen, sobald irgendein Knopf gedrückt wird. Baue die Schaltung.',
        stock: orStock({ kind: 'button', id: 'T1' }, { kind: 'button', id: 'T2' }, { kind: 'buzzer', id: 'Z1' }),
        requires: [{ type: 'logic', inputs: ['T1', 'T2'], output: 'Z1', table: 'OR' }],
        reference: orReference('T1', 'T2', 'Z1'),
        solution: 'Die beiden Taster liegen nebeneinander (parallel) und zusammen in Reihe mit der Batterie und dem Summer.',
        explanation:
          'Jeder Taster bildet für sich einen eigenen Weg zum Summer. Es genügt, einen davon zu schließen, damit der Summer ertönt. Das nennt man eine ODER-Schaltung: Taster parallel.',
        dedupeKey: `${KEY_UO}:bau-klingel`,
      }),
      `${KEY_UO}:bau-klingel`,
      'Mit zwei Schaltern kann man Bedingungen verknüpfen. Je nachdem, wie die Schalter im Kreis liegen, müssen entweder beide oder nur einer geschlossen sein, damit der Verbraucher arbeitet.',
    ),
  // Widget ODER: Treppenhauslicht
  () =>
    withCircuitMeta(
      circuitBuildTask({
        question:
          'Im Treppenhaus soll die Lampe L1 mit dem Taster T1 im Erdgeschoss und mit dem Taster T2 im Obergeschoss eingeschaltet werden können, jeder Taster allein soll genügen. Baue die Schaltung.',
        stock: orStock({ kind: 'button', id: 'T1' }, { kind: 'button', id: 'T2' }, { kind: 'lamp', id: 'L1' }),
        requires: [{ type: 'logic', inputs: ['T1', 'T2'], output: 'L1', table: 'OR' }],
        reference: orReference('T1', 'T2', 'L1'),
        solution: 'Die Taster T1 und T2 liegen parallel zueinander, dahinter folgt in Reihe die Lampe L1 mit der Batterie.',
        explanation:
          'Jeder Taster stellt allein einen geschlossenen Weg zur Lampe her. Die Lampe geht deshalb an, wenn T1 oder T2 oder beide gedrückt sind. Das ist eine ODER-Schaltung.',
        dedupeKey: `${KEY_UO}:bau-treppenhaus`,
      }),
      `${KEY_UO}:bau-treppenhaus`,
      'Mit zwei Schaltern kann man Bedingungen verknüpfen. Je nachdem, wie die Schalter im Kreis liegen, müssen entweder beide oder nur einer geschlossen sein, damit der Verbraucher arbeitet.',
    ),
  (rng) =>
    mc(rng, {
      q: 'Eine Alarmanlage soll auslösen, sobald irgendein Fenster geöffnet wird. Jedes Fenster hat einen Kontakt, der beim Öffnen schließt. Wie sind die Kontakte geschaltet?',
      correct: 'Parallel, denn ein geschlossener Kontakt genügt für den Alarm.',
      wrong: [
        'In Reihe, denn der Alarm darf erst ertönen, wenn alle Fenster offen sind.',
        'Ein Fensterkontakt wird überbrückt.',
        'Sie sind überhaupt nicht an die Sirene angeschlossen.',
      ],
      why: 'Der Alarm soll bei jedem einzelnen Fenster ausgelöst werden. Mit parallelen Kontakten genügt ein geschlossener Weg für den Alarm.',
      know: `${FW_ODER} Alarmanlagen reagieren so auf das Öffnen von Fenster 1 oder Fenster 2 oder Fenster 3.`,
      key: `${KEY_UO}:alarm`,
    }),
  (rng) =>
    mc(rng, {
      q: 'Ein Tresor öffnet sich nur, wenn zwei Personen gleichzeitig ihren Schlüssel drehen. Welche Schaltung passt zu den beiden Schlüsselschaltern?',
      correct: 'Reihenschaltung (UND), denn nur mit beiden Schaltern ist der Kreis geschlossen.',
      wrong: [
        'Parallelschaltung (ODER), denn ein Schlüssel genügt.',
        'Die Schalter schließen den Tresor kurz.',
        'Es braucht gar keinen Stromkreis.',
      ],
      why: 'Der Öffnungsmagnet soll nur Strom bekommen, wenn beide Schalter geschlossen sind. Das ist die UND-Bedingung der Reihenschaltung.',
      know: `${FW_UND} Mit zwei Schlüsseln wird ein Missbrauch durch eine einzelne Person ausgeschlossen.`,
      key: `${KEY_UO}:tresor`,
    }),
  (rng) =>
    mc(rng, {
      q: 'Ein Aufzug fährt nur, wenn die Tür geschlossen ist und ein Etagenknopf gedrückt wurde. Wie sind Türkontakt und Knopf geschaltet?',
      correct: 'In Reihe, denn beide Bedingungen müssen gleichzeitig erfüllt sein.',
      wrong: [
        'Parallel, denn eine Bedingung genügt schon.',
        'Der Türkontakt wird überbrückt, damit er nie stört.',
        'Der Aufzug fährt unabhängig von Kontakt und Knopf.',
      ],
      why: 'Fahren darf der Aufzug nur, wenn Tür und Knopf zusammenpassen. Das ist eine UND-Verknüpfung, also eine Reihenschaltung.',
      know: `${FW_UND} Sicherheitsfunktionen werden oft als UND-Schaltung ausgeführt, damit das Gerät nur in sicheren Zuständen läuft.`,
      key: `${KEY_UO}:aufzug`,
    }),
  (rng) =>
    classify(rng, {
      q: 'Zwei Schalter A und B sind in Reihe vor einer Lampe geschaltet (UND-Schaltung). Wann leuchtet die Lampe, wann nicht?',
      slots: ['Lampe leuchtet', 'Lampe bleibt dunkel'],
      items: [
        'A offen, B offen',
        'A offen, B geschlossen',
        'A geschlossen, B offen',
        'A geschlossen, B geschlossen',
      ],
      correct: [1, 1, 1, 0],
      solution: 'Nur bei A geschlossen und B geschlossen leuchtet die Lampe.',
      why: 'Bei der Reihenschaltung muss jeder Schalter geschlossen sein, sonst ist der Weg unterbrochen. Nur im letzten Fall ist der Kreis geschlossen.',
      know: `${FW_UND} Die Zuordnung aller möglichen Schalterstellungen zum Ergebnis nennt man Wahrheitstabelle.`,
      key: `${KEY_UO}:tabelle-und`,
    }),
  (rng) =>
    classify(rng, {
      q: 'Zwei Schalter A und B sind parallel vor einer Lampe geschaltet (ODER-Schaltung). Wann leuchtet die Lampe, wann nicht?',
      slots: ['Lampe leuchtet', 'Lampe bleibt dunkel'],
      items: [
        'A offen, B offen',
        'A offen, B geschlossen',
        'A geschlossen, B offen',
        'A geschlossen, B geschlossen',
      ],
      correct: [1, 0, 0, 0],
      solution: 'Nur bei beiden offenen Schaltern bleibt die Lampe dunkel.',
      why: 'Bei der Parallelschaltung genügt ein geschlossener Weg. Dunkel ist die Lampe nur dann, wenn beide Schalter offen sind.',
      know: `${FW_ODER} In der Wahrheitstabelle gibt es deshalb nur eine einzige Stellung, in der die Lampe aus bleibt.`,
      key: `${KEY_UO}:tabelle-oder`,
    }),
  (rng) =>
    pairs(rng, {
      q: 'Ordne die Begriffe ihren Beschreibungen zu.',
      terms: ['UND-Schaltung', 'ODER-Schaltung', 'Zweihandbedienung', 'Klingel an zwei Türen'],
      meanings: [
        'Schalter in Reihe: Strom nur, wenn alle geschlossen sind',
        'Schalter parallel: ein geschlossener Schalter genügt',
        'Maschine läuft nur, wenn beide Taster gedrückt sind',
        'Klingel ertönt, wenn mindestens ein Knopf gedrückt wird',
      ],
      distractor: 'Zwei Schalter, die immer gleichzeitig einen Kurzschluss auslösen',
      solution: 'UND: Reihe; ODER: parallel; Zweihand: beide; Klingel: mindestens einer',
      why: 'UND und ODER unterscheiden sich in der Verschaltung der Schalter. Die Beispiele zeigen jeweils, welche Logik gewünscht ist.',
      know: `${FW_UND} ${FW_ODER}`,
      key: `${KEY_UO}:begriffe`,
    }),
  () =>
    ms({
      q: 'Welche dieser Anlagen arbeiten nach dem UND-Prinzip? (mehrere möglich)',
      correct: [
        'Waschmaschine startet nur bei geschlossener Tür und gedrücktem Startknopf.',
        'Mikrowelle läuft nur bei geschlossener Tür und gedrücktem Startknopf.',
        'Tresor öffnet nur, wenn zwei Schlüssel gleichzeitig gedreht werden.',
      ],
      wrong: [
        'Schulgong lässt sich vom Sekretariat oder vom Lehrerzimmer auslösen.',
        'Das Flurlicht lässt sich mit einem Taster im Erdgeschoss oder mit einem Taster im Obergeschoss einschalten.',
      ],
      why: 'Beim UND-Prinzip müssen alle Bedingungen zugleich erfüllt sein. Beim Schulgong und beim Flurlicht genügt jeweils eine Stelle, das ist ODER.',
      know: `${FW_UND} ${FW_ODER}`,
      key: `${KEY_UO}:geraete`,
    }),
  (rng) =>
    mc(rng, {
      q: 'In einer UND-Schaltung aus zwei Schaltern wird Schalter A durch einen Draht überbrückt. Wovon hängt es jetzt ab, ob die Lampe leuchtet?',
      correct: 'Nur noch von Schalter B.',
      wrong: [
        'Von beiden Schaltern wie vorher.',
        'Die Lampe leuchtet immer.',
        'Die Lampe leuchtet nie.',
      ],
      why: 'Der Draht ersetzt Schalter A durch eine dauernd geschlossene Verbindung. Ob Strom fließt, entscheidet dann allein Schalter B.',
      know: `${FW_UND} Wird ein Schalter überbrückt, verliert er seine Wirkung. Das ist bei Sicherheitsschaltungen gefährlich und verboten.`,
      key: `${KEY_UO}:ueberbruecken-und`,
    }),
  (rng) =>
    mc(rng, {
      q: 'In einer ODER-Schaltung aus zwei Schaltern wird Schalter A durch einen Draht überbrückt. Wie verhält sich die Lampe jetzt?',
      correct: 'Sie leuchtet immer, egal wie Schalter B steht.',
      wrong: [
        'Sie leuchtet nur noch, wenn Schalter B geschlossen ist.',
        'Sie leuchtet nie.',
        'Sie leuchtet, wenn beide Schalter offen sind.',
      ],
      why: 'Der Draht bildet einen dauerhaft geschlossenen Zweig. Dann hat der Strom immer einen Weg und die Lampe bleibt an.',
      know: `${FW_ODER} Ein überbrückter Zweig hat keinen Widerstand durch Schalter mehr und schaltet den Rest wirkungslos.`,
      key: `${KEY_UO}:ueberbruecken-oder`,
    }),
  () =>
    valueTask({
      question: 'Zwei parallele Schalter A und B steuern eine Lampe (ODER-Schaltung). Jeder Schalter ist offen oder geschlossen, das ergibt vier mögliche Stellungen. In wie vielen davon leuchtet die Lampe?',
      answerKind: 'integer',
      value: 3,
      solution: '3 von 4 Stellungen',
      explanation: 'Dunkel bleibt die Lampe nur, wenn beide Schalter offen sind. In den übrigen drei Stellungen ist mindestens ein Zweig geschlossen.',
      fachwissen: fw(`${FW_ODER} Von den vier möglichen Stellungen zweier Schalter ist nur eine Stellung, nämlich beide offen, ohne Strom.`),
      dedupeKey: `${KEY_UO}:zaehlen-oder`,
    }),
  () =>
    valueTask({
      question: 'Drei Schalter sind in Reihe vor einer Lampe geschaltet (UND-Schaltung). Jeder Schalter kann offen oder geschlossen sein, das ergibt acht mögliche Stellungen. In wie vielen leuchtet die Lampe?',
      answerKind: 'integer',
      value: 1,
      solution: '1 von 8 Stellungen',
      explanation: 'Die Lampe leuchtet nur, wenn alle drei Schalter geschlossen sind. Das ist genau eine der acht Stellungen.',
      fachwissen: fw(`${FW_UND} Je mehr Schalter in Reihe liegen, desto seltener ist der Kreis geschlossen.`),
      dedupeKey: `${KEY_UO}:zaehlen-und3`,
    }),
  (rng) =>
    mc(rng, {
      q: 'Bei einer ODER-Schaltung aus zwei parallelen Schaltern leuchtet die Lampe, obwohl Schalter A offen ist. Was weißt du daraus sicher?',
      correct: 'Schalter B ist geschlossen.',
      wrong: [
        'Schalter B ist auch offen.',
        'Die Lampe leuchtet von selbst.',
        'Die Batterie ist leer.',
      ],
      why: 'Wenn A offen ist, muss der Strom über B fließen. Also kann B nicht offen sein.',
      know: `${FW_ODER} Aus dem Zustand der Lampe kann man daher auf den Zustand der Schalter zurückschließen.`,
      key: `${KEY_UO}:schluss-oder`,
    }),
  (rng) =>
    mc(rng, {
      q: 'Bei einer UND-Schaltung aus zwei Schaltern leuchtet die Lampe. Was weißt du daraus über die Schalter?',
      correct: 'Beide Schalter sind geschlossen.',
      wrong: [
        'Nur ein Schalter ist geschlossen.',
        'Mindestens ein Schalter ist offen.',
        'Beide Schalter sind offen.',
      ],
      why: 'In der Reihenschaltung fließt der Strom nur über einen vollständig geschlossenen Weg. Dafür müssen beide Schalter geschlossen sein.',
      know: `${FW_UND} Leuchtet die Lampe, steht also fest, dass keiner der Schalter offen ist.`,
      key: `${KEY_UO}:schluss-und`,
    }),
)

// ─── 7. Gefahren und Kurzschluss (Ergänzung) ─────────────────────────────────
// Parent: Definition Kurzschluss, warum gefährlich, Regeln, Sicherung, Multi-Select Verhalten/Folgen.
// Neu: Batterie in der Tasche, Überlastung (Mehrfachstecker), Spannung ungefährlich/lebensgefährlich, Schaltungen mit Sicherung,
// Stromunfall (Was zuerst?), Drachen bei Hochspannung, Wasser, Stecker ziehen, Sicherung flicken, Akku.

const KEY_GE = 'ph:k6:lb4n:gefahren'

const gefahrenNeu: Topic['generate'] = bank(
  (rng) =>
    mc(rng, {
      q: 'Eine 9-V-Blockbatterie liegt zusammen mit einem Schlüsselbund in der Hosentasche. Ein Schlüssel berührt beide Pole. Was kann passieren?',
      correct: 'Es entsteht ein Kurzschluss: Schlüssel und Batterie werden heiß, es besteht Brandgefahr.',
      wrong: [
        'Nichts, Metall leitet nur an der Steckdose.',
        'Die Batterie lädt sich dadurch wieder auf.',
        'Der Schlüssel wird zum Isolator.',
      ],
      why: 'Der Schlüssel verbindet Plus- und Minuspol ohne Verbraucher. Es fließt ein sehr großer Strom, der Metall und Batterie stark erhitzt.',
      know: 'Ein Kurzschluss entsteht, wenn Plus- und Minuspol einer Quelle fast widerstandslos verbunden sind. Der große Strom kann auch bei Batterien Hitze und Brände verursachen, deshalb gehören sie nicht lose in die Tasche.',
      key: `${KEY_GE}:tasche`,
    }),
  (rng) =>
    mc(rng, {
      q: 'An einer Steckdosenleiste hängen gleichzeitig Wasserkocher, Heizlüfter und Toaster. Was ist die Gefahr?',
      correct: 'Der Gesamtstrom wird zu groß, die Leitung erhitzt sich (Überlastung).',
      wrong: [
        'Die Geräte schalten sich gegenseitig aus, sonst passiert nichts.',
        'Die Spannung sinkt auf null.',
        'Die Steckdosenleiste wird zum Isolator.',
      ],
      why: 'Jedes Gerät zieht Strom, und die Ströme der parallelen Geräte addieren sich. Wird der Gesamtstrom zu groß, erwärmt sich die Leitung und kann einen Brand auslösen.',
      know: 'Überlastung entsteht, wenn zu viele leistungsstarke Geräte an einer Leitung hängen. Sicherungen sollen das erkennen, aber man sollte es gar nicht erst riskieren.',
      key: `${KEY_GE}:ueberlastung`,
    }),
  (rng) =>
    cause(rng, {
      q: 'Ordne jeder Situation die richtige Folge zu.',
      left: [
        'Zwei blanke Drähte eines Kabels berühren sich.',
        'Zu viele starke Geräte hängen an einer Steckdosenleiste.',
        'Eine Sicherung löst aus.',
        'Ein Draht liegt über beiden Polen einer Batterie.',
      ],
      right: [
        'Kurzschluss: Der Strom nimmt den kurzen Weg am Verbraucher vorbei.',
        'Überlastung: Die Leitung wird heiß.',
        'Der Stromkreis wird unterbrochen und die Gefahr endet.',
        'Draht und Batterie erwärmen sich stark.',
      ],
      solution: 'Berührung: Kurzschluss; zu viele Geräte: Überlastung; Sicherung: Unterbrechung; Draht an Polen: Erwärmung',
      why: 'Ein Kurzschluss entsteht durch einen widerstandsarmen Nebenweg, Überlastung durch zu viele Verbraucher. Die Sicherung beendet beides, indem sie den Kreis unterbricht.',
      know: 'Kurzschluss und Überlastung sind verschiedene Ursachen für zu große Ströme. In beiden Fällen schützt eine Sicherung, indem sie den Stromkreis abschaltet.',
      key: `${KEY_GE}:situationen`,
      leftTitle: 'Situation',
      rightTitle: 'Folge',
    }),
  (rng) =>
    classify(rng, {
      q: 'Welche Spannungsquellen sind beim Berühren ungefährlich, welche lebensgefährlich?',
      slots: ['ungefährlich', 'lebensgefährlich'],
      items: [
        'Flachbatterie 4,5 V',
        'Haushaltssteckdose 230 V',
        'Fahrraddynamo 6 V',
        'Oberleitung der Bahn (etwa 15 000 V)',
        'Taschenlampenbatterie 1,5 V',
        'Freileitung (etwa 20 000 V)',
      ],
      correct: [0, 1, 0, 1, 0, 1],
      solution: 'Ungefährlich: 4,5 V, 6 V, 1,5 V. Lebensgefährlich: 230 V und Hochspannung.',
      why: 'Spannungen bis etwa 50 V gelten als ungefährlich. Die Steckdose mit 230 V und erst recht Hochspannungsleitungen können tödliche Ströme durch den Körper treiben.',
      know: 'Die Spannung treibt den Strom durch den Körper an. Wie gefährlich eine Spannungsquelle ist, hängt deshalb davon ab, wie groß ihre Spannung ist.',
      key: `${KEY_GE}:spannungen`,
    }),
  (rng) =>
    mc(rng, {
      q: 'Ein Mitschüler hängt nach einem Defekt an einem Elektrogerät fest und bekommt Stromschläge. Du bist zuerst bei ihm. Was tust du als Erstes?',
      correct: 'Den Stromkreis unterbrechen, zum Beispiel den Netzstecker ziehen oder die Sicherung ausschalten, ohne den Mitschüler anzufassen.',
      wrong: [
        'Den Mitschüler sofort mit den Händen vom Gerät wegziehen.',
        'Wasser über das Gerät gießen, damit es abkühlt.',
        'Zuerst nach dem Hausmeister suchen und den Mitschüler am Gerät lassen.',
      ],
      why: 'Solange der Stromkreis geschlossen ist, fließt Strom durch den Verletzten, und wer ihn berührt, kann selbst Teil des Stromkreises werden. Deshalb unterbricht man zuerst den Stromkreis, ohne den Verletzten zu berühren. Danach ruft man den Notruf 112 und leistet Erste Hilfe.',
      know: 'Wer einen Stromunfall beobachtet, kann selbst in Gefahr geraten. Zur Rettungskette gehören die Absicherung der Unfallstelle, der Notruf 112 und die Erste Hilfe.',
      key: `${KEY_GE}:stromunfall-zuerst`,
    }),
  (rng) =>
    mc(rng, {
      q: 'Warum soll man nie einen Drachen in der Nähe von Hochspannungsleitungen steigen lassen?',
      correct: 'Die feuchte Drachenschnur kann leiten, sodass Strom durch den Körper zur Erde fließt.',
      wrong: [
        'Die Leitung zieht den Drachen magnetisch an und zerreißt die Schnur.',
        'Der Drache stört nur den Funkverkehr.',
        'Hochspannung ist für Menschen ungefährlich, solange sie nicht angefasst wird.',
      ],
      why: 'Eine nasse Schnur ist ein Leiter. Kommt sie der Leitung nahe, kann der Strom über Schnur und Körper zur Erde fließen, und das ist lebensgefährlich.',
      know: 'Bei Hochspannung kann der Strom schon bei Annäherung überspringen. Feuchte Gegenstände wie Schnüre, Äste oder Leitern leiten und sind deshalb gefährlich.',
      key: `${KEY_GE}:drachen`,
    }),
  (rng) =>
    mc(rng, {
      q: 'Ein eingeschalteter Föhn fällt in die gefüllte Badewanne, in der jemand sitzt. Warum ist das lebensgefährlich?',
      correct: 'Wasser leitet den Strom und kann ihn durch den Körper führen.',
      wrong: [
        'Wasser isoliert, aber der Föhn wird nass.',
        'Der Föhn kühlt sich ab und geht aus.',
        'Das Wasser verhindert jeden Stromfluss.',
      ],
      why: 'Badewasser enthält gelöste Stoffe und leitet. Der Strom kann deshalb vom Föhn durch das Wasser und den Körper fließen.',
      know: 'Wasser mit gelösten Salzen und auch der feuchte Körper leiten den Strom gut. Elektrogeräte gehören deshalb nie in die Nähe von Badewasser.',
      key: `${KEY_GE}:badewanne`,
    }),
  (rng) =>
    mc(rng, {
      q: 'Warum soll man einen Stecker nicht am Kabel aus der Steckdose ziehen?',
      correct: 'Die Drähte im Kabel können abreißen und die Isolierung beschädigt werden, es droht ein Kurzschluss.',
      wrong: [
        'Das Kabel wird dadurch zum Isolator.',
        'Der Strom fließt dann rückwärts.',
        'Es dauert nur länger, sonst ist es egal.',
      ],
      why: 'Zug am Kabel lockert die Anschlüsse und beschädigt die Isolierung. Berühren sich dort blanke Drähte, kann ein Kurzschluss entstehen.',
      know: 'Beschädigte Isolierung ist eine häufige Ursache für Stromunfälle und Kurzschlüsse. Deshalb fasst man immer am Stecker an und tauscht defekte Kabel aus.',
      key: `${KEY_GE}:stecker-ziehen`,
    }),
  () =>
    ms({
      q: 'Welche dieser Situationen sind gefährlich? (mehrere möglich)',
      correct: [
        'Ein Kabel mit Knick und blanker Kupferstelle weiterbenutzen',
        'Mit einer Metallnadel in die Steckdose stochern',
        'Sechs Heizgeräte an eine einzige Steckdosenleiste anschließen',
      ],
      wrong: [
        'Vor dem Lampenwechsel den Netzstecker ziehen',
        'Eine Taschenlampenbatterie wechseln',
      ],
      why: 'Blanke Stellen, Metallgegenstände in der Steckdose und Überlastung sind echte Gefahren. Netzstecker ziehen und Batteriewechsel mit 1,5 V sind dagegen sichere Handlungen.',
      know: 'Gefährlich sind Situationen, bei denen Strom durch den Körper fließen oder Leitungen überhitzen können. Sicheres Verhalten besteht darin, den Stromkreis vor Eingriffen zu unterbrechen.',
      key: `${KEY_GE}:situationen-auswahl`,
      instr: 'Tippe alle gefährlichen Situationen:',
    }),
  (rng) =>
    mc(rng, {
      q: 'Eine Sicherung brennt immer wieder durch. Ein Bekannter schlägt vor, sie durch einen Kupferdraht zu überbrücken. Warum ist das falsch?',
      correct: 'Die Leitung wäre dann nicht mehr geschützt und könnte bei zu großem Strom glühen oder einen Brand auslösen.',
      wrong: [
        'Mit dem Draht fließt weniger Strom und die Geräte laufen langsamer.',
        'Ein Kupferdraht schaltet bei zu großem Strom schneller ab als die Sicherung.',
        'Kupferdraht ist ein Isolator und unterbricht den Stromkreis dauerhaft.',
      ],
      why: 'Die Sicherung soll bei zu großem Strom abschalten. Mit einem Draht fehlt dieser Schutz, die Leitung kann sich erhitzen und einen Brand verursachen.',
      know: 'Eine Sicherung schmilzt oder schaltet ab, wenn der Strom einen bestimmten Wert übersteigt. Wer sie überbrückt, nimmt der Anlage ihren Schutz.',
      key: `${KEY_GE}:sicherung-flicken`,
    }),
  (rng) =>
    mc(rng, {
      q: 'Warum kann man die Pole einer 4,5-V-Batterie gefahrlos berühren, eine Steckdose aber nicht?',
      correct: 'Die kleine Spannung treibt nur einen winzigen Strom durch den Körper, 230 V dagegen einen gefährlich großen.',
      wrong: [
        'Batterien sind immer isoliert.',
        'Der Körper leitet nur Wechselstrom.',
        'Steckdosen haben immer einen Kurzschluss.',
      ],
      why: 'Die Spannung treibt den Strom an. Bei 4,5 V ist der Strom durch den Körper kaum messbar, bei 230 V kann er lebensgefährlich werden.',
      know: 'Wie stark der Strom durch den Körper wird, hängt von der Spannung ab. Deshalb dürfen Schulversuche nur mit ungefährlichen Kleinspannungen durchgeführt werden.',
      key: `${KEY_GE}:kleinspannung`,
    }),
  (rng) =>
    mc(rng, {
      q: 'Der Akku deines Handys ist stark aufgebläht und wird beim Laden heiß. Was tust du?',
      correct: 'Gerät ausschalten, nicht mehr laden, Erwachsene informieren und fachgerecht entsorgen lassen.',
      wrong: [
        'Weiter laden, bis er wieder normal ist.',
        'In den Hausmüll werfen.',
        'Schnell kurzschließen, damit er sich entlädt.',
      ],
      why: 'Ein aufgeblähter oder heißer Akku kann in Brand geraten. Er darf nicht weiter geladen oder kurzgeschlossen werden und gehört zur Sammelstelle.',
      know: 'Beschädigte Akkus können sich durch innere Kurzschlüsse stark erhitzen und brennen. Sie müssen daher als Sondermüll an Sammelstellen abgegeben werden.',
      key: `${KEY_GE}:akku`,
    }),
  // Widget: Schaltung mit Sicherung (einfacher Kreis)
  () =>
    withCircuitMeta(
      circuitBuildTask({
        question:
          'Baue einen Stromkreis, in dem die Lampe L1 mit dem Schalter S1 geschaltet wird und durch die Sicherung F1 geschützt ist. Ein Kabelstück liegt zusätzlich im Vorrat.',
        stock: [
          { kind: 'battery', id: 'B' },
          { kind: 'switch', id: 'S1', label: 'S1' },
          { kind: 'lamp', id: 'L1', label: 'L1' },
          { kind: 'fuse', id: 'F1', label: 'F1' },
          { kind: 'wire', id: 'w1' },
          { kind: 'corner', id: 'c1' },
          { kind: 'corner', id: 'c2' },
          { kind: 'corner', id: 'c3' },
          { kind: 'corner', id: 'c4' },
        ],
        requires: [
          { type: 'closedLoop', through: ['S1', 'L1', 'F1'] },
          { type: 'series', a: 'F1', b: 'L1' },
          { type: 'switchControls', switch: 'S1', target: 'L1' },
        ],
        reference: [
          { id: 'c1', col: 0, row: 0, rot: 1 },
          { id: 'B', col: 1, row: 0 },
          { id: 'S1', col: 2, row: 0, on: true },
          { id: 'c2', col: 3, row: 0, rot: 2 },
          { id: 'c3', col: 3, row: 1, rot: 3 },
          { id: 'L1', col: 2, row: 1 },
          { id: 'F1', col: 1, row: 1 },
          { id: 'c4', col: 0, row: 1 },
        ],
        solution: 'Batterie, Schalter S1, Lampe L1 und Sicherung F1 liegen hintereinander in einem geschlossenen Ring.',
        explanation:
          'Die Sicherung muss im Stromweg liegen, damit der gesamte Strom durch sie fließt. Nur dann kann sie den Kreis bei zu großem Strom unterbrechen. Das Kabelstück darf nicht als Brücke über die Lampe gelegt werden, das wäre ein Kurzschluss.',
        dedupeKey: `${KEY_GE}:bau-sicherung`,
      }),
      `${KEY_GE}:bau-sicherung`,
      'Eine Sicherung schützt eine Leitung, indem sie bei zu großem Strom den Stromkreis unterbricht. Dazu muss der Strom, den sie überwachen soll, auch wirklich durch sie hindurchfließen.',
    ),
  // Widget: Eine Sicherung für zwei parallele Lampen
  () =>
    withCircuitMeta(
      circuitBuildTask({
        question:
          'Ein Modell einer Steckdosenleiste hat zwei Lampen L1 und L2. Jede Lampe soll weiterleuchten, wenn man die andere herausschraubt. Eine einzige Sicherung F1 soll den gesamten Strom beider Lampen überwachen. Baue die Schaltung.',
        cols: 5,
        rows: 3,
        stock: mainLineStock('fuse', 'F1'),
        requires: [
          { type: 'closedLoop', through: ['F1', 'L1', 'L2'] },
          { type: 'parallel', a: 'L1', b: 'L2' },
          { type: 'series', a: 'F1', b: 'B' },
        ],
        reference: mainLineReference('F1', false),
        solution: 'Die Lampen liegen in getrennten, parallelen Zweigen. Die Sicherung F1 sitzt in der gemeinsamen Zuleitung zur Batterie.',
        explanation:
          'In der gemeinsamen Zuleitung fließt der Strom für beide Zweige. Die Sicherung dort schützt deshalb die ganze Anlage. Läge sie in einem Zweig, würde sie nur den Strom dieser einen Lampe überwachen.',
        dedupeKey: `${KEY_GE}:bau-leiste`,
      }),
      `${KEY_GE}:bau-leiste`,
      'Je mehr Geräte an einer Leitung hängen, desto größer wird der Gesamtstrom in der gemeinsamen Zuleitung. Eine Sicherung schützt nur den Teil des Stromkreises, durch den auch ihr Strom fließt.',
    ),
)

// ─── Export ──────────────────────────────────────────────────────────────────

export const PHYSIK_K6_LB4_NEU_GENERATORS: Record<string, Topic['generate']> = {
  'ph-k6-lb4-stromkreis__neu': stromkreisNeu,
  'ph-k6-lb4-leiter__neu': leiterNeu,
  'ph-k6-lb4-symbole__neu': symboleNeu,
  'ph-k6-lb4-widerstand__neu': widerstandNeu,
  'ph-k6-lb4-reiheparallel__neu': reiheparallelNeu,
  'ph-k6-lb4-und-oder': undOder,
  'ph-k6-lb4-gefahren__neu': gefahrenNeu,
}
