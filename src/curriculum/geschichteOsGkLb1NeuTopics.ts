/**
 * Geschichte Oberstufe, Grundkurs 11/12, LB1 „Moderne Gesellschaft in Wirtschaft und Politik“ (Paket OS P1),
 * dazu die Wahlbereiche „Nation“ und „Mythen“: Neu-Kopien zu den Themen mit eigener Bank und Füllung der leeren Themen.
 * Die Originale bleiben unverändert. Belege: docs/lehrplan-mapping/geschichte-belege-os1.md.
 */
import type { Rng } from '../lib/rng'
import { bioFw, classifySlotsTask, matchTermsTask, shuffleChoices, sortChronologyTask } from './biologieHelpers'
import { constitutionTask, type ConstitutionTaskInput } from './constitutionTaskHelpers'
import { sourceAnalysisTask, type SourceAnalysisTaskInput } from './sourceAnalysisTaskHelpers'
import {
  barChartTask,
  causeEffectTask,
  choicePickTask,
  multiSelectTask,
  pieChartTask,
  curveDrawTask,
  textTask,
} from './taskHelpers'
import { historyMapTask, type HistoryMapTaskInput } from './historyMapTaskHelpers'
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
    const dedupeKey = `ge:gk:os1:${name}:${key}`
    const facts = fact ? [fact].flat().map((f) => `ge:gk:os1:fakt:${f}`) : []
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

const bars = (input: Parameters<typeof barChartTask>[0]): Build => () => barChartTask(input)
const pie = (input: Parameters<typeof pieChartTask>[0]): Build => () => pieChartTask(input)
const timeline = (input: TimelineTaskInput): Build => () => timelineTask(input)
const source = (input: SourceAnalysisTaskInput): Build => () => sourceAnalysisTask(input)
const scheme = (input: ConstitutionTaskInput): Build => () => constitutionTask(input)
const map = (input: HistoryMapTaskInput): Build => () => historyMapTask(input)
const curve = (input: Parameters<typeof curveDrawTask>[0]): Build => () => curveDrawTask(input)

