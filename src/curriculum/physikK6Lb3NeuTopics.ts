/**
 * Physik Gymnasium Sachsen, Klasse 6, Lernbereich 3: Temperatur und Zustand von Körpern.
 * Neu-Aufgabenbanken (händisch formuliert, alles bleibt neu: true / released: false).
 *
 *   - ph-k6-lb3-thermometer__neu  neu von ph-k6-lb3-thermometer (Temperatur ablesen)
 *   - ph-k6-lb3-teilchenbewegung  leeres Thema (Temperatur und Teilchenbewegung)
 *   - ph-k6-lb3-kelvin__neu  neu von ph-k6-lb3-kelvin (Celsius und Kelvin)
 *   - ph-k6-lb3-ausdehnung__neu  neu von ph-k6-lb3-ausdehnung (Wärmeausdehnung)
 *   - ph-k6-lb3-anomalie  leeres Thema (Anomalie des Wassers)
 *   - ph-k6-lb3-aggregate__neu  neu von ph-k6-lb3-aggregate (Aggregatzustände)
 *   - ph-k6-lb3-schmelzen__neu  neu von ph-k6-lb3-schmelzen (Schmelzen und Sieden)
 *   - ph-k6-lb3-messreihe__neu  neu von ph-k6-lb3-messreihe (Temperatur-Messreihe)
 *
 * Regeln: freigegebene Parent-Generatoren (physik6.ts) bleiben unverändert; die __neu-Bank
 * bringt andere Szenarien/Aspekte mit eigenen dedupeKeys. Jede Lösung (solution) ist je Thema
 * eindeutig formuliert, damit Übungsrunden keine Doppelungen enthalten.
 * Prüfen: npx vitest run physikNeuQuality -t "K6 LB3"
 */
import { pick, randInt, type Rng } from '../lib/rng'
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
  numberLineMultiTask,
  pairMatchTask,
  valueTask,
} from './taskHelpers'
import type { Task, Topic } from './types'

export const PHYSIK_K6_LB3_NEU_TOPIC_IDS: readonly string[] = [
  'ph-k6-lb3-thermometer__neu',
  'ph-k6-lb3-teilchenbewegung',
  'ph-k6-lb3-kelvin__neu',
  'ph-k6-lb3-ausdehnung__neu',
  'ph-k6-lb3-anomalie',
  'ph-k6-lb3-aggregate__neu',
  'ph-k6-lb3-schmelzen__neu',
  'ph-k6-lb3-messreihe__neu',
]

// ─── lokale Helfer ───────────────────────────────────────────────────────────

const shuf = <T,>(rng: Rng, arr: readonly T[]): T[] => {
  const list = [...arr]
  for (let i = list.length - 1; i > 0; i--) {
    const j = randInt(rng, 0, i)
    ;[list[i], list[j]] = [list[j]!, list[i]!]
  }
  return list
}

/** Multiple Choice: richtige Antwort + Distraktoren, gemischt. */
const mc = (
  rng: Rng,
  o: {
    key: string
    q: string
    right: string
    wrong: string[]
    solution?: string
    expl: string
    fw: string
    instruction?: string
  },
): Task =>
  choicePickTask({
    question: o.q,
    choices: shuf(rng, [o.right, ...o.wrong]),
    correct: o.right,
    solution: o.solution ?? o.right,
    explanation: o.expl,
    fachwissen: { text: o.fw },
    instruction: o.instruction ?? 'Wähle die richtige Antwort:',
    dedupeKey: o.key,
  })

const multi = (o: {
  key: string
  q: string
  right: string[]
  wrong: string[]
  solution: string
  expl: string
  fw: string
}): Task =>
  multiSelectTask({
    question: o.q,
    choices: [...o.right, ...o.wrong],
    correct: o.right,
    solution: o.solution,
    explanation: o.expl,
    fachwissen: { text: o.fw },
    instruction: 'Tippe alle richtigen Aussagen an:',
    dedupeKey: o.key,
  })

/** Sortieraufgabe: `ordered` steht in der richtigen Reihenfolge, angezeigt wird gemischt. */
const sortIt = (o: {
  key: string
  q: string
  ordered: string[]
  solution: string
  expl: string
  fw: string
}): Task =>
  dragDropSortTask({
    question: o.q,
    items: o.ordered.map((label, value) => ({ label, value })),
    correctOrder: o.ordered.map((_, i) => i),
    solution: o.solution,
    explanation: o.expl,
    fachwissen: { text: o.fw },
    dedupeKey: o.key,
  })

const sides = (prefix: string, labels: string[]) => {
  const items = labels.map((label, i) => ({ id: `${prefix}${i + 1}`, label }))
  return items
}

const shuffledRight = (rng: Rng, right: Array<{ id: string; label: string }>) => {
  let out = shuf(rng, right)
  if (out.every((r, i) => r.id === right[i]!.id)) out = [...right.slice(1), right[0]!]
  return out
}

/** Zuordnung links -> rechts; `rows[i] = [links, rechts]`. */
const pairs = (
  rng: Rng,
  o: { key: string; q: string; rows: Array<[string, string]>; solution: string; expl: string; fw: string; instruction?: string },
  cause = false,
  titles?: { left: string; right: string },
): Task => {
  const left = sides('l', o.rows.map((r) => r[0]))
  const rightOrdered = sides('r', o.rows.map((r) => r[1]))
  const correctLinks: Record<string, string> = {}
  left.forEach((l, i) => {
    correctLinks[l.id] = rightOrdered[i]!.id
  })
  const common = {
    question: o.q,
    left,
    right: shuffledRight(rng, rightOrdered),
    correctLinks,
    solution: o.solution,
    explanation: o.expl,
    fachwissen: { text: o.fw },
    dedupeKey: o.key,
    ...(o.instruction ? { instruction: o.instruction } : {}),
  }
  return cause
    ? causeEffectTask({ ...common, ...(titles ? { leftTitle: titles.left, rightTitle: titles.right } : {}) })
    : pairMatchTask(common)
}

const withMeta = (t: Task, key: string, fw: string): Task => ({ ...t, dedupeKey: key, fachwissen: { text: fw } })

const dec = (n: number): string => String(n).replace('.', ',').replace('-', '−')

// ─── LB3 · Temperatur ablesen (Ergänzung) ────────────────────────────────────

