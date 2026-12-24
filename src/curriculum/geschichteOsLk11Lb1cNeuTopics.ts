/**
 * Geschichte Oberstufe, Leistungskurs 11, LB1 „Politische Ordnungsvorstellungen und Partizipation“, Teil 3 (Paket OS P7,
 * Katalog A1.16–A1.23): NS-Zustimmung, Terror, Entrechtung und Shoah, Widerstand, Bundesrepublik bis 1983.
 * Täterquellen sind im Titel oder in der Frage als solche gekennzeichnet, Tarnsprache wird eingeordnet.
 * Belege: docs/lehrplan-mapping/geschichte-belege-os7.md.
 */
import type { Rng } from '../lib/rng'
import { bioFw, classifySlotsTask, matchTermsTask, shuffleChoices } from './biologieHelpers'
import { constitutionTask, type ConstitutionTaskInput } from './constitutionTaskHelpers'
import { sourceAnalysisTask, type SourceAnalysisTaskInput } from './sourceAnalysisTaskHelpers'
import { barChartTask, causeEffectTask, choicePickTask, historyMapTask, multiSelectTask } from './taskHelpers'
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
    const dedupeKey = `ge:lk:os7:${name}:${key}`
    const facts = fact ? [fact].flat().map((f) => `ge:lk:os7:fakt:${f}`) : []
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

const timeline = (input: TimelineTaskInput): Build => () => timelineTask(input)
const map = (input: Parameters<typeof historyMapTask>[0]): Build => () => historyMapTask(input)
const bar = (input: Parameters<typeof barChartTask>[0]): Build => () => barChartTask(input)
const source = (input: SourceAnalysisTaskInput): Build => () => sourceAnalysisTask(input)
const scheme = (input: ConstitutionTaskInput): Build => () => constitutionTask(input)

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
// A  Warum Zustimmung?
// ---------------------------------------------------------------------------
const ZUSTIMMUNG = topic('zustimmung', 'Volksgemeinschaft', [
  [
    'aog-quelle',
    'Das Gesetz zur Ordnung der nationalen Arbeit ersetzte 1934 das Betriebsverfassungsrecht der Republik. Es beschrieb den Betrieb mit Begriffen, die an eine Gefolgschaft erinnern.',
    source({
      mode: 'text',
      question: 'Arbeitsordnungsgesetz von 1934: Welche Stellen geben dem Unternehmer Macht, welche verpflichten ihn oder die Beschäftigten auf eine „Gemeinschaft“?',
      source: original('Reichsregierung', 'Gesetz zur Ordnung der nationalen Arbeit, §§ 1 und 2 (Auszug)', 1934, 'Reichsgesetzblatt 1934 I S. 45'),
      categories: ['Befehlsmacht', 'Pflicht zum Wohl'],
      segments: [
        { text: 'Im Betriebe arbeiten der Unternehmer als Führer des Betriebes, die Angestellten und Arbeiter als Gefolgschaft […]' },
        { text: 'Der Führer des Betriebes entscheidet der Gefolgschaft gegenüber in allen betrieblichen Angelegenheiten, soweit sie durch dieses Gesetz geregelt werden.', category: 'Befehlsmacht' },
        { text: 'Er hat für das Wohl der Gefolgschaft zu sorgen.', category: 'Pflicht zum Wohl' },
        { text: 'Diese hat ihm die in der Betriebsgemeinschaft begründete Treue zu halten.', category: 'Pflicht zum Wohl' },
      ],
      solution: 'Der Unternehmer entscheidet allein; Fürsorge und Treue sind die Pflichten',
      explanation: 'Die Sprache der „Gemeinschaft“ verdeckt das Ungleichgewicht: Gewerkschaften und Tarifverhandlungen gab es nicht mehr, Fürsorge war keine einklagbare Mitbestimmung.',
    }),
    'betrieb',
  ],
  [
    'loehne-darstellung',
    'Die Arbeitslosigkeit sank nach 1933 stark. Ob es den Beschäftigten dadurch auch materiell besser ging, ist eine eigene Frage.',
    source({
      mode: 'evidence',
      question: 'Prüfe an der erfundenen Darstellung die Behauptung, das NS-Regime habe die Arbeiter vor allem durch steigenden Wohlstand gewonnen. Welche Stellen sprechen dagegen?',
      source: invented('Darstellung zu Löhnen und Freizeit (erfunden; Lohnzahlen nach Berghahn, GHDI)'),
      statement: 'Höhere Einkommen beruhten nicht in erster Linie auf besserer Bezahlung der einzelnen Arbeitsstunde.',
      segments: [
        { text: 'Die Gewerkschaften wurden zerschlagen, das Streikrecht entfiel.' },
        { text: 'Der Staat hielt die Löhne niedrig, weil höhere Kosten die Aufrüstung verteuert hätten.', evidence: true },
        { text: 'Der Stundenlohn lag 1938 noch klar unter dem Stand von 1928; mehr Geld brachten vor allem längere Arbeitszeiten.', evidence: true },
        { text: 'Der 1. Mai wurde Feiertag mit voller Lohnfortzahlung.' },
        { text: '„Kraft durch Freude“ bot vielen erstmals Reisen und Veranstaltungen an.' },
      ],
      solution: 'Niedrig gehaltene Löhne und Stundenlöhne unter dem Stand von 1928',
      explanation: 'Wie sich die realen Einkommen entwickelten, wird je nach Berechnung verschieden beurteilt. Zustimmung lässt sich jedenfalls nicht allein aus Löhnen erklären. Sichere Arbeit, Angebote und das Gefühl der Zugehörigkeit kamen hinzu, während Protest verboten war.',
    }),
    'loehne',
  ],
  [
    'ruestung-diagramm',
    'Öffentlich sprach die NS-Führung in den Friedensjahren häufig vom Friedenswillen und vom Kampf gegen die Arbeitslosigkeit. Die Haushaltszahlen zeigen, wohin das Geld floss.',
    bar({
      question: 'Anteil der Rüstung an den Staatsausgaben im NS-Staat: 1933 rund 4 %, 1936 rund 39 %, 1938 etwa die Hälfte. Runde auf volle fünf Prozent und baue das Säulendiagramm.',
      categories: ['1933', '1936', '1938'],
      data: [5, 40, 50],
      yMax: 60,
      step: 5,
      yLabel: 'Anteil in Prozent',
      solution: '1933: 5 %, 1936: 40 %, 1938: 50 %',
      explanation: 'Der Aufschwung hing zunehmend an der Aufrüstung. Sie schuf Arbeit, verbrauchte aber Mittel, die für den Konsum fehlten, und zielte auf Krieg.',
    }),
    'ruestung',
  ],
  [
    'ruestung-urteil',
    'Die Arbeitsbeschaffungsprogramme seit 1933 umfassten etwa sechs Milliarden Reichsmark. Die Rüstungsausgaben stiegen von 720 Millionen (1933) auf 10,8 Milliarden Reichsmark (1937).',
    mc(
      'Arbeitsbeschaffung seit 1933: insgesamt etwa 6 Milliarden Reichsmark. Rüstung allein 1937: 10,8 Milliarden. Welches Sachurteil zum „Arbeitswunder“ im NS-Staat ist gedeckt?',
      'Der Aufschwung hing bald weit stärker an der Aufrüstung als an zivilen Programmen.',
      [
        'Die zivilen Programme blieben bis zum Krieg der wichtigste Posten des Aufschwungs.',
        'Die Aufrüstung begann erst, nachdem die Arbeitslosigkeit verschwunden war.',
        'Die Zahlen belegen, dass die Löhne im selben Verhältnis wie die Rüstung stiegen.',
      ],
      'Ein einziges Rüstungsjahr übertraf die gesamte Summe der Arbeitsbeschaffung deutlich. Über Löhne sagen die Zahlen nichts.',
    ),
    'ruestung',
  ],
  [
    'vierjahresplan',
    'Hitler verfasste 1936 eine geheime Denkschrift zur Wirtschaft. Öffentlich sprach er auf dem Parteitag in Nürnberg von einem Vierjahresplan.',
    source({
      mode: 'evidence',
      question: 'Täterquelle: Hitlers geheime Denkschrift von 1936. Welche Stellen zeigen, dass es um mehr als wirtschaftliche Unabhängigkeit ging, nämlich um Krieg?',
      source: original('Adolf Hitler', 'Geheime Denkschrift zum Vierjahresplan (Auszug)', 1936, 'Akten zur deutschen auswärtigen Politik C V,2 Nr. 490; GHDI, Dokument 1551'),
      context: 'Internes Papier eines Diktators: Es zeigt seine Absichten und wurde der Bevölkerung nicht vorgelegt.',
      statement: 'Die Wirtschaftspolitik sollte Eroberung und Krieg vorbereiten.',
      segments: [
        { text: 'Wir sind überbevölkert und können uns auf der eigenen Grundlage nicht ernähren.' },
        { text: 'Die endgültige Lösung liegt in einer Erweiterung des Lebensraumes bzw. der Rohstoff- und Ernährungsbasis unseres Volkes.', evidence: true },
        { text: 'Es ist ebenso augenblicklich die Massenfabrikation von synthetischem Gummi zu organisieren und sicherzustellen.' },
        { text: 'Die deutsche Armee muß in 4 Jahren einsatzfähig sein.', evidence: true },
        { text: 'Die deutsche Wirtschaft muß in 4 Jahren kriegsfähig sein.', evidence: true },
      ],
      solution: 'Erweiterung des „Lebensraums“, Einsatzfähigkeit der Armee und Kriegsfähigkeit der Wirtschaft',
      explanation: 'Während öffentlich von Frieden und Arbeit die Rede war, richtete die Führung die Wirtschaft intern auf Krieg aus. „Lebensraum“ ist die Tätersprache für Eroberungen im Osten.',
    }),
    'vierjahresplan',
  ],
  [
    'revision-karte',
    'Die Außenpolitik des NS-Staats begann mit Forderungen, die viele Deutsche seit 1919 teilten. Sie blieb dabei nicht stehen.',
    map({
      mode: 'color',
      map: 'europa-1929',
      window: [300, 560, 1080, 1180],
      regions: ['saargebiet', 'oesterreich', 'tschechoslowakei', 'polen', 'frankreich', 'schweiz', 'italien', 'daenemark', 'ungarn'],
      question: 'NS-Außenpolitik bis 1939, Karte mit Grenzen von 1929: Färbe nach dem Mittel, mit dem das Regime dort zuerst vorging. Nicht jedes wählbare Gebiet gehört dazu.',
      categories: ['Abstimmung', 'Einmarsch', 'Krieg 1939'],
      answers: { Abstimmung: ['saargebiet'], Einmarsch: ['oesterreich', 'tschechoslowakei'], 'Krieg 1939': ['polen'] },
      solution: 'Abstimmung: Saargebiet (1935); Einmarsch: Österreich (1938), Tschechoslowakei (1938/39); Krieg: Polen',
      explanation: 'Die Saarabstimmung sah der Versailler Vertrag selbst vor. Mit dem Einmarsch in Prag 1939 war die Begründung, man hole nur Deutsche „heim“, offen widerlegt.',
    }),
    'revision',
  ],
  [
    'revision-grenze',
    'Bis 1938 stießen viele Schritte der Außenpolitik auf breite Zustimmung im Inland. Die Begründungen, die das Regime öffentlich gab, trugen nicht überall gleich weit.',
    mc(
      'Die NS-Führung behauptete oft, sie führe Deutsche zusammen. Bei welchem Schritt brachte sie ein Gebiet mit nichtdeutscher Bevölkerungsmehrheit unter ihre Herrschaft?',
      'Die Besetzung Prags und des tschechischen Landesteils im März 1939',
      [
        'Die Rückgliederung des Saargebiets nach der Volksabstimmung im Januar 1935',
        'Der Einmarsch in das entmilitarisierte Rheinland im März 1936',
        'Die Angliederung der überwiegend deutschsprachigen Sudetengebiete 1938',
      ],
      'Im Rest der Tschechoslowakei lebte eine tschechische Mehrheit. Das Regime zeigte, dass es um Eroberung ging, nicht um die Korrektur von Versailles.',
    ),
    'revision',
  ],
  [
    'angebot-preis',
    '„Volksgemeinschaft“ war ein Versprechen der Propaganda. Die Forschung nutzt den Begriff heute auch, um zu untersuchen, wie Zugehörigkeit und Ausschluss hergestellt wurden.',
    classify(
      'NS-Staat 1933 bis 1939: War es eine Vergünstigung, die Zustimmung werben sollte, oder ein Entzug von Rechten oder Einkommen?',
      ['Vergünstigung', 'Entzug'],
      [
        ['Reisen und Theater über „Kraft durch Freude“', 0],
        ['Der 1. Mai als bezahlter Feiertag', 0],
        ['Ehestandsdarlehen für als „arisch“ geltende Paare', 0],
        ['Ende von Streikrecht und freien Gewerkschaften', 1],
        ['Entlassung jüdischer Beamter aus ihren Stellen', 1],
        ['Löhne werden staatlich niedrig gehalten', 1],
      ],
      'Vorteile und Verfolgung gehörten zusammen: Freiwerdende Stellen und Güter kamen anderen zugute, und Rechte wurden durch Gaben ersetzt, die man wieder entziehen konnte.',
    ),
    'preis',
  ],
  [
    'aly',
    'Der Historiker Götz Aly veröffentlichte 2005 „Hitlers Volksstaat“. Das Buch löste eine lebhafte Debatte aus.',
    mc(
      'Götz Aly („Hitlers Volksstaat“, 2005) deutet das NS-Regime als „Gefälligkeitsdiktatur“, die Deutsche durch soziale Vorteile auf Kosten Beraubter gewann. Welcher Befund würde diese Deutung am stärksten einschränken?',
      'Viele Menschen stützten das Regime auch dort, wo sie materiell nichts gewannen.',
      [
        'Ein Teil der Einnahmen stammte nachweislich aus dem Besitz verfolgter Juden.',
        'Während des Krieges wurden besetzte Länder systematisch zur Versorgung herangezogen.',
        'Die Regierung achtete im Krieg darauf, untere Einkommen wenig zu belasten.',
      ],
      'Die drei anderen Befunde stützen Aly. Kritiker halten ihm entgegen, dass Ideologie, nationale Erfolge und Gewalt nicht in Versorgung aufgehen; auch seine Berechnungen sind umstritten.',
    ),
    'aly',
  ],
  [
    'wildt',
    'Michael Wildt untersuchte 2007 antisemitische Gewalt in der deutschen Provinz bis 1939. Sein Buch heißt „Volksgemeinschaft als Selbstermächtigung“.',
    mc(
      'Michael Wildt („Volksgemeinschaft als Selbstermächtigung“, 2007) sieht, nach Rezensionen zusammengefasst, in Gewalt und öffentlichen Demütigungen gegen Juden in Dörfern und Kleinstädten einen Weg, wie „Volksgemeinschaft“ entstand. Was folgt daraus?',
      'Zugehörigkeit wurde auch von unten hergestellt, indem Menschen beim Ausschluss mitwirkten.',
      [
        'Die Gewalt ging im Wesentlichen von der Führung aus, die Bevölkerung blieb Zuschauerin.',
        'Zugehörigkeit entstand vor allem durch Sozialleistungen, die Gewalt vor Ort war dafür nebensächlich.',
        'Öffentliche Demütigungen schwächten die Bindung an das Regime, weil sie die meisten abstießen.',
      ],
      'Wildt betont das Mittun vor Ort. Das widerspricht der bequemen Vorstellung, Verfolgung sei nur „von oben“ über eine passive Bevölkerung gekommen.',
    ),
    'wildt',
  ],
  [
    'sopade-quellenwert',
    'Die SPD-Führung im Exil sammelte von 1934 bis 1940 Berichte über die Stimmung in Deutschland. Vertrauensleute schickten sie heimlich aus dem Land.',
    multi(
      'Du willst die Zustimmung zum NS-Regime mit den Sopade-Berichten untersuchen, den Stimmungsberichten des SPD-Exilvorstands. Welche Einschränkungen gelten? Wähle alle zutreffenden.',
      ['Die Berichterstatter erreichten nur einen Ausschnitt der Bevölkerung', 'Die Verfasser hatten eigene Erwartungen als Regimegegner'],
      ['Die Berichte entstanden im Rückblick nach Kriegsende', 'Die Berichte geben amtliche Lagemeldungen der Behörden wieder', 'Die Berichte beruhen auf repräsentativen Befragungen'],
      'Die Berichte sind zeitnah und kritisch, aber keine Meinungsumfrage. Man vergleicht sie deshalb mit anderen Quellen, etwa Lageberichten der Gestapo.',
    ),
    'sopade',
  ],
  [
    'zeitstrahl',
    'Viele Maßnahmen, die Zustimmung schaffen sollten, fielen in die ersten vier Jahre der Diktatur. Sie verbanden Sozialpolitik und Außenpolitik.',
    timeline({
      mode: 'place',
      question: 'Lege die Schritte der NS-Sozial- und Außenpolitik auf den Zeitstrahl.',
      axis: { unit: 'date', min: '1933-06-01', max: '1937-01-01', step: 'month' },
      events: [
        { label: 'Arbeitsordnungsgesetz', date: '1934-01-01', tolerance: 3 },
        { label: 'Abstimmung im Saargebiet', date: '1935-01-01', tolerance: 2 },
        { label: 'Reichsarbeitsdienstgesetz', date: '1935-06-01', tolerance: 2 },
        { label: 'Einmarsch ins Rheinland', date: '1936-03-01', tolerance: 2 },
        { label: 'Vierjahresplan verkündet', date: '1936-09-01', tolerance: 2 },
      ],
      solution: 'Januar 1934, Januar 1935, Juni 1935, März 1936, September 1936',
      explanation: 'Innerhalb weniger Jahre wechselten soziale Angebote und außenpolitische Erfolge einander ab. Ab 1936 rückte die Kriegsvorbereitung offen in den Mittelpunkt.',
    }),
    'chronik',
  ],
  [
    'rad-quelle',
    'Seit 1935 mussten junge Männer einen Arbeitsdienst leisten. Das Gesetz beschrieb Zweck und Geist dieses Dienstes.',
    source({
      mode: 'text',
      question: 'Reichsarbeitsdienstgesetz 1935, § 1: Welche Stellen verpflichten, welche nennen ein Erziehungsziel und welche eine Arbeitsleistung?',
      source: original('Reichsregierung', 'Reichsarbeitsdienstgesetz, § 1', 1935, 'Reichsgesetzblatt 1935 I S. 769'),
      categories: ['Zwang', 'Erziehung', 'Arbeit'],
      segments: [
        { text: 'Der Reichsarbeitsdienst ist Ehrendienst am Deutschen Volke.' },
        { text: 'Alle jungen Deutschen beiderlei Geschlechts sind verpflichtet, ihrem Volke im Reichsarbeitsdienst zu dienen.', category: 'Zwang' },
        { text: 'Der Reichsarbeitsdienst soll die deutsche Jugend im Geiste des Nationalsozialismus zur Volksgemeinschaft und zur wahren Arbeitsauffassung […] erziehen.', category: 'Erziehung' },
        { text: 'Der Reichsarbeitsdienst ist zur Durchführung gemeinnütziger Arbeiten bestimmt.', category: 'Arbeit' },
      ],
      solution: 'Dienstpflicht, Erziehung zur „Volksgemeinschaft“, gemeinnützige Arbeiten',
      explanation: 'Der Dienst war zugleich Arbeitsmarktpolitik, Erziehungslager und Vorstufe zum Wehrdienst. Die Pflicht für Frauen wurde zunächst nur in Teilen umgesetzt.',
    }),
    'rad',
  ],
  [
    'ursache-wirkung',
    'Zustimmung im Nationalsozialismus hatte mehrere Quellen. Einige wirkten über das eigene Erleben, andere über Gefühle und Druck.',
    cause(
      'NS-Staat in den 1930er Jahren: Verbinde jede Maßnahme mit der Wirkung, die sie für die Zustimmung haben konnte.',
      [
        ['Aufträge für Rüstung und Bauten', 'Menschen erleben den Wechsel von Erwerbslosigkeit zu Arbeit'],
        ['Verzicht der Westmächte auf Gegenwehr', 'Hitler erscheint als Politiker, der ohne Krieg Erfolg hat'],
        ['Entlassung und Enteignung Verfolgter', 'Andere rücken auf Stellen und erwerben billig Besitz'],
        ['Verbot freier Gewerkschaften', 'Unzufriedene können sich kaum gemeinsam wehren'],
      ],
      'Arbeit, Erfolge, Vorteile und Entwaffnung der Gegner griffen ineinander. Zustimmung in einer Diktatur ist nie frei messbar.',
    ),
  ],
  [
    'werturteil',
    'Ein Sachurteil fragt, was Zustimmung erklärt. Ein Werturteil fragt, wie man das Verhalten nach heutigen Maßstäben beurteilt.',
    classify(
      'Zur Zustimmung im NS-Staat: Ordne die Sätze ein.',
      ['Sachurteil', 'Werturteil'],
      [
        ['Der Rückgang der Arbeitslosigkeit stärkte das Ansehen der Führung.', 0],
        ['Außenpolitische Erfolge banden auch frühere Skeptiker.', 0],
        ['Angst vor Denunziation erschwerte offene Kritik.', 0],
        ['Wer am Besitz Verfolgter verdiente, handelte unrecht.', 1],
        ['Ein Arbeitsplatz rechtfertigt kein Wegsehen bei Gewalt.', 1],
        ['Von Beamten hätte man mehr Widerspruch erwarten müssen.', 1],
      ],
      'Sachurteile lassen sich an Quellen prüfen. Werturteile brauchen einen offengelegten Maßstab, etwa die Menschenwürde, und die Kenntnis der damaligen Spielräume.',
    ),
  ],
])

