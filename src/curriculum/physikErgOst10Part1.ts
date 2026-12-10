/**
 * Physik-Ergaenzungspool, Gruppe Ost10, Teil 1 (Themen 1 bis 3, Niveau Oberstufe / Gym ST Jg. 10):
 *   - ph-erg-ost10-fermat-prinzip
 *   - ph-erg-ost10-gravitationsfeld-ortsfaktor
 *   - ph-erg-ost10-satelliten-kosmische-geschwindigkeit
 *
 * Alle Aufgaben handgeschrieben (eigene Formulierungen). dedupeKey: `ph:erg:ost10:<slug>:<fakt>`.
 * Stoffwerte (Lichtgeschwindigkeiten, Ortsfaktoren, Erdmasse, G) sind in den Aufgaben als gegeben angegeben.
 */
import { mixedVariants } from './taskHelpers'
import type { Topic } from './types'
import { K, ce, click, cloze, draw, mc, ms, pm, seg, slider, srt, val, withScenarioGroups } from './physikErgOst10Kit'
import { cdSamplesFromFunction, cdVariant } from './physikErgWidgetKit'

// ─── ph-erg-ost10-fermat-prinzip ───────────────────────────────────────────────

const f = K('fermat')

const fermat: Topic['generate'] = mixedVariants(
  mc({
    key: f('prinzip'),
    q: 'Welche Aussage beschreibt das Fermat’sche Prinzip richtig?',
    right: 'Licht läuft zwischen zwei Punkten auf dem Weg, für den es die kleinste Zeit braucht.',
    wrong: [
      'Licht läuft immer auf dem Weg mit der kleinsten Streckenlänge, egal in welchem Stoff.',
      'Licht läuft immer auf dem Weg, auf dem es am wenigsten Energie verliert.',
      'Licht läuft immer auf dem Weg, auf dem es senkrecht auf Grenzflächen trifft.',
    ],
    why: 'Das Fermat’sche Prinzip sagt: Zwischen zwei Punkten wählt das Licht den Weg mit der extremalen, meist der kleinsten Laufzeit. In einem einzigen Stoff mit überall gleicher Lichtgeschwindigkeit ist das zugleich der kürzeste Weg, die Gerade. Bei verschiedenen Stoffen kann der zeitlich schnellste Weg länger sein als der kürzeste.',
    fw: 'Pierre de Fermat formulierte das Prinzip im 17. Jahrhundert. Es erklärt Geradlinigkeit, Reflexion und Brechung mit einem einzigen Grundgedanken: Licht „wählt“ den Weg mit der kürzesten Laufzeit.',
  }),
  ms({
    key: f('aussagen'),
    q: 'Welche Aussagen zum Fermat’schen Prinzip sind richtig?',
    right: [
      'In einem Stoff mit überall gleicher Lichtgeschwindigkeit ist die Gerade der Weg mit der kleinsten Laufzeit.',
      'Bei der Reflexion am ebenen Spiegel hat der tatsächliche Lichtweg die kleinste Gesamtlänge.',
      'Bei der Brechung ist der Lichtweg im Allgemeinen nicht der kürzeste, aber der zeitlich schnellste.',
    ],
    wrong: [
      'Licht wählt immer den Weg, der die wenigsten Grenzflächen schneidet.',
      'Licht braucht auf allen möglichen Wegen zwischen zwei Punkten gleich lang.',
      'Das Prinzip gilt nur für sichtbares Licht, nicht für andere elektromagnetische Wellen.',
    ],
    why: 'Im gleichen Stoff gibt kürzester Weg auch kleinste Zeit, daher die Gerade und beim Spiegel der Weg über den Spiegelpunkt. Beim Übergang in einen anderen Stoff spart das Licht Zeit, indem es im „schnellen“ Stoff mehr Weg zurücklegt als im „langsamen“. Das Prinzip gilt für Wellen allgemein und nicht nur für sichtbares Licht.',
    fw: 'Mit dem Fermat’schen Prinzip lassen sich Reflexionsgesetz und Brechungsgesetz herleiten. Es ist ein Beispiel für ein Extremalprinzip in der Physik.',
  }),
  mc({
    key: f('schwimmer'),
    q: 'Ein Rettungsschwimmer läuft am Strand viel schneller, als er im Wasser schwimmt. Eine ertrinkende Person ist schräg gegenüber im Wasser. Welchen Weg wählt er, um sie in der kürzesten Zeit zu erreichen?',
    right: 'Er läuft ein Stück am Strand entlang und schwimmt dann auf kurzem Weg zur Person.',
    wrong: [
      'Er läuft auf der geraden Verbindungslinie, weil sie der kürzeste Weg ist.',
      'Er läuft bis direkt neben die Person und schwimmt dann den ganzen Rest, da Laufen am schnellsten ist.',
      'Er schwimmt sofort los und nutzt den Strand gar nicht.',
    ],
    why: 'Die Gerade ist zwar die kürzeste Strecke, aber ein großer Teil läge im langsamen Wasser. Besser ist ein Knick: Er legt im schnellen Strandbereich mehr Strecke zurück und verkürzt so den langsamen Schwimmweg. Die Gesamtzeit wird kleiner, obwohl die Strecke länger ist. Genau so wählt das Licht beim Übergang von Luft in Wasser seinen Weg.',
    fw: 'Die Rettungsschwimmer-Analogie zeigt: Der schnellste Weg muss nicht der kürzeste sein. Das Licht „knickt“ an der Grenzfläche, weil es in den beiden Stoffen verschieden schnell ist.',
  }),
  cloze({
    key: f('luecke-schwimmer'),
    q: 'Ergänze den Vergleich zwischen Rettungsschwimmer und Licht.',
    segments: [
      'Der Rettungsschwimmer läuft am ',
      ' einen längeren Weg als im Wasser, weil er dort ',
      ' vorankommt. Das Licht knickt an der Grenzfläche, damit seine ',
      ' möglichst klein ist.',
    ],
    accepted: [['Strand', 'Land', 'Sand'], ['schneller'], ['Laufzeit', 'Zeit', 'Gesamtzeit']],
    solution: 'Strand; schneller; Laufzeit',
    why: 'Im schnellen Bereich lohnt sich ein langer Weg, im langsamen Bereich ein kurzer. Dadurch ist die Gesamtzeit am kleinsten. Das Licht verhält sich beim Brechen genauso und minimiert seine Laufzeit.',
    fw: 'Die Brechung kann man als Kompromiss zwischen Weglänge und Geschwindigkeit verstehen.',
  }),
  val({
    key: f('laufzeit-sonne'),
    q: 'Licht legt im Vakuum 300 000 km in jeder Sekunde zurück (in dieser Aufgabe gegeben). Wie lange braucht es für eine Strecke von 90 000 km?',
    value: 0.3,
    unit: 's',
    kind: 'decimal',
    why: 'Laufzeit = Weg : Geschwindigkeit = 90 000 km : 300 000 km/s = 0,3 s. Das Licht braucht also 0,3 Sekunden.',
    fw: 'Die Laufzeit berechnet man als t = s : v. Das Fermat’sche Prinzip vergleicht genau diese Laufzeiten für verschiedene mögliche Wege.',
    eps: 0.005,
  }),
  val({
    key: f('laufzeit-wasser'),
    q: 'In Wasser breitet sich Licht mit 225 000 km/s aus (in dieser Aufgabe gegeben). Wie viele Mikrosekunden braucht es für 450 m Wasser? (1 µs = 0,000001 s)',
    value: 2,
    unit: 'µs',
    kind: 'decimal',
    why: 'Die Strecke 450 m sind 0,45 km. Laufzeit = 0,45 km : 225 000 km/s = 0,000002 s = 2 µs.',
    fw: 'Weil Licht in Wasser langsamer ist als in Luft, braucht es für die gleiche Strecke länger. Dieser Unterschied ist die Ursache der Brechung.',
    eps: 0.01,
  }),
  val({
    key: f('zeit-schwimmer'),
    q: 'Ein Rettungsschwimmer läuft am Strand 36 m mit 6 m/s und schwimmt danach 12 m mit 1,5 m/s. Wie lange braucht er insgesamt?',
    value: 14,
    unit: 's',
    kind: 'integer',
    why: 'Laufen: 36 m : 6 m/s = 6 s. Schwimmen: 12 m : 1,5 m/s = 8 s. Gesamtzeit: 6 s + 8 s = 14 s.',
    fw: 'Bei zwei Teilstrecken addiert man die Teilzeiten t = s : v. Der Vergleich solcher Gesamtzeiten zeigt, welcher Weg am schnellsten ist.',
  }),
  val({
    key: f('kuerzester-weg'),
    q: 'Licht soll von A (0 | 3) über einen waagerechten Spiegel auf der x-Achse zu B (8 | 3) laufen (Einheit: Meter). Spiegle A an der x-Achse und miss die Strecke A′B. Wie lang ist der kürzeste Weg über den Spiegel?',
    value: 10,
    unit: 'm',
    kind: 'integer',
    why: 'Der Spiegelpunkt von A ist A′ (0 | −3). Der Abstand A′B ist die Hypotenuse eines Dreiecks mit den Katheten 8 m und 6 m: √(8² + 6²) = √100 = 10 m. Der kürzeste Weg über den Spiegel ist 10 m lang.',
    fw: 'Der Weg über den Spiegelpunkt hat dieselbe Länge wie die Gerade von A′ nach B. Jeder andere Auftreffpunkt führt zu einem längeren Weg und damit zu einer größeren Laufzeit.',
  }),
  click({
    key: f('auftreffpunkt-klick'),
    q: 'Das Licht geht von A (1 | 2) zum Spiegel auf der x-Achse und dann zu B (7 | 4). An welchem Punkt P des Spiegels trifft es auf? Tipp: Spiegle A an der x-Achse und verbinde mit B.',
    points: [{ x: 3, y: 0 }],
    markers: [
      { x: 1, y: 2, label: 'A' },
      { x: 7, y: 4, label: 'B' },
    ],
    xRange: [0, 8],
    yRange: [0, 5],
    cell: 34,
    instruction: 'Tippe den Auftreffpunkt P auf dem Spiegel (x-Achse) an:',
    solution: 'P (3 | 0)',
    why: 'Der Spiegelpunkt von A ist A′ (1 | −2). Die Gerade von A′ nach B (7 | 4) steigt um 6 auf 6 nach rechts, also mit Steigung 1. Sie schneidet die x-Achse bei x = 3. Der Auftreffpunkt ist P (3 | 0). Einfalls- und Reflexionswinkel sind dort gleich groß.',
    fw: 'Aus dem Fermat’schen Prinzip folgt das Reflexionsgesetz: Der Lichtweg über den Spiegel ist am kürzesten, wenn Einfallswinkel und Reflexionswinkel gleich sind.',
  }),
  slider({
    key: f('auftreffpunkt-regler'),
    q: 'Licht geht von A (0 | 3) zum Spiegel auf der x-Achse und dann zu B (8 | 3). Der Auftreffpunkt ist P (x | 0). Bei welchem x ist die gesamte Laufzeit am kleinsten?',
    label: 'Auftreffpunkt x in m',
    min: 0,
    max: 8,
    step: 1,
    start: 1,
    correct: 4,
    instruction: 'Stelle den Auftreffpunkt so ein, dass der Lichtweg am kürzesten ist:',
    solution: 'x = 4 m',
    why: 'A und B liegen gleich hoch über dem Spiegel, das Dreieck A′PB ist bei x = 4 gerade eine Gerade. Dann sind beide Wegstücke gleich lang (je 5 m, zusammen 10 m). Bei x = 1 wären es etwa 3,2 m + 7,6 m = 10,8 m, also länger.',
    fw: 'Der Lichtweg mit kleinster Laufzeit liegt symmetrisch. Der Einfallswinkel ist dann gleich dem Reflexionswinkel.',
  }),
  draw({
    key: f('lichtweg-zeichnen'),
    q: 'Zeichne den Lichtweg von A (0 | 3) über einen waagerechten Spiegel auf der x-Achse zu B (8 | 3): erst die Strecke von A zum Auftreffpunkt, dann die Strecke zu B.',
    xMax: 8,
    yMax: 4,
    objects: [seg('s0', 0, 3, 4, 0), seg('s1', 4, 0, 8, 3)],
    instruction: 'Zeichne zwei Strecken: A zum Auftreffpunkt auf der x-Achse, dann zum Punkt B.',
    solution: 'Strecken (0|3)–(4|0) und (4|0)–(8|3)',
    why: 'Der Auftreffpunkt liegt in der Mitte bei x = 4, weil A und B gleich hoch über dem Spiegel liegen. So ist der Weg über den Spiegel am kürzesten und damit nach Fermat auch der mit der kleinsten Laufzeit.',
    fw: 'Zeichnerisch findet man den Lichtweg am Spiegel, indem man den Spiegelpunkt von A mit B verbindet und den Schnittpunkt mit dem Spiegel bestimmt.',
  }),
  srt({
    key: f('sort-laufzeit'),
    q: 'Gegeben sind die Lichtgeschwindigkeiten: Luft 300 000 km/s, Wasser 225 000 km/s, Glas 200 000 km/s. Ordne die vier Lichtwege nach der Laufzeit, kleinste zuerst.',
    inOrder: ['1,5 m in Glas', '2 m in Wasser', '3 m in Luft', '3 m in Wasser'],
    why: 'Laufzeit t = s : v. Glas: 1,5 m : 200 000 km/s = 7,5 ns. Wasser (2 m): 2 m : 225 000 km/s ≈ 8,9 ns. Luft (3 m): 3 m : 300 000 km/s = 10 ns. Wasser (3 m): ≈ 13,3 ns. Der kürzeste Weg ist hier also auch der schnellste, aber der Stoff spielt eine Rolle.',
    fw: 'Beim Vergleich von Laufzeiten reicht die Weglänge nicht aus. Man muss auch die Geschwindigkeit im jeweiligen Stoff betrachten.',
  }),
  pm({
    key: f('situation-folge'),
    q: 'Ordne jeder Situation die Folgerung aus dem Fermat’schen Prinzip zu.',
    pairs: [
      ['Licht in einem einheitlichen Stoff', 'läuft geradlinig'],
      ['Reflexion an einem ebenen Spiegel', 'Einfallswinkel gleich Reflexionswinkel'],
      ['Übergang von Luft in Wasser', 'Strahl wird zum Lot hin gebrochen'],
      ['Rettungsschwimmer am Strand', 'läuft länger im schnellen Bereich'],
    ],
    why: 'Im einheitlichen Stoff ist die Gerade der schnellste Weg. Beim Spiegel minimiert der Weg mit gleichen Winkeln die Laufzeit. Beim Übergang in den langsameren Stoff Wasser legt das Licht dort einen kürzeren Weg zurück, der Strahl wird zum Lot hin gebrochen. Der Schwimmer läuft im schnelleren Strandbereich weiter.',
    fw: 'Das Fermat’sche Prinzip verbindet Geradlinigkeit, Reflexion und Brechung zu einer einzigen Aussage.',
  }),
  ce({
    key: f('ursache-wirkung'),
    q: 'Ordne jeder Ursache die passende Wirkung beim Lichtweg zu.',
    leftTitle: 'Ursache',
    rightTitle: 'Wirkung',
    pairs: [
      ['Licht ist im zweiten Stoff langsamer.', 'Es legt dort einen kürzeren Weg zurück.'],
      ['Licht ist im zweiten Stoff schneller.', 'Es legt dort einen längeren Weg zurück.'],
      ['Beide Stoffe haben dieselbe Lichtgeschwindigkeit.', 'Der Lichtweg ist eine Gerade.'],
      ['Der Spiegel ist eben und liegt zwischen A und B.', 'Der Weg über den Spiegelpunkt ist am kürzesten.'],
    ],
    why: 'Das Licht minimiert seine Gesamtzeit. Im langsameren Stoff spart es Zeit durch einen kurzen Weg, im schnelleren darf es mehr Weg zurücklegen. Gibt es keinen Geschwindigkeitsunterschied, gibt es auch keinen Knick.',
    fw: 'Aus dem Verhältnis der Lichtgeschwindigkeiten in den beiden Stoffen ergibt sich der Knick des Strahls, das Snellius’sche Brechungsgesetz.',
  }),
  mc({
    key: f('snellius-qualitativ'),
    q: 'Ein Lichtstrahl geht von Luft in Glas, wo Licht langsamer ist. Wie verläuft der Strahl im Glas?',
    right: 'Er wird zum Einfallslot hin gebrochen, der Winkel zum Lot wird kleiner.',
    wrong: [
      'Er wird vom Einfallslot weg gebrochen, der Winkel zum Lot wird größer.',
      'Er läuft ohne Knick geradeaus weiter.',
      'Er wird an der Grenzfläche vollständig reflektiert.',
    ],
    why: 'Im langsameren Glas lohnt sich ein kurzer Weg. Ein steilerer Verlauf, also näher am Einfallslot, verkürzt die Strecke im Glas. Deshalb ist der Winkel im Glas kleiner als in der Luft.',
    fw: 'Beim Übergang in einen optisch dichteren Stoff, in dem Licht langsamer ist, wird das Licht zum Lot hin gebrochen. Beim Übergang in einen dünneren Stoff ist es umgekehrt.',
  }),
)

