/**
 * Geschichte Gymnasium Sachsen, Klasse 5, Paket B (LB3 Griechenland, LB4 Mensch und Natur, Hellenismus).
 * Händisch verfasste Neu-Kopien (`__neu`), gesperrt bis zur Freigabe.
 * Belege: docs/lehrplan-mapping/geschichte-belege-b.md.
 * Selbst geschriebene Texte sind als „erfundener Beispieltext“ gekennzeichnet, antike Texte als eigene Übersetzung (sinngemäß).
 */
import type { Rng } from '../lib/rng'
import { bioFw, classifySlotsTask, matchTermsTask, mcTask, multiPickTask, pick, sortChronologyTask } from './biologieHelpers'
import { constitutionTask, type ConstitutionTaskInput } from './constitutionTaskHelpers'
import { historyMapTask, type HistoryMapTaskInput } from './historyMapTaskHelpers'
import { idKeyTask, type IdKeyTaskInput } from './idKeyTaskHelpers'
import { barChartTask, pieChartTask, type BarChartTaskInput, type PieChartTaskInput } from './interactionTaskHelpers'
import { sourceAnalysisTask, type SaSource, type SourceAnalysisTaskInput } from './sourceAnalysisTaskHelpers'
import { causeEffectTask, textTask } from './taskHelpers'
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
    const id = `ge:k5b:${topic}:${key}`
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
  (rng, fachwissen) => sortChronologyTask(rng, { question, labels, solution: labels.join(' → '), explanation, fachwissen })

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

const cause = (question: string, links: [string, string][], explanation: string, titles: [string, string] = ['Ursache', 'Wirkung']): Make =>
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

const tl = (input: TimelineTaskInput): Make => () => timelineTask(input)
const map = (input: HistoryMapTaskInput): Make => () => historyMapTask(input)
const source = (input: SourceAnalysisTaskInput): Make => () => sourceAnalysisTask(input)
const scheme = (input: ConstitutionTaskInput): Make => () => constitutionTask(input)
const bars = (input: BarChartTaskInput): Make => () => barChartTask(input)
const pie = (input: PieChartTaskInput): Make => () => pieChartTask(input)
const idkey = (input: IdKeyTaskInput): Make => () => idKeyTask(input)

const example = (title: string): SaSource => ({ author: 'TaskTrophy', title, year: 2026, reference: 'erfundener Beispieltext', kind: 'example' })

/** Antiker Text, eigene sinngemäße Übersetzung. Jahre v. Chr. negativ. */
const ancient = (author: string, title: string, year: number | string, reference: string): SaSource => ({
  author,
  title,
  year,
  reference: `${reference} (eigene Übersetzung, sinngemäß)`,
  kind: 'translation',
})

// ───────────────────────── LB3: Antikes Griechenland – Überblick ─────────────────────────

const GRIECHENLAND = bank('griechenland', 'Griechische Antike', [
  ['orte', 'Griechenland ist ein Land der Berge, Buchten und Inseln. Athen, Sparta und Korinth waren bedeutende Städte der Antike.',
    map({ mode: 'select', map: 'griechenland', question: 'Tippe Athen und Sparta auf der Karte an.', places: ['athen', 'sparta', 'theben', 'olympia', 'delphi'], targets: ['athen', 'sparta'], solution: 'Athen und Sparta', explanation: 'Athen liegt auf der Halbinsel Attika, Sparta im Süden der Peloponnes.' })],
  ['perserkarte', 'In den Perserkriegen kämpften mehrere griechische Städte gegen ein viel größeres Reich. Die wichtigsten Schlachtorte liegen in Mittelgriechenland und bei Athen.',
    map({ mode: 'select', map: 'griechenland', names: true, question: 'An welchen dieser Orte wurden berühmte Schlachten gegen die Perser geschlagen? Tippe alle drei an.', places: ['marathon', 'thermopylen', 'salamis', 'olympia', 'delphi', 'sparta', 'korinth'], targets: ['marathon', 'thermopylen', 'salamis'], solution: 'Marathon, Thermopylen, Salamis', explanation: 'Bei Marathon und den Thermopylen wurde an Land gekämpft, bei Salamis zur See.' })],
  ['perser-zeit', 'Die Perserkönige wollten ihre Herrschaft nach Westen ausdehnen. Die Kämpfe mit den Griechen dauerten mit Pausen viele Jahre.',
    tl({ mode: 'place', question: 'Lege die Ereignisse der Perserkriege auf den Zeitstrahl.', axis: { min: -505, max: -474, step: 1, tickStep: 5 }, events: [{ label: 'Aufstand der Ionier beginnt', year: -499, tolerance: 2 }, { label: 'Schlacht bei Marathon', year: -490, tolerance: 2 }, { label: 'Seeschlacht bei Salamis', year: -480, tolerance: 2 }], solution: 'Ionier um 500, Marathon 490, Salamis 480 v. Chr.', explanation: 'Erst erhoben sich die Griechen in Kleinasien. Zwischen Marathon und Salamis lagen zehn Jahre.' })],
  ['epochen', 'Die griechische Geschichte reicht über viele Jahrhunderte. Forschende teilen sie in Abschnitte ein.',
    tl({ mode: 'place', question: 'Lege drei Ereignisse der griechischen Geschichte auf den Zeitstrahl.', axis: { min: -900, max: -200, step: 10, tickStep: 100 }, events: [{ label: 'Erste überlieferte Olympische Spiele', year: -780, tolerance: 40 }, { label: 'Seeschlacht bei Salamis', year: -480, tolerance: 40 }, { label: 'Alexander der Große stirbt', year: -320, tolerance: 30 }], solution: 'um 776, 480 und 323 v. Chr. (auf dem Raster gerundet)', explanation: 'Zwischen den ersten Spielen und Alexanders Tod liegen rund 450 Jahre.' })],
  ['herodot-einheit', 'Herodot lebte im 5. Jahrhundert v. Chr. und schrieb über die Kriege mit den Persern. In seinem Werk erklären die Athener, warum sie zu den anderen Griechen halten.',
    source({ mode: 'evidence', question: 'Welche Stellen nennen etwas, das alle Griechen gemeinsam haben?', statement: 'Diese Stellen nennen eine Gemeinsamkeit der Griechen.', source: ancient('Herodot', 'Historien', -430, 'Historien VIII,144'), segments: [{ text: 'Die Athener antworteten den Gesandten aus Sparta:' }, { text: 'Wir Griechen sind vom selben Blut und sprechen dieselbe Sprache.', evidence: true }, { text: 'Wir haben gemeinsame Heiligtümer und Opfer für die Götter', evidence: true }, { text: 'und ähnliche Sitten.', evidence: true }, { text: 'Es wäre nicht recht, wenn Athen dies verraten würde.' }], solution: 'Abstammung und Sprache, Heiligtümer, Sitten', explanation: 'Herodot nennt Abstammung, Sprache, Götterverehrung und Lebensweise als verbindend.' })],
  ['einheit-vielfalt', 'Die Griechen lebten in vielen selbstständigen Städten. Trotzdem fühlten sie sich in manchem verbunden und nannten sich selbst Hellenen.',
    classify('Was verband die Griechen, was war von Stadt zu Stadt verschieden? Ordne zu.', ['Verband die Griechen', 'War von Stadt zu Stadt verschieden'], [['Die Gedichte Homers', 0], ['Die Feste in Olympia', 0], ['Die Art der Regierung', 1], ['Die Münzen und Gesetze', 1]], 'Dichtung und Feste waren gemeinsam. Regierung, Gesetze und Geld regelte jede Stadt selbst.')],
  ['gebirge', 'Hohe Berge durchziehen das griechische Festland. Viele Inseln liegen im Ägäischen Meer verstreut.',
    cause('Wie prägte die Landschaft das Leben? Ordne zu.', [['Hohe Berge trennen die Täler', 'Orte entwickeln sich oft für sich'], ['Das Meer reicht weit ins Land', 'Schiffe werden zum wichtigen Verkehrsmittel'], ['Gutes Ackerland ist knapp', 'Manche ziehen fort und gründen neue Städte']], 'Berge trennen, das Meer verbindet, und knappes Land führt zur Auswanderung.', ['Landschaft', 'Folge'])],
  ['persersieg', 'Im Jahr 480 v. Chr. zog der Perserkönig Xerxes mit einem großen Heer nach Griechenland. Zehn Jahre zuvor hatte schon sein Vater ein Heer geschickt.',
    sort('Ordne die Ereignisse der Perserkriege.', ['Die Athener siegen bei Marathon', 'Xerxes zieht mit einem großen Heer los', 'Die Perser brennen das verlassene Athen nieder', 'Die griechische Flotte siegt bei Salamis'], 'Erst Marathon, zehn Jahre später der Zug des Xerxes, der Brand Athens und die Seeschlacht.')],
  ['meinung', 'Berichte über Kriege stammen oft von der Seite der Sieger. Die Sicht der Perser ist in griechischen Texten nur indirekt zu erkennen.',
    source({ mode: 'text', question: 'Ein erfundener Bericht über Salamis: Was ist Tatsache, was Wertung?', source: example('Aus der Erzählung eines Ruderers'), categories: ['Tatsache', 'Wertung'], segments: [{ text: 'Unsere Schiffe lagen in einer engen Meeresstraße.', category: 'Tatsache' }, { text: 'Die Perser waren feige und dumm.', category: 'Wertung' }, { text: 'Hört gut zu, Kinder.' }, { text: 'Am Abend trieben viele Trümmer im Wasser.', category: 'Tatsache' }, { text: 'Nie gab es ein herrlicheres Volk als unseres.', category: 'Wertung' }], solution: 'Tatsachen: Meeresstraße, Trümmer; Wertungen: feige, herrlich', explanation: 'Ort und Beobachtung lassen sich prüfen. „Feige“ und „herrlich“ sind Urteile.' })],
  ['hellas', 'Die Griechen hatten für sich selbst einen eigenen Namen. Das Wort „Griechen“ stammt dagegen aus dem Lateinischen.',
    enter('Wie nannten die Griechen selbst ihr Land?', ['Hellas', 'Ellas'], 'Die Griechen nannten ihr Land Hellas und sich selbst Hellenen.')],
  ['barbar', 'Das Wort „Barbar“ stammt aus dem Griechischen. Später bekam es immer stärker einen abwertenden Sinn und wurde zu einem Schimpfwort.',
    mc('Wen nannten die Griechen ursprünglich „Barbaren“?', 'Menschen, die nicht Griechisch sprachen', ['Menschen, die nicht in Städten wohnten', 'Menschen, die keine Götter verehrten', 'Menschen, die kein Handwerk kannten'], 'Es ging zuerst um die Sprache.')],
  ['staedte', 'Griechische Städte lagen nicht nur im heutigen Griechenland. Auch an den Küsten Kleinasiens und Italiens lebten Griechen.',
    multi('Welche dieser Städte waren griechisch, obwohl sie außerhalb des heutigen Griechenlands liegen?', ['Milet an der Küste Kleinasiens', 'Syrakus auf der Insel Sizilien', 'Massalia, das heutige Marseille'], ['Memphis, die alte Stadt am Nil', 'Babylon am Fluss Euphrat'], 'Milet, Syrakus und Massalia waren griechische Städte.')],
  ['erbe', 'Viele Wörter und Ideen aus Griechenland sind noch heute in Gebrauch. Dazu gehören Bezeichnungen aus Wissenschaft, Kunst und Politik.',
    match('Was bedeuten diese griechischen Wörter?', [['Demokratie', 'Herrschaft des Volkes'], ['Theater', 'Ort zum Schauen'], ['Philosophie', 'Liebe zur Weisheit'], ['Geografie', 'Beschreibung der Erde']], 'Lehre von den Sternen', 'Alle vier Wörter stammen aus dem Griechischen.')],
  ['schlachten', 'Die Perserkriege bestanden aus mehreren Kämpfen zu Land und zu Wasser. Die griechischen Städte standen dabei nicht immer geschlossen zusammen.',
    match('Welche Angabe gehört zu welcher Schlacht?', [['Marathon', 'Athen besiegt 490 v. Chr. ein persisches Heer'], ['Thermopylen', 'Ein Engpass wird gegen Xerxes verteidigt'], ['Salamis', 'Eine Flotte siegt in einer Meerenge'], ['Plataiai', 'Ein Landsieg im Jahr 479 v. Chr.']], 'Alexander erobert Babylon', 'Die vier Schlachten gehören alle zu den Perserkriegen.')],
  ['marathonlauf', 'Über die Schlacht bei Marathon berichtet Herodot ausführlich. Von einem Läufer, der den Sieg meldet und tot zusammenbricht, erzählt er nichts.',
    mc('Warum halten Forschende die Geschichte vom sterbenden Marathonläufer für eine Legende?', 'Sie wird erst lange nach der Schlacht erzählt', ['Die Athener haben bei Marathon in Wahrheit verloren', 'Marathon lag damals weit weg in Italien', 'Über die Schlacht selbst gibt es gar keinen Bericht'], 'Je später eine Erzählung auftaucht, desto vorsichtiger muss man sein.')],
  ['leonidas', 'An den Thermopylen führte eine enge Straße zwischen Bergen und Meer entlang. Durch Verrat konnten die Perser die Verteidiger umgehen.',
    enter('Wie hieß der König Spartas, der 480 v. Chr. bei den Thermopylen fiel?', ['Leonidas', 'König Leonidas', 'Leonidas I.'], 'Leonidas blieb mit einem kleinen Teil des Heeres zurück und fiel.')],
])

// ───────────────────────── LB3: Die griechische Polis ─────────────────────────

