/**
 * Geschichte Klasse 8, LB1 „Einheit und Freiheit“ (Paket K8 P1): Neu-Kopien zu den freigegebenen Themen
 * (Überblick, Napoleon/Wien, Vormärz/1848, Kaiserreich) und Füllung der leeren Themen (Ideologien, Quellen,
 * Reichseinigung, „Reichsfeinde“). Die Originale bleiben unverändert.
 * Belege: docs/lehrplan-mapping/geschichte-belege-p1.md.
 */
import type { Rng } from '../lib/rng'
import { bioFw, classifySlotsTask, matchTermsTask, shuffleChoices, sortChronologyTask } from './biologieHelpers'
import { constitutionTask, type ConstitutionTaskInput } from './constitutionTaskHelpers'
import { historyMapTask, type HistoryMapTaskInput } from './historyMapTaskHelpers'
import { sourceAnalysisTask, type SourceAnalysisTaskInput } from './sourceAnalysisTaskHelpers'
import { barChartTask, causeEffectTask, choicePickTask, multiSelectTask, sourceQuoteTask } from './taskHelpers'
import { timelineTask, type TimelineTaskInput } from './timelineTaskHelpers'
import type { Task, Topic } from './types'

type Build = (rng: Rng) => Task
/** [Schlüssel, Fachwissen (verrät die Lösung nicht), Aufgabe, gemeinsame Fakt-ID] */
type Item = [key: string, wissen: string, build: Build, fact?: string]

const fw = (text: string, page: string) =>
  bioFw(text, `Wikipedia: ${page}`, `https://de.wikipedia.org/wiki/${encodeURIComponent(page.replace(/ /g, '_'))}`)

