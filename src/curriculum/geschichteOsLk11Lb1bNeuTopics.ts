/**
 * Geschichte Oberstufe, Leistungskurs 11, LB1 „Politische Ordnungsvorstellungen und Partizipation“, Teil 2 (Paket OS P6,
 * Katalog A1.8–A1.15): vom Kulturkampf bis zur NS-Propaganda.
 * Belege: docs/lehrplan-mapping/geschichte-belege-os6.md.
 */
import type { Rng } from '../lib/rng'
import { bioFw, classifySlotsTask, matchTermsTask, shuffleChoices, sortChronologyTask } from './biologieHelpers'
import { constitutionTask, type ConstitutionTaskInput } from './constitutionTaskHelpers'
import { sourceAnalysisTask, type SourceAnalysisTaskInput } from './sourceAnalysisTaskHelpers'
import { barChartTask, causeEffectTask, choicePickTask, multiSelectTask } from './taskHelpers'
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
    const dedupeKey = `ge:lk:os6:${name}:${key}`
    const facts = fact ? [fact].flat().map((f) => `ge:lk:os6:fakt:${f}`) : []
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

const timeline = (input: TimelineTaskInput): Build => () => timelineTask(input)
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


// ---------------------------------------------------------------------------
// A1.8  Kulturkampf und Sozialistengesetz
// ---------------------------------------------------------------------------
const RELIGION = topic('kulturkampf', 'Kulturkampf', [
  [
    'zeitstrahl',
    'Die Innenpolitik Bismarcks richtete sich nacheinander gegen verschiedene Gruppen. Dabei wechselten auch die Parteien, auf die sich die Regierung im Reichstag stützte.',
    timeline({
      mode: 'place',
      question: 'Lege die Stationen der Innenpolitik Bismarcks auf den Zeitstrahl.',
      axis: { min: 1868, max: 1894, step: 1, tickStep: 4 },
      events: [
        { label: 'Verbot des Jesuitenordens', year: 1872, tolerance: 1 },
        { label: 'Sozialistengesetz wird erlassen', year: 1878, tolerance: 1 },
        { label: 'Friedensgesetze mit der Kirche', year: 1887, tolerance: 1 },
        { label: 'Sozialistengesetz läuft aus', year: 1890, tolerance: 1 },
      ],
      solution: '1872, 1878, 1886/87, 1890',
      explanation: 'Der Konflikt mit der katholischen Kirche wurde in den 1880er Jahren schrittweise beigelegt. Das Ausnahmegesetz gegen die Sozialdemokratie endete erst nach Bismarcks Entlassung im Herbst 1890.',
    }),
  ],
  [
    'jesuiten-quelle',
    'Das Jesuitengesetz von 1872 war ein Reichsgesetz. Es behandelt Ordensangehörige unterschiedlich, je nachdem, welche Staatsangehörigkeit sie besitzen.',
    source({
      mode: 'text',
      question: 'Jesuitengesetz von 1872: Welche Sätze treffen den Orden als Einrichtung, welche die einzelne Person?',
      source: original('Deutsches Reich', 'Gesetz, betreffend den Orden der Gesellschaft Jesu', 1872, 'Reichs-Gesetzblatt 1872, S. 253, §§ 1–2'),
      categories: ['Einrichtung', 'Person'],
      segments: [
        { text: 'Der Orden der Gesellschaft Jesu und die ihm verwandten Orden und ordensähnlichen Kongregationen sind vom Gebiet des Deutschen Reichs ausgeschlossen.', category: 'Einrichtung' },
        { text: 'Die Errichtung von Niederlassungen derselben ist untersagt.', category: 'Einrichtung' },
        { text: 'Die zur Zeit bestehenden Niederlassungen sind binnen einer vom Bundesrath zu bestimmenden Frist, welche sechs Monate nicht übersteigen darf, aufzulösen.', category: 'Einrichtung' },
        { text: 'Die Angehörigen des Ordens der Gesellschaft Jesu […] können, wenn sie Ausländer sind, aus dem Bundesgebiet ausgewiesen werden;', category: 'Person' },
        { text: 'wenn sie Inländer sind, kann ihnen der Aufenthalt in bestimmten Bezirken oder Orten versagt oder angewiesen werden.', category: 'Person' },
        { text: 'Die zur Ausführung und zur Sicherstellung des Vollzugs dieses Gesetzes erforderlichen Anordnungen werden vom Bundesrathe erlassen.' },
      ],
      solution: 'Sätze 1–3 Einrichtung, Sätze 4–5 Person',
      explanation: 'Das Gesetz greift über das Verbot hinaus in die Freizügigkeit deutscher Staatsbürger ein. Eine Strafe nach einer Einzeltat setzt es nicht voraus: Die Zugehörigkeit genügt.',
    }),
    'jesuiten',
  ],
  [
    'belagerungszustand',
    'Das Sozialistengesetz von 1878 erlaubte den Regierungen der Bundesstaaten für bedrohte Bezirke zusätzliche Anordnungen auf höchstens ein Jahr. Man sprach vom „kleinen Belagerungszustand“.',
    source({
      mode: 'evidence',
      question: 'Sozialistengesetz 1878, § 28: Welche Anordnung trifft einzelne Menschen an ihrem Wohnort, ohne dass ein Gericht sie einer Tat überführen muss?',
      source: original('Deutsches Reich', 'Gesetz gegen die gemeingefährlichen Bestrebungen der Sozialdemokratie, § 28', 1878, 'Reichs-Gesetzblatt 1878, S. 351 ff.; documentarchiv.de'),
      statement: 'Schon eine Vermutung über eine Person kann zur Vertreibung führen.',
      segments: [
        { text: '[…] daß Versammlungen nur mit vorgängiger Genehmigung der Polizeibehörde stattfinden dürfen; […]' },
        { text: '[…] daß die Verbreitung von Druckschriften auf öffentlichen Wegen, Straßen, Plätzen oder an anderen öffentlichen Orten nicht stattfinden darf;' },
        { text: 'daß Personen, von denen eine Gefährdung der öffentlichen Sicherheit oder Ordnung zu besorgen ist, der Aufenthalt in den Bezirken oder Ortschaften versagt werden kann;', evidence: true },
        { text: 'daß der Besitz, das Tragen, die Einführung und der Verkauf von Waffen verboten, beschränkt oder an bestimmte Voraussetzungen geknüpft wird.' },
      ],
      solution: 'die Aufenthaltsversagung für Personen, von denen eine Gefährdung „zu besorgen ist“',
      explanation: 'Es genügt eine Befürchtung der Behörde. Wer ausgewiesen wurde, verlor oft Arbeit und Wohnung, obwohl keine Straftat festgestellt war.',
    }),
    'ausweisung',
  ],
  [
    'liberaler-preis',
    'Das Sozialistengesetz fand erst im zweiten Anlauf eine Mehrheit. Liberale hatten zuvor rechtsstaatliche Bedenken gegen ein Gesetz erhoben, das nur eine politische Richtung treffen sollte.',
    mc(
      'Befund: 1878 stimmten die Nationalliberalen dem Sozialistengesetz zu, das eine einzelne politische Richtung traf. Welches Urteil stützt dieser Befund?',
      'Ein Teil des Liberalismus stellte den Schutz der bestehenden Ordnung über gleiches Recht für alle.',
      [
        'Die Nationalliberalen wollten damit das allgemeine Männerwahlrecht für den Reichstag abschaffen.',
        'Der Liberalismus im Reich hatte sich geschlossen gegen jedes Ausnahmegesetz gestellt.',
        'Die Nationalliberalen lösten damit ihr langjähriges Bündnis mit dem Zentrum gegen Bismarck ein.',
      ],
      'Vereins-, Versammlungs- und Pressefreiheit gehören zum liberalen Programm. Unter dem Eindruck der Attentate und der Neuwahl gaben die Nationalliberalen diesen Maßstab für eine Gruppe preis. Gegen das Gesetz stimmten Zentrum, Fortschrittspartei und Sozialdemokraten.',
    ),
    'sozialistengesetz-mehrheit',
  ],
  [
    'mehrheit-1878',
    'Am 19. Oktober 1878 nahm der neu gewählte Reichstag das Sozialistengesetz mit 221 gegen 149 Stimmen an. Die Fraktionen verteilten sich nicht nach dem Muster von Regierung und linker Opposition.',
    classify(
      'Sozialistengesetz 1878 im Reichstag: Welche Fraktionen stimmten dafür, welche dagegen?',
      ['dafür', 'dagegen'],
      [
        ['Deutschkonservative', 0],
        ['Nationalliberale', 0],
        ['Zentrum', 1],
        ['Fortschrittspartei', 1],
        ['Sozialistische Arbeiterpartei', 1],
      ],
      'Konservative und Nationalliberale trugen das Gesetz. Das Zentrum, selbst Ziel von Ausnahmegesetzen, lehnte es ab, ebenso die linksliberale Fortschrittspartei.',
    ),
    'sozialistengesetz-mehrheit',
  ],
  [
    'wahl-reichweite',
    'Die Zentrumspartei gewann bei der Reichstagswahl 1874, mitten im Kulturkampf, deutlich Stimmen hinzu. Wahlergebnisse beantworten allerdings nur bestimmte Fragen.',
    classify(
      'Befund: Die Zentrumspartei steigerte ihren Stimmenanteil von 18,6 % (1871) auf 27,9 % (1874). Was belegt das allein, was erst mit weiteren Quellen?',
      ['Zahlen belegen', 'weitere Quellen'],
      [
        ['Die Partei gewann 1874 gegenüber 1871 an Anteil', 0],
        ['Der Druck des Staates schwächte die Partei 1874 nicht an der Wahlurne', 0],
        ['Die neuen Wähler stimmten wegen der Kirchengesetze so', 1],
        ['Katholische Arbeiter wandten sich von anderen Parteien ab', 1],
        ['Die Geistlichen riefen von der Kanzel zur Wahl auf', 1],
      ],
      'Die Zahlen zeigen die Richtung der Veränderung. Motive, Wählergruppen und Einflüsse brauchen regionale Wahlanalysen und zeitgenössische Zeugnisse.',
    ),
    'zentrum-reichweite',
  ],
  [
    'kanzelparagraph-quelle',
    'Der sogenannte Kanzelparagraph wurde im Dezember 1871 in das Strafgesetzbuch eingefügt. Er galt für Geistliche aller Bekenntnisse, zielte aber auf den politischen Katholizismus.',
    source({
      mode: 'evidence',
      question: 'Leitfrage: Welche Teile des Kanzelparagraphen von 1871 ließen den Gerichten weiten Spielraum, was strafbar ist?',
      source: original('Deutsches Reich', 'Strafgesetzbuch, § 130a', 1871, 'Reichs-Gesetzblatt 1871, S. 442'),
      statement: 'Unbestimmte Begriffe entscheiden darüber, ob eine Predigt bestraft wird.',
      segments: [
        { text: 'Ein Geistlicher oder anderer Religionsdiener, welcher in Ausübung oder in Veranlassung der Ausübung seines Berufes' },
        { text: 'öffentlich vor einer Menschenmenge, oder welcher in einer Kirche, oder an einem anderen zu religiösen Versammlungen bestimmten Orte vor Mehreren' },
        { text: 'Angelegenheiten des Staates', evidence: true },
        { text: 'in einer den öffentlichen Frieden gefährdenden Weise', evidence: true },
        { text: 'zum Gegenstande einer Verkündigung oder Erörterung macht,' },
        { text: 'wird mit Gefängniß oder Festungshaft bis zu zwei Jahren bestraft.' },
      ],
      solution: '„Angelegenheiten des Staates“ und „den öffentlichen Frieden gefährdend“',
      explanation: 'Wer predigt und wo, ist klar beschrieben. Was eine Staatsangelegenheit ist und wann der Friede gefährdet wird, mussten Staatsanwälte und Richter auslegen.',
    }),
    'kanzel',
  ],
  [
    'wirkung-kirche',
    'Preußen ging gegen Geistliche vor, die die neuen Gesetze nicht befolgten. 1878 waren nur noch wenige der zwölf preußischen Bistümer mit einem amtierenden Bischof besetzt.',
    cause(
      'Kulturkampf in Preußen und im Reich (1871 bis 1878): Verbinde jede Maßnahme oder Lage mit ihrer Folge.',
      [
        ['Der Staat verlangt ein eigenes Examen für angehende Priester', 'Die Kirche verweigert die Mitwirkung, Pfarrstellen bleiben unbesetzt'],
        ['Staatliche Zahlungen an Bistümer werden eingestellt', 'Gläubige müssen Geistliche stärker selbst tragen'],
        ['Die Eheschließung wird dem Standesamt übertragen', 'Die kirchliche Trauung verliert ihre rechtliche Wirkung'],
        ['Katholiken sehen ihre Kirche als verfolgt an', 'Zentrumspartei und katholisches Vereinswesen gewinnen Zulauf'],
      ],
      'Die Maßnahmen trafen die Organisation der Kirche empfindlich. Politisch erreichten sie das Gegenteil des Beabsichtigten: Das katholische Milieu rückte zusammen.',
    ),
    'maigesetze',
  ],
  [
    'zentrum-diagramm',
    'Der Kulturkampf fiel in die ersten Legislaturperioden des Reichstags. Wahlergebnisse zeigen, ob der Druck die betroffene Partei schwächte.',
    bar({
      question: 'Stimmenanteile der Zentrumspartei bei Reichstagswahlen: 1871 18,6 %, 1874 27,9 %, 1878 23,1 %. Runde auf volle fünf Prozent und baue das Säulendiagramm.',
      categories: ['1871', '1874', '1878'],
      data: [20, 30, 25],
      yMax: 40,
      step: 5,
      yLabel: 'Stimmen in Prozent',
      solution: '1871: 20 %, 1874: 30 %, 1878: 25 %',
      explanation: 'Mitten im Kulturkampf legte das Zentrum stark zu und blieb danach weit über dem Ausgangswert. Als Mittel, die Partei zu schwächen, war die Kampfpolitik gescheitert.',
    }),
    'zentrum-wahl',
  ],
  [
    'spd-diagramm',
    'Auch während des Sozialistengesetzes durften einzelne Sozialdemokraten für den Reichstag kandidieren. Ihre Stimmen lassen sich deshalb über die ganze Verbotszeit verfolgen.',
    bar({
      question: 'Sozialdemokratische Stimmenanteile bei Reichstagswahlen (gerundet): 1881 rund 6 %, 1884 rund 10 %, 1887 rund 10 %, 1890 rund 20 %. Baue das Säulendiagramm.',
      categories: ['1881', '1884', '1887', '1890'],
      data: [6, 10, 10, 20],
      yMax: 24,
      step: 2,
      yLabel: 'Stimmen in Prozent',
      solution: '1881: 6 %, 1884: 10 %, 1887: 10 %, 1890: 20 %',
      explanation: '1890 wurde die Partei nach Stimmen stärkste Kraft, wegen des Mehrheitswahlrechts aber nicht nach Sitzen. Das Verbot hatte die Wählerbindung nicht zerstört.',
    }),
    'spd-wahl',
  ],
  [
    'wende-1879',
    'Bis in die späten 1870er Jahre stützte sich Bismarck vor allem auf die Nationalliberalen. 1878/79 änderten sich Wirtschaftspolitik, Bündnisse und Personal.',
    multi(
      'Welche Vorgänge gehören zur sogenannten konservativen Wende von 1878/79? Wähle alle zutreffenden.',
      [
        'Schutzzölle werden mit den Stimmen von Konservativen und Zentrum beschlossen.',
        'Liberal gesinnte preußische Minister treten von ihren Ämtern zurück.',
        'Das Bündnis Bismarcks mit den Nationalliberalen zerbricht.',
      ],
      [
        'Das Reich führt das parlamentarische Regierungssystem ein.',
        'Der Reichstag erhält erstmals das Recht, den Kanzler zu wählen.',
      ],
      'Bismarck wechselte die Partner, nicht die Verfassung. Unter anderem ging Kultusminister Falk, der für die Kulturkampfgesetze stand; das erleichterte den Ausgleich mit der Kirche.',
    ),
    'wende',
  ],
  [
    'reichsfeinde',
    'Bismarck bezeichnete politische Gegner als „Reichsfeinde“. Der Historiker Hans-Ulrich Wehler deutete diese Politik 1973 als „negative Integration“.',
    mc(
      'Was meint Wehlers Deutung der „negativen Integration“, angewendet auf Kulturkampf und Sozialistengesetz?',
      'Die Ausgrenzung von Gegnern sollte die übrige Gesellschaft zusammenschweißen.',
      [
        'Die verfolgten Gruppen sollten durch Zugeständnisse in das Reich geholt werden.',
        'Das Reich sollte durch gemeinsame Sozialversicherungen allmählich einig werden.',
        'Die Kirchen und Parteien sollten sich freiwillig selbst aus der Politik zurückziehen.',
      ],
      'Der Zusammenhalt entsteht nach dieser Deutung durch ein gemeinsames Feindbild. Kritiker halten dem entgegen, dass sie die Eigenständigkeit von Parteien, Milieus und Reichstag unterschätzt.',
    ),
    'wehler',
  ],
  [
    'vergleich-kampf',
    'Kulturkampf und Sozialistengesetz folgten einem ähnlichen Muster, unterschieden sich aber in Mitteln, Trägern und Ende. Ein Vergleich braucht genaue Merkmale.',
    classify(
      'Trifft die Aussage auf den Kulturkampf, das Sozialistengesetz oder auf beide zu?',
      ['Kulturkampf', 'Sozialisten', 'beide'],
      [
        ['Ein Reichsgesetz verbietet Vereine und Druckschriften einer Richtung', 1],
        ['Der Staat greift in Ausbildung und Anstellung von Amtsträgern ein', 0],
        ['Die Betroffenen bleiben mit eigenen Abgeordneten im Reichstag', 2],
        ['Die Verfolgten rücken als eigenes Milieu enger zusammen', 2],
        ['Das Ende kommt durch Verhandlungen mit einer auswärtigen Autorität', 0],
        ['Das Gesetz läuft aus, weil der Reichstag nicht mehr verlängert', 1],
      ],
      'Beide Kampagnen verfehlten ihr Ziel, die Gegner politisch auszuschalten. Beendet wurden sie verschieden: durch Ausgleich mit dem Vatikan und durch das Auslaufen des Gesetzes.',
    ),
  ],
  [
    'was-blieb',
    'In den 1880er Jahren nahm die preußische Regierung viele Kampfgesetze zurück. Einige Regelungen aus dieser Zeit prägen das Verhältnis von Staat und Kirche bis heute.',
    multi(
      'Was blieb nach dem Ende des Kulturkampfes im Kaiserreich bestehen? Wähle alle zutreffenden.',
      [
        'Die standesamtliche Zivilehe',
        'Die staatliche Aufsicht über die Schulen',
      ],
      [
        'Das staatliche Examen für angehende Priester',
        'Die Sperre aller Zahlungen an die Bistümer',
        'Der Gerichtshof für kirchliche Angelegenheiten',
      ],
      'Die Friedensgesetze von 1886/87 beseitigten die meisten Eingriffe in die innere Ordnung der Kirche. Schulaufsicht und Zivilehe blieben, weil sie zum modernen Staat gerechnet wurden.',
    ),
    'bilanz',
  ],
  [
    'akteure-positionen',
    'Der Streit wurde im Parlament, in der Wissenschaft und zwischen Regierung und Kurie geführt. Das Wort „Kulturkampf“ war schon 1840 in einer katholischen Zeitschrift verwendet worden, zum politischen Schlagwort wurde es erst 1873.',
    match(
      'Kulturkampf: Ordne jeder Person ihre Rolle zu.',
      [
        ['Rudolf Virchow', 'linksliberaler Gelehrter, führt das Wort „Kulturkampf“ in die Debatte ein'],
        ['Ludwig Windthorst', 'führender Abgeordneter des Zentrums gegen die Gesetze'],
        ['Adalbert Falk', 'preußischer Kultusminister, Gestalter der Maigesetze'],
        ['Pius IX.', 'Papst, der die preußischen Kirchengesetze verwarf'],
      ],
      'sozialdemokratischer Führer, Gegner des Sozialistengesetzes',
      'Virchow verstand den Konflikt als Kampf um eine moderne Kultur, Windthorst als Angriff auf Rechte der Katholiken. Schon die Benennung enthält also eine Deutung.',
    ),
  ],
  [
    'sachurteil',
    'Ein Sachurteil prüft, ob eine Politik ihre Ziele erreichte. Ein Werturteil fragt, ob Ziele und Mittel nach einem offengelegten Maßstab vertretbar waren.',
    classify(
      'Bismarcks Vorgehen gegen die Sozialdemokratie: Sachurteil über die Wirkung oder Werturteil?',
      ['Sachurteil', 'Werturteil'],
      [
        ['Die Stimmen der Partei wuchsen trotz des Verbots deutlich', 0],
        ['Ein Gesetz nur gegen eine Gesinnung ist eines Rechtsstaats unwürdig', 1],
        ['Viele Arbeiter gingen auf dauerhaften Abstand zum Staat', 0],
        ['Der Schutz der Ordnung rechtfertigte harte Eingriffe nicht', 1],
        ['Die Reichstagsfraktion arbeitete während des Verbots weiter', 0],
        ['Die Verfolgung Andersdenkender war ein beschämendes Unrecht', 1],
      ],
      'Die Befunde zu Stimmen, Fraktion und Milieu sind nachprüfbar. Ob das Vorgehen erlaubt war, folgt erst aus einem Maßstab wie Rechtsgleichheit oder Grundfreiheiten.',
    ),
    'urteil',
  ],
])