// ---------------------------------------------------------------------------
// B  Terror
// ---------------------------------------------------------------------------
const TERROR = topic('terror', 'Nationalsozialismus', [
  [
    'heimtuecke-quelle',
    'Das Heimtückegesetz vom Dezember 1934 ersetzte eine Notverordnung von 1933. Verfahren führten vor allem die Sondergerichte.',
    source({
      mode: 'text',
      question: 'Heimtückegesetz 1934: Welche Stellen bestimmen, was geschützt wird, und welche, wie weit die Strafbarkeit in den Alltag reicht?',
      source: original('Reichsregierung', 'Gesetz gegen heimtückische Angriffe auf Staat und Partei, § 2 (Auszug)', 1934, 'Reichsgesetzblatt 1934 I S. 1269'),
      categories: ['Schutzgut', 'Reichweite'],
      segments: [
        { text: 'Wer öffentlich gehässige, hetzerische oder von niedriger Gesinnung zeugende Äußerungen' },
        { text: 'über leitende Persönlichkeiten des Staates oder der NSDAP., über ihre Anordnungen oder die von ihnen geschaffenen Einrichtungen macht,', category: 'Schutzgut' },
        { text: 'die geeignet sind, das Vertrauen des Volkes zur politischen Führung zu untergraben, wird mit Gefängnis bestraft.', category: 'Schutzgut' },
        { text: 'Den öffentlichen Äußerungen stehen nichtöffentliche böswillige Äußerungen gleich, wenn der Täter damit rechnet oder damit rechnen muß, daß die Äußerung in die Öffentlichkeit dringen werde.', category: 'Reichweite' },
      ],
      solution: 'Geschützt wird die Führung; strafbar ist auch das private Wort',
      explanation: 'Dehnbare Wörter wie „gehässig“ oder „niedrige Gesinnung“ ließen dem Gericht weiten Spielraum. So wurde auch das Gespräch am Küchentisch riskant.',
    }),
    'heimtuecke',
  ],
  [
    'sonder-quelle',
    'Seit März 1933 gab es in jedem Oberlandesgerichtsbezirk ein Sondergericht. Es verkürzte das gewohnte Strafverfahren erheblich.',
    source({
      mode: 'text',
      question: 'Verordnung über Sondergerichte 1933 und Volksgerichtshofgesetz 1934: Welche Sätze nehmen Angeklagten Schutzrechte, welche regeln nur Aufbau und Besetzung?',
      source: original('Reichsregierung', 'Verordnung über die Bildung von Sondergerichten, §§ 1, 9 und 16 (Auszug)', 1933, 'Verordnung vom 21. März 1933'),
      categories: ['weniger Schutz', 'nur Aufbau'],
      segments: [
        { text: 'Für den Bezirk jedes Oberlandesgerichts wird ein Sondergericht gebildet.', category: 'nur Aufbau' },
        { text: 'Eine mündliche Verhandlung über den Haftbefehl findet nicht statt.', category: 'weniger Schutz' },
        { text: 'Gegen Entscheidungen der Sondergerichte ist kein Rechtsmittel zulässig.', category: 'weniger Schutz' },
      ],
      second: {
        source: original('Reichsregierung', 'Gesetz zur Änderung des Strafrechts und des Strafverfahrens, Art. III und IV (Auszug)', 1934, 'Gesetz vom 24. April 1934'),
        segments: [
          { text: 'Zur Aburteilung von Hochverrats- und Landesverratssachen wird der Volksgerichtshof gebildet.', category: 'nur Aufbau' },
          { text: 'Anklagebehörde ist der Oberreichsanwalt.', category: 'nur Aufbau' },
          { text: 'Die Wahl des Verteidigers bedarf der Genehmigung durch den Vorsitzenden des Gerichts.', category: 'weniger Schutz' },
        ],
      },
      solution: 'Keine mündliche Haftverhandlung, kein Rechtsmittel, kein frei gewählter Verteidiger; die übrigen Sätze ordnen den Aufbau',
      explanation: 'Die Gerichte behielten die äußere Form eines Verfahrens. Entscheidend ist, welche Sicherungen wegfielen: Gerade sie schützen vor Irrtum und politischer Willkür.',
    }),
    'gerichte',
  ],
  [
    'sterilisation-quelle',
    'Das Gesetz zur Verhütung erbkranken Nachwuchses galt seit 1934. Die Nationalsozialisten begründeten es mit ihrer „Rassenhygiene“, einer menschenverachtenden Lehre.',
    source({
      mode: 'evidence',
      question: 'Gesetz zur Verhütung erbkranken Nachwuchses (1933): Welche Stellen zeigen, dass der Eingriff gegen den Willen der Betroffenen durchgesetzt werden konnte?',
      source: original('Reichsregierung', 'Gesetz zur Verhütung erbkranken Nachwuchses, §§ 1 und 12 (Auszug)', 1933, 'Reichsgesetzblatt 1933 I S. 529'),
      context: 'Die Wörter „erbkrank“ und „Unfruchtbarzumachende“ sind Täter- und Amtssprache: Sie machen Menschen zum Gegenstand eines Verfahrens.',
      statement: 'Der Staat durfte den Eingriff mit Gewalt erzwingen.',
      segments: [
        { text: 'Wer erbkrank ist, kann durch chirurgischen Eingriff unfruchtbar gemacht (sterilisiert) werden, […]' },
        { text: '[…] so ist sie auch gegen den Willen des Unfruchtbarzumachenden auszuführen, sofern nicht dieser allein den Antrag gestellt hat.', evidence: true },
        { text: 'Der beamtete Arzt hat bei der Polizeibehörde die erforderlichen Maßnahmen zu beantragen.' },
        { text: 'Soweit andere Maßnahmen nicht ausreichen, ist die Anwendung unmittelbaren Zwanges zulässig.', evidence: true },
      ],
      solution: 'Ausführung gegen den Willen und unmittelbarer Zwang',
      explanation: 'Rund 400.000 Menschen wurden zwangsweise sterilisiert. Ärzte, Gesundheitsämter, Gerichte und Polizei wirkten dabei zusammen.',
    }),
    'sterilisation',
  ],
  [
    'ermaechtigung',
    'Die Morde an kranken und behinderten Menschen beruhten nicht auf einem Gesetz. Hitler unterzeichnete im Herbst 1939 ein kurzes Schreiben auf eigenem Briefpapier.',
    source({
      mode: 'text',
      question: 'Täterquelle: Hitlers Schreiben, zurückdatiert auf den 1. September 1939. Welche Wörter beschönigen den Mord, welche benennen, wer handeln darf?',
      source: original('Adolf Hitler', 'Ermächtigung an Bouhler und Brandt', 1939, 'Nürnberger Dokument 630-PS; GHDI, Dokument 1528'),
      context: 'Das Schreiben ist kein Gesetz. „Gnadentod“ ist Tarnsprache: Die Opfer wurden gegen ihren Willen ermordet, niemand hatte um den Tod gebeten.',
      categories: ['wer handelt', 'beschönigt'],
      segments: [
        { text: 'Reichsleiter Bouhler und Dr. med. Brandt sind unter Verantwortung beauftragt,', category: 'wer handelt' },
        { text: 'die Befugnisse namentlich zu bestimmender Ärzte so zu erweitern,', category: 'wer handelt' },
        { text: 'dass nach menschlichem Ermessen unheilbar Kranken bei kritischer Beurteilung ihres Krankheitszustandes' },
        { text: 'der Gnadentod gewährt werden kann.', category: 'beschönigt' },
      ],
      solution: 'Handelnde: Bouhler, Brandt, bestimmte Ärzte; beschönigt: „Gnadentod gewährt“',
      explanation: 'Die Rückdatierung verband das Mordprogramm mit dem Kriegsbeginn. Das Regime hielt die Tötungen geheim, weil es für sie keine Rechtsgrundlage gab.',
    }),
    'aktion-t4',
  ],
  [
    't4-rechtlich',
    'Ärzte, Pflegekräfte und Verwaltung wirkten an den Krankenmorden mit. Mehrere Beschwerden bei der Justiz blieben ohne Erfolg.',
    mc(
      'Hitlers Ermächtigung zu den Krankenmorden von 1939 wurde nie als Gesetz verkündet. Was folgt daraus für ihre Beurteilung?',
      'Die Tötungen waren auch nach dem damals geltenden Strafrecht Mord und blieben ohne Rechtsgrundlage.',
      [
        'Sie waren rechtmäßig, weil im Führerstaat ein Schreiben Hitlers die Verkündung eines Gesetzes ersetzte.',
        'Sie waren rechtmäßig, weil das Sterilisationsgesetz von 1933 auch die Tötung Kranker erlaubte.',
        'Sie fielen unter das Kriegsrecht, weil das Schreiben auf den ersten Kriegstag datiert ist.',
      ],
      'Das Mordverbot des Strafgesetzbuchs war nie aufgehoben. Dass die Justiz dennoch kaum eingriff, zeigt ihre Unterordnung, nicht die Rechtmäßigkeit.',
    ),
    'aktion-t4',
  ],
  [
    'pirna',
    'Im Schloss Sonnenstein in Pirna bestand 1940 und 1941 eine Tötungsanstalt. 1941 wurden dort auch Häftlinge aus Konzentrationslagern ermordet.',
    mc(
      'In Pirna-Sonnenstein wurden 1941 neben den Kranken auch KZ-Häftlinge im Gas ermordet (Deckname „14f13“). Welchen Zusammenhang zeigt das?',
      'Personal und Technik der Krankenmorde wurden auf weitere Opfergruppen übertragen.',
      [
        'Die Krankenmorde und die Lager wurden organisatorisch völlig getrennt voneinander betrieben.',
        'Die Ermordung der Häftlinge war eine eigenmächtige Entscheidung des Anstaltspersonals.',
        'Die Tötungsanstalt vollstreckte an den Häftlingen zuvor gefällte Gerichtsurteile.',
      ],
      'Von den Krankenmorden führen personelle und technische Linien zu den Vernichtungslagern im besetzten Polen: Ein Teil des Personals wurde dorthin versetzt.',
    ),
    'pirna',
  ],
  [
    'gellately',
    'Robert Gellately untersuchte Akten der Gestapo und veröffentlichte 2001 „Backing Hitler“. Die Behörde hatte vergleichsweise wenige Beamte.',
    mc(
      'Robert Gellately („Backing Hitler“, 2001) betont, dass viele Gestapo-Verfahren durch Anzeigen aus der Bevölkerung begannen. Welche Folgerung ist gedeckt?',
      'Die Wirksamkeit des Terrors beruhte auch auf der Mitwirkung von Nachbarn und Kollegen.',
      [
        'Die Gestapo wartete im Wesentlichen ab und ermittelte kaum aus eigenem Antrieb.',
        'Wer anzeigte, handelte in der Regel aus fester nationalsozialistischer Überzeugung.',
        'Alle Gruppen der Bevölkerung waren durch Anzeigen in gleichem Maß gefährdet.',
      ],
      'Anzeigen hatten oft private Motive. Die Forschung warnt zugleich davor, die Initiative der Gestapo gegen politische Gegner und Juden zu unterschätzen.',
    ),
    'gellately',
  ],
  [
    'gestapo-forschung',
    'Ältere Darstellungen zeichneten die Gestapo als überall anwesende Macht. Neuere Regionalstudien prüften Personalstärke und Arbeitsweise.',
    classify(
      'Bild der „allgegenwärtigen Gestapo“: Welche Befunde relativieren es, welche zeigen trotzdem ihre Gefährlichkeit?',
      ['relativiert', 'gefährlich'],
      [
        ['Ganze Regionen hatten nur wenige Beamte', 0],
        ['Viele Fälle kamen erst durch Anzeigen an', 0],
        ['Spitzel überwachten nicht jeden Haushalt', 0],
        ['Haft ohne Richter war jederzeit möglich', 1],
        ['Ihre Verfügungen prüfte kein Verwaltungsgericht', 1],
        ['Verhöre wurden mit Misshandlungen geführt', 1],
      ],
      'Wenige Beamte bedeuteten nicht wenig Schrecken: Die Polizei handelte außerhalb rechtlicher Kontrolle, und gerade Verfolgte und Gegner standen unter starkem Druck.',
    ),
    'gestapo',
  ],
  [
    'apparat-schema',
    'Seit den ersten Jahren der Diktatur wuchsen Polizei und SS immer enger zusammen. Die Ämter unterschieden sich darin, ob sie zum Staat oder zur Partei gehörten.',
    scheme({
      mode: 'classify',
      scheme: {
        title: 'Terrorapparat',
        year: '1939',
        boxes: [
          { id: 'himmler', label: 'Himmler', row: 0, col: 1 },
          { id: 'rsha', label: 'Reichs-|sicherheits-|hauptamt', row: 1, col: 1 },
          { id: 'gestapo', label: 'Gestapo', row: 2, col: 0 },
          { id: 'kripo', label: 'Kriminal-|polizei', row: 2, col: 1 },
          { id: 'sd', label: 'SD', row: 2, col: 2 },
        ],
        relations: [
          { from: 'himmler', to: 'rsha', kind: 'weist' },
          { from: 'rsha', to: 'gestapo', kind: 'weist' },
          { from: 'rsha', to: 'kripo', kind: 'weist' },
          { from: 'rsha', to: 'sd', kind: 'weist' },
        ],
      },
      categories: ['Staatsamt', 'Parteiamt', 'verklammert'],
      answers: { himmler: 'verklammert', rsha: 'verklammert', gestapo: 'Staatsamt', kripo: 'Staatsamt', sd: 'Parteiamt' },
      question: 'Terrorapparat 1939: Welche Kästen waren staatliche Behörden, welche Parteieinrichtung, und wo waren Staat und SS verklammert?',
      solution: 'Staatsamt: Gestapo, Kripo; Parteiamt: SD; verklammert: Himmler, Reichssicherheitshauptamt',
      explanation: 'Die Verschmelzung von Polizei und SS löste die Polizei aus der normalen Verwaltung und der Kontrolle durch Gerichte. Ernst Fraenkel nannte diesen rechtlich ungebundenen Bereich 1941 den „Maßnahmenstaat“.',
    }),
    'apparat',
  ],
  [
    'zielgruppen',
    'Der Terror richtete sich zuerst gegen politische Gegner. Später traf er immer mehr Gruppen, die das Regime aus der „Volksgemeinschaft“ ausschloss.',
    match(
      'NS-Verfolgung: Ordne jeder Maßnahme die Menschen zu, gegen die sie sich vor allem richtete.',
      [
        ['„Schutzhaft“ nach dem Reichstagsbrand 1933', 'Kommunisten, Sozialdemokraten und Gewerkschafter'],
        ['Verschärfung des § 175 im Jahr 1935', 'Männer, die Männer liebten'],
        ['Grundlegender Erlass zur „Zigeunerplage“ 1938 (Behördensprache)', 'Sinti und Roma'],
        ['Verbot der Bibelforschervereinigung', 'Zeugen Jehovas'],
      ],
      'Menschen, die als „erbkrank“ eingestuft wurden',
      'Jede Maßnahme hatte eine eigene Begründung des Regimes, gemeinsam war ihnen der Entzug von Rechtsschutz. Die Sprache der Erlasse war selbst Teil der Verfolgung.',
    ),
    'gruppen',
  ],
  [
    'zeitstrahl',
    'Der Terrorapparat wurde schrittweise ausgebaut. Einige Schritte fallen in die Friedensjahre, andere in den Krieg.',
    timeline({
      mode: 'place',
      question: 'Lege die Schritte des NS-Terrors auf den Zeitstrahl.',
      axis: { min: 1933, max: 1945, step: 1, tickStep: 2 },
      events: [
        { label: 'Erstes Konzentrationslager Dachau', year: 1933, tolerance: 0 },
        { label: 'Himmler leitet die ganze Polizei', year: 1936, tolerance: 1 },
        { label: 'Krankenmorde beginnen', year: 1939, tolerance: 1 },
        { label: 'Freisler leitet den Volksgerichtshof', year: 1942, tolerance: 1 },
      ],
      solution: '1933, 1936, 1939, 1942',
      explanation: 'Gegner, Kranke, Regimekritiker: Der Kreis der Verfolgten und die Härte der Verfahren wuchsen, besonders nach Kriegsbeginn.',
    }),
    'chronik',
  ],
  [
    'lager-funktion',
    'Die ersten Lager entstanden 1933 oft als wilde Haftstätten der SA. Seit 1934 unterstanden die Konzentrationslager der SS.',
    multi(
      'Welche Merkmale kennzeichnen die „Schutzhaft“ in den Konzentrationslagern der NS-Zeit? Wähle alle zutreffenden.',
      ['Keine Anklage und kein Richter nötig', 'Keine festgelegte Dauer der Haft'],
      ['Vorausgegangenes Urteil eines Strafgerichts', 'Anspruch auf anwaltliche Vertretung im Lager', 'Entlassung nach Ablauf einer gesetzlichen Höchstfrist'],
      '„Schutzhaft“ ist ein beschönigender Begriff: Geschützt wurde niemand. Die Ungewissheit über die Dauer war selbst ein Mittel der Einschüchterung.',
    ),
    'schutzhaft',
  ],
  [
    'ursache-wirkung',
    'Terror wirkte nicht nur auf die unmittelbar Verfolgten. Er veränderte auch das Verhalten derer, die zusahen.',
    cause(
      'NS-Terror: Verbinde jede Praxis mit ihrer Wirkung auf die Gesellschaft.',
      [
        ['Berichte über Lagerhaft sickern durch', 'Viele schweigen aus Furcht, selbst dorthin zu kommen'],
        ['Private Äußerungen werden strafbar', 'Menschen überlegen, wem sie vertrauen können'],
        ['Verfolgung trifft ausgegrenzte Gruppen', 'Ein Teil der Mehrheit hält sich für nicht betroffen'],
        ['Kritiker werden öffentlich verurteilt', 'Möglicher Widerspruch wird abgeschreckt'],
      ],
      'Terror und Zustimmung schließen sich nicht aus: Wer sich selbst nicht bedroht sah, konnte Gewalt gegen andere hinnehmen oder begrüßen.',
    ),
  ],
  [
    'denunziation-debatte',
    'In Lehrbüchern wird gestritten, ob der NS-Staat eher ein Überwachungsstaat oder eine sich selbst überwachende Gesellschaft war. Beide Zuspitzungen haben Grenzen.',
    source({
      mode: 'text',
      question: 'Ordne die erfundenen Seminarbeiträge: Welche betonen die Rolle der Gesellschaft, welche die Macht des Apparats?',
      source: invented('Seminargespräch zur Gestapo (erfunden)'),
      categories: ['Gesellschaft', 'Apparat'],
      segments: [
        { text: 'Ohne Hinweise von Nachbarn hätte die Polizei von vielen Gesprächen nie erfahren.', category: 'Gesellschaft' },
        { text: 'Wer anzeigte, nutzte das Regime oft für eigene Streitigkeiten.', category: 'Gesellschaft' },
        { text: 'Erst die Haft ohne Richter machte aus einer Anzeige eine Lebensgefahr.', category: 'Apparat' },
        { text: 'Gegen organisierte Gegner ermittelte die Gestapo gezielt von sich aus.', category: 'Apparat' },
        { text: 'Die Gestapo ging 1933 aus der politischen Polizei der Länder hervor.' },
      ],
      solution: 'Gesellschaft: Sätze 1 und 2; Apparat: Sätze 3 und 4',
      explanation: 'Ein tragfähiges Urteil verbindet beide Ebenen: Anzeigen lieferten Anlässe, der rechtlose Apparat bestimmte die Folgen.',
    }),
  ],
  [
    'rechtsstaat-pruefung',
    'Ein Rechtsstaat bindet staatliches Handeln an Gesetze und unabhängige Kontrolle. An diesem Maßstab lässt sich der NS-Staat prüfen.',
    mc(
      'Im NS-Staat gab es weiterhin Gerichte, Gesetze und Verteidiger. Warum war er trotzdem kein Rechtsstaat?',
      'Polizei und SS konnten Menschen ohne wirksame richterliche Kontrolle verfolgen.',
      [
        'Weil die Richter seit 1933 überwiegend durch Laien aus der Partei ersetzt wurden.',
        'Weil die Gesetze der Weimarer Republik 1933 förmlich außer Kraft gesetzt wurden.',
        'Weil Urteile erst gültig wurden, wenn die örtliche Parteileitung sie bestätigte.',
      ],
      'Ernst Fraenkel („Der Doppelstaat“, 1941) unterschied Normen- und Maßnahmenstaat: Viele Regeln galten fort, doch die politische Polizei konnte sie jederzeit beiseiteschieben.',
    ),
    'doppelstaat',
  ],
])

