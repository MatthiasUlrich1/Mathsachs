/**
 * Biologie Jahrgangsstufe 11 Leistungskurs (Gymnasium Sachsen), Lernbereich 2 – Ergänzung B2:
 * Heterotrophe Assimilation und Verdauung, Lichtreaktion, Calvin-Zyklus, Photorespiration, Atmungskette.
 * Eigene IDs = bisher leere Themen, hier komplett neu gebaut (Werkzeugkasten `bank` aus `biologieLk11NeuErgB.ts`).
 * Zahlen, die nicht sicher sind, stehen als „in dieser Aufgabe gegeben“ oder „etwa“.
 * Keine Bilder (keine geprüften frei lizenzierten Chloroplasten-/Mitochondrienbilder vorhanden).
 */
import type { Topic } from './types'
import { bank, gen, samples } from './biologieLk11NeuErgB'

// ═══ lb2 Heterotrophe Assimilation und Verdauung ════════════════════════════════

const he = bank('ergB2', 'hetero', 'Wikipedia: Verdauung', 'https://de.wikipedia.org/wiki/Verdauung')

const pepsinAktivitaet = (ph: number): number => 100 * Math.exp(-(((ph - 2) / 1.1) ** 2))

const HETEROTROPH = gen(
  he.match(
    'enzyme',
    'Ordne jedem Verdauungsenzym seine Aufgabe zu. Eine Aufgabe passt zu keinem Enzym.',
    ['α-Amylase', 'Pepsin', 'Lipase', 'Lactase'],
    [
      'Spaltet Stärke in Maltose und kürzere Bruchstücke',
      'Spaltet Proteine im stark sauren Magensaft',
      'Spaltet Fette in Fettsäuren und Monoglyceride',
      'Spaltet Milchzucker in Glucose und Galactose',
    ],
    'Spaltet Cellulose in Glucose (beim Menschen nicht vorhanden)',
    'Die Namen der Enzyme enden häufig auf „-ase“ und tragen den Stoff oder die Reaktion im Namen. Jedes Enzym arbeitet an einer bestimmten Stelle des Verdauungskanals.',
    'Die Verdauung zerlegt Makromoleküle durch Hydrolyse in Bausteine, die die Darmzellen aufnehmen können. Für jede Stoffgruppe sind eigene Enzyme nötig.',
  ),
  he.classify(
    'abschnitt',
    'In welchem Abschnitt des Verdauungskanals wirkt der Stoff? Ordne zu.',
    ['Mundhöhle', 'Magen', 'Dünndarm'],
    [
      ['α-Amylase des Speichels', 0],
      ['Salzsäure', 1],
      ['Pepsin', 1],
      ['Trypsin der Bauchspeicheldrüse', 2],
      ['Gallensäuren', 2],
      ['Maltase am Bürstensaum', 2],
    ],
    'Im Mund beginnt die Kohlenhydratverdauung, im Magen die Eiweißverdauung. Die meiste Verdauung und die Aufnahme der Bausteine finden im Dünndarm statt.',
    'Die einzelnen Abschnitte unterscheiden sich im pH-Wert und in den vorhandenen Enzymen. Dadurch wird jedes Nährstoffgruppe an einem eigenen Ort bearbeitet.',
  ),
  he.sort(
    'protein-weg',
    'Ordne den Weg eines Nahrungsproteins vom Magen bis zur Leber.',
    [
      'Pepsin spaltet das Protein im Magen zu längeren Peptiden',
      'Trypsin aus der Bauchspeicheldrüse zerlegt die Peptide im Dünndarm weiter',
      'Peptidasen am Bürstensaum bilden freie Aminosäuren',
      'Dünndarmzellen nehmen die Aminosäuren auf',
      'Das Blut transportiert sie über die Pfortader zur Leber',
    ],
    'Zuerst wird das Eiweiß in große Bruchstücke zerlegt, dann in Bausteine, die anschließend aufgenommen werden. Die Pfortader führt alle wasserlöslichen Bausteine zunächst zur Leber.',
    'Proteine werden stufenweise abgebaut, weil verschiedene Enzyme an verschiedenen Bindungen angreifen. Das gelöste Produkt sind einzelne Aminosäuren, die der Körper für eigene Proteine nutzt.',
  ),
  he.mc(
    'galle',
    'Welche Aufgabe haben die Gallensäuren bei der Fettverdauung?',
    'Sie emulgieren das Fett und vergrößern dadurch die Angriffsfläche für die Lipase.',
    [
      'Sie spalten die Fette selbst in Fettsäuren und Glycerin.',
      'Sie neutralisieren die Salzsäure des Magens vor der Fettverdauung.',
      'Sie nehmen die Fettsäuren auf und transportieren sie ins Blut.',
    ],
    'Gallensäuren sind Detergenzien mit einem wasser- und einem fettliebenden Teil. Sie zerteilen große Fetttropfen in winzige Tröpfchen.',
    'Die Galle wird in der Leber gebildet und in der Gallenblase gespeichert. Enzyme enthält sie nicht, ihre Wirkung ist rein physikalisch.',
  ),
  he.cause(
    'versuch',
    'Ein Versuch zur Verdauung wird durchgeführt. Welches Ergebnis ist zu erwarten? Ordne zu. Ein Ergebnis bleibt übrig.',
    [
      ['Speichel wird mit Stärkelösung bei 37 °C gemischt', 'Nach einiger Zeit färbt Iod-Kaliumiodid-Lösung die Probe nicht mehr blauschwarz'],
      ['Der Speichel wird vorher aufgekocht', 'Die Stärke wird nicht abgebaut, die Probe färbt sich blauschwarz'],
      ['Pepsin wird in neutraler Lösung mit Eiweißflocken angesetzt', 'Das Eiweiß wird kaum abgebaut, weil das pH-Optimum nicht erreicht ist'],
    ],
    ['Iod-Kaliumiodid-Lösung aktiviert das Enzym und beschleunigt den Abbau'],
    'Enzyme sind Proteine und werden durch Kochen irreversibel verändert. Außerdem arbeiten sie nur in einem engen pH-Bereich mit voller Leistung.',
    'Mit Iod-Kaliumiodid-Lösung lässt sich Stärke nachweisen: Sie färbt sich blauschwarz. Verschwindet die Farbe, ist die Stärke abgebaut.',
  ),
  he.multi(
    'oberflaeche',
    'Welche Strukturen vergrößern die resorbierende Oberfläche des Dünndarms? Wähle alle zutreffenden aus.',
    ['Kerckring-Falten', 'Darmzotten (Villi)', 'Mikrovilli (Bürstensaum)'],
    ['Peristaltische Wellen', 'Gallenblase', 'Schleimschicht der Magenwand'],
    'Die Oberfläche wird auf drei Ebenen vergrößert: Falten der Wand, fingerförmige Zotten und winzige Fortsätze der einzelnen Zellen. Peristaltik durchmischt den Darminhalt, vergrößert aber nicht die Fläche.',
    'Eine große Oberfläche ermöglicht eine schnelle Aufnahme der Bausteine. Das ist eine typische Struktur-Funktion-Beziehung bei Resorptionsorganen.',
  ),
  he.text(
    'buerstensaum',
    'Wie nennt man die Gesamtheit der Mikrovilli an der Oberfläche der Dünndarmzellen? Gib den Fachbegriff ein.',
    ['Bürstensaum', 'Buerstensaum', 'Bürstensaummembran'],
    'Bürstensaum',
    'Unter dem Mikroskop erinnern die dicht stehenden Fortsätze an eine Bürste. In ihrer Membran sitzen Enzyme für die letzten Verdauungsschritte.',
    'Der Bürstensaum ist zugleich Verdauungs- und Resorptionsfläche. Schädigungen der Dünndarmzotten, wie bei Zöliakie, stören beides.',
  ),
  he.calc(
    'oberflaechenfaktor',
    'Die Dünndarmwand ist in dieser Aufgabe (vereinfacht) durch Kerckring-Falten 3-fach, durch Zotten 10-fach und durch Mikrovilli 20-fach vergrößert. Um welchen Faktor ist die Oberfläche insgesamt größer als die eines glatten Rohres?',
    600,
    '',
    '3 · 10 · 20 = 600',
    'Die einzelnen Vergrößerungsfaktoren wirken hintereinander und werden multipliziert.',
    'Tatsächliche Werte unterscheiden sich je nach Messmethode und Abschnitt. Die Aufgabe nutzt daher gerundete Zahlen.',
  ),
  he.calc(
    'brennwert',
    'Eine Mahlzeit enthält 20 g Fett, 50 g Kohlenhydrate und 10 g Eiweiß. In dieser Aufgabe gelten als Brennwerte: Fett 38 kJ/g, Kohlenhydrate 17 kJ/g, Eiweiß 17 kJ/g. Wie viel kJ liefert die Mahlzeit insgesamt?',
    1780,
    'kJ',
    '20 · 38 + 50 · 17 + 10 · 17 = 760 + 850 + 170 = 1 780',
    'Für jede Stoffgruppe wird die Masse mit dem Brennwert multipliziert, anschließend werden die Beiträge addiert.',
    'Fette besitzen einen etwa doppelt so hohen Brennwert wie Kohlenhydrate und Eiweiße, weil ihre Kohlenstoffatome stärker reduziert sind. Die Zahlen sind gerundete Durchschnittswerte.',
  ),
  he.classify(
    'transportweg',
    'Auf welchem Weg gelangen die Nährstoffbausteine aus dem Dünndarm in den Körper? Ordne zu.',
    ['Blutweg über die Pfortader', 'Lymphweg'],
    [
      ['Glucose', 0],
      ['Aminosäuren', 0],
      ['Kurzkettige Fettsäuren', 0],
      ['Chylomikronen (Fett-Eiweiß-Pakete)', 1],
      ['Fettlösliche Vitamine (A, D, E, K)', 1],
    ],
    'Wasserlösliche Bausteine gehen direkt ins Blut. Fettlösliche Stoffe werden in Lipoproteine verpackt und gelangen über die Lymphe ins Blut.',
    'Die Verteilung folgt der Löslichkeit der Stoffe. Der Lymphweg umgeht die Leber zunächst und mündet erst später in den Blutkreislauf.',
  ),
  he.mc(
    'lactose',
    'Manche Erwachsene vertragen Milch nicht. Was ist die häufigste Ursache?',
    'Ihre Dünndarmzellen bilden zu wenig Lactase, sodass Milchzucker unverdaut in den Dickdarm gelangt.',
    [
      'Ihre Bauchspeicheldrüse bildet zu wenig Trypsin, sodass Milcheiweiß nicht gespalten wird.',
      'Ihre Gallenblase gibt zu wenig Galle ab, sodass Milchfett nicht verdaut werden kann.',
      'Ihr Magen bildet zu viel Salzsäure, sodass Milchzucker chemisch zerstört wird.',
    ],
    'Milchzucker ist ein Disaccharid, das erst nach der Spaltung aufgenommen werden kann. Fehlt das Enzym, vergären Darmbakterien den Zucker.',
    'Die Fähigkeit, Milchzucker im Erwachsenenalter zu verdauen, ist in Bevölkerungsgruppen unterschiedlich verteilt. Sie ist eine Anpassung an Milchwirtschaft.',
  ),
  he.cloze(
    'pepsinogen',
    'Ergänze die fehlenden Begriffe.',
    'Pepsin wird als inaktive Vorstufe ___ gebildet und durch die ___ des Magensafts aktiviert.',
    [['Pepsinogen'], ['Salzsäure', 'HCl']],
    'Die inaktive Vorstufe schützt die Zellen der Magenwand vor Selbstverdauung. Erst im sauren Milieu wird sie zum wirksamen Enzym.',
    'Solche Vorstufen, Zymogene, sind bei vielen Verdauungsenzymen üblich. Auch Trypsin wird in der Bauchspeicheldrüse inaktiv gebildet.',
  ),
  he.curve(
    'pepsin-ph',
    'Enzyme sind an das Milieu angepasst, in dem sie arbeiten. Die Aktivität ändert sich mit dem pH-Wert, weil sich die Ladung und Form des Proteins verändern.',
    {
      question:
        'Zeichne die relative Aktivität von Pepsin in Abhängigkeit vom pH-Wert. In dieser Aufgabe arbeitet das Enzym im Magen bei pH 2 mit voller Leistung und ist oberhalb von pH 5 praktisch unwirksam.',
      xAxis: { min: 0, max: 10, step: 1, label: 'pH-Wert' },
      yAxis: { min: 0, max: 100, step: 20, label: 'Relative Aktivität in %' },
      target: { type: 'samples', points: samples(pepsinAktivitaet, 0, 10, 40) },
      tolerance: { abs: 12 },
      xTolerance: 0.04,
      keyXs: [2],
      features: [{ type: 'extremaCount', kind: 'max', count: 1 }],
      solution: 'Glockenkurve mit einem Maximum bei pH 2, bei pH 0 und pH 4 nur geringe Aktivität.',
      explanation: 'Außerhalb des pH-Optimums sinkt die Aktivität, bei stark abweichenden Werten wird das Enzym zerstört.',
    },
  ),
  he.sort(
    'fett-weg',
    'Ordne den Weg eines Nahrungsfetts vom Dünndarm bis zum Blut.',
    [
      'Gallensäuren emulgieren die Fetttröpfchen',
      'Pankreaslipase spaltet die Fette in Fettsäuren und Monoglyceride',
      'Die Spaltprodukte gelangen in Mizellen an die Darmzellen und werden aufgenommen',
      'In den Darmzellen werden wieder Fette aufgebaut und zu Chylomikronen verpackt',
      'Die Chylomikronen gelangen über die Lymphe ins Blut',
    ],
    'Zuerst vergrößert die Emulgierung die Angriffsfläche, dann spalten Enzyme das Fett. Die Aufnahme geschieht in Form von Mizellen, die Weiterleitung in Form von Lipoproteinen.',
    'Fette sind nicht wasserlöslich und brauchen daher Hilfsstoffe für Verdauung und Transport. Beim Aufbau körpereigener Fette in den Darmzellen werden die Bausteine wieder verknüpft.',
  ),
  he.mc(
    'glucose-aufnahme',
    'Glucose kann auch dann in Darmzellen aufgenommen werden, wenn ihre Konzentration in der Zelle höher ist als im Darm. Wie ist das möglich?',
    'Durch sekundär aktiven Transport: Glucose wird mit Natrium-Ionen aufgenommen, deren Gefälle eine Pumpe aufrechterhält.',
    [
      'Durch einfache Diffusion, weil Glucose klein genug ist, um die Lipiddoppelschicht zu durchqueren.',
      'Durch Endocytose, bei der die Zelle größere Mengen Flüssigkeit samt der gelösten Glucose einschließt.',
      'Durch eine reine Glucosepumpe, die ATP direkt spaltet, um die Glucose durch die Membran zu befördern.',
    ],
    'Die Energie für den Transport stammt aus dem Natriumgefälle. Dieses wird unter ATP-Verbrauch von einer Ionenpumpe aufgebaut.',
    'Mit diesem Mechanismus nehmen Darmzellen Glucose auch bei niedriger Konzentration im Darm auf. So gelangt fast die gesamte Glucose in den Körper.',
  ),
  he.mc(
    'cellulose',
    'Rinder können Cellulose zur Energiegewinnung nutzen, der Mensch nicht. Was ist der Grund?',
    'Symbiotische Mikroorganismen im Pansen bilden Cellulase, ein Enzym, das dem Menschen fehlt.',
    [
      'Rinder besitzen einen längeren Dünndarm, in dem Cellulose besser verdaut wird.',
      'Rinder erzeugen im Magen eine stärkere Säure, die Cellulose in Glucose spaltet.',
      'Der Mensch kann Glucose nicht aufnehmen, die aus Cellulose entsteht.',
    ],
    'Die Bindungen zwischen den Glucosebausteinen der Cellulose lassen sich von menschlichen Enzymen nicht spalten. Die Mikroorganismen leben mit dem Wirt in Symbiose.',
    'Die Wiederkäuer verwerten zusätzlich die Mikroorganismen selbst als Proteinquelle. Auch beim Menschen sorgt die Darmflora für die Vergärung nicht verdaulicher Ballaststoffe.',
  ),
)