// ---------------------------------------------------------------------------
// A1.9  Nation und Militarismus im Kaiserreich
// ---------------------------------------------------------------------------
const KULTUR = topic('nation-militaer', 'Militarismus', [
  [
    'zwei-fassungen',
    'Rekruten wurden im Kaiserreich auf den Kaiser vereidigt, nicht auf die Verfassung. Von manchen Reden Wilhelms II. sind nur Zeitungsberichte überliefert.',
    source({
      mode: 'evidence',
      question: 'Zwei Zeitungen überliefern Wilhelms II. Rede an Potsdamer Rekruten 1891 verschieden. Welche Stellen zeigen in beiden Fassungen, dass das Heer auch im Inneren eingesetzt werden soll?',
      source: original('Wilhelm II. (laut Breslauer Lokalanzeiger)', 'Rede bei der Rekrutenvereidigung', 1891, 'nach E. Johann, Reden des Kaisers, 1966, S. 55 f.'),
      statement: 'Der Soldat soll notfalls gegen die eigenen Angehörigen vorgehen.',
      segments: [
        { text: 'Ihr habt eben an heiliger Stätte euerm Kaiser Treue geschworen bis zum letzten Atemzuge.' },
        { text: 'Es kann vorkommen, daß ihr eure eignen Verwandten und Brüder niederschießen oder -stechen müßt.', evidence: true },
      ],
      second: {
        source: original('Wilhelm II. (laut Neißer Zeitung)', 'Rede bei der Rekrutenvereidigung', 1891, 'nach E. Johann, Reden des Kaisers, 1966, S. 55 f.'),
        segments: [
          { text: 'Ihr seid noch zu jung, um die wahre Bedeutung des eben Gesprochenen zu verstehen.' },
          { text: 'Es kann vorkommen, daß Ich euch befehle, eure eignen Verwandten, Brüder, ja Eltern niederzuschießen.', evidence: true },
        ],
      },
      solution: 'je der Satz über das Schießen auf Verwandte',
      explanation: 'Die Fassungen weichen im Wortlaut ab, im Kern stimmen sie überein: Unbedingter Gehorsam gegenüber dem Monarchen gilt auch bei Einsätzen im Inneren. Nur die zweite nennt ausdrücklich die „socialistischen Umtriebe“ als Anlass.',
    }),
    'rekrutenrede',
  ],
  [
    'quellenkritik',
    'Die Rede Wilhelms II. vor Rekruten 1891 ist in zwei Zeitungen mit abweichendem Wortlaut gedruckt. Eine amtliche Niederschrift liegt diesen Fassungen nicht zugrunde.',
    mc(
      'Zwei Zeitungen geben eine Kaiserrede von 1891 verschieden wieder. Wie kann man sie als Quelle verantwortlich nutzen?',
      'Den gemeinsamen Kern auswerten und Wortlaute nur mit Angabe der Fassung zitieren.',
      [
        'Die längere Fassung verwenden, weil ein ausführlicher Text immer der genauere ist.',
        'Beide Fassungen verwerfen, weil abweichende Berichte nichts über die Rede aussagen.',
        'Die Sätze beider Fassungen zu einem vollständigen Redetext zusammensetzen.',
      ],
      'Übereinstimmung zweier Berichte erhöht die Glaubwürdigkeit der Aussage, nicht jedes einzelnen Wortes. Ein zusammengesetzter Text wäre eine neue, von niemandem gehaltene Rede.',
    ),
    'rekrutenrede',
  ],
  [
    'moltke-quelle',
    'Helmuth von Moltke war Chef des preußischen Generalstabs und saß im Reichstag. 1880 antwortete er dem Völkerrechtler Bluntschli, der den Krieg rechtlich einhegen wollte.',
    source({
      mode: 'text',
      question: 'Moltke an Bluntschli 1880: Welche Sätze behaupten etwas über das Wesen des Krieges, welche beschreiben seine angebliche erzieherische Wirkung?',
      source: original('Helmuth von Moltke', 'Brief an Johann Caspar Bluntschli, 11. Dezember 1880', 1880, 'Gesammelte Schriften und Denkwürdigkeiten, Bd. 5, S. 194'),
      categories: ['Wesen', 'Erziehung'],
      segments: [
        { text: 'Der ewige Friede ist ein Traum, und nicht einmal ein schöner,', category: 'Wesen' },
        { text: 'und der Krieg ein Glied in Gottes Weltordnung.', category: 'Wesen' },
        { text: 'In ihm entfalten sich die edelsten Tugenden des Menschen, Muth und Entsagung,', category: 'Erziehung' },
        { text: 'Pflichttreue und Opferwilligkeit mit Einsetzung des Lebens.', category: 'Erziehung' },
        { text: 'Ohne den Krieg würde die Welt im Materialismus versumpfen […]' },
      ],
      solution: 'Sätze 1–2 Wesen des Krieges, Sätze 3–4 erzieherische Wirkung',
      explanation: 'Moltke erklärt den Krieg für gottgewollt und moralisch wertvoll. Damit entzieht er ihn der Kritik und rechtfertigt, militärische Tugenden zum Vorbild für die ganze Gesellschaft zu machen.',
    }),
    'moltke',
  ],
  [
    'verfassung-heer',
    'Das Heer des Kaiserreichs bestand aus den Truppen der Einzelstaaten. Die Reichsverfassung von 1871 regelte, wem die Soldaten Gehorsam schuldeten.',
    source({
      mode: 'evidence',
      question: 'Reichsverfassung von 1871, Art. 63 und 64: Welche Stellen binden die Soldaten an die Person des Kaisers?',
      source: original('Deutsches Reich', 'Verfassung des Deutschen Reichs, Art. 63 und 64', 1871, 'Reichs-Gesetzblatt 1871, S. 63 ff.; documentarchiv.de'),
      statement: 'Befehl und Eid richten sich auf den Kaiser, nicht auf Parlament oder Verfassung.',
      segments: [
        { text: 'Die gesammte Landmacht des Reichs wird ein einheitliches Heer bilden, welches in Krieg und Frieden unter dem Befehle des Kaisers steht.', evidence: true },
        { text: 'Die Regimenter etc. führen fortlaufende Nummern durch das ganze Deutsche Heer.' },
        { text: 'Alle Deutschen Truppen sind verpflichtet, den Befehlen des Kaisers unbedingte Folge zu leisten.', evidence: true },
        { text: 'Die Verpflichtung ist in den Fahneneid aufzunehmen.', evidence: true },
      ],
      solution: 'Oberbefehl des Kaisers, unbedingter Gehorsam und dessen Aufnahme in den Fahneneid',
      explanation: 'Der Reichstag bewilligte Geld für das Heer, befehligte es aber nicht. Aus dieser Bindung erklärt sich, warum das Militär als „Staat im Staate“ beschrieben werden konnte.',
    }),
    'kommandogewalt',
  ],
  [
    'reserveoffizier',
    'Wer die höhere Schule besucht hatte, konnte verkürzt dienen und danach Reserveoffizier werden. Über die Aufnahme entschied das Offizierskorps mit.',
    multi(
      'Warum war das Patent als Reserveoffizier für viele bürgerliche Männer im Kaiserreich so begehrt? Wähle alle zutreffenden Erklärungen.',
      [
        'Es brachte gesellschaftliches Ansehen weit über die Kaserne hinaus.',
        'Es konnte der Laufbahn in Verwaltung und Justiz nützen.',
        'Es stellte den Bürger in die Nähe der vom Adel geprägten Führungsschicht.',
      ],
      [
        'Es befreite den Inhaber im Kriegsfall vom Dienst an der Front.',
        'Es verschaffte automatisch einen Sitz im Reichstag oder im Landtag.',
      ],
      'Das Patent wirkte wie ein Ausweis gesellschaftlicher Zugehörigkeit. Militärische Rangordnung prägte so auch zivile Karrieren und Umgangsformen.',
    ),
    'reserve',
  ],
  [
    'kriegervereine',
    'In Kriegervereinen trafen sich Veteranen und ehemalige Wehrpflichtige. Seit 1899 waren viele von ihnen im Kyffhäuser-Bund zusammengeschlossen.',
    mc(
      'Befund: Die Kriegervereine zählten 1913 knapp 2,9 Millionen Mitglieder, weit mehr als die freien Gewerkschaften. Was folgt daraus für die Militarismus-Debatte?',
      'Militärische Leitbilder wurden auch von unten getragen, nicht nur von oben verordnet.',
      [
        'Die große Mehrheit der Mitglieder wünschte damals nachweislich einen Angriffskrieg.',
        'Die Sozialdemokratie hatte unter Arbeitern und kleinen Leuten keinen Rückhalt mehr.',
        'Der Militarismus blieb im Kern eine Sache des Adels und der höheren Offiziere.',
      ],
      'Thomas Rohkrämer (1990) hat die Vereine als „Militarismus der kleinen Leute“ untersucht. Mitgliedschaft belegt Zustimmung zu Leitbildern und Geselligkeit, aber noch keine Kriegsabsicht.',
    ),
    'kriegerverein',
  ],
  [
    'traeger',
    'Nation und Militär begegneten den Menschen in Schule, Verein, Fest und Familie. Manche Träger waren staatlich, andere gingen auf private Initiative zurück.',
    classify(
      'Kaiserreich: Wurde das Leitbild staatlich verordnet oder von Vereinen und Bürgern getragen?',
      ['staatlich', 'gesellschaftlich'],
      [
        ['Lehrplan mit vaterländischer Geschichte an Gymnasien', 0],
        ['Allgemeine Wehrpflicht mit mehrjährigem Dienst', 0],
        ['Fahneneid der Rekruten auf den Monarchen', 0],
        ['Spendensammlung der Kriegervereine für ein Denkmal', 1],
        ['Sedanfeier, die ein Verein mit Umzug und Liedern gestaltet', 1],
        ['Turner- und Sängerfeste mit nationalen Reden', 1],
      ],
      'Beide Seiten griffen ineinander. Die Forschung erklärt die Wirkung gerade daraus, dass staatliche Vorgaben auf bereitwillige Träger in der Gesellschaft trafen.',
    ),
  ],
  [
    'sedan',
    'Der Sedantag erinnerte an einen Sieg über Frankreich im Jahr 1870. Er war kein gesetzlicher Feiertag, wurde aber vielerorts mit Schulfeiern und Umzügen begangen.',
    classify(
      'Sedanfeiern im Kaiserreich: Welche Merkmale verbanden die Teilnehmenden, welche hielten andere auf Abstand?',
      ['verbindend', 'ausgrenzend'],
      [
        ['Gemeinsame Umzüge von Schulen und Vereinen', 0],
        ['Lieder und Reden auf die Einheit des Vaterlandes', 0],
        ['Deutung des Sieges als Triumph des Protestantismus', 1],
        ['Darstellung der Sozialdemokraten als Vaterlandsfeinde', 1],
        ['Erinnerung der Veteranen an gemeinsam Erlebtes', 0],
      ],
      'Dasselbe Fest konnte Zusammenhalt stiften und Grenzen ziehen. Katholiken und Sozialdemokraten blieben ihm deshalb oft fern, ohne damit jede nationale Zugehörigkeit abzulehnen.',
    ),
  ],
  [
    'denkmal-kyffhaeuser',
    'Das Denkmal auf dem Kyffhäuser wurde von den Kriegervereinen angeregt und 1896 eingeweiht. Der Sage nach schläft in dem Berg ein mittelalterlicher Kaiser, bis das Reich neu ersteht.',
    source({
      mode: 'image',
      question: 'Kyffhäuser-Denkmal (1896), von Kriegervereinen angeregt: Welche Aussage tragen die markierten Teile?',
      source: original('Bruno Schmitz (Architekt)', 'Kyffhäuser-Denkmal, Foto 2021', 2021, 'PantheraLeo1359531 / Wikimedia Commons'),
      image: {
        src: '/history/ge-os6-kyffhaeuser.jpg',
        alt: 'Hoher Turm aus rotem Stein über drei Bögen; vor dem Turm ein Reiterstandbild, unten im mittleren Bogen eine sitzende Figur',
        attribution: 'PantheraLeo1359531, CC BY 4.0, Wikimedia Commons',
        width: 960,
        height: 578,
      },
      points: [
        { x: 50, y: 56, meaning: 'Wilhelm I. als Vollender der Reichseinigung' },
        { x: 50, y: 79, meaning: 'erwachender Barbarossa als Bild des alten Reiches' },
        { x: 70, y: 66, meaning: 'mächtiger Unterbau wie bei einer Festung' },
      ],
      distractors: ['Sitzungssaal des Reichstags'],
      solution: 'Reiter: Wilhelm I.; Sitzfigur: Barbarossa; Bögen: festungsartiger Unterbau',
      explanation: 'Das Denkmal stellt den Hohenzollernkaiser über den Stauferkaiser: Das neue Reich erscheint als Erfüllung des alten und als Ergebnis militärischer Stärke. Verfassung und Parlament kommen darin nicht vor.',
    }),
    'kyffhaeuser',
  ],
  [
    'suttner',
    'Bertha von Suttner veröffentlichte 1889 den Roman „Die Waffen nieder!“. 1892 entstand die Deutsche Friedensgesellschaft.',
    mc(
      'Friedensgesellschaften blieben im Kaiserreich klein, Kriegervereine waren Massenorganisationen. Welches Urteil ist damit am besten vereinbar?',
      'Kritik am militärischen Leitbild gab es, sie fand aber nur begrenzten Rückhalt.',
      [
        'Widerspruch gegen den Militarismus war im Kaiserreich gar nicht möglich.',
        'Die Friedensbewegung bestimmte die öffentliche Meinung im Reich weitgehend.',
        'Die Friedensgesellschaften hatten sich bis 1914 mit den Kriegervereinen zusammengeschlossen.',
      ],
      'Pazifisten, Sozialdemokraten und Satiriker kritisierten Militär und Hurrapatriotismus. Das zeigt Spielräume einer Öffentlichkeit, aber auch die Stärke des vorherrschenden Leitbilds.',
    ),
  ],
  [
    'vergleich-frankreich',
    'Der Historiker Jakob Vogel verglich 1997 in „Nationen im Gleichschritt“ die Militärfeiern im Deutschen Reich und in der französischen Republik. Untersucht hat er die Jahre von 1871 bis 1914.',
    classify(
      'These: „Das Deutsche Kaiserreich war stärker vom Militär geprägt als andere Staaten.“ Welche Untersuchungen können dieses „stärker als“ prüfen, welche nicht?',
      ['kann prüfen', 'reicht nicht'],
      [
        ['Militärfeiern in Frankreich und Deutschland vergleichen', 0],
        ['Anteil der Eingezogenen in mehreren Staaten vergleichen', 0],
        ['Kontrolle der Parlamente über das Heer vergleichen', 0],
        ['Möglichst viele Reden Wilhelms II. über das Heer sammeln', 1],
        ['Weitere deutsche Beispiele für Uniformbegeisterung sammeln', 1],
      ],
      'Ein „stärker als“ lässt sich nur durch Vergleich prüfen. Deutsche Belege allein zeigen, dass es das Phänomen gab, aber nicht, ob es eine Besonderheit war.',
    ),
    'vergleich',
  ],
  [
    'zabern',
    'In der elsässischen Garnisonsstadt Zabern beleidigte 1913 ein junger Leutnant die Einheimischen. Als Bürger protestierten, ließ der Regimentskommandeur ohne Rechtsgrundlage Menschen festsetzen.',
    mc(
      'Zabern 1913: Der Reichstag missbilligte mit großer Mehrheit die Haltung des Kanzlers, der Kanzler blieb im Amt. Was zeigt das?',
      'Die Kritik am Militär war breit, doch die Armee blieb der Kontrolle des Parlaments entzogen.',
      [
        'Der Reichstag konnte den Kanzler stürzen, nutzte sein Recht in diesem Fall aber nicht.',
        'Die Abgeordneten billigten in ihrer Mehrheit das Vorgehen der Offiziere in Zabern.',
        'Das Militär unterstand im Reich den Stadtverwaltungen und den ordentlichen Gerichten.',
      ],
      'Der Missbilligung folgte verfassungsrechtlich nichts, weil der Kanzler allein vom Kaiser abhing. Die Kommandogewalt des Monarchen lag außerhalb parlamentarischer Verantwortung.',
    ),
    'zabern',
  ],
  [
    'zeitstrahl',
    'Zwischen Reichsgründung und Erstem Weltkrieg prägten Denkmäler, Vereine und Vorfälle das Bild des Militärs. Manche feierten es, andere lösten Kritik aus.',
    timeline({
      mode: 'place',
      question: 'Lege die Stationen zu Nation und Militär im Kaiserreich auf den Zeitstrahl.',
      axis: { min: 1875, max: 1920, step: 1, tickStep: 10 },
      events: [
        { label: 'Suttners Roman gegen den Krieg', year: 1889, tolerance: 2 },
        { label: 'Einweihung des Kyffhäuser-Denkmals', year: 1896, tolerance: 2 },
        { label: 'Hauptmann von Köpenick', year: 1906, tolerance: 2 },
        { label: 'Zabern-Affäre', year: 1913, tolerance: 2 },
      ],
      solution: '1889, 1896, 1906, 1913',
      explanation: 'Feier und Kritik des Militärischen liefen nebeneinander her. Erst diese Gleichzeitigkeit macht den Streit um den „Untertanenstaat“ verständlich.',
    }),
  ],
  [
    'begriffe',
    'In der Forschung werden verschiedene Formen des Militarismus und des Nationalismus unterschieden. Die Begriffe setzen an unterschiedlichen Trägern an.',
    match(
      'Militär und Nation im Deutschen Kaiserreich (1871–1918): Ordne jedem Begriff seine Bedeutung zu.',
      [
        ['Sozialmilitarismus', 'militärische Werte prägen Alltag und Umgang der Gesellschaft'],
        ['Kommandogewalt', 'Vorrecht des Monarchen, über das Heer ohne Parlament zu verfügen'],
        ['Reichsnationalismus', 'Bindung an den geschaffenen Staat und seine Ordnung'],
        ['Radikalnationalismus', 'Forderung nach Expansion und Ausschluss, auch gegen die Regierung'],
      ],
      'Verzicht auf Gewalt als Mittel der Außenpolitik',
      'Um 1900 traten neben die regierungstreue Nationalbegeisterung Verbände wie der Alldeutsche Verband, denen die Politik des Reiches nicht weit genug ging.',
    ),
  ],
  [
    'frevert',
    'Ute Frevert hat 2001 untersucht, wie der Wehrdienst Männerbilder und Staatsbürgerschaft prägte. Ihr Buch trägt den Titel „Die kasernierte Nation“.',
    classify(
      'Prüfe die These, der Wehrdienst habe die Gesellschaft militarisiert: Welche Befunde stützen sie, welche schränken sie ein?',
      ['stützt', 'schränkt ein'],
      [
        ['Gediente Männer galten vielfach als erst richtig erwachsen', 0],
        ['Ehemalige Soldaten pflegten ihre Dienstzeit in Vereinen', 0],
        ['Viele Stellen im Staatsdienst gingen an frühere Unteroffiziere', 0],
        ['Ein erheblicher Teil eines Jahrgangs leistete gar keinen Dienst', 1],
        ['Rekruten klagten über Schikanen, die Presse griff Fälle auf', 1],
        ['Sozialdemokraten forderten ein Milizheer statt des stehenden Heeres', 1],
      ],
      'Prägung, Zustimmung und Ablehnung standen nebeneinander. Ein abgewogenes Urteil benennt, für welche Gruppen und Lebensbereiche die These gilt.',
    ),
  ],
])

