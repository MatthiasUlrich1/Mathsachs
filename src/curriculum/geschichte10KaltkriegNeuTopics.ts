/**
 * Geschichte Klasse 10, LB1 „USA und UdSSR“ sowie aus LB3 „Überblick“ und „Europarat und Einigung“ (Paket K10 P7):
 * Neu-Kopien zu den Themen mit eigener Bank und Füllung der leeren Themen. Die Originale bleiben unverändert.
 * Belege: docs/lehrplan-mapping/geschichte-belege-p7.md.
 */
import type { Rng } from '../lib/rng'
import { bioFw, classifySlotsTask, matchTermsTask, shuffleChoices, sortChronologyTask } from './biologieHelpers'
import { constitutionTask, type ConstitutionTaskInput } from './constitutionTaskHelpers'
import { historyMapTask, type HistoryMapTaskInput } from './historyMapTaskHelpers'
import { sourceAnalysisTask, type SourceAnalysisTaskInput } from './sourceAnalysisTaskHelpers'
import { barChartTask, causeEffectTask, choicePickTask, multiSelectTask, sourceQuoteTask, textTask } from './taskHelpers'
import { timelineTask, type TimelineTaskInput } from './timelineTaskHelpers'
import type { Task, Topic } from './types'

type Build = (rng: Rng) => Task
/** [Schlüssel, Fachwissen (verrät die Lösung nicht), Aufgabe, gemeinsame Fakt-ID(s)] */
type Item = [key: string, wissen: string, build: Build, fact?: string | string[]]

const fw = (text: string, page: string) =>
  bioFw(text, `Wikipedia: ${page}`, `https://de.wikipedia.org/wiki/${encodeURIComponent(page.replace(/ /g, '_'))}`)

function topic(name: string, page: string, items: Item[]): Topic['generate'] {
  return (rng) => {
    const [key, wissen, build, fact] = items[Math.floor(rng() * items.length)]!
    const dedupeKey = `ge:k10p7:${name}:${key}`
    const facts = fact ? [fact].flat().map((f) => `ge:k10p7:fakt:${f}`) : []
    return { ...build(rng), dedupeKey, contentIds: [dedupeKey, ...facts], fachwissen: fw(wissen, page) }
  }
}

const NO_FW = bioFw('')

const mc = (question: string, correct: string, wrong: string[], explanation: string): Build => (rng) =>
  choicePickTask({ question, choices: shuffleChoices(rng, [correct, ...wrong], correct), correct, solution: correct, explanation })

const multi = (question: string, correct: string[], wrong: string[], explanation: string): Build => () =>
  multiSelectTask({ question, choices: [...wrong.slice(0, 1), ...correct, ...wrong.slice(1)], correct, solution: correct.join('; '), explanation })

const write = (question: string, accepted: string[], explanation: string): Build => () =>
  textTask({ question, accepted, solution: accepted[0]!, explanation })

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

const quote = (
  question: string,
  text: string,
  attribution: string,
  correct: string,
  wrong: string[],
  explanation: string,
): Build => (rng) =>
  sourceQuoteTask({
    question,
    sourceText: text,
    attribution,
    choices: shuffleChoices(rng, [correct, ...wrong], correct),
    correct,
    solution: correct,
    explanation,
  })

const bars = (input: Parameters<typeof barChartTask>[0]): Build => () => barChartTask(input)
const timeline = (input: TimelineTaskInput): Build => () => timelineTask(input)
const source = (input: SourceAnalysisTaskInput): Build => () => sourceAnalysisTask(input)
const map = (input: HistoryMapTaskInput): Build => () => historyMapTask(input)

const scheme = (input: ConstitutionTaskInput): Build => () => constitutionTask(input)

/** Selbst geschriebene Texte sind immer als erfunden gekennzeichnet. */
const example = (title: string, year: number) => ({
  author: 'TaskTrophy',
  title,
  year,
  reference: 'erfundener Beispieltext',
  kind: 'example' as const,
})

const original = (author: string, title: string, year: number, reference: string) => ({
  author,
  title,
  year,
  reference,
  kind: 'original' as const,
})

// ---------------------------------------------------------------------------
// LB1: Ideologische Grundlagen und Feindbilder
// ---------------------------------------------------------------------------
const FEINDBILDER = topic('feindbild', 'Kalter Krieg', [
  [
    'modelle',
    'Die USA und die Sowjetunion beriefen sich auf sehr verschiedene Vorstellungen von Freiheit und Gerechtigkeit. Beide hielten ihre Ordnung für das bessere Modell für die ganze Welt.',
    classify(
      'Zu welcher Ordnung gehört das Merkmal? Ordne zu.',
      ['Ordnung der USA', 'Ordnung der Sowjetunion'],
      [
        ['Mehrere Parteien konkurrieren in Wahlen', 0],
        ['Unternehmen gehören meist Privaten', 0],
        ['Gerichte können Gesetze für ungültig erklären', 0],
        ['Eine einzige Partei hat die Führung', 1],
        ['Ein staatlicher Plan lenkt die Wirtschaft', 1],
        ['Fabriken und Boden sind verstaatlicht', 1],
      ],
      'Der Gegensatz betraf Staat und Wirtschaft zugleich. Auch in den USA galten aber Rechte nicht für alle gleich, etwa für viele Schwarze im Süden.',
    ),
  ],
  [
    'erklaerung-1924',
    'Die erste Verfassung der Sowjetunion von 1924 begann mit einer Erklärung. Darin beschrieben die Verfasser die Welt und den Platz ihres eigenen Staates.',
    source({
      mode: 'text',
      question: 'Trenne in der Erklärung das Bild vom eigenen System und das Bild vom Gegner.',
      source: { ...original('Union der Sozialistischen Sowjetrepubliken', 'Erklärung zur Verfassung', 1924, 'Januar 1924, eigene Übersetzung nach englischer Fassung'), kind: 'translation' },
      categories: ['Selbstbild', 'Gegnerbild'],
      segments: [
        { text: 'Seit der Gründung der Sowjetrepubliken sind die Staaten der Welt in zwei Lager geteilt […].' },
        { text: 'Dort, im Lager des Kapitalismus: nationaler Hass und Ungleichheit, koloniale Sklaverei […].', category: 'Gegnerbild' },
        { text: 'Hier, im Lager des Sozialismus: gegenseitiges Vertrauen und Frieden […].', category: 'Selbstbild' },
        { text: 'Die Bourgeoisie hat sich als unfähig erwiesen, eine harmonische Zusammenarbeit der Völker zu verwirklichen.', category: 'Gegnerbild' },
        { text: 'Nur im Lager der Sowjets […] ist es möglich gewesen, die Unterdrückung der Nationalitäten zu beseitigen […].', category: 'Selbstbild' },
      ],
      solution: 'Gegnerbild: Lager des Kapitalismus, unfähige Bourgeoisie. Selbstbild: Vertrauen und Frieden, Ende der Unterdrückung.',
      explanation: 'Schon in den 1920er Jahren stellte die Sowjetunion die Welt als Gegensatz zweier Lager dar. Das Selbstbild war eine Behauptung, die Wirklichkeit der Diktatur sah anders aus.',
    }),
    ['erklaerung1924', 'zweilager'],
  ],
  [
    'coolidge',
    'In den 1920er Jahren erlebten viele Amerikaner einen Aufschwung mit neuen Konsumgütern. Präsident Calvin Coolidge sprach 1925 vor Zeitungsredakteuren über Presse und Wirtschaft.',
    quote(
      'Welches Selbstverständnis spricht aus dem Satz des Präsidenten?',
      'Letzten Endes ist das Hauptgeschäft des amerikanischen Volkes das Geschäft.',
      'US-Präsident Calvin Coolidge, 1925 (eigene Übersetzung)',
      'Wirtschaften und Wohlstand gelten als Kern der Gesellschaft',
      [
        'Der Staat soll alle Betriebe selbst leiten und planen',
        'Die USA sollen Kolonien in aller Welt erobern',
        'Die Arbeiterschaft soll die Macht im Staat übernehmen',
      ],
      'Coolidge sah die Menschen vor allem mit Produzieren, Handeln und Investieren beschäftigt. In derselben Rede nannte er allerdings auch Ideale als wichtig.',
    ),
    'coolidge',
  ],
  [
    'kennan',
    'Der Diplomat George F. Kennan schickte am 22. Februar 1946 aus Moskau ein langes Telegramm nach Washington. Es beeinflusste die spätere US-Politik stark.',
    source({
      mode: 'evidence',
      question: 'Markiere die Stelle, aus der sich eine Politik der Stärke ableiten lässt.',
      source: original('George F. Kennan', 'Langes Telegramm', 1946, '22. Februar 1946, eigene Übersetzung aus dem Englischen'),
      statement: 'Kennan erwartet, dass die Sowjetunion bei starkem Widerstand zurückweicht.',
      segments: [
        { text: 'Die Sowjetmacht ist, anders als die Hitlerdeutschlands, weder schematisch noch abenteuerlich.' },
        { text: 'Sie arbeitet nicht nach festen Plänen. […]' },
        { text: 'Unempfänglich für die Logik der Vernunft, ist sie höchst empfindlich für die Logik der Gewalt.', evidence: true },
        { text: 'Darum kann sie sich leicht zurückziehen […], wenn sie irgendwo auf starken Widerstand stößt.', evidence: true },
      ],
      solution: 'Empfindlich für die Logik der Gewalt; Rückzug bei starkem Widerstand',
      explanation: 'Kennan riet nicht zum Krieg. Er meinte, fester Widerstand könne die sowjetische Führung zum Einlenken bewegen. Daraus entstand die Idee der Eindämmung.',
    }),
    'kennan',
  ],
  [
    'mccarthy-rede',
    'Am 9. Februar 1950 sprach der republikanische Senator Joseph McCarthy in Wheeling. Er beschuldigte Beschäftigte des Außenministeriums.',
    quote(
      'Was sollte man bei dieser Behauptung besonders prüfen?',
      'Ich habe hier in meiner Hand eine Liste von 205 […]',
      'Senator Joseph McCarthy, Wheeling, 1950 (überliefert, eigene Übersetzung)',
      'Ob es Belege gibt, denn auch die genannte Zahl schwankte',
      [
        'Ob die Liste auf Englisch oder Russisch geschrieben war',
        'Ob der Senator die Rede frei oder vom Blatt gehalten hat',
        'Ob die Liste mit der Hand oder mit der Maschine getippt war',
      ],
      'McCarthy nannte bald andere Zahlen, etwa 57. Seine Vorwürfe lösten eine Welle der Verdächtigungen aus. 1954 rügte ihn der Senat.',
    ),
    'mccarthy',
  ],
  [
    'mccarthyismus',
    'Die Angst vor kommunistischer Unterwanderung prägte die USA schon seit Ende der 1940er Jahre. Sie traf auch Menschen in Film, Wissenschaft und Verwaltung.',
    multi(
      'Was gehörte zur antikommunistischen Verfolgungswelle in den USA? Wähle alle zutreffenden Punkte.',
      ['Ausschüsse verhörten Filmschaffende', 'Verdächtigte verloren oft ihre Arbeit', 'Menschen sollten Namen von Bekannten nennen'],
      ['Alle Wahlen wurden für mehrere Jahre ausgesetzt', 'Gerichte und Zeitungen wurden aufgelöst'],
      'Die Verfolgung verletzte Rechte Einzelner schwer. Die Grundordnung mit Wahlen, Gerichten und freier Presse blieb aber bestehen und setzte ihr Grenzen.',
    ),
    'mccarthy',
  ],
  [
    'comic',
    'Die katholische Catechetical Guild in St. Paul (USA) veröffentlichte 1947 ein Comicheft zu einem politischen Thema. Comics erreichten damals auch viele junge Leserinnen und Leser.',
    quote(
      'Wie soll dieser Titel eines US-Comichefts auf die Leser wirken?',
      'Is This Tomorrow – America under Communism!',
      'Catechetical Guild, 1947 (deutsch etwa: „Ist das das Morgen? Amerika unter dem Kommunismus!“)',
      'Er weckt Angst vor einer Zukunft unter kommunistischer Herrschaft',
      [
        'Er berichtet über eine Regierung, die die USA 1947 tatsächlich führte',
        'Er wirbt dafür, das sowjetische Wirtschaftssystem auszuprobieren',
        'Er kündigt eine sachliche Abwägung zweier Wahlprogramme an',
      ],
      'Die Frage und das Ausrufezeichen stellen eine Bedrohung als nahe Möglichkeit dar. Das Heft schildert eine Befürchtung, keine wirklichen Ereignisse in den USA.',
    ),
  ],
  [
    'begriffe',
    'Im Streit der Ideologien entstanden Schlagwörter und Einrichtungen auf beiden Seiten. Manche sind bis heute gebräuchlich.',
    match(
      'Ordne jedem Begriff seine Erklärung zu.',
      [
        ['Feindbild', 'Vereinfachte, bedrohliche Vorstellung vom Gegner'],
        ['Propaganda', 'Gezielte Beeinflussung der öffentlichen Meinung'],
        ['McCarthyismus', 'Jagd auf angebliche Kommunisten in den USA'],
        ['Kominform', 'Büro zur Abstimmung kommunistischer Parteien'],
      ],
      'Vertrag über die Begrenzung von Atomwaffen',
      'Propaganda arbeitet mit Feindbildern. Das Kominform entstand 1947, die McCarthy-Zeit reichte in die 1950er Jahre.',
    ),
  ],
  [
    'weg',
    'Der Gegensatz der Ideologien war älter als der Kalte Krieg. Er verschärfte sich nach 1945 in mehreren Schritten.',
    timeline({
      mode: 'place',
      question: 'Lege die vier Stationen auf den Zeitstrahl.',
      axis: { min: 1910, max: 1960, step: 1, tickStep: 10 },
      events: [
        { label: 'Oktoberrevolution in Russland', year: 1917, tolerance: 1 },
        { label: 'Zwei Lager in der Sowjetverfassung', year: 1924, tolerance: 2 },
        { label: 'Schdanow: Rede von zwei Lagern', year: 1947, tolerance: 1 },
        { label: 'McCarthy-Rede in Wheeling', year: 1950, tolerance: 1 },
      ],
      solution: '1917 Revolution, 1924 Verfassung, 1947 Schdanow, 1950 McCarthy',
      explanation: 'Die Vorstellung zweier Lager gab es schon 1924. Schdanow griff sie 1947 auf, nun mit den USA als Führungsmacht der Gegenseite.',
    }),
    ['erklaerung1924', 'zweilager', 'mccarthy'],
  ],
  [
    'ursachen',
    'Feindbilder entstehen oft aus Befürchtungen, die durch Ereignisse bestärkt werden. Beide Seiten deuteten das Verhalten der anderen als Angriff.',
    cause(
      'Verbinde jede Beobachtung mit der Deutung, die daraus entstand.',
      [
        ['Die UdSSR setzt in Osteuropa ihre Anhänger durch', 'Im Westen wächst die Furcht vor Ausbreitung'],
        ['Die USA bieten Europa große Wirtschaftshilfe an', 'Moskau sieht darin Einfluss auf Europa'],
        ['Nur die USA besitzen 1945 die Atombombe', 'Die Sowjetführung fühlt sich erpressbar'],
        ['In den USA werden sowjetische Spione entlarvt', 'Verdacht gegen viele Linke breitet sich aus'],
      ],
      'Sicherheitsmaßnahmen der einen Seite wirkten auf die andere oft bedrohlich. So schaukelte sich das Misstrauen hoch.',
    ),
  ],
  [
    'sicht',
    'Beide Seiten beschrieben sich selbst mit freundlichen Worten. Gleiche Wörter wie Frieden oder Demokratie konnten Verschiedenes bedeuten.',
    classify(
      'Aus welchem Lager stammt die typische Selbstdarstellung? Ordne zu.',
      ['Sicht des Westens', 'Sicht des Ostens'],
      [
        ['Wir schützen die freie Welt', 0],
        ['Freie Wahlen und freie Märkte sind unser Vorbild', 0],
        ['Wir helfen Staaten, die keinen Kommunismus wollen', 0],
        ['Wir sind das Lager des Friedens', 1],
        ['Wir kämpfen gegen die Imperialisten', 1],
        ['Bei uns gehört der Betrieb dem Volk', 1],
      ],
      'Selbstdarstellungen sind keine Tatsachenberichte. Auch der Westen stützte Diktaturen, und im Osten fehlten freie Wahlen.',
    ),
  ],
  [
    'machtgefuege',
    'In der Sowjetunion gab es Räte (Sowjets) und eine Regierung. Die eigentliche Führung lag jedoch bei der Kommunistischen Partei.',
    scheme({
      mode: 'place',
      question: 'Ordne die Begriffe in das vereinfachte Schema der Sowjetunion ein.',
      scheme: {
        title: 'Sowjetunion (vereinfacht)',
        year: 'um 1950',
        boxes: [
          { id: 'partei', label: 'Parteiführung', row: 0, col: 1 },
          { id: 'regierung', label: 'Regierung', row: 1, col: 2 },
          { id: 'sowjet', label: 'Oberster|Sowjet', row: 1, col: 0 },
          { id: 'volk', label: 'Wahlvolk', row: 2, col: 0 },
        ],
        relations: [
          { from: 'volk', to: 'sowjet', kind: 'waehlt' },
          { from: 'sowjet', to: 'regierung', kind: 'ernennt' },
          { from: 'partei', to: 'regierung', kind: 'weist' },
          { from: 'partei', to: 'sowjet', kind: 'kontrolliert' },
        ],
      },
      distractors: ['Freie Opposition'],
      solution: 'Parteiführung oben, darunter Oberster Sowjet und Regierung, unten das Wahlvolk',
      explanation: 'Bei den Wahlen gab es keine Auswahl zwischen Parteien, die Kandidaten standen vorher fest. Die Parteiführung lenkte Regierung und Sowjets, eine zugelassene Opposition gab es nicht.',
    }),
    'sowjetsystem',
  ],
  [
    'mittel',
    'Propaganda arbeitet mit wiederkehrenden Mitteln. Wer sie erkennt, lässt sich schwerer mitreißen.',
    classify(
      'Sachliche Information oder Feindbild? Ordne die erfundenen Sätze zu.',
      ['Sachliche Information', 'Feindbild'],
      [
        ['Die Regierung in Moskau lehnt den Plan ab.', 0],
        ['Der Senat berät heute über Hilfsgelder.', 0],
        ['Beide Außenminister trafen sich in Paris.', 0],
        ['Drüben lauert ein Ungeheuer auf unsere Kinder.', 1],
        ['Jeder von ihnen ist ein gekaufter Verräter.', 1],
        ['Nur ihr Untergang kann die Welt retten.', 1],
      ],
      'Feindbilder verallgemeinern, entmenschlichen und kennen nur Gut und Böse. Sachliche Sätze nennen Vorgänge, die sich prüfen lassen.',
    ),
  ],
  [
    'kominform',
    'Im September 1947 gründeten mehrere kommunistische Parteien ein gemeinsames Büro. Dort trug der sowjetische Politiker Andrej Schdanow seine Sicht der Weltlage vor.',
    write(
      'Wie nennt man die Lehre, nach der die Welt nach 1947 in ein imperialistisches und ein antiimperialistisches Lager zerfällt?',
      ['Zwei-Lager-Theorie', 'Zwei Lager Theorie', 'Zweilagertheorie', 'Zwei-Lager-Lehre', 'Zwei-Lager-Doktrin'],
      'Schdanows Zwei-Lager-Theorie war die sowjetische Antwort auf die Truman-Doktrin.',
    ),
    'zweilager',
  ],
  [
    'heute',
    'Feindbilder gibt es nicht nur in der Vergangenheit. Auch heute lohnt es, Darstellungen von Gegnern genau zu prüfen.',
    mc(
      'Welches Vorgehen hilft am besten, ein heutiges Feindbild zu durchschauen?',
      'Quellen beider Seiten vergleichen und Belege verlangen',
      [
        'Die Darstellung glauben, die am häufigsten geteilt wird',
        'Nur Berichte lesen, die zur eigenen Meinung passen',
        'Jede Meldung über den Gegner sofort als Lüge ablehnen',
      ],
      'Häufigkeit ist kein Beleg. Pauschales Misstrauen hilft ebenso wenig wie pauschales Glauben.',
    ),
  ],
])

