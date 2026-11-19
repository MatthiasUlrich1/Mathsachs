/**
 * Physik Gymnasium Sachsen, Klasse 9, Wahlbereiche.
 * Neu-Aufgabenbanken für bisher leere Themen (händisch formuliert; neu: true / released: false,
 * nur für Prüfer und Entwickler sichtbar).
 *
 *   - ph-k9-lbw-strahlung  Alpha-, Beta-, Gammastrahlung (Eigenschaften, Abschirmung, Reichweite,
 *     Ionisation, Nachweis mit dem Zählrohr; qualitativ, sachlich)
 *   - ph-k9-lbw-solar  Solarzelle und Windrad (Leistung von Zelle und Modul, Kennlinie qualitativ,
 *     Windleistung stark von der Windgeschwindigkeit abhängig; nur qualitativ bzw. aus Tabellen)
 *
 * Konventionen:
 * - Kein Ortsfaktor nötig (physik8.ts/physik9.ts rechnen in diesem Bereich ohne g).
 * - Hand geschriebene Geschwister (physik9.ts: ph-k9-lbw-radioaktivitaet, ph-k9-lbw-wind-sonne,
 *   ph-k9-lbw-kurven, ph-k9-lbw-zentrifugal) bringen nur die Abschirmung durch Papier/Blech/Blei
 *   (Auswahl, Sortieren, Aussagen) und die allgemeinen Vorteile von Wind und Sonne. Hier stehen
 *   stattdessen Magnetfeld, Reichweite in Luft, Ionisation, Zählrohr, Nullrate, Messreihen,
 *   Strahlenschutz und Anwendungen bzw. Zellspannung, Modulleistung, Kennlinie, Jahres- und
 *   Windertrag, Leistungskurve einer Windkraftanlage.
 * - Abgrenzung zu K9 LB2 (physikK9Lb2NeuTopics.ts): Kernspaltung, Halbwertszeit und erneuerbare
 *   Energien ohne Sonne/Wind stehen dort; hier keine Wiederholung. Die Halbwertsdicke (Schwächung
 *   von Gammastrahlung) ist ein eigener Begriff und kommt nur einmal vor.
 * - Das v³-Gesetz der Windleistung wird nicht gerechnet: Windaufgaben arbeiten mit Tabellen und
 *   qualitativen Aussagen. Solarzelle gibt es im Schaltungs-Widget nicht als Bauteil, deshalb
 *   kein circuitBuildTask.
 * - Regel 0c: Aufgaben zum selben Szenario teilen eine Content-Identität (SCENARIO_GROUPS).
 * - Vor dem Prüfen sichtbares Fachwissen nennt keine Lösung; Wikipedia-Links nur nach inhaltlicher
 *   Prüfung der Seite (Nullrate, Rauchmelder-Anwendung u. a. stehen dort nicht, daher ohne Link).
 * - Zufall wählt nur zwischen von Hand formulierten Szenarien (jede Aufgabe mit eigenem dedupeKey).
 *
 * Regeln (docs/PHYSIK-GYM-AUSBAU-PLAN.md, physik-agent-regeln):
 * - Alles bleibt neu: true / released: false; freigegebene Generatoren (physik9.ts) werden
 *   nicht angefasst. HAND_WRITTEN (physik9.ts) gewinnt bei Überschneidung.
 * - Jede Aufgabe hat einen eigenen dedupeKey (Präfix ph:k9n:), mindestens 10 unique Aufgaben je
 *   Thema, disjunkt zu den Geschwister-Themen (auch den handgeschriebenen) desselben Lernbereichs.
 * Prüfen: npx vitest run physikNeuQuality -t "K9 LBW"
 */
import type { Rng } from '../lib/rng'
import { classifySlotsTask } from './biologieHelpers'
import { meterReadTask } from './measureTaskHelpers'
import {
  barChartTask,
  causeEffectTask,
  choicePickTask,
  dragDropSortTask,
  mixedVariants,
  multiSelectTask,
  pairMatchTask,
  valueTask,
} from './taskHelpers'
import type { Fachwissen, Task, Topic } from './types'

export const PHYSIK_K9_LBW_NEU_TOPIC_IDS: readonly string[] = [
  'ph-k9-lbw-strahlung',
  'ph-k9-lbw-solar',
]

// ─── Hilfsfunktionen (nur in dieser Datei) ───────────────────────────────────

const WIKI = 'https://de.wikipedia.org/wiki/'

/** Quelle nur, wenn die Seite abgerufen und inhaltlich als passend geprüft wurde. */
const fw = (text: string, quelle?: string, page?: string): Fachwissen =>
  quelle && page ? { text, quelle: `Wikipedia: ${quelle}`, url: `${WIKI}${page}` } : { text }

const shuf = <T>(rng: Rng, items: readonly T[]): T[] => {
  const out = [...items]
  for (let i = out.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1))
    ;[out[i], out[j]] = [out[j]!, out[i]!]
  }
  return out
}

type Gen = (rng: Rng) => Task

/** Widget-Aufgaben (meterReadTask) nehmen kein Fachwissen im Input: hier anhängen. */
const withFw = (t: Task, f: Fachwissen): Task => ({ ...t, fachwissen: f })

interface McInput {
  key: string
  q: string
  correct: string
  wrong: string[]
  explanation: string
  fachwissen: Fachwissen
  instruction?: string
}

const mc =
  (o: McInput): Gen =>
  (rng) =>
    choicePickTask({
      question: o.q,
      choices: shuf(rng, [o.correct, ...o.wrong]),
      correct: o.correct,
      solution: o.correct,
      explanation: o.explanation,
      instruction: o.instruction ?? 'Tippe die richtige Antwort:',
      fachwissen: o.fachwissen,
      dedupeKey: `ph:k9n:${o.key}`,
    })

interface MultiInput {
  key: string
  q: string
  correct: string[]
  wrong: string[]
  explanation: string
  fachwissen: Fachwissen
  instruction?: string
}

const multi =
  (o: MultiInput): Gen =>
  () =>
    multiSelectTask({
      question: o.q,
      choices: [...o.correct, ...o.wrong],
      correct: o.correct,
      solution: o.correct.join('; '),
      explanation: o.explanation,
      instruction: o.instruction ?? 'Tippe alle zutreffenden Aussagen:',
      fachwissen: o.fachwissen,
      dedupeKey: `ph:k9n:${o.key}`,
    })

interface PairsInput {
  key: string
  q: string
  pairs: ReadonlyArray<readonly [string, string]>
  extra: string
  explanation: string
  fachwissen: Fachwissen
  instruction?: string
}

const pairs =
  (o: PairsInput): Gen =>
  (rng) => {
    const left = o.pairs.map(([l], i) => ({ id: `l${i}`, label: l }))
    const rightCore = o.pairs.map(([, r], i) => ({ id: `r${i}`, label: r }))
    const right = shuf(rng, [...rightCore, { id: 'rx', label: o.extra }])
    const correctLinks: Record<string, string> = {}
    o.pairs.forEach((_, i) => {
      correctLinks[`l${i}`] = `r${i}`
    })
    return pairMatchTask({
      question: o.q,
      left,
      right,
      correctLinks,
      solution: o.pairs.map(([l, r]) => `${l} → ${r}`).join('; '),
      explanation: o.explanation,
      instruction:
        o.instruction ??
        'Tippe links einen Eintrag, dann rechts die passende Angabe. Eine Angabe rechts bleibt übrig.',
      fachwissen: o.fachwissen,
      dedupeKey: `ph:k9n:${o.key}`,
    })
  }

