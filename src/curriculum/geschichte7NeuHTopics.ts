/**
 * Geschichte Klasse 7, LB1 „Aufbruch in die Neuzeit“ und LB4 „Legitimation“ (Paket H).
 * Neu-Kopien und Füllungen leerer Themen, gesperrt bis zur Freigabe.
 * Belege: docs/lehrplan-mapping/geschichte-belege-h.md.
 *
 * Reformation hier nur Luther bis 1555 und der Dreißigjährige Krieg; Bauernkrieg, Sachsen und
 * katholische Reform gehören zu den Wahlbereichen.
 */
import type { Rng } from '../lib/rng'
import { bioFw, classifySlotsTask, matchTermsTask, shuffleChoices, sortChronologyTask } from './biologieHelpers'
import { constitutionTask, type ConstitutionTaskInput } from './constitutionTaskHelpers'
import { historyMapTask, type HistoryMapTaskInput } from './historyMapTaskHelpers'
import { sourceAnalysisTask, type SourceAnalysisTaskInput } from './sourceAnalysisTaskHelpers'
import { causeEffectTask, choicePickTask, multiSelectTask, textTask } from './taskHelpers'
import { timelineTask, type TimelineTaskInput } from './timelineTaskHelpers'
import type { Task, Topic } from './types'

type Build = (rng: Rng) => Task
/** [Schlüssel, Fachwissen (verrät die Lösung nicht), Aufgabe, gemeinsamer Fakt (höchstens einmal je Runde)] */
type Item = [key: string, wissen: string, build: Build, fact?: string]

const fw = (text: string, page: string) =>
  bioFw(text, `Wikipedia: ${page}`, `https://de.wikipedia.org/wiki/${encodeURIComponent(page.replace(/ /g, '_'))}`)

function topic(name: string, page: string, items: Item[]): Topic['generate'] {
  return (rng) => {
    const [key, wissen, build, fact] = items[Math.floor(rng() * items.length)]!
    const dedupeKey = `ge:k7h:${name}:${key}`
    return {
      ...build(rng),
      dedupeKey,
      contentIds: [`ge:k7h:${name}:${fact ?? key}`],
      fachwissen: fw(wissen, page),
    }
  }
}

const NO_FW = bioFw('')

const mc = (question: string, correct: string, wrong: string[], explanation: string): Build => (rng) =>
  choicePickTask({ question, choices: shuffleChoices(rng, [correct, ...wrong], correct), correct, solution: correct, explanation })

const multi = (question: string, correct: string[], wrong: string[], explanation: string): Build => (rng) =>
  multiSelectTask({
    question,
    choices: shuffleChoices(rng, [...correct, ...wrong], correct[0]!),
    correct,
    solution: correct.join('; '),
    explanation,
  })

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

const gap = (question: string, accepted: string[], explanation: string): Build => () =>
  textTask({ question, accepted, solution: accepted[0]!, explanation })

const timeline = (input: TimelineTaskInput): Build => () => timelineTask(input)
const source = (input: SourceAnalysisTaskInput): Build => () => sourceAnalysisTask(input)
const map = (input: HistoryMapTaskInput): Build => () => historyMapTask(input)
const scheme = (input: ConstitutionTaskInput): Build => () => constitutionTask(input)

/** Selbst geschriebene Texte sind immer als erfunden gekennzeichnet. */
const example = (title: string) => ({
  author: 'TaskTrophy',
  title,
  year: 2026,
  reference: 'erfundener Beispieltext',
  kind: 'example' as const,
})

// ---------------------------------------------------------------------------
// 1. Überblick: Epochenwende, Weltbild alt und neu, Gleichzeitigkeit
// ---------------------------------------------------------------------------
const NEUZEIT = topic('neuzeit', 'Frühe Neuzeit', [
  [
    'wende-spanne',
    'Zwischen Mittelalter und Neuzeit gibt es keinen festen Stichtag. Historiker nennen mehrere Ereignisse, die den Übergang anzeigen.',
    timeline({
      mode: 'span',
      question: 'Von Gutenbergs Erfindung des Buchdrucks bis zu Luthers 95 Thesen: Ziehe diesen Zeitraum auf dem Zeitstrahl auf.',
      axis: { min: 1300, max: 1700, step: 10, tickStep: 100 },
      from: 1450,
      to: 1520,
      tolerance: 10,
      solution: 'etwa 1450 bis etwa 1520',
      explanation: 'Gutenberg druckte um 1450, Luthers Thesen stammen von 1517. Dazwischen liegen mehrere Umbrüche.',
    }),
    'daten',
  ],
  [
    'wende-ereignisse',
    'Mehrere Entwicklungen verliefen ungefähr in derselben Zeit. Sie beeinflussten sich gegenseitig, hatten aber verschiedene Ursachen.',
    timeline({
      mode: 'place',
      question: 'Lege die vier Ereignisse auf den Zeitstrahl.',
      axis: { min: 1430, max: 1600, step: 1, tickStep: 50 },
      events: [
        { label: 'Konstantinopel wird erobert', year: 1453, tolerance: 8 },
        { label: 'Kolumbus landet in der Karibik', year: 1492, tolerance: 8 },
        { label: 'Luthers 95 Thesen', year: 1517, tolerance: 8 },
        { label: 'Kopernikus’ Buch erscheint', year: 1543, tolerance: 8 },
      ],
      solution: '1453, 1492, 1517, 1543',
      explanation: '1453 eroberten die Osmanen Konstantinopel, 1492 erreichte Kolumbus die Karibik, 1517 folgten Luthers Thesen, 1543 das Buch von Kopernikus.',
    }),
    'daten',
  ],
  [
    'gleichzeitig',
    'Gleichzeitigkeit heißt: Verschiedene Dinge geschehen zur selben Zeit an verschiedenen Orten. So lassen sich Zusammenhänge erkennen.',
    mc(
      'Was geschah etwa zur selben Zeit, als Kolumbus 1492 zum ersten Mal in die Karibik segelte?',
      'Leonardo da Vinci arbeitete in Mailand',
      ['Karl der Große regierte sein Frankenreich', 'Der Dreißigjährige Krieg verwüstete Böhmen', 'Die ersten Kreuzfahrer zogen nach Jerusalem'],
      'Leonardo lebte um 1490 in Mailand. Karl und die Kreuzfahrer sind viel früher, der Dreißigjährige Krieg viel später.',
    ),
    'daten',
  ],
  [
    'alt-neu',
    'Weltbild heißt, wie Menschen sich die Welt und ihren Platz darin vorstellen. Es ändert sich langsam und nicht bei allen gleich.',
    classify(
      'Eher mittelalterlich oder eher neu in der Zeit um 1500?',
      ['eher mittelalterlich', 'eher neu um 1500'],
      [
        ['Die Erde steht in der Mitte des Weltalls', 0],
        ['Wissen stammt vor allem aus anerkannten alten Büchern', 0],
        ['Gelehrte prüfen Behauptungen durch eigene Beobachtung', 1],
        ['Gedruckte Flugschriften erreichen viele Leser', 1],
      ],
      'Das Bild von der Erde in der Mitte und das Vertrauen auf alte Autoritäten waren verbreitet. Neu waren eigene Beobachtung und massenhafter Druck.',
    ),
  ],
  [
    'kontinuitaet',
    'Auch in einer Zeit des Umbruchs bleibt vieles bestehen. Man spricht dann von Kontinuität.',
    classify(
      'Was blieb um 1500 im Alltag bestehen, was war neu?',
      ['blieb bestehen', 'war neu'],
      [
        ['Die meisten Menschen leben von der Landwirtschaft', 0],
        ['Der Glaube an Gott prägt das Leben', 0],
        ['Europäische Schiffe queren den Atlantik regelmäßig', 1],
        ['Bücher lassen sich in hoher Zahl drucken', 1],
      ],
      'Bauern und Glaube prägten den Alltag weiterhin. Regelmäßige Atlantikfahrten und Buchdruck waren neu.',
    ),
  ],
  [
    'folgen',
    'Neue Techniken und neue Erfahrungen wirkten aufeinander. Ursachen haben oft mehrere Folgen.',
    cause(
      'Ordne jeder Ursache ihre Folge zu.',
      [
        ['Flugschriften werden billig gedruckt', 'Streitfragen werden rasch im ganzen Reich bekannt'],
        ['Die Osmanen beherrschen Handelswege im Osten', 'Europäer suchen neue Wege nach Asien'],
        ['Seefahrer berichten von unbekannten Ländern', 'Alte Weltkarten müssen neu gezeichnet werden'],
      ],
      'Druck beschleunigt die Debatte, gesperrte Wege regen Suche an und Berichte verändern die Karten.',
    ),
  ],
  [
    'karte-zentren',
    'Neue Ideen entstanden nicht überall gleichzeitig. Städte mit Handel, Universitäten und Druckereien waren wichtige Knotenpunkte.',
    map({
      mode: 'select',
      map: 'europa',
      question: 'Tippe die Stadt an, in der Gutenberg um 1450 den Buchdruck entwickelte, und die Stadt, in der die Medici Kunst förderten.',
      places: ['mainz', { id: 'florenz', name: 'Florenz', lon: 11.26, lat: 43.77 }, 'london', 'madrid', 'moskau', 'wien'],
      targets: ['mainz', 'florenz'],
      names: true,
      solution: 'Mainz und Florenz',
      explanation: 'Gutenberg arbeitete in Mainz. In Florenz waren die Medici bedeutende Förderer der Künste.',
    }),
    'zentren',
  ],
  [
    'quelle-urteil',
    'Eine Quelle stammt aus der Zeit selbst, eine Darstellung berichtet später darüber. In beiden stehen Tatsachen und Wertungen.',
    source({
      mode: 'text',
      question: 'Ein Schulbuchtext über die Zeit um 1500: Welche Sätze nennen eine Tatsache, welche werten?',
      source: example('Über den Beginn der Neuzeit'),
      categories: ['Tatsache', 'Wertung'],
      segments: [
        { text: 'Im 15. Jahrhundert wurde in Europa mit beweglichen Lettern gedruckt.', category: 'Tatsache' },
        { text: 'Das war die großartigste Erfindung aller Zeiten.', category: 'Wertung' },
        { text: 'Seefahrer aus Europa überquerten den Atlantik.', category: 'Tatsache' },
        { text: 'Endlich hörte das finstere Mittelalter auf.', category: 'Wertung' },
        { text: 'Schauen wir nun genauer hin.' },
      ],
      solution: 'Tatsachen: Sätze 1 und 3; Wertungen: Sätze 2 und 4',
      explanation: 'Druck und Atlantikfahrt lassen sich prüfen. „Großartigste“ und „finster“ sind Urteile späterer Betrachter.',
    }),
  ],
  [
    'perspektiven',
    'Ein Ereignis sieht je nach Standpunkt verschieden aus. Gute Geschichtsarbeit fragt nach mehreren Sichtweisen.',
    source({
      mode: 'text',
      question: 'Zwei erfundene Stimmen zum Jahr 1492: Wessen Sicht hört man?',
      source: example('Zwei Blickwinkel'),
      categories: ['Sicht aus Europa', 'Sicht der Inselbewohner'],
      segments: [
        { text: 'Wir haben eine neue Route gefunden, die Ruhm und Gold verspricht.', category: 'Sicht aus Europa' },
        { text: 'Fremde sind an unserem Strand gelandet, die wir nicht eingeladen haben.', category: 'Sicht der Inselbewohner' },
        { text: 'Der Papst soll uns das Land bestätigen.', category: 'Sicht aus Europa' },
        { text: 'Sie nehmen unsere Leute mit auf ihre Schiffe.', category: 'Sicht der Inselbewohner' },
        { text: 'Am Morgen war der Himmel klar.' },
      ],
      solution: 'Europa: Sätze 1 und 3; Inselbewohner: Sätze 2 und 4',
      explanation: 'Für die Europäer war es eine „Entdeckung“, für die Bewohner eine Ankunft von Fremden. Der letzte Satz zeigt keinen Standpunkt.',
    }),
  ],
  [
    'begriff-entdeckung',
    'Wörter lenken den Blick. Deshalb prüft man, aus wessen Sicht sie formuliert sind.',
    mc(
      'Warum ist das Wort „Entdeckung Amerikas“ nicht unproblematisch?',
      'Dort lebten längst Menschen mit eigenen Kulturen',
      ['Kolumbus hat Amerika nach heutigem Wissen nie betreten', 'Die Europäer segelten dorthin erst viele Jahrhunderte später', 'Das Wort „Entdeckung“ gab es damals in Europa noch nicht'],
      'Aus Sicht der Bewohner wurde nichts entdeckt. Ihr Kontinent war lange besiedelt.',
    ),
    'entdeckung-wort',
  ],
  [
    'weltbild-satz',
    'Die Vorstellung von der Erde und dem Kosmos wurde durch Beobachtung und Rechnung neu geprüft. Kopernikus stellte 1543 sein Modell vor.',
    mc(
      'Was bedeutet der Ausdruck „Wandel des Weltbildes“ am besten?',
      'Menschen sehen die Welt und ihren Platz anders',
      ['Die Erdoberfläche verändert sich durch Vulkane', 'Alle Menschen wechseln auf einen Schlag die Religion', 'Eine neue Landkarte ersetzt alle alten Bücher'],
      'Gemeint sind Vorstellungen und Deutungen. Dieser Wandel dauerte lange.',
    ),
  ],
  [
    'ketten',
    'Einige Voraussetzungen kamen vor anderen. Eine Reihenfolge zeigt, was auf was aufbauen konnte.',
    sort(
      'Ordne vom frühesten zum spätesten Ereignis.',
      ['Gutenberg druckt seine Bibel', 'Kolumbus segelt nach Westen', 'Luther veröffentlicht 95 Thesen', 'Der Dreißigjährige Krieg beginnt'],
      'Gutenberg-Bibel um 1452 bis 1454, Kolumbus 1492, Thesen 1517, Krieg ab 1618.',
    ),
    'daten',
  ],
  [
    'jahr-druck',
    'Die Frühe Neuzeit dauert länger als die bekannte Wendezeit um 1500. Sie reicht bis etwa zur Französischen Revolution.',
    gap(
      'Wie heißt die Epoche, die nach der Antike und vor der Neuzeit liegt?',
      ['Mittelalter', 'das Mittelalter'],
      'Man nennt sie „Mittelalter“, weil sie aus späterer Sicht in der Mitte lag.',
    ),
  ],
  [
    'vergleich-karten',
    'Karten zeigen, was ihre Zeichner wussten und für wichtig hielten. Neue Fahrten veränderten den Kartenbestand.',
    match(
      'Ordne jeder Darstellung der Erde die passende Beschreibung zu.',
      [
        ['Weltkarte um 1300', 'Jerusalem steht oft in der Mitte, Glaube ordnet den Raum'],
        ['Weltkarte von Waldseemüller 1507', 'Erstmals steht „America“ auf einer Weltkarte'],
        ['Heutiger Globus', 'Alle Kontinente sind durch Messungen erfasst'],
      ],
      'Zeigt nur die Straßen des Römischen Reiches',
      'Mittelalterliche Weltkarten ordneten die Welt nach religiösen Gesichtspunkten. Die Karte von 1507 nennt „America“.',
    ),
  ],
  [
    'menschenbild',
    'In der Zeit um 1500 betonten Gelehrte stärker die Fähigkeiten einzelner Menschen. Gleichzeitig blieb der Glaube für die meisten wichtig.',
    multi(
      'Was passt zum neuen Blick auf den Menschen um 1500? Wähle zwei.',
      ['Künstler signieren Werke und werden berühmt', 'Gelehrte betonen Bildung und eigenes Urteil'],
      ['Niemand darf den eigenen Stand je verändern', 'Alle Menschen erhalten ein gleiches Wahlrecht', 'Religion spielt für niemanden mehr eine Rolle'],
      'Einzelne Personen und ihre Bildung rückten stärker in den Blick. Ständeordnung und Glaube blieben bedeutsam.',
    ),
  ],
  [
    'quellen-arten',
    'Für die Zeit um 1500 gibt es viele Zeugnisse. Jede Art verrät etwas anderes. Zusammen ergeben sie ein genaueres Bild der Zeit.',
    match(
      'Ordne jedem Zeugnis seine Art zu.',
      [
        ['Bordbuch eines Seefahrers', 'Schriftquelle'],
        ['Druckerpresse aus alter Werkstatt', 'Sachquelle'],
        ['Gemälde eines Zeitgenossen', 'Bildquelle'],
        ['Heutiger Roman über Kolumbus', 'spätere Erzählung, keine Quelle der Zeit'],
      ],
      'Tonquelle',
      'Ein Bordbuch ist Text, eine Presse ein Gegenstand, ein Gemälde ein Bild. Der Roman entstand viel später.',
    ),
  ],
])

