/**
 * Physik Gymnasium Sachsen, Klasse 10, Lernbereich 4: Hertzsche Wellen.
 * Neu-Aufgabenbanken für bisher leere Themen (händisch formuliert; neu: true / released: false,
 * nur für Prüfer und Entwickler sichtbar).
 *
 *   - ph-k10-lb4-em  Elektromagnetische Wellen (Entstehung qualitativ, Ausbreitung ohne Medium mit c)
 *   - ph-k10-lb4-spektrum  EM-Spektrum im Funk- und Mikrowellenbereich
 *   - ph-k10-lb4-radio  Radio und Modulation (Einblick)
 *   - ph-k10-lb4-antennen  Sender und Empfänger (Dipol, Schwingkreis, Abschirmung)
 *
 * Handgeschriebenes Geschwister (physik10.ts): ph-k10-lb4-hertz (Mischthema Hertzsche Wellen: nur
 * Begriffsfragen "Was sind Hertzsche Wellen?", Radio als drahtlose Übertragung, Radiowelle mit
 * λ in m -> f in MHz). Dessen Fragen und Szenarien kommen hier nicht vor.
 *
 * Abgrenzung:
 * - `ph-k10-lb4-spektrum` (hier) vs. `ph-k10-lb3-em-spektrum` (physikK10Lb3NeuTopics.ts, nur gelesen):
 *   LB3 behandelt Licht im Spektrum (Infrarot, sichtbar, Ultraviolett: Wellenlängen, Wirkung,
 *   Nachweis). Hier ausschließlich der Funkbereich (Lang- bis Kurzwelle, UKW, Mobilfunk, WLAN,
 *   Mikrowellenherd, Radar, Satellitenfunk). `ph-k10-lb3-cf` rechnet c = λ·f mit Lichtwellenlängen
 *   (nm, THz); hier mit Funkfrequenzen (kHz bis GHz) und anderen Szenarien.
 * - Modulation nur als Einblick (AM/FM qualitativ, Trägerwelle). Digitale Übertragung, Codierung
 *   und Bildpunkte gehören zu K10 LBW (`ph-k10-lbw-digital`, `ph-k10-lbw-medien`); hier kein
 *   Binärcode, keine Abtastung.
 * - K7 LB3 (Leistung/Energie: Mikrowelle 108 kJ in 90 s, WLAN-Router-Kosten) und K6 LB4 (Mikrowelle
 *   nur als Sicherheitsregel) bleiben unberührt; hier geht es um Wellenphysik, nicht um Energiekosten.
 *
 * Regeln (docs/PHYSIK-GYM-AUSBAU-PLAN.md, physik-agent-regeln):
 * - Alles bleibt neu: true / released: false; freigegebene Generatoren werden nicht angefasst.
 *   HAND_WRITTEN (physik10.ts) gewinnt bei Überschneidung.
 * - Jede Aufgabe hat einen eigenen dedupeKey (Präfix ph:k10n:), mindestens 10 unique Aufgaben je
 *   Thema; Aufgaben zum selben Szenario teilen eine Content-Identität (SCENARIO_GROUPS).
 * - Konventionen: Dezimalkomma, Einheiten. c = 3,0·10⁸ m/s. Die Fallbeschleunigung g wird in diesem
 *   Lernbereich nicht benötigt (physik10.ts nutzt sie hier nicht). Zehnerpotenzen sparsam und in der
 *   Aufgabe erklärt (1 kHz = 10³ Hz, 1 MHz = 10⁶ Hz, 1 GHz = 10⁹ Hz, 1 µs = 10⁻⁶ s). Tabellenwerte:
 *   Langwelle DCF77 77,5 kHz; Mittelwelle in Europa 531 bis 1602 kHz (Raster 9 kHz); UKW 87,5 bis
 *   108 MHz; Mobilfunk u. a. um 900 MHz (GSM 900), 1,8 GHz; WLAN 2,4 GHz und 5 GHz; Mikrowellenherd
 *   2,45 GHz; Satellitenfernsehen 10,7 bis 12,75 GHz. Gesundheitsfragen zu Mobilfunk gibt es nur als
 *   physikalische Abstandsrechnung (Leistungsdichte), keine Meinungs- oder Grenzwertfragen.
 * Prüfen: npx vitest run physikNeuQuality -t "K10 LB4"
 */
import type { Rng } from '../lib/rng'
import {
  barChartTask,
  causeEffectTask,
  choicePickTask,
  coordinateClickTask,
  dragDropSortTask,
  mixedVariants,
  multiSelectTask,
  numberLineMultiTask,
  pairMatchTask,
  rayDiagramTask,
  valueTask,
} from './taskHelpers'
import type { Task, Topic } from './types'

export const PHYSIK_K10_LB4_NEU_TOPIC_IDS: readonly string[] = [
  'ph-k10-lb4-em',
  'ph-k10-lb4-spektrum',
  'ph-k10-lb4-radio',
  'ph-k10-lb4-antennen',
]

// ─── lokale Helfer (nur in dieser Datei) ──────────────────────────────────────

const KEY = 'ph:k10n:'
const k = (short: string): string => `${KEY}${short}`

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
      dedupeKey: k(s.key),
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
  (): Task =>
    multiSelectTask({
      question: s.q,
      choices: [...s.right, ...s.wrong],
      correct: s.right,
      solution: s.right.join('; '),
      explanation: s.why,
      fachwissen: { text: s.fw },
      dedupeKey: k(s.key),
      instruction: 'Tippe alle zutreffenden Aussagen an:',
    })

interface PairSpec {
  key: string
  q: string
  pairs: Array<[string, string]>
  why: string
  fw: string
  leftTitle?: string
  rightTitle?: string
}

const buildLinks = (pairs: Array<[string, string]>, rng: Rng) => {
  const left = pairs.map(([l], i) => ({ id: `l${i}`, label: l }))
  const rightAll = pairs.map(([, r], i) => ({ id: `r${i}`, label: r }))
  const correctLinks: Record<string, string> = {}
  pairs.forEach((_, i) => {
    correctLinks[`l${i}`] = `r${i}`
  })
  return { left, right: shuffled(rng, rightAll), correctLinks }
}

const pm =
  (s: PairSpec) =>
  (rng: Rng): Task =>
    pairMatchTask({
      question: s.q,
      ...buildLinks(s.pairs, rng),
      solution: s.pairs.map(([l, r]) => `${l} → ${r}`).join('; '),
      explanation: s.why,
      fachwissen: { text: s.fw },
      dedupeKey: k(s.key),
      instruction: 'Tippe links einen Begriff, dann rechts die passende Zuordnung.',
    })

/** Ursache-Wirkung-Zuordnung; die Wirkungen werden je Seed gemischt. */
const ce =
  (s: PairSpec) =>
  (rng: Rng): Task =>
    causeEffectTask({
      question: s.q,
      ...buildLinks(s.pairs, rng),
      solution: s.pairs.map(([l, r]) => `${l} → ${r}`).join('; '),
      explanation: s.why,
      fachwissen: { text: s.fw },
      dedupeKey: k(s.key),
      ...(s.leftTitle ? { leftTitle: s.leftTitle } : {}),
      ...(s.rightTitle ? { rightTitle: s.rightTitle } : {}),
    })

interface ValSpec {
  key: string
  q: string
  value: number
  unit?: string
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
      ...(s.unit ? { unit: s.unit } : {}),
      value: s.value,
      solution: `${de(s.value)}${s.unit ? ` ${s.unit}` : ''}`,
      explanation: s.why,
      fachwissen: { text: s.fw },
      dedupeKey: k(s.key),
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
      dedupeKey: k(s.key),
    })

/** Widget-Aufgaben nehmen kein Fachwissen/keinen dedupeKey im Input: hier anhängen. */
const tag = (t: Task, key: string, fw: string): Task => ({ ...t, dedupeKey: k(key), fachwissen: { text: fw } })

// ─── ph-k10-lb4-em: Elektromagnetische Wellen ─────────────────────────────────

