/**
 * Geschichte Gymnasium Sachsen, Klasse 5, Paket A (LB1 Orientierung, LB2 Steinzeit bis Hochkultur).
 * Händisch verfasste Neu-Kopien (`__neu`), gesperrt bis zur Freigabe.
 * Belege: docs/lehrplan-mapping/geschichte-belege-a.md.
 * Selbst geschriebene Quellentexte sind als „erfundener Beispieltext“ gekennzeichnet.
 */
import type { Rng } from '../lib/rng'
import { bioFw, classifySlotsTask, matchTermsTask, mcTask, multiPickTask, pick, sortChronologyTask } from './biologieHelpers'
import { constitutionTask, type ConstitutionTaskInput } from './constitutionTaskHelpers'
import { historyMapTask, type HistoryMapTaskInput } from './historyMapTaskHelpers'
import { idKeyTask, type IdKeyTaskInput } from './idKeyTaskHelpers'
import { barChartTask, type BarChartTaskInput } from './interactionTaskHelpers'
import { sourceAnalysisTask, type SourceAnalysisTaskInput } from './sourceAnalysisTaskHelpers'
import { causeEffectTask, sourceQuoteTask, textTask } from './taskHelpers'
import { timelineTask, type TimelineTaskInput } from './timelineTaskHelpers'
import type { Fachwissen, Task, Topic } from './types'

type Make = (rng: Rng, fw: Fachwissen) => Task
type Entry = readonly [key: string, wissen: string, make: Make]

const wiki = (lemma: string, text: string): Fachwissen =>
  bioFw(text, `Wikipedia: ${lemma}`, `https://de.wikipedia.org/wiki/${encodeURIComponent(lemma.replace(/ /g, '_'))}`)

/** Ein Thema = feste Liste handgeschriebener Aufgaben; jede hat eigenes Fachwissen und eigene Fakt-ID. */
function bank(topic: string, lemma: string, entries: readonly Entry[]): Topic['generate'] {
  return (rng) => {
    const [key, wissen, make] = pick(rng, entries)
    const id = `ge:k5a:${topic}:${key}`
    const fw = wiki(lemma, wissen)
    return { ...make(rng, fw), fachwissen: fw, dedupeKey: id, contentIds: [id] }
  }
}

const mc = (question: string, correct: string, wrong: string[], explanation: string): Make =>
  (rng, fachwissen) => mcTask(rng, { question, correct, wrong, explanation, fachwissen })

const multi = (question: string, correct: string[], wrong: string[], explanation: string): Make =>
  (rng, fachwissen) => multiPickTask(rng, { question, correct, wrong, explanation, fachwissen })

const match = (question: string, pairs: [string, string][], distractor: string, explanation: string): Make =>
  (rng, fachwissen) =>
    matchTermsTask(rng, {
      question,
      terms: pairs.map((p) => p[0]),
      meanings: pairs.map((p) => p[1]),
      distractor,
      solution: pairs.map((p) => `${p[0]} → ${p[1]}`).join('; '),
      explanation,
      fachwissen,
    })

/** `labels` in der richtigen Reihenfolge. */
const sort = (question: string, labels: string[], explanation: string): Make =>
  (rng, fachwissen) =>
    sortChronologyTask(rng, { question, labels, solution: labels.join(' → '), explanation, fachwissen })

/** Aussagen (mehr als Kategorien) den Kategorien zuordnen. */
const classify = (question: string, categories: string[], items: [string, number][], explanation: string): Make =>
  (rng, fachwissen) =>
    classifySlotsTask(rng, {
      question,
      slotLabels: categories,
      itemLabels: items.map((i) => i[0]),
      correctSlots: items.map((i) => i[1]),
      solution: items.map((i) => `${i[0]}: ${categories[i[1]]}`).join('; '),
      explanation,
      fachwissen,
    })

const cause = (
  question: string,
  links: [string, string][],
  explanation: string,
  titles: [string, string] = ['Ursache', 'Wirkung'],
): Make =>
  (rng, fachwissen) => {
    const order = links.map((_, i) => i)
    for (let i = order.length - 1; i > 0; i--) {
      const j = Math.floor(rng() * (i + 1))
      ;[order[i], order[j]] = [order[j]!, order[i]!]
    }
    return causeEffectTask({
      question,
      left: links.map((l, i) => ({ id: `u${i}`, label: l[0] })),
      right: order.map((i) => ({ id: `w${i}`, label: links[i]![1] })),
      correctLinks: Object.fromEntries(links.map((_, i) => [`u${i}`, `w${i}`])),
      leftTitle: titles[0],
      rightTitle: titles[1],
      instruction: 'Ordne jedem Eintrag links den passenden Eintrag rechts zu.',
      solution: links.map((l) => `${l[0]} → ${l[1]}`).join('; '),
      explanation,
      fachwissen,
    })
  }

const enter = (question: string, accepted: string[], explanation: string): Make =>
  (_rng, fachwissen) => textTask({ question, accepted, solution: accepted[0]!, explanation, fachwissen })

const quote = (question: string, sourceText: string, correct: string, wrong: string[], explanation: string): Make =>
  (rng, fachwissen) => {
    const choices = [correct, ...wrong]
    const shift = Math.floor(rng() * choices.length)
    return sourceQuoteTask({
      question,
      sourceText,
      sourceLabel: 'Quellentext',
      attribution: 'erfundener Beispieltext',
      choices: [...choices.slice(shift), ...choices.slice(0, shift)],
      correct,
      solution: correct,
      explanation,
      fachwissen,
    })
  }

const tl = (input: TimelineTaskInput): Make => () => timelineTask(input)
const map = (input: HistoryMapTaskInput): Make => () => historyMapTask(input)
const source = (input: SourceAnalysisTaskInput): Make => () => sourceAnalysisTask(input)
const bars = (input: BarChartTaskInput): Make => () => barChartTask(input)
const idkey = (input: IdKeyTaskInput): Make => () => idKeyTask(input)
const scheme = (input: ConstitutionTaskInput): Make => () => constitutionTask(input)

/** Vereinfachtes Modell der ägyptischen Verwaltung (oben = höherer Rang). */
const AEGYPTEN_SCHEMA = {
  title: 'Ägypten: Rang und Verwaltung (vereinfacht)',
  year: 'um 2500 v. Chr.',
  boxes: [
    { id: 'pharao', label: 'Pharao', row: 0, col: 0.5 },
    { id: 'wesir', label: 'Wesir', row: 1, col: 0.5 },
    { id: 'schreiber', label: 'Schreiber', row: 2, col: 0.5 },
    { id: 'bauern', label: 'Bauern', row: 3, col: 0.5, group: true },
  ],
}

const example = (title: string) => ({
  author: 'TaskTrophy',
  title,
  year: 2026,
  reference: 'erfundener Beispieltext',
  kind: 'example' as const,
})

// ───────────────────────── LB1: Orientierung – Überblick ─────────────────────────

const ORIENTIERUNG = bank('orientierung', 'Geschichtswissenschaft', [
  ['frage', 'Geschichte beginnt mit Fragen an die Vergangenheit. Eine gute Frage lässt sich mit Spuren aus der damaligen Zeit untersuchen.',
    mc('Welche Frage ist eine Frage an die Geschichte?', 'Wie lebten Kinder in unserem Ort vor 100 Jahren?', ['Wie warm wird es in unserem Ort morgen Mittag?', 'Welche Mannschaft gewinnt wohl das nächste Spiel?', 'Wie viele Seiten hat mein neues Heft für Mathe?'],
      'Geschichtsfragen richten sich auf die Vergangenheit und lassen sich mit Quellen untersuchen.')],
  ['orte', 'Spuren der Vergangenheit werden an verschiedenen Orten gesammelt. Wer forscht, überlegt zuerst, wo passende Unterlagen oder Gegenstände liegen könnten.',
    match('Wo suchst du was? Ordne zu.', [['Archiv', 'Alte Urkunden und Akten lesen'], ['Museum', 'Alte Gegenstände ausgestellt ansehen'], ['Bibliothek', 'Bücher der Forschung ausleihen'], ['Denkmal', 'Sehen, woran eine Stadt erinnern will']], 'Fahrzeiten der heutigen Busse ablesen',
      'Archive bewahren Schriftstücke, Museen Gegenstände, Bibliotheken Bücher; Denkmäler erinnern.')],
  ['lebensleiste', 'Ein Zeitstrahl ordnet Ereignisse maßstäblich an. Gleich lange Abstände auf der Linie bedeuten gleich lange Zeiten.',
    tl({ mode: 'place', question: 'Mia wurde 2015 geboren. Im Alter von 3 Jahren zog sie um, mit 6 Jahren kam sie in die Schule, mit 10 Jahren auf das Gymnasium. Lege die drei Ereignisse auf den Zeitstrahl.', axis: { min: 2014, max: 2028, step: 1, tickStep: 2 },
      events: [{ label: 'Mia zieht um', year: 2018, tolerance: 0 }, { label: 'Mia wird eingeschult', year: 2021, tolerance: 0 }, { label: 'Mia wechselt aufs Gymnasium', year: 2025, tolerance: 0 }],
      solution: 'Umzug 2018, Einschulung 2021, Gymnasium 2025', explanation: 'Zum Geburtsjahr 2015 addierst du jeweils das Alter: 2018, 2021 und 2025.' })],
  ['generationen', 'Familiengeschichte reicht oft über drei oder vier Generationen. Zeitzeugen können nur von der Zeit berichten, die sie selbst erlebt haben.',
    sort('Ordne nach dem Geburtsjahr: Wer wurde in einer Familie zuerst geboren?', ['Uroma', 'Opa', 'Mutter', 'Kind'], 'Jede Generation ist jünger als die vorige.')],
  ['spuren', 'Die Vergangenheit hat im Alltag viele Spuren hinterlassen. Wer sie erkennt, kann mitten im eigenen Wohnort zu forschen beginnen.',
    multi('Welche Dinge in einem Ort sind Spuren der Vergangenheit? Wähle alle passenden.', ['Eine alte Stadtmauer', 'Der Straßenname „Gerbergasse“', 'Ein Grabstein mit Jahreszahl'], ['Die Wettervorhersage für morgen', 'Der Stundenplan der nächsten Woche'],
      'Mauer, alter Straßenname und Grabstein stammen aus früherer Zeit.')],
  ['zeitzeuge-fragen', 'Zeitzeugen erzählen, was sie selbst erlebt haben. Ihre Erinnerung kann lückenhaft sein, deshalb vergleicht man sie mit anderen Spuren.',
    source({ mode: 'evidence', question: 'Ein Opa erzählt. Womit lässt sich seine Aussage nachprüfen? Tippe die Sätze an, die auf eine Spur zum Nachprüfen hinweisen.', statement: 'Diese Stellen nennen etwas, das man nachprüfen kann.', source: example('Opa erzählt von seiner Schulzeit'),
      segments: [{ text: 'Ich war ein fröhliches Kind.' }, { text: 'Mein Zeugnis von damals liegt noch im Schrank.', evidence: true }, { text: 'Die Sommer waren schöner als heute.' }, { text: 'Auf dem Klassenfoto stehe ich ganz links.', evidence: true }, { text: 'Lernen hat damals mehr Spaß gemacht.' }],
      solution: 'Zeugnis und Klassenfoto', explanation: 'Zeugnis und Foto kann man ansehen. Gefühle und Vergleiche lassen sich kaum nachprüfen.' })],
  ['ortsnamen', 'Ortsnamen und Straßennamen sind oft viele Jahrhunderte alt. Sprachforschung kann erklären, was sie ursprünglich bedeuteten.',
    mc('Eine Straße heißt „Töpfermarkt“. Was lässt sich daraus zunächst vermuten?', 'Dort wurden früher vielleicht Töpferwaren verkauft', ['Dort wurde ganz sicher niemals etwas anderes verkauft', 'Dort wohnen bis heute alle Töpferfamilien der Stadt', 'Der Name wurde erst vor wenigen Wochen ausgedacht'],
      'Der Name ist ein Hinweis, aber noch kein Beweis. Man prüft ihn mit weiteren Quellen.')],
  ['weg', 'Forschen läuft in Schritten ab, die aufeinander aufbauen. Wer planvoll vorgeht, kann später erklären, wie das Ergebnis entstanden ist.',
    sort('Du erforschst die Geschichte deiner Schule. Ordne die Schritte.', ['Eine Frage stellen', 'Quellen suchen', 'Quellen prüfen und auswerten', 'Ergebnis vorstellen'], 'Erst die Frage, dann Suche, Prüfung und Vorstellung.')],
  ['fund-arten', 'Spuren aus früheren Zeiten sehen sehr verschieden aus. Man kann sie danach unterscheiden, ob sie geschrieben, gebaut oder erzählt sind.',
    classify('Welche Art von Spur ist das?', ['Gegenstand oder Bauwerk', 'Schriftstück', 'Erzählung'], [['Ein Spinnrad auf dem Dachboden', 0], ['Die Burgruine am Fluss', 0], ['Ein Brief der Urgroßmutter', 1], ['Ein altes Kochrezept in Handschrift', 1], ['Oma berichtet vom ersten Fernseher', 2]], 'Dinge und Bauten, Geschriebenes und mündliche Berichte sind drei Arten von Spuren.')],
  ['warum', 'Um mehr über früher zu erfahren, kann man verschiedene Wege gehen. Jeder Weg liefert eine andere Art von Wissen.',
    cause('Was hilft wobei? Ordne zu.', [['Alte Karten vergleichen', 'Man sieht, wie ein Ort gewachsen ist'], ['Ältere Menschen befragen', 'Man erfährt Erinnerungen aus erster Hand'], ['Eine Zeitleiste zeichnen', 'Man erkennt Abstände zwischen Ereignissen'], ['Ein Museum besuchen', 'Man sieht echte Gegenstände von früher']], 'Jeder Weg beantwortet andere Fragen.', ['Vorgehen', 'Nutzen'])],
  ['dauer', 'Zeitspannen berechnet man, indem man das frühere Jahr vom späteren abzieht. Das gilt für Jahre, die beide nach Christi Geburt liegen.',
    enter('Ein Haus wurde 1908 gebaut. Wie viele Jahre alt war es im Jahr 2008?', ['100', '100 Jahre'], '2008 − 1908 = 100 Jahre.')],
  ['chronik', 'Texte über frühere Jahre verfolgen ganz verschiedene Ziele. Wer sie liest, achtet deshalb genau auf Aufbau, Wortwahl und Angaben.',
    quote('Was für einen Text liest du hier?', 'Im Jahr 1954 wurde der neue Brunnen eingeweiht. 1961 folgte das Dach der Turnhalle. 1970 erhielt der Ort eine Buslinie.', 'Eine Chronik, die Ereignisse der Reihe nach nennt', ['Ein Gedicht, das eine Stimmung ausdrücken soll', 'Eine Werbung, die etwas verkaufen möchte', 'Ein Märchen mit erfundenen Zauberwesen'],
      'Jahreszahlen in zeitlicher Folge sind typisch für eine Chronik.')],
  ['karte-ort', 'Geschichtskarten zeigen, wo etwas geschah. Raum und Zeit gehören zur Orientierung zusammen.',
    map({ mode: 'select', map: 'sachsen', question: 'Orientiere dich auf der Karte von Sachsen: Tippe Dresden und Leipzig an.', places: ['dresden', 'leipzig', 'chemnitz', 'zwickau', 'bautzen'], targets: ['dresden', 'leipzig'],
      solution: 'Dresden und Leipzig', explanation: 'Leipzig liegt im Nordwesten Sachsens, Dresden an der Elbe weiter östlich.' })],
  ['jetzt-damals', 'Vergleiche zwischen früher und heute zeigen Veränderungen, aber auch Gleiches. Man vergleicht dabei immer dieselbe Sache.',
    classify('Früher oder heute? Ordne die Beobachtungen zum Schulalltag zu (Beispiel: Schule vor 100 Jahren).', ['Eher Schule vor 100 Jahren', 'Eher Schule heute'], [['Schreiben auf der Schiefertafel', 0], ['Kohleofen im Klassenraum', 0], ['Digitale Tafel an der Wand', 1], ['Lernen mit dem Tablet', 1]], 'Schiefertafel und Kohleofen gehörten früher zum Alltag, digitale Geräte erst in jüngster Zeit.')],
  ['gegenstand-fragen', 'Ein Gegenstand erzählt nicht von selbst. Erst gezielte Fragen an den Fund bringen Erkenntnisse über das Leben früherer Menschen.',
    multi('Du findest ein altes Bügeleisen. Welche Fragen helfen beim Erforschen?', ['Wann ungefähr wurde es benutzt?', 'Wie wurde es heiß gemacht?', 'Wem in der Familie gehörte es?'], ['Wird es nächstes Jahr wieder modern sein?', 'Welches neue Bügeleisen ist heute am billigsten?'],
      'Alter, Gebrauch und Besitzer führen zu Erkenntnissen über früher.')],
  ['wissen-grenze', 'Über manche Zeiten ist viel bekannt, über andere wenig. Gute Forschung sagt deshalb offen, wo ihr Wissen endet.',
    mc('Warum weiß man über manche Zeiten nur sehr wenig?', 'Von dort sind nur wenige Spuren erhalten geblieben', ['Damals sind überhaupt keine Dinge geschehen', 'Die Menschen hatten in jener Zeit kein Leben', 'Forschende dürfen diese Zeiten nicht untersuchen'],
      'Ohne Spuren bleiben Lücken. Ereignisse gab es trotzdem.')],
])

