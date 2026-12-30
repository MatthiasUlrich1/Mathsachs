/**
 * Geschichte Klasse 6, LB1 „Römische Zivilisation“ (Paket C): Neu-Kopien zu den neun freigegebenen Themen
 * Jahreszahlen bis Wirkung für Europa. Die Originale bleiben unverändert.
 * Belege: docs/lehrplan-mapping/geschichte-belege-c.md.
 */
import type { Rng } from '../lib/rng'
import { bioFw, classifySlotsTask, matchTermsTask, shuffleChoices, sortChronologyTask } from './biologieHelpers'
import { constitutionTask, type ConstitutionTaskInput } from './constitutionTaskHelpers'
import { historyMapTask, type HistoryMapTaskInput } from './historyMapTaskHelpers'
import { sourceAnalysisTask, type SourceAnalysisTaskInput } from './sourceAnalysisTaskHelpers'
import { causeEffectTask, choicePickTask, multiSelectTask, numberLineTask, textTask } from './taskHelpers'
import { timelineTask, type TimelineTaskInput } from './timelineTaskHelpers'
import type { Task, Topic } from './types'

type Build = (rng: Rng) => Task
/** [Schlüssel, Fachwissen (verrät die Lösung nicht), Aufgabe] */
type Item = [key: string, wissen: string, build: Build, seite?: string]

const fw = (text: string, page: string) =>
  bioFw(text, `Wikipedia: ${page}`, `https://de.wikipedia.org/wiki/${encodeURIComponent(page.replace(/ /g, '_'))}`)

function topic(name: string, page: string, items: Item[]): Topic['generate'] {
  return (rng) => {
    const [key, wissen, build, seite = page] = items[Math.floor(rng() * items.length)]!
    const dedupeKey = `ge:k6c:${name}:${key}`
    return { ...build(rng), dedupeKey, contentIds: [dedupeKey], fachwissen: fw(wissen, seite) }
  }
}

const NO_FW = bioFw('')

const mc = (question: string, correct: string, wrong: string[], explanation: string): Build => (rng) =>
  choicePickTask({ question, choices: shuffleChoices(rng, [correct, ...wrong], correct), correct, solution: correct, explanation })

const multi = (question: string, correct: string[], wrong: string[], explanation: string): Build => () =>
  multiSelectTask({ question, choices: [...correct, ...wrong], correct, solution: correct.join('; '), explanation })

const match = (question: string, pairs: [string, string][], distractor: string, explanation: string): Build => (rng) =>
  matchTermsTask(rng, {
    question,
    terms: pairs.map((p) => p[0]),
    meanings: pairs.map((p) => p[1]),
    distractor,
    solution: pairs.map((p) => `${p[0]} → ${p[1]}`).join('; '),
    explanation,
    fachwissen: NO_FW,
  })

/** Jeder Eintrag: [Aussage, Index der Gruppe]. */
const classify = (question: string, groups: string[], entries: [string, number][], explanation: string): Build => (rng) =>
  classifySlotsTask(rng, {
    question,
    slotLabels: groups,
    itemLabels: entries.map((e) => e[0]),
    correctSlots: entries.map((e) => e[1]),
    solution: groups.map((g, i) => `${g}: ${entries.filter((e) => e[1] === i).map((e) => e[0]).join(', ')}`).join('; '),
    explanation,
    fachwissen: NO_FW,
  })

/** `labels` in der richtigen Reihenfolge. */
const sort = (question: string, labels: string[], explanation: string): Build => (rng) =>
  sortChronologyTask(rng, { question, labels, solution: labels.join(' → '), explanation, fachwissen: NO_FW })

const cause = (question: string, pairs: [string, string][], explanation: string): Build => (rng) => {
  const right = shuffleChoices(rng, pairs.map((p) => p[1]), pairs[0]![1])
  return causeEffectTask({
    question,
    left: pairs.map((p, i) => ({ id: `u${i}`, label: p[0] })),
    right: right.map((label) => ({ id: `w${pairs.findIndex((p) => p[1] === label)}`, label })),
    correctLinks: Object.fromEntries(pairs.map((_, i) => [`u${i}`, `w${i}`])),
    solution: pairs.map((p) => `${p[0]} → ${p[1]}`).join('; '),
    explanation,
  })
}

const write = (question: string, accepted: string[], explanation: string): Build => () =>
  textTask({ question, accepted, solution: accepted[0]!, explanation })

const line = (question: string, min: number, max: number, step: number, value: number, solution: string, explanation: string): Build => () =>
  numberLineTask({ question, min, max, step, value, solution, explanation, labelStep: (max - min) / 5 })

const timeline = (input: TimelineTaskInput): Build => () => timelineTask(input)
const source = (input: SourceAnalysisTaskInput): Build => () => sourceAnalysisTask(input)
const map = (input: HistoryMapTaskInput): Build => () => historyMapTask(input)
const scheme = (input: ConstitutionTaskInput): Build => () => constitutionTask(input)

/** Selbst geschriebene Texte sind immer als erfunden gekennzeichnet. */
const example = (title: string) => ({
  author: 'TaskTrophy',
  title,
  year: 2026,
  reference: 'erfundener Beispieltext',
  kind: 'example' as const,
})

const translated = (author: string, title: string, year: string, reference: string) => ({
  author,
  title,
  year,
  reference,
  kind: 'translation' as const,
})

// ---------------------------------------------------------------------------
// Jahreszahlen: Merkjahre (Datum und Ereignis), Abstände, Zählweise
// ---------------------------------------------------------------------------
const JAHRESZAHLEN = topic('jahreszahlen', 'Römische Zeitrechnung', [
  [
    'strahl-merkpunkte',
    'Für die frühe Zeit Roms gibt es kaum sichere Daten. Die bekannten Jahreszahlen haben römische Gelehrte erst viel später festgelegt.',
    timeline({
      mode: 'place',
      question: 'Lege die vier Merkpunkte der römischen Geschichte auf den Zeitstrahl.',
      axis: { min: -800, max: 100, step: 1, tickStep: 200 },
      events: [
        { label: 'Rom wird gegründet (Sage)', year: -753, tolerance: 25 },
        { label: 'Republik beginnt (Überlieferung)', year: -509, tolerance: 25 },
        { label: 'Ermordung Caesars', year: -44, tolerance: 25 },
        { label: 'Varusschlacht', year: 9, tolerance: 25 },
      ],
      solution: '753 v. Chr., 509 v. Chr., 44 v. Chr., 9 n. Chr.',
      explanation: '753 v. Chr. ist das Sagendatum, um 509 v. Chr. beginnt der Überlieferung nach die Republik, 44 v. Chr. stirbt Caesar, 9 n. Chr. verliert Varus gegen Germanen.',
    }),
  ],
  [
    'strahl-kriege',
    'Zwischen Rom und der Stadt Karthago gab es drei große Kriege. Man nennt sie nach dem lateinischen Wort für die Karthager die Punischen Kriege.',
    timeline({
      mode: 'place',
      question: 'Lege die Ereignisse aus den Kriegen gegen Karthago auf den Zeitstrahl.',
      axis: { min: -280, max: -130, step: 1, tickStep: 50 },
      events: [
        { label: 'Der Erste Punische Krieg beginnt', year: -264, tolerance: 8 },
        { label: 'Hannibal zieht über die Alpen', year: -218, tolerance: 6 },
        { label: 'Schlacht bei Zama', year: -202, tolerance: 6 },
        { label: 'Karthago wird zerstört', year: -146, tolerance: 8 },
      ],
      solution: '264, 218, 202 und 146 v. Chr.',
      explanation: '264 v. Chr. beginnt der erste Krieg, 218 zieht Hannibal über die Alpen, 202 siegt Rom bei Zama, 146 wird Karthago zerstört.',
    }),
  ],
  [
    'spanne-kaiserzeit',
    'Octavian erhielt vom Senat einen neuen Ehrennamen und gilt als erster Kaiser. Jahrhunderte später wurde im Westen des Reiches der letzte Kaiser abgesetzt.',
    timeline({
      mode: 'span',
      question: 'Ziehe die Zeit auf, in der im Westen Kaiser herrschten: vom Ehrennamen Augustus bis zum Ende Westroms.',
      axis: { min: -500, max: 700, step: 1, tickStep: 250 },
      from: -27,
      to: 476,
      tolerance: 25,
      solution: '27 v. Chr. bis 476 n. Chr.',
      explanation: 'Die Kaiserzeit im Westen dauerte etwa fünfhundert Jahre, von 27 v. Chr. bis 476 n. Chr.',
    }),
  ],
  [
    'dauer-punisch1',
    'Vor Christus zählt man die Jahre rückwärts. Die größere Zahl liegt also weiter in der Vergangenheit.',
    timeline({
      mode: 'duration',
      question: 'Der Erste Punische Krieg dauerte von 264 v. Chr. bis 241 v. Chr. Wie viele Jahre waren das?',
      axis: { min: -300, max: -200, step: 1, tickStep: 50 },
      from: -264,
      to: -241,
      label: 'Erster Punischer Krieg',
      solution: '23 Jahre',
      explanation: 'Beide Jahre liegen vor Christus: 264 minus 241 sind 23 Jahre.',
    }),
  ],
  [
    'dauer-wende',
    'Unsere Zeitrechnung kennt kein Jahr 0. Beim Rechnen über die Zeitenwende muss man das beachten.',
    timeline({
      mode: 'duration',
      question: 'Augustus lebte von 63 v. Chr. bis 14 n. Chr. Wie viele Jahre liegen zwischen diesen beiden Jahreszahlen?',
      axis: { min: -100, max: 50, step: 1, tickStep: 50 },
      from: -63,
      to: 14,
      label: 'Leben des Augustus',
      solution: '76 Jahre',
      explanation: '63 Jahre vor Christus und 14 Jahre danach ergeben 77. Weil es kein Jahr 0 gibt, zieht man 1 ab: 76.',
    }),
  ],
  [
    'ereignis-zuordnen',
    'Merkjahre helfen, Ereignisse in eine Ordnung zu bringen. Wichtig ist immer, ob ein Jahr vor oder nach Christus liegt.',
    match(
      'Ordne jeder Jahreszahl das passende Ereignis zu.',
      [
        ['216 v. Chr.', 'Hannibals großer Sieg bei Cannae'],
        ['44 v. Chr.', 'Caesar wird ermordet'],
        ['27 v. Chr.', 'Octavian erhält den Namen Augustus'],
        ['476 n. Chr.', 'Der letzte Kaiser im Westen wird abgesetzt'],
      ],
      'Karthago wird von Rom zerstört',
      'Cannae 216, Caesars Tod 44, Augustus 27 v. Chr., Ende Westroms 476 n. Chr.',
    ),
  ],
  [
    'jahrhundert-vorchr',
    'Ein Jahrhundert umfasst hundert Jahre. Vor Christus beginnt das 1. Jahrhundert mit dem Jahr 100 und endet mit dem Jahr 1.',
    classify(
      'In welches Jahrhundert gehört jedes Ereignis?',
      ['3. Jahrhundert v. Chr.', '2. Jahrhundert v. Chr.', '1. Jahrhundert v. Chr.'],
      [
        ['Schlacht bei Cannae (216 v. Chr.)', 0],
        ['Sizilien wird römisch (241 v. Chr.)', 0],
        ['Karthago wird zerstört (146 v. Chr.)', 1],
        ['Der Bundesgenossenkrieg beginnt (91 v. Chr.)', 2],
        ['Caesar wird ermordet (44 v. Chr.)', 2],
        ['Augustus erhält seinen Namen (27 v. Chr.)', 2],
      ],
      'Von 300 bis 201 v. Chr. reicht das 3. Jahrhundert, von 200 bis 101 das 2., von 100 bis 1 das 1. Jahrhundert.',
    ),
  ],
  [
    'zahlenstrahl-zama',
    'Auf einem Zahlenstrahl stehen Jahre vor Christus links von der Zeitenwende. Sie werden hier mit einem Minuszeichen geschrieben.',
    line(
      'Scipio besiegte Hannibal bei Zama 202 v. Chr. Markiere das Jahr auf dem Zahlenstrahl (Minus bedeutet v. Chr.).',
      -220,
      -170,
      1,
      -202,
      '-202 (202 v. Chr.)',
      '202 v. Chr. liegt kurz vor der Marke -200, ein Stück weiter in der Vergangenheit.',
    ),
  ],
  [
    'reihenfolge-merkjahre',
    'Jahre vor Christus werden kleiner, je näher sie an unsere Zeit rücken. Nach der Zeitenwende werden sie wieder größer.',
    sort(
      'Ordne die Jahreszahlen vom frühesten zum spätesten Jahr.',
      ['753 v. Chr.', '264 v. Chr.', '146 v. Chr.', '9 n. Chr.', '117 n. Chr.'],
      'Vor Christus kommt die große Zahl zuerst, nach Christus die kleine.',
    ),
  ],
  [
    'sage-oder-sicher',
    'Die Römer haben ihr Gründungsjahr nachträglich ausgerechnet. Spätere Ereignisse sind dagegen durch Berichte aus der Zeit und Funde viel besser bekannt.',
    classify(
      'Sagendatum oder gut bezeugtes Datum?',
      ['Sage oder Überlieferung', 'Gut bezeugt'],
      [
        ['753: Romulus gründet Rom', 0],
        ['509: Der letzte König wird vertrieben', 0],
        ['146: Karthago wird zerstört', 1],
        ['44: Caesar wird ermordet', 1],
      ],
      'Gründung und Königssturz kennen wir nur aus viel späteren Erzählungen. Die Ereignisse von 146 und 44 v. Chr. sind gut bezeugt.',
    ),
  ],
  [
    'jahr-augustus-tod',
    'Der erste römische Kaiser starb im Monat, der heute nach ihm benannt ist. Er hatte mehrere Jahrzehnte lang regiert.',
    write(
      'In welchem Jahr n. Chr. starb Kaiser Augustus? Schreibe nur die Zahl.',
      ['14'],
      'Augustus starb im August des Jahres 14 n. Chr.',
    ),
  ],
  [
    'ende-westrom',
    'Am Ende setzte der germanische Heerführer Odoaker den jungen Kaiser Romulus Augustulus ab. Der östliche Teil des Reiches bestand noch fast tausend Jahre weiter.',
    write(
      'In welchem Jahr n. Chr. endete das Weströmische Reich? Schreibe nur die Zahl.',
      ['476'],
      '476 n. Chr. wurde der letzte weströmische Kaiser abgesetzt.',
    ),
  ],
  [
    'auc',
    'Die Römer benannten ein Jahr meist nach den beiden Konsuln. Manche Gelehrte zählten auch von der sagenhaften Gründung der Stadt an.',
    mc(
      'Ein Gelehrter zählt „ab urbe condita“ und kommt zum Jahr 1. Welches Jahr unserer Zeitrechnung ist gemeint?',
      '753 v. Chr.',
      ['1 n. Chr.', '509 v. Chr.', '476 n. Chr.'],
      'Gezählt wird ab der Gründung der Stadt. Nach dieser Rechnung ist das 753 v. Chr.',
    ),
  ],
  [
    'nachchristlich',
    'Auch ohne Rechnen kann man Jahre vergleichen. Man überlegt zuerst, auf welcher Seite der Zeitenwende sie liegen.',
    multi(
      'Welche zwei Ereignisse liegen nach Christi Geburt?',
      ['Die Varusschlacht im Jahr 9', 'Das Ende Westroms im Jahr 476'],
      ['Die Ermordung Caesars im Jahr 44', 'Die Zerstörung Karthagos im Jahr 146', 'Der Alpenzug Hannibals im Jahr 218'],
      '9 und 476 sind Jahre nach Christus. Caesar, Karthago und Hannibal gehören in die Zeit davor.',
    ),
  ],
  [
    'strahl-augustusname',
    'Nach Caesars Tod kämpften mehrere Männer um die Macht. Am Ende setzte sich sein Großneffe Octavian durch.',
    line(
      'Caesar wird 44 v. Chr. ermordet. 17 Jahre später erhält Octavian den Namen Augustus. Markiere dieses Jahr (Minus bedeutet v. Chr.).',
      -50,
      0,
      1,
      -27,
      '-27 (27 v. Chr.)',
      'Vor Christus rückt man mit der Zeit auf die Null zu: 44 minus 17 ergibt 27 v. Chr.',
    ),
  ],
  [
    'abstand-wende',
    'Manche Zeiträume beginnen vor Christi Geburt und enden danach. Dann muss man beide Teile zusammenrechnen und an das fehlende Jahr 0 denken.',
    write(
      'Wie viele Jahre liegen zwischen Caesars Tod (44 v. Chr.) und dem Tod des Augustus (14 n. Chr.)? Schreibe nur die Zahl.',
      ['57'],
      '44 und 14 ergeben 58. Weil es kein Jahr 0 gibt, sind es 57 Jahre.',
    ),
  ],
])

