/**
 * Biologie Jahrgangsstufe 11 Leistungskurs (Gymnasium Sachsen), Lernbereich 3 „Ökologie und Nachhaltigkeit“ – Ergänzung C2:
 * konkurrenz-experiment, stoffkreislaufe, energiefluss-oeko, nachhaltige-nutzung, klimawandel, naturschutzstrategien,
 * biodiversitaet-schutz. Werkzeugkasten `bank` aus `biologieLk11NeuErgB.ts`.
 *
 * Abgrenzung der überschneidenden Themen (Teil 1 in `biologieLk11NeuErgC.ts`):
 *  - stoffkreislaufe = Bilanzen, Verweilzeiten, Redoxbetrachtung, Störungen (Eutrophierung, Moor); kreislauf = Prozesse und Organismen.
 *  - naturschutzstrategien = Konzepte und Planung (in situ/ex situ, Biotopverbund, Art-Areal, Ne);
 *    naturschutz = Schutzgebiete, Renaturierung, Wiederansiedlung, Hormonstoffe;
 *    biodiversitaet-schutz = Bewerten (Indizes, Ebenen, Gefährdungsursachen, Ökosystemleistungen).
 * Zahlen, die nicht sicher sind, stehen als „in dieser Aufgabe gegeben“ oder „etwa“. Keine Bilder.
 */
import type { Topic } from './types'
import { bank, gen, samples } from './biologieLk11NeuErgB'

// ═══ lb3 Konkurrenz und Experimente ═══════════════════════════════════════════════

const ko = bank('ergC2', 'konk', 'Wikipedia: Konkurrenzausschlussprinzip', 'https://de.wikipedia.org/wiki/Konkurrenzausschlussprinzip')

const reinkultur = (t: number): number => 200 / (1 + 99 * Math.exp(-0.919 * t))
const mischCaudatum = (t: number): number =>
  t <= 6 ? 55 / (1 + Math.exp(-1.0 * (t - 3))) : (55 / (1 + Math.exp(-3))) * Math.exp(-0.4 * (t - 6))

const KONKURRENZ = gen(
  ko.curve(
    'gause-reinkultur',
    'Gause hielt Pantoffeltierchen in Nährlösung mit regelmäßig zugesetzten Bakterien als Futter. Allein in der Reinkultur wuchs jede Art nach einem S-förmigen Verlauf bis zu einem Grenzwert.',
    {
      question:
        'Eine Reinkultur des Pantoffeltierchens Paramecium aurelia beginnt in dieser Aufgabe mit 2 Tieren je mL. Nach etwa 5 Tagen sind es rund 100, der Grenzwert liegt bei 200 Tieren je mL. Zeichne die Zahl der Tiere in Abhängigkeit von der Zeit bis Tag 14.',
      xAxis: { min: 0, max: 14, step: 2, label: 'Zeit in Tagen' },
      yAxis: { min: 0, max: 200, step: 50, label: 'Tiere je mL' },
      target: { type: 'samples', points: samples(reinkultur, 0, 14, 56) },
      tolerance: { abs: 25 },
      xTolerance: 0.05,
      features: [
        { type: 'monotonic', dir: 'increasing', from: 0, to: 10 },
        { type: 'approaches', y: 200, tol: 25, from: 11 },
      ],
      solution: 'S-förmige Kurve von etwa 2 auf etwa 200 Tiere je mL, größter Anstieg um Tag 5.',
      explanation: 'Zunächst vermehren sich die Tiere nahezu ungehindert, später bremsen Futter und Raum das Wachstum.',
    },
  ),
  ko.curve(
    'gause-mischkultur',
    'In der Mischkultur teilen sich zwei Arten dieselbe Nahrung. Die unterlegene Art vermehrt sich anfangs zunächst ebenfalls, wird dann aber von der überlegenen Art verdrängt.',
    {
      question:
        'Paramecium caudatum wird in dieser Aufgabe zusammen mit P. aurelia gehalten. Die Zahl der caudatum-Tiere steigt in den ersten 6 Tagen bis auf etwa 50 je mL, fällt danach ab und liegt am Tag 16 nahe null. Zeichne ihre Zahl in Abhängigkeit von der Zeit.',
      xAxis: { min: 0, max: 16, step: 2, label: 'Zeit in Tagen' },
      yAxis: { min: 0, max: 60, step: 10, label: 'caudatum je mL' },
      target: { type: 'samples', points: samples(mischCaudatum, 0, 16, 64) },
      tolerance: { abs: 8 },
      xTolerance: 0.05,
      features: [
        { type: 'maximum', x: 6, tol: 2.5 },
        { type: 'endsAt', y: 0, tol: 8 },
      ],
      solution: 'Anstieg bis zu einem Maximum von etwa 50 bei Tag 6, danach Abnahme bis nahe null.',
      explanation: 'Die Art mit der besseren Nutzung der gemeinsamen Nahrung vermehrt sich schneller. Die andere Art verliert und stirbt in der Kultur aus.',
    },
  ),
  ko.mc(
    'ausschlussprinzip',
    'Zwei Arten besetzen in einem Lebensraum dieselbe ökologische Nische und konkurrieren um eine knappe Ressource. Welche Folge sagt das Konkurrenzausschlussprinzip voraus?',
    'Eine Art ist auf Dauer überlegen und verdrängt die andere, sofern die Umwelt konstant bleibt.',
    [
      'Beide Arten vermehren sich dauerhaft gleich stark und teilen sich die Ressource stets zu gleichen Teilen.',
      'Beide Arten sterben nach kurzer Zeit gemeinsam aus, weil die Ressource sofort verbraucht ist.',
      'Beide Arten verschmelzen zu einer neuen Art, die beide Nischen in sich vereinigt.',
    ],
    'Schon kleine Unterschiede in der Nutzung einer Ressource summieren sich über viele Generationen. Die Art mit dem Vorteil gewinnt immer mehr Anteile.',
    'Koexistenz ist möglich, wenn die Nischen sich unterscheiden oder wenn Störungen den Ausgang der Konkurrenz immer wieder verändern. Im Labor mit konstanten Bedingungen gilt das Prinzip daher am strengsten.',
  ),
  ko.match(
    'versuche',
    'Ordne den Untersuchungen ihr Ergebnis zu. Ein Ergebnis passt zu keiner Untersuchung.',
    ['Gause: Pantoffeltierchen', 'Connell: Seepocken an der Felsküste', 'Park: Mehlkäfer der Gattung Tribolium', 'Tilman: Kieselalgen'],
    [
      'In der Mischkultur starb eine Art aus, in Reinkulturen wuchsen beide',
      'Die untere Verbreitungsgrenze einer Art wird durch Konkurrenz, die obere durch Austrocknung bestimmt',
      'Der Ausgang der Konkurrenz hing von Temperatur und Feuchtigkeit ab',
      'Die Art mit dem geringeren Mindestbedarf an der knappen Ressource setzte sich durch',
    ],
    'Beide Arten starben in jeder Mischkultur nach wenigen Tagen gemeinsam aus',
    'Die Experimente prüfen Modelle der Konkurrenz im Labor oder im Freiland. Sie zeigen, dass der Ausgang von Umweltbedingungen abhängen kann.',
    'Gause arbeitete in den 1930er Jahren, Connell in den 1960er Jahren, Park in den 1950er Jahren und Tilman in den 1970er und 1980er Jahren. Jede Untersuchung betonte einen anderen Aspekt der Konkurrenz.',
  ),
  ko.classify(
    'inter-intra',
    'Handelt es sich um Konkurrenz innerhalb einer Art oder zwischen verschiedenen Arten? Ordne zu.',
    ['Innerartliche Konkurrenz', 'Zwischenartliche Konkurrenz'],
    [
      ['Zwei Kohlmeisen kämpfen um denselben Nistplatz', 0],
      ['Buchenkeimlinge im dichten Bestand wetteifern um Licht', 0],
      ['Wolfsrüden ermitteln ihre Rangfolge im Rudel', 0],
      ['Kohlmeise und Blaumeise nutzen denselben Nistkasten', 1],
      ['Zwei Seepockenarten besiedeln dieselbe Felsfläche', 1],
      ['Rothirsch und Reh fressen am selben Strauch', 1],
    ],
    'Artgenossen haben identische Ansprüche und konkurrieren daher am stärksten. Konkurrenz zwischen Arten hängt vom Grad der Überlappung der Nischen ab.',
    'Innerartliche Konkurrenz begrenzt das Wachstum einer Population und wirkt dichteabhängig. Zwischenartliche Konkurrenz kann zum Verschwinden einer Art in einem Gebiet führen.',
  ),
  ko.calc(
    'konkurrenz-zuwachs',
    'Für zwei konkurrierende Arten gilt dN₁/dt = r₁ · N₁ · (K₁ − N₁ − α · N₂) : K₁. Gegeben sind r₁ = 0,4 je Tag, K₁ = 400, N₁ = 100, N₂ = 100 und α = 0,5. Wie groß ist der Zuwachs der Art 1 je Tag?',
    25,
    'Individuen/Tag',
    '0,4 · 100 · (400 − 100 − 50) : 400 = 0,4 · 100 · 250 : 400 = 25',
    'Der Konkurrent verringert den noch freien Raum der Kapazität um α · N₂.',
    'Der Faktor α gibt an, wie stark ein Individuum der anderen Art die Wachstumsbedingungen verschlechtert. Bei α = 1 wirkt es genauso wie ein Artgenosse.',
  ),
  ko.calc(
    'connell-ueberleben',
    'In einem Freilandversuch überleben 40 von 50 angesiedelten Seepocken-Larven der Art Chthamalus, wenn die Konkurrentin Balanus entfernt wird. Mit Balanus überleben nur 10 von 50. Um wie viele Prozentpunkte sinkt die Überlebensrate durch die Konkurrenz?',
    60,
    'Prozentpunkte',
    '40 : 50 = 80 %; 10 : 50 = 20 %; 80 − 20 = 60',
    'Man berechnet die Überlebensraten beider Ansätze und bildet die Differenz.',
    'Der Vergleich mit einer Kontrolle ohne den Konkurrenten macht den Einfluss der Konkurrenz messbar. Die Werte sind hier ein Rechenbeispiel.',
  ),
  ko.multi(
    'konkurrenz-folgen',
    'Welche Ergebnisse zwischenartlicher Konkurrenz sind möglich?',
    [
      'Eine Art verdrängt die andere vollständig',
      'Die Arten besetzen durch Verschiebung ihrer Ansprüche getrennte Nischen',
      'Die realisierte Nische schrumpft gegenüber der fundamentalen Nische',
    ],
    [
      'Beide Arten steigern dauerhaft ihre Individuenzahl über die Kapazität hinaus',
      'Die Konkurrenz entfällt, solange beide Arten dieselbe Ressource nutzen',
      'Beide Arten verlieren bei Konkurrenz ihre Fortpflanzungsfähigkeit',
    ],
    'Konkurrenz mindert die Fitness beider Arten und kann zu Verdrängung oder zu Spezialisierung führen. Welche Folge eintritt, hängt von Überlappung und Umweltbedingungen ab.',
    'Über viele Generationen kann die Konkurrenz auch Merkmale verändern. Dann spricht man von Merkmalsverschiebung.',
  ),
  ko.sort(
    'experiment-ablauf',
    'Bringe die Schritte eines Konkurrenzexperiments im Labor in eine sinnvolle Reihenfolge.',
    [
      'Fragestellung und Hypothese formulieren',
      'Reinkulturen beider Arten als Kontrolle ansetzen',
      'Mischkultur mit beiden Arten ansetzen',
      'Zahl der Tiere regelmäßig bestimmen',
      'Wachstumskurven vergleichen und deuten',
    ],
    'Reinkulturen zeigen, wie jede Art ohne Konkurrenten wächst. Erst der Vergleich mit der Mischkultur erlaubt Rückschlüsse auf die Wirkung der Konkurrenz.',
    'Gute Experimente verändern nur einen Faktor und wiederholen die Ansätze mehrfach. Dadurch sinkt die Gefahr, dass Zufall das Ergebnis erzeugt.',
  ),
  ko.cause(
    'deutung',
    'Welche Deutung ist aus der Beobachtung zu ziehen? Ordne jeder Beobachtung die passende Deutung zu. Eine Deutung bleibt übrig.',
    [
      ['Art A wächst in Reinkultur gut, in der Mischkultur kaum', 'Die Art B nutzt dieselbe knappe Ressource und konkurriert mit A'],
      ['Zwei Arten bestehen nebeneinander, eine lebt am Gefäßboden und eine in der oberen Wasserschicht', 'Die Nischen unterscheiden sich, daher ist Koexistenz möglich'],
      ['Nach Entfernen des Konkurrenten besiedelt eine Art einen größeren Bereich als zuvor', 'Die realisierte Nische war kleiner als die fundamentale Nische'],
    ],
    ['Die Konkurrenz ist erwiesen, weil beide Arten gleich groß sind'],
    'Aus Daten lassen sich nur Schlüsse ziehen, die der Versuchsaufbau stützt. Ohne Kontrolle bleibt offen, ob Konkurrenz oder ein anderer Faktor den Rückgang verursacht.',
    'Gause beobachtete, dass das Pantoffeltierchen P. caudatum neben P. bursaria bestehen konnte, weil beide unterschiedliche Bereiche des Gefäßes nutzten.',
  ),
  ko.mc(
    'fundamentale-nische',
    'Was versteht man unter der fundamentalen Nische einer Art?',
    'Den Bereich von Umweltbedingungen, in dem die Art ohne Konkurrenten oder Feinde leben könnte.',
    [
      'Den Bereich, in dem die Art tatsächlich in der Natur vorkommt, nachdem Konkurrenten sie verdrängt haben.',
      'Den kleinsten Bereich, in dem die Art ihre Nachkommen bei jeder Umweltschwankung ausreichend versorgt.',
      'Den Bereich, den die Art zusammen mit allen anderen Arten einer Gemeinschaft genau teilt.',
    ],
    'Die fundamentale Nische beschreibt, was physiologisch möglich wäre. Die realisierte Nische ist der Teil davon, der unter dem Einfluss anderer Arten tatsächlich besetzt wird.',
    'Der Unterschied beider Nischenformen wurde von G. E. Hutchinson geprägt. Er wurde in Freilandversuchen, etwa von Connell, experimentell belegt.',
  ),
  ko.text(
    'ausschluss-begriff',
    'Das Prinzip, wonach zwei Arten mit identischer Nische auf Dauer nicht nebeneinander bestehen können, heißt ____ (nach Gause).',
    ['Konkurrenzausschlussprinzip', 'Konkurrenzausschluss', 'Konkurrenz-Ausschluss-Prinzip', 'Gause-Prinzip'],
    'Konkurrenzausschlussprinzip',
    'Das Prinzip wird auch als Gausesches Prinzip bezeichnet und beruht auf Laborversuchen. Es gilt streng nur bei konstanten Umweltbedingungen.',
    'Im Freiland verändern Störungen und Schwankungen die Konkurrenzbedingungen laufend. Dadurch erklärt sich, dass in der Natur oft sehr viele ähnliche Arten nebeneinander vorkommen.',
  ),
  ko.cloze(
    'connell-cloze',
    'Ergänze die Aussagen zum Seepocken-Versuch von Connell.',
    'Die Seepocke Chthamalus besiedelt im Gezeitenbereich nur die obere Zone, weil sie weiter unten von ___ verdrängt wird. Diese Art kann oben dagegen nicht leben wegen ___.',
    [['Balanus', 'Balanus balanoides'], ['Austrocknung', 'Trockenheit', 'Trockenfallen']],
    'Die untere Grenze der Verbreitung ergibt sich aus Konkurrenz, die obere aus den Umweltbedingungen. Dadurch haben beide Arten eigene Zonen am Felsen.',
    'Der Versuch zeigt, dass biotische und abiotische Faktoren die Verbreitung gemeinsam bestimmen. Ohne Entfernung des Konkurrenten wäre das nicht erkennbar gewesen.',
  ),
  ko.mc(
    'kontrolle',
    'Warum setzt man in Konkurrenzexperimenten auch Reinkulturen jeder Art an?',
    'Sie zeigen das Wachstum ohne Konkurrenten und dienen als Vergleich für die Wirkung der anderen Art.',
    [
      'Sie verhindern, dass sich die Arten in den Mischkulturen miteinander paaren und Hybride bilden.',
      'Sie liefern zusätzliche Tiere, die in die Mischkultur umgesetzt werden, damit diese größer wird.',
      'Sie sorgen dafür, dass die Nährlösung nicht verdirbt, weil jede Art nur ein Futter verbraucht.',
    ],
    'Ohne Vergleichsansatz bliebe unklar, ob ein Rückgang auf Konkurrenz oder auf die Versuchsbedingungen zurückgeht. Kontrollen machen eine Wirkung erst messbar.',
    'Das Prinzip der Kontrolle gilt in allen experimentellen Naturwissenschaften. Es gehört zu den Grundlagen guter wissenschaftlicher Praxis.',
  ),
  ko.calc(
    'ueberlappung',
    'Art A nutzt Beutetiere mit einer Größe von 2 bis 6 mm, Art B solche von 4 bis 8 mm. Wie viel Prozent der von Art A genutzten Größenspanne werden auch von Art B genutzt?',
    50,
    '%',
    'Überlappung 4 bis 6 mm = 2 mm; Spanne von A = 4 mm; 2 : 4 = 50 %',
    'Man bestimmt den gemeinsamen Bereich beider Spannen und bezieht ihn auf die Spanne von Art A.',
    'Je größer die Überlappung der Nischen ist, desto stärker ist die Konkurrenz zu erwarten. Bei völliger Trennung bestünde keine Konkurrenz um diese Ressource.',
  ),
)

