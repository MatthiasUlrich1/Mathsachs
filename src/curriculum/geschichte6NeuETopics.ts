/**
 * Geschichte Klasse 6, LB2 „Herrschaft und Lebensformen im Mittelalter“ (Paket E): Neu-Kopien zu den
 * freigegebenen Themen Überblick bis Grundherrschaft. Die Originale bleiben unverändert.
 * Belege: docs/lehrplan-mapping/geschichte-belege-e.md.
 */
import type { Rng } from '../lib/rng'
import { bioFw, classifySlotsTask, matchTermsTask, shuffleChoices, sortChronologyTask } from './biologieHelpers'
import { constitutionTask, type ConstitutionTaskInput } from './constitutionTaskHelpers'
import { historyMapTask, type HistoryMapTaskInput } from './historyMapTaskHelpers'
import { sourceAnalysisTask, type SourceAnalysisTaskInput } from './sourceAnalysisTaskHelpers'
import { causeEffectTask, choicePickTask, multiSelectTask } from './taskHelpers'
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
    const dedupeKey = `ge:k6e:${name}:${key}`
    return { ...build(rng), dedupeKey, contentIds: [dedupeKey], fachwissen: fw(wissen, page) }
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

/** Vereinfachtes Lehnsschema (Lehrbuchmodell, kein Abbild jeder Gegend). */
const LEHEN_SCHEMA: ConstitutionTaskInput['scheme'] = {
  title: 'Lehnswesen (vereinfacht)',
  year: 'um 1100',
  boxes: [
    { id: 'koenig', label: 'König', row: 0, col: 0, span: 3 },
    { id: 'kron', label: 'Kronvasall', row: 1, col: 0, span: 3 },
    { id: 'unter', label: 'Untervasall', row: 2, col: 0, span: 3 },
  ],
  relations: [
    { from: 'koenig', to: 'kron', kind: 'gewaehrt' },
    { from: 'kron', to: 'koenig', kind: 'leistet' },
    { from: 'kron', to: 'unter', kind: 'gewaehrt' },
    { from: 'unter', to: 'kron', kind: 'leistet' },
  ],
}

// ---------------------------------------------------------------------------
// Mittelalter – Überblick: Epochengrenzen, Zusammenspiel Herrschaft, Land, Glaube
// ---------------------------------------------------------------------------
const MITTELALTER = topic('mittelalter', 'Mittelalter', [
  [
    'epochenspanne',
    'Historiker teilen die Geschichte in Epochen ein, um sie besser zu überblicken. Die Grenzen sind spätere Absprachen, kein Mensch merkte damals an einem Tag den Wechsel.',
    timeline({
      mode: 'span',
      question: 'Ziehe auf dem Zeitstrahl den Zeitraum auf, den man meist „Mittelalter“ nennt (grob gerundet).',
      axis: { min: 1, max: 2000, step: 50, tickStep: 500 },
      from: 500,
      to: 1500,
      tolerance: 2,
      solution: 'etwa 500 bis etwa 1500',
      explanation: 'Meist rechnet man von etwa 500 bis etwa 1500. Manche setzen den Anfang oder das Ende etwas anders.',
    }),
  ],
  [
    'ereignisse',
    'Das Mittelalter umfasst rund tausend Jahre. In dieser langen Zeit veränderten sich Herrschaft, Wirtschaft und Alltag stark.',
    timeline({
      mode: 'place',
      question: 'Lege die vier Ereignisse auf den Zeitstrahl.',
      axis: { min: 400, max: 1600, step: 10, tickStep: 200 },
      events: [
        { label: 'Ende des Weströmischen Reiches', year: 480, tolerance: 60 },
        { label: 'Karl der Große wird Kaiser', year: 800, tolerance: 60 },
        { label: 'Goldene Bulle regelt die Königswahl', year: 1360, tolerance: 60 },
        { label: 'Kolumbus erreicht Amerika', year: 1490, tolerance: 40 },
      ],
      solution: '476 Ende Westroms, 800 Kaiserkrönung, 1356 Goldene Bulle, 1492 Amerika',
      explanation: '476 endet das Weströmische Reich, 800 wird Karl Kaiser, 1356 folgt die Goldene Bulle, 1492 erreicht Kolumbus Amerika.',
    }),
  ],
  [
    'abschnitte',
    'Oft teilt man das Mittelalter in Früh-, Hoch- und Spätmittelalter. Jeder Abschnitt hat eigene Schwerpunkte, die Übergänge sind fließend.',
    classify(
      'Ordne jedes Geschehen dem Abschnitt des Mittelalters zu.',
      ['Frühmittelalter (etwa 500–1050)', 'Hochmittelalter (etwa 1050–1250)', 'Spätmittelalter (etwa 1250–1500)'],
      [
        ['Die Franken bilden unter den Merowingern ein Reich', 0],
        ['Bonifatius wirkt als Missionar', 0],
        ['Viele neue Städte und Dörfer entstehen durch Rodung', 1],
        ['Kaiser und Papst streiten um die Einsetzung der Bischöfe', 1],
        ['Die Pest trifft weite Teile Europas', 2],
        ['Die Goldene Bulle wird verkündet', 2],
      ],
      'Frankenreich und Bonifatius gehören ins Frühmittelalter, Landesausbau und Investiturstreit ins Hochmittelalter, Pest und Goldene Bulle ins Spätmittelalter.',
    ),
  ],
  [
    'dreistaende',
    'Gelehrte des Mittelalters beschrieben die Gesellschaft gern als geordnetes Ganzes. Solche Modelle zeigen, wie die Ordnung sein sollte, nicht immer wie sie war.',
    scheme({
      mode: 'classify',
      question: 'Modell der drei Stände: Welche Aufgabe hatte jede Gruppe nach diesem Modell?',
      scheme: {
        title: 'Menschen im Mittelalter',
        year: 'um 1025',
        boxes: [
          { id: 'bischof', label: 'Bischöfe', row: 0, col: 0 },
          { id: 'ritter', label: 'Ritter', row: 0, col: 2 },
          { id: 'bauern', label: 'Bauern', row: 1, col: 0, group: true },
          { id: 'moenche', label: 'Mönche', row: 1, col: 2, group: true },
          { id: 'grafen', label: 'Grafen', row: 2, col: 0 },
          { id: 'maegde', label: 'Mägde und|Knechte', row: 2, col: 2, group: true },
        ],
      },
      categories: ['beten', 'kämpfen', 'arbeiten'],
      answers: { bischof: 'beten', moenche: 'beten', ritter: 'kämpfen', grafen: 'kämpfen', bauern: 'arbeiten', maegde: 'arbeiten' },
      solution: 'beten: Bischöfe, Mönche; kämpfen: Ritter, Grafen; arbeiten: Bauern, Mägde und Knechte',
      explanation: 'Geistliche sollten beten, Adlige kämpfen und alle anderen auf dem Land arbeiten.',
    }),
  ],
  [
    'adalbero',
    'Bischof Adalbero von Laon schrieb um 1025 ein Gedicht an den französischen König Robert II. Darin beschreibt er, wie die Gesellschaft nach seiner Meinung geordnet ist.',
    source({
      mode: 'evidence',
      question: 'Tippe den Teil an, der zeigt: Adalbero rechnet mit Menschen, deren Aufgabe die Arbeit ist.',
      statement: 'Ein Teil der Menschen ist zum Arbeiten bestimmt.',
      source: { author: 'Adalbero von Laon', title: 'Gedicht an König Robert', year: 1025, reference: 'um 1025, eigene Übersetzung, gekürzt', kind: 'translation' },
      segments: [
        { text: 'Das Haus Gottes, das man für eines hält, ist also dreigeteilt:' },
        { text: 'die einen beten,' },
        { text: 'die anderen kämpfen,' },
        { text: 'und wieder andere arbeiten.', evidence: true },
      ],
      solution: '„und wieder andere arbeiten“',
      explanation: 'Adalbero nennt drei Aufgaben: beten, kämpfen, arbeiten. Für die Arbeit steht der letzte Teil.',
    }),
  ],
  [
    'quelle-urteil',
    'Eine Quelle stammt aus der untersuchten Zeit, eine Darstellung berichtet später darüber. In beiden können Tatsachen und Wertungen stehen.',
    source({
      mode: 'text',
      question: 'Ein Schulbuchtext über das Mittelalter: Welche Sätze nennen eine Tatsache, welche werten?',
      source: example('Über das Mittelalter', 2024),
      categories: ['Tatsache', 'Wertung'],
      segments: [
        { text: 'Im Jahr 800 wurde Karl der Große in Rom zum Kaiser gekrönt.', category: 'Tatsache' },
        { text: 'Das war die großartigste Zeit, die es je gab.', category: 'Wertung' },
        { text: 'Die meisten Menschen lebten auf dem Land.', category: 'Tatsache' },
        { text: 'Die Ritter waren leider nur grobe Kerle.', category: 'Wertung' },
        { text: 'Und nun zu unserem Thema.' },
      ],
      solution: 'Tatsachen: Sätze 1 und 3; Wertungen: Sätze 2 und 4',
      explanation: 'Krönung und Landleben lassen sich prüfen. „Großartigste“ und „leider nur grobe Kerle“ sind Urteile.',
    }),
  ],
  [
    'herrschaft-land-glaube',
    'Im Mittelalter hingen Herrschaft, Landbesitz und Kirche eng zusammen. Wer Land besaß, hatte meist auch Macht über Menschen.',
    cause(
      'Ordne jeder Ursache ihre Folge zu.',
      [
        ['Land ist die wichtigste Quelle für Reichtum', 'Wer Land vergibt, kann Gefolgsleute an sich binden'],
        ['Geistliche können lesen und schreiben', 'Herrscher holen sie als Berater und für Urkunden'],
        ['Herrscher verstehen ihr Amt als von Gott gegeben', 'Die Kirche salbt und krönt Könige'],
        ['Reisen sind langsam und mühsam', 'Der König zieht von Pfalz zu Pfalz'],
      ],
      'Land, Glaube und persönliche Anwesenheit trugen die Herrschaft zusammen.',
    ),
  ],
  [
    'dauerhaft',
    'Manche Einrichtungen aus dem Mittelalter wirken bis heute weiter. Andere sind verschwunden.',
    multi(
      'Was entstand im Mittelalter und gibt es in veränderter Form noch heute? Wähle zwei.',
      ['Universitäten mit Professoren und Studenten', 'Städte mit eigenem Rathaus'],
      ['Die Grundherrschaft mit Frondiensten', 'Die Wahl des Königs durch Kurfürsten', 'Ritterheere mit Lanzenreitern'],
      'Universitäten und Ratsstädte bestehen weiter. Frondienste, Kurfürstenwahl und Ritterheere sind verschwunden.',
    ),
  ],
  [
    'epochenbegriff',
    'Der Name „Mittelalter“ stammt nicht von den Menschen dieser Zeit. Er wurde erst später von Gelehrten geprägt, die auf diese Jahrhunderte zurückblickten und sie wenig schätzten.',
    mc(
      'Warum nannten spätere Gelehrte die Zeit zwischen Antike und Neuzeit das „mittlere“ Zeitalter?',
      'Sie lag für sie zwischen der Antike und ihrer Zeit',
      ['Die Menschen damals nannten sich selbst so', 'Damals lag die größte Macht in der Mitte Europas', 'Diese Zeit war weder besonders kurz noch lang'],
      'Die Gelehrten bewunderten die Antike. Die Zeit zwischen ihr und der eigenen Gegenwart nannten sie die mittlere.',
    ),
  ],
  [
    'mehrheit',
    'Burgen und Kathedralen prägen unser Bild vom Mittelalter. Sie erzählen aber nur von einem Teil der Menschen.',
    mc(
      'Wie lebten im Mittelalter die meisten Menschen?',
      'Als Bauernfamilien auf dem Land',
      ['Als Ritter in steinernen Burgen', 'Als Mönche und Nonnen im Kloster', 'Als Kaufleute in großen Städten'],
      'Die große Mehrheit waren Bauern. Ritter, Ordensleute und Stadtbewohner waren viel seltener.',
    ),
  ],
  [
    'quellenarten',
    'Über das Mittelalter wissen wir aus verschiedenen Zeugnissen. Jede Art verrät etwas anderes.',
    match(
      'Ordne jedem Zeugnis seine Art zu.',
      [
        ['Urkunde mit Siegel', 'Schriftquelle'],
        ['Mauerrest einer Burg', 'Sachquelle'],
        ['Gemalte Szene in einer alten Handschrift', 'Bildquelle'],
        ['Heutiger Roman über einen Ritter', 'Spätere Erzählung, keine Quelle der Zeit'],
      ],
      'Mündlicher Befehl ohne Aufzeichnung',
      'Urkunden sind Texte, Mauern sind Gegenstände, Miniaturen sind Bilder. Ein heutiger Roman stammt nicht aus der Zeit.',
    ),
  ],
  [
    'reisekoenig',
    'Die Könige des frühen und hohen Mittelalters hatten keine feste Hauptstadt. Pfalzen waren Stützpunkte mit Halle, Kapelle und Wirtschaftshof.',
    sort(
      'Ordne die Schritte, wie ein Reisekönig in einem Gebiet herrscht (vom Aufbruch bis zur Weiterreise).',
      ['Der König bricht mit seinem Gefolge auf', 'Er trifft in einer Pfalz ein', 'Er hält Hoftag und Gericht', 'Er zieht mit dem Hof weiter'],
      'Der König reiste an, hielt vor Ort Hof und Gericht und zog dann weiter.',
    ),
  ],
  [
    'quelle-darstellung',
    'Wer Geschichte erforscht, prüft, wann und von wem ein Text stammt. Erst dann lässt sich sagen, was er belegen kann.',
    classify(
      'Quelle aus dem Mittelalter oder spätere Darstellung?',
      ['Quelle', 'Spätere Darstellung'],
      [
        ['Eine Urkunde Kaiser Ottos I.', 0],
        ['Die Lebensbeschreibung Karls von seinem Zeitgenossen Einhard', 0],
        ['Ein heutiges Sachbuch über Burgen', 1],
        ['Ein Film über Robin Hood', 1],
      ],
      'Quellen stammen aus der Zeit selbst oder von Zeitzeugen. Sachbuch und Film sind viel später entstanden.',
    ),
  ],
  [
    'mitsprache',
    'Freiheit und Mitsprache waren im Mittelalter sehr ungleich verteilt. Stand und Geschlecht spielten dabei eine große Rolle.',
    mc(
      'Wer hatte bei der Wahl eines Königs im Reich mitzureden?',
      'Nur wenige mächtige Fürsten',
      ['Alle erwachsenen Männer und Frauen', 'Die Bauern jedes Dorfes gemeinsam', 'Niemand, weil es nie Wahlen gab'],
      'Den König wählten wenige Große, später die sieben Kurfürsten. Die meisten Menschen hatten keine Stimme.',
    ),
  ],
  [
    'antike-ende',
    'Der Übergang von der Antike zum Mittelalter dauerte lange. Vieles Römische wirkte weiter.',
    multi(
      'Was wirkte aus der römischen Antike im Mittelalter weiter? Wähle zwei.',
      ['Latein als Sprache der Gelehrten und der Kirche', 'Das Christentum mit Bischofssitzen in alten Römerstädten'],
      ['Die jährliche Wahl zweier Konsuln durch das Volk', 'Die Gladiatorenkämpfe als wichtigstes Fest', 'Der Glaube an die Götter Roms als Staatskult'],
      'Latein und die christliche Kirche verbanden Antike und Mittelalter.',
    ),
  ],
])