// ---------------------------------------------------------------------------
// LB1: Potsdamer Konferenz und Nachkriegsordnung
// ---------------------------------------------------------------------------
const POTSDAM = topic('potsdam', 'Potsdamer Abkommen', [
  [
    'vier-d',
    'Die Sieger wollten verhindern, dass von Deutschland noch einmal Krieg ausgeht. Die wichtigsten Ziele werden oft mit vier Wörtern zusammengefasst, die alle mit D beginnen.',
    match(
      'Ordne jedem Ziel die passende Maßnahme zu.',
      [
        ['Denazifizierung', 'Nazistische Gesetze werden abgeschafft'],
        ['Demilitarisierung', 'Die Streitkräfte werden aufgelöst'],
        ['Demokratisierung', 'Demokratische Parteien werden erlaubt'],
        ['Dezentralisierung', 'Die Verwaltung wird örtlich aufgebaut'],
      ],
      'Die Wirtschaft wird vollständig verstaatlicht',
      'Die Ziele galten für alle Zonen. Die Besatzungsmächte verstanden sie aber verschieden und setzten sie unterschiedlich um.',
    ),
    'vierd',
  ],
  [
    'karte-zonen',
    'Deutschland wurde in vier Besatzungszonen geteilt, Berlin zusätzlich in vier Sektoren. Jede Macht regierte ihre Zone selbst.',
    map({
      mode: 'color',
      map: 'deutschland-1945',
      question: 'Deutschland 1945: Ordne jeder Zone ihre Besatzungsmacht zu.',
      regions: ['amerikanisch', 'britisch', 'franzoesisch', 'sowjetisch'],
      categories: ['USA', 'Großbritannien', 'Frankreich', 'Sowjetunion'],
      answers: { USA: ['amerikanisch'], Großbritannien: ['britisch'], Frankreich: ['franzoesisch'], Sowjetunion: ['sowjetisch'] },
      solution: 'Süden: USA; Nordwesten: Großbritannien; Südwesten: Frankreich; Osten: Sowjetunion',
      explanation: 'Die amerikanische Zone lag im Süden, die britische im Nordwesten, die französische im Südwesten und die sowjetische im Osten. Sachsen gehörte zur sowjetischen Zone.',
    }),
    'zonen',
  ],
  [
    'karte-ost',
    'Über die Gebiete östlich von Oder und Neiße wurde in Potsdam eine vorläufige Regelung getroffen. Die endgültige Festlegung sollte einem Friedensvertrag vorbehalten bleiben.',
    map({
      mode: 'select',
      map: 'deutschland-1945',
      question: 'Welche deutschen Gebiete gehörten 1945 zu keiner Besatzungszone mehr, sondern kamen unter polnische oder sowjetische Verwaltung? Wähle beide.',
      regions: ['oestlich-polen', 'koenigsberg', 'britisch', 'sowjetisch', 'amerikanisch', 'franzoesisch', 'saarland'],
      targets: ['oestlich-polen', 'koenigsberg'],
      solution: 'Gebiete östlich der Oder-Neiße-Linie und das Gebiet um Königsberg',
      explanation: 'Das Gebiet um Königsberg kam unter sowjetische Verwaltung, die übrigen Ostgebiete unter polnische. Völkerrechtlich anerkannt wurde die Oder-Neiße-Grenze durch das vereinte Deutschland erst 1990.',
    }),
    'ostgebiete',
  ],
  [
    'einheit-zonen',
    'Das Abkommen enthält Regeln, die ganz Deutschland betreffen, und solche, die jede Zone für sich betreffen. Daraus ergaben sich später Konflikte.',
    source({
      mode: 'text',
      question: 'Wirkt die Regel auf Einheit oder auf Trennung der Zonen? Markiere.',
      source: { ...original('USA, Großbritannien und Sowjetunion', 'Potsdamer Abkommen', 1945, '2. August 1945, deutsche Fassung, gekürzt'), kind: 'translation' },
      categories: ['Gemeinsam', 'Nach Zonen getrennt'],
      segments: [
        { text: 'Während der Besatzungszeit ist Deutschland als eine wirtschaftliche Einheit zu betrachten.', category: 'Gemeinsam' },
        { text: 'Die Reparationsansprüche der UdSSR sollen durch Entnahmen aus der von der UdSSR besetzten Zone […] befriedigt werden.', category: 'Nach Zonen getrennt' },
        { text: 'In ganz Deutschland sind alle demokratischen politischen Parteien zu erlauben und zu fördern […].', category: 'Gemeinsam' },
        { text: 'Die Konferenz schloß am 2. August 1945.' },
      ],
      solution: 'Gemeinsam: Wirtschaftseinheit, Parteien. Getrennt: Reparationen aus der eigenen Zone.',
      explanation: 'Die Zonen sollten wirtschaftlich eine Einheit bilden, doch die Reparationen wurden vor allem zonenweise entnommen. Das förderte die Trennung.',
    }),
    'reparationen',
  ],
  [
    'reparationen-folge',
    'In Potsdam einigten sich die Sieger auf Reparationen. Die Forderungen der Sowjetunion waren wegen der großen Kriegszerstörungen besonders hoch.',
    mc(
      'Woraus sollte die Sowjetunion ihre Reparationen vor allem erhalten?',
      'Durch Entnahmen aus ihrer eigenen Besatzungszone',
      [
        'Durch jährliche Zahlungen aus den westlichen Zonen allein',
        'Durch Abtretung der Industriegebiete am Rhein und an der Saar',
        'Durch Kredite, die eine neue deutsche Regierung aufnimmt',
      ],
      'Die Sowjetunion sollte daneben aus den Westzonen einen Teil industrieller Ausrüstung erhalten. Vor allem die sowjetische Zone wurde stark belastet.',
    ),
    'reparationen',
  ],
  [
    'ueberfuehrung',
    'Das Abkommen regelte auch die „Überführung“ von Deutschen aus Polen, der Tschechoslowakei und Ungarn. Schon vorher hatten Flucht und gewaltsame Vertreibungen begonnen.',
    quote(
      'Wie ist diese Zusage mit der Wirklichkeit zu vergleichen?',
      '[…] daß jede derartige Überführung, die stattfinden wird, in ordnungsgemäßer und humaner Weise erfolgen soll.',
      'Potsdamer Abkommen, 2. August 1945',
      'Viele Menschen erlebten dennoch Gewalt, Hunger und Tod',
      [
        'Die Vertreibungen wurden bis 1950 überall vollständig eingestellt',
        'Alle Betroffenen erhielten ihr Eigentum und ihre Häuser zurück',
        'Die Zusage galt nur für Menschen, die freiwillig umzogen',
      ],
      'Etwa 12 bis 14 Millionen Deutsche waren 1944 bis 1950 von Flucht und Vertreibung betroffen. Viele starben unterwegs oder in Lagern.',
    ),
    'vertreibung',
  ],
  [
    'vorlaeufig',
    'Über die Westgrenze Polens entschieden die drei Mächte in Potsdam nicht endgültig. Sie verwiesen auf eine spätere Friedenskonferenz.',
    source({
      mode: 'evidence',
      question: 'Markiere die Stelle, die zeigt, dass die Grenze nur vorläufig sein sollte.',
      source: { ...original('USA, Großbritannien und Sowjetunion', 'Potsdamer Abkommen, Westgrenze Polens', 1945, '2. August 1945, gekürzt'), kind: 'translation' },
      statement: 'Die Westgrenze Polens war 1945 noch nicht endgültig festgelegt.',
      segments: [
        { text: 'Die Häupter der drei Regierungen bekräftigen ihre Auffassung, daß die endgültige Festlegung der Westgrenze Polens bis zu der Friedenskonferenz zurückgestellt werden soll.', evidence: true },
        { text: '[…] daß bis zur endgültigen Festlegung der Westgrenze Polens, die früher deutschen Gebiete östlich der Linie […] unter die Verwaltung des polnischen Staates kommen […].', evidence: true },
        { text: 'Die Sitzungen der Konferenz fanden in Cäcilienhof bei Potsdam statt.' },
        { text: 'Präsident Truman, Generalissimus Stalin und Premierminister Attlee verlassen diese Konferenz […].' },
      ],
      solution: 'Zurückstellung bis zur Friedenskonferenz; „bis zur endgültigen Festlegung“',
      explanation: 'Eine Friedenskonferenz mit Deutschland fand nie statt. Die Grenze wurde durch spätere Verträge anerkannt.',
    }),
    'ostgebiete',
  ],
  [
    'weg',
    'Die Sieger trafen sich während und nach dem Krieg mehrfach. Aus den Absprachen wurde schrittweise eine neue Ordnung.',
    timeline({
      mode: 'place',
      question: 'Lege die vier Ereignisse auf den Zeitstrahl.',
      axis: { unit: 'date', min: '1944-11-01', max: '1946-12-01', step: 'month' },
      events: [
        { label: 'Konferenz von Jalta', date: '1945-02-01', tolerance: 1 },
        { label: 'Kapitulation der Wehrmacht', date: '1945-05-01', tolerance: 1 },
        { label: 'Beginn der Potsdamer Konferenz', date: '1945-07-01', tolerance: 0 },
        { label: 'Byrnes-Rede in Stuttgart', date: '1946-09-01', tolerance: 2 },
      ],
      solution: 'Februar 1945 Jalta, Mai 1945 Kapitulation, Juli 1945 Potsdam, September 1946 Stuttgart',
      explanation: 'In Stuttgart kündigte US-Außenminister Byrnes 1946 an, den Deutschen mehr Verantwortung zu geben. Das zeigte den Kurswechsel der USA.',
    }),
  ],
  [
    'personen',
    'Die Konferenz fand vom 17. Juli bis zum 2. August 1945 im Schloss Cecilienhof statt. Während der Beratungen wechselte die britische Regierung.',
    match(
      'Ordne jeder Person ihre Rolle zu.',
      [
        ['Harry S. Truman', 'US-Präsident seit April 1945'],
        ['Josef Stalin', 'Führer der Sowjetunion'],
        ['Winston Churchill', 'Britischer Premier bis Ende Juli'],
        ['Clement Attlee', 'Britischer Premier nach der Wahl'],
      ],
      'Regierungschef Chinas am Verhandlungstisch',
      'Churchill verlor die Unterhauswahl, Attlee von der Labour Party übernahm die Verhandlungen.',
    ),
  ],
  [
    'frankreich',
    'In Potsdam berieten die Staats- und Regierungschefs über Deutschland. Nicht jede Macht, die eine Zone verwaltete, war eingeladen.',
    write(
      'Welche der vier Besatzungsmächte war an der Potsdamer Konferenz nicht beteiligt?',
      ['Frankreich', 'die Französische Republik', 'Französische Republik'],
      'Frankreich stimmte später nur mit Vorbehalten zu und fühlte sich nicht an alle Beschlüsse gebunden.',
    ),
    'frankreich-potsdam',
  ],
  [
    'beschlossen',
    'Manche Vorstellungen über Potsdam vermischen Beschlüsse und spätere Entwicklungen. Die Gründung zweier deutscher Staaten erfolgte erst 1949.',
    classify(
      'In Potsdam beschlossen oder erst später geschehen? Ordne zu.',
      ['In Potsdam beschlossen', 'Erst später geschehen'],
      [
        ['Deutschland wird entmilitarisiert', 0],
        ['Kriegsverbrecher sollen vor Gericht', 0],
        ['Vorerst gibt es keine deutsche Zentralregierung', 0],
        ['Zwei deutsche Staaten werden gegründet', 1],
        ['Eine Mauer trennt Berlin', 1],
        ['Die Bundeswehr wird aufgebaut', 1],
      ],
      '1949 entstanden Bundesrepublik und DDR, 1955 die Bundeswehr und 1961 die Mauer. Die Teilung war 1945 nicht beschlossen.',
    ),
  ],
  [
    'ursachen',
    'Die Beschlüsse von Potsdam hatten Folgen für Millionen Menschen. Ursachen und Folgen lassen sich genau zuordnen.',
    cause(
      'Verbinde jede Ursache mit ihrer Folge.',
      [
        ['Die Sieger regieren jeweils ihre Zone', 'Die Zonen entwickeln sich verschieden'],
        ['Ostgebiete kommen unter polnische Verwaltung', 'Die deutsche Bevölkerung muss sie verlassen'],
        ['Millionen Vertriebene treffen ein', 'Wohnungen und Lebensmittel werden knapp'],
        ['Die Sowjetunion entnimmt Anlagen', 'Die Wirtschaft der Ostzone wird geschwächt'],
      ],
      'Die Aufnahme der Vertriebenen war eine große Herausforderung. Sie gelang erst über viele Jahre.',
    ),
  ],
  [
    'ziele',
    'Die Ziele der Besetzung standen in Abschnitt III des Abkommens. Sie richteten sich gegen Nationalsozialismus und Militarismus.',
    multi(
      'Was sah das Abkommen für Deutschland vor? Wähle alle zutreffenden Punkte.',
      ['Kriegsverbrecher vor Gericht stellen', 'Nationalsozialistische Lehren aus Schulen entfernen', 'Örtliche Selbstverwaltung aufbauen'],
      ['Sofort eine gesamtdeutsche Regierung bilden', 'Die Wehrmacht als Schutztruppe erhalten'],
      'Entnazifizierung, Gerichtsverfahren und ein demokratischer Neuaufbau gehörten zu den Zielen. Eine Zentralregierung war vorerst nicht vorgesehen.',
    ),
    'vierd',
  ],
  [
    'ankunft',
    'Die Flüchtlinge und Vertriebenen kamen in ein zerstörtes Land. Viele wurden auf Dörfer verteilt, wo sie nicht immer willkommen waren.',
    source({
      mode: 'text',
      question: 'Markiere im Bericht, was für Not und was für Hilfe beim Neuanfang steht.',
      source: example('Erinnerung einer Frau, die 1946 in ein sächsisches Dorf kam', 1996),
      categories: ['Not', 'Hilfe zum Neuanfang'],
      segments: [
        { text: 'Zu fünft schliefen wir in einer Kammer.', category: 'Not' },
        { text: 'Die Nachbarin schenkte uns einen Topf und zwei Decken.', category: 'Hilfe zum Neuanfang' },
        { text: 'Wir kamen im Herbst an.' },
        { text: 'Manche im Ort sagten, wir nähmen ihnen das Brot weg.', category: 'Not' },
        { text: 'Mein Vater fand später Arbeit in einer Ziegelei.', category: 'Hilfe zum Neuanfang' },
      ],
      solution: 'Not: enge Kammer, Ablehnung. Hilfe: Geschenke der Nachbarin, Arbeit.',
      explanation: 'Die Ankunft war oft von Mangel und Vorurteilen geprägt. Arbeit und Nachbarschaftshilfe erleichterten den Neuanfang.',
    }),
    'vertreibung',
  ],
  [
    'aufnahme',
    'Flucht und Vertreibung veränderten die Bevölkerung in allen Zonen. In der sowjetischen Zone und später in der DDR sprach man meist von „Umsiedlern“.',
    mc(
      'Vertriebene wurden in der sowjetischen Besatzungszone „Umsiedler“ genannt. Warum ist dieses Wort problematisch?',
      'Es verschweigt Zwang und Gewalt bei der Vertreibung',
      [
        'Es bezeichnet nur Menschen, die ins Ausland auswandern',
        'Es wurde erst nach der Wiedervereinigung erfunden',
        'Es meint ausschließlich Soldaten auf dem Rückmarsch',
      ],
      'Der Begriff sollte Kritik an den Grenzen und an der Sowjetunion vermeiden. Er klang nach freiwilligem Ortswechsel.',
    ),
    'vertreibung',
  ],
])

