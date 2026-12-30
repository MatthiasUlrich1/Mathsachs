/**
 * Geschichte Klasse 9, LB1 „Europa nach dem Ersten Weltkrieg“ und LB4 „Längsschnitt Außenpolitik“ (Paket K9 P4):
 * Neu-Kopien zu den Themen mit eigener Bank und Füllung der leeren Themen. Die Originale bleiben unverändert.
 * Belege: docs/lehrplan-mapping/geschichte-belege-p4.md.
 */
import type { Rng } from '../lib/rng'
import { bioFw, classifySlotsTask, matchTermsTask, shuffleChoices, sortChronologyTask } from './biologieHelpers'
import { constitutionTask, type ConstitutionTaskInput } from './constitutionTaskHelpers'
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
    const dedupeKey = `ge:k9p4:${name}:${key}`
    const facts = fact ? [fact].flat().map((f) => `ge:k9p4:fakt:${f}`) : []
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
// LB1: Versailler Vertrag und Pariser Vorortverträge
// ---------------------------------------------------------------------------
const VERSAILLES = topic('versailles', 'Friedensvertrag von Versailles', [
  [
    'art231-beleg',
    'Der Vertrag umfasst 440 Artikel. Die deutsche Seite durfte an den Verhandlungen nicht teilnehmen und nur schriftlich Stellung nehmen.',
    source({
      mode: 'evidence',
      question: 'Artikel 231: Markiere die Stelle, die diese Aussage belegt.',
      source: { ...original('Alliierte und assoziierte Regierungen', 'Versailler Vertrag, Artikel 231', 1919, '28. Juni 1919, deutsche Fassung'), kind: 'translation' },
      statement: 'Laut Vertrag haben die Siegermächte den Krieg nicht freiwillig geführt.',
      segments: [
        { text: 'Die alliierten und assoziierten Regierungen erklären, und Deutschland erkennt an,' },
        { text: 'daß Deutschland und seine Verbündeten als Urheber für alle Verluste und Schäden verantwortlich sind,' },
        { text: 'die die alliierten und assoziierten Regierungen und ihre Staatsangehörigen' },
        { text: 'infolge des ihnen durch den Angriff Deutschlands und seiner Verbündeten aufgezwungenen Krieges erlitten haben.', evidence: true },
      ],
      solution: 'infolge des ihnen durch den Angriff Deutschlands und seiner Verbündeten aufgezwungenen Krieges',
      explanation: 'Der letzte Teil nennt den Krieg durch den Angriff Deutschlands und seiner Verbündeten „aufgezwungen“. Damit wird ihre Haftung für die Schäden begründet.',
    }),
    'art231',
  ],
  [
    'art231-zweck',
    'Über die Deutung von Artikel 231 wurde in Deutschland jahrelang gestritten. Viele empfanden ihn als moralisches Urteil über das ganze Volk.',
    mc(
      'Welche Aufgabe hatte Artikel 231 vor allem im Gefüge des Vertrags?',
      'Er begründete rechtlich die Ansprüche auf Reparationen',
      [
        'Er legte den genauen Verlauf der neuen Ostgrenze fest',
        'Er bestimmte die Höchststärke von Heer und Kriegsmarine',
        'Er regelte den Beitritt Deutschlands zum Völkerbund',
      ],
      'Der Artikel steht am Anfang des Teils über Wiedergutmachungen. Er sollte die Zahlungsforderungen juristisch und moralisch stützen.',
    ),
    'art231',
  ],
  [
    'heer',
    'Der fünfte Teil des Vertrags regelt Land-, See- und Luftstreitkräfte. Die allgemeine Wehrpflicht wurde abgeschafft.',
    write(
      'Wie viele Mann durfte das deutsche Heer nach Artikel 160 höchstens umfassen?',
      ['100000', '100 000', '100.000', 'hunderttausend', 'einhunderttausend', '100000 Mann', '100.000 Mann'],
      'Das Heer durfte einschließlich der Offiziere nicht mehr als 100 000 Mann umfassen und nur für Ordnung im Inneren und Grenzschutz dienen.',
    ),
    'abruestung',
  ],
  [
    'arten',
    'Die Bestimmungen trafen das Land auf verschiedenen Gebieten. Manche galten dauerhaft, andere waren befristet.',
    classify(
      'Welchen Bereich betrifft die Bestimmung? Ordne zu.',
      ['Gebiet', 'Militär', 'Wirtschaft'],
      [
        ['Elsass-Lothringen kommt an Frankreich', 0],
        ['Posen und große Teile Westpreußens gehen an Polen', 0],
        ['Die allgemeine Wehrpflicht entfällt', 1],
        ['Deutschland darf keine Luftstreitkräfte unterhalten', 1],
        ['Lokomotiven und Eisenbahnwagen sind abzuliefern', 2],
        ['Kohlelieferungen an die Sieger werden verlangt', 2],
      ],
      'Territoriale, militärische und wirtschaftliche Auflagen griffen ineinander. Die Höhe der Geldzahlungen wurde erst später festgelegt.',
    ),
    'gebiete',
  ],
  [
    'karte-staedte',
    'Deutschland verlor nach dem Vertrag rund ein Siebtel seines Gebiets. Die Karte zeigt Küsten und Flüsse, keine Staatsgrenzen.',
    map({
      mode: 'select',
      map: 'europa',
      question: 'Alle Städte lagen 1914 im Deutschen Reich. Welche gehörten nach 1920 nicht mehr dazu? Wähle vier.',
      places: [
        { id: 'strassburg', name: 'Straßburg', lon: 7.75, lat: 48.58 },
        { id: 'posen', name: 'Posen', lon: 16.93, lat: 52.41 },
        { id: 'apenrade', name: 'Apenrade', lon: 9.42, lat: 55.04 },
        { id: 'memel', name: 'Memel', lon: 21.14, lat: 55.71 },
        { id: 'breslau', name: 'Breslau', lon: 17.03, lat: 51.11 },
        { id: 'koenigsberg', name: 'Königsberg', lon: 20.51, lat: 54.71 },
        { id: 'hamburg', name: 'Hamburg', lon: 9.99, lat: 53.55 },
        { id: 'muenchen', name: 'München', lon: 11.58, lat: 48.14 },
      ],
      targets: ['strassburg', 'posen', 'apenrade', 'memel'],
      window: [3, 46, 24, 57],
      names: true,
      solution: 'Straßburg, Posen, Apenrade, Memel',
      explanation: 'Straßburg wurde französisch, Posen polnisch, Apenrade nach einer Abstimmung dänisch. Das Memelgebiet wurde abgetrennt und 1923 von Litauen besetzt.',
    }),
    'gebiete',
  ],
  [
    'status',
    'Nicht alle Gebiete wechselten auf dieselbe Weise den Staat. Teilweise entschied die Bevölkerung, teilweise wurde ein Gebiet unter internationale Aufsicht gestellt.',
    match(
      'Ordne jedem Gebiet die Regelung zu.',
      [
        ['Saargebiet', '15 Jahre unter Völkerbund, dann Abstimmung'],
        ['Danzig', 'Freie Stadt unter dem Schutz des Völkerbunds'],
        ['Nordschleswig', 'Abstimmung, danach Anschluss an Dänemark'],
        ['Eupen-Malmedy', 'Übergang an Belgien'],
      ],
      'Übergang an die Niederlande',
      'Im Saargebiet stimmte 1935 eine große Mehrheit für die Rückkehr zu Deutschland.',
    ),
    'gebiete',
  ],
  [
    'vororte',
    'Die Sieger schlossen mit jedem unterlegenen Staat einen eigenen Vertrag. Alle wurden in Vororten von Paris unterzeichnet.',
    match(
      'Ordne jedem Vertrag den besiegten Staat zu.',
      [
        ['Saint-Germain (1919)', 'Österreich'],
        ['Trianon (1920)', 'Ungarn'],
        ['Neuilly (1919)', 'Bulgarien'],
        ['Sèvres (1920)', 'Osmanisches Reich'],
      ],
      'Rumänien',
      'Zusammen mit dem Vertrag von Versailles bilden sie die Pariser Vorortverträge. Den Vertrag von Sèvres ersetzte 1923 der Vertrag von Lausanne.',
    ),
  ],
  [
    'weg',
    'Zwischen dem Ende der Kämpfe und dem Inkrafttreten des Vertrags vergingen mehr als ein Jahr. In dieser Zeit stritten Sieger wie Besiegte über den Frieden.',
    timeline({
      mode: 'place',
      question: 'Lege die vier Schritte auf den Zeitstrahl.',
      axis: { unit: 'date', min: '1918-09-01', max: '1920-03-01', step: 'month' },
      events: [
        { label: 'Waffenstillstand', date: '1918-11-01', tolerance: 1 },
        { label: 'Unterschrift in Versailles', date: '1919-06-01', tolerance: 1 },
        { label: 'US-Senat lehnt erstmals ab', date: '1919-11-01', tolerance: 1 },
        { label: 'Vertrag tritt in Kraft', date: '1920-01-01', tolerance: 1 },
      ],
      solution: 'November 1918 Waffenstillstand, Juni 1919 Unterschrift, November 1919 Nein des US-Senats, Januar 1920 Inkrafttreten',
      explanation: 'Die USA ratifizierten den Vertrag nicht. Sie schlossen 1921 einen eigenen Friedensvertrag mit Deutschland.',
    }),
  ],
  [
    'folgen',
    'Die Bestimmungen hatten ganz unterschiedliche Wirkungen. Manche zeigten sich sofort, andere erst nach Jahren.',
    cause(
      'Verbinde jede Ursache mit ihrer Folge.',
      [
        ['Der US-Senat lehnt den Vertrag ab', 'Die USA fehlen als Mitglied im Völkerbund'],
        ['Deutschland darf nicht mündlich verhandeln', 'Gegner sprechen von einem „Diktat“'],
        ['Das Rheinland wird entmilitarisiert', 'Frankreich gewinnt eine Sicherheitszone'],
        ['Deutschland bleibt mit Lieferungen im Rückstand', 'Frankreich und Belgien besetzen 1923 das Ruhrgebiet'],
      ],
      'Der Vertrag sollte Sicherheit schaffen, erzeugte aber auch Verbitterung und neue Konflikte.',
    ),
    'senat',
  ],
  [
    'scheidemann',
    'Am 12. Mai 1919 beriet die Nationalversammlung in Berlin über die Friedensbedingungen. Ministerpräsident Philipp Scheidemann (SPD) sprach für die Regierung.',
    quote(
      'Was bringt Scheidemann mit diesem Bild zum Ausdruck?',
      'Welche Hand müßte nicht verdorren, die sich und uns in diese Fesseln legt?',
      'Philipp Scheidemann (SPD), Nationalversammlung, 12. Mai 1919',
      'Kein Verantwortlicher könne diese Bedingungen unterschreiben',
      [
        'Die Sieger sollten die Unterschrift mit Gewalt erzwingen',
        'Die Abgeordneten sollten den Vertrag ohne Debatte billigen',
        'Die Reparationen seien für das Land leicht zu tragen',
      ],
      'Scheidemann nannte den Vertrag für die Regierung unannehmbar. Er trat im Juni zurück; die Nationalversammlung stimmte unter Druck dennoch zu.',
    ),
    'scheidemann',
  ],
  [
    'sach-wert',
    'Aussagen über den Vertrag können nachprüfbare Regelungen wiedergeben oder ein Urteil ausdrücken. Beides sollte man trennen.',
    classify(
      'Regelung des Vertrags oder Urteil darüber? Ordne zu.',
      ['Regelung im Vertrag', 'Urteil über den Vertrag'],
      [
        ['Die Kriegsmarine wird stark begrenzt', 0],
        ['Die deutschen Kolonien müssen abgegeben werden', 0],
        ['Ein Ausschuss setzt die Höhe der Zahlungen fest', 0],
        ['Der Friede ist eine Schande für ein großes Volk', 1],
        ['Die Bedingungen sind viel zu milde', 1],
        ['Die Sieger handeln gerecht an einem Angreifer', 1],
      ],
      'Urteile fielen je nach Land und Lager verschieden aus. In Frankreich hielten manche den Vertrag für zu nachsichtig, in Deutschland galt er vielen als zu hart.',
    ),
  ],
  [
    'abstimmung',
    'Der Vertrag sah in mehreren Gebieten Volksabstimmungen vor. In anderen wechselte das Gebiet ohne eine solche Befragung.',
    multi(
      'In welchen Gebieten sah der Vertrag eine Volksabstimmung vor? Wähle alle aus.',
      ['Oberschlesien', 'Nordschleswig', 'Saargebiet'],
      ['Elsass-Lothringen', 'Posen'],
      'Oberschlesien und Nordschleswig stimmten in den ersten Jahren ab, das Saargebiet 1935. Elsass-Lothringen und Posen wechselten ohne Befragung.',
    ),
    'gebiete',
  ],
  [
    'deutung',
    'Historikerinnen und Historiker bewerten den Vertrag heute unterschiedlich. Gestritten wird über Härte, Spielräume und Folgen.',
    source({
      mode: 'text',
      question: 'Ein erfundener Rückblick: Markiere, was für eine harte und was für eine begrenzte Belastung spricht.',
      source: example('Zwei Stimmen über den Versailler Vertrag', 1929),
      categories: ['Harte Belastung', 'Spielraum blieb'],
      segments: [
        { text: 'Die Gruben an der Saar arbeiten nun für Frankreich.', category: 'Harte Belastung' },
        { text: 'Das Reich blieb als Staat erhalten und wurde nicht aufgeteilt.', category: 'Spielraum blieb' },
        { text: 'Der Vertrag wurde in Versailles unterzeichnet.' },
        { text: 'Die Zahlungen lasten auf jedem Haushalt.', category: 'Harte Belastung' },
        { text: 'Über die Höhe der Raten ließ sich später neu verhandeln.', category: 'Spielraum blieb' },
        { text: 'Die Delegation reiste mit der Eisenbahn an.' },
      ],
      solution: 'Harte Belastung: Saar, Zahlungen. Spielraum: Reich erhalten, Raten neu verhandelbar.',
      explanation: 'Deutschland verlor viel, blieb aber eine Großmacht. Die Reparationen wurden 1924 und 1929 neu geregelt.',
    }),
  ],
  [
    'kirby',
    'US-Zeichner kommentierten 1920 heftig, dass der Senat in Washington den Friedensvertrag nicht annahm. Der Zeichner Rollin Kirby arbeitete für eine New Yorker Zeitung.',
    source({
      mode: 'image',
      question: 'Deute die Karikatur von 1920: Ordne jedem Punkt die passende Deutung zu.',
      source: original('Rollin Kirby', 'The Accuser (Die Anklägerin)', 1920, 'Karikatur vom 22. März 1920'),
      image: {
        src: '/history/ge-k9p4-kirby.jpg',
        alt: 'Zeichnung: Eine Frau in langem Gewand zeigt anklagend auf einen Mann mit Dolch; am Boden liegt eine zweite Frau. Alle tragen englische Beschriftungen.',
        attribution: 'Rollin Kirby, 1920, gemeinfrei (Wikimedia Commons)',
        width: 500,
        height: 648,
      },
      points: [
        { x: 20, y: 48, meaning: 'Die Menschheit erhebt Anklage', detail: 'Frau links, beschriftet mit Humanity' },
        { x: 68, y: 49, meaning: 'Der US-Senat wird als Täter dargestellt', detail: 'Mann rechts, beschriftet mit U.S. Senate' },
        { x: 63, y: 66, meaning: 'Der Friedensvertrag liegt wie tot am Boden', detail: 'Liegende Frau, beschriftet mit Treaty of Peace' },
      ],
      distractors: ['Deutschland jubelt über die Unterschrift'],
      solution: 'Menschheit klagt an, Senat als Täter, Vertrag am Boden',
      explanation: 'Der Senat verweigerte die Zustimmung. Der Zeichner stellt das als Tat gegen den Frieden dar.',
    }),
    'senat',
  ],
  [
    'anschluss',
    'Artikel 80 verpflichtete Deutschland, die Unabhängigkeit eines Nachbarstaates zu achten. Änderungen waren nur mit Zustimmung des Völkerbundsrats möglich.',
    write(
      'Mit welchem Nachbarstaat durfte sich Deutschland nach dem Vertrag nicht zusammenschließen?',
      ['Österreich', 'Oesterreich', 'Deutschösterreich', 'mit Österreich'],
      'Das „Anschlussverbot“ traf auch Wünsche vieler Menschen in Österreich. Sie galten den Siegern als Stärkung Deutschlands.',
    ),
    'anschluss',
  ],
  [
    'rheinland',
    'Artikel 42 und 43 betreffen das Land beiderseits des Rheins. Sie sollten einen plötzlichen Angriff nach Westen erschweren.',
    mc(
      'Was bedeutete die Entmilitarisierung des Rheinlandes?',
      'Deutschland durfte dort keine Truppen und Festungen haben',
      [
        'Das Gebiet ging dauerhaft in französischen Besitz über',
        'Die Bewohner verloren ihre deutsche Staatsangehörigkeit',
        'Deutsche Fabriken durften dort keine Waren mehr herstellen',
      ],
      'Die Zone lag links des Rheins und reichte 50 Kilometer nach Osten. Das Gebiet blieb deutsch, wurde aber zeitweise von alliierten Truppen besetzt.',
    ),
    'rheinland',
  ],
])

