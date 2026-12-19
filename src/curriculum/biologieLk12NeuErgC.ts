/**
 * Biologie Jahrgangsstufe 12 Leistungskurs (Gymnasium Sachsen), Lernbereich 3 „Verhalten von Tier und Mensch“ – Ergänzung C.
 * `bi-lk12-lb3-verhalten__neu` = Prüfkopie mit neuen Aufgaben, die übrigen drei Themen sind bisher leer und hier komplett neu gebaut.
 * Abgrenzung: verhalten = Verhaltensökologie, proximate/ultimate Fragen, Rhythmen, Orientierung;
 * lernen = Gedächtnis, Plastizität, sensible Phasen, Lernkurven; sozial = Kommunikation, Spieltheorie, Sozialsysteme;
 * ethologie-methoden = Erhebung, Statistik, Versuchsdesign, Tierschutz.
 * Zahlen, die nicht sicher sind, stehen als „in dieser Aufgabe gegeben“ oder „etwa“. Keine Bilder (keine geprüften frei lizenzierten Assets).
 * Werkzeugkasten `bank` aus `biologieLk11NeuErgB.ts`.
 */
import type { Topic } from './types'
import { bank, gen, samples } from './biologieLk11NeuErgB'

const NS = 'lk12c'
const W = 'https://de.wikipedia.org/wiki/'

// ═══ lb3 Verhalten von Tier und Mensch (Kopie mit neuen Aufgaben) ═══════════════

const vh = bank(NS, 'verh', 'Wikipedia: Verhaltensbiologie', W + 'Verhaltensbiologie')

const futterGewinn = (t: number): number => 12 * (1 - Math.exp(-t / 4))
const freilauf = (d: number): number => 18 - (d - 1) / 3