// ---------------------------------------------------------------------------
// C  Entrechtung und Shoah
// ---------------------------------------------------------------------------
const SHOAH = topic('shoah', 'Holocaust', [
  [
    'definition-quelle',
    'Die Nürnberger Gesetze vom September 1935 wurden durch Verordnungen ergänzt. Diese legten fest, wen der Staat als Juden behandelte.',
    source({
      mode: 'text',
      question: 'Reichsbürgergesetz und Erste Verordnung dazu (1935): Welche Sätze nehmen Menschen Rechte, welche legen fest, wen das trifft?',
      source: original('Reichstag', 'Reichsbürgergesetz, §§ 1 und 2 (Auszug)', 1935, 'Reichsgesetzblatt 1935 I S. 1146'),
      context: 'Gesetze des NS-Staats: „Blut“ und „Rasse“ sind Begriffe einer rassistischen Ideologie ohne wissenschaftliche Grundlage.',
      categories: ['entzieht Rechte', 'bestimmt wen'],
      segments: [
        { text: 'Staatsangehöriger ist, wer dem Schutzverband des Deutschen Reiches angehört und ihm dafür besonders verpflichtet ist.' },
        { text: 'Der Reichsbürger ist der alleinige Träger der vollen politischen Rechte nach Maßgabe der Gesetze.', category: 'entzieht Rechte' },
      ],
      second: {
        source: original('Reichsregierung', 'Erste Verordnung zum Reichsbürgergesetz, §§ 2, 4 und 5 (Auszug)', 1935, 'Reichsgesetzblatt 1935 I S. 1333'),
        segments: [
          { text: 'Als volljüdisch gilt ein Großelternteil ohne weiteres, wenn er der jüdischen Religionsgemeinschaft angehört hat.', category: 'bestimmt wen' },
          { text: 'Ein Jude kann nicht Reichsbürger sein.', category: 'entzieht Rechte' },
          { text: 'Ihm steht ein Stimmrecht in politischen Angelegenheiten nicht zu; er kann ein öffentliches Amt nicht bekleiden.', category: 'entzieht Rechte' },
          { text: 'Jude ist, wer von mindestens drei der Rasse nach volljüdischen Großeltern abstammt.', category: 'bestimmt wen' },
        ],
      },
      solution: 'Rechteentzug: volle Rechte nur für „Reichsbürger“, die Juden nicht sein können; kein Stimmrecht, kein Amt; zwei Sätze bestimmen, wen es trifft',
      explanation: 'Der Satz über die Großeltern und ihre Religionsgemeinschaft entlarvt die „Rasselehre“: Festgestellt wurde die angebliche „Rasse“ der Großeltern über deren Religion. Die Definition war die Voraussetzung für alle weiteren Schritte.',
    }),
    'nuernberg',
  ],
  [
    'hilberg-phasen',
    'Raul Hilberg legte 1961 eine grundlegende Gesamtdarstellung der Judenvernichtung vor. Er beschrieb sie als einen Verwaltungsprozess mit aufeinander aufbauenden Schritten.',
    classify(
      'Raul Hilberg (1961) gliedert den Vernichtungsprozess in Definition, Enteignung, Konzentration und Vernichtung. Ordne die Maßnahmen diesen Schritten zu.',
      ['Definition', 'Enteignung', 'Konzentration', 'Vernichtung'],
      [
        ['Verordnung bestimmt, wer als Jude gilt', 0],
        ['Zwangsabgabe von einer Milliarde Reichsmark', 1],
        ['Verbot eigener Geschäfte und Handwerksbetriebe', 1],
        ['Einsperrung in Ghettos wie Warschau und Łódź', 2],
        ['Massenerschießungen in der besetzten Sowjetunion', 3],
        ['Ermordung durch Gas im Lager Treblinka', 3],
      ],
      'Jeder Schritt schuf die Bedingung für den nächsten: Wer erfasst, beraubt und abgesondert war, hatte kaum noch Möglichkeiten zu entkommen.',
    ),
    'hilberg',
  ],
  [
    'hilberg-grenze',
    'Hilberg stützte seine Untersuchung vor allem auf Akten deutscher Stellen. Spätere Forschung verband solche Akten stärker mit Zeugnissen der Verfolgten.',
    classify(
      'Hilberg rekonstruierte die Judenvernichtung vor allem aus Täterakten. Welche Fragen lassen sich so gut klären, und wofür braucht es vor allem Zeugnisse der Verfolgten?',
      ['Täterakten', 'Zeugnisse'],
      [
        ['Welche Behörden an der Beraubung mitwirkten', 0],
        ['In welcher Abfolge Verordnungen erlassen wurden', 0],
        ['Wie Deportationen verwaltungsmäßig geplant wurden', 0],
        ['Wie Familien die Entscheidung zur Flucht erlebten', 1],
        ['Was Menschen im Ghetto wussten und hofften', 1],
        ['Wie Verfolgte sich gegenseitig halfen', 1],
      ],
      'Saul Friedländer forderte eine „integrierte Geschichte“, die die Stimmen der Verfolgten einbezieht. Täterakten zeigen vor allem, was die Täter sahen und festhalten wollten.',
    ),
    'hilberg',
  ],
  [
    'zeitstrahl',
    'Zwischen 1938 und 1943 wurde aus Vertreibung Mord. Widerstand der Verfolgten gab es trotz aussichtsloser Lage.',
    timeline({
      mode: 'place',
      question: 'Lege die Ereignisse zur Verfolgung der europäischen Juden auf den Zeitstrahl.',
      axis: { unit: 'date', min: '1938-01-01', max: '1943-12-01', step: 'month' },
      events: [
        { label: 'Flüchtlingskonferenz in Évian', date: '1938-07-01', tolerance: 1 },
        { label: 'Novemberpogrom', date: '1938-11-01', tolerance: 1 },
        { label: 'Auswanderungsverbot', date: '1941-10-01', tolerance: 1 },
        { label: 'Wannsee-Besprechung', date: '1942-01-01', tolerance: 1 },
        { label: 'Aufstand im Warschauer Ghetto', date: '1943-04-01', tolerance: 3 },
      ],
      solution: 'Juli 1938, November 1938, Oktober 1941, Januar 1942, April 1943',
      explanation: 'Das Auswanderungsverbot fiel in die Zeit der ersten Massenmorde und Deportationen: Fliehen sollte nun niemand mehr können.',
    }),
    'chronik',
  ],
  [
    'beraubung-quelle',
    'Wenige Tage nach dem Novemberpogrom 1938 verkündete das Regime an einem einzigen Tag mehrere Verordnungen. Sie trafen die wirtschaftliche Grundlage der Verfolgten.',
    source({
      mode: 'text',
      question: 'Zwei Verordnungen vom 12. November 1938: Welche Sätze greifen auf Geld und Ansprüche der Verfolgten zu, welche verbieten ihnen eine Berufstätigkeit?',
      source: original('Hermann Göring, Beauftragter für den Vierjahresplan', 'Verordnung zur Wiederherstellung des Straßenbildes bei jüdischen Gewerbebetrieben, § 2', 1938, 'Reichsgesetzblatt 1938 I S. 1581'),
      context: 'Die Nationalsozialisten hatten das Pogrom selbst organisiert. Die Verordnung wälzte die Schäden auf die Opfer ab.',
      categories: ['Vermögen', 'Beruf'],
      segments: [
        { text: 'Die Kosten der Wiederherstellung trägt der Inhaber der betroffenen jüdischen Gewerbebetriebe und Wohnungen.', category: 'Vermögen' },
        { text: 'Versicherungsansprüche von Juden deutscher Staatsangehörigkeit werden zugunsten des Reichs beschlagnahmt.', category: 'Vermögen' },
      ],
      second: {
        source: original('Hermann Göring, Beauftragter für den Vierjahresplan', 'Verordnung zur Ausschaltung der Juden aus dem deutschen Wirtschaftsleben, §§ 1, 2 und 4 (Auszug)', 1938, 'Reichsgesetzblatt 1938 I S. 1580'),
        segments: [
          { text: 'Juden […] ist vom 1. Januar 1939 ab der Betrieb von Einzelhandelsverkaufsstellen, Versandgeschäften oder Bestellkontoren sowie der selbständige Betrieb eines Handwerks untersagt.', category: 'Beruf' },
          { text: 'Ein Jude kann vom 1. Januar 1939 ab nicht mehr Betriebsführer im Sinne des Gesetzes zur Ordnung der nationalen Arbeit vom 20. Januar 1934 […] sein.', category: 'Beruf' },
          { text: 'Der Reichswirtschaftsminister wird ermächtigt, im Einvernehmen mit den beteiligten Reichsministern die zu dieser Verordnung erforderlichen Durchführungsbestimmungen zu erlassen.' },
        ],
      },
      solution: 'Vermögen: Kosten der Schäden und beschlagnahmte Versicherungsansprüche; Beruf: Verbot von Handel, Handwerk und Betriebsleitung',
      explanation: 'Beraubung und Berufsverbot griffen ineinander. Am selben Tag wurde den Juden außerdem eine Zwangsabgabe von einer Milliarde Reichsmark auferlegt, im Tätertext „Sühneleistung“ genannt: Die Opfer sollten für die an ihnen verübte Gewalt zahlen. Verarmte Menschen konnten eine Ausreise noch schwerer bezahlen, obwohl das Regime sie zugleich dazu drängte.',
    }),
    'beraubung',
  ],
  [
    'stern-quelle',
    'Seit September 1941 galt im Reich eine Polizeiverordnung über die Kennzeichnung von Juden. Wenige Wochen später begannen die Deportationen aus dem Reichsgebiet.',
    source({
      mode: 'text',
      question: 'Polizeiverordnung zum „Judenstern“ (1941): Welche Bestimmungen machen Menschen sichtbar, welche schränken sie zusätzlich ein?',
      source: original('Reichsminister des Innern', 'Polizeiverordnung über die Kennzeichnung der Juden, §§ 1 und 2 (Auszug)', 1941, 'Reichsgesetzblatt 1941 I S. 547'),
      context: 'Das Zwangszeichen war ein Mittel der Demütigung und Kontrolle; die Wortwahl ist die der Verfolger.',
      categories: ['sichtbar machen', 'einschränken'],
      segments: [
        { text: 'Juden, die das sechste Lebensjahr vollendet haben, ist es verboten, sich in der Öffentlichkeit ohne einen Judenstern zu zeigen.', category: 'sichtbar machen' },
        { text: 'Er ist sichtbar auf der linken Brustseite des Kleidungsstücks fest aufgenäht zu tragen.', category: 'sichtbar machen' },
        { text: 'Juden ist es verboten […] den Bereich ihrer Wohngemeinde zu verlassen, ohne eine schriftliche Erlaubnis der Ortspolizeibehörde bei sich zu führen […]', category: 'einschränken' },
        { text: 'Juden ist es verboten […] Orden, Ehrenzeichen und sonstige Abzeichen zu tragen.', category: 'einschränken' },
      ],
      solution: 'Sichtbar: Zwang zum Zeichen ab sechs Jahren; Einschränkung: Verlassen des Wohnorts und Tragen von Orden verboten',
      explanation: 'Die Kennzeichnung geschah vor aller Augen. Niemand in deutschen Städten konnte später sagen, die Ausgrenzung sei unsichtbar gewesen.',
    }),
    'stern',
  ],
  [
    'wannsee-tarnsprache',
    'Am 20. Januar 1942 besprachen 15 Vertreter von SS, Partei und Ministerien die weitere Planung. Adolf Eichmann verfasste das Protokoll.',
    source({
      mode: 'text',
      question: 'Täterquelle Wannsee-Protokoll (1942): Welche Sätze regeln, wer die Leitung hat, welche verschleiern Deportation und Mord mit Tarnwörtern?',
      source: original('Adolf Eichmann (Protokollführer)', 'Besprechungsprotokoll der Wannsee-Konferenz (Auszug)', 1942, 'Politisches Archiv des Auswärtigen Amts; Wortlaut nach GHDI'),
      context: '„Endlösung“ und „Evakuierung“ sind Tarnwörter: Gemeint war die Verschleppung in den Tod.',
      categories: ['Leitung', 'Tarnsprache'],
      segments: [
        { text: 'Die Federführung […] liege ohne Rücksicht auf geographische Grenzen zentral beim Reichsführer-SS und Chef der Deutschen Polizei (Chef der Sicherheitspolizei und des SD).', category: 'Leitung' },
        { text: 'Inzwischen hat der Reichsführer-SS und Chef der Deutschen Polizei im Hinblick auf die Gefahren einer Auswanderung im Kriege und im Hinblick auf die Möglichkeiten des Ostens die Auswanderung von Juden verboten.' },
        { text: 'Anstelle der Auswanderung ist nunmehr als weitere Lösungsmöglichkeit nach entsprechender vorheriger Genehmigung durch den Führer die Evakuierung der Juden nach dem Osten getreten.', category: 'Tarnsprache' },
        { text: 'Im Zuge der praktischen Durchführung der Endlösung wird Europa vom Westen nach Osten durchgekämmt.', category: 'Tarnsprache' },
      ],
      solution: 'Leitung: erster Satz; Tarnsprache: „Evakuierung“ und „durchgekämmt“',
      explanation: 'Der erste Satz sichert der SS den Führungsanspruch gegenüber den Ministerien; ausgelassen ist dort das Tarnwort „Endlösung“ für den Mord. „Evakuierung“ und „durchgekämmt“ klingen nach Verwaltung und meinen Verschleppung und Tod.',
    }),
    'wannsee',
  ],
  [
    'wannsee-aussagewert',
    'Von den 30 Ausfertigungen des Wannsee-Protokolls ist eine erhalten. Mitarbeiter der amerikanischen Anklage fanden sie 1947 in Akten des Auswärtigen Amts.',
    multi(
      'Was lässt sich mit dem Protokoll der Wannsee-Konferenz (Januar 1942) belegen? Wähle alle zutreffenden Aussagen.',
      ['Hohe Stellen der Verwaltung wurden in das Mordprogramm eingebunden', 'Die Planung zielte auch auf Juden in nicht besetzten Staaten Europas'],
      ['An diesem Tag wurde mit der Ermordung von Juden erst begonnen', 'Das Protokoll gibt die Gespräche wörtlich und vollständig wieder', 'Mehrere Ministerien verweigerten dort offen ihre Beteiligung'],
      'Massenerschießungen liefen seit dem Sommer 1941, in Chełmno wurde seit Dezember 1941 mit Gas gemordet. Die Besprechung koordinierte ein Verbrechen, das bereits begonnen hatte.',
    ),
    'wannsee',
  ],
  [
    'auswanderung-huerden',
    'Bis September 1939 verließen rund 282.000 Juden Deutschland. Viele andere suchten vergeblich nach einem Aufnahmeland.',
    cause(
      '„Warum gingen sie nicht einfach?“ Verbinde jedes Hindernis für Juden im NS-Herrschaftsbereich mit seiner Folge.',
      [
        ['Der Staat zieht Vermögen ein', 'Flüchtende kämen fast mittellos an und sind weniger willkommen'],
        ['Viele Staaten begrenzen die Einwanderung', 'Ein Visum ist oft nicht oder erst nach langem Warten zu bekommen'],
        ['Der Krieg beginnt 1939', 'Reisewege und viele Zielländer werden versperrt'],
        ['Das Regime verbietet 1941 die Ausreise', 'Flucht ist nur noch heimlich und unter Lebensgefahr möglich'],
      ],
      'Die Frage nach dem „einfach Gehen“ übersieht diese Hürden und auch Bindungen an Familie, Sprache und Heimat.',
    ),
    'emigration',
  ],
  [
    'evian',
    'Im Juli 1938 berieten Vertreter von 32 Staaten in Évian über die Flüchtlinge aus Deutschland und Österreich. Eingeladen hatte der US-Präsident.',
    mc(
      'Konferenz von Évian 1938: Die Delegierten äußerten Mitgefühl, die meisten Staaten wollten aber nicht mehr Flüchtlinge aufnehmen. Welches Urteil ist gedeckt?',
      'Die Weigerung vieler Staaten verengte die Fluchtwege, ohne die deutsche Verantwortung zu mindern.',
      [
        'Die Konferenz öffnete Fluchtwege, sodass Verfolgte seither ohne Schwierigkeiten ausreisen konnten.',
        'Die Verantwortung für die Verfolgung ging damit auf die Staaten über, die Flüchtlinge abwiesen.',
        'Die Weigerung zeigt, dass die Staaten über die Verfolgung in Deutschland nicht unterrichtet waren.',
      ],
      'Zwei Fragen sind zu trennen: Wer verfolgte, und wer half nicht? Die Verfolgung ging vom NS-Staat aus; die Abschottung anderer verschärfte die Lage.',
    ),
    'emigration',
  ],
  [
    'ringelblum',
    'Im Warschauer Ghetto sammelte eine geheime Gruppe um den Historiker Emanuel Ringelblum Tagebücher, Plakate und Berichte. Teile überdauerten in Metallkisten und Milchkannen.',
    mc(
      'Die Untergrundgruppe „Oneg Schabbat“ vergrub im Warschauer Ghetto ein Archiv. Warum verändert es das Bild, das Täterakten allein vermitteln?',
      'Es zeigt Verfolgte als Handelnde, die ihr Erleben selbst für die Nachwelt festhielten.',
      [
        'Es belegt, dass die deutschen Besatzer die Zustände im Ghetto offen dokumentieren ließen.',
        'Es ersetzt die Täterakten, weil Berichte Verfolgter keine Quellenkritik benötigen.',
        'Es entstand nach dem Krieg und ordnet die Ereignisse deshalb mit größerem Abstand.',
      ],
      'Von den Beteiligten überlebten nur wenige; Ringelblum wurde 1944 mit seiner Familie ermordet. Auch diese Zeugnisse werden quellenkritisch gelesen, aber sie geben den Verfolgten eine Stimme.',
    ),
    'ringelblum',
  ],
  [
    'quellengruppen',
    'Zur Shoah gibt es Zeugnisse sehr verschiedener Herkunft. Wer sie entstehen ließ und wann, bestimmt, was sie zeigen können.',
    classify(
      'Quellen zur Shoah: Ordne sie nach ihrem Ursprung.',
      ['von Tätern', 'von Verfolgten', 'nach 1945'],
      [
        ['Meldungen der Einsatzgruppen an Berlin', 0],
        ['Protokoll der Wannsee-Besprechung', 0],
        ['Tagebuch aus dem Ringelblum-Archiv', 1],
        ['Nussbaums „Selbstbildnis mit Judenpaß“', 1],
        ['Zeugenaussage im Frankfurter Auschwitz-Prozess', 2],
        ['Urteil im Jerusalemer Eichmann-Prozess', 2],
      ],
      'Täterquellen belegen Planung und Ausführung in verschleiernder Sprache. Zeugnisse Verfolgter zeigen Erfahrung und Handeln; Aussagen nach 1945 verbinden Erinnerung mit Abstand.',
    ),
  ],
  [
    'nussbaum',
    'Der Maler Felix Nussbaum aus Osnabrück emigrierte 1935 nach Belgien. 1944 wurde er mit seiner Frau Felka Platek nach Auschwitz deportiert und ermordet.',
    mc(
      'Der jüdische Maler Felix Nussbaum lebte seit 1935 in Belgien und wurde 1944 von dort nach Auschwitz deportiert. Was macht sein Lebensweg über die Emigration deutlich?',
      'Flucht schützte nur so lange, wie das Zufluchtsland nicht unter deutsche Herrschaft geriet.',
      [
        'Wer vor 1939 ausgereist war, blieb im Zufluchtsland dauerhaft vor Deportation geschützt.',
        'Die Deportationen erfassten Juden mit deutschem Pass, aber keine Geflüchteten im Ausland.',
        'Die Verfolgung in Belgien ging von der dortigen Regierung aus und nicht von Deutschland.',
      ],
      'Deutschland besetzte Belgien 1940. Nussbaum wurde interniert, konnte fliehen und lebte versteckt, bis er im Juni 1944 entdeckt und verhaftet wurde.',
    ),
    'nussbaum',
  ],
  [
    'mitwirkung',
    'Der Massenmord wurde nicht allein von der SS ausgeführt. Viele Behörden erledigten Teilaufgaben, die wie gewöhnliche Verwaltung aussahen.',
    match(
      'Deportationen im Zweiten Weltkrieg: Welche Stelle übernahm welchen Beitrag?',
      [
        ['Reichsbahn', 'stellt Züge und Fahrpläne bereit'],
        ['Finanzämter', 'verwerten das Eigentum der Verschleppten'],
        ['Ordnungspolizei', 'bewacht Transporte und erschießt Menschen'],
        ['Auswärtiges Amt', 'drängt verbündete Staaten zur Auslieferung'],
      ],
      'leitet die Vernichtungslager im besetzten Polen',
      'Arbeitsteilung erleichterte es, die eigene Mitverantwortung zu übersehen oder zu leugnen. Die Forschung zeigt, dass viele Beteiligte wussten oder wissen konnten, wozu ihr Beitrag diente.',
    ),
    'mitwirkung',
  ],
  [
    'selbstbehauptung',
    'Ein verbreitetes Bild zeigt die Verfolgten als passiv. Die Forschung hat vielfältige Formen der Selbstbehauptung unter extremen Bedingungen belegt.',
    multi(
      'Welche Beispiele widerlegen das Bild, die verfolgten Juden hätten alles widerstandslos hingenommen? Wähle alle zutreffenden.',
      ['Aufstand im Warschauer Ghetto im Frühjahr 1943', 'Aufstand von Häftlingen im Lager Sobibor 1943', 'Geheime Dokumentation durch Ringelblums Gruppe'],
      ['Behauptung des Warschauer Ghettos gegen die Besatzer bis Kriegsende', 'Ende der Deportationen aus Warschau durch Verhandlungen des Judenrats'],
      'Widerstand hatte wenig Aussicht auf Rettung vieler. Dass er dennoch geleistet wurde, widerspricht dem Vorwurf der Passivität, ohne denen etwas vorzuwerfen, die nicht kämpfen konnten.',
    ),
    'selbstbehauptung',
  ],
  [
    'browning-goldhagen',
    'Christopher Browning untersuchte 1992 ein Hamburger Reserve-Polizeibataillon, das Juden erschoss. Daniel Goldhagen kam 1996 anhand derselben Einheit zu einem anderen Schluss.',
    classify(
      'Warum mordeten Polizisten? Browning (1992) betont Gruppendruck und Gewöhnung bei „ganz normalen Männern“, Goldhagen (1996) einen mörderischen deutschen Antisemitismus. Wen stützt der Befund?',
      ['eher Browning', 'eher Goldhagen'],
      [
        ['Männer schießen mit, um nicht als schwach zu gelten', 0],
        ['Beim ersten Einsatz reagieren viele verstört, später abgestumpft', 0],
        ['Täter quälen Opfer aus eigenem Antrieb und ohne Befehl', 1],
        ['Täter äußern in Briefen Zustimmung zum Judenmord', 1],
      ],
      'Einzelne Befunde entscheiden den Streit nicht. Kritiker hielten Goldhagen vor, Unterschiede zwischen Tätern und die Beteiligung Nichtdeutscher zu unterschätzen; Forscher verbinden heute Weltanschauung und Situation.',
    ),
    'taeter',
  ],
])