// ---------------------------------------------------------------------------
// A1.10  Novemberrevolution 1918/19
// ---------------------------------------------------------------------------
const ZAESUR = topic('novemberrevolution', 'Novemberrevolution', [
  [
    'zeitstrahl',
    'Die Revolution begann mit einer Meuterei in der Flotte und führte innerhalb weniger Monate zu einer gewählten verfassunggebenden Versammlung. Die wichtigen Entscheidungen fielen in kurzem Abstand.',
    timeline({
      mode: 'place',
      question: 'Lege die Etappen der Revolution von 1918/19 auf den Zeitstrahl.',
      axis: { unit: 'date', min: '1918-10-01', max: '1919-03-01', step: 'day' },
      events: [
        { label: 'Matrosen meutern, Kiel erhebt sich', date: '1918-11-03', tolerance: 2 },
        { label: 'Kongress der Arbeiter-/Soldatenräte', date: '1918-12-16', tolerance: 7 },
        { label: 'Wahl zur Nationalversammlung', date: '1919-01-19', tolerance: 7 },
        { label: 'Versammlung tritt in Weimar zusammen', date: '1919-02-06', tolerance: 6 },
      ],
      solution: 'Anfang November 1918, 16. Dezember 1918, 19. Januar 1919, 6. Februar 1919',
      explanation: 'Zwischen Meuterei und Wahl lagen nur elf Wochen. In dieser Zeit fiel die Entscheidung über die Staatsform, bevor Verwaltung, Militär und Wirtschaft umgebaut waren.',
    }),
  ],
  [
    'foto-ausrufung',
    'Am 9. November 1918 gab Reichskanzler Max von Baden die Abdankung des Kaisers bekannt und übergab die Geschäfte an Friedrich Ebert. Am selben Tag wurde in Berlin die Republik verkündet.',
    source({
      mode: 'image',
      question: 'Foto vom 9. November 1918 am Reichstagsgebäude in Berlin (Philipp Scheidemann ruft die Republik aus): Was zeigen die markierten Stellen?',
      source: original('Erich Greiser (Foto)', 'Ausrufung der Republik, erstmals gedruckt am 24. November 1918', 1918, 'Wikimedia Commons, gemeinfrei'),
      image: {
        src: '/history/ge-os6-scheidemann-1918.jpg',
        alt: 'Schwarzweißfoto: An der Fassade eines großen Gebäudes steht ein Mann mit ausgestrecktem Arm auf einem Balkon, unten eine Menschenmenge',
        attribution: 'Erich Greiser, gemeinfrei',
        width: 500,
        height: 629,
      },
      points: [
        { x: 68, y: 48, meaning: 'Redner, der ohne Beschluss eines Gremiums spricht' },
        { x: 40, y: 86, meaning: 'Menge, die den Worten zustimmend antwortet' },
        { x: 34, y: 27, meaning: 'Sitz des bisherigen Reichstags' },
      ],
      distractors: ['Schloss des Kaisers', 'bewaffnete Rätetruppen'],
      solution: 'Balkon: Redner; unten: zustimmende Menge; Fassade: Reichstag',
      explanation: 'Scheidemann handelte spontan, um einer Ausrufung durch die radikale Linke zuvorzukommen. Das Foto zeigt Zustimmung vor dem Reichstag, aber nicht, wie das übrige Land dachte.',
    }),
    'ausrufung',
  ],
  [
    'ebert-truppen',
    'Am 10. Dezember 1918 begrüßte Friedrich Ebert in Berlin heimkehrende Truppen. Wenig später verbreitete sich die Behauptung, das Heer sei nicht militärisch geschlagen, sondern von der Heimat im Stich gelassen worden.',
    source({
      mode: 'evidence',
      question: 'Ebert an die heimkehrenden Truppen (10. Dezember 1918): Welche Stellen konnten Anhänger der „Dolchstoßlegende“ für sich nutzen?',
      source: original('Friedrich Ebert', 'Ansprache an die heimkehrenden Truppen', 1918, 'Politische Reden III, hrsg. von P. Wende, 1994, S. 94–96; German History in Documents and Images'),
      statement: 'Das Heer erscheint als unbesiegt.',
      segments: [
        { text: 'Kein Feind hat Euch überwunden.', evidence: true },
        { text: 'Erst als die Übermacht der Gegner an Menschen und Material immer drückender wurde, haben wir den Kampf aufgegeben.' },
        { text: 'Und gerade Eurem Heldenmute gegenüber war es Pflicht, nicht noch zwecklose Opfer von Euch zu fordern.' },
        { text: 'Erhobenen Hauptes dürft Ihr zurückkehren.' },
      ],
      solution: 'der Satz „Kein Feind hat Euch überwunden.“',
      explanation: 'Ebert wollte die Soldaten würdigen und für die Republik gewinnen. Im nächsten Satz nennt er selbst die Übermacht der Gegner; aus dem Zusammenhang gelöst, stützt der erste Satz dennoch die falsche Legende.',
    }),
    'dolchstoss',
  ],
  [
    'spartakus-quelle',
    'Rosa Luxemburg verfasste im Dezember 1918 die Programmschrift „Was will der Spartakusbund?“. Sie erschien in der Zeitung „Die Rote Fahne“.',
    source({
      mode: 'evidence',
      question: 'Leitfrage: Welche Stellen im Programm des Spartakusbunds lehnen eine Machtübernahme durch eine entschlossene Minderheit ab?',
      source: original('Rosa Luxemburg', 'Was will der Spartakusbund?', 1918, 'Die Rote Fahne, 14. Dezember 1918'),
      statement: 'Die Macht soll nicht gegen den Willen der Arbeitermehrheit ergriffen werden.',
      segments: [
        { text: 'Von der obersten Spitze des Staates bis zur kleinsten Gemeinde muß deshalb die proletarische Masse die überkommenen Organe der bürgerlichen Klassenherrschaft: […] durch eigene Klassenorgane: die Arbeiter- und Soldatenräte, ersetzen […].' },
        { text: 'Die proletarische Revolution bedarf für ihre Ziele keines Terrors, sie haßt und verabscheut den Menschenmord.' },
        { text: 'Der Spartakusbund ist keine Partei, die über die Arbeitermasse oder durch die Arbeitermasse zur Herrschaft gelangen will.', evidence: true },
        { text: 'Der Spartakusbund wird nie anders die Regierungsgewalt übernehmen als durch den klaren, unzweideutigen Willen der großen Mehrheit der proletarischen Masse in Deutschland […].', evidence: true },
      ],
      solution: 'Sätze 3 und 4',
      explanation: 'Das Programm will parlamentarische Organe ersetzen, lehnt aber einen Putsch gegen die Arbeitermehrheit ab. Gemeint ist die Mehrheit des Proletariats, nicht aller Wahlberechtigten.',
    }),
    'spartakus',
  ],
  [
    'zwei-begriffe',
    'Ebert rief am 9. November zur Ruhe auf, der Spartakusbund im Dezember zum Umbau des Staates. Beide Texte sprechen von der Zukunft der Republik, setzen aber verschiedene Ziele.',
    source({
      mode: 'evidence',
      question: 'Ebert (9. November 1918) und Luxemburg (Dezember 1918): Welche Stellen zeigen, worauf jeder zuerst zielt – Ordnung oder Umsturz der alten Organe?',
      source: original('Friedrich Ebert', 'An die deutschen Bürger', 1918, 'Aufruf vom 9. November 1918'),
      statement: 'Ebert setzt auf Versorgung und Ordnung, Luxemburg auf neue Machtorgane.',
      segments: [
        { text: 'Die neue Regierung wird eine Volksregierung sein.' },
        { text: 'Die politische Umwälzung darf die Ernährung der Bevölkerung nicht stören.' },
        { text: 'Verlaßt die Straßen! Sorgt für Ruhe und Ordnung!', evidence: true },
      ],
      second: {
        source: original('Rosa Luxemburg', 'Was will der Spartakusbund?', 1918, 'Die Rote Fahne, 14. Dezember 1918'),
        segments: [
          { text: 'Beseitigung aller Parlamente und Gemeinderäte und Übernahme ihrer Funktionen durch A.- und S.-Räte […].', evidence: true },
          { text: 'Die proletarische Revolution bedarf für ihre Ziele keines Terrors.' },
        ],
      },
      solution: 'Eberts Aufruf zu Ruhe und Ordnung, Luxemburgs Forderung nach Beseitigung der Parlamente',
      explanation: 'Ebert spricht als Regierungschef, der Hunger und Chaos abwenden will. Luxemburg schreibt für eine Minderheit, die die Revolution weiterführen will. Die Quellen zeigen Ziele, nicht, was die Mehrheit wollte.',
    }),
    'ziele',
  ],
  [
    'rat-schema',
    'Nach dem Programm des Spartakusbunds sollten Räte alle bisherigen Parlamente ersetzen. Die Delegierten sollten jederzeit abberufen werden können.',
    scheme({
      mode: 'arrows',
      scheme: {
        title: 'Rätemodell des Spartakusbunds',
        year: '1918',
        boxes: [
          { id: 'volk', label: 'Arbeiter und|Soldaten', row: 3, col: 1, group: true },
          { id: 'raete', label: 'Örtliche|Räte', row: 2, col: 1 },
          { id: 'zentral', label: 'Zentralrat', row: 1, col: 1 },
          { id: 'vollzug', label: 'Vollzugsrat', row: 0, col: 1 },
          { id: 'beauftragte', label: 'Volks-|beauftragte', row: 0, col: 2 },
        ],
        relations: [
          { from: 'volk', to: 'raete', kind: 'waehlt' },
          { from: 'raete', to: 'zentral', kind: 'entsendet', missing: true },
          { from: 'zentral', to: 'vollzug', kind: 'waehlt', missing: true },
          { from: 'vollzug', to: 'beauftragte', kind: 'ernennt', missing: true },
        ],
      },
      kinds: ['waehlt', 'entsendet', 'ernennt', 'loest'],
      question: 'Rätemodell des Spartakusbunds (1918): Unten wählen Arbeiter und Soldaten die örtlichen Räte. Wie geht die Kette bis zu den Volksbeauftragten weiter?',
      solution: 'Arbeiter wählen Räte; Räte entsenden Delegierte in den Zentralrat; dieser wählt den Vollzugsrat; der ernennt die Volksbeauftragten',
      explanation: 'Gesetzgebung und Vollzug liegen in einer Kette von Räten. Gewaltenteilung und Wahlrecht für alle Bürger kommen nicht vor, Bürgerliche und Unternehmer sind nicht vertreten.',
    }),
    'raetemodell',
  ],
  [
    'hamburger-punkte',
    'Der Rätekongress in Berlin beschloss am 18. Dezember 1918 sieben Forderungen zum Militär, die „Hamburger Punkte“. Die Heeresleitung setzte durch, dass sie nicht für das Feldheer galten.',
    source({
      mode: 'evidence',
      question: 'Hamburger Punkte (1918): Welche Stellen greifen die Befehlsgewalt des Offizierskorps an, die Ebert am 10. November gegenüber General Groener gestützt hatte?',
      source: original('Erster Reichsrätekongress', 'Hamburger Punkte', 1918, 'nach R. Müller, Eine Geschichte der Novemberrevolution, S. 434 f.'),
      statement: 'Über das Heer sollen Regierung und Räte bestimmen, nicht die Offiziere.',
      segments: [
        { text: 'Die Kommandogewalt über Heer und Marine üben die Volksbeauftragten unter Kontrolle des Vollzugsrates […] aus.', evidence: true },
        { text: 'Die Soldaten wählen ihre Führer selbst.', evidence: true },
        { text: 'Für die Zuverlässigkeit der Truppenteile und für die Aufrechterhaltung der Disziplin sind die Soldatenräte verantwortlich.', evidence: true },
        { text: 'Die Abschaffung des stehenden Heeres und die Errichtung der Volkswehr sind zu beschleunigen.' },
      ],
      solution: 'Kommandogewalt unter Rätekontrolle, Wahl der Führer, Disziplin bei den Soldatenräten',
      explanation: 'Der Kongress, mehrheitlich sozialdemokratisch, wollte das Heer umbauen, obwohl er ein Rätesystem als Staatsform ablehnte. Umgesetzt wurde davon wenig.',
    }),
    'hamburger',
  ],
  [
    'kongress-entscheid',
    'Vom 16. bis 21. Dezember 1918 tagten rund 500 Delegierte der Arbeiter- und Soldatenräte in Berlin. Zwei Drittel von ihnen gehörten der SPD an.',
    mc(
      'Der Rätekongress im Dezember 1918 lehnte ein Rätesystem als Staatsgrundlage deutlich ab und setzte Wahlen zur Nationalversammlung an. Was folgt daraus für das Urteil über die Räte?',
      'Die Mehrheit der Räte verstand sich als Übergangsorgan zu einer parlamentarischen Demokratie.',
      [
        'Die Räte wollten mehrheitlich eine Diktatur nach dem Vorbild der russischen Bolschewiki.',
        'Die Räte hatten in den Städten und Kasernen kaum politischen Einfluss.',
        'Die Nationalversammlung wurde gegen den erklärten Willen des Kongresses gewählt.',
      ],
      'Eine Rätediktatur strebte nur eine kleine, dem Spartakusbund nahestehende Minderheit an. Damit ist die Gleichsetzung „Räte = Bolschewismus“ für die Mehrheit nicht haltbar.',
    ),
    'kongress',
  ],
  [
    'ebert-groener',
    'Am 10. November 1918 telefonierte Ebert mit General Groener von der Obersten Heeresleitung. Die Regierung fürchtete Unruhen und musste Millionen Soldaten zurückführen.',
    multi(
      'Was vereinbarten Ebert und Groener am 10. November 1918? Wähle alle zutreffenden Punkte.',
      [
        'Die Heeresleitung unterstützt die neue Regierung gegen linksradikale Umsturzversuche.',
        'Die Befehlsgewalt über die Truppen bleibt beim Offizierskorps.',
      ],
      [
        'Das Heer wird sofort aufgelöst und durch Räteverbände ersetzt.',
        'Die Offiziere werden künftig von den Soldatenräten gewählt.',
        'Der Kaiser kehrt nach den Wahlen auf den Thron zurück.',
      ],
      'Die Absprache sicherte kurzfristig Ordnung. Ihr Preis war, dass die alte Militärführung weitgehend erhalten blieb, was die Republik später belastete.',
    ),
    'eliten',
  ],
  [
    'kontinuitaet',
    'Kritiker sahen 1918/19 eine unvollendete Revolution. Sie verweisen darauf, wer in Ämtern, Gerichten, Betrieben und Kasernen blieb.',
    classify(
      'Novemberrevolution: Welche Befunde sprechen für einen Bruch, welche für Kontinuität?',
      ['Bruch', 'Kontinuität'],
      [
        ['Die Monarchie endet in Reich und Ländern', 0],
        ['Frauen erhalten das Wahlrecht', 0],
        ['Das Dreiklassenwahlrecht in Preußen fällt weg', 0],
        ['Richter und hohe Beamte bleiben meist im Amt', 1],
        ['Großgrundbesitz und Großindustrie bleiben unangetastet', 1],
        ['Das Offizierskorps behält die Befehlsgewalt', 1],
      ],
      'Politisch brach die Revolution tief, in Verwaltung, Justiz, Militär und Wirtschaft wenig. Ein Urteil muss sagen, welchen Bereich es meint.',
    ),
    'eliten',
  ],
  [
    'wahlergebnis',
    'Am 19. Januar 1919 durften erstmals auch Frauen wählen, das Wahlalter war auf 20 Jahre gesenkt. Die neu gegründete KPD nahm nicht teil.',
    bar({
      question: 'Sitze in der Nationalversammlung 1919 (von 423): SPD 165, Zentrum 91, DDP 75, DNVP 44, USPD 22. Runde auf volle Zehner und baue das Säulendiagramm.',
      categories: ['SPD', 'Zentrum', 'DDP', 'DNVP', 'USPD'],
      data: [170, 90, 80, 40, 20],
      yMax: 200,
      step: 10,
      yLabel: 'Sitze',
      solution: 'SPD rund 170, Zentrum 90, DDP 80, DNVP 40, USPD 20',
      explanation: 'SPD, Zentrum und DDP hatten zusammen eine große Mehrheit, die SPD allein keine. Für eine sozialistische Umgestaltung gab es in der Versammlung keine Mehrheit.',
    }),
    'wahl1919',
  ],
  [
    'ursachenkette',
    'Aus der militärischen Niederlage wurde innerhalb weniger Wochen ein Wechsel der Staatsform. Einzelne Entscheidungen beschleunigten den Ablauf.',
    cause(
      'Verbinde jede Entscheidung oder Lage von 1918/19 mit ihrer Folge.',
      [
        ['Die Seekriegsleitung plant ein letztes Gefecht', 'Matrosen verweigern den Befehl, der Aufstand breitet sich aus'],
        ['Die USPD verlässt Ende Dezember den Rat der Volksbeauftragten', 'Die SPD regiert bis zur Wahl ohne ihren linken Partner'],
        ['Die Regierung setzt gegen Aufstände auf Freikorps', 'Die Gräben in der Arbeiterbewegung vertiefen sich'],
        ['Unternehmer und Gewerkschaften schließen ein Abkommen', 'Gewerkschaften werden als Vertragspartner anerkannt'],
      ],
      'Die Spaltung der Arbeiterbewegung war keine zwangsläufige Folge des Kriegsendes. Sie entstand auch aus Entscheidungen der Wintermonate.',
    ),
  ],
  [
    'loewenthal',
    'Die Forschung zu den Räten seit den 1960er Jahren kritisierte oft, die SPD-Führung habe zu wenig verändert. Der Politikwissenschaftler Richard Löwenthal wies auf Bedingungen moderner Industriegesellschaften hin.',
    mc(
      'Welches Argument spricht nach Löwenthal dafür, dass 1918/19 ein vollständiger Austausch der Eliten kaum möglich war?',
      'Eine arbeitsteilige Gesellschaft ist für Versorgung und Sicherheit auf funktionierende Apparate angewiesen.',
      [
        'Die alten Eliten hatten die Republik von Anfang an überzeugt unterstützt.',
        'In einer Agrargesellschaft lassen sich Eliten grundsätzlich schwerer ersetzen als in einer Industriegesellschaft.',
        'Die Räte hatten schon vor dem Kriegsende alle Ämter mit eigenen Leuten besetzt.',
      ],
      'Bricht der Staats- und Wirtschaftsapparat zusammen, können sich die Menschen nicht selbst versorgen. Das macht die Vorsicht der Regierung verständlich, entscheidet aber nicht, ob mehr Wandel dennoch möglich war.',
    ),
    'loewenthal',
  ],
  [
    'urteil-massstab',
    'Ein Urteil über die Entscheidung für frühe Wahlen hängt davon ab, was man von der Übergangsregierung erwartet. Legitimation, Sicherheit und tiefgreifender Umbau konnten dabei in Spannung zueinander stehen.',
    match(
      'Novemberrevolution: Ordne jedem Maßstab das passende Urteil über die frühe Wahl zur Nationalversammlung zu.',
      [
        ['Demokratische Legitimation', 'Ein gewähltes Gremium sollte die Ordnung möglichst rasch bestimmen.'],
        ['Sicherung der Republik', 'Ohne Umbau von Heer und Justiz blieben Gegner in Schlüsselämtern.'],
        ['Versorgung und Frieden', 'Ein geordneter Übergang half, Hunger und Chaos zu begrenzen.'],
        ['Sozialistischer Umbau', 'Mit der Wahl schwand die Chance auf Sozialisierung.'],
      ],
      'Ein Rätesystem wurde durch die Wahl auf Dauer gefestigt.',
      'Dieselbe Entscheidung wird je nach Maßstab verschieden bewertet. Ein überzeugendes Urteil legt den Maßstab offen und prüft, was die Zeitgenossen wissen konnten.',
    ),
    'urteil-wahl',
  ],
  [
    'kongress-reichweite',
    'Am ersten Reichsrätekongress im Dezember 1918 nahmen rund 500 Delegierte teil, etwa zwei Drittel von ihnen gehörten der SPD an. Die Versammlung fasste Beschlüsse zur Staatsform und zum Militär.',
    classify(
      'Rätekongress 1918: Er setzte Wahlen zur Nationalversammlung an und beschloss zugleich die Hamburger Punkte gegen die Befehlsgewalt der Offiziere. Was folgt daraus, was nicht?',
      ['folgt', 'folgt nicht'],
      [
        ['Wahlen und Umbau des Militärs schlossen sich für die Mehrheit nicht aus', 0],
        ['Die Mehrheit wollte kein reines Rätesystem als Staatsform', 0],
        ['Die Delegierten waren mit dem Zustand des Heeres nicht zufrieden', 0],
        ['Die Beschlüsse zum Militär wurden überall durchgesetzt', 1],
        ['Die gesamte Bevölkerung dachte wie die Delegierten', 1],
      ],
      'Beschlüsse zeigen den Willen der Versammlung, nicht ihre Durchsetzung und nicht die Haltung aller Deutschen.',
    ),
    'kongress-reichweite',
  ],
])