// ---------------------------------------------------------------------------
// Frankenreich: Aufstieg und Herrschaftspraxis bis 814
// ---------------------------------------------------------------------------
const FRANKENREICH = topic('frankenreich', 'Frankenreich', [
  [
    'aufstieg',
    'Die Franken waren zunächst eine von vielen Gruppen am Rhein. Über mehrere Generationen bauten ihre Herrscher ein Großreich auf.',
    timeline({
      mode: 'place',
      question: 'Lege die Schritte zum Frankenreich auf den Zeitstrahl.',
      axis: { min: 450, max: 850, step: 1, tickStep: 100 },
      events: [
        { label: 'Chlodwig wird König', year: 482, tolerance: 20 },
        { label: 'Karl Martell siegt bei Poitiers', year: 732, tolerance: 9 },
        { label: 'Pippin wird König', year: 751, tolerance: 9 },
        { label: 'Karl wird Kaiser', year: 800, tolerance: 15 },
      ],
      solution: 'um 482 Chlodwig, 732 Poitiers, 751 Pippin, 800 Karl Kaiser',
      explanation: 'Chlodwig herrscht seit etwa 482. Karl Martell siegt 732, sein Sohn Pippin wird 751 König, sein Enkel Karl 800 Kaiser.',
    }),
  ],
  [
    'dauer',
    'Karl wurde nach dem Tod seines Vaters zunächst zusammen mit seinem Bruder König. Er starb in Aachen.',
    timeline({
      mode: 'duration',
      question: 'Karl war von 768 bis 814 König. Wie viele Jahre waren das?',
      axis: { min: 700, max: 900, step: 1, tickStep: 50 },
      from: 768,
      to: 814,
      label: 'Herrschaft Karls',
      solution: '46 Jahre',
      explanation: '814 minus 768 sind 46 Jahre. Das ist eine sehr lange Regierungszeit.',
    }),
  ],
  [
    'goten',
    'In der Zeit der Völkerwanderung zogen Gruppen mit Familien und Kriegern durch das Römische Reich. Solche Gruppen veränderten ihre Zusammensetzung unterwegs.',
    map({
      mode: 'route',
      map: 'mittelmeer',
      question: 'Weg der Westgoten: erst der Sieg über Kaiser Valens (378), dann die Plünderung der alten Hauptstadt des Reiches (410), dann ein eigenes Reich in Südgallien (418). Tippe die Orte in dieser Reihenfolge an.',
      places: [
        { id: 'adrianopel', name: 'Adrianopel', lon: 26.56, lat: 41.68 },
        'rom',
        { id: 'toulouse', name: 'Toulouse', lon: 1.44, lat: 43.6 },
        'karthago',
        'alexandria',
      ],
      route: ['adrianopel', 'rom', 'toulouse'],
      solution: 'Adrianopel → Rom → Toulouse',
      explanation: '378 siegten die Goten bei Adrianopel, 410 plünderten sie Rom, 418 siedelten sie um Toulouse.',
    }),
  ],
  [
    'karte-karl',
    'Das Frankenreich wuchs in mehreren Schritten über drei Jahrhunderte. Die Karte zeigt die Erwerbungen nach Zeitabschnitten.',
    map({
      mode: 'select',
      map: 'frankenreich-481-814',
      question: 'Karl der Große eroberte das Reich der Langobarden und das Land der Sachsen. Tippe auf der Karte das Gebiet an, zu dem diese Eroberungen gehören.',
      targets: ['bis-814'],
      solution: 'das Gebiet mit Sachsen und dem Langobardenreich',
      explanation: 'Sachsen im Norden und das Langobardenreich in Italien bilden auf der Karte ein gemeinsames Gebiet: die Erwerbungen ab 768.',
    }),
  ],
  [
    'schreiben',
    'Einhard lebte an Karls Hof und schrieb nach dessen Tod eine Lebensbeschreibung. Er bewunderte den Herrscher sehr.',
    source({
      mode: 'evidence',
      question: 'Tippe den Teil an, der zeigt: Karl lernte das Schreiben nicht mehr richtig.',
      statement: 'Karl lernte das Schreiben nicht mehr richtig.',
      source: { author: 'Einhard', title: 'Leben Karls des Großen', year: 830, reference: 'Kapitel 25, um 830, eigene Übersetzung, gekürzt', kind: 'translation' },
      segments: [
        { text: 'Er versuchte auch zu schreiben.' },
        { text: 'Dazu hatte er Täfelchen und Heftchen unter den Kissen im Bett,' },
        { text: 'um in freien Stunden die Hand zu üben.' },
        { text: 'Doch die spät begonnene Mühe hatte wenig Erfolg.', evidence: true },
      ],
      solution: '„Doch die spät begonnene Mühe hatte wenig Erfolg.“',
      explanation: 'Einhard berichtet von Übungen und sagt zugleich, dass sie wenig Erfolg hatten.',
    }),
  ],
  [
    'kroenung',
    'Am Weihnachtstag 800 setzte Papst Leo III. in Rom Karl eine Krone auf. Ob Karl davon vorher wusste, ist bis heute umstritten.',
    source({
      mode: 'evidence',
      question: 'Tippe den Teil an, der zeigt: Nach Einhard kannte Karl den Plan des Papstes vorher nicht.',
      statement: 'Karl kannte den Plan des Papstes vorher nicht.',
      source: { author: 'Einhard', title: 'Leben Karls des Großen', year: 830, reference: 'Kapitel 28, um 830, eigene Übersetzung, gekürzt', kind: 'translation' },
      segments: [
        { text: 'Zuerst lehnte er den Titel so sehr ab,' },
        { text: 'dass er versicherte, er hätte die Kirche an jenem Tag nicht betreten,' },
        { text: 'obwohl es ein hohes Fest war,' },
        { text: 'wenn er die Absicht des Papstes vorher gekannt hätte.', evidence: true },
      ],
      solution: '„wenn er die Absicht des Papstes vorher gekannt hätte“',
      explanation: 'Der letzte Teil sagt, dass Karl die Absicht nicht kannte. Viele Forscher zweifeln daran.',
    }),
  ],
  [
    'recht',
    'Im Frankenreich galten für verschiedene Völker verschiedene Rechte. Vieles wurde nur mündlich weitergegeben.',
    source({
      mode: 'evidence',
      question: 'Tippe den Teil an, der zeigt, was Karl mit dem Recht vorhatte.',
      statement: 'Karl wollte das Recht verbessern.',
      source: { author: 'Einhard', title: 'Leben Karls des Großen', year: 830, reference: 'Kapitel 29, um 830, eigene Übersetzung, gekürzt', kind: 'translation' },
      segments: [
        { text: 'Als Kaiser bemerkte er, dass den Gesetzen seines Volkes viel fehlte.' },
        { text: 'Denn die Franken haben zwei Rechte,' },
        { text: 'die an vielen Stellen sehr verschieden sind.' },
        { text: 'Er dachte daran, das Fehlende zu ergänzen und die Unterschiede auszugleichen.', evidence: true },
      ],
      solution: '„Er dachte daran, das Fehlende zu ergänzen …“',
      explanation: 'Der letzte Satz nennt Karls Vorhaben. Die Sätze davor nennen den Anlass.',
    }),
  ],
  [
    'taten',
    'Ein großes Reich brauchte mehr als Siege. Herrscher mussten es auch ordnen und auf Gelehrte hören.',
    classify(
      'Ordne Karls Taten zu.',
      ['Eroberung', 'Verwaltung', 'Bildung'],
      [
        ['Er führt jahrzehntelang Krieg gegen die Sachsen', 0],
        ['Er erobert das Reich der Langobarden', 0],
        ['Er setzt Grafen ein und schickt Königsboten', 1],
        ['Er hält Reichsversammlungen ab', 1],
        ['Er holt Gelehrte wie Alkuin an den Hof', 2],
        ['Er fördert Schulen und saubere Abschriften', 2],
      ],
      'Kriege erweiterten das Reich, Amtsträger und Versammlungen ordneten es, Gelehrte und Schulen förderten die Bildung.',
    ),
  ],
  [
    'aemter',
    'Karl konnte nicht überall selbst sein. Er herrschte mit Helfern und schriftlichen Anordnungen.',
    match(
      'Ordne zu: Wie regierte Karl sein Reich?',
      [
        ['Graf', 'verwaltet einen Bezirk und hält dort Gericht'],
        ['Königsbote', 'prüft im Auftrag des Herrschers die Amtsträger'],
        ['Pfalz', 'Stützpunkt, an dem der Hof wohnt'],
        ['Kapitular', 'Anordnung des Herrschers, in Abschnitte gegliedert'],
      ],
      'Von allen Franken gewählte Regierung',
      'Grafen verwalteten, Königsboten kontrollierten, Pfalzen dienten dem Hof, Kapitularien gaben Regeln vor.',
    ),
  ],
  [
    'reihenfolge',
    'Die Macht der Franken ging von den Merowingern auf die Karolinger über. Die Karolinger waren zuerst Verwalter am Königshof.',
    sort(
      'Ordne vom frühesten zum spätesten Ereignis.',
      ['Chlodwig lässt sich taufen', 'Karl Martell siegt bei Poitiers', 'Pippin wird König', 'Karl herrscht allein', 'Karl wird Kaiser'],
      'Taufe Chlodwigs um 500, Poitiers 732, Königtum Pippins 751, Alleinherrschaft Karls 771, Kaiserkrönung 800.',
    ),
  ],
  [
    'ursachen',
    'Herrschaft beruhte auf Menschen, die dem Herrscher folgten. Er musste sie an sich binden und überwachen.',
    cause(
      'Ordne jeder Ursache ihre Folge zu.',
      [
        ['Grafen erhalten kein Geld als Gehalt', 'Der Herrscher belohnt sie mit Land und Rechten'],
        ['Königsboten reisen durch die Bezirke', 'Die Grafen werden kontrolliert'],
        ['Die Sachsen werden nach langem Krieg unterworfen', 'Ihr Land wird Teil des Reiches und christlich'],
        ['Der Papst braucht Schutz gegen seine Gegner', 'Er sucht ein enges Bündnis mit Karl'],
      ],
      'Land, Kontrolle, Krieg und Bündnis mit dem Papst prägten Karls Herrschaft.',
    ),
  ],
  [
    'aufsicht',
    'Das Reich Karls war sehr groß, und Nachrichten reisten langsam. Er brauchte deshalb Amtsträger, die in seinem Namen handelten.',
    scheme({
      mode: 'arrows',
      question: 'Zeichne ein, wie Karl sein Reich verwalten ließ: Wen ernennt er, wen entsendet er, wer überwacht wen?',
      scheme: {
        title: 'Verwaltung unter Karl (vereinfacht)',
        year: 'um 802',
        boxes: [
          { id: 'karl', label: 'Karl', row: 0, col: 1 },
          { id: 'bote', label: 'Königsbote', row: 1, col: 2 },
          { id: 'graf', label: 'Graf', row: 2, col: 0 },
        ],
        relations: [
          { from: 'karl', to: 'graf', kind: 'ernennt', missing: true },
          { from: 'karl', to: 'bote', kind: 'entsendet', missing: true },
          { from: 'bote', to: 'graf', kind: 'ueberwacht', missing: true },
        ],
      },
      kinds: ['ernennt', 'entsendet', 'ueberwacht'],
      solution: 'Karl ernennt den Grafen und entsendet den Königsboten; der Königsbote überwacht den Grafen',
      explanation: 'Grafen verwalteten vor Ort, Königsboten reisten im Auftrag Karls und prüften sie.',
    }),
  ],
  [
    'personen',
    'Über mehrere Jahrhunderte prägten einzelne Personen das Frankenreich. Nicht alle von ihnen waren Könige.',
    match(
      'Ordne jeder Person zu, was zu ihr passt.',
      [
        ['Karl Martell', 'Hausmeier, der bei Poitiers siegte'],
        ['Pippin', 'erster König aus der Familie der Karolinger'],
        ['Leo III.', 'Papst, der Karl die Kaiserkrone aufsetzte'],
        ['Einhard', 'Gelehrter, der Karls Leben beschrieb'],
      ],
      'Anführer der Sachsen gegen die Franken',
      'Karl Martell siegte 732, Pippin wurde 751 König, Leo III. krönte Karl 800, Einhard schrieb seine Lebensbeschreibung.',
    ),
  ],
  [
    'krongut',
    'Die Güter des Königs versorgten den reisenden Hof. Eine Verordnung Karls gibt Verwaltern genaue Anweisungen.',
    multi(
      'Was regelte Karls Verordnung über die Krongüter (Capitulare de villis)? Wähle zwei.',
      ['Welche Pflanzen in den Gärten wachsen sollen', 'Wie die Verwalter Vorräte und Einnahmen aufschreiben'],
      ['Wie das Reich nach Karls Tod geteilt wird', 'Welche Strafen ungetauften Sachsen drohen', 'Wer in Rom den neuen Papst wählen darf'],
      'Die Verordnung regelt die Wirtschaft der Krongüter, etwa Gartenpflanzen und Buchführung.',
    ),
  ],
  [
    'kaisertitel',
    'Zum Königstitel erhielt Karl am Weihnachtstag 800 einen zweiten, höheren Titel. Der Kaiser in Konstantinopel erkannte ihn erst 812 und nur eingeschränkt an.',
    mc(
      'Was war an der Krönung von 800 neu?',
      'Im Westen gab es wieder einen Kaiser',
      ['Zum ersten Mal wählte das Volk den Kaiser', 'Die Franken wurden erst jetzt Christen', 'Das Reich erhielt eine geschriebene Verfassung'],
      'Seit Jahrhunderten hatte es im Westen keinen Kaiser gegeben. Karls Titel erinnerte an Rom.',
    ),
  ],
  [
    'taufe',
    'Im eroberten Gallien lebten viele römisch geprägte Christen. Ihre Bischöfe hatten großen Einfluss.',
    mc(
      'Warum half Chlodwig seine katholische Taufe beim Regieren?',
      'Er teilte nun den Glauben vieler Untertanen',
      ['Er durfte nun ohne Heer Krieg führen', 'Er wurde damit sofort römischer Kaiser', 'Er musste keine Abgaben mehr einziehen'],
      'Mit der Taufe rückte Chlodwig den christlichen Romanen und ihren Bischöfen näher.',
    ),
  ],
])

