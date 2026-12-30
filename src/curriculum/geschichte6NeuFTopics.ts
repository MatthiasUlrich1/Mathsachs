/**
 * Geschichte Klasse 6, Paket F: Neu-Kopien zu den freigegebenen Themen „Ständeordnung“ bis „Klöster“ (LB2) und zu den
 * Wahlbereichen Besiedlung, Kurfürstentum, Selbstverständnis. Die Originale bleiben unverändert.
 * Belege: docs/lehrplan-mapping/geschichte-belege-f.md.
 */
import type { Rng } from '../lib/rng'
import { bioFw, classifySlotsTask, matchTermsTask, shuffleChoices, sortChronologyTask } from './biologieHelpers'
import { constitutionTask, type ConstitutionTaskInput } from './constitutionTaskHelpers'
import { historyMapTask, type HistoryMapTaskInput } from './historyMapTaskHelpers'
import { sourceAnalysisTask, type SourceAnalysisTaskInput } from './sourceAnalysisTaskHelpers'
import {
  barChartTask,
  causeEffectTask,
  choicePickTask,
  imageLabelSlotsTask,
  multiSelectTask,
  pieChartTask,
} from './taskHelpers'
import { timelineTask, type TimelineTaskInput } from './timelineTaskHelpers'
import type { Task, Topic } from './types'

type Build = (rng: Rng) => Task
/** [Schlüssel, Fachwissen (verrät die Lösung nicht), Aufgabe] */
type Item = [key: string, wissen: string, build: Build]

const fw = (text: string, page: string) =>
  bioFw(text, `Wikipedia: ${page}`, `https://de.wikipedia.org/wiki/${encodeURIComponent(page.replace(/ /g, '_'))}`)

function topic(name: string, page: string, items: Item[]): Topic['generate'] {
  return (rng) => {
    const [key, wissen, build] = items[Math.floor(rng() * items.length)]!
    const dedupeKey = `ge:k6f:${name}:${key}`
    return { ...build(rng), dedupeKey, contentIds: [dedupeKey], fachwissen: fw(wissen, page) }
  }
}

const NO_FW = bioFw('')

const mc = (question: string, correct: string, wrong: string[], explanation: string): Build => (rng) =>
  choicePickTask({ question, choices: shuffleChoices(rng, [correct, ...wrong], correct), correct, solution: correct, explanation })

const multi = (question: string, correct: string[], wrong: string[], explanation: string): Build => (rng) => {
  const choices = shuffleChoices(rng, [...correct, ...wrong], correct[0]!)
  return multiSelectTask({ question, choices, correct, solution: correct.join('; '), explanation })
}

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
const source = (input: SourceAnalysisTaskInput): Build => () => sourceAnalysisTask(input)
const map = (input: HistoryMapTaskInput): Build => () => historyMapTask(input)
const scheme = (input: ConstitutionTaskInput): Build => () => constitutionTask(input)
const bars = (input: Parameters<typeof barChartTask>[0]): Build => () => barChartTask(input)
const pie = (input: Parameters<typeof pieChartTask>[0]): Build => () => pieChartTask(input)

/** Selbst geschriebene Texte sind immer als erfunden gekennzeichnet. */
const example = (title: string) => ({
  author: 'TaskTrophy',
  title,
  year: 2026,
  reference: 'erfundener Beispieltext',
  kind: 'example' as const,
})

const table = (head: [string, string], rows: [string, string][]) =>
  `<table><thead><tr><th>${head[0]}</th><th>${head[1]}</th></tr></thead><tbody>${rows
    .map((r) => `<tr><td>${r[0]}</td><td>${r[1]}</td></tr>`)
    .join('')}</tbody></table>`

// ---------------------------------------------------------------------------
// Ständeordnung und Alltag: Geburt, Aufstieg, Geschlecht
// ---------------------------------------------------------------------------
const STAENDE = topic('staende', 'Ständeordnung', [
  [
    'geburtsstand',
    'Die Gesellschaft des Mittelalters war in Stände gegliedert. Die Rechte waren nicht für alle gleich.',
    mc(
      'Wodurch war meistens festgelegt, zu welchem Stand ein Mensch gehörte?',
      'Durch die Familie, in die er geboren wurde',
      ['Durch den Beruf, den er sich als junger Mensch aussuchte', 'Durch die Wahl der Nachbarn in seinem Dorf', 'Durch eine Prüfung im Alter von vierzehn Jahren'],
      'Meist übernahm man den Stand des Vaters. Deshalb spricht man auch vom Geburtsstand.',
    ),
  ],
  [
    'reich-arm',
    'Reich sein und angesehen sein waren im Mittelalter nicht dasselbe. Die Ständeordnung legte fest, wer als vornehm galt.',
    mc(
      'Ein reicher Kaufmann und ein verarmter Adliger: Wer stand nach der Ständeordnung höher?',
      'Der Adlige, weil seine Geburt mehr zählte',
      ['Der Kaufmann, weil sein Geld mehr zählte', 'Beide, weil alle Menschen gleich galten', 'Keiner, weil es keine Rangfolge gab'],
      'Die Geburt zählte mehr als der Besitz. Wer als Adliger nicht mehr standesgemäß leben konnte, verlor allerdings an Ansehen.',
    ),
  ],
  [
    'aufstieg-weg',
    'Wege nach oben waren selten, aber es gab sie. Die Kirche und die Städte spielten dabei eine besondere Rolle.',
    multi(
      'Auf welchen Wegen konnte ein Mensch im Mittelalter aufsteigen? Wähle zwei.',
      ['Ein Bauernsohn wird Geistlicher und erhält ein hohes Kirchenamt', 'Ein Unfreier dient als bewaffneter Gefolgsmann und wird Ritter'],
      ['Ein Bauer kauft sich einen Platz im Kurfürstenrat', 'Jeder Geselle wird mit dreißig Jahren Adliger', 'Eine Magd wird durch Fleiß zur Königin gewählt'],
      'Geistliche konnten aus einfachen Familien kommen. Unfreie Dienstmannen wurden durch Reiterdienst allmählich zum niederen Adel.',
    ),
  ],
  [
    'ministerialen',
    'Ministerialen waren zunächst unfreie Dienstleute eines Herrn. Im Laufe der Zeit änderte sich ihre Stellung.',
    sort(
      'Ordne den Weg einer Dienstmannen-Familie vom Anfang bis zum Ende.',
      ['Ein unfreier Mann arbeitet im Dienst seines Herrn', 'Sein Sohn leistet dem Herrn Kriegsdienst als Reiter', 'Als Lohn für den Reiterdienst erhält die Familie ein Lehen', 'Nach Generationen gilt die Familie als niederer Adel'],
      'Aus Unfreiheit wurde durch Dienst, Lehen und ritterliches Leben über Generationen niederer Adel.',
    ),
  ],
  [
    'drei-gruppen',
    'Gelehrte beschrieben die Gesellschaft gern mit drei Aufgaben. Das Modell zeigt eine Wunschordnung.',
    classify(
      'Zu welcher Gruppe des Ständemodells gehört die Person?',
      ['Geistliche', 'Adel', 'Bauern'],
      [
        ['Eine Äbtissin leitet ein Kloster', 0],
        ['Ein Pfarrer hält die Messe', 0],
        ['Ein Graf hält Gericht auf seiner Burg', 1],
        ['Ein Ritter folgt seinem Herrn in den Krieg', 1],
        ['Eine Magd melkt die Kühe des Hofes', 2],
        ['Ein Mann pflügt das Feld seines Grundherrn', 2],
      ],
      'Geistliche beten, der Adel herrscht und kämpft, die Bauernfamilien arbeiten.',
    ),
  ],
  [
    'modell-grenzen',
    'Ein Modell vereinfacht. Es kann nicht jeden Menschen und jede Gruppe erfassen. Es zeigt zudem vor allem die Sicht der Geistlichen.',
    multi(
      'Wen erfasst das Modell „Beten, Kämpfen, Arbeiten“ nur schlecht? Wähle zwei.',
      ['Kaufleute und Handwerker in den Städten', 'Frauen mit sehr verschiedenem Leben'],
      ['Mönche, die nach einer Klosterregel leben', 'Ritter, die für ihren Herrn kämpfen', 'Bauern, die auf dem Land arbeiten'],
      'Städter passten nicht recht in die drei Gruppen, und das Modell spricht kaum über Frauen.',
    ),
  ],
  [
    'helmbrecht-inhalt',
    'Die Dichtung „Meier Helmbrecht“ stammt aus dem 13. Jahrhundert. Ein Meier ist hier ein Bauer, der einen größeren Hof bewirtschaftet.',
    mc(
      'Ein Bauernsohn will in der Dichtung „Meier Helmbrecht“ wie ein Ritter leben. Was rät ihm sein Vater?',
      'Er soll auf dem Hof und bei seinem Stand bleiben',
      ['Er soll als Dienstmann an den Hof eines Ritters gehen', 'Er soll in die Stadt ziehen und Kaufmann werden', 'Er soll in ein Kloster eintreten und Mönch werden'],
      'Der Vater warnt ihn. Der Sohn folgt nicht und nimmt ein schlimmes Ende. Die Dichtung verteidigt also die bestehende Ordnung.',
    ),
  ],
  [
    'helmbrecht-zweck',
    'Dichtungen erzählen erfundene Geschichten. Sie zeigen aber, was ein Autor für richtig oder falsch hielt.',
    source({
      mode: 'text',
      question: 'Ein Text über „Meier Helmbrecht“: Was steht in der Dichtung, was ist ein heutiges Urteil?',
      source: example('Über eine Dichtung'),
      categories: ['Inhalt der Dichtung', 'Heutiges Urteil'],
      segments: [
        { text: 'Der junge Helmbrecht verlässt den Hof seines Vaters.', category: 'Inhalt der Dichtung' },
        { text: 'Aus heutiger Sicht ist es ungerecht, Menschen an ihren Stand zu binden.', category: 'Heutiges Urteil' },
        { text: 'Er schließt sich einer Räuberbande an.', category: 'Inhalt der Dichtung' },
        { text: 'Wir finden, jeder sollte seinen Beruf frei wählen können.', category: 'Heutiges Urteil' },
        { text: 'Hier beginnt der zweite Absatz.' },
      ],
      solution: 'Inhalt: Sätze 1 und 3; Urteil: Sätze 2 und 4',
      explanation: 'Was die Figur tut, steht in der Dichtung. „Ungerecht“ und „sollte“ sind unsere Bewertungen.',
    }),
  ],
  [
    'frauen-stand',
    'Frauen gehörten wie Männer zu einem Stand. Ihre Möglichkeiten waren jedoch meist enger.',
    classify(
      'Was passt zu welcher Frau? Die Beispiele sind typisch, nicht für alle Frauen gleich.',
      ['Frau im Kloster', 'Frau auf dem Bauernhof', 'Frau eines Handwerkers'],
      [
        ['Sie betet zu festen Zeiten mit den Schwestern', 0],
        ['Sie lebt nach einer Ordensregel', 0],
        ['Sie arbeitet im Stall und bei der Ernte', 1],
        ['Sie versorgt Vieh und Feld mit der Familie', 1],
        ['Sie hilft in der Werkstatt und verkauft Waren', 2],
        ['Als Witwe führt sie den Betrieb eine Zeit lang weiter', 2],
      ],
      'Der Alltag von Frauen hing stark vom Stand und vom Haushalt ab.',
    ),
  ],
  [
    'sicherheit-freiheit',
    'Wer einen festen Platz hatte, war eingebunden und geschützt. Zugleich waren die Wahlmöglichkeiten begrenzt.',
    cause(
      'Ordne jeder Lage ihre Wirkung zu.',
      [
        ['Ein Grundherr schützt seine Bauern', 'Sie schulden ihm dafür Abgaben und Dienste'],
        ['Der Stand wird vererbt', 'Die meisten bleiben ihr Leben lang in ihrer Gruppe'],
        ['Die Zunft hat feste Regeln', 'Neue Werkstätten können nicht einfach öffnen'],
        ['Die Kirche nimmt Nachwuchs aus allen Gruppen auf', 'Einige Kinder einfacher Leute steigen auf'],
      ],
      'Schutz und Bindung gehörten oft zusammen.',
    ),
  ],
  [
    'alltag-dorf',
    'Für die meisten Menschen gab das Jahr den Takt vor. Die Arbeit richtete sich nach Jahreszeiten und Kirchenfesten.',
    sort(
      'Ordne die Arbeiten eines Bauernjahres vom Frühjahr bis zum Winter.',
      ['Sommergetreide säen', 'Heu mähen', 'Getreide ernten', 'Korn dreschen und Vieh im Stall versorgen'],
      'Gesät wird im Frühjahr, Heu im Frühsommer, Getreide im Spätsommer, gedroschen oft im Winter.',
    ),
  ],
  [
    'abgaben-anteile',
    'Von der Ernte musste eine Bauernfamilie oft abgeben, an den Grundherrn und an die Kirche. Die Höhe war sehr unterschiedlich.',
    pie({
      question: 'Ein erfundenes Beispiel: Eine Familie erntet 100 Säcke Korn. Verteile die Säcke im Kreisdiagramm.',
      categories: ['Saatgut', 'Abgaben', 'Eigene Nahrung'],
      percents: [20, 30, 50],
      snapPercent: 5,
      visualContent: table(['Verwendung (erfunden)', 'Säcke'], [['Saatgut', '20'], ['Abgaben', '30'], ['Eigene Nahrung', '50']]),
      solution: 'Saatgut 20 %, Abgaben 30 %, Nahrung 50 %',
      explanation: 'Bei 100 Säcken entspricht jeder Sack einem Prozent. Nur die Hälfte bleibt zum Essen.',
    }),
  ],
  [
    'dorf-zahlen',
    'In den meisten Gegenden lebten viel mehr Bauern als Adlige oder Geistliche. Genaue Zahlen für ganze Länder sind kaum überliefert.',
    bars({
      question: 'Ein erfundenes Dorf hat 80 Bauern und Bäuerinnen, 15 Handwerker und 5 Geistliche. Zeichne die Balken.',
      categories: ['Bauern', 'Handwerker', 'Geistliche'],
      data: [80, 15, 5],
      yMax: 100,
      step: 5,
      yLabel: 'Personen',
      solution: 'Bauern 80, Handwerker 15, Geistliche 5',
      explanation: 'Die Zahlen sind erfunden. Sie zeigen: Die große Mehrheit arbeitete auf dem Feld.',
    }),
  ],
  [
    'quelle-urteil',
    'Bilder und Texte aus dem Mittelalter zeigen oft, wie die Ordnung sein sollte. Wie Menschen wirklich lebten, ist schwerer zu erfahren.',
    source({
      mode: 'evidence',
      question: 'Tippe die zwei Sätze an, die zeigen: Der Schreiber will, dass alles so bleibt.',
      statement: 'Jeder soll in seinem Stand bleiben.',
      source: example('Predigt über die Ordnung'),
      segments: [
        { text: 'Liebe Leute, hört zu.' },
        { text: 'Gott hat jedem seinen Platz gegeben.', evidence: true },
        { text: 'Der Bauer soll pflügen und nicht nach dem Schwert greifen.', evidence: true },
        { text: 'Heute predige ich über unser Zusammenleben.' },
      ],
      solution: '„Gott hat jedem seinen Platz gegeben“ und „Der Bauer soll pflügen ...“',
      explanation: 'Beide Sätze fordern, dass jeder an seinem Platz bleibt.',
    }),
  ],
  [
    'begriffe-stand',
    'Zur Ständeordnung gehören einige Fachwörter. Sie beschreiben Rechte und Abhängigkeiten.',
    match(
      'Ordne jedem Begriff die Erklärung zu.',
      [
        ['Stand', 'Gruppe mit eigenen Rechten und Pflichten'],
        ['Ministeriale', 'Unfreie Dienstleute, die aufsteigen konnten'],
        ['Meier', 'Bauer, der im Auftrag des Herrn einen Hof führt'],
        ['Abgabe', 'Leistung, die ein Bauer dem Herrn schuldet'],
      ],
      'Bürger, der im Rat einer Stadt sitzt',
      'Stände, Dienstleute, Meier und Abgaben beschreiben eine Ordnung mit ungleichen Rechten.',
    ),
  ],
  [
    'zeit',
    'Die Ständeordnung galt nicht nur im Mittelalter. Sie prägte Europa noch lange danach.',
    timeline({
      mode: 'place',
      question: 'Lege die Ereignisse auf den Zeitstrahl.',
      axis: { min: 900, max: 1900, step: 1, tickStep: 200 },
      events: [
        { label: 'Bischof Adalbero nennt drei Gruppen', year: 1025, tolerance: 60 },
        { label: 'Dichtung „Meier Helmbrecht“', year: 1260, tolerance: 60 },
        { label: 'Französische Revolution', year: 1789, tolerance: 60 },
      ],
      solution: 'um 1025 Adalbero, um 1260 Meier Helmbrecht, 1789 Französische Revolution',
      explanation: 'Adalberos Text ist mehr als 750 Jahre älter als die Revolution, die die Vorrechte der Stände abschaffte.',
    }),
  ],
])