const POLIS = bank('polis', 'Polis', [
  ['stadt-umland', 'Zu einem Stadtstaat gehörte mehr als eine Ansammlung von Häusern. Lage am Meer oder im Tal bestimmte, wovon die Menschen lebten.',
    classify('Wo in der Polis findet das statt? Ordne zu.', ['Burgberg', 'Marktplatz', 'Umland'], [['Die Götter in alten Heiligtümern hoch oben verehren', 0], ['Waren kaufen und Neuigkeiten austauschen', 1], ['Getreide und Oliven anbauen', 2], ['Ziegen auf den Weiden hüten', 2], ['Bei höchster Gefahr hinter Mauern Zuflucht suchen', 0]], 'Burgberg, Marktplatz und Umland hatten verschiedene Aufgaben.')],
  ['autonom', 'Jede Polis hatte eigene Gesetze und oft auch eigene Münzen. Mehrere hundert solcher Staaten gab es in der griechischen Welt.',
    mc('Was bedeutet es, dass eine Polis „autonom“ sein wollte?', 'Sie wollte nach eigenen Gesetzen leben', ['Sie wollte ohne jeden Handel auskommen', 'Sie wollte keine Götter mehr verehren', 'Sie wollte keine Mauern mehr errichten'], 'Autonom heißt wörtlich: mit eigenem Gesetz.')],
  ['aristoteles', 'Der Philosoph Aristoteles untersuchte im 4. Jahrhundert v. Chr., wie Menschen zusammenleben. Er verglich die Ordnungen vieler Städte.',
    source({ mode: 'evidence', question: 'Welche Stelle begründet, warum der Mensch mehr ist als ein Herdentier?', statement: 'Diese Stelle nennt, was den Menschen besonders macht.', source: ancient('Aristoteles', 'Politik', -330, 'Politik I,2'), segments: [{ text: 'Der Mensch ist von Natur ein Wesen, das in der Polis lebt.' }, { text: 'Auch Bienen leben gesellig.' }, { text: 'Aber nur der Mensch besitzt die Sprache und kann über Recht und Unrecht reden.', evidence: true }, { text: 'Eine Stimme haben auch die Tiere.' }], solution: 'Sprache und Reden über Recht und Unrecht', explanation: 'Aristoteles sieht in der Sprache die Grundlage für das gemeinsame Regeln des Zusammenlebens.' })],
  ['kolonien-karte', 'Seit dem 8. Jahrhundert v. Chr. verließen viele Griechen ihre Heimatstadt. Sie gründeten Städte an fernen Küsten des Mittelmeers und des Schwarzen Meeres.',
    map({ mode: 'select', map: 'mittelmeer', names: true, question: 'Welche drei Städte auf der Karte waren griechische Gründungen fern vom Mutterland? Tippe sie an.', places: ['massilia', 'syrakus', 'kyrene', 'athen', 'rom', 'karthago'], targets: ['massilia', 'syrakus', 'kyrene'], solution: 'Massalia, Syrakus, Kyrene', explanation: 'Massalia liegt in Südfrankreich, Syrakus auf Sizilien, Kyrene in Nordafrika.' })],
  ['kolonie-gruende', 'Eine neue Siedlung in der Ferne war selbstständig. Mit der Mutterstadt blieb sie oft durch Götterverehrung und Handel verbunden.',
    cause('Warum gründeten Griechen neue Städte? Ordne Grund und Folge zu.', [['Das Ackerland reicht nicht für alle', 'Einige suchen neues Land zum Bebauen'], ['Händler brauchen Stützpunkte in der Ferne', 'An günstigen Buchten entstehen Siedlungen'], ['In der Stadt gibt es heftigen Streit', 'Die unterlegene Gruppe zieht fort']], 'Landnot, Handel und Streit waren wichtige Gründe.', ['Grund', 'Folge'])],
  ['gruendung', 'Eine Stadtgründung wurde vorbereitet und von einem Anführer geleitet. Manchmal befragte man vorher das Orakel in Delphi.',
    sort('Ordne die Schritte einer Stadtgründung.', ['In der Mutterstadt fehlt Ackerland', 'Die Stadt wählt einen Anführer für die Auswanderer', 'Schiffe segeln zur neuen Küste', 'Am Ziel wird das Land verteilt'], 'Erst die Not, dann die Vorbereitung, die Fahrt und die Verteilung.')],
  ['mutterstadt', 'Die Stadt, aus der die Siedler kamen, gab Schiffe und einen Anführer mit. Ihr Name lebt heute in einem Wort für Weltstädte weiter.',
    enter('Wie nennt man die Mutterstadt einer Kolonie mit dem griechischen Fachwort?', ['Metropolis', 'Metropole'], 'Metropolis bedeutet Mutterstadt.')],
  ['regierung', 'Die Städte regelten ihre Herrschaft sehr verschieden. In manchen änderte sich die Ordnung mehrmals.',
    match('Wer hatte die Macht? Ordne zu.', [['Monarchie', 'Ein König'], ['Aristokratie', 'Wenige vornehme Familien'], ['Tyrannis', 'Ein Mann, der die Macht an sich gerissen hat'], ['Demokratie', 'Die Versammlung der Bürger']], 'Ein gewählter Bundeskanzler', 'Jede Herrschaftsform unterscheidet sich danach, wer entscheidet.')],
  ['heute', 'Ein Stadtstaat der Antike war meist klein. Viele hatten nur einige tausend Bürger, sodass man sich oft persönlich kannte.',
    classify('Eine antike Polis oder eine heutige deutsche Stadt?', ['Antike Polis', 'Heutige Stadt in Deutschland'], [['Führt selbst Krieg und schließt Frieden', 0], ['Prägt eigene Münzen', 0], ['Gehört zu einem Bundesland', 1], ['Bezahlt mit dem Euro', 1]], 'Eine Polis war ein eigener Staat, eine heutige Stadt ist Teil eines größeren Staates.')],
  ['zeit-kolonien', 'Die Auswanderung dauerte etwa zwei Jahrhunderte. Danach lebten Griechen rund um weite Teile des Mittelmeers.',
    tl({ mode: 'span', question: 'Markiere den Zeitraum der großen griechischen Koloniegründungen: etwa 750 bis 550 v. Chr.', axis: { min: -1000, max: -200, step: 50, tickStep: 200 }, from: -750, to: -550, tolerance: 1, solution: 'etwa 750 bis 550 v. Chr.', explanation: 'Der Zeitraum dauerte rund 200 Jahre.' })],
  ['verbunden', 'Obwohl die Städte selbstständig waren, schlossen sie Bündnisse. Manchmal führten sie auch Krieg gegeneinander.',
    multi('Was passt zum Verhältnis der Stadtstaaten untereinander?', ['Sie schlossen Bündnisse miteinander', 'Sie führten auch Kriege gegeneinander'], ['Sie hatten einen gemeinsamen König', 'Sie besaßen ein gemeinsames Gesetz'], 'Es gab keinen gemeinsamen griechischen Staat.')],
  ['versorgung', 'Viele Einwohner einer Polis lebten außerhalb der eigentlichen Stadt. Ihre Höfe und Dörfer gehörten trotzdem zum selben Staat.',
    source({ mode: 'text', question: 'Ein Bauer erzählt: Was erfährst du über die Versorgung, was über den Schutz?', source: example('Ein Bauer aus dem Umland'), categories: ['Versorgung', 'Schutz'], segments: [{ text: 'Im Herbst bringe ich Feigen auf den Markt.', category: 'Versorgung' }, { text: 'Mein Name ist Lykos.' }, { text: 'Kommt ein Feind, fliehen wir auf den Burgberg.', category: 'Schutz' }, { text: 'Die Stadt isst das Getreide von unseren Feldern.', category: 'Versorgung' }, { text: 'Auf der Mauer stehen dann Wachen.', category: 'Schutz' }], solution: 'Versorgung: Feigen, Getreide; Schutz: Burgberg, Wachen', explanation: 'Stadt und Umland brauchten einander.' })],
  ['hafen', 'Viele bedeutende Stadtstaaten lagen nahe am Meer. Die Siedlung selbst befand sich oft etwas landeinwärts.',
    cause('Was bot welcher Teil der Polis? Ordne zu.', [['Ein steiler Burgberg', 'Schutz bei Angriffen'], ['Ein großer offener Platz', 'Raum für Markt und Versammlung'], ['Ein Hafen', 'Handel mit fernen Küsten'], ['Ein fruchtbares Umland', 'Nahrung für die Einwohner']], 'Jeder Teil hatte seine Aufgabe für das Ganze.', ['Teil', 'Nutzen'])],
  ['herrschaft-beispiele', 'Die griechischen Städte erprobten verschiedene Ordnungen. Entscheidend ist jeweils die Frage, wer das Sagen hat.',
    classify('Welche Herrschaftsform wird beschrieben?', ['Monarchie', 'Aristokratie', 'Demokratie'], [['Ein König herrscht und vererbt sein Amt', 0], ['Wenige vornehme Familien beraten unter sich', 1], ['Die Bürger stimmen in einer Versammlung ab', 2]], 'Monarchie: einer, Aristokratie: wenige, Demokratie: die Bürgerschaft.')],
  ['wort-polis', 'Die Griechen lebten nicht in einem gemeinsamen Staat. Jede Stadt mit ihrem Umland regelte sich selbst.',
    enter('Wie nannten die Griechen eine Stadt mit Umland, die ein eigener Staat war?', ['Polis', 'die Polis'], 'Aus „Polis“ stammt auch unser Wort „Politik“.')],
])

// ───────────────────────── LB3: Athen und attische Demokratie ─────────────────────────

const ATHEN_SCHEMA = {
  title: 'Attische Demokratie',
  year: 'um 440 v. Chr.',
  boxes: [
    { id: 'rat', label: 'Rat der 500', row: 0, col: 0 as const },
    { id: 'gericht', label: 'Volks-|gericht', row: 0, col: 2 as const },
    { id: 'versammlung', label: 'Volks-|versammlung', row: 1, col: 0 as const },
    { id: 'strategen', label: '10 Strategen', row: 1, col: 2 as const },
    { id: 'buerger', label: 'männliche Bürger', row: 2, col: 0 as const, group: true },
    { id: 'ohne', label: 'Frauen, Metöken, Sklaven', row: 2, col: 2 as const, group: true },
  ],
  relations: [
    { from: 'rat', to: 'versammlung', kind: 'beruft' as const, missing: true },
    { from: 'versammlung', to: 'strategen', kind: 'waehlt' as const, missing: true },
    { from: 'gericht', to: 'strategen', kind: 'kontrolliert' as const },
    { from: 'buerger', to: 'versammlung', kind: 'bildet' as const },
  ],
}

const ATHEN = bank('athen', 'Attische Demokratie', [
  ['schema-kasten', 'In Athen verteilten sich die Aufgaben auf mehrere Einrichtungen. Die Versammlung tagte auf einem Hügel namens Pnyx.',
    scheme({ mode: 'place', scheme: ATHEN_SCHEMA, blanks: ['rat', 'versammlung', 'strategen'], distractors: ['König'], question: 'Trage die Einrichtungen in das Schema der Demokratie ein.', solution: 'Rat der 500, Volksversammlung, 10 Strategen', explanation: 'Der Rat berief die Versammlung ein, die Versammlung wählte die Strategen.' })],
  ['schema-pfeile', 'Entscheidungen fielen nicht durch eine einzelne Person. Einrichtungen waren miteinander verbunden und überprüften sich.',
    scheme({ mode: 'arrows', scheme: ATHEN_SCHEMA, kinds: ['waehlt', 'beruft'], question: 'Ziehe die fehlenden Pfeile: Wer berief die Volksversammlung ein, und wer wählte die Strategen?', solution: 'Der Rat beruft die Versammlung ein; die Versammlung wählt die Strategen.', explanation: 'Der Rat bereitete die Sitzungen vor. Die Heerführer wurden gewählt.' })],
  ['los', 'Viele Ämter in Athen wurden durch das Los vergeben, seit 487/6 v. Chr. auch die hohen Beamten, die Archonten. Gelost wurde unter Bürgern, die sich zur Verfügung stellten.',
    mc('Warum vergaben die Athener viele Ämter durch das Los?', 'Jeder Bürger sollte die gleiche Chance bekommen', ['Nur die reichsten Familien sollten regieren', 'Die Götter sollten die Wahlen ganz abschaffen', 'Ein Amt sollte möglichst lange besetzt bleiben'], 'Das Los galt als gerecht zwischen Gleichen.')],
  ['strategen', 'Manche Aufgaben verlangten besondere Erfahrung. Deshalb verfuhren die Athener nicht bei jedem Amt gleich.',
    classify('Wurde das Amt ausgelost oder gewählt?', ['Durch Los vergeben', 'Durch Wahl vergeben'], [['Ein Sitz im Rat der 500', 0], ['Das Amt eines Archonten (seit 487/6 v. Chr.)', 0], ['Das Amt eines Heerführers (Stratege)', 1]], 'Ratsmitglieder und Archonten wurden ausgelost, Strategen gewählt.')],
  ['ostrakon-zahl', 'Beim Scherbengericht ritzte jeder einen Namen in eine Tonscherbe. Nach dem Schriftsteller Plutarch mussten insgesamt mindestens 6000 Scherben abgegeben werden.',
    bars({ question: 'Ein erfundenes Übungsbeispiel: Auf den Scherben steht Name A 4000-mal, Name B 2000-mal und Name C 1000-mal. Stelle die Stimmen als Säulendiagramm dar.', categories: ['Name A', 'Name B', 'Name C'], data: [4000, 2000, 1000], yMax: 5000, step: 1000, yLabel: 'Scherben', solution: 'A 4000, B 2000, C 1000', explanation: 'Zusammen sind es 7000 Scherben, also genug. Am häufigsten steht Name A da.' })],
  ['ostrakon-ablauf', 'Das griechische Wort für Scherbe heißt Ostrakon. Wen die Verbannung traf, der verlor weder Besitz noch Bürgerrecht.',
    sort('Ordne den Ablauf eines Scherbengerichts.', ['Die Versammlung beschließt, ob es stattfinden soll', 'Die Bürger ritzen einen Namen in eine Scherbe', 'Die Scherben werden gezählt', 'Der Betroffene verlässt Athen für zehn Jahre'], 'Erst Beschluss, dann Abstimmung, Zählung und Verbannung.')],
  ['ostrakon-bild', 'Scherben von zerbrochenem Geschirr waren billiges Schreibmaterial. Der Politiker Themistokles wurde um 471 v. Chr. durch ein Scherbengericht verbannt.',
    source({ mode: 'image', question: 'Ein Stimmzettel aus Athen. Die Schrift beginnt unten und läuft im Uhrzeigersinn. Ordne den Stellen ihre Bedeutung zu.', source: { author: 'unbekannt', title: 'Ostrakon aus Athen', year: '5. Jh. v. Chr.', reference: 'Agora-Museum Athen', kind: 'original' },
      image: { src: '/history/ge-k5b-ostrakon.jpg', alt: 'Runde Tonscherbe mit dunkler Mitte und eingeritzten griechischen Buchstaben am Rand', attribution: 'Foto: Marsyas, Wikimedia Commons, CC BY-SA 2.5', width: 800, height: 778 },
      points: [{ x: 17, y: 57, meaning: 'Name des Mannes, der gehen soll' }, { x: 64, y: 20, meaning: 'Angabe, wessen Sohn er ist' }, { x: 50, y: 50, meaning: 'Rest eines zerbrochenen Gefäßes' }], distractors: ['Amtsstempel der Stadt'],
      solution: 'links: Name; oben: Vatersname; Mitte: Gefäßrest', explanation: 'Zu lesen ist „Themistokles, Sohn des Neokles“. Der Vatersname verhindert Verwechslungen.' })],
  ['thukydides', 'Der Historiker Thukydides berichtet über eine Rede des Politikers Perikles für gefallene Krieger. Den Wortlaut hat der Historiker selbst gestaltet.',
    source({ mode: 'evidence', question: 'Welche Stellen zeigen, dass in Athen viele Bürger mitwirken sollen?', statement: 'Diese Stellen loben, dass viele teilhaben und Armut nicht ausschließt.', source: ancient('Thukydides', 'Der Peloponnesische Krieg', -400, 'II,37 (Rede des Perikles)'), segments: [{ text: 'Unsere Verfassung ahmt nicht die Gesetze der Nachbarn nach.' }, { text: 'Wir sind eher selbst ein Vorbild für andere.' }, { text: 'Weil sie nicht auf wenige, sondern auf die Mehrheit ausgerichtet ist, heißt sie Demokratie.', evidence: true }, { text: 'Wer der Stadt nützen kann, wird auch durch Armut nicht daran gehindert.', evidence: true }], solution: 'Ausrichtung auf die Mehrheit; Armut ist kein Hindernis', explanation: 'Beide Stellen betonen die Teilhabe vieler Bürger. Über Frauen und Sklaven sagt die Stelle nichts.' })],
  ['diaeten', 'In Athen saßen an den Volksgerichten viele hundert Bürger als Richter. Ihre Sitzungen konnten einen ganzen Tag dauern.',
    mc('Wozu diente die Bezahlung für Richter am Volksgericht?', 'Auch ärmere Bürger sollten mitwirken können', ['Die Richter sollten danach Sklaven kaufen', 'Nur reiche Bürger sollten sich bewerben', 'Die Urteile sollten an Kläger verkauft werden'], 'Das Geld ersetzte entgangenen Verdienst.')],
  ['zeit', 'Die Demokratie entstand nicht an einem Tag. Mehrere Reformen veränderten die Ordnung Athens Schritt für Schritt.',
    tl({ mode: 'place', question: 'Lege die Schritte zur Demokratie auf den Zeitstrahl.', axis: { min: -620, max: -420, step: 1, tickStep: 50 }, events: [{ label: 'Solon ordnet Schulden und Rechte neu', year: -594, tolerance: 15 }, { label: 'Kleisthenes gliedert die Bürger neu', year: -508, tolerance: 10 }, { label: 'Die Archonten werden ausgelost', year: -487, tolerance: 8 }], solution: 'Solon um 594, Kleisthenes um 508, Los-Archonten 487/6 v. Chr.', explanation: 'Die Reformen folgten über rund hundert Jahre aufeinander.' })],
  ['klassenrat', 'In Athen stimmten die Bürger selbst über Gesetze und Krieg ab. Heute wählen wir in Deutschland Abgeordnete, die für uns entscheiden.',
    classify('Attische Demokratie oder Bundesrepublik heute?', ['Athen', 'Deutschland heute'], [['Die Bürger beschließen Gesetze selbst in einer Versammlung', 0], ['Frauen dürfen nicht abstimmen', 0], ['Gewählte Abgeordnete beschließen Gesetze', 1], ['Frauen und Männer wählen gleichberechtigt', 1]], 'Athen hatte eine direkte Demokratie für wenige, Deutschland hat eine Vertretung durch Gewählte.')],
  ['begriffe', 'Die Einrichtungen Athens hatten eigene Namen. Einige davon begegnen dir in Quellen immer wieder.',
    match('Ordne die Begriffe zu.', [['Pnyx', 'Ort der Volksversammlung'], ['Ostrakon', 'Scherbe zum Abstimmen'], ['Stratege', 'Gewählter Heerführer'], ['Prytanen', 'Geschäftsführende Gruppe des Rates']], 'König auf Lebenszeit', 'Die Prytanen leiteten für einen Teil des Jahres die Geschäfte.')],
  ['redezeit', 'In der Versammlung durfte grundsätzlich jeder stimmberechtigte Bürger sprechen. Gute Redner hatten deshalb großen Einfluss.',
    multi('Was brauchte ein Athener, um Einfluss in der Volksversammlung zu gewinnen?', ['Er musste überzeugend reden können', 'Er musste zur Sitzung erscheinen'], ['Er musste vorher König gewesen sein', 'Er musste als Metöke geboren sein'], 'Mitreden konnte nur, wer als Bürger anwesend war und andere überzeugte.')],
  ['handzeichen', 'In der Volksversammlung wurde über Gesetze, Krieg und Frieden entschieden. Die Bürger hörten zuerst die Redner an.',
    mc('Wie stimmten die Bürger in der Volksversammlung meist ab?', 'Durch Heben der Hand', ['Durch Ziehen von Losen', 'Durch lauten Zuruf wie in Sparta', 'Durch Ritzen in Tonscherben'], 'Die Abstimmung per Handzeichen hieß Cheirotonie.')],
  ['sokrates', 'Der Philosoph Sokrates stellte vielen Athenern unbequeme Fragen. Im Jahr 399 v. Chr. wurde er angeklagt.',
    sort('Ordne den Fall des Sokrates.', ['Er wird angeklagt, die Jugend zu verderben', 'Das Volksgericht spricht ihn schuldig', 'Die Richter stimmen für die Todesstrafe', 'Er trinkt den Becher mit Gift'], 'Auch eine Demokratie kann Urteile fällen, die heute als Unrecht gelten.')],
  ['kontrolle', 'Die Athener wollten verhindern, dass einzelne Männer zu mächtig werden. Deshalb gab es mehrere Sicherungen.',
    cause('Welche Regel diente welchem Zweck?', [['Richter werden mit einer Losmaschine bestimmt', 'Niemand weiß vorher, wer urteilt'], ['Beamte legen am Ende Rechenschaft ab', 'Fehler im Amt können bestraft werden'], ['Ein Scherbengericht verbannt für zehn Jahre', 'Ein zu mächtiger Politiker wird gebremst']], 'Los, Prüfung und Verbannung begrenzten die Macht einzelner.', ['Regel', 'Zweck'])],
])