// ---------------------------------------------------------------------------
// 2. Renaissance: Kunst, Perspektive, Körper, Architektur, Mäzene, Antikenbezug
// ---------------------------------------------------------------------------
const RENAISSANCE = topic('renaissance', 'Renaissance', [
  [
    'wort',
    'Der Begriff wurde in der Kunstgeschichte benutzt, um eine Epoche zu kennzeichnen. Vasari sprach im 16. Jahrhundert von einem Neuanfang der Künste.',
    gap(
      'Das französische Wort „Renaissance“ bedeutet auf Deutsch: Wieder___. Ergänze das Wort.',
      ['Wiedergeburt', 'geburt'],
      'Renaissance heißt „Wiedergeburt“, gemeint ist vor allem die Antike.',
    ),
    'wort',
  ],
  [
    'antike',
    'Künstler der Zeit studierten Ruinen, Statuen und antike Schriften. Sie wollten von den alten Vorbildern lernen.',
    multi(
      'Worin zeigt sich der Antikenbezug der Renaissance? Wähle zwei.',
      ['Säulen und Rundbögen nach römischem Vorbild', 'Darstellungen nackter Körper wie bei antiken Statuen'],
      ['Spitzbögen und hohe Fenster wie bei Kathedralen', 'Goldgrund hinter Heiligen wie in alten Altären', 'Flache Figuren ohne Raumtiefe wie auf Ikonen'],
      'Säulen, Rundbögen und die Darstellung des Körpers griffen antike Vorbilder auf.',
    ),
    'antike',
  ],
  [
    'perspektive-regel',
    'Um 1420 entwickelte der Baumeister Brunelleschi Regeln, wie man Raumtiefe auf einer Fläche darstellt. Viele Maler in Florenz griffen diese Regeln bald auf.',
    mc(
      'Was erreicht ein Maler mit der Zentralperspektive?',
      'Die Fläche wirkt wie ein tiefer Raum',
      ['Die Farben bleiben viel länger erhalten', 'Alle Figuren werden gleich groß gemalt', 'Die Schatten verschwinden ganz aus dem Bild'],
      'Linien laufen in einem Punkt zusammen. Dadurch wirkt das Bild räumlich.',
    ),
    'perspektive',
  ],
  [
    'vergleich-bild',
    'Mittelalterliche Bilder sollten vor allem religiöse Bedeutung zeigen. Renaissancebilder achteten stärker auf die sichtbare Wirklichkeit.',
    classify(
      'Mittelalterliche oder Renaissance-Darstellung?',
      ['eher mittelalterlich', 'eher Renaissance'],
      [
        ['Goldgrund statt einer Landschaft', 0],
        ['Wichtige Figuren sind viel größer als andere', 0],
        ['Landschaft mit Tiefe und Fluchtlinien', 1],
        ['Muskeln und Gelenke wirken wie bei echten Menschen', 1],
      ],
      'Goldgrund und Bedeutungsgröße sind typisch für viele mittelalterliche Werke. Tiefenraum und Körperstudien kennzeichnen die Renaissance.',
    ),
    'vergleich',
  ],
  [
    'vitruv-bild',
    'Leonardo zeichnete um 1490 eine Figur nach Überlegungen des römischen Baumeisters Vitruv. Die Zeichnung liegt in Venedig.',
    source({
      mode: 'image',
      question: 'Leonardos Studie eines Menschen: Was zeigen die Stellen? Ordne die Deutungen zu.',
      source: {
        author: 'Leonardo da Vinci',
        title: 'Proportionsstudie nach Vitruv',
        year: 1490,
        reference: 'um 1490, Gallerie dell’Accademia, Venedig; Foto: Luc Viatour',
        kind: 'original',
      },
      image: {
        src: '/history/ge-k7h-vitruv.jpg',
        alt: 'Zeichnung eines Mannes mit zwei übereinandergelegten Arm- und Beinstellungen in einem Kreis und einem Quadrat, darüber und darunter Schrift',
        attribution: 'Leonardo da Vinci, Foto Luc Viatour, gemeinfrei (Wikimedia Commons)',
        width: 500,
        height: 680,
      },
      points: [
        { x: 50, y: 10, meaning: 'Notizen des Künstlers in Spiegelschrift' },
        { x: 15, y: 73, meaning: 'Quadrat: Armspanne gleich Körpergröße' },
        { x: 23, y: 27, meaning: 'Zwei Armstellungen in einer Figur' },
      ],
      solution: 'oben die Schrift, links die beiden Armstellungen, unten links die Ecke des Quadrats',
      explanation: 'Leonardo verbindet Messen, Schreiben und Beobachten. Das zeigt das neue Interesse am Körper.',
    }),
    'vitruv',
  ],
  [
    'leonardo-arbeit',
    'Leonardo war Maler, Ingenieur und Forscher. Er führte viele Notizbücher mit Skizzen.',
    multi(
      'Womit beschäftigte sich Leonardo da Vinci? Wähle drei.',
      ['Studien zum Bau des menschlichen Körpers', 'Entwürfe für Maschinen und Fluggeräte', 'Gemälde wie das Abendmahl und die Mona Lisa'],
      ['Übersetzung der Bibel ins Deutsche', 'Leitung der Seefahrt nach Indien'],
      'Leonardo sezierte, zeichnete Maschinen und malte das Abendmahl.',
    ),
  ],
  [
    'kuppel',
    'In Florenz sollte die Kirche Santa Maria del Fiore eine gewaltige Kuppel erhalten. Die Bauleute mussten dafür neue Lösungen finden.',
    mc(
      'Wer baute die große Kuppel des Doms von Florenz?',
      'Filippo Brunelleschi',
      ['Leonardo da Vinci', 'Giorgio Vasari', 'Cosimo de’ Medici'],
      'Brunelleschi setzte sich im Wettbewerb durch. 1436 war die Kuppel fertig.',
    ),
    'brunelleschi',
  ],
  [
    'mazen',
    'Große Kunstwerke waren teuer. Reiche Familien, Städte und die Kirche bezahlten die Arbeit.',
    match(
      'Ordne jedem Begriff oder Namen die passende Erklärung zu.',
      [
        ['Mäzen', 'bezahlt und fördert Künstler'],
        ['Cosimo de’ Medici', 'Bankier in Florenz, der die Künste förderte'],
        ['Auftrag der Kirche', 'führt zu Altarbildern und Kirchenschmuck'],
        ['Werkstatt', 'Meister und Gehilfen arbeiten zusammen'],
      ],
      'Künstler arbeiten ganz ohne Bezahlung',
      'Mäzene wie die Medici finanzierten Künstler. In Werkstätten entstanden die Aufträge.',
    ),
    'mazen',
  ],
  [
    'mazen-gruende',
    'Wer Kunst bezahlte, verfolgte oft mehrere Ziele. Glaube, Ansehen und Macht spielten zusammen.',
    cause(
      'Ordne jeder Ursache ihre Folge zu.',
      [
        ['Eine Bankiersfamilie will Ansehen gewinnen', 'Sie bezahlt prächtige Bauten und Kunstwerke'],
        ['Handelsstädte werden reich', 'Mehr Geld steht für Künstler zur Verfügung'],
        ['Künstler studieren antike Statuen', 'Sie stellen Körper natürlicher dar'],
      ],
      'Ansehen, Reichtum und Studium wirkten zusammen.',
    ),
  ],
  [
    'ablauf',
    'Die Renaissance begann in Italien, vor allem in Florenz. Sie breitete sich später nach Norden aus.',
    timeline({
      mode: 'place',
      question: 'Lege die Werke und Ereignisse auf den Zeitstrahl.',
      axis: { min: 1400, max: 1560, step: 1, tickStep: 50 },
      events: [
        { label: 'Kuppel in Florenz wird fertig', year: 1436, tolerance: 12 },
        { label: 'Leonardo zeichnet den Vitruvmenschen', year: 1490, tolerance: 8 },
        { label: 'Vasaris Buch über Künstler erscheint', year: 1550, tolerance: 12 },
      ],
      solution: '1436, um 1490, 1550',
      explanation: '1436 war die Kuppel fertig, um 1490 entstand die Studie, 1550 erschienen Vasaris Lebensbeschreibungen.',
    }),
    'werke',
  ],
  [
    'karte-zentren',
    'Italienische Fürstenhöfe und Städte holten berühmte Künstler zu sich. Leonardo arbeitete viele Jahre für den Herzog Ludovico Sforza.',
    map({
      mode: 'select',
      map: 'europa',
      question: 'Tippe die Stadt an, in der Leonardo sein „Abendmahl“ an die Wand eines Klosters malte.',
      places: [
        { id: 'mailand', name: 'Mailand', lon: 9.19, lat: 45.46 },
        'rom',
        'mainz',
        'wien',
        'madrid',
      ],
      targets: ['mailand'],
      names: true,
      solution: 'Mailand',
      explanation: 'Leonardo malte das Abendmahl in den 1490er Jahren im Kloster Santa Maria delle Grazie in Mailand.',
    }),
    'zentren',
  ],
  [
    'vasari-urteil',
    'Vasari war selbst Künstler und bewunderte die Kunst seiner Zeit. Seine Bücher sind eine wichtige, aber parteiische Quelle.',
    source({
      mode: 'text',
      question: 'Ein erfundener Text eines Kunstfreundes: Trenne Beschreibung und Lob.',
      source: example('Besuch in einer Florentiner Werkstatt'),
      categories: ['Beschreibung', 'Lob oder Wertung'],
      segments: [
        { text: 'Der Meister zeichnet die Hand eines Modells.', category: 'Beschreibung' },
        { text: 'Kein Mensch kann je schöner malen als er.', category: 'Lob oder Wertung' },
        { text: 'Ein Gehilfe mischt Farben an.', category: 'Beschreibung' },
        { text: 'Sein Werk ist das herrlichste aller Zeiten.', category: 'Lob oder Wertung' },
        { text: 'Ich komme morgen wieder.' },
      ],
      solution: 'Beschreibung: Sätze 1 und 3; Wertung: Sätze 2 und 4',
      explanation: 'Zeichnen und Farbmischen kann man beobachten. „Schöner“ und „herrlichste“ sind Urteile.',
    }),
  ],
  [
    'sorte-epochen',
    'Die Renaissance liegt zwischen dem späten Mittelalter und der Zeit des Barocks. Ihre Formen wirkten lange nach.',
    sort(
      'Ordne die Kunstepochen vom frühesten zum spätesten Stil.',
      ['Romanik', 'Gotik', 'Renaissance', 'Barock'],
      'Romanik und Gotik gehören ins Mittelalter, Renaissance folgt, der Barock kommt danach.',
    ),
  ],
  [
    'architektur',
    'Renaissancebaumeister legten Wert auf Maße und Ausgewogenheit. Sie übernahmen Bauformen der Antike.',
    match(
      'Ordne jedem Bau die passende Stilrichtung zu.',
      [
        ['Palast mit Rundbögen und gleichmäßiger Fassade', 'Renaissance'],
        ['Kathedrale mit Spitzbögen und Strebepfeilern', 'Gotik'],
        ['Kirche mit dicken Mauern und kleinen Rundbogenfenstern', 'Romanik'],
      ],
      'Barock mit geschwungenen Formen',
      'Rundbögen und gleichmäßige Gliederung sind typisch für die Renaissance, Spitzbögen für die Gotik, massige Mauern für die Romanik.',
    ),
  ],
  [
    'menschenbild',
    'In der Renaissance rückten einzelne Menschen und ihr Können stärker ins Blickfeld. Das zeigt sich auch in Porträts.',
    mc(
      'Warum wurden in der Renaissance häufiger Porträts einzelner Menschen gemalt?',
      'Die Person und ihr Ansehen waren wichtiger geworden',
      ['Bilder von Heiligen waren jetzt überall verboten', 'Ohne Porträt durfte niemand ein Amt übernehmen', 'Es gab noch keine anderen Motive zum Malen'],
      'Porträts zeigen das Interesse am einzelnen Menschen und dienten dem Ansehen.',
    ),
  ],
  [
    'quellenfund',
    'Antike Schriften wurden in Klöstern bewahrt und in der Renaissance neu gelesen. Auch Byzanz gab Wissen weiter.',
    cause(
      'Ordne jeder Ursache ihre Folge zu.',
      [
        ['Gelehrte suchen alte Handschriften', 'Antike Texte werden wieder bekannt'],
        ['Byzantinische Gelehrte kommen nach Italien', 'Die Kenntnis des Griechischen wächst'],
        ['Baumeister messen römische Ruinen aus', 'Sie übernehmen antike Bauformen'],
      ],
      'Handschriften, Sprachkenntnis und Messen machten antikes Wissen nutzbar.',
    ),
  ],
  [
    'fugger',
    'Jakob Fugger war einer der reichsten Kaufleute und Bankiers seiner Zeit. Geld konnte damals auch politische Entscheidungen beeinflussen.',
    cause(
      'Jakob Fugger: Ordne jeder Ursache ihre Folge zu.',
      [
        ['Fugger leiht den Habsburgern große Summen', 'Als Sicherheit erhält er Erträge aus Bergwerken'],
        ['Die Fugger bekommen Kupfer und Silber aus Bergwerken', 'Ihr Handel reicht weit über Europa hinaus'],
        ['Karl will 1519 zum König gewählt werden', 'Mit Geld von Fugger zahlt er hohe Summen an die Kurfürsten'],
      ],
      'Mit Krediten an die Habsburger und mit dem Bergbau wurden die Fugger sehr reich und einflussreich.',
    ),
    'fugger',
  ],
  [
    'fuggerei',
    'Ein Teil des Vermögens der Fugger floss in Stiftungen. Eine Wohnsiedlung für arme Familien besteht bis heute.',
    gap(
      'In welcher Stadt stiftete Jakob Fugger die Fuggerei, eine Siedlung für bedürftige Einwohner? (Stadtname)',
      ['Augsburg', 'in Augsburg'],
      'Die Fuggerei in Augsburg wurde 1521 gestiftet. Bis heute wohnen dort bedürftige Menschen für eine sehr kleine Miete.',
    ),
    'fugger-ort',
  ],
])