// ---------------------------------------------------------------------------
// Chronologie: Reihenfolge, Dauer, Gleichzeitigkeit
// ---------------------------------------------------------------------------
const CHRONOLOGIE = topic('chronologie', 'Römisches Reich', [
  [
    'zeitraum-republik',
    'Die Römer unterteilten ihre Geschichte nach der Art der Herrschaft. Auf die Könige folgte eine Zeit mit gewählten Beamten, darauf die Kaiser.',
    timeline({
      mode: 'span',
      question: 'Ziehe den Zeitraum der römischen Republik auf: vom Ende der Könige (um 509 v. Chr.) bis zum Namen Augustus (27 v. Chr.).',
      axis: { min: -800, max: 500, step: 1, tickStep: 200 },
      from: -509,
      to: -27,
      tolerance: 30,
      solution: 'etwa 509 bis 27 v. Chr.',
      explanation: 'Die Republik bestand fast fünfhundert Jahre. Davor herrschten Könige, danach Kaiser.',
    }),
  ],
  [
    'zeitraum-koenige',
    'Nach der Überlieferung regierten in Rom sieben Könige nacheinander. Die Daten dazu sind nicht sicher.',
    timeline({
      mode: 'span',
      question: 'Ziehe den Zeitraum der Königszeit auf, wie ihn die Überlieferung angibt: von 753 bis 509 v. Chr.',
      axis: { min: -900, max: 100, step: 1, tickStep: 200 },
      from: -753,
      to: -509,
      tolerance: 30,
      solution: '753 bis 509 v. Chr.',
      explanation: 'Von der sagenhaften Gründung bis zum Sturz des letzten Königs rechnete man rund 250 Jahre.',
    }),
  ],
  [
    'dauer-hannibal',
    'Im Zweiten Punischen Krieg kämpften Römer und Karthager in Italien, Spanien und Nordafrika. Rom stand dabei zeitweise kurz vor der Niederlage.',
    timeline({
      mode: 'duration',
      question: 'Wie viele Jahre dauerte der Zweite Punische Krieg (218 bis 201 v. Chr.)?',
      axis: { min: -250, max: -150, step: 1, tickStep: 50 },
      from: -218,
      to: -201,
      label: 'Zweiter Punischer Krieg',
      solution: '17 Jahre',
      explanation: '218 minus 201 sind 17 Jahre.',
    }),
  ],
  [
    'dauer-pause',
    'Zwischen dem ersten und dem zweiten Krieg gegen Karthago ruhten die Waffen zwischen beiden Mächten. In dieser Zeit nahm Rom den Karthagern auch Sardinien weg.',
    timeline({
      mode: 'duration',
      question: 'Der erste Krieg endete 241 v. Chr., der zweite begann 218 v. Chr. Wie lange war die Pause?',
      axis: { min: -260, max: -200, step: 1, tickStep: 20 },
      from: -241,
      to: -218,
      label: 'Zeit zwischen den Kriegen',
      solution: '23 Jahre',
      explanation: '241 minus 218 sind 23 Jahre Pause.',
    }),
  ],
  [
    'herrschaftsformen',
    'Rom veränderte im Lauf der Jahrhunderte mehrmals seine Herrschaftsform. Jede Form baute auf Einrichtungen der vorigen auf.',
    sort(
      'Ordne die Herrschaftsformen Roms von früh nach spät.',
      ['Könige herrschen über die Stadt', 'Gewählte Beamte und Senat lenken Rom', 'Kaiser stehen an der Spitze des Reiches'],
      'Königszeit, Republik und Kaiserzeit folgen aufeinander.',
    ),
  ],
  [
    'ereignisse-reihenfolge',
    'Die Reihenfolge von Ereignissen hilft, Ursachen zu verstehen. Was später geschah, kann nicht die Ursache von etwas Früherem sein.',
    sort(
      'Ordne die Ereignisse von früh nach spät.',
      ['Die Zwölf Tafeln werden aufgeschrieben', 'Rom kämpft um Sizilien', 'Hannibal zieht nach Italien', 'Caesar wird ermordet', 'Augustus stirbt'],
      'Zwölf Tafeln um 450, Sizilien ab 264, Hannibal ab 218, Caesar 44 v. Chr., Augustus 14 n. Chr.',
    ),
  ],
  [
    'vor-waehrend-nach',
    'Ein Zeitstrahl kann mehrere Ereignisse in Abschnitte einteilen. So sieht man, was in dieselbe Zeit gehört.',
    classify(
      'Geschah es vor, während oder nach der Zeit der Republik (etwa 509 bis 27 v. Chr.)?',
      ['Vor der Republik', 'Während der Republik', 'Nach der Republik'],
      [
        ['Die ersten Hütten stehen auf dem Palatin', 0],
        ['Volkstribunen vertreten die Plebejer', 1],
        ['Hannibal kämpft in Italien', 1],
        ['Germanen besiegen Varus', 2],
        ['Fast alle Freien im Reich werden Bürger', 2],
      ],
      'Die ältesten Hüttenreste sind älter als die Republik. Die Varusschlacht (9 n. Chr.) und das Bürgerrecht für fast alle (212 n. Chr.) kommen danach.',
    ),
  ],
  [
    'strahl-gleichzeitig',
    'Griechische und römische Geschichte laufen lange nebeneinander. Während Rom um Italien kämpfte, eroberte ein König aus Makedonien ein riesiges Reich im Osten.',
    timeline({
      mode: 'place',
      question: 'Lege die Ereignisse aus verschiedenen Ländern auf einen gemeinsamen Zeitstrahl.',
      axis: { min: -600, max: 100, step: 1, tickStep: 100 },
      events: [
        { label: 'Rom wird Republik (Überlieferung)', year: -509, tolerance: 30 },
        { label: 'Alexander der Große stirbt', year: -323, tolerance: 30 },
        { label: 'Hannibal siegt bei Cannae', year: -216, tolerance: 25 },
        { label: 'Die Germanen besiegen Varus', year: 9, tolerance: 30 },
      ],
      solution: '509, 323, 216 v. Chr. und 9 n. Chr.',
      explanation: 'Alexander starb 323 v. Chr., also gut hundert Jahre vor Cannae.',
    }),
  ],
  [
    'abstand-vergleich',
    'Abstände kann man wie Längen vergleichen. Man rechnet sie zuerst aus und sieht dann, welcher größer ist.',
    mc(
      'Welcher Zeitraum ist am längsten?',
      'Von 753 bis 264 v. Chr.',
      ['Von 264 bis 146 v. Chr.', 'Von 146 bis 44 v. Chr.', 'Von 27 v. Chr. bis 9 n. Chr.'],
      '753 (Sagendatum) bis 264 sind 489 Jahre, die anderen Zeiträume sind viel kürzer.',
    ),
  ],
  [
    'ursache-folge-zeit',
    'Manche Ereignisse hängen wie Glieder einer Kette zusammen. Die Ursache liegt immer zeitlich vor der Folge.',
    cause(
      'Ordne jedem früheren Ereignis das zu, was daraus folgte.',
      [
        ['Rom greift in den Streit auf Sizilien ein', 'Der Erste Punische Krieg beginnt'],
        ['Hannibal zieht nach Italien', 'Rom verliert große Schlachten im eigenen Land'],
        ['Scipio setzt nach Afrika über', 'Hannibal wird nach Hause zurückgerufen'],
        ['Caesar wird ermordet', 'Neue Bürgerkriege brechen aus'],
      ],
      'Jede Folge geschieht nach ihrer Ursache: So entsteht eine zeitliche Kette.',
    ),
  ],
  [
    'vorchr-regel',
    'Jahreszahlen vor Christus brauchen ein bisschen Übung. Hilfreich ist das Bild eines Zahlenstrahls mit der Zeitenwende in der Mitte.',
    multi(
      'Welche zwei Aussagen über die Zeitrechnung stimmen?',
      ['300 v. Chr. liegt vor 200 v. Chr.', 'Auf 1 v. Chr. folgt 1 n. Chr.'],
      ['100 v. Chr. liegt vor 500 v. Chr.', 'Zwischen 1 v. und 1 n. Chr. liegt das Jahr 0', '50 n. Chr. liegt vor 50 v. Chr.'],
      'Vor Christus zählt man rückwärts, und ein Jahr 0 gibt es nicht.',
    ),
  ],
  [
    'jahrhundert-strahl',
    'Die Jahrhunderte vor Christus zählt man ebenfalls rückwärts. Das 1. Jahrhundert v. Chr. liegt direkt vor der Zeitenwende.',
    line(
      'Markiere auf dem Zahlenstrahl den Anfang des 3. Jahrhunderts v. Chr. (Minus bedeutet v. Chr.).',
      -500,
      0,
      100,
      -300,
      '-300 (300 v. Chr.)',
      'Das 3. Jahrhundert v. Chr. reicht von 300 bis 201 v. Chr. und beginnt also bei 300.',
    ),
  ],
  [
    'dauer-nachchristus',
    'Nach der Zeitenwende zählt man die Jahre vorwärts. Die Dauer ergibt sich dann durch einfaches Abziehen.',
    timeline({
      mode: 'duration',
      question: 'Von der Varusschlacht (9 n. Chr.) bis zum Ende Westroms (476 n. Chr.): Wie viele Jahre sind das?',
      axis: { min: 1, max: 600, step: 1, tickStep: 100 },
      from: 9,
      to: 476,
      label: 'Zeit zwischen den Ereignissen',
      solution: '467 Jahre',
      explanation: '476 minus 9 sind 467 Jahre.',
    }),
  ],
  [
    'lebenszeit-augustus',
    'Augustus wurde sehr alt und erlebte große Umbrüche. Ein Menschenleben ist ein guter Maßstab, um Ereignisse zeitlich einzuordnen.',
    multi(
      'Augustus lebte von 63 v. Chr. bis 14 n. Chr. Welche zwei Ereignisse geschahen in dieser Zeit?',
      ['Die Ermordung Caesars', 'Die Niederlage des Varus gegen die Germanen'],
      ['Die Zerstörung der Stadt Karthago', 'Die Aufzeichnung der Zwölf Tafeln', 'Die Absetzung des letzten Kaisers im Westen'],
      'Caesar starb 44 v. Chr., Varus verlor 9 n. Chr. Die Zwölf Tafeln und das Ende Karthagos liegen früher, das Ende Westroms viel später.',
    ),
  ],
  [
    'laenger-kuerzer',
    'Ein Jahrhundert ist ein nützliches Vergleichsmaß. Vor Christus zieht man das spätere Jahr vom früheren, größeren Jahr ab.',
    classify(
      'Dauerte der Zeitraum länger oder kürzer als hundert Jahre?',
      ['länger als 100 Jahre', 'kürzer als 100 Jahre'],
      [
        ['Königszeit der Überlieferung (753–509 v. Chr.)', 0],
        ['Vom ersten bis zum letzten Krieg gegen Karthago (264–146 v. Chr.)', 0],
        ['Zweiter Punischer Krieg (218–201 v. Chr.)', 1],
        ['Zeit von Caesars Tod bis zum Namen Augustus (44–27 v. Chr.)', 1],
      ],
      '244 und 118 Jahre sind mehr als ein Jahrhundert, 17 Jahre sind viel weniger.',
    ),
  ],
])