const VERHALTEN = gen(
  vh.classify(
    'tinbergen',
    'Tinbergen unterschied vier Fragen an ein Verhalten. Welcher Frage gehört jede Formulierung an? Ordne zu.',
    ['Proximat: Mechanismus', 'Proximat: Individualentwicklung', 'Ultimat: Funktion', 'Ultimat: Stammesgeschichte'],
    [
      ['Welche Hormone und Nervenzellen lösen das Singen im Frühjahr aus?', 0],
      ['Welche Reize aus der Umwelt lösen die Bettelreaktion junger Möwen aus?', 0],
      ['In welchem Lebensabschnitt entwickelt sich das Vergraben von Nüssen beim Eichhörnchen?', 1],
      ['Muss ein Jungvogel den Gesang erst durch Zuhören erwerben?', 1],
      ['Welchen Beitrag leistet das Revierverhalten zu Überleben und Nachkommenzahl?', 2],
      ['Warum haben Männchen mit auffälligem Gesang im Mittel mehr Nachkommen?', 2],
      ['Welche Vorläuferhandlungen bei Vorfahren lassen sich im Artenvergleich erkennen?', 3],
      ['Wie hat sich die Balz aus Handlungen gemeinsamer Vorfahren entwickelt?', 3],
    ],
    'Die Fragen lassen sich nach dem Zeithorizont ordnen: unmittelbare Ursachen im Lebenslauf eines Tieres oder Ursachen in der Evolution einer Population.',
    'Die vier Fragen ergänzen sich, keine ersetzt eine andere. Ein Verhalten ist erst dann umfassend erklärt, wenn alle vier beantwortet sind.',
  ),
  vh.calc(
    'freilauf~calc',
    'Eine Maus lebt im Dauerdunkel. Ihre Aktivität beginnt an Tag 1 um 18:00 Uhr und an Tag 11 um 14:40 Uhr. Wie lang ist die Periode ihres Rhythmus in Minuten?',
    1420,
    'min',
    'Verschiebung: 3 h 20 min = 200 min in 10 Tagen, also 20 min je Tag früher. 24 h − 20 min = 23 h 40 min = 1420 min',
    'Zuerst wird die Verschiebung je Tag bestimmt und von 24 Stunden abgezogen.',
    'Fehlt der Zeitgeber Licht, läuft die innere Uhr frei. Ihre Periode weicht dann vom 24-Stunden-Tag ab.',
  ),
  vh.curve(
    'freilauf~kurve',
    'Im Dauerdunkel zeigt ein Tier einen frei laufenden Rhythmus. Dessen Periode weicht meist vom 24-Stunden-Tag ab.',
    {
      question:
        'Zeichne den Beginn der Aktivität (Uhrzeit) einer Maus im Dauerdunkel über 11 Tage. In dieser Aufgabe beginnt sie an Tag 1 um 18:00 Uhr und beginnt jeden Tag 20 Minuten früher.',
      xAxis: { min: 1, max: 11, step: 2, label: 'Tag im Dauerdunkel' },
      yAxis: { min: 14, max: 19, step: 1, label: 'Beginn der Aktivität in Uhr' },
      target: { type: 'samples', points: samples(freilauf, 1, 11, 20) },
      tolerance: { abs: 0.5 },
      xTolerance: 0.05,
      features: [{ type: 'monotonic', dir: 'decreasing', from: 1, to: 11 }],
      solution: 'Eine gleichmäßig fallende Gerade von 18:00 Uhr auf etwa 14:40 Uhr.',
      explanation: 'Die Aktivität rückt täglich nach vorn, weil die innere Periode kürzer als 24 Stunden ist.',
    },
  ),
  vh.mc(
    'eichhoernchen',
    'Eichhörnchen, die ohne Artgenossen und ohne Nüsse aufwuchsen, zeigen bei der ersten Nuss eine ungeschickte, aber vollständige Folge von Vergrabebewegungen, auch auf glattem Boden ohne Erde. Was folgt daraus?',
    'Die Bewegungsfolge ist erblich angelegt, ihre Treffsicherheit nimmt durch Erfahrung zu.',
    [
      'Das Vergraben ist reine Nachahmung und fällt ohne Vorbilder vollständig aus.',
      'Die Bewegungen sind zufällig und werden erst durch Belohnung zu einer Handlung.',
      'Das Verhalten entsteht nur, wenn das Tier zuvor Erde gesehen hat.',
    ],
    'Im Isolationsversuch (Kaspar-Hauser-Versuch) wachsen Tiere ohne bestimmte Erfahrungen auf. Man vergleicht, welche Teile eines Verhaltens trotzdem auftreten und welche erst mit Übung entstehen.',
    'Die meisten Verhaltensweisen bestehen aus erblichen und erlernten Anteilen. Das Isolationsexperiment trennt beide Anteile nur grob.',
  ),
  vh.cause(
    'zug~cause',
    'Welches Ergebnis ist bei den Orientierungsversuchen mit Zugvögeln zu erwarten? Ordne zu. Zwei Ergebnisse bleiben übrig.',
    [
      ['Stare im Rundkäfig sehen die Sonne nur über Spiegel um 90° versetzt (Kramer)', 'Die Zugunruhe-Richtung ist um etwa 90° versetzt'],
      ['Rotkehlchen im Trichter unter bedecktem Himmel, das Magnetfeld wird künstlich gedreht (Wiltschko)', 'Die bevorzugte Richtung dreht sich mit dem Magnetfeld'],
      ['Nachtzieher im Planetarium, der Sternhimmel wird gedreht (Sauer)', 'Die Tiere orientieren sich nach dem gedrehten Sternbild'],
    ],
    ['Die Tiere fliegen unabhängig von allen Reizen in dieselbe Richtung', 'Die Zugunruhe bleibt in allen Versuchen aus'],
    'Zugvögel besitzen mehrere Orientierungssysteme, die sie je nach Verfügbarkeit nutzen. Im Käfig lässt sich die Zugunruhe als Richtungsaktivität messen.',
    'Die Systeme werden miteinander abgeglichen und können sich ersetzen. Das erhöht die Zuverlässigkeit der Navigation bei wechselndem Wetter.',
  ),
  vh.calc(
    'zug~calc',
    'Mönchsgrasmücken aus Süddeutschland ziehen im Herbst nach Südwesten (Kompasswinkel 225°), solche aus Österreich nach Südosten (135°). Bei additivem Erbgang wählen Nachkommen aus einer Kreuzung beider Gruppen den Mittelwert. Wie viel Grad beträgt er?',
    180,
    '°',
    '(225° + 135°) : 2 = 180°',
    'Bei additivem Erbgang liegt das Merkmal der Mischlinge in der Mitte der Elternwerte.',
    'Kreuzungsversuche zeigen, dass die Zugrichtung erblich festgelegt ist. Sie ist ein Beispiel für ein Verhaltensmerkmal mit genetischer Grundlage.',
  ),
  vh.curve(
    'futter~kurve',
    'Beim Absuchen eines Nahrungsflecks wird die leicht erreichbare Beute zuerst gefressen. Der zusätzliche Gewinn je Minute nimmt deshalb mit der Zeit ab.',
    {
      question:
        'Eine Kohlmeise sucht in einem Baum nach Raupen. In dieser Aufgabe beträgt der höchste erreichbare Gewinn 12 kJ, nach 4 Minuten sind etwa 63 % davon erreicht. Zeichne den insgesamt erreichten Energiegewinn in Abhängigkeit von der Zeit im Baum.',
      xAxis: { min: 0, max: 12, step: 2, label: 'Zeit im Baum in min' },
      yAxis: { min: 0, max: 14, step: 2, label: 'Energiegewinn in kJ' },
      target: { type: 'samples', points: samples(futterGewinn, 0, 12, 36) },
      tolerance: { abs: 1.3 },
      xTolerance: 0.1,
      features: [
        { type: 'passesThrough', x: 0, y: 0 },
        { type: 'monotonic', dir: 'increasing', from: 0, to: 12 },
      ],
      solution: 'Zunächst steiler Anstieg, danach flacher werdend, Annäherung an etwa 12 kJ.',
      explanation: 'Der Zugewinn je Minute sinkt, weil die verbliebene Beute schwerer zu finden ist.',
    },
  ),
  vh.calc(
    'futter~rate',
    'Die Meise bleibt 3 min in einem Baum und gewinnt dort 9 kJ. Der Flug zum nächsten Baum dauert 2 min und bringt keinen Gewinn. Wie groß ist die mittlere Gewinnrate über die gesamte Zeit in kJ/min?',
    1.8,
    'kJ/min',
    '9 kJ : (3 min + 2 min) = 1,8 kJ/min',
    'Die Reisezeit zählt zur Gesamtzeit, bringt aber keinen Gewinn.',
    'Die mittlere Gewinnrate über Aufenthalt und Reise ist die Größe, die in der Verhaltensökologie verglichen wird. Sie erklärt, warum Tiere Nahrungsflecken verlassen, bevor sie völlig leer sind.',
  ),
  vh.text(
    'leerlauf',
    'Wie heißt eine Verhaltensweise, die bei sehr hoher Handlungsbereitschaft ohne den passenden Schlüsselreiz abläuft?',
    ['Leerlaufhandlung', 'Leerlaufverhalten', 'Leerlaufbewegung'],
    'Leerlaufhandlung',
    'Die Handlungsbereitschaft staut sich bei ausbleibendem Auslöser, bis die Schwelle für die Auslösung sinkt.',
    'Ein Beispiel ist der Star, der ohne Insekt Fangbewegungen ausführt und dabei ins Leere schnappt. Solche Handlungen zeigen, dass die Bereitschaft von innen aufgebaut wird.',
  ),
  vh.cloze(
    'handlungskette',
    'Ergänze die fehlenden Begriffe.',
    'Ein hungriges Tier sucht zunächst aktiv nach Beute. Dieses ___verhalten endet, wenn der Schlüsselreiz erkannt wird und die ___ abläuft, zum Beispiel das Zuschnappen.',
    [['Appetenz'], ['Endhandlung', 'Endhandlungen']],
    'Der Ablauf hat zwei Phasen: ein ungerichtetes Suchen und eine starre, artspezifische Handlung.',
    'Die Phasen wurden in der klassischen Ethologie beschrieben. Das Suchverhalten ist flexibel und lernfähig, die letzte Handlung ist meist festgelegt.',
  ),
  vh.sort(
    'stichling~sort',
    'Ordne die Balz des Dreistachligen Stichlings in der Reihenfolge, in der sie abläuft.',
    [
      'Das Männchen führt vor dem Weibchen einen Zickzacktanz auf',
      'Das Weibchen schwimmt mit aufgerichtetem Körper auf das Männchen zu',
      'Das Männchen führt das Weibchen zum Nest',
      'Das Weibchen schlüpft in das Nest',
      'Das Männchen stupst die Schwanzwurzel des Weibchens an',
      'Das Weibchen laicht ab und das Männchen besamt die Eier',
    ],
    'Jede Handlung eines Partners wirkt als Auslöser für die nächste Handlung des anderen. So bleibt die Abfolge zwischen beiden Tieren abgestimmt.',
    'Die Balz des Stichlings beschrieb Tinbergen in den 1930er Jahren. Sie ist ein Standardbeispiel für eine Reaktionskette, in der beide Partner abwechselnd handeln.',
  ),
  vh.multi(
    'erbkoordination',
    'Welche Aussagen beschreiben eine Erbkoordination (Instinktbewegung) zutreffend? Wähle alle zutreffenden aus.',
    [
      'Ihr Ablauf ist weitgehend starr und innerhalb der Art gleich.',
      'Sie wird bei ausreichender Handlungsbereitschaft durch einen Schlüsselreiz ausgelöst.',
      'Nach dem Auslösen läuft sie auch dann zu Ende, wenn das Ziel verfehlt wird.',
    ],
    [
      'Sie muss von jedem Tier durch Versuch und Irrtum neu erworben werden.',
      'Sie ändert sich mit jeder Wiederholung grundlegend durch Belohnung.',
      'Sie kommt ausschließlich bei Wirbeltieren und nie bei Insekten vor.',
    ],
    'Die Graugans rollt ein Ei auch dann mit dem Schnabel zum Nest zurück, wenn es ihr unterwegs weggenommen wird. Die Bewegung läuft dann ohne Ei bis zum Ende ab.',
    'Erbkoordinationen sind Teil des angeborenen Verhaltensrepertoires. Sie finden sich bei Wirbellosen genauso wie bei Wirbeltieren.',
  ),
  vh.match(
    'uebersprung~match',
    'Ordne jedem Begriff die passende Beobachtung zu. Eine Beobachtung passt zu keinem Begriff.',
    ['Übersprunghandlung', 'Intentionsbewegung', 'Ritualisierung', 'Umorientierte Handlung'],
    [
      'Ein Hahn im Konflikt zwischen Angriff und Flucht pickt plötzlich am Boden',
      'Ein Vogel duckt sich und lüftet die Flügel, ohne abzufliegen',
      'Ein Droh- oder Fluchtelement wird durch Selektion auffälliger und gleichförmiger',
      'Ein unterlegener Pavian beißt statt des Ranghöheren ein schwächeres Tier',
    ],
    'Ein Hund speichelt beim Läuten einer Glocke, die zuvor mit Futter verknüpft wurde',
    'Die Begriffe beschreiben Handlungen, die nicht zum aktuellen Reiz passen oder nur eine Vorstufe darstellen. Bei der Ritualisierung ändert sich die Funktion einer Handlung in der Evolution.',
    'Viele Signale entstanden aus solchen Handlungen. Sie wurden im Verlauf der Stammesgeschichte zu Ausdrucksbewegungen.',
  ),
  vh.mc(
    'ultimat~mc',
    'Welche Aussage ist eine ultimate Erklärung für das Zugverhalten von Weißstörchen?',
    'Ziehende Tiere finden im Winter mehr Nahrung und haben im Mittel mehr Nachkommen als bleibende.',
    [
      'Die abnehmende Tageslänge löst hormonelle Umstellungen aus, die Zugunruhe erzeugen.',
      'Das Nervensystem verknüpft Sonnenstand und Magnetfeld zu einer Kompassrichtung.',
      'Die Zugneigung ist angeboren und wird durch die Erfahrung des ersten Fluges ergänzt.',
    ],
    'Ultimate Erklärungen fragen nach dem Fortpflanzungserfolg und der Stammesgeschichte. Proximate Erklärungen beschreiben dagegen Auslöser, Steuerung und Entwicklung im Einzelnen.',
    'Beide Arten von Erklärungen widersprechen sich nicht. Sie beantworten verschiedene Fragen zum selben Verhalten.',
  ),
  vh.classify(
    'aam',
    'Ordne die Beobachtungen am Beispiel der Nahrungsaufnahme beim Frosch und der Revierverteidigung beim Stichling den Elementen der Verhaltenssteuerung zu.',
    ['Innere Handlungsbereitschaft', 'Appetenzverhalten', 'Schlüsselreiz', 'Endhandlung'],
    [
      ['Nach Tagen ohne Nahrung steigt die Bereitschaft zum Fressen', 0],
      ['Im Frühjahr steigt der Hormonspiegel des Stichlingsmännchens', 0],
      ['Ein hungriger Frosch springt suchend durch die Wiese', 1],
      ['Das Männchen patrouilliert am Rand seines Reviers', 1],
      ['Ein kleiner, dunkler, bewegter Punkt im Blickfeld des Frosches', 2],
      ['Die rote Unterseite eines fremden Männchens', 2],
      ['Der Frosch schnellt die Zunge heraus und schluckt', 3],
      ['Das Männchen beißt den Rivalen', 3],
    ],
    'Die Elemente bilden eine Kette von der inneren Bereitschaft bis zur auslösenden Handlung. Die Reize stammen von außen, die Bereitschaft entsteht im Tier.',
    'Das Modell erklärt, warum dasselbe Tier zu verschiedenen Zeiten unterschiedlich stark auf denselben Reiz reagiert. Heute wird es durch Befunde zur Steuerung im Gehirn weiter verfeinert.',
  ),
  vh.text(
    'circadian',
    'Wie nennt man Rhythmen mit einer Periodenlänge von etwa einem Tag? Gib den Fachbegriff als Adjektiv ein.',
    ['circadian', 'zirkadian', 'circadiane', 'zirkadiane', 'circadiane Rhythmik', 'zirkadiane Rhythmik'],
    'circadian',
    'Das Wort setzt sich aus lateinischen Bestandteilen für „ungefähr“ und „Tag“ zusammen.',
    'Die innere Uhr wird durch Zeitgeber wie Licht täglich auf 24 Stunden eingestellt. Bei Säugetieren sitzt der zentrale Taktgeber im Hypothalamus.',
  ),
)

