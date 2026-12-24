/**
 * Geschichte Oberstufe, Leistungskurs 11, LB1 Teil 4 (DDR, Diktaturvergleich) und Wahlbereiche (Paket OS P8).
 * Füllung der leeren Themen und Neu-Kopien zu „Frauen“ und „Juden“. Die Originale bleiben unverändert.
 * Übersetzungen (kind 'translation') sind eigene Übertragungen, die Fundstelle steht in `reference`.
 * Belege: docs/lehrplan-mapping/geschichte-belege-os8.md.
 */
import type { Rng } from '../lib/rng'
import { bioFw, classifySlotsTask, matchTermsTask, shuffleChoices, sortChronologyTask } from './biologieHelpers'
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
    const dedupeKey = `ge:lk:os8:${name}:${key}`
    const facts = fact ? [fact].flat().map((f) => `ge:lk:os8:fakt:${f}`) : []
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
const map = (input: Parameters<typeof historyMapTask>[0]): Build => () => historyMapTask(input)
const source = (input: SourceAnalysisTaskInput): Build => () => sourceAnalysisTask(input)
const scheme = (input: ConstitutionTaskInput): Build => () => constitutionTask(input)

const original = (author: string, title: string, year: number, reference: string) => ({
  author,
  title,
  year,
  reference,
  kind: 'original' as const,
})

/** Eigene Übersetzung; `reference` nennt die Originalstelle. */
const translated = (author: string, title: string, year: number, reference: string) => ({
  author,
  title,
  year,
  reference: `eigene Übersetzung; ${reference}`,
  kind: 'translation' as const,
})

const DDR_1949 = 'Verfassung der DDR vom 7. Oktober 1949, documentArchiv.de'

// ---------------------------------------------------------------------------
// A  DDR-Gründung 1945–1950
// ---------------------------------------------------------------------------
const MACHT = topic('gruendung', 'Gründung der DDR', [
  [
    'kpd-1945',
    'Die KPD veröffentlichte ihren Aufruf wenige Wochen nach Kriegsende in der sowjetischen Besatzungszone. Ihre Führung war zuvor aus dem Moskauer Exil zurückgekehrt.',
    source({
      mode: 'text',
      question: 'Aufruf der KPD vom 11. Juni 1945: Welche Stellen grenzen sich vom sowjetischen Modell ab, welche kündigen Eingriffe in die Eigentumsordnung an?',
      source: original('Zentralkomitee der KPD', 'Aufruf an das deutsche Volk (Auszüge)', 1945, 'German History in Documents and Images, Dokument 2992'),
      categories: ['grenzt ab', 'greift ein'],
      segments: [
        { text: 'Wir sind der Auffassung, daß der Weg, Deutschland das Sowjetsystem aufzuzwingen, falsch wäre, […]', category: 'grenzt ab' },
        { text: 'Wir sind vielmehr der Auffassung, daß die entscheidenden Interessen des deutschen Volkes […] für Deutschland einen anderen Weg vorschreiben, und zwar den Weg der Aufrichtung eines antifaschistischen, demokratischen Regimes, einer parlamentarisch-demokratischen Republik […].', category: 'grenzt ab' },
        { text: 'Enteignung des gesamten Vermögens der Nazibonzen und Kriegsverbrecher.', category: 'greift ein' },
        { text: 'Liquidierung des Großgrundbesitzes, der großen Güter der Junker, Grafen und Fürsten […].', category: 'greift ein' },
        { text: 'Friedliches und gutnachbarliches Zusammenleben mit den anderen Völkern.' },
        { text: 'Anerkennung der Pflicht zur Wiedergutmachung für die durch die Hitleraggression den andern Völkern zugefügten Schäden.' },
      ],
      solution: 'Abgrenzung: die beiden Sätze zum anderen Weg; Eingriff: Enteignung und Großgrundbesitz',
      explanation: 'Der Aufruf klingt parlamentarisch und gemäßigt. Gleichzeitig kündigt er mit der Enteignung von Vermögen und Großgrundbesitz tiefe Eingriffe an.',
    }),
    'kpd',
  ],
  [
    'sed-weg',
    'Im April 1946 vereinigten sich in der sowjetischen Zone KPD und SPD zur SED. Viele Sozialdemokraten standen unter erheblichem Druck.',
    source({
      mode: 'evidence',
      question: 'Leitfrage: Welche Stelle aus den SED-Grundsätzen von 1946 behält der Partei vor, den demokratischen Weg zu verlassen?',
      source: original('Sozialistische Einheitspartei Deutschlands', 'Grundsätze und Ziele (Auszug)', 1946, 'German History in Documents and Images, Dokument 2989'),
      statement: 'Die Zusage des demokratischen Wegs steht unter einem Vorbehalt.',
      segments: [
        { text: 'Die Sozialistische Einheitspartei Deutschlands kämpft um diesen neuen Staat auf dem Boden der demokratischen Republik.' },
        { text: 'Die Sozialistische Einheitspartei Deutschlands erstrebt den demokratischen Weg zum Sozialismus;' },
        { text: 'sie wird aber zu revolutionären Mitteln greifen, wenn die kapitalistische Klasse den Boden der Demokratie verläßt.', evidence: true },
        { text: 'Die grundlegende Voraussetzung zur Errichtung der sozialistischen Gesellschaftsordnung ist die Eroberung der politischen Macht durch die Arbeiterklasse.' },
      ],
      solution: 'Der Satz über die revolutionären Mittel',
      explanation: 'Wann der „Boden der Demokratie“ verlassen ist, sollte die Partei selbst beurteilen. Der Vorbehalt ließ sich deshalb weit auslegen.',
    }),
    'sed46',
  ],
  [
    'berlin-wahl',
    'Im Oktober 1946 wählte Berlin zum letzten Mal bis 1990 gemeinsam eine Stadtverordnetenversammlung. Die Wahl zeigt, wie sich die Stimmen verteilten, wenn mehrere Parteien nebeneinander antreten konnten.',
    bar({
      question: 'Berliner Stadtverordnetenwahl 1946, in allen vier Sektoren mit SPD und SED nebeneinander: SPD 48,7 %, CDU 22,2 %, SED 19,8 %, LDP 9,3 %. Runde auf volle fünf Prozent und baue das Säulendiagramm.',
      categories: ['SPD', 'CDU', 'SED', 'LDP'],
      data: [50, 20, 20, 10],
      yMax: 60,
      step: 5,
      yLabel: 'Stimmen in Prozent',
      solution: 'SPD 50 %, CDU 20 %, SED 20 %, LDP 10 %',
      explanation: 'Wo die SPD selbstständig antreten konnte, lag sie weit vor der SED. Die Einheitspartei erhielt nur etwa ein Fünftel der Stimmen.',
    }),
    'berlinwahl',
  ],
  [
    'berlin-wahl-urteil',
    'Bei der Berliner Wahl im Oktober 1946 erhielt die SPD fast die Hälfte der Stimmen, die neu gebildete SED rund ein Fünftel. Die Wahl fand unter Aufsicht aller vier Besatzungsmächte statt.',
    mc(
      'Bei der Wahl 1946 traten in ganz Berlin SPD und SED nebeneinander an: SPD 48,7 %, SED 19,8 %. Welches Urteil über die Vereinigung von KPD und SPD stützt das am ehesten?',
      'Unter freieren Bedingungen war eine eigenständige Sozialdemokratie deutlich stärker als die Einheitspartei',
      [
        'Die Mehrheit der Berliner lehnte damals auch die Ziele der Sozialdemokratie zur Wirtschaftsordnung ab',
        'Die Sozialdemokraten der gesamten Sowjetzone hätten sich geschlossen gegen die Vereinigung entschieden',
        'Die SED verlor vor allem deshalb, weil sie in den westlichen Sektoren nicht zur Wahl stand',
      ],
      'Die Zahlen gelten für Berlin und zeigen die Stärke der SPD im Wettbewerb. Auf jeden einzelnen Sozialdemokraten der Zone lässt sich daraus nicht schließen.',
    ),
    'berlinwahl',
  ],
  [
    'verfassung-versprechen',
    'Die erste Verfassung der DDR knüpfte in vielem an die Weimarer Reichsverfassung an. Einige Bestimmungen ließen sich aber gegen Kritiker wenden.',
    source({
      mode: 'text',
      question: 'DDR-Verfassung von 1949: Welche Stellen sichern Wahlen und Mandat wie in einer parlamentarischen Demokratie, welche erlaubt den Ausschluss von Personen vom Wahlrecht?',
      source: original('Provisorische Volkskammer', 'Verfassung der DDR, Art. 2, 6, 51 (Auszüge)', 1949, DDR_1949),
      categories: ['parlamentarisch', 'schließt aus'],
      segments: [
        { text: 'Die Abgeordneten werden in allgemeiner, gleicher, unmittelbarer und geheimer Wahl nach den Grundsätzen des Verhältniswahlrechtes auf die Dauer von vier Jahren gewählt.', category: 'parlamentarisch' },
        { text: 'Die Hauptstadt der Republik ist Berlin.' },
        { text: 'Sie sind nur ihrem Gewissen unterworfen und an Aufträge nicht gebunden.', category: 'parlamentarisch' },
        { text: 'Alle Bürger sind vor dem Gesetz gleichberechtigt.' },
        { text: 'Wer wegen Begehung dieser Verbrechen bestraft ist, […] verliert das Recht zu wählen und gewählt zu werden.', category: 'schließt aus' },
      ],
      solution: 'Parlamentarisch: Wahlgrundsätze und freies Mandat; Ausschluss: Verlust des Wahlrechts',
      explanation: 'Mit „diesen Verbrechen“ meint Artikel 6 unter anderem die unbestimmte „Boykotthetze“. So konnte eine Verurteilung Gegner politisch ausschalten.',
    }),
    'art6',
  ],
  [
    'regierungsbildung',
    'Die Verfassung von 1949 regelte die Regierungsbildung anders als das Grundgesetz. Die Regierung war nicht einfach die Sache einer Mehrheit gegen eine Opposition.',
    source({
      mode: 'evidence',
      question: 'Leitfrage: Welche Stellen in Artikel 92 sorgen dafür, dass größere Fraktionen mitregieren, statt eine Opposition zu bilden?',
      source: original('Provisorische Volkskammer', 'Verfassung der DDR, Art. 92 (Auszug)', 1949, DDR_1949),
      statement: 'Die Verfassung baut größere Fraktionen in die Regierung ein.',
      segments: [
        { text: 'Die stärkste Fraktion der Volkskammer benennt den Ministerpräsidenten; er bildet die Regierung.' },
        { text: 'Alle Fraktionen, soweit sie mindestens 40 Mitglieder haben, sind im Verhältnis zu ihrer Stärke durch Minister oder Staatssekretäre vertreten.', evidence: true },
        { text: 'Schließt sich eine Fraktion aus, so findet die Regierungsbildung ohne sie statt.' },
        { text: 'Die Minister sollen Abgeordnete der Volkskammer sein.' },
        { text: 'Die Volkskammer bestätigt die Regierung und billigt das von ihr vorgelegte Programm.' },
      ],
      solution: 'Der Satz über die Vertretung aller Fraktionen ab 40 Mitgliedern',
      explanation: 'Das Blockprinzip stand damit teilweise in der Verfassung selbst. Wer mitregierte, konnte kaum zugleich als Opposition auftreten.',
    }),
    'art92',
  ],
  [
    'blockschema',
    'In der DDR bestanden neben der SED weitere Parteien wie CDU und LDPD. Sie arbeiteten mit der SED in einem gemeinsamen Block zusammen.',
    scheme({
      mode: 'classify',
      scheme: {
        title: 'DDR 1949/50 (vereinfacht)',
        year: '1950',
        boxes: [
          { id: 'sed', label: 'SED', row: 0, col: 1 },
          { id: 'block', label: 'Block-|parteien', row: 0, col: 2 },
          { id: 'kammer', label: 'Volks-|kammer', row: 1, col: 1 },
          { id: 'regierung', label: 'Regierung', row: 2, col: 1 },
          { id: 'waehler', label: 'Wahl-|berechtigte', row: 1, col: 0, group: true },
        ],
        relations: [
          { from: 'waehler', to: 'kammer', kind: 'waehlt' },
          { from: 'kammer', to: 'regierung', kind: 'waehlt' },
        ],
      },
      categories: ['Verfassungs-Organ', 'Parteien'],
      answers: { sed: 'Parteien', block: 'Parteien', kammer: 'Verfassungs-Organ', regierung: 'Verfassungs-Organ', waehler: 'keine' },
      question: 'DDR 1950: Welche Kästen sind Staatsorgane der Verfassung, welche sind Parteien? Die Wahlberechtigten gehören zu keiner der beiden Gruppen und bleiben frei.',
      solution: 'Staatsorgane: Volkskammer und Regierung; Parteien: SED und Blockparteien',
      explanation: 'Das Schema der Verfassung kennt Wahl und Regierung. Die wirkliche Macht lag bei der SED, die in diesem Aufbau als Partei außerhalb der Organe stand.',
    }),
  ],
  [
    'etappen',
    'Zwischen Kriegsende und erster Volkskammerwahl veränderte sich das Parteiensystem der Sowjetzone Schritt für Schritt. Am Ende stand eine Liste, auf der die Mandate vorab verteilt waren.',
    timeline({
      mode: 'place',
      axis: { min: 1944, max: 1952, tickStep: 2 },
      events: [
        { label: 'SED entsteht aus KPD und SPD', year: 1946, tolerance: 0 },
        { label: 'SED wird „Partei neuen Typs“', year: 1949, tolerance: 0 },
        { label: 'Erste Wahl zur Volkskammer', year: 1950, tolerance: 0 },
        { label: 'Parteien werden wieder zugelassen', year: 1945, tolerance: 0 },
      ],
      question: 'Vom Neubeginn zur Alleinherrschaft in der Sowjetzone: Lege die Schritte auf den Zeitstrahl.',
      solution: 'Zulassung 1945, Vereinigung 1946, „Partei neuen Typs“ 1949, Volkskammerwahl 1950',
      explanation: 'Die SED wandelte sich Anfang 1949 nach sowjetischem Vorbild, noch bevor im Oktober die DDR gegründet wurde.',
    }),
    'etappen',
  ],
  [
    'legitimation',
    'Jede Herrschaft versucht sich zu rechtfertigen. Die Führung der DDR verwies dafür auf unterschiedliche Gründe.',
    match(
      'Womit begründete die SED-Führung 1949/50 den neuen Staat? Ordne jedem Argument zu, was man dagegen prüfen muss.',
      [
        ['Bruch mit dem Nationalsozialismus', 'ob unter diesem Etikett auch Gegner der SED verfolgt wurden'],
        ['Wahlen und Volksvertretung', 'ob die Wählenden zwischen Listen entscheiden konnten'],
        ['Einsatz für die deutsche Einheit', 'ob der Kurs die Teilung nicht selbst vertiefte'],
      ],
      'ob die Wirtschaft des Westens schon 1950 schneller wuchs',
      'Zu jedem Anspruch gehört eine passende Gegenprobe. Wachstumszahlen des Westens prüfen keines der drei Argumente.',
    ),
  ],
  [
    'forschung-weg',
    'Ob die Teilung und der Weg zur SED-Diktatur 1945 bereits feststanden, ist in der Forschung diskutiert worden. Entscheidend ist, welche Befunde aus welchem Jahr stammen.',
    mc(
      'Eine These lautet: „1945 war der Weg zur SED-Diktatur noch offen.“ Welcher Befund spricht am stärksten dagegen?',
      'Kommunisten aus dem Moskauer Exil besetzten von Beginn an mit Hilfe der Besatzungsmacht Schlüsselstellen',
      [
        'Die KPD erklärte im Juni 1945, das Sowjetsystem solle Deutschland nicht aufgezwungen werden',
        'Neben der KPD wurden 1945 auch SPD, CDU und LDPD in der sowjetischen Zone zugelassen',
        'Die erste Verfassung der DDR übernahm 1949 viele Formen der Weimarer Reichsverfassung',
      ],
      'Die drei anderen Befunde stützen eher den Eindruck von Offenheit oder betreffen nur Formen. Die Besetzung der Schlüsselstellen verschob die Machtverhältnisse von Anfang an.',
    ),
    'offen',
  ],
  [
    'kontext-westen',
    'Im Mai 1949 trat im Westen das Grundgesetz in Kraft, im September wurde die Bundesregierung gebildet. Die DDR folgte im Oktober.',
    multi(
      'Was spricht gegen die SED-Darstellung, die DDR sei nur eine Antwort auf die westdeutsche Staatsgründung gewesen? Wähle beide Befunde.',
      ['Die Umgestaltung von Parteien und Wirtschaft begann schon ab 1945', 'Der Umbau der SED zur Kaderpartei lief vor dem Oktober 1949'],
      ['Die Bundesrepublik entstand einige Monate vor der DDR', 'Die Westmächte genehmigten das Grundgesetz im Mai 1949'],
      'Die zeitliche Reihenfolge der Staatsgründungen stimmt. Die Weichen für die Ordnung der Zone waren aber schon vorher gestellt.',
    ),
    'offen',
  ],
  [
    'sed-ziele',
    'Die Grundsätze der SED von 1946 bestehen aus Forderungen für die Gegenwart und einem zweiten Teil über den Sozialismus. Beide Teile sind verschieden weitreichend.',
    source({
      mode: 'text',
      question: 'SED-Grundsätze 1946: Ordne die Sätze danach, ob sie ein Nahziel oder das Endziel einer neuen Gesellschaftsordnung beschreiben.',
      source: original('Sozialistische Einheitspartei Deutschlands', 'Grundsätze und Ziele (Auszüge)', 1946, 'German History in Documents and Images, Dokument 2989'),
      categories: ['Nahziel', 'Endziel'],
      segments: [
        { text: 'Sicherung des Koalitions-, Streik- und Tarifrechtes.', category: 'Nahziel' },
        { text: 'Herstellung der Einheit Deutschlands als antifaschistische, parlamentarisch-demokratische Republik, Bildung einer Zentralregierung durch die antifaschistisch-demokratischen Parteien.', category: 'Nahziel' },
        { text: 'Von allen Schichten des deutschen Volkes haben die Werktätigen das größte Leid, die größten Lasten getragen.' },
        { text: 'Die Sozialistische Einheitspartei Deutschlands kämpft für die Verwandlung des kapitalistischen Eigentums an den Produktionsmitteln in gesellschaftliches Eigentum, […].', category: 'Endziel' },
        { text: 'Die grundlegende Voraussetzung zur Errichtung der sozialistischen Gesellschaftsordnung ist die Eroberung der politischen Macht durch die Arbeiterklasse.', category: 'Endziel' },
      ],
      solution: 'Nahziel: Streikrecht und Einheit als Republik; Endziel: gesellschaftliches Eigentum und politische Macht der Arbeiterklasse',
      explanation: 'Die Nahziele sprachen auch Sozialdemokraten und Bürgerliche an. Das Endziel verlangte eine andere Eigentums- und Machtordnung.',
    }),
    'sed46',
  ],
  [
    'ursache-wirkung',
    'Die Machtbildung in der Sowjetzone beruhte auf mehreren Mitteln. Recht, Organisation und Besatzungsmacht griffen ineinander.',
    cause(
      'Aufbau der SED-Herrschaft 1945–1950: Verbinde jedes Mittel mit seiner Folge.',
      [
        ['Bodenreform enteignet große Güter', 'Eine soziale Gruppe verliert ihre wirtschaftliche Grundlage'],
        ['Parteien werden in einen Block eingebunden', 'Gegen die SED gibt es kaum offene Gegenstimmen'],
        ['Die SED führt Parteisäuberungen durch', 'Abweichende Sozialdemokraten werden verdrängt'],
        ['Die Besatzungsmacht greift in Personalfragen ein', 'Unbequeme Politiker anderer Parteien verlieren ihr Amt'],
      ],
      'Die Mittel wirkten zusammen: Eigentum, Organisation und Personal wurden umgestaltet, lange bevor die Verfassung galt.',
    ),
  ],
  [
    'demokratiebegriff',
    'Die SED nannte die DDR eine Demokratie. Die Verfassung von 1949 versprach manches, was zu einer Demokratie gehört, ordnete die Staatsorgane aber anders als das Grundgesetz.',
    classify(
      'DDR-Verfassung von 1949, gemessen an einer pluralistischen Demokratie: Was sagt ihr Text zu, was sieht er nicht vor?',
      ['zugesagt', 'nicht vorgesehen'],
      [
        ['Geheime Wahl der Volkskammer', 0],
        ['Recht, die Meinung frei zu äußern', 0],
        ['Ein vom Parlament unabhängiges Verfassungsgericht', 1],
        ['Eine Teilung der Gewalten, die das Parlament begrenzt', 1],
      ],
      'Der Text sagte geheime Wahl und Freiheitsrechte zu. Die Volkskammer galt aber als höchstes Organ, über die Verfassungsmäßigkeit von Gesetzen hatte sie nach Prüfung durch einen Ausschuss selbst das letzte Wort.',
    ),
  ],
])

