/**
 * Geschichte Oberstufe, Leistungskurs 12, LB2 (Paket OS P14, Katalog E2 und A4.1–A4.6): Geschichtskultur, Erinnerung,
 * Identität, Instrumentalisierung, Feindbilder, Mythen im Kaiserreich, Dolchstoßlegende, Preußenkult, Nürnberg, Entnazifizierung.
 * Belege: docs/lehrplan-mapping/geschichte-belege-os14.md.
 */
import type { Rng } from '../lib/rng'
import { bioFw, classifySlotsTask, matchTermsTask, shuffleChoices } from './biologieHelpers'
import { sourceAnalysisTask, type SourceAnalysisTaskInput } from './sourceAnalysisTaskHelpers'
import { causeEffectTask, choicePickTask, historyMapTask, multiSelectTask } from './taskHelpers'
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
    const dedupeKey = `ge:lk:os14:${name}:${key}`
    const facts = fact ? [fact].flat().map((f) => `ge:lk:os14:fakt:${f}`) : []
    return { ...build(rng), dedupeKey, contentIds: [dedupeKey, ...facts], fachwissen: fw(wissen, page) }
  }
}

const NO_FW = bioFw('')

const mc = (question: string, correct: string, wrong: string[], explanation: string): Build => (rng) =>
  choicePickTask({ question, choices: shuffleChoices(rng, [correct, ...wrong], correct), correct, solution: correct, explanation })

const multi = (question: string, correct: string[], wrong: string[], explanation: string): Build => () =>
  multiSelectTask({ question, choices: [...wrong.slice(0, 1), ...correct, ...wrong.slice(1)], correct, solution: correct.join('; '), explanation })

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

const map = (input: Parameters<typeof historyMapTask>[0]): Build => () => historyMapTask(input)
const timeline = (input: TimelineTaskInput): Build => () => timelineTask(input)
const source = (input: SourceAnalysisTaskInput): Build => () => sourceAnalysisTask(input)

const original = (author: string, title: string, year: number, reference: string) => ({
  author,
  title,
  year,
  reference,
  kind: 'original' as const,
})

const translation = (author: string, title: string, year: number, reference: string) => ({
  ...original(author, title, year, reference),
  kind: 'translation' as const,
})

/** Selbst geschriebener Beispieltext von 2026. */
const invented = (title: string) => ({
  author: 'TaskTrophy',
  title,
  year: 2026,
  reference: 'erfundener Beispieltext',
  kind: 'example' as const,
})

// ---------------------------------------------------------------------------
// E2.1  Geschichtskultur – Überblick
// ---------------------------------------------------------------------------
const NIETZSCHE = original('Friedrich Nietzsche', 'Vom Nutzen und Nachtheil der Historie für das Leben (Auszüge)', 1874, 'Unzeitgemäße Betrachtungen, Zweites Stück, Abschnitte 2 und 3')
const RANKE = original('Leopold von Ranke', 'Geschichten der romanischen und germanischen Völker, Vorrede (Auszüge)', 1824, 'Vorrede der Erstausgabe')

const GESCHICHTSKULTUR = topic('kultur', 'Geschichtskultur', [
  [
    'nietzsche-arten',
    'Nietzsche fragte 1874, wozu ein Mensch oder ein Volk die Beschäftigung mit der Vergangenheit braucht. Er unterschied dabei mehrere Haltungen, die jeweils aus einem anderen Bedürfnis kommen.',
    source({
      mode: 'text',
      question: 'Nietzsche, 1874: Welche Stellen beschreiben die monumentalische, die antiquarische und die kritische Art, Geschichte zu betreiben?',
      source: NIETZSCHE,
      categories: ['monumentalisch', 'antiquarisch', 'kritisch'],
      segments: [
        { text: '[…] dass das Grosse, das einmal da war, jedenfalls einmal möglich war und deshalb auch wohl wieder einmal möglich sein wird; […]', category: 'monumentalisch' },
        { text: 'Indem er das von Alters her Bestehende mit behutsamer Hand pflegt, will er die Bedingungen, unter denen er entstanden ist, für solche bewahren, welche nach ihm entstehen sollen […]', category: 'antiquarisch' },
        { text: 'Die Geschichte seiner Stadt wird ihm zur Geschichte seiner selbst; […]', category: 'antiquarisch' },
        { text: '[…] dass er sie vor Gericht zieht, peinlich inquirirt, und endlich verurtheilt; […]', category: 'kritisch' },
      ],
      solution: 'Vorbild für Großes; Bewahren des Überlieferten; Gericht über die Vergangenheit',
      explanation: 'Monumentalisch sucht Vorbilder, antiquarisch pflegt Herkunft, kritisch verurteilt Vergangenes, das das Leben belastet. Jede Art dient nach Nietzsche einem eigenen Bedürfnis der Gegenwart.',
    }),
    'nietzsche-arten',
  ],
  [
    'nietzsche-gefahren',
    'Nietzsche lobte die Historie 1874 nicht ohne Vorbehalt. Er fragte bei jeder ihrer Arten auch, was geschieht, wenn sie das Denken allein bestimmt.',
    cause('Nietzsche (1874) sah in jeder Art, Geschichte zu betreiben, auch eine Gefahr. Welche Gefahr droht in welchem Fall?', [
      ['Ein Festredner lässt von der Vergangenheit allein die glänzenden Siege gelten', 'Weite Teile des Gewesenen geraten aus dem Blick'],
      ['Ein Verein lehnt jeden Neubau ab, weil das Alte schon durch sein Alter geschützt sei', 'Der Entschluss zu Neuem wird gelähmt'],
      ['Eine Bewegung verwirft die gesamte Herkunft ihrer Gesellschaft als verfehlt', 'Mit dem Urteil werden auch die eigenen Wurzeln angegriffen'],
    ], 'Die monumentalische Sicht blendet aus, die antiquarische bremst Neues, die kritische kann die Grundlagen treffen, aus denen die Richtenden selbst stammen.'),
    'nietzsche-gefahr',
  ],
  [
    'theorien',
    'Seit den 1980er-Jahren fragt die Forschung verstärkt, wie Gruppen sich erinnern. Sie greift dabei auch auf ältere soziologische Arbeiten zurück.',
    match('Forschung zum Gedächtnis: Ordne den Namen den zugehörigen Gedanken zu.', [
      ['Maurice Halbwachs', 'Erinnern braucht den Rahmen einer sozialen Gruppe'],
      ['Jan Assmann', 'Texte, Bilder und Riten tragen Wissen über Epochen'],
      ['Pierre Nora', 'An „Erinnerungsorten“ verdichtet sich das nationale Gedächtnis'],
    ], 'Erinnerungen liegen als feste Spuren im einzelnen Gehirn', 'Halbwachs beschrieb das kollektive Gedächtnis (postum 1950), Assmann das kulturelle Gedächtnis (1992), Nora die „lieux de mémoire“ (ab 1984).'),
    'theorien',
  ],
  [
    'gedaechtnisformen',
    'Jan und Aleida Assmann trennen zwei Formen des gemeinsamen Erinnerns. Die eine reicht etwa drei Generationen weit, die andere stützt sich auf dauerhafte Träger.',
    classify('Gedächtnisforschung nach Assmann: Gehört das Beispiel zum kommunikativen oder zum kulturellen Gedächtnis?', ['kommunikativ', 'kulturell'], [
      ['Großeltern erzählen beim Essen von der Zeit der Wende', 0],
      ['Ehemalige Mitschüler tauschen Erlebnisse aus der Schulzeit', 0],
      ['Ein Festakt wiederholt jährlich dasselbe Ritual am Gedenktag', 1],
      ['Ein Nationaldenkmal zeigt eine Gestalt aus ferner Vergangenheit', 1],
    ], 'Das kommunikative Gedächtnis lebt vom Gespräch der Lebenden. Das kulturelle Gedächtnis ist in Texten, Bildern, Orten und Riten festgelegt und überdauert Generationen.'),
    'gedaechtnisformen',
  ],
  [
    'denkmalfall',
    'Wer über Denkmäler streitet, stützt sich auf Befunde und auf Maßstäbe. Beides sollte man getrennt prüfen.',
    classify('Fall: Ein Stadtrat berät über ein Denkmal von 1910. Akten belegen, dass der geehrte Offizier in einer Kolonie die Erschießung Gefangener befahl. Ist der Satz durch diesen Befund allein gedeckt?', ['gedeckt', 'nicht gedeckt'], [
      ['Der Geehrte trägt Verantwortung für eine Gewalttat', 0],
      ['Die Tat lässt sich nicht mehr als bloßes Gerücht abtun', 0],
      ['Die Stadt muss das Denkmal abreißen', 1],
      ['Die Bevölkerung von 1910 kannte und billigte die Tat', 1],
    ], 'Der Befund trägt ein Sachurteil über die Tat. Was mit dem Denkmal geschieht, verlangt zusätzlich ein Werturteil; über das Wissen der Zeitgenossen sagen die Akten nichts.'),
    'urteile',
  ],
  [
    'werke',
    'Das Nachdenken über den Umgang mit Geschichte hat selbst eine Geschichte. Die großen Entwürfe zur Gedächtnisforschung liegen später als die frühe Kritik an der Historie des 19. Jahrhunderts.',
    timeline({
      mode: 'place',
      question: 'Wann erschienen diese Werke zum Umgang mit Geschichte? Setze sie auf die Zeitleiste.',
      axis: { min: 1860, max: 2000, step: 1, tickStep: 20 },
      events: [
        { label: 'Nietzsche: Nutzen der Historie', year: 1874, tolerance: 6 },
        { label: 'Halbwachs: Kollektives Gedächtnis', year: 1950, tolerance: 8 },
        { label: 'Nora: Erinnerungsorte (Band 1)', year: 1984, tolerance: 3 },
        { label: 'J. Assmann: Kulturelles Gedächtnis', year: 1992, tolerance: 3 },
      ],
      solution: 'Nietzsche 1874, Halbwachs 1950 (postum), Nora 1984, Assmann 1992',
      explanation: 'Halbwachs hatte schon in den 1920er-Jahren zum Gedächtnis gearbeitet, das nachgelassene Buch erschien 1950. Breit aufgegriffen wurde er erst seit den 1980er-Jahren.',
    }),
    'werke',
  ],
  [
    'halbwachs-fall',
    'Maurice Halbwachs untersuchte als Soziologe, wie Menschen sich erinnern. Seine Überlegungen setzen nicht beim einzelnen Gehirn an.',
    mc('Eine Frau „erinnert sich“ an die Flucht ihrer Familie 1945, obwohl sie erst 1960 geboren wurde. Wie erklärt Halbwachs’ Theorie das am besten?', 'Die Familie als Gruppe formt und wiederholt das Bild, an dem sie teilhat', ['Belastende Erlebnisse der Eltern gehen unbewusst als eigene auf die Kinder über', 'Erinnern ist eine persönliche Leistung, die eine Gruppe höchstens nachträglich bestätigt', 'Erst Texte, Denkmäler und Riten machen aus Erzähltem eine Familienerinnerung'], 'Halbwachs sah Erinnern als sozial geprägt. Gruppen liefern den Rahmen, in dem Erzähltes wie eigenes Erinnern wirken kann.'),
    'halbwachs-fall',
  ],
  [
    'erinnerungsort',
    'Pierre Nora leitete ein großes Werk über die französische Nation. Sein Begriff des Erinnerungsortes geht über Gebäude hinaus.',
    mc('Was ist nach Pierre Noras Verständnis ein „Erinnerungsort“?', 'Ein Kristallisationspunkt, etwa eine Hymne, an dem sich Selbstbilder festmachen', ['Ein historischer Schauplatz, an dem die erinnerten Ereignisse selbst stattfanden', 'Ein Denkmal oder Museum, das ein Staat amtlich zum Gedenken bestimmt hat', 'Ein Archivbestand, aus dem die Forschung gesicherte Befunde gewinnt'], 'Erinnerungsorte können Orte, Personen, Symbole oder Rituale sein. Entscheidend ist ihre Bedeutung für das Selbstbild einer Gemeinschaft.'),
    'erinnerungsort',
  ],
  [
    'pruefen',
    'Filme, Ausstellungen und Reden zeigen Vergangenes in ausgewählter Form. Wer sie beurteilt, braucht Fragen an die Darstellung selbst.',
    multi('Du prüfst eine Fernsehdokumentation über das Mittelalter kritisch. Welche Schritte gehören dazu?', ['Fragen, wer sie mit welcher Absicht gemacht hat', 'Aussagen an Quellen und Forschung prüfen', 'Nachsehen, was die Darstellung weglässt'], ['Die Zahl befragter Fachleute als Beweis der Richtigkeit werten', 'Aufnahmen an Originalschauplätzen als Belege für die Deutung nehmen'], 'Herkunft, Belege und Lücken zeigen, wie eine Darstellung Geschichte formt. Experten im Bild und echte Schauplätze ersetzen diese Prüfung nicht.'),
    'pruefen',
  ],
  [
    'filmurteil',
    'Spielfilme über die Vergangenheit verbinden Belegtes mit Erfundenem. Sie entstehen zu einer bestimmten Zeit für ein bestimmtes Publikum.',
    mc('Ein Spielfilm über den Bauernkrieg von 1525 erfindet eine Anführerin. Darüber wird gestritten. Welches Urteil ist am besten begründet?', 'Er zeigt heutige Vorstellungen vom Bauernkrieg, die Figur belegt aber nichts über 1525', ['Die erfundene Figur nimmt dem Film jeden Wert für die Betrachtung von Geschichtskultur', 'Sorgfältig rekonstruierte Kostüme zeigen, dass auch die Handlung im Kern zutrifft', 'Er darf als Beleg für 1525 gelten, sofern Fachleute an ihm mitgewirkt haben'], 'Ein Film ist eine Quelle für seine Entstehungszeit und eine Darstellung der Vergangenheit. Ausstattung und Beratung ersetzen den Beleg nicht.'),
    'filmurteil',
  ],
  [
    'ranke-quelle',
    'Ranke gilt als ein Begründer der quellenkritischen Geschichtswissenschaft. Er setzte sich in seinem ersten Buch vom Anspruch älterer Geschichtsschreibung ab.',
    source({
      mode: 'text',
      question: 'Ranke, 1824: Welche Stellen nennen das abgelehnte Amt der Historie, welche seinen eigenen Anspruch?',
      source: RANKE,
      categories: ['abgelehntes Amt', 'eigener Anspruch'],
      segments: [
        { text: 'Man hat der Historie das Amt, die Vergangenheit zu richten, die Mitwelt zum Nutzen zukünftiger Jahre zu belehren, beigemessen: […]', category: 'abgelehntes Amt' },
        { text: '[…] er will blos zeigen, wie es eigentlich gewesen.', category: 'eigener Anspruch' },
        { text: 'Die Grundlage vorliegender Schrift, der Ursprung ihres Stoffes sind Memoiren, Tagebücher, Briefe, Gesandtschaftsberichte und ursprüngliche Erzählungen der Augenzeugen; […]' },
        { text: 'Strenge Darstellung der Thatsache, wie bedingt und unschön sie auch sei, ist ohne Zweifel das oberste Gesetz.', category: 'eigener Anspruch' },
      ],
      solution: 'Richten und Belehren werden abgelehnt; Ziel ist die strenge Darstellung des Gewesenen',
      explanation: 'Ranke wollte auf Quellen gestützt darstellen, nicht richten. Die heutige Forschung betont, dass auch jede Darstellung auswählt und deutet.',
    }),
    'ranke',
  ],
  [
    'ranke-nietzsche',
    'Fünfzig Jahre nach Ranke stellte Nietzsche andere Fragen an die Historie. Beide Haltungen wirken bis heute in Debatten nach.',
    classify('Ranke (1824) oder Nietzsche (1874): Zu wem passt die Position?', ['eher Ranke', 'eher Nietzsche'], [
      ['Der Historiker soll darstellen und nicht zu Gericht sitzen', 0],
      ['Eine belastende Vergangenheit darf auch verurteilt werden', 1],
      ['Memoiren, Briefe und Berichte bilden die Grundlage', 0],
      ['Geschichte ist daran zu messen, ob sie dem Leben dient', 1],
    ], 'Ranke zielte auf quellengestützte Darstellung, Nietzsche auf den Nutzen für die Gegenwart. Eine reflektierte Geschichtskultur muss beides bedenken.'),
    'ranke-vergleich',
  ],
  [
    'strassenstreit',
    'Über Straßennamen wird in vielen Städten gestritten. Die Argumente zielen auf verschiedene Fragen.',
    classify('Streit um eine Straße, die nach einem Kolonialoffizier heißt: Spricht das Argument für die Umbenennung oder für das Beibehalten mit Erläuterungstafel?', ['Umbenennen', 'Erläutern'], [
      ['Ein Straßenname ehrt eine Person und dokumentiert sie nicht bloß', 0],
      ['Nachkommen der Betroffenen sollen die Ehrung nicht täglich hinnehmen', 0],
      ['Am Ort des Namens lässt sich zeigen, warum man ihn einmal ehrte', 1],
      ['Verschwindet der Name, verschwindet leicht auch der Anlass zur Auseinandersetzung', 1],
    ], 'Beide Seiten können die Tat gleich beurteilen und dennoch Verschiedenes fordern. Gestritten wird darüber, was Ehrung, Erinnerung und Lernen verlangen.'),
    'anwendung',
  ],
  [
    'nietzsche-these',
    'Der Titel von Nietzsches Schrift nennt Nutzen und Nachteil zugleich. Sie entstand in einer Zeit, die stolz auf ihre historische Bildung war.',
    mc('Nietzsche, 1874: Wie beurteilt er die Beschäftigung mit Geschichte?', 'Nützlich, soweit sie dem Leben dient; im Übermaß schädlich', ['Nützlich, soweit sie streng sachlich bleibt; schädlich, sobald sie wertet', 'Schädlich, weil sie das Handeln hemmt; nützlich allein als Fachwissen für Gelehrte', 'Nützlich, weil sie große Vorbilder liefert; schädlich, sobald sie an ihnen zweifelt'], 'Nietzsche schreibt, ein Übermaß der Historie schade dem Lebendigen. Er verwirft Geschichte also nicht, sondern misst sie an ihrer Wirkung auf das Handeln.'),
    'these',
  ],
  [
    'dimensionen',
    'Jörn Rüsen schlug 1994 vor, die Geschichtskultur nach Dimensionen zu untersuchen. In einem einzelnen Beispiel können mehrere zugleich wirken, eine steht oft im Vordergrund.',
    classify('Rüsen (1994): Welche Dimension der Geschichtskultur steht jeweils im Vordergrund?', ['ästhetisch', 'politisch', 'kognitiv'], [
      ['Ein Entwurf für ein Mahnmal wird nach Form und Wirkung ausgewählt', 0],
      ['Ein Historienroman fesselt durch anschaulich gestaltete Szenen', 0],
      ['Eine Regierung stützt ihren Führungsanspruch auf ein Jubiläum', 1],
      ['Eine Opposition greift das amtliche Gedenken als Rechtfertigung der Macht an', 1],
      ['Eine Studie prüft mit offengelegter Methode, ob eine Urkunde echt ist', 2],
    ], 'Gestaltung und Anschaulichkeit sind ästhetisch, Legitimation und Herrschaftskritik politisch, methodisch geprüfte Deutung ist kognitiv.'),
    'dimensionen',
  ],
])

// ---------------------------------------------------------------------------
// E2.2  Erinnerungskultur und öffentliche Geschichte
// ---------------------------------------------------------------------------
const GESETZ_1953 = original('Deutscher Bundestag', 'Gesetz über den Tag der deutschen Einheit, Entwurf des Ausschusses (Auszug)', 1953, 'Bundestagsdrucksache 1/4642')
const PROKLAMATION_1963 = original('Bundespräsident Heinrich Lübke', 'Proklamation zum 17. Juni (Auszüge)', 1963, 'Proklamation vom 11. Juni 1963')
const KONZEPTION = original('Bundesregierung', 'Fortschreibung der Gedenkstättenkonzeption des Bundes (Auszüge)', 2008, 'Bundestagsdrucksache 16/9875')