const thermometerNeu: Topic['generate'] = mixedVariants(
  // Fieberthermometer einstellen
  (rng) => {
    const cases = [
      { v: 36.5, s: 'Nach dem Aufstehen misst Jonas im Mund 36,5 °C.', k: 'morgens', hint: 'Das ist eine normale Körpertemperatur.' },
      { v: 38.5, s: 'Bei einer Grippe zeigt das Fieberthermometer von Lea 38,5 °C an.', k: 'grippe', hint: 'Ab etwa 38 °C spricht man von Fieber.' },
      { v: 39.5, s: 'Nach zwei Tagen Krankheit liest die Ärztin 39,5 °C ab.', k: 'arzt', hint: 'Das ist hohes Fieber.' },
    ] as const
    const c = pick(rng, [...cases])
    return withMeta(
      meterReadTask({
        question: `${c.s} Stelle diese Anzeige am Fieberthermometer ein.`,
        instrument: 'thermometer',
        mode: 'set',
        min: 35,
        max: 42,
        majorStep: 1,
        minorStep: 0.1,
        unit: '°C',
        value: c.v,
        range: 'Fieberthermometer 35 … 42 °C',
        solution: `Anzeige ${dec(c.v)} °C am Fieberthermometer (${c.k})`,
        explanation: `Das Fieberthermometer misst nur von 35 °C bis 42 °C, dafür mit feiner Skala. Die Flüssigkeitssäule muss bei ${dec(c.v)} °C enden. ${c.hint}`,
      }),
      `ph:k6:lb3:thermo:fieber:${c.k}`,
      'Ein Fieberthermometer hat nur einen kleinen Messbereich von etwa 35 °C bis 42 °C, dafür ist die Skala fein unterteilt. Die normale Körpertemperatur liegt bei etwa 36,5 °C bis 37 °C, ab etwa 38 °C spricht man von Fieber.',
    )
  },
  // Gefrierschrank / Raumthermometer einstellen
  (rng) => {
    const cases = [
      { v: -18, min: -30, max: 10, maj: 10, mi: 2, s: 'Im Gefrierschrank soll laut Hersteller eine Temperatur von −18 °C herrschen. Stelle die Sollanzeige am Haushaltsthermometer ein.', k: 'gefrier', e: 'Tiefkühlkost lagert man bei −18 °C oder kälter.' },
      { v: 21, min: 0, max: 40, maj: 5, mi: 1, s: 'Die Heizung im Klassenzimmer soll 21 °C erreichen. Stelle diese Raumtemperatur am Zimmerthermometer ein.', k: 'zimmer', e: 'Klassenzimmer werden meist auf etwa 20 °C bis 22 °C geheizt.' },
      { v: 6, min: -10, max: 20, maj: 5, mi: 1, s: 'Der Kühlschrank soll auf 6 °C eingestellt sein. Stelle diese Anzeige am Kühlschrankthermometer ein.', k: 'kuehl', e: 'Im Kühlschrank liegt die Temperatur meist zwischen 4 °C und 7 °C.' },
    ] as const
    const c = pick(rng, [...cases])
    return withMeta(
      meterReadTask({
        question: c.s,
        instrument: 'thermometer',
        mode: 'set',
        min: c.min,
        max: c.max,
        majorStep: c.maj,
        minorStep: c.mi,
        unit: '°C',
        value: c.v,
        solution: `Einstellung ${c.v} °C am Haushaltsthermometer (${c.k})`,
        explanation: `${c.e} Die Säule muss genau auf ${c.v} °C stehen.`,
      }),
      `ph:k6:lb3:thermo:haushalt:${c.k}`,
      'Je nach Aufgabe haben Thermometer unterschiedliche Messbereiche und Skalen. Vor dem Ablesen prüft man, welchen Temperaturwert ein Teilstrich bedeutet.',
    )
  },
  // Fieberthermometer ablesen (Widget, Modus read)
  (rng) => {
    const cases = [
      { v: 36.8, s: 'Jonas hat sich nach dem Aufstehen im Mund gemessen.', k: 'a', e: 'Das liegt im Bereich der normalen Körpertemperatur.' },
      { v: 37.6, s: 'Lea fühlt sich nach dem Sport warm an und misst nach.', k: 'b', e: 'Das ist leicht erhöht, aber noch kein Fieber.' },
      { v: 38.4, s: 'Tim hat Halsschmerzen und misst unter dem Arm.', k: 'c', e: 'Ab etwa 38 °C spricht man von Fieber.' },
      { v: 39.1, s: 'Bei einer Grippe zeigt das Thermometer von Nora diese Anzeige.', k: 'd', e: 'Das ist hohes Fieber.' },
    ] as const
    const c = pick(rng, [...cases])
    return withMeta(
      meterReadTask({
        question: `${c.s} Welche Temperatur zeigt das Fieberthermometer?`,
        instrument: 'thermometer',
        mode: 'read',
        min: 35,
        max: 42,
        majorStep: 1,
        minorStep: 0.1,
        unit: '°C',
        value: c.v,
        range: 'Fieberthermometer 35 … 42 °C',
        solution: `Anzeige ${dec(c.v)} °C am Fieberthermometer`,
        explanation: `Ein Teilstrich entspricht 0,1 °C. Die Flüssigkeitssäule endet bei ${dec(c.v)} °C. ${c.e}`,
        dedupeKey: `ph:k6:lb3:thermo:fieber-lesen:${c.k}`,
      }),
      `ph:k6:lb3:thermo:fieber-lesen:${c.k}`,
      'Beim Fieberthermometer ist der Messbereich klein (etwa 35 °C bis 42 °C), dafür ist jeder Grad in zehn Teilstriche unterteilt. Man liest die Stelle ab, an der die Flüssigkeitssäule endet.',
    )
  },
  // Außenthermometer ablesen (Widget, Modus read)
  (rng) => {
    const cases = [
      { v: -14, s: 'An einem Wintermorgen hängt das Außenthermometer am Küchenfenster.', k: 'a', e: 'Das sind 14 Grad unter dem Gefrierpunkt von Wasser.' },
      { v: -7, s: 'Am Abend nach einem klaren Wintertag liest Mia am Außenthermometer ab.', k: 'b', e: 'Der Wert liegt unter 0 °C, deshalb steht ein Minuszeichen davor.' },
      { v: 9, s: 'Im April hängt das Thermometer im Schatten an der Nordwand des Hauses.', k: 'c', e: 'Die Säule endet knapp unter der beschrifteten Marke bei 10 °C.' },
      { v: 23, s: 'An einem Sommernachmittag liest Karl am Außenthermometer im Schatten ab.', k: 'd', e: 'Der Wert liegt zwischen den beschrifteten Marken bei 20 °C und 30 °C.' },
    ] as const
    const c = pick(rng, [...cases])
    return withMeta(
      meterReadTask({
        question: `${c.s} Lies die Lufttemperatur ab.`,
        instrument: 'thermometer',
        mode: 'read',
        min: -30,
        max: 50,
        majorStep: 10,
        minorStep: 2,
        unit: '°C',
        value: c.v,
        range: 'Außenthermometer −30 … 50 °C',
        solution: `Lufttemperatur ${dec(c.v)} °C am Außenthermometer`,
        explanation: `Ein Teilstrich entspricht 2 °C. Die Säule endet bei ${dec(c.v)} °C, bei ungeraden Werten genau zwischen zwei Strichen. ${c.e}`,
        dedupeKey: `ph:k6:lb3:thermo:aussen-lesen:${c.k}`,
      }),
      `ph:k6:lb3:thermo:aussen-lesen:${c.k}`,
      'Beim Ablesen bestimmt man zuerst, wie viel °C ein Teilstrich bedeutet: Abstand zweier beschrifteter Marken geteilt durch die Zahl der Abschnitte. Liegt die Säule zwischen zwei Strichen, nimmt man den Wert in der Mitte.',
    )
  },
  // Laborthermometer ablesen (Widget, Modus read)
  (rng) => {
    const cases = [
      { v: 26, s: 'In einem Becherglas steht Leitungswasser, das lange im Raum gestanden hat.', k: 'a', e: 'Das Wasser ist etwas wärmer als im Kühlschrank.' },
      { v: 43, s: 'Pia taucht das Laborthermometer in ein Wasserbad, das gerade auf der Heizplatte steht.', k: 'b', e: 'Das Wasser ist deutlich warm, aber noch weit vom Sieden entfernt.' },
      { v: 68, s: 'Das Wasser im Becherglas wurde eine Weile auf der Heizplatte erwärmt.', k: 'c', e: 'Bis zum Sieden fehlen noch etwa 30 °C.' },
      { v: 91, s: 'Kurz vor dem Sieden liest Ben am Laborthermometer ab.', k: 'd', e: 'Bis zur Siedetemperatur von Wasser sind es nur noch wenige Grad.' },
    ] as const
    const c = pick(rng, [...cases])
    return withMeta(
      meterReadTask({
        question: `${c.s} Welche Temperatur zeigt das Laborthermometer?`,
        instrument: 'thermometer',
        mode: 'read',
        min: -10,
        max: 110,
        majorStep: 10,
        minorStep: 2,
        unit: '°C',
        value: c.v,
        range: 'Laborthermometer −10 … 110 °C',
        solution: `Anzeige ${dec(c.v)} °C am Laborthermometer`,
        explanation: `Zwischen zwei Beschriftungen liegen fünf Abschnitte zu je 2 °C. Die Säule endet bei ${dec(c.v)} °C. ${c.e}`,
        dedupeKey: `ph:k6:lb3:thermo:labor-lesen:${c.k}`,
      }),
      `ph:k6:lb3:thermo:labor-lesen:${c.k}`,
      'Ein Laborthermometer hat meist einen großen Messbereich, etwa von −10 °C bis 110 °C. Vor dem Ablesen bestimmt man, wie viel °C ein Teilstrich bedeutet, und liest senkrecht zur Skala ab.',
    )
  },
  // Skalenteilung bestimmen
  (rng) => {
    const cases = [
      { a: 20, b: 30, n: 5, v: 2, k: 'a' },
      { a: 0, b: 10, n: 10, v: 1, k: 'b' },
      { a: -10, b: 10, n: 10, v: 2, k: 'c' },
    ] as const
    const c = pick(rng, [...cases])
    return valueTask({
      question: `Auf einem Laborthermometer liegen zwischen den Beschriftungen ${dec(c.a)} °C und ${dec(c.b)} °C genau ${c.n} gleich große Skalenabschnitte. Wie viel °C bedeutet ein Skalenabschnitt?`,
      answerKind: Number.isInteger(c.v) ? 'integer' : 'decimal',
      unit: '°C',
      value: c.v,
      eps: 0.01,
      solution: `Skalenabschnitt zwischen ${dec(c.a)} und ${dec(c.b)} °C: ${dec(c.v)} °C`,
      explanation: `Zwischen den Beschriftungen liegen ${c.b - c.a} °C. Verteilt auf ${c.n} Abschnitte ergibt das ${c.b - c.a} °C : ${c.n} = ${dec(c.v)} °C pro Abschnitt.`,
      fachwissen: { text: 'Bevor man abliest, bestimmt man den Wert eines Skalenabschnitts: Differenz zweier beschrifteter Marken geteilt durch die Zahl der Abschnitte dazwischen. Mit diesem Wert lassen sich auch Zwischenwerte sicher bestimmen.' },
      dedupeKey: `ph:k6:lb3:thermo:skala:${c.k}`,
    })
  },
  // Ablesen von der Seite
  () =>
    multi({
      key: 'ph:k6:lb3:thermo:fehler',
      q: 'Welche Fehler können das Ergebnis beim Messen der Wassertemperatur in einem Becherglas verfälschen?',
      right: [
        'Ablesen von schräg oben statt senkrecht zur Skala',
        'Ablesen, bevor sich die Anzeige beruhigt hat',
        'Fühler berührt den heißen Gefäßboden',
      ],
      wrong: ['Wasser vor dem Ablesen umrühren', 'Fühler vollständig ins Wasser tauchen'],
      solution: 'Fehlerquellen: schräges Ablesen, zu frühes Ablesen, Fühler am Gefäßboden',
      expl: 'Beim Umrühren verteilt sich die Wärme gleichmäßig, und ein vollständig eingetauchter Fühler misst die Wassertemperatur. Die anderen drei Punkte verfälschen den Wert.',
      fw: 'Ein Thermometer muss ruhig im Wasser hängen, bis sich die Anzeige nicht mehr ändert. Man liest senkrecht zur Skala ab, sonst entsteht ein Ablesefehler durch den Blickwinkel.',
    }),
  // Handversuch
  (rng) =>
    mc(rng, {
      key: 'ph:k6:lb3:thermo:dreischalen',
      q: 'Du hältst die linke Hand in eine Schale mit kaltem und die rechte in eine mit heißem Wasser. Nach einer Minute tauchst du beide in lauwarmes Wasser. Was nimmst du wahr?',
      right: 'Die linke Hand empfindet das Wasser als warm, die rechte als kühl.',
      wrong: [
        'Beide Hände empfinden es gleich warm, weil das Wasser dieselbe Temperatur hat.',
        'Die linke Hand empfindet es als kühl, die rechte als warm.',
        'Man spürt gar nichts, weil lauwarmes Wasser keine Temperatur hat.',
      ],
      solution: 'Das Temperaturempfinden ist relativ: kalte Hand warm, warme Hand kühl',
      expl: 'Die Haut vergleicht mit ihrem eigenen Zustand: Die vorgekühlte Hand empfindet das lauwarme Wasser als warm, die vorgewärmte als kühl. Ein Thermometer misst dagegen objektiv.',
      fw: 'Unser Temperaturempfinden hängt davon ab, was die Haut zuvor erlebt hat. Deshalb braucht man zum genauen Bestimmen der Temperatur ein Thermometer.',
    }),
  // Außenthermometer
  (rng) =>
    mc(rng, {
      key: 'ph:k6:lb3:thermo:schatten',
      q: 'Wo muss ein Außenthermometer hängen, damit es die Lufttemperatur richtig anzeigt?',
      right: 'Im Schatten, geschützt vor direkter Sonne und vor Hauswänden, die Wärme abgeben',
      wrong: [
        'In der prallen Sonne an einer Südwand, damit es sicher warm genug wird',
        'Direkt über einer Heizung, damit die Anzeige schneller reagiert',
        'Hinter dem Wohnzimmerfenster, damit es vor Regen und Wind geschützt ist',
      ],
      solution: 'Außenthermometer gehören in den Schatten',
      expl: 'Sonne und aufgeheizte Wände erwärmen das Thermometer selbst. Dann zeigt es mehr als die Lufttemperatur an.',
      fw: 'Ein Thermometer zeigt seine eigene Temperatur an. Damit sie mit der Lufttemperatur übereinstimmt, schützt man es vor Sonnenstrahlung und Wärmequellen.',
    }),
  // Alkohol statt Quecksilber
  (rng) =>
    mc(rng, {
      key: 'ph:k6:lb3:thermo:alkohol',
      q: 'Ein Außenthermometer soll auch bei −40 °C noch anzeigen. Welche Füllung ist geeignet?',
      right: 'Gefärbter Alkohol, der erst bei etwa −114 °C fest wird',
      wrong: [
        'Quecksilber, das erst bei etwa −39 °C fest wird',
        'Wasser, das bei 0 °C gefriert',
        'Speiseöl, das bei tiefer Temperatur dickflüssig wird und erstarrt',
      ],
      solution: 'Alkohol als Thermometerflüssigkeit für tiefe Temperaturen',
      expl: 'Bei −40 °C ist Quecksilber (Erstarrungstemperatur etwa −39 °C) bereits fest, Wasser längst Eis. Alkohol bleibt bis etwa −114 °C flüssig.',
      fw: 'Die Füllung eines Flüssigkeitsthermometers muss im ganzen Messbereich flüssig sein. Alkohol eignet sich für tiefe Temperaturen, Quecksilber für höhere Temperaturen bis über 300 °C.',
    }),
  // Fixpunkte
  (rng) =>
    mc(rng, {
      key: 'ph:k6:lb3:thermo:fixpunkte',
      q: 'Auf welchen beiden Fixpunkten beruht die Celsius-Skala?',
      right: 'Schmelztemperatur von Eis (0 °C) und Siedetemperatur von Wasser (100 °C) bei Normaldruck',
      wrong: [
        'Schmelztemperatur von Eis (0 °C) und Körpertemperatur (37 °C)',
        'Gefrierpunkt von Quecksilber (0 °C) und Siedepunkt von Alkohol (100 °C)',
        'Tiefster und höchster Wert, der je auf der Erde gemessen wurde',
      ],
      solution: 'Celsius-Skala: Eispunkt 0 °C, Siedepunkt 100 °C',
      expl: 'Anders Celsius legte die Skala zwischen zwei gut reproduzierbaren Vorgängen fest und teilte den Abstand in 100 gleiche Teile.',
      fw: 'Ein Thermometer wird geeicht, indem man den Stand der Flüssigkeit in schmelzendem Eis und in siedendem Wasser markiert. Den Abstand teilt man in 100 gleiche Teile, ein Teil entspricht 1 °C.',
    }),
  // Geräte
  (rng) =>
    pairs(rng, {
      key: 'ph:k6:lb3:thermo:geraete',
      q: 'Ordne jeder Messaufgabe das passende Thermometer zu.',
      rows: [
        ['Körpertemperatur eines Kindes messen', 'Fieberthermometer (35 °C bis 42 °C)'],
        ['Wasser im Kochtopf bis zum Sieden beobachten', 'Laborthermometer (−10 °C bis 110 °C)'],
        ['Lufttemperatur im Winter draußen messen', 'Außenthermometer (−30 °C bis 50 °C)'],
        ['Temperatur im Backofen prüfen', 'Backofenthermometer (bis etwa 300 °C)'],
      ],
      solution: 'Messbereich und Aufgabe müssen zusammenpassen',
      expl: 'Das Thermometer muss den erwarteten Temperaturbereich abdecken. Ein Fieberthermometer wäre im Backofen unbrauchbar, ein Backofenthermometer für Fieber viel zu grob.',
      fw: 'Jedes Thermometer hat einen Messbereich, in dem es zuverlässig arbeitet. Für feine Unterschiede wählt man einen kleinen Bereich mit feiner Skala, für große Bereiche eine gröbere Skala.',
    }),
  // Ordnen nach Temperatur
  () =>
    sortIt({
      key: 'ph:k6:lb3:thermo:haushaltsorte',
      q: 'Ordne diese Orte im Alltag nach zunehmender Temperatur (kältester zuerst).',
      ordered: ['Gefrierfach im Haushalt', 'Kühlschrank', 'Wohnzimmer im Winter', 'Menschlicher Körper'],
      solution: 'Gefrierfach (−18 °C), Kühlschrank (5 °C), Wohnzimmer (21 °C), Körper (37 °C)',
      expl: 'Im Gefrierfach herrschen etwa −18 °C, im Kühlschrank etwa 5 °C bis 7 °C, im Wohnzimmer etwa 21 °C und im Körperinneren etwa 37 °C.',
      fw: 'Typische Alltagstemperaturen helfen, Messwerte einzuschätzen. Zahlen wie −18 °C, 5 °C, 21 °C und 37 °C sollte man deshalb kennen.',
    }),
  // Temperaturänderung ablesen
  (rng) => {
    const cases = [
      { a: -4, b: 3, k: 'a', s: 'Morgens zeigt das Außenthermometer −4 °C, mittags 3 °C.' },
      { a: -7, b: -1, k: 'b', s: 'In der Nacht fällt die Anzeige auf −7 °C, am Vormittag steigt sie auf −1 °C.' },
      { a: -12, b: 5, k: 'c', s: 'Nach einem Wettersturz im Gebirge steigt die Temperatur von −12 °C auf 5 °C.' },
    ] as const
    const c = pick(rng, [...cases])
    const d = c.b - c.a
    return valueTask({
      question: `${c.s} Um wie viel °C ist es wärmer geworden?`,
      answerKind: 'integer',
      unit: '°C',
      value: d,
      solution: `Temperaturanstieg um ${d} °C (von ${c.a} °C auf ${c.b} °C)`,
      explanation: `Der Unterschied ergibt sich über den Nullpunkt hinweg: ${c.b} − (${c.a}) = ${d}. Die Anzeige ist um ${d} °C gestiegen.`,
      fachwissen: { text: 'Temperaturunterschiede berechnet man als Differenz der beiden Werte, auch wenn einer unter 0 °C liegt. Bei negativen Werten rechnet man Wert minus Startwert und beachtet die Vorzeichen.' },
      dedupeKey: `ph:k6:lb3:thermo:differenz:${c.k}`,
    })
  },
  // Minusgrade deuten
  (rng) =>
    mc(rng, {
      key: 'ph:k6:lb3:thermo:minus',
      q: 'Die Wettervorhersage meldet für die Nacht −3 °C. Was bedeutet das?',
      right: 'Die Temperatur liegt 3 Grad unter dem Gefrierpunkt von Wasser.',
      wrong: [
        'Die Temperatur liegt 3 Grad über dem Gefrierpunkt von Wasser.',
        'Das Wasser beginnt bei dieser Temperatur zu sieden.',
        'Es handelt sich um einen Messfehler, denn es gibt keine negativen Temperaturen.',
      ],
      solution: 'Minus 3 Grad Celsius liegt unter dem Gefrierpunkt',
      expl: 'Die Null der Celsius-Skala liegt beim Gefrierpunkt von Wasser. Negative Werte stehen darunter, hier also 3 Grad unter 0 °C.',
      fw: 'Auf der Celsius-Skala gibt es Werte unterhalb von 0 °C, sie werden mit einem Minuszeichen geschrieben. Wasser kann dort gefrieren, Eis taut nicht.',
    }),
)

// ─── LB3 · Temperatur und Teilchenbewegung (leeres Thema) ────────────────────

