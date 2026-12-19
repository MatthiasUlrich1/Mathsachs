/**
 * Biologie Jahrgangsstufe 11 Leistungskurs (Gymnasium Sachsen), Lernbereich 3 „Ökologie und Nachhaltigkeit“ – Ergänzung C:
 * oekologie__neu, populationen, population-modelle, kreislauf, landwirtschaft, naturschutz, population-wachstum.
 * Weitere lb3-Themen: `biologieLk11NeuErgC2.ts`, Wahlbereiche: `biologieLk11NeuErgC3.ts`.
 *
 * Abgrenzung der überschneidenden Themen:
 *  - populationen = Parameter, dichteabhängige/-unabhängige Faktoren, r/K, Überlebenskurven, Fang-Wiederfang.
 *  - population-modelle = Modelle (exponentiell, logistisch, Lotka-Volterra), Rechnen mit N(t), Kapazität, Zyklen.
 *  - population-wachstum = Wachstumsphasen in Kulturen, Daten und Tabellen, Zählkammer, Bevölkerungsentwicklung.
 *  - kreislauf = Prozesse und beteiligte Organismen des C- und N-Kreislaufs.
 *  - naturschutz = Schutzgebiete, Renaturierung, Wiederansiedlung, hormonartige Substanzen.
 * Zahlen, die nicht sicher sind, stehen als „in dieser Aufgabe gegeben“ oder „etwa“. Keine Bilder.
 */
import type { Topic } from './types'
import { bank, gen, samples } from './biologieLk11NeuErgB'

// ═══ lb3 Ökologie und Nachhaltigkeit (Kopie mit neuen Aufgaben) ══════════════════

const ok = bank('ergC', 'oeko', 'Wikipedia: Ökologie', 'https://de.wikipedia.org/wiki/%C3%96kologie')

/** Asymmetrische Toleranzkurve: Minimum 5 °C, Optimum 25 °C, Maximum 40 °C. */
const toleranz = (t: number): number => {
  if (t <= 5 || t >= 40) return 0
  if (t <= 25) {
    const u = (t - 5) / 20
    return 100 * (3 * u * u - 2 * u * u * u)
  }
  const u = (t - 25) / 15
  return 100 * (1 - (3 * u * u - 2 * u * u * u))
}

const OEKOLOGIE = gen(
  ok.classify(
    'faktoren',
    'Gehört der Umweltfaktor zu den abiotischen oder zu den biotischen Faktoren? Ordne zu.',
    ['Abiotischer Faktor', 'Biotischer Faktor'],
    [
      ['Salzgehalt des Bodens', 0],
      ['Lichtintensität am Waldboden', 0],
      ['pH-Wert eines Sees', 0],
      ['Bestäubung durch Hummeln', 1],
      ['Parasitenbefall', 1],
      ['Fraßdruck durch Rehe', 1],
    ],
    'Abiotische Faktoren gehen von der unbelebten Umwelt aus, biotische von anderen Lebewesen. Wechselwirkungen mit Artgenossen oder anderen Arten zählen zu den biotischen Faktoren.',
    'Im Ökosystem wirken beide Gruppen gleichzeitig. Die Reaktion eines Organismus lässt sich meist nur beschreiben, wenn man mehrere Faktoren zusammen betrachtet.',
  ),
  ok.curve(
    'toleranzkurve',
    'Die Toleranzkurve zeigt, wie die Leistung eines Organismus von einem Umweltfaktor abhängt. Sie ist meist nicht symmetrisch, weil Enzyme oberhalb ihres Optimums rascher geschädigt werden als unterhalb.',
    {
      question:
        'Eine wechselwarme Art wächst nur zwischen 5 °C und 40 °C, bei etwa 25 °C am schnellsten. Zeichne ihre relative Wachstumsrate (Maximum = 100 %) in Abhängigkeit von der Temperatur. Außerhalb von 5 bis 40 °C findet kein Wachstum statt.',
      xAxis: { min: 0, max: 45, step: 5, label: 'Temperatur in °C' },
      yAxis: { min: 0, max: 100, step: 20, label: 'Wachstumsrate in %' },
      target: { type: 'samples', points: samples(toleranz, 0, 45, 90) },
      tolerance: { abs: 12 },
      xTolerance: 0.04,
      features: [
        { type: 'maximum', x: 25, tol: 4 },
        { type: 'extremaCount', kind: 'max', count: 1 },
      ],
      solution: 'Eingipflige Kurve mit Optimum bei etwa 25 °C, flacherer Anstieg ab 5 °C und steilerer Abfall bis 40 °C.',
      explanation: 'Zwischen Minimum und Maximum liegt der Toleranzbereich, im Optimum ist die Leistung am größten. Zu den Grenzen hin nimmt sie ab.',
    },
  ),
  ok.mc(
    'minimum',
    'Ein Gärtner düngt Tomaten reichlich mit Stickstoff und Kalium, die Pflanzen wachsen trotzdem kaum besser. Eine Bodenanalyse zeigt einen sehr geringen Phosphatgehalt. Welche ökologische Regel beschreibt das?',
    'Der Faktor im Minimum begrenzt das Wachstum, auch wenn andere Faktoren reichlich vorliegen.',
    [
      'Der Faktor im Überschuss begrenzt das Wachstum, weil zu viel Stickstoff die Wurzeln schädigt.',
      'Alle Faktoren wirken unabhängig, daher addieren sich die Wirkungen der einzelnen Düngergaben.',
      'Die Pflanze gleicht den Phosphatmangel immer durch zusätzlichen Stickstoff vollständig aus.',
    ],
    'Die Pflanze wächst nur so weit, wie der knappste lebensnotwendige Stoff es erlaubt. Zusätzliche Gaben der anderen Stoffe verbessern die Lage nicht.',
    'Justus von Liebig formulierte diese Regel für die Pflanzenernährung. Sie gilt in abgewandelter Form auch für Licht, Wasser und Wärme.',
  ),
  ok.match(
    'begriffe',
    'Ordne die Fachbegriffe ihrer Bedeutung zu. Eine Erklärung passt zu keinem Begriff.',
    ['Biotop', 'Biozönose', 'Ökologische Nische', 'Ökologische Potenz'],
    [
      'Lebensraum mit seinen abiotischen Bedingungen',
      'Gesamtheit aller Lebewesen eines Lebensraums',
      'Gesamtheit der Ansprüche und Beziehungen einer Art',
      'Fähigkeit, Schwankungen eines Faktors zu ertragen',
    ],
    'Ort, an dem sich Individuen verschiedener Arten nur zufällig begegnen',
    'Biotop und Biozönose bilden zusammen das Ökosystem. Die Nische beschreibt nicht den Ort, sondern die „Rolle“ der Art im Gefüge des Systems.',
    'Die Begriffe sind Grundlage für ökologische Untersuchungen. Sie trennen Lebensraum, Lebensgemeinschaft und die Stellung einer Art darin.',
  ),
  ok.mc(
    'nischentrennung',
    'In einem Fichtenwald jagen mehrere Meisenarten nach Insekten, jede aber überwiegend in einer anderen Höhe der Bäume und an anderen Zweigteilen. Wie wird das ökologisch gedeutet?',
    'Die Arten teilen die Ressource auf und mindern dadurch die Konkurrenz.',
    [
      'Die Arten sind eng verwandt, deshalb jagen sie aus genetischen Gründen getrennt.',
      'Die Arten meiden sich, weil Meisen grundsätzlich Einzelgänger ohne Artgenossen sind.',
      'Die Arten bilden einen Schwarm und profitieren gemeinsam von der Nahrung im Baum.',
    ],
    'Wenn sich Ansprüche überlappen, verschärft sich die Konkurrenz. Unterschiede im Nahrungserwerb erlauben das Zusammenleben im selben Biotop.',
    'Unterschiedliche Nutzungsweisen sind ein Grund für die hohe Artenvielfalt in strukturreichen Lebensräumen. Das Beispiel stammt aus Untersuchungen von Robert MacArthur an Waldsängern.',
  ),
  ok.calc(
    'rgt',
    'Die Stoffwechselrate eines wechselwarmen Tieres beträgt bei 10 °C in dieser Aufgabe 8 Einheiten. Nach der RGT-Regel verdoppelt sie sich bei einer Erhöhung um 10 °C. Wie groß ist sie bei 30 °C?',
    32,
    'Einheiten',
    '8 · 2 · 2 = 32',
    'Von 10 °C auf 30 °C sind es zwei Schritte von je 10 °C, die Rate wird zweimal verdoppelt.',
    'Die Regel gilt nur in einem begrenzten Temperaturbereich. Nahe der oberen Toleranzgrenze verlangsamen Enzymschäden die Reaktionen wieder.',
  ),
  ok.calc(
    'bergmann',
    'Ein Körper wird als Würfel modelliert. Würfel A hat die Kantenlänge 1 cm, Würfel B die Kantenlänge 3 cm. Wie oft größer ist das Verhältnis Oberfläche zu Volumen bei Würfel A im Vergleich zu Würfel B?',
    3,
    'mal',
    'A: 6 cm² : 1 cm³ = 6; B: 54 cm² : 27 cm³ = 2; 6 : 2 = 3',
    'Zuerst werden Oberfläche (6 · a²) und Volumen (a³) berechnet, dann die beiden Verhältnisse verglichen.',
    'Die Wärmeabgabe eines gleichwarmen Tieres hängt von der Körperoberfläche ab, die Wärmeproduktion vom Volumen. Das ist die Grundlage der Bergmannschen Regel.',
  ),
  ok.multi(
    'schattenpflanzen',
    'Welche Merkmale sind typisch für Schattenpflanzen im Vergleich zu Sonnenpflanzen?',
    [
      'Niedriger Lichtkompensationspunkt',
      'Dünnere Blätter mit großer Fläche',
      'Hoher Chlorophyllgehalt je Blattfläche',
    ],
    [
      'Dicke Cuticula und mehrschichtiges Palisadengewebe',
      'Hohe Lichtsättigung der Fotosynthese',
      'Geringe Anzahl an Chloroplasten je Zelle',
    ],
    'Schattenpflanzen erreichen bei wenig Licht schon eine positive Stoffbilanz. Sonnenpflanzen nutzen starkes Licht effektiv, benötigen aber mehr Licht zum Ausgleich ihrer Atmung.',
    'Die Blattanatomie spiegelt den Lichtgenuss wider. Dieselbe Pflanze kann je nach Lichtangebot sogar unterschiedliche Blattformen ausbilden.',
  ),
  ok.sort(
    'sukzession',
    'Bringe die Stadien der Primärsukzession auf nacktem Gestein in die zeitliche Reihenfolge.',
    ['Flechten und Moose', 'Gräser und Kräuter', 'Sträucher', 'Pionierwald mit Birke und Kiefer', 'Schlusswald mit Buche'],
    'Pionierarten bereiten den Boden vor, auf dem sich anspruchsvollere Arten ansiedeln. Jedes Stadium verändert die Standortbedingungen.',
    'Die Abfolge endet im Schlussstadium, das sich ohne Störung kaum noch verändert. In Mitteleuropa ist das meist ein Laubwald.',
  ),
  ok.text(
    'biozoenose',
    'Die Gesamtheit aller Lebewesen in einem Lebensraum, die in Wechselbeziehungen stehen, nennt man ____.',
    ['Biozönose', 'Biozoenose', 'Lebensgemeinschaft', 'Biozönosen'],
    'Biozönose',
    'Die Biozönose umfasst Produzenten, Konsumenten und Destruenten. Zusammen mit dem Biotop bildet sie das Ökosystem.',
    'Der Begriff wurde von Karl Möbius geprägt, der Austernbänke in der Nordsee untersuchte. Er betonte den Zusammenhang der Arten in einer Gemeinschaft.',
  ),
  ok.cause(
    'abiotisch-wirkung',
    'Welche Wirkung hat der Faktor auf Pflanzen? Ordne jedem Umweltfaktor die passende Wirkung zu. Eine Wirkung bleibt übrig.',
    [
      ['Sehr hoher Salzgehalt im Boden', 'Wasserentzug aus den Wurzeln, die Zellen verlieren Wasser'],
      ['Lang anhaltende Trockenheit', 'Spaltöffnungen schließen sich, die CO₂-Aufnahme sinkt'],
      ['Dauerhafter Lichtmangel', 'Die Fotosynthese deckt den Bedarf der Atmung nicht mehr'],
    ],
    ['Die Wurzeln nehmen zusätzlich Wasser aus der Luft auf'],
    'Jeder Faktor greift an einer anderen Stelle des Stoffwechsels an. Am Ende steht meist eine geringere Nettoproduktion.',
    'Pflanzen reagieren auf Stress mit Anpassungen, etwa mit Anreicherung gelöster Stoffe in den Zellen. Unterhalb ihrer Toleranzgrenze sterben sie aber ab.',
  ),
  ok.food(
    'rollen-eichenwald',
    'Die Rolle eines Lebewesens ergibt sich aus seiner Stellung im Stoff- und Energiefluss, nicht aus seiner Größe. Dasselbe Tier kann in verschiedenen Nahrungsnetzen unterschiedliche Rollen übernehmen.',
    {
      question: 'Ordne jedem Lebewesen eines Eichenwaldes seine Rolle im Nahrungsnetz zu.',
      nodes: [
        { id: 'eiche', label: 'Stieleiche', level: 0, col: 0.6 },
        { id: 'raupe', label: 'Eichenwickler', level: 1, col: 1.2 },
        { id: 'meise', label: 'Kohlmeise', level: 2, col: 2.2 },
        { id: 'sperber', label: 'Sperber', level: 3, col: 3.2 },
        { id: 'pilz', label: 'Bodenpilze', level: 0, col: 3.6 },
      ],
      roles: { eiche: 'producer', raupe: 'consumer1', meise: 'consumer2', sperber: 'consumer3', pilz: 'decomposer' },
      solution:
        'Stieleiche: Produzent; Eichenwickler: Konsument 1. Ordnung; Kohlmeise: Konsument 2. Ordnung; Sperber: Konsument 3. Ordnung; Bodenpilze: Destruent.',
      explanation: 'Die Eiche baut organische Stoffe auf, die Raupe frisst Blätter, die Meise erbeutet Raupen, der Sperber jagt Meisen. Pilze bauen totes Material ab.',
    },
  ),
  ok.classify(
    'potenz',
    'Hat die Art in Bezug auf den genannten Faktor eine enge oder eine weite ökologische Potenz? Ordne zu.',
    ['Enge Potenz (stenök)', 'Weite Potenz (euryök)'],
    [
      ['Bachforelle: Temperatur', 0],
      ['Süßwasser-Teichmuschel: Salzgehalt', 0],
      ['Gletscherfloh: Temperatur', 0],
      ['Aal: Salzgehalt', 1],
      ['Haussperling: Temperatur', 1],
      ['Rotfuchs: Nahrungsangebot', 1],
    ],
    'Arten mit enger Potenz leben nur unter sehr bestimmten Bedingungen. Arten mit weiter Potenz besiedeln viele verschiedene Lebensräume.',
    'Die Potenz gilt immer für einen bestimmten Faktor. Dieselbe Art kann bei einem Faktor tolerant und bei einem anderen anspruchsvoll sein.',
  ),
  ok.sort(
    'ebenen',
    'Ordne die Organisationsebenen der Ökologie vom Kleinen zum Großen.',
    ['Individuum', 'Population', 'Biozönose', 'Ökosystem', 'Biosphäre'],
    'Jede Ebene umfasst die vorhergehende und besitzt neue Eigenschaften, die auf den kleineren Ebenen noch nicht auftreten.',
    'Die Biosphäre ist die Gesamtheit aller von Lebewesen besiedelten Bereiche der Erde. Ökologen untersuchen je nach Frage verschiedene Ebenen.',
  ),
  ok.cloze(
    'potenz-cloze',
    'Ergänze die Fachbegriffe zur Toleranzkurve.',
    'Der Bereich zwischen Minimum und Maximum eines Faktors heißt Toleranzbereich. Der Wert mit der besten Leistung wird als ___ bezeichnet, die Bereiche nahe den Grenzen als ___.',
    [['Optimum'], ['Pessimum', 'Pessimumbereich']],
    'Im Optimum ist die Leistung am größten. In den Randbereichen können Tiere und Pflanzen nur kurze Zeit überleben und sich nicht fortpflanzen.',
    'Nahe den Grenzen sind Wachstum und Fortpflanzung stark eingeschränkt. Anpassungen können die Toleranzgrenzen einer Art verschieben.',
  ),
  ok.mc(
    'konvergenz',
    'Kakteen in Amerika und Wolfsmilchgewächse in Afrika sehen sich bei trockenem Klima ähnlich: Beide haben Sprosssukkulenz und Dornen. Wie erklärt man das?',
    'Ähnlicher Selektionsdruck in ähnlichen Lebensräumen führte unabhängig zu ähnlichen Anpassungen.',
    [
      'Beide Gruppen stammen von einer gemeinsamen Sukkulenten-Urform ab und wanderten auseinander.',
      'Die Pflanzen tauschen Erbinformation über Pollen aus und gleichen dadurch ihr Aussehen an.',
      'Die Trockenheit hat bei beiden Gruppen gezielt dieselben Gene verändert, ohne Selektion.',
    ],
    'Gleiche Anforderungen der Umwelt begünstigen gleiche Merkmale. Äußerer Gleichklang muss deshalb nicht Verwandtschaft bedeuten.',
    'Solche Fälle nennt man Konvergenz. Aus ihnen leitet man ökologische Lebensformtypen ab, die gleichartig gebaute, aber nicht verwandte Arten zusammenfassen.',
  ),
)