const em: Topic['generate'] = mixedVariants(
  mc({
    key: 'em-entstehung-draht',
    q: 'Von einem geraden Draht soll eine elektromagnetische Welle ausgehen. Was muss im Draht geschehen?',
    right: 'Elektrische Ladungen müssen im Draht schnell hin und her schwingen, also ständig beschleunigt werden.',
    wrong: [
      'Ein Gleichstrom muss möglichst lange und möglichst gleichmäßig durch den Draht fließen.',
      'Der Draht muss stark positiv aufgeladen werden und danach möglichst ruhig bleiben.',
      'Der Draht muss in der Nähe eines starken Dauermagneten dauerhaft ruhen.',
    ],
    why: 'Eine Welle entsteht nur, wenn sich die Felder zeitlich ändern. Ruhende Ladungen und gleichmäßige Ströme erzeugen zeitlich konstante Felder. Schwingende Ladungen ändern ihr elektrisches und magnetisches Feld ständig, und diese Änderungen lösen sich als Welle ab.',
    fw: 'Ein sich änderndes elektrisches Feld ist von einem Magnetfeld umgeben, ein sich änderndes Magnetfeld erzeugt wiederum ein elektrisches Feld. Eine elektromagnetische Welle ist die Folge solcher sich gegenseitig erzeugenden Feldänderungen.',
  }),
  ce({
    key: 'em-ladung-folge',
    q: 'Was ändert sich im Raum um einen Draht, wenn in ihm unterschiedliche Vorgänge ablaufen? Ordne jedem Vorgang die Folge für die Felder zu.',
    pairs: [
      ['Eine Ladung ruht auf einer Metallkugel.', 'Es gibt nur ein zeitlich konstantes elektrisches Feld, keine Welle.'],
      ['Ein gleichmäßiger Gleichstrom fließt im Draht.', 'Das Magnetfeld bleibt zeitlich konstant, es gibt keine Welle.'],
      ['Ladungen schwingen im Draht sehr schnell hin und her.', 'Elektrisches und magnetisches Feld lösen sich als Welle ab.'],
      ['Eine Gewitterwolke entlädt sich in einem Blitz.', 'Kurzzeitig starke Feldänderungen strahlen als Störimpuls aus.'],
    ],
    why: 'Nur zeitlich veränderliche Felder strahlen Energie ab. Eine ruhende Ladung und ein konstanter Strom erzeugen zwar Felder, doch diese ändern sich nicht. Schwingende Ladungen und der schnelle Ladungsausgleich im Blitz ändern die Felder dagegen sehr schnell.',
    fw: 'Jede Ladung ist von einem elektrischen Feld umgeben, jeder Strom von einem Magnetfeld. Ob sich diese Felder mit der Zeit ändern, hängt davon ab, wie sich die Ladungen bewegen.',
    leftTitle: 'Vorgang',
    rightTitle: 'Folge für die Felder',
  }),
  mc({
    key: 'em-vakuum-sonde',
    q: 'Zwischen Erde und einer Raumsonde ist fast nur leerer Raum. Trotzdem empfängt man ihre Funksignale. Warum ist das bei Funkwellen möglich, bei Schall aber nicht?',
    right: 'Elektromagnetische Wellen bestehen aus sich ausbreitenden Feldern und brauchen keinen Stoff, der mitschwingt.',
    wrong: [
      'Im Weltraum gibt es genug dünnes Gas, in dem sich Funkwellen wie Schall ausbreiten.',
      'Funkwellen sind besonders schnelle Schallwellen, die auch fast leeren Raum durchdringen.',
      'Die Sonde sendet so stark, dass sie sich in ihrer Umgebung Luft als Träger erzeugt.',
    ],
    why: 'Schall ist die Schwingung von Teilchen und braucht deshalb einen Stoff. Eine elektromagnetische Welle besteht dagegen aus schwingenden Feldern, die sich auch im Vakuum ausbreiten.',
    fw: 'Schall ist eine mechanische Welle: Dabei schwingen die Teilchen eines Stoffes. Elektrische und magnetische Felder werden von Ladungen und Strömen erzeugt.',
  }),
  mc({
    key: 'em-feldrichtung',
    q: 'Wie schwingen das elektrische und das magnetische Feld in einer elektromagnetischen Welle im Vakuum?',
    right: 'Beide schwingen senkrecht zueinander und senkrecht zur Ausbreitungsrichtung der Welle.',
    wrong: [
      'Beide schwingen in Ausbreitungsrichtung der Welle, so wie die Luft bei einer Schallwelle.',
      'Nur das elektrische Feld schwingt, das Magnetfeld bleibt dabei überall konstant.',
      'Beide schwingen in dieselbe Richtung, die senkrecht zur Ausbreitungsrichtung der Welle steht.',
    ],
    why: 'Elektromagnetische Wellen sind Querwellen. Das elektrische und das magnetische Feld schwingen senkrecht zur Ausbreitungsrichtung und stehen zusätzlich senkrecht aufeinander. Beide Felder ändern sich dabei gleichzeitig.',
    fw: 'Man unterscheidet Längswellen und Querwellen danach, wie die Schwingungsrichtung zur Ausbreitungsrichtung liegt. Elektrische und magnetische Felder haben an jedem Ort eine Richtung und eine Stärke.',
  }),
  ms({
    key: 'em-multi-eigenschaften',
    q: 'Welche Aussagen über elektromagnetische Wellen sind richtig?',
    right: [
      'Sie übertragen Energie von der Quelle zum Empfänger.',
      'Im Vakuum breiten sich alle mit der Geschwindigkeit c aus.',
      'Sie werden von beschleunigten Ladungen ausgesandt.',
    ],
    wrong: [
      'Ihre Geschwindigkeit im Vakuum wächst mit der Frequenz.',
      'Sie breiten sich nur in Luft aus und enden im Vakuum.',
    ],
    why: 'Elektromagnetische Wellen tragen Energie weiter, werden von beschleunigten Ladungen erzeugt und laufen im Vakuum unabhängig von der Frequenz mit c = 3,0·10⁸ m/s. Sie brauchen keine Luft.',
    fw: 'Eine Welle wird durch Frequenz, Wellenlänge und Ausbreitungsgeschwindigkeit beschrieben. Das Formelzeichen c steht für die Lichtgeschwindigkeit im Vakuum, c = 3,0·10⁸ m/s.',
  }),
  ms({
    key: 'em-multi-quellen',
    q: 'Welche Vorgänge senden elektromagnetische Wellen aus?',
    right: [
      'Die Antenne eines Funkgeräts, in der Wechselstrom fließt',
      'Eine Blitzentladung während eines Gewitters',
      'Die schnell bewegten Elektronen im Magnetron eines Mikrowellenherds',
    ],
    wrong: [
      'Ein ruhender, elektrisch geladener Luftballon',
      'Ein Dauermagnet, der auf dem Tisch liegt',
      'Ein Draht, in dem ein konstanter Gleichstrom fließt',
    ],
    why: 'Wellen entstehen dort, wo Ladungen beschleunigt werden: im Wechselstrom der Antenne, im Blitz und im Magnetron. Der geladene Ballon, der ruhende Magnet und der konstante Gleichstrom erzeugen nur zeitlich konstante Felder.',
    fw: 'Jede Ladung ist von einem elektrischen Feld umgeben, jeder Strom von einem Magnetfeld. Magnetron nennt man die Röhre, die im Mikrowellenherd die Wellen erzeugt.',
  }),
  pm({
    key: 'em-hertz-versuch',
    q: 'Heinrich Hertz wies elektromagnetische Wellen mit einer Sender-Empfänger-Anordnung nach. Ordne jedem Teil seine Aufgabe zu.',
    pairs: [
      ['Funkeninduktor', 'liefert die hohe Spannung, bei der Funken überspringen'],
      ['Sendedipol mit Funkenstrecke', 'Ladungen schwingen darin hin und her, und eine Welle wird abgestrahlt'],
      ['offener Drahtring mit kleiner Lücke', 'fängt die Welle auf, in ihm entsteht eine Wechselspannung'],
      ['Funke in der Ringlücke', 'zeigt, dass die Welle den Empfänger erreicht hat'],
    ],
    why: 'Der Funkeninduktor lässt am Sender Funken überspringen, dabei schwingen Ladungen im Dipol. Die abgestrahlte Welle erzeugt im Ring eine Spannung, die in der Lücke einen kleinen Funken hervorruft. So war die Welle ohne Drahtverbindung nachgewiesen.',
    fw: 'Heinrich Hertz wies Ende der 1880er-Jahre elektromagnetische Wellen experimentell nach. Dazu baute er eine Anordnung zum Erzeugen und eine zum Nachweisen der Wellen auf.',
    leftTitle: 'Teil der Anordnung',
    rightTitle: 'Aufgabe',
  }),
  srt({
    key: 'em-sort-dipolkette',
    q: 'Eine elektromagnetische Welle wird von einem Sendedraht ausgesandt und von einem Empfangsdraht aufgenommen. Bringe die Schritte in die richtige Reihenfolge.',
    inOrder: [
      'Ladungen schwingen im Sendedraht.',
      'Elektrisches und magnetisches Feld lösen sich ab und laufen durch den Raum.',
      'Die Welle erreicht den Empfangsdraht.',
      'Die Felder bewegen Ladungen im Empfangsdraht, es entsteht eine Wechselspannung.',
    ],
    why: 'Zuerst werden die Ladungen im Sender beschleunigt. Die dabei entstehenden Feldänderungen breiten sich als Welle aus. Erreicht sie den Empfänger, setzt sie dort die Ladungen in Bewegung.',
    fw: 'Eine Welle überträgt Energie von der Quelle zum Empfänger, ohne dass dazwischen eine Leitung nötig ist. Bei Sender und Empfänger spielen Ladungen in Leitern die entscheidende Rolle.',
  }),
  val({
    key: 'em-laufzeit-satellit',
    q: 'Ein Fernsehsatellit steht 3,6·10⁷ m (36 000 km) senkrecht über einer Bodenstation. Ein Funksignal läuft von der Station zum Satelliten (c = 3,0·10⁸ m/s). Wie lange dauert das? Gib die Zeit in Sekunden an.',
    value: 0.12,
    unit: 's',
    kind: 'decimal',
    eps: 0.0005,
    why: 't = s / c = 3,6·10⁷ m : 3,0·10⁸ m/s = 0,12 s. Hin und zurück (Frage und Antwort bei einem Telefonat über Satellit) dauert das Signal also 0,24 s.',
    fw: 'Elektromagnetische Wellen legen im Vakuum die Strecke s mit der Geschwindigkeit c zurück. Es gilt t = s / c, wenn die Strecke in Metern und c in m/s eingesetzt werden.',
  }),
  val({
    key: 'em-laufzeit-mars',
    q: 'Eine Marssonde ist 2,25·10¹¹ m (225 Millionen Kilometer) von der Erde entfernt. Wie lange braucht ihr Funksignal bis zur Erde (c = 3,0·10⁸ m/s)? Gib die Zeit in Minuten an.',
    value: 12.5,
    unit: 'min',
    kind: 'decimal',
    eps: 0.005,
    why: 't = s / c = 2,25·10¹¹ m : 3,0·10⁸ m/s = 750 s. Mit 750 s : 60 = 12,5 min ergibt sich die Laufzeit. Befehle an die Sonde brauchen ebenso lang, deshalb steuert man sie nicht in Echtzeit.',
    fw: 'Bei Signalen im Weltraum macht sich die endliche Ausbreitungsgeschwindigkeit bemerkbar. Es gilt t = s / c mit s in Metern und c in m/s; das Ergebnis erhält man in Sekunden.',
  }),
  val({
    key: 'em-erde-umrundung',
    q: 'Der Erdumfang beträgt etwa 4,0·10⁷ m (40 000 km). Wie oft könnte ein Funksignal (c = 3,0·10⁸ m/s) in einer Sekunde die Erde umrunden, wenn es sich ideal entlang der Oberfläche ausbreitete?',
    value: 7.5,
    kind: 'decimal',
    eps: 0.01,
    why: 'In einer Sekunde legt das Signal 3,0·10⁸ m zurück. Geteilt durch den Umfang ergibt sich 3,0·10⁸ m : 4,0·10⁷ m = 7,5. Ein Funksignal würde die Erde also siebeneinhalb Mal umrunden.',
    fw: 'Die in der Zeit t zurückgelegte Strecke einer Welle mit der Geschwindigkeit c ist s = c · t. Teilt man s durch die Länge eines Weges, erhält man, wie oft dieser Weg durchlaufen wird.',
  }),
  val({
    key: 'em-periodendauer-sender',
    q: 'Die Ladungen im Sendedraht eines Funkgeräts schwingen mit der Frequenz 100 MHz (1 MHz = 10⁶ Hz). Wie lange dauert eine Schwingung? Gib die Periodendauer in Nanosekunden an (1 ns = 10⁻⁹ s).',
    value: 10,
    unit: 'ns',
    kind: 'integer',
    why: 'Die Frequenz ist f = 100 MHz = 1,0·10⁸ Hz. Daraus folgt T = 1 / f = 1 : 1,0·10⁸ Hz = 1,0·10⁻⁸ s = 10 ns. Die ausgesandte Welle hat dieselbe Frequenz wie die Ladungsschwingung.',
    fw: 'Die Periodendauer T und die Frequenz f einer Schwingung hängen über T = 1 / f zusammen. Eine elektromagnetische Welle hat dieselbe Frequenz wie die Schwingung der Ladungen, die sie erzeugt.',
  }),
  mc({
    key: 'em-blitz-radio',
    q: 'Bei einem Gewitter knackt und knistert ein Radio, wenn ein Blitz einschlägt, auch wenn der Blitz weit entfernt ist. Wie lässt sich das erklären?',
    right: 'Im Blitzkanal werden Ladungen extrem schnell bewegt; die dabei ausgesandten Wellen nimmt die Radioantenne mit auf.',
    wrong: [
      'Das Knacken ist der Donner, der den Lautsprecher des Radios zum Mitschwingen bringt.',
      'Der Blitz leuchtet hell, und das Licht stört die Elektronik im Inneren des Radios.',
      'Die Luft wird beim Blitz ionisiert und leitet deshalb den Programmton schlechter weiter.',
    ],
    why: 'Der plötzliche Ladungsausgleich im Blitz ändert das elektrische und magnetische Feld extrem schnell und sendet einen breiten Frequenzbereich elektromagnetischer Wellen aus. Die Antenne nimmt dieses Störsignal wie ein Sendersignal auf, und der Lautsprecher macht es als Knacken hörbar. Der Donner käme erst Sekunden später an, das Knacken tritt aber im selben Moment wie der Blitz auf.',
    fw: 'Eine Antenne nimmt elektromagnetische Wellen eines Frequenzbereichs auf, ganz gleich, woher sie stammen. Das Radio wandelt das empfangene Signal anschließend in Schall um.',
  }),
  (): Task =>
    tag(
      barChartTask({
      question:
        'Ein Funksignal läuft geradlinig über verschiedene Strecken (c = 3,0·10⁸ m/s; 1 ms = 10⁻³ s). Stelle im Säulendiagramm die Laufzeit des Signals für die vier Strecken dar.',
      categories: ['900 km', '1500 km', '3000 km', '6000 km'],
      data: [3, 5, 10, 20],
      yMax: 20,
      step: 1,
      yLabel: 'Laufzeit in ms',
      solution: '900 km: 3 ms; 1500 km: 5 ms; 3000 km: 10 ms; 6000 km: 20 ms',
      explanation:
        'Mit t = s / c ergibt sich für 9,0·10⁵ m genau 3,0 ms, für 1,5·10⁶ m genau 5,0 ms, für 3,0·10⁶ m genau 10 ms und für 6,0·10⁶ m genau 20 ms. In 1 ms legt das Signal 300 km zurück. Die Laufzeit wächst proportional zur Strecke.',
      instruction: 'Ziehe die Spitze jedes Balkens auf die passende Höhe (Pfeiltasten verschieben Schritt für Schritt).',
      }),
      'em-saeulen-laufzeit',
      'Die Laufzeit eines Signals der Geschwindigkeit c über die Strecke s ist t = s / c. Dabei müssen s in Metern und c in m/s eingesetzt werden; 1 ms ist der tausendste Teil einer Sekunde.',
    ),
)