// ---------------------------------------------------------------------------
// Reichsteilung und Staatenbildung (ab 814)
// ---------------------------------------------------------------------------
const REICHSBILDUNG = topic('reichsbildung', 'Vertrag von Verdun', [
  [
    'karte-teile',
    'Nach dem Tod Ludwigs des Frommen stritten seine Söhne um das Erbe. 843 einigten sie sich in Verdun.',
    map({
      mode: 'color',
      map: 'reichsteilung-843',
      question: 'Teilung von 843: Färbe die drei Teilreiche mit dem Namen ihres Herrschers ein.',
      categories: ['Karl der Kahle', 'Lothar I.', 'Ludwig der Deutsche'],
      answers: { 'Karl der Kahle': ['west'], 'Lothar I.': ['mitte'], 'Ludwig der Deutsche': ['ost'] },
      solution: 'Westen: Karl; Mitte: Lothar; Osten: Ludwig',
      explanation: 'Karl der Kahle erhielt den Westen, Lothar die Mitte mit Italien, Ludwig den Osten.',
    }),
  ],
  [
    'karte-kaiser',
    'Die drei Brüder erhielten ungleiche Teile. Der Älteste behielt eine besondere Würde.',
    map({
      mode: 'select',
      map: 'reichsteilung-843',
      question: 'Tippe das Teilreich an, dessen Herrscher 843 den Kaisertitel trug.',
      targets: ['mitte'],
      solution: 'das Mittelreich Lothars I.',
      explanation: 'Lothar I. war der Kaiser. Sein Mittelreich reichte von der Nordsee bis Italien.',
    }),
  ],
  [
    'zeitstrahl',
    'Die Aufteilung des Frankenreichs war mit 843 nicht abgeschlossen. Grenzen und Herrscher änderten sich noch oft.',
    timeline({
      mode: 'place',
      question: 'Lege die Ereignisse auf den Zeitstrahl.',
      axis: { min: 800, max: 1000, step: 1, tickStep: 50 },
      events: [
        { label: 'Vertrag von Verdun', year: 843, tolerance: 8 },
        { label: 'Teilung Lothringens in Meerssen', year: 870, tolerance: 10 },
        { label: 'Heinrich I. wird König', year: 919, tolerance: 10 },
        { label: 'Otto I. wird Kaiser', year: 962, tolerance: 10 },
      ],
      solution: '843, 870, 919, 962',
      explanation: '843 Verdun, 870 Meerssen, 919 Heinrich I., 962 Kaiserkrönung Ottos I.',
    }),
  ],
  [
    'dauer',
    'Zwischen der Teilung und der Kaiserkrönung Ottos liegen mehrere Herrschergenerationen. Im Osten kam eine neue Familie an die Macht.',
    timeline({
      mode: 'duration',
      question: 'Wie viele Jahre liegen zwischen dem Vertrag von Verdun (843) und Ottos Kaiserkrönung (962)?',
      axis: { min: 800, max: 1000, step: 1, tickStep: 50 },
      from: 843,
      to: 962,
      solution: '119 Jahre',
      explanation: '962 minus 843 sind 119 Jahre.',
    }),
  ],
  [
    'weg',
    'Nach 814 ging es um die Frage, wie das Erbe Karls verteilt wird. Die Antwort fanden die Herrscher erst nach Kämpfen.',
    sort(
      'Ordne vom frühesten zum spätesten Ereignis.',
      ['Ludwig der Fromme stirbt', 'Karl und Ludwig schwören in Straßburg', 'Vertrag von Verdun', 'Lothringen wird geteilt', 'Ein Sachse wird König im Ostreich'],
      '840 Tod Ludwigs, 842 Straßburger Eide, 843 Verdun, 870 Meerssen, 919 Heinrich I.',
    ),
  ],
  [
    'eide',
    '842 schworen Ludwig und Karl vor ihren Heeren, zusammenzuhalten. Der Geschichtsschreiber Nithard hat die Eide aufgeschrieben.',
    source({
      mode: 'evidence',
      question: 'Tippe den Teil an, der zeigt, gegen wen sich das Bündnis richtet.',
      statement: 'Das Bündnis richtet sich gegen Lothar.',
      source: { author: 'Nithard', title: 'Geschichtswerk, Buch III (Eid Ludwigs)', year: 842, reference: 'Buch III, Kapitel 5, eigene Übersetzung, gekürzt', kind: 'translation' },
      segments: [
        { text: 'Aus Liebe zu Gott und zum gemeinsamen Heil des christlichen Volkes und zu unserem eigenen' },
        { text: 'werde ich von diesem Tag an meinem Bruder Karl beistehen.' },
        { text: 'Und mit Lothar werde ich nie eine Abmachung treffen, die meinem Bruder Karl schadet.', evidence: true },
      ],
      solution: 'der Teil über Lothar',
      explanation: 'Ludwig verspricht, keine Abmachung mit Lothar gegen Karl zu treffen.',
    }),
  ],
  [
    'urteil',
    'Oft heißt es, 843 seien Frankreich und Deutschland entstanden. Historiker sehen darin eine spätere Vereinfachung.',
    source({
      mode: 'text',
      question: 'Ein Text über den Vertrag von Verdun: Was ist eine Tatsache, was eine spätere Deutung?',
      source: example('Über die Teilung von 843', 2024),
      categories: ['Tatsache', 'Deutung'],
      segments: [
        { text: '843 teilten drei Brüder das Frankenreich unter sich auf.', category: 'Tatsache' },
        { text: 'Damit war die Geburtsstunde zweier Völker gekommen.', category: 'Deutung' },
        { text: 'Lothar behielt den Kaisertitel.', category: 'Tatsache' },
        { text: 'Von da an waren Ost und West für immer Feinde.', category: 'Deutung' },
        { text: 'Hier folgt eine Karte.' },
      ],
      solution: 'Tatsachen: Sätze 1 und 3; Deutungen: Sätze 2 und 4',
      explanation: 'Teilung und Kaisertitel sind belegt. „Geburtsstunde“ und „für immer Feinde“ deuten im Nachhinein.',
    }),
  ],
  [
    'sprachen',
    'Im Westen des Frankenreichs sprachen viele Menschen eine aus dem Latein entstandene Sprache. Im Osten sprach man germanische Dialekte.',
    mc(
      'Warum schwor Ludwig 842 in der Sprache aus dem Westen?',
      'Damit Karls Gefolgsleute ihn verstanden',
      ['Weil er seine eigene Sprache nie gelernt hatte', 'Weil er Karl damit sein Reich übergab', 'Weil der Papst diese Sprache verlangt hatte'],
      'Jeder Bruder schwor in der Sprache des anderen Heeres. So wussten die Krieger, was versprochen wurde.',
    ),
  ],
  [
    'west-ost',
    'Aus den Teilreichen im Westen und Osten entwickelten sich eigene Königreiche. Dort herrschten bald verschiedene Familien.',
    classify(
      'Westfrankenreich oder Ostfrankenreich?',
      ['Westfrankenreich', 'Ostfrankenreich'],
      [
        ['Hugo Capet wird 987 König', 0],
        ['Paris wird Kern der Königsmacht', 0],
        ['Konrad I. wird 911 gewählt', 1],
        ['Heinrich I. aus Sachsen wird 919 König', 1],
        ['Otto I. besiegt 955 die Ungarn', 1],
        ['Aus diesem Reich entsteht vor allem Frankreich', 0],
      ],
      'Im Westen folgten auf die Karolinger die Kapetinger, im Osten Konrad I. und dann die Ottonen.',
    ),
  ],
  [
    'personen',
    'Mehrere Herrscher prägten die Zeit nach Karl. Manche Namen ähneln sich. Beinamen helfen, die Herrscher auseinanderzuhalten.',
    match(
      'Ordne jeder Person zu, was zu ihr passt.',
      [
        ['Karl der Kahle', 'erhielt 843 den Westen'],
        ['Ludwig der Deutsche', 'erhielt 843 den Osten'],
        ['Lothar I.', 'erhielt die Mitte und war Kaiser'],
        ['Otto I.', 'siegte auf dem Lechfeld und wurde 962 Kaiser'],
      ],
      'gründete als Erster das Reich der Franken',
      'Die drei Brüder teilten 843 das Reich, Otto I. herrschte rund ein Jahrhundert später.',
    ),
  ],
  [
    'ursachen',
    'Starb eine Herrscherfamilie aus, mussten die Großen neu entscheiden. Auch Streit unter Erben veränderte die Reiche.',
    cause(
      'Ordne jeder Ursache ihre Folge zu.',
      [
        ['Die Söhne Ludwigs des Frommen streiten um das Erbe', 'Sie schließen nach Kämpfen den Vertrag von Verdun'],
        ['Lothar I. teilt sein Reich unter drei Söhne auf', 'Das Mittelreich zerfällt in neue Teile'],
        ['911 stirbt im Osten der letzte Karolingerkönig', 'Die Großen wählen Konrad I. zum König'],
        ['987 stirbt im Westen der letzte Karolingerkönig', 'Hugo Capet wird König'],
      ],
      'Erbstreit und das Ende der Karolinger führten zu neuen Herrschern und Reichen.',
    ),
  ],
  [
    'entstehung',
    '843 einigten sich die drei Brüder nach jahrelangem Streit in Verdun. Jeder erhielt Gebiete mit Königsgütern, von deren Erträgen er herrschen konnte.',
    multi(
      'Was stimmt über die Teilung von 843? Wähle zwei.',
      ['Ein Reich wurde innerhalb einer Familie geteilt', 'Frankreich und Deutschland bildeten sich erst langsam'],
      ['Die Bewohner stimmten über die neuen Grenzen ab', 'Die heutigen Staatsgrenzen wurden festgelegt', 'Jedes Teilreich erhielt eine geschriebene Verfassung'],
      'Verdun war eine Erbteilung. Eigene Staaten entstanden über lange Zeit.',
    ),
  ],
  [
    'familien',
    'Lange kamen die Könige in den fränkischen Reichen aus einer einzigen Familie. Starb sie in einem Reich aus, begann dort etwas Neues.',
    classify(
      'War der Herrscher ein Karolinger, also aus der Familie Karls des Großen?',
      ['Karolinger', 'kein Karolinger'],
      [
        ['Karl der Kahle', 0],
        ['Ludwig der Deutsche', 0],
        ['Lothar I.', 0],
        ['Konrad I.', 1],
        ['Heinrich I.', 1],
        ['Hugo Capet', 1],
      ],
      'Die drei Brüder von 843 waren Enkel Karls. Konrad I., Heinrich I. und Hugo Capet kamen aus anderen Familien.',
    ),
  ],
  [
    'ostreich',
    'Im Ostreich entschieden die Großen mit, wer König wurde. Ein König musste sich außerdem im Kampf bewähren.',
    sort(
      'Der Weg zum neuen Kaisertum: Ordne vom frühesten zum spätesten Ereignis.',
      ['Konrad I. wird zum König gewählt', 'Heinrich I. aus Sachsen wird König', 'Otto I. siegt auf dem Lechfeld', 'Otto I. wird in Rom Kaiser'],
      '911 Konrad I., 919 Heinrich I., 955 Lechfeld, 962 Kaiserkrönung.',
    ),
  ],
  [
    'lechfeld',
    'Vor seiner Kaiserkrönung musste Otto I. seine Herrschaft gegen Aufstände und Angriffe von außen behaupten. Ein erfolgreicher Heerführer galt als von Gott begünstigt.',
    mc(
      'Was stärkte Ottos I. Ansehen vor seiner Kaiserkrönung besonders?',
      'Sein Sieg über die Ungarn im Jahr 955',
      ['Seine Wahl durch alle Bauern des Reiches', 'Die Eroberung der Stadt Konstantinopel', 'Der Abschluss des Vertrags von Verdun'],
      'Mit dem Sieg auf dem Lechfeld endeten die großen Ungarneinfälle.',
    ),
  ],
])