// ═══ lb3 Populationen und nachhaltige Nutzung ═════════════════════════════════════

const po = bank('ergC', 'popul', 'Wikipedia: Population (Biologie)', 'https://de.wikipedia.org/wiki/Population_(Biologie)')

const UEBERLEBEN_III = (t: number): number => 40 + 960 * Math.exp(-1.4 * t)

const POPULATIONEN = gen(
  po.calc(
    'dichte',
    'Auf einer Wiese von 2,5 ha werden bei einer Zählung 600 Feldgrillen gefunden. Wie groß ist die Populationsdichte in Individuen je Hektar?',
    240,
    'Ind./ha',
    '600 : 2,5 = 240',
    'Die Dichte ist die Zahl der Individuen bezogen auf eine Flächeneinheit.',
    'Ökologen geben Dichten meist bezogen auf Fläche oder Volumen an. So werden Bestände verschiedener Lebensräume vergleichbar.',
  ),
  po.calc(
    'fang-wiederfang',
    'In einem Teich werden 80 Fische gefangen, markiert und wieder freigelassen. Beim zweiten Fang nach einigen Tagen sind 60 Fische im Netz, davon 12 markiert. Wie groß ist die Population nach dem Lincoln-Petersen-Verfahren?',
    400,
    'Fische',
    'N = 80 · 60 : 12 = 400',
    'Der Anteil markierter Tiere im zweiten Fang entspricht dem Anteil der Markierten in der gesamten Population.',
    'Das Verfahren setzt voraus, dass die Tiere sich gleichmäßig durchmischen und die Markierung nicht schadet. Bei Veränderungen der Population während der Untersuchung wird das Ergebnis ungenau.',
  ),
  po.calc(
    'bestand',
    'Eine Population umfasst zu Jahresbeginn 2000 Tiere. Im Jahr werden 260 geboren und 140 sterben, 30 Tiere wandern zu und 70 wandern ab. Wie viele Tiere umfasst die Population am Jahresende?',
    2080,
    'Tiere',
    '2000 + 260 − 140 + 30 − 70 = 2080',
    'Natalität und Immigration erhöhen den Bestand, Mortalität und Emigration verringern ihn.',
    'Diese vier Größen bestimmen die Entwicklung jeder Population. In geschlossenen Populationen entfallen Zu- und Abwanderung.',
  ),
  po.classify(
    'dichtefaktoren',
    'Wirkt der Faktor dichteabhängig oder dichteunabhängig auf eine Population? Ordne zu.',
    ['Dichteabhängig', 'Dichteunabhängig'],
    [
      ['Nahrungskonkurrenz zwischen Artgenossen', 0],
      ['Ansteckung mit einer Seuche', 0],
      ['Revierkämpfe um Brutplätze', 0],
      ['Strenger Frost im Winter', 1],
      ['Hochwasser nach Starkregen', 1],
      ['Waldbrand durch Blitzschlag', 1],
    ],
    'Dichteabhängige Faktoren wirken umso stärker, je enger die Tiere zusammenleben. Dichteunabhängige Faktoren treffen alle Individuen unabhängig von der Besiedlungsdichte.',
    'Nur dichteabhängige Faktoren können eine Population stabilisieren. Sie entfernen bei hoher Dichte mehr Tiere und bei geringer Dichte weniger.',
  ),
  po.classify(
    'rk',
    'Passt das Merkmal oder Beispiel zu einem r-Strategen oder zu einem K-Strategen? Ordne zu.',
    ['r-Strategen', 'K-Strategen'],
    [
      ['Sehr viele Nachkommen je Weibchen', 0],
      ['Kurze Generationszeit', 0],
      ['Blattläuse', 0],
      ['Späte Geschlechtsreife', 1],
      ['Intensive Brutpflege', 1],
      ['Elefanten', 1],
    ],
    'r-Strategen vermehren sich rasch und besiedeln neue Lebensräume schnell. K-Strategen erreichen lange Lebensdauer und halten ihre Population nahe der Kapazität.',
    'Die Einteilung ist ein Modell. Viele Arten liegen zwischen den Extremen, und ihre Strategie kann je nach Bedingungen variieren.',
  ),
  po.match(
    'ueberlebenskurven',
    'Ordne den Typen der Überlebenskurve die zutreffende Beschreibung zu. Eine Beschreibung passt zu keinem Typ.',
    ['Typ I', 'Typ II', 'Typ III'],
    [
      'Die meisten Individuen erreichen ein hohes Alter, Todesfälle häufen sich im Alter (Beispiel: Elefant)',
      'Die Sterbewahrscheinlichkeit bleibt in allen Altersstufen etwa gleich (Beispiel: viele Singvögel)',
      'Ein Großteil der Nachkommen stirbt schon früh im Leben (Beispiel: Austern)',
    ],
    'Die Sterbewahrscheinlichkeit ist bei Jungtieren am geringsten und steigt erst nach Jahren stark an',
    'Die Kurven werden meist halblogarithmisch aufgetragen. Typ II erscheint dann als Gerade, weil in jedem Zeitabschnitt derselbe Anteil der Tiere stirbt.',
    'Die Typen stehen oft mit der Fortpflanzungsstrategie in Zusammenhang. Wer viele Nachkommen erzeugt, kann hohe frühe Verluste verkraften.',
  ),
  po.curve(
    'ueberlebenskurve-zeichnen',
    'Überlebenskurven zeigen, wie viele Tiere einer Kohorte nach einer bestimmten Zeit noch leben. Bei hoher Jugendsterblichkeit sinkt die Kurve zu Beginn besonders steil.',
    {
      question:
        'Von 1000 geschlüpften Jungfischen leben in dieser Aufgabe nach einem Jahr noch etwa 280, nach vier Jahren etwa 40. Danach bleibt die Zahl nahezu gleich. Zeichne die Zahl der lebenden Fische in Abhängigkeit vom Alter.',
      xAxis: { min: 0, max: 8, step: 1, label: 'Alter in Jahren' },
      yAxis: { min: 0, max: 1000, step: 200, label: 'Lebende Fische' },
      target: { type: 'samples', points: samples(UEBERLEBEN_III, 0, 8, 64) },
      tolerance: { abs: 100 },
      xTolerance: 0.04,
      features: [
        { type: 'monotonic', dir: 'decreasing', from: 0, to: 4 },
        { type: 'passesThrough', x: 0, y: 1000, tolX: 0.4, tolY: 100 },
      ],
      solution: 'Stark fallende Kurve von 1000 auf etwa 280 im ersten Jahr, danach flacher bis auf etwa 40 und weiter nahezu waagerecht.',
      explanation: 'Der steile Anfang entspricht der hohen Sterblichkeit der Jungtiere, der flache Rest der geringen Sterblichkeit der Überlebenden.',
    },
  ),
  po.multi(
    'populationsmerkmale',
    'Welche Größen beschreiben eine Population als Ganzes und nicht einzelne Individuen?',
    ['Populationsdichte je Flächeneinheit', 'Altersstruktur der Gruppe', 'Geschlechterverhältnis der Gruppe'],
    ['Körpermasse eines Tieres', 'Fellfarbe eines Männchens', 'Blutzucker eines Weibchens'],
    'Populationsmerkmale entstehen erst durch die Gesamtheit der Individuen. Einzelmerkmale kann man nur an einem Tier messen.',
    'Mittelwerte von Einzelmerkmalen, etwa die durchschnittliche Körpermasse, sind dagegen wieder Eigenschaften der Gruppe. Auch Streuung und Verteilung solcher Merkmale gehören dazu.',
  ),
  po.mc(
    'altersaufbau',
    'Der Altersaufbau einer Rehpopulation zeigt viele alte und nur wenige junge Tiere. Was ist für die Zukunft zu erwarten?',
    'Die Population wird schrumpfen, weil zu wenige Tiere in das fortpflanzungsfähige Alter hineinwachsen.',
    [
      'Die Population wird wachsen, weil alte Tiere besonders viele Junge bekommen und zahlreiche sind.',
      'Die Population bleibt gleich groß, weil die Altersverteilung keinen Einfluss auf die Nachkommenzahl hat.',
      'Die Population wird aussterben, sobald das erste alte Tier stirbt und Jungtiere fehlen.',
    ],
    'Die Fortpflanzung hängt vom Anteil der geschlechtsreifen Tiere ab. Eine schmale Basis im Altersaufbau bedeutet wenig Nachwuchs.',
    'Aus dem Altersaufbau lassen sich Trends ableiten, auch bei Menschen. Dort spricht man je nach Form von Pyramide, Glocke oder Urne.',
  ),
  po.cause(
    'dichte-wirkung',
    'Eine Mäusepopulation erreicht eine sehr hohe Dichte. Welche Folge ist wahrscheinlich? Ordne jeder Ursache die passende Folge zu. Eine Folge bleibt übrig.',
    [
      ['Die Nahrung wird knapp', 'Weniger Weibchen sind trächtig, die Natalität sinkt'],
      ['Die Tiere leben eng zusammen', 'Krankheitserreger werden leichter übertragen'],
      ['Revierkämpfe nehmen zu', 'Unterlegene Tiere wandern ab oder werden verdrängt'],
    ],
    ['Die Überlebenschance der Jungtiere steigt für alle Würfe gleichmäßig'],
    'Dichteabhängige Faktoren wirken über Natalität, Mortalität oder Migration. Sie bilden einen Regelkreis mit negativer Rückkopplung.',
    'Der Regelkreis hält die Dichte in der Nähe der Kapazität des Lebensraums. Bei extremer Dichte kommt es zu Zusammenbrüchen.',
  ),
  po.sort(
    'fang-wiederfang-ablauf',
    'Bringe die Arbeitsschritte der Fang-Wiederfang-Methode in die richtige Reihenfolge.',
    [
      'Tiere fangen und markieren',
      'Tiere freilassen und Durchmischung abwarten',
      'Zweiten Fang durchführen',
      'Markierte Tiere im zweiten Fang zählen',
      'Populationsgröße berechnen',
    ],
    'Die Markierung muss ungefährlich sein und lange sichtbar bleiben. Erst wenn sich die Tiere wieder verteilt haben, spiegelt der zweite Fang die Population wider.',
    'Die Methode eignet sich für bewegliche Tiere, die sich schwer zählen lassen. Für festsitzende Pflanzen zählt man dagegen direkt auf Probeflächen.',
  ),
  po.text(
    'natalitaet',
    'Die Zahl der Geburten je Zeiteinheit in einer Population heißt ____.',
    ['Natalität', 'Natalitaet', 'Geburtenrate', 'Natalitätsrate'],
    'Natalität',
    'Zusammen mit der Sterberate bestimmt sie das natürliche Wachstum einer Population. Bei Pflanzen zählt man etwa Keimlinge oder Samen.',
    'Der Wert wird oft je 1000 Individuen und Jahr angegeben. Das macht Populationen verschiedener Größe vergleichbar.',
  ),
  po.calc(
    'wachstumsrate',
    'Eine Population wächst innerhalb eines Jahres von 500 auf 560 Tiere. Um wie viel Prozent hat sie zugenommen?',
    12,
    '%',
    '(560 − 500) : 500 = 0,12 = 12 %',
    'Die Zunahme wird auf den Anfangsbestand bezogen.',
    'Prozentuale Raten sind auch bei unterschiedlicher Populationsgröße vergleichbar. Die absolute Zunahme hängt dagegen vom Bestand ab.',
  ),
  po.mc(
    'fallenscheu',
    'Bei einer Fang-Wiederfang-Untersuchung an Mäusen werden markierte Tiere besonders gern wieder in die Falle gehen, weil der Köder sie anlockt. Wie wirkt sich das auf das Ergebnis aus?',
    'Der Anteil markierter Tiere im zweiten Fang ist zu hoch, die berechnete Populationsgröße fällt zu klein aus.',
    [
      'Der Anteil markierter Tiere im zweiten Fang ist zu gering, die berechnete Populationsgröße fällt zu groß aus.',
      'Der Anteil markierter Tiere im zweiten Fang bleibt gleich, die berechnete Populationsgröße ist richtig.',
      'Der Anteil markierter Tiere sinkt, deshalb entspricht die berechnete Populationsgröße der Dichte pro Falle.',
    ],
    'In der Rechnung steht der Anteil der Markierten im Nenner. Ein überhöhter Anteil führt daher zu einer Unterschätzung.',
    'Gute Untersuchungen prüfen, ob die Annahmen der Methode erfüllt sind. Sonst kombiniert man mehrere Methoden.',
  ),
  po.cloze(
    'dichte-regelkreis',
    'Ergänze die Aussagen zu dichteabhängigen Faktoren.',
    'Mit zunehmender Dichte steigt ihre ___ , sie wirken daher stabilisierend. Das nennt man einen Regelkreis mit ___ Rückkopplung.',
    [['Wirkung', 'Stärke', 'Intensität'], ['negativer', 'negative']],
    'Bei hoher Dichte nimmt die Zahl der Tiere ab, bei niedriger Dichte nimmt sie zu. So schwankt der Bestand um einen mittleren Wert.',
    'Positive Rückkopplung würde dagegen eine Veränderung verstärken. Sie tritt in Populationen nur selten und kurzzeitig auf.',
  ),
  po.calc(
    'sterblichkeit',
    'Von 1000 geschlüpften Jungfischen leben nach einem Jahr noch 280. Wie viel Prozent sind im ersten Jahr gestorben?',
    72,
    '%',
    '(1000 − 280) : 1000 = 0,72 = 72 %',
    'Die Zahl der gestorbenen Tiere wird auf die Ausgangszahl bezogen.',
    'Hohe Jugendsterblichkeit ist typisch für Arten mit sehr vielen Nachkommen. Diese Strategie wird mit r-Selektion beschrieben.',
  ),
)