// ─── ph-k10-lb4-spektrum: EM-Spektrum im Funk- und Mikrowellenbereich ────────

const CF_FW =
  'Für alle elektromagnetischen Wellen gilt im Vakuum c = λ · f mit c = 3,0·10⁸ m/s. Die Frequenz muss dafür in Hertz eingesetzt werden: 1 kHz = 10³ Hz, 1 MHz = 10⁶ Hz, 1 GHz = 10⁹ Hz.'

const spektrum: Topic['generate'] = mixedVariants(
  val({
    key: 'sp-ukw-wellenlaenge',
    q: 'Der UKW-Rundfunk beginnt bei der Frequenz 87,5 MHz (1 MHz = 10⁶ Hz). Berechne die zugehörige Wellenlänge (c = 3,0·10⁸ m/s). Gib sie in Metern auf eine Nachkommastelle gerundet an.',
    value: 3.4,
    unit: 'm',
    kind: 'decimal',
    eps: 0.05,
    why: 'Aus c = λ · f folgt λ = c / f = 3,0·10⁸ m/s : 8,75·10⁷ Hz = 3,43 m, gerundet 3,4 m. Am oberen Ende des Bandes (108 MHz) sind es nur noch 2,8 m.',
    fw: CF_FW,
  }),
  val({
    key: 'sp-mikrowellenherd-lambda',
    q: 'Ein Mikrowellenherd arbeitet mit der Frequenz 2,45 GHz (1 GHz = 10⁹ Hz). Wie groß ist die Wellenlänge der Wellen im Garraum? Gib sie in Zentimetern auf ganze Zentimeter gerundet an.',
    value: 12,
    unit: 'cm',
    kind: 'integer',
    eps: 0.5,
    why: 'λ = c / f = 3,0·10⁸ m/s : 2,45·10⁹ Hz = 0,1224 m = 12,2 cm, gerundet 12 cm.',
    fw: CF_FW,
  }),
  val({
    key: 'sp-schokolade-frequenz',
    q: 'In einem Mikrowellenherd ohne Drehteller schmilzt auf einer Schokoladenplatte der Belag an Stellen, die 6,1 cm voneinander entfernt sind. Dieser Abstand entspricht einer halben Wellenlänge. Welche Frequenz hat die Mikrowelle? Gib sie in GHz auf eine Nachkommastelle gerundet an (c = 3,0·10⁸ m/s).',
    value: 2.5,
    unit: 'GHz',
    kind: 'decimal',
    eps: 0.06,
    why: 'Die ganze Wellenlänge ist λ = 2 · 6,1 cm = 12,2 cm = 0,122 m. Daraus folgt f = c / λ = 3,0·10⁸ m/s : 0,122 m = 2,46·10⁹ Hz, gerundet 2,5 GHz. Die Wellen bilden im Garraum Stellen mit starker und schwacher Wirkung, deshalb schmilzt die Schokolade nur an einzelnen Flecken.',
    fw: CF_FW,
  }),
  ms({
    key: 'sp-multi-lambda-f',
    q: 'Zwei Funkdienste senden mit verschiedenen Frequenzen, der eine mit 100 MHz, der andere mit 900 MHz. Welche Aussagen über ihre Wellen im Vakuum sind richtig?',
    right: [
      'Der Dienst mit der größeren Frequenz hat die kleinere Wellenlänge.',
      'Beide Wellen breiten sich mit derselben Geschwindigkeit aus.',
      'Das Produkt aus Wellenlänge und Frequenz ist bei beiden Wellen gleich groß.',
    ],
    wrong: [
      'Die Welle mit der größeren Frequenz läuft schneller und hat deshalb die größere Wellenlänge.',
      'Die Welle mit der kleineren Frequenz hat auch die kleinere Wellenlänge.',
    ],
    why: 'Im Vakuum haben alle elektromagnetischen Wellen die Geschwindigkeit c, unabhängig von der Frequenz. Weil c = λ · f für beide Dienste denselben Wert hat, muss die Wellenlänge kleiner sein, wenn die Frequenz größer ist: Die 900-MHz-Welle ist neunmal so hoch in der Frequenz und hat nur ein Neuntel der Wellenlänge.',
    fw: 'Eine Welle wird durch ihre Frequenz f, ihre Wellenlänge λ und ihre Ausbreitungsgeschwindigkeit c beschrieben. Die Frequenz gibt an, wie viele Schwingungen pro Sekunde stattfinden.',
  }),
  val({
    key: 'sp-dcf77-langwelle',
    q: 'Der Zeitzeichensender DCF77 für Funkuhren sendet mit der Frequenz 77,5 kHz (1 kHz = 10³ Hz). Berechne die Wellenlänge (c = 3,0·10⁸ m/s) und gib sie in Kilometern auf eine Nachkommastelle gerundet an.',
    value: 3.9,
    unit: 'km',
    kind: 'decimal',
    eps: 0.05,
    why: 'λ = c / f = 3,0·10⁸ m/s : 7,75·10⁴ Hz = 3871 m, gerundet 3,9 km. Langwellen sind also rund 31 000-mal so lang wie die Wellen eines 2,4-GHz-WLAN (12,5 cm).',
    fw: CF_FW,
  }),
  val({
    key: 'sp-radar-echo',
    q: 'Ein Radargerät der Flugsicherung sendet einen kurzen Impuls aus. Das Echo eines Flugzeugs kommt nach 400 µs zurück (1 µs = 10⁻⁶ s). Wie weit ist das Flugzeug entfernt (c = 3,0·10⁸ m/s)? Gib die Entfernung in Kilometern an.',
    value: 60,
    unit: 'km',
    kind: 'integer',
    why: 'In 400 µs = 4,0·10⁻⁴ s legt der Impuls hin und zurück s = c · t = 3,0·10⁸ m/s · 4,0·10⁻⁴ s = 1,2·10⁵ m zurück. Die Entfernung zum Flugzeug ist die Hälfte: 6,0·10⁴ m = 60 km.',
    fw: 'Ein Radargerät sendet kurze Wellenimpulse aus und wertet die zurückkommenden Echos aus. Weil der Impuls den Weg zum Ziel und zurück läuft, gilt für die Entfernung s = c · t / 2.',
  }),
  mc({
    key: 'sp-frequenzvergabe',
    q: 'Für Rundfunk, Mobilfunk und Flugfunk werden feste Frequenzbereiche vergeben. Welcher physikalische Grund spricht dafür?',
    right: 'Zwei Sender mit gleicher Frequenz im selben Gebiet überlagern sich am Empfänger, und ihre Programme lassen sich nicht mehr trennen.',
    wrong: [
      'Wellen verschiedener Frequenz laufen verschieden schnell und würden sich sonst gegenseitig überholen.',
      'Zwei Wellen gleicher Frequenz löschen sich im Raum immer vollständig aus, sodass kein Signal ankommt.',
      'Jede Frequenz verbraucht sich, sobald ein Sender sie einmal benutzt hat, und steht dann nicht mehr zur Verfügung.',
    ],
    why: 'Eine Antenne nimmt alle Wellen ihres Frequenzbereichs gemeinsam auf. Senden zwei Dienste auf derselben Frequenz, überlagern sich ihre Signale, und der Empfänger kann sie nicht mehr trennen. Alle Wellen laufen im Vakuum gleich schnell, und gleiche Frequenzen löschen sich nicht grundsätzlich aus.',
    fw: 'Elektromagnetische Wellen verschiedener Quellen durchdringen einander und überlagern sich im Raum. Eine Empfangsantenne nimmt Wellen eines Frequenzbereichs auf, gleichgültig, woher sie stammen.',
  }),
  mc({
    key: 'sp-radar-kurze-wellen',
    q: 'Radargeräte arbeiten mit Wellenlängen im Zentimeterbereich und nicht mit mehreren Kilometern wie ein Langwellensender. Welcher Grund trifft zu?',
    right: 'Kurze Wellen werden an Flugzeugen oder Schiffen gut zurückgeworfen und lassen sich zu schmalen Strahlen bündeln.',
    wrong: [
      'Kurze Wellen sind schneller als lange und liefern deshalb früher ein Echo vom Ziel.',
      'Lange Wellen werden von der Luft vollständig verschluckt und erreichen kein Ziel.',
      'Kurze Wellen brauchen im Gegensatz zu langen Wellen keine Antenne zum Aussenden.',
    ],
    why: 'Je kürzer die Wellenlänge, desto kleiner dürfen Ziele sein, die noch ein deutliches Echo liefern, und desto schärfer lässt sich der Strahl bündeln. Die Geschwindigkeit ist bei allen Wellen im Vakuum gleich, und auch lange Wellen durchqueren die Luft.',
    fw: 'Ein Radargerät sendet kurze Wellenimpulse aus und wertet die zurückkommenden Echos aus. Entfernung und Richtung des Ziels folgen aus der Laufzeit und der Senderichtung.',
  }),
  (): Task =>
    tag(
      numberLineMultiTask({
        question:
          'Auf der Skala steht die Wellenlänge λ in Metern (Markierungen im Abstand 1 m). Trage jede Sendefrequenz an die Stelle der zugehörigen Wellenlänge ein (c = 3,0·10⁸ m/s; 1 MHz = 10⁶ Hz).',
        min: 0,
        max: 5,
        step: 1,
        snap: 1,
        tolerance: 0.5,
        labelEvery: 5,
        items: [
          { id: 'a', label: '75 MHz', value: 4 },
          { id: 'b', label: '100 MHz', value: 3 },
          { id: 'c', label: '150 MHz', value: 2 },
          { id: 'd', label: '300 MHz', value: 1 },
        ],
        solution: '75 MHz: 4 m; 100 MHz: 3 m; 150 MHz: 2 m; 300 MHz: 1 m',
        explanation:
          'Mit λ = c / f ergibt sich 3,0·10⁸ : 7,5·10⁷ = 4 m, 3,0·10⁸ : 1,0·10⁸ = 3 m, 3,0·10⁸ : 1,5·10⁸ = 2 m und 3,0·10⁸ : 3,0·10⁸ = 1 m. Verdoppelt man die Frequenz, halbiert sich die Wellenlänge: Beide Größen sind umgekehrt proportional.',
        instruction: 'Ziehe jede Beschriftung an die passende Stelle der Skala (auf 1 m genau).',
      }),
      'sp-zahlenstrahl-lambda',
      CF_FW,
    ),
  (): Task =>
    tag(
      numberLineMultiTask({
        question:
          'Auf der Skala steht die Frequenz in MHz (Markierungen im Abstand 500 MHz). Die Beschriftungen nennen vier Frequenzen von Funkbändern in GHz. Trage jede an die passende Stelle der Skala ein (1 GHz = 1000 MHz).',
        min: 0,
        max: 4000,
        step: 500,
        snap: 100,
        tolerance: 50,
        labelEvery: 8,
        items: [
          { id: 'a', label: '0,9 GHz', value: 900 },
          { id: 'b', label: '1,8 GHz', value: 1800 },
          { id: 'c', label: '2,4 GHz', value: 2400 },
          { id: 'd', label: '3,5 GHz', value: 3500 },
        ],
        solution: '0,9 GHz: 900 MHz; 1,8 GHz: 1800 MHz; 2,4 GHz: 2400 MHz; 3,5 GHz: 3500 MHz',
        explanation:
          'Ein Gigahertz sind 1000 Megahertz. Also gehören 0,9 GHz zu 900 MHz, 1,8 GHz zu 1800 MHz, 2,4 GHz zu 2400 MHz und 3,5 GHz zu 3500 MHz. Alle vier Bänder liegen im Bereich zwischen 1 und 4 GHz.',
        instruction: 'Ziehe jede Beschriftung an die passende Stelle der Skala (auf 100 MHz genau).',
      }),
      'sp-zahlenstrahl-mhz',
      'Die Vorsilben der Frequenz bedeuten k = 10³, M = 10⁶ und G = 10⁹. Wegen 10⁹ : 10⁶ = 10³ passen 1000 Megahertz in ein Gigahertz.',
    ),
  (): Task =>
    tag(
      barChartTask({
        question:
          'Vier Funkdienste arbeiten mit den Frequenzen 1,5 GHz, 2,5 GHz, 5 GHz und 10 GHz (1 GHz = 10⁹ Hz). Stelle im Säulendiagramm die Wellenlänge für jede Frequenz in Zentimetern dar (c = 3,0·10⁸ m/s).',
        categories: ['1,5 GHz', '2,5 GHz', '5 GHz', '10 GHz'],
        data: [20, 12, 6, 3],
        yMax: 20,
        step: 1,
        yLabel: 'λ in cm',
        solution: '1,5 GHz: 20 cm; 2,5 GHz: 12 cm; 5 GHz: 6 cm; 10 GHz: 3 cm',
        explanation:
          'λ = c / f ergibt 20 cm, 12 cm, 6 cm und 3 cm. Bei doppelter Frequenz ist die Wellenlänge halb so groß. Die Säulen werden von links nach rechts niedriger.',
        instruction: 'Ziehe die Spitze jedes Balkens auf die passende Höhe (Pfeiltasten verschieben Schritt für Schritt).',
      }),
      'sp-saeulen-lambda',
      CF_FW,
    ),
  pm({
    key: 'sp-paare-dienste',
    q: 'Ordne jedem Funkdienst den Frequenzbereich zu, in dem er arbeitet.',
    pairs: [
      ['Funkuhr (Zeitzeichensender DCF77)', '77,5 kHz'],
      ['UKW-Radio', '87,5 bis 108 MHz'],
      ['Mobilfunk (GSM 900)', 'um 900 MHz'],
      ['Mikrowellenherd', '2,45 GHz'],
      ['Satellitenfernsehen', '10,7 bis 12,75 GHz'],
    ],
    why: 'Die Dienste liegen weit auseinander: Die Funkuhr nutzt Langwellen im kHz-Bereich, UKW-Radio liegt bei 100 MHz, Mobilfunk bei 900 MHz, der Mikrowellenherd bei 2,45 GHz und die Satellitenübertragung im Bereich über 10 GHz.',
    fw: 'Verschiedene Funkdienste nutzen verschiedene Frequenzbereiche, damit sie sich nicht gegenseitig stören. Welcher Bereich geeignet ist, hängt unter anderem von der gewünschten Reichweite und der Größe der Antennen ab.',
    leftTitle: 'Anwendung',
    rightTitle: 'Frequenz',
  }),
  srt({
    key: 'sp-sort-wellenlaenge',
    q: 'Ordne die Funkdienste nach der Wellenlänge ihrer Wellen. Beginne mit der kleinsten Wellenlänge.',
    inOrder: ['WLAN (5 GHz)', 'Mobilfunk (1,8 GHz)', 'UKW-Radio (100 MHz)', 'Mittelwelle (1 MHz)'],
    why: 'Mit λ = c / f ergeben sich 6 cm, 16,7 cm, 3 m und 300 m. Je höher die Frequenz, desto kürzer die Wellenlänge.',
    fw: 'Frequenz und Wellenlänge elektromagnetischer Wellen sind im Vakuum über c = λ · f verknüpft, mit c = 3,0·10⁸ m/s. Die Frequenz muss dabei in Hertz eingesetzt werden.',
  }),
  mc({
    key: 'sp-wlan-baender',
    q: 'Ein Router sendet im 2,4-GHz-Band und im 5-GHz-Band. Welcher Unterschied folgt aus der Physik der Wellen?',
    right: 'Die 5-GHz-Wellen haben die kürzere Wellenlänge und werden von Wänden meist stärker geschwächt.',
    wrong: [
      'Die 5-GHz-Wellen laufen schneller und kommen deshalb früher beim Empfänger an.',
      'Die 5-GHz-Wellen haben die größere Wellenlänge und dringen deshalb leichter durch Wände.',
      'Beide Bänder verhalten sich in Gebäuden gleich, weil beide dieselbe Wellenlänge haben.',
    ],
    why: 'Alle elektromagnetischen Wellen laufen im Vakuum gleich schnell. Bei höherer Frequenz ist die Wellenlänge kürzer (6 cm statt 12,5 cm), und solche Wellen werden von Wänden und Möbeln meist stärker gedämpft. Dafür ist im 5-GHz-Band oft weniger los.',
    fw: 'Für elektromagnetische Wellen gilt im Vakuum c = λ · f. Wände und andere Hindernisse schwächen Wellen je nach Stoff und Frequenz unterschiedlich stark.',
  }),
  mc({
    key: 'sp-wlan-herd-stoerung',
    q: 'Läuft der Mikrowellenherd, wird das WLAN im 2,4-GHz-Band oft langsamer oder bricht kurz ab, im 5-GHz-Band bleibt es stabil. Welche Erklärung passt?',
    right: 'Durch die Tür dringt ein kleiner Teil der Herdwellen nach außen, und ihre Frequenz liegt im 2,4-GHz-Band des WLAN.',
    wrong: [
      'Der Herd verbraucht so viel Strom, dass der Router zu wenig Spannung erhält und schwächer sendet.',
      'Die Wellen des Herds bremsen die WLAN-Wellen ab, sodass sie viel später beim Empfänger ankommen.',
      'Das Metallgehäuse des Herds schirmt das 2,4-GHz-Band ab, das 5-GHz-Band aber nicht.',
    ],
    why: 'Der Herd arbeitet bei 2,45 GHz, also mitten im 2,4-GHz-Band. Ein kleiner Anteil der Wellen gelangt trotz Tür und Gitter nach außen und überlagert sich am Empfänger mit dem WLAN-Signal. Im 5-GHz-Band gibt es diese Störquelle nicht. Wellen bremsen einander nicht, alle laufen mit c.',
    fw: 'Wellen verschiedener Quellen durchdringen einander und überlagern sich ungestört im Raum. Eine Antenne nimmt Wellen eines Frequenzbereichs auf, gleichgültig, woher sie stammen.',
  }),
  mc({
    key: 'sp-mikrowelle-wasser',
    q: 'Im Mikrowellenherd erwärmt sich eine Tasse Wasser schnell, ein trockener Porzellanteller bleibt fast kalt. Welche Erklärung trifft zu?',
    right: 'Wassermoleküle nehmen die Energie der Mikrowellen auf und bewegen sich stärker; Porzellan nimmt kaum Energie auf.',
    wrong: [
      'Die Mikrowellen erhitzen die Luft im Garraum, und diese gibt ihre Wärme an das Wasser ab.',
      'Wasser leitet die Wärme der Herdwände besser weiter als trockenes Porzellan.',
      'Mikrowellen werden vom Wasser zurückgeworfen, dadurch staut sich die Wärme in der Tasse.',
    ],
    why: 'Wassermoleküle sind elektrisch ungleichmäßig geladen und werden vom schwingenden Feld der Mikrowelle hin- und hergedreht. Dabei nehmen sie Energie auf, die als thermische Energie im Wasser bleibt. Trockenes Porzellan enthält kaum solche Teilchen.',
    fw: 'Elektromagnetische Wellen übertragen Energie auf Stoffe, in denen sie absorbiert werden. Wie stark ein Stoff Energie aufnimmt, hängt von seinem Aufbau und von der Frequenz der Welle ab.',
  }),
  ms({
    key: 'sp-multi-geraete',
    q: 'Welche Geräte arbeiten mit Hertzschen Wellen, also mit elektromagnetischen Wellen im Funk- und Mikrowellenbereich?',
    right: [
      'Funkuhr, die das Zeitsignal eines Senders empfängt',
      'Bluetooth-Kopfhörer, die mit dem Smartphone verbunden sind',
      'Mikrowellenherd zum Erwärmen von Speisen',
    ],
    wrong: [
      'Ultraschall-Einparkhilfe am Auto',
      'Schnurgebundenes Telefon mit Kupferkabel',
    ],
    why: 'Funkuhr, Bluetooth-Kopfhörer und Mikrowellenherd nutzen elektromagnetische Wellen. Die Einparkhilfe sendet Ultraschall, also Schall, und braucht Luft. Beim Kabeltelefon laufen die Signale in einem Leiter und nicht frei durch den Raum.',
    fw: 'Hertzsche Wellen sind elektromagnetische Wellen im Bereich vom Lang- bis zum Mikrowellenbereich. Sie entstehen durch schnell schwingende Ladungen in Antennen oder Schaltungen.',
  }),
)