// ---------------------------------------------------------------------------
// LB1 Überblick: liberale Demokratie, Sowjetsystem, Völkerbundordnung im Vergleich
// ---------------------------------------------------------------------------
const NACHKRIEG = topic('nachwk1', 'Zwischenkriegszeit', [
  [
    'modelle',
    'Nach 1917 gab es verschiedene Antworten auf die Frage, wie Staaten und Gesellschaften organisiert sein sollten. Jede versprach, die Ursachen des Krieges zu überwinden.',
    classify(
      'Zu welcher Vorstellung gehört die Aussage? Ordne zu.',
      ['Liberale Demokratie', 'Sowjetsystem', 'Völkerbundordnung'],
      [
        ['Mehrere Parteien ringen in Wahlen um die Macht', 0],
        ['Grundrechte schützen Einzelne vor dem Staat', 0],
        ['Fabriken und Boden sollen dem Gemeinwesen gehören', 1],
        ['Eine Partei führt im Namen der Arbeiter', 1],
        ['Staaten beraten Streitfälle vor gemeinsamen Gremien', 2],
        ['Ein Angriff soll alle Mitglieder angehen', 2],
      ],
      'Demokratie und Sowjetsystem sind Ordnungen innerhalb eines Staates, der Völkerbund regelt das Verhältnis zwischen Staaten.',
    ),
  ],
  [
    'begriffe',
    'Viele Begriffe der Zwischenkriegszeit sind noch heute gebräuchlich. Man sollte ihre Bedeutung genau unterscheiden.',
    match(
      'Ordne jedem Begriff seine Erklärung zu.',
      [
        ['Parlamentarismus', 'Die Regierung braucht das Vertrauen der Volksvertretung'],
        ['Räterepublik', 'Gewählte Räte sollen alle Gewalt ausüben'],
        ['Kollektive Sicherheit', 'Mitglieder stehen gemeinsam gegen einen Friedensbrecher'],
        ['Selbstbestimmungsrecht', 'Völker entscheiden über ihre staatliche Zugehörigkeit'],
      ],
      'Ein Herrscher regiert ohne Verfassung',
      'Die Begriffe stehen für unterschiedliche Vorstellungen davon, wer entscheiden soll und wie Frieden gesichert wird.',
    ),
  ],
  [
    'satzung-beleg',
    'Die Satzung des Völkerbunds war Teil des Versailler Vertrags und der anderen Vorortverträge. Ihre Einleitung nennt die Ziele.',
    source({
      mode: 'evidence',
      question: 'Markiere die Stellen, die das Ziel des Friedens benennen.',
      source: { ...original('Pariser Friedenskonferenz', 'Satzung des Völkerbunds, Einleitung', 1919, 'deutsche Fassung im Versailler Vertrag'), kind: 'translation' },
      statement: 'Der Völkerbund soll den Frieden sichern.',
      segments: [
        { text: 'In der Erwägung, daß es zur Förderung der Zusammenarbeit unter den Nationen' },
        { text: 'und zur Gewährleistung des internationalen Friedens und der internationalen Sicherheit wesentlich ist,', evidence: true },
        { text: 'bestimmte Verpflichtungen zu übernehmen, nicht zum Kriege zu schreiten; […]', evidence: true },
        { text: 'die Vorschriften des internationalen Rechtes […] genau zu beobachten, […]' },
      ],
      solution: 'Gewährleistung des Friedens und der Sicherheit; Verpflichtung, nicht zum Kriege zu schreiten',
      explanation: 'Friede, Sicherheit und der Verzicht auf Krieg stehen im Mittelpunkt. Die Beachtung des Völkerrechts ist eine weitere Aufgabe.',
    }),
    'voelkerbund',
  ],
  [
    'jahre',
    'In wenigen Jahren veränderte sich die politische Ordnung Europas stark. Zwischen Kriegsende und Mitte der 1920er Jahre entstanden auch neue Diktaturen.',
    timeline({
      mode: 'place',
      question: 'Lege die vier Ereignisse auf den Zeitstrahl.',
      axis: { min: 1912, max: 1930, step: 1, tickStep: 5 },
      events: [
        { label: 'Oktoberrevolution in Russland', year: 1917, tolerance: 1 },
        { label: 'Völkerbund nimmt Arbeit auf', year: 1920, tolerance: 0 },
        { label: 'Mussolinis Marsch auf Rom', year: 1922, tolerance: 0 },
        { label: 'Staatsstreich in Polen', year: 1926, tolerance: 1 },
      ],
      solution: '1917 Oktoberrevolution, 1920 Völkerbund, 1922 Marsch auf Rom, 1926 Staatsstreich in Polen',
      explanation: 'Neben Demokratien entstanden früh Diktaturen: in Russland die der Bolschewiki, in Italien die der Faschisten.',
    }),
  ],
  [
    'folgen',
    'Der Krieg wirkte weit über das Schlachtfeld hinaus. In vielen Ländern stellten Menschen die alte Ordnung in Frage.',
    cause(
      'Verbinde jede Ursache mit ihrer Folge.',
      [
        ['Kaiserreiche verlieren den Krieg', 'Monarchien stürzen und Republiken entstehen'],
        ['Hunger und Kriegsmüdigkeit in Russland', 'Die Zarenherrschaft bricht 1917 zusammen'],
        ['Millionen Männer waren an der Front', 'Frauen übernehmen vermehrt Arbeit in Fabriken'],
        ['Staaten wollen neue Kriege verhindern', 'Sie gründen den Völkerbund'],
      ],
      'Die Folgen des Krieges beschleunigten politischen und gesellschaftlichen Wandel. Nicht jede Veränderung hielt dauerhaft.',
    ),
  ],
  [
    'sitz',
    'Der Völkerbund hatte eine Versammlung, einen Rat und ein ständiges Sekretariat. Sein Sitz lag in einem neutralen Land.',
    write(
      'In welcher Schweizer Stadt hatte der Völkerbund seinen Sitz?',
      ['Genf', 'in Genf', 'Geneva', 'Genève'],
      'Genf war Sitz des Völkerbunds. Heute befindet sich dort ein Büro der Vereinten Nationen.',
    ),
  ],
  [
    'schwaeche',
    'Der Völkerbund blieb in vielen Krisen machtlos. Das hatte mehrere Gründe, etwa fehlende Mitglieder.',
    mc(
      'Welche Regel erschwerte dem Völkerbund rasches Handeln besonders?',
      'Beschlüsse verlangten meist die Zustimmung aller',
      [
        'Nur Großmächte durften in der Versammlung reden',
        'Die Mitglieder mussten ihre Armeen sofort auflösen',
        'Verträge mit Nichtmitgliedern waren grundsätzlich verboten',
      ],
      'Die Einstimmigkeit erlaubte einzelnen Staaten, Entscheidungen zu blockieren. Eigene Truppen besaß der Völkerbund nicht.',
    ),
    'voelkerbund',
  ],
  [
    'usa',
    'US-Präsident Woodrow Wilson hatte die Idee eines Völkerbunds in seine 14 Punkte aufgenommen. Trotzdem traten die USA nie bei.',
    mc(
      'Warum wurden die USA nicht Mitglied im Völkerbund?',
      'Der US-Senat stimmte dem Vertragswerk nicht zu',
      [
        'Die Sieger in Europa lehnten die USA als Mitglied ab',
        'Der Völkerbund nahm nur europäische Staaten auf',
        'Die USA hatten im Krieg auf keiner Seite gekämpft',
      ],
      'Viele Amerikaner wollten sich nicht dauerhaft in europäische Konflikte hineinziehen lassen. Der Senat lehnte 1919 und 1920 ab.',
    ),
  ],
  [
    'karte-systeme',
    'Um 1929 wurden manche Staaten demokratisch regiert, andere von einer Partei oder einem Diktator. Die Karte zeigt die Grenzen dieser Zeit.',
    map({
      mode: 'color',
      map: 'europa-1929',
      question: 'Europa um 1929: Färbe Frankreich, Großbritannien, die Sowjetunion, Italien und die Schweiz nach ihrer Regierungsform. Ein Staat auf der Karte bleibt frei.',
      regions: ['frankreich', 'grossbritannien', 'sowjetunion', 'italien', 'schweiz', 'spanien'],
      categories: ['Parlamentarische Demokratie', 'Einparteienherrschaft'],
      answers: {
        'Parlamentarische Demokratie': ['frankreich', 'grossbritannien', 'schweiz'],
        Einparteienherrschaft: ['sowjetunion', 'italien'],
      },
      names: true,
      solution: 'Demokratie: Frankreich, Großbritannien, Schweiz; Einparteienherrschaft: Sowjetunion, Italien',
      explanation: 'In der Sowjetunion herrschte die Kommunistische Partei, in Italien die Faschistische Partei Mussolinis. Spanien stand 1929 unter einer Militärdiktatur.',
    }),
    'systeme',
  ],
  [
    'demokratie',
    'Demokratien unterschieden sich im Aufbau, hatten aber gemeinsame Grundsätze. Diese gelten auch heute als Merkmale.',
    multi(
      'Was kennzeichnet eine liberale Demokratie? Wähle alle zutreffenden Merkmale.',
      ['Freie Wahlen mit mehreren Parteien', 'Gewaltenteilung zwischen Staatsorganen', 'Presse, die die Regierung kritisieren darf'],
      ['Eine Staatspartei ohne Konkurrenz', 'Gerichte, die der Parteiführung folgen'],
      'Wahlfreiheit, Teilung der Macht und freie Medien begrenzen die Herrschenden. Die anderen Merkmale gehören zu Diktaturen.',
    ),
  ],
  [
    'union',
    'Nach Revolution und Bürgerkrieg schlossen sich 1922 mehrere Republiken zu einem neuen Staat zusammen. Er bestand bis 1991.',
    write(
      'Wie hieß der 1922 gegründete Staat, der aus Sowjetrussland und weiteren Republiken entstand?',
      ['Sowjetunion', 'UdSSR', 'die Sowjetunion', 'Union der Sozialistischen Sowjetrepubliken'],
      'Die Union der Sozialistischen Sowjetrepubliken (UdSSR) wurde Ende 1922 gegründet. Russland war ihr größter Teil.',
    ),
  ],
  [
    'ablauf',
    'Die Jahre 1917 bis 1920 gelten vielen als Zeit tiefer Umbrüche. Ereignisse in Russland, den USA und Europa greifen ineinander.',
    sort(
      'Ordne chronologisch (ältestes zuerst).',
      [
        'In Russland dankt der Zar ab',
        'Die Bolschewiki übernehmen die Macht',
        'Wilson verkündet seine 14 Punkte',
        'Der Waffenstillstand im Westen tritt in Kraft',
        'Der Völkerbund nimmt seine Arbeit auf',
      ],
      'März und November 1917, Januar 1918, November 1918, Januar 1920.',
    ),
  ],
  [
    'personen',
    'Einzelne Politiker prägten die neuen Ordnungsvorstellungen stark. Ihre Ziele unterschieden sich grundlegend.',
    match(
      'Ordne jeder Person zu, wofür sie steht.',
      [
        ['Woodrow Wilson', 'Friedensprogramm mit 14 Punkten'],
        ['Wladimir Lenin', 'Führer der Bolschewiki'],
        ['Benito Mussolini', 'Faschistische Diktatur in Italien'],
        ['Friedrich Ebert', 'Erster Reichspräsident der Weimarer Republik'],
      ],
      'Letzter Kaiser von Österreich',
      'Wilson warb für Selbstbestimmung und Völkerbund, Lenin für die Revolution. Mussolini regierte ab 1922, Ebert ab 1919.',
    ),
  ],
  [
    'zaesur',
    'Nach dem Krieg war vieles neu, anderes blieb bestehen. Ein genauer Blick trennt Neuerungen von Kontinuitäten.',
    classify(
      'Neu nach 1917 oder schon lange vorher vorhanden? Ordne zu.',
      ['Neu nach 1917', 'Schon vorher vorhanden'],
      [
        ['Ein Weltbund zur Friedenssicherung', 0],
        ['Ein Staat unter Führung der Kommunisten', 0],
        ['Wahlrecht für Frauen im ganzen Deutschen Reich', 0],
        ['Europäische Kolonialreiche in Afrika', 1],
        ['Parlamente in Frankreich und Großbritannien', 1],
        ['Bündnisse zwischen Großmächten', 1],
      ],
      'Völkerbund, Sowjetstaat und das Frauenwahlrecht in Deutschland waren neu. Kolonialherrschaft und Bündnispolitik blieben bestehen.',
    ),
  ],
  [
    'urteil',
    'Ob die Ordnung nach 1918 eine Chance für den Frieden war, ist umstritten. Man kann Argumente für beide Seiten sammeln.',
    source({
      mode: 'text',
      question: 'Markiere, was für Hoffnung und was für Gefahr in der Nachkriegsordnung spricht.',
      source: example('Kommentar in einer Zeitung', 1925),
      categories: ['Hoffnung auf Frieden', 'Gefahr für den Frieden'],
      segments: [
        { text: 'In Genf treffen sich Staaten, um Streit ohne Waffen beizulegen.', category: 'Hoffnung auf Frieden' },
        { text: 'Manche Grenzen trennen Menschen von ihrem Mutterland.', category: 'Gefahr für den Frieden' },
        { text: 'Unser Blatt erscheint seit zwanzig Jahren.' },
        { text: 'Neue Verträge schützen die Westgrenzen.', category: 'Hoffnung auf Frieden' },
        { text: 'Die Besiegten sinnen auf Revision.', category: 'Gefahr für den Frieden' },
        { text: 'Die Leser schreiben uns viele Briefe.' },
      ],
      solution: 'Hoffnung: Genfer Beratungen, Verträge. Gefahr: trennende Grenzen, Revisionswunsch.',
      explanation: 'Die Ordnung bot Werkzeuge für friedliche Lösungen und enthielt zugleich ungelöste Konflikte.',
    }),
  ],
])