// ═══ lb3 Populationswachstum und Lotka-Volterra (Modelle) ═════════════════════════

const pm = bank('ergC', 'popmod', 'Wikipedia: Lotka-Volterra-Beziehungen', 'https://de.wikipedia.org/wiki/Lotka-Volterra-Beziehungen')

const logistisch = (t: number): number => 500 / (1 + 49 * Math.exp(-0.5 * t))
const beute = (t: number): number => 50 + 40 * Math.cos((2 * Math.PI * (t - 5)) / 20)
const raeuber = (t: number): number => 20 + 15 * Math.cos((2 * Math.PI * (t - 10)) / 20)

const POPULATION_MODELLE = gen(
  pm.calc(
    'verdopplung',
    'Eine Algenpopulation verdoppelt sich in dieser Aufgabe alle 3 Tage unter idealen Bedingungen. Zu Beginn sind es 50 Zellen je Milliliter. Wie viele Zellen je Milliliter sind es nach 12 Tagen?',
    800,
    'Zellen/mL',
    '12 : 3 = 4 Verdopplungen; 50 · 2⁴ = 800',
    'Zuerst bestimmt man die Zahl der Verdopplungen, dann wird der Anfangswert mit 2 hoch dieser Zahl multipliziert.',
    'Beim exponentiellen Wachstum wächst die Zahl immer um denselben Faktor in gleichen Zeitabschnitten. Die absolute Zunahme wird dabei ständig größer.',
  ),
  pm.calc(
    'verdopplungszeit',
    'Eine Population wächst exponentiell von 400 auf 3200 Individuen in 15 Tagen. Wie groß ist die Verdopplungszeit?',
    5,
    'Tage',
    '3200 : 400 = 8 = 2³, also 3 Verdopplungen in 15 Tagen; 15 : 3 = 5',
    'Man ermittelt aus dem Wachstumsfaktor, wie oft sich die Zahl verdoppelt hat.',
    'Die Verdopplungszeit ist unabhängig vom Anfangsbestand, solange das Wachstum exponentiell bleibt. Sie dient als anschauliches Maß für die Geschwindigkeit des Wachstums.',
  ),
  pm.calc(
    'logistisch-zuwachs',
    'Für eine logistisch wachsende Population gilt dN/dt = r · N · (K − N) : K. Gegeben sind r = 0,4 je Tag, K = 1000 und N = 200. Wie groß ist der Zuwachs je Tag?',
    64,
    'Individuen/Tag',
    '0,4 · 200 · (1000 − 200) : 1000 = 0,4 · 200 · 0,8 = 64',
    'Der Faktor (K − N) : K gibt den noch freien Anteil der Kapazität an und bremst das Wachstum.',
    'Bei kleiner Dichte ist der Bremsfaktor fast 1, das Wachstum nähert sich dem exponentiellen. Nahe der Kapazität geht er gegen null.',
  ),
  pm.calc(
    'maximaler-zuwachs',
    'Eine logistisch wachsende Population hat die Kapazität K = 1200. Bei welcher Individuenzahl ist der Zuwachs je Zeiteinheit am größten?',
    600,
    'Individuen',
    'Maximum bei K : 2 = 1200 : 2 = 600',
    'Der Zuwachs ist das Produkt aus N und dem Bremsfaktor und wird bei der Hälfte der Kapazität am größten.',
    'Dieser Punkt ist der Wendepunkt der S-förmigen Kurve. In der Fischerei und Forstwirtschaft nutzt man ihn, um den größten dauerhaften Ertrag zu erhalten.',
  ),
  pm.curve(
    'logistisch-zeichnen',
    'Die logistische Kurve beginnt wie eine Exponentialkurve und flacht später ab. Der Verlauf zeigt, dass Ressourcen das Wachstum zunehmend begrenzen.',
    {
      question:
        'In einem Gefäß mit begrenzter Nahrung beträgt die Kapazität einer Wasserflohpopulation in dieser Aufgabe 500 Tiere. Zu Beginn leben 10 Tiere. Nach 8 Tagen sind es etwa 250 (halbe Kapazität). Zeichne die Zahl der Tiere in Abhängigkeit von der Zeit.',
      xAxis: { min: 0, max: 20, step: 2, label: 'Zeit in Tagen' },
      yAxis: { min: 0, max: 500, step: 100, label: 'Zahl der Tiere' },
      target: { type: 'samples', points: samples(logistisch, 0, 20, 80) },
      tolerance: { abs: 50 },
      xTolerance: 0.05,
      features: [
        { type: 'monotonic', dir: 'increasing', from: 0, to: 14 },
        { type: 'approaches', y: 500, tol: 50, from: 16 },
      ],
      solution: 'S-förmige Kurve von etwa 10 auf etwa 500 mit der größten Steigung bei etwa 250 Tieren nach 8 Tagen.',
      explanation: 'Zu Beginn wächst die Population fast exponentiell, mit zunehmender Dichte bremsen Konkurrenz und Nahrungsmangel das Wachstum bis zur Kapazität.',
    },
  ),
  pm.curve(
    'raeuber-zyklus',
    'In einem einfachen Räuber-Beute-System folgen die Maxima der Räuber denen der Beute mit zeitlicher Verzögerung. Grund ist das Nahrungsangebot für die Räuber.',
    {
      question:
        'Die graue Kurve zeigt die Beutepopulation (Maxima nach 5 und 25 Jahren). Zeichne die Räuberpopulation: Sie schwankt im selben Rhythmus, ihre Maxima liegen aber später.',
      xAxis: { min: 0, max: 30, step: 5, label: 'Zeit in Jahren' },
      yAxis: { min: 0, max: 100, step: 20, label: 'Individuenzahl' },
      background: { curves: [{ points: samples(beute, 0, 30, 60), label: 'Beute' }] },
      sample: samples(raeuber, 0, 30, 60),
      tolerance: { abs: 12 },
      features: [
        { type: 'extremaCount', kind: 'min', count: 1 },
        { type: 'passesThrough', x: 10, y: 35, tolX: 3, tolY: 10 },
        { type: 'passesThrough', x: 20, y: 5, tolX: 3, tolY: 10 },
      ],
      solution: 'Wellenkurve mit Maxima bei etwa 10 und 30 Jahren und Minima bei etwa 0 und 20 Jahren, also etwa eine Viertelperiode nach der Beute verschoben.',
      explanation: 'Erst wenn die Beute zahlreich ist, finden Räuber genug Nahrung und vermehren sich. Ihre Zunahme senkt später wieder die Beute.',
    },
  ),
  pm.match(
    'lv-regeln',
    'Ordne den Lotka-Volterra-Regeln ihren Inhalt zu. Eine Aussage passt zu keiner Regel.',
    ['1. Regel', '2. Regel', '3. Regel'],
    [
      'Die Individuenzahlen von Räuber und Beute schwanken periodisch, die Maxima sind phasenverschoben',
      'Die Mittelwerte beider Populationen bleiben über lange Zeit konstant',
      'Nach gleichmäßiger Dezimierung beider Arten erholt sich die Beute schneller als der Räuber',
    ],
    'Der Räuber rottet die Beute dauerhaft aus und stirbt danach aus',
    'Die Regeln gelten für ein idealisiertes Modell mit einem Räuber, einer Beuteart und konstanten Umweltbedingungen. Ihre Gültigkeit in der Natur ist begrenzt.',
    'Die dritte Regel erklärt, warum breit wirkende Insektizide oft die Schädlinge fördern: Die Beute erholt sich, der Räuber verzögert. Das ist ein Beispiel dafür, dass Eingriffe in Nahrungsbeziehungen unerwartete Folgen haben.',
  ),
  pm.cause(
    'lv-wirkung',
    'Wie hängen Beute- und Räuberpopulation zusammen? Ordne jeder Veränderung die passende Folge zu. Eine Folge bleibt übrig.',
    [
      ['Die Beute nimmt stark zu', 'Räuber finden mehr Nahrung und vermehren sich zeitversetzt'],
      ['Die Zahl der Räuber ist hoch', 'Die Beutepopulation schrumpft durch den Fraßdruck'],
      ['Die Beute ist selten geworden', 'Die Räuber hungern, ihre Zahl nimmt ab'],
    ],
    ['Die Beute bildet sofort eine vollständige Immunität gegen Räuber'],
    'Beide Populationen beeinflussen sich gegenseitig und bilden einen Kreislauf von Wirkungen. Dadurch entstehen regelmäßige Schwankungen.',
    'Nachweise findet man etwa in den langjährigen Fangzahlen von Luchs und Schneeschuhhase. In der Natur überlagern weitere Faktoren die Zyklen.',
  ),
  pm.mc(
    'kapazitaet',
    'Wovon hängt die Kapazität K eines Lebensraums für eine Art ab?',
    'Von dem begrenzenden Faktor, etwa Nahrung, Platz oder Brutplätzen, und kann sich mit der Umwelt ändern.',
    [
      'Allein von der Fortpflanzungsrate der Art, unabhängig von den Umweltbedingungen im Lebensraum.',
      'Von der Zahl der Räuber, die in ihrem Verbreitungsgebiet nicht zusammen mit der Art vorkommen.',
      'Von der Körpergröße der Tiere, wobei größere Tiere stets die höhere Kapazität bewirken.',
    ],
    'Die Kapazität beschreibt die Höchstzahl, die ein Lebensraum auf Dauer ernähren kann. Sie ist keine Konstante der Art, sondern eine Eigenschaft des Systems.',
    'Der Mensch erhöht oder senkt diesen Grenzwert für viele Arten, etwa durch Ackerbau, Gewässerausbau oder Fütterung im Winter. Dabei verschieben sich auch die Bestände der Konkurrenten und Räuber.',
  ),
  pm.classify(
    'modelle',
    'Zu welchem Modell der Populationsdynamik passt die Aussage? Ordne zu.',
    ['Exponentielles Modell', 'Logistisches Modell', 'Lotka-Volterra-Modell'],
    [
      ['J-förmige Wachstumskurve', 0],
      ['Unbegrenzte Ressourcen werden vorausgesetzt', 0],
      ['Die Wachstumsrate nimmt mit der Dichte ab', 1],
      ['S-förmige Kurve mit Kapazität K', 1],
      ['Zwei Arten beeinflussen sich in ihrer Dichte gegenseitig', 2],
      ['Periodische Schwankungen mit Phasenverschiebung', 2],
    ],
    'Jedes Modell beruht auf Vereinfachungen. Je nachdem, welche Annahmen gelten, passt das eine oder das andere besser zu den Messdaten.',
    'Das exponentielle Modell gilt nur kurzzeitig, etwa nach Einwanderung in einen unbesiedelten Lebensraum. Für langfristige Aussagen braucht man begrenzende Faktoren.',
  ),
  pm.calc(
    'verdopplungszeit-r',
    'Für exponentielles Wachstum gilt N(t) = N₀ · e^(r · t). Die Verdopplungszeit ist t = ln 2 : r. Verwende ln 2 ≈ 0,7. Wie groß ist die Verdopplungszeit bei r = 0,07 je Tag?',
    10,
    'Tage',
    't = 0,7 : 0,07 = 10',
    'Man setzt in die Formel ein und rechnet die Einheit je Tag in Tage um.',
    'Je größer die Wachstumsrate r ist, desto kürzer ist die Verdopplungszeit. Die Rate hängt von Art und Umwelt ab.',
  ),
  pm.multi(
    'logistisch-aussagen',
    'Welche Aussagen treffen auf logistisches Wachstum zu?',
    [
      'Die Wachstumsrate je Individuum nimmt mit steigender Dichte ab',
      'Die Population nähert sich einem oberen Grenzwert',
      'Der größte absolute Zuwachs liegt bei mittlerer Dichte',
    ],
    [
      'Die Zahl der Individuen verdoppelt sich in gleichen Zeitabständen',
      'Die Population wächst dauerhaft ohne obere Grenze',
      'Der größte absolute Zuwachs liegt bei geringster Dichte',
    ],
    'Eine wachsende Dichte verstärkt die Konkurrenz um Ressourcen, und das bremst die Vermehrung. Der absolute Zuwachs ist bei sehr kleinen und bei sehr großen Populationen gering.',
    'Reale Populationen zeigen oft Abweichungen, etwa Überschwingen mit nachfolgendem Rückgang. Das logistische Modell beschreibt den Grundzug.',
  ),
  pm.sort(
    'lv-ablauf',
    'Bringe die Phasen eines Räuber-Beute-Zyklus in die richtige Reihenfolge, beginnend mit einer Zunahme der Beute.',
    [
      'Die Beutepopulation nimmt zu',
      'Die Räuberpopulation nimmt zeitversetzt zu',
      'Die Beutepopulation nimmt durch Fraßdruck ab',
      'Die Räuberpopulation nimmt wegen Nahrungsmangel ab',
      'Die Beutepopulation erholt sich wieder',
    ],
    'Die Schwankungen laufen als Kreislauf ab, wenn weder Räuber noch Beute durch andere Faktoren dominiert werden. Jede Phase ist Folge der vorhergehenden.',
    'Aus dem Ablauf lässt sich ableiten, dass Räuber nicht zwangsläufig „schädlich“ für die Beute sind, sondern deren Bestand mitregulieren. Ohne Räuber würden manche Beutearten ihren Lebensraum übernutzen.',
  ),
  pm.text(
    'kapazitaet-begriff',
    'Die größte Individuenzahl, die ein Lebensraum dauerhaft tragen kann, heißt ____ und wird mit K abgekürzt.',
    ['Kapazität', 'Kapazitaet', 'Umweltkapazität', 'Tragekapazität', 'Kapazitätsgrenze'],
    'Kapazität',
    'Sie wird durch begrenzende Ressourcen wie Nahrung, Raum oder Brutplätze bestimmt. Nähert sich die Population diesem Wert, wird das Wachstum gebremst.',
    'Im englischen Sprachgebrauch heißt sie „carrying capacity“. Sie gilt jeweils nur für eine Art unter bestimmten Umweltbedingungen.',
  ),
  pm.mc(
    'lv-grenzen',
    'Warum lassen sich die Lotka-Volterra-Regeln nur eingeschränkt auf Räuber-Beute-Systeme in der Natur übertragen?',
    'Das Modell geht von einer Beuteart, einer Räuberart und konstanten Umweltbedingungen aus, in der Natur wirken viele weitere Faktoren.',
    [
      'Das Modell berücksichtigt keine Räuber, sondern nur das Wachstum der Beute in begrenztem Raum.',
      'Das Modell gilt nur für Pflanzen, weil nur diese eine feste Kapazität des Lebensraums besitzen.',
      'Das Modell sagt voraus, dass beide Arten nach kurzer Zeit ausgestorben sind, was nie beobachtet wurde.',
    ],
    'Reale Nahrungsnetze enthalten mehrere Beute- und Räuberarten, Ausweichmöglichkeiten, Krankheiten und Witterungseinflüsse. All das fehlt im einfachen Modell.',
    'Trotzdem lieferte das Modell einen wichtigen Denkansatz. Spätere Erweiterungen berücksichtigen Kapazität, Verstecke und Sättigung der Räuber.',
  ),
  pm.calc(
    'exp-zuwachs',
    'Für eine exponentiell wachsende Population gilt dN/dt = r · N. Gegeben sind r = 0,05 je Tag und N = 2000. Wie groß ist der Zuwachs je Tag?',
    100,
    'Individuen/Tag',
    '0,05 · 2000 = 100',
    'Beim exponentiellen Wachstum ist der Zuwachs proportional zur Zahl der vorhandenen Individuen.',
    'Mit wachsendem N steigt auch der Zuwachs. Dadurch beschleunigt sich das Wachstum, bis Grenzen wirksam werden.',
  ),
  pm.cloze(
    'lv-cloze',
    'Ergänze die Aussagen zum Räuber-Beute-Zyklus.',
    'Auf das Maximum der Beute folgt zeitverzögert das Maximum der ___. Danach nimmt die ___ ab, weil der Fraßdruck steigt.',
    [['Räuber', 'Raeuber'], ['Beute', 'Beutepopulation', 'Beutezahl']],
    'Beide Kurven schwanken mit gleicher Periode, aber zeitlich versetzt. Der Versatz beträgt etwa ein Viertel der Periode.',
    'Dieses Muster nennt man Phasenverschiebung. Es ist ein Kennzeichen von Wechselwirkungen mit Rückkopplung.',
  ),
)