// ---------------------------------------------------------------------------
// Anfänge Roms: Sage als Quelle, Befunde, Lage, Etrusker
// ---------------------------------------------------------------------------
const ANFAENGE = topic('anfaenge', 'Gründung Roms', [
  [
    'sage-orte',
    'In der Gründungssage spielen bestimmte Plätze in und um Rom eine Rolle. Viele Römer konnten diese Plätze besuchen und sich dabei an die Geschichte erinnern.',
    match(
      'Ordne jedem Ort seine Rolle in der Gründungssage zu.',
      [
        ['Tiber', 'Fluss, an dem die Zwillinge ausgesetzt werden'],
        ['Palatin', 'Hügel, den Romulus für die Vogelschau wählt'],
        ['Aventin', 'Hügel, den Remus für die Vogelschau wählt'],
      ],
      'Stadt, in der die Mutter der Zwillinge lebte',
      'Am Tiber werden die Kinder ausgesetzt. Bei der Vogelschau steht Romulus auf dem Palatin, Remus auf dem Aventin.',
    ),
  ],
  [
    'livius-woelfin',
    'Der Römer Livius schrieb zur Zeit des Augustus eine lange Geschichte Roms. Die Anfänge lagen damals schon viele Jahrhunderte zurück.',
    source({
      mode: 'evidence',
      question: 'Tippe den Teil an, der zeigt: Livius stellt die Rettung durch die Wölfin als Erzählung dar, nicht als sicheres Wissen.',
      statement: 'Livius gibt hier eine überlieferte Erzählung wieder.',
      source: translated('Livius', 'Geschichte Roms', 'um 25 v. Chr.', 'Buch 1, Kapitel 4, eigene Übersetzung, gekürzt'),
      segments: [
        { text: 'Es hält sich die Erzählung,', evidence: true },
        { text: 'eine durstige Wölfin aus den umliegenden Bergen' },
        { text: 'sei zum Wimmern der Kinder gelaufen' },
        { text: 'und habe den Säuglingen ihre Zitzen gereicht.' },
      ],
      solution: '„Es hält sich die Erzählung“',
      explanation: 'Mit diesen Worten sagt Livius, dass er weitergibt, was man sich erzählte.',
    }),
  ],
  [
    'sage-ablauf',
    'Die Gründungssage wurde von den Römern immer wieder erzählt. Sie verbindet die Stadt mit dem Kriegsgott Mars als Vater der Zwillinge.',
    sort(
      'Ordne die Sage von Romulus und Remus.',
      ['Die Zwillinge werden am Tiber ausgesetzt', 'Eine Wölfin säugt die Kinder', 'Ein Hirte zieht die Brüder auf', 'Die Brüder wollen eine Stadt bauen', 'Remus wird im Streit getötet'],
      'Erst Aussetzung und Rettung, dann Jugend beim Hirten, zuletzt Stadtgründung und Streit.',
    ),
  ],
  [
    'sage-befund',
    'Forscher vergleichen Erzählungen mit dem, was sie im Boden finden. Beides hat seinen Wert, aber nicht dieselbe Aussagekraft.',
    classify(
      'Stammt die Angabe aus der Sage oder aus Ausgrabungen?',
      ['Sage', 'Ausgrabung'],
      [
        ['Eine Wölfin rettet zwei Kinder', 0],
        ['Vogelzeichen entscheiden, wer die Stadt benennt', 0],
        ['Spuren von Hütten auf dem Palatin', 1],
        ['Alte Gräber mit Gefäßen im Tal beim Forum', 1],
      ],
      'Wölfin und Vogelzeichen erzählt die Sage. Hüttenspuren und Gräber haben Archäologen gefunden.',
    ),
  ],
  [
    'absicht',
    'Sagen erzählen nicht nur, was angeblich geschah. Sie zeigen auch, wie sich die Erzähler selbst sehen wollten.',
    mc(
      'Warum erzählten die Römer gern, ihr Gründer sei ein Sohn des Kriegsgottes Mars gewesen?',
      'Ihre Stadt sollte von Anfang an stark und besonders wirken',
      ['Sie wollten beweisen, dass es in Rom nie Streit gegeben hat', 'Sie wollten erklären, warum Rom keine Tempel für andere Götter brauchte', 'Sie wollten zeigen, dass Rom erst vor kurzem entstanden war'],
      'Eine göttliche Abstammung sollte Roms Größe und Macht erklären und rechtfertigen.',
    ),
  ],
  [
    'lage-ursachen',
    'Die Lage eines Ortes entscheidet oft, ob er wächst. Flüsse, Hügel und Handelswege spielten in der Antike eine große Rolle.',
    cause(
      'Ordne jedem Merkmal der Lage seinen Vorteil zu.',
      [
        ['Hügel über der Ebene', 'Schutz vor Feinden und Hochwasser'],
        ['Flache Stelle mit Insel im Tiber', 'Gute Möglichkeit, den Fluss zu überqueren'],
        ['Fluss mit Verbindung zum Meer', 'Waren können mit Booten gebracht werden'],
        ['Fruchtbares Land in der Umgebung', 'Die Menschen können Getreide anbauen'],
      ],
      'Schutz, Übergang, Verkehr und Nahrung machten den Platz günstig.',
    ),
  ],
  [
    'karte-rom',
    'Rom lag am Tiber in der Landschaft Latium. Andere Städte am Mittelmeer waren in der Frühzeit Roms schon bedeutender.',
    map({
      mode: 'select',
      map: 'mittelmeer',
      question: 'Wo liegt die Stadt, die Romulus der Sage nach gegründet hat? Tippe den richtigen Punkt auf der Karte an.',
      places: ['rom', 'karthago', 'athen', 'alexandria'],
      targets: ['rom'],
      solution: 'Rom',
      explanation: 'Rom liegt in Mittelitalien am Tiber.',
    }),
  ],
  [
    'etrusker',
    'Nördlich von Rom lebten die Etrusker in reichen Städten. Die Überlieferung berichtet, dass auch Könige etruskischer Herkunft in Rom herrschten.',
    multi(
      'Welche zwei Dinge lernten die Römer unter anderem von den Etruskern?',
      ['Die Deutung von Vorzeichen', 'Zeichen der Amtsgewalt wie das Rutenbündel'],
      ['Die lateinische Sprache für den Alltag', 'Den Glauben an einen einzigen Gott', 'Die Volksherrschaft nach dem Vorbild Athens'],
      'Vorzeichendeutung und Rutenbündel gelten als etruskisches Erbe. Latein sprachen die Römer selbst.',
    ),
  ],
  [
    'strahl-anfaenge',
    'Ausgrabungen zeigen, dass auf dem Gebiet Roms schon lange vor dem Sagendatum Menschen lebten. Aus Dörfern wurde erst nach und nach eine Stadt.',
    timeline({
      mode: 'place',
      question: 'Die ältesten Siedlungsspuren auf dem Palatin stammen aus der Zeit um 1000 v. Chr. Lege sie, das Sagendatum und den Beginn der Republik auf den Zeitstrahl.',
      axis: { min: -1200, max: -400, step: 1, tickStep: 200 },
      events: [
        { label: 'Frühe Siedlungsspuren in Rom', year: -1000, tolerance: 110 },
        { label: 'Sagendatum der Stadtgründung', year: -753, tolerance: 40 },
        { label: 'Republik beginnt (Überlieferung)', year: -509, tolerance: 40 },
      ],
      solution: 'um 1000, 753 und 509 v. Chr.',
      explanation: 'Die ältesten Spuren sind älter als das Sagendatum. Die Republik folgt rund 250 Jahre nach der sagenhaften Gründung.',
    }),
  ],
  [
    'vogelzeichen',
    'Nach Livius sollten Vögel zeigen, welcher Bruder die neue Stadt benennen und lenken durfte. Die Römer achteten auch später auf solche Zeichen.',
    mc(
      'Warum führte das Vogelzeichen in der Sage zum Streit?',
      'Remus sah zuerst Vögel, Romulus aber mehr',
      ['Beide Brüder sahen an diesem Tag gar nichts', 'Ein Adler raubte das Opfer der beiden Brüder', 'Der Hirte hatte die Vögel vorher gefangen'],
      'Remus sah zuerst sechs Geier, Romulus danach zwölf. Jede Seite hielt sich für die Siegerin.',
    ),
  ],
  [
    'befund-sage-text',
    'Ein heutiger Text blickt auf die Anfänge zurück. Er kann Funde und alte Erzählungen nebeneinander nennen.',
    source({
      mode: 'text',
      question: 'Ein heutiger Text über die Anfänge Roms: Was ist Befund, was ist Sage?',
      source: example('Wie Rom begann'),
      categories: ['Befund', 'Sage'],
      segments: [
        { text: 'Auf dem Palatin fand man Spuren einfacher Hütten.', category: 'Befund' },
        { text: 'Der Gott Mars war der Vater der Zwillinge.', category: 'Sage' },
        { text: 'Beim Forum lagen alte Gräber mit Beigaben.', category: 'Befund' },
        { text: 'Eine Wölfin nährte die ausgesetzten Kinder.', category: 'Sage' },
        { text: 'Schauen wir uns das genauer an.' },
      ],
      solution: 'Befund: Sätze 1 und 3; Sage: Sätze 2 und 4',
      explanation: 'Hüttenspuren und Gräber lassen sich untersuchen. Götter und eine säugende Wölfin gehören zur Erzählung.',
    }),
  ],
  [
    'huegel-romulus',
    'Die Stadt wuchs über mehrere Erhebungen am Tiber. Später nannte man Rom deshalb gern die Stadt auf den sieben Hügeln.',
    write(
      'Auf welchem Hügel soll Romulus der Sage nach seine Stadt gegründet haben?',
      ['Palatin', 'auf dem Palatin', 'Palatinhügel'],
      'Der Sage nach wählte Romulus den Palatin, Remus den Aventin.',
    ),
  ],
  [
    'woelfin-bild',
    'Die Kapitolinische Wölfin ist eine berühmte Bronzefigur in Rom. Kunstwerke können eine Erzählung darstellen, beweisen sie damit aber noch nicht.',
    source({
      mode: 'image',
      question: 'Die Kapitolinische Wölfin: Was weiß man über die markierten Stellen? Tippe einen Punkt und dann die passende Aussage an.',
      source: { author: 'Unbekannt', title: 'Kapitolinische Wölfin mit Zwillingen', year: 'heutiges Foto', reference: 'Bronze, Kapitolinische Museen in Rom', kind: 'original' },
      image: { src: '/history/ge-k6-lupa-capitolina.jpg', alt: 'Bronzefigur: eine stehende Wölfin, unter ihr zwei kleine Kinder', attribution: 'Foto: Wilfredo Rodríguez (Wilfredor), CC0, Wikimedia Commons', width: 960, height: 625 },
      points: [
        { x: 61, y: 24, meaning: 'Wann dieses Tier gegossen wurde, ist umstritten' },
        { x: 68, y: 69, meaning: 'Erst Jahrhunderte später hinzugefügt' },
      ],
      distractors: ['Beweist, dass die Sage wirklich so geschah', 'Wurde sicher von Romulus selbst aufgestellt'],
      solution: 'Wölfin: Datierung umstritten; Zwillinge: später ergänzt',
      explanation: 'Ob die Wölfin aus der Antike oder dem Mittelalter stammt, ist umstritten. Die Zwillinge kamen in der Renaissance dazu. Die Figur zeigt die Sage, sie beweist sie nicht.',
    }),
    'Kapitolinische Wölfin',
  ],
  [
    'sage-personen',
    'Die Gründungssage kennt mehrere Personen. Jede von ihnen hat in der Erzählung eine eigene Aufgabe.',
    match(
      'Ordne jeder Person ihre Rolle in der Sage zu.',
      [
        ['Rhea Silvia', 'Mutter der Zwillinge'],
        ['Mars', 'Kriegsgott und Vater der Zwillinge'],
        ['Faustulus', 'Hirte, der die Kinder aufzieht'],
        ['Romulus', 'Gründer, nach dem die Stadt benannt ist'],
      ],
      'Feldherr, der die Stadt erobert',
      'Rhea Silvia und Mars sind in der Sage die Eltern, der Hirte Faustulus zieht die Brüder auf, Romulus gründet die Stadt.',
    ),
    'Romulus und Remus',
  ],
  [
    'ausgrabung-frage',
    'Ausgrabungen finden Reste von Häusern, Gräbern und Gegenständen. Gespräche und Gedanken hinterlassen im Boden keine Spuren.',
    mc(
      'Welche Frage können Ausgrabungen am ehesten beantworten?',
      'Seit wann Menschen auf den Hügeln wohnten',
      ['Was Remus beim Streit genau gesagt hat', 'Ob eine Wölfin zwei Kinder gesäugt hat', 'Welcher Bruder mehr Vögel gesehen hat'],
      'Funde wie Hüttenreste lassen sich datieren. Die anderen Fragen betreffen Einzelheiten der Sage.',
    ),
  ],
])