interface CauseInput {
  key: string
  q: string
  pairs: ReadonlyArray<readonly [string, string]>
  extra: string
  leftTitle: string
  rightTitle: string
  explanation: string
  fachwissen: Fachwissen
  instruction?: string
}

const cause =
  (o: CauseInput): Gen =>
  (rng) => {
    const left = o.pairs.map(([l], i) => ({ id: `c${i}`, label: l }))
    const rightCore = o.pairs.map(([, r], i) => ({ id: `e${i}`, label: r }))
    const right = shuf(rng, [...rightCore, { id: 'ex', label: o.extra }])
    const correctLinks: Record<string, string> = {}
    o.pairs.forEach((_, i) => {
      correctLinks[`c${i}`] = `e${i}`
    })
    return causeEffectTask({
      question: o.q,
      left,
      right,
      correctLinks,
      leftTitle: o.leftTitle,
      rightTitle: o.rightTitle,
      solution: o.pairs.map(([l, r]) => `${l} → ${r}`).join('; '),
      explanation: o.explanation,
      instruction:
        o.instruction ?? 'Tippe links eine Ursache, dann rechts die Wirkung. Eine Wirkung rechts bleibt übrig.',
      fachwissen: o.fachwissen,
      dedupeKey: `ph:k9n:${o.key}`,
    })
  }

interface SortInput {
  key: string
  q: string
  /** Etiketten in der richtigen Reihenfolge. */
  labels: string[]
  explanation: string
  fachwissen: Fachwissen
}

const sort =
  (o: SortInput): Gen =>
  (rng) =>
    dragDropSortTask({
      question: o.q,
      items: o.labels.map((label, value) => ({ label, value })),
      correctOrder: o.labels.map((_, i) => i),
      solution: o.labels.join(' → '),
      explanation: o.explanation,
      fachwissen: o.fachwissen,
      dedupeKey: `ph:k9n:${o.key}`,
      rng,
    })

interface ValueInput {
  key: string
  q: string
  value: number
  unit: string
  /** Lösungstext mit deutschem Dezimalkomma, z. B. „43,2 %“. */
  solution: string
  explanation: string
  fachwissen: Fachwissen
  eps?: number
}

const val =
  (o: ValueInput): Gen =>
  () =>
    valueTask({
      question: o.q,
      answerKind: Number.isInteger(o.value) ? 'integer' : 'decimal',
      unit: o.unit,
      value: o.value,
      solution: o.solution,
      explanation: o.explanation,
      fachwissen: o.fachwissen,
      dedupeKey: `ph:k9n:${o.key}`,
      ...(o.eps !== undefined ? { eps: o.eps } : {}),
    })

interface BarInput {
  key: string
  q: string
  categories: string[]
  data: number[]
  yMax: number
  step: number
  yLabel: string
  solution: string
  explanation: string
  fachwissen: Fachwissen
}

const bars =
  (o: BarInput): Gen =>
  () => ({
    ...barChartTask({
      question: o.q,
      categories: o.categories,
      data: o.data,
      yMax: o.yMax,
      step: o.step,
      yLabel: o.yLabel,
      solution: o.solution,
      explanation: o.explanation,
      dedupeKey: `ph:k9n:${o.key}`,
    }),
    fachwissen: o.fachwissen,
  })

interface MeterInput {
  key: string
  q: string
  instrument: 'voltmeter' | 'amperemeter'
  mode: 'read' | 'set'
  min: number
  max: number
  majorStep: number
  minorStep: number
  unit: string
  value: number
  range?: string
  solution: string
  explanation: string
  fachwissen: Fachwissen
}

const meter =
  (o: MeterInput): Gen =>
  () =>
    withFw(
      meterReadTask({
        question: o.q,
        instrument: o.instrument,
        mode: o.mode,
        min: o.min,
        max: o.max,
        majorStep: o.majorStep,
        minorStep: o.minorStep,
        unit: o.unit,
        value: o.value,
        ...(o.range ? { range: o.range } : {}),
        solution: o.solution,
        explanation: o.explanation,
        dedupeKey: `ph:k9n:${o.key}`,
      }),
      o.fachwissen,
    )

// ─── 1) Alpha-, Beta-, Gammastrahlung ────────────────────────────────────────

const FW_ST = {
  magnet: fw(
    'Ein Magnetfeld übt eine Kraft auf bewegte elektrische Ladungen aus; die Richtung der Ablenkung hängt vom Vorzeichen der Ladung ab. Alphateilchen sind zweifach positiv geladene Heliumkerne, Betateilchen sind Elektronen, Gammastrahlung ist elektromagnetische Strahlung wie Licht, nur energiereicher.',
    'Radioaktivität',
    'Radioaktivit%C3%A4t',
  ),
  reichweite: fw(
    'Die Reichweite ist die Strecke, nach der die Teilchen einer Strahlung in einem Stoff vollständig abgebremst sind. Sie ist umso kleiner, je schneller die Teilchen ihre Energie an den Stoff abgeben, zum Beispiel durch Ionisation der Luftatome entlang ihres Weges. Ein Zählrohr registriert nur Strahlung, die sein Fenster tatsächlich erreicht.',
    'Alphastrahlung',
    'Alphastrahlung',
  ),
  ionisation: fw(
    'Strahlung, die aus Atomen Elektronen herauslösen kann, heißt ionisierende Strahlung; es entstehen positive Ionen und freie Elektronen. Geladene Ionen und Elektronen lassen sich durch eine elektrische Spannung beschleunigen. Die Energie, die ein Teilchen dabei an den Stoff abgibt, fehlt ihm anschließend für den weiteren Weg.',
    'Ionisierende Strahlung',
    'Ionisierende_Strahlung',
  ),
  zaehlrohr: fw(
    'Ein Geiger-Müller-Zählrohr besteht aus einem Metallzylinder, in dessen Achse ein dünner Draht verläuft; dazwischen liegt eine Hochspannung. Der Zylinder ist mit einem Gas bei niedrigem Druck gefüllt, ein angeschlossenes Zählgerät registriert die Impulse.',
    'Geiger-Müller-Zählrohr',
    'Geiger-M%C3%BCller-Z%C3%A4hlrohr',
  ),
  nullrate: fw(
    'Die Zählrate ist die Zahl der Impulse je Messdauer. Die Zählrate, die man ohne Präparat misst, heißt Nullrate. Für die Strahlung eines Präparats gilt: Nettozählrate = Bruttozählrate − Nullrate.',
  ),
  fenster: fw(
    'Damit ein Zählrohr Strahlung nachweisen kann, muss die Strahlung zuerst durch die Wand oder das Fenster des Zählrohrs hindurch und in das Zählgas gelangen. Das Fenster ist die Stelle der Wand, die für die Strahlung am durchlässigsten gebaut ist; es besteht zum Beispiel aus Glimmer.',
    'Geiger-Müller-Zählrohr',
    'Geiger-M%C3%BCller-Z%C3%A4hlrohr',
  ),
  absorber: fw(
    'Zur Untersuchung einer Strahlung stellt man Absorber wie Papier, Aluminiumblech oder Blei zwischen Präparat und Zählrohr und vergleicht die Zählraten mit und ohne Absorber. Wie stark ein Absorber die Strahlung schwächt, hängt von der Strahlungsart, vom Material und von der Dicke ab.',
    'Radioaktivität',
    'Radioaktivit%C3%A4t',
  ),
  halbwertsdicke: fw(
    'Gammastrahlung wird beim Durchgang durch Material schichtweise geschwächt: Nach jeder Halbwertsdicke ist nur noch die Hälfte der Strahlung vorhanden. Die Halbwertsdicke hängt vom Material und von der Energie der Strahlung ab.',
    'Gammastrahlung',
    'Gammastrahlung',
  ),
  schutz: fw(
    'Im Strahlenschutz gelten vier Regeln: Abstand zur Quelle halten, die Aufenthaltsdauer kurz halten, die Strahlung abschirmen und keine radioaktiven Stoffe in den Körper aufnehmen. Jede dieser Regeln setzt an einer anderen Stelle zwischen Quelle und Körper an.',
    'Strahlenschutz',
    'Strahlenschutz',
  ),
  gefahr: fw(
    'Von äußerer Bestrahlung spricht man, wenn die Quelle außerhalb des Körpers bleibt, von Inkorporation, wenn radioaktive Stoffe durch Einatmen oder Verschlucken in den Körper gelangen. Wie schädlich eine Strahlung für Gewebe ist, hängt davon ab, wie viel Energie sie auf welcher Strecke im Gewebe abgibt.',
    'Alphastrahlung',
    'Alphastrahlung',
  ),
  anwendung: fw(
    'Welche Strahlungsart sich für eine technische Anwendung eignet, folgt aus ihrer Durchdringungsfähigkeit: Sie muss das Material durchdringen können, soll aber nicht weiter reichen als nötig. Bei Dickenmessungen vergleicht man die Zählrate hinter dem Material mit der Zählrate davor; ein Ionisationsrauchmelder misst den kleinen Strom, den die ionisierte Luft zwischen zwei Elektroden leitet.',
  ),
} as const