// ───────────────────────── LB1: Quellen und Quellenkritik ─────────────────────────

const QUELLEN = bank('quellen', 'Quelle (Geschichtswissenschaft)', [
  ['himmelsscheibe', 'Die Himmelsscheibe von Nebra wurde 1999 von Raubgräbern auf dem Mittelberg in Sachsen-Anhalt ausgegraben. Sie ist rund 3600 bis 4100 Jahre alt und heute in Halle ausgestellt.',
    mc('Die Himmelsscheibe von Nebra: Welche Art von Quelle ist sie?', 'Eine Sachquelle, also ein erhaltener Gegenstand', ['Eine Textquelle, also ein geschriebener Bericht', 'Eine Tonquelle, also eine alte Aufnahme', 'Ein Schulbuchtext, also eine Darstellung'],
      'Die Scheibe ist ein Gegenstand aus der Vergangenheit und enthält keinen Text.')],
  ['grenze-gegenstand', 'Gegenstände sind wichtige Zeugnisse aus der Vergangenheit. Jede Art von Quelle beantwortet manche Fragen gut und andere gar nicht.',
    multi('Die Himmelsscheibe trägt keine Schrift. Was kann man aus ihr allein NICHT sicher erfahren?', ['Wie die Besitzer sie genannt haben', 'Welche Worte man bei ihrer Nutzung sprach'], ['Dass man damals Metall bearbeiten konnte', 'Dass goldene Zeichen auf der Scheibe liegen'],
      'Namen und Worte überliefert ein schriftloser Gegenstand nicht. Material und Aussehen kann man untersuchen.')],
  ['ueberrest-tradition', 'Überreste entstehen nebenbei aus dem Leben. Traditionsquellen wurden dagegen geschaffen, um anderen oder der Nachwelt etwas mitzuteilen.',
    classify('Überrest oder Tradition? Ordne zu.', ['Überrest (nebenbei entstanden)', 'Tradition (will berichten)'], [['Ein Einkaufszettel', 0], ['Eine zerbrochene Schüssel', 0], ['Eine Lebensgeschichte für die Enkel', 1], ['Eine Gedenktafel an einem Haus', 1]], 'Zettel und Schüssel waren nicht für die Nachwelt gedacht. Lebensbericht und Tafel sollen erinnern.')],
  ['schlüssel', 'Ein Bestimmungsschlüssel führt mit Entweder-oder-Aussagen Schritt für Schritt zu einer Einordnung. So lassen sich Funde ordnen.',
    idkey({ question: 'Bestimme das Fundstück mit dem Schlüssel.', specimen: 'brief',
      couplets: [
        { id: '1', feature: 'Schrift', a: { text: 'Es steht Schrift darauf', value: 'ja', goto: '2' }, b: { text: 'Es steht keine Schrift darauf', value: 'nein', goto: '3' } },
        { id: '2', feature: 'Absicht', a: { text: 'Es wurde für die Nachwelt geschrieben', value: 'Nachwelt', taxon: 'chronik' }, b: { text: 'Es wurde für den Alltag geschrieben', value: 'Alltag', taxon: 'brief' } },
        { id: '3', feature: 'Form', a: { text: 'Es ist ein gezeichnetes oder gemaltes Bild', value: 'Bild', taxon: 'bild' }, b: { text: 'Es ist ein Gerät oder Gefäß', value: 'Gerät', taxon: 'sache' } },
      ],
      taxa: [
        { id: 'brief', label: 'Schriftlicher Überrest', description: 'Eine Postkarte: „Liebe Tante, ich komme Sonntag mit dem Zug. Bitte hol mich ab.“', traits: { Schrift: 'ja', Absicht: 'Alltag' } },
        { id: 'chronik', label: 'Schriftliche Tradition' }, { id: 'bild', label: 'Bildquelle' }, { id: 'sache', label: 'Sachquelle' },
      ],
      solution: 'Weg 1a → 2b: Schriftlicher Überrest', explanation: 'Die Postkarte trägt Schrift (1a) und diente dem Alltag (2b).' })],
  ['zwei-berichte', 'Berichte zum selben Ereignis können sich unterscheiden. Wer schreibt, sieht und bewertet das Geschehen von seinem eigenen Platz aus.',
    source({ mode: 'text', question: 'Zwei Zuschauer berichten vom selben Fest. Markiere Tatsachen und Meinungen.', source: example('Bericht von Jonas'), categories: ['Tatsache', 'Meinung'],
      segments: [{ text: 'Das Fest begann am Samstag um 14 Uhr.', category: 'Tatsache' }, { text: 'Es war das schönste Fest aller Zeiten!', category: 'Meinung' }, { text: 'Liebe Grüße!' }],
      second: { source: example('Bericht von Emil'), segments: [{ text: 'Der Bürgermeister hielt eine Rede.', category: 'Tatsache' }, { text: 'Die Rede war furchtbar langweilig.', category: 'Meinung' }, { text: 'Bis bald!' }] },
      solution: 'Tatsachen: Beginn und Rede; Meinungen: schönstes Fest, langweilig', explanation: 'Uhrzeit und Rede kann man prüfen. „Schönste“ und „langweilig“ sind Urteile.' })],
  ['widerspruch', 'Berichte über dasselbe Ereignis stimmen nicht immer überein. Dafür gibt es viele Gründe, etwa Irrtum, schlechte Sicht oder eine bestimmte Absicht.',
    mc('Zwei Berichte nennen verschiedene Zahlen für die Gäste eines Festes. Was tust du als Forscherin oder Forscher?', 'Weitere Quellen suchen und beide Berichte prüfen', ['Die größere Zahl nehmen, weil sie mehr hermacht', 'Den kürzeren Bericht als wahr ansehen und fertig', 'Beide Berichte wegwerfen und die Zahl erfinden'],
      'Erst Prüfung und weitere Belege zeigen, was wahrscheinlich ist.')],
  ['darstellung', 'Wer über frühere Zeiten liest, begegnet zwei Arten von Material. Man prüft, ob es aus der Zeit selbst stammt oder erst später darüber entstanden ist.',
    classify('Quelle aus der Zeit oder spätere Darstellung? (Thema: die Stadt vor 200 Jahren)', ['Quelle aus der Zeit', 'Spätere Darstellung'], [['Ein Stadtplan von damals', 0], ['Ein Brief eines Bäckers von damals', 0], ['Ein neues Sachbuch über die Stadt', 1], ['Ein heutiger Film über das Leben damals', 1]], 'Quellen stammen aus der Zeit selbst, Darstellungen wurden später verfasst.')],
  ['pruefschritte', 'Quellenkritik stellt an jede Quelle Fragen. So erkennt man, wie viel man ihr glauben kann.',
    match('Welche Frage der Quellenkritik passt wozu?', [['Wer?', 'Wer hat die Quelle verfasst?'], ['Wann?', 'Aus welcher Zeit stammt sie?'], ['Wozu?', 'Welche Absicht steckt dahinter?'], ['Für wen?', 'An wen richtet sie sich?']], 'Wie viel Geld ist die Quelle heute wert?', 'Verfasser, Zeit, Absicht und Empfänger helfen beim Prüfen.')],
  ['rekonstruktion', 'Vergangenes ist vorbei und lässt sich nicht noch einmal ansehen. Historiker setzen aus Spuren ein begründetes Bild zusammen.',
    classify('Geschichte wird aus Spuren zusammengesetzt. Was ist belegt, was ist ergänzt? (Fund: Reste eines Herdes mit verbrannten Knochen.)', ['Am Fund ablesbar', 'Ergänzt und vermutet'], [['An dieser Stelle brannte ein Feuer', 0], ['Im Herd liegen Knochen von Tieren', 0], ['Die Familie erzählte sich dabei Geschichten', 1], ['Der Vater war der beste Koch im Dorf', 1]], 'Feuerspuren und Knochen kann man untersuchen. Gespräche und Kochkünste hinterlassen keine Spur.')],
  ['absicht', 'Wer etwas veröffentlicht, will oft Eindruck machen. Lob und starke Worte können ein Zeichen für eine Absicht sein.',
    quote('Welche Absicht verfolgt der Text vermutlich?', 'Unser Bürgermeister ist der klügste Mann im Land! Keiner baut so schöne Brücken wie er. Wählt ihn wieder!', 'Er will Menschen dazu bringen, den Bürgermeister zu wählen', ['Er will nüchtern über die Baukosten einer Brücke berichten', 'Er will erklären, wie man eine Brücke richtig konstruiert', 'Er will den Bürgermeister kritisieren und abwählen lassen'],
      'Lob und der Aufruf „Wählt ihn wieder“ zeigen die Werbeabsicht.')],
  ['fehlt', 'Keine Quelle erzählt alles. Oft fehlt, was für die damaligen Menschen selbstverständlich war oder was sie nicht sagen wollten.',
    source({ mode: 'evidence', question: 'Welche Sätze zeigen, dass dem Schreiber etwas fehlt oder er es nicht weiß?', statement: 'Diese Stellen zeigen eine Lücke im Wissen des Schreibers.', source: example('Aus einem Tagebuch'),
      segments: [{ text: 'Heute brannte die Scheune des Nachbarn.' }, { text: 'Wie das Feuer entstand, weiß niemand.', evidence: true }, { text: 'Alle halfen mit Eimern.' }, { text: 'Ob Tiere darin waren, habe ich nicht erfahren.', evidence: true }, { text: 'Es war ein sehr langer Tag.' }],
      solution: 'Ursache des Feuers und Tiere sind unbekannt', explanation: 'Der Schreiber sagt selbst, was er nicht weiß.' })],
  ['reihenfolge', 'Quellenarbeit folgt einer Reihenfolge. Zuerst bestimmt man, was man vor sich hat, erst danach deutet man den Inhalt.',
    sort('Du untersuchst einen alten Brief. Ordne die Schritte.', ['Feststellen, wer wann an wen schrieb', 'Den Inhalt in eigenen Worten wiedergeben', 'Die Absicht des Schreibers prüfen', 'Ein eigenes Urteil formulieren'], 'Erst Herkunft, dann Inhalt, dann Kritik und Urteil.')],
  ['staerke', 'Jede Quellenart hat ihre Stärken und ihre Grenzen. Forschende nutzen deshalb mehrere Arten gemeinsam und vergleichen, was sie erfahren.',
    cause('Welche Quelle beantwortet welche Frage gut? Ordne zu.', [['Alter Kochtopf', 'Woraus man damals Gefäße machte'], ['Tagebuch', 'Was eine Person erlebte und fühlte'], ['Alte Stadtkarte', 'Wo früher Straßen verliefen'], ['Gemälde eines Marktes', 'Wie ein Maler das Markttreiben sah']], 'Jede Quelle zeigt einen anderen Ausschnitt.', ['Quelle', 'Sie zeigt'])],
  ['bild-kritisch', 'Bilder wirken wie ein Blick in die Vergangenheit. Der Maler wählt jedoch aus, was er zeigt und was er weglässt.',
    mc('Warum darf man ein altes Gemälde nicht einfach wie ein Foto lesen?', 'Der Maler wählte aus und wollte etwas zeigen', ['Die Farben alter Bilder sind nach einem Jahr weg', 'Auf Gemälden sind niemals echte Menschen zu sehen', 'Gemälde stammen immer erst aus unserer heutigen Zeit'],
      'Ein Bild ist eine Deutung. Man fragt nach Auftrag und Absicht.')],
  ['augenzeuge', 'Wer selbst dabei war, sieht nur einen Teil des Geschehens. Erinnerungen, die lange danach aufgeschrieben werden, können sich verschoben haben.',
    enter('Wie nennt man eine Person, die ein Ereignis mit eigenen Augen gesehen hat?', ['Augenzeuge', 'Augenzeugin', 'Zeitzeuge', 'Zeitzeugin', 'Zeuge', 'Zeugin'], 'Augenzeugen erlebten das Ereignis selbst.')],
  ['wahrheit', 'Deutungen können sich ändern, wenn neue Quellen auftauchen. Gute Forschung sagt offen, was sicher und was vermutet ist.',
    multi('Welche Formulierungen zeigen, dass jemand vorsichtig mit Quellen umgeht?', ['„Vermutlich war es so, denn zwei Funde sprechen dafür.“', '„Das ist noch nicht sicher geklärt.“'], ['„Genau so war es, da braucht man keine Belege.“', '„Ich weiß es, weil ich es mir vorstelle.“'],
      'Wer Unsicherheit nennt und Belege angibt, arbeitet sorgfältig.')],
])