// ═══ lb2 Lichtreaktion detailliert ═══════════════════════════════════════════════

const li = bank('ergB2', 'licht', 'Wikipedia: Lichtreaktion', 'https://de.wikipedia.org/wiki/Lichtreaktion')

const atpJagendorf = (t: number): number => 8 * (1 - Math.exp(-t / 0.8))

const LICHT = gen(
  li.sort(
    'ps2',
    'Ordne die Vorgänge am Fotosystem II nach der Lichtabsorption.',
    [
      'Antennenpigmente absorbieren ein Photon',
      'Die Anregungsenergie wird durch Resonanz zum Reaktionszentrum geleitet',
      'P680 wird angeregt und gibt ein Elektron an den nächsten Akzeptor ab',
      'Der Mangan-Komplex liefert Elektronen aus Wasser an P680⁺',
      'Sauerstoff wird als Nebenprodukt freigesetzt',
    ],
    'Die Lichtenergie wird zunächst gesammelt und gebündelt. Erst im Reaktionszentrum kommt es zur Ladungstrennung, die durch Wasser als Elektronenquelle ausgeglichen wird.',
    'Das positiv geladene P680 ist eines der stärksten biologischen Oxidationsmittel. Nur deshalb kann es einem so stabilen Molekül wie Wasser Elektronen entziehen.',
  ),
  li.match(
    'komponenten',
    'Ordne jeder Komponente der Lichtreaktion ihre Aufgabe zu. Eine Aufgabe passt zu keiner Komponente.',
    ['Fotosystem II', 'Cytochrom-b₆f-Komplex', 'Fotosystem I', 'ATP-Synthase'],
    [
      'Spaltet Wasser und liefert Elektronen',
      'Pumpt Protonen aus dem Stroma in das Thylakoidlumen',
      'Gibt angeregte Elektronen an Ferredoxin ab, das NADP⁺ reduziert',
      'Bildet ATP, wenn Protonen aus dem Lumen ins Stroma zurückströmen',
    ],
    'Bindet CO₂ an Ribulose-1,5-bisphosphat',
    'Die vier Komplexe sind in der Thylakoidmembran verteilt und arbeiten gekoppelt. Elektronentransport und ATP-Synthese sind über den Protonengradienten verbunden.',
    'Die Membranproteine sind nicht gleichmäßig verteilt: Fotosystem II liegt vor allem in den gestapelten Bereichen, Fotosystem I und die ATP-Synthase in den frei zugänglichen Bereichen. So erreichen ATP und NADPH das Stroma direkt.',
  ),
  li.calc(
    'protonen-photolyse',
    'Bei der Wasserspaltung gilt: 2 H₂O → O₂ + 4 H⁺ + 4 e⁻. Wie viele Protonen entstehen im Thylakoidlumen allein durch die Wasserspaltung, wenn 5 O₂-Moleküle freigesetzt werden?',
    20,
    'H⁺',
    '5 · 4 = 20',
    'Je O₂ entstehen laut Gleichung vier Protonen. Die Zahl wird mit der Zahl der O₂-Moleküle multipliziert.',
    'Die Protonen aus der Wasserspaltung tragen zum Gradienten bei, die meisten Protonen stammen aber aus dem Pumpen durch den Cytochrom-Komplex. Ihre Summe bestimmt die ATP-Menge.',
  ),
  li.calc(
    'nadph-pro-o2',
    'Je freigesetztem O₂ werden 4 Elektronen frei, jedes NADPH nimmt 2 Elektronen auf. Wie viele NADPH entstehen im nicht zyklischen Elektronenfluss, wenn 6 O₂ freigesetzt werden?',
    12,
    'NADPH',
    '6 · 4 e⁻ : 2 e⁻ = 12',
    'Zuerst werden die insgesamt frei werdenden Elektronen berechnet, dann durch die Zahl je NADPH geteilt.',
    'Die gleiche Zahl an Elektronen wird später im Calvin-Zyklus für die Reduktion benötigt. Sauerstoff ist daher ein Maß für die Reduktionskraft, die gebildet wurde.',
  ),
  li.calc(
    'atp-protonen',
    'Die ATP-Synthase des Chloroplasten benötigt in dieser Aufgabe (vereinfacht) 4 Protonen je gebildetes ATP. Wie viele ATP entstehen, wenn 24 Protonen durch die ATP-Synthase ins Stroma strömen?',
    6,
    'ATP',
    '24 : 4 = 6',
    'Die Zahl der Protonen wird durch den Bedarf je ATP geteilt.',
    'Der tatsächliche Wert hängt vom Aufbau des Rotors der ATP-Synthase ab und liegt je nach Art zwischen etwa 3,7 und 5 Protonen je ATP. Daher wird in Aufgaben ein gerundeter Wert vorgegeben.',
  ),
  li.calc(
    'photonen-o2',
    'Für jedes freigesetzte O₂ müssen 4 Elektronen durch beide Fotosysteme transportiert werden. An jedem Fotosystem wird je Elektron ein Photon absorbiert. Wie viele Photonen sind für die Freisetzung von 6 O₂ mindestens nötig?',
    48,
    'Photonen',
    '6 · 4 · 2 = 48',
    'Je Elektron werden zwei Photonen benötigt, je O₂ vier Elektronen, also acht Photonen je O₂.',
    'Der Wert ist eine theoretische Untergrenze. In der Praxis gehen Photonen durch Reflexion, Wärme und Fluoreszenz verloren.',
  ),
  li.cause(
    'hemmstoffe',
    'Wie wirkt der Eingriff auf die Lichtreaktion? Ordne zu. Eine Folge bleibt übrig.',
    [
      ['Das Herbizid DCMU blockiert den Elektronenfluss hinter Fotosystem II', 'Elektronenfluss und Sauerstoffbildung kommen zum Erliegen'],
      ['Ein Entkoppler macht die Thylakoidmembran für Protonen durchlässig', 'Der Elektronentransport läuft weiter, es wird aber kaum ATP gebildet'],
      ['Im Stroma fehlt NADP⁺', 'Die Elektronen stauen sich, der zyklische Elektronenfluss um Fotosystem I nimmt zu'],
    ],
    ['Das Chlorophyll wird in Carotin umgewandelt und absorbiert nur noch Grünlicht'],
    'Die Lichtreaktion lässt sich an drei Stellen stören: im Elektronentransport, am Protonengradienten und an den Elektronenakzeptoren. Jede Störung hat eine andere Folge.',
    'Herbizide dieser Art wirken, indem sie Pflanzen die Energiegewinnung nehmen. Sie sind für Tiere meist ungefährlich, weil diese keine Fotosysteme besitzen.',
  ),
  li.classify(
    'zyklisch',
    'Gilt die Aussage nur für den nicht zyklischen Elektronenfluss, nur für den zyklischen Elektronenfluss oder für beide? Ordne zu.',
    ['Nur nicht zyklisch', 'Nur zyklisch', 'Beide'],
    [
      ['Fotosystem II ist beteiligt', 0],
      ['Sauerstoff wird freigesetzt', 0],
      ['NADPH wird gebildet', 0],
      ['Elektronen kehren zum Cytochrom-b₆f-Komplex zurück', 1],
      ['ATP wird gebildet', 2],
      ['Fotosystem I ist beteiligt', 2],
    ],
    'Im nicht zyklischen Weg wandern die Elektronen vom Wasser zum NADP⁺. Im zyklischen Weg kreisen sie um Fotosystem I und liefern nur ATP.',
    'Der zyklische Weg ist eine Anpassung, mit der die Zelle das ATP-NADPH-Verhältnis anpassen kann. Er wird besonders bei Lichtüberschuss und im Calvin-Zyklus mit hohem ATP-Bedarf genutzt.',
  ),
  li.mc(
    'zyklisch-sinn',
    'Warum ist ein zyklischer Elektronenfluss für den Chloroplasten sinnvoll?',
    'Der lineare Weg liefert für den Calvin-Zyklus zu wenig ATP; der zyklische ergänzt ATP ohne NADPH.',
    [
      'Der Zyklus erzeugt zusätzliches NADPH, weil der lineare Weg zu wenig Elektronen liefert.',
      'Der Zyklus bildet zusätzlichen Sauerstoff, der für die Atmung der Pflanze gebraucht wird.',
      'Der Zyklus schaltet Fotosystem II ab, damit Wasser nicht unnötig gespalten wird.',
    ],
    'Das Verhältnis von ATP zu NADPH, das der Calvin-Zyklus benötigt, ist größer als das, was beim linearen Elektronenfluss entsteht. Zusätzliches ATP muss also anders bereitgestellt werden.',
    'Der Elektronenfluss wird an die Stoffwechselbedürfnisse angepasst. So bleibt die Bilanz von ATP und NADPH im Gleichgewicht.',
  ),
  li.multi(
    'gradient',
    'Welche Vorgänge tragen zum Protonengradienten an der Thylakoidmembran bei? Wähle alle zutreffenden aus.',
    [
      'Wasserspaltung auf der Lumenseite von Fotosystem II',
      'Protonentransport durch den Cytochrom-b₆f-Komplex ins Lumen',
      'Aufnahme von Protonen aus dem Stroma bei der Reduktion von NADP⁺',
    ],
    [
      'Spaltung von ATP durch die ATP-Synthase im Lumen',
      'Verbrauch von Sauerstoff am Fotosystem I während des Elektronenflusses',
      'Freisetzung von Protonen durch RubisCO im Stroma bei der Carboxylierung',
    ],
    'Der Gradient entsteht durch Protonenfreisetzung im Lumen und Protonenverbrauch im Stroma. Der Protonenrückfluss durch die ATP-Synthase baut ihn wieder ab.',
    'Die Summe dieser Beiträge bestimmt, wie viel ATP je Elektron gebildet werden kann. Dieses Verhältnis ist ein Forschungsthema der Fotosynthesebiologie.',
  ),
  li.text(
    'p700',
    'Wie heißt das Chlorophyllpaar im Reaktionszentrum von Fotosystem I? Der Name enthält das Absorptionsmaximum in nm (Buchstabe und Zahl).',
    ['P700', 'P 700'],
    'P700',
    'Das Reaktionszentrum ist nach dem Wellenlängenbereich benannt, bei dem es am stärksten absorbiert. Fotosystem II besitzt ein entsprechendes Zentrum mit anderer Zahl.',
    'Die beiden Reaktionszentren absorbieren bei unterschiedlichen Wellenlängen, weil ihre Umgebung im Protein verschieden ist. Das ermöglicht es der Pflanze, ein breiteres Spektrum zu nutzen.',
  ),
  li.cloze(
    'photolyse',
    'Ergänze die fehlenden Begriffe.',
    'Bei der Wasserspaltung entstehen aus 2 H₂O ein Molekül ___, vier Protonen und vier ___.',
    [['O₂', 'Sauerstoff', 'O2'], ['Elektronen', 'e⁻']],
    'Die Elektronen ersetzen die, die P680 nach der Anregung abgegeben hat. Die Protonen verbleiben im Lumen und bauen den Gradienten mit auf.',
    'Die Wasserspaltung wird von einem Mangan-Cluster im Fotosystem II katalysiert. Sie ist die Quelle des Sauerstoffs der Atmosphäre.',
  ),
  li.curve(
    'jagendorf~kurve',
    'Isolierte Thylakoide können ATP auch im Dunkeln bilden, wenn man einen Protonengradienten künstlich aufbaut. Der Gradient wird dabei durch die ATP-Bildung wieder abgebaut.',
    {
      question:
        'Thylakoide werden zuerst in einer Lösung mit pH 4 äquilibriert und dann in eine Lösung mit pH 8 überführt, die ADP und Phosphat enthält (Versuch von Jagendorf). Zeichne die gebildete ATP-Menge über 5 Minuten.',
      xAxis: { min: 0, max: 5, step: 1, label: 'Zeit in Minuten' },
      yAxis: { min: 0, max: 10, step: 2, label: 'ATP-Menge (rel. Einheiten)' },
      target: { type: 'samples', points: samples(atpJagendorf, 0, 5, 25) },
      tolerance: { abs: 1.2 },
      xTolerance: 0.05,
      keyXs: [1],
      features: [{ type: 'startsAt', y: 0, tol: 1 }],
      solution: 'Kurve beginnt bei null, steigt zunächst steil und flacht dann bei etwa 8 Einheiten ab.',
      explanation: 'Solange ein Gradient besteht, wird ATP gebildet. Mit dem Abbau des Gradienten endet die Synthese und die Kurve erreicht ein Plateau.',
    },
  ),
  li.mc(
    'jagendorf~mc',
    'Beim Versuch von Jagendorf bilden Thylakoide im Dunkeln ATP, nachdem sie von einer sauren in eine alkalische Lösung überführt wurden. Was zeigt das?',
    'Ein künstlicher pH-Gradient über der Membran reicht für die ATP-Bildung aus, auch ohne Licht.',
    [
      'Die ATP-Bildung hängt nur von der Absorption von Licht durch Chlorophyll ab.',
      'Thylakoide speichern ATP über Stunden und geben es bei pH-Wechsel frei.',
      'Die Wasserspaltung läuft bei einem pH-Wechsel auch ohne Licht ab.',
    ],
    'Die ATP-Synthase nutzt die Energie des Gradienten, unabhängig davon, wie er entstanden ist. Das stützt die Vorstellung von der Kopplung durch einen Protonengradienten.',
    'Der Versuch war ein wichtiger experimenteller Beleg für die chemiosmotische Theorie von Mitchell. Dasselbe Prinzip gilt in Mitochondrien und Bakterien.',
  ),
  li.mc(
    'carotinoide',
    'Wozu dienen Carotinoide im Fotosyntheseapparat bei starker Belichtung?',
    'Sie nehmen überschüssige Anregungsenergie auf und geben sie als Wärme ab, das schützt vor Schäden.',
    [
      'Sie bilden zusätzliches ATP, weil sie bei starkem Licht mehr Photonen absorbieren als Chlorophyll.',
      'Sie spalten das überschüssige Wasser, das bei hoher Lichtintensität im Lumen entsteht.',
      'Sie leiten Elektronen zum Fotosystem II zurück, um den zyklischen Fluss zu unterbrechen.',
    ],
    'Bei Lichtüberschuss können angeregte Chlorophyllmoleküle ihre Energie auf Sauerstoff übertragen, wodurch aggressive Formen entstehen. Die Carotinoide fangen diese Energie ab.',
    'Dieser Schutzmechanismus ist für Pflanzen in der Sonne unverzichtbar. Er erklärt auch, warum Blätter im Herbst, wenn das Chlorophyll abgebaut ist, gelb und orange erscheinen.',
  ),
)

