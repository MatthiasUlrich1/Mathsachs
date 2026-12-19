/**
 * Biologie Jahrgangsstufe 12 Grundkurs (Gymnasium Sachsen), Lernbereich 3 „Biodiversität und ihre Entstehung“ — Ergänzung B.
 *  - `bi-gk12-lb3-biodiversitaet__neu` = Prüfkopie mit NEUEN Aufgaben (Parent hat Inhalt).
 *  - die übrigen fünf Themen waren leer und werden unter ihrer eigenen ID komplett neu gebaut.
 * Zahlen, die nicht sicher sind, stehen als „in dieser Aufgabe gegeben“ oder „etwa“. Keine Bilder.
 * Evolution ohne teleologische Formulierungen (Selektion wirkt auf vorhandene Variation).
 */
import type { Topic } from './types'
import { bank12, gen, samples } from './biologieGk12NeuErgBBank'

// ═══ Biodiversität und ihre Entstehung ═══════════════════════════════════════

const bd = bank12('ergB', 'bio', 'Wikipedia: Biodiversität', 'https://de.wikipedia.org/wiki/Biodiversit%C3%A4t')

const artAreal = (a: number): number => 10 * Math.pow(a, 0.25)
const tropenGradient = (b: number): number => 100 * Math.exp(-b / 30)

const BIODIVERSITAET = gen(
  bd.mc(
    'art-popgen',
    'Nach dem populationsgenetischen Artbegriff bilden Individuen eine Art, wenn …',
    'sie Allele über Paarungen in einem gemeinsamen Genpool austauschen und von anderen Gruppen getrennt sind.',
    [
      'sie sich in Körperbau und Färbung so stark ähneln, dass sie kaum zu unterscheiden sind.',
      'sie im selben Lebensraum leben, dieselbe Nahrung nutzen und gleichzeitig aktiv sind.',
      'sie gleich viele Chromosomen besitzen und von demselben Vorfahren abstammen.',
    ],
    'Entscheidend ist der Austausch von Allelen innerhalb der Fortpflanzungsgemeinschaft bei gleichzeitiger genetischer Abgrenzung gegen andere Gruppen. Aussehen, Lebensraum oder Chromosomenzahl allein reichen dafür nicht.',
    'Arten sind in diesem Konzept Gruppen von Populationen, die sich genetisch voneinander abgrenzen lassen. Daneben gibt es morphologische und ökologische Artbegriffe, die jeweils andere Kriterien wählen.',
  ),
  bd.classify(
    'ebenen',
    'Auf welcher Ebene der Biodiversität liegt das Beispiel? Ordne zu.',
    ['Genetische Vielfalt', 'Artenvielfalt', 'Vielfalt der Ökosysteme'],
    [
      ['Unterschiedliche Allele für die Fellfarbe in einer Rehpopulation', 0],
      ['Verschiedene Sorten des Kulturapfels', 0],
      ['Zahl der Vogelarten in einem Auwald', 1],
      ['Häufigkeitsverteilung der Käferarten auf einer Wiese', 1],
      ['Nebeneinander von Moor, Buchenwald und Trockenrasen in einer Landschaft', 2],
      ['Unterschiedliche Lebensgemeinschaften von Quellbach, See und Fluss in einer Region', 2],
    ],
    'Allele und Sorten gehören zur Vielfalt innerhalb einer Art. Artenzahl und Häufigkeitsverteilung beschreiben die Artenvielfalt, verschiedene Lebensräume die Vielfalt der Ökosysteme.',
    'Biodiversität wird auf drei Ebenen beschrieben, die sich gegenseitig bedingen. Eine Messung auf einer Ebene sagt allein wenig über die anderen aus.',
  ),
  bd.match(
    'artbegriffe',
    'Ordne den Artbegriff dem Kriterium zu. Ein Kriterium passt zu keinem Artbegriff.',
    ['Morphologischer Artbegriff', 'Biologischer Artbegriff', 'Ökologischer Artbegriff', 'Phylogenetischer Artbegriff'],
    [
      'Abgrenzung nach übereinstimmenden Körpermerkmalen',
      'Fortpflanzungsgemeinschaft, die sich mit anderen nicht erfolgreich kreuzt',
      'Abgrenzung nach der Rolle und Nische im Ökosystem',
      'Linie gemeinsamer Abstammung mit eigenen abgeleiteten Merkmalen',
    ],
    'Alle Lebewesen, die im selben Gebiet vorkommen',
    'Jeder Artbegriff wählt ein anderes Kriterium und hat eigene Stärken und Grenzen. Fossilien lassen sich nur morphologisch einordnen, Bakterien oft nur molekular.',
    'In der Biologie gibt es kein einzelnes Artkonzept, das für alle Organismengruppen gleich gut passt. Welches Konzept sinnvoll ist, hängt von der Fragestellung und von den verfügbaren Daten ab.',
  ),
  bd.classify(
    'artbegriff~szen',
    'Gehören die beiden Gruppen nach dem biologischen Artbegriff zur selben Art? Ordne zu.',
    ['Dieselbe Art', 'Verschiedene Arten'],
    [
      ['Zwei Hunderassen, deren Nachkommen sich uneingeschränkt fortpflanzen', 0],
      ['Zwei Eidechsenpopulationen an getrennten Berghängen, die im Labor fruchtbare Junge haben', 0],
      ['Zwei Fischpopulationen, die sich im Freiland regelmäßig paaren und fruchtbare Junge haben', 0],
      ['Pferd und Esel, deren Maultiere unfruchtbar sind', 1],
      ['Zwei Froschgruppen, die sich paaren, deren Embryonen aber alle früh absterben', 1],
      ['Zwei Fischgruppen, die im Freiland nie gemeinsam ablaichen und deren Bastarde steril sind', 1],
    ],
    'Entscheidend ist, ob ein Genfluss mit fruchtbaren Nachkommen stattfindet. Unfruchtbare oder nicht lebensfähige Bastarde zeigen eine reproduktive Isolation.',
    'Der biologische Artbegriff stützt sich auf Fortpflanzungsgemeinschaften. Er stößt bei Organismen mit ungeschlechtlicher Fortpflanzung und bei Fossilien an Grenzen.',
  ),
  bd.classify(
    'wert',
    'Welche Begründung für den Wert der Biodiversität liegt vor? Ordne zu.',
    ['Direkter Nutzen für den Menschen', 'Ökosystemleistung', 'Eigenwert und ästhetischer Wert'],
    [
      ['Wirkstoffe aus Pflanzen für Arzneimittel', 0],
      ['Wildformen als Genreservoir für die Pflanzenzüchtung', 0],
      ['Bestäubung von Obstblüten durch Wildbienen', 1],
      ['Filterung von Wasser in Auen und Mooren', 1],
      ['Anspruch von Arten auf Existenz unabhängig vom Nutzen für uns', 2],
      ['Schönheit und Erlebniswert einer vielfältigen Landschaft', 2],
    ],
    'Arzneistoffe und Züchtungsmaterial werden unmittelbar genutzt. Bestäubung und Wasserreinigung sind Leistungen des Ökosystems, Eigenwert und Schönheit sind ethische und ästhetische Argumente.',
    'Der Wert der Biodiversität lässt sich aus verschiedenen Gesichtspunkten begründen. Sie schließen sich nicht aus und werden in Naturschutzentscheidungen gemeinsam abgewogen.',
  ),
  bd.curve(
    'artareal~kurve',
    'Die Art-Areal-Beziehung beschreibt, wie viele Arten ein Gebiet bei gegebener Größe beherbergt. Sie wird in der Inselbiogeografie und bei der Planung von Schutzgebieten verwendet.',
    {
      question:
        'Auf Inseln hängt die Artenzahl S von der Fläche A ab. In dieser Aufgabe gilt S = 10 · A^0,25 (A in km²). Zeichne die Artenzahl für Flächen von 0 bis 80 km².',
      xAxis: { min: 0, max: 80, step: 10, label: 'Inselfläche in km²' },
      yAxis: { min: 0, max: 35, step: 5, label: 'Artenzahl' },
      target: { type: 'samples', points: samples(artAreal, 0, 80, 80) },
      tolerance: { abs: 3 },
      xTolerance: 0.05,
      features: [
        { type: 'monotonic', dir: 'increasing', from: 0, to: 80 },
        { type: 'passesThrough', x: 16, y: 20, tolX: 4, tolY: 3 },
      ],
      solution: 'Die Kurve steigt zuerst steil und flacht dann ab: bei 16 km² etwa 20 Arten, bei 80 km² etwa 30 Arten.',
      explanation:
        'Mit wachsender Fläche kommen immer weniger neue Arten hinzu. Eine Verdopplung der Fläche erhöht die Artenzahl nur um etwa ein Fünftel.',
    },
  ),
  bd.calc(
    'artareal~rechnen',
    'Für eine Inselgruppe gilt in dieser Aufgabe S = 6 · √A (A in km², S = Artenzahl). Wie viele Arten sind auf einer Insel von 25 km² zu erwarten?',
    30,
    'Arten',
    '6 · √25 = 6 · 5 = 30',
    'Die Wurzel aus 25 ist 5, mal 6 ergibt 30 Arten.',
    'Mit Formeln dieser Art schätzt man ab, wie viele Arten ein Gebiet langfristig tragen kann. Der Exponent hängt von der Artengruppe und der Region ab.',
  ),
  bd.text(
    'genpool',
    'Wie heißt die Gesamtheit aller Allele aller Individuen einer Population? Gib einen Begriff ein.',
    ['Genpool', 'Gen-Pool', 'Genvorrat'],
    'Genpool',
    'Der Genpool umfasst alle Allele aller Gene einer Fortpflanzungsgemeinschaft. Seine Zusammensetzung kann sich von Generation zu Generation ändern.',
    'Der Begriff beschreibt die genetische Ausstattung einer Fortpflanzungsgemeinschaft als Ganzes. Veränderungen dieser Ausstattung über Generationen sind der Gegenstand der Populationsgenetik.',
  ),
  bd.cause(
    'artenschwund',
    'Welche Folge hat der Verlust von Vielfalt? Ordne jeder Ursache die passende Folge zu. Eine Folge bleibt übrig.',
    [
      ['Eine Population schrumpft auf wenige Tiere', 'Inzucht nimmt zu und die genetische Vielfalt sinkt'],
      ['In einer Region sterben Wildbienen aus', 'Viele Wildpflanzen setzen weniger Früchte an'],
      ['Ein Acker wird nur mit einer Sorte bepflanzt', 'Ein einzelner Erreger kann den ganzen Bestand treffen'],
    ],
    ['Die Zahl der Nahrungsbeziehungen im Ökosystem nimmt zu'],
    'Wenige Individuen tragen wenige Allele weiter, ohne Bestäuber fehlt die Befruchtung der Blüten, und gleichartige Pflanzen sind für denselben Erreger gleich anfällig.',
    'Biodiversität stabilisiert Ökosysteme, weil verschiedene Arten und Allele Störungen unterschiedlich verkraften. Fällt Vielfalt weg, sinkt häufig die Fähigkeit, auf Veränderungen zu reagieren.',
  ),
  bd.multi(
    'artbegriff~multi',
    'Welche Beobachtungen sprechen dafür, dass zwei Populationen zur selben Art gehören? Wähle alle zutreffenden aus.',
    [
      'Sie paaren sich im Freiland miteinander und die Nachkommen sind fruchtbar',
      'Allele werden regelmäßig zwischen den Populationen ausgetauscht',
      'Es gibt Zwischenformen, die auf laufenden Genfluss hinweisen',
    ],
    [
      'Beide Gruppen ernähren sich von denselben Pflanzen',
      'Beide Gruppen leben im selben Klimabereich',
      'Beide Gruppen haben dieselbe durchschnittliche Körpergröße',
    ],
    'Für den populationsgenetischen Artbegriff zählt der tatsächliche Genfluss. Gemeinsame Nahrung, Klima oder Größe zeigen nur ähnliche Umweltansprüche.',
    'Ob zwei Populationen zu einer Art gehören, wird über ihre Fortpflanzungsbeziehungen beurteilt. Ökologische Ähnlichkeit kann auch bei verschiedenen Arten vorkommen.',
  ),
  bd.cloze(
    'oekoleist~cloze',
    'Ergänze den Satz.',
    'Leistungen der Natur, die dem Menschen nützen, etwa die Bestäubung von Blüten oder die Reinigung von Wasser, heißen ___. Sie hängen davon ab, wie ___ ein Ökosystem ist.',
    [
      ['Ökosystemleistungen', 'Ökosystemdienstleistungen', 'Ökosystemleistung', 'Ökosystemdienstleistung'],
      ['artenreich', 'vielfältig', 'divers'],
    ],
    'Intakte, vielfältige Ökosysteme erbringen mehr und stabilere Leistungen als verarmte.',
    'Der Begriff verbindet Naturschutz mit dem Nutzen für den Menschen. Er wird bei politischen Entscheidungen zum Landschaftsschutz verwendet.',
  ),
  bd.mc(
    'tropen~mc',
    'Tropische Regenwälder beherbergen deutlich mehr Arten als Wälder der gemäßigten Zone. Welche Erklärung wird in der Ökologie angeführt?',
    'Über lange Zeit stabile, warme und feuchte Bedingungen und ein großes Angebot an Nischen erlauben viele spezialisierte Arten.',
    [
      'Tropische Böden sind außergewöhnlich nährstoffreich, daher gibt es dort kaum Konkurrenz um Ressourcen.',
      'In den Tropen gibt es kaum Fressfeinde, deshalb können sich alle Arten ungehindert ausbreiten.',
      'Tropische Tiere leben besonders lange, deshalb sterben dort praktisch keine Arten aus.',
    ],
    'Klimatische Stabilität, hohe Einstrahlung und die vielen ökologischen Nischen im Stockwerkbau des Waldes erlauben das Nebeneinander vieler Arten. Die Böden der Tropen sind dagegen meist nährstoffarm.',
    'Der Artenreichtum nimmt vom Äquator zu den Polen hin im Mittel ab. Dafür werden mehrere Hypothesen diskutiert, die sich teilweise ergänzen.',
  ),
  bd.multi(
    'oekoleist~multi',
    'Welche Beispiele sind Ökosystemleistungen? Wähle alle zutreffenden aus.',
    [
      'Hochwasserrückhalt durch naturnahe Auen',
      'Kohlenstoffspeicherung in intakten Mooren',
      'Bestäubung von Nutzpflanzen durch Insekten',
    ],
    [
      'Düngung eines Ackers mit Mineraldünger',
      'Bau eines Stausees für ein Wasserkraftwerk',
      'Anlage eines Parkplatzes aus Asphalt',
    ],
    'Auen, Moore und Insekten erbringen Leistungen durch natürliche Prozesse. Düngung, Stauseen und Asphalt sind technische Eingriffe des Menschen.',
    'Ökosystemleistungen werden nach Versorgung, Regulation und kulturellem Nutzen eingeteilt. Sie entstehen ohne gezielte technische Herstellung.',
  ),
  bd.match(
    'popgen-begriffe',
    'Ordne den Begriff der Populationsgenetik seiner Bedeutung zu. Eine Bedeutung passt zu keinem Begriff.',
    ['Allelfrequenz', 'Genotypfrequenz', 'Genfluss', 'Population'],
    [
      'Anteil eines Allels an allen Allelen dieses Gens',
      'Anteil eines Genotyps an allen Individuen',
      'Austausch von Allelen zwischen Populationen',
      'Fortpflanzungsgemeinschaft in einem Gebiet',
    ],
    'Anzahl der Arten pro Flächeneinheit',
    'Allelfrequenz und Genotypfrequenz werden als Anteile zwischen 0 und 1 oder in Prozent angegeben. Genfluss entsteht durch Wanderung von Individuen oder Pollen zwischen Populationen.',
    'Die Populationsgenetik beschreibt Evolution als Veränderung von Häufigkeiten im Genpool. Ihre Grundbegriffe erlauben es, Veränderungen zu messen.',
  ),
  bd.calc(
    'simpson',
    'In einer Probefläche wurden 100 Individuen gezählt: 50 der Art A, 30 der Art B und 20 der Art C. Der Simpson-Index ist D = Σ p² (p = Anteil jeder Art). Berechne 1 − D.',
    0.62,
    '',
    'D = 0,5² + 0,3² + 0,2² = 0,25 + 0,09 + 0,04 = 0,38; 1 − D = 0,62',
    'Die Anteile werden quadriert und summiert; das Ergebnis wird von 1 abgezogen. Je näher 1 − D an 1 liegt, desto höher ist die Diversität.',
    'Diversitätsindizes berücksichtigen nicht nur die Artenzahl, sondern auch die Häufigkeitsverteilung. Zwei Flächen mit gleicher Artenzahl können sich deshalb deutlich unterscheiden.',
    0.001,
  ),
  bd.curve(
    'tropen~kurve',
    'Die Artenvielfalt ist auf der Erde nicht gleichmäßig verteilt. Sie hängt unter anderem von der Einstrahlung und der Dauer der Vegetationsperiode ab.',
    {
      question:
        'Zeichne qualitativ, wie sich die Zahl der Baumarten pro Hektar mit zunehmender geografischer Breite vom Äquator (0°) bis 80° verändert.',
      xAxis: { min: 0, max: 80, step: 20, label: 'Geografische Breite in °' },
      yAxis: { min: 0, max: 100, step: 20, label: 'Artenzahl (relativ)' },
      sample: samples(tropenGradient, 0, 80, 40),
      features: [
        { type: 'monotonic', dir: 'decreasing', from: 0, to: 80, minChange: 40 },
        { type: 'startsAt', y: 100, tol: 25 },
        { type: 'endsAt', y: 5, tol: 25 },
      ],
      solution: 'Die Kurve fällt vom Äquator zu den Polen hin ab: viele Arten in niedrigen Breiten, wenige in hohen.',
      explanation: 'Dieses Muster heißt Breitengradient der Artenvielfalt und gilt für viele Organismengruppen.',
    },
  ),
)