// ---------------------------------------------------------------------------
// Stadt, Bürger, Zünfte, Hanse
// ---------------------------------------------------------------------------
const STAEDTE = topic('staedte', 'Stadt', [
  [
    'stadtluft',
    'Für Menschen, die vom Land in eine Stadt zogen, gab es vielerorts eine Frist: „Jahr und Tag“. Die Regel galt nicht überall, und Fürsten schränkten sie später ein.',
    mc(
      'Ein unfreier Bauer lebt „Jahr und Tag“ in einer Stadt. Was konnte das nach dem Recht vieler Städte bedeuten?',
      'Sein Herr durfte ihn nicht mehr zurückfordern',
      ['Er wurde sofort Mitglied im Rat der Stadt', 'Er bekam ein Rittergut vor den Toren', 'Er musste die Stadt nach dieser Frist verlassen'],
      'Nach Jahr und Tag galt er vielerorts als frei. Die bekannte Kurzformel „Stadtluft macht frei“ stammt erst aus dem 19. Jahrhundert.',
    ),
  ],
  [
    'stadtbrief',
    'Um 1165 stellte Markgraf Otto von Meißen eine Urkunde für den Ort Leipzig aus. Ein Datum steht nicht darauf.',
    mc(
      'Warum wird die Zeit um 1165 gern als Gründungszeit der Stadt Leipzig genannt?',
      'Damals erhielt der Ort Stadtrechte',
      ['Damals lebte dort zum ersten Mal ein Mensch', 'Damals wurde dort die Universität eröffnet', 'Damals wurde Leipzig Sitz eines Königs'],
      'Menschen lebten dort schon früher. Mit den Stadtrechten begann die Stadt als eigene rechtliche Gemeinschaft.',
    ),
  ],
  [
    'messe',
    'Leipzig liegt an wichtigen Handelswegen. 1497 erhielt die Stadt ein Messeprivileg des römisch-deutschen Königs Maximilian.',
    cause(
      'Ordne jeder Ursache ihre Folge zu.',
      [
        ['Leipzig liegt an wichtigen Handelswegen', 'Kaufleute aus vielen Gegenden kommen vorbei'],
        ['Der König gewährt ein Messeprivileg', 'Nahe neue Märkte werden verboten'],
        ['Viele Händler kommen zur Messe', 'Gastwirte und Handwerker verdienen mit'],
        ['Die Stadt baut eine Mauer', 'Angreifer gelangen schwerer hinein'],
      ],
      'Lage, Privileg und Schutz halfen der Stadt beim Wachsen.',
    ),
  ],
  [
    'hanse-karte',
    'Die Hanse war ein Bund von Kaufleuten und Städten an Nord- und Ostsee. Sie unterhielt Handelsniederlassungen im Ausland, die Kontore.',
    map({
      mode: 'select',
      names: true,
      map: 'europa',
      question: 'Die Hanse hatte vier große Kontore im Ausland. Tippe die vier Orte an.',
      places: ['london', 'bruegge', 'bergen', 'nowgorod', 'paris', 'rom', 'wien', 'madrid'],
      targets: ['london', 'bruegge', 'bergen', 'nowgorod'],
      solution: 'London, Brügge, Bergen und Nowgorod',
      explanation: 'In London stand der Stalhof, in Nowgorod der Peterhof, dazu kamen Brügge und Bergen.',
    }),
  ],
  [
    'hanse-route',
    'Auf den Schiffen der Hanse fuhren viele Waren. Oft benutzte man die Kogge, ein bauchiges Schiff mit viel Laderaum.',
    map({
      mode: 'route',
      map: 'europa',
      question: 'Eine erfundene Handelsfahrt: Ein Kaufmann kauft Pelze in Nowgorod, macht Halt auf der Insel Gotland, fährt weiter zu der Stadt, die als „Haupt“ der Hanse galt, und zuletzt zum Kontor in Flandern. Tippe die vier Orte in dieser Reihenfolge an.',
      places: ['nowgorod', 'visby', 'luebeck', 'bruegge', 'wien', 'madrid'],
      route: ['nowgorod', 'visby', 'luebeck', 'bruegge'],
      solution: 'Nowgorod → Visby → Lübeck → Brügge',
      explanation: 'Auf Gotland liegt Visby, Haupt der Hanse war Lübeck, und das Kontor in Flandern lag in Brügge. Die Fahrt führt von Osten nach Westen.',
    }),
  ],
  [
    'waren',
    'Die Kaufleute brachten Güter aus Gegenden, in denen es viel davon gab, dorthin, wo sie fehlten. Der Fernhandel über das Meer lohnte sich besonders bei großen Mengen.',
    match(
      'Ordne jeder Ware eine wichtige Herkunft zu.',
      [
        ['Wachs', 'Russland'],
        ['Stockfisch (getrockneter Fisch)', 'Norwegen'],
        ['Salz', 'Lüneburg'],
        ['Getreide', 'Preußen und Livland'],
      ],
      'England',
      'Wachs kam aus Russland, Stockfisch aus Norwegen, Salz aus Lüneburg und Getreide aus Preußen und Livland. Aus England kamen vor allem Tuche.',
    ),
  ],
  [
    'hanse-zeit',
    'Die Hanse wurde nicht an einem Tag gegründet und auch nicht offiziell aufgelöst. Sie verlor allmählich an Bedeutung.',
    timeline({
      mode: 'place',
      question: 'Lege die Ereignisse auf den Zeitstrahl.',
      axis: { min: 1100, max: 1800, step: 1, tickStep: 100 },
      events: [
        { label: 'Leipzig erhält Stadtrechte', year: 1165, tolerance: 40 },
        { label: 'Lübeck als Haupt der Hanse', year: 1294, tolerance: 40 },
        { label: 'Leipzig erhält das Messeprivileg', year: 1497, tolerance: 40 },
        { label: 'Letzter Hansetag', year: 1669, tolerance: 40 },
      ],
      solution: 'um 1165, 1294, 1497, 1669',
      explanation: 'Stadtrechte für Leipzig um 1165, Lübeck als Haupt ab 1294, Messeprivileg 1497, letzter Hansetag 1669.',
    }),
  ],
  [
    'schichten',
    'In den Städten gab es große Unterschiede bei Besitz und Mitsprache. Wer im Rat saß, bestimmte die Regeln mit.',
    scheme({
      mode: 'place',
      scheme: {
        title: 'Gruppen in einer Stadt (vereinfacht)',
        year: 'Spätmittelalter',
        boxes: [
          { id: 'p', label: 'Reiche Kauf-|leute', row: 0, col: 0.5, group: true },
          { id: 'm', label: 'Handwerks-|meister', row: 1, col: 0.5, group: true },
          { id: 'g', label: 'Gesellen', row: 2, col: 0.5, group: true },
          { id: 'a', label: 'Arme ohne Bürgerrecht', row: 3, col: 0.5, group: true },
        ],
      },
      distractors: ['Kurfürsten'],
      question: 'Ordne die Gruppen einer Stadt: ganz oben die Gruppe mit dem meisten Einfluss, ganz unten die mit dem wenigsten.',
      solution: 'Reiche Kaufmannsfamilien, Handwerksmeister, Gesellen, Arme ohne Bürgerrecht',
      explanation: 'Reiche Familien hatten den meisten Einfluss, darunter die Meister, dann die Gesellen und zuletzt die Armen.',
    }),
  ],
  [
    'patrizier',
    'Die einflussreichen Familien einer Stadt nennt man heute Patrizier. Sie lebten oft vom Fernhandel und von Landbesitz.',
    source({
      mode: 'evidence',
      question: 'Tippe die zwei Sätze an, in denen der Handwerker klagt, dass nur wenige Familien bestimmen.',
      statement: 'Der Handwerker beklagt die Macht weniger Familien.',
      source: example('Klage eines Handwerkers'),
      segments: [
        { text: 'Ich backe Brot für die ganze Gasse.' },
        { text: 'In den Rat kommt aber nur, wer aus den alten Familien stammt.', evidence: true },
        { text: 'Und wer im Rat sitzt, wählt wieder seine Vettern.', evidence: true },
        { text: 'Morgen ist Markttag.' },
      ],
      solution: 'die Sätze über die alten Familien und die Vettern',
      explanation: 'Die Klage zeigt die Sicht eines Handwerkers. Dass in vielen Städten wenige Familien den Rat besetzten und Zünfte darum stritten, weiß man auch aus anderen Quellen.',
    }),
  ],
  [
    'zunft-aufgaben',
    'Handwerker eines Gewerbes schlossen sich zu Zünften zusammen. Die Zunft hatte Pflichten und Rechte.',
    multi(
      'Was gehörte zu den Aufgaben einer Zunft? Wähle drei.',
      ['Regeln für die Qualität der Waren festlegen', 'Die Ausbildung des Nachwuchses regeln', 'Kranke Mitglieder unterstützen'],
      ['Den Kaiser wählen und krönen', 'Die Kirchenfeste für das ganze Reich festlegen'],
      'Zünfte regelten Arbeit, Preise und Ausbildung und halfen bei Not. Den Kaiser wählten sie nicht.',
    ),
  ],
  [
    'meister-weg',
    'Ein Handwerk erlernte man Schritt für Schritt. Am Ende stand oft ein Meisterstück, das man selbst bezahlen musste.',
    sort(
      'Ordne den Weg eines Handwerkers vom Anfang bis zum Meister.',
      ['Als Lehrling im Haus des Meisters lernen', 'Als Geselle arbeiten, oft auf Wanderschaft', 'Ein Meisterstück anfertigen', 'Als Meister eine eigene Werkstatt führen'],
      'Lehrling, Geselle, Meisterstück, Meister. Nicht jeder erreichte die letzte Stufe.',
    ),
  ],
  [
    'zunftzwang',
    'In vielen Städten durfte ein Handwerk nur ausgeübt werden, wenn man zur passenden Zunft gehörte. Das nennt man Zunftzwang.',
    cause(
      'Ordne jeder Regel der Zunft eine Wirkung zu.',
      [
        ['Nur Zunftmitglieder dürfen das Handwerk ausüben', 'Fremde Handwerker haben es in der Stadt schwer'],
        ['Die Zunft prüft die Ware', 'Käufer können auf eine bestimmte Qualität vertrauen'],
        ['Das Meisterstück kostet viel Geld', 'Arme Gesellen werden seltener Meister'],
        ['Die Mitglieder zahlen in eine gemeinsame Kasse', 'Kranke und Witwen können Hilfe bekommen'],
      ],
      'Zünfte schützten ihre Mitglieder und schlossen andere aus.',
    ),
  ],
  [
    'markt',
    'Viele Städte entstanden an Flüssen, Brücken oder Kreuzungen. Dort kamen Händler vorbei.',
    classify(
      'Vorteil für den Handel oder für den Schutz?',
      ['Handel', 'Schutz'],
      [
        ['Eine Brücke führt über den Fluss', 0],
        ['Zwei Fernwege kreuzen sich', 0],
        ['Ein Marktplatz liegt in der Mitte', 0],
        ['Eine Mauer mit Türmen umgibt die Häuser', 1],
        ['Am Abend werden die Tore geschlossen', 1],
        ['Ein Wassergraben liegt vor der Mauer', 1],
      ],
      'Brücke, Fernwege und Markt brachten Händler. Mauer, Tore und Graben schützten die Bewohner.',
    ),
  ],
  [
    'buerger',
    'Nicht alle Menschen in einer Stadt hatten das Bürgerrecht. Es brachte Rechte, aber auch Pflichten wie Steuern und Wachdienst.',
    mc(
      'Was gehörte oft zu den Pflichten eines Stadtbürgers?',
      'Steuern zahlen und bei der Wache helfen',
      ['Jedes Jahr als Ritter in den Krieg ziehen', 'Dem Grundherrn auf dem Land Frondienst leisten', 'Nach einigen Jahren in ein Kloster eintreten'],
      'Wer Rechte hatte, musste auch etwas für die Gemeinschaft leisten.',
    ),
  ],
  [
    'stadtrecht',
    'Städte bekamen eigene Rechte, oft von einem Landesherrn. Manche Stadtrechte wurden in anderen Städten nachgeahmt.',
    mc(
      'Was bedeutet es, wenn eine Stadt „eigenes Recht“ hat?',
      'Für ihre Bewohner gelten besondere Regeln',
      ['Jeder Bewohner macht seine Gesetze selbst', 'In der Stadt gibt es gar keine Gesetze', 'Nur der Papst darf dort Regeln erlassen'],
      'Stadtrecht regelte zum Beispiel Markt, Gericht und Rat. Die Regeln galten für die Bewohner der Stadt.',
    ),
  ],
])