// ═══ lb3 Lernen und Verhaltensanpassung (neu gebaut) ════════════════════════════

const le = bank(NS, 'lern', 'Wikipedia: Lernen', W + 'Lernen')

const vergessen = (t: number): number => 25 + 75 * Math.exp(-2.12 * t)
const lernZeit = (n: number): number => 10 + 80 * Math.exp(-(n - 1) / 3)

const LERNEN = gen(
  le.curve(
    'ebbinghaus~kurve',
    'Ebbinghaus lernte sinnlose Silbenreihen und prüfte später, wie viel noch behalten wurde. Das Vergessen verläuft anfangs sehr schnell und danach langsamer.',
    {
      question:
        'Zeichne den behaltenen Anteil in Abhängigkeit von der Zeit seit dem Lernen. In dieser Aufgabe sind es direkt nach dem Lernen 100 %, nach 1 Tag etwa 34 % und nach 6 Tagen etwa 25 %.',
      xAxis: { min: 0, max: 6, step: 1, label: 'Zeit nach dem Lernen in d' },
      yAxis: { min: 0, max: 100, step: 20, label: 'Behaltener Anteil in %' },
      target: { type: 'samples', points: samples(vergessen, 0, 6, 36) },
      tolerance: { abs: 10 },
      xTolerance: 0.1,
      features: [
        { type: 'startsAt', y: 100, tol: 8 },
        { type: 'monotonic', dir: 'decreasing', from: 0, to: 6 },
      ],
      solution: 'Steiler Abfall in den ersten Stunden, dann flacher werdend gegen etwa 25 %.',
      explanation: 'Der größte Teil geht früh verloren, ein Rest bleibt lange erhalten.',
    },
  ),
  le.calc(
    'ebbinghaus~calc',
    'Eine Versuchsperson lernt 50 Silben. Nach einem Tag behält sie in dieser Aufgabe 34 %. Wie viele Silben hat sie vergessen?',
    33,
    'Silben',
    '34 % von 50 = 17 behalten; 50 − 17 = 33 vergessen',
    'Zuerst wird die Zahl der behaltenen Silben bestimmt und von der Gesamtzahl abgezogen.',
    'Solche Messungen machen das Gedächtnis quantitativ erfassbar. Sie bilden die Grundlage der Lernforschung.',
  ),
  le.cause(
    'aplysia~cause',
    'Welche Veränderung lösen die Reize bei der Meeresschnecke Aplysia am Kiemenrückzugsreflex aus? Ordne zu. Eine Folge bleibt übrig.',
    [
      ['Wiederholte schwache Berührung des Siphons', 'Der Reflex wird schwächer, weil die Sinneszelle weniger Transmitter freisetzt'],
      ['Ein starker Reiz am Schwanz vor einer leichten Berührung des Siphons', 'Der Reflex wird verstärkt, Interneurone setzen Serotonin frei und erhöhen den cAMP-Spiegel'],
      ['Mehrtägige, wiederholte starke Reize', 'Gene werden aktiviert und es bilden sich zusätzliche synaptische Kontakte'],
    ],
    ['Die beteiligten Nervenzellen sterben nach dem Reiz ab'],
    'Die Schnecke besitzt wenige, große Nervenzellen, an denen Kandel einzelne Synapsen untersuchen konnte. Kurz- und Langzeitveränderungen beruhen dort auf unterschiedlichen Mechanismen.',
    'Die Befunde zeigen, dass Lernen mit messbaren Veränderungen an Synapsen verbunden ist. Kandel erhielt dafür 2000 den Nobelpreis für Physiologie oder Medizin.',
  ),
  le.sort(
    'ltp~sort',
    'Ordne die Schritte der Langzeitpotenzierung (LTP) an einer Synapse des Hippocampus.',
    [
      'Glutamat bindet an AMPA-Rezeptoren der Postsynapse',
      'Starke, wiederholte Erregung depolarisiert die Postsynapse',
      'Der Mg²⁺-Block des NMDA-Rezeptors löst sich',
      'Ca²⁺ strömt durch den NMDA-Rezeptor in die Postsynapse',
      'Ca²⁺-abhängige Enzyme bauen zusätzliche AMPA-Rezeptoren in die Membran ein',
    ],
    'Der NMDA-Rezeptor öffnet nur, wenn gleichzeitig Transmitter vorhanden ist und die Membran stark depolarisiert wird. Er wirkt dadurch wie ein Koinzidenzdetektor.',
    'Die Verstärkung der Synapse kann Stunden bis Wochen anhalten. LTP gilt als zelluläres Modell für Lernen.',
  ),
  le.cloze(
    'nmda',
    'Ergänze die fehlenden Begriffe.',
    'Der ___-Rezeptor öffnet erst, wenn die Postsynapse stark depolarisiert ist, weil dann ein ___-Ion aus der Rezeptorpore verdrängt wird.',
    [['NMDA'], ['Magnesium', 'Mg²⁺', 'Mg2+', 'Mg']],
    'Der Rezeptor reagiert auf zwei Bedingungen gleichzeitig, auf Transmitter und auf Membranspannung. Dieses Merkmal macht ihn für Lernvorgänge wichtig.',
    'Die Blockade ist spannungsabhängig. Sie fällt bei starker Erregung weg und lässt Calcium in die Zelle einströmen.',
  ),
  le.classify(
    'gedaechtnis~classify',
    'Gehört die Eigenschaft zum Kurzzeit- oder zum Langzeitgedächtnis? Ordne zu.',
    ['Kurzzeitgedächtnis', 'Langzeitgedächtnis'],
    [
      ['Kapazität von etwa sieben Einheiten', 0],
      ['Ohne Wiederholung nach Sekunden bis Minuten verloren', 0],
      ['Veränderung bereits vorhandener Proteine an der Synapse', 0],
      ['Für die Festigung ist neue Proteinsynthese nötig', 1],
      ['Kann ein Leben lang erhalten bleiben', 1],
      ['Kapazität praktisch nicht begrenzt', 1],
    ],
    'Die Gedächtnisformen unterscheiden sich in Dauer, Kapazität und zellulärer Grundlage.',
    'Gedächtnisinhalte werden in mehreren Stufen gebildet. Die Stufen unterscheiden sich in Dauer und Kapazität.',
  ),
  le.mc(
    'harlow~mc',
    'Junge Rhesusaffen konnten zwischen einer Drahtattrappe mit Milchflasche und einer mit Frottee bezogenen Attrappe ohne Milch wählen. Sie hielten sich den größten Teil des Tages bei der Stoffattrappe auf. Welche Schlussfolgerung ist begründet?',
    'Körperkontakt und Weichheit sind für die Bindung wichtiger als die Nahrungsquelle.',
    [
      'Hunger ist bei jungen Primaten der einzige Antrieb für Bindungsverhalten.',
      'Junge Affen erkennen Stoff als Nahrungsquelle, weil sie Fell mit Milch verbinden.',
      'Die Bindung an eine Pflegeperson entsteht erst im zweiten Lebensjahr durch Belohnung.',
    ],
    'Die Befunde haben die Bindungstheorie beeinflusst. Sie zeigen, dass Nahrungsversorgung allein die Bindung nicht erklärt.',
    'Harlow untersuchte in den 1950er Jahren die Entwicklung junger Rhesusaffen unter künstlichen Aufzuchtbedingungen. Seine Versuche wurden später wegen der Belastung der Tiere kritisiert.',
  ),
  le.classify(
    'sensibel~classify',
    'Braucht der Erwerb eine Erfahrung in einer sensiblen Phase oder ist er auch im Erwachsenenalter gut möglich? Ordne zu.',
    ['Erfahrung in sensibler Phase nötig', 'Auch im Erwachsenenalter gut möglich'],
    [
      ['Entwicklung des räumlichen Sehens bei jungen Katzen', 0],
      ['Erwerb der Muttersprache ohne Akzent beim Menschen', 0],
      ['Erlernen des Gesangs beim Zebrafinken', 0],
      ['Aneignung eines neuen Wortschatzes', 1],
      ['Erlernen einer motorischen Fertigkeit wie Radfahren', 1],
      ['Verknüpfung eines neuen Signals mit Futter bei einem Hund', 1],
    ],
    'Sensible Phasen sind Zeitfenster, in denen die Erfahrung die Entwicklung besonders stark prägt. Außerhalb dieser Fenster ist derselbe Erwerb nur eingeschränkt oder langsamer möglich.',
    'Die Lage der Fenster unterscheidet sich zwischen Fähigkeiten und Arten. Die Hirnentwicklung bleibt in manchen Bereichen lebenslang veränderbar.',
  ),
  le.cause(
    'hubel~cause',
    'Hubel und Wiesel verschlossen bei Katzen ein Auge für einige Wochen. Welche Folge ist zu erwarten? Ordne zu. Eine Folge bleibt übrig.',
    [
      ['Verschluss eines Auges bei einer jungen Katze in den ersten Lebenswochen', 'Die Sehrinde bleibt für dieses Auge unterentwickelt und die Sehschärfe bleibt dauerhaft gering'],
      ['Verschluss eines Auges bei einer erwachsenen Katze für gleich lange Zeit', 'Es entsteht keine vergleichbare dauerhafte Schädigung der Sehrinde'],
      ['Das offene Auge wird in der Zeit des Verschlusses stärker genutzt', 'Mehr Rindenzellen sprechen später auf dieses Auge an'],
    ],
    ['Beide Augen sehen nach dem Öffnen sofort gleich gut'],
    'Die Verarbeitung in der Sehrinde wird in der frühen Entwicklung durch Erfahrung geformt. Das zeigt sich besonders bei ungleicher Nutzung beider Augen.',
    'Der Befund ist für die Behandlung von Schielen und Linsentrübung bei Kindern bedeutsam. Beides sollte früh behandelt werden.',
  ),
  le.match(
    'lernformen~match',
    'Ordne jedem Lernvorgang die passende Beobachtung zu. Eine Beobachtung passt zu keinem Vorgang.',
    ['Habituation', 'Sensitisierung', 'Nachahmungslernen', 'Einsichtslernen'],
    [
      'Ein Hund beachtet das tägliche Klingeln des Postboten nach Wochen nicht mehr',
      'Nach einem schmerzhaften Reiz reagiert ein Tier verstärkt auf harmlose Reize',
      'Junge Kohlmeisen öffnen Milchflaschen, nachdem sie es bei Artgenossen gesehen haben',
      'Ein Schimpanse stapelt nach kurzer Pause Kisten und erreicht eine hoch hängende Banane',
    ],
    'Ein Hund speichelt beim Läuten einer Glocke, die zuvor mit Futter verknüpft wurde',
    'Die Vorgänge unterscheiden sich darin, ob ein Reiz bedeutungslos wird, verstärkt wirkt, beobachtet wird oder eine Lösung ohne Probieren entsteht.',
    'Einsichtsverhalten wurde von Köhler an Schimpansen beschrieben. Die Verbreitung des Flaschenöffnens bei Meisen in Großbritannien zeigt, wie sich Verhalten in einer Population durch Beobachten ausbreiten kann.',
  ),
  le.mc(
    'gesang~mc',
    'Buchfinken, die von Beginn an schallisoliert aufwachsen, singen als Männchen nur einen einfachen, stark vereinfachten Gesang. Männchen, die in der sensiblen Phase Artgesang hören, singen später den vollständigen Gesang. Welche Aussage fasst die Ergebnisse zutreffend zusammen?',
    'Eine erbliche Grundlage besteht, die Feinstruktur entsteht durch Lernen in einer sensiblen Phase.',
    [
      'Der Gesang ist vollständig erblich und wird durch das Hören des Artgesangs nicht verändert.',
      'Der Gesang ist rein erlernt und besitzt keine erbliche Grundlage, auch nicht für den Grundaufbau.',
      'Der einfache Gesang zeigt, dass Buchfinken in keiner Phase ihres Lebens lernfähig sind.',
    ],
    'Der Versuch verbindet ein Isolationsexperiment mit einer Kontrollgruppe, die Artgesang hört. Aus dem Unterschied lässt sich der Anteil der Erfahrung abschätzen.',
    'Auch bei anderen Singvögeln spielt das Hören des Vorbilds die zentrale Rolle. Dabei vergleicht der Vogel seinen eigenen Gesang mit dem im Gedächtnis gespeicherten Vorbild.',
  ),
  le.curve(
    'lernkurve~kurve',
    'Bei operanter Konditionierung in der Skinnerbox verkürzt sich die Zeit bis zur Betätigung des Hebels mit jedem Versuch. Anfangs geschieht das schnell, später langsamer.',
    {
      question:
        'Zeichne die Zeit bis zum ersten Hebeldruck einer Ratte über 12 Versuche. In dieser Aufgabe sind es im ersten Versuch 90 s, danach nimmt die Zeit ab und nähert sich etwa 10 s.',
      xAxis: { min: 1, max: 12, step: 1, label: 'Versuch Nr.' },
      yAxis: { min: 0, max: 100, step: 20, label: 'Zeit bis zum Hebeldruck in s' },
      target: { type: 'samples', points: samples(lernZeit, 1, 12, 33) },
      tolerance: { abs: 12 },
      xTolerance: 0.1,
      features: [{ type: 'monotonic', dir: 'decreasing', from: 1, to: 12 }],
      solution: 'Starker Abfall von 90 s in den ersten Versuchen, dann flacher werdend gegen etwa 10 s.',
      explanation: 'Der Lernfortschritt ist zu Beginn am größten, später sind die Zugewinne klein.',
    },
  ),
  le.calc(
    'lernkurve~calc',
    'Eine Ratte benötigt im ersten Versuch 90 s bis zum Hebeldruck, im zehnten Versuch 18 s. Um wie viel Prozent hat sich die Zeit verringert?',
    80,
    '%',
    '(90 s − 18 s) : 90 s = 0,8 = 80 %',
    'Die Verringerung wird auf den Ausgangswert bezogen.',
    'Prozentuale Angaben beziehen eine Änderung auf den Ausgangswert. Sie machen Lernverläufe verschiedener Versuchstiere vergleichbar.',
  ),
  le.multi(
    'behalten~multi',
    'Welche Lerngewohnheiten fördern nach Befunden der Gedächtnisforschung das langfristige Behalten? Wähle alle zutreffenden aus.',
    [
      'Abrufübungen mit Selbsttest in wachsenden Abständen',
      'Verknüpfung neuer Inhalte mit vorhandenem Wissen',
      'Ausreichend Schlaf nach dem Lernen',
    ],
    [
      'Ein einmaliges, sehr langes Lernen unmittelbar vor der Prüfung',
      'Mehrfaches stilles Wiederlesen derselben Seiten ohne Abruf',
      'Lernen bei laufender Ablenkung durch Mediennutzung',
    ],
    'Gedächtnisinhalte werden nach dem Lernen noch stabilisiert. Wie gut das gelingt, hängt von der Art der Verarbeitung und von Ruhephasen ab.',
    'Aktives Abrufen und verteiltes Lernen gehören zu den am besten belegten Methoden. Sie werden in der Lernforschung seit über hundert Jahren untersucht.',
  ),
  le.classify(
    'prozedural~classify',
    'Handelt es sich um deklaratives oder um prozedurales Gedächtnis? Ordne zu.',
    ['Deklaratives Gedächtnis', 'Prozedurales Gedächtnis'],
    [
      ['Die Hauptstadt eines Landes nennen', 0],
      ['Sich an den letzten Urlaub erinnern', 0],
      ['Vokabeln einer Fremdsprache wiedergeben', 0],
      ['Fahrrad fahren', 1],
      ['Schuhe binden', 1],
      ['Ein geübtes Klavierstück spielen', 1],
    ],
    'Das eine Gedächtnis speichert Wissen, das sich benennen lässt, das andere automatisierte Abläufe. Beide nutzen teilweise verschiedene Hirnregionen.',
    'Patienten mit Schädigung des Hippocampus können oft neue Bewegungsabläufe lernen, ohne sich an die Übung zu erinnern. Das spricht für getrennte Systeme.',
  ),
  le.text(
    'hippocampus',
    'Wie heißt die Struktur im Schläfenlappen des Gehirns, die für die Überführung von Inhalten ins Langzeitgedächtnis wichtig ist?',
    ['Hippocampus', 'Hippokampus'],
    'Hippocampus',
    'Die Struktur ist paarig angelegt und gehört zum limbischen System. Ihr Name leitet sich von ihrer gekrümmten Form ab.',
    'Bei einseitiger Schädigung bleibt Lernen teilweise erhalten. Bei beidseitiger Schädigung ist das Bilden neuer Erinnerungen stark gestört.',
  ),
)