// ═══ Artbildung und Selektion ════════════════════════════════════════════════

const ab = bank12('ergB', 'artb', 'Wikipedia: Synthetische Evolutionstheorie', 'https://de.wikipedia.org/wiki/Synthetische_Evolutionstheorie')

const selRez = (n: number): number => 1 / (2 + n)
const resist = (t: number): number => 100 / (1 + 99 * Math.exp(-0.6 * t))

const ARTBILDUNG = gen(
  ab.calc(
    'allelfreq',
    'In einer Population von 100 Individuen wurden die Genotypen gezählt: 50 AA, 40 Aa und 10 aa. Wie viel Prozent aller Allele dieses Gens sind A?',
    70,
    '%',
    '(2 · 50 + 40) / 200 = 0,7 = 70 %',
    'Die 50 AA-Individuen tragen 100 A-Allele, die 40 Aa-Individuen 40 weitere. Von insgesamt 200 Allelen sind 140 vom Typ A.',
    'Jedes diploide Individuum besitzt pro Gen zwei Allele, in 100 Individuen liegen also doppelt so viele Allele vor. Die Allelfrequenz beschreibt den Anteil eines Allels am Genpool.',
  ),
  ab.calc(
    'hw~heterozygote',
    'In einer großen Population im Hardy-Weinberg-Gleichgewicht haben 4 % der Individuen den Genotyp aa. Wie viel Prozent der Individuen sind Aa (heterozygot)?',
    32,
    '%',
    'q² = 0,04, q = 0,2, p = 0,8; 2pq = 2 · 0,8 · 0,2 = 0,32 = 32 %',
    'Aus q² = 0,04 folgt q = 0,2 und damit p = 0,8. Der Anteil der Heterozygoten ist 2pq = 0,32.',
    'Das Hardy-Weinberg-Gesetz verbindet Allel- und Genotypfrequenzen: p² + 2pq + q² = 1 mit p + q = 1. Es gilt nur, wenn keine evolutionären Faktoren wirken.',
  ),
  ab.calc(
    'hw~traeger',
    'Eine rezessive Erbkrankheit (Genotyp aa) tritt in dieser Aufgabe bei 1 von 2500 Neugeborenen auf. Wie viele heterozygote Träger (Aa) sind unter 10 000 Personen zu erwarten, wenn das Hardy-Weinberg-Gleichgewicht gilt?',
    392,
    'Personen',
    'q² = 0,0004, q = 0,02, p = 0,98; 2pq = 0,0392; 0,0392 · 10 000 = 392',
    'Aus der Häufigkeit q² der Erkrankten ergibt sich q = 0,02. Der Anteil der Träger beträgt 2pq = 2 · 0,98 · 0,02 = 0,0392, also 392 von 10 000.',
    'Bei rezessiven Erbkrankheiten sind die meisten Allelträger gesund, weil sie heterozygot sind. Deshalb ist die Zahl der Träger deutlich größer als die Zahl der Erkrankten.',
  ),
  ab.calc(
    'mutation',
    'Die Mutationsrate eines Gens beträgt in dieser Aufgabe 2 · 10⁻⁵ je Gamete und Generation. In einer Population entstehen 500 000 Gameten. Wie viele neue Mutationen dieses Gens sind pro Generation zu erwarten?',
    10,
    'Mutationen',
    '2 · 10⁻⁵ · 500 000 = 10',
    'Die erwartete Zahl ergibt sich aus Rate mal Gametenzahl: 0,00002 · 500 000 = 10.',
    'Mutationen entstehen ungerichtet und mit geringer Wahrscheinlichkeit je Gen. In großen Populationen treten sie dennoch in jeder Generation auf und liefern neues Material für die Selektion.',
  ),
  ab.calc(
    'selektionskoeffizient',
    'Individuen mit den Genotypen AA und Aa haben im Mittel 20 überlebende Nachkommen, Individuen mit aa nur 14. Die relative Fitness w ist auf den besten Genotyp bezogen, der Selektionskoeffizient ist s = 1 − w. Wie groß ist s für aa in Prozent?',
    30,
    '%',
    'w = 14 / 20 = 0,7; s = 1 − 0,7 = 0,3 = 30 %',
    'Die relative Fitness von aa beträgt 14 / 20 = 0,7. Der Selektionskoeffizient ist die Differenz zu 1, also 0,3.',
    'Die Fitness eines Genotyps misst seinen Beitrag zur nächsten Generation. Der Selektionskoeffizient beschreibt, wie stark ein Genotyp im Vergleich zum besten Genotyp benachteiligt ist.',
  ),
  ab.curve(
    'selektion-rezessiv',
    'Selektion greift am Phänotyp an. Bei rezessiven Allelen zeigt sich der Phänotyp nur im homozygoten Zustand.',
    {
      question:
        'Aa-Tiere sind gesund, aa-Tiere pflanzen sich nicht fort. Die Häufigkeit q des Allels a ändert sich nach q(n+1) = q(n) / (1 + q(n)); zu Beginn ist q = 0,5. Zeichne q über 10 Generationen.',
      xAxis: { min: 0, max: 10, step: 2, label: 'Generation' },
      yAxis: { min: 0, max: 0.5, step: 0.1, label: 'Allelfrequenz q' },
      target: { type: 'samples', points: samples(selRez, 0, 10, 40) },
      tolerance: { abs: 0.05 },
      xTolerance: 0.04,
      features: [
        { type: 'monotonic', dir: 'decreasing', from: 0, to: 10, minChange: 0.2 },
        { type: 'startsAt', y: 0.5, tol: 0.06 },
      ],
      solution: 'Die Kurve fällt von 0,5 auf etwa 0,08 und wird dabei immer flacher (q = 1 / (2 + n)).',
      explanation:
        'Das Allel bleibt in heterozygoten Trägern verborgen und ist deshalb für die Selektion nicht erreichbar. Je seltener es wird, desto kleiner ist der Anteil der aa-Tiere und desto langsamer sinkt q.',
    },
  ),
  ab.curve(
    'resistenz',
    'Antibiotika töten empfindliche Bakterien und lassen Träger eines Resistenzallels überleben. Diese vermehren sich dann stärker.',
    {
      question:
        'Ein Antibiotikum wirkt dauerhaft auf eine Bakterienpopulation. Zu Beginn tragen 1 % der Bakterien ein Resistenzallel. In dieser Aufgabe sind nach etwa 8 Zeiteinheiten 50 % erreicht. Zeichne den Anteil resistenter Bakterien über 16 Zeiteinheiten.',
      xAxis: { min: 0, max: 16, step: 2, label: 'Zeit in Zeiteinheiten' },
      yAxis: { min: 0, max: 100, step: 20, label: 'Resistente Bakterien in %' },
      target: { type: 'samples', points: samples(resist, 0, 16, 64) },
      tolerance: { abs: 10 },
      xTolerance: 0.05,
      keyXs: [8],
      features: [
        { type: 'monotonic', dir: 'increasing', from: 0, to: 16, minChange: 50 },
        { type: 'startsAt', y: 1, tol: 8 },
        { type: 'endsAt', y: 100, tol: 10 },
      ],
      solution: 'S-förmige Kurve: zuerst langsamer Anstieg ab 1 %, steiler Anstieg um 50 % bei etwa 8 Zeiteinheiten, dann Annäherung an 100 %.',
      explanation: 'Zu Beginn sind resistente Bakterien selten und nehmen daher in absoluten Zahlen langsam zu. Später überwiegen sie, und der Anteil nähert sich 100 %.',
    },
  ),
  ab.classify(
    'zufall-gerichtet',
    'Wirkt der Vorgang zufällig oder gerichtet durch Umweltbedingungen? Ordne zu.',
    ['Zufällig (ohne Richtung)', 'Gerichtet durch Umweltbedingungen'],
    [
      ['Eine Punktmutation entsteht bei der Replikation', 0],
      ['Nach einem Waldbrand überleben zufällig nur wenige Tiere einer Population', 0],
      ['Chromosomen werden bei der Meiose zufällig auf die Keimzellen verteilt', 0],
      ['Fressfeinde erbeuten schlecht getarnte Beute häufiger', 1],
      ['Antibiotika töten empfindliche Bakterien und lassen resistente überleben', 1],
      ['Trockenheit begünstigt Pflanzen mit tiefen Wurzeln', 1],
    ],
    'Mutation, Rekombination und Gendrift sind ungerichtet. Selektion hängt davon ab, welche Merkmale unter den gegebenen Bedingungen mehr Nachkommen ermöglichen.',
    'Veränderungen im Erbgut entstehen unabhängig davon, ob sie nützlich sind. Ob ein Allel häufiger wird, hängt auch von den Bedingungen der Umwelt ab.',
  ),
  ab.match(
    'faktoren',
    'Ordne den Evolutionsfaktor seiner Wirkung zu. Eine Wirkung passt zu keinem Faktor.',
    ['Mutation', 'Rekombination', 'Selektion', 'Gendrift'],
    [
      'Zufällige Veränderung der Erbinformation, die neue Allele schafft',
      'Neukombination vorhandener Allele bei Meiose und Befruchtung',
      'Unterschiedlicher Fortpflanzungserfolg durch Merkmale in einer Umwelt',
      'Zufällige Schwankung der Allelfrequenzen, vor allem in kleinen Populationen',
    ],
    'Vererbung von Merkmalen, die ein Tier durch Gebrauch erworben hat',
    'Mutation liefert neue Allele, Rekombination neue Kombinationen. Selektion und Gendrift verändern die Häufigkeiten vorhandener Allele.',
    'Die synthetische Evolutionstheorie verbindet Darwins Selektionsgedanken mit der Genetik. Evolution ist darin eine Veränderung der Allelfrequenzen in Populationen.',
  ),
  ab.cause(
    'drift-fluss',
    'Welche genetische Folge hat das Ereignis? Ordne jeder Ursache die passende Folge zu. Eine Folge bleibt übrig.',
    [
      ['Eine Population schrumpft durch ein Ereignis auf wenige Tiere (Flaschenhals)', 'Zufällig gehen Allele verloren, die genetische Vielfalt sinkt'],
      ['Wenige Individuen besiedeln eine Insel (Gründereffekt)', 'Die Allelfrequenzen weichen von denen der Ausgangspopulation ab'],
      ['Individuen wandern regelmäßig zwischen zwei Populationen', 'Die Populationen bleiben genetisch ähnlich (Genfluss)'],
    ],
    ['Alle neuen Mutationen sind vorteilhaft und setzen sich schnell durch'],
    'Bei kleinen Stichproben der Allele sind Zufallsabweichungen groß. Wanderung gleicht dagegen Unterschiede zwischen Populationen aus.',
    'Zufall und Wanderung beeinflussen den Genpool unabhängig von Vorteilen oder Nachteilen einzelner Allele. Kleine Populationen sind für solche Effekte besonders anfällig.',
  ),
  ab.classify(
    'isolation',
    'Wirkt die Fortpflanzungsbarriere vor oder nach der Bildung der Zygote? Ordne zu.',
    ['Präzygotisch (vor der Zygotenbildung)', 'Postzygotisch (nach der Zygotenbildung)'],
    [
      ['Zwei Froschpopulationen laichen zu verschiedenen Jahreszeiten', 0],
      ['Männchen erkennen den Balzgesang der anderen Gruppe nicht', 0],
      ['Die Blütenform passt nur zu einer bestimmten Bestäuberart', 0],
      ['Die Zygote entsteht, der Embryo stirbt aber früh', 1],
      ['Die Bastarde sind lebensfähig, aber unfruchtbar', 1],
      ['Die Bastarde sind schwächer und paaren sich seltener', 1],
    ],
    'Zeitliche, verhaltensbedingte und mechanische Barrieren verhindern die Paarung oder Befruchtung. Hybridsterblichkeit und Hybridunfruchtbarkeit wirken erst danach.',
    'Fortpflanzungsbarrieren verhindern den Genfluss zwischen Populationen. Sie wirken an verschiedenen Stellen im Lebenszyklus.',
  ),
  ab.sort(
    'allopatrisch~sort',
    'Ordne die Schritte der allopatrischen Artbildung.',
    [
      'Eine Barriere wie ein Gebirge oder ein Meeresarm teilt eine Population in zwei Teilpopulationen.',
      'Der Genfluss zwischen den Teilpopulationen bricht ab.',
      'Mutation, Selektion und Gendrift wirken in beiden Teilpopulationen unabhängig.',
      'Die genetischen Unterschiede nehmen im Lauf der Generationen zu.',
      'Zwischen den Teilpopulationen entstehen Fortpflanzungsbarrieren.',
      'Treffen die Gruppen wieder aufeinander, kreuzen sie sich nicht mehr: Es sind zwei Arten entstanden.',
    ],
    'Räumliche Trennung unterbricht den Genfluss. Danach summieren sich unabhängige Veränderungen, bis die Gruppen reproduktiv isoliert sind.',
    'Diese Form der Artbildung gilt als die häufigste. Ein bekanntes Beispiel sind die Darwinfinken der Galápagos-Inseln.',
  ),
  ab.mc(
    'polyploidie',
    'Bei Pflanzen kann Artbildung auch ohne geografische Trennung ablaufen. Wie funktioniert die Artbildung durch Polyploidisierung?',
    'Der Chromosomensatz verdoppelt sich, die Nachkommen können sich mit der Ausgangsart nicht mehr erfolgreich kreuzen und sind sofort isoliert.',
    [
      'Ein Fluss trennt die Population, und die Teilpopulationen entwickeln sich über viele Generationen auseinander.',
      'Zwei Arten kreuzen sich regelmäßig, bis ihre Allele vollständig durchmischt sind und die Unterschiede verschwinden.',
      'Ein Gen mutiert in allen Individuen gleichzeitig, wodurch die gesamte Population ihr Aussehen verändert.',
    ],
    'Eine Verdopplung des Chromosomensatzes führt zu Nachkommen, deren Kreuzung mit der Ausgangsart meist Nachkommen mit ungeraden Chromosomensätzen liefert, die unfruchtbar sind. So entsteht eine Fortpflanzungsbarriere in einer einzigen Generation.',
    'Neue Arten entstehen nicht nur durch räumliche Trennung. Bei Pflanzen sind Chromosomenmutationen ein häufiger Weg zur sympatrischen Artbildung.',
  ),
  ab.mc(
    'koevolution',
    'Welches Beispiel beschreibt Koevolution?',
    'Wo Molche stark giftig sind, überleben Strumpfbandnattern mit hoher Giftresistenz, wodurch wiederum Molche mit noch stärkerem Gift im Vorteil sind.',
    [
      'Eine Pflanzenart breitet sich in einem neuen Gebiet aus und verdrängt dort eine einheimische Art vollständig.',
      'Zwei Arten besiedeln denselben Lebensraum, nutzen aber unterschiedliche Nahrung und weichen sich dadurch aus.',
      'Ein Raubtier erbeutet überwiegend kranke Tiere, sodass in der Beutepopulation weniger Erreger kursieren.',
    ],
    'Bei Koevolution wirken zwei Arten wechselseitig als Selektionsfaktor aufeinander. Dadurch verändern sich Merkmale beider Partner in Abhängigkeit voneinander.',
    'Koevolution tritt bei Räuber-Beute-Beziehungen, Wirt-Parasit-Beziehungen und Symbiosen auf. Sie kann zu engen Anpassungen der Partner aneinander führen.',
  ),
  ab.text(
    'drift',
    'Wie nennt man die zufällige Veränderung von Allelfrequenzen, die besonders in kleinen Populationen stark ausfällt? Gib einen Begriff ein.',
    ['Gendrift', 'Genetische Drift', 'Drift', 'Gen-Drift'],
    'Gendrift',
    'Bei der Gendrift entscheidet der Zufall, welche Allele an die nächste Generation weitergegeben werden. In kleinen Populationen kann ein Allel dadurch ganz verloren gehen oder alle anderen verdrängen.',
    'Zufallsereignisse beeinflussen, welche Individuen sich fortpflanzen. Je weniger Individuen eine Population hat, desto stärker wirken sich diese Zufälle aus.',
  ),
  ab.cloze(
    'allopatrisch~cloze',
    'Ergänze den Satz.',
    'Bei der ___ Artbildung trennt eine geografische Barriere die Population, bei der ___ Artbildung entstehen neue Arten im selben Gebiet.',
    [
      ['allopatrischen', 'allopatrisch'],
      ['sympatrischen', 'sympatrisch'],
    ],
    'Die Vorsilben beschreiben die räumliche Lage: allo bedeutet anders, sym bedeutet zusammen.',
    'Ob Populationen räumlich getrennt sind, entscheidet über die Art des Genflusses. Beide Wege führen zur reproduktiven Isolation.',
  ),
  ab.multi(
    'hw~voraussetzungen',
    'Welche Bedingungen müssen für das Hardy-Weinberg-Gleichgewicht erfüllt sein? Wähle alle zutreffenden aus.',
    [
      'Die Population ist sehr groß',
      'Die Paarung erfolgt zufällig, unabhängig vom Genotyp',
      'Es wirkt keine Selektion auf die betrachteten Allele',
      'Es gibt weder Zuwanderung noch Abwanderung',
    ],
    [
      'Die Population ist in kleine, isolierte Gruppen geteilt',
      'Ein Allel mutiert regelmäßig in das andere',
      'Individuen paaren sich bevorzugt mit gleichen Genotypen',
    ],
    'Das Hardy-Weinberg-Gleichgewicht beschreibt einen Idealzustand ohne Evolution. Jede Verletzung der Bedingungen kann Allelfrequenzen verändern.',
    'In der Natur sind die Bedingungen nie vollständig erfüllt. Abweichungen vom Gleichgewicht zeigen deshalb an, dass evolutionäre Faktoren wirken.',
  ),
)