const WEIZSAECKER = original('Bundespräsident Richard von Weizsäcker', 'Rede zum 40. Jahrestag des Kriegsendes (Auszüge)', 1985, '8. Mai 1985, Deutscher Bundestag')
const ERINNERUNG = topic('erinnerung', 'Erinnerungskultur', [
  [
    'stolpersteine',
    'Seit den 1990er-Jahren werden in vielen Städten kleine Messingsteine mit den Namen von NS-Opfern in Gehwege eingelassen. Über diese Form wird auch Streit geführt.',
    classify('Debatte um „Stolpersteine“ für NS-Opfer im Gehweg: Spricht das Argument für oder gegen diese Form des Gedenkens?', ['dafür', 'dagegen'], [
      ['Einzelne Menschen erhalten mitten im Alltag wieder einen Namen', 0],
      ['Hausgemeinschaften und Schulen beteiligen sich durch Patenschaften', 0],
      ['Über die Namen der Ermordeten wird achtlos hinweggegangen', 1],
      ['Die Steine sind Schmutz und Missachtung am Boden ausgesetzt', 1],
    ], 'Beide Seiten wollen die Opfer würdigen. Gestritten wird darüber, welche Form ihrer Würde gerecht wird; deshalb entscheiden Städte unterschiedlich.'),
    'proklamation',
  ],
  [
    'gedenkdatum',
    'Bevor ein Gedenktag festgelegt wird, kommen mehrere Daten in Betracht. Jedes lenkt den Blick auf etwas anderes.',
    classify('Gedenktag für die Opfer des Nationalsozialismus: Spricht das Argument eher für den 27. Januar (Befreiung von Auschwitz) oder für den 9. November (Pogrome von 1938)?', ['27. Januar', '9. November'], [
      ['Der Ort steht sinnbildlich für den planmäßigen Massenmord an Millionen', 0],
      ['Das andere Datum ist durch 1918 und 1989 mehrfach besetzt', 0],
      ['Die Gewalt geschah offen vor den Augen der Nachbarn im eigenen Land', 1],
      ['Der Tag führt an den Übergang von der Entrechtung zur offenen Gewalt', 1],
    ], 'Seit 1996 ist der 27. Januar der amtliche Gedenktag, an die Pogrome wird am 9. November weiterhin erinnert. Die Wahl eines Datums setzt Akzente.'),
    'gedenktage',
  ],
  [
    'einheit-1990',
    'Von 1954 bis 1990 war der 17. Juni in der Bundesrepublik gesetzlicher Feiertag. Mit dem Einigungsvertrag änderte sich das.',
    mc('1990 verlor der 17. Juni, Gedenktag an den Aufstand in der DDR, seinen Rang als gesetzlicher Feiertag. Welche Erklärung trifft zu?', 'Ein anderes Datum bezeichnete nun die erreichte statt die ersehnte Einheit', ['Die Forschung hatte den Aufstand inzwischen als vom Westen gesteuert erwiesen', 'Der Einigungsvertrag strich jede amtliche Erinnerung an den Aufstand', 'Die Länder der früheren DDR lehnten ein Gedenken an den Aufstand ab'], 'Der 3. Oktober wurde Tag der Deutschen Einheit. Der 17. Juni blieb Gedenktag: Ein Feiertag hängt an dem, was er in der Gegenwart ausdrücken soll.'),
    'siebzehnterjuni',
  ],
  [
    'feiertag-vergleich',
    'Zehn Jahre nach dem Aufstand erklärte der Bundespräsident den Tag zum nationalen Gedenktag. Zwischen Gesetz und Praxis lag ein Jahrzehnt Erfahrung mit dem Feiertag.',
    source({
      mode: 'text',
      question: 'Gesetz von 1953 und Proklamation von 1963 zum 17. Juni: Welche Sätze setzen den rechtlichen Rahmen, welche fordern, wie der Tag begangen werden soll?',
      source: GESETZ_1953,
      categories: ['Rahmen', 'Begehen'],
      segments: [
        { text: 'Der 17. Juni ist der Tag der deutschen Einheit.', category: 'Rahmen' },
        { text: 'Der 17. Juni ist gesetzlicher Feiertag.', category: 'Rahmen' },
      ],
      second: {
        source: PROKLAMATION_1963,
        segments: [
          { text: 'Dieser Tag darf nicht den Feiertagen zugerechnet werden, die zur Entspannung, Erholung oder gar dem Vergnügen dienen.', category: 'Begehen' },
          { text: 'Vor allem unserer Jugend müssen Ursprung und Sinn dieser Volkserhebung erschlossen werden.', category: 'Begehen' },
        ],
      },
      solution: 'Das Gesetz schafft den Feiertag; die Proklamation verlangt ernstes Gedenken und Vermittlung',
      explanation: 'Ein freier Tag führt nicht von selbst zum Gedenken. Die Proklamation von 1963 reagiert darauf und fordert Ernst und Vermittlung an die Jugend.',
    }),
    'stillgedenken',
  ],
  [
    'konzeption-text',
    'Der Bund fördert Gedenkstätten zur NS-Herrschaft und zur SED-Diktatur. Seine Konzeption von 2008 nennt Grundsätze für beide Aufgaben.',
    source({
      mode: 'text',
      question: 'Gedenkstättenkonzeption des Bundes, 2008: Welche Stellen ziehen eine Grenze für Vergleiche, welche nennen die Grundlage, welche ein Ziel?',
      source: KONZEPTION,
      categories: ['Grenze', 'Grundlage', 'Ziel'],
      segments: [
        { text: 'Jede Erinnerung an die Diktaturvergangenheit in Deutschland hat davon auszugehen, dass weder die nationalsozialistischen Verbrechen relativiert werden dürfen noch das von der SED-Diktatur verübte Unrecht bagatellisiert werden darf.', category: 'Grenze' },
        { text: 'Fundament der Erinnerung sind die historischen Fakten und ihre wissenschaftliche Erforschung.', category: 'Grundlage' },
        { text: 'Die Aufarbeitung soll die Öffentlichkeit über Ursachen und Folgen der nationalsozialistischen Terrorherrschaft und der SED-Diktatur aufklären, […]', category: 'Ziel' },
      ],
      solution: 'Keine Relativierung und keine Verharmlosung; Fakten als Fundament und Aufklärung als Ziel',
      explanation: 'Die Formel schützt in beide Richtungen: NS-Verbrechen sollen nicht durch Vergleich verkleinert, SED-Unrecht nicht verharmlost werden.',
    }),
    'konzeption',
  ],
  [
    'vergleichsgrenze',
    'Die Gedenkstättenkonzeption des Bundes von 2008 verlangt, dass NS-Verbrechen nicht relativiert und SED-Unrecht nicht bagatellisiert werden. Dieser Maßstab gilt für jede der beiden Vergangenheiten.',
    classify('Maßstab der Gedenkstättenkonzeption von 2008: Relativiert der Satz die NS-Verbrechen, verharmlost er das SED-Unrecht oder wahrt er beide Grenzen?', ['relativiert NS', 'verharmlost SED', 'wahrt beide'], [
      ['Lager gab es auch nach 1945, also war an den NS-Lagern nichts Besonderes', 0],
      ['Neben den Verbrechen vor 1945 ist die Haft in der DDR kaum der Rede wert', 1],
      ['Die Überwachung durch die Stasi war eine Randnotiz ohne ernste Folgen', 1],
      ['Am selben Ort wird an beide Verfolgungen erinnert und ihr Unterschied benannt', 2],
    ], 'Vergleichen heißt nicht gleichsetzen. Weder darf das eine das andere verkleinern noch das eine neben dem anderen verschwinden.'),
    'konzeption',
  ],
  [
    'besucherzahl',
    'Gedenkstätten werten aus, wie viele Menschen sie besuchen. Was solche Zahlen aussagen, wird oft überschätzt.',
    classify('Befund: Eine Gedenkstätte zählt in zehn Jahren deutlich mehr Besuche. Welche Schlüsse sind dadurch gedeckt?', ['gedeckt', 'nicht gedeckt'], [
      ['Das Angebot wird häufiger genutzt als zuvor', 0],
      ['Der Bedarf an Aufsicht und Vermittlung kann gestiegen sein', 0],
      ['Das Geschichtswissen in der Bevölkerung ist gewachsen', 1],
      ['Antisemitische Einstellungen gehen deshalb zurück', 1],
    ], 'Besuchszahlen messen die Nutzung. Was Menschen dort lernen oder wie sie danach denken, müsste eigens untersucht werden.'),
    'gedenktage',
  ],
  [
    'weizsaecker',
    'Bundespräsident Richard von Weizsäcker sprach 1985 vor dem Bundestag zum vierzigsten Jahrestag des Kriegsendes. Die Rede wurde zu einem viel zitierten Bezugspunkt der Erinnerungskultur.',
    source({
      mode: 'text',
      question: 'Weizsäcker, 8. Mai 1985: Welche Sätze deuten den Tag des Kriegsendes, welche bestimmen die Verantwortung der Nachgeborenen?',
      source: WEIZSAECKER,
      categories: ['Deutung des Tages', 'Verantwortung der Jungen'],
      segments: [
        { text: '„Der 8. Mai war ein Tag der Befreiung.“', category: 'Deutung des Tages' },
        { text: '„Er hat uns alle befreit von dem menschenverachtenden System der nationalsozialistischen Gewaltherrschaft.“', category: 'Deutung des Tages' },
        { text: '„Erinnern heißt, eines Geschehens so ehrlich und rein zu gedenken, daß es zu einem Teil des eigenen Innern wird.“' },
        { text: '„Die Jungen sind nicht verantwortlich für das, was damals geschah.“', category: 'Verantwortung der Jungen' },
        { text: '„Aber sie sind verantwortlich für das, was in der Geschichte daraus wird.“', category: 'Verantwortung der Jungen' },
      ],
      solution: 'Deutung: Befreiung vom NS-System; Verantwortung: keine Schuld am Damals, aber Pflicht für die Folgen',
      explanation: 'Die Rede trennt Schuld von Verantwortung. Der Satz zum Erinnern bestimmt einen Begriff und gehört zu keiner der beiden Gruppen.',
    }),
    'weizsaecker',
  ],
  [
    'historikerstreit',
    'Im Sommer 1986 stritten Historiker und Intellektuelle in großen Zeitungen. Ausgangspunkt waren Fragen nach der Einordnung der NS-Verbrechen.',
    classify('Historikerstreit 1986: Ernst Nolte stellte umstrittene Thesen zur Einordnung der NS-Verbrechen auf, Jürgen Habermas widersprach. Wessen Position ist es jeweils?', ['Nolte', 'Habermas'], [
      ['Die Judenvernichtung ist im Zusammenhang mit stalinistischem Terror zu sehen', 0],
      ['Manche neuen Deutungen wirken apologetisch und entlastend', 1],
      ['Die NS-Zeit erscheint als Vergangenheit, „die nicht vergehen will“', 0],
      ['Vergleiche dürfen die Verantwortung für die Verbrechen nicht verwischen', 1],
    ], 'Nolte stellte 1986 einen ursächlichen Zusammenhang mit dem sowjetischen Terror zur Debatte. Habermas warf ihm und anderen apologetische Tendenzen vor. Wie sich der Holocaust mit anderen Verbrechen vergleichen lässt, wird bis heute erörtert; ein Vergleich darf die Verantwortung nicht mindern.'),
    'streit',
  ],
  [
    'public-history',
    'Geschichte wird längst nicht mehr allein an Universitäten vermittelt. Museen, Medien und Initiativen wenden sich an ein breites Publikum.',
    mc('Was beschreibt der Ausdruck „Public History“ am besten?', 'Vermittlung und Erforschung von Geschichte mit und für eine breite Öffentlichkeit', ['Staatliche Geschichtspolitik, die Gedenktage und Denkmäler verbindlich festlegt', 'Populäre Geschichtsdarstellung, die ohne Bindung an die Forschung auskommt', 'Fachforschung, deren fertige Ergebnisse nachträglich vereinfacht verbreitet werden'], 'Public History verbindet Fachwissen mit Ausstellungen, Medien, Gedenkstätten und Beteiligung. Auch sie bleibt an Belege gebunden.'),
    'publichistory',
  ],
  [
    'daten',
    'Die Erinnerungspolitik der Bundesrepublik hat Stationen, die weit auseinanderliegen. Jede reagiert auf Fragen ihrer Gegenwart.',
    timeline({
      mode: 'place',
      question: 'Stationen der Erinnerungskultur in der Bundesrepublik: Setze sie auf die Zeitleiste.',
      axis: { min: 1950, max: 2015, step: 1, tickStep: 10 },
      events: [
        { label: 'Gesetz zum Tag der deutschen Einheit', year: 1953, tolerance: 4 },
        { label: 'Historikerstreit', year: 1986, tolerance: 4 },
        { label: 'Neuer Gedenktag für die NS-Opfer', year: 1996, tolerance: 4 },
        { label: 'Neue Gedenkstättenkonzeption', year: 2008, tolerance: 5 },
      ],
      solution: '1953, 1986, 1996, 2008',
      explanation: 'Zuerst stand die Teilung im Vordergrund, später rückten die NS-Verbrechen und nach 1990 zusätzlich das SED-Unrecht in den Mittelpunkt.',
    }),
    'daten',
  ],
  [
    'spannungen',
    'Demokratische Erinnerungskultur kennt Konflikte. In vielen Fällen stehen berechtigte Anliegen gegeneinander.',
    cause('Konflikte der Erinnerungskultur: Welches Spannungsverhältnis zeigt der Fall?', [
      ['Ein Opferverband und die Forschung streiten über die Zahl der Toten eines Lagers', 'Anerkennung des Leids gegen Prüfung am Beleg'],
      ['Ein Nachbarstaat protestiert gegen ein geplantes Vertriebenendenkmal', 'Gedenken an eigenes Leid gegen Sorge vor Umdeutung der Schuld'],
      ['Jugendliche wollen eine Gedenkfeier ganz neu gestalten', 'Vertraute Rituale gegen Aneignung durch Nachgeborene'],
      ['Ein Gedenkstein soll Opfer der NS-Zeit und der SED-Zeit gemeinsam nennen', 'Gemeinsames Gedenken gegen Gefahr der Gleichsetzung'],
    ], 'Solche Spannungen lassen sich selten auflösen. Eine Demokratie trägt sie öffentlich und mit Belegen aus.'),
    'demokratisch',
  ],
  [
    'schlussstrich',
    'Seit 1945 wird immer wieder gefordert, mit der Vergangenheit abzuschließen. Andere halten dagegen.',
    classify('Debatte um einen „Schlussstrich“: Stützt das Argument die Forderung nach Abschluss oder nach fortgesetztem Erinnern?', ['Abschluss', 'Erinnern'], [
      ['„Die heutige Generation trägt an den Taten keine persönliche Schuld“', 0],
      ['„Man müsse den Blick endlich nach vorn richten“', 0],
      ['„Verantwortung für die Folgen endet nicht mit den Tätern“', 1],
      ['„Wer die Mechanismen kennt, kann Anfängen eher entgegentreten“', 1],
    ], 'Die fehlende persönliche Schuld Nachgeborener ist unstrittig. Strittig ist, ob daraus folgt, das Erinnern zu beenden; Verantwortung ist etwas anderes als Schuld.'),
    'schlussstrich',
  ],
  [
    'gesetz-reicht-nicht',
    'Ein Gedenktag lässt sich beschließen. Wie er begangen wird, zeigt sich erst in den Jahren danach.',
    mc('Warum genügt es für eine lebendige Erinnerungskultur nicht, dass ein Gedenktag gesetzlich festgelegt ist?', 'Das Gesetz schafft den Anlass, Bedeutung entsteht erst durch Beteiligung und Debatte', ['Das Gesetz legt die Deutung so fest, dass die Forschung sie nicht mehr prüfen darf', 'Der Tag wirkt erst dann, wenn er als arbeitsfreier Feiertag begangen wird', 'Das Gesetz bindet die Behörden, während es die Bürgerschaft selbst nicht erreichen kann'], 'Ein freier Tag kann ohne Gedenken verstreichen, ein Arbeitstag kann breit begangen werden. Entscheidend ist, ob Menschen den Anlass mit Inhalt füllen.'),
    'wandel',
  ],
  [
    'selbstkritik',
    'Die Bundesrepublik macht eigene Verbrechen zum Gegenstand öffentlichen Gedenkens. Das war keineswegs immer selbstverständlich.',
    mc('Welchen Beitrag leistet das Erinnern an eigene Verbrechen zur demokratischen Identität?', 'Es begründet Maßstäbe, an denen sich heutiges Handeln messen lässt', ['Es begründet eine Schuld, die jede neue Generation persönlich übernimmt', 'Es schafft vor allem Abstand zu einer Epoche, die als erledigt gelten kann', 'Es dient in erster Linie dem Ansehen des Staates bei seinen Nachbarn'], 'Selbstkritisches Erinnern stützt Menschenwürde und Rechtsstaat als Maßstäbe. Persönliche Schuld vererbt sich nicht.'),
    'werte',
  ],
])

// ---------------------------------------------------------------------------
// E2.3  Historische Identitätsbildung (Schwerpunkt Frankreich)
// ---------------------------------------------------------------------------
const ERKLAERUNG = translation('Französische Nationalversammlung', 'Erklärung der Menschen- und Bürgerrechte, Art. 1–3 (Auszüge)', 1789, 'Déclaration des droits de l’homme et du citoyen, 26. August 1789')
const TAUBIRA = translation('Französisches Parlament', 'Gesetz über Sklavenhandel und Sklaverei (Auszüge)', 2001, 'Loi n° 2001-434 vom 21. Mai 2001, Art. 1 und 2')
const GESETZ_2005 = translation('Französisches Parlament', 'Gesetz vom 23. Februar 2005, Art. 4 Abs. 2', 2005, 'Loi n° 2005-158, Wortlaut nach Conseil constitutionnel, Entscheidung 2006-203 L')