// ═══ lb2 Calvin-Zyklus detailliert ═══════════════════════════════════════════════

const cv = bank('ergB2', 'calvin', 'Wikipedia: Calvin-Zyklus', 'https://de.wikipedia.org/wiki/Calvin-Zyklus')

const induktion = (t: number): number => -2 + 14 * (1 - Math.exp(-t / 3))

const CALVIN = gen(
  cv.sort(
    'carboxylierung',
    'Ordne die Schritte vom CO₂ bis zum Triosephosphat.',
    [
      'RubisCO verbindet CO₂ mit Ribulose-1,5-bisphosphat zu einem instabilen C₆-Zwischenprodukt',
      'Das C₆-Produkt zerfällt in zwei Moleküle 3-Phosphoglycerat',
      '3-Phosphoglycerat wird mit ATP zu 1,3-Bisphosphoglycerat phosphoryliert',
      '1,3-Bisphosphoglycerat wird mit NADPH zu Glycerinaldehyd-3-phosphat reduziert',
      'Fünf von sechs Triosephosphaten werden zu Ribulose-1,5-bisphosphat umgebaut',
    ],
    'Auf die Bindung folgen zwei Aktivierungsschritte, dann die Reduktion mit NADPH. Zuletzt werden die Zucker so umgebaut, dass der CO₂-Akzeptor erneuert wird.',
    'Das C₆-Produkt ist so instabil, dass es nicht isoliert werden kann. Daher galt 3-Phosphoglycerat lange als das erste nachweisbare Produkt.',
  ),
  cv.calc(
    'c-atome',
    'Sechs CO₂-Moleküle werden an sechs Ribulose-1,5-bisphosphat-Moleküle (je 5 C-Atome) gebunden. Es entstehen zwölf Moleküle 3-Phosphoglycerat. Wie viele Kohlenstoffatome enthalten diese zwölf Moleküle insgesamt?',
    36,
    'C-Atome',
    '6 · 1 + 6 · 5 = 36 (= 12 · 3)',
    'Die Kohlenstoffatome bleiben bei der Reaktion erhalten. Sie stammen aus den sechs CO₂-Molekülen und den sechs Akzeptormolekülen.',
    'Die Zählung der Kohlenstoffatome ist ein wichtiges Hilfsmittel, um den Zyklus zu verstehen. Sie zeigt zugleich, dass nur ein Sechstel der Atome die Zyklus-Bilanz verlässt.',
  ),
  cv.calc(
    'nadph-glucose',
    'Für die Bindung und Reduktion eines CO₂-Moleküls braucht der Calvin-Zyklus 3 ATP und 2 NADPH (in dieser Aufgabe gegeben). Wie viele NADPH werden für den Aufbau von 4 Glucosemolekülen gebraucht?',
    48,
    'NADPH',
    '4 · 6 CO₂ · 2 NADPH = 48',
    'Eine Glucose benötigt sechs CO₂. Für alle Moleküle wird die Zahl der CO₂ mit dem NADPH-Bedarf je CO₂ multipliziert.',
    'Der Bedarf an Reduktionsäquivalenten ist hoch, weil Kohlenstoff in CO₂ in der höchsten Oxidationsstufe vorliegt. Bei der Reduktion zu Zucker werden je CO₂ vier Elektronen benötigt.',
  ),
  cv.calc(
    'netto-triose',
    'Bei sechs Umläufen des Calvin-Zyklus entstehen zwölf Moleküle Glycerinaldehyd-3-phosphat. Zehn davon werden zur Regeneration von Ribulose-1,5-bisphosphat gebraucht. Wie viele stehen netto für Synthesen zur Verfügung?',
    2,
    'Moleküle',
    '12 − 10 = 2',
    'Die Differenz aus gebildeten und für die Regeneration benötigten Molekülen ergibt den Nettogewinn.',
    'Zwei Triosephosphate genügen für den Aufbau eines Hexosemoleküls. Deshalb sind für ein Glucosemolekül sechs Umläufe nötig.',
  ),
  cv.calc(
    'atp-regeneration',
    'Je fixiertem CO₂ werden im Calvin-Zyklus 2 ATP für die Reduktion und 1 ATP für die Regeneration des CO₂-Akzeptors verbraucht. Wie viele ATP verbraucht die Regeneration, wenn 12 CO₂ fixiert werden?',
    12,
    'ATP',
    '12 · 1 ATP = 12',
    'Die Regeneration kostet in dieser Aufgabe ein ATP je fixiertem CO₂. Die Reduktion wird dabei nicht mitgezählt.',
    'Das ATP der Regeneration wird für die Phosphorylierung von Ribulose-5-phosphat zu Ribulose-1,5-bisphosphat gebraucht. Dieser Schritt wird durch ein regulatorisches Enzym gesteuert.',
  ),
  cv.mc(
    'regeneration',
    'Warum ist die Regenerationsphase für den Calvin-Zyklus unverzichtbar?',
    'Ohne Nachbildung des CO₂-Akzeptors Ribulose-1,5-bisphosphat käme die CO₂-Fixierung zum Erliegen.',
    [
      'Ohne sie würde das gebildete ATP nicht mehr verbraucht und die Zelle durch die Wärme überhitzen.',
      'Ohne sie könnte die RubisCO keinen Sauerstoff mehr binden und würde in der Zelle ersticken.',
      'Ohne sie entstünde zu wenig NADPH, weil die Lichtreaktion dann im Thylakoid ausfällt.',
    ],
    'Nur ein kleiner Teil der Zuckerphosphate verlässt den Zyklus. Der Rest muss zum Akzeptor umgebaut werden, damit der Kreislauf geschlossen bleibt.',
    'Die Regeneration enthält Umlagerungen durch Transketolasen und Aldolasen. Sie verbindet den Calvin-Zyklus mit dem Pentosephosphatweg.',
  ),
  cv.classify(
    'phase',
    'Zu welcher Phase des Calvin-Zyklus gehört der Vorgang? Ordne zu.',
    ['Carboxylierung', 'Reduktion', 'Regeneration'],
    [
      ['Reaktion der RubisCO mit CO₂', 0],
      ['Bildung von 3-Phosphoglycerat aus einem C₆-Zwischenprodukt', 0],
      ['Verbrauch von NADPH', 1],
      ['Phosphorylierung von 3-Phosphoglycerat mit ATP', 1],
      ['Phosphorylierung von Ribulose-5-phosphat mit ATP', 2],
      ['Umlagerung von Zuckerphosphaten durch Transketolase', 2],
    ],
    'In der Carboxylierung wird CO₂ gebunden, in der Reduktion mit der Energie von ATP und NADPH zum Zucker umgesetzt. Die Regeneration erneuert den Akzeptor.',
    'Die drei Phasen laufen gleichzeitig im Stroma ab. Die Trennung dient der Übersicht, nicht dem zeitlichen Ablauf.',
  ),
  cv.match(
    'stoffe',
    'Ordne jedem Stoff seine Rolle im Calvin-Zyklus zu. Eine Rolle passt zu keinem Stoff.',
    ['Ribulose-1,5-bisphosphat', '3-Phosphoglycerat', 'Glycerinaldehyd-3-phosphat', 'Ribulose-5-phosphat'],
    [
      'C₅-Akzeptor für CO₂',
      'C₃-Säure, erstes stabiles Produkt der CO₂-Bindung',
      'C₃-Zucker, Produkt der Reduktion und Ausgangsstoff für Hexosen',
      'Vorstufe des Akzeptors, wird mit ATP phosphoryliert',
    ],
    'C₄-Säure, die bei C4-Pflanzen CO₂ in die Bündelscheidenzellen transportiert',
    'Die Namen verraten die Zahl der Phosphatgruppen und der Kohlenstoffatome. Aus diesen Angaben lässt sich die Rolle im Zyklus ableiten.',
    'Alle Zwischenprodukte sind Phosphorsäureester, weil die Phosphatgruppe sie aktiviert und in der Zelle festhält. Sie können die Membran nicht ohne Transporter durchqueren.',
  ),
  cv.cause(
    'regulation',
    'Wie reguliert die Zelle den Calvin-Zyklus? Ordne jeder Bedingung die passende Folge zu. Eine Folge bleibt übrig.',
    [
      ['Das Blatt wird belichtet', 'Thioredoxin reduziert Disulfidbrücken und aktiviert Enzyme des Calvin-Zyklus'],
      ['Das Blatt wird verdunkelt', 'Die Enzyme werden inaktiviert und sparen ATP und NADPH'],
      ['Das Stroma wird im Licht alkalischer', 'RubisCO und weitere Enzyme erreichen ihr pH-Optimum'],
    ],
    ['Die RubisCO wird im Dunkeln neu gebildet und steigert die CO₂-Bindung'],
    'Im Licht gelangen Protonen ins Lumen, wodurch das Stroma alkalischer wird. Zudem übertragen Elektronen vom Ferredoxin Reduktionskraft auf regulatorische Proteine.',
    'So ist der Calvin-Zyklus an die Lichtreaktion gekoppelt, obwohl seine Reaktionen kein Licht benötigen. Man spricht deshalb besser von lichtunabhängiger als von „Dunkelreaktion“.',
  ),
  cv.mc(
    'rubisco-menge',
    'RubisCO gilt als das häufigste Protein der Erde. Wie lässt sich das erklären?',
    'Das Enzym arbeitet langsam, daher sind sehr große Mengen nötig, um genügend CO₂ zu binden.',
    [
      'Das Enzym wird bei jedem Umsatz verbraucht und muss ständig neu gebildet werden.',
      'Das Enzym bindet ausschließlich CO₂ und ist daher in allen Zellen im selben Anteil enthalten.',
      'Das Enzym dient zugleich als Speicherprotein für Stickstoff im Samen.',
    ],
    'Die RubisCO setzt nur wenige Moleküle je Sekunde um. Verglichen mit vielen anderen Enzymen ist das gering.',
    'Der hohe Anteil in Blättern bedeutet, dass ein erheblicher Teil des Stickstoffs der Pflanze in diesem Enzym steckt. Das ist ein Grund für den hohen Stickstoffbedarf von Kulturpflanzen.',
  ),
  cv.multi(
    'aussagen',
    'Welche Aussagen zum Calvin-Zyklus sind richtig? Wähle alle zutreffenden aus.',
    [
      'In der Reduktionsphase werden ATP und NADPH verbraucht.',
      'Ein Umlauf bindet ein CO₂-Molekül.',
      'Triosephosphate können zu Stärke oder Saccharose weiterverarbeitet werden.',
    ],
    [
      'Die Regenerationsphase liefert netto ATP.',
      'RubisCO setzt bei der Carboxylierung Sauerstoff frei.',
      'Der Zyklus läuft in der Thylakoidmembran ab.',
    ],
    'Der Zyklus läuft im Stroma ab und verbraucht Energie. Die Produkte können im Chloroplasten zu Stärke oder im Cytoplasma zu Saccharose umgesetzt werden.',
    'Ohne die Lichtreaktion kommt der Zyklus rasch zum Stillstand. ATP und NADPH werden laufend nachgeliefert und fast vollständig verbraucht.',
  ),
  cv.text(
    'triosephosphat',
    'Wie heißt das C₃-Zuckerphosphat, das den Calvin-Zyklus netto verlässt? Gib den Namen oder die Abkürzung ein.',
    ['Glycerinaldehyd-3-phosphat', 'Glycerinaldehydphosphat', 'GAP', 'G3P', 'Triosephosphat'],
    'Glycerinaldehyd-3-phosphat (GAP)',
    'Der Stoff liegt im Gleichgewicht mit einem Isomer, dem Dihydroxyacetonphosphat. Beide zusammen werden als Triosephosphate bezeichnet.',
    'Er ist der Ausgangsstoff für alle weiteren Assimilate der Pflanze. Aus ihm entstehen Zucker, Stärke, Fette und Aminosäuren.',
  ),
  cv.curve(
    'induktion',
    'Wird ein dunkel gehaltenes Blatt belichtet, erreicht die Fotosynthese nicht sofort ihre volle Leistung. Enzyme des Calvin-Zyklus müssen zunächst durch Licht aktiviert und Zwischenprodukte aufgefüllt werden.',
    {
      question:
        'Ein Blatt wird zur Zeit 0 aus dem Dunkeln ins Licht gebracht. Im Dunkeln beträgt die CO₂-Aufnahme in dieser Aufgabe −2 µmol/(m²·s) (Atmung). Zeichne die CO₂-Aufnahme in den ersten 10 Minuten nach Belichtung. Nach 10 Minuten liegt sie bei etwa 11.',
      xAxis: { min: 0, max: 10, step: 1, label: 'Zeit nach Belichtung in min' },
      yAxis: { min: -4, max: 16, step: 4, label: 'CO₂-Aufnahme in µmol/(m²·s)' },
      target: { type: 'samples', points: samples(induktion, 0, 10, 40) },
      tolerance: { abs: 2 },
      xTolerance: 0.05,
      keyXs: [3],
      features: [{ type: 'startsAt', y: -2, tol: 1.5 }],
      solution: 'Start bei −2, rascher Anstieg in den ersten Minuten, danach abflachend auf etwa 11 bis 12.',
      explanation: 'Der Anstieg zeigt die Aktivierung der Enzyme und die Anreicherung der Zwischenprodukte im Zyklus, der sich erst nach einigen Minuten eingeschwungen hat.',
    },
  ),
  cv.cloze(
    'rubisco-aktivitaet',
    'Ergänze die fehlenden Begriffe.',
    'Das Enzym ___ katalysiert die Carboxylierung im Calvin-Zyklus. Neben der Carboxylase-Aktivität besitzt es auch eine ___-Aktivität.',
    [['RubisCO', 'Rubisco', 'Ribulose-1,5-bisphosphat-Carboxylase/Oxygenase'], ['Oxygenase']],
    'Das Enzym kann außer CO₂ auch O₂ an Ribulose-1,5-bisphosphat binden. Welche Reaktion überwiegt, hängt vom Verhältnis der beiden Gase ab.',
    'Die zweite Aktivität ist die Grundlage für die Photorespiration. Das Enzym hat sich zu einer Zeit entwickelt, als die Atmosphäre fast keinen Sauerstoff enthielt.',
  ),
  cv.classify(
    'produktort',
    'Wo in der Pflanzenzelle läuft der Vorgang ab? Ordne zu.',
    ['Chloroplast (Stroma)', 'Cytoplasma'],
    [
      ['Reduktion von 3-Phosphoglycerat', 0],
      ['Regeneration von Ribulose-1,5-bisphosphat', 0],
      ['Bildung von Transitstärke', 0],
      ['Aufbau von Saccharose', 1],
      ['Glykolyse in der Mesophyllzelle', 1],
    ],
    'Der Zyklus und die Zwischenspeicherung als Stärke finden im Chloroplasten statt. Triosephosphat wird über einen Translokator ins Cytoplasma ausgetauscht, wo Transportzucker gebildet wird.',
    'Die Transitstärke wird nachts abgebaut und ersetzt die Fotosyntheseprodukte, wenn kein Licht vorhanden ist. Saccharose wird über das Phloem in alle Pflanzenteile transportiert.',
  ),
)