// ═══ Erhalt der Biodiversität ════════════════════════════════════════════════

const sc = bank12('ergB', 'schutz', 'Wikipedia: Naturschutz', 'https://de.wikipedia.org/wiki/Naturschutz')

const wieder = (t: number): number => 200 / (1 + 9 * Math.exp(-0.5 * t))

const SCHUTZ = gen(
  sc.classify(
    'ursachen',
    'Welche Gefährdungsursache liegt vor? Ordne zu.',
    ['Zerstörung und Zerschneidung von Lebensräumen', 'Übernutzung', 'Eingeschleppte Arten', 'Verschmutzung und Nährstoffeintrag'],
    [
      ['Trockenlegung von Mooren für Ackerland', 0],
      ['Autobahnbau, der Wälder in kleine Inseln teilt', 0],
      ['Überfischung von Kabeljaubeständen', 1],
      ['Wilderei auf Nashörner wegen des Horns', 1],
      ['Ausbreitung der Wasserhyazinthe in tropischen Gewässern', 2],
      ['Nilbarsch im Viktoriasee', 2],
      ['Stickstoffeintrag aus der Landwirtschaft in Magerrasen', 3],
      ['Eintrag von Pflanzenschutzmitteln in Bäche', 3],
    ],
    'Am stärksten wirken weltweit der Verlust und die Zerstückelung von Lebensräumen. Dazu kommen Übernutzung, invasive Arten und Schadstoffe, oft in Kombination.',
    'Die Gefährdung von Arten hat meist mehrere Ursachen gleichzeitig. Maßnahmen zum Schutz müssen daher an mehreren Stellen ansetzen.',
  ),
  sc.sort(
    'rote-liste',
    'Ordne vier Gefährdungskategorien der Roten Listen von der stärksten zur schwächsten Gefährdung.',
    ['Vom Aussterben bedroht', 'Stark gefährdet', 'Gefährdet', 'Vorwarnliste'],
    'Die Kategorien reichen von unmittelbarer Bedrohung bis zur Warnstufe, in der Arten zwar noch häufig sind, aber deutlich zurückgehen.',
    'Rote Listen bewerten den Gefährdungsgrad von Arten nach Bestandsgröße und Bestandsentwicklung. Sie werden für einzelne Länder und weltweit regelmäßig aktualisiert.',
  ),
  sc.match(
    'instrumente',
    'Ordne das Schutzinstrument seiner Bedeutung zu. Eine Bedeutung passt zu keinem Instrument.',
    ['CITES', 'Biodiversitätskonvention', 'Natura 2000', 'Rote Liste'],
    [
      'Regelt den internationalen Handel mit gefährdeten Arten',
      'Völkerrechtlicher Vertrag zu Schutz, nachhaltiger Nutzung und gerechtem Vorteilsausgleich',
      'Europäisches Netz von Schutzgebieten nach FFH- und Vogelschutzrichtlinie',
      'Fachliche Einstufung des Gefährdungsgrades von Arten',
    ],
    'Weltweites Verbot jeder Nutzung von Wäldern und Meeren',
    'Die Instrumente wirken auf verschiedenen Ebenen: global, europäisch und fachlich. Gesetze, Verträge und Bewertungen ergänzen sich.',
    'Der Schutz der Biodiversität wird durch internationale Vereinbarungen, Gesetze der Staaten und fachliche Bewertungen getragen. Die Konvention von Rio de Janeiro 1992 war ein wichtiger Meilenstein.',
  ),
  sc.classify(
    'in-ex-situ',
    'Findet der Schutz am natürlichen Standort oder außerhalb des Lebensraums statt? Ordne zu.',
    ['Am natürlichen Standort (in situ)', 'Außerhalb des Lebensraums (ex situ)'],
    [
      ['Ausweisung eines Naturschutzgebiets für Auerhühner', 0],
      ['Wildtierbrücke über eine Autobahn', 0],
      ['Extensive Beweidung eines Trockenrasens', 0],
      ['Samenbank für gefährdete Wildpflanzen', 1],
      ['Zuchtprogramm im Zoo für das Przewalski-Pferd', 1],
      ['Tiefgefrorene Gewebeproben seltener Arten', 1],
    ],
    'In-situ-Schutz erhält Art und Lebensraum zusammen. Ex-situ-Schutz sichert Individuen oder Erbgut außerhalb und ist eine Ergänzung.',
    'Der Schutz am Standort hat Vorrang, weil er auch Wechselbeziehungen und Evolutionsprozesse erhält. Zuchtprogramme und Genbanken dienen als Absicherung.',
  ),
  sc.calc(
    'art-areal-verlust',
    'Für die Artenzahl S eines Lebensraums gilt in dieser Aufgabe S = c · A^0,25 (A = Fläche). Durch Rodung schrumpft die Fläche auf ein Sechzehntel. Wie viel Prozent der ursprünglichen Arten bleiben langfristig erhalten?',
    50,
    '%',
    '(1/16)^0,25 = 1/2 = 50 %',
    'Die vierte Wurzel aus 1/16 ist 1/2, denn (1/2)⁴ = 1/16. Es bleibt also die Hälfte der Arten.',
    'Nach der Art-Areal-Beziehung sinkt die Artenzahl bei Flächenverlust langsamer als die Fläche. Der Verlust wird trotzdem oft erst nach Jahrzehnten sichtbar.',
  ),
  sc.calc(
    'artenverlust',
    'Auf einer Probefläche wurden 1990 insgesamt 80 Vogelarten gezählt, 2020 nur noch 68. Wie viel Prozent der Arten sind verschwunden?',
    15,
    '%',
    '(80 − 68) / 80 = 12 / 80 = 0,15 = 15 %',
    'Zwölf von achtzig Arten sind nicht mehr vorhanden. Das entspricht 15 Prozent.',
    'Langzeitzählungen auf festen Probeflächen zeigen Bestandstrends. Aus ihnen werden Rote Listen und Schutzmaßnahmen abgeleitet.',
  ),
  sc.mc(
    'biotopverbund',
    'Straßen und Siedlungen teilen Waldgebiete in kleine Inseln. Welchen Nutzen haben Wanderkorridore und Grünbrücken?',
    'Tiere können zwischen Teilpopulationen wechseln, Allele werden ausgetauscht und die Gefahr von Inzucht sinkt.',
    [
      'Tiere werden von Straßen ferngehalten, sodass sie ihr Revier nie verlassen und länger leben.',
      'Die Brücken locken Fressfeinde an, die die Beutepopulation dadurch dauerhaft verkleinern.',
      'In den Korridoren entstehen durch erhöhte Mutationsraten besonders schnell neue Arten.',
    ],
    'Verbundene Lebensräume ermöglichen Wanderung und Wiederbesiedlung. Isolierte kleine Populationen verlieren dagegen genetische Vielfalt und sind anfälliger für Zufallsereignisse.',
    'Die Zerschneidung von Lebensräumen ist eine Hauptursache für den Rückgang vieler Arten. Biotopverbund-Konzepte sind deshalb in der Naturschutzplanung verankert.',
  ),
  sc.cause(
    'massnahmen',
    'Welche Wirkung haben die Naturschutzmaßnahmen? Ordne jeder Maßnahme die passende Wirkung zu. Eine Wirkung bleibt übrig.',
    [
      ['Ein begradigter Bach wird renaturiert', 'Es entstehen vielfältige Strukturen, in denen mehr Larven- und Fischarten leben'],
      ['Wiesen werden nur ein- bis zweimal pro Jahr gemäht', 'Blühpflanzen können aussamen und Insekten finden länger Nahrung'],
      ['Fischereiquoten werden auf den Bestand abgestimmt', 'Fischbestände können sich erholen'],
    ],
    ['Fremde Arten breiten sich schneller aus'],
    'Naturnahe Gewässer haben Kiesbänke, Prallhänge und Totholz. Späte und seltene Mahd lässt Pflanzen zur Samenreife kommen, und Quoten lassen genug Elterntiere im Bestand.',
    'Wirksamer Naturschutz setzt an den Ursachen der Gefährdung an. Viele Maßnahmen verbessern die Lebensbedingungen vieler Arten zugleich.',
  ),
  sc.mc(
    'hotspot',
    'Was versteht man unter einem Hotspot der Biodiversität?',
    'Eine Region mit mindestens 1500 endemischen Gefäßpflanzenarten, die mindestens 70 % ihrer ursprünglichen Vegetation verloren hat.',
    [
      'Ein Gebiet, in dem sich die meisten Touristen für Naturbeobachtungen versammeln und Eintritt zahlen.',
      'Ein Nationalpark mit dem höchsten gesetzlichen Schutzstatus, der von Menschen nicht betreten wird.',
      'Eine Region, in der gerade die meisten bisher unbekannten Arten entdeckt und beschrieben werden.',
    ],
    'Das Konzept wurde von Norman Myers entwickelt und mit zwei Schwellenwerten festgelegt. Nach der gängigen Auswertung erfüllen etwa drei Dutzend Regionen der Erde beide Bedingungen.',
    'Hotspots helfen, begrenzte Mittel des Naturschutzes dorthin zu lenken. Dort ist der Gewinn für den Erhalt der Arten am größten.',
  ),
  sc.multi(
    'agrar',
    'Welche Maßnahmen fördern die Biodiversität in Agrarlandschaften? Wähle alle zutreffenden aus.',
    [
      'Blühstreifen am Ackerrand anlegen',
      'Hecken und Feldraine erhalten',
      'Fruchtfolge mit mehreren Kulturpflanzen einhalten',
    ],
    [
      'Feuchte Senken entwässern und einebnen',
      'Große Flächen einheitlich mit einer Sorte bepflanzen',
      'Pflanzenschutzmittel großflächig vorbeugend ausbringen',
    ],
    'Strukturreiche Landschaften bieten Nahrung und Unterschlupf für viele Arten. Einheitliche Flächen und Chemikalien verringern die Vielfalt.',
    'Landwirtschaft nimmt in Mitteleuropa einen großen Teil der Fläche ein. Deshalb entscheidet ihre Bewirtschaftung stark über den Zustand der Artenvielfalt.',
  ),
  sc.text(
    'endemit',
    'Wie nennt man Arten, die nur in einem eng begrenzten Gebiet vorkommen, etwa auf einer Insel oder in einem Gebirge? Gib einen Begriff ein.',
    ['Endemiten', 'Endemit', 'endemisch', 'endemische Arten', 'endemische Art'],
    'Endemiten (endemische Arten)',
    'Solche Arten sind meist besonders gefährdet, weil ihr Vorkommen klein ist und ein einzelnes Ereignis den gesamten Bestand treffen kann.',
    'Inseln und isolierte Gebirge sind reich an Besonderheiten, weil dort Artbildung bei gleichzeitiger Abgrenzung vom Festland stattfindet. Das Aussterben einer solchen Art bedeutet ihren Verlust für die ganze Erde.',
  ),
  sc.cloze(
    'mvp',
    'Ergänze den Satz.',
    'Sinkt die Individuenzahl unter die ___, steigt die Gefahr von ___ und Zufallsereignissen, die die Population auslöschen können.',
    [
      ['Mindestpopulationsgröße', 'minimale Populationsgröße', 'minimale überlebensfähige Population', 'Mindestgröße'],
      ['Inzucht', 'Inzuchtdepression'],
    ],
    'Sehr kleine Populationen verlieren Allele durch Drift und tragen vermehrt schädliche Allele homozygot.',
    'Für Schutzprogramme wird abgeschätzt, wie viele Tiere für den langfristigen Erhalt nötig sind. Die Werte hängen von der Art und der Umwelt ab.',
  ),
  sc.curve(
    'wiederansiedlung',
    'Wiederansiedlungen sind ein Mittel des Artenschutzes, wenn Arten in einem Gebiet ausgestorben sind. Ob eine Population sich dauerhaft hält, hängt vom Angebot an Ressourcen und von der Zahl der Gründertiere ab.',
    {
      question:
        'Eine Population wird mit 20 Tieren in einem Schutzgebiet angesiedelt. In dieser Aufgabe beträgt die Tragfähigkeit des Gebiets 200 Tiere. Zeichne die Bestandsentwicklung über 20 Jahre.',
      xAxis: { min: 0, max: 20, step: 4, label: 'Zeit in Jahren' },
      yAxis: { min: 0, max: 250, step: 50, label: 'Individuenzahl' },
      target: { type: 'samples', points: samples(wieder, 0, 20, 80) },
      tolerance: { abs: 20 },
      xTolerance: 0.05,
      features: [
        { type: 'monotonic', dir: 'increasing', from: 0, to: 20, minChange: 100 },
        { type: 'startsAt', y: 20, tol: 20 },
        { type: 'approaches', y: 200, tol: 20 },
      ],
      solution: 'S-förmige Kurve von 20 Tieren bis zur Annäherung an etwa 200 Tiere.',
      explanation: 'Zunächst wächst der Bestand langsam, dann schneller. Mit wachsender Dichte begrenzen Nahrung und Raum das Wachstum, und die Kurve flacht bei der Tragfähigkeit ab.',
    },
  ),
  sc.match(
    'schutzgebiete',
    'Ordne die Schutzgebietskategorie ihrer Beschreibung zu. Eine Beschreibung passt zu keiner Kategorie.',
    ['Nationalpark', 'Naturschutzgebiet', 'Biosphärenreservat', 'Landschaftsschutzgebiet'],
    [
      'Große Fläche, in der natürliche Prozesse weitgehend ungestört ablaufen',
      'Meist kleinere Fläche mit strengem Schutz bestimmter Arten und Lebensräume',
      'Gebiet mit Kern-, Pflege- und Entwicklungszone für nachhaltiges Wirtschaften',
      'Großräumig, schützt das Landschaftsbild bei weitgehend erlaubter Nutzung',
    ],
    'Gebiet, in dem jede Nutzung dauerhaft untersagt ist und niemand Zutritt hat',
    'Die Kategorien unterscheiden sich in Größe, Schutzziel und erlaubter Nutzung. In Sachsen liegen unter anderem der Nationalpark Sächsische Schweiz und das Biosphärenreservat Oberlausitzer Heide- und Teichlandschaft.',
    'Schutzgebiete sind in Deutschland im Bundesnaturschutzgesetz geregelt. Die Bundesländer ergänzen sie durch eigene Vorschriften.',
  ),
  sc.multi(
    'neobiota',
    'Welche Aussagen zu invasiven gebietsfremden Arten sind richtig? Wähle alle zutreffenden aus.',
    [
      'Sie können einheimische Arten durch Konkurrenz oder Fraß verdrängen',
      'Sie breiten sich oft stark aus, wenn natürliche Gegenspieler fehlen',
      'Nicht jede gebietsfremde Art wird zum Problem',
    ],
    [
      'Alle eingeschleppten Arten verdrängen einheimische Arten',
      'Invasive Arten stammen immer aus den Tropen',
      'Gebietsfremde Arten verändern Nahrungsnetze nie',
    ],
    'Nur ein kleiner Teil der gebietsfremden Arten breitet sich massiv aus. Wo er es tut, kann er Lebensgemeinschaften deutlich verändern.',
    'Der Handel und Verkehr verbreitet Arten über natürliche Grenzen hinweg. Vorbeugung ist meist wirksamer als nachträgliche Bekämpfung.',
  ),
  sc.sort(
    'projekt',
    'Ordne die Schritte eines Artenschutzprojekts.',
    [
      'Bestandsaufnahme der Arten und Lebensräume',
      'Gefährdungsursachen analysieren',
      'Maßnahmen planen und umsetzen',
      'Erfolgskontrolle durch wiederholte Erfassung (Monitoring)',
    ],
    'Ohne Bestandsaufnahme und Ursachenanalyse lassen sich Maßnahmen nicht sinnvoll planen. Die Kontrolle zeigt, ob angepasst werden muss.',
    'Naturschutz arbeitet wie andere angewandte Wissenschaften in Zyklen aus Erfassen, Eingreifen und Überprüfen. Die Ergebnisse fließen in neue Planungen ein.',
  ),
)