// ---------------------------------------------------------------------------
// D  Verweigerung und Widerstand
// ---------------------------------------------------------------------------
const WIDERSTAND = topic('widerstand', 'Widerstand gegen den Nationalsozialismus', [
  [
    'loewenthal-formen',
    'Richard Löwenthal schlug 1982 vor, abweichendes Verhalten im NS-Staat nach seiner Art zu unterscheiden. Nicht jedes zielte auf den Sturz der Diktatur.',
    classify(
      'Löwenthal (1982) unterscheidet bewusste politische Opposition, gesellschaftliche Verweigerung und weltanschauliche Dissidenz. Ordne die Fälle aus dem NS-Staat zu.',
      ['Opposition', 'Verweigerung', 'Dissidenz'],
      [
        ['Illegale Parteigruppe druckt Schriften gegen das Regime', 0],
        ['Offiziere planen den Sturz der Regierung', 0],
        ['Eltern halten ihr Kind vom Jugendverband fern', 1],
        ['Bauern liefern heimlich weniger ab als verlangt', 1],
        ['Autor schreibt im Verborgenen gegen das Menschenbild', 2],
        ['Gelehrte halten an verfemten Lehren fest', 2],
      ],
      'Die Unterscheidung verhindert, dass jede Abweichung als Umsturzversuch gilt, erkennt aber an, dass auch Verweigern und Andersdenken Grenzen der Herrschaft zeigen und Folgen haben konnten.',
    ),
    'begriff',
  ],
  [
    'begriff-debatte',
    'In der Forschung wird zwischen einem engen und einem weiten Widerstandsbegriff unterschieden. Der enge verlangt die Absicht, die Herrschaft zu überwinden.',
    source({
      mode: 'text',
      question: 'Ordne die erfundenen Diskussionsbeiträge zum NS-Staat: Wer vertritt einen engen, wer einen weiten Widerstandsbegriff?',
      source: invented('Streitgespräch zum Widerstandsbegriff (erfunden)'),
      categories: ['eng', 'weit'],
      segments: [
        { text: 'Widerstand sollte nur heißen, was auf das Ende der Diktatur zielte.', category: 'eng' },
        { text: 'Wer bloß meckerte und sonst mitmachte, hat keinen Widerstand geleistet.', category: 'eng' },
        { text: 'Schon wer sich dem Zugriff des Regimes im Alltag entzog, setzte ihm Grenzen und zählt dazu.', category: 'weit' },
        { text: 'Auch das heimliche Helfen ohne politisches Programm war eine Form des Widerstehens.', category: 'weit' },
        { text: 'Die Gestapo verfolgte sehr unterschiedliche Formen abweichenden Verhaltens.' },
      ],
      solution: 'Eng: Sätze 1 und 2; weit: Sätze 3 und 4',
      explanation: 'Beide Begriffe haben Kosten: Der enge übersieht mutiges Handeln im Kleinen, der weite kann eine angepasste Gesellschaft widerständiger erscheinen lassen, als sie war.',
    }),
    'begriff',
  ],
  [
    'enzyklika-quelle',
    'Die Enzyklika „Mit brennender Sorge“ wurde 1937 in deutscher Sprache von den Kanzeln verlesen. Die katholische Kirche hatte 1933 ein Konkordat mit dem Reich geschlossen.',
    source({
      mode: 'text',
      question: 'Enzyklika „Mit brennender Sorge“ (1937): Welche Stellen wenden sich gegen die NS-Weltanschauung, welche gegen den Bruch von Vereinbarungen mit der Kirche?',
      source: original('Papst Pius XI.', 'Enzyklika „Mit brennender Sorge“ (Auszüge)', 1937, 'amtliche deutsche Fassung, vatican.va'),
      categories: ['Weltanschauung', 'Vertragsbruch'],
      segments: [
        { text: '[…] wie von der anderen Seite die Vertragsumdeutung, die Vertragsumgehung, die Vertragsaushöhlung, schließlich die mehr oder minder öffentliche Vertragsverletzung zum ungeschriebenen Gesetz des Handelns gemacht wurden.', category: 'Vertragsbruch' },
        { text: '[…] wo der offene Kampf gegen die konkordatgeschützte Bekenntnisschule […] den erschütternden Ernst der Lage […] kennzeichnen […]', category: 'Vertragsbruch' },
        { text: 'Wer die Rasse, oder das Volk, oder den Staat […] zur höchsten Norm aller, auch der religiösen Werte macht und sie mit Götzenkult vergöttert, der verkehrt und fälscht die gottgeschaffene und gottbefohlene Ordnung der Dinge.', category: 'Weltanschauung' },
        { text: 'Sie [Gottes Gebote] gelten unabhängig von Zeit und Raum, von Land und Rasse.', category: 'Weltanschauung' },
      ],
      solution: 'Weltanschauung: Vergötzung von Rasse, Volk und Staat, Gebote für alle „Rassen“; Vertragsbruch: Umgehung des Konkordats, Kampf gegen die Bekenntnisschule',
      explanation: 'Das Schreiben verteidigt Glaubenslehre und kirchliche Rechte. Zum Sturz des Regimes ruft es nicht auf; es ist vor allem Selbstbehauptung der Kirche mit weltanschaulicher Kritik.',
    }),
    'enzyklika',
  ],
  [
    'enzyklika-grenze',
    'Die Enzyklika von 1937 wurde heimlich gedruckt und an die Pfarreien verteilt. Die Gestapo ging anschließend gegen beteiligte Druckereien vor.',
    mc(
      '„Mit brennender Sorge“ (1937) verurteilt die Vergötzung der „Rasse“. Welche Grenze hat das Schreiben als Zeugnis gegen das NS-Unrecht?',
      'Die Entrechtung der Juden wird darin nicht ausdrücklich beim Namen genannt.',
      [
        'Es wurde erst nach Kriegsende veröffentlicht und blieb damals unbekannt.',
        'Es billigt die Rassenlehre, solange der Staat das Konkordat einhält.',
        'Es richtet sich allein an Regierungen im Ausland und nicht an Gläubige.',
      ],
      'Der Protest war öffentlich und riskant, verteidigte aber vor allem Glauben und Kirche. Eine ausdrückliche Anklage der Judenverfolgung enthält er nicht.',
    ),
    'enzyklika',
  ],
  [
    'barmen-quelle',
    'Im Mai 1934 verabschiedete die Bekennende Kirche in Barmen eine theologische Erklärung. Sie richtete sich gegen die regimetreuen „Deutschen Christen“.',
    source({
      mode: 'evidence',
      question: 'Barmer Theologische Erklärung (1934): Welche Stellen weisen den Anspruch eines Staates zurück, den ganzen Menschen zu beherrschen?',
      source: original('Bekenntnissynode der Deutschen Evangelischen Kirche', 'Barmer Theologische Erklärung, Verwerfungssätze (Auszug)', 1934, 'Wortlaut nach ekd.de'),
      statement: 'Der Staat darf nicht über alle Bereiche des Lebens verfügen.',
      segments: [
        { text: 'Wir verwerfen die falsche Lehre, als gebe es Bereiche unseres Lebens, in denen wir nicht Jesus Christus, sondern anderen Herren zu eigen wären […]', evidence: true },
        { text: 'Wir verwerfen die falsche Lehre, als dürfe die Kirche die Gestalt ihrer Botschaft und ihrer Ordnung ihrem Belieben oder dem Wechsel der jeweils herrschenden weltanschaulichen und politischen Überzeugungen überlassen.' },
        { text: 'Wir verwerfen die falsche Lehre, als könne und dürfe sich die Kirche abseits von diesem Dienst besondere, mit Herrschaftsbefugnissen ausgestattete Führer geben und geben lassen.' },
        { text: 'Wir verwerfen die falsche Lehre, als solle und könne der Staat über seinen besonderen Auftrag hinaus die einzige und totale Ordnung menschlichen Lebens werden […]', evidence: true },
      ],
      solution: 'Kein Bereich gehört „anderen Herren“; der Staat darf nicht totale Ordnung werden',
      explanation: 'Die Erklärung argumentiert theologisch. Ihr Nein zum totalen Anspruch hatte politische Bedeutung, war aber noch kein Programm zum Sturz der Diktatur.',
    }),
    'barmen',
  ],
  [
    'rose-aktion-vergleich',
    'Die Münchner Gruppe „Weiße Rose“ verfasste 1942 ihre ersten Flugblätter. Im Kreisauer Kreis beriet man 1943 ein Aktionsprogramm nach einem Entwurf des Sozialdemokraten Carlo Mierendorff.',
    source({
      mode: 'text',
      question: 'Weiße Rose (1942) und Aktionsprogramm aus dem Kreisauer Kreis (1943): Welche Sätze beschreiben ein Ziel für den Staat, welche den Weg dorthin?',
      source: original('Weiße Rose', 'Flugblätter I und III (Auszüge)', 1942, 'Hans Scholl und Alexander Schmorell; Wikisource'),
      categories: ['Zielbild', 'Weg'],
      segments: [
        { text: 'Leistet passiven Widerstand – Widerstand – wo immer Ihr auch seid […]', category: 'Weg' },
        { text: '[…] jeder einzelne Mensch hat einen Anspruch auf einen brauchbaren und gerechten Staat, der die Freiheit des Einzelnen als auch das Wohl der Gesamtheit, sichert.', category: 'Zielbild' },
      ],
      second: {
        source: original('Sozialistische Aktion (Entwurf Carlo Mierendorff)', 'Aktionsprogramm, 14. Juni 1943 (Auszug)', 1943, 'Gedenkstätte Deutscher Widerstand, Faksimile 12.2'),
        segments: [
          { text: 'Nur die Einheitsfront aller Feinde des Nationalsozialismus kann diese Tat vollbringen.', category: 'Weg' },
          { text: 'Ein neues Deutschland muss erstehen, worin sich das schaffende Volk sein Leben im Geist wahrer Freiheit selbst ordnet.', category: 'Zielbild' },
        ],
      },
      solution: 'Ziel: gerechter Staat, Selbstordnung in Freiheit; Weg: passiver Widerstand, Bündnis aller Gegner',
      explanation: 'Beide denken über den Sturz hinaus. Die Studierenden setzen beim Gewissen der Einzelnen an, das Programm bei einem breiten Bündnis politischer Lager.',
    }),
    'programme',
  ],
  [
    'aktion-quelle',
    'Der Kreisauer Kreis um Helmuth James von Moltke und Peter Yorck von Wartenburg plante für die Zeit nach Hitler. Zu ihm gehörten Menschen sehr verschiedener politischer Herkunft.',
    source({
      mode: 'text',
      question: 'Aktionsprogramm vom Juni 1943: Welche Forderungen betreffen Recht und Gewissensfreiheit, welche die Wirtschaftsordnung?',
      source: original('Sozialistische Aktion (Entwurf Carlo Mierendorff)', 'Aktionsprogramm, Forderungen (Auszug)', 1943, 'Gedenkstätte Deutscher Widerstand, Faksimile 12.2'),
      categories: ['Freiheitsrechte', 'Wirtschaft'],
      segments: [
        { text: 'Wiederherstellung von Recht und Gerechtigkeit.', category: 'Freiheitsrechte' },
        { text: 'Beseitigung des Gewissenszwanges und unbedingte Toleranz in Glaubens-, Rassen- und Nationalitätenfragen.', category: 'Freiheitsrechte' },
        { text: 'Enteignung der Schlüsselbetriebe der Schwerindustrie zu Gunsten des deutschen Volkes […]', category: 'Wirtschaft' },
        { text: 'Selbstverwaltung der Wirtschaft unter gleichberechtigter Mitwirkung des arbeitenden Volkes […]', category: 'Wirtschaft' },
      ],
      solution: 'Freiheitsrechte: Recht und Toleranz; Wirtschaft: Enteignung der Schlüsselbetriebe und Mitwirkung',
      explanation: 'Die Verbindung aus Rechtsstaat und sozialistischer Wirtschaftsordnung zeigt, dass Widerstandsgruppen nicht einfach die Bundesrepublik vorwegnahmen.',
    }),
    'programme',
  ],
  [
    'weimar-lehre',
    'Viele Gegner Hitlers hatten die Kämpfe der Weimarer Parteien erlebt. Ihre Zukunftspläne reagierten auch darauf.',
    mc(
      'Im Aktionsprogramm von 1943 heißt es, nie wieder dürfe „die Arbeiterschaft sich im Bruderkampf zerfleischen“. Welche Erfahrung steht dahinter?',
      'Die Spaltung von SPD und KPD hatte gemeinsames Handeln gegen die Nationalsozialisten verhindert.',
      [
        'Die Einheit von SPD und KPD hatte bürgerliche Wähler zu den Nationalsozialisten getrieben.',
        'Der Streit zwischen den Kirchen hatte das Ermächtigungsgesetz im Reichstag ermöglicht.',
        'Die Gewerkschaften hatten 1933 mit einem Generalstreik gekämpft und waren blutig unterlegen.',
      ],
      'Die Lehre aus der Niederlage war ein Bündnis über alte Lagergrenzen. Nach 1945 wurde die Einheit der Arbeiterbewegung in Ost und West sehr verschieden verstanden.',
    ),
    'weimar',
  ],
  [
    'einzelne',
    'Widerstand ging auch von Einzelnen und kleinen Kreisen ohne große Organisation aus. Ihre Mittel und Motive waren verschieden.',
    match(
      'Handeln gegen das NS-Regime: Wer tat was?',
      [
        ['Georg Elser', 'baute allein eine Bombe gegen Hitler (1939)'],
        ['Otto und Elise Hampel', 'legten handgeschriebene Postkarten in Berlin aus'],
        ['Bernhard Lichtenberg', 'betete in Berlin öffentlich für die verfolgten Juden'],
        ['Sophie Scholl', 'verteilte Flugblätter an der Münchner Universität'],
      ],
      'zündete 1944 eine Bombe im Führerhauptquartier',
      'Elser wurde 1945 ermordet, die Hampels und Sophie Scholl wurden 1943 hingerichtet, Lichtenberg starb 1943 auf dem Weg nach Dachau. Stauffenberg verübte das Attentat von 1944.',
    ),
    'einzelne',
  ],
  [
    'rettung',
    'Einige Menschen versteckten Verfolgte oder versorgten sie mit Papieren und Lebensmitteln. Yad Vashem ehrt nichtjüdische Retter als „Gerechte unter den Völkern“.',
    mc(
      'Wer im NS-Staat Juden versteckte, verfolgte meist kein Umsturzprogramm. Warum gehört solche Hilfe dennoch in die Geschichte des Widerstehens?',
      'Sie durchkreuzte unter hohem Risiko ein zentrales Ziel der Herrschaft.',
      [
        'Sie war erlaubt, wurde aber von den Behörden nicht gern gesehen.',
        'Sie war Teil der Pläne, mit denen Offiziere 1944 die Regierung stürzen wollten.',
        'Sie wurde in der Regel von den Leitungen der großen Kirchen organisiert.',
      ],
      'Rettung brauchte oft viele Mitwisser, die schwiegen und teilten. Sie zeigt Handlungsspielräume, ohne dass man daraus folgern darf, Helfen sei leicht gewesen.',
    ),
    'rettung',
  ],
  [
    'arbeiterparteien',
    'KPD und SPD wurden 1933 verboten oder zerschlagen. Viele ihrer Mitglieder arbeiteten illegal weiter oder gingen ins Exil.',
    multi(
      'Was erschwerte illegalen Gruppen von Kommunisten und Sozialdemokraten nach 1933 ihre Arbeit? Wähle alle zutreffenden.',
      ['Die Gestapo schleuste Spitzel ein und zerschlug Netze durch Verhaftungen', 'Feste Parteistrukturen ließen sich nach der Verhaftung Weniger aufrollen'],
      ['Beide Parteien verzichteten von sich aus auf jede Tätigkeit im Untergrund', 'Die Behörden duldeten ihre Treffen, solange dort keine Schriften verteilt wurden', 'Ein Exil war unmöglich, weil kein Nachbarstaat Geflüchtete einließ'],
      'Die Arbeiterbewegung trug früh hohe Verluste. Aus der Erfahrung zogen viele den Schluss, in kleinen, voneinander abgeschotteten Kreisen zu arbeiten.',
    ),
    'arbeiter',
  ],
  [
    'scheitern',
    'Ein Umsturz von innen gelang nicht; die Herrschaft endete erst durch die militärische Niederlage. Dafür gibt es mehrere Gründe.',
    cause(
      'Warum kam es im NS-Staat nicht zu einem erfolgreichen Umsturz? Verbinde jeden Umstand mit seiner Folge.',
      [
        ['Polizeiliche Überwachung und Spitzel', 'Gruppen bleiben klein und voneinander getrennt'],
        ['Breite Zustimmung zu außenpolitischen Erfolgen', 'Gegner finden wenig Rückhalt in der Bevölkerung'],
        ['Krieg gegen äußere Feinde', 'Widerstand lässt sich leicht als Landesverrat darstellen'],
        ['Eid und Gehorsam in der Wehrmacht', 'Viele Offiziere schrecken vor einer Verschwörung zurück'],
      ],
      'Kein einzelner Grund genügt. Überwachung, Zustimmung, Kriegslage und Bindungen wirkten zusammen.',
    ),
  ],
  [
    'remer-prozess',
    'Nach 1945 hielten viele Deutsche die Verschwörer des 20. Juli 1944 weiter für Verräter. 1952 kam es in Braunschweig zu einem vielbeachteten Prozess.',
    mc(
      'Braunschweig 1952: Generalstaatsanwalt Fritz Bauer klagte Otto Ernst Remer an, der die Männer des 20. Juli als Landesverräter beschimpft hatte. Worin lag die Bedeutung des Urteils?',
      'Ein Gericht bewertete den NS-Staat als Unrechtsstaat und den Widerstand gegen ihn als rechtmäßig.',
      [
        'Ein Gericht erklärte jeden Eidbruch von Soldaten für strafbar, gleich gegen welche Regierung er sich richtete.',
        'Ein Gericht sprach Remer frei, weil die Meinungsfreiheit auch die Beschimpfung Toter vollständig decke.',
        'Ein Gericht hob die Urteile des Volksgerichtshofs gegen alle Verfolgten in einem Schritt förmlich auf.',
      ],
      'Remer wurde verurteilt. Das Verfahren trug dazu bei, das Bild vom „Verrat“ zu verändern; die allgemeine Aufhebung der NS-Unrechtsurteile folgte erst Jahrzehnte später.',
    ),
    'nachwirkung',
  ],
  [
    'zeitstrahl',
    'Formen des Widerstehens gab es während der gesamten Diktatur. Anlässe und Möglichkeiten änderten sich, besonders mit dem Krieg.',
    timeline({
      mode: 'place',
      question: 'Lege die Ereignisse des Widerstehens im NS-Staat auf den Zeitstrahl.',
      axis: { min: 1933, max: 1945, step: 1, tickStep: 2 },
      events: [
        { label: 'Barmer Erklärung', year: 1934, tolerance: 1 },
        { label: 'Enzyklika „Mit brennender Sorge“', year: 1937, tolerance: 1 },
        { label: 'Elsers Anschlag', year: 1939, tolerance: 0 },
        { label: 'Erste Flugblätter der Weißen Rose', year: 1942, tolerance: 1 },
        { label: 'Umsturzversuch Stauffenbergs', year: 1944, tolerance: 0 },
      ],
      solution: '1934, 1937, 1939, 1942, 1944',
      explanation: 'Kirchliche Selbstbehauptung prägte die Friedensjahre, Anschläge und Umsturzpläne wurden mit dem Krieg dringlicher.',
    }),
    'chronik',
  ],
  [
    'urteil',
    'Widerstand lässt sich an seinem Erfolg oder an Haltung und Zielen messen. Die Maßstäbe führen zu verschiedenen Ergebnissen.',
    classify(
      'Zum Widerstand im NS-Staat: Welche Sätze sind Sachurteile, welche Werturteile?',
      ['Sachurteil', 'Werturteil'],
      [
        ['Die Umsturzversuche beendeten die Diktatur nicht.', 0],
        ['Die Pläne für die Zeit danach wichen stark voneinander ab.', 0],
        ['Viele Offiziere im Widerstand hatten dem Regime lange gedient.', 0],
        ['Auch ein gescheiterter Versuch verdient Achtung.', 1],
        ['Spätes Umdenken mindert die moralische Leistung nicht.', 1],
        ['Schweigen der Kirchen zu den Juden war ein Versagen.', 1],
      ],
      'Ein begründetes Werturteil nennt seinen Maßstab und berücksichtigt, was die Handelnden wissen und wagen konnten.',
    ),
  ],
])