const IDENTITAET = topic('identitaet', 'Kollektive Identität', [
  [
    'erklaerung-text',
    'Die Erklärung von 1789 gehört zu den Grundtexten, auf die sich Frankreich bis heute beruft. Sie ist Teil der Verfassungsordnung der Fünften Republik.',
    source({
      mode: 'text',
      question: 'Frankreich, Erklärung von 1789: Welche Stellen sprechen über Rechte der Einzelnen, welche über den Zweck des Staates, welche über die Nation?',
      source: ERKLAERUNG,
      categories: ['Rechte der Einzelnen', 'Zweck des Staates', 'Nation'],
      segments: [
        { text: 'Die Menschen werden frei und gleich an Rechten geboren und bleiben es.', category: 'Rechte der Einzelnen' },
        { text: 'Gesellschaftliche Unterschiede dürfen nur im gemeinen Nutzen begründet sein.', category: 'Rechte der Einzelnen' },
        { text: 'Das Ziel jeder politischen Vereinigung ist die Erhaltung der natürlichen und unveräußerlichen Menschenrechte.', category: 'Zweck des Staates' },
        { text: 'Diese Rechte sind Freiheit, Eigentum, Sicherheit und Widerstand gegen Unterdrückung.', category: 'Zweck des Staates' },
        { text: 'Der Ursprung jeder Souveränität ruht ihrem Wesen nach in der Nation.', category: 'Nation' },
      ],
      solution: 'Freiheit und Gleichheit; Schutz der Menschenrechte als Staatszweck; Nation als Ursprung',
      explanation: 'Der Text verknüpft allgemeine Menschenrechte mit der Nation als Trägerin der Herrschaft. Daraus entsteht ein politisches Verständnis von Nation.',
    }),
    'erklaerung',
  ],
  [
    'ideal-wirklichkeit',
    'Nationale Selbstbilder betonen Ideale. Die Forschung prüft sie an der Geschichte, zu der auch Widersprüche gehören.',
    cause('Frankreich: Welcher Befund stellt welches nationale Selbstbild in Frage?', [
      ['1802 wurde die Sklaverei in Kolonien wieder zugelassen', 'Frankreich als verlässliche Heimat allgemeiner Freiheit'],
      ['Frauen erhielten das Wahlrecht erst 1944', 'Die Republik als Herrschaft aller Erwachsenen von Beginn an'],
      ['Das Vichy-Regime arbeitete mit der deutschen Besatzung zusammen', 'Die Nation als geschlossener Widerstand'],
      ['Im Algerienkrieg folterten französische Einheiten', 'Die Kolonialherrschaft als zivilisierende Mission'],
    ], 'Solche Befunde heben Ideale nicht auf, sie zeigen ihren Abstand zur Wirklichkeit. Ein reflektiertes Selbstbild hält beides aus.'),
    'taubira',
  ],
  [
    'jeanne-1920',
    'Im Jahr 1920 sprach die katholische Kirche Jeanne d’Arc heilig. Im selben Jahr beschloss das französische Parlament ein nationales Fest zu ihren Ehren.',
    mc('Das Gesetz von 1920 nennt das Jeanne-d’Arc-Fest ein „Fest des Patriotismus“. Welches Bedürfnis erklärt das nach dem Ersten Weltkrieg am besten?', 'Eine Figur zu ehren, die Katholiken und Republikaner gemeinsam tragen konnten', ['Dem 14. Juli ein kirchlich geprägtes Gegenfest zur Republik entgegenzustellen', 'Die Heiligsprechung für eine Rücknahme der Trennung von Kirche und Staat zu nutzen', 'Den Anspruch auf Gebiete links des Rheins historisch zu begründen'], 'Nach dem Krieg suchte die Republik verbindende Symbole. Der 14. Juli blieb daneben Nationalfeiertag, die Trennung von Kirche und Staat blieb bestehen.'),
    'jeanne',
  ],
  [
    'juli',
    'Seit 1880 ist der 14. Juli französischer Nationalfeiertag. Das Gesetz dazu besteht aus einem einzigen Satz und nennt kein Ereignis.',
    mc('Frankreich 1880: Warum konnten sich viele Lager hinter dem 14. Juli als Nationalfeiertag sammeln?', 'Er ließ an den Bastillesturm 1789 und das Föderationsfest 1790 denken', ['Er erinnerte an die Ausrufung der Ersten Republik nach dem Sturz des Königs', 'Er erinnerte an die Erklärung der Menschenrechte durch die Nationalversammlung', 'Er erinnerte an die Julirevolution, die 1830 die Bourbonen stürzte'], '1789 stand für Umsturz, 1790 für das gemeinsame Fest der Einheit. Die offene Formulierung ließ beide Deutungen zu.'),
    'vierzehnterjuli',
  ],
  [
    'nationbegriffe',
    'In der Forschung werden zwei Idealtypen der Nation unterschieden. In der Wirklichkeit mischen sich beide häufig.',
    classify('Nationsverständnis: Passt die Aussage eher zur Staatsnation oder zur Kulturnation?', ['Staatsnation', 'Kulturnation'], [
      ['Zugehörig ist, wer die politische Ordnung mitträgt', 0],
      ['Gemeinsame Sprache verbindet schon vor jedem Staat', 1],
      ['Die Bürger bilden durch gleiche Rechte die Nation', 0],
      ['Dichtung und Überlieferung stiften das Band der Deutschen', 1],
    ], 'Die Staatsnation beruht auf politischer Zugehörigkeit, die Kulturnation auf Sprache und Überlieferung.'),
    'nationbegriff',
  ],
  [
    'jeanne-lager',
    'Jeanne d’Arc wurde in Frankreich von sehr verschiedenen Richtungen beansprucht. Jede betonte andere Züge.',
    classify('Jeanne d’Arc im 19. und 20. Jahrhundert: Aus welchem Lager stammt die Deutung am ehesten?', ['katholisch', 'republikanisch', 'nationalistisch'], [
      ['Ihre Sendung beweist, dass Gott Frankreich und seiner Kirche beisteht', 0],
      ['Die Tochter des Volkes wurde vom König fallen gelassen und von Geistlichen verurteilt', 1],
      ['Sie mahnt, das Land von allem Fremden zu reinigen', 2],
    ], 'Dieselbe Figur trägt gegensätzliche Botschaften. Was an ihr betont wird, sagt viel über die, die sich auf sie berufen.'),
    'figuren',
  ],
  [
    'bastille-bedeutung',
    'Beim Sturm auf die Bastille am 14. Juli 1789 saßen dort nur sieben Gefangene. Trotzdem wurde das Datum zum Sinnbild.',
    mc('Beim Sturm auf die Bastille 1789 kamen nur sieben Gefangene frei. Warum behält das Ereignis dennoch Gewicht?', 'Es zeigte sichtbar, dass die königliche Gewalt angreifbar war', ['Die sieben Befreiten waren die führenden Köpfe der Opposition', 'Die Zahl der Befreiten war in Wahrheit weit höher, als die Akten ausweisen', 'Erst die Dritte Republik gab dem Ereignis eine Bedeutung, die 1789 niemand sah'], 'Die Wirkung lag im politischen Signal. Das spätere Bild von befreiten Massen ist eine Ausschmückung, die der Symbolwert gar nicht braucht.'),
    'bastille',
  ],
  [
    'napoleon',
    'Napoleon Bonaparte ist in Frankreich bis heute umstritten. Sein Wirken lässt sich nicht auf eine Seite bringen.',
    classify('Napoleons Herrschaft: Was spricht für das Bild des Modernisierers, was dagegen?', ['dafür', 'dagegen'], [
      ['Code civil mit Rechtsgleichheit der Männer vor dem Gesetz', 0],
      ['Schutz des Eigentums durch ein einheitliches Gesetzbuch', 0],
      ['Gesetz von 1802, das die Sklaverei in Kolonien wieder zuließ', 1],
      ['Zensur der Presse und Herrschaft ohne freie Opposition', 1],
    ], 'Der Code civil von 1804 sicherte Errungenschaften der Revolution, zugleich benachteiligte er Ehefrauen. Zur Bilanz gehören auch Krieg, Zensur und die Wiederzulassung der Sklaverei.'),
    'napoleon',
  ],
  [
    'mittel',
    'Unter der Dritten Republik wurde eine gemeinsame nationale Erzählung gezielt vermittelt. Dafür gab es unterschiedliche Wege.',
    cause('Dritte Republik in Frankreich: Welche Wirkung sollte welches Mittel haben?', [
      ['Allgemeine Schulpflicht mit Nationalgeschichte', 'Alle Kinder lernen dieselbe Erzählung'],
      ['Nationalfeiertag', 'Ein gemeinsames Erlebnis kehrt jedes Jahr wieder'],
      ['Denkmäler und Straßennamen', 'Die Erzählung wird im Alltag sichtbar'],
      ['Nationalhymne', 'Zugehörigkeit wird gesungen und empfunden'],
    ], 'Identität entsteht durch Wiederholung in Schule, Festen und Stadtraum. Sie ist damit gemacht, aber nicht beliebig.'),
    'mittel',
  ],
  [
    'daten',
    'Französische Geschichtsbilder greifen weit zurück. Sie verbinden Ereignisse aus sehr verschiedenen Epochen.',
    timeline({
      mode: 'place',
      question: 'Bezugspunkte französischer Identität: Setze sie auf die Zeitleiste.',
      axis: { min: 700, max: 1900, step: 1, tickStep: 200 },
      events: [
        { label: 'Kaiserkrönung Karls des Großen', year: 800, tolerance: 60 },
        { label: 'Jeanne d’Arc vor Orléans', year: 1429, tolerance: 60 },
        { label: 'Sturm auf die Bastille', year: 1789, tolerance: 40 },
      ],
      solution: '800, 1429, 1789',
      explanation: 'Zwischen Karl und den Bildern der Revolution liegen fast tausend Jahre. Nationale Erzählungen ordnen Ungleichzeitiges zu einer Linie.',
    }),
    'daten',
  ],
  [
    'identitaet-aussagen',
    'Der Begriff der historischen Identität beschreibt, wie Menschen sich über Vergangenes verorten. Er ist in der Forschung vielfach untersucht.',
    multi('Welche Aussagen über historische Identität sind haltbar?', ['Sie wird erzählt und kann sich wandeln', 'Gruppen deuten dieselbe Figur verschieden', 'Sie wählt aus, was erinnert wird'], ['Sie ergibt sich zwingend aus den überlieferten Tatsachen', 'Ergebnisse kritischer Forschung lassen sie unberührt'], 'Identität ist ein Ergebnis von Auswahl und Deutung. Tatsachen allein legen sie nicht fest, und Forschung kann sie verändern.'),
    'wandel',
  ],
  [
    'karl',
    'Karl der Große wird im 19. und 20. Jahrhundert unterschiedlich beansprucht. Er lebte um 800.',
    mc('Warum eignet sich Karl der Große schlecht als rein französische oder rein deutsche Gründerfigur?', 'Sein Reich ging den späteren Nationen voraus und umfasste beide Gebiete', ['Er herrschte vor allem von Italien aus, wo er auch zum Kaiser gekrönt wurde', 'Sein Reich blieb bis ins Hochmittelalter ungeteilt und kannte keine Nachfolgestaaten', 'Seine Herrschaft stützte sich allein auf Gebiete östlich des Rheins'], 'Aus seinem Reich gingen im Lauf langer Zeit mehrere politische Räume hervor. Die nationale Zuordnung ist eine spätere Deutung.'),
    'karl',
  ],
  [
    'gesetze-vergleich',
    'Parlamente in Frankreich haben mehrfach Aussagen über Geschichte in Gesetze geschrieben. Darüber wurde unter Historikern heftig gestritten.',
    source({
      mode: 'text',
      question: 'Frankreich 2001 und 2005: Welche Sätze erkennen ein Verbrechen an, welche schreiben der Schule eine positive Bewertung oder Würdigung vor?',
      source: TAUBIRA,
      categories: ['Verbrechen', 'positive Vorgabe'],
      segments: [
        { text: 'Die Französische Republik erkennt an, dass der transatlantische Sklavenhandel […] und die Sklaverei […] ein Verbrechen gegen die Menschlichkeit darstellen.', category: 'Verbrechen' },
        { text: 'Die Schulprogramme und die Forschungsprogramme […] werden dem Sklavenhandel und der Sklaverei den bedeutenden Platz einräumen, den sie verdienen.' },
      ],
      second: {
        source: GESETZ_2005,
        segments: [
          { text: 'Die Schulprogramme erkennen insbesondere die positive Rolle der französischen Präsenz in Übersee an, namentlich in Nordafrika, […]', category: 'positive Vorgabe' },
          { text: '[…] und räumen der Geschichte der aus diesen Gebieten stammenden Soldaten der französischen Armee und den Opfern, die sie gebracht haben, den herausragenden Platz ein, auf den sie Anspruch haben.', category: 'positive Vorgabe' },
        ],
      },
      solution: '2001 benennt ein Verbrechen; 2005 schreibt Anerkennung einer positiven Rolle und Würdigung vor',
      explanation: 'Beide Gesetze greifen in den Unterricht ein. 2005 wurde die Bewertung der Kolonialzeit scharf kritisiert; der Absatz wurde 2006 nach einer Entscheidung des Verfassungsrats aufgehoben.',
    }),
    'gesetz2005',
  ],
  [
    'erinnerungsgesetze',
    'Gesetze zur Deutung der Vergangenheit heißen in Frankreich „Erinnerungsgesetze“. Befürworter und Kritiker führen unterschiedliche Gründe an.',
    classify('Debatte um Erinnerungsgesetze: Spricht das Argument dafür oder dagegen?', ['dafür', 'dagegen'], [
      ['Der Staat erkennt erlittenes Leid öffentlich an', 0],
      ['Nachkommen der Betroffenen sehen ihre Erfahrung geachtet', 0],
      ['Parlamente sollen Forschung keine Ergebnisse vorschreiben', 1],
      ['Unterricht droht vom Wechsel der Mehrheiten abzuhängen', 1],
    ], 'Zwischen öffentlicher Anerkennung und der Freiheit von Forschung und Lehre besteht eine echte Spannung.'),
    'erinnerungsgesetze',
  ],
  [
    'geschichtspolitik-mittel',
    'Regierungen und Parteien greifen für ihre Selbstdarstellung auf weit zurückliegende Gestalten und Zeichen zurück. Solche Rückgriffe lassen sich auf ihren Zweck hin befragen.',
    cause('Frankreich: Welche Absicht zeigt der Rückgriff jeweils?', [
      ['Napoleon stellt seine Kaiserwürde in die Nachfolge Karls des Großen', 'Neue Herrschaft durch ein altes Reich rechtfertigen'],
      ['Schulbücher der Dritten Republik feiern Vercingetorix gegen Caesar', 'Die Nation weit vor die Monarchie zurückverlängern'],
      ['Die Büste der Marianne tritt in Rathäusern an die Stelle von Herrscherbildern', 'Die Herrschaft des Volkes statt einer Person sichtbar machen'],
    ], 'Der Rückgriff wählt aus, was zur eigenen Gegenwart passt. Das sagt mehr über die Deutenden als über die Gestalten.'),
    'gesetzesuebersicht',
  ],
])

// ---------------------------------------------------------------------------
// E2.4  Instrumentalisierung von Geschichte: Deutungen der Französischen Revolution
// ---------------------------------------------------------------------------
const BURKE = translation('Edmund Burke', 'Betrachtungen über die Französische Revolution (Auszüge über Marie-Antoinette)', 1790, 'Reflections on the Revolution in France')
const MIGNET = translation('François-Auguste Mignet', 'Geschichte der Französischen Revolution, Einleitung (Auszüge)', 1824, 'Histoire de la Révolution française, Introduction')
const JAURES = translation('Jean Jaurès', 'Sozialistische Geschichte, Einleitung (Auszüge)', 1901, 'Histoire socialiste, Introduction')

const INSTRUMENT = topic('instrumentalisierung', 'Geschichtspolitik', [
  [
    'strategien',
    'Darstellungen der Französischen Revolution lenken ihr Publikum auf verschiedene Weise. Das lässt sich am Aufbau erkennen.',
    cause('Deutungen der Französischen Revolution: Welche Wirkung hat der jeweilige Kunstgriff?', [
      ['Burke rückt die bedrohte Königin in den Mittelpunkt', 'Mitgefühl soll das politische Urteil lenken'],
      ['Mignet erklärt die Gewalt aus dem Widerstand der Gegner', 'Die Verantwortung für Exzesse wird teilweise verlagert'],
      ['Jaurès liest 1789 als Vorstufe einer künftigen Ordnung', 'Die Vergangenheit erhält ein Ziel, das noch aussteht'],
    ], 'Personalisierung, Ursachenzuschreibung und Zielgerichtetheit sind Mittel jeder Geschichtserzählung. Wer sie erkennt, kann das Urteil prüfen.'),
    'burke',
  ],
  [
    'burke-quellenwert',
    'Edmund Burkes „Betrachtungen über die Französische Revolution“ erschienen 1790. Eine Quelle taugt nicht für jede Frage gleich gut.',
    classify('Burkes „Betrachtungen“ erschienen 1790. Wofür taugt die Schrift als Beleg, wofür nicht?', ['taugt', 'taugt nicht'], [
      ['Befürchtungen britischer Konservativer im Jahr 1790', 0],
      ['Argumente, mit denen in Großbritannien gegen die Revolution gestritten wurde', 0],
      ['Ablauf der Schreckensherrschaft von 1793/94', 1],
      ['Beweggründe der Pariser Volksbewegung aus deren eigener Sicht', 1],
    ], 'Burke schrieb vor der Schreckensherrschaft und von außen. Für seine eigene Position ist er eine erstklassige Quelle, für spätere Ereignisse nicht.'),
    'mignet',
  ],
  [
    'jaures-quelle',
    'Der Sozialist Jean Jaurès gab um 1900 eine vielbändige Geschichte heraus. Sie richtete sich ausdrücklich an Arbeiter und Bauern.',
    source({
      mode: 'text',
      question: 'Jaurès, um 1901: Welche Stellen nennen, was die Revolution für den Sozialismus vorbereitete, und welche ihre Grenze?',
      source: JAURES,
      categories: ['Vorbereitung', 'Grenze'],
      segments: [
        { text: 'Wir betrachten die Französische Revolution als eine gewaltige Tatsache von bewundernswerter Fruchtbarkeit; […]' },
        { text: 'Die Französische Revolution hat indirekt die Heraufkunft des Proletariats vorbereitet.', category: 'Vorbereitung' },
        { text: 'Sie hat die beiden wesentlichen Voraussetzungen des Sozialismus geschaffen, die Demokratie und den Kapitalismus.', category: 'Vorbereitung' },
        { text: 'Aber sie war in ihrem Kern die politische Heraufkunft der Klasse der Bürger.', category: 'Grenze' },
      ],
      solution: 'Demokratie und Kapitalismus als Voraussetzungen; Herrschaft des Bürgertums als Grenze',
      explanation: 'Jaurès würdigt die Revolution und zeigt zugleich, dass aus seiner Sicht ihr Werk unvollendet blieb. Die Geschichte erhält ein Ziel in der Zukunft.',
    }),
    'jaures',
  ],
  [
    'burke-mignet',
    'Zwischen Burkes Schrift und Mignets Darstellung liegen über drei Jahrzehnte. Beide beurteilen denselben Umbruch.',
    source({
      mode: 'text',
      question: 'Burke (1790) und Mignet (1824): Welche Stellen sehen in der Revolution einen Verlust, welche einen Gewinn?',
      source: BURKE,
      categories: ['Verlust', 'Gewinn'],
      segments: [
        { text: 'Das der Sophisten, der Ökonomen und Rechner ist ihm gefolgt, und der Ruhm Europas ist für immer erloschen.', category: 'Verlust' },
        { text: 'Die ungekaufte Anmut des Lebens, die wohlfeile Verteidigung der Völker […] ist dahin!', category: 'Verlust' },
      ],
      second: {
        source: MIGNET,
        segments: [
          { text: 'Sie hat die Willkür durch das Gesetz ersetzt, das Vorrecht durch die Gleichheit; […]', category: 'Gewinn' },
          { text: '[…] und sie hat alles auf einen einzigen Stand, ein einziges Recht, ein einziges Volk zurückgeführt.', category: 'Gewinn' },
        ],
      },
      solution: 'Burke beklagt verlorene Ordnung und Würde, Mignet rühmt Rechtsgleichheit und Einheit',
      explanation: 'Dieselben Vorgänge erscheinen je nach Maßstab als Zerstörung oder als Befreiung. Der Maßstab hängt mit den Zielen des Autors in seiner Zeit zusammen.',
    }),
    'vergleich',
  ],
  [
    'lager',
    'Im 19. Jahrhundert beriefen sich sehr verschiedene politische Richtungen auf 1789. Jede setzte dabei eigene Schwerpunkte.',
    classify('Deutung der Französischen Revolution: Konservativ, liberal oder sozialistisch?', ['konservativ', 'liberal', 'sozialistisch'], [
      ['Sie zerriss die gewachsene Ordnung und öffnete der Willkür das Tor', 0],
      ['Sie brachte Rechtsgleichheit und Verfassung, ihre Gewalt war Verirrung', 1],
      ['Sie half dem Bürgertum, die soziale Befreiung steht noch aus', 2],
      ['Freiheit von Gewerbe und Eigentum ist ihr bleibendes Verdienst', 1],
    ], 'Konservative betonen den Bruch, Liberale Recht und Verfassung, Sozialisten den unvollendeten sozialen Gehalt.'),
    'lager',
  ],
  [
    'autoren',
    'Vier Autoren stehen für vier Zugriffe auf die Revolution. Sie schrieben in sehr verschiedenen Lagen.',
    match('Autoren zur Französischen Revolution: Ordne jedem seine Position zu.', [
      ['Edmund Burke', 'warnt 1790 vor dem Bruch mit dem Überlieferten'],
      ['François Mignet', 'verteidigt liberal die Errungenschaften von 1789'],
      ['Jean Jaurès', 'liest sie mit Marx und Michelet aus sozialistischer Sicht'],
      ['François Furet', 'wendet sich 1978 gegen die marxistische Deutung'],
    ], 'betont 1856 die Kontinuität mit der alten Monarchie', 'Alle vier deuten dieselben Ereignisse, ihre Fragen stammen aber aus ihrer eigenen Gegenwart.'),
    'autoren',
  ],
  [
    'clemenceau',
    '1891 wurde in Paris ein Theaterstück verboten, das die Schreckensherrschaft angriff. In der Kammer erklärte Clemenceau, die Revolution sei „ein Block“.',
    mc('Clemenceau, 1891: „Die Französische Revolution ist ein Block.“ Was wollte er damit politisch sagen?', 'Man könne ihr Erbe nicht annehmen und zugleich Teile davon abtrennen', ['Die Gewalt von 1793 sei das eigentliche Verdienst der Revolution und zu feiern', 'Die Republik müsse sich von 1793 lossagen, um das Erbe von 1789 zu retten', 'Die Revolution sei abgeschlossen und tauge nicht mehr für den Parteienstreit'], 'Clemenceau wehrte sich dagegen, 1789 zu feiern und zugleich die Republik wegen des Terrors anzugreifen. Die These ist bis heute strittig.'),
    'bloc',
  ],
  [
    'kontext',
    'Deutungen entstehen nicht im luftleeren Raum. Sie antworten auf Fragen und Konflikte ihrer eigenen Zeit.',
    cause('Deutungen der Revolution: Welche damalige Lage erklärt, warum so geschrieben wurde?', [
      ['Burke, England 1790', 'Sorge, der Umsturz könne nach Großbritannien übergreifen'],
      ['Mignet, Frankreich 1824', 'Verteidigung der Errungenschaften von 1789 unter den zurückgekehrten Bourbonen'],
      ['Clemenceau, 1891', 'Behauptung der Republik gegen ihre Gegner'],
      ['Jaurès, um 1901', 'Aufstieg der Arbeiterbewegung und ihrer Parteien'],
    ], 'Wer die Lage des Autors kennt, erkennt, wozu die Vergangenheit dienen sollte.'),
    'kontext',
  ],
  [
    'daten',
    'Die Deutungen der Revolution folgen über fast zwei Jahrhunderte aufeinander. Jede neue Deutung kennt die früheren.',
    timeline({
      mode: 'place',
      question: 'Deutungen der Französischen Revolution: Setze die Werke auf die Zeitleiste.',
      axis: { min: 1770, max: 2000, step: 1, tickStep: 50 },
      events: [
        { label: 'Burkes Kritik', year: 1790, tolerance: 12 },
        { label: 'Mignets liberale Geschichte', year: 1824, tolerance: 12 },
        { label: 'Jaurès: Sozialistische Geschichte', year: 1901, tolerance: 12 },
        { label: 'Furet: Revolution neu denken', year: 1978, tolerance: 12 },
      ],
      solution: '1790, 1824, um 1901, 1978',
      explanation: 'Die erste Kritik entstand während der Revolution selbst, die späteren Deutungen mit wachsendem Abstand.',
    }),
    'daten',
  ],
  [
    'furet',
    'François Furet brach als früherer Kommunist mit der in Frankreich lange vorherrschenden Lesart. Sein wichtigster Gegenspieler war Albert Soboul.',
    mc('Was warf François Furet (1978) der marxistisch geprägten Revolutionsforschung vor?', 'Sie erkläre die Revolution zu sehr aus Klassenkämpfen und übernehme deren Selbstbild', ['Sie überschätze die politischen Ideen und vernachlässige darüber die soziale Lage der Menschen', 'Sie beschreibe die Volksbewegung als bloßes Werkzeug adliger Eliten', 'Sie trenne die Revolution zu scharf von der Herrschaft Napoleons ab'], 'Furet betonte politische Ideen und Sprache. Ob er damit den Marxismus oder eine bestimmte jakobinische Lesart widerlegte, ist umstritten.'),
    'furet',
  ],
  [
    'furet-soboul',
    'Der Streit zwischen Soboul und Furet prägte die Forschung. Beide untersuchten dieselbe Revolution mit anderen Leitfragen.',
    classify('Forschungsstreit: Passt die These eher zur marxistisch geprägten Sicht (Soboul) oder zu Furet?', ['eher Soboul', 'eher Furet'], [
      ['Soziale Klassen und ihre Interessen treiben den Verlauf', 0],
      ['Politische Ideen und Sprache entwickeln eine eigene Dynamik', 1],
      ['Die Volksbewegung ist ein zentraler Antrieb der Revolution', 0],
      ['Die Wurzeln des Terrors liegen schon in der Logik von 1789', 1],
    ], 'Die Positionen unterscheiden sich darin, ob Gesellschaft oder politische Kultur den Verlauf erklärt.'),
    'furet',
  ],
  [
    'merkmale',
    'Geschichte wird instrumentalisiert, wenn sie vor allem einem gegenwärtigen Zweck dient. Das lässt sich an Merkmalen prüfen.',
    multi('Woran erkennst du, dass eine Darstellung die Geschichte für heutige Ziele einspannt?', ['Sie verschweigt Befunde, die nicht zum Ziel passen', 'Sie setzt damals und heute ohne Prüfung gleich', 'Sie leitet aus der Vergangenheit eine zwingende Forderung ab'], ['Sie vertritt offen einen politischen Standpunkt', 'Sie vergleicht ein damaliges mit einem heutigen Problem'], 'Ein offener Standpunkt oder ein begründeter Vergleich sind noch kein Missbrauch. Warnzeichen sind Verschweigen, ungeprüftes Gleichsetzen und zwingende Lehren.'),
    'merkmale',
  ],
  [
    'standpunkt',
    'Jean Jaurès kündigte um 1900 an, die Revolution aus sozialistischer Sicht für Arbeiter und Bauern zu erzählen. Sein Werk erschien als vielbändige Reihe.',
    mc('Jaurès erklärt offen, die Revolution aus sozialistischer Sicht zu erzählen. Was folgt daraus für die Arbeit mit seinem Werk?', 'Es bleibt nutzbar, wenn man Fragestellung und Belege prüft', ['Es scheidet als Darstellung aus und taugt allein als Parteizeugnis', 'Es ist schon deshalb verlässlicher als Werke ohne erklärten Standpunkt', 'Seine Angaben zu Tatsachen gelten allein aus sozialistischer Sicht'], 'Jede Darstellung hat einen Standort. Ein offengelegter Standort erleichtert die Prüfung, ersetzt sie aber nicht.'),
    'jaures',
  ],
  [
    'jakobinervergleich',
    'In politischen Reden werden heutige Gruppen gelegentlich mit den Jakobinern der Französischen Revolution verglichen. Die Jakobiner prägten die radikale Phase um 1793.',
    classify('Eine Rede von heute vergleicht eine Protestbewegung mit den Jakobinern. Was macht den Vergleich tragfähiger, was fragwürdiger?', ['tragfähiger', 'fragwürdiger'], [
      ['Unterschiede zwischen beiden Lagen werden ausdrücklich benannt', 0],
      ['Verglichen werden bestimmte Forderungen und Mittel an Belegen', 0],
      ['Aus einem gleichen Schlagwort wird dieselbe Gefahr gefolgert', 1],
      ['Der Verlauf von 1793 wird als Schicksal der heutigen Bewegung ausgegeben', 1],
    ], 'Ein Vergleich fragt nach Gemeinsamkeiten und Unterschieden. Zur Indienstnahme wird er, wenn das Ergebnis vor der Prüfung feststeht.'),
    'abgrenzung',
  ],
  [
    'mehrdeutig',
    'Konservative, Liberale und Sozialisten kamen bei derselben Revolution zu gegensätzlichen Urteilen. Alle stützten sich auf tatsächliche Vorgänge.',
    mc('Warum lässt sich dasselbe Ereignis so unterschiedlich deuten?', 'Weil Fragen und Werte bestimmen, was Deutende auswählen und gewichten', ['Weil die Quellen je nach politischem Lager einen anderen Ablauf überliefern', 'Weil Deutungen allein die späteren Folgen betreffen, nicht die Vorgänge selbst', 'Weil jeweils eine Seite Quellen fälscht und die andere sie richtig liest'], 'Deutungen wählen aus und gewichten. Trotzdem lassen sie sich an Belegen messen und sind nicht beliebig.'),
    'mehrdeutig',
  ],
])