// ═══ lb3 C- und N-Kreislauf ══════════════════════════════════════════════════════

const kr = bank('ergC', 'kreisl', 'Wikipedia: Stickstoffkreislauf', 'https://de.wikipedia.org/wiki/Stickstoffkreislauf')

const jahresgang = (m: number): number => 421 + 3 * Math.cos((2 * Math.PI * (m - 5)) / 12)

const KREISLAUF = gen(
  kr.classify(
    'c-quellen-senken',
    'Setzt der Vorgang CO₂ in die Atmosphäre frei (Quelle) oder entzieht er der Atmosphäre CO₂ (Senke)? Ordne zu.',
    ['Quelle für CO₂', 'Senke für CO₂'],
    [
      ['Verbrennen von Erdöl', 0],
      ['Zellatmung von Bodenlebewesen', 0],
      ['Brandrodung eines Waldes', 0],
      ['Holzzuwachs in einem jungen Wald', 1],
      ['Fotosynthese von Algen im Meer', 1],
      ['Lösung von CO₂ in kaltem Meerwasser', 1],
    ],
    'Quellen und Senken bestimmen zusammen den CO₂-Gehalt der Luft. Wachsende Biomasse speichert Kohlenstoff, abbauende oder verbrennende Prozesse setzen ihn wieder frei.',
    'Das Verhältnis von Quellen und Senken entscheidet darüber, ob die Konzentration steigt oder fällt. Seit der Industrialisierung überwiegen die Quellen.',
  ),
  kr.sort(
    'n-verbindungen',
    'Ordne die Stickstoffverbindungen in der Reihenfolge, in der Stickstoff aus der Luft über Fixierung und Nitrifikation zu Nitrat umgesetzt wird.',
    ['Luftstickstoff N₂', 'Ammonium NH₄⁺', 'Nitrit NO₂⁻', 'Nitrat NO₃⁻'],
    'Zuerst wird der reaktionsträge Luftstickstoff gebunden, danach wird das Ammonium stufenweise oxidiert. Das Nitrat kann von Pflanzen aufgenommen werden.',
    'Die Stufen laufen im Boden nacheinander ab und werden von verschiedenen Mikroorganismen getragen. So wird Stickstoff pflanzenverfügbar.',
  ),
  kr.match(
    'mikroorganismen',
    'Ordne den Mikroorganismen ihre Leistung im Stickstoffkreislauf zu. Eine Leistung passt zu keinem Organismus.',
    ['Knöllchenbakterien (Rhizobien)', 'Nitrosomonas', 'Nitrobacter', 'Denitrifizierende Bakterien'],
    [
      'Binden N₂ aus der Luft und bilden Ammonium',
      'Oxidieren Ammonium zu Nitrit',
      'Oxidieren Nitrit zu Nitrat',
      'Setzen aus Nitrat in sauerstoffarmer Umgebung N₂ frei',
    ],
    'Wandeln Nitrat in Ammonium um und speichern es in Wurzeln',
    'Jede Gruppe nutzt andere Stoffwechselwege. Die Nitrifikanten gewinnen Energie aus der Oxidation, die Denitrifikanten nutzen Nitrat anstelle von Sauerstoff.',
    'Der Kreislauf kommt nur zustande, weil verschiedene Mikroorganismen zusammenarbeiten. Fällt eine Gruppe aus, stockt der Kreislauf.',
  ),
  kr.cause(
    'bodenbedingungen',
    'Wie wirken Bodenbedingungen auf den Stickstoffkreislauf? Ordne jeder Bedingung die passende Folge zu. Eine Folge bleibt übrig.',
    [
      ['Staunässe und Sauerstoffmangel im Boden', 'Denitrifikation, Stickstoff geht als N₂ oder N₂O verloren'],
      ['Gut durchlüfteter Boden', 'Nitrifikation läuft ab, Nitrat reichert sich an'],
      ['Starkregen auf einem nitratreichen Acker', 'Nitrat wird ausgewaschen und gelangt in das Grundwasser'],
    ],
    ['Knöllchenbakterien fixieren bei hohem Nitratgehalt besonders viel Luftstickstoff'],
    'Sauerstoff entscheidet, ob Nitrifikanten oder Denitrifikanten aktiv sind. Nitrat ist gut wasserlöslich und wird daher leicht verlagert.',
    'Hohe Nitratgehalte hemmen vielmehr die symbiontische Stickstofffixierung. Die Pflanze spart dann den Aufwand für die Symbiose.',
  ),
  kr.calc(
    'c-bestand',
    'In dieser Aufgabe enthält die Atmosphäre 850 Gigatonnen Kohlenstoff (GtC). Durch Emissionen und Aufnahme steigt der Bestand netto um 5 GtC je Jahr. Wie viel GtC enthält die Atmosphäre nach 20 Jahren bei gleichbleibender Zunahme?',
    950,
    'GtC',
    '850 + 20 · 5 = 950',
    'Die jährliche Nettozunahme wird mit der Zahl der Jahre multipliziert und zum Anfangsbestand addiert.',
    'Die Werte stammen aus einer Beispielrechnung. Reale Messdaten zeigen, dass der Kohlenstoffgehalt der Atmosphäre seit etwa 1850 deutlich zugenommen hat.',
  ),
  kr.calc(
    'c-bilanz',
    'In einem Jahr werden in dieser Aufgabe 10 GtC emittiert. Das Land nimmt 3 GtC, der Ozean 2,5 GtC auf. Wie viel GtC verbleiben in der Atmosphäre?',
    4.5,
    'GtC',
    '10 − 3 − 2,5 = 4,5',
    'Von der Emission werden die beiden Senken abgezogen.',
    'Ein Teil der Emissionen wird von Senken aufgenommen, der Rest bleibt in der Luft. Deshalb steigt die CO₂-Konzentration von Jahr zu Jahr weiter an.',
  ),
  kr.curve(
    'co2-jahresgang',
    'Auf der Nordhalbkugel nimmt im Frühjahr und Sommer die Fotosynthese zu, im Herbst und Winter überwiegen Atmung und Abbau. Das zeigt sich im CO₂-Gehalt der Luft.',
    {
      question:
        'Zeichne den Jahresgang der CO₂-Konzentration an einer Messstation der Nordhalbkugel in dieser Aufgabe: Maximum im Mai (etwa 424 ppm), Minimum im November (etwa 418 ppm), dazwischen vereinfacht gleichmäßig.',
      xAxis: { min: 1, max: 12, step: 1, label: 'Monat (1 = Januar)' },
      yAxis: { min: 414, max: 428, step: 2, label: 'CO₂ in ppm' },
      target: { type: 'samples', points: samples(jahresgang, 1, 12, 44) },
      tolerance: { abs: 1.3 },
      xTolerance: 0.06,
      features: [
        { type: 'maximum', x: 5, tol: 1.5 },
        { type: 'minimum', x: 11, tol: 1.5 },
      ],
      solution: 'Wellenförmige Kurve mit Maximum im Mai bei etwa 424 ppm und Minimum im November bei etwa 418 ppm.',
      explanation: 'Im Sommer binden die Pflanzen der Nordhalbkugel viel CO₂, im Winter fällt diese Senke weg. Der Unterschied ist der „Atem“ der Biosphäre.',
    },
  ),
  kr.mc(
    'leguminosen',
    'Landwirte bauen vor Getreide oft Klee oder Lupinen an. Welche Erklärung ist zutreffend?',
    'Die Wurzelknöllchen dieser Pflanzen binden Luftstickstoff, der dem Boden nach dem Absterben der Pflanzen zur Verfügung steht.',
    [
      'Die Pflanzen reichern Phosphat an, weil ihre Wurzeln Gestein vollständig in lösliches Phosphat auflösen.',
      'Die Pflanzen entziehen dem Boden Nitrat, damit es nicht ausgewaschen wird und später Getreide schädigt.',
      'Die Pflanzen setzen N₂ durch Denitrifikation frei, damit der Boden für das Getreide lockerer wird.',
    ],
    'Pflanzen selbst können Luftstickstoff nicht verwerten. In Symbiose mit Bakterien wird er in nutzbare Verbindungen überführt.',
    'Diese Gründüngung spart mineralischen Dünger und verbessert die Bodenstruktur. Sie ist Teil von Fruchtfolgen im ökologischen Landbau.',
  ),
  kr.classify(
    'c-reservoire',
    'Wird der Kohlenstoff in dem Speicher kurzfristig (Jahre bis Jahrzehnte) oder langfristig (Jahrtausende bis Jahrmillionen) umgesetzt? Ordne zu.',
    ['Kurzfristiger Speicher', 'Langfristiger Speicher'],
    [
      ['CO₂ der Atmosphäre', 0],
      ['Laub und Nadeln im Wald', 0],
      ['Oberflächenwasser der Meere', 0],
      ['Kalkgestein', 1],
      ['Steinkohle', 1],
      ['Erdöl', 1],
    ],
    'Kurzfristige Speicher tauschen ständig Kohlenstoff mit der Atmosphäre aus. Langfristige Speicher geben ihn nur durch Verwitterung, Vulkanismus oder menschliche Nutzung ab.',
    'Beim Verbrennen fossiler Brennstoffe wird Kohlenstoff, der über Millionen Jahre festgelegt war, innerhalb weniger Generationen in den schnellen Kreislauf überführt. Die Umsetzungszeiten der Speicher unterscheiden sich um viele Größenordnungen.',
  ),
  kr.text(
    'ammonifikation',
    'Den Abbau von Eiweißen und Harnstoff zu Ammonium durch Destruenten nennt man ____.',
    ['Ammonifikation', 'Ammonifizierung', 'Ammonifikation.'],
    'Ammonifikation',
    'Tote Organismen und Ausscheidungen enthalten organisch gebundenen Stickstoff. Pilze und Bakterien setzen ihn wieder frei.',
    'Das gebildete Ammonium steht danach den Nitrifikanten oder direkt den Pflanzenwurzeln zur Verfügung. Ohne diesen Schritt blieben die Stickstoffvorräte in toten Organismen gebunden.',
  ),
  kr.multi(
    'sauerstoff-prozesse',
    'Welche Vorgänge im Boden benötigen Sauerstoff?',
    [
      'Nitrifikation durch Nitrosomonas und Nitrobacter',
      'Zellatmung der Regenwürmer',
      'Aerober Abbau von Laubstreu durch Pilze',
    ],
    [
      'Denitrifikation durch Bakterien',
      'Methanbildung durch Archaeen im Moorboden',
      'Gärung durch Clostridien im Faulschlamm',
    ],
    'Aerobe Organismen oxidieren Substrate mit Sauerstoff als Elektronenakzeptor. Unter Sauerstoffmangel schalten andere Mikroorganismen auf Nitrat oder organische Stoffe um.',
    'Der Sauerstoffgehalt des Bodens bestimmt deshalb, welche Stoffumsetzungen überwiegen. Verdichtung und Staunässe verschieben ihn stark.',
  ),
  kr.calc(
    'n-ueberschuss',
    'Auf einem Acker werden in dieser Aufgabe 180 kg N je Hektar gedüngt, die Luft liefert über Deposition 20 kg N je Hektar. Mit der Ernte werden 150 kg N je Hektar abgefahren. Wie groß ist der Stickstoffüberschuss je Hektar?',
    50,
    'kg N/ha',
    '180 + 20 − 150 = 50',
    'Zufuhr und Abfuhr werden gegenübergestellt. Der Rest verbleibt im System oder geht verloren.',
    'Überschüsse gelangen als Nitrat ins Grundwasser oder als Lachgas in die Luft. Die Düngeverordnung begrenzt solche Überschüsse.',
  ),
  kr.cloze(
    'c-fotosynthese',
    'Ergänze den Kohlenstoffkreislauf zwischen Luft und Pflanze.',
    'Pflanzen entziehen der Luft durch die ___ Kohlenstoffdioxid. Wird Holz verbrannt oder verrottet es, wird der Kohlenstoff wieder als ___ frei.',
    [['Fotosynthese', 'Photosynthese'], ['Kohlenstoffdioxid', 'CO2', 'CO₂', 'Kohlendioxid']],
    'Der Kohlenstoff durchläuft dabei organische Stoffe der Pflanze, der Tiere und der Destruenten. Jede Umsetzung ist mit Energieabgabe verbunden.',
    'Wälder können kurzfristig als Speicher wirken, geben den Kohlenstoff beim Abbau oder Brand aber wieder ab. Für den Klimaschutz zählt deshalb auch, wie lange Holz genutzt wird.',
  ),
  kr.match(
    'formeln',
    'Ordne die Stickstoffverbindungen ihren Namen zu. Ein Name passt zu keiner Formel.',
    ['NH₄⁺', 'NO₂⁻', 'NO₃⁻', 'N₂O'],
    ['Ammonium', 'Nitrit', 'Nitrat', 'Lachgas (Distickstoffmonoxid)'],
    'Harnstoff',
    'Nitrat ist die wichtigste Stickstoffform für Pflanzen, Ammonium wird ebenfalls aufgenommen. Lachgas ist ein starkes Treibhausgas, das bei unvollständiger Denitrifikation entsteht.',
    'Die Namen verraten den Oxidationsgrad des Stickstoffs. Je mehr Sauerstoff gebunden ist, desto höher ist die Oxidationsstufe.',
  ),
  kr.mc(
    'kalkbildung',
    'Meeresorganismen wie Korallen und Muscheln bauen Kalkschalen aus Calciumcarbonat. Welche Bedeutung hat das für den Kohlenstoffkreislauf?',
    'Der Kohlenstoff wird nach dem Absterben in Sedimenten festgelegt und kann über Jahrmillionen dem Kreislauf entzogen bleiben.',
    [
      'Der Kohlenstoff wird sofort wieder an die Atmosphäre abgegeben, weil Kalk im Wasser vollständig zerfällt.',
      'Der Kohlenstoff wird zu Erdgas umgewandelt, das nach dem Absterben direkt an die Oberfläche aufsteigt.',
      'Der Kohlenstoff gelangt nur in die Biomasse der Landpflanzen, die ihn über die Wurzeln aufnehmen.',
    ],
    'Ein Teil der abgestorbenen Schalen sinkt in die Tiefe und wird begraben. Dort entsteht über sehr lange Zeit Kalkstein.',
    'Gebirge aus Kalkstein sind daher auch riesige Kohlenstoffspeicher. Sie geben den Kohlenstoff nur sehr langsam durch Verwitterung wieder ab.',
  ),
)