// ---------------------------------------------------------------------------
// LB1: Blockbildung und Bündnisse 1947–1955
// ---------------------------------------------------------------------------
const BLOCKBILDUNG = topic('block', 'Kalter Krieg', [
  [
    'truman-quelle',
    'Am 12. März 1947 bat Präsident Truman den US-Kongress um Hilfe für Griechenland und die Türkei. Er stellte dabei zwei Lebensweisen gegenüber.',
    source({
      mode: 'text',
      question: 'Welche Merkmale ordnet Truman welcher Lebensweise zu? Markiere.',
      source: { ...original('Harry S. Truman', 'Rede vor dem Kongress', 1947, '12. März 1947, eigene Übersetzung aus dem Englischen'), kind: 'translation' },
      categories: ['Freie Lebensweise', 'Unterdrückung'],
      segments: [
        { text: 'Die eine Lebensweise gründet sich auf den Willen der Mehrheit', category: 'Freie Lebensweise' },
        { text: 'und zeichnet sich durch freie Einrichtungen […], freie Wahlen und Garantien persönlicher Freiheit […] aus.', category: 'Freie Lebensweise' },
        { text: 'Die zweite Lebensweise gründet sich auf den Willen einer Minderheit, der der Mehrheit gewaltsam aufgezwungen wird.', category: 'Unterdrückung' },
        { text: 'Sie stützt sich auf Terror und Unterdrückung, auf kontrollierte Presse und Rundfunk, manipulierte Wahlen […].', category: 'Unterdrückung' },
      ],
      solution: 'Freie Lebensweise: Mehrheitswille, freie Wahlen und Freiheiten. Unterdrückung: Minderheitsherrschaft, Terror, kontrollierte Presse.',
      explanation: 'Truman teilte die Welt in zwei Lager, ohne die Sowjetunion zu nennen. Die USA stützten später auch Regierungen, die selbst nicht demokratisch waren.',
    }),
    'truman',
  ],
  [
    'truman-doktrin',
    'Großbritannien konnte 1947 die Hilfe für die Regierung Griechenlands nicht mehr leisten. Dort kämpften kommunistische Verbände im Bürgerkrieg.',
    quote(
      'Welche neue Linie der US-Außenpolitik kündigt Truman an?',
      '[…] it must be the policy of the United States to support free peoples who are resisting attempted subjugation by armed minorities or by outside pressures.',
      'Harry S. Truman, 12. März 1947. Übersetzt: „[…] freie Völker zu unterstützen, die sich der Unterwerfung durch bewaffnete Minderheiten oder durch Druck von außen widersetzen.“',
      'Die USA helfen Staaten, die sich gegen Unterwerfung wehren',
      [
        'Die USA ziehen sich wieder ganz aus Europa zurück',
        'Die USA teilen die Welt mit der Sowjetunion auf',
        'Die USA greifen die Sowjetunion mit Truppen an',
      ],
      'Die Truman-Doktrin versprach Unterstützung für freie Völker gegen bewaffnete Minderheiten oder Druck von außen. Sie gilt als Beginn der offenen Eindämmungspolitik.',
    ),
    'truman',
  ],
  [
    'marshall',
    'Außenminister George C. Marshall schlug am 5. Juni 1947 an der Harvard-Universität ein Hilfsprogramm für Europa vor. Es sollte den Wiederaufbau anschieben.',
    source({
      mode: 'evidence',
      question: 'Markiere die Stelle, mit der Marshall betont, das Programm richte sich gegen keinen Staat.',
      source: { ...original('George C. Marshall', 'Rede an der Harvard-Universität', 1947, '5. Juni 1947, eigene Übersetzung aus dem Englischen'), kind: 'translation' },
      statement: 'Die Hilfe soll nicht als Kampf gegen ein bestimmtes Land verstanden werden.',
      segments: [
        { text: 'Es ist folgerichtig, dass die Vereinigten Staaten alles tun […], um die Rückkehr normaler wirtschaftlicher Gesundheit in der Welt zu unterstützen […].' },
        { text: 'Unsere Politik richtet sich nicht gegen irgendein Land oder eine Lehre, sondern gegen Hunger, Armut, Verzweiflung und Chaos.', evidence: true },
        { text: 'Ihr Zweck soll die Wiederbelebung einer funktionierenden Wirtschaft in der Welt sein […].' },
        { text: 'Die Initiative, denke ich, muss von Europa ausgehen.' },
      ],
      solution: 'Nicht gegen irgendein Land oder eine Lehre',
      explanation: 'Das Angebot galt zunächst auch Osteuropa. Zugleich sollte wirtschaftliche Erholung den Einfluss kommunistischer Parteien verringern.',
    }),
    'marshall',
  ],
  [
    'erp-zahlen',
    'Das Programm hieß offiziell „European Recovery Program“. Es lief von 1948 bis 1952 und umfasste Zuschüsse und Kredite.',
    bars({
      question: 'Marshallplan 1948–1952, auf halbe Milliarden US-Dollar gerundet: Großbritannien 3; Frankreich 2,5; Westdeutschland 1,5; Italien 1. Stelle die Werte als Balken dar.',
      categories: ['Großbrit.', 'Frankreich', 'Westdtld.', 'Italien'],
      data: [3, 2.5, 1.5, 1],
      yMax: 4,
      step: 0.5,
      yLabel: 'Mrd. $',
      solution: 'Großbritannien 3, Frankreich 2,5, Westdeutschland 1,5, Italien 1 (Milliarden Dollar, gerundet)',
      explanation: 'Westdeutschland erhielt weniger als Großbritannien und Frankreich. Für seinen Wiederaufbau war die Hilfe dennoch bedeutsam.',
    }),
    'marshall',
  ],
  [
    'ablehnung',
    'Im Juli 1947 berieten Vertreter von 16 Staaten in Paris über die Hilfe. Die Sowjetunion hatte sich zuvor aus den Gesprächen zurückgezogen.',
    mc(
      'Warum nahmen Polen und die Tschechoslowakei am Marshallplan nicht teil?',
      'Die Sowjetunion drängte sie, auf die Hilfe zu verzichten',
      [
        'Die USA schlossen alle Staaten Osteuropas von Beginn an aus',
        'Ihre Wirtschaft war durch den Krieg nicht geschädigt worden',
        'Ihre Parlamente hielten die angebotene Hilfe für viel zu klein',
      ],
      'Beide Staaten hatten zunächst Interesse gezeigt. Die sowjetische Führung sah in der Hilfe ein Mittel, amerikanischen Einfluss auszudehnen.',
    ),
    'marshall',
  ],
  [
    'nato-art5',
    'Am 4. April 1949 unterzeichneten zwölf Staaten in Washington den Nordatlantikvertrag. Sein bekanntester Artikel regelt den Fall eines Angriffs.',
    quote(
      'Welches Prinzip steht in diesem Vertragsartikel?',
      '[…] daß ein bewaffneter Angriff gegen eine oder mehrere von ihnen in Europa oder Nordamerika als ein Angriff gegen sie alle angesehen werden wird […]',
      'Nordatlantikvertrag, Artikel 5, 1949',
      'Kollektive Verteidigung: Ein Angriff auf eines betrifft alle',
      [
        'Neutralität: Kein Mitglied darf in einen Krieg eingreifen',
        'Führungsrecht: Allein die USA entscheiden für alle über Krieg',
        'Freihandel: Die Mitglieder schaffen alle Zölle untereinander ab',
      ],
      'Der Artikel verpflichtet zum Beistand. Welche Maßnahmen ein Staat dafür für nötig hält, entscheidet er mit.',
    ),
    'nato',
  ],
  [
    'warschau-art4',
    'Am 14. Mai 1955 gründeten die Sowjetunion und ihre Verbündeten in Warschau ein eigenes Bündnis. Kurz zuvor war die Bundesrepublik der NATO beigetreten.',
    source({
      mode: 'evidence',
      question: 'Markiere die Stelle, die den Beistandsfall beschreibt.',
      source: original('Staaten des Warschauer Vertrags', 'Warschauer Vertrag, Artikel 4', 1955, '14. Mai 1955, eigene Übersetzung aus dem Englischen, gekürzt'),
      statement: 'Ein Angriff löst die Pflicht zum Beistand aus.',
      segments: [
        { text: 'Die Teilnehmerstaaten verpflichten sich […], sich in ihren internationalen Beziehungen der Drohung mit Gewalt oder ihrer Anwendung zu enthalten […].' },
        { text: 'Im Falle eines bewaffneten Angriffs in Europa auf einen oder mehrere Teilnehmerstaaten […] wird jeder Teilnehmerstaat […] dem angegriffenen Staat oder den Staaten sofortigen Beistand erweisen […].', evidence: true },
        { text: 'Die Teilnehmerstaaten werden sich unverzüglich beraten […].' },
        { text: 'Die Vertragsparteien sind übereingekommen, ein Vereintes Kommando der Streitkräfte zu schaffen […].' },
      ],
      solution: 'Bewaffneter Angriff in Europa – sofortiger Beistand',
      explanation: 'Auch dieses Bündnis beschrieb sich als Verteidigungsbündnis. Unter sowjetischer Führung griffen Truppen 1968 aber in ein Mitgliedsland ein.',
    }),
    'warschau',
  ],
  [
    'karte-1956',
    'Um 1956 standen sich in Europa zwei Militärbündnisse gegenüber. Einige Staaten blieben keinem davon angeschlossen.',
    map({
      mode: 'color',
      map: 'europa-1956',
      question: 'Europa 1956: Ordne die markierten Staaten den Bündnissen zu.',
      regions: ['frankreich', 'italien', 'norwegen', 'brd', 'polen', 'ddr', 'ungarn', 'schweden', 'schweiz', 'oesterreich'],
      categories: ['NATO', 'Warschauer Vertrag', 'Kein Bündnis'],
      answers: {
        NATO: ['frankreich', 'italien', 'norwegen', 'brd'],
        'Warschauer Vertrag': ['polen', 'ddr', 'ungarn'],
        'Kein Bündnis': ['schweden', 'schweiz', 'oesterreich'],
      },
      names: true,
      solution: 'NATO: Frankreich, Italien, Norwegen, Bundesrepublik; Warschauer Vertrag: Polen, DDR, Ungarn; ohne Bündnis: Schweden, Schweiz, Österreich',
      explanation: 'Schweden und die Schweiz blieben neutral, Österreich verpflichtete sich 1955 zur immerwährenden Neutralität.',
    }),
    'bloecke',
  ],
  [
    'jahre',
    'Zwischen 1947 und 1955 entstanden die wichtigsten Bündnisse und Organisationen der Blöcke. Die Gründungen folgten teils rasch aufeinander.',
    timeline({
      mode: 'place',
      question: 'Lege die vier Schritte auf den Zeitstrahl.',
      axis: { min: 1944, max: 1958, step: 1, tickStep: 2 },
      events: [
        { label: 'Truman-Doktrin', year: 1947, tolerance: 0 },
        { label: 'Gründung der NATO', year: 1949, tolerance: 0 },
        { label: 'Griechenland und Türkei in der NATO', year: 1952, tolerance: 1 },
        { label: 'Warschauer Vertrag', year: 1955, tolerance: 0 },
      ],
      solution: '1947 Truman-Doktrin, 1949 NATO, 1952 Griechenland und Türkei, 1955 Warschauer Vertrag',
      explanation: 'Die Bundesrepublik trat 1955 der NATO bei. Wenige Tage später entstand der Warschauer Vertrag.',
    }),
    'bloecke-daten',
  ],
  [
    'organisationen',
    'Jeder Block schuf eigene Einrichtungen für Wirtschaft und Politik. Ihre Abkürzungen stehen für sehr verschiedene Aufgaben.',
    match(
      'Ordne jeder Organisation ihre Aufgabe zu.',
      [
        ['OEEC', 'Verteilung der Hilfen im Westen'],
        ['RGW', 'Wirtschaftliche Zusammenarbeit im Osten'],
        ['Kominform', 'Abstimmung kommunistischer Parteien'],
        ['NATO', 'Militärisches Bündnis im Westen'],
      ],
      'Weltweite Friedenssicherung aller Staaten',
      'Die OEEC entstand 1948 zum Marshallplan, der RGW 1949. Aus der OEEC wurde später die OECD.',
    ),
    'rgw',
  ],
  [
    'ursachen',
    'Jeder Schritt eines Lagers führte oft zu einer Antwort des anderen. So entstand eine Kette von Reaktionen.',
    cause(
      'Verbinde jedes Ereignis mit der Reaktion darauf.',
      [
        ['Britische Hilfe für Griechenland endet', 'Truman verspricht Unterstützung'],
        ['Die USA bieten den Marshallplan an', 'Die Sowjetunion gründet den RGW'],
        ['Die Bundesrepublik tritt der NATO bei', 'Der Warschauer Vertrag wird gegründet'],
        ['Die UdSSR blockiert 1948 West-Berlin', 'Die Westmächte versorgen es aus der Luft'],
      ],
      'Die Spaltung vertiefte sich Schritt für Schritt. Beide Lager sahen ihr Handeln als Verteidigung.',
    ),
  ],
  [
    'rgw',
    'Im Januar 1949 gründeten die Sowjetunion und mehrere Staaten Osteuropas in Moskau eine Wirtschaftsorganisation. Die DDR trat 1950 bei.',
    write(
      'Wie lautet die Abkürzung für den „Rat für gegenseitige Wirtschaftshilfe“ oder sein voller Name?',
      ['RGW', 'Rat für gegenseitige Wirtschaftshilfe', 'COMECON', 'Comecon'],
      'Der RGW war die wirtschaftliche Antwort des Ostblocks auf den Marshallplan. Er löste sich 1991 auf.',
    ),
    'rgw',
  ],
  [
    'bereiche',
    'Die Blöcke wurden auf mehreren Ebenen verbunden. Die Ebenen ergänzten sich. So entstanden bis Mitte der 1950er Jahre zwei fest gefügte Lager.',
    classify(
      'Politisch, militärisch oder wirtschaftlich? Ordne zu.',
      ['Politisch', 'Militärisch', 'Wirtschaftlich'],
      [
        ['Truman-Doktrin', 0],
        ['Kominform', 0],
        ['NATO', 1],
        ['Warschauer Vertrag', 1],
        ['Marshallplan', 2],
        ['RGW', 2],
      ],
      'Die Truman-Doktrin und das Kominform legten die politische Linie fest. Bündnisse sicherten militärisch, Hilfsprogramme und Räte wirtschaftlich.',
    ),
  ],
  [
    'ablauf',
    'Vom Ende der Kriegsallianz bis zu zwei festen Blöcken verging weniger als ein Jahrzehnt. Politische Erklärungen, Hilfsprogramme und Verträge folgten dicht aufeinander.',
    sort(
      'Ordne chronologisch (ältestes zuerst).',
      [
        'Truman spricht vor dem Kongress',
        'Marshall stellt sein Programm vor',
        'Die UdSSR beginnt die Berlin-Blockade',
        'Der Nordatlantikvertrag wird unterzeichnet',
        'Die Bundesrepublik tritt der NATO bei',
      ],
      'März 1947, Juni 1947, Juni 1948, April 1949, Mai 1955.',
    ),
    'bloecke-daten',
  ],
  [
    'deutschland',
    'Die Teilung Deutschlands und die Bildung der Blöcke hingen eng zusammen. Beide deutschen Staaten wurden 1955 und 1956 militärisch eingebunden.',
    mc(
      'Was zeigt die Gründung der beiden deutschen Armeen Mitte der 1950er Jahre?',
      'Beide Staaten wurden fest in ein Bündnis einbezogen',
      [
        'Deutschland war wieder vereint und vollständig neutral',
        'Die Siegermächte hatten ihre Truppen ganz abgezogen',
        'Die beiden Blöcke hatten ihre Konflikte beigelegt',
      ],
      'Die Bundeswehr entstand 1955 im Rahmen der NATO, die Nationale Volksarmee 1956 im Warschauer Vertrag. Fremde Truppen blieben in beiden Staaten.',
    ),
  ],
  [
    'selbstdarstellung',
    'Beide Bündnisse erklärten, nur der Verteidigung zu dienen. Kritiker des jeweils anderen Lagers sahen das anders.',
    classify(
      'Beschreibung der Fakten oder Vorwurf eines Lagers? Ordne zu.',
      ['Nachprüfbare Angabe', 'Vorwurf'],
      [
        ['Die NATO wurde 1949 in Washington gegründet', 0],
        ['Der Warschauer Vertrag entstand 1955', 0],
        ['Die DDR war Mitglied des Warschauer Vertrags', 0],
        ['Die NATO bereitet einen Überfall vor', 1],
        ['Der Osten plant die Eroberung der Welt', 1],
        ['Die andere Seite ist allein am Konflikt schuld', 1],
      ],
      'Fakten lassen sich anhand von Verträgen und Daten prüfen. Vorwürfe deuten die Absichten der Gegenseite.',
    ),
  ],
])