// ---------------------------------------------------------------------------
// B  SED-Herrschaft und MfS
// ---------------------------------------------------------------------------
const TECHNIK = topic('apparat', 'Ministerium für Staatssicherheit', [
  [
    'art1-art47',
    'Die Verfassung von 1968 beschrieb den Staat neu. Ihre Fassung von 1974 galt bis zum Ende der DDR weiter, bis sie im Herbst 1989 geändert wurde.',
    source({
      mode: 'text',
      question: 'Verfassung der DDR (Fassung 1974): Welche Stellen legen fest, wer führt, welche nennen die Volksvertretung als Trägerin der Staatsgewalt?',
      source: original('Volkskammer der DDR', 'Verfassung, Art. 1, 47 und 48 (Auszüge)', 1974, 'verfassungen.de, DDR-Verfassung in der Fassung von 1974'),
      categories: ['Führung', 'Volksvertretung'],
      segments: [
        { text: 'Sie ist die politische Organisation der Werktätigen in Stadt und Land unter der Führung der Arbeiterklasse und ihrer marxistisch-leninistischen Partei.', category: 'Führung' },
        { text: 'Die Souveränität des werktätigen Volkes, verwirklicht auf der Grundlage des demokratischen Zentralismus, ist das tragende Prinzip des Staatsaufbaus.' },
        { text: 'Die Volkskammer ist das oberste staatliche Machtorgan der Deutschen Demokratischen Republik.', category: 'Volksvertretung' },
        { text: 'Die Hauptstadt der Deutschen Demokratischen Republik ist Berlin.' },
      ],
      solution: 'Führung: Art. 1; Volksvertretung: Art. 48',
      explanation: 'Beide Sätze stehen in derselben Verfassung. Weil Artikel 1 der Partei die Führung zusprach, war die Volkskammer als oberstes Organ in der Praxis von ihr abhängig.',
    }),
    'art1',
  ],
  [
    'art31-post',
    'Die Verfassung der DDR enthielt Grundrechte wie das Post- und Fernmeldegeheimnis. Das MfS öffnete dennoch massenhaft Briefsendungen.',
    source({
      mode: 'evidence',
      question: 'Leitfrage: Welche Stelle in Artikel 31 öffnet Eingriffen in das Post- und Fernmeldegeheimnis die Tür?',
      source: original('Volkskammer der DDR', 'Verfassung, Art. 31', 1974, 'documentArchiv.de, DDR-Verfassung 1968/1974'),
      statement: 'Das Grundrecht kann mit Verweis auf den Staat eingeschränkt werden.',
      segments: [
        { text: 'Post- und Fernmeldegeheimnis sind unverletzbar.' },
        { text: 'Sie dürfen nur auf gesetzlicher Grundlage eingeschränkt werden,' },
        { text: 'wenn es die Sicherheit des sozialistischen Staates oder eine strafrechtliche Verfolgung erfordern.', evidence: true },
      ],
      solution: 'Der Vorbehalt der Staatssicherheit und der Strafverfolgung',
      explanation: 'Was die „Sicherheit des sozialistischen Staates“ erforderte, legten Partei und Apparat selbst aus. Ein Gericht, das diese Auslegung wirksam überprüfte, gab es nicht.',
    }),
    'art31',
  ],
  [
    'art28-versammlung',
    'Die Verfassung von 1974 nannte auch die Versammlungsfreiheit und das Recht, sich zu vereinigen. Unabhängige Gruppen hatten es in der DDR dennoch schwer.',
    source({
      mode: 'evidence',
      question: 'DDR-Verfassung von 1974: Welche Stellen binden Versammlung und Vereinigung an die Ziele des Staates?',
      source: original('Volkskammer der DDR', 'Verfassung, Art. 28 Abs. 1 und Art. 29 (Auszüge)', 1974, 'verfassungen.de, DDR-Verfassung in der Fassung von 1974'),
      statement: 'Beide Freiheiten gelten nur in einem vorgegebenen Rahmen.',
      segments: [
        { text: 'Alle Bürger haben das Recht, sich' },
        { text: 'im Rahmen der Grundsätze und Ziele der Verfassung', evidence: true },
        { text: 'friedlich zu versammeln.' },
        { text: 'Die Bürger der Deutschen Demokratischen Republik haben das Recht auf Vereinigung, um durch gemeinsames Handeln in politischen Parteien, gesellschaftlichen Organisationen, Vereinigungen und Kollektiven ihre Interessen' },
        { text: 'in Übereinstimmung mit den Grundsätzen und Zielen der Verfassung', evidence: true },
        { text: 'zu verwirklichen.' },
      ],
      solution: '„im Rahmen der Grundsätze und Ziele“ und „in Übereinstimmung mit den Grundsätzen und Zielen der Verfassung“',
      explanation: 'Zu den Zielen der Verfassung gehörte die Führung durch die SED. Eine Versammlung oder Gruppe gegen diese Führung ließ sich so nicht auf die Grundrechte stützen.',
    }),
    'art28',
  ],
  [
    'partei-schema',
    'Die SED war nach dem Prinzip des demokratischen Zentralismus aufgebaut. Satzung und gelebte Praxis fielen dabei weit auseinander.',
    scheme({
      mode: 'arrows',
      scheme: {
        title: 'SED und Staat (vereinfacht)',
        year: '1980er',
        boxes: [
          { id: 'pt', label: 'Parteitag', row: 2, col: 0 },
          { id: 'zk', label: 'Zentral-|komitee', row: 1, col: 0 },
          { id: 'pb', label: 'Politbüro', row: 0, col: 1 },
          { id: 'mr', label: 'Minister-|rat', row: 1, col: 2 },
          { id: 'mfs', label: 'MfS', row: 2, col: 2 },
        ],
        relations: [
          { from: 'pt', to: 'zk', kind: 'waehlt', missing: true },
          { from: 'zk', to: 'pb', kind: 'waehlt', missing: true },
          { from: 'pb', to: 'mr', kind: 'weist', missing: true },
          { from: 'pb', to: 'mfs', kind: 'weist', missing: true },
        ],
      },
      kinds: ['waehlt', 'weist', 'kontrolliert'],
      question: 'Parteiherrschaft in der DDR: Ergänze, wer formal wählte und wer wem Weisungen gab.',
      solution: 'Parteitag wählt das ZK, das ZK wählt das Politbüro, das Politbüro weist Ministerrat und MfS an',
      explanation: 'Die Wahlen innerhalb der Partei hatten kaum Alternativen. Entschieden wurde im Politbüro; auch die Regierung und das MfS folgten seinen Vorgaben.',
    }),
    'aufbau',
  ],
  [
    'mitarbeiter',
    'Das MfS wuchs über Jahrzehnte stark, auch in Zeiten ohne offene Proteste. Neben den Hauptamtlichen arbeitete es mit inoffiziellen Mitarbeitern.',
    bar({
      question: 'Hauptamtliche Mitarbeiter des MfS der DDR: 1965 rund 29.100, 1973 rund 52.700, 1989 rund 91.000. Runde auf volle Zehntausend und baue das Säulendiagramm.',
      categories: ['1965', '1973', '1989'],
      data: [30, 50, 90],
      yMax: 100,
      step: 10,
      yLabel: 'Personen in Tausend',
      solution: '1965: 30 Tausend, 1973: 50 Tausend, 1989: 90 Tausend',
      explanation: 'Der Apparat wuchs auch in den Jahren der Entspannung weiter. Die Führung hielt mehr Kontakte nach Westen für ein Sicherheitsrisiko und baute die Überwachung aus.',
    }),
    'zahlen',
  ],
  [
    'wachstum-erklaeren',
    '1972 schlossen die beiden deutschen Staaten einen Grundlagenvertrag, und mehr Menschen aus dem Westen durften einreisen. Die Forschung hat untersucht, wie sich das MfS in dieser Zeit entwickelte.',
    mc(
      'Das Ministerium für Staatssicherheit der DDR wuchs gerade in der Zeit der Entspannung zwischen Ost und West stark. Welche Erklärung passt am besten zu diesem Befund?',
      'Mehr Kontakte nach Westen galten der Führung als Risiko, das sie durch mehr Überwachung ausgleichen wollte',
      [
        'Die Entspannung brachte so viele offene Aufstände, dass die Volkspolizei dafür nicht mehr ausreichte',
        'Der Grundlagenvertrag verpflichtete die DDR dazu, Besucher aus dem Westen durch Beamte zu begleiten',
        'Mit der Anerkennung durch viele Staaten übernahm das MfS die Aufgaben der bisherigen Grenztruppen',
      ],
      'Die Öffnung nach außen sollte im Innern folgenlos bleiben. Die anderen Erklärungen nennen Aufstände, Pflichten oder Aufgabenwechsel, die es so nicht gab.',
    ),
    'zahlen',
  ],
  [
    'vergleich-begriffe',
    'Die Forschung beschreibt die Herrschaft der SED mit verschiedenen Begriffen. Sie legen jeweils Gewicht auf eine andere Seite der Macht.',
    match(
      'Wer herrschte in der DDR? Ordne jeder Deutung den Befund zu, auf den sie sich vor allem stützt.',
      [
        ['Parteiherrschaft', 'Das MfS verstand sich als „Schild und Schwert“ der SED'],
        ['Überwachungsstaat', 'Ein dichtes Netz von Spitzeln reichte in Betriebe und Wohnhäuser'],
        ['Konsensdiktatur', 'Viele machten mit und erhielten dafür Sicherheit und Aufstieg'],
      ],
      'Die Gerichte hoben regelmäßig Entscheidungen der Parteiführung auf',
      'Die Deutungen schließen sich nicht aus. Ein unabhängiges Gericht gegen die Parteiführung gab es in der DDR dagegen nicht.',
    ),
  ],
  [
    'partei-oder-stasi',
    'Nach 1990 wurde die DDR oft vor allem als „Stasi-Staat“ erinnert. Historiker haben darauf hingewiesen, wem das MfS unterstand.',
    mc(
      'Die DDR wird oft „Stasi-Staat“ genannt. Welcher Einwand trifft diese Bezeichnung am besten?',
      'Das MfS handelte als Werkzeug der SED, die Richtung und Ziele seiner Arbeit vorgab',
      [
        'Das MfS war vor allem für Spionage im Ausland zuständig und überwachte die eigene Bevölkerung kaum',
        'Das MfS war eine Behörde des Ministerrats, die unabhängig von den Vorgaben der SED arbeitete',
        'Das MfS wurde erst in den letzten Jahren der DDR groß genug, um im Alltag eine Rolle zu spielen',
      ],
      'Die Bezeichnung lässt leicht vergessen, wer die Verantwortung trug. Das MfS war wichtig, aber es herrschte nicht an der Stelle der Partei.',
    ),
    'partei',
  ],
  [
    'mittel',
    'Herrschaft stützte sich auf mehr als Verhaftungen. Auch Posten, Studienplätze und Reisen konnten als Mittel dienen.',
    classify(
      'DDR: Wirkte das Mittel vor allem über Zwang und Überwachung oder über Auswahl und Belohnung?',
      ['Überwachung', 'Auswahl'],
      [
        ['Briefe werden heimlich geöffnet', 0],
        ['Ein Spitzel berichtet aus dem Freundeskreis', 0],
        ['Leitende Posten vergibt die Partei nach Liste', 1],
        ['Einen Studienplatz erhält, wer sich anpasst', 1],
      ],
      'Die Besetzung wichtiger Stellen durch die Partei nennt man Nomenklatura. Sie band Menschen ohne sichtbaren Zwang.',
    ),
    'nomenklatura',
  ],
  [
    'nomenklatura',
    'In der DDR entschieden Parteigremien über die Besetzung wichtiger Posten in Staat, Wirtschaft und Kultur. Die Listen dieser Posten waren nicht öffentlich.',
    mc(
      'Die SED entschied über die Besetzung leitender Posten. Warum festigte das ihre Herrschaft, auch ohne offene Gewalt?',
      'Wer aufsteigen wollte, musste sich der Partei als zuverlässig zeigen und war auf ihr Vertrauen angewiesen',
      [
        'Leitende Posten wurden in geheimer Wahl von den Beschäftigten der jeweiligen Betriebe vergeben',
        'Die Partei besetzte Ehrenämter und überließ die fachliche Leitung unabhängigen Berufsverbänden',
        'Wer einen Posten erhielt, durfte ihn auch gegen den Willen der Partei auf Lebenszeit behalten',
      ],
      'Abhängigkeit erzeugte Anpassung. Gleichzeitig entstand eine Führungsschicht, die der Partei verbunden war.',
    ),
    'nomenklatura',
  ],
  [
    'stationen',
    'Die Staatssicherheit der DDR trug nicht durchgehend denselben Namen und Rang. Nach ihrem Ende wurde auch über den Umgang mit ihren Unterlagen entschieden.',
    timeline({
      mode: 'place',
      axis: { min: 1950, max: 1995, tickStep: 10 },
      events: [
        { label: 'Akteneinsicht für Betroffene', year: 1992, tolerance: 1 },
        { label: 'MfS wird zum Staatssekretariat', year: 1953, tolerance: 0 },
        { label: 'Neuer Name „Amt“ (AfNS)', year: 1989, tolerance: 1 },
        { label: 'Wieder ein eigenes Ministerium', year: 1955, tolerance: 0 },
      ],
      question: 'Rang und Ende der DDR-Staatssicherheit: Lege die Stationen auf den Zeitstrahl.',
      solution: 'Staatssekretariat 1953, Ministerium 1955, Amt für Nationale Sicherheit 1989, Akteneinsicht 1992',
      explanation: 'Nach dem Juni 1953 verlor der Apparat für gut zwei Jahre den Rang eines Ministeriums. Die Umbenennung im November 1989 konnte seine Auflösung nicht mehr verhindern.',
    }),
  ],
  [
    'grenzen',
    'Die Überwachung war dicht, aber nicht lückenlos. 1989 wurde das besonders sichtbar.',
    multi(
      'Welche zwei Befunde zeigen Grenzen der Überwachung in der DDR? Wähle beide.',
      ['Unabhängige Gruppen entstanden trotz eingeschleuster Spitzel', 'Die Massenproteste 1989 konnte das MfS nicht verhindern'],
      ['Die Zahl der hauptamtlichen Mitarbeiter stieg bis 1989', 'Das MfS führte Akten über sehr viele Personen'],
      'Wachstum und Akten zeigen den Umfang des Apparats, nicht seine Grenzen. Diese werden dort sichtbar, wo Menschen trotzdem handelten.',
    ),
  ],
  [
    'akten',
    'Die Unterlagen des MfS sind seit 1992 für Betroffene einsehbar. Sie wurden von Überwachern für eigene Zwecke angelegt.',
    cause(
      'Umgang mit den Akten des MfS: Verbinde jede Eigenschaft der Unterlagen mit dem, was daraus für die Auswertung folgt.',
      [
        ['Berichte sollten Vorgesetzte überzeugen', 'Übertreibungen und Deutungen sind zu prüfen'],
        ['Akten wurden 1989/90 teilweise vernichtet', 'Fehlende Belege beweisen keine Unschuld'],
        ['Betroffene wurden heimlich beschrieben', 'Ihre eigene Sicht muss zusätzlich gehört werden'],
      ],
      'Akten sind wichtige, aber einseitige Quellen. Sie gehören mit anderen Quellen und Erinnerungen verglichen.',
    ),
    'akten',
  ],
  [
    'legalitaet',
    'Die DDR sprach von „sozialistischer Gesetzlichkeit“. Recht sollte dabei dem Aufbau der neuen Ordnung dienen.',
    mc(
      'Die Verfassung schützte das Postgeheimnis, das MfS öffnete dennoch Briefe. Wie ordnest du dieses Verhältnis ein?',
      'Grundrechte galten unter Vorbehalt der Staatsziele und ließen sich gegen den Apparat nicht einklagen',
      [
        'Grundrechte standen über der Partei und wurden von einem Verfassungsgericht regelmäßig durchgesetzt',
        'Das MfS handelte als geheime Gegenmacht, die sich gegen die Führung der SED durchgesetzt hatte',
        'Die Verfassung nannte statt persönlicher Grundrechte Pflichten der Bürger gegenüber dem Staat',
      ],
      'Die Rechte standen im Text. Es fehlte aber die unabhängige Instanz, die sie gegen Partei und MfS hätte schützen können.',
    ),
    'art31',
  ],
  [
    'anfang',
    'Sowjetische Stellen waren am Aufbau der Staatssicherheit beteiligt. Der Apparat bestand bis in die Zeit der Friedlichen Revolution.',
    sort(
      'Von der Gründung bis zum Ende des MfS: Ordne die Vorgänge (früheste zuerst).',
      [
        'Aus der Innenverwaltung entsteht ein eigenes Ministerium',
        'Nach dem Aufstand im Juni wird die Führung des MfS kritisiert',
        'Die Berliner Mauer wird gebaut, die Fluchtwege werden enger',
        'Demonstrierende besetzen Dienststellen des MfS',
      ],
      'Die Krise von 1953 hatte das MfS nicht vorausgesehen. 1989/90 verlor es mit der SED seine Grundlage.',
    ),
  ],
])