const teilchenbewegung: Topic['generate'] = mixedVariants(
  (rng) =>
    pairs(
      rng,
      {
        key: 'ph:k6:lb3:teilchen:ursachewirkung',
        q: 'Was geschieht mit den Teilchen? Ordne jeder Veränderung die passende Wirkung zu.',
        rows: [
          ['Tee wird heißer', 'Die Teilchen bewegen sich im Mittel schneller.'],
          ['Wasser wird im Kühlschrank abgekühlt', 'Die Teilchen bewegen sich im Mittel langsamer.'],
          ['Ein Eisenstab wird erhitzt', 'Die Teilchen schwingen stärker um ihre festen Plätze.'],
          ['Ein Gas wird erwärmt', 'Die Teilchen fliegen schneller und stoßen heftiger an die Behälterwand.'],
        ],
        solution: 'Höhere Temperatur bedeutet schnellere Teilchenbewegung, tiefere Temperatur langsamere',
        expl: 'In Flüssigkeiten und Gasen bewegen sich die Teilchen mit steigender Temperatur schneller, in Festkörpern schwingen sie stärker um feste Plätze.',
        fw: 'Alle Teilchen eines Stoffes sind ständig in Bewegung. Je höher die Temperatur, desto schneller bewegen sie sich im Mittel.',
      },
      true,
      { left: 'Veränderung', right: 'Wirkung auf die Teilchen' },
    ),
  (rng) =>
    mc(rng, {
      key: 'ph:k6:lb3:teilchen:mass',
      q: 'Was misst ein Thermometer auf der Ebene der Teilchen?',
      right: 'Wie schnell sich die Teilchen im Mittel bewegen',
      wrong: ['Wie viele Teilchen vorhanden sind', 'Wie groß die einzelnen Teilchen sind', 'Wie schwer der Körper insgesamt ist'],
      solution: 'Temperatur ist ein Maß für die mittlere Teilchenbewegung',
      expl: 'Mehr oder schwerere Teilchen ändern die Temperatur nicht. Entscheidend ist ihre mittlere Bewegung.',
      fw: 'Die Temperatur eines Körpers beschreibt, wie heftig sich seine Teilchen im Mittel bewegen. Anzahl, Größe und Masse der Teilchen sagen darüber nichts aus.',
    }),
  (rng) =>
    mc(rng, {
      key: 'ph:k6:lb3:teilchen:eisenstueck',
      q: 'Ein Eisenstück wird in der Flamme heiß. Was passiert dabei mit seinen Teilchen?',
      right: 'Sie schwingen stärker um ihre Plätze, bleiben selbst aber gleich groß.',
      wrong: [
        'Jedes einzelne Teilchen wird größer.',
        'Sie lösen sich aus dem Stück und fliegen frei durch den Raum.',
        'Sie werden leichter und schweben nach oben.',
      ],
      solution: 'Im heißen Festkörper schwingen die Teilchen stärker',
      expl: 'Beim Erhitzen ändert sich nur die Bewegung der Teilchen, nicht ihre Größe oder Masse.',
      fw: 'In einem Festkörper bleiben die Teilchen an ihren Plätzen und schwingen. Mit steigender Temperatur werden die Schwingungen heftiger.',
    }),
  () =>
    sortIt({
      key: 'ph:k6:lb3:teilchen:sortgeschw',
      q: 'Ordne die Wasserproben nach zunehmender mittlerer Teilchengeschwindigkeit (langsamste zuerst).',
      ordered: ['Eiswasser', 'Leitungswasser aus dem Hahn', 'Heißer Tee', 'Kochendes Nudelwasser'],
      solution: 'Eiswasser (0 °C), Leitungswasser (etwa 15 °C), Tee (etwa 70 °C), Nudelwasser (100 °C)',
      expl: 'Je höher die Temperatur, desto schneller bewegen sich die Teilchen im Mittel.',
      fw: 'Die mittlere Teilchengeschwindigkeit wächst mit der Temperatur. Auch im Eiswasser stehen die Teilchen aber nicht still.',
    }),
  () =>
    multi({
      key: 'ph:k6:lb3:teilchen:aussagen',
      q: 'Welche Aussagen über Temperatur und Teilchenbewegung sind richtig?',
      right: [
        'Bei höherer Temperatur sind die Teilchen im Mittel schneller.',
        'Auch in kaltem Wasser bewegen sich die Teilchen ständig.',
        'In heißem Wasser stoßen die Teilchen heftiger aneinander.',
      ],
      wrong: ['Bei 0 °C stehen die Teilchen von Wasser still.', 'Am Siedepunkt sind die Teilchen am größten.'],
      solution: 'Höhere Temperatur: schnellere Teilchen; Stillstand bei 0 °C gibt es nicht',
      expl: 'Bei 0 °C bewegen sich Wasserteilchen noch immer, und ihre Größe hängt nicht von der Temperatur ab.',
      fw: 'Stillstand der Teilchen gäbe es erst am absoluten Nullpunkt, den man nie ganz erreicht. Die Größe der Teilchen ändert sich mit der Temperatur nicht.',
    }),
  (rng) =>
    pairs(rng, {
      key: 'ph:k6:lb3:teilchen:beobachtung',
      q: 'Ordne jeder Alltagsbeobachtung die passende Erklärung mit dem Teilchenmodell zu.',
      rows: [
        ['Zucker löst sich in heißem Tee schneller als in Eiswasser', 'Die schnelleren Wasserteilchen stoßen häufiger und heftiger gegen die Zuckerkristalle.'],
        ['Nasse Wäsche trocknet an einem warmen Tag schneller', 'Mehr Wasserteilchen sind schnell genug, um die Flüssigkeit zu verlassen.'],
        ['Ein verschlossener Luftballon wird im Kühlschrank kleiner', 'Die langsameren Luftteilchen drücken schwächer gegen die Hülle.'],
        ['Ein Löffel in heißer Suppe wird auch am Griff warm', 'Die stark schwingenden Teilchen geben ihre Bewegung an die Nachbarn weiter.'],
      ],
      solution: 'Jede Beobachtung folgt aus der Teilchenbewegung bei der jeweiligen Temperatur',
      expl: 'Alle vier Erscheinungen lassen sich damit erklären, dass sich Teilchen bei hoher Temperatur schneller bewegen und ihre Bewegung weitergeben.',
      fw: 'Mit dem Teilchenmodell erklärt man, wie sich Temperatur im Alltag auswirkt. Schnelle Teilchen lösen Stoffe schneller, verlassen leichter die Oberfläche und geben ihre Bewegung beim Stoßen weiter.',
    }),
  (rng) =>
    withMeta(
      classifySlotsTask(rng, {
        question: 'Vergleiche mit Zimmertemperatur (20 °C): Sind die Teilchen im Mittel schneller oder langsamer?',
        slotLabels: ['schneller als bei 20 °C', 'langsamer als bei 20 °C'],
        itemLabels: [
          'Kochendes Nudelwasser',
          'Eiswürfel im Gefrierfach',
          'Luft an einem Wintertag mit −5 °C',
          'Luft an einem Hitzetag mit 35 °C',
          'Milch im Kühlschrank (6 °C)',
          'Wasser in der Heizungsleitung (60 °C)',
        ],
        correctSlots: [0, 1, 1, 0, 1, 0],
        solution: 'Wärmer als 20 °C: schnellere Teilchen; kälter als 20 °C: langsamere Teilchen',
        explanation: 'Es kommt nur darauf an, ob die Temperatur über oder unter 20 °C liegt.',
        fachwissen: { text: 'Die Teilchenbewegung folgt der Temperatur. Ist ein Körper wärmer als sein Vergleichswert, sind seine Teilchen im Mittel schneller.' },
      }),
      'ph:k6:lb3:teilchen:klassifizieren',
      'Die Teilchenbewegung folgt der Temperatur. Ist ein Körper wärmer als sein Vergleichswert, sind seine Teilchen im Mittel schneller.',
    ),
  (rng) =>
    mc(rng, {
      key: 'ph:k6:lb3:teilchen:mischung',
      q: 'Heißes (80 °C) und kaltes Wasser (20 °C) werden zusammengegossen. Was geschieht auf der Ebene der Teilchen?',
      right: 'Schnelle Teilchen geben beim Zusammenstoßen Bewegung an langsame ab, bis alle im Mittel gleich schnell sind.',
      wrong: [
        'Die heißen Teilchen bleiben heiß und die kalten kalt, nur ihre Plätze tauschen sich.',
        'Die kalten Teilchen werden schneller, aber die heißen verlieren nichts.',
        'Die Teilchen beider Portionen stoßen sich ab und mischen sich nicht.',
      ],
      solution: 'Beim Mischen gleicht sich die Teilchenbewegung durch Stöße an',
      expl: 'Bei jedem Stoß verliert das schnellere Teilchen meist etwas Bewegung, das langsamere gewinnt welche. So entsteht eine mittlere Temperatur.',
      fw: 'Beim Mischen verschiedener Temperaturen gleichen die Stöße der Teilchen die Bewegung aus. Es entsteht eine Mischtemperatur zwischen beiden Anfangswerten.',
    }),
  (rng) => {
    const cases = [
      { a: 90, b: 30, k: 'a', s: 'In einer Schüssel werden 1 Liter Wasser von 90 °C und 1 Liter Wasser von 30 °C gemischt.' },
      { a: 70, b: 20, k: 'b', s: 'Ein Becher mit 200 ml Tee von 70 °C wird mit 200 ml Wasser von 20 °C aufgefüllt.' },
      { a: 55, b: 15, k: 'c', s: 'Für ein Bad mischt man 50 Liter Wasser von 55 °C mit 50 Liter Wasser von 15 °C.' },
    ] as const
    const c = pick(rng, [...cases])
    const m = (c.a + c.b) / 2
    return valueTask({
      question: `${c.s} Der Wärmeverlust an die Umgebung ist vernachlässigbar. Welche Mischtemperatur stellt sich ein?`,
      answerKind: 'integer',
      unit: '°C',
      value: m,
      solution: `Mischtemperatur ${m} °C bei gleichen Mengen ${c.a} °C und ${c.b} °C`,
      explanation: `Bei gleich großen Mengen liegt die Mischtemperatur in der Mitte: (${c.a} °C + ${c.b} °C) : 2 = ${m} °C.`,
      fachwissen: { text: 'Mischt man gleich große Wassermengen unterschiedlicher Temperatur, so stellt sich als Mischtemperatur der Mittelwert ein. Die schnelleren Teilchen geben so viel Bewegung ab, wie die langsameren aufnehmen.' },
      dedupeKey: `ph:k6:lb3:teilchen:mischtemp:${c.k}`,
    })
  },
  (rng) =>
    mc(rng, {
      key: 'ph:k6:lb3:teilchen:minus50',
      q: 'Ein Stück Metall wird auf −50 °C abgekühlt. Was lässt sich über seine Teilchen sagen?',
      right: 'Sie bewegen sich weiterhin, nur langsamer als bei Zimmertemperatur.',
      wrong: [
        'Sie stehen vollständig still.',
        'Sie bewegen sich schneller, weil Metall in der Kälte aktiver wird.',
        'Sie verlassen den Festkörper und verdampfen.',
      ],
      solution: 'Auch bei −50 °C schwingen die Teilchen noch',
      expl: 'Die Teilchenbewegung hört erst am absoluten Nullpunkt (−273 °C) praktisch auf, und der ist weit entfernt.',
      fw: 'Mit sinkender Temperatur werden die Teilchenbewegungen schwächer, hören aber nicht auf. Der tiefste mögliche Wert liegt bei etwa −273 °C.',
    }),
  () =>
    sortIt({
      key: 'ph:k6:lb3:teilchen:nagel',
      q: 'Ein glühend heißer Nagel wird in kaltes Wasser getaucht. Bringe die Vorgänge in die richtige Reihenfolge.',
      ordered: [
        'Die Teilchen im Nagel schwingen heftig.',
        'Sie stoßen an die Wasserteilchen am Nagelrand.',
        'Die Wasserteilchen werden schneller.',
        'Die Teilchen im Nagel schwingen schwächer, der Nagel wird kühler.',
      ],
      solution: 'Heftig schwingen, anstoßen, Wasser wird schneller, Nagel kühlt ab',
      expl: 'Die Bewegung geht von den schnellen Nagelteilchen durch Stöße auf das Wasser über, bis der Nagel abgekühlt ist.',
      fw: 'Wärme überträgt sich durch Stöße zwischen Teilchen. Dabei gibt der heißere Körper Bewegung ab und der kältere nimmt sie auf.',
    }),
  (rng) =>
    mc(rng, {
      key: 'ph:k6:lb3:teilchen:tinte',
      q: 'Im Vergleich zweier Wassergläser von 10 °C und 60 °C verteilt sich ein Tintentropfen im warmen Glas deutlich schneller. Was unterscheidet die beiden Gläser auf der Ebene der Teilchen?',
      right: 'Die Wasserteilchen im warmen Glas bewegen sich im Mittel schneller; Zahl und Größe der Teilchen sind gleich geblieben.',
      wrong: [
        'Im warmen Glas gibt es mehr Wasserteilchen, die die Tinte verteilen.',
        'Die Wasserteilchen im warmen Glas sind größer und stoßen deshalb häufiger an die Tinte.',
        'Im kalten Glas stehen die Wasserteilchen still, im warmen bewegen sie sich.',
      ],
      solution: 'Temperaturunterschied: nur die mittlere Teilchengeschwindigkeit ist verschieden',
      expl: 'Beim Erwärmen ändert sich nur die Bewegung der Teilchen, nicht ihre Zahl oder Größe. Auch im kalten Glas bewegen sich die Teilchen, nur langsamer.',
      fw: 'Die Temperatur ist ein Maß für die mittlere Bewegung der Teilchen. Schnellere Teilchen stoßen häufiger und heftiger an andere Teilchen, deshalb laufen Vermischungsvorgänge in der Wärme schneller ab.',
    }),
)

// ─── LB3 · Celsius und Kelvin (Ergänzung) ────────────────────────────────────

const KELVIN_FW =
  'Die Kelvin-Skala hat dieselben Gradabstände wie die Celsius-Skala, beginnt aber am absoluten Nullpunkt. Mit T = ϑ + 273 K rechnet man (genauer: 273,15 K) von Celsius nach Kelvin um.'