// ---------------------------------------------------------------------------
// 3. Humanismus und Bildung: Sprachen, Textkritik, Schulen, Erasmus, Melanchthon
// ---------------------------------------------------------------------------
const HUMANISMUS = topic('humanismus', 'Renaissance-Humanismus', [
  [
    'ad-fontes',
    'Viele Texte waren über Jahrhunderte immer wieder abgeschrieben worden. Dabei hatten sich Fehler und Erklärungen eingeschlichen.',
    mc(
      'Was meinten Humanisten mit dem Ruf „ad fontes“ (zu den Quellen)?',
      'Alte Texte im Original lesen und prüfen',
      ['Nur die Erklärungen berühmter Gelehrter lesen', 'Alte Werke durch neue Lehrbücher ersetzen', 'Antike Texte nur in Übersetzungen lesen'],
      'Man wollte an die Originaltexte zurück, statt spätere Auslegungen zu übernehmen.',
    ),
    'adfontes',
  ],
  [
    'begriff',
    'Der Name der Bewegung leitet sich vom lateinischen Wort für Menschlichkeit und Bildung ab. Sie begann mit Gelehrten wie Petrarca in Italien.',
    gap(
      'Wie heißt die Bildungsbewegung der Renaissance, die besonders Sprachen und antike Texte pflegte? (ein Wort)',
      ['Humanismus', 'der Humanismus', 'Renaissance-Humanismus', 'Renaissancehumanismus'],
      'Die Bewegung heißt Humanismus. Ihre Vertreter nennt man Humanisten.',
    ),
  ],
  [
    'studien',
    'Die Humanisten stellten neben die alten Universitätsfächer ein eigenes Bildungsprogramm. Sie orientierten sich dabei an Cicero.',
    multi(
      'Welche Fächer gehörten zu den studia humanitatis? Wähle drei.',
      ['Grammatik und alte Sprachen', 'Rhetorik, also gute Rede', 'Geschichte und Dichtung'],
      ['Medizin und Heilkunde', 'Kirchenrecht und weltliches Recht'],
      'Die humanistische Bildung umfasste Sprachen, Redekunst, Dichtung, Geschichte und Ethik.',
    ),
  ],
  [
    'erasmus-werk',
    'Erasmus von Rotterdam gab 1516 das Neue Testament in griechischer Sprache mit neuer lateinischer Übersetzung heraus. Er wollte damit den Wortlaut nahe an den Ursprung bringen.',
    mc(
      'Warum war die Ausgabe des Neuen Testaments durch Erasmus so bedeutsam?',
      'Sie bot den griechischen Text zum Prüfen an',
      ['Sie war die erste Bibel in deutscher Sprache', 'Sie ersetzte die lateinische Bibel in der Messe', 'Sie enthielt Luthers neue Lehre vom Glauben'],
      'Wer Griechisch konnte, konnte nun die lateinische Fassung mit dem älteren Wortlaut vergleichen.',
    ),
    'erasmus',
  ],
  [
    'textkritik',
    'Wer Handschriften vergleicht, findet Unterschiede. Die Frage ist dann, welche Lesart die ältere ist.',
    sort(
      'Ordne die Schritte der Textprüfung.',
      ['Mehrere Handschriften desselben Textes suchen', 'Die Abschriften Wort für Wort vergleichen', 'Fehler und Zusätze erkennen', 'Einen verbesserten Text herausgeben'],
      'Erst suchen, dann vergleichen, prüfen und veröffentlichen.',
    ),
  ],
  [
    'personen',
    'Humanisten standen über Briefe und Bücher in Verbindung. Sie nutzten die lateinische Sprache als gemeinsames Band.',
    match(
      'Ordne jeder Person zu, was zu ihr passt.',
      [
        ['Erasmus von Rotterdam', 'gab das griechische Neue Testament heraus'],
        ['Philipp Melanchthon', 'lehrte Griechisch in Wittenberg und erneuerte Schulen'],
        ['Giovanni Pico della Mirandola', 'schrieb über die Würde des Menschen'],
        ['Johannes Reuchlin', 'trat für das Studium des Hebräischen ein'],
      ],
      'entwickelte den Buchdruck in Mainz',
      'Erasmus, Melanchthon, Pico und Reuchlin waren bedeutende Humanisten mit verschiedenen Schwerpunkten.',
    ),
    'melanchthon',
  ],
  [
    'pico-rede',
    'Pico della Mirandola schrieb 1486 eine Rede, die später unter dem Titel „Über die Würde des Menschen“ bekannt wurde. Er war damals erst Anfang zwanzig.',
    source({
      mode: 'evidence',
      question: 'Tippe die Stelle an, die zeigt: Der Mensch kann nach Pico selbst über seine Gestalt entscheiden.',
      statement: 'Der Mensch bestimmt selbst, was aus ihm wird.',
      source: {
        author: 'Giovanni Pico della Mirandola',
        title: 'Rede über die Würde des Menschen',
        year: 1486,
        reference: 'Gott spricht zu Adam; eigene Übersetzung nach dem lateinischen Text, gekürzt',
        kind: 'translation',
      },
      segments: [
        { text: 'Den übrigen Wesen ist ihre Natur durch Gesetze festgelegt, die wir vorgeschrieben haben.' },
        { text: 'Du wirst sie dir ohne jede Einschränkung', evidence: true },
        { text: 'nach deinem freien Willen […] selbst bestimmen.', evidence: true },
        { text: 'Ich habe dich in die Mitte der Welt gestellt.' },
      ],
      solution: '„Du wirst sie dir … selbst bestimmen.“',
      explanation: 'Gott gibt dem Menschen nach Pico die Freiheit, sich selbst zu formen. Den anderen Wesen ist die Natur vorgegeben.',
    }),
    'pico',
  ],
  [
    'schule-bericht',
    'Humanisten wollten Schulen verbessern. Sie legten Wert auf Sprachen und auf Verstehen statt reines Auswendiglernen.',
    source({
      mode: 'text',
      question: 'Ein erfundener Brief eines Schülers: Was passt zur alten, was zur humanistischen Schulidee?',
      source: example('Brief über meine neue Schule'),
      categories: ['alte Lehrweise', 'humanistische Idee'],
      segments: [
        { text: 'Früher sagten wir Sätze auf, ohne sie zu verstehen.', category: 'alte Lehrweise' },
        { text: 'Jetzt lesen wir die alten Dichter selbst.', category: 'humanistische Idee' },
        { text: 'Der Lehrer will, dass wir den Sinn erklären.', category: 'humanistische Idee' },
        { text: 'Wer fragte, bekam früher nur die Antwort: Lerne es so.', category: 'alte Lehrweise' },
        { text: 'Heute regnet es.' },
      ],
      solution: 'alt: Sätze 1 und 4; humanistisch: Sätze 2 und 3',
      explanation: 'Humanisten setzten auf Lesen der Originale und Verstehen. Der letzte Satz gehört zu keiner Gruppe.',
    }),
  ],
  [
    'karte-orte',
    'Humanisten wirkten in vielen Städten Europas. Universitäten und Druckorte verbanden sie.',
    map({
      mode: 'select',
      map: 'mitteleuropa',
      question: 'Tippe die Stadt an, in der Melanchthon ab 1518 Griechisch lehrte.',
      places: ['wittenberg', 'leipzig', 'erfurt', 'heidelberg', 'koeln'],
      targets: ['wittenberg'],
      names: true,
      solution: 'Wittenberg',
      explanation: 'Melanchthon kam 1518 an die Universität Wittenberg.',
    }),
    'melanchthon',
  ],
  [
    'melanchthon-ehre',
    'Melanchthon prägte das Schulwesen seiner Zeit. Er schrieb Lehrbücher und beriet Städte und Fürsten.',
    mc(
      'Welchen Ehrennamen erhielt Melanchthon später?',
      'Lehrer Deutschlands',
      ['Vater des Buchdrucks', 'Fürst der Humanisten', 'Reformator der Schweiz'],
      'Seit dem 16. Jahrhundert nennt man ihn „Praeceptor Germaniae“, Lehrer Deutschlands.',
    ),
    'melanchthon',
  ],
  [
    'ursache-folge',
    'Die Gedanken der Humanisten verbreiteten sich auch durch die neue Drucktechnik. Das Lateinische half beim Austausch.',
    cause(
      'Ordne jeder Ursache ihre Folge zu.',
      [
        ['Humanisten lernen Griechisch und Hebräisch', 'Sie können alte Texte im Original prüfen'],
        ['Bücher werden gedruckt statt abgeschrieben', 'Ihre Ideen erreichen mehr Leser'],
        ['Humanisten schreiben in Latein', 'Gelehrte verschiedener Länder verstehen sich'],
      ],
      'Sprachen, Druck und eine gemeinsame Gelehrtensprache verbanden die Bewegung.',
    ),
  ],
  [
    'vergleich-bildung',
    'Schon im Mittelalter gab es Schulen und Universitäten. Neu war vor allem die Art, mit Texten umzugehen.',
    classify(
      'Eher typisch für die mittelalterliche Gelehrtenschule oder für den Humanismus?',
      ['eher mittelalterlich', 'eher humanistisch'],
      [
        ['Auslegung nach anerkannten Autoritäten', 0],
        ['Streitgespräch nach festen Regeln über Lehrsätze', 0],
        ['Vergleich von Handschriften und Ursprungstexten', 1],
        ['Pflege eines schönen, klassischen Lateins', 1],
      ],
      'Die Scholastik arbeitete stark mit Autoritäten und Disputationen, Humanisten prüften Texte und pflegten die Sprache.',
    ),
  ],
  [
    'kritik',
    'Erasmus gehörte zu den bekanntesten Gelehrten seiner Zeit. Sein Werk „Lob der Torheit“ erschien zuerst auf Latein.',
    multi(
      'Was traf auf Erasmus zu? Wähle zwei.',
      ['Er kritisierte Missstände mit Spott', 'Er blieb trotz Kritik in der alten Kirche'],
      ['Er führte ein Heer gegen den Papst', 'Er gründete eine eigene Kirche in Wittenberg', 'Er verbot seinen Schülern das Lesen'],
      'Erasmus schrieb satirisch, etwa das „Lob der Torheit“, trennte sich aber nicht von der katholischen Kirche.',
    ),
    'erasmus',
  ],
  [
    'daten',
    'Der Humanismus entwickelte sich über Generationen. In Deutschland war er um 1500 besonders lebendig.',
    timeline({
      mode: 'place',
      question: 'Lege die Ereignisse auf den Zeitstrahl.',
      axis: { min: 1470, max: 1530, step: 1, tickStep: 10 },
      events: [
        { label: 'Pico verfasst seine Rede', year: 1486, tolerance: 6 },
        { label: 'Erasmus schreibt „Lob der Torheit“', year: 1509, tolerance: 4 },
        { label: 'Melanchthon kommt nach Wittenberg', year: 1518, tolerance: 4 },
      ],
      solution: '1486, 1509, 1518',
      explanation: 'Pico schrieb die Rede 1486, Erasmus das „Lob der Torheit“ 1509, Melanchthon kam 1518 nach Wittenberg.',
    }),
    'daten',
  ],
  [
    'dauer',
    'Zwischen dem Lebenswerk früher Humanisten in Italien und den Schulreformen in Deutschland liegt viel Zeit. Ideen wandern langsam.',
    timeline({
      mode: 'duration',
      question: 'Pico verfasste seine Rede 1486, Melanchthon kam 1518 nach Wittenberg. Wie viele Jahre liegen dazwischen?',
      axis: { min: 1470, max: 1530, step: 1, tickStep: 10 },
      from: 1486,
      to: 1518,
      solution: '32 Jahre',
      explanation: '1518 minus 1486 sind 32 Jahre.',
    }),
    'daten',
  ],
  [
    'wuerde',
    'Viele Humanisten sahen im Menschen ein Wesen, das lernen und sich verbessern kann. Diese Idee hat eine lange Wirkung.',
    classify(
      'Passt der Satz zum Menschenbild der Humanisten oder nicht?',
      ['passt zum Humanismus', 'passt nicht'],
      [
        ['Durch Bildung kann ein Mensch sich entfalten', 0],
        ['Gute Sprache und Geschichte bilden den Charakter', 0],
        ['Alte Texte darf man niemals überprüfen', 1],
        ['Lernen ändert an einem Menschen nichts', 1],
      ],
      'Die Humanisten setzten auf Bildung und auf die Prüfung von Texten.',
    ),
  ],
])