// ───────────────────────── LB3: Gruppen ohne Mitbestimmung ─────────────────────────

const OHNE = bank('ohne', 'Sklaverei im antiken Griechenland', [
  ['kreis', 'Die Einwohnerzahlen Athens kennt niemand genau. Forschende schätzen, dass die stimmberechtigten Männer nur eine Minderheit der Bevölkerung waren.',
    pie({ question: 'Ein vereinfachtes Rechenmodell (keine gezählten Zahlen): Stelle die Anteile als Kreisdiagramm dar.', categories: ['Bürger', 'Familien', 'Metöken', 'Sklaven'], percents: [15, 35, 10, 40], snapPercent: 5, visualContent: '<table><tr><th>Gruppe im Modell</th><th>Anteil</th></tr><tr><td>Bürger (Männer mit Stimme)</td><td>15 %</td></tr><tr><td>Familien der Bürger (Frauen, Kinder)</td><td>35 %</td></tr><tr><td>Metöken mit Familien</td><td>10 %</td></tr><tr><td>Sklaven</td><td>40 %</td></tr></table>', solution: '15 %, 35 %, 10 %, 40 %', explanation: 'In diesem Modell darf weniger als jeder sechste Mensch abstimmen.' })],
  ['metoeke-pflicht', 'Viele Zugewanderte arbeiteten in Athen als Händler oder Handwerker. In Rechtsgeschäften mussten sie sich durch einen Bürger vertreten lassen.',
    classify('Galt das für einen Metöken in Athen?', ['Traf zu', 'Traf nicht zu'], [['Er zahlte eine besondere Steuer', 0], ['Er konnte zum Heer eingezogen werden', 0], ['Er durfte in der Volksversammlung abstimmen', 1], ['Er durfte ohne Erlaubnis Land kaufen', 1]], 'Metöken hatten Pflichten, aber weder Stimme noch Recht auf Grundbesitz.')],
  ['buergerrecht', 'Seit 451/0 v. Chr. galt in Athen eine strenge Regel für das Bürgerrecht. Kinder von Zugewanderten blieben in der Regel ohne dieses Recht.',
    mc('Ein Junge wird um 440 v. Chr. geboren. Wann wird er Bürger Athens?', 'Wenn Vater und Mutter aus Bürgerfamilien stammen', ['Wenn er in einem Haus innerhalb der Mauern wohnt', 'Wenn seine Eltern ein Geschäft in Athen führen', 'Wenn nur seine Mutter lange in Athen gelebt hat'], 'Beide Eltern mussten athenischer Herkunft sein.')],
  ['xenophon', 'Der Schriftsteller Xenophon schrieb ein Buch über die Führung eines Haushalts. Darin erklärt ein Ehemann, wie er sich die Aufgaben vorstellt.',
    source({ mode: 'text', question: 'Welche Aufgaben weist der Text der Frau zu, welche dem Mann?', source: ancient('Xenophon', 'Oikonomikos (Über die Haushaltsführung)', -370, 'Kapitel 7'), categories: ['Aufgabe der Frau', 'Aufgabe des Mannes'], segments: [{ text: 'Die Götter haben die beiden verschieden geschaffen, sagt der Mann.' }, { text: 'Du sollst im Haus bleiben', category: 'Aufgabe der Frau' }, { text: 'und die Arbeiten der Diener beaufsichtigen.', category: 'Aufgabe der Frau' }, { text: 'Die Arbeiten draußen sind meine Sache.', category: 'Aufgabe des Mannes' }, { text: 'Unser ganzer Besitz gehört nun uns beiden.' }], solution: 'Frau: Haus und Diener; Mann: Arbeit draußen', explanation: 'Der Text zeigt, wie ein Mann es sich wünscht. So konnten vor allem wohlhabende Familien leben.' })],
  ['arme-frauen', 'Quellen über das Leben von Frauen stammen fast immer von Männern. Ärmere Frauen mussten oft Geld verdienen, etwa auf dem Markt oder als Wäscherin.',
    mc('Warum darf man aus Xenophons Text nicht auf alle Frauen Athens schließen?', 'Er beschreibt den Haushalt einer wohlhabenden Familie', ['Er wurde erst in unserer Zeit frei erfunden', 'Er handelt ausschließlich von Frauen aus Sparta', 'Er wurde von vielen Frauen gemeinsam verfasst'], 'Eine Quelle zeigt nur einen Ausschnitt der Gesellschaft.')],
  ['sklaven-arbeit', 'Versklavte Menschen galten als Eigentum. Ihr Leben konnte je nach Arbeitsort sehr verschieden sein.',
    match('Wo arbeiteten versklavte Menschen? Ordne zu.', [['Silberbergwerk', 'Erz in engen Stollen abbauen'], ['Haushalt', 'Backen, weben und Kinder betreuen'], ['Werkstatt', 'Messer oder Schilde herstellen'], ['Stadtwache', 'In Athen für Ordnung sorgen']], 'Als Archonten die Stadt regieren', 'Besonders hart war die Arbeit in den Bergwerken von Laurion.')],
  ['wege', 'Niemand wurde freiwillig zum Sklaven. Viele Betroffene wurden aus ihrer Heimat verschleppt.',
    cause('Wie gerieten Menschen in die Sklaverei? Ordne zu.', [['Eine Stadt wird im Krieg erobert', 'Besiegte Einwohner werden verkauft'], ['Seeräuber überfallen ein Schiff', 'Reisende werden verschleppt und gehandelt'], ['Eine versklavte Frau bekommt ein Kind', 'Auch das Kind gilt als unfrei']], 'Krieg, Raub und Geburt waren Wege in die Unfreiheit.', ['Geschehen', 'Folge'])],
  ['aristoteles-sklaven', 'Aristoteles verteidigte die Sklaverei. Schon in der Antike gab es jedoch Stimmen, die sie für widernatürlich hielten.',
    source({ mode: 'evidence', question: 'Welche Stelle rechtfertigt, dass manche Menschen Sklaven sind?', statement: 'Diese Stelle behauptet, Unfreiheit sei naturgegeben.', source: ancient('Aristoteles', 'Politik', -330, 'Politik I,3–6'), segments: [{ text: 'Wir fragen nun nach Herr und Sklave.' }, { text: 'Manche sagen, die Herrschaft über Sklaven sei gegen die Natur.' }, { text: 'Doch von Natur sind die einen frei und die anderen Sklaven.', evidence: true }, { text: 'Darüber sind selbst die Gelehrten verschiedener Meinung.' }], solution: 'Von Natur frei oder Sklave', explanation: 'Aristoteles nennt eine Gegenmeinung und verteidigt dann die Sklaverei. Heute gilt: Alle Menschen haben die gleiche Würde.' })],
  ['urteil', 'Ein Sachurteil beschreibt, wie etwas damals war. Ein Werturteil sagt, wie wir es heute bewerten.',
    classify('Sachurteil oder Werturteil?', ['Sachurteil', 'Werturteil'], [['In Athen durften Frauen nicht abstimmen', 0], ['Metöken zahlten eine eigene Abgabe', 0], ['Es war ungerecht, Frauen auszuschließen', 1], ['Ohne Gleichberechtigung ist das keine gute Ordnung', 1]], 'Werturteile enthalten eine Bewertung wie „ungerecht“ oder „gut“.')],
  ['feste', 'Ganz ohne öffentliche Rolle waren Frauen nicht. Manche Feste in Athen wurden nur von Frauen gefeiert.',
    mc('Wo konnten Frauen in Athen öffentlich eine wichtige Rolle spielen?', 'Als Priesterinnen und bei religiösen Festen', ['Als Richterinnen am großen Volksgericht', 'Als Rednerinnen in der Volksversammlung', 'Als gewählte Heerführerinnen der Flotte'], 'Religion war ein Bereich, in dem Frauen öffentlich handelten.')],
  ['stimmen', 'Die meisten Ausgeschlossenen haben keine eigenen Texte hinterlassen. Wir erfahren über sie vor allem durch andere.',
    multi('Welche Fragen sollte man an einen Text stellen, den ein Bürger über seine Sklaven schrieb?', ['Was verschweigt der Schreiber vielleicht?', 'Welchen Nutzen hatte er von seiner Darstellung?'], ['Wie viele Buchstaben hat sein Name?', 'Welche Farbe mochte er am liebsten?'], 'Wer selbst Vorteile hatte, schildert die Lage oft einseitig.')],
  ['rechnen', 'Die Demokratie Athens schloss viele Menschen aus. Wie viele es waren, kann man nur schätzen.',
    enter('In einem Übungsbeispiel leben in einer Stadt 100 Menschen. 15 davon dürfen abstimmen. Wie viele dürfen nicht abstimmen?', ['85', '85 Menschen'], '100 − 15 = 85.')],
  ['lebensweg', 'Jungen aus wohlhabenden Familien lernten Lesen, Musik und Sport. Mädchen erhielten meist keinen Unterricht außer Haus.',
    sort('Ordne den Lebensweg eines Jungen aus einer Bürgerfamilie.', ['Aufwachsen im Haus bei der Mutter', 'Unterricht in Lesen und Musik', 'Wehrdienst als junger Mann', 'Teilnahme an der Volksversammlung als Erwachsener'], 'Schritt für Schritt wuchs er in die Rolle des Bürgers hinein.')],
  ['metoeke-sklave', 'Metöken und Sklaven stammten oft von außerhalb Athens. Ihre rechtliche Lage war trotzdem sehr verschieden.',
    classify('Trifft die Aussage auf Metöken oder auf Sklaven zu?', ['Metöke', 'Sklave'], [['Er ist persönlich frei', 0], ['Er zahlt selbst eine Steuer für Zugewanderte', 0], ['Er gilt als Eigentum eines anderen', 1], ['Er kann verkauft werden', 1]], 'Metöken waren freie Zugewanderte, Sklaven unfrei.')],
  ['gruppen', 'In Athen entschied die Herkunft stark über die Rechte eines Menschen. Nur ein kleiner Teil durfte politisch mitbestimmen.',
    match('Welche Beschreibung passt zu welcher Gruppe?', [['Bürger', 'Darf in der Volksversammlung abstimmen'], ['Frau aus Bürgerfamilie', 'Kann Priesterin sein, stimmt nicht mit ab'], ['Metöke', 'Freier Zugewanderter ohne Stimme'], ['Sklave', 'Unfrei und rechtlich Eigentum']], 'König auf Lebenszeit', 'Vier Gruppen, vier sehr verschiedene Lagen.')],
])

// ───────────────────────── LB3: Sparta ─────────────────────────

const SPARTA_SCHEMA = {
  title: 'Herrschaft in Sparta',
  year: '5. Jh. v. Chr.',
  boxes: [
    { id: 'koenige', label: '2 Könige', row: 0, col: 0 as const },
    { id: 'rat', label: 'Rat der Alten', row: 0, col: 2 as const },
    { id: 'ephoren', label: '5 Ephoren', row: 1, col: 1 as const },
    { id: 'apella', label: 'Volks-|versammlung', row: 2, col: 1 as const, group: true },
  ],
  relations: [
    { from: 'apella', to: 'ephoren', kind: 'waehlt' as const },
    { from: 'apella', to: 'rat', kind: 'waehlt' as const },
    { from: 'ephoren', to: 'koenige', kind: 'kontrolliert' as const },
  ],
}