// ───────────────────────── LB1: Zeitrechnung und Chronologie ─────────────────────────

const ZEITRECHNUNG = bank('zeit', 'Zeitrechnung', [
  ['achse-mix', 'Auf einer Zeitleiste liegen Jahre vor Christi Geburt links und Jahre danach rechts. Ein Jahr 0 gibt es in dieser Zählung nicht.',
    tl({ mode: 'place', question: 'Lege die Ereignisse auf den Zeitstrahl.', axis: { min: -3000, max: 2000, step: 50, tickStep: 1000 },
      events: [{ label: 'Bau der großen Pyramide von Gizeh', year: -2550, tolerance: 200 }, { label: 'Sagenhafte Gründung Roms', year: -750, tolerance: 150 }, { label: 'Ende des Weströmischen Reiches', year: 500, tolerance: 150 }, { label: 'Kolumbus erreicht Amerika', year: 1500, tolerance: 150 }],
      solution: 'Pyramide um 2550 v. Chr., Rom 753 v. Chr., Westrom 476, Kolumbus 1492', explanation: 'Vor Christus zählt man rückwärts, nach Christus vorwärts.' })],
  ['dauer-zeitenwende', 'Bei Zeitspannen über die Zeitenwende addiert man die Jahre davor und danach und zieht eins ab. Ein Jahr 0 fehlt nämlich.',
    tl({ mode: 'duration', question: 'Wie viele Jahre liegen zwischen 20 v. Chr. und 30 n. Chr.?', axis: { min: -40, max: 40, tickStep: 20, step: 1 }, from: -20, to: 30, label: 'Zeitraum', solution: '49 Jahre', explanation: '20 + 30 − 1 = 49, weil es kein Jahr 0 gibt.' })],
  ['vchr-vergleich', 'Jahresangaben vor Christi Geburt zählen von diesem Punkt aus zurück in die Vergangenheit. Die Zählung nach Christi Geburt läuft dagegen in Richtung Gegenwart.',
    sort('Ordne die Jahre, beginnend mit dem ältesten.', ['3000 v. Chr.', '500 v. Chr.', '1 n. Chr.', '800 n. Chr.'], 'Bei v. Chr. ist die größere Zahl früher.')],
  ['jahrhundert-1', 'Ein Jahrhundert umfasst hundert Jahre. Das erste Jahrhundert n. Chr. reicht vom Jahr 1 bis zum Jahr 100.',
    enter('In welchem Jahrhundert liegt das Jahr 1492? Schreibe nur die Zahl.', ['15', '15.', '15. Jahrhundert'], '1401 bis 1500 ist das 15. Jahrhundert.')],
  ['jahrhundert-2', 'Jahre mit zwei Nullen am Ende gehören noch zum vorhergehenden Jahrhundert. Das Jahr 2000 war so das letzte seines Jahrhunderts.',
    classify('Zu welchem Jahrhundert gehören diese Jahre?', ['18. Jahrhundert', '19. Jahrhundert'], [['1750', 0], ['1800', 0], ['1801', 1], ['1899', 1]], '1800 beendet das 18. Jahrhundert, 1801 beginnt das 19.')],
  ['begriffe', 'Zeitbegriffe helfen, lange Zeiten einzuteilen. Wer sie kennt, kann Angaben in Texten schneller einordnen.',
    match('Was bedeuten die Zeitbegriffe?', [['Jahrzehnt', '10 Jahre'], ['Jahrhundert', '100 Jahre'], ['Jahrtausend', '1000 Jahre'], ['Generation', 'Ungefähr 25 bis 30 Jahre']], 'Genau 365 Jahre', 'Zehn, hundert, tausend – und eine Generation reicht etwa von Eltern zu Kindern.')],
  ['christlich', 'Jede Jahreszählung braucht einen Ausgangspunkt. Unsere wurde erst im 6. Jahrhundert von dem Mönch Dionysius Exiguus berechnet.',
    mc('Wovon geht die bei uns übliche Jahreszählung aus?', 'Von der angenommenen Geburt Jesu', ['Von der Gründung der Stadt Berlin', 'Von der Krönung Karls des Großen', 'Von der Erfindung des Buchdrucks'],
      'Die Zählung „vor/nach Christus“ richtet sich nach der Geburt Jesu.')],
  ['kalender', 'Menschen haben verschiedene Kalender geschaffen. Sie beginnen an unterschiedlichen Ereignissen und zählen manchmal auch Monate anders.',
    cause('Welche Zählung beginnt womit? Ordne zu.', [['Christliche Zählung', 'Geburt Jesu'], ['Islamische Zählung', 'Auswanderung Mohammeds nach Medina'], ['Jüdische Zählung', 'Erschaffung der Welt nach biblischer Überlieferung'], ['Römische Zählung', 'Sagenhafte Gründung der Stadt Rom']], 'Jede Zählung hat ihren eigenen Ausgangspunkt.', ['Zählung', 'Ausgangspunkt'])],
  ['olympiade', 'Die Griechen zählten die Zeit auch nach Olympiaden, also nach den Abständen der Spiele in Olympia. Die ersten Spiele werden auf 776 v. Chr. datiert.',
    enter('Die Olympischen Spiele fanden alle 4 Jahre statt. Wie viele Jahre liegen zwischen den ersten und den sechsten Spielen?', ['20', '20 Jahre'], 'Zwischen 1. und 6. Spielen liegen 5 Abstände zu je 4 Jahren.')],
  ['islam-jahr', 'Die islamische Zählung beginnt im Jahr 622 unserer Zeitrechnung. Kalender können sich außerdem darin unterscheiden, wie sie Monate und Jahre messen.',
    mc('Warum ist die islamische Jahreszahl nicht einfach unsere Zahl minus 622?', 'Ein Mondjahr ist kürzer als unser Sonnenjahr', ['Ein Mondjahr ist doppelt so lang wie unseres', 'Dort beginnt jedes Jahr mit einem neuen Kalender', 'Dort werden die Schaltjahre rückwärts gezählt'],
      'Weil islamische Jahre kürzer sind, laufen beide Zählungen nicht gleich schnell.')],
  ['zeitraum', 'Ein Zeitstrahl zeigt nicht nur Zeitpunkte, sondern auch Zeiträume. Die Länge der Strecke entspricht der Dauer.',
    tl({ mode: 'span', question: 'Markiere auf dem Zeitstrahl den Zeitraum von 500 v. Chr. bis 500 n. Chr.', axis: { min: -1000, max: 1000, step: 50, tickStep: 500 }, from: -500, to: 500, tolerance: 50, solution: '500 v. Chr. bis 500 n. Chr.', explanation: 'Der Zeitraum beginnt links der Zeitenwende und endet rechts davon.' })],
  ['datierung', 'Manche Jahre kennt man genau, andere nur ungefähr. Wer Angaben liest, achtet deshalb auf die kleinen Wörter vor der Zahl.',
    multi('Welche Angaben sind nur ungefähr?', ['um 3000 v. Chr.', 'vor etwa 5000 Jahren'], ['am 3. Oktober 1990', 'im Jahr 1989 n. Chr.'], '„Um“ und „etwa“ zeigen, dass man nur ungefähr datieren kann.')],
  ['abstand-heute', 'Zeitabstände zwischen v. Chr. und n. Chr. rechnet man durch Addieren. Weil das Jahr 0 fehlt, zieht man eins ab.',
    enter('Kaiser Augustus wurde 63 v. Chr. geboren und starb 14 n. Chr. Wie alt wurde er ungefähr (nur die Zahl)?', ['75', '75 Jahre', '76', '76 Jahre'], '63 + 14 − 1 = 76 Jahre liegen zwischen den beiden Jahren. Augustus starb kurz vor seinem Geburtstag, er wurde also 75.')],
  ['schema', 'Wer Zeiten ordnet, kann Ursachen und Folgen besser erkennen. Dafür muss man wissen, was früher und was später geschehen ist.',
    mc('Welche Aussage ist aus zeitlichen Gründen unmöglich?', 'Etwas aus dem Jahr 1000 löste etwas aus dem Jahr 500 aus', ['Etwas aus dem Jahr 500 beeinflusste etwas aus dem Jahr 900', 'Etwas aus 20 v. Chr. geschah vor etwas aus 5 n. Chr.', 'Etwas aus 300 v. Chr. war vor etwas aus 100 v. Chr. da'],
      'Die Ursache muss zeitlich vor der Folge liegen.')],
  ['mondjahr', 'Ein Jahr nach dem Mond besteht aus zwölf Umläufen des Mondes. Es ist deshalb etwas kürzer als ein Jahr nach der Sonne.',
    enter('Ein Mondjahr hat 354 Tage, unser Jahr meist 365 Tage. Um wie viele Tage ist das Mondjahr kürzer?', ['11', '11 Tage'], '365 − 354 = 11 Tage.')],
  ['vor-nach', 'Die Zeitenwende teilt unsere Jahreszählung in zwei Richtungen. Bei jeder Angabe achtet man deshalb auf den Zusatz.',
    classify('Vor oder nach Christi Geburt?', ['vor Christus', 'nach Christus'], [['Die ersten Olympischen Spiele (Jahr 776)', 0], ['Augustus wird geboren (Jahr 63)', 0], ['Augustus stirbt (Jahr 14)', 1], ['Die islamische Zählung beginnt (Jahr 622)', 1]], 'Olympia und die Geburt des Augustus liegen vor, sein Tod und die islamische Zählung nach Christi Geburt.')],
])

// ───────────────────────── LB1: Archäologische Funde in Sachsen ─────────────────────────