// ---------------------------------------------------------------------------
// Missionierung: Wege und Methoden, Zwang
// ---------------------------------------------------------------------------
const MISSIONIERUNG = topic('missionierung', 'Christianisierung', [
  [
    'route',
    'Bonifatius stammte aus England und wirkte als Missionar im Frankenreich und bei seinen Nachbarn. Dabei stützte er sich auf Papst und Herrscher.',
    map({
      mode: 'route',
      map: 'mitteleuropa',
      question: 'Bonifatius: Zuerst fällt er bei Geismar (nahe Fritzlar) die Donareiche, später gründet sein Schüler in Fulda ein Kloster, am Ende stirbt er in Friesland. Tippe die Orte in dieser Reihenfolge an.',
      places: ['fritzlar', 'fulda', { id: 'dokkum', name: 'Dokkum', lon: 6.0, lat: 53.32 }, 'trier', 'augsburg'],
      route: ['fritzlar', 'fulda', 'dokkum'],
      solution: 'Fritzlar → Fulda → Dokkum',
      explanation: 'Die Eiche fiel um 723, Fulda wurde 744 gegründet, 754 wurde Bonifatius bei Dokkum getötet.',
    }),
  ],
  [
    'zeitstrahl',
    'Das Christentum breitete sich in Mitteleuropa über viele Jahrhunderte aus. Jede Generation erreichte neue Gebiete.',
    timeline({
      mode: 'place',
      question: 'Lege die Ereignisse auf den Zeitstrahl.',
      axis: { min: 400, max: 1000, step: 1, tickStep: 100 },
      events: [
        { label: 'Taufe des Frankenkönigs Chlodwig', year: 498, tolerance: 25 },
        { label: 'Bonifatius fällt die Donareiche', year: 723, tolerance: 20 },
        { label: 'Taufe des Sachsen Widukind', year: 785, tolerance: 20 },
        { label: 'Gründung des Bistums Meißen', year: 968, tolerance: 25 },
      ],
      solution: 'um 500 Chlodwig, um 723 Donareiche, 785 Widukind, 968 Meißen',
      explanation: 'Chlodwig wurde um 500 getauft, die Eiche fiel um 723, Widukind wurde 785 getauft, Meißen 968 Bistum.',
    }),
  ],
  [
    'wirken',
    'Bonifatius erhielt 719 in Rom den Auftrag zur Mission. Er starb 754 in Friesland.',
    timeline({
      mode: 'duration',
      question: 'Wie viele Jahre liegen zwischen dem Auftrag des Papstes (719) und dem Tod des Bonifatius (754)?',
      axis: { min: 650, max: 850, step: 1, tickStep: 50 },
      from: 719,
      to: 754,
      solution: '35 Jahre',
      explanation: '754 minus 719 sind 35 Jahre.',
    }),
  ],
  [
    'gesetz',
    'Während der Sachsenkriege erließ Karl harte Bestimmungen für die Unterworfenen. Sie betrafen auch den Glauben.',
    source({
      mode: 'evidence',
      question: 'Tippe den Teil an, der zeigt, womit Ungetauften gedroht wurde.',
      statement: 'Wer die Taufe verweigerte, dem drohte der Tod.',
      source: { author: 'Karl der Große', title: 'Bestimmungen für das Gebiet der Sachsen, Artikel 8', year: 782, reference: 'um 782 (Datierung umstritten), eigene Übersetzung, gekürzt', kind: 'translation' },
      segments: [
        { text: 'Wenn künftig jemand im Volk der Sachsen' },
        { text: 'sich ungetauft verbergen will' },
        { text: 'und es verschmäht, zur Taufe zu kommen,' },
        { text: 'und Heide bleiben will,' },
        { text: 'soll er mit dem Tod bestraft werden.', evidence: true },
      ],
      solution: '„soll er mit dem Tod bestraft werden“',
      explanation: 'Das Gesetz droht denen mit dem Tod, die sich der Taufe entziehen.',
    }),
  ],
  [
    'gregor',
    'Papst Gregor der Große schickte 601 Ratschläge für die Mission in England. Der Gelehrte Beda hat den Brief überliefert.',
    source({
      mode: 'evidence',
      question: 'Tippe den Teil an, der den Zweck des Ratschlags nennt.',
      statement: 'Die Menschen sollen weiter an die vertrauten Orte kommen.',
      source: { author: 'Papst Gregor I.', title: 'Brief an Abt Mellitus', year: 601, reference: 'bei Beda, Kirchengeschichte I,30, eigene Übersetzung, stark gekürzt', kind: 'translation' },
      segments: [
        { text: 'Die Tempel der Götter soll man bei diesem Volk nicht zerstören,' },
        { text: 'sondern nur die Götterbilder darin.' },
        { text: 'Man soll Weihwasser versprengen und Altäre errichten,' },
        { text: 'damit das Volk an die gewohnten Orte kommt.', evidence: true },
      ],
      solution: '„damit das Volk an die gewohnten Orte kommt“',
      explanation: 'Gregor wollte an Gewohnheiten anknüpfen. Das ist ein anderer Weg als Zwang mit Todesstrafen.',
    }),
  ],
  [
    'urteil',
    'Berichte über Missionare wurden oft von ihren Anhängern geschrieben. Man muss prüfen, was sie zeigen wollen.',
    source({
      mode: 'text',
      question: 'Ein Text über die Mission: Was ist eine Tatsache, was eine Wertung?',
      source: example('Über die Mission', 2024),
      categories: ['Tatsache', 'Wertung'],
      segments: [
        { text: 'Bonifatius ließ eine dem Gott Donar geweihte Eiche fällen.', category: 'Tatsache' },
        { text: 'Das war eine wunderbar mutige Tat.', category: 'Wertung' },
        { text: 'Im Jahr 744 wurde das Kloster Fulda gegründet.', category: 'Tatsache' },
        { text: 'Die alten Bräuche waren doch bloß dummer Aberglaube.', category: 'Wertung' },
        { text: 'Lest nun weiter.' },
      ],
      solution: 'Tatsachen: Sätze 1 und 3; Wertungen: Sätze 2 und 4',
      explanation: 'Fällung und Klostergründung sind überliefert. „Wunderbar mutig“ und „dummer Aberglaube“ sind Urteile.',
    }),
  ],
  [
    'wege',
    'Missionare und Herrscher nutzten ganz verschiedene Wege. Manche warben, andere drohten.',
    classify(
      'Überzeugen oder zwingen?',
      ['Überzeugen', 'Zwingen'],
      [
        ['Ein Wanderprediger erklärt den neuen Glauben', 0],
        ['Mönche unterrichten und helfen Kranken', 0],
        ['Ein altes Fest erhält eine christliche Deutung', 0],
        ['Taufverweigerern droht der Tod', 1],
        ['Krieger zerstören ein Heiligtum', 1],
        ['Ein Gesetz befiehlt Abgaben an die Kirche', 1],
      ],
      'Predigt, Vorbild und Anknüpfen werben. Drohung, Zerstörung und Befehl erzwingen.',
    ),
  ],
  [
    'personen',
    'Die Mission hatte viele Beteiligte. Missionare, Könige und Unterworfene erlebten sie sehr verschieden.',
    match(
      'Ordne jeder Person zu, was zu ihr passt.',
      [
        ['Chlodwig', 'Frankenkönig, der sich taufen ließ'],
        ['Bonifatius', 'Missionar aus England, gründete Bistümer'],
        ['Widukind', 'Anführer der Sachsen, 785 getauft'],
        ['Kyrill und Method', 'Missionare bei den Slawen'],
      ],
      'Römischer Kaiser, der Christen verfolgen ließ',
      'Chlodwig und Widukind ließen sich taufen, Bonifatius und die Brüder Kyrill und Method wirkten als Missionare.',
    ),
  ],
  [
    'sachsen',
    'Die Kriege Karls gegen die Sachsen dauerten mit Unterbrechungen über dreißig Jahre. Krieg und Mission waren dabei eng verbunden.',
    sort(
      'Ordne vom frühesten zum spätesten Ereignis.',
      ['Karls Heer zerstört die Irminsul, ein Heiligtum der Sachsen', 'Aufstand der Sachsen und blutige Vergeltung bei Verden', 'Widukind lässt sich taufen', 'Die Sachsenkriege enden'],
      '772 Irminsul, 782 Verden, 785 Taufe Widukinds, 804 Ende der Kriege.',
    ),
  ],
  [
    'folgen',
    'Mission veränderte mehr als den Glauben. Sie brachte neue Einrichtungen und Kenntnisse.',
    cause(
      'Ordne jeder Ursache ihre Folge zu.',
      [
        ['Ein König lässt sich taufen', 'Viele Gefolgsleute folgen seinem Beispiel'],
        ['Die gefällte Eiche bleibt ungerächt', 'Zuschauer zweifeln an der Macht Donars'],
        ['Bischofssitze werden eingerichtet', 'Die Kirche erhält eine feste Ordnung'],
        ['Mönche schreiben Bücher ab', 'Wissen wird bewahrt und weitergegeben'],
      ],
      'Vorbild, Zeichen, Ordnung und Schrift halfen, den Glauben zu verankern.',
    ),
  ],
  [
    'herrscher',
    'Herrscher und Kirche konnten einander nützen. Das Christentum brachte Schrift und Verwaltung mit.',
    multi(
      'Warum förderten Herrscher die Mission? Wähle zwei.',
      ['Ein gemeinsamer Glaube verband die Untertanen', 'Die Kirche stützte ihre Herrschaft'],
      ['Getaufte mussten nie wieder Abgaben zahlen', 'Die Missionare wählten den König allein', 'Christen durften keine Waffen mehr herstellen'],
      'Glaube und Kirche halfen, unterschiedliche Gebiete zusammenzuhalten und Herrschaft zu begründen.',
    ),
  ],
  [
    'wer-wo',
    'Missionare kamen aus verschiedenen Ländern und Kirchen. Sie wirkten in verschiedenen Teilen Europas.',
    classify(
      'Bonifatius oder die Brüder Kyrill und Method?',
      ['Bonifatius', 'Kyrill und Method'],
      [
        ['Herkunft: England', 0],
        ['719: Auftrag des Papstes in Rom', 0],
        ['Tod bei Dokkum in Friesland', 0],
        ['Herkunft: die Stadt Thessaloniki', 1],
        ['Wirken bei den Slawen im 9. Jahrhundert', 1],
        ['eine Schrift für slawische Texte', 1],
      ],
      'Bonifatius kam aus England und wirkte im Frankenreich und bei seinen Nachbarn. Die Brüder aus Thessaloniki wandten sich an Slawen.',
    ),
  ],
  [
    'kirchenwoerter',
    'Mit dem neuen Glauben entstanden Einrichtungen, die bis heute bestehen. Ihre Namen begegnen dir oft in der Geschichte.',
    match(
      'Ordne Begriff und Erklärung.',
      [
        ['Taufe', 'Aufnahme in die Gemeinschaft der Christen'],
        ['Bistum', 'Gebiet, das ein Bischof leitet'],
        ['Kloster', 'Ort, an dem Mönche oder Nonnen gemeinsam leben'],
        ['Mission', 'Verbreitung des eigenen Glaubens bei anderen'],
      ],
      'Reise zu einem heiligen Ort',
      'Taufe nimmt auf, das Bistum ordnet ein Gebiet, im Kloster lebt eine Gemeinschaft, Mission verbreitet den Glauben.',
    ),
  ],
  [
    'willibald',
    'Über die Donareiche berichtet vor allem der Priester Willibald aus Mainz. Er verfasste wenige Jahre nach dem Tod des Bonifatius dessen Lebensbeschreibung.',
    mc(
      'Warum muss man Willibalds Bericht kritisch lesen?',
      'Er will Bonifatius als Heiligen zeigen',
      ['Er schrieb erst viele Jahrhunderte später', 'Er war selbst ein Anhänger des Donar', 'Er hat von Bonifatius nie etwas gehört'],
      'Eine Heiligenbeschreibung will ein Vorbild zeigen. Deshalb kann sie Ereignisse ausschmücken.',
    ),
  ],
  [
    'widukind',
    'Widukind war jahrelang ein wichtiger Gegner Karls. Bei seiner Taufe stand der fränkische König ihm als Pate zur Seite.',
    mc(
      'Was bedeutete Widukinds Taufe für den Sachsenkrieg?',
      'Ein führender Gegner gab den Widerstand auf',
      ['Die Franken zogen sich aus Sachsen zurück', 'Der Papst übernahm die Herrschaft in Sachsen', 'Der Krieg begann erst mit diesem Tag'],
      'Mit der Taufe erkannte Widukind Karls Herrschaft an. Die Kämpfe gingen dennoch zeitweise weiter.',
    ),
  ],
])