// ---------------------------------------------------------------------------
// Burg und Rittertum
// ---------------------------------------------------------------------------
const BURG = topic('burg-ritter', 'Burg', [
  [
    'kriebstein-bild',
    'Burg Kriebstein steht auf einem steilen Felsen über der Zschopau in Sachsen. Sie wird 1384 erstmals in einer Urkunde genannt.',
    source({
      mode: 'image',
      question: 'Burg Kriebstein: Ordne den Stellen im Bild die passende Beschreibung zu.',
      source: { author: 'Code (Wikimedia Commons)', title: 'Burg Kriebstein', year: 2023, reference: 'Foto, CC BY 4.0', kind: 'original' },
      image: { src: '/history/ge-k6f-kriebstein.jpg', alt: 'Eine Burg mit hohem Turm und Mauern mitten im Wald', attribution: 'Foto: Code, CC BY 4.0, Wikimedia Commons', width: 960, height: 640 },
      points: [
        { x: 54, y: 38, meaning: 'Hoher Wohnturm mit dicken Mauern' },
        { x: 68, y: 73, meaning: 'Äußere Mauern mit Rundturm' },
        { x: 18, y: 62, meaning: 'Bewaldeter Hang, schwer zu erklimmen' },
      ],
      distractors: ['Marktplatz für Händler'],
      solution: 'Wohnturm, Mauern mit Rundturm, bewaldeter Hang',
      explanation: 'Der große Turm ist ein Wohnturm. Mauern und die steile Lage erschwerten Angriffe.',
    }),
  ],
  [
    'bergfried-wohnturm',
    'Zu einer Burg gehörte oft ein besonders hoher Turm. Solche Türme prägen noch heute das Bild vieler Burgen.',
    mc(
      'Was unterscheidet meist den Bergfried vom Wohnturm?',
      'Im Bergfried wohnte man gewöhnlich nicht',
      ['Der Bergfried war der Saal für große Feste', 'Der Bergfried war die Kirche der Burgleute', 'Der Bergfried war der Stall für die Pferde'],
      'Der Bergfried diente vor allem zum Schutz und zum Ausschauhalten. Ein Wohnturm war zum dauerhaften Wohnen eingerichtet.',
    ),
  ],
  [
    'bauteile',
    'Eine Burg bestand aus mehreren Teilen mit verschiedenen Aufgaben. Nicht jede Burg hatte alle davon.',
    match(
      'Ordne jedem Teil der Burg seine Aufgabe zu.',
      [
        ['Bergfried', 'Hoher Turm zum Ausschauhalten'],
        ['Palas', 'Saalbau für Empfänge und Feste'],
        ['Kemenate', 'Beheizbarer Raum oder Wohnbau'],
        ['Burggraben', 'Hindernis vor der Mauer'],
      ],
      'Raum für den Gottesdienst der Burgbewohner',
      'Der Bergfried überwachte das Land, im Palas wurde gefeiert, die Kemenate war heizbar, der Graben hielt Angreifer fern.',
    ),
  ],
  [
    'ausbildung',
    'Wer Ritter werden wollte, lernte über viele Jahre. Die Jungen dienten dabei an fremden Höfen.',
    sort(
      'Ordne die Ausbildung zum Ritter vom Anfang bis zum Ende.',
      ['Bis etwa sieben Jahre bei der Mutter leben', 'Als Page höfisches Benehmen lernen', 'Als Knappe Waffen und Pferde pflegen', 'Zum Ritter erhoben werden'],
      'Erst Page, mit etwa 14 Jahren Knappe, mit etwa 21 Jahren Ritter.',
    ),
  ],
  [
    'alter-zeit',
    'Die Ausbildung dauerte lange. Die Altersangaben sind Richtwerte, nicht für jeden gleich.',
    timeline({
      mode: 'duration',
      question: 'Erfundenes Beispiel: Ein Junge wird im Jahr 1200 mit 14 Jahren Knappe und im Jahr 1207 zum Ritter erhoben. Wie viele Jahre war er Knappe?',
      axis: { min: 1150, max: 1250, step: 1, tickStep: 20 },
      from: 1200,
      to: 1207,
      solution: '7 Jahre',
      explanation: '1207 minus 1200 sind 7 Jahre. Die Jahreszahlen sind ein erfundenes Beispiel.',
    }),
  ],
  [
    'tugenden',
    'Von einem Ritter erwartete man bestimmte Tugenden. Die Wirklichkeit entsprach dem Ideal oft nicht.',
    classify(
      'Ritterliches Ideal oder Verstoß dagegen?',
      ['Passt zum Ideal', 'Widerspricht dem Ideal'],
      [
        ['Sein Wort halten', 0],
        ['Schwache schützen', 0],
        ['Dem Herrn treu dienen', 0],
        ['Bauern ausplündern', 1],
        ['Unterwegs Kaufleute überfallen', 1],
        ['Einen Eid brechen', 1],
      ],
      'Treue, Schutz und Ehrlichkeit gehörten zum Ideal. Raub und Eidbruch widersprachen ihm, kamen aber vor.',
    ),
  ],
  [
    'walther-bild',
    'Walther von der Vogelweide dichtete um 1200. Die berühmte Malerei im Codex Manesse entstand erst rund hundert Jahre später.',
    source({
      mode: 'image',
      question: 'Eine Seite aus dem Codex Manesse zeigt den Dichter Walther von der Vogelweide. Deute die Einzelheiten.',
      source: { author: 'Codex Manesse', title: 'Walther von der Vogelweide', year: 1300, reference: 'um 1300–1340, Zürich', kind: 'original' },
      image: { src: '/history/ge-k6f-walther.jpg', alt: 'Ein Mann sitzt auf einem Hügel, stützt den Kopf auf die Hand; neben ihm Wappen, Helm, Schwert und ein leeres Schriftband', attribution: 'Codex Manesse, gemeinfrei, Wikimedia Commons', width: 960, height: 1459 },
      points: [
        { x: 26, y: 32, meaning: 'Erkennungszeichen des Dargestellten' },
        { x: 45, y: 49, meaning: 'Haltung eines Nachdenkenden' },
        { x: 65, y: 73, meaning: 'Hinweis auf die Welt der Ritter' },
        { x: 62, y: 50, meaning: 'Platz für Worte und Lieder' },
      ],
      solution: 'Wappen: Erkennungszeichen; Kopf in der Hand: Nachdenken; Schwert: Ritterwelt; Schriftband: Worte und Lieder',
      explanation: 'Wappen und Schwert verweisen auf die höfische Welt. Die Haltung und das Schriftband passen zu einem Dichter.',
    }),
  ],
  [
    'walther-quelle',
    'Der Codex Manesse sammelte Lieder vieler Dichter. Er entstand um 1300 in Zürich.',
    mc(
      'Der Codex Manesse zeigt ein Bild des Dichters Walther von der Vogelweide, der um 1200 lebte. Kann man daran sehen, wie er wirklich aussah?',
      'Nein, es wurde später gemalt und ist ein Idealbild',
      ['Ja, der Maler hat ihn selbst vor sich gesehen', 'Ja, es ist ein Foto aus seiner Lebenszeit', 'Nein, weil er nie gelebt und gedichtet hat'],
      'Das Bild entstand rund hundert Jahre nach seiner Zeit. Es zeigt eine Vorstellung vom Dichter.',
    ),
  ],
  [
    'minne',
    'An Höfen wurde oft gesungen und gedichtet. Die Lieder waren für ein Publikum bestimmt.',
    mc(
      'Worum ging es im Minnesang?',
      'Um die verehrende Liebe zu einer Dame',
      ['Um die Heldentaten längst verstorbener Könige', 'Um Gebete für die Verstorbenen der Familie', 'Um Klagen der Bauern über hohe Abgaben'],
      'Minnesänger besangen oft eine hochgestellte, unerreichbare Dame. Die Lieder waren Teil der höfischen Unterhaltung.',
    ),
  ],
  [
    'minne-urteil',
    'Ein Lied ist kein Tagebuch. Was darin „ich“ heißt, muss nicht wirklich erlebt worden sein.',
    source({
      mode: 'text',
      question: 'Ein Text über Minnesang: Was ist eine Tatsache, was eine Wertung?',
      source: example('Über Minnesang'),
      categories: ['Tatsache', 'Wertung'],
      segments: [
        { text: 'Minnelieder wurden an Höfen vorgetragen.', category: 'Tatsache' },
        { text: 'Es ist die schönste Kunst aller Zeiten.', category: 'Wertung' },
        { text: 'Viele Lieder sind in Handschriften erhalten.', category: 'Tatsache' },
        { text: 'Diese Lieder sind heute völlig langweilig.', category: 'Wertung' },
        { text: 'Nun zur nächsten Seite.' },
      ],
      solution: 'Tatsachen: Sätze 1 und 3; Wertungen: Sätze 2 und 4',
      explanation: 'Vortrag und Handschriften lassen sich prüfen. „Schönste“ und „völlig langweilig“ sind Urteile.',
    }),
  ],
  [
    'burgen-sachsen',
    'In Sachsen stehen bis heute viele Burgen und Festungen. Sie lagen oft an Flüssen oder auf Felsen.',
    map({
      mode: 'route',
      map: 'sachsen',
      question: 'Du fährst von der Festung Königstein die Elbe flussabwärts. Tippe die Orte in der Reihenfolge an, beginnend beim Königstein.',
      places: ['koenigstein', 'dresden', 'meissen', 'torgau', 'plauen', 'zwickau'],
      route: ['koenigstein', 'dresden', 'meissen', 'torgau'],
      solution: 'Königstein → Dresden → Meißen → Torgau',
      explanation: 'Die Elbe fließt vom Königstein über Dresden und Meißen nach Torgau. Plauen und Zwickau liegen nicht an der Elbe.',
    }),
  ],
  [
    'burg-funktion',
    'Burgen waren mehr als Wehrbauten. Von ihnen aus wurde auch Herrschaft ausgeübt. Viele lagen auf Höhen oder waren von Wasser umgeben.',
    classify(
      'Welche Aufgabe der Burg zeigt das Beispiel?',
      ['Schutz', 'Wohnen', 'Herrschaft'],
      [
        ['Angreifer stehen vor einem tiefen Graben', 0],
        ['Die Mauern sind sehr dick', 0],
        ['Die Familie isst am Herdfeuer', 1],
        ['In der Kemenate brennt ein Ofen', 1],
        ['Der Herr hält Gericht im Saal', 2],
        ['Bauern bringen ihre Abgaben zur Burg', 2],
      ],
      'Burgen schützten, boten Wohnraum und waren Zentrum der Herrschaft.',
    ),
  ],
  [
    'turnier',
    'Turniere waren Kampfspiele vor Zuschauern. Sie dienten dem Üben und dem Ansehen.',
    multi(
      'Was brachte ein Turnier einem Ritter? Wähle zwei.',
      ['Übung im Umgang mit Waffen und Pferd', 'Ansehen und vielleicht Preise'],
      ['Ein Amt als Bischof der Stadt', 'Die Mitgliedschaft in der Hanse', 'Die Freiheit von jedem Dienst'],
      'Turniere schulten den Kampf und machten den Ritter bekannt.',
    ),
  ],
  [
    'niedergang',
    'Ab dem Spätmittelalter änderte sich die Kriegführung. Ritterheere verloren an Gewicht.',
    cause(
      'Ordne jeder Veränderung ihre Folge zu.',
      [
        ['Fußtruppen stehen dicht mit langen Spießen', 'Reiter kommen beim Ansturm schwer durch'],
        ['Bogen und Armbrust schießen weit und kräftig', 'Gegner treffen Ritter schon aus der Ferne'],
        ['Herrscher bezahlen Söldner', 'Ritterdienst wird weniger gebraucht'],
        ['Manche Ritter verarmen', 'Einige werden Raubritter'],
      ],
      'Neue Waffen und bezahlte Truppen schwächten das Rittertum.',
    ),
  ],
  [
    'zeitleiste',
    'Rittertum und Burgen haben eine lange Geschichte. Die Blütezeit lag im Hochmittelalter.',
    timeline({
      mode: 'place',
      question: 'Lege die Ereignisse auf den Zeitstrahl.',
      axis: { min: 1100, max: 1500, step: 1, tickStep: 100 },
      events: [
        { label: 'Walther von der Vogelweide dichtet', year: 1200, tolerance: 30 },
        { label: 'Malerei im Codex Manesse entsteht', year: 1310, tolerance: 30 },
        { label: 'Burg Kriebstein erstmals erwähnt', year: 1384, tolerance: 30 },
      ],
      solution: 'um 1200 Walther, um 1300 Codex Manesse, 1384 Kriebstein',
      explanation: 'Zuerst dichtete Walther, rund hundert Jahre später wurde gemalt, 1384 erscheint Kriebstein in einer Urkunde.',
    }),
  ],
])

