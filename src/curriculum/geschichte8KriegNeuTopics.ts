/**
 * Geschichte Klasse 8, LB4 „Nationalismus und Erster Weltkrieg“ und Wahlbereiche 1–3 (Paket K8 P3):
 * Neu-Kopien zu den Themen mit eigener Bank und Füllung der leeren Themen (Kriegsverlauf, Wettrüsten).
 * Die Originale bleiben unverändert. Belege: docs/lehrplan-mapping/geschichte-belege-p3.md.
 */
import type { Rng } from '../lib/rng'
import { bioFw, classifySlotsTask, matchTermsTask, shuffleChoices, sortChronologyTask } from './biologieHelpers'
import { historyMapTask, type HistoryMapTaskInput } from './historyMapTaskHelpers'
import { sourceAnalysisTask, type SourceAnalysisTaskInput } from './sourceAnalysisTaskHelpers'
import { causeEffectTask, choicePickTask, multiSelectTask, sourceQuoteTask, textTask } from './taskHelpers'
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
    const dedupeKey = `ge:k8p3:${name}:${key}`
    const facts = fact ? [fact].flat().map((f) => `ge:k8p3:fakt:${f}`) : []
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

const timeline = (input: TimelineTaskInput): Build => () => timelineTask(input)
const source = (input: SourceAnalysisTaskInput): Build => () => sourceAnalysisTask(input)
const map = (input: HistoryMapTaskInput): Build => () => historyMapTask(input)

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
// Überblick: Nationalismus im Alltag, Zusammenhang Nationalismus – Imperialismus – Krieg
// ---------------------------------------------------------------------------
const UEBERBLICK = topic('ueberblick', 'Nationalismus', [
  [
    'formen',
    'Vor 1914 gehörte die Begeisterung für die eigene Nation in vielen Ländern zum Alltag. Man begegnete ihr in Vereinen, Schulen, Liedern und auf Postkarten.',
    classify(
      'Stolz auf das eigene Land oder übersteigerter Nationalismus? Ordne zu.',
      ['Zugehörigkeit ohne Abwertung', 'Übersteigerter Nationalismus'],
      [
        ['Man pflegt Lieder und Bräuche der Heimat', 0],
        ['Das eigene Volk gilt als allen anderen überlegen', 1],
        ['Man freut sich über eine gemeinsame Verfassung', 0],
        ['Nachbarn werden zu geborenen Feinden erklärt', 1],
        ['Fremde Gebiete stehen angeblich nur der eigenen Nation zu', 1],
        ['Man achtet die Sprache anderer und die eigene', 0],
      ],
      'Übersteigert wird Nationalismus, wenn er andere abwertet, Feinde schafft und Ansprüche auf Kosten anderer erhebt.',
    ),
    'begriff',
  ],
  [
    'verbaende',
    'Im Kaiserreich entstanden große Verbände, die für bestimmte politische Ziele warben. Sie hatten viele Mitglieder und gute Verbindungen in Parlament und Presse.',
    match(
      'Ordne jeder Organisation oder jedem Fest sein Ziel zu.',
      [
        ['Alldeutscher Verband', 'Ausdehnung der deutschen Macht in Europa und Übersee'],
        ['Flottenverein', 'Werbung für den Bau vieler Kriegsschiffe'],
        ['Kriegerverein', 'Pflege der Erinnerung an den Militärdienst'],
        ['Sedanfeier', 'Gedenken an den Sieg über Frankreich 1870'],
      ],
      'Werbung für die allgemeine Abrüstung',
      'Verbände und Feste verbanden Nationalstolz mit Militär und Machtpolitik. Für Abrüstung warben dagegen die Friedensvereine.',
    ),
    'sedan',
  ],
  [
    'sedan',
    'Feste prägen, woran sich eine Gesellschaft erinnert. Im Kaiserreich zogen an solchen Tagen Schulen und Vereine mit Fahnen durch die Straßen.',
    mc(
      'Woran erinnerte der Sedantag, den man im Kaiserreich jedes Jahr um den 2. September feierte?',
      'An den Sieg über Frankreich im Krieg von 1870',
      [
        'An die Gründung des Deutschen Bundes in Wien',
        'An den Stapellauf des ersten großen Schlachtschiffs',
        'An die Eröffnung der Nationalversammlung 1848',
      ],
      'Am 2. September 1870 kapitulierte bei Sedan eine französische Armee, Kaiser Napoleon III. geriet in Gefangenschaft.',
    ),
    'sedan',
  ],
  [
    'suttner',
    'Nicht alle ließen sich von der Kriegsstimmung anstecken. Eine Friedensbewegung forderte Schiedsgerichte statt Waffen.',
    write(
      'Bertha von Suttner veröffentlichte 1889 einen Antikriegsroman. Wie lautet sein Titel?',
      ['Die Waffen nieder', 'Die Waffen nieder!', '„Die Waffen nieder!“', '"Die Waffen nieder!"'],
      'Der Roman „Die Waffen nieder!“ machte Suttner berühmt. 1905 erhielt sie den Friedensnobelpreis.',
    ),
    'frieden',
  ],
  [
    'haag',
    'Um die Jahrhundertwende trafen sich Vertreter vieler Staaten in den Niederlanden. Sie sprachen über Regeln für den Krieg und über friedliche Streitschlichtung.',
    mc(
      'Was gelang den Haager Friedenskonferenzen von 1899 und 1907 nicht?',
      'Eine verbindliche Einigung auf Abrüstung',
      [
        'Ein Treffen von Vertretern vieler Staaten',
        'Eine Beratung über Regeln für den Landkrieg',
        'Eine Aussprache über friedliche Schlichtung',
      ],
      'Die Staaten berieten und beschlossen Regeln, auf Abrüstung und ein verpflichtendes Schiedsgericht einigten sie sich aber nicht.',
    ),
    'frieden',
  ],
  [
    'kette',
    'Imperialismus, Nationalismus und Rüstung wirkten aufeinander ein. Keine dieser Entwicklungen allein machte den Krieg unausweichlich.',
    cause(
      'Verbinde jede Ursache mit ihrer Folge.',
      [
        ['Mächte streiten um Kolonien und Einflussgebiete', 'Diplomatische Krisen häufen sich'],
        ['Ein Staat baut eine große Schlachtflotte', 'Eine Seemacht sieht sich bedroht und rüstet auch'],
        ['Verbände erklären Nachbarn zu Feinden', 'Ausgleich gilt vielen als Schwäche'],
        ['Staaten schließen feste Bündnisse', 'Ein örtlicher Streit kann viele Länder erfassen'],
      ],
      'Konkurrenz, Wettrüsten, Feindbilder und Bündnisse verschärften sich gegenseitig.',
    ),
  ],
  [
    'bogen',
    'Zwischen der Reichsgründung und dem Ersten Weltkrieg liegen gut vier Jahrzehnte. In dieser Zeit wandelte sich die deutsche Außenpolitik deutlich.',
    timeline({
      mode: 'place',
      question: 'Lege die vier Stationen auf den Zeitstrahl.',
      axis: { min: 1865, max: 1920, step: 1, tickStep: 10 },
      events: [
        { label: 'Gründung des Kaiserreichs', year: 1871, tolerance: 3 },
        { label: 'Bismarck verlässt sein Amt', year: 1890, tolerance: 3 },
        { label: 'Aufstand der Herero beginnt', year: 1904, tolerance: 3 },
        { label: 'Beginn des Ersten Weltkriegs', year: 1914, tolerance: 2 },
      ],
      solution: '1871 Kaiserreich, 1890 Bismarcks Abschied, 1904 Aufstand der Herero, 1914 Kriegsbeginn',
      explanation: 'Nach Bismarcks Abschied 1890 setzte das Reich stärker auf „Weltpolitik“. 1914 begann der Krieg.',
    }),
  ],
  [
    'burgfrieden-quelle',
    'Am 4. August 1914 sprach Kaiser Wilhelm II. vor den Abgeordneten in Berlin. Die Parteien im Reichstag stellten ihren Streit zunächst zurück.',
    quote(
      'Was wollte der Kaiser mit diesem Satz erreichen?',
      'Ich kenne keine Parteien mehr, Ich kenne nur Deutsche.',
      'Wilhelm II., Thronrede am 4. August 1914',
      'Die politischen Gegner sollen im Krieg zusammenstehen',
      [
        'Alle Parteien sollen sich zu einer einzigen vereinigen',
        'Der Reichstag soll sich bis Kriegsende selbst auflösen',
        'Die Abgeordneten sollen über einen Frieden verhandeln',
      ],
      'Der Satz warb für den „Burgfrieden“: Innere Konflikte sollten während des Krieges ruhen. Die Parteien wurden nicht verboten.',
    ),
    'burgfrieden',
  ],
  [
    'burgfrieden-wort',
    'Zu Kriegsbeginn verzichteten Parteien und Gewerkschaften auf offenen Streit. Auch die Sozialdemokraten bewilligten 1914 die Kriegskredite.',
    write(
      'Wie nennt man die 1914 vereinbarte Zurückstellung des innenpolitischen Streits während des Krieges?',
      ['Burgfrieden', 'der Burgfrieden', 'Burgfriede'],
      'Der Begriff „Burgfrieden“ stammt aus dem Mittelalter, als in und um eine Burg Fehden verboten waren.',
    ),
    'burgfrieden',
  ],
  [
    'augusterlebnis',
    'Fotos vom August 1914 zeigen oft jubelnde Menschen. Solche Bilder entstanden vor allem in den Innenstädten.',
    source({
      mode: 'text',
      question: 'Ein Rückblick auf den Kriegsbeginn: Markiere, was für Begeisterung und was für Sorge spricht.',
      source: example('Erinnerung an den August 1914', 1924),
      categories: ['Begeisterung', 'Sorge oder Ablehnung'],
      segments: [
        { text: 'Auf dem Platz vor dem Rathaus sangen Studenten vaterländische Lieder.', category: 'Begeisterung' },
        { text: 'Meine Mutter weinte, als der Bescheid für meinen Bruder kam.', category: 'Sorge oder Ablehnung' },
        { text: 'Unser Haus stand damals in der Nähe des Bahnhofs.' },
        { text: 'Am Zug steckten Mädchen den Soldaten Blumen an.', category: 'Begeisterung' },
        { text: 'Der Nachbar fragte, wer nun die Ernte einbringen solle.', category: 'Sorge oder Ablehnung' },
      ],
      solution: 'Begeisterung: Lieder, Blumen. Sorge: Tränen der Mutter, Frage nach der Ernte.',
      explanation: 'Die Stimmung war gemischt. Die Forschung zeigt, dass längst nicht alle jubelten, besonders auf dem Land und in Arbeitervierteln.',
    }),
    'stimmung',
  ],
  [
    'stimmung-urteil',
    'Historikerinnen und Historiker haben Polizeiberichte, Tagebücher und Zeitungen aus dem Sommer 1914 untersucht. Die Berichte unterscheiden sich je nach Ort und Gruppe.',
    mc(
      'Was sagt die neuere Forschung über die Stimmung in Deutschland im August 1914?',
      'Sie war gemischt: Jubel, aber auch Angst und Skepsis',
      [
        'Fast alle Menschen begrüßten den Krieg mit Jubel',
        'Überall gab es nur Protest und keine Zustimmung',
        'Niemand wusste, dass überhaupt Krieg begonnen hatte',
      ],
      'Begeisterung zeigte sich eher in Städten und im Bürgertum. Auf dem Land und bei Arbeitern überwog oft die Sorge.',
    ),
    'stimmung',
  ],
  [
    'karte-kriegsparteien',
    'Im Sommer 1914 standen sich zwei Gruppen von Staaten gegenüber. Einige Länder blieben zunächst oder ganz neutral.',
    map({
      mode: 'color',
      map: 'europa-1914',
      question: 'August 1914: Färbe die vier gezeigten Staaten, die schon Krieg führten, nach ihrem Lager.',
      regions: ['deutschland', 'oesterreich-ungarn', 'frankreich', 'russland', 'schweiz', 'spanien'],
      categories: ['Mittelmächte', 'Entente'],
      answers: { Mittelmächte: ['deutschland', 'oesterreich-ungarn'], Entente: ['frankreich', 'russland'] },
      names: true,
      solution: 'Mittelmächte: Deutschland, Österreich-Ungarn; Entente: Frankreich, Russland',
      explanation: 'Deutschland und Österreich-Ungarn bildeten die Mittelmächte. Frankreich, Russland und Großbritannien gehörten zur Entente. Die Schweiz und Spanien blieben neutral.',
    }),
    'lager',
  ],
  [
    'begriffe',
    'Für das Verständnis der Zeit sind einige Begriffe wichtig. Manche wurden schon damals gebraucht, andere erst später von der Forschung geprägt.',
    match(
      'Ordne jedem Begriff seine Erklärung zu.',
      [
        ['Chauvinismus', 'blinde Überschätzung der eigenen Nation'],
        ['Militarismus', 'Vorrang militärischer Werte in Staat und Alltag'],
        ['Imperialismus', 'Streben nach Herrschaft über fremde Gebiete'],
        ['Pazifismus', 'Ablehnung von Krieg als Mittel der Politik'],
      ],
      'Teilung der Macht zwischen Parlament und Regierung',
      'Chauvinismus, Militarismus und Imperialismus steigerten die Kriegsgefahr. Der Pazifismus wollte Konflikte ohne Waffen lösen.',
    ),
    'begriff',
  ],
  [
    'multi-alltag',
    'Nationale und militärische Vorbilder wurden schon Kindern vermittelt. Uniformen genossen im Kaiserreich hohes Ansehen.',
    multi(
      'Wo begegnete Kindern im Kaiserreich die Verehrung des Militärs? Wähle alle aus.',
      ['Spielzeugsoldaten und Matrosenanzüge', 'Lieder und Gedenkfeiern in der Schule', 'Aufmärsche und Paraden in den Städten'],
      ['Schulfächer, die für Abrüstung warben', 'Kinderbücher, die Soldaten verspotteten'],
      'Spielzeug, Kleidung, Schule und Paraden machten das Militärische alltäglich. Für Abrüstung warb die Schule in der Regel nicht.',
    ),
  ],
  [
    'ablauf',
    'Wer die Reihenfolge kennt, kann Zusammenhänge besser erkennen. Zwischen manchen Ereignissen lagen nur wenige Jahre, zwischen anderen Jahrzehnte.',
    sort(
      'Ordne chronologisch (ältestes zuerst).',
      [
        'Das Deutsche Kaiserreich wird ausgerufen',
        'Bertha von Suttners Antikriegsroman erscheint',
        'Die erste Haager Friedenskonferenz tagt',
        'In Sarajevo wird der Thronfolger ermordet',
        'Das Deutsche Reich bittet um Waffenstillstand',
      ],
      'Kaiserreich 1871, Suttners Roman 1889, Haager Konferenz 1899, Attentat 1914, Waffenstillstandsgesuch 1918.',
    ),
    'anlass',
  ],
])