// ---------------------------------------------------------------------------
// LB1: Stellvertreterkonflikte – Korea, Vietnam, Afghanistan
// ---------------------------------------------------------------------------
const STELLVERTRETER = topic('stellvertreter', 'Stellvertreterkrieg', [
  [
    'begriff',
    'Die beiden Supermächte vermieden einen direkten Krieg gegeneinander. Ihre Rivalität wirkte dennoch in Kriegen auf anderen Kontinenten mit.',
    mc(
      'Warum greift die Bezeichnung „Stellvertreterkrieg“ allein oft zu kurz?',
      'Die Kämpfe hatten auch eigene Ursachen in den Ländern selbst',
      [
        'Die Großmächte hatten mit diesen Kriegen nie etwas zu tun',
        'In solchen Kriegen kamen keine Zivilisten zu Schaden',
        'Die Kriege fanden ausschließlich in Europa statt',
      ],
      'Teilung, Kolonialerbe und Bürgerkrieg spielten eine große Rolle. Wer nur auf Washington und Moskau blickt, übersieht die Menschen vor Ort.',
    ),
    'begriff-stv',
  ],
  [
    'karte-welt',
    'Manche der blutigsten Kriege zwischen 1945 und 1990 fanden in Asien statt. Die Großmächte unterstützten dabei unterschiedliche Seiten.',
    map({
      mode: 'select',
      map: 'welt',
      question: 'Wähle drei Schauplätze: Angriff des Nordens auf den Süden 1950; US-Truppen kämpfen bis 1973 für den Süden; sowjetischer Einmarsch 1979.',
      places: [
        { id: 'korea', name: 'Korea', lon: 127.5, lat: 40 },
        { id: 'vietnam', name: 'Vietnam', lon: 107, lat: 11 },
        { id: 'afghanistan', name: 'Afghanistan', lon: 66, lat: 34 },
        { id: 'kuba', name: 'Kuba', lon: -79, lat: 22 },
        { id: 'angola', name: 'Angola', lon: 18, lat: -12 },
        { id: 'brasilien', name: 'Brasilien', lon: -52, lat: -10 },
      ],
      targets: ['korea', 'vietnam', 'afghanistan'],
      names: true,
      solution: 'Korea, Vietnam, Afghanistan',
      explanation: 'Korea war seit 1945 geteilt, Vietnam kämpfte zuerst gegen die Kolonialmacht Frankreich, in Afghanistan griff die Sowjetunion 1979 ein.',
    }),
  ],
  [
    'korea-weg',
    'Nach 1945 war Korea am 38. Breitengrad in eine sowjetisch und eine amerikanisch besetzte Zone geteilt. 1948 entstanden zwei Staaten.',
    timeline({
      mode: 'place',
      question: 'Lege die Ereignisse des Koreakriegs auf den Zeitstrahl.',
      axis: { unit: 'date', min: '1950-01-01', max: '1953-12-01', step: 'month' },
      events: [
        { label: 'Nordkorea greift den Süden an', date: '1950-06-01', tolerance: 1 },
        { label: 'UN-Landung bei Incheon', date: '1950-09-01', tolerance: 0 },
        { label: 'Chinesische Truppen greifen ein', date: '1950-10-01', tolerance: 0 },
        { label: 'Waffenstillstand', date: '1953-07-01', tolerance: 2 },
      ],
      solution: 'Juni 1950 Angriff, September 1950 Incheon, Oktober 1950 China, Juli 1953 Waffenstillstand',
      explanation: 'Am Ende verlief die Frontlinie wieder ungefähr am 38. Breitengrad. Ein Friedensvertrag wurde nicht geschlossen.',
    }),
    'korea',
  ],
  [
    'un-res',
    'Am 25. Juni 1950 beriet der UN-Sicherheitsrat über Korea. Die Sowjetunion blieb der Sitzung fern und konnte so kein Veto einlegen.',
    source({
      mode: 'evidence',
      question: 'Markiere die Forderung, die sich direkt an Nordkorea richtet.',
      source: original('UN-Sicherheitsrat', 'Resolution 82', 1950, '25. Juni 1950, eigene Übersetzung aus dem Englischen'),
      statement: 'Nordkorea soll seine Truppen zurückziehen.',
      segments: [
        { text: '[Der Sicherheitsrat] stellt fest, dass diese Handlung einen Friedensbruch darstellt;' },
        { text: 'fordert die sofortige Einstellung der Feindseligkeiten;' },
        { text: 'fordert die Behörden in Nordkorea auf, ihre Streitkräfte unverzüglich an den 38. Breitengrad zurückzuziehen;', evidence: true },
        { text: 'ersucht die UN-Kommission für Korea, so bald wie möglich Empfehlungen zu übermitteln […].' },
      ],
      solution: 'Aufforderung zum Rückzug an den 38. Breitengrad',
      explanation: 'Kurz darauf beschloss der Rat auch Hilfe für Südkorea. Die UN-Truppen standen unter Führung der USA.',
    }),
    'korea',
  ],
  [
    'ho',
    'Am 2. September 1945 rief Ho Chi Minh in Hanoi die Demokratische Republik Vietnam aus. Frankreich wollte seine Kolonie jedoch zurückgewinnen.',
    quote(
      'Warum beginnt die Unabhängigkeitserklärung mit diesem Satz aus den USA?',
      '„All men are created equal.“',
      'Ho Chi Minh zitiert 1945 die US-Unabhängigkeitserklärung',
      'Er berief sich auf Werte, die auch die Kolonialmächte vertraten',
      [
        'Er wollte Vietnam zu einem neuen Bundesstaat der USA machen',
        'Er erklärte damit, dass Vietnam eine Monarchie bleiben sollte',
        'Er bat die USA, die französische Herrschaft zu verlängern',
      ],
      'Ho Chi Minh verwies auch auf die französische Erklärung der Menschenrechte. So stellte er den Anspruch auf Freiheit als allgemeines Recht dar.',
    ),
    'ho',
  ],
  [
    'vietnam-weg',
    'Der Krieg in Vietnam zog sich über Jahrzehnte hin. Zuerst ging es um die Unabhängigkeit, später um die Einheit des geteilten Landes.',
    timeline({
      mode: 'place',
      question: 'Lege die Ereignisse der Geschichte Vietnams auf den Zeitstrahl.',
      axis: { min: 1940, max: 1980, step: 1, tickStep: 10 },
      events: [
        { label: 'Ho Chi Minh ruft die Republik aus', year: 1945, tolerance: 1 },
        { label: 'Genfer Konferenz teilt das Land', year: 1954, tolerance: 1 },
        { label: 'Tonkin-Zwischenfall', year: 1964, tolerance: 1 },
        { label: 'Nordvietnam nimmt Saigon ein', year: 1975, tolerance: 1 },
      ],
      solution: '1945 Republik, 1954 Genf, 1964 Tonkin, 1975 Saigon',
      explanation: '1954 sollte am 17. Breitengrad nur eine vorläufige Trennlinie gelten. Die vereinbarten Wahlen für ganz Vietnam fanden nicht statt.',
    }),
    'vietnam',
  ],
  [
    'genf',
    'Nach der französischen Niederlage bei Dien Bien Phu wurde 1954 in Genf verhandelt. Es folgten viele Jahre Gewalt.',
    cause(
      'Verbinde jede Ursache mit ihrer Folge.',
      [
        ['Frankreich verliert bei Dien Bien Phu', 'Es zieht sich aus Indochina zurück'],
        ['Südvietnam lehnt Wahlen für ganz Vietnam ab', 'Die Teilung des Landes verfestigt sich'],
        ['Die USA fürchten eine Kettenreaktion', 'Sie stützen die Regierung in Saigon'],
        ['Die USA ziehen ihre Truppen ab', 'Nordvietnam erobert 1975 den Süden'],
      ],
      'Die USA befürchteten, nach einem kommunistischen Sieg würden weitere Staaten folgen. Diese Sicht nennt man Dominotheorie.',
    ),
    ['vietnam', 'domino'],
  ],
  [
    'domino',
    'US-Politiker rechtfertigten ihr Engagement in Südostasien mit einem Bild. Es beschreibt eine mögliche Kette von Ereignissen.',
    write(
      'Wie nennt man die Vorstellung, dass nach einem kommunistischen Staat weitere wie in einer Reihe folgen würden?',
      ['Dominotheorie', 'Domino-Theorie', 'Domino Theorie', 'Domino-Effekt', 'Dominoeffekt'],
      'Die Dominotheorie sollte erklären, warum die USA auch in weit entfernten Ländern eingriffen.',
    ),
    'domino',
  ],
  [
    'tonkin',
    'Im August 1964 meldete die US-Regierung Angriffe auf amerikanische Kriegsschiffe im Golf von Tonkin. Der Kongress gab dem Präsidenten daraufhin weitgehende Vollmachten.',
    source({
      mode: 'text',
      question: 'Was lässt sich belegen, was ist eine Rechtfertigung? Markiere.',
      source: example('Rückblick auf den Sommer 1964', 2000),
      categories: ['Belegte Tatsache', 'Rechtfertigung der Regierung'],
      segments: [
        { text: 'Am 4. August fand der gemeldete zweite Angriff nach heutigem Stand nicht statt.', category: 'Belegte Tatsache' },
        { text: 'Wir mussten handeln, um die Freiheit zu verteidigen, sagte man damals.', category: 'Rechtfertigung der Regierung' },
        { text: 'Der Kongress stimmte der Vollmacht mit nur zwei Gegenstimmen zu.', category: 'Belegte Tatsache' },
        { text: 'Unsere Schiffe seien ohne Anlass bedroht worden, hieß es.', category: 'Rechtfertigung der Regierung' },
        { text: 'Was hätte ich damals wohl darüber gedacht?' },
      ],
      solution: 'Belegt: kein zweiter Angriff, nur zwei Gegenstimmen. Rechtfertigung: Freiheit verteidigen, ohne Anlass bedroht.',
      explanation: 'Die Regierung nutzte eine fehlerhafte Darstellung, um den Krieg auszuweiten. Später wurde das öffentlich bekannt.',
    }),
    'tonkin',
  ],
  [
    'protest',
    'Der Vietnamkrieg wurde auch in Fernsehen und Zeitungen verfolgt. In den USA und in Europa wuchs der Widerspruch.',
    mc(
      'Welche Folge hatte der Vietnamkrieg in vielen westlichen Gesellschaften?',
      'Breite Proteste gegen den Krieg, besonders unter Jüngeren',
      [
        'Ein Verbot jeder Berichterstattung über den Krieg',
        'Die Auflösung der NATO noch während der Kämpfe',
        'Den Einsatz aller westeuropäischen Armeen an der Seite der USA',
      ],
      'Die Bilder und Berichte stellten die offizielle Darstellung in Frage. Die Proteste gehörten auch zur Bewegung von 1968.',
    ),
  ],
  [
    'afgh-weg',
    'Im Dezember 1979 marschierten sowjetische Truppen in Afghanistan ein. Sie wollten die verbündete Regierung in Kabul sichern.',
    cause(
      'Verbinde jede Ursache mit ihrer Folge.',
      [
        ['Sowjetische Truppen marschieren ein', 'Der Widerstand erhält noch mehr Zulauf'],
        ['Die USA liefern dem Widerstand Raketen', 'Sowjetische Flugzeuge werden verwundbar'],
        ['Der Krieg kostet viele Jahre und Menschen', 'Moskau beschließt den Abzug'],
        ['Die Truppen ziehen 1989 ab', 'Der Kampf im Land geht dennoch weiter'],
      ],
      'Der Abzug war am 15. Februar 1989 abgeschlossen. Die Gewalt in Afghanistan endete damit nicht.',
    ),
    'afghanistan',
  ],
  [
    'kriege',
    'Die drei Kriege unterscheiden sich in Anlass, Dauer und Ausgang. Ein Vergleich hilft, gemeinsame Muster zu erkennen.',
    classify(
      'Zu welchem Krieg gehört die Angabe? Ordne zu.',
      ['Korea', 'Vietnam', 'Afghanistan'],
      [
        ['UN-Truppen unter Führung der USA kämpfen mit', 0],
        ['Ein Waffenstillstand wird 1953 geschlossen', 0],
        ['US-Truppen ziehen 1973 ab', 1],
        ['Nordvietnam nimmt 1975 Saigon ein', 1],
        ['Die Sowjetunion marschiert selbst ein', 2],
        ['Mudschahedin kämpfen gegen fremde Truppen', 2],
      ],
      'In Korea und Vietnam war die westliche Führungsmacht selbst beteiligt, in Afghanistan die sowjetische.',
    ),
    ['korea', 'vietnam', 'afghanistan'],
  ],
  [
    'muster',
    'In allen drei Kriegen bekamen die Kämpfenden Unterstützung von außen. Art und Umfang dieser Hilfe waren aber sehr verschieden.',
    match(
      'Ordne jedem Konflikt die Rolle der Gegenseite zu.',
      [
        ['Korea', 'China schickt Truppen, die UdSSR hilft'],
        ['Vietnam', 'UdSSR und China liefern an den Norden'],
        ['Afghanistan', 'USA und Pakistan stützen den Widerstand'],
      ],
      'Nur die Vereinten Nationen liefern Waffen',
      'So konnte ein direkter Zusammenstoß zwischen USA und Sowjetunion meist vermieden werden.',
    ),
  ],
  [
    'merkmale',
    'Stellvertreterkonflikte folgen keinem festen Plan, zeigen aber oft ähnliche Züge. Für die betroffenen Länder waren die Folgen schwer.',
    multi(
      'Was trifft auf die Kriege in Korea, Vietnam und Afghanistan zu? Wähle alle zutreffenden Aussagen.',
      ['Mindestens eine Großmacht war beteiligt', 'Die Zivilbevölkerung litt stark', 'Waffen kamen auch aus dem Ausland'],
      ['USA und Sowjetunion erklärten sich offen den Krieg', 'Alle drei endeten mit einem Friedensvertrag'],
      'Ein offener Krieg zwischen beiden Supermächten blieb aus. In Korea gibt es bis heute nur einen Waffenstillstand.',
    ),
  ],
  [
    'perspektive',
    'Für die Menschen in den betroffenen Ländern ging es um Heimat, Familie und Zukunft. Ihre Sicht kommt in Darstellungen der Großmächte oft zu kurz.',
    classify(
      'Aus welcher Perspektive ist die Aussage formuliert? Ordne die erfundenen Sätze zu.',
      ['Sicht einer Großmacht', 'Sicht der Menschen vor Ort'],
      [
        ['Wir dürfen den Gegner hier nicht gewinnen lassen.', 0],
        ['Unser Ansehen in der Welt steht auf dem Spiel.', 0],
        ['Dieser Krieg ist Teil unseres weltweiten Ringens.', 0],
        ['Unser Dorf wurde zweimal von Truppen besetzt.', 1],
        ['Ich weiß nicht, ob mein Bruder noch lebt.', 1],
        ['Wir wollen endlich unsere Felder bestellen.', 1],
      ],
      'Ein vollständiges Bild braucht beide Perspektiven. Strategie erklärt nicht, was Krieg für Einzelne bedeutet.',
    ),
  ],
])