// ---------------------------------------------------------------------------
// Senat, Republik, Stände: Patrizier, Plebejer, Klientel, Ständekämpfe
// ---------------------------------------------------------------------------
const BEGRIFFE = topic('begriffe', 'Ständekämpfe (Rom)', [
  [
    'auszug-ablauf',
    'Die Plebejer mussten im Heer dienen, hatten aber lange wenig zu sagen. Viele litten auch unter Schulden.',
    sort(
      'Ordne den ersten Auszug der Plebejer, wie ihn die Überlieferung erzählt.',
      ['Die Plebejer sind unzufrieden mit ihrer Lage', 'Sie verlassen gemeinsam die Stadt', 'Menenius Agrippa wird als Vermittler zu ihnen geschickt', 'Die Plebejer erhalten eigene Vertreter und kehren zurück'],
      'Unzufriedenheit, Auszug, Verhandlung und Einigung folgen aufeinander.',
    ),
  ],
  [
    'fabel-quelle',
    'Livius erzählt, Menenius Agrippa habe den Plebejern eine Fabel vom Körper und seinen Teilen vorgetragen. Er schrieb das Jahrhunderte nach den Ereignissen auf.',
    source({
      mode: 'evidence',
      question: 'Tippe alle Teile an, die nennen, welche Körperteile nicht mehr mitmachen wollten.',
      statement: 'Mehrere Körperteile verweigern ihren Dienst.',
      source: translated('Livius', 'Geschichte Roms', 'um 25 v. Chr.', 'Buch 2, Kapitel 32, eigene Übersetzung, gekürzt'),
      segments: [
        { text: 'Darauf verschworen sie sich:' },
        { text: 'Die Hände sollten keine Speise zum Mund führen,', evidence: true },
        { text: 'der Mund nichts Angebotenes annehmen', evidence: true },
        { text: 'und die Zähne nichts Empfangenes zerkauen.', evidence: true },
      ],
      solution: 'Hände, Mund und Zähne verweigern sich.',
      explanation: 'Hände, Mund und Zähne machen nicht mehr mit. So schwächen sie am Ende den ganzen Körper.',
    }),
  ],
  [
    'fabel-sinn',
    'In der Fabel versorgt der Magen am Ende alle Glieder mit Kraft. Ein Redner kann mit einem Bild mehr erreichen als mit langen Erklärungen.',
    mc(
      'Was wollte Menenius Agrippa mit der Fabel vom Magen und den Gliedern erreichen?',
      'Die Plebejer sollten sehen, dass alle einander brauchen',
      ['Die Plebejer sollten eine neue Stadt für sich gründen', 'Die Patrizier sollten in Zukunft selbst Felder bebauen', 'Die Ärzte sollten mehr über den Magen erforschen'],
      'Wie Glieder und Magen sind die Stände aufeinander angewiesen. Die Fabel wirbt für Rückkehr und Einigung.',
    ),
  ],
  [
    'fabel-kritik',
    'Eine Fabel wirbt für eine bestimmte Sicht. Man darf fragen, wem diese Sicht nützt.',
    mc(
      'Was könnte ein Plebejer gegen die Fabel einwenden?',
      'Auch wenn alle gebraucht werden, sind die Rechte ungleich',
      ['Die Patrizier hatten selbst als Erste die Stadt verlassen', 'Die Plebejer hatten ohnehin mehr Rechte als die Patrizier', 'Die Plebejer mussten für Rom gar keinen Kriegsdienst leisten'],
      'Aufeinander angewiesen zu sein, sagt noch nichts darüber, wer wie viel bestimmen darf.',
    ),
  ],
  [
    'klientel',
    'In Rom waren viele Menschen durch persönliche Bindungen verbunden. Wer Hilfe brauchte, wandte sich an einen mächtigen Mann.',
    classify(
      'Was leistet der Patron, was der Klient?',
      ['Patron gibt', 'Klient gibt'],
      [
        ['Beistand vor Gericht', 0],
        ['Rat und Schutz in Notlagen', 0],
        ['Unterstützung bei Wahlen', 1],
        ['Morgendlicher Besuch als Zeichen der Treue', 1],
      ],
      'Der mächtigere Patron schützt und berät. Der Klient dankt mit Stimme, Treue und Ehrerweisung.',
    ),
    'Klientel',
  ],
  [
    'staende-merkmale',
    'Die römische Gesellschaft der frühen Republik war in Stände geteilt. In welchen Stand man gehörte, bestimmte meist die Geburt.',
    classify(
      'Passt das zu den Patriziern oder den Plebejern der frühen Republik?',
      ['Patrizier', 'Plebejer'],
      [
        ['Gehören zu wenigen alten Adelsfamilien', 0],
        ['Haben zunächst allein Zugang zum höchsten Amt', 0],
        ['Bilden den größten Teil der Bürger', 1],
        ['Wählen eigene Volkstribunen', 1],
      ],
      'Patrizier waren wenige alte Familien mit viel Macht. Die Plebejer waren viele und erkämpften eigene Vertreter.',
    ),
  ],
  [
    'zwoelftafeln',
    'Um 450 v. Chr. wurden Gesetze aufgeschrieben und auf dem Forum aufgestellt. Vorher kannten vor allem die Patrizier das Recht.',
    mc(
      'Am Anfang der Zwölf Tafeln steht sinngemäß: Wer vor Gericht gerufen wird, soll hingehen. Was brachte das Aufschreiben der Gesetze den Plebejern?',
      'Sie können nachsehen, welche Regeln für alle gelten',
      ['Sie dürfen Gerichtstermine nun jederzeit ablehnen', 'Sie bekommen alle den gleichen Besitz an Land', 'Sie müssen keinen Kriegsdienst mehr leisten'],
      'Geschriebenes Recht lässt sich nachprüfen. Richter können es schwerer willkürlich auslegen.',
    ),
  ],
  [
    'rechte-zeit',
    'Die Ständekämpfe zogen sich über rund zweihundert Jahre hin. Die Plebejer erreichten ihre Rechte Schritt für Schritt.',
    timeline({
      mode: 'place',
      question: 'Lege die Schritte der Ständekämpfe auf den Zeitstrahl.',
      axis: { min: -550, max: -250, step: 1, tickStep: 100 },
      events: [
        { label: 'Erste Volkstribunen (Überlieferung)', year: -494, tolerance: 15 },
        { label: 'Zwölftafelgesetz', year: -450, tolerance: 15 },
        { label: 'Zugang der Plebejer zum Konsulat', year: -367, tolerance: 20 },
        { label: 'Plebejerbeschlüsse gelten für alle', year: -287, tolerance: 20 },
      ],
      solution: '494, um 450, 367 und 287 v. Chr.',
      explanation: 'Erst eigene Vertreter, dann geschriebenes Recht, dann das höchste Amt, zuletzt Gesetzeskraft für die Beschlüsse der Plebejer.',
    }),
  ],
  [
    'forderungen',
    'Konflikte lassen sich oft als Kette von Forderungen und Zugeständnissen verstehen. Die Stadt brauchte die Plebejer als Soldaten.',
    cause(
      'Ordne jeder Beschwerde der Plebejer die spätere Antwort zu.',
      [
        ['Niemand schützt uns vor harten Beamten', 'Volkstribunen erhalten ein Einspruchsrecht'],
        ['Das Recht kennen nur wenige', 'Gesetze werden aufgeschrieben und ausgestellt'],
        ['Das höchste Amt ist uns verschlossen', 'Auch Plebejer können Konsul werden'],
        ['Ehen zwischen den Ständen sind verboten', 'Das Eheverbot wird aufgehoben'],
      ],
      'Auf jede Forderung folgte mit der Zeit eine Änderung.',
    ),
  ],
  [
    'veto-wort',
    'Ein Volkstribun konnte Entscheidungen der Beamten stoppen. Er musste dafür nur seinen Einspruch erklären.',
    write(
      'Wie heißt das lateinische Wort für den Einspruch der Volkstribunen? Es bedeutet „Ich verbiete“.',
      ['veto', 'Vetorecht'],
      '„Veto“ heißt „ich verbiete“. Das Wort wird bis heute benutzt.',
    ),
  ],
  [
    'senat-rolle',
    'Im Senat saßen vor allem Männer, die schon Ämter ausgeübt hatten. Sie blieben in der Regel auf Lebenszeit Mitglied.',
    multi(
      'Was trifft auf den Senat der Republik zu? Wähle zwei.',
      ['Er beriet die gewählten Beamten', 'Viele Mitglieder hatten früher selbst ein Amt'],
      ['Seine Mitglieder wurden jedes Jahr vom Volk gewählt', 'Er bestand nur aus den ärmsten Bürgern der Stadt', 'Er durfte nur über Feste und Spiele sprechen'],
      'Der Senat war ein Rat erfahrener Männer. Sein Rat hatte großes Gewicht, obwohl er keine gewählte Versammlung war.',
    ),
  ],
  [
    'herrschaftsbegriffe',
    'In einer Monarchie steht eine Person an der Spitze, meist ein Leben lang. Die Römer wollten nach den Königen etwas anderes.',
    match(
      'Ordne jedem Begriff die passende Beschreibung zu.',
      [
        ['Monarchie', 'Einer herrscht, meist auf Lebenszeit'],
        ['Republik', 'Ämter werden auf Zeit durch Wahl vergeben'],
        ['Klientel', 'Gegenseitige Bindung zwischen Schützer und Anhänger'],
        ['Ständekampf', 'Streit um Rechte zwischen Gruppen der Bürger'],
      ],
      'Eine Stadt, die einer fremden Macht Abgaben zahlt',
      'Monarchie und Republik unterscheiden sich darin, wie Macht vergeben wird.',
    ),
  ],
  [
    'stimmrecht',
    'Auch in den Versammlungen der Republik hatten nicht alle Menschen eine Stimme. Die Römer kannten mehrere Arten solcher Versammlungen.',
    classify(
      'Wer durfte in den Volksversammlungen der Republik abstimmen?',
      ['Durfte abstimmen', 'Durfte nicht abstimmen'],
      [
        ['Ein plebejischer Bauer mit Bürgerrecht', 0],
        ['Ein patrizischer Mann', 0],
        ['Eine Frau aus reicher Familie', 1],
        ['Ein Sklave im Haushalt', 1],
      ],
      'Abstimmen durften nur männliche Bürger. Frauen und Sklaven waren ausgeschlossen.',
    ),
  ],
  [
    'druckmittel',
    'Die Überlieferung erzählt von Auszügen der Plebejer aus der Stadt. Rom führte damals viele Kriege mit seinen Nachbarn.',
    mc(
      'Warum war der Auszug der Plebejer ein wirksames Druckmittel?',
      'Ohne sie fehlten Rom Soldaten und Arbeitskräfte',
      ['Sie allein stellten in Rom die Beamten und Richter', 'Nur sie durften in den Tempeln die Opfer bringen', 'Die Patrizier konnten die Stadt nicht verlassen'],
      'Die Plebejer waren die große Mehrheit. Ohne sie ließ sich die Stadt weder verteidigen noch versorgen.',
    ),
  ],
  [
    'dauer-staendekampf',
    'Die ersten Volkstribunen soll es 494 v. Chr. gegeben haben. Erst 287 v. Chr. galten Beschlüsse der Plebejerversammlung für alle Bürger.',
    timeline({
      mode: 'duration',
      question: 'Wie viele Jahre liegen zwischen den ersten Volkstribunen (nach der Überlieferung 494 v. Chr.) und dem Gesetz von 287 v. Chr.?',
      axis: { min: -550, max: -250, step: 1, tickStep: 100 },
      from: -494,
      to: -287,
      label: 'Zeit der Ständekämpfe',
      solution: '207 Jahre',
      explanation: '494 minus 287 sind 207 Jahre. Die Plebejer brauchten also sehr langen Atem.',
    }),
  ],
])

// ---------------------------------------------------------------------------
// Ämter und Institutionen: Verfassungsgefüge, Wahl, Kontrolle, Ämterlaufbahn
// ---------------------------------------------------------------------------
const ROM_SCHEMA = {
  title: 'Römische Republik (vereinfacht)',
  year: 'um 200 v. Chr.',
  boxes: [
    { id: 'senat', label: 'Senat', row: 0, col: 1 },
    { id: 'konsuln', label: '2 Konsuln', row: 1, col: 0 },
    { id: 'tribunen', label: 'Volks-|tribunen', row: 1, col: 2 },
    { id: 'volk', label: 'Volks-|versammlungen', row: 2, col: 1, group: true },
  ],
  relations: [
    { from: 'volk', to: 'konsuln', kind: 'waehlt' as const },
    { from: 'volk', to: 'tribunen', kind: 'waehlt' as const },
    { from: 'senat', to: 'konsuln', kind: 'beraet' as const },
    { from: 'tribunen', to: 'senat', kind: 'kontrolliert' as const },
  ],
}