// ---------------------------------------------------------------------------
// Ostkolonisation (Ostsiedlung): Siedlungsbewegung in Mitteleuropa insgesamt
// ---------------------------------------------------------------------------
const OSTKOLONISATION = topic('ostkolonisation', 'Ostsiedlung', [
  [
    'dorfplan',
    'Neue Dörfer wurden oft planmäßig angelegt. In bewaldeten Gegenden lagen die Höfe häufig aufgereiht in einem Tal.',
    match(
      'Waldhufendorf: Ordne jedem Teil seine Aufgabe zu.',
      [
        ['Hofstelle', 'Platz für Wohnhaus, Stall und Scheune'],
        ['Ackerstreifen (Hufe)', 'langes Feld, das gleich am Hof beginnt'],
        ['Bach im Tal', 'liefert Wasser für Mensch und Vieh'],
        ['Wald am Ende der Streifen', 'bietet Holz und kann noch gerodet werden'],
      ],
      'Hafen für große Handelsschiffe',
      'Hof, Feld, Wasser und Wald lagen bei dieser Dorfform hintereinander.',
    ),
  ],
  [
    'werbung',
    'Landesherren brauchten Menschen, um ihr Land zu bebauen. Der Priester Helmold von Bosau erzählt im 12. Jahrhundert, wie Graf Adolf II. Siedler nach Holstein rief.',
    source({
      mode: 'evidence',
      question: 'Tippe den Teil an, der zeigt: Gerufen werden Menschen, denen Land fehlt.',
      statement: 'Gerufen werden Menschen, die zu wenig Land haben.',
      source: { author: 'Helmold von Bosau', title: 'Slawenchronik, Buch I', year: 1170, reference: 'Kapitel 57, um 1170, eigene Übertragung, gekürzt', kind: 'translation' },
      segments: [
        { text: 'Der Graf sandte Boten nach Flandern, Holland, Utrecht, Westfalen und Friesland:' },
        { text: 'Wer nicht genug Land habe,', evidence: true },
        { text: 'solle mit seiner Familie kommen.' },
        { text: 'Er werde sehr gutes und weites Land erhalten.' },
      ],
      solution: '„Wer nicht genug Land habe“',
      explanation: 'Der Aufruf richtet sich an Menschen, denen in der Heimat Land fehlt.',
    }),
  ],
  [
    'versprechen',
    'Die Werbung um Siedler stellte Vorteile heraus. Ob alles so eintraf, ist eine andere Frage.',
    source({
      mode: 'evidence',
      question: 'Tippe die zwei Teile an, die Versprechen über das neue Land enthalten.',
      statement: 'Das neue Land wird als besonders gut angepriesen.',
      source: example('Aufruf eines Werbers an einem Marktplatz', 1150),
      segments: [
        { text: 'Hört, ihr Leute aus den engen Dörfern!' },
        { text: 'Im Osten wartet fruchtbarer Boden auf euch.', evidence: true },
        { text: 'Die Flüsse dort sind voller Fische.', evidence: true },
        { text: 'Am Sonntag brechen wir auf.' },
      ],
      solution: 'fruchtbarer Boden und fischreiche Flüsse',
      explanation: 'Die beiden Sätze preisen das Land an. Anrede und Termin sind keine Versprechen.',
    }),
  ],
  [
    'urteil',
    'In den Gebieten östlich von Elbe und Saale lebten seit Jahrhunderten slawische Gruppen. Ältere Darstellungen haben ihre Leistungen oft kleingeredet.',
    source({
      mode: 'text',
      question: 'Ein Text über die Siedlung im Osten: Was ist eine Tatsache, was eine Wertung?',
      source: example('Über die Siedler im Osten', 1900),
      categories: ['Tatsache', 'Wertung'],
      segments: [
        { text: 'Im 12. Jahrhundert zogen viele Siedler nach Osten.', category: 'Tatsache' },
        { text: 'Dort lebten bereits slawische Menschen.', category: 'Tatsache' },
        { text: 'Erst die Neuen brachten endlich richtige Kultur.', category: 'Wertung' },
        { text: 'Sie waren den Einheimischen eindeutig überlegen.', category: 'Wertung' },
        { text: 'So viel zum Anfang.' },
      ],
      solution: 'Tatsachen: Sätze 1 und 2; Wertungen: Sätze 3 und 4',
      explanation: 'Zuzug und slawische Besiedlung sind belegt. „Richtige Kultur“ und „überlegen“ sind abwertende Urteile.',
    }),
  ],
  [
    'staedte-karte',
    'Die Siedlungsbewegung reichte weit über die Flüsse Elbe und Saale hinaus. Auch viele Städte wurden dort neu gegründet oder ausgebaut.',
    map({
      mode: 'select',
      map: 'mitteleuropa',
      question: 'Welche dieser Städte liegen östlich von Elbe und Saale?',
      names: true,
      places: ['bautzen', 'luebeck', 'brandenburg', 'trier', 'koeln', 'fulda', 'augsburg', 'erfurt'],
      targets: ['bautzen', 'luebeck', 'brandenburg'],
      solution: 'Bautzen, Lübeck, Brandenburg',
      explanation: 'Bautzen, Lübeck und Brandenburg liegen östlich von Elbe und Saale, die anderen Städte westlich davon.',
    }),
  ],
  [
    'zeitstrahl',
    'Neue Städte und Bistümer entstanden östlich der Elbe über mehrere Jahrhunderte. Schon um 1300 ließ die Bewegung nach.',
    timeline({
      mode: 'place',
      question: 'Lege die Ereignisse auf den Zeitstrahl.',
      axis: { min: 900, max: 1500, step: 10, tickStep: 100 },
      events: [
        { label: 'Bistum Meißen wird gegründet', year: 970, tolerance: 30 },
        { label: 'Lübeck wird gegründet', year: 1140, tolerance: 30 },
        { label: 'Die große Pest erreicht Europa', year: 1350, tolerance: 30 },
      ],
      solution: '968 Meißen, 1143 Lübeck, um 1347 Pest',
      explanation: 'Das Bistum Meißen entstand 968, Lübeck 1143. Die Pest kam erst ab 1347, als die große Siedlungswelle schon vorbei war.',
    }),
  ],
  [
    'hochphase',
    'Die Siedlung im Osten verlief nicht gleichmäßig. Es gab eine Zeit mit besonders vielen Neugründungen.',
    timeline({
      mode: 'span',
      question: 'Ziehe den Zeitraum auf, in dem besonders viele Siedler nach Osten zogen (etwa Mitte des 12. bis Ende des 13. Jahrhunderts).',
      axis: { min: 800, max: 1600, step: 50, tickStep: 200 },
      from: 1150,
      to: 1300,
      tolerance: 1,
      solution: 'etwa 1150 bis 1300',
      explanation: 'Die Hochphase lag etwa zwischen 1150 und 1300. Danach kam die Bewegung nach und nach zum Ende.',
    }),
  ],
  [
    'gruende',
    'Menschen verlassen ihre Heimat meist aus mehreren Gründen. Manches drängt sie fort, anderes zieht sie an.',
    classify(
      'Was drängte fort, was zog an?',
      ['Grund, die Heimat zu verlassen', 'Anreiz im neuen Gebiet'],
      [
        ['In der Heimat wird das Land knapp', 0],
        ['Sturmfluten zerstören Felder an der Küste', 0],
        ['Ein Erbe reicht nicht für alle Kinder', 0],
        ['Einige Jahre ohne Abgaben', 1],
        ['Ein Hof, den die Kinder erben dürfen', 1],
        ['Mehr persönliche Freiheit', 1],
      ],
      'Enge und Not drängten fort. Freijahre, Erbrecht und Freiheit lockten.',
    ),
  ],
  [
    'begriffe',
    'Für den Aufbau neuer Dörfer gab es eigene Aufgaben und Maße. Sie wurden meist in Verträgen festgehalten.',
    match(
      'Ordne Begriff und Erklärung.',
      [
        ['Lokator', 'wirbt Siedler an und legt das Dorf an'],
        ['Freijahre', 'Zeit zu Beginn ohne Abgaben'],
        ['Hufe', 'Landanteil für eine Familie'],
        ['Rodung', 'Fällen von Wald, um Ackerland zu gewinnen'],
      ],
      'römischer Beamter, der Provinzen verwaltet',
      'Der Lokator organisiert, Freijahre erleichtern den Start, die Hufe ernährt eine Familie, Rodung schafft Land.',
    ),
  ],
  [
    'dorfformen',
    'Dörfer sahen je nach Gelände und Planung verschieden aus. Ihre Grundrisse sind oft noch heute erkennbar.',
    match(
      'Ordne jeder Dorfform ihre Beschreibung zu.',
      [
        ['Waldhufendorf', 'Höfe am Bach, lange Streifen bis in den Wald'],
        ['Angerdorf', 'Höfe um einen gemeinsamen Platz in der Mitte'],
        ['Straßendorf', 'Höfe dicht auf beiden Seiten eines Weges'],
        ['Rundling', 'Höfe fächerförmig um einen kleinen runden Platz'],
      ],
      'Häuser in mehreren Stockwerken um einen Säulenhof',
      'Die Namen beschreiben die Lage der Höfe: am Waldstreifen, am Anger, an der Straße oder im Rund.',
    ),
  ],
  [
    'ablauf',
    'Eine Dorfgründung folgte meist einem Plan. Landesherr, Werber und Siedler hatten dabei verschiedene Aufgaben.',
    sort(
      'Ordne die Schritte einer Dorfgründung.',
      ['Ein Landesherr beauftragt einen Lokator', 'Der Lokator wirbt Siedler an', 'Land wird vermessen und gerodet', 'Nach den Freijahren zahlen die Höfe Abgaben'],
      'Erst der Auftrag, dann die Werbung, dann die Arbeit am Land und zuletzt die Abgaben.',
    ),
  ],
  [
    'folgen',
    'Die Siedlung veränderte Landschaft, Wirtschaft und das Zusammenleben. Nicht alle hatten davon Vorteile.',
    cause(
      'Ordne jeder Ursache ihre Folge zu.',
      [
        ['Eiserne Pflüge wenden schwere Böden', 'Die Ernten werden größer'],
        ['Wälder werden gerodet', 'Neues Ackerland und neue Dörfer entstehen'],
        ['Zugezogene und Slawen leben nebeneinander', 'Sprachen und Bräuche vermischen sich, es gibt auch Verdrängung'],
        ['Landesherren gewinnen mehr Bewohner', 'Ihre Einnahmen und ihre Macht wachsen'],
      ],
      'Technik und Zuzug veränderten das Land, mit Gewinnern und Verlierern.',
    ),
  ],
  [
    'lokator',
    'Der Lokator trug Verantwortung für die neue Siedlung. Dafür erhielt er oft besondere Rechte.',
    multi(
      'Was konnte ein Lokator als Lohn erhalten? Wähle zwei.',
      ['Mehr Land als die übrigen Siedler', 'Das Amt des Dorfrichters'],
      ['Die Krone eines Königreichs', 'Den Sitz eines Bischofs', 'Das Recht, den Kaiser zu wählen'],
      'Zusätzliches Land und das erbliche Schulzenamt machten die Aufgabe lohnend.',
    ),
  ],
  [
    'leeres-land',
    'Archäologen finden östlich der Elbe Reste von Burgwällen, Dörfern und Gräbern aus der Zeit vor dem 12. Jahrhundert. Solche Funde zeigen, wie eine Gegend früher genutzt wurde.',
    mc(
      'Warum ist die Vorstellung falsch, die Siedler seien in leeres Land gekommen?',
      'Dort lebten schon slawische Gruppen',
      ['Dort lag damals noch das Meer', 'Dort regierten noch römische Kaiser', 'Dort durfte niemand Ackerbau treiben'],
      'Slawische Dörfer und Burgen bestanden bereits. Viele Ortsnamen erinnern daran.',
    ),
  ],
  [
    'begriff',
    'Viele Historiker sprechen heute lieber von „Ostsiedlung“ oder „Landesausbau“. Wörter können Bilder im Kopf erzeugen.',
    mc(
      'Warum wird der Begriff „Ostkolonisation“ kritisch gesehen?',
      'Er klingt nach Eroberung wie in späteren Kolonien',
      ['Er wurde schon im Mittelalter verboten', 'Er bezeichnet nur die Fahrten über das Meer', 'Er meint allein den Bau von Burgen'],
      'Der Vorgang lief sehr unterschiedlich ab, oft auf Einladung der Landesherren. „Kolonisation“ lässt an spätere Kolonialherrschaft denken.',
    ),
  ],
])

// ---------------------------------------------------------------------------
// Heiliges Römisches Reich: Königswahl, Reichstag, Territorien
// ---------------------------------------------------------------------------
const HEILIGES_REICH = topic('heiliges-reich', 'Heiliges Römisches Reich', [
  [
    'kurfuersten',
    'Die Goldene Bulle legte 1356 fest, wer den König wählt. Sieben Fürsten hatten dieses Recht.',
    classify(
      'Geistlicher oder weltlicher Kurfürst?',
      ['Geistlicher Kurfürst', 'Weltlicher Kurfürst'],
      [
        ['Erzbischof von Mainz', 0],
        ['Erzbischof von Köln', 0],
        ['Erzbischof von Trier', 0],
        ['König von Böhmen', 1],
        ['Pfalzgraf bei Rhein', 1],
        ['Herzog von Sachsen', 1],
        ['Markgraf von Brandenburg', 1],
      ],
      'Drei Erzbischöfe und vier weltliche Fürsten wählten den König.',
    ),
  ],
  [
    'erzbistuemer',
    'Drei der sieben Königswähler waren zugleich Kirchenfürsten. Ihre Städte lagen am Rhein oder an seinen Nebenflüssen.',
    map({
      mode: 'select',
      map: 'mitteleuropa',
      question: 'Tippe die drei Städte der geistlichen Kurfürsten an.',
      names: true,
      places: ['mainz', 'koeln', 'trier', 'augsburg', 'bremen', 'regensburg', 'magdeburg', 'salzburg'],
      targets: ['mainz', 'koeln', 'trier'],
      solution: 'Mainz, Köln, Trier',
      explanation: 'Die Erzbischöfe von Mainz, Köln und Trier waren Kurfürsten.',
    }),
  ],
  [
    'wahl-kroenung',
    'Nach der Goldenen Bulle hatten bestimmte Städte eine besondere Rolle. Eine für die Wahl, eine andere für die erste Krönung.',
    map({
      mode: 'select',
      map: 'mitteleuropa',
      question: 'Tippe die Stadt der Königswahl und die Stadt der ersten Krönung an (nach der Goldenen Bulle).',
      names: true,
      places: ['frankfurt', 'aachen', 'augsburg', 'nuernberg', 'prag', 'luebeck'],
      targets: ['frankfurt', 'aachen'],
      solution: 'Frankfurt am Main (Wahl) und Aachen (Krönung)',
      explanation: 'Gewählt wurde in Frankfurt, gekrönt zuerst in Aachen.',
    }),
  ],
  [
    'zeitstrahl',
    'Das Reich bestand viele Jahrhunderte und veränderte sich dabei. Wichtige Regeln kamen erst nach und nach hinzu.',
    timeline({
      mode: 'place',
      question: 'Lege die Ereignisse auf den Zeitstrahl.',
      axis: { min: 900, max: 1600, step: 10, tickStep: 100 },
      events: [
        { label: 'Otto I. wird Kaiser', year: 960, tolerance: 30 },
        { label: 'Rudolf von Habsburg wird König', year: 1270, tolerance: 30 },
        { label: 'Goldene Bulle', year: 1360, tolerance: 30 },
        { label: 'Ewiger Landfriede in Worms', year: 1500, tolerance: 30 },
      ],
      solution: '962, 1273, 1356, 1495',
      explanation: '962 Kaiserkrönung Ottos, 1273 Wahl Rudolfs, 1356 Goldene Bulle, 1495 Ewiger Landfriede.',
    }),
  ],
  [
    'dauer',
    'Als Beginn des Heiligen Römischen Reiches wird oft Ottos Kaiserkrönung genannt. Es endete erst in der Zeit Napoleons.',
    timeline({
      mode: 'duration',
      question: 'Wie viele Jahre liegen zwischen Ottos Kaiserkrönung (962) und dem Ende des Reiches (1806)?',
      axis: { min: 800, max: 2000, step: 1, tickStep: 200 },
      from: 962,
      to: 1806,
      solution: '844 Jahre',
      explanation: '1806 minus 962 sind 844 Jahre.',
    }),
  ],
  [
    'mehrheit',
    'Vor 1356 hatte es mehrfach Streit und Doppelwahlen gegeben. Die Goldene Bulle sollte dem vorbeugen.',
    source({
      mode: 'evidence',
      question: 'Tippe die zwei Teile an, die zeigen: Für eine gültige Wahl genügte die Mehrheit.',
      statement: 'Wer die Mehrheit erhält, gilt als einstimmig gewählt.',
      source: { author: 'Kaiser Karl IV.', title: 'Goldene Bulle, Kapitel 2', year: 1356, reference: 'sinngemäß übersetzt, stark gekürzt', kind: 'translation' },
      segments: [
        { text: 'Wenn die Kurfürsten in Frankfurt gewählt haben,' },
        { text: 'soll der, den die Mehrheit von ihnen gewählt hat,', evidence: true },
        { text: 'so angesehen werden,' },
        { text: 'als wäre er von allen ohne Gegenstimme gewählt.', evidence: true },
      ],
      solution: 'Mehrheit … wie ohne Gegenstimme gewählt',
      explanation: 'Die Minderheit konnte die Wahl nun nicht mehr ungültig machen.',
    }),
  ],
  [
    'reisebericht',
    'Viele Fürsten durften in ihrem Gebiet Zölle erheben und Münzen prägen. Für Reisende hatte das Folgen.',
    source({
      mode: 'evidence',
      question: 'Tippe die zwei Teile an, die auf viele eigene Herrschaftsgebiete hinweisen.',
      statement: 'Das Reich bestand aus vielen Herrschaften mit eigenen Rechten.',
      source: example('Bericht eines Kaufmanns', 1420),
      segments: [
        { text: 'Von Nürnberg bis zum Rhein musste ich an vielen Zollstellen der Fürsten zahlen.', evidence: true },
        { text: 'Unterwegs regnete es drei Tage lang.' },
        { text: 'In manchen Städten galten andere Münzen als in der Nachbarschaft.', evidence: true },
        { text: 'Mein Pferd verlor ein Hufeisen.' },
      ],
      solution: 'die vielen Zölle der Fürsten und die verschiedenen Münzen',
      explanation: 'Zölle und Münzen der Landesherren zeigen, wie aufgeteilt das Reich war.',
    }),
  ],
  [
    'staat',
    'Das Heilige Römische Reich war anders aufgebaut als ein heutiger Staat. Die Fürsten hatten viel Eigenmacht.',
    classify(
      'Gab es das im Reich des Spätmittelalters?',
      ['Gab es', 'Gab es nicht'],
      [
        ['Einen von Fürsten gewählten König', 0],
        ['Versammlungen der Fürsten und später der Städte', 0],
        ['Landesherren mit eigenen Gerichten', 0],
        ['Eine feste Hauptstadt mit einer Regierung für alles', 1],
        ['Ein vom ganzen Volk gewähltes Parlament', 1],
        ['Gleiche Gesetze und Rechte für alle Menschen', 1],
      ],
      'Es gab Wahlkönigtum, Fürstenversammlungen und Landesherrschaft, aber keinen einheitlichen Staat.',
    ),
  ],
  [
    'begriffe',
    'Im Reich wirkten viele Kräfte mit: König, Fürsten und Städte. Für sie gibt es eigene Begriffe.',
    match(
      'Ordne Begriff und Erklärung.',
      [
        ['Reichstag', 'Versammlung der Reichsstände mit dem König'],
        ['Reichsstadt', 'Stadt, die nur dem König untersteht'],
        ['Landesherr', 'Fürst, der in seinem Gebiet herrscht'],
        ['Landfriede', 'Verbot, Streit mit Waffen auszutragen'],
      ],
      'jährlich gewählter Beamter aus dem antiken Rom',
      'Reichstag, Reichsstadt, Landesherr und Landfriede beschreiben, wie im Reich Macht verteilt und begrenzt war.',
    ),
  ],
  [
    'wahlablauf',
    'Die Goldene Bulle regelte den Ablauf vom Tod eines Königs bis zur Krönung des Nachfolgers. So sollte es seltener Streit um die Thronfolge geben.',
    sort(
      'Ordne den Ablauf einer Königswahl nach der Goldenen Bulle.',
      ['Der Erzbischof von Mainz lädt die Kurfürsten ein', 'Die Kurfürsten kommen in Frankfurt zusammen', 'Sie schwören und wählen den König', 'Der Gewählte wird in Aachen gekrönt'],
      'Einladung, Treffen in Frankfurt, Eid und Wahl, Krönung in Aachen.',
    ),
  ],
  [
    'ursachen',
    'Viele Regeln im Reich entstanden als Antwort auf Probleme. Fürsten ließen sich ihre Unterstützung oft bezahlen.',
    cause(
      'Ordne jeder Ursache ihre Folge zu.',
      [
        ['Doppelwahlen führen zu Kämpfen', 'Die Wahlregeln werden schriftlich festgelegt'],
        ['Der Kaiser braucht die Hilfe der Fürsten', 'Er gewährt ihnen Vorrechte'],
        ['Adlige tragen Streit mit Waffen aus', 'Ein dauerhafter Landfriede wird beschlossen'],
        ['Fürsten prägen eigene Münzen', 'Der Handel braucht Geldwechsler'],
      ],
      'Konflikte und Abhängigkeiten prägten die Ordnung des Reiches.',
    ),
  ],
  [
    'sachsenspiegel-bild',
    'Der Sachsenspiegel ist ein Rechtsbuch aus dem 13. Jahrhundert. Eine Handschrift in Heidelberg erklärt seine Regeln mit Bildstreifen neben dem Text.',
    source({
      mode: 'image',
      question: 'Eine Buchseite zur Königswahl: Ordne den markierten Stellen ihre Bedeutung zu.',
      source: { author: 'Unbekannte Buchmaler', title: 'Heidelberger Sachsenspiegel (Cod. Pal. germ. 164)', year: 1300, reference: 'um 1300, Ausschnitt einer Seite', kind: 'original' },
      image: {
        src: '/history/ge-k6-sachsenspiegel-koenigswahl.jpg',
        alt: 'Handschriftenseite: links farbige Bildstreifen mit Figuren vor einer gekrönten sitzenden Person, rechts Text',
        attribution: 'Unbekannte Buchmaler, gemeinfrei, Wikimedia Commons',
        width: 960,
        height: 1194,
      },
      points: [
        { x: 26, y: 23, meaning: 'geistliche Fürsten, die den König mitwählen', detail: 'oberer Streifen links' },
        { x: 52, y: 50, meaning: 'der König auf seinem Thron', detail: 'zweiter Streifen rechts' },
        { x: 17, y: 57, meaning: 'Herzog von Sachsen als Marschall mit seinem Stab', detail: 'zweiter Streifen Mitte' },
        { x: 33, y: 56, meaning: 'Pfalzgraf, der bei Tisch dient und eine Schale reicht', detail: 'zweiter Streifen, Figur vor dem Thron' },
      ],
      distractors: ['Bauern, die ihre Abgaben bringen'],
      solution: 'oben geistliche Fürsten; darunter Pfalzgraf mit Schale, Marschall mit Stab und der König',
      explanation: 'Mitra und Bischofsstab zeigen Geistliche. Weltliche Fürsten tun dem König Ehrendienste, die Krone kennzeichnet den König.',
    }),
  ],
  [
    'staedtearten',
    'Im Reich gab es viele Städte mit ganz unterschiedlichen Rechten. Wichtig war, wer über ihnen stand.',
    classify(
      'Reichsstadt oder Landstadt?',
      ['Reichsstadt', 'Landstadt'],
      [
        ['untersteht direkt dem Kaiser', 0],
        ['hat keinen Fürsten als Stadtherrn', 0],
        ['zahlt ihre Steuern an das Reichsoberhaupt', 0],
        ['gehört zum Gebiet eines Fürsten', 1],
        ['ist einem Landesherrn untertan', 1],
        ['ein Herzog ist ihr Herr', 1],
      ],
      'Eine Reichsstadt stand direkt unter König oder Kaiser, eine Landstadt unter einem Landesherrn.',
    ),
  ],
  [
    'vorrechte',
    'Die Goldene Bulle gab den Kurfürsten eine herausgehobene Stellung unter den Fürsten. Karl IV. ließ das Gesetz mit einem goldenen Siegel versehen.',
    multi(
      'Welche Vorrechte bestätigte die Goldene Bulle den Kurfürsten? Wähle zwei.',
      ['Sie dürfen allein den König wählen', 'Ihre Kurländer sollen ungeteilt bleiben'],
      ['Sie setzen den Papst ein', 'Sie dürfen alle Reichsstädte auflösen', 'Sie werden von ihren Untertanen gewählt'],
      'Wahlrecht und Unteilbarkeit der Kurländer sicherten ihre Macht.',
    ),
  ],
  [
    'frankreich',
    'Das Heilige Römische Reich und Frankreich gingen beide aus dem Frankenreich hervor. Im späten Mittelalter entwickelten sie sich aber sehr verschieden.',
    mc(
      'Was unterschied das Heilige Römische Reich von Frankreich?',
      'Der König wurde von Fürsten gewählt',
      ['Es gab dort überhaupt keine Fürsten', 'Der Papst regierte das Reich selbst', 'Alle Städte gehörten dem König allein'],
      'Im Reich blieb das Königtum eine Wahlmonarchie, die Fürsten waren sehr stark.',
    ),
  ],
  [
    'name',
    'Der Name des Reiches entwickelte sich über Jahrhunderte. Die volle Form „Heiliges Römisches Reich“ ist erst seit dem 12. Jahrhundert belegt.',
    mc(
      'Worauf sollte das Wort „Römisch“ im Namen hinweisen?',
      'Das Reich sah sich als Nachfolger Roms',
      ['Die Hauptstadt des Reiches war immer Rom', 'Alle Bewohner sprachen im Alltag Latein', 'Der Kaiser stammte stets aus Italien'],
      'Die Kaiser verstanden sich in der Nachfolge der römischen Kaiser.',
    ),
  ],
])