// ═══ lb3 Stoffkreisläufe C und N (Bilanzen und Störungen) ═════════════════════════

const st = bank('ergC2', 'stoff', 'Wikipedia: Stoffkreislauf', 'https://de.wikipedia.org/wiki/Stoffkreislauf')

const nitratBoden = (t: number): number => 20 + 100 * Math.exp(-t / 20)

const STOFFKREISLAEUFE = gen(
  st.calc(
    'verweilzeit',
    'Die Atmosphäre enthält in dieser Aufgabe 800 GtC. Jährlich werden 100 GtC mit Land und Meer ausgetauscht. Wie groß ist die mittlere Verweilzeit eines Kohlenstoffatoms in der Atmosphäre?',
    8,
    'Jahre',
    '800 : 100 = 8',
    'Die Verweilzeit ergibt sich aus dem Bestand eines Speichers geteilt durch den jährlichen Fluss.',
    'Kurze Verweilzeiten bedeuten raschen Austausch. In der Realität hängt der Wert davon ab, welche Flüsse man betrachtet.',
  ),
  st.calc(
    'haber-bosch',
    'Im Haber-Bosch-Verfahren gilt N₂ + 3 H₂ → 2 NH₃. Wie viel mol Ammoniak entstehen bei vollständigem Umsatz aus 5 mol Stickstoff?',
    10,
    'mol',
    '5 mol N₂ liefern 2 · 5 = 10 mol NH₃',
    'Das Stoffmengenverhältnis der Reaktionsgleichung entscheidet über die Ausbeute.',
    'Das Verfahren wurde im frühen 20. Jahrhundert entwickelt und liefert den Ausgangsstoff für mineralische Stickstoffdünger. Es verbraucht viel Energie und hat die Nahrungsmittelproduktion stark vergrößert.',
  ),
  st.calc(
    'denitrifikation-mol',
    'Bei der Denitrifikation entsteht aus je 2 Nitrat-Ionen ein Molekül N₂. Wie viel mol N₂ können aus 12 mol Nitrat höchstens entstehen?',
    6,
    'mol',
    '12 : 2 = 6',
    'Je zwei Nitrat-Ionen enthalten zwei Stickstoffatome, die zusammen ein N₂-Molekül bilden.',
    'In staunassen, sauerstoffarmen Böden geht auf diese Weise Stickstoff aus dem Kreislauf verloren. Teilweise entsteht dabei auch Lachgas.',
  ),
  st.calc(
    'phosphat-see',
    'Ein See enthält 2 000 000 m³ Wasser. Die Phosphatkonzentration beträgt in dieser Aufgabe 0,05 mg je Liter. Wie viel kg Phosphat sind im See gelöst?',
    100,
    'kg',
    '2 000 000 m³ = 2 · 10⁹ L; 2 · 10⁹ · 0,05 mg = 10⁸ mg = 100 kg',
    'Man rechnet das Volumen in Liter und das Ergebnis von mg in kg um.',
    'Schon geringe Konzentrationen reichen aus, um Algenwachstum zu fördern. Phosphor ist in vielen Süßgewässern der wachstumsbegrenzende Nährstoff.',
  ),
  st.classify(
    'redox',
    'Ist die Umsetzung eine Oxidation oder eine Reduktion des Stickstoffs? Ordne zu.',
    ['Oxidation', 'Reduktion'],
    [
      ['NH₄⁺ → NO₂⁻', 0],
      ['NO₂⁻ → NO₃⁻', 0],
      ['N₂ → NH₄⁺', 1],
      ['NO₃⁻ → NO₂⁻', 1],
      ['NO₃⁻ → N₂', 1],
    ],
    'Bei einer Oxidation steigt die Oxidationszahl des Stickstoffs, bei einer Reduktion sinkt sie. Die höchste Stufe hat Nitrat, die niedrigste Ammonium.',
    'Sauerstoffreiche Bedingungen begünstigen oxidierende Prozesse, sauerstoffarme reduzierende. Deshalb entscheidet der Sauerstoffgehalt über den Weg des Stickstoffs.',
  ),
  st.cause(
    'stoerungen',
    'Welche Folge hat der menschliche Eingriff in den Stoffkreislauf? Ordne jedem Eingriff die passende Folge zu. Eine Folge bleibt übrig.',
    [
      ['Überdüngung von Feldern mit Nitrat und Phosphat', 'Nährstoffe gelangen in Gewässer und fördern Algenwachstum (Eutrophierung)'],
      ['Entwässerung von Mooren', 'Der Torf wird belüftet und abgebaut, CO₂ wird frei'],
      ['Verbrennung fossiler Brennstoffe', 'Lange gebundener Kohlenstoff gelangt als CO₂ in die Atmosphäre'],
    ],
    ['Der Kohlenstoff des Treibstoffs wird dabei zu Sauerstoff umgewandelt'],
    'Stoffkreisläufe sind im Gleichgewicht, wenn Zufuhr und Abfuhr der Speicher ausgeglichen sind. Eingriffe verändern Flüsse stärker als sich die Natur anpassen kann.',
    'Viele dieser Veränderungen sind lokal begrenzt, summieren sich aber global. Das Beispiel der Moore zeigt, dass Landnutzung zugleich Klima und Wasserhaushalt beeinflusst.',
  ),
  st.sort(
    'eutrophierung',
    'Bringe die Folgen einer Nährstoffüberlastung eines Sees in die richtige Reihenfolge.',
    [
      'Phosphat und Nitrat gelangen in den See',
      'Algen vermehren sich massenhaft',
      'Abgestorbene Algen sinken zu Boden',
      'Der Abbau durch Bakterien verbraucht Sauerstoff',
      'Im Tiefenwasser entsteht Sauerstoffmangel, Fische sterben',
    ],
    'Der Nährstoffeintrag fördert zunächst die Produktion, der Abbau der Biomasse verbraucht später den Sauerstoff. Zwischen beiden Vorgängen liegt oft eine Zeitverzögerung.',
    'Der Prozess wird Eutrophierung genannt. Gegenmaßnahmen sind der Bau von Kläranlagen mit Phosphatfällung und geringere Düngung im Einzugsgebiet.',
  ),
  st.match(
    'n-fluesse',
    'Ordne den Vorgängen im Stickstoffkreislauf ihre Beschreibung zu. Eine Beschreibung passt zu keinem Vorgang.',
    ['Haber-Bosch-Verfahren', 'Biologische Stickstofffixierung', 'Denitrifikation', 'Nitratauswaschung'],
    [
      'Technische Herstellung von Ammoniak aus Luftstickstoff und Wasserstoff',
      'Bakterien binden Luftstickstoff zu Ammonium',
      'Bakterien setzen aus Nitrat unter Sauerstoffmangel N₂ frei',
      'Regenwasser spült Nitrat aus dem Boden in tiefere Schichten',
    ],
    'Pflanzen binden Luftstickstoff direkt über ihre Blätter',
    'Zwei der Vorgänge führen Stickstoff dem Kreislauf zu, zwei entfernen ihn aus dem Boden. Das Gleichgewicht der Speicher hängt vom Verhältnis dieser Flüsse ab.',
    'Mit dem Haber-Bosch-Verfahren hat der Mensch die Menge an gebundenem Stickstoff stark erhöht. Das hat Folgen für Gewässer, Böden und Klima.',
  ),
  st.mc(
    'moor',
    'Intakte, nasse Moore gelten als Kohlenstoffspeicher. Warum bleibt der Kohlenstoff dort gebunden?',
    'Unter Wasser fehlt Sauerstoff, daher wird abgestorbenes Pflanzenmaterial kaum abgebaut und als Torf abgelagert.',
    [
      'Die Moorpflanzen nehmen mehr CO₂ auf, als jede andere Vegetationsform, und setzen dabei nie wieder welches frei.',
      'Das Moorwasser enthält Kalk, der den Kohlenstoff sofort chemisch bindet und in Gestein überführt.',
      'Moore haben eine hohe Temperatur im Boden, wodurch Destruenten besonders effizient wirken.',
    ],
    'Aerobe Destruenten brauchen Sauerstoff, der im dauernassen Boden nur in geringen Mengen vorhanden ist. Der Abbau läuft dann viel langsamer als der Aufbau.',
    'Trockenlegung belüftet den Torf und setzt über Jahrzehnte CO₂ frei. Wiedervernässung ist deshalb ein wirksamer Beitrag zum Klimaschutz.',
  ),
  st.multi(
    'treibhausgase',
    'Welche Gase gelangen durch die genannten Prozesse in die Atmosphäre und wirken als Treibhausgase?',
    [
      'CO₂ aus der Verbrennung fossiler Brennstoffe',
      'CH₄ aus Reisfeldern und Verdauung der Wiederkäuer',
      'N₂O aus Böden nach starker Stickstoffdüngung',
    ],
    [
      'Argon aus der Zellatmung',
      'N₂ aus der Denitrifikation, das als Hauptbestandteil der Luft stark erwärmend wirkt',
      'O₂ aus der Verbrennung von Holz',
    ],
    'Treibhausgase absorbieren Wärmestrahlung der Erde. Ihre Stärke hängt von der Molekülstruktur, der Verweilzeit und der Menge ab.',
    'Die Landwirtschaft ist neben der Energieerzeugung eine große Quelle von Treibhausgasen. Besonders Methan und Lachgas stammen überwiegend aus Boden und Tierhaltung.',
  ),
  st.calc(
    'lachgas',
    'In dieser Aufgabe wirkt 1 kg Lachgas über 100 Jahre so stark erwärmend wie 273 kg CO₂. Aus einem Feld entweichen 2 kg Lachgas. Wie viel kg CO₂-Äquivalent entspricht das?',
    546,
    'kg CO₂-Äq.',
    '2 · 273 = 546',
    'Die Masse des Gases wird mit seinem Treibhauspotenzial multipliziert.',
    'Das Treibhauspotenzial vergleicht Gase mit CO₂ als Bezugsgröße. Es hängt vom betrachteten Zeitraum ab.',
  ),
  st.mc(
    'stoff-energie',
    'Warum spricht man bei Stoffen von einem Kreislauf, bei der Energie aber von einem Fluss?',
    'Stoffe können mehrfach genutzt werden, Energie wird bei jeder Umwandlung zum Teil als Wärme abgegeben und kann nicht erneut genutzt werden.',
    [
      'Stoffe können nicht verloren gehen, Energie dagegen wird in Ökosystemen dauerhaft in Biomasse gespeichert.',
      'Stoffe bewegen sich nur in Gewässern, Energie dagegen nur in der Luft und im Boden eines Landes.',
      'Stoffe entstehen laufend neu, während Energie nur von Pflanzen verbraucht und nicht umgesetzt wird.',
    ],
    'Atome bleiben bei chemischen Umsetzungen erhalten und können neu kombiniert werden. Nutzbare Energie nimmt bei jeder Umwandlung ab.',
    'Das Ökosystem benötigt daher einen ständigen Energiezufluss durch die Sonne. Stoffe müssen dagegen durch Destruenten wieder verfügbar gemacht werden.',
  ),
  st.cloze(
    'kreislauf-fluss',
    'Ergänze die Aussage zum Unterschied zwischen Stoff und Energie.',
    'Stoffe werden im Ökosystem im ___ geführt, die Energie dagegen durchläuft das System in einer Richtung und wird am Ende als ___ abgegeben.',
    [['Kreislauf', 'Kreis'], ['Wärme', 'Wärmeenergie']],
    'Aus Nahrung gewonnene Energie wird bei der Zellatmung teilweise für Arbeit genutzt und teilweise in Wärme umgewandelt. Diese Wärme geht an die Umgebung verloren.',
    'Die Sonne liefert dem System laufend neue Energie. Ohne sie würden die Stoffkreisläufe zum Erliegen kommen.',
  ),
  st.curve(
    'nitrat-boden',
    'Nach einer Düngung steigt der Nitratgehalt des Bodens sprunghaft an. Danach nehmen ihn Pflanzen auf, ein Teil wird ausgewaschen oder durch Denitrifikation entfernt.',
    {
      question:
        'Der Nitratvorrat im Oberboden eines Feldes beträgt vor der Düngung 20 kg N je Hektar. Direkt nach der Düngung mit 100 kg N sind es 120 kg. Danach nimmt der Wert in dieser Aufgabe langsam ab und liegt nach etwa 60 Tagen bei etwa 25 kg. Zeichne den Nitratvorrat in Abhängigkeit von der Zeit nach der Düngung.',
      xAxis: { min: 0, max: 60, step: 10, label: 'Zeit nach Düngung in Tagen' },
      yAxis: { min: 0, max: 120, step: 20, label: 'Nitrat-N in kg/ha' },
      target: { type: 'samples', points: samples(nitratBoden, 0, 60, 60) },
      tolerance: { abs: 14 },
      xTolerance: 0.05,
      features: [
        { type: 'monotonic', dir: 'decreasing', from: 0, to: 60 },
        { type: 'startsAt', y: 120, tol: 14 },
      ],
      solution: 'Abfallende Kurve von etwa 120 kg/ha, zunächst steil, später flacher bis etwa 25 kg/ha.',
      explanation: 'Zu Beginn sind Aufnahme und Verluste besonders groß, weil viel Nitrat vorliegt. Später bleibt nur noch ein kleiner Rest im Boden.',
    },
  ),
  st.text(
    'denitrifikation-begriff',
    'Die Umwandlung von Nitrat in molekularen Stickstoff durch Bakterien unter Sauerstoffmangel heißt ____.',
    ['Denitrifikation', 'Denitrifizierung', 'Denitrifikation.'],
    'Denitrifikation',
    'Die beteiligten Bakterien atmen mit Nitrat statt mit Sauerstoff. Die Umsetzung läuft vor allem in staunassen Böden und im Sediment von Gewässern ab.',
    'Für die Abwasserreinigung nutzt man den Vorgang gezielt, um Nitrat aus dem Wasser zu entfernen. In der Landwirtschaft bedeutet er einen Verlust an wertvollem Stickstoff.',
  ),
  st.mc(
    'phosphor',
    'Phosphor hat keinen bedeutenden Kreislauf über die Atmosphäre. Welche Folge hat das für seine Verfügbarkeit?',
    'Der Kreislauf läuft über Gestein, Boden und Wasser sehr langsam, und Phosphat ist oft der begrenzende Nährstoff.',
    [
      'Der Kreislauf läuft über Gase besonders schnell, deshalb sind Pflanzen nie auf Phosphat im Boden angewiesen.',
      'Der Kreislauf wird allein von Wolken getragen, sodass Phosphat gleichmäßig auf der Erde verteilt wird.',
      'Der Kreislauf benötigt Blitze, die Phosphat aus der Luft binden und in Regen überführen.',
    ],
    'Phosphor bildet keine stabilen Gase, die sich in der Luft verteilen könnten. Er gelangt durch Verwitterung von Gestein oder durch Abbau von Biomasse in den Boden.',
    'Mineralische Phosphatvorräte sind begrenzt und werden abgebaut. Rückgewinnung aus Abwasser gilt als wichtiger Baustein nachhaltiger Wirtschaft.',
  ),
)