// ---------------------------------------------------------------------------
// Christlicher Alltag: Pfarrkirche, Festkalender, Jenseits, Stiftungen
// ---------------------------------------------------------------------------
const FROEMMIGKEIT = topic('froemmigkeit', 'Kirchenjahr', [
  [
    'kirchenjahr',
    'Das Kirchenjahr gliederte das Leben in Stadt und Land. Es beginnt nicht am 1. Januar.',
    sort(
      'Ordne die Zeiten des Kirchenjahres, beginnend mit dem ersten.',
      ['Advent', 'Weihnachten', 'Fastenzeit', 'Ostern', 'Pfingsten'],
      'Advent, Weihnachten, Fastenzeit, Ostern und Pfingsten.',
    ),
  ],
  [
    'fasten',
    'Die Fastenzeit vor Ostern dauert etwa vierzig Tage. Die Sonntage werden dabei nicht als Fasttage gezählt.',
    mc(
      'Was tat man in der Fastenzeit vor Ostern?',
      'Man verzichtete auf bestimmte Speisen',
      ['Man feierte täglich große Turniere', 'Man durfte vierzig Tage lang nicht arbeiten', 'Man wählte einen neuen Pfarrer'],
      'Fasten hieß, sich beim Essen einzuschränken und sich auf Ostern vorzubereiten.',
    ),
  ],
  [
    'beichte',
    'Das Vierte Laterankonzil im Jahr 1215 war eine große Versammlung der Kirche. Dort wurden Regeln für alle Gläubigen beschlossen.',
    source({
      mode: 'evidence',
      question: 'Tippe die zwei Teile an, die eine Pflicht nennen.',
      statement: 'Alle Gläubigen hatten feste Pflichten.',
      source: { author: 'Viertes Laterankonzil', title: 'Canon 21', year: 1215, reference: 'sinngemäß und gekürzt, eigene Übertragung', kind: 'translation' },
      segments: [
        { text: 'Jeder Christ, der alt genug ist, um zu unterscheiden,' },
        { text: 'soll wenigstens einmal im Jahr beichten', evidence: true },
        { text: 'und wenigstens zu Ostern die Kommunion empfangen.', evidence: true },
      ],
      solution: 'einmal jährlich beichten und zu Ostern zur Kommunion',
      explanation: 'Die Kirche verlangte die jährliche Beichte und die Osterkommunion.',
    }),
  ],
  [
    'sakramente',
    'Wichtige Stationen des Lebens waren mit der Kirche verbunden. Die Handlungen der Kirche dabei heißen oft Sakramente.',
    match(
      'Ordne jedem Ereignis im Leben die kirchliche Handlung zu.',
      [
        ['Ein Kind wird geboren', 'Taufe'],
        ['Zwei Menschen heiraten', 'Trauung'],
        ['Jemand bekennt seine Sünden', 'Beichte'],
        ['Jemand ist sterbenskrank', 'Krankensalbung (Letzte Ölung)'],
      ],
      'Schwertleite',
      'Taufe, Trauung, Beichte und Krankensalbung begleiteten das Leben. Die Schwertleite gehört zum Rittertum.',
    ),
  ],
  [
    'jenseits',
    'Viele Menschen dachten oft an den Tod und an das Leben danach. Das prägte ihr Handeln.',
    cause(
      'Ordne jedem Gedanken eine Handlung zu.',
      [
        ['Ich habe Unrecht getan und will Vergebung', 'Er bereut seine Tat und beichtet'],
        ['Nach meinem Tod sollen Priester für mich beten', 'Er stiftet Geld für Messen'],
        ['Die Hungernden vor der Kirche sollen essen können', 'Er gibt Almosen'],
        ['Ich will am Grab eines Heiligen beten', 'Er macht sich auf eine Wallfahrt'],
      ],
      'Der Glaube an das Jenseits führte zu ganz konkreten Handlungen.',
    ),
  ],
  [
    'stiftung',
    'Wer viel besaß, konnte der Kirche etwas schenken. Dafür erwartete er Gebete. Viele Menschen sorgten sich um ihr Seelenheil nach dem Tod.',
    source({
      mode: 'text',
      question: 'Eine erfundene Stiftungsurkunde: Was ist die Gabe, was die Gegenleistung?',
      source: example('Stiftung einer Bürgerin'),
      categories: ['Gabe', 'Gegenleistung'],
      segments: [
        { text: 'Ich, Grete, schenke der Kirche einen Acker.', category: 'Gabe' },
        { text: 'Dafür soll man jedes Jahr für meine Seele eine Messe halten.', category: 'Gegenleistung' },
        { text: 'Außerdem gebe ich drei Pfund Wachs für die Kerzen.', category: 'Gabe' },
        { text: 'Die Priester sollen mich im Gebet nennen.', category: 'Gegenleistung' },
        { text: 'Geschrieben im Frühling.' },
      ],
      solution: 'Gaben: Sätze 1 und 3; Gegenleistungen: Sätze 2 und 4',
      explanation: 'Stiftungen verbanden eine Gabe mit der Bitte um Gebet.',
    }),
  ],
  [
    'pfarrkirche',
    'In jedem Dorf und in jedem Stadtviertel hatte man gewöhnlich eine zuständige Kirche. Sie hieß Pfarrkirche.',
    multi(
      'Was fand in der Pfarrkirche statt? Wähle zwei.',
      ['Sonntagsgottesdienst der Gemeinde', 'Taufen der Kinder aus der Gemeinde'],
      ['Kaiserwahlen der Kurfürsten', 'Turniere der Ritter', 'Versammlungen aller Städte der Hanse'],
      'Die Pfarrkirche war der Ort für Gottesdienst und wichtige Lebensstationen.',
    ),
  ],
  [
    'glocken',
    'Uhren hatte kaum jemand. Zeichen aus der Kirche halfen beim Einteilen des Tages.',
    mc(
      'Woran erkannten viele Menschen die Zeit am Tag?',
      'Am Läuten der Kirchenglocken',
      ['Am Ruf des Grundherrn auf jedem Hof', 'An Kalendern, die in jedem Haus hingen', 'An den Trommeln der Zünfte am Markt'],
      'Glocken riefen zu Gebet und Gottesdienst und gliederten so den Tag.',
    ),
  ],
  [
    'ablass',
    'Ein Ablass war nach der Lehre der Kirche ein Erlass von Strafen für Sünden. Später wurde er auch gegen Geld vergeben und heftig kritisiert.',
    classify(
      'Was gehörte zu Buße und guten Werken, was nicht?',
      ['Buße und gute Werke', 'Gehört nicht dazu'],
      [
        ['Nach einem Unrecht Reue zeigen', 0],
        ['Armen Brot geben', 0],
        ['Zu einem Heiligengrab pilgern', 0],
        ['Ein Turnier gewinnen', 1],
        ['Eine Zunftprüfung bestehen', 1],
        ['Den Marktzoll kassieren', 1],
      ],
      'Reue, Almosen und Wallfahrt galten als fromm. Turnier, Zunftprüfung und Zoll haben damit nichts zu tun.',
    ),
  ],
  [
    'wallfahrt',
    'Gläubige reisten zu Orten, an denen Heilige verehrt wurden. Die Reise war anstrengend und oft gefährlich.',
    map({
      mode: 'route',
      map: 'europa',
      question: 'Ein erfundener Pilger geht von Leipzig zu den Gräbern der Apostel Petrus und Paulus. Unterwegs kommt er durch Nürnberg und durch Augsburg. Tippe die Orte in der Reihenfolge seiner Reise an.',
      places: ['leipzig', 'nuernberg', 'augsburg', 'rom', 'paris', 'wien'],
      route: ['leipzig', 'nuernberg', 'augsburg', 'rom'],
      solution: 'Leipzig → Nürnberg → Augsburg → Rom',
      explanation: 'Rom war ein wichtiges Ziel für Pilger, weil dort die Apostel Petrus und Paulus verehrt werden.',
    }),
  ],
  [
    'lebenszeit',
    'Feste und Fasten wiederholen sich jedes Jahr. Einzelne Beschlüsse der Kirche haben dagegen ein festes Datum.',
    timeline({
      mode: 'place',
      question: 'Lege die Ereignisse auf den Zeitstrahl.',
      axis: { min: 1000, max: 1600, step: 1, tickStep: 100 },
      events: [
        { label: 'Viertes Laterankonzil', year: 1215, tolerance: 30 },
        { label: 'Universität Leipzig wird gegründet', year: 1409, tolerance: 30 },
        { label: 'Luther kritisiert den Ablasshandel', year: 1517, tolerance: 30 },
      ],
      solution: '1215 Konzil, 1409 Universität Leipzig, 1517 Luthers Kritik',
      explanation: 'Das Konzil liegt drei Jahrhunderte vor Luthers Kritik am Ablasshandel.',
    }),
  ],
  [
    'weltgericht',
    'Über vielen Kirchentüren oder an Kirchenwänden sah man das Jüngste Gericht. Die Bilder sollten auch Menschen erreichen, die nicht lesen konnten.',
    source({
      mode: 'evidence',
      question: 'Tippe die zwei Sätze an, die zeigen: Das Bild sollte zu einem guten Leben mahnen.',
      statement: 'Das Bild soll ermahnen.',
      source: example('Eine Frau erzählt von einem Kirchenbild'),
      segments: [
        { text: 'Das Bild hängt links neben der Kirchentür.' },
        { text: 'Es ist in Rot, Blau und Gold gemalt.' },
        { text: 'Der Pfarrer zeigt darauf und ruft: Ändert euer Leben!', evidence: true },
        { text: 'Seit ich es sah, gebe ich den Armen mehr als früher.', evidence: true },
        { text: 'Das Dach der Kirche tropft leider.' },
      ],
      solution: 'die Mahnung des Pfarrers und die eigene Änderung',
      explanation: 'Die Mahnung und die neue Handlung zeigen: Das Bild sollte das Leben beeinflussen.',
    }),
  ],
  [
    'fest-arbeit',
    'Viele Feste bedeuteten auch arbeitsfreie Tage. Arbeit und Feiern wechselten sich ab.',
    pie({
      question: 'Ein erfundenes Jahr hat 360 Tage: 270 Arbeitstage und 90 Sonn- und Feiertage. Verteile die Anteile.',
      categories: ['Arbeitstage', 'Sonn/Feiertage'],
      percents: [75, 25],
      snapPercent: 5,
      visualContent: table(['Art der Tage (erfunden)', 'Anzahl'], [['Arbeitstage', '270'], ['Sonn- und Feiertage', '90']]),
      solution: 'Arbeitstage 75 %, Sonn- und Feiertage 25 %',
      explanation: '90 von 360 Tagen sind ein Viertel. Die Zahlen sind erfunden.',
    }),
  ],
  [
    'kirche-helfen',
    'Spitäler wurden oft durch Stiftungen bezahlt. Häufig gehörte eine eigene Kapelle dazu.',
    mc(
      'Was war ein Spital im Mittelalter?',
      'Ein Haus für Kranke, Alte und Arme',
      ['Ein Gästehaus nur für reiche Kaufleute', 'Eine Schreibschule nur für junge Mönche', 'Ein Lager für die Abgaben an die Kirche'],
      'Spitäler pflegten und versorgten Menschen, die sich selbst nicht helfen konnten.',
    ),
  ],
  [
    'heilige',
    'Heilige galten als Vorbilder und Fürsprecher bei Gott. Städte und Zünfte verehrten eigene Schutzheilige.',
    mc(
      'Wozu hatten viele Zünfte einen eigenen Schutzheiligen?',
      'Sie baten ihn um Beistand und feierten ihn gemeinsam',
      ['Er bezahlte ihnen die Abgaben an den Grundherrn', 'Er durfte die Preise jeder Werkstatt festlegen', 'Er ersetzte den Meister bei der Lehre'],
      'Schutzheilige verbanden Glauben und Gemeinschaft. Auch die Zunft feierte ihr Fest.',
    ),
  ],
])