// ---------------------------------------------------------------------------
// Weltliche und geistliche Macht: Investiturstreit, bildliche Quellen
// ---------------------------------------------------------------------------
const WELTLICH_GEISTLICH = topic('weltlich-geistlich', 'Investiturstreit', [
  [
    'dictatus',
    'Um 1075 ließ Papst Gregor VII. kurze Leitsätze über die Rechte des Papstes in sein Briefregister eintragen. Man nennt sie Dictatus Papae.',
    source({
      mode: 'text',
      question: 'Sätze Gregors VII.: Gegen wen oder was richtet sich der Anspruch?',
      source: { author: 'Papst Gregor VII.', title: 'Dictatus Papae', year: 1075, reference: 'Sätze 2, 3, 9 und 12, eigene Übersetzung', kind: 'translation' },
      categories: ['betrifft Ämter in der Kirche', 'betrifft weltliche Herrscher'],
      segments: [
        { text: 'Nur der Bischof von Rom heißt zu Recht Bischof der ganzen Kirche.', category: 'betrifft Ämter in der Kirche' },
        { text: 'Er allein kann Bischöfe absetzen oder wieder aufnehmen.', category: 'betrifft Ämter in der Kirche' },
        { text: 'Alle Fürsten sollen allein die Füße des Papstes küssen.', category: 'betrifft weltliche Herrscher' },
        { text: 'Ihm ist es erlaubt, Kaiser abzusetzen.', category: 'betrifft weltliche Herrscher' },
      ],
      solution: 'Kirche: Sätze 1 und 2; Herrscher: Sätze 3 und 4',
      explanation: 'Der Papst beansprucht die Spitze in der Kirche und stellt sich auch über Fürsten und Kaiser.',
    }),
  ],
  [
    'zwei-schwerter',
    'Im Mittelalter sprach man im Bild von zwei Schwertern. Das Rechtsbuch Sachsenspiegel aus dem 13. Jahrhundert beschreibt sie.',
    source({
      mode: 'evidence',
      question: 'Tippe den Teil an, der zeigt: Beide Gewalten gehen auf Gott zurück.',
      statement: 'Beide Gewalten kommen von Gott.',
      source: { author: 'Eike von Repgow', title: 'Sachsenspiegel, Landrecht I 1', year: 1230, reference: 'um 1230, eigene Übertragung, gekürzt', kind: 'translation' },
      segments: [
        { text: 'Zwei Schwerter ließ Gott auf Erden,', evidence: true },
        { text: 'die Christenheit zu beschirmen.' },
        { text: 'Dem Papst ist das geistliche bestimmt,' },
        { text: 'dem Kaiser das weltliche.' },
      ],
      solution: '„Zwei Schwerter ließ Gott auf Erden“',
      explanation: 'Gott ließ beide Schwerter auf Erden. Danach werden sie auf Papst und Kaiser verteilt.',
    }),
  ],
  [
    'urteil',
    'Canossa wurde später oft als Sinnbild benutzt. Heutige Forscher bewerten den Gang unterschiedlich.',
    source({
      mode: 'text',
      question: 'Ein Text über Canossa: Was ist eine Tatsache, was eine Wertung?',
      source: example('Über den Gang nach Canossa', 2024),
      categories: ['Tatsache', 'Wertung'],
      segments: [
        { text: '1077 traf König Heinrich IV. in Canossa den Papst.', category: 'Tatsache' },
        { text: 'Das war die schlimmste Schmach aller Zeiten.', category: 'Wertung' },
        { text: 'Der Papst hob den Kirchenbann auf.', category: 'Tatsache' },
        { text: 'Heinrich hat einfach genial getrickst.', category: 'Wertung' },
        { text: 'Doch zurück zur Geschichte.' },
      ],
      solution: 'Tatsachen: Sätze 1 und 3; Wertungen: Sätze 2 und 4',
      explanation: 'Treffen und Lösung vom Bann sind belegt. „Schlimmste Schmach“ und „genial“ sind Urteile.',
    }),
  ],
  [
    'ablauf',
    'Der Streit um die Einsetzung der Bischöfe dauerte fast ein halbes Jahrhundert. Er hatte mehrere Höhepunkte.',
    sort(
      'Ordne die Schritte des Investiturstreits.',
      ['Der König erklärt den Papst für abgesetzt', 'Der Papst bannt den König', 'Fürsten drohen, einen anderen König zu wählen', 'Der König zieht nach Canossa', 'In Worms wird ein Kompromiss geschlossen'],
      '1076 Absetzungserklärung, Bann und Druck der Fürsten, 1077 Canossa, 1122 Wormser Konkordat.',
    ),
  ],
  [
    'zeitstrahl',
    'Kaiser und Papst waren zuerst oft Verbündete. Im 11. Jahrhundert wurden sie zu Gegnern und einigten sich später.',
    timeline({
      mode: 'place',
      question: 'Lege die Ereignisse auf den Zeitstrahl.',
      axis: { min: 900, max: 1200, step: 1, tickStep: 50 },
      events: [
        { label: 'Papst krönt Otto I. zum Kaiser', year: 962, tolerance: 15 },
        { label: 'Gang nach Canossa', year: 1077, tolerance: 12 },
        { label: 'Wormser Konkordat', year: 1122, tolerance: 12 },
      ],
      solution: '962, 1077, 1122',
      explanation: '962 Kaiserkrönung Ottos, 1077 Canossa, 1122 Wormser Konkordat.',
    }),
  ],
  [
    'dauer',
    'Der Streit begann offen um 1075 und endete mit einem Vertrag in Worms. Beteiligt waren mehrere Könige und Päpste nacheinander.',
    timeline({
      mode: 'duration',
      question: 'Wie viele Jahre liegen zwischen 1075 und dem Wormser Konkordat 1122?',
      axis: { min: 1000, max: 1200, step: 1, tickStep: 50 },
      from: 1075,
      to: 1122,
      solution: '47 Jahre',
      explanation: '1122 minus 1075 sind 47 Jahre.',
    }),
  ],
  [
    'konkordat',
    'Das Wormser Konkordat trennte die geistliche Würde eines Bischofs von seinen weltlichen Rechten. Beide Seiten mussten dafür nachgeben.',
    classify(
      'Nach dem Konkordat von 1122: Was ist Sache der Kirche, was Sache des Kaisers?',
      ['Sache der Kirche', 'Sache des Kaisers'],
      [
        ['den neuen Bischof wählen', 0],
        ['Ring und Stab überreichen', 0],
        ['den Gewählten weihen', 0],
        ['mit dem Zepter weltliche Rechte verleihen', 1],
        ['in Deutschland bei der Wahl anwesend sein', 1],
      ],
      'Wahl, Weihe, Ring und Stab gehören zur Kirche. Der Kaiser verleiht mit dem Zepter Güter und Rechte.',
    ),
  ],
  [
    'begriffe',
    'Im Streit zwischen Königen und Päpsten fallen Fachwörter. Sie beschreiben Ämter, Strafen und Missstände.',
    match(
      'Ordne Begriff und Erklärung.',
      [
        ['Investitur', 'feierliche Einsetzung in ein Amt'],
        ['Kirchenbann', 'Ausschluss aus der Gemeinschaft der Gläubigen'],
        ['Simonie', 'Kauf eines kirchlichen Amtes'],
        ['Reichsbischof', 'Geistlicher, der auch für den König herrscht'],
      ],
      'Wahl des Königs durch alle Christen',
      'Investitur setzt ein, der Bann schließt aus, Simonie ist Ämterkauf, Reichsbischöfe dienen Kirche und König.',
    ),
  ],
  [
    'ursachen',
    'Bischöfe verwalteten große Gebiete und stellten dem König Krieger. Deshalb war ihre Auswahl politisch wichtig.',
    cause(
      'Ordne jeder Ursache ihre Folge zu.',
      [
        ['Bischöfe sind zugleich Fürsten', 'Der König will ihre Auswahl bestimmen'],
        ['Die Kirche will sich von Laien lösen', 'Der Papst verbietet die Einsetzung durch Könige'],
        ['Der König ist gebannt', 'Seine Gegner fühlen sich nicht mehr an den Treueid gebunden'],
        ['Keine Seite kann sich ganz durchsetzen', 'Man schließt einen Kompromiss'],
      ],
      'Macht über Bischöfe, Kirchenreform und Bann trieben den Streit, die Pattlage beendete ihn.',
    ),
  ],
  [
    'canossa-folgen',
    'Im Januar 1077 wartete der König als Büßer vor der Burg Canossa. Der Papst hielt sich dort als Gast der Markgräfin Mathilde auf.',
    multi(
      'Welche zwei Aussagen über Canossa und seine Folgen stimmen?',
      ['Heinrich IV. wurde vom Kirchenbann gelöst', 'Der Streit ging später weiter'],
      ['Heinrich IV. wurde dort zum Kaiser gekrönt', 'Der Papst trat von seinem Amt zurück', 'Alle Fragen der Investitur waren geklärt'],
      'Heinrich gewann Handlungsfreiheit zurück, doch der Konflikt war nicht beendet.',
    ),
  ],
  [
    'bild',
    'Eine Buchmalerei aus dem 12. Jahrhundert zeigt den knienden König vor Mathilde von Tuszien, der Herrin von Canossa. Bilder wurden für bestimmte Auftraggeber gemalt.',
    classify(
      'Jemand beschreibt eine alte Buchmalerei zu Canossa. Was ist Beobachtung, was Deutung?',
      ['Beobachtung', 'Deutung'],
      [
        ['Eine Figur kniet', 0],
        ['Eine Person trägt eine Krone', 0],
        ['Eine Frau sitzt unter einem Bogen', 0],
        ['Der König braucht ihre Vermittlung', 1],
        ['Der Maler will die Burgherrin als mächtig zeigen', 1],
      ],
      'Haltung, Krone und Sitzplatz sind sichtbar. Was sie bedeuten sollen, muss man erschließen und begründen.',
    ),
  ],
  [
    'beteiligte',
    'In Canossa handelten nicht nur König und Papst. Vermittler spielten eine wichtige Rolle.',
    match(
      'Wer war wer beim Gang nach Canossa?',
      [
        ['Heinrich IV.', 'König, der vom Kirchenbann gelöst werden wollte'],
        ['Gregor VII.', 'Papst, der den König gebannt hatte'],
        ['Mathilde von Tuszien', 'Herrin der Burg, die für den König eintrat'],
        ['Hugo von Cluny', 'Abt, der als Fürsprecher half'],
      ],
      'Gelehrter am Hof Karls des Großen',
      'Der König bat, der Papst entschied, Mathilde und Abt Hugo vermittelten.',
    ),
  ],
  [
    'redewendung',
    'Ereignisse können zu Redensarten werden. Im 19. Jahrhundert spielte Bismarck auf Canossa an.',
    mc(
      'Was meint heute ein „Gang nach Canossa“?',
      'Ein schwerer Bittgang, der Überwindung kostet',
      ['Eine fröhliche Wanderung durch die Alpen', 'Ein Sieg, den man ohne Mühe erringt', 'Eine Reise, um Handel zu treiben'],
      'Die Redensart meint, dass jemand nachgeben und um Verzeihung bitten muss.',
    ),
  ],
  [
    'berichte',
    'Über Canossa berichten mehrere Schreiber, zum Beispiel der Mönch Lampert von Hersfeld. Er schrieb seine Jahrbücher kurz nach den Ereignissen.',
    mc(
      'Warum muss man Berichte über Canossa vergleichen?',
      'Die Schreiber ergreifen für eine Seite Partei',
      ['Alle Berichte stammen vom selben Mann', 'Die Berichte wurden erst in unserer Zeit verfasst', 'Alle Berichte hat der König selbst diktiert'],
      'Parteiliche Berichte betonen Verschiedenes. Erst der Vergleich zeigt, was gesichert ist.',
    ),
  ],
  [
    'verflechtung',
    'Kaiser und Kirche brauchten sich gegenseitig. Zugleich wollte jede Seite die Oberhand behalten.',
    mc(
      'Wie zeigt sich vor dem Streit die Verflechtung von Reich und Kirche?',
      'Könige setzten Bischöfe ein, Bischöfe dienten dem Reich',
      ['Kirche und Königtum hatten nie miteinander zu tun', 'Der Papst führte selbst das Heer des Königs', 'Bischöfe durften kein Land besitzen'],
      'Bischöfe waren Stützen der Königsherrschaft. Deshalb traf der Streit um ihre Einsetzung das Reich im Kern.',
    ),
  ],
])