// ---------------------------------------------------------------------------
// Imperialismus und Kolonialpolitik, Völkermord an den Herero und Nama
// ---------------------------------------------------------------------------
const IMPERIALISMUS = topic('imperialismus', 'Kolonialismus', [
  [
    'motive',
    'Europäische Mächte, die USA und Japan begründeten ihre Eroberungen auf verschiedene Weise. Meist wirkten mehrere Antriebe zugleich.',
    classify(
      'Welche Art von Antrieb steckt dahinter? Ordne zu.',
      ['Wirtschaft', 'Machtpolitik', 'Weltanschauung'],
      [
        ['Günstige Rohstoffe für die Fabriken sichern', 0],
        ['Neue Absatzmärkte für Waren gewinnen', 0],
        ['Stützpunkte für die Kriegsflotte erwerben', 1],
        ['Im Ansehen mit den Nachbarn gleichziehen', 1],
        ['Andere Menschen „erziehen“ und bekehren wollen', 2],
        ['Die eigene „Rasse“ für höherwertig halten', 2],
      ],
      'Wirtschaftliche Ziele, Machtstreben und Überlegenheitsdenken stützten sich gegenseitig. Die Rassenlehre ist wissenschaftlich falsch.',
    ),
  ],
  [
    'buelow',
    '1897 verteidigte der Staatssekretär des Auswärtigen, Bernhard von Bülow, im Reichstag die Außenpolitik. Kurz zuvor hatte das Reich in China Fuß gefasst.',
    quote(
      'Welchen Anspruch erhebt der Redner mit diesem Satz?',
      'Mit einem Worte: wir wollen niemand in den Schatten stellen, aber wir verlangen auch unseren Platz an der Sonne.',
      'Bernhard von Bülow, Reichstag, 6. Dezember 1897',
      'Deutschland will bei der Aufteilung der Welt nicht zurückstehen',
      [
        'Deutschland will künftig auf alle Kolonien verzichten',
        'Deutschland will seine Flotte den Briten unterstellen',
        'Deutschland will nur noch innerhalb Europas Handel treiben',
      ],
      'Der „Platz an der Sonne“ wurde zum Schlagwort für deutsche Weltmachtansprüche.',
    ),
    'sonne',
  ],
  [
    'karikatur',
    'Die britische Satirezeitschrift „Punch“ zeichnete 1892 den Unternehmer und Politiker Cecil Rhodes. Er wollte Eisenbahn und Telegraf quer durch einen Kontinent führen.',
    source({
      mode: 'image',
      question: 'Deute die Karikatur: Ordne jedem Punkt die passende Deutung zu.',
      source: original('Edward Linley Sambourne', 'The Rhodes Colossus', 1892, 'Punch, Dezember 1892'),
      image: {
        src: '/history/ge-k8p3-rhodes.png',
        alt: 'Schwarz-Weiß-Zeichnung: Ein riesiger Mann steht breitbeinig auf einer Landkarte, hält mit ausgebreiteten Armen einen Draht, in einer Hand einen Tropenhelm, über der Schulter ein Gewehr',
        attribution: 'E. L. Sambourne, Punch 1892, gemeinfrei (Wikimedia Commons)',
        width: 500,
        height: 648,
      },
      points: [
        { x: 27, y: 87, meaning: 'Ein Fuß steht im Süden Afrikas, wo Briten herrschen' },
        { x: 24, y: 38, meaning: 'Der Draht: eine Telegrafenlinie durch Afrika' },
        { x: 41, y: 46, meaning: 'Das Gewehr: Herrschaft stützt sich auf Waffen' },
        { x: 63, y: 62, meaning: 'Der andere Fuß reicht bis nach Ägypten im Norden' },
      ],
      distractors: ['Ein Friedensvertrag der afrikanischen Herrscher'],
      solution: 'Fuß im Süden, Telegrafendraht, Gewehr, Fuß im Norden',
      explanation: 'Die übergroße Figur steht für den britischen Anspruch, Afrika „vom Kap bis Kairo“ zu beherrschen. Die Menschen dort kommen im Bild nicht vor.',
    }),
    'rhodes',
  ],
  [
    'kongokonferenz',
    'Von November 1884 bis Februar 1885 trafen sich auf Einladung Bismarcks Vertreter mehrerer Staaten in Berlin. Es ging um Handel und Ansprüche in Afrika.',
    mc(
      'Wer saß bei der Berliner Afrika-Konferenz 1884/85 nicht mit am Tisch?',
      'Vertreter der Menschen, die in Afrika lebten',
      [
        'Abgesandte der britischen Regierung in London',
        'Abgesandte der französischen Regierung in Paris',
        'Abgesandte des gastgebenden Deutschen Reiches',
      ],
      'Europäische Staaten, die USA und das Osmanische Reich verhandelten über Regeln, ohne afrikanische Gesellschaften zu beteiligen.',
    ),
  ],
  [
    'krisen',
    'Wo sich die Ansprüche der Mächte überschnitten, drohte Streit. Manchmal gaben sie nach, manchmal blieb Misstrauen zurück.',
    match(
      'Ordne jedem Ereignis die passende Beschreibung zu.',
      [
        ['Faschoda 1898', 'Briten und Franzosen stoßen am Nil aufeinander'],
        ['Erste Marokkokrise 1905/06', 'Deutschland bleibt auf der Konferenz fast allein'],
        ['Zweite Marokkokrise 1911', 'Ein deutsches Kanonenboot erscheint vor Agadir'],
        ['Kongokonferenz 1884/85', 'Regeln für Handel und Besitznahme werden vereinbart'],
      ],
      'Japan besiegt die russische Flotte in Ostasien',
      'Faschoda endete mit französischem Rückzug. Die Marokkokrisen zeigten, wie eng Frankreich und Großbritannien zusammenstanden.',
    ),
    'krisen',
  ],
  [
    'karte-krisen',
    'Die Konkurrenz um Kolonien führte an weit entfernten Orten zu Spannungen zwischen europäischen Regierungen. Zeitungen berichteten ausführlich darüber.',
    map({
      mode: 'select',
      map: 'welt',
      question: 'An welchen Orten entstanden 1898 und 1911 Krisen zwischen europäischen Mächten um Afrika? Wähle beide.',
      places: [
        { id: 'faschoda', name: 'Faschoda', lon: 32.1, lat: 9.9 },
        { id: 'agadir', name: 'Agadir', lon: -9.6, lat: 30.4 },
        { id: 'kapstadt', name: 'Kapstadt', lon: 18.4, lat: -33.9 },
        { id: 'sansibar', name: 'Sansibar', lon: 39.2, lat: -6.2 },
        { id: 'lagos', name: 'Lagos', lon: 3.4, lat: 6.5 },
      ],
      targets: ['faschoda', 'agadir'],
      window: [-30, -40, 55, 40],
      names: true,
      solution: 'Faschoda und Agadir',
      explanation: '1898 standen sich bei Faschoda am Weißen Nil Briten und Franzosen gegenüber. 1911 löste die Fahrt eines deutschen Kanonenboots nach Agadir die zweite Marokkokrise aus.',
    }),
    'krisen',
  ],
  [
    'herero-lage',
    'In der Kolonie Deutsch-Südwestafrika, dem heutigen Namibia, lebten unter anderem Herero und Nama. Die Herero waren vor allem Rinderhalter.',
    cause(
      'Verbinde jede Ursache mit ihrer Folge.',
      [
        ['Siedler nehmen immer mehr Weideland', 'Herero erheben sich im Januar 1904'],
        ['Deutsche Truppen sperren Wasserstellen ab', 'Viele Geflohene verdursten in der Wüste'],
        ['Gefangene werden in Lager gesperrt', 'Hunger und Krankheiten töten sehr viele'],
        ['Die Nama erfahren, wie gegen die Herero Krieg geführt wird', 'Nama unter Hendrik Witbooi greifen zu den Waffen'],
      ],
      'Landraub und Demütigungen führten zum Widerstand. Die Antwort der deutschen Kolonialmacht richtete sich auf Vernichtung.',
    ),
    'herero',
  ],
  [
    'handelnde',
    'Die Herero und Nama waren keine stummen Opfer. Ihre Anführer trafen eigene Entscheidungen, verhandelten und leisteten Widerstand.',
    classify(
      'Von wem ging die Handlung aus? Ordne zu.',
      ['Herero und Nama', 'Deutsche Kolonialmacht'],
      [
        ['Samuel Maharero ruft zum Widerstand auf', 0],
        ['Anweisung, Frauen und Kinder der Siedler zu verschonen', 0],
        ['Hendrik Witbooi kündigt das Bündnis auf', 0],
        ['Das Sandfeld wird abgeriegelt', 1],
        ['Gefangene müssen Zwangsarbeit leisten', 1],
        ['Truppen aus Europa werden nachgeschickt', 1],
      ],
      'Maharero führte den Aufstand der Herero, Witbooi führte Nama in den Kampf. Absperrung, Zwangsarbeit und Lager gingen von den Deutschen aus.',
    ),
    'herero',
  ],
  [
    'befehl',
    'Nach den Kämpfen am Waterberg erließ General Lothar von Trotha am 2. Oktober 1904 eine Bekanntmachung an die Herero. Die Reichsregierung ließ sie erst Wochen später zurücknehmen.',
    source({
      mode: 'evidence',
      question: 'Markiere die Stellen, die zeigen, dass sich der Befehl auch gegen Frauen und Kinder richtete.',
      source: original('Lothar von Trotha', 'Proklamation an das Volk der Herero', 1904, '2. Oktober 1904'),
      context: 'Befehl eines deutschen Generals. Die Sprache ist die des Täters und abwertend.',
      statement: 'Der Befehl traf auch Frauen und Kinder.',
      segments: [
        { text: 'Innerhalb der Deutschen Grenze wird jeder Herero mit oder ohne Gewehr, mit oder ohne Vieh erschossen,' },
        { text: 'ich nehme keine Weiber und keine Kinder mehr auf,', evidence: true },
        { text: 'treibe sie zu ihrem Volke zurück oder lasse auch auf sie schießen.', evidence: true },
      ],
      solution: 'ich nehme keine Weiber und keine Kinder mehr auf … lasse auch auf sie schießen',
      explanation: 'Ein Zusatz für die Soldaten verlangte, über Frauen und Kinder hinwegzuschießen. Auch so wurden sie in die Wüste getrieben, wo sehr viele starben. Historiker werten das Vorgehen als Völkermord.',
    }),
    ['herero', 'voelkermord'],
  ],
  [
    'begriff-voelkermord',
    'Seit 1948 gibt es eine Konvention der Vereinten Nationen gegen ein besonders schweres Verbrechen. Gemeint ist die Absicht, eine nationale, ethnische oder religiöse Gruppe ganz oder teilweise zu zerstören.',
    write(
      'Wie nennt man das Verbrechen, das Deutschland an den Herero und Nama beging? Nenne den Fachbegriff.',
      ['Völkermord', 'Genozid', 'ein Völkermord', 'ein Genozid'],
      'Der Völkermord von 1904 bis 1908 gilt als der erste des 20. Jahrhunderts. Nach Schätzungen starben Zehntausende Menschen.',
    ),
    'voelkermord',
  ],
  [
    'heute',
    'Nachfahren der Herero und Nama fordern seit Jahrzehnten Anerkennung und Entschädigung. Seit 2015 verhandelten die Regierungen Deutschlands und Namibias über eine gemeinsame Erklärung zur Kolonialzeit.',
    mc(
      'Welche Aussage zum heutigen Stand trifft zu?',
      'Deutschland spricht von Völkermord, die Erklärung ist umstritten',
      [
        'Deutschland bestreitet bis heute jede Gewalt in der früheren Kolonie',
        'Die Nachfahren waren an allen Gesprächen gleichberechtigt beteiligt',
        'Die Frage wurde schon 1908 durch einen Friedensvertrag beigelegt',
      ],
      '2021 erkannte die Bundesregierung den Völkermord an. Die gemeinsame Erklärung wurde nur vorläufig unterzeichnet (paraphiert). Viele Vertreter der Herero und Nama kritisieren, nicht ausreichend beteiligt worden zu sein.',
    ),
    'voelkermord',
  ],
  [
    'sichtweisen',
    'Über Kolonien wurde unterschiedlich gesprochen, je nachdem, wer sprach. Die Stimmen der Kolonisierten fanden in Europa wenig Gehör.',
    source({
      mode: 'text',
      question: 'Zwei Stimmen über den Bau einer Bahnlinie in einer Kolonie: Markiere, was die Kolonialmacht behauptet und was Betroffene erleben.',
      source: example('Stimmen zum Bahnbau', 1905),
      categories: ['Rechtfertigung der Herrschaft', 'Erfahrung der Betroffenen'],
      segments: [
        { text: 'Mit der Eisenbahn bringen wir dem Land den Fortschritt.', category: 'Rechtfertigung der Herrschaft' },
        { text: 'Unsere Männer wurden gezwungen, ohne Lohn an den Gleisen zu graben.', category: 'Erfahrung der Betroffenen' },
        { text: 'Die Strecke ist zweihundert Kilometer lang.' },
        { text: 'Die Bahn läuft über das Land, auf dem unser Vieh weidete.', category: 'Erfahrung der Betroffenen' },
        { text: 'Ohne unsere Ordnung bliebe dieses Gebiet für immer zurück.', category: 'Rechtfertigung der Herrschaft' },
      ],
      solution: 'Rechtfertigung: Fortschritt, Ordnung. Erfahrung: Zwangsarbeit, verlorene Weiden.',
      explanation: 'Die Rechtfertigung stellt Herrschaft als Hilfe dar. Die Betroffenen berichten von Zwang und Verlust.',
    }),
  ],
  [
    'zeitstrahl',
    'Der Wettlauf um Kolonien erreichte in den Jahrzehnten vor 1914 seinen Höhepunkt. Auch das Deutsche Reich beteiligte sich, allerdings später als andere.',
    timeline({
      mode: 'place',
      question: 'Lege die vier Ereignisse auf den Zeitstrahl.',
      axis: { min: 1880, max: 1920, step: 1, tickStep: 10 },
      events: [
        { label: 'Berliner Afrika-Konferenz beginnt', year: 1884, tolerance: 2 },
        { label: 'Bülows Rede zum Platz an der Sonne', year: 1897, tolerance: 3 },
        { label: 'Aufstand der Herero', year: 1904, tolerance: 2 },
        { label: 'Kanonenboot vor Agadir', year: 1911, tolerance: 2 },
      ],
      solution: '1884 Konferenz, 1897 Bülows Rede, 1904 Aufstand, 1911 Agadir',
      explanation: 'Auf die Regeln von 1884/85 folgten rasche Besitznahmen. Kriege in den Kolonien und Krisen zwischen den Mächten schlossen sich an.',
    }),
    'krisen',
  ],
  [
    'definition',
    'Das Wort kommt vom lateinischen „imperium“ für Befehlsgewalt oder Reich. Die Jahrzehnte um 1900 werden oft nach diesem Streben benannt.',
    write(
      'Wie heißt das Streben von Staaten, ihre Herrschaft über andere Länder und Völker auszudehnen?',
      ['Imperialismus', 'der Imperialismus'],
      'Imperialismus meint direkte Herrschaft in Kolonien, aber auch wirtschaftlichen und politischen Druck.',
    ),
  ],
  [
    'multi-herrschaft',
    'Kolonialherrschaft veränderte das Leben der Menschen tief. Verwaltungen, Siedler und Firmen verfolgten vor allem eigene Interessen.',
    multi(
      'Was kennzeichnete die europäische Kolonialherrschaft häufig? Wähle alle aus.',
      ['Enteignung von Land', 'Zwang zur Arbeit', 'Ungleiches Recht für Einheimische und Weiße'],
      ['Gleiches Wahlrecht für alle Bewohner', 'Freie Wahl der Kolonialregierung'],
      'Land, Arbeit und Recht wurden zugunsten der Kolonialmacht geordnet. Mitbestimmung gab es für Einheimische in der Regel nicht.',
    ),
  ],
])