// ---------------------------------------------------------------------------
// Klöster: Regel, Tageslauf, Anlage, Orden
// ---------------------------------------------------------------------------
const KLOESTER = topic('kloester', 'Kloster', [
  [
    'regel48',
    'Benedikt von Nursia schrieb im 6. Jahrhundert eine Regel für Mönche. Viele Klöster richteten sich danach.',
    source({
      mode: 'evidence',
      question: 'Tippe den Teil an, der zeigt: Mönche sollen körperlich arbeiten.',
      statement: 'Handarbeit gehört zum Klosterleben.',
      source: { author: 'Benedikt von Nursia', title: 'Regel, Kapitel 48', year: 540, reference: '6. Jahrhundert, gekürzt, eigene Übersetzung', kind: 'translation' },
      segments: [
        { text: 'Müßiggang ist der Feind der Seele,' },
        { text: 'darum sollen die Brüder zu festen Zeiten mit den Händen arbeiten', evidence: true },
        { text: 'und zu festen Zeiten in heiligen Schriften lesen.' },
      ],
      solution: 'die Brüder sollen mit den Händen arbeiten',
      explanation: 'Die Regel verbindet Arbeit mit Lesen und Gebet.',
    }),
  ],
  [
    'ora-labora',
    '„Bete und arbeite“ (lateinisch „ora et labora“) ist ein bekannter Wahlspruch. Benedikts Regel verlangt sowohl das Gebet als auch die Arbeit.',
    mc(
      'Was ist richtig über die Formel „ora et labora“?',
      'Sie ist eine spätere Zusammenfassung der Regel',
      ['Sie ist der erste Satz der Regel Benedikts', 'Sie stammt aus dem Lehnsrecht der Ritter', 'Sie ist der Wahlspruch der Kurfürsten'],
      'Die Formel beschreibt das Klosterleben gut, ist aber jünger als die Regel.',
    ),
  ],
  [
    'gaeste',
    'Klöster nahmen auch Fremde auf. Die Regel spricht davon, wie man mit ihnen umgehen soll.',
    source({
      mode: 'evidence',
      question: 'Tippe den Teil an, der begründet, warum Gäste gut behandelt werden.',
      statement: 'Gäste sollen wie Christus aufgenommen werden.',
      source: { author: 'Benedikt von Nursia', title: 'Regel, Kapitel 53', year: 540, reference: '6. Jahrhundert, gekürzt, eigene Übersetzung', kind: 'translation' },
      segments: [
        { text: 'Alle ankommenden Gäste' },
        { text: 'soll man wie Christus aufnehmen,' },
        { text: 'denn er wird sagen: Ich war fremd, und ihr habt mich aufgenommen.', evidence: true },
      ],
      solution: 'der Satz mit „denn er wird sagen“',
      explanation: 'Die Begründung ist der Glaube: In den Fremden soll man Christus sehen.',
    }),
  ],
  [
    'klosterplan',
    'Der St. Galler Klosterplan ist ein Entwurf aus dem 9. Jahrhundert. Er wurde so vermutlich nie gebaut, zeigt aber, was zu einem Kloster gehören sollte.',
    () =>
      imageLabelSlotsTask({
        question:
          'Beschrifte den Klosterplan. Hilfen: Die Kirche ist das größte Gebäude. Der Kreuzgang ist ein Hof mit Wegen ringsum. Der Speisesaal liegt am Kreuzgang gegenüber der Kirche, die Küche schließt an ihn an.',
        imageSrc: '/history/ge-k6f-klosterplan.jpg',
        imageAlt: 'Grundriss eines Klosters mit Gebäuden, die nur mit Buchstaben bezeichnet sind',
        attribution: 'St. Galler Klosterplan (Umzeichnung), gemeinfrei, Wikimedia Commons',
        items: [{ label: 'Kirche' }, { label: 'Kreuzgang' }, { label: 'Speisesaal' }, { label: 'Küche' }],
        slots: [
          { id: 's0', x: 12, y: 45, targetX: 33, targetY: 45 },
          { id: 's1', x: 86, y: 14, targetX: 56, targetY: 43 },
          { id: 's2', x: 86, y: 31, targetX: 68, targetY: 46 },
          { id: 's3', x: 86, y: 70, targetX: 69, targetY: 57 },
        ],
        correctSlots: [0, 1, 2, 3],
        solution: 'Kirche, Kreuzgang, Speisesaal, Küche',
        explanation: 'Die Kirche steht in der Mitte des Plans, daneben der Kreuzgang mit Speisesaal und Küche.',
      }),
  ],
  [
    'klosterplan-urteil',
    'Pläne zeigen oft Wünsche und Vorbilder. Was tatsächlich gebaut wurde, erfährt man auch durch Ausgrabungen.',
    mc(
      'Wofür ist der St. Galler Klosterplan eine gute Quelle?',
      'Für Vorstellungen davon, was zu einem Kloster gehört',
      ['Dafür, wie jedes Kloster Europas wirklich aussah', 'Dafür, wie eine Stadt der Hanse gebaut war', 'Dafür, wie viele Mönche in Europa lebten'],
      'Der Plan zeigt eine Idee. Sie wurde nicht genau so verwirklicht.',
    ),
  ],
  [
    'tageslauf',
    'Der Tag im Kloster war durch feste Gebetszeiten gegliedert. Dazwischen lagen Arbeit, Lesen und Essen.',
    sort(
      'Ordne die Gebetszeiten im Tageslauf. Hilfen: Laudes wird bei Tagesanbruch gebetet, „Sext“ meint die sechste Stunde ab etwa sechs Uhr, „Vesper“ heißt Abend, „Komplet“ heißt Abschluss.',
      ['Laudes', 'Sext', 'Vesper', 'Komplet'],
      'Laudes am Morgen, Sext mittags, Vesper abends, Komplet vor dem Schlafen.',
    ),
  ],
  [
    'orden',
    'Orden sind Gemeinschaften mit eigenen Regeln und Zielen. Die Zisterzienser wollten die Regel Benedikts besonders streng befolgen.',
    match(
      'Ordne jedem Begriff die passende Erklärung zu.',
      [
        ['Zisterzienser', 'Reformorden, der seit 1098 auf Handarbeit setzte'],
        ['Skriptorium', 'Schreibstube für Handschriften'],
        ['Abt oder Äbtissin', 'Leitung eines Klosters'],
        ['Grangie', 'Außenhof, den Laienbrüder bewirtschaften'],
      ],
      'Werkstatt, in der Bürger Zunftregeln beschließen',
      'Zisterzienser, Skriptorium, Abt und Grangie gehören zum Klosterwesen.',
    ),
  ],
  [
    'altzella-zahlen',
    'In Zisterzienserklöstern lebten Mönche und Laienbrüder. Die Laienbrüder übernahmen einen großen Teil der Landarbeit.',
    bars({
      question: 'Ein erfundenes Kloster hat 30 Mönche, 50 Laienbrüder und 5 Novizen. Zeichne die Balken.',
      categories: ['Mönche', 'Laienbrüder', 'Novizen'],
      data: [30, 50, 5],
      yMax: 60,
      step: 5,
      yLabel: 'Personen',
      solution: 'Mönche 30, Laienbrüder 50, Novizen 5',
      explanation: 'Die Zahlen sind erfunden. Laienbrüder arbeiteten vor allem auf den Außenhöfen.',
    }),
  ],
  [
    'altzella-zeit',
    'Klöster der Zisterzienser entstanden auch in Sachsen. Manche davon bestehen bis heute.',
    timeline({
      mode: 'place',
      question: 'Lege die Ereignisse auf den Zeitstrahl.',
      axis: { min: 1000, max: 1600, step: 1, tickStep: 100 },
      events: [
        { label: 'Cîteaux wird gegründet', year: 1098, tolerance: 25 },
        { label: 'Mönche ziehen in Altzella ein', year: 1175, tolerance: 25 },
        { label: 'Kloster Marienstern wird gegründet', year: 1248, tolerance: 25 },
        { label: 'Kloster Altzella wird aufgehoben', year: 1540, tolerance: 25 },
      ],
      solution: '1098, 1175, 1248, 1540',
      explanation: 'Cîteaux 1098, Altzella 1175, Marienstern 1248, Aufhebung Altzellas 1540.',
    }),
  ],
  [
    'marienstern',
    'Die Abtei St. Marienstern liegt in der Oberlausitz, wo viele Sorben leben. Dort sprechen noch heute viele Menschen Sorbisch.',
    mc(
      'Was ist an der Abtei St. Marienstern besonders?',
      'Dort leben bis heute durchgehend Nonnen',
      ['Sie war die erste Universität in Sachsen', 'Sie war ein Kontor der Hanse in der Lausitz', 'Sie ist seit Jahrhunderten eine Ruine'],
      'Marienstern wurde 1248 gegründet und besteht als Kloster der Zisterzienserinnen bis heute.',
    ),
  ],
  [
    'ausstrahlung',
    'Klöster wirkten weit über ihre Mauern hinaus. Sie besaßen Land, unterrichteten und pflegten Kranke.',
    cause(
      'Ordne jeder Tätigkeit ihre Wirkung zu.',
      [
        ['Mönche roden Wald und legen Höfe an', 'Neue Äcker und Siedlungen entstehen'],
        ['Im Skriptorium werden Bücher abgeschrieben', 'Altes Wissen bleibt erhalten'],
        ['Im Kloster unterrichtet man Kinder und Novizen', 'Mehr Menschen lernen lesen und schreiben'],
        ['Das Kloster hat viel Land', 'Viele Bauern sind vom Kloster abhängig'],
      ],
      'Klöster waren zugleich religiöse, wirtschaftliche und geistige Zentren.',
    ),
  ],
  [
    'geluebde',
    'Wer ins Kloster eintrat, legte Versprechen ab. Er oder sie ordnete das eigene Leben der Gemeinschaft unter.',
    multi(
      'Was gehört typischerweise zum Leben eines Mönches? Wähle zwei.',
      ['Gehorsam gegenüber dem Abt', 'Kein persönliches Eigentum'],
      ['Eigene Burg mit Knappen', 'Teilnahme an jedem Turnier', 'Handel auf eigene Rechnung'],
      'Gehorsam und Besitzlosigkeit gehörten zum Leben nach der Regel.',
    ),
  ],
  [
    'frauenkloster',
    'Nicht nur Männer lebten im Kloster. Für manche Frauen bot es Bildung und Ämter. Viele von ihnen stammten aus adligen Familien.',
    classify(
      'Was bot ein Frauenkloster, was nicht?',
      ['Möglich im Frauenkloster', 'Nicht möglich'],
      [
        ['Als Äbtissin eine Gemeinschaft leiten', 0],
        ['Lesen und Schreiben lernen', 0],
        ['Nach einer Regel beten und arbeiten', 0],
        ['Zum Kurfürsten gewählt werden', 1],
        ['Als Priesterin die Messe lesen', 1],
        ['Ritterin mit Schwertleite werden', 1],
      ],
      'Äbtissinnen hatten Leitungsaufgaben. Priester, Kurfürst oder Ritter konnten Frauen nicht werden.',
    ),
  ],
  [
    'bildung',
    'Bücher wurden vor dem Buchdruck mit der Hand geschrieben. Das dauerte lange und kostete viel.',
    mc(
      'Warum waren Bücher im Mittelalter besonders kostbar?',
      'Jedes wurde mühsam von Hand abgeschrieben',
      ['Nur der Papst durfte neue Bücher erlauben', 'Alle Bücher kamen mit Schiffen aus China', 'Jedes Kloster durfte nur ein Buch besitzen'],
      'Abschreiben war eine lange Arbeit, und auch das Material war teuer.',
    ),
  ],
  [
    'quelle-darstellung',
    'Über Klöster gibt es Zeugnisse aus der Zeit und spätere Bücher und Filme. Man muss sie unterscheiden.',
    classify(
      'Quelle aus der Zeit oder spätere Darstellung?',
      ['Quelle', 'Spätere Darstellung'],
      [
        ['Die Regel Benedikts', 0],
        ['Eine alte Schenkungsurkunde an ein Kloster', 0],
        ['Ein heutiges Sachbuch über Mönche', 1],
        ['Ein Film über ein Kloster', 1],
      ],
      'Regel und Urkunde stammen aus der Zeit, Buch und Film sind später entstanden.',
    ),
  ],
])