// ---------------------------------------------------------------------------
// 4. Erfindungen und Weltbild: Buchdruck, Waffen, Kompass, Kopernikus, Galilei
// ---------------------------------------------------------------------------
const ERFINDUNGEN = topic('erfindungen', 'Buchdruck', [
  [
    'druck-teile',
    'Johannes Gutenberg entwickelte um 1450 in Mainz ein Verfahren mit einzelnen Metallbuchstaben und Presse. Damit ließen sich viele gleiche Seiten herstellen.',
    sort(
      'Ordne die Arbeitsschritte beim Buchdruck mit beweglichen Lettern.',
      ['Buchstaben aus Metall gießen', 'Die Lettern zu Zeilen und Seiten setzen', 'Druckfarbe auf den Satz auftragen', 'Papier auflegen und pressen', 'Lettern für neue Seiten wieder verwenden'],
      'Gießen, Setzen, Einfärben, Pressen, wiederverwenden.',
    ),
    'gutenberg-ort',
  ],
  [
    'werkstatt-bild',
    'Der Holzschnitt stammt aus einem Buch von 1568, das viele Berufe in Bild und Vers vorstellt. Die Bilder schuf Jost Amman, die Verse Hans Sachs.',
    source({
      mode: 'image',
      question: 'Eine Werkstatt von 1568: Ordne jeder Stelle die passende Beschreibung zu.',
      source: {
        author: 'Jost Amman',
        title: 'Der Buchdrucker, Holzschnitt aus dem Ständebuch',
        year: 1568,
        reference: '1568, Verse von Hans Sachs',
        kind: 'original',
      },
      image: {
        src: '/history/ge-k7h-buchdrucker.png',
        alt: 'Holzschnitt einer Werkstatt: vorn zwei Männer an einem Gestell, hinten zwei weitere Personen, rechts ein hohes Holzgerät',
        attribution: 'Jost Amman, 1568, gemeinfrei (Wikimedia Commons)',
        width: 500,
        height: 645,
      },
      points: [
        { x: 46, y: 33, meaning: 'Setzkasten mit den einzelnen Lettern' },
        { x: 60, y: 59, meaning: 'Farbballen zum Einfärben des Satzes' },
        { x: 84, y: 50, meaning: 'Hebel, mit dem gepresst wird' },
        { x: 31, y: 73, meaning: 'Stapel mit Papierbogen' },
      ],
      solution: 'hinten der Setzkasten, in der Mitte die Farbballen, rechts der Hebel, vorn das Papier',
      explanation: 'Mehrere Fachleute arbeiten Hand in Hand: setzen, einfärben, pressen. So entstehen viele gleiche Seiten.',
    }),
    'gutenberg-ort',
  ],
  [
    'druck-neu',
    'Holztafeldruck gab es in China schon im 9. Jahrhundert. Auch bewegliche Lettern wurden in Ostasien früh erfunden.',
    mc(
      'Was war an Gutenbergs Verfahren in Europa besonders wirkungsvoll?',
      'Gegossene Einzelbuchstaben und eine Druckpresse',
      ['Er war weltweit der Erste, der überhaupt druckte', 'Ganze Seiten wurden in Holztafeln geschnitzt', 'Die Lettern wurden aus weichem Wachs geformt'],
      'Gutenberg verband Gießgerät, Lettern, Farbe und Presse. Ostasien hatte schon früher gedruckt.',
    ),
    'druck-neu',
  ],
  [
    'bibel',
    'Gutenbergs bekanntestes Werk ist eine lateinische Bibel mit 42 Zeilen je Seite. Sie gilt als ein Meisterwerk der Druckkunst.',
    gap(
      'In welcher Stadt entstand Gutenbergs berühmte Bibel? (Stadtname)',
      ['Mainz', 'in Mainz'],
      'Gutenberg druckte die Bibel zwischen 1452 und 1454 in Mainz.',
    ),
    'gutenberg-ort',
  ],
  [
    'druck-folgen',
    'Um 1500 gab es bereits rund 270 Druckorte in Europa. Gedrucktes wurde viel schneller verfügbar.',
    cause(
      'Ordne jeder Ursache ihre Folge zu.',
      [
        ['Bücher lassen sich rasch in vielen Stücken herstellen', 'Die Preise sinken im Vergleich zur Abschrift'],
        ['Viele Menschen lesen dieselbe Ausgabe', 'Fehler und Ideen werden gemeinsam besprochen'],
        ['Flugschriften erreichen die Städte', 'Streit über Glauben breitet sich schnell aus'],
      ],
      'Billiger Druck schuf eine neue Öffentlichkeit.',
    ),
  ],
  [
    'fortschritt',
    'Ob eine Erfindung ein Fortschritt ist, hängt davon ab, wer sie nutzt und wozu. Das sollte man abwägen.',
    classify(
      'Ordne die Folgen der Erfindungen ein.',
      ['eher Nutzen', 'eher Gefahr'],
      [
        ['Gedrucktes Wissen erreicht mehr Menschen', 0],
        ['Mit Kompass finden Schiffe sicherer den Weg', 0],
        ['Feuerwaffen machen Kriege zerstörerischer', 1],
        ['Falschmeldungen verbreiten sich schnell', 1],
      ],
      'Dieselbe Technik kann helfen oder schaden. Deshalb braucht es ein Urteil.',
    ),
  ],
  [
    'pulver',
    'Schwarzpulver wurde in China erfunden. In Europa wurde es seit dem 13. Jahrhundert beschrieben.',
    mc(
      'Was änderte sich durch Feuerwaffen in Europa?',
      'Burgmauern boten weniger Schutz als zuvor',
      ['Burgen boten nun mehr Schutz als je zuvor', 'Heere wurden für die Fürsten viel billiger', 'Kriege wurden kürzer und viel seltener'],
      'Kanonen konnten Mauern zerstören. Festungsbau und Heere mussten sich anpassen.',
    ),
  ],
  [
    'kompass',
    'Eine magnetische Nadel richtet sich ungefähr nach Norden aus. Seeleute nutzten das im Mittelalter.',
    source({
      mode: 'evidence',
      question: 'Ein erfundener Seemannsbericht: Tippe die Stelle an, die zeigt, wozu der Kompass dient.',
      statement: 'Der Kompass hält die Richtung auch ohne Sicht auf Land.',
      source: example('Bericht eines Seemanns'),
      segments: [
        { text: 'Am dritten Tag zog dichter Nebel auf.' },
        { text: 'Kein Ufer war mehr zu sehen.' },
        { text: 'Doch die Nadel zeigte uns den Norden, und wir hielten unseren Kurs.', evidence: true },
        { text: 'Am Abend aßen wir Zwieback.' },
      ],
      solution: 'der dritte Satz',
      explanation: 'Nur der dritte Satz sagt, wozu die Nadel dient: zum Halten der Richtung.',
    }),
    'kompass',
  ],
  [
    'herkunft',
    'Manche Techniken, die Europa veränderten, hatten Vorläufer in anderen Weltgegenden. Wissen wanderte über Handelswege.',
    match(
      'Ordne jeder Technik zu, was zu ihr passt.',
      [
        ['Schwarzpulver', 'in China erfunden, später in Europa für Waffen genutzt'],
        ['Kompass', 'magnetische Nadel zur Richtungsbestimmung'],
        ['Bewegliche Lettern', 'in Europa durch Gutenberg mit der Presse verbunden'],
        ['Papier', 'über die arabische Welt nach Europa gelangt'],
      ],
      'in Europa vor der Antike erfunden',
      'Viele Techniken entstanden an verschiedenen Orten und wurden weitergegeben.',
    ),
  ],
  [
    'weltbild',
    'Seit der Antike erklärten Gelehrte den Lauf der Gestirne mit verschiedenen Modellen. Im 16. Jahrhundert geriet das gewohnte Modell in die Kritik.',
    classify(
      'Geozentrisch oder heliozentrisch?',
      ['geozentrisch (Erde in der Mitte)', 'heliozentrisch (Sonne in der Mitte)'],
      [
        ['Die Sonne kreist um die ruhende Erde', 0],
        ['Vorstellung nach Ptolemäus', 0],
        ['Die Erde kreist um die Sonne', 1],
        ['Modell des Kopernikus', 1],
      ],
      'Kopernikus setzte die Sonne in die Mitte. Die ältere Vorstellung hatte die Erde im Zentrum.',
    ),
    'kopernikus',
  ],
  [
    'kopernikus',
    'Nikolaus Kopernikus war Domherr und Astronom. Sein Hauptwerk erschien 1543, kurz vor seinem Tod.',
    mc(
      'Was behauptete Kopernikus?',
      'Die Erde bewegt sich um die Sonne',
      ['Die Sonne bewegt sich um die Erde', 'Die Erde ist der einzige Himmelskörper', 'Die Sterne kreisen um den Mond'],
      'Sein Modell war heliozentrisch: Die Erde ist ein Planet, der um die Sonne läuft.',
    ),
    'kopernikus',
  ],
  [
    'galilei',
    'Galilei richtete ein Fernrohr an den Himmel und entdeckte Monde beim Jupiter. Seine Beobachtungen lösten in Italien großen Streit aus.',
    sort(
      'Ordne die Schritte im Streit um das Weltbild.',
      ['Kopernikus veröffentlicht sein Modell', 'Galilei beobachtet Jupitermonde', 'Die Kirche verbietet, die Lehre als wahr zu vertreten', 'Galilei muss seine Ansicht widerrufen'],
      'Kopernikus 1543, Jupitermonde 1610, Lehrverbot 1616, Widerruf 1633.',
    ),
    'galilei',
  ],
  [
    'jupiter',
    'Das Fernrohr zeigte am Himmel Dinge, die vorher niemand gesehen hatte. Über ihre Deutung wurde heftig diskutiert.',
    mc(
      'Warum waren Galileis Jupitermonde für den Streit wichtig?',
      'Nicht alle Himmelskörper kreisen um die Erde',
      ['Sie beweisen, dass die Erde stillsteht', 'Sie zeigen, dass alle Planeten um Jupiter kreisen', 'Sie beweisen allein, dass Kopernikus recht hat'],
      'Die Monde zeigen: Es gibt Bewegungen um andere Körper. Allein beweisen sie das Modell noch nicht.',
    ),
    'galilei',
  ],
  [
    'daten',
    'Die Erfindungen und Erkenntnisse entstanden über einen langen Zeitraum. Manche hatten ältere Vorläufer.',
    timeline({
      mode: 'place',
      question: 'Lege die Ereignisse auf den Zeitstrahl.',
      axis: { min: 1400, max: 1700, step: 1, tickStep: 100 },
      events: [
        { label: 'Gutenbergs Bibeldruck', year: 1454, tolerance: 15 },
        { label: 'Kopernikus’ Hauptwerk erscheint', year: 1543, tolerance: 12 },
        { label: 'Galilei sieht Jupitermonde', year: 1610, tolerance: 12 },
      ],
      solution: 'um 1454, 1543, 1610',
      explanation: 'Bibeldruck um 1454, Buch von Kopernikus 1543, Jupitermonde 1610.',
    }),
    'daten',
  ],
  [
    'quelle-kritik',
    'Neue Erkenntnisse stießen auf Zustimmung und Widerspruch. Dabei ging es auch um die Deutung der Bibel.',
    source({
      mode: 'text',
      question: 'Zwei erfundene Stimmen zum neuen Weltbild: Wer argumentiert womit?',
      source: example('Streit an der Universität'),
      categories: ['Berufung auf Beobachtung', 'Berufung auf alte Autorität'],
      segments: [
        { text: 'Ich habe die Monde selbst durch das Rohr gesehen.', category: 'Berufung auf Beobachtung' },
        { text: 'So haben es die großen Gelehrten seit alters gelehrt.', category: 'Berufung auf alte Autorität' },
        { text: 'Rechnet nach und prüft meine Messungen.', category: 'Berufung auf Beobachtung' },
        { text: 'Die Schrift sagt, dass die Sonne sich bewegt.', category: 'Berufung auf alte Autorität' },
        { text: 'Setzt Euch, die Stunde beginnt.' },
      ],
      solution: 'Beobachtung: Sätze 1 und 3; Autorität: Sätze 2 und 4',
      explanation: 'Eine Seite stützte sich auf Beobachtung, die andere auf Überlieferung.',
    }),
  ],
  [
    'erfinder',
    'Mehrere Personen werden mit den großen Neuerungen verbunden. Nicht jede Erfindung hat einen einzigen Erfinder.',
    match(
      'Ordne jeder Person ihre Leistung zu.',
      [
        ['Johannes Gutenberg', 'entwickelte den Druck mit beweglichen Lettern in Europa'],
        ['Nikolaus Kopernikus', 'setzte die Sonne in die Mitte'],
        ['Galileo Galilei', 'beobachtete Jupitermonde mit dem Fernrohr'],
      ],
      'erfand das Schwarzpulver in Europa',
      'Gutenberg, Kopernikus und Galilei stehen für Druck, neues Weltbild und Beobachtung.',
    ),
  ],
  [
    'papier',
    'Ein neues Verfahren allein genügt nicht, damit viele Menschen lesen können. Auch Material, Kosten und Arbeitsweise spielen eine Rolle.',
    multi(
      'Was half, dass sich Bücher schnell verbreiteten? Wähle zwei.',
      ['Papier war billiger als Pergament', 'Lettern ließen sich immer wieder setzen'],
      ['Jede Seite wurde einzeln gemalt', 'Nur Klöster durften Papier herstellen', 'Bücher wurden mit der Hand kopiert'],
      'Billiger Beschreibstoff und wiederverwendbare Lettern machten den Unterschied.',
    ),
  ],
])

// ---------------------------------------------------------------------------
// 5. Entdeckungsfahrten: Motive, Routen, Schiffe, Rückwirkungen auf Europa
// ---------------------------------------------------------------------------
const ENTDECKUNGEN = topic('entdeckungen', 'Christoph Kolumbus', [
  [
    'motive',
    'Die Fahrten waren teuer und gefährlich. Kronen und Kaufleute unterstützten sie nur, weil sie sich davon etwas versprachen.',
    multi(
      'Was trieb die Fahrten nach Westen und um Afrika an? Wähle drei.',
      ['Ein direkter Seeweg zu Gewürzen aus Asien', 'Die Hoffnung auf Gold und Reichtum', 'Der Wunsch, das Christentum zu verbreiten'],
      ['Der Wunsch, den Handel mit Asien zu beenden', 'Die Suche nach dem schon bekannten Erdteil Amerika'],
      'Handel, Edelmetall und Glaube waren wichtige Beweggründe.',
    ),
  ],
  [
    'karavelle',
    'Portugiesische Seefahrer nutzten die wendige Karavelle für Erkundungen an der afrikanischen Küste. Sie war kleiner als die großen Frachtschiffe.',
    mc(
      'Was konnte eine Karavelle mit dreieckigen Segeln besonders gut?',
      'Auch schräg gegen den Wind kreuzen',
      ['Ganze Heere über den Ozean tragen', 'Nur mit Rückenwind vorankommen', 'Allein mit Rudern Ozeane queren'],
      'Mit Lateinersegeln ließ sich gegen den Wind aufkreuzen.',
    ),
    'karavelle',
  ],
  [
    'kolumbus-landung',
    'Kolumbus segelte 1492 im Auftrag der spanischen Krone nach Westen. Er glaubte, auf diesem Weg Asien erreichen zu können.',
    map({
      mode: 'select',
      map: 'welt',
      question: 'Kolumbus wollte nach Asien. Tippe an, wo er 1492 tatsächlich zuerst an Land ging.',
      places: ['sansalvador', 'kapgute', 'kalikut', { id: 'cebu', name: 'Cebu', lon: 123.9, lat: 10.3 }],
      targets: ['sansalvador'],
      names: true,
      solution: 'San Salvador (Bahamas)',
      explanation: 'Kolumbus landete 1492 auf einer Insel der Bahamas und nannte sie San Salvador. Asien war noch weit entfernt.',
    }),
    'kolumbus',
  ],
  [
    'gama-route',
    'Portugal suchte den Seeweg nach Indien um Afrika herum. Diaz und da Gama waren dabei wichtig.',
    map({
      mode: 'route',
      map: 'welt',
      question: 'Vasco da Gama 1497/98: Von Lissabon um Afrikas Südspitze nach Indien. Tippe die Orte in der richtigen Reihenfolge an.',
      places: ['lissabon', 'kapgute', 'malindi', 'kalikut', 'sansalvador'],
      route: ['lissabon', 'kapgute', 'malindi', 'kalikut'],
      solution: 'Lissabon → Kap der Guten Hoffnung → Malindi → Kalikut',
      explanation: 'Da Gama umrundete Afrika, fuhr über Malindi und erreichte 1498 Indien.',
    }),
    'gama',
  ],
  [
    'magellan',
    'Magellan startete 1519 im Auftrag Spaniens und starb 1521 auf den Philippinen. Nur ein Schiff kehrte 1522 unter Elcano zurück.',
    map({
      mode: 'route',
      map: 'welt',
      question: 'Die erste Weltumsegelung: Start in Sevilla, dann über den Pazifik zu den Philippinen und um Afrikas Südspitze heim. Tippe die drei Stationen in dieser Reihenfolge an.',
      places: [
        'sevilla',
        { id: 'cebu', name: 'Cebu', lon: 123.9, lat: 10.3 },
        'kapgute',
        'tenochtitlan',
        'kalikut',
      ],
      route: ['sevilla', 'cebu', 'kapgute'],
      solution: 'Sevilla → Cebu → Kap der Guten Hoffnung',
      explanation: 'Die Flotte überquerte den Pazifik, erreichte die Philippinen und die Molukken und kehrte um Afrika zurück.',
    }),
    'magellan',
  ],
  [
    'daten',
    'Die großen Fahrten folgten in kurzen Abständen. Jede baute auf Wissen früherer auf.',
    timeline({
      mode: 'place',
      question: 'Lege die Fahrten auf den Zeitstrahl.',
      axis: { min: 1480, max: 1530, step: 1, tickStep: 10 },
      events: [
        { label: 'Kolumbus erreicht die Karibik', year: 1492, tolerance: 3 },
        { label: 'Da Gama erreicht Indien', year: 1498, tolerance: 3 },
        { label: 'Magellans Flotte startet', year: 1519, tolerance: 5 },
      ],
      solution: '1492, 1498, 1519',
      explanation: '1492 Kolumbus, 1498 da Gama, 1519 Beginn der Magellan-Fahrt.',
    }),
    'daten',
  ],
  [
    'tordesillas',
    '1494 verhandelten Kastilien und Portugal in der spanischen Stadt Tordesillas. Beide wollten Streit über ihre Fahrten vermeiden.',
    mc(
      'Was regelte der Vertrag von Tordesillas (1494)?',
      'Er teilte neue Länder zwischen zwei Mächten auf',
      ['Er gab den Menschen dort volle Selbstbestimmung', 'Er verbot Europäern alle weiteren Seefahrten', 'Er machte den Ozean für jeden Händler frei'],
      'Spanien und Portugal grenzten ihre Ansprüche ab. Die Bewohner wurden nicht gefragt.',
    ),
    'tordesillas',
  ],
  [
    'vertrag-kritik',
    'Ein Vertrag zwischen Königreichen kann die Rechte anderer übergehen. Solche Fragen stellt man an die Quelle.',
    source({
      mode: 'evidence',
      question: 'Tippe den Satz an, der zeigt: Die Bewohner der neuen Länder wurden nicht beteiligt.',
      statement: 'Die Bewohner wurden nicht gefragt.',
      source: example('Eine Schülerin fasst den Vertrag zusammen'),
      segments: [
        { text: 'Spanien und Portugal zogen eine Linie durch den Atlantik.' },
        { text: 'Beide Könige bekamen je eine Seite zugesprochen.' },
        { text: 'Die Menschen, die dort lebten, saßen nicht am Verhandlungstisch.', evidence: true },
        { text: 'Die Linie verlief westlich der Kapverdischen Inseln.' },
      ],
      solution: 'der dritte Satz',
      explanation: 'Nur der dritte Satz spricht über die Beteiligung der Bewohner.',
    }),
    'tordesillas',
  ],
  [
    'warenstroeme',
    'Zwischen den Kontinenten kamen neue Pflanzen, Tiere und auch Krankheiten in Umlauf. Dieser Austausch veränderte das Leben auf beiden Seiten des Atlantiks.',
    classify(
      'Aus Amerika nach Europa oder von Europa nach Amerika?',
      ['aus Amerika nach Europa', 'von Europa nach Amerika'],
      [
        ['Kartoffel', 0],
        ['Mais', 0],
        ['Tomate', 0],
        ['Pferd', 1],
        ['Weizen', 1],
        ['Pockenerreger', 1],
      ],
      'Kartoffel, Mais und Tomate kamen aus Amerika. Pferde, Weizen und Pocken brachten die Europäer mit.',
    ),
    'austausch',
  ],
  [
    'rueckwirkung',
    'Die Fahrten veränderten auch Europa. Neue Waren und viel Edelmetall kamen an. Auch Häfen und Handelswege gewannen oder verloren an Bedeutung.',
    cause(
      'Ordne jeder Ursache ihre Folge zu.',
      [
        ['Viel Silber aus Amerika gelangt nach Europa', 'Geld verliert an Wert und Preise steigen'],
        ['Der Atlantik wird zum wichtigen Handelsweg', 'Häfen im Westen gewinnen an Bedeutung'],
        ['Kartoffel und Mais werden angebaut', 'Die Ernährung wird mit der Zeit vielfältiger'],
      ],
      'Silber, Handelswege und Pflanzen wirkten in Europa zurück.',
    ),
  ],
  [
    'silber',
    'Spanien bezog große Mengen Silber aus Bergwerken in Amerika. Die Arbeit dort war für viele Menschen lebensgefährlich.',
    classify(
      'Wer hatte den Nutzen, wer trug die Last des amerikanischen Silbers?',
      ['Nutzen', 'Last'],
      [
        ['Die spanische Krone erhält einen Anteil', 0],
        ['Europäische Händler bezahlen Waren mit Münzen', 0],
        ['Indigene müssen in den Minen arbeiten', 1],
        ['Familien verlieren Angehörige bei der Arbeit', 1],
      ],
      'Der Reichtum floss vor allem nach Europa, die Lasten trugen Menschen in Amerika.',
    ),
  ],
  [
    'vespucci',
    'Der italienische Seefahrer Amerigo Vespucci deutete das Land als neuen Erdteil. 1507 nannte eine Karte ihn danach.',
    match(
      'Ordne jedem Namen zu, was zu ihm passt.',
      [
        ['Bartolomeu Diaz', 'umrundete 1488 die Südspitze Afrikas'],
        ['Christoph Kolumbus', 'erreichte 1492 die Karibik'],
        ['Vasco da Gama', 'erreichte 1498 Indien um Afrika'],
        ['Amerigo Vespucci', 'nach ihm wurde Amerika benannt'],
      ],
      'umsegelte selbst die ganze Erde',
      'Diaz, Kolumbus, da Gama und Vespucci stehen für verschiedene Schritte.',
    ),
  ],
  [
    'columbus-glaube',
    'Kolumbus stützte sich auf ältere Berechnungen und Reiseberichte. Sein Ziel war es, auf dem Westweg nach Asien zu gelangen.',
    mc(
      'Warum hielt Kolumbus die Inseln für einen Teil Asiens?',
      'Er unterschätzte die Größe der Erde',
      ['Er kannte keinen Kompass und segelte ziellos', 'Er hatte dort chinesische Städte besucht', 'Er wollte gar nicht nach Asien gelangen'],
      'Er glaubte, nach Westen rasch Asien zu erreichen. Von Amerika wusste er nichts.',
    ),
    'kolumbus',
  ],
  [
    'quelle-logbuch',
    'Das Bordbuch des Kolumbus ist nur in Abschriften und Zusammenfassungen überliefert, vor allem durch Las Casas. Die Originalschrift ging verloren.',
    classify(
      'Was ist eine Quelle aus der Zeit der Fahrten, was eine spätere Darstellung?',
      ['Quelle aus der Zeit', 'spätere Darstellung'],
      [
        ['Vertragstext von Tordesillas', 0],
        ['Weltkarte von Waldseemüller', 0],
        ['Heutiges Sachbuch über Kolumbus', 1],
        ['Spielfilm über eine Seefahrt', 1],
      ],
      'Vertrag und Karte entstanden damals, Sachbuch und Film viel später.',
    ),
    'bordbuch',
  ],
  [
    'sorte',
    'Die ersten Fahrten folgten aufeinander. Ihre Reihenfolge zeigt, wie das Wissen wuchs.',
    sort(
      'Ordne vom frühesten zum spätesten Ereignis.',
      ['Diaz fährt um Afrikas Südspitze', 'Kolumbus segelt in die Karibik', 'Vertrag von Tordesillas', 'Da Gama erreicht Indien', 'Magellans Flotte kehrt zurück'],
      '1488, 1492, 1494, 1498, 1522.',
    ),
    'daten',
  ],
  [
    'gewuerze',
    'Wohlhabende Europäer würzten ihre Speisen mit teuren Waren aus Asien und nutzten sie auch als Arznei. Der Handel lief über viele Zwischenhändler, was die Preise hochtrieb.',
    gap(
      'Welches Gewürz aus kleinen schwarzen Körnern war das wichtigste Handelsgut aus Indien? (ein Wort)',
      ['Pfeffer', 'der Pfeffer'],
      'Pfeffer war ein wichtiges Handelsgut aus Indien.',
    ),
  ],
])