// ---------------------------------------------------------------------------
// LB1: Phasen des Kalten Krieges (Ergänzung)
// ---------------------------------------------------------------------------
const PHASEN = topic('phasen', 'Kalter Krieg', [
  [
    'kuba-tage',
    'Im Oktober 1962 entdeckte die US-Luftaufklärung sowjetische Raketenstellungen auf Kuba. In wenigen Tagen entschied sich, ob es zum Krieg kam.',
    timeline({
      mode: 'place',
      question: 'Kuba 1962: Lege die vier Schritte auf den Zeitstrahl.',
      axis: { unit: 'date', min: '1962-10-10', max: '1962-11-02', step: 'day' },
      events: [
        { label: 'Luftaufnahmen zeigen Raketen', date: '1962-10-14', tolerance: 1 },
        { label: 'Kennedy spricht im Fernsehen', date: '1962-10-22', tolerance: 1 },
        { label: 'Seeblockade beginnt', date: '1962-10-24', tolerance: 1 },
        { label: 'Chruschtschow lenkt ein', date: '1962-10-28', tolerance: 1 },
      ],
      solution: '14. Oktober Aufnahmen, 22. Oktober Rede, 24. Oktober Blockade, 28. Oktober Einlenken',
      explanation: 'Zwischen Entdeckung und Rede berieten die USA geheim. Die Sowjetunion zog die Raketen ab, die USA sagten zu, Kuba nicht anzugreifen.',
    }),
    'kuba',
  ],
  [
    'kennedy',
    'In seiner Fernsehansprache kündigte Präsident Kennedy eine „Quarantäne“ für Lieferungen nach Kuba an. Er nannte mehrere Schritte.',
    quote(
      'Was drohte Kennedy mit diesem Satz an?',
      'It shall be the policy of this Nation to regard any nuclear missile launched from Cuba […] as an attack by the Soviet Union on the United States […]',
      'John F. Kennedy, 22. Oktober 1962 (gekürzt)',
      'Ein Raketenstart von Kuba würde wie ein Angriff Moskaus gelten',
      [
        'Die USA würden bei jeder Lieferung sofort Kuba besetzen',
        'Die USA würden selbst Raketen auf Kuba stationieren',
        'Die Sowjetunion dürfe Raketen behalten, wenn sie zahle',
      ],
      'Kennedy drohte mit Vergeltung gegen die Sowjetunion. So sollte Moskau abgeschreckt werden.',
    ),
    'kuba',
  ],
  [
    'zugestaendnisse',
    'Beide Seiten gaben in der Kubakrise etwas nach. Ein Teil der Zusagen blieb zunächst geheim.',
    classify(
      'Wie wurde die Kubakrise gelöst? Ordne zu.',
      ['Öffentlich zugesagt', 'Vertraulich zugesagt', 'Nicht vereinbart'],
      [
        ['Sowjetische Raketen verlassen Kuba', 0],
        ['Die USA greifen Kuba nicht an', 0],
        ['US-Raketen werden aus der Türkei abgezogen', 1],
        ['Castro gibt die Macht auf Kuba ab', 2],
        ['Die USA räumen den Stützpunkt Guantánamo', 2],
      ],
      'Der Abzug der Jupiter-Raketen aus der Türkei wurde vertraulich versprochen. So konnten beide Seiten ihr Gesicht wahren.',
    ),
    'kuba',
  ],
  [
    'heisser-draht',
    'Die Kubakrise zeigte, wie gefährlich langsame Verständigung sein kann. 1963 wurde daher eine direkte Leitung zwischen Washington und Moskau eingerichtet.',
    write(
      'Wie nannte man die 1963 eingerichtete direkte Fernschreibverbindung zwischen den USA und der Sowjetunion?',
      ['heißer Draht', 'heisser Draht', 'der heiße Draht', 'Hotline', 'rotes Telefon'],
      'Der „heiße Draht“ sollte Missverständnisse in Krisen verhindern. Er war eine Fernschreibverbindung, kein rotes Telefon.',
    ),
    'draht',
  ],
  [
    'ungarn-prag',
    '1956 in Ungarn und 1968 in der Tschechoslowakei versuchten Menschen, das System zu verändern. In beiden Fällen griffen Truppen aus dem Osten ein.',
    classify(
      'Ungarn 1956 oder Prag 1968? Ordne zu.',
      ['Ungarn 1956', 'Tschechoslowakei 1968'],
      [
        ['Imre Nagy erklärt die Neutralität', 0],
        ['Studentenproteste am 23. Oktober', 0],
        ['Sowjetische Truppen setzen Kádár ein', 0],
        ['Dubček will Sozialismus mit menschlichem Antlitz', 1],
        ['Truppen des Warschauer Vertrags marschieren im August ein', 1],
      ],
      'Ungarn wollte das Bündnis verlassen, Prag wollte Reformen im Sozialismus. Die Sowjetunion ließ beides nicht zu.',
    ),
    'ungarn-prag',
  ],
  [
    'karte-eingriffe',
    'Zweimal griffen Truppen aus dem Ostblock in ein verbündetes Land ein. Der Westen griff dabei militärisch nicht ein.',
    map({
      mode: 'select',
      map: 'europa',
      question: 'In welchen beiden Hauptstädten endeten die Reformversuche 1956 und 1968 mit Truppen aus dem Osten?',
      places: ['prag', { id: 'budapest', name: 'Budapest', lon: 19.04, lat: 47.5 }, { id: 'bukarest', name: 'Bukarest', lon: 26.1, lat: 44.43 }, 'paris', 'rom', 'madrid', 'warschau'],
      targets: ['budapest', 'prag'],
      names: true,
      solution: 'Budapest (1956) und Prag (1968)',
      explanation: 'Ein Eingreifen des Westens hätte einen großen Krieg riskiert. Die USA und ihre Verbündeten beließen es bei Protesten.',
    }),
    'ungarn-prag',
  ],
  [
    'breschnew',
    'Nach dem Einmarsch in Prag begründete die sowjetische Führung ein Recht zum Eingreifen. Der Name stammt vom damaligen Parteichef.',
    mc(
      'Was besagte die sogenannte Breschnew-Doktrin?',
      'Sozialistische Staaten haben nur begrenzte Souveränität',
      [
        'Jeder Staat darf den Warschauer Vertrag frei verlassen',
        'Die Sowjetunion greift nie in andere Länder ein',
        'Die Sowjetunion tritt dem westlichen Bündnis bei',
      ],
      'Danach galt das Interesse des sozialistischen Lagers mehr als die Selbstbestimmung eines Staates. Gorbatschow rückte davon in den 1980er Jahren ab.',
    ),
    ['breschnew', 'ungarn-prag'],
  ],
  [
    'koexistenz',
    'Nikita Chruschtschow vertrat ab der Mitte der 1950er Jahre eine neue Linie. Der XX. Parteitag billigte sie 1956.',
    mc(
      'Was meinte „friedliche Koexistenz“ aus sowjetischer Sicht?',
      'Wettbewerb der Systeme ohne großen Krieg zwischen ihnen',
      [
        'Ende jeder Auseinandersetzung zwischen den beiden Systemen',
        'Auflösung der Sowjetunion und Beitritt zum Westen',
        'Verzicht auf alle eigenen Armeen und Bündnisse',
      ],
      'Der Kampf der Ideen sollte weitergehen, und Chruschtschow erwartete den Sieg des eigenen Systems.',
    ),
    'koexistenz',
  ],
  [
    'phasen',
    'Der Kalte Krieg verlief nicht gleichmäßig. Zeiten gefährlicher Zuspitzung wechselten mit Zeiten der Annäherung.',
    classify(
      'Zuspitzung oder Entspannung? Ordne zu.',
      ['Zuspitzung', 'Entspannung'],
      [
        ['Berlin-Blockade', 0],
        ['Kubakrise', 0],
        ['Sowjetischer Einmarsch in Afghanistan', 0],
        ['Atomteststoppvertrag 1963', 1],
        ['KSZE-Schlussakte 1975', 1],
        ['INF-Vertrag 1987', 1],
      ],
      'Entspannung bedeutete nicht das Ende des Konflikts. Rüstung und Misstrauen blieben meist bestehen.',
    ),
  ],
  [
    'lange-reihe',
    'Zwischen dem Ende des Zweiten Weltkriegs und 1990 lagen mehr als vier Jahrzehnte. Die Wendepunkte zeigen den Wechsel der Phasen.',
    sort(
      'Ordne chronologisch (ältestes zuerst).',
      [
        'Berlin-Blockade beginnt',
        'Kubakrise',
        'KSZE-Schlussakte von Helsinki',
        'NATO-Doppelbeschluss',
        'INF-Vertrag',
      ],
      '1948, 1962, 1975, 1979, 1987.',
    ),
    'lange-reihe',
  ],
  [
    'doppelbeschluss',
    'Die Sowjetunion hatte neue Mittelstreckenraketen vom Typ SS-20 aufgestellt. Am 12. Dezember 1979 antwortete die NATO.',
    mc(
      'Woraus bestand der NATO-Doppelbeschluss?',
      'Angebot zu Verhandlungen und Ankündigung neuer Raketen',
      [
        'Sofortige neue Raketen ohne jedes Angebot zu Gesprächen',
        'Abzug aller Truppen und Ende des westlichen Bündnisses',
        'Angebot, die NATO aufzulösen, falls die SS-20 verschwinden',
      ],
      'Die Stationierung von Pershing II und Marschflugkörpern stieß in der Bundesrepublik auf starke Proteste der Friedensbewegung.',
    ),
    'doppel',
  ],
  [
    'inf-quelle',
    'Am 8. Dezember 1987 unterzeichneten Ronald Reagan und Michail Gorbatschow in Washington den INF-Vertrag. Ihm waren mehrere Gipfeltreffen vorausgegangen.',
    source({
      mode: 'text',
      question: 'Markiere im Kommentar, was für Fortschritt und was für Grenzen des Vertrags spricht.',
      source: example('Kommentar zum Jahreswechsel', 1987),
      categories: ['Fortschritt', 'Grenzen'],
      segments: [
        { text: 'Erstmals sollen ganze Klassen landgestützter Raketen verschwinden.', category: 'Fortschritt' },
        { text: 'Die großen Atomwaffen mit weiter Reichweite bleiben.', category: 'Grenzen' },
        { text: 'Unterzeichnet wurde in Washington.' },
        { text: 'Beide Seiten erlauben Kontrollen vor Ort.', category: 'Fortschritt' },
        { text: 'Raketen auf Schiffen und Flugzeugen sind nicht erfasst.', category: 'Grenzen' },
      ],
      solution: 'Fortschritt: Raketenklassen verschwinden, Kontrollen. Grenzen: weitreichende Waffen und seegestützte bleiben.',
      explanation: 'Der Vertrag betraf landgestützte Raketen mit 500 bis 5500 Kilometern Reichweite. Er endete 2019, nachdem die USA ihn gekündigt hatten.',
    }),
    'inf',
  ],
  [
    'abschreckung',
    'Beide Supermächte verfügten über sehr viele Atomwaffen. Keine Seite konnte sicher sein, einen Angriff ohne Gegenschlag zu überstehen.',
    cause(
      'Verbinde jede Ursache mit ihrer Folge.',
      [
        ['Beide Seiten könnten einander vernichten', 'Ein direkter Angriff wird zu riskant'],
        ['Wettrüsten verschlingt viel Geld', 'Wirtschaften werden stark belastet'],
        ['Die Kubakrise erschreckt die Führungen', 'Erste Rüstungsabkommen folgen'],
        ['Gorbatschow will Reformen im Land', 'Er sucht Abrüstung mit den USA'],
      ],
      'Die Abschreckung verhinderte vermutlich einen großen Krieg, machte die Welt aber zugleich verletzlich.',
    ),
  ],
  [
    'reagan',
    'Am 12. Juni 1987 sprach US-Präsident Reagan in West-Berlin nahe dem Brandenburger Tor. Die Stadt war damals seit über 25 Jahren durch Grenzanlagen geteilt.',
    quote(
      'An wen richtete sich diese Aufforderung Reagans?',
      'Mr. Gorbachev, tear down this wall!',
      'Ronald Reagan, Berlin, 12. Juni 1987',
      'An den sowjetischen Parteichef, die Mauer zu öffnen',
      [
        'An den Berliner Senat, die Grenze stärker zu sichern',
        'An die NATO, neue Raketen in Berlin aufzustellen',
        'An die Regierung der DDR, die Wahlen zu verschieben',
      ],
      'Reagan setzte Gorbatschow unter Druck, seinen Reformen Taten folgen zu lassen. Die Mauer fiel erst 1989.',
    ),
  ],
  [
    'helsinki',
    'Am 1. August 1975 unterzeichneten 35 Staaten in Helsinki die Schlussakte der Konferenz über Sicherheit und Zusammenarbeit in Europa. Dazu gehörten die USA und die Sowjetunion.',
    classify(
      'Welche Seite erhoffte sich vor allem welchen Vorteil? Ordne zu.',
      ['Interesse der Sowjetunion', 'Interesse des Westens'],
      [
        ['Die Nachkriegsgrenzen sollen anerkannt bleiben', 0],
        ['Mehr Handel und Technik aus dem Westen', 0],
        ['Menschenrechte werden schriftlich zugesagt', 1],
        ['Menschen sollen leichter zueinander reisen können', 1],
      ],
      'Die Zusage der Menschenrechte nutzten später Bürgerrechtsgruppen im Osten. Sie beriefen sich auf die Unterschrift ihrer eigenen Regierungen.',
    ),
    'helsinki',
  ],
  [
    'raketen-begriffe',
    'Im Kalten Krieg entstanden Begriffe, mit denen beide Seiten ihre Politik beschrieben. Manche stammen aus der Rüstung, andere aus der Diplomatie.',
    match(
      'Ordne jedem Begriff die Erklärung zu.',
      [
        ['Containment', 'Ausbreitung des Gegners eindämmen'],
        ['Abschreckung', 'Angriff durch drohende Antwort verhindern'],
        ['Entspannung', 'Spannungen durch Gespräche und Verträge mindern'],
        ['Wettrüsten', 'Beide Seiten steigern laufend ihre Waffen'],
      ],
      'Sofortiger Verzicht auf alle Waffen',
      'Die Begriffe beschreiben unterschiedliche Wege, mit dem Gegner umzugehen. Mehrere davon bestanden gleichzeitig.',
    ),
    'begriffe-phasen',
  ],
])