// ---------------------------------------------------------------------------
// LB1: Neue Staaten und gesellschaftliche Umbrüche
// ---------------------------------------------------------------------------
const EUROPA_ORDNUNG = topic('europa', 'Zwischenkriegszeit', [
  [
    'karte-neu',
    'Mit dem Ende der großen Reiche veränderte sich die Karte im Osten Europas. Ein Vergleich zweier Kartenstände zeigt das.',
    map({
      mode: 'compare',
      map: 'europa-1929',
      before: 'europa-1914',
      question: 'Vergleiche 1914 und 1929: Markiere auf der Karte von 1929 die Staaten Polen, Tschechoslowakei, Estland, Lettland und Litauen.',
      targets: ['polen', 'tschechoslowakei', 'estland', 'lettland', 'litauen'],
      solution: 'Polen, Tschechoslowakei, Estland, Lettland, Litauen',
      explanation: '1914 gab es diese Staaten nicht. Ihre Gebiete gehörten vor allem zum Russischen Reich, zu Österreich-Ungarn und zu Deutschland.',
    }),
    'staaten',
  ],
  [
    'karte-donau',
    'Österreich-Ungarn war ein Vielvölkerstaat. 1918 zerfiel er entlang nationaler Bewegungen.',
    map({
      mode: 'select',
      map: 'europa-1929',
      question: 'Welche drei Staaten entstanden auf dem Kerngebiet Österreich-Ungarns? Wähle sie auf der Karte von 1929.',
      regions: ['oesterreich', 'ungarn', 'tschechoslowakei', 'estland', 'finnland', 'daenemark', 'litauen'],
      targets: ['oesterreich', 'ungarn', 'tschechoslowakei'],
      names: true,
      solution: 'Österreich, Ungarn, Tschechoslowakei',
      explanation: 'Österreich und Ungarn wurden getrennte Staaten, aus Böhmen, Mähren und der Slowakei entstand die Tschechoslowakei.',
    }),
    'staaten',
  ],
  [
    'herkunft',
    'Neue und vergrößerte Staaten setzten sich oft aus Gebieten verschiedener früherer Reiche zusammen. Viele ihrer Bewohner hatten vorher unterschiedliche Staatsbürgerschaften.',
    match(
      'Ordne jedem Staat seine Entstehung zu.',
      [
        ['Finnland', 'Unabhängigkeit vom Russischen Reich 1917'],
        ['Polen', 'Gebiete aus drei früheren Reichen'],
        ['Jugoslawien', 'Südslawische Gebiete mit Serbien'],
        ['Tschechoslowakei', 'Länder aus beiden Hälften Österreich-Ungarns'],
      ],
      'Teil des Deutschen Reiches ohne eigene Regierung',
      'Polen war seit 1795 auf drei Mächte aufgeteilt gewesen. Jugoslawien hieß zunächst „Königreich der Serben, Kroaten und Slowenen“.',
    ),
    'staaten',
  ],
  [
    'diktaturen',
    'Viele junge Demokratien hielten nicht lange. In mehreren Ländern übernahmen Generäle, Könige oder Parteien die Macht.',
    timeline({
      mode: 'place',
      question: 'Wann entstanden diese Diktaturen? Lege sie auf den Zeitstrahl.',
      axis: { min: 1918, max: 1934, step: 1, tickStep: 5 },
      events: [
        { label: 'Faschisten in Italien', year: 1922, tolerance: 0 },
        { label: 'Piłsudskis Putsch in Polen', year: 1926, tolerance: 1 },
        { label: 'Königsdiktatur in Jugoslawien', year: 1929, tolerance: 1 },
      ],
      solution: '1922 Italien, 1926 Polen, 1929 Jugoslawien',
      explanation: 'Die Demokratie verlor in Europa früh an Boden, nicht erst mit der Wirtschaftskrise.',
    }),
  ],
  [
    'ursachen-instabil',
    'Die neuen Demokratien standen unter großem Druck. Wirtschaftliche Not und Streit zwischen Volksgruppen belasteten sie.',
    cause(
      'Verbinde jede Ursache mit ihrer Folge.',
      [
        ['Grenzen folgen oft nicht den Sprachgrenzen', 'Große Minderheiten leben in fremden Staaten'],
        ['Viele Parteien bilden schwache Bündnisse', 'Regierungen wechseln sehr häufig'],
        ['Die alten Wirtschaftsräume werden zerschnitten', 'Handel und Versorgung stocken'],
        ['Wirtschaftskrisen bringen Arbeitslosigkeit', 'Radikale Gruppen gewinnen Zulauf'],
      ],
      'Mehrere Belastungen kamen zusammen. Trotzdem blieb etwa die Tschechoslowakei bis 1938 eine Demokratie.',
    ),
  ],
  [
    'minderheiten',
    'In Ost- und Südosteuropa lebten viele Volksgruppen nebeneinander. Einige Staaten mussten in Verträgen Rechte für Minderheiten zusichern.',
    classify(
      'Schutz oder Benachteiligung einer Minderheit? Ordne zu.',
      ['Schutz', 'Benachteiligung'],
      [
        ['Unterricht in der eigenen Sprache ist möglich', 0],
        ['Gottesdienste und Vereine dürfen frei bestehen', 0],
        ['Beschwerden können an den Völkerbund gehen', 0],
        ['Ämter bleiben Angehörigen der Mehrheit vorbehalten', 1],
        ['Schulen der Minderheit werden geschlossen', 1],
        ['Land wird gezielt an die Mehrheit vergeben', 1],
      ],
      'Minderheitenschutzverträge sicherten Rechte zu, ihre Umsetzung war aber oft mangelhaft.',
    ),
    'minderheiten',
  ],
  [
    'stimmen',
    'Grenzen wurden nach 1918 an vielen Stellen neu gezogen. Wie eine Volksgruppe ihre Lage beurteilte, hing oft davon ab, ob sie nun die Mehrheit oder die Minderheit war.',
    source({
      mode: 'text',
      question: 'Zwei erfundene Briefe aus einer Grenzstadt: Markiere Zufriedenheit und Unzufriedenheit mit der neuen Grenze.',
      source: example('Briefe aus einer Grenzstadt', 1920),
      categories: ['Zufrieden', 'Unzufrieden'],
      segments: [
        { text: 'Endlich leben wir in einem Staat, in dem unsere Sprache Amtssprache ist.', category: 'Zufrieden' },
        { text: 'Unsere Schule darf nur noch zwei Stunden in unserer Sprache unterrichten.', category: 'Unzufrieden' },
        { text: 'Der Markt findet wie immer freitags statt.' },
        { text: 'Zum ersten Mal wählen wir ein Parlament, das für uns spricht.', category: 'Zufrieden' },
        { text: 'Seit dem Umzug der Grenze ist unser Betrieb von den Kunden abgeschnitten.', category: 'Unzufrieden' },
        { text: 'Der Winter war in diesem Jahr kalt.' },
      ],
      solution: 'Zufrieden: Amtssprache, Parlament. Unzufrieden: Schule, Betrieb.',
      explanation: 'Dieselbe Grenze konnte für die einen Freiheit und für die anderen Verlust bedeuten.',
    }),
    'minderheiten',
  ],
  [
    'begriff',
    'Wilson hatte in seinen Reden gefordert, dass Völker über ihr Schicksal mitentscheiden. Umgesetzt wurde das nur teilweise.',
    write(
      'Wie nennt man das Recht eines Volkes, selbst über seine staatliche Zugehörigkeit zu entscheiden?',
      ['Selbstbestimmungsrecht', 'Selbstbestimmungsrecht der Völker', 'Selbstbestimmung', 'Recht auf Selbstbestimmung'],
      'Das Selbstbestimmungsrecht galt nicht überall: Den Kolonien und manchen Verlierern wurde es verweigert.',
    ),
    'selbstbestimmung',
  ],
  [
    'selbstbestimmung-grenzen',
    'Die Sieger wandten ihre Grundsätze nicht gleichmäßig an. Eigene Interessen spielten eine große Rolle.',
    mc(
      'Wem wurde die Selbstbestimmung nach 1919 weitgehend verweigert?',
      'Den Menschen in den Kolonien der Siegermächte',
      [
        'Den Finnen nach der Trennung von Russland',
        'Den Dänen in Nordschleswig bei der Abstimmung',
        'Den Polen bei der Gründung ihres Staates',
      ],
      'Kolonien blieben Kolonien oder wurden als Mandate neu verteilt. Die Menschen dort wurden kaum gefragt.',
    ),
    'selbstbestimmung',
  ],
  [
    'alltag',
    'Die Zwischenkriegszeit brachte neue Lebensformen, vor allem in den Städten. Nicht alle Menschen konnten daran teilhaben.',
    classify(
      'Neue Freiheiten oder neue Sorgen? Ordne zu.',
      ['Neue Freiheiten', 'Neue Sorgen'],
      [
        ['Frauen wählen in vielen Staaten erstmals', 0],
        ['Der Achtstundentag wird vielerorts eingeführt', 0],
        ['Radio und Kino erreichen ein Massenpublikum', 0],
        ['Versehrte Männer finden schwer eine Arbeit', 1],
        ['Ersparnisse verlieren durch Inflation ihren Wert', 1],
        ['Flüchtlinge suchen eine neue Heimat', 1],
      ],
      'Fortschritte in Rechten und Kultur standen neben Not und Unsicherheit.',
    ),
  ],
  [
    'frauenwahl',
    'Das Frauenwahlrecht setzte sich in Europa zu sehr verschiedenen Zeiten durch. Finnland hatte es schon 1906.',
    mc(
      'In welchem dieser Staaten durften Frauen auch in den 1920er Jahren noch nicht wählen?',
      'In Frankreich',
      ['In Deutschland', 'In Österreich', 'In Polen'],
      'Französinnen erhielten das Wahlrecht erst 1944. In Deutschland, Österreich und Polen bestand es seit 1918.',
    ),
    'frauen',
  ],
  [
    'ablauf',
    'Zwischen Kriegsende und Weltwirtschaftskrise folgten Aufbruch und Ernüchterung aufeinander. Manche Entscheidungen wirken bis heute nach.',
    sort(
      'Ordne chronologisch (ältestes zuerst).',
      [
        'Tschechen und Slowaken rufen ihre Republik aus',
        'Der Vertrag von Trianon legt Ungarns Grenzen fest',
        'Mussolini wird in Italien Regierungschef',
        'Piłsudski übernimmt in Polen die Macht',
        'Ein Börsensturz löst die Weltwirtschaftskrise aus',
      ],
      'Republik 1918, Trianon 1920, Mussolini 1922, Piłsudski 1926, Börsensturz 1929.',
    ),
  ],
  [
    'prag',
    'Die Tschechoslowakei war ein Staat mit mehreren Volksgruppen. Ihr erster Präsident war Tomáš Masaryk.',
    write(
      'Wie heißt die Hauptstadt, von der aus die Tschechoslowakei regiert wurde?',
      ['Prag', 'in Prag', 'Praha'],
      'Prag war schon das Zentrum Böhmens. Der Staat bestand mit Unterbrechung bis Ende 1992.',
    ),
  ],
  [
    'wandel-wege',
    'Die Staaten Europas entwickelten sich sehr unterschiedlich. Manche blieben demokratisch, andere nicht.',
    match(
      'Ordne jedem Staat seine Entwicklung zu.',
      [
        ['Italien', 'Faschistische Diktatur seit den 1920er Jahren'],
        ['Tschechoslowakei', 'Demokratie bis zur Zerschlagung 1938/39'],
        ['Sowjetunion', 'Herrschaft der Kommunistischen Partei'],
        ['Großbritannien', 'Demokratie mit Königtum ohne Unterbrechung'],
      ],
      'Militärherrschaft seit 1918 ohne Parlament',
      'Ob eine Demokratie überlebte, hing von Wirtschaftslage, Traditionen und dem Verhalten der Eliten ab.',
    ),
  ],
  [
    'polen',
    'Polen hatte mehr als ein Jahrhundert lang nicht als eigener Staat bestanden. 1918 entstand es neu.',
    multi(
      'Vor welchen Aufgaben stand der neue polnische Staat? Wähle alle aus.',
      ['Drei verschiedene Rechts- und Verwaltungsräume verbinden', 'Grenzen gegen Ansprüche der Nachbarn sichern', 'Große Minderheiten in den Staat einbinden'],
      ['Reparationen als besiegter Staat abzahlen', 'Das Land an die früheren Reiche zurückgeben'],
      'Das neue Polen umfasste Gebiete mit unterschiedlichen Gesetzen, Währungen und Bevölkerungsgruppen und führte Grenzkriege.',
    ),
  ],
])

// ---------------------------------------------------------------------------
// LB1: Oktoberrevolution und Stalinismus
// ---------------------------------------------------------------------------
const bild = (src: string, alt: string, attribution: string, width: number, height: number) => ({
  src: `/history/${src}`,
  alt,
  attribution,
  width,
  height,
})