// ---------------------------------------------------------------------------
// C  1953 und 1961
// ---------------------------------------------------------------------------
const FALLSTUDIE = topic('krisen', 'Aufstand vom 17. Juni 1953', [
  [
    'kurs-quelle',
    'Im Juni 1953 verkündete die SED auf Druck aus Moskau einen „Neuen Kurs“. Zuvor hatte der „Aufbau des Sozialismus“ viele Menschen belastet.',
    source({
      mode: 'text',
      question: 'Kommuniqué des Politbüros vom 9. Juni 1953: Welche Stellen räumen eigene Fehler ein, welche nennen Folgen für die Bevölkerung?',
      source: original('Politbüro des ZK der SED', 'Kommuniqué (Auszüge)', 1953, 'Neues Deutschland, 11. Juni 1953; German History in Documents and Images, Dokument 3001'),
      categories: ['Fehler', 'Folge'],
      segments: [
        { text: 'Das Politbüro des ZK der SED ging davon aus, daß seitens der SED und der Regierung der DDR in der Vergangenheit eine Reihe von Fehlern begangen wurden, […]', category: 'Fehler' },
        { text: 'Die Interessen solcher Bevölkerungsteile wie der Einzelbauern, der Einzelhändler, der Handwerker, der Intelligenz wurden vernachlässigt.', category: 'Fehler' },
        { text: 'Eine Folge war, daß zahlreiche Personen die Republik verlassen haben.', category: 'Folge' },
        { text: 'Das Politbüro […] hat in seiner Sitzung vom 9. Juni 1953 beschlossen, der Regierung […] die Durchführung einer Reihe von Maßnahmen zu empfehlen, […]' },
      ],
      solution: 'Fehler: Eingeständnis und vernachlässigte Gruppen; Folge: das Verlassen der Republik',
      explanation: 'Die Partei benennt Mittelstand und Bauern, nicht aber die höheren Arbeitsnormen. Genau diese trieben wenige Tage später die Bauarbeiter auf die Straße.',
    }),
    'kurs',
  ],
  [
    'kurs-luecke',
    'Die Partei hatte im Frühjahr 1953 die Arbeitsnormen erhöht. Wenig später verkündete sie den Kurswechsel.',
    mc(
      'Der „Neue Kurs“ vom 9. Juni 1953 half Bauern und Mittelstand. Warum konnte er die Unruhe unter Arbeitern trotzdem verschärfen?',
      'Die Rücknahme von Härten für andere Gruppen ließ die höheren Arbeitsnormen der Arbeiter bestehen',
      [
        'Die Partei kündigte zugleich an, die enteigneten Betriebe an ihre früheren Eigentümer zurückzugeben',
        'Die Regierung erklärte die Arbeiter zum Gegner und entzog ihnen das Wahlrecht zur Volkskammer',
        'Das Kommuniqué erschien erst nach dem 17. Juni und wirkte deshalb wie eine nachträgliche Ausrede',
      ],
      'Das Eingeständnis zeigte, dass Druck wirken kann. Zugleich blieb die drängendste Sorge der Arbeiter ungelöst.',
    ),
    'kurs',
  ],
  [
    'auswandern-recht',
    'Die Verfassung von 1949 kannte ein Recht auszuwandern. Ein Gesetz konnte dieses Recht beschränken.',
    source({
      mode: 'text',
      question: 'DDR-Verfassung von 1949 und Paßgesetz in der Fassung von 1957: Welche Stellen gewähren das Verlassen des Landes, welche machen es strafbar?',
      source: original('Provisorische Volkskammer', 'Verfassung der DDR, Art. 10 Abs. 3', 1949, DDR_1949),
      categories: ['gewährt', 'bestraft'],
      segments: [
        { text: 'Jeder Bürger ist berechtigt, auszuwandern.', category: 'gewährt' },
        { text: 'Dieses Recht kann nur durch Gesetz der Republik beschränkt werden.' },
      ],
      second: {
        source: original('Volkskammer der DDR', 'Paß-Gesetz, § 8 in der Fassung vom 11. Dezember 1957 (Auszüge)', 1957, 'GBl. I S. 650, verfassungen.de'),
        segments: [
          { text: 'Wer ohne erforderliche Genehmigung das Gebiet der Deutschen Demokratischen Republik verläßt oder betritt […], wird mit Gefängnis bis zu drei Jahren oder mit Geldstrafe bestraft.', category: 'bestraft' },
          { text: 'Vorbereitung und Versuch sind strafbar.', category: 'bestraft' },
        ],
      },
      solution: 'Gewährt: Art. 10; bestraft: § 8 des Paßgesetzes',
      explanation: 'Der Gesetzesvorbehalt ließ das Recht ins Leere laufen. Ab 1957 konnte schon die Vorbereitung eines Verlassens bestraft werden.',
    }),
    'passgesetz',
  ],
  [
    'passgesetz-folge',
    'Das Paßgesetz wurde 1957 verschärft. Trotzdem verließen auch in den folgenden Jahren viele Menschen die DDR.',
    mc(
      'Seit 1957 stand schon die Vorbereitung eines unerlaubten Verlassens unter Strafe. Warum reichte das Gesetz allein nicht aus, um die Flucht zu stoppen?',
      'Der Übergang in die Berliner Westsektoren blieb offen und war im Alltag schwer zu kontrollieren',
      [
        'Das Gesetz sah nur eine geringe Geldstrafe vor und schloss eine Haft für Flüchtende aus',
        'Die Grenze zur Bundesrepublik war bis 1961 auf ganzer Länge ebenso offen wie in Berlin',
        'Das Gesetz erfasste Reisen in sozialistische Staaten, aber kaum Wege in den Westen',
      ],
      'Ein Strafgesetz wirkt nur, wenn man den Vorgang bemerkt. Erst die Sperrung der Grenze 1961 schloss den Weg.',
    ),
    'passgesetz',
  ],
  [
    'begriffe',
    'Über den 17. Juni 1953 wurde in Ost und West sehr verschieden gesprochen. Die Wortwahl enthält oft schon ein Urteil.',
    match(
      'Deutungen des 17. Juni 1953: Ordne jeder Bezeichnung die Sicht zu, die sie nahelegt.',
      [
        ['„faschistischer Putsch“', 'Der Aufstand war von außen gesteuert'],
        ['„Arbeiteraufstand“', 'Kern waren Streiks gegen Normen und Lebenslage'],
        ['„Volksaufstand“', 'Breite Schichten forderten auch politische Freiheit'],
      ],
      'Die Bewegung wollte die Parteiherrschaft festigen',
      'Die SED-Deutung entlastete die eigene Politik. Die Forschung betont, dass aus Streiks rasch politische Forderungen wurden.',
    ),
    'deutung',
  ],
  [
    'charakter',
    'Über den Charakter des 17. Juni 1953 wird mit verschiedenen Begriffen gesprochen. Sie unterscheiden sich darin, wen und welche Ziele sie hervorheben.',
    multi(
      'Welche zwei Befunde stützen die Deutung „Volksaufstand“ gegenüber der Deutung „bloßer Lohnstreik“? Wähle beide.',
      ['Vielerorts wurden freie Wahlen und der Rücktritt der Regierung gefordert', 'Proteste erfassten Hunderte Orte und verschiedene Berufsgruppen'],
      ['Auslöser waren die erhöhten Normen der Bauarbeiter', 'Die ersten Streiks begannen auf Berliner Baustellen'],
      'Die falschen Antworten stimmen als Angaben, beschreiben aber nur den Beginn. Breite und politische Ziele begründen den Begriff Volksaufstand.',
    ),
    'deutung',
  ],
  [
    'selbstbild',
    'Die SED nannte die Grenzanlagen später „antifaschistischen Schutzwall“. Die Anlagen wurden in den folgenden Jahrzehnten weiter ausgebaut und bewacht.',
    classify(
      'Mauerbau 1961: Gehört der Befund zur Selbstdarstellung der SED oder zur Wirklichkeit, die ihr widerspricht?',
      ['SED-Darstellung', 'Widerspruch'],
      [
        ['Die Grenze schützt vor einem Angriff aus dem Westen', 0],
        ['Westliche Menschenhändler locken Bürger fort', 0],
        ['Sperren und Posten richten sich nach innen', 1],
        ['Vor allem eigene Bürger wollten die DDR verlassen', 1],
      ],
      'Die Bauweise der Anlagen zeigt, wen sie aufhalten sollten. Die Rechtfertigung verschob die Ursache der Flucht nach außen.',
    ),
    'schutzwall',
  ],
  [
    'schutzwall-urteil',
    'Am 15. Juni 1961 erklärte Ulbricht auf einer Pressekonferenz, niemand habe die Absicht, eine Mauer zu errichten. Zwei Monate später wurde die Grenze gesperrt.',
    mc(
      'Ulbrichts Satz vom Juni 1961 und die Sperrung im August: Welcher Schluss ist aus beidem gerechtfertigt?',
      'Die Führung informierte die Öffentlichkeit nicht offen über ihre Überlegungen zur Grenze',
      [
        'Die Grenzsperrung war eine spontane Entscheidung der Grenzposten in der Nacht zum 13. August',
        'Ulbricht konnte von einer Sperrung nicht wissen, weil darüber die Westmächte entschieden',
        'Die Sperrung wurde im Juni öffentlich beschlossen und im August planmäßig umgesetzt',
      ],
      'Der Satz und die Tat stehen im Widerspruch. Wann genau welche Entscheidung fiel, lässt sich aus dem Satz allein nicht ablesen.',
    ),
    'ulbricht',
  ],
  [
    'ursachen',
    'Beide Krisen hingen mit der Unzufriedenheit vieler Menschen zusammen. Die Führung reagierte jedoch auf unterschiedliche Weise.',
    cause(
      'DDR 1953 bis 1961: Verbinde jede Entwicklung mit ihrer Folge.',
      [
        ['Sowjetische Truppen beenden den Aufstand', 'Die SED lernt, dass sie ohne Moskau gefährdet ist'],
        ['Die SED baut Überwachung und Kampfgruppen aus', 'Neuer Widerstand wird früher erkannt'],
        ['Kollektivierung 1960 wird mit Druck durchgesetzt', 'Viele Bauern verlassen das Land'],
        ['Die Fluchtzahlen steigen im Sommer 1961', 'Die Führung sperrt die Berliner Grenze'],
      ],
      'Die Folgen verbinden beide Krisen: Aus 1953 zog die Führung Lehren für die Sicherung, 1961 schloss sie den letzten offenen Ausweg.',
    ),
  ],
  [
    'ablauf',
    'Zwischen dem Aufbau des Sozialismus und dem Mauerbau lagen neun Jahre. In dieser Zeit wechselten Druck und vorübergehende Lockerung.',
    timeline({
      mode: 'place',
      axis: { min: 1950, max: 1964, tickStep: 2 },
      events: [
        { label: '„Aufbau des Sozialismus“ beschlossen', year: 1952, tolerance: 0 },
        { label: 'Paßgesetz wird verschärft', year: 1957, tolerance: 0 },
        { label: 'Kollektivierung abgeschlossen', year: 1960, tolerance: 0 },
        { label: 'Grenze in Berlin gesperrt', year: 1961, tolerance: 0 },
      ],
      question: 'Die frühe DDR: Lege die vier Einschnitte auf den Zeitstrahl.',
      solution: '1952, 1957, 1960, 1961',
      explanation: 'Die Verschärfung des Passrechts und die Zwangskollektivierung erhöhten den Druck vor der Grenzsperrung.',
    }),
  ],
  [
    'reaktion',
    'Nach dem Mauerbau richteten sich viele Menschen in der DDR ein. Zustimmung, Anpassung und Ablehnung lassen sich von außen schwer unterscheiden.',
    mc(
      'Nach 1961 nahmen offene Proteste ab. Welche Deutung wird diesem Befund am besten gerecht?',
      'Ruhe kann aus Zustimmung, Gewöhnung oder fehlendem Ausweg entstehen und muss einzeln belegt werden',
      [
        'Die Ruhe beweist, dass die große Mehrheit die Grenze als notwendigen Schutz begrüßt hatte',
        'Die Ruhe beweist, dass die Unzufriedenheit mit dem Staat durch den Mauerbau verschwunden war',
        'Die Ruhe beweist, dass das MfS seit 1961 kaum noch kritische Äußerungen zu registrieren hatte',
      ],
      'Fehlender Protest ist kein eindeutiger Beleg. Wer nicht mehr gehen kann, passt sich eher an.',
    ),
  ],
  [
    'verfolgung',
    'Nach dem 17. Juni wurden viele Beteiligte verhaftet. Gerichte verhängten teils lange Haftstrafen.',
    classify(
      'Folgen des 17. Juni 1953: Betrifft die Maßnahme eher Bestrafung und Kontrolle oder eher ein Zugeständnis?',
      ['Bestrafung', 'Zugeständnis'],
      [
        ['Verhaftung von Streikführern', 0],
        ['Prozesse gegen Teilnehmende', 0],
        ['Rücknahme der Normerhöhung', 1],
        ['Mehr Mittel für Konsumgüter', 1],
      ],
      'Die Führung verband beides: Entlastung sollte Druck nehmen, Strafen sollten Wiederholungen verhindern.',
    ),
    'folgen53',
  ],
  [
    'vergleich-quellen',
    'Zum 17. Juni liegen Berichte der SED, des MfS, westlicher Medien und Erinnerungen Beteiligter vor. Jede Quelle hat einen eigenen Standort.',
    match(
      'Quellen zum 17. Juni 1953: Ordne jeder Quelle die wichtigste Prüffrage zu.',
      [
        ['Parteizeitung der SED', 'Wie wird Verantwortung nach außen verschoben?'],
        ['Westlicher Rundfunkbericht', 'Was konnte man aus der Entfernung wirklich wissen?'],
        ['Erinnerung Jahrzehnte später', 'Wie hat spätere Deutung das Erlebte geformt?'],
      ],
      'Welche Stelle hat den Wortlaut amtlich beschlossen?',
      'Jede Quelle ist aus einer Lage heraus entstanden. Erst der Vergleich zeigt, was sich gegenseitig stützt.',
    ),
  ],
  [
    'versammlung',
    'Die Verfassung von 1949 nannte auch Meinungs- und Versammlungsfreiheit. Am 17. Juni 1953 gingen in vielen Orten Menschen auf die Straße.',
    source({
      mode: 'evidence',
      question: 'DDR-Verfassung von 1949, Artikel 9: Auf welche Stelle hätten sich Menschen am 17. Juni 1953 berufen können, um gemeinsam auf der Straße zusammenzukommen?',
      source: original('Provisorische Volkskammer', 'Verfassung der DDR, Art. 9 (Auszüge)', 1949, DDR_1949),
      statement: 'Der Verfassungstext schützte das gemeinsame öffentliche Auftreten.',
      segments: [
        { text: 'Alle Bürger haben das Recht, innerhalb der Schranken der für alle geltenden Gesetze ihre Meinung frei und öffentlich zu äußern' },
        { text: 'und sich zu diesem Zweck friedlich und unbewaffnet zu versammeln.', evidence: true },
        { text: 'Diese Freiheit wird durch kein Dienst- oder Arbeitsverhältnis beschränkt; […]' },
        { text: 'Eine Pressezensur findet nicht statt.' },
      ],
      solution: 'Das Recht, sich friedlich und unbewaffnet zu versammeln',
      explanation: 'Der Text stand auf dem Papier. Gegen Ausnahmezustand und sowjetische Truppen konnte sich niemand wirksam auf ihn berufen.',
    }),
    'art9',
  ],
  [
    'nach-1961',
    'Nach der Grenzsperrung mussten sich Menschen in der DDR mit den Verhältnissen auseinandersetzen. Ihr Verhalten reichte von Mitmachen bis zu offenem Widerspruch.',
    classify(
      'DDR nach 1961: Zeigt das erfundene Beispiel eher Anpassung oder eher Verweigerung?',
      ['Anpassung', 'Verweigerung'],
      [
        ['Eine Lehrerin tritt der SED bei, um Schulleiterin zu werden', 0],
        ['Ein Arbeiter geht zur Maikundgebung, um Ärger zu vermeiden', 0],
        ['Ein Student lehnt eine Mitarbeit beim MfS ab', 1],
        ['Ein junger Mann verweigert den Dienst mit der Waffe', 1],
      ],
      'Anpassung und Verweigerung konnten in einem Leben nebeneinander vorkommen. Aus äußerem Mitmachen lässt sich die Überzeugung nicht ablesen.',
    ),
  ],
  [
    'kette',
    'Der Aufstand entwickelte sich innerhalb weniger Tage. Am Ende griff die Besatzungsmacht ein.',
    sort(
      'Juni 1953 in der DDR: Ordne die Vorgänge (frühester zuerst).',
      [
        'Die Partei verkündet den „Neuen Kurs“',
        'Berliner Bauarbeiter legen die Arbeit nieder',
        'In vielen Orten ziehen Demonstrierende auf die Straßen',
        'Sowjetische Panzer und Ausnahmezustand beenden den Protest',
      ],
      'Zwischen Kurswechsel und Niederschlagung lagen nur gut eine Woche.',
    ),
  ],
])