// ---------------------------------------------------------------------------
// A4.1  Feindbilder: Deutsche und Polen von Grunwald bis 1945
// ---------------------------------------------------------------------------
const ROTA = translation('Maria Konopnicka', 'Rota („Der Schwur“, Auszüge)', 1908, 'Gedicht, vertont von Feliks Nowowiejski, gesungen in Krakau 1910')
const VEREINSGESETZ = original('Deutsches Reich', 'Vereinsgesetz, §§ 12 und 19 (Auszüge)', 1908, 'Reichsgesetzblatt 1908, Nr. 3449')
const ENTEIGNUNG = original('Königreich Preußen', 'Enteignungsnovelle zum Ansiedlungsgesetz, § 13 (Auszug)', 1908, 'Gesetz vom 20. März 1908, zitiert nach Wissenschaftliche Dienste des Bundestags, WD 1 - 3000 - 040/18')

const FEINDBILDER = topic('feindbilder', 'Deutsch-polnische Beziehungen', [
  [
    'rota-quelle',
    'Konopnickas Gedicht entstand, als Polen auf drei Staaten aufgeteilt war und Preußen die polnische Sprache zurückdrängte. 1910 wurde es bei der Enthüllung eines Schlachtendenkmals in Krakau gesungen.',
    source({
      mode: 'text',
      question: 'Rota, 1908: Welche Stellen behaupten das Eigene, welche zeichnen ein Bild des Gegners?',
      source: ROTA,
      categories: ['Eigenes', 'Gegnerbild'],
      segments: [
        { text: 'Wir werden das Land nicht verlassen, dem unser Stamm entspross,', category: 'Eigenes' },
        { text: 'wir lassen die Sprache nicht begraben!', category: 'Eigenes' },
        { text: 'Polnische Nation sind wir, polnisches Volk, […]' },
        { text: '[…] bis der Sturm der Kreuzritter in Staub und Asche zerfällt.', category: 'Gegnerbild' },
        { text: 'Kein Deutscher soll uns ins Gesicht spucken, noch unsere Kinder germanisieren!', category: 'Gegnerbild' },
        { text: '– So helfe uns Gott!' },
      ],
      solution: 'Land und Sprache als Eigenes; Kreuzritter und germanisierende Deutsche als Gegner',
      explanation: 'Das Lied verbindet Selbstbehauptung mit einem Feindbild. Die Kreuzritter des Mittelalters stehen für den Gegner der eigenen Gegenwart.',
    }),
    'rota',
  ],
  [
    'orden-rueckgriff',
    'Konopnickas „Rota“ von 1908 wendet sich gegen die Germanisierung. Darin ist auch von den Kreuzrittern die Rede, gegen die Polen und Litauer im Mittelalter gekämpft hatten.',
    mc('Das polnische Lied „Rota“ (1908) gegen die Germanisierung beschwört den „Sturm der Kreuzritter“. Was leistet dieser Rückgriff auf das Mittelalter?', 'Er lässt den heutigen Druck als Teil eines langen Abwehrkampfes erscheinen', ['Er erinnert daran, dass der Deutsche Orden 1908 noch Teile Preußens verwaltete', 'Er antwortet darauf, dass Preußen seine Sprachgesetze mit Ordensrecht begründete', 'Er soll den Anspruch auf eine Rückkehr zu den Grenzen des Ordensstaates stützen'], 'Ein alter Sieg über den Orden macht Mut und ordnet die Gegenwart in eine Geschichte ein. Die Gleichsetzung von Orden und Deutschen ist selbst eine Deutung.'),
    'rota',
  ],
  [
    'verein-quelle',
    'In Preußens östlichen Provinzen lebten viele Menschen mit polnischer Muttersprache. 1908 regelte ein Reichsgesetz Vereine und Versammlungen neu.',
    source({
      mode: 'text',
      question: 'Vereinsgesetz, 1908: Welche Stellen setzen die Sprachregel, welche lassen Ausnahmen zu, welche drohen Strafe an?',
      source: VEREINSGESETZ,
      categories: ['Regel', 'Ausnahme', 'Strafe'],
      segments: [
        { text: 'Die Verhandlungen in öffentlichen Versammlungen sind in deutscher Sprache zu führen.', category: 'Regel' },
        { text: 'Diese Vorschrift findet auf internationale Kongresse sowie auf Versammlungen der Wahlberechtigten zum Betriebe der Wahlen für den Reichstag […] keine Anwendung.', category: 'Ausnahme' },
        { text: 'Jedoch ist in Landesteilen, in denen […] alteingesessene Bevölkerungsteile nichtdeutscher Muttersprache […] sechzig vom Hundert der Gesamtbevölkerung übersteigen, während der ersten zwanzig Jahre nach dem Inkrafttreten dieses Gesetzes der Mitgebrauch der nichtdeutschen Sprache gestattet, […]', category: 'Ausnahme' },
        { text: 'Mit Geldstrafe bis zu dreihundert Mark […] wird bestraft: […] wer entgegen den Vorschriften des § 12 dieses Gesetzes eine öffentliche Versammlung veranstaltet, leitet oder in ihr als Redner auftritt.', category: 'Strafe' },
      ],
      solution: 'Deutsch als Regel; befristete Ausnahmen; Geldstrafe bei Verstoß',
      explanation: 'Eine befristete Ausnahme galt nur, wo mehr als 60 Prozent eine andere Muttersprache hatten, und setzte eine Anzeige bei der Polizei voraus. 1917 wurde der Sprachenparagraph aufgehoben.',
    }),
    'vereinsgesetz',
  ],
  [
    'enteignung',
    'Der preußische Staat kaufte seit 1886 Land, um deutsche Bauern anzusiedeln. 1908 erhielt er ein schärferes Mittel.',
    source({
      mode: 'evidence',
      question: 'Preußisches Gesetz, 1908: These: „Die Enteignung wird ausdrücklich mit nationalen Zielen begründet.“ Welche Stelle belegt das?',
      source: ENTEIGNUNG,
      statement: 'Der Zweck der Enteignung ist an die Stärkung der deutschen Bevölkerungsgruppe gebunden.',
      segments: [
        { text: 'Dem Staate wird das Recht verliehen, […]' },
        { text: '[…] in den Bezirken, in denen die Sicherung des gefährdeten Deutschtums nicht anders als durch Stärkung und Abrundung deutscher Niederlassungen mittels Ansiedlungen möglich erscheint, […]', evidence: true },
        { text: '[…] die hierzu erforderlichen Grundstücke in einer Gesamtfläche von nicht mehr als 70.000 Hektaren nötigenfalls im Wege der Enteignung zu erwerben.' },
      ],
      solution: 'Sicherung des „gefährdeten Deutschtums“ durch Ansiedlungen',
      explanation: 'Nicht Straßen oder Festungen, sondern die nationale Zusammensetzung der Bevölkerung dient als Grund. Das traf vor allem polnische Besitzer.',
    }),
    'enteignung',
  ],
  [
    'reaktionen',
    'Die preußische Polenpolitik traf auf organisierten Widerstand. Polen reagierten mit eigenen Einrichtungen und Protesten.',
    cause('Preußische Polenpolitik: Welche Folge oder Reaktion gehört zu welcher Maßnahme oder Bewegung?', [
      ['Staatlicher Landkauf für deutsche Siedler ab 1886', 'Polnische Kredit- und Parzellierungsgenossenschaften'],
      ['Deutsch als Sprache im Religionsunterricht', 'Schulstreik in Wreschen'],
      ['Gründung des Ostmarkenvereins 1894', 'Organisierte Werbung für verschärfte Germanisierung'],
    ], 'Der Druck stärkte oft den polnischen Zusammenhalt. Die Siedlungspolitik erreichte ihr Ziel nicht.'),
    'reaktion',
  ],
  [
    'teilungsmaechte',
    'Polen-Litauen wurde im 18. Jahrhundert in drei Schritten aufgeteilt. Eine eigene Staatlichkeit gab es danach lange nicht.',
    map({
      mode: 'select',
      map: 'europa-1914',
      question: 'Europa 1914: Markiere die Staaten, die damals die früheren polnischen Teilungsgebiete beherrschten.',
      regions: ['deutschland', 'oesterreich-ungarn', 'russland', 'frankreich', 'italien', 'schweden', 'spanien'],
      targets: ['deutschland', 'oesterreich-ungarn', 'russland'],
      names: true,
      solution: 'Deutschland (Preußen), Österreich-Ungarn und Russland',
      explanation: 'Die Nachfolger der Teilungsmächte Preußen, Österreich und Russland beherrschten die Gebiete bis zum Ersten Weltkrieg.',
    }),
    'teilungen',
  ],
  [
    'daten',
    'Die deutsch-polnische Geschichte hat weit auseinanderliegende Wendepunkte. Erinnerungen verknüpfen sie miteinander.',
    timeline({
      mode: 'place',
      question: 'Deutsche und Polen: Setze die Ereignisse auf die Zeitleiste.',
      axis: { min: 1300, max: 2000, step: 1, tickStep: 100 },
      events: [
        { label: 'Schlacht bei Grunwald (Tannenberg)', year: 1410, tolerance: 40 },
        { label: 'Erste Teilung Polens', year: 1772, tolerance: 10 },
        { label: 'Polen wird wieder unabhängig', year: 1918, tolerance: 10 },
        { label: 'Deutscher Überfall auf Polen', year: 1939, tolerance: 10 },
      ],
      solution: '1410, 1772, 1918, 1939',
      explanation: 'Zwischen Grunwald und den Teilungen liegen mehr als 350 Jahre. Als Kampfbild der Nationen wirkte 1410 vor allem im 19. und 20. Jahrhundert.',
    }),
    'daten',
  ],
  [
    'hambach',
    'Die Vorstellung einer jahrhundertealten „Erbfeindschaft“ zwischen Deutschen und Polen wird von der Forschung bestritten. Das Verhältnis beider änderte sich im Lauf der Zeit mehrfach.',
    mc('Welcher Befund widerspricht der Vorstellung einer jahrhundertealten Feindschaft zwischen Deutschen und Polen am deutlichsten?', 'Beim Hambacher Fest 1832 feierten deutsche Liberale die polnische Freiheitsbewegung', ['Der Deutsche Orden und Polen schlossen nach 1410 erneut Kriege und Frieden', 'Preußen, Österreich und Russland teilten Polen in drei Schritten nacheinander unter sich auf', 'Der neue polnische Staat erhielt 1919 Gebiete, die zu Preußen gehört hatten'], 'Nach dem Novemberaufstand von 1830/31 gab es in Deutschland eine breite Polenbegeisterung. Feindschaft war keine feste Eigenschaft, sondern hing von Lagen und Interessen ab.'),
    'bilder',
  ],
  [
    'grunwald-befund',
    '1410 siegte ein Heer Polens und Litauens bei Grunwald (Tannenberg) über den Deutschen Orden. Spätere Zeiten lasen die Schlacht als Kampf der Nationen.',
    classify('Die Schlacht bei Grunwald (Tannenberg) 1410: Ist die Aussage eine tragfähige Einordnung oder eine spätere nationale Überformung?', ['tragfähig', 'Überformung'], [
      ['Der Gegner war ein geistlicher Ritterorden mit eigenem Staat', 0],
      ['Auf beiden Seiten kämpften Menschen verschiedener Sprachen', 0],
      ['Die polnische Nation besiegte damals die deutsche Nation', 1],
      ['Mit diesem Tag begann eine durchgehende Feindschaft beider Völker', 1],
    ], 'Nationen im Sinne des 19. Jahrhunderts standen sich 1410 nicht gegenüber. Das Kampfbild entstand, als man die Gegenwart in die Vergangenheit zurückverlegte.'),
    'tannenberg',
  ],
  [
    'grunwald-1910',
    '1910 kamen zum 500. Jahrestag einer Schlacht sehr viele Menschen in Krakau zusammen. Die Stadt gehörte damals zu Österreich-Ungarn.',
    mc('Warum war die Grunwaldfeier 1910 für viele Polen politisch brisant?', 'Sie zeigte Zusammengehörigkeit über die Teilungsgrenzen hinweg', ['Sie verlangte von Wien die sofortige Unabhängigkeit Galiziens', 'Sie machte die Erneuerung des Doppelstaats mit Litauen zum Programm', 'Sie richtete sich vor allem gegen die Selbstverwaltung in Galizien'], 'Polen aus allen drei Teilungsgebieten kamen zusammen. Die Erinnerung an einen alten Sieg stützte den Anspruch auf eine gemeinsame Nation.'),
    'grunwald',
  ],
  [
    'geschichtsansprueche',
    'Im deutsch-polnischen Verhältnis wurden historische Namen und Formeln eingesetzt, um Ansprüche der Gegenwart zu begründen. Sie stammen aus verschiedenen Epochen.',
    cause('Deutsche und Polen: Wozu diente der Rückgriff auf die Geschichte jeweils?', [
      ['Den deutschen Sieg von 1914 über Russland „Tannenberg“ nennen', 'Die Niederlage von 1410 soll als gerächt gelten'],
      ['Die 1945 erhaltenen Westgebiete „wiedergewonnen“ nennen', 'Die neue Grenze erscheint als Rückkehr zu altem Besitz'],
      ['Den Osten als „deutschen Kulturboden“ beschreiben', 'Aus angeblicher Leistung werden Herrschaftsansprüche abgeleitet'],
      ['1910 den 500. Jahrestag von Grunwald begehen', 'Ein geteiltes Volk versichert sich seiner Zusammengehörigkeit'],
    ], 'Jede Formel wählt aus der Geschichte aus, was der Gegenwart dient. Die Lage der Bevölkerung, um die es geht, kommt darin kaum vor.'),
    'begriffe',
  ],
  [
    'feindbild',
    'Ein Feindbild ist mehr als Kritik an einer Person oder Regierung. Es folgt einem erkennbaren Muster.',
    multi('Welche Merkmale kennzeichnen ein Feindbild?', ['Es fasst viele Menschen zu einem Typ zusammen', 'Es schreibt ihnen feste Eigenschaften zu', 'Es liest alte Konflikte als Beweis für heute'], ['Es entsteht erst, nachdem ein Krieg begonnen hat', 'Es kommt ohne Bezug auf wirkliche Konflikte aus'], 'Feindbilder verallgemeinern, schreiben fest und nutzen die Vergangenheit als Beweis. Sie wachsen oft lange vor einem Krieg und knüpfen an wirkliche Streitfragen an.'),
    'feindbild',
  ],
  [
    'krieg',
    'Mit dem deutschen Angriff 1939 erreichte die Gewalt eine neue Stufe. Gegen Kriegsende flohen Millionen Deutsche oder wurden vertrieben.',
    classify('1939 bis Kriegsende und danach: Deutsche Besatzungspolitik oder Flucht und Vertreibung Deutscher?', ['Besatzungspolitik', 'Flucht/Vertreibung'], [
      ['Westpolnische Gebiete werden als Reichsgaue angegliedert', 0],
      ['Einsatzgruppen ermorden Angehörige der polnischen Führungsschicht', 0],
      ['Polnische Familien werden aus den angegliederten Gebieten vertrieben', 0],
      ['Trecks verlassen Ostpreußen vor der Roten Armee', 1],
      ['Deutsche werden nach Kriegsende aus den Ostgebieten ausgewiesen', 1],
    ], 'Die deutsche Gewaltherrschaft ging der Vertreibung voraus. Das erklärt Zusammenhänge, macht Leid an Deutschen aber nicht unsichtbar.'),
    'krieg',
  ],
  [
    'vertreibung-urteile',
    'Nach 1945 wurde über Schuld und Leid lange gestritten. Ein Satz kann Zusammenhänge erklären, Unrecht rechtfertigen oder Leid gegeneinander aufrechnen.',
    classify('Aussagen zur Vertreibung der Deutschen 1945 und danach: Erklärt der Satz Zusammenhänge, rechtfertigt er die Vertreibung oder rechnet er Verbrechen auf?', ['erklärt', 'rechtfertigt', 'rechnet auf'], [
      ['Ohne den deutschen Angriff und die Besatzung wäre es nicht dazu gekommen', 0],
      ['Die Siegermächte beschlossen in Potsdam die „Überführung“ Deutscher', 0],
      ['Wer im Osten gelebt hat, hat den Verlust der Heimat verdient', 1],
      ['Die Vertreibung macht die deutschen Verbrechen in Polen wett', 2],
    ], 'Erklären heißt nicht rechtfertigen. Die Vertreibung traf auch Unbeteiligte, und sie mindert die vorangegangenen Verbrechen nicht.'),
    'einordnung',
  ],
  [
    'germanisierung-scheitern',
    'Preußen versuchte seit 1886 mit Landkäufen, Sprachregeln und 1908 mit einem Enteignungsrecht, den deutschen Anteil im Osten zu stärken. Die Folgen entsprachen nicht den Erwartungen der Regierung.',
    mc('Die preußische Germanisierungspolitik erreichte ihr Ziel nicht. Welche Erklärung trägt am besten?', 'Der Druck stärkte polnische Vereine, Genossenschaftsbanken und Zusammenhalt', ['Die Regierung gab die Ansiedlung schon 1890 auf und setzte nur noch auf Schulen', 'Polnische Eigentümer durften seit 1908 gar kein Land mehr erwerben', 'Die angeworbenen Siedler übernahmen meist die polnische Sprache'], 'Die polnische Seite organisierte sich wirtschaftlich und kulturell. Staatlicher Druck machte die nationale Zugehörigkeit für viele erst zur politischen Frage.'),
    'vereinsgesetz',
  ],
])