const OKTOBER_STALIN = topic('oktober', 'Stalinismus', [
  [
    'kalender-warum',
    'Die Bolschewiki übernahmen im Herbst 1917 in Petrograd die Macht. Ihre neue Regierung änderte danach vieles, auch im Alltag der Menschen.',
    mc(
      'Warum heißt ein Umsturz, der nach unserem Kalender im November 1917 stattfand, Oktoberrevolution?',
      'Russland zählte damals nach dem julianischen Kalender',
      [
        'Die Kämpfe begannen erst einen Monat später als geplant',
        'Die Bolschewiki wählten den Namen nach einer alten Sage',
        'Der Name stammt von einem Jahrestag der französischen Revolution',
      ],
      'Der julianische Kalender lag damals 13 Tage hinter dem gregorianischen zurück. Aus dem 25. Oktober wurde so der 7. November.',
    ),
    'kalender',
  ],
  [
    'kalender-datum',
    'Die Bolschewiki übernahmen in Petrograd die Macht, als in Russland noch die alte Zählung galt. Zwischen beiden Kalendern lagen damals 13 Tage.',
    write(
      'Der Umsturz begann nach russischer Zählung am 25. Oktober 1917. Welches Datum ist das nach unserem Kalender?',
      ['7. November', '7. November 1917', '7.11.', '7.11.1917', '07.11.1917', '7 November'],
      'Zum 25. Oktober kommen 13 Tage hinzu: Das ergibt den 7. November.',
    ),
    'kalender',
  ],
  [
    'revolutionen',
    'Im Jahr 1917 gab es in Russland zwei Umstürze mit sehr unterschiedlichen Ergebnissen. Zwischen ihnen lagen nur wenige Monate voller Machtkämpfe.',
    classify(
      'Februarrevolution oder Oktoberrevolution? Ordne zu.',
      ['Februarrevolution', 'Oktoberrevolution'],
      [
        ['Der Zar muss auf den Thron verzichten', 0],
        ['Eine Vorläufige Regierung entsteht', 0],
        ['Streiks und Hungerproteste gehen voraus', 0],
        ['Die Bolschewiki stürzen die Vorläufige Regierung', 1],
        ['Lenin führt eine neue Räteregierung', 1],
        ['Ein Dekret fordert sofortige Friedensverhandlungen', 1],
      ],
      'Die erste Revolution beendete die Monarchie, die zweite brachte die Bolschewiki an die Macht.',
    ),
    'revolutionen',
  ],
  [
    'jahr1917',
    'Zwischen dem Sturz des Zaren und dem Frieden mit Deutschland lag etwa ein Jahr. In dieser Zeit verschob sich die Macht mehrmals.',
    timeline({
      mode: 'place',
      question: 'Lege die vier Ereignisse auf den Zeitstrahl (gregorianischer Kalender).',
      axis: { unit: 'date', min: '1917-01-01', max: '1918-06-01', step: 'month' },
      events: [
        { label: 'Abdankung des Zaren', date: '1917-03-01', tolerance: 0 },
        { label: 'Lenins Aprilthesen', date: '1917-04-01', tolerance: 0 },
        { label: 'Bolschewiki ergreifen die Macht', date: '1917-11-01', tolerance: 1 },
        { label: 'Friede von Brest-Litowsk', date: '1918-03-01', tolerance: 1 },
      ],
      solution: 'März 1917 Abdankung, April 1917 Aprilthesen, November 1917 Umsturz, März 1918 Brest-Litowsk',
      explanation: 'Der Friede von Brest-Litowsk beendete für Russland den Krieg, kostete aber große Gebiete.',
    }),
  ],
  [
    'begriffe',
    'Die sowjetische Geschichte hat eigene Fachwörter hervorgebracht. Manche sind aus dem Russischen übernommen.',
    match(
      'Ordne jedem Begriff die Erklärung zu.',
      [
        ['Sowjet', 'Rat, ursprünglich von Arbeitern und Soldaten'],
        ['Bolschewiki', 'Lenins Flügel der russischen Sozialdemokratie'],
        ['Kolchose', 'Gemeinschaftlich bewirtschafteter Großbetrieb'],
        ['Gulag', 'Verwaltung der sowjetischen Straflager'],
      ],
      'Adelsversammlung am Hof des Zaren',
      'Der Name der Bolschewiki bedeutet „Mehrheitler“. In den Lagern mussten Häftlinge Zwangsarbeit leisten.',
    ),
    'begriffe',
  ],
  [
    'nep',
    'Nach dem Bürgerkrieg lag die Wirtschaft am Boden, und es kam zu Aufständen. 1921 änderte die Führung ihren Kurs.',
    cause(
      'Verbinde jede Ursache mit ihrer Folge.',
      [
        ['Der Bürgerkrieg verwüstet Land und Fabriken', 'Die Versorgung bricht zusammen'],
        ['Aufstände wie in Kronstadt erschüttern das Regime', 'Lenin führt die Neue Ökonomische Politik ein'],
        ['Bauern dürfen Überschüsse wieder verkaufen', 'Die Produktion erholt sich allmählich'],
        ['Die Führung beschließt Fünfjahrespläne', 'Schwerindustrie wird mit Vorrang ausgebaut'],
      ],
      'Die NEP erlaubte vorübergehend begrenzten privaten Handel. Ab 1928/29 ersetzte die Planwirtschaft diesen Kurs.',
    ),
    'nep',
  ],
  [
    'ablauf',
    'Vom Ende des Bürgerkriegs bis zum Großen Terror vergingen rund 17 Jahre. In dieser Zeit wandelte sich die Sowjetunion tiefgreifend.',
    sort(
      'Ordne chronologisch (ältestes zuerst).',
      [
        'Lenin verkündet die Neue Ökonomische Politik',
        'Die Sowjetunion wird gegründet',
        'Lenin stirbt',
        'Die Zwangskollektivierung beginnt',
        'Der Große Terror erreicht seinen Höhepunkt',
      ],
      '1921, 1922, 1924, ab 1929, 1937/38.',
    ),
  ],
  [
    'tempo',
    'Im Februar 1931 sprach Josef Stalin vor Leitern der Industrie. Der erste Fünfjahresplan lief seit 1928.',
    quote(
      'Wozu dient Stalins Aussage?',
      'Wir sind hinter den fortgeschrittenen Ländern um 50 bis 100 Jahre zurückgeblieben. Wir müssen diese Distanz in zehn Jahren durchlaufen.',
      'Josef Stalin, Rede vom 4. Februar 1931 (aus dem Russischen übersetzt)',
      'Sie rechtfertigt ein extremes Tempo der Industrialisierung',
      [
        'Sie erklärt das Ende der staatlichen Wirtschaftspläne',
        'Sie fordert, die Fabriken an Privatleute zurückzugeben',
        'Sie kündigt an, die Armee deutlich zu verkleinern',
      ],
      'Stalin stellte den Rückstand als Bedrohung dar. So wurden Härte und Opfer gegenüber der Bevölkerung begründet.',
    ),
  ],
  [
    'foto-original',
    'Das Gruppenfoto entstand 1897 in Sankt Petersburg. Es zeigt Mitglieder eines Kampfbundes, der Arbeiter für den Sozialismus gewinnen wollte.',
    source({
      mode: 'image',
      question: 'Nutze die Bildunterschrift: Ordne jedem Punkt auf diesem Foto von 1897 die Person zu.',
      source: original('unbekannt', 'Kampfbund zur Befreiung der Arbeiterklasse', 1897, 'Fotografie, Wikimedia Commons'),
      context: 'Bildunterschrift (aus dem Russischen übersetzt): „Stehend von links: Maltschenko, Saporoschez, Wanejew. Sitzend von links: Starkow, Krschischanowski, Uljanow (Lenin), Martow.“',
      image: bild(
        'ge-k9p4-kampfbund-1897.jpg',
        'Schwarz-Weiß-Foto in einem Atelier: hinten stehen drei Männer, vorn sitzen vier Männer um einen kleinen Tisch mit Büchern',
        'Unbekannter Fotograf, 1897, gemeinfrei (Wikimedia Commons)',
        960,
        706,
      ),
      points: [
        { x: 44, y: 34, meaning: 'Alexander Maltschenko', detail: 'Person am Punkt 1' },
        { x: 54, y: 51, meaning: 'Wladimir Uljanow, genannt Lenin', detail: 'Person am Punkt 2' },
        { x: 74, y: 53, meaning: 'Julius Martow', detail: 'Person am Punkt 3' },
      ],
      distractors: ['Josef Stalin'],
      solution: 'Maltschenko (stehend links), Lenin (sitzend, zweiter von rechts), Martow (sitzend rechts)',
      explanation: 'Lenin führte später die Bolschewiki, Martow die gegnerischen Menschewiki. Maltschenko wurde 1930 unter Stalin hingerichtet.',
    }),
    'foto1897',
  ],
  [
    'foto-entfernt',
    'In der Sowjetunion wurden Fotos nachträglich bearbeitet. Solche Retuschen veränderten, was spätere Betrachter über die Vergangenheit erfuhren.',
    source({
      mode: 'image',
      question: 'Diese Fassung des Gruppenfotos von 1897 wurde nach 1930 verbreitet. Ordne jedem Punkt die Deutung zu.',
      source: original('unbekannt', 'Retuschierte Fassung des Gruppenfotos', 1897, 'Aufnahme von 1897, spätere Retusche, Wikimedia Commons'),
      context: 'Auf der ursprünglichen Aufnahme stehen hinten drei Männer. Links steht dort Alexander Maltschenko. Er wurde 1930 unter Stalin zum Tode verurteilt und erschossen.',
      image: bild(
        'ge-k9p4-kampfbund-retusche.jpg',
        'Schwarz-Weiß-Foto in einem Atelier: hinten stehen zwei Männer, vorn sitzen vier Männer um einen kleinen Tisch mit Büchern',
        'Unbekannter Fotograf, 1897, spätere Retusche, gemeinfrei (Wikimedia Commons)',
        541,
        376,
      ),
      points: [
        { x: 43, y: 22, meaning: 'Hier wurde ein Verfolgter aus der Erinnerung getilgt', detail: 'Stelle am Punkt 1' },
        { x: 55, y: 52, meaning: 'Der spätere Staatsgründer bleibt in der Bildmitte', detail: 'Stelle am Punkt 2' },
        { x: 73, y: 52, meaning: 'Ein späterer Gegner Lenins ist weiterhin zu sehen', detail: 'Stelle am Punkt 3' },
      ],
      distractors: ['Hier wurde nachträglich eine Person eingefügt'],
      solution: 'Maltschenko wurde entfernt; Lenin und Martow sind weiter zu sehen',
      explanation: 'Wer als Feind galt, verschwand auch aus Bildern. Bildquellen müssen deshalb mit anderen Fassungen verglichen werden.',
    }),
    'foto1897',
  ],
  [
    'stalinismus',
    'Der Begriff Stalinismus bezeichnet Stalins Herrschaft vom Ende der 1920er Jahre bis 1953. Die Macht war in wenigen Händen gebündelt.',
    multi(
      'Was kennzeichnet die Herrschaft Stalins? Wähle alle zutreffenden Merkmale.',
      ['Verfolgung vermeintlicher Gegner durch die Geheimpolizei', 'Kult um die Person an der Spitze', 'Zentrale Pläne für die Wirtschaft'],
      ['Freier Wettbewerb mehrerer Parteien', 'Unabhängige Gerichte gegen die Parteiführung'],
      'Terror, Personenkult und Planwirtschaft gehören zusammen. Freie Wahlen und unabhängige Gerichte gab es nicht.',
    ),
  ],
  [
    'macht',
    'Die Verfassung von 1936 sah Wahlen und einen Obersten Sowjet vor. In der Wirklichkeit bestimmte die Führung der Kommunistischen Partei.',
    scheme({
      mode: 'classify',
      question: 'Sowjetunion um 1937: Gehört der Kasten zur Partei, zum Staat oder zu keinem von beiden?',
      scheme: {
        title: 'Macht in der Sowjetunion (vereinfacht)',
        year: 'um 1937',
        boxes: [
          { id: 'gs', label: 'General-|sekretär', row: 0, col: 1 },
          { id: 'pb', label: 'Politbüro', row: 1, col: 1 },
          { id: 'rat', label: 'Regierung', row: 2, col: 0 },
          { id: 'nkwd', label: 'NKWD', row: 2, col: 2 },
          { id: 'sowjet', label: 'Oberster|Sowjet', row: 3, col: 0 },
          { id: 'volk', label: 'Bevölkerung', row: 3, col: 2, group: true },
        ],
        relations: [
          { from: 'gs', to: 'pb', kind: 'weist' },
          { from: 'pb', to: 'rat', kind: 'weist' },
          { from: 'pb', to: 'nkwd', kind: 'weist' },
          { from: 'nkwd', to: 'volk', kind: 'ueberwacht' },
        ],
      },
      categories: ['Partei', 'Staat', 'keines'],
      answers: { gs: 'Partei', pb: 'Partei', rat: 'Staat', nkwd: 'Staat', sowjet: 'Staat', volk: 'keines' },
      solution: 'Partei: Generalsekretär, Politbüro; Staat: Regierung, NKWD, Oberster Sowjet; keines: Bevölkerung',
      explanation: 'Die Parteispitze gab die Richtung vor, Staatsorgane führten sie aus. Die Bevölkerung stand unter Überwachung.',
    }),
  ],
  [
    'lager',
    'Seit Ende der 1920er Jahre wurde das Lagersystem stark ausgebaut. Zwischen 1930 und 1953 waren dort nach Forschungsangaben mindestens 18 Millionen Menschen inhaftiert, mehr als 2,7 Millionen starben in Lagern oder in der Verbannung.',
    write(
      'Unter welcher russischen Abkürzung ist das sowjetische System der Straflager bekannt?',
      ['Gulag', 'GULag', 'der Gulag', 'Archipel Gulag'],
      '„GULag“ steht für die Hauptverwaltung der Lager. Häftlinge leisteten Zwangsarbeit, oft unter mörderischen Bedingungen.',
    ),
    'begriffe',
  ],
  [
    'personen',
    'Die Jahre nach 1917 sind mit wenigen Namen eng verbunden. Die Männer verfolgten sehr verschiedene Ziele.',
    match(
      'Ordne jeder Person ihre Rolle zu.',
      [
        ['Alexander Kerenski', 'Chef der Vorläufigen Regierung im Sommer 1917'],
        ['Wladimir Lenin', 'Führer der Bolschewiki und erster Regierungschef'],
        ['Leo Trotzki', 'Organisator der Roten Armee'],
        ['Josef Stalin', 'Generalsekretär und späterer Alleinherrscher'],
      ],
      'Zar, der 1917 zum Verzicht gezwungen wurde',
      'Trotzki wurde im Machtkampf ausgeschaltet und 1940 im Exil ermordet.',
    ),
  ],
  [
    'hunger',
    'In den Jahren 1932/33 herrschte vor allem in der Ukraine, aber auch in Kasachstan und anderen Gebieten eine furchtbare Hungersnot. Für die Ukraine werden meist etwa 3 bis 4 Millionen Hungertote angenommen, einzelne Schätzungen liegen deutlich niedriger oder höher.',
    classify(
      'Gesichert oder in der Forschung umstritten? Ordne zu.',
      ['Gesichert', 'Umstritten'],
      [
        ['Millionen Menschen verhungerten', 0],
        ['Bauern wurden in Kolchosen gezwungen', 0],
        ['Auch aus Hungergebieten wurde Getreide eingezogen', 0],
        ['Ob die Hungersnot als Völkermord gelten soll', 1],
        ['Wie hoch die Zahl der Toten genau war', 1],
      ],
      'In der Ukraine heißt die Hungersnot Holodomor. Viele Staaten erkennen sie als Völkermord an. Der Bundestag erklärte am 30. November 2022, eine Einordnung als Völkermord liege nahe. Manche Forschende beurteilen das anders.',
    ),
    'holodomor',
  ],
  [
    'kollektivierung',
    'Ab 1929 sollten fast alle Bauern ihre Höfe aufgeben und in Großbetrieben arbeiten. Wer sich wehrte, wurde verfolgt.',
    cause(
      'Verbinde jede Ursache mit ihrer Folge.',
      [
        ['Die Führung erzwingt den Zusammenschluss der Höfe', 'Viele Bauern schlachten lieber ihr Vieh'],
        ['Wohlhabendere Bauern gelten als „Kulaken“', 'Hunderttausende Familien werden deportiert'],
        ['Hohe Ablieferungen werden trotz Missernten verlangt', 'In den Dörfern fehlt das Brot'],
        ['Stalin fordert rasche Industrialisierung', 'Getreide soll Maschinenkäufe bezahlen'],
      ],
      'Die Zwangskollektivierung brachte Widerstand, Gewalt und Hunger. „Kulak“ war ein politisches Schlagwort gegen Bauern.',
    ),
    'holodomor',
  ],
  [
    'terror',
    'In den Jahren 1937 und 1938 wurden etwa anderthalb Millionen Menschen verhaftet, ungefähr die Hälfte davon wurde erschossen. Verfolgt wurden Funktionäre, Offiziere und auch ganz gewöhnliche Menschen.',
    mc(
      'Wen traf der Große Terror in den Jahren 1937/38?',
      'Parteimitglieder, Offiziere und viele einfache Menschen',
      [
        'Ausschließlich ausländische Spione und Saboteure',
        'Nur frühere Offiziere und Beamte des Zaren',
        'Fast nur wohlhabende Bauern in der Ukraine',
      ],
      'Die Schuldvorwürfe waren meist erfunden, Geständnisse oft erzwungen. In Schauprozessen wurde das Vorgehen öffentlich gerechtfertigt.',
    ),
  ],
])

// ---------------------------------------------------------------------------
// LB1: Novemberrevolution und Weimarer Verfassung
// ---------------------------------------------------------------------------
const WEIMAR_SCHEMA: ConstitutionTaskInput['scheme'] = {
  title: 'Weimarer Reichsverfassung',
  year: '1919',
  boxes: [
    { id: 'praesident', label: 'Reichs-|präsident', row: 0, col: 0 },
    { id: 'regierung', label: 'Reichs-|regierung', row: 0, col: 2 },
    { id: 'reichstag', label: 'Reichstag', row: 1, col: 1 },
    { id: 'reichsrat', label: 'Reichsrat', row: 1, col: 2 },
    { id: 'volk', label: 'Wahl-|berechtigte', row: 2, col: 0, span: 2, group: true },
    { id: 'laender', label: 'Länder', row: 2, col: 2 },
  ],
  relations: [
    { from: 'volk', to: 'praesident', kind: 'waehlt' },
    { from: 'volk', to: 'reichstag', kind: 'waehlt' },
    { from: 'praesident', to: 'regierung', kind: 'ernennt' },
    { from: 'praesident', to: 'reichstag', kind: 'loest' },
    { from: 'reichstag', to: 'regierung', kind: 'kontrolliert' },
    { from: 'laender', to: 'reichsrat', kind: 'entsendet' },
  ],
}