const kelvinNeu: Topic['generate'] = mixedVariants(
  // Kelvin-Angaben auf Celsius-Achse
  (rng) => {
    const cases = [
      { k: 'alpen', s: 'Eine Wetterstation in den Alpen meldet ihre Messwerte in Kelvin.', items: [['a', '258 K', -15], ['b', '278 K', 5], ['c', '308 K', 35]] },
      { k: 'lager', s: 'Ein Forschungslager in der Arktis dokumentiert seine Temperaturen in Kelvin.', items: [['a', '248 K', -25], ['b', '288 K', 15], ['c', '298 K', 25]] },
    ] as const
    const c = pick(rng, [...cases])
    return numberLineMultiTask({
      question: `${c.s} Setze jede Angabe an die passende Stelle der Celsius-Achse.`,
      min: -30,
      max: 50,
      step: 10,
      items: c.items.map(([id, label, value]) => ({ id, label, value })),
      snap: 5,
      solution: c.items.map(([, label, value]) => `${label} = ${value} °C`).join('; '),
      explanation: `Von Kelvin nach Celsius rechnet man ϑ = T − 273: ${c.items.map(([, label, value]) => `${label} entspricht ${value} °C`).join(', ')}.`,
      instruction: 'Ziehe jede Kelvin-Angabe aus dem Feld auf die Celsius-Achse.',
      dedupeKey: `ph:k6:lb3:kelvin:achse-celsius:${c.k}`,
    })
  },
  // Celsius-Angaben auf Kelvin-Achse
  (rng) => {
    const cases = [
      { k: 'haus', s: 'Ein Thermometer zeigt Temperaturen zwischen 250 K und 330 K an. Es sollen Celsius-Angaben aus dem Haushalt eingetragen werden.', items: [['a', '5 °C', 278], ['b', '15 °C', 288], ['c', '25 °C', 298]] },
      { k: 'sommer', s: 'Auf einer Kelvin-Skala von 250 K bis 330 K sollen Celsius-Angaben vom Sommer und Winter eingetragen werden.', items: [['a', '−5 °C', 268], ['b', '35 °C', 308], ['c', '45 °C', 318]] },
    ] as const
    const c = pick(rng, [...cases])
    return numberLineMultiTask({
      question: c.s,
      min: 250,
      max: 330,
      step: 20,
      items: c.items.map(([id, label, value]) => ({ id, label, value })),
      snap: 2,
      solution: c.items.map(([, label, value]) => `${label} = ${value} K`).join('; '),
      explanation: `Von Celsius nach Kelvin rechnet man T = ϑ + 273: ${c.items.map(([, label, value]) => `${label} entspricht ${value} K`).join(', ')}.`,
      instruction: 'Ziehe jede Celsius-Angabe aus dem Feld auf die Kelvin-Achse.',
      dedupeKey: `ph:k6:lb3:kelvin:achse-kelvin:${c.k}`,
    })
  },
  (rng) =>
    mc(rng, {
      key: 'ph:k6:lb3:kelvin:nullpunkt',
      q: 'Welcher Celsius-Temperatur entspricht der absolute Nullpunkt (0 K)?',
      right: 'Etwa −273 °C',
      wrong: ['0 °C', 'Etwa −100 °C', 'Etwa −373 °C'],
      solution: 'Absoluter Nullpunkt: 0 K entspricht etwa −273 °C',
      expl: 'Es gilt ϑ = T − 273. Für T = 0 K ergibt sich ϑ = −273 °C.',
      fw: 'Der absolute Nullpunkt ist die tiefste denkbare Temperatur. Bei 0 K ist die Bewegung der Teilchen am geringsten, sie lässt sich praktisch nie ganz erreichen.',
    }),
  (rng) =>
    mc(rng, {
      key: 'ph:k6:lb3:kelvin:nichtnegativ',
      q: 'Warum gibt es auf der Kelvin-Skala keine negativen Temperaturen?',
      right: 'Die Skala beginnt am absoluten Nullpunkt, kälter als dort kann es nicht werden.',
      wrong: [
        'Die Skala beginnt beim Gefrierpunkt von Wasser.',
        'Ein Kelvin ist so klein, dass negative Werte nicht mehr auffallen.',
        'Kelvin gilt nur für Gase, die nie sehr kalt werden.',
      ],
      solution: 'Kelvin-Skala ohne negative Werte, weil 0 K der Nullpunkt ist',
      expl: 'Der Nullpunkt der Kelvin-Skala ist der tiefstmögliche Wert. Alle Temperaturen liegen darüber, also sind sie positiv.',
      fw: 'Auf der Celsius-Skala wurde der Nullpunkt willkürlich beim Gefrierpunkt von Wasser gewählt. Die Kelvin-Skala nutzt dagegen die natürliche Untergrenze, den absoluten Nullpunkt.',
    }),
  // Temperaturdifferenz gleich in K und °C
  (rng) => {
    const cases = [
      { k: 'a', s: 'Wasser wird von 285 K auf 315 K erwärmt. Um wie viel °C steigt die Temperatur?', v: 30, u: '°C', l: 'Anstieg um 30 °C beim Erwärmen von 285 K auf 315 K' },
      { k: 'b', s: 'Ein Stoff kühlt von 350 K auf 290 K ab. Um wie viel °C sinkt die Temperatur?', v: 60, u: '°C', l: 'Abkühlung um 60 °C von 350 K auf 290 K' },
      { k: 'c', s: 'Ein Zimmer wird von 18 °C auf 23 °C geheizt. Um wie viel K nimmt die Temperatur zu?', v: 5, u: 'K', l: 'Zunahme um 5 K beim Heizen von 18 °C auf 23 °C' },
    ] as const
    const c = pick(rng, [...cases])
    return valueTask({
      question: c.s,
      answerKind: 'integer',
      unit: c.u,
      value: c.v,
      solution: c.l,
      explanation: `Ein Kelvin ist genauso groß wie ein Grad Celsius, deshalb ist die Änderung in beiden Einheiten gleich: ${c.v} ${c.u}.`,
      fachwissen: { text: 'Temperaturunterschiede sind in K und in °C gleich groß, da beide Skalen gleiche Abstände haben. Nur die Nullpunkte liegen 273 Einheiten auseinander.' },
      dedupeKey: `ph:k6:lb3:kelvin:differenz:${c.k}`,
    })
  },
  // Kelvin -> Celsius an realen Stoffen
  (rng) => {
    const cases = [
      { k: 'stickstoff', s: 'Flüssiger Stickstoff siedet bei 77 K. Welche Siedetemperatur ist das in °C?', c: -196, l: 'Stickstoff siedet bei −196 °C' },
      { k: 'helium', s: 'Flüssiges Helium siedet bei 4 K, einer der tiefsten Siedetemperaturen aller Stoffe. Gib sie in °C an.', c: -269, l: 'Helium siedet bei −269 °C' },
      { k: 'trockeneis', s: 'Trockeneis (festes Kohlenstoffdioxid) geht bei 195 K in den gasförmigen Zustand über. Wie viel °C sind das?', c: -78, l: 'Trockeneis sublimiert bei −78 °C' },
    ] as const
    const c = pick(rng, [...cases])
    return valueTask({
      question: c.s,
      answerKind: 'integer',
      unit: '°C',
      value: c.c,
      solution: c.l,
      explanation: `ϑ = T − 273: Das Ergebnis ist ${c.c} °C. Es liegt tief unter dem Gefrierpunkt von Wasser.`,
      fachwissen: { text: KELVIN_FW },
      dedupeKey: `ph:k6:lb3:kelvin:stoff-kc:${c.k}`,
    })
  },
  // Celsius -> Kelvin an realen Stoffen
  (rng) => {
    const cases = [
      { k: 'blei', s: 'Blei schmilzt bei 327 °C. Gib die Schmelztemperatur in Kelvin an.', v: 600, l: 'Blei schmilzt bei 600 K' },
      { k: 'quecksilber', s: 'Quecksilber siedet bei 357 °C. Wie hoch ist diese Siedetemperatur in Kelvin?', v: 630, l: 'Quecksilber siedet bei 630 K' },
      { k: 'antarktis', s: 'In der Antarktis wurde einmal eine Rekordkälte von −89 °C gemessen. Wie viel Kelvin sind das?', v: 184, l: 'Antarktis-Rekord entspricht 184 K' },
    ] as const
    const c = pick(rng, [...cases])
    return valueTask({
      question: c.s,
      answerKind: 'integer',
      unit: 'K',
      value: c.v,
      solution: c.l,
      explanation: `T = ϑ + 273: Das ergibt ${c.v} K.`,
      fachwissen: { text: KELVIN_FW },
      dedupeKey: `ph:k6:lb3:kelvin:stoff-ck:${c.k}`,
    })
  },
  (rng) =>
    mc(rng, {
      key: 'ph:k6:lb3:kelvin:schreibweise',
      q: 'Welche Schreibweise für eine Temperatur von 293 Kelvin ist richtig?',
      right: '293 K',
      wrong: ['293 °K', '293 Grad Kelvin', '293 ° K'],
      solution: 'Richtige Schreibweise: 293 K ohne Gradzeichen',
      expl: 'Kelvin wird ohne Gradzeichen geschrieben: Das Symbol der Einheit ist K.',
      fw: 'Die Einheit Kelvin hat das Zeichen K und wird ohne Gradzeichen geschrieben. Bei Celsius dagegen steht °C.',
    }),
  (rng) =>
    pairs(rng, {
      key: 'ph:k6:lb3:kelvin:zuordnung',
      q: 'Ordne jeder Kelvin-Angabe die passende Bedeutung zu.',
      rows: [
        ['0 K', 'Tiefstmögliche Temperatur (absoluter Nullpunkt)'],
        ['273 K', 'Eis schmilzt bei Normaldruck'],
        ['293 K', 'Angenehme Zimmertemperatur von 20 °C'],
        ['373 K', 'Wasser siedet bei Normaldruck'],
      ],
      solution: '0 K Nullpunkt, 273 K Schmelzen, 293 K Zimmer, 373 K Sieden',
      expl: 'Umrechnung mit T = ϑ + 273: 0 °C sind 273 K, 20 °C sind 293 K und 100 °C sind 373 K.',
      fw: 'Wichtige Fixpunkte in Kelvin sind 273 K für die Schmelztemperatur von Eis und 373 K für die Siedetemperatur von Wasser. Der Nullpunkt der Skala liegt bei 0 K.',
    }),
  (rng) => {
    const cases = [
      { k: 'a', ordered: ['263 K', '−5 °C', '280 K', '10 °C'], l: '263 K (−10 °C) < −5 °C < 280 K (7 °C) < 10 °C' },
      { k: 'b', ordered: ['20 °C', '300 K', '35 °C', '310 K'], l: '20 °C < 300 K (27 °C) < 35 °C < 310 K (37 °C)' },
    ] as const
    const c = pick(rng, [...cases])
    return sortIt({
      key: `ph:k6:lb3:kelvin:sortgemischt:${c.k}`,
      q: 'Rechne in dieselbe Einheit um und ordne die Temperaturen nach zunehmender Höhe (kälteste zuerst).',
      ordered: [...c.ordered],
      solution: c.l,
      expl: 'Wandle alle Werte in °C um (ϑ = T − 273) oder alle in Kelvin (T = ϑ + 273). Danach lassen sie sich vergleichen.',
      fw: 'Temperaturen in verschiedenen Einheiten kann man erst vergleichen, wenn man sie in dieselbe Einheit umgerechnet hat. Eine Zahl in Kelvin ist dabei immer um 273 größer als die Zahl in Celsius.',
    })
  },
  () =>
    multi({
      key: 'ph:k6:lb3:kelvin:aussagen',
      q: 'Welche Aussagen über die Kelvin-Skala sind richtig?',
      right: [
        'Eine Temperaturänderung von 1 °C entspricht 1 K.',
        'Der absolute Nullpunkt liegt bei etwa −273 °C.',
        'Temperaturen in Kelvin sind nie negativ.',
      ],
      wrong: ['Ein Kelvin ist viel kleiner als ein Grad Celsius.', 'Wasser siedet bei 100 K.'],
      solution: 'Gleiche Gradabstände, Nullpunkt bei −273 °C, keine negativen Kelvinwerte',
      expl: 'Wasser siedet bei 100 °C, also bei 373 K. Die Abstände auf beiden Skalen sind gleich groß.',
      fw: 'Celsius- und Kelvin-Skala unterscheiden sich nur in der Lage des Nullpunkts. Ein Kelvin ist genauso groß wie ein Grad Celsius.',
    }),
  (rng) =>
    mc(rng, {
      key: 'ph:k6:lb3:kelvin:namensgeber',
      q: 'Nach wem ist die Temperatureinheit Kelvin benannt?',
      right: 'William Thomson, Lord Kelvin',
      wrong: ['Anders Celsius', 'Daniel Fahrenheit', 'James Watt'],
      solution: 'Kelvin ist nach Lord Kelvin benannt',
      expl: 'Celsius und Fahrenheit haben eigene Skalen geschaffen. Die absolute Skala geht auf Lord Kelvin zurück.',
      fw: 'Der britische Physiker William Thomson (Lord Kelvin) entwickelte im 19. Jahrhundert die absolute Temperaturskala. Die Einheit Kelvin ist nach ihm benannt.',
    }),
)

// ─── LB3 · Wärmeausdehnung (Ergänzung) ───────────────────────────────────────

const ausdehnungNeu: Topic['generate'] = mixedVariants(
  (rng) =>
    mc(rng, {
      key: 'ph:k6:lb3:ausdehnung:bruecke',
      q: 'An Autobahnbrücken sieht man Übergänge mit ineinandergreifenden Metallzähnen. Wozu dienen sie?',
      right: 'Die Brücke wird im Sommer länger und im Winter kürzer; die Zähne gleichen das aus.',
      wrong: [
        'Sie sorgen dafür, dass Regenwasser abfließen kann.',
        'Sie machen die Fahrbahn rutschfest.',
        'Sie leiten Strom für die Beleuchtung weiter.',
      ],
      solution: 'Dehnungsfugen gleichen die Längenänderung der Brücke aus',
      expl: 'Stahl und Beton ändern ihre Länge mit der Temperatur. Ohne Dehnungsfugen entstünden große Spannungen.',
      fw: 'Bauwerke dehnen sich bei Wärme aus und ziehen sich bei Kälte zusammen. Dehnungsfugen schaffen Platz für diese Längenänderung.',
    }),
  (rng) =>
    mc(rng, {
      key: 'ph:k6:lb3:ausdehnung:glasdeckel',
      q: 'Ein festsitzender Metalldeckel lässt sich leichter lösen, wenn man ihn kurz unter heißes Wasser hält. Warum?',
      right: 'Das Metall erwärmt sich schneller und dehnt sich stärker aus als das Glas; der Deckel wird weiter.',
      wrong: [
        'Das Metall wird durch die Wärme weich und gibt nach.',
        'Das Glas zieht sich beim Erwärmen zusammen und gibt den Deckel frei.',
        'Die Luft im Glas wird leichter und hebt den Deckel an.',
      ],
      solution: 'Der heiße Metalldeckel wird weiter und sitzt lockerer',
      expl: 'Metall leitet Wärme gut und dehnt sich bei Erwärmung stärker aus als Glas, also vergrößert sich der Deckel.',
      fw: 'Verschiedene Stoffe dehnen sich bei gleicher Erwärmung unterschiedlich stark aus. Metalle dehnen sich meist stärker aus als Glas.',
    }),
  (rng) =>
    mc(rng, {
      key: 'ph:k6:lb3:ausdehnung:glasriss',
      q: 'Warum kann ein dickes Trinkglas springen, wenn man plötzlich kochendes Wasser hineingießt?',
      right: 'Die Innenseite dehnt sich sofort aus, die kalte Außenseite noch nicht; dadurch entstehen Spannungen.',
      wrong: [
        'Das Glas zieht sich durch die Hitze zusammen und reißt.',
        'Der Wasserdampf sprengt das Glas von innen auf.',
        'Die Außenseite dehnt sich zuerst aus, die Innenseite bleibt noch kalt.',
      ],
      solution: 'Ungleichmäßige Ausdehnung im Glas erzeugt Spannungen',
      expl: 'Glas leitet Wärme schlecht. Die innere Schicht wird heiß und dehnt sich aus, die äußere bleibt kalt und wird auseinandergedrückt.',
      fw: 'Dehnen sich verschiedene Teile eines Körpers unterschiedlich stark aus, entstehen im Material Spannungen. Hitzebeständiges Glas dehnt sich sehr wenig aus und springt deshalb nicht.',
    }),
  (rng) =>
    mc(rng, {
      key: 'ph:k6:lb3:ausdehnung:loch',
      q: 'In eine Metallplatte ist ein rundes Loch gebohrt. Die Platte wird gleichmäßig erwärmt. Was geschieht mit dem Loch?',
      right: 'Das Loch wird größer, so als würde man ein Foto vergrößern.',
      wrong: [
        'Das Loch wird kleiner, weil das Metall nach innen wächst.',
        'Das Loch bleibt gleich groß.',
        'Das Loch wird nur in einer Richtung größer.',
      ],
      solution: 'Das Loch in einer erwärmten Platte wird größer',
      expl: 'Die Platte dehnt sich in alle Richtungen aus, auch das Loch vergrößert sich mit.',
      fw: 'Bei Erwärmung dehnt sich ein Körper so aus, als würde man ihn maßstabsgetreu vergrößern. Auch Löcher und Hohlräume werden dabei größer.',
    }),
  (rng) =>
    mc(rng, {
      key: 'ph:k6:lb3:ausdehnung:heizung',
      q: 'Warum hat eine Zentralheizung ein Ausdehnungsgefäß?',
      right: 'Das Heizungswasser dehnt sich beim Aufheizen aus und braucht zusätzlichen Platz.',
      wrong: [
        'Damit die Luft aus dem Wasser entweichen kann.',
        'Damit das Wasser schneller heiß wird.',
        'Damit der Brenner kühler bleibt.',
      ],
      solution: 'Ausdehnungsgefäß nimmt zusätzliches Heizungswasser auf',
      expl: 'Wasser nimmt bei Erwärmung ein größeres Volumen ein. Ohne Ausdehnungsgefäß würde der Druck in den Rohren gefährlich steigen.',
      fw: 'Auch Flüssigkeiten dehnen sich bei Erwärmung aus, meist stärker als feste Körper. In geschlossenen Systemen braucht die Flüssigkeit deshalb Ausweichraum.',
    }),
  (rng) =>
    pairs(
      rng,
      {
        key: 'ph:k6:lb3:ausdehnung:wirkung',
        q: 'Welche Wirkung hat die Temperaturänderung? Ordne zu.',
        rows: [
          ['Stromleitung im heißen Hochsommer', 'Die Seile werden länger und hängen stärker durch.'],
          ['Betonstraße mit Fugen zwischen den Platten', 'Die Platten können sich bei Hitze ausdehnen, ohne zu reißen.'],
          ['Eisenbahnschienen im strengen Frost', 'Die Schienen ziehen sich zusammen, die Spalte werden größer.'],
          ['Verschlossene Plastikflasche mit Luft in der Sonne', 'Die Luft dehnt sich aus und wölbt die Flasche.'],
        ],
        solution: 'Wärme dehnt aus, Kälte zieht zusammen',
        expl: 'Alle vier Fälle zeigen: Bei Erwärmung nimmt Länge oder Volumen zu, bei Abkühlung ab.',
        fw: 'Feste Körper, Flüssigkeiten und Gase ändern ihre Größe mit der Temperatur. Bei Gasen ist die Wirkung besonders groß.',
      },
      true,
      { left: 'Situation', right: 'Folge' },
    ),
  () =>
    sortIt({
      key: 'ph:k6:lb3:ausdehnung:stoffe',
      q: 'Ordne nach der Stärke der Ausdehnung bei gleicher Erwärmung und gleichem Anfangsvolumen (schwächste zuerst).',
      ordered: ['Stahlstab', 'Alkohol im Thermometer', 'Luft in einer Spritze'],
      solution: 'Stahl dehnt sich am wenigsten aus, Alkohol stärker, Luft am stärksten',
      expl: 'Feste Körper dehnen sich wenig aus, Flüssigkeiten deutlich stärker, Gase am stärksten.',
      fw: 'Bei gleicher Erwärmung dehnen sich Gase am stärksten aus, Flüssigkeiten weniger und feste Körper am wenigsten. Deshalb eignen sich Flüssigkeiten gut für Thermometer.',
    }),
  (rng) => {
    const cases = [
      { k: 'a', s: 'Ein 10 m langer Stahlträger wird bei Erwärmung um 50 K um 6 mm länger. Wie viel mm verlängert sich ein 30 m langer Stahlträger bei gleicher Erwärmung?', v: 18, l: '30 m Stahl: 18 mm Verlängerung bei 50 K', e: 'Die Länge ist dreimal so groß, also ist auch die Verlängerung dreimal so groß: 3 · 6 mm = 18 mm.' },
      { k: 'b', s: 'Eine 5 m lange Aluminiumstange wird bei Erwärmung um 50 K um 6 mm länger. Um wie viel mm verlängert sie sich bei Erwärmung um 100 K?', v: 12, l: '5 m Aluminium: 12 mm Verlängerung bei 100 K', e: 'Die doppelte Temperaturerhöhung bewirkt die doppelte Verlängerung: 2 · 6 mm = 12 mm.' },
      { k: 'c', s: 'Eine 4 m lange Zinkblechbahn wird bei Erwärmung um 50 K um 6 mm länger. Wie viel mm sind es bei Erwärmung um 25 K?', v: 3, l: '4 m Zink: 3 mm Verlängerung bei 25 K', e: 'Die halbe Temperaturerhöhung ergibt die halbe Verlängerung: 6 mm : 2 = 3 mm.' },
    ] as const
    const c = pick(rng, [...cases])
    return valueTask({
      question: c.s,
      answerKind: 'integer',
      unit: 'mm',
      value: c.v,
      solution: c.l,
      explanation: c.e,
      fachwissen: { text: 'Die Längenänderung eines Stabes ist proportional zur Anfangslänge und zur Temperaturänderung: doppelte Länge bedeutet doppelte Verlängerung, doppelte Erwärmung ebenfalls. Wie stark sich ein Stab verlängert, hängt außerdem vom Stoff ab.' },
      dedupeKey: `ph:k6:lb3:ausdehnung:laenge:${c.k}`,
    })
  },
  () =>
    barChartTask({
      question:
        'Vier Stangen von je 20 m Länge werden um 50 K erwärmt. Sie verlängern sich um:\n• Aluminium: 24 mm\n• Zink: 30 mm\n• Stahl: 12 mm\n• Glas: 9 mm\nStelle die Verlängerungen in einem Säulendiagramm dar.',
      categories: ['Aluminium', 'Zink', 'Stahl', 'Glas'],
      data: [24, 30, 12, 9],
      yMax: 30,
      step: 3,
      yLabel: 'Verlängerung in mm',
      solution: 'Aluminium 24 mm, Zink 30 mm, Stahl 12 mm, Glas 9 mm',
      explanation: 'Zink dehnt sich am stärksten aus, Glas am wenigsten. Stahl und Glas liegen weit unter Aluminium.',
      dedupeKey: 'ph:k6:lb3:ausdehnung:balken',
    }),
  () =>
    withMeta(
      coordinateDrawTask({
        question:
          'Ein 16 m langer Stahlträger wird je 10 K Erwärmung um etwa 2 mm länger. Zeichne im Diagramm die Strecke vom Ursprung bis zum Punkt für 40 K Erwärmung. Waagerecht: Erwärmung in Schritten von 10 K (3 bedeutet 30 K). Senkrecht: Verlängerung in mm.',
        solutionScene: {
          xRange: [0, 6],
          yRange: [0, 10],
          snap: 'integer',
          objects: [{ id: 's1', kind: 'segment', x1: 0, y1: 0, x2: 4, y2: 8 }],
        },
        allowedTools: ['select', 'segment', 'delete'],
        snap: 'integer',
        solution: 'Strecke von (0 | 0) bis (4 | 8)',
        explanation: 'Bei 40 K sind es viermal 2 mm, also 8 mm. Die Punkte liegen auf einer Geraden durch den Ursprung, denn die Verlängerung ist proportional zur Erwärmung.',
        instruction: 'Zeichne die Strecke mit dem Streckenwerkzeug.',
      }),
      'ph:k6:lb3:ausdehnung:diagramm',
      'Die Längenänderung eines festen Körpers wächst proportional mit der Temperaturänderung. Im Diagramm entsteht dann eine Gerade durch den Ursprung.',
    ),
  () =>
    multi({
      key: 'ph:k6:lb3:ausdehnung:massnahmen',
      q: 'Welche Maßnahmen berücksichtigen die Wärmeausdehnung?',
      right: [
        'Fugen zwischen Betonplatten einer Straße',
        'Stromleitungen mit etwas Durchhang aufhängen',
        'Ausdehnungsgefäß in der Heizungsanlage',
      ],
      wrong: ['Dämmplatten an der Hauswand anbringen', 'Weiße Farbe auf dem Dach auftragen'],
      solution: 'Fugen, Durchhang und Ausdehnungsgefäß schaffen Platz für Ausdehnung',
      expl: 'Dämmung und weißer Anstrich begrenzen die Erwärmung, schaffen aber keinen Platz für Ausdehnung.',
      fw: 'Bei technischen Konstruktionen plant man Spielraum für die Wärmeausdehnung ein, etwa durch Fugen oder Ausdehnungsgefäße. Fehlt er, entstehen Risse oder Verformungen.',
    }),
)

