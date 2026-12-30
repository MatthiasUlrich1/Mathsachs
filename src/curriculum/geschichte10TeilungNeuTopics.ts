/**
 * Geschichte Klasse 10, LB2 „Ost-West-Konflikt und Deutschland“ (Paket K10 P8): Neu-Kopien zu den Themen mit
 * eigener Bank (Überblick, Teilung, zwei Staaten, deutsche Frage) und Füllung der leeren Themen.
 * Die Originale bleiben unverändert. Belege: docs/lehrplan-mapping/geschichte-belege-p8.md.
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
  pieChartTask,
  sourceQuoteTask,
  textTask,
} from './taskHelpers'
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
    const dedupeKey = `ge:k10p8:${name}:${key}`
    const facts = fact ? [fact].flat().map((f) => `ge:k10p8:fakt:${f}`) : []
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
// Überblick 1945–1990: Weltlage und Deutschland
// ---------------------------------------------------------------------------
const OST_WEST = topic('ost-west', 'Deutsche Teilung', [
  [
    'phasen',
    'Zwischen Kriegsende und Einheit wechselten sich Krisen und ruhigere Jahre ab. Jede Phase hatte in Deutschland eigene Kennzeichen.',
    timeline({
      mode: 'place',
      question: 'Lege die Stationen der deutschen Geschichte auf den Zeitstrahl.',
      axis: { min: 1940, max: 1995, step: 1, tickStep: 10 },
      events: [
        { label: 'Vier Mächte besetzen Deutschland', year: 1945, tolerance: 1 },
        { label: 'Zwei deutsche Staaten entstehen', year: 1949, tolerance: 1 },
        { label: 'Grenze durch Berlin wird abgeriegelt', year: 1961, tolerance: 2 },
        { label: 'Vertrag zwischen beiden Staaten', year: 1972, tolerance: 3 },
        { label: 'Mauer wird geöffnet', year: 1989, tolerance: 2 },
      ],
      solution: '1945 Besatzung, 1949 zwei Staaten, 1961 Abriegelung, 1972 Grundlagenvertrag, 1989 Maueröffnung',
      explanation: 'Auf die Besatzung folgten 1949 zwei Staaten. 1961 schloss die DDR die Grenze, 1972 regelte der Grundlagenvertrag das Nebeneinander, 1989 fiel die Mauer.',
    }),
    'gruendung',
  ],
  [
    'weltlage',
    'Die beiden deutschen Staaten lagen an der Nahtstelle der Blöcke. Was zwischen Washington und Moskau geschah, wirkte deshalb unmittelbar auf Deutschland.',
    cause(
      'Verbinde jedes Ereignis der Weltpolitik mit seiner Wirkung auf Deutschland.',
      [
        ['Die Sowjetunion lehnt den Marshallplan ab', 'Nur der Westen Deutschlands erhält diese Aufbauhilfe'],
        ['1950 beginnt der Koreakrieg', 'Die Debatte über westdeutsche Soldaten wird drängend'],
        ['Die USA und die Sowjetunion suchen Entspannung', 'Bonn kann Verträge mit östlichen Nachbarn schließen'],
        ['Gorbatschow gibt den Verbündeten mehr Spielraum', 'Die SED-Führung verliert ihren Rückhalt'],
      ],
      'Der Marshallplan vertiefte die wirtschaftliche Trennung, der Koreakrieg förderte die Wiederbewaffnung, die Entspannung ermöglichte die Ostverträge und Gorbatschows Kurs schwächte die SED.',
    ),
  ],
  [
    'personen',
    'Einige Politiker prägten die Richtung ihres Staates über viele Jahre. Ihre Namen stehen für bestimmte Entscheidungen.',
    match(
      'Ordne jedem Politiker seine Rolle zu.',
      [
        ['Konrad Adenauer', 'Erster Bundeskanzler, Bindung an den Westen'],
        ['Walter Ulbricht', 'Bestimmender SED-Chef bis 1971'],
        ['Erich Honecker', 'Nachfolger an der SED-Spitze ab 1971'],
        ['Willy Brandt', 'Kanzler der neuen Ostpolitik ab 1969'],
      ],
      'Erster Präsident der DDR',
      'Adenauer regierte von 1949 bis 1963, Ulbricht führte die SED bis 1971, Honecker bis 1989, Brandt war von 1969 bis 1974 Kanzler. Erster Präsident der DDR war Wilhelm Pieck.',
    ),
  ],
  [
    'blockkarte',
    'Mitte der 1950er Jahre war Europa in Militärbündnisse geteilt. Einige Staaten hielten sich aus beiden heraus.',
    map({
      mode: 'color',
      map: 'europa-1956',
      question: 'Stand 1956: Färbe die Staaten nach ihrer Bündniszugehörigkeit ein.',
      categories: ['NATO', 'Warschauer Pakt', 'keinem der beiden'],
      regions: ['brd', 'ddr', 'frankreich', 'italien', 'polen', 'tschechoslowakei', 'oesterreich', 'schweiz'],
      answers: {
        NATO: ['brd', 'frankreich', 'italien'],
        'Warschauer Pakt': ['ddr', 'polen', 'tschechoslowakei'],
        'keinem der beiden': ['oesterreich', 'schweiz'],
      },
      names: true,
      solution: 'NATO: BRD, Frankreich, Italien; Warschauer Pakt: DDR, Polen, Tschechoslowakei; keines: Österreich, Schweiz',
      explanation: 'Die Bundesrepublik trat 1955 der NATO bei, die DDR im selben Jahr dem Warschauer Pakt. Österreich erklärte 1955 seine Neutralität, die Schweiz war schon länger neutral.',
    }),
    'bloecke',
  ],
  [
    'verfassungen',
    'Jede Verfassung beschreibt, wie ein Staat sich selbst sieht. Die DDR gab sich 1968 eine neue Verfassung, die Bundesrepublik behielt ihr Grundgesetz von 1949.',
    classify(
      'Aus welchem Text stammt die Aussage? Ordne zu.',
      ['Grundgesetz (1949)', 'DDR-Verfassung (1968)'],
      [
        ['„Die Würde des Menschen ist unantastbar.“', 0],
        ['„[…] ein sozialistischer Staat deutscher Nation“', 1],
        ['„Eine Zensur findet nicht statt.“', 0],
        ['Führung durch die marxistisch-leninistische Partei', 1],
        ['„[…] ein demokratischer und sozialer Bundesstaat“', 0],
        ['Politische Organisation der „Werktätigen in Stadt und Land“', 1],
      ],
      'Das Grundgesetz stellt die Rechte des Einzelnen an den Anfang. Artikel 1 der DDR-Verfassung von 1968 legt den Staat auf den Sozialismus und die Führung der SED fest.',
    ),
    'verfassungsvergleich',
  ],
  [
    'reihenfolge',
    'Viele Krisen und Verträge lassen sich erst im Zusammenhang verstehen. Dafür ist die zeitliche Ordnung nötig.',
    sort(
      'Ordne chronologisch (ältestes zuerst).',
      [
        'Konferenz der Siegermächte in Potsdam',
        'Sperrung der Landwege nach West-Berlin',
        'Volksaufstand in der DDR',
        'Kennedys Rede vor dem Rathaus Schöneberg',
        'Brandts Besuch in Erfurt',
        'Massenflucht über Ungarn',
      ],
      'Potsdam 1945, Berlin-Blockade 1948, Volksaufstand 1953, Kennedy 1963, Erfurt 1970, Flucht über Ungarn 1989.',
    ),
  ],
  [
    'praeambel',
    'Das Grundgesetz beginnt mit einem Vorspruch, der Ziele und Anspruch der neuen Ordnung nennt. Nach der Einheit wurde dieser Vorspruch 1990 neu gefasst.',
    source({
      mode: 'evidence',
      question: 'Markiere die Stellen aus dem Vorspruch des Grundgesetzes von 1949, die zeigen: Die Verfasser wollten sich mit der Teilung nicht abfinden.',
      source: original('Parlamentarischer Rat', 'Grundgesetz, Präambel', 1949, 'Bundesgesetzblatt Nr. 1 vom 23. Mai 1949, Auszüge'),
      statement: 'Die Verfasser hielten die Teilung für vorläufig.',
      segments: [
        { text: 'Im Bewußtsein seiner Verantwortung vor Gott und den Menschen, […]' },
        { text: 'um dem staatlichen Leben für eine Übergangszeit eine neue Ordnung zu geben, […]', evidence: true },
        { text: 'Es hat auch für jene Deutschen gehandelt, denen mitzuwirken versagt war.', evidence: true },
        { text: 'Das gesamte Deutsche Volk bleibt aufgefordert, in freier Selbstbestimmung die Einheit und Freiheit Deutschlands zu vollenden.', evidence: true },
        { text: '[…] dem Frieden der Welt zu dienen […]' },
      ],
      solution: 'Übergangszeit, auch für jene Deutschen gehandelt, Aufforderung zur Einheit',
      explanation: '„Übergangszeit“, das Handeln für Ausgeschlossene und der Auftrag zur Einheit zeigen den vorläufigen Anspruch. Der Friedenswunsch allein sagt darüber nichts.',
    }),
    'praeambel',
  ],
  [
    'kontakt-sorge',
    'Die Entspannung der 1970er Jahre wurde in beiden Staaten verschieden aufgenommen. Hoffnung und Zweifel standen nebeneinander.',
    source({
      mode: 'text',
      question: 'Zwei Stimmen um 1973 zum Verhältnis der beiden deutschen Staaten: Markiere, was für Hoffnung auf Kontakte und was für Sorge um die Einheit spricht.',
      source: example('Gespräch unter Verwandten', 1973),
      categories: ['Hoffnung auf Kontakte', 'Sorge um die Einheit'],
      segments: [
        { text: 'Jetzt können wir euch vielleicht öfter besuchen.', category: 'Hoffnung auf Kontakte' },
        { text: 'Morgen muss ich wieder früh zur Arbeit.' },
        { text: 'Ich fürchte, mit dem Vertrag gewöhnt man sich an zwei Staaten.', category: 'Sorge um die Einheit' },
        { text: 'Ein Telefongespräch nach drüben wäre schon viel wert.', category: 'Hoffnung auf Kontakte' },
        { text: 'Wer spricht dann noch von einem gemeinsamen Land?', category: 'Sorge um die Einheit' },
      ],
      solution: 'Kontakte: Besuche, Telefonate. Einheit: Gewöhnung an zwei Staaten, gemeinsames Land.',
      explanation: 'Die neue Politik versprach Erleichterungen für Familien. Kritiker befürchteten, sie mache die Teilung dauerhaft.',
    }),
  ],
  [
    'zaesuren',
    'Historiker sprechen von einer Zäsur, wenn sich danach Wesentliches ändert. Solche Einschnitte gliedern die Nachkriegszeit.',
    match(
      'Was änderte sich durch den jeweiligen Einschnitt?',
      [
        ['Währungsreform 1948', 'Zwei verschiedene Geldsysteme in den Besatzungsgebieten'],
        ['Beitritt zu Bündnissen 1955', 'Beide Staaten werden militärisch Teil eines Blocks'],
        ['Mauerbau 1961', 'Der letzte offene Weg nach Westen ist versperrt'],
        ['Grundlagenvertrag 1972', 'Beide Staaten regeln ihre Beziehungen vertraglich'],
      ],
      'Die vier Mächte beenden ihre Besatzungsrechte',
      'Jeder Einschnitt vertiefte die Teilung oder regelte das Leben mit ihr. Die Rechte der vier Mächte endeten erst 1990.',
    ),
  ],
  [
    'konfrontation',
    'In den vier Jahrzehnten gab es scharfe Auseinandersetzungen und Schritte aufeinander zu. Beides konnte nah beieinanderliegen.',
    classify(
      'Konfrontation oder Verständigung? Ordne zu.',
      ['Konfrontation', 'Verständigung'],
      [
        ['Sperrung der Zufahrtswege nach West-Berlin', 0],
        ['Passierscheine für Besuche in Ost-Berlin', 1],
        ['Panzer der USA und der Sowjetunion stehen sich am Checkpoint gegenüber', 0],
        ['Abkommen der vier Mächte über Berlin 1971', 1],
        ['Abbruch der Beziehungen zu Staaten, die die DDR anerkennen', 0],
        ['Gemeinsame Aufnahme in die Vereinten Nationen 1973', 1],
      ],
      'Blockade, Panzerkonfrontation 1961 und Hallstein-Doktrin verschärften den Gegensatz. Passierscheine, Viermächteabkommen und UNO-Beitritt entschärften ihn.',
    ),
  ],
  [
    'uno',
    'Die Vereinten Nationen nehmen Staaten auf. Lange war die DDR von vielen westlichen Staaten nicht anerkannt.',
    write(
      'In welchem Jahr wurden die Bundesrepublik und die DDR gemeinsam in die Vereinten Nationen aufgenommen?',
      ['1973', 'im Jahr 1973', '18. September 1973', '18.9.1973', '18.09.1973'],
      'Am 18. September 1973, kurz nach Inkrafttreten des Grundlagenvertrags, wurden beide Staaten Mitglieder.',
    ),
  ],
  [
    'ursachen-teilung',
    'Zur Teilung gibt es einfache Erklärungen, die nur eine Seite nennen. Ein historisches Urteil wägt mehrere Ursachen ab.',
    mc(
      'Welches Urteil über die Entstehung der Teilung ist am besten begründet?',
      'Besatzungspolitik und Blockgegensatz wirkten zusammen, Deutsche wirkten mit',
      [
        'Allein die deutschen Parteien haben 1949 über die Teilung frei entschieden',
        'Die Teilung wurde 1945 in Potsdam als Ziel für immer fest beschlossen',
        'Erst der Mauerbau 1961 hat aus einem einzigen Staat zwei gemacht',
      ],
      'In Potsdam sollte Deutschland noch als wirtschaftliche Einheit behandelt werden. Erst der Kalte Krieg und die Entscheidungen der Besatzungsmächte mit deutschen Politikern führten zu zwei Staaten.',
    ),
  ],
  [
    'westfernsehen',
    'Viele Menschen in der DDR konnten Hörfunk und Fernsehen aus dem Westen empfangen. Funkwellen ließen sich an der Grenze nicht so aufhalten wie Menschen und Zeitungen.',
    mc(
      'Was bedeutete der Empfang westlicher Sender für die SED-Herrschaft?',
      'Ihre Darstellung ließ sich mit einer anderen vergleichen',
      [
        'Die Zensur der DDR-Zeitungen wurde dadurch überflüssig',
        'Die DDR durfte dadurch ohne Grenzanlagen auskommen',
        'Die SED konnte damit die Reisefreiheit ersetzen',
      ],
      'Wer beide Seiten sah, merkte Unterschiede zwischen Berichten und Alltag. Das untergrub den Anspruch der SED, allein die Wahrheit zu verkünden.',
    ),
  ],
  [
    'blockfrage',
    'Die Teilung berührte das Leben der Menschen auf viele Weisen. Nicht alles davon hing von den Deutschen selbst ab.',
    multi(
      'Woran zeigte sich, dass die Deutschen in beiden Staaten vom Blockkonflikt abhingen? Wähle alle zutreffenden Punkte.',
      ['Fremde Truppen waren auf beiden Seiten stationiert', 'Über Berlin behielten die vier Mächte Rechte', 'Beide Armeen waren in ein Bündnis eingebunden'],
      ['Beide Staaten waren neutral und ohne Militär', 'Die Grenzen wurden allein in Bonn festgelegt'],
      'Besatzungsrechte, stationierte Truppen und Bündnisse begrenzten die Souveränität. Neutral war keiner der Staaten.',
    ),
  ],
  [
    'quelle-ddr-verfassung',
    'Artikel 1 der DDR-Verfassung von 1968 nennt den Charakter des Staates. Die Verfassung löste die erste Verfassung von 1949 ab.',
    quote(
      'Wer hat laut diesem Artikel die Führung im Staat?',
      'Sie ist die politische Organisation der Werktätigen in Stadt und Land, die gemeinsam unter Führung der Arbeiterklasse und ihrer marxistisch-leninistischen Partei den Sozialismus verwirklichen.',
      'DDR-Verfassung vom 6. April 1968, Artikel 1',
      'Die Arbeiterklasse und ihre Partei, also die SED',
      [
        'Alle zugelassenen Parteien zu gleichen Teilen',
        'Die frei gewählten Regierungen der Länder',
        'Der Ministerpräsident mit eigenem Vetorecht',
      ],
      'Der Artikel schreibt den Führungsanspruch der SED fest. Einen Wechsel der führenden Partei sah die Verfassung damit nicht vor.',
    ),
    'verfassungsvergleich',
  ],
])

// ---------------------------------------------------------------------------
// Besatzungszeit 1945–1949: Entnazifizierung, Parteien, Speziallager, Bodenreform
// ---------------------------------------------------------------------------
const NACHKRIEG = topic('nachkriegs', 'Entnazifizierung', [
  [
    'ziele',
    'Im Sommer 1945 berieten die USA, Großbritannien und die Sowjetunion in Potsdam über Deutschland. Sie einigten sich auf gemeinsame Grundsätze, legten sie aber später verschieden aus.',
    multi(
      'Welche Ziele vereinbarten die Siegermächte in Potsdam für Deutschland? Wähle alle zutreffenden.',
      ['Entmilitarisierung', 'Entnazifizierung', 'Demokratisierung'],
      ['Dauerhafte Aufteilung in mehrere Staaten', 'Einheitliche Planwirtschaft in allen Zonen'],
      'Deutschland sollte entwaffnet, von der NS-Herrschaft gereinigt und demokratisch neu aufgebaut werden. Was „demokratisch“ heißt, verstanden West und Ost verschieden.',
    ),
  ],
  [
    'zeitstrahl',
    'Schon in den ersten anderthalb Jahren wurden in allen Zonen wichtige Weichen gestellt. Manches geschah im Osten früher als im Westen.',
    timeline({
      mode: 'place',
      question: 'Lege die Ereignisse der ersten Nachkriegszeit auf den Zeitstrahl.',
      axis: { unit: 'date', min: '1945-07-01', max: '1946-12-31', step: 'month' },
      events: [
        { label: 'Potsdamer Konferenz', date: '1945-07-17', tolerance: 1 },
        { label: 'Bodenreform in der SBZ beginnt', date: '1945-09-01', tolerance: 1 },
        { label: 'KPD und SPD werden zur SED', date: '1946-04-21', tolerance: 2 },
        { label: 'Urteile im Nürnberger Prozess', date: '1946-10-01', tolerance: 2 },
      ],
      solution: 'Juli 1945 Potsdam, September 1945 Bodenreform, April 1946 SED, Oktober 1946 Nürnberger Urteile',
      explanation: 'Die Konferenz von Potsdam begann im Juli 1945, die Bodenreform im September 1945. Die SED entstand im April 1946, die Urteile gegen die Hauptkriegsverbrecher fielen am 1. Oktober 1946.',
    }),
  ],
  [
    'kategorien',
    'In den Westzonen wurden Millionen Deutsche überprüft. Spruchkammern mit Laienrichtern stuften sie nach dem Grad ihrer Verantwortung ein.',
    sort(
      'Ordne die Gruppen der Entnazifizierung von der schwersten Belastung bis zur Entlastung.',
      ['Hauptschuldige', 'Belastete', 'Minderbelastete', 'Mitläufer', 'Entlastete'],
      'Das Befreiungsgesetz und die Kontrollratsdirektive Nr. 38 unterschieden fünf Gruppen. In den Westzonen wurde gut die Hälfte als Mitläufer eingestuft, viele Verfahren wurden eingestellt.',
    ),
    'spruchkammer',
  ],
  [
    'mitlaeufer',
    'Die Spruchkammern stützten sich nicht nur auf Fragebogen, sondern auch auf Unterlagen, die Betroffene selbst beibrachten. Manche davon bekamen im Volksmund einen Spitznamen.',
    mc(
      'Was meinte man mit einem „Persilschein“?',
      'Eine entlastende Erklärung durch andere Personen',
      [
        'Eine Bescheinigung über den Bezug von Waschmittel',
        'Eine Urkunde über die Rückgabe von Eigentum',
        'Einen Ausweis für Reisen in eine andere Zone',
      ],
      'Mit solchen Bescheinigungen „wusch“ man sich rein. Sie trugen dazu bei, dass auch stärker Belastete oft glimpflich davonkamen.',
    ),
    'spruchkammer',
  ],
  [
    'begriffe',
    'Die Besatzungsmächte griffen mit verschiedenen Mitteln in Wirtschaft und Gesellschaft ein. Manche trafen einzelne Personen, andere ganze Betriebe.',
    match(
      'Was bedeutet der Begriff aus der Besatzungszeit? Ordne zu.',
      [
        ['Demontage', 'Abbau von Maschinen und Anlagen als Entschädigung'],
        ['Internierung', 'Festhalten in Lagern ohne vorheriges Urteil'],
        ['Fragebogen', 'Schriftliche Auskunft über das Verhalten in der NS-Zeit'],
        ['Spruchkammer', 'Gremium, das über den Grad der Belastung entschied'],
      ],
      'Volksentscheid über eine neue Verfassung',
      'Die Sowjetunion baute besonders viele Anlagen ab. Fragebogen und Spruchkammern prägten vor allem die Entnazifizierung in den Westzonen.',
    ),
  ],
  [
    'zonen-vergleich',
    'Die Besatzungsmächte setzten die gemeinsamen Ziele unterschiedlich um. Im Osten verband die Sowjetunion die Säuberung mit dem Umbau der Gesellschaft.',
    classify(
      'Westzonen oder Sowjetische Besatzungszone? Ordne zu.',
      ['Westzonen', 'Sowjetische Zone'],
      [
        ['Verfahren vor Spruchkammern mit Laienrichtern', 0],
        ['Entlassungen als Anlass, neue Funktionäre einzusetzen', 1],
        ['Lange Fragebogen mit mehr als 100 Fragen', 0],
        ['Großgrundbesitz wird ohne Entschädigung enteignet', 1],
        ['Speziallager der Geheimpolizei NKWD', 1],
        ['Gesetz zur Befreiung von Nationalsozialismus und Militarismus', 0],
      ],
      'Im Westen standen Verfahren gegen einzelne Personen im Vordergrund. Im Osten verbanden sich Säuberung, Enteignung und Macht der neuen Führung.',
    ),
    'zonen',
  ],
  [
    'karte',
    'Berlin lag mitten in einer Zone, wurde aber gemeinsam verwaltet. Die Stadt war selbst in vier Teile geteilt.',
    map({
      mode: 'color',
      map: 'deutschland-1945',
      question: 'Färbe die Zonen ein: Welche verwaltete eine westliche Macht, welche die Sowjetunion?',
      categories: ['westliche Macht', 'Sowjetunion'],
      regions: ['britisch', 'amerikanisch', 'franzoesisch', 'sowjetisch'],
      answers: { 'westliche Macht': ['britisch', 'amerikanisch', 'franzoesisch'], Sowjetunion: ['sowjetisch'] },
      names: false,
      solution: 'Westlich: britische, amerikanische und französische Zone. Östlich: sowjetische Zone.',
      explanation: 'Die Briten verwalteten den Nordwesten, die Amerikaner den Süden, die Franzosen den Südwesten und die Sowjets den Osten.',
    }),
  ],
  [
    'bodenreform',
    'Im Herbst 1945 begann in der Sowjetischen Zone eine Umverteilung von Land. Sie traf besonders Gutsbesitzer mit großen Flächen.',
    cause(
      'Verbinde Maßnahmen der Bodenreform mit ihren Folgen.',
      [
        ['Güter über 100 Hektar werden enteignet', 'Alte Besitzer verlieren Land und oft ihre Heimat'],
        ['Land wird an Landarbeiter und Vertriebene verteilt', 'Viele kleine Höfe von Neubauern entstehen'],
        ['Den Neubauern fehlen Vieh, Geräte und Gebäude', 'Ein Teil gibt nach kurzer Zeit wieder auf'],
        ['Die neuen Höfe sind klein', 'Sie lassen sich später leichter zu Genossenschaften vereinen'],
      ],
      'Die Enteignung traf auch Menschen ohne NS-Belastung. Die kleinen Höfe blieben oft schwach, was die spätere Kollektivierung begünstigte.',
    ),
    'bodenreform',
  ],
  [
    'quelle-plakat',
    'Die Bodenreform wurde von der Besatzungsmacht und der KPD mit einprägsamen Losungen beworben. Eine Losung nennt ein Ziel und lässt anderes weg.',
    quote(
      'Was verschweigt diese Losung zur Bodenreform?',
      'Junkerland in Bauernhand',
      'Losung der Bodenreform, 1945',
      'Dass Enteignete oft vertrieben wurden',
      [
        'Dass Bauern Land erhalten sollten',
        'Dass große Güter betroffen waren',
        'Dass die Reform auf dem Land stattfand',
      ],
      'Die Losung zeigt nur die Gewinner. Wer über 100 Hektar besaß, verlor nicht nur das Land, sondern oft auch Haus und Besitz und musste den Kreis verlassen.',
    ),
    'bodenreform',
  ],
  [
    'sed-weg',
    'KPD und SPD wollten beide die Folgen der NS-Zeit überwinden. Ob sie sich vereinigen sollten, war unter Sozialdemokraten heftig umstritten.',
    classify(
      'Gründung der SED: Was spricht für freiwilliges Mitwirken, was für Druck?',
      ['Freiwillige Unterstützung', 'Druck und Zwang'],
      [
        ['Manche Mitglieder wollten die Spaltung der Arbeiterbewegung überwinden', 0],
        ['Die Besatzungsmacht förderte die Vereinigung massiv', 1],
        ['In vielen Orten bildeten sich gemeinsame Ausschüsse beider Parteien', 0],
        ['Gegner der Vereinigung riskierten Verhaftung', 1],
        ['Eine Urabstimmung der SPD durfte nur in West-Berlin stattfinden', 1],
        ['Teile der SPD drängten stärker zur Einheit als die KPD-Führung', 0],
      ],
      'Es gab echte Befürworter, doch in der Sowjetischen Zone fehlte eine freie Entscheidung. Deshalb spricht man meist von Zwangsvereinigung.',
    ),
    'sed',
  ],
  [
    'sed-urteil',
    'Ende März 1946 stimmten die SPD-Mitglieder in den Westsektoren Berlins über das Verhältnis zur KPD ab. Eine Mehrheit befürwortete dabei gemeinsames Arbeiten mit den Kommunisten.',
    mc(
      '1946 stimmten SPD-Mitglieder in den Westsektoren Berlins ab: Rund 82 Prozent waren gegen eine sofortige Vereinigung mit der KPD. Was lässt sich daraus schließen?',
      'Die meisten Befragten wollten keine rasche Einheitspartei',
      [
        'Die meisten Befragten lehnten jeden Kontakt zur KPD ab',
        'Die SPD löste sich noch im März 1946 in ganz Berlin auf',
        'Die KPD durfte in den Westsektoren nicht mehr arbeiten',
      ],
      'Die Ablehnung galt der sofortigen Vereinigung, nicht jeder Zusammenarbeit. Im Sowjetsektor und in der Sowjetischen Zone verhinderte die Besatzungsmacht eine solche Abstimmung.',
    ),
    'sed',
  ],
  [
    'speziallager',
    'Nach 1945 betrieb die sowjetische Geheimpolizei NKWD in ihrer Zone zehn Speziallager. Einige lagen auf dem Gelände früherer nationalsozialistischer Lager wie Buchenwald und Sachsenhausen.',
    mc(
      'Welche Aussage über die sowjetischen Speziallager trifft zu?',
      'Viele saßen ohne Gerichtsurteil unter harten Bedingungen ein',
      [
        'Alle Häftlinge waren vorher von deutschen Gerichten verurteilt',
        'Die Lager standen unter Aufsicht der westlichen Besatzungsmächte',
        'Die Lager wurden schon Ende 1945 vollständig wieder aufgelöst',
      ],
      'Die Speziallager bestanden bis 1950, etwa in Bautzen. Haftbedingungen und Hunger führten zu vielen Todesfällen.',
    ),
    'lager',
  ],
  [
    'lager-ort',
    'Die sowjetische Besatzungsmacht nutzte für ihre Lager auch ältere Haftanstalten. Eine sächsische Stadt wurde dadurch auf Jahrzehnte zum Sinnbild politischer Verfolgung.',
    map({
      mode: 'select',
      map: 'sachsen',
      question: 'Tippe auf die Stadt, in deren „Gelbem Elend“ ein sowjetisches Speziallager eingerichtet wurde.',
      places: ['bautzen', 'dresden', 'leipzig', 'chemnitz', 'plauen'],
      targets: ['bautzen'],
      names: true,
      solution: 'Bautzen',
      explanation: 'Die Haftanstalt Bautzen I, im Volksmund „Gelbes Elend“, diente als sowjetisches Speziallager Nr. 4. Bautzen II war später ein Gefängnis der Staatssicherheit.',
    }),
    'lager',
  ],
  [
    'westen-nach',
    'Die Entnazifizierung endete in den Westzonen rasch. Schon 1951 regelte ein Gesetz die Rückkehr vieler früherer Beamter in den Dienst.',
    source({
      mode: 'text',
      question: 'Zwei Urteile zur Entnazifizierung um 1950: Markiere, was die Säuberung als zu hart und was sie als zu milde bewertet.',
      source: example('Leserbriefe', 1950),
      categories: ['zu hart', 'zu milde'],
      segments: [
        { text: 'Man hat auch kleine Angestellte wegen einer Mitgliedskarte entlassen.', category: 'zu hart' },
        { text: 'Die Zeitung erschien damals noch zweimal in der Woche.' },
        { text: 'Richter aus der NS-Zeit sitzen wieder auf ihren Stühlen.', category: 'zu milde' },
        { text: 'Viele Unschuldige mussten monatelang auf ihr Verfahren warten.', category: 'zu hart' },
        { text: 'Die großen Verantwortlichen kommen mit Geldbußen davon.', category: 'zu milde' },
      ],
      solution: 'Zu hart: kleine Angestellte entlassen, Unschuldige warten. Zu milde: Richter zurück, Geldbußen für Verantwortliche.',
      explanation: 'Kritik kam aus entgegengesetzten Richtungen. Beides zusammen zeigt, wie schwer eine gerechte Überprüfung von Millionen Menschen war.',
    }),
  ],
  [
    'nuernberg',
    'Führende Vertreter des NS-Regimes mussten sich vor einem gemeinsamen Gericht der Alliierten verantworten. Die Verfahren legten erstmals viele Verbrechen öffentlich offen.',
    write(
      'In welcher Stadt wurden die Hauptkriegsverbrecher vor einem Internationalen Militärgerichtshof angeklagt?',
      ['Nürnberg', 'Nuernberg', 'in Nürnberg'],
      'Der Prozess fand 1945/46 in Nürnberg statt, am 1. Oktober 1946 wurden die Urteile verkündet.',
    ),
  ],
])

// ---------------------------------------------------------------------------
// Sachsen in der SBZ 1945–1952
// ---------------------------------------------------------------------------
const SACHSEN_SBZ = topic('sachsen-sbz', 'Sowjetische Besatzungszone', [
  [
    'leipzig-wechsel',
    'Im Frühjahr 1945 erreichten amerikanische Truppen zuerst Leipzig. Die Alliierten hatten aber schon vorher vereinbart, wie die Zonen verlaufen sollten.',
    cause(
      'Verbinde Ursache und Folge im Sommer 1945.',
      [
        ['Die Siegermächte haben die Zonen vorab festgelegt', 'Die US-Truppen räumen Leipzig wieder'],
        ['Die Rote Armee übernimmt die Stadt', 'Die Sowjetische Militäradministration bestimmt die Verwaltung'],
        ['Die Versorgung ist zusammengebrochen', 'Die Bevölkerung leidet Hunger und Wohnungsnot'],
      ],
      'Sachsen gehörte zur Sowjetischen Besatzungszone. Deshalb zogen sich die Amerikaner zurück, und am 2. Juli 1945 übernahm die Rote Armee Leipzig.',
    ),
    'besatzungswechsel',
  ],
  [
    'leipzig-datum',
    'Leipzig wurde innerhalb weniger Wochen von zwei verschiedenen Mächten besetzt. Der Wechsel hing mit Vereinbarungen aus dem Krieg zusammen.',
    mc(
      'Welche Macht besetzte Leipzig im April 1945 zuerst?',
      'Die Vereinigten Staaten, später übernahm die Rote Armee',
      [
        'Die Rote Armee, später übernahmen die Vereinigten Staaten',
        'Großbritannien, später übernahm Frankreich die Stadt',
        'Frankreich, später übernahm Großbritannien die Stadt',
      ],
      'Amerikanische Truppen erreichten die Stadt am 18. April 1945. Am 2. Juli übernahm die Sowjetunion.',
    ),
    'besatzungswechsel',
  ],
  [
    'volksentscheid-kreis',
    'Am 30. Juni 1946 stimmten die Sachsen über die Enteignung von Betrieben ab, die man Kriegs- und Naziverbrechern zuordnete. Es war der einzige Volksentscheid dieser Art in der Zone.',
    pie({
      question: 'Volksentscheid in Sachsen 1946: 77,6 % Ja, 16,6 % Nein, 5,8 % ungültig. Stelle das Ergebnis gerundet als Kreisdiagramm dar (Schritte von 2 %).',
      categories: ['Ja', 'Nein', 'ungültig'],
      percents: [78, 16, 6],
      snapPercent: 2,
      solution: 'Ja 78 %, Nein 16 %, ungültig 6 %',
      explanation: 'Die Zustimmung war deutlich. Die Abstimmung fand aber unter Besatzung und mit starker Werbung der Befürworter statt.',
    }),
    'volksentscheid',
  ],
  [
    'volksentscheid-deutung',
    'Ein Ergebnis mit großer Mehrheit sagt nicht alles. Man muss auch fragen, unter welchen Bedingungen abgestimmt wurde.',
    source({
      mode: 'text',
      question: 'Volksentscheid in Sachsen 1946: Markiere, was für die Vorlage spricht und was Zweifel an Fairness oder Verfahren äußert.',
      source: example('Gespräch in einer Werkhalle', 1946),
      categories: ['Zustimmung', 'Zweifel'],
      segments: [
        { text: 'Wer am Krieg verdient hat, soll seinen Betrieb abgeben.', category: 'Zustimmung' },
        { text: 'Die Sirene hat heute früher geheult als sonst.' },
        { text: 'Aber wer prüft, ob jeder Besitzer wirklich schuldig ist?', category: 'Zweifel' },
        { text: 'Die Fabrik gehört besser denen, die darin arbeiten.', category: 'Zustimmung' },
        { text: 'Mit so viel Werbung auf einer Seite ist kaum jemand unbeeinflusst.', category: 'Zweifel' },
      ],
      solution: 'Zustimmung: Kriegsgewinner abgeben, Arbeitern gehören. Zweifel: Schuld prüfen, einseitige Werbung.',
      explanation: 'Auch Befürworter einer Bestrafung konnten fragen, ob jeder einzelne Fall gerecht geprüft war.',
    }),
  ],
  [
    'volksentscheid-ort',
    'Betriebe wurden 1946 in allen Ländern der Sowjetischen Zone enteignet. Die Wege, auf denen die Länder das beschlossen, waren aber nicht überall gleich.',
    mc(
      'Was war an der Enteignung von Betrieben in Sachsen 1946 besonders?',
      'Die Enteignung wurde per Volksentscheid beschlossen',
      [
        'Die Enteignung wurde von den US-Behörden angeordnet',
        'Die Enteignung betraf allein kirchlichen Grundbesitz',
        'Die Enteignung wurde nach wenigen Wochen zurückgenommen',
      ],
      'In Thüringen, Sachsen-Anhalt, Brandenburg und Mecklenburg erließen die Verwaltungen Verordnungen. In Sachsen stimmte die Bevölkerung ab.',
    ),
    'volksentscheid',
  ],
  [
    'landtag',
    'Im Oktober 1946 wählte Sachsen seinen Landtag. Die neue Einheitspartei hoffte auf eine klare Mehrheit.',
    match(
      'Landtagswahl Sachsen 1946: Ordne jeder Partei ihren Stimmenanteil zu.',
      [
        ['SED', 'rund 49 Prozent'],
        ['LDP', 'rund 25 Prozent'],
        ['CDU', 'rund 23 Prozent'],
      ],
      'rund 70 Prozent',
      'Die SED verfehlte trotz Unterstützung der Besatzungsmacht knapp die absolute Mehrheit. LDP und CDU lagen nahe beieinander.',
    ),
    'landtag',
  ],
  [
    'landtag-urteil',
    'Die Wahl von 1946 war die letzte, bei der Parteien in Sachsen noch um Stimmen konkurrierten. Sie fand dennoch unter ungleichen Bedingungen statt.',
    write(
      'Welche neue Partei wurde bei der sächsischen Landtagswahl 1946 stärkste Kraft, verfehlte aber die absolute Mehrheit?',
      ['SED', 'Sozialistische Einheitspartei Deutschlands', 'die SED', 'Sozialistische Einheitspartei'],
      'Die SED erhielt rund 49 Prozent. LDP und CDU kamen zusammen auf fast ebenso viele Stimmen.',
    ),
    'landtag',
  ],
  [
    'messe',
    'Leipzig war schon lange eine Messestadt. Nach dem Krieg sollte der Neubeginn auch nach außen sichtbar werden.',
    mc(
      'Was wollte man mit der „Friedensmesse“ im Mai 1946 in Leipzig vor allem zeigen?',
      'Normalität und wirtschaftliche Leistungskraft',
      [
        'Den Anschluss Sachsens an die Westzonen',
        'Die Aufstellung einer neuen Armee',
        'Die Rückgabe aller enteigneten Betriebe',
      ],
      'Die erste Messe nach dem Krieg sollte zeigen, dass das Leben weitergeht und wieder produziert wird.',
    ),
  ],
  [
    'chemnitz',
    'Die sozialistische Führung benannte Städte und Straßen um, um an Vorbilder zu erinnern. Davon war auch eine große sächsische Industriestadt betroffen.',
    map({
      mode: 'select',
      map: 'sachsen',
      question: 'Tippe auf die Stadt, die ab 1953 Karl-Marx-Stadt hieß.',
      places: ['chemnitz', 'leipzig', 'dresden', 'zwickau', 'goerlitz'],
      targets: ['chemnitz'],
      names: false,
      solution: 'Chemnitz',
      explanation: 'Chemnitz hieß vom 10. Mai 1953 bis 1990 Karl-Marx-Stadt. Es war eine wichtige Industriestadt.',
    }),
    'karl-marx-stadt',
  ],
  [
    'umbenennung',
    'Die Umbenennung einer Stadt ist mehr als eine neue Schrift auf den Schildern. Chemnitz trug den Namen Karl-Marx-Stadt fast vier Jahrzehnte lang, bis erneut entschieden wurde.',
    classify(
      'Chemnitz wechselte 1953 und 1990 den Namen. Ordne jede Angabe zu.',
      ['Umbenennung 1953', 'Rückbenennung 1990'],
      [
        ['Die Führung entschied ohne Abstimmung der Einwohner.', 0],
        ['Die Einwohner wurden nach ihrer Meinung gefragt.', 1],
        ['Die Stadt sollte Karl Marx ehren.', 0],
        ['Rund 76 Prozent sprachen sich für Chemnitz aus.', 1],
      ],
      '1953 beschlossen SED-Führung und Regierung den neuen Namen. 1990 sprachen sich rund 76 Prozent der Abstimmenden für Chemnitz aus.',
    ),
    'karl-marx-stadt',
  ],
  [
    'laender',
    'Die Länder der Sowjetischen Zone bestanden nach Gründung der DDR noch eine Weile. 1952 ersetzte die Führung sie durch kleinere Verwaltungseinheiten.',
    match(
      'Ab 1952 gab es in Sachsen drei Bezirke. Welche Beschreibung passt zu welchem?',
      [
        ['Bezirk Dresden', 'Elbe, Residenzstadt mit den Kunstsammlungen'],
        ['Bezirk Leipzig', 'Messestadt an der Pleiße'],
        ['Bezirk Karl-Marx-Stadt', 'Industrieraum am Erzgebirge mit Zwickau und Plauen'],
      ],
      'Ostseehafen mit großer Werft',
      'Die 14 Bezirke der DDR ersetzten 1952 die Länder. Der Bezirk Karl-Marx-Stadt umfasste auch Zwickau und Plauen.',
    ),
  ],
  [
    'bezirke-grund',
    'Ein Zentralstaat braucht Verwaltungen, die Anordnungen schnell weitergeben. Eigene Länderregierungen können dem im Weg stehen.',
    mc(
      'Welches Ziel passt zur Auflösung der Länder 1952 am besten?',
      'Die Verwaltung sollte straffer von Berlin aus gelenkt werden',
      [
        'Die Länder sollten mehr eigene Gesetze beschließen dürfen',
        'Die Verwaltung sollte den westlichen Ländern angeglichen werden',
        'Die Städte sollten eigene Regierungen mit Vetorecht erhalten',
      ],
      'Mit der Verwaltungsreform übernahmen die Bezirke die Aufgaben der Landesregierungen. Die Macht rückte näher an die SED-Führung.',
    ),
  ],
  [
    'goerlitz-grenze',
    'Nach dem Krieg verschob sich die deutsche Ostgrenze weit nach Westen. In Sachsen verläuft sie seither an einem Fluss, an dem auch Städte liegen.',
    mc(
      'Was bedeutete die neue Grenze an der Neiße für die Stadt Görlitz?',
      'Die Stadt wurde geteilt, der Ostteil kam zu Polen',
      [
        'Die ganze Stadt kam unter polnische Verwaltung',
        'Die ganze Stadt wurde der Tschechoslowakei zugeteilt',
        'Die vier Mächte verwalteten die Stadt gemeinsam',
      ],
      'Die Stadtteile östlich der Lausitzer Neiße bilden seit 1945 die polnische Stadt Zgorzelec. In das deutsche Görlitz kamen viele Vertriebene.',
    ),
  ],
  [
    'vertriebene',
    'In die Sowjetische Zone kamen Millionen Menschen aus den früheren deutschen Ostgebieten. In der amtlichen Sprache nannte man sie anders als im Westen.',
    write(
      'Wie nannten die Behörden der Sowjetischen Zone die aus dem Osten Vertriebenen?',
      ['Umsiedler', 'als Umsiedler', 'Umsiedlerinnen und Umsiedler', 'Umsiedlern', 'Neusiedler'],
      'Das Wort „Umsiedler“ vermied den Vorwurf der Vertreibung an die verbündeten Staaten. Viele von ihnen erhielten Land aus der Bodenreform.',
    ),
  ],
  [
    'zeitstrahl',
    'Von der Besetzung bis zur Auflösung des Landes Sachsen vergingen sieben Jahre. In dieser Zeit entstanden neue Herrschaftsstrukturen.',
    timeline({
      mode: 'place',
      question: 'Lege die sächsischen Stationen auf den Zeitstrahl.',
      axis: { min: 1944, max: 1954, step: 1, tickStep: 2 },
      events: [
        { label: 'Volksentscheid über Enteignungen', year: 1946, tolerance: 0 },
        { label: 'Länder werden durch Bezirke ersetzt', year: 1952, tolerance: 0 },
        { label: 'Chemnitz wird Karl-Marx-Stadt', year: 1953, tolerance: 0 },
        { label: 'Gründung der DDR', year: 1949, tolerance: 1 },
      ],
      solution: '1946 Volksentscheid, 1949 DDR, 1952 Bezirke, 1953 Karl-Marx-Stadt',
      explanation: 'Der Volksentscheid fand 1946 statt, die DDR entstand 1949. 1952 wurden die Länder aufgelöst, 1953 bekam Chemnitz den neuen Namen.',
    }),
    'karl-marx-stadt',
  ],
])

// ---------------------------------------------------------------------------
// Teilung Deutschlands und Berlins: Währungsreform, Blockade, Luftbrücke
// ---------------------------------------------------------------------------
const TEILUNG = topic('teilung', 'Berlin-Blockade', [
  [
    'zeitstrahl',
    'Zwischen Anfang 1948 und Sommer 1949 überschlugen sich die Ereignisse in und um Berlin. Die Schritte der einen Seite lösten Antworten der anderen aus.',
    timeline({
      mode: 'place',
      question: 'Lege die Ereignisse der Berlin-Krise auf den Zeitstrahl.',
      axis: { unit: 'date', min: '1948-01-01', max: '1949-12-31', step: 'month' },
      events: [
        { label: 'Londoner Konferenz beginnt', date: '1948-02-23', tolerance: 2 },
        { label: 'Neues Geld in den Westzonen', date: '1948-06-20', tolerance: 1 },
        { label: 'Reuter: „Schaut auf diese Stadt!“', date: '1948-09-09', tolerance: 1 },
        { label: 'Ende der Blockade', date: '1949-05-12', tolerance: 2 },
      ],
      solution: 'Februar 1948 London, Juni 1948 Währungsreform, September 1948 Reuters Rede, Mai 1949 Ende der Blockade',
      explanation: 'Die Londoner Konferenz bereitete den Weststaat vor. Die Währungsreform im Juni 1948 war der Anlass der Blockade, die erst im Mai 1949 endete.',
    }),
    'blockade-verlauf',
  ],
  [
    'sektoren',
    'Berlin war wie das ganze Land unter den Siegermächten aufgeteilt. Die Stadt lag mitten in der sowjetischen Zone.',
    map({
      mode: 'color',
      map: 'deutschland-1945',
      question: 'Färbe die Berliner Sektoren ein: Welche gehörten später zu West-Berlin, welcher zu Ost-Berlin?',
      window: [640, 455, 740, 530],
      regions: ['berlin-britisch', 'berlin-franzoesisch', 'berlin-amerikanisch', 'berlin-sowjetisch'],
      categories: ['West-Berlin', 'Ost-Berlin'],
      answers: { 'West-Berlin': ['berlin-britisch', 'berlin-franzoesisch', 'berlin-amerikanisch'], 'Ost-Berlin': ['berlin-sowjetisch'] },
      names: false,
      solution: 'West-Berlin: britischer, französischer, amerikanischer Sektor; Ost-Berlin: sowjetischer Sektor',
      explanation: 'Aus den drei westlichen Sektoren wurde West-Berlin. Der sowjetische Sektor im Osten wurde später Hauptstadt der DDR.',
    }),
    'sektoren',
  ],
  [
    'ursache-kette',
    'Die Blockade war keine plötzliche Laune. Sie stand am Ende einer Kette von Entscheidungen beider Seiten.',
    cause(
      'Verbinde jede Ursache mit ihrer unmittelbaren Folge.',
      [
        ['Die Westmächte planen einen westdeutschen Staat', 'Die Sowjetunion verschärft den Druck'],
        ['In den Westzonen wird neues Geld eingeführt', 'Die Sowjetunion führt eigenes neues Geld in ihrer Zone ein'],
        ['Die Sowjetunion sperrt Straßen, Schienen und Wasserwege', 'Der Westen versorgt West-Berlin aus der Luft'],
        ['Die Versorgung aus der Luft gelingt über Monate', 'Moskau hebt die Sperren wieder auf'],
      ],
      'Planung des Weststaats und Währungsreform führten zur Krise. Die Luftbrücke zeigte, dass Druck allein den Westen nicht vertrieb.',
    ),
  ],
  [
    'reuter',
    'Ernst Reuter, ein Sozialdemokrat, war während der Blockade die bekannteste Stimme der West-Berliner. Er sprach im September 1948 vor rund 300 000 Menschen.',
    quote(
      'Was wollte Ernst Reuter mit diesem Appell während der Berlin-Blockade erreichen?',
      '„Ihr Völker der Welt […] Schaut auf diese Stadt […]“',
      'Ernst Reuter, Rede vor dem Reichstagsgebäude, 9. September 1948',
      'Die Westmächte sollten West-Berlin nicht aufgeben',
      [
        'Die Westmächte sollten West-Berlin für neutral erklären',
        'Die Berliner sollten sich im Ostsektor anmelden',
        'Die Berliner sollten die Stadt nach Westen verlassen',
      ],
      'Reuter fuhr fort, die Völker dürften diese Stadt und ihre Bevölkerung nicht preisgeben. Er suchte Beistand weit über Berlin hinaus.',
    ),
  ],
  [
    'luftbruecke',
    'Wochenlang landeten Flugzeuge in kurzen Abständen in West-Berlin. Die Besatzungen kamen vor allem aus den USA und Großbritannien.',
    multi(
      'Was traf auf die Versorgung während der Blockade zu? Wähle alle zutreffenden Aussagen.',
      ['Lebensmittel und Kohle kamen mit Flugzeugen', 'Strom und Gas waren oft abgeschaltet', 'Die Rationen blieben knapp'],
      ['Panzer räumten die Autobahn mit Gewalt frei', 'Die West-Berliner konnten ungehindert aus dem Umland einkaufen'],
      'Die Luftbrücke brachte die Grundversorgung, doch Strom, Kohle und Nahrung blieben knapp. Die Westmächte vermieden einen militärischen Durchbruch.',
    ),
    'versorgung',
  ],
  [
    'angebot',
    'Die sowjetische Seite bot im Sommer 1948 an, auch West-Berliner mit Lebensmitteln zu versorgen. Wer das nutzte, musste sich in einem Ost-Berliner Bezirk anmelden.',
    mc(
      'Während der Blockade konnten sich West-Berliner im Ostsektor für Lebensmittel anmelden. Warum lehnten viele das Angebot wohl ab?',
      'Sie wollten sich nicht an die östliche Verwaltung binden',
      [
        'Sie durften den Sowjetsektor seit Juni nicht mehr betreten',
        'Sie hielten die Lebensmittelkarten für abgeschafft',
        'Sie bekamen bereits mehr Essen als vor dem Krieg',
      ],
      'Eine Anmeldung im Osten hätte die eigene Stadthälfte schwächen und die östliche Seite stärken können.',
    ),
  ],
  [
    'tagebuch',
    'Wer während der Blockade lebte, erinnert sich oft an Kleinigkeiten des Alltags. Solche Berichte zeigen, was eine politische Krise im Haushalt bedeutet.',
    source({
      mode: 'evidence',
      question: 'Markiere die Sätze, die eine Versorgungsnot zeigen.',
      source: example('Tagebuch einer Berlinerin', 1948),
      statement: 'Die Familie musste mit sehr wenig auskommen.',
      segments: [
        { text: 'Heute hat unsere Nachbarin Geburtstag.' },
        { text: 'Abends sitzen wir wieder ohne Licht in der Küche.', evidence: true },
        { text: 'Die Kartoffeln gibt es nur noch getrocknet und abgezählt.', evidence: true },
        { text: 'Über uns brummen die Flugzeuge im Minutentakt.' },
        { text: 'Für den Ofen reicht die Kohle nicht einmal eine Woche.', evidence: true },
      ],
      solution: 'kein Licht, abgezählte Trockenkartoffeln, zu wenig Kohle',
      explanation: 'Dunkelheit, rationierte Nahrung und fehlende Kohle zeigen den Mangel. Geburtstag und Flugzeuge belegen ihn nicht.',
    }),
  ],
  [
    'sichtweisen',
    'Über die Blockade erzählten die Zeitungen in Ost und West ganz verschiedene Geschichten. Beide Seiten wollten die Schuld beim Gegner sehen.',
    classify(
      'Berlin-Blockade: Welche Deutung stammt eher aus östlicher, welche aus westlicher Sicht?',
      ['Östliche Deutung', 'Westliche Deutung'],
      [
        ['Die Sperren schützen die Zone vor dem neuen Westgeld', 0],
        ['Die Sowjetunion will die Stadt aushungern', 1],
        ['Die Westmächte spalten mit der Währungsreform das Land', 0],
        ['Die Luftbrücke ist ein Zeichen der Solidarität', 1],
        ['Die Flugzeuge dienen nur der Kriegspropaganda', 0],
        ['Berlin ist ein Vorposten der Freiheit', 1],
      ],
      'Der Osten erklärte die Sperren mit der Währungsreform, der Westen sah Erpressung. Ein historisches Urteil prüft beide Begründungen.',
    ),
  ],
  [
    'begriffe',
    'Aus diesen Monaten stammen Wörter, die bis heute gebraucht werden. Sie stehen für Einrichtungen und Ereignisse der Nachkriegszeit.',
    match(
      'Ordne jedem Begriff die passende Erklärung zu.',
      [
        ['Trizone', 'Die drei westlichen Besatzungszonen zusammen'],
        ['D-Mark', 'Neue Währung in den Westzonen'],
        ['Rosinenbomber', 'Transportflugzeuge, die auch Süßes abwarfen'],
        ['Londoner Empfehlungen', 'Beschlüsse der Westmächte für einen Weststaat'],
      ],
      'Abkommen, das alle vier Zonen wieder vereinigte',
      'Den Spitznamen erhielten die Flugzeuge, weil der Pilot Gail Halvorsen Süßigkeiten an kleinen Fallschirmen abwarf.',
    ),
  ],
  [
    'luftkorridore',
    'Die Westsektoren Berlins lagen mitten in der sowjetischen Zone. Wie die Westmächte dorthin gelangen durften, war 1945 für die einzelnen Verkehrswege unterschiedlich geregelt worden.',
    mc(
      'Weshalb konnte die Sowjetunion die Flüge nach West-Berlin nicht einfach verbieten?',
      'Sie hatte den Westmächten Luftkorridore schriftlich zugesagt',
      [
        'West-Berlin gehörte damals schon zur neuen Bundesrepublik',
        'Der Marshallplan schrieb ihr freie Flüge nach Berlin vor',
        'Die Vereinten Nationen überwachten damals jeden der Flüge',
      ],
      'Drei Luftkorridore waren seit November 1945 schriftlich zugesagt. Für die Zufahrtswege zu Lande gab es keine ebenso klare Vereinbarung.',
    ),
  ],
  [
    'wahl-1948',
    'Trotz der Krise wählte West-Berlin im Dezember 1948 ein neues Stadtparlament. Im Sowjetsektor durfte nicht gewählt werden.',
    pie({
      question: 'Berliner Wahl im Dezember 1948 (nur Westsektoren): SPD 64,5 %, CDU 19,4 %, LDP 16,1 %. Runde auf gerade Prozentzahlen und stelle das Ergebnis als Kreisdiagramm dar.',
      categories: ['SPD', 'CDU', 'LDP'],
      percents: [64, 20, 16],
      snapPercent: 2,
      solution: 'etwa SPD 64 %, CDU 20 %, LDP 16 %',
      explanation: 'Die SPD gewann deutlich, und Ernst Reuter wurde Oberbürgermeister. Die Wahlbeteiligung war mit rund 86 Prozent hoch, die SED trat nicht an.',
    }),
  ],
  [
    'sortieren',
    'Von der Besatzung bis zur Gründung des Weststaats folgten die Schritte dicht aufeinander. Ihre Ordnung erklärt, was Anlass und was Folge war.',
    sort(
      'Ordne chronologisch (ältestes zuerst).',
      [
        'Einteilung Berlins in Sektoren',
        'Beginn der Londoner Sechsmächtekonferenz',
        'Einführung der D-Mark im Westen',
        'Beginn der Sperrung der Zufahrtswege',
        'Aufhebung der Blockade',
        'Verkündung des Grundgesetzes',
      ],
      'Sektoren 1945, London Februar 1948, D-Mark 20. Juni 1948, Blockade 24. Juni 1948, Ende 12. Mai 1949, Grundgesetz 23. Mai 1949.',
    ),
    'blockade-verlauf',
  ],
  [
    'westbild',
    'Die Westmächte waren 1945 als Sieger nach Berlin gekommen. Die Monate der Blockade veränderten ihr Verhältnis zur Bevölkerung im Westteil der Stadt.',
    mc(
      'Wie sahen viele West-Berliner die Westmächte nach der Blockade?',
      'Weniger als Besatzer, mehr als Schutzmächte',
      [
        'Weniger als Helfer, mehr als Urheber der Not',
        'Als Beobachter, die sich aus allem heraushielten',
        'Als Gegner, die man bald loswerden wollte',
      ],
      'Die Versorgung aus der Luft schuf Vertrauen. Aus den Siegern wurden für viele Menschen Verbündete und Schutzmächte.',
    ),
    'versorgung',
  ],
  [
    'folge',
    'Die Blockade endete ohne Krieg. Dennoch blieben ihre Folgen lange spürbar. Sie begann im Juni 1948 und wurde im Mai 1949 aufgehoben.',
    mc(
      'Welche Folge hatte die Berlin-Blockade für das Verhältnis der beiden deutschen Teile?',
      'Die Spaltung vertiefte sich, West-Berlin rückte zum Westen',
      [
        'Die vier Mächte verwalteten Berlin seitdem wieder gemeinsam',
        'Die Sowjetzone schloss sich den Londoner Beschlüssen an',
        'West-Berlin wurde eine neutrale Stadt ohne Besatzung',
      ],
      'Die Stadt erhielt zwei Verwaltungen. West-Berlin blieb unter Schutz der drei Westmächte.',
    ),
  ],
  [
    'foto-luftbruecke',
    'Während der Blockade landeten in West-Berlin Tag und Nacht Flugzeuge. Am Boden musste jede Ladung rasch weitergebracht werden.',
    source({
      mode: 'image',
      question: 'Deute das Foto von 1948: Ordne jedem Punkt die passende Deutung zu.',
      source: original('U.S. Air Force', 'Transportflugzeuge auf dem Flughafen Tempelhof', 1948, 'Fotografie aus der Zeit der Luftbrücke, 1948/49'),
      image: { src: '/history/ge-k10p8-luftbruecke-c47.jpg', alt: 'Schwarzweißfoto: Eine Reihe von Propellerflugzeugen steht auf einem Vorfeld, an ihren Türen halten Lastwagen mit gestapelten Kisten.', attribution: 'U.S. Air Force, gemeinfrei (Wikimedia Commons)', width: 960, height: 767 },
      points: [
        { x: 36, y: 69, meaning: 'Die Fracht wird gleich weiterbefördert', detail: 'Lastwagen mit Kisten an einer Flugzeugtür' },
        { x: 22, y: 34, meaning: 'Viele Maschinen sind zugleich im Einsatz', detail: 'Reihe abgestellter Flugzeuge' },
        { x: 59, y: 80, meaning: 'Die Vereinigten Staaten fliegen mit', detail: 'Hoheitszeichen mit Stern auf der Tragfläche' },
      ],
      distractors: ['Sowjetische Truppen rücken in die Stadt ein'],
      solution: 'Weitertransport, viele Maschinen, US-Flugzeuge',
      explanation: 'Die Versorgung aus der Luft brauchte viele Flugzeuge und schnelles Entladen. Neben den USA flog vor allem Großbritannien.',
    }),
  ],
])

// ---------------------------------------------------------------------------
// Gründung der beiden Staaten 1948/49
// ---------------------------------------------------------------------------
const DOPPELSTAAT = topic('doppelstaat', 'Parlamentarischer Rat', [
  [
    'dokumente',
    'Im Juli 1948 übergaben die westlichen Militärgouverneure den Ministerpräsidenten der westdeutschen Länder einen Auftrag. Er betraf die Zukunft ihrer Zonen.',
    mc(
      'Was verlangten die Frankfurter Dokumente von den Ministerpräsidenten?',
      'Eine verfassunggebende Versammlung einzuberufen',
      [
        'Eine Regierung für die Sowjetzone zu bilden',
        'Den Marshallplan in allen Zonen abzulehnen',
        'Die Länder sofort zu einem Einheitsstaat zu machen',
      ],
      'Die Dokumente gingen aus der Londoner Konferenz hervor. Die Länderchefs sprachen lieber von einem „Grundgesetz“ als von einer Verfassung, um die Teilung nicht zu besiegeln.',
    ),
    'londoner',
  ],
  [
    'name',
    'Der westliche Entwurf sollte ausdrücklich nicht endgültig sein. Das zeigt sich schon an der Wortwahl.',
    write(
      'Wie nannten die Westdeutschen ihre Verfassung von 1949, um sie als vorläufig zu kennzeichnen?',
      ['Grundgesetz', 'das Grundgesetz', 'Grundgesetz für die Bundesrepublik Deutschland'],
      'Die Verfasser vermieden das Wort „Verfassung“, weil sie auf eine spätere gesamtdeutsche Verfassung hofften.',
    ),
    'londoner',
  ],
  [
    'rat',
    'Der Parlamentarische Rat tagte ab September 1948 in Bonn. Seine Mitglieder wurden von den Landtagen bestimmt.',
    multi(
      'Was trifft auf den Parlamentarischen Rat zu? Wähle alle zutreffenden Aussagen.',
      ['Konrad Adenauer leitete ihn als Präsident', 'Vier Frauen gehörten zu den Abgeordneten', 'Die Landtage wählten die Mitglieder'],
      ['Die Bevölkerung wählte ihn direkt', 'Die Sowjetunion entsandte Berater'],
      'Die 65 stimmberechtigten Mitglieder kamen aus den Landtagen. Friederike Nadig, Elisabeth Selbert, Helene Weber und Helene Wessel werden heute Mütter des Grundgesetzes genannt.',
    ),
    'rat',
  ],
  [
    'gg-verkuendung',
    'Das Grundgesetz wurde im Mai 1949 beschlossen und den Ländern vorgelegt. Nicht alle stimmten zu.',
    classify(
      'Was geschah im Mai 1949 in Westdeutschland und was in der Sowjetzone?',
      ['Westdeutschland', 'Sowjetische Zone'],
      [
        ['Der Parlamentarische Rat beschließt das Grundgesetz', 0],
        ['Wahl zum Volkskongress mit einer vorgegebenen Zustimmungsfrage', 1],
        ['Die Landtage stimmen ab, Bayern lehnt ab', 0],
        ['Eine Volkskongressbewegung beschließt eine Verfassung', 1],
        ['Das Grundgesetz wird in Bonn verkündet', 0],
      ],
      'Im Westen stimmten die Landtage ab, im Osten eine von der SED gelenkte Bewegung nach einer Wahl ohne echte Auswahl.',
    ),
  ],
  [
    'volkskongress',
    'Im Mai 1949 wurde in der Sowjetzone über Delegierte abgestimmt. Die Wählenden konnten nur einer Liste zustimmen oder sie ablehnen.',
    source({
      mode: 'text',
      question: 'Markiere, was zeigt, dass Widerspruch möglich war, und was gegen eine freie Wahl spricht.',
      source: example('Bericht über den Wahltag', 1949),
      categories: ['Widerspruch war möglich', 'spricht gegen eine freie Wahl'],
      segments: [
        { text: 'Auf dem Zettel konnte man Ja oder Nein ankreuzen.', category: 'Widerspruch war möglich' },
        { text: 'Die Wahllokale lagen in Schulen und Gasthäusern.' },
        { text: 'Zur Abstimmung stand nur eine gemeinsame Liste.', category: 'spricht gegen eine freie Wahl' },
        { text: 'Unausgefüllte Zettel zählte man als Zustimmung.', category: 'spricht gegen eine freie Wahl' },
        { text: 'Mehr als vier Millionen stimmten mit Nein.', category: 'Widerspruch war möglich' },
      ],
      solution: 'Widerspruch: Ja/Nein möglich, viele Nein-Stimmen. Gegen freie Wahl: nur eine Liste, leere Zettel als Ja.',
      explanation: 'Dass Nein-Stimmen möglich waren, zeigt Widerspruch. Ohne Konkurrenz und mit dieser Zählweise war die Wahl dennoch nicht frei.',
    }),
    'volkskongress',
  ],
  [
    'ergebnis',
    'Ein amtliches Ergebnis kann auf besondere Weise zustande kommen. Man sollte prüfen, was gezählt wurde.',
    mc(
      'Warum ist die amtliche Zustimmung von etwa 66 Prozent zum Volkskongress 1949 zweifelhaft?',
      'Unausgefüllte Stimmzettel wurden als Zustimmung gezählt',
      [
        'Die Stimmen wurden erst 1990 zum ersten Mal ausgezählt',
        'Nur Männer durften einen Stimmzettel abgeben',
        'Die Westmächte legten das Ergebnis vorher fest',
      ],
      'Etwa eine Million leere Zettel galten als Ja. Die Zahlen sagen deshalb wenig über die wirkliche Zustimmung.',
    ),
    'volkskongress',
  ],
  [
    'gg-pfeile',
    'Nach dem Grundgesetz sind Aufgaben auf mehrere Organe verteilt. Das soll Macht begrenzen und Regierungen stabil machen.',
    scheme({
      mode: 'arrows',
      scheme: {
        title: 'Grundgesetz (vereinfacht)',
        year: '1949',
        boxes: [
          { id: 'praesident', label: 'Bundes-|präsident', row: 0, col: 1 },
          { id: 'kanzler', label: 'Bundes-|kanzler', row: 1, col: 1 },
          { id: 'bundesrat', label: 'Bundesrat', row: 2, col: 0 },
          { id: 'bundestag', label: 'Bundestag', row: 2, col: 2 },
          { id: 'laender', label: 'Landes-|regierungen', row: 3, col: 0 },
          { id: 'volk', label: 'Wahl-|berechtigte', row: 3, col: 2 },
        ],
        relations: [
          { from: 'praesident', to: 'kanzler', kind: 'ernennt', missing: true },
          { from: 'bundestag', to: 'kanzler', kind: 'waehlt', missing: true },
          { from: 'laender', to: 'bundesrat', kind: 'entsendet', missing: true },
          { from: 'volk', to: 'bundestag', kind: 'waehlt' },
        ],
      },
      kinds: ['ernennt', 'waehlt', 'entsendet'],
      question: 'Ergänze die fehlenden Beziehungen: Wahl und Ernennung des Kanzlers und die Besetzung des Bundesrats.',
      solution: 'Bundestag wählt den Kanzler, Bundespräsident ernennt ihn, Landesregierungen entsenden den Bundesrat.',
      explanation: 'Artikel 63 regelt Wahl und Ernennung, Artikel 51 die Besetzung des Bundesrats durch die Landesregierungen.',
    }),
    'gg-organe',
  ],
  [
    'ddr-schema',
    'Die Verfassung der DDR von 1949 sah Volksvertretungen und einen Präsidenten vor. In der Praxis bestimmte die SED, was beschlossen wurde.',
    scheme({
      mode: 'place',
      scheme: {
        title: 'DDR-Verfassung (vereinfacht)',
        year: '1949',
        boxes: [
          { id: 'praesident', label: 'Präsident der|Republik', row: 0, col: 1 },
          { id: 'laenderkammer', label: 'Länder-|kammer', row: 2, col: 0 },
          { id: 'volkskammer', label: 'Volks-|kammer', row: 2, col: 2 },
          { id: 'landtage', label: 'Landtage', row: 3, col: 0 },
          { id: 'volk', label: 'Wahl-|berechtigte', row: 3, col: 2 },
        ],
        relations: [
          { from: 'laenderkammer', to: 'praesident', kind: 'waehlt' },
          { from: 'volkskammer', to: 'praesident', kind: 'waehlt' },
          { from: 'landtage', to: 'laenderkammer', kind: 'waehlt' },
          { from: 'volk', to: 'volkskammer', kind: 'waehlt' },
        ],
      },
      blanks: ['praesident', 'laenderkammer', 'volkskammer'],
      distractors: ['Bundesrat', 'Reichstag'],
      question: 'Setze die Organe der DDR-Verfassung von 1949 ein. Achte auf die Pfeile.',
      solution: 'Präsident der Republik, Länderkammer, Volkskammer',
      explanation: 'Der Präsident wurde von Volkskammer und Länderkammer gemeinsam gewählt, die Länderkammer von den Landtagen.',
    }),
    'ddr-organe',
  ],
  [
    'ddr-artikel',
    'Die erste Verfassung der DDR zählte Grundrechte auf, die auch aus anderen demokratischen Verfassungen bekannt sind. Ob sie galten, zeigte sich erst in der Praxis.',
    quote(
      'Artikel 9 der DDR-Verfassung von 1949 enthält diesen Satz. Was muss man zu ihm wissen, um die Wirklichkeit zu beurteilen?',
      '„[…] Eine Pressezensur findet nicht statt.“',
      'Verfassung der DDR, 7. Oktober 1949, Artikel 9 (Absatz 2)',
      'Die SED lenkte die Medien trotz dieses Wortlauts',
      [
        'Der Satz galt nur für Zeitungen aus dem Westen',
        'Der Satz wurde erst 1990 in den Text aufgenommen',
        'Der Satz stand nur in einem geheimen Zusatz',
      ],
      'Der Wortlaut verspricht Pressefreiheit. Tatsächlich lenkte die SED die Medien, sodass Verfassungstext und Wirklichkeit auseinanderfielen.',
    ),
  ],
  [
    'gg-artikel',
    'Das Grundgesetz stellt Grundsätze an den Anfang, die nicht einmal mit großer Mehrheit abgeschafft werden dürfen. Manche Regeln reagieren direkt auf Erfahrungen der NS-Zeit.',
    match(
      'Ordne jedem Artikel des Grundgesetzes von 1949 seinen Inhalt zu.',
      [
        ['Artikel 1', 'Die Würde des Menschen ist unantastbar'],
        ['Artikel 20', 'Alle Staatsgewalt geht vom Volke aus'],
        ['Artikel 102', 'Die Todesstrafe ist abgeschafft'],
        ['Artikel 79', 'Bestimmte Grundsätze sind gegen Änderung geschützt'],
      ],
      'Die SED führt den Staat',
      'Artikel 79 Absatz 3 schützt die Grundsätze der Artikel 1 und 20 sowie die Gliederung in Länder. Das war eine Lehre aus Weimar.',
    ),
  ],
  [
    'misstrauen',
    'In der Weimarer Republik stürzten Mehrheiten Regierungen, ohne sich auf neue einigen zu können. Daraus zog der Parlamentarische Rat eine Lehre.',
    mc(
      'Was verlangt das konstruktive Misstrauensvotum nach Artikel 67?',
      'Mit der Abwahl muss ein Nachfolger gewählt werden',
      [
        'Der Kanzler darf erst nach vier Jahren abgewählt werden',
        'Der Präsident entscheidet allein über die Regierung',
        'Ein Volksentscheid muss die Abwahl bestätigen',
      ],
      'Der Bundestag kann dem Kanzler nur das Misstrauen aussprechen, indem er mit der Mehrheit seiner Mitglieder einen Nachfolger wählt.',
    ),
    'weimar-lehre',
  ],
  [
    'lehren',
    'Die Mitglieder des Parlamentarischen Rates hatten das Scheitern der ersten Republik selbst erlebt. Manche Regel des Grundgesetzes reagiert darauf.',
    cause(
      'Verbinde jede Erfahrung aus Weimar mit der Antwort im Grundgesetz.',
      [
        ['Ein Präsident regierte mit Notverordnungen', 'Der Bundespräsident hat nur wenige Machtbefugnisse'],
        ['Die Weimarer Grundrechte ließen sich aussetzen', 'Grundrechte binden alle Staatsgewalt unmittelbar'],
        ['Regierungen wurden ohne Nachfolge gestürzt', 'Der Kanzler fällt nur durch die Wahl eines neuen'],
        ['Feinde der Demokratie nutzten ihre Freiheiten', 'Verfassungswidrige Parteien können verboten werden'],
      ],
      'Das Grundgesetz schwächt das Staatsoberhaupt, stärkt Kanzler und Grundrechte und erlaubt eine wehrhafte Demokratie.',
    ),
    'weimar-lehre',
  ],
  [
    'zeitstrahl',
    'Die Gründung beider Staaten dauerte nur gut ein Jahr. Die Schritte im Westen und im Osten liefen nebeneinander.',
    timeline({
      mode: 'place',
      question: 'Lege die Ereignisse der Staatsgründungen auf den Zeitstrahl.',
      axis: { unit: 'date', min: '1948-06-01', max: '1949-12-31', step: 'month' },
      events: [
        { label: 'Parlamentarischer Rat tritt zusammen', date: '1948-09-01', tolerance: 1 },
        { label: 'Grundgesetz wird verkündet', date: '1949-05-23', tolerance: 1 },
        { label: 'Erste Bundestagswahl', date: '1949-08-14', tolerance: 1 },
        { label: 'DDR wird gegründet', date: '1949-10-07', tolerance: 1 },
      ],
      solution: 'September 1948 Rat, Mai 1949 Grundgesetz, August 1949 Bundestagswahl, Oktober 1949 DDR',
      explanation: 'Die DDR wurde erst nach der Gründung der Bundesrepublik ausgerufen. Die SED stellte sich so als Antwort auf den Westen dar.',
    }),
    'daten-1949',
  ],
  [
    'legitimation',
    'Beide Staaten behaupteten, im Namen der Deutschen zu sprechen. Ob eine Gründung demokratisch begründet war, hängt von der Art der Wahl ab.',
    classify(
      'Was stützt die demokratische Legitimation, was schränkt sie ein?',
      ['stützt die Legitimation', 'schränkt sie ein'],
      [
        ['Bundestag wird in freier Wahl mit mehreren Parteien gewählt', 0],
        ['Das Grundgesetz wurde nicht vom Volk selbst beschlossen', 1],
        ['Die Länderparlamente stimmen über das Grundgesetz ab', 0],
        ['Die provisorische Volkskammer war nicht frei gewählt', 1],
        ['Die erste Wahl zur Volkskammer 1950 bot nur eine Einheitsliste', 1],
        ['Die Besatzungsmächte genehmigten den Entwurf, behielten aber Rechte', 1],
      ],
      'Im Westen gab es freie Wahlen, aber keine Volksabstimmung und eine begrenzte Souveränität. Im Osten fehlte eine freie Wahl.',
    ),
    'legitimation',
  ],
  [
    'weg-reihe',
    'Zwischen dem Auftrag der Westmächte und den beiden Staatsgründungen lagen gut eineinhalb Jahre. Jeder Schritt baute auf dem vorigen auf.',
    sort(
      'Ordne den Weg zu den zwei Staaten (ältestes zuerst).',
      [
        'Die Frankfurter Dokumente werden übergeben',
        'Der Parlamentarische Rat tritt zusammen',
        'Das Grundgesetz wird verkündet',
        'Die erste Bundestagswahl findet statt',
        'Die DDR wird gegründet',
      ],
      'Juli 1948 Frankfurter Dokumente, September 1948 Parlamentarischer Rat, Mai 1949 Grundgesetz, August 1949 Wahl, Oktober 1949 DDR.',
    ),
  ],
  [
    'ort-rat',
    'Die Abgeordneten, die das Grundgesetz ausarbeiteten, trafen sich bewusst nicht in Berlin. Ihr Tagungsort wurde danach für Jahrzehnte zum Regierungssitz im Westen.',
    write(
      'In welcher Stadt tagte der Parlamentarische Rat?',
      ['Bonn', 'in Bonn'],
      'Der Rat trat am 1. September 1948 in Bonn zusammen. Die Stadt sollte bewusst nur vorläufiger Sitz sein.',
    ),
    'rat',
  ],
])

// ---------------------------------------------------------------------------
// West- und Ostintegration 1949–1956
// ---------------------------------------------------------------------------
const INTEGRATION = topic('integration', 'Westintegration', [
  [
    'zeitstrahl',
    'In wenigen Jahren banden sich beide deutsche Staaten fest an ihre Führungsmacht. Die Schritte im Westen und im Osten folgten oft dicht aufeinander.',
    timeline({
      mode: 'place',
      question: 'Lege die Schritte der Einbindung auf den Zeitstrahl.',
      axis: { min: 1948, max: 1960, step: 1, tickStep: 2 },
      events: [
        { label: 'DDR wird Mitglied im RGW', year: 1950, tolerance: 0 },
        { label: 'Westvertrag über Kohle und Stahl', year: 1951, tolerance: 0 },
        { label: 'Beide Staaten in Militärbündnissen', year: 1955, tolerance: 0 },
        { label: 'Römische Verträge zur EWG', year: 1957, tolerance: 1 },
      ],
      solution: '1950 RGW, 1951 Montanunion, 1955 NATO und Warschauer Pakt, 1957 EWG',
      explanation: 'Die DDR trat 1950 dem Rat für gegenseitige Wirtschaftshilfe bei. Die Bundesrepublik unterzeichnete 1951 die Montanunion und 1957 die EWG. 1955 folgten die Bündnisse.',
    }),
    'daten',
  ],
  [
    'paare',
    'Zu vielen Einrichtungen im Westen gab es eine Entsprechung im Osten. Ihre Aufgaben waren ähnlich, ihre Ordnung verschieden.',
    match(
      'Was war im Osten das Gegenstück? Ordne zu.',
      [
        ['NATO', 'Warschauer Pakt'],
        ['Europäische Wirtschaftsgemeinschaft', 'Rat für gegenseitige Wirtschaftshilfe'],
        ['Bundeswehr', 'Nationale Volksarmee'],
        ['Konrad Adenauer', 'Walter Ulbricht'],
      ],
      'Marshallplan',
      'Bündnis, Wirtschaftsverbund, Armee und führender Politiker hatten im Osten jeweils ein Gegenstück, allerdings unter sowjetischer Führung.',
    ),
    'gegenstuecke',
  ],
  [
    'ziele-adenauer',
    'Adenauer setzte auf eine enge Bindung an den Westen. Gegner fürchteten, dadurch rücke die Einheit in weite Ferne.',
    multi(
      'Welche Ziele verfolgte Adenauer mit der Westbindung? Wähle alle zutreffenden.',
      ['Mehr Gleichberechtigung für die Bundesrepublik', 'Sicherheit gegen die Sowjetunion', 'Einbindung in ein geeintes Europa'],
      ['Neutralität zwischen den beiden Blöcken', 'Aufgabe des Ziels der Einheit'],
      'Die Westbindung sollte Souveränität und Sicherheit bringen. Offiziell hielt Adenauer am Ziel der Einheit fest, nur nicht um den Preis der Neutralität.',
    ),
    'westbindung',
  ],
  [
    'stalin-inhalt',
    'Im März 1952 machte die Sowjetunion den Westmächten ein Angebot zu Deutschland. Die Verträge über die westliche Verteidigung standen kurz vor der Unterzeichnung.',
    classify(
      'Stalin-Note 1952: Was bot die Sowjetunion an, was verlangte sie dafür?',
      ['Angebot', 'Bedingung'],
      [
        ['Wiedervereinigung Deutschlands', 0],
        ['Abzug der Besatzungstruppen', 0],
        ['Eigene Streitkräfte zur Verteidigung', 0],
        ['Kein Bündnis gegen ehemalige Kriegsgegner', 1],
        ['Anerkennung der Grenzen an Oder und Neiße', 1],
      ],
      'Die Note bot Einheit und eine Armee an, verlangte aber Bündnisfreiheit und die Potsdamer Grenzen. Freie Wahlen wurden nicht ausdrücklich genannt.',
    ),
    'stalin',
  ],
  [
    'stalin-debatte',
    'Die Westmächte und Adenauer lehnten ein Eingehen auf das Angebot ab. Bis heute streiten Historiker darüber, wie ernst es gemeint war.',
    source({
      mode: 'text',
      question: 'Stalin-Note von 1952: Markiere in der Debatte, welche Sätze für ein ernst gemeintes Angebot sprechen und welche für ein Störmanöver.',
      source: example('Diskussion zur Stalin-Note', 1952),
      categories: ['ernst gemeint', 'Störmanöver'],
      segments: [
        { text: 'Die Note kommt genau vor der Unterschrift unter den Verteidigungsvertrag.', category: 'Störmanöver' },
        { text: 'Die Note wurde am 10. März 1952 übergeben.' },
        { text: 'Ein neutrales Deutschland könnte der Sowjetunion Sicherheit geben.', category: 'ernst gemeint' },
        { text: 'Von freien Wahlen ist in der ersten Note keine Rede.', category: 'Störmanöver' },
        { text: 'Sogar eine eigene Armee wird angeboten.', category: 'ernst gemeint' },
      ],
      solution: 'Störmanöver: Zeitpunkt, keine freien Wahlen. Ernst: Sicherheitsinteresse, Armeeangebot.',
      explanation: 'Beide Lesarten haben Argumente. Die Absicht ist nicht abschließend geklärt, weil die Note nie in Verhandlungen geprüft wurde.',
    }),
    'stalin',
  ],
  [
    'evg',
    'Frankreich fürchtete deutsche Soldaten. Ein Plan für eine gemeinsame europäische Armee sollte diese Sorge lösen.',
    mc(
      'Woran scheiterte die Europäische Verteidigungsgemeinschaft 1954?',
      'Die französische Nationalversammlung lehnte sie ab',
      [
        'Die Bundesrepublik trat aus den Verhandlungen aus',
        'Der Deutsche Bundestag lehnte den Vertrag dreimal ab',
        'Die Vereinigten Staaten verboten jede Bewaffnung',
      ],
      'Am 30. August 1954 lehnte Frankreichs Parlament die Ratifizierung ab. Danach führte der Weg über die NATO.',
    ),
  ],
  [
    'nato',
    'Nach dem Scheitern des europäischen Plans fand man eine andere Lösung. Die Bundesrepublik durfte Streitkräfte aufstellen und in ein Bündnis eintreten.',
    write(
      'Welchem Militärbündnis trat die Bundesrepublik 1955 bei?',
      ['NATO', 'der NATO', 'Nordatlantikpakt', 'North Atlantic Treaty Organization', 'Nordatlantisches Bündnis'],
      'Mit dem Beitritt zur NATO erhielt die Bundesrepublik Bundeswehr und weitgehende Souveränität.',
    ),
    'gegenstuecke',
  ],
  [
    'karte-pakt',
    'Im Mai 1955 schlossen die Sowjetunion und ihre Verbündeten ein eigenes Militärbündnis. Die DDR gehörte zu den Gründern.',
    map({
      mode: 'select',
      map: 'europa-1956',
      question: 'Tippe die Staaten an, die 1956 dem Warschauer Pakt angehörten.',
      regions: ['ddr', 'polen', 'ungarn', 'brd', 'frankreich', 'italien', 'oesterreich', 'jugoslawien'],
      targets: ['ddr', 'polen', 'ungarn'],
      names: true,
      solution: 'DDR, Polen, Ungarn',
      explanation: 'Jugoslawien war sozialistisch, aber blockfrei. Österreich war neutral.',
    }),
  ],
  [
    'ursachenkette',
    'Jeder Schritt auf einer Seite hatte Antworten auf der anderen. So entstand eine Kette aus Angebot, Ablehnung und Gegenmaßnahme.',
    cause(
      'Verbinde Ursache und Folge.',
      [
        ['Der Koreakrieg weckt Angst vor einem Angriff', 'Westdeutsche Soldaten werden ernsthaft diskutiert'],
        ['Frankreich lehnt die europäische Armee ab', 'Die Bundesrepublik wird NATO-Mitglied'],
        ['Die Bundesrepublik schließt sich der NATO an', 'Die östlichen Staaten gründen den Warschauer Pakt'],
        ['Die Sowjetunion spricht 1955 von zwei deutschen Staaten', 'Die DDR soll als eigener Staat gelten'],
      ],
      'Manche Schritte waren echte Antworten, manche dienten auch als Rechtfertigung. Der Warschauer Pakt wurde kurz nach dem NATO-Beitritt geschlossen.',
    ),
  ],
  [
    'sortieren',
    'Die Ordnung der Schritte zeigt, wer auf wen reagierte. Zwischen manchen Ereignissen lagen nur wenige Wochen.',
    sort(
      'Ordne chronologisch (ältestes zuerst).',
      [
        'Gründung der beiden deutschen Staaten',
        'Unterzeichnung des Montanunion-Vertrags',
        'Sowjetische Note zur Wiedervereinigung',
        'Volksaufstand in der DDR',
        'Beitritt der Bundesrepublik zur NATO',
        'Aufstellung der Nationalen Volksarmee',
      ],
      'Staatsgründungen 1949, Montanunion 1951, Note 1952, Aufstand 1953, NATO 1955, NVA 1956.',
    ),
    'daten',
  ],
  [
    'moskau',
    'Im September 1955 reiste Adenauer in die Sowjetunion. Er brachte wichtige Ergebnisse mit nach Hause.',
    mc(
      'Was wurde bei Adenauers Moskaureise 1955 vereinbart?',
      'Die Aufnahme diplomatischer Beziehungen',
      [
        'Der Austritt der Bundesrepublik aus der NATO',
        'Die Vereinigung der beiden deutschen Staaten',
        'Die Rückgabe der Gebiete östlich der Oder',
      ],
      'Bonn und Moskau nahmen Beziehungen auf, und viele Kriegsgefangene konnten heimkehren. Damit entstand aber auch die Frage, was mit Staaten geschehen sollte, die die DDR anerkennen.',
    ),
  ],
  [
    'quelle-gg',
    'Die Westmächte verbanden die Souveränität der Bundesrepublik mit Verträgen. Ein Vorspruch von 1949 hatte dafür schon die Richtung genannt.',
    source({
      mode: 'evidence',
      question: 'Markiere die Stelle aus dem Grundgesetz, die für die Einbindung in Europa spricht.',
      source: original('Parlamentarischer Rat', 'Grundgesetz, Präambel', 1949, 'Bundesgesetzblatt Nr. 1 vom 23. Mai 1949, Auszüge'),
      statement: 'Die Verfasser wollten die Bundesrepublik in Europa einbinden.',
      segments: [
        { text: 'Im Bewußtsein seiner Verantwortung vor Gott und den Menschen, […]' },
        { text: 'von dem Willen beseelt, seine nationale und staatliche Einheit zu wahren […]' },
        { text: '[…] als gleichberechtigtes Glied in einem vereinten Europa dem Frieden der Welt zu dienen […]', evidence: true },
        { text: '[…] um dem staatlichen Leben für eine Übergangszeit eine neue Ordnung zu geben, […]' },
      ],
      solution: '„als gleichberechtigtes Glied in einem vereinten Europa“',
      explanation: 'Schon 1949 nennt die Präambel ein vereintes Europa als Ziel, neben der nationalen Einheit.',
    }),
  ],
  [
    'preis',
    'Eine Entscheidung hat oft einen Preis. Das gilt auch für die Einbindung in Bündnisse.',
    classify(
      'Was spricht aus damaliger Sicht für die Westbindung, was dagegen?',
      ['für die Westbindung', 'dagegen'],
      [
        ['Schutz durch die Vereinigten Staaten', 0],
        ['Die Einheit wird schwerer erreichbar', 1],
        ['Zugang zu westlichen Märkten', 0],
        ['Nur wenige Jahre nach Kriegsende wieder Soldaten', 1],
        ['Rückkehr in den Kreis der Staaten', 0],
        ['Ein möglicher Krieg beträfe zuerst deutsches Gebiet', 1],
      ],
      'Beide Seiten hatten gewichtige Gründe. Die Debatte um die Wiederbewaffnung war in der Bundesrepublik deshalb heftig.',
    ),
  ],
  [
    'ddr-seite',
    'Die DDR wurde in das östliche Bündnis eingebunden, ohne dass die Bevölkerung darüber abstimmte. Die SED stellte dies als Schutz dar.',
    mc(
      'Worin unterschied sich die Einbindung der DDR von der der Bundesrepublik?',
      'Die DDR-Bevölkerung konnte nicht frei darüber entscheiden',
      [
        'Die DDR trat nie einem Militärbündnis bei',
        'Die DDR wurde von den Vereinigten Staaten geführt',
        'Die Bundesrepublik besaß weder Armee noch Bündnis',
      ],
      'Im Westen stritten Regierung und Opposition öffentlich und im Bundestag, in der DDR gab es keine freie Opposition.',
    ),
  ],
  [
    'rgw',
    'Die Sowjetunion band die Staaten ihres Einflussbereichs auch wirtschaftlich aneinander. Die DDR kam 1950 dazu.',
    write(
      'Wie hieß der 1949 gegründete Wirtschaftsverbund der Ostblockstaaten? Schreibe den Namen oder die Abkürzung.',
      ['RGW', 'Rat für gegenseitige Wirtschaftshilfe', 'Comecon', 'COMECON'],
      'Im Rat für gegenseitige Wirtschaftshilfe stimmten die Ostblockstaaten Handel und Planung ab, unter starkem sowjetischem Gewicht.',
    ),
    'gegenstuecke',
  ],
])

// ---------------------------------------------------------------------------
// Zwei Staaten im Systemkonflikt: Wirtschaft, Gesellschaft, 17. Juni, 1968
// ---------------------------------------------------------------------------
const ZWEI_STAATEN = topic('zwei-staaten', 'Geschichte der Deutschen Demokratischen Republik', [
  [
    'wirtschaft',
    'Beide Staaten versprachen ein gutes Leben, gingen dafür aber verschiedene Wege. Im Westen prägte Ludwig Erhard das Leitbild.',
    classify(
      'Soziale Marktwirtschaft oder Planwirtschaft? Ordne zu.',
      ['Soziale Marktwirtschaft', 'Planwirtschaft'],
      [
        ['Unternehmen entscheiden weitgehend selbst, was sie herstellen', 0],
        ['Der Staat legt in Plänen Mengen und Ziele fest', 1],
        ['Preise bilden sich vor allem durch Angebot und Nachfrage', 0],
        ['Die Preise vieler Grundwaren werden staatlich festgesetzt', 1],
        ['Gewerkschaften und Arbeitgeber handeln Löhne aus', 0],
        ['Die meisten Betriebe sind Volkseigentum', 1],
      ],
      'Die soziale Marktwirtschaft verband Wettbewerb mit sozialer Absicherung. Die Planwirtschaft ordnete die Produktion zentral.',
    ),
  ],
  [
    'ursache-aufstand',
    'Im Frühjahr 1953 war die Versorgung in der DDR schlecht. Die Führung verlangte trotzdem mehr Leistung.',
    cause(
      'Verbinde die Schritte zum 17. Juni 1953.',
      [
        ['Die Arbeitsnormen werden um zehn Prozent erhöht', 'Bauarbeiter in Ost-Berlin legen die Arbeit nieder'],
        ['Aus Streiks werden Proteste in Hunderten Orten', 'Die Forderungen reichen bis zu freien Wahlen'],
        ['Die SED verliert die Kontrolle', 'Sowjetische Truppen schlagen den Aufstand nieder'],
        ['Der Ausnahmezustand wird verhängt', 'Viele Menschen werden verhaftet und verurteilt'],
      ],
      'Der Protest begann wegen der Arbeitsnormen und wurde politisch. Die sowjetische Armee beendete ihn mit Gewalt.',
    ),
    'juni',
  ],
  [
    'juni-orte',
    'Der Aufstand erfasste nicht nur Berlin. Auch in Sachsen streikten und demonstrierten Menschen.',
    map({
      mode: 'select',
      map: 'sachsen',
      question: 'In welcher sächsischen Stadt entmachteten Aufständische am 17. Juni 1953 für wenige Stunden die SED?',
      places: ['goerlitz', 'dresden', 'leipzig', 'chemnitz', 'plauen'],
      targets: ['goerlitz'],
      names: true,
      solution: 'Görlitz',
      explanation: 'In Görlitz und Niesky verlor die SED für einige Stunden die Macht. Auch in Leipzig und Dresden gab es große Proteste.',
    }),
    'juni',
  ],
  [
    'juni-quelle',
    'Die SED erklärte den Aufstand zum Werk ausländischer Agenten. Diese Deutung steht im Widerspruch zu den Forderungen der Streikenden.',
    source({
      mode: 'text',
      question: 'Markiere in diesen Sätzen, was aus Sicht der Streikenden und was aus Sicht der SED-Führung gesprochen ist.',
      source: example('Stimmen nach dem 17. Juni', 1953),
      categories: ['Sicht der Streikenden', 'Sicht der SED'],
      segments: [
        { text: 'Die höheren Normen machen uns die Arbeit unerträglich.', category: 'Sicht der Streikenden' },
        { text: 'Am nächsten Morgen regnete es.' },
        { text: 'Provokateure aus dem Westen haben die Unruhen angezettelt.', category: 'Sicht der SED' },
        { text: 'Wir verlangen freie Wahlen.', category: 'Sicht der Streikenden' },
        { text: 'Gegen faschistische Agenten musste hart durchgegriffen werden.', category: 'Sicht der SED' },
      ],
      solution: 'Streikende: Normen, freie Wahlen. SED: Provokateure, Agenten.',
      explanation: 'Die Agententheorie lenkte von eigenen Fehlern ab. Die Forderungen zeigen, dass es um Lebensbedingungen und Freiheit ging.',
    }),
    'juni',
  ],
  [
    'juni-tote',
    'Bei der Niederschlagung starben Menschen. Wie viele, hat die Forschung erst Jahrzehnte später genauer untersucht.',
    mc(
      'Was lässt sich über die Todesopfer des 17. Juni sicher sagen?',
      'Mindestens 55 Tote sind durch Quellen belegt',
      [
        'Mehrere tausend Tote sind namentlich belegt',
        'Es starben allein Angehörige der Volkspolizei',
        'Die Zahl wurde bis heute nie untersucht',
      ],
      'Ein Forschungsprojekt belegte 55 Todesopfer, weitere Fälle sind ungeklärt. Hinter jeder Zahl steht ein Mensch.',
    ),
    'juni',
  ],
  [
    'frauen',
    'Beide Staaten schrieben die Gleichberechtigung in ihre Verfassung. Wie der Alltag von Frauen und Familien aussah, hing auch von Gesetzen, Wirtschaft und Gewohnheiten ab.',
    classify(
      'Welche Aussage passt eher zur Bundesrepublik der 1950er Jahre, welche zur DDR?',
      ['Bundesrepublik', 'DDR'],
      [
        ['Das Leitbild war oft der Mann als Ernährer', 0],
        ['Berufstätigkeit von Frauen war politisch gewollt', 1],
        ['Erst ein Gesetz von 1957 stärkte die Gleichstellung in der Ehe', 0],
        ['Betreuungsplätze für Kinder wurden stark ausgebaut', 1],
      ],
      'In der DDR förderte der Staat die Berufstätigkeit, auch wegen Arbeitskräftemangels. Die Hausarbeit blieb dennoch überwiegend bei den Frauen.',
    ),
  ],
  [
    'sozialpolitik',
    '1971 beschloss die SED auf ihrem VIII. Parteitag unter Honecker einen neuen wirtschaftlichen Kurs. Er sollte den Lebensstandard heben.',
    mc(
      'Was meinte die SED mit der „Einheit von Wirtschafts- und Sozialpolitik“?',
      'Wohnungsbau und günstige Preise sollten Zustimmung sichern',
      [
        'Die Betriebe sollten an private Eigentümer gehen',
        'Die DDR wollte ihre Wirtschaft mit der Bundesrepublik vereinigen',
        'Die Partei wollte ihre Macht an die Gewerkschaften abgeben',
      ],
      'Mieten und Grundwaren waren stark verbilligt. Die Kosten belasteten die Wirtschaft zunehmend.',
    ),
  ],
  [
    'apparat',
    'In der DDR standen die staatlichen Organe unter Führung der SED. Die Staatssicherheit sollte Gegner aufspüren.',
    scheme({
      mode: 'place',
      scheme: {
        title: 'Macht in der DDR (vereinfacht)',
        year: '1980',
        boxes: [
          { id: 'politbuero', label: 'Politbüro|der SED', row: 0, col: 1 },
          { id: 'ministerrat', label: 'Minister-|rat', row: 1, col: 0 },
          { id: 'mfs', label: 'Staats-|sicherheit', row: 1, col: 2 },
          { id: 'bevoelkerung', label: 'Bevölkerung', row: 2, col: 1 },
        ],
        relations: [
          { from: 'politbuero', to: 'ministerrat', kind: 'weist' },
          { from: 'politbuero', to: 'mfs', kind: 'weist' },
          { from: 'mfs', to: 'bevoelkerung', kind: 'ueberwacht' },
        ],
      },
      blanks: ['politbuero', 'mfs'],
      distractors: ['Volkskammer', 'Blockparteien'],
      question: 'Wer stand wo im Machtgefüge der DDR? Setze die passenden Organe ein.',
      solution: 'Politbüro der SED an der Spitze, Staatssicherheit überwacht die Bevölkerung.',
      explanation: 'Die eigentliche Macht lag beim Politbüro. Die Staatssicherheit verstand sich als „Schild und Schwert“ der Partei.',
    }),
  ],
  [
    'achtundsechzig',
    'Ende der 1960er Jahre protestierten in der Bundesrepublik vor allem Studierende. Sie stellten viele Gewohnheiten in Frage.',
    multi(
      'Wogegen richtete sich die Studentenbewegung von 1968 in der Bundesrepublik? Wähle alle zutreffenden.',
      ['Gegen die Notstandsgesetze', 'Gegen den Vietnamkrieg', 'Gegen das Schweigen über die NS-Zeit'],
      ['Gegen die Teilnahme an der Montanunion', 'Gegen den Beitritt zu den Vereinten Nationen'],
      'Die Bewegung protestierte gegen Notstandsgesetze, Vietnamkrieg und Springer-Presse und forderte Aufarbeitung der NS-Zeit.',
    ),
  ],
  [
    'zeitstrahl',
    'Beide Staaten wandelten sich im Lauf der Jahrzehnte. Manche Ereignisse betrafen nur eine Seite.',
    timeline({
      mode: 'place',
      question: 'Lege die Ereignisse beider Staaten auf den Zeitstrahl.',
      axis: { min: 1945, max: 1980, step: 1, tickStep: 5 },
      events: [
        { label: 'Volksaufstand in der DDR', year: 1953, tolerance: 1 },
        { label: 'Studentenproteste im Westen', year: 1968, tolerance: 1 },
        { label: 'Honecker übernimmt die SED-Spitze', year: 1971, tolerance: 1 },
        { label: 'Erhards Buch „Wohlstand für Alle“', year: 1957, tolerance: 2 },
      ],
      solution: '1953 Aufstand, 1957 Erhards Buch, 1968 Studentenproteste, 1971 Honecker',
      explanation: 'Erhard fasste 1957 sein Leitbild zusammen, 1968 protestierte die Jugend im Westen, 1971 löste Honecker Ulbricht ab.',
    }),
  ],
  [
    'alltag-urteil',
    'Wer über die DDR urteilt, muss Herrschaft und Alltag unterscheiden. Menschen führten dort ein vielfältiges Leben unter Bedingungen der Diktatur.',
    mc(
      'Welches Urteil über das Leben in der DDR ist am besten begründet?',
      'Menschen leisteten viel und lebten unter Kontrolle ohne freie Wahl',
      [
        'Alle Menschen lebten dort nur in Angst und ohne jede Freude',
        'Die DDR war eine Demokratie mit ganz normalen Parteien',
        'Die Überwachung spielte im Alltag überhaupt keine Rolle',
      ],
      'Arbeit, Familie und Freundschaften waren wirklich. Gleichzeitig fehlten freie Wahlen, Reisefreiheit und unabhängige Gerichte.',
    ),
  ],
  [
    'westurteil',
    'Auch die Bundesrepublik hatte Schattenseiten. Ein fairer Vergleich nennt sie, ohne die Unterschiede zu verwischen.',
    source({
      mode: 'evidence',
      question: 'Markiere die Sätze, die eine Schwäche der frühen Bundesrepublik benennen.',
      source: example('Rückblick eines Lehrers', 1965),
      statement: 'Nicht alles war in der frühen Bundesrepublik vorbildlich.',
      segments: [
        { text: 'Viele Menschen konnten sich wieder etwas leisten.' },
        { text: 'Manche früheren NS-Richter arbeiteten wieder in ihren Ämtern.', evidence: true },
        { text: 'Die Wahlen waren frei und geheim.' },
        { text: 'Über die eigene Vergangenheit wurde lange geschwiegen.', evidence: true },
        { text: 'Zeitungen durften die Regierung kritisieren.' },
      ],
      solution: 'NS-Richter im Amt, Schweigen über die Vergangenheit',
      explanation: 'Personelle Kontinuitäten und Verdrängung gehören zur Geschichte der Bundesrepublik, ebenso wie ihre freiheitliche Ordnung.',
    }),
  ],
  [
    'ddr-begriffe',
    'In der DDR begegneten den Menschen viele Abkürzungen und Einrichtungen. Sie prägten Arbeit, Schule und Freizeit.',
    match(
      'Ordne jedem Begriff aus der DDR seine Bedeutung zu.',
      [
        ['VEB', 'Betrieb in staatlichem Eigentum'],
        ['LPG', 'Genossenschaft in der Landwirtschaft'],
        ['FDJ', 'Staatlich gelenkter Jugendverband'],
        ['Jugendweihe', 'Feier zum Eintritt ins Erwachsenenalter ohne Kirche'],
      ],
      'Gewerkschaft, die unabhängig von der SED war',
      'Die Einrichtungen banden Menschen an den Staat, boten aber auch Ausbildung, Arbeit und Gemeinschaft.',
    ),
  ],
  [
    'ddr-bund-reihe',
    'Die Geschichte beider Staaten hat Einschnitte, die man in eine Reihenfolge bringen kann. Manche lagen nur wenige Jahre auseinander.',
    sort(
      'Ordne chronologisch (ältestes zuerst).',
      [
        'Das Grundgesetz wird verkündet',
        'Sowjetische Panzer beenden den Aufstand',
        'Die Mauer wird errichtet',
        'Der Bundestag beschließt Notstandsgesetze',
        'Ulbricht gibt die SED-Spitze ab',
        'Die DDR bürgert Wolf Biermann aus',
      ],
      'Grundgesetz 1949, Aufstand 1953, Mauer 1961, Notstandsgesetze 1968, Ulbricht-Rücktritt 1971, Biermann 1976.',
    ),
    'juni',
  ],
  [
    'flucht-zahl',
    'Vor dem Mauerbau verließen viele Menschen die DDR, vor allem über Berlin. Wie viele es waren, hing stark von der politischen und wirtschaftlichen Lage ab.',
    mc(
      'In welchem Jahr erreichte die Fluchtbewegung aus der DDR ihren Höhepunkt?',
      'Im Jahr 1953',
      ['Im Jahr 1949', 'Im Jahr 1968', 'Im Jahr 1975'],
      'Rund 330 000 Menschen gingen 1953 in den Westen. Insgesamt waren es zwischen 1949 und August 1961 etwa 2,7 Millionen.',
    ),
    'juni',
  ],
  [
    'foto-juni',
    'Vom 17. Juni 1953 gibt es Aufnahmen aus Ost-Berlin. Sie zeigen, wie die Besatzungsmacht in den Straßen auftrat.',
    source({
      mode: 'image',
      question: 'Deute das Foto vom Juni 1953: Ordne jedem Punkt die passende Deutung zu.',
      source: original('unbekannt / Bundesarchiv', 'Berlin, Aufstand, sowjetischer Panzer', 1953, 'Bundesarchiv, B 145 Bild-F005191-0040'),
      image: { src: '/history/ge-k10p8-panzer-1953.jpg', alt: 'Schwarzweißfoto: Ein Panzer mit der Nummer 83 steht auf einer mit Steinen übersäten Straße, dahinter Menschen mit Fahrrädern.', attribution: 'Bundesarchiv, B 145 Bild-F005191-0040 / CC-BY-SA 3.0', width: 800, height: 563 },
      points: [
        { x: 20, y: 50, meaning: 'Die Besatzungsmacht setzt ihr Militär ein', detail: 'Panzer mit Soldaten auf dem Turm' },
        { x: 62, y: 50, meaning: 'Die Bevölkerung erlebt das Eingreifen mit', detail: 'Menschen mit Fahrrädern am Straßenrand' },
        { x: 45, y: 80, meaning: 'Die Straße zeigt Spuren der Unruhen', detail: 'Steine und Brocken auf der Fahrbahn' },
      ],
      distractors: ['Westalliierte Truppen feiern eine Parade'],
      solution: 'Militäreinsatz, Zuschauende, Spuren der Unruhen',
      explanation: 'Sowjetische Panzer beendeten den Aufstand. Ohne die Besatzungsmacht hätte sich die SED-Führung kaum behauptet.',
    }),
    'juni',
  ],
])

// ---------------------------------------------------------------------------
// Mauerbau, Grenze, Öffnung
// ---------------------------------------------------------------------------
const MAUER = topic('mauer', 'Berliner Mauer', [
  [
    'ulbricht',
    'Im Juni 1961 fragte eine Journalistin Walter Ulbricht auf einer Pressekonferenz nach einer Staatsgrenze am Brandenburger Tor. Zwei Monate später wurde die Sektorengrenze abgeriegelt.',
    source({
      mode: 'evidence',
      question: 'Markiere die Sätze, in denen Ulbricht eine Absicht zum Mauerbau bestreitet.',
      source: original('Walter Ulbricht', 'Antwort auf eine Frage, Internationale Pressekonferenz', 1961, '15. Juni 1961, Auszug nach Dokumente zur Deutschlandpolitik IV/6'),
      statement: 'Ulbricht stritt öffentlich ab, was dann geschah.',
      segments: [
        { text: 'Ich verstehe Ihre Frage so, daß es in Westdeutschland Menschen gibt, die wünschen, daß wir die Bauarbeiter der Hauptstadt der DDR dazu mobilisieren, eine Mauer aufzurichten.' },
        { text: 'Mir ist nicht bekannt, daß eine solche Absicht besteht.', evidence: true },
        { text: 'Die Bauarbeiter unserer Hauptstadt beschäftigen sich hauptsächlich mit Wohnungsbau, und ihre Arbeitskraft wird dafür voll eingesetzt.' },
        { text: 'Niemand hat die Absicht, eine Mauer zu errichten.', evidence: true },
        { text: '[…] Wir sind für vertragliche Regelung der Beziehungen zwischen Westberlin und der Regierung der Deutschen Demokratischen Republik.' },
      ],
      solution: '„Mir ist nicht bekannt, daß eine solche Absicht besteht.“ und „Niemand hat die Absicht, eine Mauer zu errichten.“',
      explanation: 'Am 13. August 1961 riegelte die DDR die Grenze ab. Die Sätze wurden zum Sinnbild für die Unglaubwürdigkeit der SED.',
    }),
    'ulbricht',
  ],
  [
    'zweck',
    'Die SED behauptete, die Sperranlagen schützten die DDR vor Angriffen aus dem Westen. Ob das stimmt, zeigt sich daran, wie die Anlagen aufgebaut waren und wen sie aufhielten.',
    mc(
      'Warum überzeugt die Begründung der SED nicht, die Mauer sei ein Schutzwall gewesen?',
      'Sie richtete sich vor allem gegen Menschen aus der DDR',
      [
        'Sie wurde in Wahrheit von den Westmächten errichtet',
        'Sie verlief in Wahrheit nur an der Grenze zu Polen',
        'Sie wurde schon wenige Wochen später abgebaut',
      ],
      'Sperren und Schusswaffen sollten die Flucht aus der DDR verhindern. Die Abwanderung hatte Wirtschaft und Bestand des Staates bedroht.',
    ),
    'zweck',
  ],
  [
    'propaganda',
    'Die SED gab der Grenzanlage einen Namen, der ihren Zweck umdeutete. Er findet sich in Reden und Broschüren von 1961.',
    write(
      'Wie nannte die SED die Mauer amtlich? Ergänze: antifaschistischer …',
      ['Schutzwall', 'antifaschistischer Schutzwall', 'Schutz-Wall'],
      'Der Name behauptete, die Mauer schütze vor Angriffen aus dem Westen. Tatsächlich richtete sie sich vor allem gegen die eigene Bevölkerung.',
    ),
    'zweck',
  ],
  [
    'aufbau',
    'Aus Stacheldraht und Steinen wurde über Jahre eine gestaffelte Grenzanlage. Sie lag vollständig auf dem Gebiet der DDR.',
    sort(
      'Du kommst aus Ost-Berlin. In welcher Reihenfolge triffst du auf die Teile der Grenzanlage der späten Jahre?',
      ['Hinterlandmauer', 'Signalzaun', 'Weg der Grenzposten', 'Geharkter Kontrollstreifen', 'Mauer zu West-Berlin'],
      'Von Osten aus folgten Hinterlandmauer, Signalzaun, Kolonnenweg, Kontrollstreifen für Spuren und schließlich die Mauer zum Westen.',
    ),
  ],
  [
    'begriffe',
    'Zur Grenze gehörten Wörter, die heute manche nicht mehr kennen. Sie beschreiben die Anlage und ihre Regeln.',
    match(
      'Ordne jedem Begriff seine Bedeutung zu.',
      [
        ['Todesstreifen', 'Gelände zwischen den beiden Mauern'],
        ['Schießbefehl', 'Anweisung, Fluchtversuche notfalls mit Gewalt zu verhindern'],
        ['Republikflucht', 'Verlassen der DDR ohne Erlaubnis'],
        ['Passierschein', 'Erlaubnis für einen Besuch im Ostteil'],
      ],
      'Vertrag über die Vereinigung der Staaten',
      'Wer ohne Erlaubnis ging, galt in der DDR als Straftäter. Passierscheine ermöglichten West-Berlinern von 1963 an zeitweise Verwandtenbesuche.',
    ),
  ],
  [
    'tote',
    'An der Berliner Mauer starben Menschen, die fliehen wollten, aber auch andere. Die Forschung zählt sie nach klaren Regeln.',
    mc(
      'Wie viele Todesopfer an der Berliner Mauer nennen die Stiftung Berliner Mauer und das Zentrum für Zeithistorische Forschung (Stand 2026)?',
      'Mindestens 140 Menschen',
      ['Mindestens 15 Menschen', 'Mindestens 1400 Menschen', 'Mindestens 14 000 Menschen'],
      'Die Zahl beruht auf Einzelfallprüfungen. Sie umfasst getötete Flüchtlinge, Menschen ohne Fluchtabsicht und im Dienst getötete Grenzsoldaten. Weitere Fälle gab es an der übrigen innerdeutschen Grenze.',
    ),
    'tote',
  ],
  [
    'opfer',
    'Hinter Zahlen stehen Lebensgeschichten. Einige Namen sind bis heute bekannt. An der Bernauer Straße erinnert eine Gedenkstätte an die Toten der Mauer.',
    match(
      'Ordne jedem Namen die Angabe zu.',
      [
        ['Günter Litfin', 'Im August 1961 erschossen, erstes Opfer durch Schüsse'],
        ['Peter Fechter', 'Verblutete 1962 vor aller Augen an der Mauer'],
        ['Chris Gueffroy', 'Anfang 1989 erschossen, letztes Opfer durch Schüsse'],
      ],
      'Starb 1953 beim Aufstand in Leipzig',
      'Litfin wurde im August 1961 erschossen, Fechter 1962, Gueffroy im Februar 1989. Ihr Schicksal löste Proteste und später Prozesse aus.',
    ),
    'tote',
  ],
  [
    'zeitstrahl',
    'Zwischen Bau und Öffnung der Mauer liegen 28 Jahre. Einige Ereignisse an der Grenze wurden weltbekannt.',
    timeline({
      mode: 'place',
      question: 'Lege die Ereignisse rund um die Mauer auf den Zeitstrahl.',
      axis: { min: 1955, max: 1992, step: 1, tickStep: 5 },
      events: [
        { label: 'Abriegelung der Grenze', year: 1961, tolerance: 1 },
        { label: 'Kennedys Rede in West-Berlin', year: 1963, tolerance: 1 },
        { label: 'Letzte tödliche Schüsse an der Mauer', year: 1989, tolerance: 0 },
        { label: 'Abkommen der vier Mächte über Berlin', year: 1971, tolerance: 1 },
      ],
      solution: '1961 Bau, 1963 Kennedy, 1971 Viermächteabkommen, 1989 letzter Todesschuss',
      explanation: 'Kennedy besuchte 1963 die Stadt, 1971 einigten sich die vier Mächte, im Februar 1989 wurde Chris Gueffroy als letzter durch Schüsse getötet.',
    }),
    'tote',
  ],
  [
    'kennedy',
    'Zwei Jahre nach dem Mauerbau sprach Kennedy vor dem Rathaus Schöneberg. Er wählte einen Satz auf Deutsch.',
    mc(
      'Was wollte Kennedy 1963 mit „Ich bin ein Berliner“ ausdrücken?',
      'Die USA stehen zu West-Berlin',
      [
        'Er wolle selbst in Berlin wohnen',
        'Berlin gehöre nun zu den USA',
        'Die Mauer werde in Kürze fallen',
      ],
      'Der Satz sollte Solidarität zeigen. Die USA hatten den Mauerbau selbst allerdings ohne Gegengewalt hingenommen.',
    ),
  ],
  [
    'quelle-zettel',
    'Am 9. November 1989 verlas Günter Schabowski eine neue Reiseregelung. Auf eine Zwischenfrage, ab wann sie gelte, antwortete er zögernd.',
    classify(
      'Was führte unmittelbar zur Öffnung der Berliner Mauer, was waren Voraussetzungen aus den Monaten davor?',
      ['unmittelbarer Auslöser', 'Voraussetzung'],
      [
        ['Die Pressekonferenz mit der neuen Reiseregelung', 0],
        ['Massenflucht über Ungarn und die Tschechoslowakei', 1],
        ['Tausende drängen an die Grenzübergänge', 0],
        ['Montagsdemonstrationen in Leipzig', 1],
        ['Die Grenzposten geben dem Andrang nach', 0],
        ['Gorbatschows Reformkurs', 1],
      ],
      'Der Zettel löste den Andrang aus, die Kraft dafür kam aus Monaten von Flucht und Protest.',
    ),
  ],
  [
    'karte',
    'West-Berlin lag wie eine Insel in der DDR. Die Grenze umschloss die Stadt ganz. Berlin war nach dem Krieg unter vier Siegermächten aufgeteilt worden.',
    map({
      mode: 'select',
      map: 'deutschland-1945',
      question: 'Tippe den Sektor Berlins an, der nicht zu West-Berlin gehörte und den die DDR als Hauptstadt nutzte.',
      window: [640, 455, 740, 530],
      regions: ['berlin-britisch', 'berlin-franzoesisch', 'berlin-amerikanisch', 'berlin-sowjetisch'],
      targets: ['berlin-sowjetisch'],
      names: false,
      solution: 'der sowjetische Sektor (Ost-Berlin)',
      explanation: 'Die DDR machte den sowjetischen Sektor zu ihrer Hauptstadt. Die drei Westsektoren wurden eingeschlossen.',
    }),
  ],
  [
    'folgen',
    'Der Mauerbau wirkte auf viele Lebensbereiche. Manche Folgen zeigten sich sofort, andere erst später.',
    cause(
      'Verbinde Ursache und Folge des Mauerbaus.',
      [
        ['Die Sektorengrenze wird über Nacht gesperrt', 'Familien und Freunde werden getrennt'],
        ['Die Flucht wird fast unmöglich', 'Die SED kann die Arbeitskräfte halten'],
        ['Die Westmächte greifen nicht ein', 'Die Teilung Berlins verfestigt sich'],
        ['Grenzsoldaten schießen auf Fliehende', 'Das Ansehen der DDR leidet weltweit'],
      ],
      'Kurzfristig stabilisierte die Mauer die DDR, langfristig wurde sie zum Zeichen ihrer Unfreiheit.',
    ),
  ],
  [
    'gefuehle',
    'Zeitgenossen erlebten den 13. August sehr verschieden. Die Reaktionen reichten von Schock bis Zustimmung.',
    source({
      mode: 'text',
      question: 'Zwei Stimmen aus Ost-Berlin zum Mauerbau 1961: Markiere, was Zustimmung und was Ablehnung ausdrückt.',
      source: example('Stimmen aus Ost-Berlin', 1961),
      categories: ['Zustimmung', 'Ablehnung'],
      segments: [
        { text: 'Endlich laufen uns die Fachleute nicht mehr davon.', category: 'Zustimmung' },
        { text: 'Heute ist Sonntag.' },
        { text: 'Meine Mutter wohnt drüben, ich komme nicht mehr hin.', category: 'Ablehnung' },
        { text: 'Man sperrt uns ein wie Gefangene.', category: 'Ablehnung' },
        { text: 'Jetzt kann keiner unsere Arbeit mehr stören.', category: 'Zustimmung' },
      ],
      solution: 'Zustimmung: Fachleute bleiben, Arbeit ungestört. Ablehnung: Mutter drüben, eingesperrt.',
      explanation: 'Wer öffentlich protestierte, riskierte Haft. Deshalb sagt öffentliche Zustimmung in der Diktatur wenig über die wirkliche Stimmung.',
    }),
  ],
  [
    'oeffnung',
    'Im Herbst 1989 öffneten sich an den Übergängen die Schlagbäume. Die Nachricht ging um die Welt.',
    write(
      'An welchem Tag wurde die Berliner Mauer geöffnet? Schreibe das Datum (Tag, Monat, Jahr).',
      ['9. November 1989', '9.11.1989', '09.11.1989', '9. 11. 1989', 'am 9. November 1989', '9.11.89', '09.11.89', '9. Nov. 1989'],
      'Am Abend des 9. November 1989 drängten Tausende an die Übergänge, und die Grenzposten gaben nach.',
    ),
  ],
  [
    'foto-bau',
    'Nach der Abriegelung mit Stacheldraht wurde in den folgenden Tagen mit Betonteilen gebaut. Fotografen aus dem Westen hielten das fest.',
    source({
      mode: 'image',
      question: 'Deute das Foto vom Mauerbau 1961: Ordne jedem Punkt die passende Deutung zu.',
      source: original('Helmut J. Wolf / Bundesarchiv', 'Berlin, Mauerbau', 1961, 'Bundesarchiv, Bild 173-1321'),
      image: { src: '/history/ge-k10p8-mauerbau.jpg', alt: 'Schwarzweißfoto: Ein Kran hebt einen Betonblock, Arbeiter richten ihn aus, ein Uniformierter mit Waffe steht daneben, vorn Stacheldraht.', attribution: 'Bundesarchiv, Bild 173-1321 / Helmut J. Wolf / CC-BY-SA 3.0', width: 797, height: 541 },
      points: [
        { x: 62, y: 45, meaning: 'Aus der Sperre wird ein festes Bauwerk', detail: 'Kran mit Betonblock' },
        { x: 27, y: 31, meaning: 'Der Bau wird bewaffnet bewacht', detail: 'Uniformierter mit Waffe' },
        { x: 13, y: 83, meaning: 'Die erste Absperrung bestand aus Draht', detail: 'Stacheldraht im Vordergrund' },
      ],
      distractors: ['Die Grenze wird zur Ausreise geöffnet'],
      solution: 'Ausbau zum Bauwerk, Bewachung, Stacheldraht',
      explanation: 'Die Mauer entstand schrittweise unter Bewachung. Wer beim Bau fliehen wollte, riskierte sein Leben.',
    }),
  ],
])

// ---------------------------------------------------------------------------
// Deutsche Frage und Ostpolitik 1955–1987
// ---------------------------------------------------------------------------
const DEUTSCHE_FRAGE = topic('deutsche-frage', 'Neue Ostpolitik', [
  [
    'brandt-satz',
    '1969 gab Willy Brandt als neuer Kanzler seine erste Regierungserklärung ab. Frühere Bundesregierungen hatten den Anspruch erhoben, allein für Deutschland zu sprechen.',
    quote(
      'Was war 1969 an diesem Satz von Bundeskanzler Willy Brandt neu?',
      '„Auch wenn zwei Staaten in Deutschland existieren, sind sie doch füreinander nicht Ausland.“',
      'Willy Brandt, Regierungserklärung, 28. Oktober 1969',
      'Die Bundesregierung spricht von zwei Staaten in Deutschland',
      [
        'Die Bundesregierung erklärt die DDR zum Ausland',
        'Die Bundesregierung verzichtet auf jedes Gespräch',
        'Die Bundesregierung fordert einen Staat sofort',
      ],
      'Brandt erkannte die Existenz eines zweiten Staates an, hielt aber an der gemeinsamen Nation fest. Völkerrechtlich sollte die DDR kein Ausland werden.',
    ),
    'brandt',
  ],
  [
    'brandt-ziel',
    'Zum Grundlagenvertrag von 1972 übergab die Bundesregierung der DDR-Seite einen Brief. Er gehörte nicht zum Vertragstext selbst.',
    quote(
      '1970 übergab die Bundesregierung beim Moskauer Vertrag einen Brief zur deutschen Einheit. Was wollte sie damit sicherstellen?',
      '„[…] auf einen Zustand des Friedens in Europa hinzuwirken, in dem das deutsche Volk in freier Selbstbestimmung seine Einheit wiedererlangt.“',
      'Bundesregierung, Brief zur deutschen Einheit zum Grundlagenvertrag, 1972, Auszug',
      'Der Vertrag sollte die Einheit nicht ausschließen',
      [
        'Der Vertrag sollte die Einheit sofort herstellen',
        'Der Vertrag sollte die DDR zum Ausland erklären',
        'Der Vertrag sollte die DDR aus der UNO halten',
      ],
      'Der Brief stellte klar, dass der Vertrag dem Ziel der Einheit in freier Selbstbestimmung nicht widersprach.',
    ),
    'brandt',
  ],
  [
    'vertragswerk',
    'Zwischen 1970 und 1972 schloss die Bundesregierung Verträge mit östlichen Nachbarn und der DDR. Jeder regelte andere Fragen.',
    match(
      'Ordne jedem Abkommen seinen Inhalt zu.',
      [
        ['Moskauer Vertrag 1970', 'Gewaltverzicht mit der Sowjetunion'],
        ['Warschauer Vertrag 1970', 'Verhältnis zu Polen und zur Oder-Neiße-Grenze'],
        ['Viermächteabkommen 1971', 'Zugang und Besuche für West-Berlin'],
        ['Grundlagenvertrag 1972', 'Gutnachbarliche Beziehungen zur DDR'],
      ],
      'Aufnahme der Bundesrepublik in die NATO',
      'Die Verträge griffen ineinander: Erst Moskau und Warschau machten den Weg für Berlin und die DDR frei.',
    ),
    'vertraege',
  ],
  [
    'zeitstrahl',
    'Die Entspannungspolitik bestand aus mehreren Schritten. Zwischen dem ersten und dem letzten lagen viele Jahre.',
    timeline({
      mode: 'place',
      question: 'Lege die Schritte zwischen Bonn und Ost-Berlin auf den Zeitstrahl.',
      axis: { min: 1960, max: 1995, step: 1, tickStep: 5 },
      events: [
        { label: 'Erstes Passierscheinabkommen', year: 1963, tolerance: 1 },
        { label: 'Brandts Kniefall in Warschau', year: 1970, tolerance: 1 },
        { label: 'Schlussakte von Helsinki', year: 1975, tolerance: 1 },
        { label: 'Honeckers Besuch in Bonn', year: 1987, tolerance: 1 },
      ],
      solution: '1963 Passierscheine, 1970 Kniefall, 1975 Helsinki, 1987 Besuch in Bonn',
      explanation: 'Von den ersten Passierscheinen bis zum Besuch Honeckers in Bonn vergingen 24 Jahre.',
    }),
    'vertraege',
  ],
  [
    'kniefall',
    'Im Dezember 1970 besuchte Brandt Warschau. Er kniete vor dem Denkmal für die Helden des Warschauer Ghettos nieder.',
    mc(
      'Wie ist der Kniefall am besten zu deuten?',
      'Als Zeichen der Bitte um Vergebung für deutsche Verbrechen',
      [
        'Als förmlicher Verzicht auf die Mitgliedschaft in der NATO',
        'Als Anerkennung der DDR als Ausland durch die Regierung',
        'Als Zeichen der Unterwerfung unter die Sowjetunion',
      ],
      'Die Geste stand für die Verantwortung Deutschlands an den Verbrechen. In der Bundesrepublik wurde sie damals kontrovers beurteilt.',
    ),
  ],
  [
    'erfurt',
    'Im März 1970 trafen sich erstmals die Regierungschefs beider Staaten. Vor dem Hotel in Erfurt versammelten sich Menschen.',
    write(
      'Welchen Namen riefen Tausende DDR-Bürger in Erfurt: „… ans Fenster!“? Schreibe Vor- und Nachnamen.',
      ['Willy Brandt', 'Brandt', 'Willy-Brandt'],
      'Der Ruf „Willy Brandt ans Fenster!“ zeigte, welche Hoffnungen viele DDR-Bürger auf die neue Politik setzten. Für die SED-Führung war diese Begeisterung für den Gast aus Bonn peinlich.',
    ),
  ],
  [
    'hallstein-ende',
    'Lange sollte kein Staat die DDR anerkennen. Diese Linie ließ sich mit der Zeit immer schwerer halten.',
    cause(
      'Verbinde Ursache und Folge.',
      [
        ['Bonn bricht Beziehungen zu Staaten ab, die die DDR anerkennen', 'Die DDR bleibt für viele Staaten lange außen vor'],
        ['Immer mehr Staaten nehmen Beziehungen zur DDR auf', 'Die Hallstein-Doktrin verliert ihren Sinn'],
        ['Die Ostverträge entspannen das Verhältnis', 'Beide deutsche Staaten werden UNO-Mitglied'],
      ],
      'Der Alleinvertretungsanspruch wurde im Lauf der 1960er Jahre brüchig und 1969 aufgegeben.',
    ),
  ],
  [
    'ddr-abgrenzung',
    'Die DDR antwortete auf die Entspannung mit Abgrenzung. 1974 änderte sie ihre Verfassung.',
    mc(
      'Was bedeutete die Änderung der DDR-Verfassung von 1974 für die deutsche Frage?',
      'Die Wendung von der gemeinsamen deutschen Nation entfiel',
      [
        'Die DDR erklärte die Einheit zum wichtigsten Staatsziel',
        'Die Führungsrolle der SED wurde gestrichen',
        'Die DDR trat dem Geltungsbereich des Grundgesetzes bei',
      ],
      'Die SED wollte eine eigene sozialistische Nation der DDR. So sollte die Bevölkerung die Annäherung nicht als Schritt zur Einheit verstehen.',
    ),
  ],
  [
    'gruende',
    'Die neue Ostpolitik wurde heftig diskutiert. Regierung und Opposition urteilten verschieden.',
    classify(
      'Welches Argument spricht für, welches gegen die Ostpolitik aus damaliger Sicht?',
      ['Befürworter', 'Kritiker'],
      [
        ['Besuche erleichtern das Leben der Menschen', 0],
        ['Die DDR wird als Staat aufgewertet', 1],
        ['Ohne Gespräche ändert sich gar nichts', 0],
        ['Der Verzicht auf Gewalt sichert den Frieden', 0],
        ['Die Ostgebiete scheinen preisgegeben', 1],
        ['Die Einheit rückt in weite Ferne', 1],
      ],
      '1972 scheiterte im Bundestag ein Misstrauensvotum gegen Brandt knapp. Das zeigt, wie umstritten die Politik war.',
    ),
    'ostkritik',
  ],
  [
    'ksze',
    'An der Konferenz in Helsinki nahmen fast alle europäischen Staaten, die USA und Kanada teil. Die Schlussakte enthielt mehrere Bereiche.',
    multi(
      'Was sagte die Schlussakte von Helsinki 1975 zu? Wähle alle zutreffenden.',
      ['Achtung der Menschenrechte', 'Unverletzlichkeit der Grenzen', 'Zusammenarbeit in Wirtschaft und Wissenschaft'],
      ['Auflösung aller Militärbündnisse', 'Gemeinsames Parlament für ganz Europa'],
      'Die DDR konnte die Grenzen als Erfolg feiern. Bürgerrechtler beriefen sich später auf die zugesagten Menschenrechte.',
    ),
  ],
  [
    'bahr',
    'Schon Jahre vor Brandts Kanzlerschaft warb ein enger Mitarbeiter für einen neuen Umgang mit der DDR. Er hielt seinen Vortrag 1963 in Tutzing.',
    write(
      'Wie lautete Egon Bahrs Formel für die Ostpolitik von 1963? „Wandel durch …“',
      ['Annäherung', 'Wandel durch Annäherung', 'durch Annäherung'],
      'Bahr stellte 1963 in Tutzing die Idee vor, durch Kontakte Veränderung zu fördern statt nur zu fordern.',
    ),
    'brandt',
  ],
  [
    'honecker-besuch',
    'Im September 1987 empfing Bundeskanzler Kohl Erich Honecker in Bonn. Für die SED war das ein großer Erfolg.',
    mc(
      'Warum war der Empfang Honeckers 1987 politisch heikel?',
      'Er wirkte wie die Anerkennung eines Staatsoberhaupts',
      [
        'Er war der erste Besuch eines Westdeutschen in der DDR',
        'Er führte unmittelbar zur Öffnung der Mauer',
        'Er beendete die Mitgliedschaft in der NATO',
      ],
      'Honecker erhielt fast alle Ehren eines Staatsgasts. Die Bundesregierung betonte zugleich, dass die deutsche Frage offen sei.',
    ),
  ],
  [
    'kontinuitaet',
    'Regierungen wechselten, die Grundlinie blieb in manchem gleich. Auch die Opposition von 1972 führte später viele Kontakte fort.',
    source({
      mode: 'text',
      question: 'Markiere, was zur Politik der Abgrenzung der DDR passt und was zur Politik der Annäherung.',
      source: example('Schlagzeilen und Sätze aus den 1970er Jahren', 1975),
      categories: ['Abgrenzung', 'Annäherung'],
      segments: [
        { text: 'Mehr Besuchsmöglichkeiten für Rentner und Verwandte.', category: 'Annäherung' },
        { text: 'Das Wetter wird in den nächsten Tagen wechselhaft.' },
        { text: 'Bei uns entsteht eine eigene sozialistische Nation.', category: 'Abgrenzung' },
        { text: 'Neue Telefonleitungen zwischen Ost- und West-Berlin.', category: 'Annäherung' },
        { text: 'Wer Kontakt zum Westen hat, muss ihn melden.', category: 'Abgrenzung' },
      ],
      solution: 'Annäherung: Besuche, Telefone. Abgrenzung: eigene Nation, Meldepflicht für Kontakte.',
      explanation: 'Die DDR ließ Erleichterungen zu und grenzte sich gleichzeitig ab. Beides gehörte zu ihrer Politik.',
    }),
  ],
  [
    'alleinvertretung',
    'Von 1955 an drohte Bonn Staaten, die die DDR anerkannten, mit dem Abbruch der Beziehungen. Die Regel ist nach einem Staatssekretär benannt.',
    write(
      'Nach welcher Regel brach die Bundesrepublik die Beziehungen zu Staaten ab, die die DDR anerkannten? Ergänze: …-Doktrin',
      ['Hallstein', 'Hallstein-Doktrin', 'Hallsteindoktrin', 'Hallstein Doktrin'],
      'Die Regel stützte den Anspruch Bonns, allein für Deutschland zu sprechen. Formuliert hatte sie vor allem Wilhelm Grewe.',
    ),
  ],
  [
    'weg-ostpolitik',
    'Die Verträge der Ostpolitik entstanden nacheinander. Die Reihenfolge war kein Zufall.',
    sort(
      'Ordne chronologisch (ältestes zuerst).',
      [
        'Treffen der Regierungschefs in Erfurt',
        'Vertrag mit der Sowjetunion in Moskau',
        'Vertrag mit Polen in Warschau',
        'Vier Mächte einigen sich über Berlin',
        'Grundlagenvertrag mit der DDR',
        'Beide Staaten treten der UNO bei',
      ],
      'März 1970 Erfurt, August 1970 Moskau, Dezember 1970 Warschau, September 1971 Berlin, Dezember 1972 Grundlagenvertrag, September 1973 UNO.',
    ),
  ],
])

export const GESCHICHTE_K10_P8_GENERATORS: Record<string, Topic['generate']> = {
  'ge-k10-lb2-ost-west__neu': OST_WEST,
  'ge-k10-lb2-nachkriegs-1945': NACHKRIEG,
  'ge-k10-lb2-sachsen-sbz': SACHSEN_SBZ,
  'ge-k10-lb2-teilung__neu': TEILUNG,
  'ge-k10-lb2-doppelstaat': DOPPELSTAAT,
  'ge-k10-lb2-integration-west-ost': INTEGRATION,
  'ge-k10-lb2-zwei-staaten__neu': ZWEI_STAATEN,
  'ge-k10-lb2-mauer': MAUER,
  'ge-k10-lb2-deutsche-frage__neu': DEUTSCHE_FRAGE,
}
