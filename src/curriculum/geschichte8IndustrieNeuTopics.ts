/**
 * Geschichte Klasse 8, LB2 „Industrialisierung“ und LB3 „Kinderarbeit“ (Paket K8 P2): Neu-Kopien zu den
 * freigegebenen Themen (Überblick, England, Deutschland, Folgen, Kinderarbeit) und Füllung der leeren Themen
 * (Vorindustrie, Soziale Frage, Schutzgesetze, Schule, Alltag, Migration, Technikfolgen).
 * Die Originale bleiben unverändert. Belege: docs/lehrplan-mapping/geschichte-belege-p2.md.
 */
import type { Rng } from '../lib/rng'
import { bioFw, classifySlotsTask, matchTermsTask, shuffleChoices, sortChronologyTask } from './biologieHelpers'
import { constitutionTask, type ConstitutionTaskInput } from './constitutionTaskHelpers'
import { historyMapTask, type HistoryMapTaskInput } from './historyMapTaskHelpers'
import { idKeyTask, type IdKeyTaskInput } from './idKeyTaskHelpers'
import { sourceAnalysisTask, type SourceAnalysisTaskInput } from './sourceAnalysisTaskHelpers'
import {
  barChartTask,
  causeEffectTask,
  curveDrawTask,
  choicePickTask,
  multiSelectTask,
  sourceQuoteTask,
  textTask,
} from './taskHelpers'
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
    const dedupeKey = `ge:k8p2:${name}:${key}`
    return {
      ...build(rng),
      dedupeKey,
      contentIds: fact ? [dedupeKey, `ge:k8p2:fakt:${fact}`] : [dedupeKey],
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

/** Zahleneingabe; `unit` ist nur eine zusätzlich akzeptierte Schreibweise. */
const num = (question: string, value: number, unit: string, explanation: string): Build => () =>
  textTask({
    question,
    // Tausender auch mit Punkt oder Leerzeichen geschrieben (1.300 / 1 300).
    accepted: [...new Set([String(value), value.toLocaleString('de-DE'), value.toLocaleString('de-DE').replace(/\./g, ' ')])].flatMap((v) => [v, `${v} ${unit}`]),
    solution: `${value} ${unit}`,
    explanation,
  })

const bars = (input: Parameters<typeof barChartTask>[0]): Build => () => barChartTask(input)
const curve = (input: Parameters<typeof curveDrawTask>[0]): Build => () => curveDrawTask(input)
const timeline = (input: TimelineTaskInput): Build => () => timelineTask(input)
const source = (input: SourceAnalysisTaskInput): Build => () => sourceAnalysisTask(input)
const map = (input: HistoryMapTaskInput): Build => () => historyMapTask(input)
const scheme = (input: ConstitutionTaskInput): Build => () => constitutionTask(input)
const idkey = (input: IdKeyTaskInput): Build => () => idKeyTask(input)

/** Selbst geschriebene Texte sind immer als erfunden gekennzeichnet. */
const example = (title: string, year: number) => ({
  author: 'TaskTrophy',
  title,
  year,
  reference: 'erfundener Beispieltext',
  kind: 'example' as const,
})

const translation = (author: string, title: string, year: number, reference: string) => ({
  author,
  title,
  year,
  reference,
  kind: 'translation' as const,
})

// ---------------------------------------------------------------------------
// Überblick: Begriff, Merkmale, Doppelgesicht
// ---------------------------------------------------------------------------
const UEBERBLICK = topic('industrialisierung', 'Industrielle Revolution', [
  [
    'zeitstrahl',
    'Die Industrialisierung dauerte viele Jahrzehnte. Erfindungen in Großbritannien gingen ihren Folgen auf dem europäischen Festland oft lange voraus.',
    timeline({
      mode: 'place',
      question: 'Lege die Stationen auf den Zeitstrahl von 1750 bis 1900.',
      axis: { min: 1750, max: 1900, step: 1, tickStep: 25 },
      events: [
        { label: 'Spinnmaschine „Jenny“ entsteht', year: 1765, tolerance: 6 },
        { label: 'Erste öffentliche Dampfbahn', year: 1825, tolerance: 6 },
        { label: 'Bahn Leipzig–Dresden ist fertig', year: 1839, tolerance: 6 },
        { label: 'Kassen für Kranke per Gesetz', year: 1883, tolerance: 6 },
      ],
      solution: '1765 Jenny, 1825 Stockton–Darlington, 1839 Leipzig–Dresden, 1883 Krankenversicherung',
      explanation: 'Die Jenny entstand um 1765, die Bahn Stockton–Darlington 1825, die Strecke Leipzig–Dresden war 1839 durchgehend befahrbar, die Krankenversicherung kam 1883.',
    }),
    'ld1839',
  ],
  [
    'vorher-nachher',
    'Vor der Industrialisierung arbeiteten die meisten Menschen auf dem Land oder in kleinen Werkstätten. Danach veränderten sich Antrieb, Arbeitsort und Zeiteinteilung.',
    classify(
      'Was ist typisch für die Zeit vor der Industrialisierung, was für die Industriezeit?',
      ['vorindustriell', 'industriell'],
      [
        ['Muskelkraft, Wind und Wasser treiben die Arbeit an', 0],
        ['Kohle befeuert Maschinen, die viele Geräte antreiben', 1],
        ['Die Familie spinnt in der eigenen Stube', 0],
        ['Hunderte arbeiten in einem Gebäude an Maschinen', 1],
        ['Jahreszeit und Tageslicht bestimmen die Arbeit', 0],
        ['Fabrikuhr und Glocke geben den Arbeitstakt vor', 1],
      ],
      'Vorindustriell prägen Handarbeit, Heim und Natur den Alltag. Die Industriezeit bringt Maschinen, Fabriken und feste Zeiten.',
    ),
  ],
  [
    'kette',
    'In der Industrialisierung löste eine Veränderung oft die nächste aus. Deshalb spricht man von Wechselwirkungen zwischen Technik, Wirtschaft und Gesellschaft.',
    cause(
      'Verbinde jede Ursache mit ihrer Folge.',
      [
        ['Immer mehr Dampfmaschinen laufen', 'Die Nachfrage nach Steinkohle steigt stark'],
        ['Fabriken entstehen in wenigen Städten', 'Viele Menschen ziehen vom Land in diese Orte'],
        ['Maschinen stellen Stoffe in Massen her', 'Kleidung kann billiger verkauft werden'],
        ['Viele Arbeiter erleben dieselben Nöte', 'Sie schließen sich in Vereinen zusammen'],
      ],
      'Maschinen brauchen Brennstoff, Fabriken ziehen Arbeitskräfte an, Massenproduktion senkt Preise und gemeinsame Lage führt zu Zusammenschlüssen.',
    ),
  ],
  [
    'doppelgesicht',
    'Die Industrialisierung brachte Gewinne und Lasten zugleich. Wer sie beurteilt, sollte beide Seiten nebeneinander betrachten.',
    classify(
      'Fortschritt oder Kosten? Ordne die Befunde zu.',
      ['Fortschritt', 'Kosten'],
      [
        ['Waren erreichen mit der Bahn ferne Märkte schneller', 0],
        ['Rauch und Abwässer belasten Stadtviertel', 1],
        ['Stoffe und Werkzeuge werden für mehr Menschen erschwinglich', 0],
        ['Lange Schichten an Maschinen erschöpfen die Menschen', 1],
        ['Neue Berufe im Maschinenbau entstehen', 0],
        ['Familien wohnen dicht gedrängt in wenigen Räumen', 1],
      ],
      'Schnellerer Verkehr, billigere Waren und neue Berufe stehen Umweltschäden, Erschöpfung und Wohnungsnot gegenüber.',
    ),
  ],
  [
    'sort-erfindungen',
    'Viele Erfindungen bauten aufeinander auf. Zwischen den ersten Dampfmaschinen und der Eisenbahn lagen mehr als hundert Jahre.',
    sort(
      'Ordne chronologisch (ältestes zuerst).',
      [
        'Newcomen baut eine Dampfpumpe für ein Bergwerk',
        'Hargreaves entwickelt eine Spinnmaschine für viele Fäden',
        'Die erste öffentliche Dampfbahn fährt in Nordengland',
        'Zwischen Leipzig und Dresden rollen durchgehend Züge',
      ],
      'Newcomen 1712, Spinning Jenny um 1765, Stockton–Darlington 1825, Leipzig–Dresden 1839.',
    ),
    'ld1839',
  ],
  [
    'quelle-urteil',
    'Berichte über neue Fabriken mischen oft Beobachtungen und Meinungen. Beides zu trennen ist der erste Schritt der Quellenkritik.',
    source({
      mode: 'text',
      question: 'Ein Bürger beschreibt die neue Fabrik in seiner Stadt. Markiere Beobachtungen und Wertungen.',
      source: example('Brief aus einer Industriestadt', 1840),
      categories: ['Beobachtung', 'Wertung'],
      segments: [
        { text: 'Am Fluss steht seit diesem Jahr ein Gebäude mit vielen Fenstern.', category: 'Beobachtung' },
        { text: 'Lieber Bruder!' },
        { text: 'Das ist ein wahrer Segen für unsere arme Gegend.', category: 'Wertung' },
        { text: 'Morgens um sechs läutet dort eine Glocke.', category: 'Beobachtung' },
        { text: 'Schrecklich, wie der Ruß alles verdirbt.', category: 'Wertung' },
      ],
      solution: 'Beobachtungen: Gebäude, Glocke. Wertungen: Segen, schrecklich.',
      explanation: 'Gebäude und Glocke kann man nachprüfen. „Segen“ und „schrecklich“ sagen, wie der Schreiber die Sache findet.',
    }),
  ],
  [
    'begriffe',
    'Historiker benutzen Fachbegriffe, um lange Entwicklungen knapp zu benennen. Die Begriffe entstanden teilweise erst im Nachhinein.',
    match(
      'Ordne jedem Begriff seine Bedeutung zu.',
      [
        ['Mechanisierung', 'Maschinen übernehmen Handarbeit'],
        ['Urbanisierung', 'Immer mehr Menschen leben in Städten'],
        ['Leitsektor', 'Wirtschaftszweig, der andere mitzieht'],
        ['Pauperismus', 'Massenarmut im frühen 19. Jahrhundert'],
      ],
      'Zollgrenze zwischen zwei Staaten',
      'Mechanisierung betrifft die Arbeit, Urbanisierung das Wohnen, Leitsektoren treiben andere Branchen an, Pauperismus bezeichnet Massenarmut.',
    ),
  ],
  [
    'revolution-wort',
    'Der Ausdruck „Industrielle Revolution“ lehnt sich an die Französische Revolution an. Die Dampfmaschine setzte sich selbst in England nur langsam durch.',
    mc(
      'Warum passt das Wort „Revolution“, obwohl der Wandel Jahrzehnte dauerte?',
      'Weil er Arbeit und Gesellschaft grundlegend veränderte',
      [
        'Weil Arbeiter dabei überall die Regierungen stürzten',
        'Weil alle Fabriken innerhalb eines Jahres entstanden',
        'Weil ein König ihn per Gesetz an einem Tag befahl',
      ],
      'Entscheidend ist die Tiefe des Wandels, nicht sein Tempo oder ein Umsturz.',
    ),
  ],
  [
    'merkmale',
    'Neben Maschinen gehören auch neue Formen der Arbeit und der Versorgung mit Energie zum Wandel. Manches Alte bestand lange weiter.',
    multi(
      'Welche Merkmale gehören zur Industrialisierung? Wähle alle zutreffenden.',
      ['Massenproduktion mit Maschinen', 'Lohnarbeit in Fabriken', 'Steinkohle als wichtiger Energieträger'],
      ['Zunftzwang für jeden neuen Betrieb', 'Verbot aller Fernhandelswege', 'Rückzug der Menschen aus den Städten'],
      'Maschinen, Lohnarbeit und Kohle sind typisch. Zunftzwang, Handelsverbot und Stadtflucht passen nicht.',
    ),
  ],
  [
    'energie',
    'Energie entscheidet darüber, wo und wie viel produziert werden kann. In der frühen Industrialisierung war Wasserkraft noch lange sehr wichtig.',
    mc(
      'Welchen Vorteil hatte die Dampfmaschine gegenüber dem Wasserrad?',
      'Fabriken brauchten keinen passenden Flusslauf mehr',
      [
        'Sie kam ohne jeden Brennstoff und ohne Wartung aus',
        'Sie war von Anfang an viel billiger als Wasserkraft',
        'Sie machte Arbeiter in den Fabriken überflüssig',
      ],
      'Mit Dampfkraft konnten Fabriken auch fern vom Wasser stehen. Anfangs war Wasserkraft oft noch billiger.',
    ),
  ],
  [
    'schema-kreislauf',
    'Kohle, Eisen und Eisenbahn waren eng miteinander verflochten. Jeder dieser Bereiche brauchte die anderen.',
    scheme({
      mode: 'place',
      scheme: {
        title: 'Wer braucht was? Kohle, Eisen und Bahn',
        year: 'um 1850',
        boxes: [
          { id: 'kohle', label: 'Steinkohle-|bergbau', row: 0, col: 1 },
          { id: 'eisen', label: 'Eisen-|werke', row: 1, col: 0 },
          { id: 'bahn', label: 'Eisen-|bahn', row: 1, col: 2 },
        ],
        relations: [
          { from: 'kohle', to: 'eisen', kind: 'leistet' },
          { from: 'eisen', to: 'bahn', kind: 'leistet' },
          { from: 'bahn', to: 'kohle', kind: 'leistet' },
        ],
      },
      distractors: ['Zunft-|meister', 'Guts-|herr'],
      question: 'Wer liefert wem etwas? Der Bergbau ist schon eingetragen. Folge den Pfeilen und setze die beiden anderen Bereiche ein.',
      blanks: ['eisen', 'bahn'],
      solution: 'Steinkohlebergbau → Eisenwerke → Eisenbahn → Steinkohlebergbau',
      explanation: 'Kohle heizt die Hochöfen, die Werke liefern Schienen, und die Bahn bringt die schwere Kohle weiter.',
    }),
  ],
  [
    'kohle-textil',
    'Um 1760 verarbeiteten englische Betriebe wenig Baumwolle, hundert Jahre später ein Vielfaches. Solche Zahlen zeigen, wie sich der Ausstoß veränderte.',
    num(
      'Erfundenes Rechenbeispiel: Eine Spinnerin schafft am Spinnrad 1 Faden gleichzeitig, an einer Maschine 16 Fäden. Wie viele Fäden schaffen 5 solche Maschinen gleichzeitig?',
      80,
      'Fäden',
      '5 Maschinen mit je 16 Fäden ergeben 80 Fäden gleichzeitig.',
    ),
  ],
  [
    'zuordnung-wandel',
    'Die Veränderungen trafen ganz verschiedene Bereiche des Lebens. Eine Gliederung hilft beim Urteil.',
    classify(
      'Welchem Bereich gehört die Veränderung vor allem an?',
      ['Wirtschaft', 'Gesellschaft', 'Umwelt'],
      [
        ['Aktiengesellschaften sammeln Geld für große Betriebe', 0],
        ['Fabrikherren und Lohnarbeiter bilden neue Gruppen', 1],
        ['Flüsse werden durch Abwässer verschmutzt', 2],
        ['Güter werden über weite Strecken gehandelt', 0],
        ['Vereine und Gewerkschaften entstehen', 1],
        ['Rauch legt sich über Stadt und Felder', 2],
      ],
      'Kapital und Handel betreffen die Wirtschaft, neue Gruppen und Vereine die Gesellschaft, Rauch und Abwässer die Umwelt.',
    ),
  ],
  [
    'tageslauf-beleg',
    'Die Industrialisierung wirkte bis in den Tagesablauf hinein. Berichte aus Familien können das sichtbar machen.',
    source({
      mode: 'evidence',
      question: 'Welche Sätze belegen die Aussage? Markiere sie.',
      statement: 'Die Fabrik bestimmte den Tagesablauf der Familie.',
      source: example('Erinnerungen einer Arbeitertochter', 1885),
      segments: [
        { text: 'Wenn die Werkssirene ging, musste Vater schon vor dem Tor stehen.', evidence: true },
        { text: 'Unser Haus hatte eine grüne Tür.' },
        { text: 'Gegessen wurde erst, wenn die Schicht der Mutter zu Ende war.', evidence: true },
        { text: 'Der Onkel sammelte Briefmarken.' },
      ],
      solution: 'Sätze 1 und 3',
      explanation: 'Sirene und Schichtende legen fest, wann die Familie aufbricht und isst.',
    }),
  ],
  [
    'baumwolle-vielfach',
    'Um 1760 verarbeiteten englische Betriebe noch wenig Baumwolle. Hundert Jahre später war es ein Vielfaches.',
    () =>
      textTask({
        question: 'In England wurden 1760 rund 1 300 Tonnen Baumwolle verarbeitet, 1860 rund 190 000 Tonnen. Ungefähr das Wievielfache ist das? Runde auf Zehner.',
        accepted: ['150', '150-fach', '150fach', 'das 150fache', 'das 150-fache'],
        solution: '150',
        explanation: '190 000 : 1 300 ≈ 146, gerundet 150.',
      }),
  ],
])

// ---------------------------------------------------------------------------
// Vorindustrieller Wandel: Zunft, Verlag, Manufaktur, Merkantilismus
// ---------------------------------------------------------------------------
const VORINDUSTRIE = topic('vorindustrie', 'Zunft', [
  [
    'begriffe',
    'Lange vor den Fabriken gab es verschiedene Wege, Waren herzustellen. Sie unterschieden sich darin, wem Werkstoff und Werkzeug gehörten.',
    match(
      'Ordne jedem Begriff seine Erklärung zu.',
      [
        ['Zunft', 'Verband von Handwerkern eines Berufs in der Stadt'],
        ['Verlagssystem', 'Kaufmann streckt Rohstoff vor, Arbeit geschieht daheim'],
        ['Manufaktur', 'Viele Fachleute arbeiten unter einem Dach vor allem von Hand'],
        ['Merkantilismus', 'Staatliche Wirtschaftspolitik für volle Kassen'],
      ],
      'Fabrik mit Dampfmaschinen und Fließband',
      'Zunft und Verlag organisieren die Arbeit, die Manufaktur bündelt sie, der Merkantilismus ist eine Politik der Herrscher.',
    ),
  ],
  [
    'drei-formen',
    'Werkstatt, Heimarbeit und Manufaktur bestanden lange nebeneinander. In jeder Form lag die Kontrolle bei anderen.',
    classify(
      'Zu welcher Produktionsform passt die Beschreibung?',
      ['Zunfthandwerk', 'Verlagssystem', 'Manufaktur'],
      [
        ['Der Meister bildet Lehrlinge aus und haftet für gute Ware', 0],
        ['Eine Weberin arbeitet zu Hause für einen Kaufmann', 1],
        ['Arbeiter teilen die Herstellung in einzelne Schritte auf', 2],
        ['Die Ordnung der Stadt regelt Preise und Zahl der Meister', 0],
        ['Der Händler bringt Garn und holt das Tuch ab', 1],
        ['Ein Fürst lässt in einem großen Haus Porzellan fertigen', 2],
      ],
      'Zunft: Meister und Regeln. Verlag: Heimarbeit für einen Kaufmann. Manufaktur: Arbeitsteilung an einem Ort.',
    ),
  ],
  [
    'ausbildung',
    'Im Handwerk durchlief man feste Stufen. Die Lehrzeit dauerte mehrere Jahre, die Meisterwürde war schwer zu erreichen.',
    sort(
      'Ordne die Stufen eines Handwerkers: Beginne mit dem Anfang.',
      ['Als Lehrling in die Werkstatt eines Meisters eintreten', 'Nach der Lehre zum Gesellen freigesprochen werden', 'Auf Wanderschaft bei anderen Meistern arbeiten', 'Selbst als Meister eine Werkstatt führen'],
      'Auf die Lehre folgt das Gesellendasein, oft mit Wanderschaft, erst danach die Meisterschaft.',
    ),
  ],
  [
    'zunft-pyramide',
    'In der Werkstatt gab es eine Rangordnung. Nur eine Gruppe davon hatte in der Zunft volle Mitsprache.',
    scheme({
      mode: 'place',
      scheme: {
        title: 'Rangordnung im Handwerk',
        year: 'um 1600',
        boxes: [
          { id: 'meister', label: 'Meister', row: 0, col: 1 },
          { id: 'gesellen', label: 'Gesellen', row: 1, col: 1, span: 2 },
          { id: 'lehrlinge', label: 'Lehr-|linge', row: 2, col: 0, span: 3 },
        ],
        relations: [
          { from: 'meister', to: 'gesellen', kind: 'weist' },
          { from: 'gesellen', to: 'lehrlinge', kind: 'weist' },
        ],
      },
      distractors: ['Guts-|herr', 'Fabrik-|arbeiter'],
      question: 'Setze die Gruppen an die richtige Stelle: oben die mit den meisten Rechten.',
      solution: 'Meister, darunter Gesellen, darunter Lehrlinge',
      explanation: 'Meister bestimmten in der Zunft, Gesellen und Lehrlinge hatten weniger oder kein Mitspracherecht.',
    }),
  ],
  [
    'zunft-quelle',
    'Zunftordnungen schrieben genau vor, wie gearbeitet werden sollte. Solche Regeln schützten Verbraucher, begrenzten aber auch den Wettbewerb.',
    source({
      mode: 'text',
      question: 'Lies die Ordnung der Bäcker. Markiere, was Qualität sichern soll und was die Zahl der Konkurrenten begrenzt.',
      source: example('Aus einer Bäckerordnung', 1550),
      categories: ['Sicherung der Qualität', 'Begrenzung der Konkurrenz'],
      segments: [
        { text: 'Jedes Brot soll das festgesetzte Gewicht haben.', category: 'Sicherung der Qualität' },
        { text: 'Die Ordnung wurde in der Ratsstube verlesen.' },
        { text: 'In unserer Stadt sollen nicht mehr als zwölf Meister backen.', category: 'Begrenzung der Konkurrenz' },
        { text: 'Verdorbenes Mehl darf niemand verwenden.', category: 'Sicherung der Qualität' },
        { text: 'Kein Fremder darf sein Brot in unseren Gassen verkaufen.', category: 'Begrenzung der Konkurrenz' },
      ],
      solution: 'Qualität: Gewicht, kein verdorbenes Mehl. Konkurrenz: Zahl der Meister, kein Verkauf durch Fremde.',
      explanation: 'Gewicht und Mehl betreffen die Ware. Höchstzahl und Verbot für Fremde schützen die Einkommen der Meister.',
    }),
  ],
  [
    'verlag-abhaengig',
    'Im Verlagssystem wurde in den Wohnungen gearbeitet, oft auf dem Land. Das Werkzeug gehörte manchmal den Heimarbeitern selbst, manchmal nicht.',
    mc(
      'Warum gerieten viele Heimarbeiter vom Verleger in Abhängigkeit?',
      'Er lieferte den Rohstoff und bestimmte den Ankaufpreis',
      [
        'Er verbot ihnen, in ihrer Wohnung zu arbeiten',
        'Er stellte sie alle als Meister mit festem Gehalt an',
        'Er war zugleich immer ihr gewählter Zunftvorsteher',
      ],
      'Wer Rohstoff und Absatz beherrscht, kann Löhne und Preise bestimmen.',
    ),
    'verlag',
  ],
  [
    'arbeitsteilung',
    'Manufakturen wurden oft von Fürsten gefördert und stellten zum Beispiel Porzellan oder Tuche her. Die meisten Arbeiten wurden noch von Hand erledigt.',
    mc(
      'Warum stellten Manufakturen mehr her als eine kleine Werkstatt?',
      'Weil die Arbeit in viele geübte Teilschritte zerlegt wurde',
      [
        'Weil Dampfmaschinen alle Handgriffe schon übernahmen',
        'Weil jeder Arbeiter das ganze Stück allein herstellte',
        'Weil die Zünfte dort die Arbeitsweise festlegten',
      ],
      'Arbeitsteilung macht jeden Handgriff schneller. Maschinen wie in der Fabrik fehlten noch weitgehend.',
    ),
  ],
  [
    'manufaktur-fabrik',
    'Der Übergang zwischen Manufaktur und Fabrik war fließend. Zeitgenossen nannten auch Manufakturen manchmal „Fabrik“.',
    classify(
      'Was unterscheidet Manufaktur und Fabrik? Ordne zu.',
      ['eher Manufaktur', 'eher Fabrik'],
      [
        ['Die Handarbeit überwiegt', 0],
        ['Kraftmaschinen treiben viele Arbeitsmaschinen an', 1],
        ['Die Werkzeuge werden in der Hand geführt', 0],
        ['Der Takt der Maschine bestimmt das Arbeitstempo', 1],
      ],
      'In der Manufaktur arbeitet man vor allem mit Werkzeugen, in der Fabrik gibt die Maschine den Takt vor.',
    ),
  ],
  [
    'merkantil-kette',
    'Absolutistische Herrscher brauchten Geld für Heer, Beamte und Hof. Deshalb lenkten sie den Handel.',
    cause(
      'Verbinde jede Maßnahme mit der erhofften Wirkung.',
      [
        ['Hohe Zölle auf fremde Fertigwaren', 'Heimische Waren werden im Land eher gekauft'],
        ['Billige Einfuhr von Rohstoffen', 'Manufakturen im Land können mehr verarbeiten'],
        ['Verkauf von Fertigwaren ins Ausland', 'Geld fließt ins Land'],
        ['Förderung des Bevölkerungswachstums', 'Mehr Arbeitskräfte und Steuerzahler'],
      ],
      'Zölle schützen, Rohstoffe speisen Manufakturen, Ausfuhr bringt Geld und viele Menschen bedeuten Arbeit und Steuern.',
    ),
  ],
  [
    'bilanz',
    'Die Handelsbilanz vergleicht den Wert der Ausfuhren mit dem Wert der Einfuhren. Merkantilisten strebten einen Überschuss an.',
    num(
      'Erfundenes Rechenbeispiel: Ein Fürstentum führt Waren für 900 Taler aus und für 650 Taler ein. Wie groß ist der Überschuss in Talern?',
      250,
      'Taler',
      '900 − 650 = 250 Taler Überschuss.',
    ),
  ],
  [
    'zeitstrahl',
    'Das Verlagssystem ist älter als die Manufakturen der Fürsten. Die Maschinen kamen noch später hinzu.',
    timeline({
      mode: 'place',
      question: 'Lege die Stationen auf den Zeitstrahl von 1650 bis 1850.',
      axis: { min: 1650, max: 1850, step: 1, tickStep: 50 },
      events: [
        { label: 'Colbert lenkt Frankreichs Finanzen', year: 1665, tolerance: 10 },
        { label: 'Meißen beginnt mit Porzellan', year: 1710, tolerance: 10 },
        { label: 'Spinnmaschine „Jenny“ entsteht', year: 1765, tolerance: 10 },
        { label: 'Bahn Leipzig–Dresden ist fertig', year: 1839, tolerance: 10 },
      ],
      solution: '1665 Colbert, 1710 Meißen, 1765 Jenny, 1839 Leipzig–Dresden',
      explanation: 'Colbert wurde 1665 Generalkontrolleur der Finanzen, August der Starke gründete 1710 die Manufaktur in Meißen, die Jenny entstand um 1765, die Bahn war 1839 fertig.',
    }),
    'ld1839',
  ],
  [
    'karte-meissen',
    'In Sachsen förderte August der Starke eine Manufaktur, deren Ware an europäischen Höfen begehrt war. Sie verarbeitete eine besondere Erde zu feinem Geschirr.',
    map({
      mode: 'select',
      map: 'sachsen',
      question: 'In welcher Stadt ließ August der Starke 1710 eine Porzellanmanufaktur gründen? Tippe sie an.',
      places: ['meissen', 'leipzig', 'chemnitz', 'zwickau', 'freiberg'],
      targets: ['meissen'],
      names: true,
      solution: 'Meißen',
      explanation: 'Die Porzellanmanufaktur entstand 1710 in Meißen und ist bis heute bekannt.',
    }),
  ],
  [
    'bestimmen',
    'Ein Bestimmungsschlüssel führt Schritt für Schritt zu einem Begriff. Jede Frage teilt die Möglichkeiten in zwei Gruppen.',
    idkey({
      mode: 'walk',
      question: 'Eine Familie spinnt in ihrer Stube. Ein Kaufmann liefert die Wolle und holt das Garn ab. Bestimme die Produktionsform.',
      specimen: 'verlag',
      couplets: [
        {
          id: '1',
          feature: 'Rohstoff',
          a: { text: 'Ein Kaufmann oder Unternehmer stellt den Werkstoff', value: 'fremd', goto: '2' },
          b: { text: 'Der Handwerksmeister beschafft ihn selbst', value: 'eigen', taxon: 'zunft' },
        },
        {
          id: '2',
          feature: 'Arbeitsort',
          a: { text: 'Gearbeitet wird in der eigenen Wohnung', value: 'daheim', taxon: 'verlag' },
          b: { text: 'Gearbeitet wird in einem großen Betrieb', value: 'im Betrieb', goto: '3' },
        },
        {
          id: '3',
          feature: 'Antrieb',
          a: { text: 'Die Arbeit geschieht vor allem von Hand', value: 'Hand', taxon: 'manufaktur' },
          b: { text: 'Kraftmaschinen treiben die Geräte an', value: 'Maschine', taxon: 'fabrik' },
        },
      ],
      taxa: [
        {
          id: 'verlag',
          label: 'Verlagssystem',
          description: 'Gearbeitet wird daheim, ein Kaufmann liefert den Rohstoff.',
          traits: { Rohstoff: 'fremd', Arbeitsort: 'daheim' },
        },
        { id: 'zunft', label: 'Zunfthandwerk' },
        { id: 'manufaktur', label: 'Manufaktur' },
        { id: 'fabrik', label: 'Fabrik' },
      ],
      solution: 'Weg 1a → 2a: Verlagssystem',
      explanation: 'Heimarbeit mit vorgestrecktem Rohstoff ist das Kennzeichen des Verlagssystems.',
    }),
    'verlag',
  ],
  [
    'zunft-nachteil',
    'Zünfte sicherten ihren Mitgliedern ein Auskommen. Kritiker wie Adam Smith sahen darin aber auch Hindernisse.',
    multi(
      'Welche Nachteile konnte die Zunftordnung haben? Wähle alle zutreffenden.',
      ['Neue Verfahren ließen sich schwer einführen', 'Außenstehende hatten kaum Zugang zum Meisteramt', 'Preise blieben durch wenig Wettbewerb hoch'],
      ['Kinder durften in der Werkstatt nie mithelfen', 'Lehrlinge wurden stets sofort zu Meistern', 'Jeder durfte ohne Regeln ein Handwerk eröffnen'],
      'Strenge Regeln schützten die Mitglieder, bremsten aber Neuerungen, Zugang und Wettbewerb.',
    ),
  ],
  [
    'verlag-brief',
    'Im Verlagssystem standen Kaufmann und Heimarbeiterin in einem Geschäftsverhältnis. Beide Seiten hatten Aufgaben.',
    source({
      mode: 'text',
      question: 'Lies den Brief eines Verlegers. Markiere, was er liefert und was er verlangt.',
      source: example('Brief eines Verlegers an eine Weberin', 1780),
      categories: ['Er liefert', 'Er verlangt'],
      segments: [
        { text: 'Mein Bote bringt Euch am Montag zwanzig Pfund Garn.', category: 'Er liefert' },
        { text: 'Das Tuch muss in vier Wochen fertig sein.', category: 'Er verlangt' },
        { text: 'Der Weg zu Eurem Dorf ist schlammig.' },
        { text: 'Einen Zettel mit den Maßen für das Tuch lege ich bei.', category: 'Er liefert' },
        { text: 'Für fehlerhafte Stücke zahle ich nur die Hälfte.', category: 'Er verlangt' },
      ],
      solution: 'Er liefert: Garn, Maße. Er verlangt: Termin, fehlerfreie Ware.',
      explanation: 'Der Verleger stellt das Material und bestimmt Frist und Bedingungen.',
    }),
  ],
])

// ---------------------------------------------------------------------------
// England als Pionier
// ---------------------------------------------------------------------------
const ENGLAND = topic('england', 'Industrielle Revolution', [
  [
    'standort',
    'Britannien besaß günstige Voraussetzungen, die zusammenwirkten. Manche lieferte die Natur, andere entstanden durch Handel und Politik.',
    classify(
      'Welcher Art ist der Standortvorteil Großbritanniens?',
      ['Natur und Lage', 'Geld und Handel'],
      [
        ['Ergiebige Kohlevorkommen, die leicht zu erschließen sind', 0],
        ['Kolonien liefern Rohstoffe und nehmen Waren ab', 1],
        ['Küsten und Flüsse erleichtern den Transport', 0],
        ['Kaufleute besitzen Gewinne, die sie anlegen können', 1],
      ],
      'Kohle und Wasserwege sind natürliche Vorteile. Kolonialhandel und angelegtes Kapital sind wirtschaftliche Vorteile.',
    ),
  ],
  [
    'erfinder',
    'Mehrere Erfinder verbesserten Schritt für Schritt Antrieb, Spinnerei und Eisenherstellung. Keine einzelne Person „erfand“ die Industrialisierung.',
    match(
      'Ordne jeder Person ihre Neuerung zu.',
      [
        ['Thomas Newcomen', 'Dampfmaschine zum Wasserpumpen im Bergwerk'],
        ['James Watt', 'Dampfmaschine mit getrenntem Kondensator'],
        ['James Hargreaves', 'Spinnmaschine „Jenny“ mit vielen Spindeln'],
        ['Richard Arkwright', 'Spinnmaschine, die ein Wasserrad antreibt'],
        ['Abraham Darby', 'Eisenschmelze mit Koks statt Holzkohle'],
      ],
      'Buchdruck mit beweglichen Lettern',
      'Newcomen 1712, Watt mit eigenem Kondensator, Hargreaves Jenny, Arkwright Waterframe, Darby Koksverfahren.',
    ),
  ],
  [
    'jenny-weber',
    'Vor der Spinnmaschine brauchte ein Weber mehrere Spinner, um genug Garn zu bekommen. Das Spinnen war der Engpass.',
    mc(
      'Was veränderte die Spinning Jenny vor allem?',
      'Ein Spinner erzeugte nun viel mehr Garn als zuvor',
      [
        'Weber konnten nun ganz ohne Garn Stoffe weben',
        'Die Baumwolle wuchs seitdem in England selbst',
        'Spinnereien arbeiteten ab sofort ohne Menschen',
      ],
      'Die Jenny spann viele Fäden gleichzeitig. Der Engpass beim Garn wurde kleiner.',
    ),
    'jenny',
  ],
  [
    'ketten',
    'Eine Neuerung schuf oft einen neuen Engpass an anderer Stelle. Solche Engpässe reizten Tüftler und Unternehmer.',
    cause(
      'Verbinde jede Neuerung oder Lage mit ihrer Folge.',
      [
        ['Schnellere Webstühle brauchen mehr Garn als zuvor', 'Erfinder suchen nach Spinnmaschinen'],
        ['Die Wälder liefern zu wenig Holzkohle', 'Eisenwerke setzen auf Koks aus Steinkohle'],
        ['Tiefe Gruben laufen voll Wasser', 'Dampfpumpen werden eingesetzt'],
        ['Kohle ist schwer und teuer zu befördern', 'Kanäle und Schienenwege werden gebaut'],
      ],
      'Engpässe beim Garn, beim Brennstoff, bei der Entwässerung und beim Transport trieben Neuerungen an.',
    ),
  ],
  [
    'zeitstrahl',
    'Zwischen den ersten Dampfmaschinen und der ersten öffentlichen Dampfbahn lagen über hundert Jahre. Wandel braucht Zeit.',
    timeline({
      mode: 'place',
      question: 'Lege die britischen Stationen auf den Zeitstrahl von 1700 bis 1860.',
      axis: { min: 1700, max: 1860, step: 1, tickStep: 25 },
      events: [
        { label: 'Newcomens Dampfpumpe', year: 1712, tolerance: 6 },
        { label: 'Arkwrights Spinnmaschine', year: 1769, tolerance: 6 },
        { label: 'Bahn Stockton–Darlington', year: 1825, tolerance: 6 },
        { label: 'Frauen nicht mehr unter Tage', year: 1842, tolerance: 6 },
      ],
      solution: '1712 Newcomen, 1769 Waterframe, 1825 Stockton–Darlington, 1842 Bergwerksgesetz',
      explanation: 'Newcomen 1712, Arkwright 1769, Stockton–Darlington 1825, das Bergwerksgesetz mit Verbot für Frauen und jüngere Kinder unter Tage 1842.',
    }),
  ],
  [
    'sort-textil',
    'Die Textilherstellung war ein Motor des Wandels. Ein Schritt folgte dem anderen.',
    sort(
      'Ordne die Spinntechnik chronologisch (ältestes zuerst).',
      ['Handspinnrad in der Bauernstube', 'Spinning Jenny mit vielen Spindeln', 'Waterframe mit Wasserradantrieb', 'Selbsttätige Spinnmaschine „Selfaktor“'],
      'Spinnrad, Jenny um 1765, Waterframe 1769, Selfaktor 1830.',
    ),
    'jenny',
  ],
  [
    'manchester',
    'Alexis de Tocqueville reiste 1835 durch England und notierte, was er in Manchester sah. Er beschrieb Glanz und Elend der Industriestadt.',
    source({
      mode: 'text',
      question: 'Tocqueville beschreibt Manchester. Markiere, wo er den Nutzen rühmt und wo er das Elend beklagt.',
      source: translation('Alexis de Tocqueville', 'Reisenotizen über Manchester', 1835, 'Journeys to England and Ireland, Ausgabe 1958, S. 104–107, eigene Übersetzung aus dem Englischen'),
      categories: ['Glanz und Nutzen', 'Elend und Schmutz'],
      segments: [
        { text: '[…] Manchester hat bereits 300 000 Einwohner und wächst ungeheuer schnell.' },
        { text: 'Eine Art schwarzer Rauch bedeckt die Stadt.', category: 'Elend und Schmutz' },
        { text: 'Die Sonne, durch ihn gesehen, ist eine Scheibe ohne Strahlen.', category: 'Elend und Schmutz' },
        { text: 'Tausend Geräusche stören dieses feuchte, dunkle Labyrinth […].', category: 'Elend und Schmutz' },
        { text: 'Aus diesem fauligen Abfluss strömt der größte Strom menschlichen Fleißes, um die ganze Welt zu befruchten.', category: 'Glanz und Nutzen' },
        { text: 'Aus dieser schmutzigen Kloake fließt reines Gold.', category: 'Glanz und Nutzen' },
      ],
      solution: 'Nutzen: Strom des Fleißes, Gold. Elend: Rauch, Sonne ohne Strahlen, Lärm im Labyrinth. Die Einwohnerzahl ist neutral.',
      explanation: 'Tocqueville sah beides: Manchester erzeugt Reichtum für die Welt und bietet seinen Bewohnern zugleich Schmutz und Lärm.',
    }),
    'manchester',
  ],
  [
    'manchester-urteil',
    'Wer eine Quelle beurteilt, fragt nach Verfasser, Zeit und Blickwinkel. Ein Reisender sieht anders als eine Arbeiterin.',
    quote(
      'Was lässt sich aus diesem Satz über die Haltung des Verfassers schließen?',
      'Aus dieser schmutzigen Kloake fließt reines Gold.',
      'Alexis de Tocqueville, 1835, eigene Übersetzung nach der englischen Ausgabe',
      'Er sieht Reichtum und Elend eng verbunden',
      ['Er hält die Stadt für rundum sauber und schön', 'Er fordert, alle Fabriken sofort zu schließen', 'Er berichtet nur Zahlen ohne jede Wertung'],
      'Das Bild verbindet Schmutz und Wert: Beides gehört zur selben Stadt.',
    ),
    'manchester',
  ],
  [
    'jenny-kosten',
    'Viele Neuerungen in der Textilherstellung brauchten weniger gelernte Kräfte. Manche Betroffene wehrten sich.',
    mc(
      'Warum zerstörten manche Textilarbeiter Maschinen?',
      'Sie fürchteten um ihre Arbeit und ihr Einkommen',
      [
        'Sie wollten die Industrie nach Frankreich verlegen',
        'Sie hielten Maschinen für ein Werk der Könige',
        'Sie wollten längere Schichten an den Maschinen erreichen',
      ],
      'Maschinen ersetzten handwerkliches Können durch einfache Handgriffe. Gelernte Arbeiter verloren ihren Vorsprung.',
    ),
  ],
  [
    'rechnen',
    'Englische Betriebe verarbeiteten um 1760 etwa 1 300 Tonnen Baumwolle, um 1860 etwa 190 000 Tonnen. Solche Zahlen zeigen das Tempo.',
    num(
      'Erfundenes Rechenbeispiel: Eine Fabrik verarbeitet im ersten Jahr 30 Ballen Baumwolle, im zehnten Jahr das Zwölffache. Wie viele Ballen sind das?',
      360,
      'Ballen',
      '30 · 12 = 360 Ballen.',
    ),
  ],
  [
    'uebertragung',
    'Andere Länder studierten die britischen Maschinen. Fachleute und Zeichnungen wanderten über den Kanal, trotz Verboten.',
    source({
      mode: 'evidence',
      question: 'Welche Sätze belegen die Aussage? Markiere sie.',
      statement: 'Britisches Wissen gelangte auch auf heimlichen Wegen ins Ausland.',
      source: example('Bericht eines Kaufmanns', 1790),
      segments: [
        { text: 'Mein Vetter kopierte nachts die Teile der englischen Spinnmaschine.', evidence: true },
        { text: 'Die Reise über das Meer war stürmisch.' },
        { text: 'In seinem Koffer lagen Zeichnungen, die niemand sehen sollte.', evidence: true },
        { text: 'Auf dem Markt kaufte er ein Paar neue Schuhe.' },
      ],
      solution: 'Sätze 1 und 3',
      explanation: 'Das heimliche Kopieren und die versteckten Zeichnungen belegen Wissensraub. Wetter und Schuhe belegen nichts.',
    }),
  ],
  [
    'darby-schema',
    'Die Eisenherstellung brauchte große Mengen Brennstoff. Abraham Darby begann 1709 mit dem Einsatz von Koks.',
    sort(
      'Ordne die Schritte der Eisenherstellung mit Koks.',
      ['Steinkohle aus der Grube fördern', 'Die Kohle zu Koks verkoken', 'Koks mit Eisenerz in den Hochofen füllen', 'Flüssiges Roheisen abstechen'],
      'Erst wird gefördert, dann verkokt, dann im Hochofen geschmolzen und schließlich abgestochen.',
    ),
  ],
  [
    'begruendet',
    'Eine gute Erklärung nennt mehrere Ursachen, die zusammen wirkten. Keine einzige hätte allein genügt.',
    multi(
      'Welche Voraussetzungen halfen Großbritannien beim Vorsprung? Wähle alle zutreffenden.',
      ['Kohle in günstiger Lage', 'Absatzmärkte durch Kolonialhandel', 'Kapital aus Handel und Landbesitz'],
      ['Ein Verbot privater Unternehmen', 'Völlige Abschottung vom Seehandel', 'Fehlende Wege zu den Häfen'],
      'Rohstoffe, Märkte und Kapital wirkten zusammen.',
    ),
  ],
  [
    'karte-london',
    'Die britischen Häfen verbanden die Werkstätten mit der Welt. Über sie kamen Rohstoffe an und gingen Waren hinaus.',
    map({
      mode: 'select',
      map: 'europa',
      question: 'Tippe die Stadt an, die in Großbritannien liegt.',
      places: ['london', 'paris', 'berlin', 'hamburg', 'wien'],
      targets: ['london'],
      names: true,
      solution: 'London',
      explanation: 'Von den gezeigten Städten liegt nur London auf der britischen Insel.',
    }),
  ],
  [
    'zweige',
    'Neue Maschinen entstanden in verschiedenen Zweigen der Wirtschaft. Manche halfen beim Stoff, andere bei Eisen und Kohle.',
    classify(
      'Für welchen Zweig war die Neuerung vor allem wichtig?',
      ['Herstellung von Stoffen', 'Bergbau und Eisen'],
      [
        ['Spinning Jenny', 0],
        ['Waterframe', 0],
        ['Selbsttätige Spinnmaschine „Selfaktor“', 0],
        ['Dampfpumpe von Newcomen', 1],
        ['Schmelzen mit Koks', 1],
      ],
      'Spinnmaschinen veränderten die Textilherstellung, Pumpe und Koks halfen Bergbau und Eisenhütten.',
    ),
  ],
])

// ---------------------------------------------------------------------------
// Industrialisierung in Deutschland (mit Sachsen)
// ---------------------------------------------------------------------------
const DEUTSCHLAND = topic('deutschland', 'Industrielle Revolution in Deutschland', [
  [
    'zeitstrahl',
    'Deutschland lag hinter England zurück, holte aber rasch auf. Verkehr und gemeinsame Märkte spielten dabei eine große Rolle.',
    timeline({
      mode: 'place',
      question: 'Lege die Stationen auf den Zeitstrahl von 1825 bis 1885.',
      axis: { min: 1825, max: 1885, step: 1, tickStep: 10 },
      events: [
        { label: 'Zollverein tritt in Kraft', year: 1834, tolerance: 2 },
        { label: 'Bahn Leipzig–Dresden ist fertig', year: 1839, tolerance: 2 },
        { label: 'Hartmanns erste Lokomotive', year: 1848, tolerance: 4 },
        { label: 'Hartmanns Werk wird eine AG', year: 1870, tolerance: 6 },
      ],
      solution: '1834 Zollverein, 1839 Leipzig–Dresden, 1848 erste Lokomotive, 1870 Aktiengesellschaft',
      explanation: 'Der Zollverein galt ab 1. Januar 1834, die Bahn war 1839 durchgehend befahrbar, Hartmann baute 1848 seine erste Lok und wandelte 1870 sein Werk um.',
    }),
    'ld1839',
  ],
  [
    'bauzeit',
    'Die Ferneisenbahn zwischen Leipzig und Dresden entstand abschnittsweise. Private Bürger aus Leipzig gründeten dafür eine Gesellschaft.',
    timeline({
      mode: 'span',
      question: 'Ziehe den Zeitraum auf: vom ersten Spatenstich der Strecke Leipzig–Dresden bis zur Eröffnung der ganzen Strecke.',
      axis: { min: 1825, max: 1850, step: 1, tickStep: 5 },
      from: 1836,
      to: 1839,
      tolerance: 1,
      solution: '1836 bis 1839',
      explanation: 'Der erste Spatenstich war am 1. März 1836, die ganze Strecke wurde am 7. April 1839 eröffnet.',
    }),
    'ld1839',
  ],
  [
    'karte-strecke',
    'Die erste deutsche Ferneisenbahn verband zwei sächsische Städte, eine davon ein wichtiger Messeplatz. Gebaut wurde sie mit dem Geld privater Aktionäre.',
    map({
      mode: 'select',
      map: 'sachsen',
      question: 'Zwischen welchen zwei Städten fuhr ab 1839 die erste deutsche Ferneisenbahn? Tippe beide an.',
      places: ['leipzig', 'dresden', 'chemnitz', 'zwickau', 'freiberg'],
      targets: ['leipzig', 'dresden'],
      names: true,
      solution: 'Leipzig und Dresden',
      explanation: 'Die Leipzig-Dresdner Eisenbahn war 1839 auf ganzer Länge eröffnet.',
    }),
    'ld1839',
  ],
  [
    'standorte',
    'Sachsen war früh und dicht industrialisiert. Alte Gewerbe in den Städten und im Gebirge bildeten dafür oft die Grundlage.',
    match(
      'Ordne jeder sächsischen Stadt ihren Schwerpunkt zu.',
      [
        ['Chemnitz', 'Maschinenbau und Textilindustrie'],
        ['Freiberg', 'Silberbergbau und Erzverhüttung'],
        ['Meißen', 'Porzellanherstellung'],
        ['Leipzig', 'Messen und Handel'],
      ],
      'Salzgewinnung am Meer',
      'Chemnitz wurde „sächsisches Manchester“, Freiberg war Bergbauzentrum, Meißen steht für Porzellan, Leipzig für Messe und Handel.',
    ),
  ],
  [
    'sachsen-manchester',
    'Chemnitz entwickelte sich im 19. Jahrhundert zur führenden Industriestadt. Man gab der Stadt den Namen einer englischen Industriestadt.',
    mc(
      'Warum nannte man Chemnitz das „sächsische Manchester“?',
      'Wegen der vielen Textil- und Maschinenfabriken',
      [
        'Weil dort die englische Sprache amtlich war',
        'Weil die Stadt zum britischen Reich gehörte',
        'Wegen ihres berühmten Seehafens an der Küste',
      ],
      'Der Vergleich zielt auf die Industrie, nicht auf Sprache oder Herrschaft.',
    ),
  ],
  [
    'hartmann',
    'Richard Hartmann kam 1832 als wandernder Handwerker nach Chemnitz und gründete später eine der größten Maschinenfabriken Sachsens. Dort entstanden Spinnmaschinen, Dampfmaschinen und Lokomotiven.',
    num(
      'Richard Hartmanns Werk hatte 1842 rund 200 Beschäftigte, 1857 rund 1 500. Um wie viele Personen wuchs die Belegschaft ungefähr?',
      1300,
      'Personen',
      '1 500 − 200 = 1 300. In 15 Jahren kamen über tausend Arbeitsplätze hinzu.',
    ),
    'hartmann',
  ],
  [
    'hartmann-weg',
    'Ein Lebensweg kann zeigen, wie aus Handwerk Industrie wurde. Die Hauptstationen haben eine feste Reihenfolge.',
    sort(
      'Ordne Richard Hartmanns Weg.',
      ['Als Wandergeselle nach Chemnitz kommen', 'Mit einem Partner eine kleine Werkstatt kaufen', 'Die erste eigene Dampflokomotive liefern', 'Das Werk in eine Aktiengesellschaft umwandeln'],
      'Ankunft 1832, Werkstatt 1837, Lokomotive 1848, Aktiengesellschaft 1870.',
    ),
    'hartmann',
  ],
  [
    'zollverein-kette',
    'Vor 1834 trennten viele Zollgrenzen die deutschen Staaten. Eine Ware konnte auf kurzem Weg mehrmals verzollt werden.',
    cause(
      'Verbinde jede Ursache mit ihrer Folge.',
      [
        ['Zollschranken zwischen Mitgliedstaaten fallen', 'Ein größerer Binnenmarkt entsteht'],
        ['Schienen verbinden Kohlereviere und Städte', 'Schwere Güter werden billiger befördert'],
        ['Der Bahnbau braucht Schienen und Lokomotiven', 'Eisenwerke und Maschinenbau wachsen'],
        ['Fabriken und Bergwerke suchen Arbeitskräfte', 'Menschen wandern in die Industriegebiete'],
      ],
      'Zollverein, Bahnbau und Industrie verstärkten sich gegenseitig.',
    ),
  ],
  [
    'leitsektoren',
    'Zuerst trieben Textil, Kohle, Eisen und Bahn das Wachstum an, gegen Ende des Jahrhunderts traten neue Zweige hinzu. Diese beruhten stark auf Forschung in Laboren.',
    classify(
      'Welcher Zweig gehört zur frühen Phase, welcher zur späteren Phase der Industrialisierung?',
      ['frühe Phase', 'spätere Phase'],
      [
        ['Spinnereien mit Baumwollmaschinen', 0],
        ['Farbstoffe und Medikamente aus der Chemie', 1],
        ['Bau der ersten Eisenbahnstrecken', 0],
        ['Elektrische Straßenbahnen und Glühlampen', 1],
        ['Aufschwung des Steinkohlenbergbaus', 0],
        ['Motoren und Generatoren für Strom', 1],
      ],
      'Chemie und Elektrotechnik sind Leitsektoren der späteren, „zweiten“ Industrialisierung.',
    ),
  ],
  [
    'nachzuegler',
    'Um 1800 war das Zunfthandwerk in der Krise, moderne Fabriken waren selten. Der Durchbruch kam später als in Großbritannien.',
    mc(
      'Welcher Umstand bremste die Industrialisierung in Deutschland zunächst?',
      'Viele Zollgrenzen zwischen zahlreichen Einzelstaaten',
      [
        'Ein gemeinsames Parlament, das Fabriken verbot',
        'Das völlige Fehlen jeder Art von Steinkohle',
        'Ein Mangel an Menschen, die Arbeit suchten',
      ],
      'Die Zersplitterung in viele Staaten mit eigenen Zöllen erschwerte den Handel.',
    ),
  ],
  [
    'nuernberg',
    'Die erste deutsche Eisenbahn fuhr in Bayern. Sie verband zwei benachbarte Städte und war sehr kurz.',
    num(
      'Die erste deutsche Eisenbahn zwischen Nürnberg und Fürth wurde 1835 eröffnet. Die Strecke Leipzig–Dresden war 1839 fertig. Wie viele Jahre liegen dazwischen?',
      4,
      'Jahre',
      '1839 − 1835 = 4 Jahre.',
    ),
  ],
  [
    'bahn-wirkung',
    'Der Bahnbau war in Deutschland ein Leitsektor der Industrialisierung. Er zog weitere Wirtschaftszweige mit sich.',
    multi(
      'Was brachte der Eisenbahnbau der Wirtschaft? Wähle alle zutreffenden.',
      ['Nachfrage nach Eisen für Schienen', 'Sinkende Kosten für den Transport', 'Viele Arbeitsplätze beim Streckenbau'],
      ['Ein Ende des Bergbaus in Sachsen', 'Höhere Zölle zwischen den Staaten', 'Langsamere Lieferungen von Gütern'],
      'Die Bahn verbrauchte Eisen, verbilligte den Transport und beschäftigte viele Menschen.',
    ),
  ],
  [
    'quelle-eisenbahn',
    'Menschen reagierten sehr verschieden auf die erste Bahn. Manche sahen Chancen, andere Gefahren.',
    source({
      mode: 'text',
      question: 'Zwei Meinungen zur neuen Bahn. Markiere, wer hofft und wer sich sorgt.',
      source: example('Gespräch auf dem Leipziger Markt', 1839),
      categories: ['Hoffnung', 'Sorge'],
      segments: [
        { text: 'Meine Waren sind nun viel schneller in Dresden.', category: 'Hoffnung' },
        { text: 'Der Markt war gut besucht.' },
        { text: 'Wer fährt dann noch mit meinem Fuhrwerk?', category: 'Sorge' },
        { text: 'Bald werden mehr Käufer in unsere Stadt kommen.', category: 'Hoffnung' },
        { text: 'Die Funken der Lokomotive könnten die Scheunen anzünden.', category: 'Sorge' },
      ],
      solution: 'Hoffnung: schnellere Waren, mehr Käufer. Sorge: Fuhrleute, Brandgefahr.',
      explanation: 'Kaufleute erwarteten Vorteile, Fuhrleute und Anwohner fürchteten Verluste und Schäden.',
    }),
  ],
  [
    'sachsen-grundlagen',
    'Sachsen brachte ältere Gewerbe mit und erhielt im 19. Jahrhundert neue Verkehrswege und Werke. Beides gehört zur Erklärung.',
    classify(
      'War das in Sachsen schon alt oder kam es erst im 19. Jahrhundert hinzu?',
      ['Schon lange vorher', 'Neu im 19. Jahrhundert'],
      [
        ['Silberbergbau bei Freiberg', 0],
        ['Messe in Leipzig', 0],
        ['Porzellan aus Meißen', 0],
        ['Ferneisenbahn Leipzig–Dresden', 1],
        ['Lokomotivbau in Chemnitz', 1],
      ],
      'Bergbau, Messe und Manufaktur sind älter als Eisenbahn und Lokomotivbau.',
    ),
  ],
  [
    'aktien-quelle',
    'Eine Eisenbahn kostete sehr viel Geld. Die Strecke Leipzig–Dresden wurde von einer Aktiengesellschaft gebaut.',
    source({
      mode: 'evidence',
      question: 'Welche Sätze belegen die Aussage? Markiere sie.',
      statement: 'Der Bahnbau wurde mit privatem Geld vieler Anleger bezahlt.',
      source: example('Bericht über eine Bahngesellschaft', 1836),
      segments: [
        { text: 'Kaufleute und Bürger haben Anteilscheine der Gesellschaft gekauft.', evidence: true },
        { text: 'Die Schienen werden entlang der Felder verlegt.' },
        { text: 'Von dem eingezahlten Geld der Anteilseigner werden die Arbeiter entlohnt.', evidence: true },
        { text: 'Der erste Frost kam in diesem Jahr früh.' },
      ],
      solution: 'Sätze 1 und 3',
      explanation: 'Anteilscheine und eingezahltes Geld zeigen die private Finanzierung.',
    }),
  ],
])

// ---------------------------------------------------------------------------
// Soziale Folgen: Stadt, Arbeit, Umwelt
// ---------------------------------------------------------------------------
const MENZEL = {
  src: '/history/ge-k8-menzel-walzwerk.jpg',
  alt: 'Gemälde einer großen Werkhalle mit vielen Menschen an Maschinen und mit Werkzeugen, rechts unten eine Gruppe Sitzender.',
  attribution: 'Adolph von Menzel, Das Eisenwalzwerk (1872–1875), gemeinfrei',
  width: 960,
  height: 596,
}

const FOLGEN = topic('folgen', 'Soziale Frage', [
  [
    'staedte-kurve',
    'Die Volkszählungen zeigen, wie schnell deutsche Städte wuchsen. Viele Zugezogene kamen vom Land auf der Suche nach Arbeit.',
    curve({
      question:
        'Zeichne die Einwohnerzahl von Chemnitz (in Tausend): 1875 rund 80, 1890 rund 140, 1910 rund 290. Verbinde die Punkte zu einer Kurve.',
      xAxis: { min: 1875, max: 1910, step: 5, label: 'Jahr' },
      yAxis: { min: 0, max: 350, step: 50, label: 'Einwohner in Tausend' },
      target: {
        type: 'samples',
        points: [
          [1875, 80],
          [1890, 140],
          [1910, 290],
        ],
      },
      keyXs: [1890],
      solution: '80 (1875), 140 (1890), 290 (1910) Tausend',
      explanation: 'Die Kurve steigt, und nach 1890 steigt sie steiler: Chemnitz wuchs in 35 Jahren auf mehr als das Dreifache, durch Zuzug, Geburten und Eingemeindungen.',
    }),
    'chemnitz-wachstum',
  ],
  [
    'staedte-rechnen',
    'Leipzig, Dresden und Chemnitz waren die großen Städte Sachsens. Alle drei wuchsen zwischen 1875 und 1910 stark.',
    num(
      'Leipzig hatte 1875 rund 127 000 Einwohner, 1910 rund 590 000. Um wie viele Tausend Menschen wuchs die Stadt?',
      463,
      'Tausend',
      '590 000 − 127 000 = 463 000. Zum Wachstum trugen auch Eingemeindungen von Nachbarorten bei.',
    ),
  ],
  [
    'menzel',
    'Adolph von Menzel malte eine Werkhalle, in der glühendes Metall gewalzt wird. Er stellte dar, wie Menschen und Maschinen dort zusammenwirkten.',
    source({
      mode: 'image',
      question: 'Deute Einzelheiten in Menzels Gemälde. Tippe die Punkte an und ordne ihnen eine Deutung zu.',
      source: {
        author: 'Adolph von Menzel',
        title: 'Das Eisenwalzwerk',
        year: 1875,
        reference: 'Gemälde, Alte Nationalgalerie Berlin',
        kind: 'original',
      },
      image: MENZEL,
      points: [
        { x: 43, y: 50, meaning: 'Schwere Arbeit mit Zangen am Metall' },
        { x: 86, y: 74, meaning: 'Essenspause mitten im Betrieb' },
        { x: 9, y: 47, meaning: 'Waschen nach der Arbeit' },
        { x: 31, y: 29, meaning: 'Großes Rad als Teil des Antriebs' },
      ],
      distractors: ['Ein Fabrikherr erteilt Befehle', 'Frauen arbeiten an Spinnmaschinen'],
      solution: 'Zangenarbeit, Pause, Waschen, Antriebsrad',
      explanation: 'Menzel zeigt Anstrengung und Alltag zugleich: Arbeit am heißen Metall, Essen in der Halle, Waschen und die Kraft der Maschinen.',
    }),
    'menzel',
  ],
  [
    'fabrikordnung',
    'Fabrikordnungen regelten Pünktlichkeit, Pausen und Strafen. Sie waren für die Beschäftigten verbindlich.',
    source({
      mode: 'text',
      question: 'Lies die Fabrikordnung. Markiere Pflichten und Strafen.',
      source: example('Ordnung einer Spinnerei', 1845),
      categories: ['Pflicht', 'Strafe'],
      segments: [
        { text: 'Alle Arbeiter haben um fünf Uhr an ihrem Platz zu stehen.', category: 'Pflicht' },
        { text: 'Die Spinnerei liegt am Fluss.' },
        { text: 'Wer zu spät kommt, verliert einen halben Tageslohn.', category: 'Strafe' },
        { text: 'Jeder hält seine Maschine sauber.', category: 'Pflicht' },
        { text: 'Für Gespräche während der Arbeit werden fünf Groschen abgezogen.', category: 'Strafe' },
      ],
      solution: 'Pflichten: Arbeitsbeginn, Sauberkeit. Strafen: halber Lohn, Geldabzug.',
      explanation: 'Die Ordnung schreibt Verhalten vor und droht mit Geld, das im knappen Haushalt fehlte.',
    }),
  ],
  [
    'mietskaserne',
    'Für die vielen Zugezogenen entstanden große Wohnhäuser mit Vorder- und Hinterhöfen. Oft teilten sich mehrere Personen wenige Räume.',
    cause(
      'Verbinde jede Ursache mit ihrer Folge.',
      [
        ['Viele Menschen ziehen in kurzer Zeit in die Stadt', 'Wohnungen werden knapp und teuer'],
        ['Löhne reichen kaum für die Miete', 'Familien nehmen Schlafgänger auf'],
        ['Viele leben eng beieinander ohne gute Wasserversorgung', 'Krankheiten breiten sich schneller aus'],
        ['Fabriken leiten Abwasser in Flüsse', 'Gewässer werden verschmutzt'],
      ],
      'Zuzug, niedrige Löhne, Enge und Abwässer prägten die Lage vieler Industriestädte.',
    ),
  ],
  [
    'begriffe',
    'Die Lage der Menschen änderte sich, und neue Ausdrücke entstanden. Sie beschreiben Wohnen, Arbeit und Umwelt.',
    match(
      'Ordne jedem Begriff die Bedeutung zu.',
      [
        ['Mietskaserne', 'Großes Wohnhaus mit vielen kleinen Wohnungen'],
        ['Schlafgänger', 'Mieter nur eines Bettes für einige Stunden'],
        ['Verstädterung', 'Wachsender Anteil der Städter'],
        ['Proletariat', 'Lohnarbeiter ohne eigene Produktionsmittel'],
      ],
      'Vorsteher einer Handwerkerzunft',
      'Die Begriffe beschreiben Wohnverhältnisse, Wanderung und die Lage der Arbeiterschaft.',
    ),
  ],
  [
    'umwelt-freiberg',
    'Bei Freiberg in Sachsen verhütteten die Werke Erze. Der Rauch schädigte Felder und Wälder, und der Staat zahlte Entschädigungen.',
    num(
      'Für Schäden durch Hüttenrauch zahlte der sächsische Staat von 1855 bis 1867 rund 137 000 Taler. In wie vielen Jahren (1855 und 1867 mitgezählt) verteilte sich das?',
      13,
      'Jahre',
      'Von 1855 bis einschließlich 1867 sind es 13 Jahre.',
    ),
    'huettenrauch',
  ],
  [
    'umwelt-esse',
    'Die Hüttenwerke wollten die Klagen über den Rauch verringern. In Halsbrücke bauten sie 1889 einen sehr hohen Schornstein.',
    mc(
      'Was bewirkte ein sehr hoher Schornstein gegen den Hüttenrauch?',
      'Er verteilte die Schadstoffe weiter, beseitigte sie aber nicht',
      [
        'Er verwandelte die Schadstoffe vollständig in Wasserdampf',
        'Er machte Entschädigungen für alle Zeiten überflüssig',
        'Er holte den Rauch zurück in die Öfen des Werks',
      ],
      'Höher abgeleiteter Rauch trifft die Nachbarn weniger, verschwindet aber nicht aus der Umwelt.',
    ),
    'huettenrauch',
  ],
  [
    'geschlecht',
    'Auch Frauen arbeiteten in Fabriken, Werkstätten und zu Hause gegen Lohn. Ihr Verdienst lag meist deutlich unter dem der Männer.',
    classify(
      'Welche Belastung trifft die Arbeiterfamilie im Bereich Arbeit, welche im Bereich Wohnen?',
      ['Arbeit', 'Wohnen'],
      [
        ['Lange Schichten an Maschinen', 0],
        ['Keine eigene Küche in der Wohnung', 1],
        ['Gefahr von Unfällen an ungeschützten Teilen', 0],
        ['Mehrere Personen teilen sich ein Bett', 1],
        ['Kurze Kündigungsfristen und wechselnder Verdienst', 0],
        ['Feuchte Kellerräume ohne Licht', 1],
      ],
      'Arbeit und Wohnen hingen zusammen: Niedrige Löhne führten zu schlechten Wohnungen.',
    ),
  ],
  [
    'sort-zuzug',
    'Zuzug veränderte eine Stadt Schritt für Schritt. Die Folgen traten nicht alle zugleich ein.',
    sort(
      'Ordne den Ablauf einer Zuwanderung in die Stadt.',
      ['Auf dem Land reicht der Verdienst nicht mehr', 'Eine Familie zieht in eine Industriestadt', 'Die Familie mietet eine kleine Wohnung', 'Ein Schlafgänger hilft, die Miete zu bezahlen'],
      'Erst die Not, dann der Umzug, dann die Wohnung und schließlich die zusätzliche Einnahme.',
    ),
  ],
  [
    'gegenwart',
    'Viele Fragen von damals stellen sich heute in anderer Form. Ein Vergleich muss Gemeinsames und Unterschiede nennen.',
    mc(
      'Welche Aussage vergleicht das 19. Jahrhundert und heute am sachlichsten?',
      'Wohnungsnot gibt es noch, der Schutz durch Recht ist aber weit stärker',
      [
        'Heute gibt es genau dieselben Zustände wie in jeder Fabrikstadt',
        'Wohnungsnot war damals erfunden und ist heute nicht belegbar',
        'Seit 1900 hat sich an Arbeit und Wohnen gar nichts verändert',
      ],
      'Sachliche Vergleiche nennen Ähnlichkeit und Unterschied zugleich.',
    ),
  ],
  [
    'quelle-engels',
    'Ein Bericht über Not braucht Prüfung. Wer schreibt, verfolgt oft ein Ziel. Trotzdem kann ein parteiischer Text wertvolle Angaben enthalten.',
    multi(
      'Friedrich Engels schrieb 1845 über die Lage der Arbeiter in England. Was sollte man bei der Nutzung des Buches bedenken? Wähle alle zutreffenden.',
      ['Er wollte Missstände anprangern und für Veränderung werben', 'Er war selbst Sohn eines Textilfabrikanten', 'Eigene Beobachtungen und Deutungen sind zu trennen'],
      ['Er schrieb als Beamter der britischen Regierung', 'Das Buch entstand erst im 20. Jahrhundert', 'Er besuchte England nie in seinem Leben'],
      'Engels kannte das Fabrikwesen, verfolgte aber ein politisches Ziel. Das muss man bei der Auswertung berücksichtigen.',
    ),
  ],
  [
    'cholera',
    'Im Sommer 1892 brach in Hamburg die Cholera aus. Den Erreger dieser Krankheit hatte Robert Koch schon einige Jahre zuvor beschrieben.',
    multi(
      'Welche Umstände begünstigten die Choleraepidemie 1892 in Hamburg? Wähle alle zutreffenden.',
      ['Trinkwasser aus der Elbe ohne Filterung', 'Eng bewohnte Viertel mit schlechter Hygiene'],
      ['Eine neu gebaute Sandfilteranlage der Stadt', 'Ein Mangel an Schiffen im Hafen', 'Zu niedrige Preise für sauberes Wasser'],
      'Verunreinigtes Wasser verbreitet den Erreger, Enge und mangelnde Hygiene erschweren den Schutz. Das benachbarte Altona filterte sein Wasser und hatte weit weniger Kranke.',
    ),
    'cholera',
  ],
  [
    'koch',
    'Der Arzt Robert Koch besichtigte 1892 die Hamburger Gängeviertel. Dort standen alte, dicht bewohnte Häuser an schmalen Gassen.',
    quote(
      'Was drückt Robert Koch mit diesem Satz über die Hamburger Wohnviertel aus?',
      'Ich vergesse, daß ich mich in Europa befinde.',
      'Robert Koch 1892, nach: Hamburger Freie Presse, 26. November 1892',
      'Entsetzen über unerwartet schlechte Verhältnisse',
      ['Freude über die moderne Bauweise der Häuser', 'Lob für die sorgfältige Arbeit der Behörden', 'Gelassenheit, weil er solche Zustände überall kannte'],
      'Koch hielt solche Zustände in einer europäischen Großstadt für unvorstellbar.',
    ),
    'cholera',
  ],
  [
    'freiberg-karte',
    'Der sächsische Bergbau lieferte Erze, die in nahen Hüttenwerken geschmolzen wurden. Der Rauch dieser Werke zog über Felder und Wälder.',
    map({
      mode: 'select',
      map: 'sachsen',
      question: 'In der Nähe welcher Stadt schädigte der Rauch der Erzhütten Felder und Wälder, sodass der Staat Entschädigungen zahlte? Tippe sie an.',
      places: ['freiberg', 'leipzig', 'plauen', 'bautzen', 'torgau'],
      targets: ['freiberg'],
      names: true,
      solution: 'Freiberg',
      explanation: 'Die Hütten in Halsbrücke und an der Mulde lagen bei Freiberg.',
    }),
    'huettenrauch',
  ],
])

// ---------------------------------------------------------------------------
// Soziale Frage und Lösungsansätze
// ---------------------------------------------------------------------------
const SOZIALE_FRAGE = topic('soziale-frage', 'Soziale Frage', [
  [
    'akteure',
    'Kirchen, Unternehmer, Arbeiterbewegung und Staat antworteten verschieden auf die Not. Keine Antwort allein löste sie.',
    match(
      'Ordne jeder Person ihren Ansatz zu.',
      [
        ['Johann Hinrich Wichern', 'Innere Mission und Rauhes Haus für arme Kinder'],
        ['Adolph Kolping', 'Gesellenvereine für junge Handwerker'],
        ['Wilhelm Emmanuel von Ketteler', 'Bischof, der die Arbeiterfrage als Aufgabe der Kirche beschrieb'],
        ['Karl Marx', 'Überwindung des Kapitalismus durch die Arbeiterklasse'],
        ['Otto von Bismarck', 'Staatliche Versicherungen für Arbeiter'],
      ],
      'Erfindung der Spinnmaschine',
      'Wichern, Kolping und Ketteler stehen für kirchliche, Marx für revolutionäre, Bismarck für staatliche Antworten.',
    ),
  ],
  [
    'traeger',
    'Die Antworten kamen von unterschiedlichen Gruppen. Manche halfen im Einzelfall, andere wollten die Ordnung ändern.',
    classify(
      'Wer ist der Träger der Maßnahme?',
      ['Kirche', 'Staat', 'Arbeiter selbst'],
      [
        ['Ein Geistlicher gründet ein Heim für verwahrloste Jungen', 0],
        ['Ein Gesetz führt eine Pflicht zur Krankenversicherung ein', 1],
        ['Beschäftigte zahlen in eine gemeinsame Unterstützungskasse ein', 2],
        ['Ein Priester richtet ein Haus für wandernde Gesellen ein', 0],
        ['Eine Behörde verbietet Kindern die Fabrikarbeit', 1],
        ['Kollegen legen gemeinsam die Arbeit nieder', 2],
      ],
      'Heime und Gesellenhäuser sind kirchlich, Gesetze staatlich, Kassen und Streiks Selbsthilfe.',
    ),
  ],
  [
    'zeitstrahl',
    'Zwischen dem Kommunistischen Manifest und den Versicherungsgesetzen lagen Jahrzehnte. In dieser Zeit entstanden Vereine, Parteien und Gewerkschaften.',
    timeline({
      mode: 'place',
      question: 'Lege die Stationen auf den Zeitstrahl von 1840 bis 1895.',
      axis: { min: 1840, max: 1895, step: 1, tickStep: 10 },
      events: [
        { label: 'Marx und Engels: ihr Manifest', year: 1848, tolerance: 3 },
        { label: 'Arbeiterverein in Leipzig gegründet', year: 1863, tolerance: 3 },
        { label: 'Kaiser kündigt Versicherungen an', year: 1881, tolerance: 3 },
        { label: 'Gesetz zur Rente beschlossen', year: 1889, tolerance: 3 },
      ],
      solution: '1848 Manifest, 1863 Allgemeiner Deutscher Arbeiterverein, 1881 Kaiserliche Botschaft, 1889 Alters- und Invaliditätsversicherung',
      explanation: 'Marx und Engels veröffentlichten 1848 das Manifest, Lassalle gründete 1863 in Leipzig den ADAV, die Botschaft vom 17.11.1881 kündigte die Versicherungen an, 1889 folgte die Alters- und Invaliditätsversicherung.',
    }),
    'versicherungen',
  ],
  [
    'sort-versicherung',
    'Die Versicherungen entstanden nacheinander. Jede schützte vor einem anderen Risiko.',
    sort(
      'Ordne die Versicherungsgesetze im Kaiserreich (ältestes zuerst).',
      ['Krankenversicherung', 'Unfallversicherung', 'Alters- und Invaliditätsversicherung'],
      'Krankenversicherung 1883, Unfallversicherung 1884, Alters- und Invaliditätsversicherung 1889.',
    ),
    'versicherungen',
  ],
  [
    'manifest',
    'Marx und Engels deuteten Geschichte als Abfolge von Kämpfen zwischen Gruppen. Sie riefen die Arbeiter über Ländergrenzen hinweg zum Zusammenschluss auf.',
    source({
      mode: 'text',
      question: 'Diese Sätze stammen aus dem Manifest von 1848. Markiere, welcher die Geschichte deutet und welcher zum Handeln auffordert.',
      source: {
        author: 'Karl Marx und Friedrich Engels',
        title: 'Manifest der Kommunistischen Partei',
        year: 1848,
        reference: 'Einleitung, Anfang von Kapitel I und Schlusssatz',
        kind: 'original',
      },
      categories: ['Deutung der Geschichte', 'Aufforderung'],
      segments: [
        { text: 'Ein Gespenst geht um in Europa – das Gespenst des Kommunismus.' },
        { text: 'Alle Mächte des alten Europa haben sich zu einer heiligen Hetzjagd gegen dies Gespenst verbündet […].' },
        { text: 'Die Geschichte aller bisherigen Gesellschaft ist die Geschichte von Klassenkämpfen.', category: 'Deutung der Geschichte' },
        { text: 'Proletarier aller Länder vereinigt Euch!', category: 'Aufforderung' },
      ],
      solution: 'Deutung: „Die Geschichte … Klassenkämpfen.“ Aufforderung: „Proletarier aller Länder vereinigt Euch!“',
      explanation: 'Der erste Satz erklärt, wie die Verfasser die Vergangenheit sehen. Der Schlussruf fordert zum Zusammenschluss auf.',
    }),
    'manifest',
  ],
  [
    'manifest-adressat',
    'Ein Aufruf hat einen Adressaten. Er zeigt, an wen die Verfasser ihre Hoffnung knüpften.',
    quote(
      'An wen richtet sich dieser Aufruf?',
      'Proletarier aller Länder vereinigt Euch!',
      'Karl Marx und Friedrich Engels, Manifest der Kommunistischen Partei, 1848, Schluss',
      'An Lohnarbeiter in verschiedenen Staaten',
      ['An die Fürsten und Könige Europas', 'An die Besitzer großer Fabriken', 'An die Bauern mit eigenem Land'],
      '„Proletarier“ meint die Lohnarbeiter. Der Aufruf soll sie über die Grenzen hinweg verbinden.',
    ),
    'manifest',
  ],
  [
    'beitrag',
    'Die Krankenversicherung von 1883 wurde von Beschäftigten und Arbeitgebern gemeinsam bezahlt. Die Beschäftigten trugen den größeren Teil.',
    num(
      'Bei der Krankenversicherung von 1883 zahlten die Arbeiter zwei Drittel, die Arbeitgeber ein Drittel. Wie viele Pfennig zahlt der Arbeiter bei 90 Pfennig Beitrag?',
      60,
      'Pfennig',
      'Zwei Drittel von 90 Pfennig sind 60 Pfennig.',
    ),
  ],
  [
    'schema-kasse',
    'Eine Versicherung verteilt ein Risiko auf viele Schultern. Die Beiträge sammelt eine Kasse.',
    scheme({
      mode: 'place',
      scheme: {
        title: 'Krankenversicherung (vereinfacht)',
        year: '1883',
        boxes: [
          { id: 'ag', label: 'Arbeit-|geber', row: 0, col: 0 },
          { id: 'an', label: 'Arbeiter', row: 0, col: 2 },
          { id: 'kasse', label: 'Kranken-|kasse', row: 1, col: 1 },
          { id: 'kranke', label: 'Erkrankte', row: 2, col: 1 },
        ],
        relations: [
          { from: 'ag', to: 'kasse', kind: 'leistet' },
          { from: 'an', to: 'kasse', kind: 'leistet' },
          { from: 'kasse', to: 'kranke', kind: 'gewaehrt' },
        ],
      },
      blanks: ['ag', 'kasse', 'kranke'],
      distractors: ['Zunft-|meister'],
      question: 'Setze ein: Wer zahlt ein, wer verwaltet das Geld, wer erhält Hilfe?',
      solution: 'Arbeitgeber und Arbeiter zahlen in die Krankenkasse, die Erkrankte unterstützt.',
      explanation: 'Die Kasse bündelt die Beiträge und zahlt im Krankheitsfall.',
    }),
  ],
  [
    'motive',
    'Die Versicherungsgesetze entstanden in den 1880er Jahren unter Reichskanzler Bismarck. Eine Botschaft des Kaisers hatte sie 1881 angekündigt.',
    mc(
      'Welche Absicht verfolgte Bismarck mit den Versicherungen vor allem auch?',
      'Die Arbeiter von der Sozialdemokratie abbringen',
      [
        'Den Arbeitern ein Stimmrecht im Heer geben',
        'Die Fabriken in Staatsbesitz überführen',
        'Die Zunftordnungen wieder einführen',
      ],
      'Neben der Fürsorge stand der politische Zweck: die Bindung an den Staat.',
    ),
  ],
  [
    'grenzen',
    'Die neuen Versicherungen waren ein Anfang. Ihre Regeln wurden erst nach und nach erweitert.',
    multi(
      'Warum wirkten die Versicherungen zunächst begrenzt? Wähle alle zutreffenden.',
      ['Die Leistungen waren niedrig', 'Die Rente gab es erst ab hohem Alter', 'Nicht alle Beschäftigten waren versichert'],
      ['Sie galten nur für Fabrikbesitzer', 'Sie wurden nach einem Jahr abgeschafft', 'Beiträge zahlten ausschließlich Kirchen'],
      'Niedrige Leistungen, hohe Altersgrenze und Lücken im Personenkreis begrenzten die Wirkung.',
    ),
  ],
  [
    'urteil',
    'Ein Urteil braucht Befunde. Sozialgeschichtler betonen, dass Ungleichheit trotz Fürsorge bestehen blieb.',
    source({
      mode: 'evidence',
      question: 'Welche Sätze belegen die Aussage? Markiere sie.',
      statement: 'Die Arbeiter blieben trotz neuer Versicherungen unzufrieden.',
      source: example('Bericht eines Fabrikinspektors', 1892),
      segments: [
        { text: 'Viele sagen, die Rente reiche nicht zum Leben.', evidence: true },
        { text: 'Der Inspektor besichtigte sieben Werkstätten.' },
        { text: 'In den Versammlungen der Arbeiter werden weiter höhere Löhne verlangt.', evidence: true },
        { text: 'Die Fabrikglocke läutet zur Mittagspause.' },
      ],
      solution: 'Sätze 1 und 3',
      explanation: 'Klage über die Rente und Lohnforderungen belegen fortbestehende Unzufriedenheit.',
    }),
  ],
  [
    'gewerkschaft-kette',
    'Wer allein verhandelt, hat wenig Macht. Zusammenschlüsse veränderten das Kräfteverhältnis.',
    cause(
      'Verbinde jede Lage mit der Antwort darauf.',
      [
        ['Ein einzelner Arbeiter kann leicht ersetzt werden', 'Arbeiter schließen sich in Gewerkschaften zusammen'],
        ['Ein Unfall macht den Ernährer arbeitsunfähig', 'Eine Unfallversicherung soll absichern'],
        ['Wandernde Gesellen haben keine Unterkunft', 'Gesellenvereine bieten Häuser an'],
        ['Waisenkinder leben ohne Aufsicht', 'Heime wie das Rauhe Haus nehmen sie auf'],
      ],
      'Jede Not rief eine eigene Antwort hervor: Selbsthilfe, Staat oder kirchliche Fürsorge.',
    ),
  ],
  [
    'reichweite',
    'Nicht jede Hilfe wirkte gleich weit. Manche erreichte wenige, andere sollte Millionen erfassen.',
    classify(
      'Wie weit reichte die Maßnahme grundsätzlich?',
      ['Hilfe für Einzelne oder kleine Gruppen', 'Gesetzliche Regel für viele'],
      [
        ['Ein Heim nimmt eine Gruppe Jungen auf', 0],
        ['Alle versicherungspflichtigen Arbeiter zahlen Beiträge', 1],
        ['Ein Fabrikherr baut Wohnungen für seine Belegschaft', 0],
        ['Ein Reichsgesetz begrenzt Kinderarbeit', 1],
      ],
      'Heime und Werkswohnungen halfen vor Ort, Gesetze galten für viele zugleich.',
    ),
  ],
  [
    'rauhes-haus',
    'Johann Hinrich Wichern gründete 1833 ein Haus für verwahrloste Kinder. Es hieß Rauhes Haus.',
    map({
      mode: 'select',
      map: 'europa',
      question: 'In welcher Stadt gründete Wichern 1833 das Rauhe Haus? Tippe sie an.',
      places: ['hamburg', 'berlin', 'wien', 'paris', 'london'],
      targets: ['hamburg'],
      names: true,
      solution: 'Hamburg',
      explanation: 'Das Rauhe Haus entstand in Hamburg.',
    }),
  ],
  [
    'kirchen-sort',
    'Christen antworteten mit Heimen, Vereinen und Schriften auf die Not. Diese Antworten entstanden nach und nach.',
    sort(
      'Ordne die kirchlichen Antworten (älteste zuerst).',
      ['Wichern gründet das Rauhe Haus', 'Kolping gründet den Kölner Gesellenverein', 'Ketteler veröffentlicht sein Buch zur Arbeiterfrage'],
      'Rauhes Haus 1833, Kölner Gesellenverein 1849, Kettelers Buch 1864.',
    ),
  ],
])

// ---------------------------------------------------------------------------
// Längsschnitt: Kinderarbeit
// ---------------------------------------------------------------------------
const bentley = {
  author: 'Elizabeth Bentley',
  title: 'Aussage vor einem Ausschuss des britischen Parlaments',
  year: 1832,
  reference: 'Sadler-Ausschuss, 4. Juni 1832, eigene Übersetzung aus dem Englischen (Auszüge aus mehreren Antworten)',
  kind: 'translation' as const,
}

const KINDERARBEIT = topic('kinderarbeit', 'Kinderarbeit im Längsschnitt', [
  [
    'epochen-sort',
    'Kinder haben in sehr verschiedenen Zeiten gearbeitet. Ein Längsschnitt verfolgt eine Frage durch diese Zeiten.',
    sort(
      'Ordne die Beispiele nach der Zeit (ältestes zuerst).',
      ['Kinder hüten in einem römischen Landgut Geflügel', 'Ein Lehrling tritt in eine mittelalterliche Werkstatt ein', 'Ein Kind arbeitet um 1820 in einer englischen Spinnerei', 'Ein Bericht von 2025 zählt arbeitende Kinder weltweit'],
      'Antike, Mittelalter, Industrialisierung, Gegenwart: die Frage bleibt, die Bedingungen ändern sich.',
    ),
  ],
  [
    'vergleich',
    'In Rom halfen viele Kinder früh mit, in Werkstätten begann die Ausbildung oft mit zwölf bis vierzehn Jahren. Die Fabrik brachte neue Belastungen.',
    classify(
      'Zu welcher Zeit passt das Beispiel?',
      ['Antikes Rom', 'Industrialisierung', 'Heute'],
      [
        ['Kleine Kinder füttern Hühner auf dem Landgut', 0],
        ['Kinder bedienen den ganzen Tag Spinnmaschinen', 1],
        ['Ein Junge aus einer Sklavenfamilie wird für ein Handwerk angelernt', 0],
        ['Ein Parlamentsausschuss befragt eine frühere Fabrikarbeiterin', 1],
        ['Ein internationales Übereinkommen legt ein Mindestalter fest', 2],
        ['Hilfswerke schätzen die Zahl arbeitender Kinder weltweit', 2],
      ],
      'Kinderarbeit hat alte Wurzeln. Form, Umfang und Bewertung unterscheiden sich.',
    ),
  ],
  [
    'bentley-quelle',
    'Elizabeth Bentley aus Leeds begann mit sechs Jahren in einer Flachsspinnerei zu arbeiten. 1832 berichtete sie vor Abgeordneten davon.',
    source({
      mode: 'text',
      question: 'Lies Bentleys Aussagen. Markiere, was die Arbeitszeit und was die Folgen für den Körper betrifft.',
      source: bentley,
      categories: ['Arbeitszeit', 'Folge für den Körper'],
      segments: [
        { text: 'Als Kind arbeitete ich von fünf Uhr morgens bis neun Uhr abends.', category: 'Arbeitszeit' },
        { text: 'Es war so staubig, der Staub drang mir in die Lunge, und die Arbeit war so schwer.', category: 'Folge für den Körper' },
        { text: 'Mittags hatten wir vierzig Minuten.', category: 'Arbeitszeit' },
        { text: 'Meine Gesundheit wurde so schlecht, dass ich mir beim Herunterziehen der Körbe die Knochen aus ihrer Lage zog.', category: 'Folge für den Körper' },
        { text: 'Wiegerin im Kardenraum.' },
      ],
      solution: 'Arbeitszeit: Sätze 1 und 3. Körper: Sätze 2 und 4.',
      explanation: 'Bentley beschreibt lange Arbeitstage, kurze Pausen und bleibende Schäden.',
    }),
    'bentley',
  ],
  [
    'bentley-stunden',
    'Lange Arbeitstage waren für viele Fabrikkinder üblich. Pausen waren kurz. Elizabeth Bentley sagte 1832 vor einem Ausschuss des britischen Parlaments aus.',
    num(
      'Elizabeth Bentley sagte, sie habe von 5 Uhr morgens bis 9 Uhr abends gearbeitet. Wie viele Stunden lagen dazwischen?',
      16,
      'Stunden',
      'Von 5 Uhr bis 21 Uhr sind es 16 Stunden.',
    ),
    'bentley',
  ],
  [
    'bentley-kritik',
    'Die Aussage entstand, als Abgeordnete Belege für ein Schutzgesetz sammelten. Das gehört zur Einordnung der Quelle.',
    mc(
      'Was sollte man bei Bentleys Aussage vor dem Ausschuss bedenken?',
      'Sie antwortete auf Fragen eines Ausschusses, der Schutz erreichen wollte',
      [
        'Sie wurde erst Jahrzehnte später aus der Erinnerung notiert',
        'Sie stammt von einem Fabrikbesitzer, der sich selbst verteidigt',
        'Sie ist ein Werbetext, den eine Spinnerei bestellt hat',
      ],
      'Die Befragung hatte ein Ziel. Die Aussage bleibt ein wichtiges Zeugnis, sollte aber mit anderen Belegen verglichen werden.',
    ),
    'bentley',
  ],
  [
    'hine',
    'Der Fotograf Lewis Hine nahm in den USA arbeitende Kinder auf, um auf Missstände aufmerksam zu machen. Seine Bilder dienten einer Kampagne gegen Kinderarbeit.',
    source({
      mode: 'image',
      question: 'Untersuche das Foto von 1908. Tippe die Punkte an und ordne ihnen eine Beobachtung zu.',
      source: {
        author: 'Lewis Hine',
        title: 'Sadie Pfeifer in einer Baumwollspinnerei, South Carolina',
        year: 1908,
        reference: 'Library of Congress, National Child Labor Committee',
        kind: 'original',
      },
      image: {
        src: '/history/ge-k8-hine-spinnerei.jpg',
        alt: 'Schwarzweißfoto eines langen Ganges in einer Fabrik mit Maschinen links, Fenstern rechts und zwei Personen.',
        attribution: 'Lewis Wickes Hine, 1908, gemeinfrei',
        width: 960,
        height: 686,
      },
      points: [
        { x: 56, y: 62, meaning: 'Ein Kind arbeitet direkt an der Maschine' },
        { x: 61, y: 43, meaning: 'Ein weiteres Kind steht weiter hinten im Gang' },
        { x: 17, y: 30, meaning: 'Lange Reihe mit vielen Spulen' },
        { x: 82, y: 30, meaning: 'Fensterseite, durch die Tageslicht fällt' },
      ],
      distractors: ['Kinder machen gemeinsam Pause', 'Ein Aufseher steht neben dem Kind'],
      solution: 'Kind an der Maschine, zweites Kind, Spulenreihe, Fensterseite',
      explanation: 'Das Foto zeigt, wie klein die Arbeiterin neben der großen Maschine wirkt. Hine wählte solche Ausschnitte bewusst.',
    }),
    'hine',
  ],
  [
    'ursachen',
    'Die Gründe und Folgen der Kinderarbeit hingen eng zusammen. Eine Kette aus Ursache und Wirkung macht das sichtbar.',
    cause(
      'Verbinde jede Ursache mit ihrer Folge.',
      [
        ['Der Lohn der Eltern reicht nicht zum Leben', 'Kinder verdienen mit'],
        ['Kinder erhalten weniger Lohn als Erwachsene', 'Unternehmer stellen sie gern ein'],
        ['Kinder arbeiten von früh bis spät', 'Für die Schule bleibt kaum Zeit'],
        ['Schwere Lasten wirken auf wachsende Knochen', 'Körperliche Schäden entstehen'],
      ],
      'Armut, niedriger Lohn, lange Zeiten und schwere Lasten hingen zusammen.',
    ),
  ],
  [
    'motive',
    'Kinderarbeit hatte mehr als eine Ursache. Wer sie erklären will, betrachtet Familien, Betriebe und den Staat.',
    multi(
      'Was förderte die Kinderarbeit in den frühen Fabriken? Wähle alle zutreffenden.',
      ['Armut in vielen Familien', 'Niedrige Löhne für Kinder', 'Fehlende oder schwach kontrollierte Verbote'],
      ['Eine allgemeine Pflicht zur Fabrikarbeit für alle Jungen', 'Höhere Löhne für Kinder als für Erwachsene', 'Ein Überfluss an Schulplätzen'],
      'Armut, billige Arbeitskraft und schwache Kontrolle wirkten zusammen.',
    ),
  ],
  [
    'verdingung',
    'Verdingkinder gab es in der Schweiz noch bis ins 20. Jahrhundert. Betroffen waren vor allem Waisen und Kinder aus getrennten Familien.',
    mc(
      'Was bedeutete es, ein Verdingkind in der Schweiz zu sein?',
      'Von Behörden an Höfe vergeben und dort oft zur Arbeit gezwungen',
      [
        'Als Lehrling frei einen Beruf und einen Meister zu wählen',
        'In einer Stadtschule auf Staatskosten lesen zu lernen',
        'Als Erbe eines Hofes die Leitung früh zu übernehmen',
      ],
      'Verdingkinder waren eine besonders schutzlose Gruppe. Kinderarbeit gab es also auch außerhalb der Fabrik.',
    ),
  ],
  [
    'heute-zahl',
    'UNICEF und die Internationale Arbeitsorganisation schätzen die Zahl arbeitender Kinder. Die jüngsten Zahlen gelten für 2024.',
    num(
      'Für 2024 schätzt man rund 138 Millionen Kinder in Kinderarbeit, davon 54 Millionen in gefährlicher Arbeit. Wie viele Millionen leisten Kinderarbeit, die nicht als gefährlich eingestuft ist?',
      84,
      'Millionen',
      '138 − 54 = 84 Millionen.',
    ),
  ],
  [
    'heute-recht',
    'Internationale Regeln schützen Kinder vor Ausbeutung. Die Kinderrechtskonvention von 1989 nennt dieses Recht ausdrücklich.',
    match(
      'Ordne jeder Regel den Inhalt zu.',
      [
        ['UN-Kinderrechtskonvention', 'Recht auf Schutz vor wirtschaftlicher Ausbeutung'],
        ['Übereinkommen 138 der ILO', 'Mindestalter für die Zulassung zur Arbeit'],
        ['Deutsches Jugendarbeitsschutzgesetz', 'Regeln für Arbeit von Kindern und Jugendlichen'],
      ],
      'Pflicht zum Wehrdienst für Kinder',
      'Völkerrecht und nationales Gesetz ergänzen sich.',
    ),
  ],
  [
    'helfen',
    'Nicht jede Mithilfe ist verbotene Kinderarbeit. Entscheidend ist, ob sie Gesundheit, Schule oder Entwicklung schadet.',
    classify(
      'Unterscheide zulässige Mithilfe und schädliche Kinderarbeit.',
      ['Meist zulässig', 'Schädlich und verboten'],
      [
        ['Ein 14-Jähriger trägt mit Zustimmung der Eltern kurz Zeitungen aus', 0],
        ['Ein Kind räumt zu Hause den Tisch ab', 0],
        ['Ein Kind arbeitet ganze Tage in einem Steinbruch', 1],
        ['Ein Kind versäumt wegen der Feldarbeit ständig den Unterricht', 1],
      ],
      'Leichte, begrenzte Tätigkeiten können erlaubt sein. Gefährliche oder bildungsfeindliche Arbeit ist verboten.',
    ),
  ],
  [
    'urteil',
    'Ein Urteil über Vergangenes prüft die Belege und die Maßstäbe der Zeit. Schon damals gab es Kritik an der Kinderarbeit.',
    source({
      mode: 'evidence',
      question: 'Welche Sätze belegen die Aussage? Markiere sie.',
      statement: 'Schon Zeitgenossen hielten die Fabrikarbeit von Kindern für ein Problem.',
      source: example('Brief eines Arztes an die Stadtverwaltung', 1836),
      segments: [
        { text: 'Die Kinder, die ich untersucht habe, sind blass und schwach.', evidence: true },
        { text: 'Die Spinnerei liefert ihr Garn an drei Städte.' },
        { text: 'Ich bitte dringend, ihre Arbeitsstunden zu begrenzen.', evidence: true },
        { text: 'Das Wetter war in diesem Frühjahr mild.' },
      ],
      solution: 'Sätze 1 und 3',
      explanation: 'Befund und Forderung zeigen, dass die Kritik damals schon formuliert wurde.',
    }),
  ],
  [
    'zeitstrahl',
    'Befragungen, Fotos, Verträge und Schätzungen dokumentieren Kinderarbeit zu verschiedenen Zeiten. Der Zeitstrahl zeigt die Abstände.',
    timeline({
      mode: 'place',
      question: 'Lege die Stationen auf den Zeitstrahl von 1800 bis 2030.',
      axis: { min: 1800, max: 2030, step: 1, tickStep: 50 },
      events: [
        { label: 'Bentley sagt vor Abgeordneten aus', year: 1832, tolerance: 8 },
        { label: 'Hine fotografiert in Spinnereien', year: 1908, tolerance: 8 },
        { label: 'UN beschließt Rechte der Kinder', year: 1989, tolerance: 8 },
        { label: 'Bericht von ILO und UNICEF', year: 2025, tolerance: 8 },
      ],
      solution: '1832 Bentley, 1908 Hine, 1989 Kinderrechtskonvention, 2025 Bericht',
      explanation: 'Zwischen Bentleys Aussage und den heutigen Schätzungen liegen fast zweihundert Jahre.',
    }),
  ],
  [
    'konvention',
    'Die UN-Kinderrechtskonvention von 1989 nennt Rechte von Kindern. Artikel 32 handelt von Arbeit.',
    quote(
      'Was folgt aus diesem Satz aus Artikel 32?',
      'Die Vertragsstaaten erkennen das Recht des Kindes an, vor wirtschaftlicher Ausbeutung geschützt […] zu werden.',
      'UN-Kinderrechtskonvention, Artikel 32 (deutsche Fassung, gekürzt)',
      'Die Staaten sollen Kinder vor Ausbeutung schützen',
      ['Die Kinder müssen ihre Familien selbst ernähren', 'Die Staaten dürfen Kinder frei anwerben', 'Die Betriebe entscheiden allein über den Schutz'],
      'Wer den Vertrag annimmt, erkennt das Schutzrecht an und muss dafür sorgen.',
    ),
  ],
])

// ---------------------------------------------------------------------------
// Kinderschutz und Fabrikgesetze
// ---------------------------------------------------------------------------
const REGULATIV = {
  author: 'Königliches Staatsministerium Preußen',
  title: 'Regulativ über die Beschäftigung jugendlicher Arbeiter in Fabriken',
  year: 1839,
  reference: '§§ 1, 3, 5 und 9 (Auszüge)',
  kind: 'original' as const,
}

const SCHUTZGESETZE = topic('schutzgesetze', 'Fabrikgesetze', [
  [
    'regulativ-quelle',
    'Preußen regelte 1839 erstmals die Arbeit von Kindern und Jugendlichen in Fabriken und Bergwerken. Örtliche Behörden sollten die Einhaltung prüfen.',
    source({
      mode: 'text',
      question: 'Lies die Auszüge. Markiere, was das Mindestalter und was die Arbeitszeit regelt.',
      source: REGULATIV,
      categories: ['Mindestalter', 'Arbeitszeit'],
      segments: [
        { text: '„Vor zurückgelegtem neuntem Lebensjahre darf niemand in einer Fabrik […] zu einer regelmäßigen Beschäftigung angenommen werden.“', category: 'Mindestalter' },
        { text: '„Junge Leute, welche das sechzehnte Lebensjahr noch nicht zurückgelegt haben, dürfen in diesen Anstalten nicht über zehn Stunden täglich beschäftigt werden.“', category: 'Arbeitszeit' },
        { text: '„[…] vor 5 Uhr Morgens und nach 9 Uhr Abends, so wie an den Sonn- und Feiertagen ist gänzlich untersagt.“', category: 'Arbeitszeit' },
        { text: '„Durch vorstehende Verordnung werden die gesetzlichen Bestimmungen über die Verpflichtung zum Schulbesuch nicht geändert.“' },
      ],
      solution: 'Satz 1: Mindestalter. Sätze 2 und 3: Arbeitszeit.',
      explanation: 'Das Regulativ setzte ein Mindestalter und begrenzte Dauer und Lage der Arbeit.',
    }),
    'regulativ',
  ],
  [
    'regulativ-inhalt',
    'Das Regulativ verknüpfte den Arbeitsschutz mit der Schule. Wer noch keinen Schulunterricht nachweisen konnte, durfte unter 16 nicht eingestellt werden.',
    multi(
      'Was verlangte das Preußische Regulativ von 1839? Wähle alle zutreffenden.',
      ['Kein regelmäßiger Einsatz in Fabriken vor dem neunten Geburtstag', 'Höchstens zehn Stunden täglich für unter 16-Jährige', 'Keine Sonn- und Feiertagsarbeit für die jungen Arbeiter'],
      ['Ein völliges Verbot aller Fabrikarbeit für unter 18-Jährige', 'Gleiche Löhne für Kinder und Erwachsene', 'Eine Rente für alle Arbeiterkinder'],
      'Alter, Dauer und Ruhezeiten waren geregelt, Löhne und Renten nicht.',
    ),
    'regulativ',
  ],
  [
    'pausen',
    'Das Regulativ schrieb Pausen vor: je eine Viertelstunde am Vormittag und Nachmittag und eine Stunde am Mittag. Außerdem sollte es dabei Bewegung an frischer Luft geben.',
    () =>
      textTask({
        question: 'Ein 14-Jähriger beginnt um 6 Uhr, arbeitet zehn Stunden und hat 15, 60 und 15 Minuten Pause. Um wie viel Uhr endet der Arbeitstag?',
        accepted: ['17:30', '17.30', '17,30', '17:30 Uhr', '17.30 Uhr', '17 Uhr 30', 'halb sechs', 'halb 6'],
        solution: '17:30 Uhr',
        explanation: '6 Uhr + 10 Stunden Arbeit + 1,5 Stunden Pause = 17:30 Uhr.',
      }),
  ],
  [
    'zeitstrahl',
    'England und Preußen erließen ihre ersten Fabrikgesetze in den 1830er Jahren. Bis zu einem reichsweiten Kinderschutzgesetz vergingen Jahrzehnte.',
    timeline({
      mode: 'place',
      question: 'Lege die Gesetze auf den Zeitstrahl von 1830 bis 1910.',
      axis: { min: 1830, max: 1910, step: 1, tickStep: 20 },
      events: [
        { label: 'Factory Act in England', year: 1833, tolerance: 2 },
        { label: 'Regulativ in Preußen', year: 1839, tolerance: 1 },
        { label: 'Mindestalter in Preußen 12 Jahre', year: 1853, tolerance: 3 },
        { label: 'Reich schützt Kinder per Gesetz', year: 1903, tolerance: 3 },
      ],
      solution: '1833 Factory Act, 1839 Regulativ, 1853 Anhebung, 1903 Kinderschutzgesetz',
      explanation: 'Der Schutz wurde schrittweise ausgebaut; das Reichsgesetz galt ab 1904.',
    }),
    'gesetzfolge',
  ],
  [
    'vergleich-diagramm',
    'Die Gesetze unterschieden nach Alter. In England durften jüngere Kinder kürzer arbeiten als Jugendliche.',
    bars({
      question: 'Stelle die erlaubte Höchstarbeitszeit pro Tag dar: England 1833 für 9- bis 13-Jährige 8 Stunden, Preußen 1839 für unter 16-Jährige 10 Stunden, England für 14- bis 18-Jährige 12 Stunden.',
      categories: ['Engl. 9–13', 'Preußen <16', 'Engl. 14–18'],
      data: [8, 10, 12],
      yMax: 14,
      step: 2,
      yLabel: 'Stunden',
      solution: '8, 10 und 12 Stunden',
      explanation: 'Auch geschützte Jugendliche hatten noch sehr lange Arbeitstage.',
    }),
  ],
  [
    'ueberblick-gesetze',
    'Schutzgesetze entstanden in mehreren Ländern und mit verschiedenem Geltungsbereich. Manche betrafen nur Fabriken oder Bergwerke.',
    match(
      'Ordne jedem Gesetz den Kern zu.',
      [
        ['Factory Act 1833', 'Grenzen für Kinder in Textilfabriken, erste Inspektoren'],
        ['Mines Act 1842', 'Frauen und Jungen unter zehn nicht mehr unter Tage'],
        ['Preußisches Regulativ 1839', 'Mindestalter neun Jahre, zehn Stunden unter 16'],
        ['Kinderschutzgesetz 1903', 'Schutz auch außerhalb der Fabriken im ganzen Reich'],
      ],
      'Allgemeines Frauenwahlrecht',
      'Jedes Gesetz setzte an anderer Stelle an.',
    ),
  ],
  [
    'kontrolle-schema',
    'Ein Gesetz braucht Kontrolle. In Preußen sollten Orts-Polizei und Schulbehörden darauf achten.',
    scheme({
      mode: 'place',
      scheme: {
        title: 'Kontrolle des Regulativs (vereinfacht)',
        year: '1839',
        boxes: [
          { id: 'staat', label: 'Staats-|ministerium', row: 0, col: 1 },
          { id: 'polizei', label: 'Orts-|polizei', row: 1, col: 0 },
          { id: 'schule', label: 'Schul-|behörde', row: 1, col: 2 },
          { id: 'fabrik', label: 'Fabrik', row: 2, col: 1 },
        ],
        relations: [
          { from: 'staat', to: 'polizei', kind: 'weist' },
          { from: 'staat', to: 'schule', kind: 'weist' },
          { from: 'polizei', to: 'fabrik', kind: 'ueberwacht' },
          { from: 'schule', to: 'fabrik', kind: 'ueberwacht' },
        ],
      },
      blanks: ['polizei', 'fabrik'],
      distractors: ['Zunft-|meister', 'Fabrik-|inspektor'],
      question: 'Die Schulbehörde ist schon eingetragen. Setze ein: Wer sollte außerdem prüfen, und wer wurde geprüft?',
      solution: 'Ortspolizei und Schulbehörde überwachen die Fabrik.',
      explanation: 'Eigene Fabrikinspektoren gab es in Preußen zunächst nicht.',
    }),
  ],
  [
    'schwach',
    'Gesetze wirken nur, wenn jemand prüft und Verstöße Folgen haben. Viele Familien brauchten den Verdienst weiterhin.',
    cause(
      'Verbinde jede Schwäche mit ihrer Wirkung.',
      [
        ['Behörden prüfen selten', 'Verstöße bleiben oft unentdeckt'],
        ['Familien brauchen den Kinderlohn', 'Das Alter wird mitunter falsch angegeben'],
        ['Das Gesetz gilt nur für Fabriken', 'Kinder arbeiten in Heim und Landwirtschaft weiter'],
        ['Die Strafen sind niedrig', 'Verstöße lohnen sich für manche Betriebe'],
      ],
      'Kontrolle, Geltungsbereich und wirtschaftliche Not begrenzten die Wirkung.',
    ),
  ],
  [
    'england-quelle',
    'Der britische Factory Act von 1833 führte Fabrikinspektoren ein. Sie sollten prüfen, ob die neuen Grenzen eingehalten wurden.',
    mc(
      'Warum konnten die ersten Fabrikinspektoren nur wenig ausrichten?',
      'Es gab nur vier für sehr viele Betriebe',
      [
        'Sie durften keine einzige Fabrik betreten',
        'Sie waren ausschließlich für Schulen zuständig',
        'Sie wurden von den Fabrikkindern gewählt',
      ],
      'Vier Inspektoren konnten die vielen Fabriken nur stichprobenartig prüfen.',
    ),
  ],
  [
    'bergwerk',
    'Ein Untersuchungsbericht über Kinder in britischen Bergwerken erschütterte 1842 die Öffentlichkeit. Kurz darauf folgte ein Gesetz.',
    sort(
      'Ordne, wie das britische Bergwerksgesetz zustande kam.',
      ['Ein Untersuchungsausschuss befragt Arbeiter und Kinder', 'Ein Bericht mit Bildern wird veröffentlicht', 'Die Öffentlichkeit reagiert entsetzt', 'Das Parlament verbietet bestimmte Arbeit unter Tage'],
      'Untersuchung, Veröffentlichung, Empörung und Gesetz.',
    ),
    'mines',
  ],
  [
    'heute-recht',
    'Heute gilt in Deutschland das Jugendarbeitsschutzgesetz. Es erlaubt nur wenige leichte Tätigkeiten für Kinder.',
    classify(
      'Gehört die Regel zum Regulativ von 1839 oder zum heutigen Jugendarbeitsschutz?',
      ['Preußen 1839', 'Heute in Deutschland'],
      [
        ['Neunjährige dürfen regelmäßig in Fabriken arbeiten', 0],
        ['Unter 16-Jährige dürfen bis zu zehn Stunden in der Fabrik arbeiten', 0],
        ['Kinderarbeit ist grundsätzlich verboten', 1],
        ['Leichte Arbeit ab 13 braucht die Zustimmung der Eltern', 1],
      ],
      'Der Schutz ist seit 1839 sehr viel strenger geworden.',
    ),
  ],
  [
    'urteil',
    'Das Regulativ galt als erstes Arbeitsschutzgesetz in Preußen. Ob es ein Erfolg war, hängt vom Maßstab ab.',
    mc(
      'Welches Urteil über das Regulativ von 1839 ist am ausgewogensten?',
      'Ein erster Schritt, der viele Lücken ließ und kaum kontrolliert wurde',
      [
        'Ein vollständiger Schutz, nach dem kein Kind mehr arbeiten musste',
        'Eine Regel, die die Arbeit von Kindern ausdrücklich ausweitete',
        'Ein Gesetz, das für die Landwirtschaft statt für Fabriken galt',
      ],
      'Fortschritt und Grenzen gehören zum Urteil.',
    ),
  ],
  [
    'begruendung',
    'Über die Gründe für das Regulativ ist viel geforscht worden. Lange wurden militärische Sorgen genannt, heute sieht man das viel zurückhaltender.',
    mc(
      'Was trieb die preußischen Beamten beim Regulativ besonders an?',
      'Kinderarbeit verletzte die Schulpflicht',
      [
        'Die Fabriken sollten mehr Kinder einstellen',
        'Die Zünfte sollten wieder eingeführt werden',
        'Die Kinder sollten früher wählen dürfen',
      ],
      'Der Staat wollte, dass Kinder lesen und schreiben lernen.',
    ),
  ],
  [
    'bestimmen',
    'Die Fabrikgesetze unterschieden sich nach Land, Zeit und Bereich. Ein Schlüssel hilft, sie auseinanderzuhalten.',
    idkey({
      mode: 'walk',
      question: 'Ein Gesetz aus Großbritannien verbietet Frauen und kleinen Jungen die Arbeit unter Tage. Bestimme es.',
      specimen: 'mines',
      couplets: [
        {
          id: '1',
          feature: 'Land',
          a: { text: 'Das Gesetz gilt in Großbritannien', value: 'britisch', goto: '2' },
          b: { text: 'Das Gesetz gilt in Deutschland', value: 'deutsch', goto: '3' },
        },
        {
          id: '2',
          feature: 'Bereich',
          a: { text: 'Es regelt die Arbeit in Bergwerken', value: 'Bergwerk', taxon: 'mines' },
          b: { text: 'Es regelt die Arbeit in Textilfabriken', value: 'Textil', taxon: 'factory' },
        },
        {
          id: '3',
          feature: 'Geltung',
          a: { text: 'Es gilt nur in Preußen', value: 'Preußen', taxon: 'regulativ' },
          b: { text: 'Es gilt im ganzen Deutschen Reich', value: 'Reich', taxon: 'kinderschutz' },
        },
      ],
      taxa: [
        {
          id: 'mines',
          label: 'Mines Act 1842',
          description: 'Ein britisches Gesetz über die Arbeit unter Tage.',
          traits: { Land: 'britisch', Bereich: 'Bergwerk' },
        },
        { id: 'factory', label: 'Factory Act 1833' },
        { id: 'regulativ', label: 'Regulativ 1839' },
        { id: 'kinderschutz', label: 'Kinderschutzgesetz 1903' },
      ],
      solution: 'Weg 1a → 2a: Mines Act 1842',
      explanation: 'Britisch und für Bergwerke: Das ist das Gesetz von 1842.',
    }),
  ],
  [
    'umgehung',
    'Ein Verbot allein änderte den Alltag nicht sofort. Berichte zeigen, wie Regeln umgangen wurden.',
    source({
      mode: 'evidence',
      question: 'Welche Sätze belegen die Aussage? Markiere sie.',
      statement: 'Das Schutzgesetz wurde im Betrieb umgangen.',
      source: example('Meldung eines Lehrers an die Behörde', 1845),
      segments: [
        { text: 'Zwei Achtjährige arbeiten in der Spinnerei unter dem Namen älterer Geschwister.', evidence: true },
        { text: 'Die Spinnerei wurde neu gestrichen.' },
        { text: 'Der Aufseher schickt die Kleinen in den Keller, sobald Besuch kommt.', evidence: true },
        { text: 'Am Sonntag läuteten die Glocken.' },
      ],
      solution: 'Sätze 1 und 3',
      explanation: 'Falsche Namen und Verstecken zeigen, dass das Verbot unterlaufen wurde.',
    }),
  ],
])

// ---------------------------------------------------------------------------
// Schule und Ende der Kinderarbeit
// ---------------------------------------------------------------------------
const SCHULE = topic('schule', 'Schulpflicht', [
  [
    'zeitstrahl',
    'Lange gab es in Deutschland nur eine Unterrichtspflicht. Die Länder führten die Schulpflicht zu verschiedenen Zeiten ein.',
    timeline({
      mode: 'place',
      question: 'Lege die Stationen auf den Zeitstrahl von 1700 bis 1930.',
      axis: { min: 1700, max: 1930, step: 1, tickStep: 50 },
      events: [
        { label: 'Preußen: Pflicht zum Unterricht', year: 1717, tolerance: 8 },
        { label: 'Schulpflicht in Sachsen', year: 1835, tolerance: 8 },
        { label: 'Schulpflicht in der Verfassung', year: 1919, tolerance: 8 },
      ],
      solution: '1717 Preußen, 1835 Sachsen, 1919 Weimarer Verfassung',
      explanation: 'Erst 1919 schrieb die Weimarer Verfassung die Schulpflicht für ganz Deutschland einheitlich fest.',
    }),
    'schulpflicht',
  ],
  [
    'pflicht-unterschied',
    'In Deutschland galt lange keine einheitliche Regel. Die einzelnen Länder bestimmten selbst, was Eltern leisten mussten.',
    mc(
      'Was unterscheidet eine Schulpflicht von einer bloßen Unterrichtspflicht?',
      'Die Kinder müssen eine Schule besuchen',
      [
        'Die Eltern dürfen den Unterricht ganz ausfallen lassen',
        'Nur die Kinder reicher Familien müssen etwas lernen',
        'Der Unterricht findet ausschließlich in Fabriken statt',
      ],
      'Bei einer Unterrichtspflicht genügt auch Unterricht zu Hause, die Schulpflicht verlangt den Schulbesuch.',
    ),
    'schulpflicht',
  ],
  [
    'sachsen',
    'Sachsen gehörte zu den Ländern mit früh durchgesetzter Schulpflicht. Grundlage dafür war ein eigenes Volksschulgesetz des Königreichs.',
    () =>
      textTask({
        question: 'In welchem Jahr führte Sachsen die allgemeine Schulpflicht ein?',
        accepted: ['1835'],
        solution: '1835',
        explanation: 'Sachsen beschloss 1835 sein Volksschulgesetz mit der allgemeinen Schulpflicht.',
      }),
    'schulpflicht',
  ],
  [
    'bild',
    'Der Schweizer Maler Albert Anker stellte 1896 eine Dorfschule des Jahres 1848 dar. Ein Gemälde zeigt die Sicht seines Malers.',
    source({
      mode: 'image',
      question: 'Untersuche das Gemälde. Tippe die Punkte an und ordne ihnen eine Beobachtung zu.',
      source: {
        author: 'Albert Anker',
        title: 'Die Dorfschule von 1848',
        year: 1896,
        reference: 'Gemälde, Kunstmuseum Basel',
        kind: 'original',
      },
      image: {
        src: '/history/ge-k8-anker-dorfschule.jpg',
        alt: 'Gemälde eines Schulraums mit Holzbänken, vielen Kindern und einem stehenden Erwachsenen.',
        attribution: 'Albert Anker, 1896, gemeinfrei',
        width: 960,
        height: 572,
      },
      points: [
        { x: 30, y: 46, meaning: 'Lehrer mit einem Stock in der Hand' },
        { x: 9, y: 70, meaning: 'Mädchen lesen abseits der Bänke' },
        { x: 80, y: 55, meaning: 'Kinder sitzen dicht in langen Bänken' },
        { x: 43, y: 66, meaning: 'Schiefertafel an der Seite einer Bank' },
      ],
      distractors: ['Lehrer schreibt an eine Wandtafel', 'Jedes Kind hat einen eigenen Tisch'],
      solution: 'Lehrer mit Stock, lesende Mädchen, enge Bänke, Schiefertafel',
      explanation: 'Ein Raum für viele Kinder, strenge Aufsicht und verschiedene Tätigkeiten zugleich.',
    }),
    'anker',
  ],
  [
    'bild-kritik',
    'Ein Gemälde, das Jahrzehnte nach dem dargestellten Jahr entstand, ist eine Deutung. Es kann trotzdem Hinweise geben.',
    mc(
      'Ankers Bild von 1896 zeigt eine Schule von 1848. Was folgt daraus?',
      'Es ist eine spätere Darstellung und muss geprüft werden',
      [
        'Es ist ein Foto aus dem Jahr 1848 und daher sicher',
        'Es kann nur die Schulen von 1896 und nichts Älteres zeigen',
        'Es ist eine amtliche Statistik über Schülerzahlen',
      ],
      'Der Maler sah die Szene aus dem Rückblick. Andere Quellen helfen beim Prüfen.',
    ),
    'anker',
  ],
  [
    'regulativ-schule',
    'Das Preußische Regulativ verband Fabrikarbeit mit dem Schulbesuch. Fehlte der Nachweis, blieb der Zugang verwehrt.',
    source({
      mode: 'text',
      question: 'Lies die Auszüge aus dem Regulativ. Markiere Bedingung und Ausnahme.',
      source: { ...REGULATIV, reference: '§§ 2 und 9 (Auszüge)' },
      categories: ['Bedingung', 'Ausnahme'],
      segments: [
        { text: '„Wer noch nicht einen dreijährigen regelmäßigen Schulunterricht genossen hat, oder durch ein Zeugnis des Schulvorstandes nachweist, daß er seine Muttersprache geläufig lesen kann und einen Anfang im Schreiben gemacht hat, darf vor zurückgelegtem sechzehnten Jahre zu einer solchen Beschäftigung in den genannten Anstalten nicht angenommen werden.“', category: 'Bedingung' },
        { text: '„Eine Ausnahme hiervon ist nur da gestattet, wo die Fabrikherren durch Errichtung und Unterhaltung von Fabrikschulen den Unterricht der jungen Arbeiter sichern.“', category: 'Ausnahme' },
        { text: '„Durch vorstehende Verordnung werden die gesetzlichen Bestimmungen über die Verpflichtung zum Schulbesuch nicht geändert.“' },
        { text: '„Die Beurteilung, ob eine solche Schule genüge, gebührt den Regierungen […].“' },
      ],
      solution: 'Satz 1: Bedingung. Satz 2: Ausnahme.',
      explanation: 'Schulunterricht oder ein Zeugnis über Lesen und Schreiben war Voraussetzung. Fabrikschulen ermöglichten eine Ausnahme.',
    }),
    'regulativ-schule',
  ],
  [
    'fabrikschule',
    'Fabrikschulen waren Schulen, die Betriebe selbst einrichteten. Die Behörden sollten prüfen, ob sie ausreichten.',
    classify(
      'Welche Seite einer Fabrikschule wird beschrieben: eine Chance oder eine Belastung für das Kind?',
      ['Chance', 'Belastung'],
      [
        ['Das Kind lernt lesen und schreiben', 0],
        ['Nach der Schicht folgt noch der Unterricht', 1],
        ['Arbeitende Kinder erhalten überhaupt Unterricht', 0],
        ['Der Betrieb bestimmt, wann Zeit zum Lernen bleibt', 1],
      ],
      'Fabrikschulen ermöglichten Unterricht, banden ihn aber an den Betrieb.',
    ),
    'regulativ-schule',
  ],
  [
    'wirkung',
    'Schulpflicht und Fabrikarbeit standen in Spannung. Die Folgen betrafen Familien, Kinder und Behörden.',
    cause(
      'Verbinde jede Lage mit ihrer Folge.',
      [
        ['Ein Kind arbeitet den ganzen Tag in der Fabrik', 'Es fehlt im Unterricht'],
        ['Der Staat setzt den Schulbesuch durch', 'Kinderarbeit wird erschwert'],
        ['Familien sind auf den Verdienst angewiesen', 'Manche Eltern schicken die Kinder trotzdem zur Arbeit'],
        ['Kinder lernen lesen und schreiben', 'Sie können Verträge und Zeitungen verstehen'],
      ],
      'Schulbesuch und Arbeit hingen zusammen, weil die Zeit eines Kindes begrenzt war.',
    ),
  ],
  [
    'begriffe',
    'Zur Schule des 19. Jahrhunderts gehören einige Begriffe. Sie helfen, die Regeln zu verstehen.',
    match(
      'Ordne jedem Begriff die Bedeutung zu.',
      [
        ['Schulpflicht', 'Verbindlicher Besuch einer Schule'],
        ['Unterrichtspflicht', 'Verbindliches Lernen, auch zu Hause möglich'],
        ['Volksschule', 'Schule für die breite Bevölkerung'],
        ['Fabrikschule', 'Vom Betrieb eingerichteter Unterricht'],
      ],
      'Hohe Schule für Gelehrte',
      'Die Begriffe unterscheiden Pflicht, Ort und Träger des Lernens.',
    ),
  ],
  [
    'urteil',
    'Ein Urteil über die Schulpflicht wägt Ziele und Wirkungen ab. Die Schule lehrte auch Gehorsam und Pünktlichkeit.',
    mc(
      'Welches Urteil über die Schulpflicht ist am ausgewogensten?',
      'Sie half Kindern zu Bildung, wurde aber nicht überall befolgt',
      [
        'Sie beendete sofort jede Form von Kinderarbeit im Land',
        'Sie war bedeutungslos, weil niemand lesen lernen wollte',
        'Sie diente allein dazu, Fabriken mehr Arbeiter zu schaffen',
      ],
      'Fortschritt und Grenzen gehören zusammen.',
    ),
  ],
  [
    'ziele',
    'Regierungen verfolgten mit der Schule mehrere Ziele. Sie wollten lesende Untertanen und später auch Fachkräfte.',
    multi(
      'Welche Ziele konnte eine Schulpflicht verfolgen? Wähle alle zutreffenden.',
      ['Lesen und Schreiben für viele Menschen', 'Erziehung zu Gehorsam und Ordnung', 'Vorbereitung auf neue Berufe'],
      ['Mehr Arbeitsstunden für Kinder in der Fabrik', 'Abschaffung aller Lehrerstellen', 'Verbot des Lesens für Mädchen'],
      'Bildung sollte dem Einzelnen und dem Staat nützen.',
    ),
  ],
  [
    'klasse',
    'Eine Bildbeschreibung und eine Behauptung sind nicht dasselbe. Belege helfen, beides zu unterscheiden.',
    source({
      mode: 'evidence',
      question: 'Welche Sätze belegen die Aussage? Markiere sie.',
      statement: 'Der Schulbesuch litt unter der Arbeit der Kinder.',
      source: example('Bericht eines Lehrers an die Schulbehörde', 1840),
      segments: [
        { text: 'Am Montag fehlten neun Kinder, sie halfen in der Spinnerei.', evidence: true },
        { text: 'Die Schule hat zwei neue Bänke erhalten.' },
        { text: 'Manche Schüler schlafen am Morgen auf der Bank ein.', evidence: true },
        { text: 'Der Ofen wurde im Herbst repariert.' },
      ],
      solution: 'Sätze 1 und 3',
      explanation: 'Fehlzeiten und Erschöpfung zeigen die Folgen der Arbeit für den Unterricht.',
    }),
  ],
  [
    'heute',
    'Heute ist der Schulbesuch in Deutschland verbindlich. Arbeit von Kindern ist grundsätzlich verboten.',
    classify(
      'Gehört die Beschreibung in die Zeit um 1840 oder zu heute?',
      ['Um 1840', 'Heute'],
      [
        ['Fabrikschulen können den Unterricht ersetzen', 0],
        ['Manche Zehnjährige arbeiten regelmäßig in Fabriken', 0],
        ['Vollzeitschulpflicht und Arbeitsverbot für Kinder', 1],
        ['Ferienjobs nur in engen Grenzen für ältere Schüler', 1],
      ],
      'Heute schützen Schulpflicht und Jugendarbeitsschutz gemeinsam.',
    ),
  ],
  [
    'ablauf',
    'Zwischen dem Gesetz und dem Alltag kann ein großer Abstand liegen. Erst Kontrolle und Verständnis machten die Pflicht wirksam.',
    sort(
      'Ordne den Weg von der Regel zur Wirkung.',
      ['Ein Gesetz schreibt den Schulbesuch vor', 'Behörden prüfen, wer fehlt', 'Eltern schicken die Kinder regelmäßiger', 'Mehr Kinder lernen lesen'],
      'Regel, Kontrolle, Verhalten, Ergebnis.',
    ),
  ],
  [
    'mindestalter-rechnen',
    'Das Regulativ verband Alter und Unterricht. Beides begrenzte, ab wann ein Kind eingestellt werden durfte.',
    () =>
      textTask({
        question: 'Ein Kind besucht seit seinem 7. Geburtstag regelmäßig die Schule. Ein Zeugnis über Lesen und Schreiben hat es nicht. Nach dem Regulativ braucht es dann drei Jahre Unterricht und mindestens 9 Lebensjahre. Wie alt ist es frühestens bei der Einstellung in einer Fabrik ohne Fabrikschule?',
        accepted: ['10', '10 Jahre'],
        solution: '10 Jahre',
        explanation: '7 + 3 = 10 Jahre. Die Altersgrenze von 9 Jahren ist damit auch erfüllt.',
      }),
  ],
])

// ---------------------------------------------------------------------------
// Industrielle Lebenswelt um 1900
// ---------------------------------------------------------------------------
const ALLTAG = topic('alltag-industrie', 'Alltag um 1900', [
  [
    'zeitstrahl',
    'Um 1900 sah das Stadtleben ganz anders aus als fünfzig Jahre zuvor. Neue Verkehrsmittel und Freizeitangebote prägten den Alltag.',
    timeline({
      mode: 'place',
      question: 'Lege die Neuerungen auf den Zeitstrahl von 1840 bis 1910.',
      axis: { min: 1840, max: 1910, step: 1, tickStep: 10 },
      events: [
        { label: 'Erste Litfaßsäulen in Berlin', year: 1855, tolerance: 4 },
        { label: 'Elektrische Bahn bei Berlin', year: 1881, tolerance: 4 },
        { label: 'DFB in Leipzig gegründet', year: 1900, tolerance: 4 },
      ],
      solution: '1855 Litfaßsäulen, 1881 elektrische Bahn in Lichterfelde, 1900 DFB',
      explanation: 'Werbung, Verkehr und Vereinssport gehörten zum neuen Stadtleben.',
    }),
    'alltag-daten',
  ],
  [
    'jahre',
    'Werbung an Säulen und Straßenbahnen veränderten das Straßenbild. Beides verbreitete sich in Großstädten.',
    num(
      'Die ersten Litfaßsäulen standen 1855 in Berlin, die elektrische Straßenbahn in Lichterfelde fuhr 1881. Wie viele Jahre liegen dazwischen?',
      26,
      'Jahre',
      '1881 − 1855 = 26 Jahre.',
    ),
    'alltag-daten',
  ],
  [
    'leipzig',
    'Fußball wurde um 1900 zu einem beliebten Sport. Die Vereine schlossen sich zu einem Verband zusammen.',
    map({
      mode: 'select',
      map: 'sachsen',
      question: 'In welcher sächsischen Stadt wurde im Januar 1900 der Deutsche Fußball-Bund gegründet? Tippe sie an.',
      places: ['leipzig', 'dresden', 'chemnitz', 'zwickau', 'plauen'],
      targets: ['leipzig'],
      names: true,
      solution: 'Leipzig',
      explanation: '86 Vereine gründeten in Leipzig den DFB.',
    }),
    'dfb',
  ],
  [
    'verein-beleg',
    'Vereine boten in den wachsenden Städten Gemeinschaft. Berichte aus dem Vereinsleben zeigen, was die Mitglieder dort suchten.',
    source({
      mode: 'evidence',
      question: 'Welche Sätze belegen die Aussage? Markiere sie.',
      statement: 'Der Verein bot Zugezogenen Anschluss in der fremden Stadt.',
      source: example('Jahresbericht eines Turnvereins', 1898),
      segments: [
        { text: 'Viele neue Mitglieder kannten bei ihrer Ankunft niemanden am Ort.', evidence: true },
        { text: 'Die Turnhalle erhielt neue Fenster.' },
        { text: 'Nach den Übungsstunden sitzt man zusammen und hilft bei der Zimmersuche.', evidence: true },
        { text: 'Die Beiträge werden im Januar gezahlt.' },
      ],
      solution: 'Sätze 1 und 3',
      explanation: 'Fehlende Bekannte und gegenseitige Hilfe zeigen, dass der Verein Anschluss bot.',
    }),
  ],
  [
    'neues',
    'Um 1900 boten Städte viele neue Dinge. Manche dienten dem Verkehr, andere dem Kauf oder der Freizeit.',
    classify(
      'Wozu diente die Neuerung?',
      ['Verkehr', 'Einkaufen und Werbung', 'Freizeit'],
      [
        ['Elektrische Straßenbahn', 0],
        ['Warenhaus', 1],
        ['Litfaßsäule', 1],
        ['Fußballverein', 2],
        ['Fahrrad für den Arbeitsweg', 0],
        ['Gesangverein', 2],
      ],
      'Verkehr, Handel und Freizeit veränderten sich gleichzeitig.',
    ),
  ],
  [
    'begriffe',
    'Die neuen Dinge hatten eigene Namen. Sie gehören zum Bild der Großstadt. Um 1900 lebten in Berlin schon fast zwei Millionen Menschen.',
    match(
      'Ordne jedem Begriff die Beschreibung zu.',
      [
        ['Warenhaus', 'Großes Geschäft mit vielen Abteilungen'],
        ['Litfaßsäule', 'Runde Säule für Plakate'],
        ['Straßenbahn', 'Verkehrsmittel auf Schienen in der Stadt'],
        ['Verein', 'Freiwilliger Zusammenschluss mit Zweck'],
      ],
      'Handwerkerzunft mit Zwang',
      'Diese Einrichtungen prägen Städte bis heute.',
    ),
  ],
  [
    'freizeit-quelle',
    'Ein Tagebuch kann zeigen, wie Menschen ihren freien Tag verbrachten. Es gibt nur eine Sicht wieder.',
    source({
      mode: 'text',
      question: 'Lies den Eintrag. Markiere, was Freizeit und was Arbeit betrifft.',
      source: example('Tagebuch einer Verkäuferin in einem Warenhaus', 1902),
      categories: ['Freizeit', 'Arbeit'],
      segments: [
        { text: 'Am Sonntag fuhren wir mit der Bahn in den Wald.', category: 'Freizeit' },
        { text: 'Am Montag stand ich elf Stunden an der Theke.', category: 'Arbeit' },
        { text: 'Die Aufseherin prüfte, ob wir freundlich waren.', category: 'Arbeit' },
        { text: 'Abends ging ich mit Freundinnen zum Singen.', category: 'Freizeit' },
        { text: 'Die Uhr am Bahnhof ging richtig.' },
      ],
      solution: 'Freizeit: Ausflug, Singen. Arbeit: Theke, Aufsicht.',
      explanation: 'Arbeit und Freizeit waren nun klar getrennt.',
    }),
  ],
  [
    'warenhaus',
    'Warenhäuser entstanden um die Mitte des 19. Jahrhunderts. In Deutschland setzten sie sich erst später durch.',
    mc(
      'Was war am Warenhaus gegenüber kleinen Fachgeschäften neu?',
      'Viele Warengruppen an einem Ort zum Ansehen',
      [
        'Jeder Kunde musste in einer Zunft Mitglied sein',
        'Gekauft wurde nur gegen Tausch von Getreide',
        'Die Waren wurden erst nach Jahren geliefert',
      ],
      'Das große Angebot unter einem Dach zog viele Kundinnen und Kunden an.',
    ),
  ],
  [
    'kritik',
    'Neuerungen lösen oft Kritik aus. Auch Warenhäuser wurden von Zeitgenossen angegriffen.',
    mc(
      'Warum fürchteten manche kleine Händler die Warenhäuser?',
      'Sie verloren Kundschaft an die großen Häuser',
      [
        'Die Warenhäuser verboten das Tragen von Hüten',
        'Die Regierung verlangte, dass alle zu Fuß gingen',
        'Die Häuser verkauften ausschließlich an Adlige',
      ],
      'Konkurrenz um Kunden machte vielen kleinen Läden zu schaffen.',
    ),
  ],
  [
    'mobil',
    'Neue Verkehrsmittel und Regeln veränderten den Stadtalltag. Die Städte wuchsen dabei weit in die Fläche.',
    cause(
      'Verbinde jede Neuerung mit ihrer Wirkung.',
      [
        ['Straßenbahnen fahren in neue Stadtteile', 'Wohnen und Arbeit rücken räumlich auseinander'],
        ['Plakate hängen an Säulen', 'Werbung erreicht viele Menschen'],
        ['Die Arbeitszeit hat feste Grenzen', 'Freie Stunden lassen sich planen'],
        ['Verbände ordnen den Sport', 'Meisterschaften werden möglich'],
      ],
      'Verkehr, Werbung, Zeitregeln und Verbände veränderten den Alltag.',
    ),
  ],
  [
    'uhr',
    'In der Fabrik und im Büro zählte die Uhr. Pünktlichkeit wurde zu einer Regel des Alltags.',
    mc(
      'Warum gewann die Uhrzeit mit der Industrialisierung an Bedeutung?',
      'Viele mussten gleichzeitig mit der Arbeit beginnen',
      [
        'Die Sonne ging in den Städten nicht mehr auf',
        'Die Bauern verboten den Gebrauch von Kalendern',
        'Die Kirchenglocken wurden überall abgeschafft',
      ],
      'Maschinen und Schichten verlangten gemeinsamen Beginn.',
    ),
  ],
  [
    'ablauf',
    'Aus vielen Menschen wurden Zuschauer, Fahrgäste und Kunden. So entstand eine neue Stadtkultur.',
    sort(
      'Ordne den Tag eines Arbeiters in der Stadt um 1900.',
      ['Morgens mit der Straßenbahn zur Fabrik', 'Mittagspause im Betrieb', 'Nach Schichtende auf dem Heimweg', 'Abends im Gesangverein'],
      'Arbeitsweg, Arbeit, Heimweg, Freizeit.',
    ),
  ],
  [
    'urteil',
    'Die neue Stadtkultur brachte Chancen und Zwänge. Nicht alle Menschen konnten sie gleich nutzen.',
    multi(
      'Was kann man über das Stadtleben um 1900 sagen? Wähle alle zutreffenden.',
      ['Es gab mehr Verkehrs- und Freizeitangebote', 'Nicht jede Familie konnte alles bezahlen', 'Uhr und Fahrplan bestimmten den Tag mit'],
      ['Alle Menschen hatten gleich viel Geld und Zeit', 'Niemand wohnte mehr in einer Stadt', 'Die Zeitungen waren verboten'],
      'Neue Angebote bestanden neben Unterschieden.',
    ),
  ],
  [
    'plakat',
    'Werbung sollte Kundschaft anlocken. Ein Plakat enthält nüchterne Angaben und Versprechen.',
    source({
      mode: 'text',
      question: 'Lies das Plakat. Markiere sachliche Angaben und Werbeversprechen.',
      source: example('Plakat eines Warenhauses', 1904),
      categories: ['Sachliche Angabe', 'Werbeversprechen'],
      segments: [
        { text: 'Eröffnung am Sonnabend um neun Uhr.', category: 'Sachliche Angabe' },
        { text: 'So schön haben Sie noch nie eingekauft!', category: 'Werbeversprechen' },
        { text: 'Am Markt 4, neben der Post.', category: 'Sachliche Angabe' },
        { text: 'Jede Dame wird hier zur Königin!', category: 'Werbeversprechen' },
      ],
      solution: 'Sachlich: Zeit, Ort. Versprechen: schöner Einkauf, Königin.',
      explanation: 'Zeit und Ort lassen sich prüfen, die Versprechen sollen Gefühle wecken.',
    }),
  ],
  [
    'warenhaus-ursprung',
    'Um die Mitte des 19. Jahrhunderts verbreitete sich eine neue Art von Geschäft mit Abteilungen, festen Preisen und freiem Eintritt. Die Kundschaft konnte sich dort umsehen, ohne etwas kaufen zu müssen.',
    map({
      mode: 'select',
      map: 'europa',
      question: 'Von welcher Stadt aus verbreitete sich um 1850 das moderne Warenhaus? Tippe sie an.',
      places: ['paris', 'berlin', 'hamburg', 'wien', 'london'],
      targets: ['paris'],
      names: true,
      solution: 'Paris',
      explanation: 'Häuser wie Le Bon Marché in Paris wurden um die Mitte des 19. Jahrhunderts zum Vorbild.',
    }),
  ],
])

// ---------------------------------------------------------------------------
// Migration im Industriezeitalter
// ---------------------------------------------------------------------------
const MIGRATION = topic('migration', 'Migration', [
  [
    'essen-kurve',
    'Städte im Ruhrgebiet wuchsen durch Bergbau und Industrie sehr rasch. Viele Menschen zogen aus anderen Gegenden zu.',
    curve({
      question: 'Zeichne die Einwohnerzahl von Essen, einer Stadt im Ruhrgebiet (in Tausend): 1875 rund 55, 1890 rund 80, 1910 rund 295. Verbinde die Punkte.',
      xAxis: { min: 1875, max: 1910, step: 5, label: 'Jahr' },
      yAxis: { min: 0, max: 350, step: 50, label: 'Einwohner in Tausend' },
      target: {
        type: 'samples',
        points: [
          [1875, 55],
          [1890, 80],
          [1910, 295],
        ],
      },
      keyXs: [1890],
      tolerance: { rel: 0.12 },
      solution: '55 (1875), 80 (1890), 295 (1910) Tausend',
      explanation: 'Nach 1890 wuchs Essen besonders stark, durch Zuzug, Geburten und Eingemeindungen von Nachbarorten.',
    }),
  ],
  [
    'ruhr-rechnen',
    'Auch einzelne Orte wurden rasch zu Städten. Bergwerke zogen Arbeitskräfte an. Viele der Zugewanderten kamen aus den östlichen Provinzen Preußens.',
    num(
      'Das Ruhrgebiet hatte 1871 rund 536 000, 1910 rund 3 000 000 Einwohner. Wie viele Tausend Menschen kamen hinzu?',
      2464,
      'Tausend',
      '3 000 000 − 536 000 = 2 464 000.',
    ),
    'ruhr',
  ],
  [
    'push-pull',
    'Wanderung hat Gründe, die wegtreiben, und solche, die anziehen. Man spricht von Push- und Pull-Faktoren.',
    classify(
      'Push oder Pull? Ordne die Gründe zu.',
      ['Push: treibt weg', 'Pull: zieht an'],
      [
        ['Armut auf dem Land', 0],
        ['Freie Stellen in den Zechen', 1],
        ['Wenig Arbeit bei Gutsherren', 0],
        ['Hoffnung auf höhere Löhne', 1],
        ['Zu wenig Land zum Leben', 0],
        ['Neue Wohnungen nahe dem Bergwerk', 1],
      ],
      'Not zu Hause und Chancen in der Ferne wirkten zusammen.',
    ),
  ],
  [
    'ruhrpolen',
    'Seit etwa 1870 zogen viele Menschen ins Ruhrgebiet, unter ihnen Polen, Masuren und Kaschuben. Die meisten von ihnen arbeiteten im Bergbau.',
    mc(
      'Welche Staatsangehörigkeit hatten die meisten sogenannten Ruhrpolen?',
      'Sie waren preußische Staatsbürger aus dem Osten',
      [
        'Sie waren Untertanen des französischen Kaisers',
        'Sie waren Bürger der Vereinigten Staaten',
        'Sie hatten überhaupt keine Staatsangehörigkeit',
      ],
      'Die Ruhrpolen kamen aus Provinzen des Königreichs Preußen und waren daher keine Ausländer.',
    ),
  ],
  [
    'ruhrpolen-leben',
    'Die Zugewanderten gründeten eigene Zeitungen und Vereine. 1902 entstand die polnische Berufsvereinigung als Gewerkschaft.',
    match(
      'Ordne zu, was zu den Ruhrpolen gehört.',
      [
        ['Wiarus Polski', 'Polnischsprachige Zeitung seit 1890'],
        ['ZZP', 'Polnische Gewerkschaft seit 1902'],
        ['Masuren', 'Meist evangelische Zugewanderte, viele in Gelsenkirchen'],
      ],
      'Fabrikordnung der Zechen',
      'Eigene Medien und Organisationen halfen bei Verständigung und Interessenvertretung.',
    ),
  ],
  [
    'auswanderung',
    'Viele Deutsche wanderten im 19. Jahrhundert nach Übersee aus. Die meisten von ihnen gingen in die USA.',
    num(
      'Zwischen 1850 und 1870 wanderten rund 2 000 000 Deutsche aus. Wie viele waren das im Durchschnitt pro Jahr (20 Jahre)?',
      100000,
      'Menschen',
      '2 000 000 : 20 = 100 000 Menschen pro Jahr.',
    ),
  ],
  [
    'auswanderung-wellen',
    'Die Auswanderung kam in Wellen. In den 1880er Jahren verließen noch einmal über 1,7 Millionen Menschen das Deutsche Reich.',
    mc(
      'Warum wanderten nach 1893 viel weniger Deutsche aus als vorher?',
      'Die Wirtschaft wuchs und bot im Land mehr Arbeit',
      [
        'Die Regierung verbot jede Reise über das Meer',
        'Es fuhren keine Schiffe mehr von Hamburg ab',
        'Deutschland hatte viel weniger Einwohner als früher',
      ],
      'In der Hochkonjunktur fanden mehr Menschen in Deutschland Arbeit.',
    ),
  ],
  [
    'einwanderung',
    'Mit dem Aufschwung der Industrie änderte sich die Richtung der Wanderung. Vor allem nach 1893 ging die Auswanderung deutlich zurück.',
    mc(
      'Wie wird Deutschland um 1900 in Bezug auf Wanderung beschrieben?',
      'Es wurde zunehmend zu einem Einwanderungsland',
      [
        'Es verlor durch Auswanderung fast alle Einwohner',
        'Es erlaubte niemandem mehr, das Land zu verlassen',
        'Es kannte überhaupt keine Wanderung in die Städte',
      ],
      'Nach der großen Auswanderung zogen nun mehr Arbeitskräfte zu als früher.',
    ),
  ],
  [
    'hafen',
    'Wer nach Amerika reiste, musste zuerst an die Küste. Von dort ging es mit dem Schiff weiter.',
    map({
      mode: 'select',
      map: 'europa',
      question: 'Welche dieser Städte war ein wichtiger deutscher Auswandererhafen? Tippe sie an.',
      places: ['hamburg', 'berlin', 'paris', 'wien', 'london'],
      targets: ['hamburg'],
      names: true,
      solution: 'Hamburg',
      explanation: 'Über Hamburg verließen Millionen Menschen aus ganz Europa den Kontinent.',
    }),
  ],
  [
    'brief',
    'Briefe erzählten Zurückgebliebenen von Hoffnungen und Sorgen. Sie konnten weitere Menschen zum Aufbruch bewegen.',
    source({
      mode: 'text',
      question: 'Lies den Brief. Markiere Gründe zum Gehen und Schwierigkeiten am neuen Ort.',
      source: example('Brief eines Zugezogenen an die Familie', 1895),
      categories: ['Grund zum Gehen', 'Schwierigkeit'],
      segments: [
        { text: 'Zu Hause reichte das Land nicht für uns alle.', category: 'Grund zum Gehen' },
        { text: 'Hier verstehen mich die Vorarbeiter oft nicht.', category: 'Schwierigkeit' },
        { text: 'Die Zeche zahlt mehr, als der Gutsherr je gab.', category: 'Grund zum Gehen' },
        { text: 'Die Miete ist hoch und das Zimmer eng.', category: 'Schwierigkeit' },
        { text: 'Grüße an die Tante.' },
      ],
      solution: 'Gründe: Landmangel, höherer Lohn. Schwierigkeiten: Sprache, Wohnen.',
      explanation: 'Wanderung brachte Chancen und Belastungen.',
    }),
  ],
  [
    'sprachen',
    'Der Staat drängte die polnische Sprache zurück. Viele Ruhrpolen wehrten sich und pflegten sie in Vereinen und Gemeinden.',
    cause(
      'Verbinde Ursache und Folge.',
      [
        ['Zuzug in großer Zahl', 'Eigene Vereine und Zeitungen entstehen'],
        ['Armut auf dem Land', 'Familien suchen Arbeit im Westen'],
        ['Druck gegen die polnische Sprache', 'Viele Betroffene fühlen sich benachteiligt'],
        ['Bergbau braucht Arbeitskräfte', 'Zechen werben in entfernten Gegenden an'],
      ],
      'Wirtschaft und Politik prägten die Erfahrungen der Zugewanderten.',
    ),
  ],
  [
    'nachher',
    'Nach dem Ersten Weltkrieg trennten sich die Wege. Ein Teil zog in den neuen polnischen Staat, ein anderer nach Nordfrankreich, ein Teil blieb.',
    multi(
      'Wohin führten die Wege der Ruhrpolen nach dem Ersten Weltkrieg? Wähle alle zutreffenden.',
      ['Nach Polen', 'In das Bergbaugebiet Nordfrankreichs', 'Sie blieben im Ruhrgebiet'],
      ['Gemeinsam in die Kolonien nach Asien', 'Ausschließlich nach Australien', 'Alle nach Russland'],
      'Etwa je ein Drittel ging nach Polen, nach Nordfrankreich oder blieb.',
    ),
  ],
  [
    'heute',
    'Zuwanderung hat das Ruhrgebiet geprägt, und bis heute tragen viele Familien dort Namen polnischer Herkunft. Menschen sind dabei mehr als Arbeitskräfte.',
    mc(
      'Welche Aussage über Zuwanderung im Industriezeitalter ist am sachlichsten?',
      'Sie veränderte Städte und brachte Chancen wie Konflikte',
      [
        'Sie war bedeutungslos und hinterließ keine Spuren',
        'Sie betraf ausschließlich Menschen mit großem Vermögen',
        'Sie verlief überall ohne Schwierigkeiten und ganz still',
      ],
      'Sachliche Aussagen nennen Veränderungen, Chancen und Konflikte.',
    ),
  ],
  [
    'zeitstrahl',
    'Zuwanderung und Auswanderung brachten neue Einrichtungen hervor. Sie entstanden über mehrere Jahrzehnte.',
    timeline({
      mode: 'place',
      question: 'Lege die Stationen auf den Zeitstrahl von 1850 bis 1920.',
      axis: { min: 1850, max: 1920, step: 1, tickStep: 10 },
      events: [
        { label: 'Zuzug ins Ruhrgebiet setzt ein', year: 1870, tolerance: 5 },
        { label: 'Zeitung Wiarus Polski erscheint', year: 1890, tolerance: 5 },
        { label: 'Hamburg baut Auswanderer-Hallen', year: 1901, tolerance: 4 },
      ],
      solution: 'um 1870 Zuzug, 1890 Wiarus Polski, 1901 Auswandererhallen',
      explanation: 'Der Zuzug der Ruhrpolen begann um 1870, die Zeitung folgte 1890, die Hallen in Hamburg 1901.',
    }),
  ],
  [
    'nachzug',
    'Wer fortzog, blieb oft mit dem Heimatdorf in Verbindung. Nachrichten konnten weitere Menschen bewegen.',
    source({
      mode: 'evidence',
      question: 'Welche Sätze belegen die Aussage? Markiere sie.',
      statement: 'Verwandte und Bekannte zogen weitere Menschen nach.',
      source: example('Bericht eines Dorfschulzen', 1896),
      segments: [
        { text: 'Seit der Sohn des Nachbarn von der Zeche schrieb, sind fünf Männer ihm gefolgt.', evidence: true },
        { text: 'Die Ernte fiel mittelmäßig aus.' },
        { text: 'Die Witwe geht zu ihrem Bruder nach Bottrop, der ihr ein Bett zugesagt hat.', evidence: true },
        { text: 'Die Kirche bekam ein neues Dach.' },
      ],
      solution: 'Sätze 1 und 3',
      explanation: 'Briefe und Zusagen von Bekannten lösten weitere Wanderung aus.',
    }),
  ],
])

// ---------------------------------------------------------------------------
// Technikfolgen
// ---------------------------------------------------------------------------
const TECHNIK = topic('technikfolgen', 'Technikfolgen', [
  [
    'zeitstrahl',
    'Neue Technik wurde schon früh von Protesten und Sorgen begleitet. Die Anlässe lagen weit auseinander.',
    timeline({
      mode: 'place',
      question: 'Lege die Ereignisse auf den Zeitstrahl von 1800 bis 1900.',
      axis: { min: 1800, max: 1900, step: 1, tickStep: 20 },
      events: [
        { label: 'Arbeiter zerstören Maschinen', year: 1811, tolerance: 4 },
        { label: 'Weberaufstand in Schlesien', year: 1844, tolerance: 4 },
        { label: 'Hohe Esse in Halsbrücke', year: 1889, tolerance: 4 },
      ],
      solution: '1811 Beginn der Ludditen, 1844 Weberaufstand, 1889 Schornstein in Halsbrücke',
      explanation: 'Proteste und Gegenmaßnahmen begleiteten die Technik über das Jahrhundert.',
    }),
  ],
  [
    'abstand',
    'Zwischen dem ersten Protest und späteren Gegenmaßnahmen vergingen Jahrzehnte. Technikfolgen blieben ein Thema.',
    num(
      'Die Ludditen begannen 1811, der hohe Schornstein in Halsbrücke wurde 1889 gebaut. Wie viele Jahre liegen dazwischen?',
      78,
      'Jahre',
      '1889 − 1811 = 78 Jahre.',
    ),
  ],
  [
    'ludditen',
    'In England zerstörten Arbeiter ab 1811 Textilmaschinen. Sie nannten sich nach einer erfundenen Figur namens Ned Ludd.',
    mc(
      'Was trieb die Maschinenstürmer in England besonders an?',
      'Angst um Arbeit und Lohn durch neue Maschinen',
      [
        'Freude an Erfindungen und am Basteln an Geräten',
        'Der Wunsch nach mehr Unterricht in den Schulen',
        'Ein Streit über die Farbe der Fabrikgebäude',
      ],
      'Viele Textilarbeiter fürchteten den Verlust ihres Erwerbs.',
    ),
    'ludditen',
  ],
  [
    'ludditen-folge',
    'Die Regierung reagierte hart auf die Zerstörungen. Die Bewegung wurde in den folgenden Jahren niedergeschlagen.',
    sort(
      'Ordne den Ablauf der Ludditenbewegung.',
      ['Neue Maschinen verdrängen Handarbeit', 'Arbeiter zerstören Maschinen', 'Die Regierung setzt Truppen ein', 'Die Bewegung wird niedergeschlagen'],
      'Neue Technik, Protest, Gewalt des Staates und Ende.',
    ),
    'ludditen',
  ],
  [
    'weber',
    'Die schlesischen Weber litten 1844 unter Hunger und niedrigen Löhnen. Ihr Aufstand erregte großes öffentliches Aufsehen.',
    mc(
      'Warum wurde der Weberaufstand von 1844 so bekannt?',
      'Zeitungen und Dichtung griffen das Thema breit auf',
      [
        'Er führte sofort zur Gründung eines Deutschen Reiches',
        'Er war der erste Streik in der Geschichte der Welt',
        'Die Weber eroberten dabei mehrere Großstädte',
      ],
      'Die Aufmerksamkeit der Öffentlichkeit machte den Aufstand zum Symbol.',
    ),
  ],
  [
    'heine',
    'Die Eisenbahn veränderte das Gefühl für Entfernungen. Heinrich Heine beschrieb dies 1843 in Paris.',
    quote(
      'Was meint Heine mit diesem Satz über die Eisenbahn?',
      'Durch die Eisenbahnen wird der Raum getötet, und es bleibt uns nur noch die Zeit übrig.',
      'Heinrich Heine, Lutetia, Artikel LVII, Paris, 5. Mai 1843',
      'Entfernungen schrumpfen, und nur die Fahrzeit zählt',
      ['Züge sind so gefährlich, dass alle zu Fuß gehen', 'Die Uhren werden durch die Bahnhöfe abgeschafft', 'Städte werden auf Karten gestrichen'],
      'Heine staunt darüber, wie die Technik die Wahrnehmung von Raum und Zeit verändert.',
    ),
    'heine',
  ],
  [
    'chancen',
    'Technik bringt Chancen und Risiken. Ein Urteil nennt beides. Es hilft auch zu fragen, wer den Nutzen hat und wer die Last trägt.',
    classify(
      'Chance oder Risiko?',
      ['Chance', 'Risiko'],
      [
        ['Waren werden schneller befördert', 0],
        ['Rauch schädigt Felder und Wälder', 1],
        ['Licht erlaubt Lesen und Vereinsabende nach Feierabend', 0],
        ['Ungeschützte Maschinen verletzen Menschen', 1],
        ['Nachrichten reisen rascher', 0],
        ['Handwerker verlieren ihr Einkommen', 1],
      ],
      'Dieselbe Technik kann nützen und schaden.',
    ),
  ],
  [
    'akteure',
    'Verschiedene Menschen reagierten verschieden auf neue Technik. Manche protestierten, andere suchten technische Lösungen.',
    match(
      'Ordne jede Reaktion zu.',
      [
        ['Ludditen', 'Zerstören Maschinen aus Sorge um die Arbeit'],
        ['Hüttenwerke bei Freiberg', 'Bauen einen sehr hohen Schornstein'],
        ['Schlesische Weber', 'Erheben sich 1844 gegen Not und niedrige Löhne'],
        ['Heinrich Heine', 'Beschreibt die neue Erfahrung von Raum und Zeit'],
      ],
      'Verbietet alle Maschinen in Europa',
      'Protest, technische Antwort und Beobachtung standen nebeneinander.',
    ),
  ],
  [
    'debatte',
    'In Zeitungen stritten Menschen über neue Anlagen. Argumente dafür und dagegen lassen sich trennen.',
    source({
      mode: 'text',
      question: 'Lies die Leserbriefe. Markiere Argumente für und gegen die neue Fabrik.',
      source: example('Leserbriefe in einem Stadtblatt', 1860),
      categories: ['Dafür', 'Dagegen'],
      segments: [
        { text: 'Die Fabrik bringt hundert Stellen in unsere Stadt.', category: 'Dafür' },
        { text: 'Der Rauch wird unsere Gärten verderben.', category: 'Dagegen' },
        { text: 'Unsere Brunnen könnten vergiftet werden.', category: 'Dagegen' },
        { text: 'Die Steuern aus dem Werk helfen beim Straßenbau.', category: 'Dafür' },
        { text: 'Die Redaktion dankt für die Zuschriften.' },
      ],
      solution: 'Dafür: Stellen, Steuern. Dagegen: Rauch, Brunnen.',
      explanation: 'Wirtschaftlicher Nutzen und Belastung der Umwelt standen gegeneinander.',
    }),
  ],
  [
    'ursache',
    'Technik wirkt auf Umwelt und Gesundheit. Manche Folgen zeigen sich erst später. Oft waren zuerst die Menschen in der Nachbarschaft betroffen.',
    cause(
      'Verbinde jede Technik mit ihrer Folge.',
      [
        ['Erze werden in Hütten geschmolzen', 'Schädlicher Rauch zieht über das Land'],
        ['Fabriken leiten Abwässer ein', 'Fische in Flüssen sterben'],
        ['Dampfmaschinen verbrennen viel Kohle', 'Ruß legt sich auf die Städte'],
        ['Schnelle Züge fahren auf festen Schienen', 'Reisezeiten sinken stark'],
      ],
      'Jede Technik hat Wirkungen, die man benennen und prüfen kann.',
    ),
  ],
  [
    'taler-jahr',
    'Wer Schäden verursacht, ist nicht immer der, der sie bezahlt. In Sachsen übernahm zeitweise der Staat Entschädigungen für Schäden durch Hüttenrauch.',
    () =>
      textTask({
        question: 'Rund 137 000 Taler Entschädigung wurden in 13 Jahren gezahlt. Wie viele Taler waren das im Durchschnitt pro Jahr? Runde auf ganze Tausend.',
        accepted: ['11000', '11 000', '11.000', '11000 Taler', '11 000 Taler', '11.000 Taler'],
        solution: '11 000 Taler',
        explanation: '137 000 : 13 ≈ 10 538, gerundet 11 000 Taler pro Jahr.',
      }),
  ],
  [
    'urteil',
    'Ein Urteil über Technik berücksichtigt Nutzen, Schäden und die Frage, wen sie treffen. Zeitgenossen urteilten sehr verschieden.',
    multi(
      'Welche Fragen helfen bei der Bewertung einer Technik? Wähle alle zutreffenden.',
      ['Wer hat den Nutzen, wer trägt die Schäden?', 'Lassen sich Schäden verringern?', 'Welche Folgen zeigen sich erst später?'],
      ['Ist die Technik die neueste auf dem Markt?', 'Wurde sie in einem berühmten Land erfunden?', 'Sieht die neue Anlage modern aus?'],
      'Nutzen, Schäden, Verteilung und Zeit sind sachliche Maßstäbe.',
    ),
  ],
  [
    'beleg',
    'Behauptungen über Technikfolgen brauchen Belege. Beobachtungen sind nicht schon Beweise für Ursachen.',
    source({
      mode: 'evidence',
      question: 'Welche Sätze belegen die Aussage? Markiere sie.',
      statement: 'Der Rauch der Hütte schadete den Höfen in der Umgebung.',
      source: example('Eingabe eines Bauern an die Behörde', 1858),
      segments: [
        { text: 'Seit die Hütte mehr schmilzt, verdorrt der Klee auf den Feldern.', evidence: true },
        { text: 'Mein Sohn heiratet im Herbst.' },
        { text: 'Zwei meiner Kühe husten, sie weiden nahe dem Schornstein.', evidence: true },
        { text: 'Der Weg zum Markt ist schlecht.' },
      ],
      solution: 'Sätze 1 und 3',
      explanation: 'Schäden an Pflanzen und Tieren nahe der Hütte stützen die Aussage, ohne sie allein zu beweisen.',
    }),
  ],
  [
    'heute',
    'Auch heute diskutieren Menschen über neue Technik. Die Fragen ähneln denen von damals.',
    classify(
      'Stammt das Streitthema aus dem 19. Jahrhundert oder aus unserer Zeit?',
      ['19. Jahrhundert', 'Unsere Zeit'],
      [
        ['Weber fürchten um ihr Einkommen durch Maschinen', 0],
        ['Klagen über Rauch aus Erzhütten', 0],
        ['Datenschutz im Internet', 1],
        ['Regeln für künstliche Intelligenz', 1],
      ],
      'Die Themen wechseln, die Frage nach Nutzen und Schaden bleibt.',
    ),
  ],
  [
    'folgenbereiche',
    'Die Folgen neuer Technik zeigten sich in verschiedenen Bereichen. Eine Gliederung hilft beim Überblick.',
    classify(
      'Welchen Bereich betrifft die Folge vor allem?',
      ['Umwelt', 'Arbeit', 'Raum und Zeit'],
      [
        ['Rauch schädigt Getreide auf den Feldern', 0],
        ['Abwässer verschmutzen den Fluss', 0],
        ['Handweber finden keine Käufer mehr', 1],
        ['Maschinen ersetzen geübte Handgriffe', 1],
        ['Ferne Städte scheinen näher zu rücken', 2],
        ['Fahrpläne takten das Reisen', 2],
      ],
      'Technik verändert Natur, Erwerb und Wahrnehmung.',
    ),
  ],
])

export const GESCHICHTE_K8_P2_GENERATORS: Record<string, Topic['generate']> = {
  'ge-k8-lb2-industrialisierung__neu': UEBERBLICK,
  'ge-k8-lb2-vorindustrie': VORINDUSTRIE,
  'ge-k8-lb2-england__neu': ENGLAND,
  'ge-k8-lb2-deutschland__neu': DEUTSCHLAND,
  'ge-k8-lb2-folgen__neu': FOLGEN,
  'ge-k8-lb2-soziale-frage': SOZIALE_FRAGE,
  'ge-k8-lb3-kinderarbeit__neu': KINDERARBEIT,
  'ge-k8-lb3-schutzgesetze': SCHUTZGESETZE,
  'ge-k8-lb3-schule': SCHULE,
  'ge-k8-lbw-alltag-industrie': ALLTAG,
  'ge-k8-lbw-migration': MIGRATION,
  'ge-k8-lbw-technikfolgen': TECHNIK,
}