const ARCHAEO = bank('arch', 'Archäologie in Sachsen', [
  ['smac', 'Sachsen hat ein eigenes Landesmuseum für Archäologie mit dem Kurznamen smac. Es wurde 2014 in einem früheren Kaufhaus eröffnet.',
    map({ mode: 'select', map: 'sachsen', question: 'In welcher Stadt steht das sächsische Landesmuseum für Archäologie (smac)?', places: ['chemnitz', 'dresden', 'leipzig', 'bautzen', 'zwickau'], targets: ['chemnitz'], names: true,
      solution: 'Chemnitz', explanation: 'Das smac befindet sich in Chemnitz.' })],
  ['brunnen', 'Bei Leipzig wurden bei Ausgrabungen hölzerne Brunnen der ersten Bauern entdeckt. Ihr Eichenholz ist über 7000 Jahre alt und gibt Einblick in das Handwerk dieser Zeit.',
    mc('Warum konnten Holzbrunnen bei Leipzig über 7000 Jahre erhalten bleiben?', 'Holz blieb im nassen Boden sehr lange erhalten', ['Holz bleibt überall für immer frisch erhalten', 'Holz wird im Boden mit der Zeit von selbst zu Stein', 'Die Bauern strichen die Brunnen mit flüssigem Metall'],
      'Unter Wasser und ohne viel Luft verrottet Holz nur sehr langsam.')],
  ['brunnen-alter', 'Bei Ausgrabungen nahe Leipzig wurden Brunnenkästen aus Eichenholz geborgen. Forschende bestimmten ihr Alter erstaunlich genau.',
    mc('Wie bestimmten Forscher das Alter der Brunnenhölzer?', 'Mit den Jahresringen im Holz', ['Mit dem Geruch des nassen Holzes', 'Mit der Farbe der Erde darunter', 'Mit einer Inschrift der Bauern'],
      'Die Folge breiter und schmaler Ringe verrät das Fälljahr.')],
  ['fund-melden', 'In Sachsen sind Bodenfunde anzeigepflichtig. Wer etwas Altes entdeckt, meldet es, damit Fachleute Fundort und Schichten dokumentieren können.',
    sort('Du findest beim Pflanzen im Garten eine alte Scherbe mit Muster. Ordne die Schritte.', ['Nicht weitergraben und die Stelle merken', 'Die Eltern informieren', 'Fund beim Denkmalschutz melden', 'Fachleute untersuchen die Stelle'], 'So bleibt der Zusammenhang erhalten.')],
  ['raubgrabung', 'Raubgräber nehmen Gegenstände heimlich aus der Erde. Dabei geht verloren, wo und zusammen mit was sie lagen.',
    cause('Raubgrabung: Was folgt woraus?', [['Ein Fund wird heimlich herausgerissen', 'Der Fundzusammenhang geht verloren'], ['Ein Fund wird heimlich verkauft', 'Er verschwindet oft aus der Forschung'], ['Eine Grabung wird sorgfältig gezeichnet', 'Spätere Forscher können alles nachvollziehen']], 'Dokumentation bewahrt Wissen, heimliches Graben zerstört es.')],
  ['schichten', 'Schichten im Boden bilden sich nacheinander. Liegt nichts durcheinander, ist die untere Schicht älter als die obere.',
    classify('In einer ungestörten Grube liegen drei Schichten. Ordne die Funde: oben, Mitte, unten.', ['Obere Schicht (jüngste)', 'Mittlere Schicht', 'Untere Schicht (älteste)'], [['Ein Stein-Schaber', 2], ['Ein Bronze-Messer', 1], ['Ein Knopf aus Plastik', 0]], 'Ungestört liegt das Älteste unten: Stein vor Bronze, Plastik ganz oben.')],
  ['balken', 'Fundzahlen helfen zu vergleichen, was häufig vorkam. Nur Material, das im Boden erhalten bleibt, taucht in der Zählung auf.',
    bars({ question: 'Bei einer Übungsgrabung wurden 8 Keramikscherben, 5 Feuersteine und 2 Metallstücke gefunden. Stelle die Zahlen als Säulendiagramm dar.', categories: ['Scherben', 'Feuersteine', 'Metall'], data: [8, 5, 2], yMax: 10, step: 1, yLabel: 'Anzahl', solution: 'Scherben 8, Feuersteine 5, Metall 2', explanation: 'Die Säulenhöhe entspricht der Anzahl.' })],
  ['erhaltung', 'Im Boden wirken Wasser, Luft und kleine Lebewesen auf jedes Fundstück ein. Wie lange etwas hält, hängt vom Material und vom Boden ab.',
    classify('Was bleibt im Boden meist gut erhalten, was verrottet schnell?', ['Bleibt meist erhalten', 'Verrottet meist schnell'], [['Feuerstein', 0], ['Gebrannte Tonscherbe', 0], ['Wollmantel', 1], ['Korb aus Zweigen', 1]], 'Harte, gebrannte Stoffe überdauern, Pflanzen- und Tierstoffe zerfallen oft.')],
  ['rettung', 'Wo Straßen, Häuser oder Tagebaue entstehen, sind oft auch Archäologen im Einsatz. In Sachsen wurden so schon viele Siedlungsplätze bekannt.',
    mc('Warum graben Archäologen oft gerade vor großen Bauarbeiten?', 'Sie sichern Spuren, bevor der Boden zerstört wird', ['Sie suchen dort nach vergrabenem Geld der Bauherren', 'Sie bauen dabei gleich die neuen Häuser mit auf', 'Sie lockern die Erde, damit die Bagger leichter arbeiten'],
      'Nach dem Bagger wären die Befunde verloren.')],
  ['kreisgraben', 'In Dresden-Nickern wurden beim Autobahnbau große ringförmige Gräben aus der Jungsteinzeit untersucht. Wozu sie dienten, ist nicht sicher geklärt.',
    source({ mode: 'text', question: 'Ein Grabungsbericht: Was ist Beobachtung, was Vermutung?', source: example('Aus einem Grabungsbericht'), categories: ['Beobachtung', 'Vermutung'],
      segments: [{ text: 'Im Boden zeigt sich ein kreisförmiger Graben.', category: 'Beobachtung' }, { text: 'Vielleicht traf sich hier das Dorf zu Festen.', category: 'Vermutung' }, { text: 'Fortsetzung folgt.' }, { text: 'In der Füllung lagen Scherben.', category: 'Beobachtung' }, { text: 'Möglicherweise beobachtete man hier die Sonne.', category: 'Vermutung' }],
      solution: 'Beobachtet: Graben und Scherben; vermutet: Feste und Sonnenbeobachtung', explanation: '„Vielleicht“ und „möglicherweise“ zeigen Deutungen an.' })],
  ['begriffe', 'Die Archäologie hat eigene Fachwörter. Sie beschreiben, was man findet und wie man es dokumentiert.',
    match('Ordne die Fachwörter zu.', [['Befund', 'Spur im Boden, die man nicht mitnehmen kann'], ['Fundstück', 'Gegenstand, den man bergen kann'], ['Grabungszeichnung', 'Genaue Skizze der Lage aller Funde'], ['Restaurierung', 'Schonendes Sichern eines beschädigten Stücks']], 'Verkauf der Funde an Sammler', 'Befunde sind z. B. Gruben, Fundstücke z. B. Scherben.')],
  ['pfostenloch', 'Häuser aus Holz sind längst vergangen. Trotzdem können Fachleute oft zeichnen, wie groß sie waren und in welche Richtung sie standen.',
    mc('Woher wissen Archäologen, wo ein Holzhaus stand, obwohl das Holz verschwunden ist?', 'Dunkle Flecken im Boden zeigen die Pfostenlöcher', ['Das Haus steht noch vollständig unter der Erde', 'Die Bewohner haben Baupläne aus Metall vergraben', 'Alte Bäume wachsen genau in Hausform nach'],
      'Die Reihe der Verfärbungen ergibt den Grundriss.')],
  ['werkzeuge-auswahl', 'Jedes Fundstück wirft Fragen auf. Aus Material, Form und Gebrauchsspuren schließt man auf die Verwendung.',
    multi('Ein Fundstück zeigt Schnittspuren an einem Tierknochen. Worauf kann das hinweisen?', ['Das Tier wurde vermutlich zerlegt', 'Man nutzte scharfe Werkzeuge'], ['Die Menschen konnten schon lesen', 'Das Tier lebte sicher als Haustier'],
      'Schnittspuren zeigen Werkzeuggebrauch beim Zerlegen.')],
  ['grabung-wort', 'Beim Ausgraben wird jede Schicht sorgfältig abgetragen. Alles wird gemessen, fotografiert und beschriftet.',
    enter('Wie nennt man die Fachleute, die durch Ausgrabungen die Vergangenheit erforschen?', ['Archäologen', 'Archäologinnen', 'Archäologe', 'Archäologin'], 'Archäologie ist die Wissenschaft von den materiellen Spuren.')],
  ['zerstoerung', 'Bei einer Ausgrabung arbeiten Fachleute langsam und sorgfältig. Sie zeichnen, fotografieren und beschreiben jeden Arbeitsschritt.',
    quote('Warum hat die Person, die hier spricht, recht?', 'Jede Grabung ist wie ein Buch, das man beim Lesen Seite für Seite zerstört. Deshalb schreiben wir alles auf.', 'Weil ausgegrabene Schichten danach nicht mehr ursprünglich sind', ['Weil die Funde beim Ausgraben erst neu entstehen', 'Weil jede Grabung bereits vorher aufgeschrieben wurde', 'Weil man nach der Grabung alles wieder genau einlegen kann'],
      'Die Dokumentation ersetzt, was beim Graben verloren geht.')],
  ['notieren', 'Ein Gegenstand allein sagt wenig. Die Umstände seiner Entdeckung machen ihn für die Forschung wertvoll.',
    classify('Was gehört ins Fundprotokoll, was nicht?', ['Gehört ins Protokoll', 'Gehört nicht hinein'], [['Genaue Stelle des Fundes', 0], ['Tiefe und Bodenschicht', 0], ['Was direkt daneben lag', 0], ['Lieblingsfarbe des Finders', 1], ['Wunschpreis beim Verkauf', 1]], 'Lage, Schicht und Nachbarfunde erklären den Zusammenhang.')],
])

// ───────────────────────── LB2: Überblick Steinzeit bis Hochkultur ─────────────────────────

const UEBERBLICK = bank('ueberblick', 'Frühgeschichte', [
  ['achse', 'Die Zeit ohne Schrift ist viel länger als die Zeit mit Schrift. Deshalb braucht man große Achsen, um beides darzustellen.',
    tl({ mode: 'place', question: 'Lege die drei Entwicklungen auf den Zeitstrahl (Mitteleuropa und Vorderasien).', axis: { min: -12000, max: -1000, step: 500, tickStep: 2000 },
      events: [{ label: 'Erste Bauern im Vorderen Orient', year: -9500, tolerance: 1000 }, { label: 'Erste Bauern in Sachsen', year: -5500, tolerance: 1000 }, { label: 'Erste Schrift in Mesopotamien', year: -3000, tolerance: 500 }],
      solution: 'um 9500 v. Chr., um 5500 v. Chr., um 3000 v. Chr. (gerundet)', explanation: 'Der Ackerbau begann im Vorderen Orient, erreichte Mitteleuropa Jahrtausende später, die Schrift kam noch später.' })],
  ['epochen', 'Frühe Zeiten werden oft nach dem wichtigsten Werkstoff benannt. Die Übergänge geschahen nicht überall gleichzeitig.',
    sort('Ordne die Zeitabschnitte, beginnend mit dem ältesten.', ['Altsteinzeit', 'Jungsteinzeit', 'Bronzezeit', 'Eisenzeit'], 'Stein, dann Ackerbau, dann Bronze, dann Eisen.')],
  ['vergleich', 'Mit jeder Entwicklung änderten sich Nahrung, Wohnen und Arbeit. Der Vergleich zeigt, was neu hinzukam.',
    classify('Alt- oder Jungsteinzeit oder frühe Hochkultur?', ['Altsteinzeit', 'Jungsteinzeit', 'Frühe Hochkultur'], [['Wandernde Jägergruppen mit Zelten', 0], ['Dorf mit Feldern und Vieh', 1], ['Große Stadt mit Schreibern und König', 2], ['Beeren sammeln für den Tagesbedarf', 0], ['Erstmals Vorräte aus eigenem Anbau', 1]], 'Zelte und Sammeln gehören zur Altsteinzeit, Felder zur Jungsteinzeit, Städte zur Hochkultur.')],
  ['folgen-vorrat', 'In der Jungsteinzeit änderte sich das Zusammenleben Schritt für Schritt. Eine Veränderung zog dabei oft die nächste nach sich.',
    cause('Wie führte eins zum anderen? Ordne zu.', [['Menschen bauen Getreide an', 'Sie können Vorräte anlegen'], ['Es gibt Vorräte', 'Nicht alle müssen Nahrung erzeugen'], ['Manche arbeiten als Handwerker', 'Geräte werden besser und vielfältiger'], ['Viele Menschen leben an einem Ort', 'Regeln und Leitung werden wichtiger']], 'So wuchsen aus kleinen Dörfern Schritt für Schritt größere Gemeinschaften.')],
  ['sachquellen', 'Aus der Zeit ohne Schrift stammen nur Sachquellen. Erst später kamen geschriebene Zeugnisse hinzu.',
    match('Welcher Fund passt zu welcher Zeit?', [['Faustkeil', 'Altsteinzeit'], ['Geschliffenes Steinbeil', 'Jungsteinzeit'], ['Schwert aus Kupfer und Zinn', 'Bronzezeit'], ['Pflugschar aus Eisen', 'Eisenzeit']], 'Zeit des Buchdrucks', 'Werkstoff und Bearbeitung geben Hinweise auf die Zeit.')],
  ['merkmal', 'Als Hochkultur bezeichnet man Gesellschaften mit mehreren neuen Merkmalen zugleich. Einzelne davon gab es auch früher.',
    multi('Welche Merkmale zeigen eine frühe Hochkultur?', ['Eine Schrift für Verwaltung und Kult', 'Große Städte mit vielen Bewohnern', 'Arbeitsteilung mit Fachleuten'], ['Leben in Höhlen als einzige Wohnform', 'Nahrung nur aus Jagd und Sammeln'],
      'Schrift, Städte und Arbeitsteilung sind typische Merkmale.')],
  ['fluss', 'Viele frühe Hochkulturen entstanden an großen Flüssen. Dort gab es Wasser und fruchtbaren Schlamm, aber auch viel Arbeit mit Kanälen und Dämmen.',
    map({ mode: 'select', map: 'vorderasien', question: 'Welche Orte lagen in Mesopotamien, dem Land zwischen Euphrat und Tigris?', places: ['ur', 'ninive', 'memphis', 'athen', 'persepolis'], targets: ['ur', 'ninive'],
      solution: 'Ur und Ninive', explanation: 'Ur und Ninive liegen im heutigen Irak, im Zweistromland.' })],
  ['ungleichzeitig', 'Die Namen der Zeitabschnitte sagen nicht, dass überall dasselbe geschah. Während anderswo schon Städte standen, lebte man in Mitteleuropa noch in Dörfern.',
    mc('Warum begann die Bronzezeit nicht überall im selben Jahr?', 'Wissen und Rohstoffe verbreiteten sich nur langsam', ['In Europa lebten damals noch gar keine Menschen', 'Ein König verbot Bronze lange in allen Ländern', 'Das Eisen war überall vor dem Stein bekannt'],
      'Ideen wanderten mit Menschen und Handel – das brauchte Zeit.')],
  ['arbeit', 'In größeren Gemeinschaften muss nicht jeder alles selbst herstellen. Manche üben vor allem eine Tätigkeit aus und tauschen ihre Erzeugnisse gegen Nahrung.',
    enter('Wie nennt man es, wenn Menschen verschiedene Berufe haben und sich gegenseitig versorgen?', ['Arbeitsteilung', 'Spezialisierung'], 'Bei Arbeitsteilung übernimmt jede Gruppe eine eigene Aufgabe.')],
  ['lebensweise-diagramm', 'Ein Dorf der Jungsteinzeit hatte Felder, Vieh und Werkstätten. Die meisten Menschen arbeiteten in der Landwirtschaft.',
    bars({ question: 'Ein ausgedachtes Dorf hat 12 Bauern, 3 Töpfer und 2 Weber. Stelle die Zahlen als Säulendiagramm dar.', categories: ['Bauern', 'Töpfer', 'Weber'], data: [12, 3, 2], yMax: 14, step: 1, yLabel: 'Personen', solution: 'Bauern 12, Töpfer 3, Weber 2', explanation: 'Die Säulenhöhe entspricht der Personenzahl.' })],
  ['was-blieb', 'Manche Errungenschaften früher Zeiten nutzen wir noch heute. Sie wurden nur immer weiter verbessert.',
    multi('Was geht schon auf die Zeit vor mehreren tausend Jahren zurück?', ['Getreide auf Feldern anbauen', 'Tiere als Haustiere halten', 'Wörter in Zeichen aufschreiben'], ['Mit dem Smartphone telefonieren', 'Mit dem Flugzeug verreisen'],
      'Ackerbau, Viehhaltung und Schrift sind sehr alt.')],
  ['urteil', 'Ein historisches Urteil wägt Gewinne und Kosten ab. Sesshaftigkeit brachte Sicherheit, aber auch mehr Arbeit und Streit um Besitz.',
    classify('Vorteil oder Nachteil der Sesshaftigkeit? Ordne zu.', ['Eher Vorteil', 'Eher Nachteil'], [['Vorräte für den Winter', 0], ['Feste Häuser', 0], ['Krankheiten breiten sich leichter aus', 1], ['Missernten treffen das ganze Dorf hart', 1]], 'Die neue Lebensweise hatte beide Seiten.')],
  ['bericht-kritik', 'Neue Funde können ältere Bilder verändern. Deshalb werden Entwicklungen immer wieder neu überprüft.',
    source({ mode: 'evidence', question: 'Welche Sätze belegen, dass Menschen sesshaft waren?', statement: 'Diese Stellen sprechen für ein festes Wohnen an einem Ort.', source: example('Forschernotizen zu einem Fundplatz'),
      segments: [{ text: 'Wir fanden die Pfostenspuren eines großen Hauses.', evidence: true }, { text: 'Daneben lagen Vorratsgruben für Getreide.', evidence: true }, { text: 'Das Wetter war während der Grabung schön.' }, { text: 'Unser Team bestand aus sechs Personen.' }, { text: 'Die Ausgrabung dauerte den ganzen Sommer.' }],
      solution: 'Pfostenspuren und Vorratsgruben', explanation: 'Haus und Vorratsgruben zeigen dauerhaftes Wohnen.' })],
  ['name', 'Der Übergang zu Ackerbau und Viehzucht veränderte das Leben tiefgreifend. Forschende sprechen heute oft lieber von der Neolithisierung.',
    mc('Warum ist das Wort „Revolution“ für den Beginn des Ackerbaus umstritten?', 'Der Wandel zog sich über viele Generationen hin', ['Am Leben der Menschen änderte sich dabei fast nichts', 'Der Wandel begann durch einen Aufstand gegen Könige', 'Der Wandel geschah überall im selben einzigen Jahr'],
      '„Revolution“ klingt plötzlich, der Wandel war aber langsam – die Folgen waren dennoch groß.')],
  ['karte-wege', 'Ackerbau kam von Südwestasien nach Europa. Menschen wanderten mit ihrem Wissen, und andere lernten es von ihnen.',
    map({ mode: 'route', map: 'europa', question: 'Der Ackerbau kam über Südosteuropa nach Mitteleuropa. Tippe die Stationen in der Reihenfolge an: vom frühen Bauerndorf in Anatolien bis nach Sachsen.', places: ['catalhoyuek', { id: 'belgrad', name: 'Raum Belgrad', lon: 20.46, lat: 44.8 }, 'wien', 'leipzig', 'london', 'madrid'], route: ['catalhoyuek', 'belgrad', 'wien', 'leipzig'],
      solution: 'Anatolien → Balkan → Donauraum (Wien) → Raum Leipzig', explanation: 'Der Weg führte von Anatolien über den Balkan und entlang der Donau nach Mitteleuropa.' })],
  ['narmer-bild', 'Aus der Zeit, als Ägypten ein Königreich wurde, stammt eine große verzierte Steinplatte. Sie gehört zu einem König namens Narmer und wird unterschiedlich gedeutet.',
    source({ mode: 'image', question: 'Narmer-Palette aus Ägypten: Was zeigen die markierten Stellen?', source: { author: 'Unbekannte Bildhauer', title: 'Narmer-Palette, eine Seite', year: 'um 3000 v. Chr.', reference: 'Ägyptisches Museum Kairo', kind: 'original' },
      image: { src: '/history/narmer-palette.jpg', alt: 'Dunkle Steinplatte mit mehreren Bildstreifen übereinander', attribution: 'Onceinawhile, CC BY-SA 4.0, Wikimedia Commons', width: 960, height: 1280 },
      points: [{ x: 26, y: 26, meaning: 'König mit Krone, größer als seine Begleiter' }, { x: 54, y: 33, meaning: 'Träger mit Feldzeichen an Stangen' }, { x: 39, y: 56, meaning: 'Fabeltiere mit verschlungenen Hälsen' }, { x: 50, y: 84, meaning: 'Stier, der eine Stadtmauer bezwingt' }], distractors: ['Bauern bei der Ernte', 'Schiff mit Segel'],
      solution: 'König, Feldzeichenträger, Fabeltiere, Stier an der Mauer', explanation: 'Größe und Krone heben den König hervor. Der Stier wird als Zeichen für seine Macht gedeutet.' })],
])