// ---------------------------------------------------------------------------
// LB3: Europarat, Gemeinschaften, Europäische Union
// ---------------------------------------------------------------------------
const EUROPA = topic('europarat', 'Geschichte der Europäischen Union', [
  [
    'churchill',
    'Am 19. September 1946 hielt Winston Churchill in Zürich eine Rede über die Zukunft Europas. Er war damals britischer Oppositionsführer.',
    quote(
      'Welche Idee vertrat Churchill?',
      '„Wir müssen eine Art Vereinigte Staaten von Europa aufbauen.“',
      'Winston Churchill, Zürich, 1946 (deutsche Übersetzung)',
      'Europas Staaten sollten eng zusammenarbeiten, um Frieden zu sichern',
      [
        'Europa sollte unter der Herrschaft eines Monarchen vereint werden',
        'Europa sollte sich vollständig von allen anderen Teilen abschotten',
        'Die USA sollten alle Länder Europas als Bundesstaaten aufnehmen',
      ],
      'Churchill warb für die Aussöhnung zwischen Frankreich und Deutschland. Dabei sah er Großbritannien eher als Förderer denn als Mitglied.',
    ),
    'churchill',
  ],
  [
    'schuman',
    'Am 9. Mai 1950 schlug der französische Außenminister Robert Schuman vor, die Kohle- und Stahlproduktion zusammenzulegen. Er lud andere europäische Staaten zum Mitmachen ein.',
    source({
      mode: 'evidence',
      question: 'Markiere die Stelle, die das Friedensziel nennt.',
      source: { ...original('Robert Schuman', 'Erklärung vom 9. Mai 1950', 1950, 'deutsche Fassung der EU, gekürzt'), kind: 'translation' },
      statement: 'Ein Krieg zwischen Frankreich und Deutschland soll unmöglich werden.',
      segments: [
        { text: 'Europa lässt sich nicht mit einem Schlage herstellen und auch nicht durch eine einfache Zusammenfassung.' },
        { text: 'Es wird durch konkrete Tatsachen entstehen, die zunächst eine Solidarität der Tat schaffen.' },
        { text: 'Die Solidarität der Produktion, die so geschaffen wird, wird bekunden, dass jeder Krieg zwischen Frankreich und Deutschland nicht nur undenkbar, sondern materiell unmöglich ist.', evidence: true },
      ],
      solution: 'Krieg zwischen Frankreich und Deutschland materiell unmöglich',
      explanation: 'Kohle und Stahl waren für Rüstung wichtig. Wurden sie gemeinsam verwaltet, ließ sich heimlich kaum für einen Krieg rüsten.',
    }),
    'schuman',
  ],
  [
    'motive',
    'Nach zwei Weltkriegen suchten viele nach neuen Wegen. Die Motive waren politisch, wirtschaftlich und sicherheitspolitisch.',
    classify(
      'Welches Motiv steht im Vordergrund? Ordne zu.',
      ['Frieden', 'Wirtschaft', 'Sicherheit'],
      [
        ['Aussöhnung zwischen Frankreich und Deutschland', 0],
        ['Kriege zwischen Nachbarn verhindern', 0],
        ['Ein großer Markt ohne Zollschranken', 1],
        ['Wiederaufbau und höherer Wohlstand', 1],
        ['Ein Gegengewicht zur Sowjetunion', 2],
        ['Die Verteidigung gemeinsam organisieren', 2],
      ],
      'Die Motive wirkten zusammen. Auch die USA förderten die Einigung Westeuropas.',
    ),
  ],
  [
    'weg',
    'Die europäische Einigung entstand in einzelnen Schritten. Jeder Vertrag erweiterte die Zusammenarbeit.',
    timeline({
      mode: 'place',
      question: 'Lege die vier Schritte auf den Zeitstrahl.',
      axis: { min: 1945, max: 2000, step: 1, tickStep: 10 },
      events: [
        { label: 'Gründung des Europarats', year: 1949, tolerance: 1 },
        { label: 'Vertrag zur Montanunion', year: 1951, tolerance: 1 },
        { label: 'Römische Verträge', year: 1957, tolerance: 1 },
        { label: 'Vertrag von Maastricht', year: 1992, tolerance: 1 },
      ],
      solution: '1949 Europarat, 1951 Montanunion, 1957 Römische Verträge, 1992 Maastricht',
      explanation: 'Der Europarat gehört nicht zur EU. Die Verträge von Rom gründeten EWG und Euratom, Maastricht die Europäische Union.',
    }),
  ],
  [
    'drei-raete',
    'Drei Einrichtungen haben ähnliche Namen und werden oft verwechselt. Nur zwei davon sind Organe der Europäischen Union.',
    match(
      'Ordne jeder Einrichtung ihre Beschreibung zu.',
      [
        ['Europarat', 'Staatenorganisation für Menschenrechte'],
        ['Europäischer Rat', 'Gipfel der Staats- und Regierungschefs'],
        ['Rat der EU', 'Ministerinnen und Minister beschließen mit'],
      ],
      'Gericht für alle Streitfälle der Vereinten Nationen',
      'Der Europarat wurde 1949 gegründet, sitzt in Straßburg und hat 46 Mitgliedstaaten (Stand 2026). Er ist keine Einrichtung der EU.',
    ),
    'raete',
  ],
  [
    'europarat-aufgabe',
    'Der Europarat in Straßburg wurde 1949 gegründet. Er ist vor allem für den Schutz von Menschenrechten, Demokratie und Rechtsstaatlichkeit zuständig.',
    mc(
      'Welche Vereinbarung gehört zum Europarat?',
      'Die Europäische Menschenrechtskonvention',
      [
        'Der Vertrag über die gemeinsame Währung Euro',
        'Der Vertrag über die Zollunion der Sechs',
        'Der Vertrag über die Gründung der NATO',
      ],
      'Wer sich in seinen Rechten verletzt sieht, kann nach Ausschöpfung der nationalen Gerichte vor dem Europäischen Gerichtshof für Menschenrechte klagen.',
    ),
    'raete',
  ],
  [
    'evg',
    'Im Mai 1952 unterzeichneten sechs Staaten einen Vertrag über eine gemeinsame Armee. Er sollte auch die Frage der deutschen Wiederbewaffnung lösen.',
    write(
      'In welchem Land scheiterte 1954 die Europäische Verteidigungsgemeinschaft in der Nationalversammlung?',
      ['Frankreich', 'in Frankreich'],
      'Die französische Nationalversammlung lehnte am 30. August 1954 die Ratifizierung ab. Die Bundesrepublik trat stattdessen 1955 der NATO bei.',
    ),
    'evg',
  ],
  [
    'sechs',
    'Die Gemeinschaft für Kohle und Stahl und die späteren Römischen Verträge begannen mit einem kleinen Kreis von Staaten. Weitere Länder kamen erst Jahre später hinzu.',
    map({
      mode: 'select',
      map: 'europa-1956',
      question: 'Welche sechs Staaten gründeten die Montanunion und später die EWG? Wähle sie aus.',
      regions: ['frankreich', 'brd', 'italien', 'belgien', 'niederlande', 'luxemburg', 'grossbritannien', 'spanien', 'oesterreich', 'schweiz', 'polen', 'daenemark'],
      targets: ['frankreich', 'brd', 'italien', 'belgien', 'niederlande', 'luxemburg'],
      names: true,
      solution: 'Frankreich, Bundesrepublik, Italien, Belgien, Niederlande, Luxemburg',
      explanation: 'Großbritannien blieb zunächst außen vor und trat erst 1973 bei.',
    }),
  ],
  [
    'organe-schema',
    'Die EU hat mehrere Organe, die sich gegenseitig ergänzen und kontrollieren. Ihr Zusammenwirken regeln die Verträge.',
    scheme({
      mode: 'place',
      question: 'Ordne die Organe in das vereinfachte Schema der EU ein.',
      scheme: {
        title: 'Europäische Union (vereinfacht)',
        year: 'Stand 2026',
        boxes: [
          { id: 'er', label: 'Europäischer|Rat', row: 0, col: 1 },
          { id: 'kom', label: 'Kommission', row: 1, col: 1 },
          { id: 'ep', label: 'Europäisches|Parlament', row: 2, col: 0 },
          { id: 'rat', label: 'Rat der|EU', row: 2, col: 2 },
          { id: 'volk', label: 'Wahlvolk', row: 3, col: 0 },
          { id: 'reg', label: 'Regierungen', row: 3, col: 2 },
        ],
        relations: [
          { from: 'volk', to: 'ep', kind: 'waehlt' },
          { from: 'reg', to: 'rat', kind: 'entsendet' },
          { from: 'ep', to: 'kom', kind: 'waehlt' },
          { from: 'er', to: 'kom', kind: 'ernennt' },
        ],
      },
      distractors: ['Europarat'],
      solution: 'Oben Europäischer Rat, darunter Kommission, Parlament und Rat der EU',
      explanation: 'Das Parlament wird direkt gewählt und wählt die Kommissionsspitze, die der Europäische Rat vorschlägt. Parlament und Rat der EU beschließen meist gemeinsam die Gesetze.',
    }),
    'organe',
  ],
  [
    'organe-aufgaben',
    'Die Aufgaben der Organe sind verschieden verteilt. Gesetze entstehen nicht an einer einzigen Stelle.',
    match(
      'Ordne jedem Organ eine Aufgabe zu.',
      [
        ['Europäische Kommission', 'Schlägt neue EU-Gesetze vor'],
        ['Europäisches Parlament', 'Wird direkt von Bürgern gewählt'],
        ['Europäischer Gerichtshof', 'Legt das Recht der EU verbindlich aus'],
        ['Europäische Zentralbank', 'Steuert die Geldpolitik im Euroraum'],
      ],
      'Entscheidet allein über alle Steuern der Staaten',
      'Die Kommission hat im Regelfall allein das Recht, Gesetze vorzuschlagen. Beschlossen werden sie vom Parlament und vom Rat der EU.',
    ),
    'organe',
  ],
  [
    'erweiterung',
    'Seit den 1970er Jahren traten in mehreren Runden weitere Staaten bei. Die Gemeinschaft wuchs von sechs auf heute 27 Mitglieder (Stand 2026).',
    sort(
      'Ordne die Erweiterungen chronologisch (älteste zuerst).',
      [
        'Großbritannien, Irland und Dänemark',
        'Griechenland',
        'Spanien und Portugal',
        'Österreich, Schweden und Finnland',
        'Zehn Staaten, vor allem in Ostmitteleuropa',
      ],
      '1973, 1981, 1986, 1995, 2004. 2007 folgten Bulgarien und Rumänien, 2013 Kroatien. 2020 trat Großbritannien aus.',
    ),
  ],
  [
    'werte',
    'Die Verträge nennen gemeinsame Werte und Ziele der Union. Wer beitreten will, muss sie achten.',
    source({
      mode: 'text',
      question: 'Trenne Werte und Ziele der Union.',
      source: original('Europäische Union', 'Vertrag über die Europäische Union, Art. 2 und 3', 2016, 'konsolidierte deutsche Fassung, gekürzt'),
      categories: ['Werte', 'Ziele'],
      segments: [
        { text: 'Die Werte, auf die sich die Union gründet, sind die Achtung der Menschenwürde, Freiheit, Demokratie […].', category: 'Werte' },
        { text: '[…] Rechtsstaatlichkeit und die Wahrung der Menschenrechte […].', category: 'Werte' },
        { text: 'Ziel der Union ist es, den Frieden, ihre Werte und das Wohlergehen ihrer Völker zu fördern.', category: 'Ziele' },
        { text: 'Die Union bietet ihren Bürgerinnen und Bürgern einen Raum der Freiheit, der Sicherheit und des Rechts ohne Binnengrenzen […].', category: 'Ziele' },
      ],
      solution: 'Werte: Menschenwürde, Rechtsstaatlichkeit; Ziele: Frieden fördern, Raum ohne Binnengrenzen',
      explanation: 'Artikel 2 beschreibt, worauf die Union gründet. Artikel 3 sagt, was sie erreichen will.',
    }),
    'werte',
  ],
  [
    'ursachen',
    'Einzelne Ereignisse haben die Einigung vorangetrieben oder gebremst. Die Zusammenarbeit verlief nicht geradlinig.',
    cause(
      'Verbinde jede Ursache mit ihrer Folge.',
      [
        ['Kohle und Stahl sind kriegswichtig', 'Sie werden gemeinsam verwaltet'],
        ['Frankreich sagt Nein zur Europaarmee', 'Die Verteidigung läuft über die NATO'],
        ['Zölle bremsen den Handel', 'Die EWG schafft einen gemeinsamen Markt'],
        ['Der Ostblock zerfällt', 'Neue Staaten wollen der Union beitreten'],
      ],
      'Die Gründe für jeden Schritt waren unterschiedlich. Krisen führten manchmal zu Umwegen.',
    ),
    'evg',
  ],
  [
    'euro',
    'Seit 2002 gibt es Scheine und Münzen in Euro. Nicht alle EU-Staaten haben die Währung eingeführt.',
    mc(
      'Was gilt für den Euro?',
      'Nur ein Teil der EU-Staaten hat ihn als Währung',
      [
        'Alle Staaten in Europa müssen ihn als Währung nutzen',
        'Er wird vom Europarat in Straßburg ausgegeben',
        'Er wurde schon mit den Römischen Verträgen eingeführt',
      ],
      'Dänemark zum Beispiel behält seine Krone. Die Geldpolitik im Euroraum steuert die Europäische Zentralbank.',
    ),
  ],
  [
    'selbstbestimmung',
    'Die Einigung verlangt von den Staaten, Zuständigkeiten gemeinsam auszuüben. Darüber wird bis heute gestritten.',
    classify(
      'Argument für mehr Zusammenarbeit oder für mehr nationale Entscheidung? Ordne zu.',
      ['Mehr Zusammenarbeit', 'Mehr nationale Entscheidung'],
      [
        ['Gemeinsame Probleme brauchen gemeinsame Lösungen', 0],
        ['Ein großer Markt nützt allen Betrieben', 0],
        ['Einzelne Staaten haben weltweit weniger Gewicht', 0],
        ['Entscheidungen sollen nah bei den Menschen fallen', 1],
        ['Eigene Parlamente sollen über Geld bestimmen', 1],
        ['Regeln passen nicht für jedes Land gleich', 1],
      ],
      'Beide Seiten nennen nachvollziehbare Gründe. Die Verträge legen fest, welche Aufgaben bei der EU liegen.',
    ),
  ],
])
// ---------------------------------------------------------------------------
// LB1 Überblick: USA und UdSSR / Russland im 20. Jahrhundert
// ---------------------------------------------------------------------------
const UEBERBLICK = topic('usaudssr', 'Kalter Krieg', [
  [
    'tocqueville-quelle',
    'Der französische Denker Alexis de Tocqueville reiste durch die USA und schrieb 1835 den ersten Band von „Über die Demokratie in Amerika“. Am Ende vergleicht er zwei aufstrebende Völker; in Russland gab es damals noch die Leibeigenschaft.',
    source({
      mode: 'text',
      question: 'Was sagt Tocqueville über die Amerikaner, was über die Russen? Markiere.',
      source: original('Alexis de Tocqueville', 'Über die Demokratie in Amerika, Band 1', 1835, 'Schluss, eigene Übersetzung nach englischer Fassung, gekürzt'),
      categories: ['Amerikaner', 'Russen'],
      segments: [
        { text: 'Es gibt heute zwei große Nationen auf der Welt, die von verschiedenen Ausgangspunkten aus demselben Ziel zuzustreben scheinen […].' },
        { text: 'Die einen erobern mit der Pflugschar […].', category: 'Amerikaner' },
        { text: 'Die anderen erobern mit dem Schwert […].', category: 'Russen' },
        { text: 'Das Hauptmittel der einen ist die Freiheit […].', category: 'Amerikaner' },
        { text: 'Das der anderen ist die Knechtschaft […].', category: 'Russen' },
      ],
      solution: 'Amerikaner: Pflugschar, Freiheit. Russen: Schwert, Knechtschaft.',
      explanation: 'Tocqueville schrieb lange vor 1917 über Russland unter dem Zaren. Seine Zuspitzung ist eine Deutung, keine Vorhersage im genauen Sinn.',
    }),
    'tocqueville',
  ],
  [
    'tocqueville-deutung',
    'Tocqueville war überzeugt, dass beide Völker einmal sehr mächtig würden. Er schrieb rund hundert Jahre vor dem Zweiten Weltkrieg.',
    mc(
      'Warum eignet sich Tocquevilles Text nicht als Beweis, dass der Kalte Krieg unvermeidlich war?',
      'Er beschreibt Tendenzen, legt aber keine späteren Entscheidungen fest',
      [
        'Er hält nur eine der beiden Nationen für zukunftsfähig',
        'Er stützt sich auf geheime Absprachen beider Regierungen',
        'Er sagt, dass Russen und Amerikaner immer Verbündete bleiben',
      ],
      'Spätere Entwicklungen hingen von Entscheidungen, Kriegen und Ideologien ab. Geschichte verläuft nicht nach Plan.',
    ),
    'tocqueville',
  ],
  [
    'weg',
    'Das Verhältnis zwischen den beiden Staaten wechselte mehrmals. Zusammenarbeit und Gegnerschaft folgten aufeinander.',
    timeline({
      mode: 'place',
      question: 'Lege die vier Stationen auf den Zeitstrahl.',
      axis: { min: 1910, max: 2000, step: 1, tickStep: 20 },
      events: [
        { label: 'Oktoberrevolution', year: 1917, tolerance: 2 },
        { label: 'Bündnis gegen Hitler beginnt', year: 1941, tolerance: 1 },
        { label: 'Truman-Doktrin', year: 1947, tolerance: 1 },
        { label: 'Ende der Sowjetunion', year: 1991, tolerance: 1 },
      ],
      solution: '1917 Revolution, 1941 Bündnis, 1947 Truman-Doktrin, 1991 Ende',
      explanation: 'Die gemeinsame Gegnerschaft gegen Deutschland verband beide Staaten ab 1941. Danach trennten sie sich wieder.',
    }),
  ],
  [
    'phasen-arten',
    'Die Beziehungen waren nie gleichmäßig feindlich oder freundlich. Man muss die Zeiten unterscheiden.',
    classify(
      'Zusammenarbeit oder Gegnerschaft? Ordne zu.',
      ['Zusammenarbeit', 'Gegnerschaft'],
      [
        ['Kampf gegen NS-Deutschland ab 1941', 0],
        ['Vertrag über Mittelstreckenraketen 1987', 0],
        ['Gründung der Vereinten Nationen 1945', 0],
        ['Berlin-Blockade 1948', 1],
        ['Kubakrise 1962', 1],
        ['Wettlauf um Atomwaffen', 1],
      ],
      'Auch in Zeiten der Feindschaft gab es Gespräche. Auch in Zeiten der Zusammenarbeit blieb Misstrauen.',
    ),
  ],
  [
    'ursachen-allgemein',
    'Die großen Wendepunkte hatten konkrete Anlässe. Sie zeigen, dass die Feindschaft nicht von allein entstand.',
    cause(
      'Verbinde jede Ursache mit ihrer Folge.',
      [
        ['Deutschland greift die Sowjetunion an', 'Sie verbündet sich mit den Westmächten'],
        ['Der gemeinsame Gegner ist besiegt', 'Alte Gegensätze treten wieder hervor'],
        ['Die Sowjetunion zündet 1949 eine Atombombe', 'Das Wettrüsten nimmt Fahrt auf'],
        ['Reformen und Krisen erschüttern die UdSSR', 'Die Union zerfällt 1991'],
      ],
      'Jede Phase hat eigene Gründe. Die Ideologien wirkten dabei mit, bestimmten aber nicht alles.',
    ),
  ],
  [
    'gus',
    'Im Dezember 1991 endete die Sowjetunion. Die meisten ihrer Republiken schlossen sich zu einem lockeren Verbund zusammen.',
    write(
      'Wie heißt der 1991 gegründete Verbund ehemaliger Sowjetrepubliken (Abkürzung oder voller Name)?',
      ['GUS', 'Gemeinschaft Unabhängiger Staaten', 'CIS'],
      'Die Gemeinschaft Unabhängiger Staaten ist kein neuer Gesamtstaat. Russland blieb ihr größtes Mitglied.',
    ),
    'gus',
  ],
  [
    'personen',
    'Einzelne Politiker prägten die Beziehungen stark. Sie handelten aber immer unter den Bedingungen ihrer Zeit.',
    match(
      'Ordne jeder Person ein Ereignis zu.',
      [
        ['Franklin D. Roosevelt', 'Kriegsbündnis gegen die Achsenmächte'],
        ['Nikita Chruschtschow', 'Sowjetische Führung in der Kubakrise'],
        ['Michail Gorbatschow', 'Reformen und INF-Vertrag'],
        ['Boris Jelzin', 'Erster Präsident Russlands nach 1991'],
      ],
      'Erster Präsident der Vereinigten Staaten',
      'Die Personen stehen für verschiedene Phasen. Wandel entstand aber aus vielen Faktoren, nicht nur durch einzelne Menschen.',
    ),
  ],
  [
    'vor-nach',
    'Ein Längsschnitt ordnet Ereignisse in Zeiträume ein. So wird sichtbar, was sich verändert hat.',
    classify(
      'In welchen Zeitraum gehört das Ereignis? Ordne zu.',
      ['Vor 1945', '1945 bis 1991', 'Nach 1991'],
      [
        ['Russland wird durch die Bolschewiki sowjetisch', 0],
        ['Die USA treten in den Zweiten Weltkrieg ein', 0],
        ['Koreakrieg', 1],
        ['Berliner Mauer wird gebaut', 1],
        ['Terroranschläge vom 11. September in den USA', 2],
        ['Russlands Großangriff auf die Ukraine', 2],
      ],
      '2001 griffen Terroristen die USA an, 2022 überfiel Russland die Ukraine im großen Maßstab. Beide Ereignisse veränderten die Weltlage.',
    ),
  ],
  [
    'unipolar',
    'Nach 1991 galten die USA vielen als einzige Supermacht. Russland verlor Gebiete und wirtschaftliche Stärke.',
    mc(
      'Was beschreibt die Weltlage in den 1990er Jahren am besten?',
      'Die USA hatten eine führende Rolle, Russland war geschwächt',
      [
        'Russland übernahm die Führung, die USA zogen sich zurück',
        'Zwei gleich starke Blöcke standen sich wie zuvor gegenüber',
        'China hatte die USA bereits als stärkste Macht abgelöst',
      ],
      'Die Vormacht der USA war nie unbegrenzt. Seit etwa 2000 gewannen andere Mächte, vor allem China, an Gewicht.',
    ),
  ],
  [
    'zwang-oder-wahl',
    'Historikerinnen und Historiker streiten, ob die Feindschaft nach 1945 unvermeidlich war. Verschiedene Deutungen setzen verschiedene Schwerpunkte.',
    source({
      mode: 'text',
      question: 'Zwei erfundene Stimmen: Markiere, was für Zwangsläufigkeit und was für offene Möglichkeiten spricht.',
      source: example('Streitgespräch in einem Geschichtskurs', 2024),
      categories: ['Eher unvermeidlich', 'Eher vermeidbar'],
      segments: [
        { text: 'Zwei Systeme mit Weltanspruch konnten nicht dauerhaft friedlich nebeneinander bestehen.', category: 'Eher unvermeidlich' },
        { text: 'Mehr Gespräche über Sicherheit hätten das Misstrauen verringern können.', category: 'Eher vermeidbar' },
        { text: 'Über diese Frage diskutieren wir heute.' },
        { text: 'Der Machtzuwachs beider Staaten machte Rivalität fast sicher.', category: 'Eher unvermeidlich' },
        { text: 'Die Führungen hätten manche Krise anders entscheiden können.', category: 'Eher vermeidbar' },
      ],
      solution: 'Unvermeidlich: Weltanspruch, Machtzuwachs. Vermeidbar: Gespräche, andere Entscheidungen.',
      explanation: 'Beide Deutungen haben Argumente. Gute Urteile nennen, welche Gründe sie stärker gewichten.',
    }),
  ],
  [
    'ablauf',
    'Die Geschichte der beiden Mächte spannt sich vom Ersten Weltkrieg bis in die Gegenwart. Einzelne Zäsuren ordnen den Bogen.',
    sort(
      'Ordne chronologisch (ältestes zuerst).',
      [
        'Die USA treten in den Ersten Weltkrieg ein',
        'Gründung der Sowjetunion',
        'Sieg über NS-Deutschland',
        'Sputnik umkreist die Erde',
        'Zerfall der Sowjetunion',
      ],
      '1917, 1922, 1945, 1957, 1991.',
    ),
  ],
  [
    'bereiche',
    'Der Wettkampf der beiden Mächte erfasste viele Bereiche. Auch Wissenschaft und Sport wurden zu Bühnen.',
    match(
      'Ordne jedem Bereich ein Beispiel zu.',
      [
        ['Raumfahrt', 'Sputnik 1957 und Mondlandung 1969'],
        ['Rüstung', 'Interkontinentalraketen mit Atomsprengköpfen'],
        ['Wirtschaft', 'Marktwirtschaft gegen Planwirtschaft'],
        ['Kultur und Sport', 'Medaillenkampf bei Olympischen Spielen'],
      ],
      'Gemeinsame Währung beider Staaten',
      'Erfolge sollten die Überlegenheit des eigenen Systems zeigen. Der Wettbewerb kostete beide Seiten viel Geld.',
    ),
  ],
  [
    'ideologie-alltag',
    'Beide Staaten warben mit Versprechen für ihre Lebensweise. Versprechen und Wirklichkeit fielen nicht immer zusammen.',
    multi(
      'Welche Aussagen beschreiben Widersprüche zwischen Anspruch und Wirklichkeit? Wähle alle zutreffenden.',
      ['Die USA warben für Freiheit, doch viele Schwarze wurden benachteiligt', 'Die UdSSR versprach Befreiung, unterdrückte aber Andersdenkende'],
      ['Die USA veranstalteten im Jahr 1960 eine Präsidentschaftswahl', 'Die Sowjetunion schickte 1961 einen Menschen ins All'],
      'Ein Vergleich prüft beide Seiten am eigenen Anspruch. Trotzdem bleibt der Unterschied zwischen Demokratie und Diktatur wichtig.',
    ),
  ],
  [
    'demokratie-diktatur',
    'Ein fairer Vergleich nennt Fehler beider Seiten. Er verwischt aber nicht, wie die Staaten regiert wurden.',
    classify(
      'Demokratie oder Parteidiktatur? Ordne die Merkmale zu.',
      ['Demokratie (USA)', 'Parteidiktatur (UdSSR)'],
      [
        ['Regierungen können abgewählt werden', 0],
        ['Zeitungen dürfen die Regierung offen kritisieren', 0],
        ['Gerichte sind von der Regierung unabhängig', 0],
        ['Nur eine Partei hat die Macht', 1],
        ['Kritiker werden in Straflager gesperrt', 1],
        ['Die Zensur prüft Bücher und Zeitungen', 1],
      ],
      'Auch die Demokratie der USA hatte Mängel, etwa die Rassentrennung. Grundsätzlich konnten sie öffentlich kritisiert und verändert werden.',
    ),
  ],
  [
    'heute',
    'Seit 2014 verschlechterte sich das Verhältnis zwischen Russland und dem Westen deutlich. Manche sprechen von einem neuen Kalten Krieg.',
    mc(
      'Was spricht dagegen, die heutige Lage einfach mit dem Kalten Krieg gleichzusetzen?',
      'Ideologie, Bündnisse und Weltwirtschaft haben sich verändert',
      [
        'Nur die Namen sind neu, die beiden Blöcke sind unverändert',
        'Russland und der Westen streiten nur noch über Zölle',
        'Russland führt wieder das Bündnis des Warschauer Vertrags',
      ],
      'Vergleiche können helfen, Muster zu erkennen. Sie ersetzen aber nicht den Blick auf die neuen Bedingungen.',
    ),
  ],
])