// ---------------------------------------------------------------------------
// D  Systemkrise und Friedliche Revolution 1985–1990
// ---------------------------------------------------------------------------
const KONTINUITAET = topic('umbruch', 'Wende und friedliche Revolution in der DDR', [
  [
    'honecker-rede',
    'Am 6. Oktober 1989 hielt Honecker die Festrede zum 40. Jahrestag der DDR. Zu dieser Zeit hatten bereits viele Menschen das Land verlassen.',
    source({
      mode: 'text',
      question: 'Honecker am 6. Oktober 1989: Welche Stellen sprechen von der Zukunft des Systems, welche vom Bündnis nach außen?',
      source: original('Erich Honecker', 'Festansprache zum 40. Jahrestag der DDR (Auszüge)', 1989, 'German History in Documents and Images, Dokument 2877'),
      categories: ['Zukunft', 'Bündnis'],
      segments: [
        { text: 'In 40 Jahren DDR summiert sich zugleich die vierzigjährige Niederlage des deutschen Imperialismus und Militarismus.' },
        { text: '[…] wird die DDR die Schwelle zum Jahr 2000 mit der Gewißheit überschreiten, daß dem Sozialismus die Zukunft gehört.', category: 'Zukunft' },
        { text: 'An der festen Verankerung der DDR im Warschauer Pakt ist nicht zu rütteln.', category: 'Bündnis' },
      ],
      solution: 'Zukunft: Gewissheit bis zum Jahr 2000; Bündnis: Warschauer Pakt',
      explanation: 'Die Rede versprach Beständigkeit, während Ausreisewelle und Proteste das Gegenteil zeigten. Sie wandte sich auch an die Führung in Moskau.',
    }),
    'honecker',
  ],
  [
    'dj-aufruf',
    'Im September 1989 gründeten sich mehrere Oppositionsbewegungen in der DDR. „Demokratie Jetzt“ veröffentlichte einen Aufruf zur Bürgerbewegung.',
    source({
      mode: 'text',
      question: 'Aufruf von „Demokratie Jetzt“, September 1989: Welche Stellen kritisieren das Recht, welche die Wahlen und Vertretungen?',
      source: original('Demokratie Jetzt', 'Aufruf zur Einmischung in eigener Sache (Auszüge)', 1989, 'Gründungsaufruf vom 12. September 1989, Scan bei archive.org'),
      categories: ['Recht', 'Wahlen'],
      segments: [
        { text: 'Rechte, die uns die Verfassung garantiert, werden durch Gesetze und Verordnungen beschnitten.', category: 'Recht' },
        { text: 'Die Rechtsprechung ist nicht unabhängig.', category: 'Recht' },
        { text: 'Viele verlassen das Land.' },
        { text: 'Bei den Wahlen haben wir keine Wahl.', category: 'Wahlen' },
        { text: 'Die Volksvertretungen werden von der SED beherrscht.', category: 'Wahlen' },
      ],
      solution: 'Recht: beschnittene Rechte und abhängige Justiz; Wahlen: keine Auswahl und SED-Herrschaft',
      explanation: 'Der Aufruf kritisiert die Ordnung an ihren eigenen Maßstäben: Die Verfassung versprach Rechte, die Praxis hielt sie nicht ein.',
    }),
    'dj',
  ],
  [
    'gegenueber',
    'Im Herbst 1989 standen sich Selbstdarstellung der Führung und Kritik der Bürgerbewegungen gegenüber. Beide sprachen über dieselbe DDR.',
    mc(
      'Honecker sah im Oktober 1989 dem Sozialismus die Zukunft gehören, „Demokratie Jetzt“ sah Rechte beschnitten. Worin liegt der Unterschied ihrer Perspektive?',
      'Die Führung beurteilt das System an seiner Zukunftsgewissheit, die Opposition an der erlebten Praxis',
      [
        'Die Führung beschreibt die Lage aus westlicher Sicht, die Opposition aus der Sicht der Sowjetunion',
        'Die Führung misst das System an den Rechten der Einzelnen, die Opposition an seiner Stellung im Bündnis',
        'Die Führung spricht vom Jahr 1949, während sich die Opposition mit der Zeit nach 1990 befasst',
      ],
      'Die Rede stützt sich auf ein Geschichtsbild, der Aufruf auf Erfahrungen im Alltag. So entstehen zwei Urteile über denselben Staat.',
    ),
  ],
  [
    'exit-voice',
    'Der Ökonom Albert Hirschman unterschied zwei Reaktionen auf Unzufriedenheit: Abwanderung („exit“) und Widerspruch („voice“). 1993 wandte er das Modell auf die DDR an.',
    mc(
      'Der Ökonom Albert Hirschman deutete 1993: 1989 verstärkten sich in der DDR Abwanderung („exit“) und Widerspruch („voice“) gegenseitig. Welcher Befund passt zu dieser Deutung?',
      'Die Massenflucht über Ungarn und die wachsenden Demonstrationen fielen in dieselben Wochen',
      [
        'Die Fluchtbewegung endete im Sommer, erst danach wurden Demonstrationen in den Städten möglich',
        'Die Demonstrierenden verlangten vor allem, die Grenze nach Westen dauerhaft geschlossen zu halten',
        'Die Ausreisewelle verhinderte Proteste, weil die Unzufriedenen die DDR bereits verlassen hatten',
      ],
      'Früher hatte oft gegolten: Wer geht, protestiert nicht. 1989 machte die Ausreise die Krise sichtbar und ermutigte die Bleibenden.',
    ),
    'hirschman',
  ],
  [
    'exit-voice-zuordnen',
    'Hirschmans Begriffe lassen sich auf Verhalten im Herbst 1989 anwenden. Entscheidend ist, ob Menschen das Land verlassen oder ihre Forderungen im Land vorbringen.',
    classify(
      'DDR im Herbst 1989, mit Albert Hirschmans Begriffen: Ist das Abwanderung („exit“) oder Widerspruch („voice“)?',
      ['Abwanderung', 'Widerspruch'],
      [
        ['Eine Familie fährt über Ungarn in den Westen', 0],
        ['Menschen flüchten in Prag in die Botschaft der Bundesrepublik', 0],
        ['Demonstrierende rufen „Wir bleiben hier!“', 1],
        ['Ein Gemeindekreis legt Forderungen nach Reformen vor', 1],
      ],
      'Der Ruf „Wir bleiben hier!“ setzte sich bewusst von der Ausreise ab und machte aus dem Bleiben eine Forderung.',
    ),
    'hirschman',
  ],
  [
    'ursachen',
    'Die Krise hatte mehrere Ursachen, die sich 1989 bündelten. Außen- und Innenpolitik waren dabei verflochten.',
    cause(
      'DDR 1989: Verbinde jede Entwicklung mit ihrer Wirkung.',
      [
        ['Ungarn öffnet die Grenze nach Österreich', 'Viele können die DDR ohne Genehmigung verlassen'],
        ['Die Sowjetführung will nicht mehr eingreifen', 'Die SED kann nicht auf fremde Truppen zählen'],
        ['Die Kommunalwahl wird als gefälscht entlarvt', 'Das Vertrauen in die Führung schwindet weiter'],
        ['Die Wirtschaft ist hoch verschuldet', 'Versprochener Wohlstand lässt sich nicht halten'],
      ],
      'Keine Ursache allein erklärt den Zusammenbruch. Erst ihr Zusammentreffen nahm der Führung die Handlungsmöglichkeiten.',
    ),
    'ursachen89',
  ],
  [
    'gewaltfrei',
    'Am 9. Oktober 1989 demonstrierten Menschen in Leipzig, ohne dass die Sicherheitskräfte angriffen. Vorher hatte es Gewalt gegen Demonstrierende gegeben.',
    multi(
      'Welche zwei Faktoren erklären am ehesten, warum die Staatsmacht am 9. Oktober 1989 in Leipzig nicht gewaltsam vorging?',
      ['Die Zahl der Teilnehmenden war sehr groß und die Proteste blieben friedlich', 'Aus Moskau war keine Unterstützung für ein gewaltsames Vorgehen zu erwarten'],
      ['Die SED hatte den Demonstrierenden freie Wahlen bereits zugesagt', 'Die Sicherheitskräfte waren an diesem Abend nicht in Bereitschaft'],
      'Die Führung war unentschlossen und allein. Zugeständnisse gab es noch nicht, und die Kräfte standen bereit.',
    ),
    'leipzig',
  ],
  [
    'fluchtwege',
    'Im Sommer und Herbst 1989 suchten viele Menschen aus der DDR Wege in den Westen, die über Nachbarstaaten führten. Die Führung der DDR geriet dadurch zunehmend unter Druck.',
    map({
      mode: 'color',
      map: 'europa-1956',
      question: 'Sommer 1989: Färbe den Staat, der seine Grenze nach Österreich öffnete, den Staat mit der überfüllten Botschaft in Prag und das Ziel der Ausreisenden.',
      categories: ['Grenze geöffnet', 'Botschaft in Prag', 'Ziel'],
      answers: { 'Grenze geöffnet': ['ungarn'], 'Botschaft in Prag': ['tschechoslowakei'], Ziel: ['brd'] },
      names: true,
      solution: 'Grenze geöffnet: Ungarn; Botschaft: Tschechoslowakei; Ziel: Bundesrepublik',
      explanation: 'Die Krise der DDR wurde auch über ihre Nachbarn ausgetragen. Die Führung konnte die Wege dort nicht allein schließen.',
    }),
    'fluchtwege',
  ],
  [
    'wahl-deutung',
    'Bei der Volkskammerwahl 1990 schnitten die Bürgerbewegungen des Herbstes schwach ab. Das Bündnis 90 erreichte nur wenige Prozent.',
    mc(
      'Die Bürgerbewegungen trugen 1989 den Protest, gewannen 1990 aber kaum Stimmen. Welche Erklärung passt am besten?',
      'Im Frühjahr 1990 stand die rasche Einheit im Vordergrund, für die andere Parteien eintraten',
      [
        'Die Bürgerbewegungen durften bei der Volkskammerwahl nicht mit eigenen Listen antreten',
        'Die Wähler wollten die SED-Herrschaft zurück und wählten deshalb überwiegend die PDS',
        'Die Wahlbeteiligung war so gering, dass das Ergebnis die Bevölkerung kaum widerspiegelte',
      ],
      'Die Themen hatten sich verschoben. Wer Reformen einer eigenständigen DDR anstrebte, traf 1990 nicht mehr die Mehrheit.',
    ),
    'wahl1990',
  ],
  [
    'etappen',
    'Zwischen Sommer 1989 und Frühjahr 1990 veränderte sich die DDR in wenigen Monaten grundlegend. Proteste, Ausreise und Verhandlungen wirkten dabei zusammen.',
    timeline({
      mode: 'place',
      axis: { unit: 'date', min: '1989-09-01', max: '1990-04-01', step: 'month' },
      events: [
        { label: 'Freie Volkskammerwahl', date: '1990-03', tolerance: 0 },
        { label: 'Ungarn öffnet die Grenze', date: '1989-09', tolerance: 0 },
        { label: 'Die Mauer wird geöffnet', date: '1989-11', tolerance: 0 },
        { label: 'SED-Führungsanspruch wird gestrichen', date: '1989-12', tolerance: 0 },
      ],
      question: 'Friedliche Revolution: Lege die Ereignisse auf den Zeitstrahl vom September 1989 bis April 1990.',
      solution: 'Ungarn (September), Maueröffnung (November), Verfassungsänderung (Dezember), Wahl (März)',
      explanation: 'Innerhalb eines halben Jahres ging der Weg von der Ausreisekrise zur frei gewählten Volkskammer.',
    }),
  ],
  [
    'revolution-begriff',
    'Für 1989 werden verschiedene Begriffe verwendet, etwa „Wende“, „Friedliche Revolution“ oder „Zusammenbruch“. Jeder betont andere Handelnde.',
    match(
      'Bezeichnungen für 1989: Ordne jeder die Perspektive zu, die sie hervorhebt.',
      [
        ['„Friedliche Revolution“', 'Die Menschen auf der Straße stürzten die Herrschaft'],
        ['„Wende“', 'Ein Wort, mit dem auch die SED-Spitze einen Kurswechsel ankündigte'],
        ['„Zusammenbruch“', 'Das System scheiterte an eigenen Schwächen'],
      ],
      'Die Mauer wurde durch einen Volksentscheid geöffnet',
      'Krenz sprach im Oktober 1989 selbst von einer „Wende“. Wer den Begriff benutzt, sollte diesen Ursprung kennen.',
    ),
    'begriffe89',
  ],
  [
    'begriff-urteil',
    'Ein Werturteil misst an Werten, ein Sachurteil an überprüfbaren Befunden. Bei Begriffen für 1989 spielt beides eine Rolle.',
    classify(
      'Aussagen zum Herbst 1989: Ist das eine überprüfbare Sachaussage oder ein Werturteil?',
      ['Sachaussage', 'Werturteil'],
      [
        ['Am 1. Dezember strich die Volkskammer den Führungsanspruch', 0],
        ['Viele Menschen verließen 1989 die DDR', 0],
        ['Die Demonstrierenden handelten bewundernswert mutig', 1],
        ['Die Einheit hätte langsamer kommen sollen', 1],
      ],
      'Sachaussagen lassen sich an Quellen prüfen. Werturteile brauchen einen offengelegten Maßstab.',
    ),
  ],
  [
    'reisen',
    'Am 9. November 1989 stellte ein SED-Sprecher eine neue Reiseregelung vor. Sie sollte eigentlich geordnet ab dem folgenden Tag gelten.',
    mc(
      'Schabowski erklärte am 9. November 1989, die Regelung gelte „sofort“. Was zeigt dieser Verlauf über die Maueröffnung?',
      'Ein Kommunikationsfehler beschleunigte eine Entwicklung, die unter dem Druck der Ausreise schon lief',
      [
        'Die Führung hatte die Öffnung der Grenze an diesem Abend seit Monaten bis ins Detail geplant',
        'Die Volkskammer hatte die sofortige Öffnung beschlossen, der Sprecher verlas lediglich das Gesetz',
        'Die Öffnung war mit der Bundesrepublik für genau diesen Abend vertraglich vereinbart worden',
      ],
      'Die Regelung war eine Reaktion auf die Krise. Dass alle noch am selben Abend strömten, war so nicht vorgesehen.',
    ),
    'maueroeffnung',
  ],
  [
    'sed-antworten',
    'Im Herbst 1989 reagierte die SED-Führung auf den Druck in mehreren Schritten. Personalwechsel und Zugeständnisse folgten dicht aufeinander.',
    cause(
      'Herbst 1989 in der DDR: Verbinde jedes Problem der SED-Führung mit ihrer Reaktion darauf.',
      [
        ['Die Führung wirkt starr und verliert das Vertrauen', 'Honecker wird durch Krenz abgelöst'],
        ['Die Ausreise über andere Staaten reißt nicht ab', 'Eine neue Reiseregelung wird verkündet'],
        ['Ohne die Opposition ist die Krise nicht mehr zu lösen', 'Vertreter der SED setzen sich an den Runden Tisch'],
      ],
      'Jeder Schritt kam unter Druck und reichte nicht mehr aus. Statt Kontrolle zurückzugewinnen, verlor die Partei weiter an Boden.',
    ),
  ],
  [
    'kette',
    'Das Ende der SED-Herrschaft hatte eine Vorgeschichte, die bis in die Mitte der 1980er Jahre reicht. Die Entwicklung in der Sowjetunion und in der DDR hing dabei eng zusammen.',
    sort(
      'Ordne die Schritte, die zum Ende der SED-Herrschaft führten (frühester zuerst).',
      [
        'Gorbatschow beginnt in Moskau seine Reformpolitik',
        'Die Kommunalwahl wird als Fälschung öffentlich kritisiert',
        'Honecker wird als Parteichef abgelöst',
        'Ein Runder Tisch tritt zum ersten Mal zusammen',
      ],
      'Reformen in Moskau, Wahlfälschung, Führungswechsel und Verhandlungen bilden eine Folge, in der die SED immer weiter an Boden verlor.',
    ),
  ],
])

// ---------------------------------------------------------------------------
// E  Diktaturen vergleichen
// ---------------------------------------------------------------------------
const SU_VERFASSUNG = 'Verfassung der UdSSR von 1936, deutsche Ausgabe, Bard College Library'