// ───────────────────────── LB2: Steinzeit und Sesshaftigkeit ─────────────────────────

const STEINZEIT = bank('steinzeit', 'Steinzeit', [
  ['lascaux', 'Die Höhle von Lascaux in Frankreich wurde 1940 von Jugendlichen entdeckt. Ihre Wandmalereien sind mindestens rund 17 000 Jahre alt, manche Forschende halten sie für noch älter.',
    mc('Was zeigen die berühmten Höhlenbilder von Lascaux vor allem?', 'Große Tiere wie Pferde, Rinder und Hirsche', ['Bauern beim Pflügen und Säen auf den Feldern', 'Langhäuser mit Gärten und Zäunen am Dorfrand', 'Gefäße aus Ton mit eingeritzten Bändern'],
      'Die Maler stellten vor allem die Tiere ihrer Umwelt dar.')],
  ['deutung-kunst', 'Warum Menschen Höhlen ausmalten, weiß niemand sicher. Forschende schlagen mehrere Deutungen vor.',
    source({ mode: 'text', question: 'Was ist am Höhlenbild zu sehen, was ist Deutung?', source: example('Führung durch eine Höhle'), categories: ['Beobachtung', 'Deutung'],
      segments: [{ text: 'An der Wand sind mehrere Pferde gemalt.', category: 'Beobachtung' }, { text: 'Die Maler wollten damit wohl Jagdglück erbitten.', category: 'Deutung' }, { text: 'Bitte nichts berühren!' }, { text: 'Die Farben sind rot, braun und schwarz.', category: 'Beobachtung' }, { text: 'Vielleicht war die Höhle ein heiliger Ort.', category: 'Deutung' }],
      solution: 'Beobachtung: Pferde und Farben; Deutung: Jagdglück, heiliger Ort', explanation: 'Sichtbares kann jeder prüfen. Deutungen sind Vermutungen.' })],
  ['venus', 'In Willendorf in Österreich wurde 1908 ein berühmtes Fundstück ausgegraben. Es ist rund 29 500 Jahre alt, schriftliche Erklärungen dazu gibt es nicht.',
    mc('Die Venus von Willendorf: Was weiß man sicher darüber?', 'Sie ist eine kleine Steinfigur einer Frau', ['Sie zeigt eine Königin mit ihrem Namen', 'Sie wurde als Geld auf Märkten verwendet', 'Sie ist eine Büste aus der Römerzeit'],
      'Material und Form sind sicher, ihr Zweck bleibt Vermutung.')],
  ['feuer', 'Der Umgang mit Feuer war für die Menschen der Steinzeit sehr wichtig. Sie lernten, es zu hüten und selbst zu entzünden.',
    cause('Feuer: Was folgte daraus? Ordne zu.', [['Fleisch wird gebraten', 'Die Nahrung ist leichter zu verdauen'], ['Abends brennt ein Feuer', 'Man kann auch im Dunkeln arbeiten'], ['Im Winter brennt ein Feuer', 'Man kann in kalten Gegenden leben'], ['Feuer am Höhleneingang', 'Raubtiere bleiben eher fern']], 'Das Feuer erweiterte die Möglichkeiten der Menschen.')],
  ['werkzeuge', 'Werkzeuge aus Feuerstein haben scharfe Kanten. Man stellte sie durch gezieltes Abschlagen oder Schleifen her.',
    match('Welches Werkzeug wozu?', [['Faustkeil', 'Allzweckgerät zum Hacken und Schneiden'], ['Speerspitze', 'Jagdwaffe für größere Tiere'], ['Schaber', 'Felle reinigen'], ['Nadel aus Knochen', 'Felle zusammennähen']], 'Getreide mahlen mit Wind', 'Form und Gebrauchsspuren zeigen den Zweck.')],
  ['langhaus', 'Die ersten Bauern in Mitteleuropa bauten lange Häuser aus Holzpfosten. Die Wände bestanden aus Flechtwerk mit Lehm.',
    sort('Wie entsteht ein Langhaus? Ordne die Bauschritte.', ['Pfosten in die Erde setzen', 'Dachbalken auf die Pfosten legen', 'Wände aus Zweigen flechten', 'Die Wände mit Lehm bestreichen'], 'Erst das Gerüst, dann die Wände und der Lehm.')],
  ['material', 'Ein Langhaus nutzte, was die Umgebung bot. Pfostenspuren zeigen, dass manche Häuser mehr als zwanzig Meter lang waren.',
    multi('Aus welchen Stoffen bestanden Häuser der ersten Bauern?', ['Holz', 'Lehm', 'Stroh oder Schilf für das Dach'], ['Gebrannte Dachziegel', 'Behauene Steinquader'],
      'Holz, Lehm und Pflanzen waren vor Ort vorhanden.')],
  ['alt-jung', 'Steinzeitliche Menschen lebten je nach Zeit sehr verschieden. Der Vergleich von Wohnen, Nahrung und Gerät macht den Wandel sichtbar.',
    classify('Alt- oder Jungsteinzeit?', ['Altsteinzeit', 'Jungsteinzeit'], [['Zelte aus Fellen beim Wandern', 0], ['Jagd auf wilde Rentiere', 0], ['Töpfe aus gebranntem Ton', 1], ['Ziegen im Stall', 1]], 'Gefäße und Haustiere gehören zur sesshaften Zeit.')],
  ['domestizieren', 'Aus wilden Tieren wurden Haustiere, weil Menschen sie zähmten und züchteten. Aus Wildgräsern wählte man Körner mit guten Eigenschaften.',
    enter('Wie nennt man Menschen, die vom Anbau von Pflanzen und der Haltung von Tieren leben?', ['Bauern', 'Bäuerinnen', 'Bäuerinnen und Bauern', 'Bauer', 'Bäuerin', 'Ackerbauern', 'Landwirte', 'Landwirt'], 'Bauern erzeugen ihre Nahrung selbst.')],
  ['keramik', 'Aus feuchtem Ton formten Menschen Gefäße und brannten sie im Feuer. Darin ließen sich Körner und Flüssigkeiten aufbewahren.',
    mc('Weshalb passen Tongefäße besser zu sesshaften als zu wandernden Menschen?', 'Sie sind schwer und zerbrechen beim Tragen leicht', ['Sie taugen nur für Fleisch und nicht für Körner', 'Sie lassen sich nur mit Metallwerkzeug öffnen', 'Sie halten Wasser nur an einem festen Ort dicht'],
      'Wer weiterzieht, braucht leichte, robuste Behälter.')],
  ['arbeit-muehsam', 'Bauern mussten das ganze Jahr für ihre Nahrung planen. Die Körner mahlten sie von Hand zwischen zwei Steinen.',
    mc('Warum war das Leben der ersten Bauern nicht nur leichter als das der Jäger?', 'Feldarbeit war hart und Missernten drohten', ['Bauern fanden in Mitteleuropa keinen Platz für Häuser', 'Bauern konnten kein Feuer mehr zum Kochen nutzen', 'Bauern mussten jede Woche mit dem Dorf weiterziehen'],
      'Sesshaftigkeit brachte Vorräte, aber auch Mühe und Risiko.')],
  ['ausbreitung', 'Um 5500 v. Chr. erreichten die ersten Bauern Mitteleuropa. Ihre Keramik ist oft mit eingeritzten Bändern verziert.',
    enter('Nach den Verzierungen ihrer Gefäße nennt man die Kultur der ersten Bauern Mitteleuropas „Band…“. Ergänze das Wort.', ['Bandkeramik', 'Bandkeramiker', 'Linearbandkeramik', 'keramik', 'keramiker'], 'Man spricht von der Bandkeramik (Linearbandkeramik).')],
  ['jagd-gemeinsam', 'Große Tiere konnte man nur in Gruppen erlegen. Das verlangte Absprachen und Zusammenhalt.',
    sort('Eine Jagd in der Altsteinzeit (vereinfacht). Ordne die Schritte.', ['Spuren der Herde suchen', 'Die Jäger verteilen sich', 'Die Tiere in die Enge treiben', 'Die Beute teilen'], 'Erst finden, dann gemeinsam jagen, dann teilen.')],
  ['natur', 'Steinzeitliche Menschen hingen stark vom Wetter und von Tieren und Pflanzen ab. Sie nutzten aber auch geschickt, was sie fanden.',
    quote('Was lässt sich aus dem Text über das Verhältnis zur Natur entnehmen?', 'Als die Herden weiterzogen, packten wir unsere Zelte und folgten ihnen. Ohne die Tiere hätten wir nicht satt werden können.', 'Die Gruppe richtete sich nach den Tieren', ['Die Gruppe befahl den Tieren zu bleiben', 'Die Gruppe lebte ganz ohne Tiere im Dorf', 'Die Gruppe züchtete Tiere auf eigenen Höfen'],
      'Die Menschen folgten den Herden, sie waren also abhängig von ihnen.')],
  ['rad', 'Mahlsteine, Tongefäße und geschliffene Beile sind typische Funde der Jungsteinzeit. Sie zeigen, wie die ersten Bauern arbeiteten und wirtschafteten.',
    bars({ question: 'In einer erfundenen Siedlung wurden 6 Mahlsteine, 9 Tongefäße und 4 Steinbeile gefunden. Stelle sie als Säulendiagramm dar.', categories: ['Mahlsteine', 'Gefäße', 'Beile'], data: [6, 9, 4], yMax: 10, step: 1, yLabel: 'Anzahl', solution: 'Mahlsteine 6, Gefäße 9, Beile 4', explanation: 'Jede Säule zeigt die Anzahl eines Fundes.' })],
  ['lascaux-bild', 'Die Wandbilder der Höhle von Lascaux zeigen Tiere in kräftigen Farben. Die Originalhöhle ist seit 1963 für Besucher geschlossen, um die Bilder zu schützen.',
    source({ mode: 'image', question: 'Höhlenmalerei von Lascaux (das Foto zeigt vielleicht eine Nachbildung): Welche Tiere sind an den markierten Stellen gemalt?', source: { author: 'Unbekannte Menschen der Altsteinzeit', title: 'Wandmalerei in Lascaux', year: 'vor mindestens rund 17 000 Jahren', reference: 'Frankreich, Foto von 2006, vielleicht aus einer Nachbildung', kind: 'original' },
      image: { src: '/history/lascaux-malerei.jpg', alt: 'Gemalte Tiere in Schwarz, Braun und Rot auf heller Felswand', attribution: 'Prof saxx, CC BY-SA 3.0, Wikimedia Commons', width: 720, height: 472 },
      points: [{ x: 21, y: 40, meaning: 'Auerochse (wildes Rind)' }, { x: 53, y: 17, meaning: 'Pferd' }, { x: 45, y: 72, meaning: 'Hirsch' }], distractors: ['Mammut', 'Haushund'],
      solution: 'Auerochse, Pferd, Hirsch', explanation: 'Hörner, Mähne und Geweih helfen beim Erkennen.' })],
])

// ───────────────────────── LB2: Ägypten als Hochkultur ─────────────────────────