const NOVEMBER = topic('november', 'Novemberrevolution', [
  [
    'tage',
    'Der Aufstand der Matrosen in Norddeutschland sprang innerhalb weniger Tage auf viele Städte über. Kurz darauf endeten auch die Kämpfe an der Westfront.',
    timeline({
      mode: 'place',
      question: 'Lege die drei Ereignisse des Jahres 1918 auf den Zeitstrahl.',
      axis: { unit: 'date', min: '1918-10-27', max: '1918-11-15', step: 'day' },
      events: [
        { label: 'Matrosen übernehmen Kiel', date: '1918-11-04', tolerance: 1 },
        { label: 'Ausrufung der Republik', date: '1918-11-09', tolerance: 1 },
        { label: 'Waffenstillstand tritt in Kraft', date: '1918-11-11', tolerance: 1 },
      ],
      solution: '4. November Kiel, 9. November Republik, 11. November Waffenstillstand',
      explanation: 'Die Matrosen verweigerten eine letzte sinnlose Ausfahrt der Flotte. Am 9. November verkündete der Kanzler den Thronverzicht des Kaisers.',
    }),
    'nov9',
  ],
  [
    'ablauf',
    'Zwischen dem Sturz der Monarchie und der neuen Verfassung lag weniger als ein Jahr. In dieser Zeit wurde über die künftige Staatsform gestritten.',
    sort(
      'Ordne chronologisch (ältestes zuerst).',
      [
        'Matrosenaufstand in Kiel',
        'Die Republik wird in Berlin ausgerufen',
        'Der Rätekongress stimmt für baldige Wahlen',
        'Die Nationalversammlung wird gewählt',
        'Die neue Verfassung wird verkündet',
      ],
      'November 1918, 9. November 1918, Dezember 1918, Januar 1919, August 1919.',
    ),
  ],
  [
    'raete-parlament',
    'Im Herbst 1918 bildeten sich überall Arbeiter- und Soldatenräte. Die Sozialdemokraten waren uneinig, wie Deutschland regiert werden sollte.',
    classify(
      'Forderung nach Räteherrschaft oder nach Parlament? Ordne zu.',
      ['Räteherrschaft', 'Parlamentarische Demokratie'],
      [
        ['Räte aus Betrieben und Kasernen sollen regieren', 0],
        ['Banken und Industrie sollen sofort vergesellschaftet werden', 0],
        ['Die alte Gesellschaftsordnung wird sofort umgestürzt', 0],
        ['Eine gewählte Versammlung entscheidet die Staatsform', 1],
        ['Alle Bürgerinnen und Bürger wählen Abgeordnete', 1],
        ['Ordnung und Versorgung haben Vorrang vor Umsturz', 1],
      ],
      'Der Rätekongress im Dezember 1918 sprach sich mit 344 zu 98 Stimmen gegen ein Rätesystem als Verfassung aus.',
    ),
    'raete',
  ],
  [
    'ausrufer',
    'Am 9. November 1918 wurde in Berlin an zwei Orten eine Republik verkündet. Beide Redner hatten verschiedene Vorstellungen.',
    classify(
      '9. November 1918: Passt die Aussage zu Scheidemann oder zu Liebknecht? Ordne zu.',
      ['Philipp Scheidemann', 'Karl Liebknecht'],
      [
        ['Spricht vom Reichstagsgebäude aus', 0],
        ['Gehört zur Führung der SPD', 0],
        ['Will eine gewählte Versammlung entscheiden lassen', 0],
        ['Verkündet eine sozialistische Republik', 1],
        ['Ist ein führender Kopf des Spartakusbundes', 1],
        ['Fordert die ganze Macht für die Arbeiter- und Soldatenräte', 1],
      ],
      'Die Wortlaute beider Reden sind unterschiedlich überliefert. Klar ist der Gegensatz zwischen parlamentarischem und sozialistischem Weg.',
    ),
  ],
  [
    'schema-kaesten',
    'Die Verfassung von 1919 verteilte die Macht auf mehrere Organe. Zwei von ihnen wurden direkt gewählt.',
    scheme({
      mode: 'place',
      question: 'Weimarer Verfassung: Ordne den Kästen die Begriffe zu.',
      scheme: WEIMAR_SCHEMA,
      blanks: ['praesident', 'regierung', 'reichstag', 'reichsrat'],
      distractors: ['Kaiser', 'Bundesrat'],
      solution: 'Reichspräsident, Reichsregierung, Reichstag, Reichsrat',
      explanation: 'Der Reichsrat vertrat die Länder. Den Bundesrat hatte es im Kaiserreich gegeben, einen Kaiser gab es nicht mehr.',
    }),
    'schema',
  ],
  [
    'schema-pfeile',
    'Parlament, Staatsoberhaupt und Regierung waren auf verschiedene Weise miteinander verbunden. Die Pfeile zeigen diese Beziehungen.',
    scheme({
      mode: 'arrows',
      question: 'Weimarer Verfassung: Zeichne die fehlenden Beziehungen ein.',
      scheme: {
        ...WEIMAR_SCHEMA,
        relations: WEIMAR_SCHEMA.relations!.map((r) =>
          (r.from === 'praesident') || (r.from === 'reichstag') ? { ...r, missing: true } : r,
        ),
      },
      kinds: ['ernennt', 'loest', 'kontrolliert'],
      solution: 'Präsident ernennt die Regierung und löst den Reichstag auf; der Reichstag kontrolliert die Regierung.',
      explanation: 'Nach Artikel 54 brauchte die Regierung das Vertrauen des Reichstags. Nach Artikel 25 konnte der Präsident den Reichstag auflösen.',
    }),
    'schema',
  ],
  [
    'artikel',
    'Die Verfassung hatte 181 Artikel. Sie enthielt neben dem Staatsaufbau auch Grundrechte und Pflichten.',
    match(
      'Ordne jedem Artikel seinen Inhalt zu.',
      [
        ['Artikel 1', 'Staatsgewalt geht vom Volk aus'],
        ['Artikel 22', 'Wahl von Männern und Frauen ab 20 Jahren'],
        ['Artikel 48', 'Besondere Befugnisse in Notlagen'],
        ['Artikel 109', 'Gleichheit vor dem Gesetz'],
      ],
      'Kaiser ist Oberhaupt des Reiches',
      'Artikel 48 wurde später häufig genutzt, um am Reichstag vorbei zu regieren.',
    ),
    'artikel',
  ],
  [
    'art48-beleg',
    'Artikel 48 gab dem Reichspräsidenten weitreichende Befugnisse bei Störungen der öffentlichen Ordnung. Er durfte dafür auch Grundrechte vorübergehend außer Kraft setzen.',
    source({
      mode: 'evidence',
      question: 'Markiere die Stelle, die zeigt, dass der Reichstag die Maßnahmen stoppen konnte.',
      source: original('Nationalversammlung', 'Verfassung des Deutschen Reichs, Artikel 48', 1919, 'Absätze 2 und 3, gekürzt'),
      statement: 'Der Reichstag konnte die Maßnahmen des Reichspräsidenten aufheben lassen.',
      segments: [
        { text: 'Der Reichspräsident kann, wenn im Deutschen Reiche die öffentliche Sicherheit und Ordnung erheblich gestört oder gefährdet wird, […] erforderlichenfalls mit Hilfe der bewaffneten Macht einschreiten.' },
        { text: 'Zu diesem Zwecke darf er vorübergehend […] Grundrechte ganz oder zum Teil außer Kraft setzen.' },
        { text: 'Von allen […] getroffenen Maßnahmen hat der Reichspräsident unverzüglich dem Reichstag Kenntnis zu geben.' },
        { text: 'Die Maßnahmen sind auf Verlangen des Reichstags außer Kraft zu setzen.', evidence: true },
      ],
      solution: 'Die Maßnahmen sind auf Verlangen des Reichstags außer Kraft zu setzen.',
      explanation: 'Das Parlament hatte ein Aufhebungsrecht. Es konnte aber nach Artikel 25 auch vom Präsidenten aufgelöst werden.',
    }),
    'art48',
  ],
  [
    'plakat',
    'Vor der Wahl zur Nationalversammlung warben Parteien mit Plakaten um Stimmen. Dieses Plakat stammt von Gottfried Kirchbach.',
    source({
      mode: 'image',
      question: 'Deute das Wahlplakat von 1919: Ordne jedem Punkt die passende Deutung zu.',
      source: original('Gottfried Kirchbach', 'Frauen! Gleiche Rechte – Gleiche Pflichten', 1919, 'Wahlplakat der SPD zur Nationalversammlung'),
      image: bild(
        'ge-k9p4-frauenwahl-plakat.jpg',
        'Plakat: Vor einer großen roten Fahne stehen ein Mann und eine Frau, die die Fahnenstange hält; darunter Schrift',
        'Gottfried Kirchbach, 1919, gemeinfrei (Wikimedia Commons)',
        873,
        1150,
      ),
      points: [
        { x: 75, y: 14, meaning: 'Die Farbe steht für die Arbeiterbewegung', detail: 'Große Fahne' },
        { x: 57, y: 43, meaning: 'Wählerinnen werden als aktive Mitstreiterinnen gezeigt', detail: 'Frau' },
        { x: 37, y: 57, meaning: 'Männer und Frauen gehören Seite an Seite', detail: 'Mann' },
        { x: 80, y: 63, meaning: 'Gleiche Rechte bringen auch Verantwortung mit sich', detail: 'Schriftzeile unter dem Punkt' },
      ],
      distractors: ['Die Fahne warnt vor den Gefahren einer Revolution'],
      solution: 'Rote Fahne, aktive Frau, gemeinsames Auftreten, Rechte und Pflichten',
      explanation: 'Die SPD hatte das Frauenwahlrecht lange gefordert. 1919 wandte sie sich gezielt an die neuen Wählerinnen.',
    }),
    'frauen',
  ],
  [
    'frauenwahl',
    'Die erste Wahl zur Nationalversammlung fand im Januar 1919 statt. Sie beruhte auf neuen Regeln.',
    mc(
      'Was war bei der Wahl am 19. Januar 1919 neu?',
      'Frauen durften wählen und gewählt werden',
      [
        'Nur wer Grundbesitz hatte, durfte abstimmen',
        'Die Abgeordneten wurden von den Fürsten ernannt',
        'Nur Männer über 25 Jahren waren wahlberechtigt',
      ],
      'Das aktive Wahlalter sank auf 20 Jahre. In der Nationalversammlung saßen erstmals weibliche Abgeordnete.',
    ),
    'frauen',
  ],
  [
    'wahlalter',
    'Der Rat der Volksbeauftragten erweiterte Ende 1918 den Kreis der Wählenden deutlich. Die Verfassung übernahm das neue Wahlalter.',
    write(
      'Ab welchem Alter durfte man nach der Weimarer Verfassung den Reichstag wählen?',
      ['20', '20 Jahre', 'ab 20', 'mit 20', 'zwanzig', '20 Jahren'],
      'Nach Artikel 22 wählten Männer und Frauen über zwanzig Jahren in gleicher, geheimer Verhältniswahl.',
    ),
    'artikel',
  ],
  [
    'volkssouveraen',
    'Der erste Artikel der Verfassung legt fest, von wem staatliche Macht ausgeht. Er unterscheidet die neue Ordnung vom Kaiserreich.',
    quote(
      'Welches Prinzip steckt in diesem Satz?',
      'Die Staatsgewalt geht vom Volke aus.',
      'Verfassung des Deutschen Reichs, Artikel 1 (1919)',
      'Volkssouveränität: Die Macht liegt beim Volk',
      [
        'Gottesgnadentum: Die Macht kommt von Gott',
        'Räterepublik: Die Betriebe wählen die Regierung',
        'Erbmonarchie: Die Macht geht an den Thronfolger',
      ],
      'Der Gedanke der Volkssouveränität liegt Wahlen und Parlament zugrunde.',
    ),
    'artikel',
  ],
  [
    'ursachen',
    'Die Revolution hatte mehrere Ursachen. Vor allem die Folgen des Krieges hatten viele Menschen erschöpft.',
    cause(
      'Verbinde jede Ursache mit ihrer Folge.',
      [
        ['Die Seeleitung plant eine letzte Seeschlacht', 'Matrosen verweigern den Befehl'],
        ['Hunger und Niederlage zermürben die Menschen', 'Viele verlangen Frieden und ein Ende der Monarchie'],
        ['Die SPD fürchtet ein Chaos wie in Russland', 'Ebert sucht Unterstützung bei der Heeresleitung'],
        ['Radikale Linke besetzen im Januar 1919 Gebäude', 'Regierungstruppen schlagen den Aufstand nieder'],
      ],
      'Die Revolution blieb in Deutschland ohne tiefen Umbau von Verwaltung, Militär und Wirtschaft.',
    ),
  ],
  [
    'grundrechte',
    'Die Verfassung enthielt einen ausführlichen Grundrechtsteil. Nicht alle Zusagen ließen sich im Alltag einklagen.',
    multi(
      'Was sicherte die Weimarer Verfassung zu? Wähle alle aus.',
      ['Gleiche staatsbürgerliche Rechte von Männern und Frauen', 'Freiheit, Vereinigungen wie Gewerkschaften zu gründen', 'Gleichheit aller Deutschen vor dem Gesetz'],
      ['Ein erbliches Vorrecht des Adels im Staat', 'Ein Verbot aller politischen Parteien'],
      'Artikel 109 und 159 nennen Gleichheit und Vereinigungsfreiheit. Adelsvorrechte wurden abgeschafft.',
    ),
  ],
  [
    'kontinuitaet',
    'Der Wechsel der Staatsform war tief, doch manches blieb. Beamte, Richter und Offiziere behielten meist ihre Posten.',
    classify(
      'Neu nach 1918 oder weitergeführt? Ordne zu.',
      ['Neu', 'Weitergeführt'],
      [
        ['Ein gewählter Präsident an der Staatsspitze', 0],
        ['Eine Regierung, die dem Reichstag verantwortlich ist', 0],
        ['Frauen ziehen in das Parlament ein', 0],
        ['Viele Richter aus der Kaiserzeit bleiben im Amt', 1],
        ['Offiziere des alten Heeres führen weiter Truppen', 1],
        ['Die Länder bestehen als Teile des Reiches fort', 1],
      ],
      'Die Zurückhaltung gegenüber den alten Eliten belastete die Republik später.',
    ),
  ],
])