// ---------------------------------------------------------------------------
// A1.11  Die Weimarer Reichsverfassung
// ---------------------------------------------------------------------------
const URTEIL = topic('weimarer-verfassung', 'Weimarer Verfassung', [
  [
    'volksentscheid-quelle',
    'Die Weimarer Verfassung kannte neben dem Reichstag auch die Abstimmung des Volkes über Gesetze. Sie regelte, wer eine solche Abstimmung auslösen konnte.',
    source({
      mode: 'evidence',
      question: 'Weimarer Verfassung, Art. 73 und 74: Welche Stellen erlauben dem Reichspräsidenten, die Wähler anstelle des Parlaments entscheiden zu lassen?',
      source: original('Weimarer Nationalversammlung', 'Verfassung des Deutschen Reichs, Art. 73 und 74', 1919, 'Reichs-Gesetzblatt 1919, S. 1383'),
      statement: 'Der Präsident kann das Volk in die Gesetzgebung einschalten.',
      segments: [
        { text: 'Ein vom Reichstag beschlossenes Gesetz ist vor seiner Verkündung zum Volksentscheid zu bringen, wenn der Reichspräsident binnen eines Monats es bestimmt.', evidence: true },
        { text: 'Gegen die vom Reichstag beschlossenen Gesetze steht dem Reichsrat der Einspruch zu.' },
        { text: 'Kommt hierbei keine Übereinstimmung zwischen Reichstag und Reichsrat zustande, so kann der Reichspräsident binnen drei Monaten über den Gegenstand der Meinungsverschiedenheit einen Volksentscheid anordnen.', evidence: true },
        { text: 'Ein Volksentscheid ist ferner herbeizuführen, wenn ein Zehntel der Stimmberechtigten das Begehren nach Vorlegung eines Gesetzentwurfs stellt.' },
      ],
      solution: 'die Anordnung nach einem Reichstagsbeschluss und die Anordnung bei Streit mit dem Reichsrat',
      explanation: 'Der direkt gewählte Präsident erhielt auch in der Gesetzgebung ein Mittel gegenüber dem Reichstag. Die übrigen Sätze geben Rechte an den Reichsrat und an die Stimmberechtigten selbst.',
    }),
    'volksentscheid-praesident',
  ],
  [
    'ersatzkaiser',
    'Zeitgenossen und Historiker haben den Reichspräsidenten als „Ersatzkaiser“ bezeichnet. Ob das Bild trifft, lässt sich an den Regeln der Verfassung prüfen.',
    classify(
      'Der Reichspräsident als „Ersatzkaiser“? Welche Regeln der Weimarer Verfassung stützen das Bild, welche schränken es ein?',
      ['stützt', 'schränkt ein'],
      [
        ['Er führt den Oberbefehl über die Wehrmacht', 0],
        ['Er ernennt und entlässt den Kanzler', 0],
        ['Er kann in Krisen Grundrechte vorübergehend aussetzen', 0],
        ['Er wird vom Volk für sieben Jahre gewählt', 1],
        ['Seine Anordnungen brauchen die Gegenzeichnung eines Ministers', 1],
        ['Der Reichstag kann die Aufhebung seiner Notmaßnahmen verlangen', 1],
      ],
      'Macht über Heer, Regierung und Ausnahmezustand erinnert an den Monarchen. Wahl auf Zeit, Gegenzeichnung und Parlamentsrechte unterscheiden das Amt grundlegend von ihm.',
    ),
    'ersatzkaiser',
  ],
  [
    'art25-48',
    'Im Juli 1930 verlangte der Reichstag, Notverordnungen der Regierung Brüning aufzuheben. Die Antwort des Reichspräsidenten folgte am selben Tag.',
    source({
      mode: 'evidence',
      question: 'Weimarer Verfassung und ihre Anwendung: Welche Stellen zeigen, wie 1930 die Kontrolle durch den Reichstag ausgehebelt wurde?',
      source: original('Weimarer Nationalversammlung', 'Verfassung, Art. 25 und 48', 1919, 'Reichs-Gesetzblatt 1919, S. 1383'),
      statement: 'Auflösung und Notverordnung ließen sich nacheinander gegen den Reichstag einsetzen.',
      segments: [
        { text: 'Die Maßnahmen sind auf Verlangen des Reichstags außer Kraft zu setzen.' },
        { text: 'Der Reichspräsident kann den Reichstag auflösen, jedoch nur einmal aus dem gleichen Anlaß.', evidence: true },
        { text: 'Die Neuwahl findet spätestens am sechzigsten Tage nach der Auflösung statt.' },
      ],
      second: {
        source: original('Reichspräsident Paul von Hindenburg', 'Verordnung über die Auflösung des Reichstags, 18. Juli 1930', 1930, 'Reichsgesetzblatt 1930 I, S. 299'),
        segments: [
          { text: 'Nachdem der Reichstag heute beschlossen hat, zu verlangen, daß meine auf Grund des Artikel 48 der Reichsverfassung erlassenen Verordnungen vom 16. Juli außer Kraft gesetzt werden,' },
          { text: 'löse ich auf Grund des Artikel 25 der Reichsverfassung den Reichstag auf.', evidence: true },
        ],
      },
      solution: 'das Auflösungsrecht und seine Anwendung 1930',
      explanation: 'Der Präsident löste den Reichstag gerade wegen der ausgeübten Kontrolle auf. Bis zur Neuwahl fehlte ein Parlament, das die Verordnungen hätte aufheben können.',
    }),
    'aufloesung-1930',
  ],
  [
    'demokratisch-obrigkeit',
    'Die Verfassung von 1919 verband Neues mit Älterem. Manche Regelungen stärkten die Mitwirkung des Volkes, andere wahrten starke Autoritäten.',
    classify(
      'Weimarer Verfassung: Welche Bestimmungen stärken die Volksherrschaft, welche eine starke Obrigkeit außerhalb des Parlaments?',
      ['Volksherrschaft', 'starke Obrigkeit'],
      [
        ['Männer und Frauen wählen ab 20 Jahren den Reichstag', 0],
        ['Volksbegehren und Volksentscheid sind möglich', 0],
        ['Die Länder müssen freistaatlich verfasst sein', 0],
        ['Der Präsident darf Grundrechte vorübergehend aussetzen', 1],
        ['Beamtenrechte aus der Zeit davor bleiben geschützt', 1],
        ['Der Präsident hat den Oberbefehl über die Wehrmacht', 1],
      ],
      'Die Verfassung war demokratisch in ihrem Kern und bewahrte zugleich Elemente, die an den Obrigkeitsstaat anknüpften, etwa Beamtentum und starkes Staatsoberhaupt.',
    ),
  ],
  [
    'art118',
    'Der zweite Hauptteil der Weimarer Verfassung begann mit den Rechten der Einzelnen. Manche Freiheiten wurden mit Grenzen zugesagt.',
    source({
      mode: 'evidence',
      question: 'Weimarer Verfassung, Art. 118: Welche Stellen erlauben dem Gesetzgeber, die freie Äußerung zu begrenzen?',
      source: original('Weimarer Nationalversammlung', 'Verfassung des Deutschen Reichs, Art. 118', 1919, 'Reichs-Gesetzblatt 1919, S. 1383'),
      statement: 'Die Meinungsfreiheit steht unter gesetzlichen Vorbehalten.',
      segments: [
        { text: 'Jeder Deutsche hat das Recht, innerhalb der Schranken der allgemeinen Gesetze seine Meinung durch Wort, Schrift, Druck, Bild oder in sonstiger Weise frei zu äußern.', evidence: true },
        { text: 'An diesem Rechte darf ihn kein Arbeits- oder Anstellungsverhältnis hindern, und niemand darf ihn benachteiligen, wenn er von diesem Rechte Gebrauch macht.' },
        { text: 'Eine Zensur findet nicht statt, doch können für Lichtspiele durch Gesetz abweichende Bestimmungen getroffen werden.', evidence: true },
        { text: 'Auch sind zur Bekämpfung der Schund- und Schmutzliteratur sowie zum Schutze der Jugend bei öffentlichen Schaustellungen und Darbietungen gesetzliche Maßnahmen zulässig.', evidence: true },
      ],
      solution: 'die Schranken der allgemeinen Gesetze und die Vorbehalte für Film, Schundliteratur und Jugendschutz',
      explanation: 'Die Freiheit gilt nicht schrankenlos. Der zweite Satz erweitert sie sogar: Er schützt auch gegenüber dem Arbeitgeber.',
    }),
    'meinungsfreiheit',
  ],
  [
    'art76',
    'Artikel 76 regelte, wie die Verfassung geändert werden konnte. Er nannte Mehrheiten, aber keine unveränderlichen Kerne.',
    mc(
      'Art. 76 der Weimarer Verfassung verlangte für Verfassungsänderungen Zweidrittelmehrheiten, schützte aber keinen Inhalt. Welche Folge ergab sich daraus?',
      'Auch die demokratische Ordnung selbst ließ sich rechtlich durch Mehrheiten aushöhlen.',
      [
        'Die Verfassung ließ sich praktisch nicht ändern, weil die Hürden zu hoch waren.',
        'Jede Änderung durch den Reichstag brauchte zusätzlich die Unterschrift aller Länderparlamente.',
        'Die Grundrechte waren als einzige Artikel jeder Änderung entzogen.',
      ],
      'Das Grundgesetz von 1949 zog daraus die Lehre und entzog in Art. 79 bestimmte Grundsätze jeder Änderung. 1933 diente eine Zweidrittelmehrheit dem Ermächtigungsgesetz.',
    ),
    'art76',
  ],
  [
    'weimar-bonn',
    'Die Verfasser des Grundgesetzes 1948/49 kannten das Scheitern der ersten Republik. An mehreren Stellen wählten sie bewusst andere Lösungen.',
    classify(
      'Ordne die Regelungen der Weimarer Verfassung oder dem Grundgesetz zu.',
      ['Weimar', 'Grundgesetz'],
      [
        ['Das Volk wählt das Staatsoberhaupt direkt', 0],
        ['Der Kanzler kann ohne vorherige Wahl durch das Parlament ernannt werden', 0],
        ['Das Parlament kann einen Kanzler nur durch Wahl eines Nachfolgers stürzen', 1],
        ['Bestimmte Grundsätze dürfen nicht geändert werden', 1],
        ['Notverordnungen des Staatsoberhaupts können Grundrechte aussetzen', 0],
        ['Grundrechte binden Gesetzgebung als unmittelbar geltendes Recht', 1],
      ],
      'Die Unterschiede zeigen, welche Schwächen die Verfasser 1949 sahen. Ob Weimar allein an diesen Regeln scheiterte, ist damit nicht entschieden.',
    ),
    'vergleich-gg',
  ],
  [
    'verhaeltniswahl',
    'Die Abgeordneten wurden nach Verhältniswahl gewählt, ohne Sperrklausel. Schon wenige zehntausend Stimmen genügten für ein Mandat.',
    mc(
      'Welches Urteil über die reine Verhältniswahl der Weimarer Republik ist am besten abgewogen?',
      'Sie bildete die Gesellschaft genau ab, erschwerte aber stabile Mehrheiten.',
      [
        'Sie allein verursachte das Scheitern der Republik, unabhängig vom Verhalten der Parteien.',
        'Sie benachteiligte kleine Parteien, die deshalb kaum in den Reichstag gelangten.',
        'Sie führte dazu, dass der Präsident nicht mehr direkt gewählt werden konnte.',
      ],
      'Viele Parteien und Koalitionen gehören zum Befund. Ob ein anderes Wahlrecht die Krise verhindert hätte, lässt sich nicht beweisen, zumal auch die großen Parteien Kompromisse oft scheuten.',
    ),
    'wahlrecht',
  ],
  [
    'art54',
    'Die Verfassung band die Regierung an das Vertrauen des Reichstags. Sie verlangte dafür keine förmliche Wahl des Kanzlers.',
    mc(
      'Art. 54 der Weimarer Verfassung verlangte den Rücktritt, wenn der Reichstag das Vertrauen entzieht. Warum konnten so Regierungen gestürzt werden, ohne dass eine neue bereitstand?',
      'Gegner von rechts und links konnten gemeinsam stürzen, ohne sich auf einen Nachfolger zu einigen.',
      [
        'Ein Misstrauensbeschluss brauchte die Zustimmung des Präsidenten und des Reichsrats.',
        'Die Regierung durfte nach einem Sturz nur durch Volksentscheid neu gebildet werden.',
        'Nur die Regierungsparteien selbst hatten das Recht, Misstrauen zu beantragen.',
      ],
      'Eine „destruktive“ Mehrheit kann stürzen, ohne regieren zu wollen. Das Grundgesetz verlangt deshalb das konstruktive Misstrauensvotum.',
    ),
    'art54',
  ],
  [
    'begriffe',
    'Die Verfassung von 1919 regelte das Zusammenspiel mehrerer Organe und Verfahren. Fachbegriffe bezeichnen, was jedes davon leistet.',
    match(
      'Weimarer Verfassung: Ordne Begriff und Bedeutung zu.',
      [
        ['Reichsrat', 'Vertretung der Länder mit Einspruch gegen Gesetze'],
        ['Volksentscheid', 'Abstimmung der Wähler über ein Gesetz'],
        ['Reichsexekution', 'Zwang gegen ein Land, das Pflichten nicht erfüllt'],
        ['Gegenzeichnung', 'Minister übernimmt Verantwortung für Akte des Präsidenten'],
      ],
      'Wahl des Kanzlers durch den Reichstag',
      'Föderale, direktdemokratische und präsidiale Elemente standen nebeneinander. Das machte die Verfassung beweglich, aber auch anfällig für Verschiebungen.',
    ),
  ],
  [
    'ursache-wirkung',
    'Eine Verfassung wirkt durch die Art, wie Parteien und Organe sie anwenden. Dieselbe Regel konnte in ruhigen und in Krisenjahren verschieden wirken.',
    cause(
      'Verbinde jede Regel der Weimarer Verfassung mit ihrer möglichen Wirkung in der Krise.',
      [
        ['Der Präsident ernennt den Kanzler', 'Kabinette ohne Parlamentsmehrheit werden möglich'],
        ['Der Präsident darf den Reichstag auflösen', 'Ein widerstrebendes Parlament kann ausgeschaltet werden'],
        ['Der Präsident wird vom Volk gewählt', 'Er kann sich auf eine eigene Legitimation berufen'],
        ['Notverordnungen ersetzen Gesetze', 'Der Reichstag verliert an Bedeutung für die Gesetzgebung'],
      ],
      'Die Regeln eröffneten Spielräume. Genutzt wurden sie ab 1930 gezielt, um ohne Parlamentsmehrheit zu regieren.',
    ),
    'praesidialmacht',
  ],
  [
    'sachwert',
    'Über die Verfassung wird bis heute gestritten. Verfassungstext, Verfassungswirklichkeit und das Urteil darüber sind auseinanderzuhalten.',
    classify(
      'Weimarer Verfassung: Beschreibt der Satz den Text, die Praxis oder ist er ein Werturteil?',
      ['Text', 'Praxis', 'Werturteil'],
      [
        ['Der Präsident wird auf sieben Jahre gewählt', 0],
        ['Art. 48 nennt das Aufhebungsrecht des Reichstags', 0],
        ['Seit 1930 wurde überwiegend mit Notverordnungen regiert', 1],
        ['Der Reichstag wurde 1930 nach einem Aufhebungsbeschluss aufgelöst', 1],
        ['Ein so mächtiges Staatsoberhaupt ist einer Demokratie unwürdig', 2],
        ['Die Verfassung war trotz allem eine bewundernswerte Leistung', 2],
      ],
      'Text und Praxis lassen sich belegen. Ein Werturteil braucht einen Maßstab, etwa Stabilität oder Volksherrschaft, und sollte ihn nennen.',
    ),
  ],
  [
    'multi-grundrechte',
    'Die Grundrechte standen erst im zweiten Teil der Verfassung, nach den Regeln über die Staatsorgane. Sie enthielten auch soziale Aufträge an den Staat.',
    multi(
      'Welche Aussagen über Grundrechte und Verfassungsaufträge von 1919 treffen zu? Wähle alle zutreffenden.',
      [
        'Sie nannten auch soziale Ziele wie die Mitwirkung der Arbeiter an der Wirtschaft.',
        'Einige konnte der Präsident nach Art. 48 vorübergehend außer Kraft setzen.',
        'Das Eigentum war gewährleistet, sein Gebrauch sollte auch dem Gemeinwohl dienen.',
      ],
      [
        'Sie waren unveränderlich und konnten durch keine Mehrheit geändert werden.',
        'Sie galten nur für Männer, Frauen waren ausdrücklich ausgenommen.',
      ],
      'Die Verfassung verband liberale Freiheitsrechte mit sozialen Versprechen. Manche Aufträge blieben Programm, weil die Gesetze dazu fehlten.',
    ),
  ],
  [
    'eigentum',
    'Die Verfassung von 1919 entstand als Kompromiss zwischen Parteien mit verschiedenen Vorstellungen von Wirtschaft und Gesellschaft. Das zeigt sich auch beim Schutz des Eigentums.',
    source({
      mode: 'evidence',
      question: 'Artikel 153 der Weimarer Verfassung: Welche Stellen binden das Eigentum an das Wohl der Gemeinschaft?',
      source: original('Weimarer Nationalversammlung', 'Verfassung, Art. 153', 1919, 'Reichs-Gesetzblatt 1919, S. 1383'),
      statement: 'Eigentum ist geschützt, steht aber auch im Dienst der Allgemeinheit.',
      segments: [
        { text: 'Das Eigentum wird von der Verfassung gewährleistet.' },
        { text: 'Eine Enteignung kann nur zum Wohle der Allgemeinheit und auf gesetzlicher Grundlage vorgenommen werden.', evidence: true },
        { text: 'Sie erfolgt gegen angemessene Entschädigung, soweit nicht ein Reichsgesetz etwas anderes bestimmt.' },
        { text: 'Eigentum verpflichtet. Sein Gebrauch soll zugleich Dienst sein für das Gemeine Beste.', evidence: true },
      ],
      solution: 'die Sätze zur Enteignung zum Wohl der Allgemeinheit und zur Verpflichtung des Eigentums',
      explanation: 'Liberaler Eigentumsschutz und sozialer Vorbehalt stehen in einem Artikel. Ob daraus Sozialisierungen folgten, hing von späteren Gesetzen und Mehrheiten ab.',
    }),
    'eigentum',
  ],
  [
    'misstrauen-vergleich',
    'Die Verfasser des Grundgesetzes regelten das Misstrauen gegen den Kanzler anders als die Weimarer Verfassung. Beide Regelungen antworten auf die Frage, wann eine Regierung gehen muss.',
    source({
      mode: 'evidence',
      question: 'Weimarer Verfassung (Art. 54) und Grundgesetz (Art. 67): Welche Stellen entscheiden darüber, ob ein Sturz möglich ist, ohne dass ein Nachfolger bereitsteht?',
      source: original('Weimarer Nationalversammlung', 'Verfassung des Deutschen Reichs, Art. 54', 1919, 'Reichs-Gesetzblatt 1919, S. 1383'),
      statement: 'Nur eine der beiden Verfassungen verbindet den Sturz mit der Wahl eines Nachfolgers.',
      segments: [
        { text: 'Der Reichskanzler und die Reichsminister bedürfen zu ihrer Amtsführung des Vertrauens des Reichstags.' },
        { text: 'Jeder von ihnen muß zurücktreten, wenn ihm der Reichstag durch ausdrücklichen Beschluß sein Vertrauen entzieht.', evidence: true },
      ],
      second: {
        source: original('Parlamentarischer Rat', 'Grundgesetz für die Bundesrepublik Deutschland, Art. 67', 1949, 'gesetze-im-internet.de/gg/art_67.html'),
        segments: [
          { text: 'Der Bundestag kann dem Bundeskanzler das Mißtrauen nur dadurch aussprechen, daß er mit der Mehrheit seiner Mitglieder einen Nachfolger wählt und den Bundespräsidenten ersucht, den Bundeskanzler zu entlassen.', evidence: true },
          { text: 'Zwischen dem Antrage und der Wahl müssen achtundvierzig Stunden liegen.' },
        ],
      },
      solution: 'der Rücktrittszwang nach bloßem Entzug (Weimar) und das Misstrauen nur durch Nachfolgerwahl (Grundgesetz)',
      explanation: 'In Weimar konnten Gegner gemeinsam stürzen, ohne gemeinsam regieren zu wollen. Das konstruktive Misstrauensvotum schließt das aus.',
    }),
    'konstruktiv',
  ],
])

