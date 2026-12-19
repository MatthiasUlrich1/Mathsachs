/**
 * Biologie Jahrgangsstufe 11 Grundkurs (Gymnasium Sachsen), Lernbereich 3 „Ökologie und Nachhaltigkeit“ —
 * Ergänzung B2: neue, handgeschriebene Aufgaben.
 *  - `<parentId>__neu` = Prüfkopie mit NEUEN Aufgaben (freigegebene Themen bleiben unberührt).
 *  - eigene ID = bisher leeres Thema, hier komplett neu gebaut.
 * Schlüsselkonvention und Werkzeugkasten: siehe `biologieGk11NeuErgB.ts` (`bank`).
 * Zahlen, die nicht sicher sind, stehen als „in dieser Aufgabe gegeben“ oder „etwa“. Keine Bilder.
 */
import type { Topic } from './types'
import { bank, gen, samples } from './biologieGk11NeuErgB'

// ═══ lb3 Ökologie und Nachhaltigkeit ═════════════════════════════════════════

const oe = bank('ergB2', 'oeko', 'Wikipedia: Ökosystem', 'https://de.wikipedia.org/wiki/%C3%96kosystem')

const waldLicht = (h: number): number => 100 * Math.exp(-(30 - h) / 8)

const OEKOLOGIE = gen(
  oe.classify(
    'abio-bio-see',
    'Gehört der Faktor an einem See zur unbelebten oder zur belebten Umwelt? Ordne zu.',
    ['Abiotischer Faktor', 'Biotischer Faktor'],
    [
      ['Wassertemperatur', 0],
      ['Sauerstoffgehalt des Wassers', 0],
      ['Windstärke an der Oberfläche', 0],
      ['Fraß von Wasserflöhen an Algen', 1],
      ['Konkurrenz zweier Fischarten um Laichplätze', 1],
      ['Befall mit Fischegeln', 1],
    ],
    'Temperatur, Sauerstoff und Wind sind Eigenschaften der unbelebten Umwelt. Fraß, Konkurrenz und Parasitenbefall gehen von anderen Lebewesen aus.',
    'Jeder Lebensraum wird von beiden Gruppen von Faktoren geprägt. Beide wirken zusammen, und Veränderungen in der einen Gruppe lösen oft Folgen in der anderen aus.',
  ),
  oe.match(
    'begriffe',
    'Ordne die Begriffe ihrer Bedeutung zu. Eine Bedeutung passt zu keinem Begriff.',
    ['Biotop', 'Biozönose', 'Ökosystem', 'Habitat'],
    [
      'Lebensraum mit seinen abiotischen Bedingungen',
      'Gesamtheit aller Arten, die in einem Lebensraum zusammen leben',
      'Wirkungsgefüge aus Lebensraum und Lebensgemeinschaft',
      'Typischer Aufenthaltsort einer einzelnen Art',
    ],
    'Gesamtheit aller Lebensräume der Erde',
    'Biotop und Biozönose bilden zusammen das Ökosystem und beeinflussen sich gegenseitig. Das Habitat bezieht sich dagegen nur auf eine Art.',
    'Die Fachsprache der Ökologie unterscheidet die betrachtete Einheit sehr genau. Ein Ökosystem lässt sich unterschiedlich groß abgrenzen, vom Tümpel bis zum Ozean.',
  ),
  oe.food(
    'rollen-see',
    'Die Rollen im Nahrungsnetz werden nach dem Beitrag zum Stoff- und Energiefluss vergeben. Dabei kommt es auf die Funktion, nicht auf die Größe an.',
    {
      question: 'Ordne jedem Lebewesen eines Sees seine Rolle im Nahrungsnetz zu.',
      nodes: [
        { id: 'alge', label: 'Grünalgen', level: 0, col: 0.5 },
        { id: 'floh', label: 'Wasserfloh', level: 1, col: 1.2 },
        { id: 'barsch', label: 'Flussbarsch', level: 2, col: 2.2 },
        { id: 'hecht', label: 'Hecht', level: 3, col: 3.2 },
        { id: 'bakt', label: 'Schlammbakterien', level: 0, col: 3.5 },
      ],
      roles: { alge: 'producer', floh: 'consumer1', barsch: 'consumer2', hecht: 'consumer3', bakt: 'decomposer' },
      solution:
        'Grünalgen: Produzent; Wasserfloh: Konsument 1. Ordnung; Flussbarsch: Konsument 2. Ordnung; Hecht: Konsument 3. Ordnung; Schlammbakterien: Destruent.',
      explanation: 'Algen bauen aus Licht organische Stoffe auf. Wasserfloh, Barsch und Hecht ernähren sich von Lebewesen der jeweils niedrigeren Stufe. Bakterien zersetzen tote Organismen.',
    },
  ),
  oe.food(
    'netz-eiche',
    'Ein Nahrungsnetz entsteht, wenn sich mehrere Nahrungsketten verbinden. Der Pfeil zeigt vom Gefressenen zum Fresser.',
    {
      question: 'Zeichne das Nahrungsnetz um eine Eiche.',
      nodes: [
        { id: 'eiche', label: 'Stieleiche', level: 0, col: 2 },
        { id: 'raupe', label: 'Eichenwickler', level: 1, col: 0.6 },
        { id: 'hoernchen', label: 'Eichhörnchen', level: 1, col: 3.4 },
        { id: 'meise', label: 'Blaumeise', level: 2, col: 0.6 },
        { id: 'marder', label: 'Baummarder', level: 2, col: 3.4 },
        { id: 'sperber', label: 'Sperber', level: 3, col: 0.6 },
      ],
      edges: [
        ['eiche', 'raupe'],
        ['eiche', 'hoernchen'],
        ['raupe', 'meise'],
        ['meise', 'sperber'],
        ['hoernchen', 'marder'],
      ],
      givenEdges: [['eiche', 'raupe']],
      solution: 'Stieleiche → Eichenwickler → Blaumeise → Sperber; Stieleiche → Eichhörnchen → Baummarder',
      explanation: 'Zwei Ketten beginnen bei der Eiche: Die Raupe wird von der Meise gefressen, die vom Sperber erbeutet wird, das Eichhörnchen vom Marder.',
    },
  ),
  oe.mc(
    'nachhaltig-def',
    'Was bedeutet nachhaltige Nutzung einer Ressource wie Holz oder Fisch?',
    'Es wird höchstens so viel entnommen, wie in derselben Zeit nachwachsen kann.',
    [
      'Es wird so viel entnommen, wie technisch möglich ist, und der Rest wird geschützt.',
      'Es wird gar nichts mehr entnommen und der Lebensraum bleibt unberührt.',
      'Die Entnahme wird jedes Jahr erhöht, damit der Bestand jung bleibt.',
    ],
    'Nachhaltig ist eine Nutzung, bei der sich der Bestand regenerieren kann. Die Entnahme darf den Zuwachs auf Dauer nicht übersteigen.',
    'Der Begriff stammt ursprünglich aus der Forstwirtschaft. Heute wird er auch für Fischerei, Landwirtschaft und den Umgang mit Wasser verwendet.',
  ),
  oe.classify(
    'nachhaltig-massnahmen',
    'Ist die Maßnahme nachhaltig oder nicht nachhaltig? Ordne zu.',
    ['Nachhaltig', 'Nicht nachhaltig'],
    [
      ['Holzernte unterhalb des jährlichen Zuwachses', 0],
      ['Fischfang mit Fangquoten und Schonzeiten', 0],
      ['Fruchtwechsel auf dem Acker', 0],
      ['Kahlschlag ganzer Waldflächen ohne Wiederaufforstung', 1],
      ['Grundwasserentnahme über der Neubildung', 1],
      ['Dauerhafte Überdüngung von Wiesen', 1],
    ],
    'Nachhaltig sind Verfahren, die Bestände und Böden auf Dauer erhalten. Kahlschlag, übermäßige Entnahme und Überdüngung zehren von der Substanz.',
    'Nachhaltigkeit hat ökologische, wirtschaftliche und soziale Seiten. Die ökologische beschreibt, ob sich Lebensgrundlagen erhalten oder verbrauchen.',
  ),
  oe.calc(
    'holzzuwachs',
    'Ein Wald von 500 ha wächst in dieser Aufgabe jährlich um 8 m³ Holz je Hektar zu. Wie viel Holz (in m³) dürfen höchstens jährlich nachhaltig entnommen werden?',
    4000,
    'm³',
    '500 · 8 = 4 000',
    'Der gesamte jährliche Zuwachs beträgt 500 · 8 m³ = 4 000 m³. Mehr darf nachhaltig nicht entnommen werden.',
    'Förster berechnen den Zuwachs für jede Fläche und planen die Holzernte danach. Der Zuwachs hängt von Baumart, Boden und Klima ab.',
  ),
  oe.calc(
    'fussabdruck',
    'Der ökologische Fußabdruck einer Person beträgt in dieser Aufgabe 4,8 globale Hektar. Die Erde bietet je Person 1,6 globale Hektar. Wie viele Erden wären nötig, wenn alle so lebten?',
    3,
    'Erden',
    '4,8 : 1,6 = 3',
    'Der Verbrauch ist dreimal so groß wie das Angebot. Der Lebensstil wäre also nur mit drei Erden dauerhaft zu tragen.',
    'Der Fußabdruck vergleicht die Fläche, die für Ernährung, Wohnen und Energie benötigt wird, mit der biologischen Produktionsfläche. Er ist ein Maß dafür, ob eine Lebensweise nachhaltig ist.',
  ),
  oe.curve(
    'licht-wald',
    'In einem dichten Wald wird das Licht von Blättern in mehreren Schichten absorbiert. Die Lichtstärke hängt daher von der Höhe über dem Boden ab.',
    {
      question:
        'Zeichne die relative Lichtstärke in einem dichten Buchenwald in Abhängigkeit von der Höhe über dem Boden. In dieser Aufgabe erhält das Kronendach in 30 m Höhe 100 %, am Waldboden kommen etwa 2 % an.',
      xAxis: { min: 0, max: 30, step: 5, label: 'Höhe über dem Boden in m' },
      yAxis: { min: 0, max: 100, step: 20, label: 'Relative Lichtstärke in %' },
      target: { type: 'samples', points: samples(waldLicht, 0, 30, 60) },
      tolerance: { abs: 9 },
      xTolerance: 0.05,
      features: [
        { type: 'endsAt', y: 100, tol: 10 },
        { type: 'monotonic', dir: 'increasing', from: 0, to: 30, minChange: 60 },
      ],
      solution: 'Am Boden nahe 2 %, nach oben zunächst langsam, dann immer steiler ansteigend bis 100 % im Kronendach.',
      explanation: 'Jede Blattschicht schluckt einen bestimmten Anteil des Lichts. Deshalb nimmt die Lichtstärke von oben nach unten nahezu exponentiell ab.',
    },
  ),
  oe.text(
    'biozoenose',
    'Wie nennt man die Gesamtheit aller Lebewesen, die in einem bestimmten Lebensraum miteinander leben? Gib einen Fachbegriff ein.',
    ['Biozönose', 'Biozoenose', 'Lebensgemeinschaft', 'Biocoenose', 'Biozönose (Lebensgemeinschaft)'],
    'Biozönose',
    'Dieser Begriff wird häufig mit „Lebensgemeinschaft“ gleichgesetzt. Der zugehörige Lebensraum heißt Biotop.',
    'Zur Gemeinschaft eines Lebensraums gehören Pflanzen, Tiere, Pilze und Mikroorganismen. Sie sind durch Nahrungsbeziehungen und andere Wechselwirkungen miteinander verknüpft.',
  ),
  oe.sort(
    'laubstreu',
    'Ordne den Weg der Mineralstoffe im Laubwald, vom Laubfall bis zur erneuten Aufnahme durch den Baum.',
    [
      'Die Bäume werfen im Herbst ihr Laub ab.',
      'Regenwürmer ziehen das Laub in den Boden und zerkleinern es.',
      'Pilze und Bakterien zersetzen die Reste.',
      'Mineralstoffe werden im Bodenwasser gelöst.',
      'Die Wurzeln nehmen die Mineralstoffe wieder auf.',
    ],
    'Destruenten und Zersetzer machen die Stoffe der toten Substanz wieder für Pflanzen verfügbar. Dadurch schließt sich der Stoffkreislauf.',
    'Im Laubwald entsteht jedes Jahr eine Streuschicht, die den Boden bedeckt. Ohne die Zersetzer würde sie sich anhäufen und die Nährstoffe wären blockiert.',
  ),
  oe.cause(
    'wechselwirkung',
    'Welche Wirkung hat die Veränderung im Ökosystem? Ordne zu. Eine Wirkung bleibt übrig.',
    [
      ['Starkregen schwemmt Dünger von Feldern in einen See', 'Die Algen vermehren sich stark'],
      ['Spechte zimmern neue Höhlen in alten Bäumen', 'Andere Höhlenbrüter finden zusätzliche Nistplätze'],
      ['Ein Raubtier wird in einem Gebiet stark bejagt', 'Seine Beutetiere können sich stärker vermehren'],
    ],
    ['Alle Pflanzenarten sterben sofort aus'],
    'Eingriffe wirken über Nahrungsbeziehungen, Nährstoffe und Lebensräume auf andere Arten. Aus einer Veränderung folgen oft mehrere Folgen.',
    'Ökosysteme sind Wirkungsgefüge, in denen Veränderungen weitergegeben werden. Deshalb lassen sich Eingriffe schwer auf eine Art begrenzen.',
  ),
  oe.multi(
    'oekosystemleistungen',
    'Welche Leistungen erbringen Ökosysteme für den Menschen? Wähle alle zutreffenden aus.',
    [
      'Bestäubung von Nutzpflanzen durch Insekten',
      'Reinigung von Wasser in Böden und Feuchtgebieten',
      'Speicherung von Kohlenstoff in Wäldern und Mooren',
      'Bereitstellung von Holz und Nahrung',
    ],
    [
      'Verhinderung jeder Klimaveränderung',
      'Beseitigung aller Schädlinge dauerhaft',
      'Gleichbleibende Artenzahl unabhängig von Eingriffen',
    ],
    'Ökosysteme liefern Güter wie Holz und regulieren Wasser und Klima. Sie können aber nicht jede Veränderung ausgleichen und nicht frei von Schwankungen bleiben.',
    'Man spricht von Ökosystemleistungen, wenn Natur für den Menschen Nutzen stiftet. Diese Leistungen sind meist kostenlos, aber begrenzt.',
  ),
  oe.mc(
    'fliessgleichgewicht',
    'Ein Buchenwald verändert sich über Jahrzehnte kaum, obwohl ständig Bäume absterben und nachwachsen. Wie bezeichnet man diesen Zustand?',
    'Fließgleichgewicht (dynamisches Gleichgewicht): Zu- und Abgänge halten sich die Waage.',
    [
      'Starres Gleichgewicht: Es verändert sich innerhalb des Ökosystems nichts.',
      'Sukzession: Der Wald wird laufend durch andere Arten ersetzt.',
      'Eutrophierung: Der Nährstoffgehalt steigt kontinuierlich.',
    ],
    'Das Gleichgewicht besteht aus ständigen Umsätzen, die sich ausgleichen. Das Bild bleibt gleich, die einzelnen Individuen wechseln.',
    'Ein Wald besteht aus Individuen, die wechseln, und einem Gesamtbild, das bleibt. Erst starke Störungen können dieses Gesamtbild dauerhaft verändern.',
  ),
  oe.mc(
    'rueckkopplung',
    'Je mehr Beutetiere vorhanden sind, desto stärker vermehren sich die Räuber. Mit mehr Räubern sinkt dann die Zahl der Beutetiere. Was ist das für eine Regelung?',
    'Eine negative Rückkopplung, die den Bestand stabilisiert.',
    [
      'Eine positive Rückkopplung, die den Bestand ständig verstärkt.',
      'Eine Regelung ohne Rückkopplung, weil nur eine Art betroffen ist.',
      'Eine zufällige Schwankung ohne erkennbare Ursache.',
    ],
    'Bei der negativen Rückkopplung wirkt das Ergebnis einer Veränderung der Veränderung entgegen. So bleiben Populationen innerhalb gewisser Grenzen.',
    'Rückkopplungen sind ein Grundprinzip der Regulation in Ökosystemen. Sie wirken ähnlich wie ein Thermostat in einer Heizung.',
  ),
  oe.text(
    'fussabdruck-begriff',
    'Wie nennt man das Maß, das die Fläche beschreibt, die ein Mensch zur Deckung seines Verbrauchs an Ressourcen dauerhaft benötigt? Gib den Begriff ein.',
    ['Ökologischer Fußabdruck', 'Fußabdruck', 'Oekologischer Fussabdruck', 'Ökologischer Fussabdruck'],
    'Ökologischer Fußabdruck',
    'Das Maß wird in globalen Hektar angegeben und lässt sich für Personen, Länder oder Produkte berechnen.',
    'Es zeigt, wie stark ein Lebensstil die Leistungsfähigkeit der Natur beansprucht. Es wird mit der Fläche verglichen, die zur Verfügung steht.',
  ),
)