// ---------------------------------------------------------------------------
// LB4: Phasen deutscher Außenpolitik 1871–1945 (Methode Periodisierung)
// ---------------------------------------------------------------------------
const PHASEN = topic('phasen', 'Periodisierung', [
  [
    'bismarck-span',
    'Nach der Reichsgründung bemühte sich der erste Reichskanzler, andere Mächte zu beruhigen. Seine Amtszeit endete, als ein neuer Kaiser andere Wege wollte.',
    timeline({
      mode: 'span',
      question: 'Ziehe den Zeitraum auf, in dem Bismarck die Außenpolitik des Kaiserreichs leitete.',
      axis: { min: 1860, max: 1920, step: 1, tickStep: 10 },
      from: 1871,
      to: 1890,
      tolerance: 1,
      solution: '1871 bis 1890',
      explanation: 'Bismarck lenkte das Reich von 1871 bis zu seiner Entlassung 1890.',
    }),
    'bismarck',
  ],
  [
    'weimar-span',
    'Zwischen dem Ende der Monarchie und dem Beginn der nationalsozialistischen Herrschaft lag eine Phase mit neuen Wegen in der Außenpolitik. Deutschland war nach dem verlorenen Krieg zunächst isoliert.',
    timeline({
      mode: 'span',
      question: 'Ziehe den Zeitraum der Außenpolitik der Weimarer Republik auf.',
      axis: { min: 1910, max: 1950, step: 1, tickStep: 10 },
      from: 1919,
      to: 1933,
      tolerance: 1,
      solution: '1919 bis 1933',
      explanation: 'Die Außenpolitik der Republik stand von Anfang an im Zeichen des Versailler Vertrags. Die Phase endete mit Hitlers Ernennung 1933.',
    }),
    'weimar',
  ],
  [
    'dauer',
    'Ein Längsschnitt verfolgt eine Frage über mehrere Epochen. Hier geht es um die Zeit vom Kaiserreich bis zum Ende des Zweiten Weltkriegs.',
    timeline({
      mode: 'duration',
      question: 'Wie viele Jahre umfasst der markierte Zeitraum von der Reichsgründung bis zum Kriegsende?',
      axis: { min: 1860, max: 1950, step: 1, tickStep: 20 },
      from: 1871,
      to: 1945,
      solution: '74',
      explanation: 'Von 1871 bis 1945 sind es 74 Jahre, in denen sich die Staatsform mehrfach änderte.',
    }),
  ],
  [
    'zaesuren',
    'Wer Abschnitte bildet, sucht nach Ereignissen, nach denen sich die Richtung deutlich ändert. Solche Einschnitte nennt man Zäsuren.',
    timeline({
      mode: 'place',
      question: 'Lege die vier Zäsuren auf den Zeitstrahl.',
      axis: { min: 1870, max: 1950, step: 1, tickStep: 20 },
      events: [
        { label: 'Bismarck verlässt das Amt', year: 1890, tolerance: 2 },
        { label: 'Erster Weltkrieg beginnt', year: 1914, tolerance: 1 },
        { label: 'Versailler Vertrag', year: 1919, tolerance: 1 },
        { label: 'Hitler wird Reichskanzler', year: 1933, tolerance: 2 },
      ],
      solution: '1890, 1914, 1919, 1933',
      explanation: 'An diesen Stellen wechselten Zielsetzung, Mittel oder Rahmenbedingungen der Außenpolitik stark.',
    }),
    ['zaesuren', 'bismarck'],
  ],
  [
    'phasen-ordnen',
    'Die Außenpolitik wechselte mit den Regierungen und dem Zustand Europas. Manche Ziele blieben jedoch erhalten.',
    classify(
      'Zu welcher Phase gehört das Ereignis? Ordne zu.',
      ['Kaiserreich', 'Weimarer Republik', 'NS-Staat'],
      [
        ['Ein System von Bündnissen soll Frankreich isolieren', 0],
        ['Eine große Schlachtflotte wird gebaut', 0],
        ['Verträge von Locarno', 1],
        ['Aufnahme in den Völkerbund', 1],
        ['Austritt aus dem Völkerbund', 2],
        ['Einmarsch in Prag', 2],
      ],
      'Die Ereignisse zeigen ganz unterschiedliche Ansätze: Bündnisse, Aufrüstung, Verständigung, Bruch der Ordnung.',
    ),
  ],
  [
    'leitmotiv',
    'Jede Phase lässt sich mit einem Leitgedanken beschreiben. Solche Kurzformen vereinfachen, helfen aber beim Vergleich.',
    match(
      'Ordne jeder Phase ihren Leitgedanken zu.',
      [
        ['Bismarckzeit', 'Frieden durch Bündnisse sichern'],
        ['Zeit Wilhelms II.', 'Weltmacht und Flottenbau'],
        ['Weimarer Republik', 'Revision durch Verhandlungen'],
        ['NS-Zeit', 'Eroberung und Krieg'],
      ],
      'Vollständige Abschaffung aller Streitkräfte',
      'Schon die Weimarer Regierungen wollten Versailles ändern, aber ohne Krieg. Das NS-Regime setzte auf Gewalt.',
    ),
  ],
  [
    'folge-ereignisse',
    'Ein Längsschnitt braucht eine klare Reihenfolge. Erst dann lassen sich Zusammenhänge erkennen.',
    sort(
      'Ordne chronologisch (ältestes zuerst).',
      [
        'Dreibund mit Österreich-Ungarn und Italien',
        'Erstes Flottengesetz im Reichstag',
        'Vertrag von Rapallo',
        'Deutschland tritt dem Völkerbund bei',
        'Münchner Abkommen',
      ],
      '1882, 1898, 1922, 1926, 1938.',
    ),
  ],
  [
    'kausal',
    'Ein Bruch in der Außenpolitik hat meist mehrere Ursachen. Oft ändern sich Personen und Lage zugleich.',
    cause(
      'Verbinde jede Ursache mit ihrer Folge.',
      [
        ['Der Rückversicherungsvertrag wird nicht verlängert', 'Russland nähert sich Frankreich an'],
        ['Deutschland baut eine große Flotte', 'Großbritannien sucht Partner gegen Deutschland'],
        ['Die Niederlage 1918 schwächt das Reich', 'Die Republik setzt auf Verhandlungen und Verträge'],
        ['Die NS-Führung bricht Verträge', 'Die Westmächte geben 1939 Polen eine Garantie'],
      ],
      'Folgen wirken oft über mehrere Jahre und verändern auch das Verhalten anderer Staaten.',
    ),
    'zaesuren',
  ],
  [
    'entlassung',
    'Nach dem Thronwechsel von 1888 gerieten Kaiser und Kanzler in Streit. Der Kaiser wollte selbst stärker bestimmen.',
    write(
      'In welchem Jahr verließ Bismarck das Amt des Reichskanzlers?',
      ['1890', 'im Jahr 1890'],
      'Nach dem Ausscheiden Bismarcks 1890 setzte Wilhelm II. auf einen „neuen Kurs“ und später auf „Weltpolitik“.',
    ),
    'bismarck',
  ],
  [
    'kontinuitaet',
    'Historikerinnen und Historiker fragen, was in verschiedenen Epochen gleich blieb. Bei Antworten muss man genau unterscheiden.',
    source({
      mode: 'text',
      question: 'Markiere, was für Kontinuität und was für einen Bruch spricht.',
      source: example('Aus einem Schülerreferat', 2020),
      categories: ['Kontinuität', 'Bruch'],
      segments: [
        { text: 'Auch die Republik wollte die Ostgrenze nicht anerkennen.', category: 'Kontinuität' },
        { text: '1933 begann eine offene Politik des Vertragsbruchs.', category: 'Bruch' },
        { text: 'Das Referat hat zehn Seiten.' },
        { text: 'Der Wunsch nach Großmachtstellung bestand in mehreren Regierungen.', category: 'Kontinuität' },
        { text: 'Krieg wurde nun bewusst als Mittel eingeplant.', category: 'Bruch' },
        { text: 'Die Gliederung steht auf Seite zwei.' },
      ],
      solution: 'Kontinuität: Ostgrenze, Großmachtstreben. Bruch: Vertragsbruch, geplanter Krieg.',
      explanation: 'Ähnliche Ziele bedeuten nicht gleiche Mittel. Der NS-Staat plante Eroberung und Vernichtung.',
    }),
  ],
  [
    'ziele-mittel',
    'Zum Vergleich von Phasen eignet sich ein Raster aus Ziel, Mittel und Folge. Gerade bei den Mitteln unterscheiden sich die Regierungen deutlich.',
    classify(
      'Friedliches oder gewaltsames Mittel? Ordne zu.',
      ['Friedlich', 'Gewaltsam oder drohend'],
      [
        ['Ein Schiedsabkommen mit einem Nachbarn', 0],
        ['Verhandlungen über Reparationen', 0],
        ['Beitritt zu einem Staatenbund', 0],
        ['Ein Kanonenboot vor einer fremden Küste', 1],
        ['Der Einmarsch in ein Nachbarland', 1],
        ['Ein Ultimatum mit Truppenaufmarsch', 1],
      ],
      'Das Mittel sagt viel über die Politik aus. Auch Drohungen ohne Schuss gefährden den Frieden.',
    ),
  ],
  [
    'gemeinsam',
    'Vergleiche zwischen Epochen suchen Gemeinsamkeiten und Unterschiede. Vorsicht vor vorschnellen Gleichsetzungen.',
    mc(
      'Was verbindet die Außenpolitik vieler Regierungen zwischen 1919 und 1939?',
      'Der Wunsch, die Ordnung von Versailles zu ändern',
      [
        'Der Plan, die Armee vollständig aufzulösen',
        'Die Absicht, alle Kolonien freiwillig abzugeben',
        'Der Wille, die Grenzen für immer anzuerkennen',
      ],
      'Fast alle Regierungen strebten Revision an. Sie unterschieden sich aber in den Mitteln: Verträge oder Gewalt.',
    ),
  ],
  [
    'rapallo',
    'Im April 1922 schlossen Deutschland und Sowjetrussland in Italien einen Vertrag. Beide Staaten waren damals international isoliert.',
    source({
      mode: 'evidence',
      question: 'Markiere die Stelle, die zeigt, dass beide Seiten auf Ansprüche aus dem Krieg verzichten.',
      source: original('Deutsche und russische Regierung', 'Vertrag von Rapallo, Artikel 1', 1922, '16. April 1922, gekürzt'),
      statement: 'Die beiden Staaten verzichten auf gegenseitige Kriegsentschädigungen.',
      segments: [
        { text: 'Die beiden Regierungen sind darüber einig, daß die Auseinandersetzungen […] über die Fragen aus der Zeit des Kriegszustandes […] auf folgender Grundlage geregelt wird: […]' },
        { text: 'Das Deutsche Reich und die Russische Sozialistische Föderative Sowjetrepublik verzichten gegenseitig auf den Ersatz ihrer Kriegskosten sowie auf den Ersatz der Kriegsschäden, […]', evidence: true },
        { text: 'Die durch den Kriegszustand betroffenen […] Rechtsbeziehungen […] werden nach dem Grundsatz der Gegenseitigkeit geregelt werden.' },
      ],
      solution: 'Verzicht auf den Ersatz der Kriegskosten und Kriegsschäden',
      explanation: 'Der Vertrag brachte auch die Wiederaufnahme diplomatischer Beziehungen. Die Westmächte reagierten misstrauisch.',
    }),
    'rapallo',
  ],
  [
    'kriterien',
    'Abschnitte in der Geschichte werden von Forschenden gebildet. Dabei müssen die Gründe offen genannt werden.',
    multi(
      'Woran kann man eine neue Phase der Außenpolitik erkennen? Wähle alle aus.',
      ['Die Ziele der Regierung verschieben sich', 'Die Mittel zur Durchsetzung ändern sich', 'Die Lage in Europa wandelt sich stark'],
      ['Ein neues Jahrzehnt beginnt', 'Ein neuer Minister führt den bisherigen Kurs fort'],
      'Periodisierung ordnet nach inhaltlichen Kriterien. Weder ein neues Jahrzehnt noch ein bloßer Personenwechsel bildet allein eine neue Phase.',
    ),
  ],
  [
    'europa-flotte',
    'Unter Wilhelm II. änderte sich der außenpolitische Stil. Das Deutsche Reich strebte nun nach Geltung weltweit.',
    write(
      'Wie nennt man die Politik unter Wilhelm II., die nach Kolonien und Geltung in der ganzen Welt strebte?',
      ['Weltpolitik', 'die Weltpolitik', 'deutsche Weltpolitik'],
      'Die „Weltpolitik“ verschärfte die Spannungen mit Großbritannien, Frankreich und Russland.',
    ),
  ],
])

// ---------------------------------------------------------------------------
// LB4: Deutsche Außenpolitik im Vergleich – Ziele, Mittel, Folgen, Friedenswahrung
// ---------------------------------------------------------------------------
const AUSSEN = topic('aussen', 'Deutsche Außenpolitik', [
  [
    'raster',
    'Wer Außenpolitik vergleicht, kann drei Fragen stellen: Was wollte die Regierung, womit ging sie vor, und was kam dabei heraus? Die Antworten dürfen nicht vermischt werden.',
    classify(
      'Ziel, Mittel oder Folge? Ordne die Aussagen zur Weimarer Zeit zu.',
      ['Ziel', 'Mittel', 'Folge'],
      [
        ['Deutschland soll wieder gleichberechtigt sein', 0],
        ['Die Lasten aus dem Krieg sollen sinken', 0],
        ['Verträge werden am Verhandlungstisch geschlossen', 1],
        ['Ein Schiedsabkommen mit Nachbarn wird vereinbart', 1],
        ['Fremde Truppen ziehen früher aus dem Rheinland ab', 2],
        ['Deutschland erhält einen Sitz im Völkerbundsrat', 2],
      ],
      'Ziele beschreiben den gewünschten Zustand, Mittel den Weg dorthin, Folgen das Ergebnis.',
    ),
  ],
  [
    'diktat',
    'Im Juni 1877 diktierte Bismarck seinem Sohn in Bad Kissingen Gedanken zur Außenpolitik. Damals beschäftigte eine Krise auf dem Balkan die Mächte.',
    quote(
      'Was strebte Bismarck nach diesem Text an?',
      '[…] nicht irgendeines Ländererwerbes, sondern das einer politischen Gesamtsituation, in welcher alle Mächte außer Frankreich unser bedürfen […]',
      'Otto von Bismarck, Kissinger Diktat, Juni 1877 (Ausschnitt)',
      'Eine Lage, in der die Mächte Deutschland brauchen',
      [
        'Den Erwerb weiterer Länder auf dem Balkan',
        'Ein enges Bündnis mit Frankreich gegen Russland',
        'Einen schnellen Krieg gegen alle Nachbarstaaten',
      ],
      'Bismarck wollte keine Gebiete gewinnen, sondern verhindern, dass sich Bündnisse gegen das Reich bilden. Frankreich nahm er davon aus.',
    ),
    'bismarck',
  ],
  [
    'karte-kaiserbund',
    'Ab 1873 suchte Bismarck die Verständigung mit zwei Kaiserreichen im Osten und Südosten. Die Karte zeigt die Grenzen von 1871.',
    map({
      mode: 'select',
      map: 'europa-1871',
      question: 'Mit welchen zwei Kaiserreichen schloss sich Deutschland 1873 im Dreikaiserabkommen zusammen?',
      regions: ['oesterreich-ungarn', 'russland', 'frankreich', 'grossbritannien', 'italien', 'osmanisches-reich'],
      targets: ['oesterreich-ungarn', 'russland'],
      names: true,
      solution: 'Österreich-Ungarn und Russland',
      explanation: 'Die Monarchen wollten einander Rückhalt geben. Frankreich sollte keine Verbündeten finden.',
    }),
    'bismarck',
  ],
  [
    'zeitstrahl',
    'Zwischen 1870 und 1945 wechselten Bündnisse, Verträge und Konflikte in rascher Folge. Die Abstände zwischen ihnen sind sehr verschieden.',
    timeline({
      mode: 'place',
      question: 'Lege die Ereignisse auf den Zeitstrahl.',
      axis: { min: 1870, max: 1945, step: 1, tickStep: 15 },
      events: [
        { label: 'Berliner Kongress', year: 1878, tolerance: 2 },
        { label: 'Entente cordiale', year: 1904, tolerance: 2 },
        { label: 'Briand-Kellogg-Pakt', year: 1928, tolerance: 2 },
        { label: 'Deutsch-sowjetischer Pakt', year: 1939, tolerance: 2 },
      ],
      solution: '1878, 1904, 1928, 1939',
      explanation: 'Der Zeitstrahl zeigt Schritte zwischen Ausgleich, Blockbildung und erneutem Krieg.',
    }),
  ],
  [
    'makler',
    'Im Februar 1878 sprach Bismarck im Reichstag über eine Krise auf dem Balkan. Im Sommer leitete er in Berlin einen Kongress der Großmächte.',
    mc(
      'Welche Rolle wollte Bismarck 1878 nach eigenen Worten in der Balkankrise übernehmen?',
      'Als „ehrlicher Makler“ zwischen den Streitenden',
      [
        'Als Schiedsrichter mit eigenen Gebietsforderungen',
        'Als Anführer eines Bündnisses gegen Russland',
        'Als Vertreter der Völker des Balkans',
      ],
      'Im Reichstag erklärte Bismarck, er wolle nicht Schiedsrichter sein, sondern als Makler vermitteln. Russland war vom Ergebnis des Kongresses dennoch enttäuscht.',
    ),
    'bismarck',
  ],
  [
    'rueckversicherung',
    'Bismarck wollte verhindern, dass Russland an die Seite Frankreichs tritt. Dafür schloss er 1887 ein geheimes Abkommen.',
    write(
      'Wie heißt Bismarcks geheimes Neutralitätsabkommen mit Russland von 1887?',
      ['Rückversicherungsvertrag', 'der Rückversicherungsvertrag', 'Rueckversicherungsvertrag'],
      'Der Rückversicherungsvertrag wurde 1890 nicht verlängert. Russland schloss sich später Frankreich an.',
    ),
    'bismarck',
  ],
  [
    'bruch-kontinuitaet',
    'Wenn eine Regierung wechselt, bleiben manche Ziele erhalten. Ihre Wege dorthin können trotzdem ganz verschieden sein.',
    cause(
      'Verbinde jede Ursache mit ihrer Folge.',
      [
        ['Bismarck knüpft ein Netz von Bündnissen', 'Frankreich bleibt lange isoliert'],
        ['Wilhelm II. setzt auf Geltung in aller Welt', 'Die Nachbarn rücken enger zusammen'],
        ['Die Republik bindet sich in Verträge ein', 'Das Vertrauen der Westmächte wächst'],
        ['Das NS-Regime baut eine große Armee auf', 'Nachbarstaaten sehen sich bedroht'],
      ],
      'Die Wege hatten ganz unterschiedliche Folgen für die Nachbarn und für den Frieden.',
    ),
  ],
  [
    'friedenswahrung',
    'Frieden lässt sich nicht allein durch Versprechen sichern. Über lange Zeit wurden verschiedene Wege erprobt.',
    multi(
      'Was kann nach den Erfahrungen der Zwischenkriegszeit helfen, den Frieden zu sichern? Wähle alle aus.',
      ['Streit vor Schiedsstellen bringen', 'Verträge einhalten und kontrollieren', 'Bei Angriffen gemeinsam handeln'],
      ['Rüstung heimlich ausbauen', 'Nachbarn als Feinde darstellen'],
      'Kollektive Sicherheit funktioniert nur, wenn die Beteiligten Regeln achten und durchsetzen.',
    ),
  ],
  [
    'pakte',
    'Verträge und Konferenzen heißen oft nach ihren Orten oder Verfassern. Ihr Inhalt ist jedoch ganz verschieden.',
    match(
      'Ordne jedem Abkommen seinen Inhalt zu.',
      [
        ['Dreibund (1882)', 'Bündnis Deutschlands mit Österreich-Ungarn und Italien'],
        ['Briand-Kellogg-Pakt (1928)', 'Ächtung des Angriffskriegs'],
        ['Münchner Abkommen (1938)', 'Abtretung des Sudetenlands ohne Prager Stimme'],
        ['Antikominternpakt (1936)', 'Abkommen Deutschlands mit Japan'],
      ],
      'Vertrag über die Auflösung aller Armeen',
      'Kein Abkommen allein garantiert Frieden. Entscheidend ist, wie die Unterzeichner handeln.',
    ),
    'dreibund',
  ],
  [
    'drei-wege',
    'Vom Kaiserreich bis zum NS-Staat setzten Regierungen auf sehr unterschiedliche Vorgehensweisen. Ein Vergleich zeigt, welche Mittel jeweils gewählt wurden.',
    classify(
      'Wessen Vorgehen ist beschrieben? Ordne zu.',
      ['Bismarck', 'Stresemann', 'NS-Regime'],
      [
        ['Ein Netz geheimer und offener Bündnisse knüpfen', 0],
        ['Sich als vermittelnder Makler anbieten', 0],
        ['Mit Frankreich einen Ausgleich suchen', 1],
        ['In den Völkerbund eintreten', 1],
        ['Truppen ins entmilitarisierte Gebiet schicken', 2],
        ['Nachbarn mit Krieg drohen', 2],
      ],
      'Die Unterschiede zeigen sich besonders in der Bereitschaft, Rechte anderer anzuerkennen.',
    ),
    'bismarck',
  ],
  [
    'urteil',
    'Ein historisches Urteil braucht Kriterien. Wer urteilt, sollte sie offenlegen. So können andere das Urteil nachvollziehen und prüfen.',
    source({
      mode: 'text',
      question: 'Markiere, was für friedliche Absichten und was für Kriegsgefahr spricht.',
      source: example('Notizen zu einem Vergleich der Außenpolitik', 2020),
      categories: ['Friedenssichernd', 'Friedensgefährdend'],
      segments: [
        { text: 'Die Regierung lässt Grenzfragen durch Schiedsrichter klären.', category: 'Friedenssichernd' },
        { text: 'Sie rüstet heimlich über die vereinbarte Grenze hinaus.', category: 'Friedensgefährdend' },
        { text: 'Der Außenminister reist mit dem Zug nach Genf.' },
        { text: 'Sie verzichtet ausdrücklich auf Gewalt gegenüber Nachbarn.', category: 'Friedenssichernd' },
        { text: 'Sie stellt die Nachbarländer als Feinde dar.', category: 'Friedensgefährdend' },
        { text: 'Die Gespräche dauerten drei Tage.' },
      ],
      solution: 'Friedenssichernd: Schiedsrichter, Gewaltverzicht. Gefährdend: Rüstung, Feindbild.',
      explanation: 'Kriterien wie Vertragstreue, Gewaltverzicht und Rüstung helfen beim Vergleich.',
    }),
  ],
  [
    'sorte',
    'Die Mächte Europas bildeten zu verschiedenen Zeiten Lager. Wer mit wem verbunden war, veränderte sich.',
    sort(
      'Ordne chronologisch (ältestes zuerst).',
      [
        'Dreikaiserabkommen',
        'Zweibund mit Österreich-Ungarn',
        'Nichtverlängerung des Rückversicherungsvertrags',
        'Berliner Vertrag mit der Sowjetunion',
        'Stahlpakt mit Italien',
      ],
      '1873, 1879, 1890, 1926, 1939.',
    ),
  ],
  [
    'dreibund',
    'Seit 1882 bestand ein Bündnis, dem neben Deutschland und Österreich-Ungarn ein dritter Staat angehörte. Er wechselte im Ersten Weltkrieg die Seite.',
    write(
      'Welcher Staat war neben Deutschland und Österreich-Ungarn Mitglied im Dreibund?',
      ['Italien', 'das Königreich Italien', 'Königreich Italien'],
      'Italien trat 1915 auf der Seite der Entente in den Krieg ein.',
    ),
    'dreibund',
  ],
  [
    'koepfe',
    'Hinter der Außenpolitik standen einzelne Personen mit Verantwortung. Sie handelten in ganz verschiedenen politischen Systemen.',
    match(
      'Ordne jeder Person ihre Aufgabe zu.',
      [
        ['Otto von Bismarck', 'Erster Reichskanzler'],
        ['Bernhard von Bülow', 'Vertreter der „Weltpolitik“ um 1900'],
        ['Gustav Stresemann', 'Außenminister der Verständigung'],
        ['Joachim von Ribbentrop', 'Außenminister des NS-Staates 1938 bis 1945'],
      ],
      'Generalsekretär des Völkerbunds',
      'Ziele und Mittel der Außenpolitik hingen auch von den Personen und den politischen Systemen ab.',
    ),
  ],
  [
    'beleg-satz',
    'Die Weimarer Regierungen standen unter dem Druck, die Folgen des Versailler Vertrags zu mildern. Umstritten war, mit welchen Mitteln.',
    write(
      'Wie nennt man das Ziel, Bestimmungen eines Friedensvertrags nachträglich zu ändern?',
      ['Revision', 'Revisionspolitik', 'die Revision', 'Vertragsrevision'],
      'Eine Revision wurde in der Weimarer Zeit meist über Verhandlungen angestrebt, im NS-Staat durch Vertragsbruch und Gewalt.',
    ),
  ],
])