// ---------------------------------------------------------------------------
// Lehnswesen: Herr und Vasall, Kommendation, Eid
// ---------------------------------------------------------------------------
const LEHNSWESEN = topic('lehnswesen', 'Lehnswesen', [
  [
    'schema',
    'Ein vereinfachtes Schema zeigt die Bindungen zwischen Herren und Gefolgsleuten auf mehreren Stufen. In Wirklichkeit waren sie verwickelter.',
    scheme({
      mode: 'place',
      question: 'Vereinfachtes Lehnswesen: Setze die drei Personen in das Schema ein.',
      scheme: LEHEN_SCHEMA,
      distractors: ['Leibeigener Bauer'],
      solution: 'oben König, in der Mitte Kronvasall, unten Untervasall',
      explanation: 'Der König gewährt Lehen und Schutz an Kronvasallen, diese an Untervasallen. Treue und Dienst laufen zurück.',
    }),
  ],
  [
    'pfeile',
    'Ein Lehen begründete Rechte und Pflichten auf beiden Seiten. Ein Schema kann nur die Grundzüge zeigen.',
    scheme({
      mode: 'arrows',
      question: 'Zeichne ein: Wer gewährt das Lehen, und wer leistet dafür Dienst? (König und Kronvasall)',
      scheme: {
        ...LEHEN_SCHEMA,
        relations: LEHEN_SCHEMA.relations!.map((r) => ({ ...r, missing: r.from === 'koenig' || r.to === 'koenig' })),
      },
      kinds: ['gewaehrt', 'leistet', 'waehlt'],
      solution: 'König gewährt dem Kronvasallen; der Kronvasall leistet dem König',
      explanation: 'Der Herr gewährt Lehen und Schutz, der Vasall leistet Treue, Rat und Kriegsdienst.',
    }),
  ],
  [
    'huldigung',
    'Der Schreiber Galbert von Brügge berichtet, wie 1127 in Flandern Männer einem neuen Grafen huldigten. Worte und Gesten gehörten zusammen.',
    source({
      mode: 'text',
      question: 'Die Huldigung: Wo verspricht der Mann etwas mit Worten, wo zeigt sich der Bund mit dem Körper?',
      source: { author: 'Galbert von Brügge', title: 'Bericht über die Ermordung Graf Karls', year: 1127, reference: 'Huldigung an Graf Wilhelm, April 1127, sinngemäß übertragen, gekürzt', kind: 'translation' },
      categories: ['Versprechen mit Worten', 'Zeichen mit dem Körper'],
      segments: [
        { text: 'Der Graf fragte, ob der Mann ganz sein Gefolgsmann werden wolle.' },
        { text: 'Dieser antwortete: Ich will.', category: 'Versprechen mit Worten' },
        { text: 'Er legte die gefalteten Hände in die Hände des Grafen.', category: 'Zeichen mit dem Körper' },
        { text: 'Beide besiegelten den Bund mit einem Kuss.', category: 'Zeichen mit dem Körper' },
        { text: 'Dann versprach er ihm mit Worten die Treue.', category: 'Versprechen mit Worten' },
        { text: 'Dies geschah im April.' },
      ],
      solution: 'Worte: „Ich will“ und Treueversprechen; Körper: Hände und Kuss',
      explanation: 'Zusage und Treueversprechen werden gesprochen, Handreichung und Kuss sind sichtbare Zeichen.',
    }),
  ],
  [
    'fulbert',
    'Um 1020 fragte der Herzog von Aquitanien den Bischof Fulbert von Chartres nach den Pflichten eines Treueides. Fulbert antwortete in einem Brief.',
    source({
      mode: 'evidence',
      question: 'Tippe den Teil an, der zeigt: Auch der Herr hat Pflichten.',
      statement: 'Die Treue gilt in beide Richtungen.',
      source: { author: 'Fulbert von Chartres', title: 'Brief an Herzog Wilhelm von Aquitanien', year: 1020, reference: 'um 1020, sinngemäß übertragen, stark gekürzt', kind: 'translation' },
      segments: [
        { text: 'Wer Treue schwört, soll seinem Herrn nicht schaden.' },
        { text: 'Das allein genügt aber nicht:' },
        { text: 'Er soll ihm auch treu raten und helfen.' },
        { text: 'Auch der Herr soll seinem Getreuen all das Entsprechende erweisen.', evidence: true },
      ],
      solution: 'der letzte Satz über den Herrn',
      explanation: 'Fulbert verlangt, dass der Herr dem Vasallen ebenso begegnet.',
    }),
  ],
  [
    'ritual',
    'Eine Lehnsvergabe war eine öffentliche Handlung. Zeugen konnten später bestätigen, was geschehen war.',
    sort(
      'Ordne die Schritte, mit denen ein Mann Vasall wird (wie 1127 in Flandern).',
      ['Der Herr fragt, ob der Mann ihm dienen will', 'Der Mann legt seine Hände in die des Herrn', 'Er schwört die Treue auf Reliquien', 'Der Herr übergibt das Lehen mit einem Zeichen'],
      'Erst die Frage, dann der Handgang, dann der Eid und schließlich die Übergabe.',
    ),
  ],
  [
    'zeitstrahl',
    'Die Regeln für Lehen entwickelten sich über lange Zeit. Sie waren nicht überall gleich.',
    timeline({
      mode: 'place',
      question: 'Lege die Ereignisse auf den Zeitstrahl.',
      axis: { min: 1000, max: 1250, step: 1, tickStep: 50 },
      events: [
        { label: 'Konrad II. sichert kleine Lehen', year: 1037, tolerance: 15 },
        { label: 'Huldigung in Flandern', year: 1127, tolerance: 15 },
        { label: 'Heinrich der Löwe verliert Lehen', year: 1180, tolerance: 15 },
      ],
      solution: '1037, 1127, 1180',
      explanation: '1037 sichert Konrad II. in Italien kleineren Vasallen ihre Lehen, 1127 huldigen Männer in Flandern, 1180 verliert Heinrich der Löwe seine Herzogtümer.',
    }),
  ],
  [
    'begriffe',
    'Die Fachwörter des Lehnswesens beschreiben Personen, Güter und Handlungen. Viele stammen aus lateinischen Urkunden.',
    match(
      'Ordne Begriff und Erklärung.',
      [
        ['Lehen', 'geliehenes Gut oder Amt'],
        ['Vasall', 'Gefolgsmann, der Treue schuldet'],
        ['Lehnsherr', 'wer ein Gut verleiht und Schutz zusagt'],
        ['Handgang', 'Einlegen der Hände in die des Herrn'],
      ],
      'Abgabe der Bauern an die Kirche',
      'Der Lehnsherr verleiht, der Vasall empfängt und dient. Der Handgang macht die Bindung sichtbar.',
    ),
  ],
  [
    'pflichten',
    'Herr und Vasall schuldeten sich Verschiedenes. Beide konnten die Bindung verletzen.',
    classify(
      'Wer schuldet was?',
      ['Pflicht des Lehnsherrn', 'Pflicht des Vasallen'],
      [
        ['ein Lehen übergeben', 0],
        ['den Gefolgsmann schützen', 0],
        ['im Krieg mit Bewaffneten erscheinen', 1],
        ['bei Versammlungen Rat geben', 1],
      ],
      'Der Herr gibt Gut und Schutz, der Vasall gibt Dienst, Rat und Treue.',
    ),
  ],
  [
    'ursachen',
    'Herrscher hatten wenig Geld, um Krieger zu bezahlen. Land war ihr wichtigstes Mittel.',
    cause(
      'Ordne jeder Ursache ihre Folge zu.',
      [
        ['Gepanzerte Reiter sind teuer', 'Sie erhalten Land, von dessen Erträgen sie leben'],
        ['Lehen werden vom Vater an den Sohn weitergegeben', 'Vasallenfamilien werden unabhängiger'],
        ['Ein Mann hat mehrere Lehnsherren', 'Er weiß nicht, wem er zuerst helfen soll'],
        ['Ein Vasall bricht seine Treue', 'Er kann sein Lehen verlieren'],
      ],
      'Lehen banden Krieger, konnten aber auch die Macht des Königs schwächen.',
    ),
  ],
  [
    'was-lehen',
    'Verliehen wurde nicht nur Ackerboden. Wichtig war, dass der Empfänger davon leben oder Einkünfte ziehen konnte.',
    multi(
      'Was konnte als Lehen vergeben werden? Wähle zwei.',
      ['Land mit den Bauern, die es bebauen', 'Ein Amt samt Einkünften wie eine Grafschaft'],
      ['Das Amt des Papstes in Rom', 'Das Gelübde als Mönch in einem Kloster', 'Die Freiheit aller Bauern eines Reiches'],
      'Güter und Ämter mit Einkünften konnten verliehen werden.',
    ),
  ],
  [
    'eigen',
    'Nicht alles Land im Mittelalter war verliehen. Daneben gab es Besitz, den man Allod oder freies Eigen nennt.',
    classify(
      'Lehen oder freies Eigen?',
      ['Lehen', 'Freies Eigen'],
      [
        ['Ein Herr verleiht das Gut gegen Dienste', 0],
        ['Bei Treuebruch kann das Gut entzogen werden', 0],
        ['Die Familie besitzt das Land ohne Lehnsherrn', 1],
        ['Für das Land wird keinem Herrn Lehnsdienst geschuldet', 1],
      ],
      'Ein Lehen hängt an einem Herrn und an Diensten. Freies Eigen gehört der Familie selbst.',
    ),
  ],
  [
    'urkunde',
    'Manche Vergaben wurden schriftlich festgehalten. Eine solche Urkunde nennt Geber, Empfänger und Bedingungen.',
    source({
      mode: 'evidence',
      question: 'Tippe die zwei Teile an, die zeigen: Für das Gut wird eine Gegenleistung erwartet.',
      statement: 'Das Gut gibt es nicht umsonst.',
      source: example('Urkunde über eine Lehnsvergabe', 1150),
      segments: [
        { text: 'Ich, Graf Bertold, gebe dem Kuno den Hof an der Mühle.' },
        { text: 'Dafür soll er mir im Krieg mit zwei Reitern folgen.', evidence: true },
        { text: 'Er soll erscheinen, wenn ich Rat brauche.', evidence: true },
        { text: 'Geschrieben an einem Dienstag.' },
      ],
      solution: 'Kriegsfolge mit Reitern und Rat auf Ladung',
      explanation: 'Kriegsdienst und Rat sind die Gegenleistung für den Hof.',
    }),
  ],
  [
    'pyramide',
    'Schulbücher zeichnen die Lehnsordnung oft als Pyramide. Historikerinnen und Historiker prüfen, ob das zu den Quellen passt.',
    mc(
      'Warum ist die „Lehnspyramide“ nur eine Vereinfachung?',
      'Die Bindungen waren je nach Ort und Zeit verschieden',
      ['Im Mittelalter gab es überhaupt keine Könige', 'Alle Bauern waren zugleich Kronvasallen', 'Lehen wurden erst nach dem Mittelalter vergeben'],
      'Manche dienten mehreren Herren, manches Land war freies Eigen. Ein starres Stufenbild verdeckt das.',
    ),
  ],
  [
    'heinrich',
    'Heinrich der Löwe war Herzog von Sachsen und Bayern. Er geriet mit Kaiser Friedrich I. in Streit und wurde vor ein Fürstengericht geladen.',
    mc(
      'Heinrich der Löwe erschien trotz Ladung nicht. Was war 1180 die Folge?',
      'Er verlor seine Herzogtümer',
      ['Er wurde selbst zum Kaiser', 'Er erhielt ein drittes Herzogtum', 'Er durfte den Papst absetzen'],
      'Als untreuem Vasallen wurden ihm die Reichslehen aberkannt.',
    ),
  ],
  [
    'oeffentlich',
    'Mit der Huldigung wurde ein Mann zum Gefolgsmann seines Herrn. Galbert von Brügge beschreibt genau, wie das 1127 in Flandern ablief.',
    mc(
      'Warum geschah die Huldigung mit Gesten und vor Zeugen?',
      'So konnte man die Bindung sehen und bezeugen',
      ['So sparte man sich den Treueid', 'So wurde der Vasall zum Leibeigenen', 'So konnte nur der Papst sie lösen'],
      'Sichtbare Zeichen und Zeugen machten die Abmachung öffentlich.',
    ),
  ],
])