const INTERNATIONAL = topic('vergleich', 'Totalitarismus', [
  [
    'stalin-rechte',
    'Die sowjetische Verfassung von 1936 garantierte zahlreiche Freiheiten. Sie erschien in den Jahren des Großen Terrors.',
    source({
      mode: 'text',
      question: 'Sowjetische Verfassung von 1936: Welche Stellen gewähren Freiheiten, welche binden sie an ein Staatsziel?',
      source: { ...original('Sowjetunion', 'Verfassung von 1936, Art. 125 (Auszüge)', 1936, SU_VERFASSUNG), kind: 'translation' },
      categories: ['gewährt', 'bindet'],
      segments: [
        { text: 'In Uebereinstimmung mit den Interessen der Werktätigen und zum Zwecke der Festigung des sozialistischen Systems', category: 'bindet' },
        { text: 'werden den Bürgern der UdSSR durch das Gesetz garantiert: a) die Redefreiheit, b) die Preßfreiheit,', category: 'gewährt' },
        { text: 'c) die Meetings- und Versammlungsfreiheit, d) die Freiheit von Straßenumzügen und -kundgebungen.', category: 'gewährt' },
        { text: 'Diese Rechte der Bürger werden dadurch gewährleistet, daß den Werktätigen und ihren Organisationen die Druckereien, Papiervorräte, öffentlichen Gebäude, Straßen, das Post- und Fernmeldewesen […] zur Verfügung gestellt werden.' },
      ],
      solution: 'Bindung: „zum Zwecke der Festigung des sozialistischen Systems“; gewährt: die aufgezählten Freiheiten',
      explanation: 'Die Freiheiten galten nur im Dienst des Systems. Was diesem schade, bestimmte die Parteiführung.',
    }),
    'su1936',
  ],
  [
    'stalin-partei',
    'Die Verfassung von 1936 erwähnte die Kommunistische Partei an zentraler Stelle. Andere Parteien kamen nicht vor.',
    source({
      mode: 'evidence',
      question: 'Leitfrage: Welche Stelle in Artikel 126 weist der Kommunistischen Partei die führende Rolle in allen Organisationen zu?',
      source: { ...original('Sowjetunion', 'Verfassung von 1936, Art. 126 (Auszug)', 1936, SU_VERFASSUNG), kind: 'translation' },
      statement: 'Eine einzige Partei soll den Kern sämtlicher Organisationen bilden.',
      segments: [
        { text: '[…] die aktivsten und zielbewußtesten Bürger […] vereinigen sich in der Kommunistischen Partei der Sowjetunion (Bolschewiki),' },
        { text: 'die der Vortrupp der Werktätigen in ihrem Kampf für die Festigung und Entwicklung des sozialistischen Systems ist' },
        { text: 'und den leitenden Kern aller Organisationen der Werktätigen, der gesellschaftlichen sowohl wie der staatlichen, bildet.', evidence: true },
      ],
      solution: '„den leitenden Kern aller Organisationen …“',
      explanation: 'Der Anspruch reichte über den Staat hinaus auf alle Organisationen. Vergleichbar wurde das in der DDR mit Artikel 1 der Verfassung von 1968.',
    }),
    'su1936',
  ],
  [
    'ns-gesetz',
    'Das Deutsche Beamtengesetz von 1937 beschrieb, wem Beamte im nationalsozialistischen Staat verpflichtet waren. Diese Verpflichtung reichte weit über Verwaltungsregeln hinaus.',
    source({
      mode: 'evidence',
      question: 'NS-Staat, Deutsches Beamtengesetz von 1937: Welche Stelle schreibt fest, dass hinter dem Staat eine Partei steht?',
      source: original('Reichsregierung', 'Deutsches Beamtengesetz, § 1', 1937, 'RGBl. I 1937, S. 39, verfassungen.de'),
      statement: 'Die Beamten dienen einem Staat, den eine Partei trägt.',
      segments: [
        { text: 'Der deutsche Beamte steht zum Führer und zum Reich in einem öffentlich-rechtlichen Dienst- und Treueverhältnis (Beamtenverhältnis).' },
        { text: 'Er ist der Vollstrecker des Willens des von der Nationalsozialistischen Deutschen Arbeiterpartei getragenen Staates.', evidence: true },
        { text: 'Der Staat fordert von dem Beamten unbedingten Gehorsam und äußerste Pflichterfüllung; er sichert ihm dafür seine Lebensstellung.' },
      ],
      solution: 'Der Satz über den von der NSDAP getragenen Staat',
      explanation: 'Anders als die DDR-Verfassung von 1968 sprach das Gesetz von Führer, Gehorsam und Treue. In beiden Fällen wurde der Staat an eine Partei gebunden.',
    }),
    'ns37',
  ],
  [
    'drei-formen',
    'Nationalsozialismus, Stalinismus und SED-Herrschaft sicherten die Macht einer Partei auf verschiedene Weise. Ihre Rechtsformen unterschieden sich.',
    match(
      'Drei Diktaturen: Ordne jeder die Form zu, in der sie den Vorrang ihrer Partei rechtlich festhielt.',
      [
        ['NS-Deutschland', 'Ein Gesetz erklärt eine einzige Partei für zulässig'],
        ['Sowjetunion 1936', 'Die Verfassung nennt die Partei den leitenden Kern'],
        ['DDR 1968', 'Artikel 1 sichert der Partei die Führung zu'],
      ],
      'Eine Wahl zwischen mehreren Parteien entscheidet über den Vorrang',
      'Alle drei schrieben den Vorrang fest. Die Wege und die übrigen Parteien unterschieden sich.',
    ),
  ],
  [
    'friedrich-merkmale',
    'Der Politikwissenschaftler Carl Joachim Friedrich beschrieb in den 1950er Jahren mit Zbigniew Brzezinski Merkmale totalitärer Herrschaft. Dazu gehören Ideologie, Massenpartei und Terrorsystem.',
    multi(
      'Welche zwei Merkmale gehören zum Modell totalitärer Diktatur der Politikwissenschaftler Friedrich und Brzezinski (1956)? Wähle beide.',
      ['Monopol auf die Massenkommunikationsmittel', 'Zentral gelenkte Wirtschaft'],
      ['Unabhängige Gerichte mit Normenkontrolle', 'Wettbewerb mehrerer Parteien um die Regierung'],
      'Das Modell nennt sechs Merkmale: Ideologie, Einheitspartei, Terrorkontrolle, Kommunikationsmonopol, Waffenmonopol und zentrale Wirtschaftslenkung.',
    ),
    'friedrich',
  ],
  [
    'friedrich-anwenden',
    'Friedrich und Brzezinski verstanden ihr Modell als Raster: Waren alle Merkmale erfüllt, sprachen sie von totalitärer Diktatur. Die Merkmale betreffen Ideologie, Partei, Gewalt, Medien und Wirtschaft.',
    classify(
      'Totalitarismusmodell von Friedrich und Brzezinski (1956): Für welches seiner Merkmale wäre der Befund ein Beleg?',
      ['Ideologie', 'Kommunikation', 'Terror'],
      [
        ['Ein verbindliches Lehrsystem erklärt die Zukunft der Menschheit', 0],
        ['Presse und Rundfunk werden zentral gelenkt', 1],
        ['Die Geheimpolizei verfolgt Gegner ohne Rechtsschutz', 2],
        ['Eine Weltanschauung soll das ganze Leben prägen', 0],
      ],
      'Ein Befund belegt ein Merkmal. Erst das Zusammenspiel aller Merkmale begründet im Modell das Urteil.',
    ),
    'friedrich',
  ],
  [
    'modell-ddr',
    'Das Totalitarismusmodell entstand im Kalten Krieg mit Blick auf Hitler und Stalin. Die Herrschaftsmethoden änderten sich in späteren Jahrzehnten teilweise.',
    mc(
      'In der späten DDR standen Überwachung und Anpassung stärker im Vordergrund als Massenterror. Was folgt für das Totalitarismusmodell von Carl Joachim Friedrich (1950er Jahre)?',
      'Es erfasst den Herrschaftsanspruch gut, muss aber Wandel und Unterschiede im Terror berücksichtigen',
      [
        'Es ist auf die späte DDR nicht anwendbar, weil es nur Regime mit Massenterror beschreiben kann',
        'Es passt unverändert, weil die Einrichtungen der Parteiherrschaft bis 1989 fortbestanden',
        'Es ist als Ganzes widerlegt, sobald sich ein Regime im Lauf der Zeit verändert',
      ],
      'Die Merkmale lassen sich als Prüfraster nutzen. Modelle helfen beim Vergleich, ersetzen ihn aber nicht.',
    ),
    'friedrich',
  ],
  [
    'vergleichen-gleichsetzen',
    'Vergleichen heißt, Gemeinsamkeiten und Unterschiede nach Kriterien zu prüfen. Gleichsetzen behauptet, beides sei dasselbe.',
    classify(
      'Aussagen über NS-Diktatur, Stalinismus und DDR: Vergleicht die Aussage nach Kriterien oder setzt sie gleich?',
      ['Vergleich', 'Gleichsetzung'],
      [
        ['Alle drei kannten eine Geheimpolizei, mit sehr verschiedener Gewalt', 0],
        ['Ziel und Ausmaß der Verbrechen unterschieden sich grundlegend', 0],
        ['DDR und NS-Staat waren im Grunde ein und dasselbe System', 1],
        ['Wer eines kennt, kennt damit auch die anderen beiden', 1],
      ],
      'Vergleiche dürfen Unterschiede nicht verschlucken. Besonders der Völkermord der NS-Diktatur verbietet eine Gleichsetzung.',
    ),
    'vergleichsmethode',
  ],
  [
    'ziel-unterschied',
    'Nationalsozialismus und Stalinismus verfolgten unterschiedliche Ideologien. Beide übten massenhafte Gewalt aus.',
    mc(
      'Warum reicht die Feststellung „NS-Staat und Stalins Sowjetunion waren Diktaturen mit Terror“ für einen historischen Vergleich nicht aus?',
      'Sie übergeht, welche Gruppen aus welcher Ideologie verfolgt wurden und mit welchem Ziel',
      [
        'Sie greift zu kurz, weil ein Vergleich zuerst die Wirtschaftsordnungen beider Staaten klären muss',
        'Sie ist falsch, weil Terror nur eine der beiden Herrschaften über längere Zeit kennzeichnete',
        'Sie ist zu gewagt, weil sich staatlicher Terror mit Quellen nicht vergleichen lässt',
      ],
      'Der Nationalsozialismus vernichtete Menschen aus rassistischen Gründen, der Stalinismus verfolgte vor allem angebliche Klassen- und Staatsfeinde.',
    ),
  ],
  [
    'arendt',
    'Hannah Arendt veröffentlichte 1951 ihr Buch über Ursprünge und Elemente totaler Herrschaft. Sie betonte die Vernichtung von Pluralität und Spontaneität.',
    mc(
      'Die politische Theoretikerin Hannah Arendt (1951) sah in totaler Herrschaft den Versuch, Pluralität und Spontaneität zu zerstören. Worauf richtet diese Deutung den Blick?',
      'Auf die Wirkung der Herrschaft auf Menschen und ihre Fähigkeit, selbst zu handeln',
      [
        'Auf eine Liste äußerer Einrichtungen wie Einheitspartei und Medienmonopol eines Regimes',
        'Auf die Wirtschaftsordnung, aus der sich die Form der Herrschaft vollständig erklären lässt',
        'Auf den Wortlaut der Verfassung und die formale Verteilung der Zuständigkeiten',
      ],
      'Arendt fragt danach, was Herrschaft mit dem Menschsein macht. Friedrich ordnet dagegen vor allem Merkmale.',
    ),
    'arendt',
  ],
  [
    'ansaetze',
    'Die Forschung hat mehrere Ansätze zum Vergleich von Diktaturen entwickelt. Sie fragen unterschiedlich.',
    match(
      'Ordne jedem Ansatz die Leitfrage zu, mit der er arbeitet.',
      [
        ['Totalitarismusmodell', 'Welche Merkmale der Herrschaft sind gemeinsam?'],
        ['Arendts Deutung', 'Was macht totale Herrschaft mit dem Handeln der Menschen?'],
        ['Alltagsgeschichte', 'Wie passten sich Menschen an oder entzogen sich?'],
      ],
      'Welche Wirtschaftsordnung bestimmt den Gang der Geschichte?',
      'Jeder Ansatz sieht etwas anderes. Ein guter Vergleich nennt, mit welcher Frage er arbeitet.',
    ),
  ],
  [
    'verfassungen-vergleich',
    'Die Verfassungen der Sowjetunion von 1936 und der DDR in der Fassung von 1974 ähneln sich in manchen Wendungen. Ein Textvergleich zeigt, wo das der Fall ist.',
    source({
      mode: 'text',
      question: 'Sowjetunion 1936 und DDR 1974: Welche Stellen nennen eine führende Partei, welche bestimmen den Staat, ohne eine Partei zu nennen?',
      source: { ...original('Sowjetunion', 'Verfassung von 1936, Art. 1 und 126 (Auszüge)', 1936, SU_VERFASSUNG), kind: 'translation' },
      categories: ['Partei', 'Staatsform'],
      segments: [
        { text: 'Die Union der Sozialistischen Sowjetrepubliken ist ein sozialistischer Staat der Arbeiter und Bauern.', category: 'Staatsform' },
        { text: '[…] die aktivsten und zielbewußtesten Bürger […] vereinigen sich in der Kommunistischen Partei der Sowjetunion (Bolschewiki), die […] den leitenden Kern aller Organisationen der Werktätigen, der gesellschaftlichen sowohl wie der staatlichen, bildet.', category: 'Partei' },
      ],
      second: {
        source: original('Volkskammer der DDR', 'Verfassung, Art. 1 (Auszüge)', 1974, 'verfassungen.de, DDR-Verfassung in der Fassung von 1974'),
        segments: [
          { text: 'Die Deutsche Demokratische Republik ist ein sozialistischer Staat der Arbeiter und Bauern.', category: 'Staatsform' },
          { text: 'Sie ist die politische Organisation der Werktätigen in Stadt und Land unter der Führung der Arbeiterklasse und ihrer marxistisch-leninistischen Partei.', category: 'Partei' },
          { text: 'Die Hauptstadt der Deutschen Demokratischen Republik ist Berlin.' },
        ],
      },
      solution: 'Partei: KPdSU als „leitender Kern“ und „Führung … der Partei“; Staatsform: in beiden „sozialistischer Staat der Arbeiter und Bauern“',
      explanation: 'Die DDR übernahm sowjetische Wendungen fast wörtlich und das Muster der führenden Partei. Die Ähnlichkeit der Texte sagt aber noch nichts über das Ausmaß der Gewalt.',
    }),
    'su1936',
  ],
  [
    'stationen',
    'Die drei Diktaturen folgten in Deutschland und in der Sowjetunion nicht gleichzeitig aufeinander. Sie dauerten auch sehr verschieden lange.',
    timeline({
      mode: 'place',
      axis: { min: 1915, max: 1995, tickStep: 10 },
      events: [
        { label: 'Parteienverbot außer der NSDAP', year: 1933, tolerance: 2 },
        { label: 'Oktoberrevolution in Russland', year: 1917, tolerance: 2 },
        { label: 'Gründung der DDR', year: 1949, tolerance: 2 },
        { label: 'Auflösung der Sowjetunion', year: 1991, tolerance: 3 },
      ],
      question: 'Diktaturen im 20. Jahrhundert: Lege die Eckdaten auf den Zeitstrahl.',
      solution: '1917, 1933, 1949, 1991',
      explanation: 'Wer vergleicht, muss die verschiedene Dauer und Zeit beachten: Zwölf Jahre NS-Herrschaft stehen vier Jahrzehnten DDR gegenüber.',
    }),
  ],
  [
    'su-ablauf',
    'Der Stalinismus lässt sich nicht an einem einzelnen Tag festmachen. Er entwickelte sich über Jahre nach der Revolution von 1917.',
    sort(
      'Sowjetunion: Ordne die Schritte auf dem Weg zur und durch die Herrschaft Stalins (frühester zuerst).',
      [
        'Die Bolschewiki übernehmen in der Oktoberrevolution die Macht',
        'Die Landwirtschaft wird mit Gewalt kollektiviert',
        'Im Großen Terror werden sehr viele Menschen verhaftet und getötet',
        'Chruschtschow kritisiert Stalin auf einem Parteitag',
      ],
      'Vom Machtantritt über die Kollektivierung und den Terror bis zur Abrechnung nach Stalins Tod wandelte sich die Herrschaft mehrfach.',
    ),
  ],
  [
    'rechtsbindung',
    'Ob ein Staat an sein Recht gebunden ist, zeigt sich an Gerichten, Verfassung und Partei. Alle drei Diktaturen kannten Gesetze.',
    classify(
      'Befunde zum Recht: Zu welcher Diktatur gehört er?',
      ['NS-Staat', 'Sowjetunion', 'DDR'],
      [
        ['Ein Ermächtigungsgesetz lässt die Regierung Gesetze erlassen', 0],
        ['Dreierkommissionen verhängen im Großen Terror Todesurteile ohne faires Verfahren', 1],
        ['Ein Gesetz von 1957 stellt schon die Vorbereitung der unerlaubten Ausreise unter Strafe', 2],
        ['Ein Volksgerichtshof verfolgt politische Gegner', 0],
      ],
      'Recht diente in allen drei Fällen auch der Herrschaft. Die Formen und das Ausmaß der Gewalt unterschieden sich aber erheblich.',
    ),
  ],
  [
    'kriterium',
    'Ein Vergleich braucht einen Maßstab, an dem alle Fälle gemessen werden. Ohne ihn werden Merkmale beliebig ausgewählt.',
    mc(
      'Eine Klasse will prüfen, wie stark die drei Diktaturen das Recht banden. Welche Vorgehensweise ist methodisch am besten?',
      'Für jede Diktatur dieselben Fragen stellen, etwa ob Gerichte Entscheidungen der Führung aufheben konnten',
      [
        'Für jede Diktatur die Merkmale wählen, die in ihrem Fall am deutlichsten hervortreten',
        'Nur die Gemeinsamkeiten notieren, damit am Ende ein einheitliches Bild der Diktatur entsteht',
        'Die DDR ausführlich untersuchen und die anderen beiden aus ihren Ergebnissen ableiten',
      ],
      'Gleiche Fragen an alle Fälle machen Unterschiede sichtbar. So lassen sich Urteile nachprüfen.',
    ),
    'vergleichsmethode',
  ],
])

