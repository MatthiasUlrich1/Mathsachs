/**
 * Geschichte Oberstufe, Leistungskurs 11, LB2 „Industriegesellschaft“, Teil 2 (Paket OS P10, Themen A2.7 bis A2.16):
 * Füllung der leeren Themen. Übersetzungen (kind 'translation') sind eigene Übertragungen oder ältere deutsche
 * Fassungen, die Fundstelle steht in `reference`. Belege: docs/lehrplan-mapping/geschichte-belege-os10.md.
 */
import type { Rng } from '../lib/rng'
import { bioFw, classifySlotsTask, matchTermsTask, shuffleChoices, sortChronologyTask } from './biologieHelpers'
import { constitutionTask, type ConstitutionTaskInput } from './constitutionTaskHelpers'
import { sourceAnalysisTask, type SourceAnalysisTaskInput } from './sourceAnalysisTaskHelpers'
import {
  barChartTask,
  causeEffectTask,
  choicePickTask,
  historyMapTask,
  multiSelectTask,
  pieChartTask,
} from './taskHelpers'
import { timelineTask, type TimelineTaskInput } from './timelineTaskHelpers'
import type { Task, Topic } from './types'

type Build = (rng: Rng) => Task
/** [Schlüssel, Fachwissen (verrät die Lösung nicht), Aufgabe, gemeinsame Fakt-ID(s)] */
type Item = [key: string, wissen: string, build: Build, fact?: string | string[]]

/** Fachwissen-Nachweis eines Themas: [Bezeichnung, Adresse]. */
type Ref = [label: string, url: string]