// ---------------------------------------------------------------------------
// Bündnispolitik 1871–1914
// ---------------------------------------------------------------------------
const BUENDNISSE = topic('buendnisse', 'Bündnispolitik Otto von Bismarcks', [
  [
    'kissingen',
    'Nach 1871 fürchtete Bismarck, andere Mächte könnten sich gegen das neue Reich zusammenschließen. 1877 diktierte er in Bad Kissingen seine Überlegungen.',
    quote(
      'Welches Ziel beschreibt Bismarck?',
      '[…] einer politischen Gesamtsituation, in welcher alle Mächte außer Frankreich unser bedürfen, und von Koalitionen gegen uns […] nach Möglichkeit abgehalten werden.',
      'Otto von Bismarck, Kissinger Diktat, 15. Juni 1877 (gekürzt)',
      'Andere Staaten sollen Deutschland brauchen statt sich gegen es zu verbünden',
      [
        'Deutschland soll möglichst bald weitere Länder in Europa erobern und behalten',
        'Deutschland soll sich mit Frankreich gegen alle anderen Mächte verbünden',
        'Deutschland soll gar keine Verträge mit anderen Mächten abschließen',
      ],
      'Bismarck wollte keinen Landerwerb, sondern eine Lage, in der die anderen auf Deutschland angewiesen sind. Nur Frankreich blieb außen vor.',
    ),
    'kissingen',
  ],
  [
    'saturiert',
    'Bismarck erklärte nach 1871 wiederholt, das Reich wolle keine weiteren Gebiete in Europa. Das sollte die Nachbarn beruhigen.',
    write(
      'Bismarck nannte das Reich „…“, also gesättigt: Es brauche keine weiteren Gebiete. Welches Fremdwort passt?',
      ['saturiert', 'ein saturiertes Reich'],
      '„Saturiert“ bedeutet gesättigt. Die Botschaft an die Nachbarn lautete: Von uns geht kein neuer Eroberungskrieg aus.',
    ),
    'kissingen',
  ],
  [
    'vertraege',
    'Bismarck schuf ein Netz mehrerer Verträge, von denen manche geheim waren. Die Partner sollten sich nicht gemeinsam gegen Deutschland wenden.',
    match(
      'Ordne jedem Vertrag seinen Inhalt zu.',
      [
        ['Zweibund 1879', 'Beistand mit Österreich-Ungarn gegen einen russischen Angriff'],
        ['Dreibund 1882', 'Italien tritt an die Seite der beiden Mittelmächte'],
        ['Rückversicherungsvertrag 1887', 'Deutschland und Russland sichern sich Neutralität zu'],
        ['Entente cordiale 1904', 'Briten und Franzosen legen Kolonialstreit bei'],
      ],
      'Großbritannien verspricht Deutschland militärischen Beistand',
      'Die ersten drei Verträge gehören zu Bismarcks System. Die Entente cordiale entstand erst lange nach seinem Rücktritt.',
    ),
    'vertraege',
  ],
  [
    'zeitstrahl',
    'Zwischen 1879 und 1907 änderten sich die Bündnisse erheblich. Erst entstand ein Netz um Deutschland, dann ein zweiter Block.',
    timeline({
      mode: 'place',
      question: 'Lege die vier Verträge und Ereignisse auf den Zeitstrahl.',
      axis: { min: 1875, max: 1915, step: 1, tickStep: 10 },
      events: [
        { label: 'Zweibund', year: 1879, tolerance: 2 },
        { label: 'Rückversicherungsvertrag', year: 1887, tolerance: 2 },
        { label: 'Bündnis Frankreich und Russland', year: 1894, tolerance: 3 },
        { label: 'Entente cordiale', year: 1904, tolerance: 3 },
      ],
      solution: '1879 Zweibund, 1887 Rückversicherung, 1894 Frankreich–Russland, 1904 Entente cordiale',
      explanation: 'Als der Vertrag mit Russland 1890 nicht verlängert wurde, näherten sich Russland und Frankreich an. 1904 folgte die Verständigung zwischen London und Paris.',
    }),
    'vertraege',
  ],
  [
    'karikatur',
    'Im März 1890 musste der Reichskanzler nach Streit mit dem jungen Kaiser zurücktreten. Die britische Zeitschrift „Punch“ zeichnete dazu ein Bild aus der Seefahrt.',
    source({
      mode: 'image',
      question: 'Deute die Karikatur: Ordne jedem Punkt die passende Deutung zu.',
      source: original('John Tenniel', 'Dropping the Pilot', 1890, 'Punch, 29. März 1890'),
      image: {
        src: '/history/ge-k8p3-lotse.jpg',
        alt: 'Zeichnung: Ein älterer Mann in Seemannsjacke steigt außen an einem Schiff eine Leiter hinab, oben lehnt ein Mann mit Krone über der Bordwand',
        attribution: 'John Tenniel, Punch 1890, gemeinfrei (Wikimedia Commons)',
        width: 500,
        height: 783,
      },
      points: [
        { x: 59, y: 19, meaning: 'Wilhelm II. sieht dem Abschied zu' },
        { x: 47, y: 51, meaning: 'Bismarck, der Lotse, geht von Bord' },
        { x: 30, y: 62, meaning: 'Die Leiter: der Abstieg aus dem Amt' },
      ],
      distractors: ['Der russische Zar übernimmt das Steuer', 'Frankreich greift das Schiff an'],
      solution: 'Kaiser schaut zu, Bismarck geht, Leiter als Abstieg',
      explanation: 'Das Schiff steht für den Staat. Wer den erfahrenen Lotsen entlässt, riskiert die Fahrt: So lässt sich die Zeichnung lesen.',
    }),
    'lotse',
  ],
  [
    'ruecktritt-folge',
    'Nach Bismarcks Rücktritt setzte die neue Führung andere Schwerpunkte. Innerhalb weniger Jahre veränderte sich die Lage Deutschlands in Europa deutlich.',
    cause(
      'Verbinde jede Ursache mit ihrer Folge.',
      [
        ['Der Vertrag mit Russland wird 1890 nicht verlängert', 'Russland nähert sich Frankreich an'],
        ['Deutschland baut eine große Flotte', 'Großbritannien sucht Verständigung mit Paris und Petersburg'],
        ['Österreich-Ungarn annektiert 1908 Bosnien', 'Der Streit mit Serbien und Russland verschärft sich'],
        ['Zwei Bündnisblöcke stehen sich gegenüber', 'Ein Balkankonflikt kann ganz Europa erfassen'],
      ],
      'Jeder Schritt veränderte das Gleichgewicht. Am Ende standen sich die Lager starr gegenüber.',
    ),
  ],
  [
    'karte-1914',
    'Bis 1914 waren in Europa zwei Lager entstanden. Ein Mitglied des Dreibunds hielt sich bei Kriegsbeginn allerdings heraus.',
    map({
      mode: 'color',
      map: 'europa-1914',
      question: 'Bündnisse vor 1914: Färbe die Staaten nach Dreibund oder Triple Entente.',
      regions: ['deutschland', 'oesterreich-ungarn', 'italien', 'frankreich', 'russland', 'grossbritannien', 'schweiz', 'schweden'],
      categories: ['Dreibund', 'Triple Entente'],
      answers: {
        Dreibund: ['deutschland', 'oesterreich-ungarn', 'italien'],
        'Triple Entente': ['frankreich', 'russland', 'grossbritannien'],
      },
      names: true,
      solution: 'Dreibund: Deutschland, Österreich-Ungarn, Italien; Entente: Frankreich, Russland, Großbritannien',
      explanation: 'Italien gehörte zum Dreibund, erklärte sich 1914 aber neutral und trat 1915 auf der Gegenseite in den Krieg ein. Schweiz und Schweden gehörten keinem Bund an.',
    }),
    'entente',
  ],
  [
    'italien',
    'Der Dreibund war als Verteidigungsbündnis gedacht. Seine Pflichten galten nur unter bestimmten Bedingungen.',
    mc(
      'Wie verhielt sich Italien bei Kriegsbeginn 1914?',
      'Es blieb zunächst neutral und wechselte 1915 die Seite',
      [
        'Es kämpfte von Anfang an fest an deutscher Seite',
        'Es erklärte als erster Staat Österreich den Krieg',
        'Es blieb bis zum Ende des Krieges völlig neutral',
      ],
      'Italien sah keinen Bündnisfall. 1915 schloss es in London ein Abkommen mit der Entente und erklärte Österreich-Ungarn den Krieg.',
    ),
    'lager',
  ],
  [
    'urteil',
    'Ein Urteil über Bismarcks Bündnissystem fällt unter Forschenden nicht einheitlich aus. Manche loben die Friedenssicherung, andere sehen ein kompliziertes, brüchiges Gebilde.',
    source({
      mode: 'text',
      question: 'Markiere, was für die Stärke und was für die Schwäche von Bismarcks Bündnissen spricht.',
      source: example('Streitgespräch über Bismarcks Außenpolitik', 2024),
      categories: ['Stärke', 'Schwäche'],
      segments: [
        { text: 'Nach 1871 führte das Reich unter ihm keinen Krieg in Europa.', category: 'Stärke' },
        { text: 'Die Verträge passten teils kaum zueinander.', category: 'Schwäche' },
        { text: 'Bismarck wurde 1890 entlassen.' },
        { text: 'Frankreich fand lange keinen mächtigen Partner.', category: 'Stärke' },
        { text: 'Viel hing an dem Geschick einer einzigen Person.', category: 'Schwäche' },
      ],
      solution: 'Stärke: Frieden, Frankreich allein. Schwäche: Widersprüche, Abhängigkeit von einer Person.',
      explanation: 'Beide Seiten haben Argumente. Ein Urteil muss sie abwägen.',
    }),
  ],
  [
    'ablauf',
    'Die Krisen vor 1914 folgten dichter aufeinander. Jede ließ die Fronten zwischen den Lagern härter werden.',
    sort(
      'Ordne chronologisch (ältestes zuerst).',
      [
        'Drei Kaiser verabreden sich zu gemeinsamer Haltung',
        'Deutschland und Österreich-Ungarn schließen den Zweibund',
        'Russland und Frankreich verbünden sich',
        'Österreich-Ungarn annektiert Bosnien und Herzegowina',
        'Auf dem Balkan werden zwei Kriege geführt',
      ],
      'Dreikaiserabkommen 1873, Zweibund 1879, französisch-russisches Bündnis 1894, Annexion 1908, Balkankriege 1912/13.',
    ),
  ],
  [
    'blockbildung',
    'Aus dem Ausgleich zwischen Großbritannien, Frankreich und Russland entstand ab 1904 eine neue Verbindung. Sie war lockerer als ein fester Kriegspakt.',
    write(
      'Wie nennt man die Verbindung von Großbritannien, Frankreich und Russland seit 1907?',
      ['Triple Entente', 'Entente', 'die Triple Entente', 'die Entente', 'Tripelentente'],
      '1904 einigten sich London und Paris, 1907 London und Petersburg. So entstand die Triple Entente.',
    ),
    'entente',
  ],
  [
    'geheim',
    'Viele Abmachungen jener Zeit wurden nicht veröffentlicht. Parlamente und Bevölkerung erfuhren oft erst spät davon.',
    mc(
      'Warum konnten geheime Absprachen die Lage gefährlicher machen?',
      'Niemand wusste sicher, wer wem im Ernstfall hilft',
      [
        'Keine Regierung durfte danach ihr Heer vergrößern',
        'Jeder Streit musste vor ein Schiedsgericht kommen',
        'Die Parlamente mussten jeden Schritt vorher erlauben',
      ],
      'Unklarheit über die Pflichten der anderen verleitete zu Fehlschätzungen.',
    ),
  ],
  [
    'vergleich',
    'Die Außenpolitik unter Bismarck und unter Wilhelm II. unterschied sich deutlich. Seit 1897 sprach man von „Weltpolitik“.',
    classify(
      'Gehört das eher zu Bismarcks Außenpolitik oder zur Zeit Wilhelms II.?',
      ['Bismarck (1871–1890)', 'Wilhelm II. (ab 1890)'],
      [
        ['Das Reich gilt als gesättigt', 0],
        ['Gute Verbindungen auch nach Russland', 0],
        ['Berliner Kongress als Vermittler auf dem Balkan', 0],
        ['Ein „Platz an der Sonne“ wird gefordert', 1],
        ['Eine Schlachtflotte fordert Großbritannien heraus', 1],
        ['Der Draht nach Russland reißt', 1],
      ],
      'Bismarck wollte vor allem absichern, was erreicht war. Unter Wilhelm II. trat der Anspruch auf Weltgeltung in den Vordergrund.',
    ),
    'kongress',
  ],
  [
    'vermittler',
    '1878 trafen sich die Großmächte in Berlin, um nach einem russisch-türkischen Krieg den Balkan neu zu ordnen. Bismarck leitete die Verhandlungen.',
    mc(
      'Als was wollte Bismarck auf dem Berliner Kongress 1878 auftreten?',
      'Als „ehrlicher Makler“ zwischen den Mächten',
      [
        'Als Eroberer weiter Gebiete auf dem Balkan',
        'Als Verbündeter Frankreichs gegen Russland',
        'Als Schutzherr der Völker auf dem Balkan',
      ],
      'Deutschland hatte dort keine eigenen Gebietsziele. Russland war mit dem Ergebnis dennoch unzufrieden.',
    ),
    'kongress',
  ],
  [
    'multi-bruch',
    'Bündnisse allein führen nicht zum Krieg. Gefährlich wurden sie zusammen mit anderen Entwicklungen.',
    multi(
      'Was verschärfte die Gegensätze zwischen den Lagern vor 1914? Wähle alle aus.',
      ['Wettbewerb beim Bau von Kriegsschiffen', 'Krisen um Marokko', 'Kriege und Streit auf dem Balkan'],
      ['Gemeinsame Abrüstung aller Großmächte', 'Auflösung sämtlicher Militärbündnisse'],
      'Flottenbau, Marokkokrisen und Balkankonflikte erhöhten das Misstrauen. Abgerüstet wurde nicht.',
    ),
  ],
])