const AEMTER = topic('aemter', 'Cursus honorum', [
  [
    'schema-einsetzen',
    'In der Republik waren die Aufgaben auf mehrere Stellen verteilt. So konnte keine Stelle allein über alles entscheiden.',
    scheme({
      mode: 'place',
      scheme: ROM_SCHEMA,
      distractors: ['König', 'Kaiser'],
      question: 'Setze die Begriffe in das Schema der Republik ein. Achte auf die Pfeile.',
      solution: 'Senat berät die 2 Konsuln; die Volksversammlungen wählen Konsuln und Volkstribunen.',
      explanation: 'Unten steht das wählende Volk, der Senat berät, und die Tribunen können den Senat bremsen.',
    }),
  ],
  [
    'schema-pfeile',
    'Ein Schema zeigt Beziehungen mit Pfeilen. Die Richtung sagt, wer auf wen wirkt. So lässt sich eine Verfassung auf einen Blick lesen.',
    scheme({
      mode: 'arrows',
      scheme: {
        ...ROM_SCHEMA,
        relations: ROM_SCHEMA.relations.map((r) => ({ ...r, missing: r.kind === 'waehlt' || r.kind === 'beraet' })),
      },
      kinds: ['waehlt', 'beraet', 'ernennt'],
      question: 'Zeichne die fehlenden Pfeile: Wer wählt wen, und wer berät die Konsuln?',
      solution: 'Volksversammlungen wählen Konsuln und Tribunen; der Senat berät die Konsuln.',
      explanation: 'Die Konsuln und Tribunen wurden gewählt, nicht ernannt. Der Senat gab Rat.',
    }),
  ],
  [
    'schema-gewaehlt',
    'Manche Stellen wurden gewählt, andere nicht. Gewählt wurde in Rom in Versammlungen der Bürger.',
    scheme({
      mode: 'classify',
      // ohne Wahlpfeile, sonst steht die Antwort im Bild
      scheme: { ...ROM_SCHEMA, relations: ROM_SCHEMA.relations.filter((r) => r.kind !== 'waehlt') },
      categories: ['von Versammlungen gewählt', 'dort nicht gewählt'],
      answers: { konsuln: 'von Versammlungen gewählt', tribunen: 'von Versammlungen gewählt', senat: 'dort nicht gewählt' },
      question: 'Welche Stellen werden in den Volksversammlungen gewählt, welche nicht?',
      solution: 'Gewählt: Konsuln, Volkstribunen. Nicht gewählt: Senat.',
      explanation: 'Konsuln und Tribunen wurden jährlich gewählt. Wer im Senat saß, bestimmten die Zensoren.',
    }),
  ],
  [
    'laufbahn',
    'Wer in Rom aufsteigen wollte, übernahm Ämter in einer bestimmten Folge. Für die Ämter gab es Mindestalter.',
    sort(
      'Ordne die Ämterlaufbahn vom Einstieg bis zum höchsten Amt.',
      ['Quästor', 'Ädil', 'Prätor', 'Konsul'],
      'Die Laufbahn begann beim Quästor und führte über Ädil und Prätor zum Konsul. Das Amt des Ädils konnte man auch auslassen.',
    ),
  ],
  [
    'aufgaben',
    'Jeder Beamte hatte einen eigenen Aufgabenbereich. Die Ämter waren doppelt oder mehrfach besetzt.',
    match(
      'Ordne jedem Beamten seine Aufgabe zu.',
      [
        ['Konsul', 'Führt das Heer und leitet den Senat'],
        ['Prätor', 'Ist für Gerichtsverfahren zuständig'],
        ['Ädil', 'Kümmert sich um Märkte und Spiele'],
        ['Quästor', 'Verwaltet die Staatskasse'],
      ],
      'Vererbt sein Amt an den ältesten Sohn',
      'Konsuln leiteten, Prätoren sprachen Recht, Ädile sorgten für die Stadt, Quästoren für das Geld.',
    ),
  ],
  [
    'notfall',
    'In großen Gefahren konnte die Republik ausnahmsweise einer einzigen Person sehr viel Macht geben. Damit daraus keine Dauerherrschaft wurde, gab es eine Grenze.',
    mc(
      'Ein Feind steht vor Rom. Ein Diktator wird ernannt. Was sollte verhindern, dass er für immer herrscht?',
      'Sein Amt endet nach höchstens sechs Monaten',
      ['Er darf während des Krieges nichts entscheiden', 'Er wird jeden Morgen vom Volk neu gewählt', 'Er muss Rom sofort nach der Ernennung verlassen'],
      'Die kurze Amtszeit begrenzte die Macht des Diktators.',
    ),
  ],
  [
    'prinzipien',
    'Die Römer sicherten sich gegen zu viel Macht in einer Hand. Dafür gab es mehrere Grundregeln.',
    match(
      'Ordne jeder Regel den passenden Fall zu.',
      [
        ['Annuität', 'Lucius muss sein Amt nach einem Jahr abgeben'],
        ['Kollegialität', 'Neben Marcus gibt es einen zweiten Konsul'],
        ['Veto', 'Ein Tribun stoppt einen Beschluss'],
        ['Ämterlaufbahn', 'Gaius war erst Quästor, später Prätor'],
      ],
      'Ein Feldherr vererbt seinen Posten weiter',
      'Befristung, Doppelbesetzung, Einspruch und feste Laufbahn begrenzten die Macht.',
    ),
  ],
  [
    'polybios-teile',
    'Der Grieche Polybios lebte lange in Rom. Er erklärte Roms Stärke damit, dass mehrere Kräfte zusammenwirkten.',
    classify(
      'Polybios verglich Teile der Verfassung mit Herrschaftsformen. Ordne zu.',
      ['wie eine Königsherrschaft', 'wie eine Herrschaft weniger Vornehmer', 'wie eine Volksherrschaft'],
      [
        ['Die Konsuln mit Befehlsgewalt', 0],
        ['Der Senat mit seinem Einfluss', 1],
        ['Die Volksversammlungen', 2],
      ],
      'Polybios sah in Konsuln, Senat und Volk drei Kräfte, die sich gegenseitig begrenzten.',
    ),
  ],
  [
    'gegenseitig',
    'Nach Polybios konnte keine der drei Kräfte ohne die anderen viel ausrichten. Ein Feldherr brauchte zum Beispiel Geld und Nachschub.',
    cause(
      'Wie bremsen sich die Teile gegenseitig? Ordne zu.',
      [
        ['Ein Konsul führt Krieg', 'Er braucht den Senat für Geld und Versorgung'],
        ['Der Senat fasst einen Beschluss', 'Ein Volkstribun kann Einspruch einlegen'],
        ['Jemand will Konsul werden', 'Er muss die Bürger für sich gewinnen'],
        ['Ein Beamter missbraucht sein Amt', 'Nach der Amtszeit kann er angeklagt werden'],
      ],
      'Wahl, Geld, Einspruch und Anklage sorgten dafür, dass niemand frei schalten konnte.',
    ),
  ],
  [
    'zensor',
    'In größeren Abständen wurden zwei besondere Beamte gewählt. Sie zählten die Bürger und schätzten ihr Vermögen.',
    write(
      'Wie heißt der Beamte, der die Bürger zählte und über die Liste der Senatoren entschied?',
      ['Zensor', 'Censor', 'Zensoren', 'Censoren'],
      'Die Zensoren führten die Bürgerlisten und bestimmten die Mitglieder des Senats.',
    ),
  ],
  [
    'vergleich-heute',
    'Manche Gedanken der Republik kennt man auch heute. Trotzdem war vieles anders als in einer modernen Demokratie.',
    classify(
      'Gilt das für die römische Republik, für Deutschland heute oder für beide?',
      ['nur Rom', 'nur Deutschland heute', 'beide'],
      [
        ['Nur Männer dürfen wählen', 0],
        ['Menschen können versklavt werden', 0],
        ['Frauen wählen das Parlament mit', 1],
        ['Ämter werden auf Zeit vergeben', 2],
      ],
      'Ämter auf Zeit gibt es in beiden. Wahlrecht für alle Erwachsenen kannte Rom nicht.',
    ),
  ],
  [
    'wahlrede',
    'Vor Wahlen warben Bewerber in Rom um Stimmen. Wer gewählt werden wollte, musste die Bürger für sich gewinnen.',
    source({
      mode: 'text',
      question: 'Eine erfundene Wahlrede: Was ist Versprechen, was Selbstlob?',
      source: example('Rede eines Bewerbers'),
      categories: ['Versprechen', 'Selbstlob'],
      segments: [
        { text: 'Bürger, hört mich an!' },
        { text: 'Ich werde neue Brunnen bauen lassen.', category: 'Versprechen' },
        { text: 'Niemand in der Stadt ist so ehrlich wie ich.', category: 'Selbstlob' },
        { text: 'Die Märkte werde ich streng prüfen.', category: 'Versprechen' },
        { text: 'Mein Mut ist weit und breit berühmt.', category: 'Selbstlob' },
      ],
      solution: 'Versprechen: Sätze 2 und 4; Selbstlob: Sätze 3 und 5',
      explanation: 'Versprechen sagen, was jemand tun will. Selbstlob sagt, wie großartig der Redner angeblich ist.',
    }),
  ],
  [
    'zwei-konsuln',
    'Zwei Konsuln hatten dieselben Rechte. Die Römer wollten damit verhindern, dass wieder einer wie ein König herrschte.',
    mc(
      'Konsul Titus will ein neues Vorhaben, Konsul Aulus ist strikt dagegen. Was folgt daraus?',
      'Aulus kann das Vorhaben seines Kollegen aufhalten',
      ['Titus entscheidet allein, weil er zuerst sprach', 'Beide verlieren sofort und für immer ihr Amt', 'Der Senat wählt sofort einen dritten Konsul dazu'],
      'Weil beide gleich viel Macht hatten, konnte einer den anderen stoppen.',
    ),
  ],
  [
    'tribun-wer',
    'Das Amt des Volkstribunen entstand im Streit der Stände. Es sollte eine bestimmte Gruppe vor der Willkür der Beamten schützen.',
    mc(
      'Ein Patrizier möchte Volkstribun werden. Was gilt in der Republik?',
      'Das geht nicht, das Amt ist Plebejern vorbehalten',
      ['Das geht, wenn er zuvor zweimal Konsul gewesen ist', 'Das geht nur, wenn der Senat ihn dazu ernennt', 'Das geht, weil Patrizier jedes Amt erben können'],
      'Volkstribun konnte nur werden, wer kein Patrizier war.',
    ),
    'Volkstribun',
  ],
  [
    'tribun-schutz',
    'Das Amt entstand im Streit der Stände. Sein Inhaber sollte Plebejern gegen harte Beamte beistehen können.',
    multi(
      'Was galt für einen Volkstribunen? Wähle zwei.',
      ['Er durfte nicht körperlich angegriffen werden', 'Er wurde jeweils für ein Jahr gewählt'],
      ['Er führte in jedem Krieg allein das Heer', 'Er gab sein Amt an seinen Sohn weiter', 'Er durfte nur von Patriziern gewählt werden'],
      'Die Person des Tribunen galt als unverletzlich, und auch dieses Amt war auf ein Jahr begrenzt.',
    ),
    'Volkstribun',
  ],
])