// ---------------------------------------------------------------------------
// LB4: Ausgleichspolitik und Revision 1919–1932
// ---------------------------------------------------------------------------
const AUSGLEICH = topic('ausgleich', 'Gustav Stresemann', [
  [
    'zeitstrahl',
    'Nach 1919 suchte die Republik schrittweise ihren Platz unter den Staaten zurückzugewinnen. Dafür brauchte sie Partner und Geduld.',
    timeline({
      mode: 'place',
      question: 'Lege die Ereignisse auf den Zeitstrahl.',
      axis: { min: 1918, max: 1934, step: 1, tickStep: 4 },
      events: [
        { label: 'Vertrag von Rapallo', year: 1922, tolerance: 1 },
        { label: 'Verträge von Locarno', year: 1925, tolerance: 0 },
        { label: 'Briand-Kellogg-Pakt', year: 1928, tolerance: 1 },
        { label: 'Konferenz von Lausanne', year: 1932, tolerance: 1 },
      ],
      solution: '1922 Rapallo, 1925 Locarno, 1928 Briand-Kellogg, 1932 Lausanne',
      explanation: 'In Lausanne wurde das Ende der Reparationen weitgehend vereinbart.',
    }),
  ],
  [
    'karte-garantie',
    'In Locarno wurde 1925 vor allem über Grenzen verhandelt. Im Westen und im Osten fiel das Ergebnis unterschiedlich aus.',
    map({
      mode: 'color',
      map: 'europa-1929',
      question: 'Locarno 1925: Färbe die vier beteiligten Nachbarstaaten danach, was Deutschland mit ihnen vereinbarte.',
      regions: ['frankreich', 'belgien', 'polen', 'tschechoslowakei', 'niederlande', 'daenemark', 'oesterreich'],
      categories: ['Grenze garantiert', 'Nur Schiedsabkommen'],
      answers: {
        'Grenze garantiert': ['frankreich', 'belgien'],
        'Nur Schiedsabkommen': ['polen', 'tschechoslowakei'],
      },
      names: true,
      solution: 'Garantie: Frankreich, Belgien; Schiedsabkommen: Polen, Tschechoslowakei',
      explanation: 'Die Westgrenze wurde ausdrücklich garantiert. Für die Ostgrenzen gab es keine vergleichbare Zusage.',
    }),
    'locarno',
  ],
  [
    'locarno-beleg',
    'Der Rheinpakt von Locarno wurde im Oktober 1925 ausgehandelt. Großbritannien und Italien bürgten für ihn.',
    source({
      mode: 'evidence',
      question: 'Markiere den Satz, in dem Deutschland und seine Nachbarn auf Krieg gegeneinander verzichten.',
      source: { ...original('Deutschland, Belgien, Frankreich, Großbritannien, Italien', 'Rheinpakt von Locarno, Artikel 1 und 2', 1925, 'gekürzt'), kind: 'translation' },
      statement: 'Deutschland, Belgien und Frankreich verpflichten sich, nicht gegeneinander Krieg zu führen.',
      segments: [
        { text: 'Die Hohen Vertragsschließenden Teile garantieren […] die Unverletzlichkeit dieser Grenzen, […]' },
        { text: 'Deutschland und Belgien und ebenso Deutschland und Frankreich verpflichten sich gegenseitig, in keinem Falle zu einem Angriff oder zu einem Einfall oder zum Kriege gegeneinander zu schreiten.', evidence: true },
        { text: 'Diese Bestimmung findet jedoch keine Anwendung, wenn es sich handelt um die Ausübung des Rechtes der Selbstverteidigung […]' },
      ],
      solution: 'Verpflichtung, nicht zum Angriff, Einfall oder Krieg zu schreiten',
      explanation: 'Der Verzicht galt zwischen Deutschland, Belgien und Frankreich; Ausnahmen wie die Selbstverteidigung blieben.',
    }),
    'locarno',
  ],
  [
    'foto',
    'Die Außenminister Deutschlands, Großbritanniens und Frankreichs trafen sich 1925 in der Schweiz. Das Foto zeigt sie während der Konferenz.',
    source({
      mode: 'image',
      question: 'Wer sitzt auf diesem Foto von 1925? Ordne jedem Punkt die Person zu.',
      source: original('Bundesarchiv', 'Bild 183-R03618: Konferenz von Locarno', 1925, 'Deutsches Bundesarchiv, CC BY-SA 3.0 de'),
      image: {
        src: '/history/ge-k9p4-locarno.jpg',
        alt: 'Schwarz-Weiß-Foto: Drei Männer in Anzügen sitzen an einem kleinen runden Tisch mit Schachteln',
        attribution: 'Bundesarchiv, Bild 183-R03618 / CC BY-SA 3.0 de',
        width: 800,
        height: 574,
      },
      points: [
        { x: 18, y: 38, meaning: 'Gustav Stresemann, Außenminister Deutschlands', detail: 'Mann links' },
        { x: 48, y: 33, meaning: 'Austen Chamberlain, Außenminister Großbritanniens', detail: 'Mann in der Mitte mit Einglas' },
        { x: 82, y: 42, meaning: 'Aristide Briand, Außenminister Frankreichs', detail: 'Mann rechts mit Schnurrbart' },
      ],
      distractors: ['Neville Chamberlain, Premierminister 1938'],
      solution: 'Stresemann (links), Chamberlain (Mitte), Briand (rechts)',
      explanation: 'Stresemann und Briand erhielten 1926 den Friedensnobelpreis. Austen Chamberlain war der Halbbruder des späteren Premiers Neville.',
    }),
    'stresemann',
  ],
  [
    'plaene',
    'Die Reparationsfrage wurde mehrfach neu geregelt. Jede Regelung hing eng mit der Wirtschaftslage zusammen.',
    match(
      'Ordne jedem Plan oder Vertrag seine Bedeutung zu.',
      [
        ['Dawes-Plan (1924)', 'Raten werden an die Leistungsfähigkeit angepasst'],
        ['Young-Plan (1929)', 'Gesamtsumme und Laufzeit neu festgelegt'],
        ['Konferenz von Lausanne (1932)', 'Reparationen werden weitgehend beendet'],
        ['Briand-Kellogg-Pakt (1928)', 'Angriffskrieg wird geächtet'],
      ],
      'Deutschland erhält seine Kolonien zurück',
      'Nach 1924 stützten auch amerikanische Kredite die Zahlungen. Die Weltwirtschaftskrise brachte das System ins Wanken.',
    ),
  ],
  [
    'ziele',
    'Stresemann verfolgte mehrere Ziele zugleich. Er nutzte dabei Verständigung als Weg, ohne alle Forderungen aufzugeben.',
    classify(
      'Verständigung oder Revision? Ordne die Ziele zu.',
      ['Verständigung mit dem Westen', 'Revision der Ordnung'],
      [
        ['Die Westgrenze anerkennen', 0],
        ['Deutschland in den Völkerbund führen', 0],
        ['Vertrauen zu Frankreich aufbauen', 0],
        ['Die Ostgrenze nicht endgültig anerkennen', 1],
        ['Eine frühe Räumung des Rheinlands erreichen', 1],
        ['Die Last der Reparationen verringern', 1],
      ],
      'Beides gehörte zusammen: Annäherung schuf Spielraum für Änderungen.',
    ),
    'stresemann',
  ],
  [
    'folgen',
    'Verständigung zahlte sich für die Republik schrittweise aus. Innenpolitisch blieb sie jedoch umkämpft.',
    cause(
      'Verbinde jede Ursache mit ihrer Folge.',
      [
        ['Die Zahlungen werden 1924 neu geregelt', 'Kredite aus den USA fließen nach Deutschland'],
        ['Deutschland unterzeichnet die Locarno-Verträge', 'Der Weg in den Völkerbund wird frei'],
        ['Die Regierung stimmt dem Young-Plan zu', 'Die letzten Besatzungstruppen ziehen 1930 aus dem Rheinland ab'],
        ['Rechte Gruppen nennen die Verträge Verrat', 'Die Außenpolitik wird im Inneren angegriffen'],
      ],
      'Erfolge nach außen überzeugten nicht alle im Inland.',
    ),
  ],
  [
    'ablauf',
    'Die Jahre zwischen Versailles und dem Ende der Republik brachten Konflikte und Annäherung. Die Reparationen spielten dabei immer wieder eine Rolle.',
    sort(
      'Ordne chronologisch (ältestes zuerst).',
      [
        'Französische und belgische Truppen besetzen das Ruhrgebiet',
        'Der Dawes-Plan tritt in Kraft',
        'Deutschland wird Mitglied im Völkerbund',
        'Sachverständige legen den Young-Plan vor',
        'Die Konferenz von Lausanne tagt',
      ],
      '1923, 1924, 1926, 1929, 1932.',
    ),
  ],
  [
    'name',
    'Ein Politiker der Deutschen Volkspartei prägte die Außenpolitik der Republik mehrere Jahre. Er starb 1929.',
    write(
      'Wer war von 1923 bis 1929 deutscher Außenminister?',
      ['Gustav Stresemann', 'Stresemann'],
      'Stresemann war 1923 auch kurz Reichskanzler. Seine Außenpolitik setzte auf Verständigung und Änderung der Ordnung mit friedlichen Mitteln.',
    ),
    'stresemann',
  ],
  [
    'beitritt',
    'Die Aufnahme in den Völkerbund brachte Deutschland einen ständigen Sitz im Rat. Vorher hatte das Land abseits gestanden.',
    write(
      'In welchem Jahr wurde Deutschland Mitglied des Völkerbunds?',
      ['1926', 'im Jahr 1926'],
      'Deutschland trat im September 1926 bei und erhielt einen ständigen Ratssitz.',
    ),
  ],
  [
    'berliner-vertrag',
    'Nach Locarno wollte die Republik auch die Verbindung nach Osten nicht abreißen lassen. Im April 1926 wurde in Berlin ein Vertrag unterzeichnet.',
    write(
      'Mit welchem Staat schloss Deutschland 1926 den Berliner Vertrag über Freundschaft und Neutralität?',
      ['Sowjetunion', 'die Sowjetunion', 'UdSSR', 'Sowjetrussland'],
      'Der Berliner Vertrag ergänzte die Westpolitik von Locarno durch ein Neutralitätsabkommen mit Moskau.',
    ),
  ],
  [
    'rapallo-sorge',
    'Im April 1922 trafen sich viele Staaten zu einer Wirtschaftskonferenz in Genua. Am Rand schlossen zwei Teilnehmer in Rapallo überraschend einen Vertrag.',
    mc(
      'Warum reagierten die Westmächte auf den Vertrag von Rapallo misstrauisch?',
      'Deutschland und Sowjetrussland näherten sich an',
      [
        'Deutschland erklärte Polen offiziell den Krieg',
        'Sowjetrussland trat plötzlich dem Völkerbund bei',
        'Deutschland kündigte den Versailler Vertrag',
      ],
      'Zwei Außenseiter fanden zusammen. Besonders Frankreich befürchtete geheime militärische Absprachen.',
    ),
  ],
  [
    'kellogg',
    'Der Pakt wurde im August 1928 in Paris unterzeichnet. Viele weitere Staaten schlossen sich später an.',
    mc(
      'Worin lag die Schwäche des Briand-Kellogg-Pakts?',
      'Er sah keine Zwangsmittel gegen Brecher vor',
      [
        'Er erlaubte Angriffskriege gegen Nichtmitglieder',
        'Er galt nur für den Handel auf See',
        'Er verpflichtete zur Auflösung aller Heere',
      ],
      'Der Pakt ächtete den Krieg als Mittel der Politik, konnte aber Verstöße nicht ahnden.',
    ),
  ],
  [
    'locarno-was',
    'In Locarno verhandelten die Staaten auf Augenhöhe miteinander. Das war neu im Umgang mit Deutschland.',
    multi(
      'Was brachten die Verträge von Locarno? Wähle alle aus.',
      ['Garantie der deutschen Westgrenze', 'Schiedsabkommen mit Nachbarstaaten', 'Entmilitarisiertes Rheinland bestätigt'],
      ['Rückgabe von Elsass-Lothringen an Deutschland', 'Aufhebung aller Heeresbeschränkungen'],
      'Locarno bestätigte die westliche Ordnung. Elsass-Lothringen blieb französisch.',
    ),
    'locarno',
  ],
  [
    'stimmen',
    'Die Verständigungspolitik war in Deutschland heftig umstritten. Wahlen und Zeitungen spiegelten das wider.',
    source({
      mode: 'text',
      question: 'Zwei Lager streiten: Markiere Zustimmung und Ablehnung zur Verständigungspolitik.',
      source: example('Debatte in einer Gaststätte', 1926),
      categories: ['Zustimmung', 'Ablehnung'],
      segments: [
        { text: 'Mit Verträgen kommen wir wieder an den Tisch der Völker.', category: 'Zustimmung' },
        { text: 'Jede Unterschrift besiegelt unsere Verluste von Neuem.', category: 'Ablehnung' },
        { text: 'Der Wirt bringt noch eine Kanne Kaffee.' },
        { text: 'Ohne Ausgleich mit Frankreich gibt es keine Ruhe.', category: 'Zustimmung' },
        { text: 'Wir sollten keinen Schritt auf die Sieger zugehen.', category: 'Ablehnung' },
        { text: 'Die Uhr schlägt elf.' },
      ],
      solution: 'Zustimmung: Verträge, Ausgleich. Ablehnung: Verluste, keinen Schritt.',
      explanation: 'Die Debatte zeigt, dass Außenpolitik auch innenpolitisch entschieden werden musste.',
    }),
  ],
])