const SPARTA = bank('sparta', 'Sparta', [
  ['schema', 'Sparta hatte zwei Königsfamilien und damit zwei Könige zugleich. Fünf Aufseher wurden jedes Jahr neu bestimmt.',
    scheme({ mode: 'place', scheme: SPARTA_SCHEMA, blanks: ['koenige', 'rat', 'ephoren'], distractors: ['Kaiser'], question: 'Trage die Ämter in das Schema Spartas ein.', solution: '2 Könige, Rat der Alten, 5 Ephoren', explanation: 'Die Versammlung wählte Ephoren und Rat. Die Ephoren überwachten die Könige.' })],
  ['gerusia', 'Der Rat der Alten hieß Gerusia. Ihm gehörten 28 gewählte Männer und die beiden Könige an.',
    mc('Wie alt musste ein Mann ungefähr sein, um in den Rat der Alten gewählt zu werden?', '60 Jahre', ['18 Jahre', '30 Jahre', '80 Jahre'], 'Gewählt werden konnten nur Männer ab 60 Jahren.')],
  ['schichten', 'Die Menschen in Spartas Gebiet hatten sehr verschiedene Rechte. Die Vollbürger waren die kleinste Gruppe.',
    classify('Spartiaten, Periöken oder Heloten?', ['Spartiaten', 'Periöken', 'Heloten'], [['Üben ständig für den Krieg', 0], ['Stimmen in der Volksversammlung ab', 0], ['Leben frei als Handwerker und Händler im Umland', 1], ['Müssen als Unfreie die Felder bestellen', 2]], 'Periöken waren frei ohne Mitsprache, Heloten unfrei.')],
  ['anteile', 'Genaue Zahlen über Sparta gibt es nicht. Sicher ist, dass die abhängigen Gruppen viel zahlreicher waren als die Vollbürger.',
    pie({ question: 'Ein vereinfachtes Rechenmodell (keine gezählten Zahlen): Stelle die Anteile als Kreisdiagramm dar.', categories: ['Spartiaten', 'Periöken', 'Heloten'], percents: [10, 20, 70], snapPercent: 10, visualContent: '<table><tr><th>Gruppe im Modell</th><th>Anteil</th></tr><tr><td>Spartiaten</td><td>10 %</td></tr><tr><td>Periöken</td><td>20 %</td></tr><tr><td>Heloten</td><td>70 %</td></tr></table>', solution: '10 %, 20 %, 70 %', explanation: 'Wenige herrschten über viele. Deshalb fürchteten die Spartiaten Aufstände.' })],
  ['furcht', 'Die Heloten erhoben sich gegen ihre Herren. Besonders groß war ein Aufstand nach einem Erdbeben im Jahr 464 v. Chr.',
    cause('Sparta: Was folgt woraus?', [['Viele Unfreie leben neben wenigen Herren', 'Die Herren fürchten Aufstände'], ['Die Heloten bestellen die Felder', 'Spartiaten haben Zeit für Kriegsübungen'], ['Männer essen gemeinsam in festen Gruppen', 'Es entstehen enge Kameradschaften']], 'Die Herrschaft über die Heloten prägte das ganze Leben.', ['Lage', 'Folge'])],
  ['erziehung', 'Der Staat bestimmte in Sparta die Erziehung der Jungen. Volles Bürgerrecht erhielt ein Spartiate erst mit 30 Jahren.',
    sort('Ordne den Lebensweg eines Spartiaten.', ['Kindheit in der Familie', 'Ab etwa sieben Jahren Erziehung in Gruppen', 'Mit etwa 20 Jahren Dienst im Heer', 'Mit über 60 Jahren wählbar in den Rat der Alten'], 'Der Staat begleitete den Mann ein Leben lang.')],
  ['xenophon-knaben', 'Der Athener Xenophon bewunderte vieles an Sparta. Er beschrieb die Erziehung der Jungen.',
    source({ mode: 'evidence', question: 'Welche Stellen zeigen, dass die Jungen abgehärtet werden sollten?', statement: 'Diese Stellen beschreiben Abhärtung.', source: ancient('Xenophon', 'Die Verfassung der Spartaner', -380, 'Kapitel 2'), segments: [{ text: 'Anderswo schickt man die Söhne zu Lehrern für Lesen und Musik.' }, { text: 'Anderswo macht man ihre Füße mit Sandalen weich.' }, { text: 'Lykurg ließ sie barfuß gehen.', evidence: true }, { text: 'Sie sollten das ganze Jahr mit nur einem Gewand auskommen.', evidence: true },], solution: 'Barfuß gehen, nur ein Gewand', explanation: 'Beide Regeln sollten an Kälte, Hitze und Mühsal gewöhnen.' })],
  ['fremdsicht', 'Sparta hat die Menschen schon in der Antike stark beschäftigt. Manche Autoren lobten die Stadt, andere kritisierten sie.',
    mc('Warum muss man Berichte über Sparta besonders vorsichtig lesen?', 'Sie stammen meist von Fremden, oft viel später', ['Sie stammen alle von den Königen Spartas selbst', 'Sie wurden alle im selben Jahr aufgeschrieben', 'Sie sind nur als Bilder ohne Worte erhalten'], 'Bewunderung oder Ablehnung können die Darstellung färben.')],
  ['frauen', 'Die Städte Griechenlands regelten auch das Leben der Mädchen und Frauen verschieden. Politisch mitbestimmen durften sie nirgends.',
    classify('Frauen in Sparta oder in Athen (wohlhabende Familien)?', ['Typisch für Sparta', 'Typisch für Athen'], [['Mädchen trainieren ihren Körper beim Sport', 0], ['Frauen können eigenes Land erben und besitzen', 0], ['Frauen sollen möglichst im Haus bleiben', 1], ['Mädchen lernen vor allem die Hausarbeit bei der Mutter', 1]], 'Spartanerinnen hatten mehr Freiräume, abstimmen durften sie jedoch nicht.')],
  ['karte', 'Sparta liegt im Tal des Flusses Eurotas. Eine durchgehende Stadtmauer besaß es lange Zeit nicht.',
    map({ mode: 'select', map: 'griechenland', question: 'Tippe Sparta auf der Karte an.', places: ['sparta', 'athen', 'korinth', 'olympia'], targets: ['sparta'], solution: 'Sparta', explanation: 'Sparta liegt im Süden der Halbinsel Peloponnes.' })],
  ['ein-leben', 'Die Spartaner ordneten ihr Leben stark den Bedürfnissen ihres Staates unter. Schon in der Antike wurde darüber verschieden geurteilt.',
    source({ mode: 'text', question: '„Ein Leben für den Staat?“ Welche Sätze sprechen dafür, so zu leben, welche dagegen?', source: example('Meinungen im Klassenraum'), categories: ['Dafür', 'Dagegen'], segments: [{ text: 'Alle halten zusammen und helfen einander.', category: 'Dafür' }, { text: 'Niemand darf selbst über sein Leben entscheiden.', category: 'Dagegen' }, { text: 'Darüber reden wir heute.' }, { text: 'Die Stadt ist gut gegen Angriffe geschützt.', category: 'Dafür' }, { text: 'Die Ordnung ruht auf der Arbeit von Unfreien.', category: 'Dagegen' }], solution: 'Dafür: Zusammenhalt, Schutz; Dagegen: Zwang, Unfreie', explanation: 'Ein Urteil wägt beide Seiten ab.' })],
  ['wort', 'Das Gebiet der Spartaner hieß Lakonien. Die Einwohner waren für knappe Antworten bekannt.',
    enter('Wie nennt man noch heute eine sehr kurze, treffende Ausdrucksweise (das Wort kommt von der Landschaft rund um Sparta)?', ['lakonisch', 'lakonische'], '„Lakonisch“ kommt von der Landschaft Lakonien.')],
  ['messenien', 'Sparta eroberte im Lauf der Zeit das Nachbarland Messenien. Dessen Bewohner wurden zu Unfreien.',
    multi('Welche Folgen hatte die Eroberung Messeniens für Sparta?', ['Sparta gewann viel Ackerland', 'Die Zahl der Unfreien stieg stark'], ['Sparta wurde ein Teil von Athen', 'Die Messenier erhielten das Bürgerrecht'], 'Das neue Land musste von Heloten bestellt werden.')],
  ['heloten-recht', 'Die Heloten arbeiteten auf dem Land der Spartiaten. Einen Teil der Ernte mussten sie abliefern.',
    mc('Was unterschied Heloten von vielen anderen Sklaven der Antike?', 'Ihr Herr durfte sie nicht verkaufen', ['Sie durften in der Versammlung abstimmen', 'Sie bekamen einen Sitz im Rat der Alten', 'Sie wurden von den Königen nie bedroht'], 'Über Freilassung entschied nur die Gemeinschaft Spartas.')],
  ['syssitien', 'Spartanische Männer verbrachten viel Zeit miteinander. Die gemeinsamen Mahlzeiten hießen Syssitien.',
    classify('Alltag eines Spartiaten: Trifft das zu?', ['Trifft zu', 'Trifft nicht zu'], [['Er isst täglich in einer festen Tischgemeinschaft', 0], ['Er wurde als Junge in Gruppen vom Staat erzogen', 0], ['Er kann sein Leben ganz ohne Pflichten führen', 1], ['Er bestellt jeden Tag selbst alle seine Felder', 1]], 'Die Arbeit auf den Feldern leisteten die Heloten.')],
  ['koenige-aufgaben', 'Die zwei Könige Spartas stammten aus zwei verschiedenen Familien. Ihre Macht war durch andere Ämter begrenzt.',
    multi('Welche Aufgaben hatten die Könige Spartas?', ['Sie führten das Heer', 'Sie versahen Priesterämter'], ['Sie regierten allein ohne jede Kontrolle', 'Sie wurden jedes Jahr neu gewählt'], 'Die Könige waren Heerführer und Priester, die Ephoren überwachten sie.')],
])

// ───────────────────────── LB3: Götterwelt, Spiele und Kultur ─────────────────────────

const KULTUR = bank('kultur', 'Antikes Griechenland', [
  ['tempel', 'Ein Tempel beherbergte das Bild einer Gottheit. Geopfert wurde meist im Freien an einem Altar davor.',
    match('Teile eines Tempels: Ordne zu.', [['Säule', 'Runde Stütze, die das Dach trägt'], ['Giebel', 'Dreieckiges Feld unter dem Dach'], ['Fries', 'Schmuckband oberhalb der Säulen'], ['Cella', 'Innenraum mit dem Götterbild']], 'Steinerner Tisch für die Opfer', 'Die Bauteile findet man noch heute an vielen Gebäuden.')],
  ['goetter', 'Die Griechen verehrten viele Gottheiten. Die wichtigsten wohnten nach dem Glauben auf dem Berg Olymp.',
    match('Welche Gottheit war wofür zuständig?', [['Zeus', 'Herrscher der Götter, Himmel und Blitz'], ['Poseidon', 'Meer und Erdbeben'], ['Athene', 'Weisheit und Schutz der Stadt Athen'], ['Demeter', 'Fruchtbarkeit der Erde']], 'Schmiedefeuer und Handwerk', 'Jede Gottheit hatte ihre Aufgaben.')],
  ['orakel', 'In Delphi befragten Menschen und Städte den Gott Apollon. Eine Priesterin, die Pythia, verkündete die Antwort.',
    sort('Ordne den Besuch beim Orakel.', ['Reise nach Delphi', 'Opfer im Heiligtum', 'Die Frage wird gestellt', 'Die Antwort wird gedeutet'], 'Die Sprüche waren oft rätselhaft und mussten ausgelegt werden.')],
  ['olympia-karte', 'Die Wettkämpfe zu Ehren des Zeus fanden in einem Heiligtum statt. Athleten reisten aus der ganzen griechischen Welt an.',
    map({ mode: 'select', map: 'griechenland', names: true, question: 'Tippe zwei Orte mit berühmten Heiligtümern an: den Ort der Spiele für Zeus und den Ort des Orakels.', places: ['olympia', 'delphi', 'athen', 'sparta', 'theben', 'korinth'], targets: ['olympia', 'delphi'], solution: 'Olympia und Delphi', explanation: 'Olympia liegt im Westen der Peloponnes, Delphi in Mittelgriechenland.' })],
  ['olympiaden', 'Die Griechen zählten Zeit auch nach den Spielen. Der Abstand zwischen zwei Festen hieß Olympiade.',
    tl({ mode: 'duration', question: 'Die ersten Spiele werden auf 776 v. Chr. datiert. Wie viele Jahre waren bis 476 v. Chr. vergangen?', axis: { min: -800, max: -400, tickStep: 100, step: 1 }, from: -776, to: -476, label: 'Zeitraum', solution: '300 Jahre', explanation: '776 − 476 = 300. Beide Jahre liegen vor Christus.' })],
  ['sieger', 'Der Sieger in Olympia erhielt beim Fest keinen Geldpreis. In seiner Heimatstadt konnte er aber reich belohnt werden.',
    mc('Was erhielt ein Sieger in Olympia als Preis?', 'Einen Kranz aus Ölzweigen', ['Eine Medaille aus Gold', 'Einen Pokal aus Silber', 'Eine Krone aus Bronze'], 'Der Kranz brachte vor allem Ruhm.')],
  ['ausschluss', 'Verheiratete Frauen durften beim Fest nicht zuschauen. Für Frauen gab es in Olympia einen eigenen Wettlauf zu Ehren der Göttin Hera.',
    classify('Was galt in Olympia? Ordne zu.', ['Läuft beim Fest für Zeus', 'Läuft beim Fest für Hera', 'Darf beim Fest für Zeus nicht zuschauen'], [['Ein freier griechischer Mann', 0], ['Ein unverheiratetes Mädchen', 1], ['Eine verheiratete Frau', 2]], 'Teilnahme und Zuschauen waren streng geregelt.')],
  ['friede', 'Vor den Spielen wurde eine besondere Friedenszeit ausgerufen. Die Griechen nannten sie Ekecheiria.',
    mc('Wozu diente der olympische Friede?', 'Teilnehmer und Gäste sollten sicher anreisen', ['Alle Kriege sollten für immer beendet sein', 'Die Städte sollten einen König wählen', 'Niemand sollte mehr Handel treiben dürfen'], 'Er schützte vor allem die Reise zum Heiligtum.')],
  ['theater', 'In Athen wurden zu Ehren des Gottes Dionysos Stücke aufgeführt. Die Schauspieler waren Männer und trugen Masken.',
    classify('Tragödie oder Komödie?', ['Tragödie', 'Komödie'], [['Ein Held gerät in großes Leid', 0], ['Am Ende steht oft Tod oder Verlust', 0], ['Politiker werden verspottet', 1], ['Das Publikum soll viel lachen', 1]], 'Tragödien sind ernst, Komödien spotten und scherzen.')],
  ['statue-text', 'Pausanias bereiste im 2. Jahrhundert n. Chr. Griechenland. Er beschrieb Heiligtümer und Kunstwerke, die damals schon alt waren.',
    source({ mode: 'text', question: 'Ein erfundener Reisebericht über die Zeusstatue: Was ist Beschreibung, was Bewunderung?', source: example('Ein Besucher in Olympia'), categories: ['Beschreibung', 'Bewunderung'], segments: [{ text: 'Der Gott sitzt auf einem Thron.', category: 'Beschreibung' }, { text: 'Die Figur ist mit Gold und Elfenbein belegt.', category: 'Beschreibung' }, { text: 'Kein Mensch kann etwas Schöneres schaffen!', category: 'Bewunderung' }, { text: 'Gestern kam ich an.' }, { text: 'Vor Staunen vergaß ich alle Sorgen.', category: 'Bewunderung' }], solution: 'Beschreibung: Thron, Material; Bewunderung: Schönes, Staunen', explanation: 'Sachangaben und Gefühle sollte man trennen.' })],
  ['phidias', 'Die große Zeusstatue in Olympia schuf der Bildhauer Phidias. Sie zählte zu den sieben Weltwundern und ist nicht erhalten.',
    mc('Woher wissen wir heute, wie die Zeusstatue ungefähr aussah?', 'Aus Beschreibungen und Abbildungen auf Münzen', ['Aus Bauplänen, die Phidias hinterlassen hat', 'Aus der Statue, die noch im Tempel steht', 'Aus Erzählungen, die erst heute entstanden'], 'Schriftliche und bildliche Quellen ergänzen sich.')],
  ['homer', 'Dem Dichter Homer werden zwei große Erzählgedichte zugeschrieben. Sie wurden lange mündlich vorgetragen.',
    enter('Wie heißt das Gedicht Homers, das von der Heimfahrt des Odysseus erzählt?', ['Odyssee', 'die Odyssee'], 'Die Odyssee erzählt die Irrfahrt, die Ilias den Kampf um Troja.')],
  ['quellen', 'Über Sport und Feste wissen wir aus ganz verschiedenen Spuren. Bei Festen in Athen erhielten Sieger große Ölkrüge als Preis.',
    cause('Welche Quelle zeigt was? Ordne zu.', [['Bemaltes Tongefäß', 'Wie Läufer beim Wettkampf dargestellt wurden'], ['Siegerliste aus Olympia', 'Namen und Herkunft erfolgreicher Athleten'], ['Überreste eines Stadions', 'Wie lang die Laufbahn war']], 'Jede Quellenart beantwortet andere Fragen.', ['Quelle', 'Sie verrät'])],
  ['odyssee-weg', 'Odysseus war in der Sage König der Insel Ithaka. Nach dem Krieg um Troja irrte er zehn Jahre umher.',
    sort('Ordne Stationen der Odyssee.', ['Odysseus blendet den einäugigen Riesen Polyphem', 'Er lässt sich an den Mast binden, um die Sirenen zu hören', 'Die Phaiaken bringen ihn nach Ithaka', 'Er spannt den Bogen und besiegt die Freier'], 'Erst die Irrfahrten, dann die Heimkehr und die Bogenprobe.')],
  ['feste-preise', 'Sportliche Wettkämpfe gehörten zu religiösen Festen. In Athen gab es das große Fest der Panathenäen.',
    classify('Olympia oder die Panathenäen in Athen?', ['Olympia', 'Panathenäen'], [['Spiele zu Ehren des Zeus', 0], ['Der Sieger erhält einen Kranz aus Ölzweigen', 0], ['Sieger erhalten große Krüge voll Olivenöl', 1], ['Auf dem Preisgefäß ist die Göttin Athene gemalt', 1]], 'Beide Feste verbanden Sport und Götterverehrung.')],
  ['saeulen', 'Griechische Baumeister gestalteten Säulen nach festen Mustern. Diese Muster werden bis heute nachgeahmt.',
    match('Woran erkennt man die Säulenart?', [['Dorisch', 'Schlichtes Kapitell, Säule ohne eigenen Fuß'], ['Ionisch', 'Kapitell mit zwei Schnecken'], ['Korinthisch', 'Kapitell mit Blätterschmuck']], 'Säule in Gestalt einer Frau', 'Das Kapitell ist der obere Abschluss der Säule.')],
])