const AEGYPTEN = bank('aegypten', 'Altes Ägypten', [
  ['herodot', 'Der Grieche Herodot bereiste im 5. Jahrhundert v. Chr. Ägypten und schrieb darüber. Er berichtet als Fremder über ein sehr altes Land.',
    source({ mode: 'evidence', question: 'Herodot über Ägypten. Welche Sätze zeigen, dass der Fluss dem Land Boden und Wasser bringt?', statement: 'Diese Stellen zeigen, was der Fluss dem Land bringt.', source: { author: 'Herodot', title: 'Historien', year: 'um 430 v. Chr.', reference: 'Buch II, Kapitel 5 und 14 (gekürzt, deutsch nach der englischen Ausgabe von A. D. Godley)', kind: 'translation' },
      segments: [{ text: 'Das Ägypten, zu dem die Griechen segeln, ist gewonnenes Land, ein Geschenk des Flusses.', evidence: true }, { text: 'Der Fluss steigt von selbst und bewässert die Äcker.', evidence: true }, { text: 'Dann geht er wieder zurück.' }, { text: 'Darauf besät jeder sein Feld und treibt Schweine hinein.' }, { text: 'Die Schweine treten die Saat in den Boden.' }],
      solution: 'Geschenk des Flusses und Bewässerung', explanation: 'Herodot nennt das Land ein Geschenk des Flusses. Außerdem beschreibt er, wie der Fluss die Äcker bewässert.' })],
  ['jahreslauf', 'Die Ägypter teilten das Jahr in drei Zeiten nach dem Nil ein. Der Fluss bestimmte so, wann auf den Feldern welche Arbeit anstand.',
    sort('Ordne den Jahreslauf am Nil, beginnend mit der Flut.', ['Der Nil tritt über die Ufer', 'Das Wasser geht zurück und man sät aus', 'Das Getreide wird geerntet'], 'Flut, Aussaat, Ernte – dann beginnt der Kreislauf neu.')],
  ['schlamm', 'Der Nil brachte bei der Flut schwarze Erde auf die Felder. Daneben begann gleich die Wüste.',
    cause('Nil und Leben: Was folgt woraus?', [['Die Flut lässt Schlamm zurück', 'Der Boden wird fruchtbar'], ['Die Felder liegen weit vom Fluss', 'Man leitet Wasser durch Kanäle'], ['Die Flut fällt sehr niedrig aus', 'Es droht eine Hungersnot'], ['Die Flut ist viel zu hoch', 'Häuser und Dämme werden zerstört']], 'Das richtige Maß an Wasser war lebenswichtig.')],
  ['nil-orte', 'Die meisten Städte Ägyptens lagen am Nil. Flussaufwärts nach Süden fuhr man mit Segelschiffen.',
    map({ mode: 'route', map: 'vorderasien', question: 'Du segelst den Nil flussaufwärts nach Süden. Tippe die Orte in dieser Reihenfolge an.', places: ['memphis', 'theben-aeg', 'assuan', 'jerusalem', 'babylon'], route: ['memphis', 'theben-aeg', 'assuan'],
      solution: 'Memphis → Theben → Assuan', explanation: 'Flussaufwärts heißt nach Süden: Memphis, dann Theben, dann Assuan.' })],
  ['nil-auswahl', 'Ägypten lag an der Nordostecke Afrikas. Der Nil fließt von Süden nach Norden ins Mittelmeer.',
    map({ mode: 'select', map: 'vorderasien', question: 'Welche markierten Orte liegen am Nil?', places: ['gizeh', 'theben-aeg', 'assuan', 'jerusalem', 'damaskus', 'babylon', 'ur'], targets: ['gizeh', 'theben-aeg', 'assuan'],
      solution: 'Gizeh, Theben und Assuan', explanation: 'Gizeh, Theben und Assuan liegen am Nil.' })],
  ['reich', 'Die Geschichte der ägyptischen Könige beginnt vor rund 5000 Jahren. Über die Vorgänge dieser frühen Zeit ist nur wenig sicher bekannt.',
    mc('Was bedeutet „Reichseinigung“ in Ägypten?', 'Ober- und Unterägypten werden ein Reich', ['Ägypten und Griechenland werden ein Reich', 'Alle Städte werden in die Wüste verlegt', 'Die Pyramiden werden zu einer zusammengebaut'],
      'Die beiden Landesteile wurden unter einem König vereint.')],
  ['pharao-gott', 'Den König Ägyptens nennen wir heute Pharao, das Wort bedeutet ursprünglich „großes Haus“. Religion und Herrschaft waren eng miteinander verbunden.',
    multi('Welche Aufgaben schrieb man dem Pharao zu?', ['Die Ordnung im Land bewahren', 'Zwischen Göttern und Menschen vermitteln', 'Recht und Verwaltung leiten'], ['Als Händler auf dem Markt verkaufen', 'Jedes Feld selbst bestellen'],
      'Der Pharao galt als Garant der Ordnung.')],
  ['totengericht', 'Aus Ägypten sind Totenbücher erhalten, die den Weg ins Jenseits beschreiben. Bilder zeigen dabei eine Waage.',
    sort('Ordne das Totengericht nach ägyptischer Vorstellung.', ['Der Verstorbene tritt vor die Götter', 'Sein Herz wird gegen eine Feder gewogen', 'Das Urteil wird aufgeschrieben', 'Er darf ins Jenseits eintreten'], 'Nach der Prüfung folgt das Urteil.')],
  ['mumie', 'Die Ägypter trieben großen Aufwand um ihre Verstorbenen. Sie legten Gräber an und gaben Gegenstände des Alltags mit hinein.',
    mc('Warum machten die Ägypter Mumien?', 'Der Körper sollte für das Weiterleben bewahrt werden', ['Die Mumien sollten auf dem Markt verkauft werden', 'Die Toten sollten so im Nil schwimmen können', 'Die Körper wurden als Baumaterial benötigt'],
      'Der Totenglaube verlangte einen erhaltenen Körper.')],
  ['pyramide-bau', 'Die Pyramiden von Gizeh entstanden vor rund 4500 Jahren. Arbeiter wurden mit Brot und Bier versorgt, ihre Siedlung wurde ausgegraben.',
    classify('Was brauchte man für den Bau einer Pyramide?', ['Material und Werkzeug', 'Organisation'], [['Kalksteinblöcke', 0], ['Kupfermeißel', 0], ['Vorräte an Brot für Arbeiter', 1], ['Schreiber, die Listen führen', 1]], 'Steine und Meißel braucht man zum Bauen, Versorgung und Listen gehören zur Organisation.')],
  ['pyramide-zeit', 'Die Pyramiden von Gizeh sind Grabbauten ägyptischer Könige. Für den Griechen Herodot waren sie schon damals sehr alt.',
    tl({ mode: 'place', question: 'Lege die drei Ereignisse zum alten Ägypten auf den Zeitstrahl.', axis: { min: -3500, max: -250, step: 50, tickStep: 500 },
      events: [{ label: 'Vereinigung Ober- und Unterägyptens', year: -3000, tolerance: 200 }, { label: 'Cheops-Pyramide', year: -2550, tolerance: 200 }, { label: 'Herodot reist in Ägypten', year: -450, tolerance: 200 }],
      solution: 'um 3000 v. Chr., um 2550 v. Chr., um 450 v. Chr.', explanation: 'Zwischen Pyramidenbau und Herodot liegen rund 2000 Jahre.' })],
  ['götter', 'Die Ägypter verehrten viele Götter, oft mit Tierköpfen dargestellt. Jeder hatte besondere Aufgaben.',
    match('Ordne Gottheit und Aufgabe.', [['Re', 'Sonnengott'], ['Osiris', 'Herrscher im Totenreich'], ['Anubis', 'Gott der Mumien mit Schakalkopf'], ['Isis', 'Göttin und Zauberin, Frau des Osiris']], 'Gott der Weisheit und der Schreiber', 'Jede Gottheit war für einen Bereich zuständig.')],
  ['staat', 'Kanäle, Vorräte und Bauten verlangten Planung. Ein großes Reich brauchte Beamte, die alles überwachten.',
    enter('Wie nennt man den ägyptischen König?', ['Pharao', 'der Pharao'], 'Der König hieß Pharao.')],
  ['flaeche', 'Ägypten liegt in einer sehr regenarmen Gegend Nordafrikas. Der Nil durchfließt das Land von Süden nach Norden.',
    mc('Warum wohnten fast alle Ägypter nahe am Nil?', 'Nur dort gab es Wasser und fruchtbares Land', ['Nur dort durfte man laut Gesetz ein Haus bauen', 'Nur dort fanden sie Gold und Edelsteine im Boden', 'Nur dort fiel genug Regen für die Felder'],
      'Weit vom Fluss beginnt die Wüste.')],
  ['abgaben', 'Bauern mussten Teile der Ernte abliefern. Damit wurden Beamte, Priester und Bauarbeiter versorgt.',
    bars({ question: 'Ein erfundenes Dorf liefert Getreide in Säcken: Jahr 1: 40, Jahr 2 (niedrige Flut): 20, Jahr 3: 50. Stelle die Werte als Säulendiagramm dar.', categories: ['Jahr 1', 'Jahr 2', 'Jahr 3'], data: [40, 20, 50], yMax: 60, step: 10, yLabel: 'Säcke', solution: 'Jahr 1: 40, Jahr 2: 20, Jahr 3: 50', explanation: 'Im Jahr mit niedriger Flut fiel die Ernte geringer aus.' })],
  ['hunefer-bild', 'Ein Totenbuch wurde einem Verstorbenen mit ins Grab gegeben. Dieses gehörte dem Schreiber Hunefer und ist mehr als 3000 Jahre alt.',
    source({ mode: 'image', question: 'Totengericht aus dem Totenbuch des Hunefer: Wer oder was ist an den markierten Stellen zu sehen?', source: { author: 'Unbekannter Maler', title: 'Totenbuch des Hunefer', year: 'um 1275 v. Chr.', reference: 'Malerei auf Papyrus', kind: 'original' },
      image: { src: '/history/hunefer-totengericht.jpg', alt: 'Ägyptische Malerei mit einer großen Waage und mehreren Gestalten, teils mit Tierköpfen', attribution: 'Unbekannter Maler, gemeinfrei, Wikimedia Commons', width: 493, height: 380 },
      points: [{ x: 9, y: 70, meaning: 'Hunefer, der Verstorbene' }, { x: 24, y: 61, meaning: 'Anubis mit Schakalkopf führt ihn' }, { x: 36, y: 71, meaning: 'Das Herz in der Waagschale' }, { x: 66, y: 82, meaning: 'Ammit, ein Mischwesen, wartet' }, { x: 89, y: 63, meaning: 'Thoth mit Vogelkopf schreibt mit' }], distractors: ['Pharao auf seinem Thron'],
      solution: 'Hunefer, Anubis, Herz, Ammit, Thoth', explanation: 'Das Herz wird gewogen, Thoth hält das Ergebnis fest, Ammit wartet auf den Ausgang.' })],
])

// ───────────────────────── LB2: Metallzeit und frühe Hochkulturen ─────────────────────────