// ---------------------------------------------------------------------------
// LB4: Aggressive Expansion 1933 bis 1. September 1939
// ---------------------------------------------------------------------------
const AGGRESSION = topic('aggression', 'Appeasement-Politik', [
  [
    'route',
    'Zwischen 1936 und 1939 rückte die Wehrmacht in mehrere Gebiete ein. Die Schritte folgten rasch aufeinander.',
    map({
      mode: 'route',
      map: 'europa',
      question: 'In diese Städte rückten deutsche Truppen zwischen 1936 und 1939 ein. Verbinde sie in zeitlicher Reihenfolge.',
      places: [
        { id: 'koeln', name: 'Köln', lon: 6.96, lat: 50.94 },
        { id: 'wien', name: 'Wien', lon: 16.37, lat: 48.21 },
        { id: 'eger', name: 'Eger', lon: 12.37, lat: 50.08 },
        { id: 'prag', name: 'Prag', lon: 14.42, lat: 50.09 },
        { id: 'danzig', name: 'Danzig', lon: 18.65, lat: 54.35 },
      ],
      route: ['koeln', 'wien', 'eger', 'prag', 'danzig'],
      window: [5, 46.5, 20.5, 55.5],
      solution: 'Köln (1936), Wien (März 1938), Eger (Oktober 1938), Prag (März 1939), Danzig (September 1939)',
      explanation: 'Das Rheinland, Österreich, das Sudetenland, die Rest-Tschechoslowakei und dann Polen: Die Forderungen wuchsen schrittweise.',
    }),
    'expansion',
  ],
  [
    'pakt-karte',
    'Am 23. August 1939 schlossen Deutschland und die Sowjetunion einen Nichtangriffspakt. Ein geheimes Zusatzprotokoll teilte Osteuropa in Einflusszonen auf.',
    map({
      mode: 'color',
      map: 'europa-1929',
      question: 'Geheimes Zusatzprotokoll vom 23. August 1939: Färbe die betroffenen Staaten nach der vorgesehenen Einflusszone. Nicht betroffene Staaten bleiben frei.',
      regions: ['finnland', 'estland', 'lettland', 'litauen', 'schweden', 'daenemark', 'ungarn'],
      categories: ['Sowjetisch', 'Deutsch'],
      answers: { Sowjetisch: ['finnland', 'estland', 'lettland'], Deutsch: ['litauen'] },
      names: true,
      solution: 'Sowjetisch: Finnland, Estland, Lettland; Deutsch: Litauen',
      explanation: 'Die betroffenen Staaten wurden nicht gefragt. Ende September wurde Litauen überwiegend der sowjetischen Zone zugeschlagen.',
    }),
    'pakt',
  ],
  [
    'reden-taten',
    'Die NS-Führung sprach nach außen oft von Frieden. Intern wurde anders geplant. Überlieferte Niederschriften machen diesen Unterschied sichtbar.',
    source({
      mode: 'text',
      question: 'Markiere, was öffentliche Beteuerung und was geheime Planung war.',
      source: example('Zusammenstellung nach dem Muster von Reden und Akten', 1937),
      categories: ['Öffentliche Friedensworte', 'Geheime Kriegsplanung'],
      segments: [
        { text: 'Deutschland wolle mit allen Nachbarn in Frieden leben, hieß es im Reichstag.', category: 'Öffentliche Friedensworte' },
        { text: 'Vor Militärführern wurde Gewalt als einziger Weg genannt.', category: 'Geheime Kriegsplanung' },
        { text: 'Die Sitzung des Reichstags fand in Berlin statt.' },
        { text: 'Man wolle keinen Krieg, sondern nur gleiches Recht, hörte das Ausland.', category: 'Öffentliche Friedensworte' },
        { text: 'Ein Zeitplan für die Eroberung von Nachbarländern wurde besprochen.', category: 'Geheime Kriegsplanung' },
        { text: 'Der Adjutant machte sich nachträglich Notizen.' },
      ],
      solution: 'Öffentlich: Frieden, gleiches Recht. Geheim: Gewalt, Zeitplan.',
      explanation: 'Deshalb genügt es nicht, Reden zu lesen. Man muss sie mit internen Akten und Taten vergleichen.',
    }),
    'hossbach',
  ],
  [
    'hossbach',
    'Am 5. November 1937 besprach Hitler mit Spitzen des Militärs und dem Außenminister seine Pläne. Der Wehrmachtsadjutant Hoßbach schrieb wenige Tage später eine Zusammenfassung auf.',
    quote(
      'Was zeigt dieser Satz aus der Niederschrift?',
      'Zur Lösung der deutschen Frage könne es nur den Weg der Gewalt geben, dieser niemals risikolos sein.',
      'Hoßbach-Niederschrift, 10. November 1937, über eine Besprechung am 5. November',
      'Krieg war als Mittel der Politik bereits eingeplant',
      [
        'Die Regierung wollte Streit nur durch Gerichte lösen',
        'Deutschland wollte künftig auf Gebiete verzichten',
        'Das Militär sollte schrittweise abgerüstet werden',
      ],
      'Die Niederschrift ist kein wörtliches Protokoll, belegt aber die Kriegsbereitschaft. Sie war in Nürnberg ein wichtiges Beweisstück.',
    ),
    'hossbach',
  ],
  [
    'foto-heston',
    'Ende September 1938 kehrte der britische Premierminister aus München zurück. Am Flughafen Heston bei London begrüßte ihn eine Menschenmenge.',
    source({
      mode: 'image',
      question: 'Deute das Foto vom 30. September 1938: Ordne jedem Punkt die passende Deutung zu.',
      source: original('Fotograf des britischen Informationsministeriums', 'Chamberlain bei seiner Rückkehr in Heston', 1938, 'Imperial War Museum, D 2239'),
      image: {
        src: '/history/ge-k9p4-chamberlain.jpg',
        alt: 'Schwarz-Weiß-Foto: Ein Mann hält ein Blatt Papier hoch, um ihn herum steht eine große Menschenmenge; links ein Flugzeugleitwerk, vorn Mikrofone',
        attribution: 'Ministry of Information, 1938, gemeinfrei (Wikimedia Commons)',
        width: 960,
        height: 712,
      },
      points: [
        { x: 54, y: 52, meaning: 'Die schriftliche Erklärung soll friedliche Absichten belegen', detail: 'Mann mit dem hochgehaltenen Blatt' },
        { x: 66, y: 61, meaning: 'Die Botschaft wird sofort verbreitet', detail: 'Mikrofone und Kameras' },
        { x: 30, y: 85, meaning: 'Viele Menschen hoffen auf Frieden', detail: 'Menschenmenge' },
        { x: 20, y: 14, meaning: 'Die Reise nach München führte durch die Luft', detail: 'Flugzeug' },
      ],
      distractors: ['Die Menge protestiert gegen das Abkommen'],
      solution: 'Erklärung, Verbreitung, Hoffnung der Menschen, Flugreise',
      explanation: 'Chamberlain zeigte eine gemeinsame Erklärung mit Hitler. Die Tschechoslowakei war in München nicht beteiligt worden.',
    }),
    'muenchen',
  ],
  [
    'zeit-fuer-frieden',
    'Die Rückkehr aus München löste in Großbritannien große Erleichterung aus. Ein Teil der Abgeordneten warnte dennoch.',
    quote(
      'Welche Hoffnung drückt Chamberlain mit diesen Worten aus?',
      'Ich glaube, es ist Frieden für unsere Zeit.',
      'Neville Chamberlain, London, 30. September 1938 (aus dem Englischen übersetzt)',
      'Dass mit dem Abkommen ein Krieg vermieden sei',
      [
        'Dass Großbritannien nun rasch aufrüsten werde',
        'Dass die Tschechoslowakei sich wehren solle',
        'Dass ein Bündnis mit der Sowjetunion entstehe',
      ],
      'Die Hoffnung erfüllte sich nicht: Im März 1939 wurde Prag besetzt, im September begann der Krieg.',
    ),
    'muenchen',
  ],
  [
    'jahre',
    'Die Schritte von der Rheinlandbesetzung bis zum Kriegsbeginn liegen nur wenige Jahre auseinander. Jeder von ihnen veränderte die Lage in Mitteleuropa.',
    timeline({
      mode: 'place',
      question: 'Lege die vier Schritte auf den Zeitstrahl.',
      axis: { unit: 'date', min: '1935-09-01', max: '1940-03-01', step: 'month' },
      events: [
        { label: 'Truppen im Rheinland', date: '1936-03-01', tolerance: 2 },
        { label: '„Anschluss“ Österreichs', date: '1938-03-01', tolerance: 2 },
        { label: 'Einmarsch in Prag', date: '1939-03-01', tolerance: 2 },
        { label: 'Überfall auf Polen', date: '1939-09-01', tolerance: 2 },
      ],
      solution: 'März 1936, März 1938, März 1939, September 1939',
      explanation: 'Jeder Schritt ohne Gegenwehr ermutigte zum nächsten.',
    }),
    'expansion',
  ],
  [
    'ablauf',
    'Schon in den ersten Jahren nach 1933 brach die Regierung mit internationalen Bindungen. Zugleich suchte sie nach neuen Partnern.',
    sort(
      'Ordne chronologisch (ältestes zuerst).',
      [
        'Austritt aus dem Völkerbund',
        'Wiedereinführung der Wehrpflicht',
        'Flottenabkommen mit Großbritannien',
        'Antikominternpakt mit Japan',
        'Münchner Abkommen',
      ],
      'Oktober 1933, März 1935, Juni 1935, November 1936, September 1938.',
    ),
  ],
  [
    'bruch',
    'Die NS-Führung verletzte Verträge und Zusagen. Die Reaktionen der anderen Staaten fielen oft schwach aus.',
    classify(
      'Was wurde verletzt? Ordne zu.',
      ['Vertrag von Versailles', 'Zusage von 1938: keine weiteren Forderungen'],
      [
        ['Einführung der allgemeinen Wehrpflicht', 0],
        ['Aufbau einer Luftwaffe', 0],
        ['Truppen in das entmilitarisierte Rheinland', 0],
        ['Einmarsch in Prag im März 1939', 1],
        ['Neue Forderung nach Danzig', 1],
      ],
      'Vor der Münchner Konferenz hatte Hitler öffentlich erklärt, das Sudetenland sei seine letzte Gebietsforderung. Er brach dieses Wort schon bald.',
    ),
  ],
  [
    'appeasement-argumente',
    'Die Politik der Beschwichtigung wurde schon damals kontrovers diskutiert. Heutige Urteile kennen den Ausgang.',
    classify(
      'Argument für oder gegen die Beschwichtigung? Ordne die damaligen Überlegungen zu.',
      ['Dafür', 'Dagegen'],
      [
        ['Ein neuer Weltkrieg muss um fast jeden Preis vermieden werden', 0],
        ['Die eigene Rüstung ist noch nicht bereit', 0],
        ['Viele Sudetendeutsche wollen selbst zu Deutschland gehören', 0],
        ['Nachgeben ermutigt zu immer neuen Forderungen', 1],
        ['Ein kleiner Staat wird ohne Mitsprache geopfert', 1],
        ['Die Ziele reichen weit über Grenzkorrekturen hinaus', 1],
      ],
      'Man sollte die Entscheidungen aus dem damaligen Wissen verstehen und trotzdem ihre Folgen beurteilen.',
    ),
  ],
  [
    'folgen',
    'Mehrere Ereignisse verschoben das Machtgleichgewicht in Europa. Die Westmächte änderten schließlich ihren Kurs.',
    cause(
      'Verbinde jede Ursache mit ihrer Folge.',
      [
        ['Deutsche Truppen rücken ins Rheinland ein', 'Die Westmächte protestieren, greifen aber nicht ein'],
        ['Die Wehrmacht besetzt Prag', 'London und Paris geben Polen eine Garantie'],
        ['Die Sowjetunion schließt den Pakt mit Deutschland', 'Ein Angriff auf Polen wird für Deutschland weniger riskant'],
        ['Deutschland überfällt Polen', 'Großbritannien und Frankreich erklären den Krieg'],
      ],
      'Am 3. September 1939 erklärten beide Westmächte Deutschland den Krieg.',
    ),
  ],
  [
    'sudeten',
    'Die Konferenz von München beschäftigte sich mit Grenzgebieten der Tschechoslowakei. Dort lebten viele Deutschsprachige.',
    write(
      'Welches Gebiet musste die Tschechoslowakei nach dem Münchner Abkommen abtreten?',
      ['Sudetenland', 'das Sudetenland', 'Sudetengebiet', 'die Sudetengebiete', 'sudetendeutsche Gebiete'],
      'Das Sudetenland wurde Anfang Oktober 1938 von der Wehrmacht besetzt.',
    ),
  ],
  [
    'teilnehmer',
    'In München saßen nur wenige Regierungschefs am Tisch. Über das Schicksal der Tschechoslowakei wurde ohne sie entschieden.',
    multi(
      'Wer unterzeichnete das Münchner Abkommen? Wähle alle aus.',
      ['Neville Chamberlain', 'Édouard Daladier', 'Benito Mussolini'],
      ['Josef Stalin', 'Edvard Beneš'],
      'Außer den drei Genannten unterzeichnete Hitler. Die Tschechoslowakei und die Sowjetunion waren nicht beteiligt.',
    ),
    'muenchen',
  ],
  [
    'kriegsbeginn',
    'Der Überfall begann ohne Kriegserklärung. Die NS-Propaganda stellte den Angriff als Verteidigung dar.',
    write(
      'An welchem Datum begann der deutsche Überfall auf Polen?',
      ['1. September 1939', '1.9.1939', '01.09.1939', '1. September', '1.9.', '01.09.', '1 September 1939'],
      'Am 1. September 1939 begann der Zweite Weltkrieg in Europa. Der Vorwurf polnischer Angriffe war eine Inszenierung.',
    ),
  ],
  [
    'pakt-zweck',
    'Deutschland und die Sowjetunion waren politische Gegner. Trotzdem schlossen sie im August 1939 ein Abkommen.',
    mc(
      'Was gewann Deutschland durch den Pakt vom August 1939?',
      'Rückendeckung im Osten für den Angriff auf Polen',
      [
        'Ein Bündnis mit Frankreich gegen Großbritannien',
        'Die Zusage der USA, Polen nicht zu helfen',
        'Den Beitritt der Sowjetunion zum Völkerbund',
      ],
      'Deutschland musste vorerst keinen Zweifrontenkrieg fürchten. Die Sowjetunion erhielt ihre Einflusszonen und marschierte am 17. September in Ostpolen ein.',
    ),
    'pakt',
  ],
])

export const GESCHICHTE_K9_P4_GENERATORS: Record<string, Topic['generate']> = {
  'ge-k9-lb1-versailles__neu': VERSAILLES,
  'ge-k9-lb1-nach-wk1__neu': NACHKRIEG,
  'ge-k9-lb1-europa-ordnung__neu': EUROPA_ORDNUNG,
  'ge-k9-lb1-oktober-stalin': OKTOBER_STALIN,
  'ge-k9-lb1-novemberrevolution': NOVEMBER,
  'ge-k9-lb4-aussen-phasen': PHASEN,
  'ge-k9-lb4-aussenpolitik__neu': AUSSEN,
  'ge-k9-lb4-ausgleich__neu': AUSGLEICH,
  'ge-k9-lb4-aggression__neu': AGGRESSION,
}