// ═══ lb3 Energiefluss im Ökosystem ════════════════════════════════════════════════

const ef = bank('ergC2', 'efluss', 'Wikipedia: Trophiestufe', 'https://de.wikipedia.org/wiki/Trophiestufe')

const lichtTiefe = (z: number): number => 100 * Math.pow(0.5, z / 5)

const ENERGIEFLUSS = gen(
  ef.calc(
    'zehn-prozent',
    'Die Produzenten eines Ökosystems speichern in dieser Aufgabe 20 000 kJ je m² und Jahr. Von einer Trophiestufe zur nächsten gelangen näherungsweise 10 % der Energie. Wie viel kJ je m² und Jahr stehen den Konsumenten 3. Ordnung zur Verfügung?',
    20,
    'kJ/(m²·a)',
    '20 000 → 2000 (K1) → 200 (K2) → 20 (K3)',
    'Die Energie wird von Stufe zu Stufe mit 0,1 multipliziert: dreimal von den Produzenten bis zum Konsumenten 3. Ordnung.',
    'Die 10-%-Regel ist ein Näherungswert. Die tatsächliche Effizienz liegt je nach Ökosystem und Organismengruppe zwischen etwa 1 % und 20 %.',
  ),
  ef.calc(
    'nettoproduktion',
    'Ein Rind nimmt mit dem Futter 10 000 kJ auf. 4000 kJ werden als Kot ausgeschieden, 5000 kJ werden durch Zellatmung verbraucht. Wie viel kJ werden in Körpermasse eingebaut?',
    1000,
    'kJ',
    '10 000 − 4000 − 5000 = 1000',
    'Von der aufgenommenen Energie werden Ausscheidung und Atmung abgezogen.',
    'Nur der in Körpermasse eingebaute Anteil steht der nächsten Stufe als Nahrung zur Verfügung. Er heißt Sekundärproduktion.',
  ),
  ef.calc(
    'trophische-effizienz',
    'Die Produktion der Beutetiere in einem See beträgt in dieser Aufgabe 5000 kJ je m² und Jahr, die der Räuber 450 kJ je m² und Jahr. Wie groß ist die Effizienz des Energieübergangs?',
    9,
    '%',
    '450 : 5000 = 0,09 = 9 %',
    'Die Produktion der höheren Stufe wird auf die Produktion der niedrigeren Stufe bezogen.',
    'Die Effizienz zeigt, welcher Anteil der Energie auf die nächste Stufe übergeht. Er liegt meist deutlich unter 20 %.',
  ),
  ef.calc(
    'npp',
    'Ein Wald bindet durch Fotosynthese in dieser Aufgabe 18 000 kJ je m² und Jahr (Bruttoprimärproduktion). Die Pflanzen verbrauchen davon 6000 kJ für die eigene Atmung. Wie groß ist die Nettoprimärproduktion?',
    12000,
    'kJ/(m²·a)',
    '18 000 − 6000 = 12 000',
    'Die Nettoprimärproduktion ist die Bruttoproduktion abzüglich der Atmung der Produzenten.',
    'Nur die Nettoprimärproduktion steht den Konsumenten und Destruenten als Nahrung zur Verfügung. Sie ist das Maß für die Produktivität eines Ökosystems.',
  ),
  ef.calc(
    'biomasse-kette',
    'In der Nahrungskette Gras → Maus → Fuchs gilt als Näherung, dass 10 % der Biomasse von einer Stufe auf die nächste übergehen. Wie viel kg Gras sind nötig, damit 1 kg Fuchs-Körpermasse aufgebaut wird?',
    100,
    'kg',
    '1 kg Fuchs ← 10 kg Maus ← 100 kg Gras',
    'Rückwärts gerechnet wird in jeder Stufe der Bedarf mit 10 multipliziert.',
    'Das erklärt, warum es wenige Endkonsumenten gibt. Jede weitere Stufe benötigt eine sehr viel breitere Basis.',
  ),
  ef.curve(
    'lichtabnahme',
    'Im Wasser nimmt die Lichtintensität mit der Tiefe stark ab. Nur in der durchlichteten Schicht kann Fotosynthese betrieben werden und damit die Energie für das Nahrungsnetz bereitgestellt werden.',
    {
      question:
        'An der Oberfläche eines Sees beträgt die Lichtintensität 100 %. In dieser Aufgabe halbiert sie sich mit jeweils 5 m Wassertiefe. Zeichne die Lichtintensität in Abhängigkeit von der Tiefe bis 20 m.',
      xAxis: { min: 0, max: 20, step: 5, label: 'Wassertiefe in m' },
      yAxis: { min: 0, max: 100, step: 20, label: 'Licht in %' },
      target: { type: 'samples', points: samples(lichtTiefe, 0, 20, 40) },
      tolerance: { abs: 10 },
      xTolerance: 0.05,
      features: [
        { type: 'monotonic', dir: 'decreasing', from: 0, to: 20 },
        { type: 'passesThrough', x: 5, y: 50, tolX: 1.2, tolY: 10 },
      ],
      solution: 'Fallende Kurve von 100 % über 50 % (5 m), 25 % (10 m) und 12,5 % (15 m) auf 6,25 % bei 20 m, nach unten immer flacher.',
      explanation: 'Bei gleichem Anteil je Meter fällt die Kurve zuerst steil und dann flach. Unterhalb der Kompensationstiefe überwiegt die Atmung.',
    },
  ),
  ef.food(
    'rollen-see',
    'In einem See beginnt die Nahrungskette mit mikroskopisch kleinen Algen. Jede Stufe hängt von der darunterliegenden ab.',
    {
      question: 'Ordne jedem Lebewesen eines Sees seine Rolle im Nahrungsnetz zu.',
      nodes: [
        { id: 'phyto', label: 'Phytoplankton', level: 0, col: 0.6 },
        { id: 'zoo', label: 'Wasserfloh', level: 1, col: 1.2 },
        { id: 'weiss', label: 'Rotauge', level: 2, col: 2.2 },
        { id: 'hecht', label: 'Hecht', level: 3, col: 3.2 },
        { id: 'bakt', label: 'Bakterien', level: 0, col: 3.6 },
      ],
      roles: { phyto: 'producer', zoo: 'consumer1', weiss: 'consumer2', hecht: 'consumer3', bakt: 'decomposer' },
      solution:
        'Phytoplankton: Produzent; Wasserfloh: Konsument 1. Ordnung; Rotauge: Konsument 2. Ordnung; Hecht: Konsument 3. Ordnung; Bakterien: Destruent.',
      explanation: 'Das Phytoplankton erzeugt organische Stoffe, der Wasserfloh frisst es, das Rotauge frisst Wasserflöhe und der Hecht erbeutet Rotaugen. Bakterien zersetzen tote Organismen.',
    },
  ),
  ef.food(
    'netz-wiese',
    'Auf einer Wiese sind mehrere Nahrungsketten miteinander verbunden. Greifvögel stehen am Ende, sie fressen verschiedene Beutetiere.',
    {
      question: 'Zeichne das Nahrungsnetz einer Wiese: Wer wird von wem gefressen?',
      nodes: [
        { id: 'gras', label: 'Wiesengräser', level: 0, col: 2 },
        { id: 'heu', label: 'Heuschrecke', level: 1, col: 0.6 },
        { id: 'maus', label: 'Feldmaus', level: 1, col: 3.4 },
        { id: 'eidechse', label: 'Zauneidechse', level: 2, col: 0.6 },
        { id: 'bussard', label: 'Mäusebussard', level: 2, col: 3.4 },
      ],
      edges: [
        ['gras', 'heu'],
        ['gras', 'maus'],
        ['heu', 'eidechse'],
        ['maus', 'bussard'],
      ],
      givenEdges: [['gras', 'maus']],
      solution: 'Wiesengräser → Heuschrecke → Zauneidechse; Wiesengräser → Feldmaus → Mäusebussard',
      explanation: 'Die Heuschrecke frisst Gräser und wird von der Eidechse gefressen. Die Maus frisst Gräser, und der Bussard erbeutet sie.',
    },
  ),
  ef.classify(
    'verluste',
    'Geht die Energie als Wärme verloren oder bleibt sie in organischer Substanz erhalten? Ordne zu.',
    ['Geht als Wärme verloren', 'Bleibt in organischer Substanz'],
    [
      ['Energie, die bei der Zellatmung der Tiere umgesetzt wird', 0],
      ['Energie für Bewegung und Körpertemperatur der Säugetiere', 0],
      ['Kot eines Pflanzenfressers', 1],
      ['Neu gebildete Körpermasse eines Wolfs', 1],
      ['Abgestorbenes Laub am Waldboden', 1],
    ],
    'Wärme kann von Lebewesen nicht mehr zum Aufbau von Stoffen genutzt werden. Organische Substanz dagegen ist Nahrung für Konsumenten oder Destruenten.',
    'Kot und tote Biomasse sind zwar für die höhere Stufe verloren, werden aber im Boden zersetzt. Die Energie in diesen Stoffen speist das Nahrungsnetz der Destruenten.',
  ),
  ef.sort(
    'energieweg',
    'Bringe den Weg der Energie durch ein Ökosystem in die richtige Reihenfolge.',
    [
      'Strahlungsenergie der Sonne',
      'Chemische Energie in der Biomasse der Pflanzen',
      'Chemische Energie in der Biomasse der Pflanzenfresser',
      'Chemische Energie in der Biomasse der Fleischfresser',
      'Wärme an die Umgebung',
    ],
    'Die Energie wird bei jeder Stufe teilweise für den Betrieb der Zellen verbraucht. Am Ende steht immer die Abgabe an die Umgebung.',
    'Die Energie durchläuft das System nur einmal. Sie kann nicht zurückgeführt und daher nicht im Kreislauf genutzt werden.',
  ),
  ef.match(
    'produktion',
    'Ordne den Begriffen zu, was sie beschreiben. Eine Beschreibung passt zu keinem Begriff.',
    ['Bruttoprimärproduktion', 'Nettoprimärproduktion', 'Sekundärproduktion', 'Biomasse'],
    [
      'Gesamte durch Fotosynthese gebundene Energie',
      'Bruttoproduktion abzüglich der Atmung der Pflanzen',
      'Neu gebildete Körpermasse der Konsumenten',
      'Gesamte Masse der Lebewesen je Fläche zu einem Zeitpunkt',
    ],
    'Gesamte Wärmeabgabe eines Ökosystems an die Atmosphäre in einem Jahr',
    'Produktion ist eine Rate, Biomasse ein Bestand. Beide Größen sind nicht gleichzusetzen, weil schnelle Umsätze mit kleinem Bestand möglich sind.',
    'Die Größen werden in kJ oder g Kohlenstoff je m² und Jahr angegeben. So lassen sich unterschiedliche Ökosysteme miteinander vergleichen.',
  ),
  ef.mc(
    'umgekehrte-pyramide',
    'Im offenen Meer ist die Biomasse des Phytoplanktons oft kleiner als die des Zooplanktons, das es frisst. Wie lässt sich das erklären?',
    'Das Phytoplankton vermehrt sich sehr schnell und wird rasch umgesetzt, der Energiefluss bleibt aber größer.',
    [
      'Das Phytoplankton wächst kaum und wird stattdessen von den Fischen in der Tiefe laufend ersetzt.',
      'Das Zooplankton erzeugt selbst organische Stoffe, weil es wie Pflanzen Fotosynthese betreibt.',
      'Die Energie nimmt entlang der Kette zu, weil Konsumenten Wärme aus dem Wasser speichern.',
    ],
    'Die Biomassepyramide gibt den Bestand zu einem Zeitpunkt wieder, die Energiepyramide den Fluss über ein Jahr. Beide können sich unterscheiden.',
    'Die Energiepyramide ist dagegen immer nach oben verjüngt. Der Grund ist die Energieverluste, die bei jedem Übergang auftreten.',
  ),
  ef.mc(
    'stufenzahl',
    'Nahrungsketten haben meist nur vier bis fünf Glieder. Warum?',
    'Bei jedem Übergang geht der größte Teil der Energie verloren, sodass für höhere Stufen kaum noch Energie bleibt.',
    [
      'Die Enden der Nahrungsketten werden von den Tieren aus Platzmangel nicht besiedelt.',
      'Räuber vermehren sich in langen Ketten so stark, dass die Beute vollständig ausstirbt.',
      'Pflanzen liefern nur für wenige Tierarten verdauliche Stoffe und sind für weitere ungeeignet.',
    ],
    'Zu jeder Stufe wird nur ein kleiner Teil der Energie als Körpermasse gebunden. Auf der obersten Stufe reicht die verbleibende Energie nicht mehr für eine stabile Population.',
    'Ausnahmen sind etwa Ökosysteme im Meer mit sehr produktiven Basen und effizienter Nutzung. Dort sind auch längere Ketten möglich.',
  ),
  ef.multi(
    'pyramiden',
    'Welche Aussagen zu ökologischen Pyramiden sind richtig?',
    [
      'Die Energiepyramide verjüngt sich in jedem Ökosystem nach oben',
      'Die Biomassepyramide kann in Gewässern umgekehrt sein',
      'Die Zahlenpyramide kann bei einem Baum mit vielen Insekten umgekehrt sein',
    ],
    [
      'Die Energiepyramide kann in einem Ökosystem umgekehrt sein',
      'Die Zahlenpyramide ist bei allen Nahrungsketten spitz',
      'Biomasse und Energie nehmen von Stufe zu Stufe immer um denselben Wert ab',
    ],
    'Zahl, Biomasse und Energie sind unterschiedliche Größen, die sich je nach Ökosystem unterschiedlich verhalten. Nur die Energie unterliegt strengen physikalischen Grenzen.',
    'Auf einem Baum leben Tausende Tiere von nur einem Produzenten. Trotzdem nimmt die nutzbare Energie auch dort nach oben ab.',
  ),
  ef.cause(
    'effizienz-unterschiede',
    'Warum unterscheiden sich die Effizienzen? Ordne jeder Eigenschaft die passende Wirkung zu. Eine Wirkung bleibt übrig.',
    [
      ['Gleichwarme Tiere halten ihre Körpertemperatur konstant', 'Ein großer Teil der Nahrungsenergie wird veratmet, die Nettoproduktion ist gering'],
      ['Pflanzliche Nahrung enthält viel Zellulose', 'Ein großer Teil wird unverdaut ausgeschieden'],
      ['Phytoplankton lebt nur wenige Tage', 'Der Umsatz ist hoch, eine kleine Biomasse trägt viele Konsumenten'],
    ],
    ['Wechselwarme Tiere müssen ihre Körpertemperatur durch viel Nahrung konstant halten'],
    'Die Effizienz hängt davon ab, wie viel der aufgenommenen Energie verdaut und wie viel für den Betrieb des Körpers verbraucht wird. Das unterscheidet Tiergruppen deutlich.',
    'Wechselwarme Tiere wie Fische oder Insekten bauen oft mehr Körpermasse je aufgenommener Energie auf als Vögel und Säugetiere. Sie benötigen weniger Energie für Wärme.',
  ),
  ef.cloze(
    'energie-cloze',
    'Ergänze die Aussagen zum Energiefluss.',
    'Der Energiefluss beginnt mit der Strahlungsenergie der ___. Am Ende wird die Energie als ___ an die Umgebung abgegeben.',
    [['Sonne'], ['Wärme', 'Wärmeenergie']],
    'Pflanzen wandeln Lichtenergie in chemische Energie um. Beim Stoffwechsel der Organismen wird sie schrittweise in Wärme überführt.',
    'Auf ihrem Weg wird Energie nicht vernichtet, sondern in eine nicht mehr nutzbare Form umgewandelt. Das ist ein Ausdruck des 2. Hauptsatzes der Thermodynamik.',
  ),
  ef.text(
    'destruenten',
    'Organismen, die tote organische Substanz abbauen und Mineralstoffe freisetzen, heißen ____.',
    ['Destruenten', 'Zersetzer', 'Reduzenten', 'Destruent'],
    'Destruenten',
    'Zu ihnen gehören Bakterien und Pilze, aber auch viele Kleintiere im Boden. Sie schließen den Stoffkreislauf.',
    'Ohne ihre Arbeit würden tote Pflanzen und Tiere die Nährstoffe dauerhaft binden. Die Pflanzen fänden dann kaum noch Mineralstoffe zum Wachstum.',
  ),
)

