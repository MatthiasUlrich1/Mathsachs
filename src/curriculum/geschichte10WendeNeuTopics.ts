/**
 * Geschichte Klasse 10, LB3 „Politische Wandlungsprozesse in Europa“ und Wahlbereiche (Paket K10 P9):
 * Neu-Kopien zu den Themen mit eigener Bank und Füllung der leeren Themen. Die Originale bleiben unverändert.
 * Belege: docs/lehrplan-mapping/geschichte-belege-p9.md.
 */
import type { Rng } from '../lib/rng'
import { bioFw, classifySlotsTask, matchTermsTask, shuffleChoices, sortChronologyTask } from './biologieHelpers'
import { constitutionTask, type ConstitutionTaskInput } from './constitutionTaskHelpers'
import { historyMapTask, type HistoryMapTaskInput } from './historyMapTaskHelpers'
import { sourceAnalysisTask, type SourceAnalysisTaskInput } from './sourceAnalysisTaskHelpers'
import {
  causeEffectTask,
  choicePickTask,
  multiSelectTask,
  barChartTask,
  pieChartTask,
  sourceQuoteTask,
  textTask,
} from './taskHelpers'
import { timelineTask, type TimelineTaskInput } from './timelineTaskHelpers'
import type { Task, Topic } from './types'

/** Passender Artikel, wo der des Themas die Aussage nicht trägt. */
const SEITEN: Record<string, string> = {
  'glasnost:hager': 'Kurt Hager',
  'revolution:foto-alexanderplatz': 'Alexanderplatz-Demonstration',
  'einigung:foto-reiseformulare': 'Günter Schabowski',
  'alltag-ddr:foto-leipzig-versorgung': 'Delikatladen',
  '50er:junge-gemeinde': 'Junge Gemeinde (evangelisch)',
  '50er:ho': 'Handelsorganisation',
  '50er:wirtschaftswunder': 'Wirtschaftswunder',
  'opposition:luxemburg': 'Liebknecht-Luxemburg-Demonstration',
  'opposition:ausreise': 'Ausreiseantrag',
  'opposition:mfs-rollen': 'Ministerium für Staatssicherheit',
  'erinnerung:karte': 'Geschlossener Jugendwerkhof Torgau',
  'alltag-ddr:westfernsehen': 'Tal der Ahnungslosen',
  'glasnost:sputnik': 'Sputnik (Zeitschrift)',
  'glasnost:tschernobyl': 'Nuklearkatastrophe von Tschernobyl',
  'glasnost:putsch': 'Augustputsch in Moskau',
  'glasnost:doktrin': 'Sinatra-Doktrin',
  'europa89:ksze': 'Konferenz über Sicherheit und Zusammenarbeit in Europa',
  'europa89:sejm': 'Runder Tisch (Polen)',
  'europa89:kompromiss': 'Runder Tisch (Polen)',
  'europa89:ungarn': 'Paneuropäisches Picknick',
  'europa89:samt': 'Samtene Revolution',
  'europa89:balten': 'Baltischer Weg',
  'europa89:gewalt': 'Rumänische Revolution 1989',
  'einigung:vk-wahl': 'Volkskammerwahl 1990',
  'einigung:wahl-deutung': 'Volkskammerwahl 1990',
  'einigung:zpv-grenzen': 'Zwei-plus-Vier-Vertrag',
  'einigung:souveraenitaet': 'Zwei-plus-Vier-Vertrag',
  'einigung:unterzeichner': 'Zwei-plus-Vier-Vertrag',
  'einigung:ev-text': 'Einigungsvertrag',
  'einigung:waehrung': 'Währungs-, Wirtschafts- und Sozialunion',
  'einigung:zehn-punkte': 'Zehn-Punkte-Programm',
  'transformation:kopenhagen': 'Kopenhagener Kriterien',
  'transformation:jugoslawien': 'Jugoslawienkriege',
  'transformation:etappen': 'EU-Erweiterung 2004',
  'transformation:staaten': 'Gemeinschaft Unabhängiger Staaten',
  '50er:ns-aufarbeitung': 'Ulmer Einsatzgruppen-Prozess',
  '50er:gleichberechtigung': 'Gleichberechtigungsgesetz',
  '50er:gastarbeit': 'Anwerbepolitik der Bundesrepublik Deutschland',
  '50er:stalinstadt': 'Eisenhüttenstadt',
  '50er:konsum-ost': 'Lebensmittelkarte',
  '70er:anwerbestopp': 'Anwerbepolitik der Bundesrepublik Deutschland',
  '70er:eherecht': 'Erstes Gesetz zur Reform des Ehe- und Familienrechts',
  '70er:raf': 'Deutscher Herbst',
  '70er:hauptaufgabe': 'Einheit von Wirtschafts- und Sozialpolitik',
  '70er:wohnungsbau': 'Wohnungsbauprogramm (DDR)',
  '70er:intershop': 'Intershop',
  '70er:nischen': 'Günter Gaus',
  '70er:jugendgesetz': 'Jugendgesetz der DDR',
  'revolution:orte': 'Friedliche Revolution in Plauen',
  'revolution:wahlfaelschung': 'Kommunalwahlen in der DDR 1989',
  'revolution:neues-forum-text': 'Neues Forum',
  'revolution:gewaltfrei': 'Montagsdemonstrationen 1989/1990 in der DDR',
  'revolution:runder-tisch': 'Zentraler Runder Tisch',
  'revolution:mauer-nacht': 'Günter Schabowski',
  'revolution:gruppe20': 'Gruppe der 20 (Dresden)',
  'alltag-ddr:trabant': 'Trabant (Pkw)',
  'alltag-ddr:eingaben': 'Gesetz über die Bearbeitung der Eingaben der Bürger',
  'alltag-ddr:schule': 'Polytechnischer Unterricht',
  'opposition:juni53': 'Aufstand vom 17. Juni 1953',
  'opposition:biermann': 'Wolf Biermann',
  'opposition:biermann-folgen': 'Wolf Biermann',
  'opposition:schwerter': 'Schwerter zu Pflugscharen',
  'opposition:zersetzung': 'Zersetzung (Ministerium für Staatssicherheit)',
  'erinnerung:akten': 'Stasi-Unterlagen-Gesetz',
  'erinnerung:akten-zweck': 'Stasi-Unterlagen-Gesetz',
  'erinnerung:eastside': 'East Side Gallery',
  'erinnerung:ostalgie': 'Ostalgie',
  'erinnerung:zeitebenen': 'Das Leben der Anderen',
}

type Build = (rng: Rng) => Task
/** [Schlüssel, Fachwissen (verrät die Lösung nicht), Aufgabe, gemeinsame Fakt-ID(s)] */
type Item = [key: string, wissen: string, build: Build, fact?: string | string[]]

const fw = (text: string, page: string) =>
  bioFw(text, `Wikipedia: ${page}`, `https://de.wikipedia.org/wiki/${encodeURIComponent(page.replace(/ /g, '_'))}`)

