/**
 * Physik Gymnasium Sachsen, Klasse 8, Lernbereich 4: Selbstständiges Experimentieren.
 * Neu-Aufgabenbanken für bisher leere Themen (händisch formuliert; neu: true / released: false,
 * nur für Prüfer und Entwickler sichtbar).
 *
 * Diese Datei liefert Generatoren für alle IDs in PHYSIK_K8_LB4_NEU_TOPIC_IDS:
 *
 *   - ph-k8-lb4-frage  Forschungsfrage und Hypothese
 *   - ph-k8-lb4-variablen  Unabhängige, abhängige und konstant zu haltende Variable
 *   - ph-k8-lb4-messreihe  Messreihe auswerten (Tabelle, Diagramm, Proportionalität, Ausgleichsgerade)
 *   - ph-k8-lb4-fehler  Messunsicherheit (Ablesefehler, Mittelwert, Ausreißer, Streuung, zufällige und systematische Fehler)
 *
 * Regeln (docs/PHYSIK-GYM-AUSBAU-PLAN.md, physik-agent-regeln):
 * - Alles bleibt neu: true / released: false; freigegebene Generatoren (physik8.ts) werden
 *   nicht angefasst. HAND_WRITTEN (physik8.ts, ph-k8-lb4-experiment) gewinnt bei Überschneidung;
 *   dessen Szenarien (Sortieren dreier Messreihen, Variablenrollen bei Spannung/Strom und Heizzeit,
 *   „sauberes Experiment“) kommen hier nicht vor.
 * - Jede Aufgabe hat einen eigenen dedupeKey (Präfix ph:k8n:lb4:), mindestens 10 unique Aufgaben je
 *   Thema, disjunkt zu den Geschwister-Themen desselben Lernbereichs.
 * - Der Fokus liegt auf der Methode. Die Kontexte stammen aus Druck, Auftrieb, Wärme und elektrischem
 *   Widerstand, die Fachaufgaben aus K8 LB1 bis LB3 werden nicht wiederholt.
 * - Abgrenzung: K6 LB3 (messreihe__neu: Temperatur-Messreihe, Säulendiagramm der Tageswerte,
 *   Mittelwert ohne Fehlwert, Zwischenwert am Thermometer) und K9 LB4 (Versuch planen, Protokoll,
 *   relative Abweichung vom Sollwert, Genauigkeitsklasse, Ausgleichsgerade mit Achsenabschnitt,
 *   Steigung im Diagramm, Mittelwert ohne Ausreißer) bleiben dort; hier geht es um Forschungsfrage,
 *   Variablen, Auswertung auf Proportionalität und einfache Messunsicherheit (Ablesefehler, Streuung).
 * - Niveau K8: Spannweite statt Fehlerrechnung, keine gültigen Ziffern, keine Prozentfehler.
 *   „Umgekehrt proportional“ kommt nur bei R und A vor (Widerstandsgesetz, K8 LB3).
 * - Regel 0c: Aufgaben zum selben Szenario teilen eine Content-Identität (SCENARIO_GROUPS), damit
 *   höchstens eine davon in einer Runde vorkommt. Jedes Thema behält mindestens 10 Identitäten.
 *
 * Konventionen und Werte:
 * - Die Aufgaben rechnen nicht mit der Fallbeschleunigung g; physik8.ts nutzt in LB4 kein g.
 *   Wo ein Schweredruck als Messreihe vorkommt, steht er als Tabelle (rund 10 kPa je Meter Wassertiefe).
 * - Ablesefehler: ein halber Skalenteil (Schulkonvention, in den Fragen genannt, wo er berechnet wird).
 * - Streuung mehrerer Messungen: Mittelwert und Spannweite (größter minus kleinster Wert).
 * - Dezimalkomma, Einheiten, Temperaturunterschiede in K. Werte (gerundet, Lehrbuch/LEIFIphysik als
 *   fachliches Vorbild): c(Wasser) = 4,19 kJ/(kg·K), c(Speiseöl) etwa 2,0, c(Ethanol) etwa 2,4 kJ/(kg·K);
 *   Konstantandraht ρ = 0,50 Ω·mm²/m. Zahlen sind selbst gewählt und nachgerechnet.
 * Prüfen: npx vitest run physikNeuQuality -t "K8 LB4"
 */