// ---------------------------------------------------------------------------
// Ursachen, Julikrise, Kriegsschuld als Forschungsdebatte
// ---------------------------------------------------------------------------
const URSACHEN = topic('ursachen', 'Julikrise', [
  [
    'julikrise-zeit',
    'Zwischen dem Attentat und dem Krieg der Großmächte lagen nur wenige Wochen. In dieser Zeit fielen mehrere folgenreiche Entscheidungen in verschiedenen Hauptstädten.',
    timeline({
      mode: 'place',
      question: 'Julikrise 1914: Lege die fünf Schritte auf den Zeitstrahl.',
      axis: { unit: 'date', min: '1914-06-21', max: '1914-08-11', step: 'day' },
      events: [
        { label: 'Attentat auf den Thronfolger', date: '1914-06-28', tolerance: 2 },
        { label: 'Berlin sagt Wien Beistand zu', date: '1914-07-05', tolerance: 2 },
        { label: 'Ultimatum an Serbien', date: '1914-07-23', tolerance: 2 },
        { label: 'Österreich erklärt Serbien Krieg', date: '1914-07-28', tolerance: 2 },
        { label: 'Britischer Kriegseintritt', date: '1914-08-04', tolerance: 2 },
      ],
      solution: '28.6. Attentat, 5.7. Beistand, 23.7. Ultimatum, 28.7. Kriegserklärung, 4.8. Großbritannien',
      explanation: 'Zwischen Attentat und Ultimatum vergingen mehr als drei Wochen, danach ging alles innerhalb weniger Tage.',
    }),
    ['julikrise', 'blankoscheck'],
  ],
  [
    'julikrise-kette',
    'In der Julikrise traf jede Regierung eigene Entscheidungen. Jede wirkte auf die nächste, doch keine war zwangsläufig.',
    sort(
      'Julikrise: Ordne die Schritte chronologisch (ältestes zuerst).',
      [
        'Wien holt sich in Berlin Rückendeckung',
        'Serbien antwortet auf das Ultimatum',
        'Österreich-Ungarn erklärt Serbien den Krieg',
        'Russland ordnet die allgemeine Mobilmachung an',
        'Deutschland erklärt Russland den Krieg',
      ],
      '5./6. Juli Beistand, 25. Juli Antwort, 28. Juli Krieg gegen Serbien, 30. Juli russische Generalmobilmachung, 1. August deutsche Kriegserklärung.',
    ),
    ['julikrise', 'blankoscheck'],
  ],
  [
    'blankoscheck',
    'Nach dem Attentat schickte Österreich-Ungarn einen Gesandten nach Berlin. Der Reichskanzler ließ der Regierung in Wien daraufhin eine Antwort übermitteln.',
    quote(
      'Was bedeutet diese Zusage?',
      '[…] und seiner alten Freundschaft treu an Seite Österreich-Ungarns stehen werde.',
      'Reichskanzler Bethmann Hollweg an den Botschafter in Wien über den Kaiser, Telegramm vom 6. Juli 1914 (Die deutschen Dokumente zum Kriegsausbruch, Nr. 15; gekürzt)',
      'Deutschland sichert Österreich-Ungarn seine Unterstützung zu',
      [
        'Deutschland will im Konflikt mit Serbien neutral bleiben',
        'Deutschland verlangt den Verzicht auf jedes Vorgehen',
        'Deutschland überlässt die Entscheidung einer Konferenz',
      ],
      'Die weitgehende Zusage heißt oft „Blankoscheck“. Sie ermutigte Wien, gegen Serbien hart vorzugehen.',
    ),
    'blankoscheck',
  ],
  [
    'blankoscheck-wort',
    'Nach dem Attentat wollte Wien wissen, ob Berlin es bei einem Vorgehen gegen Serbien stützen würde. Die Antwort fiel sehr weitgehend aus.',
    write(
      'Unter welchem Schlagwort ist die deutsche Beistandszusage an Österreich-Ungarn vom Juli 1914 bekannt?',
      ['Blankoscheck', 'Blankovollmacht', 'der Blankoscheck', 'Blanko-Scheck', 'die Blankovollmacht'],
      'Kaiser und Kanzler sagten Beistand zu, ohne Bedingungen für das Vorgehen gegen Serbien zu stellen.',
    ),
    'blankoscheck',
  ],
  [
    'langfristig',
    'Forschende unterscheiden zwischen Entwicklungen, die über Jahre Spannung aufbauten, und dem Ereignis, das die Krise auslöste. Beides gehört zu einer vollständigen Erklärung.',
    classify(
      'Langfristige Ursache oder unmittelbarer Anlass? Ordne zu.',
      ['Langfristige Ursache', 'Unmittelbarer Anlass'],
      [
        ['Wettrüsten der Großmächte', 0],
        ['Feste Bündnisblöcke', 0],
        ['Übersteigerter Nationalismus', 0],
        ['Rivalität um Kolonien und Einfluss', 0],
        ['Die Ermordung des Thronfolgers', 1],
      ],
      'Die langfristigen Ursachen machten Europa anfällig. Das Attentat löste die Krise aus, erklärt den Weltkrieg aber nicht allein.',
    ),
  ],
  [
    'attentaeter',
    'Am 28. Juni 1914 besuchte Erzherzog Franz Ferdinand eine Stadt in Bosnien. Ein junger Mann aus einer nationalistischen Jugendbewegung schoss auf ihn und seine Frau.',
    write(
      'In welcher Stadt wurde der österreichisch-ungarische Thronfolger 1914 ermordet?',
      ['Sarajevo', 'Sarajewo', 'in Sarajevo'],
      'Der Attentäter Gavrilo Princip wollte die südslawischen Gebiete von der Herrschaft Österreich-Ungarns lösen.',
    ),
    'anlass',
  ],
  [
    'fischer',
    'Über die Verantwortung für 1914 wurde mehrfach heftig gestritten, besonders in den 1960er Jahren und wieder rund hundert Jahre nach Kriegsbeginn. Neue Fragen und neu gelesene Quellen verändern solche Urteile.',
    classify(
      'Fritz Fischer (1961) und Christopher Clark (2012): Wem passt welche Aussage? Die Sätze sind sinngemäß.',
      ['Fritz Fischer', 'Christopher Clark'],
      [
        ['Die deutsche Führung trägt einen erheblichen Teil der Verantwortung', 0],
        ['Deutsches Machtstreben war ein wichtiger Antrieb zum Krieg', 0],
        ['Viele Entscheidungen in mehreren Hauptstädten wirkten zusammen', 1],
        ['Deutschland trug nicht mehr zum Ausbruch bei als andere Großmächte', 1],
      ],
      'Fischer betonte das deutsche Machtstreben und löste damit 1961 einen großen Streit aus. Clark verteilt die Verantwortung auf mehrere Mächte.',
    ),
    ['fischer', 'clark'],
  ],
  [
    'clark',
    'Der australische Historiker Christopher Clark veröffentlichte 2012 ein viel beachtetes Buch über den Kriegsausbruch. Auf Deutsch erschien es 2013.',
    mc(
      'Clark nannte sein Buch „Die Schlafwandler“. Was soll dieses Bild über die Verantwortlichen von 1914 sagen?',
      'Sie gingen große Risiken ein, ohne die Folgen klar zu sehen',
      [
        'Sie planten den Krieg gemeinsam schon Jahre vorher genau',
        'Sie bemerkten erst Monate später, dass Krieg herrschte',
        'Sie hatten keine Wahl, denn der Krieg war unausweichlich',
      ],
      'Nach Clark war der Krieg nicht unausweichlich. Kritiker wenden ein, er gewichte die Verantwortung Deutschlands und Österreich-Ungarns zu gering.',
    ),
    ['clark', 'fischer'],
  ],
  [
    'debatte',
    'Die Frage nach der Verantwortung für 1914 wird seit über hundert Jahren erörtert. Neue Quellen und neue Fragen verändern die Antworten.',
    classify(
      'Zwei Deutungen: Welches Argument stützt welche Sicht?',
      ['Große deutsche Verantwortung', 'Verantwortung breit verteilt'],
      [
        ['Berlin drängte Wien zu raschem Handeln gegen Serbien', 0],
        ['Russland machte früh mobil', 1],
        ['Führende deutsche Militärs hielten einen Krieg für günstig', 0],
        ['Frankreich bestärkte seinen Verbündeten Russland', 1],
        ['Berlin gab Vermittlungsvorschläge nur zögerlich weiter', 0],
        ['Serbiens Nationalisten forderten die Monarchie heraus', 1],
      ],
      'Beide Sichtweisen stützen sich auf Quellen. Historiker streiten vor allem darüber, wie schwer die einzelnen Punkte wiegen.',
    ),
  ],
  [
    'debatte-urteil',
    'Zur Kriegsschuld gibt es bis heute keine Deutung, der alle zustimmen. Ein gutes Urteil nennt Argumente und prüft Gegenargumente.',
    mc(
      'Welche Aussage beschreibt den Stand der Forschung am besten?',
      'Die Gewichtung der Verantwortung ist weiterhin umstritten',
      [
        'Alle Forschenden halten allein Serbien für schuldig',
        'Die Frage wurde 1919 für immer abschließend geklärt',
        'Heute gilt Deutschlands alleinige Schuld als bewiesen',
      ],
      'Fischer, Clark und andere setzen die Gewichte verschieden. Das gehört zur Geschichtswissenschaft.',
    ),
  ],
  [
    'stimmen',
    'Auch nach dem Krieg wurde darüber gestritten, wer ihn zu verantworten hatte. Aussagen dazu enthalten oft Behauptungen, Belege und Wertungen.',
    source({
      mode: 'text',
      question: 'Ein Beitrag zur Debatte: Markiere überprüfbare Angaben und Wertungen.',
      source: example('Leserbrief zur Kriegsschuld', 2024),
      categories: ['Überprüfbare Angabe', 'Wertung'],
      segments: [
        { text: 'Artikel 231 des Versailler Vertrags nennt Deutschland und seine Verbündeten verantwortlich.', category: 'Überprüfbare Angabe' },
        { text: 'Dieses Vorgehen war unverantwortlich.', category: 'Wertung' },
        { text: 'Liebe Redaktion,' },
        { text: 'Fritz Fischer veröffentlichte 1961 ein Buch zu dieser Frage.', category: 'Überprüfbare Angabe' },
        { text: 'Keine Regierung hat sich damals ehrenvoll verhalten.', category: 'Wertung' },
      ],
      solution: 'Angaben: Artikel 231, Fischers Buch. Wertungen: unverantwortlich, nicht ehrenvoll.',
      explanation: 'Vertragstext und Erscheinungsjahr lassen sich prüfen. Ob ein Verhalten verantwortungslos war, ist ein Urteil, das begründet werden muss.',
    }),
  ],
  [
    'ursache-folge',
    'Die Krise entwickelte sich Schritt für Schritt. Jede Reaktion veränderte die Lage der anderen Mächte.',
    cause(
      'Verbinde jede Ursache mit ihrer Folge.',
      [
        ['Ein junger Nationalist erschießt den Thronfolger', 'Wien macht Serbien verantwortlich und stellt harte Forderungen'],
        ['Serbien nimmt nicht alle Forderungen an', 'Österreich-Ungarn erklärt den Krieg'],
        ['Russland macht seine Armee mobil', 'Deutschland sieht sich unter Zeitdruck und erklärt Krieg'],
        ['Deutsche Truppen marschieren durch Belgien', 'Großbritannien tritt in den Krieg ein'],
      ],
      'Der deutsche Kriegsplan sah vor, zuerst Frankreich über das neutrale Belgien anzugreifen.',
    ),
    'belgien',
  ],
  [
    'plan',
    'Der deutsche Generalstab rechnete mit Gegnern im Westen und im Osten. Seine Planung ging davon aus, dass Russland langsam mobil macht.',
    mc(
      'Was sah die deutsche Kriegsplanung für den Fall eines Zweifrontenkriegs vor?',
      'Erst rasch Frankreich besiegen, dann gegen Russland wenden',
      [
        'Erst Russland erobern und Frankreich vorerst ignorieren',
        'Beide Gegner nur an den eigenen Grenzen abwehren',
        'Großbritannien zuerst mit der Flotte erobern',
      ],
      'Der Plan ging auf Generalstabschef Schlieffen zurück und wurde unter Moltke verändert. Er führte durch das neutrale Belgien.',
    ),
  ],
  [
    'belgien',
    'Die Großmächte hatten 1839 die Neutralität eines kleinen Nachbarlandes garantiert. Dennoch verlangte Deutschland im August 1914 freien Durchmarsch.',
    map({
      mode: 'select',
      map: 'europa-1914',
      question: 'Tippe das neutrale Land an, durch das deutsche Truppen 1914 nach Frankreich vorstießen.',
      regions: ['belgien', 'schweiz', 'daenemark', 'spanien', 'schweden', 'italien'],
      targets: ['belgien'],
      solution: 'Belgien',
      explanation: 'Der Einmarsch in Belgien war ein Bruch des Völkerrechts und trug zum Kriegseintritt Großbritanniens bei.',
    }),
    'belgien',
  ],
  [
    'begriffe',
    'In Berichten über den Sommer 1914 tauchen mehrere Fachwörter auf. Sie bezeichnen Schritte auf dem Weg in den Krieg.',
    match(
      'Ordne jedem Begriff seine Erklärung zu.',
      [
        ['Ultimatum', 'letzte Forderung mit Frist und Drohung'],
        ['Mobilmachung', 'Heer wird auf Kriegsstärke gebracht'],
        ['Kriegserklärung', 'amtliche Mitteilung, dass nun Krieg herrscht'],
        ['Neutralität', 'ein Staat hält sich aus dem Kampf heraus'],
      ],
      'Vertrag, der die Kämpfe vorläufig beendet',
      'Die Begriffe helfen, die Schritte der Julikrise genau zu beschreiben.',
    ),
  ],
])