// ---------------------------------------------------------------------------
// 6. Amerika: Hochkulturen, Eroberung, Krankheiten, Zwangsarbeit, indigene Sicht
// ---------------------------------------------------------------------------
const AMERIKA = topic('amerika', 'Azteken', [
  [
    'staedte',
    'Die Mexica gründeten ihre Hauptstadt Tenochtitlan auf Inseln im Texcoco-See. Sie wurde zu einer der größten Städte ihrer Zeit.',
    multi(
      'Was gehörte zu Tenochtitlan? Wähle zwei.',
      ['Gartenfelder (Chinampas) auf sumpfigem Boden', 'Dammstraßen und Kanäle für den Verkehr'],
      ['Eine hohe Stadtmauer wie bei europäischen Städten', 'Breite Straßen für Pferdewagen', 'Ein Hafen direkt am Atlantik'],
      'Die Stadt nutzte Chinampas zum Anbau und war durch Dämme erschlossen.',
    ),
    'tenochtitlan',
  ],
  [
    'karte-staedte',
    'Vor der Ankunft der Europäer gab es in Amerika große Reiche mit Städten, Straßen und eigener Verwaltung. Manche dieser Städte waren größer als viele Städte im damaligen Europa.',
    map({
      mode: 'select',
      map: 'welt',
      question: 'Tippe die Hauptstadt an, die das Zentrum des Aztekenreiches war.',
      places: ['tenochtitlan', 'cusco', 'havanna', 'santodomingo'],
      targets: ['tenochtitlan'],
      names: true,
      solution: 'Tenochtitlan',
      explanation: 'Tenochtitlan lag im heutigen Mexiko. Cusco war das Zentrum des Inkareiches in den Anden.',
    }),
    'karte',
  ],
  [
    'kalender',
    'Die Menschen im Aztekenreich hatten eine eigene Kultur mit Tempeln und Fachleuten. Vieles davon wurde bei der Eroberung zerstört.',
    match(
      'Ordne zu, was zur Kultur der Azteken gehörte.',
      [
        ['Chinampa', 'Gartenfeld auf sumpfigem Grund'],
        ['Tribut', 'Abgabe unterworfener Orte'],
        ['Dreibund', 'Bündnis dreier Städte'],
        ['Codex', 'Buch mit Bilderschrift'],
      ],
      'spanische Verwaltung der Kolonie',
      'Das Aztekenreich beruhte auf Bündnis und Tributen; Wissen wurde in Bilderschriften festgehalten.',
    ),
  ],
  [
    'bundesgenossen',
    'Cortés kam 1519 mit wenigen Hundert Soldaten an die Küste Mexikos. Zwei Jahre später war Tenochtitlan erobert.',
    mc(
      'Warum konnten die Spanier trotz kleiner Zahl so viel erreichen?',
      'Verbündete indigene Heere kämpften an ihrer Seite',
      ['Die Azteken ergaben sich ohne jeden Kampf', 'Die Spanier brachten ein Millionenheer mit', 'Alle Städte standen treu zu den Azteken'],
      'Vor allem die Tlaxcalteken wurden wichtige Verbündete. Auch Krankheit und Waffen spielten eine Rolle.',
    ),
    'verbuendete',
  ],
  [
    'ablauf',
    'Die Eroberung zog sich von 1519 bis 1521 hin. Sie war von Bündnissen, Gewalt und einer Seuche geprägt.',
    sort(
      'Ordne die Ereignisse der Eroberung.',
      ['Cortés landet an der Küste', 'Die Spanier erreichen Tenochtitlan', 'Die Spanier werden aus der Stadt vertrieben', 'Die Pocken wüten in der Stadt', 'Tenochtitlan wird erobert'],
      '1519 Landung und Einzug, 1520 Vertreibung und Pocken, 1521 Eroberung.',
    ),
    'ablauf',
  ],
  [
    'pocken',
    'Die Eroberung veränderte das Leben der Bewohner tiefgreifend. Sehr viele Menschen verloren in wenigen Jahrzehnten ihr Leben.',
    cause(
      'Ordne jeder Ursache ihre Folge zu.',
      [
        ['Europäer bringen unbekannte Erreger mit', 'Sehr viele Einheimische erkranken und sterben'],
        ['Städte sind Tribut an die Azteken leid', 'Manche verbünden sich mit den Spaniern'],
        ['Spanier beanspruchen Land und Arbeit', 'Indigene werden zur Arbeit gezwungen'],
      ],
      'Krankheit, Unmut und Herrschaftsanspruch prägten den Zusammenbruch.',
    ),
    'pocken',
  ],
  [
    'encomienda',
    'Nach der Eroberung regelten die Spanier, wie Menschen und Land genutzt werden sollten. Die Regeln wurden von Kirchenleuten scharf kritisiert.',
    classify(
      'Encomienda: Was war Pflicht der Einheimischen, was Recht des spanischen Besitzers (Encomendero)?',
      ['Pflicht der Einheimischen', 'Recht des Encomendero'],
      [
        ['Feld- und Bergarbeit leisten', 0],
        ['Abgaben abliefern', 0],
        ['Arbeitskraft verlangen', 1],
        ['Abgaben einziehen', 1],
      ],
      'Die Einheimischen mussten arbeiten und zahlen, die Spanier erhielten den Nutzen. Die Zuteilung führte oft zu schwerem Unrecht.',
    ),
    'encomienda',
  ],
  [
    'malinche',
    'Zwischen Spaniern und den Menschen in Mexiko gab es zunächst keine gemeinsame Sprache. Wer vermitteln konnte, wurde sehr wichtig.',
    gap(
      'Wie nennt man die Dolmetscherin und Beraterin von Cortés meist? (Name)',
      ['Malinche', 'La Malinche', 'Doña Marina', 'Marina', 'Malintzin'],
      'Sie ist als La Malinche bekannt. Als Kind war sie versklavt worden.',
    ),
  ],
  [
    'perspektive',
    'Ein Geschehen wird je nach Standpunkt verschieden erzählt. Indigene Berichte sind ebenso wichtig wie spanische.',
    source({
      mode: 'text',
      question: 'Zwei erfundene Berichte zur Eroberung: Welche Sätze zeigen die Sicht der Eroberer, welche die der Bewohner?',
      source: example('Zwei Stimmen aus dem Jahr 1521'),
      categories: ['Sicht der Spanier', 'Sicht der Bewohner'],
      segments: [
        { text: 'Gott hat uns den Sieg über die Heiden geschenkt.', category: 'Sicht der Spanier' },
        { text: 'Unsere Häuser sind zerstört und viele Verwandte tot.', category: 'Sicht der Bewohner' },
        { text: 'Diese Schätze gehören nun unserem König.', category: 'Sicht der Spanier' },
        { text: 'Fremde nehmen unser Land und unseren Glauben.', category: 'Sicht der Bewohner' },
        { text: 'Es war ein heißer Tag.' },
      ],
      solution: 'Spanier: Sätze 1 und 3; Bewohner: Sätze 2 und 4',
      explanation: 'Sieg und Beute auf der einen, Verlust und Zerstörung auf der anderen Seite.',
    }),
    'sicht',
  ],
  [
    'urteil',
    'Ein Sachurteil beschreibt, was geschah. Ein Werturteil bewertet es nach Maßstäben wie Gerechtigkeit.',
    classify(
      'Sachurteil oder Werturteil?',
      ['Sachurteil', 'Werturteil'],
      [
        ['Die Spanier eroberten Tenochtitlan 1521', 0],
        ['Viele Bewohner starben an Pocken', 0],
        ['Die Zwangsarbeit war ein großes Unrecht', 1],
        ['Die Eroberung war verwerflich', 1],
      ],
      'Daten und Ereignisse sind prüfbar; „Unrecht“ und „verwerflich“ sind Wertungen, die man begründen sollte.',
    ),
  ],
  [
    'europaeisierung',
    'Die Eroberung veränderte den Alltag der Menschen tief. Viele indigene Traditionen lebten trotzdem weiter.',
    multi(
      'Was gehört zur „Europäisierung“ Amerikas? Wähle drei.',
      ['Spanisch als Sprache der Herrschaft', 'Missionierung zum Christentum', 'Neue Städte nach europäischem Muster'],
      ['Nahuatl wurde Amtssprache in Spanien', 'Die Europäer übernahmen die aztekische Bilderschrift als Amtsschrift'],
      'Sprache, Religion und Stadtbau wurden europäisch geprägt, oft gegen den Willen der Bewohner.',
    ),
  ],
  [
    'las-casas',
    'Der Dominikaner Las Casas kritisierte die Behandlung der Indigenen und schrieb an den König. Seine Berichte sind parteiisch, aber wichtig.',
    source({
      mode: 'evidence',
      question: 'Ein erfundener Brief eines Mönchs: Tippe die Stelle an, die eine Forderung zum Schutz der Menschen enthält.',
      statement: 'Der Schreiber fordert Schutz für die Einheimischen.',
      source: example('Brief an den König'),
      segments: [
        { text: 'Eure Majestät, ich bin seit Jahren in diesem Land.' },
        { text: 'Ich habe gesehen, wie man Menschen zur Arbeit zwingt.' },
        { text: 'Befehlt, dass niemand sie mehr versklaven und quälen darf.', evidence: true },
        { text: 'Das Wetter war in diesem Jahr rau.' },
      ],
      solution: 'der dritte Satz',
      explanation: 'Nur der dritte Satz ist eine Forderung. Las Casas trat mit ähnlichen Forderungen beim König ein.',
    }),
    'lascasas',
  ],
  [
    'daten',
    'Die Eroberungen in Mittel- und Südamerika lagen nur wenige Jahre auseinander. Die Eroberer stützten sich dabei auf Waffen, Verbündete und auf die Folgen von Krankheiten.',
    timeline({
      mode: 'place',
      question: 'Lege die Ereignisse auf den Zeitstrahl.',
      axis: { min: 1480, max: 1560, step: 1, tickStep: 20 },
      events: [
        { label: 'Kolumbus landet in der Karibik', year: 1492, tolerance: 4 },
        { label: 'Cortés erobert Tenochtitlan', year: 1521, tolerance: 4 },
        { label: 'Pizarro nimmt Atahualpa gefangen', year: 1532, tolerance: 4 },
      ],
      solution: '1492, 1521, 1532',
      explanation: '1492 Kolumbus, 1521 Fall von Tenochtitlan, 1532 Gefangennahme des Inka Atahualpa.',
    }),
    'daten',
  ],
  [
    'gefangen',
    'Die Spanier nahmen 1532 den Inkaherrscher Atahualpa in Cajamarca gefangen. Trotz hohem Lösegeld ließen sie ihn töten.',
    gap(
      'Wie hieß der spanische Anführer, der das Inkareich eroberte? (Nachname)',
      ['Pizarro', 'Francisco Pizarro'],
      'Francisco Pizarro eroberte mit Verbündeten das Inkareich.',
    ),
  ],
  [
    'woerter',
    'Die Sprache Nahuatl wird in Mexiko bis heute gesprochen. Manche ihrer Wörter gelangten über das Spanische nach Europa.',
    match(
      'Ordne jedem Wort aus dem Nahuatl das deutsche Wort zu, das daraus entstand.',
      [
        ['tomatl', 'Tomate'],
        ['chilli', 'Chili'],
        ['ahuacatl', 'Avocado'],
      ],
      'Kartoffel',
      'Aus tomatl wurde Tomate, aus chilli Chili, aus ahuacatl Avocado. Das Wort Kartoffel stammt aus dem Italienischen.',
    ),
  ],
  [
    'fremdbild',
    'Europäische Berichte über Amerika waren oft von eigenen Erwartungen geprägt. Man muss fragen, wer sie schrieb und wozu.',
    mc(
      'Wozu diente es, die Bewohner als „wild“ darzustellen?',
      'Um Herrschaft und Zwang zu rechtfertigen',
      ['Um ihre Städte und Schrift zu bewundern', 'Um ihre Rechte gesetzlich abzusichern', 'Um die Fahrten nach Amerika zu beenden'],
      'Wer andere abwertet, kann Gewalt leichter rechtfertigen. Die Hochkulturen zeigen, wie falsch solche Bilder waren.',
    ),
  ],
])