const strahlung: Topic['generate'] = mixedVariants(
  (rng) => ({
    ...classifySlotsTask(rng, {
      question:
        'Ein Strahlenbündel läuft durch ein Magnetfeld, das senkrecht zur Strahlrichtung steht. Welche Strahlung wird dabei abgelenkt, welche läuft geradeaus weiter?',
      slotLabels: ['Wird abgelenkt', 'Läuft geradeaus'],
      itemLabels: ['Alphastrahlung', 'Betastrahlung', 'Gammastrahlung', 'Röntgenstrahlung', 'Sichtbares Licht'],
      correctSlots: [0, 0, 1, 1, 1],
      solution:
        'Abgelenkt: Alphastrahlung, Betastrahlung; geradeaus: Gammastrahlung, Röntgenstrahlung, sichtbares Licht',
      explanation:
        'Ein Magnetfeld lenkt nur bewegte elektrische Ladungen ab. Alpha- und Betateilchen sind geladen und weichen in entgegengesetzte Richtungen aus, Alphateilchen wegen ihrer größeren Masse weniger stark. Gammastrahlung, Röntgenstrahlung und Licht sind elektromagnetische Strahlung ohne Ladung und laufen geradeaus.',
      fachwissen: FW_ST.magnet,
      instruction: 'Ziehe jede Strahlungsart in die passende Kategorie.',
    }),
    dedupeKey: 'ph:k9n:st-magnetfeld-klassifizieren',
  }),
  mc({
    key: 'st-alpha-abstand-8cm',
    q: 'Ein Alphastrahler liegt 8 cm vor dem Fenster eines Zählrohrs. Das Zählrohr zeigt nur die Nullrate an. Schiebt man das Präparat auf 1 cm heran, steigt die Zählrate stark an. Wie erklärst du das?',
    correct: 'Die Alphateilchen haben in Luft nur wenige Zentimeter Reichweite und erreichen das Fenster aus 8 cm nicht.',
    wrong: [
      'Alphastrahlung trägt keine Ladung und ionisiert das Zählgas deshalb nicht.',
      'Alphastrahlung ist so energiereich, dass sie in Luft nie vollständig aufgehalten wird; das Zählrohr ist aber zu träge.',
      'Das Erdmagnetfeld lenkt die Alphateilchen auf dem langen Weg vom Fenster weg.',
    ],
    explanation:
      'Alphateilchen ionisieren die Luft entlang ihres Weges sehr stark und verlieren dabei schnell ihre Energie. Nach wenigen Zentimetern sind sie gestoppt, deshalb erreicht aus 8 cm kein Teilchen mehr das Fenster. Die Ablenkung im Erdmagnetfeld ist dagegen vernachlässigbar.',
    fachwissen: FW_ST.reichweite,
  }),
  mc({
    key: 'st-nachweis-ionisation',
    q: 'Warum kann man radioaktive Strahlung mit einem Geiger-Müller-Zählrohr nachweisen?',
    correct: 'Die Strahlung ionisiert das Gas im Zählrohr, und die entstehenden Ladungen erzeugen einen kurzen Stromstoß.',
    wrong: [
      'Die Strahlung macht das Gas im Zählrohr selbst radioaktiv, und das Zählgerät misst diese Aktivität.',
      'Die Strahlung erhitzt das Gas im Zählrohr, und das Zählgerät misst die Temperaturänderung.',
      'Die Strahlung lädt die Metallwand auf, bis sie sich als Funke entlädt.',
    ],
    explanation:
      'Jedes eindringende Teilchen ionisiert Atome des Füllgases. Die freien Ladungen werden durch die Hochspannung beschleunigt und erzeugen einen Stromstoß, den das Zählgerät als einen Impuls zählt. Das Gas wird dabei nicht radioaktiv, und eine Erwärmung ist nicht messbar.',
    fachwissen: FW_ST.ionisation,
  }),
  sort({
    key: 'st-ablauf-zaehlrohr',
    q: 'Ordne den Vorgang in einem Geiger-Müller-Zählrohr in der Reihenfolge, in der er abläuft.',
    labels: [
      'Ein Teilchen der Strahlung dringt in das Zählrohr ein.',
      'Es ionisiert Atome des Füllgases: Elektronen und positive Ionen entstehen.',
      'Die Hochspannung beschleunigt die Ladungen, es werden weitere Atome ionisiert (Lawine).',
      'Ein kurzer Stromstoß fließt durch das Zählrohr.',
      'Das Zählgerät registriert einen Impuls, im Lautsprecher knackt es.',
    ],
    explanation:
      'Am Anfang steht die Ionisation durch das eindringende Teilchen. Die Hochspannung verstärkt die wenigen Ladungen zu einer Lawine, der Stromstoß wird gezählt. So entsteht pro Teilchen ein Impuls.',
    fachwissen: FW_ST.zaehlrohr,
  }),
  val({
    key: 'st-nettozaehlrate',
    q: 'Ein Zählrohr registriert in 5 Minuten mit einem Präparat 1 850 Impulse. Ohne Präparat misst man die Nullrate 24 Impulse pro Minute. Wie groß ist die Nettozählrate des Präparats?',
    value: 346,
    unit: 'Impulse/min',
    solution: '346 Impulse pro Minute',
    explanation:
      'Die Bruttozählrate beträgt 1 850 Impulse / 5 min = 370 Impulse pro Minute. Davon zieht man die Nullrate ab: 370 − 24 = 346 Impulse pro Minute.',
    fachwissen: FW_ST.nullrate,
  }),
  bars({
    key: 'st-balken-beta-absorber',
    q: 'Ein Betastrahler wird in festem Abstand vor ein Zählrohr gestellt. Die Nullrate beträgt 20 Impulse pro Minute. Gemessen werden die Bruttozählraten (Impulse pro Minute): ohne Absorber 420, mit Papier 380, mit 3 mm Aluminium 60, mit 5 mm Blei 20. Trage für jeden Fall die Nettozählrate ein.',
    categories: ['ohne', 'Papier', '3 mm Alu', '5 mm Blei'],
    data: [400, 360, 40, 0],
    yMax: 400,
    step: 40,
    yLabel: 'Nettozählrate (1/min)',
    solution: 'ohne 400, Papier 360, Aluminium 40, Blei 0 Impulse pro Minute',
    explanation:
      'Von jeder Bruttozählrate wird die Nullrate 20 Impulse pro Minute abgezogen: 420 − 20 = 400, 380 − 20 = 360, 60 − 20 = 40 und 20 − 20 = 0. Papier schwächt Betastrahlung kaum, einige Millimeter Aluminium lassen nur noch einen kleinen Rest durch, und Blei hält sie ganz auf.',
    fachwissen: FW_ST.absorber,
  }),
  mc({
    key: 'st-messreihe-papier-alpha',
    q: 'Ein Präparat liegt 2 cm vor einem Zählrohr. Nettozählraten in Impulsen pro Minute: ohne Absorber 600, mit Papier 3, mit 3 mm Aluminium 0, mit 2 cm Blei 0. Welche Strahlung sendet das Präparat aus?',
    correct: 'Alphastrahlung, denn schon das Papier hält sie fast vollständig auf.',
    wrong: [
      'Betastrahlung, denn das Papier hält sie fast vollständig auf und Aluminium ebenfalls.',
      'Gammastrahlung, denn mit zunehmender Dicke des Absorbers sinkt die Zählrate immer weiter.',
      'Alpha- und Gammastrahlung, denn Blei hält Gammastrahlung vollständig auf.',
    ],
    explanation:
      'Fällt die Zählrate schon hinter einem Blatt Papier fast auf null, sind es Alphateilchen. Betastrahlung würde das Papier größtenteils durchdringen, Gammastrahlung auch Aluminium. Auch Blei hält Gammastrahlung nie ganz auf, und hier bleibt hinter dem Papier ohnehin kein Rest übrig.',
    fachwissen: FW_ST.absorber,
  }),
  multi({
    key: 'st-messreihe-gamma-blei',
    q: 'Ein Präparat liegt 30 cm vor einem Zählrohr. Nettozählraten in Impulsen pro Minute: ohne Absorber 300, mit Papier 298, mit 3 mm Aluminium 292, mit 1 cm Blei 150, mit 4 cm Blei 19. Welche Aussagen sind richtig?',
    correct: [
      'Das Präparat sendet überwiegend Gammastrahlung aus.',
      'Papier und dünnes Aluminium schwächen die Strahlung kaum.',
      'Auch 4 cm Blei halten die Strahlung nicht völlig auf, sie wird nur geschwächt.',
    ],
    wrong: [
      'Das Präparat ist ein Alphastrahler, weil Blei die Zählrate senkt.',
      'Schon 1 cm Blei hält die Strahlung vollständig auf.',
      'Da Papier die Zählrate kaum ändert, sendet das Präparat Betastrahlung aus.',
    ],
    explanation:
      'Papier und 3 mm Aluminium ändern die Zählrate kaum, das schließt Alpha- und Betastrahlung aus. Blei schwächt die Strahlung schrittweise (300, 150, 19), hält sie aber nicht vollständig auf, das ist typisch für Gammastrahlung. Alphateilchen kämen aus 30 cm Abstand nicht bis zum Zählrohr.',
    fachwissen: FW_ST.absorber,
  }),
  cause({
    key: 'st-strahlenschutz-massnahme',
    q: 'Beim Umgang mit einer Gammaquelle im Praktikum gelten Schutzregeln. Ordne jeder Maßnahme ihre Wirkung zu.',
    pairs: [
      ['Du stellst dich in größerem Abstand zur Quelle auf', 'Es trifft weniger Strahlung auf deinen Körper'],
      ['Du hältst dich nur kurz in der Nähe der Quelle auf', 'Du nimmst insgesamt weniger Strahlung auf'],
      ['Eine dicke Bleiwand steht zwischen dir und der Quelle', 'Die Gammastrahlung wird stark geschwächt'],
      ['Du isst und trinkst nicht im Raum mit offenen Präparaten', 'Es gelangen keine radioaktiven Stoffe in den Körper'],
    ],
    extra: 'Die Quelle sendet weniger Strahlung aus',
    leftTitle: 'Maßnahme',
    rightTitle: 'Wirkung',
    explanation:
      'Abstand, kurze Aufenthaltsdauer und Abschirmung verringern, wie viel Strahlung den Körper erreicht. Nicht essen und trinken verhindert das Aufnehmen radioaktiver Stoffe. Auf die Strahlung, die die Quelle selbst aussendet, hat keine dieser Maßnahmen einen Einfluss.',
    fachwissen: FW_ST.schutz,
  }),
  multi({
    key: 'st-alpha-gefaehrdung',
    q: 'Welche Aussagen zur Gefährdung durch Alphastrahlung sind richtig?',
    correct: [
      'Eine Alphaquelle außerhalb des Körpers wird schon von der äußeren Hautschicht abgefangen.',
      'Ein eingeatmeter Alphastrahler gibt seine Energie auf kleinster Strecke an das Gewebe ab.',
      'Alphastrahlung ionisiert pro Wegstrecke stärker als Beta- oder Gammastrahlung.',
    ],
    wrong: [
      'Wegen ihrer kurzen Reichweite ist Alphastrahlung grundsätzlich ungefährlich.',
      'Gammastrahlung ionisiert pro Wegstrecke stärker als Alphastrahlung, weil sie weiter kommt.',
      'Ein Alphapräparat darf mit bloßen Fingern angefasst werden, weil es kaum ionisiert.',
    ],
    explanation:
      'Die kurze Reichweite schützt nur, solange die Quelle außerhalb des Körpers bleibt. Im Gewebe wird die gesamte Energie auf winziger Strecke abgegeben, das bedeutet starke Ionisation. Gammastrahlung kommt weit, ionisiert aber pro Wegstrecke nur schwach.',
    fachwissen: FW_ST.gefahr,
  }),
  val({
    key: 'st-halbwertsdicke-blei',
    q: 'Eine Bleischicht der Dicke 1,2 cm lässt von einem Gammastrahl nur die Hälfte durch. Wie viel Prozent der Strahlung kommen hinter einer 2,4 cm dicken Bleiplatte noch an?',
    value: 25,
    unit: '%',
    solution: '25 %',
    explanation:
      '2,4 cm sind zwei Schichten zu je 1,2 cm. Jede Schicht halbiert die Strahlung: 100 % → 50 % → 25 %.',
    fachwissen: FW_ST.halbwertsdicke,
  }),
  mc({
    key: 'st-nullrate-ohne-praeparat',
    q: 'Ein Schüler misst eine Minute lang ohne Präparat mit einem Zählrohr und erhält 30 Impulse. Wie ist das zu erklären?',
    correct: 'Das Zählrohr registriert natürliche Umgebungsstrahlung, zum Beispiel kosmische Strahlung und Strahlung aus Gestein.',
    wrong: [
      'Das Zählgerät ist defekt und muss ausgetauscht werden.',
      'Strahlung aus früheren Messungen ist noch im Zählrohr gespeichert.',
      'Die Hochspannung am Zählrohr erzeugt selbst radioaktive Strahlung.',
    ],
    explanation:
      'Überall gibt es natürliche Strahlung, die das Zählrohr gelegentlich auslöst. Diese Nullrate wird bei Messungen an Präparaten abgezogen. Ein Defekt ist nicht nötig, und früher gemessene Strahlung bleibt nicht im Zählrohr zurück.',
    fachwissen: FW_ST.nullrate,
  }),
  mc({
    key: 'st-zaehlrohr-fenster',
    q: 'Ein Zählrohr zum Nachweis von Alphastrahlung hat vorne ein sehr dünnes Glimmerfenster. Wozu dient es?',
    correct: 'Alphateilchen werden schon von dünnen Schichten gestoppt und kommen nur durch ein sehr dünnes Fenster ins Zählgas.',
    wrong: [
      'Das dünne Fenster schützt das Zählgas vor Betastrahlung, die sonst die Messung stört.',
      'Das Fenster macht aus Alphastrahlung Gammastrahlung, die das Zählrohr besser nachweist.',
      'Ein dünnes Fenster lässt die Alphastrahlung besser entweichen, damit die Hochspannung nicht überlastet wird.',
    ],
    explanation:
      'Hätte das Zählrohr eine dicke Wand, würden die Alphateilchen darin stecken bleiben, bevor sie das Zählgas erreichen. Nur mit einem Fenster von wenigen hundertstel Millimetern kommen sie hinein und lösen Impulse aus.',
    fachwissen: FW_ST.fenster,
  }),
  pairs({
    key: 'st-anwendungen-strahlungsart',
    q: 'Ordne jeder Anwendung die Strahlungsart zu, die dafür geeignet ist.',
    pairs: [
      ['Ionisationsrauchmelder: Die Luft in einer kleinen Kammer wird ionisiert, die Strahlung verlässt das Gerät nicht', 'Alphastrahlung'],
      ['Dickenmessung von Papierbahnen: Die Strahlung durchdringt das Papier teilweise, die Zählrate hängt von der Dicke ab', 'Betastrahlung'],
      ['Durchleuchten einer dicken Stahlschweißnaht auf Risse', 'Gammastrahlung'],
    ],
    extra: 'Ultraviolettstrahlung',
    explanation:
      'Im Rauchmelder darf die Strahlung nach wenigen Zentimetern gestoppt sein, aber stark ionisieren: Alphastrahlung. Dünne Papierbahnen lassen Betastrahlung zum Teil durch, und der Anteil hängt von der Dicke ab. Nur Gammastrahlung durchdringt dicke Stahlteile genügend.',
    fachwissen: FW_ST.anwendung,
  }),
)