// ═══ Verhaltensursachen und adaptiver Wert ═══════════════════════════════════

const vh = bank12('ergB', 'verh', 'Wikipedia: Verhaltensökologie', 'https://de.wikipedia.org/wiki/Verhaltens%C3%B6kologie')

const revierNetto = (a: number): number => 40 * Math.sqrt(a) - 10 * a

const VERHALTEN = gen(
  vh.classify(
    'prox-ult',
    'Der Gesang eines Singvogelmännchens wird erklärt. Beantwortet die Aussage die Frage, wie das Verhalten ausgelöst wird (proximat), oder die Frage, warum es sich in der Art durchgesetzt hat (ultimat)? Ordne zu.',
    ['Proximate Ursache', 'Ultimate Ursache'],
    [
      ['Steigende Tageslänge erhöht den Testosteronspiegel, der den Gesang fördert', 0],
      ['Das Männchen hat den Gesang als Jungvogel vom Vater gelernt', 0],
      ['Bestimmte Gehirnbereiche steuern die Gesangsmuskulatur', 0],
      ['Männchen mit Revier und Gesang haben im Mittel mehr überlebende Nachkommen', 1],
      ['Weibchen wählen bevorzugt Männchen mit komplexem Gesang', 1],
      ['Singende Männchen vergrößern den Anteil ihrer Allele im Genpool', 1],
    ],
    'Hormone, Lernen und Nervenbahnen erklären den Ablauf bei einem einzelnen Tier. Fortpflanzungserfolg und Partnerwahl erklären, warum sich das Verhalten in der Stammesgeschichte erhalten hat.',
    'Verhalten lässt sich auf zwei Ebenen erklären. Die eine fragt nach Auslösung und Ablauf, die andere nach der Bedeutung für Überleben und Fortpflanzung.',
  ),
  vh.match(
    'begriffe',
    'Ordne den Fachbegriff seiner Bedeutung zu. Eine Bedeutung passt zu keinem Begriff.',
    ['Proximate Ursache', 'Ultimate Ursache', 'Adaptiver Wert', 'Kosten-Nutzen-Analyse'],
    [
      'Auslösende Reize, Hormone und Nervenzellen, die ein Verhalten bewirken',
      'Selektionsvorteil, der das Verhalten in der Stammesgeschichte begünstigt hat',
      'Beitrag eines Verhaltens zum Fortpflanzungserfolg in einer bestimmten Umwelt',
      'Vergleich von Aufwand und Gewinn eines Verhaltens für den Fortpflanzungserfolg',
    ],
    'Zeitdauer, die ein Tier für die Nahrungssuche aufwendet',
    'Die proximate Ebene beantwortet Fragen nach dem Wie, die ultimate Ebene nach dem Warum der Evolution. Der adaptive Wert und die Kosten-Nutzen-Analyse bewerten das Verhalten nach seiner Wirkung auf die Fitness.',
    'Verhaltensökologie fragt, welche Bedeutung ein Verhalten für Überleben und Fortpflanzung hat. Sie bezieht dazu Messungen von Aufwand und Ertrag ein.',
  ),
  vh.calc(
    'fitness-rel',
    'In einer Vogelpopulation ziehen Weibchen des Typs X im Mittel 8 flügge Junge pro Saison auf, Weibchen des Typs Y im Mittel 6. Wie groß ist die relative Fitness von Typ Y, bezogen auf Typ X, in Prozent?',
    75,
    '%',
    '6 / 8 = 0,75 = 75 %',
    'Typ Y erreicht drei Viertel des Fortpflanzungserfolgs von Typ X.',
    'Fitness wird als Beitrag zur nächsten Generation gemessen. Relative Fitness vergleicht Genotypen oder Typen mit dem erfolgreichsten Typ.',
  ),
  vh.calc(
    'netto',
    'Ein Vogel kann zwischen zwei Revieren wählen. Revier A: Nutzen 80 kJ/h, Kosten 30 kJ/h. Revier B: Nutzen 120 kJ/h, Kosten 80 kJ/h. Wie hoch ist der größere Nettogewinn in kJ/h?',
    50,
    'kJ/h',
    'A: 80 − 30 = 50; B: 120 − 80 = 40; größer ist 50',
    'Der Nettogewinn ist Nutzen minus Kosten. Revier A liefert 50 kJ/h, Revier B nur 40 kJ/h.',
    'Der größere Nutzen allein entscheidet nicht, wenn auch die Kosten steigen. Nach der Kosten-Nutzen-Analyse setzt sich im Mittel das Verhalten mit der größten Differenz durch.',
  ),
  vh.curve(
    'revier-netto',
    'Ein größeres Revier liefert mehr Nahrung, verursacht aber auch mehr Aufwand für Kontrolle und Verteidigung. Der Überschuss bestimmt, ob sich ein Revier lohnt.',
    {
      question:
        'Ein Vogel verteidigt ein Revier der Fläche A (in ha). Der Nutzen N = 40 · √A (kJ/h) und die Kosten K = 10 · A (kJ/h) steigen mit der Fläche. Zeichne den Nettogewinn N − K für A von 0 bis 16 ha.',
      xAxis: { min: 0, max: 16, step: 2, label: 'Reviergröße in ha' },
      yAxis: { min: 0, max: 45, step: 5, label: 'Nettogewinn in kJ/h' },
      target: { type: 'samples', points: samples(revierNetto, 0, 16, 64) },
      tolerance: { abs: 4 },
      xTolerance: 0.04,
      keyXs: [4],
      features: [
        { type: 'maximum', x: 4, tol: 1.5, value: 40, valueTol: 6 },
        { type: 'extremaCount', kind: 'max', count: 1 },
      ],
      solution: 'Glockenförmige Kurve mit Maximum von 40 kJ/h bei 4 ha; bei 16 ha ist der Gewinn wieder 0.',
      explanation: 'Zuerst wächst der Nutzen schneller als die Kosten. Bei 4 ha ist der Abstand mit 40 kJ/h am größten, danach steigen die Kosten schneller und bei 16 ha ist der Gewinn null.',
    },
  ),
  vh.sort(
    'vorgehen',
    'Ordne die Schritte, mit denen ein Verhaltensökologe den adaptiven Wert eines Verhaltens untersucht.',
    [
      'Das Verhalten beobachten und im Ethogramm beschreiben',
      'Fragestellung und Hypothese zu Kosten und Nutzen formulieren',
      'Eine Vorhersage ableiten und einen Test planen',
      'Daten erheben und auswerten',
      'Die Hypothese stützen oder verwerfen',
    ],
    'Die Hypothese entsteht aus der genauen Beobachtung. Erst danach folgen Vorhersage, Messung und Bewertung.',
    'Verhaltensforschung nutzt dieselbe Logik wie andere Naturwissenschaften. Beobachtung und überprüfbare Vorhersagen sind dabei die Grundlage.',
  ),
  vh.mc(
    'pfau',
    'Pfauenhähne tragen einen auffälligen Schwanz, der das Räuberrisiko erhöht. Wie lässt sich erklären, dass er trotzdem erhalten bleibt?',
    'Männchen mit aufwendigem Schmuck werden von Weibchen bevorzugt und haben mehr Nachkommen, was den Nachteil durch Räuber überwiegen kann.',
    [
      'Der Schwanz schützt die Männchen vor Räubern, weil er diese mit seiner Größe abschreckt und verwirrt.',
      'Der Schwanz entsteht durch Mutationen, die nur Männchen betreffen, und hat keinerlei Wirkung auf die Fitness.',
      'Weibchen bevorzugen Männchen ohne Schmuck, weil diese gesünder sind und deshalb länger leben.',
    ],
    'Sexuelle Selektion kann Merkmale begünstigen, die das Überleben verschlechtern, wenn sie den Fortpflanzungserfolg stärker erhöhen. Maßgeblich ist die Bilanz aus beiden Wirkungen.',
    'Fitness bedeutet Fortpflanzungserfolg und nicht Überlebensdauer. Partnerwahl ist ein zentraler Selektionsfaktor.',
  ),
  vh.cause(
    'selektionsformen',
    'Welche Selektionsform und welche Folge gehören zusammen? Ordne jeder Ausgangslage die Folge zu. Eine Folge bleibt übrig.',
    [
      ['Männchen kämpfen um den Zugang zu Weibchen (intrasexuelle Selektion)', 'Größere und besser bewaffnete Männchen haben mehr Nachkommen'],
      ['Weibchen bevorzugen Männchen mit auffälligem Schmuck (intersexuelle Selektion)', 'Allele für den Schmuck werden in der Population häufiger'],
      ['Weibchen investieren viel in Eier und Brutpflege', 'Weibchen wählen ihre Partner besonders sorgfältig aus'],
    ],
    ['Alle Männchen haben denselben Fortpflanzungserfolg'],
    'Wer mehr in die Nachkommen investiert, hat mehr zu verlieren und wählt wählerischer. Wer um Partner konkurriert, profitiert von Merkmalen, die Konkurrenten übertrumpfen.',
    'Sexuelle Selektion ist ein Teil der natürlichen Selektion. Sie erklärt Unterschiede zwischen den Geschlechtern, etwa bei Geweihen, Gefieder und Gesängen.',
  ),
  vh.mc(
    'inklusive',
    'Manche Tiere helfen bei der Aufzucht der Jungen ihrer Geschwister und verzichten auf eigene Nachkommen. Wie lässt sich das Verhalten erklären?',
    'Verwandte tragen mit hoher Wahrscheinlichkeit dieselben Allele, daher fördert ihr Fortpflanzungserfolg auch die eigenen Allele.',
    [
      'Die Tiere erkennen, dass es der gesamten Art nützt, wenn einzelne Individuen auf Nachkommen verzichten.',
      'Das Helfen ist eine Fehlfunktion des Nervensystems, die keinen Einfluss auf die Fitness hat.',
      'Die Helfer erhalten dadurch Nahrung und Schutz und pflanzen sich später stärker fort als andere.',
    ],
    'Die Fitness setzt sich aus der direkten Fitness über eigene Nachkommen und der indirekten über Verwandte zusammen. Zusammen heißt sie inklusive Fitness.',
    'Altruistisches Verhalten ist für die Evolutionsbiologie erklärungsbedürftig, weil es dem Helfer Kosten verursacht. Verwandtenselektion ist einer der erklärenden Mechanismen.',
  ),
  vh.calc(
    'hamilton',
    'Nach Hamiltons Regel setzt sich helfendes Verhalten durch, wenn r · b > c gilt (r = Verwandtschaftsgrad, b = Nutzen für den Empfänger, c = Kosten für den Helfer, jeweils in zusätzlichen überlebenden Nachkommen). Wie groß muss b mindestens sein, damit bei r = 0,5 und c = 3 die Gleichheit r · b = c erreicht wird?',
    6,
    '',
    '0,5 · b = 3, also b = 6',
    'Aus 0,5 · b = 3 folgt b = 3 / 0,5 = 6. Erst ab einem größeren Nutzen wird die Bilanz positiv.',
    'Der Verwandtschaftsgrad gibt die Wahrscheinlichkeit an, mit der zwei Individuen ein bestimmtes Allel gemeinsam tragen. Bei Vollgeschwistern beträgt er im Mittel 0,5.',
  ),
  vh.text(
    'fitness',
    'Wie nennt man in der Evolutionsbiologie den Beitrag eines Individuums zum Genpool der nächsten Generation, gemessen an der Zahl seiner überlebenden Nachkommen? Gib einen Begriff ein.',
    ['Fitness', 'Reproduktive Fitness', 'Fortpflanzungserfolg', 'Reproduktionserfolg'],
    'Reproduktive Fitness',
    'Der Begriff bedeutet nicht Kraft oder Gesundheit, sondern Erfolg bei der Weitergabe der eigenen Allele im Vergleich zu anderen Individuen.',
    'Der Begriff wird oft missverstanden. In der Evolutionsbiologie ist er rein zahlenmäßig definiert und bezieht sich auf Nachkommen, die selbst zur Fortpflanzung gelangen.',
  ),
  vh.multi(
    'ultimate-fragen',
    'Welche Fragen zielen auf die ultimate Ursache eines Verhaltens? Wähle alle zutreffenden aus.',
    [
      'Welchen Vorteil für die Fortpflanzung bringt das Verhalten?',
      'Warum setzten sich Tiere mit diesem Verhalten in der Stammesgeschichte durch?',
      'Wie unterscheidet sich der Fortpflanzungserfolg mit und ohne das Verhalten?',
    ],
    [
      'Welche Hormone steigen im Körper an, wenn das Verhalten beginnt?',
      'Welcher äußere Reiz löst das Verhalten bei einem Tier aus?',
      'Wie verändert sich das Verhalten durch Lernen im Lauf des Lebens eines Tieres?',
    ],
    'Ultimate Fragen beziehen sich auf die Wirkung des Verhaltens auf die Fitness. Fragen nach Auslösung, Hormonen und Lernen betreffen die proximate Ebene.',
    'Beide Fragetypen ergänzen sich und schließen sich nicht aus. Eine vollständige Erklärung eines Verhaltens beantwortet beide.',
  ),
  vh.classify(
    'kosten-nutzen~a',
    'Ein Vogelmännchen verteidigt ein Revier. Ist die Folge ein Kostenfaktor oder ein Nutzen für seine reproduktive Fitness? Ordne zu.',
    ['Kosten', 'Nutzen'],
    [
      ['Energieverbrauch beim Patrouillieren der Reviergrenze', 0],
      ['Verletzungsrisiko bei Kämpfen mit Rivalen', 0],
      ['Zeit, die für die Nahrungssuche fehlt', 0],
      ['Alleiniger Zugang zu Nahrung und Nistplätzen', 1],
      ['Höhere Chance, einen Partner zu finden', 1],
      ['Mehr Nachkommen, die das Erwachsenenalter erreichen', 1],
    ],
    'Aufwand, Risiko und entgangene Möglichkeiten wirken als Kosten. Ressourcen, Partner und Nachkommen erhöhen den Fortpflanzungserfolg.',
    'Bei jedem Verhalten stehen Kosten und Nutzen einander gegenüber. Entscheidend ist die Bilanz in der jeweiligen Umwelt.',
  ),
  vh.mc(
    'mensch',
    'Verhaltensökologische Erklärungen werden auch auf den Menschen angewendet. Was sollte man dabei beachten?',
    'Beim Menschen wirken Kultur, Lernen und Sprache stark mit, daher genügt die Frage nach dem adaptiven Wert allein nicht für eine Erklärung.',
    [
      'Menschliches Verhalten folgt denselben festen Programmen wie das von Tieren und lässt sich vollständig vorhersagen.',
      'Weil der Mensch ein Säugetier ist, lassen sich Ergebnisse aus Tierversuchen ohne Einschränkung übertragen.',
      'Was biologisch erklärbar ist, gilt zugleich als ethisch richtig und sollte von allen nachgeahmt werden.',
    ],
    'Menschen geben Wissen durch Sprache und Traditionen weiter. Kulturelle und biologische Einflüsse wirken zusammen und lassen sich nicht einfach trennen.',
    'Evolutionsbiologische Erklärungen beschreiben, wie Verhalten entstanden sein kann. Sie begründen nicht, was moralisch richtig ist.',
  ),
  vh.mc(
    'spandrel',
    'Für ein Merkmal findet man keinen Vorteil für die Fortpflanzung. Welche Schlussfolgerung ist wissenschaftlich vertretbar?',
    'Es kann ein Nebenprodukt anderer Anpassungen oder Folge von Zufall sein; das ist weiter zu prüfen.',
    [
      'Das Merkmal muss einen verborgenen Zweck haben, der bisher nur noch nicht entdeckt wurde.',
      'Das Merkmal widerlegt die Evolutionstheorie, weil es für das Tier keinerlei Funktion besitzt.',
      'Das Merkmal kann nicht erblich sein, weil es sonst für die Träger einen Vorteil bringen müsste.',
    ],
    'Gould und Lewontin kritisierten 1979, dass jedes Merkmal vorschnell als Anpassung gedeutet wird. Nicht alle Merkmale sind Ergebnisse von Selektion.',
    'Merkmale können Nebenprodukte, Folgen von Drift oder Reste der Stammesgeschichte sein. Eine Anpassungshypothese muss deshalb wie jede Hypothese geprüft werden.',
  ),
  vh.cloze(
    'kosten-nutzen~b',
    'Ergänze den Satz.',
    'Ein Verhalten wird durch Selektion begünstigt, wenn der ___ für die reproduktive Fitness im Mittel größer ist als die ___.',
    [
      ['Nutzen', 'Vorteil', 'Gewinn'],
      ['Kosten', 'Nachteile'],
    ],
    'Nur die Bilanz aus Vorteilen und Nachteilen entscheidet über die Ausbreitung.',
    'Ein Verhalten kann sich in einer Umwelt durchsetzen und in einer anderen nicht. Die Bilanz hängt von den jeweiligen Bedingungen ab.',
  ),
)