// ───────────────────────── LB4: Längsschnitt Mensch und Natur ─────────────────────────

const NATUR = bank('natur', 'Umweltgeschichte', [
  ['drei', 'Menschen haben zu allen Zeiten von der Natur gelebt. Wie stark sie in die Natur eingreifen konnten, änderte sich jedoch.',
    classify('Welche Zeit passt? Ordne zu.', ['Altsteinzeit', 'Altes Ägypten', 'Antikes Griechenland'], [['Gruppen ziehen den Tierherden nach', 0], ['Felder richten sich nach der Flut des Nils', 1], ['Der Bau von Ruderschiffen verbraucht viel Holz', 2], ['Man sammelt, was gerade wild wächst', 0], ['Kanäle verteilen das Wasser des Flusses', 1]], 'Vom Folgen der Natur über die Nutzung zum starken Eingriff.')],
  ['zunahme', 'Mit neuen Techniken stiegen die Möglichkeiten des Menschen. Damit wuchsen auch die Folgen für die Umgebung.',
    sort('Ordne von der geringsten zur stärksten Veränderung der Landschaft.', ['Sammler pflücken wild wachsende Beeren', 'Erste Bauern roden ein kleines Feld', 'Für große Flotten werden sehr viele Bäume gefällt'], 'Je mehr Menschen und Technik, desto größer meist der Eingriff.')],
  ['zeit', 'Die Zeit der Jäger und Sammler war weitaus länger als die Zeit der Bauern. Städte gibt es erst seit wenigen Jahrtausenden.',
    tl({ mode: 'place', question: 'Lege die drei Beispiele zu Mensch und Natur auf den Zeitstrahl.', axis: { min: -20000, max: 1000, step: 500, tickStep: 5000 }, events: [{ label: 'Höhlenmalerei von Lascaux', year: -15000, tolerance: 2000 }, { label: 'Bau großer Pyramiden am Nil', year: -2500, tolerance: 500 }, { label: 'Platon beklagt den Bodenverlust', year: -500, tolerance: 500 }], solution: 'um 15 000, um 2500 und im 4. Jh. v. Chr. (gerundet)', explanation: 'Die Steinzeit liegt viel weiter zurück als Ägypten und Griechenland.' })],
  ['kritias', 'Der Philosoph Platon schrieb im Dialog „Kritias“ über ein sagenhaftes altes Athen. Dabei verglich er die Berge von früher mit denen seiner Zeit.',
    source({ mode: 'evidence', question: 'Welche Stellen beschreiben, was dem Land verloren gegangen ist?', statement: 'Diese Stellen nennen den Verlust an Boden.', source: ancient('Platon', 'Kritias', -360, 'Kritias 111b'), segments: [{ text: 'Vergleicht man das Land mit früher,' }, { text: 'ist nur noch gleichsam das Gerippe eines kranken Körpers übrig.', evidence: true }, { text: 'Die fette und weiche Erde ist ringsum weggeschwemmt.', evidence: true }, { text: 'Ähnlich ist es auch bei kleinen Inseln.' }], solution: 'Gerippe; weggeschwemmte Erde', explanation: 'Platon beschreibt ausgezehrte Berge. Sein Vergleich steht in einer teils erfundenen Erzählung.' })],
  ['platon-kritik', 'Der Dialog „Kritias“ blieb unvollendet. Er ist eines der späten Werke Platons und erzählt auch von der sagenhaften Insel Atlantis.',
    mc('Warum darf man Platons Schilderung nicht wie einen Messbericht lesen?', 'Sie steht in einer ausgeschmückten Erzählung', ['Sie wurde erst in unserer Zeit aufgeschrieben', 'Sie beschreibt Ägypten statt Griechenland', 'Sie besteht nur aus Messwerten ohne Deutung'], 'Forschende prüfen solche Aussagen mit Bodenuntersuchungen.')],
  ['pruefen', 'Ob ein Hang früher bewaldet war, lässt sich heute untersuchen. Dafür nutzt man Spuren im Boden.',
    match('Welche Spur hilft wobei?', [['Blütenstaub im Seeschlamm', 'Welche Pflanzen damals wuchsen'], ['Erdschichten im Tal', 'Wann viel Boden abgetragen wurde'], ['Holzkohle an alten Feuerstellen', 'Welches Holz verbrannt wurde'], ['Tierknochen im Abfall', 'Welche Tiere man aß']], 'Wie die Menschen damals hießen', 'Naturwissenschaften helfen der Geschichtsforschung.')],
  ['abhaengig', 'Jäger und Sammler hatten kaum Vorräte. Ihr Leben richtete sich stark nach dem, was die Umgebung gerade bot.',
    cause('Mensch und Natur: Was folgt woraus?', [['Die Tierherden wandern fort', 'Jägergruppen ziehen hinterher'], ['Die Nilflut bleibt niedrig', 'Die Ernte fällt knapp aus'], ['Ein Hang verliert seine Bäume', 'Regen spült die Erde ab']], 'In jeder Zeit wirkt die Natur auf den Menschen und der Mensch auf die Natur.')],
  ['urteil', 'Ein gutes Urteil nennt eine Meinung und begründet sie mit Beispielen. Es berücksichtigt auch Gegenargumente.',
    source({ mode: 'text', question: 'Urteil: „Die Menschen haben schon früh die Natur geschädigt.“ Was stützt es, was schränkt es ein?', source: example('Aus einer Klassendiskussion'), categories: ['Stützt das Urteil', 'Schränkt es ein'], segments: [{ text: 'Für Schiffe wurden viele Bäume gefällt.', category: 'Stützt das Urteil' }, { text: 'Manche Bauern legten Terrassen gegen Abschwemmung an.', category: 'Schränkt es ein' }, { text: 'Nun komme ich zum Thema.' }, { text: 'Ziegen fraßen junge Bäume ab.', category: 'Stützt das Urteil' }, { text: 'Viele gefällte Bäume konnten wieder austreiben.', category: 'Schränkt es ein' }], solution: 'Stützt: Schiffbau, Ziegen; schränkt ein: Terrassen, Austrieb', explanation: 'Ein Urteil wird genauer, wenn es Grenzen nennt. Auch Forschende streiten, wie groß die Schäden waren.' })],
  ['heute', 'Fragen nach dem Umgang mit der Natur stellen sich auch heute. Ein Vergleich mit früher zeigt Ähnlichkeiten und Unterschiede.',
    multi('Was ist heute anders als in der Antike?', ['Maschinen verändern Landschaften viel schneller', 'Folgen können die ganze Erde betreffen'], ['Menschen brauchen heute keinen Boden mehr', 'Wasser ist heute für niemanden mehr wichtig'], 'Technik und Reichweite der Folgen sind viel größer geworden.')],
  ['leben-mit', 'Ägypten ist zum größten Teil Wüste. Städte und Felder lagen deshalb in einem schmalen grünen Streifen und im Delta.',
    mc('Die Felder der alten Ägypter lagen fast alle nahe am Nil. Was zeigt das über ihr Verhältnis zur Natur?', 'Die Arbeit richtete sich nach dem Fluss', ['Der Fluss richtete sich nach dem König', 'Die Felder brauchten niemals Wasser', 'Die Jahreszeiten spielten keine Rolle'], 'Wer vom Strom lebt, plant nach seinem Rhythmus.')],
  ['grenzen', 'Jede Art zu leben hat Stärken und Risiken. Wer den Vergleich zieht, fragt nach Abhängigkeit und Eingriff.',
    classify('Vorteil oder Risiko?', ['Vorteil', 'Risiko'], [['Vorräte helfen durch den Winter', 0], ['Kanäle bringen Wasser zu fernen Feldern', 0], ['Viele Menschen hängen von einer Ernte ab', 1], ['Gerodete Hänge verlieren Erde', 1]], 'Fortschritt brachte Sicherheit und neue Gefahren.')],
  ['wort', 'Wind und Wasser können lockeren Boden fortbewegen. Besonders gefährdet sind Hänge ohne Pflanzendecke.',
    enter('Wie heißt das Fachwort für die Abtragung des Bodens durch Wasser und Wind?', ['Erosion', 'Bodenerosion'], 'Wurzeln halten den Boden fest; ohne sie steigt die Erosion.')],
  ['bedarf', 'Je mehr Menschen an einem Ort lebten, desto mehr brauchten sie. Das betraf Nahrung, Wasser und Holz zugleich.',
    bars({ question: 'Ein Rechenmodell: Eine Familie verbraucht 2 Wagen Holz im Jahr. Stelle den Verbrauch von 1, 3 und 5 Familien als Säulen dar.', categories: ['1 Familie', '3 Familien', '5 Familien'], data: [2, 6, 10], yMax: 12, step: 2, yLabel: 'Wagen Holz', solution: '2, 6, 10', explanation: 'Mit der Zahl der Familien wächst der Bedarf.' })],
  ['terrassen', 'In bergigen Gegenden ist flaches Ackerland knapp. Menschen haben deshalb an vielen Orten die Hänge umgestaltet.',
    mc('Wozu dienen Ackerterrassen an einem Hang?', 'Sie bremsen das Wasser und halten den Boden', ['Sie machen die Felder im Winter besonders heiß', 'Sie führen die Erde schneller ins Tal hinab', 'Sie ersetzen jede Arbeit auf den Feldern'], 'Terrassen sind ein Beispiel dafür, dass Eingriffe auch schützen können.')],
  ['lebensweisen', 'Hier werden Menschen aus sehr verschiedenen Zeiten verglichen. Dafür muss man wissen, was früher und was später war.',
    sort('Ordne von früh nach spät.', ['Gruppen jagen und sammeln in der Altsteinzeit', 'Erste Bauern legen Felder an', 'Am Nil entsteht ein großes Reich', 'In Athen stimmen die Bürger ab'], 'Vom Jagen über den Ackerbau bis zu Staaten.')],
])

// ───────────────────────── LB4: Wasser, Boden, Ernährung ─────────────────────────