// ─── ph-k10-lb4-radio: Radio und Modulation (Einblick) ────────────────────────

const radio: Topic['generate'] = mixedVariants(
  mc({
    key: 'ra-traeger-warum',
    q: 'Warum sendet ein Radiosender das Tonsignal (Frequenzen bis etwa 15 kHz) nicht direkt als elektromagnetische Welle ab?',
    right: 'Für so niedrige Frequenzen wären riesige Antennen nötig, und alle Sender würden sich im selben Bereich überlagern.',
    wrong: [
      'Niedrige Frequenzen breiten sich im Vakuum langsamer aus als hohe und kämen deshalb zu spät beim Empfänger an.',
      'Die Luft verschluckt Wellen niedriger Frequenz vollständig, nur sehr hohe Frequenzen kommen bis zum Empfänger.',
      'Ohne Trägerwelle hätte das Tonsignal zu wenig Energie, um überhaupt von einer Antenne abgestrahlt zu werden.',
    ],
    why: 'Eine Welle von 15 kHz hat die Wellenlänge 20 km, eine wirksame Antenne müsste entsprechend lang sein. Außerdem würden sich alle Sender im selben Frequenzbereich überlagern. Mit einer hochfrequenten Trägerwelle bleibt die Antenne klein, und jeder Sender bekommt seinen eigenen Frequenzbereich.',
    fw: 'Das Tonsignal aus dem Mikrofon ist ein elektrisches Signal mit Frequenzen im Hörbereich. Für jede Welle gilt c = λ · f mit c = 3,0·10⁸ m/s.',
  }),
  val({
    key: 'ra-antenne-ton',
    q: 'Ein Ton mit der Frequenz 3 kHz (1 kHz = 10³ Hz) würde direkt als elektromagnetische Welle gesendet. Eine Dipolantenne ist etwa eine halbe Wellenlänge lang. Wie lang müsste sie sein (c = 3,0·10⁸ m/s)? Gib die Länge in Kilometern an.',
    value: 50,
    unit: 'km',
    kind: 'integer',
    why: 'Die Wellenlänge ist λ = c / f = 3,0·10⁸ m/s : 3,0·10³ Hz = 1,0·10⁵ m = 100 km. Die halbe Wellenlänge sind 50 km, eine solche Antenne ist praktisch nicht zu bauen. Deshalb benutzt man hochfrequente Träger.',
    fw: 'Die Wellenlänge einer elektromagnetischen Welle folgt aus c = λ · f. Eine Dipolantenne ist so lang wie die halbe Wellenlänge der Welle, die sie abstrahlen oder aufnehmen soll.',
  }),
  mc({
    key: 'ra-vieleSender',
    q: 'Dutzende Radiosender senden gleichzeitig, und das Radio spielt trotzdem nur ein Programm ab. Wie ist das möglich?',
    right: 'Jeder Sender nutzt eine eigene Trägerfrequenz, und der Empfänger wählt eine davon aus.',
    wrong: [
      'Die Sender senden nacheinander im Wechsel, und das Radio schaltet im Takt weiter.',
      'Jeder Sender nutzt eine eigene Ausbreitungsgeschwindigkeit, sodass sich die Wellen nicht treffen.',
      'Die Wellen der Sender löschen sich in der Luft gegenseitig aus, bis auf die eines Senders.',
    ],
    why: 'Alle Wellen überlagern sich ungestört in der Luft. Der Empfänger kann sie trennen, weil jeder Sender auf einer eigenen Trägerfrequenz arbeitet und das Radio nur auf eine davon abgestimmt wird.',
    fw: 'Elektromagnetische Wellen durchdringen einander, ohne sich dauerhaft zu beeinflussen. Jede Welle ist durch Frequenz, Wellenlänge und Amplitude gekennzeichnet.',
  }),
  mc({
    key: 'ra-stoerung-am-fm',
    q: 'Bei einem nahen Gewitter knackt das Mittelwellenradio (AM) laut, das UKW-Radio (FM) deutlich weniger. Wie lässt sich das erklären?',
    right: 'Die Störung verändert vor allem die Amplitude der Welle; ein FM-Empfänger wertet nur die Frequenz aus und bleibt davon fast unberührt.',
    wrong: [
      'FM-Wellen sind kürzer als AM-Wellen und werden deshalb von Störungen nicht erreicht.',
      'FM-Sender arbeiten mit viel größerer Leistung und übertönen dadurch jede Störung.',
      'Beim FM-Rundfunk wird die Störung herausgefiltert, weil der Träger elektrisch abgeschirmt ist.',
    ],
    why: 'Bei AM steckt die Information in der Amplitude, und eine Störung ändert gerade diese. Bei FM steckt sie in der Frequenz, die durch eine Amplitudenstörung kaum verändert wird. Deshalb klingt UKW bei Störungen meist sauberer.',
    fw: 'Bei der Modulation wird eine Eigenschaft der Trägerwelle im Takt des Tonsignals verändert, zum Beispiel die Amplitude (AM) oder die Frequenz (FM). Bei einem Gewitter entstehen kurzzeitig starke elektromagnetische Wellen vieler Frequenzen.',
  }),
  mc({
    key: 'ra-mittelwelle-dumpf',
    q: 'Dasselbe Programm klingt über Mittelwelle dumpfer als über UKW. Welche Ursache gehört dazu?',
    right: 'Wegen des kleinen Senderabstands von 9 kHz darf das Tonsignal nur bis etwa 4,5 kHz reichen, hohe Töne fehlen.',
    wrong: [
      'Mittelwellen werden von der Luft stärker gedämpft, deshalb gehen hohe Töne auf dem Weg verloren.',
      'AM-Sender strahlen die Töne mit geringerer Geschwindigkeit ab, was den Klang dumpf macht.',
      'Der Lautsprecher eines Mittelwellenradios kann Töne über 4,5 kHz grundsätzlich nicht abstrahlen.',
    ],
    why: 'Jeder Sender belegt links und rechts von seiner Trägerfrequenz einen Frequenzbereich. Bei 9 kHz Abstand dürfen die Töne höchstens etwa 4,5 kHz hoch sein, damit sich benachbarte Sender nicht überlappen. Beim UKW-Rundfunk reicht der Ton bis etwa 15 kHz.',
    fw: 'Beim Rundfunk wird jedem Sender eine Trägerfrequenz zugeteilt. Die Frequenzen des Tonsignals bestimmen, wie hell oder dumpf ein Klang wirkt: Hohe Töne haben hohe Frequenzen.',
  }),
  val({
    key: 'ra-kanaele-mittelwelle',
    q: 'Das Mittelwellenband reicht (vereinfacht) von 540 kHz bis 1620 kHz. Jeder Sender belegt einen Kanal von 9 kHz Breite, die Kanäle schließen lückenlos aneinander an. Wie viele Kanäle passen in das Band?',
    value: 120,
    kind: 'integer',
    why: 'Die Breite des Bandes ist 1620 kHz − 540 kHz = 1080 kHz. Geteilt durch 9 kHz je Kanal ergibt sich 1080 : 9 = 120 Kanäle.',
    fw: 'Die Zahl der Kanäle in einem Band ergibt sich aus der Breite des Bandes geteilt durch die Breite eines Kanals. Die Breite des Bandes ist der Unterschied zwischen größter und kleinster Frequenz.',
  }),
  ms({
    key: 'ra-multi-modulation',
    q: 'Welche Aussagen über Trägerwelle und Modulation sind richtig?',
    right: [
      'Die Trägerwelle hat eine viel höhere Frequenz als das Tonsignal.',
      'Bei der Amplitudenmodulation ändert sich die Amplitude des Trägers im Takt des Tonsignals.',
      'Im Empfänger muss das Tonsignal aus der empfangenen Welle zurückgewonnen werden.',
    ],
    wrong: [
      'Bei der Frequenzmodulation ändert sich die Amplitude des Trägers im Takt des Tonsignals.',
      'Die Trägerwelle enthält das Tonsignal schon, ohne dass man es ihr aufprägen muss.',
    ],
    why: 'Der Träger ist hochfrequent und wird im Sender mit dem Tonsignal verändert (moduliert). Bei AM ändert sich die Amplitude, bei FM die Frequenz. Der Empfänger muss das Tonsignal wieder herausfiltern (demodulieren).',
    fw: 'Modulation bedeutet, dass man eine Eigenschaft einer Trägerwelle im Takt eines Signals verändert. Man unterscheidet Amplituden- und Frequenzmodulation.',
  }),
  ms({
    key: 'ra-multi-fm',
    q: 'Welche Aussagen gehören zur Frequenzmodulation (FM), wie sie der UKW-Rundfunk nutzt?',
    right: [
      'Die Frequenz des Trägers ändert sich im Takt des Tonsignals.',
      'Ein lauterer Ton bewirkt eine größere Abweichung von der mittleren Trägerfrequenz.',
      'Die Amplitude des Trägers bleibt im Wesentlichen konstant.',
    ],
    wrong: [
      'Die Amplitude des Trägers schwankt im Takt des Tonsignals.',
      'Die Trägerfrequenz bleibt exakt gleich, nur die Geschwindigkeit der Welle ändert sich.',
    ],
    why: 'Bei FM trägt die Frequenz die Information: Je lauter der Ton, desto weiter weicht sie von der mittleren Trägerfrequenz ab. Die Amplitude bleibt gleich. Die Geschwindigkeit der Welle im Vakuum ist immer c und lässt sich nicht verändern.',
    fw: 'Bei jeder Modulation wird eine Eigenschaft der Trägerwelle im Takt des Signals verändert, zum Beispiel die Amplitude oder die Frequenz. Welche Eigenschaft das ist, unterscheidet die Verfahren voneinander.',
  }),
  srt({
    key: 'ra-sort-uebertragungskette',
    q: 'Ein Tonsignal geht vom Studio zum Radiohörer. Bringe die Stationen der Übertragung in die richtige Reihenfolge.',
    inOrder: [
      'Mikrofon wandelt Schall in ein elektrisches Tonsignal um',
      'Modulator prägt das Tonsignal der Trägerwelle auf',
      'Sendeantenne strahlt die modulierte Welle aus',
      'Empfangsantenne nimmt die Welle auf',
      'Demodulator gewinnt das Tonsignal zurück',
      'Lautsprecher macht das Signal wieder hörbar',
    ],
    why: 'Im Sender wird aus dem Schall ein elektrisches Signal, dieses wird dem Träger aufgeprägt und abgestrahlt. Im Empfänger läuft die Kette rückwärts: Antenne, Demodulator, Lautsprecher.',
    fw: 'Jede Übertragung von Nachrichten besteht aus Sender, Übertragungsweg und Empfänger. Im Empfänger werden die Schritte des Senders in umgekehrter Richtung durchlaufen.',
  }),
  pm({
    key: 'ra-paare-bauteile',
    q: 'Ordne jedem Begriff seine Aufgabe in der Radioübertragung zu.',
    pairs: [
      ['Trägerwelle', 'hochfrequente Welle, die die Nachricht über die Strecke trägt'],
      ['Modulator im Sender', 'prägt dem Träger das Tonsignal auf'],
      ['Abstimmung im Empfänger', 'wählt die Frequenz eines Senders aus'],
      ['Demodulator im Empfänger', 'gewinnt das Tonsignal aus der empfangenen Welle zurück'],
    ],
    why: 'Die Trägerwelle transportiert die Information, der Modulator bringt sie auf den Träger. Im Empfänger trennt die Abstimmung den gewünschten Sender von den anderen, und der Demodulator macht das Tonsignal wieder verfügbar.',
    fw: 'Jedes Bauteil in einer Funkübertragung hat eine eigene Aufgabe. Sender und Empfänger arbeiten spiegelbildlich zusammen.',
    leftTitle: 'Begriff',
    rightTitle: 'Aufgabe',
  }),
  pm({
    key: 'ra-paare-ausbreitung',
    q: 'Funkwellen verschiedener Frequenzbereiche breiten sich unterschiedlich aus. Ordne jedem Bereich die typische Ausbreitung zu.',
    pairs: [
      ['Langwelle', 'folgt der Erdoberfläche und erreicht weit entfernte Orte'],
      ['Kurzwelle', 'wird an der Ionosphäre zur Erde zurückgeworfen und erreicht andere Kontinente'],
      ['UKW', 'breitet sich nahezu geradlinig aus, Empfang vor allem bei Sichtverbindung'],
      ['Richtfunk zu Satelliten', 'durchdringt die Ionosphäre und geht in den Weltraum'],
    ],
    why: 'Lange Wellen werden um die Erdkrümmung geführt, Kurzwellen an der Ionosphäre reflektiert. UKW und noch höhere Frequenzen durchdringen die Ionosphäre. Für Satellitenverbindungen ist das gewollt, für UKW begrenzt es die Reichweite auf den Bereich um die Sichtverbindung.',
    fw: 'Die Atmosphäre enthält hoch oben die Ionosphäre aus geladenen Teilchen. Wie sich eine Welle in der Atmosphäre ausbreitet, hängt stark von ihrer Frequenz ab.',
    leftTitle: 'Wellenbereich',
    rightTitle: 'Ausbreitung',
  }),
  (): Task =>
    coordinateClickTask({
      question:
        'Ein Mikrofon liefert das Tonsignal mit der Spannung u: 0 V bei t = 0 ms, +1 V bei 1 ms, 0 V bei 2 ms, −1 V bei 3 ms und 0 V bei 4 ms. Der Sender prägt es per Amplitudenmodulation einem Träger auf; seine Amplitude ist A = 2 V + u. Trage die Amplitude A des Trägers für die fünf Zeitpunkte ein. Waagerechte Achse: Zeit t in ms, senkrechte Achse: Amplitude A in V.',
      x: 0,
      y: 2,
      points: [
        { x: 0, y: 2 },
        { x: 1, y: 3 },
        { x: 2, y: 2 },
        { x: 3, y: 1 },
        { x: 4, y: 2 },
      ],
      xRange: [0, 4],
      yRange: [0, 4],
      solution: 'Punkte (0 | 2), (1 | 3), (2 | 2), (3 | 1) und (4 | 2)',
      explanation:
        'Bei u = 0 V ist A = 2 V, bei +1 V ist A = 3 V und bei −1 V ist A = 1 V. Die Punkte liegen auf einer wellenförmigen Hüllkurve, die dem Tonsignal folgt. Die Frequenz des Trägers ändert sich dabei nicht.',
      instruction: 'Tippe nacheinander die fünf gesuchten Punkte im Koordinatensystem an:',
      dedupeKey: k('ra-koordinaten-am'),
      fachwissen: {
        text: 'Bei der Amplitudenmodulation folgt die Amplitude des Trägers dem Tonsignal; die Hüllkurve des modulierten Signals gleicht dem Tonsignal. Die Amplitude ist der Größtwert der Schwingung und wird hier in Volt angegeben.',
      },
    }),
  (): Task =>
    coordinateClickTask({
      question:
        'Ein UKW-Sender mit der Trägerfrequenz 100 MHz erhöht seine Frequenz bei einem Tonsignal von +1 V um 50 kHz, bei −1 V senkt er sie um 50 kHz (proportional dazwischen). Das Tonsignal ist +1 V bei t = 0 ms, 0 V bei 1 ms, −1 V bei 2 ms, 0 V bei 3 ms und +1 V bei 4 ms. Trage die Abweichung Δf von der Trägerfrequenz für die fünf Zeitpunkte ein. Waagerechte Achse: Zeit t in ms, senkrechte Achse: Δf in Einheiten von 10 kHz (ein Kästchen entspricht 10 kHz).',
      x: 0,
      y: 5,
      points: [
        { x: 0, y: 5 },
        { x: 1, y: 0 },
        { x: 2, y: -5 },
        { x: 3, y: 0 },
        { x: 4, y: 5 },
      ],
      xRange: [0, 4],
      yRange: [-6, 6],
      solution: 'Punkte (0 | 5), (1 | 0), (2 | −5), (3 | 0) und (4 | 5)',
      explanation:
        'Bei +1 V beträgt die Abweichung +50 kHz, das sind 5 Kästchen. Bei 0 V ist sie 0, bei −1 V ist sie −50 kHz, also −5 Kästchen. Die Frequenz schwankt im Takt des Tonsignals um die Trägerfrequenz, die Amplitude bleibt gleich.',
      instruction: 'Tippe nacheinander die fünf gesuchten Punkte im Koordinatensystem an:',
      dedupeKey: k('ra-koordinaten-fm'),
      fachwissen: {
        text: 'Bei der Frequenzmodulation ändert sich die Frequenz des Trägers im Takt des Tonsignals. Die Abweichung von der mittleren Trägerfrequenz heißt Frequenzhub.',
      },
    }),
  val({
    key: 'ra-fm-frequenz',
    q: 'Ein UKW-Sender hat die Trägerfrequenz 100,0 MHz. Bei einer Tonspannung von +1 V erhöht er die Frequenz um 50 kHz (1 kHz = 10³ Hz, 1 MHz = 10⁶ Hz). Welche Frequenz hat die Welle in diesem Moment? Gib sie in MHz an.',
    value: 100.05,
    unit: 'MHz',
    kind: 'decimal',
    eps: 0.0001,
    why: '50 kHz sind 0,05 MHz. Die Frequenz beträgt dann 100,0 MHz + 0,05 MHz = 100,05 MHz. Der Hub ist winzig gegenüber der Trägerfrequenz.',
    fw: 'Bei der Frequenzmodulation schwankt die Frequenz im Takt des Signals um die Trägerfrequenz. Vor dem Addieren müssen beide Frequenzen in dieselbe Einheit umgerechnet werden: 1 MHz = 1000 kHz.',
  }),
  val({
    key: 'ra-traeger-pro-ton',
    q: 'Ein UKW-Sender hat die Trägerfrequenz 100 MHz und überträgt einen Ton von 1 kHz (1 kHz = 10³ Hz, 1 MHz = 10⁶ Hz). Wie viele Schwingungen der Trägerwelle gehören zu einer Schwingung des Tons?',
    value: 100000,
    kind: 'integer',
    why: 'Die Trägerwelle schwingt 1,0·10⁸-mal pro Sekunde, der Ton 1,0·10³-mal. Das Verhältnis ist 1,0·10⁸ : 1,0·10³ = 1,0·10⁵ = 100 000 Trägerschwingungen je Tonschwingung.',
    fw: 'Das Verhältnis zweier Frequenzen gibt an, wie oft die schnellere Schwingung pro Periode der langsameren stattfindet. Bei Funkübertragungen ist die Trägerfrequenz um viele Größenordnungen größer als die Tonfrequenz.',
  }),
  (): Task =>
    tag(
      numberLineMultiTask({
        question:
          'Mittelwellensender werden oft mit ihrer Wellenlänge angegeben. Auf der Skala steht die Trägerfrequenz f in kHz (Markierungen im Abstand 200 kHz). Vier Sender haben die Wellenlängen 500 m, 300 m, 250 m und 200 m (c = 3,0·10⁸ m/s; 1 kHz = 10³ Hz). Trage jede Wellenlänge an die Stelle der zugehörigen Frequenz ein.',
        min: 400,
        max: 1600,
        step: 200,
        snap: 100,
        tolerance: 50,
        labelEvery: 6,
        items: [
          { id: 'a', label: '500 m', value: 600 },
          { id: 'b', label: '300 m', value: 1000 },
          { id: 'c', label: '250 m', value: 1200 },
          { id: 'd', label: '200 m', value: 1500 },
        ],
        solution: '500 m: 600 kHz; 300 m: 1000 kHz; 250 m: 1200 kHz; 200 m: 1500 kHz',
        explanation:
          'Mit f = c / λ ergibt sich 3,0·10⁸ m/s : 500 m = 6,0·10⁵ Hz = 600 kHz, dann 1,0·10⁶ Hz = 1000 kHz, 1,2·10⁶ Hz = 1200 kHz und 1,5·10⁶ Hz = 1500 kHz. Je kleiner die Wellenlänge, desto weiter rechts liegt der Sender auf der Frequenzskala.',
        instruction: 'Ziehe jede Beschriftung an die passende Stelle der Skala (auf 100 kHz genau).',
      }),
      'ra-zahlenstrahl-sender',
      'Aus der Wellenlänge erhält man die Frequenz mit f = c / λ, wobei c = 3,0·10⁸ m/s ist. Das Ergebnis erscheint zunächst in Hertz; 1 kHz sind 10³ Hz.',
    ),
)