// ═══ lb3 Populationen ═════════════════════════════════════════════════════════

const po = bank('ergB2', 'pop', 'Wikipedia: Populationsökologie', 'https://de.wikipedia.org/wiki/Populations%C3%B6kologie')

const lvBeute = (t: number): number => 60 + 35 * Math.sin((2 * Math.PI * t) / 8)
const lvRaeuber = (t: number): number => 30 + 15 * Math.sin((2 * Math.PI * (t - 1.5)) / 8)
const ueberschwingen = (t: number): number => {
  const a = (x: number) => 6000 / (1 + 200 * Math.exp(-0.5 * x))
  return t < 19 ? a(t) : a(19) * Math.exp(-1.6 * (t - 19)) + 40
}
const fangAufwand = (x: number): number => (4 * x * (100 - x)) / 100

const POPULATIONEN = gen(
  po.curve(
    'lv-beute',
    'Im einfachen Räuber-Beute-Modell (Lotka-Volterra) schwanken beide Populationen regelmäßig. Die Wellen sind gegeneinander verschoben.',
    {
      question:
        'Die gestrichelte Linie zeigt die Räuberpopulation im Modell. Zeichne die zugehörige Beutepopulation über 16 Zeiteinheiten. In dieser Aufgabe schwankt sie zwischen etwa 25 und 95.',
      xAxis: { min: 0, max: 16, step: 2, label: 'Zeit in Zeiteinheiten' },
      yAxis: { min: 0, max: 100, step: 20, label: 'Individuenzahl' },
      target: { type: 'samples', points: samples(lvBeute, 0, 16, 64) },
      tolerance: { abs: 14 },
      xTolerance: 0.07,
      features: [{ type: 'extremaCount', kind: 'max', count: 2 }],
      background: { curves: [{ points: samples(lvRaeuber, 0, 16, 64), label: 'Räuber', dashed: true }] },
      solution: 'Zwei Wellen mit Höhepunkten bei etwa 2 und 10 Zeiteinheiten; die Beute erreicht ihr Maximum vor dem Räuber.',
      explanation: 'Viel Beute lässt die Räuber zunehmen. Mit mehr Räubern geht die Beute zurück, bis den Räubern die Nahrung fehlt und ihre Zahl sinkt.',
    },
  ),
  po.curve(
    'lv-raeuber',
    'Die Zahlen von Räubern und Beute beeinflussen sich gegenseitig und verlaufen deshalb zeitlich versetzt. Das lässt sich in Modellen und in Langzeitreihen beobachten.',
    {
      question:
        'Die gestrichelte Linie zeigt die Beutepopulation im Modell. Zeichne die zugehörige Räuberpopulation über 16 Zeiteinheiten. In dieser Aufgabe schwankt sie zwischen etwa 15 und 45.',
      xAxis: { min: 0, max: 16, step: 2, label: 'Zeit in Zeiteinheiten' },
      yAxis: { min: 0, max: 100, step: 20, label: 'Individuenzahl' },
      target: { type: 'samples', points: samples(lvRaeuber, 0, 16, 64) },
      tolerance: { abs: 9 },
      xTolerance: 0.07,
      features: [{ type: 'extremaCount', kind: 'max', count: 2 }],
      background: { curves: [{ points: samples(lvBeute, 0, 16, 64), label: 'Beute', dashed: true }] },
      solution: 'Zwei Wellen mit Höhepunkten bei etwa 3,5 und 11,5 Zeiteinheiten, jeweils nach den Höhepunkten der Beute.',
      explanation: 'Die Räuber folgen dem Angebot an Beute mit Verzögerung. Ihre Maxima liegen deshalb jeweils hinter denen der Beutepopulation.',
    },
  ),
  po.curve(
    'ueberschwingen',
    'Auf einer Insel ohne natürliche Feinde wurden Rentiere ausgesetzt. Die Flechten, von denen sie sich im Winter ernährten, wuchsen sehr langsam nach.',
    {
      question:
        'Zeichne den Verlauf der Rentierpopulation über 30 Jahre. In dieser Aufgabe beginnen 30 Tiere, die Herde wächst bis auf etwa 6 000 Tiere im 19. Jahr und bricht danach innerhalb weniger Jahre auf wenige Dutzend Tiere zusammen.',
      xAxis: { min: 0, max: 30, step: 5, label: 'Zeit in Jahren' },
      yAxis: { min: 0, max: 7000, step: 1000, label: 'Anzahl Tiere' },
      target: { type: 'samples', points: samples(ueberschwingen, 0, 30, 60) },
      tolerance: { abs: 800 },
      xTolerance: 0.05,
      features: [
        { type: 'maximum', x: 19, tol: 3 },
        { type: 'extremaCount', kind: 'max', count: 1 },
      ],
      solution: 'Anstieg mit wachsender Steigung bis etwa 6 000 Tiere im 19. Jahr, danach steiler Abfall auf unter 200 Tiere.',
      explanation: 'Die Population überschritt die Tragfähigkeit, weil die Nahrung nur langsam nachwächst. Danach brach sie zusammen, weil die Futterbasis zerstört war.',
    },
  ),
  po.curve(
    'fangaufwand',
    'Bei der Befischung eines Bestandes hängt der Fang von der Zahl der eingesetzten Schiffe ab. Zu starke Befischung senkt den Bestand und mit ihm den Fang.',
    {
      question:
        'Zeichne den langfristigen Fangertrag eines Fischbestandes in Abhängigkeit vom Fangaufwand. In dieser Aufgabe liegt der höchste dauerhafte Ertrag bei 50 Schiffen und beträgt 100 Einheiten.',
      xAxis: { min: 0, max: 100, step: 20, label: 'Fangaufwand (Schiffe)' },
      yAxis: { min: 0, max: 120, step: 20, label: 'Fangertrag in Einheiten' },
      target: { type: 'samples', points: samples(fangAufwand, 0, 100, 50) },
      tolerance: { abs: 14 },
      xTolerance: 0.05,
      features: [
        { type: 'maximum', x: 50, tol: 12 },
        { type: 'extremaCount', kind: 'max', count: 1 },
        { type: 'startsAt', y: 0, tol: 10 },
      ],
      solution: 'Parabelförmig: Anstieg bis zum Maximum bei 50 Schiffen, danach wieder Abnahme bis auf null bei sehr hohem Aufwand.',
      explanation: 'Bei mäßigem Aufwand wächst der Fang mit dem Aufwand. Bei Überfischung bricht der Bestand ein, und der Fang sinkt trotz größerem Aufwand.',
    },
  ),
  po.calc(
    'fang-wiederfang',
    'Für eine Schätzung werden 80 Wasserfrösche markiert und freigelassen. Beim zweiten Fang werden 60 Tiere gefangen, davon sind 12 markiert. Wie groß ist die Population etwa?',
    400,
    'Tiere',
    '80 · 60 : 12 = 400',
    'Ein Fünftel der Tiere im zweiten Fang ist markiert. Deshalb sind die 80 markierten Tiere etwa ein Fünftel der Population: 5 · 80 = 400.',
    'Die Methode setzt voraus, dass sich markierte und unmarkierte Tiere durchmischen und dass keine Tiere zu- oder abwandern. Die Zahl ist immer nur eine Schätzung.',
  ),
  po.calc(
    'bilanz',
    'In einer Population von 2 000 Tieren werden in einem Jahr 300 Jungtiere geboren und 180 Tiere sterben. 20 Tiere wandern ab, es wandert niemand zu. Wie viele Tiere sind es im nächsten Jahr?',
    2100,
    'Tiere',
    '2 000 + 300 − 180 − 20 = 2 100',
    'Geburten und Zuwanderung erhöhen die Zahl, Sterbefälle und Abwanderung verringern sie: 2 000 + 300 − 180 − 20 = 2 100.',
    'Die Veränderung einer Population ergibt sich aus Natalität, Mortalität, Immigration und Emigration. Aus diesen Größen lassen sich Prognosen ableiten.',
  ),
  po.calc(
    'nachhaltige-entnahme',
    'Ein Fischbestand umfasst in dieser Aufgabe 8 000 Tiere und wächst jährlich um 12 %. Wie viele Tiere dürfen höchstens jährlich entnommen werden, ohne dass der Bestand schrumpft?',
    960,
    'Tiere',
    '8 000 · 0,12 = 960',
    '12 % von 8 000 sind 960 Tiere. Wird nicht mehr als dieser Zuwachs entnommen, bleibt der Bestand erhalten.',
    'Die Nutzung eines Bestandes ist nur dauerhaft möglich, wenn die Entnahme den Zuwachs nicht übersteigt. In der Praxis wird eine Sicherheitsreserve eingeplant.',
  ),
  po.classify(
    'intra-inter',
    'Handelt es sich um eine Beziehung innerhalb einer Art oder zwischen verschiedenen Arten? Ordne zu.',
    ['Innerartlich (intraspezifisch)', 'Zwischenartlich (interspezifisch)'],
    [
      ['Revierkämpfe zwischen zwei Rothirschen', 0],
      ['Rangordnung in einem Wolfsrudel', 0],
      ['Kannibalismus bei Hechten', 0],
      ['Konkurrenz von Kohl- und Blaumeise um Bruthöhlen', 1],
      ['Wolf jagt Reh', 1],
      ['Kuckuck legt sein Ei in ein Rohrsängernest', 1],
    ],
    'Revierkampf, Rangordnung und Kannibalismus betreffen Tiere derselben Art. Konkurrenz zwischen Meisen, Räuber-Beute und Brutparasitismus spielen sich zwischen verschiedenen Arten ab.',
    'Beziehungen zwischen Lebewesen lassen sich danach ordnen, ob die Partner derselben Art angehören. Innerartliche Konkurrenz ist meist besonders stark, weil die Ansprüche gleich sind.',
  ),
  po.match(
    'beziehungstypen',
    'Ordne die Beziehung zwischen zwei Arten ihrer Bedeutung zu. Eine Bedeutung passt zu keinem Begriff.',
    ['Symbiose', 'Parasitismus', 'Konkurrenz', 'Räuber-Beute-Beziehung'],
    [
      'Beide Partner ziehen Nutzen aus dem Zusammenleben',
      'Einer nutzt, der Wirt wird geschädigt, aber meist nicht sofort getötet',
      'Beide Arten brauchen dieselbe knappe Ressource und beeinträchtigen sich',
      'Der eine tötet und frisst den anderen',
    ],
    'Keiner der Partner wird vom anderen beeinflusst',
    'Symbiose bringt beiden Nutzen, Parasitismus schadet dem Wirt, Konkurrenz benachteiligt beide, und Räuber töten ihre Beute.',
    'Die Beziehungen unterscheiden sich darin, wie sich das Zusammenleben auf jeden der beiden Partner auswirkt. Entscheidend ist dabei die Bilanz aus Nutzen und Kosten.',
  ),
  po.classify(
    'beispiele-beziehung',
    'Um welche Beziehung zwischen den Arten handelt es sich? Ordne zu.',
    ['Symbiose', 'Parasitismus', 'Räuber-Beute-Beziehung'],
    [
      ['Knöllchenbakterien an den Wurzeln von Klee', 0],
      ['Flechte aus Pilz und Alge', 0],
      ['Fuchsbandwurm im Darm eines Fuchses', 1],
      ['Zecke an einem Reh', 1],
      ['Luchs und Schneeschuhhase', 2],
      ['Marienkäfer und Blattlaus', 2],
    ],
    'Klee und Bakterien sowie Pilz und Alge profitieren beide. Bandwurm und Zecke leben auf Kosten eines Wirtes. Luchs und Marienkäfer erbeuten und fressen ihre Beute.',
    'Die Zuordnung hängt vom Gesamtergebnis für beide Partner ab. Manche Beziehungen sind in einem Ökosystem stabil, andere verändern sich mit den Bedingungen.',
  ),
  po.cause(
    'regulation',
    'Wie verändert sich die Population? Ordne jeder Veränderung die passende Folge zu. Eine Folge bleibt übrig.',
    [
      ['Eine Dürre verknappt die Nahrung stark', 'Die Sterberate steigt und die Population schrumpft'],
      ['Ein Lebensraum wird durch Renaturierung größer', 'Die Tragfähigkeit steigt und die Population kann wachsen'],
      ['Eine Seuche breitet sich in dichten Beständen aus', 'Die Sterberate hängt von der Dichte ab und wirkt bremsend'],
    ],
    ['Die Geburtenrate steigt dadurch immer'],
    'Umweltbedingungen bestimmen Geburten und Todesfälle. Dichteabhängige Faktoren wie Seuchen bremsen große Bestände stärker als kleine.',
    'Populationen stabilisieren sich meist um die Tragfähigkeit ihres Lebensraums. Starke Abweichungen führen zu entgegengerichteten Reaktionen.',
  ),
  po.classify(
    'r-k',
    'Gehört die Art eher zu den r-Strategen oder zu den K-Strategen? Ordne zu.',
    ['r-Strategen', 'K-Strategen'],
    [
      ['Feldmaus mit mehreren Würfen im Jahr', 0],
      ['Blattläuse mit vielen Generationen im Sommer', 0],
      ['Löwenzahn mit tausenden Flugsamen', 0],
      ['Elefant mit einem Kalb alle paar Jahre', 1],
      ['Mensch mit später Geschlechtsreife', 1],
      ['Wal mit intensiver Brutpflege', 1],
    ],
    'r-Strategen haben viele Nachkommen und eine kurze Lebensdauer. K-Strategen haben wenige Nachkommen, pflegen sie lange und leben in der Nähe der Tragfähigkeit.',
    'Die beiden Typen sind Extreme einer fließenden Skala. Die Bezeichnungen stammen von den Größen der Wachstumsgleichung: r steht für die Wachstumsrate, K für die Kapazität.',
  ),
  po.sort(
    'regulation-kette',
    'Ordne die Folge von Veränderungen in einer Räuber-Beute-Beziehung, die zu einer Schwankung der Zahlen führt.',
    [
      'Die Beutepopulation wächst.',
      'Den Räubern steht mehr Nahrung zur Verfügung.',
      'Die Räuberpopulation nimmt zu.',
      'Die Beute wird stärker dezimiert und nimmt ab.',
      'Die Räuber finden zu wenig Nahrung und werden weniger.',
    ],
    'Ein Anstieg der Beute führt verzögert zu einem Anstieg der Räuber. Deren Fraß senkt die Beute, und der Nahrungsmangel lässt schließlich auch die Räuber abnehmen.',
    'Aus solchen Wirkungsketten erklären sich periodische Schwankungen. Reale Systeme werden zusätzlich von Umwelt und weiteren Arten beeinflusst.',
  ),
  po.multi(
    'nutzungsregeln',
    'Welche Bedingungen gehören zu einer nachhaltigen Bewirtschaftung eines Fischbestandes? Wähle alle zutreffenden aus.',
    [
      'Die Entnahme übersteigt den jährlichen Zuwachs nicht.',
      'Es gibt Schonzeiten zur Laichzeit.',
      'Der Bestand wird regelmäßig überwacht.',
    ],
    [
      'Die Fangmenge wird jedes Jahr erhöht.',
      'Es werden bevorzugt Jungfische gefangen, weil sie leichter sind.',
      'Netze mit möglichst kleiner Maschenweite werden verwendet.',
    ],
    'Eine dauerhafte Nutzung schont die Fortpflanzung und beobachtet die Bestandsentwicklung. Wer Jungtiere und Laichtiere fängt, gefährdet den Nachwuchs.',
    'Die Fischereiregulierung soll sicherstellen, dass sich Bestände regenerieren können. Dafür werden verschiedene Instrumente staatlich festgelegt.',
  ),
  po.text(
    'natalitaet',
    'Wie nennt man die Geburtenrate, also die Zahl der Nachkommen je Individuum und Zeiteinheit? Gib den Fachbegriff ein.',
    ['Natalität', 'Natalitaet', 'Geburtenrate'],
    'Natalität',
    'Die Gegenspielerin der Natalität ist die Mortalität, die Sterberate.',
    'Zusammen mit Einwanderung und Abwanderung bestimmen diese Raten, ob eine Population wächst oder schrumpft. Sie können sich mit Dichte und Umweltbedingungen ändern.',
  ),
)

export const BIOLOGIE_GK11_NEU_ERG_B2_GENERATORS: Record<string, Topic['generate']> = {
  'bi-gk11-lb3-oekologie__neu': OEKOLOGIE,
  'bi-gk11-lb3-populationen': POPULATIONEN,
}