// ---------------------------------------------------------------------------
// A4.2  Kulturnation wird Staatsnation: Mythen im Kaiserreich
// ---------------------------------------------------------------------------
const RUECKERT = original('Friedrich Rückert', 'Der alte Barbarossa (Auszüge)', 1817, 'Gedicht, um 1817')
const HEINE = original('Heinrich Heine', 'Deutschland. Ein Wintermärchen (Auszüge)', 1844, 'Caput XVI und XVII')
const WACHT = original('Max Schneckenburger', 'Die Wacht am Rhein (Auszüge)', 1840, 'Lied')

const MYTHEN = topic('mythen', 'Politischer Mythos', [
  [
    'sage-offen',
    'Nach der Sage schläft Kaiser Friedrich Barbarossa im Kyffhäuser und wird einst wiederkehren. Im 19. Jahrhundert wurde sie oft aufgegriffen.',
    mc('Die Sage vom schlafenden Kaiser Barbarossa ließ sich im 19. Jahrhundert für verschiedene Ziele nutzen. Welche Eigenschaft ermöglichte das?', 'Sie versprach eine Wiederkehr, ohne zu sagen, welche Ordnung sie bringt', ['Sie überlieferte eine Verfassung des alten Reiches, die man übernehmen konnte', 'Sie war durch Urkunden der Stauferzeit als Bericht gesichert', 'Sie zeigte den Kaiser als gewählten Vertreter des ganzen Volkes'], 'Die Leerstelle füllten die jeweiligen Deutenden: mit Einheitshoffnung, mit Spott oder mit dem Anspruch, das neue Kaiserreich habe die Sage erfüllt.'),
    'barbarossa',
  ],
  [
    'rueckert-heine',
    'Ein Stoff kann sehr verschieden verwendet werden. Fast dreißig Jahre nach Rückert griff Heine die Kaisersage auf.',
    source({
      mode: 'text',
      question: 'Rückert (um 1817) und Heine (1844): Welche Stellen hoffen auf den Kaiser, welche weisen ihn zurück?',
      source: RUECKERT,
      categories: ['Hoffnung', 'Zurückweisung'],
      segments: [
        { text: 'Er hat hinab genommen / Des Reiches Herrlichkeit,' },
        { text: 'Und wird einst wiederkommen / Mit ihr zu seiner Zeit.', category: 'Hoffnung' },
      ],
      second: {
        source: HEINE,
        segments: [
          { text: '„Herr Rothbart – rief ich laut – du bist / Ein altes Fabelwesen,', category: 'Zurückweisung' },
          { text: 'Geh’, leg’ dich schlafen, wir werden uns / Auch ohne dich erlösen.“', category: 'Zurückweisung' },
        ],
      },
      solution: 'Rückert verheißt Wiederkehr; Heine erklärt den Kaiser zum Fabelwesen und setzt auf eigenes Handeln',
      explanation: 'Heines Sprecher weist den Retter zurück und setzt auf die Lebenden. Im folgenden Abschnitt nimmt er das ironisch zurück und bittet den Kaiser um Wiederkehr, was den Spott auf die Gegenwart noch schärft.',
    }),
    'barbarossa',
  ],
  [
    'gegenerinnerung',
    'Die Nationalfeiern und Denkmäler des Kaiserreichs erzählten nicht für alle. Manche Gruppen pflegten eigene Erinnerungen.',
    cause('Kaiserreich: Welche eigene Erinnerung setzte welche Gruppe der amtlichen Erzählung entgegen?', [
      ['Sozialdemokratie', 'Märzgedenken an die Toten der Revolution von 1848'],
      ['Polen in den Teilungsgebieten', 'Feier des Sieges von Grunwald 1910'],
      ['Katholiken im Kulturkampf', 'Verehrung der bedrängten und inhaftierten Bischöfe'],
    ], 'Gegenerinnerungen zeigen, dass der nationale Mythos umstritten war. Er schloss Teile der Bevölkerung aus, die sich eigene Bezugspunkte schufen.'),
    'heine',
  ],
  [
    'wacht',
    'Das Lied entstand 1840, als Frankreich Ansprüche auf das linke Rheinufer anmeldete. 1870/71 wurde es zu einem der bekanntesten Kriegslieder.',
    source({
      mode: 'text',
      question: 'Die Wacht am Rhein, 1840: Welche Stellen rufen zur Abwehr des Gegners, welche beschwören die Treue zum Vaterland?',
      source: WACHT,
      categories: ['Abwehr', 'Treue'],
      segments: [
        { text: 'Es braust ein Ruf wie Donnerhall, / wie Schwertgeklirr und Wogenprall: […]' },
        { text: 'Zum Rhein, zum Rhein, zum deutschen Rhein! / Wer will des Stromes Hüter sein?', category: 'Abwehr' },
        { text: 'Lieb Vaterland, magst ruhig sein, […]', category: 'Treue' },
        { text: 'Fest steht und treu die Wacht, / die Wacht am Rhein!', category: 'Treue' },
        { text: 'Und ob mein Herz im Tode bricht, / wirst du doch drum ein Welscher nicht.', category: 'Abwehr' },
      ],
      solution: 'Abwehr: Hüter des Rheins, kein „Welscher“; Treue: feste Wacht und beruhigtes Vaterland',
      explanation: 'Einheit entsteht im Lied durch den gemeinsamen Gegner. In der Rheinkrise von 1840 diente Frankreich als Gegner, an dem sich Einheit beschwören ließ.',
    }),
    'wacht',
  ],
  [
    'niederwald',
    'Das Niederwalddenkmal wurde 1883 bei Rüdesheim eingeweiht. Es steht über dem Rhein und erinnert an die Reichsgründung nach dem Krieg 1870/71.',
    source({
      mode: 'image',
      question: 'Niederwalddenkmal, 1883: Welche politische Aussage tragen die markierten Teile?',
      source: original('Johannes Schilling (Bildhauer)', 'Niederwalddenkmal, Foto 2018', 2018, 'Kreuzschnabel / Wikimedia Commons'),
      image: {
        src: '/history/ge-os14-niederwalddenkmal.jpg',
        alt: 'Nahansicht des Denkmals: oben eine stehende Frauenfigur, darunter ein Sockel mit Inschrift, ein breites Relief vieler Menschen mit Reiter, links und rechts je eine geflügelte Figur, unten zwei lagernde Gestalten',
        attribution: 'Kreuzschnabel, CC BY-SA 3.0, Wikimedia Commons',
        width: 840,
        height: 982,
      },
      points: [
        { x: 13, y: 71, meaning: 'Allegorie des Krieges, der die Einheit gebracht hat' },
        { x: 85, y: 71, meaning: 'Allegorie des Friedens, den das neue Reich verheißt' },
        { x: 49, y: 76, meaning: 'Fürsten und Heer als Träger der Reichsgründung' },
        { x: 40, y: 7, meaning: 'Anspruch auf eine erneuerte Kaiserwürde' },
      ],
      distractors: ['Das gewählte Parlament als Träger des neuen Reiches'],
      solution: 'Linke Figur: Krieg; rechte Figur: Frieden; Relief: Fürsten und Heer; Krone: Kaiserwürde',
      explanation: 'Unter der Germania mit erhobener Krone zeigt das Relief Wilhelm I. mit Fürsten und Soldaten, darunter Verse der „Wacht am Rhein“. Ein Parlament oder die Bewegung von 1848 kommt nicht vor.',
    }),
    'niederwald',
  ],
  [
    'traeger',
    'Nationaldenkmäler des Kaiserreichs hatten verschiedene Träger. Hinter einigen standen Vereine, Studenten und Spendenaktionen.',
    classify('Befund: Kyffhäuser-Denkmal, Völkerschlachtdenkmal und Bismarcktürme wurden von Vereinen und Studenten angestoßen und stark aus Spenden bezahlt. Welche Schlüsse sind gedeckt?', ['gedeckt', 'nicht gedeckt'], [
      ['Nationale Mythen wurden nicht allein von oben verordnet', 0],
      ['Teile der Gesellschaft machten sich die Erzählung zu eigen', 0],
      ['Die gesamte Bevölkerung teilte diese Erzählung', 1],
      ['Der Staat hatte an solchen Denkmälern kein Interesse', 1],
    ], 'Die Träger zeigen Zustimmung in Teilen des Bürgertums und in Kriegervereinen. Über Gegner und Gleichgültige sagen sie nichts, und Fürsten beteiligten sich an den Einweihungen.'),
    'wandel',
  ],
  [
    'figuren',
    'Im Kaiserreich beriefen sich Feiern, Schulbücher und Denkmäler auf große Gestalten. Sie standen für unterschiedliche Tugenden.',
    match('Mythenfiguren des Kaiserreichs: Ordne die Erzählungen zu.', [
      ['Arminius', 'Sieg über römische Truppen, als Befreiung gedeutet'],
      ['Barbarossa', 'Kaiser, der im Berg auf die Erneuerung des Reiches wartet'],
      ['Friedrich II.', 'Preußenkönig als Sinnbild von Pflicht und Feldherrnkunst'],
      ['Bismarck', 'Reichsgründer, für den man Türme und Säulen errichtete'],
    ], 'Reformator, der als Vorkämpfer gegen Rom gefeiert wurde', 'Die Gestalten wurden so gedeutet, dass sie zum neuen Reich passten. Auch Luther wurde damals so vereinnahmt.'),
    'figuren',
  ],
  [
    'orte',
    'Das Kaiserreich schuf und förderte Orte und Feste der nationalen Erinnerung. Ihre Botschaften waren nicht gleich.',
    cause('Feste und Denkmäler 1871–1914: Welche Botschaft gehört zu welchem?', [
      ['Sedanfeiern am 2. September', 'Der Sieg über Frankreich erscheint als Gründungstat'],
      ['Kyffhäuser-Denkmal mit Wilhelm I. (1896)', 'Der neue Kaiser gilt als Erfüller der alten Sage'],
      ['Hermannsdenkmal (1875)', 'Germanischer Widerstand wird zum Vorbild gegen Feinde'],
      ['Bismarcktürme nach dem Aufruf der Studenten von 1898', 'Studenten und Bürger verehren den Reichsgründer'],
    ], 'Die Denkmäler verknüpfen Vergangenheit und Gegenwart zu einer Erfolgsgeschichte.'),
    'orte',
  ],
  [
    'daten',
    'Die großen Nationaldenkmäler entstanden über Jahrzehnte. Der Krieg 1870/71 lag bei manchen lange zurück.',
    timeline({
      mode: 'place',
      question: 'Nationaldenkmäler: Wann wurden sie eingeweiht?',
      axis: { min: 1860, max: 1920, step: 1, tickStep: 10 },
      events: [
        { label: 'Hermannsdenkmal bei Detmold', year: 1875, tolerance: 3 },
        { label: 'Niederwalddenkmal bei Rüdesheim', year: 1883, tolerance: 3 },
        { label: 'Kyffhäuser-Denkmal', year: 1896, tolerance: 5 },
        { label: 'Völkerschlachtdenkmal in Leipzig', year: 1913, tolerance: 5 },
      ],
      solution: '1875, 1883, 1896, 1913',
      explanation: 'Die Denkmäler zeigen, wie lange das Kaiserreich an seiner Selbstdeutung arbeitete; in Leipzig wurde 1913 an 1813 erinnert.',
    }),
    'daten',
  ],
  [
    'sedan',
    'Der 2. September erinnerte an den Sieg bei Sedan 1870. Er wurde nie ein gesetzlicher Feiertag des Reiches.',
    mc('Warum lehnten viele Katholiken und Sozialdemokraten die Sedanfeiern ab?', 'Sie sahen darin die Feier eines Staates, der gegen sie selbst vorging', ['Sie fürchteten, die Feier solle gezielt einen neuen Krieg mit Frankreich herbeiführen', 'Sie wollten stattdessen den Tag der Kaiserproklamation gesetzlich feiern', 'Sie lehnten den Tag ab, weil er als Feiertag mitten in die Erntezeit fiel'], 'Kulturkampf und Sozialistengesetz trafen beide Gruppen. Die Sozialdemokratie lehnte zudem den Kriegskult ab.'),
    'sedan',
  ],
  [
    'funktion',
    'Herfried Münkler untersuchte 2009 die politischen Mythen der Deutschen. Er fragte, was solche Erzählungen leisten.',
    multi('Welche Leistungen können politische Mythen nach der Mythenforschung erfüllen?', ['Sie bündeln Geschichte zu einer verständlichen Erzählung', 'Sie stiften Zusammengehörigkeit', 'Sie geben dem Handeln Richtung und Sinn'], ['Sie entstehen von selbst und lassen sich politisch nicht steuern', 'Sie geben Ereignisse ohne Auswahl und Wertung wieder'], 'Mythen verdichten und deuten. Ihre Wirkung hängt nicht davon ab, ob jede Einzelheit historisch stimmt.'),
    'funktion',
  ],
  [
    'arminius',
    'Der Cherusker Arminius besiegte 9 n. Chr. römische Truppen. Im 19. Jahrhundert wurde er in Deutschland sehr populär.',
    mc('Warum eignete sich Arminius im 19. Jahrhundert besonders als nationales Symbol?', 'Er ließ sich als Kämpfer gegen Fremdherrschaft deuten', ['Er ließ sich als Gründer eines ersten deutschen Staates nachweisen', 'Er ließ sich als Zeuge dafür deuten, dass die Germanen Roms Kultur fortführten', 'Er verkörperte die Treue germanischer Fürsten zu ihrem Kaiser'], 'Aus römischen Berichten über eine Schlacht machte die Nationalbewegung ein Bild der Befreiung. Ein „Deutschland“ gab es damals nicht.'),
    'arminius',
  ],
  [
    'feinde',
    'Nationen bestimmen sich auch dadurch, wen sie ausschließen. Im Kaiserreich wurden Teile der eigenen Bevölkerung verdächtigt.',
    multi('Gegen welche Gruppen ging die Reichsleitung unter Bismarck als vermeintliche „Reichsfeinde“ vor?', ['Katholiken und Zentrumspartei', 'Sozialdemokratie', 'Polnische Bevölkerung'], ['Nationalliberale Partei', 'Evangelische Landeskirchen'], 'Kulturkampf, Sozialistengesetz und Germanisierungspolitik trafen Millionen Menschen. Die staatliche Nation war nicht für alle gleich offen.'),
    'feinde',
  ],
  [
    'raummythos',
    'Die Forschung unterscheidet politische Mythen danach, worum sie kreisen: um Personen, Ereignisse oder Räume. Im 19. Jahrhundert dienten solche Erzählungen oft der Nation.',
    classify('Politische Mythen im 19. Jahrhundert: Kreist die Erzählung um eine Person, ein Ereignis oder einen Raum?', ['Person', 'Ereignis', 'Raum'], [
      ['„Der Rhein, Teutschlands Strom, aber nicht Teutschlands Gränze“ (Arndt, 1813)', 2],
      ['Der Reichsgründer als Schmied, der allein die Einheit formt', 0],
      ['Der 2. September 1870 als Geburtsstunde der Nation', 1],
      ['Die „deutsche Ostmark“ als Boden, der zu verteidigen sei', 2],
    ], 'Raummythen machen aus einem Gebiet ein heiliges Gut, Personen- und Ereignismythen verdichten Geschichte auf einen Helden oder einen Tag. Alle drei können Gegner bestimmen.'),
    'befund',
  ],
  [
    'voelkerschlacht',
    '1913 wurde in Leipzig das Völkerschlachtdenkmal eingeweiht. Es erinnert an die Niederlage Napoleons hundert Jahre zuvor.',
    classify('Völkerschlacht 1813 und ihr Mythos von 1913: Ist die Deutung durch den Verlauf von 1813 gedeckt oder eine nationale Überhöhung?', ['gedeckt', 'Überhöhung'], [
      ['Gegen Napoleon kämpften Heere mehrerer Staaten gemeinsam', 0],
      ['Deutsche Soldaten standen auf beiden Seiten', 0],
      ['Das deutsche Volk befreite sich aus eigener Kraft', 1],
      ['Die Schlacht schuf den ersehnten deutschen Nationalstaat', 1],
    ], 'Russland, Österreich, Preußen und Schweden kämpften verbündet; Sachsen stand zunächst an Napoleons Seite. Einen Nationalstaat brachte der Sieg nicht.'),
    'wacht',
  ],
])

// ---------------------------------------------------------------------------
// A4.3  Die Dolchstoßlegende
// ---------------------------------------------------------------------------
const NOTE = original('Reichskanzler Max von Baden', 'Note an US-Präsident Wilson (Auszüge)', 1918, 'Deutsche Regierung, 3. Oktober 1918')
const AUFRUF = original('Paul von Hindenburg', 'Aufruf an das Heer (Auszug)', 1918, '12. November 1918, zitiert nach W. Wette')
const RJF = original('Reichsbund jüdischer Frontsoldaten', 'Flugblatt „An die deutschen Mütter!“ (Auszüge)', 1920, 'um 1920, LeMO, Deutsches Historisches Museum')