// ═══ lb3 Monokultur, Fußabdruck und Schädlinge ════════════════════════════════════

const la = bank('ergC', 'landw', 'Wikipedia: Monokultur', 'https://de.wikipedia.org/wiki/Monokultur')

/** Weizenertrag in dt/ha in Abhängigkeit von der Stickstoffdüngung in kg/ha. */
const ertrag = (x: number): number => 30 + 0.5 * x - 0.0012 * x * x

const LANDWIRTSCHAFT = gen(
  la.classify(
    'mono-misch',
    'Ist die Aussage ein Merkmal der Monokultur oder einer vielfältigen Fruchtfolge mit Mischanbau? Ordne zu.',
    ['Monokultur', 'Fruchtfolge und Mischanbau'],
    [
      ['Spezialisierte Schädlinge finden über große Flächen reichlich Nahrung', 0],
      ['Maschinen können sehr effizient eingesetzt werden', 0],
      ['Der Boden wird einseitig an Nährstoffen beansprucht', 0],
      ['Unterschiedliche Wurzeltiefen nutzen den Boden besser', 1],
      ['Wirtsgebundene Erreger werden durch Pausen im Anbau unterbrochen', 1],
      ['Nützlinge finden über das Jahr verschiedene Lebensräume', 1],
    ],
    'Jede Anbauform hat Vor- und Nachteile für Ertrag, Arbeitsaufwand und Umwelt. Für nachhaltige Landwirtschaft zählt die Bilanz über viele Jahre.',
    'Auch Monokulturen lassen sich verbessern, etwa durch Blühstreifen am Feldrand. Sie bleiben aber anfälliger gegenüber Massenvermehrungen.',
  ),
  la.calc(
    'erden',
    'In dieser Aufgabe stehen weltweit im Mittel 1,5 globale Hektar je Person zur Verfügung. Der ökologische Fußabdruck einer Person beträgt 3,0 globale Hektar. Wie viele Erden bräuchte man, wenn alle Menschen so lebten?',
    2,
    'Erden',
    '3,0 : 1,5 = 2',
    'Man vergleicht den Flächenverbrauch mit der Fläche, die nachhaltig zur Verfügung steht.',
    'Die tatsächlichen Werte schwanken je nach Berechnungsmethode und Jahr. Entscheidend ist die Größenordnung des Vergleichs.',
  ),
  la.calc(
    'ueberlastungstag',
    'Verbraucht eine Gesellschaft in dieser Aufgabe jährlich das 1,25-Fache der Ressourcen, die sich im Jahr regenerieren, ist das Budget früher aufgebraucht. An welchem Tag des Jahres (365 Tage) ist es erreicht?',
    292,
    'Tag',
    '365 : 1,25 = 292',
    'Das verfügbare Jahresbudget wird durch den Verbrauchsfaktor geteilt.',
    'Der „Erdüberlastungstag“ wird jährlich neu berechnet. Er macht den Verbrauch über der Regenerationsfähigkeit anschaulich.',
  ),
  la.calc(
    'resistenz',
    'Eine Schädlingspopulation hat 100 000 Tiere, darunter 100 resistente. Ein Insektizid tötet alle nicht resistenten Tiere bis auf 1 %, alle resistenten überleben. Wie viele Tiere überleben?',
    1099,
    'Tiere',
    '99 900 · 0,01 = 999; 999 + 100 = 1099',
    'Man berechnet getrennt, wie viele nicht resistente und wie viele resistente Tiere überleben.',
    'Die Überlebenden pflanzen sich fort, und ihr Anteil an der neuen Population ist deutlich höher. Das ist natürliche Selektion durch das Insektizid.',
  ),
  la.multi(
    'insektensterben',
    'Welche Faktoren werden für den Rückgang von Fluginsekten in Agrarlandschaften diskutiert?',
    [
      'Verlust von Hecken, Brachen und blütenreichen Randstreifen',
      'Einsatz von Insektiziden einschließlich Neonikotinoiden',
      'Intensive Düngung und früh wiederholte Mahd',
    ],
    [
      'Zunahme ungemähter Wegränder und Blühstreifen',
      'Ausweitung ökologisch bewirtschafteter Flächen',
      'Wiedervernässung von Mooren und Feuchtwiesen',
    ],
    'Viele Insekten brauchen über das Jahr hinweg Nahrung und Nistplätze. Intensiv bewirtschaftete, strukturarme Flächen bieten das kaum.',
    'Langzeituntersuchungen in Schutzgebieten Nordrhein-Westfalens ergaben einen starken Rückgang der Biomasse fliegender Insekten. Die genaue Gewichtung der Ursachen wird weiter erforscht.',
  ),
  la.cause(
    'ips-massnahmen',
    'Welche Wirkung hat die Maßnahme im integrierten Pflanzenschutz? Ordne jeder Maßnahme die passende Wirkung zu. Eine Wirkung bleibt übrig.',
    [
      ['Ausbringen von Schlupfwespen auf Maisfeldern', 'Eier des Maiszünslers werden parasitiert'],
      ['Wechsel der Kulturpflanzen von Jahr zu Jahr', 'Die Vermehrung der Erreger im Boden wird unterbrochen'],
      ['Anlegen von Hecken und Blühstreifen', 'Nützlinge wie Marienkäfer finden Nahrung und Überwinterungsplätze'],
    ],
    ['Breit wirkende Insektizide schonen die natürlichen Feinde der Schädlinge'],
    'Beim integrierten Pflanzenschutz werden vorbeugende, biologische und nur im Bedarfsfall chemische Maßnahmen kombiniert. Man bekämpft Schädlinge erst bei Überschreiten der Schadschwelle.',
    'Ziel ist, den Einsatz von Spritzmitteln zu senken und die Selbstregulation im Agrarökosystem zu stärken. Landwirte beobachten dafür regelmäßig Befall und Nützlinge auf ihren Flächen.',
  ),
  la.classify(
    'bekaempfungsarten',
    'Zu welcher Art der Schädlingsbekämpfung gehört das Verfahren? Ordne zu.',
    ['Biologisch', 'Chemisch', 'Mechanisch'],
    [
      ['Einsatz von Marienkäfern gegen Blattläuse', 0],
      ['Ausbringen von Bacillus thuringiensis gegen Raupen', 0],
      ['Spritzen eines Fungizids gegen Mehltau', 1],
      ['Einsatz eines Herbizids gegen Unkraut', 1],
      ['Abdecken der Gemüsebeete mit Kulturschutznetzen', 2],
      ['Hacken der Unkräuter zwischen den Reihen', 2],
    ],
    'Biologische Verfahren nutzen Lebewesen, chemische synthetische oder natürliche Wirkstoffe, mechanische Maßnahmen wirken durch Sperre oder Entfernung.',
    'Im ökologischen Landbau sind chemisch-synthetische Mittel weitgehend untersagt. Daher dominieren biologische und mechanische Verfahren.',
  ),
  la.curve(
    'ertragskurve',
    'Der Ertrag steigt mit der Düngung zunächst stark, die Zunahme je zusätzlichem Düngerkilo wird aber immer kleiner. Bei Überdüngung kann der Ertrag sogar zurückgehen.',
    {
      question:
        'Ein Weizenfeld liefert in dieser Aufgabe ohne Stickstoffdüngung etwa 30 dt/ha. Der höchste Ertrag liegt bei etwa 210 kg N/ha (etwa 82 dt/ha), bei 300 kg N/ha ist er auf etwa 72 dt/ha gesunken. Zeichne den Ertrag in Abhängigkeit von der Düngung.',
      xAxis: { min: 0, max: 300, step: 50, label: 'N-Düngung in kg/ha' },
      yAxis: { min: 20, max: 100, step: 20, label: 'Ertrag in dt/ha' },
      target: { type: 'samples', points: samples(ertrag, 0, 300, 60) },
      tolerance: { abs: 8 },
      xTolerance: 0.05,
      features: [
        { type: 'maximum', x: 208, tol: 40 },
        { type: 'extremaCount', kind: 'max', count: 1 },
      ],
      solution: 'Zunächst steile Zunahme von 30 auf etwa 82 dt/ha bei etwa 210 kg/ha, danach leichter Rückgang auf etwa 72 dt/ha.',
      explanation: 'Zusätzlicher Dünger bringt immer weniger Mehrertrag, und ein Überschuss kann die Pflanzen schädigen. Zugleich steigen Nitratverluste in die Umwelt.',
    },
  ),
  la.mc(
    'fussabdruck-bedeutung',
    'Was gibt der ökologische Fußabdruck an?',
    'Die Fläche, die nötig ist, um die verbrauchten Ressourcen bereitzustellen und die Emissionen aufzunehmen.',
    [
      'Die Menge an Treibhausgasen, die eine Person in einem Jahr in Tonnen ausstößt.',
      'Die Zahl der Arten, die durch die Lebensweise einer Person nachweislich ausgestorben ist.',
      'Die Wohnfläche, die eine Person im Mittel beansprucht und deren Energie sie verbraucht.',
    ],
    'Man rechnet Verbrauchsgüter, Energie und Emissionen in Flächenanteile um. Die Einheit ist der globale Hektar.',
    'Er wird mit der Biokapazität verglichen, also der Fläche, die nachhaltig zur Verfügung steht. Übersteigt der Fußabdruck sie, spricht man von ökologischem Defizit.',
  ),
  la.cloze(
    'monokultur-cloze',
    'Ergänze die Aussagen zur Monokultur.',
    'In einer Monokultur findet ein spezialisierter Schädling riesige Mengen an ___. Weil nur eine Art wächst, ist die ___ gering und natürliche Feinde fehlen oft.',
    [['Nahrung', 'Futter', 'Nahrungsangebot'], ['Artenvielfalt', 'Biodiversität', 'Vielfalt', 'Artenzahl']],
    'Das Nahrungsangebot ermöglicht Massenvermehrungen. Die geringe Vielfalt erschwert Selbstregulation durch Räuber und Parasiten.',
    'Landwirte reagieren darauf mit Pflanzenschutz oder mit mehr Vielfalt auf dem Acker, etwa Mischkulturen. Auch Randstreifen mit Wildpflanzen können helfen.',
  ),
  la.sort(
    'resistenz-ablauf',
    'Bringe die Schritte der Resistenzentwicklung bei Schädlingen in die richtige Reihenfolge.',
    [
      'In der Population gibt es durch Mutation wenige resistente Tiere',
      'Ein Insektizid wird wiederholt eingesetzt',
      'Nicht resistente Tiere sterben, resistente überleben',
      'Resistente Tiere pflanzen sich fort und geben die Eigenschaft weiter',
      'Der Anteil resistenter Tiere in der Population steigt, das Mittel wirkt kaum noch',
    ],
    'Resistenz entsteht nicht durch das Mittel, sondern durch Selektion bereits vorhandener Varianten. Je häufiger das Mittel eingesetzt wird, desto stärker ist der Selektionsdruck.',
    'Deshalb wechselt man Wirkstoffe oder verzichtet auf vorbeugende Dauerspritzungen. Auch Antibiotikaresistenzen entstehen nach diesem Prinzip.',
  ),
  la.calc(
    'fruchtfolge',
    'Ein Betrieb bewirtschaftet 120 ha im Wechsel mit Winterweizen, Raps, Gerste und Zuckerrüben. Jede Kultur nimmt in jedem Jahr gleich viel Fläche ein. Wie viele Hektar Zuckerrüben stehen in einem Jahr auf dem Betrieb?',
    30,
    'ha',
    '120 : 4 = 30',
    'Die Fläche wird gleichmäßig auf die vier Kulturen verteilt.',
    'Wechselnde Kulturen unterbrechen die Entwicklung von Erregern, die an eine Pflanzenart gebunden sind. Zugleich nutzen sie die Nährstoffe des Bodens ausgewogener.',
  ),
  la.text(
    'selektion',
    'Das Auftreten von Insektizidresistenz in einer Schädlingspopulation beruht auf natürlicher ____.',
    ['Selektion', 'Auslese', 'natürliche Selektion', 'Selektionsdruck'],
    'Selektion',
    'Unter dem Einfluss des Mittels überleben bevorzugt Individuen mit einer günstigen Erbanlage. Deren Anteil nimmt von Generation zu Generation zu.',
    'Das gleiche Prinzip erklärt die Anpassung von Arten an Umweltveränderungen. Bei Schädlingen verläuft die Entwicklung wegen kurzer Generationszeiten besonders schnell.',
  ),
  la.match(
    'agrar-begriffe',
    'Ordne die Fachbegriffe ihrer Bedeutung zu. Eine Erklärung passt zu keinem Begriff.',
    ['Schadschwelle', 'Nützling', 'Bodenmüdigkeit', 'Brache'],
    [
      'Befallsstärke, ab der sich eine Bekämpfung wirtschaftlich lohnt',
      'Tier, das Schädlinge frisst oder parasitiert',
      'Ertragsrückgang bei jahrelangem Anbau derselben Kultur',
      'Zeitweise nicht bestellte Fläche zur Erholung des Bodens',
    ],
    'Verfahren, bei dem Pflanzenreste auf dem Feld verbrannt werden, um Nährstoffe zuzuführen',
    'Die Begriffe sind Bausteine nachhaltiger Landnutzung. Sie helfen, Pflanzenschutz gezielt und mit möglichst wenig Eingriffen zu planen.',
    'Brachen bieten außerdem Lebensraum für Feldvögel und Insekten. Sie sind deshalb auch für den Artenschutz bedeutsam.',
  ),
  la.mc(
    'hecken',
    'Warum gelten Hecken am Feldrand als wertvoll für Landwirtschaft und Naturschutz?',
    'Sie bieten Nützlingen und Wildtieren Nahrung und Rückzugsräume und verbinden Lebensräume miteinander.',
    [
      'Sie halten Insekten vollständig von den Feldern fern, sodass kein Pflanzenschutz mehr nötig wird.',
      'Sie erhöhen die Düngewirkung, weil die Sträucher Stickstoff direkt aus der Luft auf das Feld abgeben.',
      'Sie ersetzen die Fruchtfolge, weil sie als Schutz vor Bodenmüdigkeit automatisch wirken.',
    ],
    'Strukturreiche Randbereiche erhöhen die Zahl der Arten in der Agrarlandschaft. Dort überwintern viele Tiere, die später auf dem Feld Schädlinge fressen.',
    'Hecken mindern auch Winderosion und das Austrocknen der Böden. Sie sind in vielen Regionen Teil von Förderprogrammen.',
  ),
)