const RESSOURCEN = bank('ressourcen', 'Geschichte der Landwirtschaft', [
  ['herodot-regen', 'Herodot reiste nach eigenen Angaben selbst nach Ägypten. Er verglich die Bewässerung dort mit der Lage in seiner griechischen Heimat.',
    source({ mode: 'text', question: 'Woher kommt das Wasser für die Felder? Ordne die Aussagen zu.', source: ancient('Herodot', 'Historien', -430, 'Historien II,13'), categories: ['Ägypten', 'Griechenland'], segments: [{ text: 'Auch das erzählten mir die Priester:' }, { text: 'Der Fluss muss hoch steigen, damit er das Land überschwemmt.', category: 'Ägypten' }, { text: 'Die Felder der Griechen bewässert dagegen nur der Regen.', category: 'Griechenland' }, { text: 'Bleibt der Regen aus, werden die Griechen hungern.', category: 'Griechenland' }, { text: 'Steigt der Fluss nicht mehr über das Land, werden die Ägypter selbst hungern.', category: 'Ägypten' }], solution: 'Ägypten: Fluss; Griechenland: Regen', explanation: 'Herodot zeigt zwei Arten der Wasserversorgung. Er warnt aber auch, dass die Nilflut einmal ausbleiben könnte.' })],
  ['modellkurve', 'Die Höhe der Nilflut entschied über die Ernte. Zu wenig Wasser brachte Hunger, zu viel zerstörte Dämme und Häuser.',
    bars({ question: 'Ein Modell mit erfundenen Werten: Der Nil steigt in drei Jahren um 5, 8 und 10 Meter. Stelle die Höhen als Säulen dar.', categories: ['Jahr 1', 'Jahr 2', 'Jahr 3'], data: [5, 8, 10], yMax: 12, step: 1, yLabel: 'Meter (Modell)', solution: '5, 8, 10', explanation: 'Im Modell wäre Jahr 1 knapp, Jahr 3 gefährlich hoch.' })],
  ['vorrat', 'Vorratshäuser schützten Getreide vor Nässe und Tieren. Ein Teil der Ernte musste als Saatgut zurückbleiben.',
    enter('Ein Speicher enthält 200 Säcke Getreide. 40 werden für die Aussaat zurückgelegt. Jeden Monat isst das Dorf 20 Säcke. Wie viele Monate reicht der Rest?', ['8', '8 Monate'], '200 − 40 = 160, und 160 : 20 = 8.')],
  ['eupalinos', 'Auf der Insel Samos ließ man im 6. Jahrhundert v. Chr. einen Tunnel durch einen Berg graben. Er ist rund einen Kilometer lang und wurde von zwei Seiten begonnen.',
    mc('Wozu diente der Tunnel des Eupalinos auf Samos?', 'Er leitete frisches Wasser in die Stadt', ['Er führte Schiffe durch den Berg hindurch', 'Er war eine Grabkammer für die Könige', 'Er diente als Speicher für das Getreide'], 'Die Leitung versorgte die Stadt mit Quellwasser.')],
  ['handel-karte', 'Athen konnte seine vielen Menschen nicht aus eigenem Anbau ernähren. Schiffe brachten Getreide von weit her, auch von den Küsten des Schwarzen Meeres.',
    map({ mode: 'route', map: 'mittelmeer', question: 'Ein Schiff lädt Getreide an der Meerenge zum Schwarzen Meer, liefert es in die wichtigste Stadt Attikas und fährt weiter nach Sizilien. Tippe die Häfen der Reihe nach an.', places: ['byzanz', 'athen', 'syrakus', 'massilia', 'kyrene'], route: ['byzanz', 'athen', 'syrakus'], solution: 'Byzanz → Athen → Syrakus', explanation: 'Byzanz lag an der Meerenge zum Schwarzen Meer.' })],
  ['export', 'Ölbäume und Weinstöcke wachsen auch auf steinigen Hängen. Athen bezahlte fehlende Güter mit eigenen Waren.',
    classify('Was führte Athen eher ein, was eher aus?', ['Einfuhr', 'Ausfuhr'], [['Getreide', 0], ['Holz für den Schiffbau', 0], ['Olivenöl', 1], ['Bemalte Tongefäße', 1]], 'Man tauschte Öl und Handwerk gegen Korn und Holz.')],
  ['salz', 'Frische Lebensmittel verdarben in der Wärme schnell, und Kühlschränke gab es nicht. Deshalb bearbeiteten die Menschen viele Speisen, bevor sie sie lagerten.',
    cause('Wie machte man Nahrung haltbar oder nutzbar? Ordne zu.', [['Fisch wird gesalzen', 'Er verdirbt viel langsamer'], ['Trauben werden getrocknet', 'Rosinen halten über den Winter'], ['Oliven werden gepresst', 'Es entsteht Öl für Küche und Lampen']], 'Verarbeitung half, Vorräte anzulegen.', ['Verfahren', 'Ergebnis'])],
  ['oel-weg', 'Die Oliven wurden vom späten Herbst an mit der Hand oder mit Stangen geerntet. Das Öl kam in große Tongefäße.',
    sort('Ordne den Weg vom Baum zum Käufer.', ['Oliven von den Zweigen ernten', 'Früchte zerquetschen und pressen', 'Öl in Tongefäße füllen', 'Gefäße mit dem Schiff verschicken'], 'Ernte, Verarbeitung, Abfüllen und Transport.')],
  ['brunnen', 'Wasser war in vielen Gegenden knapp. Städte legten deshalb verschiedene Anlagen an.',
    match('Ordne die Begriffe rund ums Wasser zu.', [['Zisterne', 'Speicher für Regenwasser'], ['Brunnen', 'Schacht bis zum Grundwasser'], ['Aquädukt', 'Leitung, die Wasser herbeiführt'], ['Deich', 'Wall gegen Hochwasser']], 'Ofen zum Brennen von Ton', 'Jede Anlage löst ein anderes Wasserproblem.')],
  ['boden', 'Getreidefelder brauchen Wasser und Nährstoffe. In Griechenland waren gute Ackerböden knapp.',
    mc('Warum ließen Bauern einen Teil ihrer Felder ein Jahr lang brach liegen?', 'Der Boden sollte sich erholen', ['Der Acker sollte dauerhaft Weide werden', 'Man besaß mehr Ackerland als nötig', 'Das Unkraut sollte sich stark vermehren'], 'Die Brache half, die Fruchtbarkeit zu erhalten.')],
  ['ernaehrung', 'Frisches Fleisch kam meist bei Opferfesten auf den Tisch. Im Alltag aß man viel Getreide, Hülsenfrüchte und Fisch.',
    multi('Was gehörte zur alltäglichen Ernährung vieler Griechen?', ['Brei und Brot aus Gerste oder Weizen', 'Oliven und Olivenöl'], ['Kartoffeln aus dem eigenen Garten', 'Tomaten auf dem Fladenbrot'], 'Kartoffeln und Tomaten kamen erst viel später aus Amerika nach Europa.')],
  ['jahr', 'In Griechenland sind die Sommer heiß und trocken. Regen fällt vor allem im Winterhalbjahr.',
    tl({ mode: 'place', question: 'Ein griechisches Bauernjahr: Lege die Arbeiten auf den Kalender.', axis: { unit: 'date', min: '2001-01-01', max: '2001-12-31', step: 'month' }, events: [{ label: 'Getreideernte', date: '2001-06-01', tolerance: 1 }, { label: 'Weinlese', date: '2001-09-01', tolerance: 1 }, { label: 'Aussaat des Wintergetreides', date: '2001-11-01', tolerance: 1 }], solution: 'Getreide im Juni, Wein im Frühherbst, Saat im Herbst', explanation: 'Gesät wird zum Winterregen, geerntet vor der größten Sommerhitze.' })],
  ['gueter', 'Eine Ressource ist etwas, das Menschen zum Leben oder Arbeiten brauchen. Manche davon wachsen nach, andere werden beim Verbrauch immer weniger.',
    classify('Wächst die Ressource nach oder nicht? Ordne zu.', ['Wächst nach', 'Wächst nicht nach'], [['Getreide', 0], ['Holz aus dem Wald', 0], ['Silbererz aus dem Berg', 1], ['Marmor aus dem Steinbruch', 1]], 'Pflanzen wachsen wieder, Erz und Stein nicht.')],
  ['attika', 'Attika ist die Landschaft rund um Athen. Manche Rohstoffe gab es dort reichlich, andere kaum.',
    classify('Aus Attika selbst oder von außen eingeführt?', ['Aus Attika', 'Eingeführt'], [['Silber aus den Gruben von Laurion', 0], ['Marmor vom Berg Pentelikon', 0], ['Gute lange Stämme für den Schiffbau', 1], ['Große Mengen Getreide', 1]], 'Was fehlte, musste durch Handel beschafft werden.')],
  ['wasserwege', 'Ohne sauberes Wasser konnte keine Stadt bestehen. Die Sommer in Griechenland sind trocken.',
    multi('Wie konnten sich Menschen in der Antike mit Wasser versorgen?', ['Regenwasser in Speichern sammeln', 'Brunnen bis zum Grundwasser graben'], ['Das salzige Meerwasser einfach trinken', 'Allein auf Regen im Hochsommer warten'], 'Zisternen, Brunnen und Leitungen waren wichtige Lösungen.')],
])

// ───────────────────────── LB4: Rodung und Nutzung ─────────────────────────

const LANDSCHAFT = bank('landschaft', 'Entwaldung', [
  ['holzbedarf', 'Holz war in der Antike fast überall nötig. Es diente zum Bauen, Heizen und zur Herstellung von Metall.',
    match('Wofür wurde Holz gebraucht?', [['Flotte', 'Rümpfe und Ruder der Schiffe'], ['Metallhütte', 'Holzkohle für die Schmelzöfen'], ['Töpferei', 'Brennstoff für den Brennofen'], ['Tempelbau', 'Balken für das Dach']], 'Mauersteine aus Marmor', 'Viele Gewerbe verbrauchten Holz.')],
  ['laurion', 'Bei Athen lagen die Silbergruben von Laurion. Um aus Erz Metall zu gewinnen, braucht man große Hitze.',
    cause('Silber und Wald: Was folgt woraus?', [['Athen will mehr Silber gewinnen', 'Die Öfen verbrauchen mehr Holzkohle'], ['Viel Holzkohle wird gebraucht', 'Mehr Bäume werden gefällt'], ['Die Wälder in der Nähe schwinden', 'Holz muss von weiter her kommen']], 'Ein Bedarf zieht weitere Folgen nach sich.')],
  ['ziegen', 'In den Bergen Griechenlands hielten viele Familien Kleinvieh. Es lieferte Milch, Fleisch, Wolle und Felle.',
    mc('Was kann verhindern, dass auf einer gerodeten Fläche wieder Wald wächst?', 'Weidetiere fressen die jungen Bäume ab', ['Der Regen bleibt dort für immer ganz aus', 'Auf Bergen können gar keine Bäume wachsen', 'Der Boden wird durch das Fällen zu fruchtbar'], 'Werden Triebe ständig abgefressen, kommt kein Wald hoch. Viele Bäume treiben aber wieder aus; wie groß die Schäden in der Antike waren, ist umstritten.')],
  ['kette', 'Ein Eingriff in die Natur kann eine Kette auslösen. Die Folgen zeigen sich manchmal erst nach vielen Jahren.',
    sort('Ordne die Kette am Hang.', ['Bäume werden gefällt', 'Wurzeln halten den Boden nicht mehr', 'Starker Regen spült Erde ab', 'Die Erde lagert sich unten im Tal ab'], 'So können unten Häfen verlanden, während oben Fels sichtbar wird.')],
  ['milet', 'Flüsse tragen abgeschwemmte Erde ins Meer. Wo sie sich ablagert, können im Lauf von Jahrhunderten ganze Buchten verlanden.',
    map({ mode: 'select', map: 'griechenland', names: true, question: 'Der Hafen einer Stadt in Kleinasien füllte sich mit Erde, die der Fluss Mäander brachte. Tippe die Stadt an.', places: ['milet', 'athen', 'sparta', 'delphi', 'knossos'], targets: ['milet'], solution: 'Milet', explanation: 'Milet liegt an der Westküste Kleinasiens.' })],
  ['schutz', 'Menschen haben Landschaften nicht nur geschädigt. Sie haben sie auch umgebaut, um sie dauerhaft zu nutzen.',
    classify('Schützt die Maßnahme den Boden oder gefährdet sie ihn?', ['Schützt eher', 'Gefährdet eher'], [['Mauern aus Stein stützen Ackerstufen', 0], ['Am steilen Hang bleiben Bäume stehen', 0], ['Ein ganzer Hang wird kahl geschlagen', 1], ['Große Herden weiden alles Grün ab', 1]], 'Wurzeln und Mauern halten die Erde.')],
  ['schiffe', 'Athens Flotte zählte zeitweise rund 200 Kriegsschiffe. Für sie brauchte man lange, gerade Stämme.',
    source({ mode: 'evidence', question: 'Welche Stellen zeigen, dass Athen auf Holz von außen angewiesen war?', statement: 'Diese Stellen zeigen die Abhängigkeit von fremdem Holz.', source: example('Ein Schiffbauer berichtet'), segments: [{ text: 'Ich baue Ruderschiffe am Hafen.' }, { text: 'Die langen Stämme kommen mit Frachtern aus dem Norden.', evidence: true }, { text: 'Heute ist es sehr windig.' }, { text: 'In unseren Bergen finde ich keine so großen Bäume mehr.', evidence: true }, { text: 'Die Ruder streiche ich mit Pech.' }], solution: 'Stämme aus dem Norden; keine großen Bäume in der Nähe', explanation: 'Der Holzbedarf machte Athen von Lieferungen abhängig.' })],
  ['rechnen', 'Eine Verlandung geschieht sehr langsam. Ein Menschenleben reicht kaum, um die ganze Veränderung zu bemerken.',
    enter('Eine Küste rückt in einem Modell jedes Jahr um 5 Meter vor. Um wie viele Meter rückt sie in 100 Jahren vor?', ['500', '500 m', '500 Meter'], '100 × 5 m = 500 m.')],
  ['versuch', 'Ein einfaches Experiment zeigt die Wirkung von Pflanzen. Man gießt Wasser auf schräge Kisten mit Erde.',
    bars({ question: 'Ein Versuch (Beispielwerte): Vom bewachsenen Hang werden 10 g Erde abgespült, vom Acker 30 g, vom kahlen Hang 60 g. Stelle die Werte als Säulen dar.', categories: ['Bewachsen', 'Acker', 'Kahl'], data: [10, 30, 60], yMax: 70, step: 10, yLabel: 'Erde in g', solution: '10, 30, 60', explanation: 'Je weniger Bewuchs, desto mehr Erde wird fortgespült.' })],
  ['spur', 'Heutige Bodenforscher bohren Proben aus Tälern. So schauen sie in die Vergangenheit einer Landschaft.',
    mc('Wie können Forschende heute prüfen, ob früher viel Boden abgespült wurde?', 'Sie untersuchen die Erdschichten in den Tälern', ['Sie fragen heutige Bauern nach ihrer Ernte', 'Sie zählen die Bäume, die heute dort stehen', 'Sie messen die Länge alter Tempelsäulen'], 'Abgelagerte Schichten sind ein natürliches Archiv.')],
  ['wandel', 'Nutzung verändert das Aussehen einer Gegend. Aus Wald können Felder, Weiden oder Buschland werden.',
    classify('Vor oder nach der Rodung?', ['Vor der Rodung', 'Nach der Rodung'], [['Dichtes Blätterdach am Hang', 0], ['Waldtiere finden viele Verstecke', 0], ['Getreide wächst in Reihen', 1], ['Regenwasser schießt in Rinnen ab', 1]], 'Rodung brachte Ackerland, veränderte aber den Wasserabfluss.')],
  ['gruende', 'Bauern rodeten nicht aus Mutwillen. Wer den Eingriff beurteilt, sollte auch die Not und die Ziele der Menschen kennen.',
    multi('Welche Gründe hatten Menschen in der Antike für das Roden von Wäldern?', ['Sie brauchten mehr Land für Nahrung', 'Sie brauchten Holz zum Bauen und Heizen'], ['Sie wollten die Häfen im Tal verlanden lassen', 'Sie wollten weniger Regenwasser im Tal haben'], 'Hinter Eingriffen standen Bedürfnisse, die man beim Urteil mitbedenkt.')],
  ['regel', 'Plätze für Häuser, Felder und Weiden waren begrenzt. Eingriffe an einer Stelle hatten oft Folgen an anderer.',
    source({ mode: 'text', question: 'Zwei Nachbarn streiten: Wer nennt Vorteile der Rodung, wer Nachteile?', source: example('Streit am Dorfrand'), categories: ['Vorteil', 'Nachteil'], segments: [{ text: 'Dann haben wir mehr Platz für Getreide.', category: 'Vorteil' }, { text: 'Beim nächsten Regen rutscht mir die Erde ins Haus.', category: 'Nachteil' }, { text: 'Guten Morgen übrigens.' }, { text: 'Das Holz wärmt uns im Winter.', category: 'Vorteil' }, { text: 'Die Quelle unten wird schlammig.', category: 'Nachteil' }], solution: 'Vorteile: Getreide, Brennholz; Nachteile: Erdrutsch, Schlamm', explanation: 'Ein Eingriff kann dem einen nützen und dem anderen schaden.' })],
  ['holzweg', 'In Attika wuchs zu wenig gutes Bauholz. Ein wichtiger Lieferant war Makedonien im Norden.',
    sort('Ordne den Weg vom Baum zum Kriegsschiff.', ['Holzfäller schlagen Stämme in Makedonien', 'Lastschiffe bringen das Holz nach Athen', 'Handwerker bauen daraus ein Ruderschiff', 'Das neue Schiff sticht in See'], 'Ein Eingriff in fernen Wäldern diente der Flotte Athens.')],
  ['lebensdauer', 'Athens Stärke zur See beruhte auf Ruderschiffen aus Holz. Ein solches Schiff hielt vielleicht rund zwanzig Jahre.',
    mc('Was folgte für den Holzbedarf aus der begrenzten Lebensdauer der Schiffe?', 'Man brauchte immer wieder neues Holz', ['Man brauchte nach dem ersten Bau nie mehr Holz', 'Man brauchte Holz nur noch zum Heizen', 'Die Flotte wurde mit den Jahren immer haltbarer'], 'Eine Flotte ist eine dauernde Belastung für die Wälder.')],
])

// ───────────────────────── Wahlbereich: Alexander „der Große“? ─────────────────────────