// ═══ lb3 Nachhaltige Nutzung von Ressourcen ═══════════════════════════════════════

const nu = bank('ergC2', 'nutz', 'Wikipedia: Nachhaltigkeit', 'https://de.wikipedia.org/wiki/Nachhaltigkeit')

const fangErtrag = (x: number): number => 100 * 4 * (x / 100) * (1 - x / 100)

const NACHHALTIGE_NUTZUNG = gen(
  nu.calc(
    'msy',
    'Ein Fischbestand wächst logistisch mit r = 0,4 je Jahr und der Kapazität K = 1000 t. Der Zuwachs beträgt r · N · (1 − N : K). Wie groß ist der höchste dauerhaft entnehmbare Ertrag (bei N = 500 t)?',
    100,
    't/Jahr',
    '0,4 · 500 · (1 − 0,5) = 100',
    'Der Zuwachs ist bei halber Kapazität am größten. Ihn kann man ohne Rückgang des Bestandes entnehmen.',
    'Dieser Wert wird als maximaler Dauerertrag bezeichnet. In der Praxis befischt man meist vorsichtiger, weil Bestandsgrößen nur ungenau bekannt sind.',
  ),
  nu.calc(
    'holzeinschlag',
    'Ein Wald umfasst 200 ha, der jährliche Holzzuwachs beträgt in dieser Aufgabe 8 m³ je Hektar. Wie viel m³ dürfen im Jahr höchstens genutzt werden, wenn die Nutzung nachhaltig sein soll?',
    1600,
    'm³/Jahr',
    '200 · 8 = 1600',
    'Nachhaltig wird so viel entnommen, wie jährlich nachwächst.',
    'Das Prinzip stammt aus der sächsischen Forstwirtschaft des frühen 18. Jahrhunderts. Es hat den Begriff Nachhaltigkeit geprägt.',
  ),
  nu.calc(
    'umtriebszeit',
    'Ein Betrieb hat 120 ha Fichtenwald, die Bäume werden nach 80 Jahren geerntet. Jedes Jahr wird gleich viel Fläche abgeerntet und wieder aufgeforstet. Wie viel ha werden jährlich geerntet?',
    1.5,
    'ha/Jahr',
    '120 : 80 = 1,5',
    'Bei gleichmäßiger Verteilung wird die Fläche durch die Zahl der Jahre bis zur Ernte geteilt.',
    'So steht jedes Jahr ein gleich großer Anteil zur Ernte an. Das Modell vereinfacht die Wirklichkeit, die von Stürmen, Käfern und Preisen beeinflusst wird.',
  ),
  nu.calc(
    'fangquote',
    'Ein Fischbestand umfasst 50 000 t und wächst jährlich netto um 12 %. Wie hoch darf die jährliche Fangmenge höchstens sein, damit der Bestand erhalten bleibt?',
    6000,
    't',
    '50 000 · 0,12 = 6000',
    'Nachhaltig ist die Entnahme des jährlichen Zuwachses.',
    'In der Praxis wird eine Sicherheitsspanne eingeplant. Fangquoten legt in der EU der Rat auf Grundlage wissenschaftlicher Gutachten fest.',
  ),
  nu.calc(
    'ueberfischung',
    'Die nachhaltige Fangmenge eines Bestandes beträgt 6000 t je Jahr. Tatsächlich werden 9000 t gefangen. Um wie viel Prozent wird die nachhaltige Menge überschritten?',
    50,
    '%',
    '(9000 − 6000) : 6000 = 0,5 = 50 %',
    'Die Differenz wird auf den nachhaltigen Wert bezogen.',
    'Dauerhafte Überschreitung verringert den Laichbestand. Das senkt die künftige Nachwuchsmenge und kann zum Zusammenbruch führen.',
  ),
  nu.curve(
    'befischung',
    'Mit zunehmender Befischung steigt der Fang zunächst, der Bestand sinkt aber. Ab einer bestimmten Intensität geht der Fang wieder zurück, weil zu wenige Fische nachwachsen.',
    {
      question:
        'Ein Fischbestand wird mit unterschiedlicher Intensität befischt. Ohne Befischung gibt es keinen Fang. Bei mittlerer Intensität (50 %) ist der Fang mit 100 t je Jahr am größten, bei sehr starker Befischung (100 %) ist der Bestand zusammengebrochen und der Fang null. Zeichne den Fang in Abhängigkeit von der Befischungsintensität.',
      xAxis: { min: 0, max: 100, step: 20, label: 'Befischung in %' },
      yAxis: { min: 0, max: 100, step: 20, label: 'Fang in t/Jahr' },
      target: { type: 'samples', points: samples(fangErtrag, 0, 100, 50) },
      tolerance: { abs: 14 },
      xTolerance: 0.05,
      features: [
        { type: 'maximum', x: 50, tol: 14 },
        { type: 'extremaCount', kind: 'max', count: 1 },
      ],
      solution: 'Glockenförmige Kurve von null über ein Maximum von 100 t bei 50 % zurück auf null bei 100 %.',
      explanation: 'Höhere Intensität bringt nicht immer höheren Ertrag. Wird der Bestand zu stark verkleinert, wächst zu wenig nach.',
    },
  ),
  nu.sort(
    'management',
    'Bringe die Schritte eines Managements für die nachhaltige Nutzung eines Fischbestandes in eine sinnvolle Reihenfolge.',
    [
      'Bestand und Zuwachs erfassen',
      'Schutz- und Nutzungsziele festlegen',
      'Fangquoten und Schonzeiten beschließen',
      'Fänge und Bestand überwachen',
      'Maßnahmen bei Bedarf anpassen',
    ],
    'Ein Management beginnt mit einer Bestandsaufnahme und endet nicht mit der Umsetzung. Die Kontrolle des Erfolges führt zu einer Anpassung der Maßnahmen.',
    'Das Vorgehen wird als adaptives Management bezeichnet. Es berücksichtigt, dass Bestände nur unvollständig bekannt sind und sich verändern.',
  ),
  nu.classify(
    'saeulen',
    'Zu welcher Dimension der Nachhaltigkeit gehört das Ziel? Ordne zu.',
    ['Ökologisch', 'Ökonomisch', 'Sozial'],
    [
      ['Erhalt der Bodenfruchtbarkeit', 0],
      ['Schutz des Grundwassers', 0],
      ['Wirtschaftlich tragfähige Erträge', 1],
      ['Konkurrenzfähige Preise für Erzeugnisse', 1],
      ['Faire Löhne und Arbeitsbedingungen', 2],
      ['Teilhabe der örtlichen Bevölkerung', 2],
    ],
    'Nachhaltigkeit verbindet Umwelt, Wirtschaft und Gesellschaft. Eine Maßnahme ist erst dann nachhaltig, wenn sie in allen drei Bereichen langfristig besteht.',
    'Zielkonflikte zwischen den Bereichen sind häufig. Sie werden in Planungen abgewogen und politisch entschieden.',
  ),
  nu.match(
    'siegel',
    'Ordne den Begriffen die richtige Erklärung zu. Eine Erklärung passt zu keinem Begriff.',
    ['FSC-Siegel', 'MSC-Siegel', 'EU-Bio-Logo', 'Plenterwald'],
    [
      'Kennzeichnet Holz aus verantwortungsvoll bewirtschafteten Wäldern',
      'Kennzeichnet Fisch aus nachhaltiger Fischerei',
      'Kennzeichnet Lebensmittel aus ökologischem Landbau',
      'Ungleichaltriger Wald, in dem einzelne Bäume genutzt werden',
    ],
    'Wald, in dem alle Bäume einer Fläche auf einmal geerntet werden',
    'Siegel helfen Verbrauchern, nachhaltige Produkte zu erkennen. Der Plenterwald ist eine Bewirtschaftungsform, die den Waldboden dauerhaft bedeckt hält.',
    'Siegel beruhen auf Standards, deren Einhaltung kontrolliert wird. Ihre Wirksamkeit wird in Studien unterschiedlich bewertet.',
  ),
  nu.mc(
    'carlowitz',
    'Hans Carl von Carlowitz forderte 1713 in Freiberg in Sachsen eine „nachhaltende Nutzung“ der Wälder. Welche Idee steht dahinter?',
    'Es soll nicht mehr Holz geschlagen werden, als im gleichen Zeitraum nachwächst.',
    [
      'Es soll nur Holz genutzt werden, das in staatlichen Wäldern ohne Pflegeaufwand heranwächst.',
      'Es soll ein Teil der Wälder dauerhaft abgeholzt werden, um Weideland für das Vieh zu gewinnen.',
      'Es soll Holz überwiegend aus fernen Ländern bezogen werden, um die heimischen Bestände zu schonen.',
    ],
    'Anlass war die Holznot im sächsischen Bergbau, der große Mengen Holz brauchte. Vorausschauende Bewirtschaftung sollte den Rohstoff sichern.',
    'Das Werk „Sylvicultura oeconomica“ gilt als erste ausführliche Darstellung des Prinzips. Heute ist der Begriff in der Umwelt- und Entwicklungspolitik verbreitet.',
  ),
  nu.mc(
    'waldumbau',
    'In Sachsen werden reine Fichtenbestände zunehmend zu Mischwäldern umgebaut. Welcher Grund ist zutreffend?',
    'Mischwälder sind weniger anfällig gegen Sturm, Trockenheit und Borkenkäfer, weil sich die Risiken auf mehrere Baumarten verteilen.',
    [
      'Mischwälder wachsen immer schneller als Fichten und liefern dadurch jedes Jahr einen höheren Holzertrag.',
      'Mischwälder benötigen keinen Boden mit Humus, weil die Baumarten sich gegenseitig mit Nährstoffen versorgen.',
      'Mischwälder sind für Insekten ungeeignet, weshalb Schädlinge dort nie auftreten können.',
    ],
    'Eine einzelne Baumart bietet Schädlingen und Wetterextremen eine breite Angriffsfläche. Mehrere Arten mit unterschiedlichen Ansprüchen verringern das Risiko eines Totalausfalls.',
    'Der Umbau braucht Jahrzehnte und erfolgt oft durch Pflanzung standortgerechter Laubbäume. Er dient der Stabilität und der Artenvielfalt.',
  ),
  nu.cause(
    'massnahmen',
    'Welche Wirkung hat die Maßnahme für die nachhaltige Nutzung? Ordne jeder Maßnahme die passende Wirkung zu. Eine Wirkung bleibt übrig.',
    [
      ['Fangquoten und Schonzeiten', 'Die Fische können sich vor dem Fang fortpflanzen, der Bestand bleibt stabil'],
      ['Umbau zu Mischwäldern', 'Die Risiken von Sturm und Schädlingen verteilen sich auf mehrere Baumarten'],
      ['Zwischenfrüchte und Gründüngung auf Äckern', 'Der Humusgehalt steigt und der Boden ist vor Erosion geschützt'],
    ],
    ['Die Entnahme übersteigt den Zuwachs, damit der Gewinn kurzfristig steigt'],
    'Nachhaltige Maßnahmen verbessern langfristig die Grundlagen der Nutzung. Kurzfristiger Mehrertrag entsteht dabei häufig erst später.',
    'Ihre Wirkung lässt sich messen, etwa über Bestandszahlen, Humusgehalte oder Holzvorräte. Diese Kennzahlen sind Grundlage für Förderprogramme.',
  ),
  nu.multi(
    'agrar-praxis',
    'Welche Maßnahmen tragen zu einer nachhaltigen Bodennutzung bei?',
    [
      'Zwischenfruchtanbau im Winter',
      'Reduzierte Bodenbearbeitung',
      'Hecken und Randstreifen an Feldern',
    ],
    [
      'Dauerhaft unbewachsener Boden im Winter',
      'Stickstoffdüngung oberhalb des Pflanzenbedarfs',
      'Entfernen aller Feldraine zur Flächenvergrößerung',
    ],
    'Bedeckter Boden verliert weniger Nährstoffe und Humus. Strukturreiche Randbereiche mindern Erosion und fördern Nützlinge.',
    'Nachhaltige Nutzung zielt darauf, die Bodenfruchtbarkeit dauerhaft zu erhalten. Sie wird in Bewirtschaftungsplänen berücksichtigt.',
  ),
  nu.text(
    'nachhaltigkeit',
    'Nicht mehr Holz zu schlagen, als nachwächst, ist das ursprüngliche Prinzip der ____.',
    ['Nachhaltigkeit', 'nachhaltigen Nutzung', 'Nachhaltigen Forstwirtschaft'],
    'Nachhaltigkeit',
    'Das Prinzip beschreibt eine Nutzung, die die Grundlage für künftige Generationen erhält. Es wurde später auf Fischerei, Landwirtschaft und Wirtschaft insgesamt übertragen.',
    'Der Begriff wurde 1987 im Brundtland-Bericht neu gefasst und prägte die Konferenz von Rio 1992. Heute dient er als Leitbild der Umweltpolitik.',
  ),
  nu.mc(
    'maschenweite',
    'Fischer müssen eine Mindestmaschenweite für Netze einhalten. Warum dient das einer nachhaltigen Fischerei?',
    'Jungfische können durch die Maschen entkommen und sich später fortpflanzen, dadurch bleibt der Bestand erhalten.',
    [
      'Größere Maschen halten das Wasser besser im Netz und lassen die Fische länger frisch bleiben.',
      'Größere Maschen fangen vor allem Raubfische, wodurch die Zahl der Beutefische sicher sinkt.',
      'Größere Maschen verringern den Fang in der Anzahl nur kurzfristig, auf Dauer ändert sich nichts.',
    ],
    'Wer Fische fängt, bevor sie sich fortpflanzen können, entnimmt dem Bestand den Nachwuchs. Selektive Fangmethoden schützen die jungen Jahrgänge.',
    'Ähnliche Regeln gelten für Mindestmaße und Schonzeiten. Sie sind Teil des Fischereimanagements.',
  ),
)