// ═══ lb3 Naturschutz, Klima und Renaturierung ═════════════════════════════════════

const na = bank('ergC', 'natsch', 'Wikipedia: Naturschutz', 'https://de.wikipedia.org/wiki/Naturschutz')

const abbau = (x: number): number => 8 * Math.pow(0.5, x / 5)

const NATURSCHUTZ = gen(
  na.match(
    'schutzgebiete',
    'Ordne den Schutzgebieten ihr Ziel zu. Eine Aussage passt zu keinem Gebiet.',
    ['Nationalpark', 'Naturschutzgebiet', 'Biosphärenreservat', 'Landschaftsschutzgebiet'],
    [
      'Natürliche Abläufe sollen großflächig ungestört ablaufen',
      'Strenger Schutz bestimmter Lebensräume und Arten, meist kleinere Fläche',
      'Modellregion für nachhaltige Nutzung mit Kern-, Pflege- und Entwicklungszone',
      'Schutz von Landschaftsbild und Erholung bei zulässiger Nutzung',
    ],
    'Gebiet, in dem jede Jagd und Landwirtschaft unabhängig von der Art verboten sind',
    'Die Schutzkategorien unterscheiden sich im Schutzziel und in der erlaubten Nutzung. Zusammen bilden sie ein abgestuftes System.',
    'In Sachsen gehört etwa die Sächsische Schweiz zu den Nationalparks und die Oberlausitzer Heide- und Teichlandschaft zu den Biosphärenreservaten. Naturschutzgebiete sind dort deutlich zahlreicher und kleiner.',
  ),
  na.match(
    'hormonwirkstoffe',
    'Ordne den hormonartig wirkenden Umweltstoffen ihre Wirkung zu. Eine Wirkung passt zu keinem Stoff.',
    ['Tributylzinn (Schiffsanstriche)', 'Ethinylestradiol (Abwasser)', 'DDE (Abbauprodukt von DDT)', 'Bisphenol A (Kunststoffe)'],
    [
      'Weibliche Meeresschnecken bilden männliche Merkmale aus',
      'Männliche Fische bilden Eidotterprotein',
      'Eischalen von Greifvögeln werden dünn',
      'Wirkt ähnlich wie Östrogen und kann aus Kunststoffen freigesetzt werden',
    ],
    'Hemmung der Fotosynthese in Grünalgen durch Blockade der Elektronentransportkette',
    'Hormonartige Stoffe binden an Hormonrezeptoren oder stören die Hormonbildung. Schon sehr geringe Konzentrationen können Fortpflanzung und Entwicklung beeinflussen.',
    'Manche Stoffe wurden verboten oder eingeschränkt, andere gelangen weiter in Gewässer. Sie werden deshalb in der Gewässerüberwachung untersucht.',
  ),
  na.mc(
    'biomagnifikation',
    'In den 1950er und 1960er Jahren gingen die Bestände fischfressender Greifvögel zurück, obwohl das Insektizid DDT im Wasser nur in geringer Konzentration vorlag. Wie lässt sich das erklären?',
    'Der fettlösliche Stoff reichert sich entlang der Nahrungskette an und erreicht in den Endkonsumenten hohe Konzentrationen.',
    [
      'Der Stoff verdampft aus dem Wasser und verändert direkt die Erbinformation der Greifvogel-Eier.',
      'Der Stoff wird im Wasser rasch zu Salzen abgebaut, die Greifvögel direkt mit der Atemluft aufnehmen.',
      'Der Stoff lockt Beutetiere aus dem Revier der Greifvögel, sodass diese verhungern.',
    ],
    'Stoffe, die kaum abgebaut und im Fettgewebe gespeichert werden, sammeln sich in jedem Glied der Kette an. Am Ende der Kette ist die Konzentration am höchsten.',
    'Dieses Prinzip heißt Biomagnifikation. Es gilt auch für andere persistente Stoffe wie bestimmte PCB.',
  ),
  na.calc(
    'anreicherung',
    'Ein Schadstoff reichert sich in dieser Aufgabe in jeder Stufe der Nahrungskette um den Faktor 8 an. Im Plankton liegt die Konzentration bei 0,5 mg/kg. Wie hoch ist sie im Raubfisch, der Kleinfische frisst, die selbst Plankton fressen?',
    32,
    'mg/kg',
    '0,5 · 8 · 8 = 32',
    'Vom Plankton führen zwei Schritte zum Raubfisch, in jedem wird die Konzentration mit 8 multipliziert.',
    'Die Anreicherung entsteht, weil ein Räuber viele Beutetiere frisst und der Stoff im Körper bleibt. Der Wert ist hier ein Rechenbeispiel.',
  ),
  na.calc(
    'gefaelle',
    'Ein begradigter Bach ist 2,4 km lang und überwindet 6 m Höhenunterschied. Nach der Renaturierung ist der mäandrierende Lauf 3,0 km lang bei gleichem Höhenunterschied. Wie groß ist das Gefälle nach der Renaturierung?',
    2,
    'm/km',
    '6 m : 3,0 km = 2 m/km',
    'Das Gefälle ist der Höhenunterschied geteilt durch die Lauflänge.',
    'Vorher lag es bei 2,5 m/km. Das geringere Gefälle lässt das Wasser langsamer fließen, was Strukturvielfalt und Hochwasserrückhalt fördert.',
  ),
  na.cause(
    'renaturierung',
    'Wozu führt die Maßnahme bei der Renaturierung eines Fließgewässers? Ordne jeder Maßnahme die passende Wirkung zu. Eine Wirkung bleibt übrig.',
    [
      ['Mäander und Kiesbänke werden angelegt', 'Strömung und Wassertiefe wechseln, es entstehen vielfältige Lebensräume'],
      ['Deiche werden zurückverlegt, Auen angebunden', 'Hochwasser kann sich in der Aue ausbreiten und wird abgemildert'],
      ['Wehre erhalten Fischtreppen', 'Wanderfische erreichen ihre Laichplätze flussaufwärts'],
    ],
    ['Das Ufer wird begradigt und befestigt, damit mehr Verstecke entstehen'],
    'Natürliche Gewässer haben wechselnde Strömungen, Ufer und Sohlen. Je vielfältiger die Strukturen, desto mehr Arten finden geeignete Bedingungen.',
    'Renaturierung ist auch Hochwasserschutz und verbessert die Selbstreinigung des Wassers. Sie zählt zu den Umsetzungen der EU-Wasserrahmenrichtlinie.',
  ),
  na.sort(
    'wiederansiedlung',
    'Bringe die Schritte einer Wiederansiedlung in die sinnvolle Reihenfolge.',
    [
      'Ursache des Aussterbens klären und beseitigen',
      'Eignung des Lebensraums und Akzeptanz vor Ort prüfen',
      'Tiere aus Nachzucht oder Spenderpopulation freilassen',
      'Entwicklung der Population überwachen (Monitoring)',
    ],
    'Eine Wiederansiedlung ist nur sinnvoll, wenn die ursprüngliche Gefährdung nicht mehr besteht. Erst danach lohnt sich die Freilassung.',
    'Die Auswertung der Beobachtung entscheidet, ob weitere Tiere ausgesetzt oder Maßnahmen angepasst werden müssen. Erfolgreiche Projekte laufen oft über viele Jahre.',
  ),
  na.mc(
    'gruenderpopulation',
    'Für eine Wiederansiedlung stehen nur 12 Tiere zur Verfügung, die alle von wenigen Elterntieren abstammen. Welches Risiko ist besonders groß?',
    'Inzucht und der Verlust genetischer Vielfalt können die Fitness der Population herabsetzen.',
    [
      'Die Tiere verlieren durch das Freilassen ihre Fähigkeit zur Fortpflanzung vollständig.',
      'Die Tiere werden sich gleichmäßig auf alle Lebensräume verteilen und dadurch zu stark nach Nahrung suchen.',
      'Die Tiere bilden durch die wenigen Eltern sofort neue Arten mit unterschiedlichem Erbgut.',
    ],
    'In kleinen Populationen treffen oft eng verwandte Tiere aufeinander. Dadurch treten rezessive, ungünstige Allele häufiger reinerbig auf.',
    'Bei der Planung werden deshalb möglichst viele nicht verwandte Tiere ausgewählt. Später kann man weitere Tiere zusetzen.',
  ),
  na.multi(
    'klimafolgen',
    'Welche Folgen des Klimawandels erschweren den Naturschutz?',
    [
      'Arten verlagern ihr Verbreitungsgebiet in höhere Lagen oder Breiten',
      'Zeitpunkte von Brut und Nahrungsangebot passen nicht mehr zusammen',
      'Kälteangepasste Arten verlieren ihren Lebensraum',
    ],
    [
      'Alle Arten wandern gleich schnell, die Lebensgemeinschaften bleiben dadurch unverändert',
      'Schutzgebietsgrenzen verschieben sich selbstständig mit den Arten',
      'Kälteangepasste Arten profitieren von höheren Temperaturen',
    ],
    'Arten reagieren unterschiedlich schnell auf veränderte Bedingungen. Dadurch können Beziehungen zwischen Arten, etwa Räuber und Beute, auseinandergerissen werden.',
    'Schutzgebiete haben feste Grenzen und können dem Wandel nicht folgen. Deshalb sind vernetzte Lebensräume und flexible Konzepte wichtig.',
  ),
  na.curve(
    'abbau-fluss',
    'Hormonartige Stoffe gelangen über Kläranlagen in Flüsse. Entlang der Fließstrecke werden sie verdünnt und abgebaut.',
    {
      question:
        'Unterhalb einer Kläranlage beträgt die Östrogenkonzentration im Fluss in dieser Aufgabe 8 ng/L. Auf jeweils 5 km Fließstrecke halbiert sie sich. Zeichne die Konzentration in Abhängigkeit von der Fließstrecke bis 20 km.',
      xAxis: { min: 0, max: 20, step: 5, label: 'Fließstrecke in km' },
      yAxis: { min: 0, max: 8, step: 2, label: 'Östrogen in ng/L' },
      target: { type: 'samples', points: samples(abbau, 0, 20, 40) },
      tolerance: { abs: 0.9 },
      xTolerance: 0.05,
      features: [
        { type: 'monotonic', dir: 'decreasing', from: 0, to: 20 },
        { type: 'passesThrough', x: 5, y: 4, tolX: 1, tolY: 1 },
      ],
      solution: 'Fallende Kurve von 8 ng/L über 4 (5 km) und 2 (10 km) auf 0,5 ng/L bei 20 km, zunehmend flacher.',
      explanation: 'Bei einer Halbierung je Strecke fällt die Konzentration immer langsamer. Eine vollständige Entfernung wird nur theoretisch erreicht.',
    },
  ),
  na.sort(
    'rote-liste',
    'Ordne die Gefährdungskategorien der Roten Liste von der stärksten zur schwächsten Gefährdung (ausgestorbene Arten stehen zuerst).',
    ['Ausgestorben oder verschollen', 'Vom Aussterben bedroht', 'Stark gefährdet', 'Gefährdet', 'Vorwarnliste'],
    'Die Kategorien beschreiben, wie hoch das Risiko ist, dass eine Art in absehbarer Zeit verschwindet. Die Einstufung beruht auf Bestandsgrößen und Entwicklung.',
    'Die Roten Listen werden regelmäßig fortgeschrieben. Sie sind Grundlage für Schutzmaßnahmen und Planungen.',
  ),
  na.mc(
    'klaeranlage',
    'Warum gelangen hormonartig wirkende Stoffe aus Medikamenten und Haushalt trotz Kläranlage in Gewässer?',
    'Viele dieser Stoffe werden in der üblichen Reinigungsstufe nur teilweise abgebaut oder zurückgehalten.',
    [
      'Die Kläranlagen leiten alles Abwasser ohne jede Behandlung in den Fluss, weil sie nur Schlamm sammeln.',
      'Die Stoffe entstehen erst durch Sonnenlicht in den Flüssen und sind im Abwasser nie enthalten.',
      'Die Stoffe wirken nur, wenn sie über die Luft aufgenommen werden, nicht über das Wasser.',
    ],
    'Die Abwasserbehandlung ist auf Nährstoffe und organische Stoffe ausgelegt. Spurenstoffe in sehr geringer Konzentration werden dabei nicht zuverlässig entfernt.',
    'Zusätzliche Behandlungsstufen mit Aktivkohle oder Ozon senken die Belastung. Sie werden in der EU zunehmend vorgeschrieben.',
  ),
  na.calc(
    'flaechenanteil',
    'Ein Bundesland hat eine Fläche von 18 000 km². Davon stehen 2700 km² unter Schutz. Wie viel Prozent der Fläche sind Schutzgebiete?',
    15,
    '%',
    '2700 : 18 000 = 0,15 = 15 %',
    'Der Anteil der Schutzfläche an der Gesamtfläche wird als Prozentsatz angegeben.',
    'Wichtig ist nicht nur der Flächenanteil, sondern auch, ob die Gebiete miteinander verbunden sind. Ebenso zählt, ob sie seltene Lebensräume enthalten.',
  ),
  na.calc(
    'mindestflaeche',
    'Eine Art braucht in dieser Aufgabe mindestens 500 Tiere für eine überlebensfähige Population. Jedes Paar beansprucht ein Revier von 40 km². Wie groß muss der Lebensraum mindestens sein?',
    10000,
    'km²',
    '500 : 2 = 250 Paare; 250 · 40 km² = 10 000 km²',
    'Man bestimmt zuerst die Zahl der Reviere, dann die Gesamtfläche.',
    'Große Beutegreifer brauchen sehr große Lebensräume. Das lässt sich nur durch vernetzte Schutzgebiete erreichen.',
  ),
  na.food(
    'wolf-kaskade',
    'Raubtiere wirken oft über mehrere Stufen auf Pflanzen. Man spricht von einer trophischen Kaskade.',
    {
      question: 'Zeichne das Nahrungsnetz eines Flusstals, in das der Wolf zurückgekehrt ist: Wer wird von wem gefressen?',
      nodes: [
        { id: 'weide', label: 'Weiden', level: 0, col: 1.5 },
        { id: 'hirsch', label: 'Rothirsch', level: 1, col: 0.8 },
        { id: 'biber', label: 'Biber', level: 1, col: 2.8 },
        { id: 'wolf', label: 'Wolf', level: 2, col: 0.8 },
      ],
      edges: [
        ['weide', 'hirsch'],
        ['weide', 'biber'],
        ['hirsch', 'wolf'],
      ],
      solution: 'Weiden → Rothirsch → Wolf; Weiden → Biber',
      explanation: 'Der Rothirsch frisst junge Weiden, der Wolf frisst den Rothirsch. Weniger Verbiss lässt Weiden aufwachsen, was auch dem Biber nützt.',
    },
  ),
)