// ---------------------------------------------------------------------------
// 7. Reformation (Luther bis 1555) und Dreißigjähriger Krieg
// ---------------------------------------------------------------------------
const REFORMATION = topic('reformation', 'Reformation', [
  [
    'ablass-idee',
    'Die Kirche verkaufte Ablässe, die Sündenstrafen mindern sollten. Ein Teil des Geldes floss in den Bau des Petersdoms.',
    mc(
      'Was kritisierte Luther am Ablasshandel vor allem?',
      'Die Vergebung Gottes lässt sich nicht kaufen',
      ['Die Briefe waren für die Armen viel zu billig', 'Nur der Kaiser durfte Ablässe verkaufen', 'Der Ablass wurde in deutscher Sprache verfasst'],
      'Luther lehrte: Allein Gottes Gnade rettet, nicht gekaufte Briefe.',
    ),
    'ablass',
  ],
  [
    'thesen-these',
    'Luthers 95 Thesen waren als Einladung zu einem Gelehrtenstreit gedacht. Sie verbreiteten sich rasch durch den Druck.',
    source({
      mode: 'evidence',
      question: 'Tippe die Stelle an, die zeigt: Buße ist nach Luther eine Lebenshaltung.',
      statement: 'Buße soll das ganze Leben dauern.',
      source: {
        author: 'Martin Luther',
        title: '95 Thesen, These 1',
        year: 1517,
        reference: 'eigene Übersetzung aus dem Lateinischen',
        kind: 'translation',
      },
      segments: [
        { text: 'Als unser Herr und Meister Jesus Christus sagte: „Tut Buße“,' },
        { text: 'wollte er,' },
        { text: 'dass das ganze Leben der Gläubigen Buße sei.', evidence: true },
      ],
      solution: '„dass das ganze Leben der Gläubigen Buße sei“',
      explanation: 'Schon die erste These stellt die Haltung des ganzen Lebens in den Mittelpunkt, nicht den Kauf.',
    }),
    'ablass',
  ],
  [
    'rechtfertigung',
    'Luther war Mönch und Theologieprofessor in Wittenberg. Er suchte lange nach einer Antwort auf die Frage nach Gottes Gnade.',
    classify(
      'Passt der Satz zu Luthers Lehre oder zur Werbung für Ablassbriefe?',
      ['Luthers Lehre', 'Ablasswerbung'],
      [
        ['Gott nimmt den Menschen aus Gnade an', 0],
        ['Entscheidend ist der Glaube', 0],
        ['Ein gekaufter Brief verkürzt die Strafe', 1],
        ['Geld für den Bau bringt Nachlass', 1],
      ],
      'Luther betonte Gnade und Glauben, die Ablasswerbung das gespendete Geld.',
    ),
  ],
  [
    'grundsaetze',
    'Luthers Kritik blieb nicht beim Ablass stehen. Er stellte auch Fragen nach Kirche, Papst und Glauben.',
    match(
      'Ordne jedem Grundsatz die Bedeutung zu.',
      [
        ['Allein die Schrift', 'Maßstab des Glaubens ist die Bibel'],
        ['Allein der Glaube', 'Der Mensch wird nicht durch Werke gerecht'],
        ['Priestertum aller Getauften', 'Alle Christen haben Zugang zu Gott'],
      ],
      'Nur Priester dürfen die Bibel auslegen',
      'Schrift, Glaube und das allgemeine Priestertum prägten die lutherische Lehre.',
    ),
  ],
  [
    'ablauf',
    'Zwischen den Thesen und dem Augsburger Religionsfrieden liegen fast vier Jahrzehnte. Reich, Kirche und Fürsten waren beteiligt.',
    sort(
      'Ordne die Ereignisse der Reformation.',
      ['Luther veröffentlicht 95 Thesen', 'Luther wird aus der Kirche ausgeschlossen', 'Er steht vor dem Reichstag in Worms', 'Er übersetzt das Neue Testament', 'Augsburger Religionsfrieden'],
      '1517 Thesen, Januar 1521 Bann, April 1521 Worms, 1522 Neues Testament auf Deutsch, 1555 Augsburg.',
    ),
    'daten',
  ],
  [
    'worms',
    'Auf dem Reichstag zu Worms 1521 sollte Luther seine Schriften widerrufen. Er lehnte ab, obwohl ihm Gefahr drohte.',
    mc(
      'Was geschah nach Luthers Auftritt in Worms 1521?',
      'Er wurde geächtet und auf der Wartburg versteckt',
      ['Er durfte in Wittenberg ungestört weiterlehren', 'Er kehrte gehorsam in sein Kloster zurück', 'Er wurde in Worms auf dem Scheiterhaufen verbrannt'],
      'Das Wormser Edikt ächtete ihn. Sein Landesherr ließ ihn auf die Wartburg bringen.',
    ),
    'worms',
  ],
  [
    'augsburg',
    'Der Augsburger Religionsfrieden von 1555 war ein Gesetz des Reiches. Er ließ den katholischen und den lutherischen Glauben zu.',
    mc(
      'Wer bestimmte nach 1555 den Glauben in einem Land?',
      'Der jeweilige Landesherr',
      ['Jede Familie für sich', 'Allein der Papst in Rom', 'Die Zünfte der Städte'],
      'Spätere Formel: „Wessen das Land, dessen der Glaube“. Wer anders glaubte, durfte auswandern.',
    ),
    'augsburg',
  ],
  [
    'konfessionen',
    'Der Augsburger Frieden ließ nicht alle Gruppen zu. Er schuf keine allgemeine Religionsfreiheit für Einzelne.',
    multi(
      'Was galt nach dem Augsburger Religionsfrieden von 1555? Wähle zwei.',
      ['Lutheraner waren nun reichsrechtlich anerkannt', 'Andersgläubige durften auswandern'],
      ['Calvinisten waren den Katholiken gleichgestellt', 'Jeder Mensch konnte seinen Glauben frei wählen', 'Der Kaiser durfte nur noch Lutheraner sein'],
      'Die Calvinisten wurden erst 1648 anerkannt. Freie Wahl hatten nur die Landesherren.',
    ),
    'augsburg',
  ],
  [
    'ausbruch',
    '1618 warfen protestantische Adlige in Böhmen Vertreter des Königs aus einem Fenster. Daraus entwickelte sich ein langer Krieg.',
    gap(
      'In welcher Stadt kam es 1618 zum Fenstersturz, mit dem der Krieg begann?',
      ['Prag', 'in Prag'],
      'Der Aufstand der böhmischen Stände begann mit dem Prager Fenstersturz.',
    ),
    'prag',
  ],
  [
    'phasen',
    'Der Krieg weitete sich aus, als weitere Mächte eingriffen. Am Ende kämpften auch Schweden und Frankreich auf deutschem Boden.',
    sort(
      'Ordne die Phasen des Krieges.',
      ['Aufstand in Böhmen', 'Eingreifen Dänemarks', 'Eingreifen Schwedens', 'Frankreich tritt offen in den Krieg ein', 'Westfälischer Friede'],
      '1618 Böhmen, 1625 Dänemark, 1630 Schweden, 1635 Frankreich, 1648 Frieden.',
    ),
    'phasen',
  ],
  [
    'ursachen',
    'Religion und Macht waren eng verbunden. Fürsten, Kaiser und fremde Staaten verfolgten eigene Ziele.',
    classify(
      'War es vor allem eine religiöse oder eine machtpolitische Ursache?',
      ['Religion', 'Machtpolitik'],
      [
        ['Protestanten fürchten um ihre Rechte in Böhmen', 0],
        ['Der Kaiser will den katholischen Glauben stärken', 0],
        ['Frankreich will die Habsburger schwächen', 1],
        ['Schweden will im Ostseeraum stärker werden', 1],
      ],
      'Am Anfang standen Glaubensfragen, später ging es immer mehr um Macht.',
    ),
  ],
  [
    'leiden',
    'Die Heere versorgten sich oft aus dem Land. Seuchen und Hunger trafen die Zivilbevölkerung schwer.',
    cause(
      'Ordne jeder Ursache ihre Folge zu.',
      [
        ['Heere nehmen Lebensmittel von den Höfen', 'Bauern hungern und fliehen'],
        ['Soldaten ziehen durch viele Gebiete', 'Seuchen verbreiten sich'],
        ['Dörfer werden verwüstet', 'Felder bleiben unbestellt'],
      ],
      'Der Krieg traf die Menschen auf dem Land besonders hart.',
    ),
  ],
  [
    'frieden-orte',
    '1648 wurde in zwei Städten in Westfalen verhandelt. Dort saßen Gesandte vieler Mächte.',
    map({
      mode: 'select',
      map: 'mitteleuropa',
      question: 'Tippe die beiden Städte an, in denen 1648 der Westfälische Friede geschlossen wurde.',
      places: ['muenster', 'osnabrueck', 'augsburg', 'nuernberg', 'prag', 'leipzig'],
      targets: ['muenster', 'osnabrueck'],
      names: true,
      solution: 'Münster und Osnabrück',
      explanation: 'Verhandelt wurde in Münster und Osnabrück.',
    }),
    'frieden',
  ],
  [
    'frieden-inhalt',
    'Die Verträge von 1648 waren sehr umfangreich. Sie wirkten lange in der Verfassung des Reiches weiter.',
    multi(
      'Was brachte der Westfälische Friede? Wähle zwei.',
      ['Die Calvinisten wurden anerkannt', 'Die Fürsten behielten weitreichende Rechte'],
      ['Alle Fürstentümer wurden zu einem Staat', 'Der Kaiser erhielt unbeschränkte Macht', 'Der lutherische Glaube wurde verboten'],
      'Die reformierte Konfession wurde anerkannt und die Stände gestärkt.',
    ),
    'frieden',
  ],
  [
    'daten',
    'Krieg und Frieden stehen am Ende einer langen Kette von Konflikten. Daten helfen beim Ordnen.',
    timeline({
      mode: 'place',
      question: 'Lege die Ereignisse auf den Zeitstrahl.',
      axis: { min: 1500, max: 1660, step: 1, tickStep: 50 },
      events: [
        { label: 'Augsburger Religionsfrieden', year: 1555, tolerance: 8 },
        { label: 'Prager Fenstersturz', year: 1618, tolerance: 8 },
        { label: 'Westfälischer Friede', year: 1648, tolerance: 8 },
      ],
      solution: '1555, 1618, 1648',
      explanation: '1555 Augsburg, 1618 Prag, 1648 Westfalen.',
    }),
    'daten',
  ],
  [
    'dauer',
    'Der Name des Krieges verrät seine ungefähre Länge. Dennoch gab es zwischendurch Friedensschlüsse.',
    timeline({
      mode: 'duration',
      question: 'Der Krieg dauerte von 1618 bis 1648. Wie viele Jahre waren das?',
      axis: { min: 1500, max: 1660, step: 1, tickStep: 50 },
      from: 1618,
      to: 1648,
      solution: '30 Jahre',
      explanation: '1648 minus 1618 sind 30 Jahre.',
    }),
    'daten',
  ],
])