// ─── LB3 · Anomalie des Wassers (leeres Thema) ───────────────────────────────

/** Mehrvolumen von 1 kg Wasser gegenüber 4 °C in Einheiten von 0,01 cm³ (gerundet), 0 bis 8 °C. */
const ANOMALIE_DELTA_V = [13, 7, 3, 1, 0, 1, 3, 7, 12] as const

const anomalie: Topic['generate'] = mixedVariants(
  (rng) =>
    pairs(
      rng,
      {
        key: 'ph:k6:lb3:anomalie:zufrieren',
        q: 'Ein tiefer See kühlt im Herbst und Winter ab. Ordne jeder Ursache die passende Wirkung zu.',
        rows: [
          ['Das Oberflächenwasser kühlt unter 4 °C ab', 'Es wird leichter und bleibt oben.'],
          ['Das Oberflächenwasser erreicht genau 4 °C', 'Es hat die größte Dichte und sinkt nach unten.'],
          ['Die Oberfläche kühlt auf 0 °C ab', 'Eis bildet sich und schwimmt als Decke.'],
          ['Eine Eisdecke bedeckt den See', 'Sie isoliert, das Wasser darunter kühlt kaum weiter ab.'],
        ],
        solution: 'Seen frieren von oben zu, weil Wasser bei 4 °C am dichtesten ist und Eis schwimmt',
        expl: 'Wasser ist bei 4 °C am dichtesten. Kälteres Wasser ist leichter und bleibt an der Oberfläche, wo es zu Eis gefriert.',
        fw: 'Wasser hat bei 4 °C seine größte Dichte. Deshalb sinkt 4 °C kaltes Wasser ab, kälteres Wasser bleibt oben und gefriert zuerst.',
      },
      true,
    ),
  (rng) =>
    pairs(
      rng,
      {
        key: 'ph:k6:lb3:anomalie:frost',
        q: 'Gefrierendes Wasser dehnt sich aus. Ordne jeder Situation die Folge zu.',
        rows: [
          ['Eine bis zum Rand gefüllte Glasflasche kommt ins Gefrierfach', 'Die Flasche platzt.'],
          ['Wasser in einer Gesteinsspalte gefriert', 'Der Fels wird gesprengt (Frostsprengung).'],
          ['Eine unbeheizte Wasserleitung friert im Winter ein', 'Das Rohr reißt.'],
          ['Eine halb volle Flasche kommt ins Gefrierfach', 'Das Eis hat Platz, die Flasche bleibt ganz.'],
        ],
        solution: 'Eis braucht etwa 9 Prozent mehr Platz als das Wasser, aus dem es entsteht',
        expl: 'Eis hat ein größeres Volumen als die gleiche Masse flüssigen Wassers. Fehlt der Platz, entstehen große Kräfte.',
        fw: 'Beim Gefrieren nimmt das Volumen von Wasser um etwa 9 Prozent zu. Die entstehenden Kräfte können Flaschen, Rohre und sogar Felsen sprengen.',
      },
      true,
      { left: 'Situation', right: 'Folge' },
    ),
  (rng) => {
    const cases = [
      { k: 'a', s: 'In einer Eiswürfelform gefrieren 460 g Wasser (Volumen 460 cm³) zu Eis mit der Dichte 0,92 g/cm³. Wie viel cm³ Volumen hat das Eis?', v: 500, l: 'Aus 460 g Wasser entstehen 500 cm³ Eis', e: 'V = m : ρ = 460 g : 0,92 g/cm³ = 500 cm³. Das Eis nimmt mehr Platz ein als das Wasser mit 460 cm³.' },
      { k: 'b', s: 'Eine Flasche enthält 920 g Wasser (920 cm³). Das Wasser gefriert zu Eis mit der Dichte 0,92 g/cm³. Um wie viel cm³ nimmt das Volumen zu?', v: 80, l: 'Die Volumenzunahme beträgt 80 cm³ bei 920 g Wasser', e: 'V(Eis) = 920 g : 0,92 g/cm³ = 1000 cm³. Die Zunahme ist 1000 cm³ − 920 cm³ = 80 cm³.' },
      { k: 'c', s: 'Aus 2000 cm³ Wasser entsteht Eis. Das Volumen nimmt beim Gefrieren um etwa 9 % zu. Um wie viel cm³ wächst es?', v: 180, l: '9 Prozent von 2000 cm³ sind 180 cm³ Mehrvolumen', e: '9 % von 2000 cm³ sind 0,09 · 2000 cm³ = 180 cm³.' },
    ] as const
    const c = pick(rng, [...cases])
    return valueTask({
      question: c.s,
      answerKind: 'integer',
      unit: 'cm³',
      value: c.v,
      solution: c.l,
      explanation: c.e,
      fachwissen: { text: 'Aus der Dichte folgt das Volumen: V = m : ρ. Eis hat mit etwa 0,92 g/cm³ eine kleinere Dichte als Wasser mit etwa 1,00 g/cm³, nimmt also bei gleicher Masse mehr Platz ein.' },
      dedupeKey: `ph:k6:lb3:anomalie:eisvolumen:${c.k}`,
    })
  },
  (rng) => {
    const cases = [
      { k: 'berg', s: 'Ein Eisberg hat ein Gesamtvolumen von 1000 m³. Etwa neun Zehntel davon liegen unter Wasser. Wie viele m³ ragen aus dem Wasser?', v: 100, u: 'm³', l: 'Über Wasser ragen etwa 100 m³ des 1000-m³-Eisbergs', e: 'Neun Zehntel liegen unter Wasser, also ragt ein Zehntel heraus: 1000 m³ : 10 = 100 m³.' },
      { k: 'wuerfel', s: 'Ein Eiswürfel mit 30 cm³ schwimmt in Wasser. Etwa ein Zehntel seines Volumens ragt heraus. Wie viele cm³ sind das?', v: 3, u: 'cm³', l: 'Aus dem Glas ragen etwa 3 cm³ des Eiswürfels', e: 'Ein Zehntel von 30 cm³ sind 3 cm³.' },
    ] as const
    const c = pick(rng, [...cases])
    return valueTask({
      question: c.s,
      answerKind: 'integer',
      unit: c.u,
      value: c.v,
      solution: c.l,
      explanation: c.e,
      fachwissen: { text: 'Eis schwimmt, weil seine Dichte kleiner ist als die von Wasser. Der Großteil, etwa neun Zehntel, liegt unter der Wasseroberfläche.' },
      dedupeKey: `ph:k6:lb3:anomalie:schwimmen:${c.k}`,
    })
  },
  (rng) =>
    mc(rng, {
      key: 'ph:k6:lb3:anomalie:temperatur4',
      q: 'Bei welcher Temperatur hat flüssiges Wasser (Normaldruck) seine größte Dichte?',
      right: 'Bei 4 °C',
      wrong: ['Bei 0 °C', 'Bei 10 °C', 'Bei 100 °C'],
      solution: 'Dichtemaximum von Wasser bei 4 °C',
      expl: 'Zwischen 0 °C und 4 °C zieht sich Wasser beim Erwärmen zusammen, darüber dehnt es sich aus. Bei 4 °C ist das Volumen am kleinsten.',
      fw: 'Wasser zeigt eine Anomalie: Seine Dichte ist bei 4 °C am größten. Bei höheren und bei tieferen Temperaturen ist sie kleiner.',
    }),
  (rng) =>
    mc(rng, {
      key: 'ph:k6:lb3:anomalie:eisschwimmt',
      q: 'Warum schwimmt Eis auf Wasser?',
      right: 'Eis hat eine kleinere Dichte als flüssiges Wasser, weil es mehr Volumen einnimmt.',
      wrong: [
        'Eis ist kälter und deshalb leichter.',
        'In Eis sind so viele Luftblasen, dass sie es nach oben tragen.',
        'Eis besteht aus anderen Teilchen als Wasser.',
      ],
      solution: 'Eis schwimmt wegen seiner kleineren Dichte',
      expl: 'Die Masse bleibt beim Gefrieren gleich, das Volumen wächst um etwa 9 %. Dadurch sinkt die Dichte auf etwa 0,92 g/cm³.',
      fw: 'Beim Gefrieren ordnen sich die Wasserteilchen zu einem lockeren Gitter mit mehr Zwischenraum. Die Dichte von Eis ist deshalb kleiner als die von Wasser.',
    }),
  (rng) =>
    mc(rng, {
      key: 'ph:k6:lb3:anomalie:seegrund',
      q: 'Ein tiefer See ist im Winter von einer Eisschicht bedeckt. Welche Temperatur hat das Wasser am Seegrund ungefähr?',
      right: 'Etwa 4 °C',
      wrong: ['Etwa 0 °C', 'Etwa 2 °C', 'Etwa 10 °C'],
      solution: 'Der Seegrund bleibt im Winter bei etwa 4 °C',
      expl: 'Das dichteste Wasser mit 4 °C sammelt sich am Grund. Darüber liegt kälteres, leichteres Wasser und die Eisdecke.',
      fw: 'Das 4 °C kalte Wasser ist am dichtesten und sinkt deshalb nach unten. Darum können Fische und Pflanzen am Grund auch bei Frost überleben.',
    }),
  (rng) =>
    mc(rng, {
      key: 'ph:k6:lb3:anomalie:zusammenziehen',
      q: 'Wasser von 0 °C wird langsam auf 4 °C erwärmt. Was geschieht mit seinem Volumen?',
      right: 'Es wird kleiner, das Wasser zieht sich zusammen.',
      wrong: [
        'Es wird größer, wie bei allen anderen Flüssigkeiten.',
        'Es bleibt genau gleich.',
        'Es verdampft zum Teil.',
      ],
      solution: 'Zwischen 0 °C und 4 °C schrumpft das Volumen beim Erwärmen',
      expl: 'Das ist die Anomalie des Wassers: Zwischen 0 °C und 4 °C ist die Ausdehnung umgekehrt zum gewohnten Verhalten.',
      fw: 'Fast alle Flüssigkeiten dehnen sich beim Erwärmen aus. Wasser dagegen zieht sich zwischen 0 °C und 4 °C zusammen und dehnt sich erst darüber aus.',
    }),
  () =>
    coordinateClickTask({
      question:
        'Das Diagramm zeigt, wie viel mehr Volumen 1 kg Wasser bei verschiedenen Temperaturen gegenüber dem kleinsten Volumen einnimmt. Waagerecht: Temperatur in °C. Senkrecht: Mehrvolumen in 0,01 cm³. Bei welcher Temperatur hat das Wasser die größte Dichte? Markiere den zugehörigen Messpunkt.',
      x: 4,
      y: 0,
      xRange: [0, 8],
      yRange: [0, 14],
      cellSize: 34,
      markers: ANOMALIE_DELTA_V.map((y, x) => ({ x, y })),
      solution: 'Der Punkt (4 | 0): bei 4 °C hat Wasser das kleinste Volumen und die größte Dichte',
      explanation: 'Größte Dichte bedeutet kleinstes Volumen für dieselbe Masse. Das Mehrvolumen ist bei 4 °C null.',
      instruction: 'Tippe auf den passenden Messpunkt.',
      fachwissen: { text: 'Dichte und Volumen verhalten sich bei gleicher Masse entgegengesetzt. Wo das Volumen am kleinsten ist, ist die Dichte am größten.' },
      dedupeKey: 'ph:k6:lb3:anomalie:diagramm-max',
    }),
  () =>
    coordinateClickTask({
      question:
        'Das Diagramm zeigt das Mehrvolumen von 1 kg Wasser (senkrecht, in 0,01 cm³) zwischen 0 °C und 5 °C (waagerecht). Der Verlauf setzt sich rechts von 5 °C in gleicher Weise fort. Wasser von 2 °C hat dasselbe Volumen wie Wasser von einer höheren Temperatur. Setze den Punkt für diese Temperatur.',
      x: 6,
      y: 3,
      xRange: [0, 8],
      yRange: [0, 14],
      cellSize: 34,
      markers: ANOMALIE_DELTA_V.slice(0, 6).map((y, x) => ({ x, y })),
      solution: 'Der Punkt (6 | 3): 6 °C liegt ebenso weit über 4 °C wie 2 °C darunter',
      explanation: 'Das Volumen ist bei 4 °C am kleinsten und nimmt zu beiden Seiten gleich zu. Wasser von 6 °C hat deshalb dasselbe Volumen wie Wasser von 2 °C.',
      instruction: 'Tippe auf die Stelle im Diagramm.',
      fachwissen: { text: 'Die Volumenkurve von Wasser ist um 4 °C nahezu symmetrisch. Zwei Temperaturen mit gleichem Abstand von 4 °C haben fast dasselbe Volumen.' },
      dedupeKey: 'ph:k6:lb3:anomalie:diagramm-symmetrie',
    }),
  () =>
    multi({
      key: 'ph:k6:lb3:anomalie:aussagen',
      q: 'Welche Aussagen zur Anomalie des Wassers sind richtig?',
      right: [
        'Wasser hat bei 4 °C die größte Dichte.',
        'Eis nimmt mehr Volumen ein als das Wasser, aus dem es entstanden ist.',
        'Der Grund eines tiefen Sees bleibt im Winter bei etwa 4 °C.',
      ],
      wrong: ['Wasser ist bei 0 °C am dichtesten.', 'Alle Flüssigkeiten dehnen sich beim Erstarren aus.'],
      solution: 'Dichtemaximum bei 4 °C, Eis größeres Volumen, Seegrund bei 4 °C',
      expl: 'Die meisten Stoffe ziehen sich beim Erstarren zusammen. Wasser ist eine Ausnahme.',
      fw: 'Die meisten Flüssigkeiten werden beim Erstarren dichter, Wasser dagegen weniger dicht. Das hat große Folgen für Natur und Technik.',
    }),
  () =>
    sortIt({
      key: 'ph:k6:lb3:anomalie:zufrierenreihenfolge',
      q: 'Ein See kühlt ab. Bringe die Vorgänge in die richtige zeitliche Reihenfolge.',
      ordered: [
        'Das Oberflächenwasser kühlt auf 4 °C ab.',
        'Das kalte Wasser sinkt ab, wärmeres steigt nach oben.',
        'Die Oberfläche kühlt unter 4 °C ab und bleibt oben.',
        'Bei 0 °C bildet sich eine Eisdecke.',
      ],
      solution: 'Abkühlen auf 4 °C, Umwälzung, weiter abkühlen oben, Eisdecke',
      expl: 'Erst wenn das ganze Wasser 4 °C hat, bleibt kälteres Wasser oben und kann gefrieren.',
      fw: 'Solange Oberflächenwasser dichter als das darunter liegende wird, sinkt es ab. Unterhalb von 4 °C kehrt sich das um, die Oberfläche kann dann gefrieren.',
    }),
)