// ═══ lb3 Klimawandel und Ökosysteme ═══════════════════════════════════════════════

const kl = bank('ergC2', 'klima', 'Wikipedia: Treibhauseffekt', 'https://de.wikipedia.org/wiki/Treibhauseffekt')

const co2Reihe: Array<[number, number]> = [
  [1960, 317],
  [1975, 331],
  [1990, 354],
  [2005, 380],
  [2020, 414],
]

const KLIMAWANDEL = gen(
  kl.curve(
    'co2-anstieg',
    'Seit 1958 wird der CO₂-Gehalt der Luft am Mauna Loa auf Hawaii gemessen. Die Messreihe zeigt, dass der Gehalt stetig und zunehmend schneller ansteigt.',
    {
      question:
        'Zeichne den CO₂-Gehalt der Luft von 1960 bis 2020 anhand dieser Jahresmittel in dieser Aufgabe: 1960 etwa 317 ppm, 1990 etwa 354 ppm, 2020 etwa 414 ppm.',
      xAxis: { min: 1960, max: 2020, step: 10, label: 'Jahr' },
      yAxis: { min: 300, max: 420, step: 20, label: 'CO₂ in ppm' },
      target: { type: 'samples', points: co2Reihe },
      tolerance: { abs: 14 },
      xTolerance: 0.04,
      features: [
        { type: 'monotonic', dir: 'increasing', from: 1960, to: 2020 },
        { type: 'passesThrough', x: 1990, y: 354, tolX: 4, tolY: 14 },
      ],
      solution: 'Ansteigende Kurve von etwa 317 ppm (1960) über 354 ppm (1990) auf etwa 414 ppm (2020), im Mittel zunehmend steiler.',
      explanation: 'Die Emissionen aus Verbrennung fossiler Stoffe und Landnutzung übersteigen die Aufnahme durch Ozean und Vegetation.',
    },
  ),
  kl.calc(
    'strahlung',
    'Im globalen Mittel treffen in dieser Aufgabe 340 W/m² Sonnenstrahlung auf die Erde. Davon werden 30 % reflektiert (Albedo 0,3). Wie viel W/m² werden von Erde und Atmosphäre aufgenommen?',
    238,
    'W/m²',
    '340 · (1 − 0,3) = 238',
    'Von der einfallenden Strahlung bleibt der nicht reflektierte Anteil übrig.',
    'Die Erde gibt im Mittel ebenso viel Strahlung wieder ab, wie sie aufnimmt. Ändert sich eine der Größen, verschiebt sich die Temperatur.',
  ),
  kl.calc(
    'co2-zunahme',
    'Der CO₂-Gehalt der Luft lag vor der Industrialisierung bei etwa 280 ppm und beträgt heute etwa 420 ppm. Um wie viel Prozent ist er gestiegen?',
    50,
    '%',
    '(420 − 280) : 280 = 0,5 = 50 %',
    'Die Zunahme wird auf den vorindustriellen Wert bezogen.',
    'Die Zunahme ist größer als alle natürlichen Schwankungen der letzten Hunderttausende von Jahren. Das belegen Eisbohrkerne.',
  ),
  kl.calc(
    'phaenologie',
    'In einer Langzeitstudie verschiebt sich der Blühbeginn einer Pflanzenart in dieser Aufgabe um 3 Tage je Jahrzehnt nach vorn. Um wie viele Tage ist er nach 40 Jahren früher?',
    12,
    'Tage',
    '40 Jahre = 4 Jahrzehnte; 4 · 3 = 12',
    'Die Verschiebung je Jahrzehnt wird mit der Zahl der Jahrzehnte multipliziert.',
    'Solche phänologischen Daten sind Indikatoren für den Klimawandel. In Deutschland werden sie vom Deutschen Wetterdienst gesammelt.',
  ),
  kl.calc(
    'hoehenstufen',
    'Die Temperatur nimmt in dieser Aufgabe um 0,6 °C je 100 m Höhe ab. Bei einer Erwärmung um 1,8 °C verschieben sich Lebensräume ungefähr um wie viele Höhenmeter nach oben?',
    300,
    'm',
    '1,8 : 0,6 = 3; 3 · 100 m = 300 m',
    'Man rechnet aus, wie viele Höhenstufen von 100 m der Erwärmung entsprechen.',
    'Arten kalter Lagen finden nahe dem Gipfel keinen Ausweichraum mehr. Dieser Effekt wird als „Rolltreppeneffekt“ bezeichnet.',
  ),
  kl.match(
    'treibhausgase',
    'Ordne den Treibhausgasen eine wichtige Quelle zu. Eine Quelle passt zu keinem Gas.',
    ['CO₂', 'CH₄', 'N₂O', 'FCKW'],
    [
      'Verbrennung von Kohle, Erdöl und Erdgas',
      'Reisanbau und Verdauung der Wiederkäuer',
      'Stickstoffdüngung der Böden',
      'Kältemittel und Treibgase in früheren Produkten',
    ],
    'Atmung der Pflanzen im Licht, bei der aus Sauerstoff Wasserdampf entsteht',
    'Die Gase unterscheiden sich in ihrer Wirkung je Molekül und in ihrer Verweilzeit. Obwohl Methan und Lachgas seltener vorkommen als CO₂, erwärmen sie je Molekül stärker.',
    'Die Konzentration von FCKW ist durch das Montrealer Protokoll gesunken. Es zeigt, dass internationale Abkommen erfolgreich sein können.',
  ),
  kl.cause(
    'folgen',
    'Welche Folge hat die Erwärmung? Ordne jeder Veränderung die passende Folge zu. Eine Folge bleibt übrig.',
    [
      ['Eis auf Land und Meer schmilzt', 'Dunkle Flächen nehmen mehr Strahlung auf, die Erwärmung verstärkt sich'],
      ['Permafrostböden tauen auf', 'Gespeicherter Kohlenstoff wird als CO₂ und CH₄ frei'],
      ['Das Meer nimmt mehr CO₂ auf', 'Der pH-Wert sinkt, Kalkschalen werden schwerer gebildet'],
    ],
    ['Die Meere speichern dauerhaft mehr Wärme und werden kälter'],
    'Viele Folgen sind selbst Ursachen weiterer Veränderungen. Solche Rückkopplungen können eine Entwicklung verstärken oder abschwächen.',
    'Die Versauerung der Meere betrifft Korallen, Muscheln und Plankton mit Kalkschalen. Sie ist ein Beispiel für Wirkungen des CO₂ unabhängig von der Temperatur.',
  ),
  kl.classify(
    'rueckkopplung',
    'Wirkt die Rückkopplung verstärkend (positiv) oder abschwächend (negativ) auf die Erwärmung? Ordne zu.',
    ['Positive Rückkopplung', 'Negative Rückkopplung'],
    [
      ['Abnahme der Eisfläche vermindert die Albedo', 0],
      ['Auftauender Permafrost setzt Methan frei', 0],
      ['Wärmeres Meerwasser löst weniger CO₂', 0],
      ['Eine wärmere Erdoberfläche strahlt mehr Wärme ab', 1],
      ['Höheres CO₂-Angebot kann das Pflanzenwachstum fördern', 1],
    ],
    'Eine positive Rückkopplung verstärkt eine Veränderung, eine negative wirkt ihr entgegen. Das Klimasystem enthält beide Typen.',
    'Die positiven Rückkopplungen können Kippelemente auslösen. Kippelemente sind Systeme, die ab einer Schwelle in einen anderen Zustand übergehen.',
  ),
  kl.multi(
    'beobachtungen',
    'Welche Beobachtungen in Mitteleuropa passen zu einer Erwärmung?',
    [
      'Zugvögel kehren früher aus den Winterquartieren zurück',
      'Südliche Insektenarten breiten sich nach Norden aus',
      'Die Vegetationsperiode beginnt früher',
    ],
    [
      'Nordische Arten dringen in tiefere Lagen vor',
      'Der Blühbeginn der Obstbäume verschiebt sich auf einen späteren Zeitpunkt',
      'Gebirgspflanzen verschieben ihr Areal in niedrigere Lagen',
    ],
    'Viele Arten reagieren auf Temperatur und Tageslänge. Wärmere Bedingungen begünstigen frühere Aktivität und Ausbreitung wärmeliebender Arten.',
    'Die Veränderungen werden von Citizen-Science-Projekten und Langzeitmessungen erfasst. Sie liefern wichtige Hinweise auf die Anpassungsfähigkeit der Arten.',
  ),
  kl.mc(
    'entkopplung',
    'Der Trauerschnäpper zieht im Frühjahr aus Afrika zurück und brütet in Mitteleuropa. Durch mildere Frühjahre erscheinen die Raupen, mit denen er die Jungen füttert, früher. Welche Folge ist wahrscheinlich?',
    'Die Jungvögel schlüpfen, wenn das Raupenmaximum schon vorbei ist, und finden weniger Futter.',
    [
      'Die Jungvögel finden mehr Futter, weil die Raupen länger zur Verfügung stehen und gleichzeitig mit dem Schlupf auftreten.',
      'Die Vögel stellen ihre Ernährung auf Samen um, weil Raupen im Frühjahr grundsätzlich fehlen.',
      'Die Vögel ziehen dadurch später aus Afrika los, weil die Raupen früher da sind und besser zu finden sind.',
    ],
    'Zugvögel orientieren sich im Winterquartier an der Tageslänge, nicht an der Temperatur in Mitteleuropa. Sie können ihre Ankunft deshalb nicht beliebig vorverlegen.',
    'Solche Fehlanpassungen nennt man phänologische Entkopplung. Sie sind ein Beispiel dafür, dass Klimawandel Beziehungen zwischen Arten stört.',
  ),
  kl.mc(
    'korallenbleiche',
    'Bei anhaltend erhöhter Wassertemperatur bleichen Korallen aus. Wie kommt es dazu?',
    'Die Korallen stoßen die symbiontischen Algen ab, die ihnen Farbe und einen Großteil der Energie liefern.',
    [
      'Die Korallen bilden vermehrt Pigmente, die das Licht reflektieren und die Farbe aufhellen.',
      'Die Korallen nehmen zu viel Kalk auf, der die farbigen Zellen vollständig überdeckt.',
      'Die Korallen wachsen so schnell, dass ihr Gewebe verdünnt wird und durchsichtig erscheint.',
    ],
    'Riffbildende Korallen leben in enger Gemeinschaft mit einzelligen Algen in ihrem Gewebe. Die Algen liefern Zucker aus der Fotosynthese und färben die Tiere.',
    'Kehrt die Wassertemperatur nicht rasch zurück, verhungern die Korallen und das Riff stirbt. Mit dem Riff verschwinden zahlreiche Lebensräume.',
  ),
  kl.sort(
    'treibhauseffekt',
    'Bringe die Vorgänge des natürlichen Treibhauseffektes in die richtige Reihenfolge.',
    [
      'Kurzwellige Sonnenstrahlung durchdringt die Atmosphäre',
      'Die Erdoberfläche erwärmt sich und gibt langwellige Wärmestrahlung ab',
      'Treibhausgase absorbieren einen Teil der Wärmestrahlung',
      'Sie strahlen Wärme auch zur Erdoberfläche zurück',
      'Die untere Atmosphäre ist wärmer als ohne Treibhausgase',
    ],
    'Die Atmosphäre ist für Sonnenlicht weitgehend durchlässig. Für die Wärmestrahlung der Erde wirken Treibhausgase dagegen wie eine Sperre.',
    'Ohne den natürlichen Effekt läge die mittlere Temperatur der Erde bei etwa −18 °C statt bei etwa 15 °C. Problematisch ist die vom Menschen verstärkte Wirkung.',
  ),
  kl.cloze(
    'treibhaus-cloze',
    'Ergänze die Aussage zum Treibhauseffekt.',
    'Treibhausgase lassen die ___ Strahlung der Sonne weitgehend durch, absorbieren aber die von der Erde abgegebene ___ Strahlung.',
    [['kurzwellige', 'sichtbare', 'energiereiche'], ['langwellige', 'infrarote', 'Wärme', 'Infrarot']],
    'Die Strahlung der Sonne hat überwiegend kürzere Wellenlängen als die Strahlung der Erde. Moleküle wie CO₂ oder CH₄ nehmen vor allem die längeren Wellen auf.',
    'Dieser Unterschied ist die Grundlage für den Effekt. Die absorbierte Energie wird in alle Richtungen wieder abgegeben.',
  ),
  kl.text(
    'albedo',
    'Das Rückstrahlvermögen einer Oberfläche für Sonnenlicht nennt man ____.',
    ['Albedo', 'Albedowert'],
    'Albedo',
    'Frischer Schnee reflektiert den größten Teil des Lichts, dunkle Wälder und Meere nehmen es überwiegend auf. Der Wert liegt zwischen 0 und 1.',
    'Schmilzt Eis, sinkt dieser Wert regional deutlich. Das verstärkt die Erwärmung und ist ein Beispiel für eine positive Rückkopplung.',
  ),
  kl.food(
    'arktis-kette',
    'Im arktischen Meer sind viele Tiere an das Meereis gebunden. Es dient als Lebensraum für Algen und als Jagdplattform.',
    {
      question: 'Zeichne die Nahrungskette im arktischen Meer, die auf Eisalgen aufbaut.',
      variant: 'chain',
      nodes: [
        { id: 'alge', label: 'Eisalgen' },
        { id: 'krebs', label: 'Ruderfußkrebse' },
        { id: 'dorsch', label: 'Polardorsch' },
        { id: 'robbe', label: 'Ringelrobbe' },
        { id: 'baer', label: 'Eisbär' },
      ],
      solution: 'Eisalgen → Ruderfußkrebse → Polardorsch → Ringelrobbe → Eisbär',
      explanation: 'Die Krebse weiden die Algen ab, der Dorsch frisst die Krebse. Die Ringelrobbe jagt Fische, der Eisbär jagt Robben.',
    },
  ),
  kl.mc(
    'meeresspiegel',
    'Der Meeresspiegel steigt nicht nur durch schmelzendes Landeis. Welche weitere Ursache trägt wesentlich dazu bei?',
    'Wärmeres Meerwasser dehnt sich aus und nimmt dadurch ein größeres Volumen ein.',
    [
      'Wärmeres Meerwasser verdunstet nicht mehr, sodass die Niederschläge ausbleiben und das Meer anwächst.',
      'Schwimmendes Meereis schmilzt und erhöht dadurch den Wasserstand stark gegenüber der Menge, die es verdrängt hat.',
      'Wärmeres Meerwasser nimmt mehr Salz aus den Böden auf und wird dadurch deutlich schwerer.',
    ],
    'Flüssigkeiten dehnen sich bei Erwärmung aus. Da die Ozeane sehr tief sind, ergibt schon eine kleine Dehnung einen messbaren Anstieg.',
    'Schmelzendes Meereis erhöht den Pegel kaum, weil es bereits Wasser verdrängt. Landeis in Grönland und der Antarktis dagegen vergrößert die Wassermenge der Meere.',
  ),
)