const AUSSCHUSS = original('Paul von Hindenburg', 'Aussage vor dem Untersuchungsausschuss der Nationalversammlung (Auszüge)', 1919, '18. November 1919')
const DOLCHSTOSS = topic('dolchstoss', 'Dolchstoßlegende', [
  [
    'ueberraschung',
    'Viele Deutsche erfuhren im Herbst 1918 unvorbereitet, dass der Krieg verloren war. Die Legende knüpfte an Erfahrungen der Zeit an.',
    cause('Kriegsende 1918: Welcher Eindruck entstand aus welchem Umstand?', [
      ['Zensur und Siegesmeldungen bis in den Sommer 1918', 'Die Niederlage kommt für viele völlig unerwartet'],
      ['Beim Waffenstillstand steht die Front noch außerhalb des Reiches', 'Eine militärische Niederlage wirkt unglaubhaft'],
      ['Truppen ziehen geordnet und geschmückt in die Städte ein', 'Das Bild eines unbesiegten Heeres liegt nahe'],
    ], 'Alle drei Umstände erklären, warum die Legende glaubhaft wirken konnte. Sie ändern nichts daran, dass die Heeresleitung selbst den Krieg verloren gegeben hatte.'),
    'note',
  ],
  [
    'aufruf-note',
    'Zwischen der Bitte um Waffenstillstand und der Rückkehr der Truppen lagen wenige Wochen. In dieser Zeit entstand ein Bild, das lange wirkte.',
    source({
      mode: 'text',
      question: 'Note vom 3. Oktober und Heeresaufruf vom 12. November 1918: Welche Stellen zeigen die Kriegsniederlage, welche das Bild eines ungebrochenen Heeres?',
      source: NOTE,
      categories: ['Niederlage', 'ungebrochen'],
      segments: [
        { text: 'Sie nimmt das […] aufgestellte Programm als Grundlage für die Friedensverhandlungen an.' },
        { text: 'Um weiteres Blutvergießen zu vermeiden, ersucht die deutsche Regierung, den sofortigen Abschluß eines Waffenstillstandes […] herbeizuführen.', category: 'Niederlage' },
      ],
      second: {
        source: AUFRUF,
        segments: [
          { text: '„Aufrecht und stolz“ […] „gehen wir aus dem Kampfe, […]“', category: 'ungebrochen' },
          { text: '„[…] den wir über vier Jahre gegen eine Welt von Feinden bestanden“.' },
        ],
      },
      solution: 'Die Note bittet um Waffenstillstand; der Aufruf stellt das Heer als ungebrochen dar',
      explanation: 'Wer nur den Aufruf kennt, kann glauben, das Heer sei nicht besiegt worden. Die Note zeigt, dass die Führung selbst das Ende der Kämpfe suchte.',
    }),
    'aufruf',
  ],
  [
    'chronologie',
    'Im Herbst 1918 folgten die Ereignisse rasch aufeinander. Die Reihenfolge ist wichtig, um die Legende zu prüfen.',
    timeline({
      mode: 'place',
      question: 'Herbst 1918: Setze die Ereignisse auf die Zeitleiste.',
      axis: { unit: 'date', min: '1918-09-20', max: '1918-11-20', step: 'day' },
      events: [
        { label: 'Ludendorff gibt den Krieg verloren', date: '1918-09-29', tolerance: 1 },
        { label: 'Regierung bittet um Waffenstillstand', date: '1918-10-03', tolerance: 1 },
        { label: 'Ausrufung der Republik in Berlin', date: '1918-11-09', tolerance: 0 },
        { label: 'Waffenstillstand von Compiègne', date: '1918-11-11', tolerance: 0 },
      ],
      solution: '29. September, 3. Oktober, 9. November, 11. November 1918',
      explanation: 'Die militärische Führung sah den Krieg verloren, bevor die Revolution ausbrach. Das widerspricht der Behauptung, die Revolution habe das Heer besiegt.',
    }),
    'chronologie',
  ],
  [
    'widerlegen',
    'Die Legende stellt mehrere Behauptungen auf. Jede lässt sich an einem Befund prüfen.',
    cause('Dolchstoßlegende: Welcher Befund widerlegt welche Behauptung?', [
      ['Das Heer sei im Feld unbesiegt gewesen', 'Die Heeresleitung hielt die Front Ende September selbst für nicht haltbar'],
      ['Erst die Revolution habe zum Ende der Kämpfe gezwungen', 'Das Waffenstillstandsgesuch ging den Matrosenaufständen voraus'],
      ['Juden hätten sich dem Krieg entzogen', 'Rund 12 000 jüdische Soldaten fielen für Deutschland'],
    ], 'Die Legende lässt sich an Daten und Dokumenten prüfen. Dass sie trotzdem wirkte, lag an Bedürfnissen und Interessen, nicht an Belegen.'),
    'befund',
  ],
  [
    'kette',
    'Im Oktober 1918 wurde Deutschland zur parlamentarisch verantworteten Regierung umgebaut. Die Heeresführung stimmte dem zu.',
    cause('Herbst 1918: Welche Folge ergab sich jeweils?', [
      ['Die Heeresleitung sieht die Front nicht mehr haltbar', 'Sie drängt auf ein Waffenstillstandsangebot'],
      ['Eine Regierung mit Parteienvertretern übernimmt', 'Zivile Politiker tragen nach außen die Verantwortung'],
      ['Die Heeresleitung überlässt einem Zivilisten die Leitung der Delegation', 'Die Waffenruhe wird vor allem mit dem Namen Erzberger verbunden'],
    ], 'So konnte die Verantwortung für die Niederlage später Politikern zugeschoben werden, obwohl die Militärführung sie ausgelöst hatte.'),
    'kette',
  ],
  [
    'rjf-quelle',
    'Jüdische Soldaten hatten im Weltkrieg wie alle anderen an der Front gekämpft. Nach 1918 wurden sie dennoch in Hetzschriften beschuldigt.',
    source({
      mode: 'text',
      question: 'Flugblatt jüdischer Frontsoldaten, um 1920: Welche Stellen erinnern an den gemeinsamen Einsatz, welche wehren sich gegen Hetze?',
      source: RJF,
      categories: ['gemeinsamer Einsatz', 'Abwehr der Hetze'],
      segments: [
        { text: '„An die deutschen Mütter!“' },
        { text: '„12000 jüdische Soldaten sind für das Vaterland auf dem Felde der Ehre gefallen“', category: 'gemeinsamer Einsatz' },
        { text: '„Christliche und jüdische Helden haben gemeinsam gekämpft und ruhen gemeinsam in fremder Erde.“', category: 'gemeinsamer Einsatz' },
        { text: '„Blindwütiger Parteihass macht vor den Gräbern der Toten nicht Halt.“', category: 'Abwehr der Hetze' },
        { text: '„Deutsche Frauen, duldet nicht, dass die jüdische Mutter in ihrem Schmerz verhöhnt wird.“', category: 'Abwehr der Hetze' },
      ],
      solution: 'Gefallene und gemeinsamer Kampf; Protest gegen Parteihass und Verhöhnung',
      explanation: 'Antisemitische Hetze behauptete, Juden hätten sich dem Krieg entzogen oder ihn verraten. Das Flugblatt hält Tatsachen dagegen.',
    }),
    'rjf',
  ],
  [
    'judenzaehlung',
    'Im Oktober 1916 ordnete das preußische Kriegsministerium eine Zählung der jüdischen Soldaten an. Antisemiten hatten ihnen unterstellt, sich dem Fronteinsatz zu entziehen.',
    mc('1916 ließ das Kriegsministerium die jüdischen Soldaten zählen und veröffentlichte das Ergebnis nicht. Welche Folge hatte das?', 'Der unbelegte Vorwurf der „Drückebergerei“ blieb im Raum und verbreitete sich', ['Die jüdischen Soldaten wurden daraufhin aus dem Fronteinsatz entlassen', 'Die Anordnung wurde nach Protesten sofort zurückgezogen und blieb ohne jede Wirkung', 'Die Vorwürfe verstummten, weil keine Zahlen zu ihrer Stützung vorlagen'], 'Schon die Zählung stellte eine Gruppe unter Verdacht. Viele jüdische Soldaten empfanden sie als tiefe Kränkung; die Hetze setzte sich nach 1918 fort.'),
    'rjf',
  ],
  [
    'personen',
    'An den Ereignissen von 1918 und an den Folgen waren unterschiedliche Personen beteiligt. Ihre Rollen lassen sich unterscheiden.',
    match('Herbst 1918 und danach: Ordne jeder Person ihre Rolle zu.', [
      ['Erich Ludendorff', 'drängte Ende September auf sofortige Verhandlungen'],
      ['Max von Baden', 'bat als Reichskanzler um Waffenstillstand'],
      ['Matthias Erzberger', 'leitete die deutsche Delegation in Compiègne'],
      ['Friedrich Ebert', 'begrüßte im Dezember die Truppen als unbesiegt'],
    ], 'rief am 9. November vom Reichstag die Republik aus', 'Die spätere Legende beschuldigte vor allem zivile Politiker, nicht die Militärs, die auf das Ende gedrängt hatten.'),
    'personen',
  ],
  [
    'attraktivitaet',
    'Die Niederlage traf viele Deutsche unvorbereitet. Berichte hatten lange Zuversicht verbreitet.',
    mc('Warum fand die Legende nach 1918 so viel Anklang?', 'Sie ersparte vielen, eine militärische Niederlage anzuerkennen', ['Sie stützte sich auf veröffentlichte Akten der Heeresleitung', 'Die Siegermächte hatten eine militärische Niederlage offiziell bestritten', 'Die Revolution hatte schon vor den ersten Rückzügen an der Front begonnen'], 'Die Legende bot Entlastung und einen Schuldigen. Besonders nach langer Kriegspropaganda wirkte sie einleuchtend.'),
    'attraktivitaet',
  ],
  [
    'ziele',
    'Die Legende wurde in der Weimarer Republik als politische Waffe eingesetzt. Hitler griff sie auf und sprach von „Novemberverbrechern“.',
    multi('Gegen wen richtete sich die Dolchstoßlegende vor allem?', ['Sozialdemokratie und demokratische Parteien', 'Jüdinnen und Juden', 'Revolutionäre und Pazifisten'], ['Die Oberste Heeresleitung um Hindenburg', 'Deutschnationale und monarchistische Parteien'], 'Sie beschuldigte die Kräfte der Republik und Minderheiten und entlastete die alte Führung.'),
    'ziele',
  ],
  [
    'maurice',
    'Die Berufung auf eine Stimme des Kriegsgegners wurde nach 1918 in Deutschland oft wiederholt. Belege dieser Art sind an ihrem Ursprung zu prüfen.',
    mc('Die „Neue Zürcher Zeitung“ berichtete im Dezember 1918, der britische General Maurice habe vom „Dolchstoß“ gegen das deutsche Heer gesprochen. Warum taugt das nicht als Beleg?', 'Der General bestritt später, die Aussage so gemacht zu haben', ['Aussagen eines früheren Kriegsgegners sind grundsätzlich nicht zitierfähig', 'Der General hatte die Stimmung in der britischen Armee beschrieben', 'Der General hatte damit allein die Lage im Sommer 1914 gemeint'], 'Die Berufung auf den Gegner sollte Glaubwürdigkeit schaffen. Die zugeschriebene Formel war jedoch dementiert.'),
    'maurice',
  ],
  [
    'phasen',
    'Eine Legende hat selbst eine Geschichte. Sie entsteht, breitet sich aus und wird später geprüft.',
    classify('Stationen der Dolchstoßlegende: Entstehung, Verbreitung oder kritische Prüfung?', ['Entstehung', 'Verbreitung', 'Prüfung'], [
      ['Heeresaufruf von der „aufrechten“ Rückkehr im November 1918', 0],
      ['Rechte Parteien nutzen den Vorwurf im Wahlkampf der Republik', 1],
      ['Hindenburg wiederholt das Bild 1919 vor einem Ausschuss', 1],
      ['Historiker zeigen anhand der Akten die frühere Niederlage', 2],
    ], 'Die Prüfung stützt sich auf zeitgenössische Akten. Die Verbreitung wirkte lange vor der breiten Widerlegung.'),
    'phasen',
  ],
  [
    'widerlegung',
    'Die Revolution in Deutschland begann Anfang November 1918 mit Matrosenaufständen. Wer die Legende prüft, vergleicht diesen Zeitpunkt mit dem Verhalten der Militärführung.',
    mc('Was spricht am stärksten gegen die Behauptung, erst die Revolution habe den deutschen Sieg verhindert?', 'Die Heeresleitung hielt den Krieg schon vor dem Umsturz für verloren', ['Die Revolution blieb auf Berlin beschränkt und erreichte keine Soldaten', 'Den Waffenstillstand beschloss erst die gewählte Nationalversammlung', 'Die Truppen kehrten im Winter geordnet und bewaffnet in die Heimat zurück'], 'Ende September 1918 drängte die Führung selbst auf Verhandlungen. Boris Barth hat 2003 untersucht, wie die Legende dennoch den politischen Zusammenhalt untergrub.'),
    'widerlegung',
  ],
  [
    'glaubhaft',
    'Eine Legende braucht Anknüpfungspunkte in der Erfahrung, um zu wirken. Wahrnehmungen und Tatsachen sind dabei zu unterscheiden.',
    classify('Herbst 1918: Machte der Umstand die Dolchstoßlegende glaubhaft, oder spricht er gegen sie?', ['machte glaubhaft', 'spricht dagegen'], [
      ['Die Kämpfe endeten, ohne dass Deutschland besetzt worden war', 0],
      ['Die Öffentlichkeit hatte lange an einen Sieg geglaubt', 0],
      ['Die Heeresleitung verlangte Ende September rasch einen Waffenstillstand', 1],
      ['Schon vor der Revolution verließen viele erschöpfte Soldaten die Truppe', 1],
    ], 'Was die Zeitgenossen sahen, konnte den falschen Schluss nahelegen. Die Akten der Führung zeigen eine militärische Lage, die verloren war.'),
    'entlastung',
  ],
  [
    'hindenburg-ausschuss',
    'Im November 1919 sagte Generalfeldmarschall Paul von Hindenburg vor einem Untersuchungsausschuss der Nationalversammlung aus. Er hatte seit 1916 an der Spitze der Obersten Heeresleitung gestanden; seine Erklärung war eine Rechtfertigung in eigener Sache, die die Forschung zurückweist.',
    source({
      mode: 'text',
      question: 'Hindenburg, 18. November 1919: Welche Sätze schieben die Ursache der Niederlage der Heimat zu, welche sprechen das Heer frei?',
      source: AUSSCHUSS,
      categories: ['Schuld der Heimat', 'Freispruch des Heeres'],
      segments: [
        { text: '„Wir erhoben noch oft unsere warnende Stimme bei der Reichsregierung.“' },
        { text: '„In dieser Zeit setzte die heimliche planmäßige Zersetzung von Flotte und Heer als Fortsetzung ähnlicher Erscheinungen im Frieden ein.“', category: 'Schuld der Heimat' },
        { text: '„So mußten unsere Operationen mißlingen, es mußte der Zusammenbruch kommen; die Revolution bildete nur den Schlußstein.“', category: 'Schuld der Heimat' },
        { text: '„Den guten Kern des Heeres trifft keine Schuld.“', category: 'Freispruch des Heeres' },
        { text: '„Seine Leistung ist ebenso bewunderungswürdig wie die des Offizierkorps.“', category: 'Freispruch des Heeres' },
      ],
      solution: 'Zersetzung und Revolution belasten die Heimat; Kern des Heeres und Offiziere werden freigesprochen',
      explanation: 'Der frühere Chef des Generalstabs verschiebt die Verantwortung. Dass die Heeresleitung selbst auf Waffenstillstand gedrängt hatte, kommt nicht vor.',
    }),
    'ausschuss',
  ],
])

// ---------------------------------------------------------------------------
// A4.4  Preußenkult im Film
// ---------------------------------------------------------------------------
const GOEBBELS = original('Joseph Goebbels (NS-Propagandaminister, Täterquelle)', 'Schreiben an die Gauleiter zum Film „Der große König“ (Auszug)', 1942, '2. März 1942, zitiert nach Zeughauskino, Programm „Friedrich der Große“')
const TAGEBLATT = original('Berliner Tageblatt', 'Filmkritik zu „Der alte Fritz“ (Auszug)', 1928, '1. Februar 1928, zitiert nach Zeughauskino, Programm „Friedrich der Große“')