function topic(name: string, page: string, items: Item[]): Topic['generate'] {
  return (rng) => {
    const [key, wissen, build, fact] = items[Math.floor(rng() * items.length)]!
    const dedupeKey = `ge:k8p1:${name}:${key}`
    return {
      ...build(rng),
      dedupeKey,
      contentIds: fact ? [dedupeKey, `ge:k8p1:fakt:${fact}`] : [dedupeKey],
      fachwissen: fw(wissen, page),
    }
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

/** Kleindeutscher Bundesstaat der Paulskirche, vereinfacht nach der Verfassung vom 28.3.1849. */
const RV1849: ConstitutionTaskInput['scheme'] = {
  title: 'Reichsverfassung der Paulskirche (vereinfacht)',
  year: '1849',
  boxes: [
    { id: 'kaiser', label: 'Kaiser der|Deutschen', row: 0, col: 1 },
    { id: 'minister', label: 'Reichs-|minister', row: 1, col: 1 },
    { id: 'staaten', label: 'Staaten-|haus', row: 2, col: 0 },
    { id: 'volkshaus', label: 'Volkshaus', row: 2, col: 2 },
    { id: 'einzel', label: 'Regierungen|und Landtage', row: 3, col: 0 },
    { id: 'waehler', label: 'Männliche|Wähler', row: 3, col: 2 },
  ],
  relations: [
    { from: 'kaiser', to: 'minister', kind: 'ernennt' },
    { from: 'kaiser', to: 'volkshaus', kind: 'loest' },
    { from: 'einzel', to: 'staaten', kind: 'entsendet' },
    { from: 'waehler', to: 'volkshaus', kind: 'waehlt' },
  ],
}

/** Verfassung des Kaiserreichs vom 16.4.1871, vereinfacht. */
const RV1871: ConstitutionTaskInput['scheme'] = {
  title: 'Verfassung des Kaiserreichs (vereinfacht)',
  year: '1871',
  boxes: [
    { id: 'kaiser', label: 'Deutscher|Kaiser', row: 0, col: 1 },
    { id: 'kanzler', label: 'Reichs-|kanzler', row: 1, col: 0 },
    { id: 'bundesrat', label: 'Bundesrat', row: 2, col: 0 },
    { id: 'reichstag', label: 'Reichstag', row: 2, col: 2 },
    { id: 'einzel', label: 'Regierungen|der Staaten', row: 3, col: 0 },
    { id: 'waehler', label: 'Männer|ab 25 Jahren', row: 3, col: 2 },
  ],
  relations: [
    { from: 'kaiser', to: 'kanzler', kind: 'ernennt' },
    { from: 'einzel', to: 'bundesrat', kind: 'entsendet' },
    { from: 'waehler', to: 'reichstag', kind: 'waehlt' },
    { from: 'bundesrat', to: 'reichstag', kind: 'loest' },
  ],
}

// ---------------------------------------------------------------------------
// Überblick: Bogen 1815–1871, Vergleich 1848 / 1871, Nachwirkung
// ---------------------------------------------------------------------------
const EINHEIT_FREIHEIT = topic('einheit-freiheit', 'Deutsche Revolution 1848/1849', [
  [
    'phasen',
    'Zwischen dem Wiener Kongress und der Gründung des Kaiserreichs liegen mehr als fünfzig Jahre. In dieser Zeit wechselten Phasen der Unterdrückung mit Phasen des Aufbruchs.',
    timeline({
      mode: 'place',
      question: 'Lege die vier Stationen auf den Zeitstrahl von 1810 bis 1875.',
      axis: { min: 1810, max: 1875, step: 1, tickStep: 10 },
      events: [
        { label: 'Gründung des Deutschen Bundes', year: 1815, tolerance: 4 },
        { label: 'Hambacher Fest', year: 1832, tolerance: 5 },
        { label: 'National\u00ADversammlung in Frankfurt', year: 1848, tolerance: 5 },
        { label: 'Gründung des Kaiserreichs', year: 1871, tolerance: 4 },
      ],
      solution: '1815 Deutscher Bund, 1832 Hambacher Fest, 1848 Nationalversammlung, 1871 Kaiserreich',
      explanation: '1815 entsteht der Deutsche Bund, 1832 demonstrieren Zehntausende in Hambach, 1848 tagt die Nationalversammlung, 1871 wird das Kaiserreich gegründet.',
    }),
  ],
  [
    'einheit-oder-freiheit',
    'Viele Menschen des 19. Jahrhunderts verlangten zweierlei: einen gemeinsamen Staat und mehr Rechte für die Einzelnen. Beides gehörte für sie oft zusammen, meint aber Verschiedenes.',
    classify(
      'Worum geht es in der Forderung? Ordne zu.',
      ['Einheit', 'Freiheit'],
      [
        ['Ein gemeinsames Parlament für alle deutschen Staaten', 0],
        ['Zeitungen erscheinen ohne Zensur', 1],
        ['Keine Zollschranken zwischen den deutschen Staaten', 0],
        ['Niemand wird ohne richterlichen Befehl verhaftet', 1],
        ['Ein gemeinsames Staatsoberhaupt für die Deutschen', 0],
        ['Bürger dürfen sich versammeln und Vereine gründen', 1],
      ],
      'Parlament, Zölle und Oberhaupt für alle betreffen die Einheit. Pressefreiheit, Schutz vor Willkür und Versammlungsfreiheit sind Freiheitsrechte.',
    ),
  ],
  [
    'weg-1848-1871',
    'Die Revolution von 1848 wollte den Nationalstaat durch eine gewählte Versammlung schaffen. Zwanzig Jahre später kam er auf einem anderen Weg zustande.',
    classify(
      'Vergleiche die beiden Wege zur Einheit: Was gehört zu 1848/49, was zu 1871?',
      ['Weg von 1848/49', 'Weg von 1871'],
      [
        ['Gewählte Abgeordnete beraten eine Verfassung', 0],
        ['Fürsten und Regierungen handeln die Gründung aus', 1],
        ['Kriege gehen der Gründung voraus', 1],
        ['Grundrechte stehen am Anfang der Beratungen', 0],
        ['Die Kaiserproklamation findet in Versailles statt', 1],
        ['Das Parlament tagt in einer Frankfurter Kirche', 0],
      ],
      '1848/49 sollte das Volk über seine Abgeordneten den Staat gestalten. 1871 entstand er nach Kriegen durch Absprachen der Regierungen und Fürsten.',
    ),
    'weg',
  ],
  [
    'urteil',
    'Ein Urteil über die Reichsgründung braucht einen Maßstab. Wer sie an den Forderungen von 1848 misst, muss beides prüfen: den Staat und die Rechte.',
    mc(
      'Welches Urteil über 1871 ist am besten begründet?',
      'Die Einheit kam, doch die Volksvertretung bestimmte die Regierung nicht',
      [
        'Alle Ziele von 1848 wurden erreicht, weil ein Kaiser gewählt wurde',
        'Nichts änderte sich, weil die Einzelstaaten so selbstständig blieben wie 1815',
        'Die Freiheit kam vollständig, doch ein gemeinsamer Staat blieb weiter aus',
      ],
      'Der Nationalstaat entstand, der Reichstag wurde frei gewählt. Den Kanzler ernannte aber der Kaiser, das Parlament konnte ihn nicht stürzen.',
    ),
    'weg',
  ],
  [
    'urteil-quelle',
    'Zeitgenossen beurteilten die Reichsgründung unterschiedlich. Wer ein Urteil liest, sollte Behauptung und Begründung trennen.',
    source({
      mode: 'text',
      question: 'Zwei Menschen urteilen 1871. Markiere, wer sich über die Einheit freut und wer etwas an der Freiheit vermisst.',
      source: example('Gespräch in einem Gasthaus', 1871),
      categories: ['Lob der Einheit', 'Kritik an fehlender Freiheit'],
      segments: [
        { text: 'Endlich gibt es ein Reich, das uns alle zusammenfasst.', category: 'Lob der Einheit' },
        { text: 'Die Gaststube war an diesem Abend voll besetzt.' },
        { text: 'Aber den Kanzler können unsere Abgeordneten nicht absetzen.', category: 'Kritik an fehlender Freiheit' },
        { text: 'Keine Grenzpfähle trennen uns mehr von den Nachbarn im Süden.', category: 'Lob der Einheit' },
        { text: 'Wer über Krieg und Heer entscheidet, bleibt weit oben.', category: 'Kritik an fehlender Freiheit' },
      ],
      solution: 'Einheit: Reich fasst zusammen, keine Grenzpfähle. Freiheit vermisst: Kanzler nicht absetzbar, Entscheidungen über Krieg und Heer oben.',
      explanation: 'Die erste Art von Sätzen begrüßt den gemeinsamen Staat. Die zweite beklagt, dass das Volk und seine Abgeordneten wenig bestimmen.',
    }),
  ],
  [
    'karte-bund',
    'Der Wiener Kongress schuf 1815 keinen Nationalstaat, sondern einen Bund. Er umfasste nicht alle Nachbarländer in der Mitte Europas.',
    map({
      mode: 'select',
      map: 'europa-1815',
      question: 'Welche dieser Länder gehörten 1815 nicht zum Deutschen Bund?',
      regions: ['frankreich', 'schweiz', 'niederlande', 'bayern', 'sachsen', 'baden'],
      targets: ['frankreich', 'schweiz', 'niederlande'],
      names: true,
      window: [300, 660, 800, 1100],
      solution: 'Frankreich, Schweiz, Niederlande',
      explanation: 'Bayern, Sachsen und Baden waren Mitglieder des Bundes. Frankreich, die Schweiz und die Niederlande lagen außerhalb; nur Luxemburg gehörte über den niederländischen König dazu.',
    }),
  ],
  [
    'karte-reich',
    'Aus dem Bund von vielen Staaten wurde 1871 ein gemeinsamer Staat. Seine Grenzen sind auf der Karte als ein Gebiet zu sehen.',
    map({
      mode: 'select',
      map: 'europa-1871',
      question: 'Welche Nachbarstaaten lagen 1871 östlich oder südöstlich des Deutschen Kaiserreichs? Tippe sie auf der Karte an.',
      regions: ['russland', 'oesterreich-ungarn', 'frankreich', 'schweiz', 'daenemark', 'niederlande'],
      targets: ['russland', 'oesterreich-ungarn'],
      names: true,
      solution: 'Russisches Reich und Österreich-Ungarn',
      explanation: 'Im Osten grenzte das Kaiserreich an Russland, im Südosten an Österreich-Ungarn. Österreich gehörte damit nicht zum neuen Nationalstaat.',
    }),
  ],
  [
    'flagge',
    'Farben können für politische Ziele stehen. Die Bundesrepublik wählte 1949 eine Farbverbindung, die schon eine längere Geschichte hatte.',
    mc(
      'Woran knüpft die heutige Bundesflagge Schwarz-Rot-Gold an?',
      'An die Freiheits- und Einheitsbewegung nach 1815',
      [
        'An die amtlichen Farben des Kaiserreichs nach 1871',
        'An die Farben des Rheinbunds zur Zeit Napoleons',
        'An die Farben des Königreichs Preußen',
      ],
      'Schwarz-Rot-Gold stand beim Hambacher Fest 1832 und 1848 für Einheit und Freiheit. Das Kaiserreich führte Schwarz-Weiß-Rot.',
    ),
    'farben',
  ],
  [
    'gg-flagge',
    'Das Grundgesetz legt in Artikel 22 fest, welche Hauptstadt und welche Flagge gelten. Solche Zeichen sollen an die eigene Geschichte erinnern.',
    quote(
      'Welche Farben nennt das Grundgesetz für die Bundesflagge?',
      'Die Bundesflagge ist …',
      'Grundgesetz, Artikel 22 Absatz 2',
      'schwarz-rot-gold',
      ['schwarz-weiß-rot', 'blau-weiß-rot', 'grün-weiß'],
      'Artikel 22 Absatz 2 lautet: „Die Bundesflagge ist schwarz-rot-gold.“',
    ),
    'farben',
  ],
  [
    'kette',
    'Ereignisse hängen oft aneinander: Ein Schritt ermöglicht den nächsten. Trotzdem war der Ausgang nie zwangsläufig.',
    cause(
      'Verbinde jede Ursache mit ihrer Folge.',
      [
        ['1815 entsteht nur ein loser Staatenbund', 'Nationalgesinnte sehen die Einheit als unerfüllt an'],
        ['1848 breiten sich Unruhen in Europa aus', 'Regierungen berufen liberale Minister und lassen wählen'],
        ['Der preußische König lehnt die Krone ab', 'Die Einigung durch das Parlament scheitert'],
        ['Preußen siegt in drei Kriegen', 'Ein Nationalstaat unter Preußens Führung entsteht'],
      ],
      'Der Bund enttäuschte die Nationalbewegung, die Revolution zwang die Fürsten zu Zugeständnissen, die Ablehnung beendete den parlamentarischen Weg, die Siege ermöglichten das Reich.',
    ),
  ],
  [
    'sortieren-lang',
    'Wer die Abfolge kennt, kann Ursachen von Folgen unterscheiden. Zwischen den Stationen lagen teils viele Jahre.',
    sort(
      'Ordne chronologisch (ältestes zuerst).',
      [
        'Napoleon wird bei Leipzig geschlagen',
        'Die Karlsbader Beschlüsse verschärfen die Zensur',
        'In Dresden wird im Mai gekämpft',
        'Bismarck wird preußischer Ministerpräsident',
        'Das Kaiserreich wird ausgerufen',
      ],
      'Völkerschlacht 1813, Karlsbader Beschlüsse 1819, Dresdner Maiaufstand 1849, Bismarck 1862, Kaiserproklamation 1871.',
    ),
  ],
  [
    'hymne',
    'Hoffmann von Fallersleben dichtete 1841 auf Helgoland das „Lied der Deutschen“. Es entstand, als Deutschland noch aus vielen Staaten bestand.',
    source({
      mode: 'evidence',
      question: 'Dritte Strophe des Deutschlandliedes: Markiere die Zeilen, die zum gemeinsamen Handeln auffordern.',
      source: original('August Heinrich Hoffmann von Fallersleben', 'Das Lied der Deutschen', 1841, '3. Strophe (heute Nationalhymne)'),
      statement: 'Die Ziele sollen gemeinsam und in Verbundenheit erreicht werden.',
      segments: [
        { text: 'Einigkeit und Recht und Freiheit' },
        { text: 'Für das deutsche Vaterland!' },
        { text: 'Danach lasst uns alle streben', evidence: true },
        { text: 'Brüderlich mit Herz und Hand!', evidence: true },
        { text: '[…] Sind des Glückes Unterpfand' },
      ],
      solution: 'Danach lasst uns alle streben; Brüderlich mit Herz und Hand!',
      explanation: '„Uns alle“ und „brüderlich“ verlangen gemeinsames Handeln für Einigkeit, Recht und Freiheit. „Unterpfand“ bedeutet so viel wie Garantie.',
    }),
    'hymne',
  ],
  [
    'hymne-heute',
    'Das Lied hat drei Strophen und wurde in verschiedenen Zeiten unterschiedlich gebraucht. Über seine Verwendung nach 1945 wurde lange beraten.',
    mc(
      'Welche Regelung gilt seit 1991 für die deutsche Nationalhymne?',
      'Die dritte Strophe ist die Nationalhymne',
      [
        'Alle drei Strophen bilden die Nationalhymne',
        'Die erste Strophe ist die Nationalhymne',
        'Die Nationalhymne wurde 1991 neu gedichtet',
      ],
      '1952 wurde festgelegt, bei staatlichen Anlässen die dritte Strophe zu singen. 1991 erklärten Bundespräsident und Bundeskanzler sie zur Nationalhymne.',
    ),
    'hymne',
  ],
  [
    'nachwirkung',
    'Ideen von 1848 wirkten lange weiter, auch wenn die Revolution scheiterte. Spätere Verfassungen griffen sie auf.',
    multi(
      'Welche heutigen Rechte standen schon 1849 in den Grundrechten der Paulskirche? Wähle alle aus.',
      ['Freie Meinungsäußerung', 'Gleichheit vor dem Gesetz', 'Versammlungsfreiheit ohne Waffen'],
      ['Wahlrecht für Frauen', 'Recht auf bezahlten Urlaub'],
      'Meinungsfreiheit, Gleichheit vor dem Gesetz und Versammlungsfreiheit standen in den §§ 137, 143 und 161. Frauenwahlrecht und Urlaubsanspruch kamen erst viel später.',
    ),
    'grundrechte-1849',
  ],
  [
    'sprecher',
    'Nach 1815 meinten verschiedene Gruppen mit „Einheit“ Unterschiedliches. Wer spricht, verrät oft, was ihm wichtig ist.',
    match(
      'Wer würde so sprechen? Ordne jeder Person die passende Aussage zu.',
      [
        ['Liberaler Kaufmann', 'Ein Markt ohne Zölle und eine Verfassung'],
        ['Konservativer Minister', 'Ruhe und Ordnung unter den Fürsten'],
        ['Demokratischer Handwerker', 'Wahlrecht auch für die kleinen Leute'],
        ['Student der Burschenschaft', 'Ein Vaterland statt vieler Staaten'],
      ],
      'Zurück unter die Herrschaft Napoleons',
      'Liberale dachten an Wirtschaft und Verfassung, Konservative an die bestehende Ordnung, Demokraten an breite Wahlrechte, Burschenschafter an das gemeinsame Vaterland.',
    ),
  ],
])

// ---------------------------------------------------------------------------
// Napoleon, Wiener Kongress, Deutscher Bund (1803–1819)
// ---------------------------------------------------------------------------
const NAPOLEON_WIENER = topic('napoleon-wiener', 'Wiener Kongress', [
  [
    'zeitstrahl',
    'Zwischen 1803 und 1819 veränderte sich die Landkarte Mitteleuropas mehrfach. Alte Herrschaften verschwanden, neue entstanden.',
    timeline({
      mode: 'place',
      question: 'Lege die vier Ereignisse auf den Zeitstrahl.',
      axis: { min: 1800, max: 1825, step: 1, tickStep: 5 },
      events: [
        { label: 'Franz II. legt die Krone nieder', year: 1806, tolerance: 2 },
        { label: 'Völker\u00ADschlacht bei Leipzig', year: 1813, tolerance: 1 },
        { label: 'Deutsche Bundesakte', year: 1815, tolerance: 1 },
        { label: 'Karlsbader Beschlüsse', year: 1819, tolerance: 2 },
      ],
      solution: '1806 Ende des Alten Reiches, 1813 Völkerschlacht, 1815 Bundesakte, 1819 Karlsbader Beschlüsse',
      explanation: '1806 endet das Heilige Römische Reich, 1813 siegen die Verbündeten bei Leipzig, 1815 entsteht der Bund, 1819 folgen die Unterdrückungsmaßnahmen.',
    }),
  ],
  [
    'ablauf',
    'Napoleon besiegte Österreich und Preußen und formte die deutschen Staaten neu. Danach wendete sich sein Glück.',
    sort(
      'Ordne chronologisch (ältestes zuerst).',
      [
        'Viele kleine Herrschaften werden aufgelöst und größeren Staaten zugeschlagen',
        'Süddeutsche Fürsten schließen den Rheinbund',
        'Napoleons Russlandfeldzug scheitert',
        'Die Sieger beraten in Wien über Europa',
      ],
      'Reichsdeputationshauptschluss 1803, Rheinbund 1806, Russlandfeldzug 1812, Wiener Kongress 1814/15.',
    ),
  ],
  [
    'prinzipien',
    'Die Sieger wollten Europa stabil ordnen. Dabei beriefen sie sich auf Grundsätze, die an die Zeit vor der Revolution erinnerten.',
    match(
      'Ordne jedem Grundsatz des Wiener Kongresses seine Bedeutung zu.',
      [
        ['Restauration', 'Wiederherstellung der alten Ordnung'],
        ['Legitimität', 'Herrschaft gilt, weil sie ererbt und rechtmäßig ist'],
        ['Solidarität', 'Die Monarchen helfen sich gegen Umstürze'],
        ['Gleichgewicht', 'Keine Großmacht soll alle anderen überragen'],
      ],
      'Das Volk bestimmt über seine Herrscher',
      'Restauration, Legitimität und Solidarität sollten die Macht der Fürsten sichern. Das Gleichgewicht sollte neue Kriege verhindern. Volkssouveränität war kein Grundsatz des Kongresses.',
    ),
  ],
  [
    'bund-zweck',
    'Die Bundesakte vom 8. Juni 1815 war die Grundlage des Deutschen Bundes. Artikel 2 nennt den Zweck.',
    quote(
      'Welche Aufgabe nennt dieser Artikel dem Bund?',
      'Der Zweck desselben ist Erhaltung der äußeren und inneren Sicherheit Deutschlands und der Unabhängigkeit und Unverletzbarkeit der einzelnen deutschen Staaten.',
      'Deutsche Bundesakte, 1815, Art. 2',
      'Sicherheit und Eigenständigkeit der Staaten schützen',
      [
        'Einen gemeinsamen Kaiser mit Regierung wählen',
        'Den Bürgern gleiche Grundrechte garantieren',
        'Die Einzelstaaten zu einem Reich verschmelzen',
      ],
      'Der Artikel schützt die Staaten, nicht einen Nationalstaat oder Rechte der Bürger.',
    ),
    'bund-zweck',
  ],
  [
    'art13',
    'Viele hofften 1815 auf Verfassungen. Die Bundesakte äußerte sich dazu nur sehr knapp.',
    quote(
      'Was legt dieser Artikel fest?',
      'In allen Bundesstaaten wird eine Landständige Verfassung stattfinden.',
      'Deutsche Bundesakte, 1815, Art. 13',
      'Verfassungen sind vorgesehen, Zeitpunkt und Inhalt bleiben offen',
      [
        'Alle Staaten müssen bis 1816 eine gleiche Verfassung erlassen',
        'Der Bund gibt sich eine Verfassung mit Grundrechten für alle',
        'Verfassungen werden in den Bundesstaaten künftig verboten',
      ],
      '„Wird … stattfinden“ nennt weder Zeitpunkt noch Rechte. Manche Fürsten gaben Verfassungen, andere, auch in Österreich und Preußen, zögerten lange.',
    ),
    'art13',
  ],
  [
    'abdankung',
    'Das Heilige Römische Reich bestand viele Jahrhunderte. Sein Ende kam in einer Zeit der französischen Vorherrschaft.',
    mc(
      'Warum legte Franz II. 1806 die Krone des Heiligen Römischen Reiches nieder?',
      'Napoleons Macht und der Rheinbund hatten das Reich ausgehöhlt',
      [
        'Die Völker hatten in einer Abstimmung eine Republik gefordert',
        'Der Wiener Kongress hatte ihn zur Aufgabe gezwungen',
        'Preußen hatte ihn besiegt und das Reich übernommen',
      ],
      'Im Juli 1806 schlossen sich süd- und westdeutsche Fürsten im Rheinbund an Napoleon an. Wenige Wochen später legte Franz II. die Krone nieder.',
    ),
  ],
  [
    'ursache-folge',
    'Die Herrschaft Napoleons brachte Reformen und Lasten zugleich. Beides wirkte nach seinem Sturz weiter.',
    cause(
      'Verbinde jede Ursache mit ihrer Folge.',
      [
        ['Napoleon fordert Soldaten und Geld', 'Der Widerstand gegen die Fremdherrschaft wächst'],
        ['Viele kleine Gebiete werden zusammengelegt', 'Weniger, aber größere Staaten entstehen'],
        ['Die Sieger fürchten neue Revolutionen', 'Sie überwachen Zeitungen und Universitäten'],
        ['Ein Student ermordet den Dichter Kotzebue', 'Die Karlsbader Beschlüsse werden verabschiedet'],
      ],
      'Lasten schufen Widerstand, die Neuordnung vergrößerte Staaten, die Furcht führte zu Überwachung, der Mord von 1819 lieferte den Anlass für die Beschlüsse.',
    ),
  ],
  [
    'karlsbad',
    'Die Karlsbader Beschlüsse von 1819 richteten sich gegen die nationale und liberale Bewegung. Sie blieben bis 1848 in Kraft.',
    multi(
      'Was bewirkten die Karlsbader Beschlüsse? Wähle alle aus.',
      ['Zensur von Büchern und Zeitungen', 'Verbot der Burschenschaften', 'Überwachung der Universitäten'],
      ['Einführung der Pressefreiheit', 'Wahl eines gesamtdeutschen Parlaments'],
      'Die Beschlüsse brachten Zensur, Verbot der Burschenschaften und Aufsicht über die Universitäten. Pressefreiheit und Parlament waren gerade Forderungen der Gegner.',
    ),
    'karlsbad',
  ],
  [
    'karikatur-zensur',
    'Nach 1819 prüften Behörden Zeitungen und kleinere Schriften, bevor sie erscheinen durften. Verleger mussten mit Streichungen rechnen.',
    source({
      mode: 'text',
      question: 'Ein Zensor schreibt an einen Verleger. Markiere, was er verbietet und wie er das begründet.',
      source: example('Schreiben eines Zensors', 1820),
      categories: ['Verbot', 'Begründung'],
      segments: [
        { text: 'Ihr Aufsatz über eine gemeinsame Verfassung darf nicht gedruckt werden.', category: 'Verbot' },
        { text: 'Ich habe Ihr Schreiben am Montag erhalten.' },
        { text: 'Er könnte die Ruhe in den Staaten stören.', category: 'Begründung' },
        { text: 'Auch das Gedicht über die Freiheit der Studenten ist zu streichen.', category: 'Verbot' },
        { text: 'Denn Unruhe unter der Jugend muss verhindert werden.', category: 'Begründung' },
      ],
      solution: 'Verbote: Aufsatz nicht drucken, Gedicht streichen. Begründungen: Ruhe, Jugend vor Unruhe bewahren.',
      explanation: 'Die Zensur entschied vor dem Druck, was erscheinen durfte. Sie begründete das mit Ruhe und Ordnung.',
    }),
  ],
  [
    'karte-fremde-koenige',
    'Zum Deutschen Bund gehörten auch Gebiete, deren Landesherr zugleich König in einem anderen Land war. Die Karte zeigt die Bundesstaaten.',
    map({
      mode: 'select',
      map: 'europa-1815',
      question: 'Welche Gebiete des Bundes wurden 1815 von einem König regiert, der auch ein Land außerhalb des Bundes beherrschte? (Ohne Preußen und Österreich.)',
      regions: ['hannover', 'holstein', 'luxemburg', 'bayern', 'sachsen', 'baden', 'wuerttemberg', 'mecklenburg'],
      targets: ['hannover', 'holstein', 'luxemburg'],
      names: true,
      window: [440, 650, 780, 1040],
      solution: 'Hannover, Holstein, Luxemburg',
      explanation: 'Hannover gehörte dem britischen König, Holstein dem dänischen, Luxemburg dem niederländischen König.',
    }),
    'bund-grenzen',
  ],
  [
    'alt-neu',
    'Das Alte Reich endete 1806, der Deutsche Bund entstand 1815. Beide waren keine Nationalstaaten.',
    classify(
      'Was passt zum Alten Reich, was zum Deutschen Bund?',
      ['Heiliges Römisches Reich (bis 1806)', 'Deutscher Bund (ab 1815)'],
      [
        ['Ein gewählter Kaiser steht an der Spitze', 0],
        ['Ein Gesandtenkongress in Frankfurt berät', 1],
        ['Die Kurfürsten wählen das Oberhaupt', 0],
        ['Es gibt weder Kaiser noch gemeinsame Regierung', 1],
        ['Rund vierzig Mitglieder sind gleichberechtigt', 1],
        ['Geistliche Fürsten herrschen über eigene Gebiete', 0],
      ],
      'Das Alte Reich hatte Kaiser, Kurfürsten und geistliche Territorien. Der Bund war ein Zusammenschluss von Staaten mit der Bundesversammlung in Frankfurt.',
    ),
    'bund-aufbau',
  ],
  [
    'befreiungskriege',
    'Nach Napoleons Niederlage in Russland verbündeten sich Preußen, Russland, Österreich und weitere Staaten. Die Schlacht bei Leipzig entschied den Krieg in Deutschland.',
    mc(
      'Warum wird die Schlacht bei Leipzig „Völkerschlacht“ genannt?',
      'Weil Truppen vieler Völker gegeneinander kämpften',
      [
        'Weil die Bevölkerung Leipzigs allein gegen Napoleon kämpfte',
        'Weil nur deutsche Truppen auf beiden Seiten standen',
        'Weil dort ein Volksparlament über den Frieden abstimmte',
      ],
      'Im Oktober 1813 kämpften Hunderttausende aus vielen Ländern. Deutsche standen auf beiden Seiten.',
    ),
  ],
  [
    'sachsen',
    'Sachsen stand bis zuletzt auf Napoleons Seite. In Wien wurde über sein Schicksal gestritten.',
    mc(
      'Was geschah 1815 mit dem Königreich Sachsen?',
      'Es blieb bestehen, verlor aber mehr als die Hälfte seiner Fläche an Preußen',
      [
        'Es wurde ganz aufgelöst und vollständig an Österreich angeschlossen',
        'Es behielt sein Gebiet und erhielt zusätzlich das Land Hannover',
        'Es wurde eine Republik unter französischer Aufsicht',
      ],
      'Rund 58 Prozent der Fläche und etwa 39 Prozent der Bevölkerung gingen an Preußen.',
    ),
    'sachsen-1815',
  ],
  [
    'enttaeuschung',
    'Viele junge Menschen hatten in den Befreiungskriegen für ein einiges Vaterland gekämpft. Die Ergebnisse von Wien entsprachen dem nicht.',
    match(
      'Was erhofften viele, was bekamen sie? Ordne jeder Hoffnung das Ergebnis zu.',
      [
        ['Hoffnung auf einen Nationalstaat', 'Ein lockerer Bund der Fürsten'],
        ['Hoffnung auf Verfassungen', 'Nur ein unbestimmtes Versprechen'],
        ['Hoffnung auf freie Presse', 'Vorzensur ab 1819'],
        ['Hoffnung auf offene Debatten an den Universitäten', 'Überwachung von Professoren und Studenten'],
      ],
      'Gründung einer deutschen Republik',
      'Aus den Hoffnungen wurden ein Staatenbund, ein vager Artikel, Zensur und Kontrolle.',
    ),
    'art13',
  ],
  [
    'reform-last',
    'In den Gebieten unter französischem Einfluss änderte sich vieles. Manches kam den Menschen zugute, anderes belastete sie schwer.',
    classify(
      'Was war für die Bevölkerung eher eine Reform, was eher eine Last?',
      ['Reform', 'Last'],
      [
        ['Neues Recht nach französischem Vorbild', 0],
        ['Soldaten für Napoleons Feldzüge stellen', 1],
        ['Mehr Rechte für religiöse Minderheiten', 0],
        ['Hohe Abgaben an die Besatzungsmacht zahlen', 1],
        ['Weniger Vorrechte für den Adel', 0],
        ['Handelssperre gegen England trifft Kaufleute', 1],
      ],
      'Rechtsreformen brachten in manchen Gebieten mehr Gleichheit. Krieg, Abgaben und Handelssperre belasteten die Menschen.',
    ),
  ],
])

// ---------------------------------------------------------------------------
// Vormärz und Revolution 1848/49
// ---------------------------------------------------------------------------
const VORMAERZ = topic('vormaerz-1848', 'Deutsche Revolution 1848/1849', [
  [
    'zeitleiste',
    'Die Jahre ab 1830 brachten immer wieder Unruhe. Die Revolution von 1848/49 war ihr Höhepunkt.',
    timeline({
      mode: 'place',
      question: 'Lege die Ereignisse auf den Zeitstrahl.',
      axis: { min: '1848-01-01', max: '1849-07-01', unit: 'date', step: 'month' },
      events: [
        { label: 'März\u00ADforderungen in vielen Staaten', date: '1848-03-01', tolerance: 1 },
        { label: 'National\u00ADversammlung tritt zusammen', date: '1848-05-01', tolerance: 1 },
        { label: 'Reichs\u00ADverfassung verkündet', date: '1849-03-01', tolerance: 1 },
        { label: 'Aufstand in Dresden', date: '1849-05-01', tolerance: 1 },
      ],
      solution: 'März 1848, Mai 1848, März 1849, Mai 1849',
      explanation: 'Im März 1848 erhoben sich viele Städte, am 18. Mai 1848 trat die Versammlung zusammen, am 28. März 1849 wurde die Verfassung verkündet, vom 3. bis 9. Mai 1849 wurde in Dresden gekämpft.',
    }),
  ],
  [
    'hambach',
    'Im Mai 1832 zogen Zehntausende zum Hambacher Schloss in der Pfalz. Sie trugen schwarz-rot-goldene Fahnen.',
    quote(
      'Was verlangt der Redner mit diesen Worten?',
      'Es lebe das freie, das einige Deutschland! […] Hoch lebe jedes Volk, das seine Ketten bricht […]',
      'Siebenpfeiffer, Rede auf dem Hambacher Fest, 27.5.1832',
      'Einheit und Freiheit, auch für andere Völker',
      [
        'Die Rückkehr zu den alten Herrschaften von 1789',
        'Krieg gegen alle Nachbarvölker um neues Land',
        'Mehr Macht für die Fürsten gegen den Umsturz',
      ],
      'Siebenpfeiffer verband Einheit mit Freiheit und dachte auch an andere Völker, etwa die Polen.',
    ),
    'hambach',
  ],
  [
    'maerzforderungen',
    'Am 27. Februar 1848 formulierten Bürger in Mannheim Forderungen. Sie wurden in vielen Staaten übernommen.',
    multi(
      'Welche Forderungen gehörten zu den Märzforderungen? Wähle alle aus.',
      ['Pressefreiheit', 'Vereins- und Versammlungsrecht', 'Verantwortliche Minister'],
      ['Wiedereinführung der Zensur', 'Mehr Vorrechte für den Adel'],
      'Kern waren Freiheitsrechte, Volksbewaffnung, verantwortliche Minister und ein deutsches Parlament.',
    ),
  ],
  [
    'ursachen',
    'Die Unruhen von 1848 hatten politische und soziale Wurzeln. Missernten und Teuerung trafen viele Familien hart.',
    cause(
      'Verbinde jede Ursache mit ihrer Folge.',
      [
        ['Missernten lassen Brot teuer werden', 'Hungerunruhen und Unmut wachsen'],
        ['In Paris stürzt im Februar der König', 'Der Funke der Revolution springt auf Deutschland über'],
        ['Zeitungen werden zensiert', 'Bürger fordern Pressefreiheit'],
        ['Liberale verlangen ein Parlament', 'Eine Nationalversammlung wird gewählt'],
      ],
      'Soziale Not, das Vorbild Frankreich und politische Unfreiheit bereiteten den Boden. Die Forderung nach einem Parlament führte zur Wahl.',
    ),
  ],
  [
    'karte-loesung',
    'Die Nationalversammlung stritt darüber, ob Österreich zum neuen Staat gehören sollte. Bei der „kleindeutschen“ Lösung blieb es außen vor.',
    map({
      mode: 'select',
      map: 'europa-1815',
      question: 'Tippe auf der Karte von 1815 an, welches Gebiet bei der kleindeutschen Lösung nicht zum neuen Staat gehört hätte, obwohl es Teil des Deutschen Bundes war.',
      regions: ['oesterreich', 'preussen', 'bayern', 'sachsen', 'hannover', 'baden'],
      targets: ['oesterreich'],
      names: true,
      window: [480, 660, 840, 1020],
      solution: 'Österreich (der Teil im Deutschen Bund)',
      explanation: 'Die kleindeutsche Lösung sah einen Staat unter preußischer Führung ohne Österreich vor, obwohl Teile Österreichs zum Deutschen Bund gehörten.',
    }),
    'klein-gross',
  ],
  [
    'klein-gross',
    'Die Abgeordneten suchten nach Grenzen für den neuen Staat. Österreich war ein Vielvölkerstaat mit vielen nichtdeutschen Ländern.',
    match(
      'Ordne jedem Begriff die Erklärung zu.',
      [
        ['Kleindeutsche Lösung', 'Staat ohne Österreich unter Preußen'],
        ['Großdeutsche Lösung', 'Staat mit den deutschen Teilen Österreichs'],
        ['Konstitutionelle Monarchie', 'Ein Monarch an die Verfassung gebunden'],
        ['Republik', 'Staat ohne Monarchen an der Spitze'],
      ],
      'Staat ohne jedes Parlament',
      'Klein- und großdeutsch beschreiben die Grenzen, Monarchie oder Republik die Staatsform.',
    ),
    'klein-gross',
  ],
  [
    'verfassung-kaesten',
    'Die Paulskirche entwarf 1849 einen Bundesstaat mit einem erblichen Oberhaupt und einem Parlament aus zwei Häusern. Sie galt nie in Kraft.',
    scheme({
      mode: 'place',
      question: 'Fülle das Schema der Reichsverfassung von 1849 aus.',
      scheme: RV1849,
      blanks: ['kaiser', 'minister', 'volkshaus', 'staaten', 'waehler'],
      distractors: ['Bundes-|versammlung', 'Kurfürsten'],
      solution: 'Kaiser, Reichsminister, Volkshaus, Staatenhaus, männliche Wähler',
      explanation: 'Der Kaiser ernennt die Minister und kann das Volkshaus auflösen. Die Wähler wählen das Volkshaus, die Staaten beschicken das Staatenhaus.',
    }),
    'rv1849',
  ],
  [
    'verfassung-pfeile',
    'In einer Verfassung bestimmen Pfeile, wer wen einsetzt, wählt oder auflöst. Das zeigt, wo die Macht liegt.',
    scheme({
      mode: 'arrows',
      question: 'Zeichne die fehlenden Pfeile in die Verfassung von 1849 ein: Wer wählt das Volkshaus? Wer ernennt die Minister?',
      scheme: {
        ...RV1849,
        relations: RV1849.relations!.map((r) =>
          r.to === 'volkshaus' && r.from === 'waehler' ? { ...r, missing: true } : r.to === 'minister' ? { ...r, missing: true } : r,
        ),
      },
      kinds: ['waehlt', 'ernennt', 'loest'],
      solution: 'Wähler wählen das Volkshaus; der Kaiser ernennt die Minister',
      explanation: 'Das Volkshaus wurde gewählt, die Minister ernannte der Kaiser. Die Minister mussten die Regierungshandlungen gegenzeichnen.',
    }),
    'rv1849',
  ],
  [
    'grundrechte',
    'Die Grundrechte standen am Anfang der Beratungen. Sie sollten die Bürger vor Eingriffen des Staates schützen.',
    match(
      'Ordne jedem Paragrafen seinen Inhalt zu.',
      [
        ['„Die Freiheit der Person ist unverletzlich.“', 'Schutz vor willkürlicher Haft'],
        ['„Der Adel als Stand ist aufgehoben.“', 'Gleiche Rechte für alle Stände'],
        ['„Die Preßfreiheit darf unter keinen Umständen […] durch vorbeugende Maaßregeln […] beschränkt […] werden.“', 'Keine Prüfung vor dem Druck'],
        ['„Jeder Deutsche hat volle Glaubens- und Gewissensfreiheit.“', 'Freie Religionswahl'],
      ],
      'Recht der Fürsten, Zeitungen zu prüfen',
      '§ 138 schützt die Person, § 137 hebt den Adelsstand auf, § 143 schützt die Presse, § 144 den Glauben.',
    ),
    'grundrechte-1849',
  ],
  [
    'ablehnung',
    'Im März 1849 wählte die Versammlung den preußischen König zum Kaiser der Deutschen. Eine Delegation reiste zu ihm nach Berlin.',
    mc(
      'Weshalb lehnte Friedrich Wilhelm IV. die Krone ab?',
      'Er wollte sie nicht ohne Zustimmung der Fürsten aus den Händen einer Volksversammlung nehmen',
      [
        'Er wollte den Titel Kaiser lieber erst nach einem Krieg gegen Frankreich tragen',
        'Er war mit der Reichsverfassung völlig einverstanden, aber zu krank zum Regieren',
        'Österreich hatte ihn bereits selbst zum Kaiser aller Deutschen gemacht',
      ],
      'Der König verlangte die Zustimmung der Fürsten und sah eine Krone aus der Revolution nicht als rechtmäßig an.',
    ),
    'krone-1849',
  ],
  [
    'scheitern',
    'Die Revolution scheiterte aus mehreren Gründen zugleich. Keiner allein erklärt den Ausgang.',
    classify(
      'Warum scheiterte die Revolution? Ordne jedem Punkt die passende Ursache zu.',
      ['Uneinigkeit der Revolutionäre', 'Stärke der alten Mächte'],
      [
        ['Liberale und Demokraten streiten über die Staatsform', 0],
        ['Fürsten verfügen weiter über Heer und Beamte', 1],
        ['Großdeutsche und Kleindeutsche streiten über Grenzen', 0],
        ['Preußische und sächsische Truppen schlagen Aufstände nieder', 1],
        ['Österreich und Preußen rufen ihre Abgeordneten zurück', 1],
      ],
      'Die Revolutionäre waren uneins. Die Fürsten behielten Heer und Verwaltung und entzogen der Versammlung 1849 die Unterstützung.',
    ),
  ],
  [
    'dresden',
    'Im Mai 1849 kam es in mehreren deutschen Staaten zu Aufständen. In Dresden errichteten die Aufständischen Barrikaden in der Innenstadt.',
    mc(
      'Worum ging es beim Dresdner Maiaufstand 1849?',
      'Um die Reichsverfassung, die der sächsische König ablehnte',
      [
        'Um die Rückkehr zu den Karlsbader Beschlüssen und zur Zensur',
        'Um den Anschluss Sachsens an das Königreich Preußen',
        'Um die Wiederherstellung des Heiligen Römischen Reiches',
      ],
      'Der König lehnte die Reichsverfassung ab. Die Aufständischen wollten sie verteidigen; ein Teil wollte darüber hinaus den König stürzen und eine Republik errichten.',
    ),
    'dresden',
  ],
  [
    'dresden-ablauf',
    'In Dresden kämpften Aufständische hinter Barrikaden gegen Truppen. Zu den Beteiligten gehörten auch Künstler.',
    sort(
      'Ordne die Vorgänge in Dresden im Mai 1849 (ältestes zuerst).',
      [
        'Der König lehnt die Reichsverfassung ab und der Aufstand bricht aus',
        'König und Minister verlassen die Stadt',
        'Eine provisorische Regierung führt die Aufständischen',
        'Sächsische und preußische Truppen schlagen den Aufstand nieder',
      ],
      'Der Aufstand begann am 3. Mai, der König floh am 4. Mai auf den Königstein, eine provisorische Regierung übernahm, bis Truppen bis zum 9. Mai siegten.',
    ),
    'dresden',
  ],
  [
    'flugschrift',
    'Flugschriften verbreiteten Forderungen schnell. Sie sind Quellen dafür, was Menschen damals wollten.',
    source({
      mode: 'text',
      question: 'Markiere, wo die Flugschrift Missstände beschreibt und wo sie Forderungen stellt.',
      source: example('Flugschrift an die Bürger', 1848),
      categories: ['Missstand', 'Forderung'],
      segments: [
        { text: 'Seit Jahren darf keine Zeitung ohne Erlaubnis drucken.', category: 'Missstand' },
        { text: 'Wir verlangen ein Parlament für alle Deutschen!', category: 'Forderung' },
        { text: 'Bürger unserer Stadt, lest dies und gebt es weiter.' },
        { text: 'Viele Familien können das teure Brot nicht bezahlen.', category: 'Missstand' },
        { text: 'Gebt uns Schwurgerichte und verantwortliche Minister!', category: 'Forderung' },
      ],
      solution: 'Missstände: Zensur, teures Brot. Forderungen: Parlament, Schwurgerichte, verantwortliche Minister.',
      explanation: 'Flugschriften verbanden oft Klage und Forderung, um Zustimmung zu gewinnen.',
    }),
  ],
  [
    'vormaerz-oder-revolution',
    'Als Vormärz bezeichnet man die Zeit vor den Märzereignissen von 1848. Danach folgte die Revolution mit offenen Kämpfen und Wahlen.',
    classify(
      'Ordne zu: Vormärz oder Revolutionsjahre 1848/49?',
      ['Vormärz (vor März 1848)', 'Revolution 1848/49'],
      [
        ['Die Julirevolution in Paris macht Liberalen Hoffnung', 0],
        ['In Berlin werden Barrikaden gebaut', 1],
        ['Tausende ziehen zum Hambacher Schloss', 0],
        ['Die Reichsverfassung wird verkündet', 1],
        ['Heine dichtet über die schlesischen Weber', 0],
        ['In Dresden wird für die Reichsverfassung gekämpft', 1],
      ],
      'Julirevolution 1830, Hambacher Fest 1832 und Weber-Gedicht 1844 liegen vor 1848. Barrikaden, Verfassung und Maiaufstand gehören zur Revolution.',
    ),
  ],
])

// ---------------------------------------------------------------------------
// Nationalismus, Liberalismus, Konservatismus (Begriffe und Positionen)
// ---------------------------------------------------------------------------
const IDEOLOGIEN = topic('ideologien', 'Liberalismus', [
  [
    'begriffe',
    'Im 19. Jahrhundert stritten Menschen darüber, wie Staat und Gesellschaft aussehen sollten. Dabei entstanden politische Richtungen mit eigenen Leitideen.',
    match(
      'Ordne jeder Richtung ihre Leitidee zu.',
      [
        ['Liberalismus', 'Freiheit des Einzelnen und eine Verfassung'],
        ['Konservatismus', 'Bewahren von Monarchie, Kirche und Ordnung'],
        ['Nationalismus', 'Ein Volk soll in einem eigenen Staat leben'],
        ['Demokratische Richtung', 'Herrschaft des ganzen Volkes mit Wahlrecht'],
      ],
      'Abschaffung jedes Privateigentums',
      'Liberale betonten Freiheitsrechte, Konservative die überlieferte Ordnung, Nationalisten den Nationalstaat, Demokraten die Volkssouveränität.',
    ),
  ],
  [
    'pressefreiheit',
    'Ein Streitpunkt war, ob Zeitungen alles drucken dürfen. Die Antworten hingen davon ab, wovor man sich mehr fürchtete.',
    classify(
      'Wer würde die Aussage eher vertreten?',
      ['Liberale', 'Konservative'],
      [
        ['Eine freie Presse hilft, Fehler der Regierung aufzudecken', 0],
        ['Ungeprüfte Schriften verwirren das Volk und stiften Unruhe', 1],
        ['Der Herrscher ist von Gott eingesetzt', 1],
        ['Gesetze sollen auch für die Regierung gelten', 0],
        ['Gewachsene Ordnung soll man nicht leichtfertig ändern', 1],
        ['Jeder soll seinen Beruf frei wählen können', 0],
      ],
      'Liberale setzten auf freie Meinung, Rechtsstaat und freie Wirtschaft. Konservative auf Herkommen, Gottesgnadentum und Ordnung.',
    ),
  ],
  [
    'volkssouveraenitaet',
    'Wer soll die höchste Gewalt im Staat haben? Um diese Frage kreisen mehrere Fachbegriffe des 19. Jahrhunderts.',
    match(
      'Ordne jedem Begriff seine Bedeutung zu.',
      [
        ['Volkssouveränität', 'Die Staatsgewalt geht vom Volk aus'],
        ['Gottesgnadentum', 'Der Herrscher leitet sein Amt von Gott ab'],
        ['Verfassung', 'Grundgesetz, das auch die Regierung bindet'],
        ['Nationalstaat', 'Ein Staat für die Angehörigen einer Nation'],
      ],
      'Die höchste Gewalt liegt allein beim Adel',
      'Volkssouveränität und Gottesgnadentum begründen Herrschaft gegensätzlich. Die Verfassung bindet sie, der Nationalstaat fasst eine Nation zusammen.',
    ),
  ],
  [
    'beispiele',
    'Die Leitideen zeigten sich in konkreten Forderungen. Ein Ereignis oder Beschluss kann zu einer Richtung passen.',
    classify(
      'Zu welcher Richtung passt der Beschluss am besten?',
      ['Liberalismus', 'Konservatismus', 'Nationalismus'],
      [
        ['Ein Gesetz erlaubt die freie Berufswahl', 0],
        ['Die Fürsten verbieten kritische Vereine zum Schutz der Ordnung', 1],
        ['Studenten fordern ein einiges Vaterland aller Deutschen', 2],
        ['Eine Verfassung begrenzt die Macht des Königs', 0],
        ['Ein Herrscher beruft sich auf sein Erbrecht gegen ein Parlament', 1],
        ['Ein Lied preist die Sprache als Band aller Deutschen', 2],
      ],
      'Liberalismus begrenzt Macht und öffnet die Wirtschaft, Konservatismus schützt die Ordnung, Nationalismus betont die gemeinsame Nation.',
    ),
  ],
  [
    'arndt',
    'Ernst Moritz Arndt schrieb 1813, als Napoleon über Deutschland herrschte, ein Lied. Es wurde in der Nationalbewegung oft gesungen.',
    quote(
      'Was sagt dieser Liedanfang über die Nation aus?',
      'Was ist des Deutschen Vaterland? […] O nein, o nein! sein Vaterland muß größer sein […]',
      'Ernst Moritz Arndt, „Des Deutschen Vaterland“, 1813',
      'Das Vaterland ist größer als jeder einzelne Staat',
      [
        'Das Vaterland ist genau das Königreich Preußen',
        'Das Vaterland ist jeweils das Land, in dem man geboren wurde',
        'Das Vaterland gibt es erst nach einem Krieg gegen die Schweiz',
      ],
      'Arndt fragt nach Preußen, Schwaben und anderen Ländern und antwortet, das Vaterland müsse größer sein.',
    ),
    'arndt',
  ],
  [
    'arndt-zunge',
    'Das Lied beantwortet seine Frage schließlich selbst. Dabei spielt die Sprache eine wichtige Rolle.',
    source({
      mode: 'evidence',
      question: 'Markiere die Stelle, an der das Lied die Grenzen des Vaterlandes nach der Sprache bestimmt.',
      source: original('Ernst Moritz Arndt', 'Des Deutschen Vaterland', 1813, 'Strophe 6, Allgemeines Deutsches Kommersbuch'),
      statement: 'Die Nation wird durch die Sprache bestimmt.',
      segments: [
        { text: 'So weit die deutsche Zunge klingt', evidence: true },
        { text: 'und Gott im Himmel Lieder singt:' },
        { text: 'Das soll es sein!' },
      ],
      solution: 'So weit die deutsche Zunge klingt',
      explanation: '„Zunge“ bedeutet Sprache. Die Nation reicht demnach so weit wie das Deutsche.',
    }),
    'arndt',
  ],
  [
    'arndt-feind',
    'Lieder können verbinden und zugleich abgrenzen. Arndts Lied entstand im Krieg gegen Napoleons Frankreich.',
    mc(
      'In Arndts Lied heißt es, „jeder Franzmann“ sei ein Feind. Was zeigt das über manchen Nationalismus?',
      'Er kann Zusammenhalt schaffen, indem er andere Völker zu Feinden erklärt',
      [
        'Er war immer ein Bündnis aller europäischen Völker gegen die Fürsten',
        'Er hatte mit dem Krieg gegen Napoleon überhaupt nichts zu tun',
        'Er forderte die Aufnahme Frankreichs in den Deutschen Bund',
      ],
      'Die Abgrenzung von den Franzosen stammt aus der Zeit der Befreiungskriege. Sie zeigt eine ausgrenzende Seite des Nationalismus.',
    ),
  ],
  [
    'perspektive',
    'Ein Fürst, ein Student und ein Unternehmer sahen dieselbe Zeit verschieden. Jeder dachte an seine eigenen Sorgen.',
    match(
      'Wer denkt so? Ordne zu.',
      [
        ['Fürst eines Kleinstaats', 'Mein Thron gerät in Gefahr, wenn das Volk mitregiert'],
        ['Student', 'Wir wollen ein Vaterland und Freiheit'],
        ['Unternehmer', 'Zölle an jeder Grenze behindern den Handel'],
        ['Zensurbeamter', 'Ohne meine Prüfung darf nichts gedruckt werden'],
      ],
      'Bauern sollen wieder Frondienste leisten',
      'Fürsten fürchteten um ihre Macht, Studenten hofften auf Einheit, Unternehmer wollten freien Handel, Zensoren überwachten die Presse.',
    ),
  ],
  [
    'wartburg',
    'Im Oktober 1817 trafen sich Studenten auf der Wartburg bei Eisenach. Sie erinnerten an die Reformation und an die Völkerschlacht bei Leipzig.',
    mc(
      'Wofür stand die Burschenschaft um 1817 vor allem?',
      'Für nationale Einheit und politische Freiheit',
      [
        'Für die Rückkehr zur Herrschaft Napoleons',
        'Für die Stärkung der Kleinstaaten',
        'Für die Abschaffung der Universitäten',
      ],
      'Viele Burschenschafter hatten in den Befreiungskriegen gekämpft und wollten ein einiges, freies Vaterland.',
    ),
  ],
  [
    'ursache-folge',
    'Ideen wirken nicht für sich allein. Sie treffen auf Erfahrungen und lösen Reaktionen aus.',
    cause(
      'Verbinde Ursache und Folge.',
      [
        ['Die Fürsten verweigern Mitbestimmung', 'Liberale verlangen Verfassungen'],
        ['Die Kleinstaaterei hemmt Handel und Verkehr', 'Kaufleute unterstützen Einheit'],
        ['Die Französische Revolution erschreckt viele Herrscher', 'Konservative betonen Ordnung und Tradition'],
        ['Napoleon herrscht über viele deutsche Gebiete', 'Nationalgefühl wächst im Widerstand'],
      ],
      'Fehlende Rechte, Handelshemmnisse, Revolutionsfurcht und Fremdherrschaft bereiteten je einer Richtung den Boden.',
    ),
  ],
  [
    'quellentext-position',
    'Ein kurzer Text zeigt oft, welche Richtung sein Verfasser vertritt. Achte auf Forderung und Begründung.',
    source({
      mode: 'text',
      question: 'Markiere, was zur liberalen und was zur konservativen Haltung passt.',
      source: example('Leserbriefe an eine Zeitung', 1847),
      categories: ['liberal', 'konservativ'],
      segments: [
        { text: 'Die Gesetze soll eine gewählte Vertretung mitbeschließen.', category: 'liberal' },
        { text: 'Unsere Väter haben gut unter ihrem Fürsten gelebt, das soll so bleiben.', category: 'konservativ' },
        { text: 'Herr Verleger, ich grüße Sie höflich.' },
        { text: 'Jeder muss frei sagen dürfen, was er für falsch hält.', category: 'liberal' },
        { text: 'Zu viele Neuerungen bringen nur Unruhe ins Land.', category: 'konservativ' },
      ],
      solution: 'liberal: Mitbeschließen, frei sagen; konservativ: Fürst wie früher, keine Neuerungen.',
      explanation: 'Liberale forderten Mitbestimmung und Meinungsfreiheit, Konservative verteidigten die gewohnte Ordnung.',
    }),
  ],
  [
    'verfassung-idee',
    'Liberale wollten die Macht des Monarchen an Regeln binden. Ein Beispiel ist die Reichsverfassung von 1849.',
    mc(
      'Was entspricht der Idee der konstitutionellen Monarchie?',
      'Der König bleibt, ist aber an eine Verfassung gebunden',
      [
        'Der König herrscht ohne jede Einschränkung',
        'Der Monarch wird abgeschafft und das Volk regiert allein',
        'Der König ist nur noch Oberhaupt der Kirche',
      ],
      'In der konstitutionellen Monarchie gibt es weiter einen König, aber eine Verfassung begrenzt seine Macht.',
    ),
  ],
  [
    'heute',
    'Manche Ideen des 19. Jahrhunderts begegnen uns noch heute. Ihr Sinn hat sich aber verändert.',
    multi(
      'Welche heutigen Rechte gehen auf liberale Forderungen zurück? Wähle alle aus.',
      ['Meinungsfreiheit', 'Versammlungsfreiheit', 'Gleichheit vor dem Gesetz'],
      ['Vorrechte für den Adel', 'Zensur vor dem Druck'],
      'Meinungs-, Versammlungsfreiheit und Rechtsgleichheit sind liberale Grundrechte. Vorrechte und Vorzensur lehnten Liberale ab.',
    ),
  ],
  [
    'ideen-zeit',
    'Die Ideen entstanden nicht gleichzeitig mit ihren Erfolgen. Manche Forderung wurde erst Jahrzehnte später erfüllt.',
    timeline({
      mode: 'place',
      question: 'Lege die Ereignisse auf den Zeitstrahl.',
      axis: { min: 1785, max: 1855, step: 1, tickStep: 10 },
      events: [
        { label: 'Französische Revolution beginnt', year: 1789, tolerance: 3 },
        { label: 'Arndt schreibt sein Vaterlandslied', year: 1813, tolerance: 4 },
        { label: 'Hambacher Fest', year: 1832, tolerance: 4 },
        { label: 'Grundrechte der Paulskirche', year: 1848, tolerance: 4 },
      ],
      solution: '1789 Revolution, 1813 Arndt, 1832 Hambacher Fest, 1848 Grundrechte',
      explanation: 'Die Revolution in Frankreich 1789 verbreitete Ideen von Freiheit und Nation, die in Deutschland 1813, 1832 und 1848 wirkten.',
    }),
  ],
  [
    'fragen-zuordnen',
    'Eine Position lässt sich an ihrer Antwort auf wenige Fragen erkennen. Die Fragen betreffen Herrschaft, Recht und Nation.',
    classify(
      'Wer antwortet so: Demokrat oder Konservativer?',
      ['Demokrat', 'Konservativer'],
      [
        ['Alle Männer sollen wählen dürfen, ob reich oder arm', 0],
        ['Kirche und Thron gehören untrennbar zusammen', 1],
        ['Die höchste Gewalt liegt beim Volk', 0],
        ['Der König herrscht von Gottes Gnaden', 1],
        ['Adelsvorrechte sollen fallen', 0],
      ],
      'Demokraten forderten Volkssouveränität und breites Wahlrecht. Konservative verteidigten die Monarchie von Gottes Gnaden und die Kirche.',
    ),
  ],
])

// ---------------------------------------------------------------------------
// Quellen: politisches Lied, Lyrik, Denkmal
// ---------------------------------------------------------------------------
const WEBER_STROPHE = [
  'Ein Fluch dem König, dem König der Reichen,',
  'Den unser Elend nicht konnte erweichen,',
  'Der den letzten Groschen von uns erpreßt,',
  'Und uns wie Hunde erschießen läßt –',
]

const QUELLEN = topic('quellen-lied-denkmal', 'Politisches Lied', [
  [
    'quellenart',
    'Lieder, Gedichte und Denkmäler sprechen auf unterschiedliche Weise zu Menschen. Jede Quellenart braucht eigene Fragen.',
    match(
      'Ordne jeder Quellenart die passende Untersuchungsfrage zu.',
      [
        ['Politisches Lied', 'Wer sang es, bei welchem Anlass und zu welcher Melodie?'],
        ['Politisches Gedicht', 'Welche Bilder und Wörter wecken Gefühle?'],
        ['Denkmal', 'Wer ließ es errichten und woran soll es erinnern?'],
        ['Karikatur', 'Was wird übertrieben, und gegen wen richtet sich der Spott?'],
      ],
      'Wie wurden die Zahlen der Tabelle erhoben?',
      'Die Fragen zielen auf Sprecher, Anlass, Mittel und Absicht.',
    ),
  ],
  [
    'zeitebenen',
    'Ein Denkmal verbindet verschiedene Zeiten. Die erinnerten Ereignisse, die Errichtung und das Heute liegen oft weit auseinander.',
    timeline({
      mode: 'place',
      question: 'Lege die drei Zeitebenen des Völkerschlachtdenkmals auf den Zeitstrahl.',
      axis: { min: 1800, max: 2030, step: 1, tickStep: 50 },
      events: [
        { label: 'Schlacht bei Leipzig', year: 1813, tolerance: 8 },
        { label: 'Einweihung des Denkmals', year: 1913, tolerance: 8 },
        { label: 'Gedenken zum 200. Jahrestag', year: 2013, tolerance: 8 },
      ],
      solution: '1813 Schlacht, 1913 Einweihung, 2013 Gedenken',
      explanation: 'Erinnert wird an 1813, errichtet wurde das Denkmal zum 100. Jahrestag 1913, und auch 2013 wurde an die Schlacht gedacht.',
    }),
    'vsd',
  ],
  [
    'denkmal-bild',
    'Das Niederwalddenkmal am Rhein wurde 1877 bis 1883 errichtet. Es erinnert an die Reichsgründung nach dem Krieg von 1870/71.',
    source({
      mode: 'image',
      question: 'Deute die markierten Teile des Niederwalddenkmals.',
      source: original('Kreuzschnabel (Foto)', 'Niederwalddenkmal bei Rüdesheim', 2018, 'Wikimedia Commons, CC BY-SA 3.0'),
      image: {
        src: '/history/ge-k8-niederwalddenkmal.jpg',
        alt: 'Foto eines großen Denkmals: oben eine Figur mit erhobenem Arm, darunter ein Bronzefries und eine Steintafel an einer Mauer, davor breite Treppen.',
        attribution: 'Foto: Kreuzschnabel, CC BY-SA 3.0, Wikimedia Commons',
        width: 960,
        height: 720,
      },
      points: [
        { x: 56, y: 16, meaning: 'Germania als Sinnbild der geeinten Nation' },
        { x: 43, y: 45, meaning: 'Fries mit Kaiser, Fürsten und Heerführern' },
        { x: 55, y: 63, meaning: 'Inschrift, die Worte für die Nachwelt festhält' },
      ],
      distractors: ['Grabmal eines einzelnen Dichters', 'Denkmal für die Opfer der Revolution von 1848'],
      solution: 'Figur: Germania; Fries: Kaiser mit Fürsten; Tafel: Inschrift',
      explanation: 'Oben hält Germania die Reichskrone, der Fries zeigt Kaiser Wilhelm I. mit Fürsten und Heerführern, die Inschrift hält Worte für die Nachwelt fest.',
    }),
    'nwd',
  ],
  [
    'denkmal-absicht',
    'Denkmäler sind keine neutralen Berichte. Auftraggeber wollen mit ihnen eine Sicht der Geschichte festigen.',
    multi(
      'Das Niederwalddenkmal zeigt Germania mit Krone und Schwert. Welche Aussagen sind angemessen? Wähle alle aus.',
      ['Es feiert die Gründung des Kaiserreichs', 'Es verherrlicht auch den militärischen Sieg', 'Es zeigt die Sicht der Erbauer, nicht aller Zeitgenossen'],
      ['Es ist ein neutraler Augenzeugenbericht', 'Es wurde zur Zeit der Völkerschlacht errichtet'],
      'Denkmäler deuten: Dieses feiert Reich und Sieg aus Sicht seiner Erbauer.',
    ),
    'nwd',
  ],
  [
    'gedanken',
    'Das Volkslied „Die Gedanken sind frei“ entstand wohl schon vor 1800. Es wurde auf Flugblättern und später in Liederbüchern verbreitet.',
    quote(
      'Was behauptet diese Strophe?',
      'Und sperrt man mich ein im finsteren Kerker, das alles sind rein vergebliche Werke […]',
      '„Die Gedanken sind frei“, Volkslied',
      'Haft kann den Körper, aber nicht die Gedanken gefangen halten',
      [
        'Im Kerker darf man ohne Gefahr laut singen',
        'Gefangene haben das Recht auf ein Gerichtsverfahren',
        'Die Gedankenfreiheit steht unter dem Schutz des Kaisers',
      ],
      'Die Strophe setzt die innere Freiheit gegen die äußere Gewalt.',
    ),
    'gedanken',
  ],
  [
    'gedanken-wirkung',
    'Ein Lied kann seine Bedeutung je nach Lage ändern. Unter der Zensur wurde dieses Lied auch als Widerspruch verstanden.',
    source({
      mode: 'evidence',
      question: 'Markiere die Stellen, die zeigen, warum keine Zensur die Gedanken erfassen kann.',
      source: original('Volkslied', 'Die Gedanken sind frei', 1842, 'Strophe 1'),
      statement: 'Gedanken lassen sich nicht kontrollieren.',
      segments: [
        { text: 'Die Gedanken sind frei,' },
        { text: 'wer kann sie erraten,', evidence: true },
        { text: 'sie fliehen vorbei wie nächtliche Schatten.', evidence: true },
        { text: 'Kein Mensch kann sie wissen, kein Jäger erschießen,', evidence: true },
        { text: 'es bleibet dabei:' },
      ],
      solution: 'wer kann sie erraten; sie fliehen vorbei; Kein Mensch kann sie wissen, kein Jäger erschießen',
      explanation: 'Was niemand erraten, festhalten oder wissen kann, lässt sich auch nicht verbieten.',
    }),
    'gedanken',
  ],
  [
    'weber-quelle',
    'Heinrich Heine veröffentlichte 1844 ein Gedicht über die schlesischen Weber. Kurz zuvor hatte es in Schlesien Hungerunruhen gegeben.',
    source({
      mode: 'evidence',
      question: 'Markiere die Zeile, die dem König vorwirft, gewaltsam gegen die Weber vorgehen zu lassen.',
      source: original('Heinrich Heine', 'Die schlesischen Weber', 1844, 'Strophe 3 (Wikisource)'),
      statement: 'Der König lässt auf die Weber schießen.',
      segments: WEBER_STROPHE.map((text, i) => (i === 3 ? { text, evidence: true } : { text })),
      solution: 'Und uns wie Hunde erschießen läßt',
      explanation: 'Die letzte Zeile der Strophe benennt die Gewalt. Heine klagt Not und Härte an.',
    }),
    'weber',
  ],
  [
    'weber-absicht',
    'Heines Weber-Gedicht endet in jeder Strophe mit dem Ruf „Wir weben“. Dieses Wiederholen ahmt den Takt der Arbeit am Webstuhl nach.',
    mc(
      'Die Weber weben ein „Leichentuch“ für Deutschland. Was will das Bild ausdrücken?',
      'Die bestehende Ordnung steht vor ihrem Ende',
      [
        'Die Weber wollen ihr Handwerk auf Totenwäsche umstellen',
        'Deutschland ist bereits durch eine Krankheit entvölkert',
        'Die Weber verkaufen ihre Ware lieber ins Ausland',
      ],
      'Das Leichentuch ist ein Sinnbild: Die Weber sagen der alten Ordnung den Untergang an.',
    ),
  ],
  [
    'wacht',
    '1840 wurde in Frankreich laut der Rhein als Grenze verlangt. Diese Rheinkrise ließ in den deutschen Staaten viele Lieder und Gedichte entstehen.',
    quote(
      'Welche Haltung drückt der Anfang dieses Lieds aus?',
      'Es braust ein Ruf wie Donnerhall, […] Zum Rhein, zum Rhein, zum deutschen Rhein! Wer will des Stromes Hüter sein?',
      'Max Schneckenburger, „Die Wacht am Rhein“, 1840',
      'Zur Verteidigung des Rheins gegen Frankreich aufrufen',
      [
        'Frankreich die Hand zur Freundschaft reichen',
        'Die Rheinschifffahrt für alle Völker öffnen',
        'Zur Auswanderung über den Rhein raten',
      ],
      'Das Lied ruft zur Wacht am Rhein, also zur Verteidigung gegen französische Ansprüche.',
    ),
    'wacht',
  ],
  [
    'lied-absicht',
    'Ein Lied der Nationalbewegung hat oft Sprecher, Adressaten und eine Absicht. Diese drei lassen sich unterscheiden.',
    classify(
      'Die „Wacht am Rhein“: Ordne die Angaben zu.',
      ['Sprecher', 'Adressaten', 'Absicht'],
      [
        ['Ein Dichter aus Württemberg', 0],
        ['Die deutsche Bevölkerung', 1],
        ['Zur Verteidigung des Rheins mobilisieren', 2],
        ['Alle, die das Lied hören und mitsingen', 1],
        ['Zusammenhalt gegen einen Gegner wecken', 2],
      ],
      'Schneckenburger schrieb 1840 das Gedicht; es richtete sich an die Deutschen und sollte sie einen und mobilisieren.',
    ),
    'wacht',
  ],
  [
    'deutschlandlied-reihenfolge',
    'Das Deutschlandlied wurde in verschiedenen Staaten unterschiedlich gebraucht. Erst spät erhielt es einen festen Rang.',
    sort(
      'Ordne die Stationen des Deutschlandliedes (ältestes zuerst).',
      [
        'Hoffmann dichtet das Lied auf Helgoland',
        'Reichspräsident Ebert erklärt es zur Nationalhymne',
        'Die Bundesrepublik bestimmt die dritte Strophe für staatliche Anlässe',
        'Nach der Einheit wird die dritte Strophe Nationalhymne',
      ],
      '1841 entsteht das Lied, 1922 macht es Ebert zur Hymne, 1952 wird die dritte Strophe für offizielle Anlässe festgelegt, 1991 gilt sie als Nationalhymne.',
    ),
    'hymne',
  ],
  [
    'maas-memel',
    'Das Lied der Deutschen hat drei Strophen und eine ältere Melodie. Nicht alles davon wird heute gleich gebraucht.',
    match(
      'Was trifft auf den jeweiligen Teil des Deutschlandliedes zu? Ordne zu.',
      [
        ['„Von der Maas bis an die Memel“', 'Grenzangaben, die nicht zum heutigen Staat passen'],
        ['„Einigkeit und Recht und Freiheit“', 'Beginn der heutigen Nationalhymne'],
        ['Melodie von Joseph Haydn', 'Ursprünglich als Hymne für einen Kaiser komponiert'],
      ],
      'Erst nach 1991 hinzugedichtet',
      'Die erste Strophe wurde später nationalistisch gebraucht; Hymne ist allein die dritte. Haydn hatte die Melodie für den österreichischen Kaiser geschrieben.',
    ),
    'hymne',
  ],
  [
    'karte-denkmaeler',
    'Denkmäler stehen an Orten, die zur erinnerten Geschichte passen sollen. Manche liegen weit von den Ereignissen entfernt.',
    map({
      mode: 'select',
      map: 'mitteleuropa',
      question: 'An welchem Ort fand die Schlacht statt, an die das Völkerschlachtdenkmal erinnert?',
      places: ['leipzig', 'koeln', 'hamburg', 'wien'],
      targets: ['leipzig'],
      names: true,
      solution: 'Leipzig',
      explanation: 'Das Denkmal steht in Leipzig, wo 1813 die Völkerschlacht stattfand.',
    }),
    'vsd',
  ],
  [
    'weber-fluch',
    'Heines Gedicht lässt die Weber selbst sprechen. In drei Strophen richtet sich ihr Zorn jeweils gegen eine andere Macht.',
    multi(
      'Wen oder was verfluchen die Weber in Heines Gedicht? Wähle alle aus.',
      ['Gott', 'Den König', 'Das falsche Vaterland'],
      ['Die Nachbarländer', 'Die Studenten'],
      'Die Strophen beginnen mit „Ein Fluch dem Gotte“, „dem König“ und „dem falschen Vaterlande“.',
    ),
    'weber',
  ],
  [
    'quelle-darstellung',
    'Eine Quelle stammt aus der untersuchten Zeit. Eine Darstellung blickt später auf diese Zeit zurück und erklärt sie.',
    classify(
      'Du untersuchst die Revolution von 1848. Quelle oder Darstellung?',
      ['Quelle', 'Darstellung'],
      [
        ['Ein Flugblatt aus dem März 1848', 0],
        ['Das Buch einer Historikerin von 2015', 1],
        ['Ein Tagebuch eines Barrikadenkämpfers', 0],
        ['Ein heutiger Lexikonartikel', 1],
        ['Eine Karikatur aus dem Jahr 1849', 0],
        ['Ein Erklärvideo aus unserer Zeit', 1],
      ],
      'Flugblatt, Tagebuch und Karikatur entstanden damals. Buch, Lexikon und Video sind spätere Deutungen.',
    ),
  ],
  [
    'hermann',
    'Das Hermannsdenkmal bei Detmold wurde 1838 bis 1875 gebaut. Ein Denkmal lässt sich nach mehreren Zeitebenen befragen.',
    match(
      'Ordne jeder Ebene die passende Angabe zum Hermannsdenkmal zu.',
      [
        ['Erinnertes Ereignis', 'Germanen besiegen im Jahr 9 ein römisches Heer'],
        ['Zeit der Errichtung', 'Man sucht ein Sinnbild für nationale Einigkeit'],
        ['Gegenwart', 'Besucher und Forschung prüfen den Mythos kritisch'],
      ],
      'Die Römer errichten das Denkmal zum Dank',
      'Erinnert wird an die Varusschlacht, errichtet wurde es aus dem Geist des 19. Jahrhunderts, heute fragt man nach dem Mythos.',
    ),
  ],
])

// ---------------------------------------------------------------------------
// Reichsgründung und Kaiserreich: Verfassung, Machtverteilung, Obrigkeit und Modernität
// ---------------------------------------------------------------------------
const KAISERREICH = topic('kaiserreich', 'Deutsches Kaiserreich', [
  [
    'verfassung-kaesten',
    'Die Verfassung von 1871 gab dem Reich eine Volksvertretung und eine Vertretung der Einzelstaaten. Nicht alle Teile wurden vom Volk gewählt.',
    scheme({
      mode: 'place',
      question: 'Fülle das Verfassungsschema von 1871 aus.',
      scheme: RV1871,
      blanks: ['kaiser', 'kanzler', 'bundesrat', 'reichstag', 'waehler'],
      distractors: ['Reichs-|präsident', 'Volkshaus'],
      solution: 'Kaiser, Reichskanzler, Bundesrat, Reichstag, Männer ab 25',
      explanation: 'Der Kaiser ernennt den Kanzler, die Staaten entsenden den Bundesrat, die Männer ab 25 wählen den Reichstag. Der Bundesrat konnte ihn mit Zustimmung des Kaisers auflösen.',
    }),
    'rv1871',
  ],
  [
    'verfassung-pfeile',
    'Wer ein Amt vergibt, hat Einfluss. Die Pfeile zeigen, wer 1871 wen wählte und ernannte.',
    scheme({
      mode: 'arrows',
      question: 'Zeichne ein: Wer ernennt den Reichskanzler, wer wählt den Reichstag?',
      scheme: {
        ...RV1871,
        relations: RV1871.relations!.map((r) =>
          (r.from === 'kaiser' && r.to === 'kanzler') || r.from === 'waehler' ? { ...r, missing: true } : r,
        ),
      },
      kinds: ['waehlt', 'ernennt'],
      solution: 'Der Kaiser ernennt den Kanzler, die Männer wählen den Reichstag',
      explanation: 'Der Kanzler hing vom Vertrauen des Kaisers ab, nicht vom Reichstag. Den Reichstag wählten Männer ab 25 Jahren.',
    }),
    'rv1871',
  ],
  [
    'verfassung-teile',
    'Die Verfassung mischte demokratische und obrigkeitliche Elemente. Nicht alle Organe entstanden durch Wahlen.',
    classify(
      'Gewählt oder nicht gewählt: Wie kam das Organ 1871 zustande?',
      ['vom Volk direkt gewählt', 'nicht vom Volk gewählt'],
      [
        ['Reichstag', 0],
        ['Kaiser', 1],
        ['Reichskanzler', 1],
        ['Bundesrat', 1],
      ],
      'Nur der Reichstag ging aus allgemeinen, direkten und geheimen Wahlen hervor (Art. 20). Die Wahl war den Männern ab 25 vorbehalten.',
    ),
  ],
  [
    'art20',
    'Die Verfassung regelt in Artikel 20, wie der Reichstag gewählt wird. Für die damalige Zeit war das ein weitgehendes Recht.',
    quote(
      'Was sagt Artikel 20 über die Wahl?',
      'Der Reichstag geht aus allgemeinen und direkten Wahlen mit geheimer Abstimmung hervor.',
      'Verfassung des Deutschen Reiches, 16.4.1871, Art. 20',
      'Die Wähler wählen ihre Abgeordneten selbst und geheim',
      [
        'Die Abgeordneten werden vom Kaiser ernannt',
        'Die Stimmen werden öffentlich und nach Stand abgegeben',
        'Nur die Fürsten dürfen die Abgeordneten bestimmen',
      ],
      '„Direkt“ heißt ohne Wahlmänner, „geheim“ schützt vor Druck. Frauen durften nicht wählen.',
    ),
  ],
  [
    'art11',
    'Artikel 11 regelt die Stellung des Kaisers nach außen. Krieg und Frieden waren besonders wichtig.',
    source({
      mode: 'evidence',
      question: 'Markiere die Aufgabe, die den Kaiser über Krieg entscheiden lässt.',
      source: original('Verfassung des Deutschen Reiches', 'Art. 11 Abs. 1', 1871, 'documentArchiv.de'),
      statement: 'Der Kaiser erklärt im Namen des Reichs Krieg.',
      segments: [
        { text: 'Der Kaiser hat das Reich völkerrechtlich zu vertreten,' },
        { text: 'im Namen des Reichs Krieg zu erklären und Frieden zu schließen,', evidence: true },
        { text: 'Bündnisse und andere Verträge mit fremden Staaten einzugehen,' },
        { text: 'Gesandte zu beglaubigen und zu empfangen.' },
      ],
      solution: 'im Namen des Reichs Krieg zu erklären und Frieden zu schließen',
      explanation: 'Für die Kriegserklärung brauchte der Kaiser die Zustimmung des Bundesrats, außer bei einem Angriff. Der Reichstag hatte bei der Kriegserklärung kein Mitspracherecht.',
    }),
  ],
  [
    'proklamation-bild',
    'Anton von Werner malte die Kaiserproklamation in Versailles 1885, vierzehn Jahre nach dem Ereignis. Das Gemälde setzt manche Personen besonders in Szene.',
    source({
      mode: 'image',
      question: 'Deute die markierten Stellen im Gemälde.',
      source: original('Anton von Werner', 'Die Proklamation des Deutschen Kaiserreiches, 3. Fassung', 1885, 'Gemälde, Wikimedia Commons, gemeinfrei'),
      image: {
        src: '/history/ge-k8-kaiserproklamation.jpg',
        alt: 'Gemälde eines Saals mit hohen Fenstern: links Männer in Uniform auf Stufen, in der Mitte einer in weißer Uniform, rechts viele Männer, die Helme und Säbel hochhalten, oben Fahnen.',
        attribution: 'Anton von Werner, 1885, gemeinfrei',
        width: 960,
        height: 711,
      },
      points: [
        { x: 33, y: 77, meaning: 'Der neue Kaiser steht erhöht auf Stufen' },
        { x: 59, y: 69, meaning: 'Bismarck ist durch die weiße Uniform hervorgehoben' },
        { x: 88, y: 43, meaning: 'Offiziere jubeln mit erhobenen Säbeln' },
        { x: 16, y: 13, meaning: 'Fahnen zeigen die Rolle des Militärs' },
      ],
      distractors: ['Abgeordnete stimmen über ein Gesetz ab', 'Bürger aus den Städten überreichen Blumen'],
      solution: 'Kaiser auf Stufen, Bismarck in Weiß, jubelnde Offiziere, Fahnen',
      explanation: 'Das Bild ist inszeniert: Es zeigt Fürsten und Militär, Abgeordnete und Bürger spielen keine Rolle. Bismarck trug 1871 in Wahrheit keine weiße, sondern eine blaue Uniform.',
    }),
    'versailles',
  ],
  [
    'proklamation-deutung',
    'Anton von Werner erlebte die Zeremonie in Versailles mit und malte sie später mehrmals. Die Aufträge dafür kamen von Fürsten und vom preußischen Staat.',
    mc(
      'Das bekannte Gemälde der Kaiserproklamation von 1871 entstand 1885. Was muss man beachten, wenn man es als Quelle nutzt?',
      'Es ist eine nachträglich gestaltete Sicht mit Hervorhebungen',
      [
        'Es zeigt den Ablauf genau so, wie eine Kamera ihn festgehalten hätte',
        'Es entstand heimlich und gegen den Willen des Königshauses',
        'Es gibt die Sicht der Abgeordneten wieder, die damals abstimmten',
      ],
      'Der Maler hat komponiert und hervorgehoben. Die Personen sind sogar in dem Alter dargestellt, das sie 1885 hatten.',
    ),
    'versailles',
  ],
  [
    'proklamation-abweichungen',
    'Werners Fassung von 1885 war ein Geschenk der Familie Hohenzollern an Bismarck zu seinem 70. Geburtstag. Ein solcher Anlass beeinflusst, was ein Bild betont.',
    multi(
      'Anton von Werner malte die Kaiserproklamation 1885 neu. Worin weicht diese Fassung von der Feier 1871 ab? Wähle alle aus.',
      ['Bismarck trug damals eine blaue Uniform, keine weiße', 'Kriegsminister Roon war in Wahrheit nicht dabei', 'Die Personen sehen so alt aus wie 1885'],
      ['Die Feier fand in Wahrheit in Berlin statt', 'Wilhelm I. war selbst nicht anwesend'],
      'Der Maler setzte Bismarck in Weiß in den Blick und fügte Roon ein. Ort und Anwesenheit des Kaisers stimmen.',
    ),
    'versailles',
  ],
  [
    'modern-obrigkeit',
    'Das Kaiserreich wird oft als widersprüchlich beschrieben. Manches war für die Zeit modern, anderes stand der Mitbestimmung entgegen.',
    classify(
      'Modern oder obrigkeitsstaatlich? Ordne zu.',
      ['eher modern', 'eher obrigkeitsstaatlich'],
      [
        ['Allgemeines Wahlrecht für Männer zum Reichstag', 0],
        ['Einheitliche Währung Mark', 0],
        ['Kanzler vom Kaiser abhängig', 1],
        ['Hohes Ansehen des Militärs in der Gesellschaft', 1],
        ['Ausbau von Industrie und Wissenschaft', 0],
        ['Dreiklassenwahlrecht in Preußen', 1],
      ],
      'Reichstagswahl, Mark und Industrie wiesen nach vorn. Abhängiger Kanzler, Militarismus und das preußische Dreiklassenwahlrecht begrenzten die Mitbestimmung.',
    ),
  ],
  [
    'vergleich-verfassungen',
    'Die Verfassungen von 1849 und 1871 sahen beide einen Kaiser vor. Sie unterschieden sich aber bei den Rechten.',
    multi(
      'Was unterscheidet die Verfassung von 1871 von der der Paulskirche? Wähle alle aus.',
      ['1871 fehlt ein Katalog von Grundrechten', '1871 geht vor allem auf Verträge der Fürsten und Regierungen zurück', '1871 gibt es statt eines Staatenhauses den Bundesrat'],
      ['1871 gibt es keinen Kaiser mehr', '1871 gibt es kein gewähltes Parlament'],
      'Die Reichsverfassung von 1871 enthielt keine Grundrechte, sie stützte sich auf die Regierungen und den Bundesrat. Kaiser und Reichstag gab es weiterhin.',
    ),
  ],
  [
    'reichstag-recht',
    'Der Reichstag war an der Gesetzgebung beteiligt, hatte aber nicht alle Rechte eines heutigen Parlaments. Art. 5 und Art. 69 regeln Gesetze und Haushalt.',
    multi(
      'Was durfte der Reichstag von 1871? Wähle alle aus.',
      ['Gesetze zusammen mit dem Bundesrat beschließen', 'Über den Haushalt durch Gesetz mitentscheiden'],
      ['Den Reichskanzler abwählen', 'Allein über Krieg und Frieden entscheiden', 'Den Kaiser wählen'],
      'Gesetze brauchten die Mehrheit von Reichstag und Bundesrat, auch der Haushalt war ein Gesetz. Kanzler und Krieg lagen nicht in seiner Hand.',
    ),
  ],
  [
    'gegenzeichnung',
    'Artikel 17 regelt, wie Anordnungen des Kaisers gültig werden. Der Reichskanzler wurde vom Kaiser ernannt und konnte von ihm entlassen werden.',
    quote(
      'Was bedeutet die „Gegenzeichnung“ in diesem Artikel?',
      'Die Anordnungen und Verfügungen des Kaisers […] bedürfen zu ihrer Gültigkeit der Gegenzeichnung des Reichskanzlers, welcher dadurch die Verantwortlichkeit übernimmt.',
      'Verfassung des Deutschen Reiches, 16.4.1871, Art. 17',
      'Der Kanzler unterschreibt mit und übernimmt die Verantwortung',
      [
        'Der Kanzler darf solche Anordnungen auch ohne den Kaiser erlassen',
        'Der Reichstag stimmt über jede Anordnung des Kaisers ab',
        'Der Kaiser kann den Kanzler danach nicht mehr entlassen',
      ],
      'Ohne die zweite Unterschrift galt die Anordnung nicht. Verantwortlich war der Kanzler, den aber allein der Kaiser entlassen konnte.',
    ),
  ],
  [
    'wahlrecht-ausschluss',
    'Das Wahlrecht zum Reichstag galt 1871 als weitgehend. Trotzdem blieb ein großer Teil der Erwachsenen ausgeschlossen.',
    classify(
      'Wer durfte 1871 den Reichstag wählen und wer nicht?',
      ['durfte wählen', 'durfte nicht wählen'],
      [
        ['Ein Fabrikarbeiter, 30 Jahre', 0],
        ['Eine Lehrerin, 40 Jahre', 1],
        ['Ein Geselle, 20 Jahre', 1],
        ['Ein katholischer Bauer, 50 Jahre', 0],
        ['Ein Tagelöhner ohne Besitz, 26 Jahre', 0],
        ['Eine Fabrikbesitzerin, 35 Jahre', 1],
      ],
      'Wählen durften Männer ab 25 Jahren, unabhängig von Konfession und Besitz. Frauen erhielten das Wahlrecht erst 1918.',
    ),
  ],
  [
    'bundesrat',
    'Das Kaiserreich bestand aus vielen Einzelstaaten mit eigenen Fürsten und Regierungen. Artikel 6 regelt ihre Vertretung im Reich.',
    source({
      mode: 'evidence',
      question: 'Markiere die Stelle, die sagt, wessen Vertreter im Bundesrat sitzen.',
      source: original('Verfassung des Deutschen Reiches', 'Art. 6 (Auszug)', 1871, 'documentArchiv.de'),
      statement: 'Im Bundesrat sind die Bundesstaaten vertreten.',
      segments: [
        { text: 'Der Bundesrath besteht' },
        { text: 'aus den Vertretern der Mitglieder des Bundes,', evidence: true },
        { text: 'unter welchen die Stimmführung sich in der Weise vertheilt,' },
        { text: 'daß Preußen […] 17 Stimmen führt' },
      ],
      solution: 'aus den Vertretern der Mitglieder des Bundes',
      explanation: '„Mitglieder des Bundes“ sind die Einzelstaaten. Ihre Regierungen schickten Gesandte, Preußen hatte die meisten Stimmen.',
    }),
  ],
  [
    'zeitstrahl',
    'Vom Ende der Kriege bis zum Ende des Kaiserreichs vergingen fast fünfzig Jahre. In dieser Zeit wechselten Kanzler und Kaiser.',
    timeline({
      mode: 'place',
      question: 'Lege die Ereignisse auf den Zeitstrahl.',
      axis: { min: 1860, max: 1930, step: 1, tickStep: 10 },
      events: [
        { label: 'Kaiserreich wird ausgerufen', year: 1871, tolerance: 4 },
        { label: 'Bismarck wird entlassen', year: 1890, tolerance: 4 },
        { label: 'Kaiserreich endet', year: 1918, tolerance: 4 },
      ],
      solution: '1871 Gründung, 1890 Entlassung Bismarcks, 1918 Ende',
      explanation: '1871 entsteht das Reich, 1890 muss Bismarck unter Wilhelm II. gehen, 1918 endet die Monarchie.',
    }),
  ],
  [
    'nationalfeiern',
    'Staaten schaffen sich Feste und Zeichen, um Zusammenhalt zu stiften. Auch das Kaiserreich pflegte solche Formen.',
    match(
      'Wofür standen diese Feste und Zeichen im Kaiserreich? Ordne zu.',
      [
        ['Sedantag', 'Erinnerung an den Sieg über Frankreich 1870'],
        ['Kaisergeburtstag', 'Bekundung der Treue zum Monarchen'],
        ['Schwarz-Weiß-Rot', 'Farben der Flagge des Reiches'],
      ],
      'Gedenken an die Grundrechte von 1849',
      'Der Sedantag um den 2. September feierte den Sieg, der Kaisergeburtstag den Monarchen. Das Reich führte Schwarz-Weiß-Rot.',
    ),
  ],
  [
    'militaer',
    'Im Kaiserreich genoss das Militär hohes Ansehen. Das zeigte sich im Alltag. Uniformen, Paraden und Kriegervereine waren weit verbreitet.',
    cause(
      'Verbinde jede Ursache mit ihrer Folge.',
      [
        ['Drei siegreiche Kriege führen zum Reich', 'Das Heer gilt als Garant der Einheit'],
        ['Reserveoffiziere sind gesellschaftlich angesehen', 'Viele Bürger ahmen militärisches Auftreten nach'],
        ['Der Kaiser ist oberster Befehlshaber', 'Das Heer steht nur begrenzt unter Kontrolle des Reichstags'],
      ],
      'Die Siege, das Ansehen der Offiziere und die Stellung des Kaisers stärkten den Einfluss des Militärs.',
    ),
  ],
])

// ---------------------------------------------------------------------------
// Reichseinigungskriege und Nationalstaat (1862–1871)
// ---------------------------------------------------------------------------
const REICHSEINIGUNG = topic('reichseinigung', 'Deutsche Reichsgründung', [
  [
    'zeitstrahl',
    'Der Weg zum Kaiserreich führte in weniger als zehn Jahren durch drei Kriege. Sie folgten dicht aufeinander.',
    timeline({
      mode: 'place',
      question: 'Lege die Stationen der Einigung auf den Zeitstrahl.',
      axis: { min: 1860, max: 1875, step: 1, tickStep: 5 },
      events: [
        { label: 'Bismarck wird Minister\u00ADpräsident', year: 1862, tolerance: 1 },
        { label: 'Krieg gegen Dänemark', year: 1864, tolerance: 1 },
        { label: 'Krieg gegen Österreich', year: 1866, tolerance: 1 },
        { label: 'Kaiser\u00ADproklamation in Versailles', year: 1871, tolerance: 2 },
      ],
      solution: '1862, 1864, 1866, 1871',
      explanation: 'Bismarck kam 1862 ins Amt. Es folgten 1864 der Krieg gegen Dänemark, 1866 gegen Österreich und 1870/71 gegen Frankreich.',
    }),
    'ablauf',
  ],
  [
    'ablauf',
    'Vor jedem Krieg gab es einen Streit, den Bismarck für Preußens Ziele nutzte. Nach jedem Sieg veränderte sich die Lage in Deutschland.',
    sort(
      'Ordne chronologisch (ältestes zuerst).',
      [
        'Bismarck spricht von „Eisen und Blut“',
        'Preußen und Österreich siegen über Dänemark',
        'Preußen besiegt Österreich bei Königgrätz',
        'Der Norddeutsche Bund entsteht',
        'Frankreich erklärt Preußen den Krieg',
      ],
      '1862 Rede, 1864 Dänemark, 1866 Königgrätz, 1867 Norddeutscher Bund, 1870 Kriegserklärung.',
    ),
    'ablauf',
  ],
  [
    'gegner',
    'In jedem der drei Kriege hatte Preußen einen anderen Hauptgegner. Die Folgen unterschieden sich deutlich.',
    match(
      'Ordne den Kriegen und dem neuen Bund jeweils das Ergebnis zu.',
      [
        ['Krieg 1864', 'Dänemark verliert Schleswig und Holstein'],
        ['Krieg 1866', 'Österreich scheidet aus der deutschen Politik aus'],
        ['Krieg 1870/71', 'Die süddeutschen Staaten treten dem Reich bei'],
        ['Norddeutscher Bund', 'Preußen führt die Staaten nördlich des Mains'],
      ],
      'Österreich erhält die Kaiserkrone',
      '1864 verlor Dänemark die Herzogtümer, 1866 schied Österreich aus, 1870/71 traten die Südstaaten bei.',
    ),
  ],
  [
    'eisen-blut',
    'Im Streit um die Heeresreform sprach Bismarck 1862 vor dem Ausschuss des preußischen Abgeordnetenhauses. Die Rede löste Empörung aus.',
    quote(
      'Wie wollte Bismarck demnach die großen Fragen entscheiden?',
      '[…] nicht durch Reden und Majoritätsbeschlüsse werden die großen Fragen der Zeit entschieden […] sondern durch Eisen und Blut.',
      'Bismarck, 30.9.1862, Budgetkommission',
      'Durch Macht und Krieg statt durch Parlamentsmehrheiten',
      [
        'Durch Volksabstimmungen in allen deutschen Staaten',
        'Durch ein Schiedsgericht der europäischen Großmächte',
        'Durch Beschlüsse des preußischen Abgeordnetenhauses',
      ],
      'Er stellte Reden und Mehrheiten die Waffengewalt gegenüber. Mit „Eisen“ sind die Waffen gemeint.',
    ),
  ],
  [
    'emser-vergleich',
    'König Wilhelm I. war im Juli 1870 in Bad Ems. Der französische Botschafter verlangte ein Versprechen für die Zukunft, Bismarck veröffentlichte den Bericht verkürzt.',
    source({
      mode: 'evidence',
      question: 'Vergleiche die beiden Fassungen: Markiere im Bericht an Bismarck die Begründung, die in Bismarcks Fassung fehlt.',
      source: original('Heinrich Abeken', 'Telegramm aus Ems an Bismarck (Auszug)', 1870, '13.7.1870, Emser Depesche'),
      statement: 'Der König nennt einen Grund, weshalb es nichts mehr zu besprechen gibt.',
      segments: [
        { text: 'Seine Majestät hat seitdem ein Schreiben des Fürsten bekommen.' },
        { text: '[…] sondern ihm nur durch einen Adjutanten sagen zu lassen:' },
        { text: 'dass Seine Majestät jetzt vom Fürsten die Bestätigung der Nachricht erhalten, die Benedetti aus Paris schon gehabt,', evidence: true },
        { text: 'und dem Botschafter nichts weiter zu sagen habe.' },
      ],
      second: {
        source: original('Otto von Bismarck', 'Gekürzte Fassung für die Presse (Auszug)', 1870, '13.7.1870'),
        segments: [
          { text: 'Seine Maj. der König hat es darauf abgelehnt, den Franz. Botschafter nochmals zu empfangen,' },
          { text: 'und demselben durch den Adjutanten vom Dienst sagen lassen, dass S. Majestät dem Botschafter nichts weiter mitzuteilen habe.' },
        ],
      },
      solution: 'die Bestätigung der Nachricht durch den Fürsten',
      explanation: 'Ohne den Grund klang die Ablehnung schroff. Das empörte Frankreich.',
    }),
    'ems',
  ],
  [
    'emser-wirkung',
    'Bismarck gab seine Fassung noch am 13. Juli 1870 an die Presse. Sie erschien auch als Sondernummer.',
    cause(
      'Verbinde jede Ursache mit ihrer Folge.',
      [
        ['Die gekürzte Depesche erscheint in der Zeitung', 'In Frankreich wächst die Empörung'],
        ['Frankreich erklärt Preußen den Krieg', 'Die süddeutschen Staaten kämpfen an Preußens Seite'],
        ['Napoleon III. wird bei Sedan gefangen', 'Das französische Kaiserreich bricht zusammen'],
        ['Deutsche Truppen siegen', 'Der Weg zur Kaiserproklamation ist frei'],
      ],
      'Die Depesche verschärfte den Streit, die Bündnisse zogen den Süden hinein, Sedan beendete Napoleons Herrschaft, die Siege ermöglichten die Gründung.',
    ),
    'ems',
  ],
  [
    'karte-sued',
    'Nach 1866 gehörten die Staaten nördlich des Mains zum Norddeutschen Bund. Die süddeutschen Staaten blieben zunächst außerhalb.',
    map({
      mode: 'select',
      map: 'europa-1815',
      question: 'Welche dieser Staaten lagen südlich des Mains und gehörten erst ab 1870/71 zum gemeinsamen Staat? (Karte von 1815)',
      regions: ['bayern', 'wuerttemberg', 'baden', 'sachsen', 'hannover', 'mecklenburg', 'oldenburg', 'holstein'],
      targets: ['bayern', 'wuerttemberg', 'baden'],
      names: true,
      window: [500, 650, 780, 1000],
      solution: 'Bayern, Württemberg, Baden',
      explanation: 'Sachsen, Hannover, Mecklenburg, Oldenburg und Holstein gehörten ab 1867 bzw. 1866 zu Preußen oder zum Norddeutschen Bund.',
    }),
    'sued',
  ],
  [
    'karte-annexion',
    'Nach dem Sieg von 1866 vergrößerte Preußen sein Gebiet im Norden deutlich. Die Karte zeigt die Staaten von 1815.',
    map({
      mode: 'select',
      map: 'europa-1815',
      question: 'Welche beiden Gebiete auf der Karte verloren 1866 ihre Selbstständigkeit und wurden Teil Preußens?',
      regions: ['hannover', 'holstein', 'sachsen', 'bayern', 'baden', 'mecklenburg'],
      targets: ['hannover', 'holstein'],
      names: true,
      window: [500, 650, 780, 1000],
      solution: 'Hannover und Holstein',
      explanation: 'Preußen annektierte 1866 Hannover und die Herzogtümer Schleswig und Holstein. Sachsen blieb ein Königreich im Norddeutschen Bund.',
    }),
  ],
  [
    'sachsen-1866',
    'Sachsen stand 1866 auf der Seite Österreichs. Nach der Niederlage musste es sich neu einordnen.',
    mc(
      'Was wurde nach 1866 aus Sachsen?',
      'Es behielt seinen König und trat dem Norddeutschen Bund bei',
      [
        'Es wurde aufgelöst und zur preußischen Provinz gemacht',
        'Es blieb neutral und trat keinem Bündnis mehr bei',
        'Es wurde Teil des österreichischen Kaiserreichs',
      ],
      'Sachsen verlor seine Selbstständigkeit nicht, musste aber dem Norddeutschen Bund unter Preußens Führung beitreten.',
    ),
  ],
  [
    'frieden',
    'Der Frieden mit Frankreich wurde im Mai 1871 in Frankfurt geschlossen. Er belastete das Verhältnis der Nachbarn lange.',
    multi(
      'Was verlangte der Frieden von Frankfurt von Frankreich? Wähle alle aus.',
      ['Abtretung von Elsass und Teilen Lothringens', 'Zahlung von fünf Milliarden Francs'],
      ['Abtretung von Paris', 'Abschaffung der Republik', 'Beitritt zum Deutschen Reich'],
      'Frankreich trat Elsass und Teile Lothringens ab und zahlte fünf Milliarden Francs.',
    ),
    'frieden',
  ],
  [
    'elsass-blick',
    'Die neuen Gebiete wurden als Reichsland Teil des Kaiserreichs. Ihre Bewohner hatte man nicht gefragt.',
    source({
      mode: 'text',
      question: 'Zwei erfundene Stimmen zur Abtretung: Markiere, wer begrüßt und wer kritisiert.',
      source: example('Stimmen zum Frieden', 1871),
      categories: ['begrüßt', 'kritisiert'],
      segments: [
        { text: 'Jetzt gehört das Land endlich zu uns, so sicher ist unsere Grenze.', category: 'begrüßt' },
        { text: 'Man hat uns nicht gefragt, zu welchem Staat wir gehören wollen.', category: 'kritisiert' },
        { text: 'Heute war Markttag in unserer Stadt.' },
        { text: 'Die Siege haben uns ein starkes Reich gebracht.', category: 'begrüßt' },
        { text: 'Ein Friede, der ein Volk kränkt, wird neue Feindschaft säen.', category: 'kritisiert' },
      ],
      solution: 'begrüßt: Grenze sicher, starkes Reich; kritisiert: nicht gefragt, neue Feindschaft.',
      explanation: 'Die Annexion sahen Sieger als Sicherheit, Betroffene und Kritiker als Unrecht und Gefahr.',
    }),
    'frieden',
  ],
  [
    'von-oben',
    'Die Einigung von 1871 wird oft als „Einigung von oben“ bezeichnet. Der Ausdruck betont, wer entschied.',
    mc(
      'Was meint „Einigung von oben“?',
      'Regierungen und Fürsten schufen den Staat, nicht eine gewählte Volksversammlung',
      [
        'Die Einigung begann in den nördlichen Ländern und endete im Süden des Reiches',
        'Das Volk stimmte in allen Staaten in einer Abstimmung über die Gründung ab',
        'Die Einigung wurde von den Kirchen und dem Papst in Rom durchgesetzt',
      ],
      'Kriege, Verträge und Fürsten prägten die Gründung; die Bevölkerung entschied nicht in einer Versammlung.',
    ),
  ],
  [
    'reform',
    'Ein starkes Heer war Voraussetzung für Preußens Kriege. Darüber stritten König und Parlament.',
    cause(
      'Verbinde Ursache und Folge.',
      [
        ['Der König will das Heer vergrößern', 'Die liberale Mehrheit verweigert die Mittel'],
        ['Der Streit um den Haushalt fährt sich fest', 'Bismarck wird zum Ministerpräsidenten berufen'],
        ['Bismarck regiert ohne bewilligten Haushalt', 'Der Verfassungskonflikt verschärft sich'],
      ],
      'Der Heeresstreit führte 1862 zum Verfassungskonflikt und zur Berufung Bismarcks.',
    ),
  ],
  [
    'karte-nachbarn',
    'Die Nachbarstaaten verfolgten aufmerksam, wie in der Mitte Europas ein großer Staat entstand. Die Karte von 1871 zeigt ihre Lage.',
    map({
      mode: 'select',
      map: 'europa-1871',
      question: 'Gegen welche Staaten führte Preußen 1864 und 1870/71 Krieg? Tippe sie auf der Karte von 1871 an.',
      regions: ['daenemark', 'frankreich', 'russland', 'italien', 'niederlande', 'spanien'],
      targets: ['daenemark', 'frankreich'],
      names: true,
      solution: 'Dänemark und Frankreich',
      explanation: '1864 führte Preußen mit Österreich Krieg gegen Dänemark, 1870/71 gegen Frankreich.',
    }),
  ],
  [
    'anlaesse',
    'Jeder der drei Kriege hatte einen eigenen Anlass. Er war nicht immer dasselbe wie die tieferen Ursachen.',
    match(
      'Ordne jedem Krieg seinen Anlass zu.',
      [
        ['1864', 'Streit um die Zugehörigkeit Schleswigs'],
        ['1866', 'Streit um die Verwaltung des Herzogtums Holstein'],
        ['1870', 'Streit um einen Hohenzollern als König von Spanien'],
      ],
      'Streit um die Kaiserkrone der Paulskirche',
      '1864 ging es um Schleswig, 1866 um die Verwaltung der Herzogtümer und die Vormacht, 1870 um die spanische Thronkandidatur.',
    ),
  ],
])

// ---------------------------------------------------------------------------
// „Reichsfeinde“: Kulturkampf, Sozialistengesetz, Minderheiten, Antisemitismus
// ---------------------------------------------------------------------------
const REICHSFEINDE = topic('reichsfeinde', 'Reichsfeind', [
  [
    'begriff',
    'Regierung und Anhänger nannten manche Gruppen „Reichsfeinde“. Die Betroffenen waren Bürger des Reiches mit eigenen Überzeugungen.',
    mc(
      'Was meinte der Begriff „Reichsfeinde“ im Kaiserreich?',
      'Ein Schlagwort, mit dem Gruppen als unzuverlässig ausgegrenzt wurden',
      [
        'Eine amtliche Bezeichnung für ausländische Armeen an der Grenze',
        'Ein Ehrenname für Abgeordnete, die im Reichstag widersprachen',
        'Der Name einer Partei, die die Monarchie abschaffen wollte',
      ],
      'Der Begriff sprach Katholiken, Sozialdemokraten und Minderheiten die Treue zum Reich ab.',
    ),
  ],
  [
    'gruppen',
    'Betroffen waren mehrere Gruppen, und die Maßnahmen gegen sie waren verschieden. Gemeinsam war ihnen der Verdacht der Untreue.',
    match(
      'Ordne jeder Gruppe die Maßnahme zu.',
      [
        ['Katholische Kirche', 'Jesuiten werden des Landes verwiesen'],
        ['Sozialdemokraten', 'Vereine und Zeitungen werden verboten'],
        ['Polnische Bevölkerung', 'Deutsch wird Unterrichtssprache'],
        ['Dänen in Nordschleswig', 'Eine versprochene Volksabstimmung wird gestrichen'],
      ],
      'Das Wahlrecht für Frauen wird eingeführt',
      'Jesuitengesetz, Sozialistengesetz und Sprachverordnungen trafen Kirche, Arbeiterbewegung und Polen. Die 1866 in Aussicht gestellte Abstimmung in Nordschleswig wurde 1878 gestrichen.',
    ),
  ],
  [
    'kulturkampf',
    'Der Streit zwischen Staat und katholischer Kirche wird Kulturkampf genannt. Er begann in den Jahren nach der Reichsgründung.',
    multi(
      'Welche Maßnahmen gehörten zum Kulturkampf? Wähle alle aus.',
      ['Kanzelparagraph gegen politische Predigten', 'Staatliche Aufsicht über die Schulen', 'Ehe vor dem Standesamt als gültige Form'],
      ['Verbot der sozialdemokratischen Vereine', 'Krankenversicherung für Arbeiter'],
      'Kanzelparagraph, Schulaufsicht und Zivilehe richteten sich gegen den Einfluss der Kirche. Die anderen gehören zum Sozialistengesetz und zur Sozialpolitik.',
    ),
    'kk',
  ],
  [
    'canossa',
    '1872 lehnte der Papst einen deutschen Gesandten ab. Bismarck spielte daraufhin im Reichstag auf den Gang eines Kaisers im Mittelalter an.',
    quote(
      'Was wollte Bismarck damit ausdrücken?',
      'Seien Sie außer Sorge, nach Kanossa gehen wir nicht, weder körperlich noch geistig.',
      'Bismarck im Reichstag, 14.5.1872',
      'Der Staat werde sich der Kirche nicht unterwerfen',
      [
        'Der Kaiser werde eine Pilgerreise nach Italien absagen',
        'Die Regierung wolle den Kulturkampf sofort beenden',
        'Der Papst solle künftig über die Schulen entscheiden',
      ],
      'Heinrich IV. hatte 1077 in Canossa um Aufhebung des Banns gebeten. Bismarck versprach, dem Papst nicht nachzugeben.',
    ),
  ],
  [
    'karikatur',
    'Der „Kladderadatsch“ war eine Berliner Satirezeitschrift. Die Zeichnung von 1875 stellt einen politischen Streit der Zeit als Schachpartie dar.',
    source({
      mode: 'image',
      question: 'Deute die markierten Teile der Karikatur.',
      source: original('Wilhelm Scholz', 'Zwischen Berlin und Rom (Kladderadatsch)', 1875, 'Wikimedia Commons, gemeinfrei'),
      image: {
        src: '/history/ge-k8-berlin-rom.jpg',
        alt: 'Zeichnung einer Schachpartie: links ein Mann in Uniform mit Schnurrbart, rechts ein Geistlicher mit Kappe, auf dem Brett Figuren mit Schildern, vor dem Brett ein Kasten.',
        attribution: 'Wilhelm Scholz, Kladderadatsch 1875, gemeinfrei',
        width: 960,
        height: 734,
      },
      points: [
        { x: 40, y: 27, meaning: 'Bismarck führt für den Staat die Züge' },
        { x: 75, y: 27, meaning: 'Papst Pius IX. als Gegenspieler' },
        { x: 35, y: 75, meaning: 'Geschlagene Figuren: Geistliche sind interniert' },
        { x: 56, y: 42, meaning: 'Ein neues Gesetz wird als Figur eingesetzt' },
      ],
      distractors: ['Ein Friedensvertrag wird gemeinsam unterzeichnet', 'Die Arbeiter wählen ihre Vertreter'],
      solution: 'Bismarck, Papst, internierte Figuren, Klostergesetz',
      explanation: 'Der Streit erscheint als Spiel: Beide wollen den anderen matt setzen. „Internirt“ und „Klostergesetz“ stehen für Maßnahmen gegen die Kirche.',
    }),
  ],
  [
    'sozialistengesetz',
    'Das Sozialistengesetz wurde 1878 nach zwei Attentaten auf den Kaiser beschlossen. Ein Zusammenhang der Täter mit der Partei ließ sich nicht belegen.',
    source({
      mode: 'evidence',
      question: 'Markiere die Stelle, die bestimmt, wessen Vereine das Gesetz treffen soll.',
      source: original('Deutscher Reichstag', 'Sozialistengesetz, § 1 (Auszug)', 1878, 'documentArchiv.de'),
      statement: 'Das Gesetz richtet sich gegen die Arbeiterbewegung.',
      segments: [
        { text: 'Vereine,' },
        { text: 'welche durch sozialdemokratische, sozialistische und kommunistische Bestrebungen', evidence: true },
        { text: 'den Umsturz der bestehenden Staats- oder Gesellschaftsordnung bezwecken,' },
        { text: 'sind zu verbieten.' },
      ],
      solution: 'welche durch sozialdemokratische, sozialistische und kommunistische Bestrebungen',
      explanation: 'Getroffen wurden sozialdemokratische, sozialistische und kommunistische Vereine. Die Abgeordneten im Reichstag blieben aber im Amt.',
    }),
  ],
  [
    'sozg-folgen',
    'Das Sozialistengesetz galt zwölf Jahre. Die Partei arbeitete im Verborgenen weiter.',
    multi(
      'Was waren Folgen des Sozialistengesetzes? Wähle alle aus.',
      ['Verbot von Vereinen und Zeitungen', 'Ausweisung aktiver Sozialdemokraten aus Städten', 'Stimmengewinne der Kandidaten in späteren Wahlen'],
      ['Ende der sozialdemokratischen Bewegung', 'Ausschluss aller Arbeiter vom Wahlrecht'],
      'Die Verfolgung traf Vereine, Zeitungen und Personen hart, stärkte aber den Zusammenhalt: 1890 wurde die Partei nach Stimmen stärkste Kraft.',
    ),
    'sozg',
  ],
  [
    'stimmen',
    'Unter dem Sozialistengesetz konnten Sozialdemokraten weiter als Einzelne für den Reichstag kandidieren. Ihr Stimmenanteil änderte sich.',
    barChart(),
    'sozg',
  ],
  [
    'botschaft',
    'Am 17. November 1881 wurde eine Botschaft des Kaisers verlesen. Sie kündigte Gesetze für Arbeiter an.',
    quote(
      'Welche Absicht zeigt dieser Satz?',
      '[…] dass die Heilung der sozialen Schäden nicht ausschließlich im Wege der Repression sozialdemokratischer Ausschreitungen, sondern gleichmäßig auf dem der positiven Förderung des Wohles der Arbeiter zu suchen sein werde.',
      'Kaiserliche Botschaft, 17.11.1881',
      'Verbote sollen durch Fürsorge für Arbeiter ergänzt werden',
      [
        'Alle Verbote sollen sofort und vollständig enden',
        'Die Arbeiter sollen selbst die Regierung stellen',
        'Fürsorge soll allein durch die Kirchen geschehen',
      ],
      'Die Regierung wollte die Arbeiter auch gewinnen. Zugleich blieb das Verbot bestehen.',
    ),
    'sozv',
  ],
  [
    'sozialversicherung',
    'Die Regierung führte nacheinander Versicherungen für Arbeiter ein. Die Beiträge zahlten auch die Arbeitgeber mit.',
    timeline({
      mode: 'place',
      question: 'Lege die drei Gesetze auf den Zeitstrahl.',
      axis: { min: 1876, max: 1894, step: 1, tickStep: 5 },
      events: [
        { label: 'Kranken\u00ADversicherung', year: 1883, tolerance: 2 },
        { label: 'Alters- und Invalidenrente', year: 1889, tolerance: 2 },
        { label: 'Sozialisten\u00ADgesetz beschlossen', year: 1878, tolerance: 2 },
      ],
      solution: '1878, 1883, 1889',
      explanation: '1878 Sozialistengesetz, 1883 Krankenversicherung, 1889 Alters- und Invalidenversicherung. Dazwischen kam 1884 die Unfallversicherung.',
    }),
  ],
  [
    'zuckerbrot',
    'Die Regierung verband Zwang und Angebote gegenüber der Arbeiterschaft. Man spricht von zwei Seiten derselben Politik.',
    classify(
      'Zwang oder Angebot? Ordne zu.',
      ['Zwang gegen die Bewegung', 'Angebot an die Arbeiter'],
      [
        ['Versammlungsverbot', 0],
        ['Krankenversicherung', 1],
        ['Ausweisung aus der Stadt', 0],
        ['Unfallversicherung', 1],
        ['Verbot von Zeitungen', 0],
        ['Rente im Alter', 1],
      ],
      'Repression und Versicherungen sollten die Arbeiter von der Sozialdemokratie abbringen.',
    ),
    'sozv',
  ],
  [
    'minderheiten',
    'Im Reich lebten viele Menschen mit anderer Muttersprache, etwa Polen und Dänen. Die Behörden förderten das Deutsche.',
    source({
      mode: 'text',
      question: 'Markiere, was die Behörden anordnen und wie Betroffene darauf antworten.',
      source: example('Bericht aus einem Dorf bei Posen', 1880),
      categories: ['Anordnung', 'Antwort der Betroffenen'],
      segments: [
        { text: 'In der Schule darf nur noch auf Deutsch unterrichtet werden.', category: 'Anordnung' },
        { text: 'Zu Hause bringen wir den Kindern das Lesen auf Polnisch bei.', category: 'Antwort der Betroffenen' },
        { text: 'Das Dorf liegt an einem kleinen Fluss.' },
        { text: 'Vor Gericht und auf den Ämtern gilt allein die deutsche Sprache.', category: 'Anordnung' },
        { text: 'Unsere Vereine pflegen nun erst recht polnische Lieder.', category: 'Antwort der Betroffenen' },
      ],
      solution: 'Anordnung: Deutsch in Schule, Gericht und Amt. Antwort: polnisch lesen lehren, Lieder pflegen.',
      explanation: 'Die Germanisierungspolitik sollte die polnische Sprache zurückdrängen. Viele Betroffene hielten umso bewusster an ihr fest.',
    }),
    'polen',
  ],
  [
    'antisemitismus',
    'Seit 1871 waren Juden rechtlich gleichgestellt. 1880 verlangte eine Petition, diese Gleichstellung wieder einzuschränken.',
    source({
      mode: 'evidence',
      question: 'Erfundene Antwort auf die Petition: Markiere die Stellen, die die Gleichberechtigung verteidigen.',
      source: example('Zeitungsartikel gegen die Petition', 1880),
      statement: 'Juden sind gleichberechtigte Bürger.',
      segments: [
        { text: 'Die Gesetze des Reiches gelten für alle Bürger gleich.', evidence: true },
        { text: 'Die Unterschriften werden derzeit gesammelt.' },
        { text: 'Niemand darf wegen seines Glaubens aus einem Amt ferngehalten werden.', evidence: true },
        { text: 'Die Zeitung erscheint täglich außer sonntags.' },
      ],
      solution: 'Gesetze gelten für alle gleich; Glaube darf nicht vom Amt ausschließen.',
      explanation: 'Der Artikel pocht auf Rechtsgleichheit. Auch namhafte Gelehrte wandten sich 1880 gegen die judenfeindliche Kampagne.',
    }),
    'antisem',
  ],
  [
    'urteil',
    'Ob Ausgrenzung ihr Ziel erreichte, lässt sich an den Folgen prüfen. Die Antwort fällt je nach Gruppe unterschiedlich aus.',
    cause(
      'Verbinde jede Ursache mit ihrer Folge.',
      [
        ['Verfolgung katholischer Geistlicher', 'Viele Katholiken rücken enger zusammen'],
        ['Verbot sozialdemokratischer Vereine', 'Die Bewegung arbeitet im Verborgenen weiter'],
        ['Zwang zur deutschen Schulsprache', 'Der Widerstand der polnischen Bevölkerung wächst'],
      ],
      'Ausgrenzung stärkte oft gerade den Zusammenhalt der Betroffenen.',
    ),
  ],
  [
    'abfolge',
    'Ausgrenzung und Entgegenkommen folgten im Kaiserreich oft kurz aufeinander. Die Reihenfolge zeigt, wie sich die Politik entwickelte.',
    sort(
      'Ordne chronologisch (ältestes zuerst).',
      [
        'Juden werden im ganzen Reich rechtlich gleichgestellt',
        'Sozialdemokratische Vereine werden verboten',
        'Eine Petition verlangt Einschränkungen für Juden',
        'Eine kaiserliche Botschaft kündigt Versicherungen an',
        'Das Verbot der Sozialdemokratie läuft aus',
      ],
      'Gleichstellung 1871, Sozialistengesetz 1878, Antisemitenpetition 1880, Kaiserliche Botschaft 1881, Ende des Gesetzes 1890.',
    ),
  ],
])

/** Reichstagswahlen: Stimmenanteile der Sozialdemokraten in Prozent (gerundet). */
function barChart(): Build {
  return () =>
    barChartTask({
      question: 'Zeichne die Stimmenanteile der Sozialdemokraten bei den Reichstagswahlen: 1877 knapp 10 %, 1881 rund 6 %, 1890 knapp 20 %.',
      categories: ['1877', '1881', '1890'],
      data: [10, 6, 20],
      yMax: 24,
      step: 2,
      yLabel: 'Prozent',
      solution: '1877: knapp 10 %, 1881: rund 6 %, 1890: knapp 20 %',
      explanation: 'Unter dem Sozialistengesetz sank der Anteil zunächst und stieg dann stark. 1890 wurde die Partei nach Stimmen am stärksten.',
    })
}

export const GESCHICHTE_K8_P1_GENERATORS: Record<string, Topic['generate']> = {
  'ge-k8-lb1-einheit-freiheit__neu': EINHEIT_FREIHEIT,
  'ge-k8-lb1-napoleon-wiener__neu': NAPOLEON_WIENER,
  'ge-k8-lb1-vormaerz-1848__neu': VORMAERZ,
  'ge-k8-lb1-kaiserreich__neu': KAISERREICH,
  'ge-k8-lb1-ideologien': IDEOLOGIEN,
  'ge-k8-lb1-quellen-lied-denkmal': QUELLEN,
  'ge-k8-lb1-reichseinigung': REICHSEINIGUNG,
  'ge-k8-lb1-reichsfeinde': REICHSFEINDE,
}