// ═══ lb3 Naturschutzstrategien ════════════════════════════════════════════════════

const ns = bank('ergC2', 'nstrat', 'Wikipedia: Naturschutz', 'https://de.wikipedia.org/wiki/Naturschutz')

const artenAreal = (a: number): number => 10 * Math.pow(a, 0.25)

const NATURSCHUTZSTRATEGIEN = gen(
  ns.classify(
    'in-ex-situ',
    'Gehört die Maßnahme zum Schutz in der Natur (in situ) oder außerhalb des natürlichen Lebensraums (ex situ)? Ordne zu.',
    ['In situ', 'Ex situ'],
    [
      ['Einrichtung eines Nationalparks', 0],
      ['Anlage eines Biotopverbunds', 0],
      ['Zuchtprogramm in einem Zoo', 1],
      ['Saatgutbank für seltene Wildpflanzen', 1],
      ['Erhaltungskultur in einem Botanischen Garten', 1],
    ],
    'In-situ-Schutz erhält Arten mit ihrem Lebensraum und den Beziehungen zu anderen Arten. Ex-situ-Schutz sichert Bestände, wenn der natürliche Lebensraum gefährdet ist.',
    'Beide Wege ergänzen sich. Ex-situ-Bestände dienen häufig als Reserve für spätere Wiederansiedlungen.',
  ),
  ns.calc(
    'art-areal',
    'Die Artenzahl S wächst mit der Fläche A nach S = c · A^z. In dieser Aufgabe gilt z = 0,25. Die Fläche wird auf das 16-Fache vergrößert. Um welchen Faktor wächst die Artenzahl?',
    2,
    'Faktor',
    '16^0,25 = 2',
    'Die vierte Wurzel aus 16 ist 2, weil 2⁴ = 16.',
    'Die Beziehung wurde zuerst für Inseln beschrieben und gilt auch für Schutzgebiete. Sie zeigt, dass kleine Flächen nur wenige Arten tragen.',
  ),
  ns.calc(
    'habitatverlust',
    'Für eine Inselgruppe gilt S = c · A^0,25. Die Waldfläche schrumpft auf 1/16 der ursprünglichen Fläche. Wie viel Prozent der ursprünglichen Artenzahl bleiben nach dieser Beziehung zunächst erhalten?',
    50,
    '%',
    '(1/16)^0,25 = 1/2 = 50 %',
    'Der Faktor für die Artenzahl ist die vierte Wurzel aus dem Flächenverhältnis.',
    'Die Beziehung sagt eine zeitverzögerte Abnahme voraus. Man spricht vom Aussterbeschuld, weil viele Arten erst nach Jahrzehnten verschwinden.',
  ),
  ns.curve(
    'art-areal-kurve',
    'Die Arten-Areal-Kurve steigt anfangs steil und flacht dann ab. Eine Verdopplung der Fläche bringt immer weniger neue Arten.',
    {
      question:
        'Für Inseln gilt in dieser Aufgabe S = 10 · A^0,25. Eine Insel mit 1 km² trägt etwa 10 Arten, eine mit 16 km² etwa 20 Arten, eine mit 81 km² etwa 30 Arten. Zeichne die Artenzahl in Abhängigkeit von der Fläche bis 250 km².',
      xAxis: { min: 0, max: 250, step: 50, label: 'Fläche in km²' },
      yAxis: { min: 0, max: 40, step: 10, label: 'Zahl der Arten' },
      target: { type: 'samples', points: samples(artenAreal, 0, 250, 125) },
      tolerance: { abs: 4 },
      xTolerance: 0.04,
      features: [
        { type: 'monotonic', dir: 'increasing', from: 0, to: 250 },
        { type: 'passesThrough', x: 81, y: 30, tolX: 14, tolY: 4 },
      ],
      solution: 'Ansteigende, nach rechts flacher werdende Kurve von etwa 10 Arten (1 km²) über 20 (16 km²) und 30 (81 km²) auf etwa 40 (256 km²).',
      explanation: 'Größere Flächen bieten mehr Lebensräume und größere Populationen, die weniger leicht aussterben. Der Gewinn je zusätzlicher Fläche nimmt jedoch ab.',
    },
  ),
  ns.calc(
    'effektive-groesse',
    'Die genetisch wirksame Populationsgröße ist Nₑ = 4 · Nm · Nf : (Nm + Nf). Eine Population hat 10 Männchen und 40 Weibchen. Wie groß ist Nₑ?',
    32,
    'Tiere',
    '4 · 10 · 40 : 50 = 1600 : 50 = 32',
    'Man setzt die Zahlen von Männchen und Weibchen in die Formel ein.',
    'Ein ungleiches Geschlechterverhältnis verringert die genetisch wirksame Größe. Die Population verhält sich genetisch wie eine kleinere Gruppe mit ausgeglichenem Verhältnis.',
  ),
  ns.match(
    'konzepte',
    'Ordne den Begriffen aus dem Naturschutz ihre Bedeutung zu. Eine Bedeutung passt zu keinem Begriff.',
    ['Biotopverbund', 'Flaggschiffart', 'Schirmart', 'Pufferzone'],
    [
      'Lebensräume werden über Trittsteine und Korridore verbunden',
      'Beliebte Art, die Aufmerksamkeit und Mittel für den Schutz gewinnt',
      'Art mit großem Raumbedarf, deren Schutz viele weitere Arten mitschützt',
      'Zone um ein Schutzgebiet, die störende Einflüsse abmildert',
    ],
    'Art, die ausschließlich in Zoos nachgezüchtet wird und nie in der Natur lebt',
    'Die Begriffe sind Werkzeuge der Planung. Sie helfen, begrenzte Mittel auf wirksame Maßnahmen zu lenken.',
    'Flaggschiffarten wie der Luchs oder der Seeadler gewinnen öffentliche Unterstützung. Der Schutz ihrer Lebensräume nützt oft auch weniger bekannten Arten.',
  ),
  ns.cause(
    'pflege',
    'Welche Wirkung hat die Pflegemaßnahme? Ordne jeder Maßnahme die passende Wirkung zu. Eine Wirkung bleibt übrig.',
    [
      ['Beweidung von Magerrasen mit Schafen', 'Verbuschung wird verhindert, lichtbedürftige Pflanzen bleiben erhalten'],
      ['Wiedervernässung eines entwässerten Moores', 'Torf bleibt erhalten, moortypische Arten kehren zurück'],
      ['Grünbrücke über eine Autobahn', 'Wildtiere können Straßen queren, die Zerschneidung nimmt ab'],
    ],
    ['Dauerhafte Düngung der Flächen führt zu einer Zunahme seltener Arten'],
    'Viele wertvolle Lebensräume Mitteleuropas entstanden durch traditionelle Nutzung. Ohne Pflege wachsen sie zu und verlieren ihre Arten.',
    'Pflegemaßnahmen werden an die Ansprüche der Zielarten angepasst. Dabei werden Zeitpunkt und Intensität sorgfältig gewählt.',
  ),
  ns.mc(
    'metapopulation',
    'Eine Schmetterlingsart lebt in mehreren kleinen Wiesenflächen, zwischen denen einzelne Tiere wechseln. Fällt eine Teilpopulation aus, wird die Fläche später wieder besiedelt. Wie nennt man ein solches System?',
    'Metapopulation: Teilpopulationen sind durch Austausch verbunden, und lokales Aussterben wird durch Wiederbesiedlung ausgeglichen.',
    [
      'Gründerpopulation: Eine einzelne Gruppe besiedelt eine Fläche und bleibt dann dauerhaft allein dort.',
      'Reliktpopulation: Ein letzter Bestand überlebt, der nach dem Rückgang der Art nie wieder wächst.',
      'Klimaxpopulation: Alle Teilbestände haben die Kapazität erreicht und tauschen keine Tiere aus.',
    ],
    'Die Überlebenschance einer Art hängt in solchen Systemen vom Austausch zwischen den Flächen ab. Isolierte Flächen verlieren ihre Tiere häufiger und dauerhaft.',
    'Biotopverbundsysteme erleichtern diesen Austausch. Dazu gehören Hecken, Bachläufe oder Streifen mit Wildpflanzen als Korridore.',
  ),
  ns.mc(
    'zielkonflikt',
    'Windkraftanlagen können Fledermäuse gefährden, weil die Tiere an Rotorblättern verunglücken. Wie lässt sich der Zielkonflikt zwischen Klimaschutz und Artenschutz mindern?',
    'Durch Abschaltzeiten in den Nächten und Jahreszeiten, in denen viele Fledermäuse unterwegs sind.',
    [
      'Durch zusätzliche Beleuchtung der Anlagen, die Fledermäuse anlockt und von Beutetieren fernhält.',
      'Durch Aufstellen der Anlagen in dichten Quartiergebieten, damit die Tiere sich daran gewöhnen.',
      'Durch Entfernen der Quartiere aus dem Umkreis, wodurch die Tiere dauerhaft in andere Gebiete ziehen.',
    ],
    'Fledermäuse jagen vor allem bei warmem, windarmem Wetter. Gezielte Abschaltung in diesen Zeiten verringert Verluste bei geringem Ertragsverlust.',
    'Zielkonflikte entstehen häufig zwischen berechtigten Interessen. Sie werden durch Abwägung und durch Auflagen für Standort und Betrieb gelöst.',
  ),
  ns.sort(
    'planung',
    'Bringe die Schritte der Planung eines Schutzprojekts in die richtige Reihenfolge.',
    [
      'Bestand von Arten und Lebensräumen erfassen',
      'Gefährdungsursachen analysieren',
      'Schutzziele festlegen',
      'Maßnahmen umsetzen',
      'Erfolg kontrollieren',
    ],
    'Ohne Kenntnis der Ursachen bleiben Maßnahmen oft wirkungslos. Messbare Ziele erlauben es später, den Erfolg zu prüfen.',
    'Die Ergebnisse der Kontrolle fließen in die Planung zurück. So entsteht ein Kreislauf aus Planen, Handeln und Lernen.',
  ),
  ns.multi(
    'kriterien',
    'Welche Kriterien werden bei der Auswahl von Schutzgebieten herangezogen?',
    [
      'Seltenheit und Gefährdung der Arten',
      'Naturnähe des Lebensraums',
      'Repräsentative Ausprägung eines Lebensraumtyps',
    ],
    [
      'Gute Erreichbarkeit mit dem Auto',
      'Möglichst hoher wirtschaftlicher Ertrag der Fläche',
      'Nähe zu einer Großstadt',
    ],
    'Schutzgebiete sollen möglichst viele schutzbedürftige Arten und Lebensräume sichern. Bewertet werden daher naturschutzfachliche Merkmale.',
    'Wirtschaftliche und soziale Aspekte werden bei der Umsetzung berücksichtigt. Sie bestimmen aber nicht, ob eine Fläche schutzwürdig ist.',
  ),
  ns.text(
    'biotopverbund',
    'Räumlich getrennte Lebensräume, die durch Korridore und Trittsteine miteinander in Verbindung stehen, bilden einen ____.',
    ['Biotopverbund', 'Biotopvernetzung', 'Biotop-Verbund'],
    'Biotopverbund',
    'Tiere und Pflanzen können dadurch zwischen Flächen wechseln. Das hält die genetische Vielfalt und erleichtert die Wiederbesiedlung.',
    'Der Verbund ist in Deutschland gesetzlich vorgesehen. Er wird durch Hecken, Gewässerufer, Brücken für Tiere und extensiv genutzte Flächen gebildet.',
  ),
  ns.cloze(
    'natura-cloze',
    'Ergänze die Aussage zum europäischen Schutzgebietsnetz.',
    'Das Schutzgebietsnetz Natura 2000 beruht auf der ___-Richtlinie und der Vogelschutz-Richtlinie der Europäischen Union.',
    [['FFH', 'Fauna-Flora-Habitat', 'Fauna-Flora-Habitat-']],
    'Die FFH-Richtlinie schützt bestimmte Lebensräume und Arten von gemeinschaftlichem Interesse. Die Vogelschutz-Richtlinie sichert Lebensräume wild lebender Vogelarten.',
    'Die Mitgliedstaaten melden geeignete Gebiete und sind für deren Erhaltung verantwortlich. Das Netz soll Naturräume über Staatsgrenzen hinweg verbinden.',
  ),
  ns.calc(
    'trittsteine',
    'Eine Libellenart kann in dieser Aufgabe höchstens 500 m zwischen zwei Teichen überwinden. Zwischen vier benachbarten Teichen liegen Abstände von 400 m, 700 m, 450 m und 520 m. Wie viele dieser Lücken kann die Art nicht überwinden?',
    2,
    'Lücken',
    '700 m und 520 m sind größer als 500 m',
    'Jeder Abstand wird mit der maximalen Ausbreitungsstrecke verglichen.',
    'Für Biotopverbünde sind Ausbreitungsdistanzen der Zielarten wichtig. Zusätzliche Trittsteine verkürzen die Abstände.',
  ),
  ns.mc(
    'erhaltungszucht',
    'Ein Zoo züchtet eine in der Natur fast ausgestorbene Art nach. Welche Bedingung muss erfüllt sein, bevor Nachzuchten ausgewildert werden?',
    'Die Ursachen des Rückgangs im Freiland sind beseitigt, und der Lebensraum bietet geeignete Bedingungen.',
    [
      'Die Tiere sind ausschließlich an Zoofutter gewöhnt, damit sie im Freiland sicher versorgt werden können.',
      'Die Nachzuchten stammen alle von einem einzigen Elternpaar, damit sie einheitlich aussehen und erkennbar bleiben.',
      'Die Auswilderung findet in einem Gebiet statt, das möglichst weit entfernt von allen früheren Vorkommen liegt.',
    ],
    'Wer Tiere aussetzt, ohne die Gefährdung zu beseitigen, riskiert deren Verlust. Die Tiere sollten außerdem natürliches Verhalten wie Nahrungssuche und Feindvermeidung zeigen.',
    'Zoos koordinieren ihre Zuchtprogramme international, um Inzucht zu vermeiden. Beispiele sind das Przewalski-Pferd und der Kalifornische Kondor.',
  ),
)