// ---------------------------------------------------------------------------
// E  Entstehung des Grundgesetzes
// ---------------------------------------------------------------------------
const GRUNDGESETZ = topic('grundgesetz', 'Parlamentarischer Rat', [
  [
    'vorgabe-vorbehalt',
    'Im Juli 1948 übergaben die westlichen Militärgouverneure den Ministerpräsidenten die Frankfurter Dokumente. Die deutschen Antworten prägten den Text von 1949 mit.',
    source({
      mode: 'text',
      question: 'Frankfurter Dokument I (1948) und Grundgesetz (1949): Welche Sätze geben die Richtung der neuen Ordnung vor, welche stellen sie unter einen zeitlichen Vorbehalt?',
      source: translation('Militärgouverneure der Westzonen', 'Frankfurter Dokument I (Auszug)', 1948, 'deutsche Übersetzung des englischen Textes, documentArchiv.de'),
      categories: ['Vorgabe', 'Vorbehalt'],
      segments: [
        { text: 'Die Verfassunggebende Versammlung wird eine demokratische Verfassung ausarbeiten, die für die beteiligten Länder eine Regierungsform des föderalistischen Typs schafft […]', category: 'Vorgabe' },
        { text: '[…] und die Garantien der individuellen Rechte und Freiheiten enthält.', category: 'Vorgabe' },
      ],
      second: {
        source: original('Parlamentarischer Rat', 'Grundgesetz, Präambel und Art. 146 (Auszug)', 1949, 'Bundesgesetzblatt 1949 S. 1'),
        segments: [
          { text: '[…] um dem staatlichen Leben für eine Übergangszeit eine neue Ordnung zu geben […]', category: 'Vorbehalt' },
          { text: 'Es hat auch für jene Deutschen gehandelt, denen mitzuwirken versagt war.' },
          { text: 'Dieses Grundgesetz verliert seine Gültigkeit an dem Tage, an dem eine Verfassung in Kraft tritt, die von dem deutschen Volke in freier Entscheidung beschlossen worden ist.', category: 'Vorbehalt' },
        ],
      },
      solution: 'Vorgaben: Föderalismus und Grundrechte; Vorbehalt: Übergangszeit und spätere freie Verfassung',
      explanation: 'Der Rahmen kam von außen, die Ausgestaltung und der Vorbehalt von deutscher Seite. Beides gehört zur Frage, wie selbstbestimmt die Gründung war.',
    }),
    'frankfurt',
  ],
  [
    'name-provisorium',
    'Die Militärgouverneure sprachen von einer Verfassunggebenden Versammlung und einem Referendum. Die Ministerpräsidenten setzten andere Namen und ein anderes Verfahren durch.',
    mc(
      'Warum wollten die westdeutschen Ministerpräsidenten 1948 ein „Grundgesetz“ durch einen „Parlamentarischen Rat“ statt einer Verfassung mit Volksabstimmung?',
      'Der Weststaat sollte vorläufig erscheinen, damit die Teilung nicht besiegelt wirkte.',
      [
        'Die Besatzungsmächte hatten eine Volksabstimmung über den Text ausdrücklich verboten.',
        'Die Länder wollten einen Einheitsstaat vorbereiten, der sie selbst überflüssig macht.',
        'Die Ministerpräsidenten lehnten eine Zusammenarbeit mit den Westmächten ab.',
      ],
      'Name und Verfahren sollten den Übergangscharakter betonen. Zur Debatte gehörte auch die Sorge, eine Abstimmung könne in der Lage von 1949 scheitern oder die Teilung vertiefen.',
    ),
    'provisorium',
  ],
  [
    'weg-schema',
    'Der Weg zum Grundgesetz verlief über mehrere Ebenen. Besatzungsmächte, Ministerpräsidenten und Landtage hatten dabei verschiedene Aufgaben.',
    scheme({
      mode: 'arrows',
      scheme: {
        title: 'Weg zum GG',
        year: '1948/49',
        boxes: [
          { id: 'gov', label: 'Militär-|gouverneure', row: 0, col: 1 },
          { id: 'mp', label: 'Minister-|präsidenten', row: 1, col: 0 },
          { id: 'lt', label: 'Landtage', row: 1, col: 2 },
          { id: 'rat', label: 'Parlamenta-|rischer Rat', row: 2, col: 1 },
        ],
        relations: [
          { from: 'gov', to: 'mp', kind: 'weist', missing: true },
          { from: 'lt', to: 'rat', kind: 'waehlt', missing: true },
          { from: 'gov', to: 'rat', kind: 'kontrolliert', missing: true },
        ],
      },
      kinds: ['weist', 'waehlt', 'kontrolliert'],
      question: 'Grundgesetz 1948/49: Wer beauftragte, wer wählte die Mitglieder, wer prüfte und genehmigte den Text? Setze die drei Pfeile.',
      solution: 'Militärgouverneure beauftragen die Ministerpräsidenten; Landtage wählen den Parlamentarischen Rat; Militärgouverneure prüfen seinen Entwurf',
      explanation: 'Die Mitglieder kamen aus gewählten Landtagen, nicht aus einer eigenen Volkswahl. Über allem stand der Genehmigungsvorbehalt der Besatzungsmächte.',
    }),
    'verfahren',
  ],
  [
    'legitimation',
    'Über das Grundgesetz stimmte das Volk nicht ab. Ob es dennoch als demokratisch legitimiert gelten kann, wird an mehreren Befunden geprüft.',
    classify(
      'Grundgesetz von 1949: Welche Befunde stützen seine demokratische Legitimation, welche schwächen sie?',
      ['stützt', 'schwächt'],
      [
        ['Die Abgeordneten wurden von gewählten Landtagen bestimmt', 0],
        ['Mehr als zwei Drittel der Landtage stimmten zu', 0],
        ['Die Mehrheit wählte 1949 Parteien, die das Grundgesetz trugen', 0],
        ['Eine Volksabstimmung fand nicht statt', 1],
        ['Der Text bedurfte der Genehmigung der Besatzungsmächte', 1],
        ['Die Bevölkerung im Osten war nicht beteiligt', 1],
      ],
      'Die Waage neigt sich je nach Maßstab. Viele sehen die spätere breite Anerkennung als nachgeholte Legitimation, die ein förmliches Verfahren aber nicht ersetzt.',
    ),
    'legitimation',
  ],
  [
    'weimar-antworten',
    'Die Mitglieder des Parlamentarischen Rates hatten das Ende der Weimarer Republik erlebt. Mehrere Regeln lassen sich als Antwort darauf lesen.',
    match(
      'Grundgesetz 1949: Ordne jeder Regel das Problem der Weimarer Republik zu, auf das sie antwortet.',
      [
        ['Kanzlersturz nur durch Wahl eines Nachfolgers', 'Mehrheiten stürzten Regierungen ohne Ersatz'],
        ['Unantastbare Grundsätze in Art. 79', 'Die Verfassung ließ sich von innen aushöhlen'],
        ['Verbot verfassungswidriger Parteien', 'Feinde der Republik nutzten deren Freiheiten'],
        ['Bundespräsident ohne Notverordnungsrecht', 'Das Staatsoberhaupt regierte am Parlament vorbei'],
      ],
      'Volksbegehren boten eine Bühne für Agitation',
      'Die Deutung „Bonn ist nicht Weimar“ betont diese Lehren. Stabil wurde die Demokratie aber auch durch Wirtschaftsaufschwung, Parteien und politische Kultur.',
    ),
    'weimar',
  ],
  [
    'wehrhaft-quelle',
    'Das Grundgesetz gab der Demokratie Mittel gegen ihre Gegner. Zugleich sollte deren Einsatz an rechtliche Grenzen gebunden sein.',
    source({
      mode: 'text',
      question: 'Art. 18 und 21 des Grundgesetzes (1949): Welche Sätze greifen gegen Missbrauch der Freiheit ein, welche binden diesen Eingriff an das Bundesverfassungsgericht?',
      source: original('Parlamentarischer Rat', 'Grundgesetz, Art. 18 und 21 (Auszug)', 1949, 'Bundesgesetzblatt 1949 S. 1'),
      categories: ['Eingriff', 'Gerichtsvorbehalt'],
      segments: [
        { text: 'Wer die Freiheit der Meinungsäußerung […] zum Kampfe gegen die freiheitliche demokratische Grundordnung mißbraucht, verwirkt diese Grundrechte.', category: 'Eingriff' },
        { text: 'Die Verwirkung und ihr Ausmaß werden durch das Bundesverfassungsgericht ausgesprochen.', category: 'Gerichtsvorbehalt' },
        { text: 'Parteien, die nach ihren Zielen oder nach dem Verhalten ihrer Anhänger darauf ausgehen, die freiheitliche demokratische Grundordnung zu beeinträchtigen oder zu beseitigen […], sind verfassungswidrig.', category: 'Eingriff' },
        { text: 'Über die Frage der Verfassungswidrigkeit entscheidet das Bundesverfassungsgericht.', category: 'Gerichtsvorbehalt' },
      ],
      solution: 'Eingriff: Verwirkung von Grundrechten und Verfassungswidrigkeit von Parteien; Vorbehalt: Entscheidung des Gerichts',
      explanation: '„Wehrhafte Demokratie“ heißt nicht, dass die Regierung selbst über ihre Gegner richtet. Der Gerichtsvorbehalt soll Missbrauch des Schutzes verhindern.',
    }),
    'wehrhaft',
  ],
  [
    'aufloesung-quelle',
    'In der Weimarer Republik konnte der Reichspräsident den Reichstag auflösen. Das Grundgesetz regelte die Auflösung des Bundestags viel enger.',
    source({
      mode: 'evidence',
      question: 'Art. 68 des Grundgesetzes (1949): Welche Stellen zeigen, aus welchem Anlass eine Auflösung überhaupt möglich wird und wie der Bundestag sie abwenden kann?',
      source: original('Parlamentarischer Rat', 'Grundgesetz, Art. 68', 1949, 'Bundesgesetzblatt 1949 S. 1'),
      statement: 'Der Bundestag kann nicht beliebig aufgelöst werden.',
      segments: [
        { text: 'Findet ein Antrag des Bundeskanzlers, ihm das Vertrauen auszusprechen, nicht die Zustimmung der Mehrheit der Mitglieder des Bundestages, […]', evidence: true },
        { text: '[…] so kann der Bundespräsident auf Vorschlag des Bundeskanzlers binnen einundzwanzig Tagen den Bundestag auflösen.' },
        { text: 'Das Recht zur Auflösung erlischt, sobald der Bundestag mit der Mehrheit seiner Mitglieder einen anderen Bundeskanzler wählt.', evidence: true },
        { text: 'Zwischen dem Antrage und der Abstimmung müssen achtundvierzig Stunden liegen.' },
      ],
      solution: 'Gescheiterte Vertrauensfrage als Voraussetzung und Abwendung durch Wahl eines neuen Kanzlers',
      explanation: 'Initiative, Präsident und Parlament sind aneinander gebunden. Keiner kann allein über Neuwahlen verfügen.',
    }),
    'aufloesung',
  ],
  [
    'gleichberechtigung-quelle',
    'Der Satz von der Gleichberechtigung war im Parlamentarischen Rat zunächst umstritten. Viele geltende Gesetze, etwa im Familienrecht, widersprachen ihm.',
    source({
      mode: 'evidence',
      question: 'Art. 3 und 117 des Grundgesetzes (1949): Welche Stelle zeigt, dass die Gleichberechtigung 1949 noch nicht in allem geltenden Recht sofort durchschlug?',
      source: original('Parlamentarischer Rat', 'Grundgesetz, Art. 3 und 117 (Auszug)', 1949, 'Bundesgesetzblatt 1949 S. 1'),
      statement: 'Widersprechendes Recht durfte zunächst weitergelten.',
      segments: [
        { text: 'Alle Menschen sind vor dem Gesetz gleich.' },
        { text: 'Männer und Frauen sind gleichberechtigt.' },
        { text: 'Das dem Artikel 3 Absatz 2 entgegenstehende Recht bleibt bis zu seiner Anpassung an diese Bestimmung des Grundgesetzes in Kraft, jedoch nicht länger als bis zum 31. März 1953.', evidence: true },
      ],
      solution: 'Die Übergangsregel in Art. 117: entgegenstehendes Recht bleibt vorerst in Kraft',
      explanation: 'Die Frist verstrich, ohne dass der Bundestag das Recht angepasst hatte; das Gleichberechtigungsgesetz folgte erst 1957. Verfassungsnorm und Wirklichkeit fielen auseinander.',
    }),
    'gleichberechtigung',
  ],
  [
    'ewigkeit',
    'Änderungen des Grundgesetzes brauchen Zweidrittelmehrheiten in Bundestag und Bundesrat. Art. 79 Abs. 3 zieht darüber hinaus eine Grenze.',
    classify(
      'Art. 79 Grundgesetz: Was darf eine Zweidrittelmehrheit in Bundestag und Bundesrat ändern, was ist jeder Änderung entzogen?',
      ['änderbar', 'entzogen'],
      [
        ['Das Wahlalter in Art. 38', 0],
        ['Die Amtszeit des Bundespräsidenten', 0],
        ['Die Einfügung einer Wehrverfassung', 0],
        ['Die Gliederung des Bundes in Länder', 1],
        ['Die Unantastbarkeit der Menschenwürde', 1],
        ['Der demokratische und soziale Bundesstaat', 1],
      ],
      'Die „Ewigkeitsklausel“ antwortet auf 1933: Auch eine große Mehrheit soll die Demokratie nicht auf legalem Weg abschaffen können. Alles andere bleibt anpassbar.',
    ),
    'ewigkeit',
  ],
  [
    'fraktionen',
    'Dem Parlamentarischen Rat gehörten 65 stimmberechtigte Mitglieder an, dazu fünf Berliner mit beratender Stimme. Vier der 65 waren Frauen.',
    mc(
      'Parlamentarischer Rat: CDU/CSU und SPD hatten je 27 Sitze, FDP 5, DP, Zentrum und KPD je 2. Was folgt daraus für die Arbeit am Grundgesetz?',
      'Keine große Partei hatte allein die Mehrheit, sodass Kompromisse nötig waren.',
      [
        'Die SPD konnte ihre Vorstellungen mit eigener Mehrheit ohne Partner durchsetzen.',
        'Die kleinen Parteien waren bedeutungslos, weil die CDU/CSU die Mehrheit hatte.',
        'Die KPD gab bei Stimmengleichheit zwischen den großen Parteien den Ausschlag.',
      ],
      'Am 8. Mai 1949 wurde der Text mit 53 gegen 12 Stimmen angenommen. Die Mehrheit beruhte auf Verständigung vor allem zwischen CDU, SPD und FDP.',
    ),
    'rat',
  ],
  [
    'weimar-vergleich',
    'Die Weimarer Reichsverfassung und das Grundgesetz sind beide demokratisch. Sie verteilen Macht aber an wichtigen Stellen verschieden.',
    multi(
      'Was unterscheidet das Grundgesetz von 1949 von der Weimarer Verfassung? Wähle alle zutreffenden Aussagen.',
      ['Die Grundrechte binden den Gesetzgeber unmittelbar', 'Der Kanzler braucht eine Parlamentsmehrheit, nicht das Präsidentenvertrauen'],
      ['Der Bundespräsident wird direkt vom Volk für sieben Jahre gewählt', 'Der Präsident darf Grundrechte durch Notverordnung außer Kraft setzen', 'Gesetze können regulär durch Volksentscheid im Bund beschlossen werden'],
      'Das Grundgesetz stärkt Parlament, Kanzler und Verfassungsgericht und beschränkt den Präsidenten sowie die unmittelbare Volksgesetzgebung.',
    ),
    'weimar',
  ],
  [
    'bayern',
    'Der Bayerische Landtag lehnte das Grundgesetz im Mai 1949 ab, unter anderem weil ihm die Länderrechte nicht weit genug gingen. Die übrigen Landtage stimmten zu.',
    mc(
      'Der Bayerische Landtag lehnte 1949 das Grundgesetz ab. Warum gilt es dennoch auch in Bayern?',
      'Art. 144 verlangte die Annahme in zwei Dritteln der Länder, nicht in jedem.',
      [
        'Die Militärgouverneure ersetzten die bayerische Zustimmung durch eigene Unterschrift.',
        'Eine Volksabstimmung in Bayern hob den Beschluss des Landtags kurz darauf auf.',
        'Das Grundgesetz galt in Bayern erst, als der Landtag 1956 nachträglich zustimmte.',
      ],
      'Bayern hatte zugleich beschlossen, die Verbindlichkeit anzuerkennen, wenn die nötige Mehrheit der Länder erreicht würde. Das ist ein Grundzug föderaler Verfahren.',
    ),
    'verfahren',
  ],
  [
    'zeitstrahl',
    'Zwischen dem Auftrag der Westmächte und dem ersten Bundestag lag gut ein Jahr. In dieser Zeit verschärfte sich der Ost-West-Konflikt.',
    timeline({
      mode: 'place',
      question: 'Lege die Stationen auf dem Weg zur Bundesrepublik auf den Zeitstrahl.',
      axis: { unit: 'date', min: '1948-04-01', max: '1949-10-01', step: 'month' },
      events: [
        { label: 'Frankfurter Dokumente', date: '1948-07-01', tolerance: 0 },
        { label: 'Verfassungskonvent Herrenchiemsee', date: '1948-08-01', tolerance: 0 },
        { label: 'Parlamentarischer Rat tritt zusammen', date: '1948-09-01', tolerance: 0 },
        { label: 'Verkündung des Grundgesetzes', date: '1949-05-01', tolerance: 1 },
        { label: 'Erste Bundestagswahl', date: '1949-08-01', tolerance: 1 },
      ],
      solution: 'Juli 1948, August 1948, September 1948, Mai 1949, August 1949',
      explanation: 'Der Sachverständigenkonvent auf Herrenchiemsee lieferte dem Rat eine Arbeitsgrundlage. Am 14. August 1949 wählte Westdeutschland den ersten Bundestag.',
    }),
    'chronik',
  ],
  [
    'schranken-quelle',
    'Grundrechte konnten in Weimar durch Gesetze mit großer Mehrheit und durch Notverordnungen ausgehöhlt werden. Art. 19 des Grundgesetzes zieht dafür Schranken.',
    source({
      mode: 'text',
      question: 'Art. 19 Grundgesetz (1949): Welche Sätze begrenzen, was der Gesetzgeber darf, und welche geben Betroffenen den Weg zu Gerichten?',
      source: original('Parlamentarischer Rat', 'Grundgesetz, Art. 19 (Auszug)', 1949, 'Bundesgesetzblatt 1949 S. 1'),
      categories: ['begrenzt Gesetze', 'Rechtsschutz'],
      segments: [
        { text: '[…] muß das Gesetz allgemein und nicht nur für den Einzelfall gelten.', category: 'begrenzt Gesetze' },
        { text: 'In keinem Falle darf ein Grundrecht in seinem Wesensgehalt angetastet werden.', category: 'begrenzt Gesetze' },
        { text: 'Die Grundrechte gelten auch für inländische juristische Personen, soweit sie ihrem Wesen nach auf diese anwendbar sind.' },
        { text: 'Wird jemand durch die öffentliche Gewalt in seinen Rechten verletzt, so steht ihm der Rechtsweg offen.', category: 'Rechtsschutz' },
      ],
      solution: 'Schranken: kein Einzelfallgesetz, kein Eingriff in den Wesensgehalt; Rechtsschutz: offener Rechtsweg',
      explanation: 'Grundrechte sollen nicht Programmsätze sein, sondern einklagbares Recht. Dazu gehört auch die 1951 eingerichtete Kontrolle durch das Bundesverfassungsgericht.',
    }),
    'schranken',
  ],
  [
    'ursachen',
    'Das Grundgesetz entstand in einer besonderen Lage aus Besatzung, beginnendem Kaltem Krieg und jüngster Diktaturerfahrung. Mehrere Bedingungen wirkten dabei gleichzeitig.',
    cause(
      'Entstehung des Grundgesetzes 1948/49: Verbinde jede Bedingung mit ihrer Wirkung.',
      [
        ['Konflikt der Westmächte mit der Sowjetunion', 'Die Westzonen erhalten einen eigenen Staat'],
        ['Sorge um die Einheit Deutschlands', 'Der Text nennt sich Grundgesetz für eine Übergangszeit'],
        ['Erinnerung an die NS-Verbrechen', 'Die Menschenwürde steht an der Spitze der Verfassung'],
        ['Bereits gewählte Landtage', 'Die Mitglieder des Rates werden dort bestimmt'],
      ],
      'Außenpolitische Lage und historische Erfahrung wirkten zusammen. Keine der Bedingungen erklärt den Text allein.',
    ),
  ],
])