// ═══ lb2 Photorespiration ════════════════════════════════════════════════════════

const ph = bank('ergB2', 'photoresp', 'Wikipedia: Photorespiration', 'https://de.wikipedia.org/wiki/Photorespiration')

const photoresp = (t: number): number => 8 * Math.exp(0.045 * (t - 10))

const PHOTORESPIRATION = gen(
  ph.sort(
    'ablauf',
    'Ordne die Schritte des Photorespirationsweges.',
    [
      'RubisCO bindet O₂ an Ribulose-1,5-bisphosphat, es entstehen 3-Phosphoglycerat und 2-Phosphoglycolat',
      'Phosphoglycolat wird zu Glycolat umgesetzt und gelangt in ein Peroxisom',
      'Im Peroxisom wird Glycolat zu Glycin umgesetzt, dabei entsteht H₂O₂',
      'In den Mitochondrien werden zwei Glycin zu Serin, CO₂ und Ammoniak umgesetzt',
      'Serin wird zu Glycerat umgebaut und kehrt in den Chloroplasten zurück',
    ],
    'Der Weg verläuft über drei Zellorganellen und endet wieder am Anfang, im Calvin-Zyklus. Ein Teil des Kohlenstoffs geht in den Mitochondrien als CO₂ verloren.',
    'Das Zwischenprodukt Phosphoglycolat ist für die Zelle giftig und muss rasch abgebaut werden. Der Weg verwertet es teilweise wieder.',
  ),
  ph.classify(
    'organell',
    'In welchem Zellorganell läuft der Schritt der Photorespiration ab? Ordne zu.',
    ['Chloroplast', 'Peroxisom', 'Mitochondrium'],
    [
      ['Oxygenase-Reaktion der RubisCO', 0],
      ['Bildung von 2-Phosphoglycolat', 0],
      ['Umsetzung von Glycolat zu Glycin', 1],
      ['Abbau von H₂O₂ durch Katalase', 1],
      ['Umsetzung von Glycin zu Serin', 2],
      ['Freisetzung von CO₂ und Ammoniak', 2],
    ],
    'Der Weg wird oft als Zusammenarbeit dreier Organellen beschrieben. Das giftige H₂O₂ wird im Peroxisom entsorgt, das CO₂ entsteht in den Mitochondrien.',
    'Auch die Aufteilung der Schritte auf verschiedene Räume schützt die Zelle vor schädlichen Zwischenprodukten. Zwischen den Organellen müssen die Stoffe über Transporter ausgetauscht werden.',
  ),
  ph.mc(
    'bedingungen',
    'Unter welchen Bedingungen nimmt die Photorespiration besonders stark zu?',
    'Bei hoher Temperatur und teilweise geschlossenen Stomata, weil dann das Verhältnis von O₂ zu CO₂ im Blatt steigt.',
    [
      'Bei niedriger Temperatur und weit geöffneten Stomata, weil dann viel CO₂ ins Blatt gelangt.',
      'Bei Dunkelheit und kühler Luft, weil dann die Lichtreaktion keinen Sauerstoff bildet.',
      'Bei hoher CO₂-Konzentration in der Luft, weil RubisCO dann bevorzugt O₂ bindet.',
    ],
    'Mit steigender Temperatur nimmt die Löslichkeit von CO₂ stärker ab als die von O₂. Gleichzeitig verändern sich die Eigenschaften des Enzyms zugunsten der Oxygenierung.',
    'Gewächshäuser werden gelegentlich mit zusätzlichem CO₂ angereichert, um diesen Effekt zu verringern. In heißen, trockenen Klimaten ist die Photorespiration besonders relevant.',
  ),
  ph.calc(
    'verlust',
    'Eine C3-Pflanze fixiert brutto 80 mg CO₂. In dieser Aufgabe gehen 25 % des fixierten Kohlenstoffs durch Photorespiration wieder verloren. Wie viel mg bleiben netto?',
    60,
    'mg',
    '80 mg · 0,75 = 60 mg',
    'Der Verlust von 25 % wird abgezogen: 100 % − 25 % = 75 % bleiben erhalten.',
    'Der Anteil der Verluste hängt stark von der Temperatur und der CO₂-Konzentration ab. Unter heißen Bedingungen kann er deutlich höher liegen als bei kühlem Wetter.',
  ),
  ph.calc(
    'c-verlust',
    'Aus zwei Molekülen Glycolat (insgesamt 4 C-Atome) entsteht ein Glycerat (3 C-Atome) und ein CO₂. Wie viel Prozent des Kohlenstoffs gehen dabei als CO₂ verloren?',
    25,
    '%',
    '1 C : 4 C = 25 %',
    'Von vier Kohlenstoffatomen verlässt eines den Weg als CO₂, drei kehren in den Calvin-Zyklus zurück.',
    'Dieser Verlust ist der Grund, weshalb die Photorespiration trotz Rückgewinnung den Ertrag mindert. Zusätzlich werden ATP und NADPH verbraucht.',
  ),
  ph.calc(
    'oxygenierungen',
    'Pro zwei Oxygenierungen von Ribulose-1,5-bisphosphat entsteht in dieser Aufgabe in der Photorespiration ein CO₂. Wie viele CO₂-Moleküle werden bei 50 Oxygenierungen frei?',
    25,
    'CO₂',
    '50 : 2 = 25',
    'Die Zahl der Oxygenierungen wird durch zwei geteilt, weil jeweils zwei Glycin zu einem CO₂ führen.',
    'Das freigesetzte CO₂ wird in der Zelle zum Teil von der RubisCO wieder gebunden. In dichten Blättern gelangt es kaum in die Außenluft.',
  ),
  ph.cause(
    'folgen',
    'Welche Folge hat die Veränderung? Ordne zu. Eine Folge bleibt übrig.',
    [
      ['Die Temperatur steigt von 20 °C auf 35 °C', 'Die CO₂-Löslichkeit sinkt stärker als die von O₂ und die Oxygenierung nimmt zu'],
      ['Die CO₂-Konzentration in einem Gewächshaus wird erhöht', 'Die Oxygenase-Reaktion wird zurückgedrängt und die Verluste sinken'],
      ['Die Photorespiration läuft ab', 'ATP und NADPH werden zusätzlich verbraucht und CO₂ wird freigesetzt, der Ertrag sinkt'],
    ],
    ['Die Photorespiration liefert zusätzliches ATP für den Calvin-Zyklus'],
    'Die beiden Reaktionen der RubisCO konkurrieren um dasselbe Substrat. Daher entscheidet das Verhältnis von CO₂ zu O₂ über das Ausmaß der Photorespiration.',
    'Pflanzenzüchter versuchen, die Verluste durch bessere Enzyme oder Umgehungswege zu verringern. Das ist ein aktuelles Forschungsfeld.',
  ),
  ph.multi(
    'folgen-multi',
    'Welche Folgen hat die Photorespiration? Wähle alle zutreffenden aus.',
    [
      'Es wird im Licht CO₂ freigesetzt.',
      'ATP und NADPH werden verbraucht, ohne dass Zucker netto entsteht.',
      'Drei Zellorganellen sind am Stoffwechselweg beteiligt.',
    ],
    [
      'Es entsteht ein Nettogewinn an Energie für die Zelle.',
      'Aus Glycolat wird direkt Glucose gebildet.',
      'Es wird zusätzlicher Sauerstoff freigesetzt.',
    ],
    'Der Weg verbraucht O₂ und setzt CO₂ frei. Er ähnelt in seinem Gas-Austausch der normalen Atmung, läuft aber nur im Licht und liefert kein ATP.',
    'Der Begriff Photorespiration bedeutet wörtlich „Atmung im Licht“. Er beschreibt die Gasbilanz, nicht den Stoffwechselweg selbst.',
  ),
  ph.text(
    'peroxisom',
    'In welchem Zellorganell wird bei der Photorespiration Glycolat zu Glycin umgesetzt und das giftige H₂O₂ durch Katalase abgebaut? Gib den Fachbegriff ein.',
    ['Peroxisom', 'Peroxisomen', 'Blattperoxisom'],
    'Peroxisom',
    'Das Organell ist von einer einzelnen Membran umgeben und enthält viele oxidierende Enzyme. Es schützt die Zelle vor Wasserstoffperoxid.',
    'Peroxisomen kommen in Pflanzen und Tieren vor. Ihre Aufgaben sind je nach Gewebe verschieden, in Blättern sind sie an der Photorespiration beteiligt.',
  ),
  ph.mc(
    'c4-schutz',
    'Wie verringern C4-Pflanzen die Photorespiration?',
    'Sie reichern CO₂ in den Bündelscheidenzellen an, sodass die RubisCO dort fast nur CO₂ findet.',
    [
      'Sie bilden in den Blättern keine RubisCO und umgehen so die Oxygenierung vollständig.',
      'Sie schließen ihre Stomata dauerhaft und stoppen dadurch die gesamte CO₂-Aufnahme.',
      'Sie senken den Sauerstoffgehalt im Blatt durch verstärkte Zellatmung im Dunkeln.',
    ],
    'Die Konkurrenz zwischen CO₂ und O₂ wird zugunsten von CO₂ verschoben. Die Anreicherung kostet allerdings zusätzliches ATP.',
    'CAM-Pflanzen erreichen eine ähnliche Wirkung mit zeitlicher Trennung. Beide Wege sind unabhängig voneinander entstanden.',
  ),
  ph.classify(
    'vorkommen',
    'Läuft in der Pflanze unter heißen, sonnigen Bedingungen starke oder geringe Photorespiration ab? Ordne zu.',
    ['Starke Photorespiration', 'Geringe Photorespiration'],
    [
      ['Weizen bei Mittagshitze', 0],
      ['Kartoffel bei 35 °C mit teilweise geschlossenen Stomata', 0],
      ['Mais bei Mittagshitze', 1],
      ['Zuckerrohr in den Tropen', 1],
      ['Feigenkaktus am Tag', 1],
    ],
    'C3-Pflanzen sind bei Wärme und Trockenheit besonders betroffen. C4- und CAM-Pflanzen reichern CO₂ an und unterdrücken so die Oxygenierung.',
    'Aus diesem Grund haben C4-Pflanzen in warmen Gebieten einen Vorteil. In kühlen Regionen sind C3-Pflanzen bevorzugt.',
  ),
  ph.curve(
    'temperatur',
    'Mit steigender Temperatur verschiebt sich das Verhältnis zwischen Carboxylierung und Oxygenierung zugunsten der Oxygenierung. Der Anteil der Photorespirationsverluste wächst dadurch immer schneller.',
    {
      question:
        'Zeichne den Kohlenstoffverlust durch Photorespiration (in Prozent des fixierten Kohlenstoffs) einer C3-Pflanze für Blatttemperaturen von 10 °C bis 40 °C. In dieser Aufgabe beträgt der Verlust bei 10 °C etwa 8 % und bei 40 °C etwa 31 %.',
      xAxis: { min: 10, max: 40, step: 5, label: 'Blatttemperatur in °C' },
      yAxis: { min: 0, max: 40, step: 10, label: 'Kohlenstoffverlust in %' },
      target: { type: 'samples', points: samples(photoresp, 10, 40, 30) },
      tolerance: { abs: 4 },
      xTolerance: 0.04,
      features: [{ type: 'monotonic', dir: 'increasing', from: 10, to: 40 }],
      solution: 'Ansteigende Kurve mit zunehmender Steigung von etwa 8 % bis etwa 31 %.',
      explanation: 'Die Photorespiration steigt mit der Temperatur, weil die CO₂-Konzentration im Chloroplasten sinkt und die Oxygenase-Aktivität zunimmt.',
    },
  ),
  ph.cloze(
    'oxygenase',
    'Ergänze die fehlenden Begriffe.',
    'Bei der Photorespiration wirkt die RubisCO als ___. Sie bindet O₂ an Ribulose-1,5-bisphosphat, dabei entsteht neben 3-Phosphoglycerat das C₂-Produkt ___.',
    [['Oxygenase'], ['Phosphoglycolat', '2-Phosphoglycolat']],
    'Die Oxygenierung ist eine Nebenreaktion der RubisCO. Ihr Produkt kann der Calvin-Zyklus nicht direkt verwerten.',
    'Phosphoglycolat hemmt außerdem Enzyme der Zuckerverarbeitung. Es muss deshalb schnell aus dem Chloroplasten entfernt werden.',
  ),
  ph.mc(
    'nutzen',
    'Manche Forscher sehen in der Photorespiration auch einen Nutzen für die Pflanze. Welche Erklärung wird genannt?',
    'Sie verbraucht bei Lichtüberschuss überschüssiges ATP und NADPH und schützt so vor Überreduktion.',
    [
      'Sie liefert zusätzliches ATP, das für den Transport von Saccharose im Phloem benötigt wird.',
      'Sie bildet im Peroxisom Aminosäuren, aus denen die Pflanze ihre Zellwandbausteine herstellt.',
      'Sie senkt die Temperatur des Blattes durch Verdunstung flüchtiger Photorespirationsprodukte.',
    ],
    'Bei Lichtüberschuss, aber geringem CO₂-Angebot, würden sich Elektronen in der Lichtreaktion stauen. Das erzeugt reaktive Sauerstoffverbindungen, die Zellbestandteile schädigen.',
    'Zudem werden Kohlenstoff und Stickstoff teilweise wiedergewonnen. Die Bewertung ist in der Forschung nicht abgeschlossen.',
  ),
  ph.match(
    'stoffe',
    'Ordne jedem Stoff seine Rolle in der Photorespiration zu. Eine Rolle passt zu keinem Stoff.',
    ['Phosphoglycolat', 'Glycin', 'Serin', 'Katalase'],
    [
      'C₂-Produkt der Oxygenierung, das Enzyme des Zuckerstoffwechsels hemmt',
      'C₂-Aminosäure, die in den Mitochondrien umgesetzt wird',
      'C₃-Aminosäure, aus der Glycerat entsteht',
      'Enzym, das H₂O₂ im Peroxisom zersetzt',
    ],
    'Enzym der C4-Pflanzen, das Hydrogencarbonat an Phosphoenolpyruvat bindet',
    'Die Zwischenprodukte unterscheiden sich in der Zahl der Kohlenstoffatome. Ihre Reihenfolge entspricht dem Weg durch die Organellen.',
    'Die Aminosäuren Glycin und Serin sind in der Photorespiration Stoffwechselprodukte, die aber auch in anderen Wegen vorkommen. Ihr Umsatz kann in grünen Blättern sehr hoch sein.',
  ),
)