// ─── 2) Solarzelle und Windrad ───────────────────────────────────────────────

const FW_SO = {
  leistung: fw(
    'Die elektrische Leistung eines Solarmoduls ist P = η · E · A mit dem Wirkungsgrad η, der Bestrahlungsstärke E (Strahlungsleistung je Quadratmeter) und der Modulfläche A. Handelsübliche Siliziummodule erreichen einen Wirkungsgrad von etwa 18 % bis 22 %.',
  ),
  bedeckt: fw(
    'Bei bedecktem Himmel kommt nur diffuses Licht an, die Bestrahlungsstärke ist dann deutlich kleiner als bei klarem Himmel. Die Leistung eines Solarmoduls ist P = η · E · A mit dem Wirkungsgrad η, der Bestrahlungsstärke E und der Modulfläche A.',
  ),
  nennleistung: fw(
    'Die Nennleistung einer Anlage wird in kWp (Kilowatt Peak) angegeben und gilt für 1 000 W/m² Bestrahlungsstärke bei 25 °C Zelltemperatur. In Deutschland liefert eine gut ausgerichtete Anlage im Jahr je kWp Nennleistung etwa 900 kWh bis 1 150 kWh. Der Ertrag einer Anlage ist das Produkt aus Nennleistung und Ertrag je kWp.',
    'Photovoltaik',
    'Photovoltaik',
  ),
  zellspannung: fw(
    'Mehrere Solarzellen werden zu Modulen verschaltet, um höhere Spannungen oder Stromstärken zu erhalten, entweder in Reihe oder parallel. Die Spannung einer einzelnen Zelle hängt vom Halbleitermaterial ab und nicht von der Größe der Zelle; die Stromstärke wächst mit der beleuchteten Fläche.',
    'Solarzelle',
    'Solarzelle',
  ),
  leerlauf: fw(
    'Die Leerlaufspannung ist die Spannung an einer beleuchteten Solarzelle, an die kein Verbraucher angeschlossen ist. Ein Spannungsmesser hat einen so großen Widerstand, dass durch ihn praktisch kein Strom fließt.',
  ),
  licht: fw(
    'Der Kurzschlussstrom ist die Stromstärke, die fließt, wenn die beleuchtete Zelle nur über ein Amperemeter kurzgeschlossen ist. Das Licht setzt in der Zelle Ladungsträger frei; wie viele es je Sekunde sind, hängt von der Menge des einfallenden Lichts ab.',
  ),
  kennlinie: fw(
    'Die Kennlinie einer beleuchteten Solarzelle zeigt die Stromstärke I in Abhängigkeit von der Spannung U. Bei U = 0 fließt der Kurzschlussstrom, bei I = 0 liegt die Leerlaufspannung an. Die abgegebene Leistung ist P = U · I; der Punkt maximaler Leistung (Maximum Power Point) ist der Betriebspunkt mit dem größten Produkt aus U und I.',
    'Solarzelle',
    'Solarzelle',
  ),
  reihe: fw(
    'Bei einer Reihenschaltung fließt durch alle Bauteile derselbe Strom. Eine Solarzelle liefert umso weniger Strom, je weniger Licht sie erhält. Module enthalten deshalb Bypassdioden, die stark abgeschattete Teile überbrücken.',
    'Photovoltaik',
    'Photovoltaik',
  ),
  jahresgang: fw(
    'Die Höhe des Sonnenstands und die Länge des Tages ändern sich im Jahresverlauf. Die Leistung einer Siliziumzelle hängt außerdem von der Temperatur ab: Bei steigender Temperatur sinkt sie um etwa 0,3 % bis 0,5 % je Kelvin.',
    'Photovoltaik',
    'Photovoltaik',
  ),
  ertrag: fw(
    'Der Ertrag einer Anlage ist E = P_Nenn · t_Voll. Dabei sind die Volllaststunden t_Voll die Zeit, in der die Anlage bei ihrer Nennleistung dieselbe Energie liefern würde, wie sie in der betrachteten Zeitspanne tatsächlich geliefert hat.',
  ),
  windleistung: fw(
    'Eine Leistungskurve ist ein Diagramm oder eine Tabelle, die für verschiedene Windgeschwindigkeiten v die abgegebene Leistung P einer Windkraftanlage angibt. Proportional heißt: Verdoppelt sich v, so verdoppelt sich auch P; bei anderen Zusammenhängen ändert sich P im anderen Verhältnis als v.',
  ),
  regelung: fw(
    'Die Nennleistung ist die größte Leistung, für die Generator und Turm einer Windkraftanlage ausgelegt sind. In der Leistungskurve unterscheidet man die Einschaltgeschwindigkeit, ab der die Anlage Strom liefert, die Nennwindgeschwindigkeit und die Abschaltgeschwindigkeit bei Sturm.',
    'Windkraftanlage',
    'Windkraftanlage',
  ),
  volllast: fw(
    'Die Volllaststunden einer Windkraftanlage ergeben sich aus E / P_Nenn. Sie geben an, wie lange die Anlage bei Nennleistung laufen müsste, um dieselbe Energie zu liefern. Ein Jahr hat 8 760 Stunden.',
    'Windenergie',
    'Windenergie',
  ),
  kette: fw(
    'Eine Windkraftanlage besteht aus Rotor mit Rotorblättern, Welle, meist einem Getriebe, dem Generator und einem Transformator. Der Generator wandelt Bewegungsenergie in elektrische Energie um, der Transformator ändert die Höhe einer Wechselspannung.',
    'Windkraftanlage',
    'Windkraftanlage',
  ),
  vergleich: fw(
    'Solarzellen und Windräder nutzen unterschiedliche Energiequellen: die Strahlungsenergie des Sonnenlichts bzw. die Bewegungsenergie der strömenden Luft. Wann sie Strom liefern, hängt von Tageszeit, Jahreszeit und Wetter ab.',
    'Windenergie',
    'Windenergie',
  ),
} as const