// ---------------------------------------------------------------------------
// LB1: Kriegsallianz und Bruch (Ergänzung)
// ---------------------------------------------------------------------------
const ALLIANZ = topic('allianz', 'Anti-Hitler-Koalition', [
  [
    'charta-beleg',
    'Am 14. August 1941 veröffentlichten US-Präsident Roosevelt und der britische Premier Churchill gemeinsame Grundsätze. Die USA waren damals noch nicht im Krieg.',
    source({
      mode: 'evidence',
      question: 'Markiere die Stelle, die den Völkern die Wahl ihrer Regierung zusichert.',
      source: { ...original('Roosevelt und Churchill', 'Atlantik-Charta', 1941, '14. August 1941, deutsche Übersetzung, gekürzt'), kind: 'translation' },
      statement: 'Jedes Volk soll selbst bestimmen, wie es regiert wird.',
      segments: [
        { text: 'Sie wünschen keinerlei territoriale Veränderungen, die nicht im Einklang mit den in voller Freiheit ausgedrückten Wünschen der betroffenen Völker stehen.' },
        { text: 'Sie achten das Recht aller Völker, sich jene Regierungsform zu geben, unter der sie zu leben wünschen.', evidence: true },
        { text: 'Sie werden […] für einen freien Zutritt aller Staaten […] zum Welthandel und zu jenen Rohstoffen eintreten, die für deren wirtschaftliche Wohlfahrt vonnöten sind.' },
      ],
      solution: 'Sie achten das Recht aller Völker, sich jene Regierungsform zu geben, unter der sie zu leben wünschen.',
      explanation: 'Auch die Sowjetunion stimmte den Grundsätzen später zu. In Osteuropa wurde dieses Recht nach 1945 jedoch nicht verwirklicht.',
    }),
    'charta',
  ],
  [
    'charta-bruch',
    'Die Grundsätze der Atlantik-Charta wurden später von vielen Staaten anerkannt. Ihre Auslegung blieb umstritten.',
    mc(
      'Welcher Grundsatz wurde nach 1945 in Osteuropa besonders verletzt?',
      'Das Recht der Völker, ihre Regierungsform selbst zu wählen',
      [
        'Die freie Schifffahrt aller Völker auf den Weltmeeren',
        'Der Schutz der Arbeitenden durch gemeinsames Handeln',
        'Die Entwaffnung der Staaten, die andere angreifen',
      ],
      'In Polen und anderen Ländern setzte die Sowjetunion kommunistische Regierungen durch. Wahlen wurden beeinflusst oder verhindert.',
    ),
    'charta',
  ],
  [
    'jalta-bild',
    'Im Februar 1945 trafen sich die drei wichtigsten Staatsmänner der Alliierten im Badeort Jalta auf der Krim. Das Foto stammt von dieser Konferenz.',
    source({
      mode: 'image',
      question: 'Wer ist wer? Ordne jedem Punkt auf dem Foto die passende Beschreibung zu.',
      source: original('US-Armeefotografen', 'Konferenz von Jalta', 1945, 'Februar 1945, Nationalarchiv der USA'),
      image: {
        src: '/history/ge-k10p7-jalta.jpg',
        alt: 'Farbfoto: drei sitzende Männer in Mänteln und Uniform, dahinter stehende Offiziere und Berater.',
        attribution: 'US Army Signal Corps, 1945, gemeinfrei (Wikimedia Commons)',
        width: 960,
        height: 775,
      },
      points: [
        { x: 29, y: 60, meaning: 'Britischer Premierminister' },
        { x: 53, y: 63, meaning: 'Präsident der USA' },
        { x: 76, y: 57, meaning: 'Führer der Sowjetunion' },
      ],
      distractors: ['Staatschef Frankreichs'],
      solution: 'Links Churchill, Mitte Roosevelt, rechts Stalin',
      explanation: 'Roosevelt starb im April 1945. In Potsdam vertrat sein Nachfolger Truman die USA.',
    }),
    'jalta',
  ],
  [
    'fulton',
    'Am 5. März 1946 sprach der britische Oppositionsführer Churchill im US-amerikanischen Fulton. Präsident Truman begleitete ihn.',
    quote(
      'Was meint Churchill mit dem Bild?',
      '„From Stettin in the Baltic to Trieste in the Adriatic, an iron curtain has descended across the Continent.“',
      'Winston Churchill, Fulton, 5. März 1946',
      'Europa ist in einen abgeschotteten Ostteil und den Westen geteilt',
      [
        'Europa soll eine Mauer aus Eisen um alle Staaten bauen',
        'Die Ostsee und die Adria sollen für Schiffe gesperrt werden',
        'Die Kriegsallianz besteht ohne jede Veränderung fort',
      ],
      'Churchill kritisierte den sowjetischen Einfluss hinter dieser Linie. Stalin wies die Rede scharf zurück.',
    ),
    'fulton',
  ],
  [
    'vorhang-karte',
    'Churchill zählte in seiner Rede Städte auf, die hinter der gedachten Linie lagen. Darunter waren Hauptstädte mehrerer Staaten.',
    map({
      mode: 'select',
      map: 'europa',
      question: 'Welche dieser Hauptstädte lagen nach Churchill 1946 hinter dem „Eisernen Vorhang“? Wähle vier.',
      places: ['warschau', 'berlin', 'prag', { id: 'budapest', name: 'Budapest', lon: 19.04, lat: 47.5 }, 'paris', 'london', 'rom', 'madrid'],
      targets: ['warschau', 'berlin', 'prag', 'budapest'],
      names: true,
      solution: 'Warschau, Berlin, Prag, Budapest',
      explanation: 'Churchill nannte auch Wien, Belgrad, Bukarest und Sofia. Österreich wurde später neutral, Jugoslawien ging eigene Wege.',
    }),
    'fulton',
  ],
  [
    'weg',
    'Die Allianz entstand erst, als Deutschland weitere Länder angriff. Der Krieg verband die Gegner für einige Jahre.',
    timeline({
      mode: 'place',
      question: 'Lege die vier Ereignisse auf den Zeitstrahl.',
      axis: { unit: 'date', min: '1941-01-01', max: '1945-12-01', step: 'month' },
      events: [
        { label: 'Angriff auf die Sowjetunion', date: '1941-06-01', tolerance: 1 },
        { label: 'Kapitulation bei Stalingrad', date: '1943-02-01', tolerance: 2 },
        { label: 'Landung in der Normandie', date: '1944-06-01', tolerance: 2 },
        { label: 'Konferenz von Jalta', date: '1945-02-01', tolerance: 2 },
      ],
      solution: 'Juni 1941 Angriff, Februar 1943 Stalingrad, Juni 1944 Normandie, Februar 1945 Jalta',
      explanation: 'Die Sowjetunion trug lange die Hauptlast des Landkriegs gegen Deutschland. Sie forderte deshalb früh eine zweite Front im Westen.',
    }),
  ],
  [
    'interessen',
    'Im Bündnis gegen Hitler hatten die Partner gemeinsame und gegensätzliche Interessen. Beides gehört zum Gesamtbild.',
    classify(
      'Gemeinsames Ziel oder Streitpunkt? Ordne zu.',
      ['Gemeinsames Ziel', 'Streitpunkt'],
      [
        ['Niederlage Deutschlands', 0],
        ['Gründung der Vereinten Nationen', 0],
        ['Ahndung von Kriegsverbrechen', 0],
        ['Regierung und Grenzen Polens', 1],
        ['Zeitpunkt einer zweiten Front', 1],
        ['Höhe der Reparationen', 1],
      ],
      'Solange der gemeinsame Gegner kämpfte, wurden Konflikte oft zurückgestellt. Danach traten sie offen hervor.',
    ),
  ],
  [
    'ursachen',
    'Aus dem gemeinsamen Sieg wurde in wenigen Jahren ein offener Konflikt. Mehrere Schritte trugen dazu bei.',
    cause(
      'Verbinde jede Ursache mit ihrer Folge.',
      [
        ['Die zweite Front kommt spät', 'Stalin misstraut den Westmächten'],
        ['Die UdSSR setzt Regierungen in Osteuropa ein', 'Im Westen wächst die Sorge'],
        ['Die USA testen die Atombombe 1945', 'Die UdSSR treibt ihr eigenes Programm voran'],
        ['Die Westzonen werden wirtschaftlich vereint', 'Moskau sieht die Potsdamer Regeln verletzt'],
      ],
      'Beide Seiten deuteten das Verhalten der anderen als Bedrohung. Verantwortung lässt sich nicht nur einer Seite zuschreiben.',
    ),
  ],
  [
    'leihpacht',
    'Schon vor dem Kriegseintritt halfen die USA ihren Partnern mit Waffen und Gütern. Ein Gesetz vom 11. März 1941 machte das möglich.',
    write(
      'Wie hieß dieses Gesetz, mit dem die USA Kriegsmaterial liehen oder verpachteten?',
      ['Leih- und Pachtgesetz', 'Leih und Pachtgesetz', 'Lend-Lease', 'Lend-Lease-Gesetz', 'Lend Lease Act', 'Leih-Pacht-Gesetz'],
      'Ab 1941 erhielt auch die Sowjetunion Lieferungen. Sie halfen ihr im Kampf gegen Deutschland.',
    ),
    'leihpacht',
  ],
  [
    'konferenzen',
    'Die Alliierten berieten auf mehreren Konferenzen über den Krieg und die Zeit danach. Jede hatte eigene Schwerpunkte.',
    match(
      'Ordne jeder Konferenz ein Ergebnis zu.',
      [
        ['Teheran 1943', 'Zusage einer Landung in Frankreich'],
        ['Jalta 1945', 'Erklärung über das befreite Europa'],
        ['San Francisco 1945', 'Charta der Vereinten Nationen'],
        ['Potsdam 1945', 'Beschlüsse zur Behandlung Deutschlands'],
      ],
      'Gründung des Warschauer Vertrags',
      'Zwischen den Konferenzen veränderte sich die militärische Lage. Das veränderte auch die Verhandlungsmacht.',
    ),
  ],
  [
    'klammer',
    'Demokratien und eine kommunistische Diktatur kämpften gemeinsam. Ihre Gesellschaftsordnungen unterschieden sich grundlegend.',
    mc(
      'Was hielt die ungleichen Partner vor allem zusammen?',
      'Der gemeinsame Krieg gegen Deutschland und seine Verbündeten',
      [
        'Eine gemeinsame Verfassung und eine gemeinsame Währung',
        'Die gleiche Vorstellung von Wirtschaft und Freiheit',
        'Ein dauerhaftes Bündnis aus der Zeit vor 1914',
      ],
      'Mit dem Sieg fiel diese Klammer weg. Die Gegensätze bestimmten dann die Politik.',
    ),
  ],
  [
    'zweite-front',
    'Die sowjetische Führung drängte seit 1942 auf eine zweite Front im Westen. Die Landung in der Normandie folgte erst 1944.',
    source({
      mode: 'text',
      question: 'Zwei erfundene Stimmen: Markiere die sowjetische und die westliche Begründung.',
      source: example('Gespräch zweier Beobachter', 1943),
      categories: ['Sowjetische Sicht', 'Westliche Sicht'],
      segments: [
        { text: 'Unsere Soldaten sterben, während im Westen gewartet wird.', category: 'Sowjetische Sicht' },
        { text: 'Eine Landung ohne genug Schiffe und Truppen würde scheitern.', category: 'Westliche Sicht' },
        { text: 'Wir schreiben das Jahr 1943.' },
        { text: 'Wollt ihr uns allein gegen den Feind lassen?', category: 'Sowjetische Sicht' },
        { text: 'Wir kämpfen bereits in Nordafrika und in der Luft.', category: 'Westliche Sicht' },
      ],
      solution: 'Sowjetisch: Verluste, Alleinsein. Westlich: Vorbereitung, andere Fronten.',
      explanation: 'Beide Argumente hatten Gewicht. Aus der Verzögerung entstand Misstrauen.',
    }),
  ],
  [
    'ablauf',
    'Der Bruch vollzog sich schrittweise. Zwischen Sieg und offenem Konflikt lagen rund zwei Jahre.',
    sort(
      'Ordne chronologisch (ältestes zuerst).',
      [
        'Ende des Krieges in Europa',
        'Potsdamer Konferenz',
        'Churchills Rede in Fulton',
        'Truman-Doktrin',
        'Gründung des Kominform',
      ],
      'Mai 1945, Juli 1945, März 1946, März 1947, September 1947.',
    ),
  ],
  [
    'deutungen',
    'Über die Verantwortung für den Kalten Krieg gibt es verschiedene Forschungsmeinungen. Sie betonen jeweils andere Ursachen.',
    match(
      'Ordne jeder Deutung ihre Kernaussage zu.',
      [
        ['Traditionelle Deutung', 'Die sowjetische Ausdehnung ist Hauptursache'],
        ['Revisionistische Deutung', 'Wirtschaftliche Interessen der USA treiben an'],
        ['Deutung der Wechselwirkung', 'Beide Seiten schaukeln das Misstrauen hoch'],
      ],
      'Der Konflikt fand nie statt',
      'Die Deutungen entstanden in verschiedenen Zeiten und mit verschiedenen Quellen. Heute fragen viele nach Wechselwirkungen.',
    ),
  ],
  [
    'jalta-ergebnisse',
    'In Jalta berieten Roosevelt, Churchill und Stalin im Februar 1945 über das Kriegsende. Vieles wurde allgemein formuliert und später verschieden ausgelegt.',
    multi(
      'Was vereinbarten die drei Mächte in Jalta? Wähle alle zutreffenden Punkte.',
      ['Deutschland in Besatzungszonen aufteilen', 'Die Vereinten Nationen gründen', 'Freie Wahlen im befreiten Europa zusagen'],
      ['Ein Militärbündnis gegen die Sowjetunion bilden', 'Deutschland sofort zu einem neutralen Staat machen'],
      'Auch Frankreich sollte eine Zone erhalten. Die Zusage freier Wahlen wurde in Osteuropa nicht eingehalten.',
    ),
    'jalta',
  ],
])