const ALEXANDER = bank('alexander', 'Alexander der Große', [
  ['zug', 'Alexander brach 334 v. Chr. von Europa nach Asien auf. Sein Heer legte viele tausend Kilometer zurück.',
    map({ mode: 'route', map: 'vorderasien', question: 'In welcher Reihenfolge erreichte Alexander diese vier Orte: Alexandria in Ägypten, Babylon, Issos und Persepolis? Tippe sie der Reihe nach an.', places: ['issos', 'alexandria', 'babylon', 'persepolis', 'jerusalem', 'troja'], route: ['issos', 'alexandria', 'babylon', 'persepolis'], solution: 'Issos → Alexandria → Babylon → Persepolis', explanation: 'Nach Issos zog er zuerst nach Ägypten und erst dann ins Innere des Perserreichs.' })],
  ['jahre', 'Alexander stammte aus Makedonien, einem Königreich nördlich von Griechenland. Als König führte er sein Heer auf einem langen Feldzug weit nach Asien.',
    tl({ mode: 'place', question: 'Lege die Ereignisse aus Alexanders Leben auf den Zeitstrahl.', axis: { min: -360, max: -316, step: 1, tickStep: 10 }, events: [{ label: 'Alexander wird geboren', year: -356, tolerance: 2 }, { label: 'Er wird König von Makedonien', year: -336, tolerance: 2 }, { label: 'Er stirbt in Babylon', year: -323, tolerance: 2 }], solution: '356, 336, 323 v. Chr.', explanation: 'Er wurde nur 32 Jahre alt.' })],
  ['leistung-gewalt', 'Alexander gründete Städte und besiegte ein Weltreich. Er ließ aber auch Städte zerstören und viele Menschen töten oder versklaven.',
    classify('Was spricht für, was gegen den Beinamen „der Große“?', ['Spricht für den Beinamen', 'Spricht dagegen'], [['Er gründete neue Städte', 0], ['Er besiegte das riesige Perserreich', 0], ['Er ließ die Stadt Theben zerstören', 1], ['Nach der Eroberung von Tyros wurden viele versklavt', 1]], 'Beim Urteil zählt auch, was die Betroffenen erlitten.')],
  ['urteil', 'Den Beinamen „der Große“ gaben ihm spätere Zeiten. Ob er passt, hängt davon ab, woran man Größe misst.',
    source({ mode: 'text', question: 'Sachurteil oder Werturteil? Ordne die Aussagen ein.', source: example('Stimmen aus einer Klassendebatte'), categories: ['Sachurteil', 'Werturteil'], segments: [{ text: 'Alexander eroberte Ägypten.', category: 'Sachurteil' }, { text: 'Seine Kriege waren grausam und falsch.', category: 'Werturteil' }, { text: 'Jetzt bin ich dran.' }, { text: 'Er starb in Babylon.', category: 'Sachurteil' }, { text: 'Ich finde, er verdient Bewunderung.', category: 'Werturteil' }], solution: 'Sach: Ägypten, Babylon; Wert: grausam, Bewunderung', explanation: 'Sachurteile kann man an Quellen prüfen, Werturteile muss man begründen.' })],
  ['heer', 'Nach vielen Jahren Krieg waren die Soldaten erschöpft. Am Fluss Hyphasis in Indien kam es zu einer Entscheidung.',
    mc('Warum kehrte Alexander in Indien um?', 'Sein Heer wollte nicht mehr weiterziehen', ['Er hatte das Ende der Erde erreicht', 'Der Perserkönig hatte ihn dort besiegt', 'Die Athener riefen ihn als König zurück'], 'Die Soldaten setzten die Umkehr durch.')],
  ['herrschaft', 'Alexander trat in Persien wie ein persischer Herrscher auf. Viele Makedonen ärgerten sich darüber.',
    cause('Alexanders Herrschaft: Was folgt woraus?', [['Er übernimmt persische Hofsitten', 'Alte Gefährten werden misstrauisch'], ['Er gibt Persern hohe Posten im Heer', 'Makedonen fürchten um ihren Rang'], ['Er hinterlässt keinen regierungsfähigen Erben', 'Seine Feldherren kämpfen um die Macht']], 'Eroberung brachte neue Fragen der Herrschaft.', ['Handlung', 'Folge'])],
  ['kleitos', 'Bei einem Gelage 328 v. Chr. kam es zum Streit mit dem Feldherrn Kleitos. Dieser hatte dem König einst das Leben gerettet.',
    mc('Was geschah beim Streit mit Kleitos?', 'Alexander tötete ihn im Zorn selbst', ['Alexander machte ihn zu seinem Erben', 'Kleitos vertrieb den König aus Asien', 'Beide gründeten gemeinsam eine Stadt'], 'Die Tat wirft ein Licht auf Alexanders Umgang mit Kritik.')],
  ['stationen', 'Der Feldzug begann an der Küste Kleinasiens. Von dort führte er nach Süden, Osten und bis nach Indien.',
    sort('Ordne die Ereignisse des Feldzugs.', ['Sieg am Fluss Granikos', 'Belagerung der Inselstadt Tyros', 'Brand der Königspaläste in Persepolis', 'Umkehr des Heeres in Indien'], 'Granikos 334, Tyros 332, Persepolis 330, Umkehr 326 v. Chr.')],
  ['betroffene', 'Die meisten Berichte schildern den Krieg aus Sicht der Sieger. Die Stimmen der Besiegten fehlen oft.',
    multi('Aus wessen Sicht sollte man Alexanders Feldzug ebenfalls betrachten?', ['Bewohner eroberter Städte', 'Familien gefallener Soldaten'], ['Könige, die viele Jahrhunderte später lebten', 'Bauern in Gegenden, die er nie erreichte'], 'Ein faires Urteil fragt nach allen Betroffenen.')],
  ['susa', 'In Susa fand 324 v. Chr. eine große Massenhochzeit statt. Alexander und rund 80 seiner Gefährten heirateten vornehme Frauen aus Persien, und viele Soldaten mit Frauen aus Asien bekamen Geschenke.',
    mc('Welches Ziel verfolgte Alexander vermutlich mit der Hochzeit von Susa?', 'Makedonen und Perser sollten enger verbunden werden', ['Die Perserinnen sollten das Heer anführen', 'Die Makedonen sollten sofort heimkehren', 'Die Griechen sollten ihre Sprache aufgeben'], 'Ob die Frauen gefragt wurden, berichten die Quellen nicht.')],
  ['begriffe', 'Nach Alexanders Tod entstanden mehrere Reiche. Dort mischte sich Griechisches mit Einheimischem.',
    match('Ordne die Begriffe zu.', [['Makedonien', 'Heimat Alexanders'], ['Dareios III.', 'Perserkönig und Gegner'], ['Diadochen', 'Nachfolger, die um das Reich kämpften'], ['Hellenismus', 'Zeit der weit verbreiteten griechischen Kultur']], 'Erster Kaiser von Rom', 'Die vier Begriffe gehören zur Alexanderzeit und ihren Folgen.')],
  ['dauer', 'Die Kriegszüge in Asien dauerten viele Jahre. Alexander sah seine Heimat nicht wieder.',
    enter('Alexander brach 334 v. Chr. auf und starb 323 v. Chr. Wie viele Jahre liegen dazwischen (nur die Zahl)?', ['11', '11 Jahre'], '334 − 323 = 11 Jahre.')],
  ['dareios', 'Der Perserkönig floh bei Issos vom Schlachtfeld. Seine Mutter, seine Frau und seine Kinder gerieten in Gefangenschaft.',
    classify('Wie verhielt sich Alexander gegenüber den Besiegten? Ordne zu.', ['Schonung', 'Härte'], [['Er behandelt die Familie des Dareios mit Respekt', 0], ['Er zerstört die Stadt Theben', 1], ['Er versklavt viele Menschen aus Tyros', 1]], 'Alexander handelte je nach Lage mild oder sehr hart.')],
  ['dareios-ende', 'Nach zwei verlorenen großen Schlachten floh der Perserkönig nach Osten. Seine eigenen Leute wandten sich gegen ihn.',
    sort('Ordne das Schicksal des Dareios III.', ['Er flieht bei Issos vom Schlachtfeld', 'Er verliert die Schlacht bei Gaugamela', 'Er wird vom Satrapen Bessos gefangen und ermordet', 'Alexander lässt ihn ehrenvoll bestatten'], 'Alexander stellte sich damit auch als rechtmäßiger Nachfolger dar.')],
  ['personen', 'Um Alexander herum begegnen dir immer wieder dieselben Namen. Manche waren Freunde, andere Gegner.',
    match('Wer war das?', [['Bukephalos', 'Alexanders Pferd'], ['Kleitos', 'Gefährte, den Alexander im Streit tötete'], ['Bessos', 'Mörder des Perserkönigs'], ['Aristobulos', 'Begleiter, der über den Feldzug schrieb']], 'Gründer der Olympischen Spiele', 'Alle vier gehören zur Geschichte Alexanders.')],
  ['todesort', 'Alexander plante noch weitere Züge. Doch im Juni 323 v. Chr. erkrankte er schwer und starb.',
    enter('In welcher Stadt am Euphrat starb Alexander?', ['Babylon', 'in Babylon'], 'Alexander starb in Babylon.')],
])

// ───────────────────────── Wahlbereich: Alexandria ─────────────────────────

const ALEXANDRIA = bank('alexandria', 'Alexandria', [
  ['lage', 'Alexandria lag am westlichen Rand des Nildeltas. Ein Damm namens Heptastadion führte zur Insel Pharos.',
    cause('Was brachte die Lage der Stadt? Ordne zu.', [['Die Küste am Mittelmeer', 'Fernhandel mit vielen Ländern'], ['Die Nähe zum Nil', 'Waren aus dem Inneren Ägyptens kommen an'], ['Der Damm zur Insel', 'Der Haupthafen ist besser abgegrenzt']], 'Meer, Fluss und Bauwerke machten den Ort günstig.', ['Lage', 'Vorteil'])],
  ['karte', 'Der Ort für die neue Stadt war gut gewählt. Alexander gab ihr seinen eigenen Namen.',
    map({ mode: 'select', map: 'mittelmeer', question: 'Tippe Alexandria auf der Karte an.', places: ['alexandria', 'kyrene', 'karthago', 'athen', 'byzanz'], targets: ['alexandria'], solution: 'Alexandria', explanation: 'Alexandria liegt am westlichen Rand des Nildeltas.' })],
  ['gelehrte', 'Die Könige bezahlten Gelehrte, damit sie in ihrer Stadt forschten. Dort entstanden Werke, die noch lange genutzt wurden.',
    match('Wer beschäftigte sich womit?', [['Eratosthenes', 'Berechnete den Umfang der Erde'], ['Euklid', 'Schrieb ein großes Lehrbuch der Geometrie'], ['Herophilos', 'Untersuchte den Bau des menschlichen Körpers']], 'Schrieb die Geschichte der Perserkriege', 'Mathematik, Erdkunde und Medizin blühten.')],
  ['strabon', 'Der Geograf Strabon lebte um Christi Geburt einige Zeit in Alexandria. Er beschrieb die Stadt aus eigener Anschauung.',
    source({ mode: 'evidence', question: 'Welche Stelle zeigt, dass die Gelehrten eine Gemeinschaft bildeten?', statement: 'Diese Stelle zeigt gemeinsames Leben der Forscher.', source: ancient('Strabon', 'Geographika', 20, 'Buch 17'), segments: [{ text: 'Zu den königlichen Bauten gehört auch das Museion.' }, { text: 'Es hat eine Wandelhalle und eine Halle mit Sitzen.' }, { text: 'In einem großen Haus essen die Gelehrten an einem gemeinsamen Tisch.', evidence: true }], solution: 'Der gemeinsame Tisch', explanation: 'Das Museion war ein Ort zum Forschen und Zusammenleben.' })],
  ['buecher', 'Die große Bibliothek sammelte Schriften auf Papyrusrollen. Es wird erzählt, dass man sogar Rollen von Schiffen im Hafen abschreiben ließ.',
    sort('Ordne den Weg eines Buches in die Bibliothek (nach der Erzählung).', ['Ein Schiff läuft im Hafen ein', 'Beamte finden eine Schriftrolle an Bord', 'Schreiber fertigen eine Abschrift an', 'Der Besitzer erhält die Abschrift zurück'], 'Die Bibliothek behielt nach der Erzählung das alte Stück.')],
  ['kulturen', 'In Alexandria lebten Ägypter, Griechen, Juden und viele andere. Die Gruppen wohnten teils in eigenen Vierteln.',
    classify('Austausch der Kulturen oder Ungleichheit? Ordne zu.', ['Austausch', 'Trennung oder Ungleichheit'], [['Jüdische Schriften werden ins Griechische übersetzt', 0], ['Der Gott Serapis verbindet Griechisches und Ägyptisches', 0], ['Griechen gelangen viel leichter in hohe Ämter', 1], ['Für Griechen und Ägypter gelten verschiedene Gerichte', 1]], 'Die Stadt war Treffpunkt, aber nicht alle waren gleichgestellt.')],
  ['pharao', 'Die Könige aus dem Haus der Ptolemäer stammten aus Makedonien. Sie ließen sich zugleich wie ägyptische Pharaonen darstellen.',
    mc('Warum zeigten sich die neuen Könige auch als Pharaonen?', 'Die Ägypter sollten ihre Herrschaft anerkennen', ['Die Athener sollten ihnen Steuern erlassen', 'Die Römer sollten sie zu Kaisern wählen', 'Die Könige wollten selbst Bauern werden'], 'Herrscher nutzten die Bilder der Beherrschten.')],
  ['spaziergang', 'Alexandria war eine der größten Städte der Antike. Besucher kamen aus dem gesamten Mittelmeerraum.',
    source({ mode: 'text', question: 'Ein erfundener Spaziergang durch die Stadt: Was gehört zum Handel, was zur Wissenschaft?', source: example('Ein Reisender in Alexandria'), categories: ['Handel', 'Wissenschaft'], segments: [{ text: 'Am Kai werden Säcke mit Getreide verladen.', category: 'Handel' }, { text: 'Ein Gelehrter vergleicht zwei Abschriften.', category: 'Wissenschaft' }, { text: 'Mir ist sehr heiß.' }, { text: 'Kaufleute bieten Gewürze an.', category: 'Handel' }, { text: 'Im Garten streitet man über die Sterne.', category: 'Wissenschaft' }], solution: 'Handel: Getreide, Gewürze; Wissenschaft: Abschriften, Sterne', explanation: 'Reichtum aus dem Handel half, Forschung zu bezahlen.' })],
  ['zeit', 'Die Stadt wurde unter den Nachfolgern Alexanders zur Hauptstadt Ägyptens. Rund drei Jahrhunderte später übernahm Rom die Macht.',
    tl({ mode: 'span', question: 'Markiere die Herrschaft der Ptolemäer in Ägypten: etwa 320 bis 30 v. Chr.', axis: { min: -500, max: 100, step: 10, tickStep: 100 }, from: -320, to: -30, tolerance: 2, solution: 'etwa 320 bis 30 v. Chr.', explanation: 'Mit dem Tod der Königin Kleopatra endete die Herrschaft.' })],
  ['uebersetzung', 'Viele Juden in Alexandria sprachen im Alltag Griechisch. Ihre heiligen Schriften waren auf Hebräisch verfasst.',
    enter('Wie heißt die griechische Übersetzung der hebräischen Bibel, die in Alexandria begann?', ['Septuaginta', 'die Septuaginta'], 'Der Name bedeutet „Siebzig“, weil nach der Legende etwa siebzig Gelehrte daran arbeiteten.')],
  ['gruende', 'Eine Stadt wächst, wenn Waren, Geld und Menschen zusammenkommen. In Alexandria half der König kräftig nach.',
    cause('Warum wurde die Stadt so bedeutend?', [['Gut geschützte Häfen', 'Viele Handelsschiffe legen an'], ['Der König bezahlt Forschende', 'Gelehrte ziehen aus fernen Orten zu'], ['Zugewanderte aus vielen Ländern', 'Sprachen und Religionen treffen aufeinander']], 'Lage, Geld und Zuwanderung wirkten zusammen.')],
  ['heute', 'Vom antiken Alexandria ist über der Erde wenig erhalten. Teile liegen unter der heutigen Stadt oder im Meer.',
    multi('Wie gewinnt man heute Wissen über das alte Alexandria?', ['Taucher untersuchen Steine im Hafen', 'Forschende lesen antike Beschreibungen'], ['Man schließt allein von heutigen Häusern auf die alten', 'Man liest nur Reiseführer aus unserer Zeit'], 'Unterwasserfunde und Texte ergänzen sich.')],
  ['namen', 'Die Bauten Alexandrias waren weit berühmt. Seeleute und Gelehrte kannten ihre Namen.',
    match('Was ist was? Ordne zu.', [['Pharos', 'Leuchtturm vor der Stadt'], ['Museion', 'Forschungsstätte der Gelehrten'], ['Heptastadion', 'Damm zur Insel'], ['Serapis', 'Gott mit griechischen und ägyptischen Zügen']], 'Stadion der ersten Olympischen Spiele', 'Alle vier gehören zum antiken Alexandria.')],
  ['plan', 'Alexandria wurde nicht langsam zum Dorf und dann zur Stadt. Man legte es von Anfang an als große Stadt an.',
    source({ mode: 'evidence', question: 'Welche Stellen zeigen, dass die Straßen planvoll angelegt waren?', statement: 'Diese Stellen beschreiben eine geplante Anlage.', source: ancient('Strabon', 'Geographika', 20, 'Buch 17'), segments: [{ text: 'Die Stadt hat eine günstige Lage am Meer.' }, { text: 'Sie ist ganz von Straßen für Reiter und Wagen durchzogen.', evidence: true }, { text: 'Zwei sehr breite Straßen schneiden sich im rechten Winkel.', evidence: true }, { text: 'Auch die Heiligtümer sind sehr schön.' }], solution: 'Straßennetz und rechter Winkel', explanation: 'Ein regelmäßiges Netz entsteht durch Planung.' })],
  ['pharos-zeit', 'Der große Leuchtturm stand auf der Insel vor der Stadt. Er zählte zu den sieben Weltwundern der Antike.',
    tl({ mode: 'place', question: 'Lege die Stationen aus der Geschichte Alexandrias auf den Zeitstrahl.', axis: { min: -500, max: 1500, step: 10, tickStep: 500 }, events: [{ label: 'Alexandria wird gegründet', year: -330, tolerance: 40 }, { label: 'Kleopatra stirbt', year: -30, tolerance: 40 }, { label: 'Erdbeben zerstören den Leuchtturm', year: 1310, tolerance: 60 }], solution: '331 v. Chr., 30 v. Chr., 14. Jahrhundert', explanation: 'Der Turm überdauerte die Königszeit um viele Jahrhunderte.' })],
  ['katalog', 'In der großen Bibliothek lagen sehr viele Schriftrollen. Ohne Ordnung hätte niemand etwas wiedergefunden.',
    mc('Was leistete der Gelehrte Kallimachos mit seinem großen Verzeichnis?', 'Er ordnete Autoren und ihre Werke', ['Er berechnete den Umfang der Erde', 'Er schrieb ein Lehrbuch der Geometrie', 'Er übersetzte die Bibel ins Griechische'], 'Sein Verzeichnis gilt oft als der erste Bibliothekskatalog.')],
])