const fermatGroups: Record<string, string> = {
  [f('auftreffpunkt-klick')]: f('szenario-spiegelweg'),
  [f('auftreffpunkt-regler')]: f('szenario-spiegelweg'),
  [f('lichtweg-zeichnen')]: f('szenario-spiegelweg'),
  [f('schwimmer')]: f('szenario-schwimmer'),
  [f('luecke-schwimmer')]: f('szenario-schwimmer'),
}

export const OST10_FERMAT: Topic['generate'] = withScenarioGroups(fermatGroups, fermat)

// ─── ph-erg-ost10-gravitationsfeld-ortsfaktor ──────────────────────────────────

const g = K('gravfeld')

const gravfeld: Topic['generate'] = mixedVariants(
  mc({
    key: g('definition'),
    q: 'Wie ist die Gravitationsfeldstärke g an einem Ort definiert?',
    right: 'g ist der Quotient aus der Gravitationskraft auf einen Körper und der Masse dieses Körpers (g = F : m).',
    wrong: [
      'g ist das Produkt aus der Masse eines Körpers und seinem Abstand vom Massenmittelpunkt.',
      'g ist die Beschleunigung, die ein Körper nur dann erfährt, wenn er frei fällt, und hat keinen Bezug zur Kraft.',
      'g ist die Masse des Körpers, der das Feld erzeugt.',
    ],
    why: 'Die Feldstärke g = F : m gibt an, welche Kraft pro Kilogramm Masse an einem Ort wirkt. Ihre Einheit ist N/kg. Auf der Erde ist g etwa 9,81 N/kg. Das ist der Ortsfaktor, und er entspricht zugleich der Fallbeschleunigung 9,81 m/s².',
    fw: 'Das Gravitationsfeld ordnet jedem Raumpunkt einen Vektor zu. Seine Länge ist die Feldstärke g, seine Richtung die Richtung der Kraft auf eine Probemasse.',
  }),
  ms({
    key: g('radial-aussagen'),
    q: 'Welche Aussagen über das Gravitationsfeld einer Kugel wie der Erde sind richtig?',
    right: [
      'Die Feldlinien zeigen von außen auf den Mittelpunkt zu.',
      'Die Feldlinien liegen weiter außen weniger dicht, die Feldstärke ist dort kleiner.',
      'Das Feld ist eine Eigenschaft des Raums, auch ohne dass dort ein Probekörper ist.',
    ],
    wrong: [
      'Die Feldstärke nimmt mit der Höhe zu.',
      'Das Gravitationsfeld existiert nur an der Erdoberfläche.',
      'Die Feldlinien verlaufen kreisförmig um die Erde herum.',
    ],
    why: 'Das Feld einer Kugel ist radial: Die Feldlinien laufen auf den Mittelpunkt zu. Je weiter weg, desto weiter laufen die Linien auseinander, die Feldstärke sinkt. Das Feld ist im ganzen Raum vorhanden, auch wenn dort kein Körper ist.',
    fw: 'Feldlinienbilder zeigen die Richtung des Feldes und durch ihre Dichte auch die Stärke. Im Nahbereich der Erdoberfläche sind die Feldlinien nahezu parallel, das Feld ist dort fast homogen.',
  }),
  mc({
    key: g('masse-gewicht'),
    q: 'Ein Astronaut hat auf der Erde die Masse 80 kg. Er steht auf dem Mond, wo der Ortsfaktor kleiner ist. Was gilt dort?',
    right: 'Seine Masse beträgt weiterhin 80 kg, seine Gewichtskraft ist kleiner als auf der Erde.',
    wrong: [
      'Seine Masse ist kleiner, seine Gewichtskraft bleibt gleich.',
      'Masse und Gewichtskraft sind beide kleiner als auf der Erde.',
      'Masse und Gewichtskraft bleiben unverändert, nur der Ortsfaktor ändert sich.',
    ],
    why: 'Die Masse ist eine Eigenschaft des Körpers und überall gleich. Die Gewichtskraft F = m · g hängt vom Ortsfaktor ab. Auf dem Mond ist g kleiner, also wirkt auch die Gewichtskraft weniger.',
    fw: 'Masse und Gewichtskraft werden oft verwechselt. Die Masse misst man in kg, die Gewichtskraft in N. Die Gewichtskraft ändert sich mit dem Ort, die Masse nicht.',
  }),
  mc({
    key: g('homogen-labor'),
    q: 'Warum darf man im Klassenraum das Gravitationsfeld der Erde als homogen ansehen?',
    right: 'Auf der kleinen Strecke im Raum ändern sich Richtung und Stärke praktisch nicht.',
    wrong: [
      'Weil die Gravitationskraft in Gebäuden von den Wänden abgeschirmt wird.',
      'Weil die Erde keine Kugel, sondern eine Scheibe ist.',
      'Weil die Feldstärke an jedem Ort der Erde gleich ist.',
    ],
    why: 'Auf wenigen Metern Höhe ändert sich der Abstand zum Erdmittelpunkt (6 371 km) kaum. Richtung und Betrag von g bleiben praktisch gleich. In großen Höhen oder bei Weltraumflügen gilt das nicht mehr.',
    fw: 'Ein homogenes Feld hat parallele Feldlinien mit gleichem Abstand. Für Fallversuche im Labor genügt dieses Modell, für Satelliten braucht man das radiale Feld.',
  }),
  val({
    key: g('gewicht-mond'),
    q: 'Ein Astronaut hat die Masse 75 kg. Der Ortsfaktor des Mondes beträgt 1,62 N/kg (in dieser Aufgabe gegeben). Wie groß ist seine Gewichtskraft auf dem Mond?',
    value: 121.5,
    unit: 'N',
    kind: 'decimal',
    why: 'F = m · g = 75 kg · 1,62 N/kg = 121,5 N. Auf der Erde wären es 75 kg · 9,81 N/kg ≈ 736 N, also etwa das Sechsfache.',
    fw: 'Die Gewichtskraft berechnet man aus Masse und Ortsfaktor: F = m · g. Auf dem Mond ist g etwa ein Sechstel des Erdwerts.',
    eps: 0.05,
  }),
  val({
    key: g('masse-jupiter'),
    q: 'Auf dem Jupiter beträgt der Ortsfaktor 24,8 N/kg (in dieser Aufgabe gegeben). Eine Sonde erfährt dort eine Gewichtskraft von 4 960 N. Welche Masse hat die Sonde?',
    value: 200,
    unit: 'kg',
    kind: 'integer',
    why: 'Aus F = m · g folgt m = F : g = 4 960 N : 24,8 N/kg = 200 kg. Die Masse der Sonde ist dieselbe wie auf der Erde.',
    fw: 'Durch Umstellen von F = m · g erhält man m = F : g. Mit einem Federkraftmesser lässt sich so aus der Gewichtskraft die Masse bestimmen, wenn der Ortsfaktor bekannt ist.',
  }),
  val({
    key: g('feldstaerke-planet'),
    q: 'Auf einem fernen Planeten wirkt auf einen Probekörper der Masse 5 kg die Gravitationskraft 18,5 N. Wie groß ist die Gravitationsfeldstärke dort?',
    value: 3.7,
    unit: 'N/kg',
    kind: 'decimal',
    why: 'g = F : m = 18,5 N : 5 kg = 3,7 N/kg. Das ist etwa so viel wie auf dem Mars.',
    fw: 'Die Feldstärke g = F : m beschreibt das Feld, nicht den Probekörper. Mit einem anderen Probekörper erhält man am gleichen Ort denselben Wert.',
    eps: 0.01,
  }),
  val({
    key: g('hoehe-faktor'),
    q: 'Ein Körper wird so weit von der Erde entfernt, dass sein Abstand vom Erdmittelpunkt dreimal so groß ist wie der Erdradius. Um welchen Faktor ist die Gravitationskraft auf ihn dann kleiner als an der Oberfläche?',
    value: 9,
    unit: '',
    kind: 'integer',
    why: 'Nach dem Gravitationsgesetz gilt F ~ 1 : r². Bei dreifachem Abstand ist die Kraft 1 : 3² = 1 : 9 des ursprünglichen Wertes. Sie ist also 9-mal kleiner.',
    fw: 'Die Gravitationskraft nimmt mit dem Quadrat des Abstands ab (1 : r²). Verdoppelt man den Abstand, so wird sie ein Viertel, verdreifacht man ihn, ein Neuntel.',
  }),
  val({
    key: g('feldstaerke-hoehe'),
    q: 'An der Erdoberfläche gilt g = 9,81 N/kg. Wie groß ist die Feldstärke in einem Abstand vom Erdmittelpunkt, der doppelt so groß ist wie der Erdradius? Runde auf zwei Nachkommastellen.',
    value: 2.45,
    unit: 'N/kg',
    kind: 'decimal',
    why: 'g ~ 1 : r². Bei doppeltem Abstand ist g ein Viertel: 9,81 N/kg : 4 = 2,4525 N/kg ≈ 2,45 N/kg.',
    fw: 'Die Feldstärke nimmt nach außen quadratisch ab. In 400 km Höhe (ISS) ist sie mit etwa 8,7 N/kg nur wenig kleiner als an der Oberfläche.',
    eps: 0.01,
  }),
  val({
    key: g('gesetz-kugeln'),
    q: 'Zwei Kugeln mit je 100 kg stehen mit 0,5 m Abstand ihrer Mittelpunkte. Berechne die Gravitationskraft zwischen ihnen mit F = G · m₁ · m₂ : r² und G = 6,674 · 10⁻¹¹ N·m²/kg² (gegeben). Gib das Ergebnis in Mikronewton an (1 µN = 0,000001 N).',
    value: 2.67,
    unit: 'µN',
    kind: 'decimal',
    why: 'F = 6,674 · 10⁻¹¹ · 100 · 100 : 0,5² N = 6,674 · 10⁻¹¹ · 10 000 : 0,25 N = 2,67 · 10⁻⁶ N. Das sind etwa 2,67 µN, eine winzige Kraft.',
    fw: 'Das Gravitationsgesetz F = G · m₁ · m₂ : r² gilt für Kugeln, deren Mittelpunkte den Abstand r haben. Die Gravitationskonstante G ist sehr klein, deshalb bemerkt man die Anziehung kleiner Körper nicht.',
    eps: 0.02,
  }),
  click({
    key: g('diagramm-klick'),
    q: 'Auf einem Planeten ist die Feldstärke an der Oberfläche 16 N/kg. Das Diagramm zeigt die Feldstärke g (senkrecht, in N/kg) über dem Abstand r vom Planetenmittelpunkt (waagerecht, in Planetenradien). Der Punkt für r = 1 ist markiert. Tippe die Punkte für r = 2 und r = 4 an.',
    points: [
      { x: 2, y: 4 },
      { x: 4, y: 1 },
    ],
    markers: [{ x: 1, y: 16, label: 'Oberfläche' }],
    xRange: [0, 5],
    yRange: [0, 17],
    cell: 24,
    instruction: 'Tippe die beiden gesuchten Punkte an:',
    solution: 'Punkte (2 | 4) und (4 | 1)',
    why: 'Es gilt g ~ 1 : r². Bei r = 2 ist g ein Viertel: 16 : 4 = 4 N/kg. Bei r = 4 ist g ein Sechzehntel: 16 : 16 = 1 N/kg.',
    fw: 'Die Kurve g(r) fällt mit wachsendem Abstand schnell ab. Sie ist keine Gerade, sondern eine Hyperbel (1 : r²).',
  }),
  cdVariant({
    key: g('diagramm-zeichnen'),
    question: 'Auf einem Planeten ist die Feldstärke an der Oberfläche 16 N/kg (Abstand r = 1 Planetenradius vom Mittelpunkt). Zeichne den Verlauf der Feldstärke g im Außenraum für Abstände von 1 bis 4 Planetenradien (g in N/kg).',
    xAxis: { min: 0, max: 5, step: 1, label: 'Abstand r in Planetenradien' },
    yAxis: { min: 0, max: 16, step: 2, label: 'Feldstärke g in N/kg' },
    domain: [1, 4],
    target: { type: 'samples', points: cdSamplesFromFunction((r) => 16 / r ** 2, 1, 4, 61) },
    keyXs: [2, 3],
    tolerance: { abs: 1.3 },
    features: [
      { type: 'startsAt', y: 16, tol: 1.5 },
      { type: 'monotonic', dir: 'decreasing', from: 1, to: 4 },
    ],
    solution: 'Stark fallende Kurve durch (1 | 16), (2 | 4), (3 | etwa 1,8) und (4 | 1), keine Gerade.',
    explanation: 'Es gilt g ~ 1 : r². Bei r = 1 ist g = 16 N/kg. Bei r = 2 ist g = 16 : 4 = 4 N/kg, bei r = 3 etwa 16 : 9 = 1,8 N/kg und bei r = 4 ist g = 16 : 16 = 1 N/kg. Die Kurve fällt anfangs steil und läuft dann flach aus.',
    fw: 'Verdoppelt man den Abstand zum Mittelpunkt, sinkt die Feldstärke auf ein Viertel. Diese 1 : r²-Abhängigkeit prägt die Form der g(r)-Kurve.',
  }),
  pm({
    key: g('himmelskoerper'),
    q: 'Ordne den Himmelskörpern den ungefähren Ortsfaktor an der Oberfläche zu.',
    leftTitle: 'Himmelskörper',
    rightTitle: 'Ortsfaktor',
    pairs: [
      ['Mond', '1,6 N/kg'],
      ['Mars', '3,7 N/kg'],
      ['Erde', '9,8 N/kg'],
      ['Jupiter', '24,8 N/kg'],
    ],
    why: 'Der Ortsfaktor hängt von Masse und Radius des Himmelskörpers ab. Der kleine Mond hat nur etwa ein Sechstel des Erdwertes, der Riese Jupiter mehr als das Doppelte.',
    fw: 'Der Ortsfaktor ist an der Oberfläche eines Himmelskörpers g = G · M : R². Je größer die Masse und je kleiner der Radius, desto stärker ist das Feld.',
  }),
  srt({
    key: g('sort-ortsfaktor'),
    q: 'Ordne die Himmelskörper nach dem Ortsfaktor an der Oberfläche (g in N/kg): Mond 1,6; Mars 3,7; Erde 9,8; Jupiter 24,8. Beginne mit dem kleinsten Wert.',
    inOrder: ['Mond', 'Mars', 'Erde', 'Jupiter'],
    why: 'Mond 1,6 < Mars 3,7 < Erde 9,8 < Jupiter 24,8. Auf dem Jupiter wäre die Gewichtskraft eines Körpers mehr als doppelt so groß wie auf der Erde, auf dem Mond nur etwa ein Sechstel.',
    fw: 'Die Reihenfolge ergibt sich aus Masse und Radius der Himmelskörper. Der Ortsfaktor ist eine Eigenschaft des jeweiligen Ortes.',
  }),
  cloze({
    key: g('luecke-feldstaerke'),
    q: 'Ergänze die Definition der Feldstärke.',
    segments: [
      'Die Gravitationsfeldstärke ist der Quotient aus der ',
      ' auf einen Körper und der ',
      ' des Körpers. Ihre Einheit ist ',
      '.',
    ],
    accepted: [['Kraft', 'Gravitationskraft', 'Gewichtskraft'], ['Masse'], ['N/kg', 'Newton pro Kilogramm']],
    solution: 'Kraft; Masse; N/kg',
    why: 'g = F : m. Dividiert man die Kraft in Newton durch die Masse in Kilogramm, erhält man die Einheit N/kg.',
    fw: 'N/kg ist dasselbe wie m/s². Die Feldstärke ist daher zugleich die Fallbeschleunigung im Gravitationsfeld.',
  }),
  cloze({
    key: g('luecke-radial'),
    q: 'Ergänze die Aussagen über das Feld der Erde.',
    segments: [
      'Das Gravitationsfeld der Erde ist ein ',
      ' Feld: Alle Feldlinien zeigen zum ',
      ' der Erde. Mit größerem Abstand wird die Feldstärke ',
      '.',
    ],
    accepted: [['radiales', 'radial', 'zentrales'], ['Mittelpunkt', 'Zentrum', 'Erdmittelpunkt'], ['kleiner', 'geringer', 'schwächer']],
    solution: 'radiales; Mittelpunkt; kleiner',
    why: 'Bei einer Kugel zeigen die Feldlinien radial zum Mittelpunkt. Mit dem Abstand weiten sie sich auf, die Feldstärke nimmt ab.',
    fw: 'Bei einer kugelsymmetrischen Masse wirkt das Feld von außen so, als sei die ganze Masse im Mittelpunkt vereint.',
  }),
  ce({
    key: g('gesetz-je-desto'),
    q: 'Ordne jede Veränderung der Auswirkung auf die Gravitationskraft F = G · m₁ · m₂ : r² zu.',
    leftTitle: 'Veränderung',
    rightTitle: 'Auswirkung auf F',
    pairs: [
      ['Der Abstand r wird verdoppelt.', 'F sinkt auf ein Viertel.'],
      ['Der Abstand r wird halbiert.', 'F wird viermal so groß.'],
      ['Eine der Massen wird verdoppelt.', 'F wird doppelt so groß.'],
      ['Beide Massen werden verdoppelt.', 'F wird viermal so groß.'],
    ],
    why: 'F ist proportional zum Produkt der Massen und umgekehrt proportional zum Quadrat des Abstands. Doppelte Masse: doppelte Kraft. Doppelter Abstand: 1 : 2² = ein Viertel. Halber Abstand: 1 : (1/2)² = vier. Beide Massen doppelt: 2 · 2 = 4.',
    fw: 'Das Gravitationsgesetz hat zwei Aussagen: Die Kraft wächst mit dem Produkt der Massen und fällt mit dem Quadrat des Abstands.',
  }),
)