// ---------------------------------------------------------------------------
// Besiedlung Sachsens: Slawen, Mark Meißen, Ostsiedlung, Landesausbau bis um 1200
// ---------------------------------------------------------------------------
const BESIEDLUNG = topic('besiedlung', 'Ostsiedlung', [
  [
    'reihenfolge',
    'Menschen leben im Gebiet des heutigen Sachsen seit sehr langer Zeit. Mehrere Gruppen haben seine Geschichte geprägt.',
    sort(
      'Ordne vom frühesten zum spätesten Ereignis.',
      ['Sorbische Stämme siedeln zwischen Saale und Neiße', 'Heinrich I. lässt die Burg Meißen errichten', 'Die Mark Meißen wird an die Wettiner vergeben', 'Deutsche Siedler roden große Waldflächen im 12. Jahrhundert'],
      'Sorben seit etwa 600, Burg Meißen um 929, Wettiner 1089, großer Landesausbau im 12. Jahrhundert.',
    ),
  ],
  [
    'zeitstrahl',
    'Die Geschichte Meißens beginnt mit einer Burg. Später wurde daraus der Mittelpunkt eines Herrschaftsgebiets.',
    timeline({
      mode: 'place',
      question: 'Lege die Ereignisse auf den Zeitstrahl.',
      axis: { min: 800, max: 1300, step: 1, tickStep: 100 },
      events: [
        { label: 'Burg Meißen wird errichtet', year: 929, tolerance: 15 },
        { label: 'Bistum Meißen wird gegründet', year: 968, tolerance: 15 },
        { label: 'Die Wettiner erhalten die Mark', year: 1089, tolerance: 25 },
        { label: 'Silber wird bei Freiberg gefunden', year: 1168, tolerance: 25 },
      ],
      solution: 'um 929 Burg, 968 Bistum, 1089 Wettiner, um 1168 Silber',
      explanation: 'Burg um 929, Bistum 968, Wettiner 1089, Silberfunde um 1168.',
    }),
  ],
  [
    'orte-slawisch',
    'Viele Ortsnamen erzählen von früheren Bewohnern. Die Endungen -itz, -witz oder -ow kommen oft aus slawischen Sprachen.',
    classify(
      'Slawische Herkunft des Namens ist wahrscheinlich, oder eher deutscher Name aus der Siedlungszeit?',
      ['Eher slawisch', 'Eher deutsch'],
      [
        ['Ort, der auf -witz endet', 0],
        ['Ort, der auf -itz endet', 0],
        ['Ort, der auf -ow endet', 0],
        ['Ort, der auf -hain (gerodeter Wald) endet', 1],
        ['Ort, der auf -dorf endet', 1],
        ['Ort, der „Schönefeld“ heißt', 1],
      ],
      'Die Endungen sind Hinweise, kein Beweis für jeden einzelnen Ort.',
    ),
  ],
  [
    'sorben-heute',
    'Die Sorben gehören zu den westslawischen Völkern. Ihre Vorfahren siedelten schon vor der deutschen Ostsiedlung in der Gegend.',
    mc(
      'Was gilt heute für die Sorben?',
      'Sie sind eine anerkannte Minderheit mit eigener Sprache',
      ['Sie sind im Mittelalter vollständig ausgestorben', 'Sie kamen erst im 19. Jahrhundert nach Sachsen', 'Sie leben heute nur noch in Brandenburg'],
      'Sorben leben vor allem in der Lausitz. Ihre Sprache wird an Schulen gelehrt.',
    ),
  ],
  [
    'sorben-karte',
    'Heute leben die meisten Sorben in der Lausitz, in Sachsen und in Brandenburg. In Sachsen ist vor allem die Oberlausitz ihr Kerngebiet.',
    map({
      mode: 'select',
      names: true,
      map: 'sachsen',
      question: 'Tippe die Stadt an, die ein Mittelpunkt der Oberlausitz mit sorbischer Kultur ist.',
      places: ['bautzen', 'leipzig', 'plauen', 'chemnitz', 'torgau'],
      targets: ['bautzen'],
      solution: 'Bautzen',
      explanation: 'Bautzen liegt in der Oberlausitz. Dort gibt es zweisprachige Schilder.',
    }),
  ],
  [
    'gruende',
    'Vom 11. bis zum 13. Jahrhundert zogen viele Menschen in den Osten. Sie hatten unterschiedliche Gründe.',
    cause(
      'Ordne jeder Ursache ihre Folge zu.',
      [
        ['Im Westen leben immer mehr Menschen', 'Freies Ackerland wird dort knapp'],
        ['Ein Hof wird unter allen Söhnen geteilt', 'Jeder Erbe bekommt nur wenig Land'],
        ['Siedler erhalten einige abgabenfreie Jahre', 'Das Wagnis lohnt sich eher'],
        ['Landesherren wollen mehr Einnahmen', 'Sie werben Siedler an'],
      ],
      'Landknappheit, Versprechen und Interessen der Herren wirkten zusammen.',
    ),
  ],
  [
    'lokator',
    'Die Siedlungen wurden oft von Werbern organisiert. Man nennt sie Lokatoren. Sie handelten im Auftrag eines Grundherrn.',
    multi(
      'Was tat ein Lokator? Wähle zwei.',
      ['Siedler werben und Land verteilen', 'Später oft als Dorfrichter (Schulze) wirken'],
      ['Den Kaiser in Rom krönen', 'Die Regeln der Benediktiner schreiben', 'Schiffe der Hanse bauen lassen'],
      'Lokatoren organisierten die Gründung und hatten dafür Vorrechte.',
    ),
  ],
  [
    'dorf-bild',
    'Der Sachsenspiegel ist ein Rechtsbuch aus dem 13. Jahrhundert. Die Bilder zeigen, wie Recht und Siedlung zusammengehörten.',
    source({
      mode: 'image',
      question: 'Eine Dorfgründung aus dem Sachsenspiegel: Deute die Einzelheiten.',
      source: { author: 'Heidelberger Sachsenspiegel', title: 'Dorfgründung', year: 1300, reference: 'fol. 26v, um 1300', kind: 'original' },
      image: { src: '/history/ge-k6f-dorfgruendung.jpg', alt: 'Links zwei Männer mit einem Schriftstück, rechts Männer mit Äxten, Büschen und einem Holzgerüst', attribution: 'Unbekannt, gemeinfrei, Wikimedia Commons', width: 524, height: 300 },
      points: [
        { x: 25, y: 47, meaning: 'Urkunde hält Rechte und Pflichten fest' },
        { x: 56, y: 75, meaning: 'Siedler roden mit Äxten' },
        { x: 80, y: 22, meaning: 'Ein Haus wird gebaut' },
      ],
      distractors: ['Ein Turnier wird vorbereitet'],
      solution: 'Urkunde, Rodung, Hausbau',
      explanation: 'Links wird das Recht festgehalten, rechts wird gerodet und gebaut.',
    }),
  ],
  [
    'waldhufen',
    'Im Erzgebirge entstanden viele Waldhufendörfer. Jeder Hof bekam einen langen Streifen Land.',
    mc(
      'Wie sah ein Waldhufendorf aus?',
      'Höfe an einer Straße, dahinter lange Feldstreifen',
      ['Alle Häuser im Kreis um einen Turm', 'Eine Stadt mit hoher Mauer und vier Toren', 'Einzelne Höfe ohne jede Ordnung im Wald'],
      'Die Höfe standen in Reihen, oft an einem Bach, und die Streifen reichten bis an den Wald.',
    ),
  ],
  [
    'meissen-karte',
    'Burgen an Flüssen halfen, ein Gebiet zu beherrschen. Von dort aus ließen sich Wege und Übergänge überwachen.',
    map({
      mode: 'select',
      names: true,
      map: 'sachsen',
      question: 'Tippe den Ort an, an dem Heinrich I. um 929 eine Burg errichten ließ.',
      places: ['meissen', 'chemnitz', 'zwickau', 'zittau', 'plauen'],
      targets: ['meissen'],
      solution: 'Meißen an der Elbe',
      explanation: 'Die Burg Meißen an der Elbe wurde zum Mittelpunkt der Mark Meißen.',
    }),
  ],
  [
    'gegenseitig',
    'Die neuen Siedler kamen in ein bewohntes Land. Slawen und Deutsche lebten nebeneinander, stritten und lernten voneinander.',
    source({
      mode: 'text',
      question: 'Ein Schulbuchtext: Was ist eine Tatsache, was eine Wertung?',
      source: example('Über die Ostsiedlung'),
      categories: ['Tatsache', 'Wertung'],
      segments: [
        { text: 'Vor der Ostsiedlung lebten bereits Slawen in der Gegend.', category: 'Tatsache' },
        { text: 'Die neuen Dörfer waren die schönsten von allen.', category: 'Wertung' },
        { text: 'Viele slawische Ortsnamen blieben erhalten.', category: 'Tatsache' },
        { text: 'Es war ein ruhmreiches Zeitalter.', category: 'Wertung' },
        { text: 'Lies bitte weiter.' },
      ],
      solution: 'Tatsachen: Sätze 1 und 3; Wertungen: Sätze 2 und 4',
      explanation: 'Die Vorbewohner und die Namen lassen sich prüfen. „Die schönsten“ und „ruhmreich“ sind Urteile, die man nicht beweisen kann.',
    }),
  ],
  [
    'silber',
    'Um 1168 entdeckte man bei dem Dorf Christiansdorf Silber. Daraus wurde die Bergstadt Freiberg.',
    sort(
      'Ordne, was nach dem Silberfund geschah.',
      ['Silber wird gefunden', 'Bergleute strömen herbei', 'Eine Stadt entsteht', 'Das Freiberger Bergrecht wird aufgeschrieben'],
      'Fund, Zuzug, Stadt und um 1300 das aufgeschriebene Bergrecht.',
    ),
  ],
  [
    'klosterbeitrag',
    'Auch Klöster wirkten beim Landesausbau mit. Im Raum Meißen erhielt Altzella viel Land.',
    mc(
      'Wie halfen Zisterzienser beim Landesausbau?',
      'Sie bewirtschafteten eigene Höfe',
      ['Sie ließen ihr Land bewusst als Wald liegen', 'Sie verboten den Bauern neue Felder', 'Sie verkauften ihr ganzes Land sofort'],
      'Zisterzienser arbeiteten auf eigenen Außenhöfen und erschlossen Land.',
    ),
  ],
  [
    'anteile',
    'Wie viel Wald in Ackerland verwandelt wurde, unterschied sich von Ort zu Ort. Die Menschen brauchten beides.',
    pie({
      question: 'Ein erfundenes Rodungsdorf hat 40 Hufen: 30 werden beackert, 10 bleiben Wald. Zeige die Anteile.',
      categories: ['Äcker', 'Wald'],
      percents: [75, 25],
      snapPercent: 5,
      visualContent: table(['Fläche (erfunden)', 'Hufen'], [['Äcker', '30'], ['Wald', '10']]),
      solution: 'Äcker 75 %, Wald 25 %',
      explanation: '30 von 40 Hufen sind drei Viertel.',
    }),
  ],
  [
    'quellen',
    'Wie die Besiedlung ablief, erschließt man aus vielen Spuren. Jede Spur sagt nur einen Teil.',
    match(
      'Ordne jeder Spur zu, was sie verrät.',
      [
        ['Ortsnamen', 'Welche Sprache die Namengeber sprachen'],
        ['Flurkarten', 'Wie Höfe und Felder angeordnet sind'],
        ['Urkunden', 'Wer Land und Rechte vergab'],
        ['Ausgrabungen', 'Wie Häuser und Dinge aussahen'],
      ],
      'Welche Lieder die Siedler täglich sangen',
      'Namen, Karten, Urkunden und Funde ergänzen sich.',
    ),
  ],
])