// ─── ph-k10-lb4-antennen: Sender und Empfänger ────────────────────────────────

const DIPOL_FW =
  'Eine Dipolantenne ist etwa so lang wie die halbe Wellenlänge der Welle, die sie senden oder empfangen soll. Die Wellenlänge folgt aus c = λ · f mit c = 3,0·10⁸ m/s; 1 MHz sind 10⁶ Hz.'

const antennen: Topic['generate'] = mixedVariants(
  val({
    key: 'an-dipol-150mhz',
    q: 'Eine Dipolantenne für den Betriebsfunk soll bei 150 MHz arbeiten (1 MHz = 10⁶ Hz). Sie ist etwa eine halbe Wellenlänge lang. Wie lang ist sie (c = 3,0·10⁸ m/s)? Gib die Länge in Metern an.',
    value: 1,
    unit: 'm',
    kind: 'decimal',
    eps: 0.005,
    why: 'Die Wellenlänge ist λ = c / f = 3,0·10⁸ m/s : 1,5·10⁸ Hz = 2,0 m. Die halbe Wellenlänge, also die Länge des Dipols, beträgt 1,0 m.',
    fw: DIPOL_FW,
  }),
  val({
    key: 'an-dipol-frequenz',
    q: 'Ein Dipol aus zwei Stäben ist insgesamt 0,50 m lang und entspricht einer halben Wellenlänge. Für welche Frequenz ist er geeignet (c = 3,0·10⁸ m/s)? Gib sie in Megahertz an (1 MHz = 10⁶ Hz).',
    value: 300,
    unit: 'MHz',
    kind: 'integer',
    why: 'Die ganze Wellenlänge ist doppelt so lang wie der Dipol: λ = 2 · 0,50 m = 1,0 m. Damit ergibt sich f = c / λ = 3,0·10⁸ m/s : 1,0 m = 3,0·10⁸ Hz = 300 MHz.',
    fw: DIPOL_FW,
  }),
  (): Task =>
    coordinateClickTask({
      question:
        'Eine Dipolantenne ist so lang wie die halbe Wellenlänge, L = λ / 2 (c = 3,0·10⁸ m/s). Trage die Dipollänge für die Frequenzen 50 MHz, 100 MHz, 150 MHz und 300 MHz ein. Waagerechte Achse: Frequenz in Einheiten von 50 MHz (1 entspricht 50 MHz), senkrechte Achse: Länge L in Einheiten von 0,5 m (1 entspricht 0,5 m).',
      x: 1,
      y: 6,
      points: [
        { x: 1, y: 6 },
        { x: 2, y: 3 },
        { x: 3, y: 2 },
        { x: 6, y: 1 },
      ],
      xRange: [0, 7],
      yRange: [0, 7],
      solution: 'Punkte (1 | 6), (2 | 3), (3 | 2) und (6 | 1)',
      explanation:
        'Die Wellenlängen sind 6 m, 3 m, 2 m und 1 m, die Dipollängen also 3 m, 1,5 m, 1 m und 0,5 m. In Einheiten von 0,5 m sind das 6, 3, 2 und 1. Die Punkte liegen auf einer fallenden Kurve: Doppelte Frequenz bedeutet halbe Länge.',
      instruction: 'Tippe nacheinander die vier gesuchten Punkte im Koordinatensystem an:',
      dedupeKey: k('an-koordinaten-dipol'),
      fachwissen: { text: DIPOL_FW },
    }),
  mc({
    key: 'an-ausrichtung-stab',
    q: 'Eine Sendeantenne ist ein senkrecht stehender Draht. Ein Empfänger steht weit entfernt in derselben Höhe und hat eine Stabantenne, die das Signal möglichst stark aufnehmen soll. Wie sollte der Empfangsstab stehen?',
    right: 'Senkrecht, also parallel zum Sendestab, weil das elektrische Feld der Welle dann entlang des Stabes schwingt.',
    wrong: [
      'Waagerecht, also quer zum Sendestab, damit sich die Felder beider Stäbe nicht stören.',
      'Die Stellung ist gleichgültig, denn die Welle erfasst jeden Draht gleich stark.',
      'Schräg im Winkel von 45°, damit der Stab beide Feldanteile gleich stark aufnimmt.',
    ],
    why: 'Die Ladungen im Sendestab schwingen senkrecht, deshalb schwingt auch das elektrische Feld der Welle senkrecht. Im parallelen Empfangsstab können die Ladungen entlang des ganzen Stabes bewegt werden, der Empfang ist am stärksten. Steht der Stab quer dazu, wird kaum eine Spannung erzeugt.',
    fw: 'Eine Welle wirkt über ihr elektrisches Feld auf die Ladungen im Empfänger. Ladungen in einem Leiter lassen sich nur entlang des Leiters hin- und herbewegen.',
  }),
  ms({
    key: 'an-abstrahlrichtung',
    q: 'Ein langer Sendedraht steht senkrecht, in ihm schwingen Ladungen auf und ab. Welche Aussagen über die abgestrahlte Welle sind richtig?',
    right: [
      'In waagerechten Richtungen, quer zum Draht, wird am stärksten abgestrahlt.',
      'Genau in Richtung der Drahtachse, also senkrecht nach oben, wird praktisch nichts abgestrahlt.',
      'Ein senkrechter Empfangsstab am Boden, weit entfernt vom Sender, nimmt die Welle gut auf.',
    ],
    wrong: [
      'Der Draht strahlt in alle Richtungen gleich stark ab, wie eine Kugel.',
      'In Richtung der Drahtachse, also senkrecht nach oben, wird am stärksten abgestrahlt.',
    ],
    why: 'Die Ladungen schwingen längs des Drahtes. Das elektrische Feld der Welle schwingt daher parallel zum Draht und quer zur Ausbreitungsrichtung, und das gelingt am besten für waagerechte Richtungen. In Richtung der Drahtachse steht das Feld nicht mehr quer zur Ausbreitung, deshalb kommt dort praktisch nichts an. Ein senkrechter Empfangsstab liegt parallel zum Feld.',
    fw: 'Elektromagnetische Wellen sind Querwellen: Das elektrische Feld schwingt senkrecht zur Ausbreitungsrichtung. Ein Draht, in dem Ladungen schwingen, ist ein einfacher Sender, den man als Dipol bezeichnet.',
  }),
  mc({
    key: 'an-abstimmung-drehko',
    q: 'Beim Drehen am Abstimmknopf eines älteren Radios wird ein Drehkondensator verstellt. Was bewirkt das?',
    right: 'Die Eigenfrequenz des Schwingkreises ändert sich, sodass er auf einen anderen Sender anspricht.',
    wrong: [
      'Die Antenne wird mechanisch länger oder kürzer und fängt dadurch andere Wellen ein.',
      'Die Lautstärke des Senders ändert sich, sodass ein anderer Sender lauter zu hören ist.',
      'Die Geschwindigkeit der empfangenen Wellen ändert sich, bis sie zum Radio passt.',
    ],
    why: 'Spule und Kondensator bilden einen Schwingkreis mit einer bestimmten Eigenfrequenz. Ändert man die Kapazität, ändert sich diese Frequenz. Das Radio spricht dann besonders stark auf Wellen dieser Frequenz an, also auf einen anderen Sender.',
    fw: 'Ein Schwingkreis spricht besonders stark auf Wellen an, deren Frequenz mit seiner Eigenfrequenz übereinstimmt (Resonanz). Wellen anderer Frequenzen regen ihn nur schwach an.',
  }),
  ms({
    key: 'an-multi-schwingkreis',
    q: 'Welche Aussagen über einen elektrischen Schwingkreis aus Spule und Kondensator sind richtig?',
    right: [
      'Die Energie pendelt zwischen dem elektrischen Feld des Kondensators und dem Magnetfeld der Spule.',
      'Seine Eigenfrequenz hängt von der Kapazität des Kondensators und von der Spule ab.',
      'Ohne Energiezufuhr von außen klingt die Schwingung nach einiger Zeit ab.',
    ],
    wrong: [
      'Seine Eigenfrequenz hängt nur von der Länge der angeschlossenen Antenne ab.',
      'Er liefert mehr Energie, als man ihm anfangs zugeführt hat.',
    ],
    why: 'Im Schwingkreis wechselt die Energie ständig zwischen Kondensator und Spule. Die Eigenfrequenz wird durch Kapazität und Induktivität bestimmt, nicht durch die Antenne. Weil in den Leitern Energie in thermische Energie umgewandelt wird, klingt die Schwingung ohne Nachschub ab.',
    fw: 'Ein elektrischer Schwingkreis besteht aus einem Kondensator und einer Spule, die in einem Stromkreis verbunden sind. Eine Spule ist von einem Magnetfeld umgeben, ein geladener Kondensator von einem elektrischen Feld.',
  }),
  pm({
    key: 'an-paare-feder',
    q: 'Ein Federpendel und ein elektrischer Schwingkreis schwingen nach demselben Muster. Ordne jeder Größe des Federpendels die entsprechende Größe im Schwingkreis zu.',
    pairs: [
      ['Auslenkung der Feder', 'Ladung auf dem Kondensator'],
      ['Geschwindigkeit der Masse', 'Stromstärke in der Spule'],
      ['Spannenergie der Feder', 'Energie im elektrischen Feld des Kondensators'],
      ['Bewegungsenergie der Masse', 'Energie im Magnetfeld der Spule'],
    ],
    why: 'Ist die Feder maximal gespannt, ruht die Masse; entsprechend ist der Kondensator maximal geladen und der Strom null. In der Ruhelage der Feder ist die Geschwindigkeit am größten, im Schwingkreis fließt dann der größte Strom.',
    fw: 'Mechanische und elektrische Schwingungen folgen ähnlichen Gesetzen: Energie wandelt sich periodisch von einer Form in die andere. In beiden Fällen gibt es eine Eigenfrequenz.',
    leftTitle: 'Federpendel',
    rightTitle: 'Schwingkreis',
  }),
  mc({
    key: 'an-geisterbild',
    q: 'Beim früheren analogen Antennenfernsehen sah man in Städten manchmal ein schwächeres zweites Bild, ein „Geisterbild“, leicht neben dem Hauptbild. Wie entsteht es?',
    right: 'Ein Teil der Welle erreicht die Antenne über einen Umweg, nach Reflexion an einem Gebäude, und kommt etwas später an.',
    wrong: [
      'Zwei Sender strahlen dasselbe Bild mit nur wenig verschiedener Frequenz ab, und beide werden gleichzeitig empfangen.',
      'Die Wellen laufen in der Luft langsamer als im Vakuum und kommen deshalb nacheinander beim Empfänger an.',
      'Die Antenne schwingt im Wind hin und her und nimmt dadurch dasselbe Signal zweimal auf.',
    ],
    why: 'Funkwellen werden an Metall und Stahlbeton von Gebäuden reflektiert. Die Welle auf dem Umweg legt eine längere Strecke zurück und trifft später an der Antenne ein. Das Gerät zeigt dieses verspätete, schwächere Signal als zweites Bild. Der Laufzeitunterschied wächst mit dem Umweg: 300 m mehr Weg bedeuten 1 µs Verspätung.',
    fw: 'Für die Laufzeit einer Welle über die Strecke s gilt t = s / c mit c = 3,0·10⁸ m/s. Eine Fernsehantenne nimmt alle Wellen ihres Frequenzbereichs auf, die sie erreichen.',
  }),
  mc({
    key: 'an-auto-blitz',
    q: 'Warum sind Insassen eines geschlossenen Autos bei einem Blitzeinschlag meist gut geschützt?',
    right: 'Die Metallkarosserie wirkt als Faradayscher Käfig: Die Ladungen verteilen sich außen, im Inneren bleibt das Feld praktisch null.',
    wrong: [
      'Die Gummireifen isolieren das Auto so gut, dass der Blitz nicht zur Erde abfließen kann.',
      'Die Glasscheiben sind Isolatoren und halten die elektrische Ladung vom Innenraum fern.',
      'Im Inneren ist die Luft trockener, sodass der Blitz nicht in den Innenraum überspringt.',
    ],
    why: 'Die Karosserie ist ein geschlossener Leiter. Der Blitzstrom fließt über ihre Außenhaut ab, und im Inneren hebt die Ladungsverschiebung das Feld praktisch auf. Die Reifen schützen nicht, denn ein Blitz überwindet auch viele Meter Luft.',
    fw: 'Ein Blitz ist ein Ladungsausgleich zwischen Wolke und Erde. In Leitern können sich Ladungen frei bewegen, in Isolatoren nicht.',
  }),
  mc({
    key: 'an-aufzug-handy',
    q: 'Im Metallaufzug bricht der Handyempfang ab, obwohl im Flur davor volle Empfangsstärke angezeigt wurde. Warum?',
    right: 'Die Metallwände werfen die Wellen zurück und schirmen das Innere ab, in der geschlossenen Kabine kommt kaum etwas an.',
    wrong: [
      'Die Handyantenne wird vom Metall dauerhaft entladen und kann danach nicht mehr senden.',
      'Im Aufzug ist die Luft zu dünn, damit sich elektromagnetische Wellen ausbreiten können.',
      'Durch die Fahrt ändert sich die Frequenz der Wellen, sodass das Handy sie nicht erkennt.',
    ],
    why: 'Metall reflektiert elektromagnetische Wellen, und die Ladungen in den Wänden gleichen das Feld im Inneren weitgehend aus. Die Kabine wirkt ähnlich wie ein Faradayscher Käfig. Nur durch Spalte und Türritzen gelangt noch etwas Signal hinein.',
    fw: 'Metalle sind gute elektrische Leiter, in ihnen können sich Ladungen frei bewegen. Wie gut Funk in ein Gebäude oder eine Kabine gelangt, hängt vom Material der Wände ab.',
  }),
  ms({
    key: 'an-multi-huellen',
    q: 'Welche Hüllen schirmen ein Handy gegen Funkwellen weitgehend ab?',
    right: [
      'eine geschlossene Metalldose',
      'ein Stahlschrank mit geschlossener Tür',
      'mehrere Lagen Alufolie, lückenlos um das Handy gewickelt',
    ],
    wrong: ['eine Holzkiste', 'ein Plastikbeutel'],
    why: 'Eine geschlossene Metallhülle verhält sich wie ein Faradayscher Käfig und lässt kaum Wellen durch. Holz und Kunststoff leiten nicht und schwächen die Wellen nur wenig.',
    fw: 'Stoffe unterscheiden sich darin, wie stark sie elektromagnetische Wellen schwächen. Metalle sind gute elektrische Leiter, Holz und Kunststoffe sind Isolatoren.',
  }),
  val({
    key: 'an-gitter-mikrowellenherd',
    q: 'In der Tür eines Mikrowellenherds sitzt ein Metallgitter mit Löchern von 2,0 mm Durchmesser. Die Mikrowellen haben die Wellenlänge 12 cm. Wievielmal so groß wie der Lochdurchmesser ist die Wellenlänge?',
    value: 60,
    kind: 'integer',
    why: '12 cm = 120 mm. Es ist 120 mm : 2,0 mm = 60. Die Löcher sind viel kleiner als die Wellenlänge, deshalb gelangen die Mikrowellen nicht hindurch. Das sichtbare Licht mit der Wellenlänge von etwa 0,0005 mm passt dagegen mühelos durch.',
    fw: 'Ein Metallgitter schirmt Wellen ab, wenn seine Öffnungen viel kleiner sind als die Wellenlänge. Um zwei Längen zu vergleichen, rechnet man sie vorher in dieselbe Einheit um; 1 cm = 10 mm.',
  }),
  val({
    key: 'an-leistungsdichte-abstand',
    q: 'Eine Sendeantenne strahlt gleichmäßig in alle Richtungen. In 2,0 m Abstand misst man die Leistungsdichte 0,90 W/m². Wie groß ist die Leistungsdichte in 6,0 m Abstand, wenn die Wellen unterwegs nicht abgeschwächt werden? Gib sie in W/m² an.',
    value: 0.1,
    unit: 'W/m²',
    kind: 'decimal',
    eps: 0.005,
    why: 'Der Abstand wird 3-mal so groß, die Kugelfläche, auf die sich dieselbe Leistung verteilt, wird 3² = 9-mal so groß. Die Leistungsdichte sinkt auf 0,90 W/m² : 9 = 0,10 W/m². Bei doppeltem Abstand bliebe nur ein Viertel.',
    fw: 'Die Sendeleistung P verteilt sich in der Entfernung r auf eine Kugelfläche mit dem Flächeninhalt A = 4π · r². Die Leistungsdichte ist S = P / A, also die Leistung je Quadratmeter.',
  }),
  mc({
    key: 'an-schuessel',
    q: 'Eine Satellitenschüssel trägt in der Mitte an einem Arm den Empfänger (LNB). Wozu dient die Schüssel?',
    right: 'Als Hohlspiegel bündelt sie die Mikrowellen im Brennpunkt, wo der Empfänger sitzt.',
    wrong: [
      'Sie verstärkt die Welle elektrisch, bevor sie den Empfänger erreicht.',
      'Sie filtert aus allen Wellen nur die gewünschte Frequenz heraus.',
      'Sie speichert die Energie des Signals, bis der Empfänger sie abruft.',
    ],
    why: 'Die Wellen des weit entfernten Satelliten treffen nahezu parallel auf die Schüssel. Der gewölbte Spiegel wirft sie so zurück, dass sie sich im Brennpunkt sammeln. Dort wird viel Energie auf kleiner Fläche aufgefangen.',
    fw: 'Spiegel werfen elektromagnetische Wellen nach dem Reflexionsgesetz zurück, nicht nur sichtbares Licht. Die Wellen eines weit entfernten Senders treffen nahezu parallel auf eine Empfangsanlage.',
  }),
  (): Task =>
    tag(
      rayDiagramTask({
        question:
          "Eine Schüssel für Mikrowellen wirkt wie ein Hohlspiegel; die Zeichnung zeigt sie im Schnitt. Die Wölbung ist hier vereinfacht als senkrechte Linie dargestellt, die Schraffur liegt auf der Rückseite, und die Wellen kommen von links. Die Brennweite beträgt 3 Kästchen, der Brennpunkt F ist markiert. Vom Pfeil, der den Ort eines Senders darstellt, gehen zwei Strahlen aus: Strahl 1 verläuft parallel zur Achse, Strahl 2 geht durch den Brennpunkt F. Zeichne die beiden Strahlen nach der Reflexion an der Schüssel.",
        element: 'concaveMirror',
        mode: 'construct',
        objectDistance: 6,
        objectHeight: 1,
        focalLength: 3,
        rays: ['parallel', 'focal'],
        solution: 'Der Parallelstrahl läuft nach der Reflexion durch den Brennpunkt; der Brennpunktstrahl läuft parallel zur Achse zurück.',
        explanation:
          'Ein Strahl parallel zur Achse wird am Hohlspiegel so zurückgeworfen, dass er durch den Brennpunkt geht. Ein Strahl durch den Brennpunkt wird parallel zur Achse reflektiert. Eine Empfangsschüssel sammelt auf diese Weise die parallel einfallenden Wellen eines weit entfernten Satelliten im Brennpunkt; umgekehrt macht eine Sendeschüssel aus Wellen, die vom Brennpunkt ausgehen, ein paralleles Bündel.',
      }),
      'an-strahlen-schuessel',
      'Bei einem Hohlspiegel gelten die Reflexionsgesetze an jedem Punkt der Fläche. Strahlen, die parallel zur optischen Achse einfallen, und Strahlen durch den Brennpunkt sind die beiden einfachsten Strahlen für die Konstruktion.',
    ),
  pm({
    key: 'an-paare-beobachtung',
    q: 'Ordne jeder Beobachtung die passende Erklärung zu.',
    pairs: [
      ['Im Stahlbeton-Keller gibt es keinen Handyempfang.', 'Armierung und Wände schwächen und reflektieren die Wellen stark.'],
      ['Antennenkabel haben ein Metallgeflecht um den Innenleiter.', 'Es hält äußere Störfelder vom Signal im Kabel fern.'],
      ['Ein Funkschlüssel in einer geschlossenen Metalldose öffnet das Auto nicht.', 'Die Dose schirmt die Wellen vom Fahrzeugempfänger ab.'],
      ['Eine Gipskartonwand schwächt WLAN nur wenig.', 'Nichtleiter lassen die Wellen weitgehend hindurch.'],
    ],
    why: 'Metall und Stahlbeton reflektieren und schwächen elektromagnetische Wellen stark. Ein Geflecht um den Innenleiter und eine geschlossene Dose schirmen ab wie ein Käfig. Gipskarton und Holz sind Nichtleiter und schwächen Wellen nur wenig.',
    fw: 'Wände, Kabelhüllen und Gehäuse beeinflussen elektromagnetische Wellen unterschiedlich stark. Metalle sind gute elektrische Leiter, Gips, Holz und Kunststoffe sind Isolatoren.',
    leftTitle: 'Beobachtung',
    rightTitle: 'Erklärung',
  }),
)