// ---------------------------------------------------------------------------
// LB3 Überblick: Wandel und Einigung in Europa
// ---------------------------------------------------------------------------
const WANDEL = topic('wandel', 'Europäische Union', [
  [
    'weg',
    'Seit dem Ende der 1980er Jahre veränderte sich Europa grundlegend. Aus zwei Blöcken wurde schrittweise ein gemeinsamer Raum der Zusammenarbeit.',
    timeline({
      mode: 'place',
      question: 'Lege die vier Schritte auf den Zeitstrahl.',
      axis: { min: 1985, max: 2010, step: 1, tickStep: 5 },
      events: [
        { label: 'Fall der Berliner Mauer', year: 1989, tolerance: 0 },
        { label: 'Maastricht wird unterzeichnet', year: 1992, tolerance: 0 },
        { label: 'Kopenhagener Kriterien', year: 1993, tolerance: 0 },
        { label: 'Große Osterweiterung', year: 2004, tolerance: 1 },
      ],
      solution: '1989 Mauerfall, 1992 Maastricht, 1993 Kopenhagen, 2004 Osterweiterung',
      explanation: 'Die Staaten Ostmitteleuropas bereiteten sich Jahre auf den Beitritt vor. 2004 wurden zehn Länder Mitglieder.',
    }),
    'weg-1989',
  ],
  [
    'karte-ost',
    'Mehrere Staaten des früheren Ostblocks gehören heute zur EU. 1956 standen sie noch unter sowjetischem Einfluss.',
    map({
      mode: 'select',
      map: 'europa-1956',
      question: 'Welche dieser Staaten gehörten 1956 zum Warschauer Vertrag, und ihr Gebiet liegt heute in der EU? Wähle fünf.',
      regions: ['polen', 'ungarn', 'tschechoslowakei', 'rumaenien', 'bulgarien', 'frankreich', 'italien', 'spanien', 'schweiz', 'norwegen', 'belgien', 'tuerkei'],
      targets: ['polen', 'ungarn', 'tschechoslowakei', 'rumaenien', 'bulgarien'],
      names: true,
      solution: 'Polen, Ungarn, Tschechoslowakei (heute Tschechien und Slowakei), Rumänien, Bulgarien',
      explanation: 'Die Tschechoslowakei teilte sich 1993 in Tschechien und die Slowakei. Beide traten 2004 der EU bei.',
    }),
  ],
  [
    'kopenhagen',
    '1993 legte der Europäische Rat in Kopenhagen Bedingungen für neue Mitglieder fest. Sie bereiteten die Osterweiterung vor.',
    source({
      mode: 'text',
      question: 'Politische oder wirtschaftliche Bedingung? Markiere.',
      source: original('Europäischer Rat', 'Kopenhagener Kriterien', 1993, '22. Juni 1993, deutsche Fassung, gekürzt'),
      categories: ['Politisch', 'Wirtschaftlich'],
      segments: [
        { text: 'Als Voraussetzung für die Mitgliedschaft muss der Beitrittskandidat' },
        { text: 'eine institutionelle Stabilität als Garantie für demokratische und rechtsstaatliche Ordnung,', category: 'Politisch' },
        { text: 'für die Wahrung der Menschenrechte sowie die Achtung und den Schutz von Minderheiten verwirklicht haben;', category: 'Politisch' },
        { text: 'sie erfordert ferner eine funktionsfähige Marktwirtschaft', category: 'Wirtschaftlich' },
        { text: 'sowie die Fähigkeit, dem Wettbewerbsdruck und den Marktkräften innerhalb der Union standzuhalten.', category: 'Wirtschaftlich' },
      ],
      solution: 'Politisch: stabile Demokratie, Menschenrechte. Wirtschaftlich: Marktwirtschaft, Wettbewerb.',
      explanation: 'Dazu kam, das gemeinsame EU-Recht zu übernehmen. Die Kriterien sollten sicherstellen, dass neue Mitglieder die Werte teilen.',
    }),
    'kopenhagen',
  ],
  [
    'zusammenhang',
    'Die Spaltung Europas und seine Einigung hängen zusammen. Die Umbrüche von 1989 veränderten beides.',
    cause(
      'Verbinde jede Ursache mit ihrer Folge.',
      [
        ['Der Eiserne Vorhang öffnet sich', 'Menschen können frei reisen'],
        ['Neue Demokratien suchen Sicherheit', 'Sie streben in EU und NATO'],
        ['Deutschland wird 1990 wiedervereinigt', 'Die Einbindung in Europa wird wichtiger'],
        ['Die Planwirtschaft wird umgestellt', 'Viele verlieren zunächst ihren Arbeitsplatz'],
      ],
      'Freiheit brachte Chancen und zugleich Unsicherheit. Beides gehört zur Bilanz.',
    ),
  ],
  [
    'bilanz',
    'Über die Erweiterung der EU wird unterschiedlich geurteilt. Man sollte Vorteile und Belastungen getrennt prüfen.',
    classify(
      'Chance oder Herausforderung? Ordne zu.',
      ['Chance', 'Herausforderung'],
      [
        ['Mehr Möglichkeiten zum Studieren und Arbeiten', 0],
        ['Ein größerer Markt für Unternehmen', 0],
        ['Grenzen verlieren trennende Wirkung', 0],
        ['Große Unterschiede beim Einkommen', 1],
        ['Abwanderung junger Fachkräfte', 1],
        ['Einigung unter vielen Staaten dauert länger', 1],
      ],
      'Was eine Chance ist, kann für andere eine Belastung sein. Ein Urteil sollte Betroffene und Zeiträume beachten.',
    ),
  ],
  [
    'schengen',
    'An vielen Grenzen innerhalb Europas gibt es heute meist keine Passkontrollen mehr. Grundlage ist ein Abkommen aus den 1980er Jahren.',
    write(
      'Wie heißt das Abkommen, das an den Binnengrenzen die Personenkontrollen abschaffte (benannt nach einem Ort in Luxemburg)?',
      ['Schengen', 'Schengener Abkommen', 'Schengen-Abkommen', 'Schengener Übereinkommen'],
      'Auch Nichtmitglieder wie Norwegen und die Schweiz gehören zum Schengen-Raum. In Krisen wurden zeitweise wieder Kontrollen eingeführt.',
    ),
    'schengen',
  ],
  [
    'lebenswelt',
    'Europäische Einigung zeigt sich im Alltag. Manche Vorteile fallen erst auf, wenn sie fehlen.',
    match(
      'Ordne jeder Situation den passenden Bereich der EU zu.',
      [
        ['Austauschsemester im Ausland', 'Bildungsprogramm Erasmus+'],
        ['Zahlen in Paris wie in Dresden', 'Gemeinsame Währung Euro'],
        ['Fahrt nach Polen ohne Passkontrolle', 'Schengen-Raum'],
        ['Waren aus Italien ohne Zoll', 'Binnenmarkt'],
      ],
      'Europäischer Gerichtshof für Menschenrechte',
      'Nicht jeder EU-Staat nutzt den Euro oder ist im Schengen-Raum. Die Bereiche sind unterschiedlich weit verbreitet.',
    ),
    'schengen',
  ],
  [
    'stimmen',
    'Menschen in Europa sehen die EU unterschiedlich. Ihre Urteile beruhen oft auf eigenen Erfahrungen.',
    source({
      mode: 'text',
      question: 'Zustimmung oder Kritik? Markiere die erfundenen Aussagen.',
      source: example('Umfrage in einer Schülerzeitung', 2026),
      categories: ['Zustimmung', 'Kritik'],
      segments: [
        { text: 'Ich kann in Lissabon studieren, das ist großartig.', category: 'Zustimmung' },
        { text: 'Die Entscheidungen in Brüssel sind mir zu weit weg.', category: 'Kritik' },
        { text: 'Ich wohne in einer Stadt an der Elbe.' },
        { text: 'Gemeinsam haben wir in der Welt mehr Gewicht.', category: 'Zustimmung' },
        { text: 'Die vielen Vorschriften belasten kleine Betriebe.', category: 'Kritik' },
      ],
      solution: 'Zustimmung: Studium, Gewicht. Kritik: Entfernung, Vorschriften.',
      explanation: 'Beide Haltungen kommen in der Debatte vor. In einer Demokratie darf und soll man darüber streiten.',
    }),
  ],
  [
    'nobel',
    '2012 wurde die Europäische Union international ausgezeichnet. Das Komitee würdigte ihre Arbeit über Jahrzehnte.',
    mc(
      'Wofür erhielt die EU 2012 den Friedensnobelpreis vor allem?',
      'Für jahrzehntelangen Beitrag zu Frieden und Aussöhnung',
      [
        'Für den militärischen Sieg über die Sowjetunion',
        'Für die Gründung der Vereinten Nationen',
        'Für den Verzicht aller Mitglieder auf jede Armee',
      ],
      'Kritiker verwiesen auf Krisen und Probleme. Die Auszeichnung bezog sich auf die langfristige Friedenswirkung.',
    ),
  ],
  [
    'probleme',
    'Die EU steht vor aktuellen Aufgaben. Sie betreffen Politik, Wirtschaft und Zusammenleben.',
    multi(
      'Welche Ereignisse stellten die EU seit 2010 auf die Probe? Wähle alle zutreffenden.',
      ['Schuldenkrise in Euroländern', 'Austritt Großbritanniens', 'Russlands Großangriff auf die Ukraine'],
      ['Auflösung des gesamten Euroraums', 'Austritt Frankreichs aus der Union'],
      'Krisen zeigen, wo Mitgliedstaaten gemeinsam handeln und wo sie sich uneinig sind.',
    ),
  ],
  [
    'ablauf',
    'Von der Wende in Osteuropa bis zur erweiterten Union vergingen rund eineinhalb Jahrzehnte. Danach gab es weitere Beitritte, aber auch einen Austritt.',
    sort(
      'Ordne chronologisch (ältestes zuerst).',
      [
        'Runder Tisch in Polen',
        'Zerfall der Sowjetunion',
        'Euro-Bargeld in den Geldbörsen',
        'Beitritt Kroatiens zur EU',
        'Austritt Großbritanniens',
      ],
      '1989, 1991, 2002, 2013, 2020.',
    ),
  ],
  [
    'werte-pruefen',
    'Werte wie Freiheit und Rechtsstaat gelten in der EU als verbindlich. Ihre Einhaltung wird immer wieder diskutiert.',
    mc(
      'Was kann die EU tun, wenn ein Mitgliedstaat schwer und dauerhaft gegen ihre Werte verstößt?',
      'Ein Verfahren einleiten, das Rechte des Staates einschränken kann',
      [
        'Den Staat sofort militärisch besetzen und neu regieren',
        'Die Regierung durch die Kommission ersetzen lassen',
        'Die Grenzen des Staates ohne Verfahren neu ziehen',
      ],
      'Der Vertrag sieht dafür ein Verfahren nach Artikel 7 vor. Es kann bis zum Entzug von Stimmrechten führen.',
    ),
  ],
  [
    'sicherheit',
    'Nach 1989 veränderte sich auch die Sicherheitsordnung. Manche früheren Gegner wurden Verbündete.',
    classify(
      'Gehört die Aussage zur Zeit der Spaltung oder zur Zeit danach? Ordne zu.',
      ['Geteiltes Europa', 'Nach 1989'],
      [
        ['Der Warschauer Vertrag steht der NATO gegenüber', 0],
        ['Grenzen zwischen Ost und West sind stark bewacht', 0],
        ['Sowjetische Panzer beenden Reformen in Prag', 0],
        ['Polen ist Mitglied der NATO', 1],
        ['Tschechien und die Slowakei sind zwei Staaten', 1],
        ['Die baltischen Staaten sind unabhängig', 1],
      ],
      'Die Wende brachte neue Bündnisse und neue Staaten. Spannungen blieben dennoch möglich.',
    ),
  ],
  [
    'motto',
    'Die EU hat ein eigenes Motto. Es fasst zusammen, wie Einigkeit und Verschiedenheit verbunden werden sollen.',
    write(
      'Ergänze das Motto der EU: „In Vielfalt …“',
      ['geeint', 'In Vielfalt geeint', 'vereint', 'In Vielfalt vereint'],
      'Das Motto lautet „In Vielfalt geeint“. Sprachen und Kulturen der Staaten sollen erhalten bleiben.',
    ),
    'motto',
  ],
  [
    'ueberwindung',
    'Die westeuropäische Einigung begann lange vor 1989. Erst nach dem Ende der Blöcke konnte sie sich nach Osten öffnen.',
    mc(
      'Warum gehört die EU-Osterweiterung zur Überwindung der Spaltung Europas?',
      'Frühere Ostblockstaaten wurden gleichberechtigte Mitglieder',
      [
        'Alle Staaten Europas wurden dabei zu einem einzigen Land',
        'Die westlichen Staaten übernahmen die Planwirtschaft',
        'Die EU übernahm die Aufgaben des Warschauer Vertrags',
      ],
      'Mit dem Beitritt erhielten die Staaten Sitz und Stimme in den Organen. Die Unterschiede beim Wohlstand verschwanden dadurch nicht sofort.',
    ),
  ],
])

export const GESCHICHTE_K10_P7_GENERATORS: Record<string, Topic['generate']> = {
  'ge-k10-lb1-feindbilder': FEINDBILDER,
  'ge-k10-lb1-potsdam': POTSDAM,
  'ge-k10-lb1-blockbildung': BLOCKBILDUNG,
  'ge-k10-lb1-stellvertreter': STELLVERTRETER,
  'ge-k10-lb1-kaltkrieg-phasen__neu': PHASEN,
  'ge-k10-lb3-europarat-einigung': EUROPA,
  'ge-k10-lb1-usa-udssr__neu': UEBERBLICK,
  'ge-k10-lb1-allianz-bruch__neu': ALLIANZ,
  'ge-k10-lb3-wandel-europa__neu': WANDEL,
}