// ---------------------------------------------------------------------------
// A1.12  Krisenjahr 1923: ungleiche Härte
// ---------------------------------------------------------------------------
const REGIONAL = topic('krisenjahr-1923', 'Krisenjahr 1923', [
  [
    'zeitstrahl',
    'Im Herbst 1923 drängten sich Konflikte: Regierungen mit kommunistischer Beteiligung, ein Aufstand in Hamburg, der Einmarsch in Sachsen und ein Putschversuch in München. Die Folgen reichten ins Jahr 1924.',
    timeline({
      mode: 'place',
      question: 'Lege die Ereignisse von 1923/24 auf den Zeitstrahl.',
      axis: { unit: 'date', min: '1923-10-01', max: '1924-05-01', step: 'day' },
      events: [
        { label: 'Aufstand in Hamburg', date: '1923-10-23', tolerance: 3 },
        { label: 'Hitlerputsch in München', date: '1923-11-09', tolerance: 7 },
        { label: 'Prozess gegen Hitler beginnt', date: '1924-02-26', tolerance: 14 },
        { label: 'Urteil des Volksgerichts', date: '1924-04-01', tolerance: 14 },
      ],
      solution: '23. Oktober 1923, 9. November 1923, 26. Februar 1924, 1. April 1924',
      explanation: 'Zwischen dem Aufstand der Linken und dem Putsch der Rechten lagen nur gut zwei Wochen. Die Reaktionen des Staates auf beide Seiten fielen sehr verschieden aus.',
    }),
  ],
  [
    'foto-freiberg',
    'Im Oktober 1923 rückte die Reichswehr in Sachsen ein. Die Regierung in Berlin warf der Landesregierung unter Erich Zeigner vor, ihre Anordnungen nicht zu befolgen.',
    source({
      mode: 'image',
      question: 'Foto aus Freiberg in Sachsen, Oktober 1923, Einmarsch der Reichswehr: Was zeigen die markierten Stellen?',
      source: original('unbekannter Fotograf', 'Vorgehen der Reichswehr in Sachsen', 1923, 'Bundesarchiv, Bild 102-00189'),
      image: {
        src: '/history/ge-os6-freiberg-1923.jpg',
        alt: 'Schwarzweißfoto: Auf einem gepflasterten Platz stehen Uniformierte mit Stahlhelmen und Gewehren, dahinter einige Menschen in Zivil und Häuser',
        attribution: 'Bundesarchiv, Bild 102-00189 / CC-BY-SA 3.0',
        width: 768,
        height: 536,
      },
      points: [
        { x: 57, y: 45, meaning: 'Posten mit aufgepflanzter Waffe sichert den Platz' },
        { x: 30, y: 46, meaning: 'Trupp vor einem Geschäft: Militär im Alltag der Stadt' },
        { x: 83, y: 48, meaning: 'Zivilbevölkerung neben der Truppe' },
      ],
      distractors: ['Kämpfer der Proletarischen Hundertschaften', 'Abstimmende an einem Wahllokal'],
      solution: 'Posten, Trupp vor dem Geschäft, Zivilisten',
      explanation: 'Das Foto belegt militärische Präsenz in einer Stadt. Ob es zu Gewalt kam und wie die Bevölkerung dachte, lässt sich daraus allein nicht ablesen.',
    }),
    'reichswehr-sachsen',
  ],
  [
    'art48-exekution',
    'Die Reichsexekution war ein Mittel der Verfassung gegen Länder, die ihre Pflichten nicht erfüllten. 1923 ging die Reichsregierung mit Notverordnungen und Truppen gegen Sachsen vor.',
    source({
      mode: 'evidence',
      question: 'Artikel 48 der Weimarer Verfassung: Welche Stelle beschreibt die Voraussetzung, unter der das Reich ein Land zwingen darf?',
      source: original('Weimarer Nationalversammlung', 'Verfassung, Art. 48', 1919, 'Reichs-Gesetzblatt 1919, S. 1383'),
      statement: 'Zwang gegen ein Land setzt eine Pflichtverletzung dieses Landes voraus.',
      segments: [
        { text: 'Wenn ein Land die ihm nach der Reichsverfassung oder den Reichsgesetzen obliegenden Pflichten nicht erfüllt,', evidence: true },
        { text: 'kann der Reichspräsident es dazu mit Hilfe der bewaffneten Macht anhalten.' },
        { text: 'Von allen […] getroffenen Maßnahmen hat der Reichspräsident unverzüglich dem Reichstag Kenntnis zu geben.' },
        { text: 'Die Maßnahmen sind auf Verlangen des Reichstags außer Kraft zu setzen.' },
      ],
      solution: 'der Bedingungssatz zur Pflichtverletzung',
      explanation: 'Ob die Bedingung 1923 erfüllt war und ob die Absetzung einer gewählten Regierung dazu gehörte, war schon damals umstritten.',
    }),
    'reichsexekution',
  ],
  [
    'ursachen',
    'Im Herbst 1923 traten die Kommunisten in Sachsen und Thüringen in Regierungen mit der SPD ein. Gleichzeitig stellte sich auch Bayern offen gegen Berlin.',
    cause(
      'Verbinde jede Lage des Herbsts 1923 mit ihrer Folge.',
      [
        ['Sachsen befolgt Anordnungen aus Berlin nicht', 'Reichswehr marschiert ein, die Regierung wird abgesetzt'],
        ['Auch in Thüringen sitzen Kommunisten in der Regierung', 'Die Reichswehr greift ein, die KPD-Minister treten unter Druck zurück'],
        ['Die KPD sagt den geplanten Aufstand ab', 'Nur in Hamburg kommt es zu Kämpfen'],
        ['Hitler scheitert am Widerstand in München', 'Er wird verhaftet und später vor Gericht gestellt'],
      ],
      'Die Krisen hingen zusammen: Angst vor einem „deutschen Oktober“ und der Druck von rechts bestimmten gleichzeitig das Handeln der Reichsregierung.',
    ),
    'herbst1923',
  ],
  [
    'sachsen-bayern',
    'Im Oktober 1923 verweigerte auch die bayerische Führung Weisungen aus Berlin. Gegen Bayern wurde keine Reichsexekution verhängt, die SPD verließ darüber die Regierung Stresemann.',
    mc(
      'Warum kritisierten Zeitgenossen 1923 das unterschiedliche Vorgehen gegen Sachsen und Bayern?',
      'Gegen die linke Regierung wurde Gewalt eingesetzt, gegen den rechten Ungehorsam nicht.',
      [
        'Bayern hatte alle Anordnungen befolgt, Sachsen aber keine einzige davon.',
        'Sachsen war kein Land des Reichs und durfte deshalb nicht zwangsweise behandelt werden.',
        'Die Reichswehr hatte Bayern besetzt, Sachsen dagegen völlig unberührt gelassen.',
      ],
      'Die Reichswehrführung wollte nicht gegen rechtsgerichtete Kräfte in Bayern vorgehen. Die SPD sah darin ungleiche Maßstäbe und zog ihre Minister ab.',
    ),
    'bayern',
  ],
  [
    'republikschutz',
    'Das Republikschutzgesetz von 1922 schuf nach dem Mord an Außenminister Rathenau strengere Regeln. Hitler besaß 1924 nicht die deutsche Staatsangehörigkeit.',
    source({
      mode: 'evidence',
      question: 'Republikschutzgesetz (1922) und Urteil im Hitlerprozess (1924): Welche Stellen zeigen den Widerspruch beim Umgang mit dem Ausländer Hitler?',
      source: original('Reichstag', 'Gesetz zum Schutze der Republik, § 9', 1922, 'Reichsgesetzblatt 1922 I, S. 585 ff.; documentarchiv.de'),
      statement: 'Das Gericht setzte sich mit Hinweis auf die Gesinnung über eine Vorschrift des Gesetzes hinweg.',
      segments: [
        { text: '[…] gegen Ausländer ist auf Ausweisung aus dem Reichsgebiete zu erkennen.', evidence: true },
        { text: 'Zuwiderhandlungen gegen diese Anordnungen werden mit Gefängnis bestraft.' },
      ],
      second: {
        source: original('Volksgericht München I', 'Urteil im Hitlerprozess (Auszüge)', 1924, 'zitiert nach bpb, „Hintergrund aktuell“ zum 26. Februar 1924, und Legal Tribune Online'),
        segments: [
          { text: '„von rein vaterländischem Geiste und dem edelsten selbstlosen Willen geleitet“' },
          { text: '„einen Mann, der so deutsch denkt und fühlt wie Hitler“', evidence: true },
        ],
      },
      solution: 'die Vorschrift zur Ausweisung und die Begründung mit dem deutschen Denken und Fühlen',
      explanation: 'Das Gesetz ließ bei Ausländern keine Wahl. Das Gericht begründete die Ausnahme mit der deutschen Gesinnung des Angeklagten. Die erste Gerichtsstelle beschreibt dagegen die Beweggründe der Angeklagten und diente als Milderungsgrund.',
    }),
    'urteil1924',
  ],
  [
    'urteil-pruefung',
    'Das Münchner Volksgericht verurteilte Hitler 1924 wegen Hochverrats zu fünf Jahren Festungshaft, der gesetzlichen Mindeststrafe. Festungshaft galt als ehrenvolle Haftform.',
    multi(
      'Welche Befunde sprechen dafür, dass das Urteil von 1924 gegen Hitler besonders milde war? Wähle alle zutreffenden.',
      [
        'Es wurde nur die gesetzliche Mindeststrafe verhängt.',
        'Die nach dem Republikschutzgesetz vorgeschriebene Ausweisung unterblieb.',
        'Bewährung wurde schon nach wenigen Monaten in Aussicht gestellt.',
      ],
      [
        'Die Strafe lag deutlich über dem, was die Staatsanwaltschaft verlangt hatte.',
        'Das Gericht rechnete die Vorstrafe von 1922 erschwerend an und schloss Bewährung aus.',
      ],
      'Hitler kam schon im Dezember 1924 frei. Ein früheres Verfahren von 1922 hätte zudem gegen eine Bewährung gesprochen.',
    ),
    'urteil1924',
  ],
  [
    'strafmass',
    'Die Strafen im Hitlerprozess 1924 fielen unterschiedlich aus. Ludendorff, der Teil der Putschführung war, wurde freigesprochen.',
    bar({
      question: 'Urteil vom April 1924: Hitler 5 Jahre Festungshaft, Frick 1 Jahr und 3 Monate, Ludendorff Freispruch. Stelle die Strafdauer in Monaten dar.',
      categories: ['Hitler', 'Frick', 'Ludendorff'],
      data: [60, 15, 0],
      yMax: 60,
      step: 5,
      yLabel: 'Monate',
      solution: 'Hitler 60 Monate, Frick 15, Ludendorff 0',
      explanation: 'Die Staffelung zeigt nur die verhängte Dauer. Wie mild das Urteil war, hängt auch von Mindeststrafe, Bewährung und vorzeitiger Entlassung ab.',
    }),
    'strafmass',
  ],
  [
    'gerichtsweg',
    'Nach dem Republikschutzgesetz war für Angriffe auf die Republik ein besonderer Gerichtshof in Leipzig vorgesehen. Der Prozess fand dennoch in München statt.',
    mc(
      'Warum ist es für das Urteil über den Hitlerprozess 1924 wichtig, dass er vor einem bayerischen Volksgericht stattfand?',
      'Die Landesjustiz zog den Fall an sich, obwohl ein Reichsgericht zuständig gewesen wäre.',
      [
        'Nur vor einem bayerischen Volksgericht konnte Hochverrat rechtlich bestraft werden.',
        'Der Gerichtshof in Leipzig war für Angriffe auf die Republik ausdrücklich nicht zuständig.',
        'Volksgerichte wurden von der Reichsregierung besetzt und von ihr gesteuert.',
      ],
      'Die bayerische Regierung setzte durch, dass München verhandelte. Ein politisches Eigeninteresse ließ sich dort schlecht ausschließen, weil führende Vertreter Bayerns selbst verstrickt waren.',
    ),
    'zustaendigkeit',
  ],
  [
    'vergleich-reaktion',
    'Der Staat begegnete Gegnern von links und rechts 1923 auf verschiedenen Wegen. Dazu gehören militärischer Einsatz, Absetzung von Regierungen und Gerichtsurteile.',
    classify(
      'Krisenjahr 1923: Welche Maßnahme traf die Linke, welche blieb gegenüber der Rechten aus oder milde?',
      ['gegen links', 'gegen rechts milde'],
      [
        ['Reichswehr rückt in Sachsen ein', 0],
        ['Gewählte Landesregierung Zeigner wird abgesetzt', 0],
        ['Aufstand in Hamburg wird niedergeschlagen', 0],
        ['Ungehorsam der bayerischen Führung bleibt ohne Exekution', 1],
        ['Putschist erhält die Mindeststrafe mit Bewährungsaussicht', 1],
        ['Ausländer wird entgegen dem Gesetz nicht ausgewiesen', 1],
      ],
      'Die Befunde sprechen für ungleiche Härte. Sie erklären sich auch daraus, wen Reichswehr und Justiz als Gefahr ansahen.',
    ),
    'ungleich',
  ],
  [
    'sach-wert',
    'Die Forschung spricht von einseitiger Justiz und Militärpolitik. Ein Urteil darüber muss Befunde und Maßstäbe unterscheiden.',
    classify(
      '1923: Ist der Satz ein Sachurteil oder ein Werturteil?',
      ['Sachurteil', 'Werturteil'],
      [
        ['Das Vorgehen gegen Sachsen war härter als das gegen Bayern', 0],
        ['Das Gericht sah von der gesetzlichen Ausweisung ab', 0],
        ['Die KPD sagte den allgemeinen Aufstand ab', 0],
        ['Eine Demokratie darf ihre Feinde nicht schonen', 1],
        ['Die Absetzung Zeigners war ein unverzeihliches Unrecht', 1],
        ['Ein Staat verliert so das Vertrauen seiner Bürger', 1],
      ],
      'Sachurteile lassen sich an Belegen prüfen. Werturteile brauchen einen ausgewiesenen Maßstab, etwa Rechtsgleichheit oder Stabilität.',
    ),
  ],
  [
    'justiz-pruefen',
    'Emil Julius Gumbel und andere Zeitgenossen warfen der Justiz der Weimarer Republik vor, rechte Täter milder zu behandeln als linke. Eine solche allgemeine These braucht mehr als einen Fall.',
    multi(
      'Welche Untersuchungen prüfen die These, die Justiz der Weimarer Republik habe insgesamt rechte Täter geschont? Wähle alle zutreffenden.',
      [
        'Urteile für vergleichbare Taten von rechts und links über mehrere Jahre vergleichen',
        'Nach Fällen suchen, in denen Gerichte hart gegen rechte Täter vorgingen',
        'Die Rechtsprechung verschiedener Länder des Reichs nebeneinanderstellen',
      ],
      [
        'Weitere Einzelheiten zum Ablauf des Hitlerprozesses zusammentragen',
        'Hitlers Verteidigungsreden vor dem Volksgericht auswerten',
      ],
      'Eine allgemeine These verlangt Vergleich, Gegenbeispiele und eine breite Grundlage. Der Hitlerprozess ist ein starkes Beispiel, aber eben eines.',
    ),
    'justiz-pruefen',
  ],
  [
    'urteil-reichweite',
    'Aus der Begründung des Münchner Urteils von 1924 werden oft einzelne Wendungen zitiert. Ein Zitat belegt nicht alles, was man daraus ableiten möchte.',
    classify(
      'Das Münchner Volksgericht nannte Hitler 1924 einen Mann, der „deutsch denkt und fühlt“. Was belegt diese Begründung, was nicht?',
      ['belegt', 'nicht belegt'],
      [
        ['Das Gericht wertete die Gesinnung zugunsten des Angeklagten', 0],
        ['Das Gericht sah bewusst von der Ausweisung ab', 0],
        ['Alle Gerichte der Republik urteilten auf diese Weise', 1],
        ['Die bayerische Regierung hatte das Urteil vorab festgelegt', 1],
        ['Die Mehrheit der Bevölkerung billigte das Urteil', 1],
      ],
      'Die Begründung zeigt die Haltung dieses Gerichts. Für Aussagen über die Justiz insgesamt, über Absprachen oder die Öffentlichkeit braucht man weitere Belege.',
    ),
    'urteil-reichweite',
  ],
  [
    'sorte-ablauf',
    'Zwischen der Regierungsbildung in Sachsen und der Haftentlassung Hitlers lag gut ein Jahr. Die Abfolge zeigt, wie Krise und Bewältigung ineinandergriffen.',
    sort(
      'Krisenjahr 1923 und seine Folgen: Ordne die Vorgänge in Sachsen und um Hitler chronologisch (früheste zuerst).',
      [
        'Die KPD tritt in Sachsen in die Regierung ein',
        'Die Reichswehr marschiert in Sachsen ein',
        'Ebert lässt die Regierung Zeigner absetzen',
        'Hitler versucht in München den Putsch',
        'Hitler wird vorzeitig aus der Haft entlassen',
      ],
      'Oktober 1923 Regierungseintritt, Einmarsch und Absetzung; 9. November Putsch; Dezember 1924 Entlassung.',
    ),
  ],
  [
    'historiker-these',
    'Der Mathematiker und Statistiker Emil Julius Gumbel wertete in der Weimarer Zeit politische Gewalttaten und Urteile aus. Er sah ein Gefälle zwischen rechts und links.',
    mc(
      'Befunde 1923/24: Die Reichswehr ging gegen Sachsen vor, nicht gegen Bayern; der Aufstand in Hamburg wurde niedergeschlagen, Hitler erhielt ein mildes Urteil. Welcher Schluss ist damit am besten gedeckt?',
      'Der Staat schritt gegen die Linke entschlossener ein als gegen die Rechte.',
      [
        'Der Staat ging gegen rechte und linke Gegner in gleicher Weise vor.',
        'Die Republik verfolgte ausschließlich rechte Gegner, linke blieben frei.',
        'Die Härte hing allein davon ab, in welchem Land die Tat geschah, nicht von der politischen Richtung.',
      ],
      'Die Schlussfolgerung stützt sich auf Vergleiche: Sachsen und Bayern, Hamburg und München. Für alle Jahre der Republik ist sie erst durch weitere Fälle zu belegen.',
    ),
    'ungleich',
  ],
])