// ─── Szenario-Gruppen und Export ──────────────────────────────────────────────

/**
 * Szenario-Gruppen: Aufgaben derselben Gruppe teilen eine Content-Identität (contentIds), damit
 * höchstens eine davon in einer Runde vorkommt (Regel 0c, uniqueRound.taskContentIds). Die
 * dedupeKeys bleiben verschieden. Jedes Thema behält danach mindestens 10 eindeutige Slots.
 */
const SCENARIO_GROUPS: Record<string, string> = {
  // em
  'em-entstehung-draht': 'k10lb4-szenario-em-entstehung',
  'em-ladung-folge': 'k10lb4-szenario-em-entstehung',
  'em-multi-quellen': 'k10lb4-szenario-em-entstehung',
  'em-laufzeit-satellit': 'k10lb4-szenario-raumsonden-signale',
  'em-laufzeit-mars': 'k10lb4-szenario-raumsonden-signale',
  // spektrum
  'sp-mikrowellenherd-lambda': 'k10lb4-szenario-mikrowellenherd',
  'sp-schokolade-frequenz': 'k10lb4-szenario-mikrowellenherd',
  'sp-mikrowelle-wasser': 'k10lb4-szenario-mikrowellenherd',
  'sp-radar-echo': 'k10lb4-szenario-radar',
  'sp-radar-kurze-wellen': 'k10lb4-szenario-radar',
  'sp-wlan-herd-stoerung': 'k10lb4-szenario-wlan-baender',
  'sp-wlan-baender': 'k10lb4-szenario-wlan-baender',
  'sp-paare-dienste': 'k10lb4-szenario-funkdienste',
  'sp-sort-wellenlaenge': 'k10lb4-szenario-funkdienste',
  // radio
  'ra-traeger-warum': 'k10lb4-szenario-ton-direkt-senden',
  'ra-antenne-ton': 'k10lb4-szenario-ton-direkt-senden',
  'ra-mittelwelle-dumpf': 'k10lb4-szenario-mittelwellenband',
  'ra-kanaele-mittelwelle': 'k10lb4-szenario-mittelwellenband',
  'ra-koordinaten-fm': 'k10lb4-szenario-fm-hub',
  'ra-fm-frequenz': 'k10lb4-szenario-fm-hub',
  'ra-multi-fm': 'k10lb4-szenario-fm-hub',
  'ra-sort-uebertragungskette': 'k10lb4-szenario-radio-kette',
  'ra-paare-bauteile': 'k10lb4-szenario-radio-kette',
  // antennen
  'an-dipol-150mhz': 'k10lb4-szenario-dipol-laenge',
  'an-koordinaten-dipol': 'k10lb4-szenario-dipol-laenge',
  'an-schuessel': 'k10lb4-szenario-satellitenschuessel',
  'an-strahlen-schuessel': 'k10lb4-szenario-satellitenschuessel',
  'an-ausrichtung-stab': 'k10lb4-szenario-sendedraht',
  'an-abstrahlrichtung': 'k10lb4-szenario-sendedraht',
  'an-abstimmung-drehko': 'k10lb4-szenario-schwingkreis',
  'an-multi-schwingkreis': 'k10lb4-szenario-schwingkreis',
  'an-paare-feder': 'k10lb4-szenario-schwingkreis',
  'an-multi-huellen': 'k10lb4-szenario-abschirmung-huellen',
  'an-paare-beobachtung': 'k10lb4-szenario-abschirmung-huellen',
}

const withScenarioGroups =
  (gen: Topic['generate']): Topic['generate'] =>
  (rng) => {
    const task = gen(rng)
    const short = task.dedupeKey?.startsWith(KEY) ? task.dedupeKey.slice(KEY.length) : task.dedupeKey
    const group = short ? SCENARIO_GROUPS[short] : undefined
    return group ? { ...task, contentIds: [...(task.contentIds ?? []), group] } : task
  }

export const PHYSIK_K10_LB4_NEU_GENERATORS: Record<string, Topic['generate']> = {
  'ph-k10-lb4-em': withScenarioGroups(em),
  'ph-k10-lb4-spektrum': withScenarioGroups(spektrum),
  'ph-k10-lb4-radio': withScenarioGroups(radio),
  'ph-k10-lb4-antennen': withScenarioGroups(antennen),
}