// ---------------------------------------------------------------------------
// Kriegsverlauf 1914–1918
// ---------------------------------------------------------------------------
const VERLAUF = topic('verlauf', 'Erster Weltkrieg', [
  [
    'phasen',
    'Der Krieg dauerte mehr als vier Jahre. Manche Jahre brachten rasche Bewegungen, andere monatelange Kämpfe um wenige Kilometer.',
    timeline({
      mode: 'place',
      question: 'Lege die vier Ereignisse auf den Zeitstrahl.',
      axis: { unit: 'date', min: '1914-06-01', max: '1919-02-01', step: 'month' },
      events: [
        { label: 'Schlacht an der Marne', date: '1914-09-01', tolerance: 3 },
        { label: 'Kampf um Verdun beginnt', date: '1916-02-01', tolerance: 3 },
        { label: 'Kriegseintritt der USA', date: '1917-04-01', tolerance: 3 },
        { label: 'Waffenstillstand', date: '1918-11-01', tolerance: 3 },
      ],
      solution: 'September 1914 Marne, Februar 1916 Verdun, April 1917 USA, November 1918 Waffenstillstand',
      explanation: 'Nach der Marneschlacht erstarrte die Westfront. 1917 brachte mit dem Kriegseintritt der USA eine Wende.',
    }),
    'verdun',
  ],
  [
    'dauer',
    'Zwei große Schlachten des Jahres 1916 an der Westfront gelten als Sinnbild für das Ringen ohne Entscheidung. Beide dauerten viele Monate.',
    timeline({
      mode: 'span',
      question: 'Die Schlacht um Verdun: Ziehe den Zeitraum auf dem Zeitstrahl auf.',
      axis: { unit: 'date', min: '1915-07-01', max: '1917-07-01', step: 'month' },
      from: '1916-02-01',
      to: '1916-12-01',
      tolerance: 2,
      solution: 'Februar 1916 bis Dezember 1916',
      explanation: 'Die Kämpfe begannen am 21. Februar und endeten im Dezember 1916, ohne dass sich die Front entscheidend verschob.',
    }),
    'verdun',
  ],
  [
    'bewegung-stellung',
    'Zu Kriegsbeginn rechneten viele mit raschen Siegen. An der Westfront gruben sich die Heere aber bald in langen Linien ein.',
    classify(
      'Bewegungskrieg oder Stellungskrieg? Ordne zu.',
      ['Bewegungskrieg', 'Stellungskrieg'],
      [
        ['Truppen marschieren wochenlang quer durch Belgien', 0],
        ['Soldaten hausen monatelang in Gräben und Unterständen', 1],
        ['Die Front verschiebt sich täglich um viele Kilometer', 0],
        ['Vor den Linien liegt breiter Stacheldraht', 1],
        ['Nach Großangriffen ist kaum Boden gewonnen', 1],
        ['Reiter erkunden das Gelände weit vor dem Heer', 0],
      ],
      'Im Bewegungskrieg verändern sich die Fronten schnell. Im Stellungskrieg liegen sich die Gegner in befestigten Linien gegenüber.',
    ),
    'stellung',
  ],
  [
    'ostfront',
    'Der Krieg wurde nicht nur in Frankreich geführt. Auch im Osten und auf dem Balkan gab es große Schlachten.',
    map({
      mode: 'select',
      map: 'europa',
      question: 'Welche dieser Orte lagen an der Ostfront gegen Russland? Wähle beide.',
      places: [
        { id: 'tannenberg', name: 'Tannenberg', lon: 20.1, lat: 53.5 },
        { id: 'lemberg', name: 'Lemberg', lon: 24.0, lat: 49.8 },
        { id: 'verdun', name: 'Verdun', lon: 5.4, lat: 49.2 },
        { id: 'gallipoli', name: 'Gallipoli', lon: 26.4, lat: 40.3 },
        { id: 'venedig', name: 'Venedig', lon: 12.3, lat: 45.4 },
      ],
      targets: ['tannenberg', 'lemberg'],
      names: true,
      solution: 'Tannenberg und Lemberg',
      explanation: 'Bei Tannenberg in Ostpreußen und um Lemberg in Galizien kämpften 1914 russische Truppen gegen die Mittelmächte.',
    }),
    'orte',
  ],
  [
    'neutral',
    'Aus dem europäischen Krieg wurde ein Weltkrieg. Im Lauf der Jahre traten weitere Staaten ein, einige blieben aber neutral.',
    map({
      mode: 'select',
      map: 'europa-1914',
      question: 'Welche dieser Staaten blieben während des ganzen Krieges neutral? Wähle alle drei.',
      regions: ['schweiz', 'niederlande', 'spanien', 'italien', 'rumaenien', 'bulgarien', 'frankreich', 'serbien'],
      targets: ['schweiz', 'niederlande', 'spanien'],
      names: true,
      solution: 'Schweiz, Niederlande, Spanien',
      explanation: 'Italien trat 1915 ein, Bulgarien 1915, Rumänien 1916. Die Schweiz, die Niederlande und Spanien blieben neutral.',
    }),
  ],
  [
    'ablauf',
    'Die Reihenfolge der Ereignisse zeigt, wie sich die Lage mehrfach änderte. Das Jahr 1917 gilt vielen als Wendepunkt.',
    sort(
      'Ordne chronologisch (ältestes zuerst).',
      [
        'Der deutsche Vormarsch wird an der Marne gestoppt',
        'Italien wechselt ins Lager der Entente',
        'Briten und Franzosen greifen an der Somme an',
        'Die USA erklären Deutschland den Krieg',
        'Sowjetrussland schließt in Brest-Litowsk Frieden',
        'Die letzte große deutsche Offensive im Westen beginnt',
      ],
      'Marne 1914, Italien 1915, Somme 1916, USA April 1917, Brest-Litowsk 3. März 1918, Offensive ab 21. März 1918.',
    ),
  ],
  [
    'wende-1917',
    '1917 veränderte sich die Lage für beide Seiten. In Russland stürzte der Zar, und in Übersee fiel eine wichtige Entscheidung.',
    cause(
      'Verbinde jede Ursache mit ihrer Folge.',
      [
        ['Deutschland führt den U-Boot-Krieg ohne Rücksicht', 'Die USA treten gegen Deutschland in den Krieg ein'],
        ['In Russland übernehmen die Bolschewiki die Macht', 'Russland scheidet 1918 aus dem Krieg aus'],
        ['Frische US-Truppen treffen in Frankreich ein', 'Die Kräfte verschieben sich zugunsten der Entente'],
        ['Die deutsche Offensive von 1918 scheitert', 'Die Heeresleitung verlangt Waffenstillstandsverhandlungen'],
      ],
      'Kriegseintritt der USA und das Scheitern der Frühjahrsoffensive machten die Niederlage der Mittelmächte absehbar.',
    ),
  ],
  [
    'wilson',
    'Im Januar 1918 stellte US-Präsident Woodrow Wilson vierzehn Punkte für eine Friedensordnung vor. Mehrere davon betrafen die künftigen Grenzen und Staaten in Europa.',
    quote(
      'Welches Land sollte nach diesem Punkt wieder entstehen?',
      'Ein unabhängiger […] Staat sollte errichtet werden […]; diesem Staat sollte ein freier und sicherer Zugang zur See geöffnet werden […].',
      'Woodrow Wilson, 14 Punkte, 8. Januar 1918, Punkt 13 (deutsche Übersetzung, Name ausgelassen)',
      'Polen',
      ['Ungarn', 'Finnland', 'Belgien'],
      'Punkt 13 forderte einen unabhängigen polnischen Staat mit Zugang zum Meer. Er entstand 1918.',
    ),
  ],
  [
    'resolution',
    'Im Juli 1917 verabschiedete die Mehrheit des Reichstags eine Friedensresolution. Die Oberste Heeresleitung hielt an weitreichenden Kriegszielen fest.',
    source({
      mode: 'evidence',
      question: 'Markiere den Satz, der sich gegen Eroberungen richtet.',
      source: original('Deutscher Reichstag', 'Friedensresolution', 1917, '19. Juli 1917, Auszug'),
      statement: 'Der Reichstag lehnt einen Frieden mit erzwungenen Gebietsgewinnen ab.',
      segments: [
        { text: 'Zur Verteidigung seiner Freiheit und Selbständigkeit […] hat Deutschland die Waffen ergriffen.' },
        { text: 'Der Reichstag erstrebt einen Frieden der Verständigung und der dauernden Versöhnung der Völker.' },
        { text: 'Mit einem solchen Frieden sind erzwungene Gebietserwerbungen […] unvereinbar.', evidence: true },
      ],
      solution: 'Mit einem solchen Frieden sind erzwungene Gebietserwerbungen […] unvereinbar.',
      explanation: 'Die Resolution warb für Verständigung. Die Regierung setzte sie nicht um.',
    }),
  ],
  [
    'personen',
    'An verschiedenen Fronten und in verschiedenen Jahren prägten bestimmte Orte die Erinnerung an den Krieg. Ihre Namen stehen bis heute auf Denkmälern.',
    match(
      'Ordne jedem Ort das passende Ereignis zu.',
      [
        ['Marne', 'Der deutsche Vormarsch auf Paris wird 1914 gestoppt'],
        ['Verdun', 'Monatelanger Kampf um eine französische Festungsstadt 1916'],
        ['Tannenberg', 'Deutscher Sieg über eine russische Armee 1914'],
        ['Compiègne', 'Unterzeichnung des Waffenstillstands 1918'],
      ],
      'Eröffnung der Friedenskonferenz im Jahr 1919',
      'Die Orte stehen für Wendepunkte: Stopp des Vormarschs, Abnutzungsschlacht, Sieg im Osten und Kriegsende.',
    ),
    ['orte', 'verdun'],
  ],
  [
    'marne-folge',
    'Anfang September 1914 standen deutsche Truppen östlich von Paris. Französische und britische Verbände griffen an.',
    mc(
      'Welche Folge hatte die Schlacht an der Marne im September 1914?',
      'Der rasche Sieg im Westen war gescheitert',
      [
        'Paris wurde erobert und Frankreich gab auf',
        'Großbritannien zog sich aus dem Krieg zurück',
        'Die Front im Osten löste sich sofort auf',
      ],
      'Die deutschen Armeen mussten zurückweichen. Danach erstarrte die Front.',
    ),
    'orte',
  ],
  [
    'stellung-wort',
    'Ab Herbst 1914 lagen sich an der Westfront die Heere in Gräben gegenüber. Diese Linie reichte von der Nordseeküste bis zur Schweizer Grenze.',
    write(
      'Wie nennt man eine Kriegsführung mit festen, befestigten Fronten, die sich kaum bewegen?',
      ['Stellungskrieg', 'Grabenkrieg', 'der Stellungskrieg', 'Stellungs- und Grabenkrieg'],
      'Im Stellungskrieg sichern sich beide Seiten durch Grabensysteme. Angriffe kosteten viele Menschenleben und brachten wenig Raum.',
    ),
    'stellung',
  ],
  [
    'ende',
    'Im Herbst 1918 waren die Mittelmächte erschöpft. In Deutschland meuterten Matrosen, und der Kaiser musste abdanken.',
    write(
      'An welchem Tag trat 1918 der Waffenstillstand an der Westfront in Kraft? (Tag und Monat)',
      ['11. November', '11.11.', '11.11', '11 November', '11.November', '11. November 1918', '11.11.1918', '11. Nov.'],
      'Am 11. November 1918 endeten die Kämpfe. Die Friedensverträge folgten erst 1919.',
    ),
  ],
  [
    'weltkrieg',
    'Europäische Mächte hatten Kolonien und Verbündete auf mehreren Kontinenten. Soldaten und Arbeiter kamen auch aus Indien, Afrika und anderen Regionen.',
    multi(
      'Was machte den Krieg zu einem Weltkrieg? Wähle alle aus.',
      ['Kämpfe auch in Afrika und im Nahen Osten', 'Einsatz von Soldaten aus Kolonien', 'Kriegseintritt von Staaten außerhalb Europas wie den USA'],
      ['Alle Staaten der Erde kämpften mit', 'Gekämpft wurde ausschließlich in Europa'],
      'Kolonialreiche und Kriegseintritte zogen viele Weltregionen hinein. Manche Staaten blieben neutral.',
    ),
  ],
  [
    'brest',
    'Im März 1918 schloss Sowjetrussland in Brest-Litowsk Frieden mit den Mittelmächten. Russland musste dabei große Gebiete aufgeben.',
    mc(
      'Welchen militärischen Vorteil brachte der Friede von Brest-Litowsk 1918 der deutschen Führung?',
      'Truppen aus dem Osten wurden für den Westen frei',
      [
        'Russische Armeen kämpften nun auf deutscher Seite',
        'Die britische Seeblockade wurde sofort aufgehoben',
        'Die USA zogen ihre Truppen aus Europa wieder ab',
      ],
      'Die Heeresleitung hoffte, mit der Offensive im Westen zu siegen, bevor viele US-Soldaten eintrafen.',
    ),
  ],
])

// ---------------------------------------------------------------------------
// Wettrüsten und Militarismus
// ---------------------------------------------------------------------------
const WETTRUESTEN = topic('wettruesten', 'Wettrüsten', [
  [
    'zeitstrahl',
    'Rüstung und Militär bestimmten die Schlagzeilen über viele Jahre. Manche Ereignisse lösten auch Spott und Protest aus.',
    timeline({
      mode: 'place',
      question: 'Lege die vier Ereignisse auf den Zeitstrahl.',
      axis: { min: 1885, max: 1920, step: 1, tickStep: 5 },
      events: [
        { label: 'Wilhelm II. entlässt Bismarck', year: 1890, tolerance: 2 },
        { label: 'Erstes Flottengesetz', year: 1898, tolerance: 2 },
        { label: 'Hauptmann von Köpenick', year: 1906, tolerance: 2 },
        { label: 'Zabern-Affäre', year: 1913, tolerance: 2 },
      ],
      solution: '1890 Entlassung, 1898 Flottengesetz, 1906 Köpenick, 1913 Zabern',
      explanation: 'Der Flottenbau begann 1898. Köpenick und Zabern zeigten, wie groß die Macht der Uniform war.',
    }),
  ],
  [
    'flottengesetze',
    'Der Reichstag beschloss 1898 und 1900 Gesetze zum Ausbau der Kriegsflotte. Sie legten fest, wie viele Schiffe gebaut werden sollten.',
    write(
      'Wie hieß der Admiral, der den Ausbau der deutschen Flotte als Staatssekretär vorantrieb?',
      ['Tirpitz', 'Alfred von Tirpitz', 'von Tirpitz', 'Admiral Tirpitz'],
      'Alfred von Tirpitz leitete seit 1897 das Reichsmarineamt. Das zweite Gesetz von 1900 verdoppelte die geplante Schlachtflotte.',
    ),
    'tirpitz',
  ],
  [
    'risiko',
    'Die deutsche Marineführung rechnete nicht damit, die britische Flotte an Zahl zu übertreffen. Sie verfolgte eine andere Überlegung.',
    mc(
      'Was war der Kern des „Risikogedankens“ beim deutschen Flottenbau?',
      'Ein Krieg gegen diese Flotte sollte den Briten zu riskant sein',
      [
        'Die Flotte sollte doppelt so groß wie die britische werden',
        'Die Flotte sollte vor allem Handelsschiffe in Übersee begleiten',
        'Die Flotte sollte nur die eigenen Häfen an der Küste schützen',
      ],
      'Die Flotte sollte so stark sein, dass Großbritannien Zugeständnisse macht. Stattdessen rüsteten die Briten nach und suchten Verständigung mit Frankreich und Russland.',
    ),
    'risiko',
  ],
  [
    'spirale',
    'Rüstete ein Staat auf, fühlten sich andere bedroht und zogen nach. So wurde das Wettrüsten zu einem Kreislauf.',
    cause(
      'Verbinde jede Ursache mit ihrer Folge.',
      [
        ['Deutschland baut viele Schlachtschiffe', 'Großbritannien sieht seine Seeherrschaft bedroht'],
        ['Die Briten bauen ein völlig neuartiges Schlachtschiff', 'Ältere Schiffe aller Flotten gelten als veraltet'],
        ['Staaten verlängern den Wehrdienst', 'Die Nachbarn vergrößern ihre Heere ebenfalls'],
        ['Rüstung kostet immer mehr Geld', 'Im Parlament wird über Steuern gestritten'],
      ],
      'Jede Maßnahme erzeugte Gegenmaßnahmen. Misstrauen und Kosten wuchsen.',
    ),
    'risiko',
  ],
  [
    'dreadnought',
    '1906 lief in Großbritannien ein Schlachtschiff vom Stapel, das stärker und schneller als alle Vorgänger war. Danach bauten auch andere Staaten Schiffe dieser Art.',
    write(
      'Nach welchem britischen Schiff von 1906 benannte man die neue Klasse großer Schlachtschiffe?',
      ['Dreadnought', 'HMS Dreadnought', 'die Dreadnought'],
      'Die „Dreadnought“ heißt wörtlich etwa „Fürchtenichts“. Das Wettrüsten zur See begann damit von Neuem.',
    ),
    'dreadnought',
  ],
  [
    'koepenick',
    '1906 betrat ein vorbestrafter Schuhmacher in gekaufter Uniform das Rathaus von Köpenick. Soldaten, die er unterwegs angetroffen hatte, folgten ihm.',
    mc(
      'Was zeigte der Streich des „Hauptmanns von Köpenick“?',
      'Eine Uniform konnte blinden Gehorsam auslösen',
      [
        'Das Militär durfte keine Uniformen mehr tragen',
        'Die Stadtverwaltung wählte ihre Offiziere selbst',
        'Soldaten prüften jeden Befehl besonders gründlich',
      ],
      'Wilhelm Voigt ließ den Bürgermeister verhaften und die Kasse beschlagnahmen. Viele lachten über den Vorfall, andere sahen darin ein Warnzeichen.',
    ),
    'koepenick',
  ],
  [
    'koepenick-quelle',
    'Der Fall Köpenick beschäftigte Zeitungen im In- und Ausland. Kommentare bewerteten ihn unterschiedlich.',
    source({
      mode: 'text',
      question: 'Zwei Sichten auf den Vorfall: Markiere, was Kritik ist und was die Ordnung verteidigt.',
      source: example('Zwei Zeitungsstimmen', 1906),
      categories: ['Kritik am Uniformglauben', 'Verteidigung der Ordnung'],
      segments: [
        { text: 'Ein Rock mit Sternen genügt, und alle stehen stramm.', category: 'Kritik am Uniformglauben' },
        { text: 'Gehorsam ist die Stütze jedes Staates.', category: 'Verteidigung der Ordnung' },
        { text: 'Der Vorfall ereignete sich an einem Dienstag.' },
        { text: 'Niemand wagte zu fragen, wer den Befehl erteilt hatte.', category: 'Kritik am Uniformglauben' },
        { text: 'Ein Betrüger beweist nichts gegen unsere tüchtigen Offiziere.', category: 'Verteidigung der Ordnung' },
      ],
      solution: 'Kritik: Rock mit Sternen, niemand fragte. Verteidigung: Gehorsam, tüchtige Offiziere.',
      explanation: 'Die Kritiker sahen im Vorfall ein Zeichen für übertriebene Unterordnung. Verteidiger hielten ihn für eine Ausnahme.',
    }),
    'koepenick',
  ],
  [
    'zabern',
    'Ende 1913 beleidigte ein junger Leutnant in der elsässischen Stadt Zabern die Bevölkerung. Als es zu Protesten kam, ließ das Militär Menschen ohne Rechtsgrundlage festnehmen.',
    mc(
      'Was geschah nach der Zabern-Affäre im Reichstag?',
      'Die Abgeordneten sprachen dem Kanzler ihre Missbilligung aus',
      [
        'Die Abgeordneten stürzten den Kanzler und wählten einen neuen',
        'Die Abgeordneten übernahmen selbst den Oberbefehl über das Heer',
        'Die Abgeordneten billigten das Vorgehen des Militärs ausdrücklich',
      ],
      'Es war das erste Missbilligungsvotum gegen einen Reichskanzler. Er blieb dennoch im Amt, weil er nur vom Kaiser abhing.',
    ),
    'zabern',
  ],
  [
    'zabern-wirkung',
    'Ereignisse wie in Zabern warfen die Frage auf, wem das Militär verantwortlich ist. Im Kaiserreich unterstand es unmittelbar dem Kaiser.',
    write(
      'Wie nennt man die starke Vorherrschaft militärischer Werte und Interessen in Staat und Gesellschaft?',
      ['Militarismus', 'der Militarismus'],
      'Militarismus zeigt sich, wenn Offiziere besonderes Ansehen genießen und militärisches Denken Politik und Alltag prägt.',
    ),
    'zabern',
  ],
  [
    'bereiche',
    'Der Einfluss des Militärs zeigte sich nicht nur in Waffen. Er prägte auch Erziehung, Freizeit und das Denken über Konflikte.',
    classify(
      'Wo zeigt sich der Einfluss des Militärs? Ordne zu.',
      ['Rüstung', 'Alltag und Gesellschaft'],
      [
        ['Neue Schlachtschiffe werden auf Kiel gelegt', 0],
        ['Kinder tragen Matrosenanzüge', 1],
        ['Die Friedensstärke des Heeres wird erhöht', 0],
        ['Ein Reserveoffizier gilt als besonders angesehen', 1],
        ['Geld für neue Geschütze wird bewilligt', 0],
        ['Kriegervereine marschieren bei Feiern mit', 1],
      ],
      'Rüstung betrifft Waffen und Truppen. Die gesellschaftliche Seite zeigt sich im Ansehen des Militärs und in Bräuchen.',
    ),
  ],
  [
    'begriffe',
    'In der Debatte um Rüstung tauchen verschiedene Fachwörter auf. Sie helfen, Gründe und Folgen zu unterscheiden.',
    match(
      'Ordne jedem Begriff seine Erklärung zu.',
      [
        ['Wettrüsten', 'Staaten überbieten sich beim Aufrüsten'],
        ['Abrüstung', 'Staaten verringern Waffen und Truppen'],
        ['Flottenverein', 'Verband, der für Kriegsschiffe wirbt'],
        ['Reserveoffizier', 'Zivilist mit militärischem Rang'],
      ],
      'Friedensbündnis aller europäischen Staaten',
      'Das Wettrüsten ist das Gegenteil von Abrüstung. Verbände und Titel verankerten das Militär in der Gesellschaft.',
    ),
  ],
  [
    'ablauf',
    'Der Ausbau der Flotte veränderte das Verhältnis zu Großbritannien. Die Schritte folgten aufeinander.',
    sort(
      'Ordne chronologisch (ältestes zuerst).',
      [
        'Ein neuer Admiral übernimmt das Marineamt',
        'Der Reichstag beschließt das erste Flottengesetz',
        'Ein zweites Gesetz verdoppelt die geplante Flotte',
        'Die britische Dreadnought läuft vom Stapel',
        'In Zabern kommt es zu Protesten',
      ],
      'Tirpitz 1897, erstes Flottengesetz 1898, zweites 1900, Dreadnought 1906, Zabern 1913.',
    ),
    'dreadnought',
  ],
  [
    'gegner',
    'Nicht alle Menschen im Kaiserreich hielten mehr Waffen für den richtigen Weg. Der Widerspruch kam aus verschiedenen Richtungen.',
    multi(
      'Wer oder was wandte sich gegen Rüstung und Krieg? Wähle alle aus.',
      ['Friedensbewegung um Bertha von Suttner', 'Antikriegskundgebungen im Juli 1914', 'Kritik aus der Sozialdemokratie'],
      ['Deutscher Flottenverein', 'Alldeutscher Verband'],
      'Friedensbewegung und Arbeiterbewegung warnten vor Krieg. Flottenverein und Alldeutscher Verband warben für Stärke und Ausdehnung.',
    ),
  ],
  [
    'karte-meer',
    'Eine starke Flotte braucht Häfen und bedroht vor allem Staaten am selben Meer. Die deutsche Schlachtflotte lag an Nord- und Ostsee.',
    map({
      mode: 'select',
      map: 'europa-1914',
      question: 'Gegen welchen Staat richtete sich der deutsche Flottenbau vor allem? Tippe ihn an.',
      regions: ['grossbritannien', 'spanien', 'italien', 'oesterreich-ungarn', 'rumaenien', 'griechenland'],
      targets: ['grossbritannien'],
      solution: 'Großbritannien',
      explanation: 'Großbritannien war die führende Seemacht. Es verstand die neue Flotte als Bedrohung seiner Sicherheit.',
    }),
    'risiko',
  ],
  [
    'werberede',
    'Verbände warben in Versammlungen für mehr Schiffe und Soldaten. Sie arbeiteten dabei oft mit starken Bildern und Gefühlen.',
    source({
      mode: 'evidence',
      question: 'Markiere die Stellen, die Angst vor anderen Staaten wecken sollen.',
      source: example('Rede in einer Versammlung für den Flottenbau', 1900),
      statement: 'Der Redner macht seinen Zuhörern Angst, um für Schiffe zu werben.',
      segments: [
        { text: 'Verehrte Anwesende, schön, dass Sie gekommen sind.' },
        { text: 'Ohne Flotte können fremde Mächte unsere Häfen jederzeit abriegeln.', evidence: true },
        { text: 'Die Werften in unseren Küstenstädten geben vielen Menschen Arbeit.' },
        { text: 'Wer schwach ist, wird von den Nachbarn überrannt!', evidence: true },
      ],
      solution: 'Häfen abriegeln; von den Nachbarn überrannt',
      explanation: 'Bedrohungsbilder sollten Zustimmung zu hohen Ausgaben schaffen. Das Argument mit den Arbeitsplätzen wirbt auf andere Weise.',
    }),
  ],
])