// ---------------------------------------------------------------------------
// F  Opposition in der Ära Adenauer, Wiederbewaffnung
// ---------------------------------------------------------------------------
const ADENAUERZEIT = topic('adenauerzeit', 'Wiederbewaffnung', [
  [
    'stalinnote-quelle',
    'Im März 1952 legte die Sowjetregierung den Westmächten einen Entwurf für einen Friedensvertrag vor. Er richtete sich nicht nur an Regierungen, sondern wurde auch in der deutschen Öffentlichkeit gelesen.',
    source({
      mode: 'evidence',
      question: 'Sowjetischer Friedensvertragsentwurf vom März 1952 („Stalin-Note“): Welche Stellen werben besonders um frühere Soldaten und frühere Mitglieder der NSDAP?',
      source: translation('Sowjetregierung', 'Entwurf für die Grundlagen eines Friedensvertrages (Auszug)', 1952, 'amtlich verbreitete deutsche Fassung der sowjetischen Note; GHDI, Dokument 3082'),
      context: 'Eine Note der Sowjetunion unter Stalin im Kalten Krieg. Wie ernst sie gemeint war, ist in der Forschung umstritten.',
      statement: 'Der Entwurf wirbt um frühere Soldaten und frühere NSDAP-Mitglieder.',
      segments: [
        { text: 'Deutschland wird als einheitlicher Staat wiederhergestellt.' },
        { text: 'Auf dem Territorium Deutschlands dürfen Organisationen, die der Demokratie und der Sache der Erhaltung des Friedens feindlich sind, nicht bestehen.' },
        { text: 'Allen ehemaligen Angehörigen der deutschen Armee, einschließlich der Offiziere und Generale, allen ehemaligen Nazis, mit Ausnahme derer, die nach Gerichtsurteil eine Strafe für die von ihnen begangenen Verbrechen verbüßen, müssen die gleichen bürgerlichen und politischen Rechte wie allen anderen deutschen Bürgern gewährt werden […]', evidence: true },
        { text: 'Es wird Deutschland gestattet sein, eigene nationale Streitkräfte (Land-, Luft- und Seestreitkräfte) zu besitzen, die für die Verteidigung des Landes notwendig sind.', evidence: true },
      ],
      solution: 'Gleiche Rechte für frühere Soldaten und NSDAP-Mitglieder sowie eigene Streitkräfte',
      explanation: 'Die Note warb um Gruppen, die von Entnazifizierung und Entwaffnung betroffen waren. Ob Stalin ernsthaft verhandeln oder die Westbindung stören wollte, ist offen; freie Wahlen zur Bildung der Regierung nennt der Entwurf nicht.',
    }),
    'stalinnote',
  ],
  [
    'gg-wehr-quelle',
    'Die Wiederbewaffnung erforderte 1956 Änderungen des Grundgesetzes. Sie betrafen auch die Rechte Einzelner und die Aufsicht über die Armee.',
    source({
      mode: 'text',
      question: 'Wehrverfassung von 1956: Welche Bestimmungen schützen Einzelne, welche sichern die zivile Führung und Kontrolle der Streitkräfte?',
      source: original('Bundestag und Bundesrat', 'Gesetz zur Ergänzung des Grundgesetzes, Art. 12, 45 b und 65 a (Auszug)', 1956, 'Bundesgesetzblatt 1956 I S. 111'),
      categories: ['Schutz Einzelner', 'zivile Kontrolle'],
      segments: [
        { text: 'Die Dauer des Ersatzdienstes darf die Dauer des Wehrdienstes nicht übersteigen.', category: 'Schutz Einzelner' },
        { text: 'Zu einem Dienst mit der Waffe dürfen sie [Frauen] in keinem Falle verwendet werden.', category: 'Schutz Einzelner' },
        { text: '[…] und als Hilfsorgan des Bundestages bei der Ausübung der parlamentarischen Kontrolle wird ein Wehrbeauftragter des Bundestages berufen.', category: 'zivile Kontrolle' },
        { text: 'Der Bundesminister für Verteidigung hat die Befehls- und Kommandogewalt über die Streitkräfte.', category: 'zivile Kontrolle' },
      ],
      solution: 'Schutz: Grenze für den Ersatzdienst und kein Waffendienst für Frauen; Kontrolle: Wehrbeauftragter und ziviler Oberbefehl',
      explanation: 'Anders als in Weimar sollte die Armee kein Staat im Staat werden. Die Regeln waren auch ein Zugeständnis an die Opposition, deren Stimmen für die Zweidrittelmehrheit gebraucht wurden.',
    }),
    'wehrverfassung',
  ],
  [
    'kontrolle-schema',
    'Die Reichswehr hatte sich in der Weimarer Republik der parlamentarischen Kontrolle weitgehend entzogen. Für die Bundeswehr wurden mehrere Sicherungen eingebaut.',
    scheme({
      mode: 'arrows',
      scheme: {
        title: 'Zivile Kontrolle',
        year: '1956',
        boxes: [
          { id: 'bt', label: 'Bundestag', row: 0, col: 1 },
          { id: 'min', label: 'Verteidi-|gungs-|minister', row: 1, col: 0 },
          { id: 'wb', label: 'Wehr-|beauftragter', row: 1, col: 2 },
          { id: 'bw', label: 'Streitkräfte', row: 2, col: 1 },
        ],
        relations: [
          { from: 'bt', to: 'wb', kind: 'beruft', missing: true },
          { from: 'min', to: 'bw', kind: 'weist', missing: true },
          { from: 'wb', to: 'bw', kind: 'ueberwacht', missing: true },
        ],
      },
      kinds: ['beruft', 'weist', 'ueberwacht'],
      question: 'Bundeswehr 1956: Wer beruft wen, wer befiehlt den Streitkräften, wer überwacht sie für das Parlament? Setze die drei Pfeile.',
      solution: 'Der Bundestag beruft den Wehrbeauftragten; der Verteidigungsminister befiehlt; der Wehrbeauftragte überwacht',
      explanation: 'Befehlsgewalt liegt bei einem zivilen Regierungsmitglied, das dem Parlament verantwortlich ist. Im Verteidigungsfall geht sie auf den Kanzler über.',
    }),
    'wehrverfassung',
  ],
  [
    'gegner-gruende',
    'Die Wiederbewaffnung war in den frühen 1950er Jahren heftig umstritten. Die Gegner kamen aus verschiedenen Lagern und hatten verschiedene Gründe.',
    classify(
      'Bundesrepublik um 1950: Welche Einwände gegen die Wiederbewaffnung betreffen die deutsche Einheit, welche Krieg und Gewissen?',
      ['Einheit', 'Gewissen'],
      [
        ['Westintegration vertieft die Spaltung', 0],
        ['Ein Bündnis erschwert Verhandlungen über den Osten', 0],
        ['Neutralität könnte freie Wahlen ermöglichen', 0],
        ['Nach zwei Weltkriegen nie wieder Uniform', 1],
        ['Christen dürfen keine neuen Armeen fördern', 1],
        ['Die eigenen Söhne sollen nicht Soldaten werden', 1],
      ],
      'Die Haltung „Ohne mich“ verband sich mit sehr unterschiedlichen politischen Überzeugungen. Gustav Heinemann trat 1950 aus Protest als Innenminister zurück.',
    ),
    'opposition',
  ],
  [
    'adenauer-begruendung',
    'Die Regierung Adenauer setzte auf die feste Bindung an den Westen. Nach dem Beginn des Koreakriegs 1950 schien militärische Sicherheit dringlicher.',
    mc(
      'Wie ließ sich aus Sicht der Regierung Adenauer ein westdeutscher Verteidigungsbeitrag mit der Lage der Bundesrepublik begründen?',
      'Er sollte Sicherheit schaffen und im Gegenzug Gleichberechtigung und Souveränität bringen.',
      [
        'Er sollte die westlichen Truppen rasch überflüssig machen, damit sie aus Westdeutschland abziehen.',
        'Er sollte die Bundesrepublik stark genug machen, um sich neutral zwischen beiden Blöcken zu halten.',
        'Er sollte die Wiedervereinigung beschleunigen, weil Moskau sie an eine westdeutsche Armee geknüpft hatte.',
      ],
      'Für die Regierung war die Westbindung Voraussetzung für Sicherheit und Ansehen; Wiedervereinigung sollte aus einer Position der Stärke folgen.',
    ),
    'westbindung',
  ],
  [
    'ursache-wirkung',
    'Außenpolitik und innenpolitischer Streit hingen in der frühen Bundesrepublik eng zusammen. Ein Ereignis löste jeweils weitere Schritte aus.',
    cause(
      'Wiederbewaffnung der Bundesrepublik: Verbinde jeden Anstoß mit seiner Folge.',
      [
        ['Koreakrieg ab 1950', 'Die Westmächte erwägen einen deutschen Verteidigungsbeitrag'],
        ['Aussicht auf Souveränität für einen Wehrbeitrag', 'Die Regierung Adenauer treibt die Westbindung voran'],
        ['Beitritt zur NATO 1955', 'Das Grundgesetz wird um eine Wehrverfassung ergänzt'],
        ['Einführung der Wehrpflicht 1956', 'Junge Männer müssen dienen oder den Waffendienst verweigern'],
      ],
      'Die außenpolitische Entscheidung veränderte Verfassung und Alltag. Die Opposition stritt deshalb um Außenpolitik und Grundrechte zugleich.',
    ),
  ],
  [
    'wahlen-diagramm',
    'Bei den ersten drei Bundestagswahlen gewann die CDU/CSU an Stimmen. 1957 erreichte sie sogar die absolute Mehrheit der Zweitstimmen.',
    bar({
      question: 'Zweitstimmenanteil der CDU/CSU bei Bundestagswahlen: 1949 31,0 %, 1953 45,2 %, 1957 50,2 %. Runde auf volle fünf Prozent und baue das Säulendiagramm.',
      categories: ['1949', '1953', '1957'],
      data: [30, 45, 50],
      yMax: 60,
      step: 5,
      yLabel: 'Anteil in Prozent',
      solution: '1949: 30 %, 1953: 45 %, 1957: 50 %',
      explanation: 'Trotz der Proteste gegen Wiederbewaffnung und Atompläne stärkten die Wahlen die Regierung. Wirtschaftlicher Aufschwung und Sicherheitsversprechen wogen für viele schwerer.',
    }),
    'wahlen',
  ],
  [
    'wahlen-urteil',
    'Gegen die Wiederbewaffnung gab es Kundgebungen und Unterschriftensammlungen. Die CDU/CSU gewann dennoch 1953 und 1957 deutlich hinzu.',
    classify(
      '1953 und 1957 gewann die CDU/CSU trotz Protesten gegen die Wiederbewaffnung stark hinzu. Welche Folgerungen sind durch diesen Befund gedeckt, welche gehen zu weit?',
      ['gedeckt', 'zu weit'],
      [
        ['Die Proteste verhinderten die Wahlerfolge der Regierung nicht', 0],
        ['Viele Wähler hielten andere Fragen für ebenso wichtig oder wichtiger', 0],
        ['Die Regierung konnte ihren Kurs mit neuem Mandat fortsetzen', 0],
        ['Der Widerstand gegen die Aufrüstung war damit erloschen', 1],
        ['Die Wählermehrheit hat damit auch Atomwaffen gebilligt', 1],
        ['Protestiert hatten vor allem Menschen, die nicht wählten', 1],
      ],
      'Wahlen bündeln viele Motive. Aus ihnen lässt sich Rückhalt für die Regierung ablesen, nicht Zustimmung zu jeder einzelnen Entscheidung.',
    ),
    'wahlen',
  ],
  [
    'volksbefragung',
    'Die Regierung plante 1958 eine Ausrüstung der Bundeswehr mit atomaren Trägerwaffen. Unter dem Motto „Kampf dem Atomtod“ forderten SPD und Gewerkschaften Volksbefragungen.',
    mc(
      'Hamburg und Bremen wollten 1958 die Bevölkerung zu Atomwaffen befragen. Warum erklärte das Bundesverfassungsgericht die Gesetze für nichtig?',
      'Verteidigung ist Bundessache, die Länder durften hier nicht durch Befragungen eingreifen.',
      [
        'Die Bewaffnung unterlag noch dem Besatzungsrecht und war deutschen Stellen ganz entzogen.',
        'Das Grundgesetz lässt Befragungen der Bevölkerung nur in Städten und Gemeinden zu.',
        'Die Länder hatten das Ergebnis der Befragung für die Bundeswehr rechtlich verbindlich gemacht.',
      ],
      'Das Urteil stützte sich auf die Kompetenzverteilung im Bundesstaat. Außerparlamentarischer Protest blieb erlaubt, aber nicht als amtliche Abstimmung eines Landes über Bundesfragen.',
    ),
    'atomprotest',
  ],
  [
    'goettingen',
    'Im April 1957 erklärten 18 Atomforscher, darunter Carl Friedrich von Weizsäcker und Otto Hahn, sie würden an Atomwaffen nicht mitarbeiten. Adenauer hatte taktische Atomwaffen kurz zuvor verharmlost.',
    mc(
      'Die „Göttinger Erklärung“ von 1957 lehnte jede Mitarbeit an Atomwaffen ab, bejahte aber friedliche Kernenergie. Was macht sie als Form der Opposition besonders?',
      'Fachleute setzten ihr Wissen und ihre Verantwortung öffentlich gegen Regierungspläne.',
      [
        'Die Unterzeichner traten damit als Fachberater der SPD im Parlament gegen die Regierung auf.',
        'Die Forscher gaben sie auf Bitte der Regierung ab, die ihre Pläne fachlich absichern wollte.',
        'Die Forscher riefen damit die Soldaten auf, den Dienst in der Bundeswehr zu verweigern.',
      ],
      'Die Erklärung zeigt Opposition jenseits der Parteien. Ihr Gewicht kam aus Fachwissen und öffentlicher Resonanz, nicht aus einem Amt.',
    ),
    'atomprotest',
  ],
  [
    'akteure',
    'In den 1950er Jahren widersprachen Parteipolitiker, Verbände und Wissenschaftler der Regierungslinie. Ihre Wege und Gründe unterschieden sich deutlich.',
    match(
      'Opposition in der Ära Adenauer: Wer steht für welche Position?',
      [
        ['Kurt Schumacher (SPD)', 'Gegen Westverträge auf Kosten der Einheit'],
        ['Gustav Heinemann', 'Rücktritt als Minister wegen der Aufrüstungspläne'],
        ['Carl Friedrich von Weizsäcker', 'Weigerung, an Atomwaffen mitzuarbeiten'],
        ['Herbert Wehner (1960)', 'Kurswechsel: NATO wird Grundlage der SPD-Politik'],
      ],
      'Austritt der Bundesrepublik aus der NATO als Regierungsziel',
      'Schumacher starb 1952, die Auseinandersetzung ging weiter. Wehners Rede von 1960 zeigt, dass Oppositionspositionen sich wandeln konnten.',
    ),
    'akteure',
  ],
  [
    'wehner-kurs',
    'Im Juni 1960 hielt Herbert Wehner im Bundestag eine viel beachtete Rede. Die SPD hatte 1959 bereits ein neues Grundsatzprogramm beschlossen.',
    mc(
      'Die SPD erklärte 1960 die Westbindung und die NATO zur Grundlage auch ihrer Außenpolitik. Was bedeutete das für die Auseinandersetzung mit der Regierung?',
      'Der Grundkonflikt um die Westbindung endete, gestritten wurde nun stärker über den Weg.',
      [
        'Die SPD gab damit ihre Rolle als Opposition auf und trat noch 1960 in die Regierung ein.',
        'Die Regierung übernahm das Ziel der Neutralität, das die SPD bis dahin vertreten hatte.',
        'Die SPD lehnte seitdem jede Bundeswehr ab und unterstützte die Verweigerer.',
      ],
      'Der Kurswechsel machte die SPD für breitere Wählerschichten regierungsfähig. In eine Regierung trat sie 1966 ein.',
    ),
    'spd-kurs',
  ],
  [
    'kpd-srp',
    'Das Bundesverfassungsgericht verbot 1952 die rechtsextreme Sozialistische Reichspartei und 1956 die KPD. Beide Verbote stützten sich auf Art. 21 des Grundgesetzes.',
    multi(
      'Parteiverbote in der frühen Bundesrepublik: Welche Aussagen beschreiben, was sie von Verboten im NS-Staat unterscheidet? Wähle alle zutreffenden.',
      ['Ein unabhängiges Gericht entschied in einem Verfahren', 'Der Maßstab stand vorher im Grundgesetz'],
      ['Die Regierung allein konnte jede missliebige Partei verbieten', 'Die Verbote richteten sich gegen alle Oppositionsparteien', 'Die Betroffenen durften sich im Verfahren nicht äußern'],
      'Auch rechtsstaatliche Verbote sind ein schwerer Eingriff. Gerade deshalb sind die Hürden hoch, und das Verfahren liegt beim Gericht.',
    ),
    'verbote',
  ],
  [
    'demokratie-debatte',
    'Die Jahre unter Adenauer werden oft als „Kanzlerdemokratie“ beschrieben. Ob sie autoritär oder stabilisierend wirkten, wird unterschiedlich beurteilt.',
    source({
      mode: 'text',
      question: 'Ordne die erfundenen Urteile zur Ära Adenauer: Welche betonen Stabilisierung, welche autoritäre Züge?',
      source: invented('Seminardiskussion zur Ära Adenauer (erfunden)'),
      categories: ['Stabilität', 'Autorität'],
      segments: [
        { text: 'Ein starker Kanzler machte Regierungen nach den Weimarer Erfahrungen verlässlich.', category: 'Stabilität' },
        { text: 'Die Westbindung gab dem jungen Staat Sicherheit und Ansehen.', category: 'Stabilität' },
        { text: 'Kritik an der Regierung wurde schnell in die Nähe der Kommunisten gerückt.', category: 'Autorität' },
        { text: 'Wichtige Entscheidungen fielen am Kabinett und Parlament vorbei.', category: 'Autorität' },
        { text: 'Adenauer war von 1949 bis 1963 Bundeskanzler.' },
      ],
      solution: 'Stabilität: Sätze 1 und 2; Autorität: Sätze 3 und 4',
      explanation: 'Beides kann zutreffen. Ein abgewogenes Urteil benennt Maßstäbe, etwa Regierungsfähigkeit und offene Kritik.',
    }),
    'kanzlerdemokratie',
  ],
  [
    'zeitstrahl',
    'Der Streit um die Wiederbewaffnung zog sich durch das erste Jahrzehnt der Bundesrepublik. Mehrere Schritte folgten rasch aufeinander.',
    timeline({
      mode: 'place',
      question: 'Lege die Stationen der Sicherheitspolitik der Bundesrepublik auf den Zeitstrahl.',
      axis: { min: 1949, max: 1961, step: 1, tickStep: 2 },
      events: [
        { label: 'Beginn des Koreakriegs', year: 1950, tolerance: 0 },
        { label: 'Stalin-Note', year: 1952, tolerance: 0 },
        { label: 'Beitritt zur NATO', year: 1955, tolerance: 0 },
        { label: 'Göttinger Erklärung', year: 1957, tolerance: 0 },
        { label: 'Wehners Bundestagsrede', year: 1960, tolerance: 1 },
      ],
      solution: '1950, 1952, 1955, 1957, 1960',
      explanation: 'Vom Krieg in Ostasien bis zum Kurswechsel der SPD vergingen zehn Jahre, in denen sich die Westbindung weitgehend durchsetzte.',
    }),
    'chronik',
  ],
])