// ---------------------------------------------------------------------------
// F  Wahlbereich: Politische Partizipation in den USA
// ---------------------------------------------------------------------------
const USA_AMEND = 'US-Verfassung, Zusatzartikel, National Archives'

const USA = topic('usa', 'Bürgerrechtsbewegung', [
  [
    'zusatz13-15',
    'Nach dem Bürgerkrieg wurden drei Zusatzartikel zur Verfassung angenommen. Sie werden als Rekonstruktionsartikel bezeichnet.',
    source({
      mode: 'text',
      question: 'USA nach dem Bürgerkrieg: Welche Stellen heben eine Unfreiheit auf, welche sichern Staatsbürgerschaft und gleichen Schutz, welche das Wahlrecht?',
      source: translated('Kongress der Vereinigten Staaten', '13., 14. und 15. Zusatzartikel (Auszüge)', 1870, USA_AMEND),
      categories: ['Freiheit', 'Gleichheit', 'Wahlrecht'],
      segments: [
        { text: 'Weder Sklaverei noch Zwangsdienstbarkeit, außer als Strafe für ein Verbrechen, […] soll in den Vereinigten Staaten bestehen.', category: 'Freiheit' },
        { text: 'Alle in den Vereinigten Staaten geborenen oder eingebürgerten Personen […] sind Bürger der Vereinigten Staaten […].', category: 'Gleichheit' },
        { text: 'Kein Staat darf […] irgendeiner Person den gleichen Schutz durch die Gesetze versagen.', category: 'Gleichheit' },
        { text: 'Das Wahlrecht der Bürger […] darf […] nicht wegen Rasse, Hautfarbe oder früherer Dienstbarkeit verweigert oder beschränkt werden.', category: 'Wahlrecht' },
      ],
      solution: 'Freiheit: 13.; Gleichheit: 14.; Wahlrecht: 15. Zusatzartikel',
      explanation: 'Die Zusatzartikel schufen Rechte im Text. Ihre Durchsetzung scheiterte in den Südstaaten über Jahrzehnte.',
    }),
    'rekonstruktion',
  ],
  [
    'plessy-harlan',
    'Im Urteil Plessy gegen Ferguson billigte der Oberste Gerichtshof 1896 die getrennte Unterbringung in Eisenbahnwagen. Ein Richter widersprach.',
    source({
      mode: 'text',
      question: 'Plessy gegen Ferguson, 1896: Welche Stellen rechtfertigen die Trennung, welche lehnen sie ab? Vergleiche Mehrheit und abweichende Meinung.',
      source: translated('Oberster Gerichtshof der USA, Mehrheitsmeinung', 'Plessy v. Ferguson (Auszug)', 1896, '163 U.S. 537, Cornell Legal Information Institute'),
      categories: ['rechtfertigt', 'lehnt ab'],
      segments: [
        { text: 'Gesetze, die eine Trennung erlauben oder sogar vorschreiben, […] bedeuten nicht notwendig die Unterlegenheit der einen Rasse gegenüber der anderen.', category: 'rechtfertigt' },
      ],
      second: {
        source: translated('Richter John Marshall Harlan', 'Abweichende Meinung zu Plessy v. Ferguson (Auszug)', 1896, '163 U.S. 537, Cornell Legal Information Institute'),
        segments: [
          { text: 'Unsere Verfassung ist farbenblind und kennt und duldet keine Klassen unter den Bürgern.', category: 'lehnt ab' },
          { text: 'In Bezug auf die Bürgerrechte sind alle Bürger vor dem Gesetz gleich.' },
          { text: 'Die dünne Verkleidung einer „gleichen“ Unterbringung für Fahrgäste in Eisenbahnwagen wird niemanden täuschen und das heute begangene Unrecht nicht wiedergutmachen.', category: 'lehnt ab' },
        ],
      },
      solution: 'Rechtfertigt: die Mehrheit; lehnt ab: die abweichende Meinung Harlans',
      explanation: 'Die Mehrheit prüfte nur formal, Harlan fragte nach der Wirkung. Seine Minderheitsmeinung wurde Jahrzehnte später einflussreich.',
    }),
    'plessy',
  ],
  [
    'plessy-brown',
    'Das Urteil Brown gegen Board of Education erging 1954 und betraf die öffentlichen Schulen. Es setzte sich mit der älteren Lehre „getrennt, aber gleich“ auseinander.',
    source({
      mode: 'evidence',
      question: 'US-Urteil Brown gegen Board of Education (1954): Welche Stelle beschreibt, was die Trennung nach „Rasse“ bei den Kindern bewirkt?',
      source: translated('Oberster Gerichtshof der USA', 'Brown v. Board of Education (Auszug)', 1954, '347 U.S. 483, National Archives'),
      statement: 'Das Gericht begründet sein Urteil mit der Wirkung auf die Betroffenen.',
      segments: [
        { text: 'Heute ist Bildung vielleicht die wichtigste Aufgabe der Regierungen der Einzelstaaten und Gemeinden.' },
        { text: 'Sie allein wegen ihrer Rasse von anderen ähnlichen Alters und ähnlicher Fähigkeiten zu trennen, erzeugt ein Gefühl der Unterlegenheit […].', evidence: true },
        { text: 'Wir schließen, dass auf dem Gebiet der öffentlichen Bildung die Lehre „getrennt, aber gleich“ keinen Platz hat.' },
        { text: 'Getrennte Bildungseinrichtungen sind ihrem Wesen nach ungleich.' },
      ],
      solution: 'Der Satz über das Gefühl der Unterlegenheit',
      explanation: 'Das Gericht fragte nach der Wirkung der Trennung auf schwarze Kinder. Damit wandte es sich von der Argumentation von 1896 ab.',
    }),
    'brown',
  ],
  [
    'brown-wandel',
    'Zwischen 1896 und 1954 lagen fast sechzig Jahre. Das Gericht kam zu einem anderen Ergebnis als früher.',
    mc(
      'Plessy (1896) billigte die Trennung, Brown (1954) verwarf sie für Schulen. Was war der entscheidende neue Maßstab?',
      'Das Gericht fragte nach der Wirkung der Trennung auf die Betroffenen und nicht nach gleichen Gebäuden',
      [
        'Das Gericht fand einen neuen Zusatzartikel, der seit 1950 die Trennung ausdrücklich untersagte',
        'Das Gericht stellte fest, dass die Südstaaten die Trennung bereits selbst aufgehoben hatten',
        'Das Gericht prüfte vor allem die Kosten getrennter Schulen und hielt sie für zu hoch',
      ],
      'Gleiche Ausstattung genügte nicht mehr. Die Trennung selbst galt als Verletzung des gleichen Schutzes.',
    ),
    'brown',
  ],
  [
    'gesetze-1964-65',
    'Nach Jahren von Protest und Gewalt beschloss der Kongress 1964 und 1965 wichtige Gesetze. Sie regelten verschiedene Lebensbereiche.',
    source({
      mode: 'text',
      question: 'Zwei US-Gesetze von 1964 und 1965: Welche Stellen sichern gleiche Behandlung im Alltag, welche das Wahlrecht?',
      source: translated('Kongress der Vereinigten Staaten', 'Civil Rights Act, § 201 (Auszug)', 1964, 'National Archives, Civil Rights Act'),
      categories: ['Alltag', 'Wahlen'],
      segments: [
        { text: 'Alle Personen haben Anspruch auf den vollen und gleichen Genuss der Güter und Leistungen in öffentlichen Einrichtungen, ohne Diskriminierung oder Trennung wegen Rasse, Hautfarbe, Religion oder nationaler Herkunft.', category: 'Alltag' },
      ],
      second: {
        source: translated('Kongress der Vereinigten Staaten', 'Voting Rights Act, § 2 (Auszug)', 1965, 'National Archives, Voting Rights Act'),
        segments: [
          { text: 'Keine Wahlvoraussetzung […] darf […] angewandt werden, um irgendeinem Bürger das Wahlrecht wegen Rasse oder Hautfarbe zu verweigern oder zu verkürzen.', category: 'Wahlen' },
          { text: 'Dieses Gesetz kann als „Voting Rights Act of 1965“ zitiert werden.' },
        ],
      },
      solution: 'Alltag: Civil Rights Act; Wahlen: Voting Rights Act',
      explanation: 'Das Gesetz von 1964 traf die Trennung im Alltag, das von 1965 die Hürden an der Wahlurne.',
    }),
    'cra-vra',
  ],
  [
    'vra-mittel',
    'Das Wahlrechtsgesetz von 1965 ließ bestimmte Regeln nur mit Zustimmung von Bundesstellen ändern. Das betraf Gebiete mit sehr niedriger Wahlbeteiligung.',
    mc(
      'Warum brauchte es 1965 neben dem 15. Zusatzartikel ein Gesetz mit Bundesaufsicht über bestimmte Gebiete?',
      'Tests und andere Hürden unterliefen das Wahlrecht, und Klagen im Einzelfall kamen zu langsam voran',
      [
        'Der 15. Zusatzartikel betraf Wahlen zum Kongress, aber nicht die Wahlen in den Einzelstaaten',
        'Der 15. Zusatzartikel war 1965 noch nicht von genügend Einzelstaaten angenommen worden',
        'Der 15. Zusatzartikel schützte die Staatsbürgerschaft, sagte aber nichts über das Wählen',
      ],
      'Ein Verbot im Text schützt nicht, wenn Behörden neue Hürden schaffen. Die Aufsicht sollte das im Voraus verhindern.',
    ),
    'vra',
  ],
  [
    'vra-test',
    'Wer in den USA wählen will, muss sich zuvor in ein Wählerverzeichnis eintragen lassen. Über diese Eintragung entschieden örtliche Behörden.',
    multi(
      'Welche zwei Mittel wurden im US-Süden genutzt, um Schwarze Bürger vom Wählen abzuhalten?',
      ['Lesetests mit willkürlicher Bewertung', 'Einschüchterung bei der Eintragung'],
      ['Ein Bundesgesetz, das ihnen das Wahlrecht entzog', 'Die Streichung des 15. Zusatzartikels im Süden'],
      'Die Hürden wirkten auch ohne ausdrückliches Verbot. Das Wahlrechtsgesetz untersagte Tests in den betroffenen Gebieten.',
    ),
    'vra',
  ],
  [
    'etappen',
    'Die rechtliche Gleichstellung erfolgte in mehreren Schritten über ein Jahrhundert. Dabei wirkten Verfassung, Gerichte und Kongress zusammen.',
    timeline({
      mode: 'place',
      axis: { min: 1855, max: 1975, tickStep: 20 },
      events: [
        { label: 'Wahlrechtsgesetz des Kongresses', year: 1965, tolerance: 2 },
        { label: '15. Zusatz: Wahlrecht', year: 1870, tolerance: 3 },
        { label: 'Frauen erhalten das Wahlrecht', year: 1920, tolerance: 3 },
        { label: 'Brown-Urteil zu Schulen', year: 1954, tolerance: 2 },
        { label: 'Plessy-Urteil zur Trennung', year: 1896, tolerance: 3 },
      ],
      question: 'Partizipation in den USA: Lege die Stationen auf den Zeitstrahl.',
      solution: '1870, 1896, 1920, 1954, 1965',
      explanation: 'Fortschritte und Rückschritte wechselten: 1896 bestätigte das Gericht die Trennung, lange nachdem der 15. Zusatz galt.',
    }),
  ],
  [
    'gruppen',
    'Nicht nur Schwarze Amerikaner kämpften um politische Teilhabe. Frauen und Indigene erhielten Rechte zu anderen Zeiten.',
    match(
      'Wer erhielt was? Ordne jeder Regelung die Gruppe oder das Ziel zu.',
      [
        ['19. Zusatzartikel', 'Wahlrecht darf nicht wegen des Geschlechts verweigert werden'],
        ['Indian Citizenship Act 1924', 'Indigene Menschen werden Bürger der USA'],
        ['Civil Rights Act 1964', 'Diskriminierung bei Beschäftigung und Einrichtungen wird verboten'],
      ],
      'Wahlsteuern bei Wahlen auf Bundesebene werden abgeschafft',
      'Gleiche Rechte wurden für verschiedene Gruppen getrennt erstritten. Die Staatsbürgerschaft allein garantierte noch nicht den Zugang zur Wahl.',
    ),
  ],
  [
    'recht-wirklichkeit',
    'Zwischen einem Gesetz und dem gelebten Alltag kann ein Unterschied bestehen. Das gilt besonders für Wahlrechte.',
    classify(
      'USA: Ist die Aussage eine Regelung im Recht oder eine Erfahrung in der Praxis?',
      ['Rechtstext', 'Praxis'],
      [
        ['Die Verfassung verbietet Wahlausschluss wegen der Hautfarbe', 0],
        ['Ein Gesetz untersagt Diskriminierung in Gaststätten', 0],
        ['Eine Beamtin verweigert die Eintragung nach einem Lesetest', 1],
        ['Ein Lokal bedient Schwarze Gäste trotz Verbot nicht', 1],
      ],
      'Das Recht wirkt erst, wenn es durchgesetzt wird. Dafür waren Klagen, Protest und staatliche Aufsicht nötig.',
    ),
    'praxis',
  ],
  [
    'wahlsystem',
    'Die USA sind eine Republik mit Gewaltenteilung. Die Wahl des Präsidenten läuft über Wahlleute.',
    scheme({
      mode: 'arrows',
      scheme: {
        title: 'USA: Bundesebene (vereinfacht)',
        year: 'nach 1913',
        boxes: [
          { id: 'volk', label: 'Wahlvolk', row: 2, col: 1, group: true },
          { id: 'haus', label: 'Repräsen-|tantenhaus', row: 1, col: 0 },
          { id: 'senat', label: 'Senat', row: 1, col: 1 },
          { id: 'leute', label: 'Wahlleute', row: 1, col: 2 },
          { id: 'praes', label: 'Präsident', row: 0, col: 2 },
        ],
        relations: [
          { from: 'volk', to: 'haus', kind: 'waehlt', missing: true },
          { from: 'volk', to: 'senat', kind: 'waehlt', missing: true },
          { from: 'volk', to: 'leute', kind: 'waehlt', missing: true },
          { from: 'leute', to: 'praes', kind: 'waehlt', missing: true },
        ],
      },
      kinds: ['waehlt', 'ernennt', 'kontrolliert'],
      question: 'US-Wahlsystem: Ergänze, wie das Wahlvolk Repräsentantenhaus, Senat und Wahlleute bestimmt und wer den Präsidenten wählt.',
      solution: 'Wahlvolk wählt Haus, Senat und Wahlleute; die Wahlleute wählen den Präsidenten',
      explanation: 'Seit dem 17. Zusatzartikel von 1913 wird auch der Senat direkt gewählt. Den Präsidenten wählen formal die Wahlleute.',
    }),
  ],
  [
    'ursache',
    'Die Bewegung der 1950er und 1960er Jahre nutzte verschiedene Formen des Protests. Dazu gehörten Boykotte, Klagen und Demonstrationen.',
    cause(
      'Bürgerrechtsbewegung: Verbinde jede Aktion mit ihrer Wirkung.',
      [
        ['Busboykott in Montgomery', 'Der wirtschaftliche Druck trägt zum Ende der Bustrennung bei'],
        ['Klagen vor Bundesgerichten', 'Gerichte erklären Trennungsgesetze für verfassungswidrig'],
        ['Fernsehbilder von Polizeigewalt', 'Das Unrecht wird landesweit sichtbar'],
        ['Marsch auf Washington 1963', 'Der Kongress gerät unter öffentlichen Druck'],
      ],
      'Recht, Straße und Öffentlichkeit wirkten zusammen.',
    ),
    'protest',
  ],
  [
    'methoden',
    'Martin Luther King vertrat einen gewaltfreien Protest. Nicht alle in der Bewegung teilten diese Haltung.',
    mc(
      'Gewaltfreier Protest nimmt Verhaftungen in Kauf. Warum konnte das die Wirkung erhöhen?',
      'Das Gegenüber von friedlichen Menschen und staatlicher Gewalt machte das Unrecht für viele sichtbar',
      [
        'Jede Verhaftung führte dazu, dass ein Bundesgericht das betreffende Gesetz sofort aufhob',
        'Die Gewaltlosigkeit veranlasste die Behörden im Süden, auf weitere Verhaftungen zu verzichten',
        'Der Protest richtete sich an die Regierungen im Süden und konnte so die Öffentlichkeit meiden',
      ],
      'Disziplinierter Protest widersprach dem Bild von Unruhestiftern und gewann Unterstützung.',
    ),
    'protest',
  ],
  [
    'folgen',
    'Ein Urteil oder Gesetz wirkt nicht an einem Tag. Widerstand konnte die Umsetzung verzögern.',
    mc(
      '1957 musste Präsident Eisenhower Bundestruppen nach Little Rock schicken. Was zeigt dieses Ereignis über das Brown-Urteil?',
      'Ein Urteil setzt sich nicht von selbst durch und kann staatliche Gewalt zur Durchsetzung brauchen',
      [
        'Das Gericht hatte sein Urteil zurückgenommen und die Truppen sollten die Trennung schützen',
        'Das Brown-Urteil galt für Universitäten, sodass die Schulen erst neu verklagt werden mussten',
        'Der Gouverneur von Arkansas setzte das Urteil selbst um, die Truppen sicherten nur den Ablauf',
      ],
      'Der Widerstand im Süden zeigte die Grenzen des Rechts. Erst Durchsetzung machte aus dem Urteil Wirklichkeit.',
    ),
    'brown',
  ],
  [
    'rueckschritt',
    'Nach dem Ende der Rekonstruktion 1877 erließen Südstaaten Gesetze zur Trennung der Lebensbereiche. Sie werden als „Jim-Crow-Gesetze“ bezeichnet.',
    classify(
      'USA: Erweiterte der Vorgang die Teilhabe Schwarzer Bürger oder schränkte er sie ein?',
      ['erweitert', 'schränkt ein'],
      [
        ['Der 15. Zusatzartikel wird angenommen', 0],
        ['Der Kongress beschließt das Wahlrechtsgesetz', 0],
        ['Staaten führen Wahlsteuern und Lesetests ein', 1],
        ['Das Gericht billigt getrennte Eisenbahnwagen', 1],
      ],
      'Der Weg verlief nicht gradlinig: Auf Fortschritte in der Verfassung folgten Jahrzehnte der Einschränkung.',
    ),
    'praxis',
  ],
  [
    'kette',
    'Die Ereignisse der 1950er und 1960er Jahre folgten dicht aufeinander. Urteile, Proteste und Gesetze griffen dabei ineinander.',
    sort(
      'Bürgerrechtsbewegung: Ordne die Ereignisse (frühestes zuerst).',
      [
        'Das Gericht verwirft im Fall Brown die Schultrennung',
        'Rosa Parks weigert sich, ihren Sitzplatz zu räumen',
        'In Washington findet der große Marsch für Rechte statt',
        'Der Kongress beschließt das Wahlrechtsgesetz',
      ],
      'Vom Urteil über den Boykott und den Marsch bis zum Gesetz vergingen elf Jahre.',
    ),
  ],
])