const PREUSSENFILM = topic('preussenfilm', 'Fridericus-Rex-Film', [
  [
    'goebbels-quelle',
    'Der Film „Der große König“ kam 1942 mitten im Krieg in die Kinos. Regie führte Veit Harlan, die Titelrolle spielte Otto Gebühr.',
    source({
      mode: 'text',
      question: 'Täterquelle: Goebbels an die Gauleiter über „Der große König“, 1942. Welche Stelle nennt den politischen Zweck des Films, welche stützt ihn mit der Berufung auf Echtheit?',
      source: GOEBBELS,
      categories: ['Zweck', 'Echtheit'],
      segments: [
        { text: '„Dieser Film bedeutet in seinem Wert eines der stärksten Propagandamittel für eine einheitliche Ausrichtung des deutschen Volkes […].“', category: 'Zweck' },
        { text: '„Er wird dadurch noch wertvoller, dass alle darin enthaltenen Äußerungen des großen Königs, die genauso heute hätten gesagt werden können, authentisch sind.“', category: 'Echtheit' },
      ],
      solution: 'Zweck: einheitliche Ausrichtung; Echtheit: Worte des Königs für die Gegenwart',
      explanation: 'Der erste Satz benennt offen die Propagandaabsicht. Der zweite macht den König zum Sprachrohr von 1942: Echte Worte sollen die Forderungen der Kriegsgegenwart beglaubigen.',
    }),
    'goebbels',
  ],
  [
    'aussagekraft',
    '1942 pries der Propagandaminister gegenüber der Parteiführung den Film „Der große König“ als wirksames Mittel. Solche Schreiben sind Quellen eigener Art.',
    mc('Goebbels nennt „Der große König“ 1942 in einem Schreiben an die Gauleiter eines der stärksten Propagandamittel. Was lässt sich daraus über die Wirkung auf das Publikum folgern?', 'Es belegt, was die Führung erreichen wollte, nicht, wie das Publikum reagierte', ['Es belegt, dass die Zuschauer die politische Botschaft des Films überwiegend übernahmen', 'Es zeigt, dass die Führung dem Kino eher geringe Wirkung zutraute', 'Es belegt, dass der Film beim Publikum durchgefallen war und Hilfe brauchte'], 'Eine Absichtserklärung ist kein Befund über die Wirkung. Dafür bräuchte es Stimmungsberichte, Besucherzahlen oder private Zeugnisse, die selbst kritisch zu lesen sind.'),
    'goebbels-zweck',
  ],
  [
    'tageblatt-quelle',
    'Der Film „Der alte Fritz“ von 1927/28 bemühte sich um Zwischentöne. Eine Berliner Zeitung besprach ihn kurz nach dem Start.',
    source({
      mode: 'text',
      question: 'Berliner Tageblatt, 1928, über den Film „Der alte Fritz“: Welche Stellen beurteilen den Film selbst, welche beschreiben das Publikum?',
      source: TAGEBLATT,
      categories: ['Film', 'Publikum'],
      segments: [
        { text: '„Der Film ist wirklich ohne jede verhetzende Geste gemacht, […]“', category: 'Film' },
        { text: '„Es ist wirklich nicht viel vom ‚nationalen Gedanken‘ herauszulesen, […]“', category: 'Film' },
        { text: '„[…] aber es handelt sich um ‚unsern Fridericus‘, […]“' },
        { text: '„[…] und was nicht herauszulesen ist, liest man hinein.“', category: 'Publikum' },
        { text: '„Das Publikum […] scheint manchmal einen halben Film zu übersehen, bloß um beim Parademarsch klatschen zu dürfen.“', category: 'Publikum' },
      ],
      solution: 'Film ohne Hetze und mit wenig Nationalem; Publikum liest hinein und klatscht beim Parademarsch',
      explanation: 'Der Kritiker unterscheidet zwischen Absicht und Wirkung: Auch ein zurückhaltender Film kann als nationales Bekenntnis aufgenommen werden.',
    }),
    'tageblatt',
  ],
  [
    'quellenwahl',
    'Wer einen historischen Film untersucht, kann verschiedene Fragen stellen. Jede braucht passendes Material.',
    cause('Forschung zu einem Preußenfilm der NS-Zeit: Welches Material hilft bei welcher Frage?', [
      ['Wie sollte der Film verstanden werden?', 'Anweisungen des Ministeriums an Partei und Presse'],
      ['Was wurde vor Drehbeginn beanstandet?', 'Unterlagen zur Prüfung des Drehbuchs'],
      ['Wie nahmen Menschen ihn auf?', 'Stimmungsberichte, Besucherzahlen und private Zeugnisse'],
      ['Wie handelte der König wirklich?', 'Schriften und Akten aus dem 18. Jahrhundert'],
    ], 'Absicht, Entstehung, Wirkung und dargestellte Zeit sind getrennte Fragen. Kein Material beantwortet alle zugleich, und auch amtliche Berichte sind kritisch zu lesen.'),
    'tageblatt',
  ],
  [
    'szene',
    'Filme lenken Gefühle durch Bildausschnitt, Ton und Figurenzeichnung. Solche Mittel lassen sich beschreiben.',
    source({
      mode: 'text',
      question: 'Erfundene Szenenbeschreibung: Welche Mittel erhöhen den König, welche setzen die Gegner herab?',
      source: invented('Szenenprotokoll eines erfundenen Preußenfilms (erfunden)'),
      categories: ['König erhöht', 'Gegner herabgesetzt'],
      segments: [
        { text: 'Die Kamera blickt von unten auf den König, der sich gegen den Himmel abhebt.', category: 'König erhöht' },
        { text: 'Die Berater des feindlichen Hofs tuscheln in einem dunklen Zimmer.', category: 'Gegner herabgesetzt' },
        { text: 'Ein Offizier überreicht eine Karte des Schlachtfelds.' },
        { text: 'Als der König spricht, setzt Marschmusik ein und die Soldaten verstummen.', category: 'König erhöht' },
        { text: 'Der gegnerische Feldherr wird beim hastigen Essen gezeigt.', category: 'Gegner herabgesetzt' },
      ],
      solution: 'Untersicht und Marschmusik für den König; Heimlichkeit und Gier für die Gegner',
      explanation: 'Kamera, Ton und Gegenbild verteilen Sympathie, ohne dass ein Kommentar nötig wäre.',
    }),
    'szene',
  ],
  [
    'daten',
    'Friedrich II. war über mehrere Jahrzehnte eine Kinofigur. Die Filme entstanden unter sehr verschiedenen Regierungen.',
    timeline({
      mode: 'place',
      question: 'Preußenfilme: Wann kamen sie heraus?',
      axis: { min: 1918, max: 1945, step: 1, tickStep: 5 },
      events: [
        { label: '„Fridericus Rex“ (erste Teile)', year: 1922, tolerance: 2 },
        { label: '„Das Flötenkonzert von Sanssouci“', year: 1930, tolerance: 2 },
        { label: '„Der alte und der junge König“', year: 1935, tolerance: 2 },
        { label: '„Der große König“', year: 1942, tolerance: 2 },
      ],
      solution: '1922, 1930, 1935, 1942',
      explanation: 'Der Preußenfilm begann lange vor 1933; die Nationalsozialisten konnten an ein eingeführtes Genre anknüpfen.',
    }),
    'daten',
  ],
  [
    'filme',
    'Die Preußenfilme erzählen verschiedene Abschnitte aus Friedrichs Leben. Jeder setzt eigene Schwerpunkte.',
    match('Preußenfilme: Ordne jedem Film seinen Inhalt zu.', [
      ['„Fridericus Rex“', 'vier Teile von der Jugend bis zu den Kriegen'],
      ['„Flötenkonzert von Sanssouci“', 'Komplott am Vorabend des Siebenjährigen Krieges'],
      ['„Der alte und der junge König“', 'Konflikt des Kronprinzen mit seinem Vater'],
      ['„Der große König“', 'Durchhalten nach der Niederlage bei Kunersdorf'],
    ], 'Aufstieg Brandenburgs unter dem Großen Kurfürsten', 'Die Stoffe stammen aus dem 18. Jahrhundert, die Gewichtungen aus der Entstehungszeit der Filme.'),
    'filme',
  ],
  [
    'weimar',
    'Schon in der Weimarer Republik stritt man über das Bild Friedrichs. 1922/23 gab es Demonstrationen und Aufrufe zum Boykott.',
    classify('Weimarer Republik: Sprechen so nationalistische Bewunderer oder republikanische Kritiker der Preußenfilme?', ['Bewunderer', 'Kritiker'], [
      ['Die Größe der Vergangenheit überstrahlt den Niedergang der Gegenwart', 0],
      ['Solche Filme betreiben Kriegshetze', 1],
      ['Endlich zeigt die Leinwand wieder nationale Stärke', 0],
      ['Der Kampf gegen die Republik wird in die Vergangenheit verlegt', 1],
    ], 'Der Streit um die Filme war ein Streit um Republik, Militär und Versailles.'),
    'weimar',
  ],
  [
    'botschaften',
    'Propagandafilme erzählen vom 18. Jahrhundert. Ihre Motive passen zugleich zu Forderungen der NS-Zeit.',
    cause('Preußenfilme im NS-Staat: Welche Botschaft für die Gegenwart passt zu welchem Motiv?', [
      ['Der König gibt trotz schwerer Niederlage nicht auf', 'Durchhalten auch in aussichtsloser Lage'],
      ['Der Sohn fügt sich am Ende dem Vater', 'Unterordnung unter Führung und Staat'],
      ['Der König steht einsam gegen Zweifler und Intrigen', 'Gefolgschaft gegenüber einer einsam entscheidenden Führung'],
      ['Gegen Deserteure ergehen harte Strafen', 'Abschreckung vor nachlassendem Gehorsam'],
    ], 'Der Film überträgt Werte wie Gehorsam und Opferbereitschaft auf die Gegenwart, ohne sie auszusprechen.'),
    'botschaften',
  ],
  [
    'boykott',
    '1922/23 lief der mehrteilige Film „Fridericus Rex“ in den Kinos. Es kam zu Demonstrationen und Boykottaufrufen.',
    classify('„Fridericus Rex“ löste 1922/23 Demonstrationen und Boykottaufrufe aus. Welche Schlüsse sind durch diesen Befund gedeckt?', ['gedeckt', 'nicht gedeckt'], [
      ['Der Film berührte einen politischen Streit der Gegenwart', 0],
      ['Die Gestalt Friedrichs war in der Republik umkämpft', 0],
      ['Die Mehrheit der Bevölkerung lehnte den Film ab', 1],
      ['Die Proteste beweisen sachliche Fehler in der Darstellung', 1],
    ], 'Proteste zeigen, dass ein Film politisch gelesen wurde. Über Mehrheiten oder über die Richtigkeit der Darstellung sagen sie nichts.'),
    'mittel',
  ],
  [
    'floetenkonzert',
    '1930 kam mit „Das Flötenkonzert von Sanssouci“ einer der ersten Tonfilme über Friedrich heraus. Kurz zuvor war die NSDAP stark in den Reichstag eingezogen.',
    mc('Wie wurde „Das Flötenkonzert von Sanssouci“ 1930 aufgenommen?', 'Von links als Kriegshetze angegriffen, von Militaristen bejubelt', ['Von der Filmprüfung verboten wie zuvor „Im Westen nichts Neues“', 'Von links wie rechts als unpolitischer Kostümfilm ohne Zeitbezug gesehen', 'Von Republikanern als Bekenntnis zur Verständigung mit Österreich begrüßt'], 'Der Film erschien manchen wie eine Antwort auf den verbotenen Antikriegsfilm „Im Westen nichts Neues“.'),
    'floetenkonzert',
  ],
  [
    'gebuehr',
    'Otto Gebühr spielte Friedrich in vielen Filmen. Zeitgenossen lobten, er habe den König „von neuem lebendig gemacht“.',
    mc('Was folgt für die Geschichtsvorstellung aus der häufigen Darstellung durch einen Schauspieler?', 'Sein Gesicht und Spiel prägen, wie sich viele den König vorstellen', ['Das Bild rückt dem historischen König mit jeder neuen Verfilmung näher', 'Das Publikum trennt die Rolle dadurch immer klarer von der Person', 'Die Wiederholung macht die Filme zu Quellen für Friedrichs eigene Zeit'], 'Wiederholte Bilder setzen sich fest. Sie sagen mehr über ihre Entstehungszeit als über den König.'),
    'gebuehr',
  ],
  [
    'pruefen',
    'Historienfilme sind zugleich Quellen für ihre Entstehungszeit. Sie erzählen von Vergangenem und reagieren auf die Gegenwart.',
    multi('Welche Fragen helfen, einen Historienfilm als Quelle für seine Entstehungszeit zu untersuchen?', ['Wer hat ihn wann und mit welcher Förderung gemacht?', 'Welche heutigen Konflikte klingen im Stoff an?', 'Wie wurde er aufgenommen und bewertet?'], ['Stimmen Kostüme und Schauplätze mit dem 18. Jahrhundert überein?', 'Sind die Worte des Königs tatsächlich so überliefert?'], 'Entstehung, Zeitbezug und Wirkung erschließen den Film als Zeugnis seiner Zeit. Treue in Kostüm und Zitat betrifft dagegen die dargestellte Vergangenheit.'),
    'pruefen',
  ],
  [
    'filmvergleich',
    '„Der alte Fritz“ (1927/28) entstand in der Weimarer Republik, „Der große König“ (1942) im Krieg. In beiden spielte Otto Gebühr den König.',
    classify('Zwei Filme über Friedrich II.: Passt der Befund zu „Der alte Fritz“ (1927/28) oder zu „Der große König“ (1942)?', ['„Der alte Fritz“', '„Der große König“'], [
      ['Der alte, kranke Herrscher wirkt hart und zugleich an sich selbst leidend', 0],
      ['Der einsame Mann trauert und sehnt den eigenen Tod herbei', 0],
      ['Von der Zivilbevölkerung wird höchste Opferbereitschaft verlangt', 1],
      ['Gegen Deserteure ergehen drakonische Strafen, die als nötig erscheinen', 1],
    ], 'Der Film von 1927/28 bemühte sich um Zwiespältiges. Der Film von 1942 stellt Durchhalten und Gehorsam aus und wurde nach 1945 vom Alliierten Kontrollrat verboten.'),
    'zeitbezug',
  ],
  [
    'zensur',
    'Das Lichtspielgesetz von 1920 sah eine Zulassung von Filmen vor. 1934 wurde es neu gefasst.',
    mc('Welche Neuerung brachte das Lichtspielgesetz von 1934 für die Spielfilmproduktion?', 'Drehbücher mussten vorab dem Reichsfilmdramaturgen vorliegen', ['Fertige Filme konnten erstmals staatlich geprüft und verboten werden', 'Prädikate für wertvolle Filme wurden ersatzlos abgeschafft', 'Die Prüfung ging von staatlichen Stellen auf die Filmwirtschaft über'], 'Die Vorzensur verlagerte die Kontrolle vor die Dreharbeiten. Prädikate wie „staatspolitisch wertvoll“ begünstigten erwünschte Filme.'),
    'zensur',
  ],
])

// ---------------------------------------------------------------------------
// A4.5  Die Nürnberger Prozesse
// ---------------------------------------------------------------------------
const STATUT = translation('Alliierte (USA, Großbritannien, Frankreich, UdSSR)', 'Statut des Internationalen Militärgerichtshofs, Art. 6–8 (Auszüge)', 1945, 'Londoner Abkommen vom 8. August 1945')
const JACKSON = translation('Robert H. Jackson (US-Hauptankläger)', 'Eröffnungsrede im Nürnberger Prozess (Auszüge)', 1945, '21. November 1945')
const URTEIL = translation('Internationaler Militärgerichtshof', 'Urteil, Abschnitt zum Völkerrecht (Auszug)', 1946, '1. Oktober 1946')

const NUERNBERG = topic('nuernberg', 'Nürnberger Prozess gegen die Hauptkriegsverbrecher', [
  [
    'angriffskrieg',
    'Der Briand-Kellogg-Pakt von 1928 ächtete den Krieg als Mittel der Politik. Die Verteidigung in Nürnberg erhob dennoch Einwände gegen die Anklage.',
    mc('Warum war in Nürnberg 1945/46 die Anklage wegen Führens eines Angriffskrieges rechtlich besonders umstritten?', 'Der Krieg war zuvor geächtet, aber keine Strafe für Einzelne ausdrücklich angedroht', ['Der Briand-Kellogg-Pakt hatte Angriffskriege ausdrücklich weiter erlaubt', 'Das Statut erfasste allein solche Kriege, die erst nach seiner Verkündung begonnen wurden', 'Deutschland hatte den Briand-Kellogg-Pakt von 1928 nie unterzeichnet'], 'Die Verteidigung berief sich auf das Verbot rückwirkender Strafgesetze. Das Gericht hielt dagegen, wer Verträge gebrochen und Nachbarn überfallen habe, habe sein Unrecht gekannt.'),
    'art6',
  ],
  [
    'faelle',
    'Das Statut unterscheidet Tatbestände nach Art der Tat. Ein Vorgang kann mehrere davon berühren.',
    classify('Statut 1945: Zu welchem Tatbestand passt das Beispiel vor allem?', ['gegen den Frieden', 'Kriegsverbrechen', 'gegen Menschlichkeit'], [
      ['Planung eines Überfalls auf ein Nachbarland', 0],
      ['Erschießung gefangener Soldaten an der Front', 1],
      ['Tötung von Geiseln in einem besetzten Gebiet', 1],
      ['Verschleppung der eigenen jüdischen Bevölkerung', 2],
    ], 'Kriegsverbrechen betreffen das Kriegsrecht. Verbrechen gegen die Menschlichkeit reichen weiter und erfassen auch Taten gegen die eigene Bevölkerung.'),
    'art6',
  ],
  [
    'art78',
    'Angeklagte hoher Stellung beriefen sich auf ihr Amt oder auf Befehle. Das Statut regelte beides vorab.',
    source({
      mode: 'text',
      question: 'Statut, Art. 7 und 8: Welche Stellen betreffen das Amt, welche den Befehl?',
      source: STATUT,
      categories: ['Amt', 'Befehl'],
      segments: [
        { text: '„Die amtliche Stellung eines Angeklagten, sei es als Oberhaupt eines Staates oder als verantwortlicher Beamter in einer Regierungsabteilung, soll weder als Strafausschließungsgrund noch als Strafmilderungsgrund gelten.“', category: 'Amt' },
        { text: '„Die Tatsache, dass ein Angeklagter auf Befehl seiner Regierung oder eines Vorgesetzten gehandelt hat, gilt nicht als Strafausschließungsgrund, […]“', category: 'Befehl' },
        { text: '„[…] kann aber als Strafmilderungsgrund berücksichtigt werden, […]“', category: 'Befehl' },
        { text: '„[…] wenn dies nach Ansicht des Gerichtshofes gerechtfertigt erscheint.“' },
      ],
      solution: 'Das Amt schützt nicht und mildert nicht; der Befehl schützt nicht, kann aber mildern',
      explanation: 'Weder Rang noch Gehorsam heben die persönliche Verantwortung auf. Bei Befehlen blieb eine Milderung möglich.',
    }),
    'art78',
  ],
  [
    'verfahren-vergleich',
    'Nach 1945 wurden deutsche Täter und Belastete in verschiedenen Verfahren zur Verantwortung gezogen. Sie unterschieden sich in Gericht und Ziel.',
    classify('Nach 1945: Gehört das Merkmal zum Hauptkriegsverbrecherprozess, zu den US-Nachfolgeprozessen oder zu den Spruchkammern?', ['Hauptprozess', 'Nachfolgeprozess', 'Spruchkammer'], [
      ['Richter und Ankläger aus vier Siegermächten', 0],
      ['Amerikanische Militärgerichte verhandeln gegen Ärzte und Juristen', 1],
      ['Deutsche Laien stufen Personen nach ihrer Belastung ein', 2],
      ['Sühne sind etwa Geldbuße, Berufsverbot oder Arbeitslager', 2],
    ], 'Der Hauptprozess zielte auf die Spitze des Regimes, die Nachfolgeprozesse auf Funktionsgruppen, die Spruchkammern auf die breite politische Säuberung.'),
    'jackson',
  ],
  [
    'einzelne',
    'Vor 1945 wurde Völkerrecht vor allem als Recht zwischen Staaten verstanden. Das Urteil von 1946 sprach ausdrücklich über die Verantwortung von Menschen.',
    mc('1946 erklärte das Nürnberger Gericht, Verbrechen gegen das Völkerrecht würden von Menschen begangen, nicht von abstrakten Wesen. Warum war das ein Einschnitt?', 'Auch führende Vertreter eines Staates hafteten nun persönlich nach Völkerrecht', ['Erstmals wurden überhaupt Soldaten wegen Verstößen im Krieg bestraft', 'Damit endete zugleich die Verantwortung der Staaten für die Folgen eines Krieges', 'Erstmals durften Angeklagte vor einem Gericht einen Verteidiger wählen'], 'Strafen für Kriegsverbrechen gab es schon früher. Neu war, dass sich Regierende und Befehlshaber nicht mehr hinter dem Staat verbergen konnten.'),
    'urteil',
  ],
  [
    'jackson-urteil',
    'Ankläger und Richter sprachen jeweils über die Reichweite des Rechts. Sie setzten dabei verschiedene Akzente.',
    source({
      mode: 'text',
      question: 'Nürnberger Urteil (1946) und Jacksons Anklagerede (1945): Welche Stellen handeln von der Verantwortung Einzelner, welche vom Maßstab für die Richtenden?',
      source: URTEIL,
      categories: ['Einzelne', 'Richtende'],
      segments: [
        { text: '„Verbrechen gegen das Völkerrecht werden von Menschen begangen, nicht von abstrakten Wesen, […]“', category: 'Einzelne' },
        { text: '„[…] und nur durch die Bestrafung von Einzelpersonen, die solche Verbrechen begehen, kann den Bestimmungen des Völkerrechts Geltung verschafft werden.“', category: 'Einzelne' },
      ],
      second: {
        source: JACKSON,
        segments: [
          { text: '„Entweder müssen die Sieger über die Besiegten richten, oder wir müssen es den Besiegten überlassen, über sich selbst zu urteilen.“' },
          { text: '„Wir dürfen nie vergessen, dass die Akte, nach der wir heute über diese Angeklagten urteilen, die Akte ist, nach der uns morgen die Geschichte beurteilen wird.“', category: 'Richtende' },
          { text: '„Diesen Angeklagten einen vergifteten Kelch zu reichen, heißt, ihn auch an unsere eigenen Lippen zu setzen.“', category: 'Richtende' },
        ],
      },
      solution: 'Urteil: Menschen begehen Verbrechen; Jackson: Maßstab gilt auch für die Ankläger',
      explanation: 'Beide Aussagen gehören zum Anspruch auf Recht statt Rache: Einzelne werden belangt, und der Maßstab soll allgemein gelten.',
    }),
    'grenzen',
  ],
  [
    'anklagebank',
    'Der Hauptprozess begann im November 1945 in Nürnberg. Amerikanische Fotografen hielten den Gerichtssaal fest.',
    source({
      mode: 'image',
      question: 'Foto aus dem Gerichtssaal in Nürnberg, 1945/46: Was zeigen die markierten Stellen?',
      source: original('US Army Signal Corps', 'Angeklagte im Nürnberger Prozess', 1946, 'Foto der US-Armee'),
      image: {
        src: '/history/ge-os14-nuernberg-anklagebank.jpg',
        alt: 'Schwarz-Weiß-Foto eines Saals: zwei Reihen sitzender Männer mit Kopfhörern, dahinter Männer in Uniform mit weißen Helmen, vorne Männer in dunklen Gewändern',
        attribution: 'US Army Signal Corps, gemeinfrei, via Wikimedia Commons',
        width: 960,
        height: 765,
      },
      points: [
        { x: 13, y: 52, meaning: 'Kopfhörer: Übersetzung in mehrere Sprachen' },
        { x: 33, y: 22, meaning: 'Bewachung durch US-Soldaten' },
        { x: 49, y: 85, meaning: 'Verteidiger der Angeklagten' },
      ],
      distractors: ['Geschworene aus der deutschen Bevölkerung'],
      solution: 'Übersetzungsanlage, Wachen, Verteidiger',
      explanation: 'Das Verfahren wurde simultan übersetzt, die Angeklagten hatten Verteidiger. Geschworene gab es nicht, das Gericht bestand aus Richtern der vier Mächte.',
    }),
    'saal',
  ],
  [
    'siegerjustiz',
    'Der Vorwurf der „Siegerjustiz“ begleitete den Prozess von Anfang an. Er hat gute und schwache Argumente.',
    classify('Debatte um „Siegerjustiz“: Stützt das Argument den Vorwurf oder spricht es dagegen?', ['stützt', 'widerspricht'], [
      ['Die Richter stammten aus den Siegerstaaten', 0],
      ['Eigene Kriegshandlungen der Alliierten wurden nicht verhandelt', 0],
      ['Angeklagte hatten Verteidiger und konnten Zeugen befragen', 1],
      ['Es gab Freisprüche und unterschiedliche Strafen', 1],
    ], 'Der Vorwurf trifft reale Einseitigkeiten. Ein Schauprozess mit feststehendem Ergebnis war das Verfahren dennoch nicht.'),
    'siegerjustiz',
  ],
  [
    'begriffe',
    'In der Debatte um Nürnberg tauchen Fachausdrücke auf. Einige stammen aus der Rechtsgeschichte.',
    match('Begriffe zum Nürnberger Prozess: Ordne die Erklärungen zu.', [
      ['Nulla poena sine lege', 'Strafen setzen ein vorher geltendes Gesetz voraus'],
      ['Tu quoque', 'Einwand, die Ankläger hätten Ähnliches getan'],
      ['Nachfolgeprozesse', 'weitere US-Verfahren gegen Ärzte, Juristen und andere'],
      ['Londoner Statut', 'Grundlage mit Tatbeständen und Verfahrensregeln'],
    ], 'Verfahren vor deutschen Spruchkammern zur politischen Einstufung', 'Die Einwände der Verteidigung berührten vor allem Rückwirkung und Einseitigkeit.'),
    'begriffe',
  ],
  [
    'daten',
    'Vom Abkommen der Alliierten bis zum Urteil verging gut ein Jahr. Der Prozess selbst dauerte viele Monate.',
    timeline({
      mode: 'place',
      question: 'Nürnberger Hauptprozess: Setze die Stationen auf die Zeitleiste.',
      axis: { unit: 'date', min: '1945-06-01', max: '1946-12-01', step: 'month' },
      events: [
        { label: 'Londoner Abkommen mit dem Statut', date: '1945-08-01', tolerance: 1 },
        { label: 'Beginn der Hauptverhandlung', date: '1945-11-01', tolerance: 1 },
        { label: 'Verkündung der Urteile', date: '1946-10-01', tolerance: 1 },
      ],
      solution: 'August 1945, November 1945, Oktober 1946',
      explanation: 'Von der Einigung der Alliierten bis zum Prozessbeginn vergingen nur etwa drei Monate. Die Beweisaufnahme dauerte bis in den Spätsommer 1946.',
    }),
    'daten',
  ],
  [
    'ergebnis',
    'Gegen die Hauptangeklagten ergingen die Urteile im Herbst 1946. Die Richter urteilten über jede Person gesondert.',
    mc('Wie endete der Prozess gegen die Hauptkriegsverbrecher?', 'Mit Todesurteilen, Haftstrafen und auch Freisprüchen', ['Mit Todesurteilen für alle, bei denen eine Schuld festgestellt wurde', 'Mit Schuldsprüchen für alle Angeklagten und abgestuften Haftstrafen', 'Mit Verurteilungen wegen Kriegsverbrechen, aber keiner wegen Angriffskrieg'], 'Das Gericht sprach zwölf Todesurteile aus, verhängte Haftstrafen und sprach drei Angeklagte frei. Die Unterschiede sprechen gegen ein feststehendes Ergebnis.'),
    'urteile',
  ],
  [
    'nachwirkung',
    'Die Vereinten Nationen befassten sich schon 1946 mit den Grundsätzen aus Nürnberg. Spätere Gerichte knüpften daran an.',
    mc('Welche Wirkung hatte Nürnberg für das Völkerrecht?', 'Die Generalversammlung bekräftigte die Grundsätze des Statuts und Urteils', ['Es entstand sofort ein ständiger Internationaler Strafgerichtshof', 'Die Aburteilung solcher Verbrechen ging seither auf den Sicherheitsrat über', 'Die Staaten beschränkten die Grundsätze ausdrücklich auf diesen Krieg'], 'Die UN-Generalversammlung bestätigte 1946 die Grundsätze. Sie flossen in spätere Regelungen und Strafgerichte ein.'),
    'nachwirkung',
  ],
  [
    'rechte',
    'Ein faires Verfahren braucht Rechte für die Angeklagten. Das Statut legte dazu eigene Regeln fest.',
    multi('Welche Rechte standen den Angeklagten nach dem Statut zu?', ['Anklageschrift in einer verständlichen Sprache erhalten', 'Sich selbst verteidigen oder verteidigen lassen', 'Zeugen der Anklage befragen'], ['Gegen das Urteil vor einem höheren Gericht Berufung einlegen', 'Die Besetzung der Richterbank mit Neutralen verlangen'], 'Verteidigungsrechte waren garantiert, eine Berufung aber nicht vorgesehen. Der Kontrollrat konnte Strafen mildern, nicht verschärfen.'),
    'rechte',
  ],
  [
    'folgen',
    'Nürnberg stellte Regeln auf, die über den Einzelfall hinausgehen. Jede hatte eine praktische Folge.',
    cause('Nürnberger Grundsätze: Welche Folge ergibt sich jeweils?', [
      ['Amtliche Stellung schützt nicht', 'Auch Staatsspitzen können persönlich belangt werden'],
      ['Befehl schließt die Strafe nicht aus', 'Untergebene tragen eigene Verantwortung'],
      ['Beweise werden öffentlich verhandelt', 'Verbrechen werden mit Dokumenten belegt und bekannt'],
    ], 'Die Grundsätze sollen verhindern, dass Verantwortung sich in Befehlsketten auflöst.'),
    'folgen',
  ],
  [
    'freisprueche',
    'Im Hauptprozess sprach das Gericht drei der Angeklagten frei: Hjalmar Schacht, Franz von Papen und Hans Fritzsche. Die übrigen wurden verurteilt.',
    classify('Das Nürnberger Gericht sprach 1946 drei Angeklagte frei. Welche Schlüsse sind dadurch gedeckt?', ['gedeckt', 'nicht gedeckt'], [
      ['Das Gericht prüfte die Vorwürfe für jede Person gesondert', 0],
      ['Das Ergebnis stand nicht schon vor dem Verfahren für alle fest', 0],
      ['Die Freigesprochenen waren am Regime unbeteiligt gewesen', 1],
      ['Deutsche Stellen durften sie danach nicht mehr belangen', 1],
    ], 'Ein Freispruch betrifft die angeklagten Verbrechen. Die drei hatten dem Regime gedient und mussten sich später vor deutschen Spruchkammern verantworten.'),
    'organisationen',
  ],
])