// ---------------------------------------------------------------------------
// A1.13  Endphase und Scheitern
// ---------------------------------------------------------------------------
const METHODEN = topic('endphase-weimar', 'Endphase Weimars', [
  [
    'preussen-quelle',
    'Am 20. Juli 1932 setzte Reichskanzler Franz von Papen die geschäftsführende preußische Regierung ab. Preußen war das größte Land und wurde bis dahin von einer Koalition unter Otto Braun (SPD) regiert.',
    source({
      mode: 'evidence',
      question: 'Verordnung zum „Preußenschlag“ (20. Juli 1932): Welche Stellen verschaffen dem Reichskanzler die Verfügung über die preußische Regierung?',
      source: original('Reichspräsident Paul von Hindenburg', 'Verordnung betreffend die Wiederherstellung der öffentlichen Sicherheit und Ordnung im Gebiet des Landes Preußen', 1932, 'Reichsgesetzblatt 1932 I, S. 377'),
      statement: 'Der Kanzler kann die gewählte Landesregierung ersetzen.',
      segments: [
        { text: 'Für die Geltungsdauer dieser Verordnung wird der Reichskanzler zum Reichskommissar für das Land Preußen bestellt.', evidence: true },
        { text: 'Er ist in dieser Eigenschaft ermächtigt, die Mitglieder des Preußischen Staatsministeriums ihres Amtes zu entheben.', evidence: true },
        { text: 'Er ist weiter ermächtigt, selbst die Dienstgeschäfte des Preußischen Ministerpräsidenten zu übernehmen […].', evidence: true },
        { text: 'Diese Verordnung tritt mit dem Tage ihrer Verkündung in Kraft.' },
      ],
      solution: 'Bestellung zum Reichskommissar, Absetzungsrecht, Übernahme der Geschäfte',
      explanation: 'Die Verordnung stützte sich auf Art. 48 Abs. 1 und 2. Der Staatsgerichtshof gab der preußischen Regierung im Oktober 1932 nur teilweise recht, die Macht blieb beim Reich.',
    }),
    'preussenschlag',
  ],
  [
    'wahlen-diagramm',
    'Die NSDAP war 1928 eine Splitterpartei. In den Krisenjahren wuchs sie sprunghaft, verlor aber bei der zweiten Wahl des Jahres 1932 wieder Stimmen.',
    bar({
      question: 'Stimmenanteile der NSDAP: 1928 2,6 %, 1930 18,3 %, Juli 1932 37,3 %, November 1932 33,1 %. Runde auf die nächste gerade Zahl und baue das Säulendiagramm.',
      categories: ['1928', '1930', 'Juli 1932', 'Nov. 1932'],
      data: [2, 18, 38, 34],
      yMax: 40,
      step: 2,
      yLabel: 'Prozent',
      solution: 'rund 2 %, 18 %, 38 %, 34 %',
      explanation: 'Die NSDAP erreichte nie eine absolute Mehrheit, und im November 1932 sank ihr Anteil. Der Wahlerfolg erklärt die Ernennung Hitlers daher nicht allein.',
    }),
    'wahlen',
  ],
  [
    'borchardt-gegenprobe',
    'Der Wirtschaftshistoriker Knut Borchardt widersprach 1979 der verbreiteten Kritik an Brünings Sparpolitik. Er sah wegen Finanzlage, Löhnen, Reparationen und Inflationsangst kaum andere Wege.',
    mc(
      'Borchardts These: Reichskanzler Brüning (1930–1932) hatte kaum eine Wahl. Welcher Befund würde diese These am stärksten schwächen?',
      'Eine Kreditfinanzierung war damals verfügbar, wurde beraten und aus politischen Gründen verworfen.',
      [
        'Die Zahl der Arbeitslosen stieg unter Brüning auf mehrere Millionen an.',
        'Viele Zeitgenossen lehnten Brünings Notverordnungen leidenschaftlich ab.',
        'Die NSDAP gewann in den Jahren der Sparpolitik viele Wähler hinzu.',
      ],
      'Schlimme Folgen zeigen noch nicht, dass es eine Alternative gab. Widerlegen lässt sich die These nur mit Belegen für einen damals gangbaren Weg.',
    ),
    'borchardt',
  ],
  [
    'conze-bracher',
    'In den 1950er Jahren stritten Werner Conze und Karl Dietrich Bracher über die Präsidialregierungen. Conze sah in der Entmachtung des Reichstags eine notwendige Antwort auf die Selbstlähmung der Parteien.',
    mc(
      'Streit um die Präsidialregierungen ab 1930: Conze sah in der Entmachtung des Reichstags eine Antwort auf lähmende Parteien, Bracher betonte Strukturfehler und gezieltes Handeln konservativer Eliten. Welcher Befund spräche in seinem Sinn gegen Conzes Deutung?',
      'Vertraute des Präsidenten planten ein Regieren ohne Parlament, noch bevor die Koalition 1930 zerbrach.',
      [
        'Die Koalitionsparteien zerstritten sich 1930 über die Beiträge zur Arbeitslosenversicherung.',
        'Kommunisten und Nationalsozialisten lehnten die parlamentarische Republik offen ab.',
        'Die Zahl der Arbeitslosen wuchs seit 1929 in raschem Tempo.',
      ],
      'War die Ausschaltung des Parlaments schon vorher geplant, kann sie nicht bloß Antwort auf das Versagen der Parteien gewesen sein. Die übrigen Befunde passen zu Conzes Deutung oder entscheiden den Streit nicht.',
    ),
    'forschung',
  ],
  [
    'ansatz-beleg',
    'Erklärungen des Scheiterns stützen sich auf unterschiedliche Befunde. Ein gutes Argument ordnet jeden Befund dem passenden Ansatz zu.',
    classify(
      'Ende der Weimarer Republik: Ordne die Befunde den Erklärungsansätzen zu.',
      ['Eliten', 'Wirtschaft', 'Parteien'],
      [
        ['Vertraute des Präsidenten planen ein Regieren ohne die SPD', 0],
        ['Ein Staatsoberhaupt setzt Kanzler ohne Mehrheit ein', 0],
        ['Massenarbeitslosigkeit verschärft Verteilungskämpfe', 1],
        ['Sparmaßnahmen kürzen Leistungen mitten in der Krise', 1],
        ['Koalitionsparteien verweigern sich 1930 jedem Kompromiss', 2],
        ['Kommunisten und Nationalsozialisten lehnen die Republik ab', 2],
      ],
      'Kein Befund erklärt alles. Die Ansätze müssen gegeneinander abgewogen werden, statt nur einen zu wiederholen.',
    ),
    'ansaetze',
  ],
  [
    'peukert',
    'Detlev Peukert deutete die Weimarer Republik 1987 als „Krisenjahre der klassischen Moderne“ mit einem „Doppelgesicht“. Gegen den Blick auf die Krise wird Widerspruch erhoben.',
    mc(
      'Welcher Einwand richtet sich dagegen, die Weimarer Republik allein als Krisengeschichte zu erzählen?',
      'Zeitgenossen verstanden „Krise“ oft als offene Lage; vom Ende her betrachtet, verschwinden Möglichkeiten.',
      [
        'Krisen hat es zwischen 1919 und 1933 in der Wirtschaft, aber nicht in der Politik gegeben.',
        'Die Zeitgenossen verwendeten das Wort „Krise“ für ihre Gegenwart so gut wie nie.',
        'Eine Deutung darf erst dann von Krise sprechen, wenn ein Umsturz gelungen ist.',
      ],
      'Wer die Geschichte nur auf 1933 hin erzählt, übernimmt ein Ergebnis als Leitfrage. Peukert selbst wollte auch schöpferische Seiten zeigen, doch in seiner Darstellung überwiegen die Krisenzüge.',
    ),
    'peukert',
  ],
  [
    'kamarilla-belege',
    'Um Reichspräsident Hindenburg wirkte ein informeller Kreis von Vertrauten, oft „Kamarilla“ genannt. Seine Mitglieder trugen dafür keine parlamentarische Verantwortung.',
    classify(
      'Der Einfluss eines informellen Beraterkreises („Kamarilla“) um Hindenburg auf die Kanzlerwechsel 1932/33 soll belegt werden. Welche Quellen geben darüber Auskunft, welche nicht?',
      ['gibt Auskunft', 'gibt keine'],
      [
        ['Tagebücher von Personen aus dem Umkreis des Präsidenten', 0],
        ['Aktenvermerke über Gespräche kurz vor Kanzlerwechseln', 0],
        ['Briefe, die Schleicher mit Vertrauten wechselte', 0],
        ['Die amtlichen Ergebnisse der Reichstagswahlen', 1],
        ['Der Wortlaut der Artikel 53 und 54 der Verfassung', 1],
      ],
      'Informeller Einfluss steht in keinem Gesetz. Er zeigt sich in persönlichen Zeugnissen und Vermerken, die ihrerseits kritisch zu prüfen sind, weil Beteiligte ihre Rolle färben.',
    ),
    'kamarilla',
  ],
  [
    'ursachenkette',
    'Jeder Schritt der Endphase eröffnete neue Möglichkeiten. Keiner machte das Ergebnis für sich allein unvermeidlich.',
    cause(
      'Endphase der Weimarer Republik (1930–1933): Verbinde jedes Ereignis mit seiner unmittelbaren Folge.',
      [
        ['Die Große Koalition zerbricht 1930', 'Brüning regiert ohne feste Mehrheit mit Art. 48'],
        ['Der Reichstag verlangt 1930 die Aufhebung von Verordnungen', 'Er wird aufgelöst und neu gewählt'],
        ['Die NSDAP wird 1932 stärkste Fraktion', 'Eine Reichstagsmehrheit ohne NSDAP und KPD fehlt'],
        ['Schleicher findet keine Unterstützung', 'Der Weg zu einem Kabinett Hitler wird frei'],
      ],
      'Die Kette zeigt Zusammenhänge. Offen bleibt, wo Akteure anders hätten entscheiden können.',
    ),
    'kette',
  ],
  [
    'unvermeidbar',
    'Ob das Ende der Weimarer Republik zwangsläufig war, wird bis heute diskutiert. Die Antwort hängt davon ab, wie man Handlungsspielräume bewertet.',
    classify(
      'These: „Das Ende der Weimarer Republik war unvermeidlich.“ Welche Befunde lassen sich für die These anführen, welche dagegen?',
      ['dafür', 'dagegen'],
      [
        ['Teile der Eliten lehnten die Republik seit ihrer Gründung ab', 0],
        ['NSDAP und KPD hatten 1932 zusammen eine Mehrheit der Mandate', 0],
        ['Die NSDAP verlor im November 1932 Stimmen', 1],
        ['Hitlers Ernennung war eine Entscheidung des Präsidenten', 1],
        ['Die Republik hatte das Krisenjahr 1923 überstanden', 1],
      ],
      'Die Befunde zeigen Belastungen und Spielräume zugleich. Keine Seite beweist für sich, dass das Ende sicher oder leicht zu verhindern war.',
    ),
    'spielraum',
  ],
  [
    'kontrafaktisch',
    'Über das Ende der Republik wird auch mit „Was wäre, wenn?“ gestritten. Solche Annahmen können Spielräume sichtbar machen, sind aber keine Befunde.',
    classify(
      'Ende der Weimarer Republik: Ist der Satz ein belegbarer Befund oder eine Annahme darüber, was sonst geschehen wäre?',
      ['Befund', 'Annahme'],
      [
        ['Die NSDAP verlor im November 1932 Stimmen', 0],
        ['Hindenburg lehnte Hitler im August 1932 als Kanzler ab', 0],
        ['Hindenburg ernannte Hitler am 30. Januar 1933', 0],
        ['Ohne Hindenburg wäre die Republik erhalten geblieben', 1],
        ['Mit anderer Sparpolitik wäre die NSDAP klein geblieben', 1],
        ['Schleicher hätte mit mehr Zeit die NSDAP gespalten', 1],
      ],
      'Befunde lassen sich an Quellen prüfen. Annahmen brauchen Gründe und bleiben unsicher, auch wenn sie plausibel klingen.',
    ),
    'kontrafaktisch',
  ],
  [
    'struktur-handeln',
    'Historische Erklärungen unterscheiden langfristige Bedingungen und konkrete Entscheidungen. Beide wirken zusammen.',
    classify(
      'Ende der Weimarer Republik: Handelt es sich um eine längerfristige Bedingung oder eine konkrete Entscheidung?',
      ['Bedingung', 'Entscheidung'],
      [
        ['Starke Stellung des Präsidenten in der Verfassung', 0],
        ['Ablehnung der Republik in Teilen der Eliten', 0],
        ['Zersplitterung in viele Parteien', 0],
        ['Auflösung des Reichstags im Juli 1930', 1],
        ['Absetzung der Regierung Preußens 1932', 1],
        ['Ernennung Hitlers am 30. Januar 1933', 1],
      ],
      'Die Unterscheidung hilft, Verantwortung nicht in „den Umständen“ aufgehen zu lassen.',
    ),
  ],
  [
    'art48-bruecke',
    'Die Verordnung zum „Preußenschlag“ vom 20. Juli 1932 berief sich auf Artikel 48 Absatz 1 und 2 der Weimarer Verfassung. Beide Absätze nennen eigene Voraussetzungen.',
    source({
      mode: 'evidence',
      question: 'Welche Voraussetzung in Art. 48 nimmt die Verordnung zu Preußen (1932) im Wortlaut auf? Markiere sie in beiden Texten.',
      source: original('Weimarer Nationalversammlung', 'Verfassung des Deutschen Reichs, Art. 48 Abs. 1 und 2', 1919, 'Reichs-Gesetzblatt 1919, S. 1383'),
      statement: 'Die Verordnung begründet ihr Vorgehen ausdrücklich nur mit der Gefahr für Sicherheit und Ordnung.',
      segments: [
        { text: 'Wenn ein Land die ihm nach der Reichsverfassung oder den Reichsgesetzen obliegenden Pflichten nicht erfüllt, […]' },
        { text: '[…] wenn im Deutschen Reiche die öffentliche Sicherheit und Ordnung erheblich gestört oder gefährdet wird, […]', evidence: true },
      ],
      second: {
        source: original('Reichspräsident Paul von Hindenburg', 'Verordnung betreffend das Land Preußen, Einleitung', 1932, 'Reichsgesetzblatt 1932 I, S. 377'),
        segments: [
          { text: 'Auf Grund des Artikels 48 Abs. 1 und 2 der Reichsverfassung verordne ich […]' },
          { text: '[…] zur Wiederherstellung der öffentlichen Sicherheit und Ordnung im Gebiet des Landes Preußen folgendes: […]', evidence: true },
        ],
      },
      solution: 'die Störung von Sicherheit und Ordnung in Absatz 2 und die Zweckangabe der Verordnung',
      explanation: 'Absatz 1 setzt eine Pflichtverletzung des Landes voraus; sie nennt die Verordnung nicht ausdrücklich. Gerade darum drehte sich der Prozess vor dem Staatsgerichtshof.',
    }),
    'art48',
  ],
  [
    'pruefen',
    'Eine Forschungsthese gewinnt Gewicht, wenn sie erklärt, was man beobachtet. Sie muss außerdem Gegenbefunde einbeziehen.',
    mc(
      'Jemand behauptet: „Die Weltwirtschaftskrise allein hat Hitler an die Macht gebracht.“ Welcher Einwand trifft am besten?',
      'Die Ernennung hing auch von Entscheidungen im Umkreis des Präsidenten ab.',
      [
        'Die Krise traf Deutschland erst nach der Ernennung Hitlers mit voller Wucht.',
        'Die Wahlerfolge der NSDAP begannen schon Jahre vor der Weltwirtschaftskrise auf hohem Niveau.',
        'Die NSDAP gewann ihre Wähler ausschließlich unter den Arbeitslosen.',
      ],
      'Die Krise erklärt Zulauf und Lage, aber nicht allein den Weg zur Kanzlerschaft. Monokausale Erklärungen halten der Prüfung meist nicht stand.',
    ),
    'monokausal',
  ],
])