// ---------------------------------------------------------------------------
// G  Wahlbereich: Politische Partizipation von Frauen
// ---------------------------------------------------------------------------
const BGB = 'BGB in der Fassung von 1896, Wikisource'

const FRAUEN = topic('frauen', 'Frauenbewegung', [
  [
    'bgb-1900',
    'Das Bürgerliche Gesetzbuch trat 1900 in Kraft. Es regelte auch die Rechte von Ehefrau und Ehemann.',
    source({
      mode: 'text',
      question: 'BGB von 1900: Welche Stellen geben dem Mann die Entscheidung, welche verpflichten die Frau zu Arbeit im Haus?',
      source: original('Gesetzgeber des Deutschen Reiches', 'Bürgerliches Gesetzbuch, §§ 1354 und 1356 (Auszüge)', 1896, BGB),
      categories: ['Mann', 'Frau'],
      segments: [
        { text: 'Dem Manne steht die Entscheidung in allen das gemeinschaftliche eheliche Leben betreffenden Angelegenheiten zu;', category: 'Mann' },
        { text: 'er bestimmt insbesondere Wohnort und Wohnung.', category: 'Mann' },
        { text: 'Die Frau ist nicht verpflichtet, der Entscheidung des Mannes Folge zu leisten, wenn sich die Entscheidung als Mißbrauch seines Rechtes darstellt.' },
        { text: 'Die Frau ist, unbeschadet der Vorschriften des §. 1354, berechtigt und verpflichtet, das gemeinschaftliche Hauswesen zu leiten.', category: 'Frau' },
      ],
      solution: 'Mann: Entscheidung und Wohnort; Frau: Leitung des Hauswesens',
      explanation: 'Die Ausnahme beim Missbrauch ändert die Grundregel nicht: Bei Streit entschied der Ehemann.',
    }),
    'bgb',
  ],
  [
    'juchacz',
    'Am 19. Februar 1919 sprach die Sozialdemokratin Marie Juchacz in der Nationalversammlung. Es war die erste Rede einer Frau vor einem deutschen Parlament.',
    source({
      mode: 'evidence',
      question: 'Marie Juchacz (SPD) vor der Nationalversammlung 1919: Welche Stelle führt den Durchbruch der Frauen auf die Revolution zurück?',
      source: original('Marie Juchacz', 'Rede in der Nationalversammlung (Auszug)', 1919, 'Bundesarchiv, Erste Rede einer Frau vor einem deutschen Parlament'),
      statement: 'Ohne die Revolution wären die Vorurteile nicht überwunden worden.',
      segments: [
        { text: '„Meine Herren – und Damen!“' },
        { text: 'Es ist das erste Mal, daß in Deutschland die Frau als freie und gleiche im Parlament zum Volke sprechen darf,' },
        { text: '[…] daß es die Revolution gewesen ist, die auch in Deutschland die alten Vorurteile überwunden hat.', evidence: true },
      ],
      solution: 'Der Satz über die Revolution',
      explanation: 'Juchacz verknüpfte das Wahlrecht mit der Umwälzung von 1918 und damit mit der Politik ihrer Partei.',
    }),
    'juchacz',
  ],
  [
    'juchacz-aufgaben',
    'Juchacz beschrieb auch, welche Politikfelder Frauen übernehmen sollten. Diese Sicht war unter Frauenrechtlerinnen verbreitet.',
    source({
      mode: 'evidence',
      question: 'Marie Juchacz (SPD) vor der Nationalversammlung 1919: Welche Stelle schreibt Frauen eine besondere Eignung für bestimmte Politikfelder zu?',
      source: original('Marie Juchacz', 'Rede in der Nationalversammlung (Auszug)', 1919, 'Landeszentrale für politische Bildung Baden-Württemberg, Auszug'),
      statement: 'Frauen seien für bestimmte Gebiete besonders geeignet.',
      segments: [
        { text: 'Was diese Regierung getan hat, das war eine Selbstverständlichkeit: sie hat den Frauen gegeben, was ihnen bis dahin zu Unrecht vorenthalten worden ist.' },
        { text: 'Die Wohnungsfrage, die Volksgesundheit, die Jugendpflege, die Arbeitslosenfürsorge sind Gebiete, […] für welche das weibliche Geschlecht ganz besonders geeignet ist.', evidence: true },
      ],
      solution: 'Der Satz über die Eignung für Wohnung, Gesundheit, Jugend und Fürsorge',
      explanation: 'Gleiche Rechte und unterschiedliche Aufgaben wurden damals oft verbunden. Aus heutiger Sicht engt diese Zuweisung die Rollen ein.',
    }),
    'juchacz',
  ],
  [
    'hitler-1934',
    'Die NSDAP wies Frauen eine eng begrenzte Rolle zu. Hitler erklärte diese 1934 vor der NS-Frauenschaft.',
    source({
      mode: 'evidence',
      question: 'Hitler vor der NS-Frauenschaft, 1934: Welche Stelle begrenzt die „Welt“ der Frau auf Familie und Haus? Beachte den Sprecher und den Zweck der Rede.',
      source: original('Adolf Hitler', 'Ansprache vor der NS-Frauenschaft (Auszug)', 1934, 'Frankfurter Zeitung, 9. September 1934; German History in Documents and Images, Dokument 1557'),
      statement: 'Frauen sollten auf den privaten Bereich beschränkt bleiben.',
      segments: [
        { text: '[…] so könnte man vielleicht sagen, daß die Welt der Frau eine kleinere sei.' },
        { text: 'Denn ihre Welt ist ihr Mann, ihre Familie, ihre Kinder und ihr Haus.', evidence: true },
        { text: '[…] die große Welt baut sich auf dieser kleinen Welt auf!' },
      ],
      solution: 'Der Satz über Mann, Familie, Kinder und Haus',
      explanation: 'Die Aufwertung als Fundament der „großen Welt“ diente dazu, den Ausschluss aus Politik und vielen Berufen zu rechtfertigen.',
    }),
    'ns-rolle',
  ],
  [
    'art3-art7',
    'Nach 1945 nahmen beide deutschen Staaten die Gleichberechtigung in ihre Verfassungen auf. Die Formulierungen unterschieden sich.',
    source({
      mode: 'text',
      question: 'Grundgesetz und DDR-Verfassung von 1949: Welche Stellen stellen Gleichberechtigung fest, welche heben entgegenstehendes Recht ausdrücklich auf?',
      source: original('Parlamentarischer Rat', 'Grundgesetz, Art. 3 Abs. 2', 1949, 'Grundgesetz 1949, documentArchiv.de'),
      categories: ['stellt fest', 'hebt auf'],
      segments: [
        { text: 'Männer und Frauen sind gleichberechtigt.', category: 'stellt fest' },
      ],
      second: {
        source: original('Provisorische Volkskammer', 'Verfassung der DDR, Art. 7 und 8 (Auszüge)', 1949, DDR_1949),
        segments: [
          { text: 'Mann und Frau sind gleichberechtigt.', category: 'stellt fest' },
          { text: 'Alle Gesetze und Bestimmungen, die der Gleichberechtigung der Frau entgegenstehen, sind aufgehoben.', category: 'hebt auf' },
          { text: 'Persönliche Freiheit, Unverletzlichkeit der Wohnung, Postgeheimnis und das Recht, sich an einem beliebigen Ort niederzulassen, sind gewährleistet.' },
        ],
      },
      solution: 'Feststellung in beiden; Aufhebung nur in Art. 7 der DDR',
      explanation: 'Die DDR hob entgegenstehendes Recht sofort auf. Im Westen blieben alte Regeln des BGB noch jahrelang bestehen.',
    }),
    'art3',
  ],
  [
    'ddr-brd-recht',
    'Beide deutsche Staaten schrieben 1949 die Gleichberechtigung fest. In Familienpolitik und Arbeitswelt gingen sie dann verschiedene Wege.',
    mc(
      'Die DDR förderte die Erwerbsarbeit von Frauen, in der Bundesrepublik galt lange das Leitbild der Hausfrau. Welche Folgerung ist durch diesen Befund nicht gedeckt?',
      'Dass Frauen in der DDR im Alltag zu gleichen Teilen von Haus- und Familienarbeit entlastet waren',
      [
        'Dass beide Staaten rechtliche Gleichberechtigung in ihre Verfassungen geschrieben hatten',
        'Dass die DDR früher als die Bundesrepublik altes Familienrecht außer Kraft setzte',
        'Dass viele Frauen in der DDR in Betrieben und Verwaltungen arbeiteten',
      ],
      'Berufstätigkeit bedeutete noch keine gleiche Aufteilung im Haushalt. Die Belastung durch beides blieb oft bei den Frauen.',
    ),
  ],
  [
    'bundestag',
    'Der Anteil der Frauen unter den Abgeordneten des Bundestags war lange niedrig. Er stieg erst seit den 1980er Jahren deutlich.',
    bar({
      question: 'Frauenanteil im Bundestag: 1949 6,8 %, 1972 5,8 %, 1998 30,9 %. Runde auf volle fünf Prozent und baue das Säulendiagramm.',
      categories: ['1949', '1972', '1998'],
      data: [5, 5, 30],
      yMax: 40,
      step: 5,
      yLabel: 'Anteil in Prozent',
      solution: '1949: 5 %, 1972: 5 %, 1998: 30 %',
      explanation: 'Gleiches Wahlrecht seit 1919 führte nicht von selbst zu gleicher Vertretung. Parteiregeln wie Quoten trugen später zum Anstieg bei.',
    }),
    'anteil',
  ],
  [
    'bundestag-urteil',
    'Zwischen 1949 und 1972 stieg der Anteil der Frauen nicht. Das Wahlrecht war in dieser Zeit gleich.',
    mc(
      'Trotz gleichen Wahlrechts lag der Frauenanteil im Bundestag 1972 unter 6 %. Was folgt daraus?',
      'Formale Gleichheit sagt wenig darüber, wer tatsächlich aufgestellt und gewählt wird',
      [
        'Die Wählerschaft strich Kandidatinnen regelmäßig von den Listen der Parteien',
        'Der Gleichberechtigungssatz des Grundgesetzes galt damals noch nicht für Wahlen',
        'Die Wählerinnen gingen 1972 deutlich seltener zur Wahl als im Jahr 1949',
      ],
      'Wer auf aussichtsreichen Plätzen steht, entscheiden vor allem die Parteien. Ausschlüsse im Wahlrecht gab es nicht.',
    ),
    'anteil',
  ],
  [
    'etappen',
    'Die rechtliche Gleichstellung in Deutschland kam in mehreren Stufen. Verfassungsrecht und Familienrecht änderten sich nicht zugleich.',
    timeline({
      mode: 'place',
      axis: { min: 1910, max: 2000, tickStep: 20 },
      events: [
        { label: 'Grundgesetz fordert Förderung', year: 1994, tolerance: 2 },
        { label: 'Frauen wählen erstmals', year: 1919, tolerance: 2 },
        { label: 'Gleichberechtigungsgesetz wirkt', year: 1958, tolerance: 2 },
        { label: 'Neues Eherecht in der BRD', year: 1977, tolerance: 2 },
      ],
      question: 'Gleichberechtigung: Lege die vier Stationen auf den Zeitstrahl.',
      solution: '1919, 1958, 1977, 1994',
      explanation: 'Zwischen Wahlrecht und tatsächlicher Gleichstellung im Familienrecht vergingen Jahrzehnte.',
    }),
  ],
  [
    'recht-praxis',
    'Gleichberechtigung kann im Gesetz stehen, ohne im Alltag verwirklicht zu sein. Juristen sprechen von rechtlicher und tatsächlicher Gleichstellung.',
    classify(
      'Gleichstellung: Beschreibt die Aussage das Recht oder die Lebenswirklichkeit?',
      ['im Recht', 'im Alltag'],
      [
        ['Die Verfassung erklärt beide Geschlechter für gleichberechtigt', 0],
        ['Das Gesetz streicht das Entscheidungsrecht des Mannes', 0],
        ['Frauen verdienen im Mittel weniger als Männer', 1],
        ['Frauen übernehmen den größeren Teil der Hausarbeit', 1],
      ],
      'Das Grundgesetz verpflichtet den Staat seit 1994, die tatsächliche Durchsetzung zu fördern.',
    ),
    'alltag',
  ],
  [
    'reform',
    'Auf dem Weg zur Gleichstellung wurden alte Regeln nacheinander geändert. Betroffen waren das Wahlrecht und das Familienrecht.',
    match(
      'Frauenrechte in Deutschland: Ordne jeder Änderung die Benachteiligung zu, die sie beendete.',
      [
        ['Wahlrecht 1918/19', 'Ausschluss von der Wahl zum Parlament'],
        ['Gleichberechtigungsgesetz 1958', 'Das letzte Wort des Ehemannes in Ehefragen'],
        ['Eherechtsreform 1977', 'Die gesetzliche Zuweisung des Haushalts an die Frau'],
      ],
      'Der gesetzliche Lohnabstand zwischen Frauen und Männern',
      'Jede Reform traf ein anderes Hindernis. Die Gesellschaft änderte sich dabei nicht im gleichen Tempo.',
    ),
  ],
  [
    'bewegungen',
    'Die Frauenbewegung war nie eine einheitliche Organisation. Bürgerliche, sozialistische und später neue Gruppen setzten verschiedene Schwerpunkte.',
    match(
      'Ordne jeder Strömung das Anliegen zu, für das sie besonders stand.',
      [
        ['Bürgerliche Bewegung um 1900', 'Zugang zu Bildung und Berufen'],
        ['Sozialistische Bewegung um 1900', 'Gleichstellung als Teil der Arbeiterfrage'],
        ['Neue Frauenbewegung ab 1968', 'Kritik an Rollenbildern und Macht im Privaten'],
      ],
      'Wiedereinführung der Vormundschaft des Vaters über erwachsene Töchter',
      'Die Ziele überschnitten sich, die Begründungen und Bündnisse waren verschieden.',
    ),
  ],
  [
    'truemmerfrau',
    'Die „Trümmerfrau“ ist ein bekanntes Bild der Nachkriegszeit, das in Ost und West unterschiedlich erinnert wurde. Die Geschichtswissenschaft hat seine Entstehung untersucht.',
    mc(
      'Die Historikerin Leonie Treber („Mythos Trümmerfrauen“, 2014) urteilt: Die Trümmerfrauen waren für den Wiederaufbau weniger bedeutend als oft angenommen. Welches Vorgehen kann ein solches Urteil stützen?',
      'Vergleichen, in welchen Städten und in welchem Umfang Frauen tatsächlich beim Räumen eingesetzt waren',
      [
        'Fotos und Denkmäler als Beleg dafür nehmen, dass die Frauen überall die Trümmer räumten',
        'Erzählungen aus den 1980er Jahren zählen und daraus auf den Einsatz 1945 schließen',
        'Annehmen, dass ein bekanntes Bild schon deshalb die Wirklichkeit richtig wiedergibt',
      ],
      'Erinnerungsbilder wirken stark, ersetzen aber keine Prüfung. Ort, Zahl und Umstände müssen belegt werden.',
    ),
    'treber',
  ],
  [
    'vorgeschichte',
    'Frauen forderten das Wahlrecht schon lange vor 1918. Die Durchsetzung zog sich über Jahrzehnte hin.',
    sort(
      'Frauen in Deutschland: Ordne die Schritte (frühester zuerst).',
      [
        'Frauen dürfen politischen Vereinen nicht angehören',
        'Ein neues Vereinsgesetz erlaubt Frauen die Mitgliedschaft in Parteien',
        'Der Rat der Volksbeauftragten verkündet das Frauenwahlrecht',
        'Frauen wählen die Nationalversammlung und werden gewählt',
      ],
      'Erst 1908 fiel das Vereinsverbot, 1918 folgte das Wahlrecht, 1919 wurde es erstmals genutzt.',
    ),
  ],
  [
    'kriterium',
    'Ein Sachurteil ordnet Ergebnisse an überprüfbaren Befunden ein. Ein Werturteil misst sie an heutigen Werten.',
    classify(
      'Aussagen über Frauen in der deutschen Geschichte: Sachurteil oder Werturteil?',
      ['Sachurteil', 'Werturteil'],
      [
        ['Das Wahlrecht von 1919 änderte die Zusammensetzung der Parlamente', 0],
        ['Das Familienrecht blieb lange hinter der Verfassung zurück', 0],
        ['Es ist ungerecht, dass Frauen so lange warten mussten', 1],
        ['Die Frauen von 1919 verdienen unsere Bewunderung', 1],
      ],
      'Sachurteile lassen sich mit Quellen stützen oder widerlegen. Werturteile brauchen einen offengelegten Wertmaßstab.',
    ),
  ],
])