const METALL = bank('metall', 'Bronzezeit', [
  ['reihe', 'Die ersten genutzten Metalle waren weich oder selten. Erst neue Kenntnisse machten härtere Werkstoffe möglich.',
    sort('Ordne nach dem Beginn der Nutzung in Europa.', ['Kupfer', 'Bronze', 'Eisen'], 'Zuerst Kupfer, dann die härtere Bronze, später Eisen.')],
  ['oetzi', 'Ötzi, eine Mumie aus dem Eis, wurde 1991 in den Alpen gefunden. Er lebte vor rund 5300 Jahren und hatte Kleidung und Ausrüstung bei sich.',
    mc('Ötzi trug ein Beil mit einer Klinge aus Kupfer. Was zeigt das über seine Zeit?', 'Neben Stein nutzte man bereits Kupfer', ['Damals schmiedete man nur Werkzeuge aus Eisen', 'Die Menschen kannten noch keinerlei Werkzeuge', 'Damals wurden alle Klingen aus Glas gegossen'],
      'Kupfer wurde schon vor der Bronze verwendet.')],
  ['bronze-mix', 'Bronze ist eine Mischung aus zwei Metallen. Sie ist härter als jedes der beiden Ausgangsmetalle allein.',
    multi('Welche Metalle mischte man für Bronze?', ['Kupfer', 'Zinn'], ['Eisen', 'Gold', 'Silber'], 'Bronze besteht vor allem aus Kupfer und Zinn.')],
  ['guss', 'Metall lässt sich bei großer Hitze schmelzen. In Formen aus Stein oder Ton bekommt es beim Abkühlen seine Gestalt.',
    sort('Wie entsteht ein Bronzebeil? Ordne.', ['Erz abbauen', 'Metall im Ofen gewinnen', 'Flüssiges Metall in eine Form gießen', 'Beil nach dem Abkühlen schärfen'], 'Vom Erz zum fertigen Werkzeug.')],
  ['handel-karte', 'Zinn kommt nur an wenigen Orten vor und wurde über weite Strecken gehandelt. Die Herkunft alter Metalle wird mit Messungen im Labor untersucht.',
    map({ mode: 'select', map: 'europa', question: 'Zinn für die Himmelsscheibe stammt vermutlich aus Cornwall. Wo liegt Cornwall? Tippe den Ort an.', places: [{ id: 'cornwall', name: 'Cornwall', lon: -4.9, lat: 50.4 }, 'rom', 'warschau', 'athen', 'moskau'], targets: ['cornwall'],
      solution: 'Cornwall', explanation: 'Cornwall im Südwesten Englands ist ein bekanntes Zinngebiet.' })],
  ['handel-folge', 'Die Arbeit mit Metall veränderte das Leben vieler Menschen. Sie verlangte Rohstoffe, Brennholz und viel Erfahrung.',
    cause('Metall und Gesellschaft: Was folgt woraus?', [['Zinn ist nur selten vorhanden', 'Man handelt über weite Strecken'], ['Gießen erfordert viel Übung', 'Es entstehen Spezialisten'], ['Metall ist wertvoll', 'Wer viel besitzt, gilt als mächtig'], ['Metallwaffen sind hart', 'Kämpfe werden gefährlicher']], 'Metalle veränderten Handel, Berufe und Macht.')],
  ['berufe', 'In größeren Siedlungen übte nicht jeder dieselbe Tätigkeit aus. Manche wurden Fachleute für einen Werkstoff.',
    match('Wer machte was?', [['Gießer', 'Geräte aus Metall herstellen'], ['Töpferin', 'Gefäße aus Ton formen'], ['Weber', 'Stoffe aus Fäden herstellen'], ['Händlerin', 'Waren zwischen Orten tauschen']], 'Getreide auf Feldern anbauen', 'Jeder Beruf hatte eigene Kenntnisse.')],
  ['eisen', 'Die Verarbeitung von Eisen verlangt mehr Hitze und Übung als die von Bronze. Trotzdem wurde Eisen nach und nach zum wichtigsten Werkstoff für Geräte.',
    mc('Warum verbreitete sich Eisen trotz schwieriger Verarbeitung weit?', 'Eisenerz gab es an sehr vielen Orten', ['Eisen ließ sich viel leichter schmelzen als Bronze', 'Eisen kam nur an ganz wenigen Orten vor', 'Eisen diente nur als Schmuck und nie für Geräte'],
      'Weil der Rohstoff häufig war, wurde Eisen billiger.')],
  ['mesopotamien-schrift', 'In Mesopotamien ritzte man Zeichen in weichen Ton. Anfangs hielt man damit vor allem Waren und Abgaben fest.',
    quote('Wofür diente die Tontafel vermutlich?', '3 Krüge Öl an den Tempel. 12 Körbe Gerste vom Bauern Ilu. 5 Schafe aus dem Stall.', 'Sie hielt Mengen und Lieferungen fest', ['Sie erzählte die Heldentaten eines Königs', 'Sie war ein Brief an einen fernen Freund', 'Sie war ein Gebet an einen der Götter'],
      'Zahlen und Waren zeigen eine Verwaltungsliste.')],
  ['schriftname', 'Die Zeichen in Ton bestehen aus Eindrücken eines Schreibgriffels. Sie sehen aus wie kleine Dreiecke.',
    enter('Wie heißt die Schrift aus Mesopotamien, die in Ton gedrückt wurde?', ['Keilschrift'], 'Wegen der keilförmigen Eindrücke heißt sie Keilschrift.')],
  ['stufen', 'Nach der Jungsteinzeit folgten Zeitabschnitte, die nach Metallen benannt sind. Ihre Grenzen sind gerundete Werte und gelten nicht überall gleich.',
    tl({ mode: 'span', question: 'Markiere den Zeitraum der Bronzezeit in Mitteleuropa.', axis: { min: -3500, max: -100, step: 100, tickStep: 500 }, from: -2200, to: -800, tolerance: 200, solution: 'etwa 2200 bis 800 v. Chr.', explanation: 'Die Bronzezeit folgt auf die Jungsteinzeit und endet mit dem Eisen.' })],
  ['nebra-sonne', 'Die Himmelsscheibe von Nebra zeigt goldene Zeichen für Himmelskörper. Sie ist rund 3600 bis 4100 Jahre alt.',
    source({ mode: 'text', question: 'Ein Museumstext: Was ist sicher, was ist Deutung?', source: example('Museumstafel zu einer Bronzescheibe'), categories: ['Sicher am Objekt', 'Deutung'],
      segments: [{ text: 'Die Scheibe ist aus Bronze.', category: 'Sicher am Objekt' }, { text: 'Darauf liegen goldene Scheiben und Punkte.', category: 'Sicher am Objekt' }, { text: 'Sie diente vielleicht als Kalender.', category: 'Deutung' }, { text: 'Womöglich nutzte man sie für Feste.', category: 'Deutung' }, { text: 'Fotografieren ist erlaubt.' }],
      solution: 'Sicher: Bronze und Gold; Deutung: Kalender und Feste', explanation: 'Material sieht man, den Zweck muss man erschließen.' })],
  ['reichtum', 'Gräber geben Auskunft über das Leben der Verstorbenen. Beigaben wurden ihnen bewusst mit auf den Weg gegeben.',
    mc('In einem Grab liegen viel Gold und Waffen, in vielen anderen fast nichts. Was deutet das an?', 'Die Menschen waren nicht alle gleich gestellt', ['Alle Menschen hatten genau den gleichen Besitz', 'Gold wurde in der Bronzezeit wertlos gemacht', 'Die Gräber stammen alle von einer Person'],
      'Unterschiedliche Beigaben weisen auf unterschiedlichen Rang hin.')],
  ['anteil', 'Eine Bronzemischung enthält meist viel Kupfer und wenig Zinn. Schon kleine Zinnmengen verändern die Härte.',
    bars({ question: 'Für 10 kg Bronze nimmt man als Beispiel 9 kg Kupfer und 1 kg Zinn. Stelle die Anteile als Säulendiagramm dar.', categories: ['Kupfer', 'Zinn'], data: [9, 1], yMax: 10, step: 1, yLabel: 'kg', solution: 'Kupfer 9 kg, Zinn 1 kg', explanation: 'Bronze besteht zum größten Teil aus Kupfer.' })],
  ['mesop-vergleich', 'Frühe Hochkulturen entstanden häufig an großen Flüssen. Dort brauchte man Bewässerung, Planung und Aufzeichnungen.',
    classify('Ägypten oder Mesopotamien?', ['Ägypten', 'Mesopotamien'], [['Der Nil bringt jährlich Schlamm', 0], ['Hieroglyphen', 0], ['Euphrat und Tigris', 1], ['Keilschrift auf Tontafeln', 1]], 'Beide Kulturen hatten eigene Flüsse und Schriften.')],
  ['nebra-bild', 'Die goldenen Zeichen der Himmelsscheibe werden als Bilder vom Himmel gelesen. Nicht jede Lesart ist unter Forschenden unumstritten.',
    source({ mode: 'image', question: 'Himmelsscheibe von Nebra: Wie werden die markierten Goldzeichen meist gedeutet?', source: { author: 'Unbekannte Handwerker der Bronzezeit', title: 'Himmelsscheibe von Nebra', year: 'vor rund 3600 bis 4100 Jahren', reference: 'Foto: Anagoria', kind: 'original' },
      image: { src: '/history/himmelsscheibe-nebra.jpg', alt: 'Runde grüne Metallscheibe mit goldenen Flächen, Punkten und Bögen', attribution: 'Foto: Anagoria, CC BY 3.0, Wikimedia Commons', width: 960, height: 960 },
      points: [{ x: 36, y: 49, meaning: 'Sonne oder Vollmond' }, { x: 80, y: 52, meaning: 'Mondsichel' }, { x: 46, y: 27, meaning: 'Sterngruppe, oft „Siebengestirn“ genannt' }, { x: 50, y: 93, meaning: 'Schiff' }, { x: 92, y: 33, meaning: 'Bogen am Horizont' }], distractors: ['Fluss mit Brücke'],
      solution: 'Sonne oder Vollmond, Mondsichel, Siebengestirn, Schiff, Horizontbogen', explanation: 'Das sind verbreitete Deutungen. Beschriftet ist die Scheibe nicht.' })],
])

// ───────────────────────── LB2: Entwicklungsstufen zum Jetztmenschen ─────────────────────────

const JETZTMENSCH = bank('jetzt', 'Stammesgeschichte des Menschen', [
  ['verwandt', 'Die Entwicklung zum heutigen Menschen dauerte Millionen Jahre. Funde aus vielen Ländern zeigen verschiedene Menschenformen.',
    mc('Warum ist das Bild einer „Leiter“ vom Affen zum Menschen falsch?', 'Mehrere Arten lebten teils gleichzeitig nebeneinander', ['Jede Art verwandelte sich über Nacht in die nächste', 'Alle Arten lebten erst nach dem Jetztmenschen', 'Es gab immer nur eine einzige Menschenart'],
      'Die Entwicklung verzweigt sich wie ein Stammbusch.')],
  ['lucy', 'In Äthiopien fand man 1974 Teile eines Skeletts, das „Lucy“ genannt wird. Lucy lebte vor etwa 3,2 Millionen Jahren und ging bereits aufrecht.',
    source({ mode: 'evidence', question: 'Welche Sätze belegen, dass das Lebewesen aufrecht ging?', statement: 'Diese Stellen sprechen für den aufrechten Gang.', source: example('Forscherbericht über ein Skelett'),
      segments: [{ text: 'Das Becken ist breit und kurz wie beim Menschen.', evidence: true }, { text: 'Der Oberschenkelknochen ist für den aufrechten Gang gebaut.', evidence: true }, { text: 'Der Fund liegt nun in einem Museum.' }, { text: 'Die Forscherin trank abends Tee.' }, { text: 'Das Lager lag nahe einem Fluss.' }],
      solution: 'Becken und Oberschenkelknochen', explanation: 'Der Bau von Becken und Beinen zeigt, wie jemand ging.' })],
  ['neandertal', 'Der Neandertaler lebte in Europa und Westasien. Er starb vor rund 40 000 Jahren aus.',
    mc('Was wurde 1856 im Neandertal bei Düsseldorf gefunden?', 'Knochen einer früheren Menschenform', ['Mumien aus der Zeit der Pharaonen', 'Gemälde in einer großen Höhle', 'Schrifttafeln aus gebranntem Ton'],
      'Nach diesem Fundort heißt der Neandertaler.')],
  ['irhoud', 'Unsere Art heißt Homo sapiens und ist nach heutigem Forschungsstand in Afrika entstanden. Ihre ältesten bekannten Funde sind etwa 300 000 Jahre alt.',
    map({ mode: 'select', map: 'welt', question: 'Markiere die afrikanischen Fundorte früher Vertreter unserer Art.', places: ['irhoud', 'omokibish', 'paris', 'tenochtitlan', 'mungo', 'jerusalem'], targets: ['irhoud', 'omokibish'],
      solution: 'Jebel Irhoud (Marokko) und Omo Kibish (Äthiopien)', explanation: 'Beide Fundorte liegen in Afrika.' })],
  ['ausbreitung', 'Unsere Art entstand in Afrika und breitete sich von dort über die Erde aus. Amerika erreichte sie erst spät, vermutlich über eine Landbrücke bei Sibirien.',
    map({ mode: 'route', map: 'welt', question: 'Unsere Art erreicht nach und nach neue Erdteile. Tippe die Stationen von Afrika bis Amerika in der Reihenfolge an.', places: ['omokibish', 'jerusalem', { id: 'sibirien', name: 'Nordostsibirien', lon: 160, lat: 64 }, { id: 'nordamerika', name: 'Nordamerika', lon: -100, lat: 45 }], route: ['omokibish', 'jerusalem', 'sibirien', 'nordamerika'],
      solution: 'Ostafrika → Vorderasien → Nordostsibirien → Nordamerika', explanation: 'Der Weg nach Amerika führte über Asien und die Beringregion.' })],
  ['alter', 'Die Menschenentwicklung dauerte sehr lange. Zahlen wie Millionen Jahre sind nur ungefähre Werte aus Messungen.',
    sort('Ordne, beginnend mit dem ältesten.', ['Vormenschen wie „Lucy“', 'Homo erectus', 'Homo sapiens', 'Erste Bauern'], 'Lucy 3,2 Mio., Homo erectus rund 2 Mio., Homo sapiens rund 300 000 Jahre, Bauern rund 11 000 Jahre.')],
  ['merkmale', 'Verschiedene Menschenformen unterscheiden sich im Körperbau und in ihren Fähigkeiten. Aus Knochen und Werkzeugen erschließt man einiges davon.',
    match('Was passt zu wem?', [['Lucy', 'Vormensch, ging schon aufrecht'], ['Homo erectus', 'Frühe Menschenart, verließ Afrika'], ['Neandertaler', 'An kalte Zeiten angepasst, lebte in Europa'], ['Homo sapiens', 'Unsere eigene Art']], 'Lebte gemeinsam mit den Dinosauriern', 'Die Funde unterscheiden sich in Alter und Merkmalen.')],
  ['aufrecht', 'Wer auf zwei Beinen geht, hat die Hände frei. Das war nützlich beim Tragen und beim Herstellen von Dingen.',
    cause('Aufrechter Gang und Fähigkeiten: Was folgt woraus?', [['Die Hände werden frei', 'Man kann Dinge tragen und bearbeiten'], ['Menschen sprechen miteinander', 'Pläne lassen sich absprechen'], ['Wissen wird weitergegeben', 'Neue Generationen lernen schneller'], ['Kleidung aus Fellen nähen', 'Kalte Gebiete werden bewohnbar']], 'Körper und Zusammenleben wirkten aufeinander.')],
  ['schoeninger', 'In Schöningen in Niedersachsen fand man hölzerne Wurfspeere. Ihr Alter wird auf rund 200 000 bis gut 300 000 Jahre geschätzt, die Forschung streitet darüber.',
    mc('Was zeigen die Speere von Schöningen?', 'Frühe Menschen jagten mit sorgfältig gearbeiteten Waffen', ['Die ersten Menschen kannten weder Jagd noch Feuer', 'Damals wurden Speere nur aus Eisen gegossen', 'Die Funde stammen aus der Zeit der Pharaonen'],
      'Gut geformte Speere belegen geplante Jagd.')],
  ['verschwinden', 'Die Gene heutiger Menschen zeigen, dass unsere Vorfahren und Neandertaler gemeinsame Kinder hatten. Warum die Neandertaler verschwanden, ist nicht sicher geklärt.',
    source({ mode: 'text', question: 'Was ist gesichert, was offen?', source: example('Aus einem Sachbuch'), categories: ['Gesichert', 'Offene Frage'],
      segments: [{ text: 'Neandertaler gibt es heute nicht mehr.', category: 'Gesichert' }, { text: 'Ob das Klima schuld war, weiß man nicht genau.', category: 'Offene Frage' }, { text: 'Ihre Knochen wurden gefunden.', category: 'Gesichert' }, { text: 'Vielleicht spielten auch Krankheiten eine Rolle.', category: 'Offene Frage' }, { text: 'Kapitel 3 folgt.' }],
      solution: 'Gesichert: Verschwinden und Funde; offen: Klima, Krankheiten', explanation: 'Gesichertes ist belegt, „vielleicht“ und „ob“ zeigen offene Fragen.' })],
  ['werkzeug-alter', 'Die ältesten bisher bekannten Steinwerkzeuge stammen aus Kenia und sind rund 3,3 Millionen Jahre alt. Werkzeuge gab es also lange vor unserer Art.',
    mc('Wer konnte schon vor unserer Art Steinwerkzeuge herstellen?', 'Frühere Vorfahren und Verwandte des Menschen', ['Niemand, weil es vorher noch gar keine Werkzeuge gab', 'Erst die Bauern, die schon Felder bestellten', 'Nur Menschen, die bereits Metall schmelzen konnten'],
      'Die Werkzeuge sind viel älter als Homo sapiens.')],
  ['art-name', 'Wissenschaftler geben Menschenformen lateinische Namen. Die Namen bestehen aus einem Gattungsnamen und einem Zusatz für die Art.',
    enter('Wie lautet der wissenschaftliche Name unserer eigenen Art?', ['Homo sapiens', 'Homo sapiens sapiens'], 'Wir gehören zur Art Homo sapiens.')],
  ['forschung', 'Angaben zur frühen Menschheit sind der heutige Forschungsstand. Ältere Bücher nennen deshalb manchmal andere Zahlen als neue.',
    multi('Warum ändern sich manchmal die Angaben zur Menschheitsgeschichte?', ['Neue Fundstellen werden entdeckt', 'Messverfahren werden genauer'], ['Alte Knochen werden mit der Zeit wieder jünger', 'Forschende einigen sich jedes Jahr auf neue Zahlen'],
      'Wissen wächst durch Funde und bessere Methoden.')],
  ['balken-arten', 'Die Zeitdauer, in der eine Art lebte, lässt sich grob schätzen. Ein Diagramm macht Unterschiede sichtbar.',
    bars({ question: 'Stark gerundet: Lucy lebte vor etwa 3 Millionen Jahren, Homo erectus schon vor etwa 2 Millionen Jahren. Zeige im Säulendiagramm, vor wie vielen Millionen Jahren das war.', categories: ['Lucy', 'H. erectus'], data: [3, 2], yMax: 4, step: 1, yLabel: 'Mio. Jahre', solution: 'Lucy 3, Homo erectus 2', explanation: 'Lucy lebte früher als Homo erectus.' })],
  ['klima', 'Während der Eiszeiten wechselten sich kalte und wärmere Abschnitte ab. Menschen passten Kleidung und Unterkunft daran an.',
    classify('Womit passten sich Menschen an?', ['Gegen Kälte', 'Zur Nahrungsbeschaffung'], [['Genähte Fellkleidung', 0], ['Feuerstelle im Zelt', 0], ['Speer zur Jagd', 1], ['Körbe zum Sammeln', 1]], 'Kleidung und Feuer halfen gegen Kälte, Speer und Korb bei der Nahrung.')],
  ['venus-bild', 'Auch Figuren aus der Altsteinzeit stammen von Menschen unserer Art. Beim Untersuchen beschreibt man zuerst genau, was zu sehen ist, und deutet erst danach.',
    source({ mode: 'image', question: 'Venus von Willendorf: Welche Beobachtung passt zu welcher Stelle?', source: { author: 'Unbekannt (Altsteinzeit)', title: 'Venus von Willendorf', year: 'vor rund 29 500 Jahren', reference: 'gefunden 1908 in Österreich', kind: 'original' },
      image: { src: '/history/venus-willendorf.jpg', alt: 'Kleine gelbliche Figur eines Menschen, schräg von vorn', attribution: 'MatthiasKabel, CC BY 2.5, Wikimedia Commons', width: 500, height: 940 },
      points: [{ x: 47, y: 13, meaning: 'Reihen von Buckeln wie Haar oder Mütze, kein Gesicht' }, { x: 72, y: 33, meaning: 'Sehr dünner Arm' }, { x: 46, y: 88, meaning: 'Kurze Beine ohne Füße' }], distractors: ['Krone aus Gold', 'Schwert in der Hand'],
      solution: 'Kopf: Buckelreihen ohne Gesicht; Arm: sehr dünn; unten: Beine ohne Füße', explanation: 'Das sind Beobachtungen. Wozu die Figur diente, ist offen.' })],
])