// ═══ lb3 Sozialverhalten und Kommunikation (neu gebaut) ═════════════════════════

const so = bank(NS, 'soz', 'Wikipedia: Soziobiologie', W + 'Soziobiologie')

const essDiff = (p: number): number => 20 - 50 * p
const gruppenNutzen = (n: number): number => (n <= 6 ? 8 - 0.24 * (n - 6) ** 2 : 8 - (1 / 6) * (n - 6) ** 2)

const SOZIAL = gen(
  so.calc(
    'bienen~richtung',
    'Die Sonne steht im Azimut 150° (Himmelsrichtung, von Norden im Uhrzeigersinn gemessen). Eine Biene tanzt auf der senkrechten Wabe, die Schwänzelstrecke weicht 40° nach rechts von der Senkrechten (oben) ab. In welchem Azimut in Grad liegt die Futterquelle?',
    190,
    '°',
    'Oben auf der Wabe bedeutet „zur Sonne“. 40° rechts davon: 150° + 40° = 190°',
    'Der Winkel zur Senkrechten wird auf den Sonnenstand übertragen.',
    'Die Bienen übersetzen den Winkel zur Sonne in den Winkel zur Schwerkraft. Das Verfahren heißt Schwänzeltanz und wurde von von Frisch entschlüsselt.',
  ),
  so.calc(
    'bienen~entfernung',
    'Die Dauer der Schwänzelphase entspricht in dieser Aufgabe etwa 1 s je 1 000 m Entfernung. Eine Tänzerin schwänzelt 1,8 s lang. Wie weit ist die Futterquelle ungefähr entfernt in Metern?',
    1800,
    'm',
    '1,8 s · 1 000 m/s = 1 800 m',
    'Die Dauer wird mit dem gegebenen Maßstab in eine Strecke umgerechnet.',
    'Die Entfernung wird durch Dauer und Tanzform codiert. Bei sehr kurzen Distanzen tanzen Bienen Rundtänze ohne Richtungsangabe.',
  ),
  so.cause(
    'meerkatzen~cause',
    'Grüne Meerkatzen haben unterschiedliche Alarmrufe. Welche Reaktion löst die Wiedergabe des Rufs über Lautsprecher aus? Ordne zu. Eine Reaktion bleibt übrig.',
    [
      ['Alarmruf für Leoparden', 'Die Tiere fliehen auf Bäume'],
      ['Alarmruf für Greifvögel', 'Die Tiere blicken nach oben und suchen Deckung im Gebüsch'],
      ['Alarmruf für Schlangen', 'Die Tiere richten sich auf und betrachten den Boden'],
    ],
    ['Alle Tiere reagieren auf jeden Ruf gleich und fliehen in verschiedene Richtungen'],
    'Seyfarth und Cheney spielten Aufnahmen der Rufe ab, ohne dass ein Raubfeind anwesend war. So ließ sich prüfen, ob schon der Ruf selbst Information trägt.',
    'Die Rufe sind nach der Art der Gefahr verschieden und lösen jeweils eine passende Reaktion aus. Das gilt als Beispiel für referenzielle Kommunikation.',
  ),
  so.calc(
    'ess~calc',
    'Falken kämpfen um eine Ressource, Tauben drohen nur. Der Wert V der Ressource beträgt 40, die Kosten C einer Verletzung 100. Im Gleichgewicht (evolutionär stabile Strategie) beträgt der Anteil der Falken V : C. Wie groß ist der Falkenanteil in Prozent?',
    40,
    '%',
    '40 : 100 = 0,4 = 40 %',
    'Weil die Kosten größer sind als der Wert, kann keine reine Falkenpopulation stabil sein.',
    'Die Spieltheorie beschreibt Entscheidungen, bei denen der Erfolg einer Strategie von den Strategien der anderen abhängt. Sie wurde in der Biologie von Maynard Smith eingeführt.',
  ),
  so.curve(
    'ess~kurve',
    'Der Erfolg einer Strategie hängt vom Anteil der anderen Strategien ab. Der Vorteil der Falken gegenüber den Tauben sinkt, wenn Falken häufig sind, weil sie dann oft auf andere Falken treffen.',
    {
      question:
        'Zeichne den Vorteil der Falkenstrategie gegenüber der Taubenstrategie (Differenz der mittleren Auszahlungen) in Abhängigkeit vom Falkenanteil p. In dieser Aufgabe beträgt er bei p = 0 den Wert 20 und sinkt linear. Bei V = 40 und C = 100 wird er bei p = 0,4 gleich null.',
      xAxis: { min: 0, max: 1, step: 0.2, label: 'Falkenanteil p' },
      yAxis: { min: -40, max: 40, step: 20, label: 'Vorteil der Falken' },
      target: { type: 'samples', points: samples(essDiff, 0, 1, 20) },
      tolerance: { abs: 7 },
      xTolerance: 0.04,
      features: [
        { type: 'monotonic', dir: 'decreasing', from: 0, to: 1 },
        { type: 'passesThrough', x: 0.4, y: 0, tolX: 0.1, tolY: 8 },
      ],
      solution: 'Fallende Gerade von +20 bei p = 0 über den Wert 0 bei p = 0,4 bis −30 bei p = 1.',
      explanation: 'Beim Nullpunkt der Kurve sind beide Strategien gleich erfolgreich, dort stellt sich das Gleichgewicht ein.',
    },
  ),
  so.curve(
    'gruppe~kurve',
    'Mit der Gruppengröße sinkt das Risiko, unbemerkt von einem Fressfeind überrascht zu werden. Gleichzeitig nimmt die Konkurrenz um Nahrung zu.',
    {
      question:
        'Zeichne den Nettonutzen je Tier in Abhängigkeit von der Gruppengröße. In dieser Aufgabe beträgt er bei einem Einzeltier 2, erreicht bei 6 Tieren sein Maximum von 8 und fällt bei 12 Tieren wieder auf 2.',
      xAxis: { min: 1, max: 12, step: 1, label: 'Gruppengröße (Tiere)' },
      yAxis: { min: 0, max: 10, step: 2, label: 'Nettonutzen je Tier' },
      target: { type: 'samples', points: samples(gruppenNutzen, 1, 12, 22) },
      tolerance: { abs: 1.5 },
      xTolerance: 0.1,
      features: [
        { type: 'maximum', x: 6, tol: 1.6 },
        { type: 'extremaCount', kind: 'max', count: 1 },
      ],
      solution: 'Glockenförmige Kurve mit Maximum bei 6 Tieren.',
      explanation: 'Der Gewinn aus Wachsamkeit nimmt ab, die Nahrungskonkurrenz steigt weiter an.',
    },
  ),
  so.text(
    'bombykol',
    'Wie heißt der Sexuallockstoff des Seidenspinners, den Butenandt 1959 als ersten Pheromon-Stoff chemisch aufklärte?',
    ['Bombykol'],
    'Bombykol',
    'Für die Aufklärung benötigte Butenandt die Duftdrüsen von mehreren Hunderttausend weiblichen Faltern. Das Männchen reagiert auf eine sehr geringe Zahl von Molekülen.',
    'Pheromone wirken zwischen Individuen derselben Art. Die Männchen nehmen den Stoff mit großen Antennen wahr.',
  ),
  so.classify(
    'eusozial~classify',
    'Welche Merkmale kennzeichnen eusoziale Tiere wie Honigbienen oder Nacktmulle? Ordne zu.',
    ['Kennzeichen der Eusozialität', 'Kein Kennzeichen'],
    [
      ['Überlappende Generationen im selben Nest', 0],
      ['Fortpflanzung durch wenige Tiere, Arbeitsteilung mit nicht oder kaum fortpflanzungsfähigen Tieren', 0],
      ['Gemeinsame Aufzucht der Jungen', 0],
      ['Paarbindung nur für eine Brutsaison', 1],
      ['Zeitweilige Gruppenbildung bei der Überwinterung', 1],
      ['Zufällige Ansammlung an einer Futterstelle', 1],
    ],
    'Eusozialität ist eine besonders ausgeprägte Form der Gruppenbildung. Entscheidend sind Fortpflanzungsarbeitsteilung, gemeinsame Brutpflege und mehrere Generationen im Nest.',
    'Eusozialität tritt bei Hautflüglern, Termiten und bei zwei Nacktmullarten auf. Sie ist mehrfach unabhängig entstanden.',
  ),
  so.calc(
    'haplodiploid~calc',
    'Bei Hautflüglern entwickeln sich Männchen aus unbefruchteten Eiern (haploid), Weibchen aus befruchteten (diploid). Zwei Arbeiterinnen haben dieselbe Mutter und denselben Vater. Der Vater gibt allen Töchtern identische Gene, von der Mutter erhält jede Tochter die Hälfte. Wie groß ist der Anteil gemeinsamer Gene (Verwandtschaftsgrad) in Prozent?',
    75,
    '%',
    '½ · 100 % (Vater) + ½ · 50 % (Mutter) = 50 % + 25 % = 75 %',
    'Die beiden Genquellen werden getrennt betrachtet und zusammengezählt.',
    'Der Wert liegt über dem Wert zwischen Mutter und Tochter. Diese Besonderheit wird als Hypothese zur Entstehung der Eusozialität diskutiert, gilt aber nicht allein als Erklärung.',
  ),
  so.calc(
    'fellpflege~calc',
    'Bei Pavianen wächst die Zeit für soziale Fellpflege mit der Gruppengröße. In dieser Aufgabe verbringen Tiere einer Gruppe von 40 Tieren 13 % der Tageszeit damit. Je zusätzlichem Tier steigt der Anteil um 0,2 Prozentpunkte. Wie viel Prozent der Tageszeit sind es bei 70 Tieren?',
    19,
    '%',
    '30 zusätzliche Tiere · 0,2 = 6 Prozentpunkte; 13 % + 6 % = 19 %',
    'Zuerst wird der Zuwachs berechnet und zum Ausgangswert addiert.',
    'Die Zeit für soziale Kontakte begrenzt die mögliche Gruppengröße. Fellpflege festigt Beziehungen, die in Konflikten Unterstützung sichern.',
  ),
  so.sort(
    'alarm~sort',
    'Ordne den Ablauf einer Alarmierung von der Wahrnehmung der Gefahr bis zur Reaktion der Gruppe.',
    [
      'Ein Tier entdeckt einen Fressfeind',
      'Das Tier stößt einen Alarmruf aus',
      'Schallwellen breiten sich im Gelände aus',
      'Gruppenmitglieder nehmen den Ruf wahr und deuten ihn',
      'Die Tiere zeigen die passende Fluchtreaktion',
    ],
    'Kommunikation setzt einen Sender, ein Signal, ein Medium und einen Empfänger voraus. Erst die Deutung durch den Empfänger macht den Reiz zum Signal.',
    'Der Sender trägt dabei oft Kosten, weil er auf sich aufmerksam macht. Verwandte Empfänger können den Verlust ausgleichen.',
  ),
  so.classify(
    'paarung~classify',
    'Welches Paarungssystem liegt vor? Ordne zu.',
    ['Monogamie', 'Polygynie', 'Polyandrie', 'Promiskuität'],
    [
      ['Ein Seeelefantenbulle verteidigt viele Weibchen am Strand', 1],
      ['Ein Kohlmeisenpaar zieht gemeinsam die Jungen einer Brutsaison auf', 0],
      ['Ein Blatthühnchenweibchen verpaart sich mit mehreren Männchen, die jeweils brüten', 2],
      ['Ein Gorilla-Silberrücken führt eine Gruppe aus mehreren Weibchen', 1],
      ['Schimpansenweibchen paaren sich mit mehreren Männchen der Gruppe', 3],
      ['Ein Graugänsepaar bleibt über Jahre zusammen', 0],
    ],
    'Die Systeme unterscheiden sich in der Zahl der Partner, die ein Geschlecht in einer Brutsaison hat. Sie hängen von der Verteilung der Ressourcen und von der Brutpflege ab.',
    'Das Paarungssystem bestimmt, wie stark die sexuelle Selektion auf die Geschlechter wirkt. Die Verhältnisse können innerhalb einer Art schwanken.',
  ),
  so.cause(
    'sozialsystem~cause',
    'Welche Sozialstruktur ist bei den Umweltbedingungen zu erwarten? Ordne zu. Eine Folge bleibt übrig.',
    [
      ['Weibchen leben verstreut, ein Männchen kann nur ein Weibchen verteidigen', 'Es entstehen Paare oder einzelgängerische Lebensweise'],
      ['Nahrung liegt in konzentrierten, verteidigbaren Flecken', 'Männchen können mehrere Weibchen verteidigen und leben polygyn'],
      ['Hoher Feinddruck in offenem Gelände', 'Größere Gruppen erhöhen die gemeinsame Wachsamkeit und werden begünstigt'],
    ],
    ['Alle Arten bilden unabhängig von der Umwelt gleich große Gruppen'],
    'Ökologische Faktoren verändern Kosten und Nutzen des Gruppenlebens. Die Sozialsysteme einer Verwandtschaftsgruppe können deshalb sehr unterschiedlich ausfallen.',
    'Der Zusammenhang wurde zuerst bei Vögeln und Primaten beschrieben. Er erlaubt Vorhersagen über Sozialsysteme aus der Ökologie.',
  ),
  so.multi(
    'kommunikation~multi',
    'Welche Aussagen zur Kommunikation zwischen Tieren sind zutreffend? Wähle alle zutreffenden aus.',
    [
      'Ein Signal wirkt nur, wenn Sender und Empfänger es gleich deuten.',
      'Signale können durch Selektion auffälliger und eindeutiger werden.',
      'Ein Alarmruf kann den Rufer selbst gefährden und Verwandten nützen.',
    ],
    [
      'Kommunikation findet ausschließlich zwischen Tieren derselben Art statt.',
      'Jedes Signal gibt immer vollständige und ehrliche Information.',
      'Tierische Signale und menschliche Sprache unterscheiden sich in keinem Merkmal.',
    ],
    'Signale werden durch Selektion geformt, wenn Sender und Empfänger davon im Mittel profitieren. Auch zwischen verschiedenen Arten gibt es Informationsaustausch.',
    'Warnrufe bestimmter Vögel werden zum Beispiel auch von Säugetieren beachtet. Täuschungen kommen vor, bleiben aber nur selten und lassen sich nur halten, wenn die meisten Signale zuverlässig sind.',
  ),
  so.text(
    'ess-begriff',
    'Wie nennt man eine Strategie, die in einer Population nicht durch eine seltene Mutantenstrategie verdrängt werden kann (Abkürzung ESS)?',
    ['evolutionär stabile Strategie', 'evolutionsstabile Strategie', 'ESS', 'evolutionär stabile Strategie (ESS)', 'evolutionsstabile Strategie (ESS)'],
    'evolutionär stabile Strategie',
    'Der Begriff beschreibt einen Gleichgewichtszustand, in dem keine alternative Strategie höhere Fitness erreicht. Er wurde zunächst auf Kämpfe zwischen Tieren angewendet.',
    'Die Idee lässt sich auf viele Verhaltensentscheidungen übertragen, etwa Paarungs- und Nahrungsstrategien. Eine ESS kann aus einer Mischung aus Strategien bestehen.',
  ),
  so.mc(
    'rang~mc',
    'In Gruppen mit stabiler Rangordnung kommt es seltener zu ernsthaften Kämpfen als in Gruppen mit wechselnden Rangverhältnissen. Welche Erklärung trifft zu?',
    'Die Tiere kennen ihre Positionen und weichen Kämpfen aus, sodass Verletzungsrisiko und Energieverbrauch sinken.',
    [
      'Rangniedrige Tiere haben keinen Zugang zu Nahrung und bleiben deshalb völlig passiv und unauffällig.',
      'Ranghohe Tiere sind in jeder Situation körperlich stärker als alle anderen Tiere der Gruppe.',
      'Die Rangordnung wird bei jedem Kampf durch Zufall neu ausgelost und bleibt nie bestehen.',
    ],
    'Eine bekannte Rangordnung ersetzt wiederholte Kämpfe durch Drohen und Ausweichen. Dadurch ändert sich der Aufwand, den Konflikte der Gruppe kosten.',
    'Rangordnungen sind bei Hühnern als Hackordnung bekannt. Rangunterschiede bestimmen häufig den Zugang zu Nahrung und Fortpflanzung.',
  ),
)