function topic(name: string, page: string, items: Item[]): Topic['generate'] {
  return (rng) => {
    const [key, wissen, build, fact] = items[Math.floor(rng() * items.length)]!
    const dedupeKey = `ge:k10p9:${name}:${key}`
    const facts = fact ? [fact].flat().map((f) => `ge:k10p9:fakt:${f}`) : []
    return { ...build(rng), dedupeKey, contentIds: [dedupeKey, ...facts], fachwissen: fw(wissen, SEITEN[`${name}:${key}`] ?? page) }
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
const pie = (input: Parameters<typeof pieChartTask>[0]): Build => () => pieChartTask(input)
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
// Glasnost und Perestroika (Sowjetunion 1985–1991)
// ---------------------------------------------------------------------------
const GLASNOST = topic('glasnost', 'Perestroika', [
  [
    'begriffe',
    'Als Michail Gorbatschow 1985 die Führung der Sowjetunion übernahm, prägten bald neue Schlagworte die Politik. Sie bezeichneten unterschiedliche Seiten eines Reformkurses.',
    match(
      'Ordne jedem Schlagwort seine Bedeutung zu.',
      [
        ['Perestroika', 'Umbau von Wirtschaft, Staat und Gesellschaft'],
        ['Glasnost', 'Offenheit: Probleme werden öffentlich benannt'],
        ['Neues Denken', 'Außenpolitik mit Abrüstung und Verständigung'],
        ['Sinatra-Doktrin', 'Jeder Verbündete geht seinen eigenen Weg'],
      ],
      'Sowjetische Truppen sichern jede SED-Regierung',
      'Perestroika heißt Umgestaltung, Glasnost Offenheit. Mit dem „neuen Denken“ suchte Moskau Entspannung; spöttisch nannte ein Sprecher die Freigabe der Verbündeten „Sinatra-Doktrin“ nach dem Lied „My Way“.',
    ),
    ['begriff-glasnost', 'sinatra'],
  ],
  [
    'krise',
    'Mitte der 1980er Jahre stand die Sowjetunion vor großen Schwierigkeiten. Die neue Führung wollte den Sozialismus damit retten, nicht abschaffen.',
    cause(
      'Verbinde jedes Problem mit seiner Folge.',
      [
        ['Zentrale Planung reagiert schlecht auf Bedarf', 'Waren fehlen, Betriebe arbeiten wenig wirksam'],
        ['Das Wettrüsten mit den USA kostet sehr viel', 'Geld fehlt für Konsum und Modernisierung'],
        ['Der Krieg in Afghanistan zieht sich hin', 'Verluste schaden dem Ansehen der Führung'],
        ['Zensur verdeckt Fehler und Missstände', 'Die Führung erfährt zu wenig über die Lage'],
      ],
      'Wirtschaftsschwäche, Rüstungslast, Krieg und fehlende Offenheit verstärkten sich gegenseitig. Deshalb hielt Gorbatschow Reformen für nötig.',
    ),
    'krise',
  ],
  [
    'massnahmen',
    'Die Reformen betrafen zwei Bereiche, die zusammenwirken sollten. Manche Schritte änderten die Regeln der Wirtschaft, andere das öffentliche Reden.',
    classify(
      'Eher Glasnost oder eher Perestroika? Ordne zu.',
      ['Glasnost (Offenheit)', 'Perestroika (Umbau)'],
      [
        ['Zeitungen berichten über Missstände', 0],
        ['Betriebe entscheiden mehr selbst', 1],
        ['Verbrechen der Stalinzeit werden besprochen', 0],
        ['Kleine private Betriebe werden erlaubt', 1],
        ['Verschwiegene Geheimabsprachen werden zugegeben', 0],
        ['Gemeinsame Unternehmen mit westlichen Firmen werden erlaubt', 1],
      ],
      'Glasnost öffnete die öffentliche Debatte, auch über die eigene Geschichte. Perestroika veränderte Wirtschaft und politische Ordnung.',
    ),
    'begriff-glasnost',
  ],
  [
    'etappen',
    'Von der Wahl Gorbatschows bis zum Ende der Sowjetunion vergingen weniger als sieben Jahre. In dieser Zeit folgten Ereignisse dicht aufeinander.',
    timeline({
      mode: 'place',
      question: 'Lege die Ereignisse aus der Zeit Gorbatschows auf den Zeitstrahl.',
      axis: { unit: 'date', min: '1984-07-01', max: '1992-06-30', step: 'month' },
      events: [
        { label: 'Gorbatschow wird Parteichef', date: '1985-03-01', tolerance: 4 },
        { label: 'Reaktorunglück in Tschernobyl', date: '1986-04-01', tolerance: 4 },
        { label: 'Erste freiere Parlamentswahl', date: '1989-03-01', tolerance: 6 },
        { label: 'Putschversuch in Moskau', date: '1991-08-01', tolerance: 4 },
      ],
      solution: 'März 1985, April 1986, März 1989, August 1991',
      explanation: 'Gorbatschow kam im März 1985 ins Amt. 1986 explodierte der Reaktor, 1989 gab es Wahlen mit Auswahl, 1991 versuchten Gegner der Reformen die Macht zu ergreifen.',
    }),
    'etappen',
  ],
  [
    'hager',
    'In Moskau begann ein Umbau, über den auch in der DDR viel gesprochen wurde. Das Politbüromitglied Kurt Hager beantwortete 1987 Fragen der Illustrierten „Stern“, das „Neue Deutschland“ druckte die Antworten nach.',
    quote(
      'SED-Politiker Kurt Hager wurde 1987 nach den Reformen in der Sowjetunion gefragt. Was drückt sein Vergleich aus?',
      '„Würden Sie, nebenbei gesagt, wenn Ihr Nachbar seine Wohnung neu tapeziert, sich verpflichtet fühlen, Ihre Wohnung ebenfalls neu zu tapezieren?“',
      'Kurt Hager, Interview mit dem „Stern“, April 1987',
      'Die DDR will die Reformen der Sowjetunion nicht übernehmen',
      [
        'Die DDR will ihre Wohnungen nach sowjetischem Vorbild erneuern',
        'Die DDR bittet die Sowjetunion um Hilfe beim eigenen Umbau',
        'Die DDR hält die Reformen Gorbatschows für längst abgeschlossen',
      ],
      'Lange galt die Sowjetunion der SED als Vorbild. Nun wies die Führung das Nachahmen zurück, was viele Menschen in der DDR verärgerte.',
    ),
    'hager',
  ],
  [
    'stimmen',
    'In der DDR hofften manche auf Veränderungen nach sowjetischem Muster. Andere fürchteten, damit gerate die Ordnung ins Wanken.',
    source({
      mode: 'text',
      question: 'Zwei Haltungen in einer Betriebspause 1987: Markiere, was Hoffnung auf Reformen und was Ablehnung ausdrückt.',
      source: example('Gespräch in einer Kantine', 1987),
      categories: ['Hoffnung', 'Ablehnung'],
      segments: [
        { text: 'Wenn in Moskau offen geredet wird, geht das hier auch bald.', category: 'Hoffnung' },
        { text: 'Das Mittagessen war heute wieder spät dran.' },
        { text: 'Solche Experimente gefährden alles, was wir aufgebaut haben.', category: 'Ablehnung' },
        { text: 'Endlich traut sich jemand, Fehler zuzugeben.', category: 'Hoffnung' },
        { text: 'Wir haben unseren eigenen Weg und brauchen keine Belehrung.', category: 'Ablehnung' },
      ],
      solution: 'Hoffnung: offenes Reden, Fehler zugeben. Ablehnung: Experimente, eigener Weg.',
      explanation: 'Die Reformen weckten Erwartungen und Abwehr zugleich. Der Hinweis auf das Essen sagt darüber nichts.',
    }),
  ],
  [
    'sputnik',
    'Die Zeitschrift „Sputnik“ brachte Beiträge aus der sowjetischen Presse auf Deutsch. Sie hatte auch in der DDR Leser, und im Herbst 1988 wurden ihre Hefte plötzlich zum Gesprächsthema.',
    mc(
      'Warum wurde die sowjetische Zeitschrift „Sputnik“ 1988 in der DDR nicht mehr ausgeliefert?',
      'Die SED wollte die neue Geschichtsdebatte aus Moskau fernhalten',
      [
        'Die Sowjetunion hatte den Export aller Zeitschriften beendet',
        'Die westlichen Siegermächte hatten die Einfuhr untersagt',
        'Die Herausgeber hatten die deutsche Ausgabe selbst aufgegeben',
      ],
      'Im November 1988 strich die Post der DDR die Zeitschrift aus der Auslieferung. Das kam einem Verbot gleich und löste Proteste aus.',
    ),
    'sputnik',
  ],
  [
    'reihenfolge',
    'Reformen und Krisen der Sowjetunion hängen eng zusammen. Wer die Folge kennt, erkennt Ursachen besser.',
    sort(
      'Ordne chronologisch (ältestes zuerst).',
      [
        'Einmarsch sowjetischer Truppen in Afghanistan',
        'Wahl Gorbatschows zum Generalsekretär',
        'Abrüstungsvertrag über Mittelstreckenraketen',
        'Abzug der sowjetischen Truppen aus Afghanistan',
        'Putschversuch gegen Gorbatschow',
        'Rücktritt Gorbatschows als Präsident',
      ],
      'Afghanistan 1979, Gorbatschow 1985, INF-Vertrag 1987, Abzug bis Februar 1989, Putschversuch August 1991, Rücktritt 25. Dezember 1991.',
    ),
  ],
  [
    'doktrin',
    'Unter Leonid Breschnew hatte die Sowjetunion 1968 den Reformversuch in Prag mit Truppen beendet. Unter Gorbatschow änderte sich diese Haltung.',
    classify(
      'Welche Aussage passt zu welcher Linie gegenüber den Verbündeten?',
      ['Breschnew-Doktrin', 'Kurs unter Gorbatschow'],
      [
        ['Ist der Sozialismus in einem Land bedroht, darf eingegriffen werden', 0],
        ['Jedes Land entscheidet selbst über seinen Weg', 1],
        ['Reformen in Prag 1968 werden militärisch beendet', 0],
        ['Ungarn öffnet 1989 die Grenze, Moskau greift nicht ein', 1],
        ['Die Souveränität der Bündnisstaaten ist begrenzt', 0],
        ['Sowjetische Soldaten bleiben 1989 in ihren Kasernen', 1],
      ],
      'Die Breschnew-Doktrin erlaubte das Eingreifen. Ohne diese Drohung verloren die Regierungen in Ostmitteleuropa ihre wichtigste Absicherung.',
    ),
    'sinatra',
  ],
  [
    'tschernobyl',
    'Am 26. April 1986 explodierte ein Reaktor im Kernkraftwerk Tschernobyl in der Ukraine. Radioaktive Stoffe zogen über weite Teile Europas, und auch im Ausland richteten sich viele Fragen an die sowjetische Führung.',
    mc(
      'Warum wurde das Reaktorunglück von Tschernobyl 1986 zu einer Bewährungsprobe für Glasnost?',
      'Das anfängliche Schweigen widersprach der versprochenen Offenheit',
      [
        'Die Führung gab sofort alle Messwerte bekannt und löste so Panik aus',
        'Die Führung verschwieg den Unfall dauerhaft und mit vollem Erfolg',
        'Gorbatschow machte westliche Staaten für das Unglück verantwortlich',
      ],
      'Die Führung informierte zunächst kaum; Messungen in Schweden machten den Unfall im Ausland bekannt. Danach wuchs der Druck, offener zu informieren.',
    ),
    ['tschernobyl', 'begriff-glasnost'],
  ],
  [
    'absicht-folge',
    'Reformen können anders wirken als geplant. Bei Gorbatschow liegen Ziele und Ergebnisse weit auseinander.',
    classify(
      'Gehörte das zu Gorbatschows Zielen, oder war es eine ungewollte Folge?',
      ['angestrebt', 'ungewollte Folge'],
      [
        ['Die Wirtschaft leistungsfähiger machen', 0],
        ['Die Kosten des Wettrüstens senken', 0],
        ['Nationalbewegungen verlangen die Unabhängigkeit', 1],
        ['Die Versorgung verschlechtert sich zeitweise', 1],
        ['Die Sowjetunion zerfällt in einzelne Staaten', 1],
        ['Fehler offen besprechen, um sie zu beheben', 0],
      ],
      'Gorbatschow wollte den Staat erneuern. Offenheit und Umbau setzten aber Kräfte frei, die sich nicht mehr lenken ließen.',
    ),
  ],
  [
    'bilanz',
    'Gorbatschow erhielt 1990 den Friedensnobelpreis. In Russland wird seine Politik oft weit kritischer beurteilt.',
    source({
      mode: 'text',
      question: 'Zwei Sichtweisen auf Gorbatschow: Markiere, was für eine positive und was für eine kritische Bilanz spricht.',
      source: example('Gespräch zweier Studierender über Gorbatschow', 2011),
      categories: ['positive Bilanz', 'kritische Bilanz'],
      segments: [
        { text: 'Ohne ihn wäre 1989 vielleicht Blut geflossen.', category: 'positive Bilanz' },
        { text: 'Er hat ein großes Land in die Krise geführt.', category: 'kritische Bilanz' },
        { text: 'Gorbatschow wurde 1931 geboren.' },
        { text: 'Die Abrüstung hat die Welt sicherer gemacht.', category: 'positive Bilanz' },
        { text: 'Viele Menschen verloren damals Arbeit und Ersparnisse.', category: 'kritische Bilanz' },
      ],
      solution: 'Positiv: Gewaltverzicht, Abrüstung. Kritisch: Krise, Verluste.',
      explanation: 'Das Urteil hängt davon ab, welche Folgen man gewichtet und wo man sie erlebt hat. Das Geburtsjahr ist keine Wertung.',
    }),
  ],
  [
    'wort-glasnost',
    'Zensur und Schweigen galten lange als normal. Der neue Kurs verlangte, über Fehler und Unglücke zu sprechen.',
    write(
      'Wie lautet das russische Schlagwort für die Politik der Offenheit unter Gorbatschow?',
      ['Glasnost', 'Glasnostj', 'die Glasnost'],
      'Glasnost bedeutet Offenheit oder Öffentlichkeit. Zusammen mit der Perestroika prägte sie die Jahre ab 1985.',
    ),
    'begriff-glasnost',
  ],
  [
    'putsch',
    'Im August 1991 sollte ein neuer Vertrag den Teilrepubliken mehr Rechte geben. Kurz davor versuchten Funktionäre, Gorbatschow abzusetzen.',
    cause(
      'Verbinde jedes Ereignis um den Putschversuch in Moskau 1991 mit seiner Folge.',
      [
        ['Ein neuer Unionsvertrag steht vor der Unterzeichnung', 'Gegner der Reformen rufen den Ausnahmezustand aus'],
        ['Boris Jelzin ruft vor dem Parlament zum Widerstand auf', 'Viele Menschen stellen sich gegen die Putschisten'],
        ['Der Putsch bricht nach wenigen Tagen zusammen', 'Die Kommunistische Partei verliert ihre Macht'],
        ['Immer mehr Republiken erklären sich unabhängig', 'Die Sowjetunion löst sich Ende 1991 auf'],
      ],
      'Der Versuch, die alte Union zu retten, beschleunigte ihr Ende. Gestärkt wurde vor allem Jelzin.',
    ),
    'putsch',
  ],
  [
    'planwirtschaft',
    'In der Planwirtschaft legten staatliche Stellen fest, was und wie viel erzeugt wurde. Gorbatschows Reformen setzten an diesem System an.',
    multi(
      'Welche Schritte gehörten zum wirtschaftlichen Umbau?',
      ['Betriebe erhalten mehr Selbstständigkeit', 'Genossenschaften und kleine Privatbetriebe werden zugelassen'],
      ['Die gesamte Wirtschaft wird an ausländische Banken verkauft', 'Alle Preise und Löhne werden für zehn Jahre eingefroren', 'Die Kollektivierung der Landwirtschaft wird verschärft'],
      'Die Reformen lockerten die zentrale Planung, ohne sofort eine Marktwirtschaft einzuführen. Gerade dieser Zwischenzustand brachte Versorgungsprobleme.',
    ),
  ],
])

// ---------------------------------------------------------------------------
// Umwälzungen in Ostmittel- und Südosteuropa 1989/90
// ---------------------------------------------------------------------------
const OSTEUROPA = topic('europa89', 'Revolutionen im Jahr 1989', [
  [
    'bewegungen',
    'In mehreren Ländern hatten sich schon vor 1989 Gruppen gebildet, die Rechte einforderten. Sie arbeiteten unter sehr verschiedenen Bedingungen.',
    match(
      'Ordne jeder Bewegung ihr Land oder ihre Region zu.',
      [
        ['Gewerkschaft Solidarność', 'Polen'],
        ['Bürgerrechtsgruppe Charta 77', 'Tschechoslowakei'],
        ['Menschenkette „Baltischer Weg“', 'Estland, Lettland, Litauen'],
        ['Bürgerbewegung Neues Forum', 'DDR'],
      ],
      'Rumänien',
      'Solidarność entstand 1980 aus Streiks, die Charta 77 verlangte die Einhaltung zugesagter Rechte, am 23. August 1989 bildeten rund zwei Millionen Menschen den Baltischen Weg, das Neue Forum entstand im September 1989.',
    ),
  ],
  [
    'ksze',
    'Die Schlussakte von Helsinki wurde 1975 auch von den Staaten des Ostblocks unterzeichnet. Sie war kein Vertrag, aber eine öffentliche Zusage.',
    source({
      mode: 'evidence',
      question: 'Markiere die Angaben zur Schlussakte von Helsinki, auf die sich Bürgerrechtsgruppen gegenüber ihrer Regierung berufen konnten.',
      source: original('35 Teilnehmerstaaten', 'KSZE-Schlussakte, Überschriften von Grundsätzen', 1975, 'Helsinki, 1. August 1975'),
      statement: 'Die Regierungen hatten den Menschen Freiheitsrechte zugesagt.',
      segments: [
        { text: 'Unverletzlichkeit der Grenzen' },
        { text: 'Achtung der Menschenrechte und Grundfreiheiten, einschließlich der Gedanken-, Gewissens-, Religions- oder Überzeugungsfreiheit', evidence: true },
        { text: 'Friedliche Regelung von Streitfällen' },
        { text: 'Nichteinmischung in innere Angelegenheiten' },
      ],
      solution: 'Der Grundsatz zu Menschenrechten und Grundfreiheiten',
      explanation: 'Gruppen wie die Charta 77 maßen ihre Regierungen an dieser Zusage. Die Unverletzlichkeit der Grenzen und die Nichteinmischung waren dagegen den Regierungen selbst wichtig.',
    }),
    'ksze',
  ],
  [
    'etappen',
    'Das Jahr 1989 brachte in kurzer Folge Veränderungen in mehreren Staaten. Was in einem Land geschah, ermutigte Menschen im nächsten.',
    timeline({
      mode: 'place',
      question: 'Lege die Ereignisse des Jahres 1989 auf den Zeitstrahl.',
      axis: { unit: 'date', min: '1989-01-01', max: '1990-01-31', step: 'month' },
      events: [
        { label: 'Runder Tisch in Warschau beginnt', date: '1989-02-01', tolerance: 1 },
        { label: 'Wahlsieg der Solidarność', date: '1989-06-01', tolerance: 1 },
        { label: 'Ungarn lässt DDR-Bürger ausreisen', date: '1989-09-01', tolerance: 0 },
        { label: 'Berliner Mauer wird geöffnet', date: '1989-11-01', tolerance: 0 },
        { label: 'Havel wird Staatspräsident', date: '1989-12-01', tolerance: 0 },
      ],
      solution: 'Februar, Juni, September, November, Dezember 1989',
      explanation: 'Polen ging voran. Ungarn öffnete am 11. September die Grenze, am 9. November fiel die Mauer, Ende Dezember wurde Václav Havel Präsident.',
    }),
    'etappen',
  ],
  [
    'gewalt',
    'Die Umbrüche verliefen nicht überall gleich. In einem Land wurde geschossen, und der Herrscher wurde nach einem Schnellverfahren hingerichtet.',
    map({
      mode: 'color',
      map: 'europa-1956',
      question: 'Wie verlief der Umbruch 1989? Färbe die Staaten ein (die Grenzen galten auch 1989).',
      categories: ['weitgehend friedlich', 'mit blutigen Kämpfen'],
      regions: ['polen', 'ungarn', 'tschechoslowakei', 'ddr', 'bulgarien', 'rumaenien'],
      answers: {
        'weitgehend friedlich': ['polen', 'ungarn', 'tschechoslowakei', 'ddr', 'bulgarien'],
        'mit blutigen Kämpfen': ['rumaenien'],
      },
      names: true,
      solution: 'Blutig: Rumänien; weitgehend friedlich: Polen, Ungarn, Tschechoslowakei, DDR, Bulgarien',
      explanation: 'In Rumänien kamen beim Sturz Nicolae Ceaușescus im Dezember 1989 viele Menschen ums Leben. Anderswo gaben die Machthaber nach Verhandlungen oder unter Protesten nach.',
    }),
    'rumaenien',
  ],
  [
    'sejm',
    'Am Runden Tisch in Warschau wurde 1989 ein Kompromiss für die Wahl ausgehandelt. Nur ein Teil der Sitze im Sejm, dem Parlament, stand frei zur Wahl.',
    pie({
      question: 'Polen 1989: 65 % der Sitze im Sejm waren für die regierende Partei und ihre Verbündeten reserviert, 35 % wurden frei vergeben. Stelle das als Kreisdiagramm dar.',
      categories: ['reserviert', 'frei vergeben'],
      percents: [65, 35],
      snapPercent: 5,
      solution: 'reserviert 65 %, frei vergeben 35 %',
      explanation: 'Die Solidarność gewann alle frei vergebenen Sitze im Sejm und 99 der 100 Sitze im neuen Senat. Die Regierung konnte ihren Vorsprung politisch nicht mehr nutzen.',
    }),
    'polenwahl',
  ],
  [
    'kompromiss',
    'Ein Runder Tisch bringt Machthaber und Opposition zu Gesprächen zusammen. Beide Seiten geben dabei etwas auf.',
    classify(
      'Polen 1989: Wer machte welches Zugeständnis?',
      ['Zugeständnis der Regierung', 'Zugeständnis der Opposition'],
      [
        ['Die Solidarność wird wieder zugelassen', 0],
        ['Die Wahl zum Sejm ist nur teilweise frei', 1],
        ['Ein frei gewählter Senat wird eingerichtet', 0],
        ['Die Kommunisten behalten vorerst eine sichere Mehrheit im Sejm', 1],
      ],
      'Die Regierung öffnete das politische System, die Opposition akzeptierte vorläufig eine begrenzte Wahl. Die Ergebnisse gingen dann weiter, als beide erwartet hatten.',
    ),
    'polenwahl',
  ],
  [
    'ungarn',
    'Ungarn begann im Frühjahr 1989 mit dem Abbau der Sperranlagen an der Grenze zu Österreich. Am 19. August nutzten beim „Paneuropäischen Picknick“ Hunderte DDR-Bürger eine kurze Öffnung.',
    mc(
      'Warum traf Ungarns Grenzöffnung die SED besonders hart?',
      'Ein Weg nach Westen stand offen, den die DDR nicht selbst sperren konnte',
      [
        'Ungarn verlangte von der DDR, die Berliner Mauer sofort abzureißen',
        'Ungarn schloss dafür seine Grenze zur Tschechoslowakei für alle',
        'Alle Reisen von DDR-Bürgern nach Ungarn waren vorher verboten',
      ],
      'Ungarn war ein beliebtes Reiseland. Ab dem 11. September 1989 durften DDR-Bürger offiziell über Österreich ausreisen, und Zehntausende taten es.',
    ),
    'ungarn',
  ],
  [
    'vorlauf',
    'Der Umbruch von 1989 hatte eine lange Vorgeschichte. Proteste und Verbote lösten sich dabei ab.',
    sort(
      'Ordne chronologisch (ältestes zuerst).',
      [
        'Schlussakte von Helsinki',
        'Streiks in Danzig und Gründung der Solidarność',
        'Kriegsrecht in Polen',
        'Gorbatschow übernimmt die Führung in Moskau',
        'Gespräche am Runden Tisch in Warschau',
        'Sturz Ceaușescus in Rumänien',
      ],
      'Helsinki 1975, Danzig 1980, Kriegsrecht 1981, Gorbatschow 1985, Runder Tisch Anfang 1989, Rumänien Dezember 1989.',
    ),
  ],
  [
    'faktoren',
    'Historiker nennen für 1989 mehrere Ursachen. Keine allein erklärt den Umbruch. In den einzelnen Ländern wirkten sie unterschiedlich stark.',
    cause(
      'Verbinde jede Ursache mit ihrem Beitrag zum Umbruch.',
      [
        ['Wirtschaftliche Schwäche der Planwirtschaft', 'Unzufriedenheit mit Versorgung und Lebensstandard wächst'],
        ['Moskau verzichtet auf ein militärisches Eingreifen', 'Regierungen verlieren ihren Rückhalt von außen'],
        ['Westfernsehen und -radio berichten über Proteste', 'Nachrichten ermutigen Menschen in Nachbarländern'],
        ['Kirchen und Gewerkschaften bieten Räume', 'Opposition kann sich sammeln und absprechen'],
      ],
      'Wirtschaft, Außenpolitik, Medien und Organisation griffen ineinander. Entscheidend war, dass viele Menschen die Gelegenheit nutzten.',
    ),
  ],
  [
    'stimmen',
    'Viele Menschen verbanden mit dem Umbruch unterschiedliche Ziele. Freiheit, Wohlstand und nationale Selbstbestimmung standen nebeneinander.',
    source({
      mode: 'text',
      question: 'Markiere, wo es um politische Freiheit und wo es um das Alltagsleben geht.',
      source: example('Stimmen von Demonstrierenden', 1989),
      categories: ['politische Freiheit', 'Alltagsleben'],
      segments: [
        { text: 'Wir wollen wählen können, wen wir wollen.', category: 'politische Freiheit' },
        { text: 'Seit Wochen gibt es in unserem Laden kein Waschpulver.', category: 'Alltagsleben' },
        { text: 'Heute ist es ziemlich windig auf dem Platz.' },
        { text: 'Die Zeitungen sollen schreiben dürfen, was wirklich geschieht.', category: 'politische Freiheit' },
        { text: 'Meine Kinder sollen eine warme Wohnung haben.', category: 'Alltagsleben' },
      ],
      solution: 'Freiheit: Wahl, Presse. Alltag: Waschpulver, Wohnung.',
      explanation: 'Politische und wirtschaftliche Forderungen verstärkten sich. Die Bemerkung zum Wetter gehört zu keiner Gruppe.',
    }),
  ],
  [
    'samt',
    'In der Tschechoslowakei begann der Umbruch am 17. November 1989 mit einer Studentendemonstration in Prag. Wenige Wochen später wechselte die Staatsspitze.',
    write(
      'Unter welchem Namen ist der gewaltlose Umbruch in der Tschechoslowakei 1989 bekannt? (Zwei Wörter)',
      ['Samtene Revolution', 'die Samtene Revolution', 'Samtrevolution', 'Sanfte Revolution'],
      'Die „Samtene Revolution“ brachte im Dezember 1989 den Schriftsteller und Bürgerrechtler Václav Havel an die Spitze des Staates.',
    ),
    'samt',
  ],
  [
    'vergleich',
    'Die Länder Ostmitteleuropas gingen 1989 eigene Wege. Gemeinsam war ihnen, dass die Alleinherrschaft einer Partei in Frage stand.',
    multi(
      'Was trifft auf die Umbrüche in Polen, Ungarn, der Tschechoslowakei und der DDR gemeinsam zu?',
      ['Der Führungsanspruch der kommunistischen Partei endet', 'Freie Wahlen werden angekündigt oder durchgeführt'],
      ['Sowjetische Truppen schlagen die Proteste nieder', 'Die Länder treten noch 1989 der NATO bei', 'In allen vier Ländern bricht ein Bürgerkrieg aus'],
      'Die Umbrüche verliefen weitgehend gewaltarm. Der Beitritt zur NATO folgte für Polen, Ungarn und Tschechien erst 1999.',
    ),
  ],
  [
    'balten',
    'Estland, Lettland und Litauen gehörten seit dem Zweiten Weltkrieg zur Sowjetunion. Am 23. August 1989 protestierten dort sehr viele Menschen gemeinsam.',
    mc(
      'Warum wählten die Balten den 23. August für ihre Menschenkette?',
      'Es war der 50. Jahrestag des Paktes zwischen Hitler und Stalin',
      [
        'Es war der 50. Jahrestag der Gründung der Vereinten Nationen',
        'An diesem Tag hatte Gorbatschow die Unabhängigkeit angeboten',
        'An diesem Tag begann die Sowjetunion mit dem Truppenabzug',
      ],
      'Ein geheimes Zusatzprotokoll von 1939 hatte die baltischen Staaten dem sowjetischen Einflussbereich zugeschlagen. Die Kette verband die drei Hauptstädte.',
    ),
    'balten',
  ],
  [
    'machtwege',
    'Ein Machtwechsel kann verschiedene Formen haben. Der Weg prägt oft auch die Zeit danach.',
    match(
      'Ordne jedem Land den Weg des Umbruchs zu.',
      [
        ['Polen', 'Runder Tisch, dann teilweise freie Wahl'],
        ['Rumänien', 'Gewaltsamer Sturz des Diktators'],
        ['DDR', 'Massendemonstrationen und Ausreisewelle'],
        ['Tschechoslowakei', 'Studentenprotest und Generalstreik in Prag'],
      ],
      'Rückkehr sowjetischer Panzer',
      'Die Wege reichten von ausgehandelten Schritten bis zum bewaffneten Umsturz.',
    ),
    'rumaenien',
  ],
  [
    'erinnern',
    'Über die Bedeutung von 1989 wird bis heute gesprochen. Eine Darstellung kann vor allem die Menschen auf den Straßen oder die Politik der Regierungen betonen.',
    classify(
      'Betont die Erklärung das Handeln der Bevölkerung oder die Politik von Regierungen?',
      ['Handeln der Bevölkerung', 'Politik der Regierungen'],
      [
        ['Demonstrierende verlangten Woche für Woche Reformen', 0],
        ['Moskau gab die Eingriffsdrohung auf', 1],
        ['Arbeiter in Polen gründeten eine freie Gewerkschaft', 0],
        ['Ungarns Regierung ließ die Grenze öffnen', 1],
        ['Viele Menschen verließen über Botschaften ihr Land', 0],
        ['Gorbatschow und die USA vereinbarten Abrüstung', 1],
      ],
      'Ein ausgewogenes Urteil verbindet beide Ebenen: Ohne Spielraum von oben wäre der Protest riskanter gewesen, ohne Protest hätte sich wenig geändert.',
    ),
  ],
])

// ---------------------------------------------------------------------------
// Der Weg zur deutschen Einheit 1989/90
// ---------------------------------------------------------------------------
const EINIGUNG = topic('einigung', 'Deutsche Wiedervereinigung', [
  [
    'etappen',
    'Zwischen Maueröffnung und Einheit lagen weniger als elf Monate. Innere und äußere Fragen wurden nebeneinander verhandelt.',
    timeline({
      mode: 'place',
      question: 'Lege die Schritte zur Einheit auf den Zeitstrahl.',
      axis: { unit: 'date', min: '1989-09-01', max: '1990-12-31', step: 'month' },
      events: [
        { label: 'Kohls Zehn-Punkte-Programm', date: '1989-11-01', tolerance: 0 },
        { label: 'Erste freie Volkskammerwahl', date: '1990-03-01', tolerance: 1 },
        { label: 'D-Mark wird Zahlungsmittel der DDR', date: '1990-07-01', tolerance: 1 },
        { label: 'DDR tritt der Bundesrepublik bei', date: '1990-10-01', tolerance: 0 },
      ],
      solution: 'November 1989, März 1990, Juli 1990, Oktober 1990',
      explanation: 'Kohl stellte sein Programm am 28. November 1989 vor. Es folgten die Wahl am 18. März, die Währungsunion am 1. Juli und der Beitritt am 3. Oktober 1990.',
    }),
    'etappen',
  ],
  [
    'vk-wahl',
    'Am 18. März 1990 wurde die Volkskammer zum ersten Mal frei gewählt. 93,4 Prozent der Wahlberechtigten beteiligten sich.',
    pie({
      question: 'Volkskammerwahl 1990 (gerundet): Allianz für Deutschland 48 %, SPD 22 %, PDS 16 %, alle übrigen 14 %. Stelle das Ergebnis als Kreisdiagramm dar.',
      categories: ['Allianz', 'SPD', 'PDS', 'Übrige'],
      percents: [48, 22, 16, 14],
      snapPercent: 2,
      solution: 'Allianz 48 %, SPD 22 %, PDS 16 %, Übrige 14 %',
      explanation: 'Die Allianz aus CDU, DSU und Demokratischem Aufbruch hatte für eine rasche Einheit geworben. Die SPD, die viele als Siegerin erwartet hatten, lag weit dahinter.',
    }),
    'vk-wahl',
  ],
  [
    'wahl-deutung',
    'Ein Wahlergebnis zeigt, wofür eine Mehrheit sich entscheidet. Über die Gründe sagt es allein noch nicht alles.',
    mc(
      'Was lässt sich aus dem Ergebnis der Volkskammerwahl 1990 am ehesten schließen?',
      'Viele Wählerinnen und Wähler wollten einen schnellen Weg zur Einheit',
      [
        'Die große Mehrheit wollte die DDR als eigenen Staat erhalten',
        'Die meisten Menschen blieben der Wahl aus Protest fern',
        'Die neuen Bürgergruppen erhielten zusammen die Mehrheit',
      ],
      'Die Parteien, die eine rasche Einheit versprachen, lagen vorn. Bürgerbewegungen wie Bündnis 90, die den Herbst 1989 getragen hatten, erhielten nur wenige Stimmen.',
    ),
    'vk-wahl',
  ],
  [
    'vertraege',
    'Die Einheit wurde durch mehrere Verträge geregelt. Jeder hatte einen eigenen Gegenstand und eigene Unterzeichner.',
    match(
      'Ordne jedem Vertrag seinen Inhalt zu.',
      [
        ['Staatsvertrag vom Mai 1990', 'Währungs-, Wirtschafts- und Sozialunion'],
        ['Einigungsvertrag vom August 1990', 'Regeln für den Beitritt im Inneren'],
        ['Zwei-plus-Vier-Vertrag vom September', 'Äußere Fragen mit den Siegermächten'],
        ['Grenzvertrag vom November 1990', 'Bestätigung der Grenze zu Polen'],
      ],
      'Gründung der Europäischen Union',
      'Die inneren Fragen regelten die beiden deutschen Staaten, die äußeren zusammen mit den vier Mächten. Den Grenzvertrag schloss das vereinte Deutschland am 14. November 1990.',
    ),
  ],
  [
    'zpv-grenzen',
    'Der Zwei-plus-Vier-Vertrag wurde am 12. September 1990 in Moskau unterzeichnet. Er klärte, was das vereinte Deutschland sein und tun darf.',
    source({
      mode: 'text',
      question: 'Markiere in den Auszügen aus dem Zwei-plus-Vier-Vertrag, was die Grenzen und was die Waffen und Streitkräfte betrifft.',
      source: original('Sechs Außenminister', 'Vertrag über die abschließende Regelung in bezug auf Deutschland', 1990, 'Moskau, 12. September 1990, Auszüge'),
      categories: ['Grenzen', 'Waffen und Streitkräfte'],
      segments: [
        { text: '„Das vereinte Deutschland hat keinerlei Gebietsansprüche gegen andere Staaten und wird solche auch nicht in Zukunft erheben.“', category: 'Grenzen' },
        { text: '„Die Regierungen […] bekräftigen ihren Verzicht auf Herstellung und Besitz von und auf Verfügungsgewalt über atomare, biologische und chemische Waffen.“', category: 'Waffen und Streitkräfte' },
        { text: '„Dieser Vertrag bedarf der Ratifikation oder Annahme, die so bald wie möglich herbeigeführt werden soll.“' },
        { text: '„Das vereinte Deutschland und die Republik Polen bestätigen die zwischen ihnen bestehende Grenze in einem völkerrechtlich verbindlichen Vertrag.“', category: 'Grenzen' },
        { text: '„[…] die Streitkräfte des vereinten Deutschland innerhalb von drei bis vier Jahren auf eine Personalstärke von 370000 Mann […] zu reduzieren.“', category: 'Waffen und Streitkräfte' },
      ],
      solution: 'Grenzen: keine Gebietsansprüche, Grenze zu Polen. Waffen: Verzicht auf ABC-Waffen, 370000 Mann.',
      explanation: 'Die Zusagen zu Grenzen und Rüstung sollten Nachbarn und Siegermächten die Sorge vor einem größeren Deutschland nehmen.',
    }),
    'zpv',
  ],
  [
    'souveraenitaet',
    'Seit 1945 hatten die vier Siegermächte besondere Rechte in Bezug auf Berlin und Deutschland als Ganzes. Mit dem Vertrag von 1990 änderte sich das.',
    source({
      mode: 'evidence',
      question: 'Markiere die Sätze, die belegen: Das vereinte Deutschland entscheidet künftig selbst.',
      source: original('Sechs Außenminister', 'Zwei-plus-Vier-Vertrag, Artikel 2, 6 und 7', 1990, 'Moskau, 12. September 1990, Auszüge'),
      statement: 'Mit dem Vertrag erhält das vereinte Deutschland seine volle Souveränität.',
      segments: [
        { text: '„[…] daß von deutschem Boden nur Frieden ausgehen wird.“' },
        { text: '„Das vereinte Deutschland hat demgemäß volle Souveränität über seine inneren und äußeren Angelegenheiten.“', evidence: true },
        { text: '„Das Recht des vereinten Deutschland, Bündnissen mit allen sich daraus ergebenden Rechten und Pflichten anzugehören, wird von diesem Vertrag nicht berührt.“', evidence: true },
        { text: '„[…] beenden hiermit ihre Rechte und Verantwortlichkeiten in bezug auf Berlin und Deutschland als Ganzes.“', evidence: true },
      ],
      solution: 'Volle Souveränität, freie Bündniswahl, Ende der Vier-Mächte-Rechte',
      explanation: 'Die Sätze aus Artikel 6 und 7 begründen die Selbstbestimmung. Der Friedenssatz aus Artikel 2 ist eine Verpflichtung, keine Aussage über Entscheidungsrechte.',
    }),
    'zpv',
  ],
  [
    'unterzeichner',
    'Die Bezeichnung „Zwei plus Vier“ nennt die Zahl der Beteiligten. Die Karte zeigt nur Europa.',
    map({
      mode: 'select',
      map: 'europa-1956',
      question: 'Tippe die europäischen Staaten an, deren Außenminister den Zwei-plus-Vier-Vertrag unterzeichneten (die Grenzen galten auch 1990).',
      regions: ['brd', 'ddr', 'frankreich', 'grossbritannien', 'sowjetunion', 'polen', 'italien', 'oesterreich', 'tschechoslowakei', 'niederlande', 'belgien', 'schweiz'],
      targets: ['brd', 'ddr', 'frankreich', 'grossbritannien', 'sowjetunion'],
      names: true,
      solution: 'Bundesrepublik, DDR, Frankreich, Großbritannien, Sowjetunion (dazu die USA)',
      explanation: 'Die „Zwei“ sind die beiden deutschen Staaten, die „Vier“ die Siegermächte einschließlich der USA. Polen wurde bei den Grenzfragen beteiligt, unterschrieb aber nicht.',
    }),
  ],
  [
    'sorgen',
    'Nicht alle Regierungen begrüßten die Aussicht auf ein größeres Deutschland. Ihre Bedenken mussten in Verhandlungen ausgeräumt werden.',
    cause(
      'Deutsche Einheit 1990: Verbinde jede Sorge mit der Zusage, die darauf antwortete.',
      [
        ['Polen fürchtet um seine Westgrenze', 'Die bestehenden Grenzen gelten als endgültig'],
        ['Nachbarn fürchten eine neue militärische Großmacht', 'Die Streitkräfte werden auf 370000 Mann begrenzt'],
        ['Moskau fürchtet Atomwaffen nahe seiner Grenze', 'Im Osten Deutschlands werden keine stationiert'],
        ['Westeuropa fürchtet einen deutschen Alleingang', 'Deutschland bleibt in europäische Bündnisse eingebunden'],
      ],
      'Sicherheitszusagen und die Einbindung in EG und Bündnisse machten die Zustimmung der Nachbarn leichter.',
    ),
  ],
  [
    'weg-recht',
    'Das Grundgesetz von 1949 kannte zwei Wege zur Einheit: den Beitritt nach Artikel 23 oder eine neue Verfassung nach Artikel 146. Beide wurden 1990 diskutiert.',
    classify(
      'Deutsche Einheit 1990: Zu welchem Weg passt das Argument?',
      ['Beitritt nach Artikel 23', 'Neue Verfassung nach Artikel 146'],
      [
        ['Das geht rasch, weil eine bewährte Ordnung übernommen wird', 0],
        ['Alle Deutschen sollten gemeinsam über die Verfassung abstimmen', 1],
        ['Die wirtschaftliche Krise lässt keine lange Debatte zu', 0],
        ['Erfahrungen aus der Friedlichen Revolution sollen einfließen', 1],
      ],
      'Die Volkskammer entschied sich am 23. August 1990 für den Beitritt. Befürworter einer neuen Verfassung kritisierten, so sei eine gemeinsame Gestaltung versäumt worden.',
    ),
    'art23',
  ],
  [
    'artikel',
    'Die Volkskammer beschloss im August 1990, dass die DDR der Bundesrepublik beitritt. Grundlage war eine Vorschrift des Grundgesetzes.',
    write(
      'Nach welchem Artikel des Grundgesetzes (alte Fassung) trat die DDR der Bundesrepublik bei? Gib die Nummer an.',
      ['23', 'Artikel 23', 'Art. 23', 'Artikel 23 Grundgesetz'],
      'Artikel 23 sah vor, dass das Grundgesetz in „anderen Teilen Deutschlands“ nach deren Beitritt in Kraft zu setzen sei.',
    ),
    'art23',
  ],
  [
    'ev-text',
    'Der Einigungsvertrag wurde am 31. August 1990 in Berlin unterzeichnet. Seine ersten Artikel regeln Länder, Hauptstadt und Feiertag.',
    classify(
      'Steht das so im Einigungsvertrag (Artikel 1 und 2)?',
      ['steht im Vertrag', 'steht nicht im Vertrag'],
      [
        ['„Hauptstadt Deutschlands ist Berlin.“', 0],
        ['Der 9. November ist Tag der Deutschen Einheit', 1],
        ['Brandenburg, Mecklenburg-Vorpommern, Sachsen, Sachsen-Anhalt und Thüringen werden Länder der Bundesrepublik', 0],
        ['Der Sitz von Parlament und Regierung wird später entschieden', 0],
        ['Sachsen wird mit Thüringen zu einem Land vereinigt', 1],
      ],
      'Feiertag wurde der 3. Oktober. Über den Regierungssitz entschied der Bundestag erst 1991 zugunsten Berlins.',
    ),
  ],
  [
    'europa',
    'Die Einheit betraf auch die Europäische Gemeinschaft und die Bündnisse. Deshalb verhandelten viele Regierungen mit.',
    mc(
      'Welche Folge hatte die Einheit für die Europäische Gemeinschaft?',
      'Das Gebiet der früheren DDR gehörte nun ohne eigenen Beitritt dazu',
      [
        'Die neuen Länder mussten erst jahrelang als Kandidaten warten',
        'Das vereinte Deutschland schied aus der Gemeinschaft aus',
        'Die Gemeinschaft wurde aufgelöst und später neu gegründet',
      ],
      'Mit dem Beitritt zur Bundesrepublik galt das Recht der Gemeinschaft auch dort. Parallel vertieften die Mitglieder ihre Zusammenarbeit bis zum Vertrag von Maastricht.',
    ),
  ],
  [
    'reihenfolge',
    'Viele Schritte bauten aufeinander auf. Ohne die frei gewählte Regierung hätten die Verträge nicht ausgehandelt werden können.',
    sort(
      'Ordne chronologisch (ältestes zuerst).',
      [
        'Zehn-Punkte-Programm im Bundestag',
        'Volkskammerwahl mit mehreren Parteien',
        'Start der Währungsunion',
        'Beschluss der Volkskammer zum Beitritt',
        'Unterschrift in Moskau unter den Zwei-plus-Vier-Vertrag',
        'Feier der Einheit in Berlin',
      ],
      'November 1989, März, Juli, August (23.), September (12.) und Oktober (3.) 1990.',
    ),
  ],
  [
    'waehrung',
    'Am 1. Juli 1990 wurde die D-Mark in der DDR eingeführt. Löhne und Renten wurden im Verhältnis 1 zu 1 umgestellt, Sparguthaben nur bis zu bestimmten Beträgen.',
    classify(
      'Währungsunion von 1990: Hoffnung oder Risiko? Ordne zu.',
      ['Hoffnung', 'Risiko'],
      [
        ['Waren aus dem Westen sofort kaufen können', 0],
        ['Betriebe können die Löhne in D-Mark kaum erwirtschaften', 1],
        ['Weniger Menschen verlassen aus Not ihre Heimat', 0],
        ['Kunden im Osten Europas können nicht mehr zahlen', 1],
        ['Ersparnisse werden zu hartem Geld', 0],
      ],
      'Die Umstellung erfüllte viele Erwartungen, verteuerte aber die Produkte der DDR-Betriebe schlagartig.',
    ),
    'waehrung',
  ],
  [
    'zehn-punkte',
    'Am 28. November 1989 legte Bundeskanzler Helmut Kohl im Bundestag ein Programm in zehn Punkten vor. Die westlichen Verbündeten waren vorher nicht einbezogen.',
    mc(
      'Was schlug das Zehn-Punkte-Programm als Weg vor?',
      'Schrittweise Zusammenarbeit über gemeinsame Strukturen bis zur Einheit',
      [
        'Sofortige Einheit durch eine Volksabstimmung noch im Dezember 1989',
        'Dauerhafte Anerkennung zweier Staaten mit getrennten Bündnissen',
        'Rückkehr zu den Grenzen von 1937 durch einen Friedensvertrag',
      ],
      'Kohl sprach von einer Vertragsgemeinschaft und konföderativen Strukturen. Die Ereignisse überholten diesen Stufenplan binnen weniger Monate.',
    ),
    'zehn-punkte',
  ],
  [
    'foto-reiseformulare',
    'Am Tag nach der Maueröffnung war vieles noch ungeregelt. Behörden und Bevölkerung mussten sich auf eine völlig neue Lage einstellen.',
    source({
      mode: 'image',
      question: 'Deute das Foto vom 10. November 1989 in Leipzig: Ordne jedem Punkt die passende Deutung zu.',
      source: original('Wolfgang Kluge (ADN)', 'Leipzig, Reiseregelung', 1989, 'Bundesarchiv, Bild 183-1989-1110-039'),
      image: { src: '/history/ge-k10p9-reiseformulare-1989.jpg', alt: 'Schwarzweißfoto: Junge Leute beugen sich über die Motorhaube eines Autos und schreiben, dahinter warten weitere Menschen.', attribution: 'Bundesarchiv, Bild 183-1989-1110-039 / Wolfgang Kluge / CC-BY-SA 3.0', width: 800, height: 573 },
      points: [
        { x: 65, y: 60, meaning: 'Für die Ausreise wird noch ein Antrag ausgefüllt', detail: 'Papiere und Ausweis auf der Motorhaube' },
        { x: 48, y: 70, meaning: 'Ein Wagen der Staatsmacht wird zum Schreibtisch', detail: 'Aufschrift „Volkspolizei“' },
        { x: 16, y: 72, meaning: 'Viele wollen die neue Möglichkeit sofort nutzen', detail: 'Arme weiterer Schreibender an der anderen Seite' },
      ],
      distractors: ['Die Polizei nimmt die jungen Leute gerade fest'],
      solution: 'Antrag, Polizeiwagen als Schreibtisch, großer Andrang',
      explanation: 'Zunächst sollten Reisen beantragt werden. Kurz darauf reichte an den Grenzübergängen der Personalausweis der DDR.',
    }),
  ],
])

// ---------------------------------------------------------------------------
// Transformation in Ostmittel- und Osteuropa ab 1990
// ---------------------------------------------------------------------------
const TRANSFORMATION = topic('transformation', 'Treuhandanstalt', [
  [
    'begriff',
    'Nach 1989 wandelten viele Länder zugleich ihre Politik, ihre Wirtschaft und ihre Gesellschaft. Für diesen tiefen Umbau gibt es einen Fachbegriff.',
    write(
      'Wie nennt man den grundlegenden Umbau von Politik, Wirtschaft und Gesellschaft nach 1989/90? (ein Wort)',
      ['Transformation', 'die Transformation', 'Systemtransformation', 'Transformationsprozess'],
      'Transformation meint den Übergang von Parteiherrschaft und Planwirtschaft zu Demokratie und Marktwirtschaft. Er verlief je nach Land verschieden schnell.',
    ),
    'begriff-transformation',
  ],
  [
    'bereiche',
    'Der Wandel betraf mehrere Bereiche zugleich. Fortschritte in einem Bereich garantierten noch keine im anderen.',
    classify(
      'Politik oder Wirtschaft? Ordne die Veränderungen zu.',
      ['politisches System', 'Wirtschaftssystem'],
      [
        ['Mehrere Parteien treten bei Wahlen an', 0],
        ['Staatsbetriebe werden verkauft', 1],
        ['Gerichte werden unabhängig', 0],
        ['Preise bilden sich am Markt', 1],
        ['Presse darf die Regierung kritisieren', 0],
        ['Private Unternehmen werden gegründet', 1],
      ],
      'Demokratisierung und Umbau zur Marktwirtschaft liefen nebeneinander. Das machte die Aufgabe besonders schwierig.',
    ),
  ],
  [
    'treuhand-aufsicht',
    'Die Treuhandanstalt entstand 1990 noch in der DDR. Ihr unterstanden rund 8500 Betriebe mit etwa vier Millionen Beschäftigten.',
    scheme({
      mode: 'place',
      question: 'Die Treuhandanstalt nach dem Einigungsvertrag: Setze die Stellen in das Schema ein.',
      scheme: {
        title: 'Aufsicht über die Treuhandanstalt',
        year: '1990',
        boxes: [
          { id: 'reg', label: 'Bundes-|regierung', row: 0, col: 0 },
          { id: 'bmf', label: 'Finanz-|ministerium', row: 0, col: 2 },
          { id: 'rat', label: 'Verwaltungs-|rat', row: 1, col: 0 },
          { id: 'tha', label: 'Treuhand-|anstalt', row: 1, col: 2 },
          { id: 'betriebe', label: 'volkseigene|Betriebe', row: 2, col: 2 },
        ],
        relations: [
          { from: 'reg', to: 'rat', kind: 'beruft' },
          { from: 'bmf', to: 'tha', kind: 'ueberwacht' },
          { from: 'rat', to: 'tha', kind: 'beraet' },
          { from: 'tha', to: 'betriebe', kind: 'kontrolliert' },
        ],
      },
      blanks: ['reg', 'bmf', 'tha', 'betriebe'],
      distractors: ['Volkskammer', 'Europarat'],
      solution: 'Bundesregierung beruft den Verwaltungsrat, das Finanzministerium hat die Aufsicht, die Treuhand steuert die Betriebe.',
      explanation: 'Nach Artikel 25 des Einigungsvertrags hatte das Bundesfinanzministerium die Fach- und Rechtsaufsicht. Die Länder erhielten im Verwaltungsrat je einen Sitz.',
    }),
    'treuhand',
  ],
  [
    'auftrag',
    'Der Einigungsvertrag beschreibt, was die Treuhandanstalt mit den früheren Betrieben der DDR tun sollte. Die Vorschrift steht in Artikel 25.',
    source({
      mode: 'evidence',
      question: 'Markiere die Stelle, die den Auftrag zum Verkauf an private Eigentümer belegt.',
      source: original('Bundesrepublik Deutschland und DDR', 'Einigungsvertrag, Artikel 25 Absatz 1 und 3', 1990, 'Berlin, 31. August 1990, Auszüge'),
      statement: 'Die Treuhandanstalt sollte die Betriebe in Privateigentum überführen.',
      segments: [
        { text: '„Die Treuhandanstalt ist auch künftig damit beauftragt, […] die früheren volkseigenen Betriebe wettbewerblich zu strukturieren und zu privatisieren.“', evidence: true },
        { text: '„Sie wird rechtsfähige bundesunmittelbare Anstalt des öffentlichen Rechts.“' },
        { text: '„Die Fach- und Rechtsaufsicht obliegt dem Bundesminister der Finanzen […]“' },
        { text: '„[…] daß das volkseigene Vermögen ausschließlich und allein zugunsten von Maßnahmen in dem in Artikel 3 genannten Gebiet […] verwendet wird.“' },
      ],
      solution: 'Der Auftrag, die Betriebe zu strukturieren und zu privatisieren',
      explanation: 'Artikel 3 meint das Gebiet der früheren DDR. Die anderen Sätze regeln Rechtsform, Aufsicht und Verwendung der Erlöse.',
    }),
    'treuhand',
  ],
  [
    'treuhand-urteile',
    'Über die Treuhand wird bis heute gestritten. Ein Urteil muss die Ausgangslage der Betriebe und die Folgen der Entscheidungen berücksichtigen.',
    source({
      mode: 'text',
      question: 'Zwei Sichtweisen auf die Treuhand: Markiere Argumente der Verteidigung und der Kritik.',
      source: example('Diskussion in einem Seminar über die Treuhandanstalt', 2020),
      categories: ['Verteidigung', 'Kritik'],
      segments: [
        { text: 'Viele Betriebe waren veraltet und ohne neue Eigentümer nicht zu retten.', category: 'Verteidigung' },
        { text: 'Das hohe Tempo hat auch Betriebe geschlossen, die eine Chance gehabt hätten.', category: 'Kritik' },
        { text: 'Die Anstalt hatte ihren Sitz in Berlin.' },
        { text: 'Nach der Währungsunion fehlte schlicht die Zeit für langsame Lösungen.', category: 'Verteidigung' },
        { text: 'Ostdeutsche hatten selten das Geld, ihre Betriebe selbst zu übernehmen.', category: 'Kritik' },
      ],
      solution: 'Verteidigung: veraltete Betriebe, Zeitdruck. Kritik: zu schnell, kaum Chancen für Ostdeutsche.',
      explanation: 'Beide Seiten nennen Gründe, die sich prüfen lassen. Fälle von Missbrauch gab es, erklären aber nicht allein den Verlust von Arbeitsplätzen.',
    }),
  ],
  [
    'quote',
    'Die Arbeitslosenquote gibt den Anteil der Arbeitslosen an den Erwerbspersonen an. Für Ostdeutschland führt die Bundesagentur für Arbeit seit 1991 Zahlen.',
    bars({
      question: 'Arbeitslosenquote in Ostdeutschland (gerundet, abhängige zivile Erwerbspersonen): 1991 10 %, 1994 16 %, 1997 19 %. Zeichne das Säulendiagramm.',
      categories: ['1991', '1994', '1997'],
      data: [10, 16, 19],
      yMax: 20,
      step: 1,
      yLabel: 'Quote in Prozent',
      solution: '10 %, 16 %, 19 %',
      explanation: 'Die Quote verdoppelte sich fast. 2005 lag sie im Osten bei rund 21 Prozent, im Westen bei rund 11 Prozent.',
    }),
    'arbeitslos',
  ],
  [
    'umbruch-arbeit',
    'Mit dem Umbau verloren viele Menschen ihren Arbeitsplatz oder mussten neu anfangen. In der DDR war der Betrieb zugleich ein Ort für vieles außerhalb der Arbeit gewesen.',
    cause(
      'Verbinde jede Ursache mit ihrer Folge für die Menschen in Ostdeutschland.',
      [
        ['DDR-Waren müssen plötzlich in D-Mark bezahlt werden', 'Absatzmärkte brechen weg'],
        ['Betriebe arbeiten mit veralteten Anlagen', 'Neue Eigentümer bauen Stellen ab oder schließen'],
        ['Berufsabschlüsse und Erfahrungen zählen weniger', 'Viele müssen sich umschulen lassen'],
        ['Kindergärten und Kultur hingen oft am Betrieb', 'Mit dem Betrieb fallen auch soziale Angebote weg'],
      ],
      'Der Arbeitsplatzverlust traf deshalb oft mehr als nur das Einkommen. Zugleich entstanden neue Unternehmen und Berufswege.',
    ),
  ],
  [
    'abwanderung',
    'Nach 1989 zogen viele Menschen aus Ostdeutschland in den Westen, allein in den vier Jahren nach der Einheit fast 1,4 Millionen. Vor allem Junge gingen.',
    multi(
      'Welche Folgen hatte die starke Abwanderung für viele ostdeutsche Regionen?',
      ['Die Bevölkerung wird im Durchschnitt älter', 'In manchen Orten fehlen vor allem junge Frauen'],
      ['Die Wohnungsnot nimmt überall stark zu', 'Die Einwohnerzahl wächst in allen Kleinstädten', 'Der Bedarf an Schulen steigt sprunghaft'],
      'Wegzug veränderte die Altersstruktur, Schulen und Wohnungen standen teils leer. Später zogen auch Menschen zurück oder neu zu.',
    ),
    'abwanderung',
  ],
  [
    'sichtweisen',
    'Dieselbe Zeit haben Menschen sehr verschieden erlebt. Alter, Beruf und Wohnort spielten dabei eine große Rolle.',
    source({
      mode: 'text',
      question: 'Markiere, was in den Erinnerungen an die Zeit nach 1990 als Gewinn und was als Verlust erscheint.',
      source: example('Rückblicke in einer Familie auf die 1990er Jahre', 2015),
      categories: ['Gewinn', 'Verlust'],
      segments: [
        { text: 'Endlich konnte ich den Beruf wählen, den ich wollte.', category: 'Gewinn' },
        { text: 'Mein Werk wurde geschlossen, und mit fünfzig fand ich nichts mehr.', category: 'Verlust' },
        { text: 'Damals zogen wir in den zweiten Stock.' },
        { text: 'Ich durfte reisen und sagen, was ich denke.', category: 'Gewinn' },
        { text: 'Meine Freunde sind fast alle weggezogen.', category: 'Verlust' },
      ],
      solution: 'Gewinn: Berufswahl, Reisen, Meinung. Verlust: Arbeit, Freunde.',
      explanation: 'Freiheitsgewinne und soziale Verluste konnten in derselben Familie zusammentreffen. Keine der Erfahrungen widerlegt die andere.',
    }),
  ],
  [
    'staaten',
    'Mit dem Ende des Kommunismus zerfielen mehrere Vielvölkerstaaten. Das geschah auf sehr verschiedene Weise.',
    match(
      'Ordne jedem Vorgang seine Beschreibung zu.',
      [
        ['Auflösung der Sowjetunion', 'Republiken werden unabhängig, Gründung der GUS'],
        ['Teilung der Tschechoslowakei', 'Friedliche Trennung in zwei Staaten'],
        ['Zerfall Jugoslawiens', 'Mehrere Kriege zwischen den Volksgruppen'],
        ['Deutsche Einheit', 'Zwei Staaten werden zu einem'],
      ],
      'Polen teilt sich in zwei Republiken',
      'Die Sowjetunion löste sich 1991 auf, die Tschechoslowakei teilte sich zum 1. Januar 1993, in Jugoslawien führte der Zerfall zu Kriegen.',
    ),
    'zerfall',
  ],
  [
    'etappen',
    'Nach dem Ende der Sowjetunion ordnete sich Europa neu. Manche Staaten suchten rasch den Anschluss an westliche Bündnisse.',
    timeline({
      mode: 'place',
      question: 'Lege die Ereignisse nach 1990 auf den Zeitstrahl.',
      axis: { min: 1988, max: 2008, step: 1, tickStep: 5 },
      events: [
        { label: 'Sowjetunion wird aufgelöst', year: 1991, tolerance: 1 },
        { label: 'Erste NATO-Beitritte aus dem Osten', year: 1999, tolerance: 2 },
        { label: 'Große Osterweiterung der EU', year: 2004, tolerance: 2 },
      ],
      solution: '1991, 1999, 2004',
      explanation: '1999 traten Polen, Tschechien und Ungarn der NATO bei. Am 1. Mai 2004 kamen zehn Staaten zur EU, acht davon aus Ostmittel- und Osteuropa.',
    }),
  ],
  [
    'kopenhagen',
    'Die Europäische Union legte 1993 in Kopenhagen fest, was Beitrittsländer erfüllen müssen. Damit gab sie dem Umbau eine Richtung.',
    classify(
      'Gehört das zu den Kopenhagener Kriterien?',
      ['Beitrittsbedingung', 'keine Bedingung'],
      [
        ['Stabile Demokratie und Rechtsstaat', 0],
        ['Schutz von Minderheiten', 0],
        ['Funktionsfähige Marktwirtschaft', 0],
        ['Gemeinsame Amtssprache mit den Nachbarn', 1],
        ['Vorherige Mitgliedschaft im Warschauer Pakt', 1],
        ['Fähigkeit, die Pflichten eines Mitglieds zu übernehmen', 0],
      ],
      'Verlangt wurden politische, wirtschaftliche und rechtliche Voraussetzungen. Die Aussicht auf Beitritt stützte in vielen Ländern die Reformen.',
    ),
    'kopenhagen',
  ],
  [
    'jugoslawien',
    'In Jugoslawien lebten mehrere Völker und Religionsgemeinschaften. 1991 erklärten Slowenien und Kroatien ihre Unabhängigkeit.',
    mc(
      'Was trug wesentlich dazu bei, dass der Zerfall Jugoslawiens in Kriegen endete?',
      'Nationalistische Politik und ungelöste Konflikte um Gebiete und Minderheiten',
      [
        'Ein Angriff der NATO, bevor sich irgendeine Republik losgesagt hatte',
        'Der gemeinsame Wunsch aller Republiken, den Staat zu erhalten',
        'Ein Streit allein über die Höhe der Zölle zwischen den Republiken',
      ],
      'Die neuen Grenzen folgten den Republiken, nicht den Wohngebieten der Völker. Die Kriege der 1990er Jahre forderten viele Opfer, auch unter Zivilisten.',
    ),
    'jugoslawien',
  ],
  [
    'reihenfolge',
    'Der Wandel im Osten Europas zog sich über Jahre hin. Einschnitte lassen sich zeitlich ordnen.',
    sort(
      'Ordne chronologisch (ältestes zuerst).',
      [
        'Unabhängigkeitserklärungen Sloweniens und Kroatiens',
        'Gründung der GUS in Minsk und Alma-Ata',
        'Teilung der Tschechoslowakei',
        'Kopenhagener Beitrittskriterien',
        'Beitritt Polens zur NATO',
        'Beitritt Polens zur Europäischen Union',
      ],
      'Juni 1991, Dezember 1991, Januar 1993, Juni 1993, 1999, 2004.',
    ),
  ],
  [
    'vergleich',
    'Der Umbau in Ostdeutschland verlief anders als in Polen oder Ungarn. Ostdeutschland kam in einen bestehenden Staat.',
    mc(
      'Was unterschied Ostdeutschland beim Umbau von anderen Ländern Ostmitteleuropas?',
      'Es übernahm Währung und Recht sofort und erhielt hohe Transferzahlungen',
      [
        'Es behielt die Planwirtschaft noch bis in die 2000er Jahre bei',
        'Es musste als Einziges ganz ohne Hilfe von außen auskommen',
        'Es begann mit dem Umbau erst viele Jahre nach seinen Nachbarn',
      ],
      'Die Einheit brachte Rechtssicherheit und Geld, aber auch einen schlagartigen Wettbewerb. Andere Länder konnten ihre Währung abwerten und Schritte selbst wählen.',
    ),
  ],
])

// ---------------------------------------------------------------------------
// Alltag der 1950er Jahre in beiden deutschen Staaten
// ---------------------------------------------------------------------------
const FUENFZIGER = topic('50er', 'Halbstarke', [
  [
    'idole',
    'In den 1950er Jahren kamen aus den USA neue Stars in Kino und Musik. Viele Jugendliche ahmten Kleidung und Frisuren nach.',
    match(
      'Ordne jedem Namen oder Begriff die passende Beschreibung zu.',
      [
        ['Elvis Presley', 'Rock-’n’-Roll-Sänger, ab 1958 Soldat in Hessen'],
        ['James Dean', 'Filmstar als Bild rebellischer Jugend'],
        ['Horst Buchholz', 'Hauptdarsteller im Film „Die Halbstarken“'],
        ['„Wunder von Bern“', 'Fußball-Weltmeisterschaft 1954 gewonnen'],
      ],
      'Erster Fernsehturm in Ost-Berlin',
      'Elvis war als US-Soldat in Friedberg stationiert. Der WM-Sieg von 1954 wurde in der Bundesrepublik zu einem Symbol neuen Selbstvertrauens.',
    ),
    ['idole', 'halbstarke'],
  ],
  [
    'halbstarke',
    'Zwischen 1956 und 1958 kam es nach Konzerten und Filmen mehrfach zu Krawallen. Die Presse fand dafür ein abwertendes Schlagwort.',
    write(
      'Wie nannte man in den 1950er Jahren abwertend auffällige Jugendliche, die sich am Rock ’n’ Roll orientierten? (ein Wort)',
      ['Halbstarke', 'Halbstarken', 'die Halbstarken', 'Halbstarker'],
      '„Halbstarke“ war ein Schlagwort der Erwachsenen. Es vermischte Rowdytum, Mode und Musikgeschmack.',
    ),
    'halbstarke',
  ],
  [
    'halbstarke-streit',
    'Erwachsene und Jugendliche stritten über Musik und Auftreten. Dahinter standen verschiedene Vorstellungen davon, wie man sich benimmt.',
    source({
      mode: 'text',
      question: 'Markiere Sätze aus Sicht der Erwachsenen und aus Sicht der Jugendlichen.',
      source: example('Streit am Küchentisch', 1957),
      categories: ['Sicht Erwachsener', 'Sicht Jugendlicher'],
      segments: [
        { text: 'Diese Urwaldmusik verdirbt den Anstand.', category: 'Sicht Erwachsener' },
        { text: 'Endlich eine Musik, die nicht wie ein Marsch klingt.', category: 'Sicht Jugendlicher' },
        { text: 'Die Suppe wird kalt.' },
        { text: 'Mit dieser Hose gehst du mir nicht ins Büro.', category: 'Sicht Erwachsener' },
        { text: 'Ihr habt eure Jugend im Krieg verbracht, wir wollen leben.', category: 'Sicht Jugendlicher' },
      ],
      solution: 'Erwachsene: Anstand, Hose. Jugendliche: neue Musik, anderes Leben.',
      explanation: 'Abwertende Wörter wie „Urwaldmusik“ zeigen die damaligen Vorurteile. Der Konflikt war auch ein Streit zwischen Generationen mit anderen Erfahrungen.',
    }),
  ],
  [
    'junge-gemeinde',
    'Die DDR wollte die Jugend eng an den Staat binden. In den evangelischen Jugendgruppen, der „Jungen Gemeinde“, trafen sich dagegen Jugendliche außerhalb des staatlichen Jugendverbands.',
    mc(
      'Was konnte Jugendlichen im Frühjahr 1953 drohen, die sich zur „Jungen Gemeinde“ bekannten?',
      'Sie konnten von der Oberschule verwiesen werden',
      [
        'Sie mussten statt zum Studium zu den Bausoldaten',
        'Sie erhielten zum Ausgleich leichter einen Studienplatz',
        'Sie wurden aus der Sowjetunion ausgewiesen',
      ],
      'Die SED stellte die Junge Gemeinde als staatsfeindlich dar. Mit dem „Neuen Kurs“ im Juni 1953 wurden die Maßnahmen wieder eingestellt.',
    ),
  ],
  [
    'west-ost-jugend',
    'Jugendliche wuchsen in beiden Staaten unter verschiedenen Bedingungen auf. Was die einen wählen konnten, war den anderen oft vorgegeben.',
    classify(
      'Eher typisch für die Bundesrepublik oder für die DDR der 1950er Jahre?',
      ['Bundesrepublik', 'DDR'],
      [
        ['Jugendzeitschriften mit Filmstars am Kiosk', 0],
        ['Ein einziger staatlich gelenkter Jugendverband', 1],
        ['Vormilitärische Übungen in einer staatlichen Organisation', 1],
        ['Jugendverbände verschiedener Kirchen und Parteien', 0],
        ['Westliche Musik gilt offiziell als Gefahr', 1],
        ['Anwerbung von Arbeitskräften aus Italien', 0],
      ],
      'Im Westen gab es mehr Wahl zwischen Angeboten, aber auch strenge Moralvorstellungen. In der DDR bestimmte die SED, was als richtig galt.',
    ),
    'anwerbung',
  ],
  [
    'wirtschaftswunder',
    'In der Bundesrepublik stiegen in den 1950er Jahren Produktion und Einkommen rasch. Viele Familien konnten sich nach den Mangeljahren wieder mehr leisten.',
    write(
      'Wie nennt man den raschen Wirtschaftsaufschwung der Bundesrepublik in den 1950er Jahren? (ein Wort)',
      ['Wirtschaftswunder', 'das Wirtschaftswunder'],
      'Vom „Wirtschaftswunder“ profitierten nicht alle gleich schnell. Der Aufschwung hatte auch Gründe wie Nachholbedarf, Aufbauhilfe und den wachsenden Welthandel.',
    ),
  ],
  [
    'ns-aufarbeitung',
    'In den ersten Nachkriegsjahren wollten viele über die NS-Zeit schweigen. Gegen Ende der 1950er Jahre änderte sich das allmählich.',
    cause(
      'Verbinde jedes Ereignis mit seiner Bedeutung für den Umgang mit der NS-Zeit.',
      [
        ['Prozess in Ulm gegen Angehörige eines Einsatzkommandos 1958', 'Die Öffentlichkeit erfährt von Massenmorden im Osten'],
        ['Zentrale Stelle in Ludwigsburg nimmt ihre Arbeit auf', 'Verbrechen werden nun planmäßig ermittelt'],
        ['Viele frühere Beamte kehren in den Dienst zurück', 'Belastete Personen arbeiten wieder im Staat'],
        ['Die DDR nennt sich antifaschistisch', 'Eigene Mitverantwortung wird dort wenig besprochen'],
      ],
      'Der Ulmer Prozess zeigte, wie viele Täter unbehelligt lebten. Die Zentrale Stelle entstand im Dezember 1958.',
    ),
    'ns-aufarbeitung',
  ],
  [
    'gleichberechtigung',
    'Das Grundgesetz erklärt Männer und Frauen für gleichberechtigt. Die alten Regeln im Familienrecht galten aber zunächst weiter.',
    source({
      mode: 'evidence',
      question: 'Markiere, was zeigt, dass auch nach 1949 noch alte Vorrechte und Rollenbilder galten.',
      source: example('Übersicht zum Familienrecht der Bundesrepublik', 2024),
      statement: 'Die Gleichberechtigung war 1949 im Familienrecht noch nicht verwirklicht.',
      segments: [
        { text: '1949 steht die Gleichberechtigung im Grundgesetz.' },
        { text: 'Erst 1958 tritt ein Gesetz in Kraft, das viele Vorrechte des Ehemanns streicht.', evidence: true },
        { text: 'Auch danach gilt die Haushaltsführung als erste Aufgabe der Ehefrau, bis 1977.', evidence: true },
        { text: 'Viele Familien wohnen in neuen Siedlungen.' },
      ],
      solution: 'Gesetz erst 1958, Leitbild der Hausfrau bis 1977',
      explanation: 'Das Gleichberechtigungsgesetz trat am 1. Juli 1958 in Kraft. Die Reform des Eherechts 1977 gab das Leitbild der Hausfrauenehe auf.',
    }),
    'eherecht',
  ],
  [
    'gastarbeit',
    'Mit dem Wirtschaftsaufschwung wurden in der Bundesrepublik Arbeitskräfte knapp. 1955 schloss die Regierung ein erstes Abkommen mit einem anderen Staat.',
    map({
      mode: 'select',
      map: 'europa-1956',
      question: 'Tippe das Land an, mit dem die Bundesrepublik 1955 das erste Anwerbeabkommen schloss.',
      regions: ['italien', 'spanien', 'griechenland', 'tuerkei', 'portugal', 'jugoslawien', 'oesterreich', 'frankreich'],
      targets: ['italien'],
      names: true,
      solution: 'Italien',
      explanation: 'Adenauers Regierung unterzeichnete das Abkommen am 20. Dezember 1955 in Rom. Spanien, Griechenland, die Türkei und weitere folgten ab 1960.',
    }),
    'anwerbung',
  ],
  [
    'zeitleiste',
    'Die 1950er Jahre brachten in kurzer Zeit viele Neuerungen. Sie betrafen Freizeit, Recht und Arbeit.',
    timeline({
      mode: 'place',
      question: 'Lege die Ereignisse der 1950er Jahre auf den Zeitstrahl.',
      axis: { min: 1950, max: 1962, step: 1, tickStep: 2 },
      events: [
        { label: 'Fußball-WM-Sieg in Bern', year: 1954, tolerance: 0 },
        { label: 'Bonn wirbt erstmals Gastarbeiter an', year: 1955, tolerance: 0 },
        { label: 'Krawalle nach Rock-’n’-Roll-Filmen', year: 1956, tolerance: 0 },
        { label: 'Gleichberechtigungsgesetz gilt', year: 1958, tolerance: 1 },
      ],
      solution: '1954, 1955, 1956, 1958',
      explanation: 'Der WM-Sieg war 1954, das Anwerbeabkommen mit Italien 1955, die großen Krawalle begannen 1956, das Gesetz trat 1958 in Kraft.',
    }),
    'anwerbung',
  ],
  [
    'reihenfolge',
    'Alltag und Politik lassen sich nicht trennen. Viele Neuerungen folgten auf politische Entscheidungen.',
    sort(
      'Ordne chronologisch (ältestes zuerst).',
      [
        'Gründung der Freien Deutschen Jugend',
        'Fernsehstart in Ost und West',
        'Volksaufstand in der DDR',
        'Anwerbeabkommen mit Italien',
        'Großkrawalle in Dortmund nach einem Film',
        'Gründung der Zentralen Stelle in Ludwigsburg',
      ],
      'FDJ 1946, Fernsehen Ende 1952, Juni 1953, Dezember 1955, Dezember 1956, Dezember 1958.',
    ),
    ['anwerbung', 'halbstarke'],
  ],
  [
    'konsum-ost',
    'In der DDR blieben manche Waren lange rationiert: Lebensmittelkarten gab es bis 1958. Die SED versprach, den Westen beim Verbrauch bald einzuholen.',
    mc(
      'Warum war beim Konsum der 1950er Jahre der Vergleich mit dem Westen für die SED heikel?',
      'Viele fanden das Angebot im Westen reizvoller und gingen dorthin',
      [
        'Im Westen gab es damals noch Lebensmittelkarten für alle Waren',
        'Niemand in der DDR erfuhr, wie die Menschen im Westen lebten',
        'Die Bundesrepublik hatte ihre Grenze für Flüchtende geschlossen',
      ],
      'Bis zum Mauerbau 1961 konnten Unzufriedene über West-Berlin gehen. Die Versorgung war deshalb eine politische Frage.',
    ),
  ],
  [
    'stalinstadt',
    'Die DDR baute in den 1950er Jahren neue Industrieorte. Ein Stahlwerk an der Oder erhielt eine ganz neue Wohnstadt, die 1953 den Namen Stalins bekam.',
    multi(
      'Was sollte eine neu gebaute Planstadt wie Stalinstadt (heute Teil von Eisenhüttenstadt) zeigen?',
      ['Den Aufbau der Schwerindustrie', 'Wohnen mit Schulen und Läden als Bild des Sozialismus'],
      ['Den Vorrang der Landwirtschaft vor jeder Industrie', 'Den freien Wettbewerb privater Bauherren', 'Die Trennung der Wirtschaft von jeder staatlichen Planung'],
      'Stalinstadt heißt heute Eisenhüttenstadt. Sie sollte vorführen, wie die neue Gesellschaft leben würde.',
    ),
  ],
  [
    'ho',
    'In der DDR gab es Grundnahrungsmittel lange nur begrenzt auf Lebensmittelkarten. Daneben entstanden staatliche Läden mit freiem Verkauf.',
    write(
      'Wie hieß die staatliche Ladenkette der DDR, in der man ab 1948 auch ohne Marken, aber zu viel höheren Preisen einkaufen konnte? (Abkürzung oder Name)',
      ['HO', 'H.O.', 'Handelsorganisation', 'die HO', 'HO-Laden', 'HO-Läden'],
      'Die Handelsorganisation (HO) wurde 1948 gegründet. Nach dem Ende der Lebensmittelkarten 1958 fiel der Preisunterschied weitgehend weg.',
    ),
  ],
  [
    'mentalitaet',
    'Viele Menschen hatten Krieg, Flucht und Hunger erlebt. Das prägte, was sie sich in den 1950er Jahren wünschten.',
    classify(
      '1950er Jahre: Welche Haltung passt, Wunsch nach Sicherheit oder Aufbruch zu Neuem?',
      ['Sicherheit und Ruhe', 'Aufbruch zu Neuem'],
      [
        ['„Keine Experimente“ als Wahlspruch', 0],
        ['Sparen für ein eigenes Heim', 0],
        ['Tanzen zu Rock ’n’ Roll', 1],
        ['Die Familie als Rückzugsort', 0],
        ['Jeans und neue Frisuren', 1],
        ['Die erste Urlaubsreise nach Italien', 1],
      ],
      'Beides gehörte zum Jahrzehnt. Der CDU-Spruch „Keine Experimente“ von 1957 sprach den Wunsch nach Stabilität an.',
    ),
  ],
])

// ---------------------------------------------------------------------------
// Alltag der 1970er Jahre in beiden deutschen Staaten
// ---------------------------------------------------------------------------
const SIEBZIGER = topic('70er', 'Ölpreiskrise', [
  [
    'oelkrise',
    'Im Herbst 1973 drosselten arabische Förderländer ihre Lieferungen, und Öl wurde sehr viel teurer. Die Bundesregierung griff deshalb zu ungewöhnlichen Schritten.',
    mc(
      'Was sollten die autofreien Sonntage 1973 bewirken?',
      'Treibstoff sparen und auf den Ernst der Versorgungslage aufmerksam machen',
      [
        'Die Zahl der schweren Unfälle an Wochenenden auf Dauer verringern',
        'Den Absatz ausländischer Autos zugunsten deutscher Werke bremsen',
        'Die Straßen an Sonntagen für Lastwagen und Güterverkehr frei machen',
      ],
      'Zwischen 25. November und 16. Dezember 1973 gab es vier Sonntage mit Fahrverbot. Die Krise zeigte, wie abhängig die Wirtschaft vom Öl war.',
    ),
    'oelkrise',
  ],
  [
    'krise-folgen',
    'Nach langen Jahren des Wachstums spürte die Bundesrepublik 1973 bis 1975 eine Krise. Sie hatte Folgen für viele Lebensbereiche.',
    cause(
      'Verbinde jede Entwicklung mit ihrer Folge.',
      [
        ['Erdöl wird plötzlich sehr teuer', 'Heizen und Fahren kosten mehr'],
        ['Betriebe verkaufen weniger', 'Die Arbeitslosigkeit steigt'],
        ['Die Regierung will den Arbeitsmarkt entlasten', 'Sie stoppt 1973 die Anwerbung im Ausland'],
        ['Zweifel am endlosen Wachstum wachsen', 'Umweltfragen gewinnen an Gewicht'],
      ],
      'Der Anwerbestopp trat am 23. November 1973 in Kraft. Viele Zugewanderte blieben und holten ihre Familien nach.',
    ),
    'anwerbestopp',
  ],
  [
    'bewegungen',
    'In den 1970er Jahren engagierten sich viele Menschen außerhalb der großen Parteien. Sie griffen Themen auf, die bisher wenig beachtet waren.',
    match(
      'Ordne jedem Anliegen ein Beispiel zu.',
      [
        ['Umweltbewegung', 'Protest gegen das Kernkraftwerk in Wyhl'],
        ['Frauenbewegung', 'Kampf um Selbstbestimmung und Gleichstellung'],
        ['Friedensbewegung', 'Widerspruch gegen neue Atomraketen'],
        ['Dritte-Welt-Bewegung', 'Einsatz für gerechteren Handel mit ärmeren Ländern'],
      ],
      'Forderung nach Wiedereinführung der Monarchie',
      'In Wyhl am Kaiserstuhl besetzten Menschen 1975 den Bauplatz. Aus solchen Bewegungen ging 1980 die Partei „Die Grünen“ hervor.',
    ),
  ],
  [
    'anwerbestopp',
    'Seit 1955 hatte die Bundesrepublik Arbeitskräfte aus dem Ausland angeworben. In der Krise von 1973 beendete die Regierung diese Anwerbung.',
    source({
      mode: 'text',
      question: 'Anwerbestopp 1973: Markiere, was für die Regierung ein Grund war und was eine Folge für die Zugewanderten.',
      source: example('Schulbuchtext zum Anwerbestopp', 2020),
      categories: ['Grund der Regierung', 'Folge für Zugewanderte'],
      segments: [
        { text: 'Die Wirtschaftskrise ließ weniger Arbeitskräfte nötig erscheinen.', category: 'Grund der Regierung' },
        { text: 'Wer ausreiste, durfte oft nicht zum Arbeiten zurückkehren.', category: 'Folge für Zugewanderte' },
        { text: 'Die Regelung stammt aus dem November 1973.' },
        { text: 'Man wollte den Arbeitsmarkt entlasten.', category: 'Grund der Regierung' },
        { text: 'Viele entschieden sich zu bleiben und holten die Familie nach.', category: 'Folge für Zugewanderte' },
      ],
      solution: 'Gründe: Krise, Entlastung. Folgen: keine Rückkehr zur Arbeit, Familiennachzug.',
      explanation: 'Der Stopp sollte die Zuwanderung begrenzen. Er förderte aber auch, dass aus befristeter Arbeit ein dauerhaftes Leben in Deutschland wurde.',
    }),
    'anwerbestopp',
  ],
  [
    'eherecht',
    'Seit den 1970er Jahren wurden Regeln für Ehe und Familie in der Bundesrepublik geändert. Ein Gesetz trat 1977 in Kraft.',
    source({
      mode: 'evidence',
      question: 'Markiere, was im Vergleich zu früher die gleiche Stellung beider Ehepartner zeigt.',
      source: example('Informationsblatt zum neuen Eherecht', 1977),
      statement: 'Das neue Eherecht gibt kein festes Rollenbild mehr vor.',
      segments: [
        { text: 'Die Eheleute regeln die Haushaltsführung in gegenseitigem Einvernehmen.', evidence: true },
        { text: 'Beide dürfen erwerbstätig sein.', evidence: true },
        { text: 'Das Informationsblatt kostet nichts.' },
        { text: 'Anträge gibt es beim Amt der Stadt.' },
      ],
      solution: 'Haushalt im Einvernehmen, Erwerbstätigkeit für beide',
      explanation: 'Vorher galt: Die Frau führt den Haushalt und darf arbeiten, soweit sich das damit vereinbaren lässt.',
    }),
    'eherecht70',
  ],
  [
    'raf',
    'In den 1970er Jahren verübte die Gruppe „Rote Armee Fraktion“ (RAF) Anschläge, Entführungen und Morde. Der Höhepunkt war der Herbst 1977.',
    mc(
      'Welche schwierige Frage stellte der Terrorismus der 1970er Jahre an den Rechtsstaat?',
      'Wie schützt man Sicherheit, ohne Freiheitsrechte zu sehr einzuschränken',
      [
        'Wie sichert man die Ölversorgung, ohne von wenigen Ländern abzuhängen',
        'Wie nähert man sich dem Osten an, ohne die Verbündeten zu verlieren',
        'Wie begrenzt man die Zuwanderung, ohne der Wirtschaft zu schaden',
      ],
      'Der Staat beschloss neue Sicherheitsgesetze und baute die Fahndung aus. Kritiker warnten vor Überwachung; die Opfer und ihre Familien litten schwer.',
    ),
    'raf',
  ],
  [
    'hauptaufgabe',
    'Nach dem Wechsel an der Spitze der SED 1971 gab die Partei eine neue Richtung vor. Wirtschaft und soziale Leistungen sollten zusammengehören.',
    write(
      'Unter welchem Staats- und Parteichef galt ab 1971 die „Einheit von Wirtschafts- und Sozialpolitik“? (Nachname)',
      ['Honecker', 'Erich Honecker'],
      'Erich Honecker löste Walter Ulbricht 1971 ab. Mehr Wohnungen und Sozialleistungen sollten die Menschen an den Staat binden.',
    ),
    'honecker',
  ],
  [
    'wohnungsbau',
    'Die SED beschloss 1973 ein großes Bauprogramm. Am Rand vieler Städte entstanden neue Viertel in Fertigteilbauweise.',
    multi(
      'Was machte die neuen Plattenbauwohnungen in der DDR für viele Familien attraktiv?',
      ['Bad und Zentralheizung in der Wohnung', 'Niedrige, staatlich gestützte Mieten'],
      ['Freie Wahl jedes Grundrisses durch den Mieter', 'Sofortiger Einzug ohne jede Wartezeit', 'Privater Garten hinter jeder Wohnung'],
      'Das Programm sollte die Wohnungsfrage bis 1990 lösen. Altbauten in den Innenstädten verfielen dagegen oft.',
    ),
    'wohnungsbau',
  ],
  [
    'intershop',
    'Seit 1974 durften DDR-Bürger westliche Währungen besitzen. In besonderen Läden gab es damit Waren, die sonst fehlten.',
    source({
      mode: 'text',
      question: 'Läden für Westgeld in der DDR: Markiere, was für den Staat ein Vorteil war und was für Unmut sorgte.',
      source: example('Gedanken über den Intershop', 1978),
      categories: ['Vorteil für den Staat', 'Grund für Unmut'],
      segments: [
        { text: 'So landen die begehrten Devisen in der Staatskasse.', category: 'Vorteil für den Staat' },
        { text: 'Wer keine Verwandten im Westen hat, steht draußen.', category: 'Grund für Unmut' },
        { text: 'Der Laden liegt neben dem Bahnhof.' },
        { text: 'Mit dem Gewinn lassen sich Einfuhren bezahlen.', category: 'Vorteil für den Staat' },
        { text: 'Unser eigenes Geld ist offenbar weniger wert.', category: 'Grund für Unmut' },
      ],
      solution: 'Staat: Devisen, Einfuhren. Unmut: Ungleichheit, schwaches eigenes Geld.',
      explanation: 'Die Läden brachten harte Währung, schufen aber eine Zweiklassengesellschaft beim Einkaufen.',
    }),
    'intershop',
  ],
  [
    'nischen',
    'Der westdeutsche Vertreter in Ost-Berlin, Günter Gaus, beschrieb die DDR als eine Gesellschaft mit vielen privaten Rückzugsräumen. Familie, Freunde und Garten gehörten dazu.',
    write(
      'Günter Gaus, Vertreter Bonns in Ost-Berlin, beschrieb, wie sich viele Menschen in der DDR ins Private zurückzogen. Welches Wort prägte er? Ergänze: „…gesellschaft“.',
      ['Nischengesellschaft', 'Nischen', 'Nische', 'Nischen-Gesellschaft'],
      'In der „Nischengesellschaft“ konnte man sich dem Druck teilweise entziehen, ohne offen zu widersprechen. Historiker diskutieren, wie frei diese Räume waren.',
    ),
    'nischen',
  ],
  [
    'ost-west-alltag',
    'Beide deutschen Staaten erlebten in den 1970er Jahren Veränderungen, aber auf unterschiedliche Weise. Wer vergleicht, fragt danach, wer diese Veränderungen anstoßen konnte.',
    classify(
      'Bundesrepublik oder DDR? Ordne zu.',
      ['Bundesrepublik', 'DDR'],
      [
        ['Wahlrecht ab 18 nach einer Verfassungsänderung 1970', 0],
        ['Jugendgesetz verpflichtet auf den Sozialismus', 1],
        ['Vier Sonntage mit Fahrverbot', 0],
        ['Einkauf mit Westgeld in Sonderläden', 1],
        ['Ein Bauprogramm der Einheitspartei', 1],
        ['Protest auf einem Bauplatz für ein Kernkraftwerk', 0],
      ],
      'Im Westen prägten öffentliche Debatten und Initiativen das Jahrzehnt, in der DDR Vorgaben der SED und private Ausweichräume.',
    ),
  ],
  [
    'jugendgesetz',
    'Die DDR gab sich 1974 ein Jugendgesetz. Es beschreibt, was der Staat von jungen Menschen erwartete.',
    source({
      mode: 'evidence',
      question: 'DDR-Jugendpolitik: Markiere die Stelle, die zeigt, dass der Staat Jugendliche auch abschirmen wollte.',
      source: original('Volkskammer der DDR', 'Jugendgesetz, § 6', 1974, 'Gesetz vom 28. Januar 1974, Auszüge'),
      statement: 'Unerwünschte Einflüsse sollten von Jugendlichen ferngehalten werden.',
      segments: [
        { text: '„Die Jugend achtet die Gesetze der Deutschen Demokratischen Republik […]“' },
        { text: '„[…] vermitteln der Jugend Kenntnisse über Staat, Demokratie und Recht im Sozialismus.“' },
        { text: '„[…] gewährleisten den wirksamen Schutz der Jugendlichen vor allen Einflüssen, die ihre Entwicklung zu sozialistischen Persönlichkeiten gefährden.“', evidence: true },
      ],
      solution: 'Der Satz über den Schutz vor gefährdenden Einflüssen',
      explanation: 'Was als gefährdend galt, bestimmte die Führung. Darunter fielen oft westliche Medien und Moden.',
    }),
    'jugendgesetz',
  ],
  [
    'etappen',
    'Die 1970er Jahre lassen sich an einigen Einschnitten gliedern. Manche betreffen den Westen, andere den Osten.',
    timeline({
      mode: 'place',
      question: 'Lege die Ereignisse der 1970er Jahre auf den Zeitstrahl.',
      axis: { min: 1968, max: 1982, step: 1, tickStep: 2 },
      events: [
        { label: 'Honecker übernimmt die SED', year: 1971, tolerance: 1 },
        { label: 'Ölkrise und Fahrverbote', year: 1973, tolerance: 0 },
        { label: 'Bauplatzbesetzung in Wyhl', year: 1975, tolerance: 1 },
        { label: 'Terror im „Deutschen Herbst“', year: 1977, tolerance: 1 },
        { label: 'Gründung der Grünen', year: 1980, tolerance: 1 },
      ],
      solution: '1971, 1973, 1975, 1977, 1980',
      explanation: 'Die Reihe zeigt Wechsel an der Macht, Krise, Protest, Terror und eine neue Partei.',
    }),
    'honecker',
  ],
  [
    'reihenfolge',
    'Viele Neuerungen der 1970er Jahre folgten rasch aufeinander. Die zeitliche Ordnung zeigt, was Ursache und was Reaktion sein konnte.',
    sort(
      'Ordne chronologisch (ältestes zuerst).',
      [
        'Senkung des Wahlalters auf 18 Jahre',
        'VIII. Parteitag der SED',
        'Anwerbestopp für ausländische Arbeitskräfte',
        'Jugendgesetz der DDR',
        'Neues Eherecht in der Bundesrepublik tritt in Kraft',
        'Gründung der Partei „Die Grünen“',
      ],
      '1970, 1971, November 1973, Januar 1974, Juli 1977, Januar 1980.',
    ),
  ],
  [
    'reisen',
    'Mitte der 1970er Jahre reisten viele Westdeutsche ins Ausland. DDR-Bürger durften meist nur in Staaten des Ostblocks fahren.',
    map({
      mode: 'select',
      map: 'europa-1956',
      question: 'Tippe die Staaten an, die zum Ostblock gehörten und DDR-Bürgern als Reiseziele eher offenstanden (Grenzen gelten auch für die 1970er).',
      regions: ['tschechoslowakei', 'ungarn', 'bulgarien', 'italien', 'spanien', 'frankreich', 'oesterreich', 'griechenland'],
      targets: ['tschechoslowakei', 'ungarn', 'bulgarien'],
      names: true,
      solution: 'Tschechoslowakei, Ungarn, Bulgarien',
      explanation: 'Der Balaton in Ungarn und die Schwarzmeerküste Bulgariens waren beliebt. Reisen in westliche Länder waren meist nur Rentnern oder in dringenden Familienfällen erlaubt.',
    }),
  ],
])

// ---------------------------------------------------------------------------
// Alltag zur Friedlichen Revolution und im geeinten Deutschland (Schwerpunkt Sachsen)
// ---------------------------------------------------------------------------
const REVOLUTION = topic('revolution', 'Friedliche Revolution', [
  [
    'orte',
    'Im Oktober 1989 gingen in mehreren sächsischen Städten viele Menschen auf die Straße. Die Proteste verliefen jeweils etwas anders.',
    match(
      'Ordne jeder Stadt oder jedem Ort das passende Geschehen zu.',
      [
        ['Plauen, 7. Oktober', 'Erste Großdemonstration, Wasserwerfer der Feuerwehr'],
        ['Dresden, 8. Oktober', 'Eingekesselte wählen Vertreter zum Gespräch'],
        ['Leipzig, 9. Oktober', 'Schätzungsweise 70 000 ziehen um den Ring'],
        ['Berlin, 4. November', 'Genehmigte Großkundgebung auf dem Alexanderplatz'],
      ],
      'Freie Wahl zur Volkskammer',
      'In Plauen vermittelte Superintendent Küttler, in Dresden entstand die „Gruppe der 20“, in Leipzig blieb der Einsatz aus. Am 4. November sprachen über 20 Rednerinnen und Redner.',
    ),
    'oktober',
  ],
  [
    'route',
    'Binnen drei Tagen setzten sich Anfang Oktober in Sachsen Entwicklungen in Gang. Jede Stadt trug auf eigene Weise dazu bei.',
    map({
      mode: 'route',
      map: 'sachsen',
      question: 'Verbinde die Orte in der zeitlichen Folge der großen Ereignisse vom 7. bis 9. Oktober 1989.',
      places: ['plauen', 'dresden', 'leipzig', 'bautzen', 'chemnitz'],
      route: ['plauen', 'dresden', 'leipzig'],
      solution: 'Plauen (7.10.), Dresden (8.10.), Leipzig (9.10.)',
      explanation: 'Zuerst Plauen, am Tag darauf Dresden, dann Leipzig. In der öffentlichen Erinnerung steht oft nur Leipzig, als erste Großdemonstration gilt aber die in Plauen.',
    }),
    'oktober',
  ],
  [
    'wahlfaelschung',
    'Am 7. Mai 1989 fanden in der DDR Kommunalwahlen statt. Bürgergruppen beobachteten erstmals in vielen Orten die Auszählung.',
    mc(
      'Warum schadete die Kommunalwahl in der DDR im Mai 1989 dem Ansehen der SED besonders?',
      'Die Beobachtungen belegten, dass das amtliche Ergebnis gefälscht war',
      [
        'Die SED verlor nach amtlicher Zählung deutlich die Mehrheit',
        'Die Wahl wurde erstmals mit mehreren freien Listen durchgeführt',
        'Die Regierung veröffentlichte überhaupt kein Ergebnis',
      ],
      'Offiziell stimmten fast 99 Prozent den Einheitslisten zu. Die Gegenzählungen zeigten deutlich mehr Gegenstimmen und wurden zum Anlass für Proteste.',
    ),
    'wahl-mai',
  ],
  [
    'neues-forum-text',
    'Am 9./10. September 1989 gründete sich bei Berlin eine neue Bürgerbewegung. Ihr Aufruf „Aufbruch 89“ suchte den öffentlichen Dialog.',
    source({
      mode: 'text',
      question: 'Markiere im Aufruf, was den Zustand beschreibt und was gewünscht wird.',
      source: original('Erstunterzeichner des Neuen Forums', 'Aufruf „Aufbruch 89 – Neues Forum“', 1989, 'September 1989, Auszüge'),
      categories: ['Zustand', 'Wunsch'],
      segments: [
        { text: '„In unserem Lande ist die Kommunikation zwischen Staat und Gesellschaft offensichtlich gestört.“', category: 'Zustand' },
        { text: '„Wir wollen Spielraum für wirtschaftliche Initiative, aber keine Entartung in eine Ellenbogengesellschaft.“', category: 'Wunsch' },
        { text: '„Für eine solche übergreifende Initiative wählen wir den Namen NEUES FORUM.“' },
        { text: '„In Staat und Wirtschaft funktioniert der Interessenausgleich zwischen den Gruppen und Schichten nur mangelhaft.“', category: 'Zustand' },
        { text: '„Wir wollen geordnete Verhältnisse aber keine Bevormundung.“', category: 'Wunsch' },
      ],
      solution: 'Zustand: gestörte Kommunikation, mangelhafter Ausgleich. Wunsch: Initiative ohne Ellenbogen, Ordnung ohne Bevormundung.',
      explanation: 'Der Aufruf forderte nicht die Abschaffung der DDR, sondern Reformen durch Gespräch. Das Ministerium des Innern erklärte die Vereinigung zunächst für staatsfeindlich.',
    }),
    'neues-forum',
  ],
  [
    'gewaltfrei',
    'Am 9. Oktober 1989 fürchteten viele in Leipzig ein gewaltsames Eingreifen. Sechs Persönlichkeiten, darunter der Dirigent Kurt Masur und drei SED-Bezirkssekretäre, verfassten einen Aufruf.',
    source({
      mode: 'evidence',
      question: 'Markiere, was die Verfasser zusagten und worum sie baten, um die Lage zu beruhigen.',
      source: original('Aufruf der Sechs', 'Verlesen über den Leipziger Stadtfunk', 1989, '9. Oktober 1989, Auszüge'),
      statement: 'Die Verfasser versprachen etwas und baten um etwas.',
      segments: [
        { text: '„Unsere gemeinsame Sorge und Verantwortung haben uns heute zusammengeführt. […]“' },
        { text: '„Wir alle brauchen einen freien Meinungsaustausch über die Weiterführung des Sozialismus in unserem Land.“' },
        { text: '„Deshalb versprechen die Genannten heute allen Bürgern, ihre ganze Kraft und Autorität dafür einzusetzen, dass dieser Dialog nicht nur im Bezirk Leipzig, sondern auch mit unserer Regierung geführt wird.“', evidence: true },
        { text: '„Wir bitten Sie dringend um Besonnenheit, damit der friedliche Dialog möglich wird.“', evidence: true },
      ],
      solution: 'Zusage eines Dialogs und Bitte um Besonnenheit',
      explanation: 'Die Einsatzkräfte griffen an diesem Abend nicht ein. Warum, ist bis heute nicht abschließend geklärt; entschieden wurde auf Leipziger Ebene.',
    }),
    'leipzig-aufruf',
  ],
  [
    'gruende-gewaltlos',
    'Am 9. Oktober blieb es in Leipzig ruhig. Historiker nennen mehrere Gründe, die zusammenwirkten.',
    multi(
      'Was trug zum friedlichen Verlauf der Demonstration am 9. Oktober 1989 in Leipzig bei?',
      ['Demonstrierende riefen „Keine Gewalt!“ und blieben diszipliniert', 'Die große Menge überraschte die Verantwortlichen'],
      ['Die NATO schickte Truppen in die Stadt', 'Die SED-Führung hatte die Demonstration ausdrücklich genehmigt', 'Die Stasi war bereits vollständig aufgelöst'],
      'Die Zahl der Teilnehmenden übertraf die Erwartungen. Kerzen, der Ruf nach Gewaltlosigkeit und Appelle von Kirchen und Bürgern wirkten mit.',
    ),
    'leipzig-frieden',
  ],
  [
    'etappen',
    'Zwischen September 1989 und März 1990 folgten die Ereignisse sehr schnell. Manche wirken erst im Zusammenhang verständlich.',
    timeline({
      mode: 'place',
      question: 'Lege die Ereignisse auf den Zeitstrahl.',
      axis: { unit: 'date', min: '1989-07-01', max: '1990-05-31', step: 'month' },
      events: [
        { label: 'Aufruf des Neuen Forums', date: '1989-09-01', tolerance: 0 },
        { label: 'Friedliche Demonstration in Leipzig', date: '1989-10-01', tolerance: 0 },
        { label: 'Zentraler Runder Tisch beginnt', date: '1989-12-01', tolerance: 0 },
        { label: 'Stasi-Zentrale in Berlin besetzt', date: '1990-01-01', tolerance: 0 },
        { label: 'Freie Volkskammerwahl', date: '1990-03-01', tolerance: 0 },
      ],
      solution: 'September, Oktober, Dezember 1989, Januar und März 1990',
      explanation: 'Der Runde Tisch begann am 7. Dezember 1989, die Berliner Zentrale wurde am 15. Januar 1990 besetzt, gewählt wurde am 18. März.',
    }),
    'etappen',
  ],
  [
    'runder-tisch',
    'Ab Dezember 1989 saßen am Zentralen Runden Tisch in Berlin Vertreter der alten Parteien und neuer Gruppen. Kirchenvertreter moderierten ohne Stimmrecht.',
    classify(
      'Ordne die Beteiligten am Zentralen Runden Tisch zu.',
      ['bisherige Staatsparteien und Verbände', 'neue Gruppen', 'Moderation'],
      [
        ['SED/PDS', 0],
        ['Neues Forum', 1],
        ['Demokratie Jetzt', 1],
        ['Ost-CDU', 0],
        ['Vertreter der Kirchen', 2],
        ['Freier Deutscher Gewerkschaftsbund', 0],
      ],
      'Die Zahl der Sitze war zwischen Reformkräften und alten Organisationen ausgeglichen. So kontrollierte der Runde Tisch die Regierung Modrow und bereitete die freie Wahl vor.',
    ),
    'rundertisch',
  ],
  [
    'stasi-akten',
    'Am 4. Dezember 1989 besetzten Bürgerinnen und Bürger in Erfurt als Erste eine Dienststelle der Staatssicherheit. In den folgenden Wochen geschah Ähnliches in vielen weiteren Städten.',
    mc(
      'Warum besetzten Bürgerinnen und Bürger die Stasi-Dienststellen?',
      'Sie wollten die Vernichtung von Unterlagen stoppen und sie sichern',
      [
        'Sie wollten die Akten an die Parteiführung zurückgeben',
        'Sie wollten die Behörde unter neuem Namen weiterführen',
        'Sie wollten alle Unterlagen sofort im Feuer beseitigen',
      ],
      'Die Staatssicherheit hatte begonnen, Akten zu vernichten. Die gesicherten Unterlagen ermöglichten später Aufklärung.',
    ),
    'stasi-besetzung',
  ],
  [
    'mauer-nacht',
    'Am Abend des 9. November 1989 las Günter Schabowski in einer Pressekonferenz eine neue Reiseregelung vor. Kurz darauf drängten sich viele Menschen an den Grenzübergängen.',
    mc(
      'Was hatte die DDR-Führung mit der Reiseregelung vom 9. November 1989 eigentlich geplant?',
      'Eine geordnete Ausreise ab dem nächsten Tag, mit Visum',
      [
        'Den sofortigen Abriss der Sperranlagen noch in derselben Nacht',
        'Freie Ausreise allein für Menschen im Rentenalter',
        'Eine Volksabstimmung über die Öffnung im folgenden Jahr',
      ],
      'Die Befehle für die Grenzer sollten erst am 10. November vorliegen. Weil Schabowski „sofort, unverzüglich“ sagte, überholte der Andrang den Plan.',
    ),
    'mauer',
  ],
  [
    'alltag-wandel',
    'Nach 1990 änderte sich für viele Menschen in Ostdeutschland fast alles gleichzeitig. Freiheit und soziale Sicherheit erlebten sie oft als Spannung.',
    classify(
      'Leben in Ostdeutschland nach 1989/90: Was brachte mehr Freiheit, was bedeutete Unsicherheit?',
      ['mehr Freiheit', 'neue Unsicherheit'],
      [
        ['Überallhin reisen können', 0],
        ['Den Arbeitsplatz verlieren', 1],
        ['Ohne Angst die Meinung sagen', 0],
        ['Sorge vor stark steigenden Mieten', 1],
        ['Zwischen Zeitungen und Parteien wählen', 0],
        ['Berufsabschlüsse neu anerkennen lassen', 1],
      ],
      'Beides gehört zur Erfahrung. Wer nur eine Seite nennt, gibt das Bild verkürzt wieder.',
    ),
  ],
  [
    'reihenfolge',
    'Der Herbst 1989 begann mit Fluchten und endete mit Verhandlungen. Die Reihenfolge zeigt, wie Protest und Krise zusammenhingen.',
    sort(
      'Ordne chronologisch (ältestes zuerst).',
      [
        'Kommunalwahl mit Gegenzählungen',
        'Ungarn öffnet die Grenze nach Österreich',
        'Gewalt bei Protesten zum Republikgeburtstag',
        'Honecker wird abgelöst',
        'Öffnung der Berliner Mauer',
        'Beginn des Zentralen Runden Tisches',
      ],
      'Mai, September, 7. Oktober, 18. Oktober, 9. November und 7. Dezember 1989.',
    ),
  ],
  [
    'rufe',
    'Auf den Demonstrationen änderten sich die Rufe mit der Zeit. Sie zeigen, wofür Menschen eintraten.',
    source({
      mode: 'text',
      question: 'Welche Rufe fordern Mitbestimmung, welche die Einheit?',
      source: example('Notizen über Sprechchöre in Sachsen', 1989),
      categories: ['Mitbestimmung', 'Einheit'],
      segments: [
        { text: '„Wir sind das Volk!“', category: 'Mitbestimmung' },
        { text: '„Freie Wahlen jetzt!“', category: 'Mitbestimmung' },
        { text: '„Deutschland einig Vaterland!“', category: 'Einheit' },
        { text: '„Wir sind ein Volk!“', category: 'Einheit' },
        { text: '„Es regnet schon wieder.“' },
      ],
      solution: 'Mitbestimmung: „Wir sind das Volk“, freie Wahlen. Einheit: „einig Vaterland“, „ein Volk“.',
      explanation: 'Aus dem Verlangen nach Reformen wurde bei vielen nach dem Mauerfall der Wunsch nach der Einheit. Nicht alle Bürgerrechtler wollten das so rasch.',
    }),
  ],
  [
    'gruppe20',
    'Am 8. Oktober 1989 wählten Demonstrierende in der Dresdner Innenstadt Vertreter für Gespräche mit dem Oberbürgermeister. Zwei Kapläne hatten zuvor mit der Volkspolizei geredet.',
    write(
      'Im Oktober 1989 wählten Demonstrierende in Dresden Vertreter, die mit dem Oberbürgermeister sprachen. Unter welchem Namen wurde diese Vertretung bekannt? („Gruppe der …“, gib die Zahl an)',
      ['20', 'Gruppe der 20', 'Gruppe der Zwanzig', 'zwanzig'],
      'Die „Gruppe der 20“ führte am 9. Oktober erste Gespräche. Damit begann in Dresden der Dialog zwischen Bürgern und Stadtverwaltung.',
    ),
    'gruppe20',
  ],
  [
    'nachwirkung',
    'Erinnerungen an 1989 und die Zeit danach unterscheiden sich. Auch Familien aus derselben Stadt erzählen Verschiedenes.',
    mc(
      'Wie geht man am besten mit unterschiedlichen Erinnerungen an die Jahre 1989/90 um?',
      'Sie vergleichen und fragen, wer was erlebt hat und warum',
      [
        'Die Erinnerung übernehmen, die am häufigsten erzählt wird',
        'Alle Erinnerungen verwerfen, weil sie nicht übereinstimmen',
        'Nur Berichte gelten lassen, die viele Jahre später entstanden',
      ],
      'Persönliche Erinnerungen sind wertvolle, aber begrenzte Zeugnisse. Erst der Vergleich mit anderen Quellen ergibt ein breiteres Bild.',
    ),
  ],
  [
    'foto-alexanderplatz',
    'Am 4. November 1989 riefen Kunst- und Kulturschaffende zu einer genehmigten Kundgebung in Ost-Berlin auf. Sehr viele Menschen brachten selbst gemachte Schilder mit.',
    source({
      mode: 'image',
      question: 'Deute das Foto vom 4. November 1989: Ordne jedem Punkt die passende Deutung zu.',
      source: original('Bernd Settnik (ADN)', 'Demonstration am 4. November 1989 in Ost-Berlin', 1989, 'Bundesarchiv, Bild 183-1989-1104-437'),
      image: { src: '/history/ge-k10p9-alexanderplatz-1989.jpg', alt: 'Farbfoto: Eine dicht gedrängte Menschenmenge mit Schildern wie „Freie Presse für freie Menschen“, „Artikel 27“ und „Lasst euch nicht verwenden“.', attribution: 'Bundesarchiv, Bild 183-1989-1104-437 / Bernd Settnik / CC-BY-SA 3.0', width: 490, height: 330 },
      points: [
        { x: 59, y: 40, meaning: 'Die Zensur der Medien soll enden', detail: 'Gelbes Spruchband: „Freie Presse für freie Menschen“' },
        { x: 19, y: 54, meaning: 'Man beruft sich auf ein Recht aus der Verfassung', detail: 'Hochkant getragenes Schild: „Artikel 27“' },
        { x: 91, y: 62, meaning: 'Misstrauen gegen die „Wende“ der neuen SED-Spitze', detail: 'Wortspiel: „Lasst euch nicht ver-wenden“' },
      ],
      distractors: ['Die Menge verlangt die Rückkehr zur Monarchie'],
      solution: 'Ende der Zensur, Berufung auf die Verfassung, Misstrauen gegen die „Wende“',
      explanation: 'Artikel 27 der DDR-Verfassung sicherte auf dem Papier die freie Meinungsäußerung zu. Von einer „Wende“ sprach im Oktober 1989 der neue SED-Chef Egon Krenz; viele trauten dem nicht.',
    }),
    'alexanderplatz',
  ],
])

// ---------------------------------------------------------------------------
// Alltag in der DDR (60er und 80er Jahre)
// ---------------------------------------------------------------------------
const ALLTAG_DDR = topic('alltag-ddr', 'Deutsche Demokratische Republik', [
  [
    'begriffe',
    'Der Alltag in der DDR hatte eigene Wörter. Viele bezeichnen Einrichtungen, die Arbeit, Versorgung oder Freizeit regelten.',
    match(
      'Ordne jedem Begriff die passende Erklärung zu.',
      [
        ['Kombinat', 'Zusammenschluss mehrerer Betriebe'],
        ['Brigade', 'Arbeitsgruppe mit gemeinsamem Plan'],
        ['Eingabe', 'Beschwerde oder Bitte an eine staatliche Stelle'],
        ['Datsche', 'Wochenendhaus im Grünen'],
      ],
      'Von der Partei unabhängige Gewerkschaft',
      'Die Gewerkschaft FDGB war nicht unabhängig. Eingaben waren eine wichtige, aber vom Staat abhängige Möglichkeit, sich zu beschweren.',
    ),
  ],
  [
    'planwirtschaft',
    'In der DDR bestimmten staatliche Pläne, was erzeugt wurde. Trotz Vollbeschäftigung fehlte im Laden öfter etwas.',
    cause(
      'Verbinde jede Ursache mit ihrer Folge im Alltag.',
      [
        ['Betriebe erfüllen Mengenvorgaben statt Kundenwünsche', 'Manche Waren liegen im Regal, andere fehlen'],
        ['Preise für Grundnahrungsmittel werden niedrig gehalten', 'Der Staat muss hohe Zuschüsse zahlen'],
        ['Begehrte Waren sind knapp', 'Menschen stehen an oder tauschen untereinander'],
        ['Jedem wird eine Arbeitsstelle zugesichert', 'In manchen Betrieben gibt es mehr Personal als nötig'],
      ],
      'Sicherheit und Mangel lagen nah beieinander. „Beziehungen“ halfen oft, an Ware oder Handwerker zu kommen.',
    ),
  ],
  [
    'trabant',
    'Autos wurden in der DDR zugeteilt, und man musste lange darauf warten. Der bekannteste Kleinwagen kam aus Zwickau.',
    write(
      'Wie hieß der in Zwickau gebaute Kleinwagen der DDR?',
      ['Trabant', 'Trabi', 'der Trabant', 'Trabbi'],
      'Der Trabant wurde in Zwickau gebaut. Weil man lange warten musste, waren sogar gebrauchte Wagen sehr gefragt.',
    ),
    'trabant',
  ],
  [
    'sachsen-karte',
    'In Sachsen lagen wichtige Industriestandorte der DDR. Autos und Textilien kamen auch aus dieser Region.',
    map({
      mode: 'select',
      map: 'sachsen',
      question: 'Tippe die Stadt an, in der der Trabant gebaut wurde.',
      places: ['zwickau', 'leipzig', 'dresden', 'bautzen', 'torgau', 'meissen'],
      targets: ['zwickau'],
      names: true,
      solution: 'Zwickau',
      explanation: 'In Zwickau hatte das Werk Sachsenring seinen Sitz.',
    }),
    'trabant',
  ],
  [
    'westfernsehen',
    'Viele Menschen in der DDR sahen abends westliche Sender. Für eine Gegend um Dresden gab es deshalb einen spöttischen Namen: „Tal der Ahnungslosen“.',
    mc(
      'Was war mit dem spöttischen Namen „Tal der Ahnungslosen“ gemeint?',
      'Dort ließ sich Westfernsehen kaum oder gar nicht empfangen',
      [
        'Dort erschienen die Zeitungen der DDR erst Tage später',
        'Dort waren besonders viele Schulen geschlossen worden',
        'Dort besaß fast niemand ein eigenes Fernsehgerät',
      ],
      'Im Dresdner Elbtal erreichten die westlichen Sender die Antennen nur schwer. Manche Anwohner halfen sich mit Gemeinschaftsantennen.',
    ),
    'westfernsehen',
  ],
  [
    'anpassung',
    'Menschen verhielten sich in der DDR sehr verschieden. Zwischen Mitmachen und Widerspruch gab es viele Abstufungen.',
    source({
      mode: 'text',
      question: 'Markiere, was Anpassung und was Eigensinn zeigt.',
      source: example('Erinnerungen an die Schulzeit in den 1980ern', 2019),
      categories: ['Anpassung', 'Eigensinn'],
      segments: [
        { text: 'Ich sagte beim Appell die Losung mit, um Ruhe zu haben.', category: 'Anpassung' },
        { text: 'Heimlich hörten wir Musik aus dem Westradio.', category: 'Eigensinn' },
        { text: 'Die Schule hatte zwei Stockwerke.' },
        { text: 'Ich trat in die FDJ ein, sonst wäre das Abitur schwierig geworden.', category: 'Anpassung' },
        { text: 'Mein Freund trug den Aufnäher, obwohl er Ärger bekam.', category: 'Eigensinn' },
      ],
      solution: 'Anpassung: Losung, FDJ-Eintritt. Eigensinn: Westradio, Aufnäher.',
      explanation: 'Dieselbe Person konnte sich in einem Bereich anpassen und in einem anderen widersprechen.',
    }),
  ],
  [
    'organisationen',
    'Von Kindheit an gab es staatliche Jugend- und Massenorganisationen. Sie begleiteten den Weg durch Schule und Beruf.',
    match(
      'Ordne jede Organisation der passenden Gruppe zu.',
      [
        ['Jungpioniere', 'Kinder der unteren Schulklassen'],
        ['Freie Deutsche Jugend', 'Jugendliche ab etwa 14 Jahren'],
        ['Freier Deutscher Gewerkschaftsbund', 'Beschäftigte in den Betrieben'],
        ['Gesellschaft für Deutsch-Sowjetische Freundschaft', 'Werbung für die Verbundenheit mit der Sowjetunion'],
      ],
      'Eigenständige Studentenparlamente mit freier Wahl',
      'Die Mitgliedschaft war formal freiwillig. Wer sich verweigerte, musste oft mit Nachteilen rechnen.',
    ),
    'organisationen',
  ],
  [
    'preise',
    'Im Handel der DDR galten viele Preise über Jahre unverändert. Grundbedarf war billig, technische Geräte oft sehr teuer.',
    mc(
      'Warum gilt ein niedriger Brotpreis allein noch nicht als Wohlstand?',
      'Er sagt nichts darüber, ob andere Waren da und erschwinglich sind',
      [
        'Er zeigt, dass die Löhne im ganzen Land besonders hoch waren',
        'Brot wurde in der DDR ohne jeden staatlichen Zuschuss verkauft',
        'Er beweist, dass die Betriebe am Brot besonders gut verdienten',
      ],
      'Lebensstandard hängt von Angebot, Löhnen und Preisen zugleich ab. Subventionierte Grundwaren belasteten zudem den Staatshaushalt.',
    ),
  ],
  [
    'schule',
    'Die zehnklassige Schule verband Unterricht mit Arbeit in Betrieben. Der Staat legte Lehrpläne und Erziehungsziele für alle einheitlich fest.',
    classify(
      'Gehörte das zur Schule in der DDR?',
      ['gehörte dazu', 'gehörte nicht dazu'],
      [
        ['Unterrichtstag in der Produktion', 0],
        ['Wehrunterricht ab 1978', 0],
        ['Russisch als erste Fremdsprache', 0],
        ['Freie Wahl zwischen privaten Schulträgern', 1],
        ['Fahnenappell auf dem Schulhof', 0],
        ['Religionsunterricht als Pflichtfach', 1],
      ],
      'Die Schule sollte zu „sozialistischen Persönlichkeiten“ erziehen. Religion war Sache der Kirchen außerhalb der Schule.',
    ),
  ],
  [
    'wohnen',
    'Viele Familien wünschten sich eine eigene moderne Wohnung. Dafür mussten sie einen Antrag stellen und oft jahrelang warten.',
    multi(
      'Was konnte bei der Wohnungsvergabe in der DDR eine Rolle spielen?',
      ['Familiengröße und Dringlichkeit', 'Der Betrieb, in dem man arbeitete'],
      ['Ein freier Markt mit Höchstgebot', 'Nur das Vermögen der Familie im Westen', 'Die Kaufkraft bei privaten Maklern'],
      'Wohnungen waren günstig, aber knapp. Wartezeiten und Beziehungen bestimmten oft, wer wann einziehen konnte.',
    ),
    'wohnung',
  ],
  [
    'zeitleiste',
    'Der Alltag änderte sich auch durch politische Entscheidungen. Einige davon lassen sich auf dem Zeitstrahl ordnen.',
    timeline({
      mode: 'place',
      question: 'Lege die Ereignisse auf den Zeitstrahl.',
      axis: { min: 1958, max: 1992, step: 1, tickStep: 5 },
      events: [
        { label: 'Lebensmittelkarten fallen weg', year: 1958, tolerance: 1 },
        { label: 'Mauerbau trennt Berlin', year: 1961, tolerance: 1 },
        { label: 'Großes Wohnungsbauprogramm', year: 1973, tolerance: 2 },
        { label: 'Wehrunterricht wird Schulfach', year: 1978, tolerance: 2 },
      ],
      solution: '1958, 1961, 1973, 1978',
      explanation: 'Die Lebensmittelrationierung endete 1958, die Mauer folgte 1961, das Bauprogramm 1973 und der Wehrunterricht 1978.',
    }),
  ],
  [
    'reihenfolge',
    'Die sechziger bis achtziger Jahre brachten in der DDR Neuerungen und Krisen. Entscheidungen der SED veränderten den Alltag oft von einem Tag auf den anderen.',
    sort(
      'Ordne chronologisch (ältestes zuerst).',
      [
        'Ende der Lebensmittelkarten',
        'Abriegelung der Grenze in Berlin',
        'Wechsel von Ulbricht zu Honecker',
        'Ausbürgerung von Wolf Biermann',
        'Verbot der Zeitschrift „Sputnik“',
      ],
      '1958, 1961, 1971, 1976, 1988.',
    ),
  ],
  [
    'sicherheit',
    'Viele erinnern sich an Zusammenhalt und gesicherte Arbeit, andere an Kontrolle und Mangel. Beides war Teil des Alltags.',
    classify(
      'Leben in der DDR: Versorgung und Absicherung oder Grenze und Kontrolle?',
      ['Absicherung', 'Kontrolle'],
      [
        ['Sicherer Arbeitsplatz', 0],
        ['Betreuungsplätze für Kinder', 0],
        ['Keine freie Ausreise in den Westen', 1],
        ['Niedrige Mieten', 0],
        ['Spitzel im Betrieb', 1],
        ['Zensur der Presse', 1],
      ],
      'Wer nur eine Seite erinnert, lässt die andere aus. Historisch gehört beides zusammen.',
    ),
  ],
  [
    'eingaben',
    'Wer sich über fehlende Waren oder schlechte Wohnungen ärgerte, konnte schriftlich an Behörden oder die Parteiführung schreiben. Die Stellen mussten darauf antworten.',
    source({
      mode: 'evidence',
      question: 'Markiere, wo die Schreiberin mit Zusagen von Staat und Partei argumentiert.',
      source: example('Eingabe an den Staatsrat', 1984),
      statement: 'Die Schreiberin stützt ihre Bitte auf Zusagen des Staates.',
      segments: [
        { text: 'Seit vier Jahren warten wir mit drei Kindern auf eine größere Wohnung.' },
        { text: 'Unsere Verfassung sichert jedem Bürger Wohnraum zu.', evidence: true },
        { text: 'Der Parteitag hat versprochen, die Wohnungsfrage zu lösen.', evidence: true },
        { text: 'Wir grüßen freundlich.' },
      ],
      solution: 'Hinweis auf Verfassung und Parteitagsversprechen',
      explanation: 'Eingaben nutzten oft die Versprechen der SED selbst. So ließ sich Kritik äußern, ohne das System offen abzulehnen.',
    }),
    'eingaben',
  ],
  [
    'konsum-urteil',
    'Vergleiche mit dem Westen prägten die Wünsche vieler Menschen. Viele bekamen Pakete von Verwandten.',
    write(
      'Wie hießen die staatlichen Läden, in denen man mit westlichem Geld begehrte Waren kaufen konnte?',
      ['Intershop', 'Intershops', 'Intershop-Läden', 'Intershop-Laden'],
      'Die Intershops brachten dem Staat Devisen. Wer kein Westgeld hatte, blieb außen vor.',
    ),
    'intershop',
  ],
  [
    'foto-leipzig-versorgung',
    'Im Herbst 1989 zogen in Leipzig montags viele Menschen auf die Straße. Auf den Transparenten ging es um Politik ebenso wie um den Alltag.',
    source({
      mode: 'image',
      question: 'Deute das Foto vom 6. November 1989 in Leipzig. Ein Transparent fragt: „Shop, Exquisit & Delikat – Grundlage für diesen Staat?“ Ordne jedem Punkt die passende Deutung zu.',
      source: original('Friedrich Gahlbeck (ADN)', 'Leipzig, Montagsdemonstration', 1989, 'Bundesarchiv, Bild 183-1989-1106-023'),
      image: { src: '/history/ge-k10p9-leipzig-1989-11-06.jpg', alt: 'Schwarzweißfoto: Eine dichte Menschenmenge bei Dunkelheit auf einem Platz, Straßenlampen leuchten, mehrere Transparente ragen heraus.', attribution: 'Bundesarchiv, Bild 183-1989-1106-023 / Friedrich Gahlbeck / CC-BY-SA 3.0', width: 800, height: 573 },
      points: [
        { x: 62, y: 45, meaning: 'Kritik an Sonderläden mit hohen Preisen', detail: 'Transparent: „Shop, Exquisit & Delikat – Grundlage für diesen Staat?“' },
        { x: 10, y: 21, meaning: 'Die Kundgebung findet nach Feierabend statt', detail: 'Leuchtende Straßenlampen am dunklen Himmel' },
        { x: 49, y: 77, meaning: 'Teile der Menge spenden Beifall', detail: 'Klatschende Hände' },
      ],
      distractors: ['Die SED wirbt für die Eröffnung neuer Kaufhäuser'],
      solution: 'Kritik an Sonderläden, Abendkundgebung, Beifall',
      explanation: 'In Exquisit- und Delikatläden gab es bessere Waren sehr teuer, im „Shop“ (Intershop) nur gegen Westgeld. Viele empfanden das als ungerecht.',
    }),
  ],
])

// ---------------------------------------------------------------------------
// Opposition und Bürgerrecht 1953–1988
// ---------------------------------------------------------------------------
const OPPOSITION = topic('opposition', 'Opposition und Widerstand in der DDR', [
  [
    'juni53',
    'Am 17. Juni 1953 kam es in mehr als 500 Orten der DDR zu Streiks und Demonstrationen. Aus Arbeitsprotesten wurden politische Forderungen.',
    multi(
      'Welche Forderungen wurden beim Aufstand am 17. Juni 1953 in der DDR laut?',
      ['Rücktritt der Regierung', 'Freie und geheime Wahlen'],
      ['Rückkehr zur Monarchie', 'Mehr Überwachung im Betrieb', 'Höhere Arbeitsnormen'],
      'Sowjetische Panzer beendeten den Aufstand, der Ausnahmezustand galt in den meisten Kreisen. 55 Todesopfer sind durch Quellen belegt.',
    ),
    ['juni53', 'normen'],
  ],
  [
    'personen',
    'Zur Opposition in der DDR gehörten Menschen mit sehr verschiedenen Berufen und Überzeugungen. Viele von ihnen wurden überwacht.',
    match(
      'Ordne jeder Person die passende Beschreibung zu.',
      [
        ['Robert Havemann', 'Wissenschaftler, jahrelang unter Hausarrest'],
        ['Rainer Eppelmann', 'Pfarrer, Mitverfasser des Berliner Appells'],
        ['Bärbel Bohley', 'Malerin, Mitgründerin von Oppositionsgruppen'],
        ['Jürgen Fuchs', 'Schriftsteller, nach Haft in den Westen abgeschoben'],
      ],
      'Chefideologe im Politbüro der SED',
      'Havemann stand ab 1976 unter Hausarrest, Fuchs wurde 1977 aus der Haft nach West-Berlin abgeschoben. Bohley gründete 1985/86 die Initiative Frieden und Menschenrechte und 1989 das Neue Forum mit.',
    ),
  ],
  [
    'biermann',
    'Der Liedermacher Wolf Biermann durfte in der DDR jahrelang nicht auftreten. 1976 gab er in Köln ein Konzert.',
    write(
      'Was tat die SED-Führung im November 1976 mit Wolf Biermann nach seinem Konzert in Köln?',
      ['Ausbürgerung', 'ausgebürgert', 'Sie bürgerte ihn aus', 'ausbürgern', 'Er wurde ausgebürgert', 'Ausbürgern'],
      'Das Politbüro beschloss am 16. November 1976 die Ausbürgerung. Viele Künstlerinnen und Künstler protestierten.',
    ),
    'biermann',
  ],
  [
    'biermann-folgen',
    'Die Entscheidung gegen Biermann wirkte weit über die Musik hinaus. Sie gilt als tiefer Einschnitt für Kunst und Literatur in der DDR.',
    mc(
      'Welche Folge hatte die Ausbürgerung Biermanns für die Kulturszene?',
      'Proteste folgten, viele Künstler verließen später das Land',
      [
        'Die SED nahm die Entscheidung nach wenigen Tagen zurück',
        'Alle Schriftsteller begrüßten den Schritt einhellig',
        'Die DDR schaffte die Zensur für Lieder ab',
      ],
      'Wer unterschrieb, musste mit Nachteilen rechnen. Für viele Kulturschaffende war es ein Bruch mit dem Staat.',
    ),
    'biermann',
  ],
  [
    'schwerter',
    'Ab 1980 nutzten evangelische Jugendgruppen in der DDR ein Zeichen: einen Schmied, der ein Schwert umschmiedet, und den Satz „Schwerter zu Pflugscharen“. Viele trugen es als Aufnäher an der Jacke, auch in der Schule.',
    mc(
      'Warum war das Zeichen „Schwerter zu Pflugscharen“ für die SED so unbequem?',
      'Es berief sich auf ein sowjetisches Friedenssymbol und kritisierte Aufrüstung',
      [
        'Es rief offen dazu auf, die Freie Deutsche Jugend zu verlassen',
        'Es wurde in der Bundesrepublik gedruckt und heimlich über die Grenze gebracht',
        'Es verlangte, die Grenze nach West-Berlin sofort für alle zu öffnen',
      ],
      'Das Motiv zeigt eine Skulptur, die die Sowjetunion der UNO geschenkt hatte. Der sächsische Landesjugendpfarrer Harald Bretschneider gestaltete die Einladung zur Friedensdekade. Die Aufnäher wurden auf Vliesstoff gedruckt, wofür es keine Druckgenehmigung brauchte; später wurden sie verboten.',
    ),
    'schwerter',
  ],
  [
    'orte',
    'Opposition brauchte Räume. Kirchengemeinden boten oft die einzige Möglichkeit, sich zu treffen.',
    match(
      'Ordne jeder Initiative ihre Beschreibung zu.',
      [
        ['Umwelt-Bibliothek in Berlin', 'Treffpunkt und eigene Blätter im Gemeindekeller'],
        ['Berliner Appell 1982', 'Ruf nach Frieden ohne Waffen'],
        ['Initiative Frieden und Menschenrechte', 'Unabhängige Gruppe für Grundrechte'],
        ['Bausoldaten', 'Wehrdienst ohne Waffe in der Armee'],
      ],
      'Freie Wahlen zum Parteivorstand der SED',
      'Den Appell verfassten unter anderem Rainer Eppelmann und Robert Havemann. Die Bausoldaten gab es seit 1964.',
    ),
  ],
  [
    'artikel27',
    'Die DDR-Verfassung von 1968 versprach Grundrechte. In der Praxis galten enge Grenzen.',
    source({
      mode: 'evidence',
      question: 'DDR-Verfassung, Artikel 27: Markiere die Stelle, die eine Einschränkung enthält.',
      source: original('DDR', 'Verfassung, Artikel 27 Absatz 1 und 2', 1968, 'Fassung von 1968, Auszüge'),
      statement: 'Die Meinungsfreiheit war an eine Bedingung geknüpft.',
      segments: [
        { text: '„Jeder Bürger der Deutschen Demokratischen Republik hat das Recht, den Grundsätzen dieser Verfassung gemäß seine Meinung frei und öffentlich zu äußern.“', evidence: true },
        { text: '„Dieses Recht wird durch kein Dienst- oder Arbeitsverhältnis beschränkt.“' },
        { text: '„Die Freiheit der Presse, des Rundfunks und des Fernsehens ist gewährleistet.“' },
      ],
      solution: 'Meinungsäußerung nur „den Grundsätzen dieser Verfassung gemäß“',
      explanation: 'Zu den Grundsätzen gehörte die Führungsrolle der SED. Kritik an ihr konnte so als verfassungswidrig behandelt werden.',
    }),
    'artikel27',
  ],
  [
    'mfs-rollen',
    'Die Staatssicherheit verstand sich als „Schild und Schwert“ der SED. Sie stützte sich auf eigenes Personal und auf heimliche Zuträger.',
    classify(
      'Hauptamtliche Mitarbeiter oder inoffizielle Mitarbeiter (IM)? Ordne zu.',
      ['hauptamtlich', 'inoffiziell (IM)'],
      [
        ['Beim Ministerium fest angestellt', 0],
        ['Berichten heimlich aus Betrieb oder Freundeskreis', 1],
        ['Tragen einen militärischen Dienstgrad', 0],
        ['Treffen sich verdeckt mit einem Führungsoffizier', 1],
        ['Ende 1989 rund 91 000 Menschen', 0],
        ['Ende 1989 rund 189 000 Menschen', 1],
      ],
      'Die inoffiziellen Mitarbeiter führten ein normales Berufsleben und berichteten im Verborgenen. Ohne sie hätte die Überwachung nicht so tief in den Alltag gereicht.',
    ),
    'mfs',
  ],
  [
    'zersetzung',
    'Gegen Oppositionelle setzte die Staatssicherheit nicht nur Haft ein. Eine interne Richtlinie von 1976 beschreibt verdeckte Methoden.',
    write(
      'Wie nannte die Staatssicherheit die verdeckte Methode, Menschen durch Gerüchte, Misstrauen und Schikanen zu verunsichern?',
      ['Zersetzung', 'die Zersetzung', 'operative Zersetzung', 'Zersetzungsmaßnahmen'],
      'Zersetzung zielte darauf, Gruppen zu spalten und Menschen seelisch zu schwächen. Viele Betroffene litten noch lange darunter.',
    ),
    'zersetzung',
  ],
  [
    'formen',
    'Widerspruch hatte in der DDR verschiedene Formen, offene und stille. Manche waren gefährlicher als andere.',
    classify(
      'Eher öffentlicher Widerspruch oder stiller Rückzug? Ordne zu.',
      ['öffentlicher Widerspruch', 'Rückzug ins Private'],
      [
        ['Ein offener Brief gegen eine Ausbürgerung', 0],
        ['Ein Aufnäher auf der Jacke in der Schule', 0],
        ['Sich nur noch im Garten mit Freunden treffen', 1],
        ['Eine Demonstration auf der Straße', 0],
        ['Politische Themen im Betrieb konsequent meiden', 1],
      ],
      'Beides war eine Antwort auf Druck. Öffentlicher Protest konnte Haft, Berufsverbot oder Ausweisung nach sich ziehen.',
    ),
    'biermann',
  ],
  [
    'etappen',
    'Zwischen 1953 und den 1980er Jahren gab es immer wieder Widerspruch. Die Formen änderten sich.',
    timeline({
      mode: 'place',
      question: 'Lege die Ereignisse zur Opposition auf den Zeitstrahl.',
      axis: { min: 1950, max: 1990, step: 1, tickStep: 10 },
      events: [
        { label: 'Volksaufstand in der DDR', year: 1953, tolerance: 1 },
        { label: 'Wehrdienst ohne Waffe möglich', year: 1964, tolerance: 2 },
        { label: 'Biermann wird ausgebürgert', year: 1976, tolerance: 1 },
        { label: 'Berliner Appell', year: 1982, tolerance: 1 },
        { label: 'Umwelt-Bibliothek entsteht', year: 1986, tolerance: 1 },
      ],
      solution: '1953, 1964, 1976, 1982, 1986',
      explanation: 'Aufstand 1953, Bausoldaten 1964, Ausbürgerung 1976, Appell 1982, Umwelt-Bibliothek 1986.',
    }),
    'biermann',
  ],
  [
    'reihenfolge',
    'Staatliche Maßnahmen und Protest folgten oft aufeinander. Wer die Schritte ordnet, sieht, wann die SED reagierte und wann Menschen selbst handelten.',
    sort(
      'Ordne chronologisch (ältestes zuerst).',
      [
        'Streiks der Bauarbeiter in Ost-Berlin',
        'Bau der Berliner Mauer',
        'Ausbürgerung Wolf Biermanns',
        'Aufnäher „Schwerter zu Pflugscharen“',
        'Stasi-Durchsuchung der Umwelt-Bibliothek',
      ],
      '1953, 1961, 1976, ab 1980, 1987.',
    ),
    'biermann',
  ],
  [
    'ausreise',
    'Wer die DDR dauerhaft verlassen wollte, konnte einen Antrag auf Ausreise stellen. Einen Anspruch auf Genehmigung gab es nicht.',
    source({
      mode: 'text',
      question: 'Markiere, was Gründe für den Ausreiseantrag sind und was Folgen des Antrags.',
      source: example('Bericht über einen Ausreiseantrag', 1986),
      categories: ['Grund', 'Folge'],
      segments: [
        { text: 'Ich will reisen können, wohin ich möchte.', category: 'Grund' },
        { text: 'Seit dem Antrag darf ich nicht mehr in meinem Beruf arbeiten.', category: 'Folge' },
        { text: 'Das Formular habe ich an einem Dienstag abgegeben.' },
        { text: 'Meine Meinung offen zu sagen, ist hier gefährlich.', category: 'Grund' },
        { text: 'Meiner Tochter wurde der Studienplatz verweigert.', category: 'Folge' },
      ],
      solution: 'Gründe: Reisen, freie Meinung. Folgen: Berufsverlust, kein Studienplatz.',
      explanation: 'Antragsteller mussten oft lange warten und mit Nachteilen rechnen. Manche wurden auch überwacht oder verhaftet.',
    }),
  ],
  [
    'luxemburg',
    'Jedes Jahr im Januar ließ die SED in Ost-Berlin an Rosa Luxemburg und Karl Liebknecht erinnern. 1988 wollten Oppositionelle dabei eigene Plakate mit Sätzen Rosa Luxemburgs zeigen.',
    mc(
      '1988 zeigten Oppositionelle in Ost-Berlin Plakate mit Rosa Luxemburgs Satz über die Freiheit der Andersdenkenden. Warum brachte das die SED in Verlegenheit?',
      'Sie beriefen sich auf eine Sozialistin, die die SED selbst verehrte',
      [
        'Sie forderten im Namen Luxemburgs die Rückkehr zur Monarchie',
        'Sie stammten aus einer Druckerei der westdeutschen Regierung',
        'Sie warben offen für den Beitritt der DDR zur Europäischen Gemeinschaft',
      ],
      'Die Staatssicherheit nahm viele Menschen fest. Danach gab es Fürbittgottesdienste und Mahnwachen in zahlreichen Orten.',
    ),
  ],
  [
    'kirche',
    'Die Kirchen waren die größten vom Staat unabhängigen Einrichtungen in der DDR. Ihr Verhältnis zur SED war spannungsreich.',
    mc(
      'Warum wurden Kirchengemeinden für oppositionelle Gruppen wichtig?',
      'Sie boten Räume und einen gewissen Schutz vor direktem Zugriff',
      [
        'Sie wurden von der SED als Parteibüros eingerichtet',
        'Sie durften als einzige Stelle Pässe in den Westen ausgeben',
        'Sie waren nur für Mitglieder der Staatspartei geöffnet',
      ],
      'Die Kirchenleitungen waren nicht immer einig, wie weit sie Gruppen unterstützen sollten. Auch in den Gemeinden hörte die Staatssicherheit mit.',
    ),
    'kirche',
  ],
])

// ---------------------------------------------------------------------------
// Erinnerung an die Teilung: Geschichtskultur
// ---------------------------------------------------------------------------
const ERINNERUNG = topic('erinnerung', 'Erinnerungskultur', [
  [
    'zeitebenen',
    'Ein Film über die DDR erzählt aus einer späteren Zeit von einer früheren. Beide Zeiten prägen, was man sieht.',
    timeline({
      mode: 'place',
      question: 'Der Film „Das Leben der Anderen“ spielt in Ost-Berlin fünf Jahre vor dem Mauerfall. Lege Handlung, Ende der DDR, Film und Aktenzugang auf den Zeitstrahl.',
      axis: { min: 1980, max: 2012, step: 1, tickStep: 5 },
      events: [
        { label: 'Zeit der Filmhandlung', year: 1984, tolerance: 1 },
        { label: 'DDR tritt der Bundesrepublik bei', year: 1990, tolerance: 0 },
        { label: 'Akten erstmals einsehbar', year: 1992, tolerance: 0 },
        { label: 'Film kommt in die Kinos', year: 2006, tolerance: 2 },
      ],
      solution: '1984, 1990, 1992, 2006',
      explanation: 'Zwischen Handlung und Film liegen mehr als zwanzig Jahre. Der Film deutet die Vergangenheit mit dem Wissen und den Fragen seiner eigenen Zeit.',
    }),
    'filme',
  ],
  [
    'filme',
    'Spielfilme erinnern auf verschiedene Weise an die DDR. Ton und Absicht können sich stark unterscheiden.',
    match(
      'Ordne jedem Film seine Beschreibung zu.',
      [
        ['„Sonnenallee“ (1999)', 'Komödie über Jugend an der Berliner Grenze'],
        ['„Good Bye, Lenin!“ (2003)', 'Sohn spielt der Mutter die alte DDR weiter vor'],
        ['„Das Leben der Anderen“ (2006)', 'Drama über Überwachung durch die Stasi'],
        ['„Die Halbstarken“ (1956)', 'Westdeutscher Film über eine Jugendbande'],
      ],
      'Dokumentarfilm über den Ersten Weltkrieg',
      'Komödien und Dramen setzen unterschiedliche Schwerpunkte. Ein Spielfilm ist keine Aufzeichnung, sondern eine Deutung.',
    ),
  ],
  [
    'gedenkorte',
    'An vielen Orten wird an Teilung und Diktatur erinnert. Jeder Ort setzt andere Schwerpunkte.',
    match(
      'Ordne jedem Gedenkort sein Thema zu.',
      [
        ['Bernauer Straße in Berlin', 'Mauer, Todesstreifen und Fluchtversuche'],
        ['„Runde Ecke“ in Leipzig', 'Arbeit der Staatssicherheit'],
        ['Marienborn', 'Kontrollen am Grenzübergang'],
        ['Point Alpha', 'Beobachtungsposten an der innerdeutschen Grenze'],
      ],
      'Schauplätze der Schlachten des Ersten Weltkriegs',
      'Die Leipziger Ausstellung wird seit 1990 von einem Bürgerkomitee getragen. Die Gedenkstätte Marienborn wurde 1996 eröffnet.',
    ),
    'gedenkorte',
  ],
  [
    'akten',
    'Nach dem Ende der DDR stritt man, was mit den Unterlagen der Staatssicherheit geschehen sollte. 1991 beschloss der Bundestag ein Gesetz.',
    mc(
      'Was ermöglicht das Stasi-Unterlagen-Gesetz vor allem?',
      'Betroffene können prüfen, was über sie gesammelt wurde',
      [
        'Alle Akten werden ungelesen vernichtet, um Ruhe zu schaffen',
        'Jede Person darf beliebige fremde Akten frei veröffentlichen',
        'Die Akten bleiben für immer für alle gesperrt',
      ],
      'Das Gesetz schützt zugleich die Persönlichkeitsrechte der Betroffenen. Seit Januar 1992 sind Anträge möglich, auch Forschung und Medien haben geregelten Zugang.',
    ),
    'stug',
  ],
  [
    'akten-zweck',
    'Die Akteneinsicht hat verschiedene Ziele. Das Gesetz nennt Aufklärung, Schutz und Forschung.',
    source({
      mode: 'evidence',
      question: 'Stasi-Unterlagen-Gesetz: Markiere die Stelle, die dem Schutz der erfassten Menschen dient.',
      source: original('Bundestag', 'Stasi-Unterlagen-Gesetz, § 1 Absatz 1', 1991, 'Gesetz in Kraft seit 29. Dezember 1991, Auszüge'),
      statement: 'Das Gesetz schützt Menschen auch vor Nachteilen durch die gesammelten Informationen.',
      segments: [
        { text: '„[…] dem Einzelnen Zugang zu den vom Staatssicherheitsdienst zu seiner Person gespeicherten Informationen zu ermöglichen […]“' },
        { text: '„den Einzelnen davor zu schützen, dass er durch den Umgang mit den vom Staatssicherheitsdienst zu seiner Person gespeicherten Informationen in seinem Persönlichkeitsrecht beeinträchtigt wird“', evidence: true },
        { text: '„die historische, politische und juristische Aufarbeitung der Tätigkeit des Staatssicherheitsdienstes zu gewährleisten und zu fördern“' },
      ],
      solution: 'Der Schutz vor Beeinträchtigung des Persönlichkeitsrechts',
      explanation: 'Zugang und Aufarbeitung sind andere Ziele desselben Paragrafen. Schutz und Öffentlichkeit müssen gegeneinander abgewogen werden.',
    }),
    'stug',
  ],
  [
    'zeitzeuge',
    'Zeitzeugen berichten aus eigenem Erleben, die Forschung prüft viele Quellen. Beides ergänzt sich.',
    classify(
      'Stärke der Zeitzeugen oder der Forschung? Ordne zu.',
      ['Zeitzeugenbericht', 'Forschung'],
      [
        ['Erzählt, wie sich Angst angefühlt hat', 0],
        ['Vergleicht viele Akten und Berichte', 1],
        ['Zeigt eigene Erlebnisse und Deutungen', 0],
        ['Prüft Zahlen und Zusammenhänge', 1],
        ['Macht Einzelschicksale anschaulich', 0],
        ['Legt Belege offen, die andere prüfen können', 1],
      ],
      'Erinnerungen können ungenau werden oder sich verändern. Deshalb werden sie mit anderen Quellen verglichen.',
    ),
  ],
  [
    'perspektiven',
    'Über die DDR wird in Familien und Öffentlichkeit sehr verschieden gesprochen. Die Erzählungen heben Unterschiedliches hervor.',
    source({
      mode: 'text',
      question: 'Markiere, was eher die Diktatur und was eher den Alltag in den Vordergrund stellt.',
      source: example('Gespräch in einer Geschichtswerkstatt', 2020),
      categories: ['Diktatur', 'Alltag'],
      segments: [
        { text: 'Wer widersprach, riskierte Haft.', category: 'Diktatur' },
        { text: 'Bei uns im Haus hat man sich noch geholfen.', category: 'Alltag' },
        { text: 'Das Gespräch begann um sechs Uhr.' },
        { text: 'Briefe wurden heimlich geöffnet.', category: 'Diktatur' },
        { text: 'Im Sommer fuhren wir an die Ostsee.', category: 'Alltag' },
      ],
      solution: 'Diktatur: Haft, Briefe. Alltag: Nachbarschaftshilfe, Ostsee.',
      explanation: 'Ein gutes Alltagsgedächtnis hebt die Diktatur nicht auf. Beides gehört in eine ausgewogene Darstellung.',
    }),
  ],
  [
    'ostalgie',
    'Seit den 1990er Jahren gibt es eine verklärende Sehnsucht nach Dingen aus der DDR. Dafür wurde ein Kunstwort geprägt.',
    write(
      'Wie nennt man eine verklärende Sehnsucht nach der DDR? (ein Wort)',
      ['Ostalgie', 'die Ostalgie'],
      'Das Wort verbindet „Ost“ und „Nostalgie“. Es meint oft Produkte und Erinnerungen, nicht den Wunsch nach der Diktatur.',
    ),
    'ostalgie',
  ],
  [
    'eastside',
    'An der East Side Gallery bemalten Künstler 1990 ein langes Stück der Mauer in Berlin. Heute ist es ein vielbesuchter Ort.',
    mc(
      'Welche Schwierigkeit entsteht, wenn ein Mauerstück vor allem als Kunstort wahrgenommen wird?',
      'Die Geschichte von Sperranlage und Opfern kann in den Hintergrund rücken',
      [
        'Das Mauerstück kann von Besuchern nicht mehr besichtigt werden',
        'Künstlerinnen und Künstler dürfen dort keine Werke mehr zeigen',
        'Ein Kunstort darf nach dem Gesetz nicht als Denkmal gelten',
      ],
      'Die Malereien kommentieren die Wende, sie sind selbst Zeugnisse von 1990. Ohne Erklärung bleibt unklar, was die Mauer bedeutete.',
    ),
    'eastside',
  ],
  [
    'konzept',
    'Der Bund hat 2008 festgelegt, wie er Gedenkstätten fördert. Darin geht es um die NS-Verbrechen und das Unrecht der SED-Diktatur.',
    classify(
      'Welche Aussage passt zu einem verantwortungsvollen Gedenken?',
      ['passt', 'passt nicht'],
      [
        ['NS-Verbrechen werden nicht relativiert', 0],
        ['Das Unrecht der SED-Diktatur wird nicht kleingeredet', 0],
        ['Beide Diktaturen werden einfach gleichgesetzt', 1],
        ['Ein Unrecht wird mit dem anderen entschuldigt', 1],
        ['Die Unterschiede werden benannt und erklärt', 0],
      ],
      'Vergleichen heißt nicht gleichsetzen. Jede Diktatur muss in ihren eigenen Ausmaßen und Folgen verstanden werden.',
    ),
    'konzept',
  ],
  [
    'kritik-film',
    'Ein Film kann eindringlich wirken und trotzdem Dinge vereinfachen. Gute Zuschauer fragen nach Entstehung und Absicht.',
    multi(
      'Welche Fragen helfen, einen Film über die DDR kritisch zu betrachten?',
      ['Wer hat den Film wann und für wen gemacht', 'Was wird gezeigt und was bleibt weg'],
      ['Wie viele Menschen ihn im Kino gesehen haben', 'Welche Preise er bekommen hat', 'Wie bekannt die Hauptdarsteller heute sind'],
      'Perspektive, Auswahl und Entstehungszeit prägen die Darstellung. Ein Vergleich mit Quellen und Fachliteratur hilft.',
    ),
    'filme',
  ],
  [
    'dokumentation',
    'Dokumentarfilme zeigen oft echte Aufnahmen. Trotzdem wählen und ordnen Menschen das Material.',
    mc(
      'Was gilt für eine Dokumentation über den Mauerbau?',
      'Auch echte Aufnahmen werden ausgewählt, geschnitten und kommentiert',
      [
        'Echte Aufnahmen zeigen immer die ganze Wahrheit',
        'Ein Kommentar verändert die Wirkung von Bildern nie',
        'Aufnahmen aus jener Zeit brauchen keine Prüfung ihrer Herkunft',
      ],
      'Kommentar, Schnitt und Musik lenken die Deutung. Deshalb fragt man, woher die Bilder stammen.',
    ),
  ],
  [
    'mauer-gedenken',
    'Manche Orte erinnern mit Originalresten, andere mit Nachbauten. Beides hat eine eigene Aussage.',
    source({
      mode: 'evidence',
      question: 'Markiere, was darauf hinweist, dass ein Gedenkort bewusst gestaltet wurde.',
      source: example('Führungstext an einer Gedenkstätte', 2022),
      statement: 'Was Besucher sehen, ist teilweise zusammengestellt.',
      segments: [
        { text: 'Die Mauerteile an dieser Stelle stammen von anderen Abschnitten.', evidence: true },
        { text: 'Die Anlage wurde 1998 an diesem Ort wieder aufgebaut.', evidence: true },
        { text: 'Vor dem Gelände verläuft eine belebte Straße.' },
        { text: 'Der Eintritt ist frei.' },
      ],
      solution: 'Teile von anderen Abschnitten, Wiederaufbau 1998',
      explanation: 'Wiederaufgebaute Abschnitte sind keine unveränderten Originale. Ein Gedenkort erklärt, was er zeigt.',
    }),
    'bernauer',
  ],
  [
    'reihenfolge',
    'Die Erinnerung an die Teilung hat selbst eine Geschichte. Jede Zeit setzt eigene Schwerpunkte und schafft neue Orte oder Darstellungen.',
    sort(
      'Ordne chronologisch (ältestes zuerst).',
      [
        'Bemalung der East Side Gallery',
        'Stasi-Unterlagen-Gesetz tritt in Kraft',
        'Gedenkstätte Marienborn öffnet',
        'Film „Good Bye, Lenin!“',
        'Gedenkstättenkonzeption des Bundes wird fortgeschrieben',
      ],
      '1990, 1991, 1996, 2003, 2008.',
    ),
  ],
  [
    'karte',
    'Viele Gedenkorte liegen dort, wo früher Herrschaft ausgeübt wurde. Sie erinnern an Überwachung, Haft und Erziehung mit Zwang.',
    map({
      mode: 'select',
      map: 'sachsen',
      question: 'Tippe die Städte mit diesen Erinnerungsorten an: Ausstellung in der „Runden Ecke“ und Gedenkstätte im früheren Geschlossenen Jugendwerkhof.',
      places: ['leipzig', 'torgau', 'plauen', 'zwickau', 'bautzen', 'meissen'],
      targets: ['leipzig', 'torgau'],
      names: true,
      solution: 'Leipzig und Torgau',
      explanation: 'Die „Runde Ecke“ war die Leipziger Stasi-Zentrale. In den Jugendwerkhof Torgau kamen Jugendliche, die der Staat mit Härte und Zwang umerziehen wollte.',
    }),
  ],
])

export const GESCHICHTE_K10_P9_GENERATORS: Record<string, Topic['generate']> = {
  'ge-k10-lb3-glasnost-perestroika': GLASNOST,
  'ge-k10-lb3-osteuropa-1989__neu': OSTEUROPA,
  'ge-k10-lb3-einigung__neu': EINIGUNG,
  'ge-k10-lb3-transformation': TRANSFORMATION,
  'ge-k10-lbw-50er__neu': FUENFZIGER,
  'ge-k10-lbw-70er__neu': SIEBZIGER,
  'ge-k10-lbw-friedliche-revolution__neu': REVOLUTION,
  'ge-k10-lbw-alltag-ddr': ALLTAG_DDR,
  'ge-k10-lbw-opposition': OPPOSITION,
  'ge-k10-lbw-erinnerung-teilung': ERINNERUNG,
}