// ═══ Abgrenzung nicht-naturwissenschaftlicher Auffassungen ═══════════════════

const ag = bank12('ergB', 'abgr', 'Wikipedia: Evolutionstheorie', 'https://de.wikipedia.org/wiki/Evolutionstheorie')

const ABGRENZUNG = gen(
  ag.classify(
    'nw-nicht',
    'Ist die Aussage mit naturwissenschaftlichen Methoden prüfbar? Ordne zu.',
    ['Naturwissenschaftlich prüfbar', 'Nicht naturwissenschaftlich prüfbar'],
    [
      ['Unter Antibiotikaeinsatz nimmt der Anteil resistenter Bakterien zu', 0],
      ['Fossilien aus älteren Schichten zeigen mehr urtümliche Merkmale', 0],
      ['Die Allelfrequenz einer kleinen Population schwankt zufällig von Generation zu Generation', 0],
      ['Alle Lebewesen wurden von einem übernatürlichen Wesen nach einem Plan geschaffen', 1],
      ['Die Entwicklung der Arten dient dem Zweck, den Menschen hervorzubringen', 1],
      ['Jede Art hat einen vorbestimmten Platz in einer verborgenen Ordnung', 1],
    ],
    'Prüfbar sind Aussagen, aus denen sich Beobachtungen vorhersagen lassen, die auch anders ausfallen könnten. Aussagen über Pläne und Zwecke lassen sich weder bestätigen noch widerlegen.',
    'Die Naturwissenschaft beschränkt sich auf Erscheinungen, die beobachtbar und messbar sind. Das ist eine Eigenschaft der Methode und keine Aussage über Glauben.',
  ),
  ag.match(
    'wiss-begriffe',
    'Ordne den Begriff der Wissenschaftstheorie seiner Bedeutung zu. Eine Bedeutung passt zu keinem Begriff.',
    ['Hypothese', 'Theorie (wissenschaftlich)', 'Falsifizierbarkeit', 'Empirie'],
    [
      'Überprüfbare Annahme, aus der sich Vorhersagen ableiten lassen',
      'Durch viele unabhängige Befunde gestütztes Erklärungsmodell mit Vorhersagekraft',
      'Eigenschaft einer Aussage, durch eine denkbare Beobachtung widerlegt werden zu können',
      'Gewinnung von Erkenntnis durch Beobachtung und Experiment',
    ],
    'Unbewiesene Vermutung, die jeder beliebig glauben kann',
    'Im Alltag bedeutet „Theorie“ oft eine bloße Vermutung. In der Wissenschaft ist sie dagegen ein gut bestätigtes System von Aussagen.',
    'Die Fachsprache der Wissenschaft unterscheidet sich vom Alltag. Wer die Begriffe genau verwendet, vermeidet Missverständnisse über den Status der Evolutionstheorie.',
  ),
  ag.cause(
    'belege',
    'Welche Schlussfolgerung stützt die Beobachtung? Ordne jeder Beobachtung die passende Schlussfolgerung zu. Eine Schlussfolgerung bleibt übrig.',
    [
      ['Walembryonen legen Hinterbeine an, erwachsene Wale haben nur Beckenreste', 'Wale stammen von Landwirbeltieren mit Hinterbeinen ab'],
      ['Mensch und Schimpanse tragen dasselbe defekte Gen für die Vitamin-C-Synthese', 'Beide haben einen gemeinsamen Vorfahren, in dem das Gen ausfiel'],
      ['Im Labor nimmt der Anteil resistenter Bakterien unter Antibiotikum zu', 'Selektion lässt sich direkt beobachten'],
    ],
    ['Arten sind seit ihrer Entstehung unverändert geblieben'],
    'Ein gemeinsamer defekter Genabschnitt wäre ohne gemeinsame Abstammung ein sehr unwahrscheinlicher Zufall. Rudimentäre Organe erklären sich durch den Umbau von Vorfahrenstrukturen.',
    'Die Evolutionstheorie stützt sich auf Befunde aus vielen unabhängigen Fachgebieten. Dass diese Befunde zusammenpassen, macht die Erklärung belastbar.',
  ),
  ag.classify(
    'lamarck-set',
    'Gehört die Aussage zur Auffassung Lamarcks oder zur synthetischen Evolutionstheorie? Ordne zu.',
    ['Auffassung Lamarcks', 'Synthetische Evolutionstheorie'],
    [
      ['Durch Gebrauch erworbene Eigenschaften werden vererbt', 0],
      ['Ein Organ bildet sich zurück, weil es nicht benutzt wird, und das wird weitergegeben', 0],
      ['Tiere strecken sich und haben dadurch Nachkommen mit längeren Hälsen', 0],
      ['Erbliche Variation entsteht zufällig durch Mutation und Rekombination', 1],
      ['Selektion verändert die Häufigkeit von Allelen in der Population', 1],
      ['Nicht das einzelne Individuum, sondern die Population verändert sich', 1],
    ],
    'Erworbene Eigenschaften verändern das Erbgut der Keimzellen nicht. Veränderungen betreffen die Häufigkeit erblicher Variation in Populationen.',
    'Die Vorstellung Lamarcks war eine frühe Erklärung der Artumwandlung. Sie wurde durch Erkenntnisse der Genetik widerlegt.',
  ),
  ag.multi(
    'theorie-merkmale',
    'Welche Merkmale kennzeichnen eine naturwissenschaftliche Theorie? Wähle alle zutreffenden aus.',
    [
      'Sie lässt sich durch Beobachtungen oder Experimente prüfen',
      'Sie ist frei von inneren Widersprüchen und erklärt viele Befunde',
      'Sie kann bei neuen Befunden geändert oder verworfen werden',
    ],
    [
      'Sie gilt, weil eine bekannte Person sie vertritt',
      'Sie ist durch die Mehrheit der Bevölkerung bestätigt',
      'Sie darf nicht verändert werden, wenn sie sich einmal bewährt hat',
    ],
    'Überprüfbarkeit, logische Stimmigkeit und Revidierbarkeit unterscheiden wissenschaftliche Theorien von Dogmen. Autorität und Mehrheit sind keine Kriterien.',
    'Theorien werden an der Wirklichkeit geprüft und nicht an Meinungen. Dadurch ist Wissenschaft korrigierbar.',
  ),
  ag.text(
    'popper',
    'Welcher Wissenschaftsphilosoph forderte, dass wissenschaftliche Aussagen prinzipiell widerlegbar sein müssen? Gib den Nachnamen ein.',
    ['Popper', 'Karl Popper', 'Karl R. Popper'],
    'Karl Popper',
    'Er gilt als Begründer des kritischen Rationalismus und hat mit dem Falsifikationsprinzip ein Abgrenzungskriterium der Wissenschaft formuliert.',
    'Die Widerlegbarkeit von Aussagen gilt seit dem 20. Jahrhundert als wichtiges Abgrenzungskriterium. Eine Aussage, die mit jeder denkbaren Beobachtung vereinbar ist, sagt über die Welt nichts aus.',
  ),
  ag.mc(
    'teleologie',
    'Welche Formulierung beschreibt die Entstehung langer Giraffenhälse fachlich angemessen?',
    'In Populationen mit hohem Laubangebot hatten Tiere mit längerem Hals im Mittel mehr überlebende Nachkommen.',
    [
      'Giraffen entwickelten lange Hälse, um an die hohen Blätter der Bäume zu gelangen.',
      'Die Tiere streckten sich nach den Blättern, wodurch ihre Hälse länger wurden und die Länge vererbt wurde.',
      'Die Natur hat den Giraffen lange Hälse gegeben, weil die Art sie zum Überleben benötigte.',
    ],
    'Selektion wirkt auf vorhandene erbliche Unterschiede und kennt kein Ziel. Fachsprachlich beschreibt man Ursachen in der Vergangenheit und nicht Zwecke in der Zukunft.',
    'Formulierungen mit „um zu“ oder „damit“ legen nahe, dass Evolution ein Ziel verfolgt. Das ist missverständlich, auch wenn es im Alltag üblich ist.',
  ),
  ag.sort(
    'erkenntnisweg',
    'Ordne die Schritte des naturwissenschaftlichen Erkenntnisweges.',
    [
      'Eine Beobachtung wirft eine Frage auf',
      'Eine überprüfbare Hypothese wird formuliert',
      'Aus der Hypothese wird eine Vorhersage abgeleitet',
      'Ein Experiment oder eine Messreihe wird geplant und durchgeführt',
      'Die Daten werden ausgewertet',
      'Die Hypothese wird gestützt oder verworfen',
    ],
    'Die Hypothese muss vor der Messung formuliert werden, damit sie widerlegbar ist. Das Ergebnis kann zu neuen Fragen führen.',
    'Der Erkenntnisweg ist ein Kreislauf und keine Einbahnstraße. Ergebnisse führen zu neuen Hypothesen.',
  ),
  ag.cloze(
    'falsifizierbar',
    'Ergänze den Satz.',
    'Eine Hypothese ist ___, wenn es eine denkbare Beobachtung gibt, die sie widerlegen würde. Aussagen über Übernatürliches liegen deshalb außerhalb der ___.',
    [
      ['falsifizierbar', 'widerlegbar', 'prüfbar'],
      ['Naturwissenschaft', 'Naturwissenschaften'],
    ],
    'Was sich nie widerlegen lässt, kann auch nie bestätigt werden.',
    'Die Naturwissenschaft trifft keine Aussagen über Dinge, die jenseits von Beobachtung und Messung liegen. Sie bestreitet sie damit nicht.',
  ),
  ag.mc(
    'sozialdarwinismus',
    'Warum ist der Satz „In der Natur setzt sich der Stärkere durch, also soll es auch in der Gesellschaft so sein“ kein Ergebnis der Evolutionsbiologie?',
    'Aus Beschreibungen der Natur lässt sich nicht ableiten, was sein soll; außerdem bedeutet Fitness Fortpflanzungserfolg und nicht Körperkraft.',
    [
      'Die Evolutionsbiologie hat gezeigt, dass es in der Natur gar keine Konkurrenz gibt und alle Tiere kooperieren.',
      'Die Evolutionstheorie beschäftigt sich nur mit ausgestorbenen Arten und sagt nichts über heutige Lebewesen aus.',
      'Der Satz ist inhaltlich richtig, wird aber aus rein politischen Gründen von der Wissenschaft abgelehnt.',
    ],
    'Die Biologie beschreibt, wie Lebewesen sich entwickelt haben. Wertungen und Normen für das Zusammenleben begründet sie nicht.',
    'Wer aus Naturvorgängen Handlungsnormen ableitet, begeht einen naturalistischen Fehlschluss. Der Sozialdarwinismus des 19. Jahrhunderts ist ein Beispiel für den Missbrauch biologischer Begriffe.',
  ),
  ag.match(
    'personen',
    'Ordne die Person ihrem Beitrag zu. Ein Beitrag passt zu keiner Person.',
    ['Lamarck', 'Darwin', 'Weismann', 'Mendel'],
    [
      'Vererbung erworbener Eigenschaften durch Gebrauch und Nichtgebrauch',
      'Variation und natürliche Selektion als Mechanismus der Artumwandlung',
      'Trennung von Keimbahn und Körperzellen, Widerlegung der Vererbung erworbener Eigenschaften',
      'Vererbungsregeln aus Kreuzungsversuchen mit Erbsen',
    ],
    'Entdeckung der DNA-Struktur durch Röntgenbeugung',
    'Die Vorstellungen der Forscher bauen aufeinander auf. Die synthetische Evolutionstheorie verbindet Darwin und Mendel.',
    'Die Wissenschaftsgeschichte zeigt, wie Theorien verworfen oder weiterentwickelt werden. Vorstellungen, die sich nicht bewährten, wurden durch bessere ersetzt.',
  ),
  ag.classify(
    'belege-disziplinen',
    'Aus welchem Fachgebiet stammt der Beleg für die Evolution? Ordne zu.',
    ['Paläontologie', 'Vergleichende Anatomie', 'Molekularbiologie'],
    [
      ['Archaeopteryx mit Federn und Zähnen', 0],
      ['Fossile Übergangsform zwischen Fisch und Landwirbeltier (Tiktaalik)', 0],
      ['Gleicher Grundbauplan der Vordergliedmaßen bei Wal und Fledermaus', 1],
      ['Rudimentäre Beckenreste bei Walen', 1],
      ['Übereinstimmung von Cytochrom-c-Sequenzen bei Mensch und Schimpanse', 2],
      ['Derselbe genetische Code bei fast allen Lebewesen', 2],
    ],
    'Fossilien dokumentieren frühere Formen, Anatomie vergleicht Baupläne, Molekularbiologie vergleicht Erbinformation.',
    'Wenn voneinander unabhängige Methoden zum selben Stammbaum führen, spricht das stark für die zugrunde liegende Theorie. Jedes Fachgebiet liefert dabei eigene Daten.',
  ),
  ag.mc(
    'irreduzibel',
    'Das Argument der „irreduziblen Komplexität“ behauptet, ein Bauteil wie die Bakteriengeißel könne nicht schrittweise entstanden sein. Welcher Befund widerspricht dem?',
    'Teile der Geißel arbeiten in einfacheren Systemen anderer Bakterien mit anderer Funktion, etwa als Injektionsapparat.',
    [
      'Bakterien besitzen keine Geißeln, sondern nur Fortsätze der Zellwand, die keine Aufgabe erfüllen.',
      'Die Geißel ist bei allen Bakterien genau gleich gebaut, es gibt keinerlei Unterschiede zwischen den Arten.',
      'Geißeln konnten bisher im Labor nicht untersucht werden und sind daher nicht nachgewiesen.',
    ],
    'Strukturen können für neue Aufgaben umgenutzt werden, nachdem sie ursprünglich einer anderen Funktion dienten. Ein Verlust von Bauteilen macht ein System deshalb nicht in jedem Fall funktionslos.',
    'Auch komplexe Strukturen entstehen schrittweise, wenn Zwischenstufen jeweils einen Vorteil haben oder neutral sind. Das Argument beruht auf einer Lücke im Wissen und nicht auf einem Befund.',
  ),
  ag.multi(
    'grenzen',
    'Welche Aussagen über die Grenzen der Naturwissenschaft sind richtig? Wähle alle zutreffenden aus.',
    [
      'Sie untersucht nur Erscheinungen, die beobachtbar und messbar sind',
      'Aussagen über Übernatürliches kann sie weder belegen noch widerlegen',
      'Werturteile lassen sich nicht allein aus Messdaten ableiten',
    ],
    [
      'Sie kann beweisen, dass es keinen Gott gibt',
      'Sie liefert endgültige Wahrheiten, die nie revidiert werden',
      'Sie darf Beobachtungen ausblenden, die nicht ins Bild passen',
    ],
    'Naturwissenschaft ist auf ihre Methode beschränkt. Innerhalb dieser Grenzen sind ihre Aussagen vorläufig und prüfbar.',
    'Wissenschaftliche Methodik schließt keine Weltanschauung ein oder aus. Fragen nach Sinn und Werten werden mit anderen Mitteln behandelt.',
  ),
  ag.text(
    'teleologie-begriff',
    'Wie nennt man die Auffassung, Vorgänge in der Natur seien auf ein vorgegebenes Ziel gerichtet? Gib einen Begriff ein.',
    ['Teleologie', 'teleologisch', 'Finalität'],
    'Teleologie',
    'In der Evolutionsbiologie wird nach Ursachen gefragt, die in der Vergangenheit liegen. Aussagen mit „um zu“ oder „damit“ gelten deshalb als missverständlich.',
    'Die Idee eines Ziels oder Zwecks stammt aus der antiken Philosophie. Moderne Biologie erklärt Zweckmäßigkeit durch Selektion und nicht durch Absicht.',
  ),
  ag.calc(
    'radiometrie',
    'Ein Isotop zerfällt mit einer Halbwertszeit von 700 Millionen Jahren. In einem Gestein sind noch 25 % der ursprünglichen Atome vorhanden. Wie alt ist das Gestein in Millionen Jahren?',
    1400,
    'Mio. Jahre',
    '25 % = 1/4 = (1/2)²; 2 · 700 = 1400',
    'Ein Viertel entspricht zwei Halbwertszeiten, also 2 · 700 = 1400 Millionen Jahre.',
    'Mit radioaktiven Zerfallsreihen lässt sich das Alter von Gesteinen bestimmen. Unabhängige Methoden führen dabei zu übereinstimmenden Altersangaben, die für Evolutionsforschung wichtig sind.',
  ),
)