// ═══ lb3 Methoden der Verhaltensbiologie (neu gebaut) ══════════════════════════

const me = bank(NS, 'meth', 'Wikipedia: Verhaltensbiologie', W + 'Verhaltensbiologie')

const aktivitaetReh = (h: number): number => 8 + 75 * Math.exp(-(((h - 6) / 2.2) ** 2)) + 65 * Math.exp(-(((h - 19) / 2.5) ** 2))

const METHODEN = gen(
  me.classify(
    'sampling~classify',
    'Welche Beobachtungsmethode wird beschrieben? Ordne zu.',
    ['Focal-Animal-Sampling', 'Scan-Sampling', 'Ad-libitum-Sampling'],
    [
      ['Ein Weibchen wird 20 Minuten lang ohne Unterbrechung beobachtet', 0],
      ['Ein Jungtier wird den Vormittag über verfolgt und seine Interaktionen werden gezählt', 0],
      ['Alle 5 Minuten wird notiert, was jedes sichtbare Tier der Herde gerade tut', 1],
      ['Der Aktivitätsanteil von 40 Tieren wird im Minutentakt als Momentaufnahme erfasst', 1],
      ['Bei der ersten Erkundung eines unbekannten Rudels wird alles Auffällige festgehalten', 2],
      ['Ein seltener Kampf wird beim Spaziergang spontan notiert', 2],
    ],
    'Die Methoden unterscheiden sich darin, ob einzelne Tiere oder die Gruppe betrachtet werden und ob die Erfassung nach festem Plan abläuft.',
    'Für Zeitanteile und Häufigkeiten eignen sich Methoden mit festem Plan. Unsystematische Notizen helfen vor allem bei der ersten Orientierung und bei seltenen Ereignissen.',
  ),
  me.calc(
    'zeitbudget~calc',
    'Ein Tier wird 40 min lang beobachtet: 14 min Fressen, 10 min Ruhen, 12 min Fortbewegung, die übrige Zeit Fellpflege. Wie viel Prozent der Beobachtungszeit entfallen auf Fellpflege?',
    10,
    '%',
    '40 − 14 − 10 − 12 = 4 min; 4 : 40 = 10 %',
    'Zuerst wird die Zeit der Fellpflege als Rest bestimmt, danach auf die Gesamtzeit bezogen.',
    'Die Aufteilung der Zeit auf Verhaltensweisen heißt Zeitbudget. Sie macht Verhalten zwischen Individuen und Arten vergleichbar.',
  ),
  me.calc(
    'scan~calc',
    'In 8 Scans einer Herde wurden insgesamt 200 Beobachtungen von Einzeltieren protokolliert. Davon waren 72 Tiere beim Fressen. Wie viel Prozent der Beobachtungen betreffen das Fressen?',
    36,
    '%',
    '72 : 200 = 0,36 = 36 %',
    'Der Anteil wird als Quotient aus Treffern und allen Beobachtungen berechnet.',
    'Der Anteil der Momentaufnahmen schätzt den Zeitanteil des Verhaltens. Die Schätzung wird mit mehr Scans genauer.',
  ),
  me.calc(
    'reliabilitaet~calc',
    'Zwei Beobachter protokollieren dieselben 50 Verhaltensereignisse unabhängig voneinander. Bei 43 Ereignissen stimmen die Kategorien überein. Wie hoch ist die Übereinstimmung in Prozent?',
    86,
    '%',
    '43 : 50 = 0,86 = 86 %',
    'Die Zahl der übereinstimmenden Zuordnungen wird auf alle Ereignisse bezogen.',
    'Die Übereinstimmung zwischen Beobachtern ist ein Maß für die Objektivität der Daten. Bei zu geringer Übereinstimmung müssen die Kategorien genauer definiert werden.',
  ),
  me.mc(
    'anthropo~mc',
    'Welche Protokollzeile ist frei von Deutungen und eignet sich für eine Verhaltensbeobachtung?',
    'Das Männchen läuft 3 m auf das andere Tier zu, hebt den Kopf, das andere weicht 2 m zurück.',
    [
      'Das Männchen ist wütend auf das andere Tier und will es aus seinem Revier vertreiben.',
      'Das Weibchen schämt sich über die Niederlage und versteckt sich deshalb im Gebüsch.',
      'Das Jungtier freut sich über das Futter und bedankt sich beim Muttertier.',
    ],
    'Beobachtungen sollen beschreiben, was zu sehen ist. Deutungen von Gefühlen und Absichten gehören erst in die Auswertung.',
    'Die Zuschreibung menschlicher Eigenschaften nennt man Anthropomorphismus. Sie kann Beobachtungen verfälschen.',
  ),
  me.match(
    'tierschutz~match',
    'Ordne den Grundsätzen des 3R-Prinzips ihre Bedeutung zu. Eine Bedeutung passt zu keinem Grundsatz.',
    ['Replace (Ersetzen)', 'Reduce (Verringern)', 'Refine (Verbessern)'],
    [
      'Statt lebender Tiere werden wenn möglich Zellkulturen oder Computermodelle genutzt',
      'Durch gute Versuchsplanung und Statistik wird die Zahl der Tiere gering gehalten',
      'Haltung und Versuch werden so gestaltet, dass Belastung und Schmerzen kleiner werden',
    ],
    'Der Versuch wird so lange wiederholt, bis das erwartete Ergebnis erscheint',
    'Die drei Grundsätze benennen drei Hebel, mit denen sich Tierversuche ethisch verantwortbarer gestalten lassen. Sie gelten in der Verhaltensforschung ebenso wie in der Medizin.',
    'Das Prinzip geht auf Russell und Burch zurück und ist in Gesetzen zum Tierschutz verankert. Auch Beobachtungsstudien im Freiland müssen Störungen der Tiere gering halten.',
  ),
  me.classify(
    'variablen~classify',
    'Ein Experiment prüft, ob die Futtermenge die Zahl der Drohgesänge von Rotkehlchenmännchen im Revier beeinflusst. Ordne den Größen ihre Rolle im Versuch zu.',
    ['Unabhängige Variable', 'Abhängige Variable', 'Konstant gehaltene Größe'],
    [
      ['Futtermenge im Revier', 0],
      ['Anzahl der Drohgesänge pro Stunde', 1],
      ['Tageszeit der Beobachtung', 2],
      ['Brutstadium der Tiere', 2],
      ['Dauer der Beobachtung je Revier', 2],
    ],
    'Im Versuch wird eine Größe verändert, eine andere gemessen. Alles Übrige soll gleich bleiben, damit sich Unterschiede auf die verändernde Größe zurückführen lassen.',
    'Durch das Konstanthalten störender Größen wird der Zusammenhang zwischen zwei Größen sichtbar. Nicht kontrollierbare Einflüsse werden durch Wiederholungen ausgeglichen.',
  ),
  me.calc(
    'mittelwert~calc',
    'Bei fünf Tieren wird die Reaktionszeit auf einen Reiz gemessen: 3,8 s; 4,2 s; 4,6 s; 4,0 s; 4,4 s. Wie groß ist der Mittelwert in Sekunden?',
    4.2,
    's',
    '(3,8 + 4,2 + 4,6 + 4,0 + 4,4) : 5 = 21,0 : 5 = 4,2 s',
    'Die Messwerte werden addiert und durch ihre Anzahl geteilt.',
    'Der Mittelwert fasst Messreihen zusammen. Erst zusammen mit der Streuung zeigt er, wie verlässlich er ist.',
  ),
  me.cause(
    'versuchstyp~cause',
    'Welche Frage beantwortet der Versuchstyp? Ordne zu. Eine Frage bleibt übrig.',
    [
      ['Isolationsexperiment (Kaspar-Hauser-Versuch)', 'Welche Anteile eines Verhaltens treten ohne vorherige Erfahrung auf?'],
      ['Kreuzaufzucht (Cross-Fostering)', 'Übernehmen die Jungen das Verhalten der Pflegeeltern oder das der leiblichen Eltern?'],
      ['Beobachtung im Freiland', 'Wie sieht das Verhalten unter natürlichen Bedingungen aus?'],
    ],
    ['Empfindet ein Tier Schmerz, den nur eine Selbstbeobachtung klärt?'],
    'Jeder Versuchstyp trennt bestimmte Einflüsse. Isolation schließt Erfahrung aus, Kreuzaufzucht trennt Erbe und Umwelt, das Freiland liefert die natürliche Situation.',
    'Aussagekräftig wird die Forschung durch Kombination der Verfahren. Ein einzelner Versuch kann meist nur einen Teil der Frage beantworten.',
  ),
  me.match(
    'technik~match',
    'Ordne jeder Methode ihren typischen Nutzen zu. Ein Nutzen passt zu keiner Methode.',
    ['GPS-Besenderung', 'Lichtschranke am Nesteingang', 'Videoaufzeichnung', 'Beringung'],
    [
      'Bestimmung der Aufenthaltsorte und Wanderwege über große Entfernungen',
      'Zählung, wie oft ein Tier eine Stelle passiert',
      'Mehrfach auswertbare Aufnahmen ohne Störung durch Beobachter',
      'Wiedererkennung einzelner Vögel und Bestimmung ihrer Lebensspanne',
    ],
    'Direkte Messung der Gedanken eines Tieres',
    'Technische Verfahren erweitern, was ein Beobachter erfassen kann. Jedes Verfahren erfasst nur bestimmte Größen.',
    'Besender und Kameras können das Verhalten selbst verändern. Der Einfluss muss kontrolliert werden.',
  ),
  me.mc(
    'reaktivitaet~mc',
    'Wildtiere fliehen, wenn sich ein Beobachter nähert, und zeigen dann kaum Fressverhalten. Wie lässt sich dieser Messfehler verringern?',
    'Die Tiere werden an den Beobachter gewöhnt oder dieser beobachtet aus einem Tarnzelt.',
    [
      'Der Beobachter nähert sich und beschleunigt so die Gewöhnung der Tiere.',
      'Die Beobachtungszeit wird verkürzt, damit die Tiere weniger gestört werden.',
      'Das Protokoll wird allein aus der Erinnerung am Abend verfasst.',
    ],
    'Die Anwesenheit des Beobachters kann das Verhalten verändern. Dieser Einfluss lässt sich durch Gewöhnung, Abstand oder verdeckte Beobachtung vermindern.',
    'Gewöhnte Tiere zeigen meist ihr natürliches Repertoire. Die Gewöhnung braucht oft Wochen und muss dokumentiert werden.',
  ),
  me.calc(
    'zwillinge~calc',
    'In einer Zwillingsstudie beträgt die Korrelation eines Verhaltensmerkmals bei eineiigen Zwillingen 0,80 und bei zweieiigen 0,50. Die Heritabilität nach Falconer ist h² = 2 · (r(eineiig) − r(zweieiig)). Wie groß ist h²?',
    0.6,
    '',
    '2 · (0,80 − 0,50) = 0,6',
    'Die Differenz der Korrelationen wird verdoppelt.',
    'Eineiige Zwillinge teilen alle Gene, zweieiige im Mittel die Hälfte der variablen Gene. Aus dem Unterschied der Ähnlichkeit lässt sich der erbliche Anteil an der Merkmalsvarianz schätzen.',
  ),
  me.sort(
    'versuchsplan~sort',
    'Ordne die Schritte einer verhaltensbiologischen Untersuchung.',
    [
      'Beobachtung und Fragestellung',
      'Aufstellen einer prüfbaren Hypothese',
      'Planung des Versuchs mit Kontrolle',
      'Durchführung und Protokollierung',
      'Auswertung mit statistischen Methoden',
      'Überprüfung der Ergebnisse durch Wiederholung',
    ],
    'Die Schritte gehören zum üblichen Weg der naturwissenschaftlichen Erkenntnisgewinnung. Jeder Schritt baut auf dem vorigen auf.',
    'Das Ergebnis kann zu neuen Fragen führen. Die Untersuchung beginnt dann von vorn.',
  ),
  me.cloze(
    'guete',
    'Ergänze die fehlenden Begriffe.',
    'Stimmen zwei Beobachter bei denselben Ereignissen überein, spricht das für hohe ___. Liefert eine Wiederholung unter gleichen Bedingungen gleiche Werte, spricht das für hohe ___.',
    [['Objektivität'], ['Reliabilität', 'Zuverlässigkeit']],
    'Gütekriterien beschreiben, wie verlässlich eine Messung ist. Beide Kriterien lassen sich durch genaue Definitionen und Wiederholungen verbessern.',
    'Ein weiteres Kriterium ist die Validität. Sie fragt, ob tatsächlich das gemessen wird, was gemessen werden soll.',
  ),
  me.curve(
    'tagesaktivitaet~kurve',
    'Rehe sind überwiegend in den Dämmerungsstunden aktiv. Am Mittag und in der Nacht ruhen sie überwiegend.',
    {
      question:
        'Zeichne den Anteil aktiver Tiere eines Rehbestandes im Tagesverlauf (0 bis 24 Uhr). In dieser Aufgabe liegen die Maxima bei etwa 6 Uhr (80 %) und 19 Uhr (70 %), dazwischen und nachts sind es etwa 10 %.',
      xAxis: { min: 0, max: 24, step: 3, label: 'Uhrzeit in h' },
      yAxis: { min: 0, max: 100, step: 20, label: 'Aktive Tiere in %' },
      target: { type: 'samples', points: samples(aktivitaetReh, 0, 24, 48) },
      tolerance: { abs: 15 },
      xTolerance: 0.08,
      features: [{ type: 'extremaCount', kind: 'max', count: 2 }],
      solution: 'Zweigipfelige Kurve mit Maxima um 6 Uhr und um 19 Uhr, dazwischen und nachts niedrig.',
      explanation: 'Zwei Aktivitätsgipfel in der Dämmerung sind typisch für dämmerungsaktive Arten.',
    },
  ),
  me.text(
    'anthropomorphismus',
    'Wie nennt man den Fehler, tierischem Verhalten menschliche Gefühle und Absichten zuzuschreiben?',
    ['Anthropomorphismus', 'Anthropomorphisierung', 'Vermenschlichung'],
    'Anthropomorphismus',
    'Der Begriff setzt sich aus griechischen Wörtern für „Mensch“ und „Gestalt“ zusammen. Er gilt als häufige Fehlerquelle bei der Beschreibung von Tierverhalten.',
    'Wissenschaftliche Protokolle beschreiben beobachtbares Verhalten. Deutungen werden erst durch Experimente gestützt.',
  ),
)


// ═══ Export ═══════════════════════════════════════════════════════════════════════

export const BIOLOGIE_LK12_NEU_ERG_C_GENERATORS: Record<string, Topic['generate']> = {
  'bi-lk12-lb3-verhalten__neu': VERHALTEN,
  'bi-lk12-lb3-lernen': LERNEN,
  'bi-lk12-lb3-sozial': SOZIAL,
  'bi-lk12-lb3-ethologie-methoden': METHODEN,
}