/** Selbst geschriebene Texte sind immer als erfunden gekennzeichnet. */
const example = (title: string) => ({
  author: 'TaskTrophy',
  title: `${title} (erfunden)`,
  year: 2026,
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


const manifest = original('Karl Marx und Friedrich Engels', 'Manifest der Kommunistischen Partei', 1848, 'Abschnitt I, Auszüge')
const wrv = original('Weimarer Nationalversammlung', 'Verfassung des Deutschen Reichs', 1919, 'Art. 151, 157, 159')

// ---------------------------------------------------------------------------
// 1 Moderne Gesellschaft – Überblick: nur Verknüpfungen
// ---------------------------------------------------------------------------
const MODERNE = topic('moderne', 'Industrialisierung in Deutschland', [
  [
    'linien',
    'Wirtschaftliche und politische Veränderungen liefen im 19. Jahrhundert nicht im Gleichschritt. Manche Reformen kamen von Regierungen, andere wurden gegen sie erkämpft.',
    timeline({
      mode: 'place',
      question: 'Verbinde Wirtschaft und Politik in Deutschland zeitlich: Ordne die vier Wegmarken auf dem Zeitstrahl ein.',
      axis: { min: 1800, max: 1930, step: 1, tickStep: 20 },
      events: [
        { label: 'Preußen befreit die Bauern', year: 1807, tolerance: 4 },
        { label: 'Zollverein tritt in Kraft', year: 1834, tolerance: 4 },
        { label: 'Gründung des Kaiserreichs', year: 1871, tolerance: 4 },
        { label: 'Verfassung von Weimar', year: 1919, tolerance: 4 },
      ],
      solution: '1807 Oktoberedikt, 1834 Zollverein, 1871 Reichsgründung, 1919 Weimarer Verfassung',
      explanation: 'Die wirtschaftliche Öffnung (Bauernbefreiung, Zollverein) ging der nationalstaatlichen Einigung voraus. Eine demokratische Verfassung folgte erst nach weiteren Jahrzehnten.',
    }),
  ],
  [
    'manifest',
    'Das Manifest entstand kurz vor den Revolutionen von 1848. Seine Verfasser wollten die Gegenwart erklären und zugleich zum Handeln bewegen.',
    source({
      mode: 'text',
      question: 'Leitfrage: Welche Veränderungen schreiben Marx und Engels dem Bürgertum (der „Bourgeoisie“) zu? Markiere die Sätze nach Bereichen.',
      source: manifest,
      categories: ['alte Bindungen', 'Weltverflechtung', 'Stadt und Land'],
      segments: [
        { text: 'Die Bourgeoisie, wo sie zur Herrschaft gekommen, hat alle feudalen, patriarchalischen, idyllischen Verhältnisse zerstört.', category: 'alte Bindungen' },
        { text: 'Sie hat die buntscheckigen Feudalbande, die den Menschen an seinen natürlichen Vorgesetzten knüpften, unbarmherzig zerrissen und kein anderes Band zwischen Mensch und Mensch übriggelassen als das nackte Interesse, als die gefühllose „bare Zahlung“.', category: 'alte Bindungen' },
        { text: 'Das Bedürfnis nach einem stets ausgedehnteren Absatz für ihre Produkte jagt die Bourgeoisie über die ganze Erdkugel.', category: 'Weltverflechtung' },
        { text: 'An die Stelle der alten lokalen und nationalen Selbstgenügsamkeit und Abgeschlossenheit tritt ein allseitiger Verkehr, eine allseitige Abhängigkeit der Nationen voneinander.', category: 'Weltverflechtung' },
        { text: 'Die Bourgeoisie hat das Land der Herrschaft der Stadt unterworfen.', category: 'Stadt und Land' },
      ],
      solution: '1–2 alte Bindungen, 3–4 Weltverflechtung, 5 Stadt und Land',
      explanation: 'Die Verfasser beschreiben die Industriegesellschaft als Bruch mit ständischen Bindungen, als weltweiten Markt und als Übergewicht der Städte. Sie werten dabei scharf, was bei der Nutzung als Quelle zu beachten ist.',
    }),
  ],
  [
    'weimar-wirtschaft',
    'Die Verfassung von 1919 enthielt neben Staatsorganen und Grundrechten auch Artikel zum Wirtschaftsleben. Sie entstand nach Krieg und Revolution.',
    source({
      mode: 'evidence',
      question: 'Welche Sätze der Weimarer Verfassung (1919) belegen, dass wirtschaftliche Freiheit an ein soziales Ziel gebunden ist?',
      statement: 'Die Weimarer Verfassung schützt wirtschaftliche Freiheit, stellt sie aber unter ein soziales Ziel.',
      source: wrv,
      segments: [
        { text: 'Die Ordnung des Wirtschaftslebens muß den Grundsätzen der Gerechtigkeit mit dem Ziele der Gewährleistung eines menschenwürdigen Daseins für alle entsprechen.', evidence: true },
        { text: 'In diesen Grenzen ist die wirtschaftliche Freiheit des einzelnen zu sichern.', evidence: true },
        { text: 'Die Arbeitskraft steht unter dem besonderen Schutz des Reichs.' },
        { text: 'Das Reich schafft ein einheitliches Arbeitsrecht.' },
        { text: 'Die Vereinigungsfreiheit zur Wahrung und Förderung der Arbeits- und Wirtschaftsbedingungen ist für jedermann und für alle Berufe gewährleistet.' },
      ],
      solution: 'Sätze 1 und 2',
      explanation: 'Satz 1 nennt das soziale Ziel, Satz 2 sichert die Freiheit ausdrücklich nur „in diesen Grenzen“. Die übrigen Sätze regeln Arbeitsschutz und Koalitionen, sagen aber nichts über das Verhältnis von Freiheit und Ziel.',
    }),
  ],
  [
    'sektoren',
    'Die Berufszählungen des Kaiserreichs ordneten Erwerbstätige samt Angehörigen Wirtschaftsbereichen zu. So lässt sich der Umbau der Gesellschaft in Umrissen verfolgen.',
    bars({
      question: 'Anteile an der Bevölkerung laut Berufszählungen (Erwerbstätige mit Angehörigen, auf Fünfer gerundet): Landwirtschaft 1882: 40 %, 1907: 30 %. Industrie und Handwerk 1882: 35 %, 1907: 40 %. Baue das Diagramm.',
      categories: ['Agrar 1882', 'Agrar 1907', 'Gewerbe 1882', 'Gewerbe 1907'],
      data: [40, 30, 35, 40],
      yMax: 50,
      step: 5,
      yLabel: 'Prozent',
      solution: '40, 30, 35, 40 Prozent',
      explanation: 'Zwischen 1882 und 1907 kehrt sich das Verhältnis um: Das Gewerbe überholt die Landwirtschaft. Aussagegrenze: Gezählt sind auch Angehörige, die Werte sind stark gerundet und sagen nichts über Löhne oder Lebenslage.',
    }),
    'sektorwandel',
  ],
  [
    'wirkungskette',
    'Wirtschaftlicher Wandel wirkt auf die Politik meist über Zwischenschritte. Menschen ziehen um, neue Gruppen entstehen und stellen Forderungen.',
    cause(
      'Deutschland im 19. Jahrhundert: Ordne jeder Entwicklung in Wirtschaft, Gesellschaft oder Politik ihre Folge zu.',
      [
        ['Fabriken bündeln Arbeit an wenigen Orten', 'Städte wachsen durch Zuzug vom Land'],
        ['Lohnabhängige teilen Arbeits- und Wohnlage', 'Gewerkschaften und Arbeiterparteien entstehen'],
        ['Arbeiterparteien gewinnen Wählerstimmen', 'Der Staat reagiert mit Verboten und Versicherungen'],
        ['Kaufleute und Fabrikanten brauchen große Märkte', 'Die Forderung nach einheitlichem Recht und Zollgebiet wächst'],
      ],
      'Ökonomische Veränderungen erzeugen soziale Lagen, aus denen politische Forderungen entstehen. Der Staat antwortet darauf, was wiederum die Bewegungen prägt.',
    ),
  ],
  [
    'bereiche',
    'Wer Wandel beschreibt, sollte die Ebenen trennen. Wirtschaft, Gesellschaft und politische Ordnung hängen zusammen, ändern sich aber in eigenem Tempo.',
    classify(
      'Deutschland im 19. und frühen 20. Jahrhundert: Zu welcher Ebene gehört die Veränderung zuerst?',
      ['Wirtschaft', 'Gesellschaft', 'Politik'],
      [
        ['Maschinen ersetzen Handarbeit in der Spinnerei', 0],
        ['Aktiengesellschaften sammeln Kapital für Großbetriebe', 0],
        ['Ständische Unterschiede verlieren an Gewicht, Besitz und Beruf zählen mehr', 1],
        ['Fast jeder Zweite lebt nicht mehr an seinem Geburtsort', 1],
        ['Männer ab 25 wählen den Reichstag', 2],
        ['Frauen erhalten das Wahlrecht', 2],
      ],
      'Die Einordnung nennt den Schwerpunkt. Jede Veränderung wirkt in die anderen Ebenen hinein, etwa die Wanderung auf Arbeitsmarkt und Wahlen.',
    ),
  ],
  [
    'zaesuren',
    'Verfassungsgeschichte und Sozialgeschichte haben eigene Zäsuren. Ein Überblick legt beide nebeneinander.',
    sort(
      'Zäsuren in Deutschland zwischen 1848 und 1919: Ordne chronologisch (ältestes zuerst).',
      ['Das Manifest der Kommunistischen Partei erscheint', 'Das Deutsche Reich wird als Bundesstaat gegründet', 'Die Krankenversicherung der Arbeiter wird Gesetz', 'Frauen wählen zum ersten Mal eine Nationalversammlung'],
      '1848 Manifest, 1871 Reichsgründung, 1883 Krankenversicherung, 1919 Wahl zur Nationalversammlung. Soziale Sicherung und politische Gleichberechtigung kamen in getrennten Schritten.',
    ),
  ],
  [
    'begriffe',
    'Historische Fachbegriffe bündeln lange Vorgänge. Sie sind Werkzeuge der Forschung und keine Ereignisse mit festem Datum.',
    match(
      'Ordne jedem Konzept den passenden Befund aus dem Deutschen Reich (1871–1918) zu.',
      [
        ['Urbanisierung', 'Die Zahl der Großstädte steigt von 8 (1871) auf 48 (1910)'],
        ['Tertiarisierung', 'Handel, Verkehr und Dienste gewinnen Anteile an den Berufen'],
        ['Fundamentalpolitisierung', 'Wahlbeteiligung und Massenverbände erfassen breite Schichten'],
        ['Verrechtlichung', 'Ansprüche auf Versorgung werden in Gesetzen festgeschrieben'],
      ],
      'Die Eisenbahnen gehen nach und nach in Staatsbesitz über',
      'Jedes Konzept beschreibt eine Richtung des Wandels und braucht Befunde, die sie messbar machen.',
    ),
  ],
  [
    'fortschritt',
    'Ob Modernisierung Fortschritt war, ist eine Werturteilsfrage. Sie braucht einen offengelegten Maßstab und Befunde, die zu diesem Maßstab passen.',
    mc(
      'Maßstab: Schutz und Mitsprache für alle Erwachsenen. Befunde um 1900: Versicherungen für viele Arbeiter, Reichstagswahlrecht nur für Männer, Koalitionsfreiheit mit Schikanen. Welches Urteil ist gedeckt?',
      'Ein Teilfortschritt: mehr Sicherung, aber ungleiche und begrenzte Mitsprache',
      [
        'Ein voller Fortschritt: Mit der Versicherung waren Schutz und Mitsprache erreicht',
        'Gar kein Fortschritt: Ohne Frauenwahlrecht blieb die Lage aller Arbeiter unverändert',
        'Ein Rückschritt: Die Versicherungen nahmen den Arbeitern bisherige Wahlrechte',
      ],
      'Gemessen an Schutz und Mitsprache zeigen die Befunde Gewinne und Lücken zugleich. Die anderen Urteile übergehen jeweils einen Befund oder behaupten etwas, das nicht belegt ist.',
    ),
  ],
  [
    'ungleichzeitig',
    'Historiker sprechen von Ungleichzeitigkeit, wenn Bereiche einer Gesellschaft verschieden schnell modern werden. Für das Kaiserreich ist das ein häufig diskutierter Befund.',
    mc(
      'Um 1900 ist Deutschland in Chemie und Elektrotechnik führend, die Regierung hängt aber nicht vom Vertrauen des Reichstags ab. Was folgt daraus?',
      'Wirtschaftliche Modernität führt nicht von selbst zu parlamentarischer Regierung',
      [
        'Wirtschaftliche Modernität setzt voraus, dass zuvor das Parlament regiert',
        'Die Industrie war rückständig, weil sonst das Parlament regiert hätte',
        'Die starke Industrie wird die Regierung bald von selbst parlamentarisch machen',
      ],
      'Beide Befunde gelten gleichzeitig. Sie widerlegen die Annahme eines Automatismus, sagen aber nicht, dass Verfassung oder Wirtschaft unwichtig gewesen wären.',
    ),
  ],
  [
    'merkmale',
    'Merkmale einer modernen Gesellschaft werden oft im Vergleich zur ständischen Ordnung bestimmt. Entscheidend ist, was sich grundsätzlich verschob.',
    multi(
      'Welche Befunde aus Deutschland im 19. Jahrhundert sprechen für die Ablösung der ständischen Ordnung? Wähle alle passenden.',
      ['Berufe stehen unabhängig von der Herkunft rechtlich offen', 'Gleiches Recht vor Gericht ersetzt Sonderrechte nach Stand', 'Lohnarbeit auf Vertragsbasis verdrängt persönliche Abhängigkeit'],
      ['Zünfte entscheiden weiter allein, wer ein Handwerk ausüben darf', 'Der Gutsherr behält die Gerichtsbarkeit über seine Bauern'],
      'Freie Berufswahl, Rechtsgleichheit und Arbeitsvertrag lösen Bindungen an den Geburtsstand. Zunftzwang und Patrimonialgericht sind gerade ständische Reste.',
    ),
  ],
  [
    'organe1871',
    'Die Verfassung von 1871 verband Elemente, die aus verschiedenen Traditionen stammen. Ein Schema zeigt, woher die Organe ihre Stellung beziehen.',
    scheme({
      mode: 'classify',
      scheme: {
        title: 'Kaiserreich',
        year: '1871',
        boxes: [
          { id: 'kaiser', label: 'Kaiser', row: 0, col: 0 },
          { id: 'kanzler', label: 'Reichs-|kanzler', row: 1, col: 0 },
          { id: 'rat', label: 'Bundes-|rat', row: 0, col: 2 },
          { id: 'tag', label: 'Reichstag', row: 1, col: 2 },
          { id: 'volk', label: 'Männer ab 25', row: 2, col: 2, group: true },
        ],
        relations: [
          { from: 'kaiser', to: 'kanzler', kind: 'ernennt' },
          { from: 'volk', to: 'tag', kind: 'waehlt' },
        ],
      },
      categories: ['volksgewählt', 'monarchisch geprägt'],
      answers: { kaiser: 'monarchisch geprägt', kanzler: 'monarchisch geprägt', rat: 'monarchisch geprägt', tag: 'volksgewählt' },
      question: 'Reichsverfassung von 1871: Worauf stützt sich das jeweilige Organ? Ordne die vier Organe zu.',
      solution: 'Kaiser, Kanzler, Bundesrat monarchisch geprägt; Reichstag volksgewählt',
      explanation: 'Nur der Reichstag ging aus Volkswahl hervor. Der Bundesrat vertrat die Regierungen der überwiegend monarchischen Einzelstaaten, der Kanzler hing vom Kaiser ab.',
    }),
  ],
  [
    'schuelertext',
    'Ein Urteil über langfristigen Wandel muss Befund, Erklärung und Verallgemeinerung auseinanderhalten. Gerade die Verallgemeinerung ist angreifbar.',
    source({
      mode: 'text',
      question: 'Prüfe den erfundenen Schülertext: Wo steht ein Befund, wo eine Erklärung, wo eine zu weite Verallgemeinerung?',
      source: example('Kurs-Essay zur modernen Gesellschaft'),
      categories: ['Befund', 'Erklärung', 'zu weit'],
      segments: [
        { text: 'Die Zahl der Großstädte im Reich stieg zwischen 1871 und 1910 deutlich.', category: 'Befund' },
        { text: 'Das lag vor allem daran, dass Industriebetriebe viele Zuwanderer anzogen.', category: 'Erklärung' },
        { text: 'Damit ging es allen Menschen in den Städten von Jahr zu Jahr besser.', category: 'zu weit' },
        { text: 'Im Jahr 1907 lebte fast die Hälfte der Einwohner nicht am Geburtsort.', category: 'Befund' },
        { text: 'Weil sich Lebenslagen anglichen, fanden gemeinsame Verbände leichter Mitglieder.', category: 'Erklärung' },
        { text: 'Jede Industrialisierung führt deshalb überall zur Demokratie.', category: 'zu weit' },
      ],
      solution: '1 und 4 Befund, 2 und 5 Erklärung, 3 und 6 zu weit',
      explanation: 'Zählbare Angaben sind Befunde, Sätze mit Ursachen sind Erklärungen. „Allen“, „jede“ und „überall“ behaupten mehr, als die Befunde tragen.',
    }),
  ],
  [
    'wohnorte',
    'Die Reichsstatistik teilte Gemeinden nach Einwohnerzahl ein. Eine Gemeinde mit weniger als 2000 Menschen galt als ländlich.',
    pie({
      question: 'Wohnorte 1910 (gerundet): 40 % in Gemeinden unter 2 000 Einwohnern, 22 % in Großstädten ab 100 000, 38 % dazwischen. Stelle die Verteilung dar.',
      categories: ['unter 2 000', 'Großstadt', 'dazwischen'],
      percents: [40, 22, 38],
      snapPercent: 2,
      tolerance: 1,
      solution: '40 %, 22 %, 38 %',
      explanation: 'Noch 1871 hatten 64 % in Gemeinden unter 2 000 Einwohnern gelebt. Aussagegrenze: Die Gemeindegröße sagt nichts darüber, welchen Beruf jemand dort ausübte.',
    }),
  ],
  [
    'reste',
    'Im Kaiserreich lagen neue und ältere Ordnungen nebeneinander. Ob ein Befund für das eine oder das andere spricht, hängt davon ab, was er über Recht, Herkunft und Mitsprache aussagt.',
    classify(
      'Deutsches Kaiserreich um 1900: Spricht der Befund für eine moderne Gesellschaft oder zeigt er fortbestehende ältere Vorrechte?',
      ['modern', 'Vorrechte'],
      [
        ['Männer ab 25 wählen den Reichstag mit gleichem Stimmgewicht', 0],
        ['In Preußen zählt die Stimme nach der Steuerleistung', 1],
        ['Versicherte Arbeiter haben bei Krankheit einen Rechtsanspruch', 0],
        ['Der Adel ist in hohen Ämtern von Heer und Verwaltung stark vertreten', 1],
        ['Millionen ziehen vom Land in wachsende Industriestädte', 0],
        ['Die Regierung hängt vom Vertrauen des Monarchen ab, nicht des Parlaments', 1],
      ],
      'Beides bestand gleichzeitig. Ein Urteil über die Modernität des Kaiserreichs muss deshalb sagen, welchen Bereich es meint.',
    ),
  ],
])

// ---------------------------------------------------------------------------
// 2 Wirtschaftlicher Wandel und soziale Frage: Phasen, Leitsektoren, Massenproduktion
// ---------------------------------------------------------------------------
const WIRTSCHAFT = topic('wirtschaft', 'Hochindustrialisierung in Deutschland', [
  [
    'bahnnetz',
    'Der Eisenbahnbau gilt als wichtigster Wachstumsmotor der ersten Industrialisierungsphase. Er verlangte Schienen, Lokomotiven und viel Kapital.',
    curve({
      question: 'Eisenbahnnetz in den deutschen Staaten (gerundet, 1870 im Gebiet des Deutschen Reichs): 1840 rund 500 km, 1850 rund 6 000 km, 1860 rund 11 000 km, 1870 rund 19 000 km. Verbinde die Werte zu einem Verlauf.',
      xAxis: { min: 1840, max: 1870, step: 10, label: 'Jahr' },
      yAxis: { min: 0, max: 20, step: 5, label: 'Strecke in Tausend km' },
      target: { type: 'samples', points: [[1840, 0.5], [1850, 6], [1860, 11], [1870, 19]] },
      tolerance: { abs: 1 },
      solution: 'Anstieg von rund 0,5 über 6 und 11 auf 19 Tausend km',
      explanation: 'Das Netz wuchs in 30 Jahren um ein Vielfaches. Aussagegrenze: Vier Stützwerte zeigen den Trend, nicht die Schwankungen einzelner Jahre, und sagen nichts über die Auslastung.',
    }),
    'eisenbahn',
  ],
  [
    'verkehr',
    'Die Verkehrsleistung misst, wie viele Personen oder Tonnen wie weit befördert werden. Sie zeigt, wofür ein Netz tatsächlich genutzt wird.',
    mc(
      'Verkehrsleistung der deutschen Eisenbahnen (gerundet, in Millionen Personen- bzw. Tonnenkilometern): 1850 Personen 800, Güter 300. 1870 Personen 4 400, Güter 5 900. Welcher Schluss ist gedeckt?',
      'Der Güterverkehr wuchs weit schneller und überholte den Personenverkehr',
      [
        'Der Personenverkehr ging zurück, weil die Bahn nur noch Güter beförderte',
        'Die Bahn beförderte 1870 erstmals mehr Menschen als 1850, aber weniger Güter',
        'Der Güterverkehr wuchs vor allem, weil die Frachtpreise gestiegen waren',
      ],
      'Beide Werte stiegen, der Güterverkehr aber auf rund das Zwanzigfache. Über die Ursachen und die Preise sagen die Zahlen selbst nichts.',
    ),
    'gueter',
  ],
  [
    'leitsektoren',
    'Als Leitsektor bezeichnet man eine Branche, deren Nachfrage andere Branchen mitzieht. Im Lauf der Industrialisierung wechselten die Leitsektoren.',
    classify(
      'Industrialisierung in Deutschland: Ordne die Befunde der ersten oder der zweiten Phase zu.',
      ['erste Phase', 'zweite Phase'],
      [
        ['Schienenbau lässt die Nachfrage nach Eisen steigen', 0],
        ['Dampfkraft macht Steinkohle zum Schlüsselrohstoff', 0],
        ['Teerfarben entstehen in Forschungslaboren', 1],
        ['Elektromotoren treiben einzelne Maschinen an', 1],
        ['Stromnetze versorgen Städte', 1],
      ],
      'In der ersten Phase trugen Eisenbahn, Kohle und Eisen das Wachstum. In der zweiten kamen Chemie und Elektrotechnik hinzu, die stark auf Wissenschaft beruhten.',
    ),
  ],
  [
    'ford',
    'Henry Ford schilderte 1922 in seiner Autobiografie, wie er die Montage eines Zündmagneten umstellte. Es handelt sich um die Darstellung des Unternehmers selbst.',
    source({
      mode: 'text',
      question: 'Leitfrage: Wie veränderte die Bandmontage bei Ford die Arbeit? Ordne Fords Sätze nach Ausgangslage, Eingriff und Ergebnis.',
      source: { author: 'Henry Ford', title: 'My Life and Work', year: 1922, reference: 'Kap. 5, übersetzt und gekürzt', kind: 'translation' },
      categories: ['Ausgangslage', 'Eingriff', 'Ergebnis'],
      segments: [
        { text: 'Ein Arbeiter, der die ganze Aufgabe allein erledigte, schaffte 35 bis 40 Stück in neun Stunden.', category: 'Ausgangslage' },
        { text: 'Was er allein getan hatte, wurde dann auf 29 Arbeitsschritte verteilt.', category: 'Eingriff' },
        { text: 'Das senkte die Montagezeit auf 13 Minuten und 10 Sekunden.', category: 'Ergebnis' },
        { text: 'Dann hoben wir das Band um acht Zoll an […].', category: 'Eingriff' },
        { text: 'Weitere Versuche mit der Geschwindigkeit des Bandes drückten die Zeit auf fünf Minuten.', category: 'Ergebnis' },
      ],
      solution: '1 Ausgangslage; 2 und 4 Eingriff; 3 und 5 Ergebnis',
      explanation: 'Zerlegung der Arbeit und gesteuertes Tempo senkten die Zeit je Stück stark. Ford berichtet über Effizienz, nicht darüber, wie die Arbeiter die Eintönigkeit erlebten.',
    }),
    'fliessband',
  ],
  [
    'engels-stadt',
    'Friedrich Engels, Sohn eines Fabrikanten, beobachtete in den 1840er Jahren englische Industriestädte. Sein Buch ist Bericht und Anklage zugleich.',
    source({
      mode: 'evidence',
      question: 'Welche Sätze aus Engels’ Schilderung englischer Großstädte (1845) belegen, dass er das Elend aus den gesellschaftlichen Zuständen erklärt?',
      statement: 'Engels deutet das Elend nicht als Einzelschicksal, sondern als Ergebnis der gesellschaftlichen Zustände.',
      source: original('Friedrich Engels', 'Die Lage der arbeitenden Klasse in England', 1845, 'Kapitel „Die großen Städte“, Auszüge'),
      segments: [
        { text: 'Überall barbarische Gleichgültigkeit, egoistische Härte auf der einen und namenloses Elend auf der andern Seite, überall sozialer Krieg, das Haus jedes einzelnen im Belagerungszustand, überall gegenseitige Plünderung unter dem Schutz des Gesetzes, und das alles so unverschämt, so offenherzig, daß man vor den Konsequenzen unseres gesellschaftlichen Zustandes, wie sie hier unverhüllt auftreten, erschrickt und sich über nichts wundert als darüber, daß das ganze tolle Treiben überhaupt noch zusammenhält.', evidence: true },
        { text: 'Jede große Stadt hat ein oder mehrere »schlechte Viertel«, in denen sich die arbeitende Klasse zusammendrängt.' },
        { text: 'Oft freilich wohnt die Armut in versteckten Gäßchen dicht neben den Palästen der Reichen; aber im allgemeinen hat man ihr ein apartes Gebiet angewiesen, wo sie, aus den Augen der glücklicheren Klassen verbannt, sich mit sich selbst durchschlagen mag, so gut es geht.' },
        { text: 'Die Straßen selbst sind gewöhnlich ungepflastert, höckerig, schmutzig, voll vegetabilischen und animalischen Abfalls, […]' },
      ],
      solution: 'Satz 1',
      explanation: 'Nur Satz 1 nennt den „gesellschaftlichen Zustand“ als Ursache und den „Schutz des Gesetzes“. Die anderen Sätze beschreiben Verbreitung, Lage und Aussehen der Viertel.',
    }),
    'soziale-frage',
  ],
  [
    'ketten',
    'Ein Leitsektor wirkt durch seine Nachfrage auf Zulieferer. Zugleich verändert er, wo und wie Menschen arbeiten.',
    cause(
      'Industrialisierung in Deutschland: Ordne jeder Entwicklung ihre unmittelbare Folge zu.',
      [
        ['Der Bahnbau wird zum großen Geschäft', 'Hüttenwerke erhalten Großaufträge für Schienen'],
        ['Frachtkosten sinken durch die Bahn', 'Kohle wird auch weit von der Grube bezahlbar'],
        ['Fabriken brauchen viel Kapital', 'Aktiengesellschaften verbreiten sich'],
        ['Die Bevölkerung wächst schneller als die Arbeit auf dem Land', 'Viele suchen Lohnarbeit in Gewerbeorten'],
      ],
      'Nachfrage, sinkende Transportkosten, Kapitalbedarf und Arbeitskräfteangebot verstärkten sich gegenseitig.',
    ),
  ],
  [
    'organisationsformen',
    'Die Industrialisierung brachte neue Formen, Arbeit und Kapital zu organisieren. Manche ältere Form bestand daneben weiter.',
    match(
      'Ordne jeder Organisationsform der Industriewirtschaft ihr Kennzeichen zu.',
      [
        ['Verlagssystem', 'Ein Kaufmann liefert Rohstoff in die Wohnstube und holt die Ware ab'],
        ['Fabrik', 'Lohnkräfte arbeiten zentral an Maschinen nach festem Takt'],
        ['Aktiengesellschaft', 'Viele Geldgeber halten Anteile und haften nur mit ihrer Einlage'],
        ['Kartell', 'Selbstständige Firmen sprechen Preise oder Mengen ab'],
      ],
      'Eine Zunft schreibt allen Fabriken die Löhne gesetzlich vor',
      'Verlag und Fabrik unterscheiden sich im Arbeitsort, Aktiengesellschaft und Kartell in der Art, Kapital und Märkte zu steuern.',
    ),
  ],
  [
    'lebensstandard',
    'Ob es Arbeitern in der frühen Industrialisierung besser oder schlechter ging, ist eine alte Kontroverse. In der Forschung stehen sich eine skeptische und eine optimistische Deutung gegenüber.',
    mc(
      'Welcher Befund würde die optimistische Deutung der Lage der Arbeiter am ehesten stützen?',
      'Die Reallöhne breiter Arbeitergruppen steigen über Jahrzehnte messbar an',
      [
        'Die Gewinne der Fabrikbesitzer steigen über Jahrzehnte messbar an',
        'Die Zahl der Lohnarbeiter in den großen Städten steigt über Jahrzehnte an',
        'Die Zahl der Fabriken mit Dampfantrieb steigt über Jahrzehnte an',
      ],
      'Über den Lebensstandard sagt vor allem die Kaufkraft der Löhne etwas aus. Gewinne, Arbeiterzahl und Maschinen messen Wachstum, nicht den Anteil der Arbeiter daran.',
    ),
    'lebensstandard',
  ],
  [
    'pauperismus',
    'Schon vor dem Durchbruch der Industrie beklagten Zeitgenossen Massenarmut, die sie Pauperismus nannten. Die Bevölkerung wuchs damals schnell.',
    mc(
      'Befund: Massenarmut herrschte vor 1850 auch in Gegenden ohne Fabriken. Welcher Schluss ist zulässig?',
      'Die Fabrik allein kann die Armut dieser Zeit nicht erklären',
      [
        'Die Fabrik hat die Armut dieser Zeit überwiegend selbst verursacht',
        'Die Armut dieser Zeit entstand vor allem durch die ersten Gewerkschaften',
        'Die Armut dieser Zeit hatte mit dem Wachstum der Bevölkerung nichts zu tun',
      ],
      'Wo es keine Fabriken gab, müssen andere Ursachen gewirkt haben, etwa Bevölkerungswachstum und Krise des Heimgewerbes. Über Wirkungen der Fabrik an anderen Orten sagt der Befund nichts.',
    ),
    'lebensstandard',
  ],
  [
    'wirkungen',
    'Eine technische Neuerung wirkt erst wirtschaftlich, wenn sie in großer Zahl genutzt wird. Ihre Wirkungen reichen oft weit über die eigene Branche hinaus.',
    match(
      'Industrialisierung in Deutschland und den USA (1835 bis 1914): Ordne jeder Neuerung ihre wirtschaftliche Wirkung zu.',
      [
        ['Eisenbahn', 'Transportkosten sinken und Absatzmärkte wachsen zusammen'],
        ['Dynamoprinzip (Siemens, 1866)', 'Strom lässt sich in großen Mengen mit Maschinen erzeugen'],
        ['Montageband (Ford, 1913)', 'Die Arbeitszeit je Stück sinkt stark'],
        ['Teerfarbenchemie', 'Eigene Forschungslabore werden Teil der Betriebe'],
      ],
      'Die Abhängigkeit von der Ernte steigt für alle Gewerbe wieder an',
      'Verkehr, Energie, Arbeitsorganisation und Forschung sind vier verschiedene Wege, auf denen Technik die Wirtschaft verändert.',
    ),
    'neuerungen',
  ],
  [
    'massenproduktion',
    'Massenproduktion bedeutet mehr als große Stückzahlen. Sie verändert Betrieb, Arbeit und Absatz zugleich.',
    multi(
      'Was gehört zu den Voraussetzungen oder Folgen der Fließbandfertigung, wie Henry Ford sie ab 1913 einführte? Wähle alle passenden.',
      ['Gleiche, austauschbare Teile in großer Zahl', 'Kurze, oft wiederholte Handgriffe', 'Viele Käufer, die sich das Produkt leisten können'],
      ['Jedes Stück wird nach Kundenmaß von Hand gefertigt', 'Ein Arbeiter baut das ganze Produkt vom Anfang bis zum Ende'],
      'Bandfertigung braucht genormte Teile und zerlegte Arbeit und lohnt nur bei großem Absatz. Einzelanfertigung und Ganzheitsarbeit sind das Gegenmodell.',
    ),
    'fliessband',
  ],
  [
    'maschinenarbeit',
    'Das Kommunistische Manifest erschien 1848. Es beschreibt auch, wie sich die Arbeit selbst durch die Industrie verändert.',
    source({
      mode: 'evidence',
      question: 'Welche Sätze aus dem Manifest von Marx und Engels (1848) belegen, dass Maschinen und Arbeitsteilung die Arbeit entwerten?',
      statement: 'Marx und Engels sehen den Arbeiter durch Maschinen und Arbeitsteilung zum austauschbaren Helfer werden.',
      source: manifest,
      segments: [
        { text: 'Die Arbeit der Proletarier hat durch die Ausdehnung der Maschinerie und die Teilung der Arbeit allen selbständigen Charakter und damit allen Reiz für die Arbeiter verloren.', evidence: true },
        { text: 'Er wird ein bloßes Zubehör der Maschine, von dem nur der einfachste, eintönigste, am leichtesten erlernbare Handgriff verlangt wird.', evidence: true },
        { text: 'Das Bedürfnis nach einem stets ausgedehnteren Absatz für ihre Produkte jagt die Bourgeoisie über die ganze Erdkugel.' },
        { text: 'Die Bourgeoisie hat das Land der Herrschaft der Stadt unterworfen.' },
      ],
      solution: 'Sätze 1 und 2',
      explanation: 'Die ersten beiden Sätze handeln von der Arbeit selbst. Absatzmärkte und das Verhältnis von Stadt und Land sind andere Folgen, die das Manifest nennt.',
    }),
    'entwertung',
  ],
  [
    'krach',
    'Auf den Gründerboom nach der Reichsgründung folgte 1873 ein Börsenkrach. Danach verlief das Wachstum ungleichmäßiger, brach aber nicht ab.',
    mc(
      'Nach 1873 sprachen Zeitgenossen von Krise, obwohl die Industrie langfristig weiterwuchs. Welche Deutung passt dazu?',
      'Eine Phase verlangsamten, schwankenden Wachstums, kein Ende der Industrialisierung',
      [
        'Das endgültige Ende der Industrialisierung und die Rückkehr zur Agrargesellschaft',
        'Ein ununterbrochener Boom, den die Zeitgenossen bloß nicht bemerkten',
        'Eine reine Agrarkrise, die Industrie und Banken gar nicht berührte',
      ],
      'Kurzfristige Einbrüche und langfristiges Wachstum schließen sich nicht aus. Entscheidend ist, welchen Zeitraum man betrachtet.',
    ),
  ],
  [
    'urteil-text',
    'Wer den wirtschaftlichen Wandel beurteilt, sollte Gewinne und Kosten auf derselben Ebene vergleichen. Sonst entsteht ein schiefes Bild.',
    source({
      mode: 'text',
      question: 'Prüfe den erfundenen Kursbeitrag: Welche Sätze sprechen für Gewinne, welche für Kosten des Wandels? Nicht jeder Satz gehört dazu.',
      source: example('Kursbeitrag zur Industrialisierung'),
      categories: ['Gewinn', 'Kosten'],
      segments: [
        { text: 'Güter wurden billiger und für mehr Haushalte erschwinglich.', category: 'Gewinn' },
        { text: 'Darüber wird in der Forschung seit Langem gestritten.' },
        { text: 'In engen Wohnungen breiteten sich Krankheiten leichter aus.', category: 'Kosten' },
        { text: 'Die Bahn verkürzte Reisen von Tagen auf Stunden.', category: 'Gewinn' },
        { text: 'Wer krank wurde, verlor oft sofort den Verdienst.', category: 'Kosten' },
        { text: 'Die folgenden Absätze behandeln Sachsen.' },
      ],
      solution: '1 und 4 Gewinn; 3 und 5 Kosten',
      explanation: 'Sätze über den Aufbau des Textes oder den Forschungsstand sind weder Gewinn noch Kosten. Ein Urteil wägt beide Seiten an einem genannten Maßstab.',
    }),
  ],
  [
    'phasenfolge',
    'Die Industrialisierung verlief in Schüben mit wechselnden Schwerpunkten. Eine neue Branche löste die alte nicht vollständig ab.',
    sort(
      'Ordne die Schwerpunkte der Industrialisierung in der Reihenfolge, in der sie in Deutschland prägend wurden.',
      ['Heimgewerbe im Verlagssystem', 'Eisenbahnbau mit Kohle und Eisen', 'Großchemie und Elektrotechnik', 'Fließbandarbeit in den 1920er Jahren'],
      'Vom Heimgewerbe über die Schwerindustrie zu Chemie und Elektrotechnik; die Bandarbeit verbreitete sich in Deutschland erst nach dem Ersten Weltkrieg.',
    ),
  ],
])

const sachsen1848 = original('Friedrich August II., König von Sachsen', 'Proklamation „An meine Sachsen“, 6. März 1848', 1848, 'documentArchiv.de, Auszüge')
const grundrechte = original('Frankfurter Nationalversammlung', 'Gesetz betreffend die Grundrechte des deutschen Volkes', 1848, 'Dezember 1848, §§ 13, 29, 30')

// ---------------------------------------------------------------------------
// 3 Partizipation und Verfassung: Ideen, Vormärz, Grundrechte
// ---------------------------------------------------------------------------
const POLITIK = topic('politik', 'Vormärz', [
  [
    'ideen',
    'Liberale, nationale und konservative Vorstellungen prägten die Zeit nach 1815. Viele Menschen verbanden Elemente mehrerer Richtungen.',
    classify(
      'Deutschland zwischen 1815 und 1849: Welche politische Idee spricht aus der Forderung in erster Linie?',
      ['liberal', 'national', 'konservativ'],
      [
        ['Eine Verfassung soll die Macht des Fürsten an Gesetze binden', 0],
        ['Jeder soll seine Meinung ohne Vorzensur drucken dürfen', 0],
        ['Alle Deutschen sollen in einem gemeinsamen Staat leben', 1],
        ['Gemeinsame Sprache und Geschichte begründen politische Einheit', 1],
        ['Die überlieferte Ordnung hat Vorrang vor Entwürfen aus der Theorie', 2],
        ['Herrschaft beruht auf dem Recht der Dynastien, nicht auf Volkswillen', 2],
      ],
      'Liberale begrenzen Herrschaft durch Recht, Nationale fragen nach der Zugehörigkeit zum Staat, Konservative verteidigen gewachsene Ordnung und Monarchenrecht.',
    ),
    'ideen',
  ],
  [
    'sachsen-proklamation',
    'Im März 1848 griffen Unruhen aus dem Ausland auf deutsche Staaten über. Sachsen hatte seit 1831 eine Verfassung.',
    source({
      mode: 'text',
      question: 'Leitfrage: Wie reagiert der König von Sachsen im März 1848 auf die Unruhe? Markiere Zugeständnis, Mahnung und Selbstlob.',
      source: sachsen1848,
      categories: ['Zugeständnis', 'Mahnung', 'Selbstlob'],
      segments: [
        { text: 'Ich bin stolz darauf, daß meine Regierung an redlicher, offner Verfassungstreue von keiner andern übertroffen wird.', category: 'Selbstlob' },
        { text: 'Sobald die neuen Wahlen beendigt sein werden, spätestens zum Anfang des Monats Mai dieses Jahres bin Ich entschlossen, die Stände zu versammeln, um Mich mit ihnen über Alles, was als wahres Bedürfniß für das Staatswohl erscheint, zu verständigen.', category: 'Zugeständnis' },
        { text: 'Harret ruhig und im Vertrauen auf das, was Ich schon gethan und noch thun werde.', category: 'Mahnung' },
        { text: 'Greift nicht den Befugnissen der von euch selbst gewählten Landesvertreter vor; nur was im verfassungsmäßigen Wege zu Stande kommt, trägt die Bürgschaft sicheren Bestehens.', category: 'Mahnung' },
        { text: 'Sachsen, bewahrt eure alte Treue!', category: 'Mahnung' },
        { text: 'Namentlich werde Ich ihnen, […] die nunmehr in erweiterter Maaße zulässige Vorlage über die Presse, […] zugehen lassen.', category: 'Zugeständnis' },
      ],
      solution: 'Selbstlob: 1; Zugeständnis: 2 und 6; Mahnung: 3 bis 5',
      explanation: 'Der König bietet Beratung und ein Pressegesetz an, bindet Veränderungen aber an den Weg über die Stände und mahnt zur Ruhe.',
    }),
    'sachsen1848',
  ],
  [
    'presse',
    'Die Frankfurter Nationalversammlung beschloss die Grundrechte vor der eigentlichen Verfassung. Sie reagierte damit auf Erfahrungen mit Überwachung.',
    source({
      mode: 'evidence',
      question: 'Welche Sätze der Frankfurter Grundrechte (1848) belegen, dass der Staat die Presse nicht schon im Voraus behindern darf?',
      statement: 'Die Abgeordneten wollen verhindern, dass der Staat Veröffentlichungen schon im Voraus kontrollieren oder behindern kann.',
      source: grundrechte,
      segments: [
        { text: 'Jeder Deutsche hat das Recht, durch Wort, Schrift, Druck und bildliche Darstellung seine Meinung frei zu äußern.' },
        { text: 'Die Preßfreiheit darf unter keinen Umständen und in keiner Weise durch vorbeugende Maßregeln, namentlich Censur, Concessionen, Sicherheitsbestellungen, Staatsauflagen, Beschränkungen der Druckereien oder des Buchhandels, Postverbote oder andere Hemmungen des freien Verkehrs beschränkt, suspendirt oder aufgehoben werden.', evidence: true },
        { text: 'Die Deutschen haben das Recht, sich friedlich und ohne Waffen zu versammeln; einer besonderen Erlaubniß dazu bedarf es nicht.' },
        { text: 'Die Deutschen haben das Recht, Vereine zu bilden.' },
        { text: 'Dieses Recht soll durch keine vorbeugende Maßregel beschränkt werden.' },
      ],
      solution: 'Satz 2',
      explanation: 'Nur Satz 2 verbietet vorbeugende Maßregeln gegen die Presse. Satz 5 verwendet dieselbe Formel, betrifft aber Vereine, nicht Veröffentlichungen.',
    }),
    'presse',
  ],
  [
    'stationen',
    'Die Jahre zwischen 1815 und 1849 wechselten zwischen Unterdrückung und Aufbruch. Forderungen nach Freiheit und Einheit verschwanden nicht.',
    timeline({
      mode: 'place',
      question: 'Ordne vier Stationen der Auseinandersetzung um Mitsprache in Deutschland (1819–1849) ein.',
      axis: { min: 1810, max: 1860, step: 1, tickStep: 10 },
      events: [
        { label: 'Karlsbader Beschlüsse', year: 1819, tolerance: 2 },
        { label: 'Hambacher Fest', year: 1832, tolerance: 2 },
        { label: 'Märzforderungen in vielen Staaten', year: 1848, tolerance: 0 },
        { label: 'Reichsverfassung der Paulskirche', year: 1849, tolerance: 0 },
      ],
      solution: '1819, 1832, 1848, 1849',
      explanation: 'Nach der Verschärfung von 1819 sammelte sich 1832 erneut eine Öffentlichkeit, 1848/49 folgte der Versuch einer Verfassung für ganz Deutschland.',
    }),
    'chronik',
  ],
  [
    'repression',
    'Der Deutsche Bund war ein Staatenbund mit einem Gesandtenkongress in Frankfurt. Er konnte Maßnahmen für alle Mitgliedstaaten beschließen.',
    cause(
      'Deutscher Bund 1819–1848: Ordne jeder Maßnahme oder jedem Anlass die Folge zu.',
      [
        ['Ein Burschenschafter ermordet den Schriftsteller Kotzebue', 'Die Regierungen beschließen Überwachung der Universitäten und Zensur'],
        ['Die Julirevolution in Frankreich 1830', 'Oppositionelle in deutschen Staaten fassen neuen Mut'],
        ['Die Versammlung auf dem Hambacher Schloss 1832', 'Der Bund verschärft erneut die Verbote für Vereine und Versammlungen'],
        ['Die Februarrevolution in Paris 1848', 'In deutschen Staaten erheben sich die Märzforderungen'],
      ],
      'Anstöße von außen und Aktionen der Opposition riefen abwechselnd Hoffnung und Gegenmaßnahmen hervor.',
    ),
  ],
  [
    'begriffe',
    'Viele Schlagworte dieser Jahre bezeichnen Institutionen, Ereignisse oder Forderungen. Wer sie verwechselt, liest Quellen leicht falsch.',
    match(
      'Ordne jedem Begriff aus Vormärz und Revolution die passende Beschreibung zu.',
      [
        ['Deutscher Bund', 'Lockerer Zusammenschluss souveräner Staaten seit 1815'],
        ['Demagogenverfolgung', 'Vorgehen gegen liberale und nationale Kritiker nach 1819'],
        ['Konstitutionalismus', 'Forderung, Herrschaft an eine Verfassung zu binden'],
        ['Volkssouveränität', 'Lehre, nach der alle Staatsgewalt vom Volk ausgeht'],
      ],
      'Bundesstaat mit gewähltem Parlament und einem Kaiser seit 1815',
      'Der Bund von 1815 hatte weder ein gewähltes Parlament noch ein Oberhaupt. Konstitutionalismus und Volkssouveränität sind nicht dasselbe: Verfassungen können auch vom Monarchen kommen.',
    ),
  ],
  [
    'forderungen',
    'Die Forderungen von 1848 antworteten auf konkrete Erfahrungen der Jahrzehnte davor. Wer diese kennt, versteht den Sinn der Forderung.',
    match(
      'Deutscher Bund 1815–1848: Auf welche Erfahrung antwortete die Forderung? Ordne zu.',
      [
        ['Pressefreiheit', 'Vorzensur seit den Karlsbader Beschlüssen'],
        ['Ein gewähltes deutsches Parlament', 'Der Bundestag besteht aus Gesandten der Regierungen'],
        ['Ende der Patrimonialgerichte', 'Gutsherren sprechen über ihre Bauern Recht'],
        ['Vereins- und Versammlungsfreiheit', 'Verbote politischer Vereine nach dem Hambacher Fest'],
      ],
      'Ein Reichstag beschließt Gesetze gegen die Sozialdemokratie',
      'Jede Forderung richtet sich gegen eine bestimmte Einschränkung. Das Verbotsgesetz gegen die Sozialdemokratie kam erst 1878.',
    ),
    'erfahrungen',
  ],
  [
    'karlsbad',
    'Die Karlsbader Beschlüsse entstanden auf einer Ministerkonferenz und wurden vom Bundestag sehr rasch bestätigt. Sie verschärften die Zensur der Presse.',
    mc(
      'Welche Deutung trifft die Absicht der Karlsbader Beschlüsse am besten?',
      'Regierungen wollten liberale und nationale Opposition vorbeugend kontrollieren',
      [
        'Regierungen wollten nur studentische Gewalt bestrafen, nicht aber Ideen treffen',
        'Regierungen wollten die Zollgrenzen zwischen den Staaten des Bundes aufheben',
        'Regierungen wollten den Universitäten mehr Freiheit in Lehre und Presse geben',
      ],
      'Überwachung der Universitäten, Zensur und eine Untersuchungsbehörde zielten darauf, Kritik früh zu unterbinden. Der Anlass war ein Mord, die Maßnahmen trafen aber weit mehr Menschen.',
    ),
  ],
  [
    'einheit-freiheit',
    'Vor 1848 traten Forderungen nach Einheit und nach Freiheit oft gemeinsam auf. Beide richteten sich gegen die Ordnung von 1815.',
    mc(
      'Warum verbanden viele Oppositionelle vor 1848 nationale mit liberalen Forderungen?',
      'Von einem gemeinsamen Staat mit Volksvertretung erhofften sie gesicherte Rechte',
      [
        'Von einem starken Fürstenbund ohne Volksvertretung erhofften sie gesicherte Rechte',
        'Die Regierungen des Bundes verlangten selbst nachdrücklich nach beidem zugleich',
        'Sie hielten die Einheit für wichtiger und wollten Rechte erst danach fordern',
      ],
      'Die Einzelstaaten und der Bund unterdrückten Kritik. Ein Nationalstaat mit Parlament versprach deshalb beides. Ob Einheit oder Freiheit Vorrang hat, blieb später strittig.',
    ),
  ],
  [
    'nachwirkung',
    'Die Revolution scheiterte als Verfassungsprojekt. Ob sie deshalb folgenlos blieb, ist eine andere Frage.',
    mc(
      'Befunde: Die Paulskirchenverfassung trat nicht in Kraft. Ihre Grundrechte wirkten auf die Verfassungen von 1919 und 1949. Welches Urteil ist gedeckt?',
      'Gescheitert im Augenblick, aber mit langfristiger Nachwirkung als Vorbild',
      [
        'Gescheitert und folgenlos, weil 1849 die alte Ordnung wiederhergestellt wurde',
        'Erfolgreich, weil die Verfassung schon 1849 in ganz Deutschland galt',
        'Erfolgreich, weil die Fürsten die Grundrechte dauerhaft anerkannt hatten',
      ],
      'Beide Befunde zählen: Das unmittelbare Ziel wurde verfehlt, spätere Verfassungen griffen aber auf die Grundrechte zurück.',
    ),
  ],
  [
    'rechte',
    'Die Grundrechte von 1848 richteten sich gegen ständische Sonderrechte und staatliche Willkür. Sie galten ausdrücklich für „jeden Deutschen“.',
    multi(
      'Welche Rechte nannte der Grundrechtskatalog von 1848? Wähle alle passenden.',
      ['Gleichheit vor dem Gesetz ohne Standesunterschiede', 'Schutz der Wohnung vor willkürlichen Durchsuchungen', 'Freiheit des Glaubens und des Gewissens'],
      ['Anspruch jedes Deutschen auf einen Arbeitsplatz', 'Wahlrecht für Frauen und Männer ab 18 Jahren'],
      'Die Grundrechte sicherten vor allem Freiheiten und Rechtsgleichheit. Ein Recht auf Arbeit und das Frauenwahlrecht enthielten sie nicht.',
    ),
    'grundrechte',
  ],
  [
    'flugblatt',
    'Flugblätter waren 1848 ein wichtiges Mittel, um Forderungen zu verbreiten. Ihre Sprache mischte Beschreibung, Begründung und Angriff.',
    source({
      mode: 'text',
      question: 'Analysiere das erfundene Flugblatt: Wo steht eine Forderung, wo eine Begründung, wo eine Abwertung des Gegners?',
      source: example('Flugblatt aus dem März 1848'),
      categories: ['Forderung', 'Begründung', 'Abwertung'],
      segments: [
        { text: 'Gebt uns ein Parlament, das vom Volk gewählt ist!', category: 'Forderung' },
        { text: 'Denn wer Steuern zahlt, muss über Steuern mitreden können.', category: 'Begründung' },
        { text: 'Die Herren am Hof sind nichts als Schmarotzer.', category: 'Abwertung' },
        { text: 'Die Zensur muss fallen.', category: 'Forderung' },
        { text: 'Nur eine freie Presse deckt Missbrauch auf.', category: 'Begründung' },
        { text: 'Bürger der Stadt!' },
      ],
      solution: '1 und 4 Forderung; 2 und 5 Begründung; 3 Abwertung',
      explanation: 'Die Anrede gehört zu keiner Kategorie. Eine Abwertung trägt zur Begründung nichts bei.',
    }),
  ],
  [
    'ausserhalb',
    'Österreich und Preußen gehörten nur mit Teilen ihres Gebiets zum Deutschen Bund. Das erschwerte jede Lösung der nationalen Frage.',
    map({
      mode: 'select',
      map: 'europa-1815',
      targets: ['preussen-ausserhalb', 'oesterreich-ausserhalb'],
      regions: ['preussen', 'preussen-ausserhalb', 'oesterreich', 'oesterreich-ausserhalb', 'bayern', 'hannover', 'sachsen'],
      question: 'Welche beiden Gebiete auf der Karte von 1815 gehörten den zwei Großmächten des Bundes, lagen aber außerhalb des Deutschen Bundes?',
      solution: 'Preußens Gebiete außerhalb des Bundes und Österreichs Gebiete außerhalb des Bundes',
      explanation: 'Preußen und Österreich reichten über die Bundesgrenze hinaus. Ein Nationalstaat musste klären, was mit diesen Gebieten und ihren Bewohnern geschehen sollte.',
    }),
  ],
  [
    'versammlung',
    'Grundrechte werden selten ohne Grenzen formuliert. Ein genauer Blick auf den Wortlaut zeigt, was der Staat sich vorbehielt.',
    source({
      mode: 'evidence',
      question: 'Welche Bestimmungen der Frankfurter Grundrechte von 1848 schränken die Versammlungs- und Vereinsfreiheit ein?',
      statement: 'Die Freiheit, sich zu versammeln, galt nicht unbegrenzt und nicht für alle in gleicher Weise.',
      source: original('Frankfurter Nationalversammlung', 'Gesetz betreffend die Grundrechte des deutschen Volkes', 1848, 'Dezember 1848, §§ 29–31'),
      segments: [
        { text: 'Die Deutschen haben das Recht, sich friedlich und ohne Waffen zu versammeln; einer besonderen Erlaubniß dazu bedarf es nicht.' },
        { text: 'Volksversammlungen unter freiem Himmel können bei dringender Gefahr für die öffentliche Ordnung und Sicherheit verboten werden.', evidence: true },
        { text: 'Die Deutschen haben das Recht, Vereine zu bilden. Dieses Recht soll durch keine vorbeugende Maßregel beschränkt werden.' },
        { text: 'Die in den §§. 29 und 30 enthaltenen Bestimmungen finden auf das Heer und die Kriegsflotte Anwendung, insoweit die militärischen Disciplinarvorschriften nicht entgegenstehen.', evidence: true },
      ],
      solution: 'Sätze 2 und 4',
      explanation: 'Satz 2 erlaubt Verbote unter freiem Himmel, Satz 4 stellt die Disziplin im Militär über die Freiheit. Die Sätze 1 und 3 gewähren die Rechte.',
    }),
    'grenzen1848',
  ],
  [
    'vormaerz-merkmal',
    'Als Vormärz bezeichnet man die Jahre vor der Märzrevolution. Der Beginn wird unterschiedlich angesetzt.',
    mc(
      'Ein Historiker lässt den Vormärz 1815 beginnen, eine Historikerin 1830. Womit lässt sich 1830 am besten begründen?',
      'Mit der Julirevolution, nach der die Opposition spürbar lebhafter wurde',
      [
        'Mit dem Ende der Zensur, die nach 1830 in ganz Deutschland entfiel',
        'Mit der Gründung des Deutschen Bundes, die erst in diesem Jahr erfolgte',
        'Mit dem Sieg der Revolution, nach dem die Fürsten die Macht abgaben',
      ],
      'Epochengrenzen sind Setzungen der Forschung. 1830 lässt sich mit neuer politischer Dynamik begründen, während 1815 die Neuordnung Europas betont.',
    ),
  ],
])

// ---------------------------------------------------------------------------
// 4 England als Vorreiter der Industrialisierung
// ---------------------------------------------------------------------------
const ENGLAND = topic('england', 'Industrielle Revolution', [
  [
    'smith',
    'Adam Smith veröffentlichte 1776 sein Hauptwerk über den Wohlstand der Nationen. Am Beispiel einer Nadelmanufaktur erklärte er, wie Arbeit ergiebiger werden kann.',
    source({
      mode: 'text',
      question: 'Leitfrage: Wie erklärt Adam Smith (1776) die höhere Leistung einer Nadelmanufaktur? Ordne seine Sätze nach Vergleichsfall, Verfahren und Ergebnis.',
      source: { author: 'Adam Smith', title: 'The Wealth of Nations', year: 1776, reference: 'Buch I, Kap. 1, übersetzt und gekürzt', kind: 'translation' },
      categories: ['Vergleichsfall', 'Verfahren', 'Ergebnis'],
      segments: [
        { text: 'Ein Arbeiter, der für dieses Gewerbe nicht ausgebildet ist, könnte kaum eine Stecknadel am Tag herstellen und gewiss keine zwanzig.', category: 'Vergleichsfall' },
        { text: 'Heute zieht ein Mann den Draht aus, ein zweiter richtet ihn, ein dritter schneidet ihn, ein vierter spitzt ihn an.', category: 'Verfahren' },
        { text: 'So ist das Herstellen einer Nadel in etwa achtzehn verschiedene Arbeitsgänge geteilt.', category: 'Verfahren' },
        { text: 'Zehn Personen konnten so zusammen mehr als 48 000 Nadeln am Tag machen.', category: 'Ergebnis' },
        { text: 'Auf jeden kamen damit rechnerisch 4800 Nadeln.', category: 'Ergebnis' },
      ],
      solution: '1 Vergleichsfall; 2 und 3 Verfahren; 4 und 5 Ergebnis',
      explanation: 'Smith führt die höhere Leistung hier auf die Arbeitsteilung zurück, nicht auf Antriebsmaschinen. Der Vergleich mit dem ungeübten Einzelnen lässt den Gewinn besonders groß erscheinen.',
    }),
    'arbeitsteilung',
  ],
  [
    'engels-einleitung',
    'Engels eröffnete sein Buch von 1845 mit einem Rückblick auf die englische Entwicklung. Er schrieb aus deutscher Sicht für ein deutsches Publikum.',
    source({
      mode: 'evidence',
      question: 'Welche Sätze aus Engels’ Einleitung (1845) belegen, dass er die englische Industrialisierung mit politischen Revolutionen gleichsetzt?',
      statement: 'Engels hält die industrielle Umwälzung für ebenso tiefgreifend wie eine politische Revolution.',
      source: original('Friedrich Engels', 'Die Lage der arbeitenden Klasse in England', 1845, 'Einleitung, Auszüge'),
      segments: [
        { text: 'Die Geschichte der arbeitenden Klasse in England beginnt mit der letzten Hälfte des vorigen Jahrhunderts, mit der Erfindung der Dampfmaschine und der Maschinen zur Verarbeitung der Baumwolle.' },
        { text: 'Die industrielle Revolution hat für England dieselbe Bedeutung wie die politische Revolution für Frankreich und die philosophische für Deutschland, und der Abstand zwischen dem England von 1760 und dem von 1844 ist mindestens ebenso groß wie der zwischen dem Frankreich des ancien régime und dem der Julirevolution.', evidence: true },
        { text: 'Die wichtigste Frucht aber dieser industriellen Umwälzung ist das englische Proletariat.' },
        { text: 'Die Dampfmaschine gab den weiten Kohlenlagern Englands erst Bedeutung.' },
      ],
      solution: 'Satz 2',
      explanation: 'Nur Satz 2 vergleicht die Umwälzung mit politischen Umbrüchen. Die anderen Sätze nennen Beginn, Folge und eine technische Wirkung.',
    }),
  ],
  [
    'bevoelkerung',
    'England zählte seine Bevölkerung seit 1801 in regelmäßigen Volkszählungen. Für die Zeit davor gibt es nur Schätzungen.',
    bars({
      question: 'Einwohner Englands laut Volkszählung (gerundet): 1801 etwa 8 Millionen, 1851 etwa 17 Millionen. Baue das Diagramm.',
      categories: ['1801', '1851'],
      data: [8, 17],
      yMax: 20,
      step: 1,
      yLabel: 'Millionen',
      solution: '8 und 17 Millionen',
      explanation: 'Die Zahl hat sich in 50 Jahren rund verdoppelt. Aussagegrenze: Die Zählung zeigt nicht, ob das Wachstum Ursache oder Folge des wirtschaftlichen Wandels war.',
    }),
  ],
  [
    'einkommen',
    'Der Historiker Nicholas Crafts hat das britische Einkommen je Kopf nachträglich geschätzt. Die Werte sind in US-Dollar mit der Kaufkraft von 1970 angegeben.',
    curve({
      question: 'Crafts’ Schätzung für Großbritannien, Einkommen je Kopf in US-Dollar von 1970: 1760 rund 400, 1800 430, 1830 500, 1860 800. Zeichne den Verlauf.',
      xAxis: { min: 1760, max: 1860, step: 20, label: 'Jahr' },
      yAxis: { min: 0, max: 900, step: 100, label: 'US-$ (1970) je Kopf' },
      target: { type: 'samples', points: [[1760, 400], [1800, 430], [1830, 500], [1860, 800]] },
      tolerance: { abs: 50 },
      solution: 'lange flach, ab etwa 1830 deutlich steiler',
      explanation: 'Das Einkommen wuchs zunächst nur langsam. Aussagegrenze: Es handelt sich um rückgerechnete Schätzungen und um Durchschnitte, nicht um Löhne einzelner Gruppen.',
    }),
    'crafts',
  ],
  [
    'crafts-urteil',
    'Durchschnittswerte fassen sehr verschiedene Lebenslagen zusammen. Für die Verteilung braucht man zusätzliche Angaben.',
    mc(
      'Crafts schätzt für die Jahre bis 1830 nur ein sehr langsames Wachstum des Einkommens je Kopf. Welcher Schluss ist am besten gedeckt?',
      'Für viele Arbeiter kann sich die Lage bis dahin auch verschlechtert haben',
      [
        'Für alle Arbeitergruppen hat sich die Lage bis dahin sicher stark verbessert',
        'Die Wirtschaft ist bis dahin nachweislich kleiner geworden als 1760',
        'Die Bevölkerung ist bis dahin nachweislich gleich groß geblieben',
      ],
      'Ein fast gleicher Durchschnitt lässt offen, wie sich Einkommen verteilten. Die übrigen Aussagen behaupten mehr, als die Schätzung hergibt.',
    ),
    'crafts',
  ],
  [
    'faktoren',
    'Für den britischen Vorsprung nennt die Forschung mehrere Bedingungen. Keine davon erklärt ihn allein.',
    classify(
      'Ordne die Bedingungen des britischen Vorsprungs ihrer Art zu.',
      ['Rohstoff, Verkehr', 'Kapital, Markt', 'Recht, Politik'],
      [
        ['Leicht erreichbare Steinkohle', 0],
        ['Kanäle verbinden Gruben und Städte', 0],
        ['Gewinne aus dem Überseehandel stehen zur Anlage bereit', 1],
        ['Kolonien liefern Baumwolle und kaufen Waren', 1],
        ['Keine Zollgrenzen im Inneren des Landes', 2],
        ['Eigentum und Patente werden rechtlich geschützt', 2],
      ],
      'Die Bedingungen wirkten zusammen. Kolonialer Handel beruhte dabei auch auf Zwangsarbeit versklavter Menschen auf Baumwollplantagen.',
    ),
  ],
  [
    'ketten',
    'In der Baumwollverarbeitung zog eine Neuerung oft die nächste nach sich. Ein Engpass an einer Stelle erhöhte den Druck an anderer.',
    cause(
      'Ordne jeder Veränderung der britischen Industrialisierung ihre Folge zu.',
      [
        ['Die Spinnmaschine liefert viel Garn', 'Das Weben wird zum Engpass und wird mechanisiert'],
        ['Wälder liefern zu wenig Holzkohle', 'Eisen wird zunehmend mit Steinkohlenkoks erschmolzen'],
        ['Gruben müssen tiefer abgebaut werden', 'Dampfmaschinen pumpen das Wasser ab'],
        ['Kohle soll billig in die Städte gelangen', 'Kanäle und später Bahnlinien entstehen'],
      ],
      'Die Neuerungen hingen voneinander ab. Deshalb spricht man von einem Geflecht und nicht von einer einzelnen Erfindung.',
    ),
  ],
  [
    'daten',
    'Zwischen den ersten Spinnmaschinen und dem Ende der Getreidezölle lagen rund acht Jahrzehnte. In dieser Zeit wandelten sich Technik, Arbeit und Handelspolitik.',
    timeline({
      mode: 'place',
      question: 'Ordne vier Stationen der britischen Industrialisierung (1769–1851) ein.',
      axis: { min: 1750, max: 1870, step: 1, tickStep: 20 },
      events: [
        { label: 'Watts Patent zur Dampfmaschine', year: 1769, tolerance: 4 },
        { label: 'Fabrikgesetz gegen Kinderarbeit', year: 1833, tolerance: 4 },
        { label: 'Ende der Getreidezölle', year: 1846, tolerance: 2 },
        { label: 'Weltausstellung im Kristallpalast', year: 1851, tolerance: 2 },
      ],
      solution: '1769, 1833, 1846, 1851',
      explanation: 'Technik, Schutzgesetzgebung und Freihandel folgten aufeinander. 1851 stellte sich Großbritannien als Werkstatt der Welt dar.',
    }),
  ],
  [
    'vorsprung',
    'Historiker streiten, warum die Industrialisierung in England früher begann als anderswo. Einfache Antworten aus dem Volkscharakter gelten als unhaltbar.',
    mc(
      'Frankreich hatte um 1770 ebenfalls kluge Erfinder und viele Einwohner. Welche Erklärung für Englands Vorsprung ist am überzeugendsten?',
      'Mehrere günstige Bedingungen trafen dort gleichzeitig zusammen',
      [
        'Allein die Steinkohle erklärt ihn, Kapital und Märkte zählten nicht',
        'Frankreich besaß damals weder Kolonien noch Überseehandel',
        'Die englische Regierung lenkte und finanzierte die Industrie nach Plan',
      ],
      'Kohle, Verkehr, Kapital, Märkte und Recht wirkten zusammen. Eine Erklärung aus dem Charakter eines Volkes lässt sich nicht prüfen.',
    ),
  ],
  [
    'kinderarbeit',
    'Das Fabrikgesetz von 1833 begrenzte in der Textilindustrie die Arbeitszeit von Kindern und Jugendlichen. Es setzte außerdem Aufseher ein.',
    mc(
      'Warum gilt das britische Fabrikgesetz von 1833 als Einschnitt, obwohl Kinder weiter arbeiteten?',
      'Der Staat griff erstmals wirksam kontrolliert in die Fabrikarbeit ein',
      [
        'Der Staat verbot damit jede Arbeit von Menschen unter achtzehn Jahren',
        'Der Staat übernahm damit die Textilfabriken in eigene Verwaltung',
        'Der Staat führte damit eine Versicherung gegen Arbeitsunfälle ein',
      ],
      'Entscheidend waren Grenzen und eine Aufsicht. Frühere Gesetze blieben ohne Kontrolle weitgehend wirkungslos, ein allgemeines Verbot war es nicht.',
    ),
  ],
  [
    'begriffe',
    'Die englische Entwicklung hat Begriffe geprägt, die später auf andere Länder übertragen wurden. Sie betreffen Arbeit, Handel und Interessenvertretung.',
    match(
      'Industrielle Revolution in England: Ordne jedem Begriff die passende Beschreibung zu.',
      [
        ['Verlagssystem', 'Heimarbeit im Auftrag eines Kaufmanns'],
        ['Fabriksystem', 'Zentrale Arbeit an kraftgetriebenen Maschinen'],
        ['Freihandel', 'Warenverkehr ohne Schutzzölle'],
        ['Trade Union', 'Zusammenschluss von Arbeitern eines Gewerbes'],
      ],
      'Staatliche Zuteilung aller Arbeitsplätze nach einem Plan',
      'Die Begriffe beschreiben Arbeitsorganisation, Handelspolitik und Interessenvertretung.',
    ),
  ],
  [
    'uebertragung',
    'Deutsche Unternehmer und Beamte reisten nach England, um Maschinen und Verfahren kennenzulernen. Nachahmung war nicht immer legal.',
    multi(
      'Welche Wege halfen deutschen Staaten im 19. Jahrhundert, vom britischen Vorsprung zu lernen? Wähle alle passenden.',
      ['Studienreisen von Unternehmern und Beamten', 'Anwerbung britischer Fachkräfte', 'Nachbau eingeführter Maschinen'],
      ['Abschottung gegen jede ausländische Technik', 'Verbot gewerblicher Schulen im eigenen Land'],
      'Nachzügler konnten Technik übernehmen und eigene Ausbildung aufbauen. Abschottung und Bildungsverbote hätten das verhindert.',
    ),
  ],
  [
    'vorbild',
    'Nachfolgende Länder mussten den englischen Weg nicht Schritt für Schritt wiederholen. In Deutschland spielten Eisenbahn und Banken eine größere Rolle.',
    source({
      mode: 'text',
      question: 'Prüfe den erfundenen Schülertext zum Ländervergleich: Was ist Befund, was Deutung, was unzulässige Verallgemeinerung?',
      source: example('Vergleich England und Deutschland'),
      categories: ['Befund', 'Deutung', 'zu weit'],
      segments: [
        { text: 'Die mechanische Baumwollspinnerei war in England früher verbreitet als in Deutschland.', category: 'Befund' },
        { text: 'Dieser zeitliche Abstand erklärt vermutlich, warum deutsche Spinner unter Druck britischer Ware gerieten.', category: 'Deutung' },
        { text: 'Jedes Land muss seine Industrialisierung deshalb mit Baumwolle beginnen.', category: 'zu weit' },
        { text: 'In Deutschland trieb der Eisenbahnbau die Nachfrage nach Eisen an.', category: 'Befund' },
        { text: 'Man kann das als Hinweis auf einen eigenen Entwicklungsweg lesen.', category: 'Deutung' },
        { text: 'England ist folglich in allem und für immer das einzig richtige Muster.', category: 'zu weit' },
      ],
      solution: '1 und 4 Befund; 2 und 5 Deutung; 3 und 6 zu weit',
      explanation: 'Vorsichtige Formulierungen wie „vermutlich“ kennzeichnen Deutungen. „Jedes“ und „für immer“ lassen sich nicht belegen.',
    }),
  ],
  [
    'engels-kette',
    'Engels beschrieb 1845 auch, wie sich die Neuerungen in England gegenseitig antrieben. Seine Einleitung verbindet Technik, Rohstoffe und Gewerbe.',
    source({
      mode: 'evidence',
      question: 'Welche Sätze aus Engels’ Einleitung (1845) zeigen, dass eine Neuerung in England die nächste anstieß?',
      statement: 'Engels beschreibt die englische Industrie als Kette, in der ein Fortschritt Nachfrage für den nächsten schafft.',
      source: original('Friedrich Engels', 'Die Lage der arbeitenden Klasse in England', 1845, 'Einleitung, Auszüge'),
      segments: [
        { text: 'Die Dampfmaschine gab den weiten Kohlenlagern Englands erst Bedeutung […].', evidence: true },
        { text: '[…] die Maschinenfabrikation entstand erst jetzt und mit ihr ein neues Interesse an den Eisenbergwerken, die das rohe Material für die Maschinen lieferten […].', evidence: true },
        { text: 'Die eisenreichen Berge Englands waren bisher wenig ausgebeutet worden […].' },
        { text: 'Die Bevölkerung von Birmingham wuchs von 73000 (1801) auf 200000 (1844) […].' },
      ],
      solution: 'Sätze 1 und 2',
      explanation: 'Nur diese beiden Sätze verknüpfen eine Neuerung mit dem, was sie auslöst. Die anderen beschreiben einen früheren Zustand und das Wachstum einer Stadt.',
    }),
    'ketten-kohle',
  ],
  [
    'lebensstandard-gb',
    'Über die Lebenslage in der britischen Industrialisierung streiten optimistische und skeptische Deutungen. Sie stützen sich oft auf verschiedene Zeiträume und Messgrößen.',
    classify(
      'Britische Industrialisierung (1760–1860): Stützt der Befund eher eine optimistische oder eine skeptische Deutung der Lebenslage?',
      ['optimistisch', 'skeptisch'],
      [
        ['Laut Crafts verdoppelt sich das Einkommen je Kopf zwischen 1760 und 1860', 0],
        ['Laut Crafts wächst es bis 1830 nur um etwa 0,3 % im Jahr', 1],
        ['Für die ärmeren zwei Drittel steigt das Einkommen bis 1860 um über 70 %', 0],
        ['Die Einkommen werden zwischen 1790 und 1840 ungleicher verteilt', 1],
        ['Nach Lindert und Williamson verdoppeln sich die Reallöhne von 1819 bis 1851', 0],
        ['Enge und Schmutz der Städte mindern den Nutzen höherer Löhne', 1],
      ],
      'Langfristig sprechen die Zahlen für Gewinne, für die ersten Jahrzehnte und die Lebensumstände bleiben Zweifel. Zeitraum und Maßstab entscheiden mit.',
    ),
    'lebensstandard-gb',
  ],
])

// ---------------------------------------------------------------------------
// 5 Wirtschaftlicher Wandel um 1800
// ---------------------------------------------------------------------------
const WANDEL = topic('wandel', 'Preußische Reformen', [
  [
    'weberfamilien',
    'Engels beschrieb 1845 rückblickend die Weberfamilien vor den Maschinen. Seine Schilderung zeichnet die alte Zeit auffallend freundlich.',
    source({
      mode: 'text',
      question: 'Leitfrage: Wie funktionierte laut Engels (1845) das englische Heimgewerbe vor den Maschinen? Ordne die Sätze nach Arbeit, Absatz und Wohnlage.',
      source: original('Friedrich Engels', 'Die Lage der arbeitenden Klasse in England', 1845, 'Einleitung, Auszüge'),
      categories: ['Arbeit', 'Absatz', 'Wohnlage'],
      segments: [
        { text: 'Vor der Einführung der Maschinen geschah die Verspinnung und Verwebung der Rohstoffe im Hause des Arbeiters.', category: 'Arbeit' },
        { text: 'Frau und Töchter spannen das Garn, das der Mann verwebte oder das sie verkauften, wenn der Familienvater nicht selbst es verarbeitete.', category: 'Arbeit' },
        { text: 'Diese Weberfamilien lebten meist auf dem Lande, in der Nähe der Städte, und konnten mit ihrem Lohn ganz gut auskommen […]', category: 'Wohnlage' },
        { text: '[…] da das Garn und Gewebe an reisende Agenten gegen Auszahlung des Lohns abgeliefert wurde […]', category: 'Absatz' },
      ],
      solution: 'Arbeit: 1 und 2; Wohnlage: 3; Absatz: 4',
      explanation: 'Das Haus war Werkstatt, Händler organisierten den Absatz. Das „gut auskommen“ ist eine Wertung, die der Verfasser als Gegenbild zur Fabrik braucht.',
    }),
    'verlag',
  ],
  [
    'grundrechte-staende',
    'Die Grundrechte von 1848 zogen einen Schlussstrich unter Reste der ständischen und gutsherrlichen Ordnung. Viele Reformen waren vorher nur teilweise umgesetzt.',
    source({
      mode: 'text',
      question: 'Leitfrage: Welche alten Bindungen sollen nach den Grundrechten von 1848 fallen? Ordne nach Stand, bäuerlicher Abhängigkeit und freier Wirtschaft.',
      source: original('Frankfurter Nationalversammlung', 'Gesetz betreffend die Grundrechte des deutschen Volkes', 1848, 'Dezember 1848, Auszüge'),
      categories: ['Stand', 'Abhängigkeit', 'Erwerb'],
      segments: [
        { text: 'Der Adel als Stand ist aufgehoben.', category: 'Stand' },
        { text: 'Die öffentlichen Ämter sind für alle Befähigten gleich zugänglich.', category: 'Stand' },
        { text: 'Jeder Unterthänigkeits- und Hörigkeitsverband hört für immer auf.', category: 'Abhängigkeit' },
        { text: 'Ohne Entschädigung sind aufgehoben: […] Die Patrimonialgerichtsbarkeit und die grundherrliche Polizei, […]', category: 'Abhängigkeit' },
        { text: 'Jeder Deutsche hat das Recht, an jedem Orte des Reichsgebietes seinen Aufenthalt und Wohnsitz zu nehmen, […] jeden Nahrungszweig zu betreiben, […]', category: 'Erwerb' },
      ],
      solution: 'Stand: 1 und 2; Abhängigkeit: 3 und 4; Erwerb: 5',
      explanation: 'Die Sätze greifen Standesvorrechte, gutsherrliche Herrschaft und Beschränkungen des Erwerbs an. Ob sie wirkten, hing vom Ende der Revolution ab.',
    }),
    'grundrechte',
  ],
  [
    'oktoberedikt',
    'Nach der Niederlage gegen Napoleon leitete Preußen Reformen ein. Das Edikt von 1807 betraf Bauern, Güter und Berufswahl.',
    mc(
      'Warum reformierte die preußische Regierung nach 1807 Agrarverfassung und Gewerbe?',
      'Sie wollte nach der Niederlage Leistung und Steuerkraft des Staates heben',
      [
        'Sie wollte die Herrschaft des Adels über die Bauern wieder verschärfen',
        'Sie wollte damit eine vom gesamten Volk gewählte Regierung in Preußen einführen',
        'Sie wollte die Wirtschaft dauerhaft in staatlichen Werkstätten bündeln',
      ],
      'Freie Arbeitskräfte und freie Gewerbe sollten den geschwächten Staat stärken. Es waren Reformen von oben, keine Demokratisierung.',
    ),
  ],
  [
    'abloesung',
    'Die Befreiung aus der Untertänigkeit war nicht kostenlos. Für den Verzicht auf Dienste und Abgaben erhielten Gutsherren häufig Land oder Geld.',
    cause(
      'Ordne jeder Regelung der preußischen Agrarreformen ihre Folge zu.',
      [
        ['Die persönliche Untertänigkeit endet', 'Bauern dürfen Wohnort und Beruf leichter wählen'],
        ['Gutsherren werden mit Land entschädigt', 'Viele Güter wachsen auf Kosten der Höfe'],
        ['Kleine Höfe werden zu klein zum Leben', 'Die Zahl der Landarbeiter ohne eigenen Boden steigt'],
        ['Gemeinsam genutztes Land wird aufgeteilt', 'Arme Familien verlieren Weiderechte'],
      ],
      'Rechtliche Freiheit und wirtschaftliche Unsicherheit entstanden zugleich. Gewinne und Lasten waren sehr ungleich verteilt.',
    ),
  ],
  [
    'gewinner',
    'Zeitgenossen bewerteten die Reformen sehr verschieden. Ein Teil des Adels sah seine Rechte bedroht, andere profitierten.',
    mc(
      'Maßstab: wirtschaftliche Selbstständigkeit der Landbevölkerung. Befunde: Untertänigkeit endet; Ablösung kostet Land; viele werden Landarbeiter. Welches Urteil ist gedeckt?',
      'Mehr rechtliche Freiheit, aber für viele keine wirtschaftliche Selbstständigkeit',
      [
        'Volle Selbstständigkeit, weil mit der Untertänigkeit auch die Lasten entfielen',
        'Weniger Freiheit, weil die Untertänigkeit nach den Reformen fortbestand',
        'Keine Veränderung, weil die Reformen die Landbevölkerung nicht betrafen',
      ],
      'Der Befund trennt Rechtsstellung und wirtschaftliche Lage. Wer nur eine Seite nennt, urteilt verkürzt.',
    ),
  ],
  [
    'gewerbefreiheit',
    'Zünfte regelten, wer ein Handwerk ausüben durfte. Die Gewerbefreiheit beendete oder lockerte diese Beschränkungen in den Staaten zu verschiedenen Zeiten.',
    multi(
      'Welche Folgen konnte die Einführung der Gewerbefreiheit in deutschen Staaten des 19. Jahrhunderts haben? Wähle alle passenden.',
      ['Mehr Menschen eröffnen eigene Werkstätten', 'Der Wettbewerb unter Handwerkern nimmt zu', 'Unternehmer können neue Betriebsformen erproben'],
      ['Zünfte erhalten ein gesetzliches Monopol', 'Meisterprüfungen begrenzen die Betriebe strenger als zuvor'],
      'Freier Zugang fördert Gründungen und Konkurrenz. Für alte Meister konnte das Existenzdruck bedeuten.',
    ),
  ],
  [
    'zollverein',
    'Der Zollverein trat am 1. Januar 1834 in Kraft. Er war ein eigenständiger Zusammenschluss und kein Organ des Deutschen Bundes.',
    map({
      mode: 'select',
      map: 'europa-1815',
      targets: ['oesterreich'],
      regions: ['preussen', 'bayern', 'wuerttemberg', 'sachsen', 'baden', 'hannover', 'oesterreich'],
      question: 'Welcher große Staat des Deutschen Bundes gehörte dem Zollverein von 1834 nicht an und blieb ihm auch später fern?',
      solution: 'Österreich',
      explanation: 'Österreich blieb außerhalb. Damit entstand ein preußisch geprägter Wirtschaftsraum ohne die zweite Großmacht des Bundes.',
    }),
    'zollverein',
  ],
  [
    'zolleinnahmen',
    'Die Einnahmen aus den gemeinsamen Zöllen wurden unter den Mitgliedstaaten verteilt. Sie stärkten die Staatskassen ohne neue Zustimmung von Landtagen zu Steuern.',
    bars({
      question: 'Einnahmen des Zollvereins aus Zöllen (gerundet): 1834 etwa 15 Millionen Taler, 1844 etwa 27 Millionen Taler. Baue das Diagramm.',
      categories: ['1834', '1844'],
      data: [15, 27],
      yMax: 30,
      step: 3,
      yLabel: 'Mio. Taler',
      solution: '15 und 27 Millionen Taler',
      explanation: 'Die Einnahmen stiegen stärker als die Bevölkerung. Aussagegrenze: Auch neue Mitglieder erhöhten die Summe, sie misst also nicht allein das Wachstum des Handels.',
    }),
    'zollverein',
  ],
  [
    'zoll-wirkung',
    'Ein gemeinsames Zollgebiet senkt Kosten an den Binnengrenzen. Politische Einheit folgt daraus nicht automatisch.',
    mc(
      'Im Krieg von 1866 kämpften mehrere Zollvereinsstaaten an der Seite Österreichs. Was zeigt das für die These vom Zollverein als Vorstufe des Reichs?',
      'Wirtschaftliche Bindung legte die politische Entscheidung noch nicht fest',
      [
        'Der Zollverein spielte für die spätere Einigung gar keine Rolle',
        'Der Zollverein zerbrach 1866 und wurde danach nicht fortgeführt',
        'Der Zollverein zwang seine Mitglieder, Preußens Politik zu folgen',
      ],
      'Die Staaten handelten gemeinsam und kämpften 1866 trotzdem gegeneinander. Der Zollverein erleichterte die kleindeutsche Lösung, erzwang sie aber nicht.',
    ),
    'zollverein',
  ],
  [
    'daten',
    'Reformen, Zollpolitik und Verkehr griffen über mehrere Jahrzehnte ineinander. Manche Schritte galten nur für Preußen, andere für viele Staaten.',
    timeline({
      mode: 'place',
      question: 'Ordne vier Schritte des wirtschaftlichen Wandels in Deutschland ein.',
      axis: { min: 1790, max: 1860, step: 1, tickStep: 10 },
      events: [
        { label: 'Oktoberedikt in Preußen', year: 1807, tolerance: 2 },
        { label: 'Preußisches Zollgesetz', year: 1818, tolerance: 2 },
        { label: 'Zollverein in Kraft', year: 1834, tolerance: 2 },
        { label: 'Grundrechte der Paulskirche', year: 1848, tolerance: 2 },
      ],
      solution: '1807, 1818, 1834, 1848',
      explanation: 'Erst wurden Bindungen im Inneren Preußens gelockert, dann Zölle vereinheitlicht, schließlich standesbezogene Rechte für ganz Deutschland in Frage gestellt.',
    }),
  ],
  [
    'alt-neu',
    'Um 1800 bestanden alte und neue Wirtschaftsformen nebeneinander. Der Übergang dauerte je nach Region Jahrzehnte.',
    classify(
      'Deutschland in der ersten Hälfte des 19. Jahrhunderts: Gehört das Merkmal eher zur vorindustriellen oder zur entstehenden industriellen Ordnung?',
      ['vorindustriell', 'industriell'],
      [
        ['Ernteausfall entscheidet über Hunger und Preise', 0],
        ['Zunft bestimmt Zahl der Meister', 0],
        ['Bauern schulden dem Gutsherrn Dienste', 0],
        ['Maschinen geben den Arbeitstakt vor', 1],
        ['Arbeit wird per Vertrag gegen Lohn vergeben', 1],
        ['Kapital wird in Anlagen gebunden', 1],
      ],
      'Die vorindustrielle Ordnung hing stark an Boden und Stand, die industrielle an Kapital, Maschinen und Lohnarbeit.',
    ),
  ],
  [
    'begriffe',
    'Reformpolitik und Wirtschaft brachten Fachbegriffe hervor, die verschiedene Ebenen betreffen. Einige beschreiben Rechte, andere Abgaben oder Herrschaftsformen.',
    match(
      'Wirtschaftlicher Wandel in Deutschland nach 1800: Ordne jedem Begriff die Erklärung zu.',
      [
        ['Ablösung', 'Entschädigung für den Wegfall gutsherrlicher Rechte'],
        ['Gutsherrschaft', 'Herrschaft über Land und die darauf lebenden Menschen'],
        ['Binnenzoll', 'Abgabe an Grenzen innerhalb eines Wirtschaftsraums'],
        ['Gewerbefreiheit', 'Recht, ein Gewerbe ohne Zunftzulassung auszuüben'],
      ],
      'Verbot, das Dorf ohne Erlaubnis des Kaisers zu verlassen',
      'Die Begriffe beschreiben, welche Bindungen die Reformen lösten und was sie dafür verlangten.',
    ),
  ],
  [
    'zoll-ketten',
    'Der Zollverein veränderte Preise, Staatskassen und das Kräfteverhältnis im Bund. Seine Wirkungen lagen auf verschiedenen Ebenen.',
    cause(
      'Deutscher Zollverein ab 1834: Ordne jeder Regelung oder Lage ihre Folge zu.',
      [
        ['Zölle an den Grenzen zwischen den Mitgliedern fallen weg', 'Waren erreichen Käufer in Nachbarstaaten billiger'],
        ['Die Außenzölle werden gemeinsam erhoben und verteilt', 'Regierungen erhalten Geld ohne neue Steuern'],
        ['Österreich bleibt außerhalb', 'Preußen gewinnt als größtes Mitglied an Gewicht'],
        ['Mehrere Staaten einigen sich auf gemeinsame Regeln', 'Maße, Münzen und Tarife werden schrittweise angeglichen'],
      ],
      'Wirtschaftliche, finanzielle und politische Wirkungen griffen ineinander. Eine gemeinsame Regierung entstand daraus nicht.',
    ),
    'zollverein',
  ],
  [
    'abloesbar',
    'Die Grundrechte von 1848 behandelten alte Lasten nicht alle gleich. Manche Rechte fielen sofort weg, andere sollten erst gegen Zahlung enden.',
    source({
      mode: 'text',
      question: 'Frankfurter Grundrechte 1848: Welche alten Lasten fallen ohne Zahlung weg, welche nur gegen Ablösung?',
      source: original('Frankfurter Nationalversammlung', 'Gesetz betreffend die Grundrechte des deutschen Volkes', 1848, 'Dezember 1848, §§ 35–37, gekürzt'),
      categories: ['ohne Zahlung', 'mit Ablösung'],
      segments: [
        { text: 'Ohne Entschädigung sind aufgehoben: […] Die aus dem guts- und schutzherrlichen Verbande fließenden persönlichen Abgaben und Leistungen.', category: 'ohne Zahlung' },
        { text: 'Alle auf Grund und Boden haftenden Abgaben und Leistungen, insbesondere die Zehnten, sind ablösbar […].', category: 'mit Ablösung' },
        { text: 'Die Jagdgerechtigkeit auf fremden Grund und Boden, Jagddienste, Jagdfrohnden und andere Leistungen für Jagdzwecke sind ohne Entschädigung aufgehoben.', category: 'ohne Zahlung' },
        { text: 'Nur ablösbar jedoch ist die Jagdgerechtigkeit, welche erweislich durch einen lästigen mit dem Eigenthümer des belasteten Grundstücks abgeschlossenen Vertrag erworben ist […].', category: 'mit Ablösung' },
      ],
      solution: 'Ohne Zahlung: 1 und 3; mit Ablösung: 2 und 4',
      explanation: 'Persönliche Abhängigkeit sollte ohne Gegenleistung enden. Was am Boden haftete oder vertraglich erworben war, galt als Vermögen und kostete Geld.',
    }),
    'abloesbar',
  ],
  [
    'quellenkritik',
    'Rückblicke auf die Zeit vor den Maschinen schwanken zwischen Verklärung und Abwertung. Beides hat politische Absichten.',
    mc(
      'Ein Bericht von 1845 nennt die Weber der Vormaschinenzeit zufrieden und gesund. Was muss die Quellenkritik zuerst prüfen?',
      'Ob der Verfasser die alte Zeit als Gegenbild zur Gegenwart braucht',
      [
        'Ob der Verfasser die alte Zeit selbst erlebt hat, sonst ist er wertlos',
        'Ob der Text gedruckt erschien und damit als geprüft gelten kann',
        'Ob der Bericht von möglichst vielen Lesern geteilt wurde',
      ],
      'Wer die Fabrik anklagt, hat ein Interesse an einer freundlichen Vergangenheit. Deshalb braucht die Aussage Belege aus anderen Quellen.',
    ),
    'verlag',
  ],
])

// ---------------------------------------------------------------------------
// 6 Soziale Frage und Lösungsansätze: Staat, Kirchen, Unternehmer
// ---------------------------------------------------------------------------
const SOZIAL = topic('sozial', 'Soziale Frage', [
  [
    'botschaft',
    'Die Botschaft wurde im November 1881 im Reichstag verlesen. Drei Jahre zuvor waren sozialdemokratische Vereine verboten worden.',
    source({
      mode: 'text',
      question: 'Leitfrage: Wie begründet die Kaiserliche Botschaft von 1881 die Sozialpolitik? Markiere Begründung, geplante Maßnahme und Wertbezug.',
      source: original('Kaiser Wilhelm I.', 'Kaiserliche Botschaft, 17. November 1881', 1881, 'Auszüge'),
      categories: ['Begründung', 'Maßnahme', 'Wertbezug'],
      segments: [
        { text: 'Schon im Februar dieses Jahres haben Wir Unsere Ueberzeugung aussprechen lassen, daß die Heilung der sozialen Schäden nicht ausschließlich im Wege der Repression sozialdemokratischer Ausschreitungen, sondern gleichmäßig auf dem der positiven Förderung des Wohles der Arbeiter zu suchen sein werde.', category: 'Begründung' },
        { text: 'Ergänzend wird ihm eine Vorlage zur Seite treten, welche sich eine gleichmäßige Organisation des gewerblichen Krankenkassenwesens zur Aufgabe stellt.', category: 'Maßnahme' },
        { text: 'Aber auch diejenigen, welche durch Alter oder Invalidität erwerbsunfähig werden, haben der Gesammtheit gegenüber begründeten Anspruch auf ein höheres Maß staatlicher Fürsorge, als ihnen bisher hat zu Theil werden können.', category: 'Begründung' },
        { text: 'Für diese Fürsorge die rechten Mittel und Wege zu finden, ist eine schwierige, aber auch eine der höchsten Aufgaben jedes Gemeinwesens, welches auf den sittlichen Fundamenten des christlichen Volkslebens steht.', category: 'Wertbezug' },
      ],
      solution: 'Begründung: 1 und 3; Maßnahme: 2; Wertbezug: 4',
      explanation: 'Die Regierung verbindet Verbote („Repression“) mit Fürsorge und beruft sich auf christliche Werte.',
    }),
    'botschaft',
  ],
  [
    'kvg',
    'Das Krankenversicherungsgesetz war das erste der drei großen Versicherungsgesetze. Es erfasste zunächst bestimmte Gruppen von Lohnarbeitern.',
    source({
      mode: 'evidence',
      question: 'Welche Stellen des Krankenversicherungsgesetzes von 1883 zeigen, dass nur Lohnarbeit in bestimmten Bereichen versichert war?',
      statement: 'Versichert wurden nicht alle Menschen, sondern Lohnempfänger in genannten Arbeitsbereichen.',
      source: original('Deutscher Reichstag', 'Gesetz, betreffend die Krankenversicherung der Arbeiter', 1883, '§§ 1 und 52, gekürzt'),
      segments: [
        { text: 'Personen, welche gegen Gehalt oder Lohn beschäftigt sind, […]', evidence: true },
        { text: 'in Bergwerken, […] in Fabriken und Hüttenwerken, […] im Handwerk und in sonstigen stehenden Gewerbebetrieben, […]', evidence: true },
        { text: '[…] nach Maßgabe der Vorschriften dieses Gesetzes gegen Krankheit zu versichern.' },
        { text: 'Die Arbeitgeber haben ein Drittel der Beiträge, welche auf die von ihnen beschäftigten versicherungspflichtigen Personen entfallen, aus eigenen Mitteln zu leisten.' },
      ],
      solution: 'Sätze 1 und 2',
      explanation: 'Die beiden Stellen nennen die Bedingungen: Lohnarbeit und bestimmte Betriebe. Wer nicht gegen Lohn arbeitete, etwa Hausfrauen oder die meisten Selbstständigen, war so nicht erfasst.',
    }),
  ],
  [
    'akteure',
    'Auf die Massenarmut antworteten verschiedene Akteure mit verschiedenen Mitteln. Keiner löste sie allein.',
    classify(
      'Soziale Frage in Deutschland im 19. Jahrhundert: Wer handelte so?',
      ['Staat', 'Kirchen', 'Unternehmer'],
      [
        ['Pflichtversicherung gegen Krankheit', 0],
        ['Gesetz gegen Kinderarbeit in Fabriken', 0],
        ['Das „Rauhe Haus“ für verwahrloste Kinder', 1],
        ['Gesellenvereine mit Unterkunft', 1],
        ['Werkswohnungen für die Belegschaft', 2],
        ['Betriebliche Krankenkasse einer Firma', 2],
      ],
      'Wichern (evangelisch) und Kolping (katholisch) handelten aus kirchlichem Umfeld. Werkswohnungen banden Beschäftigte zugleich an den Betrieb.',
    ),
  ],
  [
    'ziele',
    'Die Sozialgesetze hatten mehrere Zwecke. Zeitgenossen und Historiker gewichten sie unterschiedlich.',
    multi(
      'Welche Ziele verfolgte die Regierung Bismarck mit der Sozialversicherung der 1880er Jahre nachweislich oder nach verbreiteter Forschungsdeutung? Wähle alle passenden.',
      ['Arbeiter an den Staat binden', 'Der Sozialdemokratie Anhänger entziehen', 'Freie Hilfskassen der Arbeiterbewegung zurückdrängen'],
      ['Den Arbeitern das Recht auf Mitregierung geben', 'Die Fabriken in Staatseigentum überführen'],
      'Fürsorge und Herrschaftssicherung gehörten zusammen. Mitregierung oder Verstaatlichung waren nicht Ziel.',
    ),
    'botschaft',
  ],
  [
    'fuersorge-herrschaft',
    'Die Deutung als Fürsorge und die als Herrschaftsmittel schließen sich nicht aus. Entscheidend ist, welche Befunde man heranzieht.',
    mc(
      'Befunde zu Bismarcks Sozialversicherung: Die Botschaft von 1881 nennt Repression und Förderung zusammen; 1878 bis 1890 gelten Verbote. Welches Urteil ist gedeckt?',
      'Die Versicherung diente auch dazu, die Arbeiterbewegung politisch zu schwächen',
      [
        'Die Versicherung sollte die Verbote ablösen und die Verfolgung beenden',
        'Die Versicherung entsprang reiner Fürsorge ohne politische Absicht',
        'Die Versicherung antwortete nur auf Kirchen und hatte mit den Verboten nichts zu tun',
      ],
      'Zuckerbrot und Peitsche wirkten gleichzeitig. Ein reines Geschenk ohne Absicht widerspricht dem Wortlaut der Botschaft.',
    ),
    'botschaft',
  ],
  [
    'ketten',
    'Die soziale Frage hatte verschiedene Ursachen und erzeugte verschiedene Antworten. Manche Antworten waren gesetzlich, andere freiwillig.',
    cause(
      'Soziale Frage in Deutschland: Ordne jedem Problem die zeitgenössische Antwort zu.',
      [
        ['Unfälle an Maschinen', 'Unfallversicherung, getragen von den Arbeitgebern'],
        ['Krankheit nimmt den Verdienst', 'Krankenkassen mit Beiträgen'],
        ['Alter macht erwerbsunfähig', 'Invaliditäts- und Altersversicherung'],
        ['Wohnungsnot in den Städten', 'Werkssiedlungen und Genossenschaften'],
      ],
      'Die Versicherungen von 1883, 1884 und 1889 deckten einzelne Risiken ab. Wohnungsnot blieb vor allem Sache von Kommunen, Firmen und Selbsthilfe.',
    ),
  ],
  [
    'daten',
    'Die Bismarckschen Versicherungen entstanden in den 1880er Jahren nacheinander. Jede deckte ein eigenes Lebensrisiko ab.',
    timeline({
      mode: 'place',
      question: 'Ordne die Wegmarken zu Sozialdemokratie und Sozialgesetzen im Kaiserreich ein.',
      axis: { min: 1875, max: 1895, step: 1, tickStep: 5 },
      events: [
        { label: 'Sozialistengesetz', year: 1878, tolerance: 0 },
        { label: 'Kaiserliche Botschaft', year: 1881, tolerance: 0 },
        { label: 'Krankenversicherung', year: 1883, tolerance: 0 },
        { label: 'Altersversicherung', year: 1889, tolerance: 1 },
      ],
      solution: '1878, 1881, 1883, 1889',
      explanation: 'Das Verbot kam zuerst, dann folgte die Ankündigung sozialer Gesetze und ihre schrittweise Umsetzung.',
    }),
  ],
  [
    'unterschied',
    'Wichern gründete 1833 in Hamburg eine Rettungsanstalt für Kinder, Kolping baute seit den 1840er Jahren Gesellenvereine auf. Beide handelten aus christlicher Überzeugung.',
    mc(
      'Worin liegt im Deutschland des 19. Jahrhunderts der wichtigste Unterschied zwischen kirchlicher Hilfe und Sozialversicherung?',
      'Die Versicherung gewährt einen Rechtsanspruch, die Hilfe beruht auf Zuwendung',
      [
        'Die Versicherung beruht auf Zuwendung, die Hilfe gewährt einen Rechtsanspruch',
        'Die kirchliche Hilfe schrieb ein Gesetz vor, die Versicherung war freiwillig',
        'Die Versicherung half ohne Beiträge, die Kirchen halfen nur gegen Beiträge',
      ],
      'Wer Beiträge zahlte, hatte Anspruch. Fürsorge durch Vereine und Kirchen war freiwillig und an Haltungen der Helfer gebunden.',
    ),
  ],
  [
    'patriarchat',
    'Manche Fabrikherren boten Wohnungen, Läden und Kassen an. Oft verlangten sie dafür Wohlverhalten.',
    source({
      mode: 'text',
      question: 'Analysiere die erfundene Werksordnung: Wo steht eine Leistung, wo eine Bedingung, wo eine Drohung?',
      source: example('Aushang einer Fabrikleitung'),
      categories: ['Leistung', 'Bedingung', 'Drohung'],
      segments: [
        { text: 'Wir stellen unseren Arbeitern Wohnungen zu mäßigem Preis bereit.', category: 'Leistung' },
        { text: 'Berechtigt ist, wer seit zwei Jahren ohne Tadel bei uns arbeitet.', category: 'Bedingung' },
        { text: 'Wer einem sozialistischen Verein beitritt, verliert Stelle und Wohnung.', category: 'Drohung' },
        { text: 'Eine Kasse zahlt im Krankheitsfall einen Teil des Lohns.', category: 'Leistung' },
        { text: 'Anspruch hat, wer regelmäßig seinen Beitrag entrichtet.', category: 'Bedingung' },
        { text: 'Gegeben in der Fabrikleitung.' },
      ],
      solution: 'Leistung: 1 und 4; Bedingung: 2 und 5; Drohung: 3',
      explanation: 'Fürsorge und Kontrolle stehen im selben Aushang. Die Unterschriftzeile ist keine Aussage zur Sache.',
    }),
  ],
  [
    'traeger',
    'Die drei Versicherungen wurden unterschiedlich finanziert. Gerade das war politisch umkämpft.',
    match(
      'Ordne jeder Versicherung des Kaiserreichs ihr Merkmal zu.',
      [
        ['Krankenversicherung', 'Beiträge vor allem von Arbeitern, ein Drittel vom Arbeitgeber'],
        ['Unfallversicherung', 'Kosten tragen allein die Arbeitgeber'],
        ['Altersversicherung', 'Beiträge beider Seiten und ein Zuschuss des Reichs'],
      ],
      'Finanzierung ausschließlich aus Spenden der Kirchen',
      'Die Versicherungen verteilten die Lasten verschieden auf Arbeiter, Arbeitgeber und Reich.',
    ),
  ],
  [
    'grenzen',
    'Die frühe Sozialversicherung deckte nur Teile der Bevölkerung ab und zahlte niedrige Leistungen. Spätere Gesetze weiteten den Kreis der Versicherten aus.',
    mc(
      'Im Kaiserreich setzte die Altersrente nach dem Gesetz von 1889 mit 70 Jahren ein und war niedrig. Welche Folgerung ist gerechtfertigt?',
      'Sie ergänzte andere Einkünfte und sicherte selten allein den Lebensunterhalt',
      [
        'Sie sicherte jedem Alten einen Lebensstandard wie im Berufsleben',
        'Sie half den Betroffenen nicht, weil es keinen Rechtsanspruch gab',
        'Sie ersetzte die Familie vollständig als Stütze im Alter',
      ],
      'Eine niedrige Rente ab hohem Alter half, ersetzte aber weder Lohn noch familiäre Unterstützung. Neu war der Rechtsanspruch.',
    ),
  ],
  [
    'selbsthilfe',
    'Neben Staat, Kirchen und Unternehmern handelten die Betroffenen selbst. Sie gründeten Kassen, Vereine und Genossenschaften.',
    write('Soziale Frage im 19. Jahrhundert: Wie heißt der Zusammenschluss, in dem Mitglieder gemeinsam einkaufen, bauen oder Kredit geben und die Gewinne teilen?', ['Genossenschaft', 'Genossenschaften', 'die Genossenschaft', 'eine Genossenschaft'], 'Hermann Schulze-Delitzsch und Friedrich Wilhelm Raiffeisen förderten Genossenschaften als Form der Selbsthilfe.'),
  ],
  [
    'motive',
    'Wer in der sozialen Frage half, verfolgte meist auch eigene Ziele. Motive und Wirkung sind getrennt zu beurteilen.',
    match(
      'Soziale Frage im 19. Jahrhundert: Ordne jedem Akteur ein typisches Motiv zu.',
      [
        ['Fabrikherr mit Werkswohnungen', 'Geschulte Beschäftigte an den Betrieb binden'],
        ['Regierung Bismarck', 'Arbeiter an den Staat binden und die Sozialdemokratie schwächen'],
        ['Wichern und die Innere Mission', 'Aus christlicher Überzeugung retten und erziehen'],
        ['Genossenschaften', 'Sich durch gemeinsames Wirtschaften selbst helfen'],
      ],
      'Den Privatbesitz an Fabriken durch eine Revolution abschaffen',
      'Ein Motiv schließt Nutzen für die Betroffenen nicht aus. Die Abschaffung des Privatbesitzes forderten sozialistische Parteien, keiner der genannten Akteure.',
    ),
    'motive',
  ],
  [
    'vergleich',
    'Wer Lösungsansätze vergleicht, sollte Reichweite, Rechtsanspruch und Absicht getrennt betrachten. Ein Ansatz kann in einem Punkt stark und in einem anderen schwach sein.',
    mc(
      'Soziale Frage in Deutschland im 19. Jahrhundert, Maßstab: Verlässlichkeit für viele. Welcher Ansatz erfüllt ihn am ehesten, und warum?',
      'Die Pflichtversicherung, weil sie für ganze Gruppen Ansprüche festschreibt',
      [
        'Die Werkswohnung, weil der Betrieb sie auch nach Kündigung sichert',
        'Die kirchliche Anstalt, weil jeder Bedürftige Anspruch auf sie hat',
        'Die Selbsthilfekasse, weil jeder Arbeiter ihr von selbst angehört',
      ],
      'Gesetzliche Pflicht schafft Reichweite und Anspruch. Andere Hilfen waren wertvoll, aber freiwillig und begrenzt.',
    ),
  ],
  [
    'anspruch',
    'Hilfe kann auf einem Gesetz beruhen oder auf der Entscheidung der Helfenden. Davon hängt ab, ob Betroffene sie einfordern können.',
    classify(
      'Soziale Frage in Deutschland: Konnten Betroffene die Hilfe rechtlich einfordern, oder war sie freiwillig?',
      ['einklagbar', 'freiwillig'],
      [
        ['Krankengeld aus der gesetzlichen Versicherung von 1883', 0],
        ['Unfallrente nach dem Gesetz von 1884', 0],
        ['Altersrente nach dem Gesetz von 1889', 0],
        ['Aufnahme eines Kindes in Wicherns Rauhes Haus', 1],
        ['Eine Werkswohnung, die ein Fabrikherr vergibt', 1],
        ['Eine Spendensammlung für arme Weberfamilien', 1],
      ],
      'Die Versicherungsgesetze gaben Versicherten einen Anspruch. Kirchliche, private und betriebliche Hilfe hing vom Willen der Geber ab.',
    ),
    'anspruch',
  ],
])

// ---------------------------------------------------------------------------
// 7 Arbeiterbewegung, Parteien, Gewerkschaften
// ---------------------------------------------------------------------------
const ARBEITER = topic('arbeiter', 'Arbeiterbewegung', [
  [
    'erfurt',
    'Die SPD beschloss 1891 in Erfurt ein neues Programm. Es folgte auf das Ende des Sozialistengesetzes im Jahr zuvor.',
    source({
      mode: 'text',
      question: 'Leitfrage: Was verlangt das Erfurter Programm (1891) für Staat und Alltag? Ordne die Forderungen. Nicht jeder Satz passt in eine Gruppe.',
      source: original('Sozialdemokratische Partei Deutschlands', 'Erfurter Programm', 1891, 'Forderungsteil, Auszüge'),
      categories: ['Wahlrecht', 'Gleichstellung', 'Arbeit'],
      segments: [
        { text: 'Allgemeines, gleiches, direktes Wahl- und Stimmrecht mit geheimer Stimmabgabe aller über 20 Jahre alten Reichsangehörigen ohne Unterschied des Geschlechts für alle Wahlen und Abstimmungen.', category: 'Wahlrecht' },
        { text: 'Abschaffung aller Gesetze, welche die Frau in öffentlich- und privatrechtlicher Beziehung gegenüber dem Manne benachteiligen.', category: 'Gleichstellung' },
        { text: 'Festsetzung eines höchstens acht Stunden betragenden Normalarbeitstages.', category: 'Arbeit' },
        { text: 'Verbot der Erwerbsarbeit für Kinder unter vierzehn Jahren.', category: 'Arbeit' },
        { text: 'Erklärung der Religion zur Privatsache.' },
      ],
      solution: 'Wahlrecht: 1; Gleichstellung: 2; Arbeit: 3 und 4; Satz 5 passt in keine Gruppe',
      explanation: 'Die Partei verbindet politische Rechte mit Schutz in der Arbeit. Das Frauenwahlrecht verlangte sie fast drei Jahrzehnte vor seiner Einführung.',
    }),
    'erfurt',
  ],
  [
    'bernstein',
    'Eduard Bernstein, lange im Londoner Exil, veröffentlichte 1899 eine Schrift, die in der Partei heftigen Streit auslöste. Er hatte dort die Entwicklung der englischen Gewerkschaften beobachtet.',
    source({
      mode: 'evidence',
      question: 'Welche Sätze Eduard Bernsteins (1899) belegen, dass er auf schrittweise Reformen statt auf einen Zusammenbruch setzt?',
      statement: 'Bernstein hält schrittweise Reformen in einem demokratischeren Staat für wichtiger als die Erwartung eines Zusammenbruchs.',
      source: original('Eduard Bernstein', 'Die Voraussetzungen des Sozialismus und die Aufgaben der Sozialdemokratie', 1899, 'Vorwort, Auszüge'),
      segments: [
        { text: 'Ich bin der Anschauung entgegengetreten, daß wir vor einem in Bälde zu erwartenden Zusammenbruch der bürgerlichen Gesellschaft stehen und daß die Sozialdemokratie ihre Taktik durch die Aussicht auf eine solche bevorstehende große soziale Katastrophe bestimmen, beziehungsweise von ihr abhängig machen soll. Das halte ich in vollem Umfange aufrecht.', evidence: true },
        { text: 'Je mehr aber die politischen Einrichtungen der modernen Nationen demokratisirt werden, umsomehr verringern sich die Nothwendigkeiten und Gelegenheiten großer politischer Katastrophen.', evidence: true },
        { text: 'Und weil ich der festen Ueberzeugung bin, daß sich wichtige Epochen in der Entwicklung der Völker nicht überspringen lassen, darum lege ich auf die nächsten Aufgaben der Sozialdemokratie, als den Kampf um das politische Recht der Arbeiter, auf die politische Bethätigung der Arbeiter in Stadt und Gemeinde für die Interessen ihrer Klasse, sowie auf das Werk der wirthschaftlichen Organisation der Arbeiter den allergrößten Werth.', evidence: true },
        { text: 'Ich bin mir durchaus dessen bewußt, daß sie [die nachfolgende Arbeit] in verschiedenen wichtigen Punkten von den Anschauungen abweicht, wie sie in der Theorie von Karl Marx und Friedrich Engels vertreten wurden […].' },
      ],
      solution: 'Sätze 1 bis 3',
      explanation: 'Die Sätze 1 bis 3 lehnen die Zusammenbruchserwartung ab und setzen auf Demokratisierung und schrittweise Arbeit. Satz 4 stellt nur fest, dass er von Marx und Engels abweicht, ohne zu sagen, wie.',
    }),
    'bernstein',
  ],
  [
    'wahlanteile',
    'Die Sozialdemokratie wuchs trotz Verfolgung zu einer Massenpartei. Stimmenanteile und Sitze liefen wegen des Wahlsystems nicht gleich.',
    bars({
      question: 'Stimmenanteile der Sozialdemokratie bei Reichstagswahlen (auf Fünfer gerundet): 1877 etwa 10 %, 1890 etwa 20 %, 1912 etwa 35 %. Baue das Diagramm.',
      categories: ['1877', '1890', '1912'],
      data: [10, 20, 35],
      yMax: 40,
      step: 5,
      yLabel: 'Prozent',
      solution: '10 %, 20 %, 35 %',
      explanation: 'Der Zuwachs zeigt die wachsende Bindung von Wählern. Aussagegrenze: Die Anteile sagen nichts über Sitze, Mitglieder oder die Stimmen der Frauen, die nicht wählen durften.',
    }),
    'wahlen',
  ],
  [
    'mandate',
    'Im Reich galt ein Mehrheitswahlrecht in Wahlkreisen. Deren Zuschnitt blieb seit 1871 unverändert, obwohl die Städte stark wuchsen.',
    mc(
      'Bei der Reichstagswahl 1912 erhielt die SPD rund 35 % der Stimmen, aber nur 110 von 397 Sitzen. Welche Erklärung passt am besten?',
      'Unveränderte Wahlkreise benachteiligten die bevölkerungsreichen Städte',
      [
        'Ein Gesetz sprach der Partei nur ein Viertel der Sitze zu',
        'Die Sitze wurden nach der Steuerleistung der Wähler verteilt',
        'Die Sitze wurden je Bundesstaat nach den Bundesratsstimmen zugeteilt',
      ],
      'Wenn Städte wachsen und die Kreise gleich bleiben, braucht eine städtische Partei mehr Stimmen je Sitz. Die Steuerleistung zählte nur beim preußischen Landtagswahlrecht.',
    ),
    'wahlen',
  ],
  [
    'gewerkschaften-zahl',
    'Die freien Gewerkschaften standen der SPD nahe. Daneben gab es christliche und liberale Verbände.',
    mc(
      'Alle Gewerkschaften hatten 1890 rund 295 000 Mitglieder, 1913 hatten allein die freien rund 2,5 Millionen. Welcher Schluss ist gedeckt?',
      'Die freien Gewerkschaften waren 1913 zu Massenorganisationen geworden',
      [
        'Die Mehrheit aller Erwerbstätigen war 1913 in einer Gewerkschaft organisiert',
        'Die christlichen Verbände waren 1913 längst vollständig verschwunden',
        'Die Zahl der Mitglieder war seit 1890 in jedem einzelnen Jahr gestiegen',
      ],
      'Zwei Messpunkte zeigen ein starkes Wachstum. Über den Anteil an allen Erwerbstätigen, andere Verbände und einzelne Jahre sagen sie nichts.',
    ),
  ],
  [
    'ziele-mittel',
    'Parteien und Gewerkschaften verfolgten verwandte Ziele mit verschiedenen Mitteln. Die Aufgaben waren nicht scharf getrennt.',
    classify(
      'Arbeiterbewegung im Kaiserreich: Ist es eher Aufgabe der Partei oder der Gewerkschaft?',
      ['Partei', 'Gewerkschaft'],
      [
        ['Kandidaten zur Reichstagswahl aufstellen', 0],
        ['Gesetzesanträge im Parlament einbringen', 0],
        ['Tarifverträge aushandeln', 1],
        ['Streikkassen verwalten', 1],
        ['Ein Programm für die Staatsordnung beschließen', 0],
        ['Unterstützung für Reisende im Beruf zahlen', 1],
      ],
      'Parteien zielen auf Gesetzgebung und Staat, Gewerkschaften auf Löhne und Arbeitsbedingungen. Beide waren personell eng verflochten.',
    ),
  ],
  [
    'entwicklung',
    'Die Bewegung entstand aus mehreren Gründungen, die sich später zusammenschlossen oder trennten. Die Namen der Parteien wechselten dabei mehrfach.',
    timeline({
      mode: 'place',
      question: 'Ordne vier Stationen der deutschen Arbeiterbewegung ein.',
      axis: { min: 1860, max: 1925, step: 1, tickStep: 10 },
      events: [
        { label: 'Lassalles Arbeiterverein', year: 1863, tolerance: 2 },
        { label: 'Vereinigung in Gotha', year: 1875, tolerance: 2 },
        { label: 'Erfurter Programm', year: 1891, tolerance: 2 },
        { label: 'Gründung der USPD', year: 1917, tolerance: 2 },
      ],
      solution: '1863, 1875, 1891, 1917',
      explanation: 'Zuerst gründeten sich getrennte Richtungen, 1875 vereinigten sie sich, im Ersten Weltkrieg spaltete sich die Partei erneut.',
    }),
  ],
  [
    'spaltung',
    'Im Ersten Weltkrieg stritt die SPD über die Bewilligung der Kriegskredite. Daraus entstanden neue Parteien.',
    cause(
      'Arbeiterbewegung in Deutschland: Ordne jeder Ursache ihre Folge zu.',
      [
        ['Streit über die Kriegskredite', 'Die USPD entsteht als eigene Partei'],
        ['Die Spartakusgruppe will eine Räteherrschaft', 'Um die Jahreswende 1918/19 wird die KPD gegründet'],
        ['Das Sozialistengesetz verbietet Vereine', 'Die Partei arbeitet illegal und in Wahlen weiter'],
        ['Arbeiter organisieren sich nach Berufen', 'Verbände bilden eine zentrale Generalkommission'],
      ],
      'Innere Konflikte und staatlicher Druck prägten die Organisation. Die Spaltung von 1917/19 wirkte bis in die Weimarer Republik.',
    ),
  ],
  [
    'begriffe',
    'Viele Schlagworte der Bewegung bezeichnen Richtungen oder Verfahren. Manche stammen aus dem Arbeitskampf, andere aus dem Parlament.',
    match(
      'Arbeiterbewegung im Kaiserreich: Ordne jedem Begriff die Beschreibung zu.',
      [
        ['Revisionismus', 'Überprüfung der marxistischen Lehre zugunsten von Reformen'],
        ['Tarifvertrag', 'Abkommen über Lohn und Arbeitszeit für viele Betriebe'],
        ['Aussperrung', 'Arbeitgeber schließen Beschäftigte von der Arbeit aus'],
        ['Fraktion', 'Zusammenschluss der Abgeordneten einer Partei im Parlament'],
      ],
      'Staatliches Verbot jeder Arbeit an Sonn- und Feiertagen',
      'Revisionismus ist eine Richtung in der Theorie, Aussperrung und Tarifvertrag gehören zum Arbeitskampf.',
    ),
  ],
  [
    'sozialistengesetz-folge',
    'Zwischen 1878 und 1890 waren sozialdemokratische Organisationen verboten. Kandidaturen zum Reichstag blieben möglich.',
    mc(
      'Sozialistengesetz 1878–1890: Vereine und Zeitungen wurden verboten, die Stimmen stiegen dennoch deutlich. Welches Urteil ist gedeckt?',
      'Die Verbote schwächten Organisationen, verhinderten aber den Zuspruch nicht',
      [
        'Die Verbote zerstörten die gesamte Bewegung bis 1890 vollständig und dauerhaft',
        'Die Verbote blieben ohne Folgen, weil die Partei legal weiterarbeiten durfte',
        'Die Verbote allein bewirkten den gesamten Zuwachs an Stimmen',
      ],
      'Organisationsverbote und Wahlerfolg schließen sich nicht aus. An die Regierung kam die Partei im Kaiserreich nie.',
    ),
  ],
  [
    'reform-revolution',
    'In der SPD standen radikale Rhetorik und reformorientierte Praxis nebeneinander. Die Spannung wurde nie ganz aufgelöst.',
    mc(
      'Das Erfurter Programm der SPD (1891) sagt im Theorieteil den Untergang des Kleinbetriebs „mit Naturnotwendigkeit“ voraus und fordert zugleich Arbeitsschutz. Wie lässt sich das verstehen?',
      'Die Partei verband eine große Zukunftsprognose mit Reformen für den Alltag',
      [
        'Die Partei lehnte jede Reform ab und wartete allein auf den Zusammenbruch',
        'Die Partei hatte die Theorie gestrichen und nur noch Reformen verlangt',
        'Die Partei wollte den Kleinbetrieb durch Arbeitsschutz dauerhaft retten',
      ],
      'Beide Teile standen nebeneinander. Daran entzündete sich der Revisionismusstreit.',
    ),
    'erfurt',
  ],
  [
    'frauen',
    'Frauen waren vom Reichstagswahlrecht ausgeschlossen. In Preußen durften sie bis 1908 auch nicht politischen Vereinen beitreten.',
    multi(
      'Welche Befunde beschreiben die Lage von Frauen in der Arbeiterbewegung des Kaiserreichs? Wähle alle passenden.',
      ['Kein Wahlrecht zum Reichstag', 'Eigene Forderungen nach Gleichstellung im Programm', 'Vereinsrechtliche Hürden bis 1908'],
      ['Gleiches Wahlrecht seit der Reichsgründung', 'Gesetzlich garantierte gleiche Löhne'],
      'Die Forderungen standen im Programm, rechtlich blieb Gleichheit aus. Erst 1918 kam das Frauenwahlrecht.',
    ),
  ],
  [
    'lassalle-text',
    'Die verschiedenen Richtungen der frühen Arbeiterbewegung stritten über den Weg. Ein erfundener Vortrag macht solche Argumente sichtbar.',
    source({
      mode: 'text',
      question: 'Analysiere den erfundenen Vortrag: Was ist Problembeschreibung, was Weg, was Ziel?',
      source: example('Vortrag in einem Arbeiterverein'),
      categories: ['Problem', 'Weg', 'Ziel'],
      segments: [
        { text: 'Unser Lohn reicht oft kaum für Miete und Brot.', category: 'Problem' },
        { text: 'Darum wollen wir für das gleiche Wahlrecht in allen Staaten werben.', category: 'Weg' },
        { text: 'Am Ende soll niemand mehr aus Not zu jedem Preis arbeiten müssen.', category: 'Ziel' },
        { text: 'Der Arbeitstag dauert in vielen Werkstätten bis in die Nacht.', category: 'Problem' },
        { text: 'Schließt euch zu einer Kasse zusammen, die im Streik hilft.', category: 'Weg' },
        { text: 'Freunde und Kollegen!' },
      ],
      solution: 'Problem: 1 und 4; Weg: 2 und 5; Ziel: 3; Anrede ohne Zuordnung',
      explanation: 'Argumente trennen Lage, Mittel und Ziel. Daran lässt sich prüfen, ob der Weg zum Ziel passt.',
    }),
  ],
  [
    'bernstein-befunde',
    'Bernstein prüfte die Vorhersagen des Kommunistischen Manifests an Beobachtungen seiner Zeit. Damit griff er Grundannahmen der eigenen Partei an.',
    source({
      mode: 'evidence',
      question: 'Mit welchen Sätzen nennt Eduard Bernstein 1899 Beobachtungen, die gegen die Zuspitzungsprognose des Kommunistischen Manifests sprechen?',
      statement: 'Bernstein stützt seine Kritik auf beobachtete Entwicklungen der Gesellschaft.',
      source: original('Eduard Bernstein', 'Die Voraussetzungen des Sozialismus und die Aufgaben der Sozialdemokratie', 1899, 'Vorwort, Auszüge'),
      segments: [
        { text: 'Die Prognose, welche das Kommunistische Manifest der Entwicklung der modernen Gesellschaft stellt, war richtig, soweit sie die allgemeinen Tendenzen dieser Entwicklung kennzeichnete.' },
        { text: 'Die Zahl der Besitzenden ist nicht kleiner, sondern größer geworden.', evidence: true },
        { text: 'Die Mittelschichten ändern ihren Charakter, aber sie verschwinden nicht aus der gesellschaftlichen Stufenleiter.', evidence: true },
        { text: 'Daß in Deutschland man noch daran denken kann, die Gewerkschaften zu knebeln, kennzeichnet nicht den Höhegrad, sondern die Rückständigkeit seiner politischen Entwicklung.' },
      ],
      solution: 'Sätze 2 und 3',
      explanation: 'Mehr Besitzende und fortbestehende Mittelschichten widersprechen der Erwartung zweier immer schrofferer Lager. Satz 1 lobt die Prognose teilweise, Satz 4 kritisiert die Politik in Deutschland.',
    }),
    'bernstein',
  ],
  [
    'erfurt-theorie',
    'Das Erfurter Programm beginnt mit einem theoretischen Teil, auf den konkrete Forderungen folgen. Der erste Teil erklärt, wohin die Entwicklung nach Ansicht der Partei führt.',
    source({
      mode: 'text',
      question: 'Theorieteil des Erfurter Programms der SPD (1891): Ordne die Sätze nach Vorhersage, Weg und Ziel.',
      source: original('Sozialdemokratische Partei Deutschlands', 'Erfurter Programm', 1891, 'Theorieteil, Auszüge'),
      categories: ['Vorhersage', 'Weg', 'Ziel'],
      segments: [
        { text: 'Die ökonomische Entwicklung der bürgerlichen Gesellschaft führt mit Naturnotwendigkeit zum Untergang des Kleinbetriebes […].', category: 'Vorhersage' },
        { text: 'Immer größer wird die Zahl der Proletarier, immer massenhafter die Armee der überschüssigen Arbeiter […].', category: 'Vorhersage' },
        { text: 'Der Kampf der Arbeiterklasse gegen die kapitalistische Ausbeutung ist notwendigerweise ein politischer Kampf.', category: 'Weg' },
        { text: 'Die Arbeiterklasse kann ihre ökonomischen Kämpfe nicht führen und ihre ökonomische Organisation nicht entwickeln ohne politische Rechte.', category: 'Weg' },
        { text: 'Die Sozialdemokratische Partei Deutschlands kämpft also nicht für neue Klassenprivilegien und Vorrechte, sondern für die Abschaffung der Klassenherrschaft und der Klassen selbst […].', category: 'Ziel' },
      ],
      solution: 'Vorhersage: 1 und 2; Weg: 3 und 4; Ziel: 5',
      explanation: 'Die Partei stellt eine Entwicklung als zwangsläufig dar und verlangt dennoch politisches Handeln. Diese Spannung prägte den späteren Richtungsstreit.',
    }),
    'erfurt-theorie',
  ],
])

// ---------------------------------------------------------------------------
// 8 Industrialisierung in Sachsen
// ---------------------------------------------------------------------------
const SACHSEN = topic('sachsen', 'Industrialisierung in Sachsen', [
  [
    'kloeppeln',
    'Die Familienzeitschrift „Die Gartenlaube“ berichtete 1870 über das Erzgebirge. Dort lebten viele Familien vom Spitzenklöppeln.',
    source({
      mode: 'text',
      question: 'Leitfrage: Warum geriet das Klöppeln im Erzgebirge laut „Gartenlaube“ (1870) in Not? Ordne die Sätze nach Zustand, Ursache und Folge.',
      source: original('Die Gartenlaube', 'Die gütige Fee des Erzgebirges', 1870, 'Heft 8, Auszüge'),
      categories: ['Zustand', 'Ursache', 'Folge'],
      segments: [
        { text: 'Die Spitzenklöppelei ist bekanntlich heutzutage einer der am wenigsten lohnenden Erwerbszweige.', category: 'Zustand' },
        { text: 'Die beste Arbeiterin bringt es kaum zum Verdienst von einigen Neugroschen täglich.', category: 'Zustand' },
        { text: 'Die Maschinenspitzen, welche seit dem Jahre 1809 in England gefertigt werden, haben die Handspitzen weit unter ihren Werth herabgedrückt.', category: 'Ursache' },
        { text: 'Die eisernen Arbeiter griffen mit rauher Hand hinein in das Stillleben des Gebirgs.', category: 'Ursache' },
        { text: 'Nur der Verdienst der Arbeit ist so tief gesunken, daß eben nur von einem „Hungerlohn“ die Rede sein kann.', category: 'Folge' },
      ],
      solution: 'Zustand: 1 und 2; Ursache: 3 und 4; Folge: 5',
      explanation: 'Die Zeitschrift führt die Not auf die Maschinenkonkurrenz zurück. „Stillleben“ verklärt das Leben vor der Maschine.',
    }),
    'kloeppeln',
  ],
  [
    'gross-industrie',
    'Ein Sammelwerk von 1893 stellte sächsische Firmen in Wort und Bild vor. Es warb für den Standort.',
    source({
      mode: 'evidence',
      question: 'Welche Sätze eines Sammelwerks von 1893 über Sachsens Industrie zeigen, dass es für den Standort wirbt?',
      statement: 'Der Verfasser preist Sachsen mit übertreibenden Formulierungen.',
      source: original('Verlag Eckert & Pflug', 'Die Groß-Industrie des Königreichs Sachsen in Wort und Bild, Zweiter Teil', 1893, 'Einleitung, Auszüge'),
      segments: [
        { text: 'Sachsen ist das Herz Deutschlands.', evidence: true },
        { text: 'Es gibt keinen Zweig deutscher Industrie, der nicht auch in unserm Vaterlande grünte und Früchte trüge.', evidence: true },
        { text: 'Sachsen ist immer ein Haupt-Industrieland der Welt gewesen.', evidence: true },
        { text: 'Chemnitz ist die wichtigste Industriestadt im Königreich Sachsen und besitzt etwa 80 Baumwollspinnereien mit ungefähr 460 000 Spindeln.' },
        { text: 'Die letzte, große Berufszählung stellte in Sachsen von 3 502 687 Einwohnern für Landwirtschaft, Forstwirtschaft, Tierzucht und Gärtnerei 292 888 […] Berufsangehörige fest.' },
      ],
      solution: 'Sätze 1 bis 3',
      explanation: 'Superlative und Alles-Behauptungen werben. Die Zahlen zu Chemnitz und Einwohnern sind nachprüfbare Angaben, keine Wertung.',
    }),
    'gross',
  ],
  [
    'berufe',
    'Die Berufszählung erfasste, wer in welchem Bereich tätig war. Die Zahlen im Sammelwerk sind gerundet übernommen.',
    bars({
      question: 'Berufsangehörige in Sachsen (auf Fünfzigtausend gerundet, Stand um 1893): Land- und Forstwirtschaft etwa 300, Bergbau, Bau und Industrie etwa 700, Handel und Verkehr etwa 150. Baue das Diagramm (in Tausend).',
      categories: ['Land/Forst', 'Industrie', 'Handel'],
      data: [300, 700, 150],
      yMax: 800,
      step: 50,
      yLabel: 'Tausend',
      solution: '300, 700, 150 Tausend',
      explanation: 'Der gewerbliche Bereich überwog deutlich. Aussagegrenze: Erfasst sind Berufsangehörige zu einem Zeitpunkt; Familien und Nebenerwerb erscheinen nicht vollständig.',
    }),
  ],
  [
    'textil',
    'Die Textilherstellung war in Sachsen besonders stark. Ein Vergleich mit dem Reichsdurchschnitt macht das sichtbar.',
    mc(
      'Laut Sammelwerk waren in Sachsen von 100 Erwerbsfähigen 18 in der Textilindustrie tätig, im Reich nur 5. Was folgt daraus?',
      'Textilkrisen trafen Sachsen vermutlich härter als viele andere Regionen',
      [
        'In Sachsen gab es außerhalb der Textilindustrie kaum andere Gewerbe',
        'Die Textilarbeit war in Sachsen besser bezahlt als im übrigen Reich',
        'Sachsen stellte den größten Teil aller Textilien im Reich her',
      ],
      'Ein hoher Anteil macht eine Region von einer Branche abhängig. Über Löhne oder absolute Mengen sagt der Anteil nichts.',
    ),
  ],
  [
    'schueler-sachsen',
    'Aussagen über eine ganze Region verdecken leicht Unterschiede zwischen Orten und Berufen. Ein Urteil muss Befund und Folgerung auseinanderhalten.',
    source({
      mode: 'text',
      question: 'Prüfe den erfundenen Schülertext über Sachsens Industrialisierung: Was ist Befund, was Deutung, was zu weit verallgemeinert?',
      source: example('Kurzvortrag zur Industrialisierung Sachsens'),
      categories: ['Befund', 'Deutung', 'zu weit'],
      segments: [
        { text: 'In Sachsen arbeiteten um 1890 anteilig weit mehr Menschen in der Textilindustrie als im Reichsdurchschnitt.', category: 'Befund' },
        { text: 'Vermutlich erleichterte die lange Gewerbetradition den Übergang zur Fabrik.', category: 'Deutung' },
        { text: 'Deshalb ging es allen Menschen in Sachsen besser als irgendwo sonst.', category: 'zu weit' },
        { text: 'In Crimmitschau streikten 1903 Textilarbeiterinnen und Textilarbeiter für kürzere Arbeitszeit.', category: 'Befund' },
        { text: 'Der Streik lässt sich als Zeichen für Konflikte um die Verteilung der Gewinne lesen.', category: 'Deutung' },
        { text: 'Jede Fabrikstadt der Welt erlebt darum denselben Ablauf.', category: 'zu weit' },
      ],
      solution: 'Befund: 1 und 4; Deutung: 2 und 5; zu weit: 3 und 6',
      explanation: 'Prüfbare Angaben sind Befunde, vorsichtige Erklärungen sind Deutungen. „Allen“ und „jede“ gehen über die Belege hinaus.',
    }),
    'schueler-sn',
  ],
  [
    'ursachen',
    'Sachsen industrialisierte sich früher als viele andere deutsche Regionen. Mehrere Bedingungen wirkten zusammen.',
    multi(
      'Welche Bedingungen begünstigten im 19. Jahrhundert die frühe Industrialisierung Sachsens? Wähle alle passenden.',
      ['Lange Gewerbetradition und geschulte Heimarbeiter', 'Dichte Besiedlung mit vielen Arbeitskräften', 'Früher Eisenbahnbau wie Leipzig–Dresden'],
      ['Reiche Eisenerz- und Steinkohlelager wie an der Ruhr', 'Ein eigener Seehafen an der Ostsee'],
      'Gewerbe, Bevölkerung und Verkehr förderten die Entwicklung. Große Erzlager wie an der Ruhr und einen Seehafen besaß Sachsen nicht.',
    ),
  ],
  [
    'daten',
    'Von der ersten Fernbahn bis zum großen Textilstreik lagen mehr als sechzig Jahre. In dieser Zeit wurde Sachsen zu einem dicht industrialisierten Land.',
    timeline({
      mode: 'place',
      question: 'Ordne die Stationen der Industrialisierung und ihrer Konflikte in Sachsen ein.',
      axis: { min: 1820, max: 1920, step: 1, tickStep: 20 },
      events: [
        { label: 'Bahn Leipzig–Dresden fertig', year: 1839, tolerance: 4 },
        { label: 'Dresdner Maiaufstand', year: 1849, tolerance: 4 },
        { label: 'Gewerbefreiheit in Sachsen', year: 1861, tolerance: 4 },
        { label: 'Streik in Crimmitschau', year: 1903, tolerance: 4 },
      ],
      solution: '1839, 1849, 1861, 1903',
      explanation: 'Verkehr, Politik, Recht und Arbeitskampf markieren verschiedene Seiten desselben Wandels.',
    }),
  ],
  [
    'crimmitschau',
    'Von August 1903 bis Januar 1904 standen in Crimmitschau Tausende Textilarbeiterinnen und -arbeiter im Streik und in der Aussperrung. Die Stadt lebte vor allem von der Textilindustrie.',
    cause(
      'Streik in Crimmitschau 1903/04: Ordne den Ablauf in Ursache und Wirkung.',
      [
        ['Arbeiter fordern zehn statt elf Stunden', 'Die Fabrikanten lehnen ab und es wird gestreikt'],
        ['In einigen Fabriken wird gestreikt', 'Die Fabrikanten sperren die Belegschaften aus'],
        ['Zuzug von Arbeitswilligen nimmt zu', 'Die Streikleitung bricht den Kampf ab'],
        ['Die Forderung findet im Reich Aufmerksamkeit', 'Die Arbeitszeitfrage wird öffentlich debattiert'],
      ],
      'Der Streik endete ohne Erfolg, machte aber den Zehnstundentag zum politischen Thema.',
    ),
    'crimm',
  ],
  [
    'folge-crimm',
    'Arbeitskämpfe können scheitern und trotzdem nachwirken. Das zeigt der Streik in Crimmitschau.',
    mc(
      'Die streikenden Textilarbeiter von Crimmitschau gaben im Januar 1904 ohne Erfolg auf. Warum gilt der Streik dennoch als bedeutsam?',
      'Er machte den Wunsch nach kürzerer Arbeitszeit reichsweit zum Thema',
      [
        'Er setzte den Zehnstundentag noch im selben Jahr gesetzlich durch',
        'Er beendete die Herrschaft der Fabrikanten über die Textilindustrie',
        'Er führte dazu, dass die Aussperrung gesetzlich abgeschafft wurde',
      ],
      'Der unmittelbare Ausgang war eine Niederlage, die öffentliche Wirkung aber groß. Gesetze folgten erst später.',
    ),
    'crimm',
  ],
  [
    'heimarbeit',
    'Die Fabrik verdrängte das Heimgewerbe nicht sofort. In manchen Gebirgsgegenden hielt es sich lange.',
    cause(
      'Erkläre das Fortbestehen der Heimarbeit in Sachsen: Ordne jeder Bedingung ihre Folge zu.',
      [
        ['Im Gebirgsdorf fehlt anderer Verdienst', 'Familien arbeiten auch für sehr wenig Lohn weiter'],
        ['Maschinen stellen Spitzen billig her', 'Der Preis für Handarbeit sinkt'],
        ['Die Regierung unterhält Klöppelschulen', 'Das Handwerk wird an die nächste Generation weitergegeben'],
        ['Verleger geben Muster und Material aus', 'Die Heimarbeiterinnen hängen vom Abnehmer ab'],
      ],
      'Niedrige Löhne, fehlende Alternativen und Förderung wirkten zusammen. Fortbestehen bedeutete deshalb nicht Wohlstand.',
    ),
  ],
  [
    'kloeppelschulen',
    'Die Familienzeitschrift „Die Gartenlaube“ beließ es 1870 nicht bei der Klage über die Not im Erzgebirge. Sie benannte auch einen Ausweg.',
    source({
      mode: 'evidence',
      question: 'Welche Sätze der „Gartenlaube“ (1870) zeigen, worin der Verfasser die Rettung für die Klöppelei im Erzgebirge sieht?',
      statement: 'Der Verfasser setzt auf bessere Ausbildung, damit die Handarbeit gegen die Konkurrenz bestehen kann.',
      source: original('Die Gartenlaube', 'Die gütige Fee des Erzgebirges', 1870, 'Heft 8, Auszüge'),
      segments: [
        { text: 'Die Kunst der Frau Uttmann ist in Verfall gerathen.' },
        { text: 'Die beste Arbeiterin bringt es kaum zum Verdienst von einigen Neugroschen täglich.' },
        { text: 'Das geeignetste Heilmittel scheint die Weiterbildung der Klöppelei zu sein, damit sie die Concurrenz des Auslandes nicht zu fürchten braucht.', evidence: true },
        { text: 'Mögen die vierundzwanzig Klöppelschulen, welche die Regierung für diesen Zweck der Weiterausbildung gründete und unterhält, ihre Aufgabe segensreich lösen […]!', evidence: true },
      ],
      solution: 'Sätze 3 und 4',
      explanation: 'Die ersten Sätze beschreiben die Not, die beiden letzten den Ausweg: Ausbildung, vom Staat getragen. Ob sie gegen die Maschine genügte, sagt der Text nicht.',
    }),
    'kloeppelschulen',
  ],
  [
    'wandel-arbeit',
    'Von der Stube zur Fabrik änderten sich Ort, Takt und Abhängigkeit der Arbeit. Beide Formen bestanden lange nebeneinander.',
    classify(
      'Sachsen im 19. Jahrhundert: Gehört das eher zur Heimarbeit oder zur Fabrikarbeit?',
      ['Heimarbeit', 'Fabrikarbeit'],
      [
        ['Die ganze Familie arbeitet in der Wohnstube', 0],
        ['Ein Verleger holt die fertige Ware ab', 0],
        ['Feste Arbeitszeiten nach der Werksordnung', 1],
        ['Maschinen mit Dampfantrieb geben den Takt', 1],
        ['Lohn oft nach Stück ohne festen Arbeitsplatz im Betrieb', 0],
        ['Strafen bei Zuspätkommen an der Pforte', 1],
      ],
      'Heimarbeit war räumlich frei, aber vom Abnehmer abhängig. Die Fabrik kontrollierte Zeit und Ablauf.',
    ),
  ],
  [
    'begriffe',
    'Die sächsische Wirtschaftsgeschichte kennt eigene Schwerpunkte und Schlagworte. Städte und Regionen spezialisierten sich auf verschiedene Gewerbe.',
    match(
      'Industrialisierung in Sachsen: Ordne jedem Ort sein Gewerbe zu.',
      [
        ['Chemnitz', 'Maschinenbau und Spinnerei'],
        ['Plauen', 'Spitzen und Stickerei'],
        ['Freiberg', 'Bergbau und Hüttenwesen'],
        ['Leipzig', 'Messe und Buchhandel'],
      ],
      'Seeschifffahrt und Werften',
      'Die Regionen spezialisierten sich. Sachsen liegt im Binnenland.',
    ),
  ],
  [
    'vergleich-urteil',
    'Ein Urteil über Sachsens Entwicklung braucht einen Maßstab. Wachstum und Lebenslage sind zwei verschiedene.',
    mc(
      'Maßstab: Lage der Menschen im Erzgebirge. Befunde: Sachsen ist stark industrialisiert, Klöpplerinnen erhalten Hungerlöhne. Welches Urteil ist gedeckt?',
      'Wachstum im Land bedeutete nicht für alle Regionen und Gruppen bessere Lage',
      [
        'Wachstum im Land bedeutete für alle Menschen und Regionen sofort steigenden Wohlstand',
        'Wachstum im Land gab es nicht, denn im Erzgebirge herrschte bittere Not',
        'Wachstum im Land beruhte allein auf den Spitzen aus dem Erzgebirge',
      ],
      'Durchschnitt und einzelne Gruppen können weit auseinanderliegen. Beide Befunde sind zu berücksichtigen.',
    ),
  ],
  [
    'quelle-art',
    'Werbeschriften, Zeitschriftenartikel und Statistiken geben verschiedene Einblicke. Jede Art hat eigene Grenzen.',
    mc(
      'Für die Frage, wie Arbeiter in Chemnitz um 1893 lebten, liegt nur das werbende Sammelwerk über Firmen vor. Was ist zu tun?',
      'Weitere Quellen heranziehen, weil das Werk die Sicht der Betriebe zeigt',
      [
        'Die Angaben als Bild der Arbeiterlage nehmen, weil Firmen sie kennen',
        'Das Werk ganz verwerfen, weil Werbung nichts Verwertbares enthält',
        'Aus den Spindelzahlen auf die Höhe der Löhne und Mieten schließen',
      ],
      'Ein Werk für Unternehmen kann Fakten nennen, aber kaum die Lage der Beschäftigten. Dafür braucht man etwa Lohnlisten oder Berichte der Betroffenen.',
    ),
    'gross',
  ],
  [
    'voraussetzung-folge',
    'Bei der Industrialisierung einer Region lassen sich Bedingungen, die schon vorher bestanden, von Folgen unterscheiden. Die Grenze ist nicht immer scharf.',
    classify(
      'Industrialisierung Sachsens im 19. Jahrhundert: War das eher eine Voraussetzung oder eine Folge?',
      ['Voraussetzung', 'Folge'],
      [
        ['Eine alte Gewerbetradition mit geübten Arbeitskräften', 0],
        ['Verleger, die schon lange Heimarbeit organisieren', 0],
        ['Wachsende Fabrikstädte wie Chemnitz', 1],
        ['Arbeitskämpfe um die Länge des Fabriktags', 1],
        ['Preisverfall für von Hand geklöppelte Spitzen', 1],
        ['Bergbau und Hüttenwesen seit dem Mittelalter', 0],
      ],
      'Gewerbe, Verlag und Bergbau bestanden vor den Fabriken. Fabrikstädte, Arbeitskämpfe und der Druck auf die Handarbeit entstanden mit dem Wandel.',
    ),
    'voraussetzung',
  ],
])

// ---------------------------------------------------------------------------
// 9 Revolution 1848/49: konservative und liberale Kräfte
// ---------------------------------------------------------------------------
const REVOLUTION = topic('revolution', 'Deutsche Revolution 1848/1849', [
  [
    'volk-nation',
    'Der preußische König veröffentlichte den Aufruf am 21. März 1848, kurz nach den Barrikadenkämpfen in Berlin. Er trug dabei selbst die schwarz-rot-goldenen Farben zur Schau.',
    source({
      mode: 'text',
      question: 'Leitfrage: Wie stellt sich Friedrich Wilhelm IV. im März 1848 an die Spitze? Ordne Gefahr, Anspruch und Versprechen.',
      source: original('Friedrich Wilhelm IV.', 'An mein Volk und die deutsche Nation, 21. März 1848', 1848, 'documentArchiv.de, Auszüge'),
      categories: ['Gefahr', 'Anspruch', 'Versprechen'],
      segments: [
        { text: 'Deutschland ist von innerer Gährung ergriffen und kann durch äußere Gefahr von mehr als einer Seite bedroht werden.', category: 'Gefahr' },
        { text: 'Ich übernehme heute diese Leitung [Deutschlands] für die Tage der Gefahr.', category: 'Anspruch' },
        { text: 'Ich habe heute die alten deutschen Farben angenommen und Mich und Mein Volk unter das ehrwürdige Banner des deutschen Reiches gestellt.', category: 'Anspruch' },
        { text: 'Allgemeine Einführung wahrer constitutioneller Verfassungen, mit Verantwortlichkeit der Minister in allen Einzelstaaten […] werden allein solche höhere und innere Einheit zu bewirken und zu befestigen im Stande sein.', category: 'Versprechen' },
      ],
      solution: 'Gefahr: 1; Anspruch: 2 und 3; Versprechen: 4',
      explanation: 'Der König greift nationale und liberale Forderungen auf und beansprucht zugleich die Führung. Unter dem Druck der Barrikaden gab er nach.',
    }),
    'fw-maerz',
  ],
  [
    'kampfprogramm',
    'Ein halbes Jahr später hatte sich die Lage geändert. Der König notierte intern Bedingungen für ein neues Ministerium.',
    source({
      mode: 'evidence',
      question: 'Welche Sätze Friedrich Wilhelms IV. vom September 1848 belegen, dass er zu Auflösung der Versammlung und Gewalt bereit war?',
      statement: 'Der König ist bereit, die Versammlung aufzulösen und eine Empörung gewaltsam niederzuschlagen.',
      source: original('Friedrich Wilhelm IV.', 'Bedingungen für ein neues Ministerium, 11. September 1848', 1848, 'vertraulich, documentArchiv.de, Auszüge'),
      segments: [
        { text: 'Die Bedingung, unter welcher ich ein neues Ministerium bilde, ist die, daß als sein erster Akt eine königliche Botschaft an die Nationalversammlung in Berlin ergehe, durch welche der Beschluß desselben vom 7. September als ungesetzlich und mit einer verfassungsmäßigen Monarchie unvereinbar annulliert wird.' },
        { text: 'Es versteht sich von selbst, daß mit diesem entscheidendem Schritt der feste Entschluß Hand in Hand gehen muß, allen Konsequenzen desselben furchtlos entgegenzugehen.' },
        { text: 'Protestiert hingegen die Versammlung gegen das Prinzip der Botschaft, so ist die 2. unerläßliche Bedingung die sofortige Auflösung des Landtags.', evidence: true },
        { text: 'Erzeugt dieser Akt eine Empörung in Berlin, so muß 3. dieselbe mit unnachsichtiger Strenge unterdrückt werden.', evidence: true },
      ],
      solution: 'Sätze 3 und 4',
      explanation: 'Auflösung und gewaltsame Unterdrückung nennt er ausdrücklich. Der Kontrast zum Aufruf vom März zeigt, wie sich die Kräfte verschoben hatten.',
    }),
    'fw-september',
  ],
  [
    'kontrast',
    'Aussagen vom März und vom September stammen vom selben Herrscher. Sie entstanden unter sehr verschiedenem Druck.',
    mc(
      'Im März 1848 verspricht der preußische König eine Verfassung, im September plant er intern die Auflösung der Versammlung. Was zeigt der Vergleich am besten?',
      'Zugeständnisse unter Druck banden die alte Ordnung nicht dauerhaft',
      [
        'Der König hielt sein Märzwort und lehnte Gewalt auch später ab',
        'Die Versammlung hatte den König selbst zur Auflösung ermächtigt',
        'Die Revolution hatte schon im März vollständig und endgültig gesiegt',
      ],
      'Sobald Militär und Verwaltung wieder handlungsfähig waren, setzten die Gegner der Revolution auf Gegenmaßnahmen.',
    ),
  ],
  [
    'kraefte',
    'In der Revolution standen Konservative, gemäßigte Liberale und Demokraten gegeneinander. Die Lager waren selbst uneinheitlich.',
    classify(
      'Revolution 1848/49: Wer vertrat diese Haltung am ehesten?',
      ['Konservative', 'Liberale', 'Demokraten'],
      [
        ['Herrschaft des Monarchen aus eigenem Recht bewahren', 0],
        ['Heer und Verwaltung dem König unterstellt lassen', 0],
        ['Konstitutionelle Monarchie mit Zensus oder gestuftem Wahlrecht', 1],
        ['Verfassung durch Vereinbarung mit den Fürsten', 1],
        ['Volkssouveränität und gleiches Wahlrecht der Männer', 2],
        ['Republik statt Monarchie', 2],
      ],
      'Gemäßigte Liberale suchten den Kompromiss mit den Fürsten, Demokraten die Volksherrschaft. Konservative wollten die Monarchie ungeschmälert.',
    ),
  ],
  [
    'problem-liste',
    'Die Nationalversammlung hatte viele Aufgaben gleichzeitig. Sie besaß keine eigene Armee und keine eigene Verwaltung.',
    multi(
      'Welche Umstände schwächten 1848/49 die Frankfurter Nationalversammlung? Wähle alle passenden.',
      ['Keine eigene bewaffnete Macht', 'Streit über Österreichs Zugehörigkeit', 'Erstarken der Regierungen in Wien und Berlin'],
      ['Sie durfte über die Grundrechte nicht beraten', 'Sie wurde von den Fürsten selbst gewählt'],
      'Ohne Gewaltmittel hing ihr Gewicht vom guten Willen der Staaten ab. Die Grundrechte beschloss sie, gewählt wurde sie von männlichen Wählern.',
    ),
  ],
  [
    'ketten',
    'Die Ereignisse 1848/49 griffen ineinander. Ein Erfolg auf einer Seite veränderte die Spielräume der anderen.',
    cause(
      'Revolution 1848/49: Ordne Ursache und Folge.',
      [
        ['Barrikadenkämpfe in Berlin im März', 'Der König gibt nach und verspricht eine Verfassung'],
        ['Wien wird im Herbst 1848 von Truppen erobert', 'Die Gegenrevolution gewinnt Mut'],
        ['Der König lehnt die Kaiserkrone ab', 'Die Reichsverfassung bleibt ohne Oberhaupt'],
        ['Demokraten wollen die Verfassung mit Gewalt durchsetzen', 'Aufstände in Sachsen, Pfalz und Baden'],
      ],
      'Militärische und politische Entscheidungen bestimmten das Ende.',
    ),
  ],
  [
    'machtmittel',
    'Parlament und Regierungen verfügten 1848/49 über sehr verschiedene Arten von Macht. Beschlüsse allein setzen sich nicht durch.',
    classify(
      'Revolution 1848/49: Stand dieses Mittel der Frankfurter Nationalversammlung oder den Regierungen der Einzelstaaten zu Gebote?',
      ['Parlament', 'Regierungen'],
      [
        ['Das Ansehen, aus Wahlen in den deutschen Staaten hervorgegangen zu sein', 0],
        ['Grundrechte für alle Deutschen verkünden', 0],
        ['Eine Verfassung für ganz Deutschland beschließen', 0],
        ['Stehende Truppen gegen Aufstände einsetzen', 1],
        ['Über eine eingespielte Beamtenschaft verfügen', 1],
        ['Mit dem vorhandenen Apparat Steuern einziehen', 1],
      ],
      'Die Versammlung hatte Legitimation und das Wort, die Regierungen Zwangsmittel und Verwaltung. Als diese wieder handlungsfähig waren, verschob sich das Gewicht.',
    ),
    'machtmittel',
  ],
  [
    'reihenfolge',
    'Die Abfolge macht verständlich, warum die Verfassung kaum Wirkung entfalten konnte. Während das Parlament beriet, veränderte sich die Machtlage.',
    sort(
      'Revolution 1848/49: Ordne chronologisch (ältestes zuerst).',
      ['Die Nationalversammlung tritt in der Paulskirche zusammen', 'Österreichs Truppen erobern Wien zurück', 'Die Reichsverfassung wird verkündet', 'Der preußische König lehnt die Krone ab', 'Die Festung Rastatt kapituliert'],
      'Mai 1848, Oktober 1848, März 1849, April 1849, Juli 1849.',
    ),
  ],
  [
    'blum',
    'Der Leipziger Abgeordnete Robert Blum reiste 1848 nach Wien und schloss sich den Verteidigern an. Er gehörte zur demokratischen Linken der Nationalversammlung.',
    mc(
      'Blum wurde im November 1848 trotz seines Mandats hingerichtet. Was zeigte das den Zeitgenossen?',
      'Die wiedererstarkten Regierungen achteten das Parlament nicht mehr',
      [
        'Die Immunität galt weiter, Blum war nur kein Abgeordneter mehr',
        'Die Revolutionäre hatten sich in Wien gegen die Regierung durchgesetzt',
        'Die Zentralgewalt in Frankfurt konnte ihre Abgeordneten schützen',
      ],
      'Die österreichische Militärjustiz ignorierte die Immunität. Das war ein Zeichen für das Kräfteverhältnis.',
    ),
  ],
  [
    'urteil',
    'Für das Scheitern werden verschiedene Ursachen genannt. Monokausale Erklärungen greifen zu kurz.',
    mc(
      'Welches Urteil über das Scheitern der Revolution von 1848/49 ist am besten begründet?',
      'Innere Spaltungen und das Erstarken der alten Mächte wirkten zusammen',
      [
        'Allein der Streit um Österreich verhinderte jede Einigung',
        'Allein die Ablehnung der Krone entschied über das gesamte Ergebnis',
        'Allein die fehlende Armee entschied, die Spaltungen zählten nicht',
      ],
      'Unterschiedliche Ziele von Liberalen und Demokraten und wieder handlungsfähige Regierungen griffen ineinander.',
    ),
  ],
  [
    'gemaessigte',
    'Viele Liberale fürchteten neben der Reaktion auch eine soziale Revolution. Das beeinflusste ihre Politik.',
    source({
      mode: 'text',
      question: 'Analysiere die erfundene Rede eines gemäßigten Liberalen: Was sind Ziel, Sorge und Vorschlag?',
      source: example('Rede im Vorparlament'),
      categories: ['Ziel', 'Sorge', 'Vorschlag'],
      segments: [
        { text: 'Wir wollen einen Rechtsstaat mit gewählter Vertretung.', category: 'Ziel' },
        { text: 'Die Straße darf die Gesetze nicht diktieren, sonst fällt jede Ordnung.', category: 'Sorge' },
        { text: 'Darum sollten wir mit den Fürsten verhandeln statt sie zu stürzen.', category: 'Vorschlag' },
        { text: 'Ohne Pressefreiheit gibt es keine Öffentlichkeit, die wir meinen.', category: 'Ziel' },
        { text: 'Wer alles auf einmal fordert, ruft die Truppen auf den Plan.', category: 'Sorge' },
        { text: 'Lasst uns einen Ausschuss bilden, der einen Entwurf vorlegt.', category: 'Vorschlag' },
      ],
      solution: 'Ziel: 1 und 4; Sorge: 2 und 5; Vorschlag: 3 und 6',
      explanation: 'Die Haltung erklärt, warum Liberale oft den Kompromiss suchten und sich mit den Demokraten überwarfen.',
    }),
  ],
  [
    'deutschland-loesung',
    'Die Frage, welche Gebiete zum neuen Staat gehören sollten, spaltete die Versammlung. Österreich war ein Vielvölkerreich.',
    map({
      mode: 'select',
      map: 'europa-1815',
      targets: ['oesterreich-ausserhalb'],
      regions: ['preussen', 'preussen-ausserhalb', 'oesterreich', 'oesterreich-ausserhalb', 'bayern', 'sachsen'],
      question: 'Die Nationalversammlung wollte zunächst nur Österreichs Bundesländer in den neuen Staat aufnehmen. Welches österreichische Gebiet wäre außen vor geblieben?',
      solution: 'Österreichs Gebiete außerhalb des Deutschen Bundes',
      explanation: 'Österreich hätte seine nichtdeutschen Länder trennen müssen. Gerade das lehnte die Regierung in Wien ab.',
    }),
  ],
  [
    'sachsen-mai',
    'In Dresden wurde im Mai 1849 gekämpft, nachdem der König die Verfassung abgelehnt und die Kammern aufgelöst hatte. Preußische Truppen halfen, den Aufstand niederzuschlagen.',
    mc(
      'Warum erhoben sich 1849 in Dresden, der Pfalz und Baden Menschen?',
      'Sie wollten die beschlossene Reichsverfassung gegen die Fürsten durchsetzen',
      [
        'Sie wollten die Reichsverfassung verhindern und den Bund erhalten',
        'Sie wollten allein höhere Löhne in den Fabriken der Städte erreichen',
        'Sie wollten Österreich die Führung eines neuen Kaiserreichs sichern',
      ],
      'Die „Reichsverfassungskampagne“ war der letzte Versuch, die Verfassung zu retten. Sie wurde mit Truppen niedergeschlagen.',
    ),
  ],
  [
    'begriffe',
    'Die Revolution brachte Gremien und Begriffe hervor, die verschiedene Stufen des Verfassungsprozesses bezeichnen. Nicht alle hatten rechtliche Macht.',
    match(
      'Revolution 1848/49: Ordne jedem Begriff die passende Beschreibung zu.',
      [
        ['Vorparlament', 'Versammlung, die die Wahl zur Nationalversammlung vorbereitete'],
        ['Reichsverweser', 'Vorläufiges Oberhaupt, Erzherzog Johann von Österreich'],
        ['Kleindeutsche Lösung', 'Einigung ohne Österreich unter Preußens Führung'],
        ['Reaktion', 'Rückkehr der alten Kräfte zur Macht nach 1848'],
      ],
      'Vom König ernannte Regierung der Republik in Frankfurt',
      'Vorparlament und Reichsverweser gehören zum Aufbau von 1848, die anderen Begriffe zur Streitfrage und zum Ende.',
    ),
  ],
  [
    'justiz',
    'Die Grundrechte von 1848 enthielten auch Regeln für die Gerichte. Sie richteten sich gegen Eingriffe der Regierungen in Verfahren.',
    source({
      mode: 'evidence',
      question: 'Welche Sätze der Frankfurter Grundrechte (1848) sollten Angeklagte vor Eingriffen der Regierung in die Justiz schützen?',
      statement: 'Die Regierung soll nicht bestimmen können, wer urteilt und wie.',
      source: original('Frankfurter Nationalversammlung', 'Gesetz betreffend die Grundrechte des deutschen Volkes', 1848, 'Dezember 1848, §§ 22, 32, 42'),
      segments: [
        { text: 'Die richterliche Gewalt wird selbstständig von den Gerichten geübt. Cabinets- und Ministerialjustiz ist unstatthaft.', evidence: true },
        { text: 'Niemand darf seinem gesetzlichen Richter entzogen werden. Ausnahmegerichte sollen nie stattfinden.', evidence: true },
        { text: 'Die Wissenschaft und ihre Lehre ist frei.' },
        { text: 'Das Eigenthum ist unverletzlich.' },
      ],
      solution: 'Sätze 1 und 2',
      explanation: 'Unabhängige Gerichte und das Verbot von Ausnahmegerichten begrenzen den Zugriff der Regierung. Wissenschaft und Eigentum sind andere Schutzbereiche.',
    }),
    'justiz',
  ],
])

const rv71 = original('Deutsches Reich', 'Verfassung des Deutschen Reiches', 1871, 'Auszüge')

// ---------------------------------------------------------------------------
// 10 Nation, Militarismus, Festkultur im Kaiserreich
// ---------------------------------------------------------------------------
const FEST = topic('fest', 'Sedantag', [
  [
    'aufsatz',
    'Am 2. September erinnerte man im Kaiserreich an den Sieg bei Sedan 1870. Ein Schulaufsatz von 1912 aus Bargteheide schildert die Feier.',
    source({
      mode: 'text',
      question: 'Schulaufsatz einer Schülerin aus Bargteheide über die Sedanfeier (1912): Welche Sätze beschreiben das Geschehen, welche werten?',
      source: original('Schülerin aus Bargteheide', 'Schulaufsatz zur Sedanfeier, 12. September 1912', 1912, 'Auszüge, nach der Überlieferung der Ortsschule'),
      categories: ['Beschreibung', 'Wertung'],
      segments: [
        { text: 'Im geschlossenen Zug marschierten wir, voran unser Pfeifen- und Trommelkorps, nach dem Turnspielplatz.', category: 'Beschreibung' },
        { text: 'Des Abends wurde eine Stunde getanzt.', category: 'Beschreibung' },
        { text: 'Die Schlacht bei Sedan war nicht die gewaltigste, aber die bedeutendste Schlacht, weil Napoleon gefangen genommen wurde.', category: 'Wertung' },
        { text: 'Der Sedantag ist darum der bedeutungsvollste Tag.', category: 'Wertung' },
      ],
      solution: 'Beschreibung: 1 und 2; Wertung: 3 und 4',
      explanation: 'Die ersten beiden Sätze berichten, was geschah, und zeigen, wie die Kinder eingebunden waren. Die Wertung wirkt wie aus der Schule übernommen, denn Aufsätze wurden für Lehrkräfte geschrieben.',
    }),
    'sedan',
  ],
  [
    'quellenwert',
    'Schulaufsätze sind echte Zeugnisse, entstanden aber unter Aufsicht. Was Kinder schreiben, sollte oft Erwartungen erfüllen.',
    mc(
      'Was verrät der Schulaufsatz über die Sedanfeier am zuverlässigsten?',
      'Welche Bedeutung der Tag in der Schule vermittelt bekommen sollte',
      [
        'Was alle Familien des Ortes privat über den Krieg von 1870 dachten',
        'Wie viele Soldaten in der Schlacht bei Sedan ums Leben gekommen sind',
        'Wie begeistert die Kinder in anderen Teilen des Reichs feierten',
      ],
      'Ein Aufsatz zeigt Vermittlung und Anpassung. Private Meinungen und das ganze Reich kann er nicht belegen.',
    ),
  ],
  [
    'gegner',
    'Der Sedantag wurde nie reichsweit gesetzlicher Feiertag. Manche Gruppen lehnten ihn ausdrücklich ab.',
    classify(
      'Zum Sedantag im Kaiserreich: Wer hielt aus welchem Grund Abstand?',
      ['Katholiken', 'Sozialdemokraten', 'Staatsspitze'],
      [
        ['Bischof Ketteler untersagt 1874 das Glockenläuten', 0],
        ['Im Kulturkampf sehen viele im Fest eine protestantisch geprägte Feier', 0],
        ['Sie begehen dagegen den 18. März zum Gedenken an die Pariser Kommune', 1],
        ['Sie kritisieren Krieg und Hurrapatriotismus', 1],
        ['Wilhelm I. will keinen amtlichen Feiertag daraus machen', 2],
      ],
      'Das Fest sollte verbinden, schloss aber Teile der Gesellschaft aus oder stieß sie ab.',
    ),
  ],
  [
    'wehrpflicht',
    'Die Verfassung von 1871 regelte die Wehrpflicht für das ganze Reich. Die Armee war eng mit dem Kaiser verbunden.',
    source({
      mode: 'evidence',
      question: 'Welche Sätze der Reichsverfassung von 1871 belegen, dass das Heer an den Kaiser und nicht an das Parlament gebunden war?',
      statement: 'Das Heer ist vor allem an den Kaiser gebunden und nicht an das Parlament.',
      source: rv71,
      segments: [
        { text: 'Jeder Deutsche ist wehrpflichtig und kann sich in Ausübung dieser Pflicht nicht vertreten lassen.' },
        { text: 'Die gesammte Landmacht des Reichs wird ein einheitliches Heer bilden, welches in Krieg und Frieden unter dem Befehle des Kaisers steht.', evidence: true },
        { text: 'Alle Deutsche Truppen sind verpflichtet, den Befehlen des Kaisers unbedingte Folge zu leisten.', evidence: true },
        { text: 'Jeder wehrfähige Deutsche gehört sieben Jahre lang, in der Regel vom vollendeten 20. bis zum beginnenden 28. Lebensjahre, dem stehenden Heere […] und die folgenden fünf Lebensjahre der Landwehr an.' },
      ],
      solution: 'Sätze 2 und 3',
      explanation: 'Befehlsgewalt und Gehorsamspflicht liegen beim Kaiser. Die Sätze zur Dienstpflicht regeln nur, wer wie lange dient.',
    }),
    'militaer',
  ],
  [
    'militarismus',
    'Mit Militarismus bezeichnet man, dass militärische Werte und Formen weit in das zivile Leben hineinwirken. Kriegervereine hatten Millionen Mitglieder.',
    multi(
      'Welche Befunde sprechen für Militarismus in der Gesellschaft des Kaiserreichs? Wähle alle passenden.',
      ['Reserveoffizier gilt als hoher gesellschaftlicher Rang', 'Kriegervereine pflegen Uniform und Paraden', 'Kinder tragen Matrosenanzüge als Alltagskleidung'],
      ['Ein Gesetz verbietet Uniformen bei allen Volksfesten', 'Militärische Ränge gelten im Bürgertum als unfein'],
      'Ansehen, Vereine und Kleidung zeigen die Wirkung militärischer Vorbilder. Über das Ausmaß streitet die Forschung.',
    ),
    'militaer',
  ],
  [
    'koepenick',
    'Der Schuhmacher Wilhelm Voigt verhaftete 1906 in einer Hauptmannsuniform mit Soldaten den Bürgermeister von Köpenick und nahm die Stadtkasse mit. Der Fall machte weit über Berlin hinaus Schlagzeilen.',
    mc(
      'Warum wurde die Geschichte des „Hauptmanns von Köpenick“ als Kritik am Obrigkeitsstaat gelesen?',
      'Die Uniform allein genügte, damit Soldaten und Beamte gehorchten',
      [
        'Voigt legte einen echten Haftbefehl vor, dem alle folgen mussten',
        'Die Soldaten weigerten sich, ohne schriftlichen Befehl zu handeln',
        'Der Bürgermeister rief die Bürger zum Widerstand gegen das Heer auf',
      ],
      'Der Gehorsam galt dem Rang, nicht der Person oder dem Recht. Viele Zeitgenossen spotteten darüber.',
    ),
  ],
  [
    'denkmaeler',
    'Im Kaiserreich entstanden viele Denkmäler, die die neue Einheit feierten. Sie verbanden Gegenwart mit Vergangenheit.',
    match(
      'Ordne jedem Denkmal seine Deutung zu.',
      [
        ['Niederwalddenkmal', 'Germania über dem Rhein erinnert an den Sieg über Frankreich'],
        ['Hermannsdenkmal', 'Der Cherusker Arminius als Vorläufer der deutschen Einheit'],
        ['Kyffhäuserdenkmal', 'Kaiser Wilhelm I. als Erfüller der Barbarossa-Sage'],
      ],
      'Ein Denkmal für die Gefallenen der Barrikadenkämpfe von 1848',
      'Die Denkmäler setzten Kaiser und Reich in eine lange Geschichte und deuteten sie als Ziel.',
    ),
  ],
  [
    'festtage',
    'Feste und Gedenktage wechselten mit den politischen Ordnungen. Denkmäler blieben oft länger bestehen als die Feiern.',
    timeline({
      mode: 'place',
      question: 'Ordne die Wegmarken der deutschen Fest- und Gedenkkultur zwischen 1870 und 1919 ein.',
      axis: { min: 1860, max: 1930, step: 1, tickStep: 10 },
      events: [
        { label: 'Schlacht bei Sedan', year: 1870, tolerance: 1 },
        { label: 'Hermannsdenkmal fertig', year: 1875, tolerance: 2 },
        { label: 'Niederwalddenkmal fertig', year: 1883, tolerance: 2 },
        { label: 'Ende der Sedanfeiern', year: 1919, tolerance: 2 },
      ],
      solution: '1870, 1875, 1883, 1919',
      explanation: 'Das Weimarer Innenministerium ließ 1919 keine Sedanfeiern mehr ausrichten. Die Denkmäler blieben bestehen.',
    }),
  ],
  [
    'integration',
    'Feste können verbinden und ausgrenzen. Beides kann gleichzeitig geschehen. Entscheidend ist, wer mitfeiert und wer fernbleibt.',
    mc(
      'Kaiserreich: Schulen und Kriegervereine feiern Sedan, viele Katholiken und Sozialdemokraten halten Abstand. Welches Urteil ist gedeckt?',
      'Das Fest stiftete Zusammenhalt für viele, aber nicht für die ganze Nation',
      [
        'Das Fest stiftete dauerhaften Zusammenhalt für die gesamte Bevölkerung des Reichs',
        'Das Fest spaltete nur und verband keine Gruppe miteinander',
        'Das Fest hätte als gesetzlicher Feiertag alle Gruppen geeint',
      ],
      'Integration und Ausgrenzung stehen nebeneinander. Ein Urteil muss beide Befunde nennen.',
    ),
  ],
  [
    'rede',
    'Festreden im Kaiserreich verbanden oft Gedenken mit politischer Botschaft. Redner waren häufig Lehrer, Pfarrer oder Vereinsvorsitzende.',
    source({
      mode: 'text',
      question: 'Analysiere die erfundene Festrede: Wo steht Gedenken, wo Feindbild, wo Mahnung nach innen?',
      source: example('Festrede zum 2. September'),
      categories: ['Gedenken', 'Feindbild', 'Mahnung'],
      segments: [
        { text: 'Wir ehren heute alle, die für die Einheit gefallen sind.', category: 'Gedenken' },
        { text: 'Jenseits des Rheins lauert der alte Feind auf Rache.', category: 'Feindbild' },
        { text: 'Darum darf niemand im Innern die Einheit durch Parteihader schwächen.', category: 'Mahnung' },
        { text: 'Noch klingen uns die Namen der Schlachten im Ohr.', category: 'Gedenken' },
        { text: 'Seht auf jene Nachbarn, die nur auf unsere Schwäche warten.', category: 'Feindbild' },
        { text: 'Wer jetzt nörgelt, hilft denen draußen.', category: 'Mahnung' },
      ],
      solution: 'Gedenken: 1 und 4; Feindbild: 2 und 5; Mahnung: 3 und 6',
      explanation: 'Feindbilder nach außen dienten dazu, Kritik im Innern als Schwäche abzuwerten.',
    }),
  ],
  [
    'schule',
    'Schule, Militär und Vereine vermittelten nationale Werte. Jede Einrichtung tat das auf ihre Weise.',
    cause(
      'Ordne jeder Institution des Kaiserreichs ihre typische Wirkung zu.',
      [
        ['Schulfeiern mit Liedern und Aufsätzen', 'Kinder lernen eine feste Deutung der Siege'],
        ['Wehrdienst junger Männer', 'Drill und Gehorsam werden zur Alltagserfahrung'],
        ['Kriegervereine der Veteranen', 'Kriegserinnerung wird dauerhaft weitergepflegt'],
        ['Kaisergeburtstag mit Paraden', 'Die Monarchie erscheint als Mittelpunkt der Nation'],
      ],
      'Die Einrichtungen ergänzten sich und erreichten verschiedene Altersgruppen.',
    ),
  ],
  [
    'forschung',
    'Wie tief der Militarismus in die Gesellschaft reichte, wird unterschiedlich beurteilt. Neben Jubel gab es auch Spott und Widerspruch.',
    mc(
      'Eine Deutung sieht die ganze Gesellschaft des Kaiserreichs militarisiert. Welcher Befund würde sie am ehesten einschränken?',
      'Viele Menschen nahmen an Feiern aus Geselligkeit teil oder blieben fern',
      [
        'Viele Menschen trugen bei Feiern gern Abzeichen und alte Uniformen',
        'Viele Menschen schätzten den Rang eines Reserveoffiziers sehr hoch',
        'Viele Menschen traten einem Kriegerverein in ihrem Wohnort bei',
      ],
      'Teilnahme muss keine Überzeugung bedeuten, und Fernbleiben zeigt Grenzen. Die anderen Befunde stützen die These.',
    ),
  ],
  [
    'einbinden',
    'Ein Fest kann Zugehörigkeit schaffen und zugleich festlegen, wer nicht dazugehört. Beides zeigt sich in Ablauf, Deutung und Reaktionen.',
    classify(
      'Sedantag im Kaiserreich: Wirkte das eher einbindend oder ausgrenzend?',
      ['einbindend', 'ausgrenzend'],
      [
        ['Schulkinder ziehen gemeinsam zum Turnplatz und spielen dort', 0],
        ['Kinder aus umliegenden Dörfern nehmen an Wettspielen teil', 0],
        ['Zum Schluss singen alle gemeinsam ein Lied', 0],
        ['Redakteure werden wegen Protesten gegen das Fest verhaftet', 1],
        ['Das Fest erscheint Katholiken als Triumph des protestantischen Lagers', 1],
        ['Sozialdemokraten werden als Gegner der Nation hingestellt, weil sie nicht mitfeiern', 1],
      ],
      'Gemeinsames Handeln band viele ein. Wer das Fest ablehnte, konnte dagegen als Außenseiter oder Gegner behandelt werden.',
    ),
    'einbinden',
  ],
  [
    'wandel-sedan',
    'Der Sedantag war kein gesetzlicher Feiertag des Reiches und wurde dennoch vielerorts begangen. Sein Rang hing von Entscheidungen und Haltungen ab.',
    cause(
      'Sedantag 1871–1919: Ordne jeder Entscheidung oder Haltung ihre Folge zu.',
      [
        ['Wilhelm I. will keinen amtlichen Feiertag daraus machen', 'Der Tag bleibt ohne reichsweiten gesetzlichen Rang'],
        ['Das preußische Kultusministerium ordnet Schulfeiern an', 'Die Feier wird für viele Kinder zum festen Brauch'],
        ['Der Kulturkampf belastet das Verhältnis zur katholischen Kirche', 'Viele Katholiken boykottieren die Feiern'],
        ['Die Regierung der Weimarer Republik sieht das Fest als überholt an', 'Amtliche Sedanfeiern enden 1919'],
      ],
      'Staatliche Stellen förderten das Fest, ohne es zum gesetzlichen Feiertag zu machen. Ablehnung und Regimewechsel begrenzten seine Wirkung.',
    ),
    'sedan-rang',
  ],
  [
    'lied',
    'Zum Schluss der Feier in Bargteheide sangen die Kinder das „Lied der Deutschen“. Hoffmann von Fallersleben hatte es 1841 gedichtet, als es weder Nationalstaat noch Kaiser gab.',
    source({
      mode: 'evidence',
      question: 'Welche Sätze im Schulaufsatz aus Bargteheide (1912) zeigen, dass die Sedanfeier an die Nation binden sollte?',
      statement: 'Die Feier verband das örtliche Fest mit einem nationalen Bekenntnis.',
      source: original('Schülerin aus Bargteheide', 'Schulaufsatz zur Sedanfeier, 12. September 1912', 1912, 'Auszüge, nach der Überlieferung der Ortsschule'),
      segments: [
        { text: 'Wir hatten eine besondere Feier am Nachmittag.' },
        { text: 'Zum Schluß sangen wir: „Deutschland, Deutschland über alles“, und so war die schöne Feier beendet.', evidence: true },
        { text: 'Aus den umliegenden Dörfern waren die Knaben gekommen, um an den Wettspielen teilzunehmen.' },
        { text: 'Die Schlacht bei Sedan war nicht die gewaltigste, aber die bedeutendste Schlacht, weil Napoleon gefangen genommen wurde.', evidence: true },
      ],
      solution: 'Sätze 2 und 4',
      explanation: 'Das Lied und die Deutung der Schlacht stellen einen Bezug zur Nation her. Nachmittagsfeier und Wettspiele allein sind noch kein Bekenntnis.',
    }),
    'sedan',
  ],
])

// ---------------------------------------------------------------------------
// 11 Verfassungsstaatliche Ordnung
// ---------------------------------------------------------------------------
const STAAT = topic('staat', 'Reichsverfassung 1871', [
  [
    'indemnitaet',
    'Von 1862 bis 1866 regierte Bismarck ohne vom Parlament bewilligten Haushalt. Nach dem Sieg über Österreich bat die Regierung um nachträgliche Billigung.',
    source({
      mode: 'evidence',
      question: 'Welche Sätze des preußischen Indemnitätsgesetzes von 1866 belegen, dass die Regierung nachträglich entlastet wird?',
      statement: 'Die Regierung erkennt an, dass ihr Handeln nachträglich gebilligt werden muss, und erhält die Entlastung.',
      source: original('Preußischer Landtag', 'Indemnitätsgesetz, 14. September 1866', 1866, 'Art. 1–4, gekürzt'),
      segments: [
        { text: 'Die […] beigefügten Übersichten […] sollen für die Jahre 1862, 1863, 1864, und 1865 […] als Grundlagen für die Rechnungslegung und die Entlastung der Staatsregierung dienen.', evidence: true },
        { text: 'Der Staatsregierung wird in Bezug auf die seit dem Beginn des Jahres 1862 ohne gesetzlich festgestellten Staatshaushalts-Etat geführte Verwaltung […] Indemnität ertheilt […].', evidence: true },
        { text: 'Die Staatsregierung wird für das Jahr 1866 zu den Ausgaben der laufenden Verwaltung bis zur Höhe von 154 Millionen Thaler ermächtigt.' },
        { text: 'Die Staatsregierung ist verpflichtet, eine Nachweisung über die Staatseinnahmen und Ausgaben des Jahres 1866 im Laufe des Jahres 1867 dem Landtage vorzulegen.' },
      ],
      solution: 'Sätze 1 und 2',
      explanation: 'Indemnität bedeutet hier, dass das Parlament die Regierung nachträglich von der Verantwortung für das Regieren ohne Haushaltsgesetz entlastet. Die Sätze 3 und 4 betreffen die Ausgaben von 1866 und ihre spätere Abrechnung.',
    }),
    'indemnitaet',
  ],
  [
    'sozialistengesetz',
    'Nach zwei Anschlägen auf den Kaiser beschloss der Reichstag 1878 ein Ausnahmegesetz. Es war zeitlich befristet und wurde mehrfach verlängert.',
    source({
      mode: 'text',
      question: 'Leitfrage: In welche Grundfreiheiten greift das Sozialistengesetz von 1878 ein? Ordne die Bestimmungen.',
      source: original('Deutscher Reichstag', 'Gesetz gegen die gemeingefährlichen Bestrebungen der Sozialdemokratie', 1878, 'Auszüge'),
      categories: ['Vereine', 'Versammlungen', 'Geltungsdauer'],
      segments: [
        { text: 'Vereine, welche durch sozialdemokratische, sozialistische und kommunistische Bestrebungen den Umsturz der bestehenden Staats- oder Gesellschaftsordnung bezwecken, sind zu verbieten.', category: 'Vereine' },
        { text: 'Versammlungen, in denen sozialdemokratische, […] Bestrebungen zu Tage treten, sind aufzulösen.', category: 'Versammlungen' },
        { text: 'Den Versammlungen werden öffentliche Festlichkeiten und Aufzüge gleichgestellt.', category: 'Versammlungen' },
        { text: 'Dieses Gesetz […] gilt bis zum 31. März 1881.', category: 'Geltungsdauer' },
      ],
      solution: 'Vereine: 1; Versammlungen: 2 und 3; Dauer: 4',
      explanation: 'Das Gesetz traf Organisation und Öffentlichkeit. Die Befristung zwang den Reichstag, die Verlängerung zu beschließen.',
    }),
    'sozialistengesetz',
  ],
  [
    'bundesrat',
    'Im Bundesrat hatten die Einzelstaaten unterschiedlich viele Stimmen. Preußen war der größte Staat.',
    pie({
      question: 'Von 58 Stimmen im Bundesrat 1871 hatte Preußen 17, Bayern 6, Sachsen und Württemberg je 4, alle übrigen zusammen 27. Stelle die Anteile dar (gerundet: Preußen 30 %, Bayern 10 %, Sachsen und Württemberg zusammen 14 %, Übrige 46 %).',
      categories: ['Preußen', 'Bayern', 'Sachsen/Württ.', 'Übrige'],
      percents: [30, 10, 14, 46],
      snapPercent: 2,
      solution: '30 %, 10 %, 14 %, 46 %',
      explanation: 'Preußen allein konnte Verfassungsänderungen verhindern, denn 14 Gegenstimmen genügten.',
    }),
    'bundesrat',
  ],
  [
    'vetorecht',
    'Verfassungsänderungen galten als abgelehnt, wenn im Bundesrat 14 Stimmen dagegen standen. Insgesamt gab es zunächst 58 Stimmen.',
    mc(
      'Im Bundesrat des Kaiserreichs führte Preußen 17 Stimmen. Was folgt aus der Sperrregel von 14 Stimmen bei Verfassungsänderungen?',
      'Ohne Preußen ließ sich die Verfassung nicht ändern',
      [
        'Ohne Bayern ließ sich die Verfassung nicht ändern',
        'Preußen konnte die Verfassung allein und ohne andere ändern',
        'Ohne die kleinen Staaten ließ sich nichts beschließen',
      ],
      'Preußens 17 Stimmen lagen über der Schwelle. Bayerns 6 Stimmen reichten allein nicht.',
    ),
    'bundesrat',
  ],
  [
    'gesetzgebung',
    'Ein Reichsgesetz brauchte zwei Zustimmungen. Der Kanzler trug die Verantwortung für die Anordnungen des Kaisers.',
    scheme({
      mode: 'arrows',
      scheme: {
        title: 'Verfassung',
        year: '1871',
        boxes: [
          { id: 'kaiser', label: 'Kaiser', row: 0, col: 1 },
          { id: 'kanzler', label: 'Reichs-|kanzler', row: 1, col: 0 },
          { id: 'rat', label: 'Bundes-|rat', row: 1, col: 2 },
          { id: 'tag', label: 'Reichstag', row: 2, col: 1 },
          { id: 'volk', label: 'Männer ab 25', row: 2, col: 2, group: true },
        ],
        relations: [
          { from: 'kaiser', to: 'kanzler', kind: 'ernennt', missing: true },
          { from: 'volk', to: 'tag', kind: 'waehlt', missing: true },
          { from: 'kaiser', to: 'tag', kind: 'loest' },
        ],
      },
      kinds: ['ernennt', 'waehlt', 'kontrolliert'],
      question: 'Reichsverfassung von 1871: Ergänze die fehlenden Pfeile. Wie kommen Kanzler und Reichstag ins Amt?',
      solution: 'Der Kaiser ernennt den Kanzler, die Männer ab 25 wählen den Reichstag',
      explanation: 'Der Kanzler hing vom Kaiser ab, nicht von einer Mehrheit. Auflösen konnte den Reichstag der Bundesrat mit Zustimmung des Kaisers.',
    }),
  ],
  [
    'verantwortung',
    'Anordnungen des Kaisers mussten vom Reichskanzler gegengezeichnet werden. Eine Abwahl des Kanzlers durch den Reichstag sah die Verfassung nicht vor.',
    mc(
      'Was bedeutet „Verantwortlichkeit“ des Kanzlers nach der Verfassung von 1871 nicht?',
      'Dass der Reichstag ihn mit seiner Mehrheit stürzen kann',
      [
        'Dass er Anordnungen des Kaisers gegenzeichnen muss',
        'Dass er im Reichstag zu seiner Politik Stellung nimmt',
        'Dass er durch die Gegenzeichnung Verantwortung übernimmt',
      ],
      'Gegenzeichnung schafft Verantwortung, aber keine Abhängigkeit vom Vertrauen des Parlaments.',
    ),
  ],
  [
    'merkmale',
    'Die Verfassung verband obrigkeitliche und moderne Elemente. Beide Seiten sind für ein Urteil wichtig.',
    classify(
      'Reichsverfassung von 1871: Ist das eher ein obrigkeitliches oder ein demokratisches Element?',
      ['obrigkeitlich', 'demokratisch'],
      [
        ['Kaiser ernennt und entlässt den Kanzler', 0],
        ['Kaiser befehligt das Heer', 0],
        ['Bundesrat der Fürsten und Städte kann Gesetze blockieren', 0],
        ['Gleiches und geheimes Wahlrecht für Männer ab 25', 1],
        ['Kein Gesetz ohne Zustimmung des Reichstags', 1],
      ],
      'Die Mischung erklärt, warum das Kaiserreich weder reine Autokratie noch Demokratie war.',
    ),
  ],
  [
    'vergleich-preussen',
    'Im Reich und in Preußen galten verschiedene Wahlrechte. In Preußen zählten die Stimmen nach Steuerleistung.',
    mc(
      'Warum wird das preußische Dreiklassenwahlrecht als Gegengewicht zum Reichstagswahlrecht gedeutet?',
      'Im größten Staat behielten Wohlhabende ein deutlich größeres Gewicht',
      [
        'Im größten Staat war allein der Adel wahlberechtigt',
        'Im größten Staat wählten die Arbeiter regelmäßig eine Mehrheit der Sitze',
        'Im größten Staat hatten Arbeiter gar kein Wahlrecht',
      ],
      'Das Reich war eng mit Preußen verzahnt. Ein ungleiches Wahlrecht dort bremste Reformen im Ganzen.',
    ),
  ],
  [
    'kulturkampf',
    'In den 1870er Jahren stritten Staat und katholische Kirche um Einfluss auf Schule, Ehe und Ämter. Der Konflikt wird Kulturkampf genannt.',
    cause(
      'Kulturkampf im Kaiserreich: Ordne jeder Maßnahme oder Reaktion die Folge zu.',
      [
        ['Der Staat beansprucht die Schulaufsicht', 'Kirchlicher Einfluss auf Schulen sinkt'],
        ['Die Zivilehe wird verbindlich', 'Eine Trauung ohne Standesamt gilt rechtlich nicht'],
        ['Priester und Bischöfe werden bestraft', 'Viele Katholiken rücken enger zusammen'],
        ['Die Zentrumspartei gewinnt Zulauf', 'Die Regierung sucht später den Ausgleich'],
      ],
      'Der Druck stärkte den Zusammenhalt der Betroffenen. Bismarck musste den Kurs schließlich abschwächen.',
    ),
    'kulturkampf',
  ],
  [
    'daten',
    'Zwischen Verfassungskonflikt und Ende der Ausnahmegesetze lagen fast drei Jahrzehnte. Bismarck prägte diese Zeit als Regierungschef.',
    timeline({
      mode: 'place',
      question: 'Ordne die Stationen der Innenpolitik von 1862 bis 1890 ein.',
      axis: { min: 1855, max: 1895, step: 1, tickStep: 10 },
      events: [
        { label: 'Beginn des Heereskonflikts', year: 1862, tolerance: 1 },
        { label: 'Indemnitätsgesetz', year: 1866, tolerance: 1 },
        { label: 'Reichsgründung', year: 1871, tolerance: 1 },
        { label: 'Sozialistengesetz', year: 1878, tolerance: 2 },
        { label: 'Ende des Gesetzes', year: 1890, tolerance: 2 },
      ],
      solution: '1862, 1866, 1871, 1878, 1890',
      explanation: 'Die Konflikte um Haushalt und Grundfreiheiten rahmen die Reichsgründung.',
    }),
  ],
  [
    'abstimmung',
    'Im preußischen Abgeordnetenhaus stimmten am 3. September 1866 viele Liberale der Vorlage zu. Die Zustimmung spaltete das liberale Lager.',
    pie({
      question: 'Abstimmung im preußischen Abgeordnetenhaus über die Indemnität (1866): 230 Ja- und 75 Nein-Stimmen, ohne die 4 Enthaltungen rund 75 % zu 25 %. Stelle das als Kreisdiagramm dar.',
      categories: ['Ja', 'Nein'],
      percents: [75, 25],
      snapPercent: 5,
      solution: '75 % Ja, 25 % Nein',
      explanation: 'Die klare Mehrheit zeigt, wie viele Abgeordnete nach dem Sieg einlenkten. Aussagegrenze: Die Zahlen erklären nicht die Motive.',
    }),
    'indemnitaet',
  ],
  [
    'sonderweg',
    'In der Forschung wird gestritten, ob Deutschland einen besonderen Weg in die Moderne ging. Hans-Ulrich Wehler betonte das Gewicht vormoderner Eliten, David Blackbourn und Geoff Eley bezweifelten die Deutung.',
    mc(
      'Welcher Befund würde die Kritik an der Sonderweg-Deutung am ehesten stützen?',
      'Auch im Kaiserreich gewann das Bürgertum in Recht und Wirtschaft stark an Einfluss',
      [
        'Im Kaiserreich blieb die Regierung vom Vertrauen des Kaisers abhängig',
        'Im Kaiserreich behielt der Adel viele Spitzenämter in Heer und Verwaltung',
        'Im Kaiserreich galt in Preußen weiterhin das Dreiklassenwahlrecht',
      ],
      'Die Kritik verweist darauf, dass bürgerliche Werte und Institutionen kräftig wirkten. Die anderen Befunde stützen die Gegenseite.',
    ),
    'sonderweg',
  ],
  [
    'kanzler-kaiser',
    'Die Verfassung von 1871 regelte, wer den Kanzler bestimmt und wer Verantwortung für die Anordnungen trägt. Der Wortlaut zeigt, von wem das Amt abhing.',
    source({
      mode: 'evidence',
      question: 'Welche Sätze der Reichsverfassung von 1871 belegen, dass der Kaiser und nicht die Mehrheit des Reichstags den Kanzler bestimmte?',
      statement: 'Die Besetzung des Kanzleramts lag beim Kaiser.',
      source: rv71,
      segments: [
        { text: 'Der Vorsitz im Bundesrathe und die Leitung der Geschäfte steht dem Reichskanzler zu, welcher vom Kaiser zu ernennen ist.', evidence: true },
        { text: 'Der Reichstag geht aus allgemeinen und direkten Wahlen mit geheimer Abstimmung hervor.' },
        { text: 'Die Anordnungen und Verfügungen des Kaisers werden im Namen des Reichs erlassen und bedürfen zu ihrer Gültigkeit der Gegenzeichnung des Reichskanzlers, welcher dadurch die Verantwortlichkeit übernimmt.' },
        { text: 'Der Reichskanzler kann sich durch jedes andere Mitglied des Bundesrathes vermöge schriftlicher Substitution vertreten lassen.' },
      ],
      solution: 'Satz 1',
      explanation: 'Nur Satz 1 sagt, wer ernennt. Die Gegenzeichnung regelt die Verantwortung, nicht die Besetzung des Amtes.',
    }),
    'kanzler',
  ],
  [
    'zustaendig',
    'Die Reichsverfassung von 1871 verteilte Befugnisse auf Kaiser, Bundesrat und Reichstag. Gesetze brauchten das Zusammenwirken mehrerer Organe.',
    classify(
      'Reichsverfassung von 1871: Zu welchem Organ gehört die Bestimmung?',
      ['Kaiser', 'Bundesrat', 'Reichstag'],
      [
        ['Befehligt das Heer in Krieg und Frieden', 0],
        ['Vertritt das Reich völkerrechtlich', 0],
        ['Vertritt die Regierungen der Einzelstaaten', 1],
        ['Beschließt mit Zustimmung des Kaisers die Auflösung des Parlaments', 1],
        ['Geht aus allgemeiner und direkter Wahl hervor', 2],
        ['Wird zunächst auf drei Jahre bestimmt', 2],
      ],
      'Der Kaiser führte Heer und Außenvertretung, der Bundesrat vertrat die Regierungen und entschied über die Auflösung, der Reichstag war das gewählte Organ.',
    ),
    'zustaendig',
  ],
  [
    'leitfrage',
    'Ob der Staat von 1871 ein Verfassungsstaat war, hängt davon ab, was man darunter versteht. Ein Urteil muss deshalb seinen Maßstab nennen.',
    mc(
      'Maßstab: Herrschaft ist an Verfassung und Gesetz gebunden. Welches Urteil über das Kaiserreich von 1871 passt?',
      'Ein Verfassungsstaat mit Grenzen: Gesetze banden, das Parlament lenkte die Regierung nicht',
      [
        'Kein Verfassungsstaat: Gesetze konnten auch ohne Zustimmung des Reichstags gelten',
        'Ein parlamentarischer Staat: Die Mehrheit des Reichstags bestimmte und stürzte jede Regierung',
        'Ein Verfassungsstaat ohne Einschränkung, weil der Reichstag allgemein gewählt wurde',
      ],
      'Die Gesetzgebung brauchte den Reichstag, die Regierung aber nicht sein Vertrauen. Beides gehört zum Urteil.',
    ),
  ],
])

const renan = { author: 'Ernest Renan', title: 'Qu’est-ce qu’une nation?', year: 1882, reference: 'Vortrag, eigene Übersetzung, Auszüge', kind: 'translation' as const }

// ---------------------------------------------------------------------------
// 12 Die Frage nach der Nation
// ---------------------------------------------------------------------------
const NATION = topic('nation', 'Nation', [
  [
    'renan',
    'Der französische Gelehrte Ernest Renan hielt 1882 in Paris einen Vortrag über den Begriff der Nation. Frankreich hatte 1871 Elsass und Teile Lothringens verloren.',
    source({
      mode: 'text',
      question: 'Leitfrage: Was macht für Renan eine Nation aus? Ordne Vergangenheit, Gegenwart und Grenze der Sprache.',
      source: renan,
      categories: ['Vergangenheit', 'Gegenwart', 'Sprache'],
      segments: [
        { text: 'Das eine ist der gemeinsame Besitz eines reichen Erbes an Erinnerungen.', category: 'Vergangenheit' },
        { text: 'Das andere ist die gegenwärtige Zustimmung, der Wunsch, zusammenzuleben.', category: 'Gegenwart' },
        { text: 'Die Existenz einer Nation ist ein tägliches Plebiszit.', category: 'Gegenwart' },
        { text: 'Die Sprache lädt ein, sich zu vereinigen; sie zwingt nicht dazu.', category: 'Sprache' },
        { text: 'Das Vergessen, und ich würde sogar sagen der historische Irrtum, sind ein wesentlicher Faktor bei der Bildung einer Nation.', category: 'Vergangenheit' },
        { text: 'Es gibt im Menschen etwas, das über der Sprache steht: den Willen.', category: 'Sprache' },
      ],
      solution: 'Vergangenheit: 1 und 5; Gegenwart: 2 und 3; Sprache: 4 und 6',
      explanation: 'Renan verbindet Erinnerung mit aktuellem Willen. Er weist damit Sprache oder Abstammung als alleiniges Merkmal zurück.',
    }),
    'renan',
  ],
  [
    'rustag',
    'Das Reichs- und Staatsangehörigkeitsgesetz von 1913 regelte, wer Deutscher war. Es blieb in Grundzügen bis 1999 in Kraft.',
    source({
      mode: 'evidence',
      question: 'Welche Sätze des Reichs- und Staatsangehörigkeitsgesetzes von 1913 zeigen, dass vor allem Abstammung und Ehe zählten?',
      statement: 'Das Gesetz knüpft die Staatsangehörigkeit an die Familie, nicht an den Geburtsort.',
      source: original('Deutsches Reich', 'Reichs- und Staatsangehörigkeitsgesetz, 22. Juli 1913', 1913, '§§ 1, 4, 6, 8, gekürzt'),
      segments: [
        { text: 'Deutscher ist, wer die Staatsangehörigkeit in einem Bundesstaat […] oder die unmittelbare Reichsangehörigkeit […] besitzt.' },
        { text: 'Durch die Geburt erwirbt das eheliche Kind eines Deutschen die Staatsangehörigkeit des Vaters, das uneheliche Kind eines Deutschen die Staatsangehörigkeit der Mutter.', evidence: true },
        { text: 'Durch die Eheschließung mit einem Deutschen erwirbt die Frau die Staatsangehörigkeit des Mannes.', evidence: true },
        { text: 'Ein Ausländer, der sich im Inland niedergelassen hat, kann von dem Bundesstaat, in dessen Gebiete der Niederlassung erfolgt ist, auf seinen Antrag eingebürgert werden, wenn er […].' },
      ],
      solution: 'Sätze 2 und 3',
      explanation: 'Die Sätze 2 und 3 knüpfen an Eltern und Ehemann an. Satz 1 definiert nur den Begriff, Satz 4 regelt die Einbürgerung als Ermessen.',
    }),
    'abstammung',
  ],
  [
    'einbuergerung',
    'Ausländer konnten sich einbürgern lassen. Das Gesetz von 1913 nannte Bedingungen und ließ den Behörden Spielraum.',
    mc(
      'Nach § 8 des Reichs- und Staatsangehörigkeitsgesetzes von 1913 „kann“ ein Ausländer bei erfüllten Bedingungen eingebürgert werden. Was bedeutet dieses „kann“?',
      'Die Behörde entscheidet, einen Anspruch hat der Antragsteller nicht',
      [
        'Die Behörde muss jeden Antrag nach Erfüllung der Punkte sofort bewilligen',
        'Der Antragsteller erwirbt die Rechte automatisch durch Zuzug',
        'Die Einbürgerung ist nach dem Gesetz grundsätzlich verboten',
      ],
      'Eine Kann-Vorschrift gibt Ermessen. Wer die Bedingungen erfüllt, hatte dennoch kein Recht darauf.',
    ),
    'abstammung',
  ],
  [
    'konzepte',
    'Man unterscheidet Vorstellungen der Nation als Gemeinschaft des Willens und als Gemeinschaft von Herkunft oder Kultur. In der Wirklichkeit mischen sie sich.',
    classify(
      'Zu welcher Vorstellung von Nation passt das Argument?',
      ['Staatsnation', 'Kulturnation'],
      [
        ['Entscheidend ist der Wille, in einem Staat zu leben', 0],
        ['Alle Bürger eines Staates gehören gleichberechtigt dazu', 0],
        ['Ein Zuwanderer wird durch Recht und Teilhabe Mitglied', 0],
        ['Gemeinsame Sprache verbindet über Grenzen hinweg', 1],
        ['Dichtung und Überlieferung stiften Zugehörigkeit', 1],
        ['Auch Menschen in anderen Staaten zählen zur Nation', 1],
      ],
      'Die Staatsnation knüpft an Bürgerschaft, die Kulturnation an Kultur. Beide können Menschen einschließen oder ausschließen.',
    ),
    'staatsnation',
  ],
  [
    'ost',
    'Gegen Ende des Zweiten Weltkriegs und danach wurden Millionen Deutsche aus östlichen Gebieten vertrieben oder flohen. Viele verloren mit dem Ort auch vertraute Lebenswelten.',
    mc(
      'Art. 116 Grundgesetz bezieht auch Flüchtlinge und Vertriebene deutscher Volkszugehörigkeit ein. Welche Vorstellung wirkt darin fort?',
      'Zugehörigkeit kann an Herkunft und nicht nur an den Wohnsitz anknüpfen',
      [
        'Zugehörigkeit entsteht allein durch den Geburtsort im Bundesgebiet',
        'Zugehörigkeit setzt ausnahmslos einen Antrag auf Einbürgerung voraus',
        'Zugehörigkeit endet, sobald jemand die alte Heimat verlassen hat',
      ],
      'Art. 116 knüpft auch an Volkszugehörigkeit an und half, Vertriebene aufzunehmen.',
    ),
  ],
  [
    'reform',
    'Im Jahr 2000 ergänzte eine Reform das Abstammungsprinzip. Kinder ausländischer Eltern können unter Bedingungen durch Geburt Deutsche werden.',
    cause(
      'Staatsangehörigkeit in Deutschland: Ordne jedem Regelungsschritt seine Folge zu.',
      [
        ['Abstammungsprinzip 1913', 'Eheliche Kinder eines Deutschen sind Deutsche, auch im Ausland geboren'],
        ['Geburtsortprinzip als Ergänzung seit 2000', 'Manche Kinder ausländischer Eltern sind von Geburt an Deutsche'],
        ['Ermessen der Behörden bei Einbürgerung', 'Die Aufnahme hängt von der Verwaltungspraxis ab'],
        ['Eine Deutsche heiratet 1913 einen Ausländer', 'Sie verliert ihre deutsche Staatsangehörigkeit'],
      ],
      'Die Regeln bestimmten, wer dazugehört, und spiegeln Vorstellungen von Nation und Geschlecht.',
    ),
  ],
  [
    'daten',
    'Recht und Begriff der Nation änderten sich im Lauf von mehr als einem Jahrhundert. Dabei wirkten Gesetze, Verfassungen und politische Debatten zusammen.',
    timeline({
      mode: 'place',
      question: 'Ordne die Wegmarken der Debatte um Nation und Staatsangehörigkeit ein.',
      axis: { min: 1800, max: 2020, step: 1, tickStep: 40 },
      events: [
        { label: 'Renans Vortrag', year: 1882, tolerance: 4 },
        { label: 'Abstammungsrecht des Reichs', year: 1913, tolerance: 4 },
        { label: 'Grundgesetz', year: 1949, tolerance: 4 },
        { label: 'Reform mit Geburtsort', year: 2000, tolerance: 4 },
      ],
      solution: '1882, 1913, 1949, 2000',
      explanation: 'Die Deutung, wer zur Nation gehört, blieb politisch umkämpft.',
    }),
  ],
  [
    'ausschluss',
    'Nationale Zugehörigkeit kann gleichheitlich gedacht werden oder andere ausgrenzen. Geschichte zeigt beides.',
    multi(
      'Welche Aussagen beschreiben Gefahren einer Abstammungsvorstellung? Wähle alle passenden.',
      ['Hier Geborene können als Fremde gelten', 'Minderheiten geraten unter Verdacht mangelnder Treue', 'Zugehörigkeit erscheint als unveränderlich'],
      ['Jeder Wohnende erhält automatisch alle Rechte', 'Die Nation kann nur durch Wahlen gebildet werden'],
      'Wer Herkunft zum Maßstab macht, schließt Menschen dauerhaft aus. Das gilt unabhängig vom Verhalten der Betroffenen.',
    ),
  ],
  [
    'volksnation-vergleich',
    'Renan prüfte mehrere vermeintliche Grundlagen der Nation: Rasse, Sprache, Religion und Geografie. Keine ließ er allein gelten.',
    cause(
      'Ordne jedem Beispiel Renans die Schlussfolgerung zu, die es stützt.',
      [
        ['USA und England sprechen dieselbe Sprache, sind aber zwei Nationen', 'Gemeinsame Sprache macht noch keine Nation'],
        ['Die Schweiz ist eine Nation trotz mehrerer Sprachen', 'Verschiedene Sprachen verhindern keine Nation'],
        ['Nationen entstanden aus Menschen vieler Herkünfte', 'Abstammung taugt nicht als Grundlage'],
        ['Eine Provinz besteht aus ihren Bewohnern', 'Ihre Zugehörigkeit darf nicht gegen ihren Willen verfügt werden'],
      ],
      'Renan führt Gegenbeispiele an, um einfache Kriterien zu widerlegen. Übrig bleibt der Wille der Menschen.',
    ),
    'renan',
  ],
  [
    'erinnerung',
    'Renan nennt das Vergessen einen Faktor der Nationsbildung. Zugleich warnt er, dass Geschichtsforschung Nationen verunsichern kann.',
    mc(
      'Warum könnte Forschung nach Renan für eine Nation „gefährlich“ sein?',
      'Sie holt Gewalt und Brüche zurück, die das Selbstbild überdeckt',
      [
        'Sie zeigt, dass eine so entstandene Nation nicht von Dauer sein kann',
        'Sie verbietet den Bürgern, Gedenktage gemeinsam zu begehen',
        'Sie ersetzt gemeinsame Gesetze durch Ergebnisse der Forschung',
      ],
      'Einheit ist oft durch Gewalt entstanden. Wer das wiederentdeckt, stellt beschönigte Erzählungen in Frage.',
    ),
  ],
  [
    'kritik-text',
    'Aussagen über Nation enthalten oft Behauptungen, die sich nicht prüfen lassen. Wer sie untersucht, trennt Belege von Wertungen.',
    source({
      mode: 'text',
      question: 'Prüfe den erfundenen Leserbrief: Wo steht Beleg, wo Wertung, wo Mythos?',
      source: example('Leserbrief zur Nation'),
      categories: ['Beleg', 'Wertung', 'Mythos'],
      segments: [
        { text: 'Nach dem Gesetz von 1913 erbte ein eheliches Kind die Staatsangehörigkeit des Vaters.', category: 'Beleg' },
        { text: 'Ich halte offene Regeln für gerechter.', category: 'Wertung' },
        { text: 'Unser Volk bestand schon immer unverändert seit der Urzeit.', category: 'Mythos' },
        { text: 'Seit 2000 gibt es zusätzlich den Erwerb durch Geburt im Land.', category: 'Beleg' },
        { text: 'Ein gemeinsamer Wille sollte mehr zählen als die Herkunft.', category: 'Wertung' },
        { text: 'Die Natur selbst hat die Grenzen der Völker gezogen.', category: 'Mythos' },
      ],
      solution: 'Beleg: 1 und 4; Wertung: 2 und 5; Mythos: 3 und 6',
      explanation: 'Belege lassen sich nachprüfen, Wertungen begründet man, Mythen geben Gemachtes als ewig aus.',
    }),
  ],
  [
    'konstruktion',
    'Viele Forscher beschreiben Nationen als geschichtlich gewordene Gemeinschaften, die durch Schule, Medien und Feste vermittelt werden. Man spricht auch von „vorgestellten Gemeinschaften“.',
    mc(
      'Was bedeutet es, die Nation als „konstruiert“ zu beschreiben?',
      'Sie ist geschichtlich geschaffen und wirkt trotzdem sehr real',
      [
        'Sie ist erfunden und hat deshalb keinerlei Folgen für Menschen',
        'Sie ist von der Natur vorgegeben und darum nicht veränderbar',
        'Sie ist nur ein Gesetz und endet mit jeder neuen Verfassung',
      ],
      'Gemachtes kann starke Wirkung haben. Menschen leben, kämpfen und entscheiden nach solchen Vorstellungen.',
    ),
  ],
  [
    'anwenden',
    'Zugehörigkeit hat eine rechtliche und eine kulturelle Seite. Beide sind nicht immer deckungsgleich.',
    match(
      'Ordne jedem Begriff aus der Debatte um die Nation die Bedeutung zu.',
      [
        ['Staatsangehörigkeit', 'Rechtliche Mitgliedschaft in einem Staat'],
        ['Abstammungsprinzip', 'Erwerb der Zugehörigkeit über die Eltern'],
        ['Geburtsortprinzip', 'Erwerb der Zugehörigkeit durch den Ort der Geburt'],
        ['Einbürgerung', 'Verleihung der Zugehörigkeit auf Antrag'],
      ],
      'Recht, jedes Amt ohne Wahl zu übernehmen',
      'Die Begriffe beschreiben, wie rechtliche Zugehörigkeit entsteht.',
    ),
  ],
  [
    'faelle',
    'Das Gesetz von 1913 knüpfte an Eltern und Ehe an. Der Geburtsort allein spielte dabei für Kinder mit bekannten Eltern keine Rolle.',
    classify(
      'Reichs- und Staatsangehörigkeitsgesetz von 1913: War die Person danach Deutsche oder Deutscher?',
      ['deutsch', 'nicht deutsch'],
      [
        ['Eheliches Kind eines deutschen Vaters, in Brasilien geboren', 0],
        ['Eheliches Kind ausländischer Eltern, in Berlin geboren', 1],
        ['Uneheliches Kind einer deutschen Mutter', 0],
        ['Ausländerin nach der Heirat mit einem Deutschen', 0],
        ['Deutsche nach der Heirat mit einem Ausländer', 1],
      ],
      'Entscheidend waren die Staatsangehörigkeit des Vaters, bei unehelichen Kindern der Mutter, und bei Frauen die des Ehemanns.',
    ),
    'faelle1913',
  ],
  [
    'annexion',
    'Renan sprach elf Jahre nach der Abtretung Elsass-Lothringens. Seine Vorstellung der Nation hatte deshalb auch eine politische Seite.',
    source({
      mode: 'evidence',
      question: 'Mit welchen Sätzen wendet sich Ernest Renan 1882 gegen die Annexion eines Gebiets gegen den Willen seiner Bewohner?',
      statement: 'Über die Zugehörigkeit eines Gebiets sollen nach Renan die Menschen entscheiden, die dort leben.',
      source: renan,
      segments: [
        { text: 'Eine Nation hat ebenso wenig wie ein König das Recht, zu einer Provinz zu sagen: „Du gehörst mir, ich nehme dich.“', evidence: true },
        { text: 'Eine Provinz, das sind für uns ihre Einwohner; wenn in dieser Sache jemand das Recht hat, befragt zu werden, so ist es der Einwohner.', evidence: true },
        { text: 'Die Nationen sind nicht etwas Ewiges.' },
        { text: 'Sie haben begonnen, sie werden enden.' },
      ],
      solution: 'Sätze 1 und 2',
      explanation: 'Die ersten beiden Sätze binden die Zugehörigkeit an die Zustimmung der Bewohner. Die anderen handeln davon, dass Nationen geschichtlich sind.',
    }),
    'annexion',
  ],
])

// ---------------------------------------------------------------------------
// 13 Die Wirkung von Mythen
// ---------------------------------------------------------------------------
const MYTHEN = topic('mythen', 'Politischer Mythos', [
  [
    'tacitus',
    'Der römische Geschichtsschreiber Tacitus schrieb rund ein Jahrhundert nach dem Sieg des Arminius. Seine Annalen wurden in der Neuzeit wiederentdeckt und viel gelesen.',
    source({
      mode: 'evidence',
      question: 'Welche Sätze aus den Annalen des Tacitus belegen, dass er Arminius lobt, aber nicht als makellosen Helden zeichnet?',
      statement: 'Tacitus lobt Arminius, zeichnet ihn aber nicht als makellosen Helden.',
      source: { author: 'Tacitus', title: 'Annalen II,88', year: 116, reference: 'eigene Übersetzung, gekürzt', kind: 'translation' },
      segments: [
        { text: 'Nach dem Abzug der Römer strebte er nach Königsherrschaft und geriet in Gegensatz zum Freiheitswillen seiner Landsleute.', evidence: true },
        { text: 'Er war ohne Zweifel der Befreier Germaniens.', evidence: true },
        { text: 'In Schlachten war sein Glück wechselnd, im Krieg blieb er unbesiegt.', evidence: true },
        { text: 'Noch heute wird er bei den Völkern besungen.' },
      ],
      solution: 'Sätze 1 bis 3',
      explanation: 'Lob steht neben Grenzen: Machtstreben und wechselndes Schlachtenglück. Der letzte Satz berichtet nur vom Nachruhm.',
    }),
    'tacitus',
  ],
  [
    'denkmal-bild',
    'Das Hermannsdenkmal bei Detmold wurde 1875 eingeweiht. Sein Schöpfer Ernst von Bandel arbeitete Jahrzehnte daran.',
    source({
      mode: 'image',
      question: 'Leitfrage: Mit welchen Mitteln macht das Denkmal Arminius zum Nationalhelden? Ordne die Deutungen den markierten Stellen zu.',
      source: { author: 'Ernst von Bandel', title: 'Hermannsdenkmal bei Detmold', year: 1875, reference: 'Fotografie des Denkmals', kind: 'original' },
      image: {
        src: '/history/ge-os1-hermannsdenkmal.jpg',
        alt: 'Grüne Figur eines Kriegers mit erhobenem Schwert und Flügelhelm, Schild an der Seite, auf einem hohen steinernen Unterbau',
        attribution: 'Kaikanne / Wikimedia Commons / CC BY-SA 3.0',
        width: 960,
        height: 1234,
      },
      points: [
        { x: 43, y: 6, meaning: 'Kampfbereitschaft: das erhobene Schwert trägt eine Inschrift zur Einigkeit' },
        { x: 50, y: 17, meaning: 'Germanenbild des 19. Jahrhunderts: geflügelter Helm als Fantasie' },
        { x: 48, y: 75, meaning: 'Überhöhung: ein gewaltiger Unterbau hebt die Figur weithin sichtbar empor' },
      ],
      distractors: ['Friedensangebot an die Nachbarn durch eine ausgestreckte offene Hand'],
      solution: 'Schwert: Kampfbereitschaft; Helm: Germanenfantasie; Unterbau: Überhöhung',
      explanation: 'Das Denkmal deutet eine antike Figur im Sinne des 19. Jahrhunderts. Geflügelte Helme sind für Germanen nicht belegt.',
    }),
    'hermann',
  ],
  [
    'inschrift',
    'Eine Inschrift am Denkmal verbindet Arminius mit Kaiser Wilhelm I. Sie spricht vom Einiger der Stämme.',
    mc(
      'Warum verbindet die Inschrift am Hermannsdenkmal Arminius mit dem Kaiser von 1871?',
      'Die neue Ordnung soll als Vollendung einer uralten Einheit erscheinen',
      [
        'Die neue Ordnung soll als Bruch mit jeder Vergangenheit erscheinen',
        'Der Kaiser soll als direkter Nachfahre römischer Feldherren gelten',
        'Arminius soll als Gegner aller Monarchien dargestellt werden',
      ],
      'Man kann das als Verknüpfung zweier Mythen lesen. So gewinnt das Neue scheinbar Alter und Legitimität.',
    ),
    'hermann',
  ],
  [
    'bundesbrief',
    'Der Bundesbrief wird auf 1291 datiert. Er sicherte gegenseitigen Beistand zwischen Talschaften im Alpenraum.',
    source({
      mode: 'text',
      question: 'Leitfrage: Was regelt der Bundesbrief von 1291 tatsächlich? Ordne Beistand, Gericht und Herrschaft.',
      source: { author: 'Talschaften Uri, Schwyz und Unterwalden', title: 'Bundesbrief von 1291', year: 1291, reference: 'sinngemäß übersetzt, Auszüge', kind: 'translation' },
      categories: ['Beistand', 'Gericht', 'Herrschaft'],
      segments: [
        { text: 'Sie haben einander Beistand, Rat und Förderung mit Leib und Gut zugesagt.', category: 'Beistand' },
        { text: 'Jeder soll nach seinem Stand seinem Herrn geziemend dienen.', category: 'Herrschaft' },
        { text: 'Sie wollen keinen Richter annehmen, der sein Amt um Geld erworben hat oder nicht ihr Landsmann ist.', category: 'Gericht' },
        { text: 'Entsteht Streit unter Eidgenossen, sollen die Einsichtigsten unter ihnen vermitteln.', category: 'Gericht' },
        { text: 'Diese Ordnungen sollen, so Gott will, dauernden Bestand haben.' },
      ],
      solution: 'Beistand: 1; Herrschaft: 2; Gericht: 3 und 4',
      explanation: 'Der Brief stärkt Schutz und Rechtsprechung im Land, erkennt aber Herrschaft weiterhin an. Von völliger Unabhängigkeit ist keine Rede.',
    }),
    'bundesbrief',
  ],
  [
    'tell',
    'Friedrich Schillers Drama „Wilhelm Tell“ wurde 1804 uraufgeführt. Tell ist in zeitgenössischen Quellen nicht belegt.',
    mc(
      'Schiller lässt die Eidgenossen schwören: „Wir wollen seyn ein einzig Volk von Brüdern“. Wie ist der Vers als Quelle zu nutzen?',
      'Als Zeugnis für Vorstellungen um 1800, nicht für das Jahr 1291',
      [
        'Als wörtliches Protokoll eines Schwurs aus dem Jahr 1291',
        'Als Beleg, weil Schiller Protokolle des Schwurs ausgewertet hat',
        'Als Nachweis, dass die Schweiz 1291 ein Nationalstaat war',
      ],
      'Ein Drama zeigt, was seine Zeit in die Vergangenheit hineinlegte. Über das Mittelalter sagt es wenig.',
    ),
    'tell',
  ],
  [
    'befund-mythos',
    'Ein politischer Mythos kann wahre Kerne enthalten. Seine Kraft liegt in Deutung und Wiederholung.',
    classify(
      'Arminius und Tell: Handelt es sich um einen belegten Befund oder um eine Mythen-Deutung?',
      ['Befund', 'Deutung'],
      [
        ['Ein römisches Heer erlitt um 9 n. Chr. eine schwere Niederlage', 0],
        ['Der genaue Ort der Schlacht wurde lange diskutiert', 0],
        ['Eine Urkunde von Beistand zwischen Talschaften ist überliefert', 0],
        ['Arminius habe das deutsche Volk begründet', 1],
        ['Tell habe die Schweizer Freiheit allein erkämpft', 1],
        ['Die Varusschlacht sei die Geburt Deutschlands gewesen', 1],
      ],
      'Befunde lassen sich an Quellen prüfen. Die Deutungen lesen spätere Begriffe wie Volk oder Nation in die Antike und das Mittelalter hinein.',
    ),
  ],
  [
    'funktionen',
    'Mythen können verschiedene Aufgaben erfüllen, für verschiedene Gruppen auch gleichzeitig. Ihre Bedeutung kann sich mit der Zeit verschieben.',
    multi(
      'Welche Funktionen kann ein politischer Mythos haben? Wähle alle passenden.',
      ['Gemeinschaft und Zusammengehörigkeit stiften', 'Herrschaft oder Forderungen rechtfertigen', 'Gegner und Fremde abgrenzen'],
      ['Quellenkritik und Forschung überflüssig beweisen', 'Jede politische Auseinandersetzung für immer beenden'],
      'Mythen ordnen Erfahrung und begründen Ansprüche. Sie beenden weder Streit noch ersetzen sie die Forschung.',
    ),
  ],
  [
    'jeanne',
    'Jeanne d’Arc wurde 1431 verbrannt, später rehabilitiert und 1920 heiliggesprochen. Verschiedene politische Lager beriefen sich auf sie.',
    mc(
      'Kirche, Republikaner und Nationalisten nahmen Jeanne für sich in Anspruch. Was zeigt das?',
      'Ein Mythos lässt sich für sehr verschiedene Ziele deuten',
      [
        'Ein Mythos hat immer nur eine einzige zulässige Deutung',
        'Ein Mythos entsteht nur aus Erfindungen ohne jede Person',
        'Ein Mythos verliert seine Wirkung mit der Heiligsprechung',
      ],
      'Die Person ist belegt, die Bedeutung wird jeweils neu zugeschrieben.',
    ),
  ],
  [
    'film',
    'Der Spielfilm „The Patriot“ (2000) spielt im amerikanischen Unabhängigkeitskrieg. Kritiker warfen ihm Verzerrungen vor.',
    mc(
      'Am Spielfilm „The Patriot“ (2000) wurde unter anderem kritisiert, dass er die Versklavung weitgehend ausblendet. Was folgt für die Analyse?',
      'Auch Auslassungen formen das Bild der Vergangenheit',
      [
        'Auslassungen sind in Filmen grundsätzlich ohne Wirkung',
        'Ein Film ohne Sklaverei ist darum besonders sachlich',
        'Ein Spielfilm taugt nicht als Quelle für die Zeit seiner Entstehung',
      ],
      'Wer fehlt, verschwindet aus der Erzählung. Das prägt Vorstellungen von Freiheit und Helden.',
    ),
  ],
  [
    'daten',
    'Zwischen dem antiken Ereignis und seinem Denkmal liegen fast zwei Jahrtausende. Die Erinnerung wurde in dieser Zeit mehrfach neu gedeutet.',
    timeline({
      mode: 'place',
      question: 'Ordne die Stationen der Mythenbildung um Wilhelm Tell und den Cherusker Hermann ein.',
      axis: { min: 1780, max: 1900, step: 1, tickStep: 20 },
      events: [
        { label: 'Schillers „Tell“', year: 1804, tolerance: 4 },
        { label: 'Grundstein für Hermann', year: 1841, tolerance: 4 },
        { label: 'Einweihung in Detmold', year: 1875, tolerance: 4 },
      ],
      solution: '1804, 1841, 1875',
      explanation: 'Die Bilder entstanden im 19. Jahrhundert, als Nation und Einheit politisch umkämpft waren.',
    }),
  ],
  [
    'entstehung',
    'Ein Mythos wird gemacht und weitergegeben. Daran wirken Autoren, Vereine, Staat und Publikum mit.',
    cause(
      'Ordne jedem Träger seinen Beitrag zum Hermann-Mythos zu.',
      [
        ['Humanisten entdecken die Annalen wieder', 'Arminius wird als Vorfahr gefeiert'],
        ['Vereine sammeln Spenden', 'Viele Menschen beteiligen sich am Denkmalbau'],
        ['Der Reichstag und der Kaiser geben Geld', 'Das Denkmal erhält staatliche Weihen'],
        ['Schulbücher wiederholen die Erzählung', 'Das Bild prägt ganze Generationen'],
      ],
      'Kein einzelner Urheber erschafft einen Mythos allein.',
    ),
    'hermann',
  ],
  [
    'sprache',
    'Mythische Sprache arbeitet mit Zeitlosigkeit und klaren Fronten. Sie spricht oft im Ton einer unbezweifelbaren Wahrheit.',
    source({
      mode: 'text',
      question: 'Analysiere den erfundenen Vortrag: Welche Stilmittel tragen den Mythos?',
      source: example('Vortrag eines Denkmalvereins'),
      categories: ['Zeitlosigkeit', 'Feindbild', 'Sendung'],
      segments: [
        { text: 'Seit ewigen Zeiten lebt derselbe Geist in unseren Wäldern.', category: 'Zeitlosigkeit' },
        { text: 'Immer drohte uns der listige Fremde.', category: 'Feindbild' },
        { text: 'Uns ist es aufgegeben, das Werk zu vollenden.', category: 'Sendung' },
        { text: 'Wie die Ahnen standen, so stehen wir noch heute.', category: 'Zeitlosigkeit' },
        { text: 'Jenseits der Grenze lauert, wer uns nichts gönnt.', category: 'Feindbild' },
        { text: 'Die Geschichte hat gerade uns erwählt.', category: 'Sendung' },
      ],
      solution: 'Zeitlosigkeit: 1 und 4; Feindbild: 2 und 5; Sendung: 3 und 6',
      explanation: 'Die Sätze machen aus Geschichte ein Schicksal und lassen keine Frage nach Belegen zu.',
    }),
  ],
  [
    'begriffe',
    'Die Mythenforschung benutzt eigene Begriffe, um Funktionen zu unterscheiden. Sie helfen, Erzählung und Befund auseinanderzuhalten.',
    match(
      'Politische Mythen: Ordne jedem Begriff die Erklärung zu.',
      [
        ['Gründungsmythos', 'Erzählt vom Anfang einer Gemeinschaft'],
        ['Legitimation', 'Rechtfertigung von Herrschaft oder Ansprüchen'],
        ['Geschichtspolitik', 'Gezielter Gebrauch von Vergangenheit in der Politik'],
        ['Quellenkritik', 'Prüfung von Herkunft, Absicht und Aussagewert'],
      ],
      'Verbot jeder öffentlichen Erinnerung an die Vergangenheit',
      'Mit diesen Begriffen lässt sich beschreiben, wie Mythen wirken und wie man sie prüft.',
    ),
  ],
  [
    'schichten',
    'Über Arminius sprechen Texte aus der Antike und Zeugnisse der Neuzeit. Sie antworten auf verschiedene Fragen ihrer eigenen Zeit.',
    classify(
      'Arminius und seine Nachwirkung: Stammt die Aussage aus der antiken Überlieferung oder aus dem Denkmal des 19. Jahrhunderts?',
      ['Antike', '19. Jahrhundert'],
      [
        ['Er war ohne Zweifel der Befreier Germaniens', 0],
        ['Er strebte nach der Königsherrschaft und stieß auf Widerstand', 0],
        ['In Schlachten war sein Glück wechselnd', 0],
        ['„Deutsche Einigkeit meine Stärke“', 1],
        ['Ein Kaiser wird dem „Retter“ Armin gleichgesetzt', 1],
        ['Ein Krieger mit geflügeltem Helm blickt vom hohen Unterbau', 1],
      ],
      'Die antiken Sätze stammen aus Tacitus und kennen keine deutsche Nation. Das Denkmal deutet Arminius für die Fragen von Einheit und Reich.',
    ),
    'schichten',
  ],
  [
    'lager',
    'Dieselbe Gestalt oder Erzählung kann verschiedenen Gruppen dienen. Jede wählt aus, was zu ihrem Anliegen passt.',
    match(
      'Politische Mythen im 19. und frühen 20. Jahrhundert: Ordne jedem Anliegen die passende Deutung zu.',
      [
        ['Französische Republikaner über Jeanne d’Arc', 'Mut gegenüber der Obrigkeit und Herkunft aus dem einfachen Volk'],
        ['Französische Monarchisten über Jeanne d’Arc', 'Tiefe Frömmigkeit und Nähe zur Jungfrau Maria'],
        ['Deutsche Denkmalvereine über Arminius', 'Vorbild für die ersehnte Einigung der Stämme'],
        ['Schillers Drama über die Eidgenossen', 'Ein Volk verbündet sich gegen ungerechte Vögte'],
      ],
      'Ein unbestrittener Befund, der für alle Zeiten nur eine Deutung zulässt',
      'Die Deutungen sagen viel über die Anliegen derer, die sie vertraten. Deshalb ist zu fragen, wer wann was hervorhebt.',
    ),
    'lager',
  ],
])

export const GESCHICHTE_OS_GK_LB1_GENERATORS: Record<string, Topic['generate']> = {
  'ge-gk-lb1-moderne-gesellschaft__neu': MODERNE,
  'ge-gk-lb1-wirtschaft__neu': WIRTSCHAFT,
  'ge-gk-lb1-politik-partizipation__neu': POLITIK,
  'ge-gk-lb1-aufklaerung-staat': ENGLAND,
  'ge-gk-lb1-wirtschaft-wandel': WANDEL,
  'ge-gk-lb1-sozialstruktur': SOZIAL,
  'ge-gk-lb1-quellen-aufklaerung': ARBEITER,
  'ge-gk-lb1-geschlecht-recht': SACHSEN,
  'ge-gk-lb1-revolutionen': REVOLUTION,
  'ge-gk-lb1-buergertum': FEST,
  'ge-gk-lb1-verfassungsstaat': STAAT,
  'ge-gk-lbw-nation__neu': NATION,
  'ge-gk-lbw-mythen__neu': MYTHEN,
}