// ─── LB3 · Aggregatzustände (Ergänzung) ──────────────────────────────────────

const aggregateNeu: Topic['generate'] = mixedVariants(
  (rng) =>
    pairs(rng, {
      key: 'ph:k6:lb3:aggregate:teilchenbild',
      q: 'Ordne jedem Aggregatzustand die passende Beschreibung im Teilchenmodell zu.',
      rows: [
        ['fest', 'Teilchen sitzen dicht und regelmäßig an festen Plätzen und schwingen.'],
        ['flüssig', 'Teilchen liegen dicht beieinander und können aneinander vorbeigleiten.'],
        ['gasförmig', 'Teilchen sind weit voneinander entfernt und fliegen frei umher.'],
      ],
      solution: 'Feste Plätze, verschiebbar, frei beweglich',
      expl: 'Der Abstand und die Beweglichkeit der Teilchen bestimmen Form und Volumen eines Stoffes.',
      fw: 'Im Teilchenmodell unterscheiden sich die Aggregatzustände durch Anordnung und Beweglichkeit der Teilchen. Bei Gasen ist der Abstand sehr groß, bei Festkörpern und Flüssigkeiten berühren sich die Teilchen fast.',
    }),
  (rng) => {
    const cases = [
      { k: 'hg', s: 'Quecksilber hat die Schmelztemperatur −39 °C und die Siedetemperatur 357 °C. In welchem Aggregatzustand liegt es bei 20 °C vor?', a: 'flüssig', l: 'Quecksilber ist bei 20 °C flüssig (zwischen −39 °C und 357 °C)', e: '20 °C liegen über dem Schmelzpunkt −39 °C und unter dem Siedepunkt 357 °C.' },
      { k: 'n2', s: 'Stickstoff schmilzt bei −210 °C und siedet bei −196 °C. In welchem Aggregatzustand liegt er bei 20 °C vor?', a: 'gasförmig', l: 'Stickstoff ist bei 20 °C gasförmig (weit über −196 °C)', e: '20 °C liegen weit über der Siedetemperatur von −196 °C.' },
      { k: 'ethanol', s: 'Ethanol schmilzt bei −114 °C und siedet bei 78 °C. In welchem Aggregatzustand liegt er bei 100 °C vor?', a: 'gasförmig', l: 'Ethanol ist bei 100 °C gasförmig (über 78 °C)', e: '100 °C liegen über der Siedetemperatur von 78 °C.' },
      { k: 'o2', s: 'Sauerstoff schmilzt bei −218 °C und siedet bei −183 °C. In welchem Aggregatzustand liegt er bei −200 °C vor?', a: 'flüssig', l: 'Sauerstoff ist bei −200 °C flüssig (zwischen −218 °C und −183 °C)', e: '−200 °C liegt zwischen der Schmelztemperatur −218 °C und der Siedetemperatur −183 °C.' },
      { k: 'fe', s: 'Eisen schmilzt bei 1538 °C und siedet bei 2861 °C. In welchem Aggregatzustand liegt es bei 1000 °C vor?', a: 'fest', l: 'Eisen ist bei 1000 °C noch fest (unter 1538 °C)', e: '1000 °C liegen unter der Schmelztemperatur von 1538 °C.' },
    ] as const
    const c = pick(rng, [...cases])
    return mc(rng, {
      key: `ph:k6:lb3:aggregate:tabelle:${c.k}`,
      q: c.s,
      right: c.a,
      wrong: ['fest', 'flüssig', 'gasförmig'].filter((x) => x !== c.a),
      solution: c.l,
      expl: c.e,
      fw: 'Unterhalb der Schmelztemperatur ist ein Stoff fest, zwischen Schmelz- und Siedetemperatur flüssig und darüber gasförmig. So kann man den Aggregatzustand aus Tabellenwerten ablesen.',
      instruction: 'Wähle den Aggregatzustand:',
    })
  },
  (rng) =>
    mc(rng, {
      key: 'ph:k6:lb3:aggregate:sublimieren',
      q: 'Trockeneis (festes Kohlenstoffdioxid) wird an der Luft kleiner, ohne dass eine Pfütze entsteht. Wie heißt dieser Übergang?',
      right: 'Sublimieren (fest → gasförmig)',
      wrong: ['Schmelzen (fest → flüssig)', 'Verdampfen (flüssig → gasförmig)', 'Kondensieren (gasförmig → flüssig)'],
      solution: 'Trockeneis sublimiert',
      expl: 'Trockeneis geht direkt vom festen in den gasförmigen Zustand über. Eine flüssige Zwischenstufe tritt nicht auf.',
      fw: 'Beim Sublimieren geht ein Stoff direkt vom festen in den gasförmigen Zustand über. Trockeneis tut das bei Normaldruck bei etwa −78 °C.',
    }),
  (rng) =>
    mc(rng, {
      key: 'ph:k6:lb3:aggregate:resublimieren',
      q: 'An einem frostklaren Morgen sitzt Raureif an Zweigen. Er entsteht aus Wasserdampf der Luft. Wie nennt man diesen Übergang?',
      right: 'Resublimieren (gasförmig → fest)',
      wrong: ['Erstarren (flüssig → fest)', 'Kondensieren (gasförmig → flüssig)', 'Sublimieren (fest → gasförmig)'],
      solution: 'Raureif entsteht durch Resublimieren',
      expl: 'Der Wasserdampf wird an den eiskalten Zweigen direkt zu Eiskristallen, ohne vorher flüssig zu werden.',
      fw: 'Beim Resublimieren geht ein Stoff direkt vom gasförmigen in den festen Zustand über. Raureif und Eisblumen an Fenstern entstehen so.',
    }),
  (rng) =>
    pairs(rng, {
      key: 'ph:k6:lb3:aggregate:alltag',
      q: 'Ordne jeder Beobachtung den passenden Übergang zu.',
      rows: [
        ['Ein Eiswürfel liegt in der Sonne und wird zu Wasser', 'Schmelzen'],
        ['Die Brille beschlägt beim Betreten eines warmen Zimmers', 'Kondensieren'],
        ['Eine Pfütze friert in der Nacht zu', 'Erstarren'],
        ['Wasser im Kochtopf wird zu Dampf', 'Sieden'],
      ],
      solution: 'Schmelzen, Kondensieren, Erstarren, Sieden',
      expl: 'Jede Beobachtung zeigt einen anderen Übergang zwischen den drei Aggregatzuständen.',
      fw: 'Die Übergänge zwischen den Zuständen haben eigene Namen. Sie lassen sich im Alltag oft beobachten.',
    }),
  (rng) =>
    withMeta(
      classifySlotsTask(rng, {
        question: 'In welchem Aggregatzustand liegen diese Stoffe bei Zimmertemperatur (20 °C) vor?',
        slotLabels: ['fest', 'flüssig', 'gasförmig'],
        itemLabels: ['Kupferdraht', 'Olivenöl', 'Helium im Ballon', 'Quecksilber', 'Kochsalz', 'Sauerstoff der Luft'],
        correctSlots: [0, 1, 2, 1, 0, 2],
        solution: 'Kupfer und Salz fest; Öl und Quecksilber flüssig; Helium und Sauerstoff gasförmig',
        explanation: 'Quecksilber ist das einzige Metall, das bei Zimmertemperatur flüssig ist.',
        fachwissen: { text: 'Der Aggregatzustand bei Zimmertemperatur hängt von der Schmelz- und Siedetemperatur des Stoffes ab. Helium und Sauerstoff sieden weit unter 0 °C und sind deshalb gasförmig.' },
      }),
      'ph:k6:lb3:aggregate:zimmer',
      'Der Aggregatzustand bei Zimmertemperatur hängt von der Schmelz- und Siedetemperatur des Stoffes ab. Helium und Sauerstoff sieden weit unter 0 °C und sind deshalb gasförmig.',
    ),
  (rng) =>
    withMeta(
      classifySlotsTask(rng, {
        question: 'Bei welchen Übergängen muss Wärme aufgenommen werden, bei welchen wird sie abgegeben?',
        slotLabels: ['Wärme wird aufgenommen', 'Wärme wird abgegeben'],
        itemLabels: ['Schmelzen', 'Erstarren', 'Verdampfen', 'Kondensieren', 'Sublimieren', 'Resublimieren'],
        correctSlots: [0, 1, 0, 1, 0, 1],
        solution: 'Aufnahme beim Schmelzen, Verdampfen und Sublimieren; Abgabe beim Erstarren, Kondensieren und Resublimieren',
        explanation: 'Um Teilchen voneinander zu lösen, braucht man Energie. Beim Zusammenfügen wird sie wieder frei.',
        fachwissen: { text: 'Übergänge zu beweglicheren Teilchen brauchen Wärme. Die umgekehrten Übergänge geben dieselbe Wärme wieder ab.' },
      }),
      'ph:k6:lb3:aggregate:waerme',
      'Übergänge zu beweglicheren Teilchen brauchen Wärme. Die umgekehrten Übergänge geben dieselbe Wärme wieder ab.',
    ),
  (rng) =>
    mc(rng, {
      key: 'ph:k6:lb3:aggregate:luftpumpe',
      q: 'Warum kann man Luft in einer Luftpumpe zusammendrücken, Wasser in einer Spritze aber (fast) nicht?',
      right: 'Zwischen den Gasteilchen ist viel leerer Raum, bei Flüssigkeiten berühren sich die Teilchen fast.',
      wrong: [
        'Luftteilchen sind weicher als Wasserteilchen.',
        'Wasser ist schwerer als Luft und lässt sich deshalb nicht bewegen.',
        'Luft ist leichter als Wasser, und Leichtes lässt sich immer zusammendrücken.',
      ],
      solution: 'Gase sind zusammendrückbar, Flüssigkeiten kaum',
      expl: 'Beim Zusammendrücken rücken die Gasteilchen näher zusammen. Wasserteilchen liegen schon dicht an dicht.',
      fw: 'Gase bestehen großenteils aus leerem Raum zwischen den Teilchen und lassen sich daher zusammendrücken. Flüssigkeiten und Festkörper sind kaum zusammendrückbar.',
    }),
  (rng) =>
    mc(rng, {
      key: 'ph:k6:lb3:aggregate:dampfwolke',
      q: 'Über einem kochenden Topf steigt eine weiße Wolke auf. Woraus besteht sie?',
      right: 'Aus winzigen Wassertröpfchen, die durch Kondensieren entstehen; der Wasserdampf selbst ist unsichtbar.',
      wrong: [
        'Aus gasförmigem Wasser, das man als weißen Dampf sieht.',
        'Aus Wasserstoff und Sauerstoff, die sich beim Kochen trennen.',
        'Aus heißer Luft, die sich dem Wasserdampf beimischt und ihn weiß färbt.',
      ],
      solution: 'Die weiße Wolke besteht aus kondensierten Tröpfchen',
      expl: 'Direkt über dem Wasser ist der Dampf unsichtbar. Erst in der kühleren Luft kondensiert er zu feinen Tröpfchen.',
      fw: 'Wasserdampf ist ein farbloses Gas und deshalb nicht zu sehen. Was man als Dampf bezeichnet, sind kleine Wassertröpfchen in der Luft.',
    }),
  (rng) =>
    mc(rng, {
      key: 'ph:k6:lb3:aggregate:salzkorn',
      q: 'Sand und Zucker rieseln wie eine Flüssigkeit durch einen Trichter. Welchen Aggregatzustand haben sie?',
      right: 'Sie sind fest: Jedes einzelne Korn ist ein Festkörper, nur viele Körner lassen sich gegeneinander verschieben.',
      wrong: [
        'Sie sind flüssig, weil sie fließen.',
        'Sie sind gasförmig, weil sie keine feste Form haben.',
        'Sie wechseln beim Rieseln den Aggregatzustand.',
      ],
      solution: 'Körnige Stoffe wie Sand sind feste Stoffe',
      expl: 'Der Aggregatzustand gehört zum einzelnen Stoff, nicht zum Haufen. Jedes Korn behält Form und Volumen.',
      fw: 'Rieselnde Pulver verhalten sich ähnlich wie Flüssigkeiten, bestehen aber aus lauter festen Körnern. Ein Aggregatzustand wird am einzelnen Teilchenverband beurteilt.',
    }),
  (rng) => {
    const cases = [
      { k: 'a', s: 'Wasser verdampft zu Wasserdampf von 100 °C und nimmt dabei etwa das 1700-Fache seines Volumens ein. Wie viel cm³ Dampf entstehen aus 3 cm³ Wasser?', v: 5100, u: 'cm³', l: 'Aus 3 cm³ Wasser entstehen etwa 5100 cm³ Dampf', e: '3 cm³ · 1700 = 5100 cm³.' },
      { k: 'b', s: 'Wasser nimmt beim Verdampfen etwa das 1700-Fache seines Volumens ein. Wie viel Liter Dampf entstehen aus 0,2 Liter Wasser?', v: 340, u: 'l', l: 'Aus 0,2 Liter Wasser entstehen etwa 340 Liter Dampf', e: '0,2 l · 1700 = 340 l.' },
    ] as const
    const c = pick(rng, [...cases])
    return valueTask({
      question: c.s,
      answerKind: 'integer',
      unit: c.u,
      value: c.v,
      solution: c.l,
      explanation: c.e,
      fachwissen: { text: 'Beim Verdampfen entfernen sich die Teilchen weit voneinander, deshalb wächst das Volumen enorm. Aus 1 Liter Wasser werden bei Normaldruck etwa 1700 Liter Dampf.' },
      dedupeKey: `ph:k6:lb3:aggregate:dampfvolumen:${c.k}`,
    })
  },
)

// ─── LB3 · Schmelzen und Sieden (Ergänzung) ──────────────────────────────────