const solar: Topic['generate'] = mixedVariants(
  val({
    key: 'so-modulleistung-klar',
    q: 'Ein Solarmodul hat die Fläche 1,7 m² und den Wirkungsgrad 20 %. Es wird senkrecht mit der Bestrahlungsstärke 1 000 W/m² bestrahlt. Wie groß ist seine elektrische Leistung?',
    value: 340,
    unit: 'W',
    solution: '340 W',
    explanation:
      'Die Strahlungsleistung auf das Modul beträgt 1 000 W/m² · 1,7 m² = 1 700 W. Davon werden 20 % in elektrische Leistung umgewandelt: 0,20 · 1 700 W = 340 W.',
    fachwissen: FW_SO.leistung,
  }),
  val({
    key: 'so-modulleistung-bedeckt',
    q: 'An einem Tag mit gleichmäßig bedecktem Himmel beträgt die Bestrahlungsstärke nur 200 W/m². Ein Solarmodul hat die Fläche 1,7 m² und den Wirkungsgrad 20 %. Wie groß ist seine elektrische Leistung?',
    value: 68,
    unit: 'W',
    solution: '68 W',
    explanation:
      'Die Strahlungsleistung auf das Modul beträgt 200 W/m² · 1,7 m² = 340 W. Davon werden 20 % genutzt: 0,20 · 340 W = 68 W. Das ist nur ein Fünftel der Leistung bei klarem Himmel.',
    fachwissen: FW_SO.bedeckt,
  }),
  val({
    key: 'so-jahresertrag-kwp',
    q: 'Auf einem Dach in Sachsen steht eine Photovoltaikanlage mit der Nennleistung 8 kWp. Pro kWp Nennleistung rechnet man mit 950 kWh Jahresertrag. Wie viel elektrische Energie liefert die Anlage im Jahr?',
    value: 7600,
    unit: 'kWh',
    solution: '7 600 kWh',
    explanation: 'Der Jahresertrag ist 8 · 950 kWh = 7 600 kWh.',
    fachwissen: FW_SO.nennleistung,
  }),
  meter({
    key: 'so-voltmeter-leerlauf',
    q: 'Eine beleuchtete Siliziumzelle ist nur an ein Voltmeter angeschlossen, es fließt also praktisch kein Strom. Lies die Leerlaufspannung ab.',
    instrument: 'voltmeter',
    mode: 'read',
    min: 0,
    max: 1,
    majorStep: 0.2,
    minorStep: 0.05,
    unit: 'V',
    value: 0.55,
    range: 'Messbereich 0 … 1 V',
    solution: '0,55 V',
    explanation:
      'Zwischen zwei Zahlenmarken (Abstand 0,2 V) ist die Skala in vier gleiche Abschnitte geteilt, ein Abschnitt steht also für 0,05 V. Der Zeiger steht drei Abschnitte hinter der 0,4: 0,55 V.',
    fachwissen: FW_SO.leerlauf,
  }),
  meter({
    key: 'so-amperemeter-kurzschluss',
    q: 'Eine beleuchtete Solarzelle ist nur über ein Amperemeter kurzgeschlossen. Lies die Kurzschlussstromstärke ab.',
    instrument: 'amperemeter',
    mode: 'read',
    min: 0,
    max: 0.6,
    majorStep: 0.1,
    minorStep: 0.02,
    unit: 'A',
    value: 0.38,
    range: 'Messbereich 0 … 0,6 A',
    solution: '0,38 A',
    explanation:
      'Zwischen zwei Zahlenmarken (Abstand 0,1 A) ist die Skala in fünf gleiche Abschnitte geteilt, ein Abschnitt steht also für 0,02 A. Der Zeiger steht vier Abschnitte hinter der 0,3: 0,38 A.',
    fachwissen: FW_SO.licht,
  }),
  meter({
    key: 'so-amperemeter-halbes-licht',
    q: 'Bei voller Beleuchtung zeigt das Amperemeter an einer kurzgeschlossenen Solarzelle 0,48 A. Nun wird die Zelle nur noch mit der halben Bestrahlungsstärke beleuchtet. Stelle den Zeiger auf die Stromstärke ein, die dann etwa angezeigt wird.',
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
      'Der Kurzschlussstrom ist proportional zur Bestrahlungsstärke, bei halbem Licht fließt also die halbe Stromstärke: 0,48 A / 2 = 0,24 A. Zwischen zwei Zahlenmarken (0,1 A) ist die Skala in fünf Abschnitte zu je 0,02 A geteilt, die 0,24 A liegen also zwei Abschnitte hinter der 0,2.',
    fachwissen: FW_SO.licht,
  }),
  val({
    key: 'so-reihe-36-zellen',
    q: 'Ein Solarmodul für einen Campingbus besteht aus 36 gleichen Zellen, die in Reihe geschaltet sind. Jede Zelle liefert die Spannung 0,5 V. Welche Spannung liefert das Modul?',
    value: 18,
    unit: 'V',
    solution: '18 V',
    explanation: 'Bei einer Reihenschaltung addieren sich die Spannungen: 36 · 0,5 V = 18 V.',
    fachwissen: FW_SO.zellspannung,
  }),
  mc({
    key: 'so-parallel-zwei-zellen',
    q: 'Zwei gleiche Solarzellen liefern bei derselben Beleuchtung jeweils die Spannung 0,5 V und den Strom 2 A. Sie werden parallel geschaltet. Welche Spannung und Stromstärke liefert die Schaltung?',
    correct: '0,5 V und 4 A',
    wrong: ['1,0 V und 2 A', '1,0 V und 4 A', '0,5 V und 2 A'],
    explanation:
      'Bei einer Parallelschaltung liegt an beiden Zellen dieselbe Spannung, 0,5 V. Die Stromstärken addieren sich: 2 A + 2 A = 4 A. Bei einer Reihenschaltung wäre es umgekehrt: 1,0 V und 2 A.',
    fachwissen: FW_SO.zellspannung,
  }),
  mc({
    key: 'so-kennlinie-maximalpunkt',
    q: 'Für eine Solarzelle werden Spannung U und Stromstärke I gemessen: bei 0,20 V sind es 2,99 A, bei 0,40 V sind es 2,90 A, bei 0,45 V sind es 2,70 A und bei 0,55 V sind es 1,20 A. Bei welcher dieser Spannungen gibt die Zelle die größte Leistung ab?',
    correct: '0,45 V',
    wrong: ['0,20 V', '0,40 V', '0,55 V'],
    explanation:
      'Die Leistung ist P = U · I: 0,20 V · 2,99 A ≈ 0,60 W, 0,40 V · 2,90 A = 1,16 W, 0,45 V · 2,70 A ≈ 1,22 W und 0,55 V · 1,20 A = 0,66 W. Der größte Wert liegt bei 0,45 V, kurz vor dem steilen Abfall des Stromes.',
    fachwissen: FW_SO.kennlinie,
  }),
  mc({
    key: 'so-verschattung-reihe',
    q: 'In einem Solarmodul sind viele Zellen in Reihe geschaltet. Eine einzige Zelle wird von einem Blatt vollständig abgeschattet. Was geschieht mit der Stromstärke im ganzen Strang?',
    correct: 'Sie sinkt stark, weil die abgeschattete Zelle nur wenig Strom liefert und den Strom aller Zellen begrenzt.',
    wrong: [
      'Sie bleibt gleich, weil die übrigen Zellen den Ausfall einer Zelle ausgleichen.',
      'Sie sinkt nur um den Anteil dieser einen Zelle, bei 60 Zellen also um etwa 1/60.',
      'Sie steigt, weil die abgeschattete Zelle weniger Widerstand hat.',
    ],
    explanation:
      'In einer Reihenschaltung fließt durch alle Zellen derselbe Strom. Die schwächste Zelle bestimmt, wie viel Strom fließen kann. Deshalb ist das Abschatten einer einzelnen Zelle viel gravierender, als es der Flächenanteil vermuten lässt.',
    fachwissen: FW_SO.reihe,
  }),
  mc({
    key: 'so-winter-ertrag',
    q: 'Eine Photovoltaikanlage liefert im Dezember viel weniger Energie als im Juni. Was ist der Hauptgrund?',
    correct: 'Die Sonne steht tiefer und scheint kürzer, deshalb fällt weniger Strahlungsenergie auf die Module.',
    wrong: [
      'Bei Kälte arbeiten die Zellen schlechter, weil ihre Spannung mit sinkender Temperatur abnimmt.',
      'Im Winter sendet die Sonne weniger Strahlung aus als im Sommer.',
      'Im Dezember ist die Erde weiter von der Sonne entfernt als im Juni.',
    ],
    explanation:
      'Der Unterschied entsteht durch den tiefen Sonnenstand, die kurzen Tage und häufigere Bewölkung. Die Sonne strahlt im Winter nicht schwächer, die Erde ist im Dezember der Sonne sogar etwas näher, und kalte Zellen haben eine etwas höhere Spannung als warme.',
    fachwissen: FW_SO.jahresgang,
  }),
  bars({
    key: 'so-balken-ertrag-monate',
    q: 'Eine Anlage in Sachsen hat die Nennleistung 6 kWp. Die Volllaststunden betragen im Dezember 20 h, im März 80 h, im Juni 150 h und im September 90 h. Trage für jeden dieser Monate den Ertrag ein.',
    categories: ['Dezember', 'März', 'Juni', 'September'],
    data: [120, 480, 900, 540],
    yMax: 900,
    step: 60,
    yLabel: 'Ertrag (kWh)',
    solution: 'Dezember 120 kWh, März 480 kWh, Juni 900 kWh, September 540 kWh',
    explanation:
      'Der Ertrag ist die Nennleistung mal die Volllaststunden: Dezember 6 kW · 20 h = 120 kWh, März 6 kW · 80 h = 480 kWh, Juni 6 kW · 150 h = 900 kWh und September 6 kW · 90 h = 540 kWh. Im Juni ist der Ertrag 7,5-mal so groß wie im Dezember.',
    fachwissen: FW_SO.ertrag,
  }),
  multi({
    key: 'so-wind-tabelle-lesen',
    q: 'Die Leistungskurve einer Windkraftanlage mit der Nennleistung 2,0 MW nennt: bei 4 m/s 0,12 MW, bei 6 m/s 0,40 MW, bei 8 m/s 0,96 MW, bei 10 m/s 1,70 MW und bei 12 m/s 2,00 MW. Welche Aussagen lassen sich aus der Tabelle ablesen?',
    correct: [
      'Von 4 m/s auf 8 m/s steigt die Leistung auf mehr als das Doppelte.',
      'Von 8 m/s auf 10 m/s nimmt die Leistung um mehr als 0,5 MW zu.',
      'Bei 6 m/s liefert die Anlage weniger als ein Viertel ihrer Nennleistung.',
    ],
    wrong: [
      'Die Leistung ist proportional zur Windgeschwindigkeit.',
      'Bei 12 m/s ist die Leistung kleiner als bei 10 m/s.',
      'Von 4 m/s auf 6 m/s steigt die Leistung um weniger als 0,1 MW.',
    ],
    explanation:
      'Von 4 m/s auf 8 m/s wächst die Windgeschwindigkeit auf das Doppelte, die Leistung aber von 0,12 MW auf 0,96 MW, also auf mehr als das Doppelte. Von 8 auf 10 m/s steigt sie um 1,70 MW − 0,96 MW = 0,74 MW. Ein Viertel der Nennleistung sind 0,5 MW, und 0,40 MW liegen darunter. Proportional wäre die Leistung nicht: Sie wächst viel stärker als die Windgeschwindigkeit.',
    fachwissen: FW_SO.windleistung,
    instruction: 'Tippe alle Aussagen, die aus der Tabelle folgen:',
  }),
  mc({
    key: 'so-wind-nennleistung-konstant',
    q: 'Eine Windkraftanlage mit der Nennleistung 2,0 MW liefert nach ihrer Leistungskurve bei 12 m/s 2,0 MW, und auch bei 16 m/s und 20 m/s sind es nur 2,0 MW. Warum steigt die Leistung bei stärkerem Wind nicht weiter?',
    correct: 'Die Rotorblätter werden aus dem Wind gedreht, damit Generator und Turm nicht überlastet werden.',
    wrong: [
      'Stärkerer Wind enthält nicht mehr Energie als Wind mit 12 m/s.',
      'Bei starkem Wind verbrauchen die Lager so viel Energie, dass der Zuwachs vollständig verloren geht.',
      'Der Turm schirmt den Rotor bei starkem Wind ab, sodass weniger Luft hindurchströmt.',
    ],
    explanation:
      'Stärkerer Wind enthält sogar viel mehr Energie. Damit die Anlage nicht beschädigt wird, stellt die Steuerung die Blätter schräg und begrenzt so die Leistung auf die Nennleistung. Erst bei Sturm schaltet die Anlage ganz ab.',
    fachwissen: FW_SO.regelung,
  }),
  val({
    key: 'so-wind-volllaststunden',
    q: 'Eine Windkraftanlage mit der Nennleistung 3 MW liefert im Jahr 7 200 MWh elektrische Energie. Wie viele Volllaststunden entspricht das?',
    value: 2400,
    unit: 'h',
    solution: '2 400 h',
    explanation:
      'Die Volllaststunden sind E / P_Nenn = 7 200 MWh / 3 MW = 2 400 h. Das sind etwa 27 % der 8 760 Stunden eines Jahres: Die Anlage liefert so viel, als ob sie nur gut ein Viertel des Jahres bei Nennleistung gelaufen wäre. Windräder an Land kommen häufig auf einige tausend Volllaststunden im Jahr.',
    fachwissen: FW_SO.volllast,
  }),
  sort({
    key: 'so-kette-windrad',
    q: 'Ordne die Stationen der Energie in einer Windkraftanlage in der Reihenfolge, in der sie durchlaufen werden.',
    labels: [
      'Bewegungsenergie der strömenden Luft',
      'Drehung des Rotors mit den Rotorblättern',
      'Drehung der Generatorwelle, meist über ein Getriebe schneller',
      'Elektrische Energie im Generator',
      'Transformator hebt die Spannung für das Netz an',
    ],
    explanation:
      'Der Wind versetzt den Rotor in Drehung. Das Getriebe überträgt die Drehung schneller auf die Generatorwelle, im Generator entsteht die elektrische Energie. Vor der Einspeisung in das Netz wird die Spannung im Transformator erhöht.',
    fachwissen: FW_SO.kette,
  }),
  (rng) => ({
    ...classifySlotsTask(rng, {
      question: 'Ordne die Eigenschaften der Solarzelle und dem Windrad zu.',
      slotLabels: ['Solarzelle', 'Windrad'],
      itemLabels: [
        'Liefert nur bei Tageslicht Strom',
        'Hat bewegte Teile: Rotor und Generator',
        'Größter Ertrag im Sommerhalbjahr',
        'Größter Ertrag im Winterhalbjahr',
        'Die Spannung entsteht in einem Halbleiter',
        'Wird bei Sturm abgeschaltet',
      ],
      correctSlots: [0, 1, 0, 1, 0, 1],
      solution:
        'Solarzelle: nur bei Tageslicht, größter Ertrag im Sommerhalbjahr, Spannung im Halbleiter; Windrad: bewegte Teile, größter Ertrag im Winterhalbjahr, Abschaltung bei Sturm',
      explanation:
        'Die Solarzelle wandelt Licht im Halbleiter direkt um und liefert im Sommer am meisten. Das Windrad hat Rotor und Generator, liefert in Deutschland im Winter mehr und wird bei Sturm zum Schutz abgeschaltet. Deshalb ergänzen sich beide im Jahresverlauf.',
      fachwissen: FW_SO.vergleich,
      instruction: 'Ziehe jede Eigenschaft in die passende Kategorie.',
    }),
    dedupeKey: 'ph:k9n:so-klassifizieren-solar-wind',
  }),
)

