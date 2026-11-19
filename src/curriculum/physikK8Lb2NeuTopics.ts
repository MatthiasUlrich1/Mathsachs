/**
 * Physik Gymnasium Sachsen, Klasse 8, Lernbereich 2: Thermische Energie.
 * Neu-Aufgabenbanken für bisher leere Themen (händisch formuliert; neu: true / released: false,
 * nur für Prüfer und Entwickler sichtbar).
 *
 * Diese Datei liefert Generatoren für alle IDs in PHYSIK_K8_LB2_NEU_TOPIC_IDS:
 *
 *   - ph-k8-lb2-waerme  Wärme und thermische Energie
 *   - ph-k8-lb2-spezwaerme  Spezifische Wärmekapazität (Q = c · m · ΔT)
 *   - ph-k8-lb2-umwandlungswaerme  Umwandlungswärme (Schmelz- und Verdampfungswärme)
 *   - ph-k8-lb2-leitung  Wärmeleitung, Strömung, Strahlung
 *   - ph-k8-lb2-mischen  Mischungstemperatur
 *   - ph-k8-lb2-klima  Wärme und Klima (Einblick)
 *   - ph-k8-lb2-treibhaus  Klimaphysik und Treibhauseffekt
 *
 * Regeln (docs/PHYSIK-GYM-AUSBAU-PLAN.md, physik-agent-regeln):
 * - Alles bleibt neu: true / released: false; freigegebene Generatoren (physik8.ts) werden
 *   nicht angefasst. HAND_WRITTEN (physik8.ts, ph-k8-lb2-thermisch) gewinnt bei Überschneidung;
 *   dessen Szenarien (Q = c·m·ΔT mit J/(g·K)-Zahlentripeln, Leitung/Strahlung allgemein,
 *   ΔT auf dem Zahlenstrahl) kommen hier nicht vor.
 * - Jede Aufgabe hat einen eigenen dedupeKey (Präfix k8lb2-), mindestens 10 unique Aufgaben je
 *   Thema, disjunkt zu den Geschwister-Themen desselben Lernbereichs.
 * - Abgrenzung: K6 LB3 (Temperatur messen, Aggregatzustände qualitativ) und K6 LBW (Dämmung,
 *   Thermoskanne, Rettungsfolie) kommen hier nicht vor; K8 rechnet mit Wärmemengen (Q in J/kJ).
 * - Konventionen: Dezimalkomma, Einheiten, Temperaturdifferenzen in K. Tabellenwerte:
 *   c(Wasser) = 4,19 kJ/(kg·K) (in Aufgaben auch 4,2), c(Eis) = 2,1, c(Aluminium) = 0,90,
 *   c(Eisen) = 0,45, c(Kupfer) = 0,39 kJ/(kg·K); q_s(Eis) = 334 kJ/kg; q_v(Wasser) = 2260 kJ/kg;
 *   1 kWh = 3,6 MJ. Die Fallbeschleunigung g wird in diesem Lernbereich nicht benötigt.
 * Prüfen: npx vitest run physikNeuQuality -t "K8 LB2"
 */
import type { Rng } from '../lib/rng'
import type { CoordinateScene } from '../lib/coordinateScene'
import {
  barChartTask,
  causeEffectTask,
  choicePickTask,
  coordinateClickTask,
  coordinateDrawTask,
  dragDropSortTask,
  meterReadTask,
  mixedVariants,
  multiSelectTask,
  pairMatchTask,
  pieChartTask,
  valueTask,
} from './taskHelpers'
import type { Task, Topic } from './types'

export const PHYSIK_K8_LB2_NEU_TOPIC_IDS: readonly string[] = [
  'ph-k8-lb2-waerme',
  'ph-k8-lb2-spezwaerme',
  'ph-k8-lb2-umwandlungswaerme',
  'ph-k8-lb2-leitung',
  'ph-k8-lb2-mischen',
  'ph-k8-lb2-klima',
  'ph-k8-lb2-treibhaus',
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
      dedupeKey: s.key,
      instruction: 'Tippe alle zutreffenden Aussagen an:',
    })

interface PairSpec {
  key: string
  q: string
  pairs: Array<[string, string]>
  why: string
  fw: string
}

const pm =
  (s: PairSpec) =>
  (rng: Rng): Task => {
    const left = s.pairs.map(([l], i) => ({ id: `l${i}`, label: l }))
    const rightAll = s.pairs.map(([, r], i) => ({ id: `r${i}`, label: r }))
    const correctLinks: Record<string, string> = {}
    s.pairs.forEach((_, i) => {
      correctLinks[`l${i}`] = `r${i}`
    })
    return pairMatchTask({
      question: s.q,
      left,
      right: shuffled(rng, rightAll),
      correctLinks,
      solution: s.pairs.map(([l, r]) => `${l} → ${r}`).join('; '),
      explanation: s.why,
      fachwissen: { text: s.fw },
      dedupeKey: s.key,
      instruction: 'Tippe links einen Begriff, dann rechts die passende Zuordnung.',
    })
  }

interface CeSpec {
  key: string
  q: string
  /** [Ursache, Wirkung] */
  pairs: Array<[string, string]>
  why: string
  fw: string
  leftTitle?: string
  rightTitle?: string
}