// ---------------------------------------------------------------------------
// G  „Spiegel“-Affäre, APO und 1968
// ---------------------------------------------------------------------------
const APO = topic('apo', '68er-Bewegung', [
  [
    'spiegel-urteil-quelle',
    'Nach der „Spiegel“-Affäre erhob der Verlag Verfassungsbeschwerde. Das Bundesverfassungsgericht nutzte sein Urteil von 1966, um die Stellung der Presse grundsätzlich zu bestimmen.',
    source({
      mode: 'text',
      question: '„Spiegel“-Urteil 1966: Welche Sätze beschreiben Rechte der Presseleute gegenüber dem Staat, welche Aufgaben, die der Staat für eine freie Presse hat?',
      source: original('Bundesverfassungsgericht', '„Spiegel“-Urteil, BVerfGE 20, 162 (Auszug)', 1966, '1 BvR 586/62, Abschnitt C'),
      categories: ['Abwehrrecht', 'Staatsaufgabe'],
      segments: [
        { text: '[…] ein subjektives Grundrecht für die im Pressewesen tätigen Personen und Unternehmen […], das seinen Trägern Freiheit gegenüber staatlichem Zwang verbürgt […]', category: 'Abwehrrecht' },
        { text: '[…] so hat die Bestimmung zugleich auch eine objektiv-rechtliche Seite.' },
        { text: 'Der Staat ist […] verpflichtet, in seiner Rechtsordnung überall, wo der Geltungsbereich einer Norm die Presse berührt, dem Postulat ihrer Freiheit Rechnung zu tragen.', category: 'Staatsaufgabe' },
        { text: 'Freie Gründung von Presseorganen, freier Zugang zu den Presseberufen, Auskunftspflichten der öffentlichen Behörden sind prinzipielle Folgerungen daraus […]', category: 'Staatsaufgabe' },
      ],
      solution: 'Abwehrrecht: Freiheit vor staatlichem Zwang; Staatsaufgabe: Recht auf die Presse ausrichten, Gründung, Zugang und Auskunft sichern',
      explanation: 'Pressefreiheit ist damit mehr als ein Abwehrrecht: Der Staat muss seine Rechtsordnung so gestalten, dass freie Presse bestehen kann.',
    }),
    'presseurteil',
  ],
  [
    'spiegel-folgen',
    'Im Oktober 1962 ließ die Bundesanwaltschaft Redaktionsräume des „Spiegel“ durchsuchen und Redakteure verhaften. Anlass war ein Artikel über die Schwächen der Bundeswehr.',
    cause(
      '„Spiegel“-Affäre 1962: Verbinde jedes Geschehen mit seiner Folge.',
      [
        ['Durchsuchung und Verhaftungen beim „Spiegel“', 'Proteste, die sich um die Pressefreiheit sorgen'],
        ['Verdacht auf Beteiligung des Verteidigungsministers', 'Die FDP zieht ihre Minister aus der Regierung zurück'],
        ['Krise der Koalition', 'Franz Josef Strauß scheidet aus der Regierung aus'],
        ['Ansehensverlust der Regierungsspitze', 'Adenauer sagt seinen Rückzug für 1963 zu'],
      ],
      'Die Affäre zeigte, dass Öffentlichkeit und Koalitionspartner staatliches Vorgehen begrenzen konnten. Die Vorwürfe gegen die Redakteure führten nicht zu Verurteilungen.',
    ),
    'affaere',
  ],
  [
    'spiegel-urteil-ergebnis',
    'Das Bundesverfassungsgericht entschied 1966 über die Verfassungsbeschwerde des „Spiegel“. Der Senat war in der entscheidenden Frage gespalten.',
    mc(
      'Im „Spiegel“-Urteil standen vier Richter gegen vier. Warum hatte die Beschwerde des Verlags damit keinen Erfolg?',
      'Bei Stimmengleichheit kann ein Verstoß gegen das Grundgesetz nicht festgestellt werden.',
      [
        'Bei Stimmengleichheit gibt die Stimme des Präsidenten des Gerichts den Ausschlag.',
        'Bei Stimmengleichheit muss im Zweifel zugunsten der Pressefreiheit entschieden werden.',
        'Bei Stimmengleichheit geht die Sache zur Entscheidung an den anderen Senat.',
      ],
      'Das Gericht rechtfertigte das Vorgehen also nicht mit Mehrheit. Die allgemeinen Ausführungen zur Pressefreiheit wurden dennoch prägend.',
    ),
    'stimmen',
  ],
  [
    'landesverrat',
    'Während der Affäre sprach Bundeskanzler Adenauer im November 1962 im Bundestag von einem „Abgrund von Landesverrat“. Die Ermittlungen liefen noch.',
    mc(
      'Adenauer sprach 1962 im Bundestag von einem „Abgrund von Landesverrat“, während die Ermittlungen gegen den „Spiegel“ liefen. Was ist daran rechtsstaatlich problematisch?',
      'Die Regierungsspitze nahm ein Urteil vorweg, das allein den Gerichten zusteht.',
      [
        'Er verletzte die Immunität, weil Journalisten nur mit Zustimmung des Bundestags verfolgt werden.',
        'Er behauptete eine Straftat, obwohl die Pressefreiheit Veröffentlichungen stets straflos stellt.',
        'Er ersetzte den Haftbefehl, sodass die Redakteure ohne richterlichen Beschluss in Haft blieben.',
      ],
      'Die Unschuldsvermutung gilt auch gegenüber politischen Gegnern. Der Satz verschärfte die Kritik an der Regierung.',
    ),
    'landesverrat',
  ],
  [
    'spiegel-gewalten',
    'Die „Spiegel“-Affäre war ein Konflikt zwischen Regierung, Justiz, Presse, Parlament und Öffentlichkeit. Verteidigungsminister Strauß hatte sich in das Verfahren eingeschaltet.',
    classify(
      '„Spiegel“-Affäre 1962: Welche Vorgänge waren Zugriffe des Staates auf die Presse oder ihre Rechtfertigung, welche wirkten als Gegengewicht?',
      ['Zugriff', 'Gegengewicht'],
      [
        ['Durchsuchung der Redaktionsräume', 0],
        ['Strauß wirkt an der Festnahme eines Redakteurs in Spanien mit', 0],
        ['Der Kanzler spricht vorab von Landesverrat', 0],
        ['Proteste und kritische Berichte anderer Zeitungen', 1],
        ['FDP-Minister verlassen die Regierung', 1],
        ['Der Bundesgerichtshof eröffnet kein Hauptverfahren', 1],
      ],
      'Kontrolle entstand aus dem Zusammenwirken mehrerer Akteure. Keiner von ihnen hätte allein dieselbe Wirkung gehabt.',
    ),
    'gewalten',
  ],
  [
    'machtwechsel',
    '1969 verloren die Unionsparteien die Regierung, obwohl sie stärkste Fraktion blieben. SPD und FDP bildeten eine gemeinsame Koalition.',
    mc(
      'Bundestagswahl 1969: CDU/CSU blieb stärkste Kraft, Kanzler wurde dennoch Willy Brandt (SPD). Was zeigt dieser Machtwechsel für die Demokratie der Bundesrepublik?',
      'Die Regierung kann friedlich wechseln, wenn sich eine neue Parlamentsmehrheit findet.',
      [
        'Die stärkste Fraktion hat nach dem Grundgesetz ein Recht darauf, den Kanzler zu stellen.',
        'Der Bundespräsident kann den Kanzler gegen die Parlamentsmehrheit selbst bestimmen.',
        'Der Wechsel war nur möglich, weil die Union auf den Auftrag zur Regierungsbildung verzichtete.',
      ],
      'Nach zwanzig Jahren unionsgeführter Regierungen übernahm erstmals die SPD das Kanzleramt. Der Wechsel galt vielen als Zeichen demokratischer Normalität.',
    ),
    'machtwechsel',
  ],
  [
    'ursachen-protest',
    'Ende der 1960er Jahre protestierten vor allem Studierende gegen Zustände in Universität, Staat und Außenpolitik. Mehrere Anlässe kamen zusammen.',
    multi(
      'Was trieb den Protest der Studierenden in der Bundesrepublik um 1967/68 an? Wähle alle zutreffenden Anlässe.',
      ['Der Krieg der USA in Vietnam', 'Kritik an der NS-Vergangenheit in Ämtern und Eliten', 'Die geplanten Notstandsgesetze'],
      ['Die Massenarbeitslosigkeit wie in den Jahren um 1932', 'Die erstmalige Einführung der Wehrpflicht in diesen Jahren'],
      'Hochschulreform, Generationenkonflikt und internationale Bewegungen kamen hinzu. Die Protestierenden waren keine einheitliche Gruppe.',
    ),
    'ursachen',
  ],
  [
    'apo-diagramm',
    'Ab 1966 regierten CDU/CSU und SPD gemeinsam. Im Bundestag blieb die FDP als einzige Oppositionsfraktion.',
    bar({
      question: 'Sitze im 1965 gewählten Bundestag ohne Berliner Abgeordnete: CDU/CSU 245, SPD 202, FDP 49. Runde auf volle Fünfzig und baue das Säulendiagramm.',
      categories: ['CDU/CSU', 'SPD', 'FDP'],
      data: [250, 200, 50],
      yMax: 300,
      step: 50,
      yLabel: 'Sitze',
      solution: 'CDU/CSU: 250, SPD: 200, FDP: 50',
      explanation: 'Rund neun von zehn Sitzen gehörten zur Großen Koalition. Viele Kritiker sahen den Widerspruch deshalb außerhalb des Parlaments: „außerparlamentarische Opposition“.',
    }),
    'apo',
  ],
  [
    'notstand-quelle',
    '1968 ergänzte der Bundestag das Grundgesetz um Regeln für den Notstand. Die Debatte darüber war eine der schärfsten der Nachkriegszeit.',
    source({
      mode: 'text',
      question: 'Notstandsverfassung 1968: Welche Sätze erlauben Eingriffe in Freiheiten, welche setzen Gegengewichte?',
      source: original('Bundestag und Bundesrat', 'Gesetz zur Ergänzung des Grundgesetzes, Art. 9, 10, 20 und 115 c (Auszug)', 1968, 'Bundesgesetzblatt 1968 I S. 709'),
      categories: ['Eingriff', 'Gegengewicht'],
      segments: [
        { text: 'Maßnahmen nach den Artikeln 12 a, 35 Abs. 2 und 3, Artikel 87 a Abs. 4 und Artikel 91 dürfen sich nicht gegen Arbeitskämpfe richten […]', category: 'Gegengewicht' },
        { text: '[…] so kann das Gesetz bestimmen, daß sie [die Beschränkung des Brief-, Post- und Fernmeldegeheimnisses] dem Betroffenen nicht mitgeteilt wird […]', category: 'Eingriff' },
        { text: 'Gegen jeden, der es unternimmt, diese Ordnung zu beseitigen, haben alle Deutschen das Recht zum Widerstand, wenn andere Abhilfe nicht möglich ist.', category: 'Gegengewicht' },
        { text: '[Für den Verteidigungsfall kann] für Freiheitsentziehungen eine […] abweichende Frist, höchstens jedoch eine solche von vier Tagen, für den Fall festgesetzt werden, daß ein Richter nicht innerhalb der für Normalzeiten geltenden Frist tätig werden konnte.', category: 'Eingriff' },
      ],
      solution: 'Eingriffe: geheime Überwachung, längere Haft ohne Richter; Gegengewichte: Schutz der Arbeitskämpfe und Widerstandsrecht',
      explanation: 'Die Schutzklauseln waren auch eine Antwort auf die Kritik, etwa aus den Gewerkschaften. Ob sie genügten, blieb umstritten.',
    }),
    'notstand',
  ],
  [
    'notstand-argumente',
    'Über die Notstandsgesetze wurde seit den frühen 1960er Jahren gestritten. Gewerkschaften, Studierende und viele Intellektuelle meldeten sich neben den Parteien zu Wort.',
    classify(
      'Streit um die Notstandsgesetze bis 1968: Welche Argumente sprachen dafür, welche dagegen?',
      ['dafür', 'dagegen'],
      [
        ['Vorbehalte der Westmächte sollen enden', 0],
        ['Der Ernstfall braucht geregelte Verfahren', 0],
        ['Auch im Notfall bleibt Parlamentskontrolle', 0],
        ['Erinnerung an Art. 48 der Weimarer Verfassung', 1],
        ['Furcht vor Einsatz gegen Streiks', 1],
        ['Sorge, Grundrechte würden ausgehöhlt', 1],
      ],
      'Beide Seiten beriefen sich auf die Demokratie. Strittig war, wie viel Vorsorge sie vertragen kann, ohne sich selbst zu gefährden.',
    ),
    'notstand',
  ],
  [
    'ausschuss-quelle',
    'Für den Verteidigungsfall schuf die Notstandsverfassung einen Gemeinsamen Ausschuss. Er soll handeln, wenn der Bundestag nicht rechtzeitig zusammentreten kann.',
    source({
      mode: 'evidence',
      question: 'Art. 53 a Grundgesetz (1968): Welche Stellen zeigen, dass auch im Notfall nicht die Regierung allein entscheiden soll?',
      source: original('Bundestag und Bundesrat', 'Grundgesetz, Art. 53 a (Auszug)', 1968, 'Bundesgesetzblatt 1968 I S. 709'),
      statement: 'Im Notgremium haben Abgeordnete das Übergewicht, und die Bundesregierung sitzt nicht darin.',
      segments: [
        { text: 'Der Gemeinsame Ausschuß besteht zu zwei Dritteln aus Abgeordneten des Bundestages, zu einem Drittel aus Mitgliedern des Bundesrates.', evidence: true },
        { text: 'Die Abgeordneten werden vom Bundestage entsprechend dem Stärkeverhältnis der Fraktionen bestimmt; sie dürfen nicht der Bundesregierung angehören.', evidence: true },
        { text: 'Jedes Land wird durch ein von ihm bestelltes Mitglied des Bundesrates vertreten […]' },
        { text: 'Die Bildung des Gemeinsamen Ausschusses und sein Verfahren werden durch eine Geschäftsordnung geregelt […]' },
      ],
      solution: 'Zusammensetzung aus Bundestag und Bundesrat und Ausschluss der Regierungsmitglieder',
      explanation: 'Der Ausschuss wird oft als Notparlament bezeichnet. Er ersetzt im Ernstfall Verfahren, soll aber die Kontrolle nicht aufgeben.',
    }),
    'ausschuss',
  ],
  [
    'ohnesorg',
    'Am 2. Juni 1967 erschoss der Polizist Karl-Heinz Kurras in West-Berlin den Studenten Benno Ohnesorg. Erst 2009 wurde bekannt, dass Kurras für die Stasi gearbeitet hatte.',
    mc(
      'Seit 2009 ist bekannt, dass der Polizist, der 1967 Benno Ohnesorg erschoss, für die DDR-Staatssicherheit arbeitete. Was folgt daraus für die Geschichte des Protests?',
      'Die damalige Wirkung bleibt, denn die Protestierenden sahen in ihm einen Polizisten des Staates.',
      [
        'Die Studentenbewegung verliert damit ihren Anlass und war im Nachhinein gegenstandslos.',
        'Damit ist belegt, dass die Stasi den tödlichen Schuss angeordnet und geplant hat.',
        'Der Vorfall gehört nun zur Geschichte der DDR und nicht mehr zur Bundesrepublik.',
      ],
      'Wie Zeitgenossen ein Ereignis verstanden, prägt ihr Handeln, auch wenn spätere Akten neue Fragen aufwerfen. Ein Auftrag zum Schießen ist nicht belegt.',
    ),
    'ohnesorg',
  ],
  [
    'reformen',
    'Die 1969 gebildete Regierung unter Willy Brandt kündigte an, „mehr Demokratie wagen“ zu wollen. Reformen veränderten in den 1970er Jahren viele Lebensbereiche.',
    match(
      'Reformen in der Bundesrepublik um 1970: Ordne jeder Maßnahme ihre Wirkung zu.',
      [
        ['Senkung des Wahlalters 1970', 'Schon 18-Jährige wählen den Bundestag'],
        ['Betriebsverfassungsgesetz 1972', 'Betriebsräte erhalten mehr Mitwirkung'],
        ['Reform des Eherechts 1976', 'Die gesetzliche Rolle der Frau als Hausfrau entfällt'],
        ['Ausbau von Schulen und Hochschulen', 'Mehr junge Menschen erreichen höhere Abschlüsse'],
      ],
      'Über Bundesgesetze entscheidet nun auch das Volk direkt',
      'Die Reformen nahmen Forderungen nach Teilhabe auf. Nicht alle gehen auf die Protestbewegung zurück; manche waren länger vorbereitet.',
    ),
    'reformen',
  ],
  [
    'rueckblick-debatte',
    'Die Bewertung von „1968“ ist bis heute umstritten. Manche betonen Liberalisierung, andere die Gefährdung der Ordnung.',
    source({
      mode: 'text',
      question: 'Ordne die erfundenen Rückblicke auf „1968“: Welche betonen eine Öffnung der Gesellschaft, welche Gefahren?',
      source: invented('Podiumsgespräch zu 1968 (erfunden)'),
      categories: ['Öffnung', 'Gefahr'],
      segments: [
        { text: 'Seither wurde über Autorität, Erziehung und Gleichberechtigung offener gestritten.', category: 'Öffnung' },
        { text: 'Die Frage nach der NS-Vergangenheit ließ sich nicht mehr so leicht beschweigen.', category: 'Öffnung' },
        { text: 'Teile der Bewegung rechtfertigten Gewalt und bereiteten den Terrorismus mit vor.', category: 'Gefahr' },
        { text: 'Manche Gruppen verachteten das Parlament als bloße Fassade.', category: 'Gefahr' },
        { text: 'Die Proteste hatten in West-Berlin einen ihrer Mittelpunkte.' },
      ],
      solution: 'Öffnung: Sätze 1 und 2; Gefahr: Sätze 3 und 4',
      explanation: 'Beide Seiten nennen Belege. Ein Urteil muss Teile der Bewegung unterscheiden und auch Veränderungen beachten, die schon vor 1968 begonnen hatten.',
    }),
    'deutung',
  ],
  [
    'zeitstrahl',
    'Zwischen „Spiegel“-Affäre und dem Regierungswechsel von 1969 veränderte sich die politische Kultur der Bundesrepublik rasch. Konflikte um Presse, Regierung und Protest folgten dicht aufeinander.',
    timeline({
      mode: 'place',
      question: 'Lege die Ereignisse der 1960er Jahre in der Bundesrepublik auf den Zeitstrahl.',
      axis: { unit: 'date', min: '1962-01-01', max: '1970-12-01', step: 'month' },
      events: [
        { label: '„Spiegel“-Affäre', date: '1962-10-01', tolerance: 3 },
        { label: 'Erste Große Koalition', date: '1966-12-01', tolerance: 2 },
        { label: 'Tod Benno Ohnesorgs', date: '1967-06-01', tolerance: 2 },
        { label: 'Notstandsgesetze', date: '1968-05-01', tolerance: 2 },
        { label: 'Kanzlerschaft Brandts beginnt', date: '1969-10-01', tolerance: 3 },
      ],
      solution: 'Oktober 1962, Dezember 1966, Juni 1967, Mai 1968, Oktober 1969',
      explanation: 'Die Affäre stärkte die kritische Öffentlichkeit; die Große Koalition und die Proteste führten zu Konflikten, der Machtwechsel zu Reformen.',
    }),
    'chronik',
  ],
])