const gravfeldGroups: Record<string, string> = {
  [g('diagramm-klick')]: g('szenario-diagramm'),
  [g('diagramm-zeichnen')]: g('szenario-diagramm'),
  [g('luecke-feldstaerke')]: g('szenario-definition'),
  [g('definition')]: g('szenario-definition'),
  [g('hoehe-faktor')]: g('szenario-abstand'),
  [g('gesetz-je-desto')]: g('szenario-abstand'),
}

export const OST10_GRAVFELD: Topic['generate'] = withScenarioGroups(gravfeldGroups, gravfeld)

// ─── ph-erg-ost10-satelliten-kosmische-geschwindigkeit ─────────────────────────

const s = K('satellit')

const satellit: Topic['generate'] = mixedVariants(
  mc({
    key: s('kraft-zentripetal'),
    q: 'Ein Satellit umkreist die Erde auf einer Kreisbahn. Welche Kraft hält ihn auf dieser Bahn?',
    right: 'Die Gravitationskraft der Erde wirkt als Zentripetalkraft zum Erdmittelpunkt.',
    wrong: [
      'Ein Antrieb des Satelliten gleicht ständig die Fliehkraft aus.',
      'Die Erdatmosphäre drückt den Satelliten auf die Bahn.',
      'Die Gravitationskraft der Sonne hält ihn auf der Bahn um die Erde.',
    ],
    why: 'Auf der Kreisbahn muss eine Kraft zum Mittelpunkt zeigen, die Zentripetalkraft. Im Weltraum ist das die Gravitationskraft der Erde. Ein Antrieb ist nicht nötig, solange keine Reibung bremst.',
    fw: 'Aus der Gleichsetzung von Gravitationskraft und Zentripetalkraft, G·m·M : r² = m·v² : r, folgt die Bahngeschwindigkeit v = √(G·M : r).',
  }),
  ms({
    key: s('aussagen'),
    q: 'Welche Aussagen über Satelliten auf Kreisbahnen um die Erde sind richtig?',
    right: [
      'Je größer der Bahnradius, desto kleiner ist die Bahngeschwindigkeit.',
      'Die Bahngeschwindigkeit hängt nicht von der Masse des Satelliten ab.',
      'Ein Satellit auf einer Kreisbahn fällt ständig zur Erde, verfehlt sie aber wegen seiner Bahngeschwindigkeit.',
    ],
    wrong: [
      'Ein Satellit in großer Höhe ist schneller als einer in geringer Höhe.',
      'Schwere Satelliten brauchen eine größere Bahngeschwindigkeit als leichte.',
      'In Satellitenhöhe gibt es keine Gravitation mehr.',
    ],
    why: 'Aus v = √(G·M : r) folgt: Mit größerem Radius sinkt v, und die Satellitenmasse kürzt sich heraus. Der Satellit fällt ständig in Richtung Erde, bewegt sich aber so schnell seitwärts, dass er die gekrümmte Erdoberfläche immer verfehlt.',
    fw: 'Die Bahngeschwindigkeit hängt nur von der Zentralmasse M und dem Bahnradius r ab. Daher ziehen schwere und leichte Satelliten auf derselben Bahn mit gleicher Geschwindigkeit.',
  }),
  mc({
    key: s('schwerelos'),
    q: 'Warum schweben Astronauten in der ISS, obwohl dort in 400 km Höhe die Gravitation fast so groß ist wie auf der Erde?',
    right: 'Station und Astronauten befinden sich im freien Fall um die Erde und fallen gleich schnell.',
    wrong: [
      'Weil es in 400 km Höhe keine Gravitation mehr gibt.',
      'Weil die Fliehkraft die Gravitationskraft völlig aufhebt und die Erde nicht mehr anzieht.',
      'Weil die Luft in der Station fehlt und deshalb keine Kräfte wirken.',
    ],
    why: 'In der ISS-Höhe beträgt g noch etwa 8,7 N/kg. Die Station fällt aber zusammen mit allem, was sich darin befindet, auf einer Kreisbahn um die Erde. Weil alle Körper gleich schnell fallen, drücken sie nicht gegeneinander. Das fühlt sich an wie Schwerelosigkeit.',
    fw: 'Schwerelosigkeit bedeutet nicht, dass keine Gravitation wirkt, sondern dass alle Körper gleich beschleunigt werden. Ein fallender Aufzug erzeugt dasselbe Gefühl kurzzeitig.',
  }),
  cloze({
    key: s('luecke-freifall'),
    q: 'Ergänze die Erklärung zur Schwerelosigkeit.',
    segments: [
      'Eine Raumstation befindet sich im ',
      ' um die Erde. Deshalb spüren Astronauten ihr Gewicht nicht und sind ',
      '.',
    ],
    accepted: [['Freifall', 'freien Fall', 'freier Fall'], ['schwerelos', 'gewichtslos']],
    solution: 'Freifall; schwerelos',
    why: 'Station und Besatzung fallen gemeinsam. Weil sich nichts gegeneinander drückt, entsteht der Eindruck der Schwerelosigkeit.',
    fw: 'Wahre Schwerelosigkeit gäbe es nur sehr weit von allen Massen entfernt. Die Mikrogravitation in Raumstationen ist die Folge des freien Falls.',
  }),
  val({
    key: s('v1-berechnen'),
    q: 'Berechne die 1. kosmische Geschwindigkeit mit v = √(g · r). Rechne mit g = 9,81 N/kg und dem Erdradius r = 6 371 km (gegeben). Gib das Ergebnis in km/s an, gerundet auf eine Nachkommastelle.',
    value: 7.9,
    unit: 'km/s',
    kind: 'decimal',
    why: 'v = √(9,81 m/s² · 6 371 000 m) = √(62 500 000 m²/s²) ≈ 7 906 m/s ≈ 7,9 km/s. Das ist die Geschwindigkeit für eine Kreisbahn knapp über der Erdoberfläche (ohne Luftwiderstand).',
    fw: 'Für eine Kreisbahn nahe der Oberfläche ist die Zentripetalkraft gleich der Gewichtskraft: m·v² : r = m·g. Daraus folgt v = √(g·r).',
    eps: 0.06,
  }),
  val({
    key: s('umlaufzeit-nah'),
    q: 'Ein Satellit umkreist die Erde knapp über der Oberfläche mit v = 7,9 km/s. Der Erdradius beträgt 6 371 km. Wie lange braucht er für einen Umlauf? Gib die Zeit in Minuten an, gerundet auf eine ganze Zahl.',
    value: 84,
    unit: 'min',
    kind: 'integer',
    why: 'Der Umfang der Bahn ist 2π · 6 371 km ≈ 40 030 km. Zeit = Weg : Geschwindigkeit = 40 030 km : 7,9 km/s ≈ 5 067 s. Das sind 5 067 : 60 ≈ 84 Minuten.',
    fw: 'Die kürzeste mögliche Umlaufzeit eines Erdsatelliten beträgt etwa 84 Minuten. Höher fliegende Satelliten brauchen länger.',
  }),
  val({
    key: s('iss-geschwindigkeit'),
    q: 'Die ISS umkreist die Erde auf einer fast kreisförmigen Bahn mit dem Radius 6 770 km und braucht für einen Umlauf 92 Minuten (in dieser Aufgabe gegeben). Berechne ihre Bahngeschwindigkeit in km/s, gerundet auf eine Nachkommastelle.',
    value: 7.7,
    unit: 'km/s',
    kind: 'decimal',
    why: 'Bahnumfang: 2π · 6 770 km ≈ 42 536 km. Umlaufzeit: 92 · 60 s = 5 520 s. v = 42 536 km : 5 520 s ≈ 7,7 km/s.',
    fw: 'Die Geschwindigkeit auf einer Kreisbahn ist v = 2π·r : T. Die ISS fliegt etwas langsamer als die 1. kosmische Geschwindigkeit, weil ihr Bahnradius größer als der Erdradius ist.',
    eps: 0.06,
  }),
  val({
    key: s('geostationaer-v'),
    q: 'Ein geostationärer Satellit kreist in 36 000 km Höhe über dem Äquator. Der Erdradius ist 6 400 km, die Umlaufzeit 24 h (gegeben). Berechne seine Bahngeschwindigkeit in km/s, gerundet auf zwei Nachkommastellen.',
    value: 3.08,
    unit: 'km/s',
    kind: 'decimal',
    why: 'Bahnradius: 36 000 km + 6 400 km = 42 400 km. Umfang: 2π · 42 400 km ≈ 266 400 km. Zeit: 24 · 3 600 s = 86 400 s. v = 266 400 km : 86 400 s ≈ 3,08 km/s.',
    fw: 'Ein geostationärer Satellit umläuft die Erde in 24 Stunden in der Äquatorebene und steht von der Erde aus gesehen scheinbar still. Das nutzt man für Fernseh- und Wettersatelliten.',
    eps: 0.02,
  }),
  val({
    key: s('v2-fluchtgeschwindigkeit'),
    q: 'Die 2. kosmische Geschwindigkeit ist das √2-Fache der 1. kosmischen Geschwindigkeit. Berechne sie für v₁ = 7,9 km/s (√2 ≈ 1,414), gerundet auf eine Nachkommastelle.',
    value: 11.2,
    unit: 'km/s',
    kind: 'decimal',
    why: 'v₂ = √2 · v₁ ≈ 1,414 · 7,9 km/s ≈ 11,17 km/s. Gerundet sind das 11,2 km/s.',
    fw: 'Mit mindestens 11,2 km/s kann ein Körper das Gravitationsfeld der Erde verlassen (ohne Antrieb und Luftwiderstand). Man nennt dies die Fluchtgeschwindigkeit.',
    eps: 0.06,
  }),
  cloze({
    key: s('luecke-kosmisch'),
    q: 'Ergänze die beiden kosmischen Geschwindigkeiten (gerundet, in km/s).',
    segments: [
      'Die 1. kosmische Geschwindigkeit beträgt etwa ',
      ' km/s. Mit etwa ',
      ' km/s kann ein Körper das Schwerefeld der Erde verlassen.',
    ],
    accepted: [['7,9', '7.9', '8'], ['11,2', '11.2', '11']],
    solution: '7,9; 11,2',
    why: 'Mit 7,9 km/s erreicht man eine erdnahe Kreisbahn. Ab 11,2 km/s reicht die Energie, um dem Schwerefeld der Erde zu entkommen.',
    fw: 'Die beiden Werte hängen über den Faktor √2 zusammen. Zum Verlassen des Sonnensystems braucht man etwa 16,7 km/s (3. kosmische Geschwindigkeit).',
  }),
  slider({
    key: s('regler-start'),
    q: 'Ein Satellit soll knapp über der Erdoberfläche auf eine Kreisbahn gebracht werden. Welche Startgeschwindigkeit in Bahnrichtung ist nötig (auf ganze km/s gerundet)?',
    label: 'Geschwindigkeit in km/s',
    min: 0,
    max: 14,
    step: 1,
    start: 3,
    correct: 8,
    instruction: 'Stelle die erforderliche Geschwindigkeit ein:',
    solution: 'etwa 8 km/s (genauer 7,9 km/s)',
    why: 'Die 1. kosmische Geschwindigkeit beträgt etwa 7,9 km/s, auf ganze km/s gerundet also 8 km/s. Bei weniger Geschwindigkeit fällt der Satellit zurück zur Erde, bei deutlich mehr verlässt er die Kreisbahn.',
    fw: 'Die 1. kosmische Geschwindigkeit ist die Bahngeschwindigkeit für eine Kreisbahn dicht über der Erdoberfläche.',
  }),
  ce({
    key: s('startgeschwindigkeit-bahnform'),
    q: 'Ein Körper wird in großer Höhe waagerecht abgeschossen. Ordne der Startgeschwindigkeit die Bahn zu.',
    leftTitle: 'Startgeschwindigkeit',
    rightTitle: 'Bahn',
    pairs: [
      ['kleiner als 7,9 km/s', 'Der Körper fällt zur Erde zurück.'],
      ['genau 7,9 km/s', 'Kreisbahn dicht über der Erde'],
      ['zwischen 7,9 und 11,2 km/s', 'Ellipsenbahn um die Erde'],
      ['mindestens 11,2 km/s', 'Der Körper verlässt das Erdfeld.'],
    ],
    why: 'Je schneller der Körper startet, desto weiter fliegt er an der gekrümmten Erde vorbei. Bei 7,9 km/s ist die Bahnkrümmung gleich der Erdkrümmung, die Bahn wird ein Kreis. Darüber entstehen Ellipsen, ab 11,2 km/s kommt der Körper nicht mehr zurück.',
    fw: 'Newtons Gedankenexperiment der „Kanonenkugel“ zeigt, wie aus einem Wurf ein Satellitenorbit wird: Bei genügend hoher Geschwindigkeit fällt die Kugel um die Erde herum.',
  }),
  pm({
    key: s('satellitenarten'),
    q: 'Ordne die Satelliten den passenden Bahnen zu.',
    leftTitle: 'Satellit',
    rightTitle: 'Bahn',
    pairs: [
      ['Fernsehsatellit', 'geostationär in etwa 36 000 km Höhe'],
      ['Internationale Raumstation', 'erdnah in etwa 400 km Höhe'],
      ['Navigationssatellit (GPS)', 'mittlere Höhe von etwa 20 000 km'],
      ['Marssonde beim Start', 'Fluchtbahn mit mehr als 11,2 km/s'],
    ],
    why: 'Fernsehsatelliten stehen geostationär über einem festen Punkt. Die ISS fliegt knapp über der Atmosphäre. Navigationssatelliten bewegen sich in mittlerer Höhe, damit viele von jedem Punkt aus sichtbar sind. Eine Marssonde muss die Erde verlassen und braucht deshalb mehr als die Fluchtgeschwindigkeit.',
    fw: 'Die Bahnhöhe wird nach dem Zweck gewählt: Erdbeobachtung niedrig, Navigation mittelhoch, Rundfunk und Wetterbeobachtung geostationär.',
  }),
  srt({
    key: s('sort-umlaufzeit'),
    q: 'Ordne die Bahnen nach der Umlaufzeit, die kürzeste zuerst: ISS (etwa 92 min), Navigationssatellit (etwa 12 h), geostationärer Satellit (24 h), Mond (etwa 27 Tage).',
    inOrder: ['ISS', 'Navigationssatellit', 'geostationärer Satellit', 'Mond'],
    why: 'Je größer der Bahnradius, desto länger die Umlaufzeit. Die ISS ist am nächsten an der Erde und braucht 92 Minuten. Der Mond ist mit etwa 384 000 km am weitesten entfernt und braucht rund 27 Tage.',
    fw: 'Nach dem 3. Kepler’schen Gesetz wächst die Umlaufzeit mit dem Bahnradius: T² ist proportional zu r³.',
  }),
  mc({
    key: s('masse-unabhaengig'),
    q: 'Zwei Satelliten mit den Massen 200 kg und 2 000 kg umkreisen die Erde auf derselben Bahn. Was gilt für ihre Bahngeschwindigkeiten?',
    right: 'Beide haben dieselbe Bahngeschwindigkeit.',
    wrong: [
      'Der schwerere Satellit ist zehnmal so schnell.',
      'Der leichtere Satellit ist zehnmal so schnell.',
      'Der schwerere Satellit ist wegen der größeren Gravitationskraft langsamer.',
    ],
    why: 'In v = √(G·M : r) kommt die Satellitenmasse nicht vor. Die größere Gravitationskraft auf den schweren Satelliten wird durch seine größere Trägheit genau ausgeglichen.',
    fw: 'Diese Massenunabhängigkeit hängt mit der Gleichheit von schwerer und träger Masse zusammen. Sie gilt auch beim freien Fall.',
  }),
)

const satellitGroups: Record<string, string> = {
  [s('v1-berechnen')]: s('szenario-v1'),
  [s('regler-start')]: s('szenario-v1'),
  [s('luecke-kosmisch')]: s('szenario-v1'),
  [s('schwerelos')]: s('szenario-freifall'),
  [s('luecke-freifall')]: s('szenario-freifall'),
}

export const OST10_SATELLIT: Topic['generate'] = withScenarioGroups(satellitGroups, satellit)