// ---------------------------------------------------------------------------
// Weg zum Kurfürstentum: Wettiner, Kurfürstentum, Teilung
// ---------------------------------------------------------------------------
const KURFUERSTENTUM = topic('kurfuerstentum', 'Kurfürstentum Sachsen', [
  [
    'stufen',
    'Die Wettiner stiegen über Jahrhunderte auf. Mit der Kurwürde erreichten sie eine sehr hohe Stellung im Reich.',
    sort(
      'Ordne die Schritte der Wettiner vom ersten bis zum letzten.',
      ['Heinrich von Eilenburg wird Markgraf von Meißen', 'Heinrich der Erlauchte erwirbt Thüringen', 'Friedrich der Streitbare erhält die Kurwürde', 'Ernst und Albrecht teilen die Länder'],
      '1089 Mark Meißen, 1247 Thüringen, 1423 Kurwürde, 1485 Leipziger Teilung.',
    ),
  ],
  [
    'zeitstrahl',
    'Manche Jahreszahlen der sächsischen Geschichte liegen weit auseinander. Ein Zeitstrahl macht die Abstände sichtbar.',
    timeline({
      mode: 'place',
      question: 'Lege die Ereignisse auf den Zeitstrahl.',
      axis: { min: 1000, max: 1600, step: 1, tickStep: 100 },
      events: [
        { label: 'Wettiner erhalten die Mark Meißen', year: 1089, tolerance: 25 },
        { label: 'Friedrich I. wird Kurfürst', year: 1423, tolerance: 25 },
        { label: 'Leipziger Teilung', year: 1485, tolerance: 25 },
        { label: 'Kurwürde geht an Moritz', year: 1547, tolerance: 25 },
      ],
      solution: '1089, 1423, 1485, 1547',
      explanation: 'Mark 1089, Kurwürde 1423, Teilung 1485, Wechsel der Kurwürde 1547.',
    }),
  ],
  [
    'dauer',
    'Die Kurwürde blieb nach der Teilung zunächst bei einer der beiden Linien. Später ging sie auf die andere über.',
    timeline({
      mode: 'duration',
      question: 'Wie viele Jahre liegen zwischen der Leipziger Teilung (1485) und dem Wechsel der Kurwürde (1547)?',
      axis: { min: 1400, max: 1600, step: 1, tickStep: 50 },
      from: 1485,
      to: 1547,
      solution: '62 Jahre',
      explanation: '1547 minus 1485 sind 62 Jahre.',
    }),
  ],
  [
    'kurfuersten',
    'Die Goldene Bulle von 1356 legte fest, wer den König wählt. Es waren drei geistliche und vier weltliche Fürsten.',
    classify(
      'Geistlicher oder weltlicher Kurfürst?',
      ['Geistlich', 'Weltlich'],
      [
        ['Erzbischof von Mainz', 0],
        ['Erzbischof von Köln', 0],
        ['Erzbischof von Trier', 0],
        ['König von Böhmen', 1],
        ['Herzog von Sachsen', 1],
        ['Markgraf von Brandenburg', 1],
        ['Pfalzgraf bei Rhein', 1],
      ],
      'Drei Erzbischöfe und vier weltliche Fürsten wählten den König.',
    ),
  ],
  [
    'bulle',
    'Die Goldene Bulle ist ein wichtiges Gesetz des Heiligen Römischen Reiches. Ihr Name kommt vom goldenen Siegel.',
    source({
      mode: 'evidence',
      question: 'Tippe die zwei Sätze an, die zeigen, warum Kurländer nicht geteilt werden sollten.',
      statement: 'Jede Kurstimme soll es nur einmal geben.',
      source: example('Erklärung zur Goldenen Bulle'),
      segments: [
        { text: 'Die Kurländer sollen ungeteilt bleiben.' },
        { text: 'Würde man sie teilen, stritten mehrere um eine Stimme.', evidence: true },
        { text: 'Dann könnten zwei Könige gewählt werden.', evidence: true },
        { text: 'Die Urkunde trägt ein goldenes Siegel.' },
      ],
      solution: 'Streit um eine Stimme und Gefahr zweier Könige',
      explanation: 'Unteilbarkeit sollte Streit und Gegenkönige verhindern.',
    }),
  ],
  [
    'warum1423',
    '1422 starb der letzte Kurfürst von Sachsen-Wittenberg aus dem Haus der Askanier ohne männlichen Erben. König Sigismund entschied über die Nachfolge.',
    cause(
      'Ordne jeder Ursache ihre Folge zu.',
      [
        ['Die Wittenberger Linie der Askanier stirbt aus', 'Die Kurwürde wird frei'],
        ['Friedrich kämpft für den König gegen die Hussiten', 'Er empfiehlt sich als Nachfolger'],
        ['Die Wettiner erhalten die Kurwürde', 'Sie dürfen den König mitwählen'],
        ['Das Gebiet heißt nun Kurfürstentum Sachsen', 'Der Name Sachsen wandert nach Osten'],
      ],
      'Ein Aussterben, Dienste für den König und eine Belehnung führten zum Aufstieg.',
    ),
  ],
  [
    'name',
    'Der Name Sachsen meinte früher vor allem Gebiete weiter im Norden und Westen. Seine Bedeutung hat sich im Lauf der Jahrhunderte verändert.',
    mc(
      'Was bewirkte die Belehnung von 1423 für den Namen „Sachsen“?',
      'Er ging nach und nach auch auf Meißen über',
      ['Er verschwand aus allen Karten Europas', 'Er wurde an die Hanse verkauft', 'Er bezeichnete nur noch eine Stadt'],
      'Die Wettiner führten den angesehenen Titel und übertrugen den Namen auf ihre Länder.',
    ),
  ],
  [
    'teilung-bruder',
    'Die Brüder Ernst und Albrecht regierten zunächst gemeinsam. 1485 teilten sie ihre Länder.',
    match(
      'Ordne zu.',
      [
        ['Ernst', 'Ältere Linie, zunächst mit Kurwürde'],
        ['Albrecht', 'Jüngere Linie, durfte seinen Teil wählen'],
        ['Moritz', 'Albertiner, erhielt 1547 die Kurwürde'],
        ['Sigismund', 'König, der 1423 die Kurwürde vergab'],
      ],
      'Kaiser, der die Goldene Bulle 1356 erließ',
      'Ernst, Albrecht, Moritz und Sigismund spielen in der Geschichte der Kurwürde eine Rolle.',
    ),
  ],
  [
    'teilung-folge',
    'Die Leipziger Teilung wurde 1485 vertraglich vereinbart. Die Brüder Ernst und Albrecht gehörten beide zu den Wettinern.',
    mc(
      'Welche Folge hatte die Leipziger Teilung?',
      'Es entstanden zwei Linien: Ernestiner und Albertiner',
      ['Sachsen wurde sofort zu einem Königreich', 'Die Wettiner verloren alle ihre Länder', 'Die Kurwürde wurde für immer abgeschafft'],
      'Von den Brüdern stammen zwei Linien ab, die später auch gegeneinander Krieg führten.',
    ),
  ],
  [
    'linien',
    'Flüsse waren wichtige Verkehrswege. An ihnen lagen oft bedeutende Burgen und Städte.',
    map({
      mode: 'select',
      names: true,
      map: 'sachsen',
      question: 'Welche drei dieser Städte im heutigen Sachsen liegen an der Elbe? Tippe sie an.',
      places: ['meissen', 'dresden', 'torgau', 'plauen', 'zwickau', 'zittau'],
      targets: ['meissen', 'dresden', 'torgau'],
      solution: 'Meißen, Dresden, Torgau',
      explanation: 'Alle drei liegen an der Elbe. Plauen, Zwickau und Zittau nicht.',
    }),
  ],
  [
    'universitaet',
    '1409 verließen viele deutsche Gelehrte die Universität Prag. Ein Teil ging nach Leipzig.',
    sort(
      'Ordne, wie es zur Universität Leipzig kam.',
      ['In Prag gibt es Streit um die Stimmrechte', 'Deutsche Lehrer und Studenten verlassen Prag', 'Viele von ihnen kommen nach Leipzig', 'In Leipzig besteht eine neue Universität'],
      'Streit in Prag, Auszug, Ankunft in Leipzig und Gründung der Universität, alles im Jahr 1409.',
    ),
  ],
  [
    'gruende-auf',
    'Ein Fürstenhaus brauchte Geld, Land und Ansehen, um mächtig zu sein. Silber aus dem Erzgebirge war wichtig.',
    multi(
      'Was stärkte die Macht der Wettiner? Wähle zwei.',
      ['Einnahmen aus dem Silberbergbau', 'Der Erwerb neuer Gebiete wie Thüringen'],
      ['Ein Verbot aller Städte im Land', 'Der Verzicht auf jeden Titel', 'Die Abschaffung der Münzprägung'],
      'Silber und Gebietsgewinne machten das Haus reich und einflussreich.',
    ),
  ],
  [
    'geld',
    'Silberfunde und Städte brachten den Herrschern Geld. Damit konnten sie Heere und Bauten bezahlen.',
    bars({
      question: 'Erfundene Jahreseinnahmen eines Fürsten: 40 Gulden aus Zöllen, 60 aus Steuern, 100 aus Bergbau. Zeichne die Balken.',
      categories: ['Zölle', 'Steuern', 'Bergbau'],
      data: [40, 60, 100],
      yMax: 100,
      step: 10,
      yLabel: 'Gulden',
      solution: 'Zölle 40, Steuern 60, Bergbau 100',
      explanation: 'Die Zahlen sind erfunden. Sie zeigen, dass der Bergbau sehr ertragreich sein konnte.',
    }),
  ],
  [
    'mitwahl',
    'Nur wenige Fürsten im Reich trugen die Kurwürde. Sie wurde an festgelegte Gebiete gebunden und vererbt.',
    mc(
      'Warum war die Kurwürde für ein Fürstenhaus so begehrt?',
      'Wer mitwählt, hat Einfluss auf den König',
      ['Wer mitwählt, zahlt nie mehr Steuern', 'Wer mitwählt, wird selbst automatisch König', 'Wer mitwählt, darf das Reich verlassen'],
      'Wahlrecht bedeutete Rang und Mitsprache im Reich.',
    ),
  ],
  [
    'urteil',
    'Ein Land zu teilen, war unter Geschwistern nicht ungewöhnlich. Historiker bewerten die Leipziger Teilung unterschiedlich.',
    source({
      mode: 'text',
      question: 'Eine Darstellung zur Leipziger Teilung: Was ist eine Tatsache, was eine Wertung?',
      source: example('Über die Teilung'),
      categories: ['Tatsache', 'Wertung'],
      segments: [
        { text: '1485 teilten Ernst und Albrecht ihre Länder.', category: 'Tatsache' },
        { text: 'Das war eine riesige Dummheit.', category: 'Wertung' },
        { text: 'Die Kurwürde blieb zunächst bei Ernst.', category: 'Tatsache' },
        { text: 'Albrecht war eindeutig der sympathischere Bruder.', category: 'Wertung' },
        { text: 'Weiter im Text.' },
      ],
      solution: 'Tatsachen: Sätze 1 und 3; Wertungen: Sätze 2 und 4',
      explanation: 'Teilung und Kurwürde sind belegt. „Dummheit“ und „sympathischer“ sind Urteile.',
    }),
  ],
])