// ---------------------------------------------------------------------------
// Punische Kriege
// ---------------------------------------------------------------------------
const PUNISCH = topic('punische', 'Punische Kriege', [
  [
    'hannibal-route',
    'Hannibal brach mit seinem Heer in Spanien auf. Er zog durch den Süden Galliens und über die Alpen nach Italien.',
    map({
      mode: 'route',
      map: 'mittelmeer',
      question: 'Hannibals Weg: Tippe nacheinander an: seinen Aufbruchsort in Spanien, die Stadt, an der er nördlich vorbeizog, und den Ort seines großen Sieges in Süditalien.',
      places: ['carthagonova', 'massilia', 'cannae', 'karthago', 'syrakus'],
      route: ['carthagonova', 'massilia', 'cannae'],
      solution: 'Neukarthago → Gegend bei Massilia → Cannae',
      explanation: 'Von Neukarthago ging es nach Norden, nördlich an Massilia vorbei über die Alpen und später bis Cannae in Süditalien.',
    }),
  ],
  [
    'karte-karthago',
    'Karthago war eine reiche Handelsstadt. Sie besaß Stützpunkte an vielen Küsten des westlichen Mittelmeers.',
    map({
      mode: 'select',
      map: 'mittelmeer',
      question: 'Wo lag die Stadt, gegen die Rom die Punischen Kriege führte? Tippe den richtigen Punkt auf der Karte an.',
      places: ['karthago', 'alexandria', 'athen', 'massilia', 'byzanz'],
      targets: ['karthago'],
      solution: 'Karthago',
      explanation: 'Karthago lag in Nordafrika, in der Nähe des heutigen Tunis.',
    }),
  ],
  [
    'ablauf-krieg2',
    'Der zweite Krieg begann mit einem Streit in Spanien und endete in Afrika. Dazwischen stand Hannibals Heer lange in Italien.',
    sort(
      'Ordne den Verlauf des Zweiten Punischen Krieges.',
      ['Hannibal erobert Sagunt in Spanien', 'Er führt sein Heer über die Alpen', 'Er siegt bei Cannae', 'Scipio greift in Nordafrika an', 'Rom siegt bei Zama'],
      'Sagunt 219, Alpen 218, Cannae 216, Scipios Angriff in Afrika 204 und Zama 202 v. Chr.',
    ),
  ],
  [
    'ergebnisse',
    'Jeder der drei Kriege hatte ein anderes Ergebnis. Karthago wurde dabei immer schwächer.',
    match(
      'Ordne jedem Krieg sein wichtigstes Ergebnis zu.',
      [
        ['Erster Punischer Krieg', 'Sizilien wird römisch'],
        ['Zweiter Punischer Krieg', 'Karthago verliert Flotte und Besitz in Spanien'],
        ['Dritter Punischer Krieg', 'Die Stadt Karthago wird zerstört'],
      ],
      'Karthago erobert die Stadt Rom',
      'Aus einem Streit um Sizilien wurde am Ende die Vernichtung Karthagos.',
    ),
  ],
  [
    'ursachen',
    'Zwei starke Mächte standen sich am westlichen Mittelmeer gegenüber. Beide wollten Einfluss auf Inseln und Handelswege.',
    cause(
      'Ordne jeder Ursache ihre Folge zu.',
      [
        ['Rom greift auf Sizilien ein', 'Es kommt zum Krieg mit Karthago'],
        ['Rom hat zunächst kaum Kriegsschiffe', 'Die Römer bauen eine große Flotte'],
        ['Karthago verliert Sizilien und Sardinien', 'Es baut sich in Spanien neue Macht auf'],
        ['Hannibal bedroht Italien lange', 'Scipio greift Karthago in Afrika an'],
      ],
      'Jede Seite reagierte auf den Zug der anderen.',
    ),
  ],
  [
    'perspektive',
    'Über die Kriege schrieben Autoren wie Polybios und Livius. Bei jedem Bericht lohnt die Frage, wer ihn wann und für wen geschrieben hat.',
    mc(
      'Warum muss man Berichte über Hannibal vorsichtig lesen?',
      'Sie stammen aus der Welt seiner Gegner',
      ['Sie wurden alle von Hannibal selbst verfasst', 'Sie sind erst vor wenigen Jahren entstanden', 'Sie handeln nie von Schlachten oder Kriegen'],
      'Wer über den Feind schreibt, urteilt oft parteiisch. Karthagische Stimmen fehlen.',
    ),
  ],
  [
    'streit-senat',
    'Der Grieche Plutarch erzählt, Cato habe seine Reden im Senat mit derselben Meinung über Karthago beendet. Sein Gegenspieler Scipio Nasica soll sich gegen die Zerstörung ausgesprochen haben.',
    source({
      mode: 'text',
      question: 'Zwei erfundene Senatoren streiten über Karthago: Wer will Zerstörung, wer Schonung?',
      source: example('Streit im Senat'),
      categories: ['für Zerstörung', 'für Schonung'],
      segments: [
        { text: 'Diese reiche Stadt bleibt eine Gefahr für uns.', category: 'für Zerstörung' },
        { text: 'Ein starker Nachbar hält uns wachsam, lasst ihn bestehen.', category: 'für Schonung' },
        { text: 'Solange ihre Mauern stehen, finde ich keine Ruhe.', category: 'für Zerstörung' },
        { text: 'Gegen eine entwaffnete Stadt ist kein Krieg nötig.', category: 'für Schonung' },
        { text: 'Die Sitzung beginnt am Morgen.' },
      ],
      solution: 'Zerstörung: Sätze 1 und 3; Schonung: Sätze 2 und 4',
      explanation: 'Gefahr und Mauern sprechen für Krieg. Wachsamkeit und Entwaffnung sprechen für Schonung.',
    }),
  ],
  [
    'folgen',
    'Der Sieg über Karthago veränderte Rom stark. Nicht alle Menschen hatten davon Vorteile.',
    multi(
      'Was waren Folgen der Kriege? Wähle zwei.',
      ['Rom bekam Provinzen außerhalb Italiens', 'Viele Besiegte wurden versklavt'],
      ['Rom gab Sizilien an Karthago zurück', 'Die Römer schafften ihr Heer für immer ab', 'Karthago übernahm die Herrschaft über Italien'],
      'Neue Provinzen brachten Reichtum, die Kriege brachten aber auch viel Leid und Sklaverei.',
    ),
  ],
  [
    'bauern',
    'Viele römische Bauern waren jahrelang als Soldaten unterwegs. Zu Hause blieben ihre Felder liegen.',
    sort(
      'Ordne, was manchen Kleinbauern geschah.',
      ['Der Bauer zieht für viele Jahre in den Krieg', 'Sein Hof verfällt und er macht Schulden', 'Er verkauft sein Land an einen Reichen', 'Er zieht ohne Land in die Stadt'],
      'Langer Kriegsdienst konnte Bauern um Hof und Lebensgrundlage bringen.',
    ),
  ],
  [
    'provinz-wort',
    'Gebiete außerhalb Italiens, die ein römischer Statthalter verwaltete, hatten einen eigenen Namen. Ihre Bewohner mussten Abgaben zahlen.',
    write(
      'Wie nannten die Römer ein erobertes Gebiet unter einem Statthalter?',
      ['Provinz', 'provincia', 'eine Provinz'],
      'Sizilien wurde nach dem ersten Krieg die erste Provinz.',
    ),
  ],
  [
    'spanne-drei',
    'Die drei Kriege verteilen sich über mehr als hundert Jahre. Dazwischen lagen lange Pausen.',
    timeline({
      mode: 'span',
      question: 'Ziehe den Zeitraum vom Beginn des ersten bis zum Ende des dritten Punischen Krieges auf.',
      axis: { min: -320, max: -100, step: 1, tickStep: 50 },
      from: -264,
      to: -146,
      tolerance: 8,
      solution: '264 bis 146 v. Chr.',
      explanation: 'Vom Streit um Sizilien bis zur Zerstörung Karthagos vergingen 118 Jahre.',
    }),
  ],
  [
    'cannae',
    'Bei Cannae umschloss Hannibals kleineres Heer die Römer von mehreren Seiten. Trotz dieser Niederlage gab Rom nicht auf.',
    mc(
      'Warum gewann Rom den Krieg trotz schwerer Niederlagen wie bei Cannae?',
      'Rom konnte immer neue Soldaten aufstellen und hielt durch',
      ['Karthago bat gleich nach Cannae von sich aus um Frieden', 'Hannibal musste Italien sofort nach Cannae wieder räumen', 'Rom hatte bei Cannae in Wirklichkeit selbst gesiegt'],
      'Viele Bundesgenossen blieben Rom treu, und so ließen sich Verluste ersetzen.',
    ),
  ],
  [
    'personen',
    'In den Kriegen gegen Karthago traten berühmte Feldherren und Redner auf. Man sollte wissen, auf welcher Seite sie standen.',
    classify(
      'Gehört die Person zu Rom oder zu Karthago?',
      ['Rom', 'Karthago'],
      [
        ['Scipio, Sieger von Zama', 0],
        ['Cato, Senator', 0],
        ['Hannibal, Feldherr', 1],
        ['Hamilkar, Vater Hannibals', 1],
      ],
      'Scipio und Cato waren Römer, Hamilkar und Hannibal Karthager.',
    ),
  ],
  [
    'karte-sagunt',
    'Der Streit, der zum Zweiten Punischen Krieg führte, drehte sich um eine Stadt, die bei Rom Schutz gesucht haben soll. Hannibal belagerte sie monatelang.',
    map({
      mode: 'select',
      map: 'mittelmeer',
      names: true,
      question: 'Welche Stadt belagerte Hannibal, bevor Rom den Krieg erklärte? Tippe sie auf der Karte an.',
      places: ['sagunt', 'massilia', 'syrakus', 'carthagonova', 'tarent'],
      targets: ['sagunt'],
      solution: 'Sagunt',
      explanation: 'Hannibal eroberte Sagunt 219 v. Chr. Danach erklärte Rom den Krieg.',
    }),
    'Zweiter Punischer Krieg',
  ],
  [
    'drei-kriege-zuordnen',
    'Die drei Kriege hatten verschiedene Schauplätze. Erst ging es um eine Insel, dann stand ein Heer in Italien, zuletzt ging es um die Stadt Karthago selbst.',
    classify(
      'Zu welchem Punischen Krieg gehört das?',
      ['Erster Krieg', 'Zweiter Krieg', 'Dritter Krieg'],
      [
        ['Rom baut eine große Flotte', 0],
        ['Sizilien wird zur Provinz', 0],
        ['Hannibal überquert die Alpen', 1],
        ['Scipio siegt bei Zama', 1],
        ['Die Stadt Karthago wird zerstört', 2],
      ],
      'Flotte und Sizilien gehören zum ersten, Alpen und Zama zum zweiten, die Zerstörung zum dritten Krieg.',
    ),
  ],
])

// ---------------------------------------------------------------------------
// Vom Stadtstaat zum Weltreich: Raum, Provinzen, Karten
// ---------------------------------------------------------------------------
const WELTREICH = topic('weltreich', 'Römisches Reich', [
  [
    'karte-nordafrika',
    'Unter Kaiser Trajan war das Reich so groß wie nie zuvor. Es war damals in viele Provinzen eingeteilt.',
    map({
      mode: 'select',
      map: 'roemisches-reich-117',
      question: 'Tippe die zwei Provinzen an, die im Nordwesten Afrikas am Mittelmeer lagen (heute etwa Marokko, Algerien und Tunesien).',
      targets: ['mauretania', 'africa'],
      solution: 'Mauretania, Africa Proconsularis',
      explanation: 'Mauretania lag ganz im Westen, die Provinz Africa östlich davon beim früheren Karthago.',
    }),
  ],
  [
    'karte-inseln',
    'Die ersten Gebiete außerhalb der Halbinsel Italien, die Rom als Provinzen verwaltete, waren Inseln. Sie kamen nach dem ersten Krieg gegen Karthago unter römische Herrschaft.',
    map({
      mode: 'select',
      map: 'roemisches-reich-117',
      question: 'Tippe die drei großen Inseln im westlichen Mittelmeer an, die Rom von 241 bis 238 v. Chr. gewann.',
      targets: ['sicilia', 'sardinia', 'corsica'],
      solution: 'Sizilien, Sardinien, Korsika',
      explanation: 'Sizilien kam 241 v. Chr. an Rom, Sardinien und Korsika 238 v. Chr.',
    }),
  ],
  [
    'karte-erdteile',
    'Das Reich umfasste Länder auf drei Erdteilen. Das Mittelmeer lag mitten darin. Die Römer nannten es deshalb „unser Meer“.',
    map({
      mode: 'color',
      map: 'roemisches-reich-117',
      question: 'Auf welchem Erdteil liegt die Provinz? Färbe diese sechs: Italia, Dacia, Aegyptus, Mauretania, Syria und Galatia.',
      names: true,
      categories: ['Europa', 'Afrika', 'Asien'],
      answers: { Europa: ['italia', 'dacia'], Afrika: ['aegyptus', 'mauretania'], Asien: ['syria', 'galatia'] },
      solution: 'Europa: Italia, Dacia; Afrika: Aegyptus, Mauretania; Asien: Syria, Galatia',
      explanation: 'Dacia lag im heutigen Rumänien, Mauretania im Nordwesten Afrikas, Galatia in der heutigen Türkei.',
    }),
  ],
  [
    'etappen',
    'Rom wuchs in mehreren Schritten. Erst eine Stadt, dann die Halbinsel, dann die Länder rund um das Meer.',
    sort(
      'Ordne die Schritte des Wachstums.',
      ['Rom herrscht über die Umgebung in Latium', 'Rom beherrscht fast ganz Italien südlich des Po', 'Sizilien wird erste Provinz', 'Caesar erobert Gallien', 'Unter Trajan ist das Reich am größten'],
      'Latium, Italien, Sizilien, Gallien, Trajans Reich: So wuchs das Herrschaftsgebiet.',
    ),
  ],
  [
    'etappen-zeit',
    'Rom wuchs über mehrere Jahrhunderte. Manche Gebiete kamen durch Krieg, andere durch Bündnisse oder Erbschaft unter römische Herrschaft.',
    timeline({
      mode: 'place',
      question: 'Lege die Stationen der Eroberung auf den Zeitstrahl.',
      axis: { min: -300, max: 200, step: 1, tickStep: 100 },
      events: [
        { label: 'Sizilien wird römisch', year: -241, tolerance: 25 },
        { label: 'Karthago wird zerstört', year: -146, tolerance: 25 },
        { label: 'Ägypten wird römisch', year: -30, tolerance: 25 },
        { label: 'Größte Ausdehnung unter Trajan', year: 117, tolerance: 25 },
      ],
      solution: '241, 146, 30 v. Chr. und 117 n. Chr.',
      explanation: 'Von der ersten Provinz bis zur größten Ausdehnung vergingen mehr als 350 Jahre.',
    }),
  ],
  [
    'heutige-laender',
    'Viele heutige Staaten liegen auf früher römischem Boden. Die Grenzen von damals und heute sind aber verschieden.',
    match(
      'Ordne jeder römischen Provinz das heutige Land zu, in dem ein großer Teil von ihr lag.',
      [
        ['Aegyptus', 'Ägypten'],
        ['Britannia', 'Großbritannien'],
        ['Dacia', 'Rumänien'],
        ['Lusitania', 'Portugal'],
      ],
      'Schweden',
      'Aegyptus lag am Nil, Britannia auf der Insel, Dacia nördlich der unteren Donau, Lusitania im Westen der Iberischen Halbinsel.',
    ),
  ],
  [
    'res-gestae',
    'Kaiser Augustus ließ einen Bericht über seine Taten aufschreiben. Er sollte ihn in gutem Licht zeigen.',
    source({
      mode: 'evidence',
      question: 'Tippe den Teil an, der zeigt: Augustus rühmt sich, das Reich vergrößert zu haben.',
      statement: 'Augustus hat die Grenzen erweitert.',
      source: translated('Augustus', 'Tatenbericht', '14 n. Chr.', 'Kapitel 26, eigene Übersetzung, gekürzt'),
      segments: [
        { text: 'Bei allen Provinzen des römischen Volkes,' },
        { text: 'denen Völker benachbart waren,' },
        { text: 'die unserer Herrschaft nicht gehorchten,' },
        { text: 'habe ich die Grenzen erweitert.', evidence: true },
      ],
      solution: '„habe ich die Grenzen erweitert“',
      explanation: 'Der letzte Teil nennt die Vergrößerung. Augustus schreibt selbst über seinen Erfolg.',
    }),
  ],
  [
    'res-gestae-sicht',
    'Ein Herrscher, der über sich selbst schreibt, wählt aus. Die Sicht der Unterworfenen fehlt in solchen Berichten.',
    mc(
      'Augustus schreibt, er habe Länder „befriedet“. Was sollte man dabei bedenken?',
      'Für die Unterworfenen bedeutete das oft Krieg und Gewalt',
      ['Kein einziges Volk hat sich jemals gegen Rom gewehrt', 'Befrieden hieß, dass Rom alle Länder freiwillig verließ', 'Der Bericht stammt von den besiegten Völkern selbst'],
      '„Frieden“ aus römischer Sicht konnte Eroberung mit Waffen bedeuten.',
    ),
  ],
  [
    'mittel',
    'Eroberte Gebiete mussten auch gehalten werden. Dafür nutzte Rom mehrere Mittel. Reine Gewalt hätte auf Dauer nicht ausgereicht.',
    cause(
      'Ordne jedem Mittel seinen Zweck zu.',
      [
        ['Gut gebaute Straßen', 'Truppen kommen rasch in entfernte Gebiete'],
        ['Legionslager an den Grenzen', 'Feinde werden abgewehrt und Aufstände bekämpft'],
        ['Siedlungen für entlassene Soldaten', 'Römische Lebensweise breitet sich aus'],
        ['Bürgerrecht für treue Verbündete', 'Menschen fühlen sich an Rom gebunden'],
      ],
      'Straßen, Heer, Siedler und Rechte hielten das Reich zusammen.',
    ),
  ],
  [
    'seewege',
    'Rund um das Mittelmeer lagen römische Provinzen. Schiffe brachten Getreide, Öl und Wein nach Rom.',
    mc(
      'Warum war es für Rom so nützlich, alle Küsten des Mittelmeers zu beherrschen?',
      'Waren und Heere ließen sich sicherer über das Meer bringen',
      ['Die Küstenstädte mussten dadurch keine Abgaben mehr zahlen', 'Rom brauchte dann in Italien keine Häfen mehr', 'Kriege an Land waren dadurch nicht mehr möglich'],
      'Mit den Küsten in römischer Hand waren Seewege geschützter.',
    ),
  ],
  [
    'grenzfluesse',
    'Flüsse bildeten an vielen Stellen die Grenze des Reiches. Jenseits davon lebten Germanen und andere Völker.',
    multi(
      'Welche zwei Flüsse bildeten lange Teile der Nordgrenze des Römischen Reiches?',
      ['Rhein', 'Donau'],
      ['Nil', 'Ebro', 'Po'],
      'Rhein und Donau trennten über weite Strecken das Reich von den Gebieten dahinter.',
    ),
  ],
  [
    'stadtstaat-begriff',
    'Am Anfang gehörten zu Rom nur die Stadt und das Land ringsum. Ähnlich waren viele Gemeinwesen in Griechenland aufgebaut.',
    write(
      'Wie nennt man einen Staat, der aus einer Stadt und ihrem Umland besteht?',
      ['Stadtstaat', 'ein Stadtstaat', 'Stadt-Staat', 'Polis'],
      'Athen, Sparta und das frühe Rom waren Stadtstaaten.',
    ),
  ],
  [
    'karte-aegypten',
    'Im Osten traf Rom auf alte, reiche Länder, in denen viele Griechisch sprachen. Sie wurden nach und nach zu Provinzen.',
    map({
      mode: 'select',
      map: 'roemisches-reich-117',
      question: 'Tippe die Provinz an, in der die Stadt Alexandria und der Unterlauf des Nils lagen.',
      targets: ['aegyptus'],
      solution: 'Aegyptus',
      explanation: 'Ägypten mit Alexandria kam 30 v. Chr. an Rom.',
    }),
  ],
  [
    'karte-gallien',
    'Gallien wurde nicht auf einmal römisch. Den größten Teil eroberte Caesar von 58 bis 51 v. Chr.',
    map({
      mode: 'select',
      map: 'roemisches-reich-117',
      question: 'Schon vor Caesar gehörte ein Teil Galliens am Mittelmeer zum Reich. Tippe diese Provinz an.',
      targets: ['narbonensis'],
      solution: 'Gallia Narbonensis',
      explanation: 'Der Süden des heutigen Frankreich war schon im 2. Jahrhundert v. Chr. eine römische Provinz.',
    }),
    'Gallia Narbonensis',
  ],
  [
    'germanien-grenze',
    'Unter Augustus versuchten römische Heere, Gebiete östlich des Rheins zu gewinnen. Im Jahr 9 n. Chr. gingen dabei drei Legionen verloren.',
    mc(
      'Was war eine Folge der Niederlage des Varus für die Grenzen des Reiches?',
      'Der Rhein blieb auf lange Zeit eine wichtige Grenze',
      ['Rom gab sofort alle Gebiete außerhalb Italiens auf', 'Die Germanen wurden Herren über die Stadt Rom', 'Das Mittelmeer wurde zur neuen Nordgrenze'],
      'Rom gab die Eroberung der Gebiete östlich des Rheins nach einigen Jahren auf. Der Fluss blieb lange Grenze.',
    ),
    'Varusschlacht',
  ],
])