// ---------------------------------------------------------------------------
// Wahlbereich 1: Kriegsführung und Kriegstechnik
// ---------------------------------------------------------------------------
const TECHNIK = topic('technik', 'Erster Weltkrieg', [
  [
    'neuerungen-zeit',
    'Während des Krieges wurden neue Waffen eingeführt und alte Techniken stark weiterentwickelt. Jede Neuerung rief bald Gegenmittel hervor.',
    timeline({
      mode: 'place',
      question: 'Lege die vier Ereignisse auf den Zeitstrahl.',
      axis: { unit: 'date', min: '1914-07-01', max: '1918-07-01', step: 'month' },
      events: [
        { label: 'Erster großer Chlorgasangriff', date: '1915-04-01', tolerance: 3 },
        { label: 'Britische Tanks fahren erstmals', date: '1916-09-01', tolerance: 2 },
        { label: 'U-Boot-Krieg wieder uneingeschränkt', date: '1917-02-01', tolerance: 2 },
        { label: 'Deutsche Frühjahrsoffensive', date: '1918-03-01', tolerance: 3 },
      ],
      solution: 'April 1915 Chlorgas, September 1916 Tanks, Februar 1917 U-Boot-Krieg, März 1918 Offensive',
      explanation: 'Gas und Tanks sollten den Stellungskrieg aufbrechen. Der uneingeschränkte U-Boot-Krieg sollte Großbritannien von der Versorgung abschneiden.',
    }),
    'tanks',
  ],
  [
    'gas-ort',
    'Am 22. April 1915 ließen deutsche Truppen in Belgien Chlorgas aus Druckflaschen abblasen. Der Wind trug es zu den gegnerischen Stellungen.',
    map({
      mode: 'select',
      map: 'europa',
      question: 'Tippe den Ort in Belgien an, bei dem 1915 der große deutsche Gasangriff stattfand.',
      places: [
        { id: 'ypern', name: 'Ypern', lon: 2.9, lat: 50.85 },
        { id: 'verdun', name: 'Verdun', lon: 5.4, lat: 49.2 },
        { id: 'strassburg', name: 'Straßburg', lon: 7.75, lat: 48.58 },
        { id: 'paris', name: 'Paris', lon: 2.35, lat: 48.86 },
      ],
      targets: ['ypern'],
      window: [-1, 47, 13, 53],
      names: true,
      solution: 'Ypern',
      explanation: 'Bei Ypern in Flandern setzte die deutsche Seite erstmals in großem Umfang tödliches Chlorgas ein. Bald nutzten beide Seiten Giftgas.',
    }),
    'gas-ort',
  ],
  [
    'gas-folge',
    'Giftgas war schwer zu lenken, denn Wind und Wetter konnten es zurücktreiben. Wer überlebte, litt oft lange an den Folgen.',
    cause(
      'Verbinde jede Ursache mit ihrer Folge.',
      [
        ['Gegner setzen Giftgas ein', 'Soldaten erhalten Gasmasken'],
        ['Maschinengewehre beherrschen das Vorfeld', 'Angreifer werden reihenweise niedergeschossen'],
        ['Stacheldraht liegt vor den Gräben', 'Angriffe kommen ins Stocken'],
        ['Die britische Flotte blockiert die Häfen', 'Deutschland setzt verstärkt auf U-Boote'],
      ],
      'Jede neue Waffe veränderte das Verhalten der Gegenseite. Ein rascher Durchbruch gelang dadurch selten.',
    ),
  ],
  [
    'stellungskrieg-gruende',
    'Gräben, Unterstände und Drahthindernisse bildeten tief gestaffelte Linien. Zwischen den Fronten lag ein von Granaten zerfurchtes Gelände.',
    classify(
      'Was stärkte eher die Verteidiger, was sollte den Angriff ermöglichen?',
      ['Stärkt die Verteidigung', 'Soll den Angriff ermöglichen'],
      [
        ['Maschinengewehr in gut gedeckter Stellung', 0],
        ['Breite Verhaue aus Stacheldraht', 0],
        ['Gepanzerte Fahrzeuge auf Ketten', 1],
        ['Stundenlanges Trommelfeuer vor dem Sturm', 1],
        ['Betonierte Unterstände', 0],
        ['Gas, das über die Gräben treibt', 1],
      ],
      'Verteidiger waren durch Deckung und Feuerkraft im Vorteil. Angreifer suchten mit Panzern, Artillerie und Gas nach einem Durchbruch.',
    ),
  ],
  [
    'tank-wort',
    'Britische Fabriken bauten die neuen Fahrzeuge unter Geheimhaltung. Ein Tarnname aus der Zeit der Entwicklung blieb später an den Fahrzeugen hängen.',
    write(
      'Welchen englischen Decknamen erhielten die ersten britischen Panzerfahrzeuge, der bis heute gebräuchlich ist?',
      ['Tank', 'Tanks', 'der Tank'],
      '„Tank“ bedeutet Behälter. 1916 fuhren die ersten Tanks an der Somme, noch langsam und störanfällig.',
    ),
    'tanks',
  ],
  [
    'uboot',
    'U-Boote konnten Schiffe unbemerkt angreifen. Nach dem Völkerrecht mussten Handelsschiffe eigentlich vorher gewarnt und die Besatzungen gerettet werden.',
    mc(
      'Was bedeutete der „uneingeschränkte“ U-Boot-Krieg?',
      'Handelsschiffe wurden ohne Vorwarnung versenkt',
      [
        'Nur Kriegsschiffe durften noch angegriffen werden',
        'Jedes Schiff wurde vor dem Angriff durchsucht',
        'Alle Passagierschiffe wurden grundsätzlich geschont',
      ],
      'Betroffen waren auch neutrale Schiffe in erklärten Sperrgebieten. Das brachte Deutschland in Konflikt mit den USA.',
    ),
    'uboot',
  ],
  [
    'uboot-folge',
    'Die Versenkung des britischen Passagierschiffs Lusitania im Mai 1915 löste vor allem in den USA Empörung aus. Unter den Opfern waren auch Amerikaner.',
    mc(
      'Wie reagierte die deutsche Führung 1915 auf den Protest der USA?',
      'Sie schränkte den U-Boot-Krieg vorübergehend ein',
      [
        'Sie erklärte den USA sofort offiziell den Krieg',
        'Sie verbot alle U-Boote für den Rest des Krieges',
        'Sie übergab ihre Flotte an neutrale Staaten',
      ],
      'Erst 1917 nahm Deutschland den uneingeschränkten U-Boot-Krieg wieder auf. Kurz darauf traten die USA in den Krieg ein.',
    ),
    'uboot',
  ],
  [
    'material',
    'Große Schlachten verschlangen riesige Mengen an Granaten. Fabriken, Rohstoffe und Arbeitskräfte entschieden mit über den Ausgang.',
    write(
      'Wie nennt man Schlachten, in denen der massenhafte Einsatz von Waffen und Munition entscheiden soll?',
      ['Materialschlacht', 'Materialschlachten', 'die Materialschlacht'],
      'In der Materialschlacht zählten Nachschub und Industrie. Die Verluste waren sehr hoch, der Geländegewinn gering.',
    ),
  ],
  [
    'tagebuch',
    'Soldaten beschrieben in Briefen und Tagebüchern ihren Alltag an der Front. Solche Texte zeigen, was in amtlichen Berichten fehlt.',
    source({
      mode: 'text',
      question: 'Lies den Eintrag: Markiere, was die Technik beschreibt und was die Gefühle des Schreibers zeigt.',
      source: example('Eintrag aus einem Fronttagebuch', 1916),
      categories: ['Waffen und Technik', 'Gefühle'],
      segments: [
        { text: 'Seit dem Morgen schießt die Artillerie ohne Pause.', category: 'Waffen und Technik' },
        { text: 'Ich habe große Angst und kann nicht schlafen.', category: 'Gefühle' },
        { text: 'Heute ist Mittwoch.' },
        { text: 'Vor uns haben sie neuen Draht gespannt.', category: 'Waffen und Technik' },
        { text: 'Am liebsten wäre ich bei euch zu Hause.', category: 'Gefühle' },
      ],
      solution: 'Technik: Artillerie, Draht. Gefühle: Angst, Heimweh.',
      explanation: 'Fronttexte verbinden sachliche Beobachtungen mit persönlichen Empfindungen.',
    }),
  ],
  [
    'begriffe',
    'Viele Wörter aus dieser Zeit beschreiben Waffen und Stellungen. Ihre Bedeutung hilft, Berichte zu verstehen.',
    match(
      'Ordne jedem Begriff die Erklärung zu.',
      [
        ['Artillerie', 'schwere Geschütze, die über weite Strecken feuern'],
        ['Unterstand', 'geschützter Raum in oder unter dem Graben'],
        ['Niemandsland', 'umkämpfter Streifen zwischen den Fronten'],
        ['Trommelfeuer', 'anhaltender, sehr dichter Beschuss'],
      ],
      'Waffenstillstand, der an Weihnachten gilt',
      'Die Begriffe stammen aus dem Stellungskrieg und tauchen in vielen Quellen auf.',
    ),
  ],
  [
    'luft',
    'Flugzeuge waren vor 1914 noch eine junge Erfindung. Im Krieg wurden sie rasch weiterentwickelt.',
    multi(
      'Wozu setzten die Armeen Flugzeuge und Luftschiffe ein? Wähle alle aus.',
      ['Aufklärung feindlicher Stellungen', 'Abwurf von Bomben', 'Luftkämpfe gegen gegnerische Flieger'],
      ['Versorgung ganzer Armeen nur aus der Luft', 'Truppentransport zwischen Europa und Amerika'],
      'Zuerst diente die Luftwaffe vor allem zur Aufklärung, später auch zu Angriffen. Auch Städte wurden bombardiert.',
    ),
  ],
  [
    'ablauf',
    'Neue Waffen folgten nacheinander. Ihre Erfinder hofften jedes Mal auf den entscheidenden Vorteil.',
    sort(
      'Ordne chronologisch (ältestes zuerst).',
      [
        'Die Fronten im Westen erstarren zu Grabenlinien',
        'Bei Ypern wird Chlorgas eingesetzt',
        'Das Passagierschiff Lusitania wird versenkt',
        'An der Somme rollen die ersten Tanks',
        'Deutschland nimmt den U-Boot-Krieg ohne Rücksicht wieder auf',
      ],
      'Herbst 1914, April 1915, Mai 1915, September 1916, Februar 1917.',
    ),
    ['tanks', 'gas-ort', 'uboot'],
  ],
  [
    'total',
    'Der Begriff „totaler Krieg“ meint, dass eine ganze Gesellschaft auf den Krieg ausgerichtet wird. Historiker prüfen, wie weit das für 1914 bis 1918 zutrifft.',
    classify(
      'Spricht das eher für einen Krieg, der alle erfasst, oder für dessen Grenzen?',
      ['Krieg erfasst alle', 'Grenzen der Erfassung'],
      [
        ['Frauen arbeiten in Munitionsfabriken', 0],
        ['Lebensmittel werden zugeteilt', 0],
        ['Städte werden aus der Luft angegriffen', 0],
        ['Arbeiter streiken trotz Krieg für Brot und Frieden', 1],
        ['Manche verkaufen Essen heimlich an der Zuteilung vorbei', 1],
        ['Ein Hilfsdienstgesetz verpflichtet Männer zur Arbeit', 0],
      ],
      'Wirtschaft und Alltag wurden stark auf den Krieg ausgerichtet. Vollständig lenken ließ sich die Gesellschaft dennoch nicht.',
    ),
  ],
  [
    'urteil',
    'Ein Urteil über Technik im Krieg muss Zweck und Folgen abwägen. Neue Waffen entschieden den Krieg nicht allein.',
    mc(
      'Welches Urteil über die neuen Waffen ist am besten begründet?',
      'Sie steigerten das Leiden, brachten aber selten rasche Siege',
      [
        'Sie machten den Krieg kurz und fast ohne Verluste',
        'Allein die Panzer entschieden den Krieg schon im Jahr 1916',
        'Sie machten Gräben und Stacheldraht sofort überflüssig',
      ],
      'Gas, Panzer und Flugzeuge veränderten den Krieg. Entscheidend blieben auch Nachschub, Bündnisse und Erschöpfung.',
    ),
  ],
  [
    'gas-kontrolle',
    'Die erste Haager Friedenskonferenz hatte Regeln für den Krieg aufgestellt. Der Gaskrieg setzte sich trotzdem durch.',
    write(
      'Wie nennt man Waffen, die durch giftige Stoffe wirken, mit einem Oberbegriff?',
      ['Chemiewaffen', 'chemische Waffen', 'Chemische Waffe', 'Chemiewaffe', 'C-Waffen', 'Giftgas', 'Giftwaffen', 'Gaswaffen', 'chemische Kampfstoffe', 'Kampfgase'],
      'Chemische Waffen wurden 1915 bis 1918 von mehreren Staaten eingesetzt. Heute sind sie durch internationale Abkommen verboten.',
    ),
  ],
])