// ---------------------------------------------------------------------------
// H  Wahlbereich: Juden in Deutschland zwischen Ausgrenzung und Integration
// ---------------------------------------------------------------------------
const EDIKT = 'Edikt vom 11. März 1812, German History in Documents and Images'

const JUDEN = topic('juden', 'Jüdische Emanzipation', [
  [
    'edikt-rechte',
    'Im Zuge der preußischen Reformen erließ König Friedrich Wilhelm III. 1812 ein Edikt über die bürgerlichen Verhältnisse der Juden. Es war an Bedingungen geknüpft.',
    source({
      mode: 'text',
      question: 'Edikt von 1812: Welche Stellen gewähren Rechte, welche stellen Bedingungen oder behalten dem Staat eine Entscheidung vor?',
      source: original('König Friedrich Wilhelm III.', 'Edikt über die Juden, §§ 1, 2, 8 und 9 (Auszüge)', 1812, EDIKT),
      categories: ['gewährt', 'vorbehalten'],
      segments: [
        { text: 'Die in Unsern Staaten jetzt wohnhaften, mit General-Privilegien, […] versehenen Juden und deren Familien sind für Einländer und Preußische Staatsbürger zu achten.', category: 'gewährt' },
        { text: 'Sie können daher akademische Lehr- und Schul- auch Gemeinde-Aemter […] verwalten.', category: 'gewährt' },
        { text: 'In wie fern die Juden zu andern öffentlichen Bedienungen und Staats-Aemtern zugelassen werden können, behalten Wir Uns vor, in der Folge der Zeit, gesetzlich zu bestimmen.', category: 'vorbehalten' },
        { text: '[…] wird aber nur unter der Verpflichtung gestattet: daß sie fest bestimmte Familien-Namen führen, […]', category: 'vorbehalten' },
      ],
      solution: 'Gewährt: Staatsbürgerschaft und Ämter; vorbehalten: weitere Staatsämter und die Bedingung fester Familiennamen',
      explanation: 'Die Gleichstellung war unvollständig. Für viele Staatsämter behielt sich die Regierung das letzte Wort vor.',
    }),
    'edikt',
  ],
  [
    'edikt-bedingung',
    'Das Edikt verlangte feste Familiennamen und die Verwendung der deutschen oder einer anderen lebenden Sprache in Geschäftsbüchern und Verträgen. Wer die Bedingungen erfüllte, galt als preußischer Staatsbürger.',
    mc(
      'Preußen knüpfte 1812 die Staatsbürgerschaft an feste Namen und eine lebende Sprache im Geschäftsverkehr. Welcher Gedanke steckt dahinter?',
      'Gleiche Rechte sollten mit Anpassung an die staatliche Ordnung und ihre Kontrolle verbunden werden',
      [
        'Der Staat wollte den jüdischen Glauben schrittweise verbieten und die bestehenden Gemeinden auflösen',
        'Juden sollten ihre Rechte erst dann erhalten, wenn sie zum christlichen Glauben übergetreten waren',
        'Die Regierung wollte Juden mit diesen Auflagen dauerhaft von Handel, Handwerk und Gewerbe fernhalten',
      ],
      'Die Bedingungen erleichterten Verwaltung und Kontrolle. Ein Übertritt wurde nicht verlangt, das Edikt nannte auch die Gewerbefreiheit.',
    ),
    'edikt',
  ],
  [
    'gesetz-1869',
    'Preußen regelte die Stellung der Juden 1812 in einem Edikt, der Norddeutsche Bund erließ 1869 ein Gesetz über die Konfessionen. Zwischen beiden liegen mehr als fünfzig Jahre.',
    source({
      mode: 'text',
      question: 'Staatsämter für Juden, 1812 und 1869: Welche Stelle lässt die Zulassung noch offen, welche schließen Beschränkungen wegen des Glaubens aus?',
      source: original('König Friedrich Wilhelm III.', 'Edikt über die Juden, §§ 8 und 9 (Auszüge)', 1812, EDIKT),
      categories: ['offen', 'schließt aus'],
      segments: [
        { text: 'Sie können daher akademische Lehr- und Schul- auch Gemeinde-Aemter […] verwalten.' },
        { text: 'In wie fern die Juden zu andern öffentlichen Bedienungen und Staats-Aemtern zugelassen werden können, behalten Wir Uns vor, in der Folge der Zeit, gesetzlich zu bestimmen.', category: 'offen' },
      ],
      second: {
        source: original('Norddeutscher Bund', 'Gesetz über die Gleichberechtigung der Konfessionen', 1869, 'German History in Documents and Images, Dokument 598'),
        segments: [
          { text: 'Alle noch bestehenden, aus der Verschiedenheit des religiösen Bekenntnisses hergeleiteten Beschränkungen der bürgerlichen und staatsbürgerlichen Rechte werden hierdurch aufgehoben.', category: 'schließt aus' },
          { text: 'Insbesondere soll die Befähigung zur Theilnahme an der Gemeinde- und Landesvertretung und zur Bekleidung öffentlicher Ämter vom religiösen Bekenntniß unabhängig sein.', category: 'schließt aus' },
        ],
      },
      solution: 'Offen: § 9 des Edikts; schließt aus: beide Sätze des Gesetzes von 1869',
      explanation: 'Erst 1869 wurde die Gleichstellung bei öffentlichen Ämtern rechtlich ausgesprochen. Im Alltag blieben Zurücksetzungen, etwa bei Beförderungen.',
    }),
    ['g1869', 'edikt'],
  ],
  [
    'mommsen-rechte',
    'Der Historiker Theodor Mommsen griff 1880 in den Berliner Antisemitismusstreit ein. Er verteidigte die Rechtsgleichheit, hatte aber auch eigene Erwartungen an Juden.',
    source({
      mode: 'text',
      question: 'Der Historiker Theodor Mommsen 1880 im Antisemitismusstreit: Welche Stellen verteidigen die Rechtsgleichheit der Juden, welche fordern von ihnen Anpassung?',
      source: original('Theodor Mommsen', 'Auch ein Wort über unser Judenthum (Auszüge)', 1880, 'Reden und Aufsätze, Projekt Gutenberg'),
      categories: ['Gleichheit', 'Anpassung'],
      segments: [
        { text: '[…] tritt nun als drittes ins Leben die Mißgeburt des nationalen Gefühls, der Feldzug der Antisemiten.' },
        { text: 'Selbstverständlich ist unsere Nation durch Recht und Ehre verpflichtet sie in ihrer Rechtsgleichheit zu schützen, […]', category: 'Gleichheit' },
        { text: '[…] diese unsere Pflicht, die wir vor allem uns selbst schulden, hängt keineswegs ab von dem Wohlverhalten der Juden.', category: 'Gleichheit' },
        { text: '[…] es ist ihre Pflicht, soweit sie es können ohne gegen ihr Gewissen zu handeln, auch ihrerseits die Sonderart nach bestem Vermögen von sich zu tun […].', category: 'Anpassung' },
      ],
      solution: 'Gleichheit: Pflicht zum Schutz, unabhängig vom Verhalten; Anpassung: die Sonderart ablegen',
      explanation: 'Mommsen wandte sich gegen die Hetze und erwartete zugleich Angleichung. Beides gehört zu seiner Haltung.',
    }),
    'mommsen',
  ],
  [
    'mommsen-urteil',
    'Verteidiger der Gleichberechtigung konnten im 19. Jahrhundert zugleich Anpassung verlangen. Diese Spannung wird bis heute diskutiert.',
    mc(
      'Mommsen verteidigte 1880 die Rechtsgleichheit und verlangte zugleich Anpassung. Welches Sachurteil passt am besten?',
      'Er stand gegen die antisemitische Kampagne, erwartete aber, dass Juden ihre Besonderheit zurücknehmen',
      [
        'Er unterstützte die antisemitische Kampagne und wollte die Gleichberechtigung zurücknehmen',
        'Er hielt jüdische Besonderheit für wünschenswert und lehnte Forderungen nach Anpassung ab',
        'Er sah in der Frage eine religiöse Privatsache und hielt sich aus dem Streit heraus',
      ],
      'Er ist weder reiner Gegner noch reiner Fürsprecher aus heutiger Sicht. Die Quelle zeigt beide Seiten.',
    ),
    'mommsen',
  ],
  [
    'etappen',
    'Der Weg der rechtlichen Stellung verlief nicht geradlinig. Fortschritte wurden auch zurückgenommen.',
    timeline({
      mode: 'place',
      axis: { min: 1800, max: 2000, tickStep: 50 },
      events: [
        { label: 'Zentralrat der Juden wird gegründet', year: 1950, tolerance: 5 },
        { label: 'Edikt in Preußen', year: 1812, tolerance: 4 },
        { label: 'Konfessionen rechtlich gleich', year: 1869, tolerance: 5 },
        { label: 'Nürnberger Gesetze', year: 1935, tolerance: 3 },
      ],
      question: 'Juden in Deutschland: Lege die Stationen auf den Zeitstrahl.',
      solution: '1812, 1869, 1935, 1950',
      explanation: 'Die NS-Gesetze hoben die Gleichstellung auf. Nach 1945 entstand jüdisches Leben in Deutschland neu.',
    }),
  ],
  [
    'emanzipation-integration',
    'Emanzipation, Integration und Assimilation meinen Verschiedenes. In Debatten werden die Wörter oft vermischt.',
    match(
      'Ordne jedem Begriff die passende Bedeutung zu.',
      [
        ['Emanzipation', 'Rechtliche Gleichstellung der Bürger'],
        ['Integration', 'Teilhabe an der Gesellschaft mit eigener Identität'],
        ['Assimilation', 'Angleichung bis zum Verlust von Unterschieden'],
      ],
      'Verbot, die eigene Religion auszuüben',
      'Die Begriffe helfen zu prüfen, was Staat und Mehrheit verlangten und was Juden selbst wollten.',
    ),
  ],
  [
    'recht-alltag',
    'Rechtliche Gleichstellung bedeutete noch keine gesellschaftliche Anerkennung. Behörden, Vereine und Arbeitgeber konnten Menschen auch ohne Gesetz zurücksetzen.',
    classify(
      'Kaiserreich: Gehört die Aussage zur rechtlichen Lage oder zur Erfahrung im Alltag?',
      ['Rechtslage', 'Alltag'],
      [
        ['Das Gesetz von 1869 verbietet Beschränkungen aus Glaubensgründen', 0],
        ['Männer dürfen den Reichstag unabhängig vom Glauben wählen', 0],
        ['Offizierslaufbahnen blieben Juden meist verschlossen', 1],
        ['Vereine und Studentenverbindungen nahmen Juden oft nicht auf', 1],
      ],
      'Der Unterschied zwischen Gesetz und Praxis erklärt, warum die Emanzipation als unvollendet galt.',
    ),
    'alltag',
  ],
  [
    'antisemitismus',
    'Seit den 1870er Jahren trat eine neue Form der Judenfeindschaft auf. Sie begründete Ablehnung nicht mehr nur religiös.',
    mc(
      'Was war am modernen Antisemitismus gegenüber älterer religiöser Judenfeindschaft besonders folgenreich?',
      'Er erklärte Juden zu einer unveränderlichen Gruppe, die auch ein Übertritt nicht ändern konnte',
      [
        'Er forderte, Juden durch einen Übertritt zum Christentum rechtlich und sozial gleichzustellen',
        'Er richtete sich gegen ältere Gesetze, die Juden schlechter stellten als die übrige Bevölkerung',
        'Er beschränkte sich auf Streitfragen der Lehre, die innerhalb der Kirchen ausgetragen wurden',
      ],
      'Rassistische Vorstellungen machten Anpassung wertlos. Das unterschied sie von der Forderung, sich taufen zu lassen.',
    ),
    'antisemitismus',
  ],
  [
    'reaktionen',
    'Juden in Deutschland reagierten auf Ausgrenzung sehr verschieden. Manche suchten den Schutz des Rechts, andere neue Wege.',
    match(
      'Ordne jeder Reaktion das Ziel zu, das sie verfolgte.',
      [
        ['Gründung eines Abwehrvereins', 'Rechte im deutschen Staat verteidigen'],
        ['Zionistische Bewegung', 'Eine eigene Heimstätte als Antwort auf Ausgrenzung suchen'],
        ['Übertritt zum Christentum', 'Zugang zu Laufbahnen und Anerkennung erhoffen'],
      ],
      'Eine neue Existenz in den USA aufbauen',
      'Die Wege zeigen, dass Juden selbst handelten und nicht nur Gegenstand der Politik waren.',
    ),
  ],
  [
    'ursache',
    'Die Geschichte der Gleichstellung hing mit politischen Umbrüchen zusammen. Neue Staaten und Regierungen setzten neues Recht.',
    cause(
      'Verbinde jeden Umbruch mit seiner Folge für die Stellung der Juden.',
      [
        ['Preußische Reformen nach 1806', 'Juden werden Staatsbürger, aber mit Vorbehalten'],
        ['Reichsgründung 1871', 'Die Gleichstellung gilt im ganzen Reich'],
        ['Machtübernahme 1933', 'Rechte werden schrittweise entzogen'],
        ['Gründung der Bundesrepublik', 'Ein Grundgesetz verbietet Benachteiligung wegen des Glaubens'],
      ],
      'Politische Wendepunkte bestimmten, ob Recht schützte oder ausschloss.',
    ),
  ],
  [
    'nach1945',
    'Nach 1945 lebten nur noch wenige Juden in Deutschland. Seit 1991 kamen viele aus der ehemaligen Sowjetunion hinzu.',
    mc(
      'Warum veränderte die Zuwanderung aus der ehemaligen Sowjetunion die jüdischen Gemeinden in Deutschland stark?',
      'Die neuen Mitglieder brachten andere Sprache und Erfahrungen mit, sodass Gemeinden wuchsen und sich wandelten',
      [
        'Die Zuwanderer gründeten eine eigene Religionsgemeinschaft und mieden die bestehenden Gemeinden vor Ort',
        'Die Zuwanderung beendete das bisherige Gemeindeleben, weil viele ältere Mitglieder deshalb fortzogen',
        'Der Staat schloss die bisherigen Gemeinden und ersetzte sie durch Verbände nach sowjetischem Vorbild',
      ],
      'Viele Gemeinden wurden größer. Zugleich mussten Sprache, Religion und Alltag neu verbunden werden.',
    ),
    'nach1945',
  ],
  [
    'forschung-frage',
    'In der Forschung wird gefragt, ob die Geschichte der Juden in Deutschland vor 1933 als gelungene oder gescheiterte Integration zu sehen ist. Wer das Ende kennt, deutet frühere Jahre leicht anders.',
    multi(
      'Welche zwei Befunde sprechen dafür, die Zeit vor 1933 nicht nur vom Ende her zu betrachten?',
      ['Viele Juden waren in Wissenschaft, Wirtschaft und Politik tätig', 'Jüdische Organisationen verteidigten Rechte vor Gerichten'],
      ['Die NS-Regierung entzog ab 1933 Schritt für Schritt Rechte', 'Antisemitische Parteien traten im Kaiserreich auf'],
      'Die beiden anderen Befunde sind richtig, beschreiben aber die Ausgrenzung. Wer nur vom Ende her liest, übersieht Handlungsmöglichkeiten.',
    ),
  ],
  [
    'weg',
    'Zwischen Aufklärung und Kaiserreich verbesserte sich die rechtliche Stellung der Juden schrittweise. Der Weg war umkämpft.',
    sort(
      'Juden in Deutschland: Ordne die Ereignisse (frühestes zuerst).',
      [
        'Preußen erklärt Juden unter Bedingungen zu Staatsbürgern',
        'Der Norddeutsche Bund hebt religiöse Beschränkungen auf',
        'Im Berliner Antisemitismusstreit wird über Juden gestritten',
        'Die Nürnberger Gesetze entziehen Juden Rechte',
      ],
      'Auf rechtliche Gleichstellung folgten neue Angriffe. Gleichstellung war nicht dauerhaft gesichert.',
    ),
  ],
  [
    'quellenpruefung',
    'Ein Gesetz sagt, was gelten soll. Ob es so gehandhabt wurde, zeigen andere Quellen.',
    classify(
      'Welche Quelle beantwortet welche Frage? Ordne zu.',
      ['Rechtslage', 'Praxis'],
      [
        ['Der Text eines Gesetzes von 1869', 0],
        ['Ein königliches Edikt von 1812', 0],
        ['Eine Statistik zu Offizieren nach Konfession', 1],
        ['Erinnerungen eines Abgewiesenen', 1],
      ],
      'Beide Arten ergänzen sich. Ein Gesetz allein belegt nicht, wie es angewendet wurde.',
    ),
  ],
])

export const GESCHICHTE_OS_LK11_LB1D_GENERATORS: Record<string, Topic['generate']> = {
  'ge-lk11-lb1-macht': MACHT,
  'ge-lk11-lb1-technik': TECHNIK,
  'ge-lk11-lb1-fallstudie-2': FALLSTUDIE,
  'ge-lk11-lb1-kontinuitaet': KONTINUITAET,
  'ge-lk11-lb1-international': INTERNATIONAL,
  'ge-lk11-lbw-usa': USA,
  'ge-lk11-lbw-frauen__neu': FRAUEN,
  'ge-lk11-lbw-juden__neu': JUDEN,
}