// ---------------------------------------------------------------------------
// Bürgerrecht: Rechtsstatus und Stufen, Verleihung bis 212
// ---------------------------------------------------------------------------
const BUERGERRECHT = topic('buergerrecht', 'Römisches Bürgerrecht', [
  [
    'fallkarten',
    'In Rom hatten nicht alle Menschen dieselben Rechte. Entscheidend war, welchen rechtlichen Status jemand hatte.',
    match(
      'Bestimme den Status jeder Person.',
      [
        ['Gaius, in Rom frei geboren, seine Eltern sind Bürger', 'Römischer Bürger'],
        ['Phoebe, gehört einem Herrn und darf verkauft werden', 'Sklavin'],
        ['Demetrios, freier Händler aus einer Provinz ohne Bürgerrecht', 'Fremder ohne Bürgerrecht'],
        ['Felix, von seinem römischen Herrn freigelassen', 'Freigelassener'],
      ],
      'Gewählter Volkstribun',
      'Herkunft und Freilassung entschieden über den Status.',
    ),
  ],
  [
    'paulus',
    'Die Apostelgeschichte erzählt, wie Paulus in Jerusalem gefesselt wurde und ausgepeitscht werden sollte. Dann nannte er seinen Status.',
    mc(
      'Warum erschrak der römische Befehlshaber, als er erfuhr, dass Paulus römischer Bürger war?',
      'Einen Bürger ohne Urteil zu fesseln und zu schlagen, war verboten',
      ['Ein Bürger durfte niemals mit Soldaten sprechen', 'Paulus war damit selbst sein Vorgesetzter geworden', 'Bürger mussten sofort als Sklaven verkauft werden'],
      'Das Bürgerrecht schützte vor Strafen ohne ordentliches Verfahren.',
    ),
  ],
  [
    'cicero-verres',
    'Der Redner Cicero klagte 70 v. Chr. den Statthalter Verres an. Er warf ihm vor, in Sizilien schweres Unrecht begangen zu haben.',
    source({
      mode: 'evidence',
      question: 'Tippe den Teil an, der zeigt: Der Geschlagene berief sich auf sein Bürgerrecht.',
      statement: 'Der Mann rief, dass er römischer Bürger sei.',
      source: translated('Cicero', 'Rede gegen Verres', '70 v. Chr.', 'Buch 5, Abschnitt 162, eigene Übersetzung, gekürzt'),
      segments: [
        { text: 'Mitten auf dem Marktplatz von Messana' },
        { text: 'wurde ein römischer Bürger mit Ruten geschlagen.' },
        { text: 'Zwischen Schmerz und dem Klatschen der Schläge' },
        { text: 'hörte man von ihm nur: „Ich bin römischer Bürger.“', evidence: true },
      ],
      solution: '„Ich bin römischer Bürger.“',
      explanation: 'Der Mann nennt sein Bürgerrecht, weil es ihn hätte schützen sollen.',
    }),
  ],
  [
    'rechte-pflichten',
    'Wer das Bürgerrecht besaß, hatte Vorteile. Zugleich erwartete der Staat etwas von ihm.',
    classify(
      'Recht oder Pflicht eines männlichen Bürgers?',
      ['Recht', 'Pflicht'],
      [
        ['In der Volksversammlung abstimmen', 0],
        ['Verträge nach römischem Recht schließen', 0],
        ['Bei Bedarf im Heer dienen', 1],
        ['Sein Vermögen für die Bürgerliste angeben', 1],
      ],
      'Abstimmen und Verträge sind Rechte. Heeresdienst und Angaben für die Schätzung sind Pflichten.',
    ),
  ],
  [
    'ausweitung',
    'Am Anfang besaßen nur Menschen aus Rom und wenigen Orten das volle Bürgerrecht. Nach und nach kamen immer mehr dazu.',
    sort(
      'Ordne, wie sich das Bürgerrecht ausbreitete.',
      ['Vor allem die Bewohner Roms und seiner Umgebung sind Bürger', 'Nach dem Bundesgenossenkrieg werden viele Italiker Bürger', 'Kaiser verleihen es an Städte und Soldaten in den Provinzen', 'Caracalla gibt es fast allen Freien im Reich'],
      'Aus dem Recht einer Stadt wurde ein Recht für fast alle Freien im Reich.',
    ),
  ],
  [
    'strahl-ausweitung',
    'Zwei große Schritte bei der Ausweitung sind besonders bekannt. Der eine betraf Italien, der andere das ganze Reich.',
    timeline({
      mode: 'place',
      question: 'Lege die Ereignisse auf den Zeitstrahl.',
      axis: { min: -200, max: 300, step: 1, tickStep: 100 },
      events: [
        { label: 'Bürgerrecht für viele Italiker', year: -89, tolerance: 20 },
        { label: 'Octavian erhält den Namen Augustus', year: -27, tolerance: 20 },
        { label: 'Fast alle Freien werden Bürger', year: 212, tolerance: 20 },
      ],
      solution: 'um 89 v. Chr., 27 v. Chr., 212 n. Chr.',
      explanation: 'Um 89 v. Chr. kamen viele Italiker hinzu, 212 n. Chr. fast alle Freien im Reich.',
    }),
  ],
  [
    'bundesgenossen',
    'Roms Verbündete in Italien kämpften lange in römischen Kriegen mit. In den römischen Volksversammlungen durften sie nicht abstimmen.',
    cause(
      'Ordne jeder Lage die Folge zu.',
      [
        ['Verbündete kämpfen für Rom, haben aber kein Stimmrecht', 'Sie fordern das Bürgerrecht'],
        ['Rom lehnt die Forderung ab', 'Es kommt zum Bundesgenossenkrieg'],
        ['Rom will den Krieg beenden', 'Es gewährt vielen das Bürgerrecht'],
      ],
      'Aus der Forderung wurde Krieg, und am Ende gab Rom nach.',
    ),
  ],
  [
    'freilassung',
    'Sklaven galten rechtlich als Besitz. Manche wurden freigelassen und bekamen dadurch eine neue Stellung.',
    multi(
      'Was galt für die Freilassung durch einen römischen Bürger? Wähle zwei.',
      ['Der Freigelassene wurde meist Bürger mit Einschränkungen', 'Seine danach frei geborenen Kinder hatten volle Rechte'],
      ['Der Freigelassene wurde sofort Konsul', 'Der Freigelassene blieb für immer Besitz seines Herrn', 'Seine später geborenen Kinder waren Sklaven'],
      'Freilassung konnte den Weg ins Bürgerrecht öffnen, für die später geborenen Kinder ohne die alten Einschränkungen.',
    ),
  ],
  [
    'buergerin',
    'Frauen aus Bürgerfamilien galten als römische Bürgerinnen. Ihre Rechte unterschieden sich aber von denen der Männer.',
    mc(
      'Was konnte eine römische Bürgerin nicht?',
      'In der Volksversammlung mit abstimmen',
      ['Kinder bekommen, die Bürger sein konnten', 'Als freie Person in Rom leben', 'Am Leben in Familie und Stadt teilnehmen'],
      'Bürgerinnen waren frei, hatten aber kein Stimmrecht und konnten keine Ämter übernehmen.',
    ),
  ],
  [
    'caracalla',
    'Im Jahr 212 erließ ein Kaiser eine Verordnung zum Bürgerrecht. Über seine Gründe streitet die Forschung; genannt werden auch Einnahmen aus Steuern.',
    write(
      'Welcher Kaiser gab 212 n. Chr. fast allen Freien im Reich das Bürgerrecht?',
      ['Caracalla', 'Kaiser Caracalla'],
      'Die Verordnung heißt Constitutio Antoniniana, nach dem amtlichen Namen Caracallas.',
    ),
  ],
  [
    'vergleich-buerger',
    'Auch heute ist mit der Staatsangehörigkeit ein Bündel von Rechten verbunden. Manche Rechte gelten aber für alle Menschen.',
    classify(
      'Hängt das Recht in Deutschland heute an der Staatsangehörigkeit, oder steht es allen Menschen zu?',
      ['nur Staatsangehörige', 'alle Menschen'],
      [
        ['Den Bundestag wählen', 0],
        ['In den Bundestag gewählt werden', 0],
        ['Die Würde darf nicht verletzt werden', 1],
        ['Seine Meinung frei sagen', 1],
      ],
      'Bundestagswahlen sind an die deutsche Staatsangehörigkeit gebunden. Würde und Meinungsfreiheit gelten für alle.',
    ),
  ],
  [
    'karte-italien',
    'Das Reich war in viele Provinzen eingeteilt. Die Halbinsel, von der die Eroberungen ausgingen, hatte eine Sonderstellung und war keine Provinz.',
    map({
      mode: 'select',
      map: 'roemisches-reich-117',
      question: 'Wo liegt das Gebiet, dessen freie Bewohner schon im 1. Jahrhundert v. Chr. fast alle Bürger waren? Tippe es auf der Karte an.',
      targets: ['italia'],
      solution: 'Italia',
      explanation: 'Nach dem Bundesgenossenkrieg bekamen die Freien südlich des Po das Bürgerrecht; der Norden folgte unter Caesar.',
    }),
  ],
  [
    'hilfssoldaten',
    'Viele Menschen in den Provinzen wollten Bürger werden. Manche dienten dafür jahrzehntelang als Hilfssoldaten.',
    mc(
      'Ein Mann aus einer Provinz dient 25 Jahre als Hilfssoldat. Was erhielt er in der Kaiserzeit am Ende meist als Lohn?',
      'Das römische Bürgerrecht',
      ['Das Amt eines Konsuls', 'Eine ganze Provinz als Besitz', 'Einen Sitz im Senat'],
      'Nach langem Dienst bekamen Hilfssoldaten meist das Bürgerrecht.',
    ),
  ],
  [
    'diplom',
    'Von entlassenen Hilfssoldaten sind Bronzetäfelchen erhalten. Die Forschung nennt sie Militärdiplome.',
    mc(
      'Wozu brauchte ein entlassener Hilfssoldat ein Militärdiplom?',
      'Um sein neues Bürgerrecht nachweisen zu können',
      ['Um damit auf dem Markt wie mit Geld zu zahlen', 'Um sofort wieder ins Heer eintreten zu müssen', 'Um seinen früheren Feldherrn zu verklagen'],
      'Die Urkunde hielt fest, dass der Soldat nach seinem Dienst das Bürgerrecht erhalten hatte.',
    ),
    'Auxiliartruppen',
  ],
  [
    'dauer-ausweitung',
    'Die Ausweitung des Bürgerrechts dauerte sehr lange. Um 89 v. Chr. kamen viele Italiker hinzu, 212 n. Chr. fast alle Freien im Reich.',
    timeline({
      mode: 'duration',
      question: 'Wie viele Jahre liegen zwischen 89 v. Chr. und 212 n. Chr.? Denke an die Zeitenwende.',
      axis: { min: -150, max: 300, step: 1, tickStep: 100 },
      from: -89,
      to: 212,
      label: 'Zeit zwischen den Schritten',
      solution: '300 Jahre',
      explanation: '89 und 212 ergeben 301. Ohne ein Jahr 0 sind es 300 Jahre.',
    }),
  ],
])