// ═══ lb2 Atmungskette und Chemiosmose ════════════════════════════════════════════

const ak = bank('ergB2', 'atmkette', 'Wikipedia: Atmungskette', 'https://de.wikipedia.org/wiki/Atmungskette')

/** O₂-Gehalt einer Mitochondriensuspension: ADP-Zugabe bei Minute 2, ADP reicht bis Minute 5. */
const o2Kammer = (t: number): number => (t <= 2 ? 250 - 5 * t : t <= 5 ? 240 - 40 * (t - 2) : 120 - 5 * (t - 5))

const ATMUNGSKETTE = gen(
  ak.match(
    'komplexe',
    'Ordne jedem Komplex der Atmungskette seine Funktion zu. Eine Funktion passt zu keinem Komplex.',
    ['Komplex I', 'Komplex II', 'Komplex III', 'Komplex IV'],
    [
      'NADH-Dehydrogenase, pumpt Protonen',
      'Succinat-Dehydrogenase, nimmt Elektronen von FADH₂ auf und pumpt keine Protonen',
      'Cytochrom-bc₁-Komplex, pumpt Protonen',
      'Cytochrom-c-Oxidase, reduziert O₂ zu H₂O',
    ],
    'ATP-Synthase, nutzt den Protonenrückfluss zur ATP-Bildung',
    'Die Komplexe I bis IV bilden die Elektronentransportkette der inneren Mitochondrienmembran. Die ATP-Synthase ist ein eigenständiger Proteinkomplex, der die Energie des Gradienten nutzt.',
    'Elektronen aus NADH treten bei Komplex I ein, Elektronen aus FADH₂ bei Komplex II. Beide Wege münden in dieselbe Kette weiter zum Sauerstoff.',
  ),
  ak.calc(
    'protonen-nadh',
    'Pro NADH pumpt die Atmungskette in dieser Aufgabe 10 Protonen (4 an Komplex I, 4 an Komplex III, 2 an Komplex IV) in den Intermembranraum. Wie viele Protonen werden bei der Oxidation von 6 NADH gepumpt?',
    60,
    'Protonen',
    '6 · 10 = 60',
    'Die Zahl der Protonen je NADH wird mit der Zahl der oxidierten NADH multipliziert.',
    'Die Protonenzahlen sind Näherungswerte und unterscheiden sich je nach Modell. Der pH-Unterschied zwischen Matrix und Intermembranraum wird durch diese Pumpleistung aufrechterhalten.',
  ),
  ak.calc(
    'atp-nadh',
    'Für die Bildung von einem ATP werden in dieser Aufgabe (vereinfacht) 4 Protonen benötigt. Pro NADH werden 10 Protonen gepumpt. Wie viele ATP entstehen aus 8 NADH? (Das ist eine Näherung: Man rechnet in der Literatur mit etwa 2,5 ATP je NADH, ältere Schulbücher mit 3.)',
    20,
    'ATP',
    '8 · 10 : 4 = 20',
    'Zuerst wird die Zahl aller Protonen berechnet, dann durch den Bedarf je ATP geteilt.',
    'Auf ein einzelnes NADH umgerechnet ergibt sich meist keine ganze Zahl. Das zeigt, dass ATP-Bildung und Elektronentransport nur indirekt über den Gradienten gekoppelt sind.',
  ),
  ak.calc(
    'atp-fadh2',
    'FADH₂ gibt seine Elektronen an Komplex II ab. Von dort werden nur noch in dieser Aufgabe 6 Protonen je FADH₂ gepumpt. Wie viele ATP entstehen aus 4 FADH₂, wenn 4 Protonen je ATP nötig sind?',
    6,
    'ATP',
    '4 · 6 : 4 = 6',
    'Die gepumpten Protonen werden berechnet und durch den Protonenbedarf je ATP geteilt.',
    'FADH₂ liefert weniger ATP als NADH, weil Komplex II keine Protonen pumpt. Die Elektronen umgehen damit die erste Pumpstelle.',
  ),
  ak.curve(
    'kontrolle~kurve',
    'Mitochondrien in einer Messkammer verbrauchen Sauerstoff, sobald ein Substrat vorhanden ist. Die Geschwindigkeit hängt davon ab, ob die ATP-Synthase arbeiten kann.',
    {
      question:
        'Eine Suspension intakter Mitochondrien mit Substrat enthält zu Beginn 250 µmol/L O₂. Ohne ADP sinkt der O₂-Gehalt in dieser Aufgabe um 5 µmol/L je Minute. Bei Minute 2 wird ADP im Überschuss zugegeben, wodurch der Verbrauch auf 40 µmol/L je Minute steigt. Das ADP ist bei Minute 5 aufgebraucht. Zeichne den O₂-Gehalt über 8 Minuten.',
      xAxis: { min: 0, max: 8, step: 1, label: 'Zeit in Minuten' },
      yAxis: { min: 0, max: 250, step: 50, label: 'O₂ in µmol/L' },
      target: { type: 'samples', points: samples(o2Kammer, 0, 8, 32) },
      tolerance: { abs: 20 },
      xTolerance: 0.04,
      keyXs: [2, 5],
      features: [{ type: 'startsAt', y: 250, tol: 15 }],
      solution: 'Flacher Abfall bis Minute 2, steiler Abfall auf etwa 120 bei Minute 5, danach wieder flacher Abfall.',
      explanation: 'Der Elektronentransport ist an die ATP-Synthese gekoppelt: Ohne ADP kann der Protonengradient nicht abgebaut werden und die Kette läuft langsam.',
    },
  ),
  ak.mc(
    'kontrolle~mc',
    'Mitochondrien verbrauchen nach Zugabe von ADP deutlich schneller Sauerstoff. Wie erklärt man das?',
    'Die ATP-Synthase baut den Protonengradienten ab, sodass die Kette wieder schneller arbeiten kann.',
    [
      'ADP ist ein Elektronenakzeptor und nimmt Elektronen von Komplex IV direkt auf.',
      'ADP wird in der Matrix zu Sauerstoff umgebaut, der anschließend in der Kette verbraucht wird.',
      'ADP aktiviert die Glykolyse, wodurch mehr Pyruvat in die Mitochondrien gelangt.',
    ],
    'Ein hoher Gradient bremst das weitere Pumpen von Protonen. Wird er durch die ATP-Synthese abgebaut, kann die Kette schneller laufen.',
    'Diese Kopplung heißt Atmungskontrolle. Sie sorgt dafür, dass die Zelle nur so viel Substrat und Sauerstoff verbraucht, wie sie ATP benötigt.',
  ),
  ak.cause(
    'hemmstoffe',
    'Wie wirkt die Substanz auf die Mitochondrien? Ordne zu. Eine Folge bleibt übrig.',
    [
      ['Cyanid blockiert Komplex IV', 'Der Elektronentransport stoppt, O₂-Verbrauch und ATP-Bildung brechen ein'],
      ['Oligomycin hemmt die ATP-Synthase', 'Der Gradient baut sich nicht mehr ab, die Kette staut sich und der O₂-Verbrauch sinkt'],
      ['Ein Entkoppler macht die innere Membran für Protonen durchlässig', 'Der O₂-Verbrauch steigt, es wird aber kaum ATP gebildet, die Energie wird als Wärme frei'],
    ],
    ['Die Glykolyse läuft verstärkt in den Mitochondrien ab und ersetzt die Atmungskette'],
    'Die Atmungskette ist an einer Stelle durch den Gradienten mit der ATP-Bildung verknüpft. Man kann sie daher auf drei Ebenen stören: Transport, ATP-Synthase und Membrandichtigkeit.',
    'Die Giftwirkung von Cyanid beruht darauf, dass die Zellen trotz vorhandenem Sauerstoff nicht atmen können. Die Folgen betreffen vor allem energiehungrige Gewebe wie Gehirn und Herz.',
  ),
  ak.classify(
    'raeume',
    'In welchem Raum des Mitochondriums liegt der Vorgang oder die Struktur? Ordne zu.',
    ['Intermembranraum', 'Mitochondrienmatrix'],
    [
      ['Raum, in den Protonen gepumpt werden', 0],
      ['Hohe H⁺-Konzentration im Betrieb der Kette', 0],
      ['Cytochrom c als beweglicher Elektronenüberträger', 0],
      ['Ort des Citratzyklus', 1],
      ['Raum, in den Protonen durch die ATP-Synthase zurückfließen', 1],
      ['Ort der ATP-Bildung durch den F₁-Teil der ATP-Synthase', 1],
    ],
    'Die Protonen werden aus der Matrix nach außen in den engen Raum zwischen den Membranen befördert. Der Rückfluss erfolgt über die ATP-Synthase in die Matrix.',
    'Die innere Membran ist für Protonen praktisch undurchlässig, die äußere dagegen durchlässig für kleine Moleküle. Daher bildet sich der Gradient an der inneren Membran.',
  ),
  ak.calc(
    'o2-verbrauch',
    'Je O₂-Molekül werden 4 Elektronen aufgenommen. In die Atmungskette gelangen 8 NADH und 4 FADH₂, die jeweils 2 Elektronen abgeben. Wie viele O₂-Moleküle werden verbraucht?',
    6,
    'O₂',
    '(8 + 4) · 2 e⁻ = 24 e⁻; 24 : 4 = 6',
    'Zuerst wird die Gesamtzahl der Elektronen bestimmt, dann durch die Zahl je O₂ geteilt.',
    'Das Verhältnis zeigt, dass Sauerstoff nur der letzte Empfänger der Elektronen ist. Für die Bilanz zählt allein die Zahl der Elektronen.',
  ),
  ak.mc(
    'rotation',
    'Wie arbeitet die ATP-Synthase?',
    'Protonen strömen durch den F₀-Teil und drehen einen Rotor, der im F₁-Teil die ATP-Bildung antreibt.',
    [
      'Protonen werden vom F₁-Teil unter ATP-Verbrauch in den Intermembranraum gepumpt und speichern Energie.',
      'Elektronen fließen durch die ATP-Synthase und reduzieren dabei ADP zu ATP mithilfe von Phosphat.',
      'Die ATP-Synthase spaltet NADH und überträgt die frei werdende Energie direkt auf das Phosphat.',
    ],
    'Die Energie des Protonengradienten wird in mechanische Rotation umgewandelt. Diese verformt die Bindungsstellen und fördert die Bildung von ATP aus ADP und Phosphat.',
    'Das Prinzip ist in allen Lebewesen sehr ähnlich. Ähnliche Enzyme findet man in Bakterien, Chloroplasten und Mitochondrien.',
  ),
  ak.multi(
    'chemiosmose',
    'Welche Aussagen zur chemiosmotischen Kopplung treffen zu? Wähle alle zutreffenden aus.',
    [
      'Der Protonengradient speichert Energie als elektrochemisches Potenzial.',
      'Die ATP-Synthase nutzt den Rückfluss von Protonen zur ATP-Bildung.',
      'Die innere Mitochondrienmembran ist für Protonen weitgehend undurchlässig.',
    ],
    [
      'Die ATP-Synthase pumpt unter ATP-Verbrauch Protonen in den Intermembranraum.',
      'Der Gradient entsteht durch die Spaltung von ATP in den Mitochondrien.',
      'Die äußere Membran ist die entscheidende Barriere für den Gradienten.',
    ],
    'Die Energie der Elektronen wird zunächst in einen Gradienten umgewandelt und erst dann in ATP. Dieser Umweg ist der Kern der chemiosmotischen Theorie.',
    'Wird die Membran undicht, bricht der Gradient zusammen. Dann kann auch die Zufuhr von Sauerstoff nichts mehr ausrichten.',
  ),
  ak.text(
    'mitchell',
    'Wie heißt die Theorie, mit der Peter Mitchell (Nobelpreis 1978) die ATP-Bildung durch einen Protonengradienten erklärte? Gib den Namen ein (zum Beispiel „…osmotische Theorie“).',
    ['chemiosmotische Theorie', 'Chemiosmose', 'chemiosmotische Hypothese', 'chemiosmotisch', 'Chemiosmotische Kopplung'],
    'chemiosmotische Theorie',
    'Die Theorie verbindet chemische Reaktionen mit dem Transport von Stoffen durch eine Membran. Sie wurde zunächst bezweifelt und erst durch viele Experimente bestätigt.',
    'Sie gilt für Mitochondrien, Chloroplasten und Bakterien gleichermaßen. Sie ist eines der Grundprinzipien der Zellenergetik.',
  ),
  ak.cloze(
    'pumprichtung',
    'Ergänze die fehlenden Begriffe.',
    'Die Protonen werden aus der ___ in den ___ gepumpt. Dadurch entsteht ein Konzentrationsgefälle über der inneren Membran.',
    [['Matrix', 'Mitochondrienmatrix'], ['Intermembranraum', 'Zwischenmembranraum', 'Intermembranspalt']],
    'Das Pumpen erfolgt entgegen dem Gefälle und ist an den Elektronentransport gekoppelt. Der Rückfluss in die Matrix treibt die ATP-Synthase.',
    'Der Gradient besteht aus einem pH-Unterschied und einer Ladungsdifferenz. Beide zusammen bilden die protonenmotorische Kraft.',
  ),
  ak.calc(
    'wirkungsgrad',
    'Bei der Oxidation von 1 mol NADH durch die Atmungskette werden in dieser Aufgabe etwa 250 kJ frei. Es entstehen 2,5 mol ATP, je mol ATP sind 30 kJ gespeichert. Wie viel Prozent der Energie werden in ATP gespeichert?',
    30,
    '%',
    '(2,5 · 30 kJ) : 250 kJ = 0,30 = 30 %',
    'Die gespeicherte Energie ergibt sich aus der Zahl der ATP und dem Energiegehalt je ATP. Sie wird auf die frei gewordene Energie bezogen.',
    'Der Rest wird als Wärme frei und hält zum Beispiel bei Säugetieren die Körpertemperatur aufrecht. Die Atmungskette arbeitet nicht verlustfrei.',
  ),
  ak.mc(
    'braunes-fett',
    'In Zellen des braunen Fettgewebes sitzt in der inneren Mitochondrienmembran das Protein Thermogenin. Wie wirkt es?',
    'Es lässt Protonen ohne ATP-Bildung in die Matrix zurückströmen, sodass die Energie als Wärme frei wird.',
    [
      'Es pumpt zusätzlich Protonen in den Intermembranraum und steigert so die ATP-Bildung.',
      'Es blockiert Komplex IV und verhindert dadurch, dass Sauerstoff verbraucht wird.',
      'Es spaltet ATP unter Abgabe von Phosphat und gibt die Energie als Wärme an die Umgebung ab.',
    ],
    'Thermogenin wirkt wie ein natürlicher Entkoppler. Es macht die Membran für Protonen durchlässig, ohne die Kette zu hemmen.',
    'Neugeborene und Winterschläfer nutzen dieses braune Fettgewebe zur Wärmebildung ohne Muskelzittern. Auch erwachsene Menschen besitzen geringe Mengen davon.',
  ),
)

// ═══ Export ═══════════════════════════════════════════════════════════════════════

export const BIOLOGIE_LK11_NEU_ERG_B2_GENERATORS: Record<string, Topic['generate']> = {
  'bi-lk11-lb2-heterotroph': HETEROTROPH,
  'bi-lk11-lb2-licht': LICHT,
  'bi-lk11-lb2-calvin': CALVIN,
  'bi-lk11-lb2-photorespiration': PHOTORESPIRATION,
  'bi-lk11-lb2-atmungskette': ATMUNGSKETTE,
}