// ---------------------------------------------------------------------------
// Sächsisches Selbstverständnis: Erfinderland, Persönlichkeiten, Festkultur
// ---------------------------------------------------------------------------
const SELBSTVERSTAENDNIS = topic('selbstverstaendnis', 'Sachsen', [
  [
    'fuerstenzug-bild',
    'Der Fürstenzug in Dresden zeigt Herrscher aus dem Haus Wettin zu Pferd. Er wurde im 19. Jahrhundert geplant und 1904 bis 1907 auf Porzellanfliesen übertragen.',
    source({
      mode: 'image',
      question: 'Ein Ausschnitt aus dem Fürstenzug: Deute die Einzelheiten.',
      source: { author: 'Wilhelm Walther (Entwurf)', title: 'Fürstenzug, Konrad der Große', year: 1907, reference: 'Fliesenbild in Dresden', kind: 'original' },
      image: { src: '/history/ge-k6f-fuerstenzug.jpg', alt: 'Ein Reiter im langen Mantel auf einem Pferd, das ein Begleiter führt', attribution: 'Foto: Stefan Kühn, CC BY-SA 3.0, Wikimedia Commons', width: 1202, height: 1162 },
      points: [
        { x: 55, y: 25, meaning: 'Herrscher, würdevoll hoch zu Ross' },
        { x: 14, y: 45, meaning: 'Diener führt das Pferd am Zügel' },
        { x: 82, y: 12, meaning: 'Gemusterter Hintergrund aus Fliesen' },
      ],
      distractors: ['Bauer pflügt sein Feld'],
      solution: 'Herrscher, Diener, Fliesenhintergrund',
      explanation: 'Das Bild will die Wettiner groß und würdevoll darstellen.',
    }),
  ],
  [
    'fuerstenzug-quelle',
    'Das Bild zeigt unter anderem Konrad, der im 12. Jahrhundert Markgraf von Meißen war. Beim Prüfen eines Bildes fragt man immer, wer es gemacht hat und unter welchen Umständen.',
    mc(
      'Warum ist der Fürstenzug keine Quelle dafür, wie Konrad der Große aussah?',
      'Er entstand erst viel später',
      ['Er zeigt absichtlich nur erfundene Personen', 'Er stammt aus einem ganz anderen Land', 'Er nennt Konrad mit keinem Wort'],
      'Konrad lebte im 12. Jahrhundert, das Bild stammt aus dem 19. und 20. Jahrhundert.',
    ),
  ],
  [
    'fuerstenzug-zweck',
    'Herrscherhäuser nutzten Bilder und Feiern, um sich darzustellen. Der Fürstenzug an einer langen Wand in Dresden ist ein Beispiel dafür.',
    multi(
      'Was wollte das Herrscherhaus mit dem Fürstenzug wohl zeigen? Wähle zwei.',
      ['Die Wettiner regieren schon lange', 'Sie prägen die Geschichte Sachsens'],
      ['Alle Sachsen wählen ihre Fürsten selbst', 'Die Wettiner haben keine Vorfahren', 'Sachsen gehört zum antiken Rom'],
      'Ein langer Zug von Herrschern betont Alter und Kontinuität der Dynastie.',
    ),
  ],
  [
    'porzellan',
    'Europäisches Hartporzellan wurde um 1708 in Sachsen entwickelt. Vorher kam Porzellan vor allem aus China.',
    sort(
      'Ordne die Schritte der Porzellan-Geschichte.',
      ['Porzellan kommt teuer aus China', 'Böttger und Tschirnhaus entwickeln europäisches Porzellan', 'August der Starke gründet eine Manufaktur', 'Meißner Porzellan wird berühmt'],
      'Import, Erfindung um 1708, Manufaktur 1710, Weltruhm.',
    ),
  ],
  [
    'persoenlichkeiten',
    'Viele Menschen haben Sachsens Ruf geprägt. Sie arbeiteten in ganz verschiedenen Bereichen.',
    match(
      'Ordne jeder Person ihre Leistung zu.',
      [
        ['Adam Ries', 'Rechenbücher in deutscher Sprache'],
        ['Johann Friedrich Böttger', 'Europäisches Porzellan'],
        ['Gottfried Silbermann', 'Berühmte Orgeln'],
        ['Johann Sebastian Bach', 'Musik als Thomaskantor in Leipzig'],
      ],
      'Bau der Dresdner Frauenkirche',
      'Ries, Böttger, Silbermann und Bach stehen für Rechnen, Porzellan, Orgelbau und Musik.',
    ),
  ],
  [
    'erfindungen',
    'Sachsen wirbt gern damit, ein Land von Erfindern zu sein. Viele Erfindungen haben den Alltag verändert.',
    timeline({
      mode: 'place',
      question: 'Lege die Erfindungen und Ereignisse auf den Zeitstrahl.',
      axis: { min: 1600, max: 2000, step: 1, tickStep: 100 },
      events: [
        { label: 'Europäisches Porzellan', year: 1708, tolerance: 20 },
        { label: 'Eisenbahn Leipzig–Dresden', year: 1839, tolerance: 20 },
        { label: 'Kaffeefilter von Melitta Bentz', year: 1908, tolerance: 12 },
        { label: 'Spiegelreflexkamera Kine Exakta', year: 1936, tolerance: 12 },
      ],
      solution: '1708, 1839, 1908, 1936',
      explanation: 'Porzellan 1708, Eisenbahn 1839, Kaffeefilter 1908, Kamera 1936. Alle vier gehören zur Geschichte Sachsens.',
    }),
  ],
  [
    'feste',
    'Feste machen eine Gegend bekannt und verbinden Menschen. Einige sind sehr alt. Wann ein Fest zum ersten Mal belegt ist, verraten oft Urkunden.',
    mc(
      'Der Dresdner Striezelmarkt wird 1434 erstmals genannt. Was ist er?',
      'Ein Weihnachtsmarkt mit langer Tradition',
      ['Ein Turnier der sächsischen Ritter', 'Eine Versammlung der Kurfürsten', 'Ein Hafenfest der Hansestadt'],
      'Kurfürst Friedrich II. und sein Bruder Sigismund erlaubten den Markt 1434. Heute ist er einer der bekanntesten Weihnachtsmärkte.',
    ),
  ],
  [
    'bautradition',
    'August der Starke ließ Dresden prächtig ausbauen. Der Zwinger ist ein bekanntes Beispiel.',
    multi(
      'Wozu diente der Dresdner Zwinger zur Zeit Augusts des Starken? Wähle zwei.',
      ['Für Feste und Spiele des Hofes', 'Um die Macht des Herrn zu zeigen'],
      ['Als Kontor der Kaufleute aus Lübeck', 'Als Kloster der Zisterzienser', 'Als Silberbergwerk'],
      '1719 feierte man dort die Hochzeit des Kurprinzen.',
    ),
  ],
  [
    'koenig',
    'August der Starke war Kurfürst von Sachsen und seit 1697 auch König von Polen. Für diese Krone trat er zum katholischen Glauben über.',
    timeline({
      mode: 'duration',
      question: 'Wie viele Jahre liegen zwischen Augusts Krönung in Polen (1697) und der Gründung der Porzellanmanufaktur (1710)?',
      axis: { min: 1650, max: 1750, step: 1, tickStep: 20 },
      from: 1697,
      to: 1710,
      solution: '13 Jahre',
      explanation: '1710 minus 1697 sind 13 Jahre.',
    }),
  ],
  [
    'werbung',
    'Länder und Städte werben heute mit ihrer Geschichte. Nicht jeder Satz in einer Werbung ist eine Tatsache.',
    source({
      mode: 'text',
      question: 'Eine erfundene Werbeanzeige: Was lässt sich prüfen, was ist Werbung?',
      source: example('Anzeige für Sachsen'),
      categories: ['Prüfbar', 'Werbung'],
      segments: [
        { text: 'In Meißen wurde seit 1710 Porzellan hergestellt.', category: 'Prüfbar' },
        { text: 'Nirgends auf der Welt ist es schöner!', category: 'Werbung' },
        { text: 'Die Leipziger Universität wurde 1409 gegründet.', category: 'Prüfbar' },
        { text: 'Ein Erlebnis, das Sie nie vergessen!', category: 'Werbung' },
        { text: 'Besuchen Sie uns.' },
      ],
      solution: 'Prüfbar: Sätze 1 und 3; Werbung: Sätze 2 und 4',
      explanation: 'Jahreszahlen und Orte kann man nachschlagen. „Nirgends schöner“ und „nie vergessen“ sind Werbesprüche.',
    }),
  ],
  [
    'orte-karte',
    'Sachsens Städte sind für verschiedene Dinge bekannt. Man findet sie auf der Karte wieder.',
    map({
      mode: 'route',
      map: 'sachsen',
      question: 'Eine erfundene Klassenfahrt: Zuerst zur Messestadt, dann zur Porzellanstadt, zuletzt zur Residenzstadt an der Elbe. Tippe die Orte an.',
      places: ['leipzig', 'meissen', 'dresden', 'plauen', 'zittau', 'zwickau'],
      route: ['leipzig', 'meissen', 'dresden'],
      solution: 'Leipzig → Meißen → Dresden',
      explanation: 'Leipzig ist die Messestadt, Meißen die Porzellanstadt, Dresden die alte Residenz.',
    }),
  ],
  [
    'sehen-wissen',
    'Bei einem Bild unterscheidet man, was man sehen kann, und was man nur durch Nachforschen weiß. Beides ist wichtig.',
    classify(
      'Fürstenzug: Sieht man das im Bild, oder muss man es nachforschen?',
      ['Im Bild zu sehen', 'Nur durch Nachforschen'],
      [
        ['Menschen reiten auf Pferden', 0],
        ['Die Figuren tragen lange Mäntel und Hüte', 0],
        ['Der Entwurf stammt von Wilhelm Walther', 1],
        ['Die Fliesen kamen aus der Meißner Manufaktur', 1],
        ['Der Zug sollte zu einem Jubiläum passen', 1],
      ],
      'Reiter und Kleidung sieht man. Künstler, Herstellung und Anlass erfährt man erst durch Nachforschen.',
    ),
  ],
  [
    'identitaet',
    'Wenn Menschen sagen, was ihr Land ausmacht, wählen sie manches aus und lassen anderes weg. Solche Selbstbilder können sich im Lauf der Zeit ändern.',
    classify(
      'Womit zeigt Sachsen sich gern, und was gehört eher nicht dazu?',
      ['Oft Teil des sächsischen Selbstbildes', 'Gehört eher nicht dazu'],
      [
        ['Meißner Porzellan', 0],
        ['Erfindungen aus Sachsen', 0],
        ['Feste wie der Striezelmarkt', 0],
        ['Häfen an der Nordsee', 1],
        ['Gipfel der Alpen', 1],
        ['Weinberge am Rhein', 1],
      ],
      'Selbstbilder wählen Dinge aus, die zur eigenen Gegend passen.',
    ),
  ],
  [
    'messe-leipzig',
    'Leipzig ist seit Jahrhunderten eine Stadt der Messen. Kaufleute trafen sich dort regelmäßig.',
    cause(
      'Ordne jeder Ursache ihre Folge zu.',
      [
        ['Viele Kaufleute treffen sich zur Messe', 'Neue Waren und Ideen kommen ins Land'],
        ['In Leipzig werden viele Bücher gedruckt', 'Die Stadt wird als Buchstadt bekannt'],
        ['Eine Eisenbahn verbindet Leipzig und Dresden', 'Menschen und Güter reisen schneller'],
        ['Meißner Porzellan wird berühmt', 'Sachsen gewinnt Ansehen in Europa'],
      ],
      'Handel, Verkehr und Handwerk prägten den Ruf Sachsens.',
    ),
  ],
])

export const GESCHICHTE_6_NEU_F_GENERATORS: Record<string, Topic['generate']> = {
  'ge-k6-lb2-alltag-staende__neu': STAENDE,
  'ge-k6-lb2-staedte__neu': STAEDTE,
  'ge-k6-lb2-burg-ritter__neu': BURG,
  'ge-k6-lb2-alltag-froemmigkeit__neu': FROEMMIGKEIT,
  'ge-k6-lb2-kloester__neu': KLOESTER,
  'ge-k6-lbw-besiedlung__neu': BESIEDLUNG,
  'ge-k6-lbw-kurfuerstentum__neu': KURFUERSTENTUM,
  'ge-k6-lbw-selbstverstaendnis__neu': SELBSTVERSTAENDNIS,
}