// ───────────────────────── Wahlbereich: Geschichten und Geschichte um Alexander ─────────────────────────

const GESCHICHTEN = bank('geschichten', 'Alexanderroman', [
  ['bukephalos', 'Plutarch erzählt, wie der junge Alexander das wilde Pferd Bukephalos zähmte. Plutarch schrieb mehr als 400 Jahre nach diesem Ereignis.',
    sort('Ordne die Erzählung vom Pferd, wie Plutarch sie berichtet.', ['Niemand kann das Pferd reiten', 'Alexander bietet eine Wette an', 'Er dreht das Pferd zur Sonne, weil es seinen Schatten fürchtet', 'Er reitet es, und der Vater ist stolz'], 'Die Geschichte soll zeigen, wie klug schon der Junge war.')],
  ['knoten', 'Ein Knoten in der Stadt Gordion galt als unlösbar. Wer ihn löste, sollte Herrscher über die Welt werden, so hieß es.',
    source({ mode: 'text', question: 'Zwei Versionen vom Knoten: Was gehört zur Schwert-Version, was zur Pflock-Version?', source: ancient('Plutarch', 'Alexander', 110, 'Alexander 18'), categories: ['Schwert', 'Pflock'], segments: [{ text: 'In Gordion zeigte man Alexander einen Wagen mit einem berühmten Knoten.' }, { text: 'Die meisten sagen, er habe ihn mit dem Schwert durchgehauen.', category: 'Schwert' }, { text: 'Aristobulos aber sagt, er habe den Pflock aus der Deichsel gezogen', category: 'Pflock' }, { text: 'und so das Joch ganz einfach abgelöst.', category: 'Pflock' },], solution: 'Schwert: durchgehauen; Pflock: herausgezogen, Joch gelöst', explanation: 'Plutarch nennt beide Fassungen. Welche stimmt, ist offen.' })],
  ['diogenes', 'Eine berühmte Anekdote erzählt vom Treffen mit dem Philosophen Diogenes, der sehr einfach lebte. Ob es wirklich so stattfand, ist unsicher.',
    mc('Alexander fragt, was er für Diogenes tun könne. Was antwortet dieser nach der Erzählung?', 'Geh mir ein wenig aus der Sonne', ['Schenk mir ein Haus in Athen', 'Mach mich zum Feldherrn im Heer', 'Gib mir Gold für meine Schüler'], 'Die Anekdote stellt Bescheidenheit gegen Macht.')],
  ['mosaik-zeit', 'Das Alexandermosaik aus Pompeji zeigt eine Schlacht gegen den Perserkönig, meist als Schlacht bei Issos gedeutet. Es besteht aus sehr vielen kleinen Steinchen.',
    tl({ mode: 'place', question: 'Vom Ereignis zum Bild: Lege die Stationen auf den Zeitstrahl.', axis: { min: -400, max: 2100, step: 10, tickStep: 500 }, events: [{ label: 'Schlacht Alexanders bei Issos', year: -330, tolerance: 50 }, { label: 'Das Mosaik wird in Pompeji gelegt', year: -120, tolerance: 60 }, { label: 'Ausgräber entdecken das Mosaik', year: 1830, tolerance: 80 }], solution: '333 v. Chr., 2. Jh. v. Chr., 1831', explanation: 'Das Bild entstand rund 200 Jahre nach der Schlacht.' })],
  ['mosaik-bild', 'Das Mosaik geht vermutlich auf ein verlorenes griechisches Gemälde zurück. Der Künstler wählte aus, wie er den König zeigt.',
    source({ mode: 'image', question: 'Ein Ausschnitt aus dem Alexandermosaik. Ordne den Bildstellen ihre Deutung zu.', source: { author: 'unbekannt', title: 'Alexandermosaik aus Pompeji (Ausschnitt)', year: '2. Jh. v. Chr.', reference: 'Archäologisches Nationalmuseum Neapel', kind: 'original' },
      image: { src: '/history/ge-k5b-alexandermosaik.jpg', alt: 'Mosaik mit einem jungen Reiter in Rüstung auf einem braunen Pferd, dahinter ein weiterer Kopf; Teile fehlen', attribution: 'Wikimedia Commons, gemeinfrei', width: 960, height: 576 },
      points: [{ x: 32, y: 13, meaning: 'Kämpft ohne Helm: wirkt furchtlos' }, { x: 37, y: 66, meaning: 'Schreckgesicht am Panzer als Schutzzeichen' }, { x: 61, y: 56, meaning: 'Sein Pferd stürmt nach vorn' }, { x: 19, y: 16, meaning: 'Behelmter Mitkämpfer' }], distractors: ['Der fliehende Perserkönig'],
      solution: 'Kopf: furchtlos; Brust: Schutzzeichen; rechts: Pferd; links oben: Mitkämpfer', explanation: 'Das Bild zeigt Alexander als mutigen Anführer. Es ist eine Deutung, kein Foto.' })],
  ['ueberlieferung', 'Von den Berichten aus Alexanders eigener Zeit ist fast nichts erhalten. Spätere Autoren haben aus ihnen geschöpft.',
    classify('Überlieferung zu Alexander dem Großen: Wann entstand sie jeweils?', ['Zu Alexanders Zeitgenossen (verloren)', 'Jahrhunderte später (erhalten)', 'Im Mittelalter'], [['Die Aufzeichnungen des Begleiters Aristobulos', 0], ['Das Geschichtswerk Arrians', 1], ['Die Lebensbeschreibung Plutarchs', 1], ['Buchmalerei: Alexander taucht in einer Glocke ins Meer', 2]], 'Je später, desto mehr konnte ausgeschmückt werden.')],
  ['plutarch', 'Plutarch stellte berühmte Griechen und Römer paarweise gegenüber. Ihn interessierte vor allem der Charakter.',
    source({ mode: 'evidence', question: 'Welche Stellen zeigen, dass Plutarch kein vollständiges Geschichtswerk schreiben will?', statement: 'Diese Stellen nennen Plutarchs Absicht.', source: ancient('Plutarch', 'Alexander', 110, 'Alexander 1'), segments: [{ text: 'Ich will über Alexander und Caesar berichten.' }, { text: 'Ihre Taten sind sehr zahlreich.' }, { text: 'Man möge mir Kürzungen nicht vorwerfen.', evidence: true }, { text: 'Denn ich schreibe nicht Geschichte, sondern Lebensbilder.', evidence: true }], solution: 'Bitte um Nachsicht bei Kürzungen; Lebensbilder statt Geschichte', explanation: 'Wer den Charakter zeigen will, wählt auch kleine Anekdoten.' })],
  ['schluessel', 'Von Alexander gibt es sehr verschiedene Erzählungen. Ein Bestimmungsschlüssel hilft, sie Schritt für Schritt zu ordnen.',
    idkey({ question: 'Bestimme die Art der Überlieferung.', specimen: 'legende',
      couplets: [
        { id: '1', feature: 'Form', a: { text: 'Es ist ein Bild', value: 'Bild', taxon: 'bild' }, b: { text: 'Es ist ein Text', value: 'Text', goto: '2' } },
        { id: '2', feature: 'Inhalt', a: { text: 'Es geschehen Wunder oder Unmögliches', value: 'Wunder', taxon: 'legende' }, b: { text: 'Es ist grundsätzlich möglich', value: 'möglich', goto: '3' } },
        { id: '3', feature: 'Belege', a: { text: 'Der Autor nennt seine Gewährsleute', value: 'genannt', taxon: 'bericht' }, b: { text: 'Niemand wird als Quelle genannt', value: 'ungenannt', taxon: 'anekdote' } },
      ],
      taxa: [
        { id: 'legende', label: 'Legende', description: 'Ein erfundener Beispieltext: „Alexander spannte Riesenvögel vor einen Korb und flog bis zu den Sternen.“', traits: { Form: 'Text', Inhalt: 'Wunder' } },
        { id: 'bild', label: 'Bildquelle' }, { id: 'bericht', label: 'Bericht mit Belegen' }, { id: 'anekdote', label: 'Anekdote ohne Beleg' },
      ],
      solution: 'Weg 1b → 2a: Legende', explanation: 'Ein Flug zu den Sternen ist unmöglich, der Text ist eine Legende.' })],
  ['arrian-wahl', 'Arrian schrieb im 2. Jahrhundert n. Chr. eine Geschichte von Alexanders Feldzug. Zu Beginn seines Werks erklärt er, welchen älteren Berichten er besonders vertraut.',
    mc('Arrian vertraut vor allem Ptolemaios und Aristobulos. Warum sollte man trotzdem prüfen?', 'Beide gehörten selbst zu Alexanders Gefolge', ['Beide kämpften auf der Seite der Perser', 'Beide lebten erst zur selben Zeit wie Arrian', 'Beide schrieben nur über Alexanders Kindheit'], 'Wer dabei war, weiß viel, kann aber auch den König und sich selbst gut darstellen wollen.')],
  ['zweck', 'Geschichten über Herrscher werden oft lange weitererzählt. Wer sie erzählt, will damit häufig etwas über die Person aussagen.',
    cause('Was soll die Erzählung zeigen? Ordne zu.', [['Der Junge zähmt ein wildes Pferd', 'Er ist schon früh klug und mutig'], ['Er löst den berühmten Knoten', 'Er ist zum Herrscher bestimmt'], ['Er besucht das Orakel in der Oase Siwa und gilt als Gottessohn', 'Seine Macht steht über der anderer Menschen']], 'Legenden rechtfertigen oder verherrlichen Herrschaft.', ['Erzählung', 'Botschaft'])],
  ['pruefen', 'Über Alexander sind sehr viele Angaben überliefert. Forschende vergleichen sie, um Sicheres von Ausgeschmücktem zu trennen.',
    multi('Was macht eine Aussage über Alexander glaubwürdiger?', ['Mehrere unabhängige Quellen berichten sie', 'Sachfunde passen zu dem Bericht'], ['Sie klingt besonders spannend', 'Sie wird in vielen Filmen gezeigt'], 'Spannung und Bekanntheit sind keine Belege.')],
  ['legende-wort', 'Eine romanhafte Lebensgeschichte Alexanders wurde in viele Sprachen übertragen. Im Mittelalter war sie sehr beliebt.',
    enter('Wie nennt man eine Erzählung, die eine wirkliche Person mit erfundenen Wundern verbindet? (ein Wort, es beginnt mit L)', ['Legende', 'eine Legende'], 'Eine Legende hat oft einen wahren Kern, der ausgeschmückt wurde.')],
  ['quellenarten', 'Über Alexander erzählen Texte, Bilder und Dinge. Jede Spur sagt etwas anderes aus.',
    match('Was kann die Spur verraten?', [['Münze mit seinem Bild', 'Wie Herrscher ihn gezeigt sehen wollten'], ['Mosaik aus Pompeji', 'Wie man sich die Schlacht später vorstellte'], ['Alexanderroman', 'Welche Wundergeschichten beliebt waren']], 'Was er nachts heimlich geträumt hat', 'Keine Spur zeigt einfach, „wie es war“.')],
  ['gesichert', 'Über berühmte Menschen wird viel erzählt. Bei manchem sind sich Forschende einig, anderes ist ausgeschmückt oder erfunden.',
    classify('Gesichertes Geschehen oder Wundergeschichte?', ['Gesichert', 'Wundergeschichte'], [['Alexander siegt bei Issos', 0], ['Alexander stirbt in Babylon', 0], ['Er taucht in einer Glasglocke auf den Meeresgrund', 1], ['Ein großer Vogelschwarm trägt ihn bis zu den Sternen', 1]], 'Unmögliches weist auf eine Legende hin.')],
  ['autoren', 'Die erhaltenen Texte über Alexander haben verschiedene Ziele. Wer das Ziel kennt, liest sie genauer.',
    match('Welcher Text will was?', [['Plutarch', 'Den Charakter in Lebensbildern zeigen'], ['Arrian', 'Den Feldzug nach älteren Berichten erzählen'], ['Alexanderroman', 'Mit Abenteuern und Wundern unterhalten']], 'Die Gesetze Athens neu ordnen', 'Ziel und Art eines Textes beeinflussen, was er erzählt.')],
])

export const GESCHICHTE_K5_B_GENERATORS: Record<string, Topic['generate']> = {
  'ge-k5-lb3-griechenland__neu': GRIECHENLAND,
  'ge-k5-lb3-polis__neu': POLIS,
  'ge-k5-lb3-athen__neu': ATHEN,
  'ge-k5-lb3-ohne-mitbestimmung__neu': OHNE,
  'ge-k5-lb3-sparta__neu': SPARTA,
  'ge-k5-lb3-kultur__neu': KULTUR,
  'ge-k5-lb4-mensch-natur__neu': NATUR,
  'ge-k5-lb4-ressourcen__neu': RESSOURCEN,
  'ge-k5-lb4-landschaft__neu': LANDSCHAFT,
  'ge-k5-lbw-hellenismus-alexander__neu': ALEXANDER,
  'ge-k5-lbw-hellenismus-alexandria__neu': ALEXANDRIA,
  'ge-k5-lbw-hellenismus-geschichten__neu': GESCHICHTEN,
}