function topic(name: string, [label, url]: Ref, items: Item[]): Topic['generate'] {
  return (rng) => {
    const [key, wissen, build, fact] = items[Math.floor(rng() * items.length)]!
    const dedupeKey = `ge:lk:os10:${name}:${key}`
    const facts = fact ? [fact].flat().map((f) => `ge:lk:os10:fakt:${f}`) : []
    return { ...build(rng), dedupeKey, contentIds: [dedupeKey, ...facts], fachwissen: bioFw(wissen, label, url) }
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

const cause = (question: string, pairs: [string, string][], explanation: string, titles?: [string, string]): Build => (rng) => {
  const right = shuffleChoices(rng, pairs.map((p) => p[1]), pairs[0]![1])
  return causeEffectTask({
    question,
    left: pairs.map((p, i) => ({ id: `u${i}`, label: p[0] })),
    right: right.map((label) => ({ id: `w${pairs.findIndex((p) => p[1] === label)}`, label })),
    correctLinks: Object.fromEntries(pairs.map((_, i) => [`u${i}`, `w${i}`])),
    solution: pairs.map((p) => `${p[0]} → ${p[1]}`).join('; '),
    explanation,
    ...(titles && {
      leftTitle: titles[0],
      rightTitle: titles[1],
      instruction: `Ordne jedem ${titles[0]} die passende ${titles[1]} zu.`,
    }),
  })
}

const timeline = (input: TimelineTaskInput): Build => () => timelineTask(input)
const map = (input: Parameters<typeof historyMapTask>[0]): Build => () => historyMapTask(input)
const pie = (input: Parameters<typeof pieChartTask>[0]): Build => () => pieChartTask(input)
const bars = (input: Parameters<typeof barChartTask>[0]): Build => () => barChartTask(input)
const source = (input: SourceAnalysisTaskInput): Build => () => sourceAnalysisTask(input)
const scheme = (input: ConstitutionTaskInput): Build => () => constitutionTask(input)

const original = (author: string, title: string, year: number, reference: string) => ({
  author,
  title,
  year,
  reference,
  kind: 'original' as const,
})

/** Übersetzung; `reference` nennt Fassung und Stelle. */
const translated = (author: string, title: string, year: number, reference: string) => ({
  author,
  title,
  year,
  reference,
  kind: 'translation' as const,
})


// ---------------------------------------------------------------------------
// A2.7  Kirchen und Unternehmer
// ---------------------------------------------------------------------------
/** Selbst geschriebene Texte sind immer als erfunden gekennzeichnet. */
const example = (title: string) => ({
  author: 'TaskTrophy',
  title: `${title} (erfunden)`,
  year: 2026,
  reference: 'erfundener Beispieltext',
  kind: 'example' as const,
})

const RERUM = (nr: string) => translated('Leo XIII.', 'Enzyklika Rerum novarum', 1891, `deutsche Fassung nach iupax.at (Dokumentationsarchiv zur Katholischen Soziallehre), ${nr}`)
const KRUPP = original('Alfred Krupp', 'Ein Wort an meine Angehörigen', 1877, 'German History in Documents and Images, ghdi:document-492')
const ZEISS = (par: string) => original('Ernst Abbe', 'Statut der Carl-Zeiss-Stiftung', 1896, `Gesammelte Abhandlungen III, ${par}`)

const KIRCHEN = topic('kirchen', ['German History in Documents and Images: Alfred Krupp 1877', 'https://germanhistorydocs.org/de/reichsgruendung-bismarcks-deutschland-1866-1890/ghdi:document-492'], [
  [
    'krupp-zeiss',
    'Krupp und Abbe führten große Werke und richteten beide soziale Leistungen für ihre Belegschaft ein. Über die Rechte der Beschäftigten außerhalb der Werkstore dachten sie verschieden.',
    source({
      mode: 'text',
      question: 'Vergleiche Alfred Krupp (1877) und das Statut der Zeiss-Stiftung (1896): Welche Sätze begrenzen die Freiheit der Beschäftigten, welche sichern sie ab?',
      source: KRUPP,
      categories: ['begrenzt', 'sichert ab'],
      segments: [
        { text: '[…] für die große Landespolitik erspart Euch die Aufregung.', category: 'begrenzt' },
        { text: '[…] wer unsern Ordnungen widerstrebt, der beeile sich auf anderen Boden zu kommen, denn seines Bleibens ist hier nicht.', category: 'begrenzt' },
        { text: 'Ich schließe mit den besten Wünschen für alle.' },
      ],
      second: {
        source: ZEISS('§ 58 und § 61'),
        segments: [
          { text: 'In der freien Ausübung der allgemeinen persönlichen und staatsbürgerlichen Rechte außerhalb des Dienstes darf, abgesehen von der Beaufsichtigung von Lehrlingen und unter 18 Jahre alten Personen, niemand unmittelbar oder mittelbar behindert werden.', category: 'sichert ab' },
          { text: 'Zur Leistung von Überstunden oder Feiertagsarbeit im Betrieb darf, außer für den Fall einer stattgehabten Betriebsstörung, niemand verpflichtet oder angehalten werden.', category: 'sichert ab' },
        ],
      },
      solution: 'Krupp begrenzt politische Betätigung und Widerspruch; das Zeiss-Statut schützt Rechte außerhalb des Dienstes und vor erzwungener Mehrarbeit',
      explanation: 'Beide sind Unternehmerordnungen. Krupp knüpft den Verbleib im Werk an Gehorsam gegenüber seinen Ordnungen; das Statut trennt Arbeitsverhältnis und bürgerliche Freiheit und bindet damit auch die Geschäftsleitung.',
    }),
    'paternalismus',
  ],
  [
    'krupp-gegenleistung',
    'Alfred Krupp verteilte seine Ansprache 1877 gedruckt an die Belegschaft, als die Sozialdemokratie bei Reichstagswahlen wuchs. Er sprach darin auch über Wohnungen, Schulen und Versorgung.',
    source({
      mode: 'evidence',
      question: 'Alfred Krupp, Ansprache an die Belegschaft 1877: Welche Stellen machen die sozialen Einrichtungen zum Teil eines Tauschs gegen Fügsamkeit?',
      source: KRUPP,
      statement: 'Krupp erwartet für seine Leistungen Gehorsam gegenüber seinen Vorschriften.',
      segments: [
        { text: 'Ich habe den Mut gehabt, für die Verbesserung der Lage der Arbeiter Wohnungen zu bauen, worin bereits 20 000 Seelen untergebracht sind, […].' },
        { text: 'Damit dies geschehen kann, muß jeder seine Schuldigkeit tun in Friede und Eintracht und in Übereinstimmung mit unsern Vorschriften.', evidence: true },
        { text: 'Genießet, was Euch beschieden ist.', evidence: true },
        { text: 'Vor fünfzig Jahren lebte kein Arbeiter so gut in Nahrung, Wohnung und Kleidung als heute.' },
        { text: 'Ich schließe mit den besten Wünschen für alle.' },
      ],
      solution: 'Pflicht zur Übereinstimmung mit den Vorschriften, Begnügen mit dem Beschiedenen',
      explanation: 'Der Hinweis auf die gebauten Wohnungen nennt nur die Leistung. Erst die Forderung nach Pflichterfüllung „in Übereinstimmung mit unsern Vorschriften“ und zum Begnügen macht daraus eine Gegenleistung.',
    }),
  ],
  [
    'ketteler-analyse',
    'Wilhelm Emmanuel von Ketteler, Bischof von Mainz, veröffentlichte 1864 das Buch „Die Arbeiterfrage und das Christenthum“. Er griff darin auch Gedanken auf, die damals sozialistische Kritiker vertraten.',
    source({
      mode: 'text',
      question: 'Bischof Ketteler über die Lage der Arbeiter (1864): Welche Sätze erklären einen Zusammenhang, welche bewerten ihn?',
      source: original('Wilhelm Emmanuel von Ketteler', 'Die Arbeiterfrage und das Christenthum', 1864, 'Auszüge nach German History in Documents and Images'),
      categories: ['Erklärung', 'Wertung'],
      segments: [
        { text: 'Ich kenne nichts Beklagenswertheres als diese Thatsache.', category: 'Wertung' },
        { text: 'Das ist der Sklavenmarkt unsers liberalen Europa’s, […].', category: 'Wertung' },
        { text: 'Der Arbeiterlohn wird durch Angebot und Nachfrage bestimmt.', category: 'Erklärung' },
        { text: '[…] die höchste Stufe der allgemeinen Concurrenz muß aber mit derselben Nothwendigkeit den Arbeiterlohn auf die unterste Stufe herabdrücken.', category: 'Erklärung' },
        { text: 'Es ist unmöglich, diese Thatsache zu läugnen.' },
      ],
      solution: 'Erklärung: Lohn durch Angebot und Nachfrage, Druck durch Konkurrenz; Wertung: beklagenswert, Sklavenmarkt',
      explanation: 'Ketteler verbindet eine ökonomische Ursachenanalyse mit einem sittlichen Urteil. Die Behauptung, etwas sei nicht zu leugnen, fügt weder eine Ursache noch einen Maßstab hinzu.',
    }),
    'ketteler',
  ],
  [
    'rerum-eigentum',
    'Leo XIII. nahm 1891 mit der Enzyklika „Rerum novarum“ grundsätzlich zur Arbeiterfrage Stellung. Er wandte sich sowohl gegen die Ausbeutung der Besitzlosen als auch gegen sozialistische Lösungen.',
    source({
      mode: 'evidence',
      question: 'Rerum novarum (1891): Welche Stellen begründen, warum die Vergesellschaftung des Besitzes gerade den Arbeitern schade?',
      source: RERUM('Nr. 2 und 4'),
      statement: 'Gemeineigentum würde die Lage der Arbeiter verschlechtern.',
      segments: [
        { text: 'Produktion und Handel sind fast zum Monopol von wenigen geworden, und so konnten wenige übermäßig Reiche einer Masse von Besitzlosen ein nahezu sklavisches Joch auflegen.' },
        { text: 'Wenn also die Sozialisten dahin streben, den Sonderbesitz in Gemeingut umzuwandeln, so ist klar, wie sie dadurch die Lage der arbeitenden Klassen nur ungünstiger machen.' },
        { text: 'Sie entziehen denselben ja mit dem Eigentumsrechte die Vollmacht, ihren erworbenen Lohn nach Gutdünken anzulegen, […].', evidence: true },
        { text: '[…] sie rauben ihnen eben dadurch Aussicht und Fähigkeit, ihr kleines Vermögen zu vergrößern und sich durch Fleiß zu einer besseren Stellung emporzubringen.', evidence: true },
      ],
      solution: 'Die Begründungen: Verlust der freien Verfügung über den Lohn und der Aufstiegschance',
      explanation: 'Die Kritik an der Macht weniger Reicher und die These vom Nachteil für die Arbeiter begründen noch nichts. Begründet wird mit Verfügung über den Lohn und Aufstieg durch Eigentum.',
    }),
  ],
  [
    'rerum-lohn',
    'Die Enzyklika „Rerum novarum“ von 1891 erkennt den frei geschlossenen Arbeitsvertrag an. Sie fragt zugleich, ob Zustimmung allein ein Ergebnis gerecht macht.',
    source({
      mode: 'text',
      question: 'Rerum novarum zum Lohn (1891): Welche Sätze erkennen die Vertragsfreiheit an, welche setzen ihr eine Grenze?',
      source: RERUM('Nr. 34'),
      categories: ['erkennt an', 'begrenzt'],
      segments: [
        { text: 'Die Erhaltung des Lebens ist heilige Pflicht eines jeden.' },
        { text: 'Hat demnach jeder ein natürliches Recht, den Lebensunterhalt zu finden, so ist hinwieder der Dürftige hierzu allein auf die Händearbeit notwendig angewiesen.' },
        { text: 'Wenn also auch immerhin die Vereinbarung zwischen Arbeiter und Arbeitgeber, insbesondere hinsichtlich des Lohnes, beiderseitig frei geschieht, […]', category: 'erkennt an' },
        { text: '[…] so bleibt dennoch eine Forderung der natürlichen Gerechtigkeit bestehen, die nämlich, daß der Lohn nicht etwa so niedrig sei, daß er einem genügsamen, rechtschaffenen Arbeiter den Lebensunterhalt nicht abwirft.', category: 'begrenzt' },
        { text: 'Diese schwerwiegende Forderung ist unabhängig von dem freien Willen der Vereinbarenden.', category: 'begrenzt' },
      ],
      solution: 'Anerkannt wird die beiderseits freie Vereinbarung; begrenzt wird sie durch den notwendigen Lebensunterhalt, unabhängig vom Willen der Partner',
      explanation: 'Der Papst stellt ein Gerechtigkeitsmaß über den Vertrag. Damit widerspricht er der Ansicht, jeder frei vereinbarte Lohn sei schon gerecht.',
    }),
    'rerum',
  ],
  [
    'diagnosen',
    'Die Antworten auf die Soziale Frage hingen davon ab, worin man ihre Ursache sah. Kirchenvertreter und Unternehmer setzten dabei verschiedene Schwerpunkte.',
    match(
      'Soziale Frage: Welche Ursache stellte die jeweilige Person in den Vordergrund?',
      [
        ['Johann Hinrich Wichern (1848)', 'Sittliche und religiöse Not, der die Kirche tätig begegnen muss'],
        ['Wilhelm E. von Ketteler (1864)', 'Arbeit ist zur Ware geworden, deren Preis der Markt drückt'],
        ['Alfred Krupp (1877)', 'Agitatoren säen Unfrieden zwischen Werkleitung und Belegschaft'],
        ['Karl Marx und Friedrich Engels (1848)', 'Der Gegensatz zwischen Eigentümern der Produktionsmittel und Lohnarbeitern'],
      ],
      'Das Fehlen jeder staatlichen Pflichtversicherung gegen Krankheit',
      'Wichern sucht den Hebel in Glauben und Erziehung, Ketteler in Markt und Wettbewerb, Krupp in der Gefährdung des Betriebsfriedens, Marx und Engels im Eigentumsverhältnis.',
    ),
    'ketteler',
  ],
  [
    'fuersorge-kontrolle',
    'Werkswohnungen, Konsumanstalten und Pensionskassen banden Belegschaften an einen Betrieb. In der Forschung heißt eine solche Verbindung von Fürsorge und Herrschaft betrieblicher Paternalismus.',
    classify(
      'Betriebliche Sozialpolitik im Kaiserreich: Steht in diesen erfundenen Fällen die Unterstützung oder die Bindung und Kontrolle im Vordergrund?',
      ['Unterstützung', 'Kontrolle'],
      [
        ['Eine Kasse zahlt bei längerer Krankheit einen Teil des Lohns', 0],
        ['Ein Werk richtet eine Schule für die Kinder der Belegschaft ein', 0],
        ['Ein Laden des Werks verkauft Brot unter dem Marktpreis', 0],
        ['Wer kündigt, muss binnen kurzer Frist die Werkswohnung räumen', 1],
        ['Aufseher prüfen, welche Zeitungen in den Häusern gelesen werden', 1],
        ['Die Teilnahme an einer Parteiversammlung führt zur Entlassung', 1],
      ],
      'Dieselbe Einrichtung kann beides bewirken: Die Wohnung hilft, ihr Verlust bei Kündigung macht aber abhängig. Deshalb entscheidet die Ausgestaltung über das Urteil.',
    ),
  ],
  [
    'traeger-merkmal',
    'Neben dem Staat versuchten Vereine, Kirchen und Betriebe, Not zu lindern. Ihre Hilfen unterschieden sich darin, wer sie trug und wen sie erreichten.',
    classify(
      'Antworten auf die Soziale Frage im 19. Jahrhundert: Wem lässt sich der Ansatz vor allem zuordnen?',
      ['Innere Mission', 'Katholische Kirche', 'Unternehmer'],
      [
        ['Rettungshaus mit familienähnlichen Gruppen für verwahrloste Kinder', 0],
        ['Ein Central-Ausschuss bündelt verstreute Vereine und Anstalten', 0],
        ['Verein für wandernde Handwerksgesellen unter Leitung eines Präses', 1],
        ['Lehre vom gerechten Lohn und Ja zu Arbeitervereinen', 1],
        ['Werkseigene Siedlungen und eine Konsumanstalt in Essen', 2],
        ['Statut, das Pensionsansprüche in Jenaer Werken festschreibt', 2],
      ],
      'Der Central-Ausschuss für die Innere Mission entstand 1848/49 aus Wicherns Anstoß, der Gesellenverein ist mit Adolph Kolping verbunden. Krupp in Essen und die Zeiss-Stiftung in Jena sind Beispiele aus Unternehmen.',
    ),
  ],
  [
    'rerum-vereine',
    'Die Enzyklika „Rerum novarum“ verwirft den Klassenkampf, befürwortet aber Zusammenschlüsse. Damit erhielt die christliche Arbeitervereinsbewegung eine päpstliche Grundlage.',
    cause(
      'Verbinde jeden Grundsatz aus „Rerum novarum“ (1891) mit der Folgerung, die sich daraus ergibt.',
      [
        ['Kapital und Arbeit sind aufeinander angewiesen', 'Dauerkampf zwischen den Klassen ist abzulehnen'],
        ['Der Mensch hat einen natürlichen Zug zur Gemeinschaft', 'Arbeiter dürfen Vereine zur Selbsthilfe bilden'],
        ['Der Lohn muss den Lebensunterhalt ermöglichen', 'Ein Vertrag kann trotz Zustimmung ungerecht sein'],
        ['Der Sonntag gehört der religiösen Ruhe', 'Arbeit darf nicht alle Tage beanspruchen'],
      ],
      'Der Papst leitet aus Grundsätzen praktische Forderungen ab. Er will weder reine Marktfreiheit noch Vergesellschaftung.',
      ['Grundsatz', 'Folgerung'],
    ),
    'rerum',
  ],
  [
    'zeitstrahl',
    'Kirchliche und betriebliche Antworten auf die Soziale Frage entstanden über mehrere Jahrzehnte. Die ersten Einrichtungen sind älter als die Revolution von 1848.',
    timeline({
      mode: 'place',
      axis: { min: 1820, max: 1910, tickStep: 20 },
      events: [
        { label: 'Wicherns Rauhes Haus in Hamburg', year: 1833, tolerance: 4 },
        { label: 'Gesellenverein in Köln', year: 1849, tolerance: 4 },
        { label: 'Kettelers Buch zur Arbeiterfrage', year: 1864, tolerance: 4 },
        { label: 'Enzyklika Rerum novarum', year: 1891, tolerance: 2 },
        { label: 'Statut der Zeiss-Stiftung', year: 1896, tolerance: 2 },
      ],
      question: 'Ordne Stationen kirchlicher und unternehmerischer Antworten auf die Soziale Frage auf dem Zeitstrahl ein.',
      solution: '1833 Rauhes Haus, 1849 Gesellenverein Köln, 1864 Ketteler, 1891 Rerum novarum, 1896 Zeiss-Statut',
      explanation: 'Private und kirchliche Hilfe setzte lange vor der staatlichen Sozialversicherung der 1880er Jahre ein. Die grundsätzliche päpstliche Stellungnahme kam dagegen erst danach.',
    }),
  ],
  [
    'zeiss-anspruch',
    'Ernst Abbe übertrug seine Anteile an den Jenaer Werken einer Stiftung. Deren Statut von 1896 regelte auch das Verhältnis zur Belegschaft.',
    source({
      mode: 'evidence',
      question: 'Statut der Zeiss-Stiftung (1896): Welche Stellen zeigen, dass Leistungen nicht bloß freiwillige Wohltaten sein sollten?',
      source: ZEISS('§§ 72, 76 und 77'),
      statement: 'Die Beschäftigten erhalten einklagbare oder festgeschriebene Ansprüche.',
      segments: [
        { text: 'Beamte, Geschäftsgehilfen und Arbeiter, welche vor Vollendung ihres 40. Lebensjahres in den Dienst eines Stiftungsbetriebes eingetreten sind, haben nach fünfjähriger Dienstzeit klagbaren Anspruch auf Pension gegen ihre Firma, […].', evidence: true },
        { text: 'Für die Regelung dieser Ansprüche bleibt hinsichtlich aller nicht in besonderen Verträgen stehenden Betriebsangehörigen das „Gemeinsame Pensions-Statut“ der Firmen Carl Zeiss und Schott & Gen. […] in seinen Hauptbestimmungen: […].' },
        { text: 'Die beiderseitige Kündigungsfrist darf in den Stiftungsbetrieben für Arbeiter nicht auf weniger als zwei Wochen, für Geschäftsgehilfen nicht auf weniger als sechs Wochen festgesetzt werden.' },
        { text: 'Die in kündbaren Verträgen stehenden Beamten, Geschäftsgehilfen und Arbeiter der Stiftungsbetriebe haben nach im ganzen dreijähriger seit Vollendung des 18. Lebensjahres im Dienst der Stiftung verbrachter Dienstzeit klagbaren Anspruch gegen ihre Firma auf Gewährung einer Entschädigung für Verlust ihrer Stellung, […].', evidence: true },
      ],
      solution: 'Klagbarer Pensionsanspruch und klagbarer Anspruch auf Entschädigung beim Stellenverlust',
      explanation: 'Das Wort „klagbar“ heißt: Der Anspruch kann vor Gericht durchgesetzt werden. Das unterscheidet ihn von einer Gunst, die der Unternehmer wieder entziehen könnte.',
    }),
    'zeiss',
  ],
  [
    'urteil-paternalismus',
    'Ein Urteil über betriebliche Sozialpolitik hängt vom Maßstab ab. Man kann nach der materiellen Lage fragen oder nach der Selbstbestimmung.',
    mc(
      'Befunde: Ein Werk bietet billige Wohnungen und eine Pensionskasse, entlässt aber Mitglieder einer Arbeiterpartei. Welches Urteil wird beiden Befunden gerecht?',
      'Die Leistungen verbesserten zwar die Lage, dienten aber zugleich der politischen Disziplinierung.',
      [
        'Der Betrieb übte zwar Druck aus, Wohnungen und Kasse waren davon aber als reine Wohltat unabhängig.',
        'Die Leistungen halfen zwar im Alltag, waren aber im Kern nur ein Ersatz für fehlenden Lohn.',
        'Das Werk sorgte zwar gut für seine Leute, überschritt damit aber nicht die Grenze zur Politik.',
      ],
      'Ein abgewogenes Urteil nimmt beide Befunde auf. Wer nur einen Befund beachtet oder über die Befunde hinaus schließt, urteilt zu weit.',
    ),
  ],
  [
    'karte-orte',
    'Industrie und soziale Reformen hatten in Deutschland unterschiedliche Zentren. Schwerindustrie, Feinmechanik und Hafenstadt stellten jeweils eigene Aufgaben.',
    map({
      mode: 'select',
      map: 'mitteleuropa',
      names: true,
      places: [
        { id: 'essen', name: 'Essen', lon: 7.01, lat: 51.46 },
        { id: 'jena', name: 'Jena', lon: 11.59, lat: 50.93 },
        'muenchen',
        'berlin',
        'nuernberg',
      ],
      targets: ['essen', 'jena'],
      question: 'Zwei Werke mit bekannter betrieblicher Sozialpolitik um 1900: die Gussstahlfabrik Krupp und die Werke der Zeiss-Stiftung. Tippe beide Standorte an.',
      solution: 'Essen und Jena',
      explanation: 'Krupp prägte Essen im Ruhrgebiet, die Zeiss-Werke und das Glaswerk Schott standen in Jena.',
    }),
  ],
  [
    'urteil-kirche',
    'Kirchliche Antworten setzten auf Gesinnung, Erziehung und Vereine. Ketteler und Leo XIII. erörterten darüber hinaus auch Forderungen an Staat und Wirtschaftsordnung.',
    multi(
      'Welche Befunde sprechen gegen das Urteil, die Kirchen hätten auf die Soziale Frage nur mit Almosen reagiert? Wähle alle zutreffenden.',
      [
        'Leo XIII. fordert einen Lohn, der den Lebensunterhalt sichert',
        'Gesellenvereine boten Bildung und Gemeinschaft zur Selbsthilfe',
        'Wichern wollte verstreute Hilfswerke dauerhaft organisieren',
      ],
      [
        'Leo XIII. erwartet die Lösung vor allem von privater Wohltätigkeit',
        'Ketteler hält den Lohn, den der Markt bildet, für gerecht',
      ],
      'Lohnforderung, Selbsthilfevereine und Organisation gehen über Almosen hinaus. „Rerum novarum“ weist dem Staat ausdrücklich Aufgaben zu, und Ketteler kritisiert den Lohnwettbewerb.',
    ),
  ],
  [
    'staat-rolle',
    'Die christlichen Antworten stellten die Familie und die freien Vereine vor den Staat, verwiesen diesen aber nicht aus der Arbeiterfrage. In der späteren Soziallehre wurde daraus der Gedanke der Subsidiarität entwickelt.',
    mc(
      'Maßstab Subsidiarität: Die größere Einheit hilft erst, wo die kleinere überfordert ist. Welche Lösung entspricht diesem Maßstab am ehesten?',
      'Familien und Vereine sorgen vor; der Staat schützt, wo ihre Kräfte nicht reichen.',
      [
        'Der Staat organisiert die Vorsorge selbst, Vereine ergänzen nur, was er offenlässt.',
        'Der Staat bleibt fern, auch wenn Familien und Vereine an der Not scheitern.',
        'Betriebe übernehmen die Vorsorge, der Staat überwacht lediglich ihre Kassen.',
      ],
      'Subsidiarität ordnet Zuständigkeiten von unten nach oben und schließt Hilfe der größeren Einheit nicht aus. Ausformuliert wurde das Prinzip 1931 in der Enzyklika „Quadragesimo anno“.',
    ),
  ],
])

// ---------------------------------------------------------------------------
// A2.8  Soziale Frage: der Staat
// ---------------------------------------------------------------------------
const BISMARCK84 = original('Otto von Bismarck', 'Reichstagsrede zur Unfallversicherung, 15. März 1884', 1884, 'Stenographische Berichte, nach German History in Documents and Images, ghdi:document-1809')
const WRV = (art: string) => original('Nationalversammlung', 'Verfassung des Deutschen Reichs (Weimar)', 1919, art)

const STAAT = topic('staat', ['LeMO (DHM): Sozialgesetzgebung im Kaiserreich', 'https://www.dhm.de/lemo/kapitel/kaiserreich/innenpolitik/sozialgesetzgebung.html'], [
  [
    'bismarck-motive',
    'Im März 1884 verteidigte Bismarck im Reichstag die dritte Vorlage zur Unfallversicherung. Er antwortete auf Kritik von Sozialdemokraten und Liberalen.',
    source({
      mode: 'text',
      question: 'Bismarck im Reichstag 1884: Welche Sätze begründen die Versicherung mit einer Pflicht des Staates, welche mit dem Kampf gegen die Sozialdemokratie?',
      source: BISMARCK84,
      categories: ['Staatspflicht', 'Sozialdemokratie'],
      segments: [
        { text: 'Das ist meines Erachtens das Komplement für das Sozialistengesetz; […]', category: 'Sozialdemokratie' },
        { text: 'Ich meine das vollständig ernsthaft.' },
        { text: 'Ich behaupte, er hat diese Pflicht, und zwar nicht bloß der christliche Staat, […] sondern jeder Staat an und für sich.', category: 'Staatspflicht' },
        { text: 'Das ist die Staatsaufgabe, der wird sich der Staat nicht auf die Dauer entziehen können.', category: 'Staatspflicht' },
        { text: '[…] daß der Staat nicht Staatssozialismus genug treibt; er läßt ein Vakuum an einer Stelle, auf der er thätig sein sollte, und dieses wird von Anderen, von Agitatoren, die dem Staat ins Handwerk pfuschen, ausgefüllt.', category: 'Sozialdemokratie' },
      ],
      solution: 'Staatspflicht: Pflicht jedes Staates, dauerhafte Staatsaufgabe; Sozialdemokratie: Ergänzung zum Sozialistengesetz, Lücke für Agitatoren',
      explanation: 'Bismarck nennt beides nebeneinander. Die Fürsorge wird als Pflicht begründet und zugleich als Mittel dargestellt, der Sozialdemokratie den Boden zu entziehen.',
    }),
    'motive',
  ],
  [
    'bismarck-liberal',
    'Viele Liberale hielten staatliche Pflichtversicherungen für einen Eingriff in Vertragsfreiheit und private Versicherungswirtschaft. Bismarck griff ihren Vorwurf in seiner Rede von 1884 auf.',
    source({
      mode: 'evidence',
      question: 'Bismarck 1884 zum Vorwurf, seine Versicherung sei Sozialismus: Welche Stellen weisen den Vorwurf nicht zurück, sondern machen ihn sich teilweise zu eigen?',
      source: BISMARCK84,
      statement: 'Ein Maß an Staatssozialismus ist für Bismarck berechtigt.',
      segments: [
        { text: 'Wenn man mir dagegen sagt, das ist Sozialismus, so scheue ich das gar nicht.', evidence: true },
        { text: 'Jedes Armenpflegegesetz ist Sozialismus.', evidence: true },
        { text: 'Meine Herren, die Freiheit ist ein vager Begriff; die Freiheit, zu verhungern, kann niemand gebrauchen.' },
        { text: 'Die Vorlage will eine Freiheit in der Organisation, aber die Leistung will sie obligatorisch machen.' },
      ],
      solution: '„so scheue ich das gar nicht“ und „Jedes Armenpflegegesetz ist Sozialismus“',
      explanation: 'Die Sätze über Freiheit und Verpflichtung verteidigen den Zwang zur Leistung. Zum Wort Sozialismus selbst äußert sich Bismarck nur dort, wo er ihn nicht scheut und in der Armenpflege wiederfindet.',
    }),
  ],
  [
    'vergleich-1884-1919',
    'Zwischen Bismarcks Versicherungsgesetzen und der Weimarer Verfassung liegen mehr als drei Jahrzehnte und eine Revolution. Die Verfassung von 1919 erhob soziale Ziele in den Rang von Grundsätzen.',
    classify(
      'Kaiserreich und Weimarer Republik: Ist die Regelung Ausdruck staatlicher Fürsorge von oben oder gesicherter Mitwirkung und Rechte der Beschäftigten?',
      ['Fürsorge von oben', 'Mitwirkung und Rechte'],
      [
        ['Der Kaiser kündigt dem Reichstag Versicherungen für die Arbeiter an', 0],
        ['Unfallschutz wird gewährt, während Arbeiterparteien verboten sind', 0],
        ['Versicherte bestimmen im Versicherungswesen maßgebend mit', 1],
        ['Arbeitervertretungen regeln Löhne gleichberechtigt mit den Unternehmern', 1],
        ['Jeder darf sich zur Wahrung seiner Arbeitsbedingungen zusammenschließen', 1],
      ],
      'Die Versicherungen der 1880er Jahre schützten, ohne politische Gleichberechtigung zu geben. Die Verfassung verband Schutz mit Mitsprache; vieles davon blieb Programm.',
    ),
    'wrv',
  ],
  [
    'art163',
    'Die Weimarer Verfassung enthielt im fünften Abschnitt Grundsätze für das Wirtschaftsleben. Nicht jeder davon ließ sich unmittelbar einklagen.',
    source({
      mode: 'evidence',
      question: 'Artikel 163 der Weimarer Verfassung (1919): Welche Stellen zeigen, dass der Staat eine Absicherung bei fehlender Arbeit zusagt?',
      source: WRV('Art. 163'),
      statement: 'Wer keine Arbeit findet, soll nicht ohne Unterhalt bleiben.',
      segments: [
        { text: 'Jeder Deutsche hat unbeschadet seiner persönlichen Freiheit die sittliche Pflicht, seine geistigen und körperlichen Kräfte so zu betätigen, wie es das Wohl der Gesamtheit erfordert.' },
        { text: 'Jedem Deutschen soll die Möglichkeit gegeben werden, durch wirtschaftliche Arbeit seinen Unterhalt zu erwerben.' },
        { text: 'Soweit ihm angemessene Arbeitsgelegenheit nicht nachgewiesen werden kann, wird für seinen notwendigen Unterhalt gesorgt.', evidence: true },
        { text: 'Das Nähere wird durch besondere Reichsgesetze bestimmt.' },
      ],
      solution: 'Ohne angemessene Arbeit wird für den notwendigen Unterhalt gesorgt',
      explanation: '„Soll … gegeben werden“ formuliert ein Ziel, „wird … gesorgt“ die Folge, wenn es verfehlt wird. Ausgestaltet wurde sie 1927 mit der Arbeitslosenversicherung.',
    }),
  ],
  [
    'alv-neu',
    'Vor 1927 unterstützten vor allem Gemeinden Erwerbslose nach Bedürftigkeit. Das Gesetz von 1927 schuf dafür eine eigene Versicherung mit der Reichsanstalt als Träger.',
    mc(
      'Was unterschied die Arbeitslosenversicherung von 1927 grundlegend von der früheren Erwerbslosenfürsorge?',
      'Beitragszahlende erwarben unter Bedingungen einen Rechtsanspruch auf Unterstützung.',
      [
        'Die Unternehmer zahlten nun die Unterstützung aus eigenen Beiträgen.',
        'Die Unterstützung hing nun vom freien Ermessen der Gemeinde ab.',
        'Das Reich übernahm nun die gesamten Kosten aus Steuermitteln.',
      ],
      'Arbeitgeber und Arbeitnehmer zahlten je zur Hälfte Beiträge. Wer arbeitswillig und unfreiwillig arbeitslos war, hatte einen Anspruch und war nicht mehr auf Ermessen angewiesen.',
    ),
    'alv',
  ],
  [
    'alv-krise',
    'Die Reichsanstalt war für eine begrenzte Zahl von Erwerbslosen ausgelegt. Die Weltwirtschaftskrise traf sie nur wenige Jahre nach ihrer Gründung.',
    cause(
      'Arbeitslosenversicherung 1927 bis 1932: Verbinde jede Ursache mit ihrer Folge.',
      [
        ['Die Zahl der Erwerbslosen steigt weit über das Erwartete', 'Die Versicherung gerät in hohe Schulden'],
        ['SPD und DVP streiten über Beiträge und Leistungen', 'Die Große Koalition zerbricht im März 1930'],
        ['Die Anspruchsdauer läuft für viele Erwerbslose aus', 'Immer mehr sind auf die Wohlfahrt angewiesen'],
        ['Die Versicherten erhalten 1927 einen Rechtsanspruch', 'Unterstützung hängt nicht mehr allein von Bedürftigkeit ab'],
      ],
      'Die Versicherung war in einer Hochkonjunktur entworfen worden. In der Krise wurde ihre Finanzierung zum politischen Sprengsatz.',
    ),
    'alv',
  ],
  [
    'finanzierung-schema',
    'Die drei Versicherungen der 1880er Jahre wurden verschieden finanziert und verwaltet. Ein Schema macht sichtbar, wer in welche Einrichtung einzahlte.',
    scheme({
      mode: 'arrows',
      scheme: {
        title: 'Wer zahlt ein?',
        year: '1883–1889',
        boxes: [
          { id: 'arbeiter', label: 'Versicherte|Arbeiter', row: 0, col: 0 },
          { id: 'chefs', label: 'Arbeit-|geber', row: 0, col: 2 },
          { id: 'kasse', label: 'Kranken-|kasse', row: 2, col: 0 },
          { id: 'bg', label: 'Berufs-|genossen-|schaft', row: 2, col: 2 },
          { id: 'anstalt', label: 'Renten-|anstalt', row: 2, col: 1 },
        ],
        relations: [
          { from: 'arbeiter', to: 'kasse', kind: 'leistet', missing: true },
          { from: 'chefs', to: 'kasse', kind: 'leistet', missing: true },
          { from: 'chefs', to: 'bg', kind: 'leistet', missing: true },
          { from: 'arbeiter', to: 'anstalt', kind: 'leistet', missing: true },
          { from: 'chefs', to: 'anstalt', kind: 'leistet', missing: true },
        ],
      },
      kinds: ['leistet'],
      question: 'Kaiserreich: Ziehe die Beitragspfeile. Wer zahlte in die Krankenkasse, in die Berufsgenossenschaft der Unfallversicherung und in die Invaliden- und Altersversicherung?',
      solution: 'Krankenkasse: Arbeiter und Arbeitgeber; Berufsgenossenschaft: nur Arbeitgeber; Rentenanstalt: Arbeiter und Arbeitgeber',
      explanation: 'Bei der Krankenversicherung trugen die Arbeiter zwei Drittel, die Arbeitgeber ein Drittel. Die Unfallversicherung zahlten allein die Unternehmer. Die Renten speisten beide je zur Hälfte, dazu kam ein Zuschuss des Reichs.',
    }),
    'finanzierung',
  ],
  [
    'finanzierung-unfall',
    'Seit 1871 konnten Arbeiter nach vielen Betriebsunfällen nur dann Ersatz vom Unternehmer verlangen, wenn sie dessen Verschulden oder das seiner Beauftragten nachwiesen. 1884 wurde die Unfallversicherung eingeführt.',
    mc(
      'In die Unfallversicherung von 1884 zahlten allein die Unternehmer ein, anders als in die Krankenversicherung. Welche Begründung passt dazu?',
      'Die Versicherung trat an die Stelle der Haftung des Unternehmers für Schäden aus seinem Betrieb.',
      [
        'Die Unternehmer sollten dafür die Krankenkassen der Arbeiter allein verwalten dürfen.',
        'Die Arbeiter galten als selbst schuld, weshalb ihnen eigene Beiträge verwehrt blieben.',
        'Die Sozialdemokraten hatten diese Lastenverteilung gegen Bismarck im Reichstag erzwungen.',
      ],
      'Wer den Betrieb führt, trug die Kosten seiner Gefahren; dafür wurde er von der einzelnen Haftungsklage weitgehend entlastet. Die Krankenversicherung trugen Arbeiter und Arbeitgeber gemeinsam.',
    ),
    'finanzierung',
  ],
  [
    'zeitstrahl',
    'Der Ausbau des Sozialstaats erstreckte sich über Kaiserreich und Republik. Auf Versicherungen folgten Schutzvorschriften, eine Zusammenfassung der Gesetze und ein neuer Zweig.',
    timeline({
      mode: 'place',
      axis: { min: 1870, max: 1940, tickStep: 10 },
      events: [
        { label: 'Krankenversicherung der Arbeiter', year: 1883, tolerance: 3 },
        { label: 'Sonntagsruhe wird vorgeschrieben', year: 1891, tolerance: 2 },
        { label: 'Reichsversicherungsordnung', year: 1911, tolerance: 3 },
        { label: 'Gesetz zur Arbeitslosenversicherung', year: 1927, tolerance: 3 },
      ],
      question: 'Staatliche Sozialpolitik in Deutschland: Ordne die vier Gesetze und Regelungen auf dem Zeitstrahl ein.',
      solution: '1883 Krankenversicherung, 1891 Sonntagsruhe, 1911 Reichsversicherungsordnung, 1927 Arbeitslosenversicherung',
      explanation: 'Der Arbeiterschutz kam erst nach Bismarcks Entlassung voran. Die Reichsversicherungsordnung fasste die Zweige zusammen, die Arbeitslosenversicherung kam als letzter hinzu.',
    }),
  ],
  [
    'versicherung-schutz',
    'Sozialpolitik kann nach einem Schaden zahlen oder Schäden verhindern. Die Regierung Bismarck setzte auf das eine und bremste beim anderen.',
    classify(
      'Kaiserreich: Ist die Maßnahme eine Versicherungsleistung nach einem Schadensfall oder eine Schutzvorschrift im Betrieb?',
      ['Versicherung', 'Arbeiterschutz'],
      [
        ['Krankengeld bei Arbeitsunfähigkeit', 0],
        ['Rente nach einem Betriebsunfall', 0],
        ['Rente bei Invalidität', 0],
        ['Beschränkung der Kinderarbeit in Fabriken', 1],
        ['Ruhe an Sonn- und Feiertagen', 1],
        ['Höchstdauer des Arbeitstags für Frauen in Fabriken', 1],
      ],
      'Die Novelle zur Gewerbeordnung von 1891 brachte unter dem „Neuen Kurs“ Schutzvorschriften, die Bismarck abgelehnt hatte.',
    ),
    'schutz',
  ],
  [
    'bismarck-schutz',
    'Wilhelm II. sprach sich 1890 für mehr Arbeiterschutz aus. Über diese Frage und andere Gegensätze kam es zum Bruch mit Bismarck.',
    mc(
      'Bismarck führte Versicherungen ein, lehnte aber weitergehenden Arbeiterschutz ab. Welche Erklärung passt dazu am besten?',
      'Er wollte Folgen absichern, ohne tief in die Führung der Betriebe einzugreifen.',
      [
        'Er hielt Grenzen der Arbeitszeit für unnötig, weil die Versicherungen Unfälle schon verhüteten.',
        'Er wollte Schutzrechte erst erlassen, wenn das Sozialistengesetz sie rechtlich möglich machte.',
        'Er wollte den Schutz den Gewerkschaften überlassen, die ihn mit den Betrieben aushandeln sollten.',
      ],
      'Versicherungen verteilten Kosten und banden an den Staat. Vorschriften zu Arbeitszeit und Kinderarbeit hätten dagegen die Verfügung der Unternehmer im Betrieb beschnitten.',
    ),
  ],
  [
    'zuckerbrot-befunde',
    'Die Formel „Zuckerbrot und Peitsche“ beschreibt das Nebeneinander von Sozialistengesetz und Sozialversicherung. Ob sie das Ganze erfasst, hängt von den Befunden ab.',
    classify(
      'Stützt der Befund die Deutung der Sozialversicherung als Herrschaftsmittel („Zuckerbrot und Peitsche“), oder weist er darüber hinaus?',
      ['Herrschaftsmittel', 'weist darüber hinaus'],
      [
        ['Die Versicherung wird ausdrücklich als Ergänzung zum Verbot vorgestellt', 0],
        ['Der Reichszuschuss soll Rentner an den Staat binden', 0],
        ['Die Ansprüche bleiben auch nach dem Ende des Sozialistengesetzes bestehen', 1],
        ['Versicherte wählen in der Selbstverwaltung der Kassen mit', 1],
        ['Die Republik baut die Versicherungen um neue Zweige aus', 1],
      ],
      'Die Absicht bei der Einführung und die spätere Wirkung einer Einrichtung sind zweierlei. Ein Sachurteil hält beides auseinander.',
    ),
    'motive',
  ],
  [
    'selbstverwaltung',
    'Die Krankenkassen wurden von Vertretern der Versicherten und der Arbeitgeber verwaltet. Die Stimmen richteten sich nach den Beitragsanteilen.',
    multi(
      'Welche Folgen hatte die Selbstverwaltung der Krankenkassen im Kaiserreich für Arbeiterbewegung und Versicherte? Wähle alle zutreffenden.',
      ['Versicherte sammelten Erfahrung in Wahl und Verwaltung', 'Sozialdemokraten gewannen in vielen Kassen Einfluss'],
      ['Die Arbeitgeber bestimmten dort die Mehrheit', 'Staatliche Beamte leiteten die Kassenvorstände', 'Die Kassen standen nur Facharbeitern großer Betriebe offen'],
      'Weil die Versicherten den größeren Teil der Beiträge zahlten, stellten sie die Mehrheit in den Organen. Das machte die Kassen zu einem Betätigungsfeld auch für Sozialdemokraten.',
    ),
  ],
  [
    'leistung-grenze',
    'Die frühe Sozialversicherung sicherte nicht den gewohnten Lebensstandard. Wer Leistungen bezog, blieb oft auf Familie, Zuverdienst oder Fürsorge angewiesen.',
    mc(
      'Befunde: Krankengeld höchstens 13 Wochen in halber Lohnhöhe; Altersrente erst ab 70 Jahren. Welches Sachurteil über die Versicherungen der 1880er Jahre ist gedeckt?',
      'Sie milderten Notlagen und schufen Ansprüche, sicherten aber den Lebensunterhalt nur begrenzt.',
      [
        'Sie schufen zwar nur Ansprüche auf Zeit, sicherten aber den gewohnten Lebensstandard.',
        'Sie halfen zwar bei Krankheit, vergaben die Leistungen aber nur nach Bedürftigkeit.',
        'Sie begrenzten zwar die Leistungen, lösten aber die Armenfürsorge schon weitgehend ab.',
      ],
      'Ein Rechtsanspruch bestand, die Höhe war aber knapp und die Altersgrenze hoch. Beides gehört zum Urteil.',
    ),
  ],
  [
    'schritte',
    'Die Versicherungsgesetze wurden mehrfach umgearbeitet. Unfallversicherung und Alterssicherung brauchten längere Beratungen als die Krankenversicherung.',
    sort(
      'Sozialpolitik in Deutschland: Ordne die Vorgänge chronologisch (ältestes zuerst).',
      [
        'Die Kaiserliche Botschaft kündigt Versicherungen an',
        'Die Unfallversicherung wird beschlossen',
        'Ein Gesetz sichert bei Invalidität und im Alter ab',
        'Die Weimarer Verfassung nennt ein umfassendes Versicherungswesen',
        'Die Große Koalition zerbricht am Beitragsstreit',
      ],
      '1881 Botschaft, 1884 Unfall, 1889 Invalidität und Alter, 1919 Verfassung, 1930 Bruch der Koalition.',
    ),
  ],
])

// ---------------------------------------------------------------------------
// A2.9  Arbeiterbewegung: Parteien und Gewerkschaften
// ---------------------------------------------------------------------------
const LASSALLE = original('Ferdinand Lassalle', 'Offenes Antwortschreiben', 1863, 'nach German History in Documents and Images, ghdi:document-385')
const EISENACH = original('Sozialdemokratische Arbeiterpartei', 'Eisenacher Programm', 1869, 'nach German History in Documents and Images, ghdi:document-688')
const MANNHEIM = original('SPD-Parteitag', 'Resolution von Mannheim zu Partei und Gewerkschaften', 1906, 'Parteitagsprotokoll S. 305, nach gewerkschaftsgeschichte.de')

const BEWEGUNG = topic('bewegung', ['German History in Documents and Images: Lassalle 1863', 'https://germanhistorydocs.org/de/vom-vormaerz-bis-zur-preussischen-vorherrschaft-1815-1866/ghdi:document-385'], [
  [
    'lassalle-selbstaendig',
    'Ferdinand Lassalle antwortete 1863 einem Leipziger Komitee, das einen Arbeiterkongress vorbereitete. Damals galten die Arbeitervereine vielen als Anhang des liberalen Lagers.',
    source({
      mode: 'evidence',
      question: 'Lassalle 1863: Welche Stellen verlangen, dass die Arbeiter politisch unabhängig von den Liberalen auftreten?',
      source: LASSALLE,
      statement: 'Die Arbeiter sollen eine eigene Partei bilden statt den Liberalen zu folgen.',
      segments: [
        { text: 'Es ist geradezu vollständig beschränkt, zu glauben, daß den Arbeiter die politische Bewegung und Entwicklung nicht zu kümmern habe!' },
        { text: 'Der Arbeiterstand muß sich als selbständige politische Partei konstituieren und das allgemeine, gleiche und direkte Wahlrecht zu dem prinzipiellen Losungswort und Banner dieser Partei machen.', evidence: true },
        { text: 'Eine friedliche und gesetzliche Agitation hierfür mit allen gesetzlichen Mitteln zu eröffnen, das ist und muß in politischer Hinsicht das Programm der Arbeiterpartei sein.' },
        { text: 'Sich überall als eine selbständige und durchaus von ihr getrennte Partei zu fühlen und zu konstituieren, gleichwohl die Fortschrittspartei in solchen Punkten und Fragen zu unterstützen, in welchen das Interesse ein gemeinschaftliches ist, […]', evidence: true },
      ],
      solution: 'Selbständige Partei konstituieren; getrennt von der Fortschrittspartei auftreten',
      explanation: 'Dass Politik Arbeiter angeht, begründet noch keine Trennung, und die friedliche Agitation beschreibt nur den Weg. Unabhängigkeit fordern die Sätze zur selbständigen Partei.',
    }),
    'lassalle',
  ],
  [
    'lassalle-eisenach',
    'Lassalles Verein und die 1869 in Eisenach gegründete Partei um August Bebel und Wilhelm Liebknecht waren Konkurrenten. 1875 schlossen sie sich in Gotha zusammen.',
    source({
      mode: 'text',
      question: 'Vergleiche Lassalle (1863) und das Eisenacher Programm (1869): Welche Sätze nennen ein politisches, welche ein wirtschaftliches Ziel?',
      source: LASSALLE,
      categories: ['politisch', 'wirtschaftlich'],
      segments: [
        { text: 'Dies kann ich Ihnen heute hinzufügen.' },
        { text: 'Der Arbeiterstand muß sich als selbständige politische Partei konstituieren und das allgemeine, gleiche und direkte Wahlrecht zu dem prinzipiellen Losungswort und Banner dieser Partei machen.', category: 'politisch' },
      ],
      second: {
        source: EISENACH,
        segments: [
          { text: 'Die sozialdemokratische Arbeiterpartei erstrebt die Einrichtung des freien Volksstaates.', category: 'politisch' },
          { text: '[…] es erstrebt deshalb die sozialdemokratische Partei unter Abschaffung der jetzigen Produktionsweise (Lohnsystem) durch genossenschaftliche Arbeit den vollen Arbeitsertrag für jeden Arbeiter.', category: 'wirtschaftlich' },
          { text: 'Staatliche Förderung des Genossenschaftswesens und Staatskredit für freie Produktivgenossenschaften unter demokratischen Garantien.', category: 'wirtschaftlich' },
          { text: 'Die Parteimitglieder verpflichten sich, überall auf Grund des Parteiprogramms die Gründung sozialdemokratischer Arbeitervereine in die Hand zu nehmen.' },
        ],
      },
      solution: 'Politisch: Wahlrecht, Volksstaat; wirtschaftlich: Abschaffung des Lohnsystems, Genossenschaftsförderung',
      explanation: 'Beide Richtungen verbanden politische Demokratie mit sozialen Zielen. Auch Lassalle setzte an anderer Stelle seines Schreibens auf Produktivgenossenschaften mit Staatshilfe, was die Vereinigung erleichterte.',
    }),
  ],
  [
    'eisenach-politik',
    'Das Eisenacher Programm von 1869 stellte Grundsätze voran und ließ nächste Forderungen folgen. Darin ging es um Staat, Schule, Gerichte, Arbeit und Steuern.',
    source({
      mode: 'evidence',
      question: 'Eisenacher Programm 1869: Welche Stellen begründen, warum die Arbeiterpartei um Demokratie kämpfen muss und nicht nur um Löhne?',
      source: EISENACH,
      statement: 'Die soziale Befreiung hat politische Freiheit zur Voraussetzung.',
      segments: [
        { text: 'Die heutigen politischen und sozialen Zustände sind im höchsten Grade ungerecht und daher mit der größten Energie zu bekämpfen.' },
        { text: 'Die politische Freiheit ist die unentbehrlichste Vorbedingung zur ökonomischen Befreiung der arbeitenden Klassen.', evidence: true },
        { text: 'Die soziale Frage ist mithin untrennbar von der politischen, ihre Lösung durch diese bedingt und nur möglich im demokratischen Staat.', evidence: true },
        { text: 'Errichtung der Volkswehr an Stelle der stehenden Heere.' },
        { text: 'Trennung der Kirche vom Staat und Trennung der Schule von der Kirche.' },
      ],
      solution: 'Politische Freiheit als Vorbedingung; soziale Frage nur im demokratischen Staat lösbar',
      explanation: 'Das Urteil über ungerechte Zustände begründet keine Abhängigkeit, und Einzelforderungen zeigen Ziele, nicht den Zusammenhang.',
    }),
    'eisenach',
  ],
  [
    'luxemburg-mittel',
    'Eduard Bernstein bezweifelte um 1898 den erwarteten Zusammenbruch des Kapitalismus. Rosa Luxemburg antwortete ihm 1899 mit der Schrift „Sozialreform oder Revolution?“.',
    source({
      mode: 'evidence',
      question: 'Rosa Luxemburg 1899: Welche Stellen zeigen, dass sie Reformen nicht ablehnt, sondern dem Umsturz unterordnet?',
      source: original('Rosa Luxemburg', 'Sozialreform oder Revolution?, Vorwort', 1899, 'Gesammelte Werke, nach marxists.org'),
      statement: 'Reformen sind für Luxemburg nötig, aber nicht das Ziel.',
      segments: [
        { text: 'Der Titel der vorliegenden Schrift kann auf den ersten Blick überraschen.' },
        { text: 'Für die Sozialdemokratie besteht zwischen der Sozialreform und der sozialen Revolution ein unzertrennlicher Zusammenhang, indem ihr der Kampf um die Sozialreform das Mittel, die soziale Umwälzung aber der Zweck ist.', evidence: true },
        { text: 'Eine Entgegenstellung dieser beiden Momente der Arbeiterbewegung finden wir erst in der Theorie von Ed. Bernstein, […].' },
        { text: 'Die durch Bernstein theoretisch formulierte opportunistische Strömung in der Partei ist nichts anderes, als eine unbewußte Bestrebung, den zur Partei herübergekommenen kleinbürgerlichen Elementen die Oberhand zu sichern, […].' },
      ],
      solution: 'Reformkampf als Mittel, soziale Umwälzung als Zweck',
      explanation: 'Luxemburg will den Alltagskampf um Reformen führen, aber auf die politische Machtergreifung ausrichten. Die übrigen Sätze leiten ein oder greifen die Gegenseite an.',
    }),
    'revisionismus',
  ],
  [
    'mannheim',
    'Die freien Gewerkschaften wuchsen um 1900 rasch und waren an riskanten Massenstreiks wenig interessiert. 1906 regelte der SPD-Parteitag in Mannheim das Verhältnis neu.',
    source({
      mode: 'text',
      question: 'Mannheimer Resolution 1906: Welche Sätze stellen die Gewerkschaften der Partei gleich, welche verlangen ihre Ausrichtung an der Sozialdemokratie?',
      source: MANNHEIM,
      categories: ['gleichgestellt', 'ausgerichtet'],
      segments: [
        { text: 'Sobald der Parteivorstand die Notwendigkeit eines politischen Massenstreiks für gegeben erachtet, hat derselbe sich mit der Generalkommission der Gewerkschaften in Verbindung zu setzen […].', category: 'gleichgestellt' },
        { text: 'Die Gewerkschaften sind unumgänglich notwendig für die Hebung der Klassenlage der Arbeiter innerhalb der bürgerlichen Gesellschaft.' },
        { text: 'Dieselben stehen an Wichtigkeit hinter der sozialdemokratischen Partei nicht zurück, […].', category: 'gleichgestellt' },
        { text: '[…] ist es unbedingt notwendig, daß die gewerkschaftliche Bewegung von dem Geiste der Sozialdemokratie erfüllt werde.', category: 'ausgerichtet' },
        { text: 'Es ist daher Pflicht eines jeden Parteigenossen, in diesem Sinne zu wirken.', category: 'ausgerichtet' },
      ],
      solution: 'Gleichgestellt: gleiche Wichtigkeit, Absprache vor Massenstreiks; ausgerichtet: sozialdemokratischer Geist als Pflicht der Parteimitglieder',
      explanation: 'Die Resolution gibt den Gewerkschaften Mitsprache bei Massenstreiks und hält zugleich die geistige Führung der Sozialdemokratie fest. Der Satz zur Hebung der Klassenlage nennt nur ihre Aufgabe.',
    }),
    'mannheim',
  ],
  [
    'stinnes',
    'Am 15. November 1918, wenige Tage nach dem Sturz der Monarchie, schlossen Arbeitgeberverbände und Gewerkschaften ein Abkommen. Die Verhandlungsführer waren Hugo Stinnes und Carl Legien.',
    source({
      mode: 'text',
      question: 'Stinnes-Legien-Abkommen 1918: Welche Bestimmungen stärken die Gewerkschaften als Verhandlungspartner, welche verbessern unmittelbar die Lage der Beschäftigten?',
      source: original('Arbeitgeberverbände und Gewerkschaften', 'Abkommen vom 15. November 1918', 1918, 'nach German History in Documents and Images, ghdi:document-4015'),
      categories: ['Verhandlungsrolle', 'Lage im Betrieb'],
      segments: [
        { text: 'Die Gewerkschaften werden als berufene Vertreter der Arbeiterschaft anerkannt.', category: 'Verhandlungsrolle' },
        { text: '[…] die Werkvereine (die sogenannten wirtschaftsfriedlichen Vereine) fortan vollkommen sich selbst überlassen und sie weder mittelbar noch unmittelbar unterstützen.', category: 'Verhandlungsrolle' },
        { text: 'Sämtliche aus dem Heeresdienste zurückkehrenden Arbeitnehmer haben Anspruch darauf, in die Arbeitsstelle sofort nach Meldung wieder einzutreten, die sie vor dem Kriege innehatten.', category: 'Lage im Betrieb' },
        { text: 'Das Höchstmaß der täglichen regelmäßigen Arbeitszeit wird für alle Betriebe auf 8 Stunden festgesetzt.', category: 'Lage im Betrieb' },
        { text: 'Diese Vereinbarungen treten am Tage der Unterzeichnung in Kraft […].' },
      ],
      solution: 'Verhandlungsrolle: Anerkennung, keine Stützung der Werkvereine; Lage: Achtstundentag, Rückkehranspruch',
      explanation: 'Die Arbeitgeber gaben zwei alte Streitpunkte auf, um weitergehende Forderungen nach Vergesellschaftung abzuwehren. Die Gewerkschaften gewannen Anerkennung und den Achtstundentag.',
    }),
    'stinnes',
  ],
  [
    'stinnes-urteil',
    'Im November 1918 forderten Teile der Arbeiterschaft, Industrien zu vergesellschaften. Unternehmer und Gewerkschaftsführung schlossen in dieser Lage ein Abkommen.',
    mc(
      'Befunde: Die Arbeitgeber sagen 1918 Anerkennung und Achtstundentag zu; von Vergesellschaftung steht nichts im Abkommen. Welches Urteil ist gedeckt?',
      'Beide Seiten tauschten soziale Zugeständnisse gegen den Fortbestand der Eigentumsordnung.',
      [
        'Die Unternehmer behielten zwar ihr Eigentum, übergaben aber die Leitung der Betriebe an die Gewerkschaften.',
        'Die Gewerkschaften gewannen zwar den Achtstundentag, verzichteten dafür aber auf ihre Anerkennung.',
        'Beide Seiten gaben zwar nach, legten damit aber den Konflikt von Kapital und Arbeit endgültig bei.',
      ],
      'Die Zugeständnisse sind belegt, die Eigentumsfrage blieb unangetastet. Von Betriebsübergabe oder dauerhafter Einigung ist nichts gedeckt; die Zusammenarbeit zerbrach bis 1924.',
    ),
    'stinnes',
  ],
  [
    'richtung',
    'Um 1900 stritt die Sozialdemokratie darüber, ob Reformen im bestehenden Staat oder dessen Umsturz zum Ziel führen. Viele Gewerkschafter handelten praktisch reformorientiert.',
    classify(
      'Streit in der Arbeiterbewegung um 1900: Welcher Richtung entspricht die erfundene Äußerung eher?',
      ['reformorientiert', 'revolutionär'],
      [
        ['„Jeder neue Tarifvertrag bringt uns dem Ziel ein Stück näher.“', 0],
        ['„Mit liberalen Abgeordneten lässt sich ein Schutzgesetz durchsetzen.“', 0],
        ['„Die Mittelschichten verschwinden nicht, also rechnen wir mit ihnen.“', 0],
        ['„Ohne Eroberung der politischen Macht bleibt jede Verbesserung Flickwerk.“', 1],
        ['„Die Gegensätze verschärfen sich, bis die alte Ordnung fällt.“', 1],
        ['„Der Massenstreik soll die Herrschenden zum Abtreten zwingen.“', 1],
      ],
      'Reformorientierte setzten auf schrittweise Verbesserungen und Bündnisse, Revolutionäre auf Zuspitzung und Machtwechsel. In der Praxis der SPD bestand beides nebeneinander.',
    ),
  ],
  [
    'organisationen',
    'Aus der Arbeiterbewegung gingen mehrere Organisationen hervor, die sich zusammenschlossen oder spalteten. Krieg und Revolution vertieften die Gräben.',
    match(
      'Deutsche Arbeiterbewegung: Ordne jeder Organisation ihr Kennzeichen zu.',
      [
        ['ADAV (1863)', 'Von Lassalle geführter Verein mit Hoffnung auf den Staat'],
        ['SDAP (1869)', 'Eisenacher Partei um Bebel und Liebknecht'],
        ['Generalkommission (1890)', 'Dachstelle der freien Gewerkschaften'],
        ['USPD (1917)', 'Abspaltung der Kriegsgegner von der SPD'],
        ['KPD (um die Jahreswende 1918/19)', 'Neue Partei mit Spartakusbund als Kern'],
      ],
      'Katholisch geprägter Verband der christlichen Gewerkschaften',
      'ADAV und SDAP vereinigten sich 1875. Der Streit um die Kriegskredite führte 1917 zur USPD; aus Spartakusbund und weiteren Linken entstand die KPD.',
    ),
  ],
  [
    'zeitstrahl',
    'Von der ersten eigenen Arbeiterpartei bis zur Spaltung im Krieg verging gut ein halbes Jahrhundert. Partei und Gewerkschaften entwickelten sich dabei nebeneinander.',
    timeline({
      mode: 'place',
      axis: { min: 1850, max: 1930, tickStep: 20 },
      events: [
        { label: 'Lassalles Arbeiterverein entsteht', year: 1863, tolerance: 3 },
        { label: 'Vereinigungsparteitag in Gotha', year: 1875, tolerance: 3 },
        { label: 'Generalkommission der Gewerkschaften', year: 1890, tolerance: 3 },
        { label: 'Mannheimer Resolution', year: 1906, tolerance: 3 },
        { label: 'Gründung der USPD', year: 1917, tolerance: 3 },
      ],
      question: 'Arbeiterbewegung in Deutschland: Ordne die Stationen auf dem Zeitstrahl ein.',
      solution: '1863 ADAV, 1875 Gotha, 1890 Generalkommission, 1906 Mannheim, 1917 USPD',
      explanation: 'Auf getrennte Anfänge folgte die Einigung, dann der Ausbau der Gewerkschaften zu Massenorganisationen und schließlich im Weltkrieg die Spaltung der Partei.',
    }),
  ],
  [
    'mitglieder-urteil',
    'Gewerkschaftliche Macht hängt an Mitgliedern, Kassen und Arbeitsmarkt. Zahlen allein zeigen nicht, wozu eine Organisation bereit ist.',
    mc(
      'Die freien Gewerkschaften hatten 1920 über 8 Millionen Mitglieder, 1932 rund 3,5 Millionen. Welche Folgerung für den Sommer 1932 ist am besten begründet?',
      'Bei Massenarbeitslosigkeit war ein Generalstreik weit riskanter als 1920.',
      [
        'Die ausgetretenen Mitglieder waren größtenteils zu den christlichen Gewerkschaften gewechselt.',
        'Mit den Mitgliedern war auch die Bereitschaft verschwunden, die Republik zu verteidigen.',
        'Da es noch mehr Mitglieder als 1913 gab, war die Streikmacht im Kern ungebrochen.',
      ],
      'Streiks sind schwer durchzuhalten, wenn viele ohne Arbeit auf jede Stelle warten. Folgerungen über Parteibindung, Recht oder Lohnfreiheit gehen über die Mitgliederzahl hinaus.',
    ),
    'mitglieder',
  ],
  [
    'spaltungen',
    'Spaltungen und Einigungen der Arbeiterparteien hatten benennbare Anlässe. Sie wirkten auf die Handlungsfähigkeit der ganzen Bewegung zurück.',
    cause(
      'Arbeiterparteien 1863 bis 1922: Verbinde jede Ursache mit ihrer Folge.',
      [
        ['Zwei Parteien werben um dieselben Arbeiter und geraten unter Druck', 'Sie vereinigen sich 1875 in Gotha'],
        ['Eine Minderheit lehnt weitere Kriegskredite ab', 'Sie wird ausgeschlossen und gründet eine eigene Partei'],
        ['Der linke Flügel der USPD nimmt Moskaus Bedingungen an', 'Er schließt sich 1920 der KPD an'],
        ['Der gemäßigte Rest der USPD bleibt ohne Rückhalt', 'Er kehrt 1922 überwiegend zur SPD zurück'],
      ],
      'Die Trennung in SPD und KPD verfestigte sich nach 1920 und erschwerte gemeinsames Handeln gegen die Gegner der Republik.',
    ),
  ],
  [
    'gewerkschaft-partei',
    'Partei und Gewerkschaften hatten dieselbe Herkunft, aber verschiedene Aufgaben. Ihr Verhältnis blieb eine Streitfrage.',
    multi(
      'Welche Befunde sprechen dafür, dass die freien Gewerkschaften im Kaiserreich eine eigenständige Macht gegenüber der SPD wurden? Wähle alle zutreffenden.',
      ['Ihre Mitgliederzahl übertraf die der Partei deutlich', 'Vor Massenstreiks mussten sie einbezogen werden'],
      ['Ihre Streiks begannen erst auf Weisung des Parteivorstands', 'Ihre Funktionäre wurden aus der Parteikasse bezahlt', 'Sie wurden erst nach 1918 als eigene Verbände gegründet'],
      'Größe, eigene Verwaltung und das Mitspracherecht von 1906 gaben den Gewerkschaften Gewicht. Gegründet wurden sie lange vor 1918.',
    ),
  ],
  [
    'gotha-kompromiss',
    'In Gotha vereinigten sich 1875 Lassalleaner und Eisenacher. Karl Marx kritisierte den Programmentwurf scharf, die Delegierten nahmen ihn dennoch mit Änderungen an.',
    mc(
      'Befunde: 1875 vereinigen sich zwei lange verfeindete Parteien; ihr Programm mischt Forderungen beider und wird von Marx kritisiert. Was erklärt die Annahme am besten?',
      'Den Delegierten war die gemeinsame Organisation wichtiger als theoretische Reinheit.',
      [
        'Marx’ Einwände überzeugten die Delegierten, die das Programm daraufhin neu fassten.',
        'Die Eisenacher gaben ihr Programm auf und traten geschlossen dem ADAV bei.',
        'Beide Seiten einigten sich, weil sie nun auf den Aufstand statt auf Wahlen setzten.',
      ],
      'Verfolgung traf beide Richtungen, getrennt schwächten sie einander. Ein Programm, das beiden Lagern entgegenkam, war der Preis der Vereinigung.',
    ),
  ],
  [
    'burgfrieden',
    'Im August 1914 bewilligte die SPD-Fraktion im Reichstag die Kriegskredite. Die Gewerkschaften verzichteten für die Kriegszeit auf Streiks.',
    cause(
      'Arbeiterbewegung im Ersten Weltkrieg: Verbinde jede Ursache mit ihrer Folge.',
      [
        ['Die Führung sieht einen Verteidigungskrieg gegen das Zarenreich', 'Die Fraktion bewilligt 1914 die Kredite'],
        ['Die Kriegswirtschaft braucht die Mitwirkung der Arbeiter', 'Gewerkschaften werden 1916 in Ausschüssen anerkannt'],
        ['Hunger und lange Kriegsdauer verschärfen den Unmut', 'Im April 1917 und Januar 1918 kommt es zu Massenstreiks'],
        ['Kriegsgegner in der Fraktion stimmen offen gegen Kredite', 'Die Partei spaltet sich'],
      ],
      'Der Burgfrieden brachte Anerkennung, kostete aber die Einheit. Das Hilfsdienstgesetz von 1916 sah Arbeiterausschüsse vor.',
    ),
    'burgfrieden',
  ],
])

// ---------------------------------------------------------------------------
// A2.10  Vergleich: USA zwischen Frontier und 1929
// ---------------------------------------------------------------------------
const TURNER = translated('Frederick Jackson Turner', 'Die Bedeutung der Frontier in der amerikanischen Geschichte (Vortrag)', 1893, 'Buchausgabe „The Frontier in American History“ (1920); eigene Übersetzung aus dem Englischen nach Project Gutenberg Nr. 22994')
const FORD = translated('Henry Ford (mit Samuel Crowther)', 'My Life and Work', 1922, 'eigene Übersetzung aus dem Englischen nach Project Gutenberg Nr. 7213')

const USA = topic('usa', ['U.S. National Archives: Homestead Act (1862)', 'https://www.archives.gov/milestone-documents/homestead-act'], [
  [
    'turner-these',
    'Der Historiker Frederick Jackson Turner trug 1893 eine These zur Bedeutung der westlichen Siedlungsgrenze vor. Die Volkszählung von 1890 hatte keine durchgehende Grenzlinie mehr festgestellt.',
    source({
      mode: 'evidence',
      question: 'Turners Vortrag von 1893: Welche Stellen formulieren seine Erklärung, woraus sich die Entwicklung der USA ergibt?',
      source: TURNER,
      statement: 'Freies Land und Westwanderung erklären die amerikanische Entwicklung.',
      segments: [
        { text: 'Diese knappe amtliche Feststellung markiert den Abschluss einer großen historischen Bewegung.' },
        { text: 'Bis in unsere Tage ist die amerikanische Geschichte zu großen Teilen die Geschichte der Besiedlung des großen Westens gewesen.', evidence: true },
        { text: 'Das Vorhandensein freien Landes, sein stetiges Zurückweichen und das Vordringen der amerikanischen Besiedlung nach Westen erklären die amerikanische Entwicklung.', evidence: true },
        { text: 'Und nun, vier Jahrhunderte nach der Entdeckung Amerikas und nach hundert Jahren Leben unter der Verfassung, ist die Frontier verschwunden, […].' },
      ],
      solution: 'Geschichte als Besiedlung des Westens; freies Land erklärt die Entwicklung',
      explanation: 'Die Feststellungen zum Ende der Siedlungsgrenze erklären noch nichts. Die Erklärung nennt Besiedlung des Westens und freies Land.',
    }),
    'turner',
  ],
  [
    'turner-kritik',
    'Turners Frontier-These prägte lange das Geschichtsbild der USA. Spätere Forschung fragte, wen die Erzählung vom „freien Land“ ausblendet.',
    mc(
      'Turner erklärt 1893 die USA aus dem „freien Land“ im Westen. Welcher Befund stellt diese Erklärung am stärksten in Frage?',
      'Das Land war von Native Americans bewohnt, die Siedlung und Armee verdrängten.',
      [
        'Die Siedlungsgrenze verschob sich im 19. Jahrhundert mehrfach nach Westen.',
        'Viele Siedlerfamilien erhielten durch Bundesgesetze tatsächlich eigene Parzellen.',
        'Die Volkszählung von 1890 fand keine durchgehende Grenzlinie mehr.',
      ],
      'Wenn das Land nicht frei war, sondern durch Vertreibung verfügbar gemacht wurde, fehlt Turners Erklärung ein entscheidender Vorgang. Wanderung der Grenze, Parzellen und Zählung passen zu seiner Beschreibung.',
    ),
  ],
  [
    'homestead',
    'Der Homestead Act von 1862 sollte Land im Westen an Siedlerfamilien vergeben. Zwischen 1862 und 1904 vergab die Landverwaltung rund 500 Millionen Acres.',
    pie({
      question: 'Von rund 500 Millionen Acres (1862–1904) gingen etwa 80 Millionen an Homestead-Siedler. Stelle die Anteile dar (gerundet auf 5 %).',
      categories: ['Homesteader', 'Andere'],
      percents: [15, 85],
      snapPercent: 5,
      solution: 'Homesteader etwa 15 %, Andere etwa 85 %',
      explanation: '80 von 500 sind 16 %. Der größte Teil ging an Spekulanten, Viehzüchter, Bergbau, Holzfirmen und Eisenbahnen; das Versprechen vom Siedlerland erfüllte sich nur teilweise.',
    }),
    'homestead',
  ],
  [
    'homestead-quelle',
    'Das Heimstättengesetz von 1862 regelte, wer öffentliches Land beanspruchen konnte und unter welchen Bedingungen es in sein Eigentum überging. Es wurde mitten im Bürgerkrieg beschlossen.',
    source({
      mode: 'text',
      question: 'Homestead Act 1862: Welche Stellen regeln, wer Land beantragen darf, und welche, unter welchen Bedingungen es Eigentum wird?',
      source: translated('Kongress der Vereinigten Staaten', 'Homestead Act, Sec. 1, 2 und 5', 1862, 'eigene Übersetzung aus dem Englischen nach National Archives'),
      categories: ['wer darf', 'Bedingungen'],
      segments: [
        { text: '[…] jede Person, die Oberhaupt einer Familie ist oder das einundzwanzigste Lebensjahr erreicht hat und Bürger der Vereinigten Staaten ist oder ihre Absicht erklärt hat, es zu werden, […]', category: 'wer darf' },
        { text: '[…] und die niemals Waffen gegen die Regierung der Vereinigten Staaten getragen oder ihren Feinden Hilfe und Beistand geleistet hat, […]', category: 'wer darf' },
        { text: '[…] eine Bescheinigung oder Besitzurkunde darf dafür erst fünf Jahre nach dem Tag der Eintragung ausgestellt werden; […]', category: 'Bedingungen' },
        { text: '[…] wird nachgewiesen, dass die Person […] das Land irgendwann länger als sechs Monate verlassen hat, so fällt das eingetragene Land an die Regierung zurück.', category: 'Bedingungen' },
        { text: 'Genehmigt am 20. Mai 1862.' },
      ],
      solution: 'Wer: Familienvorstand oder ab 21, Bürger oder Einbürgerungswillige, keine Gegner im Krieg; Bedingungen: fünf Jahre, kein Verlassen über sechs Monate',
      explanation: 'Das Gesetz öffnete Land auch für Einwanderungswillige, band das Eigentum aber an dauerhafte Ansiedlung. Kapital für Hof und Vieh stellte es nicht.',
    }),
  ],
  [
    'einwanderung',
    'Die USA nahmen im frühen 20. Jahrhundert Millionen Menschen auf. Zwischen 1901 und 1910 kamen fast 9 Millionen, in den 1930er Jahren nur noch etwa eine halbe Million.',
    cause(
      'Einwanderung in die USA zwischen 1900 und 1940: Verbinde jede Ursache mit ihrer Folge.',
      [
        ['Die Industrie sucht vor 1914 massenhaft Arbeitskräfte', 'Millionen Zugewanderte finden in den Industriestädten Arbeit'],
        ['Der Erste Weltkrieg stört Schifffahrt und Ausreise', 'Aus Europa kommen zeitweise weit weniger Menschen'],
        ['Der Kongress führt in den 1920er Jahren Länderquoten ein', 'Der Zuzug wird dauerhaft gesetzlich gedeckelt'],
        ['Die Weltwirtschaftskrise vernichtet Arbeitsplätze', 'Ein Neuanfang in den USA verliert für viele seinen Reiz'],
      ],
      'Nachfrage nach Arbeit, Krieg, Gesetze und Krise wirkten nacheinander. Die Quoten galten auch dann noch, als die Wirtschaft wieder wuchs.',
    ),
    'einwanderung',
  ],
  [
    'quoten',
    'Das Einwanderungsgesetz von 1924 setzte Höchstzahlen nach Herkunftsländern fest. Als Maßstab diente die Volkszählung von 1890, vor dem großen Zuzug aus Süd- und Osteuropa.',
    mc(
      'Die Quoten von 1924 richteten sich nach dem Anteil der Herkunftsgruppen bei der Zählung von 1890 statt 1920. Welche Absicht lässt sich daraus erschließen?',
      'Zuwanderung aus Süd- und Osteuropa sollte gezielt stärker begrenzt werden.',
      [
        'Die Gesamtzahl sollte sinken, ohne eine Herkunft gegenüber anderen zu benachteiligen.',
        'Die Herkunftsländer sollten möglichst gleich große Quoten erhalten.',
        'Der Zuzug aus Nordwesteuropa sollte gebremst werden, weil er damals am stärksten war.',
      ],
      '1890 lebten noch wenige Menschen aus Süd- und Osteuropa in den USA, ihre Quoten fielen daher klein aus. Der Zuzug aus Asien wurde weitgehend ausgeschlossen.',
    ),
    'einwanderung',
  ],
  [
    'ford-lohn',
    'Henry Ford führte 1913 das bewegte Montageband ein und kündigte Anfang 1914 einen Mindestlohn von fünf Dollar am Tag bei acht Stunden an. Acht Jahre später erklärte er seine Gründe in seinem Lebensbericht.',
    source({
      mode: 'evidence',
      question: 'Ford im Rückblick von 1922: Welche Stellen stellen den Fünf-Dollar-Tag als moralische, freiwillige Tat dar?',
      source: FORD,
      statement: 'Ford begründet den Lohn mit sozialer Gerechtigkeit und freiem Entschluss.',
      segments: [
        { text: '[…] verkündeten und starteten wir im Januar 1914 eine Art Gewinnbeteiligungsplan, bei dem der Mindestlohn für jede Art von Arbeit unter bestimmten Bedingungen fünf Dollar am Tag betrug.' },
        { text: 'Zugleich verkürzten wir den Arbeitstag auf acht Stunden – zuvor waren es neun – und die Woche auf achtundvierzig Stunden.' },
        { text: 'Dies war ein völlig freiwilliger Schritt.', evidence: true },
        { text: 'Nach unserer Auffassung war es ein Akt sozialer Gerechtigkeit, und letzten Endes taten wir es zu unserer eigenen Zufriedenheit.', evidence: true },
      ],
      solution: '„völlig freiwilliger Schritt“ und „Akt sozialer Gerechtigkeit“',
      explanation: 'Plan, Lohnhöhe und Arbeitszeit sind Fakten. Als freiwillige soziale Tat deutet Ford ihn mit den Worten „freiwillig“ und „soziale Gerechtigkeit“; an anderer Stelle nennt er den Lohn auch eine Kostensenkung.',
    }),
    'ford',
  ],
  [
    'ford-urteil',
    'Vor 1914 verließen sehr viele Arbeiter Fords Werk nach kurzer Zeit. Der höhere Lohn war an Bedingungen zur Lebensführung geknüpft.',
    multi(
      'Welche Befunde sprechen dafür, dass der Fünf-Dollar-Tag auch dem Betriebsinteresse diente? Wähle alle zutreffenden.',
      ['Ford nannte ihn später eine der besten Kostensenkungen', 'Ein hoher Lohn hielt Arbeiter trotz eintöniger Arbeit im Werk'],
      ['Ford verzichtete zugleich auf Vorgaben für das Privatleben', 'Ein Bundesgesetz schrieb der Autoindustrie diesen Lohn vor', 'Ford sagte den Lohn erst nach einem Streik der Gewerkschaft zu'],
      'Weniger Fluktuation senkt Einarbeitungskosten. Ford selbst schrieb, die fünf Dollar seien eine Kostensenkung gewesen. Zudem wurde der Arbeitstag auf acht Stunden verkürzt.',
    ),
    'ford',
  ],
  [
    'fordismus',
    'Mit Fordismus bezeichnet man eine Verbindung aus Massenfertigung und Kaufkraft. Das Modell T kostete 1908 über 800 Dollar und um 1925 nur noch etwa 260.',
    cause(
      'Fordismus in den USA: Verbinde jede Ursache mit ihrer Folge.',
      [
        ['Das Werkstück bewegt sich zum Arbeiter', 'Die Montagezeit je Wagen sinkt drastisch'],
        ['Die Stückkosten fallen', 'Der Preis des Modells T kann mehrfach gesenkt werden'],
        ['Die Arbeit wird in kleine Schritte zerlegt', 'Kurz angelernte Beschäftigte genügen an vielen Plätzen'],
        ['Hohe Löhne treffen auf billigere Autos', 'Auch Arbeiterfamilien können Käufer werden'],
      ],
      'Produktivität, Preis und Kaufkraft stützten einander. Die Kehrseite waren monotone Arbeit und enge Kontrolle im Werk.',
    ),
    'ford',
  ],
  [
    'boom',
    'Die 1920er Jahre brachten den USA Wachstum, Ratenkauf und Börsenfieber. Nicht alle Gruppen hatten daran gleichen Anteil.',
    classify(
      'USA 1920er Jahre: Ordne die Befunde nach Chance oder Kehrseite des Aufschwungs.',
      ['Chance', 'Kehrseite'],
      [
        ['Autos und Elektrogeräte werden für viele erschwinglich.', 0],
        ['Fließbandfertigung schafft zahlreiche Industriearbeitsplätze.', 0],
        ['Ratenzahlung macht teure Anschaffungen früh möglich.', 0],
        ['Sinkende Agrarpreise verschulden viele Farmfamilien.', 1],
        ['Aktienkäufe auf Kredit vergrößern das Absturzrisiko.', 1],
        ['Quotengesetze schließen viele Menschen vom Zuzug aus.', 1],
      ],
      'Dieselben Instrumente, die Wachstum förderten, etwa Kredit, erhöhten die Verwundbarkeit. Landwirtschaft und Einwanderungswillige profitierten nicht.',
    ),
  ],
  [
    'vergleich-dtl',
    'Die USA und Deutschland industrialisierten sich im 19. Jahrhundert rasant, unter unterschiedlichen Bedingungen von Land, Arbeitskraft und Staat. Ein Vergleich fragt deshalb nach Gemeinsamkeiten und Unterschieden.',
    classify(
      'Industrialisierung im Vergleich um 1900: Ordne die Merkmale den Ländern zu.',
      ['eher USA', 'eher Deutschland'],
      [
        ['Riesiger Binnenmarkt mit Landreserven im Westen', 0],
        ['Arbeitskräfte vor allem durch Einwanderung aus Übersee', 0],
        ['Früh eine staatliche Sozialversicherung', 1],
        ['Chemie und Elektro mit enger Bindung an Hochschulen', 1],
        ['Starke Arbeiterpartei im Parlament', 1],
        ['Kein bundesweites System der Krankenversicherung', 0],
      ],
      'Die Gewichte unterschieden sich, nicht alle Merkmale schließen sich aus: Auch Deutschland kannte Binnenwanderung, auch die USA forschten an Universitäten.',
    ),
    'vergleich',
  ],
  [
    'sozialstaat-vergleich',
    'In den USA gab es bis in die 1930er Jahre keine bundesweite Sozialversicherung. Deutschland hatte Versicherungen seit den 1880er Jahren.',
    mc(
      'Befund: In den USA entstand erst 1935 eine bundesweite Alters- und Arbeitslosenversicherung, in Deutschland Alterssicherung 1889. Welche Erklärung ist am plausibelsten?',
      'Schwache Arbeiterparteien, Föderalismus und das Ideal der Eigenvorsorge bremsten in den USA.',
      [
        'Private Betriebsrenten sicherten in den USA die große Mehrheit der Beschäftigten ausreichend ab.',
        'Die Industrie entstand in den USA so spät, dass Altersnot vor 1930 kaum eine Rolle spielte.',
        'Eine starke Arbeiterpartei in den USA lehnte staatliche Versicherungen aus Überzeugung ab.',
      ],
      'Politische Kräfteverhältnisse und Staatsaufbau erklären den Unterschied. Die Weltwirtschaftskrise gab 1935 den Anstoß zum Social Security Act.',
    ),
  ],
  [
    'zeitstrahl',
    'Vom Landgesetz im Bürgerkrieg bis zum Ende des Booms vergingen knapp siebzig Jahre tiefgreifenden Wandels. Verkehr, Technik und Finanzmärkte veränderten das Land.',
    timeline({
      mode: 'place',
      axis: { min: 1850, max: 1940, tickStep: 15 },
      events: [
        { label: 'Homestead Act', year: 1862, tolerance: 3 },
        { label: 'Erste Bahn bis zum Pazifik', year: 1869, tolerance: 3 },
        { label: 'Turners Vortrag', year: 1893, tolerance: 3 },
        { label: 'Fords Montageband', year: 1913, tolerance: 3 },
        { label: 'Börsenkrach in New York', year: 1929, tolerance: 3 },
      ],
      question: 'USA 1860 bis 1930: Ordne die Ereignisse ein.',
      solution: '1862 Homestead, 1869 Bahn, 1893 Turner, 1913 Band, 1929 Krach',
      explanation: 'Westsiedlung und Eisenbahn gingen der Massenfertigung voraus; der Börsenkrach beendete den Aufschwung.',
    }),
  ],
  [
    'karte',
    'Der Westen wurde durch Eisenbahnen und Siedler erschlossen, während die Industrie vor allem im Nordosten und an den Großen Seen wuchs. Dort lagen Kohle, Erz und Wasserwege nah beieinander.',
    map({
      mode: 'select',
      map: 'welt',
      names: true,
      question: 'USA um 1914: Tippe den Ort an, an dem Fords Werk mit dem bewegten Montageband stand (Raum Detroit).',
      places: [
        { id: 'detroit', name: 'Detroit', lon: -83.05, lat: 42.33 },
        { id: 'ny', name: 'New York', lon: -74.0, lat: 40.71 },
        { id: 'sf', name: 'San Francisco', lon: -122.42, lat: 37.77 },
        { id: 'no', name: 'New Orleans', lon: -90.07, lat: 29.95 },
      ],
      targets: ['detroit'],
      solution: 'Detroit (Highland Park)',
      explanation: 'Detroit an den Großen Seen verband Stahl, Verkehrswege und Zulieferer und wurde zum Zentrum des Autobaus.',
    }),
  ],
  [
    'urteil-chance',
    'Die USA galten vielen Zeitgenossen als Land der Möglichkeiten. Ein Urteil darüber braucht einen offengelegten Maßstab.',
    mc(
      'Maßstab: gleiche Aufstiegschancen für alle. Welcher Befund spricht am stärksten gegen das Bild vom „Land der Möglichkeiten“ um 1920?',
      'Rassentrennung und Quoten schlossen ganze Gruppen von gleichen Chancen aus.',
      [
        'Die Industrie zahlte höhere Löhne als viele europäische Länder.',
        'Millionen Menschen wanderten aus Europa zu und fanden Arbeit.',
        'Fließbandautos wurden für Teile der Arbeiterschaft erschwinglich.',
      ],
      'Am Maßstab Gleichheit zählt, wer ausgeschlossen blieb. Löhne, Zuwanderung und billige Autos stützen das Bild eher, ohne die Ungleichheit zu widerlegen.',
    ),
  ],
])

// ---------------------------------------------------------------------------
// A2.11  Fallstudie UdSSR: Industrialisierung und Kollektivierung
// Sachlich, ohne Rollen und ohne Rechnungen mit Opferzahlen.
// ---------------------------------------------------------------------------
const STALIN31 = translated('Josef Stalin', 'Rede über die Aufgaben der Wirtschaftsfunktionäre, 4. Februar', 1931, 'Werke, Bd. 13; eigene Übersetzung aus dem Russischen nach marxists.org')
const STALIN30 = translated('Josef Stalin', '„Vor Erfolgen von Schwindel befallen“, Prawda, 2. März', 1930, 'Werke, Bd. 12; eigene Übersetzung aus dem Russischen nach marxists.org')
const AEHREN = translated('Zentrales Exekutivkomitee und Rat der Volkskommissare der UdSSR', 'Verordnung vom 7. August über das Staats- und Kolchoseigentum', 1932, 'eigene Übersetzung aus dem Russischen nach Wikisource')

const SOWJET = topic('sowjet', ['Stalin, Werke Bd. 12 und 13 (russisch), marxists.org', 'https://www.marxists.org/russkij/stalin/t13/t13_06.htm'], [
  [
    'rueckstand',
    'Am 4. Februar 1931 sprach Stalin vor Wirtschaftsfunktionären über das Tempo der Industrialisierung. Damals lief der erste Fünfjahrplan, die Kollektivierung war in vollem Gang.',
    source({
      mode: 'evidence',
      question: 'Stalin 1931: Welche Stellen begründen das hohe Tempo mit einer Bedrohung von außen?',
      source: STALIN31,
      statement: 'Wer langsam industrialisiert, wird von anderen Mächten überwältigt.',
      segments: [
        { text: 'Die Geschichte des alten Russland bestand unter anderem darin, dass es wegen seiner Rückständigkeit ständig geschlagen wurde.', evidence: true },
        { text: 'Wir sind hinter den fortgeschrittenen Ländern um 50 bis 100 Jahre zurückgeblieben.' },
        { text: 'Wir müssen diese Strecke in zehn Jahren durchlaufen.' },
        { text: 'Entweder wir schaffen das, oder man wird uns zermalmen.', evidence: true },
      ],
      solution: 'Frühere Niederlagen Russlands und die Drohung, zermalmt zu werden',
      explanation: 'Abstand und Frist nennen das Ziel. Die Drohung von außen steckt im Rückblick auf die Niederlagen und im Wort „zermalmen“.',
    }),
    'stalin-tempo',
  ],
  [
    'rueckstand-urteil',
    'Regierungen begründen harte Programme oft mit einer Notlage. Ein Sachurteil prüft, was die Begründung leisten kann und was nicht.',
    mc(
      'Stalin begründet 1931 das Tempo mit Rückstand und Kriegsgefahr. Welches Sachurteil über diese Begründung ist am besten abgewogen?',
      'Der Rückstand war real, erklärt aber nicht, warum gerade Zwang nötig gewesen sein soll.',
      [
        'Der Rückstand war zwar gering, die Kriegsgefahr aber so groß, dass Zwang unvermeidlich wurde.',
        'Der Rückstand war zwar real, die Drohung von außen belegt aber, dass nur Zwang helfen konnte.',
        'Das Tempo war zwar hart, die Rede zeigt aber, dass die Bauern es selbst gewollt hatten.',
      ],
      'Dass die Industrie zurücklag, ist gut belegt. Ob daraus Zwangskollektivierung folgt, ist eine eigene Frage, die die Rede nicht beantwortet.',
    ),
  ],
  [
    'schwindel-analyse',
    'Anfang 1930 wurden Millionen Höfe in kurzer Zeit in Kollektivbetriebe gezwungen, es kam zu Widerstand und Viehschlachtungen. Am 2. März 1930 erschien ein Artikel Stalins.',
    source({
      mode: 'text',
      question: 'Stalin, 2. März 1930 (die „Stimmungen“ meinen den Hang zum Zwang): Welche Sätze verurteilen Zwang, welche sorgen sich um den Bestand der Kollektivierung?',
      source: STALIN30,
      categories: ['gegen Zwang', 'Sorge ums Ziel'],
      segments: [
        { text: 'Wenn diese Stimmungen bei uns Bürgerrecht erhalten, so kann man nicht daran zweifeln, dass die Sache der Kolchosbewegung erheblich geschwächt und die Gefahr ihres Scheiterns real werden kann.', category: 'Sorge ums Ziel' },
        { text: 'Daraus folgt die Aufgabe unserer Presse: diese und ähnliche antileninistische Stimmungen systematisch zu entlarven.' },
        { text: 'Einige Tatsachen.' },
        { text: 'Die Erfolge unserer Kolchospolitik erklären sich unter anderem daraus, dass diese Politik auf der Freiwilligkeit der Kolchosbewegung beruht […].', category: 'gegen Zwang' },
        { text: 'Man darf Kolchosen nicht mit Gewalt einpflanzen. Das wäre dumm und reaktionär.', category: 'gegen Zwang' },
        { text: 'Die Kolchosbewegung muss sich auf die aktive Unterstützung der Hauptmassen der Bauernschaft stützen.', category: 'gegen Zwang' },
      ],
      solution: 'Gegen Zwang: Freiwilligkeit, keine Gewalt, Stützung auf die Bauern; Sorge ums Ziel: die Bewegung könnte geschwächt werden und scheitern',
      explanation: 'Stalin verurteilte die Gewalt, weil sie das Ziel gefährdete, und schob sie auf übereifrige Funktionäre. Die Kollektivierung wurde danach erneut und weithin unter Zwang durchgesetzt.',
    }),
    'schwindel',
  ],
  [
    'schwindel-kritik',
    'Quellen aus einer Diktatur sagen oft mehr über die Absicht der Führung als über die Wirklichkeit. Sie müssen am Kontext geprüft werden.',
    mc(
      'Stalin nennt 1930 die Kolchosbewegung freiwillig. Die Höfe waren zuvor vielfach unter Drohung zusammengelegt worden. Was folgt für den Quellenwert?',
      'Der Artikel belegt, wie die Führung Verantwortung nach unten abschob, nicht die Freiwilligkeit.',
      [
        'Er ist zwar parteiisch, belegt aber die Freiwilligkeit, weil der Parteiführer die Lage kannte.',
        'Er verurteilt zwar Gewalt, sagt als Zeugnis einer Diktatur aber nichts über deren Politik.',
        'Er rügt zwar nur Übereifer, belegt aber, dass die Führung die Kollektivierung aufgeben wollte.',
      ],
      'Auch eine unzuverlässige Selbstdarstellung ist Quelle: Sie zeigt Rechtfertigung und Taktik. Als Beleg für die Vorgänge auf den Dörfern taugt sie allein nicht.',
    ),
    'schwindel',
  ],
  [
    'aehren',
    'Im Sommer 1932, als vielerorts schon Hunger herrschte, verschärfte eine Verordnung den Schutz des Eigentums der Kolchosen. Im Volksmund hieß sie „Ährengesetz“.',
    source({
      mode: 'evidence',
      question: 'Verordnung vom 7. August 1932: Welche Stellen zeigen, wie hart die Strafe für Diebstahl von Kolchoseigentum ausfiel?',
      source: AEHREN,
      statement: 'Schon Diebstahl vom Feld konnte mit dem Tod oder langer Haft bestraft werden.',
      segments: [
        { text: '[…] das Eigentum der Kolchosen und Genossenschaften (die Ernte auf den Feldern, die gemeinschaftlichen Vorräte, das Vieh […]) ist in seiner Bedeutung dem staatlichen Eigentum gleichzustellen […].' },
        { text: 'Als Maßnahme der gerichtlichen Repression für Diebstahl von Kolchos- und Genossenschaftseigentum ist […] die Erschießung mit Einziehung des gesamten Vermögens anzuwenden […]', evidence: true },
        { text: '[…] mit Ersetzung bei mildernden Umständen durch Freiheitsentzug von nicht weniger als 10 Jahren mit Einziehung des gesamten Vermögens.', evidence: true },
        { text: 'Eine Amnestie ist auf Verbrecher, die wegen Diebstahls von Kolchos- und Genossenschaftseigentum verurteilt sind, nicht anzuwenden.' },
      ],
      solution: 'Erschießung, ersatzweise mindestens zehn Jahre Haft',
      explanation: 'Die Gleichstellung mit Staatseigentum und das Verbot der Amnestie ergänzen die Härte, die Strafhöhe nennen Erschießung und Mindesthaft.',
    }),
    'aehren',
  ],
  [
    'aehren-urteil',
    'Rechtsvorschriften zeigen, wie ein Staat gegenüber seiner Bevölkerung handeln will. Aus Wortlaut und Zeitpunkt lässt sich die Funktion erschließen.',
    multi(
      'Welche Schlüsse erlaubt die Verordnung vom August 1932 im Zusammenhang mit der Hungerzeit? Wähle alle gedeckten.',
      ['Der Staat stellte den Schutz der Ernte über die Not der Hungernden', 'Das Strafrecht diente dazu, den Zugriff auf Getreide durchzusetzen'],
      ['Die Härte sollte vor allem die Ernährung der Bauernfamilien sichern', 'Geschützt waren die Transporte, die Ernte auf den Feldern aber nicht', 'Bei mildernden Umständen blieb der Diebstahl ohne Strafe'],
      'Die Strafandrohung konnte Menschen treffen, die aus Hunger Ähren auflasen. Die Verordnung ging auf die Führung selbst zurück.',
    ),
    'aehren',
  ],
  [
    'planziele',
    'Der erste Fünfjahrplan setzte hohe Ziele, die Ende 1932 als vorzeitig erfüllt ausgegeben wurden. Die tatsächlichen Mengen lagen bei wichtigen Gütern darunter.',
    bars({
      question: 'Erfüllung 1932 (gerundet): Roheisen 6,2 von 10, Stahl 5,9 von 10,4, Kohle 64 von 75 Mio. t. Stelle dar, zu wie viel Prozent der Plan erfüllt wurde (gerundet auf 5).',
      categories: ['Roheisen', 'Stahl', 'Kohle'],
      yLabel: 'Prozent',
      yMax: 100,
      step: 5,
      data: [60, 55, 85],
      solution: 'Roheisen etwa 60 %, Stahl etwa 55 %, Kohle etwa 85 %',
      explanation: 'Die Industrie wuchs stark, verfehlte aber die eigenen Ziele, bei Stahl am deutlichsten. Die Erfolgsmeldung der Führung war Propaganda.',
    }),
    'plan',
  ],
  [
    'planziele-urteil',
    'Planwirtschaft bewertet sich selbst an Kennziffern. Historiker prüfen deshalb, was die Zahlen messen und was sie verschweigen.',
    classify(
      'Befund: Die sowjetische Stahlmenge wuchs zwischen 1928 und 1932 deutlich, blieb aber weit unter dem Plan. Was lässt sich damit belegen?',
      ['damit belegbar', 'so nicht belegt'],
      [
        ['Die Schwerindustrie ist gewachsen.', 0],
        ['Das Planziel wurde verfehlt.', 0],
        ['Die Versorgung mit Konsumgütern war gesichert.', 1],
        ['Die Arbeit in den neuen Werken war freiwillig.', 1],
        ['Die Bevölkerung trug das Tempo mit.', 1],
      ],
      'Wachstum und Planverfehlung schließen sich nicht aus. Über Konsum, Zwang und Zustimmung sagt eine Produktionszahl nichts.',
    ),
  ],
  [
    'planung',
    'In der sowjetischen Planwirtschaft legte die zentrale Führung Mengen für Betriebe fest. Preise steuerten die Produktion kaum.',
    cause(
      'Sowjetische Planwirtschaft um 1930: Verbinde jede Ursache mit ihrer Folge.',
      [
        ['Betriebe werden an Mengenzielen gemessen', 'Qualität und Sortiment treten zurück'],
        ['Investitionen fließen in die Schwerindustrie', 'Konsumgüter bleiben knapp'],
        ['Getreide wird für Städte und Export abgezogen', 'Auf den Dörfern fehlt es an Nahrung'],
        ['Schlechte Meldungen nach oben werden bestraft', 'Zahlen werden beschönigt'],
      ],
      'Die Steuerung von oben konnte Ressourcen bündeln, erzeugte aber Fehlanreize und Unwissen über die wirkliche Lage.',
    ),
  ],
  [
    'hunger-ursachen',
    '1932 und 1933 starben in der Sowjetunion Millionen Menschen an Hunger, besonders in der Ukraine und in Kasachstan. Schlechte Ernten allein erklären das nicht.',
    classify(
      'Hungersnot 1932/33: Ordne die Maßnahmen und Umstände ein.',
      ['politisch bewirkt', 'äußerer Umstand'],
      [
        ['Hohe Zwangsablieferungen trotz geringer Ernte', 0],
        ['Beschlagnahme von Lebensmitteln in Dörfern', 0],
        ['Verbot, aus Hungergebieten abzureisen', 0],
        ['Getreideexport während der Krise', 0],
        ['Ungünstiges Wetter im Jahr 1932', 1],
        ['Pflanzenkrankheiten auf den Feldern', 1],
      ],
      'Wetter und Krankheiten trugen zur schwachen Ernte bei. Die tödliche Zuspitzung geht auf Entscheidungen der Führung zurück.',
    ),
    'hunger',
  ],
  [
    'holodomor',
    'Der Deutsche Bundestag beschloss am 30. November 2022, aus heutiger Perspektive liege eine historisch-politische Einordnung des Holodomor als Völkermord nahe. In der Forschung wird darüber weiter diskutiert.',
    mc(
      'Historiker streiten, ob die Hungersnot gezielt gegen die Ukraine als Nation gerichtet war. Welche Frage muss geklärt werden, um das zu prüfen?',
      'Ob die Führung Maßnahmen bewusst gegen die Ukraine verschärfte.',
      [
        'Wie viele Menschen in der Ukraine insgesamt an Hunger starben.',
        'Ob in anderen Staaten zur selben Zeit auch Krisen herrschten.',
        'Ob die Ernte 1932 wegen Wetter und Pflanzenkrankheiten gering ausfiel.',
      ],
      'Der Völkermordbegriff verlangt die Absicht, eine Gruppe als solche zu zerstören. Dass Millionen durch die Politik der Führung starben, ist gut belegt; umstritten ist, wie weit diese Absicht reichte.',
    ),
    'hunger',
  ],
  [
    'vergleich-west',
    'Großbritannien und Deutschland industrialisierten sich über Jahrzehnte mit privaten Unternehmen. Die UdSSR wollte den Sprung in wenigen Jahren erzwingen.',
    match(
      'Industrialisierung im Vergleich: Ordne jedem Merkmal der UdSSR das Gegenstück im Westen des 19. Jahrhunderts zu.',
      [
        ['Staat setzt die Mengenziele', 'Märkte und Preise lenken die Investitionen'],
        ['Bauern werden in Kolchosen gezwungen', 'Agrarreformen und Abwanderung verlaufen über Generationen'],
        ['Schwerindustrie steht am Anfang', 'Textilgewerbe zählt zu den ersten Leitbranchen'],
        ['Unabhängige Gewerkschaften fehlen', 'Arbeiter erkämpfen nach und nach eigene Verbände'],
      ],
      'Der Staat kauft den Eigentümern ihre Fabriken ab',
      'Gemeinsam war die Verlagerung von Arbeit in die Industrie. Unterschiede lagen in Tempo, Steuerung und Zwang.',
    ),
  ],
  [
    'zeitstrahl',
    'Zwischen Revolution und Kriegsbeginn wechselte die sowjetische Wirtschaftspolitik mehrfach die Richtung. Jeder Kurswechsel traf vor allem die Landbevölkerung.',
    timeline({
      mode: 'place',
      axis: { min: 1915, max: 1945, tickStep: 5 },
      events: [
        { label: 'Neue Ökonomische Politik beginnt', year: 1921, tolerance: 1 },
        { label: 'Erster Fünfjahrplan startet', year: 1928, tolerance: 1 },
        { label: 'Zwangskollektivierung setzt ein', year: 1930, tolerance: 1 },
        { label: 'Hungersnot auf dem Höhepunkt', year: 1933, tolerance: 1 },
        { label: 'Neue Verfassung unter Stalin', year: 1936, tolerance: 1 },
      ],
      question: 'Sowjetunion: Ordne die Stationen der Zeit vom Ende des Bürgerkriegs bis zur Verfassung auf dem Zeitstrahl ein.',
      solution: '1921 NEP, 1928 Fünfjahrplan, 1930 Kollektivierung, 1933 Hunger, 1936 Verfassung',
      explanation: 'Auf die Lockerung der NEP folgten Plan und Zwangskollektivierung; die Hungersnot war deren Folge.',
    }),
  ],
  [
    'karte',
    'Die Hungersnot traf besonders Getreide- und Viehgebiete. Neue Industriezentren entstanden auch weit von den alten Zentren entfernt.',
    map({
      mode: 'select',
      map: 'welt',
      names: true,
      places: [
        { id: 'magnitogorsk', name: 'Magnitogorsk', lon: 59.05, lat: 53.41 },
        { id: 'kiew', name: 'Kiew', lon: 30.52, lat: 50.45 },
        { id: 'moskau', name: 'Moskau', lon: 37.62, lat: 55.75 },
        { id: 'leningrad', name: 'Leningrad', lon: 30.31, lat: 59.94 },
      ],
      targets: ['magnitogorsk'],
      question: 'Erster Fünfjahrplan: Tippe die neu am Ural errichtete Stahlstadt an.',
      solution: 'Magnitogorsk',
      explanation: 'Magnitogorsk am südlichen Ural wurde ab 1929 als Hüttenwerk samt Stadt aufgebaut, unter Einsatz auch von Zwangsarbeitern.',
    }),
  ],
  [
    'modernisierung',
    'Die Bewertung der Industrialisierung unter Stalin ist umstritten. Ein Werturteil muss seinen Maßstab offenlegen.',
    mc(
      'Maßstab: Achtung von Menschenleben und Rechten. Welches Werturteil über Stalins Industrialisierung ist damit folgerichtig begründet?',
      'Die Industriegewinne zählen zwar, rechtfertigen aber die Gewalt und den Hunger nicht.',
      [
        'Der Zwang war zwar hart, wird aber durch das deutliche Wachstum der Stahlmenge aufgewogen.',
        'Die Opfer waren zwar groß, angesichts des Rückstands aber als Preis vertretbar.',
        'Die Folgen waren zwar schwer, ein Urteil verbietet sich aber, weil man die Zeit nicht messen darf.',
      ],
      'Legt man Menschenrechte zugrunde, zählt nicht das Ergebnis allein. Aussagen, die auf Wachstum oder Zweck abstellen, wenden einen anderen Maßstab an.',
    ),
  ],
])

// ---------------------------------------------------------------------------
// A2.12  Theorie: Die Weltwirtschaftskrise und die Industriegesellschaft
// ---------------------------------------------------------------------------
const FDR33 = translated('Franklin D. Roosevelt', 'Antrittsrede als Präsident, 4. März', 1933, 'eigene Übersetzung aus dem Englischen nach presidency.ucsb.edu')
const NIRA = translated('Kongress der Vereinigten Staaten', 'National Industrial Recovery Act, Title I, Sec. 1', 1933, 'eigene Übersetzung aus dem Englischen nach National Archives')

const KRISE = topic('krise', ['National Archives: National Industrial Recovery Act (1933)', 'https://www.archives.gov/milestone-documents/national-industrial-recovery-act'], [
  [
    'ursachen',
    'Nach dem New Yorker Börsenkrach von 1929 weitete sich der Einbruch zur weltweiten Krise aus. Die Forschung nennt mehrere ineinandergreifende Ursachen.',
    cause(
      'Weltwirtschaftskrise ab 1929: Verbinde jede Ursache mit ihrer Folge.',
      [
        ['Aktien wurden auf Kredit gekauft und fallen plötzlich', 'Anleger müssen verkaufen und Banken verlieren Geld'],
        ['US-Kredite an Deutschland werden abgezogen', 'Betriebe und Banken in Deutschland fehlt Geld'],
        ['Staaten erhöhen Zölle und antworten auf Zölle anderer', 'Der Welthandel schrumpft'],
        ['Viele Menschen verlieren Einkommen', 'Die Nachfrage sinkt weiter'],
        ['Banken brechen zusammen und Sparer heben ihr Geld ab', 'Kredite werden knapp'],
      ],
      'Finanzsystem, Handel und Nachfrage verstärkten einander. Deshalb erklärt kein einzelner Auslöser das Ausmaß der Krise.',
    ),
    'ursachen',
  ],
  [
    'erklaerungen',
    'Ökonomen erklären die Tiefe der Krise verschieden. John Maynard Keynes betonte 1936 die fehlende Nachfrage, Milton Friedman und Anna Schwartz 1963 die Geldpolitik der US-Notenbank.',
    match(
      'Erklärungen der Weltwirtschaftskrise: Ordne jeder Position ihren Kern zu.',
      [
        ['Keynes, Allgemeine Theorie (1936)', 'Fehlende Gesamtnachfrage kann lange Unterbeschäftigung festschreiben'],
        ['Friedman und Schwartz (1963)', 'Die Notenbank ließ die Geldmenge stark schrumpfen'],
        ['Barry Eichengreen (1992)', 'Die Bindung an den Goldstandard band den Staaten die Hände'],
        ['Liberale Selbstheilungsidee der Zeit', 'Sinkende Löhne und Preise führen von selbst ins Gleichgewicht'],
      ],
      'Vor allem ein Mangel an Rohstoffen ließ die Industrie stillstehen',
      'Die Ansätze gewichten verschiedene Mechanismen. Daraus folgen auch verschiedene Gegenmittel: Ausgaben, Geldversorgung oder Abkehr vom Gold.',
    ),
    'theorien',
  ],
  [
    'gegenmittel',
    'Aus einer Erklärung der Krise folgt, was der Staat tun soll. In den frühen 1930er Jahren standen Sparkurs und Ausgabenprogramme gegeneinander.',
    classify(
      'Krisenpolitik um 1931 bis 1933: Entspricht die Maßnahme eher der Spar- und Deflationspolitik oder einer Politik, die die Nachfrage stützt?',
      ['Sparen und Senken', 'Nachfrage stützen'],
      [
        ['Gehälter im öffentlichen Dienst werden gekürzt', 0],
        ['Unterstützung für Arbeitslose wird gesenkt', 0],
        ['Steuern werden erhöht, um den Haushalt auszugleichen', 0],
        ['Der Staat finanziert große Bauvorhaben durch Kredite', 1],
        ['Ein Programm stellt Arbeitslose direkt für öffentliche Arbeiten ein', 1],
        ['Kleine Haus- und Hofbesitzer erhalten Schutz vor Zwangsversteigerung', 1],
      ],
      'Sparpolitik will Staatshaushalt und Währung sichern und senkt Einkommen. Nachfragepolitik nimmt Schulden in Kauf, um Kaufkraft zu erhalten.',
    ),
    'gegenmittel',
  ],
  [
    'fdr-aufgabe',
    'Franklin D. Roosevelt trat sein Amt mitten in der Bankenkrise an. In seiner Antrittsrede benannte er Ziele und Mittel.',
    source({
      mode: 'evidence',
      question: 'Roosevelt 1933: Welche Stellen kündigen an, dass der Staat selbst Menschen beschäftigen soll?',
      source: FDR33,
      statement: 'Der Staat soll Arbeit direkt schaffen und nicht nur auf den Markt warten.',
      segments: [
        { text: 'Unsere größte und wichtigste Aufgabe ist es, die Menschen in Arbeit zu bringen.' },
        { text: 'Sie ist kein unlösbares Problem, wenn wir sie klug und mutig angehen.' },
        { text: 'Sie kann zum Teil durch direkte Einstellung durch die Regierung selbst erfüllt werden, […].', evidence: true },
        { text: '[…] und zugleich durch diese Beschäftigung dringend benötigte Vorhaben ausführt, um die Nutzung unserer großen natürlichen Ressourcen anzuregen und neu zu ordnen.', evidence: true },
      ],
      solution: 'Direkte Einstellung durch die Regierung und Ausführung öffentlicher Vorhaben',
      explanation: 'Aufgabe und Zuversicht allein nennen noch keinen Weg. Den staatlichen Weg beschreiben die Aussagen zur Einstellung und zu den Vorhaben.',
    }),
    'fdr',
  ],
  [
    'fdr-ordnung',
    'Roosevelt verlangte außerdem Schutz gegen eine Rückkehr der Missstände, die er der alten Ordnung zuschrieb. Er sprach damit auch über Banken und Spekulanten.',
    source({
      mode: 'text',
      question: 'Roosevelt 1933: Welche Sätze nennen Regeln für das Geld- und Bankwesen, welche stellen mehr Macht für die Regierung in Aussicht?',
      source: FDR33,
      categories: ['Banken und Geld', 'Regierungsmacht'],
      segments: [
        { text: '[…] es muss eine strenge Aufsicht über alle Bank-, Kredit- und Anlagegeschäfte geben.', category: 'Banken und Geld' },
        { text: 'Die Spekulation mit dem Geld anderer Leute muss ein Ende haben, […].', category: 'Banken und Geld' },
        { text: 'Ich werde in Kürze einem neuen Kongress in einer Sondersitzung ausführliche Maßnahmen zu ihrer Erfüllung dringend nahelegen, […].' },
        { text: 'Sollte der Kongress jedoch keinen dieser beiden Wege [meine Maßnahmen oder eigene beschließen] gehen […], werde ich den Kongress um das eine verbleibende Mittel bitten, der Krise zu begegnen – weitreichende Exekutivvollmacht, um Krieg gegen den Notstand zu führen, […].', category: 'Regierungsmacht' },
      ],
      solution: 'Banken und Geld: Aufsicht und Ende der Spekulation; Regierungsmacht: Exekutivvollmacht gegen den Notstand',
      explanation: 'Roosevelt verband Regulierung mit der Ankündigung einer Krisenvollmacht. Diese wollte er erst verlangen, falls der Kongress nicht handelt; zunächst setzte er auf Gesetzesvorschläge.',
    }),
  ],
  [
    'nira',
    'Der National Industrial Recovery Act vom Juni 1933 sollte die Industrie neu ordnen. Sein erster Abschnitt benennt Notlage und Ziele.',
    source({
      mode: 'text',
      question: 'National Industrial Recovery Act 1933: Welche Ziele betreffen Arbeit und Einkommen, welche Zusammenarbeit und Wettbewerbsordnung?',
      source: NIRA,
      categories: ['Arbeit und Einkommen', 'Ordnung der Wirtschaft'],
      segments: [
        { text: '[…] durch die Förderung der Organisation der Industrie zum Zweck gemeinsamen Handelns der Wirtschaftsverbände, […].', category: 'Ordnung der Wirtschaft' },
        { text: '[…] unlautere Wettbewerbspraktiken zu beseitigen, […].', category: 'Ordnung der Wirtschaft' },
        { text: '[…] den Verbrauch von Industrie- und Agrarerzeugnissen durch Stärkung der Kaufkraft zu erhöhen, […].', category: 'Arbeit und Einkommen' },
        { text: '[…] die Arbeitslosigkeit zu verringern und zu lindern, […].', category: 'Arbeit und Einkommen' },
        { text: '[…] und die natürlichen Ressourcen zu schützen.' },
      ],
      solution: 'Ordnung: gemeinsames Handeln der Verbände, gegen unlauteren Wettbewerb; Arbeit: Kaufkraft stärken, Arbeitslosigkeit verringern',
      explanation: 'Der New Deal verband Nachfragepolitik mit Absprachen der Industrie unter staatlicher Aufsicht. Der Oberste Gerichtshof erklärte das Gesetz 1935 für verfassungswidrig.',
    }),
    'nira',
  ],
  [
    'nira-urteil',
    'Der New Deal ist bis heute umstritten. Die Arbeitslosigkeit sank, blieb aber in den USA bis zum Krieg hoch.',
    mc(
      'Befunde: In den USA sank die Arbeitslosigkeit ab 1933, lag aber 1938 noch hoch; 1935 entstand eine Sozialversicherung. Welches Urteil über den New Deal ist gedeckt?',
      'Er milderte Not und schuf Absicherung, beendete die Krise aber nicht allein.',
      [
        'Er führte zwar rasch zur Vollbeschäftigung zurück, schuf aber keine dauerhafte Absicherung.',
        'Er schuf zwar neue Einrichtungen, ersetzte aber die Marktwirtschaft durch zentrale Planung.',
        'Er ließ zwar die Arbeitslosigkeit sinken, blieb aber folgenlos, weil das Gericht ihn ganz aufhob.',
      ],
      'Sozialversicherung und Aufsicht blieben erhalten, die Wirtschaft blieb privat. Den Durchbruch zur Vollbeschäftigung brachte erst die Kriegswirtschaft.',
    ),
  ],
  [
    'arbeitslose',
    'In Deutschland waren 1932 im Jahresdurchschnitt rund 5,6 Millionen Menschen arbeitslos gemeldet, 1933 noch rund 4,8 Millionen. Die Regierung Hitler kam Ende Januar 1933 ins Amt.',
    mc(
      'Die Zahl der Arbeitslosen in Deutschland sank von 1932 auf 1933. Welcher Befund spricht dagegen, den Rückgang einfach der neuen Regierung zuzuschreiben?',
      'Das Tief der Konjunktur war schon Mitte 1932, also vor dem Regierungswechsel, erreicht.',
      [
        'Die neue Regierung ließ bereits 1933 Programme zur Arbeitsbeschaffung anlaufen.',
        'Die Zahl der Arbeitslosen lag 1933 noch immer weit über der Zahl von 1929.',
        'Die Regierung Brüning hatte bis 1932 Löhne und Staatsausgaben gekürzt.',
      ],
      'Wenn die Talsohle vor dem Januar 1933 lag, begann die Erholung nicht erst mit der neuen Regierung. Ihre Programme und später vor allem die Aufrüstung wirkten zusätzlich.',
    ),
    'arbeitslose',
  ],
  [
    'akzeptanz',
    'Massenarbeitslosigkeit veränderte das Bild der Industriegesellschaft. Die Antworten auf die Krise unterschieden sich politisch stark.',
    classify(
      'Krisenfolgen für das Vertrauen in die bestehende Ordnung: Ordne die Reaktion ein.',
      ['reformiert die Ordnung', 'verwirft die Ordnung'],
      [
        ['Die USA schaffen eine staatliche Alterssicherung und Bankaufsicht', 0],
        ['Schweden weitet unter einer sozialdemokratischen Regierung den Sozialstaat aus', 0],
        ['Großbritannien verlässt den Goldstandard und behält das Parlament', 0],
        ['Die NSDAP zerstört die Demokratie und verspricht „Arbeit und Brot“', 1],
        ['Kommunisten fordern, die kapitalistische Wirtschaft zu stürzen', 1],
      ],
      'Demokratien mit Reformfähigkeit konnten das System verändern, ohne es aufzugeben. In Deutschland nutzten Feinde der Demokratie die Krise.',
    ),
    'akzeptanz',
  ],
  [
    'zeitstrahl',
    'Vom Börsenkrach bis zur neuen Wirtschaftstheorie vergingen sieben Jahre. In dieser Zeit wechselten in mehreren Staaten die Regierungen und ihre Rezepte.',
    timeline({
      mode: 'place',
      axis: { min: 1928, max: 1938, tickStep: 2 },
      events: [
        { label: 'Börsenkrach in New York', year: 1929, tolerance: 0 },
        { label: 'Zusammenbruch der Danatbank', year: 1931, tolerance: 0 },
        { label: 'Roosevelts Amtsantritt', year: 1933, tolerance: 0 },
        { label: 'Social Security Act', year: 1935, tolerance: 0 },
        { label: 'Keynes’ Allgemeine Theorie', year: 1936, tolerance: 0 },
      ],
      question: 'Weltwirtschaftskrise: Ordne die Ereignisse dem richtigen Jahr zu.',
      solution: '1929 Börsenkrach, 1931 Bankenkrise, 1933 Roosevelt, 1935 Social Security, 1936 Keynes',
      explanation: 'Zwischen dem Börsenkrach und dem Höhepunkt der Bankenkrise lagen zwei Jahre; die Theorie, die Ausgaben begründete, erschien erst, als Programme schon liefen.',
    }),
  ],
  [
    'gold',
    'Unter dem Goldstandard war jede Währung an eine feste Goldmenge gebunden. Wer Kredite ausweiten wollte, riskierte den Abfluss von Gold.',
    mc(
      'Befund: Länder, die früh vom Gold abgingen, etwa Großbritannien 1931, erholten sich tendenziell eher. Was folgt für eine Erklärung der Krise?',
      'Die Währungsbindung gehört zu den Ursachen dafür, dass die Krise so lange dauerte.',
      [
        'Die Goldbindung war zwar lästig, für die Dauer der Krise aber ohne erkennbare Bedeutung.',
        'Der Ausstieg half zwar, beweist aber, dass das Gold die einzige Ursache der Krise war.',
        'Die Goldbindung traf zwar den Außenhandel, ließ aber die Kreditvergabe unberührt.',
      ],
      'Der Zusammenhang stützt die Deutung, dass die Bindung Spielräume nahm, beweist aber nicht, dass sie die einzige Ursache war.',
    ),
  ],
  [
    'vergleich-politik',
    'Deutschland und die USA standen Anfang der 1930er Jahre vor ähnlichen Problemen und wählten verschiedene Wege. Die Unterschiede betrafen Ausgaben, Aufsicht und das Verhältnis zum Parlament.',
    multi(
      'Welche Merkmale unterschieden Roosevelts Antwort 1933 von der Sparpolitik der Regierung Brüning (1930–1932)? Wähle alle zutreffenden.',
      ['Der Staat stellte Arbeitslose selbst für öffentliche Arbeiten ein', 'Der Staat schuf neue Aufsichtsregeln für die Banken'],
      ['Die Gehälter im öffentlichen Dienst wurden planmäßig gesenkt', 'Der Haushaltsausgleich hatte Vorrang vor neuen Ausgaben', 'Die Regierung regierte überwiegend mit Notverordnungen ohne Parlamentsmehrheit'],
      'Kürzungen und Notverordnungen prägten die Jahre Brünings. Der New Deal setzte auf Gesetze des Kongresses, Programme und Aufsicht.',
    ),
  ],
  [
    'befunde',
    'Erklärungen der Krise lassen sich an Befunden prüfen. Ein Befund passt zu einer Erklärung, ohne sie allein zu beweisen.',
    classify(
      'Zu welcher Erklärung passt der Befund am ehesten?',
      ['Nachfragemangel', 'Geld und Banken'],
      [
        ['Haushalte kaufen aus Angst vor Arbeitslosigkeit weniger ein', 0],
        ['Fabriken lassen Anlagen ungenutzt, obwohl Kredite billig sind', 0],
        ['Sinkende Löhne lassen den Absatz von Waren weiter zurückgehen', 0],
        ['Tausende Banken schließen, und die Geldmenge schrumpft', 1],
        ['Die Notenbank erhöht in der Krise die Zinsen', 1],
        ['Sparer horten Bargeld statt es bei Banken anzulegen', 1],
      ],
      'Die Befunde stützen jeweils eine Sichtweise. In der Wirklichkeit griffen Nachfrage und Geldversorgung ineinander.',
    ),
  ],
  [
    'maßstab',
    'Politische Maßnahmen lassen sich nach verschiedenen Maßstäben beurteilen. In der Krise um 1931 stritten Regierungen, Ökonomen und Parteien auch darüber, welcher zählen sollte.',
    match(
      'Sparpolitik oder Ausgaben in der Krise: Ordne jedem Maßstab das Urteil zu, das sich aus ihm ergibt.',
      [
        ['Schutz vor existenzieller Not', 'Kürzungen sind bedenklich, wenn sie zuerst die Ärmsten treffen'],
        ['Ausgeglichener Staatshaushalt', 'Bei sinkenden Einnahmen müssen auch die Ausgaben sinken'],
        ['Stabiler Wert des Geldes', 'Programme aus der Notenpresse bergen Inflationsgefahr'],
        ['Möglichst viel Beschäftigung', 'Aufträge des Staates sind auch auf Kredit vertretbar'],
      ],
      'Höhere Zölle sind richtig, weil sie den Welthandel beleben',
      'Dieselbe Maßnahme fällt je nach Maßstab anders aus. Ein Werturteil muss deshalb offenlegen, woran es misst.',
    ),
  ],
])

// ---------------------------------------------------------------------------
// A2.13  Erinnerung: das „Wirtschaftswunder“ 1948 bis 1966
// ---------------------------------------------------------------------------
const GG = (art: string) => original('Parlamentarischer Rat', 'Grundgesetz für die Bundesrepublik Deutschland', 1949, `${art}, nach gesetze-im-internet.de`)
const LAG = original('Deutscher Bundestag', 'Gesetz über den Lastenausgleich, Präambel', 1952, 'nach gesetze-im-internet.de')

const WIEDERAUFBAU = topic('wunder', ['gesetze-im-internet.de: Grundgesetz und Lastenausgleichsgesetz', 'https://www.gesetze-im-internet.de/gg/art_14.html'], [
  [
    'eigentum',
    'Das Grundgesetz von 1949 legte keine Wirtschaftsordnung ausdrücklich fest. Es schützt Eigentum und eröffnet zugleich Grenzen.',
    source({
      mode: 'text',
      question: 'Grundgesetz 1949, Artikel 14 und 15: Welche Sätze schützen das Eigentum, welche erlauben, es zu begrenzen oder zu überführen?',
      source: GG('Art. 14 und 15'),
      categories: ['Schutz', 'Grenze'],
      segments: [
        { text: 'Das Eigentum und das Erbrecht werden gewährleistet.', category: 'Schutz' },
        { text: 'Eigentum verpflichtet. Sein Gebrauch soll zugleich dem Wohle der Allgemeinheit dienen.', category: 'Grenze' },
        { text: 'Sie darf nur durch Gesetz oder auf Grund eines Gesetzes erfolgen, das Art und Ausmaß der Entschädigung regelt.', category: 'Schutz' },
        { text: 'Grund und Boden, Naturschätze und Produktionsmittel können zum Zwecke der Vergesellschaftung durch ein Gesetz, das Art und Ausmaß der Entschädigung regelt, in Gemeineigentum oder in andere Formen der Gemeinwirtschaft überführt werden.', category: 'Grenze' },
        { text: 'Für die Entschädigung gilt Artikel 14 Abs. 3 Satz 3 und 4 entsprechend.' },
      ],
      solution: 'Schutz: Gewährleistung und Enteignung nur durch Gesetz mit Entschädigung; Grenze: Sozialbindung und Vergesellschaftung',
      explanation: 'Die Verfassung ließ Raum für eine Marktwirtschaft und auch für gemeinwirtschaftliche Formen. Die Richtung entschieden Mehrheiten und Gesetze.',
    }),
    'eigentum',
  ],
  [
    'lastenausgleich',
    'Millionen Menschen hatten durch Krieg, Flucht und Vertreibung ihren Besitz verloren. Das Lastenausgleichsgesetz von 1952 sollte Verluste teilweise verteilen.',
    source({
      mode: 'evidence',
      question: 'Lastenausgleichsgesetz 1952: Welche Stellen zeigen, dass der Ausgleich nicht in beliebiger Höhe versprochen wurde?',
      source: LAG,
      statement: 'Der Ausgleich sollte gerecht sein, aber wirtschaftlich tragbar bleiben.',
      segments: [
        { text: 'In Anerkennung des Anspruchs der durch den Krieg und seine Folgen besonders betroffenen Bevölkerungsteile […]' },
        { text: '[…] auf einen die Grundsätze der sozialen Gerechtigkeit und die volkswirtschaftlichen Möglichkeiten berücksichtigenden Ausgleich von Lasten […]', evidence: true },
        { text: '[…] und auf die zur Eingliederung der Geschädigten notwendige Hilfe […]' },
      ],
      solution: 'Berücksichtigung der volkswirtschaftlichen Möglichkeiten neben der sozialen Gerechtigkeit',
      explanation: 'Der Anspruch wird anerkannt und auf Eingliederung bezogen. Die Begrenzung liegt im Hinweis auf die Möglichkeiten der Volkswirtschaft.',
    }),
    'lasten',
  ],
  [
    'wiederaufbau',
    'Der Wirtschaftshistoriker Werner Abelshauser hat darauf hingewiesen, dass 1945 viele Fabriken beschädigt, aber nicht völlig zerstört waren. Auch viele ausgebildete Arbeitskräfte standen nach dem Krieg bereit.',
    mc(
      'Nach der These der Rekonstruktion wuchs die Wirtschaft in den 1950er Jahren auch deshalb schnell, weil sie nachholte. Welcher Befund stützt das am besten?',
      'Anlagevermögen und Fachkräfte waren 1948 trotz der Schäden reichlich vorhanden.',
      [
        'Die Preise wurden nach der Währungsreform teilweise wieder freigegeben.',
        'Die Exporte nahmen nach dem Ausbruch des Koreakriegs deutlich zu.',
        'Die Regierung Adenauer gewann 1953 die Bundestagswahl deutlich.',
      ],
      'Wenn Maschinen und Wissen vorhanden sind, kann die Produktion nach Behebung von Engpässen rasch steigen. Preise, Exporte und Wahlen stützen andere Erklärungen oder andere Fragen.',
    ),
    'rekonstruktion',
  ],
  [
    'erklaerungen',
    'Für das Wachstum der 1950er Jahre werden verschiedene Ursachen genannt. Sie schließen sich nicht aus.',
    match(
      'Wirtschaftswachstum der 1950er Jahre: Ordne jedem Befund die Erklärung zu, die er am ehesten stützt.',
      [
        ['Zahlreiche Vertriebene und Geflüchtete kommen als Arbeitskräfte', 'Großes Angebot an Arbeitskräften'],
        ['Weltweit steigt die Nachfrage nach Investitionsgütern', 'Gunst der Weltkonjunktur'],
        ['Preise werden nach 1948 schrittweise freigegeben', 'Ordnungspolitische Weichenstellung'],
        ['Reparaturen an erhaltenen Anlagen steigern rasch die Leistung', 'Rekonstruktion nach Kriegsschäden'],
      ],
      'Staatliche Mengenplanung nach sowjetischem Muster',
      'Die Befunde ordnen sich verschiedenen Erklärungen zu. Ein historisches Urteil gewichtet sie, statt eine einzige herauszugreifen.',
    ),
    'rekonstruktion',
  ],
  [
    'arbeitslosigkeit',
    'Die Arbeitslosenquote fiel im Westen von 11 Prozent (1950) auf 1,3 Prozent (1960). Bald fehlten in vielen Branchen Arbeitskräfte.',
    cause(
      'Vollbeschäftigung in der Bundesrepublik: Verbinde jede Ursache mit ihrer Folge.',
      [
        ['Betriebe finden kaum noch freie Arbeitskräfte', 'Die Bundesrepublik schließt Anwerbeabkommen, etwa mit Italien und der Türkei'],
        ['Gewerkschaften verhandeln aus einer Position der Stärke', 'Die Tariflöhne steigen deutlich'],
        ['Die Kaufkraft der Beschäftigten wächst', 'Haushalte kaufen mehr langlebige Konsumgüter'],
        ['Die Wochenarbeitszeit sinkt', 'Freizeit und Urlaubsreisen nehmen zu'],
      ],
      'Vollbeschäftigung veränderte Arbeitsmarkt, Löhne und Lebensweise. Die Rentenreform von 1957 band zudem Renten an die Löhne.',
    ),
    'vollbeschaeftigung',
  ],
  [
    'erhard',
    'Ludwig Erhard war von 1949 bis 1963 Bundeswirtschaftsminister. 1957 erschien sein Buch „Wohlstand für alle“, im selben Jahr beschloss der Bundestag das Gesetz gegen Wettbewerbsbeschränkungen.',
    source({
      mode: 'text',
      question: 'Ludwig Erhard 1957: Welche Sätze weisen dem Staat eine Aufgabe zu, welche grenzen sein Konzept von anderen Wirtschaftsvorstellungen ab?',
      source: original('Ludwig Erhard', 'Wohlstand für alle', 1957, 'Düsseldorf 1957, S. 9–12, nach German History in Documents and Images, ghdi:document-4599'),
      categories: ['Staatsaufgabe', 'Abgrenzung'],
      segments: [
        { text: 'Es ist darum eine der wichtigsten Aufgaben des auf einer freiheitlichen Gesellschaftsordnung beruhenden Staates, die Erhaltung des freien Wettbewerbs sicherzustellen.', category: 'Staatsaufgabe' },
        { text: '[…] daß ein auf Verbot gegründetes Kartellgesetz als das unentbehrliche wirtschaftliche Grundgesetz zu gelten hat.', category: 'Staatsaufgabe' },
        { text: 'Wohlstand für alle und Wohlstand durch Wettbewerb gehören untrennbar zusammen; […]' },
        { text: 'Diese wenigen Andeutungen zeigen bereits den fundamentalen Unterschied zwischen der sozialen Marktwirtschaft und der liberalistischen Wirtschaft alter Prägung.', category: 'Abgrenzung' },
        { text: 'Unternehmer, die unter Hinweis auf neuzeitliche wirtschaftliche Entwicklungstendenzen Kartelle fordern zu können glauben, stellen sich mit jenen Sozialdemokraten auf eine geistige Ebene, die aus der Automation auf die Notwendigkeit einer staatlichen Planwirtschaft schließen.', category: 'Abgrenzung' },
      ],
      solution: 'Staatsaufgabe: Wettbewerb sichern, Kartellverbot; Abgrenzung: von der liberalistischen Wirtschaft und von staatlicher Planwirtschaft',
      explanation: 'Erhard grenzt nach zwei Seiten ab: Der Staat soll die Betriebe nicht planen, den Wettbewerb aber gegen private Macht schützen. Das unterscheidet sein Konzept vom bloßen Gewährenlassen.',
    }),
    'soziale-marktwirtschaft',
  ],
  [
    'ordnungen',
    'Nach 1945 wurde in Deutschland über die künftige Wirtschaftsordnung gestritten. Die Modelle unterscheiden sich darin, wer entscheidet und welche Regeln der Staat setzt.',
    classify(
      'Wirtschaftsordnungen im Vergleich: Ordne jede Regelung dem Modell zu, zu dem sie am besten passt.',
      ['freier Markt', 'soziale Marktwirtschaft', 'Zentralplanung'],
      [
        ['Kartelle gelten als zulässige Verträge zwischen freien Unternehmen.', 0],
        ['Vorsorge für Alter und Krankheit bleibt jedem selbst überlassen.', 0],
        ['Ein Gesetz von 1957 verbietet Preisabsprachen grundsätzlich.', 1],
        ['1948 werden viele Preise frei, Mieten und einige Lebensmittel bleiben gebunden.', 1],
        ['Eine Behörde gibt jedem Betrieb die Produktionsmengen vor.', 2],
        ['Preise werden staatlich festgesetzt und im Plan verrechnet.', 2],
      ],
      'Die Soziale Marktwirtschaft lässt Preise am Markt entstehen, setzt aber Regeln für den Wettbewerb und schützt, wo der Markt allein soziale Härten erzeugen würde.',
    ),
    'ordnungsmodelle',
  ],
  [
    'leitsaetze',
    'Die CDU der britischen Zone beschloss 1947 in Ahlen ein Wirtschaftsprogramm. Im Juli 1949, kurz vor der ersten Bundestagswahl, legte die Union in Düsseldorf neue Leitsätze vor.',
    source({
      mode: 'text',
      question: 'CDU 1947 und 1949: Welche Sätze wenden sich gegen die frühere freie Wirtschaft, welche verlangen Gemeinwirtschaft oder Gemeineigentum, welche lehnen Planwirtschaft ab?',
      source: original('CDU der britischen Zone', 'Ahlener Programm', 1947, 'Februar 1947, nach German History in Documents and Images'),
      categories: ['gegen freie Wirtschaft', 'Gemeinwirtschaft', 'gegen Planung'],
      segments: [
        { text: 'Das kapitalistische Wirtschaftssystem ist den staatlichen und sozialen Lebensinteressen des deutschen Volkes nicht gerecht geworden.', category: 'gegen freie Wirtschaft' },
        { text: 'Wir fordern die Vergesellschaftung der Bergwerke.', category: 'Gemeinwirtschaft' },
      ],
      second: {
        source: original('CDU', 'Düsseldorfer Leitsätze', 1949, '15. Juli 1949, nach German History in Documents and Images'),
        segments: [
          { text: 'Die „soziale Marktwirtschaft“ steht im scharfen Gegensatz zum System der Planwirtschaft, die wir ablehnen, […].', category: 'gegen Planung' },
          { text: 'Die „soziale Marktwirtschaft“ steht aber auch im Gegensatz zur sogenannten „freien Wirtschaft“ liberalistischer Prägung.', category: 'gegen freie Wirtschaft' },
          { text: 'Die Bildung von Löhnen und die Festsetzung von Arbeitsbedingungen muß dem Tarifvertragssystem überlassen sein.' },
        ],
      },
      solution: 'Gegen die freie Wirtschaft: Urteil über den Kapitalismus (1947) und Gegensatz zur „freien Wirtschaft“ (1949); Gemeinwirtschaft: Vergesellschaftung der Bergwerke; gegen Planung: Ablehnung der Planwirtschaft',
      explanation: 'Beide Texte kritisieren eine ungebundene Wirtschaft. 1947 antwortet die CDU darauf auch mit Vergesellschaftung, 1949 mit Wettbewerb und der Absage an Planung. Die Leitsätze erklären zugleich, einzelne Grundsätze von Ahlen weiterzuführen.',
    }),
    'ordnungsstreit',
  ],
  [
    'ausgeblendet',
    'Das Bild vom Wunder hebt Leistung und Aufstieg hervor. Manche Gruppen kommen darin kaum vor.',
    multi(
      'Welche Befunde stellen die Erzählung vom Aufstieg aller in Frage? Wähle alle zutreffenden.',
      ['Viele ausländische Arbeiter erledigten gering bezahlte und schwere Arbeiten', 'Frauen verdienten für vergleichbare Arbeit häufig deutlich weniger'],
      ['Die Zahl der privaten Personenwagen wuchs in diesen Jahren sehr stark', 'Die Arbeitslosenquote lag im Jahr 1960 nur noch bei etwa 1 Prozent', 'Die Löhne stiegen im Durchschnitt der Beschäftigten deutlich an'],
      'Durchschnittswerte verdecken Unterschiede. Wer die Erzählung prüft, fragt nach Gruppen, deren Lage sich anders entwickelte.',
    ),
    'erzaehlung',
  ],
  [
    'ost-west',
    'Die beiden deutschen Staaten entwickelten sich in verschiedenen Wirtschaftsordnungen. Ein Vergleich braucht gleiche Fragen an beide.',
    classify(
      'Deutschland um 1955: Ordne die Merkmale den beiden Staaten zu.',
      ['Bundesrepublik', 'DDR'],
      [
        ['Preise bilden sich überwiegend am Markt', 0],
        ['Gewerkschaften verhandeln Tarife unabhängig vom Staat', 0],
        ['Fünfjahrpläne geben Betrieben Mengenziele vor', 1],
        ['Größere Industriebetriebe sind volkseigen', 1],
        ['Sehr viele Menschen wandern in den anderen Staat ab', 1],
        ['Reparationen an die Sowjetunion haben den Aufbau schwer belastet', 1],
      ],
      'Der Vergleich zeigt, dass Ausgangslage und Ordnung zusammenwirkten. Die DDR trug schwerere Reparationslasten.',
    ),
  ],
  [
    'selbstbild',
    'Die Politikwissenschaftler Gabriel Almond und Sidney Verba ließen 1959 Menschen in fünf Ländern befragen, darunter in der Bundesrepublik. Untersucht wurde, wie sie zu ihrem Staat standen.',
    mc(
      'Befund der Befragung von 1959: Westdeutsche zeigten wenig Stolz auf ihre politischen Einrichtungen und beurteilten den Staat vor allem nach seinen wirtschaftlichen Leistungen. Welche Deutung ist am besten gedeckt?',
      'Die Zustimmung stützte sich 1959 stark auf Leistungen; eigenen Rückhalt musste die Demokratie noch gewinnen.',
      [
        'Die Befragten schätzten zwar die Leistungen, wollten aber deshalb die Demokratie wieder abschaffen.',
        'Die Befragten achteten zwar auf die Wirtschaft, belegen damit aber, dass die NS-Zeit aufgearbeitet war.',
        'Der Stolz auf die Einrichtungen war zwar gering, die Demokratie war aber schon fest verankert.',
      ],
      'Wenig Stolz auf politische Einrichtungen ist noch keine Ablehnung, aber auch kein Beleg für feste Verankerung. Über die NS-Zeit sagt die Antwort nichts.',
    ),
    'selbstbild',
  ],
  [
    'sozialstaat',
    'Artikel 20 des Grundgesetzes nennt die Bundesrepublik einen demokratischen und sozialen Bundesstaat. Der Wohlstand erlaubte neue Leistungen.',
    mc(
      'Die Rentenreform von 1957 koppelte die Renten an die Entwicklung der Löhne. Was war die Folge?',
      'Rentner nahmen am Wachstum teil, und die Kosten hingen an künftigen Beitragszahlern.',
      [
        'Die Renten waren damit gegen Veränderungen von Beschäftigung und Altersaufbau abgesichert.',
        'Die Vorsorge wurde weitgehend auf private Ersparnisse und Kapitalmärkte verlagert.',
        'Die Renten sollten allein aus den Zinsen eines großen Kapitalstocks gezahlt werden.',
      ],
      'Die dynamische Rente beruht auf der Umlage: Die Erwerbstätigen finanzieren die laufenden Renten. Das verteilt Wachstum, hängt aber von Beschäftigung und Altersaufbau ab.',
    ),
    'sozialstaat',
  ],
  [
    'stabilitaet',
    'Im Winter 1966/67 kam die erste spürbare Rezession. 1967 beschloss der Bundestag ein neues Gesetz zur Steuerung der Wirtschaft.',
    source({
      mode: 'evidence',
      question: 'Stabilitätsgesetz 1967, § 1: Welche Stellen zeigen, dass die staatliche Steuerung die Marktwirtschaft nicht ablösen sollte?',
      source: original('Deutscher Bundestag', 'Gesetz zur Förderung der Stabilität und des Wachstums der Wirtschaft, § 1', 1967, 'nach gesetze-im-internet.de'),
      statement: 'Der Staat soll steuern, ohne die Marktordnung aufzugeben.',
      segments: [
        { text: 'Bund und Länder haben bei ihren wirtschafts- und finanzpolitischen Maßnahmen die Erfordernisse des gesamtwirtschaftlichen Gleichgewichts zu beachten.' },
        { text: 'Die Maßnahmen sind so zu treffen, daß sie im Rahmen der marktwirtschaftlichen Ordnung […]', evidence: true },
        { text: '[…] gleichzeitig zur Stabilität des Preisniveaus, zu einem hohen Beschäftigungsstand und außenwirtschaftlichem Gleichgewicht bei stetigem und angemessenem Wirtschaftswachstum beitragen.' },
      ],
      solution: '„im Rahmen der marktwirtschaftlichen Ordnung“',
      explanation: 'Die übrigen Stellen nennen Aufgabe und Ziele. Die Bindung an die Marktordnung steht in der Einschränkung zum Rahmen.',
    }),
    'stabilitaet',
  ],
  [
    'zeitstrahl',
    'Zwischen Währungsreform und erster Rezession lagen knapp zwei Jahrzehnte starken Wachstums. In dieser Zeit veränderten sich Arbeitsmarkt und Sozialordnung.',
    timeline({
      mode: 'place',
      axis: { min: 1945, max: 1970, tickStep: 5 },
      events: [
        { label: 'Währungsreform im Westen', year: 1948, tolerance: 0 },
        { label: 'Lastenausgleichsgesetz', year: 1952, tolerance: 1 },
        { label: 'Anwerbeabkommen mit Italien', year: 1955, tolerance: 1 },
        { label: 'Große Rentenreform', year: 1957, tolerance: 1 },
        { label: 'Anwerbeabkommen mit der Türkei', year: 1961, tolerance: 1 },
        { label: 'Stabilitätsgesetz', year: 1967, tolerance: 1 },
      ],
      question: 'Bundesrepublik 1948 bis 1967: Ordne die Stationen auf dem Zeitstrahl ein.',
      solution: '1948 Währung, 1952 Lastenausgleich, 1955 Italien, 1957 Rente, 1961 Türkei, 1967 Stabilitätsgesetz',
      explanation: 'Die Anwerbung folgte dem Arbeitskräftemangel, das Stabilitätsgesetz der ersten Rezession.',
    }),
  ],
  [
    'begriff',
    'Der Ausdruck „Wirtschaftswunder“ wurde zum Schlagwort. Ob er ein Ereignis erklärt oder nur benennt, ist eine Frage der Deutung.',
    classify(
      '„Wirtschaftswunder“: Welche Aussagen erklären den Aufschwung, welche benennen oder bewerten ihn nur?',
      ['erklärt', 'benennt oder bewertet'],
      [
        ['Vorhandene Anlagen ließen sich nach Behebung von Engpässen nutzen.', 0],
        ['Ein großes Angebot an Arbeitskräften hielt die Kosten niedrig.', 0],
        ['Die Weltnachfrage nach Maschinen stieg stark an.', 0],
        ['Das war ein echtes Wunder.', 1],
        ['Deutschland ist wieder wer.', 1],
        ['Eine einzigartige Leistung der Nation.', 1],
      ],
      'Erklärungen nennen Bedingungen, die man prüfen kann. Schlagworte drücken Staunen oder Stolz aus.',
    ),
  ],
  [
    'urteil',
    'Ein Sachurteil über das Wachstum verbindet Befunde und ihre Grenzen. Es hält Durchschnitt und Verteilung auseinander.',
    classify(
      'Befunde zu den 1950er Jahren: Löhne und Konsum stiegen stark; Vertriebene, Zugewanderte und Frauen profitierten ungleich. Welche Urteile sind damit gedeckt?',
      ['gedeckt', 'nicht gedeckt'],
      [
        ['Der Wohlstand wuchs breit, die Anteile daran blieben verschieden.', 0],
        ['Ein steigender Durchschnitt sagt wenig über einzelne Gruppen.', 0],
        ['Die verschiedenen Gruppen gewannen in ähnlichem Umfang.', 1],
        ['Wegen der Ungleichheit kann man nicht von Wohlstandsgewinn sprechen.', 1],
        ['Die Unterschiede entstanden erst nach dem Ende des Booms.', 1],
      ],
      'Beide Befunde gehören zusammen: Der Durchschnitt stieg, die Verteilung war ungleich. Ein Urteil darf keinen der beiden weglassen.',
    ),
  ],
])

// ---------------------------------------------------------------------------
// A2.14  Die 1970er Jahre: Ölkrisen, Strukturwandel, Arbeitslosigkeit
// ---------------------------------------------------------------------------
const BESCHFG = original('Deutscher Bundestag', 'Beschäftigungsförderungsgesetz, Artikel 1 § 1', 1985, 'Wortlaut nach Beschlussempfehlung, BT-Drucksache 10/3206; BGBl. 1985 I S. 710')
const BERICHT85 = original('Ausschuss für Arbeit und Sozialordnung des Deutschen Bundestages', 'Bericht zum Entwurf eines Beschäftigungsförderungsgesetzes', 1985, 'BT-Drucksache 10/3206')

const BRUCH = topic('bruch', ['Statistisches Bundesamt: Lange Reihen zum Arbeitsmarkt', 'https://www.destatis.de/DE/Themen/Wirtschaft/Konjunkturindikatoren/Lange-Reihen/Arbeitsmarkt/lrarb003ga.html'], [
  [
    'oelkrise',
    'Im Oktober 1973 drosselten arabische Förderländer die Ölmengen und erhöhten die Preise. Die Bundesrepublik war stark auf Ölimporte angewiesen.',
    cause(
      'Erste Ölkrise 1973/74: Verbinde jede Ursache mit ihrer Folge.',
      [
        ['Der Ölpreis vervielfacht sich binnen kurzer Zeit', 'Heizen, Verkehr und Produktion werden teurer'],
        ['Die Regierung will Treibstoff sparen', 'An mehreren Sonntagen gilt Fahrverbot für private Autos'],
        ['Höhere Kosten werden in die Preise weitergegeben', 'Die Inflation steigt'],
        ['Verbraucher müssen mehr für Energie ausgeben', 'Die Nachfrage nach anderen Gütern sinkt'],
      ],
      'Der Preisschock traf Preise und Nachfrage zugleich. Die Folge war ein Nebeneinander von Inflation und Stockung.',
    ),
    'oel',
  ],
  [
    'stagflation',
    'Nach 1973 stiegen in vielen westlichen Staaten Preise und Arbeitslosigkeit zugleich. Ökonomen nannten das Stagflation.',
    mc(
      'Warum stellte Stagflation die bis dahin verbreitete Nachfragesteuerung vor ein Problem?',
      'Höhere Staatsausgaben gegen Arbeitslosigkeit drohten die Inflation weiter anzutreiben.',
      [
        'Die Inflation ging zurück, sobald die Arbeitslosigkeit zu steigen begann.',
        'Das Stabilitätsgesetz verbot dem Bund seit 1967, Kredite in der Krise aufzunehmen.',
        'Die Arbeitslosigkeit sank, weil steigende Preise sofort mehr Stellen schufen.',
      ],
      'Nachfragepolitik hatte ein Werkzeug gegen Flaute und eines gegen Überhitzung. Traten beide Übel zugleich auf, arbeiteten die Mittel gegeneinander.',
    ),
    'stagflation',
  ],
  [
    'arbeitslosigkeit',
    'Die Arbeitslosenquote im Westen lag 1973 bei 1,2 Prozent, 1975 bei 4,7 Prozent und 1983 bei 9,1 Prozent. Nach den Ölkrisen ging sie in Aufschwüngen nur teilweise zurück.',
    classify(
      'Massenarbeitslosigkeit nach 1973: Ist die Ursache eher konjunkturell (Auftragsflaute) oder strukturell (Wandel von Branchen, Technik, Qualifikation)?',
      ['konjunkturell', 'strukturell'],
      [
        ['Nach dem Preisschock bestellen Kunden weniger', 0],
        ['Exporte gehen in einer weltweiten Rezession zurück', 0],
        ['Werften und Zechen verlieren gegen ausländische Konkurrenz', 1],
        ['Elektronik ersetzt Arbeitsplätze in der Fertigung', 1],
        ['Neue Stellen verlangen Ausbildungen, die vielen fehlen', 1],
      ],
      'Konjunkturelle Ursachen vergehen mit dem Aufschwung, strukturelle bleiben. Das erklärt, warum die Arbeitslosigkeit von Krise zu Krise höher blieb.',
    ),
    'struktur',
  ],
  [
    'sektoren',
    'Die Verteilung der Erwerbstätigen auf die drei Wirtschaftssektoren verschob sich in der Bundesrepublik deutlich. Die Angaben stammen aus der amtlichen Erwerbstätigenrechnung.',
    bars({
      question: 'Anteile der Erwerbstätigen: 1970 Land 8, Industrie 47, Dienste 45 Prozent; 1985 Land 4, Industrie 38, Dienste 58 Prozent (gerundet). Stelle die Größe der Veränderung in Prozentpunkten dar.',
      categories: ['Land', 'Industrie', 'Dienste'],
      yLabel: 'Punkte',
      yMax: 14,
      step: 1,
      data: [4, 9, 13],
      solution: 'Land 4, Industrie 9, Dienste 13 Punkte',
      explanation: 'Land und Industrie verloren Anteile, die Dienstleistungen gewannen, was beide zusammen abgaben. Die Bundesrepublik wurde zur Dienstleistungsgesellschaft.',
    }),
    'sektoren',
  ],
  [
    'montan',
    'Kohle und Stahl hatten den Wiederaufbau getragen. Seit den späten 1950er Jahren und verstärkt in den 1970ern gerieten sie unter Druck.',
    map({
      mode: 'select',
      map: 'mitteleuropa',
      names: true,
      places: [
        { id: 'essen', name: 'Essen', lon: 7.01, lat: 51.46 },
        { id: 'saarbruecken', name: 'Saarbrücken', lon: 7.0, lat: 49.23 },
        { id: 'stuttgart', name: 'Stuttgart', lon: 9.18, lat: 48.78 },
        'muenchen',
        'berlin',
      ],
      targets: ['essen', 'saarbruecken'],
      question: 'Strukturkrise um 1975: Tippe die beiden Orte an, die in alten Kohle- und Stahlregionen liegen.',
      solution: 'Essen (Ruhrgebiet) und Saarbrücken (Saarland)',
      explanation: 'Ruhrgebiet und Saarland hingen stark an Kohle und Stahl. Süddeutsche Standorte mit Fahrzeugbau und Elektrotechnik waren weniger betroffen.',
    }),
    'montan',
  ],
  [
    'befristung',
    'Angesichts anhaltender Arbeitslosigkeit änderte die Regierung 1985 das Arbeitsrecht. Befristete Verträge sollten leichter möglich werden.',
    source({
      mode: 'evidence',
      question: 'Beschäftigungsförderungsgesetz 1985: Welche Stellen zeigen, dass die Erleichterung nur vorübergehend und begrenzt gelten sollte?',
      source: BESCHFG,
      statement: 'Die neue Regelung war zeitlich und in der Dauer beschränkt.',
      segments: [
        { text: 'Vom 1. Mai 1985 bis zum 1. Januar 1990 ist es zulässig, […]', evidence: true },
        { text: '[…] die einmalige Befristung des Arbeitsvertrages bis zur Dauer von achtzehn Monaten zu vereinbaren, wenn', evidence: true },
        { text: '1. der Arbeitnehmer neu eingestellt wird oder' },
        { text: '2. der Arbeitnehmer im unmittelbaren Anschluß an die Berufsausbildung nur vorübergehend weiterbeschäftigt werden kann, weil kein Arbeitsplatz für einen unbefristet einzustellenden Arbeitnehmer zur Verfügung steht.' },
      ],
      solution: 'Der Zeitraum 1985 bis 1990 und die Höchstdauer von achtzehn Monaten bei einmaliger Befristung',
      explanation: 'Die Fälle legen fest, wer befristet eingestellt werden darf. Die zeitliche und inhaltliche Grenze steckt in Zeitraum, Einmaligkeit und Höchstdauer.',
    }),
    'befristung',
  ],
  [
    'begruendung',
    'Der zuständige Bundestagsausschuss erläuterte das Gesetz in seinem Bericht. Die Gewerkschaften lehnten die Neuerung ab.',
    source({
      mode: 'text',
      question: 'Ausschussbericht 1985: Welche Sätze nennen Ziel und Erwartung, welche begründen die Befristung der Regelung?',
      source: BERICHT85,
      categories: ['Ziel und Erwartung', 'Befristung'],
      segments: [
        { text: 'Der Gesetzentwurf hat das Ziel, zusätzliche Beschäftigungsmöglichkeiten zu eröffnen.', category: 'Ziel und Erwartung' },
        { text: 'Er sieht eine Reihe von Änderungen des Arbeits- und Sozialrechts vor; […].' },
        { text: 'Allen Einzelvorschlägen liegt die Erwartung zugrunde, auch auf diese Weise die seit längerem schwierige Beschäftigungslage zu verbessern.', category: 'Ziel und Erwartung' },
        { text: 'In der Annahme, daß sich die derzeitige Lage auf dem Arbeitsmarkt in absehbarer Zeit spürbar verbessern wird, […]', category: 'Befristung' },
        { text: '[…] nur für eine Übergangszeit bis Anfang 1990 Geltung erhalten.', category: 'Befristung' },
      ],
      solution: 'Ziel: zusätzliche Beschäftigung, bessere Lage; Befristung: erwartete Besserung, Geltung nur als Übergang',
      explanation: 'Der Gesetzgeber stellte die Befristung als Krisenmaßnahme dar. Ob sie nur vorübergehend blieb, zeigt erst die weitere Gesetzgebung: Sie wurde verlängert.',
    }),
    'befristung',
  ],
  [
    'befristung-urteil',
    'Über die Lockerung des Kündigungsschutzes wurde gestritten. Arbeitgeber erwarteten mehr Einstellungen, Gewerkschaften eine Aushöhlung des Schutzes.',
    classify(
      '1985: Ordne die Argumente zu befristeten Verträgen.',
      ['für die Lockerung', 'gegen die Lockerung'],
      [
        ['Betriebe wagen eher Neueinstellungen, wenn sie sich nicht dauerhaft binden', 0],
        ['Befristet Eingestellte erhalten einen Einstieg in den Betrieb', 0],
        ['Befristung kann reguläre Stellen ersetzen statt neue zu schaffen', 1],
        ['Beschäftigte ohne Dauerstelle planen schwerer ihr Leben', 1],
        ['Der Kündigungsschutz läuft bei befristeten Verträgen ins Leere', 1],
      ],
      'Beide Seiten argumentieren mit Folgen für Arbeitsplätze und Sicherheit. Ein Urteil hängt davon ab, welche Wirkung tatsächlich überwiegt.',
    ),
  ],
  [
    'strukturbruch',
    'Die Historiker Anselm Doering-Manteuffel und Lutz Raphael haben 2008 vorgeschlagen, die Zeit seit den 1970er Jahren als tiefen Umbruch „nach dem Boom“ zu verstehen. Die These wird in der Forschung diskutiert.',
    mc(
      'Welche Untersuchung würde am besten prüfen, ob um 1975 ein Strukturbruch stattfand?',
      'Vergleich, ob sich Beschäftigung, Betriebsformen und Lebensläufe nach 1975 dauerhaft anders entwickelten.',
      [
        'Vergleich der Arbeitslosenzahlen der Wintermonate 1973 und 1974 mit den Jahren davor.',
        'Auswertung, wie stark die Ölpreise in den beiden Krisenjahren 1973 und 1979 stiegen.',
        'Prüfung, ob nach 1975 in Bonn die Regierungsparteien und Kanzler wechselten.',
      ],
      'Ein Bruch zeigt sich daran, dass sich mehrere Bereiche dauerhaft verändern. Ein kurzer Einbruch allein reicht dafür nicht.',
    ),
    'these',
  ],
  [
    'konzepte',
    'In den 1970er und 1980er Jahren bekamen die Veränderungen eigene Begriffe. Sie werden in Forschung und Politik verwendet.',
    match(
      'Umbruch seit 1973: Ordne jedem Begriff seine Bedeutung zu.',
      [
        ['Stagflation', 'Preise steigen, während die Wirtschaft stockt'],
        ['Sockelarbeitslosigkeit', 'Ein Teil bleibt auch im Aufschwung ohne Stelle'],
        ['Deindustrialisierung', 'Industrie verliert Beschäftigte und Gewicht'],
        ['Tertiarisierung', 'Dienstleistungen gewinnen die Mehrheit der Erwerbstätigen'],
      ],
      'Der Staat verstaatlicht die Schlüsselindustrien',
      'Die Begriffe beschreiben verschiedene Seiten desselben Wandels: Preise, Arbeitsmarkt und Wirtschaftsstruktur.',
    ),
  ],
  [
    'zeitstrahl',
    'Zwischen dem ersten Ölschock und dem Beschäftigungsförderungsgesetz liegen zwölf Jahre wiederkehrender Krisen. Sie prägten Politik und Arbeitsmarkt der Bundesrepublik.',
    timeline({
      mode: 'place',
      axis: { min: 1970, max: 1988, tickStep: 3 },
      events: [
        { label: 'Erste Ölpreiskrise', year: 1973, tolerance: 0 },
        { label: 'Zweite Ölpreiskrise', year: 1979, tolerance: 1 },
        { label: 'Arbeitslose im Schnitt über 2 Mio.', year: 1983, tolerance: 1 },
        { label: 'Beschäftigungsförderungsgesetz', year: 1985, tolerance: 0 },
      ],
      question: 'Bundesrepublik: Ordne die Stationen der Jahre 1973 bis 1985 ein.',
      solution: '1973 erste Ölkrise, 1979 zweite Ölkrise, 1983 im Jahresschnitt über zwei Millionen Arbeitslose, 1985 Gesetz',
      explanation: 'Die zweite Ölkrise traf eine Wirtschaft, die sich vom ersten Schock nicht vollständig erholt hatte.',
    }),
  ],
  [
    'sozialstaat',
    'Der Ausbau sozialer Leistungen der frühen 1970er Jahre traf nach 1973 auf sinkende Einnahmen und höhere Ausgaben. Die Kassen mussten beides gleichzeitig verkraften.',
    multi(
      'Welche Befunde erklären, warum die Finanzierung des Sozialstaats nach 1973 unter Druck geriet? Wähle alle zutreffenden.',
      ['Mehr Arbeitslose bezogen Leistungen und zahlten weniger Beiträge', 'Das geringe Wachstum bremste die Steuereinnahmen'],
      ['Die Beiträge zur Sozialversicherung wurden in diesen Jahren stark gesenkt', 'Die Zahl der Rentnerinnen und Rentner ging deutlich zurück', 'Die Leistungen an Arbeitslose wurden aus großen Rücklagen bezahlt'],
      'Höhere Ausgaben bei schwächeren Einnahmen ergaben Defizite. Daraus folgten Kürzungsdebatten.',
    ),
  ],
  [
    'urteil',
    'Krisen werden oft auf eine einzige Ursache zurückgeführt. Ein Sachurteil gewichtet mehrere.',
    mc(
      'Befunde: Ölpreise stiegen stark; zugleich schrumpften Kohle und Werften schon vorher. Welches Urteil über die Massenarbeitslosigkeit ist am besten gedeckt?',
      'Der Ölschock verschärfte einen Strukturwandel, der schon vorher begonnen hatte.',
      [
        'Der Ölschock erzeugte zwar nicht jede Krise, ohne ihn wären die Branchen aber stabil geblieben.',
        'Kohle und Werften litten zwar schon vorher, der Ölpreis hatte aber keinen Einfluss auf Stellen.',
        'Der Ölschock traf zwar die Industrie, verschonte aber die schon schwachen alten Branchen.',
      ],
      'Beide Befunde gelten: Der Preisschock kam von außen, traf aber Branchen, die schon unter Druck standen.',
    ),
  ],
])

// ---------------------------------------------------------------------------
// A2.15  DDR-Wirtschaft 1949 bis 1985: Planung, Krise und Sozialpolitik
// Ohne Doppelungen mit der Grundkurs-Planwirtschaft: Verfassung, Deutung, Zielkonflikte.
// ---------------------------------------------------------------------------
const DDRV = (art: string) => original('Volkskammer der DDR', 'Verfassung der DDR vom 6. April 1968 in der Fassung vom 7. Oktober 1974', 1974, `${art}, nach documentarchiv.de`)

const DDRWIRTSCHAFT = topic('ddr', ['documentArchiv.de: Verfassung der DDR (1968/1974)', 'http://www.documentarchiv.de/ddr/verfddr.html'], [
  [
    'art9',
    'Die Verfassung der DDR erklärte die Grundlagen der Wirtschaft. Ihr Artikel 9 beschreibt Eigentum und Lenkung.',
    source({
      mode: 'text',
      question: 'DDR-Verfassung, Artikel 9: Welche Sätze beschreiben Eigentum und Lenkung, welche beschreiben Ziele der Wirtschaft?',
      source: DDRV('Art. 9'),
      categories: ['Eigentum und Lenkung', 'Ziele'],
      segments: [
        { text: 'Die Volkswirtschaft der Deutschen Demokratischen Republik beruht auf dem sozialistischen Eigentum an den Produktionsmitteln.', category: 'Eigentum und Lenkung' },
        { text: 'Die Volkswirtschaft der Deutschen Demokratischen Republik dient der Stärkung der sozialistischen Ordnung, der ständig besseren Befriedigung der materiellen und kulturellen Bedürfnisse der Bürger, der Entfaltung ihrer Persönlichkeit und ihrer sozialistischen gesellschaftlichen Beziehungen.', category: 'Ziele' },
        { text: 'In der Deutschen Demokratischen Republik gilt der Grundsatz der Leitung und Planung der Volkswirtschaft sowie aller gesellschaftlichen Bereiche. Die Volkswirtschaft der Deutschen Demokratischen Republik ist sozialistische Planwirtschaft.', category: 'Eigentum und Lenkung' },
        { text: 'Die Festlegung des Währungs- und Finanzsystems ist Sache des sozialistischen Staates.' },
      ],
      solution: 'Eigentum und Lenkung: Staatseigentum, Leitung und Planung, Planwirtschaft; Ziele: Stärkung der Ordnung, Bedürfnisse, Entfaltung der Persönlichkeit',
      explanation: 'Die Verfassung verband das Wirtschaftssystem mit politischen Zielen. Die Stärkung der Ordnung stand dabei an erster Stelle der Zwecke.',
    }),
    'verfassung',
  ],
  [
    'art24',
    'Die DDR-Verfassung gewährte ein Recht auf Arbeit. Zugleich verknüpfte sie es mit Pflichten.',
    source({
      mode: 'evidence',
      question: 'DDR-Verfassung, Artikel 24: Welche Stellen zeigen, dass aus dem Recht auf Arbeit zugleich eine Pflicht wurde?',
      source: DDRV('Art. 24'),
      statement: 'Das Recht auf Arbeit war mit einer Pflicht verbunden.',
      segments: [
        { text: 'Jeder Bürger der Deutschen Demokratischen Republik hat das Recht auf Arbeit.' },
        { text: 'Er hat das Recht auf einen Arbeitsplatz und dessen freie Wahl entsprechend den gesellschaftlichen Erfordernissen und der persönlichen Qualifikation.' },
        { text: 'Gesellschaftlich nützliche Tätigkeit ist eine ehrenvolle Pflicht für jeden arbeitsfähigen Bürger.', evidence: true },
        { text: 'Das Recht auf Arbeit und die Pflicht zur Arbeit bilden eine Einheit.', evidence: true },
      ],
      solution: 'Die ehrenvolle Pflicht zur Tätigkeit und die Einheit von Recht und Pflicht',
      explanation: 'Das Recht auf Arbeit sicherte Stellen, die Wahl stand aber unter gesellschaftlichen Erfordernissen. Wer sich aus „Arbeitsscheu“ hartnäckig einer geregelten Arbeit entzog, obwohl er arbeitsfähig war, konnte nach § 249 Strafgesetzbuch der DDR bestraft werden.',
    }),
    'verfassung',
  ],
  [
    'darstellung',
    'Rückblicke auf die DDR-Wirtschaft heben Sicherheit oder Mangel hervor. Ein Sachurteil prüft, was eine Darstellung belegt.',
    source({
      mode: 'text',
      question: 'Erfundener „Rückblick eines Verwandten“ (2026): Welche Sätze heben soziale Sicherheit hervor, welche Mängel?',
      source: example('Rückblick eines Verwandten'),
      categories: ['Sicherheit', 'Mangel'],
      segments: [
        { text: 'Meine Stelle war mir sicher, um Arbeitslosigkeit musste ich mich nie sorgen.', category: 'Sicherheit' },
        { text: 'Die Miete blieb über Jahre fast gleich.', category: 'Sicherheit' },
        { text: 'Für ein Auto stand unsere Familie mehr als zehn Jahre auf einer Liste.', category: 'Mangel' },
        { text: 'Ersatzteile für die Waschmaschine gab es oft nur über Beziehungen.', category: 'Mangel' },
      ],
      solution: 'Sicherheit: Arbeitsplatz, Miete; Mangel: lange Wartezeit, Ersatzteile',
      explanation: 'Beide Erfahrungen können zutreffen. Eine einzelne Erinnerung belegt aber nicht, wie es insgesamt war; dafür braucht es weitere Quellen.',
    }),
    'darstellung',
  ],
  [
    'einheit',
    'Seit 1971 verkündete die SED unter Erich Honecker die „Einheit von Wirtschafts- und Sozialpolitik“. Löhne, Renten, Wohnungen und billige Grundversorgung sollten steigen.',
    cause(
      'Sozialpolitik ab 1971: Verbinde jede Ursache mit ihrer Folge.',
      [
        ['Preise für Grundnahrungsmittel und Mieten werden niedrig gehalten', 'Der Staat muss immer höhere Zuschüsse zahlen'],
        ['Mittel fließen in Wohnungsbau und Versorgung', 'Für neue Maschinen bleibt weniger übrig'],
        ['Die Produktivität wächst langsamer als die Ausgaben', 'Die Verschuldung im Westen steigt'],
        ['Die Führung will Zustimmung sichern', 'Sozialleistungen werden kaum gekürzt'],
      ],
      'Die Politik band an das System, verschärfte aber den Konflikt zwischen Konsum und Investitionen.',
    ),
    'einheit',
  ],
  [
    'einheit-urteil',
    'Die Sozialpolitik der 1970er Jahre wird unterschiedlich bewertet. Ein Urteil braucht einen Maßstab.',
    mc(
      'Maßstab: langfristige Tragfähigkeit der Wirtschaft. Welches Urteil über die „Einheit von Wirtschafts- und Sozialpolitik“ folgt daraus am ehesten?',
      'Sie half zwar spürbar, verschob aber Mittel vom Investieren zum Verbrauchen und schwächte so ihre Basis.',
      [
        'Sie belastete zwar den Haushalt, war aber tragfähig, weil die Produktivität rasch genug wuchs.',
        'Sie kostete zwar viel, stärkte aber die Investitionen, weil zufriedene Menschen mehr leisteten.',
        'Sie war zwar teuer, ließ sich aber durch Kredite aus dem Westen dauerhaft sichern.',
      ],
      'Am Maßstab Tragfähigkeit zählt, ob Leistungen dauerhaft finanzierbar sind. Andere Maßstäbe, etwa Versorgung, führen zu anderen Urteilen.',
    ),
  ],
  [
    'krise60',
    'Um 1960 verschärften sich Versorgungsprobleme. Die Zwangskollektivierung der Landwirtschaft wurde 1960 abgeschlossen, viele Menschen verließen das Land.',
    cause(
      'DDR um 1960: Verbinde jede Ursache mit ihrer Folge.',
      [
        ['Höfe werden rasch in Genossenschaften gezwungen', 'Die Versorgung mit Lebensmitteln gerät ins Stocken'],
        ['Viele gut Ausgebildete wandern in den Westen', 'Betrieben und Kliniken fehlen Fachkräfte'],
        ['Die Abwanderung bedroht den Staat', 'Die Führung schließt 1961 die Grenze'],
        ['Die Grenze ist geschlossen', 'Die Führung kann Reformversuche in der Wirtschaft wagen'],
      ],
      'Der Mauerbau stoppte die Abwanderung und gab Spielraum für das „Neue Ökonomische System“ ab 1963, das Betrieben mehr Eigenverantwortung geben sollte.',
    ),
    'krise',
  ],
  [
    'noes',
    'Das „Neue Ökonomische System“ (ab 1963) wollte Betriebe mit Gewinn und Prämien stärker anreizen. Ende der 1960er Jahre wurde es zurückgenommen.',
    classify(
      'Reformversuch NÖS: Ist die Maßnahme eine Lockerung der zentralen Lenkung oder typisch für zentrale Planung?',
      ['lockert die Lenkung', 'zentrale Planung'],
      [
        ['Betriebe dürfen einen Teil ihres Gewinns selbst verwenden', 0],
        ['Prämien richten sich nach dem wirtschaftlichen Ergebnis', 0],
        ['Gewinn wird zum wichtigen Maßstab für den Erfolg', 0],
        ['Die Spitze legt jede Menge im Einzelnen fest', 1],
        ['Ein Betrieb wird an der Erfüllung der Stückzahl gemessen', 1],
        ['Investitionen werden ausschließlich oben bewilligt', 1],
      ],
      'Das NÖS stärkte Anreize, ließ aber das Staatseigentum und die Führung der Partei unangetastet. Konflikte mit der Lenkung führten zum Abbruch.',
    ),
    'reform',
  ],
  [
    'steiner',
    'Der Wirtschaftshistoriker André Steiner hat die Geschichte der DDR-Wirtschaft 2004 unter dem Titel „Von Plan zu Plan“ beschrieben. Über die Ursachen des Scheiterns wird weiter gestritten.',
    mc(
      'Forschung streitet: Scheiterte die DDR-Wirtschaft an Anlagefehlern des Systems oder an Fehlern der Führung? Welcher Befund spricht für Anlagefehler?',
      'Dieselben Anreizprobleme traten über Jahrzehnte unter verschiedenen Führungen auf.',
      [
        'Ein einzelner Fünfjahrplan verfehlte wegen eines strengen Winters seine Ziele.',
        'Die Führung entschied 1971, mehr Mittel in den Konsum zu lenken.',
        'Eine neue Führung setzte Mitte der 1960er Jahre andere Schwerpunkte.',
      ],
      'Wiederkehrende Probleme unter wechselnden Personen deuten auf die Ordnung selbst. Einzelne Entscheidungen oder Zufälle erklären sie weniger.',
    ),
    'deutung',
  ],
  [
    'anreize',
    'Planwirtschaft verteilte Aufträge und Material zentral. Betriebe reagierten darauf mit eigenen Strategien.',
    match(
      'Verhalten in der Planwirtschaft: Ordne jeder Strategie den Grund zu.',
      [
        ['Betriebe melden bewusst niedrige Möglichkeiten', 'So bleibt der nächste Plan erfüllbar'],
        ['Material wird gehortet', 'Lieferungen sind unsicher'],
        ['Betriebe bauen eigene Werkstätten für Ersatzteile', 'Zulieferer liefern nicht rechtzeitig'],
        ['Neue Technik wird zögerlich eingeführt', 'Umstellungen gefährden die Planerfüllung'],
      ],
      'Wettbewerb um Kunden zwingt zum Sparen',
      'Die Strategien waren für einzelne Betriebe vernünftig, schadeten aber der Gesamtwirtschaft.',
    ),
    'anreize',
  ],
  [
    'westschulden',
    'In den 1970er und frühen 1980er Jahren finanzierte die DDR Importe zunehmend mit westlichen Krediten. 1983 half ein von Franz Josef Strauß vermittelter Milliardenkredit.',
    multi(
      'Warum wurde die Westverschuldung zum Problem der DDR? Wähle alle zutreffenden Gründe.',
      ['Zinsen und Tilgung mussten in westlicher Währung bezahlt werden', 'Viele Waren ließen sich im Westen nur schwer verkaufen'],
      ['Die Kredite waren in DDR-Mark zu einem festen Kurs zurückzuzahlen', 'Westliche Banken machten Reformen der Planwirtschaft zur Bedingung', 'Die Sowjetunion übernahm die Schulden und verlangte dafür Waren'],
      'Wer in fremder Währung schuldet, muss sie durch Exporte erwirtschaften. Fehlende Absatzchancen engten den Spielraum ein.',
    ),
    'schulden',
  ],
  [
    'zeitstrahl',
    'Die Wirtschaftspolitik der DDR wechselte mehrfach den Kurs, blieb aber in der Staatsplanung. Jeder Kurswechsel reagierte auf Engpässe oder neue Machtverhältnisse.',
    timeline({
      mode: 'place',
      axis: { min: 1945, max: 1990, tickStep: 10 },
      events: [
        { label: 'Erster Fünfjahrplan beginnt', year: 1951, tolerance: 1 },
        { label: 'Mauerbau', year: 1961, tolerance: 0 },
        { label: 'Neues Ökonomisches System', year: 1963, tolerance: 1 },
        { label: 'Honecker wird Parteichef', year: 1971, tolerance: 0 },
        { label: 'Milliardenkredit durch Strauß', year: 1983, tolerance: 1 },
      ],
      question: 'DDR-Wirtschaft: Ordne die Stationen auf dem Zeitstrahl ein.',
      solution: '1951 Fünfjahrplan, 1961 Mauer, 1963 NÖS, 1971 Honecker, 1983 Kredit',
      explanation: 'Auf die Abwanderungskrise folgten Grenzschließung und Reformversuch, auf den Machtwechsel die ausgeweitete Sozialpolitik.',
    }),
  ],
  [
    'standorte',
    'Die DDR baute neue Industriestandorte, um Grundstoffe im eigenen Land zu erzeugen. Damit sollte die Abhängigkeit von Lieferungen aus dem Westen sinken.',
    map({
      mode: 'select',
      map: 'mitteleuropa',
      names: true,
      places: [
        { id: 'eisenhuettenstadt', name: 'Eisenhüttenstadt', lon: 14.63, lat: 52.14 },
        { id: 'schwedt', name: 'Schwedt', lon: 14.28, lat: 53.06 },
        { id: 'leipzig', name: 'Leipzig', lon: 12.37, lat: 51.34 },
        'berlin',
        'muenchen',
      ],
      targets: ['eisenhuettenstadt', 'schwedt'],
      question: 'DDR: Tippe die beiden Orte an der Oder an, an denen ein neues Hüttenwerk und eine Erdölverarbeitung entstanden.',
      solution: 'Eisenhüttenstadt und Schwedt',
      explanation: 'Das Eisenhüttenkombinat Ost entstand ab 1950 bei Fürstenberg, die Erdölraffinerie in Schwedt wurde über die Druschba-Leitung versorgt.',
    }),
    'standorte',
  ],
  [
    'vergleich',
    'Bundesrepublik und DDR versprachen beide soziale Sicherheit. Die Wege dahin unterschieden sich grundlegend.',
    classify(
      'Vergleich in den 1970er Jahren: Ordne die Merkmale der Bundesrepublik oder der DDR zu.',
      ['Bundesrepublik', 'DDR'],
      [
        ['Arbeitslosigkeit ist sichtbar und wird mit Versicherung abgefedert', 0],
        ['Tarifverhandlungen führen unabhängige Verbände', 0],
        ['Grundnahrungsmittel werden stark bezuschusst', 1],
        ['Ein Arbeitsplatz gilt als Verfassungsanspruch mit Arbeitspflicht', 1],
        ['Die Einheitsgewerkschaft untersteht der Führung der Staatspartei', 1],
      ],
      'Die Unterschiede betreffen Eigentum, Mitsprache und die Art der Absicherung, nicht nur die Leistungshöhe.',
    ),
  ],
  [
    'ueberholen',
    'Die „ökonomische Hauptaufgabe“ von 1958 war Teil der Wirtschaftsplanung unter Walter Ulbricht. Sie sollte Zustimmung und Arbeitseifer wecken und den Vergleich mit dem Westen für die DDR entscheiden.',
    mc(
      'Die SED beschloss 1958 auf ihrem V. Parteitag, die DDR solle die Bundesrepublik beim Pro-Kopf-Verbrauch wichtiger Güter bis 1961 einholen und übertreffen. Was belegt dieser Beschluss?',
      'Er zeigt, woran sich die Führung messen wollte, aber nicht, was erreicht wurde.',
      [
        'Er zeigt, dass die DDR den Rückstand damals schon so gut wie aufgeholt hatte.',
        'Er zeigt, dass die Versorgung in der Bundesrepublik seit 1958 schlechter wurde.',
        'Er zeigt, dass die Führung dem Verbrauch keine politische Bedeutung beimaß.',
      ],
      'Absichtserklärungen und Ergebnisse müssen getrennt belegt werden. Aus dem Ziel lässt sich aber schließen, woran sich die Führung messen wollte.',
    ),
  ],
])

// ---------------------------------------------------------------------------
// A2.16  Digitale Revolution: Dienstleistung, Wissensarbeit, Transformation
// Keine Tagesereignisse; Vergleich mit der Industrialisierung.
// ---------------------------------------------------------------------------
const DSGVO = original('Europäisches Parlament und Rat', 'Datenschutz-Grundverordnung, Artikel 22', 2016, 'deutsche Fassung der Verordnung (EU) 2016/679')

const DIGITAL = topic('digital', ['Statistisches Bundesamt: Erwerbstätige nach Wirtschaftssektoren', 'https://www.destatis.de/DE/Themen/Wirtschaft/Konjunkturindikatoren/Lange-Reihen/Arbeitsmarkt/lrerw13a.html'], [
  [
    'art22',
    'Automatisierte Entscheidungen, etwa bei Krediten oder Bewerbungen, werfen die Frage nach menschlicher Verantwortung auf. Die Datenschutz-Grundverordnung regelt sie in Artikel 22.',
    source({
      mode: 'text',
      question: 'Datenschutz-Grundverordnung, Art. 22: Welche Stellen schützen die Person vor automatisierten Entscheidungen, welche erlauben Ausnahmen?',
      source: DSGVO,
      categories: ['Schutz', 'Ausnahme'],
      segments: [
        { text: 'Die betroffene Person hat das Recht, nicht einer ausschließlich auf einer automatisierten Verarbeitung – einschließlich Profiling – beruhenden Entscheidung unterworfen zu werden, […]', category: 'Schutz' },
        { text: '[…] die ihr gegenüber rechtliche Wirkung entfaltet oder sie in ähnlicher Weise erheblich beeinträchtigt.' },
        { text: 'Absatz 1 gilt nicht, wenn die Entscheidung für den Abschluss oder die Erfüllung eines Vertrags zwischen der betroffenen Person und dem Verantwortlichen erforderlich ist, […]', category: 'Ausnahme' },
        { text: '[…] mit ausdrücklicher Einwilligung der betroffenen Person erfolgt.', category: 'Ausnahme' },
        { text: 'In den in Absatz 2 Buchstaben a und c genannten Fällen trifft der Verantwortliche angemessene Maßnahmen, […]', category: 'Schutz' },
      ],
      solution: 'Schutz: Recht gegen rein automatisierte Entscheidungen, Pflicht zu Schutzmaßnahmen; Ausnahme: Vertrag, ausdrückliche Einwilligung',
      explanation: 'Die Verordnung verbietet Automatisierung nicht, sondern begrenzt Entscheidungen ohne menschliches Zutun und sieht Ausnahmen mit Schutzpflichten vor.',
    }),
    'dsgvo',
  ],
  [
    'kommentar',
    'Aussagen über die Zukunft der Arbeit mischen oft Befunde, Prognosen und Wertungen. Wer sie prüft, trennt diese Ebenen.',
    source({
      mode: 'text',
      question: 'Erfundener „Kommentar zur digitalen Arbeit“ (2026): Welche Sätze sind Befunde, welche Prognosen?',
      source: example('Kommentar zur digitalen Arbeit'),
      categories: ['Befund', 'Prognose'],
      segments: [
        { text: 'Heute arbeiten in Deutschland etwa drei von vier Erwerbstätigen im Dienstleistungsbereich.', category: 'Befund' },
        { text: 'Der Anteil der Industrie ist seit 2000 gesunken.', category: 'Befund' },
        { text: 'In zwanzig Jahren wird die Hälfte aller Berufe verschwunden sein.', category: 'Prognose' },
        { text: 'Künftig werden fast alle Menschen von zu Hause arbeiten.', category: 'Prognose' },
      ],
      solution: 'Befunde: Dienstleistungsanteil, gesunkener Industrieanteil; Prognosen: verschwindende Berufe, Arbeiten von zu Hause',
      explanation: 'Befunde lassen sich heute prüfen. Prognosen reden über die Zukunft und hängen von Annahmen ab, die offengelegt werden müssten.',
    }),
    'kommentar',
  ],
  [
    'technik',
    'Die digitale Entwicklung beruht auf einer Folge technischer Schritte über mehrere Jahrzehnte. Vom Rechenautomaten führte der Weg zu vernetzten Geräten.',
    timeline({
      mode: 'place',
      axis: { min: 1940, max: 2030, tickStep: 15 },
      events: [
        { label: 'Zuses Rechner Z3', year: 1941, tolerance: 3 },
        { label: 'Erstes ARPANET verbindet Rechner', year: 1969, tolerance: 1 },
        { label: 'Erster Mikroprozessor im Handel', year: 1971, tolerance: 1 },
        { label: 'IBM stellt den PC vor', year: 1981, tolerance: 3 },
        { label: 'World Wide Web wird öffentlich', year: 1991, tolerance: 3 },
      ],
      question: 'Digitale Technik: Ordne die Stationen auf dem Zeitstrahl ein.',
      solution: '1941 Z3, 1969 ARPANET, 1971 Mikroprozessor, 1981 PC, 1991 Web',
      explanation: 'Vom Einzelrechner über Netze und Chips zum vernetzten Alltagsgerät: Erst die Verbindung machte die Technik zum Strukturfaktor.',
    }),
  ],
  [
    'stufen',
    'Viele Autoren zählen mehrere industrielle Revolutionen. Die Zählung ist eine Deutung, kein Naturgesetz.',
    match(
      'Industrielle Revolutionen: Ordne jeder Stufe ihr typisches Merkmal zu.',
      [
        ['Erste (um 1800)', 'Dampfmaschine und mechanisierte Spinnerei'],
        ['Zweite (um 1900)', 'Elektrizität, Chemie und Fließband'],
        ['Dritte (seit 1970er)', 'Mikroelektronik und Computer steuern die Produktion'],
        ['„Vierte“ (Schlagwort seit 2010er)', 'Vernetzte Systeme und lernende Software'],
      ],
      'Windmühlen und Wasserräder treiben das Gewerbe an',
      'Die Stufen folgen Leittechnologien. Historiker streiten, ob die jüngsten Veränderungen wirklich eine neue Revolution darstellen.',
    ),
    'stufen',
  ],
  [
    'stufen-urteil',
    'Ob die digitale Entwicklung eine Revolution ist, hängt davon ab, was man unter Revolution versteht. Der Begriff sollte deshalb vor dem Urteil geklärt werden.',
    mc(
      'Welcher Maßstab eignet sich am besten, um zu prüfen, ob die Digitalisierung mit der Industrialisierung vergleichbar ist?',
      'Ob sich Arbeit, Zusammenleben und Machtverteilung grundlegend und dauerhaft ändern.',
      [
        'Ob sich die Leistung der Geräte so rasch steigert wie einst die der Dampfmaschinen.',
        'Ob der Anteil der Industrie an der Beschäftigung innerhalb eines Jahrzehnts sinkt.',
        'Ob Unternehmen dank der neuen Technik höhere Gewinne erzielen als zuvor.',
      ],
      'Eine Revolution im historischen Sinn verändert Strukturen, nicht nur Geräte oder Sprache.',
    ),
    'stufen',
  ],
  [
    'vergleich',
    'Die Industrialisierung und die digitale Transformation zeigen Parallelen und Unterschiede. Ein Vergleich hilft, das Neue vom Wiederkehrenden zu trennen.',
    classify(
      'Parallele oder Unterschied zwischen Industrialisierung (19. Jahrhundert) und Digitalisierung?',
      ['Parallele', 'Unterschied'],
      [
        ['Alte Berufe verlieren an Bedeutung, neue entstehen', 0],
        ['Neue Leittechnik erhöht die Produktivität', 0],
        ['Sorge um Arbeitsplätze begleitet den Wandel', 0],
        ['Fabrikstadt und Schlote prägten die frühe Phase', 1],
        ['Daten als Rohstoff lassen sich ohne Verlust kopieren', 1],
        ['Netzdienste erreichen weltweit zugleich Milliarden Menschen', 1],
      ],
      'Gemeinsam ist der tiefe Strukturwandel. Verschieden sind Güter, Orte und Geschwindigkeit der Verbreitung.',
    ),
    'vergleich',
  ],
  [
    'ursachen',
    'Der Wandel zur Wissensarbeit hat mehrere miteinander verbundene Ursachen. Sie wirkten über Jahrzehnte zusammen.',
    cause(
      'Dienstleistungs- und Wissensgesellschaft: Verbinde jede Ursache mit ihrer Folge.',
      [
        ['Maschinen übernehmen immer mehr Fertigungsschritte', 'Weniger Menschen werden in der Produktion gebraucht'],
        ['Einkommen steigen über lange Zeit', 'Ausgaben für Gesundheit, Bildung und Freizeit wachsen'],
        ['Datennetze verbinden Standorte', 'Dienste lassen sich über große Entfernungen erbringen'],
        ['Aufgaben werden komplexer', 'Längere Ausbildung wird wichtiger'],
      ],
      'Technik, Einkommen und Vernetzung wirken zusammen. Kein Einzelfaktor erklärt den Strukturwandel.',
    ),
    'ursachen',
  ],
  [
    'ungleichheit',
    'Strukturwandel verteilt Gewinne und Lasten ungleich. Wer neue Fähigkeiten erwirbt, hat oft Vorteile.',
    multi(
      'Welche Befunde sprechen dafür, dass die Digitalisierung neue soziale Unterschiede schaffen kann? Wähle alle zutreffenden.',
      ['Menschen ohne passende Weiterbildung finden schwerer neue Arbeit', 'Zugang zu schnellem Netz ist regional verschieden'],
      ['Neue Technik ersetzt heute vor allem Arbeit in der Landwirtschaft', 'Viele digitale Angebote sind für Nutzer ohne Entgelt', 'Vernetzte Geräte werden in vielen Haushalten immer billiger'],
      'Zugang und Qualifikation entscheiden, wer profitiert. Das erinnert an die Soziale Frage der Industrialisierung, in neuer Form.',
    ),
    'ungleichheit',
  ],
  [
    'mitsprache',
    'Das Betriebsverfassungsgesetz von 1972 regelt, wie Betriebsräte an Entscheidungen beteiligt werden. 2021 wurde es unter anderem um Regeln zu mobiler Arbeit und Künstlicher Intelligenz ergänzt.',
    source({
      mode: 'text',
      question: 'Betriebsverfassungsgesetz von 1972 in der Fassung von 2021, §§ 87 und 90: Welche Stellen geben dem Betriebsrat eine Mitbestimmung, welche nur ein Recht auf Unterrichtung und Beratung?',
      source: original('Deutscher Bundestag', 'Betriebsverfassungsgesetz von 1972, §§ 87 und 90, in der Fassung von 2021', 2021, 'Betriebsrätemodernisierungsgesetz vom 14. Juni 2021 (BGBl. I S. 1762), Wortlaut nach gesetze-im-internet.de'),
      categories: ['Mitbestimmung', 'Information, Beratung'],
      segments: [
        { text: 'Der Betriebsrat hat, soweit eine gesetzliche oder tarifliche Regelung nicht besteht, in folgenden Angelegenheiten mitzubestimmen: […] Einführung und Anwendung von technischen Einrichtungen, die dazu bestimmt sind, das Verhalten oder die Leistung der Arbeitnehmer zu überwachen; […]', category: 'Mitbestimmung' },
        { text: '[…] Ausgestaltung von mobiler Arbeit, die mittels Informations- und Kommunikationstechnik erbracht wird.', category: 'Mitbestimmung' },
        { text: 'Der Arbeitgeber hat den Betriebsrat über die Planung […] von Arbeitsverfahren und Arbeitsabläufen einschließlich des Einsatzes von Künstlicher Intelligenz […] rechtzeitig unter Vorlage der erforderlichen Unterlagen zu unterrichten.', category: 'Information, Beratung' },
        { text: 'Der Arbeitgeber hat mit dem Betriebsrat die vorgesehenen Maßnahmen und ihre Auswirkungen auf die Arbeitnehmer […] so rechtzeitig zu beraten, dass Vorschläge und Bedenken des Betriebsrats bei der Planung berücksichtigt werden können.', category: 'Information, Beratung' },
      ],
      solution: 'Mitbestimmung bei Überwachungstechnik und mobiler Arbeit; Unterrichtung und Beratung bei der Planung von Verfahren mit Künstlicher Intelligenz',
      explanation: 'Bei Technik, die Verhalten oder Leistung überwachen kann, braucht der Arbeitgeber die Zustimmung des Betriebsrats oder eine Einigung. Bei der Planung neuer Verfahren muss er informieren und beraten, entscheidet aber selbst.',
    }),
    'mitsprache',
  ],
  [
    'begriffe',
    'Die Forschung hat eigene Begriffe für die neue Wirtschaft geprägt, etwa Daniel Bells „nachindustrielle Gesellschaft“ (1973). Solche Begriffe beschreiben eine Richtung, keinen fertigen Zustand.',
    mc(
      'Welche Aussage trifft Bells Idee der „nachindustriellen Gesellschaft“ am besten?',
      'Wissen und Dienstleistungen gewinnen gegenüber der Güterproduktion an Gewicht.',
      [
        'Die Industrie bleibt der größte Arbeitgeber, wird nun aber durch Computer gesteuert.',
        'Dienstleistungen verdrängen die Güterproduktion, sodass kaum noch Waren entstehen.',
        'Die Verfügung über Kapital und Rohstoffe entscheidet stärker als zuvor über Macht.',
      ],
      'Güter werden weiter produziert, aber mit weniger Arbeit. Bell betonte die Rolle von theoretischem Wissen.',
    ),
    'begriffe',
  ],
  [
    'globalisierung',
    'Datennetze erleichtern die Verteilung von Arbeit über Länder hinweg. Ähnlich hatten Eisenbahn und Dampfschiff früher Märkte verbunden.',
    classify(
      'Softwareaufgaben und Kundendienst werden zunehmend über Ländergrenzen verteilt. Welche Folgerungen für Beschäftigte sind durch diesen Befund gedeckt, welche gehen über ihn hinaus?',
      ['gedeckt', 'geht darüber hinaus'],
      [
        ['Manche Dienste stehen stärker im internationalen Wettbewerb.', 0],
        ['Anbieter an anderen Orten können neu an Aufträge kommen.', 0],
        ['Die Löhne der beteiligten Länder gleichen sich rasch an.', 1],
        ['Nationale Arbeitsgesetze verlieren damit ihre Wirkung.', 1],
        ['Ortsgebundene Dienste wie die Pflege werden ebenso verlagert.', 1],
      ],
      'Netze erweitern den Wettbewerb um manche Dienste. Über Löhne, Gesetze und ortsgebundene Arbeit sagt der Befund nichts.',
    ),
    'globalisierung',
  ],
  [
    'standort',
    'Die frühe Industrie brauchte Kohle, Erz oder Wasserkraft. Wissensarbeit sucht andere Standortvorteile.',
    classify(
      'Standortfaktoren: Eher typisch für die frühe Schwerindustrie oder für wissensintensive Dienstleistungen?',
      ['frühe Schwerindustrie', 'Wissensarbeit'],
      [
        ['Nähe zu Kohlegruben', 0],
        ['Wasserwege für schwere Massengüter', 0],
        ['Erzlagerstätten in der Nähe', 0],
        ['Universitäten und Forschungseinrichtungen', 1],
        ['Leistungsfähige Datennetze', 1],
        ['Angebot an hoch qualifizierten Fachkräften', 1],
      ],
      'Rohstoffe banden die Industrie an Orte, Wissen und Netze machen andere Orte attraktiv.',
    ),
    'standort',
  ],
  [
    'urteil',
    'Ein Werturteil zur Digitalisierung braucht einen offengelegten Maßstab. Verschiedene Maßstäbe führen zu verschiedenen Ergebnissen.',
    mc(
      'Maßstab: Selbstbestimmung der Beschäftigten. Welche Entwicklung ist damit am ehesten kritisch zu sehen?',
      'Eine Software überwacht jeden Arbeitsschritt und bewertet ihn ohne Widerspruch.',
      [
        'Beschäftigte wählen mit digitaler Hilfe ihre Schichtzeiten selbst.',
        'Eine Plattform erleichtert den Austausch von Wissen im Team.',
        'Ein Programm schlägt Fortbildungen vor, die man frei annehmen kann.',
      ],
      'Selbstbestimmung wird verletzt, wo Kontrolle ohne Mitsprache greift. Die übrigen Beispiele erweitern Wahlmöglichkeiten.',
    ),
    'maßstab',
  ],
])

export const GESCHICHTE_OS_LK11_LB2B_GENERATORS: Record<string, Topic['generate']> = {
  'ge-lk11-lb2-religion': KIRCHEN,
  'ge-lk11-lb2-recht': STAAT,
  'ge-lk11-lb2-akteure': BEWEGUNG,
  'ge-lk11-lb2-vergleich': USA,
  'ge-lk11-lb2-fallstudie-2': SOWJET,
  'ge-lk11-lb2-theorie': KRISE,
  'ge-lk11-lb2-erinnerung': WIEDERAUFBAU,
  'ge-lk11-lb2-gewalt': BRUCH,
  'ge-lk11-lb2-medien': DDRWIRTSCHAFT,
  'ge-lk11-lb2-geschlecht': DIGITAL,
}