// ---------------------------------------------------------------------------
// H  Demokratie unter Druck: RAF, Rechtsradikalismus, „Die Grünen“
// ---------------------------------------------------------------------------
const DRUCK = topic('druck', 'Herausforderungen der 1970er Jahre', [
  [
    'schmidt-kohl',
    'Im Herbst 1977 entführte die RAF den Arbeitgeberpräsidenten Hanns Martin Schleyer, palästinensische Terroristen eine Lufthansa-Maschine. Am 20. Oktober berieten die Abgeordneten im Bundestag darüber.',
    source({
      mode: 'text',
      question: 'Bundestag, 20. Oktober 1977: Welche Sätze des Kanzlers und des Oppositionsführers betonen Bindung und Verantwortung des Staates, welche entschlossene Härte?',
      source: original('Bundeskanzler Helmut Schmidt (SPD)', 'Regierungserklärung zum Terrorismus (Auszug)', 1977, 'Plenarprotokoll 8/50'),
      categories: ['Verantwortung', 'Härte'],
      segments: [
        { text: 'Unausweichlich befanden wir uns damit im Bereich von Schuld und Versäumnis.', category: 'Verantwortung' },
        { text: 'Das Urteil, auf das ich mich eingangs bezog, bestärkt uns darin, auch in Situationen größter Belastung die vom Gesetz gesetzten Grenzen zu achten und zu wahren […]', category: 'Verantwortung' },
        { text: 'Alles dies haben wir zu verantworten.', category: 'Verantwortung' },
      ],
      second: {
        source: original('Helmut Kohl (CDU), Oppositionsführer', 'Rede in derselben Debatte (Auszug)', 1977, 'Plenarprotokoll 8/50'),
        segments: [
          { text: 'An der Herausforderung des Terrorismus hat sich nichts geändert.' },
          { text: 'Er wird zu neuen, vielleicht noch brutaleren Schlägen ausholen, wenn wir ihn nicht mit aller Entschlossenheit ausbrennen.', category: 'Härte' },
          { text: 'Es gilt jetzt, so zügig, so schnell wie möglich alle notwendigen Maßnahmen zu treffen, in der Gesetzgebung genauso wie bei der notwendigen Verbesserung von Organisation und Ausbildung unserer Polizei- und Sicherheitsorgane.', category: 'Härte' },
        ],
      },
      solution: 'Schmidt: Schuld, Grenzen des Gesetzes und Verantwortung; Kohl: entschlossenes Handeln und rasche neue Maßnahmen',
      explanation: 'Beide trugen die Entscheidungen der vergangenen Wochen mit. Die Akzente unterschieden sich: Rechenschaft über ein Dilemma hier, Forderung nach Konsequenzen dort.',
    }),
    'bundestag',
  ],
  [
    'herbst-kette',
    'Die erste RAF-Generation saß seit 1972 in Haft. 1977 versuchten die Nachfolger und verbündete Terroristen, ihre Freilassung zu erpressen.',
    cause(
      '„Deutscher Herbst“ 1977: Verbinde jedes Geschehen mit seiner unmittelbaren Folge.',
      [
        ['Die RAF entführt Hanns Martin Schleyer', 'Die Regierung berät in Krisenstäben und lehnt den Austausch ab'],
        ['Terroristen entführen die Maschine „Landshut“', 'Die Einheit GSG 9 befreit die Geiseln in Mogadischu'],
        ['Die Befreiungsaktion wird bekannt', 'Die Häftlinge Baader, Ensslin und Raspe nehmen sich das Leben'],
        ['Die Erpressung ist endgültig gescheitert', 'Die Entführer ermorden Schleyer'],
      ],
      'Die Behörden stellten in Stammheim Selbsttötungen fest; an dieser Feststellung wurde öffentlich lange gezweifelt. Die RAF ermordete Menschen, um politischen Druck auszuüben.',
    ),
    'herbst',
  ],
  [
    'widerstandsrecht-raf',
    'Die RAF rechtfertigte ihre Anschläge als „bewaffneten Kampf“ gegen einen angeblich faschistischen Staat. Seit 1968 enthält das Grundgesetz ein Widerstandsrecht.',
    mc(
      'Die RAF nannte ihre Morde Widerstand. Warum deckt Art. 20 Abs. 4 Grundgesetz sie nicht?',
      'Es gab freie Wahlen und Gerichte, also andere Abhilfe, und die Morde verteidigten diese Ordnung nicht.',
      [
        'Das Widerstandsrecht gilt für Beamte und Soldaten, nicht für andere Bürgerinnen und Bürger.',
        'Das Widerstandsrecht schützt allein gegen eine fremde Besatzung, nicht gegen deutsche Staatsorgane.',
        'Widerstand ist nur erlaubt, wenn der Bundestag ihn zuvor mit Mehrheit beschlossen hat.',
      ],
      'Art. 20 Abs. 4 schützt die freiheitliche Ordnung gegen ihre Beseitigung. Anschläge auf Menschen in einem funktionierenden Rechtsstaat sind Verbrechen.',
    ),
    'widerstandsrecht',
  ],
  [
    'kontaktsperre-quelle',
    'Während der Schleyer-Entführung beschloss der Bundestag binnen weniger Tage das Kontaktsperregesetz. Inhaftierte konnten damit völlig voneinander und von der Außenwelt getrennt werden.',
    source({
      mode: 'evidence',
      question: 'Kontaktsperre (§ 31 EGGVG in der Fassung von 1977): Welche Stellen begrenzen, wann und gegen wen sie verhängt werden darf?',
      source: original('Gesetzgeber der Bundesrepublik', 'Einführungsgesetz zum Gerichtsverfassungsgesetz, § 31 (Auszug)', 1977, 'Bundesgesetzblatt 1977 I S. 1877; Wortlaut nach BVerfGE 49, 24'),
      statement: 'Das Gesetz knüpft die Trennung an Voraussetzungen und beschränkt den Kreis der Betroffenen.',
      segments: [
        { text: 'Besteht eine gegenwärtige Gefahr für Leben, Leib oder Freiheit einer Person, begründen bestimmte Tatsachen den Verdacht, daß die Gefahr von einer terroristischen Vereinigung ausgeht, […]', evidence: true },
        { text: '[…] jedwede Verbindung von Gefangenen untereinander und mit der Außenwelt einschließlich des schriftlichen und mündlichen Verkehrs mit dem Verteidiger zu unterbrechen, so kann eine entsprechende Feststellung getroffen werden.' },
        { text: 'Die Feststellung ist auf bestimmte Gefangene oder Gruppen von Gefangenen zu beschränken, wenn dies zur Abwehr der Gefahr ausreicht.', evidence: true },
        { text: 'Die Feststellung ist nach pflichtgemäßem Ermessen zu treffen.' },
      ],
      solution: 'Gegenwärtige Gefahr mit Terrorverdacht als Voraussetzung und Beschränkung auf bestimmte Gefangene',
      explanation: 'Trotz dieser Grenzen ist der Eingriff schwer: Selbst der Verkehr mit dem Verteidiger wurde unterbrochen. Kritiker sahen darin eine Gefahr für faire Verfahren.',
    }),
    'kontaktsperre',
  ],
  [
    'radikalenerlass-quelle',
    'Seit 1972 prüften die Behörden die Verfassungstreue von Bewerbern für den öffentlichen Dienst. 1975 befasste sich das Bundesverfassungsgericht grundsätzlich mit dieser Praxis.',
    source({
      mode: 'text',
      question: 'Beschluss des Bundesverfassungsgerichts 1975 und Grundgesetz: Welche Sätze beschreiben die Haltung, die von Beamten verlangt wird, welche den Umgang mit verfassungsfeindlichen Parteien?',
      source: original('Bundesverfassungsgericht', 'Beschluss zur Verfassungstreue im öffentlichen Dienst (Auszug)', 1975, 'BVerfGE 39, 334'),
      categories: ['Haltung', 'Parteien'],
      segments: [
        { text: 'Die politische Treuepflicht fordert mehr als nur eine formal korrekte, im übrigen uninteressierte, kühle, innerlich distanzierte Haltung gegenüber Staat und Verfassung […]', category: 'Haltung' },
        { text: '[…] sie fordert vom Beamten insbesondere, daß er sich eindeutig von Gruppen und Bestrebungen distanziert, die diesen Staat, seine verfassungsmäßigen Organe und die geltende Verfassungsordnung angreifen, bekämpfen und diffamieren.', category: 'Haltung' },
        { text: 'Ein Teil des Verhaltens, das für die Beurteilung der Persönlichkeit eines Beamtenwärters erheblich sein kann, kann auch der Beitritt oder die Zugehörigkeit zu einer politischen Partei sein, die verfassungsfeindliche Ziele verfolgt - unabhängig davon, ob ihre Verfassungswidrigkeit durch Urteil des Bundesverfassungsgerichts festgestellt ist oder nicht.', category: 'Parteien' },
      ],
      second: {
        source: original('Parlamentarischer Rat', 'Grundgesetz, Art. 21 Abs. 2 (Auszug)', 1949, 'Bundesgesetzblatt 1949 S. 1'),
        segments: [{ text: 'Über die Frage der Verfassungswidrigkeit entscheidet das Bundesverfassungsgericht.', category: 'Parteien' }],
      },
      solution: 'Haltung: aktive Treue und Distanz zu Verfassungsfeinden; Parteien: Mitgliedschaft kann zählen, über das Verbot entscheidet das Gericht',
      explanation: 'Das Gericht trennte zwischen dem Verbot einer Partei und der Eignung für ein Amt: Auch die Mitgliedschaft in einer nicht verbotenen Partei durfte berücksichtigt werden. Kritiker sahen darin eine Aushöhlung des Parteienschutzes.',
    }),
    'erlass',
  ],
  [
    'radikalenerlass-urteil',
    'Nach den Grundsätzen von 1972 konnte die Mitgliedschaft in einer verfassungsfeindlichen Organisation zur Ablehnung führen, auch wenn diese Organisation nicht verboten war. Das löste eine lange Verfassungsdebatte aus.',
    mc(
      'Kritiker des „Radikalenerlasses“ verwiesen auf Art. 21 Grundgesetz. Welches Argument trifft ihren Einwand?',
      'Nachteile trafen Mitglieder von Parteien, die kein Gericht verboten hatte.',
      [
        'Nach Art. 21 entscheidet die Bundesregierung, welche Partei verfassungswidrig ist.',
        'Nach Art. 21 dürfen Beamte in keiner Partei Mitglied sein, ob verboten oder nicht.',
        'Art. 21 schützt die Parteien, die bereits mit Abgeordneten im Bundestag sitzen.',
      ],
      'Über die Verfassungswidrigkeit einer Partei entscheidet allein das Bundesverfassungsgericht. Befürworter hielten dagegen: Der Staat dürfe von seinen Beamten Verfassungstreue verlangen.',
    ),
    'parteienprivileg',
  ],
  [
    'links-rechts',
    'Gewalt gegen die Demokratie kam in der Bundesrepublik von verschiedenen Seiten. 1977 und 1980 erschütterten mehrere Anschläge die Gesellschaft.',
    classify(
      'Terror in der Bundesrepublik: Sortiere nach linksterroristischem und rechtsextremem Hintergrund.',
      ['linksterroristisch', 'rechtsextrem'],
      [
        ['Mord an Generalbundesanwalt Buback 1977', 0],
        ['Entführung und Ermordung Schleyers 1977', 0],
        ['Sprengstoffanschlag auf US-Soldaten in Heidelberg 1972', 0],
        ['Anschlag auf das Münchner Oktoberfest 1980', 1],
        ['Mord an Shlomo Lewin und Frida Poeschke 1980', 1],
      ],
      'In Erlangen tötete ein Anhänger der „Wehrsportgruppe Hoffmann“ den jüdischen Verleger Lewin und seine Lebensgefährtin Poeschke. Beide Formen von Terror richten sich gegen die Menschenwürde.',
    ),
    'terror',
  ],
  [
    'oktoberfest',
    'Beim Anschlag auf das Oktoberfest 1980 wurden 13 Menschen getötet, darunter der Täter, und mehr als 200 verletzt. 2014 wurden die Ermittlungen wieder aufgenommen.',
    classify(
      'Oktoberfestattentat: Was gehört zur Bewertung von 1982, was zum Ergebnis der neuen Ermittlungen von 2020?',
      ['1982', '2020'],
      [
        ['Als Motive gelten Frustration und Hass auf die Umwelt', 0],
        ['Ein politisches Ziel wird nicht festgestellt', 0],
        ['Der Täter handelte aus rechtsextremem Motiv', 1],
        ['Er wollte die Bundestagswahl beeinflussen', 1],
      ],
      'Für weitere Beteiligte fanden auch die neuen Ermittlungen keine ausreichenden Belege. Die lange Einordnung als private Tat gilt heute als Versäumnis im Umgang mit rechter Gewalt.',
    ),
    'oktoberfest',
  ],
  [
    'parteien-schicksal',
    'Am linken und rechten Rand und mit neuen Themen entstanden Parteien. Ihre Wege in der Bundesrepublik verliefen sehr verschieden.',
    match(
      'Parteien in der Bundesrepublik: Ordne jeder ihren Weg zu.',
      [
        ['Sozialistische Reichspartei (SRP)', '1952 vom Verfassungsgericht verboten'],
        ['Kommunistische Partei Deutschlands (KPD)', '1956 vom Verfassungsgericht verboten'],
        ['NPD', '1969 knapp an der Fünfprozenthürde gescheitert'],
        ['Die Grünen', '1983 erstmals in den Bundestag gewählt'],
      ],
      '1980 mit Fraktionsstärke in den Bundestag eingezogen',
      'Verbot, Wahlniederlage und parlamentarischer Erfolg zeigen verschiedene Wege der Auseinandersetzung: Gericht, Wählerschaft und neue politische Angebote.',
    ),
    'parteien',
  ],
  [
    'wahlen-diagramm',
    'Die Fünfprozenthürde entscheidet, ob eine Partei in den Bundestag einzieht. NPD und Grüne traten mit sehr verschiedenen Zielen an.',
    bar({
      question: 'Zweitstimmenanteile: NPD 1969 4,3 %, Grüne 1980 1,5 %, Grüne 1983 5,6 %. Runde auf gerade Zahlen und baue das Säulendiagramm.',
      categories: ['NPD 1969', 'Grüne 1980', 'Grüne 1983'],
      data: [4, 2, 6],
      yMax: 10,
      step: 2,
      yLabel: 'Prozent',
      solution: 'NPD 1969: 4, Grüne 1980: 2, Grüne 1983: 6',
      explanation: 'Nur die Grünen überschritten 1983 die Hürde. Die NPD blieb 1969 trotz einiger Erfolge in Landtagen außerhalb des Bundestags.',
    }),
    'wahlen',
  ],
  [
    'gruene-wurzeln',
    'Die Grünen wurden im Januar 1980 als Bundespartei gegründet. In ihr sammelten sich Gruppen mit unterschiedlicher Herkunft.',
    multi(
      'Aus welchen Bewegungen und Anliegen kamen viele Gründungsmitglieder der Grünen? Wähle alle zutreffenden.',
      ['Widerstand gegen den Bau von Atomkraftwerken', 'Friedensbewegung gegen neue Mittelstreckenraketen', 'Umweltschutz und Kritik am Wachstum um jeden Preis'],
      ['Gewerkschaftsflügel, die mehr Industriewachstum für Arbeitsplätze forderten', 'Initiativen, die staatliche Betriebe in private Hand überführen wollten'],
      'Auch Teile der Frauenbewegung und frühere Aktive von 1968 kamen hinzu. Die Flügel stritten heftig über den richtigen Kurs.',
    ),
    'bewegungen',
  ],
  [
    'gruene-programm',
    'Das Bundesprogramm der Grünen von 1980 nannte vier Grundsätze. Die Partei wollte sich damit von den etablierten Parteien unterscheiden.',
    source({
      mode: 'text',
      question: 'Grünes Programm 1980: Welchem Grundsatz folgt jeder Satz?',
      source: original('Die Grünen', 'Das Bundesprogramm (Auszug)', 1980, 'Präambel'),
      categories: ['ökologisch', 'basisdemokratisch', 'gewaltfrei'],
      segments: [
        { text: 'Wir dürfen die Stabilität der Ökosysteme nicht zerstören.', category: 'ökologisch' },
        { text: 'Wir gehen davon aus, daß der Entscheidung der Basis prinzipiell Vorrang eingeräumt werden muß.', category: 'basisdemokratisch' },
        { text: 'Unser oberster Grundsatz lautet: Humane Ziele können nicht mit inhumanen Mitteln erreicht werden.', category: 'gewaltfrei' },
        { text: 'Das Prinzip der Gewaltfreiheit berührt nicht das fundamentale Recht auf Notwehr und schließt sozialen Widerstand in seinen mannigfachen Varianten ein.', category: 'gewaltfrei' },
      ],
      solution: 'Ökosysteme: ökologisch; Vorrang der Basis: basisdemokratisch; Mittel und Ziele, Notwehr: gewaltfrei',
      explanation: 'Der vierte Grundsatz hieß „sozial“. Die Gewaltfreiheit grenzte die Partei ausdrücklich von bewaffneten Gruppen ab, ließ aber Aktionen wie Sitzblockaden zu.',
    }),
    'programm',
  ],
  [
    'rotation',
    'Die Grünen führten anfangs die Rotation ein. Abgeordnete sollten nach zwei Jahren ihr Mandat an Nachrückende abgeben.',
    mc(
      'Die Grünen wollten ihre Abgeordneten nach zwei Jahren austauschen. Welche Spannung zum Grundgesetz entstand dabei?',
      'Abgeordnete sind nach Art. 38 nicht an Aufträge gebunden, ein Verzicht kann nicht erzwungen werden.',
      [
        'Nach Art. 38 dürfen Abgeordnete ihr Mandat in einer Wahlperiode nicht freiwillig niederlegen.',
        'Nach Art. 38 bestimmt der Bundestagspräsident, wer für eine Partei nachrücken darf.',
        'Nach Art. 38 gehört das Mandat der Partei, die es während der Wahlperiode neu vergibt.',
      ],
      'Die Regel stützte sich deshalb auf politische Selbstverpflichtung. Sie erschwerte die Parlamentsarbeit und wurde später aufgegeben.',
    ),
    'mandat',
  ],
  [
    'zeitstrahl',
    'Zwischen 1972 und 1983 stand die Demokratie der Bundesrepublik vor neuen Herausforderungen. Terror, Streit um den Staatsschutz und neue Bewegungen prägten diese Jahre.',
    timeline({
      mode: 'place',
      question: 'Ordne die Ereignisse der Jahre 1972 bis 1983 auf dem Zeitstrahl ein.',
      axis: { unit: 'date', min: '1971-01-01', max: '1984-12-01', step: 'month' },
      events: [
        { label: '„Radikalenerlass“', date: '1972-01-01', tolerance: 5 },
        { label: '„Deutscher Herbst“', date: '1977-10-01', tolerance: 5 },
        { label: 'Bundespartei der Grünen', date: '1980-01-01', tolerance: 3 },
        { label: 'Oktoberfestattentat', date: '1980-09-01', tolerance: 3 },
        { label: 'Grüne ziehen in den Bundestag ein', date: '1983-03-01', tolerance: 5 },
      ],
      solution: 'Januar 1972, Herbst 1977, Januar 1980, September 1980, März 1983',
      explanation: 'Die Ereignisse gehören zu verschiedenen Konflikten. Gemeinsam ist die Frage, wie eine Demokratie auf Gewalt, Protest und neue Themen reagiert.',
    }),
    'chronik',
  ],
  [
    'gesamturteil',
    'Rückblickend werden die 1970er Jahre oft als Bewährungsprobe der Demokratie beschrieben. Ein Urteil darüber muss Maßstäbe offenlegen.',
    mc(
      'Befunde zur Bundesrepublik der 1970er Jahre: Kontaktsperre und neue Strafvorschriften, zugleich weiter freie Wahlen, freie Presse und unabhängige Gerichte. Welches Urteil ist damit gedeckt?',
      'Der Rechtsstaat hielt stand, weitete aber Eingriffe aus, deren Maß umstritten blieb.',
      [
        'Der Rechtsstaat blieb unverändert, weil der Terror allein mit polizeilichen Mitteln bekämpft wurde.',
        'Der Rechtsstaat wurde aufgegeben, weil er Grundrechte der gesamten Bevölkerung dauerhaft aufhob.',
        'Die Eingriffe waren unstrittig, weil der Bundestag sie mit breiter Mehrheit beschlossen hatte.',
      ],
      'Kontaktsperre, neue Strafvorschriften und Überprüfungen stehen neben fortbestehenden Wahlen, freier Presse und Gerichten. Ein abgewogenes Urteil nennt beides.',
    ),
    'urteil',
  ],
])

export const GESCHICHTE_OS_LK11_LB1C_GENERATORS: Record<string, Topic['generate']> = {
  'ge-lk11-lb1-wirtschaft': ZUSTIMMUNG,
  'ge-lk11-lb1-gewalt': TERROR,
  'ge-lk11-lb1-migration': SHOAH,
  'ge-lk11-lb1-widerstand': WIDERSTAND,
  'ge-lk11-lb1-bildung': GRUNDGESETZ,
  'ge-lk11-lb1-alltag': ADENAUERZEIT,
  'ge-lk11-lb1-erinnerung': APO,
  'ge-lk11-lb1-geschlecht': DRUCK,
}