// ═══ lb3 Populationswachstum und Modelle (Daten, Kulturen, Bevölkerung) ═══════════

const pw = bank('ergC', 'popwach', 'Wikipedia: Wachstumskurve', 'https://de.wikipedia.org/wiki/Wachstumskurve_(Biologie)')

const hefekultur = (t: number): number => {
  const base = 100 / (1 + Math.exp(-0.28 * (t - 20)))
  return t <= 40 ? base : base * Math.exp(-0.05 * (t - 40))
}

const POPULATION_WACHSTUM = gen(
  pw.sort(
    'phasen',
    'Ordne die Phasen einer Bakterienkultur in einem geschlossenen Gefäß (Batch-Kultur) in der zeitlichen Reihenfolge.',
    ['Anlaufphase', 'Exponentielle Phase', 'Stationäre Phase', 'Absterbephase'],
    'Nach dem Animpfen stellen sich die Zellen zuerst auf das Medium ein. Später begrenzen verbrauchte Nährstoffe und Stoffwechselprodukte das Wachstum.',
    'Die Phasen sind ein Modell für Kulturen. Im Kühlschrank oder in der Natur verlaufen sie wegen wechselnder Bedingungen anders.',
  ),
  pw.curve(
    'hefekultur',
    'Eine Kultur in einer begrenzten Nährlösung durchläuft Anlauf-, Wachstums-, stationäre und Absterbephase. Die Zellzahl erreicht ein Maximum und fällt dann wieder.',
    {
      question:
        'Eine Hefekultur beginnt mit sehr wenigen Zellen, erreicht nach etwa 40 Stunden ihr Maximum von etwa 100 Millionen Zellen je mL und sinkt danach langsam ab. Zeichne die Zellzahl in Abhängigkeit von der Zeit bis 60 Stunden.',
      xAxis: { min: 0, max: 60, step: 10, label: 'Zeit in Stunden' },
      yAxis: { min: 0, max: 100, step: 20, label: 'Zellen in Mio. je mL' },
      target: { type: 'samples', points: samples(hefekultur, 0, 60, 90) },
      tolerance: { abs: 12 },
      xTolerance: 0.05,
      features: [
        { type: 'maximum', x: 40, tol: 8 },
        { type: 'extremaCount', kind: 'max', count: 1 },
      ],
      solution: 'S-förmiger Anstieg mit Wendepunkt bei etwa 20 Stunden bis zu einem Maximum bei etwa 40 Stunden, danach langsamer Abfall.',
      explanation: 'Wachstum und Absterben hängen von Nährstoffen, Platz und giftigen Stoffwechselprodukten wie Ethanol ab. Nach dem Maximum überwiegt die Sterberate.',
    },
  ),
  pw.calc(
    'generationen',
    'Eine Bakterienkultur beginnt mit 1 Zelle, die Generationszeit beträgt in dieser Aufgabe 20 Minuten. Wie viele Zellen sind nach 3 Stunden bei ungehindertem Wachstum entstanden?',
    512,
    'Zellen',
    '180 min : 20 min = 9 Generationen; 2⁹ = 512',
    'Aus der Zeit und der Generationszeit ergibt sich die Zahl der Verdopplungen.',
    'Die Generationszeit hängt von Art, Temperatur und Nahrung ab. Unter ungünstigen Bedingungen verlängert sie sich stark.',
  ),
  pw.calc(
    'verdopplungen',
    'Eine Hefekultur wächst von 2000 auf 256 000 Zellen je mL. Wie oft hat sich die Zellzahl verdoppelt?',
    7,
    'Verdopplungen',
    '256 000 : 2000 = 128 = 2⁷',
    'Der Wachstumsfaktor wird als Potenz von 2 geschrieben.',
    'Die Zahl der Verdopplungen multipliziert mit der Generationszeit ergibt die Dauer des Wachstums. So lässt sich auch der Zeitpunkt einer bestimmten Zellzahl vorhersagen.',
  ),
  pw.calc(
    'diskret',
    'Eine Population wächst jedes Jahr um den gleichen Faktor 1,2. Zu Beginn sind es 500 Tiere. Wie viele Tiere sind es nach 3 Jahren?',
    864,
    'Tiere',
    '500 · 1,2³ = 500 · 1,728 = 864',
    'Der Wachstumsfaktor wird so oft angewendet, wie Jahre vergangen sind.',
    'Ein konstanter Faktor entspricht exponentiellem Wachstum. In der Natur hält dieser Zustand meist nicht lange an.',
  ),
  pw.calc(
    'mittlere-zunahme',
    'In einer Hefekultur werden nach 2 Stunden 1 Million Zellen je mL gezählt, nach 6 Stunden sind es 9 Millionen. Wie groß ist die mittlere Zunahme je Stunde in Millionen Zellen je mL?',
    2,
    'Mio. Zellen/mL je h',
    '(9 − 1) : (6 − 2) = 8 : 4 = 2',
    'Man teilt die Zunahme der Zellzahl durch die dafür benötigte Zeit.',
    'Die mittlere Zunahme gibt nur den Durchschnitt wieder. Im exponentiellen Wachstum ist die momentane Zunahme am Ende des Zeitraums größer.',
  ),
  pw.match(
    'phasen-merkmale',
    'Ordne den Wachstumsphasen ihr Merkmal zu. Ein Merkmal passt zu keiner Phase.',
    ['Anlaufphase', 'Exponentielle Phase', 'Stationäre Phase', 'Absterbephase'],
    [
      'Die Zellen stellen sich auf das Medium ein, die Teilungsrate ist noch gering',
      'Die Teilungsrate ist maximal, die Zellzahl verdoppelt sich in gleichen Zeitabständen',
      'Zahl der Teilungen und Zahl absterbender Zellen sind etwa gleich',
      'Die Sterberate überwiegt, Nährstoffe sind aufgebraucht',
    ],
    'Alle Zellen teilen sich synchron und gleichzeitig, die Kultur wächst linear',
    'Die Phasen unterscheiden sich in Teilungsrate und Sterberate. Erst deren Verhältnis bestimmt die Zellzahl.',
    'Die Anlaufphase dauert länger, wenn die Zellen aus einem sehr anderen Medium stammen. Dann müssen erst neue Enzyme gebildet werden.',
  ),
  pw.mc(
    'stationaer-ursache',
    'Warum hört das Wachstum einer Hefekultur in einer abgeschlossenen Nährlösung nach einiger Zeit auf?',
    'Nährstoffe werden knapp, und Stoffwechselprodukte wie Ethanol hemmen die Zellen.',
    [
      'Hefezellen können sich nur 20 Mal teilen und sterben danach grundsätzlich ab.',
      'Die Zellen verlieren nach wenigen Stunden ihr Erbgut und können sich nicht mehr vermehren.',
      'Die Nährlösung gefriert durch die Stoffwechselwärme der Hefe und blockiert die Zellteilung.',
    ],
    'In einem geschlossenen System ändern sich die Bedingungen mit der Zeit. Verbrauch und Anreicherung bestimmen, wie lange das Wachstum anhält.',
    'In der Technik hält man Kulturen durch Zufuhr frischer Nährlösung und Abfuhr der Produkte länger im Wachstum. Man nennt das kontinuierliche Kultur.',
  ),
  pw.sort(
    'demografischer-uebergang',
    'Ordne die Phasen des demografischen Übergangs in einer Gesellschaft in der zeitlichen Reihenfolge.',
    [
      'Hohe Geburtenrate und hohe Sterberate',
      'Sterberate sinkt, Geburtenrate bleibt hoch',
      'Geburtenrate sinkt ebenfalls',
      'Geburtenrate und Sterberate liegen niedrig',
    ],
    'Verbesserte Hygiene und Ernährung senken zuerst die Sterberate. Die Geburtenrate reagiert langsamer, weil Familienplanung sich erst später verändert.',
    'In der Übergangsphase wächst die Bevölkerung stark. Deutschland erlebte sie im 19. Jahrhundert, viele Länder der Welt erleben sie heute.',
  ),
  pw.calc(
    'weltbevoelkerung',
    'Die Weltbevölkerung beträgt in dieser Aufgabe 8,0 Milliarden Menschen und wächst um 0,9 % je Jahr. Um wie viele Millionen Menschen nimmt sie in einem Jahr zu?',
    72,
    'Millionen',
    '8000 Mio. · 0,009 = 72 Mio.',
    'Der Prozentsatz wird auf den Bestand bezogen, die Einheit wird dabei in Millionen umgerechnet.',
    'Die Wachstumsrate der Menschheit ist seit den 1960er Jahren gesunken. Trotzdem nimmt die Zahl der Menschen wegen der großen Basis weiter zu.',
  ),
  pw.cause(
    'kultur-eingriffe',
    'Wie reagiert eine Bakterienkultur auf den Eingriff? Ordne jedem Eingriff die erwartete Wirkung zu. Eine Wirkung bleibt übrig.',
    [
      ['Frische Nährlösung wird in der stationären Phase zugesetzt', 'Die Zellzahl steigt erneut an'],
      ['Die Kultur wird bei niedrigerer Temperatur gehalten', 'Die Generationszeit verlängert sich'],
      ['Aktive Zellen aus der exponentiellen Phase werden in frisches Medium überführt', 'Die Anlaufphase verkürzt sich deutlich'],
    ],
    ['Die Zellen teilen sich dauerhaft ohne Nahrung weiter'],
    'Die Wachstumsphasen hängen von Nährstoffen, Temperatur und dem Zustand der Zellen ab. Eingriffe verschieben Länge und Steigung der Phasen.',
    'Die Kenntnis dieser Zusammenhänge ist wichtig für Lebensmittelsicherheit und Biotechnologie. Sie bestimmt, wie lange Lebensmittel haltbar sind und wie Medikamente produziert werden.',
  ),
  pw.multi(
    'exp-phase',
    'Welche Aussagen gelten für die exponentielle Phase einer Kultur?',
    [
      'Die Zellzahl verdoppelt sich in gleichen Zeitabständen',
      'Bei halblogarithmischer Auftragung ergibt sich eine Gerade',
      'Die absolute Zunahme je Stunde wird laufend größer',
    ],
    [
      'Die absolute Zunahme je Stunde bleibt gleich',
      'Die Teilungsrate sinkt stetig auf null',
      'Die Zahl der Zellen bleibt konstant',
    ],
    'In dieser Phase sind Nährstoffe im Überfluss vorhanden. Jede Zelle teilt sich mit derselben Wahrscheinlichkeit.',
    'Ein linearer Zuwachs würde dagegen eine Gerade im normalen Koordinatensystem ergeben. Das unterscheidet ihn vom exponentiellen Wachstum.',
  ),
  pw.calc(
    'zaehlkammer',
    'In einer Zählkammer enthält ein Großquadrat mit dem Volumen 0,0001 mL im Mittel 12 Hefezellen. Wie viele Zellen sind in 1 mL der Suspension enthalten?',
    120000,
    'Zellen/mL',
    '12 : 0,0001 mL = 120 000',
    'Die Zellzahl je Großquadrat wird auf 1 mL hochgerechnet.',
    'Die Zählkammer wird bei der Bestimmung der Zelldichte unter dem Mikroskop genutzt. Für genaue Werte zählt man mehrere Quadrate und mittelt.',
  ),
  pw.text(
    'stationaere-phase',
    'Die Phase einer Kultur, in der die Zellzahl etwa gleich bleibt, nennt man ____ Phase.',
    ['stationäre', 'stationaere', 'stationär', 'Stationäre'],
    'stationäre',
    'In ihr entspricht die Zahl der neuen Zellen etwa der Zahl der absterbenden. Der Bestand schwankt nur noch geringfügig.',
    'Diese Phase entspricht der Kapazität im logistischen Modell. Viele Produkte der Mikroorganismen, etwa Antibiotika, werden in ihr gebildet.',
  ),
  pw.mc(
    'rentiere',
    'Auf der Insel St. Matthew (Beringmeer) wurden 1944 etwa 29 Rentiere ausgesetzt. Bis 1963 stieg der Bestand auf etwa 6000 Tiere und fiel bis 1966 auf etwa 40 Tiere. Wie lässt sich der Zusammenbruch deuten?',
    'Die Tiere überschritten die Kapazität der Flechtenweiden, die Nahrung brach zusammen und der strenge Winter ließ den Bestand abstürzen.',
    [
      'Die Tiere starben an einer Seuche, die durch die Zahl der Räuber auf der Insel auf wenige Dutzend verbreitet wurde.',
      'Die Tiere wanderten nach Süden aus, weil sie nur im Winter auf der Insel leben können.',
      'Die Tiere wurden durch Jagd stark dezimiert, weil Wölfe auf die Insel kamen und sie erbeuteten.',
    ],
    'Ohne Räuber und ohne Konkurrenten wuchs die Population zunächst fast ungebremst. Danach zeigte sich, wie begrenzt die Vegetation der Insel war.',
    'Der Fall ist ein bekanntes Beispiel für Überschwingen: Die Zahl steigt über das tragbare Maß und sinkt dann stark ab. Die genaue Ursachenverteilung ist wissenschaftlich diskutiert.',
  ),
  pw.calc(
    'logistisch-schritt',
    'Für eine Population gilt N(t+1) = N(t) + r · N(t) · (1 − N(t) : K) mit r = 0,5, K = 1000 und N(t) = 400. Wie groß ist N(t+1)?',
    520,
    'Individuen',
    '400 + 0,5 · 400 · (1 − 0,4) = 400 + 120 = 520',
    'Zuerst berechnet man den Bremsfaktor, dann den Zuwachs und addiert ihn zum Bestand.',
    'Solche Schrittrechnungen zeigen die Entwicklung Generation für Generation. Sie werden beispielsweise für Insekten mit nicht überlappenden Generationen genutzt.',
  ),
)

// ═══ Export ═══════════════════════════════════════════════════════════════════════

export const BIOLOGIE_LK11_NEU_ERG_C_GENERATORS: Record<string, Topic['generate']> = {
  'bi-lk11-lb3-oekologie__neu': OEKOLOGIE,
  'bi-lk11-lb3-populationen': POPULATIONEN,
  'bi-lk11-lb3-population-modelle': POPULATION_MODELLE,
  'bi-lk11-lb3-kreislauf': KREISLAUF,
  'bi-lk11-lb3-landwirtschaft': LANDWIRTSCHAFT,
  'bi-lk11-lb3-naturschutz': NATURSCHUTZ,
  'bi-lk11-lb3-population-wachstum': POPULATION_WACHSTUM,
}