const schmelzenNeu: Topic['generate'] = mixedVariants(
  () =>
    withMeta(
      coordinateDrawTask({
        question:
          'Ein Topf mit Wasser wird auf der Herdplatte erhitzt. Die Temperatur steigt in 4 Minuten gleichmäßig von 20 °C auf 100 °C. Danach bleibt die Herdplatte noch 4 Minuten an. Zeichne den Temperaturverlauf mit zwei Strecken. Waagerecht: Zeit in Minuten. Senkrecht: Temperatur in Schritten von 10 °C (10 bedeutet 100 °C).',
        solutionScene: {
          xRange: [0, 10],
          yRange: [0, 12],
          snap: 'integer',
          objects: [
            { id: 's1', kind: 'segment', x1: 0, y1: 2, x2: 4, y2: 10 },
            { id: 's2', kind: 'segment', x1: 4, y1: 10, x2: 8, y2: 10 },
          ],
        },
        allowedTools: ['select', 'segment', 'delete'],
        snap: 'integer',
        solution: 'Strecke von (0 | 2) bis (4 | 10), danach waagerecht bis (8 | 10)',
        explanation: 'Nach 4 Minuten siedet das Wasser. Die weiter zugeführte Wärme verdampft Wasser, die Temperatur bleibt bei 100 °C.',
        instruction: 'Zeichne die beiden Strecken mit dem Streckenwerkzeug.',
      }),
      'ph:k6:lb3:schmelzen:kurve-sieden',
      'Beim Sieden bleibt die Temperatur trotz weiterer Wärmezufuhr konstant. Die Wärme wird zum Verdampfen gebraucht, nicht zum Aufheizen.',
    ),
  () =>
    withMeta(
      coordinateDrawTask({
        question:
          'Eis von −10 °C wird gleichmäßig erwärmt und erreicht nach 1 Minute 0 °C. Die Heizung bleibt noch 4 Minuten an, bis alles Eis geschmolzen ist. In den folgenden 2 Minuten steigt die Temperatur des Wassers gleichmäßig auf 20 °C. Zeichne den Verlauf mit drei Strecken. Waagerecht: Zeit in Minuten. Senkrecht: Temperatur in Schritten von 10 °C (−1 bedeutet −10 °C).',
        solutionScene: {
          xRange: [0, 8],
          yRange: [-2, 4],
          snap: 'integer',
          objects: [
            { id: 's1', kind: 'segment', x1: 0, y1: -1, x2: 1, y2: 0 },
            { id: 's2', kind: 'segment', x1: 1, y1: 0, x2: 5, y2: 0 },
            { id: 's3', kind: 'segment', x1: 5, y1: 0, x2: 7, y2: 2 },
          ],
        },
        allowedTools: ['select', 'segment', 'delete'],
        snap: 'integer',
        solution: 'Strecken (0 | −1) bis (1 | 0), (1 | 0) bis (5 | 0) und (5 | 0) bis (7 | 2)',
        explanation: 'Während das Eis schmilzt, bleibt die Temperatur bei 0 °C. Erst danach steigt sie wieder.',
        instruction: 'Zeichne die drei Strecken mit dem Streckenwerkzeug.',
      }),
      'ph:k6:lb3:schmelzen:kurve-eis',
      'Beim Schmelzen bleibt die Temperatur trotz Wärmezufuhr konstant. Erst wenn das ganze Eis geschmolzen ist, erwärmt sich das Wasser weiter.',
    ),
  (rng) =>
    mc(rng, {
      key: 'ph:k6:lb3:schmelzen:streusalz',
      q: 'Warum streut man im Winter Salz auf vereiste Straßen?',
      right: 'Salzwasser gefriert erst bei Temperaturen unter 0 °C, deshalb schmilzt das Eis auch bei leichtem Frost.',
      wrong: [
        'Das Salz erwärmt das Eis durch eine chemische Reaktion.',
        'Das Salz macht das Eis dichter, sodass es sinkt.',
        'Das Salz verdampft das Eis sofort.',
      ],
      solution: 'Salz senkt die Gefriertemperatur von Wasser',
      expl: 'Gelöstes Salz erniedrigt die Schmelz- und Gefriertemperatur. Mit Salz schmilzt Eis darum noch bei −5 °C.',
      fw: 'Gelöste Stoffe senken die Gefriertemperatur von Wasser. Eine gesättigte Kochsalzlösung gefriert erst bei etwa −21 °C.',
    }),
  (rng) =>
    mc(rng, {
      key: 'ph:k6:lb3:schmelzen:zugspitze',
      q: 'Auf der Zugspitze (2962 m) siedet Wasser schon bei etwa 90 °C. Warum?',
      right: 'Der Luftdruck ist dort geringer, und bei geringerem Druck siedet Wasser früher.',
      wrong: [
        'Die Luft ist dort kälter, deshalb siedet das Wasser früher.',
        'Das Wasser ist in der Höhe leichter.',
        'Die Sonne scheint auf dem Berg stärker.',
      ],
      solution: 'Siedetemperatur sinkt mit dem Luftdruck',
      expl: 'Mit der Höhe nimmt der Luftdruck ab. Dadurch brauchen die Wasserteilchen weniger Bewegung, um als Dampf zu entweichen.',
      fw: 'Die Siedetemperatur hängt vom Druck ab. Bei geringem Luftdruck siedet Wasser unter 100 °C, bei hohem Druck darüber.',
    }),
  (rng) =>
    mc(rng, {
      key: 'ph:k6:lb3:schmelzen:schnellkoch',
      q: 'Im Schnellkochtopf werden Kartoffeln schneller gar. Warum?',
      right: 'Durch den erhöhten Druck siedet das Wasser erst bei deutlich über 100 °C (etwa 110 °C bis 120 °C) und ist heißer.',
      wrong: [
        'Das Wasser siedet bei weniger als 100 °C und spart Zeit.',
        'Im Topf ist weniger Wasser, das erhitzt werden muss.',
        'Im Topf entsteht weniger Wasserdampf.',
      ],
      solution: 'Im Schnellkochtopf siedet Wasser erst bei höherer Temperatur',
      expl: 'Der Druck im geschlossenen Topf steigt. Dadurch liegt die Siedetemperatur je nach Topf bei etwa 110 °C bis 120 °C und die Garzeit sinkt.',
      fw: 'Erhöhter Druck erhöht die Siedetemperatur. Das Garen in heißerem Wasser geht schneller als bei 100 °C.',
    }),
  (rng) =>
    mc(rng, {
      key: 'ph:k6:lb3:schmelzen:nudelwasser',
      q: 'Das Nudelwasser sprudelt schon. Wird es heißer, wenn du die Herdplatte auf die höchste Stufe stellst?',
      right: 'Nein, es bleibt bei etwa 100 °C und verdampft nur schneller.',
      wrong: [
        'Ja, die Temperatur steigt weiter auf 120 °C.',
        'Ja, weil die Siedetemperatur der Herdplatte folgt.',
        'Nein, dann kühlt das Wasser ab.',
      ],
      solution: 'Siedendes Wasser bleibt bei 100 °C, egal wie stark geheizt wird',
      expl: 'Zusätzliche Wärme verwandelt mehr Wasser in Dampf, statt die Temperatur zu erhöhen. Energie sparen ist hier sinnvoll.',
      fw: 'Beim Sieden bleibt die Temperatur konstant. Mehr Heizleistung erzeugt nur mehr Dampf.',
    }),
  () =>
    multi({
      key: 'ph:k6:lb3:schmelzen:verdunsten',
      q: 'Eine Pfütze trocknet bei 15 °C aus. Welche Aussagen gehören zum Verdunsten (und nicht zum Sieden)?',
      right: [
        'Es geschieht nur an der Oberfläche der Flüssigkeit.',
        'Es geschieht bei jeder Temperatur.',
        'Die Flüssigkeit wird dabei langsam weniger.',
      ],
      wrong: ['Im ganzen Wasser steigen Dampfblasen auf.', 'Es tritt nur bei der Siedetemperatur auf.'],
      solution: 'Verdunsten: Oberfläche, jede Temperatur, langsam',
      expl: 'Dampfblasen im ganzen Wasser und eine feste Temperatur sind kennzeichnend für das Sieden.',
      fw: 'Beim Verdunsten verlassen einzelne schnelle Teilchen die Oberfläche einer Flüssigkeit, bei jeder Temperatur. Beim Sieden verdampft das Wasser im ganzen Volumen bei der Siedetemperatur.',
    }),
  (rng) => {
    const cases = [
      { k: 'a', h: 1500, v: 95 },
      { k: 'b', h: 2100, v: 93 },
      { k: 'c', h: 2700, v: 91 },
    ] as const
    const c = pick(rng, [...cases])
    return valueTask({
      question: `Als Faustregel sinkt die Siedetemperatur von Wasser je 300 m Höhe um etwa 1 °C. Bei welcher Temperatur siedet Wasser ungefähr auf ${c.h} m Höhe (Meereshöhe: 100 °C)?`,
      answerKind: 'integer',
      unit: '°C',
      value: c.v,
      solution: `Auf ${c.h} m Höhe siedet Wasser bei etwa ${c.v} °C`,
      explanation: `${c.h} m : 300 m = ${c.h / 300}. Die Siedetemperatur sinkt um ${c.h / 300} °C auf ${c.v} °C.`,
      fachwissen: { text: 'Mit der Höhe fällt der Luftdruck und mit ihm die Siedetemperatur von Wasser. Als grober Richtwert gilt etwa 1 °C weniger je 300 m Höhe; auf der Zugspitze siedet Wasser deshalb bei etwa 90 °C.' },
      dedupeKey: `ph:k6:lb3:schmelzen:hoehe:${c.k}`,
    })
  },
  (rng) => {
    const cases = [
      { k: 'a', t0: 20, r: 20, v: 4 },
      { k: 'b', t0: 10, r: 15, v: 6 },
      { k: 'c', t0: 30, r: 14, v: 5 },
    ] as const
    const c = pick(rng, [...cases])
    return valueTask({
      question: `Wasser von ${c.t0} °C wird so erhitzt, dass die Temperatur gleichmäßig um ${c.r} °C pro Minute steigt. Nach wie viel Minuten beginnt es zu sieden (100 °C)?`,
      answerKind: 'integer',
      unit: 'min',
      value: c.v,
      solution: `Siedebeginn nach ${c.v} min bei Start mit ${c.t0} °C und ${c.r} °C pro Minute`,
      explanation: `Zu überwinden sind 100 °C − ${c.t0} °C = ${100 - c.t0} °C. Bei ${c.r} °C pro Minute dauert das ${100 - c.t0} : ${c.r} = ${c.v} min.`,
      fachwissen: { text: 'Bei gleichmäßiger Erwärmung ist die Zeit gleich dem Temperaturunterschied geteilt durch den Anstieg pro Minute. Sobald 100 °C erreicht sind, beginnt das Sieden und die Temperatur bleibt konstant.' },
      dedupeKey: `ph:k6:lb3:schmelzen:siedebeginn:${c.k}`,
    })
  },
  (rng) =>
    withMeta(
      classifySlotsTask(rng, {
        question: 'Bei welchen Vorgängen bleibt die Temperatur konstant, bei welchen ändert sie sich? (Wasser, Normaldruck, es wird weiter geheizt oder gekühlt)',
        slotLabels: ['Temperatur bleibt konstant', 'Temperatur ändert sich'],
        itemLabels: [
          'Eis schmilzt',
          'Wasser siedet im Topf',
          'Wasser wird von 20 °C auf 80 °C erwärmt',
          'Heißer Tee kühlt im Zimmer ab',
          'Wasserdampf von 100 °C wird weiter erhitzt',
          'Wasser erstarrt zu Eis',
        ],
        correctSlots: [0, 0, 1, 1, 1, 0],
        solution: 'Konstant beim Schmelzen, Sieden und Erstarren; veränderlich beim Erwärmen und Abkühlen',
        explanation: 'Während eines Phasenübergangs wird die Wärme zum Umbau der Teilchenordnung gebraucht, nicht zum Erwärmen.',
        fachwissen: { text: 'Bei einem Phasenübergang eines reinen Stoffes bleibt die Temperatur konstant, bis der ganze Stoff umgewandelt ist. Außerhalb dieser Haltepunkte ändert sich die Temperatur mit der Wärmezufuhr.' },
      }),
      'ph:k6:lb3:schmelzen:haltepunkt',
      'Bei einem Phasenübergang eines reinen Stoffes bleibt die Temperatur konstant, bis der ganze Stoff umgewandelt ist. Außerhalb dieser Haltepunkte ändert sich die Temperatur mit der Wärmezufuhr.',
    ),
  () =>
    sortIt({
      key: 'ph:k6:lb3:schmelzen:abkuehlung',
      q: 'Wasserdampf von 120 °C wird gleichmäßig gekühlt. Ordne die Vorgänge in der richtigen Reihenfolge.',
      ordered: [
        'Der Dampf kühlt auf 100 °C ab.',
        'Der Dampf kondensiert bei 100 °C.',
        'Das Wasser kühlt auf 0 °C ab.',
        'Das Wasser erstarrt bei 0 °C.',
      ],
      solution: 'Abkühlen, Kondensieren, Abkühlen, Erstarren',
      expl: 'Beim Abkühlen durchläuft der Stoff die Phasenübergänge in umgekehrter Reihenfolge wie beim Erwärmen.',
      fw: 'Beim Kondensieren und Erstarren bleibt die Temperatur konstant, denn die Teilchen geben Wärme ab. Dazwischen sinkt sie gleichmäßig.',
    }),
)

// ─── LB3 · Temperatur-Messreihe (Ergänzung) ──────────────────────────────────

const MESS_FW =
  'In einer Messreihe notiert man zu jedem Zeitpunkt den gemessenen Wert in einer Tabelle. Im Diagramm trägt man die Zeit waagerecht und die Temperatur senkrecht auf.'