import { generateCoordinateSceneSvg } from '../lib/coordinateScene'
import { pick, randInt, type Rng } from '../lib/rng'
import { classifySlotsTask } from './biologieHelpers'
import {
  barChartTask,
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

export const PHYSIK_K8_LB4_NEU_TOPIC_IDS: readonly string[] = [
  'ph-k8-lb4-frage',
  'ph-k8-lb4-variablen',
  'ph-k8-lb4-messreihe',
  'ph-k8-lb4-fehler',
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
    wrong: readonly string[]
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
  right: readonly string[]
  wrong: readonly string[]
  solution: string
  expl: string
  fw: string
}): Task =>
  multiSelectTask({
    question: o.q,
    choices: [...o.right, ...o.wrong],
    correct: [...o.right],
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
  ordered: readonly string[]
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

const sides = (prefix: string, labels: readonly string[]) =>
  labels.map((label, i) => ({ id: `${prefix}${i + 1}`, label }))

/** Zuordnung links -> rechts; `rows[i] = [links, rechts]`. */
const pairs = (
  rng: Rng,
  o: {
    key: string
    q: string
    rows: ReadonlyArray<readonly [string, string]>
    solution: string
    expl: string
    fw: string
    instruction?: string
  },
): Task => {
  const left = sides('l', o.rows.map((r) => r[0]))
  const rightOrdered = sides('r', o.rows.map((r) => r[1]))
  const correctLinks: Record<string, string> = {}
  left.forEach((l, i) => {
    correctLinks[l.id] = rightOrdered[i]!.id
  })
  let right = shuf(rng, rightOrdered)
  if (right.every((r, i) => r.id === rightOrdered[i]!.id)) right = [...rightOrdered.slice(1), rightOrdered[0]!]
  return pairMatchTask({
    question: o.q,
    left,
    right,
    correctLinks,
    solution: o.solution,
    explanation: o.expl,
    fachwissen: { text: o.fw },
    dedupeKey: o.key,
    ...(o.instruction ? { instruction: o.instruction } : {}),
  })
}

/** Einordnen von Aussagen in Kategorien (viele Aussagen, wenige Kategorien). */
const cls = (
  rng: Rng,
  o: {
    key: string
    q: string
    slots: readonly string[]
    items: ReadonlyArray<readonly [string, number]>
    solution: string
    expl: string
    fw: string
  },
): Task => ({
  ...classifySlotsTask(rng, {
    question: o.q,
    slotLabels: [...o.slots],
    itemLabels: o.items.map((i) => i[0]),
    correctSlots: o.items.map((i) => i[1]),
    solution: o.solution,
    explanation: o.expl,
    fachwissen: { text: o.fw },
  }),
  dedupeKey: o.key,
})

const val = (o: {
  key: string
  q: string
  value: number
  unit?: string
  kind: 'integer' | 'decimal'
  eps?: number
  solution: string
  expl: string
  fw: string
}): Task =>
  valueTask({
    question: o.q,
    answerKind: o.kind,
    ...(o.unit ? { unit: o.unit } : {}),
    value: o.value,
    ...(o.kind === 'decimal' ? { eps: o.eps ?? 0.001 } : {}),
    solution: o.solution,
    explanation: o.expl,
    fachwissen: { text: o.fw },
    dedupeKey: o.key,
  })

const withMeta = (t: Task, key: string, fw: string): Task => ({ ...t, dedupeKey: key, fachwissen: { text: fw } })

const dec = (n: number): string => String(n).replace('.', ',')

// ─── ph-k8-lb4-frage: Forschungsfrage und Hypothese ─────────────────────────

const FW_FRAGE =
  'Eine Forschungsfrage benennt die Größe, die man verändert, und die Größe, die man misst, und lässt sich durch einen Versuch beantworten. Sie steht am Anfang des Forschungsvorhabens und bestimmt, was man im Versuch untersucht.'

const FW_FRAGE_ALLG =
  'Eine Forschungsfrage steht am Anfang eines Forschungsvorhabens und lenkt die Planung des Versuchs. An ihr entscheidet sich, welche Messgeräte und welche Messreihe man braucht.'

const FW_HYPOTHESE =
  'Eine Hypothese ist eine begründete, überprüfbare Vermutung über den Zusammenhang zweier Größen. Sie muss so genau sein, dass eine Messung sie bestätigen oder widerlegen kann.'

const frageNeu: Topic['generate'] = mixedVariants(
  // Geeignete Forschungsfrage erkennen
  (rng) => {
    const cases = [
      {
        k: 'auftrieb',
        q: 'Eine Gruppe will im Schulversuch untersuchen, wie sich die Auftriebskraft ändert, wenn man einen Körper unterschiedlich weit in Wasser eintaucht. Welche Formulierungen sind als Forschungsfrage für diesen Versuch geeignet?',
        right: [
          'Wie hängt die Auftriebskraft auf einen Körper vom Volumen seines eingetauchten Teils ab?',
          'Wie ändert sich die Anzeige eines Kraftmessers, wenn man den daran hängenden Körper tiefer in Wasser absenkt?',
        ],
        wrong: [
          'Wie fühlt sich Wasser in verschiedenen Schwimmbädern an?',
          'Der Auftrieb wächst mit dem eingetauchten Volumen des Körpers.',
          'Ist die Auftriebskraft nützlicher als die Gewichtskraft?',
        ],
        e: 'Geeignet sind Fragen, die eine veränderte Größe (eingetauchtes Volumen beziehungsweise Eintauchtiefe) mit einer gemessenen Größe (Auftriebskraft beziehungsweise Kraftanzeige) verbinden und sich mit Kraftmesser und Messzylinder beantworten lassen. Die Aussage über das Wachsen ist eine Hypothese, keine Frage. Die beiden anderen Formulierungen enthalten keine messbare Beziehung beziehungsweise eine Wertung.',
      },
      {
        k: 'draht',
        q: 'Zwei Schülerinnen wollen herausfinden, welchen Einfluss die Länge eines Metalldrahtes auf den Strom hat. Welche Formulierungen passen als Forschungsfrage zu ihrem Vorhaben?',
        right: [
          'Wie ändert sich die Stromstärke in einem Draht bei gleicher Spannung, wenn man seine Länge vergrößert?',
          'Wie hängt die Stromstärke von der Länge eines Konstantandrahtes ab, wenn die Spannung der Quelle konstant bleibt?',
        ],
        wrong: [
          'Ist ein langer Draht schöner als ein kurzer Draht?',
          'Die Stromstärke wird kleiner, je länger der Draht ist.',
          'Warum benutzt man in Kabeln eigentlich meistens Kupfer?',
        ],
        e: 'Die passenden Fragen verbinden die veränderte Größe (Drahtlänge) mit der gemessenen Größe (Stromstärke) und halten die Spannung fest. Die Aussage über die kleiner werdende Stromstärke ist bereits eine Vermutung, die Frage nach dem Kupfer eine Warum-Frage, die ein Versuch mit der Drahtlänge nicht beantwortet, und „schöner“ ist eine Wertung.',
      },
      {
        k: 'heizen',
        q: 'Eine Gruppe soll mit einem Tauchsieder untersuchen, wie sich Wasser beim Erwärmen verhält. Welche Formulierungen lassen sich als Forschungsfrage mit Thermometer und Stoppuhr beantworten?',
        right: [
          'Wie hängt die Temperaturzunahme von 250 g Wasser von der Heizdauer ab, wenn die Heizleistung gleich bleibt?',
          'Wie verändert sich die Temperatur von 250 g Wasser in den ersten zehn Minuten, in denen der Tauchsieder es erhitzt?',
        ],
        wrong: [
          'Ist heißes Wasser gefährlicher als Eiswasser?',
          'Was ist wohl das beste Gerät, um Wasser zu erhitzen?',
          'Wasser wird beim Erhitzen irgendwann ziemlich heiß.',
        ],
        e: 'Beide geeigneten Fragen nennen messbare Größen (Heizdauer und Temperaturzunahme) und lassen sich im Versuch beantworten. „Gefährlicher“ und „beste“ sind Wertungen, und die letzte Aussage ist so ungenau, dass sie nichts voraussagt.',
      },
    ] as const
    const c = pick(rng, [...cases])
    return multi({
      key: `ph:k8n:lb4:frage:geeignet:${c.k}`,
      q: c.q,
      right: c.right,
      wrong: c.wrong,
      solution: c.right.join(' / '),
      expl: c.e,
      fw: FW_FRAGE,
    })
  },
  // Überprüfbare Hypothese erkennen
  (rng) => {
    const cases = [
      {
        k: 'schnee',
        q: 'Warum sinkt man mit Skiern weniger tief in den Schnee ein als in Winterstiefeln? Welche Aussage ist eine überprüfbare Hypothese dazu?',
        right: 'Bei gleicher Gewichtskraft ist der Druck auf den Schnee umso kleiner, je größer die Auflagefläche ist.',
        wrong: [
          'Der Druck auf den Untergrund ist beim Skifahren ein wichtiges Thema.',
          'Wie groß ist der Druck unter einem Ski?',
          'Skier sind länger und breiter als Winterstiefel.',
        ],
        e: 'Eine Hypothese verknüpft zwei Größen, hier Auflagefläche und Druck, in einer Aussage, die man mit Messungen prüfen kann. Die zweite Antwort ist eine Frage, die anderen beiden nennen keinen messbaren Zusammenhang zweier Größen.',
      },
      {
        k: 'widerstand',
        q: 'Eine Gruppe vermutet etwas über den elektrischen Widerstand von Drähten gleichen Materials und gleicher Länge. Welche Aussage ist eine überprüfbare Hypothese?',
        right: 'Ein solcher Draht hat einen umso größeren elektrischen Widerstand, je dünner er ist.',
        wrong: [
          'Dicke Drähte sind für Elektrogeräte besser geeignet.',
          'Ob der Widerstand wohl von der Dicke des Drahtes abhängt?',
          'In vielen Elektrogeräten sind Widerstände eingebaut.',
        ],
        e: 'Die Hypothese sagt eine Richtung des Zusammenhangs voraus (dünner, größerer Widerstand), die man durch Messen von R an Drähten verschiedener Dicke prüfen kann. „Besser geeignet“ wertet nur, die Frage ist keine Vermutung, und die letzte Aussage ist eine Tatsache ohne Zusammenhang zweier Größen.',
      },
      {
        k: 'waerme',
        q: 'Eine Gruppe will vorhersagen, wie lange verschieden große Wassermengen auf derselben Heizplatte bis zu einer bestimmten Erwärmung brauchen. Welche Aussage ist eine überprüfbare Hypothese?',
        right: 'Bei gleicher Heizleistung dauert es umso länger, die Wassermenge um 10 K zu erwärmen, je größer sie ist.',
        wrong: [
          'Wasser wird bei Wärmezufuhr nach einiger Zeit warm.',
          'Wie lange dauert es eigentlich, einen Liter Wasser zu erwärmen?',
          'Heißes Wasser ist angenehmer als lauwarmes Wasser.',
        ],
        e: 'Die Hypothese nennt die Wassermenge und die Erwärmungsdauer und legt fest, dass bei gleicher Heizleistung gemessen wird. Dadurch kann eine Messreihe sie bestätigen oder widerlegen. Die anderen Aussagen sind zu unbestimmt, eine Frage beziehungsweise eine Geschmacksfrage.',
      },
    ] as const
    const c = pick(rng, [...cases])
    return mc(rng, {
      key: `ph:k8n:lb4:frage:hypothese:${c.k}`,
      q: c.q,
      right: c.right,
      wrong: c.wrong,
      expl: c.e,
      fw: FW_HYPOTHESE,
    })
  },
  // Satzarten einordnen
  (rng) => {
    const cases = [
      {
        k: 'auftrieb',
        q: 'Ordne jeder Aussage zu, ob sie eine Forschungsfrage, eine Hypothese oder ein Messergebnis ist.',
        items: [
          ['Wie hängt die Auftriebskraft vom Eintauchvolumen ab?', 0],
          ['Je größer das eingetauchte Volumen, desto größer ist die Auftriebskraft.', 1],
          ['Bei 50 cm³ Eintauchvolumen zeigt der Kraftmesser 0,5 N weniger an als in Luft.', 2],
          ['Wirkt der Auftrieb auch dann, wenn der Körper in Speiseöl getaucht wird?', 0],
          ['In Salzwasser ist der Auftrieb bei gleichem Volumen größer als in Leitungswasser.', 1],
          ['Nach dem Eintauchen von 100 cm³ in Speiseöl sinkt die Anzeige um 0,9 N.', 2],
        ] as const,
      },
      {
        k: 'draht',
        q: 'Ordne jede Aussage richtig ein: Forschungsfrage, Hypothese oder Messergebnis?',
        items: [
          ['Wie verändert sich die Stromstärke, wenn man den Draht verlängert?', 0],
          ['Je länger der Draht ist, desto kleiner ist die Stromstärke bei gleicher Spannung.', 1],
          ['Bei 2,0 m Draht und 4,0 V wurden 0,50 A gemessen.', 2],
          ['Hängt die Stromstärke vom Material des Drahtes ab?', 0],
          ['Ein Konstantandraht lässt bei gleicher Länge und Dicke weniger Strom durch als ein Kupferdraht.', 1],
          ['Mit dem 1,0 m langen Konstantandraht wurde bei 4,0 V genau 1,0 A abgelesen.', 2],
        ] as const,
      },
    ] as const
    const c = pick(rng, [...cases])
    return cls(rng, {
      key: `ph:k8n:lb4:frage:satzart:${c.k}`,
      q: c.q,
      slots: ['Forschungsfrage', 'Hypothese', 'Messergebnis'],
      items: c.items,
      solution: 'Fragen stellen ein Problem, Hypothesen sagen etwas voraus, Messergebnisse nennen gemessene Werte',
      expl: 'Eine Forschungsfrage endet mit einem Fragezeichen und lässt die Antwort offen. Eine Hypothese ist eine Vermutung als Aussage, die erst noch geprüft werden muss. Ein Messergebnis enthält konkrete gemessene Zahlen mit Einheit.',
      fw: 'Im Erkenntnisweg stehen die drei Satzarten an verschiedenen Stellen: Die Frage am Anfang, die Hypothese vor dem Versuch und das Messergebnis danach. Erst der Vergleich von Hypothese und Messergebnis zeigt, ob die Vermutung stimmt.',
    })
  },
  // Prüfbar oder nicht prüfbar
  (rng) =>
    cls(rng, {
      key: 'ph:k8n:lb4:frage:pruefbar',
      q: 'Welche Aussagen lassen sich in einem Schulversuch mit Messungen prüfen, welche nicht?',
      slots: ['mit Messungen prüfbar', 'so nicht prüfbar'],
      items: [
        ['Je tiefer man in Wasser taucht, desto größer ist der Schweredruck.', 0],
        ['Ein Schwimmbad mit 28 °C Wassertemperatur ist angenehmer als eines mit 24 °C.', 1],
        ['Bei gleicher zugeführter Wärme steigt die Temperatur von 100 g Aluminium stärker als die von 100 g Wasser.', 0],
        ['Ein Heizkörper unter dem Fenster sieht besser aus als einer an der Wand.', 1],
        ['Ein Kraftmesser zeigt für einen Stein in Wasser weniger an als in Luft.', 0],
        ['Man sollte im Unterricht lieber Auftrieb als Druck behandeln.', 1],
      ],
      solution: 'Messbare Zusammenhänge sind prüfbar, Geschmack und Wertungen nicht',
      expl: 'Prüfbar sind Aussagen über Größen, die man mit Druckmesser, Thermometer oder Kraftmesser erfassen kann. „Angenehmer“, „besser aussehen“ und „lieber behandeln“ hängen von persönlichem Urteil ab und lassen sich nicht messen.',
      fw: 'Naturwissenschaftliche Aussagen müssen durch Beobachtung und Messung überprüfbar sein. Wertungen und Geschmacksurteile gehören nicht dazu, denn zwei Menschen können sie unterschiedlich beurteilen, ohne dass eine Messung entscheidet.',
    }),
  // Zu allgemeine Frage präzisieren
  (rng) =>
    pairs(rng, {
      key: 'ph:k8n:lb4:frage:praezisieren',
      q: 'Diese Fragen sind für einen Versuch zu allgemein. Ordne jeder die präzisere Forschungsfrage zu, die man mit Messungen beantworten kann.',
      rows: [
        ['Was passiert mit Wasser beim Erwärmen?', 'Wie hängt die Temperaturzunahme von 200 g Wasser von der Heizdauer ab?'],
        ['Wie funktioniert ein Schiff aus Knete?', 'Wie ändert sich die Eintauchtiefe eines Knetschiffchens mit der Zahl der geladenen Büroklammern?'],
        ['Was hat Luft mit Druck zu tun?', 'Wie hängt der Druck einer eingeschlossenen Luftportion von ihrem Volumen ab, wenn die Temperatur gleich bleibt?'],
        ['Was bestimmt den Strom in einem Stromkreis?', 'Wie hängt die Stromstärke durch einen Widerstand von der angelegten Spannung ab?'],
      ],
      solution: 'Jede präzise Frage nennt die veränderte und die gemessene Größe',
      expl: 'Die allgemeinen Fragen lassen offen, was man verändert und was man misst. Die präziseren Fragen nennen beide Größen, zum Beispiel Heizdauer und Temperaturzunahme oder Spannung und Stromstärke.',
      fw: FW_FRAGE,
    }),
  // Ablauf des Erkenntnisweges
  () =>
    sortIt({
      key: 'ph:k8n:lb4:frage:erkenntnisweg',
      q: 'Bringe die Schritte eines Forschungsvorhabens in die richtige Reihenfolge, beginnend mit dem ersten Schritt.',
      ordered: [
        'Eine Beobachtung machen und eine Forschungsfrage stellen',
        'Eine begründete Hypothese formulieren',
        'Den Versuch planen und Messwerte aufnehmen',
        'Die Messwerte in Tabelle und Diagramm auswerten',
        'Das Ergebnis mit der Hypothese vergleichen',
      ],
      solution: 'Frage, Hypothese, Versuch, Auswertung, Vergleich mit der Hypothese',
      expl: 'Am Anfang steht die Frage, aus der man eine Hypothese ableitet. Danach folgt der Versuch mit Messwerten, die man auswertet. Erst am Ende vergleicht man das Ergebnis mit der Hypothese.',
      fw: 'Naturwissenschaftliche Ergebnisse sollen nachprüfbar sein. Deshalb folgt man beim Forschen einer festen Abfolge von Schritten, die man in einem Protokoll festhält.',
    }),
  // Hypothese widerlegt
  (rng) => {
    const cases = [
      {
        k: 'tiefe',
        q: 'Hypothese: „Je tiefer ein vollständig eingetauchter Körper hängt, desto größer ist die Auftriebskraft.“ Messung: In 5 cm, 15 cm und 30 cm Tiefe zeigt der Kraftmesser jedes Mal 1,6 N an. Was folgt daraus?',
        right: 'Die Hypothese wird nicht bestätigt: Bei vollständigem Eintauchen hängt die Auftriebskraft nicht von der Tiefe ab.',
        wrong: [
          'Die Messung ist misslungen, denn der Kraftmesser muss sich mit der Tiefe ändern.',
          'Die Hypothese ist bestätigt, weil der Körper in jeder Tiefe vollständig im Wasser war.',
          'Man ändert die Messwerte nachträglich so, dass sie zur Hypothese passen.',
        ],
        e: 'Die Messwerte bleiben bei wachsender Tiefe gleich. Das widerspricht der Hypothese, die einen wachsenden Auftrieb vorhersagt. Eine Hypothese darf nach der Messung verworfen werden; das ist ein Erkenntnisgewinn. Messwerte dürfen dagegen nicht angepasst werden.',
      },
      {
        k: 'dicke',
        q: 'Hypothese: „Dickere Drähte aus demselben Material haben bei gleicher Länge einen größeren Widerstand.“ Messung: Bei 0,2 mm² sind es 10 Ω, bei 0,4 mm² sind es 5 Ω und bei 0,8 mm² sind es 2,5 Ω. Was folgt daraus?',
        right: 'Die Messung widerspricht der Hypothese: Der Widerstand sinkt mit wachsender Dicke, die Hypothese wird verworfen.',
        wrong: [
          'Die Messung bestätigt die Hypothese, weil sich der Widerstand überhaupt ändert.',
          'Die Hypothese bleibt richtig, weil man sie vor der Messung aufgeschrieben hat.',
          'Die Messreihe sagt nichts aus, weil sie nur drei Messwerte enthält.',
        ],
        e: 'Verdoppelt man die Querschnittsfläche, halbiert sich der Widerstand. Das ist das Gegenteil der Vorhersage. Drei Messwerte reichen hier, um den Trend klar zu erkennen, und dass die Hypothese vorher aufgeschrieben wurde, macht sie nicht richtig.',
      },
    ] as const
    const c = pick(rng, [...cases])
    return mc(rng, {
      key: `ph:k8n:lb4:frage:widerlegt:${c.k}`,
      q: c.q,
      right: c.right,
      wrong: c.wrong,
      expl: c.e,
      fw: 'Eine Hypothese gilt erst dann als bestätigt, wenn die Messwerte zu ihrer Vorhersage passen. Aus dem Vergleich von Vorhersage und Messung zieht man den Schluss, nicht umgekehrt.',
    })
  },
  // Vorhersage aus Hypothese berechnen
  (rng) => {
    const cases = [
      {
        k: 'strom',
        q: 'Hypothese: Die Stromstärke durch einen Metalldraht ist proportional zur angelegten Spannung. Bei 2,0 V fließen 0,10 A. Welche Stromstärke sagt die Hypothese für 7,0 V voraus?',
        value: 0.35,
        unit: 'A',
        sol: 'Vorhersage 0,35 A bei 7,0 V',
        expl: 'Bei Proportionalität gilt I/U = konstant. Aus 0,10 A bei 2,0 V folgt 0,05 A je Volt. Für 7,0 V ergibt sich 7,0 · 0,05 A = 0,35 A.',
      },
      {
        k: 'heizzeit',
        q: 'Hypothese: Die Heizzeit bis zu einer bestimmten Erwärmung ist proportional zur Wassermasse. Ein Tauchsieder braucht für 0,50 kg Wasser 4,0 min. Welche Heizzeit sagt die Hypothese für 1,25 kg Wasser voraus?',
        value: 10,
        unit: 'min',
        sol: 'Vorhersage 10 min für 1,25 kg Wasser',
        expl: '1,25 kg sind das 2,5-Fache von 0,50 kg. Bei Proportionalität verlängert sich die Heizzeit um denselben Faktor: 2,5 · 4,0 min = 10 min.',
      },
      {
        k: 'druck',
        q: 'Hypothese: Der Schweredruck in einem Wasserbecken ist proportional zur Tiefe. In 2,0 m Tiefe misst ein Drucksensor 20 kPa Überdruck. Welchen Überdruck sagt die Hypothese für 5,5 m Tiefe voraus?',
        value: 55,
        unit: 'kPa',
        sol: 'Vorhersage 55 kPa in 5,5 m Tiefe',
        expl: 'Aus 20 kPa in 2,0 m folgt 10 kPa je Meter. Für 5,5 m ergibt sich 5,5 · 10 kPa = 55 kPa.',
      },
    ] as const
    const c = pick(rng, [...cases])
    return val({
      key: `ph:k8n:lb4:frage:vorhersage:${c.k}`,
      q: c.q,
      value: c.value,
      unit: c.unit,
      kind: Number.isInteger(c.value) ? 'integer' : 'decimal',
      solution: c.sol,
      expl: c.expl,
      fw: 'Aus einer Hypothese lässt sich eine Vorhersage für eine neue Messung ableiten. Stimmt die gemessene Größe im Rahmen der Messunsicherheit mit der Vorhersage überein, ist die Hypothese bestätigt.',
    })
  },
  // Merkmale guter Forschungsfragen
  () =>
    multi({
      key: 'ph:k8n:lb4:frage:merkmale',
      q: 'Woran erkennt man eine gut formulierte Forschungsfrage für einen Schulversuch?',
      right: [
        'Sie nennt die Größe, die man verändert, und die Größe, die man misst.',
        'Sie lässt sich mit den Messgeräten der Schule beantworten.',
        'Sie ist so eng gefasst, dass ein einzelner Versuch sie beantworten kann.',
      ],
      wrong: [
        'Sie enthält bereits das erwartete Ergebnis.',
        'Sie enthält eine Wertung wie „besser“ oder „schöner“.',
      ],
      solution: 'Zwei Größen, messbar, eng gefasst; kein Ergebnis und keine Wertung enthalten',
      expl: 'Eine gute Frage nennt die veränderte und die gemessene Größe, ist mit Schulgeräten beantwortbar und eng genug. Enthält sie das Ergebnis, wäre der Versuch überflüssig, und Wertungen lassen sich nicht messen.',
      fw: FW_FRAGE_ALLG,
    }),
  // Von der Beobachtung zur Forschungsfrage
  (rng) =>
    pairs(rng, {
      key: 'ph:k8n:lb4:frage:beobachtung',
      q: 'Aus Alltagsbeobachtungen werden Forschungsfragen. Ordne jeder Beobachtung die Forschungsfrage zu, die sich mit Messungen beantworten lässt.',
      rows: [
        [
          'Ein rohes Hühnerei sinkt in Leitungswasser, schwimmt aber in stark gesalzenem Wasser.',
          'Wie ändert sich die Auftriebskraft auf das Ei, wenn man mehr Salz im Wasser löst?',
        ],
        [
          'Beim Aufpumpen eines Fahrradreifens wird das Pumpenrohr spürbar warm.',
          'Wie hängt die Erwärmung des Pumpenrohres von der Zahl der Pumpstöße ab?',
        ],
        [
          'Beim Tauchen im Schwimmbad spürt Mia mit wachsender Tiefe einen zunehmenden Druck auf den Ohren.',
          'Wie ändert sich der Wasserdruck mit der Tiefe unter der Wasseroberfläche?',
        ],
        [
          'Ein Metalllöffel im heißen Tee wird am Stielende schnell warm, ein Holzlöffel kaum.',
          'Wie unterscheidet sich die Temperatur am Stielende von Löffeln aus Metall und Holz, die gleich lange im heißen Tee stehen?',
        ],
      ],
      solution: 'Jede Frage greift die Beobachtung auf und nennt eine veränderte und eine gemessene Größe',
      expl: 'Die passende Frage macht aus dem Eindruck eine messbare Beziehung: Salzgehalt und Auftriebskraft, Pumpstöße und Temperatur, Tiefe und Druck, Material und Temperatur am Stielende.',
      fw: FW_FRAGE,
    }),
  // Warum die Hypothese vor dem Versuch notieren
  (rng) =>
    mc(rng, {
      key: 'ph:k8n:lb4:frage:vorab',
      q: 'Warum schreibt man die Hypothese auf, bevor man den Versuch durchführt?',
      right: 'Damit man später ehrlich prüfen kann, ob die Messung sie bestätigt oder widerlegt.',
      wrong: [
        'Damit der Versuch sicher das erwartete Ergebnis liefert.',
        'Weil die Messgeräte sonst falsche Werte anzeigen würden.',
        'Eine Hypothese braucht man erst, nachdem die Messwerte vorliegen.',
      ],
      expl: 'Steht die Hypothese vorher fest, kann man sie nicht unbemerkt an die Messwerte anpassen. Der Versuch beeinflusst das Messergebnis nicht dadurch, dass man etwas vorher aufschreibt.',
      fw: FW_HYPOTHESE,
    }),
  // Vorhersage aus einer Hypothese ableiten
  () =>
    multi({
      key: 'ph:k8n:lb4:frage:vorhersage-ableiten',
      q: 'Hypothese: „Je größer die Auflagefläche ist, desto kleiner ist bei gleicher Gewichtskraft der Druck.“ Welche Beobachtungen sind Vorhersagen, die man damit im Versuch prüfen kann?',
      right: [
        'Derselbe Ziegelstein sinkt auf seiner breiten Seite weniger tief in Sand ein als auf seiner schmalen Seite.',
        'Ein Mensch sinkt auf einem untergelegten Brett in weichem Boden weniger tief ein als nur mit seinen Schuhen.',
      ],
      wrong: [
        'Ein schwererer Ziegelstein sinkt weniger tief in den Sand ein als ein leichterer.',
        'Derselbe Ziegelstein sinkt auf seiner schmalen Seite weniger tief in den Sand ein.',
        'Sand lässt sich leichter eindrücken als feuchte Erde.',
      ],
      solution: 'Gleiche Gewichtskraft, größere Fläche: geringere Eindrücktiefe',
      expl: 'Bleibt die Gewichtskraft gleich, soll eine größere Auflagefläche den Druck und damit die Eindrücktiefe verringern. Das gilt für den Ziegelstein auf der breiten Seite und für den Menschen auf dem Brett. Ein schwererer Stein ändert die Gewichtskraft, die schmale Seite sagt das Gegenteil voraus, und der Vergleich von Sand und Erde hat mit der Auflagefläche nichts zu tun.',
      fw: 'Aus einer Hypothese lassen sich Vorhersagen ableiten, die man im Versuch prüfen kann. Eine Vorhersage beschreibt, was man beobachten müsste, wenn die Hypothese stimmt.',
    }),
)

// ─── ph-k8-lb4-variablen: Variablen und Versuchsbedingungen ──────────────────

const FW_VAR =
  'Die unabhängige Variable stellt man selbst ein, die abhängige Variable misst man. Alle übrigen Größen, die den Versuch beeinflussen könnten, hält man konstant, damit der Einfluss der unabhängigen Variable erkennbar bleibt.'

const variablenNeu: Topic['generate'] = mixedVariants(
  // Rolle einer Größe bestimmen
  (rng) => {
    const cases = [
      {
        k: 'auftrieb-unabh',
        q: 'Ein Aluminiumzylinder (Höhe 8 cm) wird in Schritten von 1 cm in Wasser abgesenkt, ein Kraftmesser zeigt jeweils seine Anzeige. Welche Größe ist die unabhängige Variable?',
        right: 'Die Eintauchtiefe des Zylinders',
        wrong: ['Die Anzeige des Kraftmessers', 'Die Temperatur des Wassers', 'Die Höhe des Zylinders'],
        e: 'Die Eintauchtiefe stellt der Experimentierende selbst Schritt für Schritt ein. Sie ist die unabhängige Variable. Die Kraftanzeige ist das Ergebnis und damit abhängig.',
      },
      {
        k: 'metall-abh',
        q: 'Gleich schwere Kugeln aus Eisen, Kupfer und Aluminium werden mit gleich viel Wärme erwärmt. Jedes Mal wird gemessen, um wie viel Kelvin die Temperatur steigt. Welche Größe ist die abhängige Variable?',
        right: 'Die Temperaturzunahme der Kugel',
        wrong: ['Der Stoff der Kugel', 'Die Masse der Kugel', 'Die zugeführte Wärme'],
        e: 'Die Temperaturzunahme ist das Messergebnis und hängt vom Stoff ab, sie ist also die abhängige Variable. Der Stoff wird gewählt, Masse und zugeführte Wärme hält man gleich.',
      },
      {
        k: 'stempel-abh',
        q: 'Ein Stempel wird immer mit derselben Kraft von 20 N auf Knete gedrückt. Man wechselt zwischen Stempeln mit verschiedener Fläche und misst die Eindrücktiefe. Welche Größe ist die abhängige Variable?',
        right: 'Die Eindrücktiefe in der Knete',
        wrong: ['Die Fläche des Stempels', 'Die Kraft auf den Stempel', 'Die Dicke des Stempelstiels'],
        e: 'Die Eindrücktiefe hängt von der Stempelfläche ab und wird gemessen. Sie ist deshalb die abhängige Variable.',
      },
    ] as const
    const c = pick(rng, [...cases])
    return mc(rng, {
      key: `ph:k8n:lb4:variablen:rolle:${c.k}`,
      q: c.q,
      right: c.right,
      wrong: c.wrong,
      expl: c.e,
      fw: FW_VAR,
      instruction: 'Tippe die passende Größe:',
    })
  },
  // Alle drei Rollen zuordnen
  (rng) => {
    const slots = ['unabhängige Variable', 'abhängige Variable', 'konstant zu halten'] as const
    const cases = [
      {
        k: 'draht',
        q: 'Du untersuchst, wie die Stromstärke in einem Draht von seiner Länge abhängt. Ordne jede Größe ihrer Rolle im Versuch zu.',
        items: [
          ['Länge des Drahtes', 0],
          ['Stromstärke im Draht', 1],
          ['Spannung der Quelle (4,0 V)', 2],
          ['Material des Drahtes', 2],
          ['Querschnittsfläche des Drahtes', 2],
          ['Temperatur des Drahtes', 2],
        ] as const,
      },
      {
        k: 'druck',
        q: 'Du untersuchst, wie tief derselbe Ziegelstein in Sand einsinkt, wenn er auf unterschiedlich großen Seitenflächen steht. Welche Rolle hat jede Größe im Versuch?',
        items: [
          ['Auflagefläche des Ziegelsteins', 0],
          ['Eindrücktiefe im Sand', 1],
          ['Gewichtskraft des Ziegelsteins', 2],
          ['Art und Feuchtigkeit des Sandes', 2],
          ['Glätten des Sandes vor jedem Versuch', 2],
          ['Untergrund unter der Sandschicht', 2],
        ] as const,
      },
      {
        k: 'liquid',
        q: 'Du vergleichst den Auftrieb, den derselbe Körper in Wasser, Salzwasser und Speiseöl erfährt. Welche Rolle hat jede Größe?',
        items: [
          ['Art der Flüssigkeit', 0],
          ['Auftriebskraft laut Kraftmesser', 1],
          ['Verwendeter Probekörper (derselbe Aluminiumzylinder)', 2],
          ['Eingetauchtes Volumen (immer vollständig)', 2],
          ['Temperatur der Flüssigkeit', 2],
          ['Zeit, die der Körper in der Flüssigkeit hängt', 2],
        ] as const,
      },
    ] as const
    const c = pick(rng, [...cases])
    return cls(rng, {
      key: `ph:k8n:lb4:variablen:rollen:${c.k}`,
      q: c.q,
      slots,
      items: c.items,
      solution: 'Eine Größe wird verändert, eine gemessen, alle anderen bleiben gleich',
      expl: 'Die veränderte Größe ist unabhängig, die gemessene abhängig. Alle weiteren Größen, die das Ergebnis beeinflussen könnten, werden konstant gehalten.',
      fw: FW_VAR,
    })
  },
  // Was muss konstant bleiben
  (rng) => {
    const cases = [
      {
        k: 'druck',
        q: 'Du willst untersuchen, wie der Druck eines Klotzes auf den Untergrund von der Auflagefläche abhängt. Was muss dabei unverändert bleiben?',
        right: 'Die Gewichtskraft des Klotzes',
        wrong: [
          'Die Größe der Auflagefläche',
          'Der gemessene Druck auf den Untergrund',
          'Die Eindrücktiefe im Sand',
        ],
        e: 'Weil die Fläche verändert wird, muss die Gewichtskraft gleich bleiben. Auflagefläche, Druck und Eindrücktiefe sind die veränderte beziehungsweise die gemessenen Größen.',
      },
      {
        k: 'metall',
        q: 'Du willst herausfinden, ob sich eine Eisenkugel oder eine Kupferkugel bei gleicher zugeführter Wärme stärker erwärmt. Was muss gleich bleiben?',
        right: 'Masse der Kugeln, zugeführte Wärme und Anfangstemperatur',
        wrong: [
          'Der Stoff der Kugeln und die zugeführte Wärme',
          'Die Endtemperatur der Kugeln nach der Erwärmung',
          'Nur die Masse, die zugeführte Wärme darf sich unterscheiden',
        ],
        e: 'Verglichen wird der Stoff, deshalb darf er nicht gleich sein. Masse, Wärmezufuhr und Anfangstemperatur müssen übereinstimmen, damit der Unterschied der Erwärmung vom Stoff stammt.',
      },
    ] as const
    const c = pick(rng, [...cases])
    return mc(rng, {
      key: `ph:k8n:lb4:variablen:konstant:${c.k}`,
      q: c.q,
      right: c.right,
      wrong: c.wrong,
      expl: c.e,
      fw: FW_VAR,
    })
  },
  // Mehrfachauswahl konstant zu haltender Größen
  (rng) => {
    const cases = [
      {
        k: 'fluessigkeiten',
        q: 'Du vergleichst, wie stark sich Wasser und Speiseöl bei gleicher Heizzeit erwärmen. Welche Größen müssen für beide Flüssigkeiten gleich bleiben?',
        right: [
          'Masse der Flüssigkeit',
          'Leistung des Tauchsieders',
          'Anfangstemperatur',
          'Art des Gefäßes',
        ],
        wrong: ['Art der Flüssigkeit', 'Temperaturzunahme nach 3 min'],
        e: 'Die Art der Flüssigkeit ist die untersuchte Größe, die Temperaturzunahme das Ergebnis. Alle vier anderen Größen beeinflussen die Erwärmung und müssen für beide Becher übereinstimmen.',
      },
      {
        k: 'quader',
        q: 'Du untersuchst, wie die Auftriebskraft vom eingetauchten Volumen eines Quaders abhängt, indem du ihn verschieden tief in Wasser eintauchst. Welche Größen müssen gleich bleiben?',
        right: ['Dichte der Flüssigkeit', 'Form und Querschnitt des Quaders', 'Temperatur des Wassers'],
        wrong: ['Eingetauchtes Volumen des Quaders', 'Anzeige des Kraftmessers'],
        e: 'Das eingetauchte Volumen wird verändert, die Kraftanzeige wird gemessen. Flüssigkeit, Quader und Temperatur dürfen sich nicht ändern, sonst vermischen sich die Einflüsse.',
      },
    ] as const
    const c = pick(rng, [...cases])
    return multi({
      key: `ph:k8n:lb4:variablen:konstantmulti:${c.k}`,
      q: c.q,
      right: c.right,
      wrong: c.wrong,
      solution: c.right.join(', '),
      expl: c.e,
      fw: FW_VAR,
    })
  },
  // Fehler im Versuchsaufbau finden
  (rng) => {
    const cases = [
      {
        k: 'druck',
        q: 'Lea will zeigen, dass der Druck auf Sand mit der Auflagefläche sinkt. Sie stellt zuerst einen leichten Holzquader auf die große Fläche und dann einen schweren Metallquader auf die kleine Fläche und vergleicht die beiden Eindrücktiefen. Was ist an ihrem Versuch problematisch?',
        right: [
          'Fläche und Gewichtskraft sind gleichzeitig verschieden, deshalb bleibt unklar, welche Größe die Eindrücktiefe bestimmt.',
          'Zwei Einzelmessungen zeigen noch keinen sicheren Zusammenhang; mit mehr Flächen wäre er besser erkennbar.',
        ],
        wrong: [
          'Sand ist als Untergrund für Druckversuche grundsätzlich ungeeignet.',
          'Sie hätte beide Quader zusammen auf die kleine Fläche stellen müssen.',
          'Holz und Metall dürfen nicht im selben Versuch vorkommen.',
        ],
        e: 'Es muss genau eine Größe verändert werden, hier die Fläche. Weil auch die Gewichtskraft anders ist, kann man den Unterschied nicht eindeutig einer der beiden Größen zuordnen. Außerdem erkennt man einen Zusammenhang erst an mehreren Messwerten.',
      },
      {
        k: 'widerstand',
        q: 'Tim will prüfen, wie die Drahtlänge den Widerstand beeinflusst. Er vergleicht einen 1 m langen dünnen Eisendraht mit einem 2 m langen dicken Kupferdraht. Was ist an seinem Versuch problematisch?',
        right: [
          'Länge, Dicke und Material sind gleichzeitig verschieden, deshalb lässt sich der Einfluss der Länge nicht erkennen.',
          'Mit nur zwei Drähten sieht man nicht, wie der Widerstand mit der Länge zunimmt.',
        ],
        wrong: [
          'Er darf Eisen und Kupfer niemals in demselben Stromkreis verwenden.',
          'Er hätte zwei gleich lange Drähte nehmen müssen, weil nur gleiche Längen verglichen werden dürfen.',
          'Er hätte den Widerstand nicht messen dürfen, weil er sich nur berechnen lässt.',
        ],
        e: 'Zum Prüfen der Länge dürfen nur die Längen unterschiedlich sein. Beide Drähte müssen aus demselben Material sein und dieselbe Dicke haben. Für den Zusammenhang braucht man außerdem mehrere Längen.',
      },
    ] as const
    const c = pick(rng, [...cases])
    return multi({
      key: `ph:k8n:lb4:variablen:fehler:${c.k}`,
      q: c.q,
      right: c.right,
      wrong: c.wrong,
      solution: c.right.join(' / '),
      expl: c.e,
      fw: 'Damit ein Versuch aussagekräftig ist, muss man den Einfluss einer Größe getrennt von den übrigen beurteilen können. Ob ein Zusammenhang sicher erkennbar ist, hängt auch von der Zahl der Messwerte ab.',
    })
  },
  // Versuch → unabhängige Variable
  (rng) =>
    pairs(rng, {
      key: 'ph:k8n:lb4:variablen:zuordnung',
      q: 'Ordne jeder Versuchsbeschreibung die Größe zu, die darin die unabhängige Variable ist.',
      rows: [
        [
          'Ein Kraftmesser zeigt die Anzeige eines Körpers, der nacheinander in Wasser, Salzwasser und Speiseöl hängt.',
          'Art der Flüssigkeit',
        ],
        [
          'Bei fester Spannung wird die Stromstärke in Drähten gleichen Materials und gleicher Länge, aber verschiedener Dicke (Querschnittsfläche) gemessen.',
          'Querschnittsfläche des Drahtes',
        ],
        [
          'Ein Fahrradreifen wird mit 10, 20 und 30 Pumpstößen aufgepumpt, der Druck wird jeweils am Manometer abgelesen.',
          'Zahl der Pumpstöße',
        ],
        [
          'Ein Stempel von 4 cm² wird mit 10 N, 20 N und 30 N in Knete gedrückt, die Eindrücktiefe wird gemessen.',
          'Kraft auf den Stempel',
        ],
      ],
      solution: 'Flüssigkeit, Querschnittsfläche, Zahl der Pumpstöße, Kraft',
      expl: 'Die unabhängige Variable ist jeweils die Größe, die man selbst nacheinander verändert. Gemessen werden Kraftanzeige, Stromstärke, Reifendruck und Eindrücktiefe.',
      fw: FW_VAR,
    }),
  // Achsenbelegung
  (rng) => {
    const cases = [
      {
        k: 'zeit',
        q: 'Die Wassertemperatur wurde nach 0, 2, 4, 6 und 8 min gemessen. Was trägst du in einem Diagramm üblicherweise waagerecht (x-Achse) auf?',
        right: 'Die Zeit in min, weil man sie vorgibt',
        wrong: [
          'Die Temperatur in °C, weil man sie misst',
          'Die Masse des Wassers in g',
          'Die Leistung der Heizplatte in W',
        ],
        e: 'Die unabhängige Größe, hier die Zeit, trägt man waagerecht auf. Die gemessene Größe kommt auf die senkrechte Achse.',
      },
      {
        k: 'strom',
        q: 'Du hast die Stromstärke in Drähten der Längen 1 m, 2 m, 3 m und 4 m gemessen. Welche Größe gehört auf die senkrechte Achse?',
        right: 'Die Stromstärke in A, weil sie die gemessene Größe ist',
        wrong: [
          'Die Drahtlänge in m, weil man sie vorgibt',
          'Die Spannung der Quelle in V',
          'Das Material des Drahtes',
        ],
        e: 'Die abhängige, also gemessene Größe trägt man senkrecht auf. Die vorgegebene Drahtlänge steht waagerecht.',
      },
    ] as const
    const c = pick(rng, [...cases])
    return mc(rng, {
      key: `ph:k8n:lb4:variablen:achse:${c.k}`,
      q: c.q,
      right: c.right,
      wrong: c.wrong,
      expl: c.e,
      fw: 'In einem Diagramm gehört die unabhängige Variable auf die waagerechte Achse und die abhängige Variable auf die senkrechte Achse. Beide Achsen erhalten Größe und Einheit.',
    })
  },
  // Größe → Messgerät
  (rng) =>
    pairs(rng, {
      key: 'ph:k8n:lb4:variablen:geraete',
      q: 'Ordne jeder Größe das Messgerät zu, mit dem man sie im Schulversuch misst.',
      rows: [
        ['Stromstärke', 'Amperemeter'],
        ['Spannung', 'Voltmeter'],
        ['Temperatur', 'Thermometer'],
        ['Kraft', 'Kraftmesser'],
        ['Flüssigkeitsvolumen', 'Messzylinder'],
      ],
      solution: 'Amperemeter, Voltmeter, Thermometer, Kraftmesser, Messzylinder',
      expl: 'Jede Größe hat ihr eigenes Messgerät. Die Auswahl des Geräts gehört zum Planen, weil man abhängige und unabhängige Größe messen oder einstellen muss.',
      fw: 'Um eine Variable zu messen oder einzustellen, braucht man das passende Messgerät mit geeignetem Messbereich. Beim Schalten der Messgeräte kommt es darauf an, ob sie in Reihe oder parallel zum Bauteil liegen.',
    }),
  // Aussagen über Variablen
  () =>
    multi({
      key: 'ph:k8n:lb4:variablen:aussagen',
      q: 'Welche Aussagen über die Variablen in einem Versuch stimmen?',
      right: [
        'In einem Versuch ändert man nur die unabhängige Variable.',
        'Die abhängige Variable ist die Größe, die man misst.',
        'Konstant gehaltene Größen notiert man, damit andere den Versuch wiederholen können.',
      ],
      wrong: [
        'Die abhängige Variable stellt man vor dem Versuch fest ein.',
        'Alle Größen dürfen sich gleichzeitig ändern, wenn man genügend oft misst.',
      ],
      solution: 'Nur die unabhängige Variable wird verändert, die abhängige wird gemessen, die übrigen bleiben gleich',
      expl: 'Nur wenn eine Größe verändert wird und die übrigen konstant bleiben, lässt sich eine Wirkung zuordnen. Mehr Messungen ersetzen keine saubere Versuchsplanung. Notierte Bedingungen machen den Versuch wiederholbar.',
      fw: 'Als Variablen bezeichnet man die Größen, die in einem Versuch eine Rolle spielen. Jede hat in der Planung und im Protokoll eine eigene Aufgabe.',
    }),
  // Zahl der Messpunkte einer Versuchsreihe
  (rng) => {
    const cases = [
      {
        k: 'spannung',
        q: 'Du stellst am Netzgerät die Spannung von 1,0 V bis 6,0 V in Schritten von 1,0 V ein und misst jeweils die Stromstärke. Wie viele Messwerte entstehen?',
        value: 6,
        e: 'Die Spannungen sind 1,0 V; 2,0 V; 3,0 V; 4,0 V; 5,0 V und 6,0 V. Das sind 6 Messwerte.',
      },
      {
        k: 'heizdauer',
        q: 'Du notierst die Wassertemperatur zu Beginn (0 min) und danach alle 3 min bis einschließlich 12 min. Wie viele Messwerte hast du am Ende?',
        value: 5,
        e: 'Die Zeitpunkte sind 0 min, 3 min, 6 min, 9 min und 12 min. Der Startwert zählt mit, also 5 Messwerte.',
      },
      {
        k: 'tiefe',
        q: 'Ein Kraftmesser mit Körper wird in Schritten von 1 cm von 1 cm bis 8 cm Eintauchtiefe abgesenkt, jedes Mal wird die Anzeige abgelesen. Wie viele Messwerte entstehen?',
        value: 8,
        e: 'Die Eintauchtiefen sind 1 cm, 2 cm, … bis 8 cm, also 8 Werte.',
      },
    ] as const
    const c = pick(rng, [...cases])
    return val({
      key: `ph:k8n:lb4:variablen:messpunkte:${c.k}`,
      q: c.q,
      value: c.value,
      kind: 'integer',
      solution: `${c.value} Messwerte`,
      expl: c.e,
      fw: 'Beim Planen legt man fest, welche Werte die unabhängige Variable annimmt. Jeder eingestellte Wert liefert einen Messwert der abhängigen Variable und einen Punkt im Diagramm. Je mehr Messwerte eine Reihe enthält, desto sicherer lässt sich ein Zusammenhang erkennen.',
    })
  },
  // Wert der unabhängigen Variable bei einer späteren Messung bestimmen
  (rng) => {
    const cases = [
      {
        k: 'spannung',
        q: 'Du untersuchst, wie die Stromstärke in einem Draht von der Spannung abhängt. Am Netzgerät stellst du ab 1,0 V in Schritten von 0,5 V immer eine höhere Spannung ein. Welche Spannung stellst du bei der fünften Messung ein?',
        value: 3,
        unit: 'V',
        sol: 'Bei der fünften Messung 3,0 V',
        e: 'Die Spannungen der Messreihe sind 1,0 V; 1,5 V; 2,0 V; 2,5 V und 3,0 V. Die fünfte Messung gehört also zu 3,0 V.',
      },
      {
        k: 'tiefe',
        q: 'Ein Körper hängt an einem Kraftmesser und wird für eine Messreihe immer tiefer in Wasser abgesenkt: Du beginnst bei 2,0 cm Eintauchtiefe und vergrößerst sie bei jeder Messung um 1,5 cm. Welche Eintauchtiefe stellst du bei der vierten Messung ein?',
        value: 6.5,
        unit: 'cm',
        sol: 'Bei der vierten Messung 6,5 cm',
        e: 'Die Eintauchtiefen der Messreihe sind 2,0 cm; 3,5 cm; 5,0 cm und 6,5 cm. Die vierte Messung gehört also zu 6,5 cm.',
      },
      {
        k: 'masse',
        q: 'Du untersuchst, wie die Erwärmungsdauer von der Wassermasse abhängt. Dazu erwärmst du nacheinander 200 g, 300 g, 400 g und so weiter, bei jeder Messung 100 g mehr. Wie groß ist die Wassermasse bei der sechsten Messung?',
        value: 700,
        unit: 'g',
        sol: 'Bei der sechsten Messung 700 g',
        e: 'Die Wassermassen sind 200 g; 300 g; 400 g; 500 g; 600 g und 700 g. Die sechste Messung gehört also zu 700 g.',
      },
    ] as const
    const c = pick(rng, [...cases])
    return val({
      key: `ph:k8n:lb4:variablen:einstellen:${c.k}`,
      q: c.q,
      value: c.value,
      unit: c.unit,
      kind: Number.isInteger(c.value) ? 'integer' : 'decimal',
      eps: 0.001,
      solution: c.sol,
      expl: c.e,
      fw: 'Die unabhängige Variable stellt man im Versuch gezielt in gleichmäßigen Schritten ein. Zu jedem eingestellten Wert gehört ein Messwert der abhängigen Variable.',
    })
  },
)

// ─── ph-k8-lb4-messreihe: Messreihe auswerten ────────────────────────────────

const FW_PROP =
  'Zwei Größen sind proportional, wenn ihr Quotient immer gleich groß ist; im Diagramm liegen die Punkte dann auf einer Geraden durch den Ursprung. Ist der Zusammenhang linear, aber die Gerade geht nicht durch den Ursprung, sind die Größen nicht proportional.'

const FW_AUSGLEICH =
  'Messwerte streuen leicht und liegen deshalb nicht genau auf einer Geraden. Man zeichnet eine Ausgleichsgerade so, dass die Punkte möglichst gleichmäßig oberhalb und unterhalb von ihr liegen.'

const ZUSAMMENHANG = [
  'Die beiden Größen sind proportional zueinander.',
  'Der Zusammenhang ist linear, aber nicht proportional.',
  'Die beiden Größen sind umgekehrt proportional zueinander.',
  'Es liegt keine der drei Beziehungen proportional, linear oder umgekehrt proportional vor.',
] as const

/** Ausgleichsgerade durch den Ursprung zeichnen. */
const geradeScene = (x2: number, y2: number, xMax: number, yMax: number) => ({
  xRange: [0, xMax] as [number, number],
  yRange: [0, yMax] as [number, number],
  snap: 'integer' as const,
  objects: [{ id: 'ausgleich', kind: 'line' as const, x1: 0, y1: 0, x2, y2 }],
})

/** Bild der Messpunkte (ohne Lösungsgerade) für die Zeichenaufgabe. */
const messpunkteSvg = (xMax: number, yMax: number, pts: ReadonlyArray<readonly [number, number]>): string =>
  generateCoordinateSceneSvg({
    xRange: [0, xMax],
    yRange: [0, yMax],
    cellSize: 30,
    snap: 'integer',
    objects: pts.map(([x, y], i) => ({ id: `m${i}`, kind: 'point' as const, x, y, color: '#c62828' })),
  })

const messreiheNeu: Topic['generate'] = mixedVariants(
  // Art des Zusammenhangs aus der Tabelle erkennen
  (rng) => {
    const cases = [
      {
        k: 'proportional',
        q: 'Eine Heizplatte erwärmt 500 g Wasser. Die Temperaturzunahme Δϑ gegenüber dem Start wurde notiert:\n• t = 1 min: Δϑ = 4 K\n• t = 2 min: Δϑ = 8 K\n• t = 3 min: Δϑ = 12 K\n• t = 4 min: Δϑ = 16 K\nWelche Aussage über den Zusammenhang von Δϑ und t trifft zu?',
        right: 0,
        e: 'Der Quotient Δϑ/t ist in jeder Zeile gleich: 4 K : 1 min = 8 K : 2 min = 12 K : 3 min = 16 K : 4 min = 4 K/min. Damit sind Temperaturzunahme und Zeit proportional.',
      },
      {
        k: 'linear',
        q: 'Ein Drucksensor misst in einem Wasserbecken den Gesamtdruck einschließlich des Luftdrucks in verschiedenen Tiefen h:\n• h = 0 m: 100 kPa\n• h = 5 m: 150 kPa\n• h = 10 m: 200 kPa\n• h = 15 m: 250 kPa\nWelche Aussage über den Zusammenhang von Druck und Tiefe trifft zu?',
        right: 1,
        e: 'Je 5 m Tiefe kommen immer 50 kPa dazu, der Zusammenhang ist also linear. Die Quotienten p/h sind aber verschieden (30 kPa/m bei 5 m, 20 kPa/m bei 10 m), und bei h = 0 m ist p nicht null. Deshalb ist der Zusammenhang nicht proportional.',
      },
      {
        k: 'umgekehrt',
        q: 'Konstantandrähte gleicher Länge haben verschiedene Querschnittsflächen A. Gemessen wurde der Widerstand R:\n• A = 0,1 mm²: R = 8 Ω\n• A = 0,2 mm²: R = 4 Ω\n• A = 0,4 mm²: R = 2 Ω\nWelche Aussage über den Zusammenhang von R und A trifft zu?',
        right: 2,
        e: 'Verdoppelt man A, halbiert sich R. Das Produkt R · A ist in jeder Zeile gleich: 8 Ω · 0,1 mm² = 4 Ω · 0,2 mm² = 2 Ω · 0,4 mm² = 0,8 Ω·mm². Damit sind R und A umgekehrt proportional.',
      },
      {
        k: 'kurve',
        q: 'Heißer Kakao kühlt in einem Becher im Zimmer ab:\n• t = 0 min: 85 °C\n• t = 5 min: 67 °C\n• t = 10 min: 54 °C\n• t = 15 min: 44 °C\nWelche Aussage über den Zusammenhang von Temperatur und Zeit trifft zu?',
        right: 3,
        e: 'Die Abnahme beträgt zuerst 18 K, dann 13 K, dann 10 K je 5 min. Gleiche Zeitschritte führen also nicht zu gleichen Änderungen, der Zusammenhang ist nicht linear. Er ist auch nicht proportional und nicht umgekehrt proportional.',
      },
    ] as const
    const c = pick(rng, [...cases])
    return mc(rng, {
      key: `ph:k8n:lb4:messreihe:zusammenhang:${c.k}`,
      q: c.q,
      right: ZUSAMMENHANG[c.right],
      wrong: ZUSAMMENHANG.filter((_, i) => i !== c.right),
      expl: c.e,
      fw: FW_PROP + ' Bei umgekehrter Proportionalität ist das Produkt der beiden Größen immer gleich; verdoppelt man die eine Größe, halbiert sich die andere.',
    })
  },
  // Vorhersage aus proportionaler Messreihe
  (rng) => {
    const cases = [
      {
        k: 'draht',
        q: 'Der Widerstand eines Konstantandrahtes wurde für verschiedene Längen gemessen:\n• l = 1,0 m: R = 2,0 Ω\n• l = 2,0 m: R = 4,0 Ω\n• l = 3,0 m: R = 6,0 Ω\nDie Werte sind proportional. Welchen Widerstand erwartest du für denselben Draht bei 4,5 m Länge?',
        value: 9,
        unit: 'Ω',
        sol: 'Erwartet: R = 9,0 Ω bei 4,5 m',
        e: 'Der Quotient R/l beträgt 2,0 Ω/m. Für 4,5 m ergibt sich 4,5 m · 2,0 Ω/m = 9,0 Ω.',
      },
      {
        k: 'heizzeit',
        q: 'Bei der Erwärmung von Wasser mit einem Tauchsieder wurde gemessen:\n• t = 2 min: Δϑ = 6 K\n• t = 4 min: Δϑ = 12 K\n• t = 6 min: Δϑ = 18 K\nDie Werte sind proportional. Nach welcher Zeit erwartest du eine Zunahme um 45 K?',
        value: 15,
        unit: 'min',
        sol: 'Erwartet: nach 15 min',
        e: 'Der Quotient Δϑ/t beträgt 3 K/min. Für 45 K braucht man 45 K : 3 K/min = 15 min.',
      },
      {
        k: 'auftrieb',
        q: 'Ein Körper wird verschieden weit in Wasser eingetaucht. Gemessen wurde die Auftriebskraft F:\n• V = 20 cm³: F = 0,20 N\n• V = 40 cm³: F = 0,40 N\n• V = 60 cm³: F = 0,60 N\nDie Werte sind proportional. Welche Auftriebskraft erwartest du bei 150 cm³ eingetauchtem Volumen?',
        value: 1.5,
        unit: 'N',
        sol: 'Erwartet: F = 1,5 N bei 150 cm³',
        e: 'Der Quotient F/V beträgt 0,010 N/cm³. Für 150 cm³ ergibt sich 150 cm³ · 0,010 N/cm³ = 1,5 N.',
      },
    ] as const
    const c = pick(rng, [...cases])
    return val({
      key: `ph:k8n:lb4:messreihe:vorhersage:${c.k}`,
      q: c.q,
      value: c.value,
      unit: c.unit,
      kind: Number.isInteger(c.value) ? 'integer' : 'decimal',
      eps: 0.01,
      solution: c.sol,
      expl: c.e,
      fw: FW_PROP + ' Aus dem Proportionalitätsfaktor lassen sich Werte vorhersagen, die man nicht gemessen hat.',
    })
  },
  // Proportionalitätsfaktor bestimmen
  (rng) => {
    const cases = [
      {
        k: 'waermung',
        q: 'Ein Tauchsieder erwärmt Wasser. Zwischen Temperaturzunahme Δϑ und Zeit t besteht eine Proportionalität. Nach 5 min wurde Δϑ = 35 K gemessen. Wie groß ist der Proportionalitätsfaktor Δϑ : t?',
        value: 7,
        unit: 'K/min',
        e: 'Der Proportionalitätsfaktor ist der Quotient Δϑ : t = 35 K : 5 min = 7 K/min.',
      },
      {
        k: 'tiefe',
        q: 'In einem Becken ist der Überdruck p proportional zur Tiefe h. In 4,0 m Tiefe misst ein Sensor 40 kPa. Wie groß ist der Proportionalitätsfaktor p : h?',
        value: 10,
        unit: 'kPa/m',
        e: 'Der Proportionalitätsfaktor ist der Quotient p : h = 40 kPa : 4,0 m = 10 kPa/m.',
      },
      {
        k: 'auftrieb',
        q: 'Die Auftriebskraft F ist proportional zum eingetauchten Volumen V. Bei 250 cm³ wurde F = 2,5 N gemessen. Wie groß ist der Proportionalitätsfaktor F : V?',
        value: 0.01,
        unit: 'N/cm³',
        e: 'Der Proportionalitätsfaktor ist der Quotient F : V = 2,5 N : 250 cm³ = 0,010 N/cm³.',
      },
    ] as const
    const c = pick(rng, [...cases])
    return val({
      key: `ph:k8n:lb4:messreihe:faktor:${c.k}`,
      q: c.q,
      value: c.value,
      unit: c.unit,
      kind: Number.isInteger(c.value) ? 'integer' : 'decimal',
      eps: 0.0005,
      solution: `Proportionalitätsfaktor ${dec(c.value)} ${c.unit}`,
      expl: c.e,
      fw: 'Bei proportionalen Größen ist der Quotient aus der einen und der anderen Größe immer gleich. Dieser Proportionalitätsfaktor trägt eine Einheit, die sich aus den beiden Größen ergibt.',
    })
  },
  // Messpunkte eintragen
  (rng) => {
    const cases = [
      {
        k: 'wasser',
        q: 'Beim Erwärmen von Wasser wurde die Temperaturzunahme Δϑ gemessen: nach 1 min 3 K, nach 2 min 6 K, nach 3 min 9 K und nach 4 min 12 K. Trage die vier Messwerte als Punkte ein. Waagerecht: Zeit in min. Senkrecht: Temperaturzunahme in K.',
        pts: [
          { x: 1, y: 3 },
          { x: 2, y: 6 },
          { x: 3, y: 9 },
          { x: 4, y: 12 },
        ],
        xr: [0, 6] as [number, number],
        yr: [0, 14] as [number, number],
        sol: 'Punkte (1 | 3), (2 | 6), (3 | 9) und (4 | 12)',
        e: 'Jede Zeile der Messreihe ergibt einen Punkt aus Zeit und Temperaturzunahme. Die Punkte liegen auf einer Geraden durch den Ursprung.',
      },
      {
        k: 'draht',
        q: 'Der Widerstand eines Konstantandrahtes wurde bei den Längen 1 m, 2 m, 3 m und 4 m zu 2 Ω, 4 Ω, 6 Ω und 8 Ω gemessen. Trage die Messwerte als Punkte ein. Waagerecht: Länge in m. Senkrecht: Widerstand in Ω.',
        pts: [
          { x: 1, y: 2 },
          { x: 2, y: 4 },
          { x: 3, y: 6 },
          { x: 4, y: 8 },
        ],
        xr: [0, 6] as [number, number],
        yr: [0, 10] as [number, number],
        sol: 'Punkte (1 | 2), (2 | 4), (3 | 6) und (4 | 8)',
        e: 'Länge und Widerstand ergeben je einen Punkt. Verdoppelt man die Länge, verdoppelt sich auch der Widerstand.',
      },
      {
        k: 'tiefe',
        q: 'In einem Becken wurde der Überdruck in vier Tiefen gemessen: 1 m: 10 kPa, 2 m: 20 kPa, 3 m: 30 kPa und 4 m: 40 kPa. Trage die Messwerte als Punkte ein. Waagerecht: Tiefe in m (1 Kästchen = 1 m). Senkrecht: Überdruck, 1 Kästchen entspricht 5 kPa.',
        pts: [
          { x: 1, y: 2 },
          { x: 2, y: 4 },
          { x: 3, y: 6 },
          { x: 4, y: 8 },
        ],
        xr: [0, 6] as [number, number],
        yr: [0, 10] as [number, number],
        sol: 'Punkte (1 | 2), (2 | 4), (3 | 6) und (4 | 8) bei 5 kPa je Kästchen',
        e: 'Bei 5 kPa je Kästchen liegen 10 kPa auf Höhe 2, 20 kPa auf Höhe 4, 30 kPa auf Höhe 6 und 40 kPa auf Höhe 8.',
      },
    ] as const
    const c = pick(rng, [...cases])
    return coordinateClickTask({
      question: c.q,
      x: c.pts[0]!.x,
      y: c.pts[0]!.y,
      points: [...c.pts],
      xRange: [...c.xr],
      yRange: [...c.yr],
      cellSize: 28,
      solution: c.sol,
      explanation: c.e,
      instruction: 'Tippe die vier Messpunkte im Koordinatensystem an.',
      fachwissen: {
        text: 'Messwerte stellt man als Punkte in einem Diagramm dar, wobei die unabhängige Variable waagerecht und die abhängige senkrecht aufgetragen wird. Die Achsen brauchen einen gleichmäßigen Maßstab, damit man Zusammenhänge erkennt.',
      },
      dedupeKey: `ph:k8n:lb4:messreihe:punkte:${c.k}`,
    })
  },
  // Ausgleichsgerade zeichnen
  (rng) => {
    const cases = [
      {
        k: 'wasser',
        q: 'Ein Tauchsieder erwärmt Wasser. Die Temperaturzunahme wurde nach 1, 2, 3, 4 und 5 min zu 3 K, 6 K, 10 K, 11 K und 15 K gemessen. Weil die Werte leicht streuen, liegen sie nicht genau auf einer Geraden. Zeichne die Ausgleichsgerade durch den Ursprung, die möglichst nah an allen Messpunkten liegt. Waagerecht: Zeit in min. Senkrecht: Temperaturzunahme in K.',
        scene: geradeScene(5, 15, 6, 16),
        pts: [[1, 3], [2, 6], [3, 10], [4, 11], [5, 15]] as ReadonlyArray<readonly [number, number]>,
        dims: [6, 16] as const,
        sol: 'Gerade durch (0 | 0) und (5 | 15)',
        e: 'Die Punkte (1 | 3), (2 | 6) und (5 | 15) liegen genau auf der Geraden durch den Ursprung und (5 | 15), der Punkt (3 | 10) liegt 1 K darüber und (4 | 11) liegt 1 K darunter. Bei der Zeit 0 min ist die Temperaturzunahme 0 K, deshalb geht die Gerade durch den Ursprung.',
      },
      {
        k: 'draht',
        q: 'Der Widerstand eines Drahtes wurde bei den Längen 1 m bis 5 m zu 3 Ω, 4 Ω, 7 Ω, 7 Ω und 10 Ω gemessen. Die Werte streuen leicht. Ein Draht der Länge 0 m hat den Widerstand 0 Ω. Zeichne die Ausgleichsgerade durch den Ursprung. Waagerecht: Länge in m. Senkrecht: Widerstand in Ω.',
        scene: geradeScene(5, 10, 6, 12),
        pts: [[1, 3], [2, 4], [3, 7], [4, 7], [5, 10]] as ReadonlyArray<readonly [number, number]>,
        dims: [6, 12] as const,
        sol: 'Gerade durch (0 | 0) und (5 | 10)',
        e: 'Die Messpunkte liegen um die Gerade mit 2 Ω je Meter: (1 | 3) und (3 | 7) liegen etwas darüber, (4 | 7) etwas darunter, (2 | 4) und (5 | 10) genau auf ihr. Bei der Länge 0 m ist der Widerstand 0 Ω, deshalb geht die Gerade durch den Ursprung.',
      },
      {
        k: 'auftrieb',
        q: 'Ein Körper wird in Wasser eingetaucht. Bei den Volumina 20, 40, 60, 80 und 100 cm³ wurde die Auftriebskraft zu 0,2 N, 0,5 N, 0,6 N, 0,8 N und 1,0 N gemessen. Ohne eingetauchtes Volumen gibt es keinen Auftrieb. Zeichne die Ausgleichsgerade durch den Ursprung. Waagerecht: 1 Kästchen = 20 cm³. Senkrecht: 1 Kästchen = 0,1 N.',
        scene: geradeScene(5, 10, 6, 12),
        pts: [[1, 2], [2, 5], [3, 6], [4, 8], [5, 10]] as ReadonlyArray<readonly [number, number]>,
        dims: [6, 12] as const,
        sol: 'Gerade durch (0 | 0) und (5 | 10)',
        e: 'Bei dem gewählten Maßstab liegen die Messpunkte bei (1 | 2), (2 | 5), (3 | 6), (4 | 8) und (5 | 10). Die Gerade mit 2 Kästchen Höhe je Kästchen Breite, also 0,2 N je 20 cm³, liegt am nächsten an allen Punkten.',
      },
    ] as const
    const c = pick(rng, [...cases])
    return withMeta(
      coordinateDrawTask({
        question: c.q,
        solutionScene: c.scene,
        allowedTools: ['select', 'line', 'delete'],
        snap: 'integer',
        tol: 0.15,
        solution: c.sol,
        explanation: c.e,
        instruction: 'Die Messpunkte sind im Bild dargestellt. Zeichne die Gerade mit dem Geradenwerkzeug durch zwei Rasterpunkte.',
        visualContent: messpunkteSvg(c.dims[0], c.dims[1], c.pts),
      }),
      `ph:k8n:lb4:messreihe:ausgleich:${c.k}`,
      FW_AUSGLEICH + ' Ein Punkt, der weit entfernt liegt, deutet auf einen Messfehler hin.',
    )
  },
  // Proportionalitätsfaktor aus einer streuenden Messreihe
  (rng) => {
    const cases = [
      {
        k: 'draht',
        q: 'Der Widerstand eines Konstantandrahtes wurde bei drei Längen gemessen:\n• l = 1,0 m: R = 2,1 Ω\n• l = 2,0 m: R = 3,9 Ω\n• l = 3,0 m: R = 6,0 Ω\nDie Größen sind im Rahmen der Streuung proportional. Berechne für jede Zeile den Quotienten R : l und gib den Mittelwert der drei Quotienten an.',
        value: 2,
        unit: 'Ω/m',
        eps: 0.05,
        sol: 'Mittelwert der Quotienten etwa 2,0 Ω/m',
        e: 'Die Quotienten sind 2,1 Ω : 1,0 m = 2,1 Ω/m, 3,9 Ω : 2,0 m = 1,95 Ω/m und 6,0 Ω : 3,0 m = 2,0 Ω/m. Ihr Mittelwert beträgt (2,1 + 1,95 + 2,0) : 3 ≈ 2,02 Ω/m, also etwa 2,0 Ω/m.',
      },
      {
        k: 'waermung',
        q: 'Ein Tauchsieder erwärmt Wasser. Die Temperaturzunahme wurde zu drei Zeiten gemessen:\n• t = 2 min: Δϑ = 5,8 K\n• t = 4 min: Δϑ = 12,2 K\n• t = 6 min: Δϑ = 17,9 K\nDie Größen sind im Rahmen der Streuung proportional. Berechne für jede Zeile den Quotienten Δϑ : t und gib den Mittelwert der drei Quotienten an.',
        value: 3,
        unit: 'K/min',
        eps: 0.05,
        sol: 'Mittelwert der Quotienten etwa 3,0 K/min',
        e: 'Die Quotienten sind 5,8 K : 2 min = 2,9 K/min, 12,2 K : 4 min = 3,05 K/min und 17,9 K : 6 min ≈ 2,98 K/min. Ihr Mittelwert beträgt etwa 2,98 K/min, also rund 3,0 K/min.',
      },
      {
        k: 'tiefe',
        q: 'In einem Becken wurde der Überdruck in drei Tiefen gemessen:\n• h = 2,0 m: p = 19 kPa\n• h = 4,0 m: p = 41 kPa\n• h = 6,0 m: p = 59 kPa\nDie Größen sind im Rahmen der Streuung proportional. Berechne für jede Zeile den Quotienten p : h und gib den Mittelwert der drei Quotienten an.',
        value: 9.9,
        unit: 'kPa/m',
        eps: 0.15,
        sol: 'Mittelwert der Quotienten etwa 9,9 kPa/m',
        e: 'Die Quotienten sind 19 kPa : 2,0 m = 9,5 kPa/m, 41 kPa : 4,0 m = 10,25 kPa/m und 59 kPa : 6,0 m ≈ 9,83 kPa/m. Ihr Mittelwert beträgt etwa 9,86 kPa/m, also rund 9,9 kPa/m.',
      },
    ] as const
    const c = pick(rng, [...cases])
    return val({
      key: `ph:k8n:lb4:messreihe:quotienten:${c.k}`,
      q: c.q,
      value: c.value,
      unit: c.unit,
      kind: 'decimal',
      eps: c.eps,
      solution: c.sol,
      expl: c.e,
      fw: 'Messwerte streuen, deshalb sind die Quotienten einer Messreihe nicht genau gleich groß. Um einen Proportionalitätsfaktor aus mehreren Messungen zu erhalten, rechnet man alle Quotienten aus und mittelt sie.',
    })
  },
  // Bis wohin gilt die Proportionalität?
  (rng) => {
    const cases = [
      {
        k: 'sieden',
        q: 'Wasser mit 60 °C wird auf einer Heizplatte erwärmt:\n• t = 0 min: 60 °C\n• t = 1 min: 70 °C\n• t = 2 min: 80 °C\n• t = 3 min: 90 °C\n• t = 4 min: 100 °C\n• t = 5 min: 100 °C\n• t = 6 min: 100 °C\nBis zu welcher Zeit wächst die Temperatur gleichmäßig mit der Zeit?',
        right: 'Bis 4 min',
        wrong: ['Bis 3 min', 'Bis 5 min', 'Bis 6 min'],
        e: 'Von 0 min bis 4 min steigt die Temperatur um 10 K je Minute. Danach bleibt sie bei 100 °C, weil das Wasser siedet. Der gleichmäßige Anstieg endet also bei 4 min.',
      },
      {
        k: 'zylinder',
        q: 'Ein Zylinder wird mit der Grundfläche nach unten in Wasser abgesenkt. Die Auftriebskraft F wurde bei verschiedenen Eintauchtiefen h gemessen:\n• h = 1 cm: F = 0,5 N\n• h = 2 cm: F = 1,0 N\n• h = 3 cm: F = 1,5 N\n• h = 4 cm: F = 2,0 N\n• h = 5 cm: F = 2,0 N\n• h = 6 cm: F = 2,0 N\nBis zu welcher Eintauchtiefe ist die Auftriebskraft proportional zur Tiefe?',
        right: 'Bis 4 cm',
        wrong: ['Bis 3 cm', 'Bis 5 cm', 'Bis 6 cm'],
        e: 'Bis 4 cm wächst die Kraft um 0,5 N je Zentimeter. Dann ist der Zylinder ganz eingetaucht, das verdrängte Volumen wächst nicht mehr, und die Kraft bleibt bei 2,0 N. Der proportionale Bereich endet bei 4 cm.',
      },
    ] as const
    const c = pick(rng, [...cases])
    return mc(rng, {
      key: `ph:k8n:lb4:messreihe:bereich:${c.k}`,
      q: c.q,
      right: c.right,
      wrong: c.wrong,
      expl: c.e,
      fw: 'Eine Proportionalität gilt oft nur in einem begrenzten Bereich der Messwerte. Knickt der Verlauf im Diagramm ab, wirkt von dort an eine andere Ursache.',
    })
  },
  // Welche Schlüsse sind zulässig?
  () =>
    multi({
      key: 'ph:k8n:lb4:messreihe:schluesse',
      q: 'Zum Aufheizen von 500 g Wasser wurde gemessen:\n• t = 1 min: Δϑ = 4 K\n• t = 2 min: Δϑ = 8 K\n• t = 3 min: Δϑ = 12 K\n• t = 4 min: Δϑ = 16 K\n• t = 5 min: Δϑ = 20 K\nWelche Schlüsse sind aus dieser Messreihe zulässig?',
      right: [
        'Im Bereich von 1 bis 5 min ist die Zunahme proportional zur Zeit.',
        'Das Wasser erwärmt sich pro Minute um etwa 4 K.',
        'Für 3,5 min lässt sich eine Zunahme von etwa 14 K abschätzen.',
      ],
      wrong: [
        'Auch nach 60 min steigt die Temperatur sicher weiter mit 4 K pro Minute.',
        'Die Messreihe gilt unverändert auch für jede andere Wassermenge.',
      ],
      solution: 'Nur Aussagen im gemessenen Bereich und für die gemessene Wassermenge',
      expl: 'Innerhalb des gemessenen Bereichs ist Δϑ/t = 4 K/min, und 3,5 min liegen zwischen den Messpunkten (3,5 · 4 K = 14 K). Weit außerhalb, etwa bei 60 min, siedet das Wasser längst. Für andere Wassermengen wurde nichts gemessen.',
      fw: 'Eine Messreihe beschreibt einen Zusammenhang für die Bedingungen, unter denen sie aufgenommen wurde. Was darüber hinaus geschieht, muss man eigens untersuchen.',
    }),
  // Temperatur gegen Zeit: ϑ oder Δϑ proportional?
  (rng) =>
    mc(rng, {
      key: 'ph:k8n:lb4:messreihe:temperatur-delta',
      q: 'Wasser mit 20 °C wird gleichmäßig erwärmt, die Temperatur steigt um 5 K je Minute. Welche Aussage über Proportionalität ist richtig?',
      right: 'Die Temperaturzunahme Δϑ ist proportional zur Zeit, die Temperatur ϑ selbst nicht.',
      wrong: [
        'Die Temperatur ϑ ist proportional zur Zeit, weil sie gleichmäßig steigt.',
        'Weder die Temperatur ϑ noch die Zunahme Δϑ ändern sich gleichmäßig mit der Zeit.',
        'Sowohl die Temperatur ϑ als auch die Zunahme Δϑ sind proportional zur Zeit.',
      ],
      expl: 'Nach 1 min sind es 25 °C, nach 2 min 30 °C, nach 3 min 35 °C. Die Quotienten ϑ/t (25, 15, 11,7 °C/min) sind verschieden, die Zunahmen Δϑ = 5, 10, 15 K aber ergeben immer 5 K/min. Wegen des Startwertes 20 °C geht die ϑ-t-Gerade nicht durch den Ursprung.',
      fw: FW_PROP,
    }),
  // Diagrammform und Zusammenhang
  (rng) =>
    pairs(rng, {
      key: 'ph:k8n:lb4:messreihe:diagrammform',
      q: 'Ordne jeder Form des Diagramms den passenden Zusammenhang zu.',
      rows: [
        ['Ursprungsgerade durch alle Messpunkte', 'proportional'],
        ['Gerade, die die senkrechte Achse bei einem positiven Wert schneidet', 'linear, aber nicht proportional'],
        ['Kurve, die zuerst steil und dann immer flacher ansteigt und sich einem Endwert nähert', 'weder linear noch proportional'],
        ['Waagerechte Gerade', 'unabhängig von der waagerechten Größe'],
      ],
      solution: 'Ursprungsgerade: proportional; Gerade mit Achsenabschnitt: linear; flacher werdende Kurve: weder linear noch proportional; waagerechte Gerade: unabhängig',
      expl: 'Eine Ursprungsgerade bedeutet konstanten Quotienten, also Proportionalität. Schneidet die Gerade die senkrechte Achse bei einem Wert über null, ist der Zusammenhang linear, aber nicht proportional. Eine Kurve, die ihre Steigung ändert, ist nicht linear. Eine waagerechte Gerade zeigt, dass sich die Größe nicht ändert.',
      fw: FW_PROP,
    }),
  // Reihenfolge der Auswertung
  () =>
    sortIt({
      key: 'ph:k8n:lb4:messreihe:auswertung',
      q: 'Bringe die Schritte beim Auswerten einer Messreihe in eine sinnvolle Reihenfolge, beginnend mit dem ersten Schritt.',
      ordered: [
        'Messwerte in einer Tabelle ordnen',
        'Achsen beschriften und Maßstab wählen',
        'Messpunkte in das Diagramm eintragen',
        'Ausgleichsgerade oder -kurve zeichnen',
        'Zusammenhang in Worten oder als Formel beschreiben',
      ],
      solution: 'Tabelle, Achsen, Punkte, Ausgleichslinie, Zusammenhang beschreiben',
      expl: 'Erst die Tabelle ordnen, dann die Achsen mit Größe, Einheit und Maßstab festlegen. Danach folgen die Punkte, die Ausgleichslinie und zuletzt die Beschreibung des Zusammenhangs.',
      fw: 'Beim Auswerten wird aus einzelnen Zahlen eine Aussage über einen Zusammenhang. Dafür muss die Darstellung übersichtlich und der Maßstab gleichmäßig sein, sonst verfälscht sie den Eindruck.',
    }),
  // Auffälligen Messpunkt in einer proportionalen Reihe finden
  (rng) => {
    const cases = [
      {
        k: 'draht',
        q: 'Der Widerstand von Drähten desselben Materials und derselben Dicke wurde in Abhängigkeit von der Länge gemessen. Man erwartet Proportionalität:\n• l = 1,0 m: R = 2,0 Ω\n• l = 2,0 m: R = 4,1 Ω\n• l = 3,0 m: R = 8,9 Ω\n• l = 4,0 m: R = 8,0 Ω\n• l = 5,0 m: R = 9,9 Ω\nBei welcher Länge passt der Messwert nicht zur übrigen Reihe?',
        right: 'Bei 3,0 m',
        wrong: ['Bei 1,0 m', 'Bei 2,0 m', 'Bei 4,0 m'],
        e: 'Die Quotienten R : l betragen 2,0; 2,05; 2,97; 2,0 und 1,98 Ω/m. Nur bei 3,0 m weicht der Quotient deutlich ab, bei den übrigen Messwerten liegt er bei etwa 2,0 Ω/m. Der Wert 8,9 Ω ist ein Ausreißer, vermutlich ein Ablesefehler (erwartet wären etwa 6,0 Ω).',
      },
      {
        k: 'waermung',
        q: 'Wasser wird mit einem Tauchsieder gleichmäßig erwärmt. Man erwartet, dass die Temperaturzunahme proportional zur Zeit ist:\n• t = 1 min: Δϑ = 3 K\n• t = 2 min: Δϑ = 6 K\n• t = 3 min: Δϑ = 9 K\n• t = 4 min: Δϑ = 18 K\n• t = 5 min: Δϑ = 15 K\nBei welcher Zeit passt der Messwert nicht zur übrigen Reihe?',
        right: 'Bei 4 min',
        wrong: ['Bei 1 min', 'Bei 3 min', 'Bei 5 min'],
        e: 'Die Quotienten Δϑ : t betragen 3; 3; 3; 4,5 und 3 K/min. Nur bei 4 min weicht der Quotient ab. Der Wert 18 K passt nicht zur Reihe, erwartet wären 12 K. Wahrscheinlich wurden Ziffern vertauscht oder falsch abgelesen.',
      },
    ] as const
    const c = pick(rng, [...cases])
    return mc(rng, {
      key: `ph:k8n:lb4:messreihe:auffaellig:${c.k}`,
      q: c.q,
      right: c.right,
      wrong: c.wrong,
      expl: c.e,
      fw: 'Bei einer proportionalen Messreihe ist der Quotient aus beiden Größen in jeder Zeile gleich groß. Weicht der Quotient einer Zeile deutlich von den übrigen ab, ist dieser Messwert auffällig.',
    })
  },
  // Vorhersage am Messgerät einstellen
  (rng) => {
    const cases = [
      {
        k: 'strom',
        build: () =>
          meterReadTask({
            question:
              'An einem Metalldraht wurde gemessen: Bei 2,0 V fließen 0,20 A, die Stromstärke ist proportional zur Spannung. Der Draht wird nun an 4,5 V angeschlossen. Wohin muss der Zeiger des Amperemeters ausschlagen, wenn die Proportionalität gilt? Stelle den Zeiger auf diese Anzeige.',
            instrument: 'amperemeter',
            mode: 'set',
            min: 0,
            max: 0.6,
            majorStep: 0.1,
            minorStep: 0.05,
            unit: 'A',
            value: 0.45,
            range: 'Messbereich 0 … 0,6 A',
            solution: 'Erwartete Stromstärke 0,45 A',
            explanation:
              'Aus 0,20 A bei 2,0 V folgt 0,10 A je Volt. Bei 4,5 V erwartet man 4,5 · 0,10 A = 0,45 A, genau in der Mitte zwischen den Marken 0,4 A und 0,5 A.',
          }),
        fw: 'Aus einer proportionalen Messreihe lässt sich die Anzeige für eine neue Einstellung vorhersagen. Der Zeiger eines Messgeräts macht diese Vorhersage sichtbar.',
      },
      {
        k: 'spannung',
        build: () =>
          meterReadTask({
            question:
              'An einem Konstantandraht wurde gemessen: Bei 0,25 A liegen 1,0 V an, die Spannung ist proportional zur Stromstärke. Nun fließen 0,75 A durch den Draht. Wohin muss der Zeiger des Voltmeters ausschlagen, wenn die Proportionalität gilt? Stelle den Zeiger auf diese Anzeige.',
            instrument: 'voltmeter',
            mode: 'set',
            min: 0,
            max: 5,
            majorStep: 1,
            minorStep: 0.5,
            unit: 'V',
            value: 3,
            range: 'Messbereich 0 … 5 V',
            solution: 'Erwartete Spannung 3 V',
            explanation:
              '0,75 A sind das Dreifache von 0,25 A. Bei Proportionalität verdreifacht sich auch die Spannung: 3 · 1,0 V = 3,0 V, genau auf der Marke 3 V.',
          }),
        fw: 'Bei Proportionalität ändert sich die abhängige Größe um denselben Faktor wie die unabhängige. Verdreifacht man die Stromstärke, verdreifacht sich die Spannung.',
      },
      {
        k: 'temperatur',
        build: () =>
          meterReadTask({
            question:
              'Wasser startet bei 20 °C und erwärmt sich gleichmäßig um 6 K je Minute. Auf welche Temperatur muss die Flüssigkeitssäule des Thermometers nach 7 min steigen? Stelle die Säule auf diesen Wert.',
            instrument: 'thermometer',
            mode: 'set',
            min: 0,
            max: 100,
            majorStep: 10,
            minorStep: 2,
            unit: '°C',
            value: 62,
            range: 'Thermometer 0 … 100 °C',
            solution: 'Erwartete Temperatur 62 °C',
            explanation:
              'Die Zunahme beträgt 7 · 6 K = 42 K. Zur Starttemperatur 20 °C addiert ergibt das 62 °C, einen Strich nach der Marke 60 °C.',
          }),
        fw: 'Bei Vorhersagen aus einer Messreihe muss man die Zunahme einer Größe von der Größe selbst unterscheiden. Der Zeiger eines Messgeräts zeigt immer die Größe selbst an.',
      },
    ] as const
    const c = pick(rng, [...cases])
    return withMeta(c.build(), `ph:k8n:lb4:messreihe:erwartung:${c.k}`, c.fw)
  },
)

// ─── ph-k8-lb4-fehler: Messunsicherheit ──────────────────────────────────────

const FW_ABLESE =
  'Beim Ablesen einer Skala schätzt man zwischen zwei Strichen; als Ablesefehler rechnet man in der Schule mit etwa einem halben Skalenteil. Man liest so genau ab, wie es die Skala erlaubt.'

const FW_MITTEL =
  'Den Mittelwert bildet man, indem man alle Messwerte addiert und durch ihre Anzahl teilt. Er ist der beste Schätzwert, wenn dieselbe Größe mehrmals gemessen wurde.'

const FW_MEHRFACH =
  'Wiederholt man eine Messung, erhält man selten genau denselben Wert, die Messwerte streuen um einen mittleren Wert. Fehler lassen sich nach ihrer Wirkung auf die Messwerte unterscheiden.'

const FW_AUSREISSER =
  'Ein Ausreißer ist ein Messwert, der weit von den übrigen abweicht, etwa durch einen Ablese- oder Schreibfehler. Er fällt auf, wenn man alle Werte einer Reihe nebeneinander betrachtet.'

const FW_UMGANG =
  'Messwerte sind Beobachtungsdaten und dürfen nicht nach Wunsch verändert werden. Wenn ein Wert nicht berücksichtigt wird, muss das nachvollziehbar begründet sein.'

const fehlerNeu: Topic['generate'] = mixedVariants(
  // Ablesen so genau wie die Skala erlaubt
  (rng) => {
    const cases = [
      {
        k: 'kraft5',
        build: () =>
          meterReadTask({
            question:
              'Ein Schüler hängt ein Päckchen Büroklammern an einen Kraftmesser. Lies die Gewichtskraft so genau ab, wie es die Skala zulässt, auch wenn der Zeiger zwischen zwei Strichen steht.',
            instrument: 'kraftmesser',
            mode: 'read',
            min: 0,
            max: 5,
            majorStep: 1,
            minorStep: 0.1,
            unit: 'N',
            value: 2.35,
            range: 'Messbereich 0 … 5 N',
            solution: 'Anzeige 2,35 N, zwischen den Strichen 2,3 N und 2,4 N',
            explanation:
              'Ein Skalenteil beträgt 0,1 N. Die Markierung steht genau in der Mitte zwischen 2,3 N und 2,4 N, also bei 2,35 N. Die Ablesegenauigkeit beträgt etwa einen halben Skalenteil, also 0,05 N.',
          }),
        fw: FW_ABLESE,
      },
      {
        k: 'strom06',
        build: () =>
          meterReadTask({
            question:
              'Ein Amperemeter misst den Strom durch eine Lampe. Lies die Stromstärke so genau ab, wie die Skala es erlaubt.',
            instrument: 'amperemeter',
            mode: 'read',
            min: 0,
            max: 0.6,
            majorStep: 0.1,
            minorStep: 0.02,
            unit: 'A',
            value: 0.37,
            range: 'Messbereich 0 … 0,6 A',
            solution: 'Anzeige 0,37 A, zwischen den Strichen 0,36 A und 0,38 A',
            explanation:
              'Ein Skalenteil beträgt 0,02 A. Der Zeiger steht in der Mitte zwischen den Strichen 0,36 A und 0,38 A, also bei 0,37 A.',
          }),
        fw: FW_ABLESE,
      },
      {
        k: 'volt3',
        build: () =>
          meterReadTask({
            question:
              'Ein Voltmeter ist auf den Messbereich 0 … 3 V eingestellt und misst die Spannung an einer Batterie. Lies den Wert an der passenden Skala so genau ab, wie es geht.',
            instrument: 'voltmeter',
            mode: 'read',
            min: 0,
            max: 3,
            majorStep: 0.5,
            minorStep: 0.1,
            unit: 'V',
            value: 1.35,
            range: 'Messbereich 0 … 3 V',
            otherScale: { max: 15, majorStep: 5, minorStep: 1 },
            solution: 'Anzeige 1,35 V auf der Skala 0 … 3 V',
            explanation:
              'Im Messbereich 0 … 3 V gilt die Skala mit Skalenteilen von 0,1 V. Der Zeiger steht in der Mitte zwischen 1,3 V und 1,4 V, also bei 1,35 V. Die Zahlen der zweiten Skala (0 … 15 V) gelten für den anderen Messbereich.',
          }),
        fw: FW_ABLESE + ' Bei Geräten mit zwei Skalen liest man die Skala ab, die zum eingestellten Messbereich gehört.',
      },
      {
        k: 'thermo100',
        build: () =>
          meterReadTask({
            question:
              'Ein Laborthermometer steckt in einem Wasserbad. Lies die Temperatur so genau ab, wie es die Skala zulässt.',
            instrument: 'thermometer',
            mode: 'read',
            min: 0,
            max: 100,
            majorStep: 10,
            minorStep: 2,
            unit: '°C',
            value: 63,
            range: 'Thermometer 0 … 100 °C',
            solution: 'Anzeige 63 °C, zwischen den Strichen 62 °C und 64 °C',
            explanation:
              'Ein Skalenteil entspricht 2 °C. Die Flüssigkeitssäule endet in der Mitte zwischen 62 °C und 64 °C, also bei 63 °C.',
          }),
        fw: FW_ABLESE,
      },
      {
        k: 'kraft10',
        build: () =>
          meterReadTask({
            question:
              'Ein Kraftmesser mit grober Skala misst die Gewichtskraft eines Steins. Lies den Wert so genau ab, wie die Skala es erlaubt.',
            instrument: 'kraftmesser',
            mode: 'read',
            min: 0,
            max: 10,
            majorStep: 2,
            minorStep: 0.5,
            unit: 'N',
            value: 7.25,
            range: 'Messbereich 0 … 10 N',
            solution: 'Anzeige 7,25 N, zwischen den Strichen 7,0 N und 7,5 N',
            explanation:
              'Ein Skalenteil beträgt 0,5 N. Die Markierung steht in der Mitte zwischen 7,0 N und 7,5 N, also bei 7,25 N. Der Ablesefehler von etwa 0,25 N ist bei dieser groben Skala größer als bei feiner Teilung.',
          }),
        fw: FW_ABLESE,
      },
    ] as const
    const c = pick(rng, [...cases])
    return withMeta(c.build(), `ph:k8n:lb4:fehler:ablesen:${c.k}`, c.fw)
  },
  // Ablesefehler aus der Skala bestimmen
  (rng) => {
    const cases = [
      {
        k: 'kraft',
        q: 'Ein Kraftmesser hat Skalenteile von 0,2 N. Als Ablesefehler rechnet man mit einem halben Skalenteil. Wie groß ist der Ablesefehler?',
        value: 0.1,
        unit: 'N',
        e: 'Ein halber Skalenteil sind 0,2 N : 2 = 0,1 N.',
      },
      {
        k: 'strom',
        q: 'Ein Amperemeter hat Skalenteile von 0,02 A. Als Ablesefehler rechnet man mit einem halben Skalenteil. Wie groß ist der Ablesefehler?',
        value: 0.01,
        unit: 'A',
        e: 'Ein halber Skalenteil sind 0,02 A : 2 = 0,01 A.',
      },
      {
        k: 'zylinder',
        q: 'Ein Messzylinder hat Teilstriche im Abstand von 2 mL. Als Ablesefehler rechnet man mit einem halben Skalenteil. Wie groß ist der Ablesefehler?',
        value: 1,
        unit: 'mL',
        e: 'Ein halber Skalenteil sind 2 mL : 2 = 1 mL.',
      },
      {
        k: 'spannung',
        q: 'Ein Voltmeter hat Skalenteile von 0,5 V. Als Ablesefehler rechnet man mit einem halben Skalenteil. Wie groß ist der Ablesefehler?',
        value: 0.25,
        unit: 'V',
        e: 'Ein halber Skalenteil sind 0,5 V : 2 = 0,25 V.',
      },
    ] as const
    const c = pick(rng, [...cases])
    return val({
      key: `ph:k8n:lb4:fehler:ablesefehler:${c.k}`,
      q: c.q,
      value: c.value,
      unit: c.unit,
      kind: Number.isInteger(c.value) ? 'integer' : 'decimal',
      eps: 0.0005,
      solution: `Ablesefehler ${dec(c.value)} ${c.unit}`,
      expl: c.e,
      fw: FW_ABLESE,
    })
  },
  // Welches Gerät ist genauer?
  (rng) => {
    const cases = [
      {
        k: 'kraft',
        q: 'Du sollst die Gewichtskraft eines Körpers messen, die etwa 1,7 N beträgt. Kraftmesser A hat den Messbereich 0 … 2,5 N mit Skalenteilen von 0,05 N, Kraftmesser B den Messbereich 0 … 10 N mit Skalenteilen von 0,2 N. Als Ablesefehler rechnet man mit einem halben Skalenteil. Welcher ist besser geeignet?',
        right: 'Kraftmesser A, weil er feiner unterteilt ist und 1,7 N in seinen Messbereich passt',
        wrong: [
          'Kraftmesser B, weil ein größerer Messbereich immer genauere Werte liefert',
          'Kraftmesser B, weil der Zeiger dort sicher nicht am Anschlag steht',
          'Beide gleich, weil nur der Messbereich, nicht die Teilung die Genauigkeit bestimmt',
        ],
        e: 'Bei A beträgt der Ablesefehler etwa 0,025 N, bei B etwa 0,1 N. Weil 1,7 N noch im Messbereich von A liegt, ist A besser. Ein größerer Messbereich bedeutet gröbere Skalenteile.',
      },
      {
        k: 'zylinder',
        q: 'Du möchtest etwa 18 mL Wasser abmessen. Messzylinder A fasst 25 mL und hat Teilstriche von 0,5 mL, Messzylinder B fasst 100 mL und hat Teilstriche von 1 mL. Als Ablesefehler rechnet man mit einem halben Skalenteil. Welcher ist besser geeignet?',
        right: 'Messzylinder A, weil seine Teilung feiner ist und 18 mL hineinpassen',
        wrong: [
          'Messzylinder B, weil ein großer Zylinder immer genauer misst',
          'Messzylinder B, weil man dort weniger vorsichtig einfüllen muss',
          'Beide gleich, weil das Volumen nur von der Menge, nicht vom Gerät abhängt',
        ],
        e: 'A hat einen Ablesefehler von 0,25 mL, B von 0,5 mL. Der kleinere Zylinder liefert also das genauere Ergebnis, solange das Volumen in seinen Messbereich passt.',
      },
    ] as const
    const c = pick(rng, [...cases])
    return mc(rng, {
      key: `ph:k8n:lb4:fehler:geraet:${c.k}`,
      q: c.q,
      right: c.right,
      wrong: c.wrong,
      expl: c.e,
      fw: 'Wie genau man ablesen kann, hängt vom Skalenteil ab, denn der Ablesefehler beträgt einen halben Skalenteil. Jedes Messgerät hat außerdem einen Messbereich, über dessen Endwert hinaus es nicht misst.',
    })
  },
  // Mittelwert bilden
  (rng) => {
    const cases = [
      {
        k: 'kraft',
        q: 'Die Gewichtskraft eines Aluminiumblocks wurde fünfmal gemessen: 2,68 N; 2,71 N; 2,70 N; 2,69 N und 2,72 N. Berechne den Mittelwert.',
        value: 2.7,
        unit: 'N',
        e: 'Summe: 2,68 + 2,71 + 2,70 + 2,69 + 2,72 = 13,50. Geteilt durch 5 ergibt 2,70 N.',
      },
      {
        k: 'temperatur',
        q: 'Nach dem Mischen von zwei Wasserportionen wurde die Temperatur viermal abgelesen: 34,5 °C; 34,0 °C; 35,0 °C und 34,5 °C. Berechne den Mittelwert.',
        value: 34.5,
        unit: '°C',
        e: 'Summe: 34,5 + 34,0 + 35,0 + 34,5 = 138,0. Geteilt durch 4 ergibt 34,5 °C.',
      },
      {
        k: 'strom',
        q: 'Der Strom durch einen Widerstand wurde fünfmal abgelesen: 0,42 A; 0,40 A; 0,41 A; 0,41 A und 0,41 A. Berechne den Mittelwert.',
        value: 0.41,
        unit: 'A',
        e: 'Summe: 0,42 + 0,40 + 0,41 + 0,41 + 0,41 = 2,05. Geteilt durch 5 ergibt 0,41 A.',
      },
      {
        k: 'volumen',
        q: 'Das Volumen einer Flüssigkeit wurde von vier Gruppen im Messzylinder abgelesen: 48 mL; 50 mL; 52 mL und 50 mL. Berechne den Mittelwert.',
        value: 50,
        unit: 'mL',
        e: 'Summe: 48 + 50 + 52 + 50 = 200. Geteilt durch 4 ergibt 50 mL.',
      },
      {
        k: 'druck',
        q: 'Ein Manometer zeigt bei drei Ablesungen 1,62 bar; 1,58 bar und 1,60 bar. Berechne den Mittelwert.',
        value: 1.6,
        unit: 'bar',
        e: 'Summe: 1,62 + 1,58 + 1,60 = 4,80. Geteilt durch 3 ergibt 1,60 bar.',
      },
    ] as const
    const c = pick(rng, [...cases])
    return val({
      key: `ph:k8n:lb4:fehler:mittelwert:${c.k}`,
      q: c.q,
      value: c.value,
      unit: c.unit,
      kind: Number.isInteger(c.value) ? 'integer' : 'decimal',
      eps: 0.001,
      solution: `Mittelwert ${dec(c.value)} ${c.unit}`,
      expl: c.e,
      fw: FW_MITTEL,
    })
  },
  // Ausreißer erkennen
  (rng) => {
    const cases = [
      {
        k: 'zahlendreher',
        q: 'Vier Gruppen messen die Temperatur desselben Wasserbads: 21,2 °C; 21,4 °C; 21,3 °C und 12,4 °C. Welcher Wert ist ein Ausreißer?',
        right: '12,4 °C',
        wrong: ['21,2 °C', '21,3 °C', '21,4 °C'],
        e: 'Die drei Werte 21,2 °C, 21,3 °C und 21,4 °C liegen eng zusammen. Der Wert 12,4 °C weicht um fast 9 K ab, wahrscheinlich wurden die Ziffern vertauscht (21,4 °C).',
      },
      {
        k: 'komma',
        q: 'Fünf Ablesungen der Stromstärke: 0,48 A; 0,51 A; 0,50 A; 0,05 A und 0,49 A. Welcher Wert ist ein Ausreißer?',
        right: '0,05 A',
        wrong: ['0,48 A', '0,49 A', '0,51 A'],
        e: 'Die Werte 0,48 A bis 0,51 A streuen nur um wenige Hundertstel Ampere. Der Wert 0,05 A ist zehnmal kleiner, vermutlich wurde das Komma verrutscht oder an der falschen Skala abgelesen.',
      },
    ] as const
    const c = pick(rng, [...cases])
    return mc(rng, {
      key: `ph:k8n:lb4:fehler:ausreisser-erkennen:${c.k}`,
      q: c.q,
      right: c.right,
      wrong: c.wrong,
      expl: c.e,
      fw: FW_AUSREISSER,
    })
  },
  // Umgang mit einem Ausreißer
  (rng) =>
    mc(rng, {
      key: 'ph:k8n:lb4:fehler:ausreisser-umgang',
      q: 'In einer Messreihe fällt ein Wert auf, der weit von den übrigen abweicht. Was ist der richtige Umgang damit?',
      right: 'Den Wert markieren, die Ursache suchen und die Messung wiederholen, statt ihn stillschweigend zu entfernen.',
      wrong: [
        'Den Wert in den Mittelwert einrechnen, weil man nie einen Wert weglassen darf.',
        'Den Wert durch einen passenden ersetzen, damit die Reihe stimmig aussieht.',
        'Alle Messwerte verwerfen und den Versuch nicht weiterführen.',
      ],
      expl: 'Ein auffälliger Wert kann auf einen Ablesefehler hinweisen. Man prüft ihn, wiederholt die Messung und dokumentiert, wenn man ihn weglässt. Erfinden oder Ersetzen von Werten verfälscht die Ergebnisse, und die ganze Reihe zu verwerfen wäre übertrieben.',
      fw: FW_UMGANG,
    }),
  // Messergebnis mit Ablesefehler angeben
  (rng) => {
    const cases = [
      {
        k: 'kraft',
        q: 'Ein Kraftmesser mit Skalenteilen von 0,1 N zeigt genau 2,70 N an. Als Ablesefehler rechnet man mit einem halben Skalenteil. Wie schreibst du das Messergebnis mit seiner Unsicherheit?',
        right: '(2,70 ± 0,05) N',
        wrong: ['(2,70 ± 0,10) N', '(2,70 ± 0,50) N', '(2,75 ± 0,05) N'],
        e: 'Ein halber Skalenteil sind 0,1 N : 2 = 0,05 N. Der Messwert bleibt 2,70 N, die Unsicherheit wird mit ± dahintergesetzt. Ein ganzer Skalenteil (0,10 N) wäre zu groß angesetzt.',
      },
      {
        k: 'strom',
        q: 'Ein Amperemeter mit Skalenteilen von 0,02 A zeigt 0,36 A an. Als Ablesefehler rechnet man mit einem halben Skalenteil. Wie schreibst du das Messergebnis mit seiner Unsicherheit?',
        right: '(0,36 ± 0,01) A',
        wrong: ['(0,36 ± 0,02) A', '(0,36 ± 0,10) A', '(0,37 ± 0,01) A'],
        e: 'Ein halber Skalenteil sind 0,02 A : 2 = 0,01 A. Der Messwert 0,36 A bleibt unverändert, dahinter steht ± 0,01 A.',
      },
      {
        k: 'thermo',
        q: 'Ein Thermometer mit Skalenteilen von 2 °C zeigt 63 °C an. Als Ablesefehler rechnet man mit einem halben Skalenteil. Wie schreibst du das Messergebnis mit seiner Unsicherheit?',
        right: '(63 ± 1) °C',
        wrong: ['(63 ± 2) °C', '(63 ± 0,5) °C', '(62 ± 1) °C'],
        e: 'Ein halber Skalenteil sind 2 °C : 2 = 1 °C. Der Messwert 63 °C bleibt unverändert, dahinter steht ± 1 °C.',
      },
    ] as const
    const c = pick(rng, [...cases])
    return mc(rng, {
      key: `ph:k8n:lb4:fehler:angabe:${c.k}`,
      q: c.q,
      right: c.right,
      wrong: c.wrong,
      expl: c.e,
      fw: 'Ein Messergebnis besteht aus Messwert, Unsicherheit und Einheit. Die Unsicherheit gibt an, in welchem Bereich um den Messwert der wahre Wert liegen kann.',
    })
  },
  // Zufällige und systematische Fehler
  (rng) => {
    const slots = ['zufälliger Fehler', 'systematischer Fehler'] as const
    const cases = [
      {
        k: 'a',
        q: 'Ordne die Fehlerquellen ein. Streut der Fehler nach oben und unten, oder wirkt er immer in dieselbe Richtung?',
        items: [
          ['Das Thermometer zeigt in Eiswasser schon 1,5 °C statt 0 °C an.', 1],
          ['Beim Ablesen schätzt man den Stand der Flüssigkeitssäule mal etwas höher, mal etwas tiefer zwischen den Strichen.', 0],
          ['Der Kraftmesser zeigt ohne Last bereits 0,2 N an.', 1],
          ['Die Wassertemperatur schwankt durch ungleichmäßiges Rühren um etwa 0,2 K.', 0],
          ['Das Voltmeter zeigt wegen eines Defekts bei jeder Messung etwa 0,1 V zu viel an.', 1],
          ['Der Wasserspiegel im Messzylinder wackelt, die Ablesung streut um 1 mL.', 0],
        ] as const,
      },
      {
        k: 'b',
        q: 'Welche dieser Fehlerquellen sind zufällig, welche systematisch?',
        items: [
          ['Eine Waage zeigt unbelastet 3 g an.', 1],
          ['Die Anzeige einer Digitalwaage springt beim Wiegen zwischen 184 g und 186 g.', 0],
          ['Die Skala eines Thermometers ist beim Zusammenbau um zwei Teilstriche verrutscht.', 1],
          ['Beim Messzylinder wird einmal der obere, einmal der untere Rand des Wasserspiegels abgelesen.', 0],
          ['Das Thermometer hängt immer direkt über der Heizplatte und zeigt zu hohe Werte an.', 1],
          ['Der Zeiger des Amperemeters zittert leicht, die Anzeige wird mal höher, mal niedriger geschätzt.', 0],
        ] as const,
      },
    ] as const
    const c = pick(rng, [...cases])
    return cls(rng, {
      key: `ph:k8n:lb4:fehler:fehlerart:${c.k}`,
      q: c.q,
      slots,
      items: c.items,
      solution: 'Zufällige Fehler streuen, systematische Fehler wirken stets in eine Richtung',
      expl: 'Zufällige Fehler führen mal zu größeren, mal zu kleineren Werten. Systematische Fehler verschieben alle Messwerte in dieselbe Richtung, etwa durch einen falsch eingestellten Nullpunkt oder einen Defekt am Gerät.',
      fw: 'Zufällige Fehler lassen sich durch mehrfaches Messen und Mitteln verkleinern. Systematische Fehler dagegen bleiben bei Wiederholungen bestehen und müssen am Gerät oder am Aufbau beseitigt werden.',
    })
  },
  // Warum mehrfach messen?
  (rng) =>
    mc(rng, {
      key: 'ph:k8n:lb4:fehler:mehrfach',
      q: 'Warum misst man dieselbe Größe oft mehrmals und bildet den Mittelwert?',
      right: 'Zufällige Ablesefehler gleichen sich beim Mitteln teilweise aus.',
      wrong: [
        'Ein systematischer Fehler verschwindet, wenn man oft genug wiederholt.',
        'Das Messgerät wird bei jeder Wiederholung genauer.',
        'Damit jede Gruppe in der Klasse dieselbe Zahl erhält.',
      ],
      expl: 'Mal liest man etwas zu hoch, mal etwas zu niedrig ab; im Mittel gleichen sich diese Abweichungen aus. Ein systematischer Fehler wirkt jedes Mal gleich und bleibt im Mittelwert erhalten, und das Gerät selbst wird durch Wiederholen nicht besser.',
      fw: FW_MEHRFACH,
    }),
  // Nullpunktfehler berücksichtigen
  (rng) => {
    const cases = [
      {
        k: 'kraft',
        q: 'Ein Kraftmesser zeigt ohne Last bereits 0,3 N an. Mit einem Körper zeigt er 2,8 N. Welche Gewichtskraft hat der Körper tatsächlich?',
        value: 2.5,
        unit: 'N',
        e: 'Der Nullpunktfehler von 0,3 N steckt in jeder Anzeige. Die tatsächliche Gewichtskraft ist 2,8 N − 0,3 N = 2,5 N.',
      },
      {
        k: 'waage',
        q: 'Eine Waage zeigt unbelastet bereits 3 g an. Mit einem Becher voll Wasser zeigt sie 187 g. Welche Masse hat das Wasser mit Becher tatsächlich?',
        value: 184,
        unit: 'g',
        e: 'Der Nullpunktfehler von 3 g steckt in jeder Anzeige. Die tatsächliche Masse ist 187 g − 3 g = 184 g.',
      },
    ] as const
    const c = pick(rng, [...cases])
    return val({
      key: `ph:k8n:lb4:fehler:nullpunkt:${c.k}`,
      q: c.q,
      value: c.value,
      unit: c.unit,
      kind: Number.isInteger(c.value) ? 'integer' : 'decimal',
      eps: 0.01,
      solution: `Tatsächlicher Wert ${dec(c.value)} ${c.unit}`,
      expl: c.e,
      fw: 'Ein Nullpunktfehler ist ein systematischer Fehler: Das Gerät zeigt ohne Messgröße schon einen Wert an. Er verschiebt alle Anzeigen um denselben Betrag.',
    })
  },
  // Häufigkeit der Messwerte
  (rng) => {
    const cases = [
      {
        k: 'temperatur',
        q: 'Zwölf Gruppen lesen die Temperatur desselben Wasserbads ab: 20,3 °C; 20,4 °C; 20,3 °C; 20,2 °C; 20,5 °C; 20,3 °C; 20,4 °C; 20,3 °C; 20,2 °C; 20,4 °C; 20,3 °C und 20,1 °C. Zähle, wie oft jeder Wert vorkommt, und stelle die Häufigkeiten in einem Säulendiagramm dar.',
        cats: ['20,1 °C', '20,2 °C', '20,3 °C', '20,4 °C', '20,5 °C'],
        data: [1, 2, 5, 3, 1],
        yMax: 6,
        sol: '20,1 °C: 1; 20,2 °C: 2; 20,3 °C: 5; 20,4 °C: 3; 20,5 °C: 1',
        e: 'Gezählt ergeben sich 1, 2, 5, 3 und 1 Messungen, zusammen 12. Die Werte häufen sich um 20,3 °C, die Streuung beträgt etwa 0,2 K nach oben und unten.',
      },
      {
        k: 'strom',
        q: 'Zehn Messungen der Stromstärke: 0,50 A; 0,49 A; 0,50 A; 0,51 A; 0,50 A; 0,48 A; 0,49 A; 0,50 A; 0,52 A und 0,49 A. Zähle, wie oft jeder Wert vorkommt, und stelle die Häufigkeiten in einem Säulendiagramm dar.',
        cats: ['0,48 A', '0,49 A', '0,50 A', '0,51 A', '0,52 A'],
        data: [1, 3, 4, 1, 1],
        yMax: 5,
        sol: '0,48 A: 1; 0,49 A: 3; 0,50 A: 4; 0,51 A: 1; 0,52 A: 1',
        e: 'Gezählt ergeben sich 1, 3, 4, 1 und 1 Messungen, zusammen 10. Am häufigsten kommt 0,50 A vor; die übrigen Werte liegen um höchstens 0,02 A daneben.',
      },
    ] as const
    const c = pick(rng, [...cases])
    return withMeta(
      barChartTask({
        question: c.q,
        categories: [...c.cats],
        data: [...c.data],
        yMax: c.yMax,
        step: 1,
        yLabel: 'Anzahl',
        solution: c.sol,
        explanation: c.e,
      }),
      `ph:k8n:lb4:fehler:haeufigkeit:${c.k}`,
      'Bei vielen Messungen verteilen sich die Werte um einen Wert herum, die Säulen häufen sich in der Mitte. Die Breite dieser Verteilung zeigt die Streuung und damit die Unsicherheit der Messung.',
    )
  },
  // Streuung als Spannweite
  (rng) => {
    const cases = [
      {
        k: 'temperatur',
        q: 'Fünf Messungen der Wassertemperatur: 19,8 °C; 20,1 °C; 20,4 °C; 19,9 °C und 20,3 °C. Wie groß ist die Spannweite, also der Unterschied zwischen größtem und kleinstem Messwert?',
        value: 0.6,
        unit: 'K',
        e: 'Der größte Wert ist 20,4 °C, der kleinste 19,8 °C. Die Spannweite beträgt 20,4 °C − 19,8 °C = 0,6 K.',
      },
      {
        k: 'kraft',
        q: 'Fünf Messungen der Gewichtskraft: 3,42 N; 3,38 N; 3,45 N; 3,40 N und 3,41 N. Wie groß ist die Spannweite, also der Unterschied zwischen größtem und kleinstem Messwert?',
        value: 0.07,
        unit: 'N',
        e: 'Der größte Wert ist 3,45 N, der kleinste 3,38 N. Die Spannweite beträgt 3,45 N − 3,38 N = 0,07 N.',
      },
    ] as const
    const c = pick(rng, [...cases])
    return val({
      key: `ph:k8n:lb4:fehler:spannweite:${c.k}`,
      q: c.q,
      value: c.value,
      unit: c.unit,
      kind: 'decimal',
      eps: 0.0005,
      solution: `Spannweite ${dec(c.value)} ${c.unit}`,
      expl: c.e,
      fw: 'Die Streuung mehrerer Messungen lässt sich an der Spannweite erkennen. Sie sagt, wie weit die Messwerte auseinanderliegen, und ist ein einfaches Maß für die Unsicherheit der Messreihe.',
    })
  },
  // Richtig ablesen
  (rng) => {
    const cases = [
      {
        k: 'zylinder',
        q: 'Wie liest du den Wasserstand in einem Messzylinder richtig ab?',
        right: 'Mit den Augen auf Höhe des Wasserspiegels, am unteren Rand der gewölbten Oberfläche',
        wrong: [
          'Von schräg oben blickend, am oberen Rand der gewölbten Oberfläche',
          'Von schräg unten blickend, am oberen Rand der gewölbten Oberfläche',
          'Aus beliebiger Richtung, weil der Wasserstand überall gleich aussieht',
        ],
        e: 'Schaut man von oben oder unten, erscheint der Spiegel verschoben, man macht einen Ablesefehler. Bei Wasser liest man den unteren Rand der Wölbung in Augenhöhe ab.',
      },
      {
        k: 'zeiger',
        q: 'Wie liest du ein Zeigerinstrument mit Spiegelskala am sichersten ab?',
        right: 'Senkrecht von vorn, sodass der Zeiger und sein Spiegelbild einander verdecken',
        wrong: [
          'Schräg von links, damit man den Zeiger besser sieht',
          'Schräg von rechts, damit das Spiegelbild sichtbar bleibt',
          'Von oben auf das Gehäuse blickend, damit nichts spiegelt',
        ],
        e: 'Schaut man schräg auf den Zeiger, scheint er vor der Skala zu verrutschen (Parallaxenfehler). Der Spiegelstreifen zeigt, wann man genau senkrecht blickt: Zeiger und Spiegelbild decken sich.',
      },
    ] as const
    const c = pick(rng, [...cases])
    return mc(rng, {
      key: `ph:k8n:lb4:fehler:blickrichtung:${c.k}`,
      q: c.q,
      right: c.right,
      wrong: c.wrong,
      expl: c.e,
      fw: 'Eine Skala liegt in einer anderen Ebene als der Zeiger oder die Flüssigkeitsoberfläche. Deshalb hängt der abgelesene Wert von der Blickrichtung ab; diese Abweichung nennt man Parallaxe.',
    })
  },
  // Maßnahmen gegen Messunsicherheit
  () =>
    multi({
      key: 'ph:k8n:lb4:fehler:massnahmen',
      q: 'Du misst die Temperatur eines erwärmten Wasserbads und möchtest die Messunsicherheit verkleinern. Welche Maßnahmen helfen?',
      right: [
        'Ein Thermometer mit feinerer Skala verwenden',
        'Mehrmals ablesen und den Mittelwert bilden',
        'Das Wasser vor dem Ablesen umrühren',
        'Senkrecht auf die Flüssigkeitssäule schauen',
      ],
      wrong: [
        'Immer nur den größten der Messwerte notieren',
        'Ein Gerät mit möglichst großem Messbereich und grober Skala wählen',
      ],
      solution: 'Feinere Skala, mehrfach messen und mitteln, umrühren, senkrecht ablesen',
      expl: 'Eine feinere Skala, mehrfaches Ablesen, gleichmäßige Temperatur und die richtige Blickrichtung verkleinern die Unsicherheit. Nur den größten Wert zu notieren verzerrt das Ergebnis, und ein grober Messbereich vergrößert den Ablesefehler.',
      fw: 'Die Messunsicherheit hängt vom Messgerät, vom Ablesen und von den Versuchsbedingungen ab. Jeder dieser Punkte kann zu Abweichungen der Messwerte beitragen.',
    }),
  // Messbereich wählen
  (rng) =>
    mc(rng, {
      key: 'ph:k8n:lb4:fehler:messbereich',
      q: 'Eine Mignonzelle hat eine Spannung von etwa 1,5 V. Das Voltmeter hat die Messbereiche 0 … 3 V und 0 … 15 V. Welchen Messbereich wählst du?',
      right: 'Den Bereich 0 … 3 V, weil der Skalenteil dort kleiner und der Ablesefehler geringer ist',
      wrong: [
        'Den Bereich 0 … 15 V, weil ein größerer Messbereich immer genauere Werte liefert',
        'Den Bereich 0 … 15 V, weil der Zeiger dort stets in der Mitte der Skala steht',
        'Es ist egal, weil die Skalenteile in beiden Messbereichen gleich groß sind',
      ],
      expl: 'Bei kleinem Messbereich ist die Skala feiner geteilt, und der Zeiger schlägt weiter aus. Das verringert den Ablesefehler. Da die Spannung unter 3 V liegt, ist keine Überlastung zu befürchten.',
      fw: 'Ein Zeigerinstrument darf höchstens bis zum Endwert seines eingestellten Messbereichs belastet werden. Der Messbereich bestimmt auch, wie fein die Skala geteilt ist.',
    }),
  // Wo auf der Skala misst man am besten?
  (rng) =>
    mc(rng, {
      key: 'ph:k8n:lb4:fehler:skalenbereich',
      q: 'Ein Kraftmesser mit Messbereich 0 … 10 N hat einen Ablesefehler von 0,25 N. Du willst zwei Körper wiegen, der eine wiegt etwa 0,5 N, der andere etwa 8 N. Was gilt für die beiden Messungen?',
      right: 'Der Ablesefehler ist gleich groß, im Verhältnis zum Messwert aber beim leichten Körper viel bedeutender.',
      wrong: [
        'Beim leichten Körper ist der Ablesefehler kleiner, weil der Zeiger weniger weit ausschlägt.',
        'Der Ablesefehler ist in beiden Fällen auch im Verhältnis zum Messwert gleich bedeutend.',
        'Beim schweren Körper ist der Ablesefehler größer, weil die Feder stärker gedehnt wird.',
      ],
      expl: 'Der Ablesefehler hängt von der Teilung der Skala ab und bleibt etwa gleich. Bei 0,5 N macht 0,25 N die Hälfte des Messwertes aus, bei 8 N nur rund drei Prozent. Kleine Messwerte lassen sich mit einem solchen Gerät deshalb ungenau bestimmen.',
      fw: 'Der Ablesefehler gibt an, um wie viel man sich beim Ablesen ungefähr irren kann. Ob das viel oder wenig ist, hängt davon ab, wie groß der Messwert selbst ist.',
    }),
)

/**
 * Szenario-Gruppen (Regel 0c): Aufgaben desselben Versuchs teilen eine Content-Identität (contentIds),
 * damit höchstens eine davon in einer Runde vorkommt. Die dedupeKeys bleiben verschieden.
 * Schlüssel sind die dedupeKeys; jede Fallvariante wird einzeln aufgeführt.
 */
const P = 'ph:k8n:lb4:'
const SCENARIO_GROUPS: Record<string, string> = {
  // frage
  [`${P}frage:geeignet:auftrieb`]: 'k8lb4-frage-auftrieb-volumen',
  [`${P}frage:satzart:auftrieb`]: 'k8lb4-frage-auftrieb-volumen',
  [`${P}frage:geeignet:draht`]: 'k8lb4-frage-draht-laenge',
  [`${P}frage:satzart:draht`]: 'k8lb4-frage-draht-laenge',
  [`${P}frage:geeignet:heizen`]: 'k8lb4-frage-wasser-erwaermen',
  [`${P}frage:hypothese:waerme`]: 'k8lb4-frage-wasser-erwaermen',
  [`${P}frage:vorhersage:heizzeit`]: 'k8lb4-frage-wasser-erwaermen',
  [`${P}frage:hypothese:widerstand`]: 'k8lb4-frage-widerstand-dicke',
  [`${P}frage:widerlegt:dicke`]: 'k8lb4-frage-widerstand-dicke',
  [`${P}frage:hypothese:schnee`]: 'k8lb4-frage-auflageflaeche',
  [`${P}frage:vorhersage-ableiten`]: 'k8lb4-frage-auflageflaeche',
  // variablen
  [`${P}variablen:rolle:stempel-abh`]: 'k8lb4-var-druck-flaeche',
  [`${P}variablen:rollen:druck`]: 'k8lb4-var-druck-flaeche',
  [`${P}variablen:konstant:druck`]: 'k8lb4-var-druck-flaeche',
  [`${P}variablen:fehler:druck`]: 'k8lb4-var-druck-flaeche',
  [`${P}variablen:rolle:metall-abh`]: 'k8lb4-var-erwaermen-stoffe',
  [`${P}variablen:konstant:metall`]: 'k8lb4-var-erwaermen-stoffe',
  [`${P}variablen:konstantmulti:fluessigkeiten`]: 'k8lb4-var-erwaermen-stoffe',
  [`${P}variablen:rolle:auftrieb-unabh`]: 'k8lb4-var-auftrieb',
  [`${P}variablen:rollen:liquid`]: 'k8lb4-var-auftrieb',
  [`${P}variablen:konstantmulti:quader`]: 'k8lb4-var-auftrieb',
  [`${P}variablen:rollen:draht`]: 'k8lb4-var-draht',
  [`${P}variablen:fehler:widerstand`]: 'k8lb4-var-draht',
  // messreihe
  [`${P}messreihe:zusammenhang:proportional`]: 'k8lb4-mess-delta-t',
  [`${P}messreihe:vorhersage:heizzeit`]: 'k8lb4-mess-delta-t',
  [`${P}messreihe:faktor:waermung`]: 'k8lb4-mess-delta-t',
  [`${P}messreihe:punkte:wasser`]: 'k8lb4-mess-delta-t',
  [`${P}messreihe:ausgleich:wasser`]: 'k8lb4-mess-delta-t',
  [`${P}messreihe:quotienten:waermung`]: 'k8lb4-mess-delta-t',
  [`${P}messreihe:auffaellig:waermung`]: 'k8lb4-mess-delta-t',
  [`${P}messreihe:schluesse`]: 'k8lb4-mess-delta-t',
  [`${P}messreihe:temperatur-delta`]: 'k8lb4-mess-startwert',
  [`${P}messreihe:erwartung:temperatur`]: 'k8lb4-mess-startwert',
  [`${P}messreihe:vorhersage:draht`]: 'k8lb4-mess-draht-laenge',
  [`${P}messreihe:punkte:draht`]: 'k8lb4-mess-draht-laenge',
  [`${P}messreihe:ausgleich:draht`]: 'k8lb4-mess-draht-laenge',
  [`${P}messreihe:quotienten:draht`]: 'k8lb4-mess-draht-laenge',
  [`${P}messreihe:auffaellig:draht`]: 'k8lb4-mess-draht-laenge',
  [`${P}messreihe:vorhersage:auftrieb`]: 'k8lb4-mess-auftrieb-volumen',
  [`${P}messreihe:faktor:auftrieb`]: 'k8lb4-mess-auftrieb-volumen',
  [`${P}messreihe:ausgleich:auftrieb`]: 'k8lb4-mess-auftrieb-volumen',
  [`${P}messreihe:faktor:tiefe`]: 'k8lb4-mess-schweredruck',
  [`${P}messreihe:punkte:tiefe`]: 'k8lb4-mess-schweredruck',
  [`${P}messreihe:quotienten:tiefe`]: 'k8lb4-mess-schweredruck',
  [`${P}messreihe:zusammenhang:linear`]: 'k8lb4-mess-schweredruck',
  [`${P}messreihe:erwartung:strom`]: 'k8lb4-mess-strom-spannung',
  [`${P}messreihe:erwartung:spannung`]: 'k8lb4-mess-strom-spannung',
  // fehler
  [`${P}fehler:ablesen:kraft5`]: 'k8lb4-fehler-kraftmesser-skala',
  [`${P}fehler:ablesen:kraft10`]: 'k8lb4-fehler-kraftmesser-skala',
  [`${P}fehler:ablesefehler:kraft`]: 'k8lb4-fehler-kraftmesser-skala',
  [`${P}fehler:geraet:kraft`]: 'k8lb4-fehler-kraftmesser-skala',
  [`${P}fehler:ablesen:volt3`]: 'k8lb4-fehler-voltmeter-skala',
  [`${P}fehler:ablesefehler:spannung`]: 'k8lb4-fehler-voltmeter-skala',
  [`${P}fehler:messbereich`]: 'k8lb4-fehler-voltmeter-skala',
  [`${P}fehler:ablesen:strom06`]: 'k8lb4-fehler-amperemeter-skala',
  [`${P}fehler:ablesefehler:strom`]: 'k8lb4-fehler-amperemeter-skala',
  [`${P}fehler:angabe:strom`]: 'k8lb4-fehler-amperemeter-skala',
  [`${P}fehler:mittelwert:strom`]: 'k8lb4-fehler-amperemeter-mehrfach',
  [`${P}fehler:ausreisser-erkennen:komma`]: 'k8lb4-fehler-amperemeter-mehrfach',
  [`${P}fehler:haeufigkeit:strom`]: 'k8lb4-fehler-amperemeter-mehrfach',
  [`${P}fehler:ablesen:thermo100`]: 'k8lb4-fehler-thermometer',
  [`${P}fehler:angabe:thermo`]: 'k8lb4-fehler-thermometer',
  [`${P}fehler:mittelwert:temperatur`]: 'k8lb4-fehler-wasserbad-mehrfach',
  [`${P}fehler:ausreisser-erkennen:zahlendreher`]: 'k8lb4-fehler-wasserbad-mehrfach',
  [`${P}fehler:haeufigkeit:temperatur`]: 'k8lb4-fehler-wasserbad-mehrfach',
  [`${P}fehler:spannweite:temperatur`]: 'k8lb4-fehler-wasserbad-mehrfach',
  [`${P}fehler:ablesefehler:zylinder`]: 'k8lb4-fehler-messzylinder',
  [`${P}fehler:geraet:zylinder`]: 'k8lb4-fehler-messzylinder',
  [`${P}fehler:blickrichtung:zylinder`]: 'k8lb4-fehler-messzylinder',
  [`${P}fehler:angabe:kraft`]: 'k8lb4-fehler-kraftmesser-skala',
  [`${P}fehler:skalenbereich`]: 'k8lb4-fehler-kraftmesser-skala',
}

const withScenarioGroups =
  (gen: Topic['generate']): Topic['generate'] =>
  (rng) => {
    const task = gen(rng)
    const group = task.dedupeKey ? SCENARIO_GROUPS[task.dedupeKey] : undefined
    return group ? { ...task, contentIds: [...(task.contentIds ?? []), group] } : task
  }

export const PHYSIK_K8_LB4_NEU_GENERATORS: Record<string, Topic['generate']> = {
  'ph-k8-lb4-frage': withScenarioGroups(frageNeu),
  'ph-k8-lb4-variablen': withScenarioGroups(variablenNeu),
  'ph-k8-lb4-messreihe': withScenarioGroups(messreiheNeu),
  'ph-k8-lb4-fehler': withScenarioGroups(fehlerNeu),
}