// ---------------------------------------------------------------------------
// A1.14  1933/34: Quellen zur Machtsicherung und Forschungsdeutungen
// ---------------------------------------------------------------------------
const QUELLEN = topic('quellen-1933-34', 'Machtsicherung 1933/34', [
  [
    'zeitstrahl',
    'Zwischen der Ernennung Hitlers und dem Sommer 1934 wurden Grundrechte, Parlament, Länder und Parteien nacheinander entmachtet. Viele Schritte erfolgten in Form von Verordnungen und Gesetzen.',
    timeline({
      mode: 'place',
      question: 'Lege die Schritte der NS-Machtsicherung auf den Zeitstrahl.',
      axis: { unit: 'date', min: '1933-01-01', max: '1934-09-01', step: 'day' },
      events: [
        { label: 'Reichstagsbrandverordnung', date: '1933-02-28', tolerance: 11 },
        { label: 'Ermächtigungsgesetz', date: '1933-03-24', tolerance: 11 },
        { label: 'Verbot neuer Parteien', date: '1933-07-14', tolerance: 40 },
        { label: 'Tod Hindenburgs, Ämter vereint', date: '1934-08-02', tolerance: 30 },
      ],
      solution: '28. Februar 1933, 24. März 1933, 14. Juli 1933, 2. August 1934',
      explanation: 'Die ersten Schritte folgten in wenigen Wochen. Erst 1934 war mit Heer, Partei und Staatsamt die Herrschaft weitgehend abgesichert.',
    }),
  ],
  [
    'rtbrand-reichweite',
    'Nach dem Brand des Reichstagsgebäudes unterzeichnete Reichspräsident Hindenburg am 28. Februar 1933 eine Notverordnung. Ihr erster Satz nennt einen Anlass.',
    source({
      mode: 'evidence',
      question: 'Reichstagsbrandverordnung (1933): Welche Stellen zeigen, dass die Eingriffe viel weiter reichen als der genannte Anlass?',
      source: original('Reichspräsident Paul von Hindenburg', 'Verordnung zum Schutz von Volk und Staat, Einleitung und § 1', 1933, 'Reichsgesetzblatt 1933 I, S. 83'),
      statement: 'Begründet wird mit den Kommunisten, getroffen werden können alle.',
      segments: [
        { text: 'Auf Grund des Artikels 48 Abs. 2 der Reichsverfassung wird zur Abwehr kommunistischer staatsgefährdender Gewaltakte folgendes verordnet:' },
        { text: 'Die Artikel 114, 115, 117, 118, 123, 124 und 153 der Verfassung des Deutschen Reichs werden bis auf weiteres außer Kraft gesetzt.', evidence: true },
        { text: 'Es sind daher Beschränkungen der persönlichen Freiheit, des Rechts der freien Meinungsäußerung, einschließlich der Pressefreiheit, […] auch außerhalb der sonst hierfür bestimmten gesetzlichen Grenzen zulässig.', evidence: true },
      ],
      solution: 'die unbefristete Aufhebung der Grundrechte und die Freigabe der Eingriffe, beides ohne Beschränkung auf Kommunisten',
      explanation: 'Die Einschränkung auf den Anlass steht nur in der Einleitung. Die Vorschriften selbst nennen weder einen Personenkreis noch ein Ende.',
    }),
    'rtbrand',
  ],
  [
    'zusage-vergleich',
    'Das Ermächtigungsgesetz vom März 1933 nannte Grenzen für die Gesetze der Regierung. Im Januar 1934 folgte das Gesetz über den Neuaufbau des Reichs.',
    source({
      mode: 'evidence',
      question: 'Ermächtigungsgesetz (1933) und Neuaufbaugesetz (1934): Welche Stellen setzen der Regierung beim Verfassungsrecht zuerst eine Grenze und heben sie dann auf?',
      source: original('Reichstag', 'Gesetz zur Behebung der Not von Volk und Reich, Art. 2', 1933, 'Reichsgesetzblatt 1933 I, S. 141'),
      statement: 'Die 1933 gezogene Grenze hielt kein Jahr.',
      segments: [
        { text: 'Die von der Reichsregierung beschlossenen Reichsgesetze können von der Reichsverfassung abweichen, […]' },
        { text: '[…] soweit sie nicht die Einrichtung des Reichstags und des Reichsrats als solche zum Gegenstand haben.', evidence: true },
      ],
      second: {
        source: original('Reichstag', 'Gesetz über den Neuaufbau des Reichs, Art. 1 und 4', 1934, 'Reichsgesetzblatt 1934 I, S. 75'),
        segments: [
          { text: 'Die Volksvertretungen der Länder werden aufgehoben.' },
          { text: 'Die Reichsregierung kann neues Verfassungsrecht setzen.', evidence: true },
        ],
      },
      solution: 'der Vorbehalt für Reichstag und Reichsrat und die Befugnis, neues Verfassungsrecht zu setzen',
      explanation: 'Schon zwei Wochen nach dem Neuaufbaugesetz, am 14. Februar 1934, hob die Regierung den Reichsrat auf. Die Zusage von 1933 war damit hinfällig.',
    }),
    'ermaechtigung',
  ],
  [
    'abstimmung-reichweite',
    'Am 23. März 1933 stimmten im Reichstag 444 Abgeordnete für das Ermächtigungsgesetz und 94 dagegen, alle von der SPD. Die 81 Mandate der KPD waren nicht vertreten: Ihre Inhaber waren verhaftet oder geflohen.',
    classify(
      'Ermächtigungsgesetz, 23. März 1933: 444 Ja, 94 Nein (SPD), die KPD fehlt durch Haft und Flucht. Was belegen diese Befunde, was nicht?',
      ['belegt', 'nicht belegt'],
      [
        ['Die Abgeordneten des Zentrums und der bürgerlichen Parteien stimmten zu', 0],
        ['Ein Teil der Gewählten konnte gar nicht abstimmen', 0],
        ['Die SPD verweigerte trotz des Drucks die Zustimmung', 0],
        ['Alle Ja-Stimmen beruhten auf echter Überzeugung', 1],
        ['Eine große Mehrheit der Wähler wollte dieses Gesetz', 1],
      ],
      'Das Stimmenverhältnis zeigt, wer wie abstimmte. Es sagt wenig darüber, warum, und nichts Sicheres über die Wähler, zumal die Abstimmung unter Einschüchterung stattfand.',
    ),
    'abstimmung',
  ],
  [
    'gleichschaltung-laender',
    'Mit zwei Gesetzen im Frühjahr 1933 wurden die Länder dem Reich untergeordnet. Das zweite führte Reichsstatthalter ein.',
    mc(
      'Was bewirkte das Reichsstatthaltergesetz vom April 1933?',
      'Ein vom Reich eingesetzter Statthalter konnte Landesregierungen ernennen und entlassen.',
      [
        'Die Länder erhielten ein eigenes Vetorecht gegen Gesetze der Reichsregierung.',
        'Die Landtage wählten fortan selbst den Statthalter auf vier Jahre.',
        'Die Länder wurden als selbstständige Staaten aus dem Reich entlassen.',
      ],
      'Der Statthalter hatte für die Richtlinien des Reichskanzlers zu sorgen. Die föderale Gewaltenteilung entfiel damit weitgehend, obwohl die Länder formal bestehen blieben.',
    ),
    'laender',
  ],
  [
    'brandstifter',
    'Am 27. Februar 1933 brannte das Reichstagsgebäude, am Tatort wurde Marinus van der Lubbe festgenommen. Ob er allein handelte oder Nationalsozialisten beteiligt waren, ist in der Forschung bis heute umstritten.',
    classify(
      'Reichstagsbrand 1933: Die Täterschaft ist umstritten. Welche Aussagen lassen sich trotzdem sicher belegen, welche hängen an der Täterfrage?',
      ['sicher belegt', 'offen'],
      [
        ['Am Folgetag erging eine Verordnung, die Grundrechte außer Kraft setzte', 0],
        ['Die Verordnung wurde zur Grundlage für Verhaftungen von Gegnern', 0],
        ['Die Regierung stellte den Brand als Werk der Kommunisten dar', 0],
        ['Die NS-Führung hat den Brand selbst geplant', 1],
        ['Van der Lubbe hatte keinerlei Helfer', 1],
      ],
      'Wer den Brand legte und wie er genutzt wurde, sind zwei Fragen. Die zweite beantworten die Verordnung und die Maßnahmen gegen Gegner.',
    ),
    'brandstifter',
  ],
  [
    'staatsnotwehr',
    'Ende Juni 1934 ließ Hitler SA-Führer und weitere Gegner ohne Verfahren töten. Wenige Tage später beschloss die Regierung ein Gesetz dazu.',
    source({
      mode: 'evidence',
      question: 'Gesetz vom 3. Juli 1934: Welche Stelle erklärt begangene Tötungen nachträglich für rechtmäßig?',
      source: original('Reichsregierung', 'Gesetz über die Maßnahmen der Staatsnotwehr', 1934, 'Reichsgesetzblatt 1934 I, S. 529'),
      statement: 'Gewalttaten werden rückwirkend zu Recht erklärt.',
      segments: [
        { text: 'Die Reichsregierung hat das folgende Gesetz beschlossen, das hiermit verkündet wird:' },
        { text: 'Die zur Niederschlagung hoch- und landesverräterischer Angriffe am 30. Juni, 1. und 2. Juli 1934 vollzogenen Maßnahmen sind als Staatsnotwehr rechtens.', evidence: true },
      ],
      solution: 'der Satz zu den vollzogenen Maßnahmen',
      explanation: 'Recht diente hier dazu, ein Verbrechen nachträglich zu decken. Die Behauptung eines Hochverrats ersetzte jedes Gerichtsverfahren.',
    }),
    'roehm',
  ],
  [
    'fuehrerstaat',
    'Als Hindenburg am 2. August 1934 starb, wurden die Ämter des Reichspräsidenten und des Kanzlers in der Person Hitlers vereint. Kurz darauf legte die Wehrmacht einen neuen Eid ab.',
    cause(
      'NS-Machtsicherung 1933/34: Verbinde jedes Ereignis mit seiner Folge für die Macht Hitlers.',
      [
        ['Der Reichstag beschließt das Ermächtigungsgesetz', 'Die Regierung kann Gesetze ohne Parlament erlassen'],
        ['Die anderen Parteien werden beseitigt', 'Keine organisierte Opposition bleibt im Reichstag'],
        ['Die SA-Führung wird 1934 getötet', 'Die Reichswehr verliert einen Rivalen'],
        ['Die Ämter werden 1934 vereint', 'Hitler wird Oberbefehlshaber und Staatsoberhaupt'],
      ],
      'Die Schritte bauten aufeinander auf. Sie erfolgten teils mit, teils gegen geltende Verfassungsregeln, stets aber durch Gewalt und Drohung begleitet.',
    ),
    'kette',
  ],
  [
    'fraenkel-eingriff',
    'Ernst Fraenkel beschrieb 1941 im Exil den NS-Staat als „Doppelstaat“: Ein Normenstaat wendet Gesetze weiter an, ein Maßnahmenstaat handelt nach politischer Zweckmäßigkeit. Beide bestehen nebeneinander.',
    mc(
      'Welcher (erdachte) Fall zeigt nach Fraenkels „Doppelstaat“ besonders deutlich, dass der Maßnahmenstaat den Normenstaat überlagern kann?',
      'Ein Gericht spricht einen Angeklagten frei, danach bringt ihn die Gestapo ins Konzentrationslager.',
      [
        'Ein Gericht verurteilt einen Händler nach dem Kaufrecht zur Zahlung einer Rechnung.',
        'Ein Finanzamt erhebt Steuern nach einem neu beschlossenen Steuergesetz.',
        'Ein Gericht verlängert eine Frist, die ein Gesetz ausdrücklich vorsieht.',
      ],
      'Der Freispruch ist eine Entscheidung nach Regeln. Die anschließende Haft setzt sich darüber hinweg: Recht gilt nur, solange die politische Führung es gelten lässt.',
    ),
    'fraenkel',
  ],
  [
    'hachtmann-polykratie',
    'Mit „Polykratie“ beschreibt die Forschung das Nebeneinander konkurrierender Machtzentren im NS-Staat. Rüdiger Hachtmann prüfte 2018, ob dieses Nebeneinander das Regime schwächte.',
    mc(
      'Frühere Historiker sahen im Ämterwirrwarr des NS-Staats eine Ursache seiner Selbstzerstörung. Was hält Hachtmann dem entgegen?',
      'Konkurrenz und bewegliche Netzwerke stabilisierten und mobilisierten das Regime lange Zeit.',
      [
        'Überschneidende Zuständigkeiten waren Ausnahmen, die das Regime jeweils rasch beseitigte.',
        'Die Ämter waren so klar geordnet, dass kein Wettbewerb entstehen konnte.',
        'Die Rivalität lähmte das Regime, sodass allein der Terror es noch zusammenhielt.',
      ],
      'Hachtmann bestreitet Reibungsverluste nicht. Er sieht die Ursache der Selbstzerstörung aber im Krieg, den die Diktatur anstrebte, nicht in der Vielzahl der Machtzentren.',
    ),
    'polykratie',
  ],
  [
    'entgegenarbeiten',
    'Ian Kershaw griff die zeitgenössische Wendung „dem Führer entgegenarbeiten“ auf. Gemeint ist: in vermutetem Sinne Hitlers vorauseilend handeln, ohne auf einen Befehl zu warten.',
    classify(
      'Kershaws Deutung „dem Führer entgegenarbeiten“ (vorauseilend in Hitlers Sinn handeln): Welche (erdachten) Fälle passen dazu, welche nicht?',
      ['passt', 'passt nicht'],
      [
        ['Ein Gauleiter verschärft ohne Weisung Maßnahmen gegen Juden', 0],
        ['Ein Amt entwirft unaufgefordert ein härteres Gesetz, um Hitler zu gefallen', 0],
        ['Ein Beamter führt eine Anweisung Wort für Wort und ohne Zusatz aus', 1],
        ['Ein Ministerium wartet mit allem, bis Hitler selbst unterschreibt', 1],
        ['Ein Funktionär sabotiert heimlich eine Anordnung', 1],
      ],
      'Die Deutung verbindet Hitlers Rolle mit der Eigeninitiative vieler: Er gab die Richtung vor, andere trieben die Radikalisierung aus eigenem Antrieb voran. Gemeint ist also Mitwirkung, nicht Widerstand.',
    ),
    'kershaw',
  ],
  [
    'urteil-legal',
    'Die Nationalsozialisten stellten ihre Herrschaft als „legal“ dar. Verfassung und Gesetze wurden formal nicht vollständig aufgehoben.',
    mc(
      'Welches Urteil über die angebliche Legalität der NS-Machtsicherung 1933 ist am besten begründet?',
      'Die Gesetzesform verdeckte, dass Terror und Ausschluss die Mehrheiten erst herstellten.',
      [
        'Alle Schritte entsprachen der Verfassung vollständig und ohne jeden Zwang.',
        'Die Weimarer Verfassung wurde 1933 förmlich durch eine neue ersetzt.',
        'Gewalt spielte erst nach 1934 eine Rolle, zuvor herrschte nur Recht.',
      ],
      'Beim Ermächtigungsgesetz fehlten verhaftete Abgeordnete, und Uniformierte standen im Saal. Formale Verfahren allein begründen keine Rechtmäßigkeit.',
    ),
    'legalitaet',
  ],
  [
    'rollen',
    'Die Gleichschaltung traf nicht nur Parlament und Länder. Auch Verbände und Organisationen wurden umgestaltet oder aufgelöst.',
    classify(
      'Gleichschaltung 1933: Geschah der Vorgang durch Zwang von oben oder durch eigene Anpassung der Betroffenen?',
      ['Zwang von oben', 'Selbstanpassung'],
      [
        ['SA und Polizei besetzen am 2. Mai die Häuser der freien Gewerkschaften', 0],
        ['Ein Reichsgesetz setzt Statthalter über die Länder ein', 0],
        ['Ein Verein wählt eilig einen NSDAP-Vorsitzenden, um einem Verbot zuvorzukommen', 1],
        ['Ein Berufsverband schließt jüdische Mitglieder aus, ehe eine Vorschrift es verlangt', 1],
      ],
      'Gleichschaltung meint die Ausrichtung von Staat und Gesellschaft auf die NSDAP. Sie verlief teils durch Gesetze und Gewalt, teils durch eilige Selbstanpassung.',
    ),
    'gleichschaltung',
  ],
])