// ---------------------------------------------------------------------------
// Wirkung für Europa: Sprache, Recht, Bauten, Kalender, Städte
// ---------------------------------------------------------------------------
const ROM = topic('rom', 'Römisches Reich', [
  [
    'wasserweg',
    'Die Römer leiteten frisches Wasser über weite Strecken in ihre Städte. Das Wasser floss allein durch ein leichtes Gefälle.',
    sort(
      'Ordne den Weg des Wassers in einer römischen Wasserleitung.',
      ['Eine Quelle im höheren Land wird gefasst', 'Das Wasser fließt in einer Rinne mit leichtem Gefälle', 'Ein Verteiler in der Stadt leitet es weiter', 'Menschen holen es an öffentlichen Brunnen'],
      'Fassung, Leitung, Verteilung und Brunnen folgen aufeinander.',
    ),
    'Aquädukt',
  ],
  [
    'lehnwoerter',
    'Viele deutsche Wörter stammen aus dem Lateinischen. Sie kamen oft zusammen mit neuen Dingen zu den Germanen.',
    match(
      'Ordne jedem lateinischen Wort das deutsche Wort zu, das daraus entstand.',
      [
        ['murus', 'Mauer'],
        ['fenestra', 'Fenster'],
        ['vinum', 'Wein'],
        ['tegula', 'Ziegel'],
      ],
      'Haus',
      'Mauer, Fenster, Wein und Ziegel kommen aus dem Lateinischen. „Haus“ ist ein germanisches Wort.',
    ),
    'Latein',
  ],
  [
    'stadtnamen',
    'Manche Städte in Deutschland gehen auf römische Gründungen zurück. Ihre Namen haben sich im Lauf der Zeit verändert.',
    match(
      'Ordne jedem römischen Namen die heutige Stadt zu.',
      [
        ['Colonia', 'Köln'],
        ['Augusta Vindelicum', 'Augsburg'],
        ['Mogontiacum', 'Mainz'],
        ['Augusta Treverorum', 'Trier'],
      ],
      'Dresden',
      'Köln, Augsburg, Mainz und Trier waren römische Städte. Dresden entstand erst im Mittelalter.',
    ),
  ],
  [
    'karte-staedte',
    'Rom beherrschte Gebiete westlich des Rheins und südlich der Donau. Die Gebiete weit im Norden und Osten des heutigen Deutschland gehörten nie dauerhaft dazu.',
    map({
      mode: 'select',
      map: 'mitteleuropa',
      names: true,
      question: 'Tippe die drei Städte an, die aus römischen Siedlungen entstanden sind.',
      places: [
        { id: 'koeln', name: 'Köln', lon: 6.96, lat: 50.94 },
        { id: 'trier', name: 'Trier', lon: 6.64, lat: 49.76 },
        { id: 'augsburg', name: 'Augsburg', lon: 10.9, lat: 48.37 },
        'berlin',
        { id: 'dresden', name: 'Dresden', lon: 13.74, lat: 51.05 },
        { id: 'rostock', name: 'Rostock', lon: 12.13, lat: 54.09 },
      ],
      targets: ['koeln', 'trier', 'augsburg'],
      solution: 'Köln, Trier, Augsburg',
      explanation: 'Alle drei liegen im früher römischen Gebiet. Berlin, Dresden und Rostock entstanden erst im Mittelalter.',
    }),
  ],
  [
    'sprachen',
    'Aus dem gesprochenen Latein entwickelten sich im Lauf der Jahrhunderte neue Sprachen. Man nennt sie romanisch.',
    classify(
      'Stammt die Sprache vom Latein ab?',
      ['romanische Sprache', 'keine romanische Sprache'],
      [
        ['Italienisch', 0],
        ['Spanisch', 0],
        ['Rumänisch', 0],
        ['Polnisch', 1],
        ['Schwedisch', 1],
      ],
      'Italienisch, Spanisch und Rumänisch sind romanisch. Polnisch ist slawisch, Schwedisch germanisch.',
    ),
    'Romanische Sprachen',
  ],
  [
    'kalender',
    'Unser Kalender geht auf eine Reform unter Caesar zurück. Sie wurde später noch einmal leicht verbessert.',
    multi(
      'Welche zwei Monate sind nach bedeutenden Römern benannt?',
      ['Juli', 'August'],
      ['Januar', 'April', 'Oktober'],
      'Juli ehrt Julius Caesar, August ehrt Augustus.',
    ),
    'Julianischer Kalender',
  ],
  [
    'recht',
    'Römische Juristen haben viele Regeln genau durchdacht. Kaiser Justinian ließ sie im 6. Jahrhundert sammeln.',
    classify(
      'Gilt dieser römische Rechtsgedanke auch heute noch in ähnlicher Form?',
      ['gilt heute in ähnlicher Form', 'gilt heute nicht mehr'],
      [
        ['Auch die andere Seite muss angehört werden', 0],
        ['Im Zweifel wird für den Angeklagten entschieden', 0],
        ['Menschen dürfen als Eigentum verkauft werden', 1],
        ['Der Vater hat fast unbegrenzte Gewalt über erwachsene Kinder', 1],
      ],
      'Anhörung und Zweifelssatz wirken nach. Sklaverei und die Gewalt des Vaters über Erwachsene gibt es im heutigen Recht nicht.',
    ),
    'Corpus iuris civilis',
  ],
  [
    'bauen',
    'Römische Baumeister nutzten Bögen und eine Art Beton. Damit konnten sie sehr große und haltbare Bauten errichten.',
    cause(
      'Ordne jeder römischen Technik ihren Nutzen zu.',
      [
        ['Rundbogen aus Keilsteinen', 'Die Last wird seitlich nach unten geleitet'],
        ['Römischer Beton', 'Große Kuppeln werden möglich'],
        ['Fußbodenheizung', 'Räume in Bädern werden warm'],
        ['Gepflasterte Straßen mit Unterbau', 'Wege bleiben auch bei Regen befahrbar'],
      ],
      'Viele dieser Ideen wurden später wieder aufgegriffen.',
    ),
    'Opus caementitium',
  ],
  [
    'pont',
    'Der Pont du Gard in Südfrankreich ist ein Teil einer römischen Wasserleitung. Er ist fast 50 Meter hoch und steht seit fast 2000 Jahren.',
    source({
      mode: 'image',
      question: 'Der Pont du Gard gehört zu einer Wasserleitung nach Nîmes. Was zeigen die markierten Stellen? Tippe einen Punkt und dann die Aussage an.',
      source: { author: 'Römische Baumeister', title: 'Pont du Gard', year: 'um 50 n. Chr.', reference: 'Bauwerk bei Nîmes, heutiges Foto', kind: 'original' },
      image: { src: '/history/ge-k6-pont-du-gard.jpg', alt: 'Ein hohes Bauwerk aus Stein mit drei Reihen von Bögen über einem Flusstal', attribution: 'Foto: Benh LIEU SONG, CC BY-SA 3.0, Wikimedia Commons', width: 960, height: 371 },
      points: [
        { x: 30, y: 21, meaning: 'Ganz oben floss das Wasser zur Stadt' },
        { x: 66, y: 42, meaning: 'Trägt die Last und überspannt das Tal' },
        { x: 17, y: 83, meaning: 'Hindernis, das überquert werden musste' },
      ],
      distractors: ['Bahn für Wagenrennen der Kaiser'],
      solution: 'oberste Reihe: Wasser; große Bögen: tragen; Fluss: Hindernis',
      explanation: 'Über die oberste Ebene lief die Wasserrinne. Die großen Bögen darunter tragen sie über das Flusstal.',
    }),
    'Pont du Gard',
  ],
  [
    'film',
    'Filme über Rom zeigen oft prächtige Szenen. Sie dürfen erfinden, Forscher müssen dagegen belegen.',
    source({
      mode: 'text',
      question: 'Werbetext für einen erfundenen Film: Was lässt sich an Funden prüfen, was ist Werbung mit Spannung?',
      source: example('Filmankündigung'),
      categories: ['prüfbar', 'Werbung'],
      segments: [
        { text: 'In Rom gab es große Badeanlagen.', category: 'prüfbar' },
        { text: 'Nie war ein Held so furchtlos wie dieser!', category: 'Werbung' },
        { text: 'Wasserleitungen versorgten die Stadt.', category: 'prüfbar' },
        { text: 'Ein Kampf, der dir den Atem raubt.', category: 'Werbung' },
        { text: 'Ab Freitag im Kino.' },
      ],
      solution: 'prüfbar: Sätze 1 und 3; Werbung: Sätze 2 und 4',
      explanation: 'Bäder und Leitungen sind durch Reste belegt. Der furchtlose Held und die Spannung sind Werbung.',
    }),
  ],
  [
    'forum-wort',
    'Jede römische Stadt hatte einen großen Platz im Zentrum. Dort lagen oft Tempel, Markt und Amtsgebäude.',
    write(
      'Wie nannten die Römer den zentralen Platz einer Stadt?',
      ['Forum', 'das Forum'],
      'Das Forum war Mittelpunkt für Handel, Politik und Gericht.',
    ),
  ],
  [
    'spuren-zeit',
    'Manche Nachwirkungen Roms sind erst lange nach dem Ende des Reiches wichtig geworden. Gelehrte entdeckten antikes Wissen immer wieder neu.',
    sort(
      'Ordne von früh nach spät.',
      ['Römer bauen Wasserleitungen und Straßen', 'Justinian lässt das römische Recht sammeln', 'Gelehrte der Renaissance bewundern antike Kunst', 'Deutschland bekommt das Bürgerliche Gesetzbuch'],
      'Antike, 6. Jahrhundert, Renaissance und das Gesetzbuch von 1900 zeigen, wie lange Rom nachwirkt.',
    ),
  ],
  [
    'zahlzeichen',
    'Spuren Roms begegnen uns oft, ohne dass wir sie bemerken. Man findet sie in Schrift, Sprache und auf Gebäuden.',
    mc(
      'Auf einem alten Haus steht „MCMXIV“. Was ist das?',
      'Eine Jahreszahl in römischen Zahlzeichen',
      ['Die Abkürzung für den Namen eines Kaisers', 'Ein lateinischer Spruch zum Schutz des Hauses', 'Die Hausnummer in griechischer Schrift'],
      'M steht für 1000, CM für 900, X für 10, IV für 4: zusammen 1914.',
    ),
  ],
  [
    'strassenbau',
    'Römische Fernstraßen verbanden die Teile des Reiches. Vor allem Heere sollten auf ihnen schnell vorankommen.',
    multi(
      'Welche zwei Merkmale hatten gut ausgebaute Römerstraßen?',
      ['Mehrere Schichten aus Steinen und Kies', 'Eine gewölbte Fläche, damit Regen abfließt'],
      ['Eine einzige Lage Erde ohne befestigten Unterbau', 'Eine glatte Decke aus einem Guss von Beton', 'Zwei eiserne Schienen für die Wagenräder'],
      'Ein tiefer Unterbau aus Schichten und eine leicht gewölbte Oberfläche machten die Straßen haltbar.',
    ),
    'Römerstraße',
  ],
  [
    'heizung',
    'Manche römischen Landhäuser waren sehr bequem eingerichtet. In Chedworth in England haben Ausgrabungen Reste eines solchen Hauses freigelegt.',
    source({
      mode: 'image',
      question: 'Römisches Landhaus in England: Der Fußboden fehlt, man sieht darunter. Wozu diente, was markiert ist?',
      source: { author: 'Römische Baumeister', title: 'Unterboden in der Villa von Chedworth', year: 'römische Zeit', reference: 'Ausgrabung, heutiges Foto', kind: 'original' },
      image: { src: '/history/ge-k6-hypokaustum.jpg', alt: 'Viele kurze Steinpfeiler stehen in Reihen in einem gemauerten Raum', attribution: 'Foto: Rob Farrow, CC BY-SA 2.0, Wikimedia Commons', width: 640, height: 480 },
      points: [
        { x: 13, y: 68, meaning: 'Stützte den Boden des Zimmers darüber' },
        { x: 46, y: 70, meaning: 'Hier zog heiße Luft aus einem Ofen hindurch' },
      ],
      distractors: ['Hier wurde Getreide zu Mehl gemahlen', 'Grabsteine für gefallene Soldaten'],
      solution: 'Pfeiler: trugen den Fußboden; Zwischenraum: heiße Luft',
      explanation: 'Auf den Pfeilern lag der Fußboden. Durch den Hohlraum strömte heiße Luft und wärmte den Raum.',
    }),
    'Hypokaustum',
  ],
  [
    'spuren-bereiche',
    'Römische Spuren findet man in ganz verschiedenen Bereichen des Lebens. Es hilft, sie zu ordnen.',
    classify(
      'Zu welchem Bereich gehört die Nachwirkung Roms?',
      ['Sprache', 'Recht', 'Bauen'],
      [
        ['Viele deutsche Lehnwörter', 0],
        ['Romanische Sprachen wie Französisch', 0],
        ['Auch die Gegenseite muss gehört werden', 1],
        ['Justinians Sammlung von Regeln', 1],
        ['Bögen aus Keilsteinen', 2],
        ['Wasserleitungen auf Brücken', 2],
      ],
      'Sprache, Recht und Baukunst zeigen, wie vielfältig Rom nachwirkt.',
    ),
  ],
])

export const GESCHICHTE_6_NEU_C_GENERATORS: Record<string, Topic['generate']> = {
  'ge-k6-lb1-jahreszahlen__neu': JAHRESZAHLEN,
  'ge-k6-lb1-chronologie__neu': CHRONOLOGIE,
  'ge-k6-lb1-anfaenge__neu': ANFAENGE,
  'ge-k6-lb1-begriffe__neu': BEGRIFFE,
  'ge-k6-lb1-aemter__neu': AEMTER,
  'ge-k6-lb1-punische-kriege__neu': PUNISCH,
  'ge-k6-lb1-weltreich__neu': WELTREICH,
  'ge-k6-lb1-buergerrecht__neu': BUERGERRECHT,
  'ge-k6-lb1-rom__neu': ROM,
}