const messreiheNeu: Topic['generate'] = mixedVariants(
  (rng) => {
    const cases = [
      {
        k: 'woche',
        q: 'Die Tageshöchsttemperaturen in einer Aprilwoche:\n• Montag: 14 °C\n• Dienstag: 16 °C\n• Mittwoch: 12 °C\n• Donnerstag: 18 °C\n• Freitag: 20 °C\nStelle sie in einem Säulendiagramm dar.',
        cats: ['Mo', 'Di', 'Mi', 'Do', 'Fr'],
        data: [14, 16, 12, 18, 20],
        yMax: 24,
        step: 2,
        l: 'Mo 14 °C, Di 16 °C, Mi 12 °C, Do 18 °C, Fr 20 °C',
        e: 'Mittwoch war der kühlste Tag, Freitag der wärmste.',
      },
      {
        k: 'see',
        q: 'Wassertemperatur an der Oberfläche eines Badesees:\n• Mai: 12 °C\n• Juni: 18 °C\n• Juli: 22 °C\n• August: 24 °C\n• September: 18 °C\nStelle sie in einem Säulendiagramm dar.',
        cats: ['Mai', 'Juni', 'Juli', 'August', 'Sept.'],
        data: [12, 18, 22, 24, 18],
        yMax: 24,
        step: 2,
        l: 'Mai 12 °C, Juni 18 °C, Juli 22 °C, August 24 °C, September 18 °C',
        e: 'Im August ist das Wasser am wärmsten.',
      },
      {
        k: 'tee',
        q: 'Ein Becher Tee kühlt im Zimmer ab:\n• nach 0 min: 80 °C\n• nach 5 min: 64 °C\n• nach 10 min: 52 °C\n• nach 15 min: 44 °C\n• nach 20 min: 36 °C\nStelle die Messwerte in einem Säulendiagramm dar.',
        cats: ['0 min', '5 min', '10 min', '15 min', '20 min'],
        data: [80, 64, 52, 44, 36],
        yMax: 80,
        step: 4,
        l: '80, 64, 52, 44 und 36 °C nach 0, 5, 10, 15 und 20 min',
        e: 'Anfangs kühlt der Tee schnell ab, später immer langsamer.',
      },
    ] as const
    const c = pick(rng, [...cases])
    return barChartTask({
      question: c.q,
      categories: [...c.cats],
      data: [...c.data],
      yMax: c.yMax,
      step: c.step,
      yLabel: 'Temperatur in °C',
      solution: c.l,
      explanation: c.e,
      dedupeKey: `ph:k6:lb3:messreihe:balken:${c.k}`,
    })
  },
  () =>
    withMeta(
      coordinateClickTask({
        question:
          'Die Temperatur in einem Klassenzimmer wurde an einem Vormittag gemessen:\n• 8 Uhr: 17 °C\n• 10 Uhr: 20 °C\n• 12 Uhr: 23 °C\n• 14 Uhr: 22 °C\nTrage die vier Messwerte als Punkte ein. Waagerecht: Uhrzeit. Senkrecht: Temperatur in °C.',
        x: 8,
        y: 17,
        points: [
          { x: 8, y: 17 },
          { x: 10, y: 20 },
          { x: 12, y: 23 },
          { x: 14, y: 22 },
        ],
        xRange: [6, 16],
        yRange: [14, 26],
        cellSize: 30,
        solution: 'Punkte (8 | 17), (10 | 20), (12 | 23) und (14 | 22)',
        explanation: 'Jeder Messwert wird zu einem Punkt aus Uhrzeit und Temperatur.',
        instruction: 'Tippe die vier Messpunkte an.',
      }),
      'ph:k6:lb3:messreihe:punkte',
      MESS_FW,
    ),
  () =>
    withMeta(
      coordinateDrawTask({
        question:
          'Wasser auf einer Heizplatte wird gleichmäßig erwärmt: Bei 0 min hat es 20 °C, bei 4 min hat es 60 °C. Zeichne die Strecke durch diese beiden Messpunkte. Waagerecht: Zeit in Minuten. Senkrecht: Temperatur in Schritten von 10 °C (2 bedeutet 20 °C).',
        solutionScene: {
          xRange: [0, 6],
          yRange: [0, 8],
          snap: 'integer',
          objects: [{ id: 's1', kind: 'segment', x1: 0, y1: 2, x2: 4, y2: 6 }],
        },
        allowedTools: ['select', 'segment', 'delete'],
        snap: 'integer',
        solution: 'Strecke von (0 | 2) bis (4 | 6)',
        explanation: 'Gleichmäßige Erwärmung ergibt im Diagramm eine ansteigende gerade Strecke.',
        instruction: 'Zeichne die Strecke mit dem Streckenwerkzeug.',
      }),
      'ph:k6:lb3:messreihe:gerade',
      MESS_FW,
    ),
  (rng) =>
    mc(rng, {
      key: 'ph:k6:lb3:messreihe:maximum',
      q: 'Die Messreihe eines Tages:\nUhrzeit: 6, 9, 12, 15, 18, 21 Uhr\nTemperatur: 4, 8, 13, 15, 11, 7 °C\nZu welcher Uhrzeit war es am wärmsten?',
      right: '15 Uhr',
      wrong: ['12 Uhr', '18 Uhr', '21 Uhr'],
      solution: 'Höchster Messwert von 15 °C um 15 Uhr',
      expl: 'Der größte Wert der Reihe ist 15 °C, er gehört zu 15 Uhr.',
      fw: MESS_FW + ' Den Höchstwert findet man als größten Wert in der Tabelle.',
    }),
  (rng) => {
    const cases = [
      { k: 'a', vals: [20, 24, 31, 33, 34], v: 7 },
      { k: 'b', vals: [18, 21, 22, 30, 33], v: 8 },
    ] as const
    const c = pick(rng, [...cases])
    const diffs = c.vals.slice(1).map((x, i) => x - c.vals[i]!)
    return valueTask({
      question: `Alle 10 Minuten wird die Temperatur einer Flüssigkeit abgelesen: ${c.vals.join(' °C, ')} °C. Um wie viel °C stieg die Temperatur im steilsten Abschnitt zwischen zwei Messungen?`,
      answerKind: 'integer',
      unit: '°C',
      value: c.v,
      solution: `Größter Anstieg zwischen zwei Messungen: ${c.v} °C`,
      explanation: `Die Unterschiede zwischen aufeinanderfolgenden Werten sind ${diffs.join(' °C, ')} °C. Der größte ist ${c.v} °C.`,
      fachwissen: { text: MESS_FW + ' Der steilste Abschnitt einer Kurve gehört zur größten Änderung pro Zeitschritt.' },
      dedupeKey: `ph:k6:lb3:messreihe:steil:${c.k}`,
    })
  },
  () =>
    valueTask({
      question: 'Fünf Ablesungen der Temperatur desselben Wassers: 21,3 °C; 21,5 °C; 21,4 °C; 21,6 °C; 21,2 °C. Berechne den Mittelwert.',
      answerKind: 'decimal',
      unit: '°C',
      value: 21.4,
      eps: 0.01,
      solution: 'Mittelwert der fünf Ablesungen: 21,4 °C',
      explanation: 'Summe: 21,3 + 21,5 + 21,4 + 21,6 + 21,2 = 107,0. Geteilt durch 5 ergibt 21,4 °C.',
      fachwissen: { text: 'Der Mittelwert ist die Summe aller Messwerte geteilt durch ihre Anzahl. Je mehr Ablesungen man mittelt, desto geringer wirken zufällige Ablesefehler.' },
      dedupeKey: 'ph:k6:lb3:messreihe:mittel5',
    }),
  (rng) => {
    const cases = [
      { k: 'a', s: 'Fiebermessung bei fünf Kindern der Klasse: 36,8 °C; 37,0 °C; 37,2 °C; 37,0 °C und 38,9 °C. Der letzte Wert war ein Messfehler. Berechne den Mittelwert der vier sinnvollen Werte.', v: 37, l: 'Mittelwert ohne den Fehlwert: 37,0 °C', e: 'Summe der vier Werte: 36,8 + 37,0 + 37,2 + 37,0 = 148,0. Geteilt durch 4 ergibt 37,0 °C.' },
      { k: 'b', s: 'Wassertemperatur eines Beckens, fünfmal gemessen: 18,2 °C; 18,0 °C; 18,4 °C; 25,0 °C; 18,2 °C. Der Wert 25,0 °C stammt von einem Fühler am Heizstab. Berechne den Mittelwert der übrigen vier Werte.', v: 18.2, l: 'Mittelwert ohne den Heizstab-Wert: 18,2 °C', e: 'Summe der vier Werte: 18,2 + 18,0 + 18,4 + 18,2 = 72,8. Geteilt durch 4 ergibt 18,2 °C.' },
    ] as const
    const c = pick(rng, [...cases])
    return valueTask({
      question: c.s,
      answerKind: Number.isInteger(c.v) ? 'integer' : 'decimal',
      unit: '°C',
      value: c.v,
      eps: 0.01,
      solution: c.l,
      explanation: c.e,
      fachwissen: { text: 'Offensichtliche Fehlmessungen lässt man bei der Auswertung weg, bevor man den Mittelwert bildet. Man notiert aber, welcher Wert gestrichen wurde und warum.' },
      dedupeKey: `ph:k6:lb3:messreihe:ausreisser:${c.k}`,
    })
  },
  (rng) => {
    const cases = [
      { k: 'a', s: 'Bei einer gleichmäßigen Erwärmung zeigt das Thermometer nach 2 min 24 °C und nach 6 min 40 °C. Welche Temperatur hatte es nach 4 min?', v: 32, l: 'Nach 4 min: 32 °C (Mitte zwischen 24 °C und 40 °C)' },
      { k: 'b', s: 'Eine Flüssigkeit wird gleichmäßig erwärmt: Nach 1 min sind es 30 °C, nach 5 min sind es 50 °C. Wie warm war sie nach 3 min?', v: 40, l: 'Nach 3 min: 40 °C (Mitte zwischen 30 °C und 50 °C)' },
      { k: 'c', s: 'Eine Wasserprobe erwärmt sich gleichmäßig von 16 °C bei 0 min auf 46 °C bei 10 min. Welche Temperatur ist nach 4 min zu erwarten?', v: 28, l: 'Nach 4 min: 28 °C bei 3 °C Anstieg pro Minute' },
    ] as const
    const c = pick(rng, [...cases])
    return withMeta(
      meterReadTask({
        question: `${c.s} Stelle diesen Wert am Thermometer ein.`,
        instrument: 'thermometer',
        mode: 'set',
        min: 0,
        max: 100,
        majorStep: 10,
        minorStep: 2,
        unit: '°C',
        value: c.v,
        solution: c.l,
        explanation: `Bei gleichmäßigem Anstieg liegen die Messwerte auf einer Geraden. Man bestimmt den Anstieg pro Minute und rechnet damit auf den gesuchten Zeitpunkt: Das Ergebnis ${c.v} °C wird am Thermometer eingestellt.`,
        dedupeKey: `ph:k6:lb3:messreihe:interpol:${c.k}`,
      }),
      `ph:k6:lb3:messreihe:interpol:${c.k}`,
      'Liegen die Messpunkte auf einer Geraden, kann man Zwischenwerte berechnen oder ablesen (Interpolieren). Dazu bestimmt man den Anstieg pro Zeiteinheit.',
    )
  },
  // Messwert am Thermometer ablesen und in die Tabelle übernehmen (Widget, Modus read)
  (rng) => {
    const cases = [
      { k: 'a', v: 47, s: 'Bei einer Messreihe erwärmt Anna Wasser im Becherglas. Nach 6 min liest sie am Laborthermometer die Temperatur für ihre Messtabelle ab.' },
      { k: 'b', v: 59, s: 'Für sein Protokoll beobachtet Paul abkühlenden Kakao. Nach 8 min soll er den Messwert vom Laborthermometer in die Tabelle eintragen.' },
      { k: 'c', v: 73, s: 'Lena misst die Temperatur einer Suppe, die auf dem Herd langsam heiß wird. Nach 3 min liest sie das Laborthermometer ab.' },
    ] as const
    const c = pick(rng, [...cases])
    return withMeta(
      meterReadTask({
        question: `${c.s} Welcher Wert gehört in die Tabelle?`,
        instrument: 'thermometer',
        mode: 'read',
        min: -10,
        max: 110,
        majorStep: 10,
        minorStep: 2,
        unit: '°C',
        value: c.v,
        range: 'Laborthermometer −10 … 110 °C',
        solution: `Messwert ${c.v} °C für die Tabelle`,
        explanation: `Ein Teilstrich entspricht 2 °C. Die Säule endet bei ${c.v} °C, genau zwischen zwei Strichen. Diesen Wert schreibt man mit Einheit in die Messtabelle.`,
        dedupeKey: `ph:k6:lb3:messreihe:ablesen-tabelle:${c.k}`,
      }),
      `ph:k6:lb3:messreihe:ablesen-tabelle:${c.k}`,
      MESS_FW + ' Jeder Messwert wird mit demselben Messgerät und gleicher Sorgfalt abgelesen.',
    )
  },
  (rng) =>
    mc(rng, {
      key: 'ph:k6:lb3:messreihe:tabellenkopf',
      q: 'Welche Angaben gehören in die Kopfzeile einer Messtabelle für eine Temperaturmessung?',
      right: 'Zeit t in min und Temperatur ϑ in °C, jeweils mit Einheit',
      wrong: ['Name der Lehrerin und das Datum des Versuchs', 'Nur die Zahlenwerte ohne Einheiten', 'Nur das Wort „Messung“'],
      solution: 'Kopfzeile mit Größe und Einheit',
      expl: 'Zahlen ohne Einheit sind unvollständig. Die Kopfzeile nennt Größe und Einheit einmalig für die ganze Spalte.',
      fw: MESS_FW + ' In der Kopfzeile stehen Größe und Einheit, in den Zeilen nur noch die Zahlen.',
    }),
  () =>
    sortIt({
      key: 'ph:k6:lb3:messreihe:ablauf',
      q: 'Bringe die Arbeitsschritte einer Temperatur-Messreihe in eine sinnvolle Reihenfolge.',
      ordered: [
        'Versuch aufbauen und das Thermometer so befestigen, dass der Fühler frei im Wasser hängt',
        'Startwert ablesen und die Uhr starten',
        'In festen Zeitabständen ablesen und in die Tabelle eintragen',
        'Die Werte in ein Diagramm übertragen',
        'Den Verlauf auswerten und beschreiben',
      ],
      solution: 'Aufbau, Startwert, regelmäßig ablesen, Diagramm, Auswertung',
      expl: 'Erst wenn alle Werte erfasst sind, kann man sie zeichnen und deuten.',
      fw: 'Eine Messreihe verlangt gleich große Zeitabstände zwischen den Ablesungen. Erst die vollständige Tabelle kann ausgewertet werden.',
    }),
  (rng) =>
    pairs(rng, {
      key: 'ph:k6:lb3:messreihe:diagrammform',
      q: 'Ordne jede Beobachtung der passenden Form im Temperatur-Zeit-Diagramm zu.',
      rows: [
        ['Gleichmäßiges Erwärmen', 'Eine ansteigende gerade Linie'],
        ['Heißer Tee kühlt im Zimmer ab', 'Eine fallende Kurve, erst steil, dann flacher'],
        ['Wasser siedet', 'Eine waagerechte Strecke'],
        ['Ein Fehler bei einer Ablesung', 'Ein einzelner Punkt weit abseits der anderen'],
      ],
      solution: 'Gerade, fallende Kurve, waagerechte Strecke, Ausreißer',
      expl: 'Die Form der Kurve verrät, wie sich die Temperatur ändert: gleichmäßig, abnehmend, konstant oder fehlerhaft.',
      fw: MESS_FW + ' Die Form der Kurve zeigt, ob eine Temperatur steigt, fällt oder konstant bleibt.',
    }),
  () =>
    multi({
      key: 'ph:k6:lb3:messreihe:wachs',
      q: 'Kerzenwachs wird im Wasserbad erwärmt.\nZeit t: 0, 2, 4, 6, 8 min\nTemperatur ϑ: 20, 40, 60, 60, 60 °C\nWelche Aussagen lassen sich aus den Messwerten ableiten?',
      right: [
        'Von 0 bis 4 min steigt die Temperatur gleichmäßig um 10 °C pro Minute.',
        'Ab 4 min bleibt die Temperatur bei 60 °C konstant.',
        'Ab 4 min schmilzt das Wachs vermutlich, denn die Temperatur bleibt trotz Heizens konstant.',
      ],
      wrong: [
        'Von 4 bis 8 min steigt die Temperatur weiter um 10 °C pro Minute.',
        'Nach 10 min beträgt die Temperatur mit Sicherheit 100 °C.',
      ],
      solution: 'Anstieg bis 4 min, danach Haltepunkt bei 60 °C',
      expl: 'In den ersten 4 min sind es 40 °C in 4 min, also 10 °C pro Minute. Danach stagniert die Temperatur.',
      fw: MESS_FW + ' Ein waagerechter Abschnitt bei Wärmezufuhr deutet auf einen Phasenübergang hin.',
    }),
  (rng) =>
    mc(rng, {
      key: 'ph:k6:lb3:messreihe:achse',
      q: 'Du willst eine Messreihe zwischen 15 °C und 95 °C zeichnen. Welche Einteilung der Temperaturachse ist sinnvoll?',
      right: 'Von 0 °C bis 100 °C mit 10 °C je Teilstrich',
      wrong: ['Von 0 °C bis 1000 °C mit 100 °C je Teilstrich', 'Von 90 °C bis 100 °C mit 1 °C je Teilstrich', 'Von 15 °C bis 16 °C mit 0,1 °C je Teilstrich'],
      solution: 'Achse passend zu den Messwerten wählen',
      expl: 'Alle Messwerte müssen auf die Achse passen, und sie sollen das Blatt gut ausfüllen.',
      fw: 'Beim Zeichnen eines Diagramms wählt man die Achsen so, dass alle Messwerte Platz finden. Die Einteilung soll gleichmäßig und leicht ablesbar sein.',
    }),
  (rng) =>
    mc(rng, {
      key: 'ph:k6:lb3:messreihe:zeitachse',
      q: 'In einem Temperatur-Zeit-Diagramm: Welche Größe wird üblicherweise waagerecht aufgetragen?',
      right: 'Die Zeit, denn sie wird vorgegeben, und die Temperatur hängt von ihr ab.',
      wrong: ['Die Temperatur, weil sie am wichtigsten ist.', 'Die Masse des Wassers.', 'Die Anzahl der Teilnehmer an der Messung.'],
      solution: 'Zeit waagerecht, Temperatur senkrecht',
      expl: 'Die vorgegebene Größe (Zeit) kommt auf die waagerechte Achse, die gemessene (Temperatur) auf die senkrechte.',
      fw: 'Die unabhängige Größe, die man selbst vorgibt, trägt man waagerecht auf. Die abhängige, gemessene Größe steht senkrecht.',
    }),
)

export const PHYSIK_K6_LB3_NEU_GENERATORS: Record<string, Topic['generate']> = {
  'ph-k6-lb3-thermometer__neu': thermometerNeu,
  'ph-k6-lb3-teilchenbewegung': teilchenbewegung,
  'ph-k6-lb3-kelvin__neu': kelvinNeu,
  'ph-k6-lb3-ausdehnung__neu': ausdehnungNeu,
  'ph-k6-lb3-anomalie': anomalie,
  'ph-k6-lb3-aggregate__neu': aggregateNeu,
  'ph-k6-lb3-schmelzen__neu': schmelzenNeu,
  'ph-k6-lb3-messreihe__neu': messreiheNeu,
}