// ---------------------------------------------------------------------------
// 8. Längsschnitt Legitimation: Pharao, Caesar/Augustus, Gottesgnade, Volk
// ---------------------------------------------------------------------------
const LEGITIMATION = topic('legitimation', 'Gottesgnadentum', [
  [
    'begriff',
    'Wer herrscht, braucht Gründe, warum andere gehorchen sollen. Ohne solche Gründe bliebe oft nur Zwang.',
    gap(
      'Wie heißt das Fachwort für die Begründung, warum jemand herrschen darf? (ein Wort)',
      ['Legitimation', 'die Legitimation', 'Herrschaftslegitimation'],
      'Die Begründung der Herrschaft nennt man Legitimation.',
    ),
  ],
  [
    'formen',
    'Verschiedene Zeiten begründeten Macht unterschiedlich. Manche Formen überschneiden sich.',
    match(
      'Ordne jedem Fall seine Begründung zu.',
      [
        ['Pharao', 'gilt als Sohn und Beauftragter der Götter'],
        ['Augustus', 'verweist auf Ansehen und Verdienste'],
        ['König von Gottes Gnaden', 'hat sein Amt von Gott'],
        ['Demokratische Regierung', 'erhält ihr Mandat durch Wahlen'],
      ],
      'erhielt sein Amt durch das Los',
      'Götter, Verdienst, Gottes Gnade und Volk sind vier verschiedene Begründungen.',
    ),
  ],
  [
    'pharao',
    'Der Pharao war oberster Priester, Richter und Feldherr. Er stand an der Spitze des ägyptischen Staates.',
    mc(
      'Wie begründeten die Ägypter die Macht des Pharaos?',
      'Er war Sohn und Beauftragter der Götter',
      ['Er wurde jedes Jahr von allen Bauern gewählt', 'Er hatte mit dem Volk einen Vertrag geschlossen', 'Er stützte sich allein auf den Befehl der Priester'],
      'Der König verstand sich als Sohn der Götter und deren Vertreter auf Erden.',
    ),
    'pharao',
  ],
  [
    'augustus',
    'Augustus behielt äußerlich die Ämter der Republik. In seinem Tatenbericht schreibt er über seine Stellung.',
    source({
      mode: 'evidence',
      question: 'Tippe die Stelle an, die zeigt: Augustus will durch Ansehen herausragen, nicht durch mehr Amtsgewalt.',
      statement: 'Augustus sagt, er habe mehr Ansehen, aber nicht mehr Amtsgewalt.',
      source: {
        author: 'Augustus',
        title: 'Tatenbericht (Res gestae) 34',
        year: 14,
        reference: 'um 14 n. Chr., eigene Übersetzung aus dem Lateinischen, gekürzt',
        kind: 'translation',
      },
      segments: [
        { text: 'Seit jener Zeit überragte ich alle an Ansehen,', evidence: true },
        { text: 'an Amtsgewalt aber besaß ich nicht mehr als die übrigen,', evidence: true },
        { text: 'die in jedem Amt meine Kollegen waren.' },
      ],
      solution: 'die ersten beiden Teile',
      explanation: 'Augustus stellt sein Ansehen über die Amtsgewalt. In Wirklichkeit lag die Macht bei ihm.',
    }),
    'augustus',
  ],
  [
    'augustus-wirklichkeit',
    'Augustus gebot über das Heer und große Geldmittel. Der Senat blieb bestehen. Seine Herrschaftsform nennen wir heute Prinzipat.',
    source({
      mode: 'text',
      question: 'Ein erfundener Lehrbuchtext über Augustus: Was ist sein Anspruch, was die Wirklichkeit?',
      source: example('Augustus, Anspruch und Macht'),
      categories: ['Selbstdarstellung', 'Machtmittel'],
      segments: [
        { text: 'Er sagt, er habe nur mehr Ansehen als andere.', category: 'Selbstdarstellung' },
        { text: 'Er befehligt die Legionen in den wichtigen Provinzen.', category: 'Machtmittel' },
        { text: 'Er sagt, er habe die Macht an Senat und Volk zurückgegeben.', category: 'Selbstdarstellung' },
        { text: 'Er verfügt über riesige Geldmittel.', category: 'Machtmittel' },
        { text: 'Er starb im Jahr 14.' },
      ],
      solution: 'Selbstdarstellung: Sätze 1 und 3; Machtmittel: Sätze 2 und 4',
      explanation: 'Heer und Geld sichern die Macht, während er sich als bloß angesehen darstellt.',
    }),
    'augustus',
  ],
  [
    'gottesgnade',
    'Herrschende wurden in verschiedenen Zeiten auf unterschiedliche Weise in ihr Amt eingesetzt. Die Art der Einsetzung zeigt, worauf sich die Macht stützt.',
    classify(
      'Gehört es zur Einsetzung eines mittelalterlichen Königs oder zur heutigen Regierungsbildung?',
      ['mittelalterliche Königsherrschaft', 'heutige Demokratie'],
      [
        ['Salbung durch einen Bischof', 0],
        ['Krönung mit Krone und Zepter', 0],
        ['Wahl durch alle Wahlberechtigten', 1],
        ['Amt nur auf begrenzte Zeit', 1],
      ],
      'Salbung und Krönung gehören zur religiös begründeten Herrschaft, Wahl und befristetes Amt zur Demokratie.',
    ),
    'salbung',
  ],
  [
    'volk',
    'Das Grundgesetz beschreibt in Artikel 20 wichtige Grundsätze des Staates. Dazu gehören Demokratie und Rechtsstaat.',
    gap(
      'Vervollständige Artikel 20 des Grundgesetzes: „Alle Staatsgewalt geht vom ___ aus.“',
      ['Volke', 'Volk', 'dem Volke'],
      'Artikel 20 Absatz 2: „Alle Staatsgewalt geht vom Volke aus.“',
    ),
    'gg',
  ],
  [
    'zeitstrahl',
    'Legitimationsformen wechselten über Jahrtausende. Neue Formen verdrängten alte nicht immer sofort.',
    timeline({
      mode: 'place',
      question: 'Lege die Beispiele auf den Zeitstrahl.',
      axis: { min: -3000, max: 2000, step: 100, tickStep: 1000 },
      events: [
        { label: 'Cheops lässt seine Pyramide bauen', year: -2500, tolerance: 300 },
        { label: 'Augustus prägt das Kaisertum', year: -20, tolerance: 200 },
        { label: 'Pippin wird als König gesalbt', year: 751, tolerance: 200 },
        { label: 'Grundgesetz nennt das Volk', year: 1949, tolerance: 100 },
      ],
      solution: 'um 2500 v. Chr., um 20 v. Chr., 751, 1949',
      explanation: 'Die vier Beispiele stehen für verschiedene Zeiten.',
    }),
    'daten',
  ],
  [
    'quelle-vergleich',
    'Jede Herrschaftsbegründung hinterlässt Zeichen. Man muss prüfen, was sie beweisen sollen.',
    classify(
      'Berufung auf Götter oder Gott, oder auf das Volk?',
      ['religiöse Begründung', 'Begründung durch das Volk'],
      [
        ['Der Pharao trägt den Titel „Sohn des Re“', 0],
        ['Ein König wird mit heiligem Öl gesalbt', 0],
        ['Ein Parlament wird in freier Wahl bestimmt', 1],
        ['Eine Verfassung entsteht durch gewählte Vertreter', 1],
      ],
      'Titel und Salbung sind religiös, Wahlen und Verfassungen berufen sich auf das Volk.',
    ),
  ],
  [
    'ursache-folge',
    'Wer anders begründet, herrscht oft auch anders. Die Begründung beeinflusst die Grenzen der Macht.',
    cause(
      'Ordne jeder Ursache ihre Folge zu.',
      [
        ['Das Amt gilt als von Gott gegeben', 'Kritik am Herrscher wirkt wie Kritik an Gott'],
        ['Die Macht wird vom Volk hergeleitet', 'Gewählte Vertreter müssen sich verantworten'],
        ['Die Macht beruht auf dem Heer', 'Sie hält nur, solange die Soldaten folgen'],
      ],
      'Religiöse, demokratische und militärische Grundlagen haben verschiedene Folgen.',
    ),
  ],
  [
    'ketten',
    'Die Beispiele lassen sich zeitlich ordnen. So wird sichtbar, wie sich Begründungen wandelten.',
    sort(
      'Ordne die Beispiele vom frühesten zum spätesten.',
      ['Pharaonen Ägyptens', 'Kaiser Augustus', 'Kaiserkrönung Karls des Großen', 'Französische Revolution', 'Grundgesetz'],
      'Ägypten, Augustus, 800, 1789, 1949.',
    ),
    'daten',
  ],
  [
    'sprache',
    'Titel, Bilder und Feiern sollten Herrschaft sichtbar machen. Solche Zeichen werben um Zustimmung.',
    multi(
      'Womit zeigten Herrscher ihre Legitimation? Wähle drei.',
      ['Mit Krone und Zepter bei der Feier', 'Mit Münzen, die ihr Bild tragen', 'Mit Bauwerken und Inschriften'],
      ['Mit geheimen Wahlen aller Untertanen', 'Mit dem Verzicht auf alle Titel'],
      'Insignien, Münzen und Bauten machten Macht sichtbar.',
    ),
  ],
  [
    'wandel',
    'Die Französische Revolution stellte die alte Begründung der Königsherrschaft in Frage. Viele Menschen forderten Mitsprache.',
    source({
      mode: 'text',
      question: 'Zwei erfundene Reden: Welche Sätze berufen sich auf Gott, welche auf das Volk?',
      source: example('Streitgespräch in einer Stadt'),
      categories: ['Berufung auf Gott', 'Berufung auf das Volk'],
      segments: [
        { text: 'Der König empfängt sein Amt aus Gottes Hand.', category: 'Berufung auf Gott' },
        { text: 'Die Bürger sollen über ihre Gesetze entscheiden.', category: 'Berufung auf das Volk' },
        { text: 'Wer dem König trotzt, trotzt dem Himmel.', category: 'Berufung auf Gott' },
        { text: 'Die Macht gehört denen, die regiert werden.', category: 'Berufung auf das Volk' },
        { text: 'Bringt neue Kerzen!' },
      ],
      solution: 'Gott: Sätze 1 und 3; Volk: Sätze 2 und 4',
      explanation: 'Die Sätze 1 und 3 verweisen auf Gott, die Sätze 2 und 4 auf die Regierten.',
    }),
  ],
  [
    'kritik',
    'Herrschaft kann trotz frommer oder demokratischer Begründung ungerecht sein. Eine Begründung allein sagt noch wenig darüber, wie regiert wird.',
    mc(
      'Was sollte man bei jeder Herrschaftsbegründung zusätzlich prüfen?',
      'Ob die Wirklichkeit zum Anspruch passt',
      ['Ob die Begründung besonders feierlich klingt', 'Ob die Begründung besonders alt klingt', 'Ob möglichst viele Paläste gebaut wurden'],
      'Anspruch und Wirklichkeit können weit auseinanderliegen.',
    ),
  ],
  [
    'karte',
    'Herrschaftsbegründungen gab es an verschiedenen Orten der Welt. Sie ähneln sich in manchem und unterscheiden sich doch deutlich.',
    map({
      mode: 'select',
      map: 'mittelmeer',
      question: 'Tippe die Stadt an, in der Augustus als erster Kaiser herrschte.',
      places: ['rom', 'athen', 'karthago', 'jerusalem'],
      targets: ['rom'],
      names: true,
      solution: 'Rom',
      explanation: 'Augustus regierte in Rom.',
    }),
    'augustus',
  ],
  [
    'vergleich-anspruch',
    'Längsschnitte vergleichen dieselbe Frage in verschiedenen Zeiten. Dabei zeigen sich Gemeinsamkeiten und Unterschiede.',
    multi(
      'Was haben Pharao und König von Gottes Gnaden gemeinsam? Wähle zwei.',
      ['Beide berufen sich auf eine höhere Macht', 'Beide stehen an der Spitze des Staates'],
      ['Beide werden in freien Wahlen abgewählt', 'Beide teilen die Macht mit einem Parlament', 'Beide lehnen jede religiöse Deutung ab'],
      'Religiöse Begründung und herausgehobene Stellung verbinden beide Fälle.',
    ),
  ],
])

// ---------------------------------------------------------------------------
// 9. Gottesgnadentum: religiöse Begründung, Salbung, Symbole
// ---------------------------------------------------------------------------
const GOTTESGNADE = topic('gottesgnade', 'Gottesgnadentum', [
  [
    'formel',
    'Seit 751 führten fränkische Königsurkunden eine Formel, die den Ursprung ihres Amtes benennt. Die Formel blieb jahrhundertelang üblich.',
    gap(
      'Ergänze: Ein König „von Gottes ___“ sah sein Amt als Geschenk Gottes.',
      ['Gnaden', 'Gnade'],
      'Die lateinische Formel lautet „Dei gratia“, auf Deutsch „von Gottes Gnaden“.',
    ),
  ],
  [
    'pippin',
    'Pippin setzte 751 den letzten Merowinger ab. Er brauchte eine neue Begründung für sein Königtum.',
    cause(
      'Ordne jeder Ursache ihre Folge zu.',
      [
        ['Pippin stürzt das alte Königshaus', 'Er braucht eine neue Begründung'],
        ['Er sucht die Zustimmung des Papstes', 'Die Kirche stützt seine Herrschaft'],
        ['Er wird nach biblischem Vorbild gesalbt', 'Sein Amt gilt als von Gott bestätigt'],
      ],
      'Pippin verband seinen Aufstieg mit der Zustimmung des Papstes und der Salbung.',
    ),
    'pippin',
  ],
  [
    'salbung',
    'Die Salbung stammt aus alten Religionen. In der Bibel werden Könige Israels gesalbt.',
    mc(
      'Was sollte die Salbung eines Königs ausdrücken?',
      'Gott erwählt und bestätigt ihn für das Amt',
      ['Er wird nun als Sohn Gottes verehrt', 'Die Untertanen wählen ihn neu', 'Der Papst übernimmt nun die Regierung'],
      'Die Salbung machte aus der Krönung eine heilige Handlung.',
    ),
    'salbung',
  ],
  [
    'symbole',
    'Bei der Krönung im Reich wurden bestimmte Zeichen übergeben. Jedes hatte eine eigene Bedeutung.',
    match(
      'Ordne jedem Zeichen seine Deutung zu.',
      [
        ['Krone', 'Zeichen der königlichen Würde'],
        ['Zepter', 'Zeichen der Herrschergewalt'],
        ['Reichsapfel mit Kreuz', 'Zeichen für die christlich gedachte Welt'],
        ['Schwert', 'Auftrag, Kirche und Reich mit Waffen zu schützen'],
      ],
      'Zeichen dafür, dass der König abgewählt werden kann',
      'Krone, Zepter, Apfel und Schwert gehörten zu den Reichskleinodien.',
    ),
    'symbole',
  ],
  [
    'kleinodien',
    'Die Reichskleinodien des Heiligen Römischen Reiches werden heute in Wien aufbewahrt. Sie wurden bei der Krönung benutzt und galten als besonders würdig.',
    multi(
      'Was gehörte zu den Reichskleinodien? Wähle drei.',
      ['die Reichskrone', 'der Reichsapfel', 'das Zepter'],
      ['der Hirtenstab des Bischofs', 'der Siegelring des Papstes'],
      'Krone, Reichsapfel und Zepter sind die bekanntesten Zeichen. Hirtenstab und Siegelring gehören zu Geistlichen.',
    ),
    'symbole',
  ],
  [
    'roemer13',
    'Christliche Herrscher beriefen sich oft auf einen Satz aus dem Brief des Paulus an die Römer. Er wurde in verschiedenen Zeiten unterschiedlich ausgelegt.',
    source({
      mode: 'evidence',
      question: 'Tippe den Teil an, auf den sich Herrscher für eine Begründung durch Gott berufen konnten.',
      statement: 'Jede Herrschaft kommt von Gott.',
      source: {
        author: 'Paulus',
        title: 'Brief an die Römer 13,1',
        year: 57,
        reference: 'um 57 n. Chr., Luther-Übersetzung 1912',
        kind: 'translation',
      },
      segments: [
        { text: 'Jedermann sei untertan der Obrigkeit, die Gewalt über ihn hat.' },
        { text: 'Denn es ist keine Obrigkeit ohne von Gott;', evidence: true },
        { text: 'wo aber Obrigkeit ist, die ist von Gott verordnet.', evidence: true },
      ],
      solution: 'die beiden letzten Teile',
      explanation: 'Die letzten beiden Teile nennen Gott als Ursprung der Obrigkeit. Der erste Teil fordert Gehorsam.',
    }),
    'roemer',
  ],
  [
    'jakob',
    'König Jakob I. von England sprach 1610 vor dem Parlament über seine Stellung. Er beanspruchte eine hohe Würde.',
    source({
      mode: 'evidence',
      question: 'Tippe den Teil an, der zeigt: Jakob I. vergleicht die Könige mit Gott.',
      statement: 'Die Könige stehen Gott nahe.',
      source: {
        author: 'Jakob I.',
        title: 'Rede vor dem Parlament',
        year: 1610,
        reference: '21. März 1610, eigene Übersetzung aus dem Englischen, gekürzt',
        kind: 'translation',
      },
      segments: [
        { text: 'Der Stand der Monarchie ist das Höchste auf Erden.' },
        { text: 'Denn Könige sind nicht nur Gottes Stellvertreter auf Erden und sitzen auf Gottes Thron,', evidence: true },
        { text: 'sondern werden selbst von Gott Götter genannt.', evidence: true },
      ],
      solution: 'die beiden letzten Teile',
      explanation: 'Jakob beruft sich auf Gott und stellt Könige über alle anderen Menschen.',
    }),
    'jakob',
  ],
  [
    'papst-kaiser',
    'Auch Päpste beanspruchten eine von Gott stammende Vollmacht. Daraus entstanden Konflikte mit Königen.',
    cause(
      'Ordne jeder Ursache ihre Folge zu.',
      [
        ['Könige und Päpste berufen sich beide auf Gott', 'Es wird strittig, wer über wem steht'],
        ['Könige wollen Bischöfe selbst einsetzen', 'Der Papst erhebt Widerspruch'],
        ['Ein Papst bannt einen König', 'Gefolgsleute können sich von ihm abwenden'],
      ],
      'Beanspruchten beide Seiten göttlichen Auftrag, kam es leicht zum Konflikt.',
    ),
  ],
  [
    'absolutismus',
    'Im Absolutismus begründeten Könige ihre besondere Stellung auch religiös. Bossuet in Frankreich schrieb dazu.',
    mc(
      'Was folgte im Absolutismus aus der Idee des göttlichen Auftrags?',
      'Der König sah sich vor allem Gott verantwortlich',
      ['Der König musste vom Volk jährlich bestätigt werden', 'Der König durfte kein Heer mehr besitzen', 'Der König gab die Gesetzgebung an die Städte ab'],
      'Die Untertanen sollten gehorchen, weil der König sein Amt von Gott habe.',
    ),
    'absolutismus',
  ],
  [
    'grenzen',
    'Auch ein König von Gottes Gnaden galt nicht als völlig frei. Er sollte gerecht herrschen.',
    classify(
      'Stärkte die Idee die Macht oder setzte sie ihr Grenzen?',
      ['stärkt die Macht', 'setzt Grenzen'],
      [
        ['Ungehorsam gilt als Sünde', 0],
        ['Der König steht über anderen Menschen', 0],
        ['Der König muss sich vor Gott rechtfertigen', 1],
        ['Ein König soll göttliches Recht achten', 1],
      ],
      'Religiöse Begründung stützte Macht und konnte zugleich Pflichten auferlegen.',
    ),
  ],
  [
    'kroenungsweg',
    'Eine Krönung bestand aus mehreren Schritten. Die Reihenfolge hatte symbolische Bedeutung.',
    sort(
      'Ordne die Schritte einer mittelalterlichen Königskrönung (vereinfacht).',
      ['Die Großen wählen den König', 'Er wird in der Kirche gesalbt', 'Er bekommt die Krone aufgesetzt', 'Er nimmt auf dem Thron Platz'],
      'Am Anfang stand die Wahl, dann folgten Salbung, Krönung und Thronsetzung.',
    ),
  ],
  [
    'daten',
    'Die religiöse Begründung der Königsherrschaft wurde über viele Jahrhunderte verwendet. Sie überdauerte Wechsel der Königshäuser und Länder.',
    timeline({
      mode: 'place',
      question: 'Lege die Ereignisse auf den Zeitstrahl.',
      axis: { min: 700, max: 1700, step: 1, tickStep: 200 },
      events: [
        { label: 'Pippin wird gesalbt', year: 751, tolerance: 20 },
        { label: 'Jakob I. spricht zum Parlament', year: 1610, tolerance: 30 },
        { label: 'Karl wird in Rom gekrönt', year: 800, tolerance: 20 },
      ],
      solution: '751, 800, 1610',
      explanation: '751 Salbung Pippins, 800 Kaiserkrönung Karls, 1610 Rede Jakobs.',
    }),
    'daten',
  ],
  [
    'karte',
    'Die Krönung deutscher Könige fand lange Zeit an einem bestimmten Ort statt. Der Ort hatte für das Reich eine besondere Bedeutung.',
    map({
      mode: 'select',
      map: 'mitteleuropa',
      question: 'Tippe die Stadt an, in der viele römisch-deutsche Könige im Mittelalter gekrönt wurden.',
      places: ['aachen', 'wittenberg', 'prag', 'luebeck', 'muenchen'],
      targets: ['aachen'],
      names: true,
      solution: 'Aachen',
      explanation: 'Aachen war mit Karl dem Großen verbunden und lange Krönungsort.',
    }),
  ],
  [
    'heute',
    'In Europa gibt es noch mehrere Königreiche und Fürstentümer. Ihre Verfassungen und Traditionen sind verschieden.',
    mc(
      'Der britische König führt noch „von Gottes Gnaden“ im Titel. Was gilt heute?',
      'Der Titel ist Tradition, das Parlament regiert',
      ['Der König darf allein jede Steuer festlegen', 'Der König darf das Parlament beliebig auflösen', 'Die Gesetze werden in der Kirche beschlossen'],
      'Etwa im Vereinigten Königreich regiert das Parlament; der Titel ist Tradition.',
    ),
  ],
  [
    'urteil',
    'Ob eine Begründung überzeugt, hängt von Werten ab. Beschreiben und Bewerten sollte man trennen.',
    classify(
      'Sachaussage oder Werturteil?',
      ['Sachaussage', 'Werturteil'],
      [
        ['Jakob I. sprach 1610 vor dem Parlament', 0],
        ['Fränkische Könige nutzten die Formel „Dei gratia“', 0],
        ['Die Idee war eine gefährliche Anmaßung', 1],
        ['Heilige Zeichen waren beeindruckend schön', 1],
      ],
      'Nachprüfbare Angaben sind Sachaussagen, Lob und Tadel sind Werturteile.',
    ),
  ],
  [
    'vergleich-pharao',
    'Religiöse Begründungen gab es in vielen Kulturen. Sie unterscheiden sich in ihren Einzelheiten.',
    mc(
      'Wodurch unterschied sich die Stellung eines christlichen Königs von der eines Pharaos?',
      'Er galt nicht selbst als göttlich',
      ['Er brauchte keine Zeichen der Herrschaft', 'Er durfte nie mit Geistlichen sprechen', 'Er wurde immer von allen Bauern gewählt'],
      'Ein christlicher König galt als von Gott beauftragt, aber anders als der Pharao nicht als Götterkind.',
    ),
  ],
])