// ═══ Molekulare Homologien und Stammbäume ════════════════════════════════════

const mo = bank12('ergB', 'molek', 'Wikipedia: Molekulare Phylogenetik', 'https://de.wikipedia.org/wiki/Molekulare_Phylogenetik')

const diff = (a: string, b: string): number => [...a].filter((c, i) => c !== b[i]).length
const SEQ_SORT = { A: 'ATGGCTAAGCTAGG', B: 'ATGGCTAAGCTAGA', C: 'ATGACTAAGGTAGG', D: 'ATCACTTAGGTCGG' }
const SEQ_CALC = { C: 'GGTATCACGAAT', D: 'CGTTTCACGAAC' }
const uhr = (t: number): number => t / 10

const MOLEKULAR = gen(
  mo.calc(
    'seq-diff',
    `Ein Genabschnitt von zwei Arten wurde verglichen:\nArt C: ${SEQ_CALC.C}\nArt D: ${SEQ_CALC.D}\nIn wie vielen Positionen unterscheiden sich die beiden Sequenzen?`,
    diff(SEQ_CALC.C, SEQ_CALC.D),
    'Positionen',
    `Positionsweiser Vergleich: ${diff(SEQ_CALC.C, SEQ_CALC.D)} Unterschiede`,
    'Die beiden Sequenzen werden Position für Position verglichen. Jede abweichende Base zählt als ein Unterschied.',
    'Je mehr Unterschiede zwischen Sequenzen zweier Arten bestehen, desto länger liegt in der Regel ihre gemeinsame Stammlinie zurück. Dabei werden gleich lange, aneinander ausgerichtete Sequenzen verglichen.',
  ),
  mo.sort(
    'seq-sort',
    `Ein Genabschnitt von vier Arten wurde sequenziert:\nArt A: ${SEQ_SORT.A}\nArt B: ${SEQ_SORT.B}\nArt C: ${SEQ_SORT.C}\nArt D: ${SEQ_SORT.D}\nOrdne die Arten B, C und D danach, wie nah sie nach der Sequenz mit Art A verwandt sind (nächste Verwandte zuerst).`,
    ['Art B', 'Art C', 'Art D'],
    `Unterschiede zu Art A: B ${diff(SEQ_SORT.A, SEQ_SORT.B)}, C ${diff(SEQ_SORT.A, SEQ_SORT.C)}, D ${diff(SEQ_SORT.A, SEQ_SORT.D)}. Je weniger Unterschiede, desto näher die Verwandtschaft.`,
    'Aus Sequenzunterschieden wird eine Verwandtschaftsreihenfolge abgeleitet. Die Zählung ist die Grundlage für Distanzmatrizen und Stammbäume.',
  ),
  mo.seq('mutation-stumm', 'Verwandte Arten unterscheiden sich in ihren Sequenzen durch Mutationen, die sich seit der Trennung angesammelt haben. Welche dieser Mutationen das Protein verändern, hängt vom genetischen Code ab.', {
    question:
      'Der mRNA-Abschnitt einer Art ist im Original gegeben, bei einer verwandten Art zeigt sich an einer Stelle ein Unterschied. Bestimme Ort, Art und Folge dieser Veränderung für das Protein.',
    mode: 'mutate',
    sequence: 'AUGGCUGAAUUC',
    mutation: { kind: 'substitution', position: 8, to: 'G' },
    solution: 'Substitution an Base 9 (A wird G), stumme Mutation (Glu bleibt Glu)',
    explanation: 'GAA und GAG codieren beide für Glutaminsäure. Der Austausch in der dritten Codonposition verändert das Protein nicht.',
  }),
  mo.calc(
    'uhr~calc',
    'In dieser Aufgabe entsteht in jeder Abstammungslinie im Mittel ein Unterschied in der Proteinsequenz je 20 Millionen Jahre. Zwei Arten unterscheiden sich in 12 Positionen. Vor wie vielen Millionen Jahren trennten sich ihre Linien?',
    120,
    'Mio. Jahre',
    'Beide Linien zusammen: 2 Unterschiede je 20 Mio. Jahre, also 1 je 10 Mio. Jahre; 12 · 10 = 120',
    'Die Unterschiede entstehen in beiden Linien unabhängig voneinander, die Rate des Paares ist also doppelt so hoch. 12 Unterschiede brauchen deshalb 120 Millionen Jahre.',
    'Das Modell nimmt an, dass sich neutrale Unterschiede mit annähernd konstanter Rate ansammeln. Die Rate muss an Fossilien mit bekanntem Alter kalibriert werden.',
  ),
  mo.classify(
    'merkmale~ursprung',
    'Betrachte die Gruppe der Säugetiere. Ist das Merkmal in Bezug auf diese Gruppe ursprünglich (plesiomorph) oder abgeleitet (apomorph)? Ordne zu.',
    ['Ursprünglich (plesiomorph)', 'Abgeleitet (apomorph)'],
    [
      ['Wirbelsäule', 0],
      ['Vier Gliedmaßen', 0],
      ['Lungenatmung', 0],
      ['Haarkleid', 1],
      ['Milchdrüsen', 1],
      ['Drei Gehörknöchelchen im Mittelohr', 1],
    ],
    'Wirbelsäule, vier Gliedmaßen und Lungenatmung waren bei den Vorfahren der Säugetiere schon vorhanden. Haare, Milchdrüsen und die drei Gehörknöchelchen entstanden erst in der Linie der Säugetiere.',
    'Ob ein Merkmal ursprünglich oder abgeleitet ist, hängt von der betrachteten Gruppe ab. Dasselbe Merkmal kann für eine Gruppe ursprünglich und für eine andere abgeleitet sein.',
  ),
  mo.classify(
    'merkmale~synapo',
    'Betrachte Hai, Frosch und Katze. Bei welchen Taxa kommt das Merkmal vor? Ordne zu.',
    ['Bei allen drei Taxa', 'Nur bei Frosch und Katze', 'Nur bei der Katze'],
    [
      ['Wirbelsäule', 0],
      ['Kiefer', 0],
      ['Vier Gliedmaßen mit Fingern oder Zehen', 1],
      ['Lungen im erwachsenen Zustand', 1],
      ['Haarkleid', 2],
      ['Milchdrüsen', 2],
    ],
    'Gemeinsame abgeleitete Merkmale begründen Verwandtschaftsgruppen: Wirbeltiere, Landwirbeltiere und Säugetiere. Aus ihrer Verteilung ergibt sich die Verzweigung des Stammbaums.',
    'Ein Kladogramm gruppiert Taxa nach gemeinsamen abgeleiteten Merkmalen. Die Verzweigungsfolge folgt der Verteilung dieser Merkmale.',
  ),
  mo.mc(
    'konvergenz',
    'Warum eignen sich Sequenzvergleiche gut, um echte Verwandtschaft von Ähnlichkeit durch Konvergenz zu unterscheiden?',
    'Viele Positionen unterliegen kaum Selektion und lassen sich unabhängig vergleichen, daher spiegeln Übereinstimmungen meist Abstammung wider.',
    [
      'DNA-Sequenzen ändern sich nie, deshalb entsprechen alle Unterschiede dem Auftreten ganz neuer Arten und sind belanglos.',
      'Sequenzen werden nur bei Pflanzen untersucht, bei denen keine Konvergenz auftritt und alle Arten verwandt sind.',
      'Gleiche Sequenzen entstehen stets nur durch Konvergenz und niemals durch gemeinsame Abstammung der Arten.',
    ],
    'Äußere Merkmale werden oft durch gleiche Umweltanforderungen ähnlich geformt. Viele Basenpositionen sind dagegen funktionell neutral und tragen die Spuren der Abstammung.',
    'Konvergenz erzeugt Ähnlichkeit ohne nähere Verwandtschaft. Molekulare Daten helfen, solche Fehlschlüsse zu erkennen.',
  ),
  mo.classify(
    'homolog-analog',
    'Beruht die Ähnlichkeit auf gemeinsamer Abstammung (Homologie) oder auf gleicher Umweltanforderung (Analogie)? Ordne zu.',
    ['Homolog (gemeinsame Abstammung)', 'Analog (Konvergenz)'],
    [
      ['Vorderextremität von Mensch und Wal', 0],
      ['Hämoglobingene von Mensch und Schimpanse', 0],
      ['Anordnung der Hox-Gene bei Fliege und Maus', 0],
      ['Flügel von Vogel und Libelle', 1],
      ['Linsenauge von Tintenfisch und Mensch', 1],
      ['Stromlinienform von Hai und Delfin', 1],
    ],
    'Homologe Strukturen gehen auf dieselbe Struktur eines gemeinsamen Vorfahren zurück, auch wenn sie unterschiedliche Aufgaben haben. Analoge Strukturen erfüllen ähnliche Aufgaben, entstanden aber unabhängig.',
    'Die Unterscheidung von Homologie und Analogie ist die Grundlage jeder Rekonstruktion der Stammesgeschichte. Nur homologe Merkmale zeigen Verwandtschaft an.',
  ),
  mo.match(
    'phylo-begriffe',
    'Ordne den Begriff der Systematik seiner Bedeutung zu. Eine Bedeutung passt zu keinem Begriff.',
    ['Plesiomorphie', 'Apomorphie', 'Synapomorphie', 'Außengruppe'],
    [
      'Ursprüngliches Merkmal, das schon bei Vorfahren vorhanden war',
      'Neu entstandenes, abgeleitetes Merkmal',
      'Gemeinsames abgeleitetes Merkmal, das Taxa als Schwestergruppen ausweist',
      'Nahe verwandtes Taxon außerhalb der untersuchten Gruppe, das Merkmale als ursprünglich einordnet',
    ],
    'Merkmal, das mehrfach unabhängig unter gleichen Umweltbedingungen entsteht',
    'Aus der Verteilung ursprünglicher und abgeleiteter Merkmale ergibt sich die Verzweigung eines Kladogramms. Die Außengruppe legt fest, welche Merkmale ursprünglich sind.',
    'Die Methode der Kladistik arbeitet mit der Verteilung abgeleiteter Merkmale. Ihr Ziel ist es, Verwandtschaftsgruppen zu bilden, die alle Nachkommen eines gemeinsamen Vorfahren enthalten.',
  ),
  mo.cause(
    'molek-ursachen',
    'Welche Folge hat der genetische Vorgang? Ordne jeder Ursache die passende Folge zu. Eine Folge bleibt übrig.',
    [
      ['Neutrale Mutationen sammeln sich in getrennten Linien an', 'Sequenzen weichen mit der Zeit zunehmend voneinander ab'],
      ['Ein Protein ist stark funktionsgebunden und wird von Selektion streng überwacht', 'Die Sequenz bleibt über lange Zeiträume fast unverändert'],
      ['Bakterien tauschen Gene über Artgrenzen hinweg aus (horizontaler Gentransfer)', 'Der Stammbaum eines Gens kann vom Stammbaum der Arten abweichen'],
    ],
    ['Alle Gene verändern sich in jeder Linie mit derselben Rate'],
    'Wichtige Proteine tolerieren kaum Veränderungen, daher sind sie über viele Arten hinweg ähnlich. Neutrale Positionen sammeln dagegen Unterschiede an.',
    'Die Stärke der Selektion und die Art der Weitergabe von Genen bestimmen, wie gut sich Sequenzen als Verwandtschaftsmaß eignen. Wo diese Voraussetzungen nicht gelten, müssen Ergebnisse vorsichtig gedeutet werden.',
  ),
  mo.text(
    'parsimonie',
    'Wie heißt das Prinzip, nach dem unter mehreren möglichen Stammbäumen derjenige als wahrscheinlichster gilt, der die wenigsten Merkmalsänderungen erfordert? Gib einen Begriff ein.',
    ['Sparsamkeitsprinzip', 'Parsimonie', 'Prinzip der Sparsamkeit', 'Parsimonieprinzip'],
    'Sparsamkeitsprinzip (Parsimonie)',
    'Das Verfahren bevorzugt die einfachste Erklärung, die mit den Daten vereinbar ist. Es wird bei Merkmalsmatrizen und bei Sequenzdaten eingesetzt.',
    'Mehrere Stammbaumhypothesen können dieselben Daten erklären. Ein Auswahlkriterium macht die Entscheidung nachvollziehbar und überprüfbar.',
  ),
  mo.cloze(
    'uhr~cloze',
    'Ergänze den Satz.',
    'Die Zahl neutraler Unterschiede zwischen zwei Sequenzen wächst etwa linear mit der Zeit seit der Trennung. Dieses Modell setzt voraus, dass die Austauschrate etwa ___ bleibt und an ___ mit bekanntem Alter geeicht wird.',
    [
      ['konstant', 'gleich', 'gleichbleibend'],
      ['Fossilien', 'Fossilfunden'],
    ],
    'Ohne Eichpunkte lässt sich aus Unterschieden nur eine relative, keine absolute Zeit ableiten.',
    'Das Modell wird als molekulare Uhr bezeichnet. Die Uhr geht nicht bei allen Genen und Gruppen gleich schnell.',
  ),
  mo.calc(
    'prozent-gleich',
    'Zwei Arten werden an einem Gen von 500 Basen verglichen. Sie unterscheiden sich in 25 Basen. Wie viel Prozent der Basen stimmen überein?',
    95,
    '%',
    '(500 − 25) / 500 = 0,95 = 95 %',
    '475 von 500 Basen stimmen überein. Das entspricht 95 Prozent.',
    'Der Anteil übereinstimmender Positionen ist ein einfaches Maß für die Ähnlichkeit zweier Sequenzen. Für präzise Rechnungen werden zusätzlich mehrfache Veränderungen an derselben Stelle berücksichtigt.',
  ),
  mo.curve(
    'uhr~curve',
    'Zwei Abstammungslinien trennen sich. Danach sammeln sich in ihren Proteinen mit der Zeit Unterschiede an.',
    {
      question:
        'In dieser Aufgabe entsteht zwischen zwei getrennten Linien alle 10 Millionen Jahre ein zusätzlicher Unterschied in einer Proteinsequenz. Zeichne die Zahl der Unterschiede über 100 Millionen Jahre.',
      xAxis: { min: 0, max: 100, step: 20, label: 'Zeit in Mio. Jahren' },
      yAxis: { min: 0, max: 12, step: 2, label: 'Zahl der Unterschiede' },
      target: { type: 'samples', points: samples(uhr, 0, 100, 20) },
      tolerance: { abs: 1 },
      xTolerance: 0.04,
      features: [
        { type: 'monotonic', dir: 'increasing', from: 0, to: 100, minChange: 6 },
        { type: 'passesThrough', x: 100, y: 10, tolX: 6, tolY: 1.2 },
      ],
      solution: 'Gerade vom Ursprung zu 10 Unterschieden bei 100 Mio. Jahren.',
      explanation: 'Bei gleichbleibender Rate wächst die Zahl der Unterschiede proportional zur Zeit. Der Graph ist daher eine Ursprungsgerade.',
    },
  ),
  mo.seq('translate-vergleich', 'Zwei Arten können nicht nur an den Nukleotiden, sondern auch an den Aminosäuren verglichen werden. Dazu wird die mRNA zunächst in die Aminosäurefolge übersetzt.', {
    question: 'Übersetze den mRNA-Abschnitt der Art A in die Aminosäurefolge. Das Ergebnis lässt sich anschließend mit Proteinen verwandter Arten vergleichen.',
    mode: 'translate',
    sequence: 'AUGAAAUGGCAGUAA',
    solution: 'Met–Lys–Trp–Gln–Stop',
    explanation: 'AUG = Met (Start), AAA = Lys, UGG = Trp, CAG = Gln, UAA = Stoppcodon.',
  }),
  mo.multi(
    'vorteile',
    'Welche Vorteile haben molekulare Daten gegenüber dem Vergleich äußerer Merkmale? Wähle alle zutreffenden aus.',
    [
      'Sehr viele Merkmale (Basen oder Aminosäuren) lassen sich vergleichen',
      'Auch Organismen ohne auffällige Körpermerkmale wie Bakterien lassen sich einordnen',
      'Unterschiede lassen sich als Zahl angeben',
    ],
    [
      'Molekulare Daten sind unabhängig von Mutationen',
      'Aus Sequenzen lässt sich ohne Annahmen der genaue Zeitpunkt jeder Aufspaltung ablesen',
      'Sequenzen verändern sich nur bei der Entstehung neuer Arten',
    ],
    'Molekulare Merkmale sind zahlreich, vergleichbar und messbar. Sie ersetzen morphologische und fossile Daten aber nicht, sondern ergänzen sie.',
    'Die Verbindung von molekularen Daten, Fossilien und Anatomie liefert die belastbarsten Stammbäume. Jede Datenquelle hat eigene Stärken und Schwächen.',
  ),
)

export const BIOLOGIE_GK12_NEU_ERG_B_GENERATORS: Record<string, Topic['generate']> = {
  'bi-gk12-lb3-biodiversitaet__neu': BIODIVERSITAET,
  'bi-gk12-lb3-artbildung': ARTBILDUNG,
  'bi-gk12-lb3-schutz': SCHUTZ,
  'bi-gk12-lb3-verhalten': VERHALTEN,
  'bi-gk12-lb3-abgrenzung': ABGRENZUNG,
  'bi-gk12-lb3-molekular': MOLEKULAR,
}