// ───────────────────────── LB2: Gesellschaftspyramide und Schriftlichkeit ─────────────────────────

const PYRAMIDE = bank('pyramide', 'Gesellschaft im Alten Ägypten', [
  ['aufbau', 'Ein Schaubild ordnet Gruppen nach ihrem Rang an. Die Form einer Pyramide zeigt, dass es nach oben immer weniger Menschen sind.',
    scheme({ mode: 'place', question: 'Fülle die Gesellschaftspyramide Ägyptens: Wer steht auf welcher Stufe?', scheme: { ...AEGYPTEN_SCHEMA, relations: [{ from: 'pharao', to: 'wesir', kind: 'ernennt' }, { from: 'bauern', to: 'pharao', kind: 'leistet' }] }, distractors: [],
      solution: 'Von oben: Pharao, Wesir, Schreiber, Bauern', explanation: 'Oben steht der Pharao, darunter der höchste Beamte, dann die Schreiber und unten die vielen Bauern.' })],
  ['pfeile', 'Ein großes Reich wurde über mehrere Stufen verwaltet. Pfeile in einem Schema zeigen, wer gegenüber wem handelt.',
    scheme({ mode: 'arrows', question: 'Zeichne die Beziehungen ein: Wer setzt den höchsten Beamten ein? Wer gibt den Schreibern direkt Anweisungen? Wer leistet Abgaben an den König?', scheme: { ...AEGYPTEN_SCHEMA, relations: [{ from: 'pharao', to: 'wesir', kind: 'ernennt', missing: true }, { from: 'wesir', to: 'schreiber', kind: 'weist', missing: true }, { from: 'bauern', to: 'pharao', kind: 'leistet', missing: true }] }, kinds: ['ernennt', 'weist', 'leistet'],
      solution: 'Pharao ernennt den Wesir, der Wesir weist die Schreiber an, die Bauern leisten Abgaben an den Pharao', explanation: 'Befehle laufen von oben nach unten, Abgaben von unten nach oben.' })],
  ['wesir', 'Ein großes Reich konnte der König nicht allein verwalten. Er ließ Beamte in seinem Auftrag handeln.',
    enter('Wie nennt man den höchsten Beamten, der für den Pharao die Verwaltung leitete?', ['Wesir', 'der Wesir', 'Vizier', 'Vizir'], 'Der höchste Beamte hieß Wesir (auch Vizier).')],
  ['beamte-aufgaben', 'Ein großes Reich brauchte eine Verwaltung, die über viele Jahre den Überblick behielt. Nur wenige Menschen konnten lesen und schreiben.',
    multi('Was schrieben ägyptische Schreiber auf?', ['Wie viel Getreide geerntet wurde', 'Welche Abgaben zu liefern waren', 'Wie viele Tiere gezählt wurden'], ['Wie viele Münzen Steuer jeder Bauer bezahlte', 'Wer bei den Olympischen Spielen gesiegt hatte'],
      'Die Schrift diente Verwaltung und Wirtschaft.')],
  ['schreiberschule', 'Lesen und Schreiben lernte man lange. Nur wenige konnten sich diese Ausbildung leisten.',
    source({ mode: 'evidence', question: 'Ein Vater rät seinem Sohn (nachempfunden). Welche Sätze werben für den Beruf des Schreibers?', statement: 'Diese Stellen loben den Schreiberberuf.', source: example('Rat eines Vaters an seinen Sohn'),
      segments: [{ text: 'Lerne schreiben, dann gibst du anderen Anweisungen.', evidence: true }, { text: 'Unser Nachbar hat heute Brot gebacken.' }, { text: 'Als Schreiber musst du nicht auf dem Feld schuften.', evidence: true }, { text: 'Die Sonne brennt heute sehr.' }, { text: 'Der Weg zur Schule ist weit.' }],
      solution: 'Anweisungen geben und kein Feldarbeiten', explanation: 'Der Vater preist Vorteile des Schreibers gegenüber anderen Berufen.' })],
  ['cheti', 'Aus Ägypten ist eine Schrift überliefert, die „Lehre des Cheti“ heißt. Darin spricht ein Vater mit seinem Sohn über verschiedene Berufe.',
    mc('Warum sollte man solche Spott-Texte über andere Berufe vorsichtig lesen?', 'Sie übertreiben, um den Schreiberberuf zu loben', ['Sie wurden erst in unserem Jahrhundert verfasst', 'Sie beschreiben ganz nüchtern jeden Beruf', 'Sie sind reine Preisschilder für Waren'],
      'Die Übertreibung zeigt eine Absicht.')],
  ['hieroglyphen', 'Die ägyptische Schrift nutzte Bildzeichen, die teils für Wörter, teils für Laute standen. Sie wurde auf Stein und Papyrus geschrieben.',
    enter('Wie nennt man die Bildschrift der alten Ägypter?', ['Hieroglyphen', 'Hieroglyphenschrift'], 'Die Zeichen heißen Hieroglyphen.')],
  ['papyrus', 'Papyrus wurde aus Pflanzen am Nil hergestellt. Er war leicht und ließ sich rollen.',
    sort('Wie entstand ein Blatt Papyrus? Ordne.', ['Stängel der Pflanze schneiden', 'In schmale Streifen teilen', 'Streifen kreuzweise legen und pressen', 'Trocknen und glätten'], 'Aus der Pflanze wurde ein Schreibblatt.')],
  ['rosetta', 'Der Stein von Rosette wurde 1799 in Ägypten entdeckt. Er trägt denselben Erlass in drei Schriften.',
    mc('Warum half der Stein von Rosette beim Entziffern?', 'Ein Text stand auch in bekanntem Griechisch', ['Er enthielt eine Liste aller Zeichen mit Ton', 'Er erklärte jedes einzelne Zeichen mit einem Bild', 'Er zeigte nur Bilder und keine einzige Schrift'],
      'Durch Vergleich mit dem Griechischen ließen sich Zeichen erschließen.')],
  ['champollion', 'Die alten ägyptischen Schriftzeichen konnte über viele Jahrhunderte niemand mehr lesen. Erst die Forschung der Neuzeit erschloss sie wieder.',
    tl({ mode: 'place', question: 'Wann wurde die alte Schrift erforscht? Lege die drei Ereignisse auf den Zeitstrahl.', axis: { min: 1750, max: 1950, step: 1, tickStep: 50 },
      events: [{ label: 'Stein von Rosette wird gefunden', year: 1799, tolerance: 5 }, { label: 'Champollion entziffert Hieroglyphen', year: 1822, tolerance: 5 }, { label: 'Grab des Tutanchamun wird entdeckt', year: 1922, tolerance: 8 }],
      solution: '1799 Fund, 1822 Entzifferung, 1922 Grab des Tutanchamun', explanation: 'Erst wurde der Stein gefunden, dann entziffert. Das Grab fand man rund 100 Jahre später.' })],
  ['grenzen-gegenstand', 'Unser Bild vom alten Ägypten stützt sich auf erhaltene Gräber, Bauten, Gegenstände und Texte. Diese Zeugnisse sind ungleich über die Bevölkerung verteilt.',
    mc('Warum wissen wir über reiche Ägypter mehr als über Bauern?', 'Von den Reichen blieben mehr Zeugnisse erhalten', ['Bauern haben niemals in Ägypten gelebt', 'Alle Bauern konnten eigene Bücher schreiben', 'Die Reichen verboten alle Spuren von sich'],
      'Gräber, Statuen und Inschriften stammen meist von Wohlhabenden.')],
  ['abgaben-weg', 'Abgaben wurden in Speichern gesammelt und später verteilt. Schreiber führten darüber Listen.',
    cause('Verwaltung: Was folgt woraus?', [['Schreiber messen die Felder', 'Man weiß, wie viel abzugeben ist'], ['Bauern liefern Getreide ab', 'Die Speicher werden gefüllt'], ['Getreide liegt in Speichern', 'Arbeiter und Beamte werden versorgt'], ['Eine schlechte Ernte kommt', 'Vorräte helfen gegen Hunger']], 'So hängen Schrift, Abgaben und Versorgung zusammen.')],
  ['stände', 'Wer wo stand, hing oft von der Geburt ab. Ein Aufstieg war schwer, aber für manche Schreiber möglich.',
    classify('Wer gehört eher nach oben, wer nach unten in der Pyramide?', ['Oben', 'Unten'], [['Wesir', 0], ['Hohepriester', 0], ['Feldarbeiter', 1], ['Bedienstete im Haus', 1]], 'Beamte und Priester stehen oben, Arbeitende unten.')],
  ['schreiber-statue', 'Eine berühmte Figur im Louvre zeigt einen sitzenden Schreiber. Er hält eine Papyrusrolle auf dem Schoß.',
    quote('Was will eine Statue eines Schreibers wohl zeigen?', 'Ein Mann sitzt mit gekreuzten Beinen, auf seinem Schoß liegt eine entrollte Schriftrolle, sein Blick ist aufmerksam nach vorn gerichtet.', 'Dass Schreiben ein angesehenes Amt war', ['Dass der Mann ein Bauer bei der Ernte war', 'Dass Lesen damals verboten gewesen war', 'Dass nur Kinder mit Schrift umgehen durften'],
      'Die ruhige, aufmerksame Haltung mit Rolle stellt den Beruf würdig dar.')],
  ['anteile', 'In einer Pyramide ist die unterste Stufe die breiteste. Das steht für die große Zahl der Menschen dort.',
    bars({ question: 'In einem erfundenen Dorf leben 2 Schreiber, 4 Handwerker und 20 Bauern. Stelle die Zahlen als Säulendiagramm dar.', categories: ['Schreiber', 'Handwerker', 'Bauern'], data: [2, 4, 20], yMax: 24, step: 2, yLabel: 'Personen', solution: 'Schreiber 2, Handwerker 4, Bauern 20', explanation: 'Die Bauern sind die größte Gruppe.' })],
  ['modell', 'Ein Schaubild ist ein Modell der Wirklichkeit. Man fragt bei jedem Modell, was es zeigt und was es weglässt.',
    multi('Was kann eine Gesellschaftspyramide als Modell NICHT zeigen?', ['Unterschiede innerhalb einer Gruppe', 'Wie einzelne Menschen fühlten'], ['Dass es oben weniger Menschen sind', 'Dass es verschiedene Gruppen gab'],
      'Ein Modell zeigt Rang und Zahlenverhältnis, aber keine Einzelschicksale.')],
])

export const GESCHICHTE_K5_A_GENERATORS: Record<string, Topic['generate']> = {
  'ge-k5-lb1-orientierung__neu': ORIENTIERUNG,
  'ge-k5-lb1-quellen__neu': QUELLEN,
  'ge-k5-lb1-zeitrechnung__neu': ZEITRECHNUNG,
  'ge-k5-lb1-archaologie-sachsen__neu': ARCHAEO,
  'ge-k5-lb2-steinzeit-hochkultur__neu': UEBERBLICK,
  'ge-k5-lb2-steinzeit__neu': STEINZEIT,
  'ge-k5-lb2-aegypten__neu': AEGYPTEN,
  'ge-k5-lb2-metallzeit__neu': METALL,
  'ge-k5-lb2-jetztmensch__neu': JETZTMENSCH,
  'ge-k5-lb2-gesellschaftspyramide__neu': PYRAMIDE,
}