// ---------------------------------------------------------------------------
// 10. Verfassung und Volkssouveränität: Athen, Vertragsdenker, Grundgesetz
// ---------------------------------------------------------------------------
const ATHEN_SCHEMA: ConstitutionTaskInput['scheme'] = {
  title: 'Athen (vereinfacht)',
  year: 'um 440 v. Chr.',
  boxes: [
    { id: 'rat', label: 'Rat der 500', row: 0, col: 0 },
    { id: 'versammlung', label: 'Volks-|versammlung', row: 1, col: 1 },
    { id: 'gericht', label: 'Volks-|gericht', row: 0, col: 2 },
    { id: 'buerger', label: 'männliche Bürger', row: 2, col: 0, span: 3, group: true },
  ],
  relations: [
    { from: 'rat', to: 'versammlung', kind: 'beruft' },
    { from: 'buerger', to: 'versammlung', kind: 'bildet', missing: true },
  ],
}

const VERFASSUNG = topic('verfassung', 'Volkssouveränität', [
  [
    'begriff',
    'Dieses Wort beschreibt einen Grundgedanken der Demokratie. Er wurde besonders in der Aufklärung ausformuliert.',
    mc(
      'Was bedeutet Volkssouveränität?',
      'Die höchste Staatsgewalt liegt beim Volk',
      ['Der König ist niemandem verantwortlich', 'Nur die Richter erlassen alle Gesetze', 'Die Kirche bestimmt die Regierung'],
      'Volkssouveränität heißt: Alle Staatsgewalt geht vom Volk aus.',
    ),
    'souveraenitaet',
  ],
  [
    'locke',
    'John Locke schrieb 1689 über den Ursprung und die Grenzen der Regierung. Er ging von natürlichen Rechten des Menschen aus.',
    source({
      mode: 'evidence',
      question: 'Tippe den Teil an, der zeigt: Die Regierung verliert ihr Recht, wenn sie gegen ihre Aufgabe handelt.',
      statement: 'Dann darf das Volk die Macht zurücknehmen.',
      source: {
        author: 'John Locke',
        title: 'Zweite Abhandlung über die Regierung, § 222',
        year: 1689,
        reference: 'eigene Übersetzung aus dem Englischen, stark gekürzt',
        kind: 'translation',
      },
      segments: [
        { text: 'Der Grund, warum Menschen in eine Gesellschaft eintreten, ist die Erhaltung ihres Eigentums.' },
        { text: '[…] Versuchen die Gesetzgeber, das Eigentum des Volkes zu zerstören,' },
        { text: '[…] so verwirken sie die Macht, die ihnen das Volk anvertraut hat,', evidence: true },
        { text: 'und sie fällt an das Volk zurück.', evidence: true },
      ],
      solution: 'die beiden letzten Teile',
      explanation: 'Locke sieht Macht als anvertraut. Wird sie missbraucht, fällt sie zurück.',
    }),
    'locke',
  ],
  [
    'rousseau',
    'Jean-Jacques Rousseau veröffentlichte 1762 „Vom Gesellschaftsvertrag“. Er fragte, wie Menschen frei und zugleich geordnet leben können.',
    source({
      mode: 'evidence',
      question: 'Tippe den Teil an, der den Gegensatz zur Freiheit ausdrückt.',
      statement: 'In Wirklichkeit sind die Menschen nicht frei.',
      source: {
        author: 'Jean-Jacques Rousseau',
        title: 'Vom Gesellschaftsvertrag I,1',
        year: 1762,
        reference: 'eigene Übersetzung aus dem Französischen',
        kind: 'translation',
      },
      segments: [
        { text: 'Der Mensch ist frei geboren,' },
        { text: 'und überall liegt er in Ketten.', evidence: true },
      ],
      solution: '„und überall liegt er in Ketten“',
      explanation: 'Rousseau stellt Geburt in Freiheit und tatsächliche Unfreiheit gegenüber.',
    }),
    'rousseau',
  ],
  [
    'hobbes',
    'Thomas Hobbes schrieb 1651 unter dem Eindruck des Bürgerkriegs in England. Sein Buch trägt den Titel Leviathan.',
    mc(
      'Wozu übertragen die Menschen bei Hobbes ihre Macht an einen Herrscher?',
      'Damit Frieden und Sicherheit herrschen',
      ['Damit jeder frei Krieg führen kann', 'Damit niemand mehr Gesetze beachtet', 'Damit die Kirche alle Ämter vergibt'],
      'Ohne Herrscher droht nach Hobbes ein „Krieg aller gegen alle“.',
    ),
    'hobbes',
  ],
  [
    'denker',
    'Die drei Denker stellten ähnliche Fragen und kamen zu verschiedenen Antworten. Ihre Ideen wurden später heftig diskutiert.',
    match(
      'Ordne jedem Denker seine Antwort zu.',
      [
        ['Thomas Hobbes', 'Starker Herrscher schützt vor Gewalt'],
        ['John Locke', 'Regierung schützt Rechte und braucht Zustimmung'],
        ['Jean-Jacques Rousseau', 'Gesetze sollen dem Gemeinwillen folgen'],
      ],
      'König regiert allein von Gottes Gnaden',
      'Hobbes, Locke und Rousseau begründen Herrschaft durch Verträge unter Menschen.',
    ),
    'denker',
  ],
  [
    'vertragsidee',
    'Ein Gesellschaftsvertrag ist ein Gedankenmodell. Niemand hat ihn als Urkunde unterschrieben.',
    mc(
      'Was ist an der Idee des Gesellschaftsvertrags neu?',
      'Herrschaft wird aus Übereinkunft der Menschen erklärt',
      ['Herrschaft wird allein aus der Geburt erklärt', 'Herrschaft wird allein aus Gottes Willen erklärt', 'Herrschaft wird aus der Größe des Heeres erklärt'],
      'Die Vertragsidee macht Menschen zum Ausgangspunkt, nicht Götter oder Geburt.',
    ),
    'denker',
  ],
  [
    'athen-pfeil',
    'In Athen kam die Volksversammlung regelmäßig zusammen. Viele Ämter wurden durch Los vergeben.',
    scheme({
      mode: 'arrows',
      question: 'Wer bildete die Volksversammlung? Zeichne den fehlenden Pfeil ein.',
      scheme: ATHEN_SCHEMA,
      kinds: ['bildet', 'ernennt'],
      solution: 'Die männlichen Bürger bilden die Volksversammlung.',
      explanation: 'Die Versammlung bestand aus den erwachsenen männlichen Bürgern.',
    }),
    'athen',
  ],
  [
    'athen-ausschluss',
    'Athens Demokratie war eine direkte Demokratie. Nicht alle Bewohner durften mitmachen.',
    multi(
      'Wer durfte in Athen nicht in der Volksversammlung mitstimmen? Wähle drei.',
      ['Frauen', 'Metöken (Zugezogene)', 'Sklaven'],
      ['Männliche Bürger', 'Bürger, die als Ruderer dienten'],
      'Stimmberechtigt waren nur männliche Bürger; auch ärmere Bürger wie Ruderer.',
    ),
    'athen',
  ],
  [
    'gg-art',
    'Das Grundgesetz von 1949 bestimmt, woher die Staatsgewalt kommt und wie sie ausgeübt wird. Dieser Artikel darf nach dem Grundgesetz nicht in seinem Kern geändert werden.',
    source({
      mode: 'evidence',
      question: 'Tippe die Stelle an, die sagt: Das Volk wählt und stimmt ab.',
      statement: 'Das Volk übt Staatsgewalt durch Wahlen und Abstimmungen aus.',
      source: {
        author: 'Grundgesetz',
        title: 'Artikel 20 Absatz 2',
        year: 1949,
        reference: 'Fassung von 1949, Wortlaut',
        kind: 'original',
      },
      segments: [
        { text: 'Alle Staatsgewalt geht vom Volke aus.' },
        { text: 'Sie wird vom Volke in Wahlen und Abstimmungen', evidence: true },
        { text: 'und durch besondere Organe der Gesetzgebung, der vollziehenden Gewalt und der Rechtsprechung ausgeübt.' },
      ],
      solution: 'der zweite Teil',
      explanation: 'Wahlen und Abstimmungen sind die direkte Ausübung; Organe üben die Gewalt zusätzlich aus.',
    }),
    'gg',
  ],
  [
    'vergleich-demo',
    'Die athenische Demokratie und die heutige Bundesrepublik beziehen die Macht auf das Volk. Sie unterscheiden sich in wichtigen Punkten.',
    classify(
      'Trifft die Aussage auf Athen oder auf die Bundesrepublik zu?',
      ['Athen', 'Bundesrepublik'],
      [
        ['Bürger entscheiden selbst in der Versammlung', 0],
        ['Viele Ämter werden durch Los vergeben', 0],
        ['Gewählte Abgeordnete beschließen Gesetze', 1],
        ['Frauen und Männer dürfen gleichermaßen wählen', 1],
      ],
      'Athen war eine direkte Demokratie mit Ausschlüssen, die Bundesrepublik ist eine repräsentative.',
    ),
    'vergleich',
  ],
  [
    'gewalten',
    'Verfassungen teilen die Gewalt auf mehrere Organe auf. So können sie sich gegenseitig kontrollieren.',
    match(
      'Ordne jeder Gewalt ihre Aufgabe zu.',
      [
        ['Gesetzgebung', 'beschließt Gesetze'],
        ['vollziehende Gewalt', 'führt Gesetze aus'],
        ['Rechtsprechung', 'entscheidet Streitfälle vor Gericht'],
      ],
      'krönt und salbt den Herrscher',
      'Die drei Gewalten sind Gesetzgebung, Regierung mit Verwaltung und Gerichte.',
    ),
  ],
  [
    'revolution-1789',
    '1789 stürzte in einem europäischen Land die alte Ordnung. Die Vertreter des Volkes beschlossen dort eine Erklärung über Rechte.',
    gap(
      'In welchem Land wurde 1789 die Erklärung der Menschen- und Bürgerrechte verabschiedet?',
      ['Frankreich', 'in Frankreich'],
      'Die Erklärung entstand während der Französischen Revolution.',
    ),
    'erklaerung',
  ],
  [
    'daten',
    'Die Idee der Volksherrschaft ist alt, wurde aber in der Neuzeit neu begründet. Zwischen den Ereignissen liegen lange Zeiträume.',
    timeline({
      mode: 'place',
      question: 'Lege die Ereignisse auf den Zeitstrahl.',
      axis: { min: -600, max: 2000, step: 1, tickStep: 500 },
      events: [
        { label: 'Athens Demokratie unter Perikles', year: -440, tolerance: 80 },
        { label: 'Lockes Buch über die Regierung', year: 1689, tolerance: 30 },
        { label: 'Rousseaus Gesellschaftsvertrag', year: 1762, tolerance: 30 },
        { label: 'Grundgesetz', year: 1949, tolerance: 60 },
      ],
      solution: 'um 440 v. Chr., 1689, 1762, 1949',
      explanation: 'Athen um 440 v. Chr., Locke 1689, Rousseau 1762, Grundgesetz 1949.',
    }),
    'daten',
  ],
  [
    'ablauf',
    'Vom Gedanken bis zum Grundgesetz war es ein langer Weg. Dabei wirkten Ideen und Revolutionen zusammen.',
    sort(
      'Ordne die Schritte vom frühesten zum spätesten.',
      ['Volksversammlung in Athen', 'Locke schreibt über Zustimmung', 'Amerikanische Unabhängigkeitserklärung', 'Französische Erklärung der Menschenrechte', 'Grundgesetz'],
      'Athen, 1689, 1776, 1789, 1949.',
    ),
    'daten',
  ],
  [
    'staat',
    'Eine Verfassung legt fest, wer im Staat was darf. Auch die Regierenden sind an sie gebunden.',
    cause(
      'Ordne jeder Ursache ihre Folge zu.',
      [
        ['Die Verfassung legt Rechte fest', 'Niemand darf sie einfach missachten'],
        ['Abgeordnete werden regelmäßig gewählt', 'Sie müssen sich vor den Wählern rechtfertigen'],
        ['Gerichte sind unabhängig', 'Sie können die Regierung an Recht binden'],
      ],
      'Recht, Wahlen und unabhängige Gerichte begrenzen die Macht.',
    ),
  ],
  [
    'urteil',
    'Volkssouveränität ist ein Anspruch. Ob er erfüllt ist, hängt davon ab, wer tatsächlich mitwirken darf.',
    mc(
      'Woran prüft man, ob die Volkssouveränität wirklich gilt?',
      'Wer wählen darf und ob Wahlen frei sind',
      ['Ob der Staat besonders viele Paläste hat', 'Ob die Regierung lange im Amt bleibt', 'Ob das Wort „Volk“ oft im Gesetz steht'],
      'Entscheidend sind Wahlrecht, freie Wahlen und Kontrolle, nicht schöne Worte.',
    ),
  ],
])

export const GESCHICHTE_7_NEU_H_GENERATORS: Record<string, Topic['generate']> = {
  'ge-k7-lb1-neuzeit__neu': NEUZEIT,
  'ge-k7-lb1-renaissance__neu': RENAISSANCE,
  'ge-k7-lb1-humanismus': HUMANISMUS,
  'ge-k7-lb1-erfindungen-weltbild': ERFINDUNGEN,
  'ge-k7-lb1-entdeckungen__neu': ENTDECKUNGEN,
  'ge-k7-lb1-amerika-hochkultur': AMERIKA,
  'ge-k7-lb1-reformation-krieg__neu': REFORMATION,
  'ge-k7-lb4-legitimation__neu': LEGITIMATION,
  'ge-k7-lb4-gottesgnade': GOTTESGNADE,
  'ge-k7-lb4-verfassung': VERFASSUNG,
}