// ---------------------------------------------------------------------------
// Wahlbereich 2: Alltag im Ersten Weltkrieg
// ---------------------------------------------------------------------------
const ALLTAG = topic('alltag', 'Deutschland im Ersten Weltkrieg', [
  [
    'schlange',
    'Lebensmittel wurden im Krieg knapp. In den Städten mussten viele Menschen stundenlang vor Läden warten.',
    source({
      mode: 'image',
      question: 'Untersuche das Foto aus Berlin von 1917: Ordne jedem Punkt die passende Beobachtung zu.',
      source: original('Fotograf Donath', 'Schlangestehen nach Lebensmitteln', 1917, 'Bundesarchiv, Bild 183-N0703-343'),
      image: {
        src: '/history/ge-k8p3-schlange.jpg',
        alt: 'Schwarz-Weiß-Foto: Viele Menschen stehen in einer langen Reihe auf dem Gehweg vor einem Laden, vorn ein Junge',
        attribution: 'Foto: Donath. Bundesarchiv, Bild 183-N0703-343 / CC-BY-SA 3.0 (Wikimedia Commons)',
        width: 500,
        height: 355,
      },
      points: [
        { x: 49, y: 26, meaning: 'Das Schild verrät, welche Ware verkauft wird' },
        { x: 12, y: 78, meaning: 'Auch Kinder warten mit in der Reihe' },
        { x: 62, y: 55, meaning: 'Vor allem Frauen stehen an' },
      ],
      distractors: ['Soldaten verteilen Waffen', 'Ein Festzug mit Fahnen zieht vorbei'],
      solution: 'Schild: Ware; Kind wartet; Frauen stehen an',
      explanation: 'Das Schild „Butter“ und die lange Reihe zeigen die Versorgungsnot. Die Einkäufe mussten oft Frauen und Kinder übernehmen.',
    }),
    'schlange',
  ],
  [
    'steckrueben',
    'Im Winter 1916/17 fiel die Kartoffelernte in Deutschland sehr schlecht aus. Zugleich schnitt die britische Seeblockade Einfuhren ab.',
    write(
      'Unter welchem Namen ist der Hungerwinter 1916/17 in Deutschland bekannt? Er ist nach einem Gemüse benannt.',
      ['Steckrübenwinter', 'Kohlrübenwinter', 'Rübenwinter', 'der Steckrübenwinter'],
      'Statt Kartoffeln gab es vielerorts Steckrüben. Mangel und Krankheiten trafen besonders Arme, Kinder und Alte.',
    ),
    'rueben',
  ],
  [
    'mangel-kette',
    'Versorgung war eine Frage von Ernte, Handel und Verteilung. Staatliche Stellen versuchten, knappe Güter gerecht zu verteilen.',
    cause(
      'Verbinde jede Ursache mit ihrer Folge.',
      [
        ['Die Seeblockade sperrt Einfuhren ab', 'Nahrung und Rohstoffe fehlen'],
        ['Brot wird knapp', 'Der Staat führt Karten zur Zuteilung ein'],
        ['Viele Männer werden eingezogen', 'Frauen übernehmen zusätzliche Arbeit'],
        ['Echte Zutaten sind nicht zu haben', 'Ersatzstoffe kommen auf den Tisch'],
      ],
      'Der Krieg wirkte bis in die Küchen. Zuteilung und Ersatz sollten den Mangel auffangen.',
    ),
    'karte',
  ],
  [
    'brotkarte',
    'Schon Anfang 1915 wurde in Deutschland Brot rationiert. Später kamen weitere Lebensmittel hinzu.',
    mc(
      'Wozu diente eine Brotkarte?',
      'Sie begrenzte, wie viel jeder Haushalt kaufen durfte',
      [
        'Sie erlaubte den Bäckern freie Preise nach Belieben',
        'Sie garantierte jedem so viel Brot, wie er wollte',
        'Sie ersetzte das Geld beim Kauf von Kleidung',
      ],
      'Mit Karten sollte das knappe Brot verteilt werden. Sie garantierten nicht, dass die Ware wirklich vorhanden war.',
    ),
    'karte',
  ],
  [
    'feldpost',
    'Millionen Briefe und Karten gingen zwischen Front und Heimat hin und her. Behörden konnten Post kontrollieren.',
    source({
      mode: 'text',
      question: 'Lies den erfundenen Feldpostbrief: Markiere, was beruhigen soll und was Sorgen verrät.',
      source: example('Feldpostbrief an die Familie', 1917),
      context: 'Der Brief ist erfunden. Echte Briefe wurden von Zensurstellen geprüft.',
      categories: ['Beruhigung', 'Sorge'],
      segments: [
        { text: 'Macht euch um mich keine Gedanken, mir geht es gut.', category: 'Beruhigung' },
        { text: 'Seit Wochen habe ich keine Nachricht von euch.', category: 'Sorge' },
        { text: 'Grüßt Onkel Karl.' },
        { text: 'Wir haben warme Decken und genug zu essen.', category: 'Beruhigung' },
        { text: 'Hoffentlich reicht euch das Brot bis zum Ende der Woche.', category: 'Sorge' },
      ],
      solution: 'Beruhigung: gut gehen, Decken. Sorge: keine Nachricht, Brot.',
      explanation: 'Viele Soldaten schonten ihre Angehörigen. Wer Briefe auswertet, muss Zensur und Rücksicht mitdenken.',
    }),
    'feldpost',
  ],
  [
    'zensur-post',
    'Militärische Stellen lasen Post von Soldaten, damit keine Angaben nach außen gelangen. Die Schreibenden wussten das.',
    mc(
      'Warum muss man Feldpostbriefe vorsichtig als Quelle lesen?',
      'Zensur und Rücksicht auf Angehörige beeinflussten sie',
      [
        'Sie wurden alle erst viele Jahrzehnte später verfasst',
        'Sie wurden von Zeitungen für die Soldaten vorformuliert',
        'Sie enthalten niemals Angaben über das Leben der Soldaten',
      ],
      'Briefe sind wertvolle Zeugnisse, zeigen aber oft nur, was geschrieben werden durfte oder sollte.',
    ),
    'feldpost',
  ],
  [
    'hilfsdienst',
    'Im Dezember 1916 beschloss der Reichstag ein Gesetz, um mehr Arbeitskräfte für die Kriegswirtschaft zu gewinnen. Die Oberste Heeresleitung hatte darauf gedrängt.',
    mc(
      'Was verlangte das Gesetz über den vaterländischen Hilfsdienst?',
      'Männer zwischen 17 und 60 konnten zur Arbeit verpflichtet werden',
      [
        'Frauen zwischen 17 und 60 mussten in Rüstungsfabriken arbeiten',
        'Alle Männer über 17 Jahren mussten als Soldaten an die Front',
        'Alle Rüstungsfirmen gingen für die Kriegszeit an den Staat',
      ],
      'Wer nicht eingezogen war, sollte in kriegswichtigen Betrieben arbeiten. Arbeitnehmer erhielten dafür Ausschüsse zur Vertretung.',
    ),
  ],
  [
    'kollwitz',
    'Eine Berliner Künstlerin verlor 1914 ihren Sohn im Krieg. Ihre Werke wurden zu einem Zeugnis für Trauer und gegen den Krieg.',
    write(
      'Welche Künstlerin schuf zum Gedenken an ihren gefallenen Sohn das „Trauernde Elternpaar“? Nenne den Nachnamen.',
      ['Kollwitz', 'Käthe Kollwitz'],
      'Käthe Kollwitz arbeitete viele Jahre an dem Denkmal. Es steht heute auf einem Soldatenfriedhof in Belgien.',
    ),
  ],
  [
    'quellen',
    'Geschichtsforschende nutzen unterschiedliche Quellen, um den Alltag zu verstehen. Jede zeigt eine andere Seite.',
    match(
      'Ordne jeder Quelle zu, was man aus ihr besonders gut erfahren kann.',
      [
        ['Tagebuch', 'Gedanken eines Menschen an einzelnen Tagen'],
        ['Brotkarte', 'wie knappe Nahrung verteilt wurde'],
        ['Anschlag der Behörden', 'welche Regeln für alle galten'],
        ['Familienfoto', 'wie Menschen gesehen werden wollten'],
      ],
      'welche Angriffspläne die Heeresleitung geheim hielt',
      'Jede Quellenart hat Stärken und Grenzen. Erst der Vergleich ergibt ein Bild.',
    ),
    'karte',
  ],
  [
    'kreise',
    'Der Krieg traf nicht alle gleich. Wohlstand, Wohnort und Beruf machten einen Unterschied.',
    classify(
      'Front oder Heimat? Ordne zu.',
      ['An der Front', 'In der Heimat'],
      [
        ['Im Graben Wache halten', 0],
        ['Vor dem Laden anstehen', 1],
        ['Munition in der Fabrik fertigen', 1],
        ['Unter Beschuss im Unterstand ausharren', 0],
        ['Ersatzkaffee kochen', 1],
        ['Verwundete aus dem Niemandsland bergen', 0],
      ],
      'Front und Heimat waren eng verbunden: Ohne Nachschub aus der Heimat konnte an der Front nicht gekämpft werden.',
    ),
  ],
  [
    'ablauf',
    'Die Not wuchs im Lauf des Krieges. Zum Ende hin mehrten sich Proteste und Streiks.',
    sort(
      'Ordne chronologisch (ältestes zuerst).',
      [
        'Die Parteien vereinbaren den Burgfrieden',
        'Brot wird erstmals rationiert',
        'Im Winter gibt es vielerorts fast nur Rüben',
        'Viele Fabrikarbeiter streiken für Brot und Frieden',
        'Matrosen und Arbeiter erheben sich',
      ],
      '1914 Burgfrieden, 1915 Brotkarte, 1916/17 Rübenwinter, Januar 1918 Streiks, November 1918 Revolution.',
    ),
    ['rueben', 'burgfrieden'],
  ],
  [
    'zeitstrahl',
    'Vom ersten Kriegsjahr bis zur Revolution veränderte sich der Alltag tiefgreifend. Manche Maßnahmen blieben bis zum Ende bestehen.',
    timeline({
      mode: 'place',
      question: 'Lege die vier Ereignisse auf den Zeitstrahl.',
      axis: { unit: 'date', min: '1914-07-01', max: '1919-07-01', step: 'month' },
      events: [
        { label: 'Brot wird rationiert', date: '1915-01-01', tolerance: 3 },
        { label: 'Hilfsdienstgesetz', date: '1916-12-01', tolerance: 3 },
        { label: 'Große Streiks in Berlin', date: '1918-01-01', tolerance: 3 },
        { label: 'Kaiser dankt ab', date: '1918-11-01', tolerance: 3 },
      ],
      solution: '1915 Brotration, Dezember 1916 Gesetz, Januar 1918 Streiks, November 1918 Abdankung',
      explanation: 'Mangel und lange Kriegsdauer ließen die Zustimmung sinken. Im Januar 1918 streikten viele Arbeiter, im November brach die Monarchie zusammen.',
    }),
  ],
  [
    'verlust',
    'Fast jede Familie kannte jemanden, der gefallen, verwundet oder vermisst war. Trauer gehörte zum Alltag.',
    multi(
      'Welche Folgen hatte der Krieg für viele Familien? Wähle alle aus.',
      ['Angehörige kehrten nicht zurück', 'Verwundete brauchten dauerhaft Pflege', 'Frauen mussten allein für den Unterhalt sorgen'],
      ['Alle erhielten höhere Lebensmittelmengen', 'Witwen brauchten keinerlei Unterstützung'],
      'Tod, Verwundung und Abwesenheit veränderten Familien. Witwen und Waisen waren auf Hilfe angewiesen.',
    ),
  ],
  [
    'aushang',
    'Im Krieg wurden viele Rohstoffe knapp. Behörden riefen deshalb zum Sparen und Sammeln auf.',
    source({
      mode: 'evidence',
      question: 'Markiere die Stellen, die zeigen, dass Rohstoffe für die Kriegswirtschaft gesammelt wurden.',
      source: example('Aushang in einer Schule', 1917),
      statement: 'Die Schulkinder sollen helfen, fehlende Rohstoffe zu beschaffen.',
      segments: [
        { text: 'Liebe Schülerinnen und Schüler!' },
        { text: 'Bringt Kupfer, Messing und alte Metallgeräte zur Sammelstelle.', evidence: true },
        { text: 'Der Unterricht endet in dieser Woche um zwölf Uhr.' },
        { text: 'Auch alte Zinnteller und Messingklinken werden angenommen.', evidence: true },
      ],
      solution: 'Metalle zur Sammelstelle bringen; Zinnteller und Klinken abgeben',
      explanation: 'Wegen der Blockade fehlten viele Rohstoffe. Auch Kinder wurden in Sammelaktionen einbezogen.',
    }),
  ],
  [
    'heimatfront',
    'Das Wort verbindet zwei Bereiche, die vorher getrennt schienen. Es macht deutlich, dass auch Zivilisten in den Krieg einbezogen waren.',
    write(
      'Wie nannte man die Zivilbevölkerung, deren Arbeit und Verzicht für den Krieg gebraucht wurden? (ein Wort)',
      ['Heimatfront', 'die Heimatfront'],
      'Der Ausdruck „Heimatfront“ sollte Zusammenhalt erzeugen: Jeder sollte seinen Beitrag leisten.',
    ),
  ],
])