// ---------------------------------------------------------------------------
// A1.15  NS-Propaganda: Selbstdarstellung, Lenkung, Medien
// ---------------------------------------------------------------------------
const MEDIEN = topic('ns-propaganda', 'NS-Propaganda', [
  [
    'mehrheit-quelle',
    'Bei der Reichstagswahl am 5. März 1933 kamen NSDAP und DNVP zusammen auf knapp 52 Prozent. Zehn Tage später stellte Goebbels der Presse das neue Ministerium vor.',
    source({
      mode: 'evidence',
      question: 'Goebbels am 15. März 1933: Welche Stellen zeigen, dass ihm die Wahlmehrheit nicht genügte?',
      source: original('Joseph Goebbels', 'Rede vor der Presse (15. März 1933)', 1933, 'German History in Documents and Images, nach: Goebbels, Revolution der Deutschen, 1933, S. 135–150'),
      statement: 'Auch die Gegner und Unentschlossenen sollen gewonnen werden.',
      segments: [
        { text: 'Ich glaube nicht, daß wir unser Ziel mit einer 52prozentigen parlamentarischen Mehrheit erreicht haben würden.', evidence: true },
        { text: '[…] dann braucht sie sich nicht der toten Macht der Bajonette zu bedienen, […]' },
        { text: '[…] sondern sie wird ihre nächste Aufgabe darin sehen, die übrigbleibenden 48 Prozent für sich zu gewinnen.', evidence: true },
        { text: 'Denn Propaganda ist nicht Selbstzweck, sondern Mittel zum Zweck.' },
      ],
      solution: 'die Sätze über die unzureichende Mehrheit und das Gewinnen der übrigen 48 Prozent',
      explanation: 'Propaganda sollte aus einer knappen Mehrheit Geschlossenheit machen. Dass daneben Terror herrschte, sagt die Rede nicht; dafür braucht man andere Quellen.',
    }),
    'mehrheit',
  ],
  [
    'goebbels-ziel',
    'Goebbels erläuterte im März 1933 vor Pressevertretern, was das neue Ministerium erreichen solle. Er sprach offen über das Ziel.',
    source({
      mode: 'evidence',
      question: 'Goebbels, Rede vom 15. März 1933: Welche Stellen zeigen, dass er mehr als bloße Duldung des Regimes verlangt?',
      source: original('Joseph Goebbels', 'Rede über die Aufgaben des Ministeriums (15. März 1933)', 1933, 'German History in Documents and Images, nach: Goebbels, Revolution der Deutschen, 1933, S. 135–150'),
      statement: 'Goebbels will innere Überzeugung, nicht nur Hinnahme.',
      segments: [
        { text: 'Es genügt nicht, die Menschen mit unserem Regiment mehr oder weniger auszusöhnen, […]', evidence: true },
        { text: '[…] wir wollen die Menschen so lange bearbeiten, bis sie uns verfallen sind, […]', evidence: true },
        { text: 'Denn Propaganda ist nicht Selbstzweck, sondern Mittel zum Zweck.' },
        { text: 'Die wichtigsten Aufgaben dieses Ministeriums müssen folgende sein: […]' },
      ],
      solution: 'die Sätze über das Nicht-Genügen der Aussöhnung und das „Bearbeiten“',
      explanation: 'Der Anspruch zielt auf Gesinnung. Die Quelle belegt die Absicht der Propaganda, nicht deren Erfolg.',
    }),
    'ziel',
  ],
  [
    'goebbels-rundfunk',
    'Zehn Tage später sprach Goebbels vor Rundfunkverantwortlichen. Er beschrieb, welche Art von Sendungen er erwartete.',
    source({
      mode: 'text',
      question: 'Goebbels, Rede vom 25. März 1933: Welche Sätze nennen das Ziel des Rundfunks, welche eine Methode?',
      source: original('Joseph Goebbels', 'Rede an die Intendanten (25. März 1933)', 1933, 'German History in Documents and Images; Heiber (Hrsg.), Goebbels-Reden'),
      categories: ['Ziel', 'Methode'],
      segments: [
        { text: 'Mit diesem Instrument machen Sie öffentliche Meinung.', category: 'Ziel' },
        { text: 'Machen Sie das gut, dann werden wir das Volk gewinnen, […]', category: 'Ziel' },
        { text: 'Erstes Gesetz: Nur nicht langweilig werden.', category: 'Methode' },
        { text: '[…] interessant, lehrreich, aber nicht belehrend.', category: 'Methode' },
      ],
      solution: 'Sätze 1–2 Ziel, Sätze 3–4 Methode',
      explanation: 'Unterhaltung sollte Politik verpacken. Offene Belehrung galt Goebbels als Gefahr, weil Hörer die Absicht bemerken könnten.',
    }),
    'rundfunk-ziel',
  ],
  [
    'schriftleiter',
    'Das Schriftleitergesetz von 1933 regelte den Beruf des Redakteurs neu. Seit 1934 galt es für die deutschen Zeitungen.',
    source({
      mode: 'evidence',
      question: 'Schriftleitergesetz (§ 14): Welche Stelle erlaubt, fast jede unerwünschte Meinung als verboten zu behandeln?',
      source: original('Reichsregierung', 'Schriftleitergesetz, § 14 (4. Oktober 1933)', 1933, 'Reichsgesetzblatt 1933 I, S. 713'),
      statement: 'Unbestimmte Begriffe geben der Lenkung großen Spielraum.',
      segments: [
        { text: 'Schriftleiter sind in Sonderheit verpflichtet, aus den Zeitungen alles fernzuhalten:' },
        { text: '[…] was geeignet ist, die Kraft des Deutschen Reiches nach außen oder im Innern, den Gemeinschaftswillen des deutschen Volkes, die deutsche Wehrhaftigkeit, Kultur oder Wirtschaft zu schwächen […]', evidence: true },
        { text: '[…] was die Ehre oder das Wohl eines andern widerrechtlich verletzt, seinem Rufe schadet, ihn lächerlich oder verächtlich macht, […]' },
      ],
      solution: 'die Klausel über das Schwächen von Reich und Gemeinschaftswillen',
      explanation: 'Wer entscheidet, was „schwächt“, entscheidet über die Berichterstattung. Die Verantwortung wurde auf die einzelnen Schriftleiter verlagert.',
    }),
    'schriftleiter',
  ],
  [
    'rundfunkverbot',
    'Mit dem Kriegsbeginn 1939 verbot eine Verordnung das Abhören ausländischer Sender. Verstöße kamen vor Sondergerichte.',
    mc(
      'Was zeigt das Abhörverbot von 1939 über die Grenzen der nationalsozialistischen Propaganda?',
      'Das Regime traute der eigenen Überzeugungskraft allein nicht und sicherte sie mit Zwang.',
      [
        'Ausländische Sender waren für Deutsche technisch kaum zu empfangen.',
        'Die Propaganda hatte alle Menschen überzeugt, sodass Strafen entbehrlich waren.',
        'Das Verbot sollte vor allem die Geräte schonen und Strom für die Rüstung sparen.',
      ],
      'Wer alternative Informationen mit Zuchthaus oder Tod bedroht, rechnet mit Zweifeln. Verbot und Lenkung gehörten zusammen.',
    ),
    'abhoerverbot',
  ],
  [
    'werben-zwingen',
    'Goebbels sprach 1933 davon, die Menschen zu gewinnen. Im selben Jahr wurde das Schriftleitergesetz beschlossen.',
    source({
      mode: 'evidence',
      question: 'Goebbels (25. März 1933) und Schriftleitergesetz (§ 14): Welche Stellen setzen auf Anziehung, welche auf Verpflichtung? Markiere in jedem Text die kennzeichnende Stelle.',
      source: original('Joseph Goebbels', 'Rede an die Intendanten (25. März 1933)', 1933, 'German History in Documents and Images; Heiber (Hrsg.), Goebbels-Reden'),
      statement: 'Das Regime will Hörer anziehen und bindet zugleich Journalisten durch Pflichten.',
      segments: [
        { text: 'Gesinnung muß sein, aber Gesinnung braucht nicht Langeweile zu bedeuten.', evidence: true },
        { text: 'Ich halte den Rundfunk für das allermodernste und für das allerwichtigste Massenbeeinflussungsinstrument, […]' },
      ],
      second: {
        source: original('Reichsregierung', 'Schriftleitergesetz, § 14', 1933, 'Reichsgesetzblatt 1933 I, S. 713'),
        segments: [
          { text: 'Schriftleiter sind in Sonderheit verpflichtet, aus den Zeitungen alles fernzuhalten: […]', evidence: true },
          { text: '[…] was gegen die Ehre und Würde eines Deutschen verstößt, […]' },
        ],
      },
      solution: 'die Warnung vor Langeweile und die Verpflichtung der Schriftleiter',
      explanation: 'Unterhaltsame Werbung und rechtlicher Zwang gehörten zusammen. Aus keinem der beiden Texte geht allein hervor, wie das Publikum reagierte.',
    }),
    'werben-zwingen',
  ],
  [
    'sopade-kritik',
    'Die im Exil arbeitende SPD-Führung sammelte heimlich Berichte über die Stimmung in Deutschland, die „Deutschland-Berichte“. Auch die Sicherheitsdienste des Regimes berichteten über die Stimmung.',
    mc(
      'Ein Deutschland-Bericht der Exil-SPD (Sopade) meldet, die Menschen in einem Ort hätten über eine Propagandaschau gespottet. Wie ist das quellenkritisch zu bewerten?',
      'Es belegt Widerspruch an diesem Ort, doch die Berichterstatter hofften auf Ablehnung; Vergleiche sind nötig.',
      [
        'Es belegt, dass die Propaganda im ganzen Reich keinerlei Wirkung auf die Menschen hatte.',
        'Es ist wertlos, weil Gegner des Regimes grundsätzlich nichts Zutreffendes berichten konnten.',
        'Es belegt die Stimmung sicher, weil heimlich gesammelte Berichte unverfälscht sind.',
      ],
      'Standort und Erwartung der Berichtenden prägen, was auffällt. Gewicht gewinnt eine Aussage, wenn unabhängige Quellen, auch des Regimes, Ähnliches melden.',
    ),
    'sopade',
  ],
  [
    'zeitstrahl',
    'Die nationalsozialistische Lenkung der Medien entstand schrittweise: Behörden, Personal und Empfang wurden nacheinander erfasst. Spätere Eingriffe gingen über die ersten noch hinaus.',
    timeline({
      mode: 'place',
      question: 'Lege die Schritte der NS-Medienlenkung auf den Zeitstrahl.',
      axis: { unit: 'date', min: '1933-01-01', max: '1940-01-01', step: 'month' },
      events: [
        { label: 'Propagandaministerium', date: '1933-03', tolerance: 3 },
        { label: 'Schriftleitergesetz gilt', date: '1934-01', tolerance: 4 },
        { label: 'Abhörverbot für Feindsender', date: '1939-09', tolerance: 6 },
      ],
      solution: 'März 1933, Januar 1934 (Inkrafttreten), September 1939',
      explanation: 'Ministerium und Pressegesetz gehörten zum Aufbau im ersten Jahr. Das Abhörverbot kam mit dem Krieg hinzu.',
    }),
  ],
  [
    'selbstbild',
    'Das Regime stellte sich als Einheit von Volk und Führer dar. Bilder von Massen und Einmütigkeit sollten diesen Eindruck stützen.',
    multi(
      'Was spricht dagegen, propagandistische Massenbilder als Beleg für allgemeine Zustimmung zu nehmen? Wähle alle zutreffenden.',
      [
        'Aufnahmen wurden ausgewählt und inszeniert.',
        'Wer fernblieb oder widersprach, riskierte Nachteile.',
        'Kritische Stimmen konnten nicht öffentlich gezeigt werden.',
      ],
      [
        'Auf den Bildern sind sehr viele Menschen gleichzeitig zu sehen.',
        'Die Aufnahmen stammen aus der Zeit selbst und sind scharf belichtet.',
      ],
      'Die Bilder belegen, was gezeigt werden sollte. Über Haltungen der Menschen geben sie nur begrenzt Auskunft.',
    ),
    'massenbild',
  ],
  [
    'grenzen',
    'Forschungen zeigen, dass die Propaganda nicht bei allen gleich wirkte. Auch Berichte der Sicherheitsdienste und der Exil-SPD geben Hinweise auf Zweifel.',
    classify(
      'Was begünstigt die Wirkung nationalsozialistischer Propaganda, was begrenzt sie?',
      ['begünstigt', 'begrenzt'],
      [
        ['Es fehlen öffentlich zugängliche Gegenstimmen', 0],
        ['Sie knüpft an vorhandene Vorurteile an', 0],
        ['Unterhaltung verpackt politische Inhalte', 0],
        ['Eigene Erfahrungen widersprechen den Meldungen', 1],
        ['Kirchliche Bindungen halten eigene Werte wach', 1],
        ['Allzu offene Belehrung weckt Überdruss', 1],
      ],
      'Wirkung hing davon ab, was Menschen erlebten und glaubten. Von totaler Steuerung kann man deshalb nicht ausgehen.',
    ),
    'grenzen',
  ],
  [
    'quellenkritik',
    'Reden, Plakate und Wochenschauen sind Quellen für die Absichten des Regimes. Ihre Aussagen über die Wirklichkeit müssen geprüft werden.',
    classify(
      'Was lässt sich aus einer Propagandarede des NS-Regimes erschließen, was nicht ohne Weiteres?',
      ['erschließbar', 'nicht erschließbar'],
      [
        ['Welches Selbstbild das Regime zeigen wollte', 0],
        ['Welche Feindbilder verwendet wurden', 0],
        ['Welche Ziele der Redner öffentlich nannte', 0],
        ['Wie die Zuhörer die Rede tatsächlich verstanden', 1],
        ['Ob die angeführten Zahlen zutrafen', 1],
        ['Wie viele Menschen insgeheim widersprachen', 1],
      ],
      'Eine Quelle antwortet auf manche Fragen und auf andere nicht. Für die Wirkung braucht man weitere Zeugnisse.',
    ),
  ],
  [
    'sprache',
    'Die Propaganda verwendete wiederkehrende Sprachmuster. Sie erzeugten Gemeinschaft und grenzten Gegner aus.',
    match(
      'NS-Sprache: Ordne jedem Ausdruck die Funktion zu, die er in der Propaganda erfüllte.',
      [
        ['„Volksgemeinschaft“', 'Einheit versprechen und Ausgeschlossene benennen'],
        ['„Führer“', 'Gefolgschaft statt Mitbestimmung nahelegen'],
        ['„Volksschädling“', 'Menschen als Gefahr abwerten'],
        ['„Kampfzeit“', 'die Jahre vor 1933 heldenhaft deuten'],
      ],
      'zur offenen Debatte über Alternativen einladen',
      'Die Wörter deuten Wirklichkeit, bevor jemand prüft. Deshalb sollte man sie als Begriffe des Regimes kennzeichnen.',
    ),
  ],
  [
    'wirkung-quellen',
    'Was Propaganda zeigen sollte und was sie bewirkte, sind verschiedene Fragen. Für die zweite braucht man Zeugnisse über das Publikum.',
    classify(
      'Untersucht werden soll, wie NS-Propaganda bei den Menschen ankam. Welche Quellen geben darüber Hinweise, welche zeigen vor allem die Absicht?',
      ['Wirkung', 'Absicht'],
      [
        ['Heimlich geführte Tagebücher aus den 1930er Jahren', 0],
        ['Stimmungsberichte des Sicherheitsdienstes', 0],
        ['Deutschland-Berichte der Exil-SPD', 0],
        ['Reden von Goebbels über seine Ziele', 1],
        ['Drehbuch eines Parteitagsfilms', 1],
        ['Presseanweisungen des Ministeriums', 1],
      ],
      'Auch die Quellen zur Wirkung haben Grenzen: Tagebücher sind Einzelstimmen, Berichte folgen den Interessen ihrer Verfasser.',
    ),
    'wirkung-quellen',
  ],
  [
    'radio-schluss',
    'Geräte wie der „Volksempfänger“ machten den Rundfunk für viele Haushalte erschwinglich. Aus der Verbreitung einer Technik folgt noch nicht, was ihre Nutzer dachten.',
    mc(
      'Erfundenes Referat (2026): „Weil viele Haushalte ein Radio hatten, waren die Deutschen von der Propaganda überzeugt.“ Welcher Einwand trifft?',
      'Reichweite ist nicht Wirkung: Empfang sagt nichts darüber, ob Hörer glaubten, was sie hörten.',
      [
        'Die Folgerung wäre richtig, wenn nahezu jeder Haushalt ein Gerät besessen hätte.',
        'Entscheidend ist allein, wie viele Sendestunden auf politische Reden entfielen.',
        'Das Radio wirkte ausschließlich bei Menschen, die schon vorher die NSDAP gewählt hatten.',
      ],
      'Zwischen Senden und Überzeugen liegen Abschalten, Überhören, Zweifel und Zustimmung. Belege zur Wirkung müssen vom Publikum stammen.',
    ),
    'reichweite',
  ],
])

export const GESCHICHTE_OS_LK11_LB1B_GENERATORS: Record<string, Topic['generate']> = {
  'ge-lk11-lb1-religion': RELIGION,
  'ge-lk11-lb1-kultur': KULTUR,
  'ge-lk11-lb1-zaesur': ZAESUR,
  'ge-lk11-lb1-urteil': URTEIL,
  'ge-lk11-lb1-regional': REGIONAL,
  'ge-lk11-lb1-methoden': METHODEN,
  'ge-lk11-lb1-quellen': QUELLEN,
  'ge-lk11-lb1-medien': MEDIEN,
}