// ═══ lb3 Biodiversität schützen und bewerten ══════════════════════════════════════

const bd = bank('ergC2', 'biodiv', 'Wikipedia: Biodiversität', 'https://de.wikipedia.org/wiki/Biodiversit%C3%A4t')

const artenSaettigung = (n: number): number => 30 * (1 - Math.exp(-n / 6))

const BIODIVERSITAET = gen(
  bd.calc(
    'simpson',
    'Der Simpson-Index ist D = Σ pᵢ², wobei pᵢ der Anteil der Art i ist. Eine Gemeinschaft hat vier Arten mit den Anteilen 0,4; 0,3; 0,2 und 0,1. Wie groß ist D?',
    0.3,
    '',
    '0,16 + 0,09 + 0,04 + 0,01 = 0,30',
    'Man quadriert jeden Anteil und addiert die Werte.',
    'Je höher D, desto stärker dominieren einzelne Arten und desto geringer ist die Vielfalt. Oft verwendet man deshalb 1 − D als Maß für die Vielfalt.',
  ),
  bd.calc(
    'shannon',
    'Der Shannon-Index ist H = −Σ pᵢ · ln pᵢ. Zwei Arten kommen gleich häufig vor (je 50 %). Verwende ln 2 ≈ 0,693. Wie groß ist H, auf zwei Nachkommastellen gerundet?',
    0.69,
    '',
    'H = −(0,5 · ln 0,5 + 0,5 · ln 0,5) = ln 2 ≈ 0,69',
    'Beide Anteile sind gleich, daher ergibt sich H = ln 2.',
    'Der Index wächst mit der Zahl der Arten und mit der Gleichmäßigkeit der Verteilung. Er wird in Untersuchungen von Lebensgemeinschaften häufig verwendet.',
  ),
  bd.calc(
    'aussterberate',
    'In dieser Aufgabe beträgt die natürliche Aussterberate 1 Art je Million Arten und Jahr. Heute wird sie auf das 100-Fache geschätzt. Wie viele Arten sterben bei 5 Millionen Arten dann jährlich aus?',
    500,
    'Arten',
    '5 · 1 = 5 Arten (natürlich); 5 · 100 = 500 Arten',
    'Man berechnet zuerst die natürliche Rate für 5 Millionen Arten und multipliziert dann mit dem Faktor.',
    'Die Angaben sind Schätzungen mit großer Unsicherheit. Fachleute sind sich aber einig, dass die heutige Rate weit über dem natürlichen Wert liegt.',
  ),
  bd.calc(
    'jaccard',
    'Der Jaccard-Index vergleicht zwei Lebensräume: J = gemeinsame Arten : alle vorkommenden Arten. Lebensraum A hat 12 Arten, Lebensraum B hat 8 Arten, 4 Arten kommen in beiden vor. Wie groß ist J?',
    0.25,
    '',
    'Alle Arten: 12 + 8 − 4 = 16; J = 4 : 16 = 0,25',
    'Die gemeinsamen Arten dürfen bei der Gesamtzahl nicht doppelt gezählt werden.',
    'Der Index liegt zwischen 0 (keine gemeinsame Art) und 1 (identische Artenlisten). Er wird für den Vergleich von Standorten verwendet.',
  ),
  bd.classify(
    'ebenen',
    'Auf welcher Ebene der Biodiversität liegt das Beispiel? Ordne zu.',
    ['Genetische Vielfalt', 'Artenvielfalt', 'Ökosystemvielfalt'],
    [
      ['Verschiedene Allele des Gens für die Fellfarbe', 0],
      ['Zahlreiche alte Apfelsorten', 0],
      ['Zahl der Vogelarten in einem Wald', 1],
      ['Zahl der Schmetterlingsarten einer Wiese', 1],
      ['Hochmoor, Buchenwald und Heide in einer Landschaft', 2],
      ['Vielfalt von Gewässertypen in einem Flusstal', 2],
    ],
    'Biodiversität umfasst Unterschiede innerhalb von Arten, zwischen Arten und zwischen Lebensräumen. Alle drei Ebenen sind für Stabilität und Anpassungsfähigkeit bedeutsam.',
    'Genetische Vielfalt ist Grundlage dafür, dass Arten sich an Veränderungen anpassen. Ökosystemvielfalt bietet die Lebensräume für viele Arten.',
  ),
  bd.match(
    'ursachen',
    'Ordne den Gefährdungsursachen der Biodiversität ein Beispiel zu. Ein Beispiel passt zu keiner Ursache.',
    ['Lebensraumverlust', 'Invasive Arten', 'Übernutzung', 'Umweltverschmutzung'],
    [
      'Entwässerung von Feuchtwiesen für Ackerland',
      'Verdrängung einheimischer Krebsarten durch den Signalkrebs',
      'Überfischung von Dorsch und Thunfisch',
      'Pestizideinträge in Bäche und Gräben',
    ],
    'Bildung neuer Arten durch Isolation auf einer Insel',
    'Diese Ursachen wirken meist zusammen. Lebensraumverlust gilt weltweit als wichtigster Faktor.',
    'Die Reihenfolge der Ursachen unterscheidet sich je nach Region und Artengruppe. Zunehmend kommt der Klimawandel als weitere Ursache hinzu.',
  ),
  bd.cause(
    'oekosystemleistungen',
    'Welche Leistung erbringt das Ökosystem für den Menschen? Ordne jedem Ökosystem die passende Leistung zu. Eine Leistung bleibt übrig.',
    [
      ['Moore und Auen', 'Speichern Wasser und mindern Hochwasser'],
      ['Wildbienen und andere Insekten', 'Bestäuben Nutz- und Wildpflanzen'],
      ['Mangrovenwälder an Küsten', 'Schützen vor Sturmfluten und Erosion'],
    ],
    ['Verwandeln Kohlenstoffdioxid dauerhaft in Edelmetalle'],
    'Der Mensch nutzt vielfältige Leistungen der Natur, ohne sie zu bezahlen. Dazu gehören Versorgung, Regulation, Erholung und Unterstützung der Stoffkreisläufe.',
    'Der ökonomische Wert wird zunehmend berechnet, um Entscheidungen über Landnutzung zu verbessern. Er erfasst aber nicht den Eigenwert der Natur.',
  ),
  bd.curve(
    'artensaettigung',
    'Bei einer Artenzählung nimmt die Zahl der neu gefundenen Arten mit jeder zusätzlichen Probefläche ab. Die Kurve nähert sich der tatsächlich vorhandenen Artenzahl.',
    {
      question:
        'Auf einer Wiese werden nacheinander Probeflächen untersucht. In dieser Aufgabe findet man auf den ersten Flächen rasch viele Arten, die Zahl nähert sich schließlich dem Wert 30. Zeichne die Zahl der insgesamt gefundenen Arten in Abhängigkeit von der Zahl der Probeflächen.',
      xAxis: { min: 0, max: 30, step: 5, label: 'Probeflächen' },
      yAxis: { min: 0, max: 30, step: 5, label: 'Gefundene Arten' },
      target: { type: 'samples', points: samples(artenSaettigung, 0, 30, 60) },
      tolerance: { abs: 3 },
      xTolerance: 0.05,
      features: [
        { type: 'monotonic', dir: 'increasing', from: 0, to: 20 },
        { type: 'approaches', y: 30, tol: 3, from: 24 },
      ],
      solution: 'Steil ansteigende Kurve, die abflacht und sich dem Wert 30 nähert.',
      explanation: 'Häufige Arten werden zuerst erfasst, seltene Arten brauchen viele Probeflächen. Die Sättigung zeigt, dass die Artenliste vollständig wird.',
    },
  ),
  bd.multi(
    'wert',
    'Welche Aussagen zum Wert der Biodiversität sind zutreffend?',
    [
      'Viele Arzneistoffe stammen aus Wildarten oder sind an Naturstoffen orientiert',
      'Artenreiche Lebensgemeinschaften können Störungen oft besser ausgleichen',
      'Manche Menschen sehen einen Eigenwert der Natur unabhängig vom Nutzen',
    ],
    [
      'Nur Arten mit direktem wirtschaftlichem Nutzen sind schützenswert',
      'Der Verlust einer Art hat nie Folgen für andere Arten',
      'Der Wert der Biodiversität lässt sich vollständig in Geld ausdrücken',
    ],
    'Biodiversität hat Nutzwerte, aber auch ethische und ästhetische Werte. Welche man gewichtet, ist Teil gesellschaftlicher Abwägung.',
    'Der Verlust einzelner Arten kann Dominoeffekte auslösen, etwa wenn Bestäuber oder Beutetiere fehlen. Viele Zusammenhänge sind erst in Teilen bekannt.',
  ),
  bd.mc(
    'versicherung',
    'In Langzeitversuchen auf Grasland erholten sich artenreiche Flächen nach einer Dürre rascher als artenarme. Welche Deutung ist zutreffend?',
    'Artenreiche Gemeinschaften enthalten mehr Arten mit unterschiedlichen Ansprüchen, sodass einzelne Arten Ausfälle anderer ausgleichen.',
    [
      'Artenreiche Gemeinschaften enthalten ausschließlich Arten mit gleichen Ansprüchen, die sich dadurch gegenseitig unterstützen.',
      'Artenreiche Flächen benötigen kein Wasser, weil die Vielfalt der Wurzeln Wasser aus der Luft aufnimmt.',
      'Artenarme Flächen sind gegen Dürre widerstandsfähiger, weil dort alle Arten dieselbe Strategie besitzen.',
    ],
    'Unterschiedliche Arten reagieren verschieden auf Wetterextreme. Wenn eine Art ausfällt, können andere ihre Funktion übernehmen.',
    'Diese Vorstellung nennt man Versicherungshypothese. Sie ist eines der Argumente für den Schutz der Vielfalt auch ohne direkten Nutzen.',
  ),
  bd.mc(
    'hotspot',
    'Biodiversitäts-Hotspots sind Regionen, die als besonders schützenswert gelten. Welche Merkmale nutzt man, um sie abzugrenzen?',
    'Sie beherbergen sehr viele endemische Arten und haben bereits einen großen Teil ihrer ursprünglichen Vegetation verloren.',
    [
      'Sie sind besonders dicht besiedelt und haben die höchsten Wachstumsraten der Bevölkerung weltweit.',
      'Sie liegen immer in den Polargebieten und zeichnen sich durch sehr wenige, aber große Arten aus.',
      'Sie bestehen ausschließlich aus Wüsten und verfügen daher über kaum bedrohte Lebensräume.',
    ],
    'Endemische Arten kommen nirgends sonst vor, ihr Verlust wäre deshalb endgültig. Hohe Gefährdung und hohe Einzigartigkeit zusammen lenken Schutzmittel auf wenige Regionen.',
    'Beispiele sind Madagaskar, die Tropischen Anden oder der Mittelmeerraum. Die Auswahl wurde von dem Biologen Norman Myers vorgeschlagen.',
  ),
  bd.sort(
    'bewertung',
    'Bringe die Schritte einer Biodiversitätserhebung in die richtige Reihenfolge.',
    [
      'Probeflächen und Methoden planen',
      'Arten bestimmen und Individuen zählen',
      'Diversitätsindizes berechnen',
      'Ergebnisse mit Vergleichsflächen vergleichen',
      'Folgerungen für den Schutz ableiten',
    ],
    'Eine sorgfältige Planung sichert, dass die Ergebnisse vergleichbar und aussagekräftig sind. Erst danach werden Daten ausgewertet und bewertet.',
    'Ähnliche Erhebungen werden regelmäßig wiederholt. Veränderungen zeigen, ob Schutzmaßnahmen wirken.',
  ),
  bd.text(
    'endemit',
    'Eine Art, die nur in einem eng begrenzten Gebiet vorkommt, nennt man ____.',
    ['Endemit', 'endemische Art', 'endemisch', 'Endemiten'],
    'Endemit',
    'Inseln und isolierte Gebirge haben viele solcher Arten. Wegen ihres kleinen Vorkommens sind sie besonders anfällig für Störungen.',
    'Beispiele sind die Lemuren Madagaskars oder die Darwinfinken der Galápagosinseln. Ihr Verlust würde den Artenbestand der Erde endgültig vermindern.',
  ),
  bd.cloze(
    'cbd-cloze',
    'Ergänze die Aussage zum Übereinkommen über die biologische Vielfalt.',
    'Das Übereinkommen entstand 1992 bei der UN-Konferenz in ___. Es verfolgt den Schutz der Vielfalt, ihre nachhaltige Nutzung und den gerechten ___ der Vorteile aus der Nutzung genetischer Ressourcen.',
    [['Rio', 'Rio de Janeiro'], ['Ausgleich', 'Vorteilsausgleich']],
    'Das Abkommen wurde von sehr vielen Staaten unterzeichnet und ist international verbindlich. Es wird in regelmäßigen Konferenzen fortgeschrieben.',
    'Es verbindet Naturschutz mit Entwicklungspolitik, weil viele artenreiche Länder wirtschaftlich schwach sind. Die Staaten legen eigene Strategien und Berichte vor.',
  ),
  bd.mc(
    'index-vergleich',
    'Gemeinschaft A hat vier Arten mit je 25 Individuen. Gemeinschaft B hat ebenfalls vier Arten, aber eine Art stellt 97 von 100 Individuen. Welche Aussage über den Shannon-Index ist richtig?',
    'Der Index ist in A höher, weil die Individuen gleichmäßiger auf die Arten verteilt sind.',
    [
      'Der Index ist in B höher, weil eine Art besonders erfolgreich ist und die Population stabil bleibt.',
      'Der Index ist in beiden Gemeinschaften gleich, weil nur die Zahl der Arten in die Berechnung eingeht.',
      'Der Index ist in B höher, weil seltene Arten mit sehr wenigen Tieren stärker gewichtet werden.',
    ],
    'Der Shannon-Index berücksichtigt neben der Artenzahl auch die Verteilung der Individuen. Bei Dominanz einer Art sinkt der Wert.',
    'Mit dem Index lassen sich Gemeinschaften auch dann vergleichen, wenn sie gleich viele Arten haben. Ein Nachteil ist, dass er die Besonderheiten einzelner Arten nicht erkennt.',
  ),
  bd.classify(
    'leistungstypen',
    'Zu welcher Gruppe von Ökosystemleistungen gehört das Beispiel? Ordne zu.',
    ['Versorgungsleistung', 'Regulationsleistung', 'Kulturelle Leistung'],
    [
      ['Fischfang im Meer', 0],
      ['Holz aus dem Wald', 0],
      ['Bestäubung der Obstbäume durch Insekten', 1],
      ['Hochwasserrückhalt in der Aue', 1],
      ['Erholung bei einem Waldspaziergang', 2],
      ['Naturerleben in einem Nationalpark', 2],
    ],
    'Versorgungsleistungen liefern Güter, Regulationsleistungen steuern Prozesse wie Klima und Wasser. Kulturelle Leistungen betreffen Erholung, Bildung und Ästhetik.',
    'Hinzu kommen unterstützende Leistungen wie Bodenbildung und Nährstoffkreislauf, ohne die die übrigen nicht möglich wären. Ihr Wert wird im Alltag kaum wahrgenommen.',
  ),
)

// ═══ Export ═══════════════════════════════════════════════════════════════════════

export const BIOLOGIE_LK11_NEU_ERG_C2_GENERATORS: Record<string, Topic['generate']> = {
  'bi-lk11-lb3-konkurrenz-experiment': KONKURRENZ,
  'bi-lk11-lb3-stoffkreislaufe': STOFFKREISLAEUFE,
  'bi-lk11-lb3-energiefluss-oeko': ENERGIEFLUSS,
  'bi-lk11-lb3-nachhaltige-nutzung': NACHHALTIGE_NUTZUNG,
  'bi-lk11-lb3-klimawandel': KLIMAWANDEL,
  'bi-lk11-lb3-naturschutzstrategien': NATURSCHUTZSTRATEGIEN,
  'bi-lk11-lb3-biodiversitaet-schutz': BIODIVERSITAET,
}