// ---------------------------------------------------------------------------
// A4.6  Entnazifizierung: individuell und strukturell
// ---------------------------------------------------------------------------
const BEFREIUNG = original('Länder Bayern, Groß-Hessen und Württemberg-Baden', 'Gesetz zur Befreiung von Nationalsozialismus und Militarismus, Art. 1 und 2 (Auszüge)', 1946, '5. März 1946, Bayerisches Gesetz- und Verordnungsblatt 1946 Nr. 10')
const POTSDAM = translation('USA, Großbritannien und Sowjetunion', 'Potsdamer Abkommen, Abschnitt III A, Nr. 5 und 6 (Auszüge)', 1945, '2. August 1945')

const ENTNAZI = topic('entnazifizierung', 'Entnazifizierung', [
  [
    'befreiung-text',
    'In der amerikanischen Zone ging die Durchführung 1946 an deutsche Stellen über. Ein Gesetz legte Ziele und Maßstäbe fest.',
    source({
      mode: 'text',
      question: 'Befreiungsgesetz von 1946: Welche Stellen nennen das politische Ziel, welche den Maßstab für die Beurteilung?',
      source: BEFREIUNG,
      categories: ['Ziel', 'Maßstab'],
      segments: [
        { text: '„Zur Befreiung unseres Volkes von Nationalsozialismus und Militarismus […]“', category: 'Ziel' },
        { text: '„[…] und zur Sicherung dauernder Grundlagen eines deutschen demokratischen Staatslebens in Frieden mit der Welt […]“', category: 'Ziel' },
        { text: '„Wer verantwortlich ist, wird zur Rechenschaft gezogen.“' },
        { text: '„Die Beurteilung des einzelnen erfolgt in gerechter Abwägung der individuellen Verantwortlichkeit und der tatsächlichen Gesamthaltung; […]“', category: 'Maßstab' },
        { text: '„Äußere Merkmale wie die Zugehörigkeit zur NSDAP., […] sind nach diesem Gesetz für sich allein nicht entscheidend für den Grad der Verantwortlichkeit.“', category: 'Maßstab' },
      ],
      solution: 'Befreiung und Demokratie als Ziel; individuelle Abwägung ohne bloße Formalmerkmale',
      explanation: 'Das Gesetz wollte den Einzelfall prüfen. Eine Parteimitgliedschaft allein sollte nicht über die Einstufung entscheiden.',
    }),
    'gesetz',
  ],
  [
    'potsdam-text',
    'Im Sommer 1945 legten die Siegermächte Grundsätze für ganz Deutschland fest. Dazu gehörte der Umgang mit Anhängern des Regimes.',
    source({
      mode: 'text',
      question: 'Potsdamer Abkommen, 1945: Welche Stellen verlangen Verfolgung oder Haft, welche den Austausch von Personal in Ämtern und Betrieben?',
      source: POTSDAM,
      categories: ['Haft', 'Personalwechsel'],
      segments: [
        { text: '„Kriegsverbrecher und alle diejenigen, die an der Planung oder Verwirklichung nazistischer Maßnahmen, die Greuel oder Kriegsverbrechen nach sich zogen […], teilgenommen haben, sind zu verhaften und dem Gericht zu übergeben.“', category: 'Haft' },
        { text: '„Nazistische Parteiführer, einflußreiche Nazianhänger […] sind zu verhaften und zu internieren.“', category: 'Haft' },
        { text: '„Alle Mitglieder der nazistischen Partei, welche mehr als nominell an ihrer Tätigkeit teilgenommen haben, […] sind aus den öffentlichen oder halböffentlichen Ämtern […] zu entfernen.“', category: 'Personalwechsel' },
        { text: '„Diese Personen müssen durch Personen ersetzt werden, welche nach ihren politischen und moralischen Eigenschaften fähig erscheinen, […]“', category: 'Personalwechsel' },
      ],
      solution: 'Verhaften und internieren; aus Ämtern entfernen und ersetzen',
      explanation: 'Die Grundsätze verbinden Strafe, Sicherung und Austausch der Führungsschicht. Wie weit das reicht, hing von der Umsetzung in den Zonen ab.',
    }),
    'potsdam',
  ],
  [
    'saeuberung-wirkung',
    'Lutz Niethammer nannte die Spruchkammern in Bayern eine „Mitläuferfabrik“. Über die Wirkung der Säuberung wird differenziert geurteilt.',
    mc('Die Verfahren in den Westzonen endeten oft milde. Warum gilt die Entnazifizierung dennoch nicht als wirkungslos?', 'Internierung, Entlassung und Berufsverbot brachen zunächst viele Karrieren', ['Die meisten Belasteten blieben auf Dauer aus dem Staatsdienst ausgeschlossen', 'Die Spruchkammern stuften die Mehrzahl der Geprüften als schuldig ein', 'Die Alliierten führten die Verfahren bis in die 1960er-Jahre selbst fort'], 'Die Folgen waren für viele zeitweise spürbar und signalisierten einen Bruch. Dauerhaft wurde die Mehrheit jedoch wieder eingegliedert.'),
    'vergleich',
  ],
  [
    'gruppen',
    'Das Befreiungsgesetz sah mehrere Gruppen vor, in die Betroffene eingestuft wurden. Die Folgen waren unterschiedlich schwer.',
    classify('Befreiungsgesetz: In welche Gruppe fällt die Beschreibung?', ['Mitläufer', 'Entlastete', 'Hauptschuldige'], [
      ['Nahm höchstens nominell teil und war kein Militarist', 0],
      ['Widerstand trotz Mitgliedschaft aktiv und erlitt Nachteile', 1],
      ['Kam für Arbeitslager bis zu zehn Jahren und Vermögensentzug in Betracht', 2],
    ], 'Zwischen diesen Gruppen lagen die Belasteten und die Minderbelasteten. Die Einstufung bestimmte Sühnemaßnahmen.'),
    'gruppen',
  ],
  [
    'begriffe',
    'Wörter aus der Nachkriegszeit prägten den Alltag. Manche stehen auch für Kritik am Verfahren.',
    match('Begriffe der Entnazifizierung: Ordne die Erklärungen zu.', [
      ['Meldebogen', 'Formular, das Erwachsene ausfüllen mussten'],
      ['Spruchkammer', 'Laienorgan, das Einstufungen vornahm'],
      ['Persilschein', 'entlastende Bescheinigung durch Dritte'],
      ['Mitläufer', 'Einstufung für bloß nominelle Teilnahme'],
    ], 'Haft ohne Urteil für als gefährlich geltende Personen', 'Die Begriffe beschreiben Ablauf und Probleme des Verfahrens.'),
    'begriffe',
  ],
  [
    'ursachen',
    'Das Verfahren wurde mit der Zeit anders durchgeführt, als es geplant war. Dafür gab es mehrere Gründe.',
    cause('Entnazifizierung in den Westzonen: Welche Folge ergab sich?', [
      ['Millionen Meldebogen müssen geprüft werden', 'Gegen Ende fallen Entscheidungen im Schnellverfahren'],
      ['Entlastende Bescheinigungen sind leicht zu bekommen', 'Belastete rutschen in mildere Gruppen'],
      ['Amnestien für Jüngere und wenig Belastete', 'Viele Verfahren entfallen'],
      ['Die Konfrontation der Großmächte wächst', 'Das Interesse der Alliierten an Säuberung sinkt'],
    ], 'Überlastung, Gefälligkeitsatteste, Amnestien und der Kalte Krieg schwächten die Säuberung.'),
    'ursachen',
  ],
  [
    'zonen',
    'Die vier Besatzungszonen gingen verschieden vor. Ein Vergleich zeigt die Unterschiede.',
    classify('Vergleich: Passt das Merkmal eher zur amerikanischen oder zur sowjetischen Zone?', ['US-Zone', 'sowjetische Zone'], [
      ['Meldebogen für die Erwachsenen und Spruchkammern mit Laien', 0],
      ['Öffentliche Kläger bringen Fälle vor die Kammern', 0],
      ['Austausch der Justiz und Ausbildung neuer Volksrichter', 1],
      ['Speziallager, in denen auch politische Gegner saßen', 1],
    ], 'In der sowjetischen Zone verband sich die Säuberung mit dem Umbau von Staat und Gesellschaft. Internierungen gab es in allen Zonen.'),
    'zonen',
  ],
  [
    'justiz',
    'Viele Juristen, die der NSDAP angehört hatten, arbeiteten in den 1950er-Jahren wieder in westdeutschen Gerichten und Ministerien. Die Forschung hat diese Kontinuität inzwischen breit untersucht.',
    classify('Befund: In den 1950er-Jahren arbeiteten viele frühere NSDAP-Mitglieder wieder in der westdeutschen Justiz. Welche Schlüsse sind dadurch gedeckt?', ['gedeckt', 'nicht gedeckt'], [
      ['Der personelle Bruch an den Gerichten war nicht von Dauer', 0],
      ['Die Einzelprüfungen hielten Belastete oft nicht dauerhaft fern', 0],
      ['Die Gerichte wandten weiter das gesamte NS-Recht an', 1],
      ['Die Richter hatten ihre Haltung nachweislich geändert', 1],
    ], 'Personelle Kontinuität ist belegt und folgenreich, etwa bei der Verfolgung von NS-Tätern. Über geltendes Recht oder innere Überzeugungen sagt die Mitgliedschaft allein nichts.'),
    'struktur',
  ],
  [
    'niethammer',
    'Der Historiker Lutz Niethammer untersuchte das Verfahren in Bayern. Sein Buch trägt den Titel „Die Mitläuferfabrik“.',
    mc('Was bezeichnet Niethammers Ausdruck „Mitläuferfabrik“?', 'Das Verfahren stufte sehr viele Betroffene als Mitläufer ein', ['Die Kammern verfolgten vor allem kleine Mitglieder und verschonten Funktionäre gezielt', 'Die Mitgliedschaft allein führte reihenweise zur Einstufung als belastet', 'Die Alliierten stuften die Bevölkerung pauschal und ohne Verfahren ein'], 'Die Verfahren führten häufig zur milden Einstufung. So wurden viele, auch belastete Personen, in die Gesellschaft zurückgeführt.'),
    'niethammer',
  ],
  [
    'daten',
    'Zwischen dem Kriegsende und dem Ausklang der Verfahren liegen wenige Jahre. In dieser Zeit änderte sich die Politik mehrfach.',
    timeline({
      mode: 'place',
      question: 'Stationen der Entnazifizierung: Setze sie auf die Zeitleiste.',
      axis: { unit: 'date', min: '1945-05-01', max: '1948-06-01', step: 'month' },
      events: [
        { label: 'Potsdamer Grundsätze', date: '1945-08-01', tolerance: 2 },
        { label: 'Befreiungsgesetz in der US-Zone', date: '1946-03-01', tolerance: 2 },
        { label: 'Amnestie für Jüngere', date: '1946-08-01', tolerance: 2 },
        { label: 'SMAD-Befehl zum Abschluss', date: '1947-08-01', tolerance: 2 },
      ],
      solution: 'August 1945, März 1946, August 1946, August 1947',
      explanation: 'Schon bald nach Beginn folgten Ausnahmen. In der sowjetischen Zone leitete der Befehl Nr. 201 die letzte Phase ein.',
    }),
    'daten',
  ],
  [
    'mitgliedschaft',
    'Viele Menschen waren Mitglieder der NSDAP gewesen. Die Gründe dafür waren unterschiedlich.',
    mc('Warum sollte nach dem Befreiungsgesetz von 1946 die Mitgliedschaft in der NSDAP allein nicht über die Einstufung entscheiden?', 'Weil es auf das Verhalten und die Gesamthaltung des Einzelnen ankam', ['Weil die Mitgliedschaft im Verfahren nicht als Indiz gewertet werden durfte', 'Weil ein Beitritt als erzwungen und deshalb als unbeachtlich galt', 'Weil allein Parteiämter über die Einstufung entscheiden sollten'], 'Die Mitgliedschaft konnte Indiz sein, ließ sich aber widerlegen. Nichtmitgliedschaft schützte nicht automatisch.'),
    'mitgliedschaft',
  ],
  [
    'kritik',
    'Die Entnazifizierung wurde damals und später kritisiert. Die Kritik kam von verschiedenen Seiten.',
    multi('Welche Kritikpunkte sind durch die Forschung gut belegt?', ['Gefälligkeitsatteste verzerrten die Einstufung', 'Schwer Belastete profitierten teils von der Verzögerung', 'Überlastung führte zu oberflächlichen Prüfungen'], ['Die Kammern stuften die Mehrheit als Hauptschuldige ein', 'Deutsche Stellen waren an den Verfahren nicht beteiligt'], 'Gerade schwer Belastete wurden häufig erst spät behandelt, als die Strenge nachgelassen hatte. Das Verfahren war aber nicht wirkungslos.'),
    'kritik',
  ],
  [
    'spruch',
    'Eine Kammer wog Belege für und gegen eine Person ab. Die Begründung eines Spruchs zeigt, was zählte.',
    source({
      mode: 'text',
      question: 'Erfundene Spruchbegründung: Welche Umstände belasten die Person, welche entlasten sie?',
      source: invented('Begründung eines Spruchs einer Spruchkammer (erfunden)'),
      categories: ['belastend', 'entlastend'],
      segments: [
        { text: 'Der Betroffene trat 1933 in die NSDAP ein und leitete später eine Ortsgruppe.', category: 'belastend' },
        { text: 'Er hat einen jüdischen Kollegen vor der Verhaftung gewarnt.', category: 'entlastend' },
        { text: 'Er arbeitete vor dem Krieg als Buchhalter in einer Spinnerei.' },
        { text: 'Er denunzierte 1937 einen Nachbarn bei der Gestapo.', category: 'belastend' },
        { text: 'Drei Bekannte schreiben, er sei „im Herzen nie ein Nazi“ gewesen.' },
      ],
      solution: 'Leitungsamt und Denunziation belasten, die Warnung entlastet',
      explanation: 'Allgemeine Urteile von Bekannten wiegen wenig gegenüber belegbaren Handlungen. Solche Schreiben nannte man Persilscheine.',
    }),
    'spruch',
  ],
  [
    'bilanz',
    'Die Ergebnisse der Entnazifizierung sind umstritten. Forschende benennen Wirkungen und Grenzen.',
    classify('Bilanz der Entnazifizierung: Spricht der Befund für eine Wirkung oder für eine Grenze?', ['Wirkung', 'Grenze'], [
      ['Viele Funktionäre verloren zunächst Amt oder Stellung', 0],
      ['Hunderttausende Einzelfälle wurden geprüft', 0],
      ['Dauerhafte Nachteile trafen nur eine kleine Minderheit', 1],
      ['Viele Belastete kehrten später in Ämter zurück', 1],
    ], 'Die Säuberung hatte kurzfristig starke Folgen. Langfristig setzte sich vielfach Wiedereingliederung durch.'),
    'bilanz',
  ],
  [
    'amnestie',
    'Im Jahr 1946 erließen die Behörden Amnestien. Sie nahmen bestimmte Gruppen von den Verfahren aus.',
    mc('Warum führte die Jugendamnestie vom August 1946 zu weniger Verfahren?', 'Sie nahm jüngere Jahrgänge ab 1919 von der Verfolgung aus', ['Sie erließ Mitläufern die bereits verhängten Geldbußen', 'Sie nahm einfache Parteimitglieder von der Meldepflicht aus', 'Sie übertrug die Fälle jüngerer Leute an alliierte Militärgerichte'], 'Wer jünger war, galt als weniger verantwortlich. Die Weihnachtsamnestie erfasste weitere Gruppen.'),
    'amnestie',
  ],
])


export const GESCHICHTE_OS_LK12_LB2A_GENERATORS: Record<string, Topic['generate']> = {
  'ge-lk12-lb2-geschichtskultur__neu': GESCHICHTSKULTUR,
  'ge-lk12-lb2-erinnerung__neu': ERINNERUNG,
  'ge-lk12-lb2-identitaet__neu': IDENTITAET,
  'ge-lk12-lb2-instrumentalisierung': INSTRUMENT,
  'ge-lk12-lb2-fallstudie-1': FEINDBILDER,
  'ge-lk12-lb2-ideen': MYTHEN,
  'ge-lk12-lb2-fallstudie-2': DOLCHSTOSS,
  'ge-lk12-lb2-geschlecht': PREUSSENFILM,
  'ge-lk12-lb2-recht': NUERNBERG,
  'ge-lk12-lb2-strukturen': ENTNAZI,
}