/** Ursache-Wirkung-Zuordnung; die Wirkungen werden je Seed gemischt. */
const ce =
  (s: CeSpec) =>
  (rng: Rng): Task => {
    const left = s.pairs.map(([l], i) => ({ id: `l${i}`, label: l }))
    const rightAll = s.pairs.map(([, r], i) => ({ id: `r${i}`, label: r }))
    const correctLinks: Record<string, string> = {}
    s.pairs.forEach((_, i) => {
      correctLinks[`l${i}`] = `r${i}`
    })
    return causeEffectTask({
      question: s.q,
      left,
      right: shuffled(rng, rightAll),
      correctLinks,
      solution: s.pairs.map(([l, r]) => `${l} → ${r}`).join('; '),
      explanation: s.why,
      fachwissen: { text: s.fw },
      dedupeKey: s.key,
      ...(s.leftTitle ? { leftTitle: s.leftTitle } : {}),
      ...(s.rightTitle ? { rightTitle: s.rightTitle } : {}),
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

/** Widget-Aufgaben (meterReadTask) nehmen kein Fachwissen im Input: hier anhängen. */
const withFw = (t: Task, text: string): Task => ({ ...t, fachwissen: { text } })

// ─── ph-k8-lb2-waerme: Wärme und thermische Energie ───────────────────────────

const waerme: Topic['generate'] = mixedVariants(
  mc({
    key: 'k8lb2-w-gleiche-temp-mehr-energie',
    q: 'Ein kleiner Becher (0,1 L) und ein großer Topf (2 L) enthalten Wasser mit jeweils 60 °C. Was gilt für die thermische Energie der beiden Wassermengen?',
    right: 'Im Topf steckt mehr thermische Energie, weil dort mehr Teilchen dieselbe mittlere Bewegungsenergie haben.',
    wrong: [
      'Beide haben gleich viel thermische Energie, weil die Temperatur gleich ist.',
      'Im Becher steckt mehr thermische Energie, weil sich so wenig Wasser schneller erwärmen lässt.',
      'Die thermische Energie ist bei beiden null, weil kein Temperaturunterschied besteht.',
    ],
    why: 'Die Temperatur gibt an, wie schnell sich die Teilchen im Mittel bewegen. Die thermische Energie ist die Summe über alle Teilchen und deshalb bei 2 L zwanzigmal so groß wie bei 0,1 L.',
    fw: 'Die Temperatur ist ein Maß für die mittlere Bewegungsenergie der Teilchen eines Körpers. Die thermische Energie eines Körpers ist die Summe der Energien aller seiner Teilchen.',
  }),
  mc({
    key: 'k8lb2-w-definition-waerme',
    q: 'Was versteht man in der Physik unter der Wärme Q, die von einem Körper auf einen anderen übergeht?',
    right: 'die Energie, die allein wegen eines Temperaturunterschieds zwischen den Körpern übertragen wird',
    wrong: [
      'ein Stoff, der in heißen Körpern steckt und beim Abkühlen entweicht',
      'die Temperatur, die der wärmere dem kälteren Körper übergibt',
      'die Anzahl der Teilchen, die vom heißen zum kalten Körper wandern',
    ],
    why: 'Wärme ist weder ein Stoff noch eine Temperatur, sondern ein Energiebetrag, der gerade übertragen wird. Deshalb misst man sie wie jede Energie in Joule.',
    fw: 'Im Alltag benutzt man die Wörter Wärme und Temperatur oft durcheinander, in der Physik sind es verschiedene Größen. Die Temperatur misst man in °C oder K, die Wärme wie jede Energie in Joule (J) oder Kilojoule (kJ).',
  }),
  val({
    key: 'k8lb2-w-kwh-in-mj',
    q: 'An einem kalten Tag verbraucht ein Haushalt 12 kWh Energie zum Heizen. Gib diese Energie in Megajoule an.',
    value: 43.2,
    unit: 'MJ',
    kind: 'decimal',
    eps: 0.01,
    why: 'Eine Kilowattstunde ist 1000 W · 3600 s = 3 600 000 J = 3,6 MJ. Für 12 kWh ergibt sich 12 · 3,6 MJ = 43,2 MJ.',
    fw: 'Die Kilowattstunde ist eine Energieeinheit, die Energieversorger verwenden. Sie entspricht 3,6 Megajoule, denn 1 kWh = 1000 W · 3600 s.',
  }),
  val({
    key: 'k8lb2-w-teelicht-waerme',
    q: 'Ein Teelicht gibt gleichmäßig die Wärmeleistung 40 W an die Umgebung ab und brennt 1,5 Stunden lang. Wie viel Wärme gibt es dabei insgesamt ab? Gib das Ergebnis in Kilojoule an.',
    value: 216,
    unit: 'kJ',
    kind: 'integer',
    why: 'Die Brenndauer beträgt 1,5 h = 5400 s. Damit ist Q = P · t = 40 W · 5400 s = 216 000 J = 216 kJ.',
    fw: 'Wird Energie mit gleichbleibender Leistung P abgegeben, so ist die übertragene Wärme Q = P · t. Die Zeit muss dabei in Sekunden eingesetzt werden, damit das Ergebnis in Joule herauskommt.',
  }),
  val({
    key: 'k8lb2-w-klassenraum-menschen',
    q: 'Ein Mensch in Ruhe gibt etwa die Wärmeleistung 100 W an seine Umgebung ab. In einem Klassenraum sitzen 25 Personen 45 Minuten lang. Wie viel Wärme geben sie zusammen ab? Gib das Ergebnis in Megajoule an.',
    value: 6.75,
    unit: 'MJ',
    kind: 'decimal',
    eps: 0.005,
    why: 'Zusammen geben 25 Personen 25 · 100 W = 2500 W ab. In 45 min = 2700 s ergibt das Q = 2500 W · 2700 s = 6 750 000 J = 6,75 MJ.',
    fw: 'Die abgegebene Wärme ist das Produkt aus Wärmeleistung und Zeit, Q = P · t. Der menschliche Körper gibt auch in Ruhe ständig Wärme ab, deshalb heizen viele Menschen einen Raum spürbar auf.',
  }),
  mc({
    key: 'k8lb2-w-haende-reiben',
    q: 'Im Winter reibst du die Handflächen kräftig aneinander und sie werden warm. Wie lässt sich das erklären?',
    right: 'Die mechanische Arbeit wird durch Reibung in thermische Energie umgewandelt; die Teilchen der Haut bewegen sich danach im Mittel schneller.',
    wrong: [
      'Die Hände nehmen Wärme aus der kälteren Luft auf.',
      'Beim Reiben wird Kälte aus den Händen herausgedrückt.',
      'Die Hände werden beim Reiben schwerer, weil sie mehr Teilchen enthalten.',
    ],
    why: 'Die Muskelarbeit beim Reiben verschwindet nicht, sondern erhöht die thermische Energie der Haut. Die Gesamtenergie bleibt dabei erhalten, sie ändert nur ihre Form.',
    fw: 'Energie kann von einer Form in eine andere umgewandelt werden. Bei allen Umwandlungen bleibt die Summe aller Energien erhalten.',
  }),
  mc({
    key: 'k8lb2-w-eiswuerfel-hand',
    q: 'Ein Eiswürfel liegt in deiner Hand und die Hand wird kalt. Wie beschreibt man den Energiefluss richtig?',
    right: 'Thermische Energie fließt von der wärmeren Hand zum kälteren Eis.',
    wrong: [
      'Kälte fließt vom Eis in die Hand.',
      'Es fließt keine Energie, denn Eis besitzt keine thermische Energie.',
      'Thermische Energie fließt vom Eis in die Hand, weil im Eis mehr Energie steckt.',
    ],
    why: 'Die Hand hat die höhere Temperatur, deshalb geht Energie von ihr auf das Eis über. Das Kältegefühl entsteht, weil der Haut Energie entzogen wird.',
    fw: 'Berühren sich zwei Körper verschiedener Temperatur, tauschen sie Energie aus. Die Haut meldet dabei nicht die Temperatur des Gegenstands, sondern die Änderung ihrer eigenen Temperatur.',
  }),
  ms({
    key: 'k8lb2-w-multi-abhaengigkeit',
    q: 'Wovon hängt die thermische Energie eines Körpers ab?',
    right: ['von seiner Temperatur', 'von seiner Masse', 'von dem Stoff, aus dem er besteht'],
    wrong: [
      'von der Höhe, in der er sich über dem Boden befindet',
      'von der Geschwindigkeit, mit der er sich als Ganzes bewegt',
    ],
    why: 'Je höher die Temperatur und je mehr Teilchen vorhanden sind, desto mehr thermische Energie steckt im Körper; auch der Stoff spielt eine Rolle. Höhe und Gesamtgeschwindigkeit gehören zur Lageenergie bzw. Bewegungsenergie des ganzen Körpers.',
    fw: 'Die thermische Energie ist die Energie der ungeordneten Bewegung und Wechselwirkung der Teilchen im Inneren eines Körpers. Davon zu unterscheiden sind Lageenergie und Bewegungsenergie des Körpers als Ganzes.',
  }),
  pm({
    key: 'k8lb2-w-paare-energiewandlung',
    q: 'Ordne jedem Vorgang die zutreffende Energieänderung zu.',
    pairs: [
      ['Eine Bremsscheibe wird beim Abbremsen heiß.', 'Bewegungsenergie wird in thermische Energie umgewandelt.'],
      ['Eine Fahrradpumpe wird beim Aufpumpen warm.', 'Verdichtungsarbeit erhöht die thermische Energie der Luft.'],
      ['Tee in einer Tasse kühlt auf Zimmertemperatur ab.', 'Wärme geht vom Tee an die Umgebung über.'],
      ['Ein Sandkasten erwärmt sich am Mittag.', 'Strahlungsenergie der Sonne wird aufgenommen.'],
    ],
    why: 'Thermische Energie kann durch Arbeit (Bremsen, Verdichten) oder durch Wärme (Abkühlen, Bestrahlen) verändert werden. Beim Abkühlen des Tees fließt die Energie an die kältere Umgebung, beim Sand kommt sie als Strahlung an.',
    fw: 'Die thermische Energie eines Körpers ändert sich durch Wärme oder durch Arbeit. Energie geht dabei nicht verloren, sie wird umgewandelt oder auf andere Körper übertragen.',
  }),
  srt({
    key: 'k8lb2-w-sort-wassermengen',
    q: 'Alle Wassermengen haben die Temperatur 60 °C. Ordne sie nach der enthaltenen thermischen Energie. Beginne mit der kleinsten.',
    inOrder: [
      'Trinkbecher (0,2 L)',
      'Wasserkocher (1,5 L)',
      'Kochtopf (6 L)',
      'Warmwasserspeicher (150 L)',
      'Heizungspufferspeicher (800 L)',
    ],
    why: 'Bei gleichem Stoff und gleicher Temperatur ist die thermische Energie proportional zur Masse. Die größte Wassermenge enthält also auch die meiste thermische Energie.',
    fw: 'Die Temperatur gibt die mittlere Bewegungsenergie der Teilchen an, die thermische Energie ist die Summe über alle Teilchen. Beide Größen sind deshalb nicht dasselbe.',
  }),
  mc({
    key: 'k8lb2-w-temperaturausgleich-ende',
    q: 'Ein Kupferblock mit 80 °C und ein gleicher Kupferblock mit 20 °C liegen in einer gut isolierten Kiste aufeinander. Wann hört der Wärmefluss zwischen ihnen auf?',
    right: 'Wenn beide Blöcke dieselbe Temperatur haben.',
    wrong: [
      'Wenn der heiße Block auf 0 °C abgekühlt ist.',
      'Wenn der kalte Block die Temperatur 80 °C erreicht hat.',
      'Wenn der heiße Block seine gesamte thermische Energie abgegeben hat.',
    ],
    why: 'Wärme fließt nur, solange ein Temperaturunterschied besteht. Haben beide Blöcke dieselbe Temperatur erreicht, fließt netto keine Energie mehr.',
    fw: 'Berühren sich zwei Körper verschiedener Temperatur, geht Wärme vom wärmeren zum kälteren Körper über. Ein Zustand, in dem sich nichts mehr ändert, heißt thermisches Gleichgewicht.',
  }),
  (): Task =>
    withFw(
      meterReadTask({
        question:
          'Im Praktikum wird Wasser, das anfangs 18 °C hat, mit einem Tauchsieder erwärmt. Nach einiger Zeit liest die Gruppe die Wassertemperatur am Thermometer ab. Welche Temperatur zeigt es?',
        instrument: 'thermometer',
        mode: 'read',
        min: -10,
        max: 110,
        majorStep: 10,
        minorStep: 2,
        unit: '°C',
        value: 64,
        range: 'Messbereich −10 … 110 °C',
        solution: '64 °C',
        explanation:
          'Zwischen zwei Zahlenmarken (Abstand 10 °C) liegen fünf Teilstriche, ein Teilstrich steht also für 2 °C. Die Flüssigkeitssäule endet zwei Teilstriche hinter der 60: 64 °C. Das Wasser hat sich damit um 46 K erwärmt.',
        dedupeKey: 'k8lb2-w-thermo-lesen-tauchsieder',
      }),
      'Bei einem Thermometer bestimmt man zuerst, wofür ein Teilstrich steht, und zählt dann ab der nächsten Zahlenmarke. Die Temperaturänderung ist die Differenz aus Endtemperatur und Anfangstemperatur und wird in Kelvin angegeben.',
    ),
  (): Task =>
    withFw(
      meterReadTask({
        question:
          'Ein Wasserbad hat die Anfangstemperatur 20 °C. Durch Wärmezufuhr steigt seine Temperatur um 35 K. Stelle das Thermometer auf die Endtemperatur ein.',
        instrument: 'thermometer',
        mode: 'set',
        min: 0,
        max: 100,
        majorStep: 10,
        minorStep: 5,
        unit: '°C',
        value: 55,
        startValue: 20,
        range: 'Messbereich 0 … 100 °C',
        solution: 'Flüssigkeitssäule bei 55 °C',
        explanation:
          'Die Endtemperatur ist die Anfangstemperatur plus die Temperaturänderung: 20 °C + 35 K = 55 °C. Eine Temperaturdifferenz gibt man in Kelvin an, die Temperatur selbst in °C.',
        dedupeKey: 'k8lb2-w-thermo-einstellen-wasserbad',
      }),
      'Temperaturunterschiede werden in Kelvin angegeben, wobei ein Kelvin dieselbe Größe hat wie ein Grad Celsius. Deshalb kann man eine Temperaturänderung einfach zur Anfangstemperatur in °C addieren.',
    ),
)

// ─── ph-k8-lb2-spezwaerme: Spezifische Wärmekapazität ─────────────────────────

const kupferBlockScene: CoordinateScene = {
  xRange: [0, 12],
  yRange: [0, 8],
  snap: 'integer',
  objects: [{ id: 'dt-q-gerade', kind: 'line', x1: 0, y1: 0, x2: 10, y2: 5 }],
}

const spezwaerme: Topic['generate'] = mixedVariants(
  val({
    key: 'k8lb2-c-wasserkocher-q',
    q: 'In einem Wasserkocher werden 1,5 kg Wasser von 20 °C auf 100 °C erhitzt. Die spezifische Wärmekapazität von Wasser beträgt 4,19 kJ/(kg·K). Welche Wärme ist dafür nötig? Gib sie in Kilojoule an; Wärmeverluste bleiben unberücksichtigt.',
    value: 502.8,
    unit: 'kJ',
    kind: 'decimal',
    eps: 0.05,
    why: 'Die Temperaturänderung beträgt 100 °C − 20 °C = 80 K. Damit ist Q = c · m · ΔT = 4,19 kJ/(kg·K) · 1,5 kg · 80 K = 502,8 kJ.',
    fw: 'Die spezifische Wärmekapazität c gibt an, welche Wärme 1 kg eines Stoffes braucht, um sich um 1 K zu erwärmen. Die Wärme zum Erwärmen eines Körpers berechnet man mit Q = c · m · ΔT.',
  }),
  val({
    key: 'k8lb2-c-alublock-q',
    q: 'Ein Aluminiumblock der Masse 2 kg wird von 15 °C auf 65 °C erwärmt (c = 0,90 kJ/(kg·K)). Welche Wärme nimmt er dabei auf? Gib sie in Kilojoule an.',
    value: 90,
    unit: 'kJ',
    kind: 'integer',
    why: 'Die Temperaturänderung beträgt 65 °C − 15 °C = 50 K. Damit ist Q = 0,90 kJ/(kg·K) · 2 kg · 50 K = 90 kJ.',
    fw: 'Bei Festkörpern und Flüssigkeiten steigt die benötigte Wärme proportional zur Masse und zur Temperaturänderung. Der Stoff geht über die spezifische Wärmekapazität c ein, Q = c · m · ΔT.',
  }),
  val({
    key: 'k8lb2-c-topf-masse',
    q: 'Beim Erwärmen einer Portion Wasser in einem Kochtopf werden 83,8 kJ zugeführt, und die Temperatur steigt um 40 K (c = 4,19 kJ/(kg·K)). Wie groß ist die Masse des Wassers? Gib sie in Kilogramm an.',
    value: 0.5,
    unit: 'kg',
    kind: 'decimal',
    eps: 0.005,
    why: 'Aus Q = c · m · ΔT folgt m = Q / (c · ΔT) = 83,8 kJ / (4,19 kJ/(kg·K) · 40 K) = 83,8 / 167,6 kg = 0,5 kg.',
    fw: 'Die Gleichung Q = c · m · ΔT lässt sich nach jeder Größe umstellen. Für die Masse gilt m = Q / (c · ΔT), für die Temperaturänderung ΔT = Q / (c · m).',
  }),
  val({
    key: 'k8lb2-c-kupfer-deltat',
    q: 'Ein Kupferstück der Masse 0,5 kg nimmt die Wärme 9,75 kJ auf (c = 0,39 kJ/(kg·K)). Um wie viel Kelvin steigt seine Temperatur?',
    value: 50,
    unit: 'K',
    kind: 'integer',
    why: 'Aus Q = c · m · ΔT folgt ΔT = Q / (c · m) = 9,75 kJ / (0,39 kJ/(kg·K) · 0,5 kg) = 9,75 / 0,195 K = 50 K.',
    fw: 'Kupfer hat eine kleine spezifische Wärmekapazität und erwärmt sich daher schon bei wenig Wärme stark. Die Temperaturänderung berechnet man aus ΔT = Q / (c · m).',
  }),
  val({
    key: 'k8lb2-c-metall-bestimmen',
    q: 'Ein Metallstück der Masse 0,5 kg wird mit einem elektrischen Heizer erwärmt. Es nimmt die Wärme 18 kJ auf, seine Temperatur steigt dabei von 20 °C auf 100 °C. Berechne die spezifische Wärmekapazität des Metalls in kJ/(kg·K).',
    value: 0.45,
    unit: 'kJ/(kg·K)',
    kind: 'decimal',
    eps: 0.005,
    why: 'Die Temperaturänderung ist 80 K. Aus Q = c · m · ΔT folgt c = Q / (m · ΔT) = 18 kJ / (0,5 kg · 80 K) = 0,45 kJ/(kg·K). Dieser Wert passt zu Eisen bzw. Stahl.',
    fw: 'Die spezifische Wärmekapazität ist eine Stoffeigenschaft und lässt sich aus einem Heizversuch bestimmen. Dazu misst man Wärme, Masse und Temperaturänderung und rechnet c = Q / (m · ΔT).',
  }),
  val({
    key: 'k8lb2-c-bremsscheibe',
    q: 'Eine Bremsscheibe aus Stahl (m = 8 kg, c = 0,45 kJ/(kg·K)) erwärmt sich beim Bremsen von 30 °C auf 180 °C. Wie viel Bewegungsenergie wurde dabei in thermische Energie der Scheibe umgewandelt? Gib sie in Kilojoule an.',
    value: 540,
    unit: 'kJ',
    kind: 'integer',
    why: 'Die Temperaturänderung beträgt 180 °C − 30 °C = 150 K. Die Zunahme der thermischen Energie ist Q = 0,45 kJ/(kg·K) · 8 kg · 150 K = 540 kJ.',
    fw: 'Auch wenn die thermische Energie durch Arbeit statt durch Wärme steigt, rechnet man die Zunahme mit c · m · ΔT. Beim Bremsen wird Bewegungsenergie des Fahrzeugs in thermische Energie von Bremsscheibe und Belägen umgewandelt.',
  }),
  val({
    key: 'k8lb2-c-pufferspeicher-kwh',
    q: 'Ein Heizungs-Pufferspeicher enthält 500 kg Wasser. Es kühlt von 80 °C auf 50 °C ab (c = 4,19 kJ/(kg·K)). Wie viel Energie gibt es dabei ab? Gib sie in Kilowattstunden an, gerundet auf 0,1 kWh (1 kWh = 3600 kJ).',
    value: 17.5,
    unit: 'kWh',
    kind: 'decimal',
    eps: 0.05,
    why: 'Die Temperaturänderung beträgt 30 K. Q = 4,19 kJ/(kg·K) · 500 kg · 30 K = 62 850 kJ. Wegen 1 kWh = 3600 kJ sind das 62 850 / 3600 kWh ≈ 17,5 kWh.',
    fw: 'Gibt ein Körper beim Abkühlen Wärme ab, rechnet man mit dem Betrag der Temperaturänderung genauso wie beim Erwärmen. Wasser speichert wegen seiner großen spezifischen Wärmekapazität viel Energie, deshalb dient es als Wärmespeicher.',
  }),
  mc({
    key: 'k8lb2-c-heizung-wasser',
    q: 'Warum eignet sich Wasser gut als Wärmetransportmittel in einer Zentralheizung?',
    right: 'Es nimmt je Kilogramm und Kelvin besonders viel Wärme auf und gibt sie in den Heizkörpern wieder ab.',
    wrong: [
      'Es hat eine kleine spezifische Wärmekapazität und erwärmt sich daher sehr schnell.',
      'Es leitet Wärme besser als jedes Metall.',
      'Seine Temperatur ändert sich bei Wärmezufuhr nicht.',
    ],
    why: 'Wegen seiner großen spezifischen Wärmekapazität transportiert eine kleine Wassermenge viel Energie vom Kessel zu den Heizkörpern. Dort kühlt das Wasser ab und gibt die Wärme an den Raum weiter.',
    fw: 'Die spezifische Wärmekapazität c eines Stoffes gibt an, welche Wärme 1 kg des Stoffes für 1 K Temperaturänderung braucht oder abgibt. Eine Zentralheizung transportiert Energie mit einer umlaufenden Flüssigkeit vom Kessel zu den Heizkörpern.',
  }),
  mc({
    key: 'k8lb2-c-wasser-oel',
    q: 'Zwei gleiche Töpfe mit 1 kg Wasser (c = 4,19 kJ/(kg·K)) bzw. 1 kg Speiseöl (c ≈ 2 kJ/(kg·K)) stehen auf zwei gleichen Herdplatten und erhalten 5 Minuten lang dieselbe Wärme. Was beobachtet man?',
    right: 'Das Öl erwärmt sich etwa doppelt so stark wie das Wasser.',
    wrong: [
      'Das Wasser erwärmt sich etwa doppelt so stark wie das Öl.',
      'Beide erwärmen sich gleich stark, weil Wärme und Masse gleich sind.',
      'Das Öl erwärmt sich nicht, weil es Wärme schlecht aufnimmt.',
    ],
    why: 'Bei gleicher Masse und gleicher Wärme ist die Temperaturänderung umgekehrt proportional zu c. Da c(Öl) etwa halb so groß ist wie c(Wasser), steigt die Temperatur des Öls etwa doppelt so stark.',
    fw: 'Die Wärme Q, die Masse m, die spezifische Wärmekapazität c und die Temperaturänderung ΔT hängen über Q = c · m · ΔT zusammen. Stellt man die Gleichung nach ΔT um, kann man Stoffe bei gleichen Bedingungen vergleichen.',
  }),
  mc({
    key: 'k8lb2-c-schluss-auf-c',
    q: 'Zwei Körper gleicher Masse erhalten die gleiche Wärme. Körper A erwärmt sich dabei um 30 K, Körper B um 10 K. Was folgt daraus?',
    right: 'Die spezifische Wärmekapazität von A ist kleiner als die von B, nämlich nur ein Drittel davon.',
    wrong: [
      'Die spezifische Wärmekapazität von A ist dreimal so groß wie die von B.',
      'A und B bestehen aus demselben Stoff.',
      'B hat die größere Masse.',
    ],
    why: 'Die Massen sind gleich. Wegen c = Q / (m · ΔT) ist c umgekehrt proportional zu ΔT: A erwärmt sich dreimal so stark, also ist c(A) nur ein Drittel von c(B).',
    fw: 'Aus Q = c · m · ΔT folgt c = Q / (m · ΔT). Aus Messwerten für Wärme, Masse und Temperaturänderung lassen sich daher Stoffe miteinander vergleichen.',
  }),
  srt({
    key: 'k8lb2-c-sort-erwaermung',
    q: 'Je 1 kg dieser Stoffe erhalten jeweils die Wärme 10 kJ. Ordne die Stoffe nach der Temperaturerhöhung. Beginne mit der größten.',
    inOrder: [
      'Blei (c = 0,13 kJ/(kg·K))',
      'Eisen (c = 0,45 kJ/(kg·K))',
      'Aluminium (c = 0,90 kJ/(kg·K))',
      'Eis (c = 2,1 kJ/(kg·K))',
      'Wasser (c = 4,19 kJ/(kg·K))',
    ],
    why: 'Bei gleicher Masse und Wärme ist ΔT = Q / (c · m) umso größer, je kleiner c ist. Rechnerisch ergeben sich etwa 77 K (Blei), 22 K (Eisen), 11 K (Aluminium), 4,8 K (Eis) und 2,4 K (Wasser).',
    fw: 'Die Temperaturänderung berechnet man aus ΔT = Q / (c · m). Für jeden Stoff setzt man seinen eigenen c-Wert ein und vergleicht dann die Ergebnisse.',
  }),
  (): Task => ({
    ...barChartTask({
      question:
        'Je 1 kg Wasser, Eis und Glas erhalten die Wärme 84 kJ, ohne dass ein Stoff dabei seinen Zustand ändert (das Eis startet bei −50 °C). Spezifische Wärmekapazitäten in kJ/(kg·K): Wasser 4,2; Eis 2,1; Glas 0,84. Stelle die Temperaturerhöhung jedes Stoffes im Säulendiagramm dar.',
      categories: ['Wasser', 'Eis', 'Glas'],
      data: [20, 40, 100],
      yMax: 100,
      step: 10,
      yLabel: 'Temperaturerhöhung in K',
      solution: 'Wasser 20 K, Eis 40 K, Glas 100 K',
      explanation:
        'Aus ΔT = Q / (c · m) folgt für Wasser 84 / 4,2 = 20 K, für Eis 84 / 2,1 = 40 K und für Glas 84 / 0,84 = 100 K. Je kleiner c, desto höher der Balken.',
      dedupeKey: 'k8lb2-c-saeulen-deltat',
    }),
    fachwissen: {
      text: 'Die Temperaturerhöhung eines Körpers berechnet man aus ΔT = Q / (c · m). Für jeden Stoff setzt man dabei seinen eigenen c-Wert ein.',
    },
  }),
  (): Task => ({
    ...coordinateDrawTask({
      question:
        'Ein Kupferblock der Masse 5 kg (c ≈ 0,4 kJ/(kg·K)) wird erwärmt. Zeichne in das Diagramm (zugeführte Wärme Q in kJ waagerecht, Temperaturerhöhung ΔT in K senkrecht) die Gerade, die diesen Zusammenhang beschreibt.',
      solutionScene: kupferBlockScene,
      solution: 'Gerade durch den Ursprung und den Punkt (10 | 5)',
      explanation:
        'Aus ΔT = Q / (c · m) folgt ΔT = Q / (0,4 · 5) K = Q / 2 K. Bei Q = 10 kJ ergibt sich ΔT = 5 K. Die Gerade verläuft also durch den Ursprung und den Punkt (10 | 5).',
      allowedTools: ['select', 'line', 'delete'],
      instruction: 'Wähle das Werkzeug „Gerade“ und setze zwei Punkte auf der gesuchten Linie.',
    }),
    dedupeKey: 'k8lb2-c-diagramm-kupferblock',
    fachwissen: {
      text: 'Bei konstanter Masse und konstantem c ist die Temperaturerhöhung proportional zur zugeführten Wärme. Die Steigung der Geraden im ΔT-Q-Diagramm ist 1 / (c · m).',
    },
  }),
  (): Task =>
    withFw(
      meterReadTask({
        question:
          'Ein Becher mit 1 kg Wasser hat die Anfangstemperatur 20 °C und nimmt die Wärme 168 kJ auf (c = 4,2 kJ/(kg·K); Wärmeverluste vernachlässigt). Berechne die Endtemperatur und stelle sie am Thermometer ein.',
        instrument: 'thermometer',
        mode: 'set',
        min: 0,
        max: 100,
        majorStep: 10,
        minorStep: 5,
        unit: '°C',
        value: 60,
        startValue: 20,
        range: 'Messbereich 0 … 100 °C',
        solution: 'Flüssigkeitssäule bei 60 °C',
        explanation:
          'Die Temperaturänderung ist ΔT = Q / (c · m) = 168 kJ / (4,2 kJ/(kg·K) · 1 kg) = 40 K. Die Endtemperatur beträgt 20 °C + 40 K = 60 °C.',
        dedupeKey: 'k8lb2-c-thermo-endtemperatur-wasser',
      }),
      'Erst berechnet man aus Q = c · m · ΔT die Temperaturänderung, dann addiert man sie zur Anfangstemperatur. Das Thermometer zeigt die Endtemperatur an, nicht die Temperaturänderung.',
    ),
  ms({
    key: 'k8lb2-c-multi-aussagen',
    q: 'Welche Aussagen zur spezifischen Wärmekapazität c sind richtig?',
    right: [
      'Ihre Einheit ist J/(kg·K) bzw. kJ/(kg·K).',
      'Sie ist eine Stoffeigenschaft: Kupfer und Eisen haben unterschiedliche Werte.',
      'Wasser hat unter den üblichen Stoffen einen besonders großen Wert.',
    ],
    wrong: [
      'Sie wird größer, wenn man die Masse des Körpers verdoppelt.',
      'Sie gibt die gesamte Wärme an, die ein Körper aufgenommen hat.',
    ],
    why: 'Die spezifische Wärmekapazität bezieht sich auf 1 kg und 1 K und hängt nur vom Stoff ab. Verdoppelt man die Masse, verdoppelt sich die benötigte Wärme Q, aber nicht c.',
    fw: 'Die spezifische Wärmekapazität c ist die Wärme, die 1 kg eines Stoffes für 1 K Temperaturänderung aufnimmt. Die Wärme Q, die ein bestimmter Körper aufnimmt, berechnet man mit Q = c · m · ΔT.',
  }),
)

// ─── ph-k8-lb2-umwandlungswaerme: Schmelz- und Verdampfungswärme ──────────────

const umwandlungswaerme: Topic['generate'] = mixedVariants(
  val({
    key: 'k8lb2-u-eisblock-schmelzen',
    q: 'Ein Eisblock der Masse 0,5 kg hat die Temperatur 0 °C und soll vollständig schmelzen (spezifische Schmelzwärme von Eis: 334 kJ/kg). Welche Wärme ist dafür nötig? Gib sie in Kilojoule an.',
    value: 167,
    unit: 'kJ',
    kind: 'integer',
    why: 'Die Schmelzwärme ist proportional zur Masse: Q = q · m = 334 kJ/kg · 0,5 kg = 167 kJ. Die Temperatur bleibt dabei bei 0 °C.',
    fw: 'Zum Schmelzen braucht ein Körper am Schmelzpunkt zusätzlich Energie, die spezifische Schmelzwärme q_s je Kilogramm. Die Wärme zum vollständigen Schmelzen berechnet man mit Q = q_s · m.',
  }),
  val({
    key: 'k8lb2-u-dampf-herd',
    q: 'Auf einem Herd verdampfen 0,25 kg siedendes Wasser von 100 °C vollständig (spezifische Verdampfungswärme von Wasser: 2260 kJ/kg). Welche Wärme wird dafür benötigt? Gib sie in Kilojoule an.',
    value: 565,
    unit: 'kJ',
    kind: 'integer',
    why: 'Die Verdampfungswärme ist proportional zur Masse: Q = q_v · m = 2260 kJ/kg · 0,25 kg = 565 kJ.',
    fw: 'Zum Verdampfen braucht eine Flüssigkeit bei der Siedetemperatur die spezifische Verdampfungswärme q_v je Kilogramm. Die benötigte Wärme ist Q = q_v · m, und die Temperatur bleibt während des Siedens konstant.',
  }),
  val({
    key: 'k8lb2-u-eiswuerfel-getraenk',
    q: 'Drei Eiswürfel mit zusammen 60 g und der Temperatur 0 °C schmelzen in einem Getränk vollständig (q_s = 334 kJ/kg). Wie viel Wärme entziehen sie dem Getränk allein durch das Schmelzen? Gib sie in Kilojoule an.',
    value: 20.04,
    unit: 'kJ',
    kind: 'decimal',
    eps: 0.05,
    why: 'Die Masse ist 60 g = 0,06 kg. Damit ist Q = q_s · m = 334 kJ/kg · 0,06 kg = 20,04 kJ. Diese Wärme stammt aus dem Getränk, das dadurch abkühlt.',
    fw: 'Die Schmelzwärme muss irgendwo herkommen: Schmilzt Eis in einem Getränk, wird sie der Flüssigkeit entzogen. Das Getränk kühlt dadurch ab, obwohl das Eis selbst bei 0 °C bleibt.',
  }),
  val({
    key: 'k8lb2-u-eis-erwaermen-schmelzen',
    q: 'Ein Eisstück (0,2 kg) hat die Temperatur −10 °C. Es wird zuerst auf 0 °C erwärmt und schmilzt dann vollständig (c(Eis) = 2,1 kJ/(kg·K), q_s = 334 kJ/kg). Wie viel Wärme ist insgesamt nötig? Gib sie in Kilojoule an.',
    value: 71,
    unit: 'kJ',
    kind: 'integer',
    why: 'Erwärmen auf 0 °C: Q₁ = 2,1 kJ/(kg·K) · 0,2 kg · 10 K = 4,2 kJ. Schmelzen: Q₂ = 334 kJ/kg · 0,2 kg = 66,8 kJ. Insgesamt Q = 4,2 kJ + 66,8 kJ = 71 kJ.',
    fw: 'Bei mehreren Vorgängen hintereinander addiert man die einzelnen Wärmemengen. Während der Temperaturänderung gilt Q = c · m · ΔT, am Schmelzpunkt gilt Q = q_s · m.',
  }),
  val({
    key: 'k8lb2-u-schmelzen-zeit',
    q: 'Ein Tauchsieder mit der Leistung 1000 W schmilzt 0,6 kg Eis von 0 °C. Nimm an, dass seine gesamte Energie in das Eis gelangt (q_s = 334 kJ/kg). Wie viele Sekunden dauert das, gerundet auf ganze Sekunden?',
    value: 200,
    unit: 's',
    kind: 'integer',
    why: 'Das Eis braucht Q = 334 kJ/kg · 0,6 kg = 200,4 kJ. Bei 1000 W (= 1 kJ/s) ergibt sich t = Q / P = 200,4 kJ / (1 kJ/s) = 200,4 s, also etwa 200 s.',
    fw: 'Die Zeit zum Zuführen einer bestimmten Wärme erhält man aus der Leistung: t = Q / P. Eine Leistung von 1000 W entspricht 1 kJ pro Sekunde.',
  }),
  val({
    key: 'k8lb2-u-gemuese-daempfen',
    q: 'Beim Dämpfen kondensieren 80 g Wasserdampf von 100 °C an kaltem Gemüse zu Wasser von 100 °C (q_v = 2260 kJ/kg). Welche Wärme gibt der Dampf dabei ab? Gib sie in Kilojoule an.',
    value: 180.8,
    unit: 'kJ',
    kind: 'decimal',
    eps: 0.05,
    why: 'Die Masse ist 80 g = 0,08 kg. Beim Kondensieren wird dieselbe Wärme frei, die beim Verdampfen nötig war: Q = 2260 kJ/kg · 0,08 kg = 180,8 kJ.',
    fw: 'Beim Kondensieren gibt ein Stoff die Verdampfungswärme wieder ab, die er beim Verdampfen aufgenommen hat. Deshalb erwärmt kondensierender Dampf kalte Gegenstände sehr effektiv.',
  }),
  val({
    key: 'k8lb2-u-schmelzwaerme-bestimmen',
    q: 'Ein Tauchsieder mit 150 W schmilzt 0,10 kg Eis von 0 °C in 223 s vollständig; die gesamte Energie gelangt in das Eis. Berechne die spezifische Schmelzwärme in kJ/kg.',
    value: 334.5,
    unit: 'kJ/kg',
    kind: 'decimal',
    eps: 1,
    why: 'Die zugeführte Wärme ist Q = P · t = 150 W · 223 s = 33 450 J = 33,45 kJ. Damit ist q_s = Q / m = 33,45 kJ / 0,10 kg = 334,5 kJ/kg.',
    fw: 'Die spezifische Schmelzwärme erhält man, indem man die zum Schmelzen nötige Wärme durch die Masse teilt: q_s = Q / m. Bei elektrischer Heizung ist die Wärme das Produkt aus Leistung und Zeit.',
  }),
  mc({
    key: 'k8lb2-u-temperatur-konstant',
    q: 'Ein Eis-Wasser-Gemisch wird auf einer Herdplatte gleichmäßig erwärmt. Solange noch Eis vorhanden ist, bleibt die Temperatur bei 0 °C, obwohl ständig Wärme zugeführt wird. Wohin geht die Energie?',
    right: 'Sie wird gebraucht, um die Bindungen zwischen den Teilchen im Eis zu lösen (Schmelzwärme).',
    wrong: [
      'Sie geht sofort wieder als Wärme an die Umgebung verloren, ohne im Eis zu wirken.',
      'Sie lässt die Teilchen schneller werden, aber das Thermometer zeigt es verzögert an.',
      'Sie wird in Kälte umgewandelt, die das Eis auf 0 °C hält.',
    ],
    why: 'Die zugeführte Energie löst beim Schmelzen die Bindungen zwischen den Teilchen, ohne ihre mittlere Bewegungsenergie zu ändern. Erst wenn alles Eis geschmolzen ist, steigt die Temperatur weiter.',
    fw: 'Die Temperatur eines Körpers gibt die mittlere Bewegungsenergie seiner Teilchen an. Ein Thermometer zeigt daher nur eine Änderung dieser Bewegungsenergie an, nicht jede Energiezufuhr.',
  }),
  mc({
    key: 'k8lb2-u-verbruehung-dampf',
    q: 'Warum verursacht Wasserdampf von 100 °C schlimmere Verbrühungen als kochendes Wasser derselben Masse und Temperatur?',
    right: 'Beim Kondensieren auf der Haut gibt der Dampf zusätzlich die große Verdampfungswärme ab.',
    wrong: [
      'Dampf hat eine höhere Temperatur als kochendes Wasser.',
      'Dampf hat bei gleicher Masse eine größere spezifische Wärmekapazität.',
      'Dampf ist leichter und dringt dadurch tiefer in die Haut ein.',
    ],
    why: 'Der Dampf gibt beim Kondensieren je Kilogramm etwa 2260 kJ ab, bevor er sich überhaupt abkühlt. Kochendes Wasser derselben Masse gibt beim Abkühlen auf Körpertemperatur nur etwa 260 kJ ab.',
    fw: 'Die Wärme, die ein Körper beim Abkühlen abgibt, berechnet man mit Q = c · m · ΔT. Für Wasser nimmt man dabei c = 4,19 kJ/(kg·K).',
  }),
  mc({
    key: 'k8lb2-u-schwitzen',
    q: 'Beim Sport schwitzt man, und der Körper kühlt sich dadurch ab, auch wenn die Luft warm ist. Warum?',
    right: 'Der Schweiß verdunstet und braucht dazu Verdampfungswärme, die er der Haut entzieht.',
    wrong: [
      'Der Schweiß ist kälter als die Haut und kühlt sie durch Berührung.',
      'Beim Verdunsten gibt der Schweiß Wärme an die Haut ab.',
      'Der Schweiß verhindert, dass Wärme die Hautoberfläche erreicht.',
    ],
    why: 'Verdunstet Schweiß, nimmt er die dafür nötige Energie aus der Haut auf. Der Körper verliert dadurch Wärme, auch wenn die Umgebung nicht kühler ist.',
    fw: 'Flüssigkeiten können auch unterhalb der Siedetemperatur an der Oberfläche in den gasförmigen Zustand übergehen; man nennt das Verdunsten. Schweiß besteht überwiegend aus Wasser und hat zunächst Körpertemperatur.',
  }),
  mc({
    key: 'k8lb2-u-eis-oder-wasser',
    q: 'Zwei Gläser enthalten gleich viel warme Limonade. In das eine kommen 50 g Eis (0 °C), in das andere 50 g Wasser (0 °C). In welchem Glas wird die Limonade stärker abgekühlt?',
    right: 'Im Glas mit Eis, weil das Eis zusätzlich zum Erwärmen noch Schmelzwärme aufnimmt.',
    wrong: [
      'Im Glas mit Wasser, weil sich Wasser besser mit der Limonade mischt.',
      'In beiden gleich stark, weil beide 0 °C haben.',
      'Im Glas mit Wasser, weil Wasser mehr Wärme aufnehmen kann als Eis.',
    ],
    why: 'Das Eis muss erst schmelzen und nimmt dafür 0,05 kg · 334 kJ/kg ≈ 16,7 kJ auf. Das Wasser von 0 °C nimmt dagegen nur durch seine eigene Erwärmung Wärme auf.',
    fw: 'Eis von 0 °C und Wasser von 0 °C haben dieselbe Temperatur, aber nicht dieselbe thermische Energie. Die Schmelzwärme berechnet man mit Q = q_s · m, mit q_s = 334 kJ/kg für Eis.',
  }),
  pm({
    key: 'k8lb2-u-paare-vorgang-energie',
    q: 'Ordne jedem Vorgang bei der Umwandlung des Aggregatzustands die zutreffende Energieaussage zu.',
    pairs: [
      ['Schmelzen', 'Der Stoff nimmt Schmelzwärme auf.'],
      ['Erstarren', 'Der Stoff gibt Erstarrungswärme ab.'],
      ['Verdampfen', 'Der Stoff nimmt Verdampfungswärme auf.'],
      ['Kondensieren', 'Der Stoff gibt Kondensationswärme ab.'],
    ],
    why: 'Bei Übergängen zu weniger geordneten Zuständen (Schmelzen, Verdampfen) muss Energie zugeführt werden. Bei den Umkehrungen (Erstarren, Kondensieren) wird dieselbe Energie wieder frei.',
    fw: 'Beim Wechsel des Aggregatzustands tauscht ein Stoff bei gleichbleibender Temperatur Energie mit seiner Umgebung aus. Hin- und Rückumwandlung, etwa Schmelzen und Erstarren, betreffen je Kilogramm denselben Energiebetrag.',
  }),
  srt({
    key: 'k8lb2-u-sort-erwaermungskurve',
    q: 'Ein Stück Eis von −20 °C wird gleichmäßig erhitzt, bis Wasserdampf entsteht. Ordne die Abschnitte in der Reihenfolge, in der sie nacheinander ablaufen.',
    inOrder: [
      'Eis wird von −20 °C auf 0 °C erwärmt.',
      'Eis schmilzt bei 0 °C (Temperatur konstant).',
      'Wasser wird von 0 °C auf 100 °C erwärmt.',
      'Wasser verdampft bei 100 °C (Temperatur konstant).',
      'Wasserdampf wird über 100 °C erwärmt.',
    ],
    why: 'Zuerst steigt die Temperatur des Eises, dann bleibt sie beim Schmelzen konstant. Danach steigt sie wieder, bis das Wasser siedet, und bleibt beim Verdampfen erneut konstant, bevor der Dampf heißer wird.',
    fw: 'Eine Erwärmungskurve zeigt die Temperatur eines Stoffes über der zugeführten Wärme. Schmelztemperatur und Siedetemperatur sind für jeden reinen Stoff charakteristische Werte.',
  }),
  ms({
    key: 'k8lb2-u-multi-aussagen',
    q: 'Welche Aussagen zu Schmelz- und Verdampfungswärme sind richtig?',
    right: [
      'Beim Erstarren gibt ein Körper dieselbe Wärme ab, die er beim Schmelzen aufgenommen hat.',
      'Um 1 kg Wasser zu verdampfen, braucht man deutlich mehr Wärme als zum Schmelzen von 1 kg Eis.',
      'Die benötigte Wärme ist proportional zur Masse, Q = q · m.',
    ],
    wrong: [
      'Während des Schmelzens steigt die Temperatur des Eises gleichmäßig weiter an.',
      'Die spezifische Schmelzwärme wird in J/(kg·K) angegeben.',
    ],
    why: 'Die Umwandlungswärme je Kilogramm hat die Einheit J/kg, da keine Temperaturänderung vorkommt. Für Wasser ist q_v mit etwa 2260 kJ/kg ungefähr siebenmal so groß wie q_s mit 334 kJ/kg.',
    fw: 'Spezifische Umwandlungswärmen geben die Energie je Kilogramm an, die für den Wechsel des Aggregatzustands nötig ist. Für Wasser nennt man q_s = 334 kJ/kg und q_v = 2260 kJ/kg.',
  }),
  (): Task =>
    withFw(
      meterReadTask({
        question:
          'In einem Becherglas mit zerstoßenem Eis und etwas Wasser steckt ein Thermometer. Das Gemisch wird gerührt und von außen langsam erwärmt; es ist noch Eis vorhanden. Lies die Temperatur ab.',
        instrument: 'thermometer',
        mode: 'read',
        min: -10,
        max: 30,
        majorStep: 5,
        minorStep: 1,
        unit: '°C',
        value: 0,
        range: 'Messbereich −10 … 30 °C',
        solution: '0 °C',
        explanation:
          'Solange Eis und Wasser nebeneinander vorliegen, zeigt das Thermometer die Schmelztemperatur 0 °C an. Die zugeführte Wärme wird zum Schmelzen gebraucht und erhöht die Temperatur nicht.',
        dedupeKey: 'k8lb2-u-thermo-lesen-eiswasser',
      }),
      'Während ein reiner Stoff schmilzt, bleibt seine Temperatur am Schmelzpunkt konstant. Erst wenn alles Eis geschmolzen ist, erwärmt sich das Wasser weiter.',
    ),
  (): Task =>
    withFw(
      meterReadTask({
        question:
          'Wasser siedet in einem offenen Topf bei normalem Luftdruck auf Meereshöhe. Stelle am Thermometer die Temperatur ein, die das Wasser während des Siedens beibehält.',
        instrument: 'thermometer',
        mode: 'set',
        min: 0,
        max: 120,
        majorStep: 20,
        minorStep: 5,
        unit: '°C',
        value: 100,
        startValue: 20,
        range: 'Messbereich 0 … 120 °C',
        solution: 'Flüssigkeitssäule bei 100 °C',
        explanation:
          'Bei Normaldruck siedet Wasser bei 100 °C. Die weiter zugeführte Wärme dient als Verdampfungswärme und erhöht die Temperatur des siedenden Wassers nicht.',
        dedupeKey: 'k8lb2-u-thermo-einstellen-sieden',
      }),
      'Die Siedetemperatur hängt vom Luftdruck ab. Solange noch Flüssigkeit vorhanden ist, bleibt die Temperatur am Siedepunkt konstant.',
    ),
)

// ─── ph-k8-lb2-leitung: Wärmeleitung, Wärmeströmung, Wärmestrahlung ───────────

const leitung: Topic['generate'] = mixedVariants(
  pm({
    key: 'k8lb2-l-paare-uebertragung-a',
    q: 'Ordne jedem Vorgang die Art der Wärmeübertragung zu, die dabei im Wesentlichen wirkt.',
    pairs: [
      ['Der Griff eines Metalllöffels in heißer Suppe wird warm.', 'Wärmeleitung'],
      ['Über einem Heizkörper steigt warme Luft auf.', 'Wärmeströmung'],
      ['Man spürt die Wärme eines Lagerfeuers im Gesicht, obwohl der Wind die Luft vom Feuer wegbläst.', 'Wärmestrahlung'],
    ],
    why: 'Beim Löffel wandert die Energie von Teilchen zu Teilchen, ohne dass Stoff transportiert wird. Über dem Heizkörper wird die erwärmte Luft selbst bewegt. Beim Lagerfeuer kommt die Wärme trotz der Windrichtung an, also als Strahlung.',
    fw: 'Wärme wird auf drei Arten übertragen: durch Leitung in ruhender Materie, durch Strömung mit bewegter Materie und durch Strahlung ohne Materie. Oft treten mehrere Arten gleichzeitig auf, man achtet auf die jeweils dominierende.',
  }),
  pm({
    key: 'k8lb2-l-paare-uebertragung-b',
    q: 'Ordne jedem Beispiel die dominierende Art der Wärmeübertragung zu.',
    pairs: [
      ['Ein Heizstab erwärmt ein Wasserbad; warmes Wasser steigt auf, kaltes sinkt ab.', 'Wärmeströmung'],
      ['Ein Topfboden wird durch die Herdplatte erwärmt, auf der er direkt aufliegt.', 'Wärmeleitung'],
      ['Die Sonne erwärmt einen Satelliten im luftleeren Weltraum.', 'Wärmestrahlung'],
    ],
    why: 'Im Wasserbad entsteht eine Strömung, weil warmes Wasser leichter ist. Zwischen Herdplatte und Topfboden geben sich die Teilchen im direkten Kontakt Energie weiter. Im Weltraum gibt es keinen Stoff, daher kommt nur Strahlung in Frage.',
    fw: 'Bei jedem Vorgang fragt man, ob Stoff beteiligt ist und ob sich dieser bewegt. Oft wirken mehrere Übertragungsarten gleichzeitig, man bestimmt die dominierende.',
  }),
  mc({
    key: 'k8lb2-l-metall-kalt',
    q: 'Ein Metallgeländer und eine Holzbank stehen im Schatten bei 10 °C. Das Metall fühlt sich deutlich kälter an. Wie lässt sich das erklären?',
    right: 'Metall leitet Wärme viel besser und entzieht der Hand daher schneller Energie.',
    wrong: [
      'Das Metall hat eine niedrigere Temperatur als das Holz.',
      'Holz erzeugt selbst Wärme.',
      'Metall strahlt mehr Kälte ab.',
    ],
    why: 'Beide Gegenstände haben dieselbe Temperatur. Das Metall führt die Wärme von der Hand schneller ab, deshalb sinkt die Hauttemperatur an der Berührungsstelle stärker und das Metall wirkt kälter.',
    fw: 'Die Haut kann Temperaturen nicht direkt messen. Sie meldet, wie schnell sich ihre eigene Temperatur bei der Berührung ändert.',
  }),
  mc({
    key: 'k8lb2-l-leitung-teilchen',
    q: 'Wie wird Wärme in einem Festkörper durch Wärmeleitung weitergegeben?',
    right: 'Schwingende Teilchen geben ihre Bewegungsenergie an die Nachbarteilchen weiter; die Teilchen selbst bleiben an ihrem Platz.',
    wrong: [
      'Die heißen Teilchen wandern durch den Körper zur kalten Seite.',
      'Ein Wärmestoff fließt durch die Hohlräume zwischen den Teilchen.',
      'Die Teilchen schmelzen nacheinander und geben dabei Energie ab.',
    ],
    why: 'Am heißen Ende schwingen die Teilchen stärker. Sie stoßen ihre Nachbarn an und geben so Energie weiter, wobei kein Stoff transportiert wird.',
    fw: 'Die Teilchen eines Festkörpers schwingen um feste Plätze, und diese Schwingung ist umso heftiger, je höher die Temperatur ist. Nachbarteilchen wirken über Kräfte aufeinander.',
  }),
  mc({
    key: 'k8lb2-l-luft-steigt-auf',
    q: 'Warum steigt die Luft über einem Heizkörper auf?',
    right: 'Erwärmte Luft dehnt sich aus, hat eine kleinere Dichte als die kältere Umgebung und steigt deshalb auf.',
    wrong: [
      'Die Teilchen der warmen Luft sind leichter als die Teilchen der kalten Luft.',
      'Der Heizkörper bläst die Luft aktiv nach oben.',
      'Warme Luft enthält weniger Wasser und ist deshalb leichter.',
    ],
    why: 'Die Luftteilchen bleiben dieselben, sie haben bei höherer Temperatur nur mehr Abstand. Die Luft ist daher je Kubikmeter leichter und wird von der schwereren, kälteren Luft nach oben gedrückt.',
    fw: 'Die Dichte ρ eines Stoffes ist der Quotient aus Masse und Volumen. Ein Körper, dessen Dichte kleiner ist als die der Umgebung, wird von der Umgebung nach oben gedrückt.',
  }),
  mc({
    key: 'k8lb2-l-reagenzglas-oben',
    q: 'Ein mit Wasser gefülltes Reagenzglas hält am Boden ein beschwertes Eisstück. Das Wasser wird oben bis zum Sieden erhitzt; das Eis unten schmilzt dabei kaum. Was zeigt der Versuch?',
    right: 'Wasser leitet Wärme schlecht, und das erwärmte Wasser bleibt oben, weil es leichter ist; es entsteht keine Strömung nach unten.',
    wrong: [
      'Wasser leitet Wärme sehr gut, aber Eis ist ein Wärmeisolator.',
      'Wärme kann nicht nach unten fließen, weil Wärme immer nach oben steigt.',
      'Das Eis nimmt keine Wärme auf, weil es bei 0 °C schon zu kalt ist.',
    ],
    why: 'Oben erwärmtes Wasser ist leichter und bleibt an der Oberfläche, deshalb kommt keine Strömung zustande. Die geringe Wärmeleitung des Wassers reicht nicht, um das Eis schnell zu schmelzen.',
    fw: 'Wasser dehnt sich beim Erwärmen aus, seine Dichte nimmt dabei ab. Wärme kann durch Leitung, Strömung und Strahlung übertragen werden.',
  }),
  ms({
    key: 'k8lb2-l-multi-strahlung',
    q: 'Welche Aussagen zur Wärmestrahlung sind richtig?',
    right: [
      'Jeder Körper sendet Wärmestrahlung aus, bei höherer Temperatur mehr.',
      'Dunkle, matte Flächen nehmen Wärmestrahlung besser auf als helle, glänzende.',
      'Wärmestrahlung braucht keinen Stoff, der sie weiterleitet.',
    ],
    wrong: [
      'Nur sehr heiße Körper wie die Sonne senden Wärmestrahlung aus.',
      'Glänzende Metallflächen nehmen Wärmestrahlung besonders gut auf.',
    ],
    why: 'Auch ein Mensch oder ein Eisblock strahlt Wärme ab, nur in unterschiedlicher Stärke. Glänzende Flächen reflektieren einen großen Teil der auftreffenden Strahlung und nehmen deshalb wenig auf.',
    fw: 'Wärmestrahlung ist unsichtbare Infrarotstrahlung. Trifft Strahlung auf einen Körper, wird ein Teil reflektiert und der Rest aufgenommen.',
  }),
  mc({
    key: 'k8lb2-l-dosen-lampe',
    q: 'Zwei gleiche Dosen mit je 200 mL Wasser von 20 °C stehen im gleichen Abstand vor einer Wärmelampe. Die eine Dose ist matt schwarz, die andere glänzend silbern. Nach 10 Minuten ist das Wasser in der schwarzen Dose deutlich wärmer. Warum?',
    right: 'Die schwarze Fläche nimmt einen größeren Teil der Strahlung auf, die silberne reflektiert viel davon.',
    wrong: [
      'Die schwarze Dose erzeugt selbst Wärme.',
      'Die silberne Dose leitet die Wärme besser an die Luft ab, ohne dass etwas aufgenommen wurde.',
      'Schwarze Farbe ist grundsätzlich wärmer als silberne Farbe.',
    ],
    why: 'Beide Dosen werden gleich stark bestrahlt. Entscheidend ist, wie viel davon die Oberfläche aufnimmt: Matt-schwarz nimmt viel auf, glänzend-silbern wirft einen großen Teil zurück.',
    fw: 'Trifft Strahlung auf eine Oberfläche, wird ein Teil reflektiert und ein Teil aufgenommen. Nur der aufgenommene Teil erhöht die thermische Energie des Körpers.',
  }),
  srt({
    key: 'k8lb2-l-sort-waermeleiter',
    q: 'Ordne die Materialien nach ihrer Wärmeleitung. Beginne mit dem besten Wärmeleiter.',
    inOrder: ['Kupfer', 'Stahl', 'Glas', 'Holz', 'Styropor'],
    why: 'Metalle leiten Wärme am besten, Kupfer noch besser als Stahl. Glas leitet deutlich schlechter, Holz noch schlechter, und Styropor besteht überwiegend aus eingeschlossener Luft und leitet am schlechtesten.',
    fw: 'Stoffe leiten Wärme unterschiedlich gut, die Unterschiede betragen mehrere Größenordnungen. Luft ist ein sehr schlechter Wärmeleiter.',
  }),
  val({
    key: 'k8lb2-l-fenster-nacht',
    q: 'Durch ein einfach verglastes Fenster gehen bei Frost 90 W Wärmeleistung verloren. Wie viel Wärme entweicht in einer Winternacht von 10 Stunden? Gib sie in Kilojoule an.',
    value: 3240,
    unit: 'kJ',
    kind: 'integer',
    why: 'Die Zeit ist 10 h = 36 000 s. Damit ist Q = P · t = 90 W · 36 000 s = 3 240 000 J = 3240 kJ.',
    fw: 'Die in einer Zeit t durch ein Bauteil strömende Wärme ist das Produkt aus Wärmeleistung und Zeit, Q = P · t. Die Wärme gelangt dabei vor allem durch Wärmeleitung in der Scheibe und durch die Luftströmung an ihren Oberflächen nach außen.',
  }),
  mc({
    key: 'k8lb2-l-waermebildkamera',
    q: 'Eine Wärmebildkamera zeigt eine Hausfassade: Fenster und schlecht gedämmte Stellen erscheinen heller als die übrige Wand. Was misst die Kamera?',
    right: 'die Infrarotstrahlung, die jede Oberfläche entsprechend ihrer Temperatur aussendet',
    wrong: [
      'die Wärmeleitung durch die Wand an der Kamera vorbei',
      'die Luftströmung vor der Fassade',
      'das sichtbare Licht, das die Fassade reflektiert',
    ],
    why: 'Je wärmer eine Oberfläche ist, desto mehr Infrarotstrahlung sendet sie aus. Die Kamera wandelt diese Strahlung in ein Farbbild um, helle Stellen sind wärmer.',
    fw: 'Das Auge sieht nur sichtbares Licht. Für andere Strahlungsarten braucht man Sensoren, die ihre Messwerte in ein sichtbares Bild umsetzen.',
  }),
  ms({
    key: 'k8lb2-l-multi-stroemung',
    q: 'Bei welchen Vorgängen spielt die Wärmeströmung (Konvektion) die wesentliche Rolle?',
    right: [
      'Im Wasserkocher erwärmt sich das ganze Wasser, obwohl nur der Boden heizt.',
      'Über einer brennenden Kerze steigt warme Luft auf.',
      'Im Kühlschrank sinkt die am Kühlfach abgekühlte Luft nach unten.',
    ],
    wrong: [
      'Ein Eisenstab, dessen eines Ende im Feuer liegt, wird am anderen Ende warm.',
      'Ein Kieselstein erwärmt sich in der Sonne.',
      'Die Spitze eines Lötkolbens gibt Wärme an die Lötstelle ab.',
    ],
    why: 'Strömung setzt voraus, dass sich Teilchen frei verschieben können, wie in Flüssigkeiten und Gasen. Im Eisenstab und in der Lötspitze wird Wärme dagegen durch Leitung weitergegeben, beim Kieselstein kommt die Energie durch Strahlung an.',
    fw: 'Bei der Wärmeströmung wird Energie mit bewegtem Stoff transportiert. Dabei steigt wärmeres Material auf und kälteres sinkt ab, wodurch sich ein Kreislauf ergibt.',
  }),
  pm({
    key: 'k8lb2-l-paare-materialwahl',
    q: 'Ordne jedem Gegenstand die Materialeigenschaft zu, die für ihn sinnvoll ist.',
    pairs: [
      ['Boden eines Kochtopfs', 'Kupfer oder Aluminium: leitet Wärme schnell in die Speise'],
      ['Griff einer Pfanne', 'Kunststoff oder Holz: leitet Wärme schlecht, bleibt greifbar'],
      ['Kühlrippen auf einem Computerprozessor', 'Aluminium: führt die Abwärme schnell an die Luft'],
      ['Ofenhandschuh', 'Textilgewebe mit Lufteinschlüssen: schützt die Hand vor der Hitze'],
    ],
    why: 'Wo Wärme schnell weitergegeben werden soll (Topfboden, Kühlrippen), nimmt man Metalle. Wo die Hand geschützt werden soll (Griff, Handschuh), nimmt man schlechte Wärmeleiter.',
    fw: 'Stoffe leiten Wärme unterschiedlich gut. Bei der Auswahl eines Materials fragt man, ob die Wärme rasch weitergeleitet oder zurückgehalten werden soll.',
  }),
  (): Task =>
    withFw(
      meterReadTask({
        question:
          'Zwei Dosen mit je 200 mL Wasser von 22 °C werden 10 Minuten lang von einer Wärmelampe bestrahlt. Die glänzend silberne Dose ist dabei kaum wärmer geworden. Lies ihre Wassertemperatur am Thermometer ab.',
        instrument: 'thermometer',
        mode: 'read',
        min: 0,
        max: 50,
        majorStep: 10,
        minorStep: 1,
        unit: '°C',
        value: 26,
        range: 'Messbereich 0 … 50 °C',
        solution: '26 °C',
        explanation:
          'Der Teilstrich-Abstand beträgt 1 °C; die Säule endet sechs Teilstriche hinter der 20, also bei 26 °C. Das Wasser hat sich um 4 K erwärmt, die silberne Fläche hat den größten Teil der Strahlung reflektiert.',
        dedupeKey: 'k8lb2-l-thermo-lesen-silberdose',
      }),
      'Glänzende Oberflächen reflektieren einen großen Teil der Wärmestrahlung und erwärmen sich dadurch nur wenig. Zum Ablesen bestimmt man zuerst, wofür ein Teilstrich steht.',
    ),
  (): Task =>
    withFw(
      meterReadTask({
        question:
          'Die schwarze Dose mit 200 mL Wasser von 22 °C wird 10 Minuten lang bestrahlt; ihre Wassertemperatur steigt dabei um 11 K. Stelle die Wassertemperatur nach der Bestrahlung am Thermometer ein.',
        instrument: 'thermometer',
        mode: 'set',
        min: 0,
        max: 50,
        majorStep: 10,
        minorStep: 1,
        unit: '°C',
        value: 33,
        startValue: 22,
        range: 'Messbereich 0 … 50 °C',
        solution: 'Flüssigkeitssäule bei 33 °C',
        explanation:
          'Die Endtemperatur ist 22 °C + 11 K = 33 °C. Die schwarze Dose hat damit mehr Strahlung aufgenommen als die silberne Dose, deren Wasser sich nur um 4 K erwärmte.',
        dedupeKey: 'k8lb2-l-thermo-einstellen-schwarzdose',
      }),
      'Eine dunkle matte Fläche nimmt viel Strahlungsenergie auf und erwärmt sich dadurch stark. Die Temperaturänderung addiert man zur Anfangstemperatur, um die Endtemperatur zu erhalten.',
    ),
)

// ─── ph-k8-lb2-mischen: Mischungstemperatur ───────────────────────────────────

const mischen: Topic['generate'] = mixedVariants(
  val({
    key: 'k8lb2-m-wasser-wasser-44',
    q: 'In einem gut isolierten Gefäß werden 200 g Wasser von 80 °C mit 300 g Wasser von 20 °C gemischt. Welche Mischungstemperatur stellt sich ein? Gib sie in °C an; Wärmeverluste bleiben unberücksichtigt.',
    value: 44,
    unit: '°C',
    kind: 'integer',
    why: 'Die abgegebene Wärme gleicht der aufgenommenen: 0,2 kg · c · (80 °C − T) = 0,3 kg · c · (T − 20 °C). Das c kürzt sich: 16 − 0,2 T = 0,3 T − 6, also 22 = 0,5 T und T = 44 °C.',
    fw: 'Beim Mischen gibt der wärmere Anteil so viel Wärme ab, wie der kältere aufnimmt, Q_ab = Q_auf. Bei demselben Stoff kürzt sich c, und die Mischungstemperatur ist der nach Massen gewichtete Mittelwert der Anfangstemperaturen.',
  }),
  val({
    key: 'k8lb2-m-badewanne',
    q: 'In eine Badewanne laufen 70 kg Wasser von 60 °C und 80 kg Wasser von 15 °C. Welche Temperatur hat das Badewasser, wenn man Wärmeverluste vernachlässigt? Gib sie in °C an.',
    value: 36,
    unit: '°C',
    kind: 'integer',
    why: 'Es gilt T = (70 · 60 + 80 · 15) / (70 + 80) °C = (4200 + 1200) / 150 °C = 5400 / 150 °C = 36 °C.',
    fw: 'Für zwei Wassermengen mit den Massen m₁ und m₂ und den Temperaturen T₁ und T₂ gilt T = (m₁ · T₁ + m₂ · T₂) / (m₁ + m₂). Die Mischungstemperatur liegt immer zwischen den beiden Anfangstemperaturen.',
  }),
  val({
    key: 'k8lb2-m-kaltwasser-menge',
    q: 'Zu 0,3 kg Wasser von 90 °C soll kaltes Wasser von 10 °C gegeben werden, damit eine Mischungstemperatur von 40 °C entsteht. Wie viel kaltes Wasser ist nötig? Gib die Masse in Kilogramm an.',
    value: 0.5,
    unit: 'kg',
    kind: 'decimal',
    eps: 0.005,
    why: 'Das warme Wasser kühlt um 50 K ab und gibt 0,3 kg · c · 50 K ab. Das kalte Wasser erwärmt sich um 30 K und nimmt m · c · 30 K auf. Gleichsetzen ergibt m = 0,3 kg · 50 / 30 = 0,5 kg.',
    fw: 'Aus Q_ab = Q_auf folgt für gleiche Stoffe m₁ · (T₁ − T) = m₂ · (T − T₂). Löst man nach der gesuchten Masse auf, erhält man das Verhältnis der Temperaturdifferenzen als Faktor.',
  }),
  val({
    key: 'k8lb2-m-alu-wasser-tm',
    q: 'Ein Aluminiumstück (0,5 kg, 100 °C, c = 0,90 kJ/(kg·K)) wird in 0,75 kg Wasser von 20 °C getaucht (c = 4,2 kJ/(kg·K)). Welche Mischungstemperatur stellt sich ein? Gib sie in °C an; Wärmeverluste bleiben unberücksichtigt.',
    value: 30,
    unit: '°C',
    kind: 'integer',
    why: 'Es gilt T = (c₁ m₁ T₁ + c₂ m₂ T₂) / (c₁ m₁ + c₂ m₂) = (0,45 · 100 + 3,15 · 20) / (0,45 + 3,15) °C = (45 + 63) / 3,6 °C = 30 °C.',
    fw: 'Bei verschiedenen Stoffen muss man die Wärmekapazitäten berücksichtigen: c₁ m₁ (T₁ − T) = c₂ m₂ (T − T₂). Der Stoff mit dem größeren Produkt c · m bestimmt die Mischungstemperatur stärker.',
  }),
  val({
    key: 'k8lb2-m-unbekannte-anfangstemperatur',
    q: 'Beim Mischen von 0,4 kg Wasser unbekannter Temperatur mit 0,2 kg Wasser von 15 °C stellt sich im isolierten Gefäß die Mischungstemperatur 45 °C ein. Welche Temperatur hatte das erste Wasser? Gib sie in °C an.',
    value: 60,
    unit: '°C',
    kind: 'integer',
    why: 'Das kältere Wasser erwärmt sich um 30 K. Gleiche Wärme, doppelte Masse: Das erste Wasser kühlt nur um 15 K ab. Aus 0,4 · (T − 45) = 0,2 · 30 folgt T − 45 = 15, also T = 60 °C.',
    fw: 'Die Gleichung Q_ab = Q_auf lässt sich nach jeder unbekannten Größe auflösen, also auch nach einer Anfangstemperatur. Bei gleichem Stoff kürzt sich c, und es gilt m₁ · (T₁ − T) = m₂ · (T − T₂).',
  }),
  val({
    key: 'k8lb2-m-dusche-mischwasser',
    q: 'Eine Mischbatterie liefert aus warmem Wasser (55 °C) und kaltem Wasser (15 °C) insgesamt 10 L Duschwasser mit 39 °C. Wie viele Liter davon kommen aus dem warmen Wasser?',
    value: 6,
    unit: 'L',
    kind: 'integer',
    why: 'Mit x Litern warmem Wasser gilt x · 55 + (10 − x) · 15 = 10 · 39. Das ergibt 40 x + 150 = 390, also x = 6. Es fließen 6 L warmes und 4 L kaltes Wasser.',
    fw: 'Die Temperatur einer Wassermischung lässt sich über die Mengenanteile steuern. Je größer der Anteil des warmen Wassers, desto näher liegt die Mischungstemperatur an dessen Temperatur.',
  }),
  pm({
    key: 'k8lb2-m-paare-mischungen',
    q: 'Wasser wird im isolierten Gefäß gemischt. Ordne jeder Mischung ihre Mischungstemperatur zu.',
    pairs: [
      ['1 kg Wasser von 70 °C und 1 kg Wasser von 30 °C', '50 °C'],
      ['2 kg Wasser von 80 °C und 1 kg Wasser von 20 °C', '60 °C'],
      ['1 kg Wasser von 90 °C und 3 kg Wasser von 10 °C', '30 °C'],
      ['3 kg Wasser von 50 °C und 1 kg Wasser von 10 °C', '40 °C'],
    ],
    why: 'Mit T = (m₁ · T₁ + m₂ · T₂) / (m₁ + m₂) ergibt sich (70 + 30) / 2 = 50 °C, (160 + 20) / 3 = 60 °C, (90 + 30) / 4 = 30 °C und (150 + 10) / 4 = 40 °C.',
    fw: 'Bei gleichem Stoff gilt für die Mischungstemperatur T = (m₁ · T₁ + m₂ · T₂) / (m₁ + m₂). Die Massen wirken dabei als Gewichte der Anfangstemperaturen.',
  }),
  (): Task =>
    withFw(
      meterReadTask({
        question:
          'Ein Becher mit 0,2 kg Tee von 90 °C wird mit 0,05 kg kalter Milch von 10 °C gemischt (beide wie Wasser gerechnet, ohne Wärmeverluste). Berechne die Mischungstemperatur und stelle sie am Thermometer ein.',
        instrument: 'thermometer',
        mode: 'set',
        min: 0,
        max: 100,
        majorStep: 10,
        minorStep: 2,
        unit: '°C',
        value: 74,
        startValue: 10,
        range: 'Messbereich 0 … 100 °C',
        solution: 'Flüssigkeitssäule bei 74 °C',
        explanation:
          'Es gilt T = (0,2 · 90 + 0,05 · 10) / (0,2 + 0,05) °C = (18 + 0,5) / 0,25 °C = 74 °C. Die Mischungstemperatur liegt nah an der Temperatur der größeren Teeportion.',
        dedupeKey: 'k8lb2-m-thermo-einstellen-tee-milch',
      }),
      'Die Mischungstemperatur liegt zwischen den beiden Anfangstemperaturen, und zwar näher an der Temperatur der größeren Wassermenge. Das Thermometer zeigt am Ende des Temperaturausgleichs diesen gemeinsamen Wert an.',
    ),
  (): Task =>
    withFw(
      meterReadTask({
        question:
          'In einem Kalorimeter werden 0,1 kg Wasser von 60 °C und 0,3 kg Wasser von 20 °C gemischt und gerührt. Das Thermometer zeigt, wenn der Temperaturausgleich abgeschlossen ist, die Mischungstemperatur an. Lies sie ab.',
        instrument: 'thermometer',
        mode: 'read',
        min: 0,
        max: 100,
        majorStep: 10,
        minorStep: 2,
        unit: '°C',
        value: 30,
        range: 'Messbereich 0 … 100 °C',
        solution: '30 °C',
        explanation:
          'Ein Teilstrich steht für 2 °C; die Säule endet auf der Zahlenmarke 30. Zur Kontrolle: (0,1 · 60 + 0,3 · 20) / 0,4 °C = 12 / 0,4 °C = 30 °C.',
        dedupeKey: 'k8lb2-m-thermo-lesen-kalorimeter',
      }),
      'Ein Kalorimeter ist ein gut isoliertes Gefäß, in dem man den Temperaturausgleich möglichst ohne Wärmeverluste beobachtet. Nach dem Umrühren zeigt das Thermometer die einheitliche Mischungstemperatur an.',
    ),
  srt({
    key: 'k8lb2-m-sort-mischungen',
    q: 'Vier Mischungen aus Wasser von 80 °C und Wasser von 20 °C werden hergestellt: A) je 1 kg, B) 1 kg warm und 3 kg kalt, C) 3 kg warm und 1 kg kalt, D) 150 g warm und 100 g kalt. Ordne die Mischungen nach ihrer Mischungstemperatur. Beginne mit der niedrigsten.',
    inOrder: [
      'B: 1 kg warm + 3 kg kalt',
      'A: 1 kg warm + 1 kg kalt',
      'D: 150 g warm + 100 g kalt',
      'C: 3 kg warm + 1 kg kalt',
    ],
    why: 'Mit T = (m₁ · 80 + m₂ · 20) / (m₁ + m₂) ergibt sich für B 35 °C, für A 50 °C, für D 56 °C und für C 65 °C. Je größer der Anteil des warmen Wassers ist, desto höher liegt die Mischungstemperatur.',
    fw: 'Die Mischungstemperatur steigt mit dem Anteil der warmen Wassermenge. Bei gleichen Massen liegt sie in der Mitte, bei mehr warmem Wasser näher an der höheren Anfangstemperatur.',
  }),
  mc({
    key: 'k8lb2-m-gesetz',
    q: 'Welcher Zusammenhang gilt beim Mischen zweier Flüssigkeiten in einem isolierten Gefäß, bis sich eine gemeinsame Temperatur eingestellt hat?',
    right: 'Die vom wärmeren Anteil abgegebene Wärme ist gleich der vom kälteren Anteil aufgenommenen Wärme.',
    wrong: [
      'Die Temperaturänderungen beider Anteile sind stets gleich groß.',
      'Die Mischungstemperatur ist immer der Mittelwert der beiden Anfangstemperaturen.',
      'Die Summe der beiden Anfangstemperaturen bleibt als Mischungstemperatur erhalten.',
    ],
    why: 'Die Energie bleibt erhalten, sie wandert nur vom wärmeren zum kälteren Anteil. Die Temperaturänderungen sind nur bei gleichen Massen und gleichem Stoff gleich groß.',
    fw: 'In einem abgeschlossenen System geht keine Energie verloren und es entsteht keine neu. Dieser Erhaltungssatz gilt auch beim Temperaturausgleich zwischen zwei Körpern.',
  }),
  mc({
    key: 'k8lb2-m-plausibel',
    q: 'Man mischt 0,1 L Wasser von 90 °C mit 0,4 L Wasser von 20 °C. Welche Mischungstemperatur ist richtig?',
    right: 'etwa 34 °C',
    wrong: ['etwa 55 °C', 'etwa 70 °C', 'etwa 12 °C'],
    why: 'Die kalte Menge ist viermal so groß wie die warme, deshalb liegt die Mischungstemperatur nahe bei 20 °C. Rechnung: (0,1 · 90 + 0,4 · 20) / 0,5 °C = 17 / 0,5 °C = 34 °C.',
    fw: 'Eine Mischungstemperatur liegt stets zwischen den Anfangstemperaturen, und zwar näher bei der Temperatur der größeren Menge. Der einfache Mittelwert ist nur bei gleichen Massen richtig.',
  }),
  mc({
    key: 'k8lb2-m-kalorimeter-isolierung',
    q: 'Warum benutzt man bei Mischversuchen ein gut isoliertes Gefäß und rührt vorsichtig um?',
    right: 'Die Isolierung begrenzt Wärmeverluste an die Umgebung, und das Rühren sorgt für eine einheitliche Temperatur im Gemisch.',
    wrong: [
      'Damit sich beide Flüssigkeiten vorher auf gleiche Anfangstemperaturen einstellen.',
      'Damit die Mischungstemperatur genau dem Mittelwert der Anfangstemperaturen entspricht.',
      'Das Umrühren liefert die Wärme, die den Temperaturausgleich bewirkt.',
    ],
    why: 'Ohne Isolierung würde Wärme an die Umgebung abfließen, und die gemessene Temperatur fiele zu niedrig aus. Ohne Rühren wäre die Temperatur im Gefäß ungleichmäßig, und das Thermometer zeigte keine einheitliche Mischungstemperatur an.',
    fw: 'Ein gut isoliertes Gefäß für Wärmeversuche heißt Kalorimeter. Die Rechnung mit Q_ab = Q_auf setzt voraus, dass die Wärme nur zwischen den Flüssigkeiten ausgetauscht wird.',
  }),
  (): Task => ({
    ...barChartTask({
      question:
        '100 g Wasser von 80 °C werden mit Wasser von 20 °C gemischt (ohne Wärmeverluste). Stelle die Mischungstemperatur im Säulendiagramm dar, wenn die zugegebene kalte Menge 100 g, 200 g, 300 g bzw. 500 g beträgt.',
      categories: ['mit 100 g', 'mit 200 g', 'mit 300 g', 'mit 500 g'],
      data: [50, 40, 35, 30],
      yMax: 60,
      step: 5,
      yLabel: 'Mischtemperatur in °C',
      solution: '50 °C, 40 °C, 35 °C, 30 °C',
      explanation:
        'Mit T = (0,1 · 80 + m · 20) / (0,1 + m) °C ergibt sich bei m = 0,1 kg 50 °C, bei 0,2 kg 40 °C, bei 0,3 kg 35 °C und bei 0,5 kg 30 °C. Mit mehr kaltem Wasser sinkt die Mischungstemperatur, nähert sich aber 20 °C nur an.',
      dedupeKey: 'k8lb2-m-saeulen-kaltmenge',
    }),
    fachwissen: {
      text: 'Für Wasser verschiedener Temperatur gilt T = (m₁ · T₁ + m₂ · T₂) / (m₁ + m₂). Setzt man die Massen nacheinander ein, erhält man für jede Mischung die zugehörige Temperatur.',
    },
  }),
  ms({
    key: 'k8lb2-m-multi-aussagen',
    q: 'Welche Aussagen zur Mischungstemperatur von Wasser sind richtig?',
    right: [
      'Sie liegt immer zwischen der höheren und der niedrigeren Anfangstemperatur.',
      'Bei gleichen Wassermassen ist sie der Mittelwert der Anfangstemperaturen.',
      'Mischt man mehr kaltes als warmes Wasser, liegt sie näher an der Temperatur des kalten Wassers.',
    ],
    wrong: [
      'Sie kann höher sein als beide Anfangstemperaturen, wenn die Wassermengen groß sind.',
      'Sie hängt nicht von den Wassermassen ab.',
    ],
    why: 'Die Mischungstemperatur ist ein nach Massen gewichteter Mittelwert, also nie höher als der höhere und nie niedriger als der niedrigere Wert. Die Massen bestimmen, wo sie zwischen den beiden liegt.',
    fw: 'Beim Mischen von Wasser verschiedener Temperatur gilt T = (m₁ · T₁ + m₂ · T₂) / (m₁ + m₂). Man kann damit für beliebige Massen die Mischungstemperatur vorhersagen.',
  }),
)

// ─── ph-k8-lb2-klima: Wärme und Klima (Einblick) ──────────────────────────────

const klima: Topic['generate'] = mixedVariants(
  mc({
    key: 'k8lb2-k-wetter-klima',
    q: 'Welche Aussage beschreibt den Unterschied zwischen Wetter und Klima richtig?',
    right: 'Wetter ist der Zustand der Atmosphäre an einem Ort zu einer bestimmten Zeit; Klima beschreibt die Statistik des Wetters über viele Jahre (üblich sind 30 Jahre).',
    wrong: [
      'Wetter gilt für ein ganzes Land, Klima nur für einen einzelnen Ort.',
      'Wetter beschreibt nur die Temperatur, Klima nur den Niederschlag.',
      'Klima ist das Wetter der kommenden Woche, wenn man es genau genug vorhersagt.',
    ],
    why: 'Ein einzelner heißer oder kalter Tag sagt nichts über das Klima. Erst Mittelwerte und Häufigkeiten über Jahrzehnte beschreiben das Klima eines Ortes.',
    fw: 'Das Wetter ändert sich von Stunde zu Stunde und von Tag zu Tag. Das Klima fasst das Wetter über einen langen Zeitraum, üblicherweise 30 Jahre, in Mittelwerten und Häufigkeiten zusammen.',
  }),
  mc({
    key: 'k8lb2-k-kueste-ausgeglichen',
    q: 'Küstenstädte haben meist kleinere Temperaturunterschiede zwischen Sommer und Winter als Städte im Inneren eines Kontinents. Was trägt dazu bei?',
    right: 'Das Meer erwärmt sich im Sommer und kühlt im Winter nur langsam, weil Wasser eine große spezifische Wärmekapazität hat.',
    wrong: [
      'Das Meer hat im Sommer immer mehr Sonnenstunden als das Land.',
      'Wasser leitet Wärme schlechter als Gestein und dämmt daher die Küstenstädte.',
      'Wasser reflektiert die gesamte Sonnenstrahlung ins Weltall.',
    ],
    why: 'Wasser kann viel Energie speichern, ohne seine Temperatur stark zu ändern. Im Winter gibt das Meer langsam Wärme ab und mildert die Kälte, im Sommer nimmt es Wärme auf und dämpft die Hitze.',
    fw: 'Die Meere bedecken etwa 70 % der Erdoberfläche und enthalten gewaltige Wassermassen. Die Wärme Q, die ein Körper aufnimmt, berechnet man mit Q = c · m · ΔT.',
  }),
  (): Task => ({
    ...barChartTask({
      question:
        'Am Strand nehmen 10 kg Sand und 10 kg Wasser in der Sonne dieselbe Wärme 210 kJ auf. Spezifische Wärmekapazitäten in kJ/(kg·K): Sand 0,84; Wasser 4,2. Stelle die Temperaturerhöhung von Sand und Wasser im Säulendiagramm dar.',
      categories: ['Sand', 'Wasser'],
      data: [25, 5],
      yMax: 30,
      step: 5,
      yLabel: 'Temperaturerhöhung in K',
      solution: 'Sand 25 K, Wasser 5 K',
      explanation:
        'Aus ΔT = Q / (c · m) folgt für Sand 210 kJ / (0,84 kJ/(kg·K) · 10 kg) = 25 K und für Wasser 210 kJ / (4,2 kJ/(kg·K) · 10 kg) = 5 K. Der Sand erwärmt sich fünfmal so stark wie das Wasser.',
      dedupeKey: 'k8lb2-k-saeulen-sand-wasser',
    }),
    fachwissen: {
      text: 'Die Temperaturerhöhung eines Körpers berechnet man aus ΔT = Q / (c · m). Sand und Wasser haben unterschiedliche spezifische Wärmekapazitäten.',
    },
  }),
  srt({
    key: 'k8lb2-k-sort-seewind',
    q: 'An einem sonnigen Sommertag weht an der Küste tagsüber Wind vom Meer zum Land (Seewind). Ordne die Vorgänge in der Reihenfolge, in der sie diesen Wind hervorrufen.',
    inOrder: [
      'Die Sonne strahlt auf Land und Meer.',
      'Das Land erwärmt sich stärker als das Wasser.',
      'Die Luft über dem Land wird warm und steigt auf.',
      'Kühlere Luft strömt vom Meer am Boden nach.',
    ],
    why: 'Land hat eine kleinere spezifische Wärmekapazität als Wasser und erwärmt sich daher schneller. Die Luft darüber steigt auf, und kühlere Meeresluft füllt die Lücke am Boden. Nachts kehrt sich die Richtung um, weil das Land schneller abkühlt.',
    fw: 'Die spezifische Wärmekapazität bestimmt, wie stark sich ein Stoff bei gleicher Wärme erwärmt. Bei Luft gilt: Warme Luft hat eine kleinere Dichte als kalte Luft.',
  }),
  mc({
    key: 'k8lb2-k-golfstrom',
    q: 'West- und Nordeuropa haben im Winter ein deutlich milderes Klima als Gebiete in Nordamerika auf gleicher Breite. Welche Rolle spielt dabei der Nordatlantikstrom (Golfstromsystem)?',
    right: 'Er transportiert große Mengen warmes Wasser und damit thermische Energie aus niedrigen Breiten in Richtung Nordeuropa.',
    wrong: [
      'Er bringt kaltes Wasser aus der Arktis, das die Luft über dem Meer erwärmt.',
      'Er verstärkt die Sonneneinstrahlung über Europa.',
      'Er verhindert, dass im Winter Wärmestrahlung ins Weltall abgegeben wird.',
    ],
    why: 'Das warme Oberflächenwasser strömt nach Norden und gibt dort Wärme an die Luft ab. So wird Energie aus den Tropen in höhere Breiten verteilt, was die Winter in Europa mildert.',
    fw: 'Der Nordatlantikstrom ist Teil eines weltweiten Systems von Meeresströmungen. Das Klima einer Region hängt unter anderem von Sonneneinstrahlung, Windrichtung und Meeresströmungen ab.',
  }),
  ms({
    key: 'k8lb2-k-multi-schnee-acker',
    q: 'Auf einen dunklen Acker und auf eine Schneefläche scheint die Sonne gleich lange und gleich stark. Der Acker erwärmt sich deutlich stärker. Welche Aussagen erklären das?',
    right: [
      'Der Schnee reflektiert den größten Teil der auftreffenden Sonnenstrahlung.',
      'Der Acker nimmt einen großen Teil der auftreffenden Strahlung auf.',
      'Aufgenommene Strahlung erhöht die thermische Energie der Fläche.',
    ],
    wrong: [
      'Auf den Schnee fällt weniger Sonnenstrahlung als auf den Acker.',
      'Der Schnee leitet Wärme schlecht und erwärmt sich deshalb nicht.',
    ],
    why: 'Beide Flächen werden gleich stark bestrahlt. Der Schnee wirft den größten Teil zurück, der dunkle Boden verwandelt einen großen Teil der Strahlung in thermische Energie. Dass Schnee kaum Wärme leitet, erklärt den Unterschied nicht.',
    fw: 'Das Rückstrahlvermögen einer Fläche heißt Albedo. Sie gibt an, welcher Anteil der auftreffenden Strahlung reflektiert wird.',
  }),
  val({
    key: 'k8lb2-k-albedo-schnee-leistung',
    q: 'Auf 1 m² Schneefläche trifft die Sonnenstrahlung mit 800 W. Der Schnee reflektiert gerundet 80 % davon. Wie viel Strahlungsleistung nimmt die Fläche auf? Gib sie in Watt an.',
    value: 160,
    unit: 'W',
    kind: 'integer',
    why: 'Es werden 100 % − 80 % = 20 % aufgenommen. Damit ist P = 0,20 · 800 W = 160 W.',
    fw: 'Die aufgenommene Strahlungsleistung ist der nicht reflektierte Anteil der auftreffenden Leistung. Je höher die Albedo einer Fläche ist, desto weniger Strahlung nimmt sie auf und desto weniger erwärmt sie sich.',
  }),
  val({
    key: 'k8lb2-k-albedo-meereis',
    q: 'Auf eine Meereisfläche von 1000 m² trifft Sonnenstrahlung mit durchschnittlich 200 W je m². Das Eis reflektiert gerundet 85 %. Schmilzt es, bleibt offenes Meerwasser, das gerundet nur 10 % reflektiert. Um wie viel Kilowatt nimmt die Fläche dann mehr Strahlungsleistung auf?',
    value: 150,
    unit: 'kW',
    kind: 'integer',
    why: 'Eis: 15 % von 200 000 W = 30 000 W = 30 kW. Offenes Wasser: 90 % von 200 000 W = 180 000 W = 180 kW. Der Unterschied beträgt 180 kW − 30 kW = 150 kW.',
    fw: 'Die auftreffende Strahlungsleistung ergibt sich aus der Fläche und der Strahlungsleistung je Quadratmeter. Der nicht reflektierte Anteil wird aufgenommen. Die genannten Reflexionsanteile sind gerundete Richtwerte.',
  }),
  ms({
    key: 'k8lb2-k-multi-stadtklima',
    q: 'In Großstädten ist es nachts oft mehrere Kelvin wärmer als im Umland. Welche Ursachen tragen dazu bei?',
    right: [
      'Asphalt und Beton speichern tagsüber viel Wärme und geben sie nachts langsam ab.',
      'Es gibt wenig Pflanzen, daher wird weniger Verdunstungskühlung erzeugt.',
      'Heizungen, Verkehr und Industrie setzen zusätzlich Wärme frei.',
    ],
    wrong: [
      'In der Stadt scheint die Sonne länger als im Umland.',
      'Die Stadt liegt höher und ist deshalb der Sonne näher.',
    ],
    why: 'Versiegelte Flächen nehmen viel Strahlung auf und kühlen nachts nur langsam aus. Pflanzen und Wasser kühlen durch Verdunsten, in der Stadt fehlt dieser Effekt, und Abwärme kommt hinzu. Die Sonnenscheindauer unterscheidet sich kaum, und wenige Meter Höhe ändern den Abstand zur Sonne nicht messbar.',
    fw: 'Verdunstendes Wasser entzieht seiner Umgebung Energie. Die Stadt unterscheidet sich vom Umland in Oberflächenmaterial, Bewuchs und Energieverbrauch.',
  }),
  ce({
    key: 'k8lb2-k-paare-erscheinung-ursache',
    leftTitle: 'Erscheinung',
    rightTitle: 'Ursache',
    q: 'Ordne jeder Erscheinung die zugehörige Ursache zu.',
    pairs: [
      ['Seewind am Nachmittag', 'ungleiche Erwärmung von Land und Wasser mit aufsteigender Luft'],
      ['Milde Winter an der Küste', 'große Wärmespeicherung im Meerwasser'],
      ['Eine Schneedecke bleibt lange liegen', 'hohe Albedo: Der Schnee reflektiert viel Strahlung'],
      ['Warme Nächte in der Stadt', 'Wärmespeicherung durch Asphalt und Beton'],
    ],
    why: 'Alle vier Erscheinungen lassen sich mit Wärmespeicherung, Wärmeströmung oder Strahlung erklären. Entscheidend ist jeweils, wie viel Energie eine Fläche aufnimmt, speichert oder weitergibt.',
    fw: 'Zur Erklärung von Klimaerscheinungen fragt man, wie viel Strahlung eine Fläche aufnimmt, wie viel Wärme sie speichert und wie Wärme durch Strömungen verteilt wird. Jede der vier Erscheinungen hat dabei eine eigene Hauptursache.',
  }),
  mc({
    key: 'k8lb2-k-jahreszeiten',
    q: 'Warum ist es in Mitteleuropa im Sommer wärmer als im Winter?',
    right: 'Die Sonnenstrahlen treffen steiler auf, dieselbe Strahlung verteilt sich auf eine kleinere Fläche; außerdem sind die Tage länger.',
    wrong: [
      'Die Erde ist im Sommer näher an der Sonne als im Winter.',
      'Im Winter wird die Sonne vom Mond verdeckt.',
      'Im Sommer strahlt die Sonne mit größerer Leistung.',
    ],
    why: 'Die Erdachse ist gegenüber der Bahnebene geneigt. Im Sommer steht die Sonne höher, die Strahlung wird pro Quadratmeter stärker, und die Sonne scheint länger; die Erde ist übrigens im Januar der Sonne am nächsten.',
    fw: 'Die Erdachse steht schräg zur Bahnebene der Erde um die Sonne. Die Strahlungsleistung je Fläche hängt davon ab, unter welchem Winkel die Strahlung auf den Boden trifft.',
  }),
  (): Task => ({
    ...barChartTask({
      question:
        'Für drei Orte sind die Höchst- und die Tiefsttemperatur eines Sommertages (gerundete Beispielwerte) angegeben: Wüste 40 °C und 5 °C, Binnenland 25 °C und 15 °C, Küste 22 °C und 17 °C. Stelle den Temperaturunterschied zwischen Tag und Nacht für jeden Ort im Säulendiagramm dar.',
      categories: ['Wüste', 'Binnenland', 'Küste'],
      data: [35, 10, 5],
      yMax: 40,
      step: 5,
      yLabel: 'Unterschied in K',
      solution: 'Wüste 35 K, Binnenland 10 K, Küste 5 K',
      explanation:
        'Der Unterschied ist Höchst- minus Tiefsttemperatur: Wüste 40 °C − 5 °C = 35 K, Binnenland 25 °C − 15 °C = 10 K, Küste 22 °C − 17 °C = 5 K. In der Wüste speichern Sand und Luft wenig Wärme, an der Küste gleicht das Meer aus.',
      dedupeKey: 'k8lb2-k-saeulen-tag-nacht',
    }),
    fachwissen: {
      text: 'Der Temperaturunterschied zwischen Tag und Nacht ist die Differenz aus Höchst- und Tiefsttemperatur und wird in Kelvin angegeben. Die Werte in der Aufgabe sind gerundete Beispielwerte.',
    },
  }),
  mc({
    key: 'k8lb2-k-klare-nacht',
    q: 'In einer klaren Nacht sinkt die Temperatur am Boden stärker als in einer wolkenverhangenen Nacht. Warum?',
    right: 'Wolken halten einen Teil der vom Boden ausgesandten Wärmestrahlung zurück und strahlen einen Teil wieder zum Boden zurück.',
    wrong: [
      'Wolken erzeugen nachts selbst Wärme.',
      'Bei klarem Himmel strömt mehr kalte Luft aus dem Weltall zur Erde.',
      'Wolken leiten die Wärme der Luft nach unten zum Boden.',
    ],
    why: 'Nachts strahlt der Boden Wärme als Infrarotstrahlung ab. Bei bewölktem Himmel wird ein Teil davon von den Wolken aufgenommen und wieder abgestrahlt, der Boden kühlt deshalb langsamer aus.',
    fw: 'Jeder Körper, auch der Erdboden, sendet Wärmestrahlung aus. Tagsüber nimmt der Boden Sonnenstrahlung auf, nachts fehlt diese Energiezufuhr.',
  }),
  val({
    key: 'k8lb2-k-sonnenkollektor-zeit',
    q: 'Ein Sonnenkollektor mit 2 m² Fläche nimmt bei klarem Himmel 700 W je Quadratmeter auf (Annahme: keine Verluste) und erwärmt damit 100 kg Wasser von 20 °C auf 50 °C (c = 4,2 kJ/(kg·K)). Wie viele Stunden dauert das?',
    value: 2.5,
    unit: 'h',
    kind: 'decimal',
    eps: 0.01,
    why: 'Nötig ist Q = 4,2 kJ/(kg·K) · 100 kg · 30 K = 12 600 kJ. Der Kollektor liefert P = 2 · 700 W = 1400 W. Damit ist t = Q / P = 12 600 000 J / 1400 W = 9000 s = 2,5 h.',
    fw: 'Sonnenstrahlung lässt sich in Kollektoren in thermische Energie umsetzen. Die Dauer des Erwärmens folgt aus der nötigen Wärme und der aufgenommenen Strahlungsleistung, t = Q / P.',
  }),
  (): Task =>
    withFw(
      meterReadTask({
        question:
          'An einem Sommermittag steckt ein Thermometer 2 cm tief im trockenen Sand eines Strandes. Das Meerwasser daneben hat 21 °C. Lies die Temperatur des Sandes ab.',
        instrument: 'thermometer',
        mode: 'read',
        min: 0,
        max: 50,
        majorStep: 10,
        minorStep: 1,
        unit: '°C',
        value: 38,
        range: 'Messbereich 0 … 50 °C',
        solution: '38 °C',
        explanation:
          'Ein Teilstrich steht für 1 °C; die Säule endet acht Teilstriche hinter der 30, also bei 38 °C. Der Sand ist damit um 17 K wärmer als das Wasser, obwohl beide gleich lange bestrahlt wurden.',
        dedupeKey: 'k8lb2-k-thermo-lesen-strandsand',
      }),
      'Zum Ablesen bestimmt man zuerst, wofür ein Teilstrich steht, und zählt ab der nächsten Zahlenmarke. Die Werte der Aufgabe sind gerundete Beispielwerte.',
    ),
)

// ─── ph-k8-lb2-treibhaus: Klimaphysik und Treibhauseffekt ─────────────────────

const treibhaus: Topic['generate'] = mixedVariants(
  val({
    key: 'k8lb2-t-natuerlicher-effekt-kelvin',
    q: 'Ohne Treibhausgase läge die mittlere Temperatur der Erdoberfläche bei etwa −18 °C. Tatsächlich beträgt sie etwa 15 °C. Um wie viel Kelvin erhöht der natürliche Treibhauseffekt die mittlere Temperatur?',
    value: 33,
    unit: 'K',
    kind: 'integer',
    why: 'Die Differenz beträgt 15 °C − (−18 °C) = 15 °C + 18 °C = 33 K. Ohne diesen natürlichen Effekt wäre die Erde im Mittel gefroren.',
    fw: 'Der natürliche Treibhauseffekt ist eine Voraussetzung für flüssiges Wasser auf der Erde. Die Temperaturerhöhung ist die Differenz zwischen der tatsächlichen mittleren Temperatur und der Temperatur ohne Treibhausgase; sie wird in Kelvin angegeben.',
  }),
  mc({
    key: 'k8lb2-t-prinzip',
    q: 'Wie wirkt der natürliche Treibhauseffekt der Atmosphäre?',
    right: 'Die Atmosphäre lässt das Sonnenlicht größtenteils durch; Treibhausgase nehmen aber einen Teil der vom Boden ausgesandten Infrarotstrahlung auf und strahlen sie teilweise zum Boden zurück.',
    wrong: [
      'Treibhausgase bilden eine feste Hülle, die die Luft am Entweichen hindert.',
      'Treibhausgase erzeugen durch chemische Reaktionen zusätzliche Wärme.',
      'Treibhausgase lassen Infrarotstrahlung vom Boden ungehindert ins All, halten aber das Sonnenlicht zurück.',
    ],
    why: 'Der Boden nimmt die Sonnenstrahlung auf und gibt Energie als Infrarotstrahlung ab. Die Treibhausgase halten einen Teil davon zurück und senden ihn auch zum Boden, deshalb ist es dort wärmer.',
    fw: 'Die Atmosphäre ist ein Gemisch aus Gasen. Die Erdoberfläche nimmt Strahlungsenergie von der Sonne auf und gibt Energie wieder ab; im Mittel bleibt ihre Temperatur etwa gleich.',
  }),
  ms({
    key: 'k8lb2-t-multi-treibhausgase',
    q: 'Welche dieser Gase sind Treibhausgase?',
    right: ['Kohlenstoffdioxid (CO₂)', 'Methan (CH₄)', 'Wasserdampf (H₂O)'],
    wrong: ['Stickstoff (N₂)', 'Sauerstoff (O₂)'],
    why: 'Mehratomige Moleküle wie CO₂, CH₄ und H₂O nehmen Infrarotstrahlung auf. Stickstoff und Sauerstoff bestehen aus zwei gleichen Atomen und lassen Infrarotstrahlung praktisch ungehindert hindurch, obwohl sie den größten Teil der Luft ausmachen.',
    fw: 'Treibhausgase sind Gase, die Infrarotstrahlung absorbieren und wieder aussenden. Die Luft besteht zu etwa 78 % aus Stickstoff und zu 21 % aus Sauerstoff; alle anderen Gase machen zusammen nur etwa 1 % aus.',
  }),
  mc({
    key: 'k8lb2-t-gewaechshaus-analogie',
    q: 'Der Treibhauseffekt wird oft mit einem Gewächshaus verglichen. Welche Aussage zu diesem Vergleich trifft zu?',
    right: 'Der Vergleich passt nur teilweise: Im Gewächshaus verhindert das Glas vor allem den Luftaustausch, in der Atmosphäre nehmen Gase Infrarotstrahlung auf.',
    wrong: [
      'Der Vergleich passt vollständig: In beiden Fällen verhindert eine Schicht den Luftaustausch, und sonst geschieht nichts.',
      'Im Gewächshaus bleibt es warm, weil Glas Wärmestrahlung vollständig reflektiert.',
      'In der Atmosphäre verhindert eine Luftschicht den Luftaustausch mit dem Weltraum.',
    ],
    why: 'Im Gewächshaus bleibt erwärmte Luft eingeschlossen, so kann sie nicht aufsteigen und abfließen. In der Atmosphäre geschieht die Erwärmung dadurch, dass Treibhausgase Strahlung absorbieren und zurückstrahlen.',
    fw: 'Ein Modell stellt einen Sachverhalt vereinfacht dar und hat deshalb Grenzen. Beim Vergleich zweier Vorgänge prüft man, ob dieselben physikalischen Ursachen wirken.',
  }),
  ms({
    key: 'k8lb2-t-multi-ozon-treibhaus',
    q: 'Ozonloch und Treibhauseffekt werden oft verwechselt. Welche Aussagen sind richtig?',
    right: [
      'Die Ozonschicht hält einen großen Teil der ultravioletten Strahlung der Sonne zurück.',
      'Der Treibhauseffekt beruht auf der Absorption von Infrarotstrahlung durch Gase wie CO₂.',
      'Ozonloch und Treibhauseffekt sind verschiedene Vorgänge.',
    ],
    wrong: [
      'Das Ozonloch ist die Hauptursache des natürlichen Treibhauseffekts.',
      'Der Treibhauseffekt entsteht allein durch die Abgase von Fahrzeugen.',
    ],
    why: 'Die Ozonschicht schützt vor UV-Strahlung, der Treibhauseffekt betrifft den Wärmehaushalt durch Infrarotstrahlung. Er existiert auch ohne menschliche Abgase, durch diese wird er nur verstärkt.',
    fw: 'Ozon ist ein Gas in der Stratosphäre, ein Ozonloch bezeichnet dort eine Ausdünnung. Ultraviolettes Licht, sichtbares Licht und Infrarotstrahlung unterscheiden sich in ihrer Wellenlänge.',
  }),
  pm({
    key: 'k8lb2-t-paare-strahlung',
    q: 'Ordne jeder Erscheinung die zutreffende Strahlungsaussage zu.',
    pairs: [
      ['Die Sonne (Oberfläche etwa 5800 K)', 'sendet vor allem sichtbares Licht aus'],
      ['Die Erdoberfläche (etwa 288 K)', 'sendet Infrarotstrahlung aus'],
      ['Ein CO₂-Molekül in der Atmosphäre', 'nimmt Infrarotstrahlung auf'],
      ['Wolken und Schneeflächen', 'reflektieren Sonnenlicht'],
    ],
    why: 'Je heißer ein Körper ist, desto kurzwelliger strahlt er: Die Sonne sendet sichtbares Licht, die Erde Infrarot. CO₂ absorbiert dieses Infrarot, während helle Flächen Sonnenlicht zurückwerfen.',
    fw: 'Jeder Körper sendet temperaturabhängig Strahlung aus, und je heißer er ist, desto kurzwelliger ist sie. Trifft Strahlung auf Materie, kann sie reflektiert oder aufgenommen werden.',
  }),
  srt({
    key: 'k8lb2-t-sort-energieweg',
    q: 'Ordne die Schritte, mit denen die Erdoberfläche durch den Treibhauseffekt zusätzlich erwärmt wird, in ihrer Reihenfolge.',
    inOrder: [
      'Sonnenlicht trifft auf den Erdboden.',
      'Der Boden nimmt Energie auf und erwärmt sich.',
      'Der Boden sendet Infrarotstrahlung aus.',
      'Treibhausgase nehmen einen Teil dieser Infrarotstrahlung auf.',
      'Die Atmosphäre strahlt einen Teil davon zum Boden zurück.',
      'Der Boden wird dadurch zusätzlich erwärmt.',
    ],
    why: 'Der Weg beginnt mit der Sonnenstrahlung und führt über die Erwärmung und Abstrahlung des Bodens zur Absorption in der Atmosphäre. Die Rückstrahlung erhöht anschließend die Energiezufuhr des Bodens.',
    fw: 'Die Erdoberfläche erwärmt sich, bis sie im Mittel genauso viel Energie abgibt, wie sie aufnimmt. Die Sonne strahlt vor allem sichtbares Licht aus, der kühlere Erdboden Infrarotstrahlung.',
  }),
  (): Task => ({
    ...pieChartTask({
      question:
        'Von 100 Einheiten der auf die Erde treffenden Sonnenenergie werden in einem vereinfachten Modell 30 Einheiten reflektiert (Wolken, Schnee, Boden), 20 Einheiten von Atmosphäre und Wolken aufgenommen und 50 Einheiten vom Erdboden aufgenommen. Stelle diese Anteile im Kreisdiagramm dar.',
      categories: ['reflektiert', 'Atmosphäre', 'Erdboden'],
      percents: [30, 20, 50],
      snapPercent: 10,
      solution: 'reflektiert 30 %, Atmosphäre 20 %, Erdboden 50 %',
      explanation:
        'Die Anteile sind 30 %, 20 % und 50 % und ergeben zusammen 100 %. Der Erdboden nimmt also die Hälfte der Sonnenenergie auf und erwärmt sich dadurch; die Anteile sind vereinfachte Zahlen.',
      dedupeKey: 'k8lb2-t-kreis-strahlungsbilanz',
    }),
    fachwissen: {
      text: 'Ein Kreisdiagramm stellt Anteile an einem Ganzen dar; alle Anteile zusammen ergeben 100 %. Die Zahlen der Aufgabe sind gerundete Werte eines vereinfachten Modells.',
    },
  }),
  val({
    key: 'k8lb2-t-co2-zunahme-prozent',
    q: 'Die CO₂-Konzentration der Atmosphäre lag vor der Industrialisierung bei etwa 280 ppm und beträgt heute etwa 420 ppm. Um wie viel Prozent ist sie gestiegen?',
    value: 50,
    unit: '%',
    kind: 'integer',
    why: 'Die Zunahme beträgt 420 ppm − 280 ppm = 140 ppm. Bezogen auf den Ausgangswert sind das 140 / 280 = 0,50 = 50 %.',
    fw: 'Die Einheit ppm (parts per million) gibt an, wie viele CO₂-Teilchen auf eine Million Luftteilchen kommen. Die prozentuale Zunahme bezieht man auf den Ausgangswert, also auf die Konzentration vor dem Anstieg.',
  }),
  mc({
    key: 'k8lb2-t-co2-quelle',
    q: 'Was ist die Hauptursache für den Anstieg der CO₂-Konzentration in der Atmosphäre seit etwa 1850?',
    right: 'das Verbrennen von Kohle, Erdöl und Erdgas sowie die Rodung von Wäldern',
    wrong: [
      'Vulkanausbrüche, die heute viel mehr CO₂ freisetzen als der Mensch',
      'das Ausatmen der wachsenden Weltbevölkerung',
      'das Verdunsten der Weltmeere',
    ],
    why: 'Beim Verbrennen fossiler Brennstoffe gelangt Kohlenstoff, der über Millionen Jahre gespeichert war, als CO₂ in die Luft. Vulkane setzen jährlich nur etwa ein Hundertstel dieser Menge frei, und das Atmen gehört zum natürlichen Kohlenstoffkreislauf.',
    fw: 'Die CO₂-Konzentration der Atmosphäre wird seit 1958 direkt gemessen; für frühere Zeiten gibt es Messwerte aus eingeschlossener Luft in Eisbohrkernen. Kohle, Erdöl und Erdgas enthalten Kohlenstoff.',
  }),
  mc({
    key: 'k8lb2-t-venus',
    q: 'Die Venus ist fast doppelt so weit von der Sonne entfernt wie der Merkur, hat aber mit etwa 465 °C die höchste mittlere Oberflächentemperatur aller Planeten. Wie lässt sich das erklären?',
    right: 'Ihre sehr dichte Atmosphäre besteht zu etwa 96 % aus CO₂ und erzeugt einen extrem starken Treibhauseffekt.',
    wrong: [
      'Ihre Oberfläche nimmt mehr Sonnenlicht auf, weil die Venus kaum Wolken hat.',
      'Ein heißer Kern heizt die Oberfläche der Venus stark auf.',
      'Die Venus dreht sich sehr schnell, wodurch Reibungswärme entsteht.',
    ],
    why: 'Die Venus ist von dichten Wolken umhüllt und reflektiert viel Sonnenlicht. Trotzdem hält die dicke CO₂-Atmosphäre die Wärme der Oberfläche so stark zurück, dass sie heißer als der Merkur wird.',
    fw: 'Ein stärkerer Treibhauseffekt kann die Oberflächentemperatur eines Planeten stark erhöhen. Auf der Venus ist die Atmosphäre sehr dicht und reich an CO₂, daher ist dort der Effekt besonders groß.',
  }),
  ms({
    key: 'k8lb2-t-multi-mond',
    q: 'Der Mond ist im Mittel so weit von der Sonne entfernt wie die Erde. Auf seiner Tagseite werden gerundet 120 °C erreicht, auf der Nachtseite sinkt die Temperatur auf gerundet −170 °C. Was trägt zu diesem extremen Unterschied bei?',
    right: [
      'Der Mond hat keine Atmosphäre und damit keinen Treibhauseffekt.',
      'Es gibt keinen Wind, der Wärme zwischen Tag- und Nachtseite umverteilt.',
      'Eine Mondnacht dauert fast zwei Wochen, der Boden strahlt lange ungehindert Wärme ab.',
    ],
    wrong: [
      'Der Mond ist viel weiter von der Sonne entfernt als die Erde.',
      'Der Mond dreht sich so schnell, dass Reibungswärme entsteht.',
    ],
    why: 'Ohne Atmosphäre strahlt der Mondboden nachts seine Wärme ungehindert ab, und es gibt keinen Wind. Der Abstand zur Sonne ist praktisch gleich dem der Erde, und der Mond dreht sich sehr langsam (eine Drehung in etwa 27 Tagen).',
    fw: 'Die Erde hat eine Atmosphäre, der Mond nicht. Ein Tag-Nacht-Wechsel dauert auf dem Mond fast einen Monat.',
  }),
  (): Task =>
    coordinateClickTask({
      question:
        'Trage im Diagramm die gerundeten CO₂-Werte als Punkte ein: 1960 etwa 320 ppm, 1990 etwa 350 ppm und 2020 etwa 410 ppm. Waagerechte Achse: Jahre seit 1960 in Jahrzehnten, senkrechte Achse: CO₂-Konzentration in Einheiten von 10 ppm.',
      x: 0,
      y: 32,
      points: [
        { x: 0, y: 32 },
        { x: 3, y: 35 },
        { x: 6, y: 41 },
      ],
      xRange: [0, 6],
      yRange: [30, 42],
      solution: 'Punkte (0 | 32), (3 | 35) und (6 | 41)',
      explanation:
        '1960 liegt 0 Jahrzehnte nach 1960 und 320 ppm sind 32 Einheiten. 1990 ist 3 Jahrzehnte später, 350 ppm sind 35 Einheiten. 2020 ist 6 Jahrzehnte später, 410 ppm sind 41 Einheiten. Die Punkte steigen immer steiler an.',
      instruction: 'Tippe nacheinander die drei gesuchten Punkte im Koordinatensystem an:',
      dedupeKey: 'k8lb2-t-punkte-co2-verlauf',
      fachwissen: {
        text: 'Die CO₂-Konzentration der Atmosphäre wird seit 1958 auf dem Mauna Loa auf Hawaii gemessen. Die Messreihe zeigt einen stetigen Anstieg, der sich im Lauf der Jahrzehnte beschleunigt hat.',
      },
    }),
  mc({
    key: 'k8lb2-t-wasserdampf',
    q: 'Welche Aussage zum natürlichen Treibhauseffekt ist richtig?',
    right: 'Wasserdampf trägt den größten Anteil, seine Menge in der Luft hängt aber stark von der Temperatur ab.',
    wrong: [
      'Kohlenstoffdioxid trägt den größten Anteil, weil es der häufigste Stoff der Luft ist.',
      'Stickstoff trägt wegen seines großen Volumenanteils am meisten bei.',
      'Methan trägt den größten Anteil, weil es am längsten in der Luft bleibt.',
    ],
    why: 'Wasserdampf ist das wirksamste natürliche Treibhausgas, und die Luft kann bei höherer Temperatur mehr davon aufnehmen. CO₂ ist weit weniger häufig, und Stickstoff ist gar kein Treibhausgas.',
    fw: 'Mehrere Gase tragen zum natürlichen Treibhauseffekt bei, unter ihnen Wasserdampf, Kohlenstoffdioxid und Methan. Kalte Luft kann viel weniger Wasserdampf aufnehmen als warme.',
  }),
  (): Task =>
    withFw(
      meterReadTask({
        question:
          'In einem sonnenbeschienenen Gewächshaus hängt ein Thermometer. Draußen sind es 12 °C. Lies die Temperatur im Gewächshaus ab.',
        instrument: 'thermometer',
        mode: 'read',
        min: 0,
        max: 50,
        majorStep: 10,
        minorStep: 2,
        unit: '°C',
        value: 31,
        range: 'Messbereich 0 … 50 °C',
        solution: '31 °C',
        explanation:
          'Ein Teilstrich steht für 2 °C; die Säule endet genau zwischen den Teilstrichen 30 und 32, also bei 31 °C. Im Gewächshaus ist es 19 K wärmer als draußen, weil die erwärmte Luft nicht entweichen kann.',
        dedupeKey: 'k8lb2-t-thermo-lesen-gewaechshaus',
      }),
      'Zum Ablesen bestimmt man zuerst, wofür ein Teilstrich steht. Die Werte der Aufgabe sind gerundete Beispielwerte.',
    ),
)

/**
 * Szenario-Gruppen: Aufgaben derselben Gruppe teilen eine Content-Identität (contentIds), damit
 * höchstens eine davon in einer Runde vorkommt (Regel 0c, uniqueRound.taskContentIds). Die
 * dedupeKeys bleiben verschieden. Jedes Thema behält danach mindestens 10 eindeutige Slots.
 */
const SCENARIO_GROUPS: Record<string, string> = {
  // waerme
  'k8lb2-w-gleiche-temp-mehr-energie': 'k8lb2-szenario-wassermenge-60grad',
  'k8lb2-w-sort-wassermengen': 'k8lb2-szenario-wassermenge-60grad',
  // spezwaerme
  'k8lb2-c-saeulen-deltat': 'k8lb2-szenario-c-vergleich-gleiche-waerme',
  'k8lb2-c-sort-erwaermung': 'k8lb2-szenario-c-vergleich-gleiche-waerme',
  // umwandlungswaerme
  'k8lb2-u-eis-oder-wasser': 'k8lb2-szenario-eis-im-getraenk',
  'k8lb2-u-eiswuerfel-getraenk': 'k8lb2-szenario-eis-im-getraenk',
  'k8lb2-u-temperatur-konstant': 'k8lb2-szenario-eiswasser-null-grad',
  'k8lb2-u-thermo-lesen-eiswasser': 'k8lb2-szenario-eiswasser-null-grad',
  // leitung
  'k8lb2-l-dosen-lampe': 'k8lb2-szenario-dosen-lampe',
  'k8lb2-l-thermo-lesen-silberdose': 'k8lb2-szenario-dosen-lampe',
  'k8lb2-l-thermo-einstellen-schwarzdose': 'k8lb2-szenario-dosen-lampe',
  // klima
  'k8lb2-k-albedo-schnee-leistung': 'k8lb2-szenario-albedo-rechnung',
  'k8lb2-k-albedo-meereis': 'k8lb2-szenario-albedo-rechnung',
  'k8lb2-k-multi-schnee-acker': 'k8lb2-szenario-albedo-rechnung',
  'k8lb2-k-saeulen-sand-wasser': 'k8lb2-szenario-sand-wasser',
  'k8lb2-k-thermo-lesen-strandsand': 'k8lb2-szenario-sand-wasser',
  // treibhaus
  'k8lb2-t-gewaechshaus-analogie': 'k8lb2-szenario-gewaechshaus',
  'k8lb2-t-thermo-lesen-gewaechshaus': 'k8lb2-szenario-gewaechshaus',
  'k8lb2-t-prinzip': 'k8lb2-szenario-treibhaus-mechanismus',
  'k8lb2-t-sort-energieweg': 'k8lb2-szenario-treibhaus-mechanismus',
}

const withScenarioGroups =
  (gen: Topic['generate']): Topic['generate'] =>
  (rng) => {
    const task = gen(rng)
    const group = task.dedupeKey ? SCENARIO_GROUPS[task.dedupeKey] : undefined
    return group ? { ...task, contentIds: [...(task.contentIds ?? []), group] } : task
  }

export const PHYSIK_K8_LB2_NEU_GENERATORS: Record<string, Topic['generate']> = {
  'ph-k8-lb2-waerme': withScenarioGroups(waerme),
  'ph-k8-lb2-spezwaerme': withScenarioGroups(spezwaerme),
  'ph-k8-lb2-umwandlungswaerme': withScenarioGroups(umwandlungswaerme),
  'ph-k8-lb2-leitung': withScenarioGroups(leitung),
  'ph-k8-lb2-mischen': withScenarioGroups(mischen),
  'ph-k8-lb2-klima': withScenarioGroups(klima),
  'ph-k8-lb2-treibhaus': withScenarioGroups(treibhaus),
}