// ---------------------------------------------------------------------------
// Grundherrschaft: Herr über Land und Leute, Hofwirtschaft, Dreifelderwirtschaft
// ---------------------------------------------------------------------------
const GRUNDHERRSCHAFT = topic('grundherrschaft', 'Grundherrschaft', [
  [
    'plan',
    'Zu einer Grundherrschaft konnten ein Wirtschaftshof des Herrn und viele Bauernstellen gehören. Manche Flächen nutzte das ganze Dorf.',
    classify(
      'Wohin gehört die Fläche in einer Grundherrschaft?',
      ['Land des Herrn', 'Bauernstelle', 'von allen genutzt'],
      [
        ['Acker, den der Verwalter des Fronhofs bestellen lässt', 0],
        ['Weinberg, dessen ganze Ernte in den Herrenkeller geht', 0],
        ['Garten neben der Hütte einer Bauernfamilie', 1],
        ['Feld, von dem die Familie lebt und Abgaben zahlt', 1],
        ['Weide, auf die alle Dorfbewohner ihr Vieh treiben', 2],
        ['Dorfwald, in dem alle Brennholz sammeln', 2],
      ],
      'Das Herrenland bewirtschaftet der Fronhof, die Bauernstelle die Familie, die Allmende das Dorf.',
    ),
  ],
  [
    'pflichtenschema',
    'Herr und abhängige Bauern waren durch Rechte und Pflichten verbunden. Die Stärke beider Seiten war sehr ungleich.',
    scheme({
      mode: 'arrows',
      question: 'Zeichne ein, was zwischen Grundherr und Bauern geschieht: Abgaben und Dienste sowie Land und Schutz.',
      scheme: {
        title: 'Grundherrschaft (vereinfacht)',
        year: 'um 900',
        boxes: [
          { id: 'herr', label: 'Grundherr', row: 0, col: 0 },
          { id: 'meier', label: 'Meier', row: 1, col: 2 },
          { id: 'bauern', label: 'abhängige|Bauern', row: 2, col: 0, group: true },
        ],
        relations: [
          { from: 'bauern', to: 'herr', kind: 'leistet', missing: true },
          { from: 'herr', to: 'bauern', kind: 'gewaehrt', missing: true },
          { from: 'herr', to: 'meier', kind: 'ernennt' },
          { from: 'meier', to: 'bauern', kind: 'ueberwacht' },
        ],
      },
      kinds: ['leistet', 'gewaehrt', 'waehlt'],
      solution: 'Bauern leisten dem Grundherrn; der Grundherr gewährt den Bauern',
      explanation: 'Die Bauern leisten Abgaben und Dienste. Der Herr gewährt ihnen Land und Schutz.',
    }),
  ],
  [
    'verzeichnis',
    'Klöster ließen aufschreiben, was ihre Höfe liefern und leisten mussten. Solche Verzeichnisse heißen Urbare.',
    source({
      mode: 'text',
      question: 'Ein Abgabenverzeichnis: Was ist eine Abgabe, was ein Dienst?',
      source: example('Eintrag in einem Abgabenverzeichnis', 900),
      categories: ['Abgabe (Sachen)', 'Dienst (Arbeit)'],
      segments: [
        { text: 'Der Hof des Arno gibt jedes Jahr ein Schwein.', category: 'Abgabe (Sachen)' },
        { text: 'Er liefert drei Hühner und fünfzehn Eier.', category: 'Abgabe (Sachen)' },
        { text: 'Er pflügt das Feld des Herrn.', category: 'Dienst (Arbeit)' },
        { text: 'Er arbeitet drei Tage in der Woche auf dem Fronhof.', category: 'Dienst (Arbeit)' },
        { text: 'Sein Haus steht am Bach.' },
      ],
      solution: 'Abgaben: Sätze 1 und 2; Dienste: Sätze 3 und 4',
      explanation: 'Schwein, Hühner und Eier werden abgeliefert. Pflügen und Arbeitstage sind Dienste.',
    }),
  ],
  [
    'klage',
    'Viele Bauern des Mittelalters waren von einem Grundherrn abhängig. Wie stark, war je nach Ort und Zeit verschieden.',
    source({
      mode: 'evidence',
      question: 'Tippe die zwei Teile an, die zeigen: Die Bäuerin ist nicht frei.',
      statement: 'Die Familie ist an den Herrn gebunden.',
      source: example('Eine Bäuerin erzählt', 1100),
      segments: [
        { text: 'Ohne Erlaubnis des Herrn dürfen wir nicht fortziehen.', evidence: true },
        { text: 'Unser Sohn mag gern Äpfel.' },
        { text: 'Meine Tochter muss den Herrn fragen, bevor sie auswärts heiratet.', evidence: true },
        { text: 'Gestern hat es geschneit.' },
      ],
      solution: 'das Verbot fortzuziehen und die nötige Heiratserlaubnis',
      explanation: 'Wegzug und Heirat hingen vom Herrn ab. Das zeigt die persönliche Bindung.',
    }),
  ],
  [
    'zeitstrahl',
    'Das Kloster Prüm in der Eifel ließ ein großes Verzeichnis seiner Güter anlegen. Erhalten ist es durch eine spätere Abschrift.',
    timeline({
      mode: 'place',
      question: 'Rund um das Verzeichnis von Prüm: Lege die drei Einträge auf den Zeitstrahl.',
      axis: { min: 800, max: 1600, step: 10, tickStep: 200 },
      events: [
        { label: 'Verzeichnis des Klosters Prüm', year: 890, tolerance: 30 },
        { label: 'Abschrift durch Caesarius', year: 1220, tolerance: 30 },
        { label: 'Großer Bauernkrieg', year: 1520, tolerance: 30 },
      ],
      solution: '893, 1222, 1525',
      explanation: 'Das Prümer Urbar entstand 893, Caesarius schrieb es 1222 ab, der Bauernkrieg folgte 1525.',
    }),
  ],
  [
    'dauer',
    'Vom Prümer Verzeichnis ist das Original verloren. Wir kennen es aus einer Abschrift von 1222.',
    timeline({
      mode: 'duration',
      question: 'Wie viele Jahre liegen zwischen dem Verzeichnis (893) und der Abschrift (1222)?',
      axis: { min: 800, max: 1300, step: 1, tickStep: 100 },
      from: 893,
      to: 1222,
      solution: '329 Jahre',
      explanation: '1222 minus 893 sind 329 Jahre.',
    }),
  ],
  [
    'fruchtfolge',
    'Bei der Dreifelderwirtschaft war das Ackerland in drei Teile geteilt. Ihre Nutzung wechselte von Jahr zu Jahr.',
    sort(
      'Ein Feld durchläuft drei Jahre. Ordne, beginnend mit der Aussaat im Herbst.',
      ['Wintergetreide wie Roggen', 'Sommergetreide wie Hafer', 'Brache ohne Aussaat'],
      'Auf Wintergetreide folgt Sommergetreide, dann ruht das Feld als Brache.',
    ),
  ],
  [
    'jahr',
    'Das Arbeitsjahr der Bauern richtete sich nach den Jahreszeiten. Monatsbilder in Handschriften zeigen solche Arbeiten.',
    match(
      'Ordne jeder Jahreszeit eine typische Arbeit zu.',
      [
        ['Frühjahr', 'Hafer und Gerste säen'],
        ['Sommer', 'Heu und Getreide ernten'],
        ['Herbst', 'Wintergetreide säen'],
        ['Winter', 'Korn dreschen und Geräte ausbessern'],
      ],
      'Salz aus einem Bergwerk fördern',
      'Sommergetreide wird im Frühjahr gesät, geerntet wird im Sommer, Wintersaat im Herbst, gedroschen oft im Winter.',
    ),
  ],
  [
    'begriffe',
    'Teile und Personen einer Grundherrschaft hatten eigene Namen. Sie begegnen uns in Verzeichnissen der Klöster.',
    match(
      'Ordne Begriff und Erklärung.',
      [
        ['Salland', 'Land, das der Herr selbst bewirtschaften lässt'],
        ['Hufe', 'Bauernstelle mit Land für eine Familie'],
        ['Meier', 'Verwalter des Herrenhofs'],
        ['Allmende', 'von allen im Dorf genutztes Land'],
      ],
      'Priester, der im Dorf die Messe liest',
      'Salland und Hufen teilen das Land, der Meier verwaltet, die Allmende dient allen.',
    ),
  ],
  [
    'abgabe-dienst',
    'Bauern zahlten selten mit Geld. Sie gaben von dem, was der Hof hervorbrachte, oder arbeiteten selbst.',
    classify(
      'Abgabe oder Frondienst?',
      ['Abgabe', 'Frondienst'],
      [
        ['Säcke mit Korn abliefern', 0],
        ['Hühner zu Ostern bringen', 0],
        ['Käse und Eier abgeben', 0],
        ['Zäune am Herrenhof bauen', 1],
        ['Die Ernte des Herrn einbringen', 1],
        ['Holz für den Herrn anfahren', 1],
      ],
      'Abgaben sind Güter, Frondienste sind Arbeit.',
    ),
  ],
  [
    'wandel',
    'Die Grundherrschaft blieb nicht immer gleich. Vom 12. Jahrhundert an veränderte sie sich in vielen Gegenden.',
    cause(
      'Ordne jeder Ursache ihre Folge zu.',
      [
        ['Ein Feld bleibt als Brache liegen', 'Der Boden erholt sich und dient als Weide'],
        ['Geld wird im Handel wichtiger', 'Manche Dienste werden durch Zahlungen ersetzt'],
        ['Städte bieten Freiheit und Arbeit', 'Manche Abhängige verlassen das Land'],
        ['Unfreie fliehen oder fehlen', 'Herren bieten teils bessere Bedingungen'],
      ],
      'Ackerbau, Geld und Städte veränderten das Verhältnis zwischen Herren und Bauern.',
    ),
  ],
  [
    'monatsbild',
    'Die „Très Riches Heures“ sind ein Gebetbuch, das für den Herzog von Berry gemalt wurde. Seine Monatsbilder stammen aus dem 15. Jahrhundert und zeigen auch Arbeit auf dem Land.',
    source({
      mode: 'image',
      question: 'Das Monatsbild März: Welche Arbeit oder welches Bauwerk ist an den Punkten zu sehen?',
      source: { author: 'Brüder von Limburg und Nachfolger', title: 'Les Très Riches Heures du duc de Berry, März', year: 1412, reference: 'zwischen 1412 und 1416 begonnen, später vollendet', kind: 'original' },
      image: {
        src: '/history/ge-k6-monatsbild-maerz.jpg',
        alt: 'Gemaltes Kalenderblatt: unter einem Himmelsbogen eine Landschaft mit Mauern, Feldern, Menschen und Tieren',
        attribution: 'Brüder von Limburg / Barthélemy d’Eyck, gemeinfrei, Wikimedia Commons',
        width: 960,
        height: 1550,
      },
      points: [
        { x: 67, y: 80, meaning: 'Pflügen mit einem Ochsengespann', detail: 'Vordergrund' },
        { x: 27, y: 65, meaning: 'Beschneiden der Weinstöcke', detail: 'ummauertes Feld links' },
        { x: 35, y: 54, meaning: 'Hüten der Schafe mit einem Hund', detail: 'Wiese oben links' },
        { x: 55, y: 39, meaning: 'Schloss eines mächtigen Herrn', detail: 'Hintergrund' },
      ],
      distractors: ['Ernte des Getreides mit der Sichel', 'Dreschen des Korns in der Scheune'],
      solution: 'unten Pflügen, links Weinschnitt, oben links Schafehüten, hinten das Schloss',
      explanation: 'Im März wurde gepflügt und der Wein beschnitten. Das Bild wurde für einen reichen Herrn gemalt, nicht für die Bauern.',
    }),
  ],
  [
    'meierbericht',
    'Verwalter mussten dem Grundherrn über den Hof berichten. In Berichten stehen oft auch Meinungen.',
    source({
      mode: 'text',
      question: 'Ein Bericht vom Fronhof: Was ist eine Beobachtung, was ein Urteil?',
      source: example('Bericht eines Verwalters', 900),
      categories: ['Beobachtung', 'Urteil'],
      segments: [
        { text: 'Am Montag pflügten vier Bauern das Feld am Bach.', category: 'Beobachtung' },
        { text: 'Die Männer arbeiten viel zu langsam.', category: 'Urteil' },
        { text: 'Eine Familie brachte zwölf Eier.', category: 'Beobachtung' },
        { text: 'So schlechte Arbeit hat es noch nie gegeben.', category: 'Urteil' },
      ],
      solution: 'Beobachtungen: Sätze 1 und 3; Urteile: Sätze 2 und 4',
      explanation: 'Wer wann was getan oder geliefert hat, lässt sich prüfen. „Viel zu langsam“ und „so schlecht wie nie“ sind Urteile.',
    }),
  ],
  [
    'frondienste',
    'Ein Teil der Pflichten bestand aus Arbeit für den Herrn. Sie fiel oft gerade dann an, wenn auch die eigenen Felder Arbeit machten.',
    multi(
      'Was gehörte zu den Frondiensten? Wähle zwei.',
      ['Das Feld des Herrn pflügen', 'Fuhren mit dem eigenen Gespann leisten'],
      ['Den König in Frankfurt mitwählen', 'Über den Grundherrn Gericht halten', 'Eigene Münzen für das Dorf prägen'],
      'Pflügen und Fahren waren Arbeitsleistungen. Wählen, Richten und Münzen gehörten nicht dazu.',
    ),
  ],
  [
    'urbar-grenzen',
    'Ein Urbar ist ein Güterverzeichnis. Der Grundherr ließ es anlegen, um einen Überblick über Höfe und Einkünfte zu haben.',
    mc(
      'Was kann man aus einem Urbar allein nicht sicher erfahren?',
      'Wie die Bauern ihre Pflichten empfanden',
      ['Welche Güter ein Hof liefern sollte', 'Welche Höfe zum Kloster gehörten', 'Welche Arbeiten verlangt wurden'],
      'Das Urbar hält Forderungen des Herrn fest, nicht die Gefühle der Betroffenen.',
    ),
  ],
  [
    'ertrag',
    'Die Dreifelderwirtschaft setzte sich im Mittelalter allmählich durch. Auf den Feldern wechselte die Nutzung von Jahr zu Jahr.',
    mc(
      'Warum brachte die Dreifelderwirtschaft mehr Ertrag als zwei Felder?',
      'Ein Drittel lag brach statt der Hälfte',
      ['Die Felder wurden nun künstlich bewässert', 'Jedes Feld trug drei Ernten im Jahr', 'Seitdem gab es gar keine Brache mehr'],
      'Weil weniger Land ruhte, konnte jedes Jahr mehr angebaut werden.',
    ),
  ],
])

export const GESCHICHTE_6_NEU_E_GENERATORS: Record<string, Topic['generate']> = {
  'ge-k6-lb2-mittelalter__neu': MITTELALTER,
  'ge-k6-lb2-frankenreich__neu': FRANKENREICH,
  'ge-k6-lb2-reichsbildung__neu': REICHSBILDUNG,
  'ge-k6-lb2-missionierung__neu': MISSIONIERUNG,
  'ge-k6-lb2-ostkolonisation__neu': OSTKOLONISATION,
  'ge-k6-lb2-heiliges-reich__neu': HEILIGES_REICH,
  'ge-k6-lb2-weltlich-geistlich__neu': WELTLICH_GEISTLICH,
  'ge-k6-lb2-lehnswesen__neu': LEHNSWESEN,
  'ge-k6-lb2-grundherrschaft__neu': GRUNDHERRSCHAFT,
}