// ─── Export ──────────────────────────────────────────────────────────────────

/**
 * Szenario-Gruppen (Regel 0c): Aufgaben derselben Gruppe teilen eine Content-Identität
 * (contentIds), damit höchstens eine davon in einer Runde vorkommt (uniqueRound.taskContentIds).
 * Die dedupeKeys bleiben verschieden; jedes Thema behält mindestens 10 eindeutige Identitäten.
 */
const SCENARIO_GROUPS: Record<string, string> = {
  // strahlung
  'ph:k9n:st-nachweis-ionisation': 'k9lbw-szenario-zaehlrohr-vorgang',
  'ph:k9n:st-ablauf-zaehlrohr': 'k9lbw-szenario-zaehlrohr-vorgang',
  'ph:k9n:st-messreihe-gamma-blei': 'k9lbw-szenario-gamma-blei',
  'ph:k9n:st-halbwertsdicke-blei': 'k9lbw-szenario-gamma-blei',
  'ph:k9n:st-nettozaehlrate': 'k9lbw-szenario-nettozaehlrate',
  'ph:k9n:st-balken-beta-absorber': 'k9lbw-szenario-nettozaehlrate',
  // solar
  'ph:k9n:so-modulleistung-klar': 'k9lbw-szenario-modul-17m2',
  'ph:k9n:so-modulleistung-bedeckt': 'k9lbw-szenario-modul-17m2',
  'ph:k9n:so-amperemeter-kurzschluss': 'k9lbw-szenario-kurzschlussstrom',
  'ph:k9n:so-amperemeter-halbes-licht': 'k9lbw-szenario-kurzschlussstrom',
  'ph:k9n:so-winter-ertrag': 'k9lbw-szenario-pv-jahresgang',
  'ph:k9n:so-balken-ertrag-monate': 'k9lbw-szenario-pv-jahresgang',
  'ph:k9n:so-wind-tabelle-lesen': 'k9lbw-szenario-windleistungskurve',
  'ph:k9n:so-wind-nennleistung-konstant': 'k9lbw-szenario-windleistungskurve',
}

const withScenarioGroups =
  (gen: Topic['generate']): Topic['generate'] =>
  (rng) => {
    const task = gen(rng)
    const group = task.dedupeKey ? SCENARIO_GROUPS[task.dedupeKey] : undefined
    return group ? { ...task, contentIds: [...(task.contentIds ?? []), group] } : task
  }

export const PHYSIK_K9_LBW_NEU_GENERATORS: Record<string, Topic['generate']> = {
  'ph-k9-lbw-strahlung': withScenarioGroups(strahlung),
  'ph-k9-lbw-solar': withScenarioGroups(solar),
}