// ---------------------------------------------------------------------------
// Wahlbereich 3: Massenmedien und Propaganda
// ---------------------------------------------------------------------------
const MEDIEN = topic('medien', 'Massenmedien', [
  [
    'kitchener',
    'Großbritannien hatte 1914 zunächst keine allgemeine Wehrpflicht. Das Heer warb deshalb um Freiwillige.',
    source({
      mode: 'image',
      question: 'Untersuche das britische Werbeplakat: Ordne jedem Punkt die passende Wirkung zu.',
      source: original('Alfred Leete', 'Britons – Lord Kitchener wants you', 1914, 'Werbeplakat nach einem Titelblatt von „London Opinion“'),
      context: 'Werbeplakat der Kriegszeit. Es will überreden, nicht sachlich informieren.',
      image: {
        src: '/history/ge-k8p3-kitchener.jpg',
        alt: 'Plakat mit großer Überschrift BRITONS, darunter ein Mann mit Schnurrbart und Offiziersmütze, der auf den Betrachter zeigt, unten englischer Text',
        attribution: 'Alfred Leete 1914, gemeinfrei (Wikimedia Commons)',
        width: 300,
        height: 446,
      },
      points: [
        { x: 39, y: 55, meaning: 'Der Finger spricht jeden Betrachter persönlich an' },
        { x: 50, y: 33, meaning: 'Ein bekannter Heerführer dient als Vorbild' },
        { x: 12, y: 78, meaning: 'Der Text fordert zum Eintritt in die Armee auf' },
      ],
      distractors: ['Das Bild wirbt für Friedensverhandlungen', 'Es zeigt die Schrecken an der Front'],
      solution: 'Finger: direkte Ansprache; Kitchener als Vorbild; Aufruf zum Eintritt',
      explanation: 'Plakate wirken durch einfache Bildsprache und direkte Ansprache. Die Gefahren des Krieges kommen nicht vor.',
    }),
    'kitchener',
  ],
  [
    'anleihe',
    'Der Krieg kostete ungeheure Summen. Die deutsche Regierung bat die Bevölkerung mehrfach, ihr Geld zu leihen.',
    source({
      mode: 'image',
      question: 'Untersuche das deutsche Plakat: Ordne jedem Punkt die passende Deutung zu.',
      source: original('Fritz Erler', 'Helft uns siegen! Zeichnet die Kriegsanleihe', 1917, 'Plakat, Hauptstaatsarchiv Stuttgart'),
      context: 'Werbeplakat der Kriegszeit. Es will überreden, nicht sachlich informieren.',
      image: {
        src: '/history/ge-k8p3-erler.jpg',
        alt: 'Farbiges Plakat: Ein Soldat mit Stahlhelm blickt nach vorn, hinter ihm Stacheldraht, oben und unten deutscher Text',
        attribution: 'Fritz Erler 1917, gemeinfrei (Wikimedia Commons)',
        width: 500,
        height: 744,
      },
      points: [
        { x: 35, y: 31, meaning: 'Der entschlossene Blick zeigt den Soldaten als Vorbild' },
        { x: 78, y: 20, meaning: 'Stacheldraht erinnert an die Gefahr der Front' },
        { x: 22, y: 92, meaning: 'Der Schriftzug unten bittet um geliehenes Geld' },
      ],
      distractors: ['Ein Hinweis auf sinkende Steuern', 'Ein Aufruf zum Streik'],
      solution: 'Blick: Vorbild; Draht: Front; Schriftzug: Geld leihen',
      explanation: 'Der Soldat als Held soll zum Geldleihen bewegen. Die Schrecken und Verluste zeigt das Plakat nicht.',
    }),
    'anleihe',
  ],
  [
    'anleihe-wort',
    'Wer dem Staat für den Krieg Geld lieh, erhielt Papiere mit dem Versprechen auf Rückzahlung mit Zinsen. Nach dem Krieg verlor das Geld durch die Inflation seinen Wert.',
    write(
      'Wie nennt man die Geldanlagen, mit denen die Bevölkerung den Krieg finanzierte?',
      ['Kriegsanleihe', 'Kriegsanleihen', 'Anleihe', 'Anleihen'],
      'Kriegsanleihen waren eine wichtige Geldquelle. Für sie wurde mit großem Aufwand geworben.',
    ),
    'anleihe',
  ],
  [
    'manifest',
    'Im Herbst 1914 unterzeichneten 93 deutsche Wissenschaftler und Künstler einen Aufruf „An die Kulturwelt“. Darin wiesen sie Vorwürfe der Kriegsgegner zurück.',
    source({
      mode: 'evidence',
      question: 'Markiere die Sätze, in denen die Verfasser ausdrücklich verneinen, dass Deutschland den Krieg verschuldet oder gewollt hat.',
      source: original('93 Unterzeichner', 'An die Kulturwelt!', 1914, 'Aufruf vom Oktober 1914, Auszug'),
      context: 'Ein Aufruf zur Rechtfertigung. Viele Behauptungen darin waren falsch oder unbewiesen.',
      statement: 'Die Verfasser weisen die Verantwortung für den Krieg zurück.',
      segments: [
        { text: 'Es ist nicht wahr, daß Deutschland diesen Krieg verschuldet hat.', evidence: true },
        { text: 'Weder das Volk hat ihn gewollt noch die Regierung noch der Kaiser.', evidence: true },
        { text: 'Oft genug hat Wilhelm II. in den 26 Jahren seiner Regierung sich als Schirmherr des Weltfriedens erwiesen;' },
      ],
      solution: 'Es ist nicht wahr, daß Deutschland …; Weder das Volk hat ihn gewollt …',
      explanation: 'Der Aufruf behauptet Unschuld, belegt sie aber nicht. Manche Unterzeichner hatten den Text offenbar gar nicht gekannt.',
    }),
    'manifest',
  ],
  [
    'manifest-wirkung',
    'Der Aufruf wurde in vielen Ländern gelesen. Er sollte vor allem das Ausland für Deutschland gewinnen.',
    mc(
      'Wie wirkte der Aufruf „An die Kulturwelt“ im Ausland überwiegend?',
      'Er stieß auf Ablehnung und schadete dem Ansehen',
      [
        'Er überzeugte fast alle Gegner von der Unschuld',
        'Er führte sofort zu Friedensverhandlungen',
        'Er wurde außerhalb Deutschlands nie bekannt',
      ],
      'In Frankreich, Großbritannien und den neutralen Ländern wurde er kritisch aufgenommen.',
    ),
    'manifest',
  ],
  [
    'mittel',
    'Zeitungen, Plakate, Postkarten und zunehmend auch Filme erreichten viele Menschen. Jedes Medium hatte eigene Stärken.',
    match(
      'Ordne jedem Medium seine Stärke zu.',
      [
        ['Plakat', 'kurze Botschaft im Straßenbild'],
        ['Zeitung', 'tägliche Berichte mit vielen Einzelheiten'],
        ['Film', 'bewegte Bilder vor großem Publikum'],
        ['Postkarte', 'Bildmotiv, das Privatleute weiterschicken'],
      ],
      'Funksendung für jeden Haushalt',
      'Alle vier Medien wurden für Kriegspropaganda genutzt. Rundfunk für die Haushalte gab es noch nicht.',
    ),
  ],
  [
    'zensur-folge',
    'Zeitungen und Briefe unterlagen im Krieg Kontrollen. Behörden gaben vor, was berichtet werden durfte.',
    cause(
      'Verbinde jede Ursache mit ihrer Folge.',
      [
        ['Zensoren streichen Stellen aus fertigen Zeitungsartikeln', 'Manche Blätter erscheinen mit weißen Flecken'],
        ['Siege werden groß gefeiert, Rückschläge verschwiegen', 'Die Niederlage 1918 überrascht viele'],
        ['Der Gegner wird als grausam dargestellt', 'Hass auf andere Völker wächst'],
        ['Der Staat braucht viel Geld', 'Plakate bitten um geliehenes Geld'],
      ],
      'Propaganda und Zensur sollten die Zustimmung sichern. Sie verzerrten das Bild vom Krieg.',
    ),
    'zensur',
  ],
  [
    'zensur-wort',
    'Behörden prüften Texte und Bilder, bevor sie veröffentlicht wurden. Manche Zeitungen erschienen mit leeren Stellen.',
    write(
      'Wie nennt man die staatliche Kontrolle, die unerwünschte Inhalte verhindert?',
      ['Zensur', 'die Zensur', 'Pressezensur'],
      'Die Zensur sollte militärische Geheimnisse schützen, unterdrückte aber auch Kritik.',
    ),
    'zensur',
  ],
  [
    'einordnen',
    'Nicht jede Aussage in einer Zeitung will beeinflussen. Entscheidend sind Absicht, Sprache und Belege.',
    classify(
      'Sachliche Mitteilung oder Stimmungsmache? Ordne zu.',
      ['Sachliche Mitteilung', 'Stimmungsmache'],
      [
        ['Die Bahn fährt ab Montag nach neuem Fahrplan.', 0],
        ['Unser Volk ist unbesiegbar, der Feind feige.', 1],
        ['Brot gibt es ab Freitag nur gegen Karten.', 0],
        ['Wer nicht zeichnet, verrät unsere Soldaten!', 1],
        ['Die Schule beginnt wegen Kohlemangel später.', 0],
        ['Die Gegner kennen keine Menschlichkeit.', 1],
      ],
      'Propaganda wertet ab, übertreibt und setzt unter Druck. Sachliche Mitteilungen nennen prüfbare Angaben.',
    ),
  ],
  [
    'graeuel',
    'Im Krieg verbreiteten alle Seiten Berichte über Verbrechen der Gegner. Einige beruhten auf wirklichen Taten, andere waren erfunden oder übertrieben.',
    mc(
      'Wie prüft man am besten einen Kriegsbericht über eine angebliche Gräueltat?',
      'Man sucht unabhängige Quellen und prüft Zeugen und Ort',
      [
        'Man glaubt ihn, wenn er in vielen Zeitungen steht',
        'Man lehnt ihn ab, weil im Krieg immer alles erfunden ist',
        'Man übernimmt ihn, wenn er ein großes Bild enthält',
      ],
      'Deutsche Truppen verübten 1914 in Belgien Gewalt gegen Zivilisten. Propaganda machte daraus auch erfundene Einzelheiten. Beides muss man trennen.',
    ),
  ],
  [
    'ablauf',
    'Die Lenkung der öffentlichen Meinung wurde im Krieg immer planmäßiger. Neue Stellen kümmerten sich um Presse und Film.',
    sort(
      'Ordne chronologisch (ältestes zuerst).',
      [
        'Wilhelm II. spricht vom Ende des Parteienstreits',
        'Der Aufruf „An die Kulturwelt“ erscheint',
        'Ein Kriegspresseamt wird in Berlin eingerichtet',
        'Die Heeresleitung gründet ein Bild- und Filmamt',
        'Der Waffenstillstand beendet die Kämpfe',
      ],
      'August 1914, Oktober 1914, 1915, Januar 1917, November 1918.',
    ),
  ],
  [
    'zeitstrahl',
    'Plakate, Aufrufe und Ämter entstanden zu unterschiedlichen Zeiten des Krieges. Am Ende stand die Niederlage.',
    timeline({
      mode: 'place',
      question: 'Lege die vier Ereignisse auf den Zeitstrahl.',
      axis: { unit: 'date', min: '1914-01-01', max: '1919-01-01', step: 'month' },
      events: [
        { label: 'Kitchener-Werbebild erscheint', date: '1914-09-01', tolerance: 3 },
        { label: 'Gründung des Bild- und Filmamts', date: '1917-01-01', tolerance: 3 },
        { label: 'Friedensresolution im Reichstag', date: '1917-07-01', tolerance: 2 },
        { label: 'Waffenstillstand', date: '1918-11-01', tolerance: 3 },
      ],
      solution: '1914 Plakat, Januar 1917 Filmamt, Juli 1917 Resolution, November 1918 Waffenstillstand',
      explanation: 'Schon 1914 warb man mit Plakaten. 1917 verstärkte die Heeresleitung die Filmpropaganda.',
    }),
  ],
  [
    'mittel-bild',
    'Bilder, die im Krieg überzeugen sollen, arbeiten mit wiederkehrenden Mitteln. Wer sie kennt, kann ein Plakat leichter durchschauen.',
    multi(
      'Welche Mittel nutzt Kriegswerbung häufig? Wähle alle aus.',
      ['Vereinfachung in Freund und Feind', 'Ansprache starker Gefühle', 'Wiederholung eingängiger Schlagworte'],
      ['Ausgewogene Darstellung aller Seiten', 'Offene Angabe aller Unsicherheiten'],
      'Propaganda will überzeugen, nicht abwägen. Sie arbeitet mit Gefühlen und klaren Feindbildern.',
    ),
  ],
  [
    'wort',
    'Der Begriff wird heute meist abwertend verwendet. Im Ersten Weltkrieg betrieben alle großen Kriegsparteien so etwas planmäßig.',
    write(
      'Wie nennt man die planmäßige Beeinflussung der Meinung für politische Ziele?',
      ['Propaganda', 'Kriegspropaganda', 'die Propaganda'],
      'Propaganda nutzt Medien, um Zustimmung zu gewinnen und Gegner abzuwerten.',
    ),
  ],
  [
    'vergleich',
    'Staaten auf beiden Seiten warben um Freiwillige, Geld und Zustimmung. Die Mittel ähnelten sich oft.',
    classify(
      'Wozu rief die Werbung auf? Ordne zu.',
      ['Soldat werden', 'Geld oder Gold hergeben', 'Sparen und arbeiten'],
      [
        ['Ein Plakat zeigt einen Feldherrn mit ausgestrecktem Finger', 0],
        ['„Leiht dem Vaterland euer Geld!“', 1],
        ['Aufruf, Gold gegen Papiergeld zu tauschen', 1],
        ['Bitte, Lebensmittel nicht zu verschwenden', 2],
        ['Werbung für Frauenarbeit in der Rüstung', 2],
        ['Aufruf an Freiwillige, sich im Rekrutenbüro zu melden', 0],
      ],
      'Plakate richteten sich an Männer im wehrfähigen Alter, an Sparer und an alle, die in der Heimat arbeiteten.',
    ),
    'kitchener',
  ],
])

export const GESCHICHTE_K8_P3_GENERATORS: Record<string, Topic['generate']> = {
  'ge-k8-lb4-nationalismus-wk1__neu': UEBERBLICK,
  'ge-k8-lb4-imperialismus__neu': IMPERIALISMUS,
  'ge-k8-lb4-buendnisse__neu': BUENDNISSE,
  'ge-k8-lb4-ursachen-wk1__neu': URSACHEN,
  'ge-k8-lb4-kriegsverlauf-wk1': VERLAUF,
  'ge-k8-lb4-wettruesten': WETTRUESTEN,
  'ge-k8-lbw-kriegstechnik__neu': TECHNIK,
  'ge-k8-lbw-alltag__neu': ALLTAG,
  'ge-k8-lbw-massenmedien__neu': MEDIEN,
}
